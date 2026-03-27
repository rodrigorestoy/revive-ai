'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import SplashScreen from '@/components/SplashScreen'
import HeroComparison from '@/components/HeroComparison'
import StepUpload from '@/components/StepUpload'
import StepProcess from '@/components/StepProcess'
import StepResult from '@/components/StepResult'
import SocialProof from '@/components/SocialProof'
import PaywallFeatures from '@/components/PaywallFeatures'

export default function Home() {
  const [step, setStep] = useState(0)
  const router = useRouter()

  useEffect(() => {
    if (step === 0) {
      const timer = setTimeout(() => setStep(1), 2500)
      return () => clearTimeout(timer)
    }
  }, [step])

  const next = () => {
    if (step >= 6) {
      router.push('/paywall')
    } else {
      setStep(s => s + 1)
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#0F0A04' }}>
      <div className="w-full max-w-sm mx-auto min-h-screen flex flex-col animate-fade-in" key={step}>
        {step === 0 && <SplashScreen />}
        {step === 1 && <HeroComparison onNext={next} />}
        {step === 2 && <StepUpload onNext={next} />}
        {step === 3 && <StepProcess onNext={next} />}
        {step === 4 && <StepResult onNext={next} />}
        {step === 5 && <SocialProof onNext={next} />}
        {step === 6 && <PaywallFeatures onNext={next} />}
      </div>
    </main>
  )
}
