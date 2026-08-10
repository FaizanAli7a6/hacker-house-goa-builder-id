'use client'

import { useEffect, useRef, useState, type RefObject } from 'react'
import { BuilderIdCard, CARD_WIDTH, type BuilderIdCardProps } from '@/components/builder-id-card'

/**
 * Renders the fixed-width BuilderIdCard and scales it to fit the available
 * width. The forwarded `cardRef` always points at the unscaled card node so
 * PNG export stays high-resolution regardless of display size.
 */
export function CardStage({
  cardRef,
  maxWidth = CARD_WIDTH,
  ...cardProps
}: BuilderIdCardProps & {
  cardRef: RefObject<HTMLDivElement | null>
  maxWidth?: number
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)
  const [height, setHeight] = useState<number>()

  useEffect(() => {
    const container = containerRef.current
    const card = cardRef.current
    if (!container) return

    const update = () => {
      const available = container.clientWidth
      const target = Math.min(available, maxWidth)
      const next = target / CARD_WIDTH
      setScale(next)
      if (card) setHeight(card.offsetHeight * next)
    }

    update()
    const ro = new ResizeObserver(update)
    ro.observe(container)
    if (card) ro.observe(card)
    return () => ro.disconnect()
  }, [cardRef, maxWidth])

  return (
    <div ref={containerRef} className="w-full" style={{ height }}>
      <div
        style={{ transform: `scale(${scale})`, transformOrigin: 'top left', width: CARD_WIDTH }}
      >
        <BuilderIdCard ref={cardRef} {...cardProps} />
      </div>
    </div>
  )
}
