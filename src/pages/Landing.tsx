import { Link } from 'react-router-dom'

/**
 * Landing Page — Lo-Fi (Dummy), 1440 × 1396.
 * Entry point of the prototype: "Sign In" / "Join as a Creator" / "Get Started" open 3a.
 */
export default function Landing() {
  return (
    <div className="min-h-screen bg-[#fafafa] font-inter">
      <header className="flex h-[65px] items-center justify-between gap-4 bg-[#f5f5f5] px-6 py-4 max-sm:px-4">
        <div className="h-6 w-[110px] shrink-0 bg-[#bfbfbf] max-sm:w-[84px]" aria-label="Logo" />
        <nav className="hidden items-center gap-8 md:flex">
          {['Nav 1', 'Nav 2', 'Nav 3', 'Nav 4'].map((n) => (
            <a key={n} href="#" className="text-[14px] leading-[17px] text-[#737373] hover:text-[#333]">
              {n}
            </a>
          ))}
        </nav>
        <div className="flex items-center justify-end gap-6 max-sm:gap-4 lg:w-[466.67px]">
          <Link to="/signin" className="text-[14px] leading-[17px] whitespace-nowrap text-[#000100] hover:underline">
            Sign In
          </Link>
          <Link
            to="/signin"
            className="h-[33px] rounded-[4px] bg-[#1e1e1e] px-4 py-2 text-[14px] leading-[17px] whitespace-nowrap text-white hover:bg-black max-sm:px-3"
          >
            Join as a Creator
          </Link>
        </div>
      </header>

      <main className="flex min-h-[1331px] flex-col items-center gap-5 px-6 py-24 max-md:min-h-0 max-md:py-16 max-sm:px-4 max-sm:py-12">
        <p className="text-[12px] leading-[15px] tracking-[0.1em] text-[#8c8c8c]">PLACEHOLDER EYEBROW TEXT</p>
        <h1 className="w-[760px] max-w-full text-center text-[48px] leading-[58px] font-bold text-[#333333] max-md:text-[40px] max-md:leading-[48px] max-sm:text-[32px] max-sm:leading-[40px]">
          Lo-Fi Dummy Headline Goes Here
        </h1>
        <p className="w-[560px] max-w-full text-center text-[18px] leading-[22px] text-[#737373] max-sm:text-[16px]">
          Placeholder supporting copy for the dummy landing page. This text stands in for real messaging until content
          is finalized.
        </p>
        <div className="flex flex-wrap items-start justify-center gap-3">
          <Link
            to="/signin"
            className="rounded-[4px] bg-[#4d4d4d] px-6 py-3 text-[14px] leading-[17px] text-white hover:bg-[#3d3d3d]"
          >
            Get Started
          </Link>
          <a
            href="#"
            className="rounded-[4px] border border-[#b3b3b3] px-6 py-3 text-[14px] leading-[17px] text-[#4d4d4d] hover:bg-white"
          >
            Learn More
          </a>
        </div>
        <div className="flex h-[460px] w-[1000px] max-w-full items-center justify-center bg-[#d9d9d9] max-md:h-[320px] max-sm:h-[220px]">
          <span className="text-[14px] leading-[17px] text-[#8c8c8c]">IMAGE PLACEHOLDER</span>
        </div>
      </main>
    </div>
  )
}
