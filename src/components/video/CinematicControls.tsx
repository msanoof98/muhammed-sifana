import { Volume2, VolumeX } from 'lucide-react';

interface CinematicControlsProps {
  audioPlaying: boolean;
  onToggleAudio: () => void;
}

/**
 * Single understated, borderless mute/unmute icon positioned in the bottom-right corner
 * so it blends naturally into the twilight cinema atmosphere.
 */
export function CinematicControls({
  audioPlaying,
  onToggleAudio,
}: CinematicControlsProps) {
  return (
    <button
      type="button"
      onClick={onToggleAudio}
      aria-label={audioPlaying ? 'Mute background music' : 'Play background music'}
      aria-pressed={audioPlaying}
      title={audioPlaying ? 'Mute music' : 'Play music'}
      className="fixed bottom-5 right-5 z-40 inline-flex h-11 w-11 cursor-pointer items-center justify-center text-[#E3D1AD] opacity-65 transition-opacity duration-300 hover:opacity-100 focus-visible:opacity-100 focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#C8A45D]"
      style={{
        filter: 'drop-shadow(0 2px 8px rgba(6, 9, 15, 0.85))',
        bottom: 'max(1.25rem, env(safe-area-inset-bottom))',
        right: 'max(1.25rem, env(safe-area-inset-right))',
      }}
    >
      {audioPlaying ? (
        <Volume2 className="h-4.5 w-4.5 text-[#E3D1AD]" strokeWidth={1.6} />
      ) : (
        <VolumeX className="h-4.5 w-4.5 text-[#C8A45D]" strokeWidth={1.6} />
      )}
    </button>
  );
}
