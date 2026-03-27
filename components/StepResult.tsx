import ProgressDots from './ProgressDots'

interface Props {
  onNext: () => void
}

export default function StepResult({ onNext }: Props) {
  return (
    <div className="flex-1 flex flex-col p-8" style={{ backgroundColor: '#0F0A04' }}>
      {/* Step indicator */}
      <div className="flex justify-end mb-6">
        <span className="text-[10px]" style={{ fontFamily: 'DM Mono, monospace', color: 'rgba(201,169,110,0.5)' }}>
          03 / 03
        </span>
      </div>

      {/* Sample restored photo frame */}
      <div className="flex-1 flex flex-col justify-center">
        <div
          className="w-full rounded-[12px] overflow-hidden mb-3 mx-auto"
          style={{
            border: '1.5px solid rgba(201,169,110,0.4)',
            maxHeight: '260px',
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://media.screensdesign.com/gasset/bd211bdd-0ce4-4207-9987-bdd40f086d5e.png"
            alt="Restored photo sample"
            className="w-full h-full object-cover"
          />
        </div>
        <p className="text-center text-[11px] italic mb-8" style={{ fontFamily: 'Cormorant Garamond, serif', color: 'rgba(201,169,110,0.6)' }}>
          Your memory, alive again.
        </p>

        <p className="text-[10px] tracking-[0.2em] uppercase mb-4" style={{ fontFamily: 'DM Mono, monospace', color: '#C9A96E' }}>
          Step Three
        </p>
        <h2
          className="text-[30px] font-bold leading-tight mb-4"
          style={{ fontFamily: 'Cormorant Garamond, serif', color: '#FAF5EC' }}
        >
          Download in HD. Keep forever.
        </h2>
        <p className="text-[14px] leading-relaxed font-light" style={{ color: 'rgba(232,213,176,0.5)' }}>
          Share with family. Print it. Frame it. This is your memory — restored for the next generation.
        </p>
      </div>

      {/* CTA + Dots */}
      <div className="space-y-6 flex flex-col items-center mt-8">
        <button
          onClick={onNext}
          className="w-full h-14 rounded-[10px] font-medium text-[15px] transition-transform active:scale-[0.98]"
          style={{ backgroundColor: '#C9A96E', color: '#1A1208', fontFamily: 'DM Sans, sans-serif', fontWeight: 500 }}
        >
          Try it free →
        </button>
        <ProgressDots total={4} current={3} />
      </div>
    </div>
  )
}
