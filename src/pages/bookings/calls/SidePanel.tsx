import { useEffect, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

type Props = {
  onClose: () => void
  labelledBy: string
  children: ReactNode
}

/**
 * Right-hand sheet (Figma "Panel / Fan request details"): 500px wide, full height,
 * left radius 16, shadow -8 0 32 rgba(0,0,0,.16), over a #18171d @ 22% scrim.
 */
export function SidePanel({ onClose, labelledBy, children }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null)

  // Move focus into the sheet so keyboard users land inside it.
  useEffect(() => {
    dialogRef.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  return createPortal(
    <div className="fixed inset-0 z-40">
      <div className="animate-fade-in absolute inset-0 bg-[#18171d]/[0.22]" onClick={onClose} aria-hidden />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        tabIndex={-1}
        aria-labelledby={labelledBy}
        className="animate-slide-in-right absolute top-0 right-0 flex h-full w-[500px] max-w-full flex-col overflow-y-auto rounded-l-[16px] bg-white outline-none shadow-[-8px_0_32px_rgba(0,0,0,0.16)] max-sm:w-full max-sm:rounded-none"
      >
        {children}
      </div>
    </div>,
    document.body,
  )
}
