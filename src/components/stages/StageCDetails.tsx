import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Calendar, Check, MapPin, Share2, Sparkles, X } from 'lucide-react';
import { INVITATION, SEEDED_DUAS } from '../../constants/tokens';
import type { DuaWish } from '../../types';
import { downloadIcsFile, getGoogleCalendarUrl } from '../../utils/calendar';
import { computeCountdown } from '../../utils/countdown';
import { CinematicSlot } from '../video/CinematicSlot';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const STORAGE_KEY = 'garden_of_noor_duas_v2';

function loadDuas(): DuaWish[] {
  if (typeof window === 'undefined') return SEEDED_DUAS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return SEEDED_DUAS;
    const parsed = JSON.parse(raw) as DuaWish[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SEEDED_DUAS;
  } catch {
    return SEEDED_DUAS;
  }
}

interface StageCDetailsProps {
  prefersReducedMotion: boolean;
}

/**
 * Stage C — Reception Details
 * Editorial presentation of Date, Time, Venue, Address, subtle countdown,
 * and integrated hairline actions (Get Directions, Add to Calendar, RSVP, Share).
 */
export function StageCDetails({ prefersReducedMotion }: StageCDetailsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const nameId = useId();
  const guestsId = useId();
  const messageId = useId();

  const [calendarOpen, setCalendarOpen] = useState(false);
  const [icsSaved, setIcsSaved] = useState(false);
  const [countdown, setCountdown] = useState(() =>
    computeCountdown(INVITATION.eventStartIso, INVITATION.eventEndIso),
  );

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [duas, setDuas] = useState<DuaWish[]>(loadDuas);
  const [name, setName] = useState('');
  const [attending, setAttending] = useState<'attending' | 'blessings'>('attending');
  const [guests, setGuests] = useState(2);
  const [message, setMessage] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(computeCountdown(INVITATION.eventStartIso, INVITATION.eventEndIso));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(duas));
    } catch {
      // Ignore storage quota issues
    }
  }, [duas]);

  useGSAP(
    () => {
      if (prefersReducedMotion) return;
      ScrollTrigger.refresh();
      const items = gsap.utils.toArray<HTMLElement>('.stage-c-reveal');
      items.forEach((el) => {
        gsap.from(el, {
          y: 16,
          opacity: 0,
          filter: 'blur(4px)',
          duration: 0.9,
          ease: 'power3.out',
          immediateRender: false,
          clearProps: 'transform,opacity,filter',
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

  useGSAP(
    () => {
      if (!drawerOpen || !sheetRef.current || prefersReducedMotion) return;
      gsap.fromTo(
        sheetRef.current,
        { y: '100%' },
        { y: '0%', duration: 0.45, ease: 'power3.out' },
      );
    },
    { dependencies: [drawerOpen, prefersReducedMotion] },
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

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = name.trim();
    if (!cleanName) return;

    const entry: DuaWish = {
      id: `dua-${Date.now()}`,
      name: cleanName,
      attending,
      guests: attending === 'attending' ? guests : 0,
      message: message.trim() || 'Barakallahu lakuma wa baraka alaikuma.',
      createdAt: 'Just now',
    };

    setDuas((prev) => [entry, ...prev]);
    setName('');
    setMessage('');
    setSubmittedNotice(true);
    window.setTimeout(() => setSubmittedNotice(false), 3200);
  };

  const handleShare = async () => {
    const sharePayload = {
      title: `${INVITATION.groom} & ${INVITATION.bride} — Wedding Reception`,
      text: `You are invited to the Wedding Reception of ${INVITATION.groom} & ${INVITATION.bride} on ${INVITATION.dateDisplay} at ${INVITATION.venueName}.`,
      url: window.location.href,
    };

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share(sharePayload);
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      // Ignore clipboard failure
    }
    setShareCopied(true);
    window.setTimeout(() => setShareCopied(false), 2600);
  };

  return (
    <footer
      ref={sectionRef}
      aria-label="Reception Details, Venue & RSVP"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#10182B] px-5 py-24 text-center sm:px-10 sm:py-32"
    >
      {/* Supporting Twilight Courtyard & Reflecting Pool Loop (V06) */}
      <div className="pointer-events-none absolute inset-0">
        <CinematicSlot assetId="V06" active className="opacity-85" />
      </div>

      {/* Restrained RAEA Champagne Embers Accent */}
      {!prefersReducedMotion && (
        <video
          aria-hidden="true"
          src="/media/twilight/twilight_embers_overlay.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30 mix-blend-screen"
        />
      )}

      {/* Top Blend & Midnight Reading Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #10182B 0%, rgba(16,24,43,0.68) 30%, rgba(16,24,43,0.72) 72%, rgba(16,24,43,0.92) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[680px]">
        {/* Date & Time */}
        <div className="stage-c-reveal">
          <p className="font-ui text-[0.72rem] font-medium tracking-[0.28em] text-[#B58B51] uppercase">
            Reception Details
          </p>

          <h2 className="font-editorial mt-5 text-[clamp(1.9rem,4.8vw,3.1rem)] leading-tight font-medium text-[#E3D1AD]">
            {INVITATION.dateDisplay}
          </h2>
          <p className="font-editorial mt-2 text-[1.15rem] font-normal text-[#C8B7B1] tabular-nums sm:text-[1.28rem]">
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
          <p className="font-editorial mt-1.5 text-[1.08rem] font-normal text-[#C8B7B1] sm:text-[1.16rem]">
            {INVITATION.venueAddress}
          </p>
        </div>

        {/* Integrated Editorial Actions — Directions · Calendar · RSVP · Share */}
        <nav
          aria-label="Reception Actions"
          className="stage-c-reveal mt-10 flex flex-col items-center gap-4"
        >
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-y border-[#B58B51]/25 px-4 py-4">
            <a
              href={INVITATION.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-action font-ui inline-flex min-h-[40px] items-center gap-2 text-[0.74rem] font-medium tracking-[0.18em] text-[#E3D1AD] uppercase hover:text-[#B58B51]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#B58B51]" aria-hidden="true" />
              Get Directions
            </a>

            <span aria-hidden="true" className="hidden text-[#B58B51]/45 sm:inline">
              ·
            </span>

            <button
              type="button"
              onClick={() => setCalendarOpen((prev) => !prev)}
              aria-expanded={calendarOpen}
              className="editorial-action font-ui inline-flex min-h-[40px] cursor-pointer items-center gap-2 text-[0.74rem] font-medium tracking-[0.18em] text-[#E3D1AD] uppercase hover:text-[#B58B51]"
            >
              <Calendar className="h-3.5 w-3.5 text-[#B58B51]" aria-hidden="true" />
              {icsSaved ? 'Saved (.ics)' : 'Add to Calendar'}
            </button>

            <span aria-hidden="true" className="hidden text-[#B58B51]/45 sm:inline">
              ·
            </span>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="editorial-action font-ui inline-flex min-h-[40px] cursor-pointer items-center gap-2 text-[0.74rem] font-semibold tracking-[0.18em] text-[#B58B51] uppercase hover:text-[#E3D1AD]"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              RSVP
            </button>

            <span aria-hidden="true" className="hidden text-[#B58B51]/45 sm:inline">
              ·
            </span>

            <button
              type="button"
              onClick={handleShare}
              aria-live="polite"
              className="editorial-action font-ui inline-flex min-h-[40px] cursor-pointer items-center gap-2 text-[0.74rem] font-medium tracking-[0.18em] text-[#E3D1AD] uppercase hover:text-[#B58B51]"
            >
              {shareCopied ? (
                <Check className="h-3.5 w-3.5 text-[#B58B51]" aria-hidden="true" />
              ) : (
                <Share2 className="h-3.5 w-3.5 text-[#B58B51]" aria-hidden="true" />
              )}
              {shareCopied ? 'Link Copied' : 'Share Invitation'}
            </button>
          </div>

          <div
            aria-hidden={!calendarOpen}
            className={`grid transition-all duration-300 ease-out ${
              calendarOpen ? 'grid-rows-[1fr] opacity-100' : 'pointer-events-none grid-rows-[0fr] opacity-0'
            }`}
          >
            <div className="overflow-hidden">
              <div className="flex flex-wrap items-center justify-center gap-5 pt-1 text-[0.98rem]">
                <a
                  href={getGoogleCalendarUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={calendarOpen ? 0 : -1}
                  onClick={() => setCalendarOpen(false)}
                  className="font-editorial text-[#E3D1AD] underline decoration-[#B58B51]/70 underline-offset-4 transition-colors hover:text-[#B58B51]"
                >
                  Google Calendar
                </a>
                <span aria-hidden="true" className="text-[#B58B51]">
                  ·
                </span>
                <button
                  type="button"
                  tabIndex={calendarOpen ? 0 : -1}
                  onClick={handleDownloadIcs}
                  className="font-editorial cursor-pointer text-[#E3D1AD] underline decoration-[#B58B51]/70 underline-offset-4 transition-colors hover:text-[#B58B51]"
                >
                  Apple / Outlook (.ics)
                </button>
              </div>
            </div>
          </div>
        </nav>

        {/* Gratitude Closing */}
        <div className="stage-c-reveal mt-16">
          <p className="font-editorial mx-auto max-w-[34ch] text-[clamp(1.3rem,3.4vw,1.8rem)] italic leading-snug font-normal text-[#E3D1AD]/90">
            {INVITATION.closingMessage}
          </p>

          <p className="font-editorial mt-10 text-[1.02rem] tracking-[0.04em] font-medium text-[#C8B7B1]/80">
            {INVITATION.groom} <span className="italic text-[#B58B51]">&amp;</span> {INVITATION.bride} · {INVITATION.dateDisplay}
          </p>
        </div>
      </div>

      {/* Twilight Midnight RSVP & Blessings Drawer */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="RSVP and Blessings"
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#10182B]/75 backdrop-blur-sm sm:items-center sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <div
            ref={sheetRef}
            className="max-h-[88dvh] w-full max-w-[540px] overflow-y-auto border-t border-[#B58B51]/55 bg-[#10182B]/[0.97] px-6 pb-10 pt-6 text-left text-[#E3D1AD] shadow-2xl backdrop-blur-md sm:rounded-md sm:border"
          >
            <div className="flex items-center justify-between border-b border-[#B58B51]/25 pb-4">
              <h2 className="font-editorial text-[1.75rem] font-normal text-[#E3D1AD]">
                RSVP &amp; Blessings
              </h2>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close RSVP drawer"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#C8B7B1] transition-colors hover:text-[#E3D1AD]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor={nameId} className="font-ui block text-[0.78rem] font-medium text-[#E3D1AD]">
                    Your name
                  </label>
                  <input
                    id={nameId}
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Kareem & Family"
                    className="font-prose mt-1.5 min-h-[44px] w-full rounded-sm border border-[#65738C]/50 bg-[#26344A]/65 px-3.5 py-2 text-[1rem] text-[#E3D1AD] placeholder-[#65738C] focus:border-[#B58B51] focus:outline-none"
                  />
                </div>

                <div>
                  <span className="font-ui block text-[0.78rem] font-medium text-[#E3D1AD]">
                    Attendance
                  </span>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setAttending('attending')}
                      className={`font-ui min-h-[44px] cursor-pointer rounded-sm border px-2 py-2 text-[0.74rem] font-medium transition-colors ${
                        attending === 'attending'
                          ? 'border-[#B58B51] bg-[#B58B51]/20 text-[#E3D1AD]'
                          : 'border-[#65738C]/40 bg-transparent text-[#C8B7B1]'
                      }`}
                    >
                      Attending
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttending('blessings')}
                      className={`font-ui min-h-[44px] cursor-pointer rounded-sm border px-2 py-2 text-[0.74rem] font-medium transition-colors ${
                        attending === 'blessings'
                          ? 'border-[#B58B51] bg-[#B58B51]/20 text-[#E3D1AD]'
                          : 'border-[#65738C]/40 bg-transparent text-[#C8B7B1]'
                      }`}
                    >
                      Sending Dua
                    </button>
                  </div>
                </div>
              </div>

              {attending === 'attending' && (
                <div>
                  <label htmlFor={guestsId} className="font-ui block text-[0.78rem] font-medium text-[#E3D1AD]">
                    Number of guests
                  </label>
                  <select
                    id={guestsId}
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="font-prose mt-1.5 min-h-[44px] w-full rounded-sm border border-[#65738C]/50 bg-[#26344A]/80 px-3.5 py-2 text-[1rem] text-[#E3D1AD] focus:border-[#B58B51] focus:outline-none"
                  >
                    {[1, 2, 3, 4, 5, 6].map((count) => (
                      <option key={count} value={count} className="bg-[#10182B] text-[#E3D1AD]">
                        {count} {count === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label htmlFor={messageId} className="font-ui block text-[0.78rem] font-medium text-[#E3D1AD]">
                  Dua or blessing (optional)
                </label>
                <textarea
                  id={messageId}
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share a prayer or warm wish for the couple..."
                  className="font-prose mt-1.5 w-full rounded-sm border border-[#65738C]/50 bg-[#26344A]/65 px-3.5 py-2.5 text-[1rem] text-[#E3D1AD] placeholder-[#65738C] focus:border-[#B58B51] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  className="btn-champagne-gold font-ui min-h-[48px] cursor-pointer rounded-full px-7 py-2.5 text-[0.78rem] font-semibold tracking-[0.16em] uppercase"
                >
                  Confirm &amp; Send
                </button>
                {submittedNotice && (
                  <p role="status" className="font-prose text-[0.95rem] italic text-[#E3D1AD]">
                    JazakAllahu Khayran — your blessing is recorded.
                  </p>
                )}
              </div>
            </form>

            {/* Recent Duas */}
            <div className="mt-8 border-t border-[#B58B51]/25 pt-5">
              <p className="font-ui text-[0.72rem] font-medium tracking-[0.18em] text-[#B58B51] uppercase">
                Recent Blessings
              </p>
              <ul className="mt-4 divide-y divide-[#B58B51]/15">
                {duas.slice(0, 4).map((dua) => (
                  <li key={dua.id} className="py-3.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-prose text-[1.05rem] font-medium text-[#E3D1AD]">
                        {dua.name}
                      </span>
                      <span className="font-ui text-[0.7rem] text-[#65738C]">
                        {dua.attending === 'attending'
                          ? `${dua.guests} ${dua.guests === 1 ? 'Guest' : 'Guests'}`
                          : 'Blessings'}
                      </span>
                    </div>
                    <p className="font-prose mt-1 text-[0.98rem] italic text-[#C8B7B1]">
                      “{dua.message}”
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
