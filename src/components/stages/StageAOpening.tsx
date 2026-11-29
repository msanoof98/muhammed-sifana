import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { INVITATION } from '../../constants/tokens';

gsap.registerPlugin(useGSAP);

interface StageAOpeningProps {
  prefersReducedMotion: boolean;
}

/**
 * Stage A — Opening
 * Couple's names, Wedding Reception overline, reception date, and discreet scroll indicator
 * floating cleanly over the persistent continuous cinema layer.
 */
export function StageAOpening({ prefersReducedMotion }: StageAOpeningProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion) return;

      gsap.from('.stage-a-reveal', {
        y: 16,
        opacity: 0,
        filter: 'blur(6px)',
        duration: 1.25,
        stagger: 0.16,
        delay: 0.25,
        ease: 'power3.out',
        clearProps: 'transform,opacity,filter',
      });
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] },
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Opening — Muhammed Sanoof N & Sifana M"
      className="relative z-10 flex min-h-[100dvh] w-full flex-col items-center justify-between px-5 pb-10 pt-12 text-center sm:px-10 sm:pb-12 sm:pt-14"
    >
      {/* Top Bismillah & Event Overline */}
      <header className="flex flex-col items-center gap-3">
        <p
          dir="rtl"
          lang="ar"
          className="stage-a-reveal font-arabic text-[1.25rem] tracking-normal text-[#E3D1AD]/90 sm:text-[1.45rem]"
        >
          {INVITATION.bismillahArabic}
        </p>
        <p className="stage-a-reveal font-ui text-[0.7rem] font-medium tracking-[0.28em] text-[#B58B51] uppercase">
          {INVITATION.eventOverline}
        </p>
      </header>

      {/* Center Couple Names & Reception Date */}
      <div className="mx-auto flex max-w-[760px] flex-col items-center">
        <h1 className="stage-a-reveal font-editorial flex flex-col items-center gap-1 text-[clamp(2.35rem,6vw,4.5rem)] leading-[1.08] font-medium tracking-[0.015em] text-[#E3D1AD]">
          <span>{INVITATION.groom}</span>
          <span className="text-champagne-foil my-1.5 text-[clamp(1.7rem,3.8vw,2.6rem)] font-normal italic">
            &amp;
          </span>
          <span>{INVITATION.bride}</span>
        </h1>

        <div
          aria-hidden="true"
          className="stage-a-reveal my-6 h-px w-20 bg-gradient-to-r from-transparent via-[#B58B51]/80 to-transparent"
        />

        <p className="stage-a-reveal font-ui text-[0.76rem] font-medium tracking-[0.24em] text-[#E3D1AD]/90 uppercase">
          {INVITATION.dateDisplay}
        </p>
      </div>

      {/* Discreet Scroll Indicator */}
      <div
        aria-hidden="true"
        className="stage-a-reveal flex flex-col items-center gap-2"
      >
        <span className="font-ui text-[0.62rem] tracking-[0.26em] text-[#C8B7B1]/80 uppercase">
          Scroll
        </span>
        <span className="scroll-hairline block h-7 w-px origin-top bg-gradient-to-b from-[#B58B51]/90 to-transparent" />
      </div>
    </section>
  );
}
