import { useCallback, useEffect, useState } from 'react';
import { ClosingAndRsvpDrawer } from './components/ClosingAndRsvpDrawer';
import { EditorialSchedule } from './components/EditorialSchedule';
import { HingedDoors } from './components/HingedDoors';
import { SunlitHero } from './components/SunlitHero';
import { useLenisScroll } from './hooks/useLenisScroll';
import { useReducedMotion } from './hooks/useReducedMotion';
import { ambientAudio } from './utils/ambientAudio';

export function App() {
  const prefersReducedMotion = useReducedMotion();
  const [doorsMounted, setDoorsMounted] = useState(true);
  const [doorsOpening, setDoorsOpening] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);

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
      {doorsMounted && (
        <HingedDoors
          prefersReducedMotion={prefersReducedMotion}
          onOpeningStart={handleOpeningStart}
          onOpened={handleDoorsOpened}
        />
      )}

      <SunlitHero
        doorsOpening={doorsOpening}
        prefersReducedMotion={prefersReducedMotion}
        audioPlaying={audioPlaying}
        onToggleAudio={handleToggleAudio}
      />
      <EditorialSchedule prefersReducedMotion={prefersReducedMotion} />
      <ClosingAndRsvpDrawer prefersReducedMotion={prefersReducedMotion} />
    </main>
  );
}

export default App;
