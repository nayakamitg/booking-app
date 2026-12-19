import {
  MicrophoneIcon,
  MicrophoneSlashIcon,
  PhoneDisconnectIcon,
  VideoCameraIcon,
  VideoCameraSlashIcon,
  type Icon,
} from '@phosphor-icons/react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { PEOPLE } from '@/assets/people'
import { LetterAvatar } from './Bits'
import { btn } from './buttonStyles'
import { KIND_LABEL } from '@/features/calls/constants'
import { pad2 } from '@/features/calls/utils/callTime'
import type { UpcomingCall } from '@/features/calls/types'

type Props = {
  call: UpcomingCall
  clockSec: number
  onLeave: () => void
  onEnd: () => void
}

type Media = { stream: MediaStream | null; error: string | null }

function useLocalMedia(video: boolean): Media {
  const [media, setMedia] = useState<Media>({ stream: null, error: null })

  useEffect(() => {
    let cancelled = false
    let stream: MediaStream | null = null
    const stop = (s: MediaStream | null) => s?.getTracks().forEach((t) => t.stop())

    const open = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true, video })
        // The dialog may have closed while the permission prompt was open.
        if (cancelled) return stop(stream)
        setMedia({ stream, error: null })
      } catch {
        if (!cancelled) {
          setMedia({
            stream: null,
            error: video
              ? 'Camera or mic is unavailable. You can still join.'
              : 'Mic is unavailable. You can still join.',
          })
        }
      }
    }
    void open()

    return () => {
      cancelled = true
      stop(stream)
    }
  }, [video])

  return media
}

function formatTimer(sec: number) {
  const s = Math.max(0, sec)
  return `${pad2(Math.floor(s / 60))}:${pad2(s % 60)}`
}

export function CallRoom({ call, clockSec, onLeave, onEnd }: Props) {
  const video = call.kind === 'video'
  const { stream, error } = useLocalMedia(video)
  const [joined, setJoined] = useState(false)
  const [micOn, setMicOn] = useState(true)
  const [camOn, setCamOn] = useState(true)
  const [seconds, setSeconds] = useState(0)
  const dialogRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  const connected = joined && clockSec >= 0

  useEffect(() => {
    dialogRef.current?.focus({ preventScroll: true })
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [])

  useEffect(() => {
    if (joined) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onLeave()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [joined, onLeave])

  useEffect(() => {
    if (!connected) return
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => window.clearInterval(id)
  }, [connected])

  useEffect(() => {
    stream?.getAudioTracks().forEach((t) => (t.enabled = micOn))
    stream?.getVideoTracks().forEach((t) => (t.enabled = camOn))
  }, [stream, micOn, camOn])

  useEffect(() => {
    if (videoRef.current) videoRef.current.srcObject = stream
  }, [stream, joined])

  const showSelfVideo = video && camOn && !!stream

  const self = (
    <>
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className={`size-full -scale-x-100 object-cover ${showSelfVideo ? '' : 'hidden'}`}
      />
      {showSelfVideo ? null : (
        <div className="flex size-full items-center justify-center text-[13px] font-medium text-[#c8c7d0]">
          {!video ? 'You' : stream ? 'Camera is off' : error ? 'No camera' : 'Starting camera…'}
        </div>
      )}
    </>
  )

  const controls = (
    <div className="flex items-center justify-center gap-3">
      <Toggle
        on={micOn}
        onClick={() => setMicOn((v) => !v)}
        label={micOn ? 'Mute microphone' : 'Unmute microphone'}
        icons={[MicrophoneIcon, MicrophoneSlashIcon]}
      />
      {video ? (
        <Toggle
          on={camOn}
          onClick={() => setCamOn((v) => !v)}
          label={camOn ? 'Turn camera off' : 'Turn camera on'}
          icons={[VideoCameraIcon, VideoCameraSlashIcon]}
        />
      ) : null}
      {joined ? (
        <button
          type="button"
          onClick={connected ? onEnd : onLeave}
          aria-label={connected ? 'End call' : 'Leave waiting room'}
          className="flex h-11 w-[64px] cursor-pointer items-center justify-center rounded-full bg-[#d94848] text-white transition-colors hover:bg-[#c73d3d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d94848]"
        >
          <PhoneDisconnectIcon size={22} aria-hidden />
        </button>
      ) : null}
    </div>
  )

  return createPortal(
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div
        className="animate-fade-in absolute inset-0 bg-[#18171d]/45"
        onClick={joined ? undefined : onLeave}
        aria-hidden
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="call-room-title"
        tabIndex={-1}
        className={`animate-pop-in relative flex max-h-full w-full flex-col gap-[18px] overflow-y-auto rounded-[18px] bg-white p-7 shadow-[0_8px_24px_rgba(0,0,0,0.2)] outline-none max-sm:p-5 ${
          joined ? 'max-w-[880px]' : 'max-w-[560px]'
        }`}
      >
        <div className="flex items-start gap-3">
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <h2 id="call-room-title" className="text-[19px] leading-[25px] font-semibold text-ink-strong">
              {joined ? `Call with ${call.name}` : 'Ready to join?'}
            </h2>
            <p className="text-[13px] leading-[17px] text-muted">
              {call.name} · {KIND_LABEL[call.kind]} · {call.minutes} min · {call.startTime}
            </p>
          </div>
          {connected ? (
            <span className="flex h-7 items-center gap-[6px] rounded-full bg-[#ffebeb] px-[10px] text-[12px] font-medium text-[#be2828] tabular-nums">
              <span className="size-[6px] animate-pulse rounded-full bg-[#d94848]" aria-hidden />
              {formatTimer(seconds)}
            </span>
          ) : null}
        </div>

        {joined ? (
          <>
            <div className="relative aspect-video w-full overflow-hidden rounded-[14px] bg-ink-strong max-sm:aspect-[3/4]">
              {connected ? (
                <div className="flex size-full flex-col items-center justify-center gap-3">
                  <img
                    src={PEOPLE[call.person].src}
                    alt=""
                    className="size-[132px] rounded-full bg-[#2e2d34] object-cover max-sm:size-[104px]"
                  />
                  <p className="text-[15px] leading-5 font-semibold text-white">{call.name}</p>
                </div>
              ) : (
                <div className="flex size-full flex-col items-center justify-center gap-3 px-6 text-center">
                  <LetterAvatar letter={call.initial} size={64} fontSize={24} lineHeight={30} dark />
                  <p className="text-[15px] leading-5 font-semibold text-white">Waiting for {call.first} to join…</p>
                  <p className="text-[13px] leading-[17px] text-[#c8c7d0] tabular-nums">
                    Call starts in {formatTimer(-clockSec)}
                  </p>
                </div>
              )}
              <div className="absolute right-3 bottom-3 h-[120px] w-[180px] overflow-hidden rounded-[12px] border border-white/15 bg-[#2e2d34] max-sm:h-[104px] max-sm:w-[84px]">
                {self}
              </div>
            </div>
            {controls}
          </>
        ) : (
          <>
            <div className="aspect-video w-full overflow-hidden rounded-[14px] bg-ink-strong">{self}</div>
            {error ? <p className="text-center text-[12px] leading-4 text-muted">{error}</p> : null}
            {controls}
            <div className="flex gap-[10px]">
              <button type="button" onClick={onLeave} className={`${btn.secondaryMd} flex-1`}>
                Not now
              </button>
              <button type="button" onClick={() => setJoined(true)} className={`${btn.primaryMd} flex-1`}>
                {clockSec >= 0 ? 'Join now' : 'Enter waiting room'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>,
    document.body,
  )
}

type ToggleProps = { on: boolean; onClick: () => void; label: string; icons: [Icon, Icon] }

function Toggle({ on, onClick, label, icons: [OnIcon, OffIcon] }: ToggleProps) {
  const IconCmp = on ? OnIcon : OffIcon
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`flex size-11 cursor-pointer items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong ${
        on ? 'border-line bg-white text-ink hover:bg-soft' : 'border-transparent bg-ink-strong text-white'
      }`}
    >
      <IconCmp size={20} aria-hidden />
    </button>
  )
}
