import { useEffect, useRef, useState } from 'react';

export type LightingMode = 'moonlight' | 'twilight' | 'golden';

interface PersistentCinemaLayerProps {
  playing: boolean;
  lighting: LightingMode;
  prefersReducedMotion: boolean;
}

/**
 * Single persistent 43.2s seamless-looping cinematic video layer with
 * depth parallax, 3 ambient lighting presets, atmospheric particles, and
 * pointer/touch highlight response.
 */
export function PersistentCinemaLayer({
  playing,
  lighting,
  prefersReducedMotion,
}: PersistentCinemaLayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const highlightRef = useRef<HTMLDivElement>(null);
  const particleCanvasRef = useRef<HTMLCanvasElement>(null);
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

  // Subtle depth parallax & highlight response to pointer and touch
  useEffect(() => {
    if (prefersReducedMotion) return;
    const hEl = highlightRef.current;
    const pEl = parallaxRef.current;
    if (!hEl || !pEl) return;

    const update = (clientX: number, clientY: number) => {
      const w = Math.max(window.innerWidth, 1);
      const h = Math.max(window.innerHeight, 1);
      const nx = clientX / w - 0.5;
      const ny = clientY / h - 0.5;
      hEl.style.setProperty('--hx', `${(clientX / w) * 100}%`);
      hEl.style.setProperty('--hy', `${(clientY / h) * 100}%`);
      pEl.style.transform = `translate3d(${(-nx * 14).toFixed(1)}px, ${(-ny * 10).toFixed(1)}px, 0) scale(1.035)`;
    };

    const onPointerMove = (e: PointerEvent) => update(e.clientX, e.clientY);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [prefersReducedMotion]);

  // Lightweight atmospheric drifting particles (reduced on mobile)
  useEffect(() => {
    if (prefersReducedMotion) return;
    const canvas = particleCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const count = isMobile ? 8 : 20;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 0.9 + Math.random() * 1.4,
      vx: (Math.random() - 0.5) * 0.18,
      vy: -0.14 - Math.random() * 0.22,
      alpha: 0.16 + Math.random() * 0.28,
    }));

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = lighting === 'moonlight' ? '#C8B7B1' : '#E3D1AD';
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) p.y = canvas.height + 10;
        if (p.x < -10) p.x = canvas.width + 10;
        if (p.x > canvas.width + 10) p.x = -10;
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [isMobile, lighting, prefersReducedMotion]);

  const lightingOverlay =
    lighting === 'moonlight'
      ? 'bg-[#10182B]/[0.26] mix-blend-multiply'
      : lighting === 'golden'
        ? 'bg-[#B58B51]/[0.18] mix-blend-soft-light'
        : 'bg-[#26344A]/[0.12] mix-blend-normal';

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#10182B]">
      <div
        ref={parallaxRef}
        className="h-full w-full transition-transform duration-300 ease-out will-change-transform"
        style={{ transform: 'scale(1.035)' }}
      >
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
      </div>

      {/* 3-Preset Ambient Lighting Grade */}
      <div className={`absolute inset-0 transition-all duration-700 ease-out ${lightingOverlay}`} />

      {/* Atmospheric Drifting Particles */}
      {!prefersReducedMotion && (
        <canvas ref={particleCanvasRef} className="absolute inset-0 h-full w-full opacity-75" />
      )}

      {/* Subtle Pointer/Touch Highlight */}
      {!prefersReducedMotion && (
        <div
          ref={highlightRef}
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            background:
              lighting === 'moonlight'
                ? 'radial-gradient(480px circle at var(--hx, 50%) var(--hy, 35%), rgba(200,183,177,0.08), transparent 70%)'
                : lighting === 'golden'
                  ? 'radial-gradient(480px circle at var(--hx, 50%) var(--hy, 35%), rgba(227,209,173,0.12), transparent 70%)'
                  : 'radial-gradient(480px circle at var(--hx, 50%) var(--hy, 35%), rgba(181,139,81,0.08), transparent 70%)',
          }}
        />
      )}

      {/* Balanced Twilight Reading Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, rgba(16,24,43,0.18) 0%, rgba(16,24,43,0.56) 68%, rgba(16,24,43,0.86) 100%)',
        }}
      />
    </div>
  );
}
