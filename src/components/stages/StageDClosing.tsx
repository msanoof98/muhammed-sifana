import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { INVITATION } from '../../constants/tokens';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface StageDClosingProps {
  prefersReducedMotion: boolean;
}

/**
 * Stage 04 — Closing
 * Quranic quotation, quiet blessing, and final couple signature.
 * Deliberately excludes RSVP and digital guestbook functionality.
 */
export function StageDClosing({ prefersReducedMotion }: StageDClosingProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion) return;

      gsap.from('.stage-d-reveal', {
        y: 16,
        opacity: 0,
        filter: 'blur(4px)',
        duration: 1.0,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity,filter',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.stage-d-divider', {
        scaleX: 0,
        duration: 0.9,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] },
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Closing Blessing"
      className="relative z-10 flex min-h-[74dvh] w-full flex-col items-center justify-center px-6 pb-28 pt-20 text-center sm:px-10 sm:pb-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 65% at 50% 50%, rgba(16,24,43,0.68) 0%, rgba(16,24,43,0.34) 52%, rgba(16,24,43,0) 82%)',
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-[660px] flex-col items-center">
        <blockquote className="stage-d-reveal font-editorial text-[clamp(1.45rem,3.6vw,2.15rem)] leading-[1.48] font-normal italic text-[#E3D1AD]">
          {INVITATION.quranVerse}
        </blockquote>
        <p className="stage-d-reveal font-ui mt-3 text-[0.7rem] font-medium tracking-[0.24em] text-[#B58B51] uppercase">
          {INVITATION.quranRef}
        </p>

        <div
          aria-hidden="true"
          className="stage-d-divider my-8 h-px w-20 origin-center bg-gradient-to-r from-transparent via-[#B58B51]/80 to-transparent"
        />

        <p className="stage-d-reveal font-editorial max-w-[40ch] text-[1.1rem] leading-[1.65] text-[#C8B7B1] sm:text-[1.2rem]">
          {INVITATION.closingMessage}
        </p>

        <p className="stage-d-reveal font-editorial mt-8 text-[clamp(1.55rem,3.8vw,2.35rem)] font-medium tracking-[0.02em] text-[#E3D1AD]">
          {INVITATION.groom} <span className="text-champagne-foil italic">&amp;</span> {INVITATION.bride}
        </p>

        <p className="stage-d-reveal font-ui mt-3 text-[0.68rem] tracking-[0.22em] text-[#E3D1AD]/85 uppercase drop-shadow-[0_1px_6px_rgba(16,24,43,0.85)]">
          Palakkad · {INVITATION.dateDisplay}
        </p>
      </div>
    </section>
  );
}
