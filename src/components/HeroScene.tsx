import {useEffect, useState} from 'react';
import {ChevronDown} from 'lucide-react';
import type {WeddingConfig} from '../types/wedding';
import {ToranGarland} from './OrnamentalSvg';

interface HeroSceneProps {
  config: WeddingConfig;
}

export function HeroScene({config}: HeroSceneProps) {
  const [scrollOffset, setScrollOffset] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    const handleScroll = () => {
      const y = window.scrollY;
      if (y <= window.innerHeight * 1.2) {
        setScrollOffset(y);
      }
    };

    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="hero"
      aria-labelledby="coupleNames"
      className="relative min-h-[100svh] max-h-[900px] w-full overflow-hidden flex flex-col justify-between bg-[#f6e8cb]"
    >
      {/* Parallax temple gopuram dawn background */}
      <div
        className="absolute inset-0 will-change-transform"
        style={{transform: `translate3d(0, ${Math.min(scrollOffset * 0.22, 120)}px, 0) scale(1.04)`}}
      >
        {!imgError ? (
          <img
            src={config.gopuramImageUrl}
            alt="Temple gopuram rising over warm dawn clouds"
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-[50%_72%]"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-b from-[#fff4de] via-[#f4dfb4] to-[#c99635]/60" />
        )}
        {/* Measured scrim to guarantee crisp dark sandalwood ink contrast in the upper sky */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#fff4de]/92 via-[#fff4de]/55 to-[#5a0b18]/18"
          aria-hidden="true"
        />
      </div>

      {/* Top toran garland */}
      <div className="relative z-20 -mt-0.5">
        <ToranGarland />
      </div>

      {/* Primary names lockup anchored in calm upper dawn sky */}
      <div
        className="relative z-10 px-6 pt-6 pb-2 text-center will-change-transform"
        style={{transform: `translate3d(0, ${Math.min(scrollOffset * 0.14, 72)}px, 0)`}}
      >
        <p className="font-display text-[11px] tracking-[0.26em] uppercase text-[#7a4a32]">
          {config.tagline}
        </p>

        <h1
          id="coupleNames"
          className="mt-4 font-display text-[clamp(1.55rem,5.8vw,2rem)] leading-[1.15] tracking-[0.08em] uppercase text-[#4a2316] [text-wrap:balance]"
        >
          <span className="block">{config.groomName}</span>
          <span className="font-script block my-1 text-[clamp(2.4rem,9vw,3.1rem)] leading-[0.88] tracking-normal normal-case text-[#7a1527]">
            weds
          </span>
          <span className="block">{config.brideName}</span>
        </h1>

        <div className="gold-rule my-5" aria-hidden="true" />

        <p className="font-body text-[20px] font-medium text-[#4a2316]">
          {config.heroDateFull}
        </p>
      </div>

      {/* Bottom gentle spacer + scroll affordance */}
      <div className="relative z-10 pb-8 pt-24 text-center flex flex-col items-center">
        <a
          href="#events"
          className="inline-flex flex-col items-center gap-1 rounded-full bg-[#fff4de]/85 px-4 py-2 text-[#4a2316] shadow-sm backdrop-blur-[2px] transition-transform duration-200 hover:translate-y-0.5"
        >
          <span className="font-display text-[10px] tracking-[0.2em] uppercase whitespace-nowrap">
            Celebrations
          </span>
          <ChevronDown className="h-4 w-4 text-[#7a1527]" aria-hidden="true" />
        </a>
      </div>

      {/* Soft paper blend into events section */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#fff4de] to-transparent"
        aria-hidden="true"
      />
    </section>
  );
}
