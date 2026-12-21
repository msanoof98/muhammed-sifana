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
 * Quiet Closing Signature
 * Concludes Chapter 3 over the chandelier hall with the couple's closing message and signature.
 */
export function StageDClosing({ prefersReducedMotion }: StageDClosingProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion) return;

      gsap.from('.stage-d-reveal', {
        y: 12,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.stage-d-divider', {
        scaleX: 0,
        duration: 0.85,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] },
  );

  return (
    <section
      ref={sectionRef}
      data-chapter="2"
      aria-label="Closing Blessing"
      className="relative z-10 flex w-full flex-col items-center justify-center px-6 pb-24 pt-10 text-center sm:px-10 sm:pb-28 sm:pt-14"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(6, 10, 16, 0.72) 0%, rgba(6, 10, 16, 0.35) 55%, transparent 85%)',
        }}
      />

      <div
        className="relative z-10 mx-auto flex max-w-[660px] flex-col items-center"
        style={{ textShadow: '0 2px 14px rgba(6, 10, 16, 0.85)' }}
      >
        <div
          aria-hidden="true"
          className="stage-d-divider mb-8 h-px w-20 origin-center bg-gradient-to-r from-transparent via-[#C8A45D]/70 to-transparent"
        />

        <p className="stage-d-reveal font-editorial max-w-[40ch] text-[1.12rem] leading-[1.68] text-[#E3D1AD]/90 sm:text-[1.22rem]">
          {INVITATION.closingMessage}
        </p>

        <p className="stage-d-reveal font-editorial mt-7 text-[clamp(1.55rem,3.8vw,2.35rem)] font-medium tracking-[0.02em] text-[#E3D1AD]">
          {INVITATION.groom} <span className="text-champagne-foil italic">&amp;</span> {INVITATION.bride}
        </p>

        <p className="stage-d-reveal font-ui mt-3 text-[0.68rem] tracking-[0.22em] text-[#E3D1AD]/85 uppercase">
          Palakkad · {INVITATION.dateDisplay}
        </p>
      </div>
    </section>
  );
}
