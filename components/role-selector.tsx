'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import { ROLES } from '@/lib/roles'
import { cn } from '@/lib/utils'

export function RoleSelector({
  value,
  onChange,
}: {
  value: string
  onChange: (role: string) => void
}) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const rootRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    if (!open) return
    const onDoc = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [open])

  useEffect(() => {
    if (open) {
      const idx = Math.max(0, ROLES.findIndex((r) => r.label === value))
      setActive(idx)
    }
  }, [open, value])

  useEffect(() => {
    if (!open || !listRef.current) return
    const el = listRef.current.children[active] as HTMLElement | undefined
    el?.scrollIntoView({ block: 'nearest' })
  }, [active, open])

  const commit = (label: string) => {
    onChange(label)
    setOpen(false)
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!open && (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault()
      setOpen(true)
      return
    }
    if (!open) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((a) => Math.min(ROLES.length - 1, a + 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((a) => Math.max(0, a - 1))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      commit(ROLES[active].label)
    } else if (e.key === 'Escape') {
      setOpen(false)
    }
  }

  return (
    <div ref={rootRef} className="relative">
      <span className="mb-2 block text-xs font-bold uppercase tracking-[0.2em] text-hh-mint">
        Stack / Role
      </span>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onKeyDown}
        className={cn(
          'flex w-full items-center justify-between rounded-xl border border-hh-green-line bg-input px-4 py-3 text-left text-sm font-semibold text-hh-cream outline-none transition-colors',
          'hover:border-hh-yellow/70 focus-visible:border-hh-yellow focus-visible:ring-2 focus-visible:ring-hh-yellow/40',
          open && 'border-hh-yellow',
        )}
      >
        <span className={cn(!value && 'text-hh-cream/50')}>
          {value || 'Select your stack'}
        </span>
        <ChevronDown
          className={cn(
            'h-4 w-4 shrink-0 text-hh-yellow transition-transform',
            open && 'rotate-180',
          )}
        />
      </button>

      {open && (
        <ul
          ref={listRef}
          role="listbox"
          aria-label="Stack / Role"
          tabIndex={-1}
          className="absolute z-30 mt-2 max-h-72 w-full origin-top overflow-auto rounded-xl border border-hh-yellow/50 bg-popover p-1.5 shadow-2xl shadow-black/40 animate-in fade-in-0 zoom-in-95 duration-150"
        >
          {ROLES.map((role, i) => {
            const selected = role.label === value
            return (
              <li
                key={role.label}
                role="option"
                aria-selected={selected}
                onMouseEnter={() => setActive(i)}
                onClick={() => commit(role.label)}
                className={cn(
                  'flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-hh-cream/90 transition-colors',
                  i === active && 'bg-hh-yellow/15 text-hh-cream',
                  selected && 'text-hh-yellow',
                )}
              >
                <span>{role.label}</span>
                {selected && <Check className="h-4 w-4 text-hh-yellow" />}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
