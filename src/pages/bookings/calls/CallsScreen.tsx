import { useCallback, useEffect, useReducer } from 'react'
import { useNavigate } from 'react-router-dom'
import { FloatingBookingLink } from '../../../components/dashboard/FloatingBookingLink'
import { EmptyState } from './Bits'
import { callsReducer, initCallsState } from './callsState'
import { LAYOUTS, LIVE_CALL_ID, phaseOf, type CallsSlug } from './data'
import { DeclineModal } from './DeclineModal'
import { DetailsPanel } from './DetailsPanel'
import { CallNotification, Toast } from './Overlays'
import { PageHeader, StatsStrip, ToggleRow } from './PageTop'
import { PlaceholderDashboard } from './PlaceholderDashboard'
import { RequestsSection } from './RequestsSection'
import { NextCallCard, RightColumn } from './RightColumn'
import { UpcomingSection } from './UpcomingSection'

const TOAST_MS = 6000

/**
 * The interactive Calls page. `slug` only seeds the initial state (and picks the
 * frame-specific chrome); everything after that is driven by clicks and the
 * simulated clock for today's call.
 */
export function CallsScreen({ slug }: { slug: CallsSlug }) {
  const [state, dispatch] = useReducer(callsReducer, slug, initCallsState)
  const navigate = useNavigate()
  const layout = LAYOUTS[slug]
  const anyPage = slug === 'notify-upcoming' || slug === 'notify-started'
  const phase = phaseOf(state.clockSec)

  // Simulated clock: one tick per second, relative to the start of today's call.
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

  const liveCall = state.upcoming.find((c) => c.id === LIVE_CALL_ID) ?? null

  const join = (mode: 'lobby' | 'join') => {
    if (anyPage) {
      // From "any page" the notification takes the creator to the Calls page.
      navigate(`/bookings?state=${mode === 'lobby' ? 'join-window' : 'call-started'}`)
      return
    }
    const who = liveCall?.first ?? 'your fan'
    dispatch({
      type: 'joinCall',
      text: mode === 'lobby' ? `Opening the lobby for your call with ${who}…` : `Joining your call with ${who}…`,
    })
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
            {/*
              Below 1280px the columns stack. The "Next call" card holds the only
              time-sensitive action (countdown + Join), so it moves above the lists
              instead of ending up below every request card.
            */}
            {liveCall ? (
              <div className="hidden max-xl:block">
                <NextCallCard call={liveCall} phase={phase} clockSec={state.clockSec} onJoin={join} />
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
                    calls={state.upcoming}
                    layout={layout}
                    phase={phase}
                    clockSec={state.clockSec}
                    menuFor={state.menuFor}
                    onDetails={(id) => dispatch({ type: 'openPanel', panel: { kind: 'upcoming', id } })}
                    onOpenMenu={(id) => dispatch({ type: 'openMenu', id })}
                    onCloseMenu={closeMenu}
                    onCancelAll={() => dispatch({ type: 'cancelAllUpcoming' })}
                    onJoin={join}
                  />
                </>
              )}
            </div>

            <RightColumn
              layout={layout}
              phase={phase}
              clockSec={state.clockSec}
              nextCall={liveCall}
              requestCount={state.requests.length}
              upcomingCount={state.upcoming.length}
              onJoin={join}
            />
          </div>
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

      {state.toast ? <Toast toast={state.toast} onUndo={() => dispatch({ type: 'undo' })} /> : null}

      {state.notification && liveCall ? (
        <CallNotification
          kind={state.notification}
          call={liveCall}
          clockSec={state.clockSec}
          onClose={() => dispatch({ type: 'dismissNotification' })}
          onRemind={() => dispatch({ type: 'remindLater' })}
          onJoin={join}
        />
      ) : null}
    </>
  )
}
