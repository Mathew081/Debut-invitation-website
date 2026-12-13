/* Shared decorative illustrations: watercolor-style bloom and butterfly */

export function Bloom({ pos = '', petal, accent, delay = '0s', front = false }) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      className={`pointer-events-none absolute aspect-square animate-sway ${front ? 'z-10' : 'z-0'} ${pos}`}
      style={{ animationDelay: delay, transformOrigin: '50% 90%' }}
    >
      <ellipse cx="24" cy="80" rx="6" ry="15" fill="#CBDDC8" transform="rotate(-48 24 80)" />
      <ellipse cx="78" cy="82" rx="6" ry="14" fill="#CBDDC8" transform="rotate(50 78 82)" />
      <g style={{ mixBlendMode: 'multiply' }} opacity="0.9">
        {[0, 72, 144, 216, 288].map((r) => (
          <ellipse
            key={r}
            cx="50"
            cy="31"
            rx="14"
            ry="21"
            fill={petal}
            stroke={accent}
            strokeOpacity="0.35"
            strokeWidth="0.8"
            transform={`rotate(${r} 50 50)`}
          />
        ))}
      </g>
      <circle cx="50" cy="50" r="6.5" fill="#F2E2A8" />
    </svg>
  )
}

export function Butterfly({ color = '#E9B7BE', tip = '#F3DADD' }) {
  const left = { transformBox: 'fill-box', transformOrigin: 'right center' }
  const right = { transformBox: 'fill-box', transformOrigin: 'left center' }
  return (
    <svg viewBox="0 0 60 50" aria-hidden="true" className="block h-auto w-full">
      <g className="animate-flutter" style={left}>
        <path d="M30 25C18 4 2 6 5 22c2 10 15 10 25 5z" fill={color} opacity="0.85" />
        <path d="M30 27C20 30 8 36 14 44c6 5 14-6 16-15z" fill={tip} opacity="0.9" />
      </g>
      <g className="animate-flutter" style={right}>
        <path d="M30 25C42 4 58 6 55 22c-2 10-15 10-25 5z" fill={color} opacity="0.85" />
        <path d="M30 27C40 30 52 36 46 44c-6 5-14-6-16-15z" fill={tip} opacity="0.9" />
      </g>
      <ellipse cx="30" cy="27" rx="1.6" ry="9" fill="#78675E" />
    </svg>
  )
}