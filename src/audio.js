const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

/**
 * Pelican Vice's completely procedural sound system.
 * - Original adaptive soundtrack: "Marigold Cruise" (cruise) / "Heatwave" (pursuit)
 * - A full kit of synthesized comedy, interface and riding sounds.
 * No samples, no external files, no licensing worries.
 */
export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.started = false;
    this.musicVol = 0.56;
    this.sfxVol = 0.82;
    this.muted = false;
    this.paused = false;
    this.mode = 'cruise';
    this.chaseLevel = 0;
    this.step = 0;
    this.timer = null;
    this.nextStepTime = 0;
    this.noiseBuffer = null;
    this.onBeat = null;
  }

  get available() {
    return Boolean(this.ctx);
  }

  get state() {
    return this.ctx ? this.ctx.state : 'locked';
  }

  async unlock() {
    if (!this.ctx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return false;
      try {
        this.ctx = new Ctx({ latencyHint: 'interactive' });
        this.buildGraph();
        this.buildSiren();
        this.started = true;
        this.startScheduler();
      } catch (err) {
        console.warn('Audio unavailable', err);
        this.ctx = null;
        return false;
      }
    }
    if (this.ctx.state === 'suspended') {
      try {
        await this.ctx.resume();
      } catch (err) {
        /* ignore */
      }
    }
    this.applyVolumes();
    return true;
  }

  buildGraph() {
    const ctx = this.ctx;
    this.master = ctx.createGain();
    this.master.gain.value = 0.9;
    this.compressor = ctx.createDynamicsCompressor();
    this.compressor.threshold.value = -14;
    this.compressor.knee.value = 22;
    this.compressor.ratio.value = 5;
    this.compressor.attack.value = 0.006;
    this.compressor.release.value = 0.22;
    this.master.connect(this.compressor);
    this.compressor.connect(ctx.destination);

    this.musicGain = ctx.createGain();
    this.musicGain.gain.value = 0;
    this.musicGain.connect(this.master);
    this.sfxGain = ctx.createGain();
    this.sfxGain.gain.value = 0;
    this.sfxGain.connect(this.master);

    // Shared echo for steel-drum plucks
    this.delayIn = ctx.createGain();
    this.delay = ctx.createDelay(1.2);
    this.delay.delayTime.value = 0.39;
    this.delayFb = ctx.createGain();
    this.delayFb.gain.value = 0.3;
    this.delayWet = ctx.createGain();
    this.delayWet.gain.value = 0.3;
    this.delayIn.connect(this.delay);
    this.delay.connect(this.delayFb);
    this.delayFb.connect(this.delay);
    this.delay.connect(this.delayWet);
    this.delayWet.connect(this.musicGain);

    // White-noise buffer
    const len = Math.floor(ctx.sampleRate * 2.2);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    this.noiseBuffer = buf;
    this.applyVolumes();
  }

  buildSiren() {
    const ctx = this.ctx;
    const g = ctx.createGain();
    g.gain.value = 0;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 900;
    filter.Q.value = 0.8;
    g.connect(filter);
    filter.connect(this.sfxGain);
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.value = 720;
    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 2.4;
    const lg = ctx.createGain();
    lg.gain.value = 165;
    lfo.connect(lg);
    lg.connect(osc.frequency);
    osc.connect(g);
    // softly doubled octave for presence
    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.value = 1440;
    const g2 = ctx.createGain();
    g2.gain.value = 0.16;
    osc2.connect(g2);
    g2.connect(g);
    osc.start();
    osc2.start();
    lfo.start();
    this.sirenGain = g;
  }

  applyVolumes() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const mute = this.muted ? 0 : 1;
    const pauseMul = this.paused ? 0.24 : 1;
    this.musicGain.gain.setTargetAtTime(this.musicVol * mute * pauseMul * 0.95, now, 0.05);
    this.sfxGain.gain.setTargetAtTime(this.sfxVol * mute, now, 0.03);
  }

  setVolumes(music, sfx) {
    if (typeof music === 'number') this.musicVol = Math.min(1, Math.max(0, music));
    if (typeof sfx === 'number') this.sfxVol = Math.min(1, Math.max(0, sfx));
    this.applyVolumes();
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    this.applyVolumes();
  }

  setPaused(paused) {
    this.paused = Boolean(paused);
    this.applyVolumes();
  }

  setChase(level) {
    this.chaseLevel = level;
    if (!this.ctx || !this.sirenGain) return;
    const target = this.paused || this.muted ? 0 : Math.min(1, Math.max(0, level)) * 0.045;
    this.sirenGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.18);
  }

  setMode(mode) {
    if (mode === this.mode) return;
    this.mode = mode === 'heat' ? 'heat' : 'cruise';
    if (this.ctx) {
      this.noiseSweep(this.ctx.currentTime, 0.35, 0.06, 500, 4200, 1.0);
    }
  }

  /* ------------------------------------------------------------------ */
  /*  Music sequencer                                                    */
  /* ------------------------------------------------------------------ */

  startScheduler() {
    if (this.timer) return;
    this.nextStepTime = this.ctx.currentTime + 0.15;
    this.timer = setInterval(() => this.scheduler(), 25);
  }

  scheduler() {
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running') return;
    if (this.nextStepTime < ctx.currentTime - 0.25) this.nextStepTime = ctx.currentTime + 0.06;
    while (this.nextStepTime < ctx.currentTime + 0.16) {
      this.scheduleStep(this.step, this.nextStepTime);
      const bpm = this.mode === 'heat' ? 116 : 104;
      this.nextStepTime += 60 / bpm / 4;
      this.step++;
    }
  }

  scheduleStep(step, t) {
    const prog = [
      { root: 45, notes: [57, 60, 64, 67] }, // Am7
      { root: 41, notes: [53, 57, 60, 64] }, // Fmaj7
      { root: 48, notes: [60, 64, 67, 71] }, // Cmaj7
      { root: 43, notes: [55, 59, 62, 64] }, // G6
    ];
    const bar = Math.floor(step / 16);
    const s = step % 16;
    const chord = prog[bar % 4];
    const heat = this.mode === 'heat';
    const beat = 60 / (heat ? 116 : 104);
    const sixteenth = beat / 4;
    const barDur = beat * 4;

    // --- Drums
    const kicks = heat ? [0, 3, 6, 8, 11, 14] : [0, 7, 8, 10];
    if (kicks.includes(s)) this.kick(t, s === 0 ? 1 : 0.82);
    if (heat && (bar % 4 === 3) && s >= 12 && s <= 15) this.tom(t, [150, 120, 95, 75][s - 12]);
    if (s === 4 || s === 12) this.clap(t, s === 4 ? 0.95 : 0.85);
    if (heat && (s === 7 || s === 15) && bar % 2 === 1) this.clap(t, 0.35);
    if (s % 2 === 0) this.hat(t, heat ? (s % 4 === 0 ? 0.85 : 0.55) : (s % 4 === 0 ? 0.7 : 0.4), 0.036);
    if (heat && s % 2 === 1) this.hat(t, 0.25, 0.026);
    if (heat && (s === 2 || s === 6 || s === 10 || s === 14)) this.hat(t, 0.55, 0.16, true);
    if (!heat && (s === 2 || s === 6 || s === 10 || s === 14)) this.hat(t, 0.42, 0.12, true);
    this.shaker(t, heat ? 0.5 : 0.35, s % 4 === 0);

    // --- Funky bass
    const bassCruise = [
      [0, 0, 1.8, 1], [2, 0, 1.4, 0.72], [3, 12, 0.9, 0.85], [5, 0, 1.3, 0.7],
      [6, 7, 0.9, 0.82], [8, 0, 1.2, 0.86], [10, 10, 0.9, 0.78], [11, 7, 0.9, 0.7],
      [12, 12, 1.1, 0.8], [14, 10, 0.8, 0.74], [15, 7, 0.8, 0.68],
    ];
    const bassHeat = [
      [0, 0, 1.0, 1], [1, 0, 0.75, 0.6], [2, 12, 0.75, 0.75], [3, 0, 0.75, 0.62],
      [4, 0, 0.95, 0.93], [5, 0, 0.75, 0.6], [6, 12, 0.75, 0.8], [7, 7, 0.75, 0.7],
      [8, 0, 1.0, 0.98], [9, 0, 0.75, 0.6], [10, 12, 0.75, 0.78], [11, 0, 0.75, 0.65],
      [12, 10, 0.95, 0.88], [13, 7, 0.75, 0.68], [14, 12, 0.75, 0.8], [15, 10, 0.75, 0.7],
    ];
    const bassPattern = heat ? bassHeat : bassCruise;
    for (const [st, off, len, vel] of bassPattern) {
      if (st === s) {
        this.bass(chord.root + off, t, sixteenth * len * 1.6, vel * (heat ? 0.2 : 0.18), heat);
      }
    }

    // --- Electric-piano comping
    const compSteps = heat ? [0, 3, 6, 10, 13] : [0, 5, 10];
    if (compSteps.includes(s)) {
      const v = s === 0 ? 0.09 : 0.06;
      chord.notes.forEach((n, i) => {
        this.keys(n + (s === 0 ? 0 : 0), t + i * 0.008, barDur * 0.42, v, heat ? 1 : 0);
      });
    }
    // --- Lush pad at the top of each bar
    if (s === 0) {
      chord.notes.forEach((n) => this.pad(n, t, barDur * (heat ? 0.9 : 1.02), heat ? 0.032 : 0.038, heat));
    }
    // --- Steel-drum melody
    const melodies = [
      [76, null, 79, null, 81, null, 79, 76, null, 74, null, 72, null, 74, 76, null],
      [72, null, 76, null, 77, null, 76, 72, null, 69, null, 72, null, 74, 76, null],
      [79, null, 76, null, 74, null, 76, 79, null, 84, null, 83, 79, null, 76, null],
      [74, null, 71, null, 74, 76, 79, null, 77, null, 76, null, 74, null, 71, null],
    ];
    const melody = melodies[bar % 4];
    if (melody[s] !== null && melody[s] !== undefined) {
      const note = melody[s];
      this.pluck(note, t, heat ? 0.135 : 0.115, heat);
      if (heat && s % 4 === 0) this.pluck(note + 12, t + sixteenth * 0.5, 0.045, true);
    }
    // Extra 16th-note sparkle arpeggio in heat mode
    if (heat && bar % 2 === 1) {
      const arp = [chord.notes[1] + 12, chord.notes[2] + 12, chord.notes[3] + 12, chord.notes[2] + 12];
      this.pluck(arp[s % 4], t, 0.036, true);
    }
    // subtle sparkle percussion on bar start
    if (s === 0 && bar % 4 === 0) this.crash(t, 0.055);
    if (s === 0 && bar % 8 === 4) this.noiseSweep(t - 0.25, 0.32, 0.04, 800, 2400, 1.5);
  }

  /* ------------------------------------------------------------------ */
  /*  Synth voices                                                       */
  /* ------------------------------------------------------------------ */

  kick(t, vel = 1, bus = null) {
    const ctx = this.ctx;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(160, t);
    o.frequency.exponentialRampToValueAtTime(46, t + 0.12);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.8 * vel, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
    o.connect(g);
    g.connect(bus || this.musicGain);
    o.start(t);
    o.stop(t + 0.32);
  }

  tom(t, freq) {
    const ctx = this.ctx;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(freq * 1.2, t);
    o.frequency.exponentialRampToValueAtTime(freq * 0.62, t + 0.15);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.3, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
    o.connect(g);
    g.connect(this.musicGain);
    o.start(t);
    o.stop(t + 0.24);
  }

  noise(t, dur, gain, type, f0, f1, q = 0.8, bus = null, attack = 0.004) {
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.setValueAtTime(f0, t);
    if (f1 && f1 !== f0) filter.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur);
    filter.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(filter);
    filter.connect(g);
    g.connect(bus || this.musicGain);
    src.start(t, Math.random() * 1.5);
    src.stop(t + dur + 0.03);
  }

  noiseSweep(t, dur, gain, f0, f1, q = 1, bus = null) {
    this.noise(t, dur, gain, 'bandpass', f0, f1, q, bus || this.sfxGain, 0.02);
  }

  clap(t, vel = 1) {
    this.noise(t, 0.16, 0.22 * vel, 'bandpass', 1450, 900, 0.9, this.musicGain, 0.003);
    this.noise(t + 0.012, 0.12, 0.13 * vel, 'highpass', 2800, 1800, 0.7, this.musicGain, 0.002);
    const ctx = this.ctx;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(210, t);
    o.frequency.exponentialRampToValueAtTime(150, t + 0.07);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.14 * vel, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
    o.connect(g);
    g.connect(this.musicGain);
    o.start(t);
    o.stop(t + 0.11);
  }

  hat(t, vel = 0.6, dur = 0.04, open = false) {
    this.noise(t, open ? dur : Math.min(0.06, dur + 0.02), (open ? 0.085 : 0.065) * vel, 'highpass', 7200, 9000, 0.7, this.musicGain, 0.002);
  }

  shaker(t, vel = 0.4, accent = false) {
    this.noise(t, 0.045, 0.028 * vel * (accent ? 1.25 : 1), 'highpass', 4800, 6800, 0.9, this.musicGain, 0.008);
  }

  crash(t, vel = 0.08) {
    this.noise(t, 1.1, vel, 'highpass', 3400, 5200, 0.5, this.musicGain, 0.01);
  }

  bass(midi, t, dur, vel = 0.18, heat = false) {
    const ctx = this.ctx;
    const f = mtof(midi);
    const o = ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.value = f;
    const sub = ctx.createOscillator();
    sub.type = 'triangle';
    sub.frequency.value = f / 2;
    const subG = ctx.createGain();
    subG.gain.value = 0.5;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.Q.value = 4.5;
    filter.frequency.setValueAtTime(heat ? 900 : 620, t);
    filter.frequency.exponentialRampToValueAtTime(170, t + Math.max(0.09, dur * 0.8));
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vel, t + 0.012);
    g.gain.setValueAtTime(vel * 0.72, t + Math.min(0.11, dur * 0.4));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(filter);
    sub.connect(subG);
    subG.connect(filter);
    filter.connect(g);
    g.connect(this.musicGain);
    o.start(t);
    sub.start(t);
    o.stop(t + dur + 0.03);
    sub.stop(t + dur + 0.03);
  }

  keys(midi, t, dur, vel = 0.06, bright = 0) {
    const ctx = this.ctx;
    const f = mtof(midi);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1350 + bright * 1700;
    filter.Q.value = 0.6;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vel, t + 0.014);
    g.gain.exponentialRampToValueAtTime(vel * 0.36, t + Math.min(dur * 0.6, 0.34));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const o1 = ctx.createOscillator();
    o1.type = 'triangle';
    o1.frequency.value = f;
    o1.detune.value = -4;
    const o2 = ctx.createOscillator();
    o2.type = 'sine';
    o2.frequency.value = f * 2.001;
    const g2 = ctx.createGain();
    g2.gain.value = 0.16;
    o1.connect(filter);
    o2.connect(g2);
    g2.connect(filter);
    filter.connect(g);
    g.connect(this.musicGain);
    o1.start(t);
    o2.start(t);
    o1.stop(t + dur + 0.04);
    o2.stop(t + dur + 0.04);
  }

  pad(midi, t, dur, vel = 0.035, heat = false) {
    const ctx = this.ctx;
    const f = mtof(midi);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = heat ? 1200 : 880;
    filter.Q.value = 0.4;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vel, t + 0.55);
    g.gain.setValueAtTime(vel, t + dur * 0.72);
    g.gain.linearRampToValueAtTime(0.0001, t + dur + 0.5);
    const o1 = ctx.createOscillator();
    o1.type = 'sawtooth';
    o1.frequency.value = f;
    o1.detune.value = -7;
    const o2 = ctx.createOscillator();
    o2.type = 'sawtooth';
    o2.frequency.value = f;
    o2.detune.value = 8;
    o1.connect(filter);
    o2.connect(filter);
    filter.connect(g);
    g.connect(this.musicGain);
    o1.start(t);
    o2.start(t);
    o1.stop(t + dur + 0.55);
    o2.stop(t + dur + 0.55);
  }

  pluck(midi, t, vel = 0.1, heat = false) {
    const ctx = this.ctx;
    const f = mtof(midi);
    const car = ctx.createOscillator();
    car.type = 'sine';
    car.frequency.value = f;
    const mod = ctx.createOscillator();
    mod.type = 'sine';
    mod.frequency.value = f * 2.0;
    const modG = ctx.createGain();
    modG.gain.setValueAtTime(f * 1.3, t);
    modG.gain.exponentialRampToValueAtTime(f * 0.1, t + 0.16);
    mod.connect(modG);
    modG.connect(car.frequency);
    const g = ctx.createGain();
    const decay = heat ? 0.42 : 0.58;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vel, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
    car.connect(g);
    g.connect(this.musicGain);
    g.connect(this.delayIn);
    car.start(t);
    mod.start(t);
    car.stop(t + decay + 0.04);
    mod.stop(t + decay + 0.04);
  }

  /* ------------------------------------------------------------------ */
  /*  Sound effects                                                      */
  /* ------------------------------------------------------------------ */

  tone({ f0, f1 = f0, dur = 0.2, type = 'sine', gain = 0.15, bus = null, attack = 0.006, curve = 'exp' }) {
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t + attack);
    if (curve === 'exp') g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    else g.gain.linearRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(bus || this.sfxGain);
    o.start(t);
    o.stop(t + dur + 0.03);
  }

  bell() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    for (const dt of [0, 0.14]) {
      for (const [f, g] of [[1980, 0.11], [2660, 0.055], [1300, 0.045]]) {
        this.toneAt(f, t + dt, 0.45, 'sine', g);
      }
    }
  }

  toneAt(f, t, dur, type, gain, f1 = null) {
    const ctx = this.ctx;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    if (f1) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(this.sfxGain);
    o.start(t);
    o.stop(t + dur + 0.03);
  }

  squawk(pitch = 1, dur = 0.28, gain = 0.085) {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const out = ctx.createGain();
    out.gain.setValueAtTime(0.0001, t);
    out.gain.exponentialRampToValueAtTime(gain, t + 0.02);
    out.gain.setValueAtTime(gain, t + dur * 0.55);
    out.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const mouth = ctx.createBiquadFilter();
    mouth.type = 'bandpass';
    mouth.frequency.setValueAtTime(980 * pitch, t);
    mouth.frequency.exponentialRampToValueAtTime(1650 * pitch, t + dur * 0.35);
    mouth.frequency.exponentialRampToValueAtTime(820 * pitch, t + dur);
    mouth.Q.value = 2.6;
    const o1 = ctx.createOscillator();
    o1.type = 'sawtooth';
    o1.frequency.setValueAtTime(310 * pitch, t);
    o1.frequency.exponentialRampToValueAtTime(590 * pitch, t + dur * 0.25);
    o1.frequency.exponentialRampToValueAtTime(270 * pitch, t + dur);
    const o2 = ctx.createOscillator();
    o2.type = 'square';
    o2.frequency.setValueAtTime(460 * pitch, t);
    o2.frequency.exponentialRampToValueAtTime(760 * pitch, t + dur * 0.25);
    o2.frequency.exponentialRampToValueAtTime(370 * pitch, t + dur);
    const g2 = ctx.createGain();
    g2.gain.value = 0.32;
    o1.connect(mouth);
    o2.connect(g2);
    g2.connect(mouth);
    mouth.connect(out);
    out.connect(this.sfxGain);
    o1.start(t);
    o2.start(t);
    o1.stop(t + dur + 0.03);
    o2.stop(t + dur + 0.03);
  }

  whoosh(strength = 0.5, dur = 0.28) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.noise(t, dur, 0.08 * strength + 0.025, 'bandpass', 420, 2400, 1.3, this.sfxGain, 0.03);
  }

  sfx(name, opts = {}) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    switch (name) {
      case 'bell':
        this.bell();
        break;
      case 'ui':
        this.tone({ f0: 640, f1: 500, dur: 0.07, type: 'triangle', gain: 0.055 });
        break;
      case 'uiBig':
        this.tone({ f0: 520, f1: 760, dur: 0.12, type: 'triangle', gain: 0.08 });
        this.toneAt(1040, t + 0.07, 0.16, 'sine', 0.05);
        break;
      case 'whoosh':
        this.whoosh(opts.strength ?? 0.7, opts.dur ?? 0.28);
        break;
      case 'snatch':
        this.whoosh(1.0, 0.3);
        this.squawk(1.05, 0.32, 0.095);
        this.bell();
        [79, 84, 88, 91].forEach((n, i) => this.toneAt(mtof(n), t + 0.09 + i * 0.055, 0.22, 'triangle', 0.075));
        break;
      case 'kickHit':
        this.tone({ f0: 150, f1: 48, dur: 0.2, type: 'sine', gain: 0.32 });
        this.noise(t, 0.13, 0.2, 'bandpass', 1000, 500, 0.9, this.sfxGain, 0.003);
        this.squawk(0.82, 0.38, 0.11);
        this.noise(t + 0.05, 0.5, 0.06, 'highpass', 3800, 6000, 0.7, this.sfxGain, 0.01);
        break;
      case 'kickAir':
        this.whoosh(0.45, 0.22);
        this.tone({ f0: 280, f1: 120, dur: 0.12, type: 'triangle', gain: 0.04 });
        break;
      case 'crash':
        this.tone({ f0: 125, f1: 42, dur: 0.26, type: 'sine', gain: 0.3 * (opts.strength ?? 1) });
        this.noise(t, 0.34, 0.16 * (opts.strength ?? 1), 'lowpass', 1800, 380, 0.8, this.sfxGain, 0.003);
        this.toneAt(920, t + 0.015, 0.35, 'triangle', 0.065, 520);
        break;
      case 'boost':
        this.tone({ f0: 180, f1: 880, dur: 0.38, type: 'sawtooth', gain: 0.065 });
        this.noise(t, 0.5, 0.12, 'bandpass', 600, 3600, 1.1, this.sfxGain, 0.05);
        this.tone({ f0: 120, f1: 260, dur: 0.36, type: 'square', gain: 0.035 });
        break;
      case 'boostEnd':
        this.tone({ f0: 520, f1: 170, dur: 0.3, type: 'triangle', gain: 0.04 });
        break;
      case 'cash':
        this.toneAt(1976, t, 0.6, 'sine', 0.11);
        this.toneAt(2637, t + 0.03, 0.55, 'sine', 0.07);
        this.toneAt(1319, t + 0.14, 0.45, 'triangle', 0.085);
        this.noise(t + 0.04, 0.28, 0.055, 'highpass', 5200, 7800, 0.8, this.sfxGain, 0.006);
        [76, 81, 84, 88].forEach((n, i) => this.toneAt(mtof(n), t + 0.18 + i * 0.065, 0.36, 'triangle', 0.075));
        this.squawk(1.35, 0.22, 0.04);
        break;
      case 'squawk':
        this.squawk(opts.pitch ?? 1, opts.dur ?? 0.28, (opts.gain ?? 0.08));
        break;
      case 'honk':
        this.squawk(0.72, 0.42, 0.12);
        this.tone({ f0: 220, f1: 196, dur: 0.34, type: 'sawtooth', gain: 0.06 });
        break;
      case 'splash':
        this.noise(t, 0.55, 0.17, 'lowpass', 1900, 280, 0.9, this.sfxGain, 0.006);
        for (let i = 0; i < 4; i++) this.toneAt(420 + i * 180, t + i * 0.055, 0.14, 'sine', 0.045, 780 - i * 70);
        break;
      case 'busted':
        [55, 54, 53, 52].forEach((n, i) => {
          const start = t + i * 0.21;
          const o = this.ctx.createOscillator();
          const g = this.ctx.createGain();
          o.type = 'sawtooth';
          o.frequency.setValueAtTime(mtof(n), start);
          o.frequency.setValueAtTime(mtof(n - 1), start + 0.14);
          const f = this.ctx.createBiquadFilter();
          f.type = 'lowpass';
          f.frequency.value = 1100;
          g.gain.setValueAtTime(0.0001, start);
          g.gain.exponentialRampToValueAtTime(0.085, start + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, start + 0.3);
          o.connect(f);
          f.connect(g);
          g.connect(this.sfxGain);
          o.start(start);
          o.stop(start + 0.32);
        });
        this.noise(t + 0.78, 0.3, 0.14, 'bandpass', 900, 640, 0.8, this.sfxGain, 0.002);
        break;
      case 'evade':
        [64, 67, 71, 76].forEach((n, i) => this.toneAt(mtof(n), t + i * 0.075, 0.34, 'triangle', 0.085));
        this.noise(t, 0.18, 0.05, 'bandpass', 1300, 2400, 0.9, this.sfxGain, 0.02);
        break;
      case 'best':
        [72, 76, 79, 84, 88, 91].forEach((n, i) => this.toneAt(mtof(n), t + i * 0.085, 0.48, 'triangle', 0.085));
        this.bell();
        break;
      case 'start':
        this.bell();
        this.whoosh(0.7, 0.38);
        [60, 64, 67, 72].forEach((n, i) => this.toneAt(mtof(n), t + 0.04 + i * 0.06, 0.4, 'triangle', 0.06));
        break;
      case 'level':
        [72, 76, 79, 84].forEach((n, i) => this.toneAt(mtof(n), t + i * 0.08, 0.45, 'triangle', 0.075));
        break;
      default:
        break;
    }
  }
}
