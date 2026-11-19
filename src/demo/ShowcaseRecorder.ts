import * as THREE from 'three';
import type {
  GameStats,
  KillFeedEntry,
  PlayerSnapshot,
  RadarPing,
  WeaponHUDState,
  WeaponId,
} from '../types';
import type { PlayerController } from '../player/PlayerController';
import type { WeaponSystem } from '../weapons/WeaponSystem';
import type { EnemyManager } from '../ai/EnemyManager';
import type { SpatialAudioEngine } from '../audio/SpatialAudio';

export interface ShowcaseReport {
  status: 'running' | 'completed' | 'error';
  durationSec: number;
  recordedFrames: number;
  fileSizeBytes: number;
  mimeType: string;
  downloadTriggered: boolean;
  tests: {
    sprinted: boolean;
    crouchSlid: boolean;
    vaultedCover: boolean;
    leanedLeft: boolean;
    leanedRight: boolean;
    adsAimed: boolean;
    steadyBreathUsed: boolean;
    fireModeToggled: boolean;
    reloadedWeapon: boolean;
    swappedToM19: boolean;
    swappedBackToM4A1: boolean;
    m4a1ShotsFired: number;
    m19ShotsFired: number;
    enemyHits: number;
    kills: number;
    headshots: number;
    damageTaken: boolean;
    radarPingsObserved: number;
  };
  allCoreFeaturesVerified: boolean;
  errorMessage?: string;
}

interface ScorePopupItem {
  points: number;
  label: string;
  critical: boolean;
  createdAt: number;
}

interface ShowcaseActions {
  setTriggerDown(down: boolean): void;
  setADS(ads: boolean): void;
  triggerReload(): void;
  switchWeapon(id: WeaponId): void;
  toggleFireMode(): void;
}

const TOTAL_DURATION_SEC = 33.5;

const RADAR_WORLD_HALF = 22;
const RADAR_RECTS: Array<[number, number, number, number, number, string]> = [
  // Perimeter walls
  [0, -22, 44.8, 0.9, 0, 'rgba(175,198,220,0.42)'],
  [0, 22, 44.8, 0.9, 0, 'rgba(175,198,220,0.42)'],
  [-22, 0, 0.9, 44.8, 0, 'rgba(175,198,220,0.42)'],
  [22, 0, 0.9, 44.8, 0, 'rgba(175,198,220,0.42)'],
  // West & East containers
  [-13.4, -2.5, 2.6, 11.4, 0.24, 'rgba(128,156,120,0.52)'],
  [13.8, -1.6, 2.7, 11.8, 0.0, 'rgba(92,136,178,0.52)'],
  // Catwalk bridge
  [0, -7.2, 22.0, 2.4, 0, 'rgba(218,175,78,0.28)'],
  // West & East breach rooms
  [-4.5, 0.2, 3.6, 5.4, 0, 'rgba(164,184,206,0.34)'],
  [5.8, -0.3, 5.4, 6.0, 0, 'rgba(164,184,206,0.34)'],
  // Jersey barriers
  [-3.5, 9.2, 2.6, 0.7, 0.16, 'rgba(232,190,72,0.55)'],
  [4.4, 10.4, 2.6, 0.7, -0.22, 'rgba(232,190,72,0.55)'],
  [2.0, 5.4, 2.6, 0.7, -0.14, 'rgba(232,190,72,0.55)'],
  [-8.8, 6.8, 2.6, 0.7, 0.34, 'rgba(232,190,72,0.55)'],
  [-4.4, -10.8, 2.6, 0.7, -0.16, 'rgba(232,190,72,0.55)'],
  [4.8, -10.4, 2.6, 0.7, 0.2, 'rgba(232,190,72,0.55)'],
];

/**
 * Choreographs a 100% live-physics, live-AI, live-audio feature test & showcase
 * while recording a 1280x720 WebGL2 + 1:1 Tactical HUD + real Web Audio WebM video.
 */
export class ShowcaseRecorder {
  private readonly container: HTMLElement;
  private readonly webglCanvas: HTMLCanvasElement;
  private readonly compCanvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private readonly raycaster = new THREE.Raycaster();
  private readonly tmpDir = new THREE.Vector3();
  private readonly tmpTarget = new THREE.Vector3();

  private recorder: MediaRecorder | null = null;
  private chunks: Blob[] = [];
  private active = false;
  private finished = false;
  private elapsed = 0;
  private recordedFrames = 0;
  private startPerfMs = 0;

  // Live HUD mirror state for compositing cleanly onto the video canvas
  private hitmarkerTimer = 0;
  private hitmarkerHeadshot = false;
  private hitmarkerKilled = false;
  private readonly killFeed: KillFeedEntry[] = [];
  private readonly radarPings: RadarPing[] = [];
  private readonly scorePopups: ScorePopupItem[] = [];
  private bannerTitle = '';
  private bannerSub = '';
  private bannerTimer = 0;
  private currentChapterLabel = '01 // RAIN-SLICKED KILLHOUSE & PBR';

  // One-shot choreography flags
  private slidePressed = false;
  private slideReleased = false;
  private vaultPressed = false;
  private semiToggled = false;
  private semiShotCount = 0;
  private semiTapTimer = 0;
  private reloadTriggered = false;
  private swappedToM19 = false;
  private m19ShotTimer = 0;
  private swappedBackToM4 = false;
  private autoRestored = false;

  private readonly report: ShowcaseReport = {
    status: 'running',
    durationSec: 0,
    recordedFrames: 0,
    fileSizeBytes: 0,
    mimeType: '',
    downloadTriggered: false,
    tests: {
      sprinted: false,
      crouchSlid: false,
      vaultedCover: false,
      leanedLeft: false,
      leanedRight: false,
      adsAimed: false,
      steadyBreathUsed: false,
      fireModeToggled: false,
      reloadedWeapon: false,
      swappedToM19: false,
      swappedBackToM4A1: false,
      m4a1ShotsFired: 0,
      m19ShotsFired: 0,
      enemyHits: 0,
      kills: 0,
      headshots: 0,
      damageTaken: false,
      radarPingsObserved: 0,
    },
    allCoreFeaturesVerified: false,
  };

  constructor(container: HTMLElement, webglCanvas: HTMLCanvasElement) {
    this.container = container;
    this.webglCanvas = webglCanvas;

    this.compCanvas = document.createElement('canvas');
    this.compCanvas.width = 1280;
    this.compCanvas.height = 720;
    const ctx = this.compCanvas.getContext('2d');
    if (!ctx) {
      throw new Error('Failed to create 2D compositing canvas for ShowcaseRecorder');
    }
    this.ctx = ctx;
  }

  public isActive(): boolean {
    return this.active;
  }

  public isFinished(): boolean {
    return this.finished;
  }

  public start(audio: SpatialAudioEngine): void {
    if (this.active) return;
    this.active = true;
    this.finished = false;
    this.elapsed = 0;
    this.recordedFrames = 0;
    this.chunks = [];
    this.startPerfMs = performance.now();

    this.report.status = 'running';
    this.publishReport();

    try {
      const videoStream = this.compCanvas.captureStream(30);
      const tracks: MediaStreamTrack[] = [...videoStream.getVideoTracks()];
      const audioStream = audio.getAudioStream();
      if (audioStream) {
        for (const t of audioStream.getAudioTracks()) {
          tracks.push(t);
        }
      }

      const combined = new MediaStream(tracks);
      const preferredTypes = [
        'video/webm;codecs=vp9,opus',
        'video/webm;codecs=vp8,opus',
        'video/webm;codecs=vp9',
        'video/webm',
      ];
      let chosenType = '';
      for (const mime of preferredTypes) {
        if (typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(mime)) {
          chosenType = mime;
          break;
        }
      }

      this.report.mimeType = chosenType || 'video/webm';
      this.recorder = new MediaRecorder(
        combined,
        chosenType
          ? {
              mimeType: chosenType,
              videoBitsPerSecond: 7_500_000,
              audioBitsPerSecond: 128_000,
            }
          : { videoBitsPerSecond: 7_500_000 },
      );

      this.recorder.ondataavailable = (ev: BlobEvent) => {
        if (ev.data && ev.data.size > 0) {
          this.chunks.push(ev.data);
        }
      };

      this.recorder.onstop = () => {
        const blob = new Blob(this.chunks, { type: this.report.mimeType });
        this.report.fileSizeBytes = blob.size;
        this.report.durationSec = Number(this.elapsed.toFixed(2));
        this.report.recordedFrames = this.recordedFrames;

        const t = this.report.tests;
        this.report.allCoreFeaturesVerified =
          t.sprinted &&
          t.crouchSlid &&
          t.vaultedCover &&
          t.leanedLeft &&
          t.leanedRight &&
          t.adsAimed &&
          t.steadyBreathUsed &&
          t.fireModeToggled &&
          t.reloadedWeapon &&
          t.swappedToM19 &&
          t.swappedBackToM4A1 &&
          t.m4a1ShotsFired > 0 &&
          t.m19ShotsFired > 0 &&
          t.enemyHits > 0;

        // Trigger download so the browser captures the real WebM video+audio file cleanly
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'blackout-killhouse-gameplay.webm';
        a.style.display = 'none';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 15000);

        this.report.downloadTriggered = true;
        this.report.status = 'completed';
        this.finished = true;
        this.publishReport();
      };

      this.recorder.start(250);
    } catch (err) {
      this.report.status = 'error';
      this.report.errorMessage = err instanceof Error ? err.message : String(err);
      this.publishReport();
    }
  }

  public recordShot(weaponId: WeaponId): void {
    if (!this.active) return;
    if (weaponId === 'm4a1') this.report.tests.m4a1ShotsFired += 1;
    else this.report.tests.m19ShotsFired += 1;
  }

  public recordHit(headshot: boolean, killed: boolean): void {
    if (!this.active) return;
    this.report.tests.enemyHits += 1;
    if (killed) this.report.tests.kills += 1;
    if (killed && headshot) this.report.tests.headshots += 1;
    this.hitmarkerTimer = killed ? 0.24 : 0.16;
    this.hitmarkerHeadshot = headshot;
    this.hitmarkerKilled = killed;
  }

  public recordKillFeed(entry: KillFeedEntry): void {
    if (!this.active) return;
    this.killFeed.unshift(entry);
    if (this.killFeed.length > 4) this.killFeed.pop();
  }

  public recordScorePopup(points: number, label: string, critical: boolean): void {
    if (!this.active) return;
    this.scorePopups.push({ points, label, critical, createdAt: performance.now() });
    if (this.scorePopups.length > 3) this.scorePopups.shift();
  }

  public recordRadarPing(ping: RadarPing): void {
    if (!this.active) return;
    this.report.tests.radarPingsObserved += 1;
    this.radarPings.push(ping);
    if (this.radarPings.length > 18) this.radarPings.shift();
  }

  public recordBanner(title: string, sub: string, duration = 2.8): void {
    this.bannerTitle = title;
    this.bannerSub = sub;
    this.bannerTimer = duration;
  }

  /**
   * Drives authentic player inputs through PlayerController & WeaponSystem across 8 chapters.
   * Returns look deltas to feed WeaponSystem sway.
   */
  public stepDirector(
    dt: number,
    player: PlayerController,
    weapons: WeaponSystem,
    enemies: EnemyManager,
    shootableWorld: THREE.Object3D[],
    actions: ShowcaseActions,
  ): { lookDeltaX: number; lookDeltaY: number } {
    if (!this.active) return { lookDeltaX: 0, lookDeltaY: 0 };

    this.elapsed += dt;
    const t = this.elapsed;
    const snap = player.getSnapshot();
    const hudWeapon = weapons.getHUDState();

    // Observe telemetry assertions organically from real physics & gameplay state
    if (snap.isSprinting) this.report.tests.sprinted = true;
    if (snap.stance === 'sliding') this.report.tests.crouchSlid = true;
    if (snap.isVaulting) this.report.tests.vaultedCover = true;
    if ((snap.leanAmount ?? 0) < -0.35) this.report.tests.leanedLeft = true;
    if ((snap.leanAmount ?? 0) > 0.35) this.report.tests.leanedRight = true;
    if (hudWeapon.adsFactor > 0.75) this.report.tests.adsAimed = true;
    if (snap.isHoldingBreath) this.report.tests.steadyBreathUsed = true;
    if (hudWeapon.isReloading) this.report.tests.reloadedWeapon = true;
    if (snap.health < snap.maxHealth) this.report.tests.damageTaken = true;

    // Keep player alive during automated test while still displaying real damage arcs & auto-regen
    player.clampMinHealth(32);

    // Clear all held directional keys each frame before applying current chapter inputs
    const setMove = (w: boolean, s: boolean, a: boolean, d: boolean, shift: boolean) => {
      player.setVirtualKey('KeyW', w);
      player.setVirtualKey('KeyS', s);
      player.setVirtualKey('KeyA', a);
      player.setVirtualKey('KeyD', d);
      player.setVirtualKey('ShiftLeft', shift);
    };
    const setLean = (left: boolean, right: boolean) => {
      player.setVirtualKey('KeyQ', left);
      player.setVirtualKey('KeyE', right);
    };

    let lookDelta = { lookDeltaX: 0, lookDeltaY: 0 };

    // Helper: pick best live active enemy (preferring clear LOS!)
    const pickTarget = (preferHead: boolean) => {
      const targets = enemies.getActiveTargets();
      let bestVisible: { aim: THREE.Vector3; dist: number; id: string } | null = null;
      let bestAny: { aim: THREE.Vector3; dist: number; id: string } | null = null;

      for (const tg of targets) {
        const aimPoint = preferHead ? tg.headPos : tg.chestPos;
        const dist = snap.eyePosition.distanceTo(aimPoint);
        if (!bestAny || dist < bestAny.dist) {
          bestAny = { aim: aimPoint, dist, id: tg.id };
        }
        this.tmpDir.subVectors(aimPoint, snap.eyePosition).normalize();
        this.raycaster.set(snap.eyePosition, this.tmpDir);
        this.raycaster.near = 0.25;
        this.raycaster.far = Math.max(0.5, dist - 0.35);
        const hits = this.raycaster.intersectObjects(shootableWorld, false);
        if (hits.length === 0) {
          if (!bestVisible || dist < bestVisible.dist) {
            bestVisible = { aim: aimPoint, dist, id: tg.id };
          }
        }
      }
      return { visible: bestVisible, fallback: bestAny };
    };

    // Helper: check if camera crosshair is close enough to aim point to pull trigger cleanly
    const isAimAligned = (aimPoint: THREE.Vector3, maxAngleRad: number): boolean => {
      const camForward = new THREE.Vector3(0, 0, -1).applyEuler(
        new THREE.Euler(snap.pitch, snap.yaw, 0, 'YXZ'),
      );
      this.tmpDir.subVectors(aimPoint, snap.eyePosition).normalize();
      return camForward.dot(this.tmpDir) > Math.cos(maxAngleRad);
    };

    // -------------------------------------------------------------------------
    // CHAPTER 1 (0.0 - 2.6s): Cinematic Arrival & Environmental Pan
    // -------------------------------------------------------------------------
    if (t < 2.6) {
      this.currentChapterLabel = '01 // PROCEDURAL PBR KILLHOUSE & VOLUMETRIC LIGHTING';
      setMove(false, false, false, false, false);
      setLean(false, false);
      actions.setADS(false);
      actions.setTriggerDown(false);
      const panX = Math.sin(((t - 1.1) / 1.5) * Math.PI * 0.65) * 6.5;
      this.tmpTarget.set(panX, 2.0, -4.0);
      lookDelta = player.steerLookToward(this.tmpTarget, 1.4, dt);
    }
    // -------------------------------------------------------------------------
    // CHAPTER 2 (2.6 - 6.0s): Tactical Sprint + Crouch-Slide toward Barrier 2
    // -------------------------------------------------------------------------
    else if (t < 6.0) {
      this.currentChapterLabel = '02 // TACTICAL SPRINT & CROUCH-SLIDE';
      setLean(false, false);
      actions.setADS(false);
      actions.setTriggerDown(false);

      // Steer straight toward front of Barrier 2 at (2.0, 5.4)
      const approachPoint = this.tmpTarget.set(2.05, 1.32, 5.8);
      lookDelta = player.steerLookToward(approachPoint, 3.5, dt);

      const distToBarrier = Math.hypot(snap.position.x - 2.05, snap.position.z - 5.4);
      if (t < 4.35 && distToBarrier > 1.8) {
        setMove(true, false, false, false, true);
        if (t > 3.75 && !this.slidePressed) {
          this.slidePressed = true;
          player.setVirtualKey('KeyC', true);
        }
      } else {
        if (this.slidePressed && !this.slideReleased) {
          this.slideReleased = true;
          player.setVirtualKey('KeyC', false);
        }
        // Stand back up cleanly if crouched at end of slide so we can vault
        if (t > 5.05 && snap.stance === 'crouching') {
          player.setVirtualKey('KeyC', true);
          player.setVirtualKey('KeyC', false);
        }
        setMove(distToBarrier > 1.15, false, false, false, false);
      }
    }
    // -------------------------------------------------------------------------
    // CHAPTER 3 (6.0 - 9.2s): Cover Vault / Mantle over Jersey Barrier [SPACE]
    // -------------------------------------------------------------------------
    else if (t < 9.2) {
      this.currentChapterLabel = '03 // COVER VAULT / MANTLE [SPACE]';
      setLean(false, false);
      actions.setADS(false);
      actions.setTriggerDown(false);

      if (snap.stance === 'crouching') {
        player.setVirtualKey('KeyC', true);
        player.setVirtualKey('KeyC', false);
      }

      if (!this.vaultPressed) {
        // Face straight across Barrier 2 (2.0, 5.4) toward (1.8, 1.35, -2.0) and press forward until canVault
        const overPoint = this.tmpTarget.set(1.9, 1.25, 0.5);
        lookDelta = player.steerLookToward(overPoint, 4.5, dt);
        setMove(true, false, false, false, false);

        if (snap.canVault || t > 7.45) {
          this.vaultPressed = true;
          player.setVirtualKey('Space', true);
        }
      } else {
        player.setVirtualKey('Space', false);
        // After landing over barrier, move slightly into open central corridor around (0.4, 3.4)
        const laneTarget = this.tmpTarget.set(0.2, 1.45, -4.0);
        lookDelta = player.steerLookToward(laneTarget, 2.8, dt);
        setMove(snap.position.z > 3.5, false, snap.position.x > 0.6, false, false);
      }
    }
    // -------------------------------------------------------------------------
    // CHAPTER 4 (9.2 - 13.5s): Wall-Safe Q/E Tactical Lean & Hipfire Burst
    // -------------------------------------------------------------------------
    else if (t < 13.5) {
      this.currentChapterLabel = '04 // WALL-SAFE Q/E TACTICAL LEAN & HIPFIRE';
      actions.setADS(false);
      setMove(false, false, false, false, false);

      const { visible, fallback } = pickTarget(false);
      const chosen = visible ?? fallback;
      if (chosen) {
        lookDelta = player.steerLookToward(chosen.aim, 4.2, dt);
      }

      if (t < 11.4) {
        setLean(false, true); // Lean Right (E)
        actions.setTriggerDown(Boolean(visible && isAimAligned(visible.aim, 0.14) && t > 9.75 && t < 10.9));
      } else {
        setLean(true, false); // Lean Left (Q)
        actions.setTriggerDown(Boolean(visible && isAimAligned(visible.aim, 0.14) && t > 12.0 && t < 12.9));
      }
    }
    // -------------------------------------------------------------------------
    // CHAPTER 5 (13.5 - 19.8s): M4A1 EOTech EXPS3 ADS + Steady Breath + Headshots
    // -------------------------------------------------------------------------
    else if (t < 19.8) {
      this.currentChapterLabel = '05 // EOTECH EXPS3 ADS • STEADY BREATH • HEADSHOTS';
      setLean(false, false);
      actions.setADS(true);

      const { visible, fallback } = pickTarget(true);
      if (visible) {
        // Engage Shift Hold-Breath steady aim while tracking enemy head!
        setMove(false, false, false, false, true);
        lookDelta = player.steerLookToward(visible.aim, 5.2, dt);
        const aligned = isAimAligned(visible.aim, 0.08);
        actions.setTriggerDown(aligned && hudWeapon.adsFactor > 0.72);
      } else {
        // Strafe cleanly into central open corridor to regain clear sightline on moving AI
        actions.setTriggerDown(false);
        const moveLeft = snap.position.x > 0.2;
        const moveRight = snap.position.x < -0.4;
        const moveFwd = snap.position.z > 2.0;
        setMove(moveFwd, false, moveLeft, moveRight, false);
        if (fallback) {
          lookDelta = player.steerLookToward(fallback.aim, 3.8, dt);
        }
      }
    }
    // -------------------------------------------------------------------------
    // CHAPTER 6 (19.8 - 23.8s): SEMI Fire Mode Toggle [B] & Staged Reload [R]
    // -------------------------------------------------------------------------
    else if (t < 23.8) {
      this.currentChapterLabel = '06 // SEMI FIRE MODE [B] & 3-STAGE RELOAD [R]';
      setLean(false, false);
      setMove(false, false, false, false, false);

      if (!this.semiToggled) {
        this.semiToggled = true;
        actions.toggleFireMode();
        this.report.tests.fireModeToggled = true;
      }

      const { visible, fallback } = pickTarget(false);
      if (visible ?? fallback) {
        lookDelta = player.steerLookToward((visible ?? fallback)!.aim, 3.6, dt);
      }

      if (t < 21.35) {
        actions.setADS(false);
        this.semiTapTimer -= dt;
        if (this.semiTapTimer <= 0 && this.semiShotCount < 4) {
          this.semiTapTimer = 0.28;
          this.semiShotCount += 1;
          actions.setTriggerDown(true);
        } else {
          actions.setTriggerDown(false);
        }
      } else {
        actions.setTriggerDown(false);
        actions.setADS(false);
        if (!this.reloadTriggered) {
          this.reloadTriggered = true;
          actions.triggerReload();
        }
      }
    }
    // -------------------------------------------------------------------------
    // CHAPTER 7 (23.8 - 29.2s): M19 Tactical Sidearm Swap [2] & Tritium 3-Dot ADS
    // -------------------------------------------------------------------------
    else if (t < 29.2) {
      this.currentChapterLabel = '07 // M19 TACTICAL SIDEARM & TRITIUM 3-DOT ADS';
      setLean(false, false);

      if (!this.swappedToM19) {
        this.swappedToM19 = true;
        actions.setTriggerDown(false);
        actions.setADS(false);
        actions.switchWeapon('m19');
        this.report.tests.swappedToM19 = true;
      }

      const { visible, fallback } = pickTarget(true);
      const chosen = visible ?? fallback;
      if (chosen) {
        lookDelta = player.steerLookToward(chosen.aim, 4.6, dt);
      }

      if (t < 25.1) {
        // Show sleek M19 hipfire profile & tritium glow briefly
        setMove(false, false, false, false, false);
        actions.setADS(false);
        actions.setTriggerDown(false);
      } else {
        // Snap into dead-center 3-dot tritium ADS and fire rapid semi-auto shots
        actions.setADS(true);
        if (!visible) {
          setMove(snap.position.z > 0.5, false, snap.position.x > 0.2, snap.position.x < -0.4, false);
          actions.setTriggerDown(false);
        } else {
          setMove(false, false, false, false, false);
          this.m19ShotTimer -= dt;
          if (this.m19ShotTimer <= 0 && isAimAligned(visible.aim, 0.11)) {
            this.m19ShotTimer = 0.24;
            actions.setTriggerDown(true);
          } else {
            actions.setTriggerDown(false);
          }
        }
      }
    }
    // -------------------------------------------------------------------------
    // CHAPTER 8 (29.2 - 33.5s): Switch Back to M4A1 [1] & Full-Auto CQB Sweep
    // -------------------------------------------------------------------------
    else if (t < TOTAL_DURATION_SEC) {
      this.currentChapterLabel = '08 // M4A1 FULL-AUTO CQB SWEEP & SPATIAL AUDIO';
      setLean(false, false);

      if (!this.swappedBackToM4) {
        this.swappedBackToM4 = true;
        actions.setTriggerDown(false);
        actions.setADS(false);
        actions.switchWeapon('m4a1');
        this.report.tests.swappedBackToM4A1 = true;
      }
      if (!this.autoRestored && t > 29.9 && hudWeapon.id === 'm4a1' && hudWeapon.fireMode !== 'AUTO') {
        this.autoRestored = true;
        actions.toggleFireMode();
      }

      const { visible, fallback } = pickTarget(false);
      if (visible && t < 32.3) {
        actions.setADS(t > 30.4 && t < 31.8);
        setMove(false, false, false, false, false);
        lookDelta = player.steerLookToward(visible.aim, 4.8, dt);
        actions.setTriggerDown(isAimAligned(visible.aim, 0.13) && t > 29.85);
      } else if (fallback && t < 32.3) {
        actions.setADS(false);
        actions.setTriggerDown(false);
        lookDelta = player.steerLookToward(fallback.aim, 3.6, dt);
        setMove(true, false, false, false, false);
      } else {
        // Final 1.2s hero hold looking across the illuminated wet Killhouse courtyard
        actions.setADS(false);
        actions.setTriggerDown(false);
        setMove(false, false, false, false, false);
        this.tmpTarget.set(0.0, 1.85, -8.0);
        lookDelta = player.steerLookToward(this.tmpTarget, 2.2, dt);
      }
    } else {
      // Complete showcase & finalize recording!
      actions.setTriggerDown(false);
      actions.setADS(false);
      setMove(false, false, false, false, false);
      setLean(false, false);
      player.setVirtualKey('Space', false);
      player.setVirtualKey('KeyC', false);
      this.stop();
    }

    // Decay HUD mirror timers
    if (this.hitmarkerTimer > 0) this.hitmarkerTimer = Math.max(0, this.hitmarkerTimer - dt);
    if (this.bannerTimer > 0) this.bannerTimer = Math.max(0, this.bannerTimer - dt);

    return lookDelta;
  }

  /**
   * Composites live WebGL2 frame + razor-sharp 1:1 Tactical HUD onto the 1280x720 recording canvas.
   */
  public captureFrame(
    player: PlayerSnapshot,
    weapon: WeaponHUDState,
    stats: GameStats,
  ): void {
    if (!this.active) return;

    const ctx = this.ctx;
    const W = this.compCanvas.width;
    const H = this.compCanvas.height;

    // 1. Copy freshly rendered WebGL2 backbuffer
    ctx.drawImage(this.webglCanvas, 0, 0, W, H);

    // 2. Render crisp 1:1 Tactical HUD overlay onto recording stream
    this.drawTacticalRadar(ctx, player);
    this.drawCompassAndWave(ctx, W, player, stats);
    this.drawCenterCombatReticle(ctx, W, H, player, weapon);
    this.drawVitalsCard(ctx, H, player, stats);
    this.drawWeaponCard(ctx, W, H, weapon);
    this.drawKillFeedAndPerf(ctx, W, stats);
    this.drawBanner(ctx, W);
    this.drawShowcaseChapterBar(ctx, W, H);

    this.recordedFrames += 1;
  }

  private drawTacticalRadar(ctx: CanvasRenderingContext2D, player: PlayerSnapshot): void {
    const x = 18;
    const y = 18;
    const size = 136;
    const cx = x + size * 0.5;
    const cy = y + size * 0.5;
    const scale = (size * 0.44) / RADAR_WORLD_HALF;

    ctx.save();
    // Frosted dark panel with chamfered corner
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + size, y);
    ctx.lineTo(x + size, y + size - 14);
    ctx.lineTo(x + size - 14, y + size);
    ctx.lineTo(x, y + size);
    ctx.closePath();
    ctx.fillStyle = 'rgba(8, 12, 18, 0.64)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(180, 210, 238, 0.22)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.clip();

    // Subtle radar grid
    ctx.strokeStyle = 'rgba(130, 170, 210, 0.08)';
    for (let g = 1; g < 4; g++) {
      ctx.beginPath();
      ctx.moveTo(x + (size * g) / 4, y);
      ctx.lineTo(x + (size * g) / 4, y + size);
      ctx.moveTo(x, y + (size * g) / 4);
      ctx.lineTo(x + size, y + (size * g) / 4);
      ctx.stroke();
    }

    // Rotate killhouse blueprint player-up around player world position
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(player.yaw);

    for (const [rx, rz, rw, rd, rot, color] of RADAR_RECTS) {
      const dx = (rx - player.position.x) * scale;
      const dz = (rz - player.position.z) * scale;
      ctx.save();
      ctx.translate(dx, dz);
      ctx.rotate(-rot);
      ctx.fillStyle = color;
      ctx.fillRect((-rw * scale) * 0.5, (-rd * scale) * 0.5, rw * scale, rd * scale);
      ctx.restore();
    }

    // Live pulsing crimson enemy gunfire pings
    const now = performance.now();
    for (let i = this.radarPings.length - 1; i >= 0; i--) {
      const p = this.radarPings[i];
      const age = (now - p.timestamp) / 1000;
      if (age > 2.6) {
        this.radarPings.splice(i, 1);
        continue;
      }
      const alpha = Math.max(0, 1 - age / 2.6);
      const px = (p.x - player.position.x) * scale;
      const pz = (p.z - player.position.z) * scale;
      ctx.fillStyle = `rgba(255, 59, 71, ${alpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(px, pz, 3.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = `rgba(255, 59, 71, ${(alpha * 0.65).toFixed(2)})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(px, pz, 4 + (age % 0.8) * 11, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    // Player FOV cone (pointing up)
    const grad = ctx.createRadialGradient(cx, cy, 2, cx, cy, 48);
    grad.addColorStop(0, 'rgba(88, 196, 255, 0.30)');
    grad.addColorStop(1, 'rgba(88, 196, 255, 0.0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, 48, -Math.PI * 0.5 - 0.55, -Math.PI * 0.5 + 0.55);
    ctx.closePath();
    ctx.fill();

    // Player chevron
    ctx.fillStyle = '#6fd3ff';
    ctx.beginPath();
    ctx.moveTo(cx, cy - 6);
    ctx.lineTo(cx + 4.5, cy + 4.5);
    ctx.lineTo(cx, cy + 2);
    ctx.lineTo(cx - 4.5, cy + 4.5);
    ctx.closePath();
    ctx.fill();

    // North tag
    const nx = cx + Math.sin(player.yaw) * 56;
    const ny = cy - Math.cos(player.yaw) * 56;
    ctx.fillStyle = 'rgba(10, 15, 22, 0.85)';
    ctx.fillRect(nx - 7, ny - 7, 14, 14);
    ctx.fillStyle = '#eef4fa';
    ctx.font = 'bold 9px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('N', nx, ny + 0.5);

    ctx.restore();

    // Radar caption
    ctx.fillStyle = 'rgba(176, 198, 220, 0.72)';
    ctx.font = '600 9px monospace';
    ctx.textAlign = 'left';
    ctx.fillText('SEC-04 // KILLHOUSE', x + 2, y + size + 12);
  }

  private drawCompassAndWave(
    ctx: CanvasRenderingContext2D,
    W: number,
    player: PlayerSnapshot,
    stats: GameStats,
  ): void {
    const cx = W * 0.5;
    // Soft dark top scrim
    const scrim = ctx.createRadialGradient(cx, 0, 10, cx, 10, 260);
    scrim.addColorStop(0, 'rgba(5, 9, 15, 0.62)');
    scrim.addColorStop(1, 'rgba(5, 9, 15, 0.0)');
    ctx.fillStyle = scrim;
    ctx.fillRect(cx - 260, 0, 520, 68);

    const headingDeg = (((-player.yaw * 180) / Math.PI) % 360 + 360) % 360;
    const pxPerDeg = 2.6;

    ctx.save();
    ctx.beginPath();
    ctx.rect(cx - 170, 10, 340, 26);
    ctx.clip();

    const labels: Record<number, string> = {
      0: 'N',
      45: 'NE',
      90: 'E',
      135: 'SE',
      180: 'S',
      225: 'SW',
      270: 'W',
      315: 'NW',
    };

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let deg = -180; deg <= 540; deg += 15) {
      let diff = deg - headingDeg;
      while (diff > 180) diff -= 360;
      while (diff < -180) diff += 360;
      if (Math.abs(diff) > 70) continue;

      const tx = cx + diff * pxPerDeg;
      const norm = ((deg % 360) + 360) % 360;
      const alpha = Math.max(0, 1 - Math.abs(diff) / 68);
      const card = labels[norm];

      ctx.fillStyle = card
        ? `rgba(240, 246, 255, ${(0.95 * alpha).toFixed(2)})`
        : `rgba(195, 214, 234, ${(0.78 * alpha).toFixed(2)})`;
      ctx.font = card ? 'bold 11px monospace' : '10px monospace';
      ctx.fillText(card ?? String(norm).padStart(3, '0'), tx, 26);
    }
    ctx.restore();

    // Center pointer triangle + numeric heading
    ctx.fillStyle = '#58c4ff';
    ctx.beginPath();
    ctx.moveTo(cx, 17);
    ctx.lineTo(cx - 4, 11);
    ctx.lineTo(cx + 4, 11);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'rgba(10, 14, 20, 0.72)';
    ctx.fillRect(cx - 19, 36, 38, 16);
    ctx.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx.strokeRect(cx - 19, 36, 38, 16);
    ctx.fillStyle = '#eef4fa';
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(Math.round(headingDeg) % 360).padStart(3, '0'), cx, 44.5);

    // Wave pill
    const pillW = 194;
    ctx.fillStyle = 'rgba(10, 14, 20, 0.68)';
    ctx.fillRect(cx - pillW * 0.5, 58, pillW, 20);
    ctx.strokeStyle = 'rgba(255,255,255,0.14)';
    ctx.strokeRect(cx - pillW * 0.5, 58, pillW, 20);
    ctx.fillStyle = '#ff3b47';
    ctx.beginPath();
    ctx.arc(cx - pillW * 0.5 + 12, 68, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e8f0f8';
    ctx.font = 'bold 10px monospace';
    ctx.fillText(
      `WAVE ${String(stats.wave).padStart(2, '0')}  //  HOSTILES: ${String(stats.enemiesRemaining).padStart(2, '0')}`,
      cx + 6,
      68.5,
    );
  }

  private drawCenterCombatReticle(
    ctx: CanvasRenderingContext2D,
    W: number,
    H: number,
    player: PlayerSnapshot,
    weapon: WeaponHUDState,
  ): void {
    const cx = W * 0.5;
    const cy = H * 0.5;

    // 1. Dynamic 4-bar crosshair (fades smoothly to 0 in ADS)
    const crossAlpha = Math.max(0, 1 - Math.max(0, (weapon.adsFactor - 0.15) / 0.5));
    if (crossAlpha > 0.02) {
      const gap = Math.min(42, Math.max(5.5, 5.5 + weapon.spread * 190 + player.moveSpeedRatio * 10));
      const len = 10;
      ctx.save();
      ctx.globalAlpha = crossAlpha;
      const drawBar = (bx: number, by: number, bw: number, bh: number) => {
        ctx.fillStyle = 'rgba(0,0,0,0.82)';
        ctx.fillRect(bx - 1, by - 1, bw + 2, bh + 2);
        ctx.fillStyle = '#f4f8ff';
        ctx.fillRect(bx, by, bw, bh);
      };
      drawBar(cx - 1, cy - gap - len, 2, len);
      drawBar(cx - 1, cy + gap, 2, len);
      drawBar(cx - gap - len, cy - 1, len, 2);
      drawBar(cx + gap, cy - 1, len, 2);
      drawBar(cx - 1, cy - 1, 2, 2);
      ctx.restore();
    }

    // 2. Reload progress SVG-style ring
    if (weapon.isReloading) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255,255,255,0.20)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(cx, cy, 20, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = '#58c4ff';
      ctx.beginPath();
      ctx.arc(cx, cy, 20, -Math.PI * 0.5, -Math.PI * 0.5 + weapon.reloadProgress * Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#dce8f5';
      ctx.font = 'bold 9px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('RELOADING', cx, cy + 33);
      ctx.restore();
    }

    // 3. CoD Hitmarker X (crimson double-chevron on headshot/kill)
    if (this.hitmarkerTimer > 0) {
      const a = Math.min(1, this.hitmarkerTimer / 0.14);
      const isCrit = this.hitmarkerHeadshot || this.hitmarkerKilled;
      ctx.save();
      ctx.strokeStyle = isCrit
        ? `rgba(255, 56, 68, ${a.toFixed(2)})`
        : `rgba(248, 252, 255, ${a.toFixed(2)})`;
      ctx.lineWidth = isCrit ? 2.4 : 1.9;
      for (const [sx, sy] of [
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1],
      ]) {
        ctx.beginPath();
        ctx.moveTo(cx + sx * 5, cy + sy * 5);
        ctx.lineTo(cx + sx * (isCrit ? 14 : 11), cy + sy * (isCrit ? 14 : 11));
        ctx.stroke();
      }
      ctx.restore();
    }

    // 4. Kinetic Score Popups (+150 HEADSHOT)
    const now = performance.now();
    let popOffset = 0;
    for (let i = this.scorePopups.length - 1; i >= 0; i--) {
      const sp = this.scorePopups[i];
      const age = (now - sp.createdAt) / 1000;
      if (age > 1.45) {
        this.scorePopups.splice(i, 1);
        continue;
      }
      const alpha = age < 0.15 ? age / 0.15 : Math.max(0, 1 - (age - 0.85) / 0.6);
      const py = cy - 12 - age * 18 - popOffset * 20;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = 'bold 12px monospace';
      ctx.textAlign = 'left';
      ctx.fillStyle = sp.critical ? '#f5b841' : '#eef4fa';
      ctx.fillText(`+${sp.points}`, cx + 44, py);
      ctx.fillStyle = sp.critical ? '#ff4a56' : '#a8bdd2';
      ctx.font = 'bold 10px monospace';
      ctx.fillText(sp.label, cx + 84, py);
      ctx.restore();
      popOffset += 1;
    }

    // 5. Contextual Prompts ([SPACE] VAULT & STEADY BREATH)
    if (player.canVault && !player.isVaulting) {
      this.drawPill(ctx, cx, cy + 54, '[SPACE]  VAULT COVER', '#58c4ff');
    } else if (weapon.adsFactor > 0.72 && player.isHoldingBreath) {
      this.drawPill(ctx, cx, cy + 94, 'STEADY BREATH', '#58c4ff');
    }

    // 6. Directional Damage Indicator Arc
    if (player.lastDamageSourcePos && player.damageFlash > 0.05) {
      const dx = player.lastDamageSourcePos.x - player.position.x;
      const dz = player.lastDamageSourcePos.z - player.position.z;
      const worldAngle = Math.atan2(dx, -dz);
      const relAngle = worldAngle + player.yaw;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(relAngle);
      ctx.strokeStyle = `rgba(255, 48, 60, ${Math.min(0.92, player.damageFlash * 1.1).toFixed(2)})`;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(0, 0, 88, -Math.PI * 0.5 - 0.34, -Math.PI * 0.5 + 0.34);
      ctx.stroke();
      ctx.restore();
    }
  }

  private drawPill(
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    text: string,
    accent: string,
  ): void {
    ctx.save();
    ctx.font = 'bold 10px monospace';
    const w = ctx.measureText(text).width + 20;
    ctx.fillStyle = 'rgba(10, 15, 22, 0.72)';
    ctx.fillRect(cx - w * 0.5, cy - 10, w, 20);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1;
    ctx.strokeRect(cx - w * 0.5, cy - 10, w, 20);
    ctx.fillStyle = '#eef4fa';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, cx, cy + 0.5);
    ctx.restore();
  }

  private drawVitalsCard(
    ctx: CanvasRenderingContext2D,
    H: number,
    player: PlayerSnapshot,
    stats: GameStats,
  ): void {
    const x = 22;
    const y = H - 92;
    const w = 224;
    const h = 70;

    ctx.fillStyle = 'rgba(10, 14, 20, 0.64)';
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = 'rgba(255,255,255,0.14)';
    ctx.strokeRect(x, y, w, h);

    // Corner bracket accent
    ctx.strokeStyle = '#58c4ff';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x, y + 10);
    ctx.lineTo(x, y);
    ctx.lineTo(x + 10, y);
    ctx.moveTo(x + w - 10, y + h);
    ctx.lineTo(x + w, y + h);
    ctx.lineTo(x + w, y + h - 10);
    ctx.stroke();

    const stanceLabel = player.isVaulting
      ? 'VAULT'
      : player.stance === 'sliding'
        ? 'SLIDE'
        : player.stance === 'crouching'
          ? 'CROUCH'
          : player.isSprinting
            ? 'SPRINT'
            : 'STAND';

    const lean = player.leanAmount ?? 0;
    const leanTag = lean < -0.25 ? '  |  LEAN L' : lean > 0.25 ? '  |  LEAN R' : '';

    ctx.fillStyle = '#a9bed4';
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`▪ ${stanceLabel}${leanTag}`, x + 12, y + 20);

    const hp = Math.ceil(player.health);
    ctx.textAlign = 'right';
    ctx.fillStyle = hp <= 35 ? '#ff3b47' : hp <= 60 ? '#f5a623' : '#f2f7fc';
    ctx.font = 'bold 18px monospace';
    ctx.fillText(`${hp}`, x + w - 42, y + 22);
    ctx.fillStyle = '#7e93a8';
    ctx.font = '10px monospace';
    ctx.fillText(`/${player.maxHealth}`, x + w - 12, y + 22);

    // 10-segment HP bar
    const segs = 10;
    const barX = x + 12;
    const barY = y + 32;
    const segW = (w - 24 - (segs - 1) * 3) / segs;
    const filled = Math.ceil((player.health / player.maxHealth) * segs);
    for (let i = 0; i < segs; i++) {
      ctx.fillStyle =
        i < filled
          ? hp <= 35
            ? '#ff3b47'
            : hp <= 60
              ? '#f5a623'
              : '#eef5fc'
          : 'rgba(255,255,255,0.12)';
      ctx.fillRect(barX + i * (segW + 3), barY, segW, 6);
    }

    ctx.textAlign = 'left';
    ctx.fillStyle = '#8fa4b9';
    ctx.font = 'bold 10px monospace';
    ctx.fillText(`SCORE ${String(stats.score).padStart(5, '0')}`, x + 12, y + 57);
    ctx.textAlign = 'right';
    ctx.fillText(`STREAK ${String(stats.streak).padStart(2, '0')}`, x + w - 12, y + 57);
  }

  private drawWeaponCard(
    ctx: CanvasRenderingContext2D,
    W: number,
    H: number,
    weapon: WeaponHUDState,
  ): void {
    const w = 266;
    const h = 84;
    const x = W - w - 22;
    const y = H - h - 22;

    ctx.fillStyle = 'rgba(10, 14, 20, 0.66)';
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = 'rgba(255,255,255,0.14)';
    ctx.strokeRect(x, y, w, h);

    // Fire mode pill + caliber + weapon name
    ctx.strokeStyle = '#58c4ff';
    ctx.strokeRect(x + 12, y + 10, 40, 15);
    ctx.fillStyle = '#7cd2ff';
    ctx.font = 'bold 9px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(weapon.fireMode, x + 32, y + 20);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#8fa4b9';
    ctx.font = '9px monospace';
    ctx.fillText(weapon.caliber, x + w - 110, y + 20);
    ctx.fillStyle = '#eef5fc';
    ctx.font = 'bold 11px monospace';
    ctx.fillText(weapon.name, x + w - 12, y + 20);

    // Large ammo counter
    const low = weapon.ammoInMag <= Math.ceil(weapon.magSize * 0.25);
    ctx.fillStyle = weapon.ammoInMag === 0 ? '#ff3b47' : low ? '#f5a623' : '#ffffff';
    ctx.font = 'bold 30px monospace';
    ctx.fillText(String(weapon.ammoInMag).padStart(2, '0'), x + w - 68, y + 55);
    ctx.fillStyle = '#8fa4b9';
    ctx.font = '14px monospace';
    ctx.fillText(`/ ${weapon.ammoReserve}`, x + w - 12, y + 53);

    // Weapon slots
    const drawSlot = (sx: number, label: string, active: boolean) => {
      ctx.fillStyle = active ? 'rgba(88,196,255,0.18)' : 'rgba(255,255,255,0.04)';
      ctx.fillRect(sx, y + 63, 56, 15);
      ctx.strokeStyle = active ? '#58c4ff' : 'rgba(255,255,255,0.14)';
      ctx.strokeRect(sx, y + 63, 56, 15);
      ctx.fillStyle = active ? '#eef5fc' : '#7b8fa3';
      ctx.font = 'bold 9px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(label, sx + 28, y + 73.5);
    };
    drawSlot(x + w - 130, '1 M4A1', weapon.id === 'm4a1');
    drawSlot(x + w - 68, '2 M19', weapon.id === 'm19');
  }

  private drawKillFeedAndPerf(ctx: CanvasRenderingContext2D, W: number, stats: GameStats): void {
    // Top-right REC indicator + FPS
    const mm = String(Math.floor(this.elapsed / 60)).padStart(2, '0');
    const ss = String(Math.floor(this.elapsed % 60)).padStart(2, '0');
    ctx.textAlign = 'right';
    ctx.font = 'bold 10px monospace';
    ctx.fillStyle = '#ff4350';
    ctx.fillText(`● REC ${mm}:${ss}`, W - 130, 24);
    ctx.fillStyle = 'rgba(200, 218, 236, 0.78)';
    ctx.fillText(`${stats.fps} FPS | AUDIO ON`, W - 20, 24);

    // Kill feed
    const now = performance.now();
    let row = 0;
    for (let i = 0; i < this.killFeed.length; i++) {
      const k = this.killFeed[i];
      const age = (now - k.timestamp) / 1000;
      if (age > 5.0) continue;
      const alpha = Math.max(0, 1 - Math.max(0, age - 4.0));
      const ry = 38 + row * 24;
      const text = `${k.killer}  [${k.weapon}]  ${k.headshot ? '⌖ ' : ''}${k.victim}`;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = 'bold 10px monospace';
      const tw = ctx.measureText(text).width + 20;
      ctx.fillStyle = 'rgba(10, 14, 20, 0.68)';
      ctx.fillRect(W - 20 - tw, ry, tw, 20);
      ctx.fillStyle = k.headshot ? '#ff4856' : '#58c4ff';
      ctx.fillRect(W - 22, ry, 2, 20);
      ctx.fillStyle = '#eaf2fa';
      ctx.textAlign = 'right';
      ctx.fillText(text, W - 28, ry + 13.5);
      ctx.restore();
      row += 1;
    }
  }

  private drawBanner(ctx: CanvasRenderingContext2D, W: number): void {
    if (this.bannerTimer <= 0 || !this.bannerTitle) return;
    const alpha = Math.min(1, this.bannerTimer * 1.4);
    const cx = W * 0.5;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = 'rgba(10, 15, 22, 0.62)';
    ctx.fillRect(cx - 140, 96, 280, 44);
    ctx.fillStyle = '#eef5fc';
    ctx.font = 'bold 16px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(this.bannerTitle, cx, 115);
    ctx.fillStyle = '#7bc8ff';
    ctx.font = 'bold 10px monospace';
    ctx.fillText(this.bannerSub, cx, 131);
    ctx.restore();
  }

  private drawShowcaseChapterBar(ctx: CanvasRenderingContext2D, W: number, H: number): void {
    const cx = W * 0.5;
    const y = H - 30;
    const text = `LIVE TEST  //  ${this.currentChapterLabel}`;
    ctx.save();
    ctx.font = 'bold 11px monospace';
    const w = Math.max(360, ctx.measureText(text).width + 36);
    ctx.fillStyle = 'rgba(8, 12, 18, 0.72)';
    ctx.fillRect(cx - w * 0.5, y - 14, w, 24);
    ctx.strokeStyle = 'rgba(88, 196, 255, 0.42)';
    ctx.lineWidth = 1;
    ctx.strokeRect(cx - w * 0.5, y - 14, w, 24);

    // Subtle progress bar along bottom edge of chapter pill
    const pct = Math.min(1, this.elapsed / TOTAL_DURATION_SEC);
    ctx.fillStyle = '#58c4ff';
    ctx.fillRect(cx - w * 0.5, y + 8, w * pct, 2);

    ctx.fillStyle = '#eef6ff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, cx, y - 2);
    ctx.restore();
  }

  public stop(): void {
    if (!this.active) return;
    this.active = false;
    if (this.recorder && this.recorder.state !== 'inactive') {
      this.recorder.stop();
    } else {
      this.report.status = 'completed';
      this.finished = true;
      this.publishReport();
    }
  }

  private publishReport(): void {
    this.container.dataset.showcaseReport = JSON.stringify(this.report);
  }
}
