import {useEffect, useRef, useState} from 'react';

interface JourneyBusTrackerProps {
  /** Ref to the container whose scroll range drives the bus from left to right */
  containerRef: React.RefObject<HTMLElement | null>;
}

type ActiveStop =
  | 'hyderabad'
  | 'raghu-engagement'
  | 'osman-nagar'
  | 'raghu-haldi'
  | 'gowraipally'
  | null;

function clamp(value: number, min = 0, max = 1): number {
  return Math.max(min, Math.min(max, value));
}

function StopSplashBurst({triggerKey}: {triggerKey: string}) {
  const sparks = [
    {sx: '-16px', sy: '-13px', color: '#ea8c16'},
    {sx: '16px', sy: '-13px', color: '#f0c865'},
    {sx: '-20px', sy: '2px', color: '#f0c865'},
    {sx: '20px', sy: '2px', color: '#ea8c16'},
    {sx: '-7px', sy: '-19px', color: '#d97706'},
    {sx: '9px', sy: '-18px', color: '#b83227'},
  ];

  return (
    <span
      key={triggerKey}
      className="pointer-events-none absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2"
      aria-hidden="true"
    >
      <span className="animate-stop-ripple absolute left-1/2 top-1/2 h-8 w-8 rounded-full border-2 border-[#e0b24e]" />
      <span className="animate-stop-ripple-delayed absolute left-1/2 top-1/2 h-8 w-8 rounded-full border border-[#ea8c16]/80" />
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
    <svg viewBox="0 0 48 48" className="h-7 w-7 sm:h-8 sm:w-8 shrink-0" aria-hidden="true" fill="none">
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

/** Yadagirigutta icon: rocky hill with painted sky-blue & white Namam and a small temple gopuram perched on top (no buildings, no idol) */
function YadagiriguttaHillGopuramIcon({active}: {active: boolean}) {
  const stone = active ? '#2f2d2c' : '#534c47';
  const stoneMid = active ? '#484543' : '#6c635d';
  const gold = active ? '#e6b23e' : '#c39236';
  const rock = active ? '#c99064' : '#be8c66';
  const rockShade = active ? '#a46c43' : '#9c6e4c';
  const foliage = active ? '#2d5730' : '#476846';
  return (
    <svg viewBox="0 0 54 46" className="h-8 w-[38px] sm:w-[40px] shrink-0" aria-hidden="true" fill="none">
      {/* Small Yadagirigutta vimana gopuram perched atop the mountain peak */}
      <path d="M21 8.5C21 6.3 22.3 5.2 23.6 5.2H30.4C31.7 5.2 33 6.3 33 8.5H21Z" fill={gold} />
      <circle cx="23.5" cy="4.2" r="0.9" fill={gold} />
      <circle cx="27" cy="3.6" r="1.15" fill={gold} />
      <circle cx="30.5" cy="4.2" r="0.9" fill={gold} />
      <rect x="19.5" y="8.2" width="15" height="3.2" fill={stoneMid} />
      <rect x="18" y="11.4" width="18" height="3.6" fill={stone} />
      <rect x="16.5" y="15" width="21" height="4" fill={stoneMid} />
      {/* Tiny glowing temple archway doorway */}
      <rect x="24.8" y="14.2" width="4.4" height="4.8" fill={active ? '#ffe28a' : '#f0c865'} />
      <rect x="25.6" y="10.2" width="2.8" height="2" fill="#ffe699" opacity="0.7" />

      {/* Broad sculpted rocky mountain beneath the gopuram */}
      <path
        d="M1 42C4.5 29 11.5 19.5 27 18.2C42.5 19.5 49.5 29 53 42H1Z"
        fill={rock}
      />
      <path
        d="M1 42C4.5 29 11 20 21.5 18.7L14 42H1Z"
        fill={rockShade}
        opacity="0.52"
      />
      {/* Lush green slope foliage on the right flank */}
      <path
        d="M35.5 42C36 32.5 40.5 25.5 45.5 27C49 28 51.5 33.5 53 42H35.5Z"
        fill={foliage}
      />

      {/* Iconic painted sky-blue square backdrop with bold white U-Namam & bright red central tilak */}
      <rect
        x="20.2"
        y="24.2"
        width="13.6"
        height="11.2"
        rx="1.2"
        fill={active ? '#55b7ea' : '#72bfe6'}
      />
      <path
        d="M22.7 25.8V31.2C22.7 32.9 24.4 34 27 34C29.6 34 31.3 32.9 31.3 31.2V25.8H29.1V30.8C29.1 31.6 28.2 32 27 32C25.8 32 24.9 31.6 24.9 30.8V25.8H22.7Z"
        fill="#ffffff"
      />
      <path d="M27 26.6L25.9 31.9H28.1L27 26.6Z" fill="#d92b2b" />

      {/* Subtle flanking painted Chakra & Shanku dots */}
      <circle cx="16.5" cy="29.8" r="2.1" fill="#72bfe6" opacity="0.88" />
      <circle cx="16.5" cy="29.8" r="0.9" fill="#f0c865" />
      <circle cx="37.5" cy="29.8" r="2.1" fill="#72bfe6" opacity="0.88" />
      <circle cx="37.5" cy="29.8" r="0.9" fill="#ffffff" />

      {/* Base ground shadow */}
      <rect x="0" y="41.5" width="54" height="2.6" rx="1" fill="#7a4a32" opacity="0.65" />
    </svg>
  );
}

/** Faithful Bricks Cyberwoods (Osman Nagar) icon inspired by the real photo:
 *  cream-white vertical balcony frames, warm sand-beige walls, signature mid-level
 *  terracotta cantilevered band, rooftop red sign accent, and wide grey/rust entrance gate arch */
function BricksCyberwoodsIcon({active}: {active: boolean}) {
  const sand = active ? '#dfd1ba' : '#d6c8b2';
  const creamFrame = active ? '#fcfaf6' : '#f4efe6';
  const terra = active ? '#b84c2e' : '#a8533b';
  const terraDark = active ? '#87331c' : '#7f3b28';
  const darkSlot = active ? '#4a3d36' : '#665a53';
  const gateGrey = active ? '#b8b3ac' : '#c2bdb7';
  const green = active ? '#2d6336' : '#4a734f';
  return (
    <svg viewBox="0 0 58 46" className="h-8 w-[42px] sm:w-[44px] shrink-0" aria-hidden="true" fill="none">
      {/* Subtle red rooftop signage bar ("BRICKS CYBERWOODS") */}
      <rect x="27" y="1.8" width="13" height="2.1" rx="0.4" fill="#d93829" />
      <rect x="24" y="0.6" width="6.5" height="1.5" rx="0.3" fill={creamFrame} stroke={darkSlot} strokeWidth="0.4" />

      {/* Tower 1 (Left-back cream & sand block) */}
      <rect x="4" y="6" width="15" height="35" fill={sand} />
      <rect x="6.5" y="6" width="10" height="25" fill={creamFrame} />
      {[8.5, 12, 15.5, 19, 22.5, 26].map((y) => (
        <rect key={`t1-${y}`} x="7.8" y={y} width="7.4" height="1.7" fill={darkSlot} opacity="0.82" />
      ))}
      {/* Mid-level terracotta cantilevered band on Tower 1 */}
      <rect x="2.8" y="21.5" width="16.5" height="3.2" fill={terra} />
      <rect x="2.8" y="24.7" width="16.5" height="1.2" fill={terraDark} />

      {/* Tower 2 (Center-tallest hero tower matching photo) */}
      <rect x="20.5" y="3.8" width="15.5" height="37.2" fill={creamFrame} />
      <rect x="23" y="5.8" width="10.5" height="29" fill={sand} />
      {[7.8, 11.4, 15, 18.6, 22.2, 25.8, 29.4].map((y) => (
        <rect key={`t2-${y}`} x="24.3" y={y} width="7.9" height="1.8" fill={darkSlot} opacity="0.85" />
      ))}

      {/* Tower 3 (Right sand block with prominent terracotta cantilevered balcony section) */}
      <rect x="37.5" y="5.5" width="16.5" height="35.5" fill={sand} />
      <rect x="40.5" y="5.5" width="10.5" height="29" fill={creamFrame} />
      {[8, 11.6, 15.2, 18.8, 22.4, 26, 29.6].map((y) => (
        <rect key={`t3-${y}`} x="41.8" y={y} width="7.9" height="1.8" fill={darkSlot} opacity="0.82" />
      ))}
      {/* Bold terracotta cantilevered middle floors */}
      <rect x="36.2" y="19.5" width="18" height="3.6" fill={terra} />
      <rect x="36.2" y="23.1" width="18" height="1.3" fill={terraDark} />
      <rect x="36.8" y="24.4" width="16.8" height="3" fill="#c9884c" opacity="0.55" />

      {/* Signature wide entrance gate canopy & dark terracotta fluted pillar (foreground left) */}
      <rect x="1.5" y="31.5" width="23.5" height="3.6" fill={gateGrey} />
      <rect x="21" y="31.5" width="4" height="11.5" fill={terraDark} />
      <rect x="2" y="35.1" width="19" height="2" fill="#4f2014" opacity="0.85" />
      {/* Tiny gold CyberWoods nameplate on right wall */}
      <rect x="28" y="35.5" width="11.5" height="7" fill={terraDark} />
      <rect x="29.5" y="37.6" width="8.5" height="1.6" rx="0.3" fill="#e0b24e" />
      <rect x="41" y="36.5" width="14" height="6" fill={darkSlot} />
      <rect x="42.8" y="38.4" width="10.4" height="1.4" rx="0.3" fill="#e0b24e" />

      {/* Subtle entrance greenery */}
      <circle cx="4.5" cy="41.5" r="2.6" fill={green} />
      <circle cx="53.5" cy="41.5" r="2.6" fill={green} />

      {/* Base ground bar */}
      <rect x="0.5" y="42.5" width="57" height="2.4" rx="0.8" fill={darkSlot} />
    </svg>
  );
}

/** Traditional South Indian Marriage Mandapam icon with kalashams, garlands & sacred homam fire */
function MarriageMandapamIcon({active}: {active: boolean}) {
  const main = active ? '#5a0b18' : '#7a4a32';
  const gold = active ? '#e6b23e' : '#c39236';
  return (
    <svg viewBox="0 0 48 48" className="h-8 w-8 shrink-0" aria-hidden="true" fill="none">
      {active && <circle cx="24" cy="24" r="20" fill="#f0c865" opacity="0.22" />}
      <path d="M7 20C11 13.5 18 11 24 11C30 11 37 13.5 41 20H7Z" fill={main} />
      <path d="M5 20H43V23H5V20Z" fill={gold} />
      <circle cx="24" cy="9" r="2.2" fill={gold} />
      <path d="M24 4.8V7" stroke={gold} strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="11" cy="14" r="1.4" fill={gold} />
      <circle cx="37" cy="14" r="1.4" fill={gold} />
      <rect x="8.5" y="23" width="3" height="14" fill={main} />
      <rect x="15.5" y="23" width="2.2" height="14" fill={gold} />
      <rect x="30.3" y="23" width="2.2" height="14" fill={gold} />
      <rect x="36.5" y="23" width="3" height="14" fill={main} />
      <path
        d="M11.5 23.5Q17.8 29 24 23.5Q30.2 29 36.5 23.5"
        stroke="#ea8c16"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeDasharray="1 3"
      />
      <circle cx="11.5" cy="27" r="1" fill="#fff4de" />
      <circle cx="36.5" cy="27" r="1" fill="#fff4de" />
      <path d="M19.5 34.5H28.5L27 37H21L19.5 34.5Z" fill={gold} />
      <path
        d="M24 28C24 28 21 31 21 32.8C21 34.2 22.3 35 24 35C25.7 35 27 34.2 27 32.8C27 31 24 28 24 28Z"
        fill={active ? '#ef4444' : '#d97706'}
      />
      <path
        d="M24 30.2C24 30.2 22.5 32 22.5 33C22.5 33.8 23.2 34.3 24 34.3C24.8 34.3 25.5 33.8 25.5 33C25.5 32 24 30.2 24 30.2Z"
        fill="#ffe699"
      />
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
      viewBox="0 0 70 34"
      className="h-[26px] w-[54px] drop-shadow-[0_3px_5px_rgba(74,35,22,0.28)]"
      aria-hidden="true"
      fill="none"
    >
      <defs>
        <linearGradient id="headlightGrad" x1="61" y1="22" x2="69" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f5c95d" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#f5c95d" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="brakeGlowGrad" x1="10" y1="22" x2="0" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ff1f1f" stopOpacity="0.98" />
          <stop offset="100%" stopColor="#ff1f1f" stopOpacity="0" />
        </linearGradient>
      </defs>

      {stopping && (
        <>
          <path
            d="M10 18.5L0 13.5V29.5L10 25.5V18.5Z"
            fill="url(#brakeGlowGrad)"
            className="animate-brake-pulse"
          />
          <circle
            cx="9.5"
            cy="22.4"
            r="4.2"
            fill="#ff1f1f"
            opacity="0.45"
            className="animate-brake-pulse"
          />
        </>
      )}

      <path
        d="M61 20.5L69 17V26L61 23.5V20.5Z"
        fill="url(#headlightGrad)"
        opacity={stopping ? 0.25 : 1}
      />

      <path d="M16 6.5H49" stroke="#c39236" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="20" y="3.5" width="9" height="3" rx="1" fill="#8a6020" />
      <rect x="31" y="4" width="7" height="2.5" rx="0.8" fill="#c39236" />

      {stopping && (
        <circle
          cx="12.5"
          cy="7.6"
          r="2.2"
          fill="#ff2424"
          className="animate-brake-pulse"
        />
      )}

      <path
        d="M10 12C10 9.5 12 8 14.5 8H51.5C55 8 58 10.5 59 14L61 20V24.5C61 25.9 59.9 27 58.5 27H12.5C11.1 27 10 25.9 10 24.5V12Z"
        fill="#5a0b18"
      />
      <rect x="10" y="19.5" width="50.5" height="2.6" fill="#e0b24e" />
      <path d="M12 9.2H51.5C54 9.2 56.2 10.7 57.2 13H10.5C10.8 10.8 11.3 9.2 12 9.2Z" fill="#7a1527" />

      <rect x="14" y="11.5" width="8.5" height="6" rx="1.2" fill="#fff4de" />
      <rect x="25" y="11.5" width="8.5" height="6" rx="1.2" fill="#fff4de" />
      <rect x="36" y="11.5" width="8.5" height="6" rx="1.2" fill="#fff4de" />
      <path d="M47 11.5H52C54 11.5 55.6 12.8 56.3 14.8L57 17.5H47V11.5Z" fill="#fff4de" />

      <path
        d="M47 18.8Q53.5 22 59.5 18.8"
        stroke="#ea8c16"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeDasharray="0.8 2.4"
      />

      <rect
        x="9.2"
        y="19.6"
        width="3.2"
        height="5.2"
        rx="1.2"
        fill={stopping ? '#ff1f1f' : '#8f2424'}
        className={stopping ? 'animate-brake-pulse' : ''}
      />

      <circle
        cx="59.5"
        cy="22.8"
        r="1.9"
        fill={stopping ? '#ff2d2d' : '#ffe699'}
        className={stopping ? 'animate-brake-pulse' : ''}
      />

      <g transform={`translate(21 27) rotate(${wheelRotation})`}>
        <circle cx="0" cy="0" r="4.6" fill="#2c090e" />
        <circle cx="0" cy="0" r="2.2" fill="#e0b24e" />
        <path d="M-2.2 0H2.2M0 -2.2V2.2" stroke="#5a0b18" strokeWidth="0.9" />
      </g>

      <g transform={`translate(49.5 27) rotate(${wheelRotation})`}>
        <circle cx="0" cy="0" r="4.6" fill="#2c090e" />
        <circle cx="0" cy="0" r="2.2" fill="#e0b24e" />
        <path d="M-2.2 0H2.2M0 -2.2V2.2" stroke="#5a0b18" strokeWidth="0.9" />
      </g>
    </svg>
  );
}

export function JourneyBusTracker({containerRef}: JourneyBusTrackerProps) {
  const [progress, setProgress] = useState(0);
  const [burstCounts, setBurstCounts] = useState({
    raghuEng: 0,
    osman: 0,
    raghuHaldi: 0,
    gowrai: 0,
  });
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

  // 1-to-1 with all 4 event cards:
  // Hyderabad (0%) -> Engagement / Raghunathapuram (22%) -> Groom Haldi / Bricks Cyberwoods (50%)
  // -> Bride Haldi / Raghunathapuram (78%) -> Marriage / Gowraipally (100%)
  const activeStop: ActiveStop =
    progress <= 0.08
      ? 'hyderabad'
      : progress >= 0.17 && progress <= 0.31
      ? 'raghu-engagement'
      : progress >= 0.43 && progress <= 0.57
      ? 'osman-nagar'
      : progress >= 0.7 && progress <= 0.84
      ? 'raghu-haldi'
      : progress >= 0.91
      ? 'gowraipally'
      : null;

  useEffect(() => {
    if (activeStop && activeStop !== prevStopRef.current) {
      if (activeStop === 'raghu-engagement') {
        setBurstCounts((prev) => ({...prev, raghuEng: prev.raghuEng + 1}));
      } else if (activeStop === 'osman-nagar') {
        setBurstCounts((prev) => ({...prev, osman: prev.osman + 1}));
      } else if (activeStop === 'raghu-haldi') {
        setBurstCounts((prev) => ({...prev, raghuHaldi: prev.raghuHaldi + 1}));
      } else if (activeStop === 'gowraipally') {
        setBurstCounts((prev) => ({...prev, gowrai: prev.gowrai + 1}));
      }
    }
    prevStopRef.current = activeStop;
  }, [activeStop]);

  const stopping =
    activeStop === 'raghu-engagement' ||
    activeStop === 'osman-nagar' ||
    activeStop === 'raghu-haldi' ||
    activeStop === 'gowraipally';

  const activeLabel =
    activeStop === 'hyderabad'
      ? 'Departing · Hyderabad'
      : activeStop === 'raghu-engagement'
      ? "Engagement · Bride's Home, Raghunathapuram"
      : activeStop === 'osman-nagar'
      ? 'Groom Haldi · Bricks Cyberwoods, Osman Nagar'
      : activeStop === 'raghu-haldi'
      ? "Bride Haldi · Bride's Home, Raghunathapuram"
      : activeStop === 'gowraipally'
      ? 'Marriage · Goura Reddy Garden, Gowraipally'
      : progress < 0.17
      ? 'En route · Raghunathapuram'
      : progress < 0.43
      ? 'En route · Bricks Cyberwoods, Osman Nagar'
      : progress < 0.7
      ? 'En route · Raghunathapuram (Bride Haldi)'
      : 'En route · Gowraipally';

  const bobY =
    !stopping && progress > 0.02 && progress < 0.98
      ? Math.sin(progress * Math.PI * 18) * 1.1
      : 0;
  const wheelRotation = progress * 1080;

  return (
    <div
      className="sticky top-2 z-30 mx-auto mb-8 max-w-[430px] rounded-2xl border border-[#c39236]/40 bg-[#fbf1da]/95 px-2.5 py-2.5 shadow-[0_8px_22px_rgba(74,35,22,0.12)] backdrop-blur-sm"
      role="region"
      aria-label="Wedding journey route from Hyderabad to Raghunathapuram, Bricks Cyberwoods Osman Nagar, Raghunathapuram, and Gowraipally"
    >
      {/* Dynamic full event + venue status line */}
      <div className="mb-1 flex items-center justify-center px-1">
        <span
          className={`font-body text-[12px] sm:text-[12.5px] italic transition-colors duration-200 truncate ${
            stopping ? 'font-semibold text-[#5a0b18]' : 'text-[#7a4a32]'
          }`}
        >
          {activeLabel}
        </span>
      </div>

      {/* 5 Landmarks matching every event card + road & bus */}
      <div className="relative h-[92px]">
        {/* Landmark icons anchored cleanly above the bus lane at 0%, 25%, 50%, 75%, 100% */}
        <div className="pointer-events-none absolute inset-x-0 bottom-[47px] z-[2] h-9">
          {/* 0%: Hyderabad (Charminar) */}
          <div className="absolute left-0 bottom-0 flex items-center justify-center">
            <CharminarIcon active={activeStop === 'hyderabad'} />
          </div>

          {/* 25%: Engagement · Raghunathapuram (Yadagirigutta hill + small gopuram + Namam) */}
          <div
            className={`absolute left-[26%] -translate-x-1/2 bottom-0 flex items-center justify-center transition-transform duration-300 ${
              activeStop === 'raghu-engagement' ? 'scale-115' : 'scale-100 opacity-92'
            }`}
          >
            {burstCounts.raghuEng > 0 && activeStop === 'raghu-engagement' && (
              <StopSplashBurst triggerKey={`raghu-eng-${burstCounts.raghuEng}`} />
            )}
            <YadagiriguttaHillGopuramIcon active={activeStop === 'raghu-engagement'} />
          </div>

          {/* 50%: Groom Haldi · Bricks Cyberwoods, Osman Nagar */}
          <div
            className={`absolute left-[50%] -translate-x-1/2 bottom-0 flex items-center justify-center transition-transform duration-300 ${
              activeStop === 'osman-nagar' ? 'scale-115' : 'scale-100 opacity-92'
            }`}
          >
            {burstCounts.osman > 0 && activeStop === 'osman-nagar' && (
              <StopSplashBurst triggerKey={`osman-${burstCounts.osman}`} />
            )}
            <BricksCyberwoodsIcon active={activeStop === 'osman-nagar'} />
          </div>

          {/* 75%: Bride Haldi & Pellikoothuru · Raghunathapuram (Yadagirigutta hill + small gopuram + Namam) */}
          <div
            className={`absolute left-[74%] -translate-x-1/2 bottom-0 flex items-center justify-center transition-transform duration-300 ${
              activeStop === 'raghu-haldi' ? 'scale-115' : 'scale-100 opacity-92'
            }`}
          >
            {burstCounts.raghuHaldi > 0 && activeStop === 'raghu-haldi' && (
              <StopSplashBurst triggerKey={`raghu-haldi-${burstCounts.raghuHaldi}`} />
            )}
            <YadagiriguttaHillGopuramIcon active={activeStop === 'raghu-haldi'} />
          </div>

          {/* 100%: Marriage · Gowraipally (Marriage Mandapam) */}
          <div
            className={`absolute right-0 bottom-0 flex items-center justify-center transition-transform duration-300 ${
              activeStop === 'gowraipally' ? 'scale-115' : 'scale-100'
            }`}
          >
            {burstCounts.gowrai > 0 && activeStop === 'gowraipally' && (
              <StopSplashBurst triggerKey={`gowrai-${burstCounts.gowrai}`} />
            )}
            <MarriageMandapamIcon active={activeStop === 'gowraipally'} />
          </div>
        </div>

        {/* Road track sitting cleanly beneath all 5 landmark icons */}
        <div
          className="absolute inset-x-4 bottom-[24px] h-[2px] border-b-2 border-dashed border-[#c39236]/45"
          aria-hidden="true"
        />
        <div
          className="absolute left-4 bottom-[23px] h-[3px] rounded-full bg-gradient-to-r from-[#5a0b18] via-[#c39236] to-[#5a0b18]"
          style={{width: `calc((100% - 2rem) * ${progress})`}}
          aria-hidden="true"
        />

        {/* Subtle stop dots along the road directly beneath each landmark */}
        {[0, 0.25, 0.5, 0.75, 1].map((pos) => (
          <span
            key={pos}
            className={`absolute bottom-[21.5px] h-1.5 w-1.5 -translate-x-1/2 rounded-full transition-colors duration-200 ${
              progress >= pos ? 'bg-[#5a0b18]' : 'bg-[#c39236]/60'
            }`}
            style={{left: `calc(1rem + (100% - 2rem) * ${pos})`}}
            aria-hidden="true"
          />
        ))}

        {/* Scroll-linked festive wedding bus */}
        <div
          className="pointer-events-none absolute bottom-[20px] z-[5] will-change-transform"
          style={{
            left: `calc(1rem + (100% - 2rem) * ${progress})`,
            transform: `translate3d(${-progress * 100}%, ${bobY}px, 0)`,
          }}
        >
          <FestiveBusIcon wheelRotation={wheelRotation} stopping={stopping} />
        </div>

        {/* Micro-labels aligned cleanly beneath each landmark */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[17px] leading-[1.08]">
          <span
            className={`absolute left-0 bottom-0 font-display text-[6px] sm:text-[6.8px] uppercase tracking-[0.02em] ${
              activeStop === 'hyderabad' ? 'font-semibold text-[#5a0b18]' : 'text-[#8a6020]'
            }`}
          >
            Hyd
          </span>
          <span
            className={`absolute left-[26%] -translate-x-1/2 bottom-0 text-center font-display text-[5.6px] sm:text-[6.4px] uppercase tracking-[0.01em] ${
              activeStop === 'raghu-engagement' ? 'font-semibold text-[#5a0b18]' : 'text-[#8a6020]'
            }`}
          >
            Raghunatha-
            <br />
            puram
          </span>
          <span
            className={`absolute left-[50%] -translate-x-1/2 bottom-0 text-center font-display text-[5.6px] sm:text-[6.4px] uppercase tracking-[0.01em] ${
              activeStop === 'osman-nagar' ? 'font-semibold text-[#5a0b18]' : 'text-[#8a6020]'
            }`}
          >
            Osman
            <br />
            Nagar
          </span>
          <span
            className={`absolute left-[74%] -translate-x-1/2 bottom-0 text-center font-display text-[5.6px] sm:text-[6.4px] uppercase tracking-[0.01em] ${
              activeStop === 'raghu-haldi' ? 'font-semibold text-[#5a0b18]' : 'text-[#8a6020]'
            }`}
          >
            Raghunatha-
            <br />
            puram
          </span>
          <span
            className={`absolute right-0 bottom-0 text-right font-display text-[5.8px] sm:text-[6.6px] uppercase tracking-[0.01em] ${
              activeStop === 'gowraipally' ? 'font-semibold text-[#5a0b18]' : 'text-[#8a6020]'
            }`}
          >
            Gowrai-
            <br />
            pally
          </span>
        </div>
      </div>
    </div>
  );
}
