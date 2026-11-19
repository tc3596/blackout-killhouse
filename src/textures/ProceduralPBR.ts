import * as THREE from 'three';

/**
 * Deterministic fast PRNG (Mulberry32) so procedural textures remain consistent across reloads.
 */
function createRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash2i(ix: number, iy: number, seed: number): number {
  let n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(seed, 1442695041);
  n = (n ^ (n >>> 13)) | 0;
  n = Math.imul(n, 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

function smoothstep(t: number): number {
  return t * t * (3 - 2 * t);
}

/**
 * Tileable (periodic) 2D value noise in [0, 1].
 */
function periodicValueNoise(
  u: number,
  v: number,
  periodX: number,
  periodY: number,
  seed: number,
): number {
  const x = u * periodX;
  const y = v * periodY;
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const fx = smoothstep(x - x0);
  const fy = smoothstep(y - y0);

  const ix0 = ((x0 % periodX) + periodX) % periodX;
  const iy0 = ((y0 % periodY) + periodY) % periodY;
  const ix1 = (ix0 + 1) % periodX;
  const iy1 = (iy0 + 1) % periodY;

  const v00 = hash2i(ix0, iy0, seed);
  const v10 = hash2i(ix1, iy0, seed);
  const v01 = hash2i(ix0, iy1, seed);
  const v11 = hash2i(ix1, iy1, seed);

  const a = v00 + (v10 - v00) * fx;
  const b = v01 + (v11 - v01) * fx;
  return a + (b - a) * fy;
}

/**
 * Tileable fractional Brownian motion in [0, 1].
 */
function periodicFbm(
  u: number,
  v: number,
  basePeriodX: number,
  basePeriodY: number,
  octaves: number,
  seed: number,
): number {
  let sum = 0;
  let amp = 0.5;
  let norm = 0;
  let px = basePeriodX;
  let py = basePeriodY;
  for (let i = 0; i < octaves; i++) {
    sum += amp * periodicValueNoise(u, v, px, py, seed + i * 97);
    norm += amp;
    amp *= 0.5;
    px *= 2;
    py *= 2;
  }
  return sum / norm;
}

function clampByte(v: number): number {
  return v <= 0 ? 0 : v >= 255 ? 255 : v | 0;
}

function clamp01(v: number): number {
  return v <= 0 ? 0 : v >= 1 ? 1 : v;
}

function createCanvas(
  width = 512,
  height = width,
): { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D } {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) {
    throw new Error('Failed to acquire 2D canvas context for procedural PBR texture');
  }
  return { canvas, ctx };
}

/**
 * Converts a grayscale heightfield canvas into a tileable tangent-space normal map texture
 * using a 3x3 Sobel kernel on pixel luminance.
 */
export function heightToNormalTexture(
  heightCanvas: HTMLCanvasElement,
  strength: number,
  anisotropy = 8,
): THREE.CanvasTexture {
  const w = heightCanvas.width;
  const h = heightCanvas.height;
  const srcCtx = heightCanvas.getContext('2d', { willReadFrequently: true });
  if (!srcCtx) {
    throw new Error('heightToNormalTexture: unable to read source canvas');
  }
  const srcData = srcCtx.getImageData(0, 0, w, h).data;
  const lum = new Float32Array(w * h);
  for (let i = 0, p = 0; i < lum.length; i++, p += 4) {
    lum[i] = (srcData[p] * 0.299 + srcData[p + 1] * 0.587 + srcData[p + 2] * 0.114) / 255;
  }

  const out = createCanvas(w, h);
  const outImg = out.ctx.createImageData(w, h);
  const dst = outImg.data;

  for (let y = 0; y < h; y++) {
    const ym = (y - 1 + h) % h;
    const yp = (y + 1) % h;
    const rowM = ym * w;
    const row0 = y * w;
    const rowP = yp * w;

    for (let x = 0; x < w; x++) {
      const xm = (x - 1 + w) % w;
      const xp = (x + 1) % w;

      const tl = lum[rowM + xm];
      const t = lum[rowM + x];
      const tr = lum[rowM + xp];
      const l = lum[row0 + xm];
      const r = lum[row0 + xp];
      const bl = lum[rowP + xm];
      const b = lum[rowP + x];
      const br = lum[rowP + xp];

      // 3x3 Sobel gradients
      const dX = tr + 2 * r + br - (tl + 2 * l + bl);
      const dY = bl + 2 * b + br - (tl + 2 * t + tr);

      // OpenGL tangent-space convention (+R right, +G up = -canvasY, +B out)
      let nx = -dX * strength;
      let ny = dY * strength;
      let nz = 1.0;
      const invLen = 1 / Math.hypot(nx, ny, nz);
      nx *= invLen;
      ny *= invLen;
      nz *= invLen;

      const idx = (row0 + x) * 4;
      dst[idx] = clampByte((nx * 0.5 + 0.5) * 255);
      dst[idx + 1] = clampByte((ny * 0.5 + 0.5) * 255);
      dst[idx + 2] = clampByte((nz * 0.5 + 0.5) * 255);
      dst[idx + 3] = 255;
    }
  }

  out.ctx.putImageData(outImg, 0, 0);
  const tex = new THREE.CanvasTexture(out.canvas);
  tex.colorSpace = THREE.NoColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = anisotropy;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Creates an HDR procedural twilight PMREM environment map with:
 * - Deep steel-blue twilight zenith
 * - Moody slate-blue horizon with faint warm sodium-orange urban glow
 * - Intense overhead warm tungsten floodlight reflection lobes + cool warehouse strips
 */
export function createTwilightEnvMap(renderer: THREE.WebGLRenderer): {
  envMap: THREE.Texture;
  renderTarget: THREE.WebGLRenderTarget;
} {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();

  const skyGeo = new THREE.SphereGeometry(40, 40, 24);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        float y = d.y;

        // Twilight gradient: dark wet tarmac bounce -> horizon haze -> slate mid-sky -> indigo zenith
        vec3 groundCol = vec3(0.028, 0.042, 0.064);
        vec3 horizonCool = vec3(0.15, 0.25, 0.40);
        vec3 horizonWarm = vec3(0.54, 0.28, 0.12);
        vec3 midSky = vec3(0.11, 0.22, 0.40);
        vec3 zenith = vec3(0.035, 0.075, 0.165);

        // Directional urban sodium glow mostly toward -Z/+X horizon (NaN-safe)
        vec2 horizVec = vec2(d.x, d.z);
        float horizLen = length(horizVec);
        vec2 horizDir = horizLen > 0.0001 ? (horizVec / horizLen) : vec2(0.0, -1.0);
        float azim = clamp(dot(horizDir, normalize(vec2(0.35, -0.94))) * 0.5 + 0.5, 0.0001, 1.0);
        float horizonBand = exp(-abs(y - 0.03) * 11.0);
        vec3 horizonCol = mix(horizonCool, horizonWarm, 0.42 * pow(azim, 1.8));

        vec3 sky = y >= 0.0
          ? mix(horizonCool, mix(midSky, zenith, smoothstep(0.15, 0.85, y)), smoothstep(0.0, 0.55, y))
          : mix(horizonCool * 0.45, groundCol, smoothstep(0.0, -0.35, y));

        sky += horizonCol * horizonBand * 0.95;

        // Soft cool twilight moonlit cloud lobe in upper sky
        vec3 moonDir = normalize(vec3(-0.55, 0.72, 0.42));
        float moonDot = max(dot(d, moonDir), 0.0);
        float moonLobe = moonDot > 0.0001 ? pow(moonDot, 6.0) : 0.0;
        sky += vec3(0.55, 0.85, 1.35) * moonLobe;

        // Broad overhead skylight reflection fill so gunmetal & wet puddles reflect realistically
        float topFill = smoothstep(0.05, 0.9, y);
        sky += vec3(0.09, 0.15, 0.25) * topFill;

        gl_FragColor = vec4(sky, 1.0);
      }
    `,
  });
  const skyMesh = new THREE.Mesh(skyGeo, skyMat);
  envScene.add(skyMesh);

  const tempGeos: THREE.BufferGeometry[] = [skyGeo];
  const tempMats: THREE.Material[] = [skyMat];

  const addLightCard = (
    pos: [number, number, number],
    size: [number, number],
    rgb: [number, number, number],
  ) => {
    const geo = new THREE.PlaneGeometry(size[0], size[1]);
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color().setRGB(rgb[0], rgb[1], rgb[2]),
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(pos[0], pos[1], pos[2]);
    mesh.lookAt(0, 0, 0);
    envScene.add(mesh);
    tempGeos.push(geo);
    tempMats.push(mat);
  };

  // 4 bright tungsten floodlight lobes around upper courtyard quadrants
  addLightCard([-18, 16, -18], [6.0, 3.6], [8.5, 5.5, 2.5]);
  addLightCard([18, 16, -18], [6.0, 3.6], [7.8, 5.1, 2.4]);
  addLightCard([-18, 15, 18], [5.5, 3.2], [7.2, 4.8, 2.3]);
  addLightCard([18, 15, 18], [5.5, 3.2], [6.8, 4.5, 2.1]);

  // Overhead central warm work-lamp strip + cool industrial cyan strip
  addLightCard([0, 22, -8], [10.0, 2.2], [4.5, 3.3, 2.0]);
  addLightCard([20, 6, 2], [2.4, 7.5], [1.9, 3.7, 4.8]);
  addLightCard([-22, 10, 0], [3.5, 10.0], [1.4, 2.2, 3.4]);

  // Subtle dark industrial horizon silhouette band
  const rimGeo = new THREE.CylinderGeometry(34, 34, 6.5, 32, 1, true);
  const rimMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(0x0b121c),
    side: THREE.BackSide,
  });
  const rim = new THREE.Mesh(rimGeo, rimMat);
  rim.position.y = -2.4;
  envScene.add(rim);
  tempGeos.push(rimGeo);
  tempMats.push(rimMat);

  const renderTarget = pmrem.fromScene(envScene, 0.03);

  for (const g of tempGeos) g.dispose();
  for (const m of tempMats) m.dispose();
  pmrem.dispose();

  return { envMap: renderTarget.texture, renderTarget };
}

export interface ProceduralPBRMaterials {
  wetAsphalt: THREE.MeshStandardMaterial;
  outerTarmac: THREE.MeshStandardMaterial;
  concreteWall: THREE.MeshStandardMaterial;
  concreteWallMarked: THREE.MeshStandardMaterial;
  concreteBarrier: THREE.MeshStandardMaterial;
  corrugatedOlive: THREE.MeshStandardMaterial;
  corrugatedNavy: THREE.MeshStandardMaterial;
  darkSteel: THREE.MeshStandardMaterial;
  matteSteel: THREE.MeshStandardMaterial;
  metalGrate: THREE.MeshStandardMaterial;
  woodCrate: THREE.MeshStandardMaterial;
  containerWoodFloor: THREE.MeshStandardMaterial;
  sandbag: THREE.MeshStandardMaterial;
  plywoodWall: THREE.MeshStandardMaterial;
  targetBoard: THREE.MeshStandardMaterial;
  hazardTrim: THREE.MeshStandardMaterial;
  tripodYellow: THREE.MeshStandardMaterial;
  rubberTire: THREE.MeshStandardMaterial;
  oilDrum: THREE.MeshStandardMaterial;
  warehouseWindowLit: THREE.MeshStandardMaterial;
  warehouseWindowDim: THREE.MeshStandardMaterial;
  containerStencilDecal: THREE.MeshStandardMaterial;
  emissiveWarm: THREE.MeshStandardMaterial;
  emissiveCool: THREE.MeshStandardMaterial;
  emissiveRed: THREE.MeshStandardMaterial;
}

export class ProceduralPBR {
  public readonly materials: ProceduralPBRMaterials;
  public readonly envMap: THREE.Texture;

  private readonly envRT: THREE.WebGLRenderTarget;
  private readonly textures: THREE.Texture[] = [];
  private readonly allMaterials: THREE.Material[] = [];
  private readonly maxAniso: number;
  private readonly timeUniform: { value: number } = { value: 0 };

  constructor(renderer: THREE.WebGLRenderer) {
    this.maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy() || 4);

    const env = createTwilightEnvMap(renderer);
    this.envMap = env.envMap;
    this.envRT = env.renderTarget;

    const wetAsphalt = this.buildWetAsphalt();
    const outerTarmac = this.buildOuterTarmac();
    const concreteWall = this.buildConcreteWall(false);
    const concreteWallMarked = this.buildConcreteWall(true);
    const concreteBarrier = this.buildConcreteBarrier();
    const corrugatedOlive = this.buildCorrugatedMetal('#607054', '#424f39', '#664a36', 301);
    const corrugatedNavy = this.buildCorrugatedMetal('#324b66', '#223549', '#5a4232', 409);
    const darkSteel = this.buildDarkSteel();
    const matteSteel = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x262d36,
        roughness: 0.72,
        metalness: 0.25,
        envMapIntensity: 0.65,
      }),
    );
    const metalGrate = this.buildMetalGrate();
    const woodCrate = this.buildWoodCrate();
    const containerWoodFloor = this.buildContainerWoodFloor();
    const sandbag = this.buildSandbag();
    const plywoodWall = this.buildPlywoodWall();
    const targetBoard = this.buildTargetBoard();
    const hazardTrim = this.buildHazardTrim();
    const tripodYellow = this.buildTripodYellow();
    const rubberTire = this.buildRubberTire();
    const oilDrum = this.buildOilDrum();
    const warehouseWindowLit = this.buildWarehouseWindow(true);
    const warehouseWindowDim = this.buildWarehouseWindow(false);
    const containerStencilDecal = this.buildContainerStencilDecal();

    const emissiveWarm = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xfff3de,
        emissive: new THREE.Color(0xffc878),
        emissiveIntensity: 3.5,
        roughness: 0.15,
        metalness: 0.0,
      }),
    );

    const emissiveCool = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xe6f8ff,
        emissive: new THREE.Color(0x7be0ff),
        emissiveIntensity: 2.6,
        roughness: 0.18,
        metalness: 0.0,
      }),
    );

    const emissiveRed = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xff5a4a,
        emissive: new THREE.Color(0xff2818),
        emissiveIntensity: 3.2,
        roughness: 0.2,
        metalness: 0.0,
      }),
    );

    this.materials = {
      wetAsphalt,
      outerTarmac,
      concreteWall,
      concreteWallMarked,
      concreteBarrier,
      corrugatedOlive,
      corrugatedNavy,
      darkSteel,
      matteSteel,
      metalGrate,
      woodCrate,
      containerWoodFloor,
      sandbag,
      plywoodWall,
      targetBoard,
      hazardTrim,
      tripodYellow,
      rubberTire,
      oilDrum,
      warehouseWindowLit,
      warehouseWindowDim,
      containerStencilDecal,
      emissiveWarm,
      emissiveCool,
      emissiveRed,
    };
  }

  /**
   * Advances shared animated shader time uniform (e.g., wet asphalt raindrop ripples).
   */
  public updateTime(elapsed: number): void {
    this.timeUniform.value = elapsed;
  }

  private trackTex(tex: THREE.Texture, srgb: boolean, rx = 1, ry = 1): THREE.Texture {
    tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(rx, ry);
    tex.anisotropy = this.maxAniso;
    tex.needsUpdate = true;
    this.textures.push(tex);
    return tex;
  }

  private canvasToTex(
    canvas: HTMLCanvasElement,
    srgb: boolean,
    rx = 1,
    ry = 1,
  ): THREE.CanvasTexture {
    const tex = new THREE.CanvasTexture(canvas);
    this.trackTex(tex, srgb, rx, ry);
    return tex;
  }

  private normalFromHeight(
    heightCanvas: HTMLCanvasElement,
    strength: number,
    rx = 1,
    ry = 1,
  ): THREE.CanvasTexture {
    const tex = heightToNormalTexture(heightCanvas, strength, this.maxAniso);
    tex.repeat.set(rx, ry);
    this.textures.push(tex);
    return tex;
  }

  private trackMat<T extends THREE.Material>(mat: T): T {
    this.allMaterials.push(mat);
    return mat;
  }

  /**
   * 1024x1024 band-limited mineral micro-aggregate damp tarmac + world-space non-repeating
   * puddle mask and animated concentric raindrop ripples via onBeforeCompile.
   * Zero baked lane lines, crosswalk ticks, or repeating puddle blotches.
   */
  private buildWetAsphalt(): THREE.MeshStandardMaterial {
    const size = 1024;
    const albedo = createCanvas(size);
    const rough = createCanvas(size);
    const height = createCanvas(size);

    const aImg = albedo.ctx.createImageData(size, size);
    const rImg = rough.ctx.createImageData(size, size);
    const hImg = height.ctx.createImageData(size, size);

    const aData = aImg.data;
    const rData = rImg.data;
    const hData = hImg.data;

    // Fast pre-computed periodic noise grids so 1024x1024 builds cleanly in < 90ms
    const makeGrid = (period: number, seed: number): Float32Array => {
      const arr = new Float32Array(period * period);
      for (let iy = 0; iy < period; iy++) {
        for (let ix = 0; ix < period; ix++) {
          arr[iy * period + ix] = hash2i(ix, iy, seed);
        }
      }
      return arr;
    };

    const sampleGrid = (grid: Float32Array, period: number, u: number, v: number): number => {
      const fx = u * period;
      const fy = v * period;
      const x0 = fx | 0;
      const y0 = fy | 0;
      const tx = smoothstep(fx - x0);
      const ty = smoothstep(fy - y0);
      const ix0 = x0 % period;
      const iy0 = y0 % period;
      const ix1 = ix0 + 1 === period ? 0 : ix0 + 1;
      const iy1 = iy0 + 1 === period ? 0 : iy0 + 1;
      const row0 = iy0 * period;
      const row1 = iy1 * period;
      const a = grid[row0 + ix0] + (grid[row0 + ix1] - grid[row0 + ix0]) * tx;
      const b = grid[row1 + ix0] + (grid[row1 + ix1] - grid[row1 + ix0]) * tx;
      return a + (b - a) * ty;
    };

    // Band-limited multi-octave mineral aggregate frequencies (no raw pixel salt-and-pepper!)
    const gMacro = makeGrid(8, 17);
    const gMed = makeGrid(24, 43);
    const gFine = makeGrid(64, 89);
    const gMicro = makeGrid(160, 131);

    for (let y = 0; y < size; y++) {
      const v = y / size;
      const row = y * size;
      for (let x = 0; x < size; x++) {
        const u = x / size;
        const idx = (row + x) * 4;

        const nMacro = sampleGrid(gMacro, 8, u, v);
        const nMed = sampleGrid(gMed, 24, u, v);
        const nFine = sampleGrid(gFine, 64, u, v);
        const nMicro = sampleGrid(gMicro, 160, u, v);

        // Smooth band-limited mineral aggregate blend
        const agg = nMed * 0.25 + nFine * 0.45 + nMicro * 0.30;

        // Cool dark charcoal damp tarmac (eliminates warm brown dirt cast)
        const lum = 35 + (nMacro - 0.5) * 10 + (agg - 0.5) * 14;
        aData[idx] = clampByte(lum * 0.90);
        aData[idx + 1] = clampByte(lum * 0.96);
        aData[idx + 2] = clampByte(lum * 1.07);
        aData[idx + 3] = 255;

        // Damp asphalt base roughness 0.62..0.76 (world-space shader drives puddles to 0.045!)
        const rVal = clamp01(0.62 + (1.0 - nMacro) * 0.08 + (1.0 - agg) * 0.06);
        const rb = clampByte(rVal * 255);
        rData[idx] = rb;
        rData[idx + 1] = rb;
        rData[idx + 2] = rb;
        rData[idx + 3] = 255;

        // Smooth band-limited mineral heightfield (eliminates coarse "cottage-cheese" noise)
        const hVal = clampByte((0.46 + (nMed - 0.5) * 0.14 + (nFine - 0.5) * 0.22 + (nMicro - 0.5) * 0.16) * 255);
        hData[idx] = hVal;
        hData[idx + 1] = hVal;
        hData[idx + 2] = hVal;
        hData[idx + 3] = 255;
      }
    }

    albedo.ctx.putImageData(aImg, 0, 0);
    rough.ctx.putImageData(rImg, 0, 0);
    height.ctx.putImageData(hImg, 0, 0);

    // Ultra-thin subtle periodic hairline tar seams (wrapped across edges so zero tile seams!)
    const drawPeriodicTarSeam = (ctx: CanvasRenderingContext2D, strokeStyle: string, lw: number) => {
      const rng = createRng(307);
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lw;
      ctx.lineCap = 'round';
      for (let s = 0; s < 3; s++) {
        const pts: Array<[number, number]> = [];
        let cx = rng() * size;
        let cy = rng() * size;
        let ang = rng() * Math.PI * 2;
        pts.push([cx, cy]);
        for (let k = 0; k < 12; k++) {
          ang += (rng() - 0.5) * 0.55;
          cx += Math.cos(ang) * (18 + rng() * 22);
          cy += Math.sin(ang) * (18 + rng() * 22);
          pts.push([cx, cy]);
        }
        for (const ox of [-size, 0, size]) {
          for (const oy of [-size, 0, size]) {
            ctx.beginPath();
            ctx.moveTo(pts[0][0] + ox, pts[0][1] + oy);
            for (let k = 1; k < pts.length; k++) {
              ctx.lineTo(pts[k][0] + ox, pts[k][1] + oy);
            }
            ctx.stroke();
          }
        }
      }
    };
    drawPeriodicTarSeam(albedo.ctx, 'rgba(12, 14, 17, 0.34)', 0.85);
    drawPeriodicTarSeam(height.ctx, 'rgba(72, 72, 72, 0.45)', 0.9);

    // Repeat 11x11 across 44m courtyard => 1 tile = 4m x 4m
    const map = this.canvasToTex(albedo.canvas, true, 11, 11);
    const roughnessMap = this.canvasToTex(rough.canvas, false, 11, 11);
    const normalMap = this.normalFromHeight(height.canvas, 1.05, 11, 11);

    const mat = this.trackMat(
      new THREE.MeshStandardMaterial({
        map,
        roughnessMap,
        normalMap,
        normalScale: new THREE.Vector2(0.36, 0.36),
        roughness: 1.0,
        metalness: 0.06,
        envMapIntensity: 2.0,
      }),
    );

    const timeUniform = this.timeUniform;
    mat.customProgramCacheKey = () => 'wet_asphalt_world_puddles_v4';
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = timeUniform;

      // Pass world position from vertex shader to fragment shader
      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <common>',
          `#include <common>
varying vec3 vAsphaltWorldPos;`,
        )
        .replace(
          '#include <worldpos_vertex>',
          `#include <worldpos_vertex>
vAsphaltWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`,
        );

      // Inject world-space non-repeating macro puddles + animated raindrop ripples in fragment shader
      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
uniform float uTime;
varying vec3 vAsphaltWorldPos;

float aspHash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

vec2 aspHash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}

float aspNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = aspHash21(i);
  float b = aspHash21(i + vec2(1.0, 0.0));
  float c = aspHash21(i + vec2(0.0, 1.0));
  float d = aspHash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float aspFbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
  for (int i = 0; i < 3; i++) {
    v += a * aspNoise(p);
    p = rot * p * 2.03;
    a *= 0.5;
  }
  return v / 0.875;
}

vec2 aspRippleLayer(vec2 worldXZ, float scale, float t) {
  vec2 uv = worldXZ * scale;
  vec2 cell = floor(uv);
  vec2 local = fract(uv);
  vec2 grad = vec2(0.0);

  for (int oy = -1; oy <= 1; oy++) {
    for (int ox = -1; ox <= 1; ox++) {
      vec2 nc = cell + vec2(float(ox), float(oy));
      vec2 rnd = aspHash22(nc);
      float life = fract(t * (0.48 + rnd.x * 0.32) + rnd.y);
      vec2 center = vec2(float(ox), float(oy)) + 0.18 + 0.64 * rnd;
      vec2 dVec = local - center;
      float d = length(dVec);
      float maxR = 0.44;
      float ringPos = life * maxR;
      float ringDist = d - ringPos;
      float env = exp(-ringDist * ringDist * 260.0) * (1.0 - life) * smoothstep(0.0, 0.08, life);
      float wave = sin(ringDist * 48.0) * env;
      vec2 dir = d > 0.0005 ? (dVec / d) : vec2(0.0);
      grad += dir * wave;
    }
  }
  return grad;
}`,
        )
        .replace(
          '#include <map_fragment>',
          `#include <map_fragment>
vec2 aspWP = vAsphaltWorldPos.xz;
float aspMacroA = aspFbm(aspWP * 0.055 + vec2(2.4, -1.9));
float aspMacroB = aspFbm(aspWP * 0.13 + vec2(-4.1, 3.3));
float aspMacroC = aspFbm(aspWP * 0.16 + vec2(7.6, -5.8));
float aspMacroNoise = aspMacroA * 0.64 + aspMacroB * 0.36;

// Domain-warped organic courtyard drainage depression basins (irregular shorelines, NEVER circles!)
vec2 aspWarp = vec2(
  (aspMacroB - 0.5) * 3.1 + (aspMacroA - 0.5) * 1.4,
  (aspMacroC - 0.5) * 3.1 + (aspMacroB - 0.5) * 1.2
);
vec2 aspWarped = aspWP + aspWarp;
float aspBasin1 = smoothstep(3.9, 0.85, length(aspWarped - vec2(-0.6, 8.2)));
float aspBasin2 = smoothstep(3.5, 0.75, length(aspWarped - vec2(0.4, 1.4)));
float aspBasin3 = smoothstep(3.3, 0.75, length(aspWarped - vec2(-8.6, 5.2)));
float aspBasinBoost = max(aspBasin1, max(aspBasin2, aspBasin3)) * 0.29;
aspMacroNoise = clamp(aspMacroNoise + aspBasinBoost, 0.0, 1.0);

float aspDampHalo = smoothstep(0.44, 0.54, aspMacroNoise);
float aspPuddleMask = smoothstep(0.515, 0.565, aspMacroNoise);
diffuseColor.rgb *= mix(1.0, 0.72, aspDampHalo * 0.55);
diffuseColor.rgb *= mix(1.0, 0.24, aspPuddleMask);`,
        )
        .replace(
          '#include <roughnessmap_fragment>',
          `#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, roughnessFactor * 0.68, aspDampHalo * 0.55);
roughnessFactor = mix(roughnessFactor, 0.025, aspPuddleMask);`,
        )
        .replace(
          '#include <metalnessmap_fragment>',
          `#include <metalnessmap_fragment>
metalnessFactor = mix(metalnessFactor, 0.28, aspPuddleMask);`,
        )
        .replace(
          '#include <normal_fragment_maps>',
          `#include <normal_fragment_maps>
vec3 aspFlatNormal = normalize(mix(normal, nonPerturbedNormal, aspPuddleMask * 0.975));
if (aspPuddleMask > 0.02) {
  vec2 aspRip = aspRippleLayer(vAsphaltWorldPos.xz, 0.85, uTime)
              + aspRippleLayer(vAsphaltWorldPos.xz + vec2(11.3, 7.1), 1.45, uTime * 1.18) * 0.65;
  #if defined( USE_NORMALMAP_TANGENTSPACE )
    aspFlatNormal = normalize(aspFlatNormal + (tbn[0] * aspRip.x + tbn[1] * aspRip.y) * (aspPuddleMask * 0.22));
  #endif
}
normal = aspFlatNormal;`,
        );
    };

    return mat;
  }

  private buildOuterTarmac(): THREE.MeshStandardMaterial {
    const size = 256;
    const albedo = createCanvas(size);
    const img = albedo.ctx.createImageData(size, size);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const idx = (y * size + x) * 4;
        const n = periodicFbm(x / size, y / size, 6, 6, 3, 511);
        const s = periodicValueNoise(x / size, y / size, 24, 24, 521);
        const v = 18 + n * 14 + s * 6;
        img.data[idx] = clampByte(v * 0.92);
        img.data[idx + 1] = clampByte(v * 0.98);
        img.data[idx + 2] = clampByte(v * 1.1);
        img.data[idx + 3] = 255;
      }
    }
    albedo.ctx.putImageData(img, 0, 0);
    const map = this.canvasToTex(albedo.canvas, true, 36, 36);
    return this.trackMat(
      new THREE.MeshStandardMaterial({
        map,
        roughness: 0.78,
        metalness: 0.04,
        envMapIntensity: 0.65,
      }),
    );
  }

  private buildConcreteWall(marked: boolean): THREE.MeshStandardMaterial {
    const size = 512;
    const albedo = createCanvas(size);
    const rough = createCanvas(size);
    const height = createCanvas(size);

    const aImg = albedo.ctx.createImageData(size, size);
    const rImg = rough.ctx.createImageData(size, size);
    const hImg = height.ctx.createImageData(size, size);

    const seedBase = marked ? 733 : 601;

    for (let y = 0; y < size; y++) {
      const v = y / size;
      const bottomGrime = Math.pow(clamp01((v - 0.62) / 0.38), 1.6);
      const topWeather = Math.pow(clamp01((0.12 - v) / 0.12), 1.5);

      for (let x = 0; x < size; x++) {
        const u = x / size;
        const idx = (y * size + x) * 4;

        const macro = periodicFbm(u, v, 4, 4, 4, seedBase);
        const streaks = periodicFbm(u, v * 0.25, 18, 4, 3, seedBase + 19);
        const grain = periodicValueNoise(u, v, 64, 64, seedBase + 41);
        const pores = periodicValueNoise(u, v, 48, 48, seedBase + 71);
        const pit = pores < 0.08 ? -16 : 0;

        let lum = 92 + (macro - 0.5) * 30 + (streaks - 0.5) * 14 + (grain - 0.5) * 10 + pit;
        lum *= 1 - bottomGrime * (0.34 + 0.12 * streaks);
        lum *= 1 - topWeather * 0.14;

        aImg.data[idx] = clampByte(lum * 0.94);
        aImg.data[idx + 1] = clampByte(lum * 0.98);
        aImg.data[idx + 2] = clampByte(lum * 1.04);
        aImg.data[idx + 3] = 255;

        const rVal = clamp01(0.75 + (1 - macro) * 0.16 - bottomGrime * 0.2 + (grain - 0.5) * 0.05);
        const rb = clampByte(rVal * 255);
        rImg.data[idx] = rb;
        rImg.data[idx + 1] = rb;
        rImg.data[idx + 2] = rb;
        rImg.data[idx + 3] = 255;

        const hVal = clampByte(
          (0.58 + (macro - 0.5) * 0.15 + (grain - 0.5) * 0.1 + (pit < 0 ? -0.2 : 0)) * 255,
        );
        hImg.data[idx] = hVal;
        hImg.data[idx + 1] = hVal;
        hImg.data[idx + 2] = hVal;
        hImg.data[idx + 3] = 255;
      }
    }

    albedo.ctx.putImageData(aImg, 0, 0);
    rough.ctx.putImageData(rImg, 0, 0);
    height.ctx.putImageData(hImg, 0, 0);

    // Poured panel beveled seam joints (2x2 formwork grid)
    const drawSeam = (ctx: CanvasRenderingContext2D, dark: string, light: string) => {
      for (const j of [0, 256]) {
        ctx.fillStyle = dark;
        ctx.fillRect(0, j, size, 4);
        ctx.fillStyle = light;
        ctx.fillRect(0, j + 4, size, 2);
        ctx.fillStyle = dark;
        ctx.fillRect(j, 0, 4, size);
        ctx.fillStyle = light;
        ctx.fillRect(j + 4, 0, 2, size);
      }
    };
    drawSeam(albedo.ctx, 'rgba(18, 22, 26, 0.68)', 'rgba(148, 156, 164, 0.20)');
    drawSeam(height.ctx, 'rgb(34, 34, 34)', 'rgb(180, 180, 180)');

    // Formwork tie-rod dimples + subtle vertical drip streaks
    const tieCoords = [
      [64, 64],
      [192, 64],
      [320, 64],
      [448, 64],
      [64, 192],
      [192, 192],
      [320, 192],
      [448, 192],
      [64, 320],
      [192, 320],
      [320, 320],
      [448, 320],
      [64, 448],
      [192, 448],
      [320, 448],
      [448, 448],
    ];

    for (const [tx, ty] of tieCoords) {
      const grad = albedo.ctx.createLinearGradient(tx, ty, tx, ty + 48);
      grad.addColorStop(0, 'rgba(38, 32, 26, 0.34)');
      grad.addColorStop(1, 'rgba(38, 32, 26, 0.0)');
      albedo.ctx.fillStyle = grad;
      albedo.ctx.fillRect(tx - 4, ty + 2, 8, 48);

      albedo.ctx.fillStyle = 'rgba(20, 23, 27, 0.84)';
      albedo.ctx.beginPath();
      albedo.ctx.arc(tx, ty, 5.2, 0, Math.PI * 2);
      albedo.ctx.fill();

      height.ctx.fillStyle = 'rgb(24, 24, 24)';
      height.ctx.beginPath();
      height.ctx.arc(tx, ty, 5.8, 0, Math.PI * 2);
      height.ctx.fill();
    }

    if (marked) {
      const ctx = albedo.ctx;
      ctx.fillStyle = 'rgba(20, 26, 32, 0.74)';
      ctx.fillRect(0, 140, size, 76);

      ctx.fillStyle = 'rgba(218, 162, 44, 0.82)';
      ctx.fillRect(0, 140, size, 5);
      ctx.fillRect(0, 211, size, 5);

      ctx.fillStyle = 'rgba(225, 230, 232, 0.84)';
      ctx.font = 'bold 34px "Courier New", monospace';
      ctx.fillText('SECTOR 04 // KILLHOUSE', 24, 184);

      ctx.fillStyle = 'rgba(218, 162, 44, 0.82)';
      ctx.font = 'bold 17px "Courier New", monospace';
      ctx.fillText('LIVE FIRE ZONE  //  BREACH GRID B-04', 26, 204);

      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 442, size, 32);
      ctx.clip();
      ctx.fillStyle = 'rgba(196, 144, 28, 0.74)';
      ctx.fillRect(0, 442, size, 32);
      ctx.fillStyle = 'rgba(22, 25, 29, 0.84)';
      for (let i = -size; i < size * 2; i += 44) {
        ctx.beginPath();
        ctx.moveTo(i, 474);
        ctx.lineTo(i + 22, 474);
        ctx.lineTo(i + 46, 442);
        ctx.lineTo(i + 24, 442);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // Organic noise-masked weathering over painted markings (no boxy rectangles)
      const img = ctx.getImageData(0, 0, size, size);
      for (let y = 136; y < 480; y++) {
        if (y > 224 && y < 438) continue;
        for (let x = 0; x < size; x++) {
          const wear = periodicFbm(x / size, y / size, 16, 16, 3, 991);
          if (wear > 0.64) {
            const k = clamp01((wear - 0.64) * 3.8);
            const idx = (y * size + x) * 4;
            img.data[idx] = clampByte(img.data[idx] * (1 - k) + 74 * k);
            img.data[idx + 1] = clampByte(img.data[idx + 1] * (1 - k) + 78 * k);
            img.data[idx + 2] = clampByte(img.data[idx + 2] * (1 - k) + 84 * k);
          }
        }
      }
      ctx.putImageData(img, 0, 0);
    }

    const map = this.canvasToTex(albedo.canvas, true);
    const roughnessMap = this.canvasToTex(rough.canvas, false);
    const normalMap = this.normalFromHeight(height.canvas, 2.2);

    return this.trackMat(
      new THREE.MeshStandardMaterial({
        map,
        roughnessMap,
        normalMap,
        normalScale: new THREE.Vector2(1.0, 1.0),
        roughness: 1.0,
        metalness: 0.04,
        envMapIntensity: 0.82,
      }),
    );
  }

  /**
   * Weathered Jersey barrier concrete with organic noise-masked chipped concrete,
   * worn diagonal hazard stripe, and vertical rain-drip streaks along top bevels.
   * Zero blocky fillRect scuff rectangles.
   */
  private buildConcreteBarrier(): THREE.MeshStandardMaterial {
    const size = 512;
    const albedo = createCanvas(size);
    const rough = createCanvas(size);
    const height = createCanvas(size);

    const aImg = albedo.ctx.createImageData(size, size);
    const rImg = rough.ctx.createImageData(size, size);
    const hImg = height.ctx.createImageData(size, size);

    for (let y = 0; y < size; y++) {
      const v = y / size;
      // v = 0 is top crest of Jersey barrier, v = 1 is grounded base
      const baseSplash = Math.pow(clamp01((v - 0.62) / 0.38), 1.45);
      const topDripEnv = Math.exp(-v * 4.2);

      for (let x = 0; x < size; x++) {
        const u = x / size;
        const idx = (y * size + x) * 4;

        const macro = periodicFbm(u, v, 5, 5, 4, 809);
        const fine = periodicValueNoise(u, v, 56, 56, 811);
        const spallNoise = periodicFbm(u, v, 14, 14, 3, 821);
        const dripMask = periodicFbm(u * 2.4, v * 0.22, 16, 4, 3, 853);
        const scuffNoise = periodicFbm(u * 0.8, v * 2.5, 6, 6, 3, 877);

        const isChipped = spallNoise < 0.25 ? clamp01((0.25 - spallNoise) * 6.0) : 0;
        const dripDark = topDripEnv * smoothstep(clamp01((dripMask - 0.48) / 0.24)) * 0.36;
        // Organic tire rubber scuff band near lower slope (v in 0.68..0.92)
        const scuffBand =
          Math.exp(-Math.pow((v - 0.78) * 9.0, 2)) *
          smoothstep(clamp01((scuffNoise - 0.56) / 0.22)) *
          0.42;

        let lum = 104 + (macro - 0.5) * 32 + (fine - 0.5) * 14 - isChipped * 24;
        lum *= 1 - baseSplash * 0.36 - dripDark - scuffBand;

        let cr = lum * 0.96;
        let cg = lum * 0.98;
        let cb = lum * 1.01;

        // Worn yellow/black diagonal hazard band along upper shoulder (v in 0.13..0.27)
        if (v >= 0.13 && v <= 0.27) {
          const edgeSoft =
            smoothstep(clamp01((v - 0.13) / 0.012)) * smoothstep(clamp01((0.27 - v) / 0.012));
          const stripePhase = ((u * 8.0 + v * 3.8) % 1 + 1) % 1;
          const isYellow = stripePhase < 0.5;
          // Organic paint chipping via FBM (no rectangles!)
          const paintChip = smoothstep(clamp01((spallNoise - 0.32) / 0.22));
          const paintAlpha = edgeSoft * (0.28 + 0.64 * paintChip) * (1.0 - dripDark * 0.8);

          const pr = isYellow ? 196 : 24;
          const pg = isYellow ? 142 : 27;
          const pb = isYellow ? 28 : 31;

          cr = cr * (1 - paintAlpha) + pr * paintAlpha;
          cg = cg * (1 - paintAlpha) + pg * paintAlpha;
          cb = cb * (1 - paintAlpha) + pb * paintAlpha;
        }

        aImg.data[idx] = clampByte(cr);
        aImg.data[idx + 1] = clampByte(cg);
        aImg.data[idx + 2] = clampByte(cb);
        aImg.data[idx + 3] = 255;

        const rVal = clamp01(0.76 + (1 - macro) * 0.16 - baseSplash * 0.18 - dripDark * 0.25);
        const rb = clampByte(rVal * 255);
        rImg.data[idx] = rb;
        rImg.data[idx + 1] = rb;
        rImg.data[idx + 2] = rb;
        rImg.data[idx + 3] = 255;

        const hVal = clampByte(
          (0.60 + (macro - 0.5) * 0.2 + (fine - 0.5) * 0.12 - isChipped * 0.3) * 255,
        );
        hImg.data[idx] = hVal;
        hImg.data[idx + 1] = hVal;
        hImg.data[idx + 2] = hVal;
        hImg.data[idx + 3] = 255;
      }
    }

    albedo.ctx.putImageData(aImg, 0, 0);
    rough.ctx.putImageData(rImg, 0, 0);
    height.ctx.putImageData(hImg, 0, 0);

    const map = this.canvasToTex(albedo.canvas, true);
    const roughnessMap = this.canvasToTex(rough.canvas, false);
    const normalMap = this.normalFromHeight(height.canvas, 2.4);

    return this.trackMat(
      new THREE.MeshStandardMaterial({
        map,
        roughnessMap,
        normalMap,
        normalScale: new THREE.Vector2(1.05, 1.05),
        roughness: 1.0,
        metalness: 0.04,
        envMapIntensity: 0.8,
      }),
    );
  }

  /**
   * Corrugated shipping container steel with lifted realistic olive/navy albedos,
   * painted low base metalness (0.24), and metallic 0.85 chipped vertical edge scratches.
   */
  private buildCorrugatedMetal(
    baseHex: string,
    shadowHex: string,
    rustHex: string,
    seed: number,
  ): THREE.MeshStandardMaterial {
    const size = 512;
    const albedo = createCanvas(size);
    const rough = createCanvas(size);
    const height = createCanvas(size);
    const metal = createCanvas(size);

    const aImg = albedo.ctx.createImageData(size, size);
    const rImg = rough.ctx.createImageData(size, size);
    const hImg = height.ctx.createImageData(size, size);
    const mImg = metal.ctx.createImageData(size, size);

    const baseCol = new THREE.Color(baseHex);
    const shadCol = new THREE.Color(shadowHex);
    const rustCol = new THREE.Color(rustHex);

    const ribs = 16;

    for (let y = 0; y < size; y++) {
      const v = y / size;
      const bottomDirt = Math.pow(clamp01((v - 0.72) / 0.28), 1.5);
      for (let x = 0; x < size; x++) {
        const u = x / size;
        const idx = (y * size + x) * 4;

        const phase = (u * ribs) % 1;
        let ribH: number;
        if (phase < 0.16) {
          ribH = phase / 0.16;
        } else if (phase < 0.52) {
          ribH = 1.0;
        } else if (phase < 0.68) {
          ribH = 1.0 - (phase - 0.52) / 0.16;
        } else {
          ribH = 0.0;
        }

        const ridgeEdge =
          Math.abs(phase - 0.16) < 0.036 || Math.abs(phase - 0.52) < 0.036 ? 1.0 : 0.0;

        const wear = periodicFbm(u, v, 6, 4, 4, seed);
        const streak = periodicFbm(u, v * 0.3, 24, 4, 3, seed + 17);
        const micro = periodicValueNoise(u, v, 48, 48, seed + 31);

        const rustAmt = clamp01(
          (wear - 0.68) * 2.5 + bottomDirt * 0.42 * streak + ridgeEdge * (wear - 0.52) * 1.1,
        );
        const ao = 0.78 + ribH * 0.22;

        let r = (shadCol.r + (baseCol.r - shadCol.r) * ao) * (1 - rustAmt) + rustCol.r * rustAmt;
        let g = (shadCol.g + (baseCol.g - shadCol.g) * ao) * (1 - rustAmt) + rustCol.g * rustAmt;
        let b = (shadCol.b + (baseCol.b - shadCol.b) * ao) * (1 - rustAmt) + rustCol.b * rustAmt;

        const grime = 1 - bottomDirt * 0.26 + (micro - 0.5) * 0.04;
        r *= grime;
        g *= grime;
        b *= grime;

        // Exposed bare steel scratches along chipped vertical ridge transitions
        const scratch = ridgeEdge * smoothstep(clamp01((wear - 0.60) / 0.14));
        r = r * (1 - scratch * 0.65) + 0.52 * scratch * 0.65;
        g = g * (1 - scratch * 0.65) + 0.55 * scratch * 0.65;
        b = b * (1 - scratch * 0.65) + 0.58 * scratch * 0.65;

        aImg.data[idx] = clampByte(r * 255);
        aImg.data[idx + 1] = clampByte(g * 255);
        aImg.data[idx + 2] = clampByte(b * 255);
        aImg.data[idx + 3] = 255;

        // Matte-satin painted industrial container finish (0.54..0.78), smoother only on bare scratches
        const roughVal = clamp01(
          0.56 + (1 - ribH) * 0.12 + rustAmt * 0.22 - scratch * 0.26 + (wear - 0.5) * 0.12,
        );
        const rb = clampByte(roughVal * 255);
        rImg.data[idx] = rb;
        rImg.data[idx + 1] = rb;
        rImg.data[idx + 2] = rb;
        rImg.data[idx + 3] = 255;

        // Painted base metalness 0.18 -> metallic 0.78 on chipped vertical edge scratches
        const mVal = clamp01(0.18 * (1 - rustAmt) + (0.78 - 0.18) * scratch);
        const mb = clampByte(mVal * 255);
        mImg.data[idx] = mb;
        mImg.data[idx + 1] = mb;
        mImg.data[idx + 2] = mb;
        mImg.data[idx + 3] = 255;

        const hVal = clampByte((0.12 + ribH * 0.78 + (micro - 0.5) * 0.03) * 255);
        hImg.data[idx] = hVal;
        hImg.data[idx + 1] = hVal;
        hImg.data[idx + 2] = hVal;
        hImg.data[idx + 3] = 255;
      }
    }

    albedo.ctx.putImageData(aImg, 0, 0);
    rough.ctx.putImageData(rImg, 0, 0);
    height.ctx.putImageData(hImg, 0, 0);
    metal.ctx.putImageData(mImg, 0, 0);

    // Horizontal welded mid-panel seam
    albedo.ctx.fillStyle = 'rgba(12, 16, 20, 0.32)';
    albedo.ctx.fillRect(0, 254, size, 4);
    height.ctx.fillStyle = 'rgb(70, 70, 70)';
    height.ctx.fillRect(0, 254, size, 4);

    const map = this.canvasToTex(albedo.canvas, true);
    const roughnessMap = this.canvasToTex(rough.canvas, false);
    const metalnessMap = this.canvasToTex(metal.canvas, false);
    const normalMap = this.normalFromHeight(height.canvas, 3.8);

    return this.trackMat(
      new THREE.MeshStandardMaterial({
        map,
        roughnessMap,
        metalnessMap,
        normalMap,
        normalScale: new THREE.Vector2(1.15, 1.15),
        roughness: 1.0,
        metalness: 1.0,
        envMapIntensity: 0.78,
      }),
    );
  }

  /**
   * Transparent weathered container ID stencil plate (`BK-04 // 40FT`) for container flanks.
   */
  private buildContainerStencilDecal(): THREE.MeshStandardMaterial {
    const { canvas, ctx } = createCanvas(512, 256);
    ctx.clearRect(0, 0, 512, 256);

    ctx.strokeStyle = 'rgba(226, 230, 234, 0.65)';
    ctx.lineWidth = 4;
    ctx.strokeRect(18, 22, 476, 212);

    ctx.fillStyle = 'rgba(232, 236, 238, 0.78)';
    ctx.font = 'bold 58px "Courier New", monospace';
    ctx.fillText('BK-04 // 40FT', 38, 108);

    ctx.fillStyle = 'rgba(218, 174, 62, 0.74)';
    ctx.font = 'bold 26px "Courier New", monospace';
    ctx.fillText('TACTICAL OPS  //  ISO-45G1', 40, 158);

    ctx.fillStyle = 'rgba(215, 222, 228, 0.56)';
    ctx.font = 'bold 18px "Courier New", monospace';
    ctx.fillText('MAX GROSS 30,480 KG   TARE 3,750 KG', 40, 200);

    // Subtle weathered alpha dropouts across stencil lettering
    const img = ctx.getImageData(0, 0, 512, 256);
    for (let y = 0; y < 256; y++) {
      for (let x = 0; x < 512; x++) {
        const idx = (y * 512 + x) * 4;
        if (img.data[idx + 3] > 0) {
          const wear = periodicFbm(x / 512, y / 256, 14, 7, 3, 449);
          if (wear > 0.64) {
            img.data[idx + 3] = clampByte(img.data[idx + 3] * (1.0 - (wear - 0.64) * 2.4));
          }
        }
      }
    }
    ctx.putImageData(img, 0, 0);

    const map = this.canvasToTex(canvas, true, 1, 1);
    map.wrapS = THREE.ClampToEdgeWrapping;
    map.wrapT = THREE.ClampToEdgeWrapping;
    return this.trackMat(
      new THREE.MeshStandardMaterial({
        map,
        transparent: true,
        roughness: 0.72,
        metalness: 0.1,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -2,
      }),
    );
  }

  private buildDarkSteel(): THREE.MeshStandardMaterial {
    const size = 512;
    const albedo = createCanvas(size);
    const rough = createCanvas(size);
    const height = createCanvas(size);

    const aImg = albedo.ctx.createImageData(size, size);
    const rImg = rough.ctx.createImageData(size, size);
    const hImg = height.ctx.createImageData(size, size);

    for (let y = 0; y < size; y++) {
      const v = y / size;
      for (let x = 0; x < size; x++) {
        const u = x / size;
        const idx = (y * size + x) * 4;

        const brush = periodicFbm(u * 0.25, v, 4, 48, 3, 1103);
        const blotch = periodicFbm(u, v, 5, 5, 3, 1117);
        const fine = periodicValueNoise(u, v, 48, 48, 1129);

        const lum = 48 + brush * 20 + (blotch - 0.5) * 14 + (fine - 0.5) * 8;
        aImg.data[idx] = clampByte(lum * 0.92);
        aImg.data[idx + 1] = clampByte(lum * 0.99);
        aImg.data[idx + 2] = clampByte(lum * 1.12);
        aImg.data[idx + 3] = 255;

        const rVal = clamp01(0.32 + (1 - brush) * 0.1 + (blotch - 0.5) * 0.12);
        const rb = clampByte(rVal * 255);
        rImg.data[idx] = rb;
        rImg.data[idx + 1] = rb;
        rImg.data[idx + 2] = rb;
        rImg.data[idx + 3] = 255;

        const hVal = clampByte((0.5 + (brush - 0.5) * 0.24 + (fine - 0.5) * 0.06) * 255);
        hImg.data[idx] = hVal;
        hImg.data[idx + 1] = hVal;
        hImg.data[idx + 2] = hVal;
        hImg.data[idx + 3] = 255;
      }
    }

    albedo.ctx.putImageData(aImg, 0, 0);
    rough.ctx.putImageData(rImg, 0, 0);
    height.ctx.putImageData(hImg, 0, 0);

    albedo.ctx.strokeStyle = 'rgba(14, 17, 22, 0.52)';
    albedo.ctx.lineWidth = 3;
    albedo.ctx.strokeRect(2, 2, size - 4, size - 4);
    height.ctx.strokeStyle = 'rgb(40, 40, 40)';
    height.ctx.lineWidth = 3;
    height.ctx.strokeRect(2, 2, size - 4, size - 4);

    for (let i = 32; i < size; i += 64) {
      for (const edge of [18, size - 18]) {
        albedo.ctx.fillStyle = 'rgba(84, 94, 108, 0.72)';
        albedo.ctx.beginPath();
        albedo.ctx.arc(i, edge, 4.5, 0, Math.PI * 2);
        albedo.ctx.fill();

        height.ctx.fillStyle = 'rgb(235, 235, 235)';
        height.ctx.beginPath();
        height.ctx.arc(i, edge, 4.5, 0, Math.PI * 2);
        height.ctx.fill();
      }
    }

    const map = this.canvasToTex(albedo.canvas, true);
    const roughnessMap = this.canvasToTex(rough.canvas, false);
    const normalMap = this.normalFromHeight(height.canvas, 1.8);

    return this.trackMat(
      new THREE.MeshStandardMaterial({
        map,
        roughnessMap,
        normalMap,
        normalScale: new THREE.Vector2(0.8, 0.8),
        roughness: 1.0,
        metalness: 0.82,
        envMapIntensity: 1.3,
      }),
    );
  }

  private buildMetalGrate(): THREE.MeshStandardMaterial {
    const size = 512;
    const albedo = createCanvas(size);
    const rough = createCanvas(size);
    const height = createCanvas(size);

    albedo.ctx.fillStyle = '#242b33';
    albedo.ctx.fillRect(0, 0, size, size);
    rough.ctx.fillStyle = '#787878';
    rough.ctx.fillRect(0, 0, size, size);
    height.ctx.fillStyle = '#686868';
    height.ctx.fillRect(0, 0, size, size);

    const cell = 32;
    for (let gy = 0; gy < size; gy += cell) {
      for (let gx = 0; gx < size; gx += cell) {
        albedo.ctx.fillStyle = '#0d1116';
        albedo.ctx.fillRect(gx + 5, gy + 5, cell - 10, cell - 10);
        rough.ctx.fillStyle = '#c8c8c8';
        rough.ctx.fillRect(gx + 5, gy + 5, cell - 10, cell - 10);
        height.ctx.fillStyle = '#141414';
        height.ctx.fillRect(gx + 5, gy + 5, cell - 10, cell - 10);

        albedo.ctx.strokeStyle = '#53606e';
        albedo.ctx.lineWidth = 2;
        albedo.ctx.strokeRect(gx + 2, gy + 2, cell - 4, cell - 4);
        rough.ctx.strokeStyle = '#4a4a4a';
        rough.ctx.lineWidth = 2;
        rough.ctx.strokeRect(gx + 2, gy + 2, cell - 4, cell - 4);
        height.ctx.strokeStyle = '#e0e0e0';
        height.ctx.lineWidth = 2.5;
        height.ctx.strokeRect(gx + 2, gy + 2, cell - 4, cell - 4);

        height.ctx.fillStyle = '#ffffff';
        height.ctx.fillRect(gx - 2, gy - 2, 5, 5);
        albedo.ctx.fillStyle = '#6d7b8a';
        albedo.ctx.fillRect(gx - 1, gy - 1, 3, 3);
      }
    }

    const map = this.canvasToTex(albedo.canvas, true, 3, 1);
    const roughnessMap = this.canvasToTex(rough.canvas, false, 3, 1);
    const normalMap = this.normalFromHeight(height.canvas, 3.4, 3, 1);

    return this.trackMat(
      new THREE.MeshStandardMaterial({
        map,
        roughnessMap,
        normalMap,
        normalScale: new THREE.Vector2(1.25, 1.25),
        roughness: 1.0,
        metalness: 0.78,
        envMapIntensity: 1.2,
      }),
    );
  }

  private buildWoodCrate(): THREE.MeshStandardMaterial {
    const size = 512;
    const albedo = createCanvas(size);
    const rough = createCanvas(size);
    const height = createCanvas(size);
    const metal = createCanvas(size);

    const aImg = albedo.ctx.createImageData(size, size);
    const rImg = rough.ctx.createImageData(size, size);
    const hImg = height.ctx.createImageData(size, size);

    const planks = 6;
    const plankH = size / planks;

    for (let y = 0; y < size; y++) {
      const v = y / size;
      const plankIdx = Math.floor(y / plankH);
      const localY = (y % plankH) / plankH;
      const seamGap = localY < 0.045 || localY > 0.955;
      const plankTint = 0.88 + hash2i(plankIdx, 3, 1409) * 0.24;

      for (let x = 0; x < size; x++) {
        const u = x / size;
        const idx = (y * size + x) * 4;

        const grain = periodicFbm(u * 0.5, v * 4 + plankIdx * 0.37, 4, 24, 4, 1423 + plankIdx * 11);
        const fibers = periodicValueNoise(u, v * 8, 8, 64, 1433);
        const wear = periodicFbm(u, v, 5, 5, 3, 1447);

        let r = (108 + grain * 44 + (fibers - 0.5) * 16) * plankTint;
        let g = (84 + grain * 34 + (fibers - 0.5) * 12) * plankTint;
        let b = (56 + grain * 22 + (fibers - 0.5) * 8) * plankTint;

        if (seamGap) {
          r *= 0.28;
          g *= 0.28;
          b *= 0.28;
        }

        aImg.data[idx] = clampByte(r);
        aImg.data[idx + 1] = clampByte(g);
        aImg.data[idx + 2] = clampByte(b);
        aImg.data[idx + 3] = 255;

        const rVal = clamp01(0.76 + (1 - grain) * 0.16 + (wear - 0.5) * 0.08);
        const rb = clampByte(rVal * 255);
        rImg.data[idx] = rb;
        rImg.data[idx + 1] = rb;
        rImg.data[idx + 2] = rb;
        rImg.data[idx + 3] = 255;

        const hVal = clampByte((seamGap ? 0.12 : 0.56 + grain * 0.24 + (fibers - 0.5) * 0.1) * 255);
        hImg.data[idx] = hVal;
        hImg.data[idx + 1] = hVal;
        hImg.data[idx + 2] = hVal;
        hImg.data[idx + 3] = 255;
      }
    }

    albedo.ctx.putImageData(aImg, 0, 0);
    rough.ctx.putImageData(rImg, 0, 0);
    height.ctx.putImageData(hImg, 0, 0);

    metal.ctx.fillStyle = '#060606';
    metal.ctx.fillRect(0, 0, size, size);

    const frameW = 34;
    albedo.ctx.strokeStyle = 'rgba(78, 60, 38, 0.72)';
    albedo.ctx.lineWidth = frameW;
    albedo.ctx.strokeRect(frameW / 2, frameW / 2, size - frameW, size - frameW);
    height.ctx.strokeStyle = 'rgb(212, 212, 212)';
    height.ctx.lineWidth = frameW;
    height.ctx.strokeRect(frameW / 2, frameW / 2, size - frameW, size - frameW);

    const drawSteelStrap = (x: number, y: number, w: number, h: number) => {
      albedo.ctx.fillStyle = '#252b31';
      albedo.ctx.fillRect(x, y, w, h);
      rough.ctx.fillStyle = '#606060';
      rough.ctx.fillRect(x, y, w, h);
      metal.ctx.fillStyle = '#d4d4d4';
      metal.ctx.fillRect(x, y, w, h);
      height.ctx.fillStyle = 'rgb(240, 240, 240)';
      height.ctx.fillRect(x, y, w, h);
    };
    drawSteelStrap(0, 0, 56, 22);
    drawSteelStrap(0, 0, 22, 56);
    drawSteelStrap(size - 56, 0, 56, 22);
    drawSteelStrap(size - 22, 0, 22, 56);
    drawSteelStrap(0, size - 22, 56, 22);
    drawSteelStrap(0, size - 56, 22, 56);
    drawSteelStrap(size - 56, size - 22, 56, 22);
    drawSteelStrap(size - 22, size - 56, 22, 56);

    albedo.ctx.fillStyle = 'rgba(26, 28, 24, 0.76)';
    albedo.ctx.fillRect(66, 214, size - 132, 6);
    albedo.ctx.fillRect(66, 294, size - 132, 6);
    albedo.ctx.font = 'bold 28px "Courier New", monospace';
    albedo.ctx.fillText('5.56 NATO // ORD-04', 92, 266);

    const map = this.canvasToTex(albedo.canvas, true);
    const roughnessMap = this.canvasToTex(rough.canvas, false);
    const metalnessMap = this.canvasToTex(metal.canvas, false);
    const normalMap = this.normalFromHeight(height.canvas, 2.3);

    return this.trackMat(
      new THREE.MeshStandardMaterial({
        map,
        roughnessMap,
        metalnessMap,
        normalMap,
        normalScale: new THREE.Vector2(1.0, 1.0),
        roughness: 1.0,
        metalness: 1.0,
        envMapIntensity: 0.72,
      }),
    );
  }

  /**
   * Dedicated weathered heavy timber deck plank floor for shipping container interior:
   * longitudinal hardwood planks, recessed carriage bolts, damp foot-traffic grime,
   * and ZERO crate stencil markings.
   */
  private buildContainerWoodFloor(): THREE.MeshStandardMaterial {
    const size = 512;
    const albedo = createCanvas(size);
    const rough = createCanvas(size);
    const height = createCanvas(size);

    const aImg = albedo.ctx.createImageData(size, size);
    const rImg = rough.ctx.createImageData(size, size);
    const hImg = height.ctx.createImageData(size, size);

    const planks = 8;
    const plankW = size / planks;

    for (let y = 0; y < size; y++) {
      const v = y / size;
      for (let x = 0; x < size; x++) {
        const u = x / size;
        const idx = (y * size + x) * 4;

        const plankIdx = Math.floor(x / plankW);
        const localX = (x % plankW) / plankW;
        const seam = localX < 0.045 || localX > 0.955;
        const plankTone = 0.84 + hash2i(plankIdx, 7, 1553) * 0.30;

        // Longitudinal wood fibers running along V (container length)
        const grain = periodicFbm(u * 4 + plankIdx * 0.29, v * 0.5, 24, 4, 4, 1567 + plankIdx * 13);
        const dirt = periodicFbm(u, v, 4, 4, 3, 1579);
        // Subtle damp boot wear track down center of container walkway
        const centerWear = Math.exp(-Math.pow((u - 0.5) * 3.2, 2));

        let r = (76 + grain * 30) * plankTone * (1 - centerWear * 0.24 - dirt * 0.16);
        let g = (64 + grain * 24) * plankTone * (1 - centerWear * 0.24 - dirt * 0.16);
        let b = (50 + grain * 18) * plankTone * (1 - centerWear * 0.22 - dirt * 0.14);

        if (seam) {
          r *= 0.25;
          g *= 0.25;
          b *= 0.25;
        }

        aImg.data[idx] = clampByte(r);
        aImg.data[idx + 1] = clampByte(g);
        aImg.data[idx + 2] = clampByte(b);
        aImg.data[idx + 3] = 255;

        // Slightly damper/smoother in center foot-traffic lane, rough weathered edges
        const rVal = clamp01(0.80 - centerWear * 0.24 + (1 - grain) * 0.1);
        const rb = clampByte(rVal * 255);
        rImg.data[idx] = rb;
        rImg.data[idx + 1] = rb;
        rImg.data[idx + 2] = rb;
        rImg.data[idx + 3] = 255;

        const hVal = clampByte((seam ? 0.1 : 0.54 + grain * 0.26) * 255);
        hImg.data[idx] = hVal;
        hImg.data[idx + 1] = hVal;
        hImg.data[idx + 2] = hVal;
        hImg.data[idx + 3] = 255;
      }
    }

    albedo.ctx.putImageData(aImg, 0, 0);
    rough.ctx.putImageData(rImg, 0, 0);
    height.ctx.putImageData(hImg, 0, 0);

    // Countersunk deck carriage bolts along transverse cross-sill rows
    for (const by of [64, 192, 320, 448]) {
      for (let p = 0; p < planks; p++) {
        for (const bo of [0.28, 0.72]) {
          const bx = p * plankW + bo * plankW;
          albedo.ctx.fillStyle = 'rgba(24, 26, 28, 0.85)';
          albedo.ctx.beginPath();
          albedo.ctx.arc(bx, by, 3.2, 0, Math.PI * 2);
          albedo.ctx.fill();

          height.ctx.fillStyle = 'rgb(24, 24, 24)';
          height.ctx.beginPath();
          height.ctx.arc(bx, by, 3.8, 0, Math.PI * 2);
          height.ctx.fill();
        }
      }
    }

    const map = this.canvasToTex(albedo.canvas, true, 1, 4);
    const roughnessMap = this.canvasToTex(rough.canvas, false, 1, 4);
    const normalMap = this.normalFromHeight(height.canvas, 2.2, 1, 4);

    return this.trackMat(
      new THREE.MeshStandardMaterial({
        map,
        roughnessMap,
        normalMap,
        normalScale: new THREE.Vector2(0.95, 0.95),
        roughness: 1.0,
        metalness: 0.04,
        envMapIntensity: 0.75,
      }),
    );
  }

  /**
   * Coarse woven burlap jute sandbag material:
   * 3x lower weave frequency (Math.sin(u * Math.PI * 36)) so weave survives mipmapping at 2-5m;
   * dead-matte roughness 0.94, envMapIntensity 0.22 (zero plastic sheen!).
   */
  private buildSandbag(): THREE.MeshStandardMaterial {
    const size = 512;
    const albedo = createCanvas(size);
    const rough = createCanvas(size);
    const height = createCanvas(size);

    const aImg = albedo.ctx.createImageData(size, size);
    const rImg = rough.ctx.createImageData(size, size);
    const hImg = height.ctx.createImageData(size, size);

    for (let y = 0; y < size; y++) {
      const v = y / size;
      for (let x = 0; x < size; x++) {
        const u = x / size;
        const idx = (y * size + x) * 4;

        // Coarse mipmap-resilient woven burlap crosshatch (36 half-waves across bag)
        const wx = Math.sin(u * Math.PI * 36);
        const wy = Math.sin(v * Math.PI * 36);
        const weave = wx * wy * 0.5 + 0.5;
        const threadX = Math.abs(Math.sin(u * Math.PI * 18));
        const threadY = Math.abs(Math.sin(v * Math.PI * 18));
        const burlapH = Math.max(threadX, threadY) * 0.62 + weave * 0.38;

        const dirt = periodicFbm(u, v, 4, 4, 4, 1709);
        const dust = periodicFbm(u, v, 10, 10, 2, 1721);

        // Earthy neutral-tan military burlap (bright enough for subtle per-instance tinting!)
        const base = 0.80 + dirt * 0.26 + (dust - 0.5) * 0.14;
        const weaveShade = 0.80 + burlapH * 0.26;

        aImg.data[idx] = clampByte(132 * base * weaveShade);
        aImg.data[idx + 1] = clampByte(120 * base * weaveShade);
        aImg.data[idx + 2] = clampByte(96 * base * weaveShade);
        aImg.data[idx + 3] = 255;

        // Strictly matte woven jute fabric (0.91..0.98)
        const rVal = clamp01(0.91 + (1 - dirt) * 0.07);
        const rb = clampByte(rVal * 255);
        rImg.data[idx] = rb;
        rImg.data[idx + 1] = rb;
        rImg.data[idx + 2] = rb;
        rImg.data[idx + 3] = 255;

        const hVal = clampByte((0.24 + burlapH * 0.62 + (dirt - 0.5) * 0.14) * 255);
        hImg.data[idx] = hVal;
        hImg.data[idx + 1] = hVal;
        hImg.data[idx + 2] = hVal;
        hImg.data[idx + 3] = 255;
      }
    }

    albedo.ctx.putImageData(aImg, 0, 0);
    rough.ctx.putImageData(rImg, 0, 0);
    height.ctx.putImageData(hImg, 0, 0);

    // Coarse stitched edge seam
    albedo.ctx.strokeStyle = 'rgba(56, 48, 36, 0.72)';
    albedo.ctx.lineWidth = 5;
    albedo.ctx.setLineDash([12, 8]);
    albedo.ctx.strokeRect(20, 20, size - 40, size - 40);

    height.ctx.strokeStyle = 'rgb(245, 245, 245)';
    height.ctx.lineWidth = 6;
    height.ctx.setLineDash([12, 8]);
    height.ctx.strokeRect(20, 20, size - 40, size - 40);

    const map = this.canvasToTex(albedo.canvas, true);
    const roughnessMap = this.canvasToTex(rough.canvas, false);
    const normalMap = this.normalFromHeight(height.canvas, 2.1);

    return this.trackMat(
      new THREE.MeshStandardMaterial({
        map,
        roughnessMap,
        normalMap,
        normalScale: new THREE.Vector2(0.95, 0.95),
        roughness: 0.94,
        metalness: 0.0,
        envMapIntensity: 0.22,
      }),
    );
  }

  /**
   * Authentic rotary-cut birch/OSB ballistic killhouse plywood sheet:
   * subtle vertical wood fibers, natural oval knots, faint sheet seams,
   * small galvanized screw heads, damp bottom grime — ZERO wavy stripes or baked silhouettes!
   */
  private buildPlywoodWall(): THREE.MeshStandardMaterial {
    const size = 512;
    const albedo = createCanvas(size);
    const rough = createCanvas(size);
    const height = createCanvas(size);

    const aImg = albedo.ctx.createImageData(size, size);
    const rImg = rough.ctx.createImageData(size, size);
    const hImg = height.ctx.createImageData(size, size);

    // Natural oval knots distributed subtly across the 2 plywood sheets
    const knots: Array<[number, number, number, number]> = [
      [0.19, 0.28, 0.018, 0.042],
      [0.37, 0.69, 0.015, 0.036],
      [0.68, 0.22, 0.020, 0.048],
      [0.83, 0.61, 0.014, 0.032],
    ];

    for (let y = 0; y < size; y++) {
      const v = y / size;
      const bottomGrime = Math.pow(clamp01((v - 0.72) / 0.28), 1.6);

      for (let x = 0; x < size; x++) {
        const u = x / size;
        const idx = (y * size + x) * 4;

        // Two distinct vertical plywood sheets side-by-side (left/right sheet slight tonal shift)
        const sheetTone = x < 256 ? 1.0 : 0.94;
        const sheetOffset = x < 256 ? 0.0 : 0.37;

        // Subtle vertical birch wood fibers + gentle natural cathedral variation
        const fibers = periodicFbm(u * 2.0 + sheetOffset, v * 0.25, 28, 4, 4, 1901);
        const macroWood = periodicFbm(u + sheetOffset, v, 4, 3, 3, 1913);
        const microWood = periodicValueNoise(u, v, 64, 16, 1931);

        // Subtle knot darkening
        let knotDark = 0;
        for (const [ku, kv, rx, ry] of knots) {
          const du = (u - ku) / rx;
          const dv = (v - kv) / ry;
          const dist2 = du * du + dv * dv;
          if (dist2 < 1.6) {
            const k = Math.exp(-dist2 * 2.2);
            knotDark = Math.max(knotDark, k * 0.45);
          }
        }

        const tone =
          (0.76 + fibers * 0.18 + (macroWood - 0.5) * 0.14 + (microWood - 0.5) * 0.05) *
          sheetTone *
          (1 - knotDark) *
          (1 - bottomGrime * 0.36);

        aImg.data[idx] = clampByte(142 * tone);
        aImg.data[idx + 1] = clampByte(114 * tone);
        aImg.data[idx + 2] = clampByte(82 * tone);
        aImg.data[idx + 3] = 255;

        const rVal = clamp01(0.78 + (1 - fibers) * 0.12 - bottomGrime * 0.16);
        const rb = clampByte(rVal * 255);
        rImg.data[idx] = rb;
        rImg.data[idx + 1] = rb;
        rImg.data[idx + 2] = rb;
        rImg.data[idx + 3] = 255;

        const hVal = clampByte((0.54 + (fibers - 0.5) * 0.16 + (microWood - 0.5) * 0.1 - knotDark * 0.15) * 255);
        hImg.data[idx] = hVal;
        hImg.data[idx + 1] = hVal;
        hImg.data[idx + 2] = hVal;
        hImg.data[idx + 3] = 255;
      }
    }

    albedo.ctx.putImageData(aImg, 0, 0);
    rough.ctx.putImageData(rImg, 0, 0);
    height.ctx.putImageData(hImg, 0, 0);

    // Faint vertical sheet butt-joint seams at x = 0 and x = 256
    for (const sx of [0, 256]) {
      albedo.ctx.fillStyle = 'rgba(26, 20, 14, 0.58)';
      albedo.ctx.fillRect(sx, 0, 3, size);
      height.ctx.fillStyle = 'rgb(34, 34, 34)';
      height.ctx.fillRect(sx, 0, 3, size);
    }

    // Small galvanized drywall/wood screws along sheet perimeters
    const screwCols = [14, 242, 270, 498];
    for (const sx of screwCols) {
      for (let sy = 36; sy < size; sy += 96) {
        albedo.ctx.fillStyle = 'rgba(136, 144, 152, 0.72)';
        albedo.ctx.beginPath();
        albedo.ctx.arc(sx, sy, 2.4, 0, Math.PI * 2);
        albedo.ctx.fill();

        height.ctx.fillStyle = 'rgb(42, 42, 42)';
        height.ctx.beginPath();
        height.ctx.arc(sx, sy, 2.8, 0, Math.PI * 2);
        height.ctx.fill();
      }
    }

    const map = this.canvasToTex(albedo.canvas, true);
    const roughnessMap = this.canvasToTex(rough.canvas, false);
    const normalMap = this.normalFromHeight(height.canvas, 1.8);

    return this.trackMat(
      new THREE.MeshStandardMaterial({
        map,
        roughnessMap,
        normalMap,
        normalScale: new THREE.Vector2(0.85, 0.85),
        roughness: 1.0,
        metalness: 0.02,
        envMapIntensity: 0.55,
      }),
    );
  }

  /**
   * Dedicated 1:2 vertical shooting-range silhouette cardboard target board
   * with crisp bullseye rings, head/chest scoring zones, and clustered bullet scars.
   */
  private buildTargetBoard(): THREE.MeshStandardMaterial {
    const w = 256;
    const h = 512;
    const albedo = createCanvas(w, h);
    const height = createCanvas(w, h);

    // Kraft cardboard base with subtle pulp fibers
    const aImg = albedo.ctx.createImageData(w, h);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const idx = (y * w + x) * 4;
        const n = periodicFbm(x / w, y / h, 6, 12, 3, 2503);
        const f = periodicValueNoise(x / w, y / h, 32, 64, 2521);
        const tone = 0.86 + n * 0.16 + (f - 0.5) * 0.06;
        aImg.data[idx] = clampByte(178 * tone);
        aImg.data[idx + 1] = clampByte(150 * tone);
        aImg.data[idx + 2] = clampByte(108 * tone);
        aImg.data[idx + 3] = 255;
      }
    }
    albedo.ctx.putImageData(aImg, 0, 0);
    height.ctx.fillStyle = '#888888';
    height.ctx.fillRect(0, 0, w, h);

    const ctx = albedo.ctx;
    // Outer kraft cardboard border & tactical target header
    ctx.strokeStyle = 'rgba(34, 30, 26, 0.72)';
    ctx.lineWidth = 4;
    ctx.strokeRect(10, 10, w - 20, h - 20);

    ctx.fillStyle = 'rgba(34, 34, 36, 0.82)';
    ctx.font = 'bold 16px "Courier New", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('KILLHOUSE // T-04', w / 2, 36);

    // Crisp human tactical torso & head silhouette (properly proportioned to 1:2!)
    ctx.fillStyle = 'rgba(26, 30, 34, 0.88)';
    // Head box
    ctx.beginPath();
    ctx.roundRect(w / 2 - 28, 66, 56, 72, 16);
    ctx.fill();
    // Neck
    ctx.fillRect(w / 2 - 14, 134, 28, 22);
    // Shoulders & torso
    ctx.beginPath();
    ctx.moveTo(w / 2 - 86, 184);
    ctx.quadraticCurveTo(w / 2, 146, w / 2 + 86, 184);
    ctx.lineTo(w / 2 + 74, 438);
    ctx.lineTo(w / 2 - 74, 438);
    ctx.closePath();
    ctx.fill();

    // Crisp white/cream scoring zones: head A-box, chest A-zone, concentric bullseye rings
    ctx.strokeStyle = 'rgba(226, 222, 210, 0.68)';
    ctx.lineWidth = 2;
    ctx.strokeRect(w / 2 - 16, 80, 32, 40); // Head A-zone
    ctx.strokeRect(w / 2 - 36, 204, 72, 122); // Chest A-zone

    for (const r of [14, 30, 48]) {
      ctx.beginPath();
      ctx.arc(w / 2, 258, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(w / 2 - 10, 258);
    ctx.lineTo(w / 2 + 10, 258);
    ctx.moveTo(w / 2, 248);
    ctx.lineTo(w / 2, 268);
    ctx.stroke();

    // Tightly grouped tactical 5.56 bullet holes in chest & head A-zones
    const rng = createRng(2549);
    const punchHole = (bx: number, by: number, rad: number) => {
      ctx.fillStyle = 'rgba(196, 168, 122, 0.72)';
      ctx.beginPath();
      ctx.arc(bx, by, rad + 2.0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(12, 10, 10, 0.94)';
      ctx.beginPath();
      ctx.arc(bx, by, rad, 0, Math.PI * 2);
      ctx.fill();

      height.ctx.fillStyle = 'rgb(18, 18, 18)';
      height.ctx.beginPath();
      height.ctx.arc(bx, by, rad + 1.0, 0, Math.PI * 2);
      height.ctx.fill();
    };

    for (let i = 0; i < 14; i++) {
      punchHole(w / 2 + (rng() - 0.5) * 58, 256 + (rng() - 0.5) * 68, 2.4 + rng() * 1.8);
    }
    for (let i = 0; i < 4; i++) {
      punchHole(w / 2 + (rng() - 0.5) * 26, 100 + (rng() - 0.5) * 28, 2.2 + rng() * 1.5);
    }

    const map = this.canvasToTex(albedo.canvas, true, 1, 1);
    map.wrapS = THREE.ClampToEdgeWrapping;
    map.wrapT = THREE.ClampToEdgeWrapping;
    const normalMap = this.normalFromHeight(height.canvas, 1.8, 1, 1);
    normalMap.wrapS = THREE.ClampToEdgeWrapping;
    normalMap.wrapT = THREE.ClampToEdgeWrapping;

    return this.trackMat(
      new THREE.MeshStandardMaterial({
        map,
        normalMap,
        normalScale: new THREE.Vector2(0.7, 0.7),
        roughness: 0.92,
        metalness: 0.0,
        envMapIntensity: 0.3,
      }),
    );
  }

  private buildHazardTrim(): THREE.MeshStandardMaterial {
    const size = 512;
    const albedo = createCanvas(size);
    const rough = createCanvas(size);
    const height = createCanvas(size);

    const ctx = albedo.ctx;
    ctx.fillStyle = '#c49622';
    ctx.fillRect(0, 0, size, size);

    ctx.fillStyle = '#181c20';
    const stripe = 64;
    for (let i = -size; i < size * 2; i += stripe * 2) {
      ctx.beginPath();
      ctx.moveTo(i, size);
      ctx.lineTo(i + stripe, size);
      ctx.lineTo(i + stripe + size, 0);
      ctx.lineTo(i + size, 0);
      ctx.closePath();
      ctx.fill();
    }

    const img = ctx.getImageData(0, 0, size, size);
    const rImg = rough.ctx.createImageData(size, size);
    const hImg = height.ctx.createImageData(size, size);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const idx = (y * size + x) * 4;
        const w = periodicFbm(x / size, y / size, 10, 10, 3, 2111);
        const grime = 0.84 + w * 0.24;
        img.data[idx] = clampByte(img.data[idx] * grime);
        img.data[idx + 1] = clampByte(img.data[idx + 1] * grime);
        img.data[idx + 2] = clampByte(img.data[idx + 2] * grime);

        const rb = clampByte((0.46 + (1 - w) * 0.22) * 255);
        rImg.data[idx] = rb;
        rImg.data[idx + 1] = rb;
        rImg.data[idx + 2] = rb;
        rImg.data[idx + 3] = 255;

        const hb = clampByte((0.5 + (w - 0.5) * 0.14) * 255);
        hImg.data[idx] = hb;
        hImg.data[idx + 1] = hb;
        hImg.data[idx + 2] = hb;
        hImg.data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    rough.ctx.putImageData(rImg, 0, 0);
    height.ctx.putImageData(hImg, 0, 0);

    const map = this.canvasToTex(albedo.canvas, true, 2, 1);
    const roughnessMap = this.canvasToTex(rough.canvas, false, 2, 1);
    const normalMap = this.normalFromHeight(height.canvas, 1.0, 2, 1);

    return this.trackMat(
      new THREE.MeshStandardMaterial({
        map,
        roughnessMap,
        normalMap,
        normalScale: new THREE.Vector2(0.45, 0.45),
        roughness: 1.0,
        metalness: 0.3,
        envMapIntensity: 0.9,
      }),
    );
  }

  /**
   * Matte industrial painted safety-yellow steel for portable halogen work-light tripods
   * (replaces zebra hazard stripes on tripod legs!).
   */
  private buildTripodYellow(): THREE.MeshStandardMaterial {
    const size = 256;
    const albedo = createCanvas(size);
    const img = albedo.ctx.createImageData(size, size);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const idx = (y * size + x) * 4;
        const w = periodicFbm(x / size, y / size, 6, 6, 3, 2179);
        const shade = 0.84 + w * 0.24;
        img.data[idx] = clampByte(196 * shade);
        img.data[idx + 1] = clampByte(146 * shade);
        img.data[idx + 2] = clampByte(34 * shade);
        img.data[idx + 3] = 255;
      }
    }
    albedo.ctx.putImageData(img, 0, 0);
    const map = this.canvasToTex(albedo.canvas, true);
    return this.trackMat(
      new THREE.MeshStandardMaterial({
        map,
        roughness: 0.56,
        metalness: 0.3,
        envMapIntensity: 0.85,
      }),
    );
  }

  private buildRubberTire(): THREE.MeshStandardMaterial {
    const size = 256;
    const albedo = createCanvas(size);
    const height = createCanvas(size);

    albedo.ctx.fillStyle = '#1b1f24';
    albedo.ctx.fillRect(0, 0, size, size);
    height.ctx.fillStyle = '#585858';
    height.ctx.fillRect(0, 0, size, size);

    for (let y = 0; y < size; y += 24) {
      for (let x = 0; x < size; x += 32) {
        albedo.ctx.fillStyle = '#252a30';
        albedo.ctx.fillRect(x + 4, y + 4, 22, 14);
        height.ctx.fillStyle = '#d4d4d4';
        height.ctx.fillRect(x + 4, y + 4, 22, 14);
      }
    }

    const map = this.canvasToTex(albedo.canvas, true, 4, 2);
    const normalMap = this.normalFromHeight(height.canvas, 2.4, 4, 2);

    return this.trackMat(
      new THREE.MeshStandardMaterial({
        map,
        normalMap,
        normalScale: new THREE.Vector2(1.0, 1.0),
        roughness: 0.86,
        metalness: 0.04,
        envMapIntensity: 0.5,
      }),
    );
  }

  /**
   * Distressed matte-satin industrial oil drum with chipped band edges,
   * vertical rust/oil drips from rim, subtle "JP-8 // FLAMMABLE" stencil,
   * metalness 0.36, roughness 0.54..0.78 (zero candy-cane plastic sheen!).
   */
  private buildOilDrum(): THREE.MeshStandardMaterial {
    const size = 512;
    const albedo = createCanvas(size);
    const rough = createCanvas(size);
    const height = createCanvas(size);

    const aImg = albedo.ctx.createImageData(size, size);
    const rImg = rough.ctx.createImageData(size, size);
    const hImg = height.ctx.createImageData(size, size);

    for (let y = 0; y < size; y++) {
      const v = y / size;
      const hoop =
        Math.exp(-Math.pow((v - 0.33) * 32, 2)) +
        Math.exp(-Math.pow((v - 0.67) * 32, 2)) +
        Math.exp(-Math.pow((v - 0.04) * 40, 2)) +
        Math.exp(-Math.pow((v - 0.96) * 40, 2));

      // Vertical oil/rust drips originating from the top rim
      const topDripEnv = Math.exp(-v * 2.8);

      for (let x = 0; x < size; x++) {
        const u = x / size;
        const idx = (y * size + x) * 4;

        const wear = periodicFbm(u, v, 5, 5, 4, 2311);
        const edgeWear = periodicFbm(u, v, 14, 14, 3, 2333);
        const dripMask = periodicFbm(u * 2.2, v * 0.2, 18, 4, 3, 2347);

        const dripAmt = topDripEnv * smoothstep(clamp01((dripMask - 0.50) / 0.22));
        const rust = clamp01(
          (wear - 0.58) * 2.6 + hoop * 0.48 * smoothstep(clamp01((edgeWear - 0.42) / 0.25)) + dripAmt * 0.42,
        );

        // Distressed white center band with organic chipped boundaries
        const bandDist = Math.abs(v - 0.50);
        const bandEdgeJitter = (edgeWear - 0.5) * 0.045;
        const bandMask =
          smoothstep(clamp01((0.125 + bandEdgeJitter - bandDist) / 0.015)) *
          (1.0 - smoothstep(clamp01((edgeWear - 0.66) / 0.14)) * 0.78);

        // Muted weathered industrial rust-crimson + weathered chalky band
        let r = 84 * (1 - bandMask) + 148 * bandMask;
        let g = 34 * (1 - bandMask) + 144 * bandMask;
        let b = 30 * (1 - bandMask) + 134 * bandMask;

        // Blend rust & dark oil drip stains
        r = r * (1 - rust) + 82 * rust;
        g = g * (1 - rust) + 46 * rust;
        b = b * (1 - rust) + 28 * rust;

        const oilStain = 1 - dripAmt * 0.45;
        const shade = (0.78 + wear * 0.28) * oilStain;
        aImg.data[idx] = clampByte(r * shade);
        aImg.data[idx + 1] = clampByte(g * shade);
        aImg.data[idx + 2] = clampByte(b * shade);
        aImg.data[idx + 3] = 255;

        // Matte-satin roughness 0.54..0.78
        const rVal = clamp01(0.54 + rust * 0.22 + (1 - wear) * 0.08 - dripAmt * 0.08);
        const rb = clampByte(rVal * 255);
        rImg.data[idx] = rb;
        rImg.data[idx + 1] = rb;
        rImg.data[idx + 2] = rb;
        rImg.data[idx + 3] = 255;

        const hVal = clampByte(clamp01(0.42 + hoop * 0.50 + (wear - 0.5) * 0.08) * 255);
        hImg.data[idx] = hVal;
        hImg.data[idx + 1] = hVal;
        hImg.data[idx + 2] = hVal;
        hImg.data[idx + 3] = 255;
      }
    }

    albedo.ctx.putImageData(aImg, 0, 0);
    rough.ctx.putImageData(rImg, 0, 0);
    height.ctx.putImageData(hImg, 0, 0);

    // Subtle weathered "JP-8 // FLAMMABLE" stencil across center band
    albedo.ctx.fillStyle = 'rgba(26, 24, 22, 0.72)';
    albedo.ctx.font = 'bold 24px "Courier New", monospace';
    albedo.ctx.fillText('JP-8 // FLAMMABLE', 42, 264);
    albedo.ctx.fillText('JP-8 // FLAMMABLE', 298, 264);

    const map = this.canvasToTex(albedo.canvas, true);
    const roughnessMap = this.canvasToTex(rough.canvas, false);
    const normalMap = this.normalFromHeight(height.canvas, 2.6);

    return this.trackMat(
      new THREE.MeshStandardMaterial({
        map,
        roughnessMap,
        normalMap,
        normalScale: new THREE.Vector2(1.0, 1.0),
        roughness: 1.0,
        metalness: 0.36,
        envMapIntensity: 0.72,
      }),
    );
  }

  /**
   * 512x256 procedural industrial clerestory warehouse window with dark steel 6x2 mullions,
   * frosted grime glass, silhouetted interior trusses, and warm ceiling glow (or dim slate).
   */
  private buildWarehouseWindow(lit: boolean): THREE.MeshStandardMaterial {
    const w = 512;
    const h = 256;
    const albedo = createCanvas(w, h);
    const emissive = createCanvas(w, h);
    const rough = createCanvas(w, h);
    const height = createCanvas(w, h);

    const aCtx = albedo.ctx;
    const eCtx = emissive.ctx;
    const rCtx = rough.ctx;
    const hCtx = height.ctx;

    // 1. Interior glow gradient behind frosted industrial glass
    if (lit) {
      const grad = aCtx.createRadialGradient(w * 0.5, h * 0.24, 18, w * 0.5, h * 0.52, w * 0.62);
      grad.addColorStop(0.0, '#ffdfa8');
      grad.addColorStop(0.38, '#d49a52');
      grad.addColorStop(0.76, '#5c4128');
      grad.addColorStop(1.0, '#221c18');
      aCtx.fillStyle = grad;
      aCtx.fillRect(0, 0, w, h);

      const eGrad = eCtx.createRadialGradient(w * 0.5, h * 0.24, 14, w * 0.5, h * 0.55, w * 0.58);
      eGrad.addColorStop(0.0, '#ffcf86');
      eGrad.addColorStop(0.42, '#b97b38');
      eGrad.addColorStop(0.82, '#3d2714');
      eGrad.addColorStop(1.0, '#0a0806');
      eCtx.fillStyle = eGrad;
      eCtx.fillRect(0, 0, w, h);
    } else {
      const grad = aCtx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0.0, '#253548');
      grad.addColorStop(0.55, '#172230');
      grad.addColorStop(1.0, '#0e151f');
      aCtx.fillStyle = grad;
      aCtx.fillRect(0, 0, w, h);

      const eGrad = eCtx.createLinearGradient(0, 0, 0, h);
      eGrad.addColorStop(0.0, '#203347');
      eGrad.addColorStop(1.0, '#080e16');
      eCtx.fillStyle = eGrad;
      eCtx.fillRect(0, 0, w, h);
    }

    // 2. Subtle silhouetted interior warehouse roof trusses & hanging conduit behind frosted glass
    const drawInteriorTruss = (ctx: CanvasRenderingContext2D, color: string) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(0, 46);
      ctx.lineTo(w, 46);
      for (let x = 24; x < w; x += 84) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x + 42, 46);
        ctx.lineTo(x + 84, 0);
      }
      ctx.stroke();

      // Subtle lower grime band on glass
      const grimeGrad = ctx.createLinearGradient(0, h * 0.58, 0, h);
      grimeGrad.addColorStop(0, 'rgba(12, 16, 20, 0.0)');
      grimeGrad.addColorStop(1, 'rgba(12, 16, 20, 0.72)');
      ctx.fillStyle = grimeGrad;
      ctx.fillRect(0, h * 0.58, w, h * 0.42);
    };
    drawInteriorTruss(aCtx, 'rgba(14, 18, 22, 0.58)');
    drawInteriorTruss(eCtx, 'rgba(8, 10, 12, 0.75)');

    // 3. Subtle frosted glass rain/grime streak variation
    const rng = createRng(lit ? 2707 : 2729);
    for (let i = 0; i < 42; i++) {
      const gx = rng() * w;
      const gw = 4 + rng() * 14;
      const gAlpha = 0.05 + rng() * 0.14;
      aCtx.fillStyle = `rgba(14, 18, 24, ${gAlpha})`;
      aCtx.fillRect(gx, 0, gw, h);
      eCtx.fillStyle = `rgba(0, 0, 0, ${gAlpha * 1.4})`;
      eCtx.fillRect(gx, 0, gw, h);
    }

    // Glass base roughness (smooth frosted reflection) & height
    rCtx.fillStyle = lit ? '#484848' : '#3a3a3a';
    rCtx.fillRect(0, 0, w, h);
    hCtx.fillStyle = '#383838';
    hCtx.fillRect(0, 0, w, h);

    // 4. Crisp dark steel 6x2 structural window mullion grid & outer steel sash
    const drawMullions = (ctx: CanvasRenderingContext2D, color: string) => {
      ctx.fillStyle = color;
      // Outer sash frame
      ctx.fillRect(0, 0, w, 14);
      ctx.fillRect(0, h - 14, w, 14);
      ctx.fillRect(0, 0, 14, h);
      ctx.fillRect(w - 14, 0, 14, h);
      // Horizontal center transom bar (2 rows)
      ctx.fillRect(0, h / 2 - 6, w, 12);
      // 5 vertical mullions (6 columns)
      for (let c = 1; c < 6; c++) {
        const mx = Math.round((c / 6) * w) - 5;
        ctx.fillRect(mx, 0, 10, h);
      }
    };
    drawMullions(aCtx, '#151c24');
    drawMullions(eCtx, '#000000');
    drawMullions(rCtx, '#8c8c8c');
    drawMullions(hCtx, '#ececec');

    const map = this.canvasToTex(albedo.canvas, true, 1, 1);
    const emissiveMap = this.canvasToTex(emissive.canvas, true, 1, 1);
    const roughnessMap = this.canvasToTex(rough.canvas, false, 1, 1);
    const normalMap = this.normalFromHeight(height.canvas, 2.2, 1, 1);

    for (const t of [map, emissiveMap, roughnessMap, normalMap]) {
      t.wrapS = THREE.ClampToEdgeWrapping;
      t.wrapT = THREE.ClampToEdgeWrapping;
    }

    return this.trackMat(
      new THREE.MeshStandardMaterial({
        map,
        emissive: new THREE.Color(0xffffff),
        emissiveMap,
        emissiveIntensity: lit ? 1.35 : 0.22,
        roughnessMap,
        normalMap,
        normalScale: new THREE.Vector2(0.85, 0.85),
        roughness: 1.0,
        metalness: 0.25,
        envMapIntensity: 1.1,
      }),
    );
  }

  public dispose(): void {
    for (const tex of this.textures) {
      tex.dispose();
    }
    this.textures.length = 0;

    for (const mat of this.allMaterials) {
      mat.dispose();
    }
    this.allMaterials.length = 0;

    this.envRT.dispose();
  }
}

export function createProceduralPBR(renderer: THREE.WebGLRenderer): ProceduralPBR {
  return new ProceduralPBR(renderer);
}
