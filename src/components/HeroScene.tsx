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
      if (Math.abs(diff) < 0.0006) {
        current = target;
      } else {
        current += diff * 0.14;
        rafId = window.requestAnimationFrame(tick);
      }
      setProgress(current);

      // Reset auto-scroll arm if user scrolls back up to revisit the temple
      if (current < 0.5) {
        autoScrolledRef.current = false;
        if (autoTimerRef.current !== null) {
          window.clearTimeout(autoTimerRef.current);
          autoTimerRef.current = null;
        }
      }

      // Gently glide straight into #invite after a brief darshanam pause
      if (current >= 0.9 && !autoScrolledRef.current && autoTimerRef.current === null) {
        autoTimerRef.current = window.setTimeout(() => {
          autoTimerRef.current = null;
          const inviteEl = document.getElementById('invite');
          const heroEl = sectionRef.current;
          if (!inviteEl || !heroEl) return;
          const rect = heroEl.getBoundingClientRect();
          const maxScroll = Math.max(1, heroEl.offsetHeight - window.innerHeight);
          const stillNearEnd = -rect.top / maxScroll >= 0.85;
          if (stillNearEnd && rect.bottom > window.innerHeight * 0.25) {
            autoScrolledRef.current = true;
            inviteEl.scrollIntoView({behavior: 'smooth', block: 'start'});
          }
        }, 1050);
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

  // Exact reference-style 2-phase choreography:
  // Phase 1 (0 -> 0.56): Yadagirigutta gopuram rises majestically from low horizon (44% -> 0%);
  //                      banana trees rise up beside it; couple names drift gracefully upward.
  // Phase 2 (0.56 -> 1.0): Gopuram scales huge (1 -> 5.8) straight through its glowing golden doorway;
  //                        banana trees part wide left/right; subtle golden bloom transitions cleanly into #invite.
  const rise = easeOut(segment(progress, 0, 0.56));
  const treesRise = easeOut(segment(progress, 0.06, 0.48));
  const zoom = easeIn(segment(progress, 0.54, 1.0));
  const cloudPart = segment(progress, 0, 0.9);
  const mist = segment(progress, 0.6, 0.94);
  const namesFade = segment(progress, 0.42, 0.64);
  const hintFade = segment(progress, 0, 0.12);
  const darshanamReveal = easeOut(segment(progress, 0.64, 0.88));
  const gopuramFade = easeIn(segment(progress, 0.72, 0.92));

  const gopuramY = (1 - rise) * 42 - zoom * 16;
  const gopuramScale = 0.96 + rise * 0.08 + zoom * 5.2;

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-labelledby="coupleNames"
      className="relative w-full h-[250svh] bg-[#1a5da3]"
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

        {/* Layer 4: Yadagirigutta Black Granite & Gold Vimana Gopuram — crisp architectural cutout rising & zooming open! */}
        <div
          className="pointer-events-none absolute left-1/2 bottom-0 z-[5] w-[96%] aspect-[3/4] max-h-[76svh] will-change-transform"
          style={{
            transformOrigin: '50% 78%',
            transform: `translate3d(-50%, ${gopuramY}%, 0) scale(${gopuramScale})`,
            opacity: Math.max(0, 1 - gopuramFade),
            filter: 'drop-shadow(0 -8px 26px rgba(255, 232, 178, 0.35))',
          }}
        >
          {!archError ? (
            <img
              src={config.gopuramImageUrl}
              alt="Yadagirigutta Sri Lakshmi Narasimha Swamy temple gopuram and golden entrance arch"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              onError={() => setArchError(true)}
              className="h-full w-full object-contain object-bottom"
            />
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

        {/* Layer 8: Crisp full-resolution Sri Lakshmi Narasimha Swamy Darshanam inside the Yadagirigutta sanctum */}
        <div
          className="pointer-events-none absolute inset-0 z-[15] flex flex-col items-center justify-center bg-[#180f0a] will-change-transform"
          style={{
            opacity: darshanamReveal,
          }}
          aria-hidden={darshanamReveal < 0.2}
        >
          <div
            className="relative h-full w-full overflow-hidden will-change-transform"
            style={{
              transform: `scale(${0.92 + darshanamReveal * 0.08})`,
            }}
          >
            <img
              src={GENERATED_ASSETS.lakshmiNarasimha}
              alt="Sri Lakshmi Narasimha Swamy inside the Yadagirigutta sanctum"
              loading="eager"
              decoding="sync"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
            <div
              className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#180b06]/90 via-[#180b06]/40 to-transparent"
              aria-hidden="true"
            />
            <p className="absolute inset-x-0 bottom-8 text-center font-display text-[12px] tracking-[0.2em] uppercase text-[#f0c865] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              Sri Lakshmi Narasimha Swamy
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
