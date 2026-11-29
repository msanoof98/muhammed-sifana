import { FLOW_VIDEO_SLOTS } from '../../../constants/twilightTokens';
import { CinematicSlot } from '../../video/CinematicSlot';

interface Act04ConservatoryProps {
  prefersReducedMotion: boolean;
}

/**
 * Act 04 — The Conservatory (Glass Skylight, Marble Runner & Floating Florals)
 */
export function Act04Conservatory({ prefersReducedMotion }: Act04ConservatoryProps) {
  const v04Ready = FLOW_VIDEO_SLOTS.V04.verified;

  return (
    <section
      aria-label="Act 04 — The Glass Conservatory"
      className="relative flex min-h-[82dvh] w-full flex-col items-center justify-end overflow-hidden px-5 pb-20 pt-[36dvh] text-center sm:px-10 sm:pb-24"
    >
      {/* Master 24fps Flow Match Cut V04 */}
      <div className="pointer-events-none absolute inset-0">
        <CinematicSlot assetId="V04" active className="opacity-85" />
      </div>

      {/* RAEA Floating Embers Overlay when Flow V04 is pending */}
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

      {/* Lower-band twilight scrim preserving open glass sky/chandelier above */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 top-[22dvh]"
        style={{
          background:
            'linear-gradient(180deg, rgba(16,24,43,0) 0%, rgba(16,24,43,0.74) 42%, rgba(16,24,43,0.95) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[660px]">
        <p className="font-ui text-[0.74rem] font-semibold tracking-[0.26em] text-[#B58B51] uppercase">
          04 · The Conservatory
        </p>
        <h2 className="font-editorial mt-4 text-[clamp(1.75rem,3.8vw,2.65rem)] font-normal leading-snug text-[#E3D1AD]">
          Beneath vaulted twilight glass, candlelight gathers upon veined marble.
        </h2>
        <p className="font-prose mt-3 text-[1.06rem] leading-relaxed text-[#C8B7B1] sm:text-[1.16rem]">
          Dark foliage, cupped burgundy roses, and reflections of the evening sky frame the passage toward
          the Royal Pavilion.
        </p>
        {!v04Ready && (
          <p className="font-ui mt-5 inline-block rounded-full border border-[#B58B51]/35 bg-[#10182B]/70 px-4 py-1.5 text-[0.68rem] tracking-[0.16em] text-[#C8B7B1] uppercase">
            V04 (8s Match Cut Conservatory) · Dedicated Flow Video Slot Ready
          </p>
        )}
      </div>
    </section>
  );
}
