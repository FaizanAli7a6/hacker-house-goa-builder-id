'use client'

import { useState, type RefObject } from 'react'
import { Check, Download, Link2, Loader2, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'
import { downloadCardPng, shareCard } from '@/lib/export-card'
import { encodeCardParams, type CardData } from '@/lib/share'

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  )
}

export function ActionButtons({
  cardRef,
  fileName,
  shareData,
  generated,
  generating,
  onGenerate,
}: {
  cardRef: RefObject<HTMLDivElement | null>
  fileName: string
  shareData: CardData
  generated: boolean
  generating: boolean
  onGenerate: () => void
}) {
  const [downloading, setDownloading] = useState(false)
  const [sharing, setSharing] = useState(false)
  const [linkCopied, setLinkCopied] = useState(false)

  const handleShareLink = async () => {
    const query = encodeCardParams(shareData)
    const url = `${window.location.origin}/card${query ? `?${query}` : ''}`
    const name = [shareData.firstName, shareData.lastName].filter(Boolean).join(' ').trim()
    const shareText = `${name ? `${name}'s` : 'My'} Builder ID for Hacker House Goa 2026. #FrameInGoa`

    // Prefer the native share sheet (mobile); fall back to clipboard (desktop).
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({ title: 'Builder ID — Hacker House Goa 2026', text: shareText, url })
        return
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return
        // fall through to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(url)
      setLinkCopied(true)
      window.setTimeout(() => setLinkCopied(false), 2200)
    } catch (err) {
      console.log('[v0] clipboard error:', err)
    }
  }

  const handleDownload = async () => {
    if (!cardRef.current) return
    setDownloading(true)
    try {
      await downloadCardPng(cardRef.current, fileName)
    } catch (err) {
      console.log('[v0] download error:', err)
    } finally {
      setDownloading(false)
    }
  }

  const handleShare = async () => {
    if (!cardRef.current) return
    setSharing(true)
    try {
      await shareCard(cardRef.current, fileName)
    } catch (err) {
      console.log('[v0] share error:', err)
    } finally {
      setSharing(false)
    }
  }

  if (!generated) {
    return (
      <button
        type="button"
        onClick={onGenerate}
        disabled={generating}
        className={cn(
          'flex w-full items-center justify-center gap-2 rounded-xl bg-hh-yellow px-6 py-4 text-sm font-extrabold uppercase tracking-[0.14em] text-hh-green-deep transition-transform',
          'hover:brightness-105 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hh-yellow/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background',
          'disabled:cursor-not-allowed disabled:opacity-80',
        )}
      >
        {generating ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Building your ID…
          </>
        ) : (
          <>
            <Sparkles className="h-4 w-4" /> Create Builder ID
          </>
        )}
      </button>
    )
  }

  return (
    <div className="flex flex-col gap-3">
    <div className="flex flex-col gap-3 sm:flex-row">
      <button
        type="button"
        onClick={handleDownload}
        disabled={downloading}
        className={cn(
          'flex flex-1 items-center justify-center gap-2 rounded-xl bg-hh-yellow px-5 py-3.5 text-sm font-extrabold uppercase tracking-[0.12em] text-hh-green-deep transition-transform',
          'hover:brightness-105 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hh-yellow/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background',
          'disabled:cursor-not-allowed disabled:opacity-80',
        )}
      >
        {downloading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Download className="h-4 w-4" />
        )}
        Download PNG
      </button>
      <button
        type="button"
        onClick={handleShare}
        disabled={sharing}
        className={cn(
          'flex flex-1 items-center justify-center gap-2 rounded-xl border border-hh-yellow/60 bg-transparent px-5 py-3.5 text-sm font-extrabold uppercase tracking-[0.12em] text-hh-yellow transition-colors',
          'hover:bg-hh-yellow/10 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hh-yellow/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background',
          'disabled:cursor-not-allowed disabled:opacity-80',
        )}
      >
        {sharing ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <XIcon className="h-3.5 w-3.5" />
        )}
        Share to X
      </button>
    </div>

      {/* Compact public share link */}
      <div className="flex flex-col items-center gap-2">
        <button
          type="button"
          onClick={handleShareLink}
          className={cn(
            'inline-flex items-center justify-center gap-2 rounded-lg border border-hh-yellow/50 bg-hh-green-deep px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-hh-yellow transition-colors',
            'hover:bg-hh-yellow/10 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hh-yellow/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background',
          )}
          aria-live="polite"
        >
          {linkCopied ? (
            <>
              <Check className="h-3.5 w-3.5" /> Share link copied
            </>
          ) : (
            <>
              <Link2 className="h-3.5 w-3.5" /> Share link
            </>
          )}
        </button>
      </div>
    </div>
  )
}
