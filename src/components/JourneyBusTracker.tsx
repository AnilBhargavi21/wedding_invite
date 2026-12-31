import {useEffect, useRef, useState} from 'react';

interface JourneyBusTrackerProps {
  /** Ref to the container whose scroll range drives the bus from left to right */
  containerRef: React.RefObject<HTMLElement | null>;
}

type ActiveStop = 'hyderabad' | 'raghunathapuram' | 'gowraipally' | null;

function clamp(value: number, min = 0, max = 1): number {
  return Math.max(min, Math.min(max, value));
}

function StopSplashBurst({triggerKey}: {triggerKey: string}) {
  const sparks = [
    {sx: '-18px', sy: '-14px', color: '#ea8c16'},
    {sx: '18px', sy: '-14px', color: '#f0c865'},
    {sx: '-22px', sy: '2px', color: '#f0c865'},
    {sx: '22px', sy: '2px', color: '#ea8c16'},
    {sx: '-8px', sy: '-21px', color: '#d97706'},
    {sx: '10px', sy: '-20px', color: '#b83227'},
  ];

  return (
    <span
      key={triggerKey}
      className="pointer-events-none absolute left-1/2 top-1/2 h-11 w-11 -translate-x-1/2 -translate-y-1/2"
      aria-hidden="true"
    >
      <span className="animate-stop-ripple absolute left-1/2 top-1/2 h-9 w-9 rounded-full border-2 border-[#e0b24e]" />
      <span className="animate-stop-ripple-delayed absolute left-1/2 top-1/2 h-9 w-9 rounded-full border border-[#ea8c16]/80" />
      {sparks.map((spark, i) => (
        <span
          key={i}
          className="animate-stop-spark absolute left-1/2 top-1/2 h-1.5 w-1.5 rounded-full"
          style={
            {
              backgroundColor: spark.color,
              '--sx': spark.sx,
              '--sy': spark.sy,
            } as React.CSSProperties
          }
        />
      ))}
    </span>
  );
}

function CharminarIcon({active}: {active: boolean}) {
  return (
    <svg viewBox="0 0 48 48" className="h-8 w-8 shrink-0" aria-hidden="true" fill="none">
      <rect x="6" y="39" width="36" height="3.5" rx="1" fill={active ? '#5a0b18' : '#7a4a32'} />
      <path d="M11 39V17L12.5 11L14 17V39H11Z" fill={active ? '#5a0b18' : '#7a4a32'} />
      <path d="M34 39V17L35.5 11L37 17V39H34Z" fill={active ? '#5a0b18' : '#7a4a32'} />
      <circle cx="12.5" cy="9.5" r="2" fill="#c39236" />
      <path d="M12.5 5.5V7.5" stroke="#c39236" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="35.5" cy="9.5" r="2" fill="#c39236" />
      <path d="M35.5 5.5V7.5" stroke="#c39236" strokeWidth="1.4" strokeLinecap="round" />
      <rect x="9.5" y="18" width="6" height="2" rx="0.6" fill="#c39236" />
      <rect x="9.5" y="25" width="6" height="1.8" rx="0.6" fill="#c39236" />
      <rect x="32.5" y="18" width="6" height="2" rx="0.6" fill="#c39236" />
      <rect x="32.5" y="25" width="6" height="1.8" rx="0.6" fill="#c39236" />
      <rect x="17.5" y="14" width="2.2" height="11" fill={active ? '#7a1527' : '#8d5b3e'} />
      <circle cx="18.6" cy="13" r="1.4" fill="#c39236" />
      <rect x="28.3" y="14" width="2.2" height="11" fill={active ? '#7a1527' : '#8d5b3e'} />
      <circle cx="29.4" cy="13" r="1.4" fill="#c39236" />
      <rect x="14" y="24" width="20" height="15" fill={active ? '#5a0b18' : '#7a4a32'} />
      <rect x="14" y="22.5" width="20" height="2.2" fill="#c39236" />
      <path d="M19 39V32.5C19 29.2 21.2 27 24 27C26.8 27 29 29.2 29 32.5V39H19Z" fill="#fbf1da" />
      <rect x="20.5" y="24.8" width="1.6" height="1.6" rx="0.3" fill="#fbf1da" />
      <rect x="23.2" y="24.8" width="1.6" height="1.6" rx="0.3" fill="#fbf1da" />
      <rect x="25.9" y="24.8" width="1.6" height="1.6" rx="0.3" fill="#fbf1da" />
    </svg>
  );
}

/** Architectural Yadagirigutta black-granite & gold vimana gopuram silhouette (no idol) */
function YadagiriguttaGopuramIcon({active}: {active: boolean}) {
  const stone = active ? '#2e2b2a' : '#574a42';
  const stoneMid = active ? '#44403e' : '#6e5c52';
  const gold = active ? '#e6b23e' : '#c39236';
  return (
    <svg viewBox="0 0 48 48" className="h-8 w-8 shrink-0" aria-hidden="true" fill="none">
      {/* Golden sala shikhara roof & 5 kalasham finials */}
      <path d="M16 14C16 10.5 18 9 20 9H28C30 9 32 10.5 32 14H16Z" fill={gold} />
      <circle cx="18" cy="7.4" r="1.2" fill={gold} />
      <circle cx="21" cy="6.8" r="1.3" fill={gold} />
      <circle cx="24" cy="6.3" r="1.6" fill={gold} />
      <circle cx="27" cy="6.8" r="1.3" fill={gold} />
      <circle cx="30" cy="7.4" r="1.2" fill={gold} />
      <rect x="14.5" y="13.5" width="19" height="2.6" rx="0.5" fill={gold} />
      {/* Stacked tiered black-granite pyramid */}
      <rect x="13" y="16" width="22" height="5" fill={stoneMid} />
      <rect x="12" y="18.2" width="24" height="1" fill={gold} opacity="0.55" />
      <rect x="10.5" y="21" width="27" height="5.5" fill={stone} />
      <rect x="9.5" y="23.5" width="29" height="1" fill={gold} opacity="0.45" />
      <rect x="8" y="26.5" width="32" height="12.5" fill={stoneMid} />
      {/* Small vertical central window niches */}
      <rect x="22.3" y="17.2" width="3.4" height="2.8" fill="#ffe699" opacity="0.65" />
      <rect x="22" y="22.2" width="4" height="3.2" fill="#ffe699" opacity="0.72" />
      {/* Base plinth */}
      <rect x="5.5" y="39" width="37" height="3.5" rx="1" fill={stone} />
      {/* Glowing golden entrance doorway */}
      <rect x="19.5" y="29" width="9" height="10" rx="0.5" fill={active ? '#ffd66b' : '#f0c865'} />
      <rect x="21" y="30.6" width="6" height="8.4" fill={active ? '#fff2be' : '#ffe399'} />
      {/* Subtle carved side lamp posts */}
      <rect x="13" y="32" width="1.6" height="7" fill={stone} />
      <rect x="33.4" y="32" width="1.6" height="7" fill={stone} />
    </svg>
  );
}

/** Traditional South Indian Marriage Mandapam icon with kalashams, garlands & sacred homam fire */
function MarriageMandapamIcon({active}: {active: boolean}) {
  const main = active ? '#5a0b18' : '#7a4a32';
  const gold = active ? '#e6b23e' : '#c39236';
  return (
    <svg viewBox="0 0 48 48" className="h-9 w-9 shrink-0" aria-hidden="true" fill="none">
      {active && <circle cx="24" cy="24" r="20" fill="#f0c865" opacity="0.22" />}
      {/* Ornate curved dome roof + corner kalasham spires */}
      <path d="M7 20C11 13.5 18 11 24 11C30 11 37 13.5 41 20H7Z" fill={main} />
      <path d="M5 20H43V23H5V20Z" fill={gold} />
      {/* Top central kalasham */}
      <circle cx="24" cy="9" r="2.2" fill={gold} />
      <path d="M24 4.8V7" stroke={gold} strokeWidth="1.5" strokeLinecap="round" />
      {/* Side finial spires */}
      <circle cx="11" cy="14" r="1.4" fill={gold} />
      <circle cx="37" cy="14" r="1.4" fill={gold} />
      {/* Outer & inner mandapam pillars */}
      <rect x="8.5" y="23" width="3" height="14" fill={main} />
      <rect x="15.5" y="23" width="2.2" height="14" fill={gold} />
      <rect x="30.3" y="23" width="2.2" height="14" fill={gold} />
      <rect x="36.5" y="23" width="3" height="14" fill={main} />
      {/* Festive marigold garlands draped across arches */}
      <path
        d="M11.5 23.5Q17.8 29 24 23.5Q30.2 29 36.5 23.5"
        stroke="#ea8c16"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeDasharray="1 3"
      />
      {/* Hanging tiny brass bells / jasmine drops */}
      <circle cx="11.5" cy="27" r="1" fill="#fff4de" />
      <circle cx="36.5" cy="27" r="1" fill="#fff4de" />
      {/* Sacred homam kunda & wedding flame */}
      <path d="M19.5 34.5H28.5L27 37H21L19.5 34.5Z" fill={gold} />
      <path
        d="M24 28C24 28 21 31 21 32.8C21 34.2 22.3 35 24 35C25.7 35 27 34.2 27 32.8C27 31 24 28 24 28Z"
        fill={active ? '#ef4444' : '#d97706'}
      />
      <path
        d="M24 30.2C24 30.2 22.5 32 22.5 33C22.5 33.8 23.2 34.3 24 34.3C24.8 34.3 25.5 33.8 25.5 33C25.5 32 24 30.2 24 30.2Z"
        fill="#ffe699"
      />
      {/* Raised mandapam platform steps */}
      <rect x="6" y="37" width="36" height="2.4" rx="0.6" fill={gold} />
      <rect x="4" y="39.4" width="40" height="3.2" rx="1" fill={main} />
    </svg>
  );
}

function FestiveBusIcon({
  wheelRotation,
  stopping,
}: {
  wheelRotation: number;
  stopping: boolean;
}) {
  return (
    <svg
      viewBox="0 0 68 34"
      className="h-7 w-[58px] drop-shadow-[0_3px_5px_rgba(74,35,22,0.28)]"
      aria-hidden="true"
      fill="none"
    >
      <defs>
        <linearGradient id="headlightGrad" x1="59" y1="22" x2="67" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f5c95d" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#f5c95d" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="brakeGlowGrad" x1="8" y1="22" x2="0" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ef4444" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Red brake tail glow cone when stopping at a venue */}
      {stopping && (
        <path
          d="M8 19.5L0 16V27L8 24.5V19.5Z"
          fill="url(#brakeGlowGrad)"
          className="animate-brake-pulse"
        />
      )}

      {/* Warm golden headlight beam while cruising (dims slightly when parked at stop) */}
      <path
        d="M59 20.5L67 17V26L59 23.5V20.5Z"
        fill="url(#headlightGrad)"
        opacity={stopping ? 0.3 : 1}
      />

      {/* Roof luggage rack */}
      <path d="M14 6.5H47" stroke="#c39236" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="18" y="3.5" width="9" height="3" rx="1" fill="#8a6020" />
      <rect x="29" y="4" width="7" height="2.5" rx="0.8" fill="#c39236" />

      {/* Main royal maroon bus body */}
      <path
        d="M8 12C8 9.5 10 8 12.5 8H49.5C53 8 56 10.5 57 14L59 20V24.5C59 25.9 57.9 27 56.5 27H10.5C9.1 27 8 25.9 8 24.5V12Z"
        fill="#5a0b18"
      />
      {/* Antique gold waist stripe */}
      <rect x="8" y="19.5" width="50.5" height="2.6" fill="#e0b24e" />
      {/* Cream-gold top roof trim */}
      <path d="M10 9.2H49.5C52 9.2 54.2 10.7 55.2 13H8.5C8.8 10.8 9.3 9.2 10 9.2Z" fill="#7a1527" />

      {/* Passenger windows */}
      <rect x="12" y="11.5" width="8.5" height="6" rx="1.2" fill="#fff4de" />
      <rect x="23" y="11.5" width="8.5" height="6" rx="1.2" fill="#fff4de" />
      <rect x="34" y="11.5" width="8.5" height="6" rx="1.2" fill="#fff4de" />
      {/* Front windshield */}
      <path
        d="M45 11.5H50C52 11.5 53.6 12.8 54.3 14.8L55 17.5H45V11.5Z"
        fill="#fff4de"
      />

      {/* Festive marigold garland draped under windshield */}
      <path
        d="M45 18.8Q51.5 22 57.5 18.8"
        stroke="#ea8c16"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeDasharray="0.8 2.4"
      />

      {/* Rear tail / brake light (switches bright red when stopping!) */}
      <rect
        x="7.6"
        y="20.2"
        width="2.6"
        height="4.2"
        rx="1"
        fill={stopping ? '#ef4444' : '#8f2424'}
      />

      {/* Front headlight (glows warm red indicator briefly when arrived, amber-gold while cruising) */}
      <circle cx="57.5" cy="22.8" r="1.6" fill={stopping ? '#ff6b6b' : '#ffe699'} />

      {/* Rear wheel */}
      <g transform={`translate(19 27) rotate(${wheelRotation})`}>
        <circle cx="0" cy="0" r="4.6" fill="#2c090e" />
        <circle cx="0" cy="0" r="2.2" fill="#e0b24e" />
        <path d="M-2.2 0H2.2M0 -2.2V2.2" stroke="#5a0b18" strokeWidth="0.9" />
      </g>

      {/* Front wheel */}
      <g transform={`translate(47.5 27) rotate(${wheelRotation})`}>
        <circle cx="0" cy="0" r="4.6" fill="#2c090e" />
        <circle cx="0" cy="0" r="2.2" fill="#e0b24e" />
        <path d="M-2.2 0H2.2M0 -2.2V2.2" stroke="#5a0b18" strokeWidth="0.9" />
      </g>
    </svg>
  );
}

export function JourneyBusTracker({containerRef}: JourneyBusTrackerProps) {
  const [progress, setProgress] = useState(0);
  const [burstCounts, setBurstCounts] = useState({raghu: 0, gowrai: 0});
  const prevStopRef = useRef<ActiveStop>('hyderabad');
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

  // Determine which landmark stop the bus is currently visiting
  const activeStop: ActiveStop =
    progress <= 0.1
      ? 'hyderabad'
      : progress >= 0.39 && progress <= 0.57
      ? 'raghunathapuram'
      : progress >= 0.89
      ? 'gowraipally'
      : null;

  // Trigger a fresh golden marigold splash burst each time the bus arrives at a new stop
  useEffect(() => {
    if (activeStop && activeStop !== prevStopRef.current) {
      if (activeStop === 'raghunathapuram') {
        setBurstCounts((prev) => ({...prev, raghu: prev.raghu + 1}));
      } else if (activeStop === 'gowraipally') {
        setBurstCounts((prev) => ({...prev, gowrai: prev.gowrai + 1}));
      }
    }
    prevStopRef.current = activeStop;
  }, [activeStop]);

  const stopping = activeStop === 'raghunathapuram' || activeStop === 'gowraipally';

  const activeLabel =
    activeStop === 'hyderabad'
      ? 'Departing · Osman Nagar, Hyderabad'
      : activeStop === 'raghunathapuram'
      ? 'Arrived · Raghunathapuram'
      : activeStop === 'gowraipally'
      ? 'Arrived · Goura Reddy Garden'
      : progress < 0.39
      ? 'En route · Raghunathapuram'
      : 'En route · Gowraipally';

  // Gentle organic bounce while cruising; settles still when braking at a stop
  const bobY = !stopping && progress > 0.02 && progress < 0.98
    ? Math.sin(progress * Math.PI * 18) * 1.1
    : 0;
  const wheelRotation = progress * 1080;

  return (
    <div
      className="sticky top-2 z-30 mx-auto mb-8 max-w-[420px] rounded-2xl border border-[#c39236]/40 bg-[#fbf1da]/95 px-3 py-2.5 shadow-[0_8px_22px_rgba(74,35,22,0.12)] backdrop-blur-sm"
      role="region"
      aria-label="Wedding journey route from Hyderabad via Raghunathapuram to Gowraipally"
    >
      {/* Dynamic status eyebrow */}
      <div className="mb-1 flex items-center justify-center px-1">
        <span
          className={`font-body text-[12.5px] italic transition-colors duration-300 truncate ${
            stopping ? 'font-semibold text-[#5a0b18]' : 'text-[#7a4a32]'
          }`}
        >
          {activeLabel}
        </span>
      </div>

      {/* Landmarks + Road & Moving Bus */}
      <div className="relative flex items-end justify-between gap-1">
        {/* Left: Hyderabad (Charminar) */}
        <div className="relative z-10 flex flex-col items-center">
          <div className="relative flex items-center justify-center">
            <CharminarIcon active={activeStop === 'hyderabad'} />
          </div>
          <span className="mt-0.5 font-display text-[8px] tracking-[0.08em] uppercase text-[#8a6020] whitespace-nowrap">
            Hyderabad
          </span>
        </div>

        {/* Center road area spanning between Charminar & Mandapam, with Yadagirigutta Gopuram elevated above the lane */}
        <div className="relative flex-1 h-[68px] mx-0.5">
          {/* Midpoint landmark: Yadagirigutta Gopuram for Raghunathapuram (architectural silhouette, no idol) */}
          <div className="pointer-events-none absolute left-[49%] -translate-x-1/2 bottom-[38px] z-[2] flex flex-col items-center">
            <div
              className={`relative flex items-center justify-center transition-transform duration-300 ${
                activeStop === 'raghunathapuram' ? 'scale-115' : 'scale-100 opacity-90'
              }`}
            >
              {burstCounts.raghu > 0 && activeStop === 'raghunathapuram' && (
                <StopSplashBurst triggerKey={`raghu-${burstCounts.raghu}`} />
              )}
              <YadagiriguttaGopuramIcon active={activeStop === 'raghunathapuram'} />
            </div>
          </div>

          {/* Midpoint label tucked neatly beneath the road line */}
          <span
            className={`pointer-events-none absolute left-[49%] -translate-x-1/2 bottom-0 font-display text-[7.5px] tracking-[0.06em] uppercase whitespace-nowrap transition-colors duration-300 ${
              activeStop === 'raghunathapuram' ? 'text-[#5a0b18]' : 'text-[#8a6020]'
            }`}
          >
            Raghunathapuram
          </span>

          {/* Dashed road line */}
          <div
            className="absolute inset-x-0 bottom-[16px] h-[2px] border-b-2 border-dashed border-[#c39236]/45"
            aria-hidden="true"
          />
          {/* Solid maroon-gold traveled path */}
          <div
            className="absolute left-0 bottom-[15px] h-[3px] rounded-full bg-gradient-to-r from-[#5a0b18] via-[#c39236] to-[#5a0b18]"
            style={{width: `${progress * 100}%`}}
            aria-hidden="true"
          />

          {/* Scroll-linked festive wedding bus */}
          <div
            className="pointer-events-none absolute bottom-[12px] z-[5] will-change-transform"
            style={{
              left: `${progress * 100}%`,
              transform: `translate3d(${-progress * 100}%, ${bobY}px, 0)`,
            }}
          >
            <FestiveBusIcon wheelRotation={wheelRotation} stopping={stopping} />
          </div>
        </div>

        {/* Right: Gowraipally (Marriage Mandapam) */}
        <div className="relative z-10 flex flex-col items-center">
          <div
            className={`relative flex items-center justify-center transition-transform duration-300 ${
              activeStop === 'gowraipally' ? 'scale-115' : 'scale-100'
            }`}
          >
            {burstCounts.gowrai > 0 && activeStop === 'gowraipally' && (
              <StopSplashBurst triggerKey={`gowrai-${burstCounts.gowrai}`} />
            )}
            <MarriageMandapamIcon active={activeStop === 'gowraipally'} />
          </div>
          <span
            className={`mt-0.5 font-display text-[8px] tracking-[0.08em] uppercase whitespace-nowrap transition-colors duration-300 ${
              activeStop === 'gowraipally' ? 'text-[#5a0b18]' : 'text-[#8a6020]'
            }`}
          >
            Gowraipally
          </span>
        </div>
      </div>
    </div>
  );
}
