import { CallRoom } from './CallRoom'
import { UPCOMING, LIVE_CALL_ID } from '@/features/calls/data/mockCalls'
import { liveCallActions, useLiveCall, withLiveTimes } from '@/features/calls/store/liveCall'
import { CallNotification } from './Overlays'

// Mounted by DashboardLayout so call alerts reach the creator on any dashboard page.
export function LiveCallLayer() {
  const { startAt, room, clockSec, notification } = useLiveCall()
  const base = UPCOMING.find((c) => c.id === LIVE_CALL_ID)
  if (!base) return null
  const call = withLiveTimes(base, startAt)

  return (
    <>
      {notification ? (
        <CallNotification
          kind={notification}
          call={call}
          clockSec={clockSec}
          onClose={() => liveCallActions.dismiss(notification)}
          onRemind={liveCallActions.remindLater}
          onJoin={liveCallActions.openRoom}
        />
      ) : null}
      {room ? (
        <CallRoom call={call} clockSec={clockSec} onLeave={liveCallActions.closeRoom} onEnd={liveCallActions.end} />
      ) : null}
    </>
  )
}
