import {useEffect, useRef, useState} from 'react';
import {GENERATED_ASSETS, type WeddingConfig} from '../types/wedding';
import {LotusDivider, ScallopedArchTop} from './OrnamentalSvg';

interface InviteArchSceneProps {
  config: WeddingConfig;
}

function clamp(value: number, min = 0, max = 1): number {
  return Math.max(min, Math.min(max, value));
}

function segment(value: number, start: number, end: number): number {
  return clamp((value - start) / (end - start));
}

function easeOut(value: number): number {
  return 1 - Math.pow(1 - value, 3);
}

export function InviteArchScene({config}: InviteArchSceneProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [toranFailed, setToranFailed] = useState(false);
  const [pillarFailed, setPillarFailed] = useState(false);
  const [ganapathiFailed, setGanapathiFailed] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setProgress(1);
      return;
    }

    let current = 0;
    let target = 0;
    let rafId = 0;

    // Reveal gracefully as the arch scrolls into view — zero blank sticky dead zone!
    const computeTarget = () => {
      const el = sectionRef.current;
      if (!el) return 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      return clamp((vh * 0.92 - rect.top) / (vh * 0.78));
    };

    const tick = () => {
      rafId = 0;
      target = computeTarget();
      const diff = target - current;
      if (Math.abs(diff) < 0.001) {
        current = target;
      } else {
        current += diff * 0.2;
        rafId = window.requestAnimationFrame(tick);
      }
      setProgress(current);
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
    };
  }, []);

  const lineStyle = (start: number, end: number) => {
    const p = easeOut(segment(progress, start, end));
    return {
      opacity: p,
      transform: `translate3d(0, ${(1 - p) * 20}px, 0)`,
    };
  };

  return (
    <section
      ref={sectionRef}
      id="invite"
      aria-label="Formal wedding invitation"
      className="relative w-full min-h-[100svh] overflow-hidden flex flex-col justify-end"
      style={{
        background: 'radial-gradient(circle at 50% 28%, #fff6e3 0%, #fbefd6 56%, #f1dfbd 100%)',
      }}
    >
      {/* Left carved sandstone temple pillar (cropped tightly onto column shaft) */}
      {!pillarFailed ? (
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-[4] w-[17%] overflow-hidden shadow-[4px_0_14px_rgba(90,40,10,0.28)]"
          aria-hidden="true"
        >
          <img
            src={GENERATED_ASSETS.templePillar}
            alt=""
            loading="eager"
            referrerPolicy="no-referrer"
            onError={() => setPillarFailed(true)}
            className="h-full w-full object-cover object-center scale-[2.25]"
          />
        </div>
      ) : (
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-[4] w-[14%] bg-gradient-to-r from-[#c9a366] via-[#e2c693] to-[#f1dfbd] border-r border-[#b88b43]/40"
          aria-hidden="true"
        />
      )}

      {/* Right carved sandstone temple pillar */}
      {!pillarFailed ? (
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-[4] w-[17%] overflow-hidden shadow-[-4px_0_14px_rgba(90,40,10,0.28)]"
          aria-hidden="true"
        >
          <img
            src={GENERATED_ASSETS.templePillar}
            alt=""
            loading="eager"
            referrerPolicy="no-referrer"
            onError={() => setPillarFailed(true)}
            style={{transform: 'scale(-2.25, 2.25)'}}
            className="h-full w-full object-cover object-center"
          />
        </div>
      ) : (
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-[4] w-[14%] bg-gradient-to-l from-[#c9a366] via-[#e2c693] to-[#f1dfbd] border-l border-[#b88b43]/40"
          aria-hidden="true"
        />
      )}

      {/* Photorealistic lush mango-leaf, marigold & jasmine toran draped across the top */}
      {!toranFailed && (
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-20 mix-blend-multiply"
          style={{
            WebkitMaskImage: 'linear-gradient(to bottom, #000 60%, rgba(0,0,0,0.82) 78%, transparent 100%)',
            maskImage: 'linear-gradient(to bottom, #000 60%, rgba(0,0,0,0.82) 78%, transparent 100%)',
          }}
        >
          <img
            src={GENERATED_ASSETS.naturalToran}
            alt=""
            loading="eager"
            referrerPolicy="no-referrer"
            onError={() => setToranFailed(true)}
            className="w-full h-auto block object-cover"
          />
        </div>
      )}

      {/* Grounded scalloped royal gold-rimmed arch window centered between both pillars */}
      <div
        className="relative z-10 mx-auto w-[72%] max-w-[330px] pt-[124px] sm:pt-[138px]"
        style={{
          filter: 'drop-shadow(0 10px 24px rgba(120, 70, 20, 0.2))',
        }}
      >
        <ScallopedArchTop fill="#fff7e6" stroke="#c39236" />
        <div className="-mt-1 bg-[#fff7e6] border-x-[2px] border-[#c39236] px-4 pt-1 pb-16 min-h-[420px] flex flex-col items-center justify-center text-center">
          {/* 1. Sacred Lord Ganapathi emblem */}
          <div style={lineStyle(0.0, 0.22)} className="will-change-transform mb-2">
            {!ganapathiFailed ? (
              <img
                src={GENERATED_ASSETS.ganapathiEmblem}
                alt="Lord Ganapathi"
                loading="eager"
                referrerPolicy="no-referrer"
                onError={() => setGanapathiFailed(true)}
                className="mx-auto h-24 w-24 object-contain mix-blend-multiply"
              />
            ) : (
              <p className="font-display text-[13px] tracking-[0.18em] uppercase text-[#a87522]">
                Sri Ganeshaya Namaha
              </p>
            )}
          </div>

          {/* 2. Opening family blessing */}
          <p
            style={lineStyle(0.12, 0.34)}
            className="will-change-transform font-body text-[15.5px] leading-snug text-[#7a4a32]"
          >
            {config.blessingLine}
          </p>

          {/* 3. Invitation line */}
          <p
            style={lineStyle(0.22, 0.44)}
            className="will-change-transform mt-1 font-body text-[15.5px] leading-snug text-[#4a2316]"
          >
            we warmly invite you to celebrate the wedding of
          </p>

          {/* 4. Couple Names in engraved antique gold & vermilion-maroon script */}
          <div
            style={lineStyle(0.32, 0.58)}
            className="will-change-transform mt-4 font-display text-[clamp(17px,4.8vw,21px)] leading-[1.18] tracking-[0.06em] uppercase text-[#b8822c] [text-wrap:balance]"
          >
            <span className="block">{config.groomName}</span>
            <span className="font-script block my-1 text-[30px] leading-none tracking-normal normal-case text-[#c43a24]">
              &amp;
            </span>
            <span className="block">{config.brideName}</span>
          </div>

          {/* 5. Gold beaded divider */}
          <div style={lineStyle(0.46, 0.68)} className="will-change-transform w-full my-4">
            <LotusDivider color="#c39236" />
          </div>

          {/* 6. Wedding Date */}
          <p
            style={lineStyle(0.54, 0.78)}
            className="will-change-transform font-display text-[12.5px] tracking-[0.13em] uppercase text-[#5a0b18]"
          >
            {config.heroDateFull}
          </p>
        </div>
      </div>

      {/* Soft seamless cream transition into Our Celebrations */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-12 bg-gradient-to-t from-[#fff4de] to-transparent"
        aria-hidden="true"
      />
    </section>
  );
}
