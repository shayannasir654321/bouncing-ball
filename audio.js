/**
 * SECOND WIND: CORE ASCENT - LIGHTWEIGHT PROCEDURAL SOUND ENGINE
 * Clean, pleasant melodic synth chimes, crystalline glass clicks & level clear fanfare.
 * Zero continuous drone/hum, master volume capped at 0.15 max, zero distortion.
 */

export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.isMuted = false;
  }

  /**
   * Initializes AudioContext upon user gesture.
   */
  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) {
        console.warn('Web Audio API not supported on this device.');
        return;
      }
      this.ctx = new AudioCtx();

      // Master output limiter/gain - strictly capped at 0.15 max
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 0.15, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  /**
   * Toggle mute on / off. Returns new mute state (true if muted).
   */
  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.masterGain && this.ctx) {
      const targetGain = this.isMuted ? 0 : 0.15;
      this.masterGain.gain.setTargetAtTime(targetGain, this.ctx.currentTime, 0.05);
    }
    return this.isMuted;
  }

  /**
   * Crisp, melodic chime bounce (320Hz - 780Hz with snappy 0.12s decay).
   * Pitch gently scales with bounce charge ratio.
   * @param {number} chargeRatio - 0.0 to 1.0
   */
  playNormalBounce(chargeRatio = 0) {
    if (!this.ctx || this.isMuted) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    // Pleasant pentatonic frequency ramp (approx E4 to B5)
    const baseFreq = 340 + chargeRatio * 320;

    osc.type = 'sine';
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.25, now + 0.04);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.9, now + 0.12);

    gain.gain.setValueAtTime(0.35, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 0.13);
  }

  /**
   * Charged Super Bounce: Melodic dual-tone chime (440Hz + 660Hz) with bright chime finish.
   * @param {number} chargeRatio - 0.0 to 1.0
   */
  playSuperBounce(chargeRatio = 0.5) {
    if (!this.ctx || this.isMuted) return;
    const now = this.ctx.currentTime;

    const notes = [440, 660];
    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      const actualFreq = freq + chargeRatio * 180;
      osc.frequency.setValueAtTime(actualFreq, now + idx * 0.02);
      osc.frequency.exponentialRampToValueAtTime(actualFreq * 1.35, now + 0.06 + idx * 0.02);
      osc.frequency.exponentialRampToValueAtTime(actualFreq * 1.1, now + 0.16 + idx * 0.02);

      gain.gain.setValueAtTime(0.3, now + idx * 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18 + idx * 0.02);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now + idx * 0.02);
      osc.stop(now + 0.19 + idx * 0.02);
    });
  }

  /**
   * Golden Overdrive Slingshot Pad: Uplifting dual-arpeggio chime.
   */
  playOverdriveLaunch() {
    if (!this.ctx || this.isMuted) return;
    const now = this.ctx.currentTime;

    [523.25, 659.25, 783.99, 1046.50].forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.04);

      gain.gain.setValueAtTime(0.28, now + idx * 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.04 + 0.14);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now + idx * 0.04);
      osc.stop(now + idx * 0.04 + 0.15);
    });
  }

  /**
   * Fragile Crystalline Pad Shatter: Light, pleasant crystalline clicks & high chime.
   */
  playShatter() {
    if (!this.ctx || this.isMuted) return;
    const now = this.ctx.currentTime;

    // High crystalline sine blip
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(1480, now);
    osc.frequency.exponentialRampToValueAtTime(2200, now + 0.03);
    osc.frequency.exponentialRampToValueAtTime(800, now + 0.09);

    gain.gain.setValueAtTime(0.25, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 0.1);
  }

  /**
   * Bounce Back Emergency Shield Trigger: Protective melodic ring.
   */
  playShieldTrigger() {
    if (!this.ctx || this.isMuted) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(740, now + 0.08);

    gain.gain.setValueAtTime(0.35, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 0.23);
  }

  /**
   * Laser or Hazard Hit buzz (gentle, not harsh).
   */
  playHazardHit() {
    if (!this.ctx || this.isMuted) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(260, now);
    osc.frequency.exponentialRampToValueAtTime(120, now + 0.15);

    gain.gain.setValueAtTime(0.25, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 0.17);
  }

  /**
   * Fast-Fall Dive Pulse: Light air whisper.
   */
  playDivePulse() {
    if (!this.ctx || this.isMuted) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.08);

    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 0.09);
  }

  /**
   * Level Clear / Apex Portal Reached: Uplifting chord arpeggio (C Major 9th).
   */
  playLevelClear() {
    if (!this.ctx || this.isMuted) return;
    const now = this.ctx.currentTime;
    const notes = [392.00, 493.88, 587.33, 783.99, 987.77, 1174.66]; // G B D G B D

    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.07);

      gain.gain.setValueAtTime(0.3, now + idx * 0.07);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + 0.28);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now + idx * 0.07);
      osc.stop(now + idx * 0.07 + 0.3);
    });
  }

  /**
   * Mission Failure: Soft falling two-note sigh.
   */
  playGameOver() {
    if (!this.ctx || this.isMuted) return;
    const now = this.ctx.currentTime;

    [260, 195].forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.12);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.75, now + idx * 0.12 + 0.22);

      gain.gain.setValueAtTime(0.25, now + idx * 0.12);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.12 + 0.22);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now + idx * 0.12);
      osc.stop(now + idx * 0.12 + 0.23);
    });
  }
}
