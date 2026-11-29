/**
 * Background ambient audio controller.
 * Plays `/media/audio/ambient-bg.mp3` on explicit user gesture with smooth
 * volume fade-in/out, looping continuously while unmuted.
 */
class AmbientSoundscape {
  private audio: HTMLAudioElement | null = null;
  private fadeTimer: number | null = null;
  private active = false;
  private readonly targetVolume = 0.28;

  private clearFade(): void {
    if (this.fadeTimer !== null) {
      window.clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
  }

  start(): boolean {
    if (typeof window === 'undefined') return false;
    if (this.active && this.audio) return true;

    try {
      if (!this.audio) {
        const el = new Audio('/media/audio/ambient-bg.mp3');
        el.loop = true;
        el.preload = 'metadata';
        el.volume = 0;
        this.audio = el;
      }

      this.clearFade();
      this.audio.volume = 0;
      void this.audio.play().catch(() => {});

      const stepMs = 50;
      const steps = 7; // ~0.35s crisp fade-in so music is audible immediately
      let count = 0;
      this.fadeTimer = window.setInterval(() => {
        if (!this.audio) {
          this.clearFade();
          return;
        }
        count += 1;
        this.audio.volume = Math.min(this.targetVolume, (this.targetVolume * count) / steps);
        if (count >= steps) {
          this.clearFade();
        }
      }, stepMs);

      this.active = true;
      return true;
    } catch {
      return false;
    }
  }

  stop(): void {
    if (!this.audio || !this.active) return;
    this.clearFade();

    const el = this.audio;
    const startVol = el.volume;
    const steps = 10; // ~0.5s gentle fade-out
    let count = 0;

    this.fadeTimer = window.setInterval(() => {
      count += 1;
      el.volume = Math.max(0, startVol * (1 - count / steps));
      if (count >= steps) {
        this.clearFade();
        el.pause();
      }
    }, 50);

    this.active = false;
  }

  dispose(): void {
    this.clearFade();
    if (this.audio) {
      this.audio.pause();
      this.audio.src = '';
      this.audio = null;
    }
    this.active = false;
  }
}

export const ambientAudio = new AmbientSoundscape();
