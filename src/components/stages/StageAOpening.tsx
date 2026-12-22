import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ChevronDown } from 'lucide-react';
import { INVITATION } from '../../constants/tokens';
import { GoldenMonogram } from '../interactive/GoldenMonogram';
import type { LightingMode } from '../video/PersistentCinemaLayer';

gsap.registerPlugin(useGSAP);

interface StageAOpeningProps {
  lighting: LightingMode;
  prefersReducedMotion: boolean;
  onEnterInvitation: () => void;
}

/**
 * Chapter 1 — Opening Hero
 * Exterior twilight palace scene with Bismillah, couple names, reception date,
 * interactive M·S seal ("Tap to Enter"), delicate Mughal filigree, and downward chevron cue.
 */
export function StageAOpening({
  lighting,
  prefersReducedMotion,
  onEnterInvitation,
}: StageAOpeningProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion) return;

      gsap.from('.stage-a-reveal', {
        y: 16,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        delay: 0.15,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.stage-a-divider', {
        scaleX: 0,
        duration: 0.9,
        delay: 0.55,
        ease: 'power2.out',
        clearProps: 'transform',
      });

      gsap.from('.filigree-stroke', {
        strokeDashoffset: 120,
        opacity: 0,
        duration: 1.5,
        stagger: 0.12,
        delay: 0.3,
        ease: 'power2.out',
        clearProps: 'opacity',
      });
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] },
  );

  const bloomGradient =
    lighting === 'golden'
      ? 'radial-gradient(ellipse 65% 55% at 50% 48%, rgba(227,209,173,0.16) 0%, rgba(200,164,93,0.08) 45%, transparent 75%)'
      : lighting === 'moonlight'
        ? 'radial-gradient(ellipse 65% 55% at 50% 48%, rgba(200,183,177,0.12) 0%, rgba(101,115,140,0.07) 45%, transparent 75%)'
        : 'radial-gradient(ellipse 65% 55% at 50% 48%, rgba(200,164,93,0.13) 0%, rgba(6,10,16,0.05) 50%, transparent 75%)';

  return (
    <section
      ref={sectionRef}
      data-chapter="0"
      aria-label="Opening — Muhammed Sanoof N & Sifana M"
      className="relative z-10 flex min-h-[100dvh] w-full flex-col items-center justify-between px-5 pb-20 pt-10 text-center sm:px-10 sm:pb-11 sm:pt-12"
    >
      {/* Delicate Mughal Arch & Corner Filigree Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 z-0 sm:inset-8"
      >
        <svg className="absolute left-0 top-0 h-12 w-12 text-[#C8A45D]/45 sm:h-16 sm:w-16" viewBox="0 0 64 64" fill="none">
          <path
            d="M2 44V10C2 5.58 5.58 2 10 2H44"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeDasharray="120"
            className="filigree-stroke"
          />
          <path
            d="M8 28V12C8 9.79 9.79 8 12 8H28"
            stroke="currentColor"
            strokeWidth="0.6"
            strokeOpacity="0.6"
            strokeDasharray="120"
            className="filigree-stroke"
          />
        </svg>

        <svg className="absolute right-0 top-0 h-12 w-12 text-[#C8A45D]/45 sm:h-16 sm:w-16" viewBox="0 0 64 64" fill="none">
          <path
            d="M62 44V10C62 5.58 58.42 2 54 2H20"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeDasharray="120"
            className="filigree-stroke"
          />
          <path
            d="M56 28V12C56 9.79 54.21 8 52 8H36"
            stroke="currentColor"
            strokeWidth="0.6"
            strokeOpacity="0.6"
            strokeDasharray="120"
            className="filigree-stroke"
          />
        </svg>

        <svg className="absolute bottom-0 left-0 h-12 w-12 text-[#C8A45D]/35 sm:h-16 sm:w-16" viewBox="0 0 64 64" fill="none">
          <path
            d="M2 20V54C2 58.42 5.58 62 10 62H44"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeDasharray="120"
            className="filigree-stroke"
          />
        </svg>

        <svg className="absolute bottom-0 right-0 h-12 w-12 text-[#C8A45D]/35 sm:h-16 sm:w-16" viewBox="0 0 64 64" fill="none">
          <path
            d="M62 20V54C62 58.42 58.42 62 54 62H20"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeDasharray="120"
            className="filigree-stroke"
          />
        </svg>

        <svg
          className="absolute left-1/2 top-0 hidden h-8 w-56 -translate-x-1/2 text-[#C8A45D]/35 sm:block"
          viewBox="0 0 224 32"
          fill="none"
        >
          <path
            d="M12 28C48 28 84 18 112 4C140 18 176 28 212 28"
            stroke="currentColor"
            strokeWidth="0.8"
            strokeDasharray="240"
            className="filigree-stroke"
          />
        </svg>
      </div>

      {/* Top Bismillah & Event Overline with subtle contrast scrim */}
      <header
        className="relative z-10 flex flex-col items-center gap-2.5 pt-2"
        style={{ textShadow: '0 2px 14px rgba(6, 10, 16, 0.9)' }}
      >
        <p
          dir="rtl"
          lang="ar"
          className="stage-a-reveal font-arabic text-[1.3rem] tracking-normal text-[#E3D1AD] sm:text-[1.5rem]"
        >
          {INVITATION.bismillahArabic}
        </p>
        <p className="stage-a-reveal font-ui text-[0.7rem] font-medium tracking-[0.28em] text-[#C8A45D] uppercase">
          {INVITATION.eventOverline}
        </p>
      </header>

      {/* Center Couple Names, Lantern Bloom, Reception Date & Interactive M·S Seal */}
      <div
        className="relative z-10 mx-auto flex max-w-[760px] flex-col items-center"
        style={{ textShadow: '0 2px 16px rgba(6, 10, 16, 0.85)' }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-16 -inset-y-12 transition-all duration-700"
          style={{ background: bloomGradient }}
        />

        <h1 className="stage-a-reveal font-editorial relative flex flex-col items-center gap-1 text-[clamp(2.3rem,6vw,4.5rem)] leading-[1.08] font-medium tracking-[0.015em] text-[#E3D1AD]">
          <span>{INVITATION.groom}</span>
          <span className="text-champagne-foil my-1 text-[clamp(1.65rem,3.6vw,2.5rem)] font-normal italic">
            &amp;
          </span>
          <span>{INVITATION.bride}</span>
        </h1>

        <div
          aria-hidden="true"
          className="stage-a-divider relative my-5 h-px w-24 origin-center bg-gradient-to-r from-transparent via-[#C8A45D]/85 to-transparent"
        />

        <p className="stage-a-reveal font-ui relative text-[0.76rem] font-medium tracking-[0.24em] text-[#E3D1AD]/95 uppercase">
          {INVITATION.dateDisplay}
        </p>

        <div className="stage-a-reveal relative mt-6">
          <GoldenMonogram
            onActivate={onEnterInvitation}
            prefersReducedMotion={prefersReducedMotion}
          />
        </div>
      </div>

      {/* Subtle Animated Downward Chevron Cue */}
      <div
        aria-hidden="true"
        className="stage-a-reveal relative z-10 flex flex-col items-center gap-1"
      >
        <span className="font-ui text-[0.62rem] tracking-[0.26em] text-[#E3D1AD]/85 uppercase drop-shadow-[0_1px_6px_rgba(6,10,16,0.9)]">
          Scroll
        </span>
        <ChevronDown
          className={`h-4 w-4 text-[#C8A45D]/90 ${
            prefersReducedMotion ? '' : 'animate-bounce'
          }`}
          strokeWidth={1.4}
        />
      </div>
    </section>
  );
}
