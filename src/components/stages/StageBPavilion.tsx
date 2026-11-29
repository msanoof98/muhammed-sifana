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
 * chandelier footage (V05), framing the couple's names and family invitation.
 */
export function StageBPavilion({ prefersReducedMotion }: StageBPavilionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion) return;

      gsap.fromTo(
        '.stage-b-video',
        { opacity: 0.25, filter: 'blur(8px)' },
        {
          opacity: 0.92,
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
        y: 20,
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
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-end overflow-hidden bg-[#10182B] px-5 pb-20 pt-[44dvh] text-center sm:px-10 sm:pb-24 sm:pt-[40dvh]"
    >
      {/* Hero Pavilion & Chandelier Footage (V05) */}
      <div className="stage-b-video pointer-events-none absolute inset-0">
        <CinematicSlot assetId="V05" active className="opacity-95" />
      </div>

      {/* Top & Bottom Seamless Match-Cut Blend */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28"
        style={{
          background: 'linear-gradient(180deg, #10182B 0%, rgba(16,24,43,0) 100%)',
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 top-[26dvh]"
        style={{
          background:
            'linear-gradient(180deg, rgba(16,24,43,0) 0%, rgba(16,24,43,0.72) 32%, rgba(16,24,43,0.9) 68%, #10182B 100%)',
        }}
      />

      {/* Editorial Invitation & Lineage */}
      <div className="stage-b-content relative z-10 mx-auto flex max-w-[780px] flex-col items-center">
        <p className="stage-b-reveal font-prose text-[1.06rem] font-medium text-[#E3D1AD] sm:text-[1.18rem]">
          {INVITATION.hosts}
        </p>
        <p className="stage-b-reveal font-prose mt-0.5 text-[0.94rem] text-[#C8B7B1]">
          {INVITATION.hostsAddress}
        </p>

        <p className="stage-b-reveal font-prose mt-4 max-w-[44ch] text-[1.02rem] leading-relaxed text-[#C8B7B1] sm:text-[1.1rem]">
          {INVITATION.invitationLine}
        </p>

        <h2 className="stage-b-reveal font-editorial mt-6 flex flex-col items-center gap-1 text-[clamp(1.8rem,4.6vw,3.4rem)] leading-[1.08] font-normal tracking-[0.04em] text-[#E3D1AD] uppercase">
          <span className="whitespace-nowrap">{INVITATION.groom}</span>
          <span className="text-champagne-foil my-0.5 font-prose text-[clamp(1.4rem,3.2vw,2rem)] italic lowercase">
            &amp;
          </span>
          <span className="whitespace-nowrap">{INVITATION.bride}</span>
        </h2>

        <p className="stage-b-reveal font-prose mt-5 max-w-[52ch] text-[0.92rem] leading-relaxed text-[#C8B7B1] sm:text-[0.98rem]">
          {INVITATION.groomLineage}
        </p>
        <p className="stage-b-reveal font-prose mt-1.5 max-w-[48ch] text-[0.94rem] font-medium text-[#E3D1AD]/90 sm:text-[1rem]">
          {INVITATION.brideLineage}
        </p>

        <div
          aria-hidden="true"
          className="stage-b-reveal my-7 flex w-40 items-center gap-3"
        >
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#B58B51]" />
          <span className="h-1.5 w-1.5 rotate-45 border border-[#B58B51] bg-[#E3D1AD]/60" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#B58B51]" />
        </div>

        <p className="stage-b-reveal font-prose text-[1.05rem] italic text-[#E3D1AD] sm:text-[1.16rem]">
          {INVITATION.quranVerse}{' '}
          <span className="not-italic text-[#C8B7B1]">— {INVITATION.quranRef}</span>
        </p>
      </div>
    </section>
  );
}
