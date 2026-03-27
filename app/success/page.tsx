'use client'

import { useRouter } from 'next/navigation'
import { CheckCircle } from 'lucide-react'

export default function SuccessPage() {
  const router = useRouter()

  return (
    <main className="min-h-screen flex items-center justify-center p-8" style={{ backgroundColor: '#0F0A04' }}>
      <div className="w-full max-w-sm mx-auto text-center space-y-8">
        <div className="flex justify-center">
          <CheckCircle size={72} color="#C9A96E" strokeWidth={1.5} />
        </div>

        <div>
          <h1
            className="text-5xl font-bold mb-4"
            style={{ fontFamily: 'Cormorant Garamond, serif', color: '#FAF5EC' }}
          >
            You&apos;re in.
          </h1>
          <p className="text-sm font-light" style={{ color: 'rgba(232,213,176,0.6)' }}>
            Your trial has started. 7 days free, cancel anytime.
          </p>
        </div>

        <button
          onClick={() => router.push('/upload')}
          className="w-full h-14 rounded-[10px] font-medium text-base"
          style={{ backgroundColor: '#C9A96E', color: '#1A1208', fontFamily: 'DM Sans, sans-serif', fontWeight: 500 }}
        >
          Restore your first photo →
        </button>
      </div>
    </main>
  )
}
