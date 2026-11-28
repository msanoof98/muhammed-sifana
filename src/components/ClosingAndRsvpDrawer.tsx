import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { X } from 'lucide-react';
import { EVENT_DATA, SEEDED_DUAS, type DuaWish } from '../data/eventData';

gsap.registerPlugin(useGSAP);

const STORAGE_KEY = 'noor_alabaster_25d_duas_v1';

function loadInitialDuas(): DuaWish[] {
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

interface ClosingAndRsvpDrawerProps {
  prefersReducedMotion: boolean;
}

/**
 * Scene 3 — Golden-Hour Reflecting Pool Finale & Slide-Up RSVP Drawer
 * Full-bleed /art/reflecting_pool.webp backdrop + water golden shimmer + brushed-gold/alabaster buttons.
 */
export function ClosingAndRsvpDrawer({ prefersReducedMotion }: ClosingAndRsvpDrawerProps) {
  const nameId = useId();
  const guestsId = useId();
  const messageId = useId();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [duas, setDuas] = useState<DuaWish[]>(loadInitialDuas);
  const [name, setName] = useState('');
  const [attending, setAttending] = useState<'attending' | 'blessings'>('attending');
  const [guests, setGuests] = useState(2);
  const [message, setMessage] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const [waterBlessed, setWaterBlessed] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);

  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(duas));
    } catch {
      // Ignore quota errors
    }
  }, [duas]);

  useGSAP(
    () => {
      if (!drawerOpen || !sheetRef.current) return;
      if (prefersReducedMotion) return;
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
    const cleanMessage = message.trim() || 'Barakallahu lakuma wa baraka alaikuma.';
    if (!cleanName) return;

    const entry: DuaWish = {
      id: `dua-${Date.now()}`,
      name: cleanName,
      guests: attending === 'attending' ? guests : 0,
      attending,
      message: cleanMessage,
      createdAt: 'Just now',
    };

    setDuas((prev) => [entry, ...prev]);
    setName('');
    setMessage('');
    setSubmittedNotice(true);
    setWaterBlessed(true);
    window.setTimeout(() => setSubmittedNotice(false), 3200);
  };

  const handleShare = async () => {
    const sharePayload = {
      title: `${EVENT_DATA.groom} & ${EVENT_DATA.bride} — ${EVENT_DATA.title}`,
      text: `${EVENT_DATA.invitationCopy} ${EVENT_DATA.groom} & ${EVENT_DATA.bride} on ${EVENT_DATA.dateDisplay} at ${EVENT_DATA.venueName}.`,
      url: window.location.href,
    };

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share(sharePayload);
        return;
      } catch {
        // Fallback to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      // Ignore clipboard fallback errors
    }
    setShareCopied(true);
    window.setTimeout(() => setShareCopied(false), 2600);
  };

  return (
    <footer
      aria-label="Golden-Hour Reflecting Pool Finale — RSVP and Share"
      className="relative flex min-h-[92dvh] w-full flex-col items-center justify-center overflow-hidden px-6 py-24 text-center sm:px-10"
    >
      {/* Scene 3 Full-Bleed Reflecting Pool Courtyard */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url("/art/reflecting_pool.webp")' }}
      />

      {/* Soft upper sunlit readability veil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(245,239,230,0.78) 0%, rgba(250,247,242,0.58) 46%, rgba(245,239,230,0.22) 78%, rgba(245,239,230,0.45) 100%)',
        }}
      />

      {/* Golden Light Shimmer on the Reflecting Pool Water */}
      <div
        aria-hidden="true"
        className={`water-gold-shimmer pointer-events-none absolute bottom-[14%] left-1/2 h-28 w-[78%] max-w-[460px] -translate-x-1/2 rounded-full transition-opacity duration-1000 ${
          waterBlessed ? 'opacity-100' : 'opacity-65'
        }`}
      />

      <div className="relative z-10 mx-auto max-w-[540px]">
        <p className="gold-foil-heading font-ceremonial text-[0.8125rem] font-semibold tracking-[0.24em] uppercase">
          With Gratitude
        </p>

        <p className="font-display mt-5 text-[clamp(1.45rem,4vw,1.95rem)] italic leading-snug text-[#231A15]">
          {EVENT_DATA.closingLine}
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="btn-gold-architectural font-ui inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-sm px-7 py-3 text-[0.875rem] font-semibold tracking-[0.04em]"
          >
            RSVP &amp; Send a Dua
          </button>

          <button
            type="button"
            onClick={handleShare}
            aria-live="polite"
            className="btn-alabaster-architectural font-ui inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-sm px-7 py-3 text-[0.875rem] font-medium tracking-[0.04em]"
          >
            {shareCopied ? 'Link Copied' : 'Share Invitation'}
          </button>
        </div>

        <p className="font-ceremonial mt-14 text-[0.75rem] tracking-[0.2em] text-[#231A15]/80 uppercase">
          {EVENT_DATA.groom} &amp; {EVENT_DATA.bride} · 25.01.2027
        </p>
      </div>

      {/* Slide-Up Frosted Alabaster RSVP & Dua Bottom Sheet */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="RSVP and Send a Dua"
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#231A15]/40 backdrop-blur-[2px] sm:items-center sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <div
            ref={sheetRef}
            className="max-h-[88dvh] w-full max-w-[540px] overflow-y-auto border-t border-[#B89047]/55 bg-[#FAF7F2]/96 px-6 pb-10 pt-6 text-left text-[#231A15] shadow-[0_-18px_50px_rgba(35,26,21,0.18)] backdrop-blur-md sm:rounded-sm sm:border"
          >
            <div className="flex items-center justify-between border-b border-[#B89047]/25 pb-4">
              <h2 className="gold-foil-heading font-display text-[1.75rem] font-semibold">
                RSVP &amp; Blessings
              </h2>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close RSVP drawer"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm text-[#635449] transition-colors hover:text-[#231A15]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor={nameId} className="font-ui block text-[0.8125rem] font-medium text-[#231A15]">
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
                    className="font-ui mt-1.5 min-h-[44px] w-full rounded-sm border border-[#B89047]/40 bg-[#F5EFE6]/70 px-3 py-2 text-[0.9375rem] text-[#231A15] placeholder:text-[#635449]/65 focus:border-[#B89047] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor={guestsId} className="font-ui block text-[0.8125rem] font-medium text-[#231A15]">
                    Guests
                  </label>
                  <select
                    id={guestsId}
                    value={guests}
                    disabled={attending === 'blessings'}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="font-ui mt-1.5 min-h-[44px] w-full rounded-sm border border-[#B89047]/40 bg-[#F5EFE6]/70 px-3 py-2 text-[0.9375rem] text-[#231A15] focus:border-[#B89047] focus:outline-none disabled:opacity-45"
                  >
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div role="radiogroup" aria-label="Attendance" className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  role="radio"
                  aria-checked={attending === 'attending'}
                  onClick={() => setAttending('attending')}
                  className={`font-ui min-h-[44px] cursor-pointer rounded-sm border px-3 py-2 text-[0.8125rem] font-medium transition-colors ${
                    attending === 'attending'
                      ? 'border-[#8A6A2E] bg-[#E8CF8E]/55 text-[#231A15]'
                      : 'border-[#B89047]/40 text-[#635449] hover:text-[#231A15]'
                  }`}
                >
                  Joyfully Attending
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={attending === 'blessings'}
                  onClick={() => setAttending('blessings')}
                  className={`font-ui min-h-[44px] cursor-pointer rounded-sm border px-3 py-2 text-[0.8125rem] font-medium transition-colors ${
                    attending === 'blessings'
                      ? 'border-[#8A6A2E] bg-[#E8CF8E]/55 text-[#231A15]'
                      : 'border-[#B89047]/40 text-[#635449] hover:text-[#231A15]'
                  }`}
                >
                  Sending Duas from Afar
                </button>
              </div>

              <div>
                <label htmlFor={messageId} className="font-ui block text-[0.8125rem] font-medium text-[#231A15]">
                  Personal Dua or Message
                </label>
                <textarea
                  id={messageId}
                  rows={3}
                  maxLength={280}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write a prayer for Muhammed Sanoof N & Sifana M..."
                  className="font-ui mt-1.5 w-full resize-none rounded-sm border border-[#B89047]/40 bg-[#F5EFE6]/70 px-3 py-2.5 text-[0.9375rem] text-[#231A15] placeholder:text-[#635449]/65 focus:border-[#B89047] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="btn-gold-architectural font-ui min-h-[46px] w-full cursor-pointer rounded-sm px-6 py-3 text-[0.875rem] font-semibold tracking-[0.04em]"
              >
                Confirm &amp; Send Dua
              </button>

              {submittedNotice && (
                <p role="status" className="font-ui text-center text-[0.8125rem] font-medium text-[#8A6A2E]">
                  JazakAllah Khair — your dua has been recorded.
                </p>
              )}
            </form>

            {/* Quiet Scrollable List of Recent Blessings */}
            <div className="mt-8 border-t border-[#B89047]/25 pt-6">
              <p className="font-ceremonial text-[0.75rem] tracking-[0.18em] text-[#635449] uppercase">
                Recent Blessings
              </p>
              <ul className="mt-4 divide-y divide-[#B89047]/20">
                {duas.map((wish) => (
                  <li
                    key={wish.id}
                    className={`px-2 py-3.5 transition-colors ${
                      wish.createdAt === 'Just now' ? 'bg-[#B89047]/12' : ''
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-display text-[1.15rem] font-semibold text-[#231A15]">
                        {wish.name}
                      </span>
                      <span className="font-ui text-[0.75rem] text-[#635449]">
                        {wish.attending === 'attending'
                          ? `Attending (${wish.guests})`
                          : 'Sending duas'}
                        {' · '}
                        {wish.createdAt}
                      </span>
                    </div>
                    <p className="font-ui mt-1 text-[0.875rem] leading-relaxed text-[#635449]">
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
