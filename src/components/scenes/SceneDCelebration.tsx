import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { INVITATION } from '../../constants/tokens';
import { downloadIcsFile, getGoogleCalendarUrl } from '../../utils/calendar';
import { computeCountdown } from '../../utils/countdown';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface SceneDCelebrationProps {
  prefersReducedMotion: boolean;
}

/**
 * Scene D — The Celebration
 * Seamless editorial typography framed by subtle RAEA pavilion cinematography &
 * fine 1px antique gold hairlines (no boxy dashboard tiles).
 */
export function SceneDCelebration({ prefersReducedMotion }: SceneDCelebrationProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [icsSaved, setIcsSaved] = useState(false);
  const [countdown, setCountdown] = useState(() =>
    computeCountdown(INVITATION.eventStartIso, INVITATION.eventEndIso),
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(computeCountdown(INVITATION.eventStartIso, INVITATION.eventEndIso));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  useGSAP(
    () => {
      if (prefersReducedMotion) return;
      ScrollTrigger.refresh();
      const items = gsap.utils.toArray<HTMLElement>('.celebration-reveal');
      items.forEach((el) => {
        gsap.from(el, {
          y: 18,
          duration: 0.85,
          ease: 'power3.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        });
      });
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] },
  );

  const countdownUnits = [
    { label: 'Days', value: String(countdown.days).padStart(2, '0') },
    { label: 'Hours', value: String(countdown.hours).padStart(2, '0') },
    { label: 'Minutes', value: String(countdown.minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(countdown.seconds).padStart(2, '0') },
  ];

  const handleDownloadIcs = () => {
    downloadIcsFile();
    setIcsSaved(true);
    setCalendarOpen(false);
    window.setTimeout(() => setIcsSaved(false), 2800);
  };

  return (
    <section
      ref={sectionRef}
      aria-label="The Celebration — Date, Time, Venue & Countdown"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-5 py-24 text-center sm:px-10 sm:py-32"
    >
      {/* Subtle RAEA GPU-rendered Pavilion Ambient Cinematography Layer */}
      {!prefersReducedMotion && (
        <video
          aria-hidden="true"
          src="/media/noor_pavilion.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25 mix-blend-multiply"
        />
      )}

      {/* Atmospheric Blush-Ivory Reading Clearing */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(253,246,244,0.96) 0%, rgba(253,246,244,0.82) 48%, rgba(253,246,244,0.96) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[640px]">
        {/* Date & Time Editorial Block */}
        <div className="celebration-reveal">
          <p className="font-ui text-[0.75rem] font-semibold tracking-[0.26em] text-[#8A651E] uppercase">
            The Celebration
          </p>

          <h2 className="font-editorial mt-5 text-[clamp(1.85rem,4.8vw,3rem)] leading-tight font-normal text-[#3B1820]">
            {INVITATION.dateDisplay}
          </h2>
          <p className="font-prose mt-2 text-[1.125rem] font-medium text-[#6E474F] tabular-nums sm:text-[1.25rem]">
            {INVITATION.timeDisplay}
          </p>
          <p className="font-ui mt-2 text-[0.75rem] tracking-[0.2em] text-[#8A651E] uppercase">
            {INVITATION.hijriDate}
          </p>
        </div>

        {/* Hairline Typographic Countdown */}
        <div className="celebration-reveal mt-12">
          {countdown.phase === 'upcoming' ? (
            <div
              role="timer"
              aria-live="off"
              className="mx-auto grid max-w-[500px] grid-cols-4 divide-x divide-[#C59B48]/35 border-y border-[#C59B48]/35 py-6"
            >
              {countdownUnits.map((unit) => (
                <div key={unit.label} className="flex flex-col items-center px-2">
                  <span className="font-editorial text-[clamp(1.9rem,5.5vw,3.15rem)] leading-none font-normal tabular-nums text-[#3B1820]">
                    {unit.value}
                  </span>
                  <span className="font-ui mt-2.5 text-[0.75rem] font-medium tracking-[0.14em] text-[#6E474F]">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="mx-auto border-y border-[#C59B48]/35 py-6">
              <p className="font-editorial text-[1.5rem] text-[#3B1820]">
                {countdown.phase === 'live'
                  ? 'Our celebration is underway today'
                  : 'Alhamdulillah — thank you for celebrating with us'}
              </p>
            </div>
          )}
        </div>

        {/* Venue & Address */}
        <div className="celebration-reveal mt-12">
          <p className="font-ui text-[0.75rem] font-semibold tracking-[0.26em] text-[#8A651E] uppercase">
            Venue
          </p>
          <h3 className="font-editorial mt-3 text-[clamp(1.65rem,4.2vw,2.35rem)] leading-snug font-normal text-[#3B1820]">
            {INVITATION.venueName}
          </h3>
          <p className="font-prose mt-2 text-[1.0625rem] text-[#6E474F] sm:text-[1.15rem]">
            {INVITATION.venueAddress}
          </p>
        </div>

        {/* Directions & Calendar Actions */}
        <div className="celebration-reveal mt-9 flex flex-col items-center gap-4">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={INVITATION.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-royal-gold font-ui inline-flex min-h-[48px] items-center justify-center rounded-full px-7 py-3 text-[0.78rem] font-semibold tracking-[0.16em] uppercase"
            >
              Get Directions
            </a>

            <button
              type="button"
              onClick={() => setCalendarOpen((prev) => !prev)}
              aria-expanded={calendarOpen}
              className="btn-vellum-outline font-ui inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-full px-7 py-3 text-[0.78rem] font-medium tracking-[0.16em] uppercase"
            >
              {icsSaved ? 'Saved (.ics)' : 'Add to Calendar'}
            </button>
          </div>

          {calendarOpen && (
            <div className="flex flex-wrap items-center justify-center gap-5 pt-2 text-[0.9rem]">
              <a
                href={getGoogleCalendarUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setCalendarOpen(false)}
                className="font-prose text-[#3B1820] underline decoration-[#C59B48]/70 underline-offset-4 transition-colors hover:text-[#8A651E]"
              >
                Google Calendar
              </a>
              <span aria-hidden="true" className="text-[#C59B48]">
                ·
              </span>
              <button
                type="button"
                onClick={handleDownloadIcs}
                className="font-prose cursor-pointer text-[#3B1820] underline decoration-[#C59B48]/70 underline-offset-4 transition-colors hover:text-[#8A651E]"
              >
                Apple / Outlook (.ics)
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
