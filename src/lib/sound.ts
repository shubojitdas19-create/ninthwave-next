type Listener = (enabled: boolean) => void;

const STORAGE_KEY = "nw-sound";

class SoundEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private ambientGain: GainNode | null = null;
  private ambientFilter: BiquadFilterNode | null = null;
  private noise: AudioBuffer | null = null;
  private listeners = new Set<Listener>();
  private lastTick = 0;
  enabled = false;

  private ensure() {
    if (this.ctx) return this.ctx;
    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    const ctx = new Ctor();
    const master = ctx.createGain();
    master.gain.value = 0;
    const comp = ctx.createDynamicsCompressor();
    master.connect(comp).connect(ctx.destination);

    const len = ctx.sampleRate * 1.5;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;

    this.ctx = ctx;
    this.master = master;
    this.noise = buf;
    this.buildAmbient();
    return ctx;
  }

  private buildAmbient() {
    const ctx = this.ctx!;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 380;
    filter.Q.value = 6;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    filter.connect(gain).connect(this.master!);

    [55, 82.41, 110.3, 164.8].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      osc.type = i % 2 ? "triangle" : "sawtooth";
      osc.frequency.value = freq;
      osc.detune.value = (i - 1.5) * 7;
      const g = ctx.createGain();
      g.gain.value = i === 0 ? 0.5 : 0.22;
      osc.connect(g).connect(filter);
      osc.start();
    });

    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.07;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 180;
    lfo.connect(lfoGain).connect(filter.frequency);
    lfo.start();

    this.ambientFilter = filter;
    this.ambientGain = gain;
  }

  subscribe(fn: Listener) {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }

  restore() {
    try {
      return window.localStorage.getItem(STORAGE_KEY) === "on";
    } catch {
      return false;
    }
  }

  async setEnabled(on: boolean) {
    const ctx = this.ensure();
    if (!ctx || !this.master) return;
    if (ctx.state === "suspended") await ctx.resume();
    this.enabled = on;
    const now = ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setTargetAtTime(on ? 0.9 : 0, now, on ? 0.08 : 0.15);
    this.ambientGain!.gain.setTargetAtTime(on ? 0.05 : 0, now, 1.2);
    try {
      window.localStorage.setItem(STORAGE_KEY, on ? "on" : "off");
    } catch {}
    if (on) this.chime();
    this.listeners.forEach((fn) => fn(on));
  }

  scrollEnergy(velocity: number) {
    if (!this.enabled || !this.ctx || !this.ambientFilter) return;
    const v = Math.min(Math.abs(velocity) / 40, 1);
    this.ambientFilter.Q.setTargetAtTime(6 + v * 8, this.ctx.currentTime, 0.2);
    this.ambientGain!.gain.setTargetAtTime(0.05 + v * 0.05, this.ctx.currentTime, 0.3);
  }

  private tone(freq: number, dur: number, vol: number, type: OscillatorType = "sine", glideTo?: number) {
    const ctx = this.ctx!;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (glideTo) osc.frequency.exponentialRampToValueAtTime(glideTo, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g).connect(this.master!);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  private hiss(dur: number, vol: number, from: number, to: number) {
    const ctx = this.ctx!;
    const t = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    const f = ctx.createBiquadFilter();
    f.type = "bandpass";
    f.Q.value = 1.4;
    f.frequency.setValueAtTime(from, t);
    f.frequency.exponentialRampToValueAtTime(to, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + dur * 0.35);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f).connect(g).connect(this.master!);
    src.start(t);
    src.stop(t + dur + 0.05);
  }

  private ready() {
    return this.enabled && this.ctx && this.ctx.state === "running";
  }

  tick() {
    if (!this.ready()) return;
    const now = performance.now();
    if (now - this.lastTick < 45) return;
    this.lastTick = now;
    this.tone(2600 + Math.random() * 400, 0.05, 0.05);
  }

  click() {
    if (!this.ready()) return;
    this.tone(220, 0.14, 0.22, "sine", 90);
    this.tone(1800, 0.04, 0.05, "triangle");
  }

  whoosh(index = 0) {
    if (!this.ready()) return;
    this.hiss(0.55, 0.16, 400, 2400 + index * 300);
    this.tone(196 * Math.pow(2, index / 12 * 3), 0.9, 0.05, "sine");
  }

  chime() {
    if (!this.ready()) return;
    [659.25, 987.77, 1318.5].forEach((f, i) => {
      window.setTimeout(() => this.tone(f, 1.1, 0.07, "sine"), i * 70);
    });
  }
}

export const sound = new SoundEngine();
