import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { INVITATION } from '../../constants/tokens';

gsap.registerPlugin(useGSAP);

interface SceneAInvitationProps {
  visible: boolean;
  onEnter: () => void;
  onSkip: () => void;
  prefersReducedMotion: boolean;
}

export function SceneAInvitation({
  visible,
  onEnter,
  onSkip,
  prefersReducedMotion,
}: SceneAInvitationProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const archOuterRef = useRef<SVGPathElement>(null);
  const archInnerRef = useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      if (!visible || prefersReducedMotion) return;

      [archOuterRef.current, archInnerRef.current].forEach((path, idx) => {
        if (!path) return;
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.7,
          delay: 0.15 + idx * 0.18,
          ease: 'power3.out',
        });
      });

      gsap.from('.cover-stagger', {
        y: 18,
        opacity: 0,
        duration: 1.0,
        stagger: 0.11,
        delay: 0.25,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    },
    { scope: rootRef, dependencies: [visible, prefersReducedMotion] },
  );

  if (!visible) return null;

  return (
    <section
      ref={rootRef}
      aria-label="The Garden of Noor — Wedding Invitation"
      className="fixed inset-0 z-30 flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-5 py-8 text-center"
    >
      {/* Translucent Ivory & Watercolor Rose Atmosphere letting 3D Mughal Doors breathe through */}
      <div
        aria-hidden="true"
        className="paper-cotton-grain pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 48%, rgba(253,246,244,0.93) 0%, rgba(253,246,244,0.82) 52%, rgba(246,214,218,0.58) 100%)',
        }}
      />

      {/* Perimeter Botanical Corner Framing (strictly at corners, never touching typography) */}
      <img
        src="/assets/botanicals/botanical_cluster_transparent.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 w-[38vw] max-w-[260px] select-none opacity-75 sm:-right-8 sm:-top-8 sm:w-[24vw]"
      />
      <img
        src="/assets/botanicals/botanical_cluster_transparent.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-10 w-[36vw] max-w-[240px] rotate-180 select-none opacity-70 sm:-bottom-8 sm:-left-8 sm:w-[22vw]"
      />

      {/* Double-Hairline Antique Gold Mughal Arch Proscenium */}
      <div className="pointer-events-none absolute inset-4 mx-auto max-w-[760px] sm:inset-8">
        <svg
          aria-hidden="true"
          viewBox="0 0 600 840"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <path
            ref={archOuterRef}
            d="M 300 18 C 430 82 582 152 582 280 L 582 822 L 18 822 L 18 280 C 18 152 170 82 300 18 Z"
            fill="none"
            stroke="#C59B48"
            strokeOpacity="0.62"
            strokeWidth="1.25"
          />
          <path
            ref={archInnerRef}
            d="M 300 32 C 422 92 568 158 568 282 L 568 808 L 32 808 L 32 282 C 32 158 178 92 300 32 Z"
            fill="none"
            stroke="#E6C782"
            strokeOpacity="0.48"
            strokeWidth="0.75"
          />
        </svg>
      </div>

      {/* Central Editorial Composition — Generous Negative Space */}
      <div className="relative z-10 mx-auto flex max-w-[780px] flex-col items-center px-4 pt-6">
        <p
          className="cover-stagger font-arabic text-[clamp(1.45rem,4vw,2.1rem)] leading-relaxed text-[#3B1820]"
          dir="rtl"
          lang="ar"
        >
          {INVITATION.bismillahArabic}
        </p>
        <p className="cover-stagger font-prose mt-1 text-[0.95rem] italic text-[#6E474F] sm:text-[1.05rem]">
          {INVITATION.bismillahTranslation}
        </p>

        {/* Ornamental Gold Seal Monogram */}
        <div
          aria-hidden="true"
          className="cover-stagger my-5 flex items-center justify-center gap-3 sm:my-6"
        >
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#C59B48]" />
          <span className="flex h-11 w-11 rotate-45 items-center justify-center border border-[#C59B48]/70 bg-[#FDF6F4]/90 shadow-sm">
            <span className="font-editorial -rotate-45 text-[0.78rem] font-semibold tracking-[0.12em] text-[#8A651E]">
              {INVITATION.monogram}
            </span>
          </span>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#C59B48]" />
        </div>

        <p className="cover-stagger font-ui text-[0.75rem] font-semibold tracking-[0.26em] text-[#8A651E] uppercase sm:text-[0.8125rem]">
          {INVITATION.projectTitle} · {INVITATION.eventOverline}
        </p>

        {/* Couple Names — Clear, Uncrowded Sovereign Typography */}
        <h1 className="cover-stagger font-editorial mt-5 flex flex-col items-center gap-1 text-[clamp(1.85rem,4.8vw,3.65rem)] leading-[1.06] font-normal tracking-[0.03em] text-[#3B1820] uppercase">
          <span className="whitespace-nowrap">{INVITATION.groom}</span>
          <span className="text-gold-foil my-1 font-prose text-[clamp(1.5rem,3.6vw,2.2rem)] italic lowercase">
            &amp;
          </span>
          <span className="whitespace-nowrap">{INVITATION.bride}</span>
        </h1>

        <p className="cover-stagger font-prose mt-5 text-[1rem] text-[#6E474F] sm:text-[1.125rem]">
          {INVITATION.dateDisplay} · {INVITATION.venueName}
        </p>

        {/* Invitation Entrance Interaction */}
        <div className="cover-stagger mt-9 flex flex-col items-center gap-4 sm:mt-10">
          <button
            type="button"
            onClick={onEnter}
            className="btn-royal-gold font-ui inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-full px-8 py-3.5 text-[0.78rem] font-semibold tracking-[0.2em] uppercase focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C59B48]"
          >
            Enter The Garden
          </button>

          <button
            type="button"
            onClick={onSkip}
            className="font-ui cursor-pointer text-[0.75rem] tracking-[0.14em] text-[#6E474F] underline decoration-[#C59B48]/50 underline-offset-4 transition-colors hover:text-[#3B1820]"
          >
            Skip intro
          </button>
        </div>
      </div>
    </section>
  );
}
