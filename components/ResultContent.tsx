'use client'

import { useSearchParams, useRouter } from 'next/navigation'
import { useState, useRef, useCallback } from 'react'
import { Download } from 'lucide-react'

// Sample placeholder images for demo
const SAMPLE_BEFORE = 'https://media.screensdesign.com/gasset/dbcca4cd-fde6-4053-a92e-90b61131842c.png'
const SAMPLE_AFTER = 'https://media.screensdesign.com/gasset/a47b75a8-ec58-4596-9b10-123b634080ce.png'

export default function ResultContent() {
  const params = useSearchParams()
  const router = useRouter()
  const isSample = params.get('sample') === 'true'
  const originalUrl = isSample ? SAMPLE_BEFORE : (params.get('original') || SAMPLE_BEFORE)
  const restoredUrl = isSample ? SAMPLE_AFTER : (params.get('restored') || SAMPLE_AFTER)

  const [sliderPos, setSliderPos] = useState(50)
  const containerRef = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)

  const updateSlider = useCallback((clientX: number) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const pos = Math.max(5, Math.min(95, ((clientX - rect.left) / rect.width) * 100))
    setSliderPos(pos)
  }, [])

  const handleDownload = async () => {
    try {
      const res = await fetch(`/api/download?url=${encodeURIComponent(restoredUrl)}`)
      if (!res.ok) throw new Error('Download failed')
      const blob = await res.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `revive-ai-${Date.now()}.jpg`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      window.URL.revokeObjectURL(url)
    } catch {
      window.open(restoredUrl, '_blank')
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#0F0A04' }}>
      <div className="w-full max-w-sm mx-auto min-h-screen flex flex-col" style={{ backgroundColor: '#0F0A04' }}>
        {/* Top label */}
        <div className="pt-12 pb-4 text-center">
          <span
            className="text-[10px] uppercase tracking-[0.2em]"
            style={{ fontFamily: 'DM Mono, monospace', color: '#C9A96E' }}
          >
            Your Photo Is Ready
          </span>
        </div>

        {/* Before/After Slider */}
        <div
          ref={containerRef}
          className="relative overflow-hidden cursor-ew-resize mx-6 rounded-[12px]"
          style={{
            aspectRatio: '3/4',
            border: '1px solid rgba(201,169,110,0.3)',
            flexShrink: 0,
          }}
          onMouseDown={() => { dragging.current = true }}
          onMouseUp={() => { dragging.current = false }}
          onMouseMove={(e) => { if (dragging.current) updateSlider(e.clientX) }}
          onMouseLeave={() => { dragging.current = false }}
          onTouchMove={(e) => updateSlider(e.touches[0].clientX)}
        >
          {/* Before */}
          <img
            src={originalUrl}
            alt="Before"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ filter: 'grayscale(100%)' }}
          />
          {/* After */}
          <img
            src={restoredUrl}
            alt="After"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ clipPath: `inset(0 0 0 ${sliderPos}%)` }}
          />

          {/* Gold divider */}
          <div
            className="absolute top-0 bottom-0 w-[1px] pointer-events-none"
            style={{ left: `${sliderPos}%`, backgroundColor: '#C9A96E' }}
          >
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center"
              style={{ backgroundColor: '#C9A96E' }}
            >
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                <path d="M1 5H13M4 1L1 5L4 9M10 1L13 5L10 9" stroke="#1A1208" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>

          <span className="absolute bottom-3 left-3 text-[8px] tracking-widest uppercase" style={{ fontFamily: 'DM Mono, monospace', color: 'rgba(255,255,255,0.4)' }}>Before</span>
          <span className="absolute bottom-3 right-3 text-[8px] tracking-widest uppercase" style={{ fontFamily: 'DM Mono, monospace', color: '#C9A96E' }}>After</span>
        </div>

        {/* Quality badges */}
        <div className="flex justify-center gap-2 mt-5 px-6">
          {['HD', 'Color Restored', 'Enhanced'].map(badge => (
            <span
              key={badge}
              className="px-3 py-1 rounded-full text-[9px] uppercase tracking-widest"
              style={{ fontFamily: 'DM Mono, monospace', backgroundColor: '#2D1F0E', color: 'rgba(201,169,110,0.7)', border: '1px solid rgba(201,169,110,0.15)' }}
            >
              {badge}
            </span>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col px-6 mt-6">
          <h2
            className="text-[26px] font-bold mb-2"
            style={{ fontFamily: 'Cormorant Garamond, serif', color: '#FAF5EC' }}
          >
            Ready to share.
          </h2>
          <p className="text-[12px] font-light mb-8" style={{ color: 'rgba(232,213,176,0.4)' }}>
            Download your restored photo or restore another memory.
          </p>

          <div className="space-y-3">
            <button
              onClick={handleDownload}
              className="w-full h-14 rounded-[10px] font-medium text-[15px] flex items-center justify-center gap-2 transition-transform active:scale-[0.98]"
              style={{ backgroundColor: '#C9A96E', color: '#1A1208', fontFamily: 'DM Sans, sans-serif', fontWeight: 500 }}
            >
              <Download size={18} />
              Download HD photo
            </button>
            <button
              onClick={() => router.push('/upload')}
              className="w-full h-14 rounded-[10px] font-medium text-[15px] transition-transform active:scale-[0.98]"
              style={{ backgroundColor: 'transparent', color: '#C9A96E', border: '1px solid #C9A96E', fontFamily: 'DM Sans, sans-serif', fontWeight: 500 }}
            >
              Restore another photo
            </button>
          </div>

          {/* Share row */}
          <div className="flex justify-center gap-8 mt-8">
            {[
              { label: 'WhatsApp', icon: '💬' },
              { label: 'Instagram', icon: '📸' },
              { label: 'Save', icon: '💾' },
            ].map(item => (
              <div key={item.label} className="flex flex-col items-center gap-2">
                <span className="text-2xl opacity-60">{item.icon}</span>
                <span
                  className="text-[9px] uppercase"
                  style={{ fontFamily: 'DM Mono, monospace', color: 'rgba(201,169,110,0.5)', letterSpacing: '0.1em' }}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
