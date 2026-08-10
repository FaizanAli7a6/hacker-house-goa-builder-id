import type { SVGProps } from 'react'

/**
 * Goan / Indian-inspired decorative line-work.
 * All pieces use currentColor so they can be themed (yellow / pink / mint).
 * They are geometric flourishes meant to FRAME content, never to sit behind faces.
 */

/** Curved botanical scroll for card corners. Mirror with CSS transforms. */
export function CornerFlourish(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" {...props}>
      <path
        d="M6 6c34 0 62 6 82 26 14 14 20 34 20 62"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M6 20c26 2 46 10 60 26"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* upper leaf curl */}
      <path
        d="M52 8c14-2 24 2 30 12 4 7 3 15-3 18-6 3-13-1-13-8 0-6 5-9 11-8"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* lower leaf curl */}
      <path
        d="M8 52c-2 14 2 24 12 30 7 4 15 3 18-3 3-6-1-13-8-13-6 0-9 5-8 11"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="102" cy="102" r="3.4" fill="currentColor" />
      <circle cx="30" cy="14" r="2.2" fill="currentColor" />
      <circle cx="14" cy="30" r="2.2" fill="currentColor" />
    </svg>
  )
}

/** Small four-petal / lotus accent used as a divider or side accent. */
export function LotusAccent(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" {...props}>
      <path
        d="M20 4c3 6 3 10 0 16-3-6-3-10 0-16Z"
        fill="currentColor"
      />
      <path d="M36 20c-6 3-10 3-16 0 6-3 10-3 16 0Z" fill="currentColor" />
      <path d="M20 36c-3-6-3-10 0-16 3 6 3 10 0 16Z" fill="currentColor" />
      <path d="M4 20c6-3 10-3 16 0-6 3-10 3-16 0Z" fill="currentColor" />
      <circle cx="20" cy="20" r="2.6" fill="currentColor" />
    </svg>
  )
}

/** Slim leafy sprig — a little vertical botanical accent. */
export function Sprig(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 60" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 58V8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M12 20c6-1 9-4 10-11-6 1-9 4-10 11Z"
        fill="currentColor"
      />
      <path
        d="M12 32c-6-1-9-4-10-11 6 1 9 4 10 11Z"
        fill="currentColor"
      />
      <circle cx="12" cy="5" r="3" fill="currentColor" />
    </svg>
  )
}

/**
 * Symmetric botanical vine used to frame the top and bottom edges of the card.
 * A central sprout with mirrored leafy scrolls sweeping outward — pure linework
 * so it never competes with the name or photo.
 */
export function EdgeVine(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 240 34" fill="none" aria-hidden="true" {...props}>
      <g stroke="currentColor" strokeLinecap="round" fill="none">
        {/* central baseline */}
        <path d="M20 17h200" strokeWidth="1.5" opacity="0.45" />
        {/* right sweep */}
        <path d="M120 17c26 0 40-4 52-14 6-5 14-3 15 4" strokeWidth="2.4" />
        <path d="M150 13c8-6 18-6 26-1" strokeWidth="1.8" opacity="0.8" />
        <path d="M172 9c5-1 9 1 11 6-6 2-10 0-11-6Z" strokeWidth="1.6" fill="currentColor" />
        {/* left sweep (mirrored) */}
        <path d="M120 17c-26 0-40-4-52-14-6-5-14-3-15 4" strokeWidth="2.4" />
        <path d="M90 13c-8-6-18-6-26-1" strokeWidth="1.8" opacity="0.8" />
        <path d="M68 9c-5-1-9 1-11 6 6 2 10 0 11-6Z" strokeWidth="1.6" fill="currentColor" />
      </g>
      {/* central lotus bud */}
      <path d="M120 6c2.4 4.6 2.4 8 0 12-2.4-4-2.4-7.4 0-12Z" fill="currentColor" />
      <circle cx="120" cy="21" r="2.2" fill="currentColor" />
      <circle cx="34" cy="9" r="1.8" fill="currentColor" />
      <circle cx="206" cy="9" r="1.8" fill="currentColor" />
    </svg>
  )
}

/** A row of graduated dots (mirrors the dotted arcs in the artwork). */
export function DotRow({
  count = 7,
  ...props
}: { count?: number } & SVGProps<SVGSVGElement>) {
  const dots = Array.from({ length: count })
  const w = count * 12
  return (
    <svg viewBox={`0 0 ${w} 12`} fill="none" aria-hidden="true" {...props}>
      {dots.map((_, i) => (
        <circle key={i} cx={6 + i * 12} cy={6} r={2.2} fill="currentColor" />
      ))}
    </svg>
  )
}
