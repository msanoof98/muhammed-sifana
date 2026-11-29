import { StageAOpening } from './components/stages/StageAOpening';
import { StageBPavilion } from './components/stages/StageBPavilion';
import { StageCDetails } from './components/stages/StageCDetails';
import { useLenisScroll } from './hooks/useLenisScroll';
import { useReducedMotion } from './hooks/useReducedMotion';

export function App() {
  const prefersReducedMotion = useReducedMotion();

  useLenisScroll(true, prefersReducedMotion);

  return (
    <main className="relative min-h-screen w-full bg-[#10182B] text-[#E3D1AD]">
      {/* Stage A — Cinematic Opening (Palace Establishing Footage) */}
      <StageAOpening prefersReducedMotion={prefersReducedMotion} />

      {/* Stage B — Royal Pavilion Reveal (Chandelier & Pavilion Footage) */}
      <StageBPavilion prefersReducedMotion={prefersReducedMotion} />

      {/* Stage C — Reception Details (Date, Time, Venue, Directions, Calendar, RSVP, Share) */}
      <StageCDetails prefersReducedMotion={prefersReducedMotion} />
    </main>
  );
}

export default App;
