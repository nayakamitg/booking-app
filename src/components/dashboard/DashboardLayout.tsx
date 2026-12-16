import { ListIcon, XIcon } from '@phosphor-icons/react'
import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { InitialAvatar } from '../ui/Avatar'
import { Sidebar, type SidebarVariant } from './Sidebar'

/**
 * Creator dashboard shell.
 *
 * ≥1024px: fixed-width sidebar + scrolling main column. In Figma the main column starts at
 * x=260 (it overlaps the 266px sidebar by 6px) with 40px side padding, so content begins at x=300.
 *
 * <1024px: the sidebar becomes a slide-in drawer opened from a sticky 56px top bar.
 */
export function DashboardLayout({ children, sidebar }: { children: ReactNode; sidebar?: SidebarVariant }) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return
    const close = () => setMenuOpen(false)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    const wide = window.matchMedia('(min-width: 1024px)')
    const onResize = () => wide.matches && close()
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onResize)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onResize)
      document.body.style.overflow = prev
    }
  }, [menuOpen])

  return (
    <div className="flex min-h-screen bg-white max-lg:flex-col">
      <Sidebar variant={sidebar} />

      <header className="sticky top-0 z-40 flex h-14 shrink-0 items-center gap-3 border-b border-line bg-white/95 px-4 backdrop-blur-sm sm:px-6 lg:hidden">
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          aria-expanded={menuOpen}
          className="-ml-2 flex size-10 items-center justify-center rounded-[10px] text-ink transition-colors hover:bg-soft"
        >
          <ListIcon size={22} color="#353241" />
        </button>
        <Link to="/" className="flex items-center gap-2">
          <span className="size-6 rounded-[6px] bg-ink-strong" />
          <span className="font-geist text-[16px] leading-6 font-semibold text-ink">Creators.app</span>
        </Link>
        <span className="ml-auto">
          <InitialAvatar initials="KD" size={32} />
        </span>
      </header>

      {menuOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="animate-fade-in absolute inset-0 bg-[#18171d]/45" onClick={() => setMenuOpen(false)} />
          <div className="animate-slide-in-left absolute inset-y-0 left-0 flex max-w-[86vw]">
            <Sidebar variant={sidebar} mode="drawer" onNavigate={() => setMenuOpen(false)} />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="absolute top-5 right-3 flex size-9 items-center justify-center rounded-full text-ink transition-colors hover:bg-white"
            >
              <XIcon size={18} color="#353241" />
            </button>
          </div>
        </div>
      ) : null}

      <main className="relative min-w-0 flex-1 max-sm:pb-20 lg:-ml-[6px]">{children}</main>
    </div>
  )
}
