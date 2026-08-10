'use client'

import { useCallback, useRef, useState } from 'react'
import { ImagePlus, Loader2, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const ACCEPT = 'image/png,image/jpeg,image/jpg,image/heic,image/heif,.heic,.heif'

function isHeic(file: File) {
  const t = file.type.toLowerCase()
  const n = file.name.toLowerCase()
  return (
    t.includes('heic') ||
    t.includes('heif') ||
    n.endsWith('.heic') ||
    n.endsWith('.heif')
  )
}

function readAsDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = reject
    reader.readAsDataURL(blob)
  })
}

export function PhotoUploader({
  photoUrl,
  onPhotoChange,
}: {
  photoUrl: string | null
  onPhotoChange: (url: string | null) => void
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [loading, setLoading] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleFile = useCallback(
    async (file: File | undefined) => {
      if (!file) return
      setError(null)
      setLoading(true)
      try {
        let source: Blob = file
        if (isHeic(file)) {
          const heic2any = (await import('heic2any')).default
          const converted = await heic2any({
            blob: file,
            toType: 'image/jpeg',
            quality: 0.92,
          })
          source = Array.isArray(converted) ? converted[0] : converted
        }
        const dataUrl = await readAsDataUrl(source)
        onPhotoChange(dataUrl)
      } catch (err) {
        console.log('[v0] photo upload error:', err)
        setError('Could not read that image. Try a JPG or PNG.')
      } finally {
        setLoading(false)
      }
    },
    [onPhotoChange],
  )

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <label
          htmlFor="photo-input"
          className="text-xs font-bold uppercase tracking-[0.2em] text-hh-mint"
        >
          Photo
        </label>
        {photoUrl && (
          <button
            type="button"
            onClick={() => {
              onPhotoChange(null)
              if (inputRef.current) inputRef.current.value = ''
            }}
            className="inline-flex items-center gap-1 text-xs font-semibold text-hh-cream/70 transition-colors hover:text-hh-pink"
          >
            <X className="h-3.5 w-3.5" /> Remove
          </button>
        )}
      </div>

      <div
        role="button"
        tabIndex={0}
        aria-label="Upload your photo"
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            inputRef.current?.click()
          }
        }}
        onDragOver={(e) => {
          e.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragging(false)
          handleFile(e.dataTransfer.files?.[0])
        }}
        className={cn(
          'group relative flex cursor-pointer items-center gap-4 rounded-xl border-2 border-dashed border-hh-green-line bg-input/60 p-3 outline-none transition-colors',
          'hover:border-hh-yellow focus-visible:border-hh-yellow focus-visible:ring-2 focus-visible:ring-hh-yellow/40',
          dragging && 'border-hh-yellow bg-hh-yellow/5',
        )}
      >
        <div className="relative h-16 w-[54px] shrink-0 overflow-hidden rounded-md border-2 border-hh-yellow bg-hh-green">
          {photoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={photoUrl || '/placeholder.svg'}
              alt="Uploaded preview"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-hh-yellow/70">
              {loading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <ImagePlus className="h-5 w-5" />
              )}
            </div>
          )}
        </div>

        <div className="min-w-0">
          <p className="text-sm font-semibold text-hh-cream">
            {photoUrl ? 'Change photo' : 'Upload your photo'}
          </p>
          <p className="mt-0.5 text-xs text-hh-cream/60">
            {loading
              ? 'Processing image…'
              : 'JPG, PNG or iPhone HEIC · any orientation'}
          </p>
          {error && <p className="mt-1 text-xs font-medium text-hh-pink">{error}</p>}
        </div>
      </div>

      <input
        ref={inputRef}
        id="photo-input"
        type="file"
        accept={ACCEPT}
        className="sr-only"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
    </div>
  )
}
