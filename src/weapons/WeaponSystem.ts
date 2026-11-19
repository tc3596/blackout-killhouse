import * as THREE from 'three';
import type {
  AudioEngine,
  FireMode,
  PlayerSnapshot,
  ShotEvent,
  WeaponHUDState,
  WeaponId,
} from '../types';

const RIG_SCALE = 0.42;

// Exact optic/sight heights in unscaled local weapon coordinates so ADS aligns dead-center on (0, 0)
const M4_RETICLE_Y = 0.104;
const M4_RETICLE_Z = 0.015;
const M19_SIGHT_Y = 0.0635;

interface WeaponConfig {
  id: WeaponId;
  name: string;
  caliber: string;
  defaultFireMode: FireMode;
  canToggleFireMode: boolean;
  rpm: number;
  magSize: number;
  startReserve: number;
  maxReserve: number;
  damage: number;
  range: number;
  adsSpeed: number;
  adsFovScale: number;
  reloadDuration: number;
  reloadMagOutAt: number;
  reloadMagInAt: number;
  reloadBoltAt: number;
  equipDuration: number;
  hipSpread: number;
  adsSpread: number;
  moveSpreadBonus: number;
  spreadPerShot: number;
  maxSpread: number;
  spreadRecovery: number;
  recoilPitch: number;
  recoilYawRange: number;
  viewKickZ: number;
  viewKickPitch: number;
  viewKickRoll: number;
  hipPos: THREE.Vector3;
  hipRot: THREE.Euler;
  adsPos: THREE.Vector3;
  sprintPosOffset: THREE.Vector3;
  sprintRotOffset: THREE.Euler;
}

interface WeaponAmmoState {
  fireMode: FireMode;
  ammoInMag: number;
  ammoReserve: number;
}

interface WeaponModelRig {
  root: THREE.Group;
  magGroup: THREE.Group;
  magRestPos: THREE.Vector3;
  magEjectAxis: THREE.Vector3;
  boltOrSlideGroup: THREE.Group;
  boltRestZ: number;
  boltTravelZ: number;
  locksBackOnEmpty: boolean;
  stockGroup?: THREE.Group;
  leftHandGroup?: THREE.Group;
  leftHandRestPos?: THREE.Vector3;
  leftHandRestRotZ?: number;
  tuckLeftHandInAds?: boolean;
  selectorMesh?: THREE.Object3D;
  laserBeam?: THREE.Object3D;
  muzzleAnchor: THREE.Object3D;
  ejectionAnchor: THREE.Object3D;
  ejectionLocalDir: THREE.Vector3;
}

interface WeaponMaterialSet {
  anodizedAlum: THREE.MeshStandardMaterial;
  anodizedDark: THREE.MeshStandardMaterial;
  opticHoodMat: THREE.MeshStandardMaterial;
  edgeWearAccent: THREE.MeshStandardMaterial;
  polymerBlack: THREE.MeshStandardMaterial;
  polymerFde: THREE.MeshStandardMaterial;
  gunmetalSteel: THREE.MeshStandardMaterial;
  heatBluedSteel: THREE.MeshStandardMaterial;
  boltChrome: THREE.MeshStandardMaterial;
  brassAccent: THREE.MeshStandardMaterial;
  copperTip: THREE.MeshStandardMaterial;
  orangeFollower: THREE.MeshStandardMaterial;
  pmagWindow: THREE.MeshStandardMaterial;
  receiverEngraving: THREE.MeshBasicMaterial;
  crimsonIndicator: THREE.MeshStandardMaterial;
  gloveFabric: THREE.MeshStandardMaterial;
  glovePalm: THREE.MeshStandardMaterial;
  knuckleCarbon: THREE.MeshStandardMaterial;
  neopreneSeal: THREE.MeshStandardMaterial;
  sleeveFabric: THREE.MeshStandardMaterial;
  opticLens: THREE.MeshStandardMaterial;
  holoReticle: THREE.MeshBasicMaterial;
  tritiumGlow: THREE.MeshBasicMaterial;
  laserEmitterGlow: THREE.MeshBasicMaterial;
  laserBeamMat: THREE.MeshBasicMaterial;
  flashlightLens: THREE.MeshStandardMaterial;
  darkCavity: THREE.MeshStandardMaterial;
  textures: THREE.Texture[];
  materials: THREE.Material[];
}

const WEAPON_CONFIGS: Record<WeaponId, WeaponConfig> = {
  m4a1: {
    id: 'm4a1',
    name: 'M4A1 SOPMOD',
    caliber: '5.56×45MM NATO',
    defaultFireMode: 'AUTO',
    canToggleFireMode: true,
    rpm: 750,
    magSize: 30,
    startReserve: 150,
    maxReserve: 180,
    damage: 34,
    range: 140,
    adsSpeed: 21.5, // ~140ms smooth settle
    adsFovScale: 0.72,
    reloadDuration: 2.1,
    reloadMagOutAt: 0.22,
    reloadMagInAt: 0.66,
    reloadBoltAt: 0.84,
    equipDuration: 0.34,
    hipSpread: 0.022,
    adsSpread: 0.0018,
    moveSpreadBonus: 0.015,
    spreadPerShot: 0.0046,
    maxSpread: 0.058,
    spreadRecovery: 0.09,
    recoilPitch: 0.0115,
    recoilYawRange: 0.0062,
    viewKickZ: 0.026,
    viewKickPitch: 0.044,
    viewKickRoll: 0.032,
    // Iconic MW2019 tactical hipfire framing & crisp forward eye-relief ADS (sweet spot z = -0.118)
    hipPos: new THREE.Vector3(0.106, -0.082, -0.175),
    hipRot: new THREE.Euler(0.012, 0.026, -0.016),
    adsPos: new THREE.Vector3(0, -M4_RETICLE_Y * RIG_SCALE, -0.118),
    sprintPosOffset: new THREE.Vector3(-0.072, -0.022, 0.032),
    sprintRotOffset: new THREE.Euler(0.42, 0.64, 0.44),
  },
  m19: {
    id: 'm19',
    name: 'M19 TACTICAL',
    caliber: '9×19MM PARA',
    defaultFireMode: 'SEMI',
    canToggleFireMode: false,
    rpm: 420,
    magSize: 15,
    startReserve: 75,
    maxReserve: 90,
    damage: 28,
    range: 85,
    adsSpeed: 31.5, // ~95ms crisp pistol snap
    adsFovScale: 0.84,
    reloadDuration: 1.5,
    reloadMagOutAt: 0.2,
    reloadMagInAt: 0.64,
    reloadBoltAt: 0.84,
    equipDuration: 0.2,
    hipSpread: 0.017,
    adsSpread: 0.0022,
    moveSpreadBonus: 0.01,
    spreadPerShot: 0.0055,
    maxSpread: 0.046,
    spreadRecovery: 0.115,
    recoilPitch: 0.0145,
    recoilYawRange: 0.0048,
    viewKickZ: 0.028,
    viewKickPitch: 0.09,
    viewKickRoll: 0.022,
    hipPos: new THREE.Vector3(0.094, -0.092, -0.232),
    hipRot: new THREE.Euler(0.016, 0.034, -0.015),
    adsPos: new THREE.Vector3(0, -M19_SIGHT_Y * RIG_SCALE, -0.214),
    sprintPosOffset: new THREE.Vector3(-0.048, -0.024, 0.036),
    sprintRotOffset: new THREE.Euler(0.38, 0.46, 0.34),
  },
};

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

// Deterministic fast PRNG for reproducible brushed metal, stippling & MultiCam-Black camo
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Convert a grayscale height canvas into a true tangent-space 3x3 Sobel normal map
function heightCanvasToNormalCanvas(
  heightCanvas: HTMLCanvasElement,
  strength: number
): HTMLCanvasElement {
  const w = heightCanvas.width;
  const h = heightCanvas.height;
  const srcCtx = heightCanvas.getContext('2d')!;
  const src = srcCtx.getImageData(0, 0, w, h).data;

  const outCanvas = document.createElement('canvas');
  outCanvas.width = w;
  outCanvas.height = h;
  const outCtx = outCanvas.getContext('2d')!;
  const outImg = outCtx.createImageData(w, h);
  const dst = outImg.data;

  const sample = (x: number, y: number): number => {
    const wx = ((x % w) + w) % w;
    const wy = ((y % h) + h) % h;
    return src[(wy * w + wx) * 4] / 255;
  };

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const tl = sample(x - 1, y - 1);
      const t = sample(x, y - 1);
      const tr = sample(x + 1, y - 1);
      const l = sample(x - 1, y);
      const r = sample(x + 1, y);
      const bl = sample(x - 1, y + 1);
      const b = sample(x, y + 1);
      const br = sample(x + 1, y + 1);

      const gx = -tl + tr - 2 * l + 2 * r - bl + br;
      const gy = -tl - 2 * t - tr + bl + 2 * b + br;

      let nx = -gx * strength;
      let ny = gy * strength;
      let nz = 1.0;
      const invLen = 1 / Math.sqrt(nx * nx + ny * ny + nz * nz);
      nx *= invLen;
      ny *= invLen;
      nz *= invLen;

      const idx = (y * w + x) * 4;
      dst[idx] = clamp((nx * 0.5 + 0.5) * 255, 0, 255) | 0;
      dst[idx + 1] = clamp((ny * 0.5 + 0.5) * 255, 0, 255) | 0;
      dst[idx + 2] = clamp((nz * 0.5 + 0.5) * 255, 0, 255) | 0;
      dst[idx + 3] = 255;
    }
  }

  outCtx.putImageData(outImg, 0, 0);
  return outCanvas;
}

// Scale raw meter-space ExtrudeGeometry UVs into uniform world-density tile coordinates
// so stippling & bead-blasted Cerakote never magnify into polka dots or zebra jail-bars!
function normalizeExtrudeUVs(geo: THREE.BufferGeometry, scale = 12): void {
  const uv = geo.getAttribute('uv');
  if (!uv) return;
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, uv.getX(i) * scale, uv.getY(i) * scale);
  }
  uv.needsUpdate = true;
}

// Muscular tactical combat-shirt forearm mesh with organic cloth fold creases & cuff gather
function createSculptedSleeveGeometry(length: number): THREE.BufferGeometry {
  const radialSegs = 16;
  const lengthRings = 14;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let iy = 0; iy <= lengthRings; iy++) {
    const v = iy / lengthRings; // 0 = wrist cuff, 1 = upper forearm
    const y = v * length;

    // Muscular combat-shirt girth (solid wrist -> full forearm belly, never a skinny twig!)
    const cuffRoll = Math.exp(-Math.pow((v - 0.08) / 0.06, 2)) * 0.0055;
    const belly = Math.sin(v * Math.PI * 0.85) * 0.0085;
    const rx = lerp(0.043, 0.06, v) + belly + cuffRoll;
    const rz = lerp(0.037, 0.052, v) + belly * 0.85 + cuffRoll;

    for (let ix = 0; ix <= radialSegs; ix++) {
      const u = ix / radialSegs;
      const theta = u * Math.PI * 2;

      const longFold =
        Math.sin(theta * 3 + v * 2.2) * 0.003 +
        Math.sin(theta * 5 - v * 3.4) * 0.0018;
      const cuffWrinkle =
        Math.exp(-v * 4.5) * Math.sin(v * 26 + theta * 2) * 0.002;
      const fold = (longFold + cuffWrinkle) * smoothstep(0.0, 0.14, v);

      const px = Math.cos(theta) * (rx + fold);
      const pz = Math.sin(theta) * (rz + fold);

      positions.push(px, y, pz);
      uvs.push(u * 2.0, v * 2.4);
    }
  }

  const stride = radialSegs + 1;
  for (let iy = 0; iy < lengthRings; iy++) {
    for (let ix = 0; ix < radialSegs; ix++) {
      const a = iy * stride + ix;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      indices.push(a, c, b);
      indices.push(b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function createProceduralWeaponMaterials(): WeaponMaterialSet {
  const textures: THREE.Texture[] = [];
  const materials: THREE.Material[] = [];

  const registerTex = (
    canvas: HTMLCanvasElement,
    repeatX = 1,
    repeatY = 1,
    srgb = false
  ): THREE.CanvasTexture => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    tex.anisotropy = 4;
    if (srgb) {
      tex.colorSpace = THREE.SRGBColorSpace;
    }
    tex.needsUpdate = true;
    textures.push(tex);
    return tex;
  };

  // ---------------------------------------------------------------------------
  // 1. Satin Military Cerakote Forged Aluminum (#343c48 base)
  //    Fine bead-blasted matte CNC grain (ZERO zebra lines!) + roughnessMap (0.38–0.54) + gentle Sobel normal (0.42)
  // ---------------------------------------------------------------------------
  const alumSize = 256;
  const alumAlbedoCanvas = document.createElement('canvas');
  alumAlbedoCanvas.width = alumSize;
  alumAlbedoCanvas.height = alumSize;
  const aCtx = alumAlbedoCanvas.getContext('2d')!;

  const alumRoughCanvas = document.createElement('canvas');
  alumRoughCanvas.width = alumSize;
  alumRoughCanvas.height = alumSize;
  const rCtx = alumRoughCanvas.getContext('2d')!;

  const alumHeightCanvas = document.createElement('canvas');
  alumHeightCanvas.width = alumSize;
  alumHeightCanvas.height = alumSize;
  const hCtx = alumHeightCanvas.getContext('2d')!;

  const randA = mulberry32(4109);
  aCtx.fillStyle = '#343c48';
  aCtx.fillRect(0, 0, alumSize, alumSize);
  rCtx.fillStyle = 'rgb(117,117,117)'; // ~0.46 mid satin Cerakote roughness
  rCtx.fillRect(0, 0, alumSize, alumSize);
  hCtx.fillStyle = 'rgb(128,128,128)';
  hCtx.fillRect(0, 0, alumSize, alumSize);

  // Subtle bead-blasted matte anodized grain (isotropic micro-speckle, no bold horizontal jail-bars!)
  const alumAlbedoImg = aCtx.getImageData(0, 0, alumSize, alumSize);
  const alumRoughImg = rCtx.getImageData(0, 0, alumSize, alumSize);
  const alumHeightImg = hCtx.getImageData(0, 0, alumSize, alumSize);
  const aaD = alumAlbedoImg.data;
  const arD = alumRoughImg.data;
  const ahD = alumHeightImg.data;

  for (let y = 0; y < alumSize; y++) {
    const faintPass = (randA() - 0.5) * 4; // whisper-soft machining variation
    for (let x = 0; x < alumSize; x++) {
      const bead = (randA() - 0.5) * 14 + faintPass;
      const idx = (y * alumSize + x) * 4;
      aaD[idx] = clamp(52 + bead * 0.55, 38, 68) | 0;
      aaD[idx + 1] = clamp(60 + bead * 0.62, 44, 78) | 0;
      aaD[idx + 2] = clamp(72 + bead * 0.7, 54, 92) | 0;
      aaD[idx + 3] = 255;

      // Roughness strictly in 0.38–0.54 (rgb 97..138)
      const rv = clamp(117 - bead * 1.15, 97, 138) | 0;
      arD[idx] = rv;
      arD[idx + 1] = rv;
      arD[idx + 2] = rv;
      arD[idx + 3] = 255;

      const hv = clamp(128 + bead * 1.45, 108, 148) | 0;
      ahD[idx] = hv;
      ahD[idx + 1] = hv;
      ahD[idx + 2] = hv;
      ahD[idx + 3] = 255;
    }
  }
  aCtx.putImageData(alumAlbedoImg, 0, 0);
  rCtx.putImageData(alumRoughImg, 0, 0);
  hCtx.putImageData(alumHeightImg, 0, 0);

  // Subtle fine handling scuffs
  for (let i = 0; i < 650; i++) {
    const x = (randA() * alumSize) | 0;
    const y = (randA() * alumSize) | 0;
    const isLight = randA() > 0.75;
    aCtx.fillStyle = isLight ? 'rgba(116,128,144,0.12)' : 'rgba(22,26,32,0.14)';
    aCtx.fillRect(x, y, 2 + ((randA() * 4) | 0), 1);
  }

  const alumAlbedoTex = registerTex(alumAlbedoCanvas, 2, 2, true);
  const alumRoughTex = registerTex(alumRoughCanvas, 2, 2, false);
  const alumNormalTex = registerTex(heightCanvasToNormalCanvas(alumHeightCanvas, 0.42), 2, 2, false);

  // ---------------------------------------------------------------------------
  // 2. Ultra-Fine Matte Polymer Micro-Stipple (ZERO giant polka dots on PMAG!)
  // ---------------------------------------------------------------------------
  const polySize = 128;
  const polyHeightCanvas = document.createElement('canvas');
  polyHeightCanvas.width = polySize;
  polyHeightCanvas.height = polySize;
  const phCtx = polyHeightCanvas.getContext('2d')!;
  const randP = mulberry32(9917);

  const phImg = phCtx.createImageData(polySize, polySize);
  const phD = phImg.data;
  for (let y = 0; y < polySize; y++) {
    for (let x = 0; x < polySize; x++) {
      // Fine matte 2px polymer micro-pebble grain
      const micro = ((x & 1) ^ (y & 1)) ? 6 : -6;
      const noise = (randP() - 0.5) * 30;
      const v = clamp(128 + micro + noise, 92, 164) | 0;
      const idx = (y * polySize + x) * 4;
      phD[idx] = v;
      phD[idx + 1] = v;
      phD[idx + 2] = v;
      phD[idx + 3] = 255;
    }
  }
  phCtx.putImageData(phImg, 0, 0);
  const polyNormalTex = registerTex(heightCanvasToNormalCanvas(polyHeightCanvas, 0.55), 4, 4, false);

  // ---------------------------------------------------------------------------
  // 3. Machined Gunmetal Steel (refined satin dark steel #525c6a)
  // ---------------------------------------------------------------------------
  const steelCanvas = document.createElement('canvas');
  steelCanvas.width = 128;
  steelCanvas.height = 128;
  const stCtx = steelCanvas.getContext('2d')!;
  const randS = mulberry32(7331);
  stCtx.fillStyle = '#525c6a';
  stCtx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 128; i++) {
    const shade = clamp(82 + (randS() - 0.5) * 14, 68, 98) | 0;
    stCtx.fillStyle = `rgb(${shade},${shade + 8},${shade + 18})`;
    stCtx.fillRect(0, i, 128, 1);
  }
  const steelAlbedoTex = registerTex(steelCanvas, 2, 2, true);

  // ---------------------------------------------------------------------------
  // 4. Low-Contrast Stealth Charcoal MultiCam-Black Combat Sleeve + Ripstop Normal
  // ---------------------------------------------------------------------------
  const fabSize = 256;
  const sleeveAlbedoCanvas = document.createElement('canvas');
  sleeveAlbedoCanvas.width = fabSize;
  sleeveAlbedoCanvas.height = fabSize;
  const slCtx = sleeveAlbedoCanvas.getContext('2d')!;
  const randF = mulberry32(8423);

  // Sleek low-contrast stealth charcoal base (NO bright pale grey blotches!)
  slCtx.fillStyle = '#14181d';
  slCtx.fillRect(0, 0, fabSize, fabSize);

  const camoPalette = ['#14181d', '#1b2027', '#101318', '#20262e'];
  for (let p = 0; p < 42; p++) {
    slCtx.fillStyle = camoPalette[(randF() * camoPalette.length) | 0];
    const cx = randF() * fabSize;
    const cy = randF() * fabSize;
    const rx = 18 + randF() * 34;
    const ry = 10 + randF() * 22;
    const rot = randF() * Math.PI;
    for (const ox of [-fabSize, 0, fabSize]) {
      for (const oy of [-fabSize, 0, fabSize]) {
        slCtx.save();
        slCtx.translate(cx + ox, cy + oy);
        slCtx.rotate(rot);
        slCtx.beginPath();
        slCtx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        slCtx.fill();
        slCtx.restore();
      }
    }
  }

  // Fine matte ripstop weave grid on albedo + dedicated height map for Sobel normal map
  const fabHeightCanvas = document.createElement('canvas');
  fabHeightCanvas.width = fabSize;
  fabHeightCanvas.height = fabSize;
  const fhCtx = fabHeightCanvas.getContext('2d')!;
  fhCtx.fillStyle = 'rgb(118,118,118)';
  fhCtx.fillRect(0, 0, fabSize, fabSize);

  for (let y = 0; y < fabSize; y += 4) {
    for (let x = 0; x < fabSize; x += 4) {
      const alt = ((x + y) / 4) & 1;
      fhCtx.fillStyle = alt ? 'rgb(148,148,148)' : 'rgb(96,96,96)';
      fhCtx.fillRect(x, y, 3, 3);
    }
  }
  // Ripstop reinforcement grid lines
  fhCtx.strokeStyle = 'rgb(186,186,186)';
  fhCtx.lineWidth = 1;
  slCtx.strokeStyle = 'rgba(255,255,255,0.035)';
  slCtx.lineWidth = 1;
  for (let i = 0; i < fabSize; i += 16) {
    fhCtx.beginPath();
    fhCtx.moveTo(i, 0);
    fhCtx.lineTo(i, fabSize);
    fhCtx.moveTo(0, i);
    fhCtx.lineTo(fabSize, i);
    fhCtx.stroke();

    slCtx.beginPath();
    slCtx.moveTo(i, 0);
    slCtx.lineTo(i, fabSize);
    slCtx.moveTo(0, i);
    slCtx.lineTo(fabSize, i);
    slCtx.stroke();
  }

  const sleeveAlbedoTex = registerTex(sleeveAlbedoCanvas, 2, 2, true);
  const fabricNormalTex = registerTex(heightCanvasToNormalCanvas(fabHeightCanvas, 1.85), 3, 3, false);

  // ---------------------------------------------------------------------------
  // 5. Razor-Sharp Hairline EOTech EXPS3 Holographic Reticle (2.0px stroke, 4.5px dot!)
  // ---------------------------------------------------------------------------
  const retSize = 256;
  const retCanvas = document.createElement('canvas');
  retCanvas.width = retSize;
  retCanvas.height = retSize;
  const rtCtx = retCanvas.getContext('2d')!;
  rtCtx.clearRect(0, 0, retSize, retSize);

  const cx = retSize * 0.5;
  const cy = retSize * 0.5;
  const ringR = 68;

  rtCtx.save();
  // Subtle tight laser halo around 65-MOA ring
  rtCtx.strokeStyle = 'rgba(255, 36, 22, 0.24)';
  rtCtx.lineWidth = 5.5;
  rtCtx.beginPath();
  rtCtx.arc(cx, cy, ringR, 0, Math.PI * 2);
  rtCtx.stroke();

  // Crisp hairline 2.0px segmented 65-MOA outer ring
  rtCtx.strokeStyle = 'rgba(255, 58, 40, 0.98)';
  rtCtx.lineWidth = 2.0;
  const gap = 0.08;
  for (let q = 0; q < 4; q++) {
    const a0 = q * (Math.PI * 0.5) + gap;
    const a1 = (q + 1) * (Math.PI * 0.5) - gap;
    rtCtx.beginPath();
    rtCtx.arc(cx, cy, ringR, a0, a1);
    rtCtx.stroke();
  }

  // Crisp hairline 2.0px cardinal hash ticks (12, 3, 6, 9 o'clock)
  rtCtx.strokeStyle = 'rgba(255, 76, 52, 1.0)';
  rtCtx.lineWidth = 2.0;
  rtCtx.lineCap = 'round';
  const tickInner = ringR - 13;
  const tickOuter = ringR + 9;
  const dirs: [number, number][] = [
    [0, -1],
    [1, 0],
    [0, 1],
    [-1, 0],
  ];
  for (const [dx, dy] of dirs) {
    rtCtx.beginPath();
    rtCtx.moveTo(cx + dx * tickInner, cy + dy * tickInner);
    rtCtx.lineTo(cx + dx * tickOuter, cy + dy * tickOuter);
    rtCtx.stroke();
  }

  // Razor-sharp 4.5px 1-MOA center dot with tight radiant crimson falloff
  const dotGlow = rtCtx.createRadialGradient(cx, cy, 0, cx, cy, 9.5);
  dotGlow.addColorStop(0.0, 'rgba(255, 232, 218, 1.0)');
  dotGlow.addColorStop(0.32, 'rgba(255, 52, 34, 0.98)');
  dotGlow.addColorStop(0.62, 'rgba(255, 24, 16, 0.32)');
  dotGlow.addColorStop(1.0, 'rgba(255, 14, 10, 0.0)');
  rtCtx.fillStyle = dotGlow;
  rtCtx.beginPath();
  rtCtx.arc(cx, cy, 9.5, 0, Math.PI * 2);
  rtCtx.fill();

  rtCtx.fillStyle = 'rgba(255, 244, 236, 1.0)';
  rtCtx.beginPath();
  rtCtx.arc(cx, cy, 2.25, 0, Math.PI * 2); // exact 4.5px diameter center dot!
  rtCtx.fill();
  rtCtx.restore();

  const retTex = new THREE.CanvasTexture(retCanvas);
  retTex.colorSpace = THREE.SRGBColorSpace;
  retTex.needsUpdate = true;
  textures.push(retTex);

  // ---------------------------------------------------------------------------
  // 6. Subtle Volumetric Green Tactical Laser Beam Gradient (smooth axial taper)
  // ---------------------------------------------------------------------------
  const beamCanvas = document.createElement('canvas');
  beamCanvas.width = 64;
  beamCanvas.height = 128;
  const bmCtx = beamCanvas.getContext('2d')!;
  bmCtx.clearRect(0, 0, 64, 128);
  const bmGradY = bmCtx.createLinearGradient(0, 0, 0, 128);
  bmGradY.addColorStop(0.0, 'rgba(90, 255, 145, 0.85)');
  bmGradY.addColorStop(0.15, 'rgba(56, 255, 118, 0.48)');
  bmGradY.addColorStop(0.58, 'rgba(40, 240, 100, 0.12)');
  bmGradY.addColorStop(1.0, 'rgba(24, 220, 90, 0.0)');
  bmCtx.fillStyle = bmGradY;
  bmCtx.fillRect(0, 0, 64, 128);

  bmCtx.globalCompositeOperation = 'destination-in';
  const bmGradX = bmCtx.createLinearGradient(0, 0, 64, 0);
  bmGradX.addColorStop(0.0, 'rgba(255,255,255,0)');
  bmGradX.addColorStop(0.38, 'rgba(255,255,255,0.45)');
  bmGradX.addColorStop(0.5, 'rgba(255,255,255,1)');
  bmGradX.addColorStop(0.62, 'rgba(255,255,255,0.45)');
  bmGradX.addColorStop(1.0, 'rgba(255,255,255,0)');
  bmCtx.fillStyle = bmGradX;
  bmCtx.fillRect(0, 0, 64, 128);

  const laserBeamTex = new THREE.CanvasTexture(beamCanvas);
  laserBeamTex.colorSpace = THREE.SRGBColorSpace;
  laserBeamTex.needsUpdate = true;
  textures.push(laserBeamTex);

  const regMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  // Authentic matte-satin military Cerakote metals (clean bevel gleam without disco glare!)
  const anodizedAlum = regMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff, // alumAlbedoTex carries #343c48 bead-blasted Cerakote
      map: alumAlbedoTex,
      roughnessMap: alumRoughTex,
      normalMap: alumNormalTex,
      normalScale: new THREE.Vector2(0.14, 0.14),
      metalness: 0.58,
      roughness: 1.0, // roughnessMap drives 0.38–0.54 directly
      envMapIntensity: 0.82,
    })
  );

  const anodizedDark = regMat(
    new THREE.MeshStandardMaterial({
      color: 0x262c35,
      roughnessMap: alumRoughTex,
      normalMap: alumNormalTex,
      normalScale: new THREE.Vector2(0.14, 0.14),
      metalness: 0.54,
      roughness: 1.0, // roughnessMap drives 0.38–0.54 directly
      envMapIntensity: 0.72,
    })
  );

  const opticHoodMat = regMat(
    new THREE.MeshStandardMaterial({
      color: 0x343c48,
      roughnessMap: alumRoughTex,
      normalMap: alumNormalTex,
      normalScale: new THREE.Vector2(0.14, 0.14),
      metalness: 0.58,
      roughness: 1.0,
      envMapIntensity: 0.82,
    })
  );

  const edgeWearAccent = regMat(
    new THREE.MeshStandardMaterial({
      color: 0x626e80,
      roughness: 0.38,
      metalness: 0.66,
      envMapIntensity: 0.9,
    })
  );

  const polymerBlack = regMat(
    new THREE.MeshStandardMaterial({
      color: 0x24282e,
      normalMap: polyNormalTex,
      normalScale: new THREE.Vector2(0.12, 0.12),
      metalness: 0.02,
      roughness: 0.88,
      envMapIntensity: 0.3,
    })
  );

  const polymerFde = regMat(
    new THREE.MeshStandardMaterial({
      color: 0x605443,
      normalMap: polyNormalTex,
      normalScale: new THREE.Vector2(0.12, 0.12),
      metalness: 0.02,
      roughness: 0.88,
      envMapIntensity: 0.3,
    })
  );

  const gunmetalSteel = regMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff, // steelAlbedoTex carries #525c6a brushed steel
      map: steelAlbedoTex,
      normalMap: alumNormalTex,
      normalScale: new THREE.Vector2(0.14, 0.14),
      metalness: 0.76,
      roughness: 0.3,
      envMapIntensity: 1.0,
    })
  );

  const boltChrome = regMat(
    new THREE.MeshStandardMaterial({
      color: 0x808b9a,
      metalness: 0.84,
      roughness: 0.26,
      envMapIntensity: 1.15,
    })
  );

  const brassAccent = regMat(
    new THREE.MeshStandardMaterial({
      color: 0xd4a64c,
      metalness: 0.86,
      roughness: 0.28,
      envMapIntensity: 1.15,
    })
  );

  // Subtle heat-blued / carbon-fouled steel gradient for muzzle compensator tip
  const heatCanvas = document.createElement('canvas');
  heatCanvas.width = 64;
  heatCanvas.height = 128;
  const htCtx = heatCanvas.getContext('2d')!;
  const htGrad = htCtx.createLinearGradient(0, 0, 0, 128);
  htGrad.addColorStop(0.0, '#181a20'); // carbon-fouled crown
  htGrad.addColorStop(0.26, '#2e3148'); // subtle thermal indigo-blue
  htGrad.addColorStop(0.55, '#4c4648'); // faint straw/bronze heat temper
  htGrad.addColorStop(1.0, '#4d5766'); // machined gunmetal base
  htCtx.fillStyle = htGrad;
  htCtx.fillRect(0, 0, 64, 128);
  const heatTex = registerTex(heatCanvas, 1, 1, true);

  const heatBluedSteel = regMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: heatTex,
      normalMap: alumNormalTex,
      normalScale: new THREE.Vector2(0.14, 0.14),
      metalness: 0.78,
      roughness: 0.34,
      envMapIntensity: 1.05,
    })
  );

  const copperTip = regMat(
    new THREE.MeshStandardMaterial({
      color: 0xb86d3e,
      metalness: 0.86,
      roughness: 0.28,
      envMapIntensity: 1.1,
    })
  );

  const orangeFollower = regMat(
    new THREE.MeshStandardMaterial({
      color: 0xc85422,
      metalness: 0.04,
      roughness: 0.72,
    })
  );

  const pmagWindow = regMat(
    new THREE.MeshStandardMaterial({
      color: 0x16181c,
      transparent: true,
      opacity: 0.42,
      roughness: 0.18,
      metalness: 0.1,
      depthWrite: false,
    })
  );

  // Laser-engraved tactical receiver side plate markings (matte silver-grey etch)
  const engCanvas = document.createElement('canvas');
  engCanvas.width = 512;
  engCanvas.height = 256;
  const eCtx = engCanvas.getContext('2d')!;
  eCtx.clearRect(0, 0, 512, 256);

  // Tactical hexagon shield crest on left (magwell zone)
  eCtx.strokeStyle = 'rgba(186, 198, 214, 0.62)';
  eCtx.fillStyle = 'rgba(186, 198, 214, 0.56)';
  eCtx.lineWidth = 3;
  eCtx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
    const px = 78 + Math.cos(a) * 32;
    const py = 128 + Math.sin(a) * 32;
    if (i === 0) eCtx.moveTo(px, py);
    else eCtx.lineTo(px, py);
  }
  eCtx.closePath();
  eCtx.stroke();
  // Crosshair notch inside hex crest
  eCtx.beginPath();
  eCtx.moveTo(64, 128);
  eCtx.lineTo(92, 128);
  eCtx.moveTo(78, 114);
  eCtx.lineTo(78, 142);
  eCtx.stroke();

  // Crisp laser-etched typography
  eCtx.font = '700 22px monospace';
  eCtx.fillText('BLACKOUT DEFENSE', 128, 92);
  eCtx.font = '600 17px monospace';
  eCtx.fillStyle = 'rgba(176, 190, 206, 0.54)';
  eCtx.fillText('M4A1 SOPMOD // CAL. 5.56MM', 128, 122);
  eCtx.font = '500 15px monospace';
  eCtx.fillText('S/N BK-04719', 128, 150);

  // Selector pictograms (SAFE / SEMI / AUTO) near rear lower receiver
  eCtx.font = '700 14px monospace';
  eCtx.fillStyle = 'rgba(196, 208, 222, 0.68)';
  eCtx.fillText('SAFE', 382, 186);
  eCtx.fillText('SEMI', 416, 120);
  eCtx.fillStyle = 'rgba(215, 90, 72, 0.72)';
  eCtx.fillText('AUTO', 456, 186);

  const engTex = new THREE.CanvasTexture(engCanvas);
  engTex.colorSpace = THREE.SRGBColorSpace;
  engTex.anisotropy = 4;
  engTex.needsUpdate = true;
  textures.push(engTex);

  const receiverEngraving = regMat(
    new THREE.MeshBasicMaterial({
      map: engTex,
      transparent: true,
      opacity: 0.82,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    })
  );

  const crimsonIndicator = regMat(
    new THREE.MeshStandardMaterial({
      color: 0xd82820,
      emissive: 0x6a100c,
      emissiveIntensity: 0.55,
      roughness: 0.35,
      metalness: 0.15,
    })
  );

  // Fine stitched ballistic nylon glove albedo texture (subtle double-stitched dorsal seams!)
  const gloveStitchCanvas = document.createElement('canvas');
  gloveStitchCanvas.width = 128;
  gloveStitchCanvas.height = 128;
  const gsCtx = gloveStitchCanvas.getContext('2d')!;
  gsCtx.fillStyle = '#20242a';
  gsCtx.fillRect(0, 0, 128, 128);
  gsCtx.strokeStyle = 'rgba(84, 92, 102, 0.42)';
  gsCtx.lineWidth = 1.2;
  gsCtx.setLineDash([4, 3]);
  for (const sx of [26, 32, 96, 102]) {
    gsCtx.beginPath();
    gsCtx.moveTo(sx, 0);
    gsCtx.lineTo(sx, 128);
    gsCtx.stroke();
  }
  const gloveAlbedoTex = registerTex(gloveStitchCanvas, 1, 1, true);

  // Strictly matte tactical fabric & ballistic nylon gloves (ZERO shiny plastic or pearls!)
  const gloveFabric = regMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: gloveAlbedoTex,
      normalMap: fabricNormalTex,
      normalScale: new THREE.Vector2(0.55, 0.55),
      metalness: 0.0,
      roughness: 0.94,
      envMapIntensity: 0.2,
    })
  );

  const glovePalm = regMat(
    new THREE.MeshStandardMaterial({
      color: 0x26282c,
      normalMap: polyNormalTex,
      normalScale: new THREE.Vector2(0.22, 0.22),
      metalness: 0.0,
      roughness: 0.96,
      envMapIntensity: 0.16,
    })
  );

  // Single sleek low-profile matte dark-charcoal molded knuckle pad (zero shiny pearls!)
  const knuckleCarbon = regMat(
    new THREE.MeshStandardMaterial({
      color: 0x1e232a,
      normalMap: fabricNormalTex,
      normalScale: new THREE.Vector2(0.32, 0.32),
      metalness: 0.04,
      roughness: 0.8,
      envMapIntensity: 0.24,
    })
  );

  // Dark matte neoprene compression wrist seal cleanly bridging sleeve cuff into tactical glove
  const neopreneSeal = regMat(
    new THREE.MeshStandardMaterial({
      color: 0x14171c,
      normalMap: fabricNormalTex,
      normalScale: new THREE.Vector2(0.28, 0.28),
      metalness: 0.0,
      roughness: 0.88,
      envMapIntensity: 0.22,
    })
  );

  const sleeveFabric = regMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff, // sleeveAlbedoTex provides sleek stealth charcoal MultiCam-Black
      map: sleeveAlbedoTex,
      normalMap: fabricNormalTex,
      normalScale: new THREE.Vector2(0.65, 0.65),
      metalness: 0.0,
      roughness: 0.95,
      envMapIntensity: 0.2,
    })
  );

  // Subtle cyan-emerald anti-reflective optic glass coating
  const opticLens = regMat(
    new THREE.MeshStandardMaterial({
      color: 0x3ec4b6,
      transparent: true,
      opacity: 0.1,
      roughness: 0.04,
      metalness: 0.14,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
  );

  // Crisp glowing crimson holographic reticle (2.1, 0.24, 0.16) without heavy bloom blobs
  const holoReticle = regMat(
    new THREE.MeshBasicMaterial({
      map: retTex,
      color: new THREE.Color(2.1, 0.24, 0.16),
      transparent: true,
      opacity: 1.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false,
    })
  );

  const tritiumGlow = regMat(
    new THREE.MeshBasicMaterial({
      color: new THREE.Color(0.32, 2.5, 0.64),
      toneMapped: false,
    })
  );

  const laserEmitterGlow = regMat(
    new THREE.MeshBasicMaterial({
      color: new THREE.Color(0.3, 2.4, 0.72),
      toneMapped: false,
    })
  );

  // Tamed slender PEQ-15 green laser (hipfire opacity 0.09 -> fades down to 0.01 in ADS)
  const laserBeamMat = regMat(
    new THREE.MeshBasicMaterial({
      map: laserBeamTex,
      color: new THREE.Color(0.4, 1.75, 0.72),
      transparent: true,
      opacity: 0.09,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: true,
      side: THREE.DoubleSide,
      toneMapped: false,
    })
  );

  const flashlightLens = regMat(
    new THREE.MeshStandardMaterial({
      color: 0xcfe0f0,
      emissive: 0x8fb8d8,
      emissiveIntensity: 0.55,
      roughness: 0.08,
      metalness: 0.2,
    })
  );

  const darkCavity = regMat(
    new THREE.MeshStandardMaterial({
      color: 0x0b0d11,
      roughness: 0.92,
      metalness: 0.12,
    })
  );

  return {
    anodizedAlum,
    anodizedDark,
    opticHoodMat,
    edgeWearAccent,
    polymerBlack,
    polymerFde,
    gunmetalSteel,
    heatBluedSteel,
    boltChrome,
    brassAccent,
    copperTip,
    orangeFollower,
    pmagWindow,
    receiverEngraving,
    crimsonIndicator,
    gloveFabric,
    glovePalm,
    knuckleCarbon,
    neopreneSeal,
    sleeveFabric,
    opticLens,
    holoReticle,
    tritiumGlow,
    laserEmitterGlow,
    laserBeamMat,
    flashlightLens,
    darkCavity,
    textures,
    materials,
  };
}

export class WeaponSystem {
  private readonly camera: THREE.PerspectiveCamera;
  private readonly viewmodelRoot: THREE.Group;
  private readonly animPivot: THREE.Group;
  private readonly weaponScaleGroup: THREE.Group;
  private readonly matSet: WeaponMaterialSet;
  private readonly geometries: THREE.BufferGeometry[] = [];
  private readonly rigs: Record<WeaponId, WeaponModelRig>;

  private readonly ammoState: Record<WeaponId, WeaponAmmoState>;
  private activeWeapon: WeaponId = 'm4a1';
  private pendingWeapon: WeaponId | null = null;

  // Input / Fire Control
  private triggerDown = false;
  private semiConsumed = false;
  private dryFirePlayed = false;
  private adsRequested = false;
  private fireCooldown = 0;
  private firePoseHoldTimer = 0;

  // Reload / Switch State
  private isReloading = false;
  private reloadTimer = 0;
  private reloadStageMagOut = false;
  private reloadStageMagIn = false;
  private reloadStageBolt = false;

  private isSwitching = false;
  private switchTimer = 0;
  private switchSwapped = false;

  // Continuous Animation Springs
  private adsFactor = 0;
  private sprintFactor = 0;
  private slideFactor = 0;
  private leanFactor = 0;
  private breathSteadyFactor = 0;
  private wasAdsEngaged = false;
  private currentSpread = WEAPON_CONFIGS.m4a1.hipSpread;

  // Recoil & Impulse Springs
  private recoilZ = 0;
  private recoilPitch = 0;
  private recoilRoll = 0;
  private recoilYaw = 0;
  private recoilZVel = 0;
  private recoilPitchVel = 0;
  private boltKick = 0;

  private pendingRecoilPitch = 0;
  private pendingRecoilYaw = 0;

  // Sway, Bob, Breathing & Landing Dip
  private swayX = 0;
  private swayY = 0;
  private swayRoll = 0;
  private bobPhase = 0;
  private bobWeight = 0;
  private idleTime = 0;
  private landDip = 0;
  private landDipVel = 0;
  private wasGrounded = true;

  // Reusable scratch math objects (zero allocations in update)
  private readonly tmpVecA = new THREE.Vector3();
  private readonly tmpQuat = new THREE.Quaternion();
  private readonly tmpRotQuat = new THREE.Quaternion();
  private readonly tmpCamRight = new THREE.Vector3();
  private readonly tmpCamUp = new THREE.Vector3();
  private readonly tmpCamForward = new THREE.Vector3();

  constructor(camera: THREE.PerspectiveCamera) {
    this.camera = camera;
    this.matSet = createProceduralWeaponMaterials();

    this.viewmodelRoot = new THREE.Group();
    this.viewmodelRoot.name = 'WeaponViewmodelRoot';
    this.camera.add(this.viewmodelRoot);

    // Restrained camera-local tactical weapon rim & warm fill lights
    // so receiver bevels and EOTech hood read cleanly without blowing out the top rail
    const topLeftRimLight = new THREE.PointLight(0x8fc6ff, 0.42, 1.5, 2);
    topLeftRimLight.position.set(-0.2, 0.19, -0.11);
    this.viewmodelRoot.add(topLeftRimLight);

    const rightFrontFillLight = new THREE.PointLight(0xffcb8c, 0.26, 1.35, 2);
    rightFrontFillLight.position.set(0.22, 0.06, -0.26);
    this.viewmodelRoot.add(rightFrontFillLight);

    this.animPivot = new THREE.Group();
    this.animPivot.name = 'WeaponAnimPivot';
    this.viewmodelRoot.add(this.animPivot);

    this.weaponScaleGroup = new THREE.Group();
    this.weaponScaleGroup.name = 'WeaponScaleRig';
    this.weaponScaleGroup.scale.setScalar(RIG_SCALE);
    this.animPivot.add(this.weaponScaleGroup);

    this.ammoState = {
      m4a1: {
        fireMode: WEAPON_CONFIGS.m4a1.defaultFireMode,
        ammoInMag: WEAPON_CONFIGS.m4a1.magSize,
        ammoReserve: WEAPON_CONFIGS.m4a1.startReserve,
      },
      m19: {
        fireMode: WEAPON_CONFIGS.m19.defaultFireMode,
        ammoInMag: WEAPON_CONFIGS.m19.magSize,
        ammoReserve: WEAPON_CONFIGS.m19.startReserve,
      },
    };

    const m4Rig = this.buildM4A1();
    const m19Rig = this.buildM19();
    m4Rig.root.visible = true;
    m19Rig.root.visible = false;
    this.weaponScaleGroup.add(m4Rig.root);
    this.weaponScaleGroup.add(m19Rig.root);

    this.rigs = {
      m4a1: m4Rig,
      m19: m19Rig,
    };

    this.applyPoseToTransform();
    this.viewmodelRoot.updateMatrixWorld(true);
  }

  private trackGeo<T extends THREE.BufferGeometry>(geo: T): T {
    this.geometries.push(geo);
    return geo;
  }

  private makeBox(
    w: number,
    h: number,
    d: number,
    mat: THREE.Material,
    x = 0,
    y = 0,
    z = 0,
    rx = 0,
    ry = 0,
    rz = 0
  ): THREE.Mesh {
    const mesh = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(w, h, d)), mat);
    mesh.position.set(x, y, z);
    if (rx !== 0 || ry !== 0 || rz !== 0) {
      mesh.rotation.set(rx, ry, rz);
    }
    return mesh;
  }

  private makeCyl(
    rTop: number,
    rBot: number,
    len: number,
    segs: number,
    mat: THREE.Material,
    x = 0,
    y = 0,
    z = 0,
    rx = 0,
    ry = 0,
    rz = 0
  ): THREE.Mesh {
    const mesh = new THREE.Mesh(
      this.trackGeo(new THREE.CylinderGeometry(rTop, rBot, len, segs)),
      mat
    );
    mesh.position.set(x, y, z);
    if (rx !== 0 || ry !== 0 || rz !== 0) {
      mesh.rotation.set(rx, ry, rz);
    }
    return mesh;
  }

  private makeCapsule(
    radius: number,
    length: number,
    mat: THREE.Material,
    x = 0,
    y = 0,
    z = 0,
    rx = 0,
    ry = 0,
    rz = 0,
    sx = 1,
    sy = 1,
    sz = 1
  ): THREE.Mesh {
    const mesh = new THREE.Mesh(
      this.trackGeo(new THREE.CapsuleGeometry(radius, length, 5, 10)),
      mat
    );
    mesh.position.set(x, y, z);
    if (rx !== 0 || ry !== 0 || rz !== 0) {
      mesh.rotation.set(rx, ry, rz);
    }
    if (sx !== 1 || sy !== 1 || sz !== 1) {
      mesh.scale.set(sx, sy, sz);
    }
    return mesh;
  }

  private makeExtruded(
    shape: THREE.Shape,
    depth: number,
    bevelThickness: number,
    bevelSize: number,
    mat: THREE.Material,
    centerZ = true,
    uvScale = 12
  ): THREE.Mesh {
    const geo = this.trackGeo(
      new THREE.ExtrudeGeometry(shape, {
        depth,
        bevelEnabled: bevelThickness > 0 && bevelSize > 0,
        bevelThickness,
        bevelSize,
        bevelSegments: 2,
        curveSegments: 12,
      })
    );
    normalizeExtrudeUVs(geo, uvScale);
    if (centerZ) {
      geo.translate(0, 0, -depth * 0.5);
    }
    return new THREE.Mesh(geo, mat);
  }

  // ===========================================================================
  // SCULPTED TACTICAL GLOVED HAND & TAILORED MULTICAM-BLACK FOLDED SLEEVE
  // (CapsuleGeometry fingers + rounded palm + organically deformed fabric sleeve)
  // ===========================================================================
  private buildTacticalGlovedHand(opts: {
    side: 'left' | 'right';
    palmPos: [number, number, number];
    palmRot: [number, number, number];
    forearmDir: [number, number, number];
    forearmLen: number;
    supportGrip?: boolean;
    triggerFinger?: boolean;
    withWatch?: boolean;
  }): THREE.Group {
    const m = this.matSet;
    const s = opts.side === 'right' ? 1 : -1;
    const handGroup = new THREE.Group();
    handGroup.position.set(...opts.palmPos);
    handGroup.rotation.set(...opts.palmRot);

    // 1. Sleek Rounded Metacarpal Palm Core (compact radius 0.017 — tucks cleanly under handguard!)
    const palmCore = this.makeCapsule(0.017, 0.024, m.gloveFabric, 0, 0, 0, 0, 0, 0, 0.9, 1.0, 1.25);
    handGroup.add(palmCore);
    // Subtle dark matte palm grip pad
    const palmPad = this.makeCapsule(
      0.013,
      0.02,
      m.glovePalm,
      -s * 0.009,
      -0.002,
      -0.003,
      0,
      0,
      0,
      0.55,
      1.0,
      1.1
    );
    handGroup.add(palmPad);
    // Thenar thumb-base pad blending cleanly into wrist
    handGroup.add(
      this.makeCapsule(0.012, 0.015, m.gloveFabric, -s * 0.008, 0.014, 0.007, 0.45, 0, s * 0.35)
    );

    // 2. Single Sleek Low-Profile Matte Dark-Charcoal Molded Knuckle Pad (NO shiny pearls!)
    handGroup.add(
      this.makeCapsule(0.0062, 0.038, m.knuckleCarbon, s * 0.0135, 0.002, -0.017, 0, 0, 0, 0.62, 1.0, 1.12)
    );

    // 3. Articulated Rounded Capsule Fingers (Middle, Ring, Pinky)
    const fingerSpecs: [number, number, number][] = [
      [0.006, 0.006, 0.017],
      [-0.008, 0.0058, 0.016],
      [-0.021, 0.0052, 0.014],
    ];
    for (const [fy, rad, segLen] of fingerSpecs) {
      handGroup.add(
        this.makeCapsule(
          rad,
          segLen,
          m.gloveFabric,
          -s * 0.009,
          fy,
          -0.026,
          Math.PI * 0.5,
          0,
          s * 0.42
        )
      );
      handGroup.add(
        this.makeCapsule(
          rad * 0.92,
          segLen * 0.95,
          m.glovePalm,
          -s * 0.024,
          fy,
          -0.022,
          Math.PI * 0.5,
          0,
          s * 1.24
        )
      );
    }

    // 4. Index Finger (Trigger-indexed or wrapped cleanly around foregrip)
    if (opts.triggerFinger) {
      handGroup.add(
        this.makeCapsule(
          0.006,
          0.026,
          m.gloveFabric,
          -s * 0.006,
          0.019,
          -0.04,
          Math.PI * 0.52,
          0,
          -s * 0.16
        )
      );
      handGroup.add(
        this.makeCapsule(
          0.0054,
          0.017,
          m.glovePalm,
          -s * 0.014,
          0.018,
          -0.062,
          Math.PI * 0.5,
          0,
          -s * 0.5
        )
      );
    } else {
      handGroup.add(
        this.makeCapsule(
          0.0062,
          0.018,
          m.gloveFabric,
          -s * 0.009,
          0.019,
          -0.027,
          Math.PI * 0.5,
          0,
          s * 0.36
        )
      );
      handGroup.add(
        this.makeCapsule(
          0.0058,
          0.016,
          m.glovePalm,
          -s * 0.024,
          0.019,
          -0.022,
          Math.PI * 0.5,
          0,
          s * 1.18
        )
      );
    }

    // 5. Sculpted 2-Segment Capsule Thumb (matte dark charcoal, tucked cleanly underneath handguard!)
    if (opts.supportGrip) {
      handGroup.add(
        this.makeCapsule(
          0.0068,
          0.019,
          m.gloveFabric,
          -s * 0.005,
          0.025,
          -0.015,
          Math.PI * 0.44,
          0,
          -s * 0.2
        )
      );
      handGroup.add(
        this.makeCapsule(
          0.0062,
          0.016,
          m.gloveFabric,
          -s * 0.008,
          0.029,
          -0.036,
          Math.PI * 0.48,
          0,
          -s * 0.24
        )
      );
    } else {
      handGroup.add(
        this.makeCapsule(
          0.007,
          0.02,
          m.gloveFabric,
          -s * 0.01,
          0.028,
          -0.011,
          Math.PI * 0.46,
          0,
          -s * 0.36
        )
      );
      handGroup.add(
        this.makeCapsule(
          0.0064,
          0.015,
          m.gloveFabric,
          -s * 0.022,
          0.029,
          -0.031,
          Math.PI * 0.5,
          0,
          -s * 0.72
        )
      );
    }

    // 6. Muscular Tailored MultiCam-Black Combat Sleeve + Neoprene Wrist Seal + Nylon Velcro Cinch & D-Ring
    const dir = new THREE.Vector3(...opts.forearmDir).normalize();
    const cuffQuat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);

    const cuffGroup = new THREE.Group();
    cuffGroup.position.set(s * 0.002, -0.004, 0.024);
    cuffGroup.quaternion.copy(cuffQuat);

    // Dark matte neoprene compression wrist seal bridging glove cleanly inside combat sleeve cuff
    cuffGroup.add(
      this.makeCapsule(0.027, 0.024, m.neopreneSeal, 0, 0.012, 0, 0, 0, 0, 1.08, 1.0, 0.92)
    );
    // Ribbed neoprene cuff compression rings
    cuffGroup.add(this.makeCyl(0.031, 0.03, 0.006, 14, m.neopreneSeal, 0, 0.003, 0));
    cuffGroup.add(this.makeCyl(0.035, 0.033, 0.009, 14, m.neopreneSeal, 0, 0.02, 0));

    // Sculpted matte nylon Velcro cinch strap wrapping over wrist seal + anodized rectangular D-ring buckle
    cuffGroup.add(
      this.makeCapsule(0.034, 0.012, m.gloveFabric, 0, 0.014, 0, 0, 0, 0, 1.12, 1.0, 0.94)
    );
    cuffGroup.add(
      this.makeBox(0.018, 0.012, 0.0055, m.knuckleCarbon, s * 0.034, 0.014, 0.003, 0, s * 0.28, 0)
    );
    // Low-profile matte metal D-ring cinch buckle on outer wrist edge
    cuffGroup.add(
      this.makeBox(0.005, 0.015, 0.0085, m.anodizedDark, s * 0.037, 0.014, -0.006, 0, s * 0.28, 0)
    );

    // Muscular organically creased stealth MultiCam-Black combat sleeve
    const sleeveGeo = this.trackGeo(createSculptedSleeveGeometry(opts.forearmLen));
    const sleeveMesh = new THREE.Mesh(sleeveGeo, m.sleeveFabric);
    sleeveMesh.position.set(0, 0.022, 0);
    cuffGroup.add(sleeveMesh);

    handGroup.add(cuffGroup);
    return handGroup;
  }

  // ===========================================================================
  // WEAPON 1: M4A1 SOPMOD Block II Tactical Carbine (Sleek Beveled EXPS3 + PBR Metals)
  // ===========================================================================
  private buildM4A1(): WeaponModelRig {
    const m = this.matSet;
    const root = new THREE.Group();
    root.name = 'M4A1_SOPMOD';

    // --- 1. Forged Upper Receiver (z = +0.105 to -0.111) ---
    const upperShape = new THREE.Shape();
    upperShape.moveTo(-0.0215, 0.005);
    upperShape.lineTo(0.0215, 0.005);
    upperShape.lineTo(0.0235, 0.038);
    upperShape.lineTo(0.0165, 0.054);
    upperShape.lineTo(-0.0165, 0.054);
    upperShape.lineTo(-0.0235, 0.038);
    upperShape.closePath();

    const upperGeo = this.trackGeo(
      new THREE.ExtrudeGeometry(upperShape, {
        depth: 0.214,
        bevelEnabled: true,
        bevelThickness: 0.0024,
        bevelSize: 0.0018,
        bevelSegments: 2,
      })
    );
    normalizeExtrudeUVs(upperGeo, 12);
    upperGeo.translate(0, 0, -0.11);
    root.add(new THREE.Mesh(upperGeo, m.anodizedAlum));

    // Crisp subtle chamfer highlight lines along upper receiver ridges
    root.add(this.makeBox(0.0018, 0.0018, 0.21, m.edgeWearAccent, -0.023, 0.038, -0.003));
    root.add(this.makeBox(0.0018, 0.0018, 0.21, m.edgeWearAccent, 0.023, 0.038, -0.003));

    // Upper receiver top Picatinny rail spine (sleek profile)
    root.add(this.makeBox(0.0225, 0.0072, 0.212, m.anodizedDark, 0, 0.0575, -0.004));

    // Recessed Ejection Port Cavity + Properly Folded Hinged Dust Cover (with steel hinge rod & spring!) + Brass Deflector + Tucked Forward Assist
    root.add(this.makeBox(0.006, 0.02, 0.072, m.darkCavity, 0.022, 0.032, -0.014));
    // Open dust cover folded cleanly downward flush against right receiver wall (zero sideways bar in ADS!)
    root.add(this.makeBox(0.003, 0.014, 0.072, m.anodizedDark, 0.0238, 0.014, -0.014, 0, 0, -0.14));
    // Steel dust-cover hinge pin & coiled spring
    root.add(
      this.makeCyl(0.0014, 0.0014, 0.076, 8, m.boltChrome, 0.0235, 0.0215, -0.014, Math.PI * 0.5, 0, 0)
    );
    root.add(
      this.makeCyl(0.0024, 0.0024, 0.009, 8, m.gunmetalSteel, 0.0235, 0.0215, -0.014, Math.PI * 0.5, 0, 0)
    );
    // Brass deflector & flush forward assist
    root.add(this.makeBox(0.0075, 0.019, 0.015, m.anodizedAlum, 0.0235, 0.034, 0.032, 0, 0.36, 0));
    root.add(
      this.makeCyl(0.0048, 0.0055, 0.022, 10, m.anodizedAlum, 0.0218, 0.028, 0.068, Math.PI * 0.46, 0, -0.24)
    );
    root.add(
      this.makeCyl(0.0044, 0.0044, 0.007, 10, m.gunmetalSteel, 0.0252, 0.026, 0.078, Math.PI * 0.46, 0, -0.24)
    );

    // Reciprocating Chrome-Steel Bolt Carrier inside ejection port!
    const boltGroup = new THREE.Group();
    boltGroup.position.set(0.0185, 0.032, -0.014);
    boltGroup.add(this.makeBox(0.008, 0.016, 0.064, m.boltChrome, 0, 0, 0));
    boltGroup.add(this.makeBox(0.0092, 0.0048, 0.011, m.anodizedDark, 0.001, 0.001, -0.014));
    boltGroup.add(this.makeBox(0.0092, 0.0048, 0.011, m.anodizedDark, 0.001, 0.001, 0.006));
    root.add(boltGroup);

    // Sleek Tucked Charging Handle (flush at rear upper — zero protruding left lump in ADS!)
    root.add(this.makeBox(0.035, 0.0075, 0.011, m.anodizedDark, 0, 0.045, 0.107));

    // --- 2. Forged Lower Receiver, Laser-Engraved Markings, Hardware & Trigger ---
    root.add(this.makeBox(0.038, 0.034, 0.194, m.anodizedAlum, 0, -0.012, 0.005));
    root.add(this.makeBox(0.041, 0.048, 0.078, m.anodizedAlum, 0, -0.025, -0.056));
    root.add(this.makeBox(0.045, 0.01, 0.084, m.anodizedDark, 0, -0.048, -0.056));

    // Laser-engraved tactical receiver side plate decals (left & right faces, zero z-fighting!)
    const decalGeo = this.trackGeo(new THREE.PlaneGeometry(0.168, 0.032));
    const leftDecal = new THREE.Mesh(decalGeo, m.receiverEngraving);
    leftDecal.position.set(-0.0196, -0.011, 0.002);
    leftDecal.rotation.y = -Math.PI * 0.5;
    leftDecal.renderOrder = 3;
    root.add(leftDecal);

    const rightDecal = new THREE.Mesh(decalGeo, m.receiverEngraving);
    rightDecal.position.set(0.0196, -0.011, 0.002);
    rightDecal.rotation.y = Math.PI * 0.5;
    rightDecal.renderOrder = 3;
    root.add(rightDecal);

    // Chamfered front & rear steel receiver takedown pins + dimpled center detents
    for (const [py, pz] of [
      [-0.002, -0.095],
      [0.002, 0.092],
    ]) {
      root.add(this.makeCyl(0.0044, 0.0044, 0.043, 12, m.gunmetalSteel, 0, py, pz, 0, 0, Math.PI * 0.5));
      root.add(this.makeCyl(0.002, 0.002, 0.045, 10, m.anodizedDark, 0, py, pz, 0, 0, Math.PI * 0.5));
    }

    // Textured Ping-Pong Bolt Catch Paddle (left side -X)
    root.add(this.makeBox(0.0045, 0.022, 0.009, m.gunmetalSteel, -0.0205, 0.003, -0.026));
    root.add(this.makeBox(0.0055, 0.009, 0.014, m.anodizedDark, -0.021, 0.011, -0.026));
    root.add(this.makeBox(0.0052, 0.007, 0.011, m.anodizedDark, -0.021, -0.006, -0.026));

    // Magazine Release Fence & Ribbed Button (right side +X)
    root.add(this.makeBox(0.0042, 0.017, 0.028, m.anodizedAlum, 0.0202, -0.016, -0.036));
    root.add(this.makeBox(0.0056, 0.0095, 0.014, m.gunmetalSteel, 0.0212, -0.016, -0.036));
    root.add(this.makeBox(0.006, 0.0018, 0.012, m.anodizedDark, 0.0214, -0.014, -0.036));
    root.add(this.makeBox(0.006, 0.0018, 0.012, m.anodizedDark, 0.0214, -0.018, -0.036));

    // Animated Fire Selector Lever (rotates when toggling AUTO / SEMI)
    const selectorPivot = new THREE.Group();
    selectorPivot.position.set(-0.0205, -0.01, 0.062);
    selectorPivot.add(this.makeCyl(0.0048, 0.0048, 0.006, 10, m.gunmetalSteel, 0, 0, 0, 0, 0, Math.PI * 0.5));
    selectorPivot.add(this.makeBox(0.0048, 0.0058, 0.018, m.gunmetalSteel, -0.002, 0, -0.009));
    selectorPivot.rotation.x = 0.65;
    root.add(selectorPivot);

    // Enhanced Curved Trigger Guard & Machined Trigger Blade
    root.add(this.makeBox(0.015, 0.0055, 0.062, m.anodizedDark, 0, -0.052, 0.012, 0.08, 0, 0));
    root.add(this.makeBox(0.015, 0.022, 0.0055, m.anodizedDark, 0, -0.04, -0.018));
    root.add(this.makeBox(0.0058, 0.025, 0.0075, m.gunmetalSteel, 0, -0.036, 0.018, 0.24, 0, 0));

    // --- 3. Sculpted Stippled Pistol Grip ---
    const gripShape = new THREE.Shape();
    gripShape.moveTo(0.05, -0.024);
    gripShape.lineTo(0.098, -0.024);
    gripShape.lineTo(0.126, -0.128);
    gripShape.lineTo(0.078, -0.134);
    gripShape.lineTo(0.052, -0.052);
    gripShape.closePath();
    const gripMesh = this.makeExtruded(gripShape, 0.031, 0.003, 0.003, m.polymerBlack, true);
    gripMesh.rotation.y = -Math.PI * 0.5;
    root.add(gripMesh);
    root.add(this.makeBox(0.034, 0.009, 0.05, m.polymerFde, 0, -0.133, 0.102, 0.14, 0, 0));

    // --- 4. Buffer Tube, Castle Nut & Darkened Charcoal SOPMOD Buttstock (culled in ADS so stock never photobombs!) ---
    const stockGroup = new THREE.Group();
    stockGroup.add(this.makeCyl(0.0195, 0.0195, 0.016, 12, m.anodizedDark, 0, 0.014, 0.114, Math.PI * 0.5, 0, 0));
    stockGroup.add(this.makeCyl(0.015, 0.015, 0.165, 14, m.anodizedDark, 0, 0.014, 0.2, Math.PI * 0.5, 0, 0));
    stockGroup.add(this.makeBox(0.042, 0.042, 0.135, m.polymerBlack, 0, 0.008, 0.235));
    stockGroup.add(this.makeBox(0.044, 0.024, 0.115, m.polymerBlack, 0, 0.016, 0.24));
    stockGroup.add(this.makeBox(0.034, 0.068, 0.095, m.polymerBlack, 0, -0.024, 0.258, -0.16, 0, 0));
    root.add(stockGroup);

    // --- 5. Free-Float M-LOK / Quad Tactical Handguard (z = -0.112 to -0.398) ---
    root.add(this.makeCyl(0.0235, 0.0235, 0.024, 12, m.anodizedDark, 0, 0.024, -0.122, Math.PI * 0.5, 0, 0));
    root.add(this.makeCyl(0.0185, 0.0185, 0.278, 8, m.darkCavity, 0, 0.024, -0.26, Math.PI * 0.5, Math.PI / 8, 0));
    root.add(this.makeBox(0.024, 0.013, 0.282, m.anodizedAlum, 0, 0.0545, -0.26));
    root.add(this.makeBox(0.023, 0.012, 0.282, m.anodizedAlum, 0, -0.007, -0.26));
    root.add(this.makeBox(0.0105, 0.025, 0.282, m.anodizedAlum, -0.0215, 0.024, -0.26));
    root.add(this.makeBox(0.0105, 0.025, 0.282, m.anodizedAlum, 0.0215, 0.024, -0.26));
    const diagOffsets: [number, number, number][] = [
      [-0.0168, 0.043, Math.PI * 0.25],
      [0.0168, 0.043, -Math.PI * 0.25],
      [-0.0168, 0.005, -Math.PI * 0.25],
      [0.0168, 0.005, Math.PI * 0.25],
    ];
    for (const [dx, dy, rz] of diagOffsets) {
      root.add(this.makeBox(0.0078, 0.0135, 0.28, m.anodizedDark, dx, dy, -0.26, 0, 0, rz));
    }
    // Handguard cooling vent ring ribs + crisp edge-wear accent
    for (let i = 0; i < 6; i++) {
      const vz = -0.155 - i * 0.043;
      root.add(this.makeBox(0.049, 0.0085, 0.01, m.anodizedDark, 0, 0.024, vz));
    }
    // Flush Slim Side Rail Panels (strictly |x| <= 0.023 — clean symmetrical ADS profile!)
    root.add(this.makeBox(0.0028, 0.018, 0.142, m.polymerBlack, -0.0216, 0.024, -0.26));
    root.add(this.makeBox(0.0028, 0.018, 0.142, m.polymerBlack, 0.0216, 0.024, -0.26));
    root.add(this.makeBox(0.0032, 0.009, 0.124, m.polymerFde, -0.0218, 0.024, -0.26));
    root.add(this.makeBox(0.0032, 0.009, 0.124, m.polymerFde, 0.0218, 0.024, -0.26));
    for (let i = 0; i < 7; i++) {
      const rz = -0.2 - i * 0.0195;
      root.add(this.makeBox(0.0036, 0.015, 0.0042, m.anodizedDark, -0.0219, 0.024, rz));
      root.add(this.makeBox(0.0036, 0.015, 0.0042, m.anodizedDark, 0.0219, 0.024, rz));
    }

    // --- 6. Low-Profile Top Picatinny Rail Lugs (cleanly ends at z <= 0.072 so ADS stays sleek!) ---
    const lugGeo = this.trackGeo(new THREE.BoxGeometry(0.024, 0.003, 0.0068));
    const lugCount = 27;
    const lugInst = new THREE.InstancedMesh(lugGeo, m.anodizedAlum, lugCount);
    const lugMat4 = new THREE.Matrix4();
    for (let i = 0; i < lugCount; i++) {
      const lz = 0.068 - i * 0.0172;
      lugMat4.makeTranslation(0, 0.0622, lz);
      lugInst.setMatrixAt(i, lugMat4);
    }
    lugInst.instanceMatrix.needsUpdate = true;
    root.add(lugInst);

    // Sleek folded backup front sight at handguard tip
    root.add(this.makeBox(0.022, 0.009, 0.022, m.anodizedDark, 0, 0.066, -0.386));

    // --- 7. Fluted Steel Barrel, Gas Block & Ported Tactical Compensator ---
    root.add(
      this.makeCyl(0.0094, 0.0102, 0.4, 16, m.gunmetalSteel, 0, 0.024, -0.308, Math.PI * 0.5, 0, 0)
    );
    root.add(this.makeCyl(0.0028, 0.0028, 0.28, 8, m.boltChrome, 0, 0.043, -0.252, Math.PI * 0.5, 0, 0));
    root.add(this.makeBox(0.021, 0.027, 0.026, m.anodizedDark, 0, 0.032, -0.408));

    // SOCOM Ported Compensator with Heat-Blued / Carbon-Fouled Muzzle Tip (z = -0.49 to -0.585)
    root.add(
      this.makeCyl(0.014, 0.013, 0.02, 14, m.anodizedDark, 0, 0.024, -0.496, Math.PI * 0.5, 0, 0)
    );
    root.add(
      this.makeCyl(0.0155, 0.0155, 0.082, 16, m.heatBluedSteel, 0, 0.024, -0.544, -Math.PI * 0.5, 0, 0)
    );
    for (let i = 0; i < 3; i++) {
      const pz = -0.52 - i * 0.02;
      root.add(this.makeBox(0.033, 0.01, 0.0085, m.darkCavity, 0, 0.024, pz));
      root.add(this.makeBox(0.0075, 0.011, 0.0068, m.darkCavity, 0, 0.0345, pz));
    }
    root.add(
      this.makeCyl(0.0128, 0.015, 0.009, 14, m.darkCavity, 0, 0.024, -0.584, Math.PI * 0.5, 0, 0)
    );
    root.add(
      this.makeCyl(0.0065, 0.0065, 0.005, 12, m.darkCavity, 0, 0.024, -0.587, Math.PI * 0.5, 0, 0)
    );

    // --- 8. Symmetrical Low-Profile AN/PEQ-15 Tactical Laser Module (zero brown protrusion in ADS!) ---
    const peqGroup = new THREE.Group();
    peqGroup.position.set(0, 0.066, -0.332);
    peqGroup.add(this.makeBox(0.03, 0.012, 0.072, m.anodizedDark, 0, 0, 0));
    peqGroup.add(this.makeBox(0.022, 0.003, 0.048, m.polymerFde, 0, 0.0064, -0.004));
    peqGroup.add(this.makeBox(0.024, 0.0045, 0.052, m.polymerBlack, 0, -0.007, 0));
    peqGroup.add(this.makeCyl(0.005, 0.0056, 0.0045, 10, m.polymerBlack, 0.006, 0.0078, 0.014));
    peqGroup.add(this.makeCyl(0.0048, 0.0048, 0.011, 12, m.anodizedDark, -0.0075, 0, -0.038, Math.PI * 0.5, 0, 0));
    peqGroup.add(this.makeCyl(0.0042, 0.0042, 0.011, 12, m.anodizedDark, 0.0085, 0.0005, -0.038, Math.PI * 0.5, 0, 0));
    peqGroup.add(this.makeCyl(0.0024, 0.0024, 0.004, 10, m.laserEmitterGlow, 0.0085, 0.0005, -0.044, Math.PI * 0.5, 0, 0));

    // Slender green laser thread aligned straight parallel along -Z (never pokes into ADS holo glass!)
    const laserBeamGroup = new THREE.Group();
    laserBeamGroup.position.set(0.0085, 0.0005, -0.045);
    const beamLen = 2.2;
    const beamGeoA = this.trackGeo(new THREE.PlaneGeometry(0.0028, beamLen));
    beamGeoA.rotateX(Math.PI * 0.5);
    beamGeoA.translate(0, 0, -beamLen * 0.5);
    const beamMeshA = new THREE.Mesh(beamGeoA, m.laserBeamMat);
    const beamMeshB = new THREE.Mesh(beamGeoA, m.laserBeamMat);
    beamMeshB.rotation.z = Math.PI * 0.5;
    laserBeamGroup.add(beamMeshA, beamMeshB);
    peqGroup.add(laserBeamGroup);
    root.add(peqGroup);

    // --- 9. Sleek Authentic Beveled EOTech EXPS3 Holographic Optic ---
    // Centered mathematically so reticle sits at exact local (0, M4_RETICLE_Y, M4_RETICLE_Z)
    const opticGroup = new THREE.Group();
    opticGroup.position.set(0, 0.064, M4_RETICLE_Z);

    // Compact low-profile QD base (strictly flush |x| <= 0.0235, ZERO protruding side lumps!)
    opticGroup.add(this.makeBox(0.03, 0.012, 0.08, m.anodizedDark, 0, 0.006, -0.006));
    opticGroup.add(this.makeBox(0.0026, 0.005, 0.02, m.anodizedDark, -0.016, 0.006, -0.004));
    // Front transverse battery compartment housing & flush battery cap (|x| <= 0.021)
    opticGroup.add(this.makeBox(0.036, 0.017, 0.026, m.opticHoodMat, 0, 0.0125, -0.031));
    opticGroup.add(this.makeCyl(0.0068, 0.0068, 0.014, 12, m.anodizedDark, 0.014, 0.013, -0.031, 0, 0, Math.PI * 0.5));
    // Rear brightness control rubber pad
    opticGroup.add(this.makeBox(0.026, 0.01, 0.009, m.polymerBlack, 0, 0.01, 0.035));

    // Sleek Beveled EXPS3 Outer Protective U-Arch Hood (ExtrudeGeometry with authentic thin 3.8mm walls!)
    // opticGroup is at y = 0.064, so local winCenterLocalY = 0.104 - 0.064 = 0.040
    const winCenterLocalY = M4_RETICLE_Y - 0.064; // = 0.040
    const hoodDepth = 0.048;
    const hoodZ = 0.005;

    const uArch = new THREE.Shape();
    // Outer U-arch contour (clockwise from bottom-left -> arched top shoulders -> bottom-right)
    uArch.moveTo(-0.0242, 0.018);
    uArch.lineTo(-0.0242, 0.056);
    uArch.quadraticCurveTo(-0.0242, 0.0648, -0.0148, 0.0648);
    uArch.lineTo(0.0148, 0.0648);
    uArch.quadraticCurveTo(0.0242, 0.0648, 0.0242, 0.056);
    uArch.lineTo(0.0242, 0.018);
    // Step inward by sleek 3.8mm wall thickness to trace inner U-arch aperture
    uArch.lineTo(0.0204, 0.018);
    uArch.lineTo(0.0204, 0.0542);
    uArch.quadraticCurveTo(0.0204, 0.061, 0.0132, 0.061);
    uArch.lineTo(-0.0132, 0.061);
    uArch.quadraticCurveTo(-0.0204, 0.061, -0.0204, 0.0542);
    uArch.lineTo(-0.0204, 0.018);
    uArch.closePath();

    const hoodMesh = this.makeExtruded(uArch, hoodDepth, 0.0011, 0.0009, m.opticHoodMat, true);
    hoodMesh.position.set(0, 0, hoodZ);
    opticGroup.add(hoodMesh);

    // Subtle metallic top ridge edge highlight on EOTech hood arch
    opticGroup.add(this.makeBox(0.028, 0.0014, hoodDepth - 0.006, m.edgeWearAccent, 0, 0.0656, hoodZ));

    // Recessed Thin Dark Inner Optical Frame (1.8mm walls framing clear window)
    const innerFrame = new THREE.Shape();
    innerFrame.moveTo(-0.0202, 0.0195);
    innerFrame.lineTo(-0.0202, 0.0598);
    innerFrame.lineTo(0.0202, 0.0598);
    innerFrame.lineTo(0.0202, 0.0195);
    innerFrame.closePath();

    const innerHole = new THREE.Path();
    innerHole.moveTo(-0.0184, 0.0218);
    innerHole.lineTo(0.0184, 0.0218);
    innerHole.lineTo(0.0184, 0.058);
    innerHole.lineTo(-0.0184, 0.058);
    innerHole.closePath();
    innerFrame.holes.push(innerHole);

    const innerFrameMesh = this.makeExtruded(innerFrame, 0.038, 0.0004, 0.0004, m.anodizedDark, true);
    innerFrameMesh.position.set(0, 0, hoodZ);
    opticGroup.add(innerFrameMesh);

    // Authentic Right-Side Brass-Slotted Windage & Elevation Adjustment Turrets (flush against hood wall)
    for (const tz of [-0.004, 0.014]) {
      opticGroup.add(
        this.makeCyl(0.0032, 0.0032, 0.0022, 12, m.anodizedDark, 0.0244, 0.036, tz, 0, 0, Math.PI * 0.5)
      );
      opticGroup.add(
        this.makeBox(0.001, 0.004, 0.001, m.brassAccent, 0.0254, 0.036, tz, 0.65, 0, 0)
      );
    }

    // Subtle Cyan-Emerald Anti-Reflective Glass Window
    const lensMesh = new THREE.Mesh(this.trackGeo(new THREE.PlaneGeometry(0.0365, 0.0355)), m.opticLens);
    lensMesh.position.set(0, winCenterLocalY, hoodZ - 0.007);
    opticGroup.add(lensMesh);

    // Razor-Sharp Hairline Holographic Reticle (0.022 × 0.022) dead-center at (0, M4_RETICLE_Y, M4_RETICLE_Z)
    const reticleMesh = new THREE.Mesh(
      this.trackGeo(new THREE.PlaneGeometry(0.022, 0.022)),
      m.holoReticle
    );
    reticleMesh.position.set(0, winCenterLocalY, 0);
    reticleMesh.renderOrder = 10;
    opticGroup.add(reticleMesh);
    root.add(opticGroup);

    // --- 10. Curved 30-Round Polymer PMAG Magazine (in magGroup) ---
    const magGroup = new THREE.Group();
    const magRestPos = new THREE.Vector3(0, -0.045, -0.056);
    magGroup.position.copy(magRestPos);

    const magShape = new THREE.Shape();
    magShape.moveTo(-0.031, 0.024);
    magShape.lineTo(0.031, 0.024);
    magShape.lineTo(0.026, -0.058);
    magShape.lineTo(0.011, -0.142);
    magShape.lineTo(-0.049, -0.132);
    magShape.lineTo(-0.034, -0.052);
    magShape.closePath();

    const magBody = this.makeExtruded(magShape, 0.025, 0.0022, 0.0022, m.polymerBlack, true);
    magBody.rotation.y = -Math.PI * 0.5;
    magGroup.add(magBody);

    for (let i = 0; i < 4; i++) {
      const ry = -0.028 - i * 0.026;
      const rz = -i * 0.005;
      magGroup.add(this.makeBox(0.029, 0.006, 0.058, m.polymerBlack, 0, ry, rz, 0.14, 0, 0));
    }
    // Translucent Smoked PMAG Witness Window showing 5 Stacked Brass 5.56 Cartridges + Copper Tips + Orange Follower
    magGroup.add(this.makeBox(0.0265, 0.052, 0.017, m.darkCavity, 0, -0.074, -0.006, 0.14, 0, 0));
    for (let c = 0; c < 5; c++) {
      const cy = -0.055 - c * 0.0082;
      const cz = -0.003 - c * 0.0012;
      // Brass 5.56 casing gleaming subtly inside window
      magGroup.add(
        this.makeCyl(0.0026, 0.0028, 0.0274, 8, m.brassAccent, 0, cy, cz + 0.0025, 0, 0, Math.PI * 0.5)
      );
      // Copper-jacketed bullet nose ahead of brass case
      magGroup.add(
        this.makeCyl(0.0021, 0.0025, 0.0272, 8, m.copperTip, 0, cy - 0.0005, cz - 0.0035, 0, 0, Math.PI * 0.5)
      );
    }
    // Safety-orange follower indicator bar at bottom of cartridge stack
    magGroup.add(this.makeBox(0.0276, 0.0045, 0.012, m.orangeFollower, 0, -0.095, -0.009, 0.14, 0, 0));
    // Translucent smoked window cover pane on both sides of PMAG
    const winPaneGeo = this.trackGeo(new THREE.PlaneGeometry(0.016, 0.05));
    const winLeft = new THREE.Mesh(winPaneGeo, m.pmagWindow);
    winLeft.position.set(-0.0144, -0.074, -0.006);
    winLeft.rotation.set(0.14, -Math.PI * 0.5, 0);
    const winRight = new THREE.Mesh(winPaneGeo, m.pmagWindow);
    winRight.position.set(0.0144, -0.074, -0.006);
    winRight.rotation.set(0.14, Math.PI * 0.5, 0);
    magGroup.add(winLeft, winRight);

    // Flared PMAG Floorplate Bumper
    magGroup.add(this.makeBox(0.03, 0.011, 0.064, m.polymerBlack, 0, -0.142, -0.018, 0.16, 0, 0));
    root.add(magGroup);

    // --- 11. Sleek Matte-Black Angled Stubby Vertical Foregrip (zero bright brown protrusion!) ---
    root.add(this.makeBox(0.024, 0.011, 0.044, m.polymerBlack, 0, -0.015, -0.26));
    root.add(this.makeBox(0.023, 0.074, 0.031, m.polymerBlack, 0, -0.053, -0.264, -0.14, 0, 0));
    root.add(this.makeBox(0.024, 0.009, 0.034, m.anodizedDark, 0, -0.091, -0.269, -0.14, 0, 0));

    // --- 12. Sculpted Gloved Hands & Matte MultiCam-Black Folded Sleeves ---
    // Right trigger hand on pistol grip
    const rightHand = this.buildTacticalGlovedHand({
      side: 'right',
      palmPos: [0.023, -0.076, 0.088],
      palmRot: [0.2, -0.12, -0.08],
      forearmDir: [0.42, -0.42, 0.8],
      forearmLen: 0.36,
      triggerFinger: true,
    });
    root.add(rightHand);

    // Left support hand seated cleanly on foregrip in hipfire; smoothly tucks down in ADS so ZERO sleeve cylinder protrudes below EOTech!
    const leftHandRestPos = new THREE.Vector3(-0.016, -0.068, -0.264);
    const leftHandRestRotZ = 0.16;
    const leftHand = this.buildTacticalGlovedHand({
      side: 'left',
      palmPos: [leftHandRestPos.x, leftHandRestPos.y, leftHandRestPos.z],
      palmRot: [0.08, 0.14, leftHandRestRotZ],
      forearmDir: [-0.86, -0.42, 0.38],
      forearmLen: 0.48,
      supportGrip: true,
    });
    root.add(leftHand);

    // --- 13. Exact Muzzle & Shell Ejection Anchors ---
    const muzzleAnchor = new THREE.Object3D();
    muzzleAnchor.position.set(0, 0.024, -0.59);
    root.add(muzzleAnchor);

    const ejectionAnchor = new THREE.Object3D();
    ejectionAnchor.position.set(0.034, 0.033, -0.012);
    root.add(ejectionAnchor);

    return {
      root,
      magGroup,
      magRestPos,
      magEjectAxis: new THREE.Vector3(0, -1, -0.16).normalize(),
      boltOrSlideGroup: boltGroup,
      boltRestZ: -0.014,
      boltTravelZ: 0.044,
      locksBackOnEmpty: false,
      stockGroup,
      leftHandGroup: leftHand,
      leftHandRestPos,
      leftHandRestRotZ,
      tuckLeftHandInAds: true,
      selectorMesh: selectorPivot,
      laserBeam: laserBeamGroup,
      muzzleAnchor,
      ejectionAnchor,
      ejectionLocalDir: new THREE.Vector3(0.86, 0.44, 0.24).normalize(),
    };
  }

  // ===========================================================================
  // WEAPON 2: M19 TACTICAL Sidearm (PBR Gunmetal Slide + 3-Dot Tritium + Capsule Hands)
  // ===========================================================================
  private buildM19(): WeaponModelRig {
    const m = this.matSet;
    const root = new THREE.Group();
    root.name = 'M19_TACTICAL';

    // --- 1. Reciprocating Machined Slide Group ---
    const slideGroup = new THREE.Group();
    slideGroup.position.set(0, 0, 0);

    const slideShape = new THREE.Shape();
    slideShape.moveTo(-0.017, 0.018);
    slideShape.lineTo(0.017, 0.018);
    slideShape.lineTo(0.017, 0.046);
    slideShape.lineTo(0.012, 0.056);
    slideShape.lineTo(-0.012, 0.056);
    slideShape.lineTo(-0.017, 0.046);
    slideShape.closePath();

    const rearSlideGeo = this.trackGeo(
      new THREE.ExtrudeGeometry(slideShape, {
        depth: 0.062,
        bevelEnabled: true,
        bevelThickness: 0.0015,
        bevelSize: 0.0012,
        bevelSegments: 2,
      })
    );
    normalizeExtrudeUVs(rearSlideGeo, 12);
    rearSlideGeo.translate(0, 0, -0.002);
    slideGroup.add(new THREE.Mesh(rearSlideGeo, m.anodizedAlum));

    const frontSlideGeo = this.trackGeo(
      new THREE.ExtrudeGeometry(slideShape, {
        depth: 0.16,
        bevelEnabled: true,
        bevelThickness: 0.0015,
        bevelSize: 0.0012,
        bevelSegments: 2,
      })
    );
    normalizeExtrudeUVs(frontSlideGeo, 12);
    frontSlideGeo.translate(0, 0, -0.214);
    slideGroup.add(new THREE.Mesh(frontSlideGeo, m.anodizedAlum));

    // Slide top chamfer edge highlights + machined chamfered slide lightning cuts revealing brushed steel barrel!
    slideGroup.add(this.makeBox(0.0016, 0.0016, 0.156, m.edgeWearAccent, -0.012, 0.056, -0.134));
    slideGroup.add(this.makeBox(0.0016, 0.0016, 0.156, m.edgeWearAccent, 0.012, 0.056, -0.134));
    // Machined front top-bevel lightning ports (dark recessed bevel rim + gleaming steel barrel peek!)
    for (const lz of [-0.118, -0.168]) {
      slideGroup.add(this.makeBox(0.014, 0.0028, 0.026, m.darkCavity, 0, 0.0562, lz));
      slideGroup.add(this.makeBox(0.009, 0.0032, 0.02, m.boltChrome, 0, 0.0558, lz));
      // Side bevel weight-reduction windows left & right
      slideGroup.add(this.makeBox(0.003, 0.009, 0.024, m.darkCavity, -0.0168, 0.044, lz, 0, 0, 0.38));
      slideGroup.add(this.makeBox(0.003, 0.009, 0.024, m.darkCavity, 0.0168, 0.044, lz, 0, 0, -0.38));
      slideGroup.add(this.makeBox(0.0034, 0.0055, 0.018, m.gunmetalSteel, -0.0165, 0.044, lz, 0, 0, 0.38));
      slideGroup.add(this.makeBox(0.0034, 0.0055, 0.018, m.gunmetalSteel, 0.0165, 0.044, lz, 0, 0, -0.38));
    }

    slideGroup.add(this.makeBox(0.006, 0.036, 0.054, m.anodizedAlum, -0.0145, 0.036, -0.027));
    slideGroup.add(this.makeBox(0.005, 0.012, 0.054, m.anodizedAlum, 0.0148, 0.024, -0.027));
    slideGroup.add(this.makeBox(0.004, 0.007, 0.026, m.gunmetalSteel, 0.0165, 0.041, 0.006));
    slideGroup.add(this.makeBox(0.022, 0.024, 0.005, m.anodizedDark, 0, 0.036, 0.0615));

    // Instanced Front & Rear Slide Serrations
    const serrGeo = this.trackGeo(new THREE.BoxGeometry(0.037, 0.023, 0.0032));
    const serrInst = new THREE.InstancedMesh(serrGeo, m.anodizedDark, 12);
    const serrMat = new THREE.Matrix4();
    const serrQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.16, 0, 0));
    const serrScale = new THREE.Vector3(1, 1, 1);
    const serrPos = new THREE.Vector3();
    for (let i = 0; i < 7; i++) {
      serrPos.set(0, 0.034, 0.046 - i * 0.0072);
      serrMat.compose(serrPos, serrQuat, serrScale);
      serrInst.setMatrixAt(i, serrMat);
    }
    for (let i = 0; i < 5; i++) {
      serrPos.set(0, 0.034, -0.158 - i * 0.0075);
      serrMat.compose(serrPos, serrQuat, serrScale);
      serrInst.setMatrixAt(7 + i, serrMat);
    }
    serrInst.instanceMatrix.needsUpdate = true;
    slideGroup.add(serrInst);

    // --- 2. Glowing Green 3-Dot Tritium Iron Sights (EXACT ADS alignment at y = M19_SIGHT_Y) ---
    slideGroup.add(this.makeBox(0.032, 0.0035, 0.012, m.anodizedDark, 0, 0.0575, 0.044));
    slideGroup.add(this.makeBox(0.0095, 0.0115, 0.01, m.anodizedDark, -0.0115, 0.063, 0.044));
    slideGroup.add(this.makeBox(0.0095, 0.0115, 0.01, m.anodizedDark, 0.0115, 0.063, 0.044));
    slideGroup.add(
      this.makeCyl(0.0021, 0.0021, 0.0025, 10, m.tritiumGlow, -0.0115, M19_SIGHT_Y, 0.049, Math.PI * 0.5, 0, 0)
    );
    slideGroup.add(
      this.makeCyl(0.0021, 0.0021, 0.0025, 10, m.tritiumGlow, 0.0115, M19_SIGHT_Y, 0.049, Math.PI * 0.5, 0, 0)
    );

    slideGroup.add(this.makeBox(0.0052, 0.0125, 0.012, m.anodizedDark, 0, 0.0625, -0.204));
    slideGroup.add(
      this.makeCyl(0.0023, 0.0023, 0.0028, 10, m.tritiumGlow, 0, M19_SIGHT_Y, -0.198, Math.PI * 0.5, 0, 0)
    );

    root.add(slideGroup);

    // --- 3. Exposed Brushed Stainless Barrel Hood + Crimson Loaded-Chamber Indicator + Threaded Muzzle ---
    root.add(this.makeBox(0.023, 0.024, 0.056, m.boltChrome, 0, 0.041, -0.027));
    // Tiny vivid crimson loaded-chamber indicator bar peeking at rear top edge of ejection port
    root.add(this.makeBox(0.0048, 0.0032, 0.011, m.crimsonIndicator, 0, 0.054, -0.004));
    root.add(
      this.makeCyl(0.0085, 0.0085, 0.215, 14, m.gunmetalSteel, 0, 0.038, -0.125, Math.PI * 0.5, 0, 0)
    );
    root.add(
      this.makeCyl(0.0102, 0.0102, 0.022, 14, m.heatBluedSteel, 0, 0.038, -0.229, -Math.PI * 0.5, 0, 0)
    );
    root.add(
      this.makeCyl(0.0058, 0.0058, 0.005, 12, m.darkCavity, 0, 0.038, -0.24, Math.PI * 0.5, 0, 0)
    );
    root.add(
      this.makeCyl(0.0046, 0.0046, 0.145, 10, m.boltChrome, 0, 0.021, -0.142, Math.PI * 0.5, 0, 0)
    );

    // --- 4. Ergonomic Polymer Lower Frame, Sculpted Beavertail Tang, Controls & Weapon Light ---
    root.add(this.makeBox(0.033, 0.022, 0.258, m.polymerBlack, 0, 0.008, -0.072));
    // Sculpted upward-swept high beavertail grip tang protecting right thumb web
    root.add(this.makeBox(0.024, 0.011, 0.032, m.polymerBlack, 0, 0.014, 0.066, -0.22, 0, 0));
    root.add(this.makeCapsule(0.0055, 0.014, m.polymerBlack, 0, 0.016, 0.08, 0, 0, Math.PI * 0.5));
    const pGripShape = new THREE.Shape();
    pGripShape.moveTo(0.058, 0.015);
    pGripShape.lineTo(0.002, 0.015);
    pGripShape.lineTo(-0.014, -0.002);
    pGripShape.lineTo(0.006, -0.118);
    pGripShape.lineTo(0.068, -0.128);
    pGripShape.lineTo(0.078, -0.004);
    pGripShape.closePath();
    const pGripMesh = this.makeExtruded(pGripShape, 0.03, 0.0025, 0.0025, m.polymerBlack, true);
    pGripMesh.rotation.y = -Math.PI * 0.5;
    root.add(pGripMesh);

    root.add(this.makeBox(0.031, 0.095, 0.014, m.polymerFde, 0, -0.058, 0.072, -0.16, 0, 0));
    root.add(this.makeBox(0.039, 0.013, 0.068, m.anodizedDark, 0, -0.124, 0.036, 0.14, 0, 0));

    // Undercut trigger guard & dual-piece safety blade trigger
    root.add(this.makeBox(0.015, 0.006, 0.064, m.polymerBlack, 0, -0.034, -0.048));
    root.add(this.makeBox(0.015, 0.036, 0.007, m.polymerBlack, 0, -0.016, -0.078, -0.18, 0, 0));
    root.add(this.makeBox(0.0065, 0.024, 0.008, m.anodizedDark, 0, -0.014, -0.034, 0.25, 0, 0));
    root.add(this.makeBox(0.0026, 0.019, 0.005, m.gunmetalSteel, 0, -0.015, -0.038, 0.22, 0, 0));

    // Slide stop lever, takedown lever & beveled textured magazine release button
    root.add(this.makeBox(0.005, 0.007, 0.034, m.gunmetalSteel, -0.019, 0.016, -0.022));
    root.add(this.makeBox(0.006, 0.009, 0.016, m.gunmetalSteel, -0.019, 0.012, -0.072));
    root.add(this.makeBox(0.0055, 0.012, 0.013, m.anodizedDark, -0.0185, -0.014, 0.006));
    root.add(this.makeBox(0.0062, 0.0022, 0.011, m.gunmetalSteel, -0.0188, -0.0115, 0.006));
    root.add(this.makeBox(0.0062, 0.0022, 0.011, m.gunmetalSteel, -0.0188, -0.0165, 0.006));

    // Underbarrel Compact Tactical Weapon Light
    const lightGroup = new THREE.Group();
    lightGroup.position.set(0, -0.015, -0.152);
    lightGroup.add(this.makeBox(0.034, 0.022, 0.078, m.anodizedDark, 0, 0, 0.006));
    lightGroup.add(this.makeCyl(0.0155, 0.0145, 0.034, 14, m.anodizedAlum, 0, -0.001, -0.048, Math.PI * 0.5, 0, 0));
    lightGroup.add(this.makeCyl(0.0125, 0.0125, 0.004, 14, m.flashlightLens, 0, -0.001, -0.065, Math.PI * 0.5, 0, 0));
    lightGroup.add(this.makeBox(0.038, 0.009, 0.016, m.polymerBlack, 0, 0.002, 0.05));
    root.add(lightGroup);

    // --- 5. Detachable Pistol Magazine ---
    const magGroup = new THREE.Group();
    const magRestPos = new THREE.Vector3(0, -0.132, 0.038);
    magGroup.position.copy(magRestPos);
    magGroup.add(this.makeBox(0.022, 0.115, 0.042, m.gunmetalSteel, 0, 0.064, -0.012, 0.17, 0, 0));
    magGroup.add(this.makeBox(0.033, 0.02, 0.062, m.polymerFde, 0, 0.002, 0.002, 0.15, 0, 0));
    root.add(magGroup);

    // --- 6. Two-Handed Gloved Pistol Grip with Sculpted Matte Sleeves ---
    const rightHand = this.buildTacticalGlovedHand({
      side: 'right',
      palmPos: [0.022, -0.056, 0.044],
      palmRot: [0.22, -0.16, -0.06],
      forearmDir: [0.46, -0.44, 0.78],
      forearmLen: 0.44,
      triggerFinger: true,
    });
    root.add(rightHand);

    const leftHand = this.buildTacticalGlovedHand({
      side: 'left',
      palmPos: [-0.022, -0.06, 0.018],
      palmRot: [0.14, 0.22, 0.14],
      forearmDir: [-0.62, -0.44, 0.65],
      forearmLen: 0.44,
      supportGrip: true,
    });
    root.add(leftHand);

    const muzzleAnchor = new THREE.Object3D();
    muzzleAnchor.position.set(0, 0.038, -0.245);
    root.add(muzzleAnchor);

    const ejectionAnchor = new THREE.Object3D();
    ejectionAnchor.position.set(0.026, 0.046, -0.024);
    root.add(ejectionAnchor);

    return {
      root,
      magGroup,
      magRestPos,
      magEjectAxis: new THREE.Vector3(0, -1, 0.18).normalize(),
      boltOrSlideGroup: slideGroup,
      boltRestZ: 0,
      boltTravelZ: 0.042,
      locksBackOnEmpty: true,
      muzzleAnchor,
      ejectionAnchor,
      ejectionLocalDir: new THREE.Vector3(0.78, 0.56, 0.24).normalize(),
    };
  }

  // ===========================================================================
  // PUBLIC CONTROLS API
  // ===========================================================================
  public setTriggerDown(down: boolean): void {
    if (!down) {
      this.semiConsumed = false;
      this.dryFirePlayed = false;
    }
    this.triggerDown = down;
  }

  public setADS(ads: boolean): void {
    this.adsRequested = ads;
  }

  public triggerReload(): void {
    if (this.isReloading || this.isSwitching) return;
    const cfg = WEAPON_CONFIGS[this.activeWeapon];
    const state = this.ammoState[this.activeWeapon];
    if (state.ammoInMag >= cfg.magSize || state.ammoReserve <= 0) return;

    this.isReloading = true;
    this.reloadTimer = 0;
    this.reloadStageMagOut = false;
    this.reloadStageMagIn = false;
    this.reloadStageBolt = false;
  }

  public switchWeapon(id: WeaponId): void {
    if (id === this.activeWeapon && !this.isSwitching) return;
    if (this.isSwitching && this.pendingWeapon === id) return;

    this.cancelReload();

    this.pendingWeapon = id;
    this.isSwitching = true;
    this.switchTimer = 0;
    this.switchSwapped = false;
  }

  public toggleFireMode(): void {
    const cfg = WEAPON_CONFIGS[this.activeWeapon];
    if (!cfg.canToggleFireMode) return;
    const state = this.ammoState[this.activeWeapon];
    state.fireMode = state.fireMode === 'AUTO' ? 'SEMI' : 'AUTO';

    const rig = this.rigs[this.activeWeapon];
    if (rig.selectorMesh) {
      rig.selectorMesh.rotation.x = state.fireMode === 'AUTO' ? 0.65 : 0.1;
    }
  }

  public addLookDelta(dx: number, dy: number): void {
    const scale = 1 - 0.82 * this.adsFactor;
    this.swayX = clamp(this.swayX - dx * 0.00014 * scale, -0.022, 0.022);
    this.swayY = clamp(this.swayY + dy * 0.00012 * scale, -0.018, 0.018);
    this.swayRoll = clamp(this.swayRoll - dx * 0.00055 * scale, -0.085, 0.085);
  }

  public consumeRecoilKick(): { pitch: number; yaw: number } {
    const out = { pitch: this.pendingRecoilPitch, yaw: this.pendingRecoilYaw };
    this.pendingRecoilPitch = 0;
    this.pendingRecoilYaw = 0;
    return out;
  }

  public getHUDState(): WeaponHUDState {
    const cfg = WEAPON_CONFIGS[this.activeWeapon];
    const state = this.ammoState[this.activeWeapon];
    return {
      id: this.activeWeapon,
      name: cfg.name,
      caliber: cfg.caliber,
      fireMode: state.fireMode,
      ammoInMag: state.ammoInMag,
      magSize: cfg.magSize,
      ammoReserve: state.ammoReserve,
      isReloading: this.isReloading,
      reloadProgress: this.isReloading ? clamp(this.reloadTimer / cfg.reloadDuration, 0, 1) : 0,
      adsFactor: this.adsFactor,
      spread: this.currentSpread,
      isSwitching: this.isSwitching,
    };
  }

  public getTargetFOV(baseFov: number): number {
    const cfg = WEAPON_CONFIGS[this.activeWeapon];
    const adsFov = baseFov * cfg.adsFovScale;
    const smoothAds = smoothstep(0, 1, this.adsFactor);
    return lerp(baseFov, adsFov, smoothAds);
  }

  public getMuzzleWorldPosition(out = new THREE.Vector3()): THREE.Vector3 {
    this.viewmodelRoot.updateMatrixWorld(true);
    return this.rigs[this.activeWeapon].muzzleAnchor.getWorldPosition(out);
  }

  public setQAMode(opts: { ads?: number; weapon?: WeaponId; firingPose?: boolean }): void {
    if (opts.weapon && opts.weapon !== this.activeWeapon) {
      this.cancelReload();
      this.isSwitching = false;
      this.pendingWeapon = null;
      this.rigs[this.activeWeapon].root.visible = false;
      this.activeWeapon = opts.weapon;
      this.rigs[this.activeWeapon].root.visible = true;
    }

    if (typeof opts.ads === 'number') {
      const clamped = clamp(opts.ads, 0, 1);
      this.adsFactor = clamped;
      this.adsRequested = clamped > 0.5;
    }

    this.cancelReload();
    this.isSwitching = false;
    this.sprintFactor = 0;
    this.slideFactor = 0;
    this.leanFactor = 0;
    this.breathSteadyFactor = 0;
    this.wasAdsEngaged = this.adsRequested;
    this.swayX = 0;
    this.swayY = 0;
    this.swayRoll = 0;
    this.bobWeight = 0;
    this.bobPhase = 0;
    this.idleTime = 0;
    this.landDip = 0;
    this.landDipVel = 0;

    if (opts.firingPose) {
      const cfg = WEAPON_CONFIGS[this.activeWeapon];
      this.recoilZ = cfg.viewKickZ * 0.72;
      this.recoilPitch = cfg.viewKickPitch * 0.65;
      this.recoilRoll = cfg.viewKickRoll * 0.35;
      this.recoilYaw = 0.004;
      this.boltKick = 0.85;
    } else {
      this.recoilZ = 0;
      this.recoilPitch = 0;
      this.recoilRoll = 0;
      this.recoilYaw = 0;
      this.boltKick = 0;
    }

    this.applyPoseToTransform();
    this.viewmodelRoot.updateMatrixWorld(true);
  }

  public resetAmmo(): void {
    this.cancelReload();
    for (const id of ['m4a1', 'm19'] as WeaponId[]) {
      const cfg = WEAPON_CONFIGS[id];
      this.ammoState[id].ammoInMag = cfg.magSize;
      this.ammoState[id].ammoReserve = cfg.startReserve;
    }
    this.fireCooldown = 0;
    this.boltKick = 0;
    this.applyPoseToTransform();
  }

  private cancelReload(): void {
    if (!this.isReloading) return;
    this.isReloading = false;
    this.reloadTimer = 0;
    const rig = this.rigs[this.activeWeapon];
    rig.magGroup.position.copy(rig.magRestPos);
    rig.magGroup.rotation.set(0, 0, 0);
    rig.magGroup.visible = true;
  }

  // ===========================================================================
  // MAIN FRAME UPDATE (Zero per-frame allocations unless firing a ShotEvent)
  // ===========================================================================
  public update(dt: number, player: PlayerSnapshot, audio: AudioEngine): ShotEvent | null {
    const safeDt = Math.min(dt, 0.05);
    this.idleTime += safeDt;

    if (this.fireCooldown > 0) this.fireCooldown = Math.max(0, this.fireCooldown - safeDt);
    if (this.firePoseHoldTimer > 0) this.firePoseHoldTimer = Math.max(0, this.firePoseHoldTimer - safeDt);

    if (player.isGrounded && !this.wasGrounded) {
      this.landDipVel -= 0.14;
    }
    this.wasGrounded = player.isGrounded;
    const landForce = -110 * this.landDip - 18 * this.landDipVel;
    this.landDipVel += landForce * safeDt;
    this.landDip = clamp(this.landDip + this.landDipVel * safeDt, -0.025, 0.015);

    // --- 1. Weapon Switching Progression ---
    if (this.isSwitching && this.pendingWeapon) {
      const switchDur = WEAPON_CONFIGS[this.pendingWeapon].equipDuration;
      this.switchTimer += safeDt;
      const progress = clamp(this.switchTimer / switchDur, 0, 1);

      if (!this.switchSwapped && progress >= 0.5) {
        this.switchSwapped = true;
        this.rigs[this.activeWeapon].root.visible = false;
        this.activeWeapon = this.pendingWeapon;
        this.rigs[this.activeWeapon].root.visible = true;
        this.currentSpread = WEAPON_CONFIGS[this.activeWeapon].hipSpread;
      }

      if (progress >= 1) {
        this.isSwitching = false;
        this.pendingWeapon = null;
        this.switchTimer = 0;
      }
    }

    const cfg = WEAPON_CONFIGS[this.activeWeapon];
    const state = this.ammoState[this.activeWeapon];
    const rig = this.rigs[this.activeWeapon];

    // --- 2. Staged Reload Progression ---
    if (this.isReloading) {
      this.reloadTimer += safeDt;
      const p = clamp(this.reloadTimer / cfg.reloadDuration, 0, 1);

      if (!this.reloadStageMagOut && p >= cfg.reloadMagOutAt) {
        this.reloadStageMagOut = true;
        audio.playReload('magOut');
      }
      if (!this.reloadStageMagIn && p >= cfg.reloadMagInAt) {
        this.reloadStageMagIn = true;
        audio.playReload('magIn');
        this.recoilPitchVel += 0.35;
      }
      if (!this.reloadStageBolt && p >= cfg.reloadBoltAt) {
        this.reloadStageBolt = true;
        audio.playReload('bolt');
        this.boltKick = 0.7;
        this.recoilZVel -= 0.22;

        const needed = cfg.magSize - state.ammoInMag;
        const transfer = Math.min(needed, state.ammoReserve);
        state.ammoInMag += transfer;
        state.ammoReserve -= transfer;
      }

      if (p >= 1) {
        this.isReloading = false;
        this.reloadTimer = 0;
        rig.magGroup.position.copy(rig.magRestPos);
        rig.magGroup.rotation.set(0, 0, 0);
        rig.magGroup.visible = true;
      }
    }

    // --- 3. Smooth ADS (+ Foley Audio), Tactical Sprint, Slide, Lean & Breath Steadiness Springs ---
    const canAds =
      this.adsRequested &&
      !this.isReloading &&
      !this.isSwitching &&
      player.isAlive;
    if (canAds !== this.wasAdsEngaged) {
      this.wasAdsEngaged = canAds;
      audio.playADSFoley?.(canAds);
    }
    const adsTarget = canAds ? 1 : 0;
    this.adsFactor = lerp(this.adsFactor, adsTarget, 1 - Math.exp(-cfg.adsSpeed * safeDt));
    if (Math.abs(this.adsFactor - adsTarget) < 0.0005) this.adsFactor = adsTarget;

    const wantSprint =
      player.isSprinting &&
      !canAds &&
      !this.isReloading &&
      !this.isSwitching &&
      this.firePoseHoldTimer <= 0 &&
      player.stance === 'standing';
    this.sprintFactor = lerp(this.sprintFactor, wantSprint ? 1 : 0, 1 - Math.exp(-13 * safeDt));

    const wantSlide = player.stance === 'sliding' && !this.isReloading;
    this.slideFactor = lerp(this.slideFactor, wantSlide ? 1 : 0, 1 - Math.exp(-15 * safeDt));

    // Tactical Q/E lean cant & steady-breath hold springs
    const leanTarget = clamp(player.leanAmount ?? 0, -1, 1);
    this.leanFactor = lerp(this.leanFactor, leanTarget, 1 - Math.exp(-14 * safeDt));

    const breathTarget = canAds && player.isHoldingBreath ? 1 : 0;
    this.breathSteadyFactor = lerp(this.breathSteadyFactor, breathTarget, 1 - Math.exp(-10 * safeDt));

    // --- 4. Look Sway Decay & Locomotion Bob ---
    const swayDecay = Math.exp(-12 * safeDt);
    this.swayX *= swayDecay;
    this.swayY *= swayDecay;
    this.swayRoll *= swayDecay;

    const moving = player.isGrounded && player.moveSpeedRatio > 0.06 && player.stance !== 'sliding';
    const targetBobWeight = moving ? clamp(player.moveSpeedRatio, 0, 1.35) : 0;
    this.bobWeight = lerp(this.bobWeight, targetBobWeight, 1 - Math.exp(-11 * safeDt));
    const bobFreq = player.isSprinting ? 12.2 : player.stance === 'crouching' ? 6.8 : 9.4;
    if (this.bobWeight > 0.01) {
      this.bobPhase += safeDt * bobFreq;
    }

    // --- 5. Recoil & Bolt Springs ---
    const recZAccel = -290 * this.recoilZ - 26 * this.recoilZVel;
    this.recoilZVel += recZAccel * safeDt;
    this.recoilZ = clamp(this.recoilZ + this.recoilZVel * safeDt, -0.008, 0.065);

    const recPAccel = -250 * this.recoilPitch - 24 * this.recoilPitchVel;
    this.recoilPitchVel += recPAccel * safeDt;
    this.recoilPitch = clamp(this.recoilPitch + this.recoilPitchVel * safeDt, -0.02, 0.22);

    const rollDecay = Math.exp(-20 * safeDt);
    this.recoilRoll *= rollDecay;
    this.recoilYaw *= rollDecay;

    const lockBack = rig.locksBackOnEmpty && state.ammoInMag === 0 && !this.reloadStageBolt;
    if (lockBack) {
      this.boltKick = lerp(this.boltKick, 0.96, 1 - Math.exp(-32 * safeDt));
    } else {
      this.boltKick = Math.max(0, this.boltKick - safeDt * 14.5);
    }

    // --- 6. Dynamic Spread Recovery ---
    const baseSpread = lerp(cfg.hipSpread, cfg.adsSpread, smoothstep(0, 1, this.adsFactor));
    const moveBonus =
      (player.isGrounded ? player.moveSpeedRatio : 1.35) *
      cfg.moveSpreadBonus *
      (1 - 0.72 * this.adsFactor);
    const targetSpread = baseSpread + moveBonus;
    if (this.currentSpread > targetSpread) {
      this.currentSpread = Math.max(targetSpread, this.currentSpread - cfg.spreadRecovery * safeDt);
    } else {
      this.currentSpread = lerp(this.currentSpread, targetSpread, 1 - Math.exp(-16 * safeDt));
    }

    // --- 7. Apply Full Procedural Pose BEFORE Firing ---
    this.applyPoseToTransform();
    this.viewmodelRoot.updateMatrixWorld(true);

    // --- 8. Firing Logic ---
    let shotEvent: ShotEvent | null = null;
    if (
      this.triggerDown &&
      player.isAlive &&
      !this.isReloading &&
      !this.isSwitching &&
      this.fireCooldown <= 0
    ) {
      const modeBlocks = state.fireMode === 'SEMI' && this.semiConsumed;
      if (!modeBlocks) {
        if (state.ammoInMag > 0) {
          shotEvent = this.fireShot(player, audio);
          if (state.fireMode === 'SEMI') {
            this.semiConsumed = true;
          }
        } else if (!this.dryFirePlayed) {
          this.dryFirePlayed = true;
          audio.playDryFire();
          if (state.ammoReserve > 0) {
            this.triggerReload();
          }
        }
      }
    }

    return shotEvent;
  }

  private fireShot(player: PlayerSnapshot, audio: AudioEngine): ShotEvent {
    const cfg = WEAPON_CONFIGS[this.activeWeapon];
    const state = this.ammoState[this.activeWeapon];
    const rig = this.rigs[this.activeWeapon];

    state.ammoInMag = Math.max(0, state.ammoInMag - 1);
    this.fireCooldown = 60 / cfg.rpm;
    this.firePoseHoldTimer = 0.28;

    const adsStability = 1 - 0.42 * this.adsFactor;
    this.recoilZVel += cfg.viewKickZ * 26 * (0.72 + 0.28 * adsStability);
    this.recoilPitchVel += cfg.viewKickPitch * 22 * adsStability;
    this.recoilRoll += (Math.random() * 2 - 1) * cfg.viewKickRoll * adsStability;
    this.recoilYaw += (Math.random() * 2 - 1) * 0.012 * adsStability;
    this.boltKick = 1.0;

    const stanceMult = player.stance === 'crouching' ? 0.8 : 1.0;
    const camAdsMult = 1 - 0.28 * this.adsFactor;
    this.pendingRecoilPitch += cfg.recoilPitch * stanceMult * camAdsMult;
    this.pendingRecoilYaw += (Math.random() * 2 - 1) * cfg.recoilYawRange * stanceMult * camAdsMult;

    this.camera.updateMatrixWorld(true);
    const origin = this.camera.getWorldPosition(new THREE.Vector3());

    this.camera.getWorldQuaternion(this.tmpQuat);
    this.tmpCamForward.set(0, 0, -1).applyQuaternion(this.tmpQuat).normalize();
    this.tmpCamRight.set(1, 0, 0).applyQuaternion(this.tmpQuat).normalize();
    this.tmpCamUp.set(0, 1, 0).applyQuaternion(this.tmpQuat).normalize();

    const spreadRad = this.currentSpread;
    const angle = Math.random() * Math.PI * 2;
    const radius = Math.sqrt(Math.random()) * spreadRad;
    const direction = this.tmpCamForward
      .clone()
      .addScaledVector(this.tmpCamRight, Math.cos(angle) * radius)
      .addScaledVector(this.tmpCamUp, Math.sin(angle) * radius)
      .normalize();

    this.currentSpread = Math.min(cfg.maxSpread, this.currentSpread + cfg.spreadPerShot);

    this.viewmodelRoot.updateMatrixWorld(true);
    const muzzleWorldPos = rig.muzzleAnchor.getWorldPosition(new THREE.Vector3());
    const ejectionWorldPos = rig.ejectionAnchor.getWorldPosition(new THREE.Vector3());

    rig.root.getWorldQuaternion(this.tmpRotQuat);
    const ejectionWorldDir = rig.ejectionLocalDir.clone().applyQuaternion(this.tmpRotQuat).normalize();

    audio.playGunshot(this.activeWeapon, muzzleWorldPos, true);
    if (state.ammoInMag <= 5) {
      audio.playLowAmmoClick?.();
    }

    return {
      weaponId: this.activeWeapon,
      origin,
      direction,
      muzzleWorldPos,
      ejectionWorldPos,
      ejectionWorldDir,
      damage: cfg.damage,
      range: cfg.range,
    };
  }

  private applyPoseToTransform(): void {
    const cfg = WEAPON_CONFIGS[this.activeWeapon];
    const rig = this.rigs[this.activeWeapon];

    const adsT = smoothstep(0, 1, this.adsFactor);
    const hipWeight = 1 - adsT;

    // 1. Base Hip <-> ADS Interpolation (EXACT (0, 0) optical center when adsT === 1!)
    let px = lerp(cfg.hipPos.x, cfg.adsPos.x, adsT);
    let py = lerp(cfg.hipPos.y, cfg.adsPos.y, adsT);
    let pz = lerp(cfg.hipPos.z, cfg.adsPos.z, adsT);

    let rx = lerp(cfg.hipRot.x, 0, adsT);
    let ry = lerp(cfg.hipRot.y, 0, adsT);
    let rz = lerp(cfg.hipRot.z, 0, adsT);

    // 2. Tactical Sprint High-Ready Cant
    if (this.sprintFactor > 0.001) {
      const sp = smoothstep(0, 1, this.sprintFactor) * hipWeight;
      px += cfg.sprintPosOffset.x * sp;
      py += cfg.sprintPosOffset.y * sp;
      pz += cfg.sprintPosOffset.z * sp;
      rx += cfg.sprintRotOffset.x * sp;
      ry += cfg.sprintRotOffset.y * sp;
      rz += cfg.sprintRotOffset.z * sp;
    }

    // 3. Crouch-Slide 14° Inward Tactical Cant
    if (this.slideFactor > 0.001) {
      const sl = smoothstep(0, 1, this.slideFactor) * (1 - 0.65 * adsT);
      px -= 0.022 * sl;
      py -= 0.018 * sl;
      rz += 0.245 * sl;
    }

    // 3b. Tactical Lean Cant (±4.5° roll cant when leaning Q/E)
    if (Math.abs(this.leanFactor) > 0.001) {
      rz -= this.leanFactor * 0.0785; // ±4.5 degrees
      px += this.leanFactor * 0.0085 * (1 - 0.55 * adsT);
    }

    // 4. Staged Reload Pose + Detached Magazine Motion
    if (this.isReloading) {
      const p = clamp(this.reloadTimer / cfg.reloadDuration, 0, 1);
      const tiltIn = smoothstep(0.0, 0.16, p);
      const tiltOut = 1 - smoothstep(0.86, 1.0, p);
      const hold = tiltIn * tiltOut;

      px -= 0.032 * hold;
      py += 0.014 * hold;
      pz += 0.018 * hold;
      rx += 0.17 * hold;
      ry += 0.14 * hold;
      rz -= 0.49 * hold;

      if (p >= cfg.reloadMagInAt && p < cfg.reloadMagInAt + 0.1) {
        const bump = Math.sin(((p - cfg.reloadMagInAt) / 0.1) * Math.PI);
        py += 0.012 * bump;
        rx += 0.06 * bump;
      }
      if (p >= cfg.reloadBoltAt && p < cfg.reloadBoltAt + 0.1) {
        const slap = Math.sin(((p - cfg.reloadBoltAt) / 0.1) * Math.PI);
        rz += 0.1 * slap;
        pz += 0.012 * slap;
      }

      let magDrop = 0;
      let magVisible = true;
      if (p < cfg.reloadMagOutAt) {
        magDrop = 0;
      } else if (p < 0.4) {
        magDrop = smoothstep(cfg.reloadMagOutAt, 0.4, p);
      } else if (p < 0.54) {
        magDrop = 1;
        magVisible = false;
      } else if (p < cfg.reloadMagInAt) {
        magDrop = 1 - smoothstep(0.54, cfg.reloadMagInAt, p);
      } else {
        magDrop = 0;
      }

      rig.magGroup.visible = magVisible;
      this.tmpVecA.copy(rig.magRestPos).addScaledVector(rig.magEjectAxis, magDrop * 0.28);
      rig.magGroup.position.copy(this.tmpVecA);
      rig.magGroup.rotation.set(magDrop * 0.25, 0, -magDrop * 0.18);
    } else {
      rig.magGroup.visible = true;
      rig.magGroup.position.copy(rig.magRestPos);
      rig.magGroup.rotation.set(0, 0, 0);
    }

    // 5. Weapon Switch Drop & Raise Curve
    if (this.isSwitching && this.pendingWeapon) {
      const dur = WEAPON_CONFIGS[this.pendingWeapon].equipDuration;
      const p = clamp(this.switchTimer / dur, 0, 1);
      const drop = p < 0.5 ? smoothstep(0, 0.5, p) : 1 - smoothstep(0.5, 1, p);
      py -= 0.16 * drop;
      pz += 0.045 * drop;
      rx -= 0.62 * drop;
      rz -= 0.25 * drop;
    }

    // 6. Figure-8 Walk Bob + Subtle Breathing (reduced 80% when holding breath!) + Landing Dip
    const motionDamp = 1 - 0.88 * adsT;
    const steadyBreathMult = 1 - 0.8 * this.breathSteadyFactor;
    const sprintBobMult = 1 + 0.7 * this.sprintFactor;
    const bobX = Math.cos(this.bobPhase) * 0.0085 * this.bobWeight * motionDamp * sprintBobMult;
    const bobY =
      Math.abs(Math.sin(this.bobPhase)) * -0.0095 * this.bobWeight * motionDamp * sprintBobMult;
    const breathY = Math.sin(this.idleTime * 1.9) * 0.0014 * (1 - 0.82 * adsT) * steadyBreathMult;
    const breathX = Math.cos(this.idleTime * 0.95) * 0.0009 * (1 - 0.85 * adsT) * steadyBreathMult;

    px += bobX + breathX + this.swayX * steadyBreathMult;
    py += bobY + breathY + this.swayY * steadyBreathMult + this.landDip * (1 - 0.72 * adsT);
    rz += this.swayRoll * steadyBreathMult + bobX * 1.6;

    // 7. Recoil Kickback & Pitch/Roll Rattle
    pz += this.recoilZ;
    rx += this.recoilPitch;
    ry += this.recoilYaw;
    rz += this.recoilRoll;

    this.animPivot.position.set(px, py, pz);
    this.animPivot.rotation.set(rx, ry, rz);

    // 8. Reciprocating Bolt Carrier / Pistol Slide Animation
    rig.boltOrSlideGroup.position.z = rig.boltRestZ + this.boltKick * rig.boltTravelZ;

    // Retract/cull shouldered rear SOPMOD stock cleanly once settled into ADS (zero bottom-center stock clipping!)
    if (rig.stockGroup) {
      rig.stockGroup.visible = adsT < 0.65;
    }

    // Smoothly tuck M4A1 support elbow & hand cleanly underneath lower rail in ADS
    // so ZERO dark forearm sleeve protrudes sideways beneath the EOTech hood!
    if (rig.tuckLeftHandInAds && rig.leftHandGroup && rig.leftHandRestPos) {
      rig.leftHandGroup.position.set(
        rig.leftHandRestPos.x,
        rig.leftHandRestPos.y - 0.084 * adsT,
        rig.leftHandRestPos.z + 0.03 * adsT
      );
      rig.leftHandGroup.rotation.z = (rig.leftHandRestRotZ ?? 0) - 0.18 * adsT;
    }

    // Tame PEQ-15 volumetric laser cleanly: subtle 0.09 in hipfire -> fades smoothly down to 0.01 in ADS!
    if (rig.laserBeam) {
      rig.laserBeam.visible = !this.isReloading && !this.isSwitching && adsT < 0.96;
      this.matSet.laserBeamMat.opacity = lerp(0.09, 0.01, adsT);
    }
  }

  public dispose(): void {
    this.camera.remove(this.viewmodelRoot);
    for (const geo of this.geometries) {
      geo.dispose();
    }
    this.geometries.length = 0;

    for (const mat of this.matSet.materials) {
      mat.dispose();
    }
    this.matSet.materials.length = 0;

    for (const tex of this.matSet.textures) {
      tex.dispose();
    }
    this.matSet.textures.length = 0;
  }
}
