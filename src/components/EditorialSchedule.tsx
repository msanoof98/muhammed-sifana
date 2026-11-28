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
 * Scene 2 — The Inner Marble Sanctuary (Countdown & Venue)
 * Full-bleed /art/sanctuary_alcove.webp backdrop + scroll-drawn double-hairline gold arch frame +
 * brushed-champagne-gold & frosted-alabaster architectural CTAs (zero black boxes, zero dead beige wall).
 */
export function EditorialSchedule({ prefersReducedMotion }: EditorialScheduleProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const archPathOuterRef = useRef<SVGPathElement>(null);
  const archPathInnerRef = useRef<SVGPathElement>(null);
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

      // Scroll-triggered SVG double-hairline arch drawing
      [archPathOuterRef.current, archPathInnerRef.current].forEach((path, idx) => {
        if (!path) return;
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.6,
          delay: idx * 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true,
          },
        });
      });

      const blocks = gsap.utils.toArray<HTMLElement>('.sanctuary-reveal');
      blocks.forEach((el) => {
        gsap.from(el, {
          y: 22,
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
      aria-label="The Inner Marble Sanctuary — Countdown and Venue"
      className="relative flex min-h-[100dvh] w-full items-center justify-center overflow-hidden px-4 py-24 text-center sm:px-8 sm:py-32"
    >
      {/* Scene 2 Full-Bleed Marble Sanctuary Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url("/art/sanctuary_alcove.webp")' }}
      />

      {/* Soft atmospheric travertine vignette for razor-sharp contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(250,247,242,0.82) 0%, rgba(245,239,230,0.68) 65%, rgba(245,239,230,0.85) 100%)',
        }}
      />

      {/* Double-Hairline Architectural Gold Arch Frame */}
      <div className="relative z-10 mx-auto w-full max-w-[580px] px-6 pb-16 pt-20 sm:px-14 sm:pb-20 sm:pt-24">
        <svg
          aria-hidden="true"
          viewBox="0 0 560 760"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <path
            ref={archPathOuterRef}
            d="M 280 14 C 410 78 546 168 546 290 L 546 746 L 14 746 L 14 290 C 14 168 150 78 280 14 Z"
            fill="none"
            stroke="#B89047"
            strokeOpacity="0.72"
            strokeWidth="1.25"
          />
          <path
            ref={archPathInnerRef}
            d="M 280 26 C 402 86 534 172 534 290 L 534 734 L 26 734 L 26 290 C 26 172 158 86 280 26 Z"
            fill="none"
            stroke="#D6B46C"
            strokeOpacity="0.45"
            strokeWidth="0.8"
          />
        </svg>

        {/* Live Tabular Countdown */}
        <div className="sanctuary-reveal relative z-10">
          <p className="gold-foil-heading font-ceremonial text-[0.8125rem] font-semibold tracking-[0.24em] uppercase">
            Counting Down
          </p>

          {countdown.phase === 'upcoming' ? (
            <div
              role="timer"
              aria-live="off"
              className="mx-auto mt-7 grid max-w-[460px] grid-cols-4 divide-x divide-[#B89047]/35 border-y border-[#B89047]/35 py-5"
            >
              {units.map((u) => (
                <div key={u.label} className="flex flex-col items-center px-2">
                  <span className="font-display text-[clamp(2rem,6vw,3.1rem)] leading-none font-semibold tabular-nums lining-nums text-[#231A15]">
                    {u.value}
                  </span>
                  <span className="font-ui mt-2 text-[0.75rem] font-medium tracking-[0.14em] text-[#635449]">
                    {u.label}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="mx-auto mt-7 border-y border-[#B89047]/35 py-7">
              <p className="font-display text-[1.6rem] font-semibold text-[#231A15]">
                {countdown.phase === 'live'
                  ? 'The Wedding Reception is underway today'
                  : 'Alhamdulillah, thank you for blessing our celebration'}
              </p>
            </div>
          )}
        </div>

        {/* Reception & Venue Details */}
        <div className="sanctuary-reveal relative z-10 mt-14">
          <p className="gold-foil-heading font-ceremonial text-[0.8125rem] font-semibold tracking-[0.24em] uppercase">
            The Celebration
          </p>

          <div className="mt-6 space-y-5 border-b border-[#B89047]/30 pb-9">
            <div>
              <p className="font-ceremonial text-[0.9375rem] font-medium tracking-[0.14em] text-[#231A15] uppercase sm:text-[1.0625rem]">
                {EVENT_DATA.dateDisplay}
              </p>
              <p className="font-ui mt-1.5 text-[0.9375rem] tabular-nums text-[#635449]">
                {EVENT_DATA.timeDisplay}
              </p>
            </div>

            <div aria-hidden="true" className="mx-auto h-px w-12 bg-[#B89047]/55" />

            <div>
              <h2 className="font-display text-[clamp(1.65rem,4.4vw,2.2rem)] leading-tight font-semibold text-[#231A15]">
                {EVENT_DATA.venueName}
              </h2>
              <p className="font-ui mt-2 text-[0.9375rem] text-[#635449]">
                {EVENT_DATA.venueAddress}
              </p>
            </div>
          </div>

          {/* Brushed-Champagne-Gold & Frosted-Alabaster Architectural CTAs */}
          <div className="mt-8 flex flex-col items-center gap-4">
            <div className="flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={EVENT_DATA.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold-architectural font-ui inline-flex min-h-[46px] items-center justify-center rounded-sm px-7 py-3 text-[0.875rem] font-semibold tracking-[0.04em]"
              >
                Get Directions
              </a>

              <button
                type="button"
                onClick={() => setCalendarMenuOpen((prev) => !prev)}
                aria-expanded={calendarMenuOpen}
                className="btn-alabaster-architectural font-ui inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-sm px-7 py-3 text-[0.875rem] font-medium tracking-[0.04em]"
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
                  className="font-ui text-[#231A15] underline decoration-[#B89047]/65 underline-offset-4 transition-colors hover:text-[#8A6A2E]"
                >
                  Google Calendar
                </a>
                <span aria-hidden="true" className="text-[#B89047]/60">
                  ·
                </span>
                <button
                  type="button"
                  onClick={handleDownloadIcs}
                  className="font-ui cursor-pointer text-[#231A15] underline decoration-[#B89047]/65 underline-offset-4 transition-colors hover:text-[#8A6A2E]"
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
