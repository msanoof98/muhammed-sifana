import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Volume2, VolumeX } from 'lucide-react';
import { EVENT_DATA } from '../data/eventData';

gsap.registerPlugin(useGSAP);

interface SunlitHeroProps {
  doorsOpening: boolean;
  prefersReducedMotion: boolean;
  audioPlaying: boolean;
  onToggleAudio: () => void;
}

const MOTES = [
  { left: '14%', top: '68%', size: 5, dur: '7s', delay: '0s' },
  { left: '28%', top: '76%', size: 4, dur: '9s', delay: '1.2s' },
  { left: '46%', top: '62%', size: 6, dur: '8s', delay: '0.6s' },
  { left: '66%', top: '74%', size: 4, dur: '10s', delay: '2.1s' },
  { left: '82%', top: '64%', size: 5, dur: '7.5s', delay: '1.5s' },
  { left: '36%', top: '84%', size: 5, dur: '8.5s', delay: '3s' },
];

/**
 * Act II — Full-Bleed Sunlit Hero (Zero Boxes)
 * Directly over /art/courtyard_hero.webp with seamless bottom fade into #F5EFE6.
 */
export function SunlitHero({
  doorsOpening,
  prefersReducedMotion,
  audioPlaying,
  onToggleAudio,
}: SunlitHeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!doorsOpening || prefersReducedMotion) return;

      // Stepping into the courtyard push-in
      gsap.fromTo(
        bgRef.current,
        { scale: 1.08 },
        {
          scale: 1,
          duration: 2.1,
          ease: 'power3.out',
        },
      );

      const items = gsap.utils.toArray<HTMLElement>('.hero-editorial');
      gsap.fromTo(
        items,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.0,
          delay: 0.75,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        },
      );
    },
    { scope: heroRef, dependencies: [doorsOpening, prefersReducedMotion] },
  );

  return (
    <section
      ref={heroRef}
      aria-label="Wedding Reception Hero"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-5 pb-16 pt-20 text-center sm:px-10"
    >
      {/* Full-bleed Sunlit Courtyard Architectural Plate (mobile 9:16 + desktop 16:9) */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div
          className="h-full w-full bg-cover bg-center md:hidden"
          style={{ backgroundImage: 'url("/art/courtyard_hero.webp")' }}
        />
        <div
          className="hidden h-full w-full bg-cover bg-center md:block"
          style={{ backgroundImage: 'url("/art/courtyard_hero_desktop.webp")' }}
        />
      </div>

      {/* Radial golden-hour readability halo + seamless bottom fade into #F5EFE6 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, rgba(250,247,242,0.82) 0%, rgba(250,247,242,0.34) 58%, rgba(245,239,230,0.68) 88%, #F5EFE6 100%), linear-gradient(180deg, transparent 68%, #F5EFE6 100%)',
        }}
      />

      {/* Subtle CSS floating golden dust motes */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {MOTES.map((m, idx) => (
            <span
              key={idx}
              className="gold-mote"
              style={{
                left: m.left,
                top: m.top,
                width: `${m.size}px`,
                height: `${m.size}px`,
                animationDuration: m.dur,
                animationDelay: m.delay,
              }}
            />
          ))}
        </div>
      )}

      {/* Minimal Bottom-Right Ambient Audio Toggle (shown after doors open so it never collides with SECS) */}
      {doorsOpening && (
        <button
          type="button"
          onClick={onToggleAudio}
          aria-label={audioPlaying ? 'Mute ambient soundscape' : 'Play ambient soundscape'}
          aria-pressed={audioPlaying}
          className="fixed bottom-4 right-4 z-30 inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-[#B89047]/50 bg-[#FAF7F2]/90 text-[#231A15] shadow-sm backdrop-blur-sm transition-colors duration-200 hover:border-[#B89047] sm:bottom-6 sm:right-6"
        >
          {audioPlaying ? (
            <Volume2 className="h-4 w-4 text-[#B89047]" />
          ) : (
            <VolumeX className="h-4 w-4 text-[#635449]" />
          )}
        </button>
      )}

      {/* Borderless Editorial Typography */}
      <div className="relative z-10 mx-auto flex max-w-[540px] flex-col items-center">
        <p
          className="hero-editorial font-arabic text-[clamp(1.75rem,5vw,2.5rem)] leading-[1.45] text-[#231A15]"
          dir="rtl"
          lang="ar"
        >
          {EVENT_DATA.bismillahArabic}
        </p>
        <p className="hero-editorial font-ui mt-1.5 text-[0.8125rem] text-[#635449] sm:text-[0.875rem]">
          {EVENT_DATA.bismillahTranslation}
        </p>

        <p className="hero-editorial font-ceremonial mt-8 text-[0.875rem] font-medium tracking-[0.26em] text-[#B89047] uppercase sm:text-[0.95rem]">
          {EVENT_DATA.title}
        </p>

        <p className="hero-editorial font-ui mt-3 max-w-[34ch] text-[0.9375rem] leading-relaxed text-[#635449] sm:text-[1rem]">
          {EVENT_DATA.invitationCopy}
        </p>

        {/* Strict 3-line stacked Couple Names (zero orphan wraps) */}
        <h1 className="hero-editorial font-display mt-6 flex flex-col items-center gap-0.5 text-[clamp(2.35rem,7.2vw,4rem)] leading-[1.02] font-semibold tracking-[-0.02em] text-[#231A15]">
          <span className="whitespace-nowrap">{EVENT_DATA.groom}</span>
          <span className="my-1 text-[clamp(1.5rem,4vw,2.2rem)] italic font-normal text-[#B89047]">
            &amp;
          </span>
          <span className="whitespace-nowrap">{EVENT_DATA.bride}</span>
        </h1>

        {/* Tapered Gold Hairline */}
        <div aria-hidden="true" className="hero-editorial my-7 flex w-40 items-center gap-3">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#B89047]" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#B89047]" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#B89047]" />
        </div>

        <p className="hero-editorial font-display text-[clamp(1.05rem,2.6vw,1.25rem)] italic text-[#231A15]">
          {EVENT_DATA.quranVerse} — 78:8
        </p>

        {/* Subtle Scroll Indicator */}
        <div
          aria-hidden="true"
          className="hero-editorial mt-10 flex flex-col items-center gap-2 text-[#635449]"
        >
          <span className="h-8 w-px bg-[#B89047]/70 scroll-cue-line" />
        </div>
      </div>
    </section>
  );
}
