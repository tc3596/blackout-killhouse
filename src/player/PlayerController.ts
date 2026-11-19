import * as THREE from 'three';
import type {
  AudioEngine,
  PlayerSnapshot,
  PlayerStance,
  SurfaceType,
  WorldCollider,
} from '../types';

// ── Movement & Locomotion Constants ──────────────────────────────────────────
const WALK_SPEED = 4.8;
const SPRINT_SPEED = 7.4;
const CROUCH_SPEED = 2.6;
const ADS_WALK_SPEED = 2.9;
const ADS_CROUCH_SPEED = 2.15;

const GROUND_ACCEL = 42.0;
const GROUND_FRICTION = 48.0;
const AIR_CONTROL_FACTOR = 0.25;
const JUMP_IMPULSE = 5.8;
const GRAVITY = 17.5;
const COYOTE_TIME = 0.085;
const JUMP_BUFFER_TIME = 0.095;

// ── Tactical Crouch-Slide Constants ──────────────────────────────────────────
const SLIDE_TRIGGER_SPEED = 5.6;
const SLIDE_DURATION = 0.68;
const SLIDE_INITIAL_SPEED = 9.2;
const SLIDE_END_SPEED = 2.5;
const SLIDE_COOLDOWN = 0.48;
const SLIDE_ROLL_RAD = THREE.MathUtils.degToRad(5.5);

// ── Tactical Lean / Peek Constants ───────────────────────────────────────────
const LEAN_MAX_OFFSET = 0.28;
const LEAN_MAX_ROLL_RAD = THREE.MathUtils.degToRad(7.2);
const LEAN_SMOOTH_RATE = 12.0;
const LEAN_CLEARANCE_RADIUS = 0.24;

// ── Cover Vault / Mantle Constants ───────────────────────────────────────────
const VAULT_MIN_HEIGHT = 0.55;
const VAULT_MAX_HEIGHT = 1.22;
const VAULT_DETECT_DIST = 1.18;
const VAULT_MAX_THICKNESS = 1.42;
const VAULT_MIN_LAND_DIST = 1.05;
const VAULT_MAX_LAND_DIST = 2.4;
const VAULT_MIN_HEADROOM = 1.32;
const VAULT_DURATION = 0.38;
const VAULT_COOLDOWN = 0.22;
const VAULT_PITCH_DIP_RAD = THREE.MathUtils.degToRad(5.6);
const VAULT_ROLL_TILT_RAD = THREE.MathUtils.degToRad(5.0);

// ── ADS Hold-Breath & Sway Constants ─────────────────────────────────────────
const BREATH_MAX_DURATION = 4.0;
const BREATH_RECOVERY_TIME = 2.5;
const ADS_SWAY_AMP_RAD = 0.0018;
const BREATH_SWAY_DAMPEN = 0.85;

// ── Collision & Capsule Dimensions ───────────────────────────────────────────
const PLAYER_RADIUS = 0.45;
const FOOT_CHECK_INSET = 0.02;
const MAX_STEP_HEIGHT = 0.38;
const COLLISION_SKIN = 0.005;
const COLLISION_PASSES = 3;
const MAX_SUBSTEP_DIST = 0.2;
const MAX_FRAME_DT = 0.05;

const STAND_HEIGHT = 1.78;
const CROUCH_HEIGHT = 1.2;
const SLIDE_HEIGHT = 0.94;

const STAND_EYE_HEIGHT = 1.62;
const CROUCH_EYE_HEIGHT = 1.04;
const SLIDE_EYE_HEIGHT = 0.78;
const DEAD_EYE_HEIGHT = 0.34;

// ── Look, Camera Juice, Recoil & Trauma ──────────────────────────────────────
const BASE_MOUSE_SENS = 0.0021;
const ADS_SENS_MULT = 0.55;
const MAX_RAW_MOUSE_DELTA = 180;
const MAX_PITCH_RAD = THREE.MathUtils.degToRad(85);
const MAX_RENDER_PITCH_RAD = THREE.MathUtils.degToRad(88);

const TRAUMA_DECAY = 1.95;
const RECOIL_PERMANENT_RATIO = 0.52;
const RECOIL_RECOVER_RATIO = 0.48;
const RECOIL_SPRING_STIFFNESS = 180.0;
const RECOIL_SPRING_DAMPING = 24.0;

// ── Health, Auto-Regen & Low-Health Muffle ───────────────────────────────────
const MAX_HEALTH = 100;
const REGEN_DELAY_SEC = 4.5;
const REGEN_RATE_PER_SEC = 24.0;
const DAMAGE_FLASH_DECAY = 1.35;
const LOW_HEALTH_MUFFLE_THRESHOLD = 38.0;

interface HorizontalResolveResult {
  x: number;
  z: number;
  vx: number;
  vz: number;
  hitSteppable: boolean;
  bestStepY: number;
}

export class PlayerController {
  private readonly camera: THREE.PerspectiveCamera;
  private readonly domElement: HTMLElement;

  // Core kinematic state (feet position)
  private readonly position = new THREE.Vector3(0, 0, 0);
  private readonly eyePosition = new THREE.Vector3(0, STAND_EYE_HEIGHT, 0);
  private readonly velocity = new THREE.Vector3(0, 0, 0);
  private yaw = 0;
  private pitch = 0;
  private roll = 0;

  // Stance & locomotion state
  private stance: PlayerStance = 'standing';
  private isGrounded = true;
  private isSprinting = false;
  private groundSurface: SurfaceType = 'asphalt';
  private currentEyeHeight = STAND_EYE_HEIGHT;
  private currentColliderHeight = STAND_HEIGHT;
  private crouchToggled = false;
  private crouchHeld = false;
  private coyoteTimer = 0;
  private jumpBufferTimer = 0;

  // Tactical slide state
  private slideTimer = 0;
  private slideCooldown = 0;
  private slideRollSign = -1;
  private readonly slideDir = new THREE.Vector3(0, 0, -1);

  // Tactical lean / peek state
  private leanAmount = 0;

  // Cover vault / mantle state
  private canVault = false;
  private isVaulting = false;
  private vaultTimer = 0;
  private vaultCooldown = 0;
  private vaultRollSign = 1;
  private vaultPitchOffset = 0;
  private vaultRollOffset = 0;
  private vaultEyeOffset = 0;
  private readonly vaultStart = new THREE.Vector3();
  private readonly vaultApex = new THREE.Vector3();
  private readonly vaultEnd = new THREE.Vector3();
  private readonly vaultCandidateApex = new THREE.Vector3();
  private readonly vaultCandidateEnd = new THREE.Vector3();

  // ADS hold-breath & organic breathing sway state
  private adsBlend = 0;
  private breathStamina = 1.0;
  private breathExhausted = false;
  private isHoldingBreath = false;
  private breathSteadyBlend = 0;

  // Pointer lock & input state
  private locked = false;
  private readonly heldKeys = new Set<string>();
  private readonly lockChangeCallbacks: Array<(locked: boolean) => void> = [];
  private rawMouseDeltaX = 0;
  private rawMouseDeltaY = 0;
  private pendingSlideRequest = false;
  private pendingSlideFromToggle = false;

  // Camera juice: bob, step smooth, landing dip, trauma, flinch, recoil
  private elapsedTime = 0;
  private bobPhase = 0;
  private bobBlend = 0;
  private stepSmoothOffset = 0;
  private landingDip = 0;
  private landingDipVel = 0;
  private trauma = 0;
  private flinchRoll = 0;
  private flinchRollVel = 0;
  private flinchPitch = 0;
  private flinchPitchVel = 0;

  // Recoil micro-recovery spring
  private recoilPitch = 0;
  private recoilPitchVel = 0;
  private recoilYaw = 0;
  private recoilYawVel = 0;

  // Health, damage & low-health muffle state
  private health = MAX_HEALTH;
  private readonly maxHealth = MAX_HEALTH;
  private isAlive = true;
  private damageFlash = 0;
  private lowHealthMuffle = 0;
  private timeSinceDamage = 999;
  private lastDamageTime = -999;
  private hasDamageSource = false;
  private readonly lastDamageSourcePosVec = new THREE.Vector3();

  // QA deterministic pose override
  private overrideActive = false;
  private readonly overridePos = new THREE.Vector3();
  private readonly overrideLookAt = new THREE.Vector3();

  // Zero-allocation scratch objects & persistent return payloads
  private readonly camForward = new THREE.Vector3();
  private readonly camUp = new THREE.Vector3();
  private readonly lookDeltaResult = { lookDeltaX: 0, lookDeltaY: 0 };
  private readonly resolveFlat: HorizontalResolveResult = {
    x: 0,
    z: 0,
    vx: 0,
    vz: 0,
    hitSteppable: false,
    bestStepY: -Infinity,
  };
  private readonly resolveStep: HorizontalResolveResult = {
    x: 0,
    z: 0,
    vx: 0,
    vz: 0,
    hitSteppable: false,
    bestStepY: -Infinity,
  };
  private readonly snapshotDamageSource = new THREE.Vector3();
  private readonly snapshot: PlayerSnapshot;

  // Bound event listeners for clean disposal
  private readonly handlePointerLockChange: () => void;
  private readonly handlePointerLockError: () => void;
  private readonly handleMouseMove: (e: MouseEvent) => void;
  private readonly handleKeyDown: (e: KeyboardEvent) => void;
  private readonly handleKeyUp: (e: KeyboardEvent) => void;
  private readonly handleWindowBlur: () => void;

  constructor(camera: THREE.PerspectiveCamera, domElement: HTMLElement) {
    this.camera = camera;
    this.domElement = domElement;
    this.camera.rotation.order = 'YXZ';

    this.snapshot = {
      position: new THREE.Vector3(),
      eyePosition: new THREE.Vector3(0, STAND_EYE_HEIGHT, 0),
      velocity: new THREE.Vector3(),
      yaw: 0,
      pitch: 0,
      stance: 'standing',
      isGrounded: true,
      isSprinting: false,
      moveSpeedRatio: 0,
      health: MAX_HEALTH,
      maxHealth: MAX_HEALTH,
      isAlive: true,
      damageFlash: 0,
      lastDamageSourcePos: null,
      lastDamageTime: -999,
      leanAmount: 0,
      isVaulting: false,
      isHoldingBreath: false,
      canVault: false,
    };

    this.handlePointerLockChange = () => {
      const nowLocked = document.pointerLockElement === this.domElement;
      if (nowLocked !== this.locked) {
        this.locked = nowLocked;
        if (!nowLocked) {
          this.clearInputState();
        } else {
          // Discard any accumulated stale mouse deltas upon locking
          this.rawMouseDeltaX = 0;
          this.rawMouseDeltaY = 0;
        }
        for (let i = 0; i < this.lockChangeCallbacks.length; i++) {
          this.lockChangeCallbacks[i](nowLocked);
        }
      }
    };

    this.handlePointerLockError = () => {
      if (this.locked && document.pointerLockElement !== this.domElement) {
        this.locked = false;
        this.clearInputState();
        for (let i = 0; i < this.lockChangeCallbacks.length; i++) {
          this.lockChangeCallbacks[i](false);
        }
      }
    };

    this.handleMouseMove = (e: MouseEvent) => {
      if (!this.locked || !this.isAlive || this.overrideActive) return;
      const dx = THREE.MathUtils.clamp(
        e.movementX || 0,
        -MAX_RAW_MOUSE_DELTA,
        MAX_RAW_MOUSE_DELTA,
      );
      const dy = THREE.MathUtils.clamp(
        e.movementY || 0,
        -MAX_RAW_MOUSE_DELTA,
        MAX_RAW_MOUSE_DELTA,
      );
      this.rawMouseDeltaX += dx;
      this.rawMouseDeltaY += dy;
    };

    this.handleKeyDown = (e: KeyboardEvent) => {
      if (!this.locked) return;

      const code = e.code;
      if (
        code === 'Space' ||
        code === 'ArrowUp' ||
        code === 'ArrowDown' ||
        code === 'ArrowLeft' ||
        code === 'ArrowRight'
      ) {
        e.preventDefault();
      }

      this.heldKeys.add(code);

      if (e.repeat || !this.isAlive || this.overrideActive) return;

      if (code === 'Space') {
        this.jumpBufferTimer = JUMP_BUFFER_TIME;
      } else if (code === 'KeyC') {
        this.onCrouchKeyPressed(true);
      } else if (code === 'ControlLeft' || code === 'ControlRight') {
        this.crouchHeld = true;
        this.onCrouchKeyPressed(false);
      }
    };

    this.handleKeyUp = (e: KeyboardEvent) => {
      const code = e.code;
      this.heldKeys.delete(code);
      if (code === 'ControlLeft' || code === 'ControlRight') {
        this.crouchHeld = false;
      }
    };

    this.handleWindowBlur = () => {
      this.clearInputState();
    };

    document.addEventListener('pointerlockchange', this.handlePointerLockChange);
    document.addEventListener('pointerlockerror', this.handlePointerLockError);
    window.addEventListener('mousemove', this.handleMouseMove);
    window.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('keyup', this.handleKeyUp);
    window.addEventListener('blur', this.handleWindowBlur);
  }

  public spawn(position: THREE.Vector3, yaw: number): void {
    this.position.set(position.x, Math.max(0, position.y), position.z);
    this.velocity.set(0, 0, 0);
    this.yaw = yaw;
    this.pitch = 0;
    this.roll = 0;

    this.stance = 'standing';
    this.isGrounded = true;
    this.isSprinting = false;
    this.groundSurface = 'asphalt';
    this.currentEyeHeight = STAND_EYE_HEIGHT;
    this.currentColliderHeight = STAND_HEIGHT;
    this.crouchToggled = false;
    this.crouchHeld = false;
    this.coyoteTimer = 0;
    this.jumpBufferTimer = 0;

    this.slideTimer = 0;
    this.slideCooldown = 0;
    this.pendingSlideRequest = false;
    this.pendingSlideFromToggle = false;
    this.slideDir.set(-Math.sin(yaw), 0, -Math.cos(yaw));

    this.leanAmount = 0;

    this.canVault = false;
    this.isVaulting = false;
    this.vaultTimer = 0;
    this.vaultCooldown = 0;
    this.vaultPitchOffset = 0;
    this.vaultRollOffset = 0;
    this.vaultEyeOffset = 0;

    this.adsBlend = 0;
    this.breathStamina = 1.0;
    this.breathExhausted = false;
    this.isHoldingBreath = false;
    this.breathSteadyBlend = 0;

    this.bobPhase = 0;
    this.bobBlend = 0;
    this.stepSmoothOffset = 0;
    this.landingDip = 0;
    this.landingDipVel = 0;
    this.trauma = 0;
    this.flinchRoll = 0;
    this.flinchRollVel = 0;
    this.flinchPitch = 0;
    this.flinchPitchVel = 0;
    this.recoilPitch = 0;
    this.recoilPitchVel = 0;
    this.recoilYaw = 0;
    this.recoilYawVel = 0;

    this.health = this.maxHealth;
    this.isAlive = true;
    this.damageFlash = 0;
    this.lowHealthMuffle = 0;
    this.timeSinceDamage = 999;
    this.lastDamageTime = -999;
    this.hasDamageSource = false;

    this.overrideActive = false;
    this.clearInputState();

    this.eyePosition.set(
      this.position.x,
      this.position.y + this.currentEyeHeight,
      this.position.z,
    );
    this.camera.rotation.order = 'YXZ';
    this.camera.position.copy(this.eyePosition);
    this.camera.rotation.set(this.pitch, this.yaw, 0, 'YXZ');
  }

  public lock(): void {
    if (document.pointerLockElement === this.domElement) return;
    try {
      const maybePromise = this.domElement.requestPointerLock() as unknown as Promise<void> | undefined;
      if (maybePromise && typeof maybePromise.catch === 'function') {
        maybePromise.catch(() => {
          // Silently ignore rejection if browser blocks lock outside direct gesture
        });
      }
    } catch {
      // Ignore pointer lock exceptions in headless / restricted environments
    }
  }

  public unlock(): void {
    if (document.pointerLockElement === this.domElement) {
      try {
        document.exitPointerLock();
      } catch {
        // Ignore exitPointerLock error if document isn't active
      }
    }
  }

  public isLocked(): boolean {
    return this.locked;
  }

  /** Enables simulated lock for automated live-physics showcase/self-testing without OS Pointer Lock */
  public setSimulatedLock(active: boolean): void {
    this.locked = active;
    if (!active) {
      this.clearInputState();
    }
  }

  /** Injects virtual keyboard events through the exact same input paths as real user keys */
  public setVirtualKey(code: string, down: boolean): void {
    if (down) {
      const wasHeld = this.heldKeys.has(code);
      this.heldKeys.add(code);
      if (!wasHeld && this.isAlive && !this.overrideActive) {
        if (code === 'Space') {
          this.jumpBufferTimer = JUMP_BUFFER_TIME;
        } else if (code === 'KeyC') {
          this.onCrouchKeyPressed(true);
        } else if (code === 'ControlLeft' || code === 'ControlRight') {
          this.crouchHeld = true;
          this.onCrouchKeyPressed(false);
        }
      }
    } else {
      this.heldKeys.delete(code);
      if (code === 'ControlLeft' || code === 'ControlRight') {
        this.crouchHeld = false;
      }
    }
  }

  /** Smoothly steers yaw/pitch toward a world-space point using realistic turn speed */
  public steerLookToward(
    worldTarget: THREE.Vector3,
    maxTurnRadPerSec: number,
    dt: number,
  ): { lookDeltaX: number; lookDeltaY: number } {
    const dx = worldTarget.x - this.eyePosition.x;
    const dy = worldTarget.y - this.eyePosition.y;
    const dz = worldTarget.z - this.eyePosition.z;
    const horiz = Math.max(0.001, Math.hypot(dx, dz));
    const desiredYaw = Math.atan2(-dx, -dz);
    const desiredPitch = THREE.MathUtils.clamp(
      Math.atan2(dy, horiz),
      -MAX_PITCH_RAD,
      MAX_PITCH_RAD,
    );

    let yawDiff = desiredYaw - this.yaw;
    while (yawDiff > Math.PI) yawDiff -= Math.PI * 2;
    while (yawDiff < -Math.PI) yawDiff += Math.PI * 2;
    const pitchDiff = desiredPitch - this.pitch;

    const maxStep = Math.max(0.001, maxTurnRadPerSec * dt);
    const yawStep = THREE.MathUtils.clamp(yawDiff * Math.min(1, dt * 8.5), -maxStep, maxStep);
    const pitchStep = THREE.MathUtils.clamp(pitchDiff * Math.min(1, dt * 8.5), -maxStep, maxStep);

    this.yaw += yawStep;
    this.pitch = THREE.MathUtils.clamp(this.pitch + pitchStep, -MAX_PITCH_RAD, MAX_PITCH_RAD);
    return { lookDeltaX: -yawStep, lookDeltaY: -pitchStep };
  }

  /** Prevents showcase death during automated full-feature test while preserving damage & regen feel */
  public clampMinHealth(minHp: number): void {
    if (this.health < minHp) {
      this.health = minHp;
      this.isAlive = true;
    }
  }

  public onLockChange(cb: (locked: boolean) => void): void {
    if (!this.lockChangeCallbacks.includes(cb)) {
      this.lockChangeCallbacks.push(cb);
    }
  }

  public applyRecoil(pitchKick: number, yawKick: number): void {
    if (!this.isAlive || this.overrideActive) return;

    const safePitch = Number.isFinite(pitchKick) ? pitchKick : 0;
    const safeYaw = Number.isFinite(yawKick) ? yawKick : 0;

    // Permanent climb portion (player compensates via mouse pull-down)
    this.pitch = THREE.MathUtils.clamp(
      this.pitch + safePitch * RECOIL_PERMANENT_RATIO,
      -MAX_PITCH_RAD,
      MAX_PITCH_RAD,
    );
    this.yaw += safeYaw * RECOIL_PERMANENT_RATIO;

    // Recoverable snappy kick portion (micro-recovery settle)
    const recoverPitch = safePitch * RECOIL_RECOVER_RATIO;
    const recoverYaw = safeYaw * RECOIL_RECOVER_RATIO;
    this.recoilPitch = THREE.MathUtils.clamp(this.recoilPitch + recoverPitch, -0.35, 0.35);
    this.recoilYaw = THREE.MathUtils.clamp(this.recoilYaw + recoverYaw, -0.25, 0.25);
    this.recoilPitchVel += recoverPitch * 6.5;
    this.recoilYawVel += recoverYaw * 5.0;
  }

  public addTrauma(amount: number): void {
    if (!Number.isFinite(amount) || amount <= 0) return;
    this.trauma = Math.min(1.0, this.trauma + amount);
  }

  public applyDamage(amount: number, sourcePos: THREE.Vector3, audio: AudioEngine): void {
    if (!this.isAlive || !Number.isFinite(amount) || amount <= 0) return;

    this.health = Math.max(0, this.health - amount);
    this.isAlive = this.health > 0;

    this.lastDamageSourcePosVec.copy(sourcePos);
    this.hasDamageSource = true;
    this.timeSinceDamage = 0;
    this.lastDamageTime = performance.now() * 0.001;

    // Damage vignette flash spike (0..1)
    const flashBoost = Math.min(0.75, 0.28 + amount / 32);
    this.damageFlash = Math.min(1.0, Math.max(this.damageFlash, 0.2) + flashBoost);

    // Camera trauma & directional hit flinch (left/right/front/back relative to player yaw)
    this.addTrauma(Math.min(0.55, 0.2 + amount * 0.009));

    const toSrcX = sourcePos.x - this.position.x;
    const toSrcZ = sourcePos.z - this.position.z;
    const distSq = toSrcX * toSrcX + toSrcZ * toSrcZ;

    let sideDot = 0;
    let frontDot = 1;
    if (distSq > 1e-4) {
      const invDist = 1 / Math.sqrt(distSq);
      const fwdX = -Math.sin(this.yaw);
      const fwdZ = -Math.cos(this.yaw);
      const rightX = Math.cos(this.yaw);
      const rightZ = -Math.sin(this.yaw);
      sideDot = (toSrcX * rightX + toSrcZ * rightZ) * invDist;
      frontDot = (toSrcX * fwdX + toSrcZ * fwdZ) * invDist;
    }

    const flinchStrength = Math.min(1.0, 0.35 + amount / 36);
    // Right-hand rule around +Z: positive roll tilts head LEFT, negative roll tilts head RIGHT.
    // Hit from RIGHT (sideDot > 0) knocks head LEFT (+roll); hit from LEFT knocks head RIGHT (-roll).
    let rollDir = sideDot;
    if (Math.abs(rollDir) < 0.16) {
      rollDir = (Math.sin(this.elapsedTime * 37.3) >= 0 ? 1 : -1) * 0.28;
    }
    this.flinchRollVel += rollDir * flinchStrength * 1.48;

    // Hit from FRONT (frontDot > 0) snaps head back/up (+pitch); hit from BACK snaps head forward/down (-pitch).
    const pitchDir = frontDot * 0.78 + 0.16;
    this.flinchPitchVel += pitchDir * flinchStrength * 0.85;

    audio.playPlayerHit();
  }

  public setOverridePose(pos: THREE.Vector3, lookAt: THREE.Vector3): void {
    this.overrideActive = true;
    this.overridePos.copy(pos);
    this.overrideLookAt.copy(lookAt);

    this.velocity.set(0, 0, 0);
    this.trauma = 0;
    this.leanAmount = 0;
    this.canVault = false;
    this.isVaulting = false;
    this.vaultTimer = 0;
    this.vaultPitchOffset = 0;
    this.vaultRollOffset = 0;
    this.vaultEyeOffset = 0;
    this.adsBlend = 0;
    this.isHoldingBreath = false;
    this.breathSteadyBlend = 0;
    this.recoilPitch = 0;
    this.recoilPitchVel = 0;
    this.recoilYaw = 0;
    this.recoilYawVel = 0;
    this.flinchRoll = 0;
    this.flinchRollVel = 0;
    this.flinchPitch = 0;
    this.flinchPitchVel = 0;
    this.landingDip = 0;
    this.landingDipVel = 0;
    this.stepSmoothOffset = 0;
    this.rawMouseDeltaX = 0;
    this.rawMouseDeltaY = 0;

    this.applyOverrideCamera();
  }

  public clearOverridePose(): void {
    if (!this.overrideActive) return;
    this.overrideActive = false;
    this.camera.rotation.order = 'YXZ';
    this.pitch = THREE.MathUtils.clamp(this.pitch, -MAX_PITCH_RAD, MAX_PITCH_RAD);
    this.roll = 0;
    this.rawMouseDeltaX = 0;
    this.rawMouseDeltaY = 0;
  }

  public update(
    dt: number,
    colliders: WorldCollider[],
    audio: AudioEngine,
    isADS: boolean,
  ): { lookDeltaX: number; lookDeltaY: number } {
    const clampedDt = Math.min(Math.max(dt, 0), MAX_FRAME_DT);
    this.elapsedTime += clampedDt;

    if (this.overrideActive) {
      this.applyOverrideCamera();
      this.syncAudioListener(audio);
      this.lookDeltaResult.lookDeltaX = 0;
      this.lookDeltaResult.lookDeltaY = 0;
      return this.lookDeltaResult;
    }

    // 1. Health auto-regen, low-health audio muffle, & spring decay
    this.updateHealthAndEffects(clampedDt, audio);

    // 2. ADS hold-breath steady aim & stamina management
    this.updateHoldBreath(clampedDt, isADS);

    // 3. Mouse look & ADS sensitivity scaling
    let lookDeltaX = 0;
    let lookDeltaY = 0;
    if (this.locked && this.isAlive) {
      const sens = BASE_MOUSE_SENS * (isADS ? ADS_SENS_MULT : 1.0);
      lookDeltaX = this.rawMouseDeltaX * sens;
      lookDeltaY = this.rawMouseDeltaY * sens;

      this.yaw -= lookDeltaX;
      this.pitch = THREE.MathUtils.clamp(
        this.pitch - lookDeltaY,
        -MAX_PITCH_RAD,
        MAX_PITCH_RAD,
      );

      // Pulling down cancels recoverable upward recoil so recovery never fights player aim
      if (lookDeltaY > 0 && this.recoilPitch > 0) {
        this.recoilPitch = Math.max(0, this.recoilPitch - lookDeltaY * 0.85);
      }
    }
    this.rawMouseDeltaX = 0;
    this.rawMouseDeltaY = 0;

    // 4. Cover vault detection, vault arc, locomotion & collision physics
    const wasGrounded = this.isGrounded;
    let landingImpactSpeed = 0;

    if (clampedDt > 0) {
      landingImpactSpeed = this.updateMovementAndPhysics(
        clampedDt,
        colliders,
        audio,
        isADS,
      );
    }

    // Refresh vault prompt availability after movement so HUD prompt is always exact
    this.detectVaultOpportunity(colliders);

    // Landing camera dip + footstep thud + subtle fall trauma
    if (!wasGrounded && this.isGrounded && !this.isVaulting && landingImpactSpeed > 1.6) {
      const normImpact = Math.min(1.0, (landingImpactSpeed - 1.2) / 9.5);
      this.landingDipVel -= 0.55 + normImpact * 1.25;
      audio.playFootstep(this.groundSurface, landingImpactSpeed > 4.8);
      if (landingImpactSpeed > 4.0) {
        this.addTrauma(Math.min(0.32, (landingImpactSpeed - 3.5) * 0.055));
      }
    }

    // 5. Camera eye height, wall-safe lean, bob, breath sway, footsteps, recoil, trauma & roll
    this.updateCameraTransform(clampedDt, colliders, audio, isADS);
    this.syncAudioListener(audio);

    this.lookDeltaResult.lookDeltaX = lookDeltaX;
    this.lookDeltaResult.lookDeltaY = lookDeltaY;
    return this.lookDeltaResult;
  }

  public getSnapshot(): PlayerSnapshot {
    const horizSpeed = Math.hypot(this.velocity.x, this.velocity.z);

    this.snapshot.position.copy(this.position);
    this.snapshot.eyePosition.copy(this.eyePosition);
    this.snapshot.velocity.copy(this.velocity);
    this.snapshot.yaw = this.yaw;
    this.snapshot.pitch = this.pitch;
    this.snapshot.stance = this.stance;
    this.snapshot.isGrounded = this.isGrounded;
    this.snapshot.isSprinting = this.isSprinting;
    this.snapshot.moveSpeedRatio = Math.min(1.0, horizSpeed / SPRINT_SPEED);
    this.snapshot.health = this.health;
    this.snapshot.maxHealth = this.maxHealth;
    this.snapshot.isAlive = this.isAlive;
    this.snapshot.damageFlash = this.damageFlash;
    if (this.hasDamageSource) {
      this.snapshotDamageSource.copy(this.lastDamageSourcePosVec);
      this.snapshot.lastDamageSourcePos = this.snapshotDamageSource;
    } else {
      this.snapshot.lastDamageSourcePos = null;
    }
    this.snapshot.lastDamageTime = this.lastDamageTime;
    this.snapshot.leanAmount = this.leanAmount;
    this.snapshot.isVaulting = this.isVaulting;
    this.snapshot.isHoldingBreath = this.isHoldingBreath;
    this.snapshot.canVault = this.canVault;

    return this.snapshot;
  }

  public dispose(): void {
    document.removeEventListener('pointerlockchange', this.handlePointerLockChange);
    document.removeEventListener('pointerlockerror', this.handlePointerLockError);
    window.removeEventListener('mousemove', this.handleMouseMove);
    window.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('keyup', this.handleKeyUp);
    window.removeEventListener('blur', this.handleWindowBlur);

    this.unlock();
    this.clearInputState();
    this.lockChangeCallbacks.length = 0;
  }

  // ── Input Helpers ──────────────────────────────────────────────────────────

  private clearInputState(): void {
    this.heldKeys.clear();
    this.crouchHeld = false;
    this.rawMouseDeltaX = 0;
    this.rawMouseDeltaY = 0;
    this.jumpBufferTimer = 0;
    this.pendingSlideRequest = false;
  }

  private onCrouchKeyPressed(isToggleKey: boolean): void {
    if (this.isVaulting) return;

    const horizSpeed = Math.hypot(this.velocity.x, this.velocity.z);
    const canSlide =
      this.isGrounded &&
      this.stance !== 'sliding' &&
      this.slideCooldown <= 0 &&
      horizSpeed > SLIDE_TRIGGER_SPEED &&
      (this.isSprinting || this.isShiftHeld());

    if (canSlide) {
      this.pendingSlideRequest = true;
      this.pendingSlideFromToggle = isToggleKey;
      return;
    }

    if (isToggleKey) {
      if (this.stance === 'sliding') {
        // Cancel slide after initial commitment window into crouch
        if (this.slideTimer < SLIDE_DURATION - 0.22) {
          this.slideTimer = 0;
          this.stance = 'crouching';
          this.crouchToggled = true;
        }
      } else {
        this.crouchToggled = !this.crouchToggled;
      }
    }
  }

  private isShiftHeld(): boolean {
    return this.heldKeys.has('ShiftLeft') || this.heldKeys.has('ShiftRight');
  }

  private getMoveForward(): number {
    if (!this.locked || !this.isAlive) return 0;
    return (
      (this.heldKeys.has('KeyW') || this.heldKeys.has('ArrowUp') ? 1 : 0) -
      (this.heldKeys.has('KeyS') || this.heldKeys.has('ArrowDown') ? 1 : 0)
    );
  }

  private getMoveStrafe(): number {
    if (!this.locked || !this.isAlive) return 0;
    return (
      (this.heldKeys.has('KeyD') || this.heldKeys.has('ArrowRight') ? 1 : 0) -
      (this.heldKeys.has('KeyA') || this.heldKeys.has('ArrowLeft') ? 1 : 0)
    );
  }

  private getLeanInput(): number {
    if (
      !this.locked ||
      !this.isAlive ||
      this.isVaulting ||
      this.stance === 'sliding'
    ) {
      return 0;
    }
    return (
      (this.heldKeys.has('KeyE') ? 1 : 0) - (this.heldKeys.has('KeyQ') ? 1 : 0)
    );
  }

  // ── Health, Auto-Regen, Low-Health Muffle & Hold-Breath ────────────────────

  private updateHealthAndEffects(dt: number, audio: AudioEngine): void {
    if (this.damageFlash > 0) {
      this.damageFlash = Math.max(0, this.damageFlash - DAMAGE_FLASH_DECAY * dt);
    }

    if (this.isAlive) {
      this.timeSinceDamage += dt;
      if (this.health < this.maxHealth && this.timeSinceDamage >= REGEN_DELAY_SEC) {
        this.health = Math.min(this.maxHealth, this.health + REGEN_RATE_PER_SEC * dt);
      }
    }

    // Smooth low-health muffled adrenaline audio filter below 38 HP
    const targetMuffle = THREE.MathUtils.clamp(
      (LOW_HEALTH_MUFFLE_THRESHOLD - this.health) / LOW_HEALTH_MUFFLE_THRESHOLD,
      0,
      1,
    );
    this.lowHealthMuffle +=
      (targetMuffle - this.lowHealthMuffle) * (1 - Math.exp(-8.5 * dt));
    if (Math.abs(this.lowHealthMuffle - targetMuffle) < 1e-4) {
      this.lowHealthMuffle = targetMuffle;
    }
    audio.setLowHealthMuffle?.(this.lowHealthMuffle);

    if (this.trauma > 0) {
      this.trauma = Math.max(0, this.trauma - TRAUMA_DECAY * dt);
    }

    // Damped spring recovery for recoil micro-kick
    if (
      Math.abs(this.recoilPitch) > 1e-5 ||
      Math.abs(this.recoilPitchVel) > 1e-5
    ) {
      const accelP =
        -RECOIL_SPRING_STIFFNESS * this.recoilPitch -
        RECOIL_SPRING_DAMPING * this.recoilPitchVel;
      this.recoilPitchVel += accelP * dt;
      this.recoilPitch += this.recoilPitchVel * dt;
    } else {
      this.recoilPitch = 0;
      this.recoilPitchVel = 0;
    }

    if (Math.abs(this.recoilYaw) > 1e-5 || Math.abs(this.recoilYawVel) > 1e-5) {
      const accelY =
        -RECOIL_SPRING_STIFFNESS * this.recoilYaw -
        RECOIL_SPRING_DAMPING * this.recoilYawVel;
      this.recoilYawVel += accelY * dt;
      this.recoilYaw += this.recoilYawVel * dt;
    } else {
      this.recoilYaw = 0;
      this.recoilYawVel = 0;
    }

    // Damped spring recovery for directional hit flinch
    const flinchK = 155.0;
    const flinchD = 19.5;
    this.flinchRollVel += (-flinchK * this.flinchRoll - flinchD * this.flinchRollVel) * dt;
    this.flinchRoll += this.flinchRollVel * dt;
    this.flinchPitchVel +=
      (-flinchK * this.flinchPitch - flinchD * this.flinchPitchVel) * dt;
    this.flinchPitch += this.flinchPitchVel * dt;

    // Critically damped landing dip spring
    const dipK = 145.0;
    const dipD = 22.0;
    this.landingDipVel += (-dipK * this.landingDip - dipD * this.landingDipVel) * dt;
    this.landingDip = THREE.MathUtils.clamp(
      this.landingDip + this.landingDipVel * dt,
      -0.18,
      0.04,
    );

    // Smooth step-up eye offset back to zero
    this.stepSmoothOffset *= Math.exp(-16.0 * dt);
    if (Math.abs(this.stepSmoothOffset) < 1e-4) {
      this.stepSmoothOffset = 0;
    }
  }

  private updateHoldBreath(dt: number, isADS: boolean): void {
    const targetAds = this.isAlive && isADS && !this.isVaulting ? 1.0 : 0.0;
    this.adsBlend += (targetAds - this.adsBlend) * (1 - Math.exp(-12.0 * dt));
    if (Math.abs(this.adsBlend - targetAds) < 1e-4) {
      this.adsBlend = targetAds;
    }

    const wantsHold =
      this.locked &&
      this.isAlive &&
      isADS &&
      !this.isVaulting &&
      this.stance !== 'sliding' &&
      this.isShiftHeld();

    if (wantsHold && !this.breathExhausted && this.breathStamina > 0) {
      this.isHoldingBreath = true;
      this.breathStamina = Math.max(0, this.breathStamina - dt / BREATH_MAX_DURATION);
      if (this.breathStamina <= 0) {
        this.breathExhausted = true;
        this.isHoldingBreath = false;
      }
    } else {
      this.isHoldingBreath = false;
      this.breathStamina = Math.min(1.0, this.breathStamina + dt / BREATH_RECOVERY_TIME);
      if (this.breathExhausted && this.breathStamina >= 1.0) {
        this.breathExhausted = false;
      }
    }

    const steadyTarget = this.isHoldingBreath ? 1.0 : 0.0;
    const steadyRate = this.isHoldingBreath ? 9.5 : 6.0;
    this.breathSteadyBlend +=
      (steadyTarget - this.breathSteadyBlend) * (1 - Math.exp(-steadyRate * dt));
  }

  // ── Cover Vault / Mantle Detection & Execution ─────────────────────────────

  private detectVaultOpportunity(colliders: WorldCollider[]): void {
    this.canVault = false;

    if (
      !this.locked ||
      !this.isAlive ||
      !this.isGrounded ||
      this.isVaulting ||
      this.stance === 'sliding' ||
      this.vaultCooldown > 0
    ) {
      return;
    }

    // Do not prompt vault while actively backpedaling or looking steeply straight up/down
    if (this.getMoveForward() < 0 || Math.abs(this.pitch) > 1.12) {
      return;
    }

    const posX = this.position.x;
    const posY = this.position.y;
    const posZ = this.position.z;
    const fwdX = -Math.sin(this.yaw);
    const fwdZ = -Math.cos(this.yaw);

    const rayPad = 0.06;
    const minRelevantY = posY + 0.42;
    const maxRelevantY = posY + 1.65;

    let nearestHitT = VAULT_DETECT_DIST + 1.0;
    let bestCollider: WorldCollider | null = null;
    let bestTExit = 0;

    for (let i = 0; i < colliders.length; i++) {
      const collider = colliders[i];
      if (collider.blocksMovement === false) continue;

      const box = collider.box;
      if (box.max.y <= minRelevantY || box.min.y >= maxRelevantY) continue;

      const minX = box.min.x - rayPad;
      const maxX = box.max.x + rayPad;
      const minZ = box.min.z - rayPad;
      const maxZ = box.max.z + rayPad;

      let tx0: number;
      let tx1: number;
      if (Math.abs(fwdX) < 1e-8) {
        if (posX < minX || posX > maxX) continue;
        tx0 = -Infinity;
        tx1 = Infinity;
      } else {
        const invX = 1 / fwdX;
        const t1 = (minX - posX) * invX;
        const t2 = (maxX - posX) * invX;
        tx0 = t1 < t2 ? t1 : t2;
        tx1 = t1 < t2 ? t2 : t1;
      }

      let tz0: number;
      let tz1: number;
      if (Math.abs(fwdZ) < 1e-8) {
        if (posZ < minZ || posZ > maxZ) continue;
        tz0 = -Infinity;
        tz1 = Infinity;
      } else {
        const invZ = 1 / fwdZ;
        const t1 = (minZ - posZ) * invZ;
        const t2 = (maxZ - posZ) * invZ;
        tz0 = t1 < t2 ? t1 : t2;
        tz1 = t1 < t2 ? t2 : t1;
      }

      const tEnter = tx0 > tz0 ? tx0 : tz0;
      const tExit = tx1 < tz1 ? tx1 : tz1;
      if (tExit < 0 || tEnter > tExit || tEnter > VAULT_DETECT_DIST) continue;

      const clampedEnter = tEnter > 0 ? tEnter : 0;
      if (clampedEnter < nearestHitT) {
        nearestHitT = clampedEnter;
        bestCollider = collider;
        bestTExit = tExit;
      }
    }

    if (!bestCollider) return;

    // Must be waist-high cover (0.55m..1.22m above player feet)
    const relTopY = bestCollider.box.max.y - posY;
    if (relTopY < VAULT_MIN_HEIGHT || relTopY > VAULT_MAX_HEIGHT) return;

    // Obstacle thickness along look ray must be cleanly vaultable
    const thickness = bestTExit - nearestHitT;
    if (thickness <= 0.02 || thickness > VAULT_MAX_THICKNESS) return;

    const topY = bestCollider.box.max.y;
    const midDist = (nearestHitT + bestTExit) * 0.5;
    const midX = posX + fwdX * midDist;
    const midZ = posZ + fwdZ * midDist;
    const apexY = topY + 0.12;

    // Overhead clearance directly above the cover (>= 1.3m headroom, rejects stacked crates)
    if (
      !this.hasVerticalClearance(
        midX,
        topY + 0.04,
        midZ,
        topY + VAULT_MIN_HEADROOM,
        colliders,
      )
    ) {
      return;
    }

    // Landing point cleanly past the far side of the obstacle
    const travelDist = THREE.MathUtils.clamp(
      bestTExit + PLAYER_RADIUS + 0.14,
      VAULT_MIN_LAND_DIST,
      VAULT_MAX_LAND_DIST,
    );
    const landX = posX + fwdX * travelDist;
    const landZ = posZ + fwdZ * travelDist;

    // Determine walkable floor elevation at the far-side landing position
    let landY = 0;
    const landCheckR = PLAYER_RADIUS - 0.04;
    const landCheckRSq = landCheckR * landCheckR;
    for (let i = 0; i < colliders.length; i++) {
      const collider = colliders[i];
      if (collider.blocksMovement === false) continue;
      const box = collider.box;
      if (box.max.y > topY + 0.04) continue;

      const cx = landX < box.min.x ? box.min.x : landX > box.max.x ? box.max.x : landX;
      const cz = landZ < box.min.z ? box.min.z : landZ > box.max.z ? box.max.z : landZ;
      const dx = landX - cx;
      const dz = landZ - cz;
      if (dx * dx + dz * dz < landCheckRSq) {
        if (box.max.y > landY) {
          landY = box.max.y;
        }
      }
    }

    // Reject extreme drop-offs or landing uphill onto another tall obstacle
    if (posY - landY > 1.85 || landY - posY > 0.85) return;

    // Verify clear walkable space (>= 1.3m headroom) on the far side
    if (
      !this.hasVerticalClearance(
        landX,
        landY + 0.04,
        landZ,
        landY + VAULT_MIN_HEADROOM,
        colliders,
      )
    ) {
      return;
    }

    this.canVault = true;
    this.vaultCandidateApex.set(midX, apexY, midZ);
    this.vaultCandidateEnd.set(landX, landY, landZ);
  }

  private startVault(audio: AudioEngine): void {
    this.isVaulting = true;
    this.canVault = false;
    this.vaultTimer = 0;
    this.isGrounded = false;
    this.isSprinting = false;
    this.coyoteTimer = 0;
    this.jumpBufferTimer = 0;
    this.crouchToggled = false;
    this.stance = 'standing';
    this.currentColliderHeight = STAND_HEIGHT;

    this.vaultStart.copy(this.position);
    this.vaultApex.copy(this.vaultCandidateApex);
    this.vaultEnd.copy(this.vaultCandidateEnd);

    const strafe = this.getMoveStrafe();
    this.vaultRollSign = strafe !== 0 ? -Math.sign(strafe) : 1;

    this.velocity.set(0, 0, 0);
    this.addTrauma(0.085);
    audio.playVault?.();
  }

  private updateVaultMotion(
    dt: number,
    colliders: WorldCollider[],
    audio: AudioEngine,
  ): void {
    this.vaultTimer += dt;
    const rawT = Math.min(1.0, this.vaultTimer / VAULT_DURATION);

    // Smooth cubic ease-in-out horizontal traversal across the cover
    const horizT = rawT * rawT * (3.0 - 2.0 * rawT);
    const x = this.vaultStart.x + (this.vaultEnd.x - this.vaultStart.x) * horizT;
    const z = this.vaultStart.z + (this.vaultEnd.z - this.vaultStart.z) * horizT;

    // Quadratic Bezier vertical arc passing through exact vaultApex.y at rawT = 0.5
    const sY = this.vaultStart.y;
    const eY = this.vaultEnd.y;
    const ctrlY = 2.0 * this.vaultApex.y - 0.5 * (sY + eY);
    const invT = 1.0 - rawT;
    const y = invT * invT * sY + 2.0 * invT * rawT * ctrlY + rawT * rawT * eY;

    this.position.set(x, Math.max(0, y), z);

    // Authentic hand-plant pitch dip & leg-swing roll tilt
    if (rawT < 0.58) {
      const dipPhase = rawT / 0.58;
      this.vaultPitchOffset = -VAULT_PITCH_DIP_RAD * Math.sin(dipPhase * Math.PI);
    } else {
      const settlePhase = (rawT - 0.58) / 0.42;
      this.vaultPitchOffset = VAULT_PITCH_DIP_RAD * 0.28 * Math.sin(settlePhase * Math.PI);
    }
    this.vaultRollOffset =
      this.vaultRollSign * VAULT_ROLL_TILT_RAD * Math.sin(rawT * Math.PI);
    this.vaultEyeOffset = -0.12 * Math.sin(rawT * Math.PI);

    if (rawT >= 1.0) {
      this.isVaulting = false;
      this.vaultCooldown = VAULT_COOLDOWN;
      this.vaultPitchOffset = 0;
      this.vaultRollOffset = 0;
      this.vaultEyeOffset = 0;

      this.position.copy(this.vaultEnd);
      this.isGrounded = true;
      this.velocity.y = 0;

      // Preserve crisp exit momentum along vault direction if moving forward
      const vx = this.vaultEnd.x - this.vaultStart.x;
      const vz = this.vaultEnd.z - this.vaultStart.z;
      const vLen = Math.hypot(vx, vz);
      const exitSpeed = this.getMoveForward() > 0 ? 3.5 : 1.1;
      if (vLen > 1e-4) {
        this.velocity.x = (vx / vLen) * exitSpeed;
        this.velocity.z = (vz / vLen) * exitSpeed;
      }

      // Land cleanly in crouch if far side has low overhead clearance
      if (!this.canStandAt(this.position.x, this.position.y, this.position.z, colliders)) {
        this.stance = 'crouching';
        this.currentColliderHeight = CROUCH_HEIGHT;
        this.crouchToggled = true;
      }

      this.landingDipVel -= 0.72;
      audio.playFootstep(this.groundSurface, false);
    }
  }

  // ── Locomotion & Collision Physics ─────────────────────────────────────────

  private updateMovementAndPhysics(
    dt: number,
    colliders: WorldCollider[],
    audio: AudioEngine,
    isADS: boolean,
  ): number {
    // Cooldowns & timers
    if (this.slideCooldown > 0) {
      this.slideCooldown = Math.max(0, this.slideCooldown - dt);
    }
    if (this.vaultCooldown > 0) {
      this.vaultCooldown = Math.max(0, this.vaultCooldown - dt);
    }
    if (this.jumpBufferTimer > 0) {
      this.jumpBufferTimer = Math.max(0, this.jumpBufferTimer - dt);
    }

    // Active Cover Vault / Mantle arc takes priority over regular ground locomotion
    if (this.isVaulting) {
      this.updateVaultMotion(dt, colliders, audio);
      return 0;
    }

    if (this.isGrounded) {
      this.coyoteTimer = COYOTE_TIME;
    } else if (this.coyoteTimer > 0) {
      this.coyoteTimer = Math.max(0, this.coyoteTimer - dt);
    }

    // Check fresh Space vault trigger BEFORE normal jump when facing vaultable waist-high cover
    if (this.jumpBufferTimer > 0 && this.isAlive) {
      this.detectVaultOpportunity(colliders);
      if (this.canVault) {
        this.startVault(audio);
        this.updateVaultMotion(dt, colliders, audio);
        return 0;
      }
    }

    const moveForward = this.getMoveForward();
    const moveStrafe = this.getMoveStrafe();
    const leanInput = this.getLeanInput();
    const shiftHeld = this.locked && this.isAlive && this.isShiftHeld();

    // Forward & Right basis vectors on XZ plane from yaw
    const fwdX = -Math.sin(this.yaw);
    const fwdZ = -Math.cos(this.yaw);
    const rightX = Math.cos(this.yaw);
    const rightZ = -Math.sin(this.yaw);

    // Normalized desired move direction in XZ
    let wishX = fwdX * moveForward + rightX * moveStrafe;
    let wishZ = fwdZ * moveForward + rightZ * moveStrafe;
    const wishLen = Math.hypot(wishX, wishZ);
    if (wishLen > 1e-5) {
      wishX /= wishLen;
      wishZ /= wishLen;
    }

    // Check tactical slide trigger
    if (this.pendingSlideRequest) {
      this.pendingSlideRequest = false;
      const horizSpeed = Math.hypot(this.velocity.x, this.velocity.z);
      if (
        this.isAlive &&
        this.isGrounded &&
        this.slideCooldown <= 0 &&
        !isADS &&
        horizSpeed > SLIDE_TRIGGER_SPEED
      ) {
        this.stance = 'sliding';
        this.currentColliderHeight = SLIDE_HEIGHT;
        this.slideTimer = SLIDE_DURATION;
        this.isSprinting = false;
        this.crouchToggled = this.pendingSlideFromToggle;

        if (horizSpeed > 0.1) {
          this.slideDir.set(this.velocity.x / horizSpeed, 0, this.velocity.z / horizSpeed);
        } else {
          this.slideDir.set(fwdX, 0, fwdZ);
        }
        this.slideRollSign = moveStrafe !== 0 ? -Math.sign(moveStrafe) : -1;
        this.velocity.x = this.slideDir.x * SLIDE_INITIAL_SPEED;
        this.velocity.z = this.slideDir.z * SLIDE_INITIAL_SPEED;
        audio.playSlide();
      } else if (this.pendingSlideFromToggle) {
        this.crouchToggled = !this.crouchToggled;
      }
    }

    // Pressing Shift while moving forward & crouched cleanly stands up to sprint (if headroom allows)
    if (
      this.stance === 'crouching' &&
      shiftHeld &&
      moveForward > 0 &&
      !isADS &&
      leanInput === 0 &&
      !this.crouchHeld &&
      this.canStandAt(this.position.x, this.position.y, this.position.z, colliders)
    ) {
      this.crouchToggled = false;
    }

    // Handle active Tactical Slide
    if (this.stance === 'sliding') {
      this.slideTimer -= dt;
      this.isSprinting = false;

      // Jump-cancel out of slide (after brief 0.16s commitment) if headroom permits
      if (
        this.jumpBufferTimer > 0 &&
        this.coyoteTimer > 0 &&
        this.slideTimer < SLIDE_DURATION - 0.16 &&
        this.canStandAt(this.position.x, this.position.y, this.position.z, colliders)
      ) {
        this.slideTimer = 0;
        this.slideCooldown = SLIDE_COOLDOWN;
        this.crouchToggled = false;
        this.stance = 'standing';
        this.currentColliderHeight = STAND_HEIGHT;
        this.executeJump();
      } else if (this.slideTimer <= 0 || !this.isAlive) {
        this.slideTimer = 0;
        this.slideCooldown = SLIDE_COOLDOWN;
        const wantsCrouch = this.crouchToggled || this.crouchHeld;
        if (
          !wantsCrouch &&
          this.canStandAt(this.position.x, this.position.y, this.position.z, colliders)
        ) {
          this.stance = 'standing';
          this.currentColliderHeight = STAND_HEIGHT;
        } else {
          this.stance = 'crouching';
          this.currentColliderHeight = CROUCH_HEIGHT;
        }
      } else {
        // Smooth nonlinear speed decay along slide direction with subtle lateral curve control
        const progress = 1 - this.slideTimer / SLIDE_DURATION;
        const easedDecay = Math.pow(1 - progress, 1.35);
        const slideSpeed =
          SLIDE_END_SPEED + (SLIDE_INITIAL_SPEED - SLIDE_END_SPEED) * easedDecay;

        // Subtle lateral steering (~15%) while sliding
        if (moveStrafe !== 0) {
          const steerRate = 1.15 * dt;
          this.slideDir.x += rightX * moveStrafe * steerRate;
          this.slideDir.z += rightZ * moveStrafe * steerRate;
          const len = Math.hypot(this.slideDir.x, this.slideDir.z);
          if (len > 1e-5) {
            this.slideDir.x /= len;
            this.slideDir.z /= len;
          }
        }

        this.velocity.x = this.slideDir.x * slideSpeed;
        this.velocity.z = this.slideDir.z * slideSpeed;
      }
    }

    // Standard stance & locomotion (standing / crouching)
    if (this.stance !== 'sliding') {
      const wantsCrouch = this.crouchToggled || this.crouchHeld;

      if (wantsCrouch) {
        this.stance = 'crouching';
        this.currentColliderHeight = CROUCH_HEIGHT;
      } else if (this.stance === 'crouching') {
        // Only stand up when headroom is clear
        if (this.canStandAt(this.position.x, this.position.y, this.position.z, colliders)) {
          this.stance = 'standing';
          this.currentColliderHeight = STAND_HEIGHT;
        }
      } else {
        this.stance = 'standing';
        this.currentColliderHeight = STAND_HEIGHT;
      }

      // Tactical sprint: Shift + moving forward + not ADS + not actively leaning + standing + grounded
      const canSprint =
        this.isAlive &&
        this.isGrounded &&
        shiftHeld &&
        moveForward > 0 &&
        !isADS &&
        leanInput === 0 &&
        this.stance === 'standing';
      this.isSprinting = canSprint;

      // Target horizontal speed
      let targetSpeed = WALK_SPEED;
      if (this.stance === 'crouching') {
        targetSpeed = isADS ? ADS_CROUCH_SPEED : CROUCH_SPEED;
      } else if (isADS) {
        targetSpeed = ADS_WALK_SPEED;
      } else if (this.isSprinting) {
        targetSpeed = SPRINT_SPEED;
      }

      // Slightly measured movement while leaning around corners
      if (Math.abs(this.leanAmount) > 0.15 && !this.isSprinting) {
        targetSpeed = Math.min(targetSpeed, 3.2);
      }

      const targetVx = wishX * targetSpeed;
      const targetVz = wishZ * targetSpeed;

      if (this.isGrounded) {
        if (wishLen > 1e-5 && this.isAlive) {
          // High-responsiveness ground acceleration + instant direction-change braking
          const dvx = targetVx - this.velocity.x;
          const dvz = targetVz - this.velocity.z;
          const dvLen = Math.hypot(dvx, dvz);
          const maxDelta = GROUND_ACCEL * dt;
          if (dvLen <= maxDelta) {
            this.velocity.x = targetVx;
            this.velocity.z = targetVz;
          } else {
            const scale = maxDelta / dvLen;
            this.velocity.x += dvx * scale;
            this.velocity.z += dvz * scale;
          }
        } else {
          // Crisp stop friction — zero floaty/icy feel
          const speed = Math.hypot(this.velocity.x, this.velocity.z);
          if (speed > 1e-4) {
            const drop = GROUND_FRICTION * dt;
            const newSpeed = Math.max(0, speed - drop);
            const scale = newSpeed / speed;
            this.velocity.x *= scale;
            this.velocity.z *= scale;
          } else {
            this.velocity.x = 0;
            this.velocity.z = 0;
          }
        }
      } else if (wishLen > 1e-5 && this.isAlive) {
        // Controlled air strafing (0.25x ground accel) capped cleanly
        const airAccel = GROUND_ACCEL * AIR_CONTROL_FACTOR;
        const currentHorizSpeed = Math.hypot(this.velocity.x, this.velocity.z);
        const speedCap = Math.max(currentHorizSpeed, targetSpeed);

        this.velocity.x += wishX * airAccel * dt;
        this.velocity.z += wishZ * airAccel * dt;

        const newSpeed = Math.hypot(this.velocity.x, this.velocity.z);
        if (newSpeed > speedCap && newSpeed > 1e-5) {
          const clampScale = speedCap / newSpeed;
          this.velocity.x *= clampScale;
          this.velocity.z *= clampScale;
        }
      }

      // Jump execution (with coyote time + jump input buffer)
      if (this.jumpBufferTimer > 0 && this.coyoteTimer > 0 && this.isAlive) {
        if (this.stance === 'crouching') {
          if (this.canStandAt(this.position.x, this.position.y, this.position.z, colliders)) {
            this.crouchToggled = false;
            this.stance = 'standing';
            this.currentColliderHeight = STAND_HEIGHT;
            this.executeJump();
          }
        } else {
          this.executeJump();
        }
      }
    }

    // Apply gravity
    if (!this.isGrounded) {
      this.velocity.y -= GRAVITY * dt;
    } else if (this.velocity.y < 0) {
      this.velocity.y = 0;
    }

    // Substepped collision integration (prevents tunneling even at 9.2 m/s slide)
    const totalDisp = Math.max(
      Math.hypot(this.velocity.x * dt, this.velocity.z * dt),
      Math.abs(this.velocity.y * dt),
    );
    const substeps = Math.max(1, Math.min(4, Math.ceil(totalDisp / MAX_SUBSTEP_DIST)));
    const subDt = dt / substeps;

    let maxLandingImpact = 0;
    for (let s = 0; s < substeps; s++) {
      const impact = this.integrateSubstep(subDt, colliders);
      if (impact > maxLandingImpact) {
        maxLandingImpact = impact;
      }
    }

    // If sliding head-on into an obstacle slows us sharply, transition cleanly to crouch
    if (this.stance === 'sliding' && this.slideTimer < SLIDE_DURATION - 0.08) {
      const postSpeed = Math.hypot(this.velocity.x, this.velocity.z);
      if (postSpeed < 2.0) {
        this.slideTimer = 0;
        this.slideCooldown = SLIDE_COOLDOWN;
        this.stance = 'crouching';
        this.currentColliderHeight = CROUCH_HEIGHT;
      } else {
        // Align slideDir to deflected wall-slide velocity
        this.slideDir.set(this.velocity.x / postSpeed, 0, this.velocity.z / postSpeed);
      }
    }

    return maxLandingImpact;
  }

  private executeJump(): void {
    this.velocity.y = JUMP_IMPULSE;
    this.isGrounded = false;
    this.coyoteTimer = 0;
    this.jumpBufferTimer = 0;
  }

  private integrateSubstep(subDt: number, colliders: WorldCollider[]): number {
    const prevX = this.position.x;
    const prevY = this.position.y;
    const prevZ = this.position.z;
    const wasGrounded = this.isGrounded;
    const height = this.currentColliderHeight;

    // ── 1. Horizontal Move + Multi-Pass Separation + Automatic Step-Up ───────
    const targetX = prevX + this.velocity.x * subDt;
    const targetZ = prevZ + this.velocity.z * subDt;

    this.resolveHorizontal(
      targetX,
      prevY,
      targetZ,
      this.velocity.x,
      this.velocity.z,
      height,
      colliders,
      this.resolveFlat,
    );

    let chosenX = this.resolveFlat.x;
    let chosenZ = this.resolveFlat.z;
    let chosenVx = this.resolveFlat.vx;
    let chosenVz = this.resolveFlat.vz;
    let steppedUp = false;
    let steppedY = prevY;

    // Quake-style dual-trace automatic step-up for curbs/ledges <= 0.38m
    if (
      (wasGrounded || this.velocity.y <= 0.4) &&
      this.resolveFlat.hitSteppable &&
      this.resolveFlat.bestStepY > prevY + COLLISION_SKIN &&
      this.resolveFlat.bestStepY <= prevY + MAX_STEP_HEIGHT
    ) {
      const candY = this.resolveFlat.bestStepY;
      // Verify vertical headroom above current position before stepping up
      if (this.hasVerticalClearance(prevX, prevY, prevZ, candY + height, colliders)) {
        this.resolveHorizontal(
          targetX,
          candY,
          targetZ,
          this.velocity.x,
          this.velocity.z,
          height,
          colliders,
          this.resolveStep,
        );

        const flatProgressSq =
          (this.resolveFlat.x - prevX) * (this.resolveFlat.x - prevX) +
          (this.resolveFlat.z - prevZ) * (this.resolveFlat.z - prevZ);
        const stepProgressSq =
          (this.resolveStep.x - prevX) * (this.resolveStep.x - prevX) +
          (this.resolveStep.z - prevZ) * (this.resolveStep.z - prevZ);

        // Accept step-up only if it advances further AND is physically supported on the ledge
        if (
          stepProgressSq > flatProgressSq + 1e-6 &&
          this.hasSupportAtHeight(
            this.resolveStep.x,
            this.resolveStep.z,
            candY,
            colliders,
          ) &&
          this.hasVerticalClearance(
            this.resolveStep.x,
            candY,
            this.resolveStep.z,
            candY + height,
            colliders,
          )
        ) {
          chosenX = this.resolveStep.x;
          chosenZ = this.resolveStep.z;
          chosenVx = this.resolveStep.vx;
          chosenVz = this.resolveStep.vz;
          steppedY = candY;
          steppedUp = true;
        }
      }
    }

    this.position.x = chosenX;
    this.position.z = chosenZ;
    this.velocity.x = chosenVx;
    this.velocity.z = chosenVz;

    if (steppedUp) {
      const stepDelta = steppedY - prevY;
      this.position.y = steppedY;
      this.stepSmoothOffset = Math.max(-MAX_STEP_HEIGHT, this.stepSmoothOffset - stepDelta);
    }

    // ── 2. Vertical Move + Floor/Ceiling & Surface Detection ─────────────────
    const preVertY = this.position.y;
    const preVertVy = this.velocity.y;
    let nextY = preVertY + preVertVy * subDt;

    const footRadius = PLAYER_RADIUS - FOOT_CHECK_INSET;
    const footRadiusSq = footRadius * footRadius;
    const snapMargin = wasGrounded && preVertVy <= 0 ? 0.055 : 0.004;

    let bestFloorY = -Infinity;
    let bestFloorArea = Infinity;
    let bestFloorSurface: SurfaceType = 'asphalt';
    let hitCeiling = false;

    for (let i = 0; i < colliders.length; i++) {
      const collider = colliders[i];
      if (collider.blocksMovement === false) continue;

      const box = collider.box;
      const min = box.min;
      const max = box.max;

      // 2D XZ circle-vs-AABB overlap test (slightly inset to ignore adjacent side walls)
      const cx =
        this.position.x < min.x
          ? min.x
          : this.position.x > max.x
            ? max.x
            : this.position.x;
      const cz =
        this.position.z < min.z
          ? min.z
          : this.position.z > max.z
            ? max.z
            : this.position.z;
      const dx = this.position.x - cx;
      const dz = this.position.z - cz;
      if (dx * dx + dz * dz >= footRadiusSq) continue;

      // Ceiling collision while ascending
      if (
        preVertVy > 0 &&
        preVertY + height <= min.y + 0.06 &&
        nextY + height > min.y
      ) {
        nextY = Math.min(nextY, min.y - height);
        hitCeiling = true;
      }

      // Floor collision / grounded support scan
      if (preVertVy <= 0) {
        const topY = max.y;
        const wasAboveTop = preVertY >= topY - 0.065;
        if (wasAboveTop && nextY <= topY + snapMargin) {
          const footprintArea = (max.x - min.x) * (max.z - min.z);
          if (
            topY > bestFloorY + 0.001 ||
            (Math.abs(topY - bestFloorY) <= 0.001 && footprintArea < bestFloorArea)
          ) {
            bestFloorY = topY;
            bestFloorArea = footprintArea;
            bestFloorSurface = collider.surface;
          }
        }
      }
    }

    if (hitCeiling) {
      this.velocity.y = 0;
    }

    // Hard world floor guarantee at y = 0 (never fall beneath ground plane)
    if (nextY <= (wasGrounded && preVertVy <= 0 ? 0.02 : 0) && bestFloorY < 0) {
      bestFloorY = 0;
      bestFloorSurface = 'asphalt';
    }

    let impactSpeed = 0;
    if (preVertVy <= 0 && bestFloorY > -Infinity && nextY <= bestFloorY + snapMargin) {
      if (!this.isGrounded && preVertVy < 0) {
        impactSpeed = -preVertVy;
      }
      this.position.y = Math.max(0, bestFloorY);
      this.velocity.y = 0;
      this.isGrounded = true;
      this.groundSurface = bestFloorSurface;
    } else {
      this.position.y = Math.max(0, nextY);
      if (this.position.y <= 0 && preVertVy <= 0) {
        if (!this.isGrounded && preVertVy < 0) {
          impactSpeed = -preVertVy;
        }
        this.position.y = 0;
        this.velocity.y = 0;
        this.isGrounded = true;
        this.groundSurface = 'asphalt';
      } else {
        this.isGrounded = false;
      }
    }

    return impactSpeed;
  }

  /**
   * 3-pass horizontal cylinder-vs-AABB separation with exact radial corner normals
   * for buttery-smooth corner sliding and zero snagging.
   */
  private resolveHorizontal(
    startX: number,
    y: number,
    startZ: number,
    startVx: number,
    startVz: number,
    height: number,
    colliders: WorldCollider[],
    out: HorizontalResolveResult,
  ): void {
    let x = startX;
    let z = startZ;
    let vx = startVx;
    let vz = startVz;
    let hitSteppable = false;
    let bestStepY = -Infinity;

    const r = PLAYER_RADIUS;
    const rSq = r * r;
    const minYBound = y + COLLISION_SKIN;
    const maxYBound = y + height - COLLISION_SKIN;

    for (let pass = 0; pass < COLLISION_PASSES; pass++) {
      let resolvedAny = false;

      for (let i = 0; i < colliders.length; i++) {
        const collider = colliders[i];
        if (collider.blocksMovement === false) continue;

        const box = collider.box;
        const min = box.min;
        const max = box.max;

        // Ignore colliders completely below feet or completely above head
        if (max.y <= minYBound || min.y >= maxYBound) continue;

        const cx = x < min.x ? min.x : x > max.x ? max.x : x;
        const cz = z < min.z ? min.z : z > max.z ? max.z : z;
        const dx = x - cx;
        const dz = z - cz;
        const distSq = dx * dx + dz * dz;

        if (distSq >= rSq) continue;

        resolvedAny = true;

        // Track candidate step-up height for curbs/ledges <= MAX_STEP_HEIGHT
        const stepDelta = max.y - y;
        if (stepDelta > COLLISION_SKIN && stepDelta <= MAX_STEP_HEIGHT) {
          hitSteppable = true;
          if (max.y > bestStepY) {
            bestStepY = max.y;
          }
        }

        let nx = 0;
        let nz = 0;
        let push = 0;

        if (distSq > 1e-10) {
          const dist = Math.sqrt(distSq);
          nx = dx / dist;
          nz = dz / dist;
          push = r - dist;
        } else {
          // Center inside box XZ footprint: eject along shallowest axis
          const dMinX = x - min.x;
          const dMaxX = max.x - x;
          const dMinZ = z - min.z;
          const dMaxZ = max.z - z;
          let minPen = dMinX;
          nx = -1;
          nz = 0;
          if (dMaxX < minPen) {
            minPen = dMaxX;
            nx = 1;
            nz = 0;
          }
          if (dMinZ < minPen) {
            minPen = dMinZ;
            nx = 0;
            nz = -1;
          }
          if (dMaxZ < minPen) {
            minPen = dMaxZ;
            nx = 0;
            nz = 1;
          }
          push = minPen + r;
        }

        x += nx * push;
        z += nz * push;

        // Slide velocity cleanly along obstacle tangent
        const vn = vx * nx + vz * nz;
        if (vn < 0) {
          vx -= vn * nx;
          vz -= vn * nz;
        }
      }

      if (!resolvedAny) break;
    }

    out.x = x;
    out.z = z;
    out.vx = vx;
    out.vz = vz;
    out.hitSteppable = hitSteppable;
    out.bestStepY = bestStepY;
  }

  private canStandAt(
    x: number,
    y: number,
    z: number,
    colliders: WorldCollider[],
  ): boolean {
    const checkTopY = y + STAND_HEIGHT;
    const checkBotY = y + this.currentColliderHeight - 0.02;
    const r = PLAYER_RADIUS - FOOT_CHECK_INSET;
    const rSq = r * r;

    for (let i = 0; i < colliders.length; i++) {
      const collider = colliders[i];
      if (collider.blocksMovement === false) continue;

      const box = collider.box;
      if (box.max.y <= checkBotY || box.min.y >= checkTopY) continue;

      const cx = x < box.min.x ? box.min.x : x > box.max.x ? box.max.x : x;
      const cz = z < box.min.z ? box.min.z : z > box.max.z ? box.max.z : z;
      const dx = x - cx;
      const dz = z - cz;
      if (dx * dx + dz * dz < rSq) {
        return false;
      }
    }
    return true;
  }

  private hasVerticalClearance(
    x: number,
    botY: number,
    z: number,
    topY: number,
    colliders: WorldCollider[],
  ): boolean {
    const r = PLAYER_RADIUS - FOOT_CHECK_INSET;
    const rSq = r * r;
    const minY = botY + COLLISION_SKIN;
    const maxY = topY - COLLISION_SKIN;

    for (let i = 0; i < colliders.length; i++) {
      const collider = colliders[i];
      if (collider.blocksMovement === false) continue;

      const box = collider.box;
      if (box.max.y <= minY || box.min.y >= maxY) continue;

      const cx = x < box.min.x ? box.min.x : x > box.max.x ? box.max.x : x;
      const cz = z < box.min.z ? box.min.z : z > box.max.z ? box.max.z : z;
      const dx = x - cx;
      const dz = z - cz;
      if (dx * dx + dz * dz < rSq) {
        return false;
      }
    }
    return true;
  }

  private hasSupportAtHeight(
    x: number,
    z: number,
    targetY: number,
    colliders: WorldCollider[],
  ): boolean {
    const r = PLAYER_RADIUS - FOOT_CHECK_INSET;
    const rSq = r * r;

    for (let i = 0; i < colliders.length; i++) {
      const collider = colliders[i];
      if (collider.blocksMovement === false) continue;

      const box = collider.box;
      if (Math.abs(box.max.y - targetY) > 0.025) continue;

      const cx = x < box.min.x ? box.min.x : x > box.max.x ? box.max.x : x;
      const cz = z < box.min.z ? box.min.z : z > box.max.z ? box.max.z : z;
      const dx = x - cx;
      const dz = z - cz;
      if (dx * dx + dz * dz < rSq) {
        return true;
      }
    }
    return false;
  }

  /**
   * Exact segment-vs-expanded-AABB sweep along camera-right to compute the maximum
   * safe lean fraction in [0, 1] that maintains >= LEAN_CLEARANCE_RADIUS (0.24m)
   * clearance from every blocking wall, doorway, or barrier.
   */
  private computeSafeLeanFraction(
    ox: number,
    oy: number,
    oz: number,
    dx: number,
    dz: number,
    colliders: WorldCollider[],
  ): number {
    const r = LEAN_CLEARANCE_RADIUS;
    let maxT = 1.0;

    for (let i = 0; i < colliders.length; i++) {
      const collider = colliders[i];
      if (collider.blocksMovement === false) continue;

      const box = collider.box;
      if (oy <= box.min.y - r || oy >= box.max.y + r) continue;

      const minX = box.min.x - r;
      const maxX = box.max.x + r;
      const minZ = box.min.z - r;
      const maxZ = box.max.z + r;

      // If starting already within clearance margin of this collider, only block leaning deeper into it
      if (ox >= minX && ox <= maxX && oz >= minZ && oz <= maxZ) {
        const cx = ox < box.min.x ? box.min.x : ox > box.max.x ? box.max.x : ox;
        const cz = oz < box.min.z ? box.min.z : oz > box.max.z ? box.max.z : oz;
        const toWallX = cx - ox;
        const toWallZ = cz - oz;
        const dotIntoWall = dx * toWallX + dz * toWallZ;
        if (dotIntoWall > 1e-6 || (toWallX === 0 && toWallZ === 0)) {
          return 0;
        }
        continue;
      }

      let tx0: number;
      let tx1: number;
      if (Math.abs(dx) < 1e-8) {
        if (ox < minX || ox > maxX) continue;
        tx0 = -Infinity;
        tx1 = Infinity;
      } else {
        const invDx = 1 / dx;
        const t1 = (minX - ox) * invDx;
        const t2 = (maxX - ox) * invDx;
        tx0 = t1 < t2 ? t1 : t2;
        tx1 = t1 < t2 ? t2 : t1;
      }

      let tz0: number;
      let tz1: number;
      if (Math.abs(dz) < 1e-8) {
        if (oz < minZ || oz > maxZ) continue;
        tz0 = -Infinity;
        tz1 = Infinity;
      } else {
        const invDz = 1 / dz;
        const t1 = (minZ - oz) * invDz;
        const t2 = (maxZ - oz) * invDz;
        tz0 = t1 < t2 ? t1 : t2;
        tz1 = t1 < t2 ? t2 : t1;
      }

      const tEnter = tx0 > tz0 ? tx0 : tz0;
      const tExit = tx1 < tz1 ? tx1 : tz1;

      if (tExit >= 0 && tEnter <= tExit && tEnter >= 0 && tEnter < maxT) {
        maxT = tEnter;
        if (maxT <= 0) return 0;
      }
    }

    return maxT;
  }

  // ── Camera Transform, Wall-Safe Lean, Head Bob, Breath Sway & Trauma ───────

  private updateCameraTransform(
    dt: number,
    colliders: WorldCollider[],
    audio: AudioEngine,
    isADS: boolean,
  ): void {
    // Smooth eye height transitions (1.62m standing, 1.04m crouch, 0.78m slide)
    let targetEyeHeight = STAND_EYE_HEIGHT;
    let eyeLerpRate = 11.5;

    if (!this.isAlive) {
      targetEyeHeight = DEAD_EYE_HEIGHT;
      eyeLerpRate = 6.0;
    } else if (this.stance === 'sliding') {
      targetEyeHeight = SLIDE_EYE_HEIGHT;
      eyeLerpRate = 19.0;
    } else if (this.stance === 'crouching') {
      targetEyeHeight = CROUCH_EYE_HEIGHT;
      eyeLerpRate = 13.5;
    }

    const eyeAlpha = 1 - Math.exp(-eyeLerpRate * dt);
    this.currentEyeHeight += (targetEyeHeight - this.currentEyeHeight) * eyeAlpha;

    // Stride-synchronized camera bob & footstep audio trigger
    const horizSpeed = Math.hypot(this.velocity.x, this.velocity.z);
    const shouldBob =
      this.isAlive &&
      this.isGrounded &&
      !this.isVaulting &&
      this.stance !== 'sliding' &&
      horizSpeed > 0.45;

    const targetBobBlend = shouldBob ? Math.min(1.0, horizSpeed / 2.2) : 0;
    this.bobBlend += (targetBobBlend - this.bobBlend) * (1 - Math.exp(-10.0 * dt));

    if (shouldBob) {
      const stepsPerSec = 0.8 + horizSpeed * 0.28;
      const prevPhase = this.bobPhase;
      this.bobPhase += dt * stepsPerSec * Math.PI;

      // Footplant occurs at bob vertical trough: phase = (k + 0.5) * PI
      const prevStepIdx = Math.floor((prevPhase + Math.PI * 0.5) / Math.PI);
      const nextStepIdx = Math.floor((this.bobPhase + Math.PI * 0.5) / Math.PI);
      if (nextStepIdx !== prevStepIdx && horizSpeed > 0.65) {
        audio.playFootstep(this.groundSurface, this.isSprinting);
      }
    }

    const adsBobScale = isADS ? 0.2 : 1.0;
    const stanceBobScale = this.isSprinting
      ? 1.55
      : this.stance === 'crouching'
        ? 0.65
        : 1.0;

    const bobAmpY = 0.022 * stanceBobScale * adsBobScale * this.bobBlend;
    const bobAmpX = 0.014 * stanceBobScale * adsBobScale * this.bobBlend;
    const bobAmpRoll = 0.0055 * stanceBobScale * adsBobScale * this.bobBlend;

    const bobOffsetY = Math.cos(this.bobPhase * 2) * bobAmpY;
    const bobOffsetX = Math.sin(this.bobPhase) * bobAmpX;
    const bobRoll = Math.sin(this.bobPhase) * bobAmpRoll;

    // Quadratic multi-axis trauma shake
    const shake = this.trauma * this.trauma;
    let shakePitch = 0;
    let shakeYaw = 0;
    let shakeRoll = 0;
    let shakePosX = 0;
    let shakePosY = 0;

    if (shake > 1e-5) {
      const t = this.elapsedTime * 34.0;
      shakePitch =
        shake *
        0.042 *
        (Math.sin(t * 1.13 + 0.7) * 0.65 + Math.sin(t * 2.71 + 1.9) * 0.35);
      shakeYaw =
        shake *
        0.036 *
        (Math.sin(t * 1.37 + 2.4) * 0.65 + Math.cos(t * 2.43 + 0.5) * 0.35);
      shakeRoll =
        shake *
        0.056 *
        (Math.sin(t * 0.97 + 4.1) * 0.65 + Math.sin(t * 2.19 + 3.2) * 0.35);
      shakePosX = shake * 0.014 * Math.sin(t * 1.83 + 1.1);
      shakePosY = shake * 0.014 * Math.cos(t * 2.11 + 2.7);
    }

    // Un-leaned eye anchor before applying wall-safe tactical lean
    const rightX = Math.cos(this.yaw);
    const rightZ = -Math.sin(this.yaw);
    const baseLateral = bobOffsetX + shakePosX;
    const baseEyeX = this.position.x + rightX * baseLateral;
    const baseEyeY =
      this.position.y +
      this.currentEyeHeight +
      this.vaultEyeOffset +
      this.stepSmoothOffset +
      this.landingDip +
      bobOffsetY +
      shakePosY;
    const baseEyeZ = this.position.z + rightZ * baseLateral;

    // Wall-collision safe Tactical Lean (Q = -1 left, E = +1 right, ±0.28m lateral, ∓7.2° roll)
    const rawLean = this.getLeanInput();
    const probeSign = rawLean !== 0 ? Math.sign(rawLean) : Math.sign(this.leanAmount);
    let safeMaxFrac = 1.0;
    if (probeSign !== 0) {
      safeMaxFrac = this.computeSafeLeanFraction(
        baseEyeX,
        baseEyeY,
        baseEyeZ,
        rightX * probeSign * LEAN_MAX_OFFSET,
        rightZ * probeSign * LEAN_MAX_OFFSET,
        colliders,
      );
    }

    const clampedTargetLean = rawLean * safeMaxFrac;
    const leanAlpha = 1 - Math.exp(-LEAN_SMOOTH_RATE * dt);
    this.leanAmount += (clampedTargetLean - this.leanAmount) * leanAlpha;
    if (rawLean === 0 && Math.abs(this.leanAmount) < 1e-4) {
      this.leanAmount = 0;
    }

    // Enforce instantaneous wall clearance when moving into cover while already leaning
    if (probeSign !== 0 && Math.sign(this.leanAmount) === probeSign) {
      const signedLimit = probeSign * safeMaxFrac;
      if (probeSign > 0 && this.leanAmount > signedLimit) {
        this.leanAmount = signedLimit;
      } else if (probeSign < 0 && this.leanAmount < signedLimit) {
        this.leanAmount = signedLimit;
      }
    }

    const leanLateral = this.leanAmount * LEAN_MAX_OFFSET;
    const leanRoll = -this.leanAmount * LEAN_MAX_ROLL_RAD;

    // Target roll: death / vault / slide / lean + subtle strafe lean
    const strafe = this.getMoveStrafe();
    let targetRoll = 0;
    if (!this.isAlive) {
      targetRoll = 0.24;
    } else if (this.isVaulting) {
      targetRoll = this.vaultRollOffset;
    } else if (this.stance === 'sliding') {
      targetRoll = this.slideRollSign * SLIDE_ROLL_RAD;
    } else {
      targetRoll = leanRoll - strafe * (isADS ? 0.005 : 0.015) + bobRoll;
    }
    this.roll += (targetRoll - this.roll) * (1 - Math.exp(-12.5 * dt));

    // Organic figure-8 ADS rifleman breathing sway (±0.0018 rad, dampened 85% while holding breath)
    let adsBreathPitch = 0;
    let adsBreathYaw = 0;
    if (this.adsBlend > 1e-4 && this.isAlive) {
      const bt = this.elapsedTime * 1.45;
      const stanceSteady = this.stance === 'crouching' ? 0.78 : 1.0;
      const swayAmp =
        ADS_SWAY_AMP_RAD *
        this.adsBlend *
        stanceSteady *
        (1.0 - BREATH_SWAY_DAMPEN * this.breathSteadyBlend);

      adsBreathYaw =
        swayAmp * (Math.sin(bt) * 0.72 + Math.sin(bt * 0.53 + 1.3) * 0.28);
      adsBreathPitch =
        swayAmp * (Math.sin(bt * 2.0 + 0.4) * 0.65 + Math.cos(bt * 0.87 + 0.8) * 0.35);
    }

    this.eyePosition.set(
      baseEyeX + rightX * leanLateral,
      baseEyeY,
      baseEyeZ + rightZ * leanLateral,
    );

    const finalPitch = THREE.MathUtils.clamp(
      this.pitch +
        this.recoilPitch +
        this.flinchPitch +
        shakePitch +
        adsBreathPitch +
        this.vaultPitchOffset,
      -MAX_RENDER_PITCH_RAD,
      MAX_RENDER_PITCH_RAD,
    );
    const finalYaw = this.yaw + this.recoilYaw + shakeYaw + adsBreathYaw;
    const finalRoll = this.roll + this.flinchRoll + shakeRoll;

    this.camera.rotation.order = 'YXZ';
    this.camera.position.copy(this.eyePosition);
    this.camera.rotation.set(finalPitch, finalYaw, finalRoll, 'YXZ');
  }

  private applyOverrideCamera(): void {
    this.camera.up.set(0, 1, 0);
    this.camera.rotation.order = 'YXZ';
    this.camera.position.copy(this.overridePos);
    this.camera.lookAt(this.overrideLookAt);
    this.camera.rotation.z = 0;

    this.yaw = this.camera.rotation.y;
    this.pitch = this.camera.rotation.x;
    this.roll = 0;

    this.eyePosition.copy(this.overridePos);
    this.position.set(
      this.overridePos.x,
      Math.max(0, this.overridePos.y - STAND_EYE_HEIGHT),
      this.overridePos.z,
    );
  }

  private syncAudioListener(audio: AudioEngine): void {
    this.camForward.set(0, 0, -1).applyQuaternion(this.camera.quaternion);
    this.camUp.set(0, 1, 0).applyQuaternion(this.camera.quaternion);
    audio.updateListener(this.camera.position, this.camForward, this.camUp);
  }
}
