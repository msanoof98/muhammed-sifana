import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { X } from 'lucide-react';
import { INVITATION, SEEDED_DUAS } from '../../constants/tokens';
import type { DuaWish } from '../../types';

gsap.registerPlugin(useGSAP);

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

interface SceneEClosingProps {
  prefersReducedMotion: boolean;
}

/**
 * Scene E — Closing Courtyard Sanctuary, RSVP Drawer & Share Invitation
 */
export function SceneEClosing({ prefersReducedMotion }: SceneEClosingProps) {
  const nameId = useId();
  const guestsId = useId();
  const messageId = useId();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [duas, setDuas] = useState<DuaWish[]>(loadDuas);
  const [name, setName] = useState('');
  const [attending, setAttending] = useState<'attending' | 'blessings'>('attending');
  const [guests, setGuests] = useState(2);
  const [message, setMessage] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);

  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(duas));
    } catch {
      // Ignore quota issues
    }
  }, [duas]);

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
      aria-label="Closing Courtyard — Gratitude, RSVP & Share"
      className="relative flex min-h-[92dvh] w-full flex-col items-center justify-center overflow-hidden px-5 py-24 text-center sm:px-10"
    >
      {/* RAEA Golden-Hour Courtyard Background */}
      {!prefersReducedMotion && (
        <video
          aria-hidden="true"
          src="/media/noor_opening_bg.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
        />
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(253,246,244,0.96) 0%, rgba(253,246,244,0.72) 45%, rgba(246,214,218,0.52) 100%)',
        }}
      />

      {/* Corner Botanical Rose Accent strictly tucked in lower-left edge */}
      <img
        src="/assets/botanicals/botanical_cluster_transparent.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-10 w-[38vw] max-w-[240px] rotate-180 select-none opacity-65 sm:w-[22vw]"
      />

      {/* Golden Reflecting Light Shimmer */}
      <div
        aria-hidden="true"
        className="water-gold-shimmer pointer-events-none absolute bottom-[12%] left-1/2 h-24 w-[72%] max-w-[440px] -translate-x-1/2 rounded-full"
      />

      <div className="relative z-10 mx-auto max-w-[560px]">
        <p className="font-ui text-[0.75rem] font-semibold tracking-[0.26em] text-[#8A651E] uppercase">
          With Gratitude
        </p>

        <p className="font-editorial mt-5 text-[clamp(1.4rem,3.8vw,2.05rem)] italic leading-snug text-[#3B1820]">
          {INVITATION.closingMessage}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="btn-royal-gold font-ui inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-full px-7 py-3 text-[0.78rem] font-semibold tracking-[0.16em] uppercase"
          >
            RSVP &amp; Send a Dua
          </button>

          <button
            type="button"
            onClick={handleShare}
            aria-live="polite"
            className="btn-vellum-outline font-ui inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-full px-7 py-3 text-[0.78rem] font-medium tracking-[0.16em] uppercase"
          >
            {shareCopied ? 'Invitation Link Copied' : 'Share Invitation'}
          </button>
        </div>

        <div
          aria-hidden="true"
          className="mx-auto my-10 h-px w-28 bg-gradient-to-r from-transparent via-[#C59B48]/70 to-transparent"
        />

        <p className="font-ui text-[0.75rem] tracking-[0.22em] text-[#6E474F] uppercase">
          {INVITATION.groom} &amp; {INVITATION.bride} · 25 January 2027
        </p>
      </div>

      {/* Frosted Parchment RSVP & Blessings Drawer */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="RSVP and Blessings"
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#3B1820]/40 backdrop-blur-[2px] sm:items-center sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <div
            ref={sheetRef}
            className="max-h-[88dvh] w-full max-w-[540px] overflow-y-auto border-t border-[#C59B48]/60 bg-[#FDF6F4]/[0.97] px-6 pb-10 pt-6 text-left text-[#3B1820] shadow-2xl backdrop-blur-md sm:rounded-md sm:border"
          >
            <div className="flex items-center justify-between border-b border-[#C59B48]/25 pb-4">
              <h2 className="font-editorial text-[1.75rem] font-normal text-[#3B1820]">
                RSVP &amp; Blessings
              </h2>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close RSVP drawer"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#6E474F] transition-colors hover:text-[#3B1820]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor={nameId} className="font-ui block text-[0.78rem] font-medium text-[#3B1820]">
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
                    className="font-prose mt-1.5 min-h-[44px] w-full rounded-sm border border-[#C59B48]/40 bg-white/70 px-3 py-2 text-[1rem] text-[#3B1820] placeholder:text-[#6E474F]/60 focus:border-[#C59B48] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor={guestsId} className="font-ui block text-[0.78rem] font-medium text-[#3B1820]">
                    Guests
                  </label>
                  <select
                    id={guestsId}
                    value={guests}
                    disabled={attending === 'blessings'}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="font-prose mt-1.5 min-h-[44px] w-full rounded-sm border border-[#C59B48]/40 bg-white/70 px-3 py-2 text-[1rem] text-[#3B1820] focus:border-[#C59B48] focus:outline-none disabled:opacity-45"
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
                      ? 'border-[#8A651E] bg-[#E6C782]/35 text-[#3B1820]'
                      : 'border-[#C59B48]/35 text-[#6E474F] hover:text-[#3B1820]'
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
                      ? 'border-[#8A651E] bg-[#E6C782]/35 text-[#3B1820]'
                      : 'border-[#C59B48]/35 text-[#6E474F] hover:text-[#3B1820]'
                  }`}
                >
                  Sending Duas from Afar
                </button>
              </div>

              <div>
                <label htmlFor={messageId} className="font-ui block text-[0.78rem] font-medium text-[#3B1820]">
                  Personal Dua or Blessing
                </label>
                <textarea
                  id={messageId}
                  rows={3}
                  maxLength={280}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write a prayer for Muhammed Sanoof N & Sifana M..."
                  className="font-prose mt-1.5 w-full resize-none rounded-sm border border-[#C59B48]/40 bg-white/70 px-3 py-2.5 text-[1rem] text-[#3B1820] placeholder:text-[#6E474F]/60 focus:border-[#C59B48] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="btn-royal-gold font-ui min-h-[46px] w-full cursor-pointer rounded-full px-6 py-3 text-[0.78rem] font-semibold tracking-[0.16em] uppercase"
              >
                Confirm &amp; Send Dua
              </button>

              {submittedNotice && (
                <p role="status" className="font-prose text-center text-[0.95rem] font-medium text-[#8A651E]">
                  JazakAllah Khair — your dua has been recorded.
                </p>
              )}
            </form>

            <div className="mt-8 border-t border-[#C59B48]/25 pt-6">
              <p className="font-ui text-[0.75rem] tracking-[0.2em] text-[#6E474F] uppercase">
                Recent Blessings
              </p>
              <ul className="mt-4 divide-y divide-[#C59B48]/20">
                {duas.map((wish) => (
                  <li key={wish.id} className="py-3.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-editorial text-[1.12rem] text-[#3B1820]">
                        {wish.name}
                      </span>
                      <span className="font-ui text-[0.72rem] text-[#6E474F]">
                        {wish.attending === 'attending'
                          ? `Attending (${wish.guests})`
                          : 'Sending duas'}
                        {' · '}
                        {wish.createdAt}
                      </span>
                    </div>
                    <p className="font-prose mt-1 text-[0.96rem] leading-relaxed text-[#6E474F]">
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
