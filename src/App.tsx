import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Volume2, VolumeX } from 'lucide-react';
import { TwilightStage3D, type TwilightKinematics } from './components/canvas/TwilightStage3D';
import { WebGLErrorBoundary } from './components/canvas/WebGLErrorBoundary';
import { Act01Arrival } from './components/scenes/twilight/Act01Arrival';
import { Act02Garden } from './components/scenes/twilight/Act02Garden';
import { Act03RoyalEntrance } from './components/scenes/twilight/Act03RoyalEntrance';
import { Act04Conservatory } from './components/scenes/twilight/Act04Conservatory';
import { Act05PavilionReveal } from './components/scenes/twilight/Act05PavilionReveal';
import { Act06Celebration } from './components/scenes/twilight/Act06Celebration';
import { useLenisScroll } from './hooks/useLenisScroll';
import { useReducedMotion } from './hooks/useReducedMotion';
import type { ExperiencePhase } from './types';
import { ambientAudio } from './utils/ambientAudio';

function TwilightWebGLFallback() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_50%_30%,#26344A_0%,#10182B_75%)]"
    />
  );
}

export function App() {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<ExperiencePhase>('cover');
  const [audioPlaying, setAudioPlaying] = useState(false);

  const kinematicsRef = useRef<TwilightKinematics>({
    doorAngle: 0,
    cameraProgress: 0,
    amberBloom: 0,
  });
  const scrollProgressRef = useRef(0);
  const entranceTlRef = useRef<gsap.core.Timeline | null>(null);

  // Lock vertical scroll before entering sanctuary
  useEffect(() => {
    const locked = phase !== 'sanctuary';
    document.documentElement.style.overflowY = locked ? 'hidden' : 'auto';
    document.body.style.overflowY = locked ? 'hidden' : 'auto';
    return () => {
      document.documentElement.style.overflowY = 'auto';
      document.body.style.overflowY = 'auto';
    };
  }, [phase]);

  // Normalized scroll progress (0..1) fed to 3D chandelier & subtle camera drift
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

  const handleApproachDoors = useCallback(() => {
    const started = ambientAudio.start();
    if (started) setAudioPlaying(true);

    entranceTlRef.current?.kill();
    kinematicsRef.current = {
      doorAngle: 0,
      cameraProgress: 0,
      amberBloom: 0,
    };
    setPhase('doors');
  }, []);

  const handleSkipIntro = useCallback(() => {
    entranceTlRef.current?.kill();
    kinematicsRef.current = {
      doorAngle: 1.72,
      cameraProgress: 1,
      amberBloom: 0,
    };
    setPhase('sanctuary');
  }, []);

  const handleUnlatchDoors = useCallback(() => {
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

    // 1. Approach doors + slight unlatch + threshold amber glow starts escaping
    tl.to(kinematicsRef.current, {
      cameraProgress: 0.14,
      doorAngle: 0.08,
      amberBloom: 0.3,
      duration: 0.5,
      ease: 'power2.inOut',
    })
      // 2. Heavy carved teakwood double doors swing inward on outer hinges
      .to(
        kinematicsRef.current,
        {
          doorAngle: 1.72,
          duration: 1.8,
          ease: 'power3.inOut',
        },
        0.4,
      )
      // 3. Camera dollies smoothly through doorway into glass conservatory & chandelier
      .to(
        kinematicsRef.current,
        {
          cameraProgress: 1,
          duration: 1.85,
          ease: 'power2.inOut',
        },
        0.9,
      )
      // 4. Warm golden threshold bloom swells as viewer crosses the jamb, then settles
      .to(
        kinematicsRef.current,
        {
          amberBloom: 0.95,
          duration: 0.65,
          ease: 'power2.out',
        },
        1.15,
      )
      .to(
        kinematicsRef.current,
        {
          amberBloom: 0,
          duration: 0.9,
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
    <main className="relative min-h-screen w-full bg-[#10182B] text-[#E3D1AD]">
      {/* Persistent Balanced Twilight 3D Stage (Doors -> Conservatory -> Chandelier) */}
      <WebGLErrorBoundary fallback={<TwilightWebGLFallback />}>
        <TwilightStage3D
          kinematicsRef={kinematicsRef}
          scrollProgressRef={scrollProgressRef}
          prefersReducedMotion={prefersReducedMotion}
        />
      </WebGLErrorBoundary>

      {/* Act 01 — The Arrival (Blue-Hour Palace & RAEA Titles) */}
      <Act01Arrival
        visible={phase === 'cover'}
        onEnterDoors={handleApproachDoors}
        onSkipToSanctuary={handleSkipIntro}
        prefersReducedMotion={prefersReducedMotion}
      />

      {/* Act 03 — The Royal Entrance (Interactive Carved Doors Portal) */}
      <Act03RoyalEntrance
        phase={phase}
        onUnlatchDoors={handleUnlatchDoors}
        onSkip={handleSkipIntro}
      />

      {/* Connected 6-Act Sanctuary Journey */}
      <div className="relative z-10">
        <Act05PavilionReveal
          visible={phase === 'sanctuary'}
          prefersReducedMotion={prefersReducedMotion}
        />

        {phase === 'sanctuary' && (
          <>
            <Act02Garden prefersReducedMotion={prefersReducedMotion} />
            <Act04Conservatory prefersReducedMotion={prefersReducedMotion} />
            <Act06Celebration prefersReducedMotion={prefersReducedMotion} />
          </>
        )}
      </div>

      {/* Subtle Controls in Sanctuary / Doors */}
      {phase === 'sanctuary' && (
        <button
          type="button"
          onClick={handleApproachDoors}
          className="btn-twilight-outline font-ui fixed left-5 top-5 z-40 inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-full px-4 py-2 text-[0.68rem] font-medium tracking-[0.16em] uppercase sm:left-7 sm:top-7"
        >
          Replay Entrance
        </button>
      )}

      {phase !== 'cover' && (
        <button
          type="button"
          onClick={handleToggleAudio}
          aria-label={audioPlaying ? 'Mute ambient soundscape' : 'Play ambient soundscape'}
          aria-pressed={audioPlaying}
          className="btn-twilight-outline fixed bottom-5 right-5 z-40 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full sm:bottom-7 sm:right-7"
        >
          {audioPlaying ? (
            <Volume2 className="h-4 w-4 text-[#B58B51]" />
          ) : (
            <VolumeX className="h-4 w-4 text-[#C8B7B1]" />
          )}
        </button>
      )}
    </main>
  );
}

export default App;
