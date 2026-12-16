const STAT_CARDS = [0, 1, 2, 3]
const PANELS = [0, 1]
const LINES = [320, 220, 320, 220, 320, 220]

/**
 * Stand-in "any page" of the dashboard behind the call notifications
 * (Figma C51 "Main (placeholder dashboard)").
 */
export function PlaceholderDashboard() {
  return (
    <div className="flex flex-col gap-6 px-10 pt-8 pb-8 max-xl:px-8 max-lg:px-6 max-lg:pt-6 max-sm:gap-4 max-sm:px-4 max-sm:pt-5">
      <h1 className="text-[24px] leading-[31px] font-semibold text-ink-strong">Good afternoon, Aanya</h1>
      <p className="text-[14px] leading-[18px] text-muted">Here’s what’s happening with your page today.</p>
      <div className="grid grid-cols-4 gap-4 max-xl:grid-cols-2 max-sm:gap-3" aria-hidden>
        {STAT_CARDS.map((i) => (
          <div
            key={i}
            className="flex h-[110px] flex-col gap-[10px] rounded-[14px] border border-line bg-white p-5 max-sm:h-[96px] max-sm:p-4"
          >
            <span className="h-[10px] w-[90px] rounded-[5px] bg-[#d8d5cf]" />
            <span className="h-[22px] w-[60px] rounded-[6px] bg-line" />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-4 max-md:grid-cols-1 max-sm:gap-3" aria-hidden>
        {PANELS.map((i) => (
          <div
            key={i}
            className="flex h-[380px] flex-col gap-3 rounded-[14px] border border-line bg-white p-5 max-md:h-[220px] max-sm:p-4"
          >
            {LINES.map((w, j) => (
              <span
                key={j}
                className={`h-[10px] rounded-[5px] max-xl:max-w-full ${j === 0 ? 'bg-[#d8d5cf]' : 'bg-line'}`}
                style={{ width: w }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
