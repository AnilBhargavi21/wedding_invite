import {useEffect, useRef, useState} from 'react';
import {GENERATED_ASSETS, type WeddingConfig} from '../types/wedding';
import {LotusDivider, ScallopedArchTop} from './OrnamentalSvg';

interface InviteArchSceneProps {
  config: WeddingConfig;
}

export function InviteArchScene({config}: InviteArchSceneProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [entered, setEntered] = useState(false);
  const [toranFailed, setToranFailed] = useState(false);
  const [pillarFailed, setPillarFailed] = useState(false);
  const [ganapathiFailed, setGanapathiFailed] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setEntered(true);
      return;
    }

    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setEntered(true);
          observer.disconnect();
        }
      },
      {threshold: 0.2},
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Automatically stagger every line into view once the blessings screen arrives
  const revealClass = (delayMs: number) => ({
    className: `transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
      entered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
    }`,
    style: {transitionDelay: entered ? `${delayMs}ms` : '0ms'},
  });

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
            WebkitMaskImage:
              'linear-gradient(to bottom, #000 60%, rgba(0,0,0,0.82) 78%, transparent 100%)',
            maskImage:
              'linear-gradient(to bottom, #000 60%, rgba(0,0,0,0.82) 78%, transparent 100%)',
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
        className="relative z-10 mx-auto w-[72%] max-w-[330px] pt-[128px] sm:pt-[142px] flex-1 flex flex-col"
        style={{
          filter: 'drop-shadow(0 10px 24px rgba(120, 70, 20, 0.2))',
        }}
      >
        <ScallopedArchTop fill="#fff7e6" stroke="#c39236" />
        <div className="-mt-1 flex-1 bg-[#fff7e6] border-x-[2px] border-[#c39236] px-4 pt-0 pb-20 min-h-[500px] flex flex-col items-center justify-start text-center">
          {/* 1. Sacred simple Lord Ganesh icon (pure transparent WebP, blends seamlessly) */}
          <div {...revealClass(0)} className={`${revealClass(0).className} -mt-3 mb-2.5`}>
            {!ganapathiFailed ? (
              <img
                src={GENERATED_ASSETS.ganapathiEmblem}
                alt="Lord Ganesh"
                loading="eager"
                referrerPolicy="no-referrer"
                onError={() => setGanapathiFailed(true)}
                className="mx-auto h-20 w-20 object-contain"
              />
            ) : (
              <p className="font-display text-[13px] tracking-[0.18em] uppercase text-[#a87522]">
                Sri Ganeshaya Namaha
              </p>
            )}
          </div>

          {/* 2. Opening family blessing */}
          <p
            style={revealClass(200).style}
            className={`${revealClass(200).className} font-body text-[15px] leading-snug text-[#7a4a32] [text-wrap:balance]`}
          >
            {config.blessingLine}
          </p>

          {/* 3. Invitation line */}
          <p
            style={revealClass(380).style}
            className={`${revealClass(380).className} mt-1.5 font-body text-[15px] leading-snug text-[#4a2316] [text-wrap:balance]`}
          >
            we warmly invite you to celebrate the wedding of
          </p>

          {/* 4. Couple Names in engraved antique gold & vermilion-maroon script */}
          <div
            style={revealClass(580).style}
            className={`${revealClass(580).className} mt-4 font-display text-[clamp(17px,4.8vw,21px)] leading-[1.18] tracking-[0.06em] uppercase text-[#b8822c] [text-wrap:balance]`}
          >
            <span className="block">{config.groomName}</span>
            <span className="font-script block my-1 text-[30px] leading-none tracking-normal normal-case text-[#c43a24]">
              &amp;
            </span>
            <span className="block">{config.brideName}</span>
          </div>

          {/* 5. Gold beaded divider */}
          <div
            style={revealClass(840).style}
            className={`${revealClass(840).className} w-full my-4`}
          >
            <LotusDivider color="#c39236" />
          </div>

          {/* 6. Wedding Date */}
          <p
            style={revealClass(1000).style}
            className={`${revealClass(1000).className} font-display text-[12.5px] tracking-[0.13em] uppercase text-[#5a0b18]`}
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
