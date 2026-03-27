import ProgressDots from './ProgressDots'

interface Props {
  onNext: () => void
}

export default function StepUpload({ onNext }: Props) {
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
          01 / 03
        </span>
      </div>

      {/* Visual area */}
      <div className="flex-1 flex flex-col justify-center items-center gap-12 text-center">
        {/* Upload card with + button */}
        <div className="relative">
          <div
            className="w-48 h-64 rounded-xl flex items-center justify-center"
            style={{
              backgroundColor: '#1A1208',
              border: '1px dashed rgba(201,169,110,0.5)',
            }}
          >
            <svg width="52" height="52" viewBox="0 0 52 52" fill="none" style={{ opacity: 0.4 }}>
              <rect x="6" y="10" width="32" height="30" rx="3" stroke="#C9A96E" strokeWidth="1.5" />
              <circle cx="14" cy="19" r="3" stroke="#C9A96E" strokeWidth="1.5" />
              <path d="M6 32L17 23L23 29L30 23L38 32" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M41 18V28M36 23H46" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          {/* Gold + button */}
          <div
            className="absolute -bottom-4 -right-4 w-12 h-12 rounded-full flex items-center justify-center"
            style={{ backgroundColor: '#C9A96E' }}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M10 4V16M4 10H16" stroke="#1A1208" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        {/* Text */}
        <div className="space-y-4">
          <p
            className="text-[10px] tracking-[0.2em] uppercase"
            style={{ fontFamily: 'DM Mono, monospace', color: '#C9A96E' }}
          >
            Step One
          </p>
          <h2
            className="text-4xl font-bold italic leading-tight"
            style={{ fontFamily: 'Cormorant Garamond, serif', color: '#FAF5EC' }}
          >
            Upload your photo.
          </h2>
          <p
            className="text-[14px] leading-relaxed mx-auto"
            style={{ color: 'rgba(232,213,176,0.4)', fontWeight: 300, maxWidth: '280px' }}
          >
            Any old photo works — black &amp; white, faded, torn, or damaged. The worse the condition, the more dramatic the result.
          </p>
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
        <ProgressDots total={4} current={1} />
      </div>
    </div>
  )
}
