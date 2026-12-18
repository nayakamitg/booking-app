import { useEffect, useRef, type RefObject } from 'react'

export function useDismiss(ref: RefObject<HTMLElement | null>, onDismiss: () => void, active = true) {
  const handler = useRef(onDismiss)

  useEffect(() => {
    handler.current = onDismiss
  })

  useEffect(() => {
    if (!active) return
    const onPointerDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) handler.current()
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handler.current()
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [active, ref])
}
