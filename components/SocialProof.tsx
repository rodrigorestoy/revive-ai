interface Props {
  onNext: () => void
}

const reviews = [
  {
    stars: 5,
    text: "I cried seeing my grandmother's face in color for the first time. This is magic.",
    name: 'Sarah M.',
    location: 'United States',
  },
  {
    stars: 5,
    text: "Found a photo of my parents' wedding from 1952. REVIVE AI made it look like it was taken yesterday.",
    name: 'James L.',
    location: 'United Kingdom',
  },
  {
    stars: 5,
    text: 'Restored 40 photos in one afternoon. The detail AI brings back is unbelievable.',
    name: 'Maria C.',
    location: 'Australia',
  },
]

export default function SocialProof({ onNext }: Props) {
  return (
    <div className="flex-1 flex flex-col p-8" style={{ backgroundColor: '#0F0A04' }}>
      <div className="flex-1 flex flex-col justify-center">
        <p className="text-[10px] tracking-[0.2em] uppercase mb-4" style={{ fontFamily: 'DM Mono, monospace', color: '#C9A96E' }}>
          What People Are Saying
        </p>
        <h2
          className="text-[34px] font-bold leading-tight mb-8"
          style={{ fontFamily: 'Cormorant Garamond, serif', color: '#FAF5EC' }}
        >
          2 million memories restored.
        </h2>

        <div className="space-y-4">
          {reviews.map((review, i) => (
            <div
              key={i}
              className="p-5 rounded-[12px]"
              style={{ backgroundColor: '#2D1F0E', border: '1px solid rgba(201,169,110,0.2)' }}
            >
              <div className="flex gap-1 mb-3">
                {Array.from({ length: review.stars }, (_, j) => (
                  <span key={j} style={{ color: '#C9A96E', fontSize: '12px' }}>★</span>
                ))}
              </div>
              <p className="text-[13px] font-light leading-relaxed mb-3" style={{ color: 'rgba(232,213,176,0.7)' }}>
                &ldquo;{review.text}&rdquo;
              </p>
              <p className="text-[11px] font-medium" style={{ color: 'rgba(232,213,176,0.5)' }}>
                {review.name}, {review.location}
              </p>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={onNext}
        className="w-full h-14 rounded-[10px] font-medium text-[15px] mt-8 transition-transform active:scale-[0.98]"
        style={{ backgroundColor: '#C9A96E', color: '#1A1208', fontFamily: 'DM Sans, sans-serif', fontWeight: 500 }}
      >
        Start free trial →
      </button>
    </div>
  )
}
