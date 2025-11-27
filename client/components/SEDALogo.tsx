export function SEDALogo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Background gradient */}
      <defs>
        <linearGradient id="sedaGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
        <linearGradient id="sedaGradient2" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
      </defs>

      {/* Outer circle background */}
      <circle cx="20" cy="20" r="19" fill="url(#sedaGradient)" />

      {/* Book/pages shape - represents education */}
      <g transform="translate(20, 20)">
        {/* Left page */}
        <path
          d="M -6 -7 L -2 -7 L -2 7 L -6 7 Q -8 7 -8 5 L -8 -5 Q -8 -7 -6 -7"
          fill="white"
          opacity="0.9"
        />

        {/* Right page */}
        <path
          d="M 2 -7 L 6 -7 Q 8 -7 8 -5 L 8 5 Q 8 7 6 7 L 2 7 L 2 -7"
          fill="white"
          opacity="0.7"
        />

        {/* Lines on pages */}
        <line
          x1="-6"
          y1="-3"
          x2="-2"
          y2="-3"
          stroke="#2563eb"
          strokeWidth="0.8"
        />
        <line
          x1="-6"
          y1="0"
          x2="-2"
          y2="0"
          stroke="#2563eb"
          strokeWidth="0.8"
        />
        <line
          x1="-6"
          y1="3"
          x2="-2"
          y2="3"
          stroke="#2563eb"
          strokeWidth="0.8"
        />

        <line
          x1="2"
          y1="-3"
          x2="6"
          y2="-3"
          stroke="#3b82f6"
          strokeWidth="0.8"
        />
        <line x1="2" y1="0" x2="6" y2="0" stroke="#3b82f6" strokeWidth="0.8" />
        <line x1="2" y1="3" x2="6" y2="3" stroke="#3b82f6" strokeWidth="0.8" />

        {/* Decorative accent - star/sparkle at top */}
        <circle cx="0" cy="-8" r="1.2" fill="white" opacity="0.8" />
      </g>
    </svg>
  );
}
