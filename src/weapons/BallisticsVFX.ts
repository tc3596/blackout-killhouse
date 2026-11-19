import * as THREE from 'three';
import type { AudioEngine, EnemyFireEvent, HitResult, ShotEvent, SurfaceType } from '../types';

const MUZZLE_POOL_SIZE = 8;
const TRACER_POOL_SIZE = 48;
const SHELL_POOL_SIZE = 36;
const SPARK_POOL_SIZE = 140;
const PUFF_POOL_SIZE = 96;
const DECAL_RING_SIZE = 80;

const TRACER_SPEED = 260; // m/s
const DECAL_NORMAL_OFFSET = 0.006; // 6mm along surface normal: zero z-fighting
const GRAVITY = -9.81;

interface MuzzleFlashUnit {
  group: THREE.Group;
  starSprite: THREE.Sprite;
  starMat: THREE.SpriteMaterial;
  finsGroup: THREE.Group;
  finMat: THREE.MeshBasicMaterial;
  active: boolean;
  age: number;
  maxLife: number;
  baseScale: number;
  previewHold: boolean;
}

interface TracerUnit {
  mesh: THREE.Group;
  mat: THREE.MeshBasicMaterial;
  active: boolean;
  start: THREE.Vector3;
  end: THREE.Vector3;
  dir: THREE.Vector3;
  totalDist: number;
  traveled: number;
  speed: number;
  segmentLen: number;
  width: number;
  previewHold: boolean;
  previewTimer: number;
}

interface ShellCasingUnit {
  mesh: THREE.Mesh;
  active: boolean;
  vel: THREE.Vector3;
  angVel: THREE.Vector3;
  age: number;
  maxLife: number;
  bounces: number;
  settled: boolean;
  previewHold: boolean;
}

interface SparkUnit {
  mesh: THREE.Group;
  mat: THREE.MeshBasicMaterial;
  active: boolean;
  vel: THREE.Vector3;
  age: number;
  maxLife: number;
  gravityScale: number;
  drag: number;
  baseWidth: number;
  lengthMult: number;
  isAdditive: boolean;
  previewHold: boolean;
}

interface PuffUnit {
  sprite: THREE.Sprite;
  mat: THREE.SpriteMaterial;
  active: boolean;
  vel: THREE.Vector3;
  age: number;
  maxLife: number;
  startScale: number;
  endScale: number;
  startOpacity: number;
  rotSpeed: number;
  drag: number;
  buoyancy: number;
  previewHold: boolean;
}

interface DecalUnit {
  mesh: THREE.Mesh;
  active: boolean;
}

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function randRange(lo: number, hi: number): number {
  return lo + Math.random() * (hi - lo);
}

// =============================================================================
// PROCEDURAL CANVAS VFX TEXTURE GENERATORS
// =============================================================================
function createMuzzleStarTexture(): THREE.CanvasTexture {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const cx = size * 0.5;
  const cy = size * 0.5;
  ctx.clearRect(0, 0, size, size);

  // Tight, fast-falloff amber corona (radius 0.32 * size so flash never floods screen)
  const corona = ctx.createRadialGradient(cx, cy, 2, cx, cy, size * 0.32);
  corona.addColorStop(0.0, 'rgba(255, 248, 224, 0.96)');
  corona.addColorStop(0.24, 'rgba(255, 190, 88, 0.72)');
  corona.addColorStop(0.55, 'rgba(255, 108, 24, 0.24)');
  corona.addColorStop(1.0, 'rgba(180, 32, 0, 0.0)');
  ctx.fillStyle = corona;
  ctx.fillRect(0, 0, size, size);

  // Crisp, slender 6-petal tactical ported-compensator flame spikes
  ctx.save();
  ctx.translate(cx, cy);
  const spikeAngles = [0.02, 1.02, 2.12, Math.PI + 0.02, 4.18, 5.26];
  for (let i = 0; i < spikeAngles.length; i++) {
    ctx.save();
    ctx.rotate(spikeAngles[i]);
    const isPrimary = i === 0 || i === 3 || i === 1 || i === 4;
    const len = isPrimary ? size * 0.44 : size * 0.31;
    const halfW = isPrimary ? 5.2 : 3.8;
    const grad = ctx.createLinearGradient(0, 0, len, 0);
    grad.addColorStop(0.0, 'rgba(255, 252, 232, 0.98)');
    grad.addColorStop(0.26, 'rgba(255, 198, 86, 0.86)');
    grad.addColorStop(0.62, 'rgba(248, 106, 22, 0.38)');
    grad.addColorStop(1.0, 'rgba(220, 48, 4, 0.0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, -halfW);
    ctx.quadraticCurveTo(len * 0.38, -halfW * 0.65, len, 0);
    ctx.quadraticCurveTo(len * 0.38, halfW * 0.65, 0, halfW);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Compact incandescent core (r = 16 instead of oversized whiteout blob)
  const core = ctx.createRadialGradient(0, 0, 0, 0, 0, 16);
  core.addColorStop(0.0, 'rgba(255, 255, 248, 1.0)');
  core.addColorStop(0.45, 'rgba(255, 230, 155, 0.92)');
  core.addColorStop(1.0, 'rgba(255, 150, 40, 0.0)');
  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.arc(0, 0, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createMuzzleSidePlumeTexture(): THREE.CanvasTexture {
  const w = 128;
  const h = 256;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, w, h);

  // Crisp slender axial compensator flame jet (bright base at top y=0 -> tapered tip at bottom y=h)
  const cx = w * 0.5;
  const flameGrad = ctx.createLinearGradient(0, 8, 0, h * 0.92);
  flameGrad.addColorStop(0.0, 'rgba(255, 252, 232, 0.98)');
  flameGrad.addColorStop(0.2, 'rgba(255, 206, 98, 0.88)');
  flameGrad.addColorStop(0.55, 'rgba(250, 112, 24, 0.42)');
  flameGrad.addColorStop(1.0, 'rgba(195, 38, 4, 0.0)');

  ctx.fillStyle = flameGrad;
  ctx.beginPath();
  ctx.moveTo(cx, 6);
  ctx.quadraticCurveTo(cx + 26, 52, cx + 8, h * 0.78);
  ctx.lineTo(cx, h * 0.94);
  ctx.lineTo(cx - 8, h * 0.78);
  ctx.quadraticCurveTo(cx - 26, 52, cx, 6);
  ctx.closePath();
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createSmokePuffTexture(): THREE.CanvasTexture {
  const size = 128;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, size, size);

  const lobes: [number, number, number, number][] = [
    [64, 64, 52, 0.72],
    [48, 56, 36, 0.55],
    [80, 58, 34, 0.52],
    [62, 46, 34, 0.5],
    [66, 78, 36, 0.48],
    [52, 74, 28, 0.42],
  ];
  for (const [x, y, r, alpha] of lobes) {
    const g = ctx.createRadialGradient(x, y, r * 0.08, x, y, r);
    g.addColorStop(0.0, `rgba(255,255,255,${alpha})`);
    g.addColorStop(0.55, `rgba(235,235,235,${alpha * 0.45})`);
    g.addColorStop(1.0, 'rgba(220,220,220,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createTracerTexture(): THREE.CanvasTexture {
  const w = 32;
  const h = 128;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, w, h);

  // Bright leading head at top (v = 1) tapering smoothly into glowing tail (v = 0)
  const gY = ctx.createLinearGradient(0, 0, 0, h);
  gY.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
  gY.addColorStop(0.16, 'rgba(255, 245, 210, 0.92)');
  gY.addColorStop(0.55, 'rgba(255, 220, 150, 0.35)');
  gY.addColorStop(1.0, 'rgba(255, 180, 100, 0.0)');
  ctx.fillStyle = gY;
  ctx.fillRect(0, 0, w, h);

  ctx.globalCompositeOperation = 'destination-in';
  const gX = ctx.createLinearGradient(0, 0, w, 0);
  gX.addColorStop(0.0, 'rgba(255,255,255,0)');
  gX.addColorStop(0.35, 'rgba(255,255,255,0.6)');
  gX.addColorStop(0.5, 'rgba(255,255,255,1)');
  gX.addColorStop(0.65, 'rgba(255,255,255,0.6)');
  gX.addColorStop(1.0, 'rgba(255,255,255,0)');
  ctx.fillStyle = gX;
  ctx.fillRect(0, 0, w, h);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createBulletDecalTexture(style: 'concrete' | 'metal' | 'wood'): THREE.CanvasTexture {
  const size = 128;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const cx = size * 0.5;
  const cy = size * 0.5;
  ctx.clearRect(0, 0, size, size);

  if (style === 'concrete') {
    const soot = ctx.createRadialGradient(cx, cy, 10, cx, cy, 56);
    soot.addColorStop(0, 'rgba(12, 12, 14, 0.85)');
    soot.addColorStop(0.45, 'rgba(32, 30, 28, 0.45)');
    soot.addColorStop(1, 'rgba(32, 30, 28, 0)');
    ctx.fillStyle = soot;
    ctx.beginPath();
    ctx.arc(cx, cy, 56, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(155, 152, 146, 0.72)';
    ctx.beginPath();
    const pts = 14;
    for (let i = 0; i < pts; i++) {
      const a = (i / pts) * Math.PI * 2;
      const r = 20 + ((i * 19) % 13);
      const px = cx + Math.cos(a) * r;
      const py = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = 'rgba(14, 14, 16, 0.75)';
    ctx.lineWidth = 1.6;
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2 + 0.25;
      const len = 34 + (i % 3) * 10;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * 10, cy + Math.sin(a) * 10);
      ctx.lineTo(cx + Math.cos(a + 0.08) * (len * 0.55), cy + Math.sin(a + 0.08) * (len * 0.55));
      ctx.lineTo(cx + Math.cos(a) * len, cy + Math.sin(a) * len);
      ctx.stroke();
    }

    const hole = ctx.createRadialGradient(cx, cy, 2, cx, cy, 15);
    hole.addColorStop(0, 'rgba(4, 4, 6, 1)');
    hole.addColorStop(0.7, 'rgba(16, 16, 18, 0.96)');
    hole.addColorStop(1, 'rgba(26, 26, 28, 0)');
    ctx.fillStyle = hole;
    ctx.beginPath();
    ctx.arc(cx, cy, 15, 0, Math.PI * 2);
    ctx.fill();
  } else if (style === 'metal') {
    const burn = ctx.createRadialGradient(cx, cy, 8, cx, cy, 48);
    burn.addColorStop(0, 'rgba(10, 12, 16, 0.92)');
    burn.addColorStop(0.55, 'rgba(28, 30, 34, 0.45)');
    burn.addColorStop(1, 'rgba(20, 22, 26, 0)');
    ctx.fillStyle = burn;
    ctx.beginPath();
    ctx.arc(cx, cy, 48, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(218, 228, 240, 0.88)';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(cx, cy, 15, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = 'rgba(5, 6, 9, 0.98)';
    ctx.beginPath();
    ctx.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx.fill();
  } else {
    const scorch = ctx.createRadialGradient(cx, cy, 6, cx, cy, 42);
    scorch.addColorStop(0, 'rgba(18, 12, 8, 0.9)');
    scorch.addColorStop(1, 'rgba(28, 18, 10, 0)');
    ctx.fillStyle = scorch;
    ctx.beginPath();
    ctx.arc(cx, cy, 42, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(176, 128, 76, 0.82)';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(a);
      ctx.beginPath();
      ctx.moveTo(8, -3);
      ctx.lineTo(30 + (i % 3) * 7, 0);
      ctx.lineTo(8, 3);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    ctx.fillStyle = 'rgba(10, 7, 5, 0.98)';
    ctx.beginPath();
    ctx.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

// =============================================================================
// BALLISTICS VFX MANAGER (POOLED, ZERO PER-SHOT ALLOCATIONS)
// =============================================================================
export class BallisticsVFX {
  private readonly scene: THREE.Scene;
  private readonly root: THREE.Group;

  // Shared disposable resources
  private readonly textures: THREE.Texture[] = [];
  private readonly geometries: THREE.BufferGeometry[] = [];
  private readonly materials: THREE.Material[] = [];

  private readonly decalMaterials: Record<'concrete' | 'metal' | 'wood', THREE.MeshBasicMaterial>;

  // Pooled effect arrays
  private readonly muzzlePool: MuzzleFlashUnit[] = [];
  private readonly tracerPool: TracerUnit[] = [];
  private readonly shellPool: ShellCasingUnit[] = [];
  private readonly sparkPool: SparkUnit[] = [];
  private readonly puffPool: PuffUnit[] = [];
  private readonly decalRing: DecalUnit[] = [];
  private decalCursor = 0;

  // Dynamic Muzzle Flash PointLights (player + enemy)
  private readonly playerMuzzleLight: THREE.PointLight;
  private playerLightTimer = 0;
  private readonly playerLightDuration = 0.045;
  private readonly playerLightPeak = 2.1;
  private playerLightPreviewHold = 0;

  private readonly enemyMuzzleLight: THREE.PointLight;
  private enemyLightTimer = 0;
  private readonly enemyLightDuration = 0.045;

  // Lingering after-burst barrel smoke curl state
  private barrelSmokeTimer = 0;
  private barrelSmokeEmitAccum = 0;
  private readonly lastPlayerMuzzlePos = new THREE.Vector3();
  private readonly lastPlayerMuzzleDir = new THREE.Vector3(0, 0, -1);

  // Pre-allocated scratch math objects (zero allocations in update & spawn)
  private readonly tmpVecA = new THREE.Vector3();
  private readonly tmpVecB = new THREE.Vector3();
  private readonly tmpVecC = new THREE.Vector3();
  private readonly tmpRight = new THREE.Vector3();
  private readonly tmpUp = new THREE.Vector3();
  private readonly tmpNormal = new THREE.Vector3();
  private readonly tmpWorldUp = new THREE.Vector3(0, 1, 0);
  private readonly tmpForwardZ = new THREE.Vector3(0, 0, 1);
  private readonly tmpNegZ = new THREE.Vector3(0, 0, -1);
  private readonly tmpQuat = new THREE.Quaternion();
  private readonly tmpRollQuat = new THREE.Quaternion();

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.root = new THREE.Group();
    this.root.name = 'BallisticsVFXRoot';
    this.scene.add(this.root);

    // 1. Procedural Textures
    const muzzleStarTex = this.trackTex(createMuzzleStarTexture());
    const muzzlePlumeTex = this.trackTex(createMuzzleSidePlumeTexture());
    const smokeTex = this.trackTex(createSmokePuffTexture());
    const tracerTex = this.trackTex(createTracerTexture());
    const concreteDecalTex = this.trackTex(createBulletDecalTexture('concrete'));
    const metalDecalTex = this.trackTex(createBulletDecalTexture('metal'));
    const woodDecalTex = this.trackTex(createBulletDecalTexture('wood'));

    // 2. Shared Geometries
    // Tight compensator axial flame-jet fin geometry (bright base at z = 0, tip at z = -0.22)
    const finGeo = this.trackGeo(new THREE.PlaneGeometry(0.11, 0.22));
    finGeo.rotateX(Math.PI * 0.5);
    finGeo.translate(0, 0, -0.11);

    // Unit tracer crossed-plane geometry (head at z = 0, tail at z = -1)
    const tracerPlaneGeo = this.trackGeo(new THREE.PlaneGeometry(1, 1));
    tracerPlaneGeo.rotateX(Math.PI * 0.5);
    tracerPlaneGeo.translate(0, 0, -0.5);

    // Brass shell casing cylinder
    const shellGeo = this.trackGeo(new THREE.CylinderGeometry(0.0046, 0.0052, 0.022, 8));
    shellGeo.rotateX(Math.PI * 0.5);

    const shellMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xe6b554,
        metalness: 0.92,
        roughness: 0.2,
        envMapIntensity: 1.5,
      })
    );

    // Spark crossed streak geometry (aligned along +Z, unit length)
    const sparkGeo = this.trackGeo(new THREE.PlaneGeometry(1, 1));
    sparkGeo.rotateX(Math.PI * 0.5);

    // Decal unit quad facing +Z
    const decalGeo = this.trackGeo(new THREE.PlaneGeometry(1, 1));

    this.decalMaterials = {
      concrete: this.trackMat(
        new THREE.MeshBasicMaterial({
          map: concreteDecalTex,
          transparent: true,
          opacity: 0.92,
          depthWrite: false,
          polygonOffset: true,
          polygonOffsetFactor: -2,
          polygonOffsetUnits: -2,
        })
      ),
      metal: this.trackMat(
        new THREE.MeshBasicMaterial({
          map: metalDecalTex,
          transparent: true,
          opacity: 0.95,
          depthWrite: false,
          polygonOffset: true,
          polygonOffsetFactor: -2,
          polygonOffsetUnits: -2,
        })
      ),
      wood: this.trackMat(
        new THREE.MeshBasicMaterial({
          map: woodDecalTex,
          transparent: true,
          opacity: 0.92,
          depthWrite: false,
          polygonOffset: true,
          polygonOffsetFactor: -2,
          polygonOffsetUnits: -2,
        })
      ),
    };

    // 3. Dynamic Muzzle Lights (warm tungsten-amber illumination without screen whiteout)
    this.playerMuzzleLight = new THREE.PointLight(0xffa844, 0, 8.5, 2);
    this.root.add(this.playerMuzzleLight);

    this.enemyMuzzleLight = new THREE.PointLight(0xff9438, 0, 7.5, 2);
    this.root.add(this.enemyMuzzleLight);

    // 4. Allocate Muzzle Flash Pool (slot 0 reserved as deterministic QA preview slot!)
    for (let i = 0; i < MUZZLE_POOL_SIZE; i++) {
      const group = new THREE.Group();
      group.visible = false;

      // Balanced HDR amber-gold flame petals with compact hot center (no nuclear blowout)
      const starMat = this.trackMat(
        new THREE.SpriteMaterial({
          map: muzzleStarTex,
          color: new THREE.Color(1.55, 1.06, 0.46),
          transparent: true,
          opacity: 1,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          toneMapped: false,
        })
      );
      const starSprite = new THREE.Sprite(starMat);
      group.add(starSprite);

      const finMat = this.trackMat(
        new THREE.MeshBasicMaterial({
          map: muzzlePlumeTex,
          color: new THREE.Color(1.45, 0.88, 0.32),
          transparent: true,
          opacity: 0.92,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.DoubleSide,
          toneMapped: false,
        })
      );
      const finsGroup = new THREE.Group();
      const finA = new THREE.Mesh(finGeo, finMat);
      const finB = new THREE.Mesh(finGeo, finMat);
      finB.rotation.z = Math.PI * 0.5;
      finsGroup.add(finA, finB);
      group.add(finsGroup);

      this.root.add(group);
      this.muzzlePool.push({
        group,
        starSprite,
        starMat,
        finsGroup,
        finMat,
        active: false,
        age: 0,
        maxLife: 0.048,
        baseScale: 0.13,
        previewHold: false,
      });
    }

    // 5. Allocate Tracer Pool (slot 0 reserved for deterministic QA preview tracer)
    for (let i = 0; i < TRACER_POOL_SIZE; i++) {
      const mat = this.trackMat(
        new THREE.MeshBasicMaterial({
          map: tracerTex,
          color: new THREE.Color(2.0, 1.72, 1.05),
          transparent: true,
          opacity: 0.92,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.DoubleSide,
          toneMapped: false,
        })
      );
      const mesh = new THREE.Group();
      const pA = new THREE.Mesh(tracerPlaneGeo, mat);
      const pB = new THREE.Mesh(tracerPlaneGeo, mat);
      pB.rotation.z = Math.PI * 0.5;
      mesh.add(pA, pB);
      mesh.visible = false;
      this.root.add(mesh);

      this.tracerPool.push({
        mesh,
        mat,
        active: false,
        start: new THREE.Vector3(),
        end: new THREE.Vector3(),
        dir: new THREE.Vector3(),
        totalDist: 0,
        traveled: 0,
        speed: TRACER_SPEED,
        segmentLen: 3.2,
        width: 0.018,
        previewHold: false,
        previewTimer: 0,
      });
    }

    // 6. Allocate Brass Shell Casing Pool (slot 0 reserved for deterministic QA preview shell)
    for (let i = 0; i < SHELL_POOL_SIZE; i++) {
      const mesh = new THREE.Mesh(shellGeo, shellMat);
      mesh.visible = false;
      this.root.add(mesh);
      this.shellPool.push({
        mesh,
        active: false,
        vel: new THREE.Vector3(),
        angVel: new THREE.Vector3(),
        age: 0,
        maxLife: 4.0,
        bounces: 0,
        settled: false,
        previewHold: false,
      });
    }

    // 7. Allocate Spark / Debris Pool (3D velocity-aligned streaks)
    for (let i = 0; i < SPARK_POOL_SIZE; i++) {
      const mat = this.trackMat(
        new THREE.MeshBasicMaterial({
          map: tracerTex,
          color: new THREE.Color(2.2, 1.48, 0.58),
          transparent: true,
          opacity: 1,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.DoubleSide,
          toneMapped: false,
        })
      );
      const mesh = new THREE.Group();
      const sA = new THREE.Mesh(sparkGeo, mat);
      const sB = new THREE.Mesh(sparkGeo, mat);
      sB.rotation.z = Math.PI * 0.5;
      mesh.add(sA, sB);
      mesh.visible = false;
      this.root.add(mesh);

      this.sparkPool.push({
        mesh,
        mat,
        active: false,
        vel: new THREE.Vector3(),
        age: 0,
        maxLife: 0.3,
        gravityScale: 1,
        drag: 2.2,
        baseWidth: 0.01,
        lengthMult: 0.028,
        isAdditive: true,
        previewHold: false,
      });
    }

    // 8. Allocate Dust / Gunsmoke / Crimson Impact Puff Pool
    for (let i = 0; i < PUFF_POOL_SIZE; i++) {
      const mat = this.trackMat(
        new THREE.SpriteMaterial({
          map: smokeTex,
          color: 0xc2c8d0,
          transparent: true,
          opacity: 0.4,
          depthWrite: false,
        })
      );
      const sprite = new THREE.Sprite(mat);
      sprite.visible = false;
      this.root.add(sprite);

      this.puffPool.push({
        sprite,
        mat,
        active: false,
        vel: new THREE.Vector3(),
        age: 0,
        maxLife: 0.55,
        startScale: 0.12,
        endScale: 0.45,
        startOpacity: 0.4,
        rotSpeed: 0,
        drag: 3.5,
        buoyancy: 0.4,
        previewHold: false,
      });
    }

    // 9. Allocate Bullet-Hole Decal Ring Buffer (80 persistent decals)
    for (let i = 0; i < DECAL_RING_SIZE; i++) {
      const mesh = new THREE.Mesh(decalGeo, this.decalMaterials.concrete);
      mesh.visible = false;
      mesh.renderOrder = 2;
      this.root.add(mesh);
      this.decalRing.push({ mesh, active: false });
    }
  }

  private trackTex<T extends THREE.Texture>(t: T): T {
    this.textures.push(t);
    return t;
  }

  private trackGeo<T extends THREE.BufferGeometry>(g: T): T {
    this.geometries.push(g);
    return g;
  }

  private trackMat<T extends THREE.Material>(m: T): T {
    this.materials.push(m);
    return m;
  }

  // ===========================================================================
  // PUBLIC SPAWN API
  // ===========================================================================
  public spawnPlayerShot(shot: ShotEvent, hit: HitResult | null, audio?: AudioEngine): void {
    const isRifle = shot.weaponId === 'm4a1';

    // 1. Viewmodel-scaled Muzzle Flash (0.13 rifle / 0.095 pistol) + Dynamic Tungsten Light + Gunsmoke
    this.spawnMuzzleFlash(
      shot.muzzleWorldPos,
      shot.direction,
      isRifle ? 0.13 : 0.095,
      true,
      false
    );

    // 2. Fast Warm Pale-Gold Tracer from Muzzle -> Hit Point (or max range)
    if (hit && hit.hit) {
      this.tmpVecA.copy(hit.point);
    } else {
      this.tmpVecA.copy(shot.origin).addScaledVector(shot.direction, Math.min(shot.range, 95));
    }
    this.spawnTracer(shot.muzzleWorldPos, this.tmpVecA, true, false);

    // 3. Spinning Brass Shell Casing + Delayed Metallic Floor Clink
    this.spawnShellCasing(shot.ejectionWorldPos, shot.ejectionWorldDir);
    audio?.playShellClink(0.32);

    // 4. Arm lingering barrel heat/smoke curl for 0.45s after burst stops
    this.lastPlayerMuzzlePos.copy(shot.muzzleWorldPos);
    this.lastPlayerMuzzleDir.copy(shot.direction);
    this.barrelSmokeTimer = 0.45;
    this.barrelSmokeEmitAccum = 0.04;

    // 5. Surface-Specific Impact Burst + Persistent Bullet Hole Decal
    if (hit && hit.hit) {
      this.spawnImpact(hit.point, hit.normal, hit.surface);
    }
  }

  public spawnEnemyShot(
    ev: EnemyFireEvent,
    hitPoint: THREE.Vector3,
    hitNormal?: THREE.Vector3,
    surface?: SurfaceType
  ): void {
    this.tmpVecB.subVectors(hitPoint, ev.muzzlePos);
    const dist = this.tmpVecB.length();
    if (dist > 0.001) {
      this.tmpVecB.multiplyScalar(1 / dist);
    } else {
      this.tmpVecB.set(0, 0, -1);
    }

    // 1. Enemy World-Scale Muzzle Flash + Dynamic Light
    this.spawnMuzzleFlash(ev.muzzlePos, this.tmpVecB, 0.28, false, false);

    // 2. Vivid Amber-Red Enemy Tracer
    this.spawnTracer(ev.muzzlePos, hitPoint, false, false);

    // 3. Surface Impact (if not hitting player directly)
    if (!ev.hitPlayer && surface) {
      if (hitNormal && hitNormal.lengthSq() > 0.01) {
        this.tmpNormal.copy(hitNormal).normalize();
      } else {
        this.tmpNormal.copy(this.tmpVecB).negate();
      }
      this.spawnImpact(hitPoint, this.tmpNormal, surface);
    }
  }

  public spawnMuzzlePreview(muzzlePos: THREE.Vector3, dir: THREE.Vector3): void {
    this.tmpVecB.copy(dir).normalize();

    // Clear any previously held preview sparks/puffs so repeated calls NEVER stack additive glow!
    for (let i = 0; i < this.sparkPool.length; i++) {
      if (this.sparkPool[i].previewHold) {
        this.sparkPool[i].active = false;
        this.sparkPool[i].previewHold = false;
        this.sparkPool[i].mesh.visible = false;
      }
    }
    for (let i = 0; i < this.puffPool.length; i++) {
      if (this.puffPool[i].previewHold) {
        this.puffPool[i].active = false;
        this.puffPool[i].previewHold = false;
        this.puffPool[i].sprite.visible = false;
      }
    }

    // Overwrite dedicated deterministic preview slot 0 (zero stacking!)
    this.spawnMuzzleFlash(muzzlePos, this.tmpVecB, 0.13, true, true);
    this.playerMuzzleLight.position.copy(muzzlePos).addScaledVector(this.tmpVecB, 0.45);
    this.playerMuzzleLight.intensity = this.playerLightPeak;
    this.playerLightPreviewHold = 1.6;

    // Overwrite dedicated deterministic preview tracer slot 0
    this.tmpVecA.copy(muzzlePos).addScaledVector(this.tmpVecB, 0.18);
    this.tmpVecC.copy(muzzlePos).addScaledVector(this.tmpVecB, 11.5);
    this.spawnTracer(this.tmpVecA, this.tmpVecC, true, true);

    // Derive clean orthonormal frame (tmpRight, tmpUp) around firing dir for brass shell & gunsmoke
    this.tmpRight.crossVectors(this.tmpVecB, this.tmpWorldUp);
    if (this.tmpRight.lengthSq() < 0.0001) {
      this.tmpRight.set(1, 0, 0);
    } else {
      this.tmpRight.normalize();
    }
    this.tmpUp.crossVectors(this.tmpRight, this.tmpVecB).normalize();

    // Clearly readable spinning golden brass shell casing arcing out right ejection port (dedicated slot 0!)
    const previewShell = this.shellPool[0];
    previewShell.active = true;
    previewShell.previewHold = true;
    previewShell.age = 0;
    previewShell.maxLife = 1.6;
    previewShell.settled = false;
    previewShell.bounces = 0;
    previewShell.vel.set(0, 0, 0);
    previewShell.angVel.set(0, 0, 0);
    previewShell.mesh.position
      .copy(muzzlePos)
      .addScaledVector(this.tmpVecB, -0.145)
      .addScaledVector(this.tmpRight, 0.072)
      .addScaledVector(this.tmpUp, 0.036);
    previewShell.mesh.rotation.set(0.62, 0.45, 1.18);
    previewShell.mesh.scale.setScalar(0.54);
    previewShell.mesh.visible = true;

    // Crisp deterministic compensator sparks radiating lightly ahead of muzzle
    const sparkOffsets: [number, number, number, number][] = [
      [0.24, 0.055, 0.035, 6.2],
      [0.36, -0.048, 0.028, 7.1],
      [0.52, 0.085, -0.022, 7.8],
      [0.72, -0.062, -0.042, 8.2],
      [0.95, 0.032, 0.068, 8.6],
      [1.18, -0.025, 0.045, 7.4],
    ];
    for (let i = 0; i < sparkOffsets.length; i++) {
      const spark = this.acquireSpark();
      if (!spark) break;
      const [fwd, ox, oy, spd] = sparkOffsets[i];
      spark.active = true;
      spark.age = 0;
      spark.maxLife = 1.6;
      spark.previewHold = true;
      spark.gravityScale = 0.4;
      spark.drag = 1.5;
      spark.baseWidth = 0.0065;
      spark.lengthMult = 0.015;
      spark.isAdditive = true;
      spark.mat.blending = THREE.AdditiveBlending;
      spark.mat.toneMapped = false;
      spark.mat.color.setRGB(1.9, 1.28, 0.52);
      spark.mat.opacity = 0.9;

      spark.vel
        .copy(this.tmpVecB)
        .multiplyScalar(spd)
        .addScaledVector(this.tmpRight, ox * 16)
        .addScaledVector(this.tmpUp, oy * 16);
      spark.mesh.position
        .copy(muzzlePos)
        .addScaledVector(this.tmpVecB, fwd)
        .addScaledVector(this.tmpRight, ox)
        .addScaledVector(this.tmpUp, oy);
      this.orientSparkMesh(spark);
      spark.mesh.visible = true;
    }

    // Crisp downrange cover/target impact shower (warm sparks + concrete dust puffs along firing line)
    this.tmpVecC.copy(muzzlePos).addScaledVector(this.tmpVecB, 7.8);
    const impactSparks: [number, number, number][] = [
      [0.24, 0.32, 6.5],
      [-0.28, 0.25, 7.2],
      [0.36, -0.08, 6.8],
      [-0.22, 0.42, 7.6],
      [0.14, 0.48, 8.0],
      [-0.38, 0.12, 6.4],
      [0.3, 0.18, 7.4],
      [-0.12, -0.18, 5.8],
    ];
    for (let i = 0; i < impactSparks.length; i++) {
      const spark = this.acquireSpark();
      if (!spark) break;
      const [sx, sy, spd] = impactSparks[i];
      spark.active = true;
      spark.age = 0;
      spark.maxLife = 1.6;
      spark.previewHold = true;
      spark.gravityScale = 1.0;
      spark.drag = 1.8;
      spark.baseWidth = 0.014;
      spark.lengthMult = 0.036;
      spark.isAdditive = true;
      spark.mat.blending = THREE.AdditiveBlending;
      spark.mat.toneMapped = false;
      spark.mat.color.setRGB(2.4, 1.52, 0.58);
      spark.mat.opacity = 0.95;

      spark.vel
        .copy(this.tmpVecB)
        .multiplyScalar(-spd * 0.45)
        .addScaledVector(this.tmpRight, sx * spd * 1.4)
        .addScaledVector(this.tmpUp, sy * spd * 1.4);
      spark.mesh.position
        .copy(this.tmpVecC)
        .addScaledVector(this.tmpRight, sx * 0.65)
        .addScaledVector(this.tmpUp, sy * 0.65);
      this.orientSparkMesh(spark);
      spark.mesh.visible = true;
    }

    // Impact dust puffs rising cleanly at downrange hit point
    const impactDust: [number, number, number, number][] = [
      [0.0, 0.08, 0.52, 0.34],
      [-0.22, 0.24, 0.68, 0.24],
    ];
    for (let i = 0; i < impactDust.length; i++) {
      const puff = this.acquirePuff();
      if (!puff) break;
      const [dx, dy, sc, op] = impactDust[i];
      puff.active = true;
      puff.age = 0.1;
      puff.maxLife = 1.6;
      puff.previewHold = true;
      puff.startScale = sc;
      puff.endScale = sc;
      puff.startOpacity = op;
      puff.vel.set(0, 0.3, 0);
      puff.drag = 2.5;
      puff.buoyancy = 0.25;
      puff.rotSpeed = 0.3;
      puff.mat.color.setHex(0xc4c9d0);
      puff.mat.opacity = op;
      puff.mat.rotation = 0.6 + i * 1.5;
      puff.sprite.position
        .copy(this.tmpVecC)
        .addScaledVector(this.tmpRight, dx)
        .addScaledVector(this.tmpUp, dy);
      puff.sprite.scale.setScalar(sc);
      puff.sprite.visible = true;
    }

    // Delicate curling translucent gunsmoke wisps rising softly off the hot compensator
    const barrelWisps: [number, number, number, number, number][] = [
      [0.14, 0.042, 0.01, 0.14, 0.2],
      [0.24, 0.095, 0.025, 0.22, 0.13],
    ];
    for (let i = 0; i < barrelWisps.length; i++) {
      const puff = this.acquirePuff();
      if (!puff) break;
      const [fwd, upOff, rightOff, sc, op] = barrelWisps[i];
      puff.active = true;
      puff.age = 0.1;
      puff.maxLife = 1.6;
      puff.previewHold = true;
      puff.startScale = sc;
      puff.endScale = sc * 1.4;
      puff.startOpacity = op;
      puff.vel.set(0.04, 0.28, 0);
      puff.drag = 2.0;
      puff.buoyancy = 0.22;
      puff.rotSpeed = 0.4;
      puff.mat.color.setHex(0xbcc6d4);
      puff.mat.opacity = op;
      puff.mat.rotation = 0.8 + i * 1.1;
      puff.sprite.position
        .copy(muzzlePos)
        .addScaledVector(this.tmpVecB, fwd)
        .addScaledVector(this.tmpUp, upOff)
        .addScaledVector(this.tmpRight, rightOff);
      puff.sprite.scale.setScalar(sc);
      puff.sprite.visible = true;
    }
  }

  // ===========================================================================
  // INTERNAL POOLED SPAWNERS
  // ===========================================================================
  private spawnMuzzleFlash(
    pos: THREE.Vector3,
    dir: THREE.Vector3,
    scale: number,
    isPlayer: boolean,
    previewHold: boolean
  ): void {
    let unit: MuzzleFlashUnit;
    if (previewHold) {
      // Dedicated deterministic preview slot 0 (never stacks!)
      unit = this.muzzlePool[0];
    } else {
      // Gameplay shots cycle slots 1..MUZZLE_POOL_SIZE-1 so slot 0 never collides with preview
      unit = this.muzzlePool[1];
      let oldestAge = -1;
      for (let i = 1; i < this.muzzlePool.length; i++) {
        const candidate = this.muzzlePool[i];
        if (!candidate.active) {
          unit = candidate;
          break;
        }
        if (candidate.age > oldestAge) {
          oldestAge = candidate.age;
          unit = candidate;
        }
      }
    }

    unit.active = true;
    unit.age = 0;
    unit.maxLife = previewHold ? 1.6 : 0.048;
    unit.baseScale = previewHold ? scale : scale * randRange(0.9, 1.12);
    unit.previewHold = previewHold;

    unit.group.position.copy(pos);
    this.tmpQuat.setFromUnitVectors(this.tmpNegZ, dir);
    unit.group.quaternion.copy(this.tmpQuat);

    // Deterministic clean star orientation in preview; random spin during live firing
    unit.starMat.rotation = previewHold ? 0.35 : Math.random() * Math.PI * 2;
    unit.starMat.opacity = 1.0;
    unit.starSprite.scale.setScalar(unit.baseScale);

    // Tight axial compensator flame fins scaled to 1.35× baseScale (never screen-filling!)
    unit.finsGroup.rotation.z = previewHold ? 0.42 : Math.random() * Math.PI;
    unit.finsGroup.scale.setScalar(unit.baseScale * 1.35);
    unit.finMat.opacity = 0.9;
    unit.group.visible = true;

    // Trigger dynamic PointLight (offset +0.45m forward along firing dir so barrel & barriers get warm rim light without bleaching upper receiver!)
    if (isPlayer) {
      this.playerMuzzleLight.position.copy(pos).addScaledVector(dir, 0.45);
      this.playerMuzzleLight.intensity = this.playerLightPeak;
      this.playerLightTimer = this.playerLightDuration;
    } else {
      this.enemyMuzzleLight.position.copy(pos).addScaledVector(dir, 0.25);
      this.enemyMuzzleLight.intensity = 3.8;
      this.enemyLightTimer = this.enemyLightDuration;
    }

    // Spawn 1–2 rising muzzle gunsmoke wisps during live gameplay shots
    if (!previewHold) {
      const smokeCount = isPlayer ? 2 : 1;
      for (let s = 0; s < smokeCount; s++) {
        const puff = this.acquirePuff();
        if (!puff) break;
        puff.active = true;
        puff.age = 0;
        puff.maxLife = randRange(0.36, 0.58);
        puff.previewHold = false;
        puff.startScale = isPlayer ? 0.055 : 0.13;
        puff.endScale = isPlayer ? 0.22 : 0.42;
        puff.startOpacity = isPlayer ? 0.18 : 0.24;
        puff.drag = 4.2;
        puff.buoyancy = 0.52;
        puff.rotSpeed = randRange(-1.8, 1.8);
        puff.mat.color.setHex(0xc4cdd8);
        puff.mat.opacity = puff.startOpacity;
        puff.mat.rotation = Math.random() * Math.PI * 2;
        puff.sprite.position.copy(pos).addScaledVector(dir, 0.05 + s * 0.07);
        puff.vel
          .copy(dir)
          .multiplyScalar(randRange(0.45, 1.1))
          .add(
            this.tmpVecC.set(randRange(-0.16, 0.16), randRange(0.12, 0.28), randRange(-0.16, 0.16))
          );
        puff.sprite.scale.setScalar(puff.startScale);
        puff.sprite.visible = true;
      }
    }
  }

  private spawnTracer(
    start: THREE.Vector3,
    end: THREE.Vector3,
    isPlayer: boolean,
    previewHold: boolean
  ): void {
    let unit: TracerUnit;
    if (previewHold) {
      // Dedicated deterministic preview tracer slot 0
      unit = this.tracerPool[0];
    } else {
      unit = this.tracerPool[1];
      let bestProgress = -1;
      for (let i = 1; i < this.tracerPool.length; i++) {
        const c = this.tracerPool[i];
        if (!c.active) {
          unit = c;
          break;
        }
        if (c.traveled > bestProgress) {
          bestProgress = c.traveled;
          unit = c;
        }
      }
    }

    unit.start.copy(start);
    unit.end.copy(end);
    unit.dir.subVectors(end, start);
    const dist = unit.dir.length();
    if (dist < 0.25) return;
    unit.dir.multiplyScalar(1 / dist);

    unit.active = true;
    unit.totalDist = dist;
    unit.traveled = previewHold ? Math.min(dist * 0.72, 6.2) : 0.45;
    unit.speed = isPlayer ? TRACER_SPEED : TRACER_SPEED * 0.85;
    unit.segmentLen = previewHold ? 5.2 : isPlayer ? 3.2 : 4.0;
    unit.width = isPlayer ? 0.017 : 0.028;
    unit.previewHold = previewHold;
    unit.previewTimer = previewHold ? 1.6 : 0;

    if (isPlayer) {
      // Crisp warm pale-gold supersonic round
      unit.mat.color.setRGB(1.95, 1.68, 0.98);
      unit.mat.opacity = 0.9;
    } else {
      // Vivid amber-red hostile round
      unit.mat.color.setRGB(2.6, 0.66, 0.24);
      unit.mat.opacity = 0.95;
    }

    this.tmpQuat.setFromUnitVectors(this.tmpForwardZ, unit.dir);
    unit.mesh.quaternion.copy(this.tmpQuat);
    this.updateTracerGeometryTransform(unit);
    unit.mesh.visible = true;
  }

  private updateTracerGeometryTransform(unit: TracerUnit): void {
    const headDist = Math.min(unit.traveled, unit.totalDist);
    const tailDist = Math.max(0, unit.traveled - unit.segmentLen);
    const visibleLen = headDist - tailDist;
    if (visibleLen <= 0.02) {
      unit.mesh.visible = false;
      return;
    }
    unit.mesh.position.copy(unit.start).addScaledVector(unit.dir, headDist);
    unit.mesh.scale.set(unit.width, unit.width, visibleLen);
    unit.mesh.visible = true;
  }

  private spawnShellCasing(pos: THREE.Vector3, dir: THREE.Vector3): void {
    // Gameplay shells cycle slots 1..SHELL_POOL_SIZE-1 so slot 0 remains clean for preview
    let unit = this.shellPool[1];
    let oldest = -1;
    for (let i = 1; i < this.shellPool.length; i++) {
      const c = this.shellPool[i];
      if (!c.active) {
        unit = c;
        break;
      }
      if (c.age > oldest) {
        oldest = c.age;
        unit = c;
      }
    }

    unit.active = true;
    unit.previewHold = false;
    unit.age = 0;
    unit.maxLife = randRange(3.2, 4.4);
    unit.bounces = 0;
    unit.settled = false;

    unit.mesh.position.copy(pos);
    unit.mesh.rotation.set(randRange(0, 6.28), randRange(0, 6.28), randRange(0, 6.28));
    unit.mesh.scale.setScalar(1);
    unit.mesh.visible = true;

    const speed = randRange(2.4, 3.4);
    unit.vel
      .copy(dir)
      .multiplyScalar(speed)
      .add(
        this.tmpVecC.set(randRange(-0.35, 0.35), randRange(0.25, 0.75), randRange(-0.35, 0.35))
      );
    unit.angVel.set(randRange(-28, 28), randRange(-26, 26), randRange(-28, 28));
  }

  private spawnImpact(point: THREE.Vector3, normal: THREE.Vector3, surface: SurfaceType): void {
    this.tmpNormal.copy(normal).normalize();

    if (surface === 'metal') {
      this.spawnSparkBurst(point, this.tmpNormal, 16, {
        r: 2.4,
        g: 1.55,
        b: 0.62,
        speedMin: 3.8,
        speedMax: 10.5,
        spread: 0.95,
        lifeMin: 0.18,
        lifeMax: 0.44,
        gravity: 1.15,
        width: 0.012,
        lengthMult: 0.032,
        additive: true,
      });
      this.spawnPuffBurst(point, this.tmpNormal, 2, {
        color: 0x9aa2ae,
        startScale: 0.08,
        endScale: 0.36,
        opacity: 0.28,
        lifeMin: 0.25,
        lifeMax: 0.45,
        speedMin: 0.4,
        speedMax: 1.2,
        buoyancy: 0.6,
      });
      this.spawnDecal(point, this.tmpNormal, 'metal', randRange(0.065, 0.095));
    } else if (surface === 'concrete' || surface === 'asphalt') {
      this.spawnPuffBurst(point, this.tmpNormal, 4, {
        color: surface === 'asphalt' ? 0x6c7078 : 0xb8bcc2,
        startScale: 0.11,
        endScale: 0.56,
        opacity: 0.48,
        lifeMin: 0.42,
        lifeMax: 0.75,
        speedMin: 0.55,
        speedMax: 1.9,
        buoyancy: 0.45,
      });
      this.spawnSparkBurst(point, this.tmpNormal, 7, {
        r: 2.0,
        g: 1.38,
        b: 0.62,
        speedMin: 2.4,
        speedMax: 6.8,
        spread: 0.88,
        lifeMin: 0.12,
        lifeMax: 0.28,
        gravity: 1.35,
        width: 0.01,
        lengthMult: 0.024,
        additive: true,
      });
      this.spawnSparkBurst(point, this.tmpNormal, 5, {
        r: 0.28,
        g: 0.27,
        b: 0.26,
        speedMin: 1.8,
        speedMax: 5.2,
        spread: 0.95,
        lifeMin: 0.2,
        lifeMax: 0.42,
        gravity: 1.5,
        width: 0.018,
        lengthMult: 0.012,
        additive: false,
      });
      this.spawnDecal(point, this.tmpNormal, 'concrete', randRange(0.095, 0.145));
    } else if (surface === 'wood') {
      this.spawnSparkBurst(point, this.tmpNormal, 9, {
        r: 0.85,
        g: 0.58,
        b: 0.3,
        speedMin: 2.2,
        speedMax: 6.4,
        spread: 0.92,
        lifeMin: 0.22,
        lifeMax: 0.46,
        gravity: 1.25,
        width: 0.015,
        lengthMult: 0.024,
        additive: false,
      });
      this.spawnPuffBurst(point, this.tmpNormal, 3, {
        color: 0xb99468,
        startScale: 0.09,
        endScale: 0.42,
        opacity: 0.42,
        lifeMin: 0.35,
        lifeMax: 0.62,
        speedMin: 0.45,
        speedMax: 1.5,
        buoyancy: 0.3,
      });
      this.spawnDecal(point, this.tmpNormal, 'wood', randRange(0.085, 0.125));
    } else {
      // Flesh: crisp crimson impact spray particles for immediate visual hit confirmation
      this.spawnSparkBurst(point, this.tmpNormal, 11, {
        r: 0.92,
        g: 0.08,
        b: 0.11,
        speedMin: 2.2,
        speedMax: 6.2,
        spread: 0.98,
        lifeMin: 0.16,
        lifeMax: 0.34,
        gravity: 1.3,
        width: 0.02,
        lengthMult: 0.028,
        additive: false,
      });
      this.spawnPuffBurst(point, this.tmpNormal, 5, {
        color: 0xa41019,
        startScale: 0.1,
        endScale: 0.44,
        opacity: 0.65,
        lifeMin: 0.24,
        lifeMax: 0.44,
        speedMin: 0.6,
        speedMax: 2.2,
        buoyancy: -0.2,
      });
    }
  }

  private spawnSparkBurst(
    origin: THREE.Vector3,
    normal: THREE.Vector3,
    count: number,
    cfg: {
      r: number;
      g: number;
      b: number;
      speedMin: number;
      speedMax: number;
      spread: number;
      lifeMin: number;
      lifeMax: number;
      gravity: number;
      width: number;
      lengthMult: number;
      additive: boolean;
    }
  ): void {
    for (let i = 0; i < count; i++) {
      const spark = this.acquireSpark();
      if (!spark) break;
      spark.active = true;
      spark.age = 0;
      spark.maxLife = randRange(cfg.lifeMin, cfg.lifeMax);
      spark.gravityScale = cfg.gravity;
      spark.drag = cfg.additive ? 1.8 : 2.6;
      spark.baseWidth = cfg.width * randRange(0.8, 1.3);
      spark.lengthMult = cfg.lengthMult;
      spark.isAdditive = cfg.additive;
      spark.previewHold = false;

      spark.mat.blending = cfg.additive ? THREE.AdditiveBlending : THREE.NormalBlending;
      spark.mat.toneMapped = !cfg.additive;
      spark.mat.color.setRGB(cfg.r, cfg.g, cfg.b);
      spark.mat.opacity = 1.0;

      spark.vel
        .set(randRange(-1, 1), randRange(-1, 1), randRange(-1, 1))
        .normalize()
        .multiplyScalar(cfg.spread)
        .add(normal)
        .normalize()
        .multiplyScalar(randRange(cfg.speedMin, cfg.speedMax));

      spark.mesh.position.copy(origin).addScaledVector(normal, 0.018);
      this.orientSparkMesh(spark);
      spark.mesh.visible = true;
    }
  }

  private spawnPuffBurst(
    origin: THREE.Vector3,
    normal: THREE.Vector3,
    count: number,
    cfg: {
      color: number;
      startScale: number;
      endScale: number;
      opacity: number;
      lifeMin: number;
      lifeMax: number;
      speedMin: number;
      speedMax: number;
      buoyancy: number;
    }
  ): void {
    for (let i = 0; i < count; i++) {
      const puff = this.acquirePuff();
      if (!puff) break;
      puff.active = true;
      puff.age = 0;
      puff.maxLife = randRange(cfg.lifeMin, cfg.lifeMax);
      puff.previewHold = false;
      puff.startScale = cfg.startScale * randRange(0.85, 1.2);
      puff.endScale = cfg.endScale * randRange(0.85, 1.25);
      puff.startOpacity = cfg.opacity * randRange(0.85, 1.15);
      puff.rotSpeed = randRange(-1.8, 1.8);
      puff.drag = 4.2;
      puff.buoyancy = cfg.buoyancy;

      puff.mat.color.setHex(cfg.color);
      puff.mat.opacity = puff.startOpacity;
      puff.mat.rotation = Math.random() * Math.PI * 2;

      puff.vel
        .set(randRange(-0.85, 0.85), randRange(-0.5, 0.9), randRange(-0.85, 0.85))
        .add(normal)
        .normalize()
        .multiplyScalar(randRange(cfg.speedMin, cfg.speedMax));

      puff.sprite.position.copy(origin).addScaledVector(normal, 0.035);
      puff.sprite.scale.setScalar(puff.startScale);
      puff.sprite.visible = true;
    }
  }

  private spawnDecal(
    point: THREE.Vector3,
    normal: THREE.Vector3,
    kind: 'concrete' | 'metal' | 'wood',
    size: number
  ): void {
    const slot = this.decalRing[this.decalCursor];
    this.decalCursor = (this.decalCursor + 1) % DECAL_RING_SIZE;

    slot.active = true;
    slot.mesh.material = this.decalMaterials[kind];
    slot.mesh.position.copy(point).addScaledVector(normal, DECAL_NORMAL_OFFSET);

    this.tmpQuat.setFromUnitVectors(this.tmpForwardZ, normal);
    this.tmpRollQuat.setFromAxisAngle(normal, Math.random() * Math.PI * 2);
    slot.mesh.quaternion.copy(this.tmpRollQuat).multiply(this.tmpQuat);
    slot.mesh.scale.set(size, size, 1);
    slot.mesh.visible = true;
  }

  private acquireSpark(): SparkUnit | null {
    let oldest = this.sparkPool[0];
    let oldestRatio = -1;
    for (let i = 0; i < this.sparkPool.length; i++) {
      const c = this.sparkPool[i];
      if (!c.active) return c;
      if (!c.previewHold) {
        const ratio = c.age / c.maxLife;
        if (ratio > oldestRatio) {
          oldestRatio = ratio;
          oldest = c;
        }
      }
    }
    return oldest;
  }

  private acquirePuff(): PuffUnit | null {
    let oldest = this.puffPool[0];
    let oldestRatio = -1;
    for (let i = 0; i < this.puffPool.length; i++) {
      const c = this.puffPool[i];
      if (!c.active) return c;
      if (!c.previewHold) {
        const ratio = c.age / c.maxLife;
        if (ratio > oldestRatio) {
          oldestRatio = ratio;
          oldest = c;
        }
      }
    }
    return oldest;
  }

  private orientSparkMesh(spark: SparkUnit): void {
    const speed = spark.vel.length();
    if (speed > 0.05) {
      this.tmpVecC.copy(spark.vel).multiplyScalar(1 / speed);
      this.tmpQuat.setFromUnitVectors(this.tmpForwardZ, this.tmpVecC);
      spark.mesh.quaternion.copy(this.tmpQuat);
    }
    const len = clamp(speed * spark.lengthMult, spark.baseWidth * 1.4, 0.36);
    spark.mesh.scale.set(spark.baseWidth, spark.baseWidth, len);
  }

  // ===========================================================================
  // FRAME UPDATE (Zero heap allocations!)
  // ===========================================================================
  public update(dt: number): void {
    const safeDt = Math.min(dt, 0.05);

    // 1. Dynamic Muzzle PointLights
    if (this.playerLightPreviewHold > 0) {
      this.playerLightPreviewHold = Math.max(0, this.playerLightPreviewHold - safeDt);
      if (this.playerLightPreviewHold === 0) {
        this.playerMuzzleLight.intensity = 0;
      }
    } else if (this.playerLightTimer > 0) {
      this.playerLightTimer = Math.max(0, this.playerLightTimer - safeDt);
      const t = this.playerLightTimer / this.playerLightDuration;
      this.playerMuzzleLight.intensity = this.playerLightPeak * t * t;
    } else if (this.playerMuzzleLight.intensity !== 0) {
      this.playerMuzzleLight.intensity = 0;
    }

    if (this.enemyLightTimer > 0) {
      this.enemyLightTimer = Math.max(0, this.enemyLightTimer - safeDt);
      const t = this.enemyLightTimer / this.enemyLightDuration;
      this.enemyMuzzleLight.intensity = 3.8 * t * t;
    } else if (this.enemyMuzzleLight.intensity !== 0) {
      this.enemyMuzzleLight.intensity = 0;
    }

    // 2. Muzzle Flashes
    for (let i = 0; i < this.muzzlePool.length; i++) {
      const m = this.muzzlePool[i];
      if (!m.active) continue;
      m.age += safeDt;
      if (m.age >= m.maxLife) {
        m.active = false;
        m.previewHold = false;
        m.group.visible = false;
        continue;
      }
      if (m.previewHold) {
        m.starMat.opacity = 1.0;
        m.finMat.opacity = 0.9;
        continue;
      }
      const p = m.age / m.maxLife;
      const envelope = p < 0.25 ? 0.78 + p : 1.0 - (p - 0.25) / 0.75;
      const clampedEnv = clamp(envelope, 0, 1);
      m.starMat.opacity = clampedEnv;
      m.finMat.opacity = clampedEnv * 0.88;
      m.starSprite.scale.setScalar(m.baseScale * (0.85 + 0.28 * (1 - p)));
      m.finsGroup.scale.setScalar(m.baseScale * 1.35 * (0.82 + 0.32 * (1 - p)));
    }

    // 3. Tracers
    for (let i = 0; i < this.tracerPool.length; i++) {
      const tr = this.tracerPool[i];
      if (!tr.active) continue;
      if (tr.previewHold) {
        tr.previewTimer -= safeDt;
        if (tr.previewTimer <= 0) {
          tr.active = false;
          tr.previewHold = false;
          tr.mesh.visible = false;
        }
        continue;
      }
      tr.traveled += tr.speed * safeDt;
      if (tr.traveled - tr.segmentLen >= tr.totalDist) {
        tr.active = false;
        tr.mesh.visible = false;
        continue;
      }
      this.updateTracerGeometryTransform(tr);
    }

    // 4. Spinning Brass Shell Casings
    for (let i = 0; i < this.shellPool.length; i++) {
      const sh = this.shellPool[i];
      if (!sh.active) continue;
      sh.age += safeDt;
      if (sh.age >= sh.maxLife) {
        sh.active = false;
        sh.previewHold = false;
        sh.mesh.visible = false;
        continue;
      }
      if (sh.previewHold) continue;

      if (!sh.settled) {
        sh.vel.y += GRAVITY * safeDt;
        sh.mesh.position.addScaledVector(sh.vel, safeDt);
        sh.mesh.rotation.x += sh.angVel.x * safeDt;
        sh.mesh.rotation.y += sh.angVel.y * safeDt;
        sh.mesh.rotation.z += sh.angVel.z * safeDt;

        if (sh.mesh.position.y <= 0.01) {
          sh.mesh.position.y = 0.01;
          sh.bounces++;
          if (Math.abs(sh.vel.y) < 0.35 || sh.bounces >= 4) {
            sh.vel.set(0, 0, 0);
            sh.angVel.set(0, 0, 0);
            sh.mesh.rotation.x = 0;
            sh.mesh.rotation.z = 0;
            sh.settled = true;
          } else {
            sh.vel.y = -sh.vel.y * 0.38;
            sh.vel.x *= 0.62;
            sh.vel.z *= 0.62;
            sh.angVel.multiplyScalar(0.58);
          }
        }
      }

      const remaining = sh.maxLife - sh.age;
      if (remaining < 0.55) {
        sh.mesh.scale.setScalar(clamp(remaining / 0.55, 0.01, 1));
      }
    }

    // 5. Sparks & Debris
    for (let i = 0; i < this.sparkPool.length; i++) {
      const sp = this.sparkPool[i];
      if (!sp.active) continue;
      sp.age += safeDt;
      if (sp.age >= sp.maxLife) {
        sp.active = false;
        sp.previewHold = false;
        sp.mesh.visible = false;
        continue;
      }
      if (sp.previewHold) continue;

      const dragFactor = Math.exp(-sp.drag * safeDt);
      sp.vel.multiplyScalar(dragFactor);
      sp.vel.y += GRAVITY * sp.gravityScale * safeDt;
      sp.mesh.position.addScaledVector(sp.vel, safeDt);

      if (sp.mesh.position.y < 0.015 && sp.vel.y < 0) {
        sp.mesh.position.y = 0.015;
        sp.vel.y = -sp.vel.y * 0.42;
        sp.vel.x *= 0.72;
        sp.vel.z *= 0.72;
      }

      const lifeT = sp.age / sp.maxLife;
      sp.mat.opacity = 1 - lifeT * lifeT;
      this.orientSparkMesh(sp);
    }

    // 6. Dust, Gunsmoke & Crimson Mist Puffs
    for (let i = 0; i < this.puffPool.length; i++) {
      const pf = this.puffPool[i];
      if (!pf.active) continue;
      pf.age += safeDt;
      if (pf.age >= pf.maxLife) {
        pf.active = false;
        pf.previewHold = false;
        pf.sprite.visible = false;
        continue;
      }
      if (pf.previewHold) continue;

      const dragFactor = Math.exp(-pf.drag * safeDt);
      pf.vel.multiplyScalar(dragFactor);
      pf.vel.y += pf.buoyancy * safeDt;
      pf.sprite.position.addScaledVector(pf.vel, safeDt);
      pf.mat.rotation += pf.rotSpeed * safeDt;

      const t = pf.age / pf.maxLife;
      const eased = 1 - (1 - t) * (1 - t);
      const scale = pf.startScale + (pf.endScale - pf.startScale) * eased;
      pf.sprite.scale.setScalar(scale);
      pf.mat.opacity = pf.startOpacity * (1 - t);
    }

    // 7. Lingering after-burst translucent barrel heat/smoke curl (drifts softly up for 0.45s after bursts)
    if (this.barrelSmokeTimer > 0) {
      this.barrelSmokeTimer = Math.max(0, this.barrelSmokeTimer - safeDt);
      this.barrelSmokeEmitAccum -= safeDt;
      if (this.barrelSmokeEmitAccum <= 0) {
        this.barrelSmokeEmitAccum = 0.11;
        const puff = this.acquirePuff();
        if (puff) {
          puff.active = true;
          puff.age = 0;
          puff.maxLife = randRange(0.42, 0.65);
          puff.previewHold = false;
          puff.startScale = 0.045;
          puff.endScale = 0.19;
          puff.startOpacity = 0.13 * (this.barrelSmokeTimer / 0.45 + 0.25);
          puff.drag = 3.2;
          puff.buoyancy = 0.42;
          puff.rotSpeed = randRange(-1.4, 1.4);
          puff.mat.color.setHex(0xc4cdd8);
          puff.mat.opacity = puff.startOpacity;
          puff.mat.rotation = Math.random() * Math.PI * 2;
          puff.sprite.position
            .copy(this.lastPlayerMuzzlePos)
            .addScaledVector(this.lastPlayerMuzzleDir, 0.03)
            .add(this.tmpVecC.set(randRange(-0.015, 0.015), 0.02, randRange(-0.015, 0.015)));
          puff.vel.set(randRange(-0.08, 0.08), randRange(0.22, 0.38), randRange(-0.08, 0.08));
          puff.sprite.scale.setScalar(puff.startScale);
          puff.sprite.visible = true;
        }
      }
    }
  }

  public dispose(): void {
    this.scene.remove(this.root);

    for (const geo of this.geometries) {
      geo.dispose();
    }
    this.geometries.length = 0;

    for (const mat of this.materials) {
      mat.dispose();
    }
    this.materials.length = 0;

    for (const tex of this.textures) {
      tex.dispose();
    }
    this.textures.length = 0;
  }
}
