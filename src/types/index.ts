export type ExperiencePhase = 'cover' | 'doors' | 'entering' | 'sanctuary';

export interface DuaWish {
  id: string;
  name: string;
  attending: 'attending' | 'blessings';
  guests: number;
  message: string;
  createdAt: string;
}

export interface CountdownState {
  phase: 'upcoming' | 'live' | 'completed';
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}
