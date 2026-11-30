import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { CalendarPlus, ChevronDown, Download, MapPin } from 'lucide-react';
import { INVITATION } from '../../constants/tokens';
import { downloadIcsFile, getGoogleCalendarUrl } from '../../utils/calendar';
import { computeCountdown } from '../../utils/countdown';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface StageCDetailsProps {
  prefersReducedMotion: boolean;
}

/**
 * Stage 03 — Reception
 * Date, time, Hijri date, hairline countdown, venue & address,
 * and an expandable interactive venue & calendar utility panel.
 */
export function StageCDetails({ prefersReducedMotion }: StageCDetailsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [venuePanelOpen, setVenuePanelOpen] = useState(false);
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

      gsap.from('.stage-c-reveal', {
        y: 16,
        opacity: 0,
        filter: 'blur(4px)',
        duration: 0.95,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity,filter',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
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

  return (
    <section
      ref={sectionRef}
      aria-label="Reception Details"
      className="relative z-10 flex min-h-[92dvh] w-full flex-col items-center justify-center px-6 py-24 text-center sm:px-10 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 65% at 50% 50%, rgba(16,24,43,0.68) 0%, rgba(16,24,43,0.34) 52%, rgba(16,24,43,0) 82%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[680px]">
        <div className="stage-c-reveal">
          <p className="font-ui text-[0.72rem] font-medium tracking-[0.28em] text-[#B58B51] uppercase">
            Reception
          </p>

          <h2 className="font-editorial mt-5 text-[clamp(1.9rem,4.8vw,3.1rem)] leading-tight font-medium text-[#E3D1AD]">
            {INVITATION.dateDisplay}
          </h2>
          <p className="font-editorial mt-2 text-[1.18rem] font-normal text-[#C8B7B1] tabular-nums sm:text-[1.3rem]">
            {INVITATION.timeDisplay}
          </p>
          <p className="font-ui mt-2 text-[0.72rem] tracking-[0.2em] text-[#B58B51]/90 uppercase">
            {INVITATION.hijriDate}
          </p>
        </div>

        {/* Hairline Typographic Countdown */}
        <div className="stage-c-reveal mt-10">
          {countdown.phase === 'upcoming' ? (
            <div
              role="timer"
              aria-live="off"
              className="mx-auto grid max-w-[460px] grid-cols-4 divide-x divide-[#B58B51]/30 border-y border-[#B58B51]/30 py-5"
            >
              {countdownUnits.map((unit) => (
                <div key={unit.label} className="flex flex-col items-center px-2">
                  <span className="font-editorial text-[clamp(1.75rem,5vw,2.75rem)] leading-none font-normal tabular-nums text-[#E3D1AD]">
                    {unit.value}
                  </span>
                  <span className="font-ui mt-2 text-[0.68rem] font-medium tracking-[0.16em] text-[#C8B7B1] uppercase">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="mx-auto border-y border-[#B58B51]/30 py-5">
              <p className="font-editorial text-[1.45rem] text-[#E3D1AD]">
                {countdown.phase === 'live'
                  ? 'Our celebration is underway today'
                  : 'Alhamdulillah — thank you for celebrating with us'}
              </p>
            </div>
          )}
        </div>

        {/* Venue & Address */}
        <div className="stage-c-reveal mt-11">
          <p className="font-ui text-[0.7rem] font-medium tracking-[0.26em] text-[#B58B51] uppercase">
            Venue
          </p>
          <h3 className="font-editorial mt-2.5 text-[clamp(1.65rem,4.2vw,2.35rem)] leading-snug font-medium text-[#E3D1AD]">
            {INVITATION.venueName}
          </h3>
          <p className="font-editorial mt-1.5 text-[1.08rem] font-normal text-[#C8B7B1] sm:text-[1.18rem]">
            {INVITATION.venueAddress}
          </p>

          {/* Interactive Venue & Calendar Panel Toggle */}
          <div className="mt-7 flex flex-col items-center">
            <button
              type="button"
              onClick={() => setVenuePanelOpen((prev) => !prev)}
              aria-expanded={venuePanelOpen}
              className="editorial-action inline-flex min-h-[44px] cursor-pointer items-center gap-2 px-4 py-2 font-ui text-[0.72rem] font-medium tracking-[0.22em] text-[#E3D1AD] uppercase hover:text-[#B58B51]"
            >
              <span>{venuePanelOpen ? 'Hide Directions & Calendar' : 'Directions & Calendar'}</span>
              <ChevronDown
                size={14}
                className={`text-[#B58B51] transition-transform duration-300 ${
                  venuePanelOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {venuePanelOpen && (
              <div className="mt-4 w-full max-w-[520px] rounded-2xl border border-[#B58B51]/30 bg-[#10182B]/78 p-5 backdrop-blur-md">
                <p className="font-editorial text-[0.98rem] leading-relaxed text-[#C8B7B1]">
                  Located at Mercy College Junction, Nurani, Palakkad — easily accessible from Palakkad Junction and NH-544.
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={INVITATION.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#B58B51]/55 bg-[#B58B51]/15 px-4 py-2 font-ui text-[0.7rem] font-medium tracking-[0.16em] text-[#E3D1AD] uppercase transition-colors hover:border-[#B58B51] hover:bg-[#B58B51]/25 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[#B58B51]"
                  >
                    <MapPin size={14} className="text-[#B58B51]" />
                    <span>Get Directions</span>
                  </a>

                  <a
                    href={getGoogleCalendarUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#B58B51]/35 bg-[#26344A]/50 px-4 py-2 font-ui text-[0.7rem] font-medium tracking-[0.16em] text-[#E3D1AD] uppercase transition-colors hover:border-[#B58B51]/75 hover:bg-[#26344A]/80 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[#B58B51]"
                  >
                    <CalendarPlus size={14} className="text-[#B58B51]" />
                    <span>Google Calendar</span>
                  </a>

                  <button
                    type="button"
                    onClick={downloadIcsFile}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#B58B51]/35 bg-[#26344A]/50 px-4 py-2 font-ui text-[0.7rem] font-medium tracking-[0.16em] text-[#E3D1AD] uppercase transition-colors hover:border-[#B58B51]/75 hover:bg-[#26344A]/80 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[#B58B51]"
                  >
                    <Download size={14} className="text-[#B58B51]" />
                    <span>Apple / Outlook</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
