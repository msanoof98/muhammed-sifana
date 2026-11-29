import { INVITATION } from '../../../constants/tokens';
import { FLOW_VIDEO_SLOTS } from '../../../constants/twilightTokens';
import { CinematicSlot } from '../../video/CinematicSlot';

interface Act01ArrivalProps {
  visible: boolean;
  onEnterDoors: () => void;
  onSkipToSanctuary: () => void;
  prefersReducedMotion: boolean;
}

/**
 * Act 01 — The Arrival (Blue-Hour Palace Aerial & RAEA Opening Titles)
 */
export function Act01Arrival({
  visible,
  onEnterDoors,
  onSkipToSanctuary,
  prefersReducedMotion,
}: Act01ArrivalProps) {
  if (!visible) return null;

  const v01Ready = FLOW_VIDEO_SLOTS.V01.verified;

  return (
    <section
      aria-label="Act 01 — The Arrival"
      className="fixed inset-0 z-30 flex min-h-[100dvh] w-full flex-col items-center justify-between overflow-hidden bg-[#10182B] px-5 py-10 text-center sm:px-10 sm:py-12"
    >
      {/* Master Google Flow 24fps Video Slot V01 (active once generated & verified) */}
      <div className="pointer-events-none absolute inset-0">
        <CinematicSlot assetId="V01" active={visible} className="opacity-90" />
      </div>

      {/* Phase 2 RAEA GPU-rendered Textless Twilight Conservatory Motion Plate */}
      {!prefersReducedMotion && (
        <video
          aria-hidden="true"
          src="/media/twilight/twilight_conservatory_bg.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover ${
            v01Ready ? 'opacity-35 mix-blend-screen' : 'opacity-90'
          }`}
        />
      )}

      {/* Balanced Twilight Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 44%, rgba(38,52,74,0.18) 0%, rgba(16,24,43,0.72) 70%, rgba(16,24,43,0.94) 100%)',
        }}
      />

      {/* Top Architectural Cue */}
      <header className="relative z-10 flex flex-col items-center gap-2 pt-2">
        <p className="font-ui text-[0.72rem] font-medium tracking-[0.3em] text-[#B58B51] uppercase">
          01 · The Arrival · {INVITATION.eventOverline}
        </p>
        {!v01Ready && (
          <p className="font-ui rounded-full border border-[#65738C]/40 bg-[#10182B]/70 px-3 py-1 text-[0.66rem] tracking-[0.16em] text-[#C8B7B1]/85 uppercase backdrop-blur-sm">
            Flow Slot V01 (24fps Palace Aerial) · Pending Auth Generation
          </p>
        )}
      </header>

      {/* Center Negative Space so RAEA Conservatory & Chandelier Breathe */}
      <div className="relative z-10 flex flex-col items-center">
        <p
          dir="rtl"
          lang="ar"
          className="font-arabic text-[1.35rem] tracking-normal text-[#E3D1AD]/90 sm:text-[1.55rem]"
        >
          {INVITATION.bismillahArabic}
        </p>
        <h1 className="font-editorial mt-4 text-[clamp(2rem,5.4vw,3.85rem)] font-normal tracking-[0.14em] text-[#E3D1AD] uppercase">
          {INVITATION.projectTitle}
        </h1>
        <p className="font-prose mt-2 text-[1.08rem] italic tracking-[0.1em] text-[#C8B7B1] sm:text-[1.22rem]">
          An Evening of Eternal Elegance
        </p>

        <div
          aria-hidden="true"
          className="my-5 flex w-40 items-center gap-3"
        >
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#B58B51]" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#B58B51]" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#B58B51]" />
        </div>

        <p className="font-ui text-[0.76rem] font-medium tracking-[0.22em] text-[#E3D1AD]/90 uppercase">
          {INVITATION.groom} &amp; {INVITATION.bride}
        </p>
      </div>

      {/* Primary Entry Actions */}
      <footer className="relative z-10 flex flex-col items-center gap-3 pb-2">
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onEnterDoors}
            className="btn-champagne-gold font-ui min-h-[48px] cursor-pointer rounded-full px-8 py-3 text-[0.78rem] font-semibold tracking-[0.18em] uppercase"
          >
            Approach the Entrance
          </button>

          <button
            type="button"
            onClick={onSkipToSanctuary}
            className="btn-twilight-outline font-ui min-h-[48px] cursor-pointer rounded-full px-6 py-3 text-[0.76rem] font-medium tracking-[0.16em] uppercase"
          >
            Enter Pavilion
          </button>
        </div>
        <p className="font-ui text-[0.68rem] tracking-[0.2em] text-[#65738C] uppercase">
          Palakkad · Kerala · {INVITATION.dateDisplay}
        </p>
      </footer>
    </section>
  );
}
