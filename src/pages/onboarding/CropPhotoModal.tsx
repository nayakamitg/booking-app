import { ImageIcon, WarningIcon } from '@phosphor-icons/react'
import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { createPortal } from 'react-dom'
import { PrimaryButton } from '../../components/ui/Button'

const PREVIEW = 376
const RING = 280
const MIN_ZOOM = 1
const MAX_ZOOM = 3

type Props =
  | { status: 'ready'; src: string; onCancel: () => void; onSave: (dataUrl: string) => void }
  | { status: 'failed'; onCancel: () => void; onRetry: () => void }

/**
 * 3f — "Crop your photo" (After Upload) and "Upload failed" dialog.
 * 440 wide, radius 20, shadow 0 12 40 rgba(0,0,0,.25), padding 32, gap 20, over a white 17% scrim.
 * The circular crop is dimmed outside with a giant spread shadow, exactly like the Figma ring.
 */
export function CropPhotoModal(props: Props) {
  const { onCancel } = props

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onCancel()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onCancel])

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto px-6 pt-[max(24px,calc(160px_+_(100vh_-_960px)_/_2))] pb-6 max-sm:px-4 max-sm:pt-4">
      <div className="animate-fade-in fixed inset-0 bg-white/[0.17]" onClick={onCancel} aria-hidden />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="crop-title"
        className="animate-pop-in relative flex w-[440px] max-w-full flex-col items-center gap-5 rounded-[20px] bg-white p-8 shadow-[0_12px_40px_rgba(0,0,0,0.25)] max-sm:gap-4 max-sm:p-5"
      >
        {props.status === 'ready' ? <Cropper {...props} /> : <Failed {...props} />}
      </div>
    </div>,
    document.body,
  )
}

function Failed({ onCancel, onRetry }: { onCancel: () => void; onRetry: () => void }) {
  return (
    <>
      <h2 id="crop-title" className="font-inter text-[22px] leading-[27px] font-bold text-ink">
        Upload failed
      </h2>
      <p className="w-full text-center font-inter text-[13px] leading-4 text-muted">
        Check your connection and try again.
      </p>
      <div className="flex aspect-square w-[376px] max-w-full flex-col items-center justify-center rounded-[12px] bg-chip">
        <span className="flex size-14 items-center justify-center rounded-full bg-white">
          <WarningIcon size={28} color="#353241" />
        </span>
        <span className="mt-[14px] font-inter text-[14px] leading-[17px] font-medium text-ink">Upload failed</span>
      </div>
      <Actions onCancel={onCancel} primary="Try Again" onPrimary={onRetry} />
    </>
  )
}

function Cropper({ src, onCancel, onSave }: { src: string; onCancel: () => void; onSave: (url: string) => void }) {
  const [natural, setNatural] = useState<{ w: number; h: number } | null>(null)
  // Default zoom 1.5 puts the thumb where Figma draws it (~25% along the track).
  const [zoom, setZoom] = useState(1.5)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const drag = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null)
  // The preview is laid out at 376px and scaled down to fit narrow (phone) dialogs.
  const frameRef = useRef<HTMLDivElement>(null)
  const [fit, setFit] = useState(1)
  useLayoutEffect(() => {
    const el = frameRef.current
    if (!el) return
    const update = () => setFit(Math.min(1, el.clientWidth / PREVIEW))
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Image is drawn so its short side covers the 280px ring at zoom 1.
  const base = natural ? RING / Math.min(natural.w, natural.h) : 1
  const w = natural ? natural.w * base * zoom : 0
  const h = natural ? natural.h * base * zoom : 0

  const clamp = (o: { x: number; y: number }, ww = w, hh = h) => ({
    x: Math.min(Math.max(o.x, RING / 2 - ww / 2), ww / 2 - RING / 2),
    y: Math.min(Math.max(o.y, RING / 2 - hh / 2), hh / 2 - RING / 2),
  })

  const onPointerDown = (e: ReactPointerEvent) => {
    ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
    drag.current = { x: e.clientX, y: e.clientY, ox: offset.x, oy: offset.y }
  }
  const onPointerMove = (e: ReactPointerEvent) => {
    if (!drag.current) return
    // Pointer deltas are in screen px; the preview may be scaled down on phones.
    setOffset(
      clamp({
        x: drag.current.ox + (e.clientX - drag.current.x) / fit,
        y: drag.current.oy + (e.clientY - drag.current.y) / fit,
      }),
    )
  }

  const save = () => {
    if (!natural) return
    const img = new Image()
    img.onload = () => {
      const out = 320
      const canvas = document.createElement('canvas')
      canvas.width = out
      canvas.height = out
      const ctx = canvas.getContext('2d')!
      const scale = base * zoom // preview px per source px
      const sx = (w / 2 - offset.x - RING / 2) / scale
      const sy = (h / 2 - offset.y - RING / 2) / scale
      const size = RING / scale
      ctx.drawImage(img, sx, sy, size, size, 0, 0, out, out)
      onSave(canvas.toDataURL('image/jpeg', 0.9))
    }
    img.src = src
  }

  return (
    <>
      <h2 id="crop-title" className="font-inter text-[22px] leading-[27px] font-bold text-ink">
        Crop your photo
      </h2>
      <p className="w-full text-center font-inter text-[13px] leading-4 text-muted">
        For best results, use a PNG or JPG image at least 300 × 300px.
      </p>

      <div ref={frameRef} className="relative aspect-square w-[376px] max-w-full shrink-0">
        <div
          className="absolute top-0 left-0 cursor-grab touch-none overflow-hidden rounded-[12px] bg-chip select-none active:cursor-grabbing"
          style={{
            width: PREVIEW,
            height: PREVIEW,
            transform: fit < 1 ? `scale(${fit})` : undefined,
            transformOrigin: '0 0',
            borderRadius: 12 / fit,
          }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={() => (drag.current = null)}
          onPointerCancel={() => (drag.current = null)}
        >
          <img
            src={src}
            alt="Photo to crop"
            draggable={false}
            onLoad={(e) => setNatural({ w: e.currentTarget.naturalWidth, h: e.currentTarget.naturalHeight })}
            className="pointer-events-none absolute max-w-none"
            style={{
              width: w || undefined,
              height: h || undefined,
              left: PREVIEW / 2 - w / 2 + offset.x,
              top: PREVIEW / 2 - h / 2 + offset.y,
              opacity: natural ? 1 : 0,
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute rounded-full border-2 border-white shadow-[0_0_0_2000px_rgba(0,0,0,0.3)]"
            style={{ left: (PREVIEW - RING) / 2, top: (PREVIEW - RING) / 2, width: RING, height: RING }}
          />
        </div>
      </div>

      <div className="flex h-5 w-[376px] max-w-full items-center gap-[14px]">
        <button type="button" aria-label="Zoom out" onClick={() => setZoom((z) => Math.max(MIN_ZOOM, z - 0.25))}>
          <ImageIcon size={16} color="#353241" className="block" />
        </button>
        <div className="relative h-1 flex-1 rounded-full bg-line">
          <input
            type="range"
            min={MIN_ZOOM}
            max={MAX_ZOOM}
            step={0.01}
            value={zoom}
            aria-label="Zoom"
            onChange={(e) => {
              const z = Number(e.target.value)
              setZoom(z)
              if (natural) setOffset((o) => clamp(o, natural.w * base * z, natural.h * base * z))
            }}
            className="crop-range absolute -inset-y-2 inset-x-0 w-full cursor-pointer appearance-none bg-transparent"
          />
        </div>
        <button type="button" aria-label="Zoom in" onClick={() => setZoom((z) => Math.min(MAX_ZOOM, z + 0.25))}>
          <ImageIcon size={20} color="#353241" className="block" />
        </button>
      </div>

      <Actions onCancel={onCancel} primary="Save Photo" onPrimary={save} disabled={!natural} />
    </>
  )
}

function Actions({
  onCancel,
  primary,
  onPrimary,
  disabled,
}: {
  onCancel: () => void
  primary: string
  onPrimary: () => void
  disabled?: boolean
}) {
  return (
    <div className="flex w-full items-center gap-3">
      <button
        type="button"
        onClick={onCancel}
        className="h-[45px] flex-1 rounded-[8px] font-inter text-[14px] leading-[17px] font-medium text-muted outline-none hover:bg-chip focus-visible:bg-chip"
      >
        Cancel
      </button>
      <PrimaryButton font="inter" className="!w-[206px]" onClick={onPrimary} disabled={disabled}>
        {primary}
      </PrimaryButton>
    </div>
  )
}
