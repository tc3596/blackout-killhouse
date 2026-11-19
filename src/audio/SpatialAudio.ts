import * as THREE from 'three';
import type { AudioEngine, SurfaceType, WeaponId } from '../types';

type WebkitWindow = Window & {
  webkitAudioContext?: typeof AudioContext;
};

/**
 * SpatialAudioEngine
 * 100% procedural Web Audio API soundscape & spatial tactical foley engine for
 * "BLACKOUT // KILLHOUSE". Pre-allocates noise buffers, waveshaper curves, and
 * a procedural outdoor concrete-courtyard convolution reverb impulse response.
 */
export class SpatialAudioEngine implements AudioEngine {
  private ctx: AudioContext | null = null;
  private initialized = false;
  private muted = false;

  // Master signal chain
  private masterGain: GainNode | null = null;
  private mediaDest: MediaStreamAudioDestinationNode | null = null;
  private muffleFilter: BiquadFilterNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private dryBus: GainNode | null = null;
  private reverbSend: GainNode | null = null;
  private convolver: ConvolverNode | null = null;
  private reverbWetGain: GainNode | null = null;
  private reverbFilter: BiquadFilterNode | null = null;

  // Ambient rain + cold dusk wind bed + distant thunder scheduler
  private ambientGain: GainNode | null = null;
  private ambientNodes: AudioNode[] = [];
  private ambientSources: (AudioBufferSourceNode | OscillatorNode)[] = [];
  private ambientStarted = false;
  private thunderTimerId: number | null = null;

  // Low-health muffle & tactical heartbeat state
  private lowHealthMuffle = 0;
  private nextHeartbeatTime = 0;

  // Pre-baked procedural buffers & saturation curves
  private whiteNoiseBuffer: AudioBuffer | null = null;
  private pinkNoiseBuffer: AudioBuffer | null = null;
  private crackleNoiseBuffer: AudioBuffer | null = null;
  private softClipCurve: Float32Array<ArrayBuffer> | null = null;
  private hardClipCurve: Float32Array<ArrayBuffer> | null = null;

  // Listener tracking (no per-call Vector3 allocations)
  private readonly listenerPos = new THREE.Vector3();
  private stepParity = 0;

  // Tunables
  private readonly masterVolume = 0.86;
  private readonly ambientVolume = 0.045;
  private readonly reverbWetLevel = 0.42;

  public init(): void {
    if (this.initialized) return;

    const AudioCtx =
      typeof window !== 'undefined'
        ? window.AudioContext || (window as WebkitWindow).webkitAudioContext
        : undefined;

    if (!AudioCtx) {
      return;
    }

    try {
      const ctx = new AudioCtx();
      this.ctx = ctx;

      // Master compressor (subtle glue + peak safety so layered gunfire never clips)
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-12, ctx.currentTime);
      compressor.knee.setValueAtTime(14, ctx.currentTime);
      compressor.ratio.setValueAtTime(4.5, ctx.currentTime);
      compressor.attack.setValueAtTime(0.002, ctx.currentTime);
      compressor.release.setValueAtTime(0.11, ctx.currentTime);

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(this.muted ? 0 : this.masterVolume, ctx.currentTime);

      const dryBus = ctx.createGain();
      dryBus.gain.setValueAtTime(0.95, ctx.currentTime);

      // Outdoor concrete courtyard convolution reverb bus
      const reverbSend = ctx.createGain();
      reverbSend.gain.setValueAtTime(1.0, ctx.currentTime);

      const convolver = ctx.createConvolver();
      convolver.normalize = true;
      convolver.buffer = this.buildCourtyardImpulseResponse(ctx);

      const reverbFilter = ctx.createBiquadFilter();
      reverbFilter.type = 'highpass';
      reverbFilter.frequency.setValueAtTime(190, ctx.currentTime);
      reverbFilter.Q.setValueAtTime(0.7, ctx.currentTime);

      const reverbWetGain = ctx.createGain();
      reverbWetGain.gain.setValueAtTime(this.reverbWetLevel, ctx.currentTime);

      // Ambient bed gain (routes into muffle filter so wounded operator hears muffled rain)
      const ambientGain = ctx.createGain();
      ambientGain.gain.setValueAtTime(0.0, ctx.currentTime);

      // Master low-health muffle lowpass filter (18kHz clean -> ~950Hz critical HP)
      const muffleFilter = ctx.createBiquadFilter();
      muffleFilter.type = 'lowpass';
      muffleFilter.frequency.setValueAtTime(18000, ctx.currentTime);
      muffleFilter.Q.setValueAtTime(0.7, ctx.currentTime);

      // Wire signal graph
      dryBus.connect(compressor);

      reverbSend.connect(convolver);
      convolver.connect(reverbFilter);
      reverbFilter.connect(reverbWetGain);
      reverbWetGain.connect(compressor);

      compressor.connect(muffleFilter);
      ambientGain.connect(muffleFilter);
      muffleFilter.connect(masterGain);
      masterGain.connect(ctx.destination);
      if (typeof ctx.createMediaStreamDestination === 'function') {
        this.mediaDest = ctx.createMediaStreamDestination();
        masterGain.connect(this.mediaDest);
      }

      this.compressor = compressor;
      this.muffleFilter = muffleFilter;
      this.masterGain = masterGain;
      this.dryBus = dryBus;
      this.reverbSend = reverbSend;
      this.convolver = convolver;
      this.reverbFilter = reverbFilter;
      this.reverbWetGain = reverbWetGain;
      this.ambientGain = ambientGain;

      // Pre-bake reusable procedural noise buffers & saturation curves
      this.whiteNoiseBuffer = this.buildWhiteNoiseBuffer(ctx, 2.0);
      this.pinkNoiseBuffer = this.buildPinkNoiseBuffer(ctx, 3.5);
      this.crackleNoiseBuffer = this.buildCrackleNoiseBuffer(ctx, 2.5);
      this.softClipCurve = this.buildSaturationCurve(2.6, false);
      this.hardClipCurve = this.buildSaturationCurve(5.2, true);

      this.initialized = true;

      if (ctx.state === 'running') {
        this.ensureAmbientStarted();
      }
    } catch {
      this.ctx = null;
      this.initialized = false;
    }
  }

  public resume(): void {
    if (!this.initialized) {
      this.init();
    }
    const ctx = this.ctx;
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      ctx
        .resume()
        .then(() => {
          this.ensureAmbientStarted();
          this.syncAmbientVolume();
        })
        .catch(() => {
          // Autoplay still locked; will unlock cleanly on next user gesture
        });
    } else if (ctx.state === 'running') {
      this.ensureAmbientStarted();
      this.syncAmbientVolume();
    }
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    const ctx = this.ctx;
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(muted ? 0.0 : this.masterVolume, now, 0.025);
    this.syncAmbientVolume();
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public getAudioStream(): MediaStream | null {
    return this.mediaDest ? this.mediaDest.stream : null;
  }

  public updateListener(
    position: THREE.Vector3,
    forward: THREE.Vector3,
    up: THREE.Vector3
  ): void {
    this.listenerPos.copy(position);
    const ctx = this.ctx;
    if (!ctx) return;

    const listener = ctx.listener;
    const now = ctx.currentTime;

    if (listener.positionX) {
      listener.positionX.setValueAtTime(position.x, now);
      listener.positionY.setValueAtTime(position.y, now);
      listener.positionZ.setValueAtTime(position.z, now);
    } else if ('setPosition' in listener) {
      (listener as AudioListener & { setPosition: (x: number, y: number, z: number) => void }).setPosition(
        position.x,
        position.y,
        position.z
      );
    }

    if (listener.forwardX) {
      listener.forwardX.setValueAtTime(forward.x, now);
      listener.forwardY.setValueAtTime(forward.y, now);
      listener.forwardZ.setValueAtTime(forward.z, now);
      listener.upX.setValueAtTime(up.x, now);
      listener.upY.setValueAtTime(up.y, now);
      listener.upZ.setValueAtTime(up.z, now);
    } else if ('setOrientation' in listener) {
      (
        listener as AudioListener & {
          setOrientation: (
            fx: number,
            fy: number,
            fz: number,
            ux: number,
            uy: number,
            uz: number
          ) => void;
        }
      ).setOrientation(forward.x, forward.y, forward.z, up.x, up.y, up.z);
    }
  }

  /**
   * Layered procedural gunshot synthesis for M4A1 (5.56 NATO) and M19 (9mm/.45 sidearm).
   * Player shots fire directly into the stereo master + courtyard reverb bus;
   * enemy/world shots route through a 3D HRTF PannerNode with distance air absorption.
   */
  public playGunshot(
    weaponId: WeaponId,
    position?: THREE.Vector3,
    isPlayer = true
  ): void {
    const ctx = this.readyContext();
    if (!ctx || !this.dryBus || !this.reverbSend || !this.whiteNoiseBuffer) return;

    const now = ctx.currentTime;
    const jitter = 1 + (Math.random() * 2 - 1) * 0.04; // ±4% organic variation
    const isSpatial = !isPlayer && position !== undefined;

    // Determine output destination (spatialized panner + air absorption vs close player bus)
    let voiceDryDest: AudioNode = this.dryBus;
    let voiceReverbGain = weaponId === 'm4a1' ? 0.72 : 0.48;
    let cleanupNodes: AudioNode[] = [];

    if (isSpatial && position) {
      const dist = this.listenerPos.distanceTo(position);
      const panner = this.createPanner(ctx, position);

      // Outdoor air absorption: distant shots lose brittle top-end but carry courtyard tail
      const airLp = ctx.createBiquadFilter();
      airLp.type = 'lowpass';
      const cutoff = Math.max(2100, 14000 * Math.exp(-dist * 0.042));
      airLp.frequency.setValueAtTime(cutoff, now);
      airLp.Q.setValueAtTime(0.6, now);

      airLp.connect(panner);
      panner.connect(this.dryBus);

      // Distance-scaled courtyard slapback send
      const spatialRevSend = ctx.createGain();
      const revWeight = Math.min(1.15, (weaponId === 'm4a1' ? 0.65 : 0.42) + dist * 0.015);
      spatialRevSend.gain.setValueAtTime(revWeight, now);
      panner.connect(spatialRevSend);
      spatialRevSend.connect(this.reverbSend);

      voiceDryDest = airLp;
      voiceReverbGain = 0; // Handled post-panner for spatialized shots
      cleanupNodes = [airLp, panner, spatialRevSend];
    }

    const masterShotGain = ctx.createGain();
    masterShotGain.gain.setValueAtTime(isPlayer ? 0.92 : 0.85, now);
    masterShotGain.connect(voiceDryDest);

    if (voiceReverbGain > 0) {
      const revTap = ctx.createGain();
      revTap.gain.setValueAtTime(voiceReverbGain, now);
      masterShotGain.connect(revTap);
      revTap.connect(this.reverbSend);
      cleanupNodes.push(revTap);
    }

    if (weaponId === 'm4a1') {
      // --- LAYER 1: Ultra-crisp mechanical + muzzle blast transient (15ms) ---
      const transSrc = this.createNoiseSource(ctx, this.whiteNoiseBuffer);
      const transBp = ctx.createBiquadFilter();
      transBp.type = 'bandpass';
      transBp.frequency.setValueAtTime(3400 * jitter, now);
      transBp.Q.setValueAtTime(0.85, now);

      const transGain = ctx.createGain();
      transGain.gain.setValueAtTime(0.001, now);
      transGain.gain.linearRampToValueAtTime(1.15, now + 0.0012);
      transGain.gain.exponentialRampToValueAtTime(0.001, now + 0.016);

      transSrc.connect(transBp);
      transBp.connect(transGain);
      transGain.connect(masterShotGain);
      this.startRandomNoise(transSrc, now, 0.025);

      // Subtle close bolt-carrier mechanical snap for player weapon feel
      if (isPlayer) {
        const mechOsc = ctx.createOscillator();
        mechOsc.type = 'triangle';
        mechOsc.frequency.setValueAtTime(5200 * jitter, now);
        mechOsc.frequency.exponentialRampToValueAtTime(2100 * jitter, now + 0.014);

        const mechGain = ctx.createGain();
        mechGain.gain.setValueAtTime(0.14, now);
        mechGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.016);

        mechOsc.connect(mechGain);
        mechGain.connect(masterShotGain);
        mechOsc.start(now);
        mechOsc.stop(now + 0.02);
      }

      // --- LAYER 2: Punchy chest-thump low-end (145Hz -> 42Hz over 85ms + saturation) ---
      const thumpOsc = ctx.createOscillator();
      thumpOsc.type = 'sine';
      thumpOsc.frequency.setValueAtTime(145 * jitter, now);
      thumpOsc.frequency.exponentialRampToValueAtTime(42 * jitter, now + 0.085);

      const thumpShaper = ctx.createWaveShaper();
      if (this.softClipCurve) {
        thumpShaper.curve = this.softClipCurve;
        thumpShaper.oversample = '2x';
      }

      const thumpLp = ctx.createBiquadFilter();
      thumpLp.type = 'lowpass';
      thumpLp.frequency.setValueAtTime(360, now);

      const thumpGain = ctx.createGain();
      thumpGain.gain.setValueAtTime(0.001, now);
      thumpGain.gain.linearRampToValueAtTime(isPlayer ? 0.98 : 0.72, now + 0.0025);
      thumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.098);

      thumpOsc.connect(thumpShaper);
      thumpShaper.connect(thumpLp);
      thumpLp.connect(thumpGain);
      thumpGain.connect(masterShotGain);
      thumpOsc.start(now);
      thumpOsc.stop(now + 0.11);

      // --- LAYER 3: Supersonic mid-high crack (120ms resonant bandpass 1.2kHz–3.8kHz) ---
      const crackSrc = this.createNoiseSource(ctx, this.whiteNoiseBuffer);
      const crackBp = ctx.createBiquadFilter();
      crackBp.type = 'bandpass';
      crackBp.frequency.setValueAtTime(3650 * jitter, now);
      crackBp.frequency.exponentialRampToValueAtTime(1280 * jitter, now + 0.115);
      crackBp.Q.setValueAtTime(1.35, now);

      const crackShaper = ctx.createWaveShaper();
      if (this.softClipCurve) {
        crackShaper.curve = this.softClipCurve;
      }

      const crackGain = ctx.createGain();
      crackGain.gain.setValueAtTime(0.001, now);
      crackGain.gain.linearRampToValueAtTime(0.88, now + 0.003);
      crackGain.gain.exponentialRampToValueAtTime(0.14, now + 0.038);
      crackGain.gain.exponentialRampToValueAtTime(0.001, now + 0.125);

      crackSrc.connect(crackBp);
      crackBp.connect(crackShaper);
      crackShaper.connect(crackGain);
      crackGain.connect(masterShotGain);
      this.startRandomNoise(crackSrc, now, 0.14);

      // Extra dedicated reverb push on the supersonic crack for outdoor concrete slapback
      if (!isSpatial) {
        const crackRevTap = ctx.createGain();
        crackRevTap.gain.setValueAtTime(0.55, now);
        crackGain.connect(crackRevTap);
        crackRevTap.connect(this.reverbSend);
        cleanupNodes.push(crackRevTap);
      }

      this.scheduleDisconnect(crackSrc, [masterShotGain, ...cleanupNodes]);
    } else {
      // --- M19 SIDEARM: Tighter, snappier high-mid crack (180Hz -> 65Hz + shorter tail) ---
      const transSrc = this.createNoiseSource(ctx, this.whiteNoiseBuffer);
      const transBp = ctx.createBiquadFilter();
      transBp.type = 'bandpass';
      transBp.frequency.setValueAtTime(4100 * jitter, now);
      transBp.Q.setValueAtTime(1.0, now);

      const transGain = ctx.createGain();
      transGain.gain.setValueAtTime(0.001, now);
      transGain.gain.linearRampToValueAtTime(0.95, now + 0.001);
      transGain.gain.exponentialRampToValueAtTime(0.001, now + 0.012);

      transSrc.connect(transBp);
      transBp.connect(transGain);
      transGain.connect(masterShotGain);
      this.startRandomNoise(transSrc, now, 0.02);

      const thumpOsc = ctx.createOscillator();
      thumpOsc.type = 'triangle';
      thumpOsc.frequency.setValueAtTime(180 * jitter, now);
      thumpOsc.frequency.exponentialRampToValueAtTime(65 * jitter, now + 0.055);

      const thumpShaper = ctx.createWaveShaper();
      if (this.softClipCurve) {
        thumpShaper.curve = this.softClipCurve;
      }

      const thumpGain = ctx.createGain();
      thumpGain.gain.setValueAtTime(0.001, now);
      thumpGain.gain.linearRampToValueAtTime(isPlayer ? 0.78 : 0.62, now + 0.002);
      thumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.068);

      thumpOsc.connect(thumpShaper);
      thumpShaper.connect(thumpGain);
      thumpGain.connect(masterShotGain);
      thumpOsc.start(now);
      thumpOsc.stop(now + 0.08);

      const crackSrc = this.createNoiseSource(ctx, this.whiteNoiseBuffer);
      const crackBp = ctx.createBiquadFilter();
      crackBp.type = 'bandpass';
      crackBp.frequency.setValueAtTime(2950 * jitter, now);
      crackBp.frequency.exponentialRampToValueAtTime(1480 * jitter, now + 0.075);
      crackBp.Q.setValueAtTime(1.6, now);

      const crackGain = ctx.createGain();
      crackGain.gain.setValueAtTime(0.001, now);
      crackGain.gain.linearRampToValueAtTime(0.76, now + 0.002);
      crackGain.gain.exponentialRampToValueAtTime(0.001, now + 0.082);

      crackSrc.connect(crackBp);
      crackBp.connect(crackGain);
      crackGain.connect(masterShotGain);
      this.startRandomNoise(crackSrc, now, 0.095);

      this.scheduleDisconnect(crackSrc, [masterShotGain, ...cleanupNodes]);
    }
  }

  public playDryFire(): void {
    const ctx = this.readyContext();
    if (!ctx || !this.dryBus || !this.whiteNoiseBuffer) return;

    const now = ctx.currentTime;
    const jitter = 0.97 + Math.random() * 0.06;

    // Crisp firing-pin metallic click
    const clickOsc = ctx.createOscillator();
    clickOsc.type = 'square';
    clickOsc.frequency.setValueAtTime(3400 * jitter, now);
    clickOsc.frequency.exponentialRampToValueAtTime(1150 * jitter, now + 0.012);

    const clickBp = ctx.createBiquadFilter();
    clickBp.type = 'bandpass';
    clickBp.frequency.setValueAtTime(2900 * jitter, now);
    clickBp.Q.setValueAtTime(2.5, now);

    const clickGain = ctx.createGain();
    clickGain.gain.setValueAtTime(0.24, now);
    clickGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.018);

    clickOsc.connect(clickBp);
    clickBp.connect(clickGain);
    clickGain.connect(this.dryBus);
    clickOsc.start(now);
    clickOsc.stop(now + 0.022);

    // Subtle mechanical striker burst
    const nSrc = this.createNoiseSource(ctx, this.whiteNoiseBuffer);
    const nHp = ctx.createBiquadFilter();
    nHp.type = 'highpass';
    nHp.frequency.setValueAtTime(3200, now);

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.18, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.011);

    nSrc.connect(nHp);
    nHp.connect(nGain);
    nGain.connect(this.dryBus);
    this.startRandomNoise(nSrc, now, 0.016);
  }

  public playReload(stage: 'magOut' | 'magIn' | 'bolt'): void {
    const ctx = this.readyContext();
    if (!ctx || !this.dryBus || !this.whiteNoiseBuffer) return;

    const now = ctx.currentTime;

    if (stage === 'magOut') {
      // 1. Metallic magazine release catch click
      this.playMetallicClick(ctx, now, 3650, 0.24, 0.016);

      // 2. Polymer mag sliding cleanly out of aluminum magwell
      const slideStart = now + 0.028;
      const src = this.createNoiseSource(ctx, this.whiteNoiseBuffer);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1750, slideStart);
      bp.frequency.exponentialRampToValueAtTime(880, slideStart + 0.095);
      bp.Q.setValueAtTime(2.4, slideStart);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, slideStart);
      g.gain.linearRampToValueAtTime(0.22, slideStart + 0.018);
      g.gain.exponentialRampToValueAtTime(0.001, slideStart + 0.105);

      src.connect(bp);
      bp.connect(g);
      g.connect(this.dryBus);
      this.startRandomNoise(src, slideStart, 0.115);
    } else if (stage === 'magIn') {
      // 1. Polymer friction guide-in
      const src = this.createNoiseSource(ctx, this.whiteNoiseBuffer);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1150, now);
      bp.frequency.linearRampToValueAtTime(1650, now + 0.045);
      bp.Q.setValueAtTime(2.0, now);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.18, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.055);

      src.connect(bp);
      bp.connect(g);
      g.connect(this.dryBus);
      this.startRandomNoise(src, now, 0.065);

      // 2. Chunky polymer-into-magwell seat thump
      const seatTime = now + 0.032;
      const thump = ctx.createOscillator();
      thump.type = 'triangle';
      thump.frequency.setValueAtTime(195, seatTime);
      thump.frequency.exponentialRampToValueAtTime(72, seatTime + 0.055);

      const thumpGain = ctx.createGain();
      thumpGain.gain.setValueAtTime(0.38, seatTime);
      thumpGain.gain.exponentialRampToValueAtTime(0.001, seatTime + 0.062);

      thump.connect(thumpGain);
      thumpGain.connect(this.dryBus);
      thump.start(seatTime);
      thump.stop(seatTime + 0.07);

      // 3. Crisp magazine latch lock detent click
      this.playMetallicClick(ctx, seatTime + 0.022, 3200, 0.26, 0.018);
    } else {
      // 'bolt': crisp two-stage bolt-carrier rack (pull back -> steel slam home)
      // Stage A: Charge handle pull-back
      const pullSrc = this.createNoiseSource(ctx, this.whiteNoiseBuffer);
      const pullBp = ctx.createBiquadFilter();
      pullBp.type = 'bandpass';
      pullBp.frequency.setValueAtTime(2400, now);
      pullBp.frequency.linearRampToValueAtTime(3400, now + 0.06);
      pullBp.Q.setValueAtTime(3.2, now);

      const pullGain = ctx.createGain();
      pullGain.gain.setValueAtTime(0.001, now);
      pullGain.gain.linearRampToValueAtTime(0.24, now + 0.012);
      pullGain.gain.exponentialRampToValueAtTime(0.001, now + 0.072);

      pullSrc.connect(pullBp);
      pullBp.connect(pullGain);
      pullGain.connect(this.dryBus);
      this.startRandomNoise(pullSrc, now, 0.08);

      this.playMetallicClick(ctx, now + 0.048, 4450, 0.22, 0.022);

      // Stage B: Bolt carrier spring slam home
      const slamTime = now + 0.12;
      const slamBody = ctx.createOscillator();
      slamBody.type = 'triangle';
      slamBody.frequency.setValueAtTime(310, slamTime);
      slamBody.frequency.exponentialRampToValueAtTime(105, slamTime + 0.048);

      const slamBodyGain = ctx.createGain();
      slamBodyGain.gain.setValueAtTime(0.34, slamTime);
      slamBodyGain.gain.exponentialRampToValueAtTime(0.001, slamTime + 0.056);

      slamBody.connect(slamBodyGain);
      slamBodyGain.connect(this.dryBus);
      slamBody.start(slamTime);
      slamBody.stop(slamTime + 0.065);

      this.playMetallicClick(ctx, slamTime, 3550, 0.34, 0.025);
      this.playMetallicClick(ctx, slamTime + 0.009, 5750, 0.16, 0.032);
    }
  }

  public playShellClink(delaySec = 0.36): void {
    const ctx = this.readyContext();
    if (!ctx || !this.dryBus) return;

    const baseTime = ctx.currentTime + Math.max(0, delaySec);
    const j1 = 0.96 + Math.random() * 0.08;
    const j2 = 0.96 + Math.random() * 0.08;

    // First brass bounce on wet asphalt/concrete
    this.scheduleBrassPing(ctx, baseTime, 4100 * j1, 6300 * j2, 0.075, 0.052);
    // Secondary micro-bounce ~70ms later
    const bounce2 = baseTime + 0.068 + Math.random() * 0.018;
    this.scheduleBrassPing(ctx, bounce2, 4180 * j1, 6420 * j2, 0.042, 0.038);
    // Tiny settle tick
    const bounce3 = bounce2 + 0.048 + Math.random() * 0.015;
    this.scheduleBrassPing(ctx, bounce3, 4260 * j1, 6500 * j2, 0.018, 0.024);
  }

  public playImpact(surface: SurfaceType, position: THREE.Vector3): void {
    const ctx = this.readyContext();
    if (!ctx || !this.dryBus || !this.reverbSend || !this.whiteNoiseBuffer) return;

    const now = ctx.currentTime;
    const jitter = 0.92 + Math.random() * 0.16;
    const panner = this.createPanner(ctx, position);
    panner.connect(this.dryBus);

    const revTap = ctx.createGain();
    revTap.gain.setValueAtTime(surface === 'metal' ? 0.45 : 0.25, now);
    panner.connect(revTap);
    revTap.connect(this.reverbSend);

    if (surface === 'metal') {
      // Crisp metallic impact + inharmonic steel ring / occasional ricochet zing
      const f1 = 1180 * jitter;
      const f2 = 2290 * jitter;
      const f3 = 3980 * jitter;

      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const osc3 = ctx.createOscillator();
      osc1.type = 'triangle';
      osc2.type = 'sine';
      osc3.type = 'sine';
      osc1.frequency.setValueAtTime(f1, now);
      osc2.frequency.setValueAtTime(f2, now);
      osc3.frequency.setValueAtTime(f3, now);

      const ringGain = ctx.createGain();
      ringGain.gain.setValueAtTime(0.32, now);
      ringGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

      osc1.connect(ringGain);
      osc2.connect(ringGain);
      osc3.connect(ringGain);
      ringGain.connect(panner);

      osc1.start(now);
      osc2.start(now);
      osc3.start(now);
      osc1.stop(now + 0.24);
      osc2.stop(now + 0.24);
      osc3.stop(now + 0.24);

      // Sharp metal spark snap
      const snapSrc = this.createNoiseSource(ctx, this.whiteNoiseBuffer);
      const snapBp = ctx.createBiquadFilter();
      snapBp.type = 'bandpass';
      snapBp.frequency.setValueAtTime(4200 * jitter, now);
      snapBp.Q.setValueAtTime(1.5, now);

      const snapGain = ctx.createGain();
      snapGain.gain.setValueAtTime(0.55, now);
      snapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.025);

      snapSrc.connect(snapBp);
      snapBp.connect(snapGain);
      snapGain.connect(panner);
      this.startRandomNoise(snapSrc, now, 0.035);

      // Occasional crisp ricochet whine
      if (Math.random() < 0.35) {
        const zing = ctx.createOscillator();
        zing.type = 'sine';
        zing.frequency.setValueAtTime(3400 * jitter, now + 0.008);
        zing.frequency.exponentialRampToValueAtTime(1250 * jitter, now + 0.14);

        const zingGain = ctx.createGain();
        zingGain.gain.setValueAtTime(0.001, now + 0.008);
        zingGain.gain.linearRampToValueAtTime(0.14, now + 0.022);
        zingGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.15);

        zing.connect(zingGain);
        zingGain.connect(panner);
        zing.start(now + 0.008);
        zing.stop(now + 0.16);
      }

      this.scheduleDisconnect(osc1, [panner, revTap]);
    } else if (surface === 'wood') {
      // Hollow splintering wood knock
      const thump = ctx.createOscillator();
      thump.type = 'triangle';
      thump.frequency.setValueAtTime(235 * jitter, now);
      thump.frequency.exponentialRampToValueAtTime(92 * jitter, now + 0.055);

      const thumpGain = ctx.createGain();
      thumpGain.gain.setValueAtTime(0.45, now);
      thumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.068);

      thump.connect(thumpGain);
      thumpGain.connect(panner);
      thump.start(now);
      thump.stop(now + 0.075);

      const splinterSrc = this.createNoiseSource(ctx, this.whiteNoiseBuffer);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(620 * jitter, now);
      bp.Q.setValueAtTime(3.6, now);

      const sg = ctx.createGain();
      sg.gain.setValueAtTime(0.55, now);
      sg.gain.exponentialRampToValueAtTime(0.001, now + 0.075);

      splinterSrc.connect(bp);
      bp.connect(sg);
      sg.connect(panner);
      this.startRandomNoise(splinterSrc, now, 0.085);

      this.scheduleDisconnect(splinterSrc, [panner, revTap]);
    } else if (surface === 'flesh') {
      // Muted heavy ballistic tissue/kevlar thwack
      const thud = ctx.createOscillator();
      thud.type = 'sine';
      thud.frequency.setValueAtTime(210 * jitter, now);
      thud.frequency.exponentialRampToValueAtTime(68 * jitter, now + 0.045);

      const thudGain = ctx.createGain();
      thudGain.gain.setValueAtTime(0.42, now);
      thudGain.gain.exponentialRampToValueAtTime(0.001, now + 0.052);

      thud.connect(thudGain);
      thudGain.connect(panner);
      thud.start(now);
      thud.stop(now + 0.06);

      const slapSrc = this.createNoiseSource(ctx, this.whiteNoiseBuffer);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(780 * jitter, now);

      const slapGain = ctx.createGain();
      slapGain.gain.setValueAtTime(0.36, now);
      slapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.038);

      slapSrc.connect(lp);
      lp.connect(slapGain);
      slapGain.connect(panner);
      this.startRandomNoise(slapSrc, now, 0.05);

      this.scheduleDisconnect(thud, [panner, revTap]);
    } else {
      // 'concrete' | 'asphalt': sharp mineral chip + fine falling grit debris
      const chipSrc = this.createNoiseSource(ctx, this.whiteNoiseBuffer);
      const chipBp = ctx.createBiquadFilter();
      chipBp.type = 'bandpass';
      chipBp.frequency.setValueAtTime(2750 * jitter, now);
      chipBp.Q.setValueAtTime(1.1, now);

      const chipGain = ctx.createGain();
      chipGain.gain.setValueAtTime(0.62, now);
      chipGain.gain.exponentialRampToValueAtTime(0.001, now + 0.028);

      chipSrc.connect(chipBp);
      chipBp.connect(chipGain);
      chipGain.connect(panner);
      this.startRandomNoise(chipSrc, now, 0.038);

      const thud = ctx.createOscillator();
      thud.type = 'sine';
      thud.frequency.setValueAtTime(165 * jitter, now);
      thud.frequency.exponentialRampToValueAtTime(56 * jitter, now + 0.045);

      const thudGain = ctx.createGain();
      thudGain.gain.setValueAtTime(0.34, now);
      thudGain.gain.exponentialRampToValueAtTime(0.001, now + 0.052);

      thud.connect(thudGain);
      thudGain.connect(panner);
      thud.start(now);
      thud.stop(now + 0.06);

      // Grit debris spray
      if (this.crackleNoiseBuffer) {
        const gritSrc = this.createNoiseSource(ctx, this.crackleNoiseBuffer);
        const gritHp = ctx.createBiquadFilter();
        gritHp.type = 'highpass';
        gritHp.frequency.setValueAtTime(1600, now);

        const gritGain = ctx.createGain();
        gritGain.gain.setValueAtTime(0.001, now + 0.01);
        gritGain.gain.linearRampToValueAtTime(0.28, now + 0.022);
        gritGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

        gritSrc.connect(gritHp);
        gritHp.connect(gritGain);
        gritGain.connect(panner);
        this.startRandomNoise(gritSrc, now + 0.008, 0.122);

        this.scheduleDisconnect(gritSrc, [panner, revTap]);
      } else {
        this.scheduleDisconnect(thud, [panner, revTap]);
      }
    }
  }

  /**
   * Iconic Modern Warfare tactical hitmarker:
   * - Normal: ultra-snappy muted percussive tick
   * - Headshot: crisp metallic helmet crunch + bright harmonic pop
   * - Killed: adds visceral low confirmation thump + subtle confirm double-tick
   */
  public playHitmarker(headshot: boolean, killed: boolean): void {
    const ctx = this.readyContext();
    if (!ctx || !this.dryBus || !this.whiteNoiseBuffer) return;

    const now = ctx.currentTime;

    // 1. Core snappy muted percussive tick
    const tickSrc = this.createNoiseSource(ctx, this.whiteNoiseBuffer);
    const tickBp = ctx.createBiquadFilter();
    tickBp.type = 'bandpass';
    tickBp.frequency.setValueAtTime(headshot ? 2700 : 2150, now);
    tickBp.Q.setValueAtTime(2.3, now);

    const tickGain = ctx.createGain();
    tickGain.gain.setValueAtTime(0.001, now);
    tickGain.gain.linearRampToValueAtTime(0.56, now + 0.0015);
    tickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.024);

    tickSrc.connect(tickBp);
    tickBp.connect(tickGain);
    tickGain.connect(this.dryBus);
    this.startRandomNoise(tickSrc, now, 0.03);

    // Tactile mid-pop body
    const popOsc = ctx.createOscillator();
    popOsc.type = 'triangle';
    popOsc.frequency.setValueAtTime(headshot ? 1680 : 1280, now);
    popOsc.frequency.exponentialRampToValueAtTime(headshot ? 780 : 620, now + 0.022);

    const popGain = ctx.createGain();
    popGain.gain.setValueAtTime(0.32, now);
    popGain.gain.exponentialRampToValueAtTime(0.001, now + 0.026);

    popOsc.connect(popGain);
    popGain.connect(this.dryBus);
    popOsc.start(now);
    popOsc.stop(now + 0.032);

    // 2. Headshot: crisp metallic crunch + higher harmonic pop
    if (headshot) {
      const crunchSrc = this.createNoiseSource(ctx, this.whiteNoiseBuffer);
      const crunchHp = ctx.createBiquadFilter();
      crunchHp.type = 'bandpass';
      crunchHp.frequency.setValueAtTime(4800, now);
      crunchHp.Q.setValueAtTime(1.8, now);

      const crunchShaper = ctx.createWaveShaper();
      if (this.hardClipCurve) {
        crunchShaper.curve = this.hardClipCurve;
      }

      const crunchGain = ctx.createGain();
      crunchGain.gain.setValueAtTime(0.38, now);
      crunchGain.gain.exponentialRampToValueAtTime(0.001, now + 0.038);

      crunchSrc.connect(crunchHp);
      crunchHp.connect(crunchShaper);
      crunchShaper.connect(crunchGain);
      crunchGain.connect(this.dryBus);
      this.startRandomNoise(crunchSrc, now, 0.045);

      const ping = ctx.createOscillator();
      ping.type = 'sine';
      ping.frequency.setValueAtTime(3150, now + 0.004);
      ping.frequency.exponentialRampToValueAtTime(2480, now + 0.055);

      const pingGain = ctx.createGain();
      pingGain.gain.setValueAtTime(0.24, now + 0.004);
      pingGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.062);

      ping.connect(pingGain);
      pingGain.connect(this.dryBus);
      ping.start(now + 0.004);
      ping.stop(now + 0.068);
    }

    // 3. Kill confirmation: subtle visceral low thump + tiny double-confirm click
    if (killed) {
      const confirmLow = ctx.createOscillator();
      confirmLow.type = 'sine';
      confirmLow.frequency.setValueAtTime(118, now + 0.012);
      confirmLow.frequency.exponentialRampToValueAtTime(46, now + 0.095);

      const confirmGain = ctx.createGain();
      confirmGain.gain.setValueAtTime(0.001, now + 0.012);
      confirmGain.gain.linearRampToValueAtTime(0.42, now + 0.018);
      confirmGain.gain.exponentialRampToValueAtTime(0.001, now + 0.105);

      confirmLow.connect(confirmGain);
      confirmGain.connect(this.dryBus);
      confirmLow.start(now + 0.012);
      confirmLow.stop(now + 0.115);

      this.playMetallicClick(ctx, now + 0.032, headshot ? 3850 : 2550, 0.2, 0.02);
    }
  }

  public playFootstep(surface: SurfaceType, sprinting: boolean): void {
    const ctx = this.readyContext();
    if (!ctx || !this.dryBus || !this.whiteNoiseBuffer) return;

    const now = ctx.currentTime;
    this.stepParity = 1 - this.stepParity;
    const parityShift = this.stepParity === 0 ? 0.96 : 1.04;
    const jitter = parityShift * (0.95 + Math.random() * 0.1);
    const level = sprinting ? 0.28 : 0.16;

    // Subtle grounded boot-heel low thump
    const heel = ctx.createOscillator();
    heel.type = 'sine';
    const startFreq =
      surface === 'wood' ? 165 : surface === 'metal' ? 135 : 96;
    const endFreq =
      surface === 'wood' ? 76 : surface === 'metal' ? 62 : 44;
    heel.frequency.setValueAtTime(startFreq * jitter, now);
    heel.frequency.exponentialRampToValueAtTime(endFreq * jitter, now + 0.045);

    const heelGain = ctx.createGain();
    heelGain.gain.setValueAtTime(level * 0.85, now);
    heelGain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);

    heel.connect(heelGain);
    heelGain.connect(this.dryBus);
    heel.start(now);
    heel.stop(now + 0.062);

    // Surface-specific texture transient
    const gritBuffer = this.crackleNoiseBuffer ?? this.whiteNoiseBuffer;
    const gritSrc = this.createNoiseSource(ctx, gritBuffer);
    const gritBp = ctx.createBiquadFilter();
    gritBp.type = 'bandpass';

    if (surface === 'metal') {
      gritBp.frequency.setValueAtTime(2800 * jitter, now);
      gritBp.Q.setValueAtTime(2.6, now);

      // Hollow metallic catwalk/container ring + sharper grating clang harmonics
      const ring = ctx.createOscillator();
      ring.type = 'triangle';
      ring.frequency.setValueAtTime(640 * jitter, now);

      const clangHi = ctx.createOscillator();
      clangHi.type = 'sine';
      clangHi.frequency.setValueAtTime(1420 * jitter, now);

      const clangPing = ctx.createOscillator();
      clangPing.type = 'sine';
      clangPing.frequency.setValueAtTime(2680 * jitter, now);

      const ringGain = ctx.createGain();
      ringGain.gain.setValueAtTime(level * 0.36, now);
      ringGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.095);

      const clangGain = ctx.createGain();
      clangGain.gain.setValueAtTime(level * 0.22, now);
      clangGain.gain.exponentialRampToValueAtTime(0.0007, now + 0.068);

      ring.connect(ringGain);
      clangHi.connect(clangGain);
      clangPing.connect(clangGain);
      ringGain.connect(this.dryBus);
      clangGain.connect(this.dryBus);

      // Subtle catwalk courtyard echo tap
      if (this.reverbSend) {
        const catRev = ctx.createGain();
        catRev.gain.setValueAtTime(0.18, now);
        ringGain.connect(catRev);
        clangGain.connect(catRev);
        catRev.connect(this.reverbSend);
        this.scheduleDisconnect(ring, [catRev]);
      }

      ring.start(now);
      clangHi.start(now);
      clangPing.start(now);
      ring.stop(now + 0.105);
      clangHi.stop(now + 0.075);
      clangPing.stop(now + 0.075);
    } else if (surface === 'wood') {
      gritBp.frequency.setValueAtTime(520 * jitter, now);
      gritBp.Q.setValueAtTime(3.8, now);
    } else {
      // Rain-slicked asphalt / concrete grit
      gritBp.frequency.setValueAtTime(
        (surface === 'asphalt' ? 2350 : 1900) * jitter,
        now
      );
      gritBp.Q.setValueAtTime(1.4, now);

      // Wet rainwater puddle splash micro-layer on rain-slicked asphalt tarmac
      if (surface === 'asphalt') {
        const splashDur = sprinting ? 0.078 : 0.056;
        const splashSrc = this.createNoiseSource(ctx, this.whiteNoiseBuffer);
        const splashHp = ctx.createBiquadFilter();
        splashHp.type = 'highpass';
        splashHp.frequency.setValueAtTime(3200 * jitter, now);
        splashHp.frequency.exponentialRampToValueAtTime(5100 * jitter, now + splashDur);

        const splashBp = ctx.createBiquadFilter();
        splashBp.type = 'bandpass';
        splashBp.frequency.setValueAtTime(4400 * jitter, now);
        splashBp.Q.setValueAtTime(0.95, now);

        const splashGain = ctx.createGain();
        splashGain.gain.setValueAtTime(0.0008, now + 0.004);
        splashGain.gain.linearRampToValueAtTime(level * 0.48, now + 0.012);
        splashGain.gain.exponentialRampToValueAtTime(0.0008, now + splashDur);

        splashSrc.connect(splashHp);
        splashHp.connect(splashBp);
        splashBp.connect(splashGain);
        splashGain.connect(this.dryBus);
        this.startRandomNoise(splashSrc, now + 0.004, splashDur + 0.01);
      }
    }

    const gritGain = ctx.createGain();
    gritGain.gain.setValueAtTime(0.001, now);
    gritGain.gain.linearRampToValueAtTime(level * 0.65, now + 0.006);
    gritGain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);

    gritSrc.connect(gritBp);
    gritBp.connect(gritGain);
    gritGain.connect(this.dryBus);
    this.startRandomNoise(gritSrc, now, 0.065);
  }

  public playSlide(): void {
    const ctx = this.readyContext();
    if (!ctx || !this.dryBus || !this.pinkNoiseBuffer) return;

    const now = ctx.currentTime;
    const duration = 0.55;

    // Initial tactical knee-drop weight thump
    const drop = ctx.createOscillator();
    drop.type = 'sine';
    drop.frequency.setValueAtTime(118, now);
    drop.frequency.exponentialRampToValueAtTime(48, now + 0.075);

    const dropGain = ctx.createGain();
    dropGain.gain.setValueAtTime(0.28, now);
    dropGain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);

    drop.connect(dropGain);
    dropGain.connect(this.dryBus);
    drop.start(now);
    drop.stop(now + 0.095);

    // Filtered wet-asphalt grit-scrape whoosh (~0.55s)
    const scrapeSrc = this.createNoiseSource(ctx, this.pinkNoiseBuffer);
    const scrapeBp = ctx.createBiquadFilter();
    scrapeBp.type = 'bandpass';
    scrapeBp.frequency.setValueAtTime(1950, now);
    scrapeBp.frequency.exponentialRampToValueAtTime(620, now + duration);
    scrapeBp.Q.setValueAtTime(1.5, now);

    const scrapeGain = ctx.createGain();
    scrapeGain.gain.setValueAtTime(0.001, now);
    scrapeGain.gain.linearRampToValueAtTime(0.36, now + 0.05);
    scrapeGain.gain.setValueAtTime(0.32, now + 0.16);
    scrapeGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    scrapeSrc.connect(scrapeBp);
    scrapeBp.connect(scrapeGain);
    scrapeGain.connect(this.dryBus);
    this.startRandomNoise(scrapeSrc, now, duration + 0.02);

    // Subtle nylon gear / grit shimmer
    if (this.crackleNoiseBuffer) {
      const gritSrc = this.createNoiseSource(ctx, this.crackleNoiseBuffer);
      const gritHp = ctx.createBiquadFilter();
      gritHp.type = 'highpass';
      gritHp.frequency.setValueAtTime(2600, now);

      const gritGain = ctx.createGain();
      gritGain.gain.setValueAtTime(0.001, now);
      gritGain.gain.linearRampToValueAtTime(0.16, now + 0.04);
      gritGain.gain.exponentialRampToValueAtTime(0.001, now + duration * 0.85);

      gritSrc.connect(gritHp);
      gritHp.connect(gritGain);
      gritGain.connect(this.dryBus);
      this.startRandomNoise(gritSrc, now, duration);
    }
  }

  public playPlayerHit(): void {
    const ctx = this.readyContext();
    if (!ctx || !this.dryBus || !this.whiteNoiseBuffer) return;

    const now = ctx.currentTime;

    // Heavy ballistic kevlar chest thud + low-pass sub-punch
    const subOsc = ctx.createOscillator();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(120, now);
    subOsc.frequency.exponentialRampToValueAtTime(34, now + 0.135);

    const shaper = ctx.createWaveShaper();
    if (this.softClipCurve) {
      shaper.curve = this.softClipCurve;
    }

    const subLp = ctx.createBiquadFilter();
    subLp.type = 'lowpass';
    subLp.frequency.setValueAtTime(240, now);

    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.001, now);
    subGain.gain.linearRampToValueAtTime(0.76, now + 0.004);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

    subOsc.connect(shaper);
    shaper.connect(subLp);
    subLp.connect(subGain);
    subGain.connect(this.dryBus);
    subOsc.start(now);
    subOsc.stop(now + 0.165);

    // Muffled ceramic-plate / vest impact slap
    const plateSrc = this.createNoiseSource(ctx, this.whiteNoiseBuffer);
    const plateLp = ctx.createBiquadFilter();
    plateLp.type = 'lowpass';
    plateLp.frequency.setValueAtTime(520, now);
    plateLp.frequency.exponentialRampToValueAtTime(180, now + 0.07);

    const plateGain = ctx.createGain();
    plateGain.gain.setValueAtTime(0.54, now);
    plateGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

    plateSrc.connect(plateLp);
    plateLp.connect(plateGain);
    plateGain.connect(this.dryBus);
    this.startRandomNoise(plateSrc, now, 0.09);
  }

  public playBulletWhiz(position: THREE.Vector3): void {
    const ctx = this.readyContext();
    if (!ctx || !this.dryBus || !this.whiteNoiseBuffer) return;

    const now = ctx.currentTime;
    const jitter = 0.92 + Math.random() * 0.16;
    const panner = this.createPanner(ctx, position);
    panner.connect(this.dryBus);

    // Rapid Doppler-swept supersonic air crack
    const whizSrc = this.createNoiseSource(ctx, this.whiteNoiseBuffer);
    const whizBp = ctx.createBiquadFilter();
    whizBp.type = 'bandpass';
    whizBp.frequency.setValueAtTime(5200 * jitter, now);
    whizBp.frequency.exponentialRampToValueAtTime(760 * jitter, now + 0.135);
    whizBp.Q.setValueAtTime(3.4, now);

    const whizGain = ctx.createGain();
    whizGain.gain.setValueAtTime(0.001, now);
    whizGain.gain.linearRampToValueAtTime(0.58, now + 0.036);
    whizGain.gain.exponentialRampToValueAtTime(0.001, now + 0.145);

    whizSrc.connect(whizBp);
    whizBp.connect(whizGain);
    whizGain.connect(panner);
    this.startRandomNoise(whizSrc, now, 0.16);

    // Supersonic bow-shock micro-snap at apex
    const snapTime = now + 0.032;
    const snapOsc = ctx.createOscillator();
    snapOsc.type = 'sawtooth';
    snapOsc.frequency.setValueAtTime(2400 * jitter, snapTime);
    snapOsc.frequency.exponentialRampToValueAtTime(620 * jitter, snapTime + 0.025);

    const snapGain = ctx.createGain();
    snapGain.gain.setValueAtTime(0.18, snapTime);
    snapGain.gain.exponentialRampToValueAtTime(0.001, snapTime + 0.028);

    snapOsc.connect(snapGain);
    snapGain.connect(panner);
    snapOsc.start(snapTime);
    snapOsc.stop(snapTime + 0.035);

    this.scheduleDisconnect(whizSrc, [panner]);
  }

  public playWaveStart(): void {
    const ctx = this.readyContext();
    if (!ctx || !this.dryBus || !this.reverbSend) return;

    const now = ctx.currentTime;

    // 1. Tactical encrypted comms radio dual-chirp
    const radioBp = ctx.createBiquadFilter();
    radioBp.type = 'bandpass';
    radioBp.frequency.setValueAtTime(1650, now);
    radioBp.Q.setValueAtTime(2.6, now);
    radioBp.connect(this.dryBus);

    const beep1 = ctx.createOscillator();
    beep1.type = 'sine';
    beep1.frequency.setValueAtTime(1320, now);

    const b1Gain = ctx.createGain();
    b1Gain.gain.setValueAtTime(0.001, now);
    b1Gain.gain.linearRampToValueAtTime(0.12, now + 0.006);
    b1Gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

    beep1.connect(b1Gain);
    b1Gain.connect(radioBp);
    beep1.start(now);
    beep1.stop(now + 0.068);

    const beep2 = ctx.createOscillator();
    beep2.type = 'sine';
    beep2.frequency.setValueAtTime(1760, now + 0.075);

    const b2Gain = ctx.createGain();
    b2Gain.gain.setValueAtTime(0.001, now + 0.075);
    b2Gain.gain.linearRampToValueAtTime(0.14, now + 0.082);
    b2Gain.gain.exponentialRampToValueAtTime(0.001, now + 0.165);

    beep2.connect(b2Gain);
    b2Gain.connect(radioBp);
    beep2.start(now + 0.075);
    beep2.stop(now + 0.175);

    // 2. Subtle dark synth tension pulse (modern tactical thriller cue)
    const droneLp = ctx.createBiquadFilter();
    droneLp.type = 'lowpass';
    droneLp.frequency.setValueAtTime(280, now);
    droneLp.frequency.exponentialRampToValueAtTime(110, now + 1.25);

    const droneGain = ctx.createGain();
    droneGain.gain.setValueAtTime(0.001, now + 0.04);
    droneGain.gain.linearRampToValueAtTime(0.22, now + 0.24);
    droneGain.gain.exponentialRampToValueAtTime(0.001, now + 1.35);

    const subA = ctx.createOscillator();
    subA.type = 'sawtooth';
    subA.frequency.setValueAtTime(55, now + 0.04);

    const subB = ctx.createOscillator();
    subB.type = 'triangle';
    subB.frequency.setValueAtTime(82.4, now + 0.04); // Dark fifth interval

    subA.connect(droneLp);
    subB.connect(droneLp);
    droneLp.connect(droneGain);
    droneGain.connect(this.dryBus);

    const revTap = ctx.createGain();
    revTap.gain.setValueAtTime(0.38, now);
    droneGain.connect(revTap);
    revTap.connect(this.reverbSend);

    subA.start(now + 0.04);
    subB.start(now + 0.04);
    subA.stop(now + 1.4);
    subB.stop(now + 1.4);

    this.scheduleDisconnect(subA, [radioBp, droneLp, droneGain, revTap]);
  }

  /**
   * Ultra-subtle tactical ADS cloth-brush + optic raise/lower micro-click (60–90ms).
   */
  public playADSFoley(entering: boolean): void {
    const ctx = this.readyContext();
    if (!ctx || !this.dryBus || !this.pinkNoiseBuffer) return;

    const now = ctx.currentTime;
    const jitter = 0.96 + Math.random() * 0.08;
    const dur = entering ? 0.085 : 0.068;

    // Layer 1: Quiet tactical sleeve / nylon sling cloth brush
    const clothSrc = this.createNoiseSource(ctx, this.pinkNoiseBuffer);
    const clothBp = ctx.createBiquadFilter();
    clothBp.type = 'bandpass';
    clothBp.frequency.setValueAtTime((entering ? 1480 : 1020) * jitter, now);
    clothBp.frequency.exponentialRampToValueAtTime(
      (entering ? 920 : 1380) * jitter,
      now + dur
    );
    clothBp.Q.setValueAtTime(1.7, now);

    const clothGain = ctx.createGain();
    clothGain.gain.setValueAtTime(0.0006, now);
    clothGain.gain.linearRampToValueAtTime(entering ? 0.072 : 0.056, now + dur * 0.34);
    clothGain.gain.exponentialRampToValueAtTime(0.0006, now + dur);

    clothSrc.connect(clothBp);
    clothBp.connect(clothGain);
    clothGain.connect(this.dryBus);
    this.startRandomNoise(clothSrc, now, dur + 0.01);

    // Layer 2: Tactile metallic optic-mount / stock weld micro-click
    if (entering) {
      this.playMetallicClick(ctx, now + 0.036, 3380 * jitter, 0.062, 0.013);

      const weld = ctx.createOscillator();
      weld.type = 'sine';
      weld.frequency.setValueAtTime(165 * jitter, now + 0.022);
      weld.frequency.exponentialRampToValueAtTime(86 * jitter, now + 0.054);

      const weldGain = ctx.createGain();
      weldGain.gain.setValueAtTime(0.048, now + 0.022);
      weldGain.gain.exponentialRampToValueAtTime(0.0006, now + 0.058);

      weld.connect(weldGain);
      weldGain.connect(this.dryBus);
      weld.start(now + 0.022);
      weld.stop(now + 0.065);
    } else {
      this.playMetallicClick(ctx, now + 0.014, 2680 * jitter, 0.044, 0.011);
    }
  }

  /**
   * Two-beat tactical mantle/vault foley: heavy glove palm slap onto concrete/barrier
   * -> chest-rig nylon gear rustle -> grounded boot landing thud.
   */
  public playVault(): void {
    const ctx = this.readyContext();
    if (!ctx || !this.dryBus || !this.whiteNoiseBuffer || !this.pinkNoiseBuffer) return;

    const now = ctx.currentTime;
    const jitter = 0.95 + Math.random() * 0.1;

    // Beat 1: Heavy tactical glove palm slap onto barrier
    const slapBody = ctx.createOscillator();
    slapBody.type = 'triangle';
    slapBody.frequency.setValueAtTime(158 * jitter, now);
    slapBody.frequency.exponentialRampToValueAtTime(56 * jitter, now + 0.055);

    const slapBodyGain = ctx.createGain();
    slapBodyGain.gain.setValueAtTime(0.36, now);
    slapBodyGain.gain.exponentialRampToValueAtTime(0.001, now + 0.064);

    slapBody.connect(slapBodyGain);
    slapBodyGain.connect(this.dryBus);
    slapBody.start(now);
    slapBody.stop(now + 0.072);

    const slapNoise = this.createNoiseSource(ctx, this.whiteNoiseBuffer);
    const slapBp = ctx.createBiquadFilter();
    slapBp.type = 'bandpass';
    slapBp.frequency.setValueAtTime(1380 * jitter, now);
    slapBp.Q.setValueAtTime(1.4, now);

    const slapNoiseGain = ctx.createGain();
    slapNoiseGain.gain.setValueAtTime(0.28, now);
    slapNoiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.036);

    slapNoise.connect(slapBp);
    slapBp.connect(slapNoiseGain);
    slapNoiseGain.connect(this.dryBus);
    this.startRandomNoise(slapNoise, now, 0.044);

    // Mid-mantle: Tactical nylon vest / webbing gear rustle + tiny sling-swivel clink
    const rustleStart = now + 0.048;
    const rustleDur = 0.24;
    const rustleSrc = this.createNoiseSource(ctx, this.pinkNoiseBuffer);
    const rustleBp = ctx.createBiquadFilter();
    rustleBp.type = 'bandpass';
    rustleBp.frequency.setValueAtTime(1920 * jitter, rustleStart);
    rustleBp.frequency.exponentialRampToValueAtTime(1080 * jitter, rustleStart + rustleDur);
    rustleBp.Q.setValueAtTime(1.5, rustleStart);

    const rustleGain = ctx.createGain();
    rustleGain.gain.setValueAtTime(0.001, rustleStart);
    rustleGain.gain.linearRampToValueAtTime(0.17, rustleStart + 0.055);
    rustleGain.gain.exponentialRampToValueAtTime(0.001, rustleStart + rustleDur);

    rustleSrc.connect(rustleBp);
    rustleBp.connect(rustleGain);
    rustleGain.connect(this.dryBus);
    this.startRandomNoise(rustleSrc, rustleStart, rustleDur + 0.015);

    this.playMetallicClick(ctx, now + 0.145, 4650 * jitter, 0.058, 0.016);

    // Beat 2: Grounded landing boot thud on wet asphalt
    const landTime = now + 0.295;
    const boot = ctx.createOscillator();
    boot.type = 'sine';
    boot.frequency.setValueAtTime(112 * jitter, landTime);
    boot.frequency.exponentialRampToValueAtTime(42 * jitter, landTime + 0.072);

    const bootGain = ctx.createGain();
    bootGain.gain.setValueAtTime(0.42, landTime);
    bootGain.gain.exponentialRampToValueAtTime(0.001, landTime + 0.082);

    boot.connect(bootGain);
    bootGain.connect(this.dryBus);
    boot.start(landTime);
    boot.stop(landTime + 0.09);

    const landGrit = this.createNoiseSource(ctx, this.crackleNoiseBuffer ?? this.whiteNoiseBuffer);
    const landBp = ctx.createBiquadFilter();
    landBp.type = 'bandpass';
    landBp.frequency.setValueAtTime(2200 * jitter, landTime);
    landBp.Q.setValueAtTime(1.2, landTime);

    const landGritGain = ctx.createGain();
    landGritGain.gain.setValueAtTime(0.001, landTime);
    landGritGain.gain.linearRampToValueAtTime(0.24, landTime + 0.008);
    landGritGain.gain.exponentialRampToValueAtTime(0.001, landTime + 0.062);

    landGrit.connect(landBp);
    landBp.connect(landGritGain);
    landGritGain.connect(this.dryBus);
    this.startRandomNoise(landGrit, landTime, 0.072);
  }

  /**
   * Iconic Call-of-Duty subtle high-metallic magazine spring ping layered gently on
   * the final 5 rounds of a magazine (2450Hz + 3900Hz crisp short ring).
   */
  public playLowAmmoClick(): void {
    const ctx = this.readyContext();
    if (!ctx || !this.dryBus) return;

    const now = ctx.currentTime;
    const jitter = 0.98 + Math.random() * 0.04;

    const oscLow = ctx.createOscillator();
    oscLow.type = 'triangle';
    oscLow.frequency.setValueAtTime(2450 * jitter, now);
    oscLow.frequency.exponentialRampToValueAtTime(2380 * jitter, now + 0.046);

    const oscHigh = ctx.createOscillator();
    oscHigh.type = 'sine';
    oscHigh.frequency.setValueAtTime(3900 * jitter, now);

    const oscSpark = ctx.createOscillator();
    oscSpark.type = 'sine';
    oscSpark.frequency.setValueAtTime(6150 * jitter, now);

    const gainMain = ctx.createGain();
    gainMain.gain.setValueAtTime(0.0008, now);
    gainMain.gain.linearRampToValueAtTime(0.088, now + 0.0018);
    gainMain.gain.exponentialRampToValueAtTime(0.0005, now + 0.056);

    const gainSpark = ctx.createGain();
    gainSpark.gain.setValueAtTime(0.0005, now);
    gainSpark.gain.linearRampToValueAtTime(0.028, now + 0.0012);
    gainSpark.gain.exponentialRampToValueAtTime(0.0004, now + 0.028);

    oscLow.connect(gainMain);
    oscHigh.connect(gainMain);
    oscSpark.connect(gainSpark);
    gainMain.connect(this.dryBus);
    gainSpark.connect(this.dryBus);

    oscLow.start(now);
    oscHigh.start(now);
    oscSpark.start(now);
    oscLow.stop(now + 0.064);
    oscHigh.stop(now + 0.064);
    oscSpark.stop(now + 0.036);
  }

  /**
   * Smoothly muffles world audio from 18kHz -> ~950Hz as low-health amount rises (0 -> 1)
   * while pulsing a deep, muffled ~68 BPM tactical heartbeat double-thump (lub-dub).
   */
  public setLowHealthMuffle(amount: number): void {
    const a = Math.max(0, Math.min(1, amount));
    this.lowHealthMuffle = a;

    const ctx = this.ctx;
    if (!ctx || !this.muffleFilter) return;

    const now = ctx.currentTime;
    // Perceptually smooth logarithmic cutoff sweep: 18000Hz -> 950Hz
    const targetCutoff = 18000 * Math.pow(950 / 18000, a);
    const targetQ = 0.7 + a * 0.65;

    this.muffleFilter.frequency.setTargetAtTime(targetCutoff, now, 0.08);
    this.muffleFilter.Q.setTargetAtTime(targetQ, now, 0.08);

    if (a > 0.06 && !this.muted && ctx.state === 'running' && this.masterGain) {
      if (this.nextHeartbeatTime < now - 1.5) {
        this.nextHeartbeatTime = now;
      }
      if (now >= this.nextHeartbeatTime) {
        this.playHeartbeatDoubleThump(ctx, now, a);
        // ~68 BPM base (0.882s), subtly accelerating at critical HP
        const beatInterval = 0.91 - a * 0.06;
        this.nextHeartbeatTime = now + beatInterval;
      }
    } else if (a <= 0.04) {
      this.nextHeartbeatTime = 0;
    }
  }

  public dispose(): void {
    if (this.thunderTimerId !== null) {
      window.clearTimeout(this.thunderTimerId);
      this.thunderTimerId = null;
    }

    for (const src of this.ambientSources) {
      try {
        src.stop();
        src.disconnect();
      } catch {
        // Ignore already stopped sources
      }
    }
    for (const node of this.ambientNodes) {
      try {
        node.disconnect();
      } catch {
        // Ignore
      }
    }
    this.ambientSources = [];
    this.ambientNodes = [];
    this.ambientStarted = false;

    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }

    this.masterGain = null;
    this.muffleFilter = null;
    this.compressor = null;
    this.dryBus = null;
    this.reverbSend = null;
    this.convolver = null;
    this.reverbWetGain = null;
    this.reverbFilter = null;
    this.ambientGain = null;
    this.lowHealthMuffle = 0;
    this.nextHeartbeatTime = 0;
    this.initialized = false;
  }

  // ---------------------------------------------------------------------------
  // Internal synthesis & audio graph helpers
  // ---------------------------------------------------------------------------

  private readyContext(): AudioContext | null {
    if (this.muted) return null;
    if (!this.initialized) {
      this.init();
    }
    const ctx = this.ctx;
    if (!ctx) return null;
    if (ctx.state !== 'running') {
      // Do not queue shots onto a suspended context (avoids sudden burst on unlock)
      return null;
    }
    return ctx;
  }

  private createPanner(ctx: AudioContext, position: THREE.Vector3): PannerNode {
    const panner = ctx.createPanner();
    try {
      panner.panningModel = 'HRTF';
    } catch {
      panner.panningModel = 'equalpower';
    }
    panner.distanceModel = 'inverse';
    panner.refDistance = 4;
    panner.maxDistance = 65;
    panner.rolloffFactor = 1.35;

    const now = ctx.currentTime;
    if (panner.positionX) {
      panner.positionX.setValueAtTime(position.x, now);
      panner.positionY.setValueAtTime(position.y, now);
      panner.positionZ.setValueAtTime(position.z, now);
    } else if ('setPosition' in panner) {
      (panner as PannerNode & { setPosition: (x: number, y: number, z: number) => void }).setPosition(
        position.x,
        position.y,
        position.z
      );
    }

    return panner;
  }

  private createNoiseSource(ctx: AudioContext, buffer: AudioBuffer): AudioBufferSourceNode {
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    return src;
  }

  private startRandomNoise(
    src: AudioBufferSourceNode,
    startTime: number,
    durationSec: number
  ): void {
    const bufDur = src.buffer ? src.buffer.duration : 1.0;
    const offset = Math.random() * Math.max(0.01, bufDur - 0.15);
    src.start(startTime, offset);
    src.stop(startTime + durationSec);
  }

  private playMetallicClick(
    ctx: AudioContext,
    time: number,
    freq: number,
    gainLevel: number,
    decaySec: number
  ): void {
    if (!this.dryBus) return;
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.48, time + decaySec);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, time);
    g.gain.linearRampToValueAtTime(gainLevel, time + 0.0012);
    g.gain.exponentialRampToValueAtTime(0.0008, time + decaySec);

    osc.connect(g);
    g.connect(this.dryBus);
    osc.start(time);
    osc.stop(time + decaySec + 0.008);
  }

  private scheduleBrassPing(
    ctx: AudioContext,
    time: number,
    freqA: number,
    freqB: number,
    gainLevel: number,
    decaySec: number
  ): void {
    if (!this.dryBus) return;

    const oscA = ctx.createOscillator();
    const oscB = ctx.createOscillator();
    oscA.type = 'sine';
    oscB.type = 'sine';
    oscA.frequency.setValueAtTime(freqA, time);
    oscB.frequency.setValueAtTime(freqB, time);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0005, time);
    g.gain.linearRampToValueAtTime(gainLevel, time + 0.0012);
    g.gain.exponentialRampToValueAtTime(0.0004, time + decaySec);

    oscA.connect(g);
    oscB.connect(g);
    g.connect(this.dryBus);

    oscA.start(time);
    oscB.start(time);
    oscA.stop(time + decaySec + 0.01);
    oscB.stop(time + decaySec + 0.01);
  }

  private scheduleDisconnect(
    source: AudioScheduledSourceNode,
    nodesToDisconnect: AudioNode[]
  ): void {
    source.onended = () => {
      for (const node of nodesToDisconnect) {
        try {
          node.disconnect();
        } catch {
          // Already disconnected
        }
      }
    };
  }

  private ensureAmbientStarted(): void {
    if (this.ambientStarted) return;
    const ctx = this.ctx;
    if (!ctx || !this.ambientGain || !this.pinkNoiseBuffer || !this.crackleNoiseBuffer) {
      return;
    }

    const now = ctx.currentTime;

    // 1. Soft steady rain patter bed
    const rainSrc = ctx.createBufferSource();
    rainSrc.buffer = this.pinkNoiseBuffer;
    rainSrc.loop = true;

    const rainHp = ctx.createBiquadFilter();
    rainHp.type = 'highpass';
    rainHp.frequency.setValueAtTime(880, now);

    const rainLp = ctx.createBiquadFilter();
    rainLp.type = 'lowpass';
    rainLp.frequency.setValueAtTime(6200, now);

    const rainMix = ctx.createGain();
    rainMix.gain.setValueAtTime(0.62, now);

    rainSrc.connect(rainHp);
    rainHp.connect(rainLp);
    rainLp.connect(rainMix);
    rainMix.connect(this.ambientGain);
    rainSrc.start(now);

    // 2. Delicate drizzle micro-droplets on wet asphalt & corrugated roof
    const dropSrc = ctx.createBufferSource();
    dropSrc.buffer = this.crackleNoiseBuffer;
    dropSrc.loop = true;

    const dropBp = ctx.createBiquadFilter();
    dropBp.type = 'bandpass';
    dropBp.frequency.setValueAtTime(3400, now);
    dropBp.Q.setValueAtTime(1.2, now);

    const dropMix = ctx.createGain();
    dropMix.gain.setValueAtTime(0.28, now);

    dropSrc.connect(dropBp);
    dropBp.connect(dropMix);
    dropMix.connect(this.ambientGain);
    dropSrc.start(now);

    // 3. Cold twilight urban wind bed with slow eerie modulation
    const windSrc = ctx.createBufferSource();
    windSrc.buffer = this.pinkNoiseBuffer;
    windSrc.loop = true;

    const windLp = ctx.createBiquadFilter();
    windLp.type = 'lowpass';
    windLp.frequency.setValueAtTime(260, now);
    windLp.Q.setValueAtTime(1.8, now);

    const windLfo = ctx.createOscillator();
    windLfo.type = 'sine';
    windLfo.frequency.setValueAtTime(0.085, now);

    const windLfoDepth = ctx.createGain();
    windLfoDepth.gain.setValueAtTime(75, now);

    windLfo.connect(windLfoDepth);
    windLfoDepth.connect(windLp.frequency);

    const windMix = ctx.createGain();
    windMix.gain.setValueAtTime(0.45, now);

    windSrc.connect(windLp);
    windLp.connect(windMix);
    windMix.connect(this.ambientGain);
    windSrc.start(now);
    windLfo.start(now);

    this.ambientSources.push(rainSrc, dropSrc, windSrc, windLfo);
    this.ambientNodes.push(
      rainHp,
      rainLp,
      rainMix,
      dropBp,
      dropMix,
      windLp,
      windLfoDepth,
      windMix
    );
    this.ambientStarted = true;
    this.syncAmbientVolume();
    this.scheduleNextThunder();
  }

  private playHeartbeatDoubleThump(
    ctx: AudioContext,
    now: number,
    intensity: number
  ): void {
    if (!this.masterGain) return;

    const hbLp = ctx.createBiquadFilter();
    hbLp.type = 'lowpass';
    hbLp.frequency.setValueAtTime(135, now);
    hbLp.connect(this.masterGain);

    // Beat 1: Deep muffled "lub"
    const lub = ctx.createOscillator();
    lub.type = 'sine';
    lub.frequency.setValueAtTime(68, now);
    lub.frequency.exponentialRampToValueAtTime(34, now + 0.12);

    const lubGain = ctx.createGain();
    lubGain.gain.setValueAtTime(0.0008, now);
    lubGain.gain.linearRampToValueAtTime(0.26 * intensity, now + 0.014);
    lubGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.14);

    lub.connect(lubGain);
    lubGain.connect(hbLp);
    lub.start(now);
    lub.stop(now + 0.155);

    // Beat 2: Tighter secondary "dub" (~210ms later)
    const dubTime = now + 0.21;
    const dub = ctx.createOscillator();
    dub.type = 'sine';
    dub.frequency.setValueAtTime(76, dubTime);
    dub.frequency.exponentialRampToValueAtTime(38, dubTime + 0.095);

    const dubGain = ctx.createGain();
    dubGain.gain.setValueAtTime(0.0008, dubTime);
    dubGain.gain.linearRampToValueAtTime(0.18 * intensity, dubTime + 0.012);
    dubGain.gain.exponentialRampToValueAtTime(0.0008, dubTime + 0.115);

    dub.connect(dubGain);
    dubGain.connect(hbLp);
    dub.start(dubTime);
    dub.stop(dubTime + 0.13);

    this.scheduleDisconnect(dub, [hbLp]);
  }

  private scheduleNextThunder(): void {
    if (typeof window === 'undefined' || !this.initialized) return;
    if (this.thunderTimerId !== null) {
      window.clearTimeout(this.thunderTimerId);
    }
    // Rare, deeply atmospheric distant rolling thunder every ~22–38s
    const delayMs = (22 + Math.random() * 16) * 1000;
    this.thunderTimerId = window.setTimeout(() => {
      this.thunderTimerId = null;
      this.triggerDistantThunder();
      if (this.initialized) {
        this.scheduleNextThunder();
      }
    }, delayMs);
  }

  private triggerDistantThunder(): void {
    const ctx = this.readyContext();
    if (!ctx || !this.dryBus || !this.reverbSend || !this.pinkNoiseBuffer) return;

    const now = ctx.currentTime;
    const duration = 3.8 + Math.random() * 1.1;

    // 1. Deep filtered sub-bass rolling swell (35–95Hz)
    const rumbleSrc = this.createNoiseSource(ctx, this.pinkNoiseBuffer);
    const rumbleLp = ctx.createBiquadFilter();
    rumbleLp.type = 'lowpass';
    rumbleLp.frequency.setValueAtTime(92, now);
    rumbleLp.frequency.exponentialRampToValueAtTime(38, now + duration);
    rumbleLp.Q.setValueAtTime(1.6, now);

    const rumbleHp = ctx.createBiquadFilter();
    rumbleHp.type = 'highpass';
    rumbleHp.frequency.setValueAtTime(32, now);

    const rumbleGain = ctx.createGain();
    rumbleGain.gain.setValueAtTime(0.0008, now);
    rumbleGain.gain.linearRampToValueAtTime(0.145, now + 0.55);
    rumbleGain.gain.linearRampToValueAtTime(0.075, now + 1.2);
    rumbleGain.gain.linearRampToValueAtTime(0.125, now + 1.85);
    rumbleGain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

    rumbleSrc.connect(rumbleHp);
    rumbleHp.connect(rumbleLp);
    rumbleLp.connect(rumbleGain);
    rumbleGain.connect(this.dryBus);

    // Send softly into outdoor courtyard reverb for vast twilight horizon feel
    const revTap = ctx.createGain();
    revTap.gain.setValueAtTime(0.36, now);
    rumbleGain.connect(revTap);
    revTap.connect(this.reverbSend);

    this.startRandomNoise(rumbleSrc, now, duration + 0.05);

    // 2. Subtle high-altitude muffled crackle roll inside the thunder head
    if (this.crackleNoiseBuffer) {
      const crackleSrc = this.createNoiseSource(ctx, this.crackleNoiseBuffer);
      const crackleBp = ctx.createBiquadFilter();
      crackleBp.type = 'bandpass';
      crackleBp.frequency.setValueAtTime(360, now + 0.15);
      crackleBp.frequency.exponentialRampToValueAtTime(145, now + 1.9);
      crackleBp.Q.setValueAtTime(1.1, now + 0.15);

      const crackleGain = ctx.createGain();
      crackleGain.gain.setValueAtTime(0.0005, now + 0.15);
      crackleGain.gain.linearRampToValueAtTime(0.052, now + 0.45);
      crackleGain.gain.exponentialRampToValueAtTime(0.0005, now + 1.95);

      crackleSrc.connect(crackleBp);
      crackleBp.connect(crackleGain);
      crackleGain.connect(revTap);
      this.startRandomNoise(crackleSrc, now + 0.15, 1.9);
    }

    this.scheduleDisconnect(rumbleSrc, [revTap]);
  }

  private syncAmbientVolume(): void {
    const ctx = this.ctx;
    if (!ctx || !this.ambientGain) return;
    const now = ctx.currentTime;
    const target = this.muted || ctx.state !== 'running' ? 0.0 : this.ambientVolume;
    this.ambientGain.gain.cancelScheduledValues(now);
    this.ambientGain.gain.setTargetAtTime(target, now, 0.12);
  }

  // ---------------------------------------------------------------------------
  // Procedural buffer builders (executed once on init)
  // ---------------------------------------------------------------------------

  /**
   * Builds a stereo outdoor courtyard impulse response with distinct early
   * concrete-wall slapback reflections followed by an exponentially decaying,
   * progressively air-absorbed diffuse tail.
   */
  private buildCourtyardImpulseResponse(ctx: AudioContext): AudioBuffer {
    const sampleRate = ctx.sampleRate;
    const durationSec = 1.35;
    const length = Math.floor(sampleRate * durationSec);
    const buffer = ctx.createBuffer(2, length, sampleRate);

    // Distinct early concrete-wall slapbacks [delaySec, gain, pan (-1..1)]
    const earlyReflections: ReadonlyArray<[number, number, number]> = [
      [0.015, 0.58, -0.55],
      [0.029, 0.46, 0.62],
      [0.044, 0.42, -0.35],
      [0.065, 0.36, 0.48],
      [0.091, 0.28, -0.72],
      [0.124, 0.22, 0.68],
      [0.162, 0.16, -0.4],
    ];

    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch);
      let lpState = 0;

      // Diffuse outdoor exponential tail with time-progressive high-frequency damping
      for (let i = 0; i < length; i++) {
        const t = i / sampleRate;
        const white = Math.random() * 2 - 1;
        // Progressive 1-pole lowpass so late exterior tail warms naturally
        const damping = Math.min(0.88, 0.18 + t * 0.65);
        lpState = lpState * damping + white * (1 - damping);

        const onset = Math.min(1, t / 0.018);
        const decay = Math.exp(-t * 3.75);
        data[i] = lpState * decay * onset * 0.42;
      }

      // Stamp crisp concrete wall slapback reflections with subtle stereo arrival skew
      for (const [delaySec, gain, pan] of earlyReflections) {
        const stereoSkew = ch === 0 ? (pan < 0 ? 0 : 0.0018) : pan > 0 ? 0 : 0.0018;
        const startIdx = Math.floor((delaySec + stereoSkew) * sampleRate);
        const panWeight = ch === 0 ? 0.5 * (1 - pan * 0.65) : 0.5 * (1 + pan * 0.65);
        const burstLen = Math.floor(0.0055 * sampleRate);

        for (let k = 0; k < burstLen && startIdx + k < length; k++) {
          const env = Math.sin((k / burstLen) * Math.PI);
          const n = Math.random() * 2 - 1;
          data[startIdx + k] += n * env * gain * panWeight;
        }
      }
    }

    return buffer;
  }

  private buildWhiteNoiseBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * durationSec);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  private buildPinkNoiseBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * durationSec);
    const buffer = ctx.createBuffer(2, length, ctx.sampleRate);

    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch);
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      let b3 = 0;
      let b4 = 0;
      let b5 = 0;
      let b6 = 0;

      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        const pink = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
        b6 = white * 0.115926;
        data[i] = pink * 0.11;
      }
    }

    return buffer;
  }

  private buildCrackleNoiseBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * durationSec);
    const buffer = ctx.createBuffer(2, length, ctx.sampleRate);

    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        const r = Math.random();
        if (r > 0.986) {
          data[i] = (Math.random() * 2 - 1) * (0.45 + Math.random() * 0.55);
        } else {
          data[i] = (Math.random() * 2 - 1) * 0.08;
        }
      }
    }

    return buffer;
  }

  private buildSaturationCurve(drive: number, asymmetric: boolean): Float32Array<ArrayBuffer> {
    const samples = 512;
    const curve = new Float32Array(new ArrayBuffer(samples * 4));
    for (let i = 0; i < samples; i++) {
      const x = (i * 2) / (samples - 1) - 1;
      const shaped = asymmetric
        ? Math.tanh((x + 0.08) * drive) - Math.tanh(0.08 * drive)
        : Math.tanh(x * drive);
      curve[i] = shaped;
    }
    return curve;
  }
}
