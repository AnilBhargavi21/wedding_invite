import {useRef, useState} from 'react';
import {CalendarPlus, MapPin} from 'lucide-react';
import type {WeddingConfig, WeddingEvent} from '../types/wedding';
import {downloadEventIcs, isSafeHttpUrl} from '../utils/calendar';
import {LotusDivider} from './OrnamentalSvg';
import {JourneyBusTracker} from './JourneyBusTracker';

interface CelebrationsSectionProps {
  config: WeddingConfig;
  onSelectPhoto: (url: string, caption: string) => void;
}

function EventCard({
  event,
  coupleLabel,
  onSelectPhoto,
}: {
  event: WeddingEvent;
  coupleLabel: string;
  onSelectPhoto: (url: string, caption: string) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = () => {
    downloadEventIcs(event, coupleLabel);
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2400);
  };

  return (
    <article
      aria-labelledby={`event-${event.id}`}
      className="overflow-hidden rounded-2xl bg-[#fbf1da] border border-[#c39236]/30 shadow-[0_10px_28px_rgba(74,35,22,0.08)]"
    >
      <button
        type="button"
        onClick={() => onSelectPhoto(event.imageUrl, event.title)}
        className="group relative block w-full aspect-[4/3] overflow-hidden bg-[#5a0b18] text-left cursor-pointer"
        aria-label={`View ${event.title} photograph`}
      >
        {!imgFailed ? (
          <img
            src={event.imageUrl}
            alt={event.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#7a1527] via-[#5a0b18] to-[#3d0710]" />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#24060b]/85 via-[#24060b]/25 to-transparent"
          aria-hidden="true"
        />
        <h3
          id={`event-${event.id}`}
          className="absolute inset-x-5 bottom-4 font-display text-[22px] tracking-[0.06em] uppercase text-[#fff4de] drop-shadow-sm"
        >
          {event.title}
        </h3>
      </button>

      <div className="p-6">
        {event.description && (
          <p className="mb-4 text-[16px] leading-relaxed text-[#7a4a32] italic">
            {event.description}
          </p>
        )}

        <dl className="grid grid-cols-[78px_1fr] gap-y-2.5 gap-x-3 text-[16px] border-t border-[#c39236]/20 pt-4">
          <dt className="font-display text-[11px] tracking-[0.14em] uppercase text-[#8a6020] pt-1">
            When
          </dt>
          <dd className="text-[#4a2316]">
            <span>{event.dateLabel}</span>
            {event.timeLabel && (
              <>
                <span className="mx-1.5 text-[#c39236]" aria-hidden="true">
                  ·
                </span>
                <span className="tabular-nums">{event.timeLabel}</span>
              </>
            )}
          </dd>

          {event.muhurtam && (
            <>
              <dt className="font-display text-[11px] tracking-[0.14em] uppercase text-[#8a6020] pt-1">
                Muhurtam
              </dt>
              <dd className="font-semibold text-[#5a0b18] tabular-nums">{event.muhurtam}</dd>
            </>
          )}

          <dt className="font-display text-[11px] tracking-[0.14em] uppercase text-[#8a6020] pt-1">
            Where
          </dt>
          <dd className="text-[#4a2316]">
            {isSafeHttpUrl(event.mapsUrl) ? (
              <a
                href={event.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-start gap-1.5 text-left transition-colors duration-200 hover:text-[#5a0b18]"
              >
                <span>
                  <span className="block font-medium underline decoration-[#c39236]/75 underline-offset-4 group-hover:decoration-[#5a0b18]">
                    {event.venueName}
                  </span>
                  {event.venueAddress && (
                    <span className="block text-[15px] text-[#7a4a32] group-hover:text-[#5a0b18]/85">
                      {event.venueAddress}
                    </span>
                  )}
                </span>
                <MapPin
                  className="mt-1 h-3.5 w-3.5 shrink-0 text-[#c39236] transition-transform duration-200 group-hover:translate-y-[-1px] group-hover:text-[#5a0b18]"
                  aria-hidden="true"
                />
              </a>
            ) : (
              <>
                <span className="block font-medium">{event.venueName}</span>
                {event.venueAddress && (
                  <span className="block text-[15px] text-[#7a4a32]">{event.venueAddress}</span>
                )}
              </>
            )}
          </dd>
        </dl>

        <div className="mt-5 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 font-display text-[11px] tracking-[0.12em] uppercase text-[#5a0b18] underline decoration-[#c39236] underline-offset-4 transition-colors duration-200 hover:text-[#7a1527] cursor-pointer whitespace-nowrap shrink-0"
          >
            <CalendarPlus className="h-3.5 w-3.5 text-[#8a6020]" aria-hidden="true" />
            {downloaded ? 'Saved to Calendar' : 'Add to calendar'}
          </button>
        </div>
      </div>
    </article>
  );
}

export function CelebrationsSection({config, onSelectPhoto}: CelebrationsSectionProps) {
  const coupleLabel = `${config.groomName} & ${config.brideName}`;
  const eventsListRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="events"
      aria-labelledby="eventsTitle"
      className="paper-surface px-5 pt-14 pb-16"
    >
      <div className="text-center">
        <LotusDivider />
        <h2
          id="eventsTitle"
          className="font-script mt-4 text-[48px] leading-[1.05] text-[#5a0b18]"
        >
          Our celebrations
        </h2>
        <p className="mt-2 max-w-[340px] mx-auto text-[16px] text-[#7a4a32]">
          {config.familyNote}
        </p>
      </div>

      <div ref={eventsListRef} className="relative mt-9">
        <JourneyBusTracker containerRef={eventsListRef} />

        <div className="space-y-7">
          {config.events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              coupleLabel={coupleLabel}
              onSelectPhoto={onSelectPhoto}
            />
          ))}
        </div>
      </div>

      {config.timezoneNote && (
        <p className="mt-8 text-center text-[13px] italic text-[#7a4a32]">
          {config.timezoneNote}
        </p>
      )}
    </section>
  );
}
