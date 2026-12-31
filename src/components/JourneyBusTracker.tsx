import {useEffect, useRef, useState} from 'react';

interface JourneyBusTrackerProps {
  /** Ref to the container whose scroll range drives the bus from left to right */
  containerRef: React.RefObject<HTMLElement | null>;
}

function clamp(value: number, min = 0, max = 1): number {
  return Math.max(min, Math.min(max, value));
}

function CharminarIcon({active}: {active: boolean}) {
  return (
    <svg
      viewBox="0 0 48 48"
      className="h-9 w-9 shrink-0"
      aria-hidden="true"
      fill="none"
    >
      {/* Base plinth */}
      <rect
        x="6"
        y="39"
        width="36"
        height="3.5"
        rx="1"
        fill={active ? '#5a0b18' : '#7a4a32'}
      />
      {/* Left & right outer minarets */}
      <path d="M11 39V17L12.5 11L14 17V39H11Z" fill={active ? '#5a0b18' : '#7a4a32'} />
      <path d="M34 39V17L35.5 11L37 17V39H34Z" fill={active ? '#5a0b18' : '#7a4a32'} />
      {/* Minaret domes & finials */}
      <circle cx="12.5" cy="9.5" r="2" fill="#c39236" />
      <path d="M12.5 5.5V7.5" stroke="#c39236" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="35.5" cy="9.5" r="2" fill="#c39236" />
      <path d="M35.5 5.5V7.5" stroke="#c39236" strokeWidth="1.4" strokeLinecap="round" />
      {/* Minaret balconies */}
      <rect x="9.5" y="18" width="6" height="2" rx="0.6" fill="#c39236" />
      <rect x="9.5" y="25" width="6" height="1.8" rx="0.6" fill="#c39236" />
      <rect x="32.5" y="18" width="6" height="2" rx="0.6" fill="#c39236" />
      <rect x="32.5" y="25" width="6" height="1.8" rx="0.6" fill="#c39236" />
      {/* Inner upper minarets */}
      <rect x="17.5" y="14" width="2.2" height="11" fill={active ? '#7a1527' : '#8d5b3e'} />
      <circle cx="18.6" cy="13" r="1.4" fill="#c39236" />
      <rect x="28.3" y="14" width="2.2" height="11" fill={active ? '#7a1527' : '#8d5b3e'} />
      <circle cx="29.4" cy="13" r="1.4" fill="#c39236" />
      {/* Main central building */}
      <rect x="14" y="24" width="20" height="15" fill={active ? '#5a0b18' : '#7a4a32'} />
      {/* Upper decorative parapet */}
      <rect x="14" y="22.5" width="20" height="2.2" fill="#c39236" />
      {/* Grand central arch cutout */}
      <path
        d="M19 39V32.5C19 29.2 21.2 27 24 27C26.8 27 29 29.2 29 32.5V39H19Z"
        fill="#fbf1da"
      />
      {/* Upper central small arched arcade */}
      <rect x="20.5" y="24.8" width="1.6" height="1.6" rx="0.3" fill="#fbf1da" />
      <rect x="23.2" y="24.8" width="1.6" height="1.6" rx="0.3" fill="#fbf1da" />
      <rect x="25.9" y="24.8" width="1.6" height="1.6" rx="0.3" fill="#fbf1da" />
    </svg>
  );
}

function DestinationMandapIcon({arrived}: {arrived: boolean}) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={`h-9 w-9 shrink-0 transition-transform duration-500 ${
        arrived ? 'scale-110' : 'scale-100'
      }`}
      aria-hidden="true"
      fill="none"
    >
      {/* Subtle celebratory halo when bus arrives */}
      {arrived && (
        <circle cx="24" cy="24" r="21" fill="#f0c865" opacity="0.24" />
      )}
      {/* Base steps */}
      <rect x="6" y="39" width="36" height="3.5" rx="1" fill={arrived ? '#5a0b18' : '#7a4a32'} />
      <rect x="9" y="36" width="30" height="3" rx="0.8" fill="#c39236" />
      {/* Ornate curved pavilion roof */}
      <path
        d="M8 21L24 10L40 21H8Z"
        fill={arrived ? '#5a0b18' : '#7a4a32'}
      />
      <path
        d="M6.5 21H41.5V23.5H6.5V21Z"
        fill="#c39236"
      />
      {/* Kalasham spire */}
      <circle cx="24" cy="8.5" r="2.2" fill="#c39236" />
      <path d="M24 4.5V6.8" stroke="#c39236" strokeWidth="1.5" strokeLinecap="round" />
      {/* Carved pillars */}
      <rect x="11.5" y="23.5" width="3" height="12.5" fill={arrived ? '#5a0b18' : '#7a4a32'} />
      <rect x="33.5" y="23.5" width="3" height="12.5" fill={arrived ? '#5a0b18' : '#7a4a32'} />
      {/* Festive marigold toran swag */}
      <path
        d="M14.5 24Q24 30 33.5 24"
        stroke="#d97706"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeDasharray="1 3.4"
      />
      {/* Inner heart/diya flame glow */}
      <path
        d="M24 27C24 27 20.5 30.8 20.5 33C20.5 34.9 22.1 36.2 24 36.2C25.9 36.2 27.5 34.9 27.5 33C27.5 30.8 24 27 24 27Z"
        fill={arrived ? '#d97706' : '#c39236'}
      />
    </svg>
  );
}

function FestiveBusIcon({wheelRotation}: {wheelRotation: number}) {
  return (
    <svg
      viewBox="0 0 64 34"
      className="h-7 w-13 drop-shadow-[0_3px_5px_rgba(74,35,22,0.28)]"
      aria-hidden="true"
      fill="none"
    >
      {/* Warm headlight glow cone ahead of the bus */}
      <path
        d="M57 20.5L64 17V26L57 23.5V20.5Z"
        fill="url(#headlightGrad)"
      />
      <defs>
        <linearGradient id="headlightGrad" x1="57" y1="22" x2="64" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f5c95d" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#f5c95d" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Festive roof luggage rack + flower garland accent */}
      <path d="M12 6.5H45" stroke="#c39236" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="16" y="3.5" width="9" height="3" rx="1" fill="#8a6020" />
      <rect x="27" y="4" width="7" height="2.5" rx="0.8" fill="#c39236" />

      {/* Main royal maroon bus body */}
      <path
        d="M6 12C6 9.5 8 8 10.5 8H47.5C51 8 54 10.5 55 14L57 20V24.5C57 25.9 55.9 27 54.5 27H8.5C7.1 27 6 25.9 6 24.5V12Z"
        fill="#5a0b18"
      />
      {/* Antique gold waist stripe */}
      <rect x="6" y="19.5" width="50.5" height="2.6" fill="#e0b24e" />
      {/* Cream-gold top roof trim */}
      <path d="M8 9.2H47.5C50 9.2 52.2 10.7 53.2 13H6.5C6.8 10.8 7.3 9.2 8 9.2Z" fill="#7a1527" />

      {/* Passenger windows */}
      <rect x="10" y="11.5" width="8.5" height="6" rx="1.2" fill="#fff4de" />
      <rect x="21" y="11.5" width="8.5" height="6" rx="1.2" fill="#fff4de" />
      <rect x="32" y="11.5" width="8.5" height="6" rx="1.2" fill="#fff4de" />
      {/* Front windshield */}
      <path
        d="M43 11.5H48C50 11.5 51.6 12.8 52.3 14.8L53 17.5H43V11.5Z"
        fill="#fff4de"
      />

      {/* Tiny festive marigold garland draped under front windshield */}
      <path
        d="M43 18.8Q49.5 22 55.5 18.8"
        stroke="#ea8c16"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeDasharray="0.8 2.4"
      />

      {/* Front headlight dot */}
      <circle cx="55.5" cy="22.8" r="1.5" fill="#ffe699" />

      {/* Rear wheel */}
      <g transform={`translate(17 27) rotate(${wheelRotation})`}>
        <circle cx="0" cy="0" r="4.6" fill="#2c090e" />
        <circle cx="0" cy="0" r="2.2" fill="#e0b24e" />
        <path d="M-2.2 0H2.2M0 -2.2V2.2" stroke="#5a0b18" strokeWidth="0.9" />
      </g>

      {/* Front wheel */}
      <g transform={`translate(45.5 27) rotate(${wheelRotation})`}>
        <circle cx="0" cy="0" r="4.6" fill="#2c090e" />
        <circle cx="0" cy="0" r="2.2" fill="#e0b24e" />
        <path d="M-2.2 0H2.2M0 -2.2V2.2" stroke="#5a0b18" strokeWidth="0.9" />
      </g>
    </svg>
  );
}

const STOP_LABELS = [
  'Next: Raghunathapuram',
  'Next: Osman Nagar, Hyderabad',
  'Next: Raghunathapuram',
  'Arriving: Gowraipally',
] as const;

export function JourneyBusTracker({containerRef}: JourneyBusTrackerProps) {
  const [progress, setProgress] = useState(0);
  const targetRef = useRef(0);
  const currentRef = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setProgress(1);
      return;
    }

    let rafId = 0;

    const computeProgress = () => {
      const el = containerRef.current;
      if (!el) return 0;
      const rect = el.getBoundingClientRect();
      // Start moving as the first event enters view and finish cleanly as the Marriage card centers
      const startOffset = window.innerHeight * 0.65;
      const travelDistance = Math.max(1, rect.height - window.innerHeight * 0.7);
      return clamp((startOffset - rect.top) / travelDistance);
    };

    const tick = () => {
      rafId = 0;
      targetRef.current = computeProgress();
      const diff = targetRef.current - currentRef.current;
      if (Math.abs(diff) < 0.001) {
        currentRef.current = targetRef.current;
      } else {
        currentRef.current += diff * 0.14;
        rafId = window.requestAnimationFrame(tick);
      }
      setProgress(currentRef.current);
    };

    const onScroll = () => {
      targetRef.current = computeProgress();
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    currentRef.current = computeProgress();
    targetRef.current = currentRef.current;
    setProgress(currentRef.current);

    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', onScroll, {passive: true});
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [containerRef]);

  const stopIndex =
    progress < 0.25 ? 0 : progress < 0.52 ? 1 : progress < 0.78 ? 2 : 3;
  const activeLabel =
    progress >= 0.94 ? 'Destination: Gowraipally' : STOP_LABELS[stopIndex];

  // Slight organic road bob as the bus drives
  const bobY = progress > 0.01 && progress < 0.98 ? Math.sin(progress * Math.PI * 18) * 1.1 : 0;
  const wheelRotation = progress * 1080;
  const arrived = progress >= 0.93;

  return (
    <div
      className="sticky top-2 z-30 mx-auto mb-8 max-w-[420px] rounded-2xl border border-[#c39236]/40 bg-[#fbf1da]/95 px-3.5 py-2.5 shadow-[0_8px_22px_rgba(74,35,22,0.12)] backdrop-blur-sm"
      role="region"
      aria-label="Wedding journey route from Hyderabad to Gowraipally"
    >
      {/* Route status line */}
      <div className="mb-1 flex items-center justify-between gap-2 px-1">
        <span className="font-display text-[9.5px] tracking-[0.14em] uppercase text-[#8a6020]">
          Hyderabad
        </span>
        <span className="font-body text-[12px] italic text-[#5a0b18] truncate">
          {activeLabel}
        </span>
        <span className="font-display text-[9.5px] tracking-[0.14em] uppercase text-[#8a6020]">
          Gowraipally
        </span>
      </div>

      {/* Landmark → Road & Moving Bus → Destination */}
      <div className="flex items-end gap-1.5">
        <CharminarIcon active={progress < 0.12} />

        {/* Road track area */}
        <div className="relative flex-1 h-10 mb-0.5">
          {/* Background dashed road */}
          <div
            className="absolute inset-x-0 bottom-[6px] h-[2px] border-b-2 border-dashed border-[#c39236]/45"
            aria-hidden="true"
          />
          {/* Traveled solid maroon-gold line */}
          <div
            className="absolute left-0 bottom-[5px] h-[3px] rounded-full bg-gradient-to-r from-[#5a0b18] to-[#c39236]"
            style={{width: `${progress * 100}%`}}
            aria-hidden="true"
          />

          {/* Subtle milestone dots along the route */}
          {[0.33, 0.66].map((dotPos) => {
            const passed = progress >= dotPos;
            return (
              <span
                key={dotPos}
                className={`absolute bottom-[3.5px] h-1.5 w-1.5 -translate-x-1/2 rounded-full transition-colors duration-300 ${
                  passed ? 'bg-[#5a0b18]' : 'bg-[#c39236]/55'
                }`}
                style={{left: `${dotPos * 100}%`}}
                aria-hidden="true"
              />
            );
          })}

          {/* Scroll-linked traveling wedding bus */}
          <div
            className="pointer-events-none absolute bottom-[3px] will-change-transform"
            style={{
              left: `${progress * 100}%`,
              transform: `translate3d(${-progress * 100}%, ${bobY}px, 0)`,
            }}
          >
            <FestiveBusIcon wheelRotation={wheelRotation} />
          </div>
        </div>

        <DestinationMandapIcon arrived={arrived} />
      </div>
    </div>
  );
}
