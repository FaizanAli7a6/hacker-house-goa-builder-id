import { cn } from '@/lib/utils'

/**
 * The stacked HACKER / HOUSE lockup with the गोवा (Goa) pink badge.
 * Used in the site header and on the ID card.
 */
export function Wordmark({
  className,
  badgeClassName,
}: {
  className?: string
  badgeClassName?: string
}) {
  return (
    <div className={cn('relative inline-block leading-[0.82]', className)}>
      <span className="block font-serif font-black tracking-tight text-hh-yellow">
        HACKER
      </span>
      <span className="block font-serif font-black tracking-tight text-hh-yellow">
        HOUSE
      </span>
      <span
        className={cn(
          'absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2',
          'rounded-md bg-hh-pink px-[0.35em] py-[0.02em] font-deva font-extrabold text-white',
          'shadow-[0_2px_0_rgba(0,0,0,0.25)] rotate-[-3deg]',
          badgeClassName,
        )}
      >
        गोवा
      </span>
    </div>
  )
}

/** Single-line inline mark for tight spaces (footer / meta). */
export function WordmarkInline({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'font-serif font-black tracking-tight text-hh-yellow',
        className,
      )}
    >
      HACKER HOUSE{' '}
      <span className="font-deva font-extrabold text-hh-pink">गोवा</span>
    </span>
  )
}
