'use client'

import { forwardRef } from 'react'
import { cn } from '@/lib/utils'
import {
  CornerFlourish,
  LotusAccent,
  DotRow,
  Sprig,
  EdgeVine,
} from '@/components/ornaments'

export interface BuilderIdCardProps {
  firstName: string
  lastName: string
  role: string
  title: string
  photoUrl: string | null
}

/**
 * The official Hacker House Goa 2026 Builder ID card.
 * Rendered at a fixed base width (CARD_WIDTH) so PNG export is pixel-consistent.
 * Scale it for responsive display via a transform on a parent wrapper.
 */
export const CARD_WIDTH = 384

export const BuilderIdCard = forwardRef<HTMLDivElement, BuilderIdCardProps>(
  function BuilderIdCard({ firstName, lastName, role, title, photoUrl }, ref) {
    const first = (firstName || 'FIRST').trim()
    const last = (lastName || 'LAST').trim()
    const displayTitle = (title || 'Builder').trim()
    const displayRole = (role || 'Select a role').trim()

    // Keep the full name on ONE line — scale the type down as it gets longer.
    const fullName = `${first} ${last}`.replace(/\s+/g, ' ')
    const nameLen = fullName.length
    const nameSize =
      nameLen > 22 ? 18 : nameLen > 18 ? 21 : nameLen > 14 ? 25 : nameLen > 10 ? 29 : 33

    return (
      <div
        ref={ref}
        style={{ width: CARD_WIDTH }}
        className="relative overflow-hidden rounded-[18px] bg-hh-green-deep text-hh-cream"
      >
        {/* Elegant double-line yellow frame */}
        <div className="pointer-events-none absolute inset-[9px] rounded-[13px] border-2 border-hh-yellow" />
        <div className="pointer-events-none absolute inset-[14px] rounded-[10px] border border-hh-yellow/40" />

        {/* Symmetric botanical edge vines (top + bottom) */}
        <EdgeVine className="pointer-events-none absolute left-1/2 top-[16px] h-[26px] w-[62%] -translate-x-1/2 text-hh-yellow/80" />
        <EdgeVine className="pointer-events-none absolute bottom-[16px] left-1/2 h-[26px] w-[62%] -translate-x-1/2 -scale-y-100 text-hh-yellow/80" />

        {/* Layered corner flourishes (mirrored) */}
        <CornerFlourish className="pointer-events-none absolute left-[13px] top-[13px] h-16 w-16 text-hh-yellow/90" />
        <CornerFlourish className="pointer-events-none absolute right-[13px] top-[13px] h-16 w-16 -scale-x-100 text-hh-yellow/90" />
        <CornerFlourish className="pointer-events-none absolute bottom-[13px] left-[13px] h-16 w-16 -scale-y-100 text-hh-yellow/90" />
        <CornerFlourish className="pointer-events-none absolute bottom-[13px] right-[13px] h-16 w-16 -scale-100 text-hh-yellow/90" />

        {/* Subtle hot-pink micro-accents tucked into each corner */}
        <span className="pointer-events-none absolute left-[19px] top-[19px] h-1.5 w-1.5 rotate-45 bg-hh-pink" />
        <span className="pointer-events-none absolute right-[19px] top-[19px] h-1.5 w-1.5 rotate-45 bg-hh-pink" />
        <span className="pointer-events-none absolute bottom-[19px] left-[19px] h-1.5 w-1.5 rotate-45 bg-hh-pink" />
        <span className="pointer-events-none absolute bottom-[19px] right-[19px] h-1.5 w-1.5 rotate-45 bg-hh-pink" />

        {/* Content */}
        <div className="relative flex flex-col items-center px-7 pb-6 pt-7">
          {/* Top meta */}
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.34em] text-hh-pink">
            <LotusAccent className="h-3 w-3" />
            Goa, India
            <LotusAccent className="h-3 w-3" />
          </div>

          {/* Wordmark */}
          <div className="relative mt-2 leading-[0.8]">
            <span className="block text-center font-serif text-[34px] font-black tracking-tight text-hh-yellow">
              HACKER
            </span>
            <span className="block text-center font-serif text-[34px] font-black tracking-tight text-hh-yellow">
              HOUSE
            </span>
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rotate-[-3deg] rounded-md bg-hh-pink px-2 py-[1px] font-deva text-[19px] font-extrabold leading-none text-white shadow-[0_2px_0_rgba(0,0,0,0.28)]">
              गोवा
            </span>
          </div>

          <div className="mt-2 text-[9px] font-semibold uppercase tracking-[0.3em] text-hh-mint">
            Builder ID · 28&nbsp;—&nbsp;31 Oct 2026
          </div>

          {/* Photo with yellow double frame + depth + accents */}
          <div className="relative mt-4">
            {/* depth offset */}
            <div className="absolute left-[6px] top-[6px] h-full w-full rounded-[6px] bg-hh-yellow/25" />
            <Sprig className="absolute -left-[26px] top-1/2 h-12 -translate-y-1/2 text-hh-mint/80" />
            <Sprig className="absolute -right-[26px] top-1/2 h-12 -translate-y-1/2 -scale-x-100 text-hh-mint/80" />
            <div className="relative rounded-[6px] border-[3px] border-hh-yellow bg-hh-green p-[3px]">
              <div className="relative overflow-hidden rounded-[3px] border border-hh-yellow/50 bg-hh-green">
                <div style={{ width: 150, height: 193 }} className="relative">
                  {photoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={photoUrl || '/placeholder.svg'}
                      alt={`${first} ${last}`}
                      crossOrigin="anonymous"
                      className="h-full w-full object-cover"
                      style={{ objectPosition: 'center' }}
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-hh-yellow/60">
                      <LotusAccent className="h-7 w-7" />
                      <span className="text-[9px] font-semibold uppercase tracking-[0.22em]">
                        Your Photo
                      </span>
                    </div>
                  )}
                </div>
              </div>
              {/* pink corner accent */}
              <div className="absolute -right-[5px] -top-[5px] h-3 w-3 rotate-45 bg-hh-pink" />
            </div>
          </div>

          {/* Name — always a single horizontal line, scaled to fit */}
          <div className="mt-5 w-full px-1 text-center">
            <div
              style={{ fontSize: nameSize }}
              className="whitespace-nowrap font-serif font-black uppercase leading-none tracking-tight"
            >
              <span className="text-hh-yellow">{first}</span>
              <span className="text-hh-cream">&nbsp;{last}</span>
            </div>
          </div>

          {/* Builder title */}
          <div className="mt-3 inline-flex items-center rounded-full bg-hh-pink px-3.5 py-1">
            <span className="text-[13px] font-extrabold uppercase tracking-[0.14em] text-white">
              {displayTitle}
            </span>
          </div>

          {/* Role */}
          <div className="mt-2 text-[10px] font-bold uppercase tracking-[0.28em] text-hh-mint">
            {displayRole}
          </div>

          {/* Divider */}
          <DotRow count={11} className="mt-4 h-[8px] w-[132px] text-hh-yellow/70" />

          {/* Footer meta */}
          <div className="mt-3 flex w-full items-center justify-between text-[8.5px] font-bold uppercase tracking-[0.16em]">
            <span className="text-hh-yellow">Hacker House Goa 2026</span>
            <span className="text-hh-pink">#FrameInGoa</span>
          </div>
        </div>
      </div>
    )
  },
)
