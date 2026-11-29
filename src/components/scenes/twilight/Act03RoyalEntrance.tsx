interface Act03RoyalEntranceProps {
  phase: 'cover' | 'doors' | 'entering' | 'sanctuary';
  onUnlatchDoors: () => void;
  onSkip: () => void;
}

/**
 * Act 03 — The Royal Entrance (Real-time 3D Carved Teakwood & Forged Brass Doors)
 * Keeps the upper 70% clear for TwilightStage3D hinges, drop rings, and escaping amber light.
 */
export function Act03RoyalEntrance({
  phase,
  onUnlatchDoors,
  onSkip,
}: Act03RoyalEntranceProps) {
  if (phase !== 'doors' && phase !== 'entering') return null;

  return (
    <section
      aria-label="Act 03 — The Royal Entrance"
      className="fixed inset-0 z-20 flex flex-col items-center justify-end px-5 pb-6 text-center sm:pb-8"
    >
      {/* Subtle lower gradient so UI buttons stay readable without occluding the 3D carved doors & drop rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[30dvh]"
        style={{
          background:
            'linear-gradient(180deg, rgba(16,24,43,0) 0%, rgba(16,24,43,0.85) 55%, rgba(16,24,43,0.97) 100%)',
        }}
      />

      {phase === 'doors' ? (
        <div className="relative z-10 flex max-w-[540px] flex-col items-center">
          <p className="font-ui text-[0.7rem] font-semibold tracking-[0.26em] text-[#B58B51] uppercase">
            03 · The Royal Entrance
          </p>
          <p className="font-prose mt-1 text-[0.98rem] italic text-[#C8B7B1]">
            Warm lantern light stirs behind the carved teakwood threshold.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={onUnlatchDoors}
              className="btn-champagne-gold font-ui min-h-[48px] cursor-pointer rounded-full px-8 py-3 text-[0.78rem] font-semibold tracking-[0.18em] uppercase"
            >
              Unlatch &amp; Enter
            </button>
            <button
              type="button"
              onClick={onSkip}
              className="btn-twilight-outline font-ui min-h-[48px] cursor-pointer rounded-full px-6 py-3 text-[0.74rem] font-medium tracking-[0.16em] uppercase"
            >
              Skip Transition
            </button>
          </div>
        </div>
      ) : (
        <div
          aria-live="polite"
          className="pointer-events-none relative z-10 mb-6 flex flex-col items-center"
        >
          <p className="font-ui text-[0.74rem] font-medium tracking-[0.32em] text-[#B58B51] uppercase">
            Stepping Into The Conservatory
          </p>
          <p className="font-editorial mt-2 text-[clamp(1.2rem,2.6vw,1.65rem)] italic text-[#E3D1AD]">
            An Evening of Eternal Elegance
          </p>
        </div>
      )}
    </section>
  );
}
