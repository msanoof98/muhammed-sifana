import { useCallback, useEffect, useState } from 'react';
import { FloatingPetals } from './components/interactive/FloatingPetals';
import { ScrollProgressBar } from './components/interactive/ScrollProgressBar';
import { StageAOpening } from './components/stages/StageAOpening';
import { StageBFamily } from './components/stages/StageBFamily';
import { StageCDetails } from './components/stages/StageCDetails';
import { StageDClosing } from './components/stages/StageDClosing';
import { CinematicControls } from './components/video/CinematicControls';
import {
  PersistentCinemaLayer,
  type ChapterIndex,
  type LightingMode,
} from './components/video/PersistentCinemaLayer';
import { scrollToSection, useLenisScroll } from './hooks/useLenisScroll';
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
  const [activeChapter, setActiveChapter] = useState<ChapterIndex>(0);
  const [lighting, setLighting] = useState<LightingMode>(getInitialLighting);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useLenisScroll(true, prefersReducedMotion);

  // Sync active background video chapter smoothly with scroll position
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter]'));
    if (sections.length === 0) return;

    const ratios = new Map<Element, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target, entry.intersectionRatio);
        }
        let bestEl: Element | null = null;
        let bestRatio = 0;
        for (const [el, ratio] of ratios.entries()) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestEl = el;
          }
        }
        if (bestEl) {
          const ch = Number(bestEl.getAttribute('data-chapter'));
          if (ch === 0 || ch === 1 || ch === 2) {
            setActiveChapter(ch);
          }
        }
      },
      { threshold: [0.15, 0.35, 0.55, 0.75] },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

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

  const handleEnterInvitation = useCallback(() => {
    if (!audioPlaying) {
      setAudioPlaying(ambientAudio.start());
    }
    scrollToSection('stage-invitation', prefersReducedMotion);
  }, [audioPlaying, prefersReducedMotion]);

  const handleToggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      void document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      void document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  return (
    <main className="relative min-h-screen w-full bg-[#0A0E16] text-[#E3D1AD]">
      {/* Fixed 1.5px Antique-Gold Scroll-Progress Hairline */}
      <ScrollProgressBar />

      {/* Chaptered Cinematic Video Background (3 Dedicated Scenes) */}
      <PersistentCinemaLayer
        playing={videoPlaying}
        activeChapter={activeChapter}
        lighting={lighting}
        prefersReducedMotion={prefersReducedMotion}
      />

      {/* Delicate Depth-Layered Rose Petals */}
      <FloatingPetals prefersReducedMotion={prefersReducedMotion} />

      {/* Chapter 1: Opening Hero */}
      <StageAOpening
        lighting={lighting}
        prefersReducedMotion={prefersReducedMotion}
        onEnterInvitation={handleEnterInvitation}
      />

      {/* Chapter 2: Family Invitation & Quranic Verse */}
      <StageBFamily prefersReducedMotion={prefersReducedMotion} />

      {/* Chapter 3: Countdown, Venue, Actions & Closing Signature */}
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
