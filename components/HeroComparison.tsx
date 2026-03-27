'use client'

import { useState, useRef, useCallback } from 'react'
import ProgressDots from './ProgressDots'

interface Props {
  onNext: () => void
}

export default function HeroComparison({ onNext }: Props) {
  const [sliderPos, setSliderPos] = useState(50)
  const containerRef = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)

  const updateSlider = useCallback((clientX: number) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const pos = Math.max(5, Math.min(95, ((clientX - rect.left) / rect.width) * 100))
    setSliderPos(pos)
  }, [])

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    if (dragging.current) updateSlider(e.clientX)
  }, [updateSlider])

  const onTouchMove = useCallback((e: React.TouchEvent) => {
    updateSlider(e.touches[0].clientX)
  }, [updateSlider])

  return (
    <div className="flex-1 flex flex-col" style={{ backgroundColor: '#0F0A04' }}>
      {/* Before/After visual - top 55% */}
      <div
        ref={containerRef}
        className="relative overflow-hidden cursor-ew-resize select-none"
        style={{ height: '55vh', flexShrink: 0 }}
        onMouseDown={() => { dragging.current = true }}
        onMouseUp={() => { dragging.current = false }}
        onMouseMove={onMouseMove}
        onMouseLeave={() => { dragging.current = false }}
        onTouchMove={onTouchMove}
      >
        {/* Before (grayscale) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://media.screensdesign.com/gasset/dbcca4cd-fde6-4053-a92e-90b61131842c.png"
          alt="Before restoration"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: 'grayscale(100%)' }}
        />

        {/* After (color) - clipped to right of slider */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://media.screensdesign.com/gasset/a47b75a8-ec58-4596-9b10-123b634080ce.png"
          alt="After restoration"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ clipPath: `inset(0 0 0 ${sliderPos}%)` }}
        />

        {/* Gold divider line */}
        <div
          className="absolute top-0 bottom-0 w-[1px] pointer-events-none"
          style={{ left: `${sliderPos}%`, backgroundColor: '#C9A96E' }}
        >
          {/* Handle */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center"
            style={{ backgroundColor: '#C9A96E', boxShadow: '0 0 20px rgba(201,169,110,0.4)' }}
          >
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
              <path d="M1 6H15M5 2L1 6L5 10M11 2L15 6L11 10" stroke="#1A1208" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        {/* Labels */}
        <span
          className="absolute bottom-4 left-4 text-[8px] tracking-widest uppercase"
          style={{ fontFamily: 'DM Mono, monospace', color: 'rgba(255,255,255,0.4)' }}
        >
          Before
        </span>
        <span
          className="absolute bottom-4 right-4 text-[8px] tracking-widest uppercase"
          style={{ fontFamily: 'DM Mono, monospace', color: '#C9A96E' }}
        >
          After
        </span>
      </div>

      {/* Content area - bottom 45% */}
      <div className="flex-1 flex flex-col justify-between p-8" style={{ backgroundColor: '#1A1208' }}>
        <div className="space-y-4">
          <p className="text-[10px] tracking-[0.2em] uppercase" style={{ fontFamily: 'DM Mono, monospace', color: '#C9A96E' }}>
            The Magic of Revive AI
          </p>
          <h2
            className="text-[28px] font-bold italic leading-tight"
            style={{ fontFamily: 'Cormorant Garamond, serif', color: '#FAF5EC' }}
          >
            See your grandfather in color. For the first time.
          </h2>
          <p className="text-[13px] leading-relaxed font-light" style={{ color: 'rgba(232,213,176,0.4)' }}>
            Upload any old photo. Our AI delivers it in full HD color — as if taken today.
          </p>
        </div>

        <div className="space-y-6 flex flex-col items-center">
          <button
            onClick={onNext}
            className="w-full h-14 rounded-[10px] font-medium text-[15px] transition-transform active:scale-[0.98]"
            style={{ backgroundColor: '#C9A96E', color: '#1A1208', fontFamily: 'DM Sans, sans-serif', fontWeight: 500 }}
          >
            See how it works →
          </button>
          <ProgressDots total={4} current={0} />
        </div>
      </div>
    </div>
  )
}
