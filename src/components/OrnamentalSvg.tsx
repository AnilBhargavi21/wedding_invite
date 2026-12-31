export function ScallopedArchTop({fill = '#fff4de', stroke = '#f0c865'}: {fill?: string; stroke?: string}) {
  return (
    <svg
      viewBox="0 0 360 112"
      preserveAspectRatio="none"
      className="block w-full h-24 sm:h-28"
      aria-hidden="true"
    >
      <path
        d="M0,112 L0,76 C0,58 14,50 32,50 C40,30 58,24 76,26 C88,12 110,8 128,15 C144,6 162,4 180,4 C198,4 216,6 232,15 C250,8 272,12 284,26 C302,24 320,30 328,50 C346,50 360,58 360,76 L360,112 Z"
        fill={fill}
      />
      <path
        d="M2,112 L2,76 C2,59 15,52 33,52 C41,32 58,26 76,28 C89,14 110,10 128,17 C144,8 162,6 180,6 C198,6 216,8 232,17 C250,10 271,14 284,28 C302,26 319,32 327,52 C345,52 358,59 358,76 L358,112"
        fill="none"
        stroke={stroke}
        strokeWidth="2.5"
        vectorEffect="non-scaling-stroke"
      />
      <circle cx="180" cy="18" r="3" fill={stroke} />
    </svg>
  );
}

export function LotusDivider({color = '#c39236'}: {color?: string}) {
  return (
    <div className="flex items-center justify-center gap-3 w-full max-w-xs mx-auto" aria-hidden="true">
      <span className="h-px flex-1" style={{background: `linear-gradient(90deg, transparent, ${color})`}} />
      <svg width="42" height="24" viewBox="0 0 42 24" fill="none">
        <path
          d="M21 3C23.6 7.4 24.4 11.4 21 16C17.6 11.4 18.4 7.4 21 3Z"
          stroke={color}
          strokeWidth="1.2"
          fill={color}
          fillOpacity="0.16"
        />
        <path
          d="M21 16C16.2 14.5 13 11.5 12 7.2C16.5 8.5 19.3 11.5 21 16Z"
          stroke={color}
          strokeWidth="1.15"
          fill={color}
          fillOpacity="0.1"
        />
        <path
          d="M21 16C25.8 14.5 29 11.5 30 7.2C25.5 8.5 22.7 11.5 21 16Z"
          stroke={color}
          strokeWidth="1.15"
          fill={color}
          fillOpacity="0.1"
        />
        <path d="M8 18.5C14 20.5 28 20.5 34 18.5" stroke={color} strokeWidth="1.1" strokeLinecap="round" />
        <circle cx="21" cy="20.5" r="1.4" fill={color} />
      </svg>
      <span className="h-px flex-1" style={{background: `linear-gradient(270deg, transparent, ${color})`}} />
    </div>
  );
}

export function HangingLantern({className = ''}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 64 150"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      {/* Hanging brass chain */}
      <line x1="32" y1="0" x2="32" y2="54" stroke="#d8ad4c" strokeWidth="1.6" strokeDasharray="4 3" />
      <circle cx="32" cy="56" r="3.5" stroke="#f0c865" strokeWidth="1.4" />
      {/* Warm radial glow */}
      <ellipse cx="32" cy="96" rx="28" ry="30" fill="url(#lanternGlow)" />
      {/* Dome cap */}
      <path d="M21 68 C21 59 43 59 43 68 Z" fill="#c39236" stroke="#f0c865" strokeWidth="1" />
      <rect x="18" y="68" width="28" height="4" rx="1.5" fill="#f0c865" />
      {/* Glass cage */}
      <path
        d="M20 72 L16 104 L32 114 L48 104 L44 72 Z"
        fill="#fff1b8"
        fillOpacity="0.22"
        stroke="#f0c865"
        strokeWidth="1.4"
      />
      <line x1="26" y1="72" x2="24" y2="108" stroke="#d8ad4c" strokeWidth="1" />
      <line x1="38" y1="72" x2="40" y2="108" stroke="#d8ad4c" strokeWidth="1" />
      {/* Flame */}
      <path
        d="M32 82 C36 89 37 96 32 101 C27 96 28 89 32 82 Z"
        fill="#ffe89e"
      />
      <path
        d="M32 88 C34.2 92 34.5 96 32 99 C29.5 96 29.8 92 32 88 Z"
        fill="#ffffff"
      />
      {/* Bottom finial */}
      <path d="M24 111 L32 122 L40 111 Z" fill="#c39236" stroke="#f0c865" strokeWidth="1" />
      <line x1="32" y1="122" x2="32" y2="138" stroke="#f0c865" strokeWidth="1.4" />
      <circle cx="32" cy="140" r="3" fill="#f0c865" />
      <defs>
        <radialGradient id="lanternGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#ffdc7a" stopOpacity="0.45" />
          <stop offset="65%" stopColor="#c39236" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#c39236" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

export function ToranGarland() {
  const leafCount = 9;
  const leaves = Array.from({length: leafCount}, (_, i) => i * 50 + 25);

  return (
    <svg
      viewBox="0 0 460 54"
      preserveAspectRatio="none"
      className="block w-full h-11 sm:h-12 pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Top rope */}
      <path
        d="M0 6 Q 115 16 230 8 Q 345 16 460 6"
        stroke="#c39236"
        strokeWidth="2.5"
        fill="none"
      />
      {/* Mango leaves and marigold blooms */}
      {leaves.map((cx, idx) => (
        <g key={cx}>
          <path
            d={`M${cx} 9 C${cx - 14} 22 ${cx - 10} 38 ${cx} 47 C${cx + 10} 38 ${cx + 14} 22 ${cx} 9 Z`}
            fill={idx % 2 === 0 ? '#2f5d3a' : '#3a6b44'}
            stroke="#1e3d26"
            strokeWidth="0.7"
          />
          <line x1={cx} y1="11" x2={cx} y2="43" stroke="#53865c" strokeWidth="0.8" />
          {/* Marigold flower */}
          <circle cx={cx} cy="11" r="6.8" fill={idx % 2 === 0 ? '#e3811c' : '#f2b12b'} />
          <circle cx={cx} cy="11" r="3.4" fill={idx % 2 === 0 ? '#f6c959' : '#d96916'} />
        </g>
      ))}
    </svg>
  );
}

export function OrnateCorner({className = ''}: {className?: string}) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
      <path d="M4 44 L4 12 C4 7.5 7.5 4 12 4 L44 4" stroke="#c39236" strokeWidth="1.4" />
      <path d="M10 38 L10 15 C10 12.2 12.2 10 15 10 L38 10" stroke="#c39236" strokeWidth="0.8" strokeOpacity="0.65" />
      <circle cx="10" cy="10" r="2.2" fill="#c39236" />
    </svg>
  );
}
