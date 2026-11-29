interface StaticSceneFallbackProps {
  phase: 'cover' | 'entering' | 'sanctuary';
}

/**
 * Progressive / Reduced-Motion / No-WebGL fallback stage
 * backed by our RAEA GPU-rendered architectural sequences.
 */
export function StaticSceneFallback({ phase }: StaticSceneFallbackProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#FDF6F4]"
    >
      <img
        src="/assets/renders/antique_gold_jhumar_render.png"
        alt=""
        className={`mx-auto h-44 w-auto object-contain transition-opacity duration-700 ${
          phase === 'sanctuary' ? 'mt-4 opacity-80' : 'mt-12 opacity-30'
        }`}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 44%, rgba(253,246,244,0.88) 0%, rgba(246,214,218,0.34) 70%, rgba(253,246,244,0.92) 100%)',
        }}
      />
    </div>
  );
}
