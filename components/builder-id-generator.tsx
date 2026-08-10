'use client'

import { useCallback, useRef, useState } from 'react'
import { SiteHeader } from '@/components/site-header'
import { BuilderForm, type FormState } from '@/components/builder-form'
import { CardStage } from '@/components/card-stage'
import { ActionButtons } from '@/components/action-buttons'
import { generateBuilderTitle } from '@/lib/roles'

export function BuilderIdGenerator() {
  const [state, setState] = useState<FormState>({
    firstName: '',
    lastName: '',
    role: '',
    title: '',
    photoUrl: null,
  })
  const titleCustomized = useRef(false)
  const cardRef = useRef<HTMLDivElement>(null)
  const previewRef = useRef<HTMLDivElement>(null)

  const [generating, setGenerating] = useState(false)
  const [generated, setGenerated] = useState(false)

  const onFirstName = (v: string) => setState((s) => ({ ...s, firstName: v }))
  const onLastName = (v: string) => setState((s) => ({ ...s, lastName: v }))
  const onPhoto = (v: string | null) => setState((s) => ({ ...s, photoUrl: v }))

  const onRole = useCallback((role: string) => {
    setState((s) => ({
      ...s,
      role,
      title: titleCustomized.current ? s.title : generateBuilderTitle(role),
    }))
  }, [])

  const onTitle = (v: string) => {
    titleCustomized.current = true
    setState((s) => ({ ...s, title: v }))
  }

  const fileName = `hackerhouse-goa-2026-${
    [state.firstName, state.lastName].filter(Boolean).join('-').toLowerCase() ||
    'builder'
  }.png`

  const handleGenerate = () => {
    setGenerating(true)
    window.setTimeout(() => {
      setGenerating(false)
      setGenerated(true)
      // Bring the finished card into view on mobile.
      previewRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 650)
  }

  return (
    <main className="min-h-dvh">
      <SiteHeader />

      <div className="mx-auto grid max-w-5xl gap-8 px-5 py-8 lg:grid-cols-[1fr_minmax(360px,420px)] lg:gap-12 lg:py-12">
        {/* Editor */}
        <section aria-label="Builder details" className="order-1">
          <div className="rounded-2xl border border-hh-green-line/70 bg-card/60 p-5 sm:p-6">
            <h2 className="font-serif text-2xl font-black text-hh-yellow">
              Create your Builder ID
            </h2>
            <p className="mt-1 text-sm text-hh-cream/60">
              Everything updates live on your card as you type.
            </p>

            <div className="mt-6">
              <BuilderForm
                state={state}
                onFirstName={onFirstName}
                onLastName={onLastName}
                onRole={onRole}
                onTitle={onTitle}
                onPhoto={onPhoto}
              />
            </div>

            <div className="mt-7">
              <ActionButtons
                cardRef={cardRef}
                fileName={fileName}
                shareData={{
                  firstName: state.firstName,
                  lastName: state.lastName,
                  role: state.role,
                  title: state.title,
                }}
                generated={generated}
                generating={generating}
                onGenerate={handleGenerate}
              />
              {generated && (
                <button
                  type="button"
                  onClick={() => setGenerated(false)}
                  className="mt-3 w-full text-center text-xs font-semibold uppercase tracking-[0.18em] text-hh-cream/50 transition-colors hover:text-hh-yellow"
                >
                  Keep editing
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Live preview */}
        <section
          ref={previewRef}
          aria-label="Builder ID preview"
          className="order-2"
        >
          <div className="lg:sticky lg:top-8">
            <div className="mb-3 flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-[0.28em] text-hh-mint">
              <span className="h-px w-6 bg-hh-mint/40" />
              {generated ? 'Your Builder ID' : 'Live Preview'}
              <span className="h-px w-6 bg-hh-mint/40" />
            </div>
            <div
              className={
                'relative flex justify-center rounded-2xl border border-hh-green-line/60 bg-hh-green/30 p-5 transition-shadow sm:p-8 ' +
                (generating ? 'animate-pulse' : '')
              }
            >
              <div className="w-full max-w-[384px]">
                <CardStage cardRef={cardRef} {...state} />
              </div>
            </div>
          </div>
        </section>
      </div>

      <footer className="border-t border-hh-green-line/50 px-5 py-6 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-hh-cream/40">
        Hacker House <span className="font-deva text-hh-pink">गोवा</span> · Goa,
        India · 28 — 31 Oct 2026 · #FrameInGoa
      </footer>
    </main>
  )
}
