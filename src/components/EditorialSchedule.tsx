import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { EVENT_DATA } from '../data/eventData';
import { downloadIcsFile, getGoogleCalendarUrl } from '../utils/calendar';
import { computeCountdown } from '../utils/countdown';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface EditorialScheduleProps {
  prefersReducedMotion: boolean;
}

/**
 * Act III — Borderless Architectural Schedule & Countdown
 * Zero rounded cards. Uses generous vertical space, 1px gold hairlines, and /art/alabaster_texture.webp.
 */
export function EditorialSchedule({ prefersReducedMotion }: EditorialScheduleProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const blockRef = useRef<HTMLDivElement>(null);
  const [calendarMenuOpen, setCalendarMenuOpen] = useState(false);
  const [icsSaved, setIcsSaved] = useState(false);

  const [countdown, setCountdown] = useState(() =>
    computeCountdown(EVENT_DATA.countdownTargetIso, EVENT_DATA.countdownEndIso),
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(computeCountdown(EVENT_DATA.countdownTargetIso, EVENT_DATA.countdownEndIso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useGSAP(
    () => {
      if (prefersReducedMotion) return;
      const blocks = gsap.utils.toArray<HTMLElement>('.editorial-reveal');
      blocks.forEach((el) => {
        gsap.from(el, {
          y: 20,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
        });
      });
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] },
  );

  const units = [
    { label: 'DAYS', value: String(countdown.days).padStart(2, '0') },
    { label: 'HRS', value: String(countdown.hours).padStart(2, '0') },
    { label: 'MINS', value: String(countdown.minutes).padStart(2, '0') },
    { label: 'SECS', value: String(countdown.seconds).padStart(2, '0') },
  ];

  const handleDownloadIcs = () => {
    downloadIcsFile();
    setIcsSaved(true);
    setCalendarMenuOpen(false);
    window.setTimeout(() => setIcsSaved(false), 2600);
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Countdown and Celebration Details"
      className="relative w-full px-6 py-20 text-center sm:px-10 sm:py-28"
      style={{
        backgroundColor: '#F5EFE6',
        backgroundImage:
          'linear-gradient(180deg, #F5EFE6 0%, rgba(245,239,230,0.68) 18%, rgba(245,239,230,0.68) 82%, #F5EFE6 100%), url("/art/alabaster_texture.webp")',
        backgroundSize: '100% 100%, 520px 520px',
        backgroundRepeat: 'no-repeat, repeat',
      }}
    >
      <div ref={blockRef} className="mx-auto max-w-[600px]">
        {/* Live Tabular Countdown — 4 Open Borderless Columns */}
        <div className="editorial-reveal">
          <p className="font-ceremonial text-[0.8125rem] font-medium tracking-[0.22em] text-[#B89047] uppercase">
            Counting Down
          </p>

          {countdown.phase === 'upcoming' ? (
            <div
              role="timer"
              aria-live="off"
              className="mx-auto mt-8 grid max-w-[500px] grid-cols-4 divide-x divide-[#B89047]/30 border-y border-[#B89047]/30 py-6"
            >
              {units.map((u) => (
                <div key={u.label} className="flex flex-col items-center px-2">
                  <span className="font-display text-[clamp(2.1rem,6.5vw,3.3rem)] leading-none font-semibold tabular-nums lining-nums text-[#231A15]">
                    {u.value}
                  </span>
                  <span className="font-ui mt-2.5 text-[0.75rem] font-medium tracking-[0.16em] text-[#635449]">
                    {u.label}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="mx-auto mt-8 border-y border-[#B89047]/30 py-8">
              <p className="font-display text-[1.65rem] font-semibold text-[#231A15]">
                {countdown.phase === 'live'
                  ? 'The Wedding Reception is underway today'
                  : 'Alhamdulillah, thank you for blessing our celebration'}
              </p>
            </div>
          )}
        </div>

        {/* Celebration Details */}
        <div className="editorial-reveal mt-20">
          <p className="font-ceremonial text-[0.8125rem] font-medium tracking-[0.22em] text-[#B89047] uppercase">
            The Celebration
          </p>

          <div className="mt-8 space-y-6 border-b border-[#B89047]/30 pb-12">
            <div>
              <p className="font-ceremonial text-[0.9375rem] font-medium tracking-[0.14em] text-[#231A15] uppercase sm:text-[1.0625rem]">
                {EVENT_DATA.dateDisplay}
              </p>
              <p className="font-ui mt-1.5 text-[0.9375rem] tabular-nums text-[#635449]">
                {EVENT_DATA.timeDisplay}
              </p>
            </div>

            <div aria-hidden="true" className="mx-auto h-px w-12 bg-[#B89047]/45" />

            <div>
              <h2 className="font-display text-[clamp(1.7rem,4.5vw,2.25rem)] leading-tight font-semibold text-[#231A15]">
                {EVENT_DATA.venueName}
              </h2>
              <p className="font-ui mt-2 text-[0.9375rem] text-[#635449]">
                {EVENT_DATA.venueAddress}
              </p>
            </div>
          </div>

          {/* Sharp-Cornered Minimalist Architectural CTAs */}
          <div className="mt-10 flex flex-col items-center gap-4">
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href={EVENT_DATA.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-ui inline-flex min-h-[46px] items-center justify-center rounded-sm bg-[#231A15] px-7 py-3 text-[0.875rem] font-medium tracking-[0.04em] text-[#FAF7F2] transition-opacity duration-200 hover:opacity-90"
              >
                Get Directions
              </a>

              <button
                type="button"
                onClick={() => setCalendarMenuOpen((prev) => !prev)}
                aria-expanded={calendarMenuOpen}
                className="font-ui inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-sm border border-[#B89047] bg-transparent px-7 py-3 text-[0.875rem] font-medium tracking-[0.04em] text-[#231A15] transition-colors duration-200 hover:bg-[#B89047]/10"
              >
                {icsSaved ? 'Saved (.ics)' : 'Add to Calendar'}
              </button>
            </div>

            {calendarMenuOpen && (
              <div className="flex flex-wrap items-center justify-center gap-5 border-t border-[#B89047]/25 pt-3 text-[0.875rem]">
                <a
                  href={getGoogleCalendarUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setCalendarMenuOpen(false)}
                  className="font-ui text-[#231A15] underline decoration-[#B89047]/65 underline-offset-4 transition-colors hover:text-[#B89047]"
                >
                  Google Calendar
                </a>
                <span aria-hidden="true" className="text-[#B89047]/60">
                  ·
                </span>
                <button
                  type="button"
                  onClick={handleDownloadIcs}
                  className="font-ui cursor-pointer text-[#231A15] underline decoration-[#B89047]/65 underline-offset-4 transition-colors hover:text-[#B89047]"
                >
                  Apple / Outlook (.ics)
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
