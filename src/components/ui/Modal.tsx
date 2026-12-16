import { useEffect, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

type ModalProps = {
  open: boolean
  onClose: () => void
  children: ReactNode
  /** Panel width in px (Figma modals are 560 wide); capped to the viewport minus 16px each side. */
  width?: number
  /** Scrim colour; Figma uses #18171d at 45% for dashboard modals. */
  scrimClassName?: string
  panelClassName?: string
  /** Distance from the top of the viewport; omit to centre vertically. */
  top?: number
  labelledBy?: string
}

/**
 * Dashboard modal shell (Figma "Modal / …": white, radius 18, padding 28, gap 18,
 * shadow 0 8 24 rgba(0,0,0,.2)). Closes on Escape and on scrim click.
 */
export function Modal({
  open,
  onClose,
  children,
  width = 560,
  scrimClassName = 'bg-[#18171d]/45',
  panelClassName = 'rounded-[18px] p-7 gap-[18px] shadow-[0_8px_24px_rgba(0,0,0,0.2)] max-sm:p-5',
  top,
  labelledBy,
}: ModalProps) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  if (!open) return null

  return createPortal(
    <div
      className={`fixed inset-0 z-50 flex justify-center overflow-y-auto ${top === undefined ? 'items-center' : 'items-start'}`}
      style={top === undefined ? undefined : { paddingTop: top }}
    >
      <div className={`animate-fade-in fixed inset-0 ${scrimClassName}`} onClick={onClose} aria-hidden />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        className={`animate-pop-in relative my-6 flex flex-col bg-white ${panelClassName}`}
        style={{ width: `min(${width}px, calc(100vw - 32px))` }}
      >
        {children}
      </div>
    </div>,
    document.body,
  )
}
