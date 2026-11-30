import { useCallback, useEffect, useState } from 'react';
import { FloatingPetals } from './components/interactive/FloatingPetals';
import { StageAOpening } from './components/stages/StageAOpening';
import { StageBFamily } from './components/stages/StageBFamily';
import { StageCDetails } from './components/stages/StageCDetails';
import { StageDClosing } from './components/stages/StageDClosing';
import { CinematicControls } from './components/video/CinematicControls';
import { PersistentCinemaLayer, type LightingMode } from './components/video/PersistentCinemaLayer';
import { useLenisScroll } from './hooks/useLenisScroll';
import { useReducedMotion } from './hooks/useReducedMotion';
import { ambientAudio } from './utils/ambientAudio';

const LIGHTING_STORAGE_KEY = 'garden_of_noor_lighting';
const LIGHTING_ORDER: LightingMode[] = ['twilight', 'golden', 'moonlight'];

function getInitialLighting(): LightingMode {
  try {
    const saved = window.sessionStorage.getItem(LIGHTING_STORAGE_KEY) as LightingMode | null;
    if (saved && LIGHTING_ORDER.includes(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access restrictions
  }
  return 'twilight';
}

export function App() {
  const prefersReducedMotion = useReducedMotion();
  const [videoPlaying, setVideoPlaying] = useState(true);
  const [lighting, setLighting] = useState<LightingMode>(getInitialLighting);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useLenisScroll(true, prefersReducedMotion);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      ambientAudio.dispose();
    };
  }, []);

  const handleToggleVideo = useCallback(() => {
    setVideoPlaying((prev) => !prev);
  }, []);

  const handleCycleLighting = useCallback(() => {
    setLighting((prev) => {
      const next = LIGHTING_ORDER[(LIGHTING_ORDER.indexOf(prev) + 1) % LIGHTING_ORDER.length];
      try {
        window.sessionStorage.setItem(LIGHTING_STORAGE_KEY, next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const handleToggleAudio = useCallback(() => {
    if (audioPlaying) {
      ambientAudio.stop();
      setAudioPlaying(false);
    } else {
      setAudioPlaying(ambientAudio.start());
    }
  }, [audioPlaying]);

  const handleToggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      void document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      void document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  return (
    <main className="relative min-h-screen w-full bg-[#10182B] text-[#E3D1AD]">
      {/* Single Persistent Continuous 43.25s Seamless-Loop Cinema Layer */}
      <PersistentCinemaLayer
        playing={videoPlaying}
        lighting={lighting}
        prefersReducedMotion={prefersReducedMotion}
      />

      {/* Delicate Depth-Layered Rose Petals */}
      <FloatingPetals prefersReducedMotion={prefersReducedMotion} />

      {/* Four Connected Editorial Stages */}
      <StageAOpening lighting={lighting} prefersReducedMotion={prefersReducedMotion} />
      <StageBFamily prefersReducedMotion={prefersReducedMotion} />
      <StageCDetails prefersReducedMotion={prefersReducedMotion} />
      <StageDClosing prefersReducedMotion={prefersReducedMotion} />

      {/* Minimalist 4-Icon Cinematic Controls */}
      <CinematicControls
        videoPlaying={videoPlaying}
        onToggleVideo={handleToggleVideo}
        lighting={lighting}
        onCycleLighting={handleCycleLighting}
        audioPlaying={audioPlaying}
        onToggleAudio={handleToggleAudio}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
      />
    </main>
  );
}

export default App;
