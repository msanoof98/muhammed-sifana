import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { INVITATION } from '../../constants/tokens';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface SceneCRoyalPavilionProps {
  visible: boolean;
  prefersReducedMotion: boolean;
}

/**
 * Scene C — The Royal Pavilion Sanctuary
 * Leaves generous upper negative space so the 3D polylobed ogee arch and swaying
 * 22k antique gold jhumar command the upper viewport, while revealing the couple's
 * names and family invitation in warm sunlit parchment clarity below.
 */
export function SceneCRoyalPavilion({
  visible,
  prefersReducedMotion,
}: SceneCRoyalPavilionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!visible || prefersReducedMotion) return;

      gsap.from('.pavilion-reveal', {
        y: 24,
        opacity: 0,
        duration: 1.05,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    },
    { scope: sectionRef, dependencies: [visible, prefersReducedMotion] },
  );

  return (
    <section
      ref={sectionRef}
      aria-label="The Royal Pavilion — Muhammed Sanoof N & Sifana M"
      className={`relative flex min-h-[100dvh] w-full flex-col items-center justify-end px-5 pb-16 pt-[36dvh] text-center transition-opacity duration-700 sm:px-10 sm:pb-20 sm:pt-[34dvh] ${
        visible ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      {/* Subtle sunlit clearing behind lower typography so 3D jhumar & arch stay luminous above */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 top-[24dvh]"
        style={{
          background:
            'linear-gradient(180deg, rgba(253,246,244,0) 0%, rgba(253,246,244,0.78) 28%, rgba(253,246,244,0.92) 55%, rgba(253,246,244,0.97) 100%)',
        }}
      />

      {/* Perimeter Botanical Accents along outer corners only */}
      <img
        src="/assets/botanicals/botanical_garland_transparent.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 w-[44vw] max-w-[260px] select-none opacity-60 sm:w-[22vw]"
      />
      <img
        src="/assets/botanicals/botanical_garland_transparent.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 w-[44vw] max-w-[260px] -scale-x-100 select-none opacity-60 sm:w-[22vw]"
      />

      <div className="relative z-10 mx-auto flex max-w-[780px] flex-col items-center">
        <p className="pavilion-reveal font-ui text-[0.75rem] font-semibold tracking-[0.26em] text-[#8A651E] uppercase">
          {INVITATION.eventOverline}
        </p>

        <p className="pavilion-reveal font-prose mt-4 text-[1.0625rem] font-medium text-[#3B1820] sm:text-[1.1875rem]">
          {INVITATION.hosts}
        </p>
        <p className="pavilion-reveal font-prose mt-0.5 text-[0.95rem] text-[#6E474F]">
          {INVITATION.hostsAddress}
        </p>

        <p className="pavilion-reveal font-prose mt-4 max-w-[44ch] text-[1.02rem] leading-relaxed text-[#6E474F] sm:text-[1.125rem]">
          {INVITATION.invitationLine}
        </p>

        {/* Hero Couple Names */}
        <h2 className="pavilion-reveal font-editorial mt-6 flex flex-col items-center gap-1 text-[clamp(1.85rem,4.9vw,3.75rem)] leading-[1.05] font-normal tracking-[0.025em] text-[#3B1820] uppercase">
          <span className="whitespace-nowrap">{INVITATION.groom}</span>
          <span className="text-gold-foil my-1 font-prose text-[clamp(1.5rem,3.6vw,2.25rem)] italic lowercase">
            &amp;
          </span>
          <span className="whitespace-nowrap">{INVITATION.bride}</span>
        </h2>

        <p className="pavilion-reveal font-prose mt-4 max-w-[52ch] text-[0.92rem] leading-relaxed text-[#6E474F] sm:text-[0.98rem]">
          {INVITATION.groomLineage}
        </p>
        <p className="pavilion-reveal font-prose mt-1.5 max-w-[48ch] text-[0.95rem] font-medium text-[#475842] sm:text-[1rem]">
          {INVITATION.brideLineage}
        </p>

        {/* Fine Gold Diamond Hairline Divider */}
        <div
          aria-hidden="true"
          className="pavilion-reveal my-7 flex w-44 items-center gap-3"
        >
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C59B48]" />
          <span className="h-2 w-2 rotate-45 border border-[#C59B48] bg-[#E6C782]/60" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C59B48]" />
        </div>

        <p className="pavilion-reveal font-prose text-[1.05rem] italic text-[#3B1820] sm:text-[1.18rem]">
          {INVITATION.quranVerse}{' '}
          <span className="not-italic text-[#6E474F]">— {INVITATION.quranRef}</span>
        </p>
      </div>
    </section>
  );
}
