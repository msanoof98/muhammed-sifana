import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Volume2, VolumeX } from 'lucide-react';
import { GardenStage3D, type StageKinematics } from './components/canvas/GardenStage3D';
import { StaticSceneFallback } from './components/canvas/StaticSceneFallback';
import { WebGLErrorBoundary } from './components/canvas/WebGLErrorBoundary';
import { SceneAInvitation } from './components/scenes/SceneAInvitation';
import { SceneBEntranceOverlay } from './components/scenes/SceneBEntranceOverlay';
import { SceneCRoyalPavilion } from './components/scenes/SceneCRoyalPavilion';
import { SceneDCelebration } from './components/scenes/SceneDCelebration';
import { SceneEClosing } from './components/scenes/SceneEClosing';
import { useLenisScroll } from './hooks/useLenisScroll';
import { useReducedMotion } from './hooks/useReducedMotion';
import type { ExperiencePhase } from './types';
import { ambientAudio } from './utils/ambientAudio';

export function App() {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<ExperiencePhase>('cover');
  const [audioPlaying, setAudioPlaying] = useState(false);

  const kinematicsRef = useRef<StageKinematics>({
    doorAngle: 0,
    cameraProgress: 0,
    lightBloom: 0,
  });
  const scrollProgressRef = useRef(0);
  const entranceTlRef = useRef<gsap.core.Timeline | null>(null);

  // Lock vertical scroll while the sealed invitation & portal entrance play
  useEffect(() => {
    const locked = phase !== 'sanctuary';
    document.documentElement.style.overflowY = locked ? 'hidden' : 'auto';
    document.body.style.overflowY = locked ? 'hidden' : 'auto';
    return () => {
      document.documentElement.style.overflowY = 'auto';
      document.body.style.overflowY = 'auto';
    };
  }, [phase]);

  // Normalized scroll progress (0..1) fed directly to R3F camera & jhumar
  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      scrollProgressRef.current = Math.min(Math.max(window.scrollY / max, 0), 1);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    return () => {
      entranceTlRef.current?.kill();
      ambientAudio.dispose();
    };
  }, []);

  useLenisScroll(phase === 'sanctuary', prefersReducedMotion);

  const handleSkipIntro = useCallback(() => {
    entranceTlRef.current?.kill();
    kinematicsRef.current = {
      doorAngle: 1.72,
      cameraProgress: 1,
      lightBloom: 0,
    };
    setPhase('sanctuary');
  }, []);

  const handleEnterGarden = useCallback(() => {
    const started = ambientAudio.start();
    if (started) setAudioPlaying(true);

    if (prefersReducedMotion) {
      handleSkipIntro();
      return;
    }

    setPhase('entering');
    entranceTlRef.current?.kill();

    const tl = gsap.timeline({
      onComplete: () => {
        setPhase('sanctuary');
      },
    });

    // 1. Subtle approach + latch crack breakaway
    tl.to(kinematicsRef.current, {
      cameraProgress: 0.14,
      doorAngle: 0.06,
      duration: 0.45,
      ease: 'power2.inOut',
    })
      // 2. Heavy ivory double doors swing inward around real outer hinges
      .to(
        kinematicsRef.current,
        {
          doorAngle: 1.72,
          duration: 1.75,
          ease: 'power3.inOut',
        },
        0.38,
      )
      // 3. Camera dollies smoothly through the open doorway into the Royal Pavilion
      .to(
        kinematicsRef.current,
        {
          cameraProgress: 1,
          duration: 1.75,
          ease: 'power2.inOut',
        },
        0.88,
      )
      // 4. Warm golden morning light bloom peaks as guest crosses threshold
      .to(
        kinematicsRef.current,
        {
          lightBloom: 0.9,
          duration: 0.7,
          ease: 'power2.out',
        },
        1.15,
      )
      .to(
        kinematicsRef.current,
        {
          lightBloom: 0,
          duration: 0.85,
          ease: 'power2.inOut',
        },
        1.85,
      );

    entranceTlRef.current = tl;
  }, [prefersReducedMotion, handleSkipIntro]);

  const handleToggleAudio = useCallback(() => {
    if (audioPlaying) {
      ambientAudio.stop();
      setAudioPlaying(false);
    } else {
      setAudioPlaying(ambientAudio.start());
    }
  }, [audioPlaying]);

  return (
    <main className="relative min-h-screen w-full bg-[#FDF6F4] text-[#3B1820]">
      {/* Persistent 3D WebGL Architectural Stage (Mughal Doors -> Royal Pavilion & 22k Gold Jhumar) */}
      <WebGLErrorBoundary fallback={<StaticSceneFallback phase={phase} />}>
        <GardenStage3D
          phase={phase}
          kinematicsRef={kinematicsRef}
          scrollProgressRef={scrollProgressRef}
          prefersReducedMotion={prefersReducedMotion}
        />
      </WebGLErrorBoundary>

      {/* Scene A — The Invitation Cover */}
      <SceneAInvitation
        visible={phase === 'cover'}
        onEnter={handleEnterGarden}
        onSkip={handleSkipIntro}
        prefersReducedMotion={prefersReducedMotion}
      />

      {/* Scene B — Portal Entrance Caption */}
      <SceneBEntranceOverlay active={phase === 'entering'} />

      {/* Scenes C, D & E — Connected Editorial Scroll Journey */}
      <div className="relative z-10">
        <SceneCRoyalPavilion
          visible={phase === 'sanctuary'}
          prefersReducedMotion={prefersReducedMotion}
        />

        {phase === 'sanctuary' && (
          <>
            <SceneDCelebration prefersReducedMotion={prefersReducedMotion} />
            <SceneEClosing prefersReducedMotion={prefersReducedMotion} />
          </>
        )}
      </div>

      {/* Subtle Ambient Soundscape Toggle */}
      {phase !== 'cover' && (
        <button
          type="button"
          onClick={handleToggleAudio}
          aria-label={audioPlaying ? 'Mute ambient soundscape' : 'Play ambient soundscape'}
          aria-pressed={audioPlaying}
          className="btn-vellum-outline fixed bottom-5 right-5 z-40 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full sm:bottom-7 sm:right-7"
        >
          {audioPlaying ? (
            <Volume2 className="h-4 w-4 text-[#8A651E]" />
          ) : (
            <VolumeX className="h-4 w-4 text-[#6E474F]" />
          )}
        </button>
      )}
    </main>
  );
}

export default App;
