import {useState} from 'react';
import type {WeddingConfig} from '../types/wedding';
import {HangingLantern, ScallopedArchTop} from './OrnamentalSvg';

interface CoupleArchSectionProps {
  config: WeddingConfig;
  onSelectPhoto: (url: string, caption: string) => void;
}

export function CoupleArchSection({config, onSelectPhoto}: CoupleArchSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="couple"
      aria-labelledby="meetTitle"
      className="maroon-silk relative overflow-hidden px-5 pt-16 pb-16 text-center"
    >
      {/* Hanging brass temple lanterns */}
      <HangingLantern className="lantern-sway pointer-events-none absolute left-2 -top-2 w-12 sm:w-14 opacity-90" />
      <HangingLantern className="lantern-sway-delayed pointer-events-none absolute right-2 -top-2 w-12 sm:w-14 opacity-90" />

      <h2
        id="meetTitle"
        className="relative z-10 font-script text-[44px] sm:text-[48px] leading-[1.08] text-[#f0c865]"
      >
        Meet the Bride &amp; Groom
      </h2>

      {/* Scalloped royal cream arch */}
      <div className="relative z-10 mx-auto mt-8 max-w-[360px]">
        <ScallopedArchTop fill="#fff4de" stroke="#f0c865" />
        <div className="-mt-1 bg-[#fff4de] px-6 pb-8 pt-2 border-x-[2px] border-b-[2px] border-[#f0c865] rounded-b-2xl shadow-[0_24px_60px_rgba(0,0,0,0.4)]">
          <button
            type="button"
            onClick={() =>
              onSelectPhoto(
                config.couplePortraitUrl,
                `${config.brideName} & ${config.groomName}`,
              )
            }
            className="group block w-full overflow-hidden rounded-xl border border-[#c39236]/55 bg-[#4b1a0c] p-1.5 shadow-inner cursor-pointer"
            aria-label="Open couple portrait full screen"
          >
            <div className="aspect-[3/4] w-full overflow-hidden rounded-lg">
              {!imgFailed ? (
                <img
                  src={config.couplePortraitUrl}
                  alt={`${config.brideName} and ${config.groomName}`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="h-full w-full flex items-center justify-center bg-gradient-to-br from-[#7a1527] to-[#3d0710] text-[#f0c865] font-script text-4xl">
                  {config.brideName.charAt(0)} &amp; {config.groomName.charAt(0)}
                </div>
              )}
            </div>
          </button>

          <div className="mt-6 flex flex-col items-center justify-center gap-1 text-center">
            <span className="font-display text-[15px] tracking-[0.11em] uppercase text-[#4a2316]">
              {config.brideName}
            </span>
            <span className="font-script text-[24px] leading-none text-[#c39236]" aria-hidden="true">
              &amp;
            </span>
            <span className="font-display text-[15px] tracking-[0.11em] uppercase text-[#4a2316]">
              {config.groomName}
            </span>
          </div>

          <div className="gold-rule my-4" aria-hidden="true" />

          <p className="text-[16px] italic text-[#7a4a32] leading-relaxed">
            {config.blessingLine}
          </p>
        </div>
      </div>
    </section>
  );
}
