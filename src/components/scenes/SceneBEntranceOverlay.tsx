import { INVITATION } from '../../constants/tokens';

interface SceneBEntranceOverlayProps {
  active: boolean;
}

/**
 * Scene B — Poetic whisper overlay while the 3D Mughal Double Doors swing open
 * on their outer hinges and the camera glides into the Royal Pavilion.
 */
export function SceneBEntranceOverlay({ active }: SceneBEntranceOverlayProps) {
  if (!active) return null;

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-12 z-20 flex flex-col items-center px-6 text-center transition-opacity duration-700"
    >
      <p className="font-ui text-[0.75rem] font-medium tracking-[0.28em] text-[#8A651E] uppercase drop-shadow-[0_1px_8px_rgba(253,246,244,0.95)]">
        Entering {INVITATION.projectTitle}
      </p>
    </div>
  );
}
