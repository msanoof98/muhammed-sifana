import type { CountdownState } from '../types';

export function computeCountdown(startIso: string, endIso: string): CountdownState {
  const now = Date.now();
  const start = new Date(startIso).getTime();
  const end = new Date(endIso).getTime();

  if (now >= end) {
    return { phase: 'completed', days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  if (now >= start) {
    return { phase: 'live', days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const diff = Math.max(0, start - now);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { phase: 'upcoming', days, hours, minutes, seconds };
}
