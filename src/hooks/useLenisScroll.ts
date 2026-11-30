import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let activeLenis: Lenis | null = null;

/**
 * Smoothly scrolls to a target section ID using the active Lenis instance when available.
 */
export function scrollToSection(id: string, immediate = false) {
  const target = document.getElementById(id);
  if (!target) return;

  if (activeLenis && !immediate) {
    activeLenis.scrollTo(target, { duration: 1.35 });
    return;
  }

  target.scrollIntoView({
    behavior: immediate ? 'auto' : 'smooth',
    block: 'start',
  });
}

/**
 * Initializes Lenis smooth scrolling and synchronizes it with GSAP ScrollTrigger.
 * Disabled cleanly when `enabled` is false or `prefersReducedMotion` is true.
 */
export function useLenisScroll(enabled: boolean, prefersReducedMotion: boolean) {
  useEffect(() => {
    if (!enabled || prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    activeLenis = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      if (activeLenis === lenis) {
        activeLenis = null;
      }
    };
  }, [enabled, prefersReducedMotion]);
}
