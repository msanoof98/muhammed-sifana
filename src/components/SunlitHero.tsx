import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { EVENT_DATA } from '../data/eventData';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface SunlitHeroProps {
  doorsOpening: boolean;
  prefersReducedMotion: boolean;
}

/**
 * Scene 1 — Full-Bleed Sunlit Colonnade Hero
 * Hero calligraphy & names stay opacity: 0 until doors are ~70% open,
 * then reveal with staggered mask-reveal animations as courtyard dollies forward (1.0 -> 1.16).
 */
export function SunlitHero({
  doorsOpening,
  prefersReducedMotion,
}: SunlitHeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const bloomRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!doorsOpening) return;

      if (prefersReducedMotion) {
        gsap.set('.hero-editorial', { opacity: 1, y: 0 });
        return;
      }

      // Courtyard dolly forward (1.0 -> 1.16) + warm sunlight bloom
      gsap.fromTo(
        bgRef.current,
        { scale: 1.0 },
        {
          scale: 1.16,
          duration: 2.3,
          ease: 'power2.out',
        },
      );

      gsap.fromTo(
        bloomRef.current,
        { opacity: 0.55 },
        { opacity: 0.14, duration: 2.0, ease: 'power2.out' },
      );

      // Reveal text ONLY after doors are ~70% open (~1.25s)
      const items = gsap.utils.toArray<HTMLElement>('.hero-editorial');
      gsap.fromTo(
        items,
        { y: 22, opacity: 0, clipPath: 'inset(0 0 100% 0)' },
        {
          y: 0,
          opacity: 1,
          clipPath: 'inset(0 0 0% 0)',
          duration: 1.05,
          delay: 1.25,
          stagger: 0.11,
          ease: 'power3.out',
          clearProps: 'transform,opacity,clipPath',
        },
      );

      // Multi-layer scroll parallax
      gsap.to(bgRef.current, {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    },
    { scope: heroRef, dependencies: [doorsOpening, prefersReducedMotion] },
  );

  return (
    <section
      ref={heroRef}
      aria-label="Wedding Reception Hero"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-5 pb-16 pt-20 text-center sm:px-10"
    >
      {/* Scene 1 Architectural Plate (mobile 9:16 + desktop 16:9) */}
      <div ref={bgRef} aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="h-full w-full bg-cover bg-center md:hidden"
          style={{ backgroundImage: 'url("/art/courtyard_hero.webp")' }}
        />
        <div
          className="hidden h-full w-full bg-cover bg-center md:block"
          style={{ backgroundImage: 'url("/art/courtyard_hero_desktop.webp")' }}
        />
      </div>

      {/* Volumetric Diagonal Golden-Hour Sunbeams */}
      <div
        aria-hidden="true"
        className="volumetric-sunbeams pointer-events-none absolute inset-0"
      />

      {/* Sunlight Bloom & Radial Readability Halo */}
      <div
        ref={bloomRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#FFF5DF] opacity-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, rgba(250,247,242,0.82) 0%, rgba(250,247,242,0.30) 58%, rgba(245,239,230,0.65) 90%, rgba(245,239,230,0.92) 100%)',
        }}
      />

      {/* Editorial Typography (hidden until doors are 70% open) */}
      <div className="relative z-10 mx-auto flex max-w-[540px] flex-col items-center">
        <p
          className={`hero-editorial font-arabic text-[clamp(1.75rem,5vw,2.55rem)] leading-[1.45] text-[#231A15] ${
            doorsOpening ? '' : 'opacity-0'
          }`}
          dir="rtl"
          lang="ar"
        >
          {EVENT_DATA.bismillahArabic}
        </p>
        <p
          className={`hero-editorial font-ui mt-1.5 text-[0.8125rem] text-[#635449] sm:text-[0.875rem] ${
            doorsOpening ? '' : 'opacity-0'
          }`}
        >
          {EVENT_DATA.bismillahTranslation}
        </p>

        <p
          className={`hero-editorial gold-foil-heading font-ceremonial mt-8 text-[0.875rem] font-semibold tracking-[0.26em] uppercase sm:text-[0.95rem] ${
            doorsOpening ? '' : 'opacity-0'
          }`}
        >
          {EVENT_DATA.title}
        </p>

        <p
          className={`hero-editorial font-ui mt-3 max-w-[34ch] text-[0.9375rem] leading-relaxed text-[#635449] sm:text-[1rem] ${
            doorsOpening ? '' : 'opacity-0'
          }`}
        >
          {EVENT_DATA.invitationCopy}
        </p>

        {/* Strict 3-line stacked Couple Names */}
        <h1
          className={`hero-editorial font-display mt-6 flex flex-col items-center gap-0.5 text-[clamp(2.35rem,7.2vw,4rem)] leading-[1.02] font-semibold tracking-[-0.02em] text-[#231A15] ${
            doorsOpening ? '' : 'opacity-0'
          }`}
        >
          <span className="whitespace-nowrap">{EVENT_DATA.groom}</span>
          <span className="gold-foil-heading my-1 text-[clamp(1.5rem,4vw,2.2rem)] italic font-normal">
            &amp;
          </span>
          <span className="whitespace-nowrap">{EVENT_DATA.bride}</span>
        </h1>

        {/* Tapered Gold Hairline */}
        <div
          aria-hidden="true"
          className={`hero-editorial my-7 flex w-40 items-center gap-3 ${
            doorsOpening ? '' : 'opacity-0'
          }`}
        >
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#B89047]" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#B89047]" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#B89047]" />
        </div>

        <p
          className={`hero-editorial font-display text-[clamp(1.05rem,2.6vw,1.25rem)] italic text-[#231A15] ${
            doorsOpening ? '' : 'opacity-0'
          }`}
        >
          {EVENT_DATA.quranVerse} — 78:8
        </p>
      </div>
    </section>
  );
}
