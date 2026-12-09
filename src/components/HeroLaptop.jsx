/*
 * Hero focal point: a laptop on a dark stone platform, its screen showing an abstract
 * AI visual. Pure SVG (no image file), so it stays sharp at every size and costs no download.
 */
export default function HeroLaptop() {
  return (
    <svg className="hero-laptop" viewBox="40 92 520 326" role="img" aria-label="Laptop showing an abstract AI visual">
      <defs>
        <radialGradient id="hl-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="rgb(201 169 110)" stopOpacity="0.22" />
          <stop offset="0.55" stopColor="rgb(201 169 110)" stopOpacity="0.06" />
          <stop offset="1" stopColor="rgb(201 169 110)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hl-stone-top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2b2926" />
          <stop offset="1" stopColor="#181715" />
        </linearGradient>
        <linearGradient id="hl-stone-side" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b1a18" />
          <stop offset="1" stopColor="#090909" />
        </linearGradient>
        <linearGradient id="hl-rim" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#d4b37a" stopOpacity="0" />
          <stop offset="0.5" stopColor="#d4b37a" stopOpacity="0.7" />
          <stop offset="1" stopColor="#d4b37a" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="hl-lid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2e2e31" />
          <stop offset="1" stopColor="#17171a" />
        </linearGradient>
        <linearGradient id="hl-deck" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b3b40" />
          <stop offset="1" stopColor="#1d1d20" />
        </linearGradient>
        <radialGradient id="hl-screen" cx="50%" cy="46%" r="70%">
          <stop offset="0" stopColor="#221d14" />
          <stop offset="0.6" stopColor="#0f0e0c" />
          <stop offset="1" stopColor="#0a0a0b" />
        </radialGradient>
        <radialGradient id="hl-core" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#f1dcae" stopOpacity="0.95" />
          <stop offset="0.35" stopColor="#d4b37a" stopOpacity="0.45" />
          <stop offset="1" stopColor="#d4b37a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hl-glare" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.07" />
          <stop offset="0.45" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <clipPath id="hl-screen-clip">
          <rect x="168" y="128" width="264" height="192" rx="4" />
        </clipPath>
        <filter id="hl-blur" x="-20%" y="-200%" width="140%" height="500%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <filter id="hl-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.09 0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
      </defs>

      {/* Atmospheric light behind the laptop */}
      <ellipse cx="300" cy="230" rx="290" ry="200" fill="url(#hl-glow)" />

      {/* Stone platform */}
      <path d="M70 360 A230 36 0 0 0 530 360 L530 392 A230 36 0 0 1 70 392 Z" fill="url(#hl-stone-side)" />
      <ellipse cx="300" cy="360" rx="230" ry="36" fill="url(#hl-stone-top)" />
      <ellipse cx="300" cy="360" rx="230" ry="36" fill="#fff" filter="url(#hl-grain)" />
      <path d="M70 360 A230 36 0 0 0 530 360" fill="none" stroke="url(#hl-rim)" strokeWidth="1.2" />

      {/* Contact shadow and warm reflection */}
      <ellipse cx="300" cy="352" rx="182" ry="9" fill="#000" opacity="0.7" filter="url(#hl-blur)" />
      <ellipse cx="300" cy="368" rx="120" ry="8" fill="#d4b37a" opacity="0.12" filter="url(#hl-blur)" />

      {/* Lid */}
      <rect x="158" y="118" width="284" height="214" rx="10" fill="url(#hl-lid)" stroke="#3d3d42" strokeWidth="1" />
      <circle cx="300" cy="123.5" r="1.6" fill="#3a3a3e" />

      {/* Screen */}
      <rect x="168" y="128" width="264" height="192" rx="4" fill="url(#hl-screen)" />
      <g clipPath="url(#hl-screen-clip)">
        {/* faint grid */}
        <g stroke="#d4b37a" strokeOpacity="0.07" strokeWidth="0.6">
          <path d="M168 168 H432 M168 208 H432 M168 248 H432 M168 288 H432" />
          <path d="M212 128 V320 M256 128 V320 M344 128 V320 M388 128 V320" />
        </g>

        {/* flowing data waves */}
        <g fill="none" stroke="#d4b37a" strokeLinecap="round">
          <path className="hero-laptop__wave" d="M160 262 C205 232 240 286 290 252 S370 222 440 250" strokeOpacity="0.55" strokeWidth="1.2" />
          <path d="M160 276 C210 252 248 298 300 270 S380 246 440 268" strokeOpacity="0.28" strokeWidth="1" />
          <path d="M160 248 C200 214 236 270 282 236 S360 200 440 232" strokeOpacity="0.16" strokeWidth="1" />
        </g>

        {/* neural core */}
        <g fill="none" stroke="#d4b37a">
          <circle cx="300" cy="206" r="54" strokeOpacity="0.16" strokeDasharray="2 5" />
          <circle cx="300" cy="206" r="34" strokeOpacity="0.5" strokeWidth="1" />
          <path
            d="M300 206 L258 182 M300 206 L346 176 M300 206 L340 236 M300 206 L262 232 M258 182 L232 160 M346 176 L376 156 M340 236 L370 250 M262 232 L228 246"
            strokeOpacity="0.4"
            strokeWidth="0.8"
          />
        </g>
        <circle className="hero-laptop__core" cx="300" cy="206" r="26" fill="url(#hl-core)" />
        <g fill="#e6cf9f">
          <circle cx="258" cy="182" r="2.4" />
          <circle cx="346" cy="176" r="2.4" />
          <circle cx="340" cy="236" r="2.4" />
          <circle cx="262" cy="232" r="2.4" />
          <circle cx="232" cy="160" r="1.6" opacity="0.7" />
          <circle cx="376" cy="156" r="1.6" opacity="0.7" />
          <circle cx="370" cy="250" r="1.6" opacity="0.7" />
          <circle cx="228" cy="246" r="1.6" opacity="0.7" />
        </g>

        {/* interface hints */}
        <g fill="#ffffff">
          <rect x="180" y="140" width="42" height="3" rx="1.5" opacity="0.32" />
          <rect x="180" y="148" width="26" height="3" rx="1.5" opacity="0.16" />
          <rect x="398" y="140" width="22" height="3" rx="1.5" opacity="0.18" />
        </g>
        <g fill="#d4b37a">
          <rect x="384" y="296" width="5" height="12" rx="1" opacity="0.35" />
          <rect x="392" y="290" width="5" height="18" rx="1" opacity="0.5" />
          <rect x="400" y="284" width="5" height="24" rx="1" opacity="0.7" />
          <rect x="408" y="292" width="5" height="16" rx="1" opacity="0.45" />
        </g>
        <rect x="180" y="300" width="70" height="3" rx="1.5" fill="#ffffff" opacity="0.12" />

        {/* glass glare */}
        <path d="M168 128 H330 L230 320 H168 Z" fill="url(#hl-glare)" />
      </g>

      {/* Hinge and keyboard deck */}
      <rect x="170" y="326" width="260" height="6" rx="3" fill="#0d0d0f" />
      <path
        d="M150 330 H450 L478 348 Q480 352 474 352 H126 Q120 352 122 348 Z"
        fill="url(#hl-deck)"
        stroke="#4a4a50"
        strokeWidth="0.6"
      />
      <rect x="122" y="350" width="356" height="5" rx="2.5" fill="#121214" />
      <rect x="272" y="350" width="56" height="2.5" rx="1.25" fill="#2c2c30" />
      <path d="M152 330.6 H448" stroke="#ffffff" strokeOpacity="0.14" strokeWidth="0.8" />
    </svg>
  );
}
