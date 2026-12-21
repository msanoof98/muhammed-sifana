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
 * Chapter 2 — Family Invitation & Quranic Verse
 * Floats over the intimate crimson rose & brass fanoos lantern scene,
 * framed with a razor-thin antique-gold hairline border and generous vertical breathing room.
 */
export function StageBFamily({ prefersReducedMotion }: StageBFamilyProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion) return;

      gsap.from('.stage-b-reveal', {
        y: 16,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      gsap.from('.stage-b-divider', {
        scaleX: 0,
        duration: 0.85,
        ease: 'power2.out',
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
      id="stage-invitation"
      ref={sectionRef}
      data-chapter="1"
      aria-label="Family Invitation & Quranic Verse"
      className="relative z-10 flex w-full flex-col items-center justify-center px-5 py-16 text-center sm:px-10 sm:py-24"
    >
      {/* Feathered Radial Dark Scrim behind Family Invitation */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(6, 9, 15, 0.72) 0%, rgba(6, 9, 15, 0.35) 58%, transparent 85%)',
        }}
      />

      {/* Organic Soft-Edged Family Invitation Container */}
      <div
        className="relative z-10 mx-auto flex w-full max-w-[740px] flex-col items-center rounded-2xl px-6 py-12 sm:px-12 sm:py-16"
        style={{
          textShadow: '0 2px 14px rgba(6, 10, 16, 0.85)',
        }}
      >
        {/* Vertically-Masked Soft Antique-Gold Hairline Border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl"
          style={{
            border: '1px solid rgba(200, 164, 93, 0.18)',
            maskImage:
              'linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)',
          }}
        />
        {/* 1 & 2. Parents & Address */}
        <div className="stage-b-reveal flex flex-col items-center">
          <p className="font-editorial text-[1.24rem] leading-[1.45] font-medium text-[#E3D1AD] sm:text-[1.44rem]">
            {INVITATION.hosts}
          </p>
          <p className="font-editorial mt-2 text-[1.04rem] leading-[1.55] font-normal text-[#C8B7B1] sm:text-[1.14rem]">
            {INVITATION.hostsAddress}
          </p>
        </div>

        {/* Self-drawing Gold Hairline */}
        <div
          aria-hidden="true"
          className="stage-b-divider my-7 h-px w-20 origin-center bg-gradient-to-r from-transparent via-[#C8A45D]/70 to-transparent"
        />

        {/* 3. Complete Invitation Sentence (displayed once) */}
        <p className="stage-b-reveal font-editorial max-w-[44ch] text-[1.16rem] leading-[1.7] font-normal text-[#E3D1AD]/95 sm:text-[1.28rem]">
          {INVITATION.invitationLine}
        </p>

        {/* 4 & 5. Groom + Lineage */}
        <div className="stage-b-reveal mt-10 flex flex-col items-center sm:mt-12">
          <h2 className="font-editorial text-[clamp(2rem,5.2vw,3.5rem)] leading-[1.1] font-medium tracking-[0.015em] text-[#E3D1AD]">
            {INVITATION.groom}
          </h2>
          <p className="font-editorial mt-3 max-w-[48ch] text-[1rem] leading-[1.68] font-normal text-[#C8B7B1] sm:text-[1.1rem]">
            {INVITATION.groomLineage}
          </p>
        </div>

        {/* 6. Ampersand */}
        <span
          aria-hidden="true"
          className="stage-b-reveal text-champagne-foil font-editorial my-6 text-[clamp(1.75rem,3.8vw,2.5rem)] font-normal italic sm:my-7"
        >
          &amp;
        </span>

        {/* 7 & 8. Bride + Lineage */}
        <div className="stage-b-reveal flex flex-col items-center">
          <h2 className="font-editorial text-[clamp(2rem,5.2vw,3.5rem)] leading-[1.1] font-medium tracking-[0.015em] text-[#E3D1AD]">
            {INVITATION.bride}
          </h2>
          <p className="font-editorial mt-3 max-w-[48ch] text-[1rem] leading-[1.68] font-medium text-[#E3D1AD]/92 sm:text-[1.1rem]">
            {INVITATION.brideLineage}
          </p>
        </div>

        {/* Hairline Divider into Quranic Verse */}
        <div
          aria-hidden="true"
          className="stage-b-divider my-9 h-px w-16 origin-center bg-gradient-to-r from-transparent via-[#C8A45D]/60 to-transparent sm:my-10"
        />

        {/* Quranic Verse inside Chapter 2 */}
        <div className="stage-b-reveal flex flex-col items-center">
          <blockquote className="font-editorial text-[clamp(1.32rem,3.2vw,1.85rem)] leading-[1.5] font-normal italic text-[#E3D1AD]">
            {INVITATION.quranVerse}
          </blockquote>
          <p className="font-ui mt-2.5 text-[0.68rem] font-medium tracking-[0.24em] text-[#C8A45D] uppercase">
            {INVITATION.quranRef}
          </p>
        </div>
      </div>
    </section>
  );
}
