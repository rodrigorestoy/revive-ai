'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Check, X } from 'lucide-react'

const plans = [
  {
    id: 'annual',
    name: 'Annual',
    price: '$39.99',
    period: 'year',
    subtext: '= $3.33 / month · save 83%',
    badge: 'BEST VALUE',
    recommended: true,
    stripePriceId: process.env.NEXT_PUBLIC_STRIPE_ANNUAL_PRICE_ID || '',
  },
  {
    id: 'monthly',
    name: 'Monthly',
    price: '$19.99',
    period: 'month',
    subtext: null,
    badge: null,
    recommended: false,
    stripePriceId: process.env.NEXT_PUBLIC_STRIPE_MONTHLY_PRICE_ID || '',
  },
]

export default function PaywallPage() {
  const [selectedPlan, setSelectedPlan] = useState('annual')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleStartTrial = async () => {
    setLoading(true)
    const plan = plans.find(p => p.id === selectedPlan)
    if (!plan) return

    try {
      const res = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ priceId: plan.stripePriceId }),
      })
      const { url } = await res.json()
      if (url) window.location.href = url
    } catch (err) {
      console.error(err)
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#0F0A04' }}>
      <div className="w-full max-w-sm mx-auto min-h-screen flex flex-col p-8" style={{ backgroundColor: '#0F0A04' }}>
        {/* Close */}
        <div className="flex justify-end mb-4">
          <button onClick={() => router.back()} className="opacity-40 hover:opacity-70 transition-opacity">
            <X size={24} color="#E8D5B0" />
          </button>
        </div>

        {/* Header */}
        <div className="text-center mb-10">
          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-bold tracking-widest mb-6"
            style={{ backgroundColor: '#C9A96E', color: '#1A1208', fontFamily: 'DM Mono, monospace' }}
          >
            7 DAYS FREE
          </span>
          <h2
            className="text-4xl font-bold mb-3"
            style={{ fontFamily: 'Cormorant Garamond, serif', color: '#FAF5EC' }}
          >
            Unlimited access.
          </h2>
          <p className="text-sm px-8" style={{ color: 'rgba(232,213,176,0.4)', fontWeight: 300 }}>
            Restore as many photos as you want. Cancel anytime.
          </p>
        </div>

        {/* Plans */}
        <div className="space-y-4 mb-10">
          {plans.map(plan => (
            <button
              key={plan.id}
              onClick={() => setSelectedPlan(plan.id)}
              className="relative w-full text-left p-5 rounded-[14px] transition-all"
              style={{
                backgroundColor: plan.recommended ? '#2D1F0E' : '#1A1208',
                border: selectedPlan === plan.id
                  ? `${plan.recommended ? '2px' : '1.5px'} solid #C9A96E`
                  : `1px solid rgba(201,169,110,${plan.recommended ? '0.4' : '0.2'})`,
              }}
            >
              {plan.badge && (
                <div
                  className="absolute -top-3 right-4 px-2 py-0.5 rounded text-xs font-bold"
                  style={{ backgroundColor: '#C9A96E', color: '#1A1208', fontFamily: 'DM Mono, monospace', fontSize: '9px' }}
                >
                  {plan.badge}
                </div>
              )}
              <div className="flex justify-between items-center">
                <div className="space-y-1">
                  <p className="font-medium" style={{ color: plan.recommended ? '#FAF5EC' : 'rgba(232,213,176,0.6)' }}>
                    {plan.name}
                  </p>
                  <p
                    className="text-2xl font-bold"
                    style={{
                      fontFamily: 'Cormorant Garamond, serif',
                      color: plan.recommended ? '#C9A96E' : 'rgba(201,169,110,0.7)',
                    }}
                  >
                    {plan.price} / {plan.period}
                  </p>
                  {plan.subtext && (
                    <p className="text-[10px] uppercase opacity-60" style={{ color: '#C9A96E', fontFamily: 'DM Mono, monospace' }}>
                      {plan.subtext}
                    </p>
                  )}
                </div>
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{
                    backgroundColor: selectedPlan === plan.id ? '#C9A96E' : 'transparent',
                    border: selectedPlan === plan.id ? 'none' : '1px solid rgba(255,255,255,0.1)',
                  }}
                >
                  {selectedPlan === plan.id && <Check size={14} color="#1A1208" strokeWidth={3} />}
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Features */}
        <ul className="space-y-4 mb-10 px-2">
          {['Unlimited photo restorations', 'HD color output', 'Download & share instantly'].map(f => (
            <li key={f} className="flex items-center gap-3 text-sm" style={{ color: '#FAF5EC' }}>
              <span style={{ color: '#C9A96E', fontSize: '10px' }}>✦</span>
              {f}
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="mt-auto">
          <button
            onClick={handleStartTrial}
            disabled={loading}
            className="w-full h-16 rounded-[10px] font-medium text-lg transition-opacity disabled:opacity-70"
            style={{
              backgroundColor: '#C9A96E',
              color: '#1A1208',
              fontFamily: 'DM Sans, sans-serif',
              fontWeight: 500,
              boxShadow: 'inset 0 0 20px rgba(201,169,110,0.2)',
            }}
          >
            {loading ? 'Loading...' : 'Start 7-day free trial'}
          </button>
          <p
            className="text-center mt-4 uppercase"
            style={{ color: 'rgba(232,213,176,0.4)', fontFamily: 'DM Mono, monospace', fontSize: '9px' }}
          >
            No credit card required · Cancel anytime
          </p>
        </div>
      </div>
    </main>
  )
}
