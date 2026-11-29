import { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { ClosingAndRsvpDrawer } from './components/ClosingAndRsvpDrawer';
import { EditorialSchedule } from './components/EditorialSchedule';
import { HingedDoors } from './components/HingedDoors';
import { NoorWebGLStage } from './components/NoorWebGLStage';
import { SunlitHero } from './components/SunlitHero';
import { useLenisScroll } from './hooks/useLenisScroll';
import { useReducedMotion } from './hooks/useReducedMotion';
import { ambientAudio } from './utils/ambientAudio';

export function App() {
  const prefersReducedMotion = useReducedMotion();
  const [doorsMounted, setDoorsMounted] = useState(true);
  const [doorsOpening, setDoorsOpening] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);

  const scrollProgressRef = useRef(0);
  const openSpinRef = useRef(0);

  // Lock scroll until hinged palace doors start opening
  useEffect(() => {
    const locked = doorsMounted && !doorsOpening;
    document.documentElement.style.overflowY = locked ? 'hidden' : 'auto';
    document.body.style.overflowY = locked ? 'hidden' : 'auto';
    return () => {
      document.documentElement.style.overflowY = 'auto';
      document.body.style.overflowY = 'auto';
    };
  }, [doorsMounted, doorsOpening]);

  useEffect(() => {
    return () => {
      ambientAudio.dispose();
    };
  }, []);

  // Track normalized scroll progress (0..1) for R3F 3D artifacts
  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      scrollProgressRef.current = Math.min(Math.max(window.scrollY / max, 0), 1);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useLenisScroll(!doorsMounted, prefersReducedMotion);

  const handleOpeningStart = useCallback(() => {
    setDoorsOpening(true);
    const started = ambientAudio.start();
    if (started) {
      setAudioPlaying(true);
    }
  }, []);

  const handleDoorsOpened = useCallback(() => {
    setDoorsMounted(false);
  }, []);

  const handleToggleAudio = useCallback(() => {
    if (audioPlaying) {
      ambientAudio.stop();
      setAudioPlaying(false);
    } else {
      const started = ambientAudio.start();
      setAudioPlaying(started);
    }
  }, [audioPlaying]);

  return (
    <main className="relative min-h-screen w-full bg-[#F5EFE6] text-[#231A15]">
      <NoorWebGLStage
        doorsOpening={doorsOpening}
        doorsOpened={!doorsMounted}
        scrollProgressRef={scrollProgressRef}
        openSpinRef={openSpinRef}
        prefersReducedMotion={prefersReducedMotion}
      />

      {doorsMounted && (
        <HingedDoors
          isOpening={doorsOpening}
          prefersReducedMotion={prefersReducedMotion}
          openSpinRef={openSpinRef}
          onOpened={handleDoorsOpened}
        />
      )}

      {/* Top-most interactive Tap to Open button (z-[60], above z-30 doors & z-[40] WebGL stage) */}
      {doorsMounted && !doorsOpening && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Open Wedding Reception Invitation"
          className="pointer-events-none fixed inset-0 z-[60] flex flex-col items-center justify-center px-6"
        >
          <button
            type="button"
            onClick={handleOpeningStart}
            aria-label="Tap to Open Invitation"
            className="pointer-events-auto flex cursor-pointer flex-col items-center focus-visible:outline-2"
          >
            <span className="h-48 w-48 rounded-full sm:h-52 sm:w-52" />
            <span className="btn-gold-architectural font-ceremonial mt-14 rounded-sm px-5 py-2 text-[0.75rem] font-semibold tracking-[0.22em] uppercase">
              Tap to Open
            </span>
          </button>
        </div>
      )}

      <SunlitHero
        doorsOpening={doorsOpening}
        prefersReducedMotion={prefersReducedMotion}
      />

      {doorsOpening && (
        <button
          type="button"
          onClick={handleToggleAudio}
          aria-label={audioPlaying ? 'Mute ambient soundscape' : 'Play ambient soundscape'}
          aria-pressed={audioPlaying}
          className="btn-alabaster-architectural fixed bottom-4 right-4 z-30 inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full sm:bottom-6 sm:right-6"
        >
          {audioPlaying ? (
            <Volume2 className="h-4 w-4 text-[#B89047]" />
          ) : (
            <VolumeX className="h-4 w-4 text-[#635449]" />
          )}
        </button>
      )}
      <EditorialSchedule prefersReducedMotion={prefersReducedMotion} />
      <ClosingAndRsvpDrawer prefersReducedMotion={prefersReducedMotion} />
    </main>
  );
}

export default App;
