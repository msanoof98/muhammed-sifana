import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { INVITATION } from '../../constants/tokens';
import { CinematicSlot } from '../video/CinematicSlot';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface StageBPavilionProps {
  prefersReducedMotion: boolean;
}

/**
 * Stage B — Royal Pavilion Reveal
 * Seamless match-cut dissolve into the candlelit marble pavilion & crystal
 * chandelier footage (V05), presenting the exact family introduction,
 * invitation message, groom & lineage, ampersand, and bride & lineage.
 */
export function StageBPavilion({ prefersReducedMotion }: StageBPavilionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion) return;

      gsap.fromTo(
        '.stage-b-video',
        { opacity: 0.35, filter: 'blur(8px)' },
        {
          opacity: 1,
          filter: 'blur(0px)',
          duration: 1.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            end: 'top 25%',
            scrub: true,
          },
        },
      );

      gsap.from('.stage-b-reveal', {
        y: 18,
        opacity: 0,
        filter: 'blur(5px)',
        duration: 1.05,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity,filter',
        scrollTrigger: {
          trigger: '.stage-b-content',
          start: 'top 84%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] },
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Royal Pavilion — Muhammed Sanoof N & Sifana M"
      className="relative flex min-h-[108dvh] w-full flex-col items-center justify-end overflow-hidden bg-[#10182B] px-6 pb-20 pt-[48dvh] text-center sm:px-10 sm:pb-24 sm:pt-[50dvh]"
    >
      {/* Hero Pavilion & Chandelier Footage (V05) */}
      <div className="stage-b-video pointer-events-none absolute inset-0">
        <CinematicSlot assetId="V05" active />
      </div>

      {/* Top Seamless Match-Cut Blend */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24"
        style={{
          background: 'linear-gradient(180deg, #10182B 0%, rgba(16,24,43,0) 100%)',
        }}
      />

      {/* Lower Atmospheric Reading Gradient — keeps upper chandelier & arch unobstructed */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 top-[34dvh]"
        style={{
          background:
            'linear-gradient(180deg, rgba(16,24,43,0) 0%, rgba(16,24,43,0.74) 24%, rgba(16,24,43,0.9) 58%, #10182B 100%)',
        }}
      />

      {/* Exact Editorial Sequence: Family Introduction -> Invitation Message -> Groom -> & -> Bride */}
      <div className="stage-b-content relative z-10 mx-auto flex max-w-[740px] flex-col items-center">
        {/* 1. FAMILY INTRODUCTION */}
        <div className="stage-b-reveal flex flex-col items-center">
          <p className="font-editorial text-[1.22rem] leading-[1.45] font-medium text-[#E3D1AD] sm:text-[1.38rem]">
            {INVITATION.hosts}
          </p>
          <p className="font-editorial mt-1 text-[1.02rem] leading-[1.55] font-normal text-[#C8B7B1] sm:text-[1.12rem]">
            {INVITATION.hostsAddress}
          </p>
        </div>

        {/* 2. INVITATION MESSAGE */}
        <p className="stage-b-reveal font-editorial mt-6 max-w-[42ch] text-[1.1rem] leading-[1.65] font-normal text-[#E3D1AD]/90 sm:text-[1.2rem]">
          {INVITATION.invitationLine}
        </p>

        {/* 3. GROOM + LINEAGE */}
        <div className="stage-b-reveal mt-8 flex flex-col items-center">
          <h2 className="font-editorial text-[clamp(2rem,5.2vw,3.6rem)] leading-[1.1] font-medium tracking-[0.015em] text-[#E3D1AD]">
            {INVITATION.groom}
          </h2>
          <p className="font-editorial mt-2.5 max-w-[48ch] text-[0.98rem] leading-[1.65] font-normal text-[#C8B7B1] sm:text-[1.08rem]">
            {INVITATION.groomLineage}
          </p>
        </div>

        {/* 4. AMPERSAND */}
        <span
          aria-hidden="true"
          className="stage-b-reveal text-champagne-foil font-editorial my-4 text-[clamp(1.75rem,3.8vw,2.5rem)] font-normal italic"
        >
          &amp;
        </span>

        {/* 5. BRIDE + LINEAGE */}
        <div className="stage-b-reveal flex flex-col items-center">
          <h2 className="font-editorial text-[clamp(2rem,5.2vw,3.6rem)] leading-[1.1] font-medium tracking-[0.015em] text-[#E3D1AD]">
            {INVITATION.bride}
          </h2>
          <p className="font-editorial mt-2.5 max-w-[48ch] text-[1rem] leading-[1.65] font-medium text-[#E3D1AD]/90 sm:text-[1.1rem]">
            {INVITATION.brideLineage}
          </p>
        </div>

        {/* Restrained Quranic Blessing */}
        <p className="stage-b-reveal font-editorial mt-10 text-[1.06rem] leading-[1.6] font-normal italic text-[#E3D1AD]/90 sm:text-[1.16rem]">
          {INVITATION.quranVerse}{' '}
          <span className="not-italic text-[#C8B7B1]">— {INVITATION.quranRef}</span>
        </p>
      </div>
    </section>
  );
}
