import {useEffect, useState} from 'react';
import type {WeddingConfig} from '../types/wedding';

interface TempleDoorGateProps {
  config: WeddingConfig;
  isOpen: boolean;
  onOpen: () => void;
}

export function TempleDoorGate({config, isOpen, onOpen}: TempleDoorGateProps) {
  const [hidden, setHidden] = useState(isOpen);
  const [doorImgError, setDoorImgError] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setHidden(false);
      return;
    }
    const timer = window.setTimeout(() => setHidden(true), 2380);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  if (hidden) {
    return null;
  }

  return (
    <section
      role="dialog"
      aria-modal="true"
      aria-label="Wedding invitation cover"
      className={`fixed inset-0 z-50 flex justify-center door-gate-fade ${
        isOpen ? 'doors-open opacity-0 pointer-events-none' : 'bg-[#220409]/55 opacity-100'
      }`}
    >
      <div className="relative w-full max-w-[460px] h-full overflow-hidden door-perspective bg-transparent shadow-[0_0_90px_rgba(0,0,0,0.55)]">
        {/* Subtle brass center frame rim */}
        <div
          className={`absolute inset-x-0 top-0 h-2 bg-gradient-to-b from-[#d8ad4c]/60 to-transparent z-30 pointer-events-none transition-opacity duration-150 ${
            isOpen ? 'opacity-0' : 'opacity-100'
          }`}
          aria-hidden="true"
        />

        {/* Left carved teakwood door (flipped so brass lion knocker meets center) */}
        <div
          className="door-panel door-panel-left absolute inset-y-0 left-0 w-1/2 overflow-hidden border-r border-[#1a0803]/80 bg-[#4b1a0c]"
          aria-hidden="true"
        >
          {!doorImgError ? (
            <img
              src={config.doorImageUrl}
              alt=""
              loading="eager"
              decoding="sync"
              referrerPolicy="no-referrer"
              onError={() => setDoorImgError(true)}
              className="h-full w-full object-cover object-left -scale-x-100"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-[#5a2210] via-[#3d1208] to-[#260904]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 to-black/40" />
        </div>

        {/* Right carved teakwood door */}
        <div
          className="door-panel door-panel-right absolute inset-y-0 right-0 w-1/2 overflow-hidden border-l border-[#1a0803]/80 bg-[#4b1a0c]"
          aria-hidden="true"
        >
          {!doorImgError ? (
            <img
              src={config.doorImageUrl}
              alt=""
              loading="eager"
              decoding="sync"
              referrerPolicy="no-referrer"
              onError={() => setDoorImgError(true)}
              className="h-full w-full object-cover object-left"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-bl from-[#5a2210] via-[#3d1208] to-[#260904]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-l from-black/55 via-black/25 to-black/40" />
        </div>

        {/* Center scrim and invitation cover copy */}
        <div
          className={`relative z-20 flex h-full flex-col items-center justify-center px-7 text-center transition-opacity duration-150 ${
            isOpen ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <div className="w-full max-w-[330px] rounded-xl bg-[#24060b]/78 px-6 py-9 border border-[#f0c865]/45 backdrop-blur-[3px] shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
            <p className="font-display text-[11px] tracking-[0.24em] uppercase text-[#f0c865]">
              {config.tagline}
            </p>
            <p className="font-script mt-3 text-[44px] leading-none text-[#fff4de]">
              You&apos;re invited
            </p>
            <div className="gold-rule-light my-5" aria-hidden="true" />
            <h1 className="font-display text-[18px] leading-snug tracking-[0.09em] uppercase text-[#fff4de] [text-wrap:balance]">
              {config.groomName}
              <span className="font-script block text-[30px] leading-none tracking-normal normal-case text-[#f0c865] my-1.5">
                &amp;
              </span>
              {config.brideName}
            </h1>
            <p className="mt-4 font-display text-[13px] tracking-[0.22em] text-[#f1dfbd] tabular-nums">
              {config.coverDateShort}
            </p>

            <button
              type="button"
              onClick={onOpen}
              className="mt-8 inline-flex min-h-[46px] items-center justify-center rounded-full bg-gradient-to-b from-[#f7d982] to-[#c99635] px-8 py-3 font-display text-[12px] tracking-[0.16em] uppercase text-[#3d0710] shadow-[0_10px_28px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.65)] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97] cursor-pointer whitespace-nowrap shrink-0"
            >
              Open Invitation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
