/**
 * Subtle procedural WebAudio Tanpura-inspired warm drone & gentle chime
 * unlocked strictly on user gesture, with smooth exponential fade.
 */
class AmbientSoundscape {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private oscs: OscillatorNode[] = [];
  private active = false;

  start(): boolean {
    if (typeof window === 'undefined') return false;
    if (this.active) return true;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return false;

      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }

      const master = this.ctx.createGain();
      master.gain.setValueAtTime(0.0001, this.ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.045, this.ctx.currentTime + 2.4);

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(640, this.ctx.currentTime);

      filter.connect(master);
      master.connect(this.ctx.destination);

      // Gentle D-major / Yaman-inspired resonant harmonic drone (D3, A3, D4, F#4)
      const freqs = [146.83, 220.0, 293.66, 369.99];
      this.oscs = freqs.map((freq, idx) => {
        const osc = this.ctx!.createOscillator();
        const oscGain = this.ctx!.createGain();
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, this.ctx!.currentTime);
        oscGain.gain.setValueAtTime(idx === 0 ? 0.42 : 0.18 / (idx + 1), this.ctx!.currentTime);
        osc.connect(oscGain);
        oscGain.connect(filter);
        osc.start();
        return osc;
      });

      this.masterGain = master;
      this.active = true;
      return true;
    } catch {
      return false;
    }
  }

  stop(): void {
    if (!this.ctx || !this.masterGain || !this.active) return;
    const now = this.ctx.currentTime;
    try {
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
      const oldOscs = this.oscs;
      window.setTimeout(() => {
        oldOscs.forEach((o) => {
          try {
            o.stop();
            o.disconnect();
          } catch {
            // ignore
          }
        });
      }, 650);
    } catch {
      // ignore
    }
    this.oscs = [];
    this.active = false;
  }

  dispose(): void {
    this.stop();
    if (this.ctx) {
      void this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}

export const ambientAudio = new AmbientSoundscape();
