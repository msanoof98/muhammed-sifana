import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { EVENT_DATA } from '../data/eventData';

gsap.registerPlugin(useGSAP);

interface HingedDoorsProps {
  prefersReducedMotion: boolean;
  onOpeningStart: () => void;
  onOpened: () => void;
}

/**
 * Act I — The Hinged Palace Doors (2.5D Threshold)
 * Splits /art/door_panel.webp cleanly down the center into Left & Right hinged panels
 * inside a perspective: 1400px stage, rotating ±102deg on tap.
 */
export function HingedDoors({
  prefersReducedMotion,
  onOpeningStart,
  onOpened,
}: HingedDoorsProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const leftDoorRef = useRef<HTMLDivElement>(null);
  const rightDoorRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLButtonElement>(null);
  const [isOpening, setIsOpening] = useState(false);

  useGSAP(
    () => {
      if (!isOpening) return;

      if (prefersReducedMotion) {
        gsap.to(rootRef.current, {
          opacity: 0,
          duration: 0.3,
          ease: 'power2.out',
          onComplete: onOpened,
        });
        return;
      }

      const tl = gsap.timeline({ onComplete: onOpened });

      tl.to(sealRef.current, {
        scale: 0.88,
        opacity: 0,
        duration: 0.45,
        ease: 'power2.in',
      })
        .to(
          leftDoorRef.current,
          {
            rotateY: 102,
            duration: 1.8,
            ease: 'power3.inOut',
          },
          '-=0.15',
        )
        .to(
          rightDoorRef.current,
          {
            rotateY: -102,
            duration: 1.8,
            ease: 'power3.inOut',
          },
          '<',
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
      {/* Left Hinged Door Panel */}
      <div
        ref={leftDoorRef}
        style={{ transformOrigin: 'left center', backfaceVisibility: 'hidden' }}
        className="relative h-full w-1/2 overflow-hidden border-r border-[#B89047]/45 shadow-[8px_0_32px_rgba(35,26,21,0.22)]"
      >
        <div
          aria-hidden="true"
          className="h-full w-[200%] bg-cover bg-center md:hidden"
          style={{ backgroundImage: 'url("/art/door_panel.webp")' }}
        />
        <div
          aria-hidden="true"
          className="hidden h-full w-[200%] bg-cover bg-center md:block"
          style={{ backgroundImage: 'url("/art/door_panel_desktop.webp")' }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-[2px] bg-gradient-to-b from-transparent via-[#E6CC8E]/70 to-transparent"
        />
      </div>

      {/* Right Hinged Door Panel */}
      <div
        ref={rightDoorRef}
        style={{ transformOrigin: 'right center', backfaceVisibility: 'hidden' }}
        className="relative h-full w-1/2 overflow-hidden border-l border-[#B89047]/45 shadow-[-8px_0_32px_rgba(35,26,21,0.22)]"
      >
        <div
          aria-hidden="true"
          className="h-full w-[200%] -translate-x-1/2 bg-cover bg-center md:hidden"
          style={{ backgroundImage: 'url("/art/door_panel.webp")' }}
        />
        <div
          aria-hidden="true"
          className="hidden h-full w-[200%] -translate-x-1/2 bg-cover bg-center md:block"
          style={{ backgroundImage: 'url("/art/door_panel_desktop.webp")' }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[2px] bg-gradient-to-b from-transparent via-[#E6CC8E]/70 to-transparent"
        />
      </div>

      {/* Centered M & S Brushed-Gold Monogram Seal */}
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-6">
        <button
          ref={sealRef}
          type="button"
          onClick={handleOpen}
          disabled={isOpening}
          aria-label="Tap to Open Invitation"
          className="pointer-events-auto group relative flex cursor-pointer flex-col items-center gap-3.5 focus-visible:outline-2"
        >
          <span className="relative flex h-28 w-28 items-center justify-center rounded-full border border-[#D6B46C] bg-[#FAF7F2]/92 shadow-[0_14px_40px_rgba(35,26,21,0.24),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-sm transition-transform duration-300 group-hover:scale-105 sm:h-32 sm:w-32">
            <span
              aria-hidden="true"
              className="seal-ring-pulse pointer-events-none absolute -inset-2.5 rounded-full border border-[#D6B46C]/75"
            />
            <span className="font-display text-[1.75rem] font-semibold tracking-[0.06em] text-[#231A15] sm:text-[2rem]">
              {EVENT_DATA.monogramLeft} <span className="italic text-[#B89047]">&amp;</span>{' '}
              {EVENT_DATA.monogramRight}
            </span>
          </span>
          <span className="font-ceremonial rounded-sm border border-[#D6B46C]/65 bg-[#FAF7F2]/90 px-4 py-1.5 text-[0.75rem] font-medium tracking-[0.22em] text-[#231A15] uppercase shadow-sm backdrop-blur-sm">
            Tap to Open
          </span>
        </button>
      </div>
    </div>
  );
}
