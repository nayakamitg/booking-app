import { useCallback, useSyncExternalStore } from 'react'

/** Phones — matches Tailwind's `max-sm:` variant (< 640px). */
export const PHONE_QUERY = '(max-width: 639.98px)'

/** Live `window.matchMedia(query).matches`. */
export function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mql = window.matchMedia(query)
      mql.addEventListener('change', onChange)
      return () => mql.removeEventListener('change', onChange)
    },
    [query],
  )
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  )
}
