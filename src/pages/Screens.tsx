import { ArrowUpRightIcon } from '@phosphor-icons/react'
import { Link } from 'react-router-dom'
import { SCREEN_GROUPS } from './screensIndex'

/**
 * Reviewer index: every Figma frame mapped to the route/state that reproduces it.
 * Not part of the design — a convenience for checking the build against Figma.
 */
export default function Screens() {
  return (
    <div className="min-h-screen bg-canvas px-6 py-12 font-geist text-ink max-sm:px-4 max-sm:py-8">
      <div className="mx-auto max-w-[1100px]">
        <div className="flex items-center gap-2">
          <span className="size-6 rounded-[6px] bg-ink-strong" />
          <span className="text-[16px] leading-6 font-semibold">Creators.app</span>
        </div>
        <h1 className="mt-6 text-[28px] leading-9 font-semibold text-ink-strong max-sm:text-[24px] max-sm:leading-8">
          Screen index
        </h1>
        <p className="mt-2 max-w-[720px] text-[15px] leading-6 text-muted">
          Every frame from the Figma file, linked to the live screen that reproduces it. All screens are interactive —
          the links below just jump straight to a given state. Best viewed at 1440px wide.
        </p>

        <div className="mt-6 flex flex-wrap gap-3 max-sm:flex-col">
          <Link
            to="/"
            className="flex items-center gap-2 rounded-[10px] bg-ink-strong px-[18px] py-[11px] text-[14px] leading-[18px] font-semibold text-white hover:opacity-90"
          >
            Start the login flow
          </Link>
          <Link
            to="/bookings"
            className="flex items-center gap-2 rounded-[10px] border border-line bg-white px-[18px] py-[11px] text-[14px] leading-[18px] font-semibold text-ink-strong hover:bg-soft"
          >
            Open the bookings dashboard
          </Link>
        </div>

        <section className="mt-8 rounded-[14px] border border-line bg-white p-6">
          <h2 className="text-[16px] leading-6 font-semibold text-ink-strong">Demo rules (no backend)</h2>
          <ul className="mt-3 grid gap-2 text-[14px] leading-[22px] text-muted md:grid-cols-2">
            <li>
              • <b className="font-semibold text-ink">aanya@example.com</b> is the existing account → password step. Any
              other valid email creates a new account.
            </li>
            <li>• Existing account: any password of 8+ characters logs in; shorter ones show “Incorrect password”.</li>
            <li>• New password must have 8+ characters with a letter, a number and a symbol.</li>
            <li>
              • Phone sign-in: any 10-digit number. OTP <b className="font-semibold text-ink">000000</b> is rejected,
              any other 6 digits verify.
            </li>
            <li>
              • Username <b className="font-semibold text-ink">aanya</b> is taken (suggestions appear). Photos must be
              PNG/JPG under 5MB.
            </li>
            <li>• Bookings data is mock data from the design; actions update it locally.</li>
          </ul>
        </section>

        {SCREEN_GROUPS.map((group) => (
          <section key={group.title} className="mt-10">
            <h2 className="text-[13px] leading-4 font-semibold tracking-[0.6px] text-muted uppercase">{group.title}</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((item) => (
                <Link
                  key={item.figma + item.to}
                  to={item.to}
                  className="group flex flex-col gap-1 rounded-[14px] border border-line bg-white p-4 transition-shadow hover:shadow-[0_4px_16px_rgba(0,0,0,0.06)]"
                >
                  <span className="flex items-start justify-between gap-3">
                    <span className="text-[15px] leading-[22px] font-semibold text-ink-strong">{item.name}</span>
                    <ArrowUpRightIcon size={16} color="#8a8a96" className="mt-1 shrink-0 group-hover:text-ink" />
                  </span>
                  <span className="text-[12px] leading-4 text-faint">
                    {item.figma === '—' ? 'Interactive' : `Figma ${item.figma}`}
                  </span>
                  <span className="mt-1 truncate font-mono text-[12px] leading-4 text-subtle">{item.to}</span>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
