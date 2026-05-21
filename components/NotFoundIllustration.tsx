export function NotFoundIllustration() {
  return (
    <span className="relative" aria-hidden="true">
      <svg
        viewBox="0 0 200 200"
        className="block h-[clamp(140px,22vw,280px)] w-auto"
      >
        <circle
          cx="100"
          cy="100"
          r="88"
          fill="none"
          stroke="#0B2845"
          strokeWidth="22"
          strokeOpacity="0.08"
        />
        <defs>
          <clipPath id="not-found-peaks-clip">
            <circle cx="100" cy="100" r="76" />
          </clipPath>
        </defs>
        <g clipPath="url(#not-found-peaks-clip)">
          <rect width="200" height="200" fill="#FFF7F0" />
          <path
            className="drift-slow"
            d="M-20 170 L40 90 L80 140 L110 100 L160 160 L220 170 L220 220 L-20 220 Z"
            fill="#15A862"
            opacity="0.9"
          />
          <path
            className="drift"
            d="M-20 180 L30 120 L70 160 L100 130 L140 175 L180 150 L220 190 L220 220 L-20 220 Z"
            fill="#F26121"
          />
          <circle cx="140" cy="70" r="14" fill="#F26121" opacity="0.25" />
          <circle cx="140" cy="70" r="9" fill="#F26121" />
        </g>
        <circle
          cx="100"
          cy="100"
          r="76"
          fill="none"
          stroke="#0B2845"
          strokeWidth="6"
        />
      </svg>
    </span>
  );
}
