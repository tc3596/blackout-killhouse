import * as THREE from 'three';

export type SurfaceType = 'concrete' | 'metal' | 'wood' | 'asphalt' | 'flesh';

export interface WorldCollider {
  box: THREE.Box3;
  surface: SurfaceType;
  blocksBullets?: boolean;
  blocksMovement?: boolean;
  tag?: string;
}

export interface CoverPoint {
  position: THREE.Vector3;
  /** Unit normal pointing FROM the cover wall TOWARD the protected side where an agent stands */
  coverNormal: THREE.Vector3;
  height: 'low' | 'high';
}

export interface QAAnchor {
  position: THREE.Vector3;
  lookAt: THREE.Vector3;
  fov?: number;
}

export interface MapData {
  group: THREE.Group;
  colliders: WorldCollider[];
  shootableMeshes: THREE.Object3D[];
  coverPoints: CoverPoint[];
  playerSpawn: { position: THREE.Vector3; yaw: number };
  enemySpawns: THREE.Vector3[];
  qaAnchors: Record<string, QAAnchor>;
  bounds: THREE.Box3;
  update(dt: number, elapsed: number, playerPos: THREE.Vector3): void;
  dispose(): void;
}

export type WeaponId = 'm4a1' | 'm19';
export type FireMode = 'AUTO' | 'SEMI';

export interface WeaponHUDState {
  id: WeaponId;
  name: string;
  caliber: string;
  fireMode: FireMode;
  ammoInMag: number;
  magSize: number;
  ammoReserve: number;
  isReloading: boolean;
  reloadProgress: number;
  adsFactor: number;
  spread: number;
  isSwitching: boolean;
}

export interface ShotEvent {
  weaponId: WeaponId;
  origin: THREE.Vector3;
  direction: THREE.Vector3;
  muzzleWorldPos: THREE.Vector3;
  ejectionWorldPos: THREE.Vector3;
  ejectionWorldDir: THREE.Vector3;
  damage: number;
  range: number;
}

export type PlayerStance = 'standing' | 'crouching' | 'sliding';

export interface PlayerSnapshot {
  position: THREE.Vector3;
  eyePosition: THREE.Vector3;
  velocity: THREE.Vector3;
  yaw: number;
  pitch: number;
  stance: PlayerStance;
  isGrounded: boolean;
  isSprinting: boolean;
  moveSpeedRatio: number;
  health: number;
  maxHealth: number;
  isAlive: boolean;
  damageFlash: number;
  lastDamageSourcePos: THREE.Vector3 | null;
  lastDamageTime: number;
  leanAmount?: number;
  isVaulting?: boolean;
  isHoldingBreath?: boolean;
  canVault?: boolean;
}

export interface RadarPing {
  x: number;
  z: number;
  timestamp: number;
}

export interface HitResult {
  hit: boolean;
  point: THREE.Vector3;
  normal: THREE.Vector3;
  distance: number;
  surface: SurfaceType;
  enemyId?: string;
  hitZone?: 'head' | 'torso' | 'limb';
  damageDealt?: number;
  killed?: boolean;
  enemyName?: string;
}

export interface EnemyFireEvent {
  enemyId: string;
  muzzlePos: THREE.Vector3;
  targetPos: THREE.Vector3;
  hitPlayer: boolean;
  damage: number;
}

export interface GameStats {
  wave: number;
  enemiesRemaining: number;
  enemiesTotalInWave: number;
  kills: number;
  headshots: number;
  score: number;
  streak: number;
  fps: number;
}

export interface KillFeedEntry {
  id: number;
  killer: string;
  victim: string;
  weapon: string;
  headshot: boolean;
  timestamp: number;
}

export interface PostFXState {
  damageVignette: number;
  chromaticPulse: number;
  adsFocus: number;
  muzzleExposure: number;
}

export interface AudioEngine {
  init(): void;
  resume(): void;
  playGunshot(weaponId: WeaponId, position?: THREE.Vector3, isPlayer?: boolean): void;
  playDryFire(): void;
  playReload(stage: 'magOut' | 'magIn' | 'bolt'): void;
  playShellClink(delaySec?: number): void;
  playImpact(surface: SurfaceType, position: THREE.Vector3): void;
  playHitmarker(headshot: boolean, killed: boolean): void;
  playFootstep(surface: SurfaceType, sprinting: boolean): void;
  playSlide(): void;
  playPlayerHit(): void;
  playBulletWhiz(position: THREE.Vector3): void;
  playWaveStart(): void;
  playADSFoley?(entering: boolean): void;
  playVault?(): void;
  playLowAmmoClick?(): void;
  setLowHealthMuffle?(amount: number): void;
  updateListener(position: THREE.Vector3, forward: THREE.Vector3, up: THREE.Vector3): void;
  setMuted(muted: boolean): void;
  isMuted(): boolean;
}
