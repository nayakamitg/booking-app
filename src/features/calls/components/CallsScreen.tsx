import { useCallback, useEffect, useReducer, useState } from 'react'
import { FloatingBookingLink } from '@/components/layout/FloatingBookingLink'
import { EmptyState } from './Bits'
import { CallRoom } from './CallRoom'
import { liveCallActions, useLiveCall, withLiveTimes } from '@/features/calls/store/liveCall'
import { callsReducer, initCallsState } from '@/features/calls/store/callsReducer'
import { LAYOUTS, type CallsSlug } from '@/features/calls/data/screenStates'
import { LIVE_CALL_ID } from '@/features/calls/data/mockCalls'
import { phaseOf } from '@/features/calls/utils/callTime'
import { DeclineModal } from './DeclineModal'
import { DetailsPanel } from './DetailsPanel'
import { CallNotification, Toast } from './Overlays'
import { PageHeader, StatsStrip, ToggleRow } from './PageTop'
import { PlaceholderDashboard } from './PlaceholderDashboard'
import { RequestsSection } from './RequestsSection'
import { NextCallCard } from './NextCallCard'
import { RightColumn } from './RightColumn'
import { UpcomingSection } from './UpcomingSection'

const TOAST_MS = 6000

export function CallsScreen({ slug, live }: { slug: CallsSlug; live: boolean }) {
  const [state, dispatch] = useReducer(callsReducer, slug, initCallsState)
  const layout = LAYOUTS[slug]
  const anyPage = slug === 'notify-upcoming' || slug === 'notify-started'
  const liveState = useLiveCall()
  const clockSec = live ? liveState.clockSec : state.clockSec
  const phase = phaseOf(clockSec)
  const [demoRoom, setDemoRoom] = useState(false)
  const [demoEnded, setDemoEnded] = useState(false)

  useEffect(() => {
    const id = window.setInterval(() => dispatch({ type: 'tick' }), 1000)
    return () => window.clearInterval(id)
  }, [])

  // Toasts from interactions fade out on their own; deep-linked ones stay for review.
  useEffect(() => {
    if (!state.toast || state.toast.persist) return
    const { id } = state.toast
    const t = window.setTimeout(() => dispatch({ type: 'dismissToast', id }), TOAST_MS)
    return () => window.clearTimeout(t)
  }, [state.toast])

  const closePanel = useCallback(() => dispatch({ type: 'closePanel' }), [])
  const cancelDecline = useCallback(() => dispatch({ type: 'cancelDecline' }), [])
  const closeMenu = useCallback(() => dispatch({ type: 'closeMenu' }), [])

  const ended = live ? liveState.status === 'ended' : demoEnded
  const hidden = ended || (live && liveState.status === 'cancelled')
  const upcoming = state.upcoming
    .filter((c) => !(hidden && c.id === LIVE_CALL_ID))
    .map((c) => (live && c.id === LIVE_CALL_ID ? withLiveTimes(c, liveState.startAt) : c))
  const liveCall = upcoming.find((c) => c.id === LIVE_CALL_ID) ?? null

  const join = () => {
    dispatch({ type: 'dismissNotification' })
    if (live) liveCallActions.openRoom()
    else setDemoRoom(true)
  }
  const leaveRoom = useCallback(() => setDemoRoom(false), [])
  const cancelAll = () => {
    if (live && liveCall) liveCallActions.cancel()
    dispatch({ type: 'cancelAllUpcoming' })
  }

  const panelRequest =
    state.panel?.kind === 'request' ? (state.requests.find((r) => r.id === state.panel?.id) ?? null) : null
  const panelCall =
    state.panel?.kind === 'upcoming' ? (state.upcoming.find((c) => c.id === state.panel?.id) ?? null) : null
  const declineRequest = state.requests.find((r) => r.id === state.declineId) ?? null

  return (
    <>
      {anyPage ? (
        <PlaceholderDashboard />
      ) : (
        <div
          className={`flex flex-col px-10 pt-8 pb-12 ${layout.mainGap} max-xl:px-8 max-lg:px-6 max-lg:pt-6 max-sm:gap-6 max-sm:px-4 max-sm:pt-5 ${
            layout.floatingLink ? 'max-lg:pb-28' : ''
          }`}
        >
          <PageHeader brandButton={layout.brandButton} />
          {layout.statsStrip ? <StatsStrip /> : null}

          <div className="flex items-start gap-6 max-xl:flex-col max-xl:items-stretch">
            {liveCall ? (
              <div className="hidden max-xl:block">
                <NextCallCard call={liveCall} phase={phase} clockSec={clockSec} onJoin={join} />
              </div>
            ) : null}

            <div className={`flex min-w-0 flex-1 flex-col ${layout.leftGap} max-xl:flex-none`}>
              <ToggleRow
                variant={layout.toggle}
                audience={state.audience}
                onAudience={(audience) => dispatch({ type: 'setAudience', audience })}
              />
              {state.audience === 'brands' ? (
                <div className="rounded-[14px] border border-line" role="tabpanel">
                  <EmptyState title="No brand call requests yet">
                    When a brand books a collab call, it’ll show up here.
                  </EmptyState>
                </div>
              ) : (
                <>
                  <RequestsSection
                    requests={state.requests}
                    layout={layout}
                    selectedId={state.panel?.kind === 'request' ? state.panel.id : null}
                    onView={(id) => dispatch({ type: 'openPanel', panel: { kind: 'request', id } })}
                    onDecline={(id) => dispatch({ type: 'startDecline', id })}
                    onAccept={(id) => dispatch({ type: 'accept', id })}
                  />
                  <UpcomingSection
                    calls={upcoming}
                    layout={layout}
                    phase={phase}
                    clockSec={clockSec}
                    menuFor={state.menuFor}
                    onDetails={(id) => dispatch({ type: 'openPanel', panel: { kind: 'upcoming', id } })}
                    onOpenMenu={(id) => dispatch({ type: 'openMenu', id })}
                    onCloseMenu={closeMenu}
                    onCancelAll={cancelAll}
                    onJoin={join}
                  />
                </>
              )}
            </div>

            <RightColumn
              layout={layout}
              phase={phase}
              clockSec={clockSec}
              nextCall={liveCall}
              requestCount={state.requests.length}
              upcomingCount={upcoming.length}
              onJoin={join}
            />
          </div>

          {live && state.audience === 'fans' && upcoming.length > 0 ? (
            <button
              type="button"
              onClick={cancelAll}
              className="flex h-[42px] cursor-pointer items-center justify-center self-center rounded-[10px] bg-[#e5484d] px-[18px] text-[14px] leading-[18px] font-semibold text-white transition-colors hover:bg-[#ce4044] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e5484d] max-sm:w-full"
            >
              Cancel all upcoming calls
            </button>
          ) : null}
        </div>
      )}

      {layout.floatingLink && !anyPage ? <FloatingBookingLink /> : null}

      {panelRequest ? (
        <DetailsPanel
          kind="request"
          request={panelRequest}
          onClose={closePanel}
          onDecline={() => dispatch({ type: 'startDecline', id: panelRequest.id })}
          onAccept={() => dispatch({ type: 'accept', id: panelRequest.id })}
        />
      ) : null}
      {panelCall ? <DetailsPanel kind="upcoming" call={panelCall} onClose={closePanel} /> : null}

      {declineRequest ? (
        <DeclineModal
          key={declineRequest.id}
          request={declineRequest}
          onCancel={cancelDecline}
          onConfirm={() => dispatch({ type: 'confirmDecline' })}
        />
      ) : null}

      {state.toast ? (
        <Toast
          toast={state.toast}
          onUndo={() => {
            if (live && state.toast?.undo?.type === 'restore-upcoming') liveCallActions.restore()
            dispatch({ type: 'undo' })
          }}
        />
      ) : null}

      {demoRoom && liveCall ? (
        <CallRoom
          call={liveCall}
          clockSec={clockSec}
          onLeave={leaveRoom}
          onEnd={() => {
            setDemoRoom(false)
            setDemoEnded(true)
          }}
        />
      ) : null}

      {!live && !demoRoom && state.notification && liveCall ? (
        <CallNotification
          kind={state.notification}
          call={liveCall}
          clockSec={clockSec}
          onClose={() => dispatch({ type: 'dismissNotification' })}
          onRemind={() => dispatch({ type: 'remindLater' })}
          onJoin={join}
        />
      ) : null}
    </>
  )
}
