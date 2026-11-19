import * as THREE from 'three';
import {
  GameStats,
  HitResult,
  PostFXState,
  ShotEvent,
  SurfaceType,
} from './types';
import { buildKillhouseMap } from './world/KillhouseMap';
import { TacticalPostProcessor } from './post/PostProcessing';
import { PlayerController } from './player/PlayerController';
import { WeaponSystem } from './weapons/WeaponSystem';
import { BallisticsVFX } from './weapons/BallisticsVFX';
import { EnemyManager } from './ai/EnemyManager';
import { SpatialAudioEngine } from './audio/SpatialAudio';
import { TacticalHUD } from './ui/TacticalHUD';
import { ShowcaseRecorder } from './demo/ShowcaseRecorder';

export type QAShotName =
  | 'live'
  | 'title'
  | 'hipfire'
  | 'ads'
  | 'combat'
  | 'm19'
  | 'm19_ads'
  | 'enemy_closeup'
  | 'vista'
  | 'alley';

declare global {
  interface Window {
    __SET_QA_SHOT__?: (shot: QAShotName) => void;
    __QA_METRICS__?: {
      fps: number;
      drawCalls: number;
      triangles: number;
      enemiesAlive: number;
      shot: QAShotName;
      ready: boolean;
    };
  }
}

const BASE_FOV = 74;

class BlackoutKillhouseGame {
  private readonly container: HTMLElement;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly map: ReturnType<typeof buildKillhouseMap>;
  private readonly post: TacticalPostProcessor;
  private readonly player: PlayerController;
  private readonly weapons: WeaponSystem;
  private readonly vfx: BallisticsVFX;
  private readonly enemies: EnemyManager;
  private readonly audio: SpatialAudioEngine;
  private readonly hud: TacticalHUD;
  private showcase: ShowcaseRecorder | null = null;
  private showcaseStartBtn: HTMLButtonElement | null = null;

  private readonly raycaster = new THREE.Raycaster();
  private readonly tmpVecA = new THREE.Vector3();
  private readonly tmpVecB = new THREE.Vector3();
  private readonly tmpVecC = new THREE.Vector3();
  private readonly tmpNormalMatrix = new THREE.Matrix3();

  private readonly postState: PostFXState = {
    damageVignette: 0,
    chromaticPulse: 0,
    adsFocus: 0,
    muzzleExposure: 0,
  };

  private readonly stats: GameStats = {
    wave: 1,
    enemiesRemaining: 0,
    enemiesTotalInWave: 0,
    kills: 0,
    headshots: 0,
    score: 0,
    streak: 0,
    fps: 60,
  };

  private started = false;
  private isDead = false;
  private waveCooldown = -1;
  private killFeedCounter = 1;
  private currentFov = BASE_FOV;

  private qaShot: QAShotName = 'live';
  private qaMuzzleRefreshTimer = 0;

  private rafId = 0;
  private lastTime = performance.now();
  private elapsed = 0;
  private fpsSamples = 0;
  private fpsAccum = 0;

  constructor(container: HTMLElement) {
    this.container = container;

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true,
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(
      BASE_FOV,
      window.innerWidth / window.innerHeight,
      0.03,
      650,
    );
    // Camera must be inside scene so camera-attached weapon viewmodel & local fill lights render
    this.scene.add(this.camera);

    this.map = buildKillhouseMap(this.scene, this.renderer);
    this.post = new TacticalPostProcessor(this.renderer, this.scene, this.camera);
    this.audio = new SpatialAudioEngine();
    this.player = new PlayerController(this.camera, this.renderer.domElement);
    this.weapons = new WeaponSystem(this.camera);
    this.vfx = new BallisticsVFX(this.scene);
    this.enemies = new EnemyManager(this.scene, this.map);
    this.hud = new TacticalHUD(container);

    this.player.spawn(this.map.playerSpawn.position, this.map.playerSpawn.yaw);
    this.enemies.startWave(1);
    this.hud.setOverlayState('start');

    this.bindEvents();
    this.setupQAHooks();

    const params = new URLSearchParams(window.location.search);
    const initialQa = params.get('qa') as QAShotName | null;
    if (params.get('showcase') === '1') {
      this.setupShowcaseTrigger();
    } else if (initialQa && initialQa !== 'live') {
      this.applyQAShot(initialQa);
    }

    this.lastTime = performance.now();
    this.loop(this.lastTime);
  }

  private bindEvents(): void {
    window.addEventListener('resize', this.onResize);
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('mousedown', this.onMouseDown);
    window.addEventListener('mouseup', this.onMouseUp);
    window.addEventListener('wheel', this.onWheel, { passive: true });
    window.addEventListener('contextmenu', this.onContextMenu);

    this.player.onLockChange((locked) => {
      if (this.qaShot !== 'live') return;
      if (locked) {
        if (!this.started) {
          this.started = true;
          this.audio.init();
          this.audio.resume();
          this.audio.playWaveStart();
          this.hud.showBanner('WAVE 01', 'ELIMINATE ALL HOSTILES', 3.0);
        }
        if (!this.isDead) {
          this.hud.setOverlayState('playing');
        }
      } else {
        this.weapons.setTriggerDown(false);
        this.weapons.setADS(false);
        if (this.started && !this.isDead) {
          this.hud.setOverlayState('paused');
        }
      }
    });

    this.hud.onAction((action) => {
      this.audio.init();
      this.audio.resume();
      if (action === 'deploy') {
        if (this.qaShot !== 'live') {
          this.applyQAShot('live');
        }
        this.started = true;
        this.isDead = false;
        this.hud.setOverlayState('playing');
        this.audio.playWaveStart();
        this.hud.showBanner('WAVE 01', 'ELIMINATE ALL HOSTILES', 3.0);
        this.player.lock();
      } else if (action === 'resume') {
        this.hud.setOverlayState('playing');
        this.player.lock();
      } else if (action === 'restart') {
        this.restartMatch();
        this.player.lock();
      } else if (action === 'mute') {
        const nextMuted = !this.audio.isMuted();
        this.audio.setMuted(nextMuted);
        this.hud.setMuted(nextMuted);
      }
    });
  }

  private setupShowcaseTrigger(): void {
    this.hud.setOverlayState('start');
    const btn = document.createElement('button');
    btn.id = 'start-showcase-btn';
    btn.textContent = 'START LIVE SELF-TEST & RECORD VIDEO';
    Object.assign(btn.style, {
      position: 'fixed',
      bottom: '28px',
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: '99999',
      padding: '14px 28px',
      background: 'rgba(18, 124, 198, 0.94)',
      color: '#ffffff',
      border: '1px solid #7cd2ff',
      fontFamily: 'monospace',
      fontSize: '13px',
      fontWeight: '700',
      letterSpacing: '0.14em',
      cursor: 'pointer',
    });
    btn.addEventListener('click', () => {
      btn.remove();
      this.showcaseStartBtn = null;
      this.startLiveShowcaseRecording();
    });
    document.body.appendChild(btn);
    this.showcaseStartBtn = btn;
  }

  private startLiveShowcaseRecording(): void {
    this.audio.init();
    this.audio.resume();
    this.restartMatch();
    this.player.setSimulatedLock(true);
    this.hud.setQAVisibility(true);
    this.hud.setOverlayState('playing');
    this.showcase = new ShowcaseRecorder(this.container, this.renderer.domElement);
    this.showcase.recordBanner('WAVE 01', 'ELIMINATE ALL HOSTILES', 2.8);
    this.showcase.start(this.audio);
  }

  private restartMatch(): void {
    this.qaShot = 'live';
    this.player.clearOverridePose();
    this.setViewmodelVisible(true);
    this.hud.setQAVisibility(false);

    this.isDead = false;
    this.started = true;
    this.waveCooldown = -1;
    this.stats.wave = 1;
    this.stats.kills = 0;
    this.stats.headshots = 0;
    this.stats.score = 0;
    this.stats.streak = 0;

    this.player.spawn(this.map.playerSpawn.position, this.map.playerSpawn.yaw);
    this.weapons.resetAmmo();
    this.weapons.switchWeapon('m4a1');
    this.enemies.reset();
    this.enemies.startWave(1);
    this.hud.setOverlayState('playing');
    this.audio.playWaveStart();
    this.hud.showBanner('WAVE 01', 'ELIMINATE ALL HOSTILES', 3.0);
  }

  private setViewmodelVisible(visible: boolean): void {
    const vm = this.camera.getObjectByName('WeaponViewmodelRoot');
    if (vm) vm.visible = visible;
  }

  private setupQAHooks(): void {
    window.__QA_METRICS__ = {
      fps: 60,
      drawCalls: 0,
      triangles: 0,
      enemiesAlive: 0,
      shot: this.qaShot,
      ready: true,
    };

    window.__SET_QA_SHOT__ = (shot: QAShotName) => {
      this.applyQAShot(shot);
    };
  }

  private applyQAShot(shot: QAShotName): void {
    this.qaShot = shot;
    this.qaMuzzleRefreshTimer = 0;

    if (shot === 'live') {
      this.player.clearOverridePose();
      this.setViewmodelVisible(true);
      this.hud.setCrosshairVisible(true);
      this.hud.setQAVisibility(false);
      this.hud.setOverlayState(this.started ? 'playing' : 'start');
      return;
    }

    if (shot === 'title') {
      this.setViewmodelVisible(true);
      this.hud.setCrosshairVisible(true);
      this.hud.setQAVisibility(false);
      this.hud.setOverlayState('start');
      this.player.setOverridePose(
        new THREE.Vector3(0, 1.65, 16.5),
        new THREE.Vector3(0, 1.75, -6),
      );
      this.weapons.setQAMode({ ads: 0, weapon: 'm4a1', firingPose: false });
      this.spawnStandardQAEnemies(false);
      this.currentFov = BASE_FOV;
      this.camera.fov = BASE_FOV;
      this.camera.updateProjectionMatrix();
      return;
    }

    // All gameplay QA shots suppress start/pause overlay
    this.hud.setOverlayState('playing');
    this.hud.setCrosshairVisible(true);

    if (shot === 'hipfire') {
      this.hud.setQAVisibility(true);
      this.setViewmodelVisible(true);
      this.player.setOverridePose(
        new THREE.Vector3(-2.6, 1.62, 13.8),
        new THREE.Vector3(0.4, 1.5, -4.5),
      );
      this.weapons.setQAMode({ ads: 0, weapon: 'm4a1', firingPose: false });
      this.spawnStandardQAEnemies(false);
      this.currentFov = BASE_FOV;
      this.camera.fov = BASE_FOV;
      this.camera.updateProjectionMatrix();
    } else if (shot === 'ads') {
      this.hud.setQAVisibility(true);
      this.setViewmodelVisible(true);
      const camPos = new THREE.Vector3(-1.5, 1.62, 8.8);
      const targetEnemyChest = new THREE.Vector3(0.4, 1.48, 1.6);
      this.player.setOverridePose(camPos, targetEnemyChest);
      this.weapons.setQAMode({ ads: 1.0, weapon: 'm4a1', firingPose: false });
      this.enemies.spawnQAShowcase([
        {
          pos: new THREE.Vector3(0.4, 0, 1.6),
          lookAt: camPos,
          crouching: false,
          firing: false,
        },
        {
          pos: new THREE.Vector3(-4.2, 0, -2.2),
          lookAt: camPos,
          crouching: true,
          firing: false,
        },
        {
          pos: new THREE.Vector3(5.6, 0, -4.0),
          lookAt: camPos,
          crouching: false,
          firing: false,
        },
      ]);
      const adsFov = this.weapons.getTargetFOV(BASE_FOV);
      this.currentFov = adsFov;
      this.camera.fov = adsFov;
      this.camera.updateProjectionMatrix();
    } else if (shot === 'combat') {
      this.hud.setQAVisibility(true);
      this.setViewmodelVisible(true);
      const camPos = new THREE.Vector3(-0.7, 1.62, 10.4);
      const targetPoint = new THREE.Vector3(1.1, 1.46, 1.4);
      this.player.setOverridePose(camPos, targetPoint);
      this.weapons.setQAMode({ ads: 0.0, weapon: 'm4a1', firingPose: true });
      this.enemies.spawnQAShowcase([
        {
          pos: new THREE.Vector3(1.1, 0, 1.4),
          lookAt: camPos,
          crouching: false,
          firing: true,
        },
        {
          pos: new THREE.Vector3(-2.1, 0, -0.4),
          lookAt: camPos,
          crouching: true,
          firing: true,
        },
        {
          pos: new THREE.Vector3(5.8, 0, -3.6),
          lookAt: camPos,
          crouching: false,
          firing: false,
        },
      ]);
      this.currentFov = BASE_FOV;
      this.camera.fov = BASE_FOV;
      this.camera.updateProjectionMatrix();
      this.camera.updateMatrixWorld(true);

      // Fire crisp single-slot visual muzzle preview + held critical hitmarker + combat telemetry
      const muzzlePos = this.weapons.getMuzzleWorldPosition(this.tmpVecA);
      const dir = this.tmpVecB.subVectors(targetPoint, muzzlePos).normalize();
      this.vfx.spawnMuzzlePreview(muzzlePos, dir);
      this.stats.kills = 2;
      this.stats.headshots = 1;
      this.stats.score = 250;
      this.stats.streak = 2;
      this.hud.showHitmarker(true, true, 10.0);
      this.hud.pushScorePopup(150, 'HEADSHOT', true, 10.0);
      const nowMs = performance.now();
      this.hud.pushRadarPing({ x: 1.1, z: 1.4, timestamp: nowMs });
      this.hud.pushRadarPing({ x: -2.1, z: -0.4, timestamp: nowMs });
      this.hud.pushKillFeed({
        id: this.killFeedCounter++,
        killer: 'YOU',
        victim: 'SHADOW-02',
        weapon: 'M4A1 SOPMOD',
        headshot: true,
        timestamp: nowMs,
      });
      this.postState.muzzleExposure = 0.18;
      this.postState.chromaticPulse = 0.16;
    } else if (shot === 'm19') {
      this.hud.setQAVisibility(true);
      this.setViewmodelVisible(true);
      const anchor = this.map.qaAnchors.alley;
      this.player.setOverridePose(anchor.position, anchor.lookAt);
      this.weapons.setQAMode({ ads: 0.0, weapon: 'm19', firingPose: false });
      this.enemies.spawnQAShowcase([
        {
          pos: new THREE.Vector3(-7.4, 0, -1.2),
          lookAt: anchor.position,
          crouching: false,
          firing: false,
        },
      ]);
      this.currentFov = BASE_FOV;
      this.camera.fov = BASE_FOV;
      this.camera.updateProjectionMatrix();
    } else if (shot === 'm19_ads') {
      this.hud.setQAVisibility(true);
      this.setViewmodelVisible(true);
      const camPos = new THREE.Vector3(-1.5, 1.62, 8.8);
      const targetEnemyChest = new THREE.Vector3(0.4, 1.48, 1.6);
      this.player.setOverridePose(camPos, targetEnemyChest);
      this.weapons.setQAMode({ ads: 1.0, weapon: 'm19', firingPose: false });
      this.enemies.spawnQAShowcase([
        {
          pos: new THREE.Vector3(0.4, 0, 1.6),
          lookAt: camPos,
          crouching: false,
          firing: false,
        },
        {
          pos: new THREE.Vector3(5.6, 0, -4.0),
          lookAt: camPos,
          crouching: false,
          firing: false,
        },
      ]);
      const adsFov = this.weapons.getTargetFOV(BASE_FOV);
      this.currentFov = adsFov;
      this.camera.fov = adsFov;
      this.camera.updateProjectionMatrix();
    } else if (shot === 'enemy_closeup') {
      this.hud.setQAVisibility(false);
      this.hud.setOverlayState('playing');
      this.hud.setCrosshairVisible(false);
      this.setViewmodelVisible(false);
      const camPos = new THREE.Vector3(-1.4, 1.48, 5.2);
      const focus = new THREE.Vector3(0.45, 1.12, 1.15);
      this.player.setOverridePose(camPos, focus);
      this.enemies.spawnQAShowcase([
        {
          pos: new THREE.Vector3(-0.35, 0, 1.15),
          lookAt: new THREE.Vector3(2.1, 1.38, 4.6),
          crouching: false,
          firing: false,
        },
        {
          pos: new THREE.Vector3(1.55, 0, 1.45),
          lookAt: new THREE.Vector3(-2.4, 1.12, 4.8),
          crouching: true,
          firing: false,
        },
      ]);
      this.currentFov = 58;
      this.camera.fov = 58;
      this.camera.updateProjectionMatrix();
    } else if (shot === 'vista') {
      this.hud.setQAVisibility(false);
      this.hud.setOverlayState('playing');
      this.hud.setCrosshairVisible(false);
      this.setViewmodelVisible(false);
      const overview = this.map.qaAnchors.overview;
      this.player.setOverridePose(overview.position, overview.lookAt);
      this.spawnStandardQAEnemies(false);
      this.currentFov = 64;
      this.camera.fov = 64;
      this.camera.updateProjectionMatrix();
    } else if (shot === 'alley') {
      this.hud.setQAVisibility(false);
      this.hud.setOverlayState('playing');
      this.hud.setCrosshairVisible(false);
      this.setViewmodelVisible(false);
      const alley = this.map.qaAnchors.alley;
      this.player.setOverridePose(alley.position, alley.lookAt);
      this.spawnStandardQAEnemies(false);
      this.currentFov = 68;
      this.camera.fov = 68;
      this.camera.updateProjectionMatrix();
    }
  }

  private spawnStandardQAEnemies(firing: boolean): void {
    const lookTarget = new THREE.Vector3(0, 1.6, 14);
    this.enemies.spawnQAShowcase([
      {
        pos: new THREE.Vector3(1.4, 0, 2.2),
        lookAt: lookTarget,
        crouching: false,
        firing,
      },
      {
        pos: new THREE.Vector3(-4.2, 0, -1.8),
        lookAt: lookTarget,
        crouching: true,
        firing: false,
      },
      {
        pos: new THREE.Vector3(6.4, 0, -4.4),
        lookAt: lookTarget,
        crouching: false,
        firing: false,
      },
      {
        pos: new THREE.Vector3(-8.4, 0, -6.5),
        lookAt: lookTarget,
        crouching: false,
        firing: false,
      },
    ]);
  }

  private onResize = (): void => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    this.post.resize(w, h);
  };

  private onContextMenu = (e: MouseEvent): void => {
    e.preventDefault();
  };

  private onMouseDown = (e: MouseEvent): void => {
    if (!this.player.isLocked() || this.qaShot !== 'live') return;
    this.audio.resume();
    if (e.button === 0) {
      this.weapons.setTriggerDown(true);
    } else if (e.button === 2) {
      this.weapons.setADS(true);
    }
  };

  private onMouseUp = (e: MouseEvent): void => {
    if (e.button === 0) {
      this.weapons.setTriggerDown(false);
    } else if (e.button === 2) {
      this.weapons.setADS(false);
    }
  };

  private onWheel = (e: WheelEvent): void => {
    if (!this.player.isLocked() || this.qaShot !== 'live') return;
    const current = this.weapons.getHUDState().id;
    const next = current === 'm4a1' ? 'm19' : 'm4a1';
    if (Math.abs(e.deltaY) > 4) {
      this.weapons.switchWeapon(next);
    }
  };

  private onKeyDown = (e: KeyboardEvent): void => {
    if (e.repeat) return;
    if (e.code === 'KeyM') {
      const nextMuted = !this.audio.isMuted();
      this.audio.setMuted(nextMuted);
      this.hud.setMuted(nextMuted);
      return;
    }
    if (!this.player.isLocked() || this.qaShot !== 'live') return;

    switch (e.code) {
      case 'KeyR':
        this.weapons.triggerReload();
        break;
      case 'Digit1':
        this.weapons.switchWeapon('m4a1');
        break;
      case 'Digit2':
        this.weapons.switchWeapon('m19');
        break;
      case 'KeyB':
        this.weapons.toggleFireMode();
        break;
    }
  };

  private resolvePlayerShot(shot: ShotEvent): void {
    const kick = this.weapons.consumeRecoilKick();
    this.player.applyRecoil(kick.pitch, kick.yaw);
    this.player.addTrauma(shot.weaponId === 'm4a1' ? 0.14 : 0.09);

    this.postState.muzzleExposure = Math.min(1, this.postState.muzzleExposure + 0.55);
    this.postState.chromaticPulse = Math.min(1, this.postState.chromaticPulse + 0.22);

    this.raycaster.set(shot.origin, shot.direction);
    this.raycaster.near = 0.05;
    this.raycaster.far = shot.range;

    const worldHits = this.raycaster.intersectObjects(this.map.shootableMeshes, false);
    const enemyHitboxes = this.enemies.getHitboxMeshes();
    const enemyHits =
      enemyHitboxes.length > 0
        ? this.raycaster.intersectObjects(enemyHitboxes, false)
        : [];

    const closestWorld = worldHits.length > 0 ? worldHits[0] : null;
    const closestEnemy = enemyHits.length > 0 ? enemyHits[0] : null;

    let hitResult: HitResult | null = null;

    if (closestEnemy && (!closestWorld || closestEnemy.distance <= closestWorld.distance)) {
      const ud = closestEnemy.object.userData as {
        enemyId?: string;
        hitZone?: 'head' | 'torso' | 'limb';
      };
      const enemyId = ud.enemyId;
      const hitZone = ud.hitZone ?? 'torso';

      const worldNormal = this.tmpVecC
        .copy(shot.direction)
        .multiplyScalar(-1)
        .normalize();

      if (enemyId) {
        const res = this.enemies.applyHit(enemyId, hitZone, shot.damage, shot.direction);
        const isHead = hitZone === 'head';
        this.audio.playHitmarker(isHead, res.killed);
        this.audio.playImpact('flesh', closestEnemy.point);
        this.hud.showHitmarker(isHead, res.killed);
        this.showcase?.recordHit(isHead, res.killed);

        if (res.killed) {
          this.stats.kills += 1;
          this.stats.streak += 1;
          if (isHead) this.stats.headshots += 1;
          const pts = isHead ? 150 : 100;
          this.stats.score += pts;
          this.hud.pushScorePopup(pts, isHead ? 'HEADSHOT' : 'ELIMINATION', isHead);
          this.showcase?.recordScorePopup(pts, isHead ? 'HEADSHOT' : 'ELIMINATION', isHead);
          const feedEntry = {
            id: this.killFeedCounter++,
            killer: 'YOU',
            victim: res.enemyName,
            weapon: this.weapons.getHUDState().name,
            headshot: isHead,
            timestamp: performance.now(),
          };
          this.hud.pushKillFeed(feedEntry);
          this.showcase?.recordKillFeed(feedEntry);
        }

        hitResult = {
          hit: true,
          point: closestEnemy.point.clone(),
          normal: worldNormal.clone(),
          distance: closestEnemy.distance,
          surface: 'flesh',
          enemyId,
          hitZone,
          damageDealt: res.damageDealt,
          killed: res.killed,
          enemyName: res.enemyName,
        };
      }
    } else if (closestWorld) {
      const mesh = closestWorld.object as THREE.Mesh;
      const surface = (mesh.userData.surface as SurfaceType) || 'concrete';
      const worldNormal = this.tmpVecC.set(0, 1, 0);
      if (closestWorld.face) {
        this.tmpNormalMatrix.getNormalMatrix(mesh.matrixWorld);
        worldNormal
          .copy(closestWorld.face.normal)
          .applyMatrix3(this.tmpNormalMatrix)
          .normalize();
      }
      this.audio.playImpact(surface, closestWorld.point);

      hitResult = {
        hit: true,
        point: closestWorld.point.clone(),
        normal: worldNormal.clone(),
        distance: closestWorld.distance,
        surface,
      };
    }

    this.vfx.spawnPlayerShot(shot, hitResult, this.audio);
  }

  private loop = (now: number): void => {
    this.rafId = requestAnimationFrame(this.loop);

    const rawDt = (now - this.lastTime) / 1000;
    this.lastTime = now;
    const dt = Math.min(Math.max(rawDt, 0.001), 0.05);
    this.elapsed += dt;

    // FPS rolling average
    this.fpsSamples += 1;
    this.fpsAccum += rawDt;
    if (this.fpsAccum >= 0.4) {
      this.stats.fps = Math.round(this.fpsSamples / this.fpsAccum);
      this.fpsSamples = 0;
      this.fpsAccum = 0;
    }

    const weaponHudBefore = this.weapons.getHUDState();
    const isADS = weaponHudBefore.adsFactor > 0.35;

    // 0. If live showcase self-test is active, drive authentic inputs through PlayerController & WeaponSystem
    let showcaseLook = { lookDeltaX: 0, lookDeltaY: 0 };
    if (this.showcase && this.showcase.isActive()) {
      showcaseLook = this.showcase.stepDirector(
        dt,
        this.player,
        this.weapons,
        this.enemies,
        this.map.shootableMeshes,
        {
          setTriggerDown: (d) => this.weapons.setTriggerDown(d),
          setADS: (a) => this.weapons.setADS(a),
          triggerReload: () => this.weapons.triggerReload(),
          switchWeapon: (id) => this.weapons.switchWeapon(id),
          toggleFireMode: () => this.weapons.toggleFireMode(),
        },
      );
    }

    // 1. Update player controller (respects QA pose override internally)
    const { lookDeltaX, lookDeltaY } = this.player.update(
      dt,
      this.map.colliders,
      this.audio,
      isADS,
    );
    const snap = this.player.getSnapshot();

    // 2. Smooth FOV transition (only in live play)
    if (this.qaShot === 'live') {
      const targetFov = this.weapons.getTargetFOV(BASE_FOV);
      const sprintBoost = snap.isSprinting && !isADS ? 4.5 : 0;
      const desiredFov = targetFov + sprintBoost;
      if (Math.abs(this.currentFov - desiredFov) > 0.02) {
        this.currentFov += (desiredFov - this.currentFov) * Math.min(1, dt * 14);
        this.camera.fov = this.currentFov;
        this.camera.updateProjectionMatrix();
      }
    }

    // 3. Update weapons & resolve shots
    if (this.qaShot === 'live') {
      this.weapons.addLookDelta(
        lookDeltaX + showcaseLook.lookDeltaX,
        lookDeltaY + showcaseLook.lookDeltaY,
      );
      const shot = this.weapons.update(dt, snap, this.audio);
      if (shot) {
        this.showcase?.recordShot(shot.weaponId);
        this.resolvePlayerShot(shot);
      }
    } else if (this.qaShot === 'combat') {
      // Refresh single deterministic muzzle preview slot & active radar pings without stacking
      this.qaMuzzleRefreshTimer -= dt;
      if (this.qaMuzzleRefreshTimer <= 0) {
        this.qaMuzzleRefreshTimer = 0.75;
        this.camera.updateMatrixWorld(true);
        const muzzlePos = this.weapons.getMuzzleWorldPosition(this.tmpVecA);
        const target = this.tmpVecB.set(1.1, 1.46, 1.4);
        const dir = target.sub(muzzlePos).normalize();
        this.vfx.spawnMuzzlePreview(muzzlePos, dir);
        const nowMs = performance.now();
        this.hud.pushRadarPing({ x: 1.1, z: 1.4, timestamp: nowMs });
        this.hud.pushRadarPing({ x: -2.1, z: -0.4, timestamp: nowMs });
      }
    }

    // 4. Update enemy AI & process incoming enemy fire
    const enemyEvents = this.enemies.update(
      dt,
      this.elapsed,
      snap,
      this.map.shootableMeshes,
    );

    if (this.qaShot === 'live' && this.started && snap.isAlive) {
      const nowMs = performance.now();
      for (const ev of enemyEvents) {
        this.audio.playGunshot('m4a1', ev.muzzlePos, false);
        const ping = { x: ev.muzzlePos.x, z: ev.muzzlePos.z, timestamp: nowMs };
        this.hud.pushRadarPing(ping);
        this.showcase?.recordRadarPing(ping);
        if (ev.hitPlayer) {
          this.player.applyDamage(ev.damage, ev.muzzlePos, this.audio);
          this.postState.chromaticPulse = Math.min(1, this.postState.chromaticPulse + 0.55);
          this.vfx.spawnEnemyShot(ev, ev.targetPos);
        } else {
          const dir = this.tmpVecA.subVectors(ev.targetPos, ev.muzzlePos).normalize();
          this.raycaster.set(ev.muzzlePos, dir);
          this.raycaster.near = 0.2;
          this.raycaster.far = 70;
          const hits = this.raycaster.intersectObjects(this.map.shootableMeshes, false);
          if (hits.length > 0) {
            const h = hits[0];
            const mesh = h.object as THREE.Mesh;
            const surface = (mesh.userData.surface as SurfaceType) || 'concrete';
            const n = this.tmpVecB.set(0, 1, 0);
            if (h.face) {
              this.tmpNormalMatrix.getNormalMatrix(mesh.matrixWorld);
              n.copy(h.face.normal).applyMatrix3(this.tmpNormalMatrix).normalize();
            }
            this.vfx.spawnEnemyShot(ev, h.point, n, surface);
            this.audio.playImpact(surface, h.point);
          } else {
            this.vfx.spawnEnemyShot(ev, ev.targetPos);
          }

          if (ev.targetPos.distanceTo(snap.eyePosition) < 3.4) {
            this.audio.playBulletWhiz(ev.targetPos);
          }
        }
      }

      // Check player death
      const postSnap = this.player.getSnapshot();
      if (!postSnap.isAlive && !this.isDead) {
        this.isDead = true;
        this.weapons.setTriggerDown(false);
        this.weapons.setADS(false);
        this.player.unlock();
        this.hud.setOverlayState('dead');
      }

      // Check wave progression
      const ws = this.enemies.getWaveState();
      if (ws.waveCleared && this.waveCooldown < 0 && !this.isDead) {
        this.waveCooldown = 3.2;
        this.stats.score += 350;
        this.hud.pushScorePopup(350, 'WAVE CLEARED', true);
        this.hud.showBanner(
          `WAVE ${String(ws.wave).padStart(2, '0')} CLEARED`,
          'RESUPPLYING — NEXT WAVE INBOUND',
          3.0,
        );
      }
      if (this.waveCooldown >= 0) {
        this.waveCooldown -= dt;
        if (this.waveCooldown <= 0) {
          this.waveCooldown = -1;
          this.stats.wave += 1;
          this.weapons.resetAmmo();
          this.enemies.startWave(this.stats.wave);
          this.audio.playWaveStart();
          this.hud.showBanner(
            `WAVE ${String(this.stats.wave).padStart(2, '0')}`,
            'HOSTILE REINFORCEMENTS DETECTED',
            2.8,
          );
        }
      }
    }

    // 5. Update map atmosphere & ballistics VFX
    this.map.update(dt, this.elapsed, snap.position);
    this.vfx.update(dt);

    // 6. Update HUD & Post-Processing state
    const weaponHud = this.weapons.getHUDState();
    if (this.qaShot === 'combat') {
      weaponHud.ammoInMag = 24;
    }
    const ws = this.enemies.getWaveState();
    this.stats.wave = ws.wave;
    this.stats.enemiesRemaining = ws.alive;
    this.stats.enemiesTotalInWave = ws.totalInWave;

    this.hud.update(snap, weaponHud, this.stats, dt);

    const lowHealthVignette = Math.max(0, (45 - snap.health) / 45) * 0.55;
    this.postState.damageVignette = Math.max(snap.damageFlash, lowHealthVignette);
    this.postState.adsFocus = weaponHud.adsFactor;
    if (this.qaShot !== 'combat') {
      this.postState.muzzleExposure = Math.max(0, this.postState.muzzleExposure - dt * 8.5);
      this.postState.chromaticPulse = Math.max(0, this.postState.chromaticPulse - dt * 3.8);
    }

    this.post.render(this.postState, this.elapsed);

    if (this.showcase && this.showcase.isActive()) {
      this.showcase.captureFrame(snap, weaponHud, this.stats);
    }

    if (window.__QA_METRICS__) {
      window.__QA_METRICS__.fps = this.stats.fps;
      window.__QA_METRICS__.drawCalls = this.renderer.info.render.calls;
      window.__QA_METRICS__.triangles = this.renderer.info.render.triangles;
      window.__QA_METRICS__.enemiesAlive = ws.alive;
      window.__QA_METRICS__.shot = this.qaShot;
      this.container.dataset.qaMetrics = JSON.stringify(window.__QA_METRICS__);
    }
  };

  public dispose(): void {
    cancelAnimationFrame(this.rafId);
    this.showcase?.stop();
    this.showcaseStartBtn?.remove();
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('mousedown', this.onMouseDown);
    window.removeEventListener('mouseup', this.onMouseUp);
    window.removeEventListener('wheel', this.onWheel);
    window.removeEventListener('contextmenu', this.onContextMenu);
    this.weapons.dispose();
    this.vfx.dispose();
    this.enemies.dispose();
    this.player.dispose();
    this.map.dispose();
    this.post.dispose();
    this.audio.dispose();
    this.hud.dispose();
    this.renderer.dispose();
  }
}

const appRoot = document.getElementById('app');
if (appRoot) {
  new BlackoutKillhouseGame(appRoot);
}
