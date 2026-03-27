import ProgressDots from './ProgressDots'

interface Props {
  onNext: () => void
}

const stats = [
  { value: '10s', label: 'Avg Time' },
  { value: '90%+', label: 'Satisfaction' },
  { value: '2M+', label: 'Restored' },
]

export default function StepProcess({ onNext }: Props) {
  return (
    <div className="flex-1 flex flex-col p-8" style={{ backgroundColor: '#0F0A04' }}>
      {/* Header */}
      <div className="flex justify-between items-center mb-12">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style={{ opacity: 0.5 }}>
          <path d="M15 18L9 12L15 6" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span
          className="text-[10px] tracking-widest uppercase"
          style={{ fontFamily: 'DM Mono, monospace', color: '#C9A96E', opacity: 0.6 }}
        >
          02 / 03
        </span>
      </div>

      {/* Visual area */}
      <div className="flex-1 flex flex-col justify-center items-center gap-10 text-center">
        {/* Concentric circles with CPU icon */}
        <div className="relative w-48 h-48 flex items-center justify-center">
          {/* Outer ring */}
          <div
            className="absolute inset-0 rounded-full"
            style={{ border: '1px solid rgba(201,169,110,0.2)' }}
          />
          {/* Inner ring */}
          <div
            className="absolute rounded-full"
            style={{
              inset: '8px',
              border: '1px solid rgba(201,169,110,0.4)',
            }}
          />
          {/* Center circle with CPU icon */}
          <div
            className="w-32 h-32 rounded-full flex items-center justify-center"
            style={{ backgroundColor: '#1A1208', border: '1px solid #C9A96E' }}
          >
            {/* CPU icon */}
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <rect x="14" y="14" width="20" height="20" rx="2" stroke="#C9A96E" strokeWidth="1.5" />
              <rect x="18" y="18" width="12" height="12" rx="1" stroke="#C9A96E" strokeWidth="1.5" />
              {/* Top pins */}
              <line x1="19" y1="14" x2="19" y2="10" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="24" y1="14" x2="24" y2="10" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="29" y1="14" x2="29" y2="10" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" />
              {/* Bottom pins */}
              <line x1="19" y1="34" x2="19" y2="38" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="24" y1="34" x2="24" y2="38" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="29" y1="34" x2="29" y2="38" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" />
              {/* Left pins */}
              <line x1="14" y1="19" x2="10" y2="19" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="14" y1="24" x2="10" y2="24" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="14" y1="29" x2="10" y2="29" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" />
              {/* Right pins */}
              <line x1="34" y1="19" x2="38" y2="19" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="34" y1="24" x2="38" y2="24" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="34" y1="29" x2="38" y2="29" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        {/* Text */}
        <div className="space-y-4">
          <p
            className="text-[10px] tracking-[0.2em] uppercase"
            style={{ fontFamily: 'DM Mono, monospace', color: '#C9A96E' }}
          >
            Step Two
          </p>
          <h2
            className="text-4xl font-bold italic leading-tight"
            style={{ fontFamily: 'Cormorant Garamond, serif', color: '#FAF5EC' }}
          >
            Our AI goes to work.
          </h2>
          <p
            className="text-[14px] leading-relaxed mx-auto"
            style={{ color: 'rgba(232,213,176,0.4)', fontWeight: 300 }}
          >
            Advanced neural networks analyze every pixel — repairing damage, restoring colors, and enhancing faces to HD quality.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-3 gap-3 w-full">
          {stats.map(stat => (
            <div
              key={stat.value}
              className="p-3 rounded-[12px] text-center"
              style={{ backgroundColor: '#2D1F0E', border: '1px solid rgba(255,255,255,0.05)' }}
            >
              <p
                className="text-[14px] mb-1"
                style={{ fontFamily: 'DM Mono, monospace', color: '#C9A96E' }}
              >
                {stat.value}
              </p>
              <p
                className="text-[10px] uppercase"
                style={{ color: 'rgba(232,213,176,0.4)' }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-auto flex flex-col items-center gap-8 pb-4">
        <button
          onClick={onNext}
          className="w-full h-14 rounded-[10px] font-medium text-[15px] transition-colors active:scale-[0.98]"
          style={{
            backgroundColor: 'transparent',
            color: '#C9A96E',
            border: '1px solid #C9A96E',
            fontFamily: 'DM Sans, sans-serif',
            fontWeight: 500,
          }}
        >
          Next
        </button>
        <ProgressDots total={4} current={2} />
      </div>
    </div>
  )
}
