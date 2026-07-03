'use client'

import { useRef, useState, useCallback, useEffect } from 'react'
import Image from 'next/image'
import { GripVertical } from 'lucide-react'
import { urlFor } from '@/lib/sanity/image'
import type { BeforeAfterPair } from '@/lib/sanity/types'

/**
 * Draggable before/after comparison slider.
 * Touch and mouse supported; keyboard accessible via arrow keys.
 */
export function BeforeAfterSlider({ pair }: { pair: BeforeAfterPair }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState(50) // percent
  const [dragging, setDragging] = useState(false)

  const updateFromX = useCallback((clientX: number) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const pct = ((clientX - rect.left) / rect.width) * 100
    setPos(Math.max(0, Math.min(100, pct)))
  }, [])

  useEffect(() => {
    if (!dragging) return
    const onMove = (e: MouseEvent | TouchEvent) => {
      if ('touches' in e) updateFromX(e.touches[0].clientX)
      else updateFromX(e.clientX)
    }
    const onEnd = () => setDragging(false)
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onEnd)
    window.addEventListener('touchmove', onMove, { passive: true })
    window.addEventListener('touchend', onEnd)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onEnd)
      window.removeEventListener('touchmove', onMove)
      window.removeEventListener('touchend', onEnd)
    }
  }, [dragging, updateFromX])

  return (
    <figure className="space-y-3">
      <div
        ref={containerRef}
        className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-charcoal-100 select-none touch-pan-y"
      >
        {/* After (bottom layer, full width) */}
        {pair.after?.asset && (
          <Image
            src={urlFor(pair.after).width(1600).height(1200).url()}
            alt={pair.after.alt || 'After'}
            fill
            sizes="(min-width:1024px) 800px, 100vw"
            className="object-cover"
          />
        )}
        <span className="absolute right-3 bottom-3 rounded-full bg-brand-red px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white shadow-brand">
          After
        </span>

        {/* Before (clipped to slider position) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          {pair.before?.asset && (
            <Image
              src={urlFor(pair.before).width(1600).height(1200).url()}
              alt={pair.before.alt || 'Before'}
              fill
              sizes="(min-width:1024px) 800px, 100vw"
              className="object-cover"
            />
          )}
          <span className="absolute left-3 bottom-3 rounded-full bg-charcoal-950/80 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
            Before
          </span>
        </div>

        {/* Divider */}
        <div
          className="absolute inset-y-0 w-0.5 bg-white shadow-lg pointer-events-none"
          style={{ left: `${pos}%` }}
        />

        {/* Handle */}
        <button
          type="button"
          role="slider"
          aria-label="Before / after slider"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          onMouseDown={() => setDragging(true)}
          onTouchStart={() => setDragging(true)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') setPos((p) => Math.max(0, p - 5))
            if (e.key === 'ArrowRight') setPos((p) => Math.min(100, p + 5))
          }}
          className="absolute top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand-red text-white shadow-brand cursor-ew-resize focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
          style={{ left: `${pos}%` }}
        >
          <GripVertical className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>
      {pair.caption && (
        <figcaption className="text-sm text-charcoal-500 text-center italic">
          {pair.caption}
        </figcaption>
      )}
    </figure>
  )
}
