import { useEffect, useRef, useState } from 'react'
import { useBlocker, useNavigate, useSearchParams } from 'react-router-dom'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { FloatingBookingLink } from '@/components/layout/FloatingBookingLink'
import { AddUnavailableModal } from '@/features/availability/components/AddUnavailableModal'
import { BackLink, PageHeader, PageTabs, type SaveButtonState } from '@/features/availability/components/PageHeader'
import { PricingPanel } from '@/features/availability/components/PricingPanel'
import { SavedToast } from '@/features/availability/components/SavedToast'
import { BarterCard, BookingRulesCard, UnavailableDaysCard } from '@/features/availability/components/SideCards'
import { UnsavedChangesModal } from '@/features/availability/components/UnsavedChangesModal'
import { WeeklyHoursCard, type WeeklyHoursHandlers } from '@/features/availability/components/WeeklyHoursCard'
import { DEFAULT_PRICING } from '@/features/availability/data/mockAvailability'
import { buildInitialState, isStateSlug, type StateSlug } from '@/features/availability/data/screenStates'
import { isValidRange, sameSchedule, sortBlocks, suggestSlot } from '@/features/availability/utils/timeUtils'
import type { Day, DayKey, Editing, ModalKind, Override, Pricing, Schedule, Tab } from '@/features/availability/types'
import { PATHS } from '@/config/paths'

const SAVE_MS = 1200
const TOAST_MS = 3500

const TOAST_COPY = {
  availability: 'Availability saved · Your booked calls stay as they are',
  pricing: 'Prices saved · Calls already booked keep their price',
} as const

type PendingSave =
  | { scope: 'availability'; snapshot: Schedule; then: 'leave' | 'pricing' | null }
  | { scope: 'pricing'; snapshot: Pricing; then: null }

function commitEditing(s: Schedule, e: Editing): Schedule | null {
  const day = s.days.find((d) => d.key === e.day)
  if (!day) return null
  const others = day.blocks.filter((_, i) => i !== e.index)
  if (!isValidRange(e.start, e.end, others)) return null
  const blocks = sortBlocks([...others, { start: e.start, end: e.end }])
  return { ...s, days: s.days.map((d) => (d.key === e.day ? { ...d, enabled: true, blocks } : d)) }
}

const LEGACY_SIDEBAR_SLUGS = new Set<StateSlug>(['add-hours', 'copy', 'copy-again', 'saving', 'saved'])

export default function AvailabilityPage() {
  const [params] = useSearchParams()
  const raw = params.get('state')
  const slug = isStateSlug(raw) ? raw : null
  const tabParam = params.get('tab')
  return <AvailabilityEditor key={`${slug ?? 'live'}|${tabParam ?? ''}`} slug={slug} tabParam={tabParam} />
}

function AvailabilityEditor({ slug, tabParam }: { slug: StateSlug | null; tabParam: string | null }) {
  const navigate = useNavigate()
  const [init] = useState(() => buildInitialState(slug, tabParam))
  const { chrome, showBarter } = init

  const [schedule, setSchedule] = useState(init.schedule)
  const [baseline, setBaseline] = useState(init.baseline)
  const [forceDirty, setForceDirty] = useState(init.forceDirty)
  const [pricing, setPricing] = useState<Pricing>(DEFAULT_PRICING)
  const [pricingBaseline, setPricingBaseline] = useState<Pricing>(DEFAULT_PRICING)

  const [tab, setTab] = useState<Tab>(init.tab)
  const [editing, setEditing] = useState<Editing | null>(init.editing)
  const [copyFrom, setCopyFrom] = useState<DayKey | null>(init.copyFrom)
  const [modal, setModal] = useState<ModalKind>(init.modal)
  const [preset, setPreset] = useState(init.unavailablePreset)

  const [pending, setPending] = useState<PendingSave | null>(
    init.save === 'saving' ? { scope: 'availability', snapshot: init.schedule, then: null } : null,
  )
  const [toast, setToast] = useState<'availability' | 'pricing' | null>(init.save === 'saved' ? 'availability' : null)
  /** Deep-linked save states (C40 / C40b) hold still until the user changes something. */
  const [frozen, setFrozen] = useState(init.frozen)
  const [pendingLeave, setPendingLeave] = useState(false)
  const leftRef = useRef(false)

  const scheduleChanged = !sameSchedule(schedule, baseline)
  const dirty = forceDirty || scheduleChanged || editing !== null
  const pricingDirty = pricing.video !== pricingBaseline.video || pricing.voice !== pricingBaseline.voice

  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) => dirty && !pendingLeave && currentLocation.pathname !== nextLocation.pathname,
  )
  const leaveOpen = modal === 'leave' || blocker.state === 'blocked'

  useEffect(() => {
    if (!pendingLeave || dirty || leftRef.current) return
    leftRef.current = true
    if (blocker.state === 'blocked') blocker.proceed()
    else navigate(PATHS.bookings)
  }, [pendingLeave, dirty, blocker, navigate])

  // Reloading / closing the tab with real unsaved edits (live page only, so deep links stay easy to hop between).
  useEffect(() => {
    if (slug !== null || !scheduleChanged) return
    const onBeforeUnload = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener('beforeunload', onBeforeUnload)
    return () => window.removeEventListener('beforeunload', onBeforeUnload)
  }, [slug, scheduleChanged])

  useEffect(() => {
    if (!pending || frozen) return
    const t = window.setTimeout(() => {
      if (pending.scope === 'availability') {
        setBaseline(pending.snapshot)
        setForceDirty(false)
      } else {
        setPricingBaseline(pending.snapshot)
      }
      setPending(null)
      setToast(pending.scope)
      if (pending.then === 'leave') setPendingLeave(true)
      if (pending.then === 'pricing') {
        setModal(null)
        setTab('pricing')
      }
    }, SAVE_MS)
    return () => window.clearTimeout(t)
  }, [pending, frozen])

  useEffect(() => {
    if (!toast || frozen) return
    const t = window.setTimeout(() => setToast(null), TOAST_MS)
    return () => window.clearTimeout(t)
  }, [toast, frozen])

  const saveAvailability = (then: 'leave' | 'pricing' | null = null) => {
    if (pending) return
    const next = (editing && commitEditing(schedule, editing)) || schedule
    setSchedule(next)
    setEditing(null)
    setCopyFrom(null)
    setToast(null)
    setPending({ scope: 'availability', snapshot: next, then })
  }

  const savePricing = () => {
    if (pending) return
    setToast(null)
    setPending({ scope: 'pricing', snapshot: pricing, then: null })
  }

  const revertAvailability = () => {
    setSchedule(baseline)
    setForceDirty(false)
    setEditing(null)
    setCopyFrom(null)
  }

  const mutate = (fn: (s: Schedule) => Schedule) => {
    setSchedule(fn)
    if (frozen) setFrozen(false)
  }

  const updateDay = (key: DayKey, fn: (d: Day) => Day) =>
    mutate((s) => ({ ...s, days: s.days.map((d) => (d.key === key ? fn(d) : d)) }))

  const findDay = (key: DayKey) => schedule.days.find((d) => d.key === key)

  const handlers: WeeklyHoursHandlers = {
    onToggleDay: (key, on) => {
      if (editing?.day === key) setEditing(null)
      if (copyFrom === key) setCopyFrom(null)
      updateDay(key, (d) => ({
        ...d,
        enabled: on,
        blocks: on && d.blocks.length === 0 ? [{ start: 10 * 60, end: 18 * 60 }] : d.blocks,
      }))
    },
    onAddHours: (key) => {
      const day = findDay(key)
      if (!day) return
      setCopyFrom(null)
      setEditing({ day: key, index: null, ...suggestSlot(day.blocks), open: 'start' })
      if (frozen) setFrozen(false)
    },
    onEditBlock: (key, index) => {
      const b = findDay(key)?.blocks[index]
      if (!b) return
      setCopyFrom(null)
      setEditing({ day: key, index, start: b.start, end: b.end, open: null })
    },
    onRemoveBlock: (key, index) => {
      if (editing?.day === key) setEditing(null)
      if (copyFrom === key) setCopyFrom(null)
      updateDay(key, (d) => {
        const blocks = d.blocks.filter((_, i) => i !== index)
        return { ...d, blocks, enabled: blocks.length > 0 }
      })
    },
    onEditingChange: (patch) => setEditing((e) => (e ? { ...e, ...patch } : e)),
    onConfirmEditing: () => {
      if (!editing) return
      const next = commitEditing(schedule, editing)
      if (!next) return
      mutate(() => next)
      setEditing(null)
    },
    onCancelEditing: () => setEditing(null),
    onToggleCopy: (key) => {
      if (key) setEditing(null)
      setCopyFrom(key)
    },
    onApplyCopy: (source, targets) => {
      const src = findDay(source)
      if (!src) return
      mutate((s) => ({
        ...s,
        days: s.days.map((d) =>
          targets.includes(d.key) ? { ...d, enabled: true, blocks: src.blocks.map((b) => ({ ...b })) } : d,
        ),
      }))
      setCopyFrom(null)
    },
  }

  const addOverride = (o: Omit<Override, 'id'>) => {
    const id = `override-${Date.now()}`
    mutate((s) => ({
      ...s,
      overrides: [...s.overrides, { ...o, id }].sort((a, b) => a.start.localeCompare(b.start)),
    }))
    setModal(null)
    setPreset(null)
  }

  const changeTab = (next: Tab) => {
    if (next === tab) return
    setCopyFrom(null)
    if (next === 'pricing' && dirty) {
      setModal('tab')
      return
    }
    setTab(next)
  }

  const saveState = (scope: Tab, isDirty: boolean): SaveButtonState =>
    pending?.scope === scope ? 'saving' : isDirty ? 'enabled' : 'disabled'

  const onAvailability = tab === 'availability'

  return (
    <DashboardLayout sidebar={slug && LEGACY_SIDEBAR_SLUGS.has(slug) ? 'legacy' : 'current'}>
      <div className="flex flex-col gap-6 px-10 pt-7 pb-12 max-xl:pb-24 max-lg:px-6 max-lg:pt-6 max-sm:gap-5 max-sm:px-4 max-sm:pt-5">
        <BackLink />
        <PageHeader
          title={chrome === 'tabbed' ? 'Availability & pricing' : 'Availability'}
          saveLabel={onAvailability ? 'Save availability' : 'Save prices'}
          saveState={onAvailability ? saveState('availability', dirty) : saveState('pricing', pricingDirty)}
          onSave={() => (onAvailability ? dirty && saveAvailability() : pricingDirty && savePricing())}
        />
        {chrome === 'tabbed' && <PageTabs tab={tab} onChange={changeTab} />}

        {onAvailability ? (
          <div
            id="panel-availability"
            role={chrome === 'tabbed' ? 'tabpanel' : undefined}
            aria-labelledby={chrome === 'tabbed' ? 'tab-availability' : undefined}
            className="flex items-start gap-6 max-xl:flex-col max-xl:items-stretch max-sm:gap-4"
          >
            <div className="min-w-0 flex-1">
              <WeeklyHoursCard days={schedule.days} editing={editing} copyFrom={copyFrom} handlers={handlers} />
            </div>
            <div className="flex w-[360px] shrink-0 flex-col gap-4 max-xl:grid max-xl:w-full max-xl:grid-cols-2 max-xl:items-start max-md:grid-cols-1">
              <UnavailableDaysCard
                overrides={schedule.overrides}
                onRemove={(id) => mutate((s) => ({ ...s, overrides: s.overrides.filter((o) => o.id !== id) }))}
                onAdd={() => {
                  setCopyFrom(null)
                  setModal('unavailable')
                }}
              />
              <BookingRulesCard rules={schedule.rules} onChange={(rules) => mutate((s) => ({ ...s, rules }))} />
              {showBarter && <BarterCard />}
            </div>
          </div>
        ) : (
          <PricingPanel pricing={pricing} onChange={setPricing} />
        )}
      </div>

      {toast ? <SavedToast message={TOAST_COPY[toast]} /> : <FloatingBookingLink />}

      {modal === 'unavailable' && (
        <AddUnavailableModal
          preset={preset}
          overrides={schedule.overrides}
          onCancel={() => {
            setModal(null)
            setPreset(null)
          }}
          onAdd={addOverride}
        />
      )}

      {leaveOpen && (
        <UnsavedChangesModal
          variant="leave"
          saving={pending?.scope === 'availability'}
          onDiscard={() => {
            revertAvailability()
            setModal(null)
            setPendingLeave(true)
          }}
          onSave={() => saveAvailability('leave')}
          onStay={() => {
            if (blocker.state === 'blocked') blocker.reset()
            setModal(null)
          }}
        />
      )}

      {modal === 'tab' && (
        <UnsavedChangesModal
          variant="tab"
          saving={pending?.scope === 'availability'}
          onDiscard={() => {
            revertAvailability()
            setModal(null)
            setTab('pricing')
          }}
          onSave={() => saveAvailability('pricing')}
          onStay={() => setModal(null)}
        />
      )}
    </DashboardLayout>
  )
}
