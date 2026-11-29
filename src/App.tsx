import { useCallback, useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { StageAOpening } from './components/stages/StageAOpening';
import { StageBPavilion } from './components/stages/StageBPavilion';
import { StageCDetails } from './components/stages/StageCDetails';
import { useLenisScroll } from './hooks/useLenisScroll';
import { useReducedMotion } from './hooks/useReducedMotion';
import { ambientAudio } from './utils/ambientAudio';

export function App() {
  const prefersReducedMotion = useReducedMotion();
  const [audioPlaying, setAudioPlaying] = useState(false);

  useLenisScroll(true, prefersReducedMotion);

  useEffect(() => {
    return () => {
      ambientAudio.dispose();
    };
  }, []);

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
      {/* Stage A — Cinematic Opening (Palace Establishing Footage) */}
      <StageAOpening prefersReducedMotion={prefersReducedMotion} />

      {/* Stage B — Royal Pavilion Reveal (Chandelier & Pavilion Footage) */}
      <StageBPavilion prefersReducedMotion={prefersReducedMotion} />

      {/* Stage C — Reception Details (Date, Time, Venue, Directions, Calendar, RSVP, Share) */}
      <StageCDetails prefersReducedMotion={prefersReducedMotion} />

      {/* Subtle Ambient Soundscape Toggle */}
      <button
        type="button"
        onClick={handleToggleAudio}
        aria-label={audioPlaying ? 'Mute ambient soundscape' : 'Play ambient soundscape'}
        aria-pressed={audioPlaying}
        className="btn-twilight-outline fixed bottom-5 right-5 z-40 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full sm:bottom-7 sm:right-7"
      >
        {audioPlaying ? (
          <Volume2 className="h-4 w-4 text-[#B58B51]" />
        ) : (
          <VolumeX className="h-4 w-4 text-[#C8B7B1]" />
        )}
      </button>
    </main>
  );
}

export default App;
