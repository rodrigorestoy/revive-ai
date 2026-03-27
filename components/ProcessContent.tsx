'use client'

import { useEffect, useState, useRef } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'

export default function ProcessContent() {
  const params = useSearchParams()
  const router = useRouter()
  const imageUrl = params.get('imageUrl') || ''
  const [elapsed, setElapsed] = useState(0)
  const [statusText, setStatusText] = useState('Analisando sua foto...')
  const calledRef = useRef(false)

  // Elapsed timer
  useEffect(() => {
    const interval = setInterval(() => setElapsed(s => s + 1), 1000)
    return () => clearInterval(interval)
  }, [])

  // Update status text based on elapsed time
  useEffect(() => {
    if (elapsed < 5) setStatusText('Analisando sua foto...')
    else if (elapsed < 12) setStatusText('Restaurando cores e detalhes...')
    else if (elapsed < 20) setStatusText('Aprimorando resolução em HD...')
    else if (elapsed < 30) setStatusText('Finalizando restauração...')
    else setStatusText('Quase pronto...')
  }, [elapsed])

  // Call process API once
  useEffect(() => {
    if (!imageUrl || calledRef.current) return
    calledRef.current = true

    const process = async () => {
      try {
        const res = await fetch('/api/process', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ imageUrl }),
        })
        const data = await res.json()

        if (!res.ok) throw new Error(data.error || 'Erro no processamento.')

        router.push(
          `/result?original=${encodeURIComponent(imageUrl)}&restored=${encodeURIComponent(data.restoredUrl)}`
        )
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Erro ao processar.'
        router.push(`/upload?error=${encodeURIComponent(msg)}`)
      }
    }

    process()
  }, [imageUrl, router])

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8" style={{ backgroundColor: '#0F0A04' }}>
      <div className="w-full max-w-sm mx-auto flex flex-col items-center gap-10 text-center">

        {/* Animated logo circle */}
        <div className="relative w-32 h-32 flex items-center justify-center">
          {/* Outer spinning ring */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              border: '1px solid rgba(201,169,110,0.15)',
              animation: 'spin 8s linear infinite',
            }}
          />
          <div
            className="absolute rounded-full"
            style={{
              inset: '8px',
              border: '1px dashed rgba(201,169,110,0.3)',
              animation: 'spin 4s linear infinite reverse',
            }}
          />
          {/* Center icon */}
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center"
            style={{ backgroundColor: '#1A1208', border: '1px solid rgba(201,169,110,0.4)' }}
          >
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <path d="M16 4L20 10H26L21 15L23 22L16 18L9 22L11 15L6 10H12L16 4Z" fill="none" stroke="#C9A96E" strokeWidth="1.2" strokeLinejoin="round" />
              <circle cx="16" cy="16" r="3" fill="#C9A96E" fillOpacity="0.6" />
            </svg>
          </div>
        </div>

        {/* Text */}
        <div className="space-y-3">
          <p
            className="text-[10px] tracking-[0.2em] uppercase"
            style={{ fontFamily: 'DM Mono, monospace', color: '#C9A96E' }}
          >
            Processando
          </p>
          <h2
            className="text-[28px] font-bold italic leading-tight"
            style={{ fontFamily: 'Cormorant Garamond, serif', color: '#FAF5EC' }}
          >
            Restaurando<br />sua memória...
          </h2>
          <p
            className="text-[13px] font-light"
            style={{ color: 'rgba(232,213,176,0.4)' }}
          >
            {statusText}
          </p>
        </div>

        {/* Progress bar + timer */}
        <div className="w-full space-y-3">
          <div className="w-full h-[2px] rounded-full overflow-hidden" style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}>
            <div
              className="h-full rounded-full transition-all duration-1000"
              style={{
                width: `${Math.min(95, (elapsed / 35) * 100)}%`,
                backgroundColor: '#C9A96E',
              }}
            />
          </div>
          <p
            className="text-[11px] text-center"
            style={{ fontFamily: 'DM Mono, monospace', color: 'rgba(201,169,110,0.4)' }}
          >
            {elapsed}s · Tempo médio: ~20s
          </p>
        </div>

        {/* Preview of original */}
        {imageUrl && (
          <div
            className="w-32 h-32 rounded-[12px] overflow-hidden"
            style={{ border: '1px solid rgba(201,169,110,0.2)', opacity: 0.5 }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imageUrl} alt="Original" className="w-full h-full object-cover" style={{ filter: 'grayscale(60%)' }} />
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </main>
  )
}
