import { FLOW_VIDEO_SLOTS } from '../../../constants/twilightTokens';
import { CinematicSlot } from '../../video/CinematicSlot';

interface Act02GardenProps {
  prefersReducedMotion: boolean;
}

/**
 * Act 02 — The Garden (Twilight Rose Pathway V02 & Macro Silk/Brass/Dew V03)
 */
export function Act02Garden({ prefersReducedMotion }: Act02GardenProps) {
  const v02Ready = FLOW_VIDEO_SLOTS.V02.verified;
  const v03Ready = FLOW_VIDEO_SLOTS.V03.verified;

  return (
    <section
      aria-label="Act 02 — The Moonlit Garden"
      className="relative flex min-h-[92dvh] w-full flex-col items-center justify-center overflow-hidden px-5 py-24 text-center sm:px-10 sm:py-32"
    >
      {/* Master 24fps Flow Sequence V02 */}
      <div className="pointer-events-none absolute inset-0">
        <CinematicSlot assetId="V02" active className="opacity-75" />
      </div>

      {/* RAEA Floating Champagne Embers & Burgundy Rose Petals */}
      {!prefersReducedMotion && (
        <video
          aria-hidden="true"
          src="/media/twilight/twilight_embers_overlay.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55 mix-blend-screen"
        />
      )}

      {/* Balanced Twilight Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(16,24,43,0.92) 0%, rgba(16,24,43,0.68) 48%, rgba(16,24,43,0.94) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[980px] grid-cols-1 items-center gap-10 md:grid-cols-12 md:text-left">
        <div className="md:col-span-7">
          <p className="font-ui text-[0.74rem] font-semibold tracking-[0.26em] text-[#B58B51] uppercase">
            02 · The Garden
          </p>
          <h2 className="font-editorial mt-4 text-[clamp(1.8rem,4vw,2.85rem)] font-normal leading-tight text-[#E3D1AD]">
            Burgundy roses along a wet stone pathway, lit by pierced brass lanterns.
          </h2>
          <p className="font-prose mt-4 max-w-[48ch] text-[1.08rem] leading-relaxed text-[#C8B7B1] sm:text-[1.18rem]">
            As the blue hour settles into stillness, warm amber reflections tremble across dark courtyard
            water. Every step approaches the glass conservatory beyond the carved doors.
          </p>
          {!v02Ready && (
            <p className="font-ui mt-5 inline-block rounded-full border border-[#B58B51]/35 bg-[#26344A]/55 px-4 py-1.5 text-[0.68rem] tracking-[0.16em] text-[#C8B7B1] uppercase">
              V02 (8s Tracking Pathway) · Dedicated Flow Video Slot Ready
            </p>
          )}
        </div>

        {/* Dedicated 85mm Macro Cutaway Slot V03 */}
        <div className="md:col-span-5">
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#B58B51]/40 bg-[#10182B]/75 backdrop-blur-sm">
            <CinematicSlot assetId="V03" active className="h-full w-full object-cover" />
            {!v03Ready && (
              <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                <span className="h-2 w-2 rotate-45 border border-[#B58B51] bg-[#B58B51]/30" />
                <p className="font-ui mt-4 text-[0.72rem] font-semibold tracking-[0.22em] text-[#B58B51] uppercase">
                  V03 · 85mm Macro Study
                </p>
                <p className="font-prose mt-2 max-w-[26ch] text-[0.98rem] italic text-[#C8B7B1]">
                  Dewdrops on burgundy petals, aged brass filigree, and twilight breeze.
                </p>
                <span className="font-ui mt-4 text-[0.65rem] tracking-[0.16em] text-[#65738C] uppercase">
                  Awaiting Google Flow Generation
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
