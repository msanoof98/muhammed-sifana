import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

interface HingedDoorsProps {
  isOpening: boolean;
  prefersReducedMotion: boolean;
  openSpinRef: React.MutableRefObject<number>;
  onOpened: () => void;
}

/**
 * Act I — Stationary Outer Carved Marble Archway + Hinged Inner Doors
 * - Outer arch_frame_foreground.png (transparent inner opening) stays FIXED
 * - Inner door_left.png & door_right.png swing inward with 3D perspective & dynamic shadow
 * - Tap trigger is rendered at z-[60] in App.tsx so nothing can ever block pointer/touch events.
 */
export function HingedDoors({
  isOpening,
  prefersReducedMotion,
  openSpinRef,
  onOpened,
}: HingedDoorsProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const archFrameRef = useRef<HTMLDivElement>(null);
  const leftDoorRef = useRef<HTMLDivElement>(null);
  const rightDoorRef = useRef<HTMLDivElement>(null);
  const leftShadowRef = useRef<HTMLDivElement>(null);
  const rightShadowRef = useRef<HTMLDivElement>(null);
  const flareRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!isOpening) return;

      if (prefersReducedMotion) {
        openSpinRef.current = Math.PI * 2;
        gsap.to(rootRef.current, {
          opacity: 0,
          duration: 0.35,
          ease: 'power2.out',
          onComplete: onOpened,
        });
        return;
      }

      const tl = gsap.timeline({ onComplete: onOpened });

      // 1. Spin 3D medallion + warm golden flare
      tl.to(openSpinRef, {
        current: Math.PI * 2,
        duration: 1.25,
        ease: 'power2.inOut',
      })
        .to(
          flareRef.current,
          {
            opacity: 0.85,
            scale: 1.8,
            duration: 0.45,
            ease: 'power2.out',
          },
          0,
        )
        .to(
          flareRef.current,
          {
            opacity: 0,
            duration: 0.7,
            ease: 'power2.in',
          },
          0.4,
        )
        // 2. Swing ONLY the inner doors inward while outer stone arch stays stationary
        .to(
          leftDoorRef.current,
          {
            rotateY: 96,
            duration: 1.8,
            ease: 'power3.inOut',
          },
          0.25,
        )
        .to(
          rightDoorRef.current,
          {
            rotateY: -96,
            duration: 1.8,
            ease: 'power3.inOut',
          },
          0.25,
        )
        // Dynamic shadow darkening as doors swing
        .to(
          [leftShadowRef.current, rightShadowRef.current],
          {
            opacity: 0.48,
            duration: 1.4,
            ease: 'power2.inOut',
          },
          0.35,
        )
        // 3. Gently step through the stationary arch at the end of the swing
        .to(
          archFrameRef.current,
          {
            scale: 1.18,
            opacity: 0,
            duration: 0.75,
            ease: 'power2.in',
          },
          1.45,
        );
    },
    { scope: rootRef, dependencies: [isOpening, prefersReducedMotion] },
  );

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 flex h-[100dvh] w-full overflow-hidden"
    >
      {/* Inner Carved Door Leaves (seated behind stationary outer arch) */}
      <div className="door-perspective relative z-10 flex h-full w-full">
        {/* Left Inner Door */}
        <div
          ref={leftDoorRef}
          style={{
            transformOrigin: '9.5% center',
            transformStyle: 'preserve-3d',
            backfaceVisibility: 'hidden',
          }}
          className="relative h-full w-1/2"
        >
          <img
            src="/art/door_left.png"
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover object-right select-none"
          />
          {/* 3D bevel edge thickness on inner seam */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-2 bg-gradient-to-l from-[#8A6A2E] via-[#D6B46C] to-[#8A6A2E]"
            style={{ transform: 'rotateY(90deg) translateZ(1px)' }}
          />
          <div
            ref={leftShadowRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#231A15] opacity-0"
          />
        </div>

        {/* Right Inner Door */}
        <div
          ref={rightDoorRef}
          style={{
            transformOrigin: '90.5% center',
            transformStyle: 'preserve-3d',
            backfaceVisibility: 'hidden',
          }}
          className="relative h-full w-1/2"
        >
          <img
            src="/art/door_right.png"
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover object-left select-none"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-2 bg-gradient-to-r from-[#8A6A2E] via-[#D6B46C] to-[#8A6A2E]"
            style={{ transform: 'rotateY(-90deg) translateZ(1px)' }}
          />
          <div
            ref={rightShadowRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#231A15] opacity-0"
          />
        </div>
      </div>

      {/* Stationary Outer Carved Marble Archway Frame (NEVER splits!) */}
      <div
        ref={archFrameRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 h-full w-full"
      >
        <img
          src="/art/arch_frame_foreground.png"
          alt=""
          className="h-full w-full object-cover object-center select-none"
        />
      </div>

      {/* Warm Golden Sunlight Flare behind the 3D Seal */}
      <div
        ref={flareRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 z-30 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0"
        style={{
          background:
            'radial-gradient(circle, rgba(255,244,210,0.95) 0%, rgba(230,204,142,0.45) 45%, transparent 72%)',
        }}
      />
    </div>
  );
}
