import { useCallback, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { INVITATION } from '../../constants/tokens';
import { scrollToSection } from '../../hooks/useLenisScroll';
import { JhumarStage } from '../canvas/JhumarStage';
import { GoldenMonogram } from '../interactive/GoldenMonogram';
import type { LightingMode } from '../video/PersistentCinemaLayer';

gsap.registerPlugin(useGSAP);

interface StageAOpeningProps {
  lighting: LightingMode;
  prefersReducedMotion: boolean;
}

/**
 * Stage 01 — Opening
 * Suspended 3D antique gold jhumar, couple's names, Wedding Reception overline,
 * reception date, interactive golden monogram, and discreet scroll indicator.
 */
export function StageAOpening({ lighting, prefersReducedMotion }: StageAOpeningProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion) return;

      gsap.from('.stage-a-reveal', {
        y: 16,
        opacity: 0,
        filter: 'blur(6px)',
        duration: 1.25,
        stagger: 0.14,
        delay: 0.2,
        ease: 'power3.out',
        clearProps: 'transform,opacity,filter',
      });

      gsap.from('.stage-a-divider', {
        scaleX: 0,
        duration: 1.0,
        delay: 0.65,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] },
  );

  const handleMonogramActivate = useCallback(() => {
    scrollToSection('stage-invitation', prefersReducedMotion);
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-label="Opening — Muhammed Sanoof N & Sifana M"
      className="relative z-10 flex min-h-[100dvh] w-full flex-col items-center justify-between px-5 pb-10 pt-10 text-center sm:px-10 sm:pb-12 sm:pt-12"
    >
      {/* Selective 3D R3F Jhumar suspended in upper-right architectural space */}
      <div className="pointer-events-auto absolute right-2 top-0 z-0 h-[24dvh] max-h-[260px] min-h-[150px] w-28 opacity-90 sm:right-12 sm:h-[32dvh] sm:w-48">
        <JhumarStage lighting={lighting} prefersReducedMotion={prefersReducedMotion} />
      </div>

      {/* Top Bismillah & Event Overline */}
      <header className="relative z-10 flex flex-col items-center gap-2.5 pt-2">
        <p
          dir="rtl"
          lang="ar"
          className="stage-a-reveal font-arabic text-[1.25rem] tracking-normal text-[#E3D1AD]/90 drop-shadow-[0_2px_10px_rgba(16,24,43,0.7)] sm:text-[1.45rem]"
        >
          {INVITATION.bismillahArabic}
        </p>
        <p className="stage-a-reveal font-ui text-[0.7rem] font-medium tracking-[0.28em] text-[#B58B51] uppercase drop-shadow-[0_2px_8px_rgba(16,24,43,0.75)]">
          {INVITATION.eventOverline}
        </p>
      </header>

      {/* Center Couple Names, Reception Date & Interactive Golden Monogram */}
      <div className="relative z-10 mx-auto flex max-w-[760px] flex-col items-center">
        <h1 className="stage-a-reveal font-editorial flex flex-col items-center gap-1 text-[clamp(2.3rem,6vw,4.5rem)] leading-[1.08] font-medium tracking-[0.015em] text-[#E3D1AD] drop-shadow-[0_4px_20px_rgba(16,24,43,0.65)]">
          <span>{INVITATION.groom}</span>
          <span className="text-champagne-foil my-1 text-[clamp(1.65rem,3.6vw,2.5rem)] font-normal italic">
            &amp;
          </span>
          <span>{INVITATION.bride}</span>
        </h1>

        <div
          aria-hidden="true"
          className="stage-a-divider my-5 h-px w-24 origin-center bg-gradient-to-r from-transparent via-[#B58B51]/85 to-transparent"
        />

        <p className="stage-a-reveal font-ui text-[0.76rem] font-medium tracking-[0.24em] text-[#E3D1AD]/90 uppercase">
          {INVITATION.dateDisplay}
        </p>

        <div className="stage-a-reveal mt-6">
          <GoldenMonogram
            onActivate={handleMonogramActivate}
            prefersReducedMotion={prefersReducedMotion}
          />
        </div>
      </div>

      {/* Discreet Scroll Indicator */}
      <div
        aria-hidden="true"
        className="stage-a-reveal relative z-10 flex flex-col items-center gap-2"
      >
        <span className="font-ui text-[0.62rem] tracking-[0.26em] text-[#C8B7B1]/80 uppercase">
          Scroll
        </span>
        <span className="scroll-hairline block h-7 w-px origin-top bg-gradient-to-b from-[#B58B51]/90 to-transparent" />
      </div>
    </section>
  );
}
