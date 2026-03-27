'use client'

import { Suspense } from 'react'
import ProcessContent from '@/components/ProcessContent'

export default function ProcessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#0F0A04' }}>
        <div className="w-32 h-0.5 overflow-hidden rounded-full" style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}>
          <div className="h-full w-8 rounded-full animate-loading" style={{ backgroundColor: '#C9A96E' }} />
        </div>
      </div>
    }>
      <ProcessContent />
    </Suspense>
  )
}
