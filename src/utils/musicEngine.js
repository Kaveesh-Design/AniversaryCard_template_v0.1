/* ==========================================================
   K&D Moments – Natural Romantic Background Music Engine
   Pure Web Audio API synthesis:
   - Warm felt acoustic piano with soft harmonics & gentle decay
   - Lush natural string/pad swell for emotional warmth
   - Generated stereo room impulse response for concert reverb
   - Zero external links, 100% free, copyright-free & offline-ready
   - Gentle box-open sparkle & subtle UI interaction sounds
   ========================================================== */

const NOTE_FREQ = {
  C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.0, A3: 220.0, Bb3: 233.08, B3: 246.94,
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, Bb4: 466.16, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0, Bb5: 932.33, C6: 1046.5,
};

// Romantic lyrical progression in F major (warm, tender, universal)
// Each measure = 4 beats (~3.6s at tender tempo)
const PROGRESSION = [
  // Fmaj9
  {
    bass: 'F3',
    pad: ['F3', 'A3', 'C4', 'E4'],
    arp: ['F3', 'C4', 'A4', 'G4'],
    melody: [
      { beat: 0.0, note: 'A4', dur: 1.8, vel: 0.72 },
      { beat: 2.0, note: 'C5', dur: 1.4, vel: 0.65 },
      { beat: 3.3, note: 'G4', dur: 0.9, vel: 0.52 },
    ],
  },
  // Dm9
  {
    bass: 'D3',
    pad: ['D3', 'F3', 'A3', 'C4'],
    arp: ['D3', 'A3', 'F4', 'E4'],
    melody: [
      { beat: 0.0, note: 'F4', dur: 1.7, vel: 0.68 },
      { beat: 1.8, note: 'A4', dur: 1.0, vel: 0.6 },
      { beat: 2.8, note: 'E5', dur: 1.5, vel: 0.68 },
    ],
  },
  // Bbmaj7
  {
    bass: 'Bb3',
    pad: ['Bb3', 'D4', 'F4', 'A4'],
    arp: ['Bb3', 'F4', 'D5', 'A4'],
    melody: [
      { beat: 0.0, note: 'D5', dur: 1.8, vel: 0.74 },
      { beat: 2.0, note: 'C5', dur: 1.0, vel: 0.62 },
      { beat: 3.0, note: 'A4', dur: 1.2, vel: 0.56 },
    ],
  },
  // C9sus4 -> C7
  {
    bass: 'C3',
    pad: ['C3', 'G3', 'Bb3', 'D4'],
    arp: ['C3', 'G3', 'E4', 'D4'],
    melody: [
      { beat: 0.0, note: 'G4', dur: 1.6, vel: 0.65 },
      { beat: 1.9, note: 'F4', dur: 0.9, vel: 0.54 },
      { beat: 2.8, note: 'E4', dur: 1.6, vel: 0.62 },
    ],
  },
  // Am7
  {
    bass: 'A3',
    pad: ['A3', 'C4', 'E4', 'G4'],
    arp: ['A3', 'E4', 'C5', 'G4'],
    melody: [
      { beat: 0.0, note: 'C5', dur: 1.6, vel: 0.7 },
      { beat: 1.8, note: 'D5', dur: 1.1, vel: 0.62 },
      { beat: 3.0, note: 'E5', dur: 1.4, vel: 0.66 },
    ],
  },
  // Dm7
  {
    bass: 'D3',
    pad: ['D3', 'F3', 'A3', 'C4'],
    arp: ['D3', 'A3', 'C4', 'F4'],
    melody: [
      { beat: 0.0, note: 'F5', dur: 1.8, vel: 0.72 },
      { beat: 2.0, note: 'E5', dur: 0.9, vel: 0.58 },
      { beat: 3.0, note: 'D5', dur: 1.2, vel: 0.6 },
    ],
  },
  // Gm9
  {
    bass: 'G3',
    pad: ['G3', 'Bb3', 'D4', 'F4'],
    arp: ['G3', 'D4', 'A4', 'Bb4'],
    melody: [
      { beat: 0.0, note: 'A4', dur: 1.6, vel: 0.64 },
      { beat: 1.9, note: 'Bb4', dur: 1.1, vel: 0.62 },
      { beat: 3.0, note: 'C5', dur: 1.2, vel: 0.6 },
    ],
  },
  // C13 resolution
  {
    bass: 'C3',
    pad: ['C3', 'E3', 'Bb3', 'D4'],
    arp: ['C3', 'G3', 'D4', 'E4'],
    melody: [
      { beat: 0.0, note: 'D5', dur: 1.4, vel: 0.66 },
      { beat: 1.5, note: 'C5', dur: 1.2, vel: 0.58 },
      { beat: 2.8, note: 'G4', dur: 1.7, vel: 0.55 },
    ],
  },
];

class RomanticMusicEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.dryGain = null;
    this.wetGain = null;
    this.reverb = null;
    this.isPlaying = false;
    this.volume = 0.55;
    this.sfxEnabled = true;
    this.schedulerTimer = null;
    this.measureIndex = 0;
    this.nextMeasureTime = 0;
    this.beatDuration = 0.92; // ~65 BPM tender romantic ballad feel
  }

  ensureContext() {
    if (this.ctx) return this.ctx;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    this.ctx = new AudioCtx();

    // Master output with gentle warm low-pass smoothing
    this.warmFilter = this.ctx.createBiquadFilter();
    this.warmFilter.type = 'lowpass';
    this.warmFilter.frequency.value = 3400;
    this.warmFilter.Q.value = 0.5;

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.0001;

    this.dryGain = this.ctx.createGain();
    this.dryGain.gain.value = 0.68;

    this.wetGain = this.ctx.createGain();
    this.wetGain.gain.value = 0.48;

    this.reverb = this.createRoomReverb(3.4, 2.2);

    this.dryGain.connect(this.warmFilter);
    this.wetGain.connect(this.reverb);
    this.reverb.connect(this.warmFilter);
    this.warmFilter.connect(this.masterGain);
    this.masterGain.connect(this.ctx.destination);

    return this.ctx;
  }

  createRoomReverb(seconds, decay) {
    const rate = this.ctx.sampleRate;
    const length = Math.floor(rate * seconds);
    const impulse = this.ctx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const channel = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        const env = Math.pow(1 - i / length, decay);
        // Smooth velvet noise tail
        channel[i] = (Math.random() * 2 - 1) * env * 0.5;
      }
    }
    const convolver = this.ctx.createConvolver();
    convolver.buffer = impulse;
    return convolver;
  }

  playPianoNote(freq, startTime, duration, velocity = 0.6) {
    if (!this.ctx || !freq) return;

    const noteGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(freq * 4.2, 3200), startTime);
    filter.frequency.exponentialRampToValueAtTime(Math.max(freq * 1.4, 420), startTime + duration * 1.1);

    // Subtle organic pitch warmth (2 cents detune pair)
    const osc1 = this.ctx.createOscillator();
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, startTime);

    const osc2 = this.ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, startTime);

    const osc3 = this.ctx.createOscillator();
    osc3.type = 'sine';
    osc3.frequency.setValueAtTime(freq * 1.0018, startTime);

    const g1 = this.ctx.createGain();
    g1.gain.value = 0.55;
    const g2 = this.ctx.createGain();
    g2.gain.value = 0.14;
    const g3 = this.ctx.createGain();
    g3.gain.value = 0.35;

    const peak = 0.18 * velocity;
    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.linearRampToValueAtTime(peak, startTime + 0.028);
    noteGain.gain.exponentialRampToValueAtTime(peak * 0.48, startTime + 0.45);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 1.65);

    osc1.connect(g1);
    osc2.connect(g2);
    osc3.connect(g3);
    g1.connect(filter);
    g2.connect(filter);
    g3.connect(filter);
    filter.connect(noteGain);

    noteGain.connect(this.dryGain);
    noteGain.connect(this.wetGain);

    osc1.start(startTime);
    osc2.start(startTime);
    osc3.start(startTime);

    const stopAt = startTime + duration * 1.7 + 0.1;
    osc1.stop(stopAt);
    osc2.stop(stopAt);
    osc3.stop(stopAt);
  }

  playWarmPadChord(notes, startTime, duration) {
    if (!this.ctx) return;
    const padFilter = this.ctx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.setValueAtTime(780, startTime);

    const padGain = this.ctx.createGain();
    padGain.gain.setValueAtTime(0.0001, startTime);
    padGain.gain.linearRampToValueAtTime(0.055, startTime + duration * 0.32);
    padGain.gain.linearRampToValueAtTime(0.042, startTime + duration * 0.78);
    padGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.9);

    padFilter.connect(padGain);
    padGain.connect(this.wetGain);
    padGain.connect(this.dryGain);

    notes.forEach((n, idx) => {
      const freq = NOTE_FREQ[n];
      if (!freq) return;
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq * (1 + (idx % 2 === 0 ? -0.0014 : 0.0014)), startTime);
      osc.connect(padFilter);
      osc.start(startTime);
      osc.stop(startTime + duration + 1.1);
    });
  }

  scheduleMeasure() {
    if (!this.isPlaying || !this.ctx) return;
    const measure = PROGRESSION[this.measureIndex % PROGRESSION.length];
    const mStart = this.nextMeasureTime;
    const mDur = this.beatDuration * 4;

    // Gentle string pad underneath
    this.playWarmPadChord(measure.pad, mStart, mDur);

    // Warm left-hand rolled bass + arpeggio
    measure.arp.forEach((note, i) => {
      const jitter = (Math.random() - 0.5) * 0.025;
      const time = mStart + i * this.beatDuration + jitter;
      this.playPianoNote(NOTE_FREQ[note], time, this.beatDuration * 2.1, i === 0 ? 0.5 : 0.34);
    });

    // Tender right-hand melody
    measure.melody.forEach((ev) => {
      const jitter = (Math.random() - 0.5) * 0.02;
      const time = mStart + ev.beat * this.beatDuration + jitter;
      this.playPianoNote(NOTE_FREQ[ev.note], time, ev.dur * this.beatDuration, ev.vel);
    });

    this.nextMeasureTime += mDur;
    this.measureIndex += 1;
  }

  async start() {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    if (ctx.state === 'suspended') {
      await ctx.resume().catch(() => {});
    }
    if (this.isPlaying) return true;

    this.isPlaying = true;
    const now = ctx.currentTime;
    this.nextMeasureTime = now + 0.08;

    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.exponentialRampToValueAtTime(Math.max(this.volume, 0.001), now + 1.4);

    // Schedule ahead smoothly
    this.scheduleMeasure();
    this.schedulerTimer = window.setInterval(() => {
      if (!this.isPlaying || !this.ctx) return;
      while (this.nextMeasureTime < this.ctx.currentTime + 1.2) {
        this.scheduleMeasure();
      }
    }, 350);

    return true;
  }

  pause() {
    if (!this.isPlaying) return;
    this.isPlaying = false;
    if (this.schedulerTimer) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);
    }
  }

  async toggle() {
    if (this.isPlaying) {
      this.pause();
      return false;
    }
    return this.start();
  }

  setVolume(val) {
    this.volume = Math.min(1, Math.max(0, val));
    if (this.ctx && this.masterGain && this.isPlaying) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(Math.max(this.volume, 0.0001), now, 0.08);
    }
  }

  setSfxEnabled(enabled) {
    this.sfxEnabled = enabled;
  }

  // Soft magical chime when opening the luxury gift box
  async playBoxOpenSound() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      await ctx.resume().catch(() => {});
    }
    const now = ctx.currentTime;
    const harpNotes = [NOTE_FREQ.F4, NOTE_FREQ.A4, NOTE_FREQ.C5, NOTE_FREQ.E5, NOTE_FREQ.F5, NOTE_FREQ.A5, NOTE_FREQ.C6];
    harpNotes.forEach((freq, i) => {
      const t = now + i * 0.095;
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.095 * (1 - i * 0.05), t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.9);

      osc.connect(g);
      g.connect(this.reverb);
      g.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 2.0);
    });
  }

  // Subtle crystalline hover/tap sound
  async playSparkleSound() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(987.77, now);
    osc.frequency.exponentialRampToValueAtTime(1318.5, now + 0.14);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.032, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);

    osc.connect(g);
    g.connect(this.reverb);
    osc.start(now);
    osc.stop(now + 0.38);
  }
}

export const musicEngine = new RomanticMusicEngine();
