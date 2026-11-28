import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

interface HingedDoorsProps {
  prefersReducedMotion: boolean;
  openSpinRef: React.MutableRefObject<number>;
  onOpeningStart: () => void;
  onOpened: () => void;
}

/**
 * Act I — Stationary Outer Carved Marble Archway + Hinged Inner Doors
 * - Outer arch_frame_foreground.png (transparent inner opening) stays FIXED
 * - Inner door_left.png & door_right.png swing inward with 3D perspective & dynamic shadow
 * - 3D Gold M & S Seal is rendered by NoorWebGLStage above the seam; this provides the tap trigger & caption
 */
export function HingedDoors({
  prefersReducedMotion,
  openSpinRef,
  onOpeningStart,
  onOpened,
}: HingedDoorsProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const archFrameRef = useRef<HTMLDivElement>(null);
  const leftDoorRef = useRef<HTMLDivElement>(null);
  const rightDoorRef = useRef<HTMLDivElement>(null);
  const leftShadowRef = useRef<HTMLDivElement>(null);
  const rightShadowRef = useRef<HTMLDivElement>(null);
  const flareRef = useRef<HTMLDivElement>(null);
  const promptRef = useRef<HTMLDivElement>(null);
  const [isOpening, setIsOpening] = useState(false);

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
        .to(
          promptRef.current,
          {
            opacity: 0,
            y: 10,
            duration: 0.35,
            ease: 'power2.in',
          },
          0,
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

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    onOpeningStart();
  };

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Open Wedding Reception Invitation"
      className="door-perspective fixed inset-0 z-40 flex h-[100dvh] w-full overflow-hidden"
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

      {/* Interactive Tap Target over the 3D Gold M & S Medallion + Gold-Foil Caption */}
      <div
        ref={promptRef}
        className="pointer-events-none absolute inset-0 z-50 flex flex-col items-center justify-center px-6"
      >
        <button
          type="button"
          onClick={handleOpen}
          disabled={isOpening}
          aria-label="Tap to Open Invitation"
          className="pointer-events-auto flex cursor-pointer flex-col items-center focus-visible:outline-2"
        >
          {/* Hitbox covering the centered 3D Rub el Hizb Medallion */}
          <span className="h-48 w-48 rounded-full sm:h-52 sm:w-52" />
          <span className="btn-gold-architectural font-ceremonial mt-14 rounded-sm px-5 py-2 text-[0.75rem] font-semibold tracking-[0.22em] uppercase">
            Tap to Open
          </span>
        </button>
      </div>
    </div>
  );
}
