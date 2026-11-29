import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { X } from 'lucide-react';
import { INVITATION, SEEDED_DUAS } from '../../../constants/tokens';
import type { DuaWish } from '../../../types';
import { downloadIcsFile, getGoogleCalendarUrl } from '../../../utils/calendar';
import { computeCountdown } from '../../../utils/countdown';
import { CinematicSlot } from '../../video/CinematicSlot';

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

interface Act06CelebrationProps {
  prefersReducedMotion: boolean;
}

/**
 * Act 06 — The Celebration (Date, Live Countdown, Venue, Directions, Calendar, RSVP & Share)
 */
export function Act06Celebration({ prefersReducedMotion }: Act06CelebrationProps) {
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
      const items = gsap.utils.toArray<HTMLElement>('.twilight-celebration-reveal');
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
      title: `${INVITATION.projectTitle} — ${INVITATION.groom} & ${INVITATION.bride}`,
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
      aria-label="Act 06 — The Celebration, Venue, Countdown & RSVP"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-5 py-24 text-center sm:px-10 sm:py-32"
    >
      {/* Master 24fps Flow Twilight Celebration & Pool Loop V06 */}
      <div className="pointer-events-none absolute inset-0">
        <CinematicSlot assetId="V06" active className="opacity-75" />
      </div>

      {/* RAEA Floating Champagne Embers & Petals Overlay */}
      {!prefersReducedMotion && (
        <video
          aria-hidden="true"
          src="/media/twilight/twilight_embers_overlay.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50 mix-blend-screen"
        />
      )}

      {/* Balanced Midnight Reading Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(16,24,43,0.95) 0%, rgba(16,24,43,0.78) 48%, rgba(38,52,74,0.88) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[660px]">
        {/* Date & Time */}
        <div className="twilight-celebration-reveal">
          <p className="font-ui text-[0.74rem] font-semibold tracking-[0.28em] text-[#B58B51] uppercase">
            06 · The Celebration
          </p>

          <h2 className="font-editorial mt-5 text-[clamp(1.85rem,4.8vw,3rem)] leading-tight font-normal text-[#E3D1AD]">
            {INVITATION.dateDisplay}
          </h2>
          <p className="font-prose mt-2 text-[1.125rem] font-medium text-[#C8B7B1] tabular-nums sm:text-[1.25rem]">
            {INVITATION.timeDisplay}
          </p>
          <p className="font-ui mt-2 text-[0.75rem] tracking-[0.22em] text-[#B58B51] uppercase">
            {INVITATION.hijriDate}
          </p>
        </div>

        {/* Hairline Typographic Countdown */}
        <div className="twilight-celebration-reveal mt-12">
          {countdown.phase === 'upcoming' ? (
            <div
              role="timer"
              aria-live="off"
              className="mx-auto grid max-w-[500px] grid-cols-4 divide-x divide-[#B58B51]/35 border-y border-[#B58B51]/35 py-6"
            >
              {countdownUnits.map((unit) => (
                <div key={unit.label} className="flex flex-col items-center px-2">
                  <span className="font-editorial text-[clamp(1.9rem,5.5vw,3.15rem)] leading-none font-normal tabular-nums text-[#E3D1AD]">
                    {unit.value}
                  </span>
                  <span className="font-ui mt-2.5 text-[0.75rem] font-medium tracking-[0.14em] text-[#C8B7B1]">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="mx-auto border-y border-[#B58B51]/35 py-6">
              <p className="font-editorial text-[1.5rem] text-[#E3D1AD]">
                {countdown.phase === 'live'
                  ? 'Our celebration is underway today'
                  : 'Alhamdulillah — thank you for celebrating with us'}
              </p>
            </div>
          )}
        </div>

        {/* Venue */}
        <div className="twilight-celebration-reveal mt-12">
          <p className="font-ui text-[0.74rem] font-semibold tracking-[0.28em] text-[#B58B51] uppercase">
            Venue
          </p>
          <h3 className="font-editorial mt-3 text-[clamp(1.65rem,4.2vw,2.35rem)] leading-snug font-normal text-[#E3D1AD]">
            {INVITATION.venueName}
          </h3>
          <p className="font-prose mt-2 text-[1.0625rem] text-[#C8B7B1] sm:text-[1.15rem]">
            {INVITATION.venueAddress}
          </p>
        </div>

        {/* Directions & Calendar */}
        <div className="twilight-celebration-reveal mt-9 flex flex-col items-center gap-4">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={INVITATION.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-champagne-gold font-ui inline-flex min-h-[48px] items-center justify-center rounded-full px-7 py-3 text-[0.78rem] font-semibold tracking-[0.16em] uppercase"
            >
              Get Directions
            </a>

            <button
              type="button"
              onClick={() => setCalendarOpen((prev) => !prev)}
              aria-expanded={calendarOpen}
              className="btn-twilight-outline font-ui inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-full px-7 py-3 text-[0.78rem] font-medium tracking-[0.16em] uppercase"
            >
              {icsSaved ? 'Saved (.ics)' : 'Add to Calendar'}
            </button>
          </div>

          {calendarOpen && (
            <div className="flex flex-wrap items-center justify-center gap-5 pt-2 text-[0.95rem]">
              <a
                href={getGoogleCalendarUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setCalendarOpen(false)}
                className="font-prose text-[#E3D1AD] underline decoration-[#B58B51]/70 underline-offset-4 transition-colors hover:text-[#B58B51]"
              >
                Google Calendar
              </a>
              <span aria-hidden="true" className="text-[#B58B51]">
                ·
              </span>
              <button
                type="button"
                onClick={handleDownloadIcs}
                className="font-prose cursor-pointer text-[#E3D1AD] underline decoration-[#B58B51]/70 underline-offset-4 transition-colors hover:text-[#B58B51]"
              >
                Apple / Outlook (.ics)
              </button>
            </div>
          )}
        </div>

        {/* Gratitude, RSVP & Share */}
        <div className="twilight-celebration-reveal mt-20 border-t border-[#B58B51]/25 pt-14">
          <p className="font-ui text-[0.74rem] font-semibold tracking-[0.28em] text-[#B58B51] uppercase">
            With Gratitude
          </p>
          <p className="font-editorial mx-auto mt-4 max-w-[34ch] text-[clamp(1.35rem,3.6vw,1.95rem)] italic leading-snug text-[#E3D1AD]">
            {INVITATION.closingMessage}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="btn-champagne-gold font-ui inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-full px-7 py-3 text-[0.78rem] font-semibold tracking-[0.16em] uppercase"
            >
              RSVP &amp; Send a Dua
            </button>

            <button
              type="button"
              onClick={handleShare}
              aria-live="polite"
              className="btn-twilight-outline font-ui inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-full px-7 py-3 text-[0.78rem] font-medium tracking-[0.16em] uppercase"
            >
              {shareCopied ? 'Invitation Link Copied' : 'Share Invitation'}
            </button>
          </div>

          <p className="font-ui mt-12 text-[0.72rem] tracking-[0.22em] text-[#65738C] uppercase">
            {INVITATION.groom} &amp; {INVITATION.bride} · 25 January 2027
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
                    maxLength={70}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Amina & Family"
                    className="font-prose mt-1.5 min-h-[44px] w-full rounded-sm border border-[#B58B51]/40 bg-[#26344A]/55 px-3 py-2 text-[1rem] text-[#E3D1AD] placeholder:text-[#65738C] focus:border-[#B58B51] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor={guestsId} className="font-ui block text-[0.78rem] font-medium text-[#E3D1AD]">
                    Guests
                  </label>
                  <select
                    id={guestsId}
                    value={guests}
                    disabled={attending === 'blessings'}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="font-prose mt-1.5 min-h-[44px] w-full rounded-sm border border-[#B58B51]/40 bg-[#26344A] px-3 py-2 text-[1rem] text-[#E3D1AD] focus:border-[#B58B51] focus:outline-none disabled:opacity-45"
                  >
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div role="radiogroup" aria-label="Attendance" className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  role="radio"
                  aria-checked={attending === 'attending'}
                  onClick={() => setAttending('attending')}
                  className={`font-ui min-h-[44px] cursor-pointer rounded-sm border px-3 py-2 text-[0.78rem] font-medium transition-colors ${
                    attending === 'attending'
                      ? 'border-[#B58B51] bg-[#B58B51]/25 text-[#E3D1AD]'
                      : 'border-[#B58B51]/35 text-[#C8B7B1] hover:text-[#E3D1AD]'
                  }`}
                >
                  Joyfully Attending
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={attending === 'blessings'}
                  onClick={() => setAttending('blessings')}
                  className={`font-ui min-h-[44px] cursor-pointer rounded-sm border px-3 py-2 text-[0.78rem] font-medium transition-colors ${
                    attending === 'blessings'
                      ? 'border-[#B58B51] bg-[#B58B51]/25 text-[#E3D1AD]'
                      : 'border-[#B58B51]/35 text-[#C8B7B1] hover:text-[#E3D1AD]'
                  }`}
                >
                  Sending Duas from Afar
                </button>
              </div>

              <div>
                <label htmlFor={messageId} className="font-ui block text-[0.78rem] font-medium text-[#E3D1AD]">
                  Personal Dua or Blessing
                </label>
                <textarea
                  id={messageId}
                  rows={3}
                  maxLength={280}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write a prayer for Muhammed Sanoof N & Sifana M..."
                  className="font-prose mt-1.5 w-full resize-none rounded-sm border border-[#B58B51]/40 bg-[#26344A]/55 px-3 py-2.5 text-[1rem] text-[#E3D1AD] placeholder:text-[#65738C] focus:border-[#B58B51] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="btn-champagne-gold font-ui min-h-[46px] w-full cursor-pointer rounded-full px-6 py-3 text-[0.78rem] font-semibold tracking-[0.16em] uppercase"
              >
                Confirm &amp; Send Dua
              </button>

              {submittedNotice && (
                <p role="status" className="font-prose text-center text-[0.95rem] font-medium text-[#B58B51]">
                  JazakAllah Khair — your dua has been recorded.
                </p>
              )}
            </form>

            <div className="mt-8 border-t border-[#B58B51]/25 pt-6">
              <p className="font-ui text-[0.74rem] tracking-[0.2em] text-[#C8B7B1] uppercase">
                Recent Blessings
              </p>
              <ul className="mt-4 divide-y divide-[#B58B51]/20">
                {duas.map((wish) => (
                  <li key={wish.id} className="py-3.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-editorial text-[1.12rem] text-[#E3D1AD]">
                        {wish.name}
                      </span>
                      <span className="font-ui text-[0.72rem] text-[#65738C]">
                        {wish.attending === 'attending'
                          ? `Attending (${wish.guests})`
                          : 'Sending duas'}
                        {' · '}
                        {wish.createdAt}
                      </span>
                    </div>
                    <p className="font-prose mt-1 text-[0.96rem] leading-relaxed text-[#C8B7B1]">
                      “{wish.message}”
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
