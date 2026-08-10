'use client'

import { Sparkles } from 'lucide-react'
import { RoleSelector } from '@/components/role-selector'
import { PhotoUploader } from '@/components/photo-uploader'
import { cn } from '@/lib/utils'

const inputClass =
  'w-full rounded-xl border border-hh-green-line bg-input px-4 py-3 text-sm font-semibold text-hh-cream placeholder:text-hh-cream/40 outline-none transition-colors hover:border-hh-yellow/70 focus-visible:border-hh-yellow focus-visible:ring-2 focus-visible:ring-hh-yellow/40'

const labelClass =
  'mb-2 block text-xs font-bold uppercase tracking-[0.2em] text-hh-mint'

export interface FormState {
  firstName: string
  lastName: string
  role: string
  title: string
  photoUrl: string | null
}

export function BuilderForm({
  state,
  onFirstName,
  onLastName,
  onRole,
  onTitle,
  onPhoto,
}: {
  state: FormState
  onFirstName: (v: string) => void
  onLastName: (v: string) => void
  onRole: (v: string) => void
  onTitle: (v: string) => void
  onPhoto: (v: string | null) => void
}) {
  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="first-name" className={labelClass}>
            First Name
          </label>
          <input
            id="first-name"
            value={state.firstName}
            onChange={(e) => onFirstName(e.target.value)}
            placeholder="Faizan"
            autoComplete="given-name"
            maxLength={18}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="last-name" className={labelClass}>
            Last Name
          </label>
          <input
            id="last-name"
            value={state.lastName}
            onChange={(e) => onLastName(e.target.value)}
            placeholder="Ali"
            autoComplete="family-name"
            maxLength={18}
            className={inputClass}
          />
        </div>
      </div>

      <RoleSelector value={state.role} onChange={onRole} />

      <div>
        <div className="mb-2 flex items-center gap-2">
          <label htmlFor="builder-title" className={cn(labelClass, 'mb-0')}>
            Builder Title
          </label>
          <span className="inline-flex items-center gap-1 rounded-full bg-hh-yellow/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-hh-yellow">
            <Sparkles className="h-3 w-3" />
            Generated
          </span>
        </div>
        <input
          id="builder-title"
          value={state.title}
          onChange={(e) => onTitle(e.target.value)}
          placeholder="Select a role to generate"
          maxLength={26}
          className={inputClass}
        />
        <p className="mt-1.5 text-xs text-hh-cream/50">
          Auto-filled from your stack — tweak it to make it yours.
        </p>
      </div>

      <PhotoUploader photoUrl={state.photoUrl} onPhotoChange={onPhoto} />
    </div>
  )
}
