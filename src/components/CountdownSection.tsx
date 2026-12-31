import {useEffect, useState} from 'react';
import {CalendarPlus} from 'lucide-react';
import type {WeddingConfig} from '../types/wedding';
import {downloadEventIcs} from '../utils/calendar';
import {LotusDivider} from './OrnamentalSvg';

interface CountdownSectionProps {
  config: WeddingConfig;
}

interface TimeParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  status: 'upcoming' | 'today' | 'past';
}

function computeCountdown(targetIso: string): TimeParts {
  const target = new Date(targetIso).getTime();
  if (Number.isNaN(target)) {
    return {days: 0, hours: 0, minutes: 0, seconds: 0, status: 'upcoming'};
  }
  const diff = target - Date.now();
  if (diff <= 0) {
    if (diff > -12 * 60 * 60 * 1000) {
      return {days: 0, hours: 0, minutes: 0, seconds: 0, status: 'today'};
    }
    return {days: 0, hours: 0, minutes: 0, seconds: 0, status: 'past'};
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return {days, hours, minutes, seconds, status: 'upcoming'};
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function CountdownSection({config}: CountdownSectionProps) {
  const [time, setTime] = useState<TimeParts>(() => computeCountdown(config.countdownTargetIso));
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setTime(computeCountdown(config.countdownTargetIso));
    const interval = window.setInterval(() => {
      setTime(computeCountdown(config.countdownTargetIso));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [config.countdownTargetIso]);

  const primaryEvent =
    config.events.find((e) => e.id === 'wedding') ||
    config.events[0] || {
      id: 'wedding',
      title: 'Wedding Ceremony',
      dateLabel: config.heroDateFull,
      timeLabel: '',
      venueName: config.venues[0]?.name || '',
      venueAddress: config.venues[0]?.address || '',
      mapsUrl: config.venues[0]?.mapsUrl || '',
      startIso: config.countdownTargetIso,
      imageUrl: config.couplePortraitUrl,
    };

  const handleSaveCalendar = () => {
    downloadEventIcs(primaryEvent, `${config.groomName} & ${config.brideName}`);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2400);
  };

  return (
    <section
      id="count"
      aria-labelledby="countTitle"
      className="paper-surface relative px-6 py-16 text-center border-b border-[#c39236]/20"
    >
      <LotusDivider />
      <h2
        id="countTitle"
        className="font-script mt-4 text-[46px] leading-[1.06] text-[#5a0b18]"
      >
        The countdown begins
      </h2>

      {time.status === 'upcoming' ? (
        <div
          className="mt-8 grid grid-cols-4 gap-2.5 max-w-[360px] mx-auto"
          aria-live="polite"
        >
          {[
            {label: 'Days', value: pad2(time.days)},
            {label: 'Hrs', value: pad2(time.hours)},
            {label: 'Min', value: pad2(time.minutes)},
            {label: 'Sec', value: pad2(time.seconds)},
          ].map((unit) => (
            <div
              key={unit.label}
              className="rounded-xl bg-[#fbf1da] border border-[#c39236]/35 py-4 px-1 shadow-sm"
            >
              <b className="block font-display text-[28px] sm:text-[32px] font-normal leading-none text-[#5a0b18] tabular-nums">
                {unit.value}
              </b>
              <span className="mt-1.5 block font-display text-[10px] tracking-[0.16em] uppercase text-[#8a6020]">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-7 font-display text-[20px] text-[#5a0b18]">
          {time.status === 'today'
            ? 'Today is the auspicious day!'
            : 'Celebrating happily ever after'}
        </p>
      )}

      <p className="mt-6 text-[16px] text-[#7a4a32]">{config.countdownLabel}</p>

      <button
        type="button"
        onClick={handleSaveCalendar}
        className="mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#5a0b18] px-7 py-3 font-display text-[11px] tracking-[0.15em] uppercase text-[#f0c865] shadow-md transition-colors duration-200 hover:bg-[#7a1527] cursor-pointer whitespace-nowrap shrink-0"
      >
        <CalendarPlus className="h-4 w-4" aria-hidden="true" />
        {saved ? 'Calendar File Saved' : 'Add to Calendar'}
      </button>
    </section>
  );
}
