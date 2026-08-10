import { Wordmark } from '@/components/wordmark'
import { DotRow, LotusAccent } from '@/components/ornaments'

export function SiteHeader() {
  return (
    <header className="relative overflow-hidden border-b border-hh-green-line/60">
      {/* faint symmetric flourishes flanking the header */}
      <LotusAccent className="pointer-events-none absolute left-4 top-6 hidden h-6 w-6 text-hh-yellow/25 md:block" />
      <LotusAccent className="pointer-events-none absolute right-4 top-6 hidden h-6 w-6 text-hh-yellow/25 md:block" />

      <div className="mx-auto flex max-w-5xl flex-col items-center px-5 py-7 text-center md:py-10">
        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.32em] text-hh-pink md:text-xs">
          <span className="hidden h-px w-8 bg-hh-pink/50 sm:block" />
          Goa, India · 28 — 31 Oct 2026
          <span className="hidden h-px w-8 bg-hh-pink/50 sm:block" />
        </div>

        <Wordmark
          className="mt-3 text-[40px] md:text-[58px]"
          badgeClassName="text-[22px] md:text-[30px]"
        />

        <p className="mt-4 max-w-md text-pretty text-sm text-hh-cream/70 md:text-base">
          Claim your seat on the beach. Generate your official{' '}
          <span className="font-semibold text-hh-yellow">Builder ID</span> for
          Hacker House Goa 2026.
        </p>

        <DotRow count={13} className="mt-5 h-2 w-40 text-hh-yellow/60" />
      </div>
    </header>
  )
}
