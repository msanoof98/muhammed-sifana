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

  // Interactive Noor fireflies with soft radial lantern bloom & visibility-aware rAF
  useEffect(() => {
    if (prefersReducedMotion) return;
    const canvas = particleCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const pointer = { x: -9999, y: -9999 };
    const onPointer = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const count = isMobile ? 10 : 22;
    const fireflies = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 1.6 + Math.random() * 2.2,
      vx: (Math.random() - 0.5) * 0.2,
      vy: -0.15 - Math.random() * 0.25,
      phase: i * 0.85,
      baseAlpha: 0.22 + Math.random() * 0.34,
    }));

    const coreColor =
      lighting === 'moonlight'
        ? 'rgba(227, 209, 173, 0.85)'
        : lighting === 'golden'
          ? 'rgba(243, 208, 138, 0.95)'
          : 'rgba(227, 209, 173, 0.9)';
    const glowColor =
      lighting === 'moonlight'
        ? 'rgba(200, 183, 177, 0)'
        : 'rgba(181, 139, 81, 0)';

    const tick = (now: number) => {
      if (document.hidden) {
        rafId = 0;
        return;
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const t = now * 0.0015;

      for (const f of fireflies) {
        // Gentle attraction toward pointer within 180px radius
        const dx = pointer.x - f.x;
        const dy = pointer.y - f.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < 32400 && distSq > 16) {
          f.x += dx * 0.0035;
          f.y += dy * 0.0035;
        }

        f.x += f.vx + Math.sin(t + f.phase) * 0.12;
        f.y += f.vy;
        if (f.y < -16) f.y = canvas.height + 16;
        if (f.x < -16) f.x = canvas.width + 16;
        if (f.x > canvas.width + 16) f.x = -16;

        const pulse = 0.65 + 0.35 * Math.sin(t * 1.4 + f.phase);
        const radius = f.r * 3.2;
        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, radius);
        grad.addColorStop(0, coreColor);
        grad.addColorStop(1, glowColor);

        ctx.globalAlpha = f.baseAlpha * pulse;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(f.x, f.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      if (!document.hidden && !rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointer);
      document.removeEventListener('visibilitychange', onVisibility);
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
