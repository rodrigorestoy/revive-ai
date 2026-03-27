export default function SplashScreen() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center relative" style={{ backgroundColor: '#0F0A04' }}>
      {/* Logo + Brand */}
      <div className="flex flex-col items-center gap-6">
        {/* Logo circle */}
        <div
          className="w-[72px] h-[72px] rounded-full flex items-center justify-center"
          style={{ border: '2px solid #C9A96E' }}
        >
          <div
            className="w-[60px] h-[60px] rounded-full flex items-center justify-center"
            style={{ border: '1px solid rgba(201,169,110,0.5)' }}
          >
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <path d="M14 4L18 10H22L18 16L20 22L14 18L8 22L10 16L6 10H10L14 4Z" fill="#C9A96E" fillOpacity="0.8" />
            </svg>
          </div>
        </div>

        {/* Brand text */}
        <div className="text-center">
          <h1
            className="text-4xl font-bold mb-2 tracking-tight"
            style={{ fontFamily: 'Cormorant Garamond, serif', color: '#FAF5EC' }}
          >
            REVIVE AI
          </h1>
          <p
            className="text-[10px] uppercase"
            style={{ fontFamily: 'DM Mono, monospace', color: 'rgba(232,213,176,0.4)', letterSpacing: '0.2em' }}
          >
            restore · remember · relive
          </p>
        </div>
      </div>

      {/* Loading bar */}
      <div
        className="absolute bottom-24 w-48 h-[2px] overflow-hidden rounded-full"
        style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
      >
        <div
          className="h-full w-12 rounded-full animate-loading"
          style={{ backgroundColor: '#C9A96E' }}
        />
      </div>
    </div>
  )
}
