/* ==========================================================
   K&D Moments – Stereo Romantic Audio Engine
   Plays real generated stereo WAV tracks bundled in /public/audio/:
   - /audio/romantic-bg.wav  (seamless looping romantic piano,
     warm strings & music-box shimmer waltz in D Major)
   - /audio/box-open.wav     (magical ribbon whoosh, harp glissando
     & glowing chord bloom for the 3D gift box opening)
   To use your own custom MP3 anytime, simply replace those files
   in public/audio/ and keep the same names!
   ========================================================== */

const BG_TRACK_URL = '/audio/romantic-bg.wav';
const OPEN_SFX_URL = '/audio/box-open.wav';

class RomanticMusicEngine {
  constructor() {
    this.bgAudio = null;
    this.openAudio = null;
    this.fadeTimer = null;
    this.isPlaying = false;
    this.volume = 0.6;
    this.sfxEnabled = true;
    this.sparkleCtx = null;
  }

  ensureBgAudio() {
    if (this.bgAudio) return this.bgAudio;
    const audio = new Audio(BG_TRACK_URL);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0;
    this.bgAudio = audio;
    return audio;
  }

  ensureOpenAudio() {
    if (this.openAudio) return this.openAudio;
    const audio = new Audio(OPEN_SFX_URL);
    audio.preload = 'auto';
    audio.volume = Math.min(1, this.volume * 1.15);
    this.openAudio = audio;
    return audio;
  }

  fadeVolumeTo(target, durationMs = 1100) {
    const audio = this.bgAudio;
    if (!audio) return;
    if (this.fadeTimer) {
      window.clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
    const startVol = audio.volume;
    const steps = 24;
    const stepMs = Math.max(16, durationMs / steps);
    let current = 0;

    this.fadeTimer = window.setInterval(() => {
      current += 1;
      const ratio = Math.min(1, current / steps);
      audio.volume = Math.max(0, Math.min(1, startVol + (target - startVol) * ratio));
      if (ratio >= 1) {
        window.clearInterval(this.fadeTimer);
        this.fadeTimer = null;
        if (target === 0 && !this.isPlaying) {
          audio.pause();
        }
      }
    }, stepMs);
  }

  async start() {
    const audio = this.ensureBgAudio();
    try {
      await audio.play();
      this.isPlaying = true;
      this.fadeVolumeTo(this.volume, 1300);
      return true;
    } catch {
      this.isPlaying = false;
      return false;
    }
  }

  pause() {
    if (!this.bgAudio) {
      this.isPlaying = false;
      return;
    }
    this.isPlaying = false;
    this.fadeVolumeTo(0, 600);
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
    if (this.bgAudio && this.isPlaying) {
      if (this.fadeTimer) {
        window.clearInterval(this.fadeTimer);
        this.fadeTimer = null;
      }
      this.bgAudio.volume = this.volume;
    }
    if (this.openAudio) {
      this.openAudio.volume = Math.min(1, this.volume * 1.15);
    }
  }

  setSfxEnabled(enabled) {
    this.sfxEnabled = enabled;
  }

  async playBoxOpenSound() {
    if (!this.sfxEnabled) return;
    const sfx = this.ensureOpenAudio();
    sfx.currentTime = 0;
    sfx.volume = Math.min(1, Math.max(0.25, this.volume * 1.1));
    try {
      await sfx.play();
    } catch {
      // Ignore autoplay errors gracefully
    }
  }

  playSparkleSound() {
    if (!this.sfxEnabled || !this.isPlaying) return;
    try {
      if (!this.sparkleCtx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        this.sparkleCtx = new AudioCtx();
      }
      const ctx = this.sparkleCtx;
      if (ctx.state !== 'running') return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1174.66, now); // D6
      osc.frequency.exponentialRampToValueAtTime(1760, now + 0.14); // A6

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.024, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);

      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.38);
    } catch {
      // Non-critical subtle chime
    }
  }
}

export const musicEngine = new RomanticMusicEngine();
