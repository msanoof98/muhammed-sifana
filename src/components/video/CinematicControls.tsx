import { Maximize2, Minimize2, Moon, Pause, Play, Sun, Volume2, VolumeX } from 'lucide-react';
import type { LightingMode } from '../video/PersistentCinemaLayer';

interface CinematicControlsProps {
  videoPlaying: boolean;
  onToggleVideo: () => void;
  lighting: LightingMode;
  onToggleLighting: () => void;
  audioPlaying: boolean;
  onToggleAudio: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

/**
 * Minimalist twilight control bar for video playback, ambient lighting,
 * optional ambient audio, and fullscreen viewing.
 */
export function CinematicControls({
  videoPlaying,
  onToggleVideo,
  lighting,
  onToggleLighting,
  audioPlaying,
  onToggleAudio,
  isFullscreen,
  onToggleFullscreen,
}: CinematicControlsProps) {
  const btnClass =
    'inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#C8B7B1] transition-colors duration-200 hover:bg-[#B58B51]/15 hover:text-[#E3D1AD] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#B58B51]';

  return (
    <div
      role="toolbar"
      aria-label="Cinematic Controls"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-1 rounded-full border border-[#B58B51]/30 bg-[#10182B]/75 px-2 py-1 backdrop-blur-md sm:bottom-7 sm:right-7"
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
        onClick={onToggleLighting}
        aria-label={lighting === 'moonlit' ? 'Switch to warmer golden lighting' : 'Switch to moonlit lighting'}
        aria-pressed={lighting === 'golden'}
        title={lighting === 'moonlit' ? 'Golden lighting' : 'Moonlit lighting'}
        className={btnClass}
      >
        {lighting === 'golden' ? (
          <Sun className="h-3.5 w-3.5 text-[#B58B51]" />
        ) : (
          <Moon className="h-3.5 w-3.5" />
        )}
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
          <Volume2 className="h-3.5 w-3.5 text-[#B58B51]" />
        ) : (
          <VolumeX className="h-3.5 w-3.5" />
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
          <Minimize2 className="h-3.5 w-3.5 text-[#B58B51]" />
        ) : (
          <Maximize2 className="h-3.5 w-3.5" />
        )}
      </button>
    </div>
  );
}
