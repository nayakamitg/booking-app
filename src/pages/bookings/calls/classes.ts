/**
 * Button recipes from the Figma "Button / …" frames.
 * sm = p8,14 · 13px/17 (35px with border, 33px without)
 * md = p11,18 · 14px/18 (42px with border, 40px without)
 */
const base =
  'inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong'
const sm = 'rounded-[10px] px-[14px] py-2 text-[13px] leading-[17px]'
const md = 'rounded-[10px] px-[18px] py-[11px] text-[14px] leading-[18px]'

const secondary = 'border border-line bg-white text-ink-strong hover:bg-[#f5f6f9] active:bg-line-soft'
const primary = 'bg-ink-strong text-white hover:bg-[#2e2d34] active:bg-black'
const danger = 'bg-[#d94848] text-white hover:bg-[#c73d3d] active:bg-[#b33535]'

export const btn = {
  secondarySm: `${base} ${sm} ${secondary}`,
  primarySm: `${base} ${sm} ${primary}`,
  dangerSm: `${base} ${sm} ${danger}`,
  secondaryMd: `${base} ${md} ${secondary}`,
  primaryMd: `${base} ${md} ${primary}`,
  dangerMd: `${base} ${md} ${danger}`,
  dangerOutlineMd: `${base} ${md} border border-[#d94848] bg-white text-[#d94848] hover:bg-[#fdf2f2] active:bg-[#fbe5e5]`,
}

/** Inline text links such as "View details ›" and "Past calls ›". */
export const textLink =
  'inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-[4px] underline-offset-2 transition-opacity hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong'

/** Small square/glyph buttons (✕, ⋯). */
export const iconButton =
  'inline-flex shrink-0 cursor-pointer items-center justify-center rounded-[8px] transition-colors hover:bg-[#f5f6f9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong'
