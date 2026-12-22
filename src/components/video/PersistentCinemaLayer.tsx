import { useEffect, useRef, useState } from 'react';

export type LightingMode = 'moonlight' | 'twilight' | 'golden';
export type ChapterIndex = 0 | 1 | 2;

interface PersistentCinemaLayerProps {
  playing: boolean;
  activeChapter: ChapterIndex;
  lighting: LightingMode;
  prefersReducedMotion: boolean;
}

const CHAPTER_MEDIA: Record<
  ChapterIndex,
  {
    label: string;
    desktopSrc: string;
    mobileSrc: string;
    desktopPoster: string;
    mobilePoster: string;
  }
> = {
  0: {
    label: 'Exterior twilight palace',
    desktopSrc: '/media/flow/V01_arrival_16x9.mp4',
    mobileSrc: '/media/flow/V01_arrival_9x16.mp4',
    desktopPoster: '/media/flow/posters/V01_arrival_16x9.webp',
    mobilePoster: '/media/flow/posters/V01_arrival_9x16.webp',
  },
  1: {
    label: 'Crimson rose and brass fanoos lantern',
    desktopSrc: '/media/flow/V03_macro_16x9.mp4',
    mobileSrc: '/media/flow/V03_macro_9x16.mp4',
    desktopPoster: '/media/flow/posters/V03_macro_16x9.webp',
    mobilePoster: '/media/flow/posters/V03_macro_9x16.webp',
  },
  2: {
    label: 'Chandelier hall',
    desktopSrc: '/media/flow/V05_pavilion_16x9.mp4',
    mobileSrc: '/media/flow/V05_pavilion_9x16.mp4',
    desktopPoster: '/media/flow/posters/V05_pavilion_16x9.webp',
    mobilePoster: '/media/flow/posters/V05_pavilion_9x16.webp',
  },
};

/**
 * Chaptered cinematic background layer.
 * Crossfades cleanly between 3 dedicated video scenes with warm twilight amber grading,
 * soft reading scrim, pointer depth parallax, and interactive Noor fireflies.
 */
export function PersistentCinemaLayer({
  playing,
  activeChapter,
  lighting,
  prefersReducedMotion,
}: PersistentCinemaLayerProps) {
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([null, null, null]);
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

  // Play only the active chapter video while keeping others paused to save mobile battery/bandwidth
  useEffect(() => {
    videoRefs.current.forEach((video, idx) => {
      if (!video) return;
      if (playing && !prefersReducedMotion && idx === activeChapter) {
        void video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [playing, activeChapter, prefersReducedMotion, isMobile]);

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
      pEl.style.transform = `translate3d(${(-nx * 10).toFixed(1)}px, ${(-ny * 8).toFixed(1)}px, 0) scale(1.03)`;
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

    const count = isMobile ? 8 : 18;
    const fireflies = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 1.5 + Math.random() * 2.0,
      vx: (Math.random() - 0.5) * 0.18,
      vy: -0.14 - Math.random() * 0.22,
      phase: i * 0.85,
      baseAlpha: 0.2 + Math.random() * 0.3,
    }));

    const coreColor =
      lighting === 'moonlight'
        ? 'rgba(227, 209, 173, 0.8)'
        : lighting === 'golden'
          ? 'rgba(243, 208, 138, 0.92)'
          : 'rgba(227, 209, 173, 0.88)';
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
      const t = now * 0.0014;

      for (const f of fireflies) {
        const dx = pointer.x - f.x;
        const dy = pointer.y - f.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < 32400 && distSq > 16) {
          f.x += dx * 0.003;
          f.y += dy * 0.003;
        }

        f.x += f.vx + Math.sin(t + f.phase) * 0.1;
        f.y += f.vy;
        if (f.y < -16) f.y = canvas.height + 16;
        if (f.x < -16) f.x = canvas.width + 16;
        if (f.x > canvas.width + 16) f.x = -16;

        const pulse = 0.65 + 0.35 * Math.sin(t * 1.4 + f.phase);
        const radius = f.r * 3.0;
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
      ? 'bg-[#10182B]/[0.24] mix-blend-multiply'
      : lighting === 'golden'
        ? 'bg-[#B58B51]/[0.18] mix-blend-soft-light'
        : 'bg-[#1F1A17]/[0.10] mix-blend-normal';

  const chapterOrder: ChapterIndex[] = [0, 1, 2];

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#06090F]">
      <div
        ref={parallaxRef}
        className="relative h-full w-full transition-transform duration-300 ease-out will-change-transform"
        style={{ transform: 'scale(1.03)' }}
      >
        {chapterOrder.map((idx) => {
          const media = CHAPTER_MEDIA[idx];
          const isActive = idx === activeChapter;
          return (
            <video
              key={idx}
              ref={(el) => {
                videoRefs.current[idx] = el;
              }}
              src={isMobile ? media.mobileSrc : media.desktopSrc}
              poster={isMobile ? media.mobilePoster : media.desktopPoster}
              muted
              autoPlay={isActive && playing && !prefersReducedMotion}
              loop
              playsInline
              preload="metadata"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-out ${
                isActive ? 'opacity-100' : 'opacity-0'
              } ${!prefersReducedMotion ? 'cinema-drift' : ''}`}
              style={{
                filter: 'sepia(0.08) saturate(1.06) brightness(0.95)',
                transform: 'scale(1.1)',
                transformOrigin: 'center center',
              }}
            />
          );
        })}
      </div>

      {/* 3-Preset Ambient Lighting Grade */}
      <div className={`absolute inset-0 transition-all duration-700 ease-out ${lightingOverlay}`} />

      {/* Interactive Noor Fireflies */}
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

      {/* Warm Twilight Radial Scrim & Center Reading Veil */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(6, 10, 16, 0.72) 0%, rgba(6, 10, 16, 0.35) 55%, transparent 85%)',
        }}
      />
      {/* Seamless 220px top & bottom edge melts into #06090F */}
      <div
        className="absolute inset-x-0 top-0 h-[220px]"
        style={{
          background: 'linear-gradient(to bottom, #06090F 0%, transparent 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-[220px]"
        style={{
          background: 'linear-gradient(to top, #06090F 0%, transparent 100%)',
        }}
      />
    </div>
  );
}
