import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { INVITATION } from '../../../constants/tokens';
import { CinematicSlot } from '../../video/CinematicSlot';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface Act05PavilionRevealProps {
  visible: boolean;
  prefersReducedMotion: boolean;
}

/**
 * Act 05 — The Pavilion Reveal
 * Keeps the upper 34% airy for the live 3D polylobed archway & swaying crystal chandelier,
 * revealing the couple's uncrowded names, family lineage, and Quranic blessing below.
 */
export function Act05PavilionReveal({
  visible,
  prefersReducedMotion,
}: Act05PavilionRevealProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!visible || prefersReducedMotion) return;

      gsap.from('.twilight-pavilion-reveal', {
        y: 22,
        opacity: 0,
        duration: 1.0,
        stagger: 0.11,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    },
    { scope: sectionRef, dependencies: [visible, prefersReducedMotion] },
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Act 05 — The Pavilion Reveal — Muhammed Sanoof N & Sifana M"
      className={`relative flex min-h-[100dvh] w-full flex-col items-center justify-end px-5 pb-20 pt-[40dvh] text-center transition-opacity duration-700 sm:px-10 sm:pb-24 sm:pt-[36dvh] ${
        visible ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      {/* Master 24fps Flow Pavilion Reveal Slot V05 */}
      <div className="pointer-events-none absolute inset-0">
        <CinematicSlot assetId="V05" active={visible} className="opacity-70" />
      </div>

      {/* Lower twilight atmospheric clearing preserving 3D chandelier & arch clarity above */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 top-[24dvh]"
        style={{
          background:
            'linear-gradient(180deg, rgba(16,24,43,0) 0%, rgba(16,24,43,0.78) 28%, rgba(16,24,43,0.92) 60%, rgba(16,24,43,0.98) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-[800px] flex-col items-center">
        <p className="twilight-pavilion-reveal font-ui text-[0.74rem] font-semibold tracking-[0.28em] text-[#B58B51] uppercase">
          05 · {INVITATION.eventOverline}
        </p>

        <p className="twilight-pavilion-reveal font-prose mt-4 text-[1.08rem] font-medium text-[#E3D1AD] sm:text-[1.2rem]">
          {INVITATION.hosts}
        </p>
        <p className="twilight-pavilion-reveal font-prose mt-0.5 text-[0.95rem] text-[#C8B7B1]">
          {INVITATION.hostsAddress}
        </p>

        <p className="twilight-pavilion-reveal font-prose mt-4 max-w-[44ch] text-[1.04rem] leading-relaxed text-[#C8B7B1] sm:text-[1.125rem]">
          {INVITATION.invitationLine}
        </p>

        {/* Hero Couple Names — Uncrowded, zero competing ornament */}
        <h2 className="twilight-pavilion-reveal font-editorial mt-7 flex flex-col items-center gap-1.5 text-[clamp(1.85rem,4.9vw,3.75rem)] leading-[1.06] font-normal tracking-[0.04em] text-[#E3D1AD] uppercase">
          <span className="whitespace-nowrap">{INVITATION.groom}</span>
          <span className="text-champagne-foil my-1 font-prose text-[clamp(1.5rem,3.6vw,2.2rem)] italic lowercase">
            &amp;
          </span>
          <span className="whitespace-nowrap">{INVITATION.bride}</span>
        </h2>

        <p className="twilight-pavilion-reveal font-prose mt-5 max-w-[52ch] text-[0.94rem] leading-relaxed text-[#C8B7B1] sm:text-[1rem]">
          {INVITATION.groomLineage}
        </p>
        <p className="twilight-pavilion-reveal font-prose mt-1.5 max-w-[48ch] text-[0.96rem] font-medium text-[#E3D1AD]/90 sm:text-[1.02rem]">
          {INVITATION.brideLineage}
        </p>

        {/* Fine Champagne Gold Hairline Divider */}
        <div
          aria-hidden="true"
          className="twilight-pavilion-reveal my-8 flex w-44 items-center gap-3"
        >
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#B58B51]" />
          <span className="h-2 w-2 rotate-45 border border-[#B58B51] bg-[#E3D1AD]/50" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#B58B51]" />
        </div>

        <p className="twilight-pavilion-reveal font-prose text-[1.08rem] italic text-[#E3D1AD] sm:text-[1.2rem]">
          {INVITATION.quranVerse}{' '}
          <span className="not-italic text-[#C8B7B1]">— {INVITATION.quranRef}</span>
        </p>
      </div>
    </section>
  );
}
