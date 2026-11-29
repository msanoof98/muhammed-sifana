import { useEffect, useRef, useState } from 'react';

export type LightingMode = 'moonlit' | 'golden';

interface PersistentCinemaLayerProps {
  playing: boolean;
  lighting: LightingMode;
  prefersReducedMotion: boolean;
}

/**
 * Single persistent 43.2s seamless-looping cinematic video layer.
 * Remains continuous while all 4 editorial stages scroll above it.
 */
export function PersistentCinemaLayer({
  playing,
  lighting,
  prefersReducedMotion,
}: PersistentCinemaLayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const highlightRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false,
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const src = isMobile ? '/media/flow/master_9x16.mp4' : '/media/flow/master_16x9.mp4';
  const poster = isMobile
    ? '/media/flow/posters/master_9x16.jpg'
    : '/media/flow/posters/master_16x9.jpg';

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (playing && !prefersReducedMotion) {
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [playing, prefersReducedMotion, src]);

  // Subtle chandelier / ambient highlight response to pointer & touch
  useEffect(() => {
    if (prefersReducedMotion) return;
    const el = highlightRef.current;
    if (!el) return;

    const updateHighlight = (clientX: number, clientY: number) => {
      const x = (clientX / Math.max(window.innerWidth, 1)) * 100;
      const y = (clientY / Math.max(window.innerHeight, 1)) * 100;
      el.style.setProperty('--hx', `${x.toFixed(1)}%`);
      el.style.setProperty('--hy', `${y.toFixed(1)}%`);
    };

    const onPointerMove = (e: PointerEvent) => updateHighlight(e.clientX, e.clientY);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [prefersReducedMotion]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#10182B]">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="auto"
        className="h-full w-full object-cover"
      />

      {/* Ambient Lighting Grade — Moonlit vs. Warmer Golden */}
      <div
        className={`absolute inset-0 transition-all duration-700 ease-out ${
          lighting === 'golden'
            ? 'bg-[#B58B51]/[0.14] mix-blend-soft-light opacity-100'
            : 'bg-[#10182B]/[0.16] opacity-100'
        }`}
      />

      {/* Subtle Pointer/Touch Highlight */}
      {!prefersReducedMotion && (
        <div
          ref={highlightRef}
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            background:
              lighting === 'golden'
                ? 'radial-gradient(480px circle at var(--hx, 50%) var(--hy, 35%), rgba(227,209,173,0.10), transparent 70%)'
                : 'radial-gradient(480px circle at var(--hx, 50%) var(--hy, 35%), rgba(181,139,81,0.07), transparent 70%)',
          }}
        />
      )}

      {/* Balanced Twilight Reading Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, rgba(16,24,43,0.22) 0%, rgba(16,24,43,0.58) 68%, rgba(16,24,43,0.86) 100%)',
        }}
      />
    </div>
  );
}
