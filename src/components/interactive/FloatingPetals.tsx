import { useEffect, useMemo, useState } from 'react';

interface FloatingPetalsProps {
  prefersReducedMotion: boolean;
}

interface PetalSpec {
  id: number;
  leftPct: number;
  sizePx: number;
  durationSec: number;
  delaySec: number;
  opacity: number;
  driftX: number;
  rotateStart: number;
  rotateEnd: number;
}

const PETAL_POOL: PetalSpec[] = [
  { id: 1, leftPct: 12, sizePx: 22, durationSec: 22, delaySec: -4, opacity: 0.42, driftX: 46, rotateStart: -15, rotateEnd: 145 },
  { id: 2, leftPct: 31, sizePx: 18, durationSec: 26, delaySec: -11, opacity: 0.34, driftX: -38, rotateStart: 25, rotateEnd: 210 },
  { id: 3, leftPct: 54, sizePx: 24, durationSec: 24, delaySec: -7, opacity: 0.38, driftX: 52, rotateStart: 10, rotateEnd: 175 },
  { id: 4, leftPct: 76, sizePx: 19, durationSec: 28, delaySec: -16, opacity: 0.36, driftX: -44, rotateStart: -30, rotateEnd: 125 },
  { id: 5, leftPct: 90, sizePx: 21, durationSec: 25, delaySec: -2, opacity: 0.4, driftX: -32, rotateStart: 40, rotateEnd: 230 },
];

/**
 * Delicate depth-layered rose petals drifting gently in the twilight breeze.
 * Uses a clean vector petal silhouette to avoid raster edge artifacts.
 */
export function FloatingPetals({ prefersReducedMotion }: FloatingPetalsProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const petals = useMemo(() => (isMobile ? PETAL_POOL.slice(0, 2) : PETAL_POOL), [isMobile]);

  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] overflow-hidden"
    >
      {petals.map((petal) => (
        <svg
          key={petal.id}
          viewBox="0 0 32 32"
          fill="none"
          className="petal-drift absolute -top-12 select-none"
          style={
            {
              left: `${petal.leftPct}%`,
              width: `${petal.sizePx}px`,
              height: `${petal.sizePx}px`,
              opacity: petal.opacity,
              animationDuration: `${petal.durationSec}s`,
              animationDelay: `${petal.delaySec}s`,
              '--petal-drift-x': `${petal.driftX}px`,
              '--petal-rot-start': `${petal.rotateStart}deg`,
              '--petal-rot-end': `${petal.rotateEnd}deg`,
            } as React.CSSProperties
          }
        >
          <path
            d="M16 3C22.5 5.5 27 11.8 25.5 18.8C24.2 24.8 18.8 28.5 14.5 28.5C9.5 28.5 5.8 23.8 6.5 17.5C7.2 11 11.5 5.5 16 3Z"
            fill={`url(#petalGrad-${petal.id})`}
          />
          <defs>
            <linearGradient id={`petalGrad-${petal.id}`} x1="6" y1="3" x2="26" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#944B5E" />
              <stop offset="60%" stopColor="#6C3445" />
              <stop offset="100%" stopColor="#42212E" />
            </linearGradient>
          </defs>
        </svg>
      ))}
    </div>
  );
}
