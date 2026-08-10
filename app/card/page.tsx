import type { Metadata } from 'next'
import Link from 'next/link'
import { headers } from 'next/headers'
import { SharedCard } from '@/components/shared-card'
import { decodeCardParams, encodeCardParams } from '@/lib/share'

type SearchParams = Record<string, string | string[] | undefined>

async function getOrigin() {
  const h = await headers()
  const host = h.get('x-forwarded-host') ?? h.get('host') ?? ''
  const proto = h.get('x-forwarded-proto') ?? (host.includes('localhost') ? 'http' : 'https')
  return host ? `${proto}://${host}` : ''
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<SearchParams>
}): Promise<Metadata> {
  const data = decodeCardParams(await searchParams)
  const origin = await getOrigin()
  const query = encodeCardParams(data)
  const ogImage = `${origin}/api/og${query ? `?${query}` : ''}`

  const name = [data.firstName, data.lastName].filter(Boolean).join(' ').trim()
  const title = name
    ? `${name} — Builder ID · Hacker House Goa 2026`
    : 'Builder ID — Hacker House Goa 2026'
  const description = data.title
    ? `${name || 'A builder'} is going to Hacker House Goa 2026 as ${data.title}. #FrameInGoa`
    : 'Generate your personalized Builder ID for Hacker House Goa 2026. #FrameInGoa'

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'profile',
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  }
}

export default async function CardPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>
}) {
  const data = decodeCardParams(await searchParams)

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-8 px-5 py-12">
      <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.28em] text-hh-mint">
        <span className="h-px w-6 bg-hh-mint/40" />
        Hacker House <span className="font-deva text-hh-pink">गोवा</span> 2026
        <span className="h-px w-6 bg-hh-mint/40" />
      </div>

      <div className="w-full max-w-[384px]">
        <SharedCard {...data} />
      </div>

      <Link
        href="/"
        className="rounded-xl bg-hh-yellow px-6 py-3.5 text-sm font-extrabold uppercase tracking-[0.14em] text-hh-green-deep transition-transform hover:brightness-105 active:scale-[0.99]"
      >
        Create your own Builder ID
      </Link>

      <p className="max-w-sm text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-hh-cream/40">
        Goa, India · 28 — 31 Oct 2026 · #FrameInGoa
      </p>
    </main>
  )
}
