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
        { opacity: 0.92, duration: 1.6, ease: 'power2.out' },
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
        <CinematicSlot assetId="V01" active className="opacity-95" />
      </div>

      {/* Balanced Twilight Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 42%, rgba(38,52,74,0.16) 0%, rgba(16,24,43,0.66) 68%, rgba(16,24,43,0.96) 100%)',
        }}
      />

      {/* Seamless Bottom Dissolve into Stage B */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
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
        <p className="stage-a-reveal font-ui text-[0.7rem] font-medium tracking-[0.32em] text-[#B58B51] uppercase">
          {INVITATION.eventOverline}
        </p>
      </header>

      {/* Center Editorial Hierarchy — Couple Names & Concise Invitation */}
      <div className="relative z-10 mx-auto flex max-w-[760px] flex-col items-center">
        <h1 className="stage-a-reveal font-editorial flex flex-col items-center gap-1 text-[clamp(2rem,5.4vw,4rem)] leading-[1.06] font-normal tracking-[0.06em] text-[#E3D1AD] uppercase">
          <span className="whitespace-nowrap">{INVITATION.groom}</span>
          <span className="text-champagne-foil my-1 font-prose text-[clamp(1.5rem,3.6vw,2.3rem)] italic lowercase">
            &amp;
          </span>
          <span className="whitespace-nowrap">{INVITATION.bride}</span>
        </h1>

        <div
          aria-hidden="true"
          className="stage-a-reveal my-6 flex w-36 items-center gap-3"
        >
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#B58B51]" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#B58B51]" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#B58B51]" />
        </div>

        <p className="stage-a-reveal font-prose max-w-[42ch] text-[1.05rem] leading-relaxed text-[#E3D1AD]/90 sm:text-[1.18rem]">
          {INVITATION.invitationLine}
        </p>

        <p className="stage-a-reveal font-ui mt-4 text-[0.74rem] font-medium tracking-[0.26em] text-[#B58B51] uppercase">
          {INVITATION.dateDisplay}
        </p>
      </div>

      {/* Discreet Scroll Indicator */}
      <div
        aria-hidden="true"
        className="stage-a-reveal relative z-10 flex flex-col items-center gap-2"
      >
        <span className="font-ui text-[0.62rem] tracking-[0.28em] text-[#C8B7B1]/75 uppercase">
          Scroll
        </span>
        <span className="h-7 w-px bg-gradient-to-b from-[#B58B51]/80 to-transparent" />
      </div>
    </section>
  );
}
