interface Props {
  onNext: () => void
}

const features = [
  {
    title: 'AI Color Restoration',
    description: 'Converts black & white to full, historically accurate color.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="13.5" cy="6.5" r=".5" fill="#C9A96E" />
        <circle cx="17.5" cy="10.5" r=".5" fill="#C9A96E" />
        <circle cx="8.5" cy="7.5" r=".5" fill="#C9A96E" />
        <circle cx="6.5" cy="12.5" r=".5" fill="#C9A96E" />
        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
      </svg>
    ),
  },
  {
    title: 'Damage Repair',
    description: 'Removes scratches, tears, stains and fading automatically.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72" />
        <path d="m14 7 3 3" />
        <path d="M5 6v4" />
        <path d="M19 14v4" />
        <path d="M10 2v2" />
        <path d="M7 8H3" />
        <path d="M21 16h-4" />
        <path d="M11 3H9" />
      </svg>
    ),
  },
  {
    title: 'Face Enhancement',
    description: 'Sharpens and restores facial details to HD clarity.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 7V5a2 2 0 0 1 2-2h2" />
        <path d="M17 3h2a2 2 0 0 1 2 2v2" />
        <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
        <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
        <circle cx="12" cy="10" r="3" />
        <path d="M7 21v-1a5 5 0 0 1 10 0v1" />
      </svg>
    ),
  },
  {
    title: 'HD Download',
    description: 'Export at full resolution, ready to print or frame.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
      </svg>
    ),
  },
  {
    title: 'Unlimited Usage',
    description: 'Restore as many photos as you want, no limits.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 12c-2-2.5-4-4-6-4a4 4 0 0 0 0 8c2 0 4-1.5 6-4z" />
        <path d="M12 12c2 2.5 4 4 6 4a4 4 0 0 0 0-8c-2 0-4 1.5-6 4z" />
      </svg>
    ),
  },
]

export default function PaywallFeatures({ onNext }: Props) {
  return (
    <div className="flex-1 flex flex-col p-8 overflow-y-auto" style={{ backgroundColor: '#0F0A04' }}>
      {/* Header */}
      <div className="mb-10 text-center">
        <p
          className="text-[10px] tracking-[0.2em] uppercase mb-4"
          style={{ fontFamily: 'DM Mono, monospace', color: '#C9A96E' }}
        >
          Everything in Pro
        </p>
        <h2
          className="text-3xl font-bold italic leading-tight"
          style={{ fontFamily: 'Cormorant Garamond, serif', color: '#FAF5EC' }}
        >
          One photo. One tap. Transformed.
        </h2>
      </div>

      {/* Feature rows */}
      <div className="space-y-6 flex-1">
        {features.map((feature, i) => (
          <div
            key={feature.title}
            className="flex gap-4 pb-6"
            style={{
              borderBottom: i < features.length - 1 ? '1px solid rgba(201,169,110,0.1)' : 'none',
            }}
          >
            <div className="pt-1 flex-shrink-0">{feature.icon}</div>
            <div className="space-y-1">
              <h4 className="font-medium text-[15px]" style={{ color: '#FAF5EC' }}>
                {feature.title}
              </h4>
              <p className="text-[13px] leading-snug" style={{ color: 'rgba(232,213,176,0.4)', fontWeight: 300 }}>
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Footer CTA */}
      <div className="mt-12 text-center pb-8">
        <button
          onClick={onNext}
          className="text-[12px] uppercase tracking-widest pb-1"
          style={{
            fontFamily: 'DM Mono, monospace',
            color: '#C9A96E',
            borderBottom: '1px solid #C9A96E',
            background: 'none',
          }}
        >
          See pricing
        </button>
      </div>
    </div>
  )
}
