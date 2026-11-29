import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { INVITATION } from '../../constants/tokens';
import { CinematicSlot } from '../video/CinematicSlot';

gsap.registerPlugin(useGSAP);

interface StageAOpeningProps {
  prefersReducedMotion: boolean;
}

/**
 * Stage A — Cinematic Opening
 * Full-screen blue-hour palace establishing footage (V01) with slow editorial
 * typography reveal, subtle gold accent, and a discreet scroll indicator.
 */
export function StageAOpening({ prefersReducedMotion }: StageAOpeningProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion) return;

      gsap.fromTo(
        '.stage-a-video',
        { opacity: 0 },
        { opacity: 1, duration: 1.6, ease: 'power2.out' },
      );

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
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-between overflow-hidden bg-[#10182B] px-5 pb-10 pt-12 text-center sm:px-10 sm:pb-12 sm:pt-14"
    >
      {/* Full-Screen Palace Establishing Video (V01 — 16:9 desktop / 9:16 mobile) */}
      <div className="stage-a-video pointer-events-none absolute inset-0">
        <CinematicSlot assetId="V01" active />
      </div>

      {/* Balanced Twilight Vignette — preserves palace highlight & shadow detail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 44%, rgba(16,24,43,0.14) 0%, rgba(16,24,43,0.52) 66%, rgba(16,24,43,0.88) 100%)',
        }}
      />

      {/* Seamless Bottom Dissolve into Stage B */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
        style={{
          background: 'linear-gradient(180deg, rgba(16,24,43,0) 0%, #10182B 100%)',
        }}
      />

      {/* Top Subtle Bismillah & Event Overline */}
      <header className="relative z-10 flex flex-col items-center gap-3">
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

      {/* Center Editorial Hierarchy — Couple Names & Concise Invitation */}
      <div className="relative z-10 mx-auto flex max-w-[760px] flex-col items-center">
        <h1 className="stage-a-reveal font-editorial flex flex-col items-center gap-1 text-[clamp(2.25rem,5.8vw,4.35rem)] leading-[1.08] font-medium tracking-[0.015em] text-[#E3D1AD]">
          <span>{INVITATION.groom}</span>
          <span className="text-champagne-foil my-1 text-[clamp(1.65rem,3.8vw,2.5rem)] font-normal italic">
            &amp;
          </span>
          <span>{INVITATION.bride}</span>
        </h1>

        <div
          aria-hidden="true"
          className="stage-a-reveal my-6 h-px w-24 bg-gradient-to-r from-transparent via-[#B58B51]/80 to-transparent"
        />

        <p className="stage-a-reveal font-editorial max-w-[40ch] text-[1.125rem] leading-[1.6] font-normal text-[#E3D1AD]/95 sm:text-[1.25rem]">
          {INVITATION.invitationLine}
        </p>

        <p className="stage-a-reveal font-ui mt-4 text-[0.74rem] font-medium tracking-[0.22em] text-[#B58B51] uppercase">
          {INVITATION.dateDisplay}
        </p>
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
