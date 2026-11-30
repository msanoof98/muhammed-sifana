import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { INVITATION } from '../../constants/tokens';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface StageBFamilyProps {
  prefersReducedMotion: boolean;
}

/**
 * Stage 02 — Family Invitation
 * Exact 8-item sequence: parents, Bismi Manzil address, single invitation sentence,
 * groom & lineage, ampersand, and bride & lineage.
 */
export function StageBFamily({ prefersReducedMotion }: StageBFamilyProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion) return;

      gsap.from('.stage-b-reveal', {
        y: 18,
        opacity: 0,
        filter: 'blur(5px)',
        duration: 1.0,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity,filter',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });

      gsap.from('.stage-b-divider', {
        scaleX: 0,
        duration: 0.9,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 74%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] },
  );

  return (
    <section
      id="stage-invitation"
      ref={sectionRef}
      aria-label="Family Invitation"
      className="relative z-10 flex min-h-[100dvh] w-full flex-col items-center justify-center px-6 py-24 text-center sm:px-10 sm:py-28"
    >
      {/* Subtle Centered Reading Backing — seamless edge-free fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 65% at 50% 50%, rgba(16,24,43,0.68) 0%, rgba(16,24,43,0.34) 52%, rgba(16,24,43,0) 82%)',
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-[740px] flex-col items-center">
        {/* 1 & 2. Parents & Address */}
        <div className="stage-b-reveal flex flex-col items-center">
          <p className="font-editorial text-[1.24rem] leading-[1.45] font-medium text-[#E3D1AD] sm:text-[1.42rem]">
            {INVITATION.hosts}
          </p>
          <p className="font-editorial mt-1.5 text-[1.04rem] leading-[1.55] font-normal text-[#C8B7B1] sm:text-[1.14rem]">
            {INVITATION.hostsAddress}
          </p>
        </div>

        {/* Self-drawing Gold Hairline */}
        <div
          aria-hidden="true"
          className="stage-b-divider my-6 h-px w-16 origin-center bg-gradient-to-r from-transparent via-[#B58B51]/75 to-transparent"
        />

        {/* 3. Complete Invitation Sentence (displayed once) */}
        <p className="stage-b-reveal font-editorial max-w-[44ch] text-[1.15rem] leading-[1.68] font-normal text-[#E3D1AD]/95 sm:text-[1.28rem]">
          {INVITATION.invitationLine}
        </p>

        {/* 4 & 5. Groom + Lineage */}
        <div className="stage-b-reveal mt-9 flex flex-col items-center">
          <h2 className="font-editorial text-[clamp(2rem,5.2vw,3.5rem)] leading-[1.1] font-medium tracking-[0.015em] text-[#E3D1AD]">
            {INVITATION.groom}
          </h2>
          <p className="font-editorial mt-2.5 max-w-[48ch] text-[1rem] leading-[1.65] font-normal text-[#C8B7B1] sm:text-[1.1rem]">
            {INVITATION.groomLineage}
          </p>
        </div>

        {/* 6. Ampersand */}
        <span
          aria-hidden="true"
          className="stage-b-reveal text-champagne-foil font-editorial my-4 text-[clamp(1.75rem,3.8vw,2.5rem)] font-normal italic"
        >
          &amp;
        </span>

        {/* 7 & 8. Bride + Lineage */}
        <div className="stage-b-reveal flex flex-col items-center">
          <h2 className="font-editorial text-[clamp(2rem,5.2vw,3.5rem)] leading-[1.1] font-medium tracking-[0.015em] text-[#E3D1AD]">
            {INVITATION.bride}
          </h2>
          <p className="font-editorial mt-2.5 max-w-[48ch] text-[1rem] leading-[1.65] font-medium text-[#E3D1AD]/90 sm:text-[1.1rem]">
            {INVITATION.brideLineage}
          </p>
        </div>
      </div>
    </section>
  );
}
