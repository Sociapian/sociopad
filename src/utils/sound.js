// Zero-dependency Web Audio API retro arcade sound synthesizer
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  _getCtx() {
    if (this.muted) return null;
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playTone(freq, duration = 0.1, type = 'sine', volume = 0.12) {
    const ctx = this._getCtx();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(volume, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {
      // Ignore audio errors when blocked by browser autoplay policy
    }
  }

  click() {
    this.playTone(520, 0.05, 'triangle', 0.08);
  }

  score() {
    this.playTone(660, 0.08, 'sine', 0.12);
    setTimeout(() => this.playTone(880, 0.12, 'sine', 0.12), 60);
  }

  jump() {
    this.playTone(340, 0.12, 'square', 0.06);
  }

  hit() {
    this.playTone(150, 0.22, 'sawtooth', 0.12);
  }

  win() {
    [523, 659, 784, 1046].forEach((f, i) => {
      setTimeout(() => this.playTone(f, 0.14, 'triangle', 0.12), i * 90);
    });
  }
}

export const sfx = new SoundEngine();
