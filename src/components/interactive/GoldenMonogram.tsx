import { useCallback, useRef, useState } from 'react';

interface Particle {
  id: number;
  dx: number;
  dy: number;
  size: number;
}

interface GoldenMonogramProps {
  onActivate: () => void;
  prefersReducedMotion: boolean;
}

/**
 * Interactive antique-gold ornamental monogram (M · S) with metallic sheen,
 * pointer/touch tilt, and delicate gold particle dispersion on activation.
 */
export function GoldenMonogram({ onActivate, prefersReducedMotion }: GoldenMonogramProps) {
  const containerRef = useRef<HTMLButtonElement>(null);
  const [particles, setParticles] = useState<Particle[]>([]);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLButtonElement>) => {
      if (prefersReducedMotion || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      containerRef.current.style.setProperty('--rx', `${(-ny * 8).toFixed(2)}deg`);
      containerRef.current.style.setProperty('--ry', `${(nx * 8).toFixed(2)}deg`);
    },
    [prefersReducedMotion],
  );

  const handlePointerLeave = useCallback(() => {
    if (!containerRef.current) return;
    containerRef.current.style.setProperty('--rx', '0deg');
    containerRef.current.style.setProperty('--ry', '0deg');
  }, []);

  const handleClick = useCallback(() => {
    if (!prefersReducedMotion) {
      const burst: Particle[] = Array.from({ length: 14 }, (_, i) => {
        const angle = (i / 14) * Math.PI * 2 + (i % 2) * 0.2;
        const dist = 44 + (i % 3) * 18;
        return {
          id: Date.now() + i,
          dx: Math.cos(angle) * dist,
          dy: Math.sin(angle) * dist,
          size: 2.5 + (i % 3),
        };
      });
      setParticles(burst);
      window.setTimeout(() => setParticles([]), 750);
    }
    onActivate();
  }, [onActivate, prefersReducedMotion]);

  return (
    <button
      ref={containerRef}
      type="button"
      onClick={handleClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label="Tap to enter invitation and play ambient music"
      title="Tap to Enter"
      className="group relative inline-flex cursor-pointer flex-col items-center justify-center rounded-2xl px-3 py-2 focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#C8A45D]"
      style={{
        transform: 'perspective(600px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))',
        transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {/* Subtle Radial Metallic Glow */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(181,139,81,0.22)_0%,transparent_70%)] opacity-70 transition-opacity duration-500 group-hover:opacity-100"
      />

      {/* Ornamental Mughal 8-Point Star & M·S Monogram SVG */}
      <svg
        width="76"
        height="76"
        viewBox="0 0 88 88"
        fill="none"
        aria-hidden="true"
        className="relative z-10 drop-shadow-[0_4px_16px_rgba(181,139,81,0.25)] transition-transform duration-500 group-hover:scale-105"
      >
        <defs>
          <linearGradient id="noorGoldGrad" x1="0" y1="0" x2="88" y2="88" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8D6938" />
            <stop offset="35%" stopColor="#E3D1AD" />
            <stop offset="65%" stopColor="#B58B51" />
            <stop offset="100%" stopColor="#8D6938" />
          </linearGradient>
        </defs>
        <circle cx="44" cy="44" r="39" stroke="url(#noorGoldGrad)" strokeWidth="0.9" strokeOpacity="0.8" />
        <circle cx="44" cy="44" r="35" stroke="url(#noorGoldGrad)" strokeWidth="0.5" strokeOpacity="0.45" />
        <rect
          x="17"
          y="17"
          width="54"
          height="54"
          stroke="url(#noorGoldGrad)"
          strokeWidth="0.7"
          strokeOpacity="0.45"
        />
        <rect
          x="17"
          y="17"
          width="54"
          height="54"
          transform="rotate(45 44 44)"
          stroke="url(#noorGoldGrad)"
          strokeWidth="0.7"
          strokeOpacity="0.45"
        />
        <text
          x="44"
          y="49"
          textAnchor="middle"
          fill="url(#noorGoldGrad)"
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: '18px',
            fontWeight: 500,
            letterSpacing: '0.14em',
          }}
        >
          M·S
        </text>
      </svg>

      <span className="relative z-10 mt-2 font-ui text-[0.62rem] font-medium tracking-[0.26em] text-[#E3D1AD]/90 uppercase transition-colors duration-300 group-hover:text-[#C8A45D]">
        Tap to Enter
      </span>

      {/* Delicate Particle Dispersion on Activation */}
      {particles.map((p) => (
        <span
          key={p.id}
          aria-hidden="true"
          className="pointer-events-none absolute rounded-full bg-[#E3D1AD]"
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            boxShadow: '0 0 8px rgba(181,139,81,0.8)',
            animation: 'monogramBurst 700ms cubic-bezier(0.22, 1, 0.36, 1) forwards',
            ['--tx' as string]: `${p.dx}px`,
            ['--ty' as string]: `${p.dy}px`,
          }}
        />
      ))}
    </button>
  );
}
