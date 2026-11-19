import * as THREE from 'three';
import type {
  CoverPoint,
  EnemyFireEvent,
  MapData,
  PlayerSnapshot,
  WorldCollider,
} from '../types';

export type EnemyAIState =
  | 'ADVANCE'
  | 'SEEK_COVER'
  | 'IN_COVER'
  | 'PEEK_FIRE'
  | 'FLANK'
  | 'DEAD';

export interface QAShowcaseEntry {
  pos: THREE.Vector3;
  lookAt: THREE.Vector3;
  crouching?: boolean;
  firing?: boolean;
}

export interface HitApplicationResult {
  damageDealt: number;
  killed: boolean;
  enemyName: string;
}

export interface WaveState {
  wave: number;
  alive: number;
  totalInWave: number;
  waveCleared: boolean;
}

const CALLSIGNS = [
  'SHADOW-1',
  'VIPER-2',
  'PHANTOM-3',
  'REAPER-4',
  'SPECTRE-5',
  'JACKAL-6',
  'KRAKEN-7',
  'WRAITH-8',
  'COBALT-9',
  'RAVEN-10',
  'BANSHEE-11',
  'NOMAD-12',
  'SCORPION-13',
  'TALON-14',
  'DART-15',
  'ZERO-16',
];

const AGENT_RADIUS = 0.42;
const IDEAL_MIN_RANGE = 8.0;
const IDEAL_MAX_RANGE = 24.0;
const CORPSE_HOLD_SEC = 4.5;
const CORPSE_TOTAL_SEC = 6.0;
const MAX_SIMULTANEOUS_SHOOTERS = 3;

// Arm bone lengths for exact 2-bone analytical IK
const UPPER_ARM_LEN = 0.295;
const FOREARM_LEN = 0.285;

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function damp(current: number, target: number, lambda: number, dt: number): number {
  return lerp(current, target, 1 - Math.exp(-lambda * dt));
}

function wrapAngle(a: number): number {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

function dampAngle(current: number, target: number, lambda: number, dt: number): number {
  const diff = wrapAngle(target - current);
  return current + diff * (1 - Math.exp(-lambda * dt));
}

function heightToNormalCanvas(
  heightCanvas: HTMLCanvasElement,
  strength: number
): HTMLCanvasElement {
  const w = heightCanvas.width;
  const h = heightCanvas.height;
  const srcCtx = heightCanvas.getContext('2d')!;
  const srcData = srcCtx.getImageData(0, 0, w, h).data;

  const outCanvas = document.createElement('canvas');
  outCanvas.width = w;
  outCanvas.height = h;
  const outCtx = outCanvas.getContext('2d')!;
  const outImg = outCtx.createImageData(w, h);
  const dst = outImg.data;

  const sample = (x: number, y: number): number => {
    const cx = (x + w) % w;
    const cy = (y + h) % h;
    return srcData[(cy * w + cx) * 4] / 255;
  };

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const l = sample(x - 1, y);
      const r = sample(x + 1, y);
      const u = sample(x, y - 1);
      const d = sample(x, y + 1);
      const dx = (l - r) * strength;
      const dy = (u - d) * strength;
      const dz = 1.0;
      const invLen = 1.0 / Math.hypot(dx, dy, dz);
      const idx = (y * w + x) * 4;
      dst[idx] = Math.round((dx * invLen * 0.5 + 0.5) * 255);
      dst[idx + 1] = Math.round((dy * invLen * 0.5 + 0.5) * 255);
      dst[idx + 2] = Math.round((dz * invLen * 0.5 + 0.5) * 255);
      dst[idx + 3] = 255;
    }
  }
  outCtx.putImageData(outImg, 0, 0);
  return outCanvas;
}

interface OperatorAssetBank {
  textures: THREE.Texture[];
  geometries: THREE.BufferGeometry[];
  geoCache: Map<string, THREE.BufferGeometry>;
  materials: THREE.Material[];
  camoMat: THREE.MeshStandardMaterial;
  vestMat: THREE.MeshStandardMaterial;
  pouchTanMat: THREE.MeshStandardMaterial;
  helmetCoverMat: THREE.MeshStandardMaterial;
  darkGearMat: THREE.MeshStandardMaterial;
  balaclavaMat: THREE.MeshStandardMaterial;
  shemaghMat: THREE.MeshStandardMaterial;
  bootMat: THREE.MeshStandardMaterial;
  nvgTitaniumMat: THREE.MeshStandardMaterial;
  nvgHoodMat: THREE.MeshStandardMaterial;
  rifleMetalMat: THREE.MeshStandardMaterial;
  rifleFdeMat: THREE.MeshStandardMaterial;
  riflePolymerMat: THREE.MeshStandardMaterial;
  opticGlassMat: THREE.MeshStandardMaterial;
  patchMat: THREE.MeshStandardMaterial;
  slingMat: THREE.MeshStandardMaterial;
  hitboxMat: THREE.MeshBasicMaterial;
  muzzleFlashTex: THREE.CanvasTexture;
  laserAlphaTex: THREE.CanvasTexture;
  smokeTex: THREE.CanvasTexture;
}

function createOperatorAssetBank(): OperatorAssetBank {
  const textures: THREE.Texture[] = [];
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  const registerTex = (
    canvas: HTMLCanvasElement,
    isColor: boolean,
    repeatX = 1,
    repeatY = 1
  ): THREE.CanvasTexture => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    tex.anisotropy = 4;
    tex.needsUpdate = true;
    textures.push(tex);
    return tex;
  };

  // 1. Authentic Shadow Company / Ranger Urban Charcoal-Olive Ripstop Fabric (desaturated, zero blue-denim cast!)
  const camoSize = 512;
  const camoCanvas = document.createElement('canvas');
  camoCanvas.width = camoSize;
  camoCanvas.height = camoSize;
  const cCtx = camoCanvas.getContext('2d')!;
  const randCamo = mulberry32(48271);

  cCtx.fillStyle = '#242726';
  cCtx.fillRect(0, 0, camoSize, camoSize);

  const camoPalette = ['#242726', '#333734', '#424641', '#1b1e1d', '#4b4e48', '#2c302d'];
  for (let i = 0; i < 195; i++) {
    cCtx.fillStyle = camoPalette[Math.floor(randCamo() * camoPalette.length)];
    cCtx.beginPath();
    const cx = randCamo() * camoSize;
    const cy = randCamo() * camoSize;
    const rx = 18 + randCamo() * 52;
    const ry = 10 + randCamo() * 32;
    const pts = 7;
    const rot = randCamo() * Math.PI;
    for (let p = 0; p < pts; p++) {
      const ang = (p / pts) * Math.PI * 2 + rot;
      const radScale = 0.65 + randCamo() * 0.55;
      const px = cx + Math.cos(ang) * rx * radScale;
      const py = cy + Math.sin(ang) * ry * radScale;
      if (p === 0) cCtx.moveTo(px, py);
      else cCtx.lineTo(px, py);
    }
    cCtx.closePath();
    cCtx.fill();
  }

  const camoHeight = document.createElement('canvas');
  camoHeight.width = camoSize;
  camoHeight.height = camoSize;
  const chCtx = camoHeight.getContext('2d')!;
  chCtx.fillStyle = '#808080';
  chCtx.fillRect(0, 0, camoSize, camoSize);

  cCtx.strokeStyle = 'rgba(255,255,255,0.045)';
  cCtx.lineWidth = 1;
  chCtx.strokeStyle = '#9c9c9c';
  chCtx.lineWidth = 1;
  for (let i = 0; i < camoSize; i += 8) {
    cCtx.beginPath();
    cCtx.moveTo(i, 0);
    cCtx.lineTo(i, camoSize);
    cCtx.moveTo(0, i);
    cCtx.lineTo(camoSize, i);
    cCtx.stroke();

    chCtx.beginPath();
    chCtx.moveTo(i, 0);
    chCtx.lineTo(i, camoSize);
    chCtx.moveTo(0, i);
    chCtx.lineTo(camoSize, i);
    chCtx.stroke();
  }
  for (let i = 0; i < 24; i++) {
    const y = randCamo() * camoSize;
    chCtx.strokeStyle = i % 2 === 0 ? 'rgba(65,65,65,0.4)' : 'rgba(185,185,185,0.35)';
    chCtx.lineWidth = 2 + randCamo() * 4;
    chCtx.beginPath();
    chCtx.moveTo(0, y);
    chCtx.bezierCurveTo(
      camoSize * 0.33,
      y + (randCamo() - 0.5) * 32,
      camoSize * 0.66,
      y + (randCamo() - 0.5) * 32,
      camoSize,
      y + (randCamo() - 0.5) * 18
    );
    chCtx.stroke();
  }

  const camoNormalCanvas = heightToNormalCanvas(camoHeight, 2.2);
  const camoAlbedoTex = registerTex(camoCanvas, true, 2, 2);
  const camoNormalTex = registerTex(camoNormalCanvas, false, 2, 2);

  // 2. Contrasting Matte Coyote Tan Cordura MOLLE Plate Carrier (#5a5244)
  const vestSize = 512;
  const vestCanvas = document.createElement('canvas');
  vestCanvas.width = vestSize;
  vestCanvas.height = vestSize;
  const vCtx = vestCanvas.getContext('2d')!;
  const vestHeight = document.createElement('canvas');
  vestHeight.width = vestSize;
  vestHeight.height = vestSize;
  const vhCtx = vestHeight.getContext('2d')!;
  const randVest = mulberry32(99103);

  vCtx.fillStyle = '#5a5244';
  vCtx.fillRect(0, 0, vestSize, vestSize);
  vhCtx.fillStyle = '#707070';
  vhCtx.fillRect(0, 0, vestSize, vestSize);

  // 1000D Cordura heavy woven grain
  for (let i = 0; i < 6500; i++) {
    const x = randVest() * vestSize;
    const y = randVest() * vestSize;
    const delta = Math.floor((randVest() - 0.5) * 26);
    vCtx.fillStyle = `rgb(${90 + delta},${83 + delta},${70 + delta})`;
    vCtx.fillRect(x, y, 2, 2);
    const hg = 104 + Math.floor(randVest() * 28);
    vhCtx.fillStyle = `rgb(${hg},${hg},${hg})`;
    vhCtx.fillRect(x, y, 2, 2);
  }

  // Crisp PALS / MOLLE horizontal webbing straps + bar-tack stitching
  for (let y = 26; y < vestSize; y += 54) {
    vCtx.fillStyle = '#686051';
    vCtx.fillRect(0, y, vestSize, 26);
    vCtx.fillStyle = '#332f28';
    vCtx.fillRect(0, y + 26, vestSize, 5);
    vCtx.fillStyle = 'rgba(255,245,220,0.09)';
    vCtx.fillRect(0, y, vestSize, 2);

    vhCtx.fillStyle = '#cdcdcd';
    vhCtx.fillRect(0, y, vestSize, 26);
    vhCtx.fillStyle = '#343434';
    vhCtx.fillRect(0, y + 26, vestSize, 5);

    for (let x = 22; x < vestSize; x += 48) {
      vCtx.fillStyle = '#474136';
      vCtx.fillRect(x, y + 2, 5, 22);
      vhCtx.fillStyle = '#f2f2f2';
      vhCtx.fillRect(x, y + 2, 5, 22);
    }
  }

  const vestNormalCanvas = heightToNormalCanvas(vestHeight, 3.1);
  const vestAlbedoTex = registerTex(vestCanvas, true, 1, 1);
  const vestNormalTex = registerTex(vestNormalCanvas, false, 1, 1);

  // 3. Ranger Olive-Grey Mesh/Cordura FAST Helmet Cover Texture (#4b5247)
  const helmSize = 256;
  const helmCanvas = document.createElement('canvas');
  helmCanvas.width = helmSize;
  helmCanvas.height = helmSize;
  const hCtx = helmCanvas.getContext('2d')!;
  const helmHeight = document.createElement('canvas');
  helmHeight.width = helmSize;
  helmHeight.height = helmSize;
  const hhCtx = helmHeight.getContext('2d')!;
  const randHelm = mulberry32(13371);

  hCtx.fillStyle = '#4a5045';
  hCtx.fillRect(0, 0, helmSize, helmSize);
  hhCtx.fillStyle = '#808080';
  hhCtx.fillRect(0, 0, helmSize, helmSize);

  for (let i = 0; i < 4200; i++) {
    const x = randHelm() * helmSize;
    const y = randHelm() * helmSize;
    const d = Math.floor((randHelm() - 0.5) * 24);
    hCtx.fillStyle = `rgb(${74 + d},${80 + d},${69 + d})`;
    hCtx.fillRect(x, y, 2, 2);
    const ht = 112 + Math.floor(randHelm() * 30);
    hhCtx.fillStyle = `rgb(${ht},${ht},${ht})`;
    hhCtx.fillRect(x, y, 2, 2);
  }
  // Helmet cover Velcro panels + retention bungee seams
  hCtx.fillStyle = '#3b4037';
  hCtx.fillRect(14, 92, 58, 70);
  hCtx.fillRect(184, 92, 58, 70);
  hCtx.strokeStyle = 'rgba(210,205,185,0.14)';
  hCtx.lineWidth = 2;
  hCtx.beginPath();
  hCtx.moveTo(0, 128);
  hCtx.lineTo(helmSize, 128);
  hCtx.stroke();

  const helmNormalCanvas = heightToNormalCanvas(helmHeight, 2.0);
  const helmAlbedoTex = registerTex(helmCanvas, true, 1, 1);
  const helmNormalTex = registerTex(helmNormalCanvas, false, 1, 1);

  // 4. Tight Compensator Starburst Muzzle Flash Texture
  const mfSize = 128;
  const mfCanvas = document.createElement('canvas');
  mfCanvas.width = mfSize;
  mfCanvas.height = mfSize;
  const mfCtx = mfCanvas.getContext('2d')!;
  const half = mfSize / 2;

  const coreGrad = mfCtx.createRadialGradient(half, half, 2, half, half, half * 0.85);
  coreGrad.addColorStop(0.0, 'rgba(255, 255, 245, 1.0)');
  coreGrad.addColorStop(0.2, 'rgba(255, 206, 108, 0.96)');
  coreGrad.addColorStop(0.5, 'rgba(255, 118, 28, 0.52)');
  coreGrad.addColorStop(1.0, 'rgba(255, 60, 0, 0.0)');
  mfCtx.fillStyle = coreGrad;
  mfCtx.fillRect(0, 0, mfSize, mfSize);

  mfCtx.save();
  mfCtx.translate(half, half);
  const spikes = 6;
  for (let i = 0; i < spikes; i++) {
    const ang = (i / spikes) * Math.PI * 2 + 0.15;
    mfCtx.save();
    mfCtx.rotate(ang);
    const spikeGrad = mfCtx.createLinearGradient(0, 0, half * 0.92, 0);
    spikeGrad.addColorStop(0, 'rgba(255,248,218,0.95)');
    spikeGrad.addColorStop(0.42, 'rgba(255,148,44,0.62)');
    spikeGrad.addColorStop(1, 'rgba(255,70,10,0)');
    mfCtx.fillStyle = spikeGrad;
    mfCtx.beginPath();
    mfCtx.moveTo(0, -4.5);
    mfCtx.lineTo(half * (0.72 + (i % 2) * 0.2), 0);
    mfCtx.lineTo(0, 4.5);
    mfCtx.closePath();
    mfCtx.fill();
    mfCtx.restore();
  }
  mfCtx.restore();

  const muzzleFlashTex = new THREE.CanvasTexture(mfCanvas);
  muzzleFlashTex.colorSpace = THREE.SRGBColorSpace;
  muzzleFlashTex.needsUpdate = true;
  textures.push(muzzleFlashTex);

  // 5. Vertical Linear Alpha-Gradient Texture for Tactical PEQ-15 Laser Beam
  // CylinderGeometry rotated +PI/2 around X maps v=0 (canvas bottom) to emitter (-Z) and v=1 (canvas top) to far tip (+Z)
  const laserCanvas = document.createElement('canvas');
  laserCanvas.width = 8;
  laserCanvas.height = 128;
  const lCtx = laserCanvas.getContext('2d')!;
  const lGrad = lCtx.createLinearGradient(0, 0, 0, 128);
  lGrad.addColorStop(0.0, 'rgba(255, 42, 42, 0.0)'); // Far tip (+Z): fades seamlessly to 0
  lGrad.addColorStop(0.28, 'rgba(255, 42, 42, 0.24)');
  lGrad.addColorStop(0.7, 'rgba(255, 46, 46, 0.78)');
  lGrad.addColorStop(1.0, 'rgba(255, 86, 68, 1.0)'); // Near PEQ-15 emitter (-Z): crisp red core
  lCtx.fillStyle = lGrad;
  lCtx.fillRect(0, 0, 8, 128);

  const laserAlphaTex = new THREE.CanvasTexture(laserCanvas);
  laserAlphaTex.colorSpace = THREE.SRGBColorSpace;
  laserAlphaTex.wrapS = THREE.ClampToEdgeWrapping;
  laserAlphaTex.wrapT = THREE.ClampToEdgeWrapping;
  laserAlphaTex.needsUpdate = true;
  textures.push(laserAlphaTex);

  // 6. Subdued Velcro Tactical Flag / IFF Shoulder Patch Texture
  const patchCanvas = document.createElement('canvas');
  patchCanvas.width = 128;
  patchCanvas.height = 64;
  const pCtx = patchCanvas.getContext('2d')!;
  pCtx.fillStyle = '#252724';
  pCtx.fillRect(0, 0, 128, 64);
  // Subtle stitched Velcro border
  pCtx.strokeStyle = '#3b3c36';
  pCtx.lineWidth = 4;
  pCtx.strokeRect(3, 3, 122, 58);
  // Subdued matte horizontal stripes
  for (let row = 0; row < 7; row++) {
    pCtx.fillStyle = row % 2 === 0 ? '#5c5749' : '#2a2c29';
    pCtx.fillRect(8, 8 + row * 7, 112, 5);
  }
  // Subdued IR canton + subtle grid squares
  pCtx.fillStyle = '#222522';
  pCtx.fillRect(8, 8, 48, 28);
  pCtx.fillStyle = '#736d5d';
  for (let gy = 0; gy < 3; gy++) {
    for (let gx = 0; gx < 4; gx++) {
      pCtx.fillRect(13 + gx * 10, 12 + gy * 8, 5, 4);
    }
  }
  const patchTex = new THREE.CanvasTexture(patchCanvas);
  patchTex.colorSpace = THREE.SRGBColorSpace;
  patchTex.needsUpdate = true;
  textures.push(patchTex);

  // 7. Soft Radial Muzzle Smoke Puff Texture
  const smokeCanvas = document.createElement('canvas');
  smokeCanvas.width = 128;
  smokeCanvas.height = 128;
  const sCtx = smokeCanvas.getContext('2d')!;
  const randSmoke = mulberry32(77213);
  for (let i = 0; i < 6; i++) {
    const cx = 64 + (randSmoke() - 0.5) * 26;
    const cy = 64 + (randSmoke() - 0.5) * 26;
    const rad = 28 + randSmoke() * 24;
    const sg = sCtx.createRadialGradient(cx, cy, 2, cx, cy, rad);
    sg.addColorStop(0.0, 'rgba(215, 224, 232, 0.42)');
    sg.addColorStop(0.5, 'rgba(180, 194, 206, 0.22)');
    sg.addColorStop(1.0, 'rgba(160, 175, 190, 0.0)');
    sCtx.fillStyle = sg;
    sCtx.fillRect(0, 0, 128, 128);
  }
  const smokeTex = new THREE.CanvasTexture(smokeCanvas);
  smokeTex.colorSpace = THREE.SRGBColorSpace;
  smokeTex.needsUpdate = true;
  textures.push(smokeTex);

  // Materials with Matte Tactical Finish & Crisp Value Separation
  const camoMat = new THREE.MeshStandardMaterial({
    map: camoAlbedoTex,
    normalMap: camoNormalTex,
    normalScale: new THREE.Vector2(0.85, 0.85),
    roughness: 0.94,
    metalness: 0.0,
    envMapIntensity: 0.35,
  });

  const vestMat = new THREE.MeshStandardMaterial({
    map: vestAlbedoTex,
    normalMap: vestNormalTex,
    normalScale: new THREE.Vector2(1.2, 1.2),
    roughness: 0.88,
    metalness: 0.02,
    envMapIntensity: 0.38,
  });

  const pouchTanMat = new THREE.MeshStandardMaterial({
    color: 0x625948,
    normalMap: vestNormalTex,
    normalScale: new THREE.Vector2(0.75, 0.75),
    roughness: 0.88,
    metalness: 0.02,
    envMapIntensity: 0.38,
  });

  const helmetCoverMat = new THREE.MeshStandardMaterial({
    map: helmAlbedoTex,
    normalMap: helmNormalTex,
    normalScale: new THREE.Vector2(0.85, 0.85),
    roughness: 0.86,
    metalness: 0.03,
    envMapIntensity: 0.38,
  });

  const darkGearMat = new THREE.MeshStandardMaterial({
    color: 0x2a2e32,
    roughness: 0.72,
    metalness: 0.12,
    envMapIntensity: 0.42,
  });

  const balaclavaMat = new THREE.MeshStandardMaterial({
    color: 0x202327,
    roughness: 0.94,
    metalness: 0.0,
    envMapIntensity: 0.32,
  });

  const shemaghMat = new THREE.MeshStandardMaterial({
    color: 0x23272b,
    normalMap: camoNormalTex,
    normalScale: new THREE.Vector2(0.85, 0.85),
    roughness: 0.94,
    metalness: 0.0,
    envMapIntensity: 0.32,
  });

  const bootMat = new THREE.MeshStandardMaterial({
    color: 0x35322c,
    roughness: 0.86,
    metalness: 0.04,
    envMapIntensity: 0.38,
  });

  const nvgTitaniumMat = new THREE.MeshStandardMaterial({
    color: 0x5d6775,
    roughness: 0.34,
    metalness: 0.74,
  });

  const nvgHoodMat = new THREE.MeshStandardMaterial({
    color: 0x16191d,
    roughness: 0.78,
    metalness: 0.12,
  });

  const rifleMetalMat = new THREE.MeshStandardMaterial({
    color: 0x4a5360,
    roughness: 0.34,
    metalness: 0.78,
  });

  const rifleFdeMat = new THREE.MeshStandardMaterial({
    color: 0x7a6950,
    roughness: 0.56,
    metalness: 0.12,
  });

  const riflePolymerMat = new THREE.MeshStandardMaterial({
    color: 0x252a30,
    roughness: 0.64,
    metalness: 0.16,
  });

  const opticGlassMat = new THREE.MeshStandardMaterial({
    color: 0x18222c,
    emissive: 0xcc2626,
    emissiveIntensity: 0.9,
    roughness: 0.14,
    metalness: 0.5,
  });

  const patchMat = new THREE.MeshStandardMaterial({
    map: patchTex,
    roughness: 0.88,
    metalness: 0.05,
    envMapIntensity: 0.38,
  });

  const slingMat = new THREE.MeshStandardMaterial({
    color: 0x181a1c,
    roughness: 0.9,
    metalness: 0.04,
    envMapIntensity: 0.3,
  });

  const hitboxMat = new THREE.MeshBasicMaterial({
    colorWrite: false,
    depthWrite: false,
    transparent: true,
    opacity: 0,
  });

  materials.push(
    camoMat,
    vestMat,
    pouchTanMat,
    helmetCoverMat,
    darkGearMat,
    balaclavaMat,
    shemaghMat,
    bootMat,
    nvgTitaniumMat,
    nvgHoodMat,
    rifleMetalMat,
    rifleFdeMat,
    riflePolymerMat,
    opticGlassMat,
    patchMat,
    slingMat,
    hitboxMat
  );

  return {
    textures,
    geometries,
    geoCache: new Map<string, THREE.BufferGeometry>(),
    materials,
    camoMat,
    vestMat,
    pouchTanMat,
    helmetCoverMat,
    darkGearMat,
    balaclavaMat,
    shemaghMat,
    bootMat,
    nvgTitaniumMat,
    nvgHoodMat,
    rifleMetalMat,
    rifleFdeMat,
    riflePolymerMat,
    opticGlassMat,
    patchMat,
    slingMat,
    hitboxMat,
    muzzleFlashTex,
    laserAlphaTex,
    smokeTex,
  };
}

function createBeveledSapiGeo(
  width: number,
  height: number,
  depth: number
): THREE.ExtrudeGeometry {
  const hw = width * 0.5;
  const hh = height * 0.5;
  const topW = hw * 0.68;
  const shoulderY = hh * 0.42;

  const shape = new THREE.Shape();
  shape.moveTo(-hw, -hh);
  shape.lineTo(hw, -hh);
  shape.lineTo(hw, shoulderY);
  shape.lineTo(topW, hh);
  shape.lineTo(-topW, hh);
  shape.lineTo(-hw, shoulderY);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.01,
    bevelSize: 0.01,
    bevelSegments: 2,
    curveSegments: 2,
  });
  geo.center();
  return geo;
}

interface OperatorRig {
  root: THREE.Group;
  pelvis: THREE.Group;
  torso: THREE.Group;
  head: THREE.Group;
  chestAimPivot: THREE.Group;
  gripAnchor: THREE.Object3D;
  foregripAnchor: THREE.Object3D;
  slingSwivelAnchor: THREE.Object3D;
  slingMesh: THREE.Mesh;
  headSparkGroup: THREE.Group;
  leftShoulder: THREE.Group;
  leftElbow: THREE.Group;
  rightShoulder: THREE.Group;
  rightElbow: THREE.Group;
  leftHip: THREE.Group;
  leftKnee: THREE.Group;
  leftAnkle: THREE.Group;
  rightHip: THREE.Group;
  rightKnee: THREE.Group;
  rightAnkle: THREE.Group;
  muzzleNode: THREE.Object3D;
  muzzleFlashGroup: THREE.Group;
  laserBeam: THREE.Mesh;
  laserDot: THREE.Mesh;
  nvgLensMat: THREE.MeshStandardMaterial;
  iffStrobeMat: THREE.MeshStandardMaterial;
  chemlightMat: THREE.MeshStandardMaterial;
  muzzleFlashMat: THREE.MeshBasicMaterial;
  laserMat: THREE.MeshBasicMaterial;
  hitboxes: THREE.Mesh[];
  visualMeshes: THREE.Mesh[];
  fadeMaterials: THREE.Material[];
}

interface EnemySmokePuff {
  sprite: THREE.Sprite;
  mat: THREE.SpriteMaterial;
  velocity: THREE.Vector3;
  age: number;
  life: number;
  startScale: number;
  endScale: number;
  baseOpacity: number;
  active: boolean;
}

interface EnemyOperator {
  id: string;
  name: string;
  rig: OperatorRig;
  hp: number;
  maxHp: number;
  state: EnemyAIState;
  stateTimer: number;
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  yaw: number;
  targetYaw: number;
  moveSpeed: number;
  stridePhase: number;
  moveBlend: number;
  crouchBlend: number;
  aimBlend: number;
  peekLean: number;
  peekSide: number;
  coverIndex: number;
  targetPos: THREE.Vector3;
  // Combat & telegraph
  telegraphTimer: number;
  burstRemaining: number;
  shotCooldown: number;
  shotIndexInBurst: number;
  muzzleFlashTimer: number;
  recoilKick: number;
  hasLOS: boolean;
  losCheckTimer: number;
  // Zone-specific hit flinch & tactical evasion
  flinchTimer: number;
  flinchDuration: number;
  flinchZone: 'head' | 'torso' | 'limb';
  flinchPitch: number;
  flinchRoll: number;
  flinchYaw: number;
  headSparkTimer: number;
  evadeTimer: number;
  evadeStrafeDir: THREE.Vector3;
  // Stuck detection
  stuckAnchor: THREE.Vector3;
  stuckTimer: number;
  escapeTimer: number;
  escapeDir: THREE.Vector3;
  // Multi-stage death collapse & dropped weapon physics
  deadTimer: number;
  collapseForward: number;
  collapseRoll: number;
  rifleDetached: boolean;
  droppedRifleVel: THREE.Vector3;
  droppedRifleLanded: boolean;
  fadingStarted: boolean;
  // QA flags
  qaCrouching: boolean;
  qaFiring: boolean;
  qaAimPitch: number;
  // Personality variation
  preferredSpeed: number;
  nvgColor: number;
  baseY: number;
}

interface PendingSpawn {
  delay: number;
  wave: number;
  callsignIndex: number;
}

export class EnemyManager {
  private readonly scene: THREE.Scene;
  private readonly map: MapData;
  private readonly assets: OperatorAssetBank;
  private readonly movementColliders: WorldCollider[];
  private readonly enemies: EnemyOperator[] = [];
  private readonly enemyMap = new Map<string, EnemyOperator>();
  private readonly occupiedCover = new Set<number>();
  private readonly pendingSpawns: PendingSpawn[] = [];
  private readonly muzzleLights: THREE.PointLight[] = [];
  private readonly enemySmoke: EnemySmokePuff[] = [];
  private smokeCursor = 0;

  private currentWave = 0;
  private totalInWave = 0;
  private nextEnemySerial = 1;
  private qaMode = false;
  private lastPlayerPos = new THREE.Vector3();
  private disposed = false;

  // Scratch objects to keep update() and IK allocation-free
  private readonly _v1 = new THREE.Vector3();
  private readonly _v2 = new THREE.Vector3();
  private readonly _v3 = new THREE.Vector3();
  private readonly _v4 = new THREE.Vector3();
  private readonly _slingStart = new THREE.Vector3(0.118, 0.432, 0.156);
  private readonly _slingEnd = new THREE.Vector3();
  private readonly _slingMid = new THREE.Vector3();
  private readonly _dir = new THREE.Vector3();
  private readonly _muzzlePos = new THREE.Vector3();
  private readonly _eyePos = new THREE.Vector3();
  private readonly _raycaster = new THREE.Raycaster();
  private readonly _activeHitboxes: THREE.Object3D[] = [];

  // IK & chestAimPivot scratch quaternions / vectors / basis matrix
  private readonly _qPelvis = new THREE.Quaternion();
  private readonly _qTorso = new THREE.Quaternion();
  private readonly _qParent = new THREE.Quaternion();
  private readonly _qAimed = new THREE.Quaternion();
  private readonly _qLowReady = new THREE.Quaternion();
  private readonly _qDesiredRifle = new THREE.Quaternion();
  private readonly _eulerTmp = new THREE.Euler(0, 0, 0, 'XYZ');
  private readonly _ikTarget = new THREE.Vector3();
  private readonly _ikD = new THREE.Vector3();
  private readonly _ikU = new THREE.Vector3();
  private readonly _ikP = new THREE.Vector3();
  private readonly _ikElbow = new THREE.Vector3();
  private readonly _ikUpperDir = new THREE.Vector3();
  private readonly _ikLowerDir = new THREE.Vector3();
  private readonly _ikX = new THREE.Vector3();
  private readonly _ikY = new THREE.Vector3();
  private readonly _ikZ = new THREE.Vector3();
  private readonly _ikMat = new THREE.Matrix4();
  private readonly _poleRight = new THREE.Vector3(-0.68, -0.7, -0.22);
  private readonly _poleLeft = new THREE.Vector3(0.65, -0.72, -0.2);

  constructor(scene: THREE.Scene, map: MapData) {
    this.scene = scene;
    this.map = map;
    this.assets = createOperatorAssetBank();
    this.lastPlayerPos.copy(map.playerSpawn.position);

    // Filter colliders relevant to bipedal navigation (ignore floor slabs and high ceilings)
    this.movementColliders = map.colliders.filter(
      (c) =>
        c.blocksMovement !== false &&
        c.box.max.y > 0.32 &&
        c.box.min.y < 1.85
    );

    // 2 pooled muzzle PointLights kept permanently in scene (intensity 0 when idle -> zero shader recompiles)
    for (let i = 0; i < 2; i++) {
      const light = new THREE.PointLight(0xff8c33, 0, 7.0, 2.0);
      light.position.set(0, -20, 0);
      light.castShadow = false;
      this.scene.add(light);
      this.muzzleLights.push(light);
    }

    // 24 pooled soft enemy muzzle smoke puffs (zero per-frame allocations)
    for (let i = 0; i < 24; i++) {
      const mat = new THREE.SpriteMaterial({
        map: this.assets.smokeTex,
        color: 0xb2c0cc,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });
      const sprite = new THREE.Sprite(mat);
      sprite.visible = false;
      sprite.position.set(0, -30, 0);
      this.scene.add(sprite);
      this.enemySmoke.push({
        sprite,
        mat,
        velocity: new THREE.Vector3(),
        age: 0,
        life: 0.85,
        startScale: 0.08,
        endScale: 0.28,
        baseOpacity: 0.22,
        active: false,
      });
    }
  }

  public startWave(wave: number): void {
    this.qaMode = false;
    this.clearAllEnemies();
    this.pendingSpawns.length = 0;

    this.currentWave = Math.max(1, Math.floor(wave));
    this.totalInWave = Math.min(12, 4 + this.currentWave * 2);

    const immediateCount = Math.min(this.totalInWave, 8);
    const chosenSpawns = this.pickWaveSpawnPositions(immediateCount);

    for (let i = 0; i < immediateCount; i++) {
      const spawnPos = chosenSpawns[i];
      this.spawnOperator(spawnPos, this.lastPlayerPos, this.currentWave, i, false);
    }

    for (let i = immediateCount; i < this.totalInWave; i++) {
      this.pendingSpawns.push({
        delay: 2.0 + (i - immediateCount) * 2.4,
        wave: this.currentWave,
        callsignIndex: i,
      });
    }
  }

  public spawnQAShowcase(entries: QAShowcaseEntry[]): void {
    this.qaMode = true;
    this.clearAllEnemies();
    this.pendingSpawns.length = 0;
    this.currentWave = 1;
    this.totalInWave = entries.length;

    for (let i = 0; i < entries.length; i++) {
      const entry = entries[i];
      const op = this.spawnOperator(entry.pos, entry.lookAt, 1, i, true);
      op.qaCrouching = Boolean(entry.crouching);
      op.qaFiring = Boolean(entry.firing);

      // Snap posed articulation immediately so first-frame QA captures are crisp & shouldered
      op.crouchBlend = op.qaCrouching ? 1.0 : 0.0;
      op.aimBlend = 1.0; // Always shouldered & combat-ready in showcase (never dangling!)
      op.moveBlend = 0;
      op.peekLean = 0;
      op.muzzleFlashTimer = op.qaFiring ? 1.0 : 0;

      const dx = entry.lookAt.x - entry.pos.x;
      const dz = entry.lookAt.z - entry.pos.z;
      op.yaw = Math.atan2(dx, dz);
      op.targetYaw = op.yaw;
      op.rig.root.position.set(op.position.x, op.baseY, op.position.z);
      op.rig.root.rotation.set(0, op.yaw, 0);

      // Compute exact chest-level elevation pitch from rifle shoulder height toward lookAt torso
      const horiz = Math.max(0.2, Math.hypot(dx, dz));
      const shoulderY = op.baseY + (op.qaCrouching ? 1.02 : 1.38);
      const dy = entry.lookAt.y - 0.3 - shoulderY;
      op.qaAimPitch = clamp(-Math.atan2(dy, horiz), -0.35, 0.35);

      this.applyArticulatedPose(op, 0.0, op.qaAimPitch);
      op.rig.root.updateMatrixWorld(true);

      if (op.qaFiring) {
        op.rig.muzzleFlashGroup.visible = true;
        op.rig.muzzleFlashGroup.scale.setScalar(1.0);
        op.rig.laserBeam.visible = true;
        const rawDist = entry.pos.distanceTo(entry.lookAt);
        this.updateLaserLength(op, rawDist);
        // Subtle rising muzzle smoke wisp above firing suppressor in QA combat showcase
        op.rig.muzzleNode.getWorldPosition(this._muzzlePos);
        this.spawnMuzzleSmoke(this._muzzlePos, 2, 0.2);
      } else {
        op.rig.muzzleFlashGroup.visible = false;
        op.rig.laserBeam.visible = false;
        op.rig.laserDot.visible = false;
      }
    }

    this.refreshMuzzleLights(0);
  }

  public getHitboxMeshes(): THREE.Object3D[] {
    this._activeHitboxes.length = 0;
    for (let i = 0; i < this.enemies.length; i++) {
      const op = this.enemies[i];
      if (op.state === 'DEAD') continue;
      const boxes = op.rig.hitboxes;
      for (let j = 0; j < boxes.length; j++) {
        this._activeHitboxes.push(boxes[j]);
      }
    }
    return this._activeHitboxes;
  }

  public applyHit(
    enemyId: string,
    hitZone: 'head' | 'torso' | 'limb',
    baseDamage: number,
    hitDir: THREE.Vector3
  ): HitApplicationResult {
    const op = this.enemyMap.get(enemyId);
    if (!op || op.state === 'DEAD') {
      return {
        damageDealt: 0,
        killed: false,
        enemyName: op ? op.name : 'HOSTILE',
      };
    }

    const mult = hitZone === 'head' ? 3.25 : hitZone === 'torso' ? 1.0 : 0.75;
    const damageDealt = Math.max(1, Math.round(baseDamage * mult));
    op.hp = Math.max(0, op.hp - damageDealt);

    this._dir.copy(hitDir);
    this._dir.y = 0;
    if (this._dir.lengthSq() > 1e-6) this._dir.normalize();
    else this._dir.set(0, 0, -1);

    const sinY = Math.sin(op.yaw);
    const cosY = Math.cos(op.yaw);
    const forwardDot = this._dir.x * sinY + this._dir.z * cosY;
    const leftDot = this._dir.x * cosY - this._dir.z * sinY;

    if (op.hp <= 0) {
      if (hitZone === 'head') {
        op.headSparkTimer = 0.095;
        op.rig.headSparkGroup.visible = true;
      }
      this.killOperator(op, forwardDot, leftDot);
      return { damageDealt, killed: true, enemyName: op.name };
    }

    // Distinct zone-specific hit stagger impulse
    op.flinchZone = hitZone;
    op.flinchDuration = hitZone === 'head' ? 0.34 : hitZone === 'torso' ? 0.28 : 0.24;
    op.flinchTimer = op.flinchDuration;
    const dirSign = forwardDot <= 0 ? -1 : 1;

    if (hitZone === 'head') {
      // Sharp crisp upward-backward head snap + helmet spark burst
      op.flinchPitch = -0.58;
      op.flinchRoll = clamp(-leftDot * 0.34, -0.36, 0.36);
      op.flinchYaw = clamp(-leftDot * 0.22, -0.25, 0.25);
      op.headSparkTimer = 0.095;
      op.rig.headSparkGroup.visible = true;
    } else if (hitZone === 'torso') {
      // Heavy chest-hunch stagger back along impact vector
      op.flinchPitch = dirSign * 0.36;
      op.flinchRoll = clamp(-leftDot * 0.22, -0.24, 0.24);
      op.flinchYaw = clamp(-leftDot * 0.14, -0.18, 0.18);
    } else {
      // Lateral shoulder / hip twist flinch on limb impact
      op.flinchPitch = dirSign * 0.12;
      op.flinchRoll = clamp(-leftDot * 0.34, -0.36, 0.36);
      op.flinchYaw = (leftDot >= 0 ? -1 : 1) * 0.38;
    }

    // Reactive tactical evasion & suppression awareness when taking fire out in the open!
    if (!this.qaMode) {
      if (op.state === 'ADVANCE' || op.state === 'FLANK' || op.state === 'SEEK_COVER') {
        const strafeSign = leftDot >= 0 ? -1 : 1;
        op.evadeStrafeDir.set(-this._dir.z * strafeSign, 0, this._dir.x * strafeSign);
        if (op.evadeStrafeDir.lengthSq() > 1e-4) op.evadeStrafeDir.normalize();
        op.evadeTimer = 0.78;
        if (op.state !== 'SEEK_COVER') {
          this.transitionToSeekCover(op, this.lastPlayerPos);
        }
      } else if (op.state === 'PEEK_FIRE' && op.hp < op.maxHp * 0.68) {
        // Under heavy return fire while peeking -> break burst & drop behind cover urgently
        op.burstRemaining = 0;
        if (op.coverIndex >= 0) {
          op.state = 'IN_COVER';
          op.stateTimer = 0.95 + Math.random() * 0.85;
        } else {
          op.evadeTimer = 0.72;
          const strafeSign = Math.random() < 0.5 ? -1 : 1;
          op.evadeStrafeDir.set(-this._dir.z * strafeSign, 0, this._dir.x * strafeSign);
          this.transitionToSeekCover(op, this.lastPlayerPos);
        }
      }
    }

    return { damageDealt, killed: false, enemyName: op.name };
  }

  public update(
    dt: number,
    elapsed: number,
    player: PlayerSnapshot,
    shootableWorld: THREE.Object3D[]
  ): EnemyFireEvent[] {
    const safeDt = Math.min(dt, 0.05);
    const fireEvents: EnemyFireEvent[] = [];
    this.lastPlayerPos.copy(player.position);

    if (!this.qaMode && this.pendingSpawns.length > 0) {
      const aliveCount = this.countActiveAlive();
      for (let i = this.pendingSpawns.length - 1; i >= 0; i--) {
        const pending = this.pendingSpawns[i];
        pending.delay -= safeDt;
        if (pending.delay <= 0 && aliveCount < 9) {
          const spawns = this.pickWaveSpawnPositions(1);
          this.spawnOperator(
            spawns[0],
            player.position,
            pending.wave,
            pending.callsignIndex,
            false
          );
          this.pendingSpawns.splice(i, 1);
          break;
        }
      }
    }

    let activeShooters = 0;
    for (let i = 0; i < this.enemies.length; i++) {
      const e = this.enemies[i];
      if (e.state === 'PEEK_FIRE' && e.burstRemaining > 0) {
        activeShooters++;
      }
    }

    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const op = this.enemies[i];

      if (op.state === 'DEAD') {
        const remove = this.updateDeadOperator(op, safeDt);
        if (remove) {
          this.removeOperatorAtIndex(i);
        }
        continue;
      }

      if (this.qaMode) {
        if (op.qaFiring) {
          op.rig.muzzleFlashGroup.visible = true;
          const pulse = 0.94 + Math.sin(elapsed * 32 + i) * 0.12;
          op.rig.muzzleFlashGroup.scale.setScalar(pulse);
          op.rig.muzzleFlashGroup.rotation.z = elapsed * 14 + i;
        }
        this.applyArticulatedPose(op, elapsed, op.qaAimPitch);
        continue;
      }

      if (op.flinchTimer > 0) {
        op.flinchTimer = Math.max(0, op.flinchTimer - safeDt);
      }
      if (op.evadeTimer > 0) {
        op.evadeTimer = Math.max(0, op.evadeTimer - safeDt);
      }
      if (op.headSparkTimer > 0) {
        op.headSparkTimer = Math.max(0, op.headSparkTimer - safeDt);
        op.rig.headSparkGroup.visible = op.headSparkTimer > 0;
        if (op.headSparkTimer > 0) {
          const hs = 0.65 + (op.headSparkTimer / 0.095) * 0.6;
          op.rig.headSparkGroup.scale.setScalar(hs);
          op.rig.headSparkGroup.rotation.z += safeDt * 38;
        }
      } else {
        op.rig.headSparkGroup.visible = false;
      }
      if (op.recoilKick > 0) {
        op.recoilKick = damp(op.recoilKick, 0, 18, safeDt);
      }
      if (op.muzzleFlashTimer > 0) {
        op.muzzleFlashTimer = Math.max(0, op.muzzleFlashTimer - safeDt);
        op.rig.muzzleFlashGroup.visible = op.muzzleFlashTimer > 0;
        if (op.muzzleFlashTimer > 0) {
          const s = 0.72 + (op.muzzleFlashTimer / 0.06) * 0.42;
          op.rig.muzzleFlashGroup.scale.setScalar(s);
          op.rig.muzzleFlashGroup.rotation.z += safeDt * 45;
        }
      } else {
        op.rig.muzzleFlashGroup.visible = false;
      }

      op.losCheckTimer -= safeDt;
      if (op.losCheckTimer <= 0) {
        op.losCheckTimer = 0.14 + Math.random() * 0.08;
        op.hasLOS = this.checkLineOfSight(op, player, shootableWorld);
      }

      const fired = this.updateOperatorAI(
        op,
        safeDt,
        player,
        shootableWorld,
        activeShooters < MAX_SIMULTANEOUS_SHOOTERS
      );
      if (fired) {
        fireEvents.push(fired);
        activeShooters++;
      }

      op.rig.root.position.set(op.position.x, op.baseY, op.position.z);
      op.rig.root.rotation.set(0, op.yaw, 0);

      // Compute exact rifle elevation pitch from operator shoulder height to player chest level
      const dx = player.eyePosition.x - op.position.x;
      const dz = player.eyePosition.z - op.position.z;
      const horizDist = Math.max(0.3, Math.hypot(dx, dz));
      const shoulderY = op.baseY + lerp(1.38, 1.02, op.crouchBlend);
      const targetY = player.eyePosition.y - 0.3;
      const aimPitch = clamp(-Math.atan2(targetY - shoulderY, horizDist), -0.35, 0.35);

      this.applyArticulatedPose(op, elapsed, aimPitch);
    }

    this.updateMuzzleSmoke(safeDt);
    this.refreshMuzzleLights(elapsed);
    return fireEvents;
  }

  public getWaveState(): WaveState {
    const alive = this.countActiveAlive() + this.pendingSpawns.length;
    return {
      wave: this.currentWave,
      alive,
      totalInWave: this.totalInWave,
      waveCleared: this.currentWave > 0 && alive === 0,
    };
  }

  /** Returns live active operator positions & aim points for automated gameplay self-testing */
  public getActiveTargets(): Array<{
    id: string;
    name: string;
    pos: THREE.Vector3;
    headPos: THREE.Vector3;
    chestPos: THREE.Vector3;
    hp: number;
  }> {
    const out: Array<{
      id: string;
      name: string;
      pos: THREE.Vector3;
      headPos: THREE.Vector3;
      chestPos: THREE.Vector3;
      hp: number;
    }> = [];
    for (let i = 0; i < this.enemies.length; i++) {
      const op = this.enemies[i];
      if (op.state === 'DEAD' || op.hp <= 0) continue;
      const headH = lerp(1.66, 1.18, op.crouchBlend);
      const chestH = lerp(1.32, 0.94, op.crouchBlend);
      out.push({
        id: op.id,
        name: op.name,
        pos: op.position.clone(),
        headPos: new THREE.Vector3(op.position.x, op.baseY + headH, op.position.z),
        chestPos: new THREE.Vector3(op.position.x, op.baseY + chestH, op.position.z),
        hp: op.hp,
      });
    }
    return out;
  }

  public reset(): void {
    this.qaMode = false;
    this.clearAllEnemies();
    this.pendingSpawns.length = 0;
    this.currentWave = 0;
    this.totalInWave = 0;
    for (const l of this.muzzleLights) {
      l.intensity = 0;
    }
    for (const puff of this.enemySmoke) {
      puff.active = false;
      puff.sprite.visible = false;
      puff.mat.opacity = 0;
    }
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.reset();

    for (const l of this.muzzleLights) {
      this.scene.remove(l);
    }
    this.muzzleLights.length = 0;

    for (const puff of this.enemySmoke) {
      this.scene.remove(puff.sprite);
      puff.mat.dispose();
    }
    this.enemySmoke.length = 0;

    for (const g of this.assets.geometries) g.dispose();
    for (const m of this.assets.materials) m.dispose();
    for (const t of this.assets.textures) t.dispose();
  }

  // ---------------------------------------------------------------------------
  // AI STATE MACHINE & STEERING
  // ---------------------------------------------------------------------------

  private updateOperatorAI(
    op: EnemyOperator,
    dt: number,
    player: PlayerSnapshot,
    shootableWorld: THREE.Object3D[],
    canStartBurst: boolean
  ): EnemyFireEvent | null {
    op.stateTimer -= dt;

    const toPlayerX = player.position.x - op.position.x;
    const toPlayerZ = player.position.z - op.position.z;
    const distToPlayer = Math.hypot(toPlayerX, toPlayerZ);
    const angleToPlayer = Math.atan2(toPlayerX, toPlayerZ);

    let desiredCrouch = 0;
    let desiredAim = 0.55;
    let desiredPeekLean = 0;
    let showLaser = false;
    let fireEvent: EnemyFireEvent | null = null;

    if (!player.isAlive) {
      op.velocity.multiplyScalar(Math.exp(-8 * dt));
      op.moveSpeed = Math.hypot(op.velocity.x, op.velocity.z);
      op.rig.laserBeam.visible = false;
      op.rig.laserDot.visible = false;
      op.crouchBlend = damp(op.crouchBlend, 0, 7, dt);
      op.aimBlend = damp(op.aimBlend, 0.75, 6, dt);
      op.peekLean = damp(op.peekLean, 0, 8, dt);
      return null;
    }

    switch (op.state) {
      case 'ADVANCE': {
        desiredAim = op.hasLOS && distToPlayer < 22 ? 0.92 : 0.35;
        this.steerToward(op, op.targetPos, op.preferredSpeed, dt);

        if (op.hasLOS && distToPlayer < 16 && distToPlayer > 5) {
          op.targetYaw = angleToPlayer;
        } else if (op.moveSpeed > 0.35) {
          op.targetYaw = Math.atan2(op.velocity.x, op.velocity.z);
        }

        const distToGoal = Math.hypot(
          op.targetPos.x - op.position.x,
          op.targetPos.z - op.position.z
        );
        if (distToPlayer <= IDEAL_MAX_RANGE && op.hasLOS && Math.random() < 0.04) {
          this.transitionToPeekFire(op, angleToPlayer);
        } else if (distToGoal < 1.8 || distToPlayer < 17.5 || op.stateTimer <= 0) {
          if (!this.transitionToSeekCover(op, player.position)) {
            if (op.hasLOS && distToPlayer < 26) {
              this.transitionToPeekFire(op, angleToPlayer);
            } else {
              op.targetPos.copy(player.position);
              op.stateTimer = 2.4;
            }
          }
        }
        break;
      }

      case 'SEEK_COVER': {
        const isEvading = op.evadeTimer > 0;
        desiredAim = isEvading ? 0.22 : 0.35;
        desiredCrouch = isEvading ? 0.36 : 0.0;
        const coverSpeed = op.preferredSpeed * (isEvading ? 1.28 : 1.06);
        this.steerToward(op, op.targetPos, coverSpeed, dt);
        if (op.moveSpeed > 0.35) {
          op.targetYaw = Math.atan2(op.velocity.x, op.velocity.z);
        }

        const distToCover = Math.hypot(
          op.targetPos.x - op.position.x,
          op.targetPos.z - op.position.z
        );
        if (distToCover < 0.72) {
          op.velocity.set(0, 0, 0);
          op.moveSpeed = 0;
          op.state = 'IN_COVER';
          op.stateTimer = 0.85 + Math.random() * 1.15;
          op.targetYaw = angleToPlayer;
        } else if (op.stateTimer <= 0) {
          this.releaseCover(op);
          if (op.hasLOS && distToPlayer < 25) {
            this.transitionToPeekFire(op, angleToPlayer);
          } else {
            this.transitionToFlank(op, player.position);
          }
        }
        break;
      }

      case 'IN_COVER': {
        op.velocity.multiplyScalar(Math.exp(-12 * dt));
        op.moveSpeed = Math.hypot(op.velocity.x, op.velocity.z);
        op.targetYaw = angleToPlayer;

        const cover = op.coverIndex >= 0 ? this.map.coverPoints[op.coverIndex] : null;
        desiredCrouch = cover && cover.height === 'low' ? 1.0 : 0.45;
        desiredAim = 0.72;

        let coverStillValid = false;
        if (cover) {
          this._v1
            .set(player.position.x - cover.position.x, 0, player.position.z - cover.position.z)
            .normalize();
          const dot = cover.coverNormal.x * this._v1.x + cover.coverNormal.z * this._v1.z;
          coverStillValid = dot < 0.15 && distToPlayer > 4.5 && distToPlayer < 30;
        }

        if (!coverStillValid) {
          this.releaseCover(op);
          if (distToPlayer < 7.5 && op.hasLOS) {
            this.transitionToPeekFire(op, angleToPlayer);
          } else {
            this.transitionToSeekCover(op, player.position);
          }
        } else if (op.stateTimer <= 0) {
          if (canStartBurst || Math.random() < 0.55) {
            this.transitionToPeekFire(op, angleToPlayer);
          } else {
            this.transitionToFlank(op, player.position);
          }
        }
        break;
      }

      case 'PEEK_FIRE': {
        op.velocity.multiplyScalar(Math.exp(-10 * dt));
        op.moveSpeed = Math.hypot(op.velocity.x, op.velocity.z);
        op.targetYaw = angleToPlayer;

        const cover = op.coverIndex >= 0 ? this.map.coverPoints[op.coverIndex] : null;
        if (cover && cover.height === 'high') {
          desiredCrouch = 0.1;
          desiredPeekLean = op.peekSide;
        } else {
          desiredCrouch = 0.05;
          desiredPeekLean = op.peekSide * 0.35;
        }
        desiredAim = 1.0;

        const clearLOS = this.checkLineOfSight(op, player, shootableWorld);
        op.hasLOS = clearLOS;

        if (!clearLOS) {
          op.burstRemaining = 0;
          if (op.stateTimer < 1.2) {
            this.releaseCover(op);
            this.transitionToFlank(op, player.position);
          }
          break;
        }

        showLaser = true;
        if (op.telegraphTimer > 0) {
          op.telegraphTimer -= dt;
        } else if (op.burstRemaining > 0) {
          op.shotCooldown -= dt;
          if (op.shotCooldown <= 0) {
            fireEvent = this.fireOperatorRound(op, player, shootableWorld);
            op.burstRemaining--;
            op.shotIndexInBurst++;
            op.shotCooldown = 0.11 + Math.random() * 0.035;
          }
        } else {
          if (op.coverIndex >= 0 && Math.random() < 0.68 && distToPlayer > 6.5) {
            op.state = 'IN_COVER';
            op.stateTimer = 1.1 + Math.random() * 1.2;
          } else {
            this.releaseCover(op);
            if (Math.random() < 0.55) {
              this.transitionToFlank(op, player.position);
            } else {
              this.transitionToSeekCover(op, player.position);
            }
          }
        }
        break;
      }

      case 'FLANK': {
        desiredAim = op.hasLOS && distToPlayer < 18 ? 0.85 : 0.38;
        this.steerToward(op, op.targetPos, op.preferredSpeed * 1.08, dt);

        if (op.hasLOS && distToPlayer < 14) {
          op.targetYaw = angleToPlayer;
        } else if (op.moveSpeed > 0.35) {
          op.targetYaw = Math.atan2(op.velocity.x, op.velocity.z);
        }

        const distGoal = Math.hypot(
          op.targetPos.x - op.position.x,
          op.targetPos.z - op.position.z
        );
        if (distGoal < 1.4 || op.stateTimer <= 0) {
          if (op.hasLOS && distToPlayer < 24) {
            this.transitionToPeekFire(op, angleToPlayer);
          } else if (!this.transitionToSeekCover(op, player.position)) {
            op.state = 'ADVANCE';
            op.targetPos.copy(player.position);
            op.stateTimer = 3.0;
          }
        }
        break;
      }

      case 'DEAD':
        break;
    }

    op.yaw = dampAngle(op.yaw, op.targetYaw, 9.5, dt);
    op.crouchBlend = damp(op.crouchBlend, desiredCrouch, 8.5, dt);
    op.aimBlend = damp(op.aimBlend, desiredAim, 10.0, dt);
    op.peekLean = damp(op.peekLean, desiredPeekLean, 9.0, dt);

    const targetMoveBlend = clamp(op.moveSpeed / 3.0, 0, 1);
    op.moveBlend = damp(op.moveBlend, targetMoveBlend, 10.0, dt);
    if (op.moveSpeed > 0.15) {
      op.stridePhase += op.moveSpeed * dt * 2.35;
    }

    // Laser sight strictly clamped safely in front of player (never slices camera near plane!)
    op.rig.laserBeam.visible = showLaser;
    if (showLaser) {
      this.updateLaserLength(op, distToPlayer);
    } else {
      op.rig.laserDot.visible = false;
    }

    return fireEvent;
  }

  private transitionToPeekFire(op: EnemyOperator, angleToPlayer: number): void {
    op.state = 'PEEK_FIRE';
    op.telegraphTimer = 0.32 + Math.random() * 0.1;
    op.burstRemaining = 3 + (Math.random() < 0.45 ? 1 : 0);
    op.shotIndexInBurst = 0;
    op.shotCooldown = 0;
    op.stateTimer = 2.6;
    op.targetYaw = angleToPlayer;
    op.peekSide = Math.random() < 0.5 ? -1 : 1;
  }

  private transitionToSeekCover(op: EnemyOperator, playerPos: THREE.Vector3): boolean {
    this.releaseCover(op);
    const bestIdx = this.findBestCoverPoint(op, playerPos, false);
    if (bestIdx < 0) return false;

    const cp = this.map.coverPoints[bestIdx];
    this.occupiedCover.add(bestIdx);
    op.coverIndex = bestIdx;
    op.targetPos.copy(cp.position);
    op.state = 'SEEK_COVER';
    op.stateTimer = 4.2;
    return true;
  }

  private transitionToFlank(op: EnemyOperator, playerPos: THREE.Vector3): void {
    this.releaseCover(op);

    const flankCoverIdx = this.findBestCoverPoint(op, playerPos, true);
    if (flankCoverIdx >= 0) {
      const cp = this.map.coverPoints[flankCoverIdx];
      this.occupiedCover.add(flankCoverIdx);
      op.coverIndex = flankCoverIdx;
      op.targetPos.copy(cp.position);
      op.state = 'FLANK';
      op.stateTimer = 4.0;
      return;
    }

    const dx = op.position.x - playerPos.x;
    const dz = op.position.z - playerPos.z;
    const baseAngle = Math.atan2(dz, dx);
    const side = Math.random() < 0.5 ? 1 : -1;
    const flankAngle = baseAngle + side * (0.65 + Math.random() * 0.45);
    const desiredDist = clamp(Math.hypot(dx, dz), 9.5, 18.0);

    const b = this.map.bounds;
    const tx = clamp(playerPos.x + Math.cos(flankAngle) * desiredDist, b.min.x + 1.4, b.max.x - 1.4);
    const tz = clamp(playerPos.z + Math.sin(flankAngle) * desiredDist, b.min.z + 1.4, b.max.z - 1.4);
    op.targetPos.set(tx, 0, tz);
    op.state = 'FLANK';
    op.stateTimer = 3.6;
  }

  private releaseCover(op: EnemyOperator): void {
    if (op.coverIndex >= 0) {
      this.occupiedCover.delete(op.coverIndex);
      op.coverIndex = -1;
    }
  }

  private findBestCoverPoint(
    op: EnemyOperator,
    playerPos: THREE.Vector3,
    preferFlankAngle: boolean
  ): number {
    const points = this.map.coverPoints;
    if (points.length === 0) return -1;

    const curToPlayerX = op.position.x - playerPos.x;
    const curToPlayerZ = op.position.z - playerPos.z;
    const curAngle = Math.atan2(curToPlayerZ, curToPlayerX);

    let bestIdx = -1;
    let bestScore = -1e9;

    for (let i = 0; i < points.length; i++) {
      if (this.occupiedCover.has(i)) continue;
      const cp: CoverPoint = points[i];

      const toPX = playerPos.x - cp.position.x;
      const toPZ = playerPos.z - cp.position.z;
      const distPlayer = Math.hypot(toPX, toPZ);
      if (distPlayer < 4.5 || distPlayer > 32) continue;

      const invDist = 1 / distPlayer;
      const dirToPlayerX = toPX * invDist;
      const dirToPlayerZ = toPZ * invDist;

      const coverDot = cp.coverNormal.x * dirToPlayerX + cp.coverNormal.z * dirToPlayerZ;

      let score = 0;
      if (coverDot < -0.15) {
        score += 36 + -coverDot * 24;
      } else {
        score -= 22 + coverDot * 20;
      }

      if (distPlayer >= IDEAL_MIN_RANGE && distPlayer <= IDEAL_MAX_RANGE) {
        score += 18 - Math.abs(distPlayer - 14.5) * 0.7;
      } else {
        score -=
          Math.min(
            Math.abs(distPlayer - IDEAL_MIN_RANGE),
            Math.abs(distPlayer - IDEAL_MAX_RANGE)
          ) * 2.2;
      }

      const travelDist = Math.hypot(
        cp.position.x - op.position.x,
        cp.position.z - op.position.z
      );
      score -= travelDist * 0.95;

      if (preferFlankAngle) {
        const candAngle = Math.atan2(-toPZ, -toPX);
        const angDiff = Math.abs(wrapAngle(candAngle - curAngle));
        if (angDiff > 0.45 && angDiff < 1.95) {
          score += 24;
        }
        if (travelDist < 3.5) score -= 18;
      }

      score += Math.random() * 4.5;

      if (score > bestScore) {
        bestScore = score;
        bestIdx = i;
      }
    }

    return bestScore > -10 ? bestIdx : -1;
  }

  private steerToward(
    op: EnemyOperator,
    goal: THREE.Vector3,
    maxSpeed: number,
    dt: number
  ): void {
    op.stuckTimer += dt;
    if (op.stuckTimer > 1.05) {
      const moved = Math.hypot(
        op.position.x - op.stuckAnchor.x,
        op.position.z - op.stuckAnchor.z
      );
      op.stuckAnchor.copy(op.position);
      op.stuckTimer = 0;
      if (moved < 0.28) {
        const toGoalX = goal.x - op.position.x;
        const toGoalZ = goal.z - op.position.z;
        const len = Math.max(0.01, Math.hypot(toGoalX, toGoalZ));
        const sign = Math.random() < 0.5 ? 1 : -1;
        op.escapeDir.set((-toGoalZ / len) * sign, 0, (toGoalX / len) * sign);
        op.escapeTimer = 0.65;
      }
    }

    const desired = this._v1.set(goal.x - op.position.x, 0, goal.z - op.position.z);
    const dist = desired.length();
    if (dist < 0.05) {
      op.velocity.multiplyScalar(Math.exp(-10 * dt));
      op.moveSpeed = Math.hypot(op.velocity.x, op.velocity.z);
      return;
    }
    desired.divideScalar(dist);

    if (op.escapeTimer > 0) {
      op.escapeTimer -= dt;
      desired.addScaledVector(op.escapeDir, 1.35).normalize();
    } else if (op.evadeTimer > 0 && dist > 1.8) {
      // Brief lateral crouch-strafe burst to break incoming sightline while diving to cover
      const evadeWeight = clamp(op.evadeTimer / 0.78, 0, 1) * 0.55;
      desired.addScaledVector(op.evadeStrafeDir, evadeWeight).normalize();
    }

    const repel = this._v2.set(0, 0, 0);
    const probeDist = 0.95;
    const px = op.position.x;
    const pz = op.position.z;

    for (let i = 0; i < this.movementColliders.length; i++) {
      const box = this.movementColliders[i].box;
      const cx = clamp(px, box.min.x, box.max.x);
      const cz = clamp(pz, box.min.z, box.max.z);
      const dx = px - cx;
      const dz = pz - cz;
      const dSq = dx * dx + dz * dz;
      const infl = AGENT_RADIUS + probeDist;
      if (dSq < infl * infl && dSq > 1e-6) {
        const d = Math.sqrt(dSq);
        const weight = (1 - d / infl) * 1.85;
        const nx = dx / d;
        const nz = dz / d;
        repel.x += nx * weight;
        repel.z += nz * weight;

        const tx = -nz;
        const tz = nx;
        const side = tx * desired.x + tz * desired.z >= 0 ? 1 : -1;
        repel.x += tx * side * weight * 0.75;
        repel.z += tz * side * weight * 0.75;
      }
    }

    for (let i = 0; i < this.enemies.length; i++) {
      const other = this.enemies[i];
      if (other === op || other.state === 'DEAD') continue;
      const dx = px - other.position.x;
      const dz = pz - other.position.z;
      const dSq = dx * dx + dz * dz;
      const sepDist = 1.15;
      if (dSq < sepDist * sepDist && dSq > 1e-5) {
        const d = Math.sqrt(dSq);
        const w = (1 - d / sepDist) * 2.1;
        repel.x += (dx / d) * w;
        repel.z += (dz / d) * w;
      }
    }

    desired.add(repel);
    if (desired.lengthSq() > 1e-5) desired.normalize();

    const targetSpeed = dist < 1.3 ? maxSpeed * clamp(dist / 1.3, 0.35, 1.0) : maxSpeed;
    const tvx = desired.x * targetSpeed;
    const tvz = desired.z * targetSpeed;

    op.velocity.x = damp(op.velocity.x, tvx, 8.0, dt);
    op.velocity.z = damp(op.velocity.z, tvz, 8.0, dt);

    op.position.x += op.velocity.x * dt;
    op.position.z += op.velocity.z * dt;

    this.resolveCollisions(op.position);
    op.moveSpeed = Math.hypot(op.velocity.x, op.velocity.z);
  }

  private resolveCollisions(pos: THREE.Vector3): void {
    const b = this.map.bounds;
    pos.x = clamp(pos.x, b.min.x + AGENT_RADIUS + 0.25, b.max.x - AGENT_RADIUS - 0.25);
    pos.z = clamp(pos.z, b.min.z + AGENT_RADIUS + 0.25, b.max.z - AGENT_RADIUS - 0.25);

    for (let pass = 0; pass < 2; pass++) {
      for (let i = 0; i < this.movementColliders.length; i++) {
        const box = this.movementColliders[i].box;
        const cx = clamp(pos.x, box.min.x, box.max.x);
        const cz = clamp(pos.z, box.min.z, box.max.z);
        const dx = pos.x - cx;
        const dz = pos.z - cz;
        const dSq = dx * dx + dz * dz;

        if (dSq < AGENT_RADIUS * AGENT_RADIUS) {
          if (dSq > 1e-6) {
            const d = Math.sqrt(dSq);
            const push = AGENT_RADIUS - d;
            pos.x += (dx / d) * push;
            pos.z += (dz / d) * push;
          } else {
            const dMinX = Math.abs(pos.x - box.min.x);
            const dMaxX = Math.abs(box.max.x - pos.x);
            const dMinZ = Math.abs(pos.z - box.min.z);
            const dMaxZ = Math.abs(box.max.z - pos.z);
            const m = Math.min(dMinX, dMaxX, dMinZ, dMaxZ);
            if (m === dMinX) pos.x = box.min.x - AGENT_RADIUS;
            else if (m === dMaxX) pos.x = box.max.x + AGENT_RADIUS;
            else if (m === dMinZ) pos.z = box.min.z - AGENT_RADIUS;
            else pos.z = box.max.z + AGENT_RADIUS;
          }
        }
      }
    }
  }

  private checkLineOfSight(
    op: EnemyOperator,
    player: PlayerSnapshot,
    shootableWorld: THREE.Object3D[]
  ): boolean {
    const eyeY = op.baseY + lerp(1.56, 1.18, op.crouchBlend);
    this._eyePos.set(op.position.x, eyeY, op.position.z);

    this._v4.copy(player.eyePosition);
    this._v4.y -= 0.14;

    this._dir.subVectors(this._v4, this._eyePos);
    const dist = this._dir.length();
    if (dist < 0.5) return true;
    this._dir.divideScalar(dist);

    this._raycaster.set(this._eyePos, this._dir);
    this._raycaster.near = 0.25;
    this._raycaster.far = dist - 0.35;

    const hits = this._raycaster.intersectObjects(shootableWorld, true);
    if (hits.length === 0) return true;

    this._dir.subVectors(player.eyePosition, this._eyePos);
    const eyeDist = this._dir.length();
    if (eyeDist < 0.5) return true;
    this._dir.divideScalar(eyeDist);
    this._raycaster.set(this._eyePos, this._dir);
    this._raycaster.near = 0.25;
    this._raycaster.far = eyeDist - 0.35;
    const eyeHits = this._raycaster.intersectObjects(shootableWorld, true);
    return eyeHits.length === 0;
  }

  private fireOperatorRound(
    op: EnemyOperator,
    player: PlayerSnapshot,
    shootableWorld: THREE.Object3D[]
  ): EnemyFireEvent {
    op.rig.root.updateMatrixWorld(true);
    op.rig.muzzleNode.getWorldPosition(this._muzzlePos);

    op.muzzleFlashTimer = 0.06;
    op.recoilKick = 1.0;
    op.rig.muzzleFlashGroup.visible = true;
    op.rig.muzzleFlashGroup.rotation.z = Math.random() * Math.PI * 2;
    op.rig.muzzleFlashGroup.scale.setScalar(1.0);
    // Subtle muzzle smoke puff rising from suppressor after firing
    this.spawnMuzzleSmoke(this._muzzlePos, op.burstRemaining <= 1 ? 2 : 1, 0.22);

    const dist = this._muzzlePos.distanceTo(player.eyePosition);

    let hitChance = clamp(0.64 - dist * 0.015, 0.14, 0.58);
    if (op.shotIndexInBurst === 0) hitChance *= 0.55;
    else if (op.shotIndexInBurst >= 2) hitChance *= 1.15;

    if (player.stance === 'sliding') hitChance *= 0.42;
    else if (player.isSprinting || player.moveSpeedRatio > 0.72) hitChance *= 0.58;
    else if (player.moveSpeedRatio < 0.12) hitChance *= 1.28;

    if (player.stance === 'crouching') hitChance *= 0.82;
    hitChance = clamp(hitChance, 0.06, 0.72);

    this._v3.copy(player.eyePosition);
    this._v3.y -= 0.22;
    this._dir.subVectors(this._v3, this._muzzlePos);
    const muzzleDist = Math.max(0.1, this._dir.length());
    this._dir.divideScalar(muzzleDist);

    this._raycaster.set(this._muzzlePos, this._dir);
    this._raycaster.near = 0.05;
    this._raycaster.far = muzzleDist - 0.3;
    const muzzleBlocked = this._raycaster.intersectObjects(shootableWorld, true).length > 0;

    const hitPlayer = !muzzleBlocked && Math.random() < hitChance;
    const targetPos = new THREE.Vector3();

    if (hitPlayer) {
      targetPos.copy(player.eyePosition);
      targetPos.x += (Math.random() - 0.5) * 0.24;
      targetPos.y -= 0.12 + Math.random() * 0.34;
      targetPos.z += (Math.random() - 0.5) * 0.24;
    } else {
      const spreadMeters = (op.shotIndexInBurst === 0 ? 0.65 : 0.48) + dist * 0.045;
      const right = this._v1.set(-this._dir.z, 0, this._dir.x);
      if (right.lengthSq() > 1e-4) right.normalize();
      else right.set(1, 0, 0);

      const sideSign = Math.random() < 0.5 ? -1 : 1;
      const lateralOffset = sideSign * (0.38 + Math.random() * spreadMeters);
      const verticalOffset = (Math.random() - 0.42) * spreadMeters * 0.85;

      const aimPoint = this._v2
        .copy(player.eyePosition)
        .addScaledVector(right, lateralOffset);
      aimPoint.y = Math.max(0.2, aimPoint.y + verticalOffset);

      const missDir = this._v3.subVectors(aimPoint, this._muzzlePos).normalize();
      this._raycaster.set(this._muzzlePos, missDir);
      this._raycaster.near = 0.1;
      this._raycaster.far = 65;
      const worldHits = this._raycaster.intersectObjects(shootableWorld, true);
      if (worldHits.length > 0) {
        targetPos.copy(worldHits[0].point);
      } else {
        targetPos.copy(this._muzzlePos).addScaledVector(missDir, Math.min(40, dist + 10));
      }
    }

    const damage = hitPlayer ? 9 + Math.floor(Math.random() * 4) : 0;

    return {
      enemyId: op.id,
      muzzlePos: this._muzzlePos.clone(),
      targetPos,
      hitPlayer,
      damage,
    };
  }

  // ---------------------------------------------------------------------------
  // ANALYTICAL 2-BONE ARM IK & ATHLETIC PROCEDURAL ANIMATION
  // ---------------------------------------------------------------------------

  /**
   * Exact analytical 2-bone Law-of-Cosines IK solver in `torso` local space.
   * Aligns upper arm (`-Y` axis) from shoulder -> elbow and forearm (`-Y` axis) from elbow -> targetAnchor,
   * orienting local `-Z` outward along the elbow bend so elbow pads always sit naturally outside.
   */
  private solveTwoBoneArmIK(
    shoulder: THREE.Group,
    elbow: THREE.Group,
    targetInTorso: THREE.Vector3,
    poleDir: THREE.Vector3
  ): void {
    const L1 = UPPER_ARM_LEN;
    const L2 = FOREARM_LEN;

    this._ikD.subVectors(targetInTorso, shoulder.position);
    const rawDist = this._ikD.length();
    if (rawDist < 1e-4) return;

    const minDist = Math.abs(L1 - L2) + 0.025;
    const maxDist = L1 + L2 - 0.004;
    const dist = clamp(rawDist, minDist, maxDist);

    this._ikU.copy(this._ikD).divideScalar(rawDist);

    // Law of cosines for shoulder angle relative to shoulder->target axis
    const cosA = clamp((L1 * L1 + dist * dist - L2 * L2) / (2 * L1 * dist), -1, 1);
    const sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));

    // Orthogonalize pole vector against u
    const poleDotU = poleDir.dot(this._ikU);
    this._ikP.copy(poleDir).addScaledVector(this._ikU, -poleDotU);
    if (this._ikP.lengthSq() < 1e-6) {
      this._ikP.set(0, -1, 0).addScaledVector(this._ikU, this._ikU.y);
    }
    this._ikP.normalize();

    // Exact elbow position in torso space
    this._ikElbow
      .copy(shoulder.position)
      .addScaledVector(this._ikU, L1 * cosA)
      .addScaledVector(this._ikP, L1 * sinA);

    // Unit bone directions
    this._ikUpperDir.subVectors(this._ikElbow, shoulder.position).normalize();
    this._ikLowerDir.subVectors(targetInTorso, this._ikElbow).normalize();

    // Right-handed basis for shoulder: -Y points along upper arm, +Z points toward inner forearm bend
    this._ikY.copy(this._ikUpperDir).negate();
    const dotUL = this._ikLowerDir.dot(this._ikUpperDir);
    this._ikZ.copy(this._ikLowerDir).addScaledVector(this._ikUpperDir, -dotUL);
    if (this._ikZ.lengthSq() < 1e-6) {
      // Nearly straight arm fallback: bend away from pole
      this._ikZ.copy(this._ikP).negate();
    } else {
      this._ikZ.normalize();
    }
    this._ikX.crossVectors(this._ikY, this._ikZ).normalize();
    this._ikZ.crossVectors(this._ikX, this._ikY).normalize();

    this._ikMat.makeBasis(this._ikX, this._ikY, this._ikZ);
    shoulder.quaternion.setFromRotationMatrix(this._ikMat);

    // Pure hinge bend around local +X (rotating -Y toward +Z requires NEGATIVE angle!)
    const bendAngle = Math.acos(clamp(dotUL, -1, 1));
    elbow.rotation.set(-bendAngle, 0, 0);
  }

  private applyArticulatedPose(
    op: EnemyOperator,
    elapsed: number,
    aimPitch: number
  ): void {
    const r = op.rig;
    const stride = op.stridePhase;
    const m = op.moveBlend;
    const c = op.crouchBlend;
    const a = op.aimBlend;

    // 1. Athletic Standing Combat Stance vs. Authentic One-Knee-Down Kneeling Crouch
    const walkBob = Math.abs(Math.sin(stride)) * 0.026 * m * (1 - c * 0.65);
    const breath = Math.sin(elapsed * 2.4 + op.preferredSpeed * 5) * 0.006;

    // Standing idle: staggered athletic shoulder-width stance (left foot forward, right braced back, both flat on y=0!)
    const idleLeftHipX = -0.28;
    const idleLeftKneeX = 0.34;
    const idleRightHipX = 0.02;
    const idleRightKneeX = 0.26;

    // Stride cycle when moving
    const runLeftHipX = Math.sin(stride) * 0.56 - 0.06;
    const runRightHipX = -Math.sin(stride) * 0.56 + 0.04;
    const runLeftKneeX = Math.max(0.08, Math.cos(stride - 0.35) * 0.62 + 0.22);
    const runRightKneeX = Math.max(0.08, -Math.cos(stride - 0.35) * 0.62 + 0.22);

    const standLeftHipX = lerp(idleLeftHipX, runLeftHipX, m);
    const standLeftKneeX = lerp(idleLeftKneeX, runLeftKneeX, m);
    const standRightHipX = lerp(idleRightHipX, runRightHipX, m);
    const standRightKneeX = lerp(idleRightKneeX, runRightKneeX, m);

    // Authentic Spec-Ops One-Knee-Down Crouch:
    // Left foot planted solidly forward (~90° knee bend, boot flat on y=0),
    // Right thigh straight down with knee pad braced cleanly at y≈0.07m above wet asphalt!
    const crouchLeftHipX = -1.42;
    const crouchLeftKneeX = 1.5;
    const crouchLeftAnkleX = -(crouchLeftHipX + crouchLeftKneeX);

    const crouchRightHipX = 0.06;
    const crouchRightKneeX = 1.48;
    const crouchRightAnkleX = -1.12;

    const leftHipX = lerp(standLeftHipX, crouchLeftHipX, c);
    const leftKneeX = lerp(standLeftKneeX, crouchLeftKneeX, c);
    const leftAnkleX = lerp(-(standLeftHipX + standLeftKneeX), crouchLeftAnkleX, c);

    const rightHipX = lerp(standRightHipX, crouchRightHipX, c);
    const rightKneeX = lerp(standRightKneeX, crouchRightKneeX, c);
    const rightAnkleX = lerp(-(standRightHipX + standRightKneeX), crouchRightAnkleX, c);

    // Exact grounded pelvis Y: standing 0.922m (athletic flex) -> crouched 0.576m (boots flush at y=0.000!)
    const standingPelvisY = lerp(0.922, 0.935, m);
    const crouchedPelvisY = 0.576;
    const pelvisY = lerp(standingPelvisY, crouchedPelvisY, c) + walkBob;

    r.pelvis.position.set(op.peekLean * 0.16, pelvisY, 0);
    r.pelvis.rotation.set(
      lerp(0.02 * m, 0.04, c),
      Math.sin(stride) * 0.08 * m * (1 - c) - a * 0.1,
      -op.peekLean * 0.06
    );

    r.leftHip.rotation.set(
      leftHipX,
      lerp(0.14, 0.04, m) + 0.08 * c,
      lerp(0.06, 0.03, m)
    );
    r.leftKnee.rotation.set(leftKneeX, 0, 0);
    r.leftAnkle.rotation.set(leftAnkleX, 0, lerp(-0.06, -0.02, m));

    r.rightHip.rotation.set(
      rightHipX,
      lerp(-0.18, -0.04, m) - 0.12 * c,
      lerp(-0.06, -0.03, m)
    );
    r.rightKnee.rotation.set(rightKneeX, 0, 0);
    r.rightAnkle.rotation.set(rightAnkleX, 0, lerp(0.06, 0.02, m));

    // 2. Zone-specific Hit Stagger spring envelope
    let flinchFactor = 0;
    if (op.flinchTimer > 0 && op.flinchDuration > 0) {
      const norm = clamp(op.flinchTimer / op.flinchDuration, 0, 1);
      // Fast punch-in, smooth damped recovery
      flinchFactor = Math.sin(norm * Math.PI * 0.5);
    }

    const headZoneFlinch = op.flinchZone === 'head' ? flinchFactor : 0;
    const torsoZoneFlinch = op.flinchZone === 'torso' ? flinchFactor : 0;
    const limbZoneFlinch = op.flinchZone === 'limb' ? flinchFactor : 0;

    // Subtle chest-hunch pelvis drop on heavy torso hit
    r.pelvis.position.y -= torsoZoneFlinch * 0.032;

    // 3. Athletic Bladed Torso Posture + Zone-Specific Hit Reactions
    const torsoForwardLean = lerp(0.04 + 0.08 * m, 0.07, c);
    const recoilPitch = -op.recoilKick * 0.055;
    const torsoYaw = lerp(-Math.sin(stride) * 0.09 * m, -0.22, a);
    const torsoFlinchPitch =
      torsoZoneFlinch * op.flinchPitch +
      headZoneFlinch * op.flinchPitch * 0.3 +
      limbZoneFlinch * op.flinchPitch * 0.55;
    const torsoFlinchYaw =
      limbZoneFlinch * op.flinchYaw +
      torsoZoneFlinch * op.flinchYaw * 0.5 +
      headZoneFlinch * op.flinchYaw * 0.35;

    r.torso.position.set(0, 0.08 + breath, 0);
    r.torso.rotation.set(
      torsoForwardLean + recoilPitch + torsoFlinchPitch,
      torsoYaw + torsoFlinchYaw,
      op.peekLean * 0.22 + op.flinchRoll * flinchFactor
    );

    // 4. Head Tracking + Crisp Head-Snap Stagger on Headshot
    const clampedPitch = clamp(aimPitch, -0.35, 0.35);
    const headSnapPitch =
      headZoneFlinch * op.flinchPitch +
      torsoZoneFlinch * op.flinchPitch * 0.45;
    r.head.rotation.set(
      -torsoForwardLean * 0.78 + clampedPitch * 0.85 + headSnapPitch,
      -(torsoYaw + r.pelvis.rotation.y) * 0.92 + headZoneFlinch * op.flinchYaw * 1.15,
      -op.peekLean * 0.16 - op.flinchRoll * (op.flinchZone === 'head' ? 0.9 : 0.4) * flinchFactor
    );

    // 5. Gimbal-Free Chest-Mounted Rifle Alignment (`chestAimPivot`)
    this._qPelvis.setFromEuler(r.pelvis.rotation);
    this._qTorso.setFromEuler(r.torso.rotation);
    this._qParent.multiplyQuaternions(this._qPelvis, this._qTorso);

    this._eulerTmp.set(clampedPitch - op.recoilKick * 0.04, 0, 0);
    this._qAimed.setFromEuler(this._eulerTmp);

    this._eulerTmp.set(0.26 + Math.sin(stride) * 0.04 * m, 0.28, 0.06);
    this._qLowReady.setFromEuler(this._eulerTmp);

    this._qDesiredRifle.copy(this._qLowReady).slerp(this._qAimed, a);

    r.chestAimPivot.quaternion
      .copy(this._qParent)
      .invert()
      .multiply(this._qDesiredRifle);

    r.chestAimPivot.position.set(
      lerp(-0.075, -0.102, a),
      lerp(0.325, 0.378, a),
      lerp(0.145, 0.105, a) - op.recoilKick * 0.022
    );

    // 6. Dynamic 2-Point Matte Black Tactical Rifle Sling (left shoulder buckle -> carbine QD swivel)
    r.slingMesh.visible = true;
    this._slingEnd
      .copy(r.slingSwivelAnchor.position)
      .applyQuaternion(r.chestAimPivot.quaternion)
      .add(r.chestAimPivot.position);
    this._slingMid.addVectors(this._slingStart, this._slingEnd).multiplyScalar(0.5);
    const slingLen = this._slingStart.distanceTo(this._slingEnd);
    r.slingMesh.position.copy(this._slingMid);
    r.slingMesh.scale.set(1, 1, Math.max(0.05, slingLen));
    this._ikUpperDir.subVectors(this._slingEnd, this._slingStart).normalize();
    this._ikY.set(0, 0, 1); // Strap flat normal faces outward along chest +Z
    this._ikX.crossVectors(this._ikY, this._ikUpperDir);
    if (this._ikX.lengthSq() < 1e-5) this._ikX.set(1, 0, 0);
    else this._ikX.normalize();
    this._ikY.crossVectors(this._ikUpperDir, this._ikX).normalize();
    this._ikMat.makeBasis(this._ikX, this._ikY, this._ikUpperDir);
    r.slingMesh.quaternion.setFromRotationMatrix(this._ikMat);

    // 7. Analytical 2-Bone IK locking BOTH gloved hands tightly to pistol grip & vertical foregrip!
    this._ikTarget
      .copy(r.gripAnchor.position)
      .applyQuaternion(r.chestAimPivot.quaternion)
      .add(r.chestAimPivot.position);
    this.solveTwoBoneArmIK(r.rightShoulder, r.rightElbow, this._ikTarget, this._poleRight);

    this._ikTarget
      .copy(r.foregripAnchor.position)
      .applyQuaternion(r.chestAimPivot.quaternion)
      .add(r.chestAimPivot.position);
    this.solveTwoBoneArmIK(r.leftShoulder, r.leftElbow, this._ikTarget, this._poleLeft);
  }

  private killOperator(
    op: EnemyOperator,
    forwardDot: number,
    leftDot: number
  ): void {
    op.state = 'DEAD';
    op.deadTimer = 0;
    op.fadingStarted = false;
    op.velocity.set(0, 0, 0);
    op.moveSpeed = 0;
    this.releaseCover(op);

    op.rig.laserBeam.visible = false;
    op.rig.laserDot.visible = false;
    op.rig.muzzleFlashGroup.visible = false;
    op.rig.slingMesh.visible = false;
    op.muzzleFlashTimer = 0;

    op.collapseForward = forwardDot <= 0.15 ? -1 : 1;
    op.collapseRoll = clamp(-leftDot * 0.55 + (Math.random() - 0.5) * 0.3, -0.65, 0.65);

    // Detach carbine cleanly from torso to operator root so it drops & clatters flat onto wet asphalt!
    if (!op.rifleDetached) {
      op.rig.root.updateMatrixWorld(true);
      op.rig.root.attach(op.rig.chestAimPivot);
      op.rifleDetached = true;
      op.droppedRifleLanded = false;
      op.droppedRifleVel.set(
        -0.55 - Math.random() * 0.45,
        0.85 + Math.random() * 0.35,
        0.55 + op.collapseForward * 0.35
      );
    }
  }

  private updateDeadOperator(op: EnemyOperator, dt: number): boolean {
    op.deadTimer += dt;
    const r = op.rig;

    // Decay lethal headshot spark if active
    if (op.headSparkTimer > 0) {
      op.headSparkTimer = Math.max(0, op.headSparkTimer - dt);
      r.headSparkGroup.visible = op.headSparkTimer > 0;
      r.headSparkGroup.rotation.z += dt * 42;
    } else {
      r.headSparkGroup.visible = false;
    }

    // Electronics fail-flicker on NVG & IFF strobes (0 -> 0.24s) before total blackout
    if (op.deadTimer < 0.24) {
      const flicker = Math.sin(op.deadTimer * 95) > 0.15 ? 1 : 0;
      r.nvgLensMat.emissiveIntensity = flicker * 1.4;
      r.iffStrobeMat.emissiveIntensity = flicker * 1.0;
    } else {
      r.nvgLensMat.emissiveIntensity = 0.0;
      r.nvgLensMat.color.setHex(0x14181e);
      r.iffStrobeMat.emissiveIntensity = 0.0;
      r.iffStrobeMat.color.setHex(0x2a1216);
      r.chemlightMat.emissiveIntensity = damp(r.chemlightMat.emissiveIntensity, 0.12, 3, dt);
    }

    // Authentic Multi-Stage Momentum-Weighted Collapse:
    // Stage 1 (0.0 -> 0.24s): Knees buckle swiftly while torso absorbs momentum impulse
    // Stage 2 (0.24 -> 0.74s): Full body topples along hitDir and settles cleanly onto wet asphalt (y >= 0.17)
    const startPelvisY = lerp(0.922, 0.576, op.crouchBlend);
    const groundPelvisY = 0.17;
    const stage1End = 0.24;
    const stage2End = 0.74;

    if (op.deadTimer <= stage1End) {
      const k1 = clamp(op.deadTimer / stage1End, 0, 1);
      const buckle = k1 * k1;
      const bucklePelvisY = Math.min(startPelvisY, lerp(startPelvisY, 0.52, buckle));
      r.pelvis.position.y = bucklePelvisY;
      r.pelvis.position.z = lerp(0, op.collapseForward * 0.12, buckle);
      r.pelvis.rotation.x = lerp(r.pelvis.rotation.x, op.collapseForward * 0.36, clamp(buckle * 1.1, 0, 1));
      r.pelvis.rotation.z = lerp(r.pelvis.rotation.z, op.collapseRoll * 0.35, buckle);

      // Sharp knee buckle!
      r.leftHip.rotation.x = damp(r.leftHip.rotation.x, -0.78, 12, dt);
      r.leftKnee.rotation.x = damp(r.leftKnee.rotation.x, 1.38, 14, dt);
      r.rightHip.rotation.x = damp(r.rightHip.rotation.x, -0.58, 12, dt);
      r.rightKnee.rotation.x = damp(r.rightKnee.rotation.x, 1.32, 14, dt);

      r.torso.rotation.x = damp(r.torso.rotation.x, op.collapseForward * 0.32, 12, dt);
      r.head.rotation.x = damp(r.head.rotation.x, op.collapseForward * 0.42, 12, dt);
    } else {
      const k2 = clamp((op.deadTimer - stage1End) / (stage2End - stage1End), 0, 1);
      let eased: number;
      if (k2 < 0.84) {
        const u = k2 / 0.84;
        eased = u * u * 1.025;
      } else {
        const u = (k2 - 0.84) / 0.16;
        eased = 1.025 - 0.025 * Math.sin(u * Math.PI * 0.5);
      }
      eased = clamp(eased, 0, 1);

      const midPelvisY = Math.min(startPelvisY, 0.52);
      r.pelvis.position.y = lerp(midPelvisY, groundPelvisY, eased);
      r.pelvis.position.z = lerp(op.collapseForward * 0.12, op.collapseForward * 0.46, eased);
      r.pelvis.rotation.x = lerp(
        op.collapseForward * 0.36,
        op.collapseForward * (Math.PI * 0.48),
        eased
      );
      r.pelvis.rotation.z = lerp(op.collapseRoll * 0.35, op.collapseRoll, eased);

      r.torso.rotation.x = damp(r.torso.rotation.x, op.collapseForward * 0.12, 8, dt);
      r.torso.rotation.y = damp(r.torso.rotation.y, op.collapseRoll * 0.35, 8, dt);
      r.head.rotation.x = damp(r.head.rotation.x, op.collapseForward * 0.22, 8, dt);
      r.head.rotation.z = damp(r.head.rotation.z, op.collapseRoll * 0.55, 8, dt);

      r.leftHip.rotation.x = damp(r.leftHip.rotation.x, -0.22, 7, dt);
      r.leftHip.rotation.z = damp(r.leftHip.rotation.z, 0.28, 7, dt);
      r.leftKnee.rotation.x = damp(r.leftKnee.rotation.x, 0.44, 7, dt);

      r.rightHip.rotation.x = damp(r.rightHip.rotation.x, -0.08, 7, dt);
      r.rightHip.rotation.z = damp(r.rightHip.rotation.z, -0.24, 7, dt);
      r.rightKnee.rotation.x = damp(r.rightKnee.rotation.x, 0.28, 7, dt);
    }

    // Splay arms naturally outward during collapse
    this._eulerTmp.set(-0.32, 0, 0.72);
    this._qAimed.setFromEuler(this._eulerTmp);
    r.leftShoulder.quaternion.slerp(this._qAimed, 1 - Math.exp(-6.5 * dt));
    r.leftElbow.rotation.x = damp(r.leftElbow.rotation.x, -0.42, 6.5, dt);

    this._eulerTmp.set(-0.38, 0, -0.64);
    this._qAimed.setFromEuler(this._eulerTmp);
    r.rightShoulder.quaternion.slerp(this._qAimed, 1 - Math.exp(-6.5 * dt));
    r.rightElbow.rotation.x = damp(r.rightElbow.rotation.x, -0.38, 6.5, dt);

    // Ballistic dropped-weapon tumble onto wet asphalt beside operator (y = 0.045m flat on its side!)
    if (op.rifleDetached && !op.droppedRifleLanded) {
      op.droppedRifleVel.y -= 10.5 * dt;
      r.chestAimPivot.position.addScaledVector(op.droppedRifleVel, dt);
      // Roll carbine smoothly flat onto its side as it drops
      this._eulerTmp.set(0.02, 0.48 + op.collapseRoll * 0.6, Math.PI * 0.5);
      this._qLowReady.setFromEuler(this._eulerTmp);
      r.chestAimPivot.quaternion.slerp(this._qLowReady, 1 - Math.exp(-9 * dt));

      if (r.chestAimPivot.position.y <= 0.048) {
        r.chestAimPivot.position.y = 0.048;
        if (Math.abs(op.droppedRifleVel.y) > 1.1) {
          op.droppedRifleVel.y *= -0.24;
          op.droppedRifleVel.x *= 0.45;
          op.droppedRifleVel.z *= 0.45;
        } else {
          op.droppedRifleVel.set(0, 0, 0);
          r.chestAimPivot.quaternion.copy(this._qLowReady);
          op.droppedRifleLanded = true;
        }
      }
    }

    if (op.deadTimer >= CORPSE_HOLD_SEC) {
      if (!op.fadingStarted) {
        op.fadingStarted = true;
        this.beginCorpseFade(op);
      }
      const fadeT = clamp(
        (op.deadTimer - CORPSE_HOLD_SEC) / (CORPSE_TOTAL_SEC - CORPSE_HOLD_SEC),
        0,
        1
      );
      const opacity = 1 - fadeT;
      for (let i = 0; i < r.fadeMaterials.length; i++) {
        const m = r.fadeMaterials[i] as THREE.MeshStandardMaterial;
        m.opacity = opacity;
      }
    }

    return op.deadTimer >= CORPSE_TOTAL_SEC;
  }

  private beginCorpseFade(op: EnemyOperator): void {
    const cache = new Map<THREE.Material, THREE.Material>();
    for (let i = 0; i < op.rig.visualMeshes.length; i++) {
      const mesh = op.rig.visualMeshes[i];
      mesh.castShadow = false;
      const orig = mesh.material as THREE.Material;
      let clone = cache.get(orig);
      if (!clone) {
        clone = orig.clone();
        clone.transparent = true;
        clone.depthWrite = false;
        clone.opacity = 1.0;
        cache.set(orig, clone);
        op.rig.fadeMaterials.push(clone);
      }
      mesh.material = clone;
    }
  }

  // ---------------------------------------------------------------------------
  // SPAWNING & LIGHTING HELPERS
  // ---------------------------------------------------------------------------

  private pickWaveSpawnPositions(count: number): THREE.Vector3[] {
    const candidates: THREE.Vector3[] =
      this.map.enemySpawns.length > 0
        ? this.map.enemySpawns.map((s) => s.clone())
        : this.generateFallbackSpawns(count);

    const scored = candidates.map((pt) => {
      const d = Math.hypot(
        pt.x - this.lastPlayerPos.x,
        pt.z - this.lastPlayerPos.z
      );
      const safeBonus = d >= 12 ? 30 : d * 2;
      return { pt, score: safeBonus + Math.random() * 14 };
    });
    scored.sort((a, b) => b.score - a.score);

    const out: THREE.Vector3[] = [];
    for (let i = 0; i < count; i++) {
      const base = scored[i % scored.length].pt.clone();
      if (i >= scored.length) {
        const ang = i * 2.1;
        base.x += Math.cos(ang) * 1.4;
        base.z += Math.sin(ang) * 1.4;
        this.resolveCollisions(base);
      }
      out.push(base);
    }
    return out;
  }

  private generateFallbackSpawns(count: number): THREE.Vector3[] {
    const out: THREE.Vector3[] = [];
    const b = this.map.bounds;
    for (let i = 0; i < Math.max(count, 6); i++) {
      const t = i / Math.max(1, count);
      const pos = new THREE.Vector3(
        lerp(b.min.x + 2, b.max.x - 2, (i * 0.37) % 1),
        0,
        lerp(b.min.z + 2, b.max.z - 2, t)
      );
      this.resolveCollisions(pos);
      out.push(pos);
    }
    return out;
  }

  private spawnOperator(
    spawnPos: THREE.Vector3,
    lookAt: THREE.Vector3,
    wave: number,
    callsignIndex: number,
    isQA: boolean
  ): EnemyOperator {
    const id = `enemy_${this.nextEnemySerial++}`;
    const name = CALLSIGNS[callsignIndex % CALLSIGNS.length];
    const nvgColor = callsignIndex % 4 === 2 ? 0x38d8f0 : 0xff6820;

    const rig = this.buildOperatorRig(id, nvgColor);
    const pos = spawnPos.clone();
    const baseY = Math.abs(pos.y) < 0.08 ? 0 : pos.y;
    pos.y = 0;

    if (!isQA) {
      this.resolveCollisions(pos);
    }

    const yaw = Math.atan2(lookAt.x - pos.x, lookAt.z - pos.z);
    rig.root.position.set(pos.x, baseY, pos.z);
    rig.root.rotation.set(0, yaw, 0);
    this.scene.add(rig.root);

    const maxHp = 100 + Math.min(Math.max(0, wave - 1), 5) * 6;

    const op: EnemyOperator = {
      id,
      name,
      rig,
      hp: maxHp,
      maxHp,
      state: 'ADVANCE',
      stateTimer: 1.5 + Math.random() * 1.5,
      position: pos,
      velocity: new THREE.Vector3(),
      yaw,
      targetYaw: yaw,
      moveSpeed: 0,
      stridePhase: Math.random() * Math.PI * 2,
      moveBlend: 0,
      crouchBlend: 0,
      aimBlend: 0.6,
      peekLean: 0,
      peekSide: Math.random() < 0.5 ? -1 : 1,
      coverIndex: -1,
      targetPos: lookAt.clone(),
      telegraphTimer: 0.35,
      burstRemaining: 0,
      shotCooldown: 0,
      shotIndexInBurst: 0,
      muzzleFlashTimer: 0,
      recoilKick: 0,
      hasLOS: false,
      losCheckTimer: Math.random() * 0.15,
      flinchTimer: 0,
      flinchDuration: 0.28,
      flinchZone: 'torso',
      flinchPitch: 0,
      flinchRoll: 0,
      flinchYaw: 0,
      headSparkTimer: 0,
      evadeTimer: 0,
      evadeStrafeDir: new THREE.Vector3(1, 0, 0),
      stuckAnchor: pos.clone(),
      stuckTimer: 0,
      escapeTimer: 0,
      escapeDir: new THREE.Vector3(1, 0, 0),
      deadTimer: 0,
      collapseForward: -1,
      collapseRoll: 0,
      rifleDetached: false,
      droppedRifleVel: new THREE.Vector3(),
      droppedRifleLanded: false,
      fadingStarted: false,
      qaCrouching: false,
      qaFiring: false,
      qaAimPitch: 0,
      preferredSpeed: 3.35 + Math.random() * 0.75,
      nvgColor,
      baseY,
    };

    this.enemies.push(op);
    this.enemyMap.set(id, op);

    if (!isQA) {
      if (callsignIndex % 2 === 0) {
        if (!this.transitionToSeekCover(op, this.lastPlayerPos)) {
          op.state = 'ADVANCE';
          op.targetPos.copy(this.lastPlayerPos);
        }
      } else {
        op.state = 'ADVANCE';
        op.targetPos.copy(this.lastPlayerPos);
      }
      this.applyArticulatedPose(op, 0, 0);
    }

    return op;
  }

  private updateLaserLength(op: EnemyOperator, distToTarget: number): void {
    const beam = op.rig.laserBeam;
    const dot = op.rig.laserDot;
    // Always terminate safely short of the player camera near-plane and cap max length at 5.2m
    const clampedLen = Math.max(1.2, Math.min(distToTarget - 2.6, 5.2));
    // laserGeo is rotated onto +Z axis inside chestAimPivot, so scale strictly along Z!
    beam.scale.set(1, 1, clampedLen);
    beam.position.set(0.024, 0.044, 0.545 + clampedLen * 0.5);
    dot.position.set(0.024, 0.044, 0.545 + clampedLen);
    // Hide laserDot when clamped mid-air so no red dot hovers in empty air or near the lens
    dot.visible = distToTarget <= 5.2 && 0.545 + clampedLen >= distToTarget - 0.25;
  }

  private refreshMuzzleLights(elapsed: number): void {
    let lightIdx = 0;
    for (let i = 0; i < this.enemies.length && lightIdx < this.muzzleLights.length; i++) {
      const op = this.enemies[i];
      if (op.state === 'DEAD') continue;
      const activeFlash = op.muzzleFlashTimer > 0 || (this.qaMode && op.qaFiring);
      if (activeFlash) {
        op.rig.root.updateMatrixWorld(true);
        op.rig.muzzleNode.getWorldPosition(this._muzzlePos);
        const light = this.muzzleLights[lightIdx++];
        light.position.copy(this._muzzlePos);
        light.intensity = this.qaMode
          ? 6.5 + Math.sin(elapsed * 26 + i) * 1.0
          : 7.5 * clamp(op.muzzleFlashTimer / 0.055, 0.35, 1.0);
      }
    }
    while (lightIdx < this.muzzleLights.length) {
      this.muzzleLights[lightIdx++].intensity = 0;
    }
  }

  private countActiveAlive(): number {
    let n = 0;
    for (let i = 0; i < this.enemies.length; i++) {
      if (this.enemies[i].state !== 'DEAD') n++;
    }
    return n;
  }

  private spawnMuzzleSmoke(
    pos: THREE.Vector3,
    count = 1,
    baseOpacity = 0.22
  ): void {
    for (let c = 0; c < count; c++) {
      const puff = this.enemySmoke[this.smokeCursor];
      this.smokeCursor = (this.smokeCursor + 1) % this.enemySmoke.length;
      puff.active = true;
      puff.age = c * 0.08;
      puff.life = 0.78 + Math.random() * 0.28;
      puff.startScale = 0.075 + Math.random() * 0.03;
      puff.endScale = 0.26 + Math.random() * 0.09;
      puff.baseOpacity = baseOpacity;
      puff.velocity.set(
        (Math.random() - 0.5) * 0.22,
        0.42 + Math.random() * 0.22,
        (Math.random() - 0.5) * 0.22
      );
      puff.sprite.position.set(
        pos.x + (Math.random() - 0.5) * 0.04,
        pos.y + c * 0.045,
        pos.z + (Math.random() - 0.5) * 0.04
      );
      puff.sprite.scale.setScalar(puff.startScale);
      puff.mat.opacity = puff.baseOpacity;
      puff.sprite.visible = true;
    }
  }

  private updateMuzzleSmoke(dt: number): void {
    for (let i = 0; i < this.enemySmoke.length; i++) {
      const puff = this.enemySmoke[i];
      if (!puff.active) continue;
      puff.age += dt;
      if (puff.age >= puff.life) {
        puff.active = false;
        puff.sprite.visible = false;
        puff.mat.opacity = 0;
        continue;
      }
      const t = puff.age / puff.life;
      puff.sprite.position.addScaledVector(puff.velocity, dt);
      puff.velocity.x *= Math.exp(-1.5 * dt);
      puff.velocity.z *= Math.exp(-1.5 * dt);
      const scale = lerp(puff.startScale, puff.endScale, Math.sqrt(t));
      puff.sprite.scale.setScalar(scale);
      puff.mat.opacity = puff.baseOpacity * (1 - t) * (1 - t);
    }
  }

  private removeOperatorAtIndex(idx: number): void {
    const op = this.enemies[idx];
    this.releaseCover(op);
    this.scene.remove(op.rig.root);

    op.rig.nvgLensMat.dispose();
    op.rig.iffStrobeMat.dispose();
    op.rig.chemlightMat.dispose();
    op.rig.muzzleFlashMat.dispose();
    op.rig.laserMat.dispose();
    for (const m of op.rig.fadeMaterials) m.dispose();

    this.enemyMap.delete(op.id);
    this.enemies.splice(idx, 1);
  }

  private clearAllEnemies(): void {
    while (this.enemies.length > 0) {
      this.removeOperatorAtIndex(this.enemies.length - 1);
    }
    this.occupiedCover.clear();
  }

  // ---------------------------------------------------------------------------
  // TIER-1 SPEC-OPS OPERATOR RIG (~1.82m TALL, GROUNDED FLAT ON Y = 0.000)
  // ---------------------------------------------------------------------------

  private buildOperatorRig(enemyId: string, nvgColor: number): OperatorRig {
    const a = this.assets;
    const hitboxes: THREE.Mesh[] = [];
    const visualMeshes: THREE.Mesh[] = [];

    const getGeo = <T extends THREE.BufferGeometry>(
      key: string,
      factory: () => T
    ): T => {
      const existing = a.geoCache.get(key);
      if (existing) return existing as T;
      const created = factory();
      a.geoCache.set(key, created);
      a.geometries.push(created);
      return created;
    };

    const boxGeo = (w: number, h: number, d: number): THREE.BoxGeometry =>
      getGeo(`box:${w}:${h}:${d}`, () => new THREE.BoxGeometry(w, h, d));

    const cylGeo = (
      rt: number,
      rb: number,
      h: number,
      seg = 12
    ): THREE.CylinderGeometry =>
      getGeo(`cyl:${rt}:${rb}:${h}:${seg}`, () => new THREE.CylinderGeometry(rt, rb, h, seg));

    const capGeo = (
      r: number,
      len: number,
      capSeg = 5,
      radSeg = 12
    ): THREE.CapsuleGeometry =>
      getGeo(
        `cap:${r}:${len}:${capSeg}:${radSeg}`,
        () => new THREE.CapsuleGeometry(r, len, capSeg, radSeg)
      );

    const sphereGeo = (
      r: number,
      ws = 14,
      hs = 10,
      phiStart = 0,
      phiLen = Math.PI * 2,
      thetaStart = 0,
      thetaLen = Math.PI
    ): THREE.SphereGeometry =>
      getGeo(
        `sph:${r}:${ws}:${hs}:${phiStart}:${phiLen}:${thetaStart}:${thetaLen}`,
        () => new THREE.SphereGeometry(r, ws, hs, phiStart, phiLen, thetaStart, thetaLen)
      );

    const tagVisual = (
      mesh: THREE.Mesh,
      hitZone: 'head' | 'torso' | 'limb'
    ): THREE.Mesh => {
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.userData = { enemyId, hitZone, surface: 'flesh' };
      visualMeshes.push(mesh);
      return mesh;
    };

    const addHitbox = (
      parent: THREE.Object3D,
      geo: THREE.BufferGeometry,
      hitZone: 'head' | 'torso' | 'limb',
      x: number,
      y: number,
      z: number
    ): THREE.Mesh => {
      const m = new THREE.Mesh(geo, a.hitboxMat);
      m.position.set(x, y, z);
      m.castShadow = false;
      m.receiveShadow = false;
      m.userData = { enemyId, hitZone, surface: 'flesh' };
      parent.add(m);
      hitboxes.push(m);
      return m;
    };

    // Per-operator emissive materials (extinguish cleanly on death)
    const nvgLensMat = new THREE.MeshStandardMaterial({
      color: nvgColor,
      emissive: nvgColor,
      emissiveIntensity: 2.0,
      roughness: 0.14,
      metalness: 0.3,
    });

    const iffStrobeMat = new THREE.MeshStandardMaterial({
      color: 0xcc2233,
      emissive: 0xff2838,
      emissiveIntensity: 1.4,
      roughness: 0.25,
      metalness: 0.2,
    });

    // Subtle matte tactical green chemical glowstick clipped to rear vest strap
    const chemlightMat = new THREE.MeshStandardMaterial({
      color: 0x2b6840,
      emissive: 0x36d668,
      emissiveIntensity: 0.7,
      roughness: 0.48,
      metalness: 0.05,
    });

    const muzzleFlashMat = new THREE.MeshBasicMaterial({
      map: a.muzzleFlashTex,
      color: 0xffc670,
      transparent: true,
      opacity: 0.94,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    // Crisp 2mm red PEQ-15 tactical laser with linear alpha fade to 0 at far tip
    const laserMat = new THREE.MeshBasicMaterial({
      map: a.laserAlphaTex,
      color: 0xff2a2a,
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    const root = new THREE.Group();
    root.name = `operator_${enemyId}`;

    // =========================================================================
    // PELVIS & COYOTE TAN TACTICAL BATTLE BELT (pelvis center at y = 0.922m)
    // =========================================================================
    const pelvis = new THREE.Group();
    pelvis.position.set(0, 0.922, 0);
    root.add(pelvis);

    const pelvisCore = tagVisual(
      new THREE.Mesh(cylGeo(0.155, 0.148, 0.15, 14), a.camoMat),
      'torso'
    );
    pelvisCore.scale.set(1.12, 1.0, 0.74);
    pelvis.add(pelvisCore);

    // Ballistic groin / pelvic protection flap
    const groinGuard = tagVisual(
      new THREE.Mesh(
        getGeo('sapi_groin', () => createBeveledSapiGeo(0.14, 0.12, 0.022)),
        a.vestMat
      ),
      'torso'
    );
    groinGuard.position.set(0, -0.055, 0.108);
    groinGuard.rotation.x = 0.12;
    pelvis.add(groinGuard);

    // Sculpted Tactical Battle Belt (Coyote Tan) + Metallic Cobra Buckle
    const battleBelt = tagVisual(
      new THREE.Mesh(cylGeo(0.168, 0.166, 0.058, 14), a.vestMat),
      'torso'
    );
    battleBelt.scale.set(1.14, 1.0, 0.78);
    battleBelt.position.set(0, 0.056, 0);
    pelvis.add(battleBelt);

    const cobraBuckle = tagVisual(
      new THREE.Mesh(boxGeo(0.068, 0.048, 0.024), a.rifleMetalMat),
      'torso'
    );
    cobraBuckle.position.set(0, 0.056, 0.132);
    pelvis.add(cobraBuckle);

    // Belt pouches: twin pistol mag pouches, dump pouch, rear IFAK medkit
    for (let i = 0; i < 2; i++) {
      const pMag = tagVisual(
        new THREE.Mesh(boxGeo(0.036, 0.095, 0.038), a.pouchTanMat),
        'torso'
      );
      pMag.position.set(0.19, 0.056, 0.035 - i * 0.048);
      pelvis.add(pMag);
    }

    const dumpPouch = tagVisual(
      new THREE.Mesh(boxGeo(0.115, 0.142, 0.064), a.vestMat),
      'torso'
    );
    dumpPouch.position.set(0.118, -0.004, -0.134);
    pelvis.add(dumpPouch);

    const dumpRim = tagVisual(
      new THREE.Mesh(boxGeo(0.122, 0.022, 0.07), a.darkGearMat),
      'torso'
    );
    dumpRim.position.set(0.118, 0.068, -0.134);
    pelvis.add(dumpRim);

    const ifakPouch = tagVisual(
      new THREE.Mesh(boxGeo(0.128, 0.096, 0.064), a.pouchTanMat),
      'torso'
    );
    ifakPouch.position.set(-0.088, 0.03, -0.138);
    pelvis.add(ifakPouch);

    const ifakStrap = tagVisual(
      new THREE.Mesh(boxGeo(0.026, 0.102, 0.07), a.darkGearMat),
      'torso'
    );
    ifakStrap.position.set(-0.088, 0.03, -0.138);
    pelvis.add(ifakStrap);

    // Subtle matte crimson medic pull-tab on IFAK
    const ifakPullTab = tagVisual(
      new THREE.Mesh(boxGeo(0.032, 0.016, 0.01), iffStrobeMat),
      'torso'
    );
    ifakPullTab.position.set(-0.088, 0.065, -0.174);
    pelvis.add(ifakPullTab);

    // =========================================================================
    // ATHLETIC V-TAPERED TORSO, BEVELED COYOTE SAPI PLATE CARRIER & ASSAULT PACK
    // =========================================================================
    const torso = new THREE.Group();
    torso.position.set(0, 0.08, 0);
    pelvis.add(torso);

    // Athletic V-tapered combat shirt torso (broader chest -> narrower waist)
    const torsoCore = tagVisual(
      new THREE.Mesh(cylGeo(0.185, 0.145, 0.44, 14), a.camoMat),
      'torso'
    );
    torsoCore.scale.set(1.16, 1.0, 0.66);
    torsoCore.position.set(0, 0.23, 0);
    torso.add(torsoCore);

    // Upper trapezius, broad shoulder yoke & angled combat-shirt deltoid shoulder gussets (zero torso-arm seam!)
    const shoulderYoke = tagVisual(
      new THREE.Mesh(capGeo(0.088, 0.29, 5, 10), a.camoMat),
      'torso'
    );
    shoulderYoke.rotation.z = Math.PI * 0.5;
    shoulderYoke.scale.set(0.88, 1.0, 1.15);
    shoulderYoke.position.set(0, 0.415, 0);
    torso.add(shoulderYoke);

    for (const side of [-1, 1]) {
      const shoulderGusset = tagVisual(
        new THREE.Mesh(sphereGeo(0.082, 14, 10), a.camoMat),
        'torso'
      );
      shoulderGusset.scale.set(0.92, 1.06, 1.12);
      shoulderGusset.position.set(side * 0.192, 0.412, 0.006);
      torso.add(shoulderGusset);
    }

    // Beveled Hexagonal Front & Rear SAPI Ballistic Armor Plates (Coyote Tan Cordura)
    const sapiGeo = getGeo('sapi_main', () => createBeveledSapiGeo(0.285, 0.34, 0.036));
    const frontPlate = tagVisual(new THREE.Mesh(sapiGeo, a.vestMat), 'torso');
    frontPlate.position.set(0, 0.255, 0.122);
    frontPlate.rotation.x = -0.05;
    torso.add(frontPlate);

    const rearPlate = tagVisual(new THREE.Mesh(sapiGeo, a.vestMat), 'torso');
    rearPlate.position.set(0, 0.255, -0.122);
    rearPlate.rotation.x = 0.05;
    torso.add(rearPlate);

    // Ribbed Cummerbund Side Straps & Padded Shoulder Straps
    for (const side of [-1, 1]) {
      const cummerbund = tagVisual(
        new THREE.Mesh(boxGeo(0.048, 0.175, 0.235), a.vestMat),
        'torso'
      );
      cummerbund.position.set(side * 0.182, 0.17, 0);
      torso.add(cummerbund);

      const strap = tagVisual(
        new THREE.Mesh(boxGeo(0.072, 0.056, 0.235), a.pouchTanMat),
        'torso'
      );
      strap.position.set(side * 0.118, 0.46, 0);
      torso.add(strap);
    }

    // 3 Sculpted Front 5.56 Rifle Mag Pouches (Coyote Tan) + Peeking Dark PMAG Tops
    for (let i = -1; i <= 1; i++) {
      const pouch = tagVisual(
        new THREE.Mesh(boxGeo(0.072, 0.125, 0.048), a.pouchTanMat),
        'torso'
      );
      pouch.position.set(i * 0.084, 0.165, 0.162);
      torso.add(pouch);

      const pmagTop = tagVisual(
        new THREE.Mesh(boxGeo(0.054, 0.044, 0.026), a.riflePolymerMat),
        'torso'
      );
      pmagTop.position.set(i * 0.084, 0.24, 0.162);
      torso.add(pmagTop);
    }

    // Upper chest admin pouch + Crimson IFF Strobe / Patch
    const adminPouch = tagVisual(
      new THREE.Mesh(boxGeo(0.168, 0.072, 0.032), a.pouchTanMat),
      'torso'
    );
    adminPouch.position.set(0, 0.345, 0.148);
    torso.add(adminPouch);

    const iffChestBeacon = tagVisual(
      new THREE.Mesh(boxGeo(0.048, 0.024, 0.012), iffStrobeMat),
      'torso'
    );
    iffChestBeacon.position.set(0.04, 0.352, 0.167);
    torso.add(iffChestBeacon);

    // PRC-152 Tactical Radio + Whip Antenna on left rear
    const radioBox = tagVisual(
      new THREE.Mesh(boxGeo(0.052, 0.13, 0.042), a.darkGearMat),
      'torso'
    );
    radioBox.position.set(0.186, 0.25, -0.048);
    torso.add(radioBox);

    const antenna = tagVisual(
      new THREE.Mesh(cylGeo(0.0035, 0.0055, 0.34, 6), a.darkGearMat),
      'torso'
    );
    antenna.position.set(0.194, 0.47, -0.062);
    antenna.rotation.x = -0.14;
    antenna.rotation.z = -0.08;
    torso.add(antenna);

    // Coyote Tan 2-Tier Back Assault / Hydration Pack
    const packMain = tagVisual(
      new THREE.Mesh(boxGeo(0.24, 0.33, 0.092), a.vestMat),
      'torso'
    );
    packMain.position.set(0, 0.26, -0.184);
    torso.add(packMain);

    const packSub = tagVisual(
      new THREE.Mesh(boxGeo(0.19, 0.16, 0.052), a.pouchTanMat),
      'torso'
    );
    packSub.position.set(0, 0.18, -0.244);
    torso.add(packSub);

    // Tucked matte tactical green chemical glowstick clipped to rear vest MOLLE strap
    const chemlight = tagVisual(
      new THREE.Mesh(cylGeo(0.0075, 0.0075, 0.115, 8), chemlightMat),
      'torso'
    );
    chemlight.position.set(-0.112, 0.34, -0.168);
    chemlight.rotation.z = 0.22;
    torso.add(chemlight);

    const chemLoop = tagVisual(
      new THREE.Mesh(boxGeo(0.022, 0.016, 0.018), a.darkGearMat),
      'torso'
    );
    chemLoop.position.set(-0.112, 0.34, -0.162);
    torso.add(chemLoop);

    // Dynamic matte black 2-point tactical rifle sling strap (spans left shoulder buckle -> MK18 QD swivel!)
    const slingMesh = tagVisual(
      new THREE.Mesh(boxGeo(0.024, 0.005, 1.0), a.slingMat),
      'torso'
    );
    torso.add(slingMesh);

    const slingBuckle = tagVisual(
      new THREE.Mesh(boxGeo(0.032, 0.022, 0.014), a.darkGearMat),
      'torso'
    );
    slingBuckle.position.set(0.118, 0.432, 0.154);
    torso.add(slingBuckle);

    // Crisp torso hitbox covering chest + pelvis cleanly
    addHitbox(torso, boxGeo(0.44, 0.58, 0.33), 'torso', 0, 0.22, 0.01);

    // =========================================================================
    // HEAD, COMPACT DARK BALACLAVA COLLAR, FAST HELMET & MACHINED GPNVG-18 RIG
    // =========================================================================
    const head = new THREE.Group();
    head.position.set(0, 0.486, 0.01);
    torso.add(head);

    // Tight, matte dark-charcoal tactical balaclava/collar seated aggressively into armored shoulders
    const shemaghBase = tagVisual(
      new THREE.Mesh(cylGeo(0.062, 0.076, 0.052, 12), a.shemaghMat),
      'head'
    );
    shemaghBase.position.set(0, 0.014, 0.004);
    head.add(shemaghBase);

    const shemaghWrap = tagVisual(
      new THREE.Mesh(cylGeo(0.064, 0.07, 0.034, 12), a.shemaghMat),
      'head'
    );
    shemaghWrap.position.set(0, 0.048, 0.005);
    head.add(shemaghWrap);

    // Athletic cranium / balaclava head (wider, lower-profile proportion)
    const skull = tagVisual(
      new THREE.Mesh(sphereGeo(0.104, 14, 12), a.balaclavaMat),
      'head'
    );
    skull.scale.set(0.98, 1.06, 1.04);
    skull.position.set(0, 0.15, 0.004);
    head.add(skull);

    // Molded ballistic lower half-mask + respirator intake
    const halfMask = tagVisual(
      new THREE.Mesh(boxGeo(0.132, 0.082, 0.074), a.darkGearMat),
      'head'
    );
    halfMask.position.set(0, 0.112, 0.072);
    halfMask.rotation.x = 0.14;
    head.add(halfMask);

    const respiratorVent = tagVisual(
      new THREE.Mesh(cylGeo(0.022, 0.025, 0.026, 8), a.rifleMetalMat),
      'head'
    );
    respiratorVent.rotation.x = Math.PI * 0.5;
    respiratorVent.position.set(0, 0.106, 0.112);
    head.add(respiratorVent);

    // Sleeker Low-Profile Ops-Core FAST High-Cut Helmet Shell (Ranger Olive-Grey cover!)
    const helmetDome = tagVisual(
      new THREE.Mesh(
        sphereGeo(0.124, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.56),
        a.helmetCoverMat
      ),
      'head'
    );
    helmetDome.scale.set(1.02, 0.94, 1.13);
    helmetDome.position.set(0, 0.168, -0.004);
    helmetDome.rotation.x = -0.06;
    head.add(helmetDome);

    // Helmet rear ballistic nape shell
    const helmetBack = tagVisual(
      new THREE.Mesh(boxGeo(0.19, 0.082, 0.066), a.helmetCoverMat),
      'head'
    );
    helmetBack.position.set(0, 0.136, -0.098);
    helmetBack.rotation.x = 0.2;
    head.add(helmetBack);

    // Side ARC accessory rails + Peltor ComTac Tactical Headset Ear-Cups + Boom Mic
    for (const side of [-1, 1]) {
      const arcRail = tagVisual(
        new THREE.Mesh(boxGeo(0.02, 0.036, 0.145), a.darkGearMat),
        'head'
      );
      arcRail.position.set(side * 0.122, 0.172, 0.008);
      head.add(arcRail);

      // Sculpted Peltor ComTac earcup
      const earCup = tagVisual(
        new THREE.Mesh(capGeo(0.028, 0.044, 4, 8), a.pouchTanMat),
        'head'
      );
      earCup.scale.set(0.72, 1.0, 1.18);
      earCup.position.set(side * 0.118, 0.122, -0.006);
      head.add(earCup);

      // Helmet-to-ComTac steel rail mount strut
      const comStrut = tagVisual(
        new THREE.Mesh(boxGeo(0.012, 0.052, 0.014), a.nvgTitaniumMat),
        'head'
      );
      comStrut.position.set(side * 0.126, 0.15, -0.006);
      head.add(comStrut);
    }

    // Boom microphone extending from left ComTac cup to mask
    const boomMic = tagVisual(
      new THREE.Mesh(cylGeo(0.004, 0.004, 0.09, 6), a.darkGearMat),
      'head'
    );
    boomMic.rotation.z = Math.PI * 0.5;
    boomMic.rotation.y = -0.58;
    boomMic.position.set(0.082, 0.105, 0.058);
    head.add(boomMic);

    // Rear Ops-Core counterweight battery pack + Velcro retention strap + braided NVG power cable
    const batteryPack = tagVisual(
      new THREE.Mesh(boxGeo(0.098, 0.056, 0.044), a.pouchTanMat),
      'head'
    );
    batteryPack.position.set(0, 0.158, -0.132);
    head.add(batteryPack);

    const batteryStrap = tagVisual(
      new THREE.Mesh(boxGeo(0.104, 0.018, 0.048), a.darkGearMat),
      'head'
    );
    batteryStrap.position.set(0, 0.158, -0.132);
    head.add(batteryStrap);

    const nvgCableGeo = getGeo('nvg_power_cable', () => {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.045, 0.16, -0.128),
        new THREE.Vector3(-0.112, 0.166, -0.095),
        new THREE.Vector3(-0.128, 0.174, -0.015),
        new THREE.Vector3(-0.118, 0.184, 0.078),
        new THREE.Vector3(-0.048, 0.182, 0.138),
      ]);
      return new THREE.TubeGeometry(curve, 16, 0.0038, 6, false);
    });
    const nvgPowerCable = tagVisual(
      new THREE.Mesh(nvgCableGeo, a.darkGearMat),
      'head'
    );
    head.add(nvgPowerCable);

    // Helmet impact spark burst (brief bright flash on crisp headshots!)
    const headSparkGroup = new THREE.Group();
    headSparkGroup.position.set(0, 0.215, 0.035);
    headSparkGroup.visible = false;
    head.add(headSparkGroup);

    const sparkGeo = getGeo('head_spark_plane', () => new THREE.PlaneGeometry(0.14, 0.14));
    const hs1 = new THREE.Mesh(sparkGeo, muzzleFlashMat);
    const hs2 = new THREE.Mesh(sparkGeo, muzzleFlashMat);
    hs2.rotation.y = Math.PI * 0.5;
    headSparkGroup.add(hs1, hs2);

    const topStrobe = tagVisual(
      new THREE.Mesh(boxGeo(0.038, 0.018, 0.054), a.darkGearMat),
      'head'
    );
    topStrobe.position.set(0, 0.282, -0.024);
    head.add(topStrobe);

    const rearHelmetIFF = tagVisual(
      new THREE.Mesh(boxGeo(0.022, 0.012, 0.014), iffStrobeMat),
      'head'
    );
    rearHelmetIFF.position.set(0, 0.284, -0.052);
    head.add(rearHelmetIFF);

    // Machined Titanium-Grey Wilcox Shroud, L4G24 Drop Arm & Quad GPNVG-18 Panoramic Bridge
    const nvgShroud = tagVisual(
      new THREE.Mesh(boxGeo(0.058, 0.054, 0.024), a.nvgTitaniumMat),
      'head'
    );
    nvgShroud.position.set(0, 0.214, 0.126);
    nvgShroud.rotation.x = -0.22;
    head.add(nvgShroud);

    const nvgDropArm = tagVisual(
      new THREE.Mesh(boxGeo(0.036, 0.055, 0.032), a.nvgTitaniumMat),
      'head'
    );
    nvgDropArm.position.set(0, 0.194, 0.144);
    nvgDropArm.rotation.x = 0.25;
    head.add(nvgDropArm);

    const nvgBridge = tagVisual(
      new THREE.Mesh(boxGeo(0.168, 0.028, 0.038), a.nvgTitaniumMat),
      'head'
    );
    nvgBridge.position.set(0, 0.172, 0.145);
    head.add(nvgBridge);

    // 4 Detailed Machined Titanium GPNVG-18 Objective Tubes + Matte Black Lens Hoods + Recessed Crisp Lenses
    const tubeOffsets = [
      { x: -0.068, yaw: -0.2, y: 0.166 },
      { x: -0.024, yaw: -0.04, y: 0.168 },
      { x: 0.024, yaw: 0.04, y: 0.168 },
      { x: 0.068, yaw: 0.2, y: 0.166 },
    ];
    const tubeBodyGeo = cylGeo(0.0175, 0.0165, 0.062, 12);
    const tubeHoodGeo = cylGeo(0.0195, 0.0182, 0.02, 12);
    const recessedLensGeo = cylGeo(0.0095, 0.0095, 0.006, 10);

    for (const cfg of tubeOffsets) {
      const tubeGroup = new THREE.Group();
      tubeGroup.position.set(cfg.x, cfg.y, 0.136);
      tubeGroup.rotation.y = cfg.yaw;
      head.add(tubeGroup);

      // Machined titanium cylindrical body
      const housing = tagVisual(new THREE.Mesh(tubeBodyGeo, a.nvgTitaniumMat), 'head');
      housing.rotation.x = Math.PI * 0.5;
      tubeGroup.add(housing);

      // Stepped matte black front lens hood
      const hood = tagVisual(new THREE.Mesh(tubeHoodGeo, a.nvgHoodMat), 'head');
      hood.rotation.x = Math.PI * 0.5;
      hood.position.set(0, 0, 0.034);
      tubeGroup.add(hood);

      // Small crisp recessed glowing objective lens (inset inside matte hood -> realistic NVG optic, not giant orb!)
      const glowingLens = tagVisual(new THREE.Mesh(recessedLensGeo, nvgLensMat), 'head');
      glowingLens.rotation.x = Math.PI * 0.5;
      glowingLens.position.set(0, 0, 0.042);
      tubeGroup.add(glowingLens);
    }

    // Crisp, rewarding headshot hitbox aligned over cranium + FAST helmet
    addHitbox(head, sphereGeo(0.168, 10, 8), 'head', 0, 0.168, 0.014);

    // =========================================================================
    // CHEST-MOUNTED GIMBAL-FREE RIFLE ASSEMBLY (MK18 BLOCK II WITH FDE RAIL)
    // Mounted directly on `torso` -> barrel & laser ALWAYS point dead-level along +Z!
    // =========================================================================
    const chestAimPivot = new THREE.Group();
    chestAimPivot.position.set(-0.102, 0.378, 0.105);
    torso.add(chestAimPivot);

    // SOPMOD Collapsible Buttstock (FDE Tan) + Buffer Tube (tucked into right shoulder pocket!)
    const buttStock = tagVisual(
      new THREE.Mesh(boxGeo(0.048, 0.118, 0.135), a.rifleFdeMat),
      'limb'
    );
    buttStock.position.set(0, -0.012, -0.02);
    chestAimPivot.add(buttStock);

    const bufferTube = tagVisual(
      new THREE.Mesh(cylGeo(0.018, 0.018, 0.165, 8), a.rifleMetalMat),
      'limb'
    );
    bufferTube.rotation.x = Math.PI * 0.5;
    bufferTube.position.set(0, 0.018, 0.06);
    chestAimPivot.add(bufferTube);

    // Metallic Slate-Steel Upper & Lower Receiver (#525d6b -> pops crisply across plate carrier!)
    const receiver = tagVisual(
      new THREE.Mesh(boxGeo(0.046, 0.076, 0.215), a.rifleMetalMat),
      'limb'
    );
    receiver.position.set(0, 0.012, 0.215);
    chestAimPivot.add(receiver);

    // Pistol Grip (Polymer) + Right-Hand IK Grip Anchor
    const pistolGrip = tagVisual(
      new THREE.Mesh(boxGeo(0.034, 0.098, 0.044), a.riflePolymerMat),
      'limb'
    );
    pistolGrip.position.set(0, -0.056, 0.155);
    pistolGrip.rotation.x = 0.26;
    chestAimPivot.add(pistolGrip);

    const gripAnchor = new THREE.Object3D();
    gripAnchor.position.set(0, -0.066, 0.152);
    chestAimPivot.add(gripAnchor);

    // Front QD sling swivel anchor on MK18 receiver/rail junction
    const slingSwivelAnchor = new THREE.Object3D();
    slingSwivelAnchor.position.set(0.026, -0.008, 0.235);
    chestAimPivot.add(slingSwivelAnchor);

    // Curved 30-Round PMAG
    const mag = tagVisual(
      new THREE.Mesh(boxGeo(0.032, 0.168, 0.064), a.riflePolymerMat),
      'limb'
    );
    mag.position.set(0, -0.092, 0.268);
    mag.rotation.x = -0.16;
    chestAimPivot.add(mag);

    // MK18 Block II FDE Tan Quad-Rail / M-LOK Handguard (#6e604b)
    const handguard = tagVisual(
      new THREE.Mesh(boxGeo(0.052, 0.06, 0.26), a.rifleFdeMat),
      'limb'
    );
    handguard.position.set(0, 0.018, 0.445);
    chestAimPivot.add(handguard);

    // Vertical Stubby Foregrip + Left-Hand IK Foregrip Anchor (comfortably inside left arm reach!)
    const foregrip = tagVisual(
      new THREE.Mesh(cylGeo(0.015, 0.016, 0.086, 8), a.riflePolymerMat),
      'limb'
    );
    foregrip.position.set(0, -0.048, 0.395);
    chestAimPivot.add(foregrip);

    const foregripAnchor = new THREE.Object3D();
    foregripAnchor.position.set(0.008, -0.052, 0.392);
    chestAimPivot.add(foregripAnchor);

    // Free-Float Steel Barrel + Matte Tactical Suppressor
    const barrel = tagVisual(
      new THREE.Mesh(cylGeo(0.0115, 0.0125, 0.14, 8), a.rifleMetalMat),
      'limb'
    );
    barrel.rotation.x = Math.PI * 0.5;
    barrel.position.set(0, 0.018, 0.61);
    chestAimPivot.add(barrel);

    const suppressor = tagVisual(
      new THREE.Mesh(cylGeo(0.02, 0.02, 0.145, 10), a.riflePolymerMat),
      'limb'
    );
    suppressor.rotation.x = Math.PI * 0.5;
    suppressor.position.set(0, 0.018, 0.715);
    chestAimPivot.add(suppressor);

    // Holographic EOTech Optic on upper rail
    const opticBody = tagVisual(
      new THREE.Mesh(boxGeo(0.044, 0.048, 0.082), a.riflePolymerMat),
      'limb'
    );
    opticBody.position.set(0, 0.072, 0.22);
    chestAimPivot.add(opticBody);

    const opticLens = tagVisual(
      new THREE.Mesh(boxGeo(0.032, 0.028, 0.008), a.opticGlassMat),
      'limb'
    );
    opticLens.position.set(0, 0.074, 0.26);
    chestAimPivot.add(opticLens);

    // Side/Top-mounted FDE PEQ-15 Tactical Laser Module
    const peqBox = tagVisual(
      new THREE.Mesh(boxGeo(0.036, 0.026, 0.074), a.rifleFdeMat),
      'limb'
    );
    peqBox.position.set(0.024, 0.044, 0.505);
    chestAimPivot.add(peqBox);

    // Crisp 2mm (0.0010m radius) open-ended PEQ-15 red laser beam fading smoothly to 0 at far tip
    const laserGeo = getGeo('laser_z_beam_2mm', () => {
      const g = new THREE.CylinderGeometry(0.001, 0.001, 1.0, 6, 1, true);
      g.rotateX(Math.PI * 0.5);
      return g;
    });
    const laserBeam = new THREE.Mesh(laserGeo, laserMat);
    laserBeam.visible = false;
    laserBeam.frustumCulled = false;
    chestAimPivot.add(laserBeam);

    const laserDot = new THREE.Mesh(sphereGeo(0.014, 6, 6), laserMat);
    laserDot.visible = false;
    chestAimPivot.add(laserDot);

    // Muzzle Emitter & Tight Crisp Compensator Starburst Muzzle Flash (0.22m)
    const muzzleNode = new THREE.Object3D();
    muzzleNode.position.set(0, 0.018, 0.798);
    chestAimPivot.add(muzzleNode);

    const muzzleFlashGroup = new THREE.Group();
    muzzleFlashGroup.position.copy(muzzleNode.position);
    muzzleFlashGroup.visible = false;
    chestAimPivot.add(muzzleFlashGroup);

    const flashPlaneGeo = getGeo('muzzle_plane_tight', () => new THREE.PlaneGeometry(0.22, 0.22));
    const mf1 = new THREE.Mesh(flashPlaneGeo, muzzleFlashMat);
    const mf2 = new THREE.Mesh(flashPlaneGeo, muzzleFlashMat);
    mf2.rotation.y = Math.PI * 0.5;
    const mf3 = new THREE.Mesh(flashPlaneGeo, muzzleFlashMat);
    mf3.rotation.x = Math.PI * 0.5;
    muzzleFlashGroup.add(mf1, mf2, mf3);

    // =========================================================================
    // SMOOTH CAPSULE ARMS + DELTOID PAULDRONS + ARMORED GLOVES (IK-DRIVEN)
    // =========================================================================
    const buildArm = (
      side: 1 | -1
    ): { shoulder: THREE.Group; elbow: THREE.Group } => {
      const shoulder = new THREE.Group();
      shoulder.position.set(side * 0.218, 0.428, 0);
      torso.add(shoulder);

      // Upper-sleeve deltoid fabric cap (overlaps torso shoulder gusset cleanly across all IK poses!)
      const sleeveCap = tagVisual(
        new THREE.Mesh(sphereGeo(0.064, 12, 10), a.camoMat),
        'limb'
      );
      sleeveCap.scale.set(1.02, 1.12, 1.04);
      sleeveCap.position.set(0, -0.015, 0);
      shoulder.add(sleeveCap);

      // Rounded sculpted shoulder deltoid armor pad (Coyote Tan)
      const pauldron = tagVisual(
        new THREE.Mesh(capGeo(0.062, 0.055, 5, 10), a.vestMat),
        'limb'
      );
      pauldron.scale.set(0.92, 1.0, 1.06);
      pauldron.position.set(side * 0.012, -0.042, 0);
      shoulder.add(pauldron);

      // Crisp subdued Velcro flag/IFF patch on outer shoulder sleeve (offset >= 0.005m, zero z-fighting!)
      const flagPatch = tagVisual(
        new THREE.Mesh(boxGeo(0.008, 0.032, 0.054), a.patchMat),
        'limb'
      );
      flagPatch.position.set(side * 0.07, -0.034, 0);
      shoulder.add(flagPatch);

      // Left shoulder crimson IFF strobe bar cleanly below flag patch
      if (side === 1) {
        const shoulderIFF = tagVisual(
          new THREE.Mesh(boxGeo(0.008, 0.014, 0.042), iffStrobeMat),
          'limb'
        );
        shoulderIFF.position.set(0.071, -0.062, 0);
        shoulder.add(shoulderIFF);
      }

      // Smooth fuller combat-shirt upper arm (shoulder 0 -> elbow -0.295)
      const upperArm = tagVisual(
        new THREE.Mesh(capGeo(0.054, 0.205, 5, 12), a.camoMat),
        'limb'
      );
      upperArm.position.set(0, -UPPER_ARM_LEN * 0.5, 0);
      shoulder.add(upperArm);

      addHitbox(shoulder, boxGeo(0.125, 0.3, 0.125), 'limb', 0, -0.148, 0);

      // Elbow joint at y = -UPPER_ARM_LEN
      const elbow = new THREE.Group();
      elbow.position.set(0, -UPPER_ARM_LEN, 0);
      shoulder.add(elbow);

      // Matte combat-shirt elbow fabric crease gusset (eliminates upper-to-lower arm joint pinch!)
      const elbowGusset = tagVisual(
        new THREE.Mesh(sphereGeo(0.049, 10, 8), a.camoMat),
        'limb'
      );
      elbowGusset.scale.set(1.0, 1.18, 1.04);
      elbowGusset.position.set(0, 0, 0.006);
      elbow.add(elbowGusset);

      // Contoured polymer elbow pad (faces outward along -Z in IK frame!)
      const elbowPad = tagVisual(
        new THREE.Mesh(capGeo(0.034, 0.028, 4, 8), a.pouchTanMat),
        'limb'
      );
      elbowPad.scale.set(1.0, 1.0, 0.65);
      elbowPad.position.set(0, 0.0, -0.04);
      elbow.add(elbowPad);

      // Smooth capsule forearm (0 -> wrist -0.24)
      const forearm = tagVisual(
        new THREE.Mesh(capGeo(0.042, 0.165, 5, 10), a.camoMat),
        'limb'
      );
      forearm.position.set(0, -0.125, 0);
      elbow.add(forearm);

      if (side === 1) {
        const watch = tagVisual(
          new THREE.Mesh(boxGeo(0.05, 0.03, 0.05), a.darkGearMat),
          'limb'
        );
        watch.position.set(0, -0.215, 0.008);
        elbow.add(watch);
      }

      // Armored tactical glove centered cleanly around IK target at y = -FOREARM_LEN (-0.285)
      const glove = tagVisual(
        new THREE.Mesh(capGeo(0.034, 0.042, 4, 8), a.darkGearMat),
        'limb'
      );
      glove.scale.set(0.95, 1.0, 1.15);
      glove.position.set(0, -FOREARM_LEN + 0.01, 0.005);
      elbow.add(glove);

      addHitbox(elbow, boxGeo(0.11, 0.3, 0.11), 'limb', 0, -0.145, 0);

      return { shoulder, elbow };
    };

    const leftArm = buildArm(1);
    const rightArm = buildArm(-1);

    // =========================================================================
    // SMOOTH CAPSULE LEGS, COYOTE KNEE PADS & SCULPTED COMBAT BOOTS (Y = 0.000)
    // =========================================================================
    const buildLeg = (
      side: 1 | -1
    ): { hip: THREE.Group; knee: THREE.Group; ankle: THREE.Group } => {
      const hip = new THREE.Group();
      hip.position.set(side * 0.112, 0.0, 0);
      pelvis.add(hip);

      // Seamless hip-to-pelvis combat trouser upper gusset
      const hipGusset = tagVisual(
        new THREE.Mesh(sphereGeo(0.086, 12, 10), a.camoMat),
        'limb'
      );
      hipGusset.position.set(0, -0.02, 0);
      hip.add(hipGusset);

      // Fuller tapered combat trouser thigh (eliminates hemispherical capsule pinch at knee!)
      const thigh = tagVisual(
        new THREE.Mesh(cylGeo(0.082, 0.072, 0.4, 14), a.camoMat),
        'limb'
      );
      thigh.position.set(0, -0.215, 0);
      hip.add(thigh);

      // Cargo thigh pocket
      const cargoPocket = tagVisual(
        new THREE.Mesh(boxGeo(0.036, 0.145, 0.105), a.camoMat),
        'limb'
      );
      cargoPocket.position.set(side * 0.074, -0.21, 0.008);
      hip.add(cargoPocket);

      // Drop-leg Kydex sidearm holster + Coyote leg strap on right thigh
      if (side === -1) {
        const holsterPlate = tagVisual(
          new THREE.Mesh(boxGeo(0.048, 0.165, 0.095), a.darkGearMat),
          'limb'
        );
        holsterPlate.position.set(-0.086, -0.17, 0.015);
        hip.add(holsterPlate);

        const holsterStrap = tagVisual(
          new THREE.Mesh(cylGeo(0.084, 0.08, 0.034, 14), a.vestMat),
          'limb'
        );
        holsterStrap.position.set(0, -0.17, 0);
        hip.add(holsterStrap);
      }

      addHitbox(hip, boxGeo(0.18, 0.45, 0.18), 'limb', 0, -0.22, 0);

      // Knee joint at y = -0.44m
      const knee = new THREE.Group();
      knee.position.set(0, -0.44, 0);
      hip.add(knee);

      // Seamless combat-pant knee-blousing sleeve (overlaps thigh bottom + shin top cleanly in standing & kneeling!)
      const kneeBridge = tagVisual(
        new THREE.Mesh(sphereGeo(0.075, 14, 10), a.camoMat),
        'limb'
      );
      kneeBridge.scale.set(1.02, 1.24, 1.05);
      kneeBridge.position.set(0, 0.005, -0.004);
      knee.add(kneeBridge);

      const kneeBlouseCuff = tagVisual(
        new THREE.Mesh(cylGeo(0.076, 0.066, 0.135, 14), a.camoMat),
        'limb'
      );
      kneeBlouseCuff.position.set(0, -0.028, 0);
      knee.add(kneeBlouseCuff);

      const rearKneeFold = tagVisual(
        new THREE.Mesh(capGeo(0.044, 0.052, 4, 10), a.camoMat),
        'limb'
      );
      rearKneeFold.position.set(0, 0.012, -0.032);
      knee.add(rearKneeFold);

      // Sculpted Coyote Tan Crye G3 integrated tactical knee pad
      const kneePad = tagVisual(
        new THREE.Mesh(capGeo(0.044, 0.038, 4, 10), a.pouchTanMat),
        'limb'
      );
      kneePad.scale.set(1.05, 1.0, 0.56);
      kneePad.position.set(0, 0.0, 0.062);
      knee.add(kneePad);

      // Fuller tapered combat trouser shin (0 -> -0.38)
      const shin = tagVisual(
        new THREE.Mesh(cylGeo(0.066, 0.056, 0.34, 14), a.camoMat),
        'limb'
      );
      shin.position.set(0, -0.21, 0);
      knee.add(shin);

      // Ankle joint at y = -0.40m
      const ankle = new THREE.Group();
      ankle.position.set(0, -0.40, 0);
      knee.add(ankle);

      // Bloused combat-pant roll overlapping top of tactical boot cleanly
      const pantBootBlouse = tagVisual(
        new THREE.Mesh(cylGeo(0.066, 0.062, 0.075, 12), a.camoMat),
        'limb'
      );
      pantBootBlouse.position.set(0, 0.058, 0);
      ankle.add(pantBootBlouse);

      // Sculpted Tactical Combat Boot (ankle collar + vamp + angled toe cap + tread sole flush at y = -0.100!)
      const bootCollar = tagVisual(
        new THREE.Mesh(cylGeo(0.058, 0.055, 0.11, 12), a.bootMat),
        'limb'
      );
      bootCollar.position.set(0, 0.018, 0);
      ankle.add(bootCollar);

      const bootHeel = tagVisual(
        new THREE.Mesh(boxGeo(0.098, 0.072, 0.145), a.bootMat),
        'limb'
      );
      bootHeel.position.set(0, -0.048, 0.012);
      ankle.add(bootHeel);

      const bootToe = tagVisual(
        new THREE.Mesh(capGeo(0.046, 0.055, 4, 10), a.bootMat),
        'limb'
      );
      bootToe.rotation.x = Math.PI * 0.5;
      bootToe.scale.set(1.08, 1.0, 0.72);
      bootToe.position.set(0, -0.056, 0.11);
      ankle.add(bootToe);

      // Lugged Vibram rubber outsole: bottom at -0.087 - 0.013 = -0.100m!
      const bootSole = tagVisual(
        new THREE.Mesh(boxGeo(0.108, 0.026, 0.258), a.darkGearMat),
        'limb'
      );
      bootSole.position.set(0, -0.087, 0.052);
      ankle.add(bootSole);

      addHitbox(knee, boxGeo(0.16, 0.48, 0.19), 'limb', 0, -0.24, 0.02);

      return { hip, knee, ankle };
    };

    const leftLeg = buildLeg(1);
    const rightLeg = buildLeg(-1);

    return {
      root,
      pelvis,
      torso,
      head,
      chestAimPivot,
      gripAnchor,
      foregripAnchor,
      slingSwivelAnchor,
      slingMesh,
      headSparkGroup,
      leftShoulder: leftArm.shoulder,
      leftElbow: leftArm.elbow,
      rightShoulder: rightArm.shoulder,
      rightElbow: rightArm.elbow,
      leftHip: leftLeg.hip,
      leftKnee: leftLeg.knee,
      leftAnkle: leftLeg.ankle,
      rightHip: rightLeg.hip,
      rightKnee: rightLeg.knee,
      rightAnkle: rightLeg.ankle,
      muzzleNode,
      muzzleFlashGroup,
      laserBeam,
      laserDot,
      nvgLensMat,
      iffStrobeMat,
      chemlightMat,
      muzzleFlashMat,
      laserMat,
      hitboxes,
      visualMeshes,
      fadeMaterials: [],
    };
  }
}
