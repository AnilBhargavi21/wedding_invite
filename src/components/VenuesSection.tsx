import {useState} from 'react';
import {Check, Copy, MapPin} from 'lucide-react';
import type {WeddingConfig} from '../types/wedding';
import {copyTextToClipboard, isSafeHttpUrl} from '../utils/calendar';
import {LotusDivider} from './OrnamentalSvg';

interface VenuesSectionProps {
  config: WeddingConfig;
}

export function VenuesSection({config}: VenuesSectionProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, text: string) => {
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2200);
    }
  };

  return (
    <section
      id="venue"
      aria-labelledby="venueTitle"
      className="maroon-silk relative border-t border-[#f0c865]/20 px-6 pb-16 pt-12 text-center text-[#fff4de]"
    >
      <LotusDivider color="#f0c865" />
      <h2
        id="venueTitle"
        className="font-script mt-3 text-[48px] leading-[1.05] text-[#f0c865]"
      >
        Location
      </h2>

      <div className="mt-8 space-y-10">
        {config.venues.map((venue, idx) => (
          <div key={venue.id}>
            {idx > 0 && <div className="gold-rule-light mb-9" aria-hidden="true" />}
            <p className="font-display text-[11px] tracking-[0.22em] uppercase text-[#f0c865]/85">
              {venue.roleLabel}
            </p>
            <p className="mt-2 font-display text-[21px] tracking-[0.04em] text-[#fff4de]">
              {venue.name}
            </p>
            <p className="mt-1 text-[17px] text-[#f1dfbd]/90">{venue.address}</p>

            {(isSafeHttpUrl(venue.mapsUrl) || venue.name !== 'Venue details coming soon') && (
              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                {isSafeHttpUrl(venue.mapsUrl) && (
                  <a
                    href={venue.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#f7d982] to-[#c99635] px-6 py-2.5 font-display text-[11px] tracking-[0.14em] uppercase text-[#3d0710] shadow-md transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0"
                  >
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    Open in Maps
                  </a>
                )}
                {venue.name !== 'Venue details coming soon' && (
                  <button
                    type="button"
                    onClick={() => handleCopy(venue.id, `${venue.name}, ${venue.address}`)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#f0c865]/45 px-5 py-2.5 font-display text-[11px] tracking-[0.14em] uppercase text-[#f0c865] transition-colors duration-200 hover:bg-[#f0c865]/12 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copiedId === venue.id ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy Address
                      </>
                    )}
                  </button>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
