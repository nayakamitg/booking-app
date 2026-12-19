import { BellIcon, CalendarIcon, WalletIcon, type Icon } from '@phosphor-icons/react'
import { pad2 } from '@/features/calls/utils/callTime'
import { BRAND_REQUESTS, BRAND_CALLS_THIS_WEEK } from '@/features/calls/data/mockCalls'

type StatCardsProps = { requestCount: number; upcomingCount: number; nextLabel: string }

export function StatCards({ requestCount, upcomingCount, nextLabel }: StatCardsProps) {
  return (
    <div className="flex flex-col gap-4 max-xl:col-span-full max-xl:grid max-xl:grid-cols-3 max-sm:grid-cols-2 max-sm:gap-3">
      <div className="flex gap-4 max-xl:contents">
        <SmallStat
          icon={BellIcon}
          label="Needs your response"
          value={pad2(requestCount + BRAND_REQUESTS)}
          sub={`${requestCount} from fans · ${BRAND_REQUESTS} from brands`}
        />
        <SmallStat
          icon={CalendarIcon}
          label="Upcoming this week"
          value={pad2(upcomingCount + BRAND_CALLS_THIS_WEEK)}
          sub={nextLabel}
        />
      </div>
      <div className="flex flex-col gap-2 rounded-[14px] border border-line p-5 max-xl:justify-center max-sm:col-span-full">
        <div className="flex items-center gap-2">
          <WalletIcon size={16} color="#353241" className="shrink-0" aria-hidden />
          <p className="text-[13px] leading-[17px] font-medium text-muted">Earned from calls · Oct</p>
        </div>
        <p className="text-[24px] leading-[31px] font-semibold text-ink-strong">₹24,300</p>
        <p className="text-[12px] leading-4 text-faint">+18% vs September</p>
      </div>
    </div>
  )
}

function SmallStat({ icon: IconCmp, label, value, sub }: { icon: Icon; label: string; value: string; sub: string }) {
  return (
    <div className="flex h-[139px] min-w-0 flex-1 flex-col gap-2 rounded-[14px] border border-line p-3 max-xl:h-auto max-xl:min-h-[139px]">
      <div className="flex items-center gap-2">
        <IconCmp size={16} color="#353241" className="shrink-0" aria-hidden />
        <p className="min-w-0 flex-1 text-[13px] leading-[17px] font-medium text-muted">{label}</p>
      </div>
      <p className="text-[24px] leading-[31px] font-semibold text-ink-strong">{value}</p>
      <p className="text-[12px] leading-4 text-faint">{sub}</p>
    </div>
  )
}
