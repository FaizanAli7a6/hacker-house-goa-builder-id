'use client'

import { useRef } from 'react'
import { CardStage } from '@/components/card-stage'
import type { CardData } from '@/lib/share'

/**
 * Read-only presentation of a Builder ID from shared-link params.
 * Photos are client-only uploads, so shared cards show the branded photo frame.
 */
export function SharedCard(data: CardData) {
  const cardRef = useRef<HTMLDivElement>(null)
  return (
    <div className="rounded-2xl border border-hh-green-line/60 bg-hh-green/30 p-5 sm:p-8">
      <CardStage
        cardRef={cardRef}
        firstName={data.firstName}
        lastName={data.lastName}
        role={data.role}
        title={data.title}
        photoUrl={null}
      />
    </div>
  )
}
