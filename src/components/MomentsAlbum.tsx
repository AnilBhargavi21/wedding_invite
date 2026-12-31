import {useEffect, useState} from 'react';
import {ArrowLeft, ArrowRight, Expand} from 'lucide-react';
import type {WeddingConfig} from '../types/wedding';
import {OrnateCorner} from './OrnamentalSvg';

interface MomentsAlbumProps {
  config: WeddingConfig;
  onSelectPhoto: (url: string, caption: string) => void;
}

export function MomentsAlbum({config, onSelectPhoto}: MomentsAlbumProps) {
  const [pageIndex, setPageIndex] = useState(0); // 0 = cover, 1..N = photos
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [failedMap, setFailedMap] = useState<Record<string, boolean>>({});

  const totalPages = config.photos.length + 1;

  useEffect(() => {
    if (pageIndex >= totalPages) {
      setPageIndex(0);
    }
  }, [pageIndex, totalPages]);

  const goPrev = () => {
    if (pageIndex <= 0) return;
    setDirection('prev');
    setPageIndex((i) => Math.max(0, i - 1));
  };

  const goNext = () => {
    if (pageIndex >= totalPages - 1) return;
    setDirection('next');
    setPageIndex((i) => Math.min(totalPages - 1, i + 1));
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goNext();
    }
  };

  const activePhoto = pageIndex > 0 ? config.photos[pageIndex - 1] : null;

  return (
    <section
      id="photos"
      aria-labelledby="photosTitle"
      className="paper-surface px-5 py-16 text-center"
    >
      <h2
        id="photosTitle"
        className="font-script text-[48px] leading-[1.05] text-[#5a0b18]"
      >
        Our moments
      </h2>
      <p className="mt-1 text-[16px] italic text-[#7a4a32]">
        A little collection of us
      </p>

      {/* Interactive Album Stage */}
      <div
        className="album-stage mx-auto mt-8 max-w-[350px] outline-none focus-visible:ring-2 focus-visible:ring-[#c39236] rounded-2xl"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        aria-label="Interactive photo album. Use left and right arrow keys to flip pages."
      >
        <div
          key={`${pageIndex}-${direction}`}
          className="album-sheet relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-[#c39236]/45 shadow-[0_18px_42px_rgba(74,35,22,0.18)]"
          style={{
            transform: 'rotateY(0deg)',
          }}
        >
          {pageIndex === 0 ? (
            <button
              type="button"
              onClick={goNext}
              className="maroon-silk relative flex h-full w-full flex-col items-center justify-center p-8 text-center text-[#fff4de] cursor-pointer"
            >
              <OrnateCorner className="absolute left-3 top-3 h-10 w-10" />
              <OrnateCorner className="absolute right-3 top-3 h-10 w-10 rotate-90" />
              <OrnateCorner className="absolute bottom-3 left-3 h-10 w-10 -rotate-90" />
              <OrnateCorner className="absolute bottom-3 right-3 h-10 w-10 rotate-180" />

              <p className="font-display text-[11px] tracking-[0.26em] uppercase text-[#f0c865]">
                Photo Album
              </p>
              <p className="font-script mt-3 text-[44px] leading-none text-[#fff4de]">
                Our Story
              </p>
              <div className="gold-rule-light my-5" aria-hidden="true" />
              <p className="font-display text-[15px] tracking-[0.14em] uppercase text-[#f1dfbd]">
                {config.groomName} &amp; {config.brideName}
              </p>
              <p className="mt-2 font-display text-[12px] tracking-[0.2em] text-[#f0c865]/85 tabular-nums">
                {config.coverDateShort}
              </p>
              <span className="mt-8 inline-flex items-center gap-2 border-b border-[#f0c865]/60 pb-1 font-display text-[11px] tracking-[0.16em] uppercase text-[#f0c865]">
                Turn the page
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </button>
          ) : activePhoto ? (
            <div className="relative h-full w-full bg-[#fffaf0] p-3 flex flex-col">
              <div className="relative flex-1 overflow-hidden rounded-xl bg-[#4b1a0c]">
                {!failedMap[activePhoto.id] ? (
                  <img
                    src={activePhoto.imageUrl}
                    alt={activePhoto.caption}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedMap((prev) => ({...prev, [activePhoto.id]: true}))
                    }
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-[#7a1527] to-[#3d0710]" />
                )}
                <button
                  type="button"
                  onClick={() => onSelectPhoto(activePhoto.imageUrl, activePhoto.caption)}
                  aria-label="Expand photo full screen"
                  className="absolute right-2.5 top-2.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#24060b]/70 text-[#fff4de] backdrop-blur-sm transition-colors hover:bg-[#5a0b18] cursor-pointer"
                >
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <div className="pt-3 pb-1 px-2 text-center">
                <p className="font-display text-[10px] tracking-[0.18em] uppercase text-[#8a6020]">
                  {activePhoto.dateNote}
                </p>
                <p className="mt-1 text-[15px] leading-snug text-[#4a2316]">
                  {activePhoto.caption}
                </p>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      {/* Album Navigation Controls */}
      <div
        className="mt-6 flex items-center justify-center gap-6"
        aria-label="Photo album navigation"
      >
        <button
          type="button"
          onClick={goPrev}
          disabled={pageIndex === 0}
          aria-label="Previous album page"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#c39236]/55 bg-[#fbf1da] text-[#5a0b18] transition-colors hover:bg-[#5a0b18] hover:text-[#f0c865] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        </button>

        <p
          role="status"
          aria-live="polite"
          className="font-display text-[12px] tracking-[0.14em] uppercase text-[#7a4a32] tabular-nums min-w-[92px]"
        >
          {pageIndex === 0
            ? 'Cover'
            : `${pageIndex} of ${config.photos.length}`}
        </p>

        <button
          type="button"
          onClick={goNext}
          disabled={pageIndex >= totalPages - 1}
          aria-label="Next album page"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#c39236]/55 bg-[#fbf1da] text-[#5a0b18] transition-colors hover:bg-[#5a0b18] hover:text-[#f0c865] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Compact thumbnail gallery grid */}
      <div className="mt-8 grid grid-cols-4 gap-2.5 max-w-[350px] mx-auto">
        {config.photos.map((photo, idx) => {
          const selected = pageIndex === idx + 1;
          return (
            <button
              key={photo.id}
              type="button"
              onClick={() => setPageIndex(idx + 1)}
              aria-label={`Jump to photo ${idx + 1}: ${photo.caption}`}
              className={`aspect-square overflow-hidden rounded-lg border-2 transition-all duration-200 cursor-pointer ${
                selected
                  ? 'border-[#5a0b18] scale-[1.03]'
                  : 'border-transparent opacity-80 hover:opacity-100'
              }`}
            >
              {!failedMap[photo.id] ? (
                <img
                  src={photo.imageUrl}
                  alt={photo.caption}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedMap((prev) => ({...prev, [photo.id]: true}))
                  }
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="h-full w-full bg-[#5a0b18]" />
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
