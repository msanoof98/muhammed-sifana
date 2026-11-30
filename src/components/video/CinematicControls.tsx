import { Maximize2, Minimize2, Moon, Pause, Play, Sparkles, Sun, Volume2, VolumeX } from 'lucide-react';
import type { LightingMode } from '../video/PersistentCinemaLayer';

interface CinematicControlsProps {
  videoPlaying: boolean;
  onToggleVideo: () => void;
  lighting: LightingMode;
  onCycleLighting: () => void;
  audioPlaying: boolean;
  onToggleAudio: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

const LIGHTING_LABEL: Record<LightingMode, string> = {
  moonlight: 'Moonlight',
  twilight: 'Twilight',
  golden: 'Golden Hour',
};

/**
 * Minimalist translucent midnight-glass pill with four champagne-gold icons:
 * Play/Pause, 3-preset Ambient Lighting, Sound Mute/Unmute, and Fullscreen.
 */
export function CinematicControls({
  videoPlaying,
  onToggleVideo,
  lighting,
  onCycleLighting,
  audioPlaying,
  onToggleAudio,
  isFullscreen,
  onToggleFullscreen,
}: CinematicControlsProps) {
  const btnClass =
    'inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#B58B51] transition-colors duration-200 hover:bg-[#B58B51]/15 hover:text-[#E3D1AD] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#B58B51]';

  const LightingIcon =
    lighting === 'moonlight' ? Moon : lighting === 'golden' ? Sun : Sparkles;

  return (
    <div
      role="toolbar"
      aria-label="Cinematic Controls"
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-40 flex items-center gap-1 rounded-full border border-[#B58B51]/35 bg-[#10182B]/75 px-2 py-1 backdrop-blur-md sm:bottom-7 sm:right-7"
    >
      <button
        type="button"
        onClick={onToggleVideo}
        aria-label={videoPlaying ? 'Pause background film' : 'Play background film'}
        aria-pressed={videoPlaying}
        title={videoPlaying ? 'Pause film' : 'Play film'}
        className={btnClass}
      >
        {videoPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
      </button>

      <button
        type="button"
        onClick={onCycleLighting}
        aria-label={`Ambient lighting: ${LIGHTING_LABEL[lighting]}. Activate to switch preset.`}
        title={`Lighting: ${LIGHTING_LABEL[lighting]}`}
        className={btnClass}
      >
        <LightingIcon className="h-3.5 w-3.5" />
      </button>

      <button
        type="button"
        onClick={onToggleAudio}
        aria-label={audioPlaying ? 'Mute ambient audio' : 'Play ambient audio'}
        aria-pressed={audioPlaying}
        title={audioPlaying ? 'Mute audio' : 'Play ambient audio'}
        className={btnClass}
      >
        {audioPlaying ? (
          <Volume2 className="h-3.5 w-3.5" />
        ) : (
          <VolumeX className="h-3.5 w-3.5 opacity-75" />
        )}
      </button>

      <button
        type="button"
        onClick={onToggleFullscreen}
        aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
        aria-pressed={isFullscreen}
        title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
        className={btnClass}
      >
        {isFullscreen ? (
          <Minimize2 className="h-3.5 w-3.5" />
        ) : (
          <Maximize2 className="h-3.5 w-3.5" />
        )}
      </button>
    </div>
  );
}
