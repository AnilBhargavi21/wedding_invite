import {useEffect, useRef, useState} from 'react';
import {ChevronDown} from 'lucide-react';
import {GENERATED_ASSETS, type WeddingConfig} from '../types/wedding';

interface HeroSceneProps {
  config: WeddingConfig;
  revealed?: boolean;
}

function clamp(value: number, min = 0, max = 1): number {
  return Math.max(min, Math.min(max, value));
}

function segment(value: number, start: number, end: number): number {
  return clamp((value - start) / (end - start));
}

function easeIn(value: number): number {
  return value * value;
}

function easeOut(value: number): number {
  return 1 - Math.pow(1 - value, 3);
}

function smoothstep(value: number): number {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
}

export function HeroScene({config, revealed = true}: HeroSceneProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const autoScrolledRef = useRef(false);
  const autoTimerRef = useRef<number | null>(null);
  const [progress, setProgress] = useState(0);
  const [skyError, setSkyError] = useState(false);
  const [archError, setArchError] = useState(false);
  const [cloudError, setCloudError] = useState(false);
  const [leafError, setLeafError] = useState(false);

  const skyUrl = config.skyImageUrl || GENERATED_ASSETS.celestialSky;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    let current = 0;
    let target = 0;
    let rafId = 0;

    const computeTarget = () => {
      const el = sectionRef.current;
      if (!el) return 0;
      const rect = el.getBoundingClientRect();
      const maxScroll = Math.max(1, el.offsetHeight - window.innerHeight);
      return clamp(-rect.top / maxScroll);
    };

    const tick = () => {
      rafId = 0;
      target = computeTarget();
      const diff = target - current;
      if (Math.abs(diff) < 0.0005) {
        current = target;
      } else {
        current += diff * 0.1;
        rafId = window.requestAnimationFrame(tick);
      }
      setProgress(current);

      // Reset auto-scroll arm if user scrolls back up to revisit the temple
      if (current < 0.52) {
        autoScrolledRef.current = false;
        if (autoTimerRef.current !== null) {
          window.clearTimeout(autoTimerRef.current);
          autoTimerRef.current = null;
        }
      }

      // Gently glide straight into #invite after a calm darshanam pause
      if (current >= 0.93 && !autoScrolledRef.current && autoTimerRef.current === null) {
        autoTimerRef.current = window.setTimeout(() => {
          autoTimerRef.current = null;
          const inviteEl = document.getElementById('invite');
          const heroEl = sectionRef.current;
          if (!inviteEl || !heroEl) return;
          const rect = heroEl.getBoundingClientRect();
          const maxScroll = Math.max(1, heroEl.offsetHeight - window.innerHeight);
          const stillNearEnd = -rect.top / maxScroll >= 0.88;
          if (stillNearEnd && rect.bottom > window.innerHeight * 0.25) {
            autoScrolledRef.current = true;
            inviteEl.scrollIntoView({behavior: 'smooth', block: 'start'});
          }
        }, 1250);
      }
    };

    const onScroll = () => {
      target = computeTarget();
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    current = computeTarget();
    target = current;
    setProgress(current);

    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', onScroll, {passive: true});
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
      if (autoTimerRef.current !== null) {
        window.clearTimeout(autoTimerRef.current);
        autoTimerRef.current = null;
      }
    };
  }, []);

  // 2-phase choreography:
  // Phase 1 (0 -> 0.48): Yadagirigutta gopuram rises majestically from low horizon;
  //                      banana trees rise beside it; couple names drift upward.
  // Phase 2 (0.46 -> 1.0): Gopuram zooms smoothly directly into the INNER golden doorway arch
  //                        where Yadadri Sri Lakshmi Narasimha Swamy sharpens seamlessly via GPU opacity.
  const rise = easeOut(segment(progress, 0, 0.48));
  const treesRise = easeOut(segment(progress, 0.05, 0.44));
  const zoom = smoothstep(segment(progress, 0.42, 0.98));
  const cloudPart = segment(progress, 0, 0.88);
  const mist = segment(progress, 0.56, 0.92);
  const namesFade = segment(progress, 0.36, 0.58);
  const hintFade = segment(progress, 0, 0.12);
  const flashOpacity = easeIn(segment(progress, 0.93, 1.0)) * 0.18;

  // Silky GPU-only crossfade inside the inner golden arch (never animates CSS filter):
  // Distant view stays softly veiled/blurred inside the golden light; zooming reveals crisp darshanam well before auto-scroll.
  const idolClarity = smoothstep(segment(progress, 0.4, 0.82));
  const goldenVeilOpacity = (1 - idolClarity) * 0.62;

  const gopuramY = (1 - rise) * 40;
  const gopuramRiseToCenter = -zoom * 36;
  const gopuramScale = 0.96 + rise * 0.08 + zoom * 5.1;

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-labelledby="coupleNames"
      className="relative w-full h-[280svh] bg-[#1a5da3]"
    >
      {/* Sticky full-viewport stage */}
      <div className="sticky top-0 h-[100svh] min-h-[600px] w-full overflow-hidden">
        {/* Layer 1: Moving celestial sunrise sky */}
        <div
          className="absolute inset-0 will-change-transform"
          style={{
            transform: `translate3d(0, ${-progress * 4}%, 0) scale(${1.05 + progress * 0.08})`,
          }}
        >
          {!skyError ? (
            <img
              src={skyUrl}
              alt=""
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              onError={() => setSkyError(true)}
              className="sky-drift h-full w-full object-cover object-bottom"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-b from-[#16549a] via-[#5ba0dc] to-[#ffe6ba]" />
          )}
          <div
            className="absolute inset-x-0 top-0 h-[48%] bg-gradient-to-b from-[#0b3164]/50 via-[#0b3164]/18 to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Layer 2: Soft natural wispy clouds parting left & right */}
        {!cloudError && (
          <>
            <div
              className="pointer-events-none absolute -left-[22%] top-[3%] z-[2] w-[92%] mix-blend-screen will-change-transform"
              style={{
                transform: `translate3d(${-cloudPart * 48}%, 0, 0) scale(${1 + mist * 0.35})`,
                opacity: Math.max(0, 0.7 - mist),
                WebkitMaskImage:
                  'radial-gradient(ellipse 46% 42% at 50% 50%, #000 32%, rgba(0,0,0,0.4) 68%, transparent 100%)',
                maskImage:
                  'radial-gradient(ellipse 46% 42% at 50% 50%, #000 32%, rgba(0,0,0,0.4) 68%, transparent 100%)',
              }}
            >
              <img
                src={GENERATED_ASSETS.naturalClouds}
                alt=""
                loading="eager"
                referrerPolicy="no-referrer"
                onError={() => setCloudError(true)}
                className="cloud-float-left w-full h-auto object-cover"
              />
            </div>

            <div
              className="pointer-events-none absolute -right-[24%] top-[24%] z-[2] w-[92%] mix-blend-screen will-change-transform"
              style={{
                transform: `translate3d(${cloudPart * 52}%, 0, 0) scale(${1 + mist * 0.35})`,
                opacity: Math.max(0, 0.65 - mist),
                WebkitMaskImage:
                  'radial-gradient(ellipse 46% 42% at 50% 50%, #000 32%, rgba(0,0,0,0.4) 68%, transparent 100%)',
                maskImage:
                  'radial-gradient(ellipse 46% 42% at 50% 50%, #000 32%, rgba(0,0,0,0.4) 68%, transparent 100%)',
              }}
            >
              <img
                src={GENERATED_ASSETS.naturalClouds}
                alt=""
                loading="eager"
                referrerPolicy="no-referrer"
                onError={() => setCloudError(true)}
                className="cloud-float-right w-full h-auto object-cover -scale-x-100"
              />
            </div>
          </>
        )}

        {/* Layer 3: Couple names lockup with refined white hairline rules flanking "weds" */}
        <div
          className="absolute inset-x-0 top-[9%] z-10 px-5 text-center will-change-transform"
          style={{
            transform: `translate3d(0, ${-rise * 42}%, 0)`,
            opacity: Math.max(0, 1 - namesFade),
          }}
        >
          <div
            className={`transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              revealed ? 'scale-100 opacity-100' : 'scale-95 opacity-90'
            }`}
          >
            <p className="font-body text-[14px] tracking-[0.06em] text-[#fff6df]/95 drop-shadow-[0_1px_8px_rgba(10,40,100,0.65)]">
              {config.tagline}
            </p>

            <h1
              id="coupleNames"
              className="mt-2 font-display text-[clamp(1.65rem,6.4vw,2.15rem)] leading-[1.08] tracking-[0.06em] uppercase text-white drop-shadow-[0_2px_14px_rgba(10,40,100,0.55)] [text-wrap:balance]"
            >
              <span className="block">{config.groomName}</span>
              <span className="my-1.5 flex items-center justify-center gap-3 font-script text-[30px] leading-none tracking-normal normal-case text-[#ffe399]">
                <span className="h-px w-10 bg-white/75" aria-hidden="true" />
                weds
                <span className="h-px w-10 bg-white/75" aria-hidden="true" />
              </span>
              <span className="block">{config.brideName}</span>
            </h1>

            <p className="mt-3 font-display text-[12px] tracking-[0.16em] uppercase text-[#fff4de] drop-shadow-[0_1px_10px_rgba(10,40,100,0.6)]">
              {config.heroDateFull}
            </p>
          </div>
        </div>

        {/* Soft golden temple aura behind the gopuram (keeps zoom buttery 60fps with zero filter repaint) */}
        <div
          className="pointer-events-none absolute left-1/2 bottom-[8%] z-[4] w-[88%] max-w-[540px] aspect-square -translate-x-1/2 rounded-full"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(255, 232, 178, 0.38) 0%, rgba(255, 214, 132, 0.14) 48%, transparent 74%)',
            opacity: Math.max(0, 1 - zoom),
          }}
          aria-hidden="true"
        />

        {/* Layer 4: Yadagirigutta Black Granite & Gold Vimana Gopuram — Yadadri idol seated inside the inner golden doorway arch */}
        <div
          className="pointer-events-none absolute left-1/2 bottom-0 z-[5] w-[96%] aspect-[896/1200] max-h-[76svh] will-change-transform"
          style={{
            transformOrigin: '51.04% 81.0%',
            transform: `translate3d(-50%, calc(${gopuramY}% + ${gopuramRiseToCenter}svh), 0) scale(${gopuramScale})`,
          }}
        >
          {!archError ? (
            <div className="relative h-full w-full">
              <img
                src={config.gopuramImageUrl}
                alt="Yadagirigutta Sri Lakshmi Narasimha Swamy temple gopuram and golden entrance arch"
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                referrerPolicy="no-referrer"
                onError={() => setArchError(true)}
                className="h-full w-full object-fill"
              />
              {/* Exact inner golden doorway opening (above the steps, framed by the carved pillars & upper Makara Toranam relief arch) */}
              <div
                className="pointer-events-none absolute overflow-hidden"
                style={{
                  left: '47.47%',
                  top: '76.44%',
                  width: '7.14%',
                  height: '9.11%',
                }}
              >
                {/* Static soft-blurred base layer (GPU-friendly, never re-blurred per frame) */}
                <img
                  src={GENERATED_ASSETS.lakshmiNarasimha}
                  alt=""
                  aria-hidden="true"
                  loading="eager"
                  decoding="sync"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{
                    filter: 'blur(2.5px) brightness(1.06)',
                    opacity: 1 - idolClarity,
                  }}
                />
                {/* Crisp Yadadri Sri Lakshmi Narasimha Swamy layer fading in smoothly via pure GPU opacity */}
                <img
                  src={GENERATED_ASSETS.lakshmiNarasimha}
                  alt="Sri Lakshmi Narasimha Swamy idol inside the Yadagirigutta inner sanctum arch"
                  loading="eager"
                  decoding="sync"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover will-change-[opacity]"
                  style={{
                    opacity: idolClarity,
                  }}
                />
                {/* Warm distant golden lamp veil that gently parts as you enter the sanctum */}
                <div
                  className="pointer-events-none absolute inset-0 will-change-[opacity]"
                  style={{
                    opacity: goldenVeilOpacity,
                    background:
                      'radial-gradient(circle at 50% 45%, rgba(255,226,140,0.82) 0%, rgba(228,166,46,0.58) 65%, rgba(164,104,18,0.45) 100%)',
                  }}
                  aria-hidden="true"
                />
                {/* Subtle recessed sanctum depth shadow under the inner lintel and side pillars */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    boxShadow:
                      'inset 0 6px 10px rgba(42,16,0,0.5), inset 4px 0 6px rgba(48,20,0,0.34), inset -4px 0 6px rgba(48,20,0,0.34)',
                  }}
                  aria-hidden="true"
                />
              </div>
            </div>
          ) : (
            <div className="h-full w-full bg-gradient-to-t from-[#2a2826] via-[#4a443b] to-[#d8ad4c]" />
          )}
        </div>

        {/* Layer 5: Lower horizon sunrise mist softening the temple base */}
        {!cloudError && (
          <div
            className="pointer-events-none absolute inset-x-[-18%] bottom-[-6%] z-[6] w-[136%] mix-blend-screen will-change-transform"
            style={{
              opacity: Math.max(0, 0.55 - mist),
              transform: `translate3d(0, ${cloudPart * 12}px, 0) scale(${1 + mist * 0.25})`,
              WebkitMaskImage:
                'linear-gradient(to top, rgba(0,0,0,0.85) 20%, rgba(0,0,0,0.3) 65%, transparent 100%)',
              maskImage:
                'linear-gradient(to top, rgba(0,0,0,0.85) 20%, rgba(0,0,0,0.3) 65%, transparent 100%)',
            }}
          >
            <img
              src={GENERATED_ASSETS.naturalClouds}
              alt=""
              loading="eager"
              referrerPolicy="no-referrer"
              className="w-full h-auto object-cover"
            />
          </div>
        )}

        {/* Layer 6: Lush Banana Leaves & Marigold Garlands rising beside the temple, parting wide left/right */}
        {!leafError && (
          <>
            <div
              className="pointer-events-none absolute -left-[13%] -bottom-[3%] z-[8] w-[62%] max-w-[290px] mix-blend-multiply will-change-transform"
              style={{
                transformOrigin: 'left bottom',
                transform: `translate3d(${-zoom * 82}%, ${(1 - treesRise) * 65}%, 0) scale(${1 + zoom * 0.85})`,
                opacity: Math.max(0, 0.96 - zoom * 0.9),
              }}
            >
              <img
                src={GENERATED_ASSETS.bananaLeaves}
                alt=""
                loading="eager"
                referrerPolicy="no-referrer"
                onError={() => setLeafError(true)}
                className="w-full h-auto block"
              />
            </div>

            <div
              className="pointer-events-none absolute -right-[13%] -bottom-[3%] z-[8] w-[62%] max-w-[290px] mix-blend-multiply will-change-transform"
              style={{
                transformOrigin: 'right bottom',
                transform: `translate3d(${zoom * 82}%, ${(1 - treesRise) * 65}%, 0) scale(${1 + zoom * 0.85})`,
                opacity: Math.max(0, 0.96 - zoom * 0.9),
              }}
            >
              <img
                src={GENERATED_ASSETS.bananaLeaves}
                alt=""
                loading="eager"
                referrerPolicy="no-referrer"
                onError={() => setLeafError(true)}
                className="w-full h-auto block -scale-x-100"
              />
            </div>
          </>
        )}

        {/* Layer 7: Scroll hint fading gently as soon as scrolling begins */}
        <div
          className="absolute inset-x-0 bottom-5 z-20 flex justify-center transition-opacity duration-200"
          style={{
            opacity: Math.max(0, 1 - hintFade),
            pointerEvents: hintFade > 0.8 ? 'none' : 'auto',
          }}
        >
          <a
            href="#invite"
            className="inline-flex flex-col items-center gap-0.5 rounded-full bg-[#24060b]/70 px-4 py-1.5 text-[#fff4de] border border-[#f0c865]/45 shadow-lg backdrop-blur-[2px]"
          >
            <span className="font-display text-[10px] tracking-[0.2em] uppercase text-[#f0c865] whitespace-nowrap">
              Scroll to begin
            </span>
            <ChevronDown className="h-3.5 w-3.5 text-[#f0c865]" aria-hidden="true" />
          </a>
        </div>

        {/* Layer 8: Delicate warm doorway glow as the temple seamlessly hands off to #invite */}
        <div
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            opacity: flashOpacity,
            background: 'radial-gradient(circle at 50% 55%, #fffaf0, #f7e6c6)',
          }}
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
