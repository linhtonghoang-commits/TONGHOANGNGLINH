import { WeatherPreset, WorldZoneId } from '../types/lesson';

class ProceduralSoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;

  // Ambient nodes
  private ambientMaster: GainNode | null = null;
  private noiseSource: AudioBufferSourceNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private lfoOsc: OscillatorNode | null = null;
  private lfoGain: GainNode | null = null;
  private cricketTimer: number | null = null;

  private currentZone: WorldZoneId = 'meadow';
  private currentWeather: Exclude<WeatherPreset, 'auto'> = 'sunbeams';
  private ambientStarted = false;

  public setEnabled(val: boolean) {
    this.enabled = val;
    if (!val) {
      if (this.ambientMaster && this.ctx) {
        this.ambientMaster.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.15);
      }
    } else {
      this.ensureAmbientStarted();
      this.applyAmbientProfile();
    }
  }

  public isEnabled() {
    return this.enabled;
  }

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private createNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const sampleRate = ctx.sampleRate;
    const length = sampleRate * 3;
    const buffer = ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    // Soft pink-ish filtered noise for natural wind & rain
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.95 * b2 + white * 0.048;
      data[i] = (b0 + b1 + b2 + white * 0.12) * 0.65;
    }
    return buffer;
  }

  public ensureAmbientStarted() {
    if (!this.enabled) return;
    const ctx = this.getContext();
    if (!ctx || this.ambientStarted) return;

    this.ambientStarted = true;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.connect(ctx.destination);
    this.ambientMaster = master;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(480, ctx.currentTime);
    filter.Q.setValueAtTime(0.8, ctx.currentTime);
    filter.connect(master);
    this.filterNode = filter;

    const noise = ctx.createBufferSource();
    noise.buffer = this.createNoiseBuffer(ctx);
    noise.loop = true;
    noise.connect(filter);
    noise.start();
    this.noiseSource = noise;

    // Gentle wind swell LFO
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.setValueAtTime(0.18, ctx.currentTime);
    lfoGain.gain.setValueAtTime(160, ctx.currentTime);
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();
    this.lfoOsc = lfo;
    this.lfoGain = lfoGain;

    // Occasional soft cricket/bird ambience when in meadow/wheatfield
    this.cricketTimer = window.setInterval(() => {
      if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
      if (this.currentWeather === 'rain') return;
      if (this.currentZone === 'meadow' && Math.random() < 0.55) {
        this.playCricketChirp();
      } else if (this.currentZone === 'wheatfield' && Math.random() < 0.35) {
        this.playSoftBreezeChime();
      }
    }, 3200);

    this.applyAmbientProfile();
  }

  public updateAmbient(zone: WorldZoneId, weather: Exclude<WeatherPreset, 'auto'>) {
    this.currentZone = zone;
    this.currentWeather = weather;
    if (this.enabled && this.ambientStarted) {
      this.applyAmbientProfile();
    }
  }

  private applyAmbientProfile() {
    if (!this.ctx || !this.ambientMaster || !this.filterNode || !this.lfoOsc || !this.lfoGain) return;
    const now = this.ctx.currentTime;

    if (!this.enabled) {
      this.ambientMaster.gain.setTargetAtTime(0.0001, now, 0.15);
      return;
    }

    if (this.currentWeather === 'rain') {
      // Crisp rain on tin porch / meadow
      this.filterNode.type = 'bandpass';
      this.filterNode.frequency.setTargetAtTime(1450, now, 0.4);
      this.filterNode.Q.setTargetAtTime(0.45, now, 0.4);
      this.lfoOsc.frequency.setTargetAtTime(0.08, now, 0.4);
      this.lfoGain.gain.setTargetAtTime(90, now, 0.4);
      this.ambientMaster.gain.setTargetAtTime(0.055, now, 0.45);
    } else if (this.currentZone === 'wheatfield' || this.currentWeather === 'golden_dusk') {
      // Warm gentle wind over golden wheat
      this.filterNode.type = 'lowpass';
      this.filterNode.frequency.setTargetAtTime(520, now, 0.4);
      this.filterNode.Q.setTargetAtTime(1.1, now, 0.4);
      this.lfoOsc.frequency.setTargetAtTime(0.16, now, 0.4);
      this.lfoGain.gain.setTargetAtTime(180, now, 0.4);
      this.ambientMaster.gain.setTargetAtTime(0.04, now, 0.45);
    } else {
      // Morning grass breeze
      this.filterNode.type = 'bandpass';
      this.filterNode.frequency.setTargetAtTime(620, now, 0.4);
      this.filterNode.Q.setTargetAtTime(0.9, now, 0.4);
      this.lfoOsc.frequency.setTargetAtTime(0.22, now, 0.4);
      this.lfoGain.gain.setTargetAtTime(210, now, 0.4);
      this.ambientMaster.gain.setTargetAtTime(0.032, now, 0.45);
    }
  }

  private playCricketChirp() {
    if (!this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;
    for (let p = 0; p < 3; p++) {
      const start = now + p * 0.065;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(3650 + p * 40, start);
      g.gain.setValueAtTime(0.0001, start);
      g.gain.exponentialRampToValueAtTime(0.012, start + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, start + 0.045);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(start);
      osc.stop(start + 0.05);
    }
  }

  private playSoftBreezeChime() {
    if (!this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(659.25, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.014, now + 0.15);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);
    osc.connect(g);
    g.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 1.15);
  }

  public playFireworkBurst() {
    if (!this.enabled) return;
    const ctx = this.getContext();
    if (!ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(720 + Math.random() * 480, now);
    osc.frequency.exponentialRampToValueAtTime(190, now + 0.22);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.024, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.28);
  }

  public playChime(
    type: 'discover' | 'constructive' | 'cautionary' | 'reflective' | 'transition' | 'celebrate'
  ) {
    if (!this.enabled) return;
    const ctx = this.getContext();
    if (!ctx) return;
    this.ensureAmbientStarted();

    const now = ctx.currentTime;

    const playTone = (
      freq: number,
      start: number,
      duration: number,
      gainPeak: number,
      oscType: OscillatorType = 'sine'
    ) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = oscType;
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(gainPeak, start + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + duration + 0.02);
    };

    if (type === 'celebrate') {
      playTone(523.25, now, 0.28, 0.06, 'triangle');
      playTone(659.25, now + 0.09, 0.28, 0.06, 'triangle');
      playTone(783.99, now + 0.18, 0.32, 0.06, 'triangle');
      playTone(1046.5, now + 0.28, 0.65, 0.065, 'sine');
      playTone(1318.5, now + 0.4, 0.55, 0.04, 'sine');
    } else if (type === 'discover') {
      playTone(587.33, now, 0.25, 0.06, 'sine');
      playTone(880, now + 0.08, 0.35, 0.05, 'triangle');
    } else if (type === 'constructive') {
      playTone(523.25, now, 0.3, 0.06, 'sine');
      playTone(659.25, now + 0.09, 0.32, 0.055, 'sine');
      playTone(783.99, now + 0.18, 0.45, 0.05, 'triangle');
    } else if (type === 'cautionary') {
      playTone(293.66, now, 0.35, 0.06, 'triangle');
      playTone(220.0, now + 0.14, 0.5, 0.055, 'sine');
    } else if (type === 'reflective') {
      playTone(440, now, 0.3, 0.05, 'sine');
      playTone(554.37, now + 0.1, 0.4, 0.045, 'sine');
    } else {
      playTone(392, now, 0.25, 0.035, 'sine');
    }
  }

  public dispose() {
    if (this.cricketTimer !== null) {
      clearInterval(this.cricketTimer);
      this.cricketTimer = null;
    }
    this.noiseSource?.stop();
    this.lfoOsc?.stop();
  }
}

export const soundEngine = new ProceduralSoundEngine();
