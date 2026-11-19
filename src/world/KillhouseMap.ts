import * as THREE from 'three';
import { createProceduralPBR, type ProceduralPBR } from '../textures/ProceduralPBR';
import type { CoverPoint, MapData, QAAnchor, SurfaceType, WorldCollider } from '../types';

const HALF_SIZE = 22;
const WALL_HEIGHT = 6.5;
const WALL_THICK = 0.8;

/**
 * Projects consistent world-meter UVs onto any BoxGeometry so narrow piers, thin 0.24m
 * wall edges, and broad panels never stretch or distort textures.
 */
function applyBoxWorldUVs(
  geo: THREE.BoxGeometry,
  w: number,
  h: number,
  d: number,
  tileMeters = 2.4,
): THREE.BoxGeometry {
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const norm = geo.attributes.normal as THREE.BufferAttribute;
  const uv = geo.attributes.uv as THREE.BufferAttribute;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const nx = Math.abs(norm.getX(i));
    const ny = Math.abs(norm.getY(i));

    let u: number;
    let v: number;
    if (nx > 0.7) {
      // ±X face: spans Z and Y
      u = (z + d * 0.5) / tileMeters;
      v = (y + h * 0.5) / tileMeters;
    } else if (ny > 0.7) {
      // ±Y face: spans X and Z
      u = (x + w * 0.5) / tileMeters;
      v = (z + d * 0.5) / tileMeters;
    } else {
      // ±Z face: spans X and Y
      u = (x + w * 0.5) / tileMeters;
      v = (y + h * 0.5) / tileMeters;
    }
    uv.setXY(i, u, v);
  }
  uv.needsUpdate = true;
  return geo;
}

/**
 * Creates a soft circular radial sprite texture for low-altitude backlit courtyard mist.
 */
function createMistSpriteTexture(): THREE.CanvasTexture {
  const size = 96;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0.0, 'rgba(255, 255, 255, 0.75)');
    grad.addColorStop(0.32, 'rgba(220, 232, 248, 0.36)');
    grad.addColorStop(0.7, 'rgba(175, 200, 230, 0.08)');
    grad.addColorStop(1.0, 'rgba(155, 185, 220, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Creates soft dark contact-AO shadow textures (rounded box & radial circle) so props
 * sit heavily anchored to the rain-slicked asphalt.
 */
function createContactShadowTextures(): {
  rectTex: THREE.CanvasTexture;
  roundTex: THREE.CanvasTexture;
} {
  // 1. Soft feathered rectangular contact shadow
  const rectCanvas = document.createElement('canvas');
  rectCanvas.width = 128;
  rectCanvas.height = 128;
  const rCtx = rectCanvas.getContext('2d');
  if (rCtx) {
    const img = rCtx.createImageData(128, 128);
    for (let y = 0; y < 128; y++) {
      const ny = Math.abs((y / 127) * 2 - 1); // 0 center .. 1 edge
      for (let x = 0; x < 128; x++) {
        const nx = Math.abs((x / 127) * 2 - 1);
        const dx = Math.max(0, nx - 0.42) / 0.58;
        const dy = Math.max(0, ny - 0.42) / 0.58;
        const dist = Math.min(1, Math.hypot(dx, dy));
        const falloff = Math.pow(1 - dist, 1.9);
        const idx = (y * 128 + x) * 4;
        img.data[idx] = 6;
        img.data[idx + 1] = 8;
        img.data[idx + 2] = 12;
        img.data[idx + 3] = Math.round(falloff * 255);
      }
    }
    rCtx.putImageData(img, 0, 0);
  }
  const rectTex = new THREE.CanvasTexture(rectCanvas);
  rectTex.colorSpace = THREE.SRGBColorSpace;
  rectTex.needsUpdate = true;

  // 2. Soft radial contact shadow
  const roundCanvas = document.createElement('canvas');
  roundCanvas.width = 128;
  roundCanvas.height = 128;
  const cCtx = roundCanvas.getContext('2d');
  if (cCtx) {
    const grad = cCtx.createRadialGradient(64, 64, 8, 64, 64, 62);
    grad.addColorStop(0.0, 'rgba(5, 7, 11, 1.0)');
    grad.addColorStop(0.48, 'rgba(5, 7, 11, 0.72)');
    grad.addColorStop(0.78, 'rgba(5, 7, 11, 0.24)');
    grad.addColorStop(1.0, 'rgba(5, 7, 11, 0.0)');
    cCtx.fillStyle = grad;
    cCtx.fillRect(0, 0, 128, 128);
  }
  const roundTex = new THREE.CanvasTexture(roundCanvas);
  roundTex.colorSpace = THREE.SRGBColorSpace;
  roundTex.needsUpdate = true;

  return { rectTex, roundTex };
}

/**
 * Creates a crisp transparent canvas decal texture for ground tactical staging markings.
 */
function createGroundStagingDecalTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(218, 168, 52, 0.56)';
    ctx.lineWidth = 9;

    const m = 28;
    const len = 84;
    const drawCorner = (x: number, y: number, dx: number, dy: number) => {
      ctx.beginPath();
      ctx.moveTo(x + dx * len, y);
      ctx.lineTo(x, y);
      ctx.lineTo(x, y + dy * len);
      ctx.stroke();
    };
    drawCorner(m, m, 1, 1);
    drawCorner(w - m, m, -1, 1);
    drawCorner(m, h - m, 1, -1);
    drawCorner(w - m, h - m, -1, -1);

    ctx.strokeStyle = 'rgba(210, 220, 232, 0.24)';
    ctx.lineWidth = 4;
    ctx.setLineDash([18, 14]);
    ctx.strokeRect(56, 56, w - 112, h - 112);
    ctx.setLineDash([]);

    ctx.fillStyle = 'rgba(218, 168, 52, 0.42)';
    for (let i = 0; i < 2; i++) {
      const cy = 175 + i * 54;
      ctx.beginPath();
      ctx.moveTo(w / 2, cy - 26);
      ctx.lineTo(w / 2 + 64, cy + 12);
      ctx.lineTo(w / 2 + 44, cy + 26);
      ctx.lineTo(w / 2, cy - 2);
      ctx.lineTo(w / 2 - 44, cy + 26);
      ctx.lineTo(w / 2 - 64, cy + 12);
      ctx.closePath();
      ctx.fill();
    }

    ctx.fillStyle = 'rgba(225, 232, 238, 0.52)';
    ctx.font = 'bold 34px "Courier New", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('ENTRY // SECTOR 04', w / 2, 344);
    ctx.fillStyle = 'rgba(218, 168, 52, 0.50)';
    ctx.font = 'bold 20px "Courier New", monospace';
    ctx.fillText('LIVE FIRE KILLHOUSE', w / 2, 378);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Creates a faded weathered tactical corridor lane guide decal (dashed yellow border + chevron)
 * placed intentionally ONLY in open walkable corridors (never cutting under walls or props!).
 */
function createLaneGuideDecalTexture(): THREE.CanvasTexture {
  const w = 256;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, w, h);

    // Subtle worn yellow tactical side boundary dashes
    ctx.fillStyle = 'rgba(206, 158, 46, 0.36)';
    for (let y = 18; y < h - 24; y += 92) {
      ctx.fillRect(18, y, 10, 56);
      ctx.fillRect(w - 28, y, 10, 56);
    }

    // Center subtle faded forward lane arrow
    ctx.fillStyle = 'rgba(208, 214, 222, 0.24)';
    ctx.beginPath();
    ctx.moveTo(w / 2, 168);
    ctx.lineTo(w / 2 + 46, 232);
    ctx.lineTo(w / 2 + 24, 232);
    ctx.lineTo(w / 2 + 24, 344);
    ctx.lineTo(w / 2 - 24, 344);
    ctx.lineTo(w / 2 - 24, 232);
    ctx.lineTo(w / 2 - 46, 232);
    ctx.closePath();
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Creates a crisp transparent CQB door-frame breach stencil decal (`01 // BREACH`, `02`, etc.).
 */
function createBreachStencilTexture(
  code: string,
  label: string,
  accentColor = 'rgba(224, 166, 46, 0.90)',
): THREE.CanvasTexture {
  const w = 256;
  const h = 128;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, w, h);

    // Subtle dark tactical backing plaque with stenciled corner ticks
    ctx.fillStyle = 'rgba(14, 18, 24, 0.78)';
    ctx.fillRect(10, 14, w - 20, h - 28);

    ctx.fillStyle = accentColor;
    ctx.fillRect(10, 14, w - 20, 6);
    ctx.fillRect(10, h - 20, w - 20, 4);

    // Large military stencil room number + action label
    ctx.fillStyle = 'rgba(232, 236, 240, 0.92)';
    ctx.font = 'bold 52px "Courier New", monospace';
    ctx.textBaseline = 'middle';
    ctx.fillText(code, 22, 62);

    ctx.fillStyle = accentColor;
    ctx.font = 'bold 24px "Courier New", monospace';
    ctx.fillText(label, 96, 52);

    ctx.fillStyle = 'rgba(195, 206, 218, 0.72)';
    ctx.font = 'bold 14px "Courier New", monospace';
    ctx.fillText('CQB // SEC-04', 96, 82);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Creates a crisp tiny rain-splash glint sprite (bright splash crown + subtle mist ring)
 * for zero-allocation rain impact glints skimming wet asphalt and Jersey barriers.
 */
function createSplashSpriteTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, size, size);
    // Soft outer splash ring
    ctx.strokeStyle = 'rgba(205, 228, 252, 0.72)';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(32, 36, 18, 0, Math.PI * 2);
    ctx.stroke();

    // Bright upward water droplet crown core
    const grad = ctx.createRadialGradient(32, 28, 1, 32, 30, 16);
    grad.addColorStop(0.0, 'rgba(255, 255, 255, 0.95)');
    grad.addColorStop(0.45, 'rgba(198, 224, 250, 0.45)');
    grad.addColorStop(1.0, 'rgba(165, 205, 242, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Builds an authentic beveled New Jersey F-shape concrete barrier geometry
 * centered in X/Z with its base grounded cleanly at y = 0 and world-aligned UVs.
 */
function createJerseyBarrierGeometry(length = 2.6): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-0.31, 0.0);
  shape.lineTo(0.31, 0.0);
  shape.lineTo(0.31, 0.14);
  shape.lineTo(0.19, 0.34);
  shape.lineTo(0.11, 1.02);
  shape.lineTo(0.08, 1.06);
  shape.lineTo(-0.08, 1.06);
  shape.lineTo(-0.11, 1.02);
  shape.lineTo(-0.19, 0.34);
  shape.lineTo(-0.31, 0.14);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: length,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.015,
    bevelSegments: 2,
    curveSegments: 1,
  });
  geo.translate(0, 0, -length * 0.5);
  geo.rotateY(Math.PI / 2);
  geo.computeBoundingBox();
  if (geo.boundingBox) {
    geo.translate(0, -geo.boundingBox.min.y, 0);
  }
  geo.computeVertexNormals();

  // World-aligned UVs: v=1 at crest (canvas y=0), v=0 at floor base (canvas y=512)
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const norm = geo.attributes.normal as THREE.BufferAttribute;
  const uv = geo.attributes.uv as THREE.BufferAttribute;
  const maxH = geo.boundingBox ? Math.max(0.01, geo.boundingBox.max.y) : 1.06;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const nx = norm.getX(i);
    const vCoord = y / maxH;
    const uCoord = Math.abs(nx) > 0.72 ? (z + 0.34) / 0.68 : (x + length * 0.5) / length;
    uv.setXY(i, uCoord, vCoord);
  }
  uv.needsUpdate = true;

  return geo;
}

/**
 * Sculpts a plump, pillow-shaped burlap sandbag geometry grounded flush at y = 0.
 */
function createSandbagGeometry(): THREE.BufferGeometry {
  const w = 0.64;
  const h = 0.22;
  const d = 0.36;
  const geo = new THREE.BoxGeometry(w, h, d, 8, 4, 5);
  const pos = geo.attributes.position as THREE.BufferAttribute;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);

    const nx = x / (w * 0.5);
    const ny = y / (h * 0.5);
    const nz = z / (d * 0.5);

    const bulgeX = Math.cos(nx * Math.PI * 0.44);
    const bulgeZ = Math.cos(nz * Math.PI * 0.42);
    const pillow = 0.52 + 0.48 * bulgeX * bulgeZ;

    const sx = x * (0.94 + 0.06 * (1 - ny * ny));
    const sz = z * (0.86 + 0.14 * bulgeX) * (0.94 + 0.06 * (1 - ny * ny));
    let sy = y * pillow;
    if (ny < 0) {
      sy = Math.max(sy, -h * 0.46);
    }
    pos.setXYZ(i, sx, sy + h * 0.46, sz);
  }

  geo.computeBoundingBox();
  if (geo.boundingBox) {
    geo.translate(0, -geo.boundingBox.min.y, 0);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Creates a lathed industrial ribbed 55-gallon steel oil drum geometry grounded at y = 0.
 */
function createOilDrumGeometry(): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.285, 0.0),
    new THREE.Vector2(0.295, 0.02),
    new THREE.Vector2(0.282, 0.04),
    new THREE.Vector2(0.282, 0.28),
    new THREE.Vector2(0.298, 0.30),
    new THREE.Vector2(0.282, 0.32),
    new THREE.Vector2(0.282, 0.58),
    new THREE.Vector2(0.298, 0.60),
    new THREE.Vector2(0.282, 0.62),
    new THREE.Vector2(0.282, 0.85),
    new THREE.Vector2(0.296, 0.88),
    new THREE.Vector2(0.278, 0.89),
    new THREE.Vector2(0.272, 0.865),
    new THREE.Vector2(0.0, 0.865),
  ];
  const geo = new THREE.LatheGeometry(pts, 22);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Volumetric floodlight cone shader material with FIXED additive output (`vec4(uColor, alpha)`
 * instead of `alpha^2`), smooth Fresnel grazing fade, camera-proximity fade, and rainy mist drift.
 */
function createVolumetricBeamMaterial(
  colorHex: number,
  opacity: number,
  timeUniform: { value: number },
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    fog: false,
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
      uOpacity: { value: opacity },
      uTime: timeUniform,
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormalWorld;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        vNormalWorld = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vNormalWorld;
      varying vec3 vWorldPos;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      void main() {
        vec3 toCam = cameraPosition - vWorldPos;
        float camDist = length(toCam);
        vec3 viewDir = camDist > 0.0001 ? (toCam / camDist) : vec3(0.0, 1.0, 0.0);

        // Silky grazing Fresnel falloff so cone silhouette edges completely vanish (NaN-safe)
        float ndv = abs(dot(normalize(vNormalWorld), viewDir));
        float edgeFade = pow(clamp(ndv, 0.0001, 1.0), 2.2);

        // Smooth camera-proximity fade so walking inside a beam never clips harshly
        float camFade = smoothstep(1.2, 4.8, camDist);

        // vUv.y = 1 near lamp head, 0 at ground pool
        float uy = clamp(vUv.y, 0.0001, 1.0);
        float topSoft = smoothstep(1.0, 0.74, uy);
        float bottomFade = smoothstep(0.0, 0.52, uy);
        float intensityBoost = 0.45 + 1.05 * pow(uy, 1.55);

        // Drifting rainy mist striations slicing through the floodlight shaft
        float mist1 = 0.80 + 0.20 * noise(vec2(vUv.x * 5.0 + uTime * 0.14, uy * 3.5 - uTime * 0.24));
        float mist2 = 0.86 + 0.14 * noise(vec2(vUv.x * 10.0 - uTime * 0.18, uy * 6.5 + uTime * 0.16));

        float alpha = uOpacity * edgeFade * camFade * topSoft * bottomFade * intensityBoost * mist1 * mist2;
        if (alpha < 0.002) discard;

        // AdditiveBlending multiplies RGB by alpha automatically — never premultiply RGB by alpha!
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
  });
}

/**
 * Builds the procedural twilight sky dome harmonized to FogExp2(0x0f1a28) along the horizon
 * so the 360° distant industrial skyline melts seamlessly into moody atmospheric haze.
 */
function createTwilightSkyDome(timeUniform: { value: number }): {
  mesh: THREE.Mesh;
  geo: THREE.SphereGeometry;
  mat: THREE.ShaderMaterial;
} {
  const geo = new THREE.SphereGeometry(420, 48, 28);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      uTime: timeUniform,
    },
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      varying vec3 vDir;

      float hash21(vec2 p) {
        p = fract(p * vec2(234.34, 435.345));
        p += dot(p, p + 34.23);
        return fract(p.x * p.y);
      }

      float vnoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash21(i);
        float b = hash21(i + vec2(1.0, 0.0));
        float c = hash21(i + vec2(0.0, 1.0));
        float d = hash21(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
        for (int i = 0; i < 4; i++) {
          v += a * vnoise(p);
          p = rot * p * 2.04;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 d = normalize(vDir);
        float y = d.y;

        // Horizon base matches linear FogExp2(0x0f1a28) seamlessly so zero horizon seam exists!
        vec3 fogHorizon = vec3(0.005, 0.011, 0.022);
        vec3 zenith = vec3(0.026, 0.058, 0.132);
        vec3 midSky = vec3(0.095, 0.175, 0.295);
        vec3 horizonBlue = vec3(0.16, 0.25, 0.37);
        vec3 urbanAmber = vec3(0.30, 0.18, 0.105);

        float upperT = smoothstep(0.0, 0.62, max(y, 0.0));
        vec3 sky = mix(horizonBlue, mix(midSky, zenith, smoothstep(0.18, 0.88, max(y, 0.0))), upperT);

        // Damp twilight amber-sodium city bounce hugging horizon (NaN-safe)
        vec2 horizVec = vec2(d.x, d.z);
        float horizLen = length(horizVec);
        vec2 horizDir = horizLen > 0.0001 ? (horizVec / horizLen) : vec2(0.0, -1.0);
        float azim = clamp(dot(horizDir, normalize(vec2(0.28, -0.96))) * 0.5 + 0.5, 0.0001, 1.0);
        float horizonGlow = exp(-abs(y - 0.03) * 13.0);
        sky += mix(horizonBlue * 0.25, urbanAmber, pow(azim, 1.7)) * horizonGlow * 0.58;

        // Soft cool moonlight atmospheric halo behind clouds
        vec3 moonDir = normalize(vec3(-0.52, 0.68, 0.51));
        float moonDot = max(dot(d, moonDir), 0.0);
        float moonWide = moonDot > 0.0001 ? pow(moonDot, 10.0) : 0.0;
        float moonCore = moonDot > 0.0001 ? pow(moonDot, 84.0) : 0.0;
        float moonCloud = moonDot > 0.0001 ? pow(moonDot, 4.0) : 0.0;
        sky += vec3(0.25, 0.42, 0.66) * moonWide * 0.78;
        sky += vec3(0.46, 0.65, 0.90) * moonCore * 0.64;

        // Procedural drifting twilight overcast cloud wisps
        if (y > 0.01) {
          vec2 cloudUv = d.xz / (y + 0.24) * 1.45;
          cloudUv += vec2(uTime * 0.012, -uTime * 0.007);
          float c1 = fbm(cloudUv * 1.3);
          float c2 = fbm(cloudUv * 2.7 - vec2(uTime * 0.018, 0.0));
          float cloudMask = smoothstep(0.40, 0.76, c1 * 0.68 + c2 * 0.32) * smoothstep(0.01, 0.20, y);

          vec3 cloudDark = vec3(0.068, 0.112, 0.180);
          vec3 cloudLit = vec3(0.22, 0.32, 0.46) + vec3(0.22, 0.16, 0.10) * horizonGlow;
          vec3 cloudCol = mix(cloudDark, cloudLit, smoothstep(0.32, 0.84, c2 + moonCloud * 0.42));
          sky = mix(sky, cloudCol, cloudMask * 0.76);
        }

        // Smooth blend into FogExp2 color right at y <= 0.025 so ground disc meets sky cleanly
        float fogBlend = 1.0 - smoothstep(-0.04, 0.055, y);
        sky = mix(sky, fogHorizon, fogBlend * 0.82);

        gl_FragColor = vec4(sky, 1.0);
      }
    `,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = -10;
  return { mesh, geo, mat };
}

/**
 * Builds the complete "BLACKOUT // KILLHOUSE" 44m x 44m rain-slicked twilight tactical map.
 */
export function buildKillhouseMap(scene: THREE.Scene, renderer: THREE.WebGLRenderer): MapData {
  const pbr: ProceduralPBR = createProceduralPBR(renderer);
  const mats = pbr.materials;

  // Atmospheric twilight PBR environment & smooth horizon-blending exponential fog
  scene.environment = pbr.envMap;
  scene.environmentIntensity = 0.85;
  scene.background = new THREE.Color(0x0f1a28);
  scene.fog = new THREE.FogExp2(0x0f1a28, 0.0145);

  const root = new THREE.Group();
  root.name = 'KillhouseMap';
  scene.add(root);

  const colliders: WorldCollider[] = [];
  const shootableMeshes: THREE.Object3D[] = [];
  const ownedGeos: THREE.BufferGeometry[] = [];
  const ownedMats: THREE.Material[] = [];
  const ownedTexs: THREE.Texture[] = [];

  const timeUniform = { value: 0 };

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    ownedGeos.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    ownedMats.push(m);
    return m;
  };
  const trackTex = <T extends THREE.Texture>(t: T): T => {
    ownedTexs.push(t);
    return t;
  };

  const registerMesh = (
    mesh: THREE.Mesh,
    surface: SurfaceType,
    castShadow = true,
    receiveShadow = true,
  ): THREE.Mesh => {
    mesh.userData.surface = surface;
    mesh.castShadow = castShadow;
    mesh.receiveShadow = receiveShadow;
    shootableMeshes.push(mesh);
    return mesh;
  };

  const addSolidBox = (
    parent: THREE.Object3D,
    w: number,
    h: number,
    d: number,
    cx: number,
    cy: number,
    cz: number,
    mat: THREE.Material,
    surface: SurfaceType,
    options?: {
      collider?: boolean;
      castShadow?: boolean;
      receiveShadow?: boolean;
      tag?: string;
      geo?: THREE.BufferGeometry;
      tileMeters?: number;
    },
  ): THREE.Mesh => {
    let geo = options?.geo;
    if (!geo) {
      const box = new THREE.BoxGeometry(w, h, d);
      if (options?.tileMeters !== undefined) {
        applyBoxWorldUVs(box, w, h, d, options.tileMeters);
      }
      geo = trackGeo(box);
    }
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(cx, cy, cz);
    registerMesh(mesh, surface, options?.castShadow ?? true, options?.receiveShadow ?? true);
    parent.add(mesh);

    if (options?.collider !== false) {
      colliders.push({
        box: new THREE.Box3(
          new THREE.Vector3(cx - w * 0.5, cy - h * 0.5, cz - d * 0.5),
          new THREE.Vector3(cx + w * 0.5, cy + h * 0.5, cz + d * 0.5),
        ),
        surface,
        blocksBullets: true,
        blocksMovement: true,
        tag: options?.tag,
      });
    }
    return mesh;
  };

  const addCollider = (
    minX: number,
    minY: number,
    minZ: number,
    maxX: number,
    maxY: number,
    maxZ: number,
    surface: SurfaceType,
    tag?: string,
  ) => {
    colliders.push({
      box: new THREE.Box3(
        new THREE.Vector3(minX, minY, minZ),
        new THREE.Vector3(maxX, maxY, maxZ),
      ),
      surface,
      blocksBullets: true,
      blocksMovement: true,
      tag,
    });
  };

  // Contact AO shadow helpers (soft feathered grounding shadows at y = 0.004)
  const { rectTex: rectShadowTex, roundTex: roundShadowTex } = createContactShadowTextures();
  trackTex(rectShadowTex);
  trackTex(roundShadowTex);
  const rectContactMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: rectShadowTex,
      transparent: true,
      opacity: 0.44,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    }),
  );
  const roundContactMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: roundShadowTex,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    }),
  );
  const unitPlaneGeo = trackGeo(new THREE.PlaneGeometry(1, 1));
  unitPlaneGeo.rotateX(-Math.PI / 2);

  const addRectContactAO = (x: number, z: number, w: number, d: number, yaw = 0) => {
    const m = new THREE.Mesh(unitPlaneGeo, rectContactMat);
    m.position.set(x, 0.004, z);
    m.rotation.y = yaw;
    m.scale.set(w, 1, d);
    m.renderOrder = 1;
    root.add(m);
  };

  const addRoundContactAO = (x: number, z: number, diameter: number) => {
    const m = new THREE.Mesh(unitPlaneGeo, roundContactMat);
    m.position.set(x, 0.004, z);
    m.scale.set(diameter, 1, diameter);
    m.renderOrder = 1;
    root.add(m);
  };

  // =========================================================================
  // 1. SKY DOME & FULL 360° FOG-BLENDED INDUSTRIAL SKYLINE + LATTICE TOWERS
  // =========================================================================
  const sky = createTwilightSkyDome(timeUniform);
  trackGeo(sky.geo);
  trackMat(sky.mat);
  root.add(sky.mesh);

  const horizonGroup = new THREE.Group();
  root.add(horizonGroup);

  // Atmospheric backlit cool blue-slate industrial silhouette materials (NEVER #000000!)
  const skylineMatA = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x162231,
      roughness: 0.90,
      metalness: 0.12,
    }),
  );
  const skylineMatB = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x1c2b3e,
      roughness: 0.90,
      metalness: 0.15,
    }),
  );
  const distantDimWindowMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xe6be8a,
      emissive: new THREE.Color(0xd69b54),
      emissiveIntensity: 0.48,
      roughness: 0.5,
    }),
  );

  // Pulsing red aviation beacons animated in update()
  const beaconMats: THREE.MeshStandardMaterial[] = [];
  const createPulsingRedMat = (phaseSeed: number): THREE.MeshStandardMaterial => {
    const m = trackMat(mats.emissiveRed.clone());
    m.userData.phase = phaseSeed;
    beaconMats.push(m);
    return m;
  };

  // Full 360° low-rise industrial skyline: 13-21m midground, 22-25m max far silhouette
  // Keeps upper 35-45% of vista/combat/hipfire cleanly open to the moonlit twilight sky!
  const distantBuildings: Array<[number, number, number, number, number, boolean]> = [
    // North & NW low-rise industrial complex (framed cleanly below the moonlit sky!)
    [-74, -42, 24, 15, 20, true],
    [-52, -48, 22, 14, 18, false],
    [-30, -56, 26, 17, 18, true],
    [-4, -62, 30, 16, 18, false],
    [28, -56, 26, 15, 18, true],
    [54, -46, 22, 16, 20, false],
    [-48, -84, 28, 23, 22, false],
    [16, -88, 28, 24, 22, false],
    [60, -80, 26, 22, 22, false],
    // West flank (fills horizon cleanly without towering into sky)
    [-52, -18, 22, 15, 24, true],
    [-58, 12, 20, 18, 26, false],
    [-54, 42, 24, 14, 22, true],
    [-86, -12, 28, 22, 32, false],
    [-84, 28, 26, 21, 30, false],
    // East flank
    [54, -18, 22, 16, 22, true],
    [58, 12, 24, 19, 26, false],
    [52, 42, 24, 15, 20, true],
    [88, -6, 28, 23, 30, false],
    [84, 34, 26, 21, 26, false],
    // South horizon ring (visible in overview / looking south)
    [-28, 56, 28, 16, 20, false],
    [6, 58, 32, 17, 18, true],
    [38, 54, 26, 14, 20, false],
    [-12, 88, 34, 24, 24, false],
    [34, 86, 28, 22, 22, false],
  ];

  const skylineRimMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x263a54,
      roughness: 0.78,
      metalness: 0.22,
    }),
  );
  const skylightTealMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x62a8c4,
      emissive: new THREE.Color(0x3a7c99),
      emissiveIntensity: 0.55,
      roughness: 0.35,
    }),
  );
  const skylightAmberMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xe6b472,
      emissive: new THREE.Color(0xc9843c),
      emissiveIntensity: 0.48,
      roughness: 0.4,
    }),
  );

  const unitBoxGeo = trackGeo(new THREE.BoxGeometry(1, 1, 1));
  const tinyWinGeo = trackGeo(new THREE.PlaneGeometry(1.5, 0.52));
  const chimneyGeo = trackGeo(new THREE.CylinderGeometry(0.45, 0.58, 1, 10));
  const skylightSliverGeo = trackGeo(new THREE.PlaneGeometry(1, 0.48));

  distantBuildings.forEach(([bx, bz, bw, bh, bd, hasWindows], idx) => {
    const bMesh = new THREE.Mesh(unitBoxGeo, idx % 2 === 0 ? skylineMatA : skylineMatB);
    bMesh.scale.set(bw, bh, bd);
    bMesh.position.set(bx, bh * 0.5 - 0.1, bz);
    horizonGroup.add(bMesh);

    // Subtle moonlight-rimmed concrete/steel roof parapet cap along top perimeter
    const parapet = new THREE.Mesh(unitBoxGeo, skylineRimMat);
    parapet.scale.set(bw + 0.35, 0.42, bd + 0.35);
    parapet.position.set(bx, bh + 0.11, bz);
    horizonGroup.add(parapet);

    // Rooftop mechanical penthouse + secondary HVAC/AC units grounded cleanly at y = bh
    const pentH = Math.min(2.4, bh * 0.14);
    const pent = new THREE.Mesh(unitBoxGeo, skylineMatB);
    pent.scale.set(bw * 0.34, pentH, bd * 0.38);
    pent.position.set(bx + bw * 0.14, bh + pentH * 0.5, bz);
    horizonGroup.add(pent);

    const hvac = new THREE.Mesh(unitBoxGeo, skylineRimMat);
    hvac.scale.set(bw * 0.18, 1.35, bd * 0.18);
    hvac.position.set(bx - bw * 0.24, bh + 0.68, bz + (idx % 2 === 0 ? bd * 0.16 : -bd * 0.16));
    horizonGroup.add(hvac);

    // Cylindrical industrial exhaust chimneys on alternate factories
    if (idx % 2 === 0) {
      const chH = 4.2 + (idx % 3) * 1.4;
      const chim = new THREE.Mesh(chimneyGeo, skylineRimMat);
      chim.scale.set(1, chH, 1);
      chim.position.set(bx - bw * 0.32, bh + chH * 0.5, bz - bd * 0.18);
      horizonGroup.add(chim);
    }

    // Angled industrial sawtooth/shed skylight housing with dim teal/amber glass sliver
    if (Math.hypot(bx, bz) < 88) {
      const skyW = bw * 0.44;
      const skyH = 1.45;
      const skyD = 2.6;
      const roofSky = new THREE.Mesh(unitBoxGeo, skylineMatA);
      roofSky.scale.set(skyW, skyH, skyD);
      roofSky.position.set(bx - bw * 0.06, bh + skyH * 0.5, bz + (bz < 0 ? bd * 0.2 : -bd * 0.2));
      horizonGroup.add(roofSky);

      // Dim inward-facing glass skylight sliver (strictly grounded on the skylight housing!)
      const sliver = new THREE.Mesh(
        skylightSliverGeo,
        idx % 3 === 0 ? skylightAmberMat : skylightTealMat,
      );
      sliver.scale.set(skyW * 0.88, 1, 1);
      const facingSouth = bz < 0;
      sliver.position.set(
        bx - bw * 0.06,
        bh + skyH * 0.62,
        bz + (facingSouth ? bd * 0.2 + skyD * 0.52 : -bd * 0.2 - skyD * 0.52),
      );
      sliver.rotation.y = facingSouth ? 0 : Math.PI;
      horizonGroup.add(sliver);
    }

    // Clustered low industrial window strips mounted flush on the inward axis-aligned facade
    if (hasWindows && Math.hypot(bx, bz) < 75) {
      const winY = Math.min(9.5, bh * 0.52);
      const isEW = Math.abs(bx) > Math.abs(bz);
      const sign = isEW ? (bx < 0 ? 1 : -1) : bz < 0 ? 1 : -1;
      const rotY = isEW ? (sign > 0 ? Math.PI / 2 : -Math.PI / 2) : sign > 0 ? 0 : Math.PI;
      for (let w = -1; w <= 1; w++) {
        const win = new THREE.Mesh(tinyWinGeo, distantDimWindowMat);
        if (isEW) {
          win.position.set(bx + sign * (bw * 0.5 + 0.08), winY, bz + w * 2.6);
        } else {
          win.position.set(bx + w * 2.6, winY, bz + sign * (bd * 0.5 + 0.08));
        }
        win.rotation.y = rotY;
        horizonGroup.add(win);
      }
    }
  });

  // Distant cylindrical industrial fuel silos (low-rise 15-17m)
  const siloGeo = trackGeo(new THREE.CylinderGeometry(4.2, 4.2, 16, 16));
  for (const [sx, sz, sh] of [
    [-46, -34, 15],
    [-55, -32, 17],
    [48, -32, 14],
    [56, -28, 16],
  ] as Array<[number, number, number]>) {
    const silo = new THREE.Mesh(siloGeo, skylineMatB);
    silo.scale.set(1, sh / 16, 1);
    silo.position.set(sx, sh * 0.5 - 0.1, sz);
    horizonGroup.add(silo);
  }

  // West/NW elevated industrial water tower silhouette
  {
    const wx = -44;
    const wz = -4;
    const wtGroup = new THREE.Group();
    wtGroup.position.set(wx, 0, wz);
    horizonGroup.add(wtGroup);

    const wtTank = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(3.4, 3.4, 6.2, 16)),
      skylineMatB,
    );
    wtTank.position.y = 22.5;
    wtGroup.add(wtTank);

    const wtRoof = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(3.6, 2.2, 16)), skylineMatA);
    wtRoof.position.y = 26.7;
    wtGroup.add(wtRoof);

    const wtLegGeo = trackGeo(new THREE.CylinderGeometry(0.18, 0.24, 20.4, 6));
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
      const leg = new THREE.Mesh(wtLegGeo, skylineMatA);
      leg.position.set(Math.cos(a) * 2.4, 10.0, Math.sin(a) * 2.4);
      leg.rotation.z = Math.cos(a) * 0.08;
      leg.rotation.x = -Math.sin(a) * 0.08;
      wtGroup.add(leg);
    }
  }

  // 4 Open Tapered Lattice Steel Comms Towers (replaces black crucifix poles!)
  const latticeLegGeo = trackGeo(new THREE.CylinderGeometry(0.09, 0.15, 1, 6));
  const latticeBarGeo = trackGeo(new THREE.BoxGeometry(1, 0.11, 0.11));
  const dishDrumGeo = trackGeo(new THREE.CylinderGeometry(0.95, 0.85, 0.48, 14));
  const beaconSphereGeo = trackGeo(new THREE.SphereGeometry(0.32, 10, 8));

  const addLatticeCommsTower = (tx: number, tz: number, height: number, phase: number) => {
    const g = new THREE.Group();
    g.position.set(tx, 0, tz);
    horizonGroup.add(g);

    const baseHalf = 2.05;
    const topHalf = 0.48;
    const dxTilt = baseHalf - topHalf;
    const legLen = Math.hypot(height, dxTilt * Math.SQRT2);
    const tiltRad = Math.atan2(dxTilt, height);

    // 4 tapered angled steel corner legs
    const corners: Array<[number, number]> = [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ];
    for (const [sx, sz] of corners) {
      const leg = new THREE.Mesh(latticeLegGeo, skylineMatB);
      leg.scale.set(1, legLen, 1);
      leg.position.set(sx * (baseHalf + topHalf) * 0.5, height * 0.5, sz * (baseHalf + topHalf) * 0.5);
      leg.rotation.z = sx * tiltRad;
      leg.rotation.x = -sz * tiltRad;
      g.add(leg);
    }

    // Horizontal bay frames & diagonal X-bracing struts
    const bays = Math.max(6, Math.round(height / 5.2));
    for (let b = 1; b <= bays; b++) {
      const t = b / bays;
      const y = t * height;
      const half = baseHalf * (1 - t) + topHalf * t;
      const span = half * 2;

      const tPrev = (b - 1) / bays;
      const yMid = ((t + tPrev) * 0.5) * height;
      const halfMid = baseHalf * (1 - (t + tPrev) * 0.5) + topHalf * ((t + tPrev) * 0.5);
      const bayH = height / bays;
      const diagLen = Math.hypot(halfMid * 2, bayH);
      const diagAng = Math.atan2(bayH, halfMid * 2);

      // Horizontal perimeter ring beams
      for (const side of [-1, 1]) {
        const hX = new THREE.Mesh(latticeBarGeo, skylineMatA);
        hX.scale.set(span, 1, 1);
        hX.position.set(0, y, side * half);
        g.add(hX);

        const hZ = new THREE.Mesh(latticeBarGeo, skylineMatA);
        hZ.scale.set(span, 1, 1);
        hZ.rotation.y = Math.PI / 2;
        hZ.position.set(side * half, y, 0);
        g.add(hZ);

        // Diagonal cross-bracing on all 4 lattice faces
        const dX = new THREE.Mesh(latticeBarGeo, skylineMatA);
        dX.scale.set(diagLen, 0.72, 0.72);
        dX.position.set(0, yMid, side * halfMid);
        dX.rotation.z = b % 2 === 0 ? diagAng : -diagAng;
        g.add(dX);

        const dZ = new THREE.Mesh(latticeBarGeo, skylineMatA);
        dZ.scale.set(diagLen, 0.72, 0.72);
        dZ.rotation.y = Math.PI / 2;
        dZ.position.set(side * halfMid, yMid, 0);
        dZ.rotation.x = b % 2 === 0 ? diagAng : -diagAng;
        g.add(dZ);
      }
    }

    // Upper maintenance gallery deck + inward-facing microwave drum dish
    const gallery = new THREE.Mesh(unitBoxGeo, skylineMatB);
    gallery.scale.set(topHalf * 3.1, 0.22, topHalf * 3.1);
    gallery.position.y = height * 0.86;
    g.add(gallery);

    const dish = new THREE.Mesh(dishDrumGeo, skylineMatB);
    const yawIn = Math.atan2(-tx, -tz);
    dish.position.set(Math.sin(yawIn) * 0.85, height * 0.78, Math.cos(yawIn) * 0.85);
    dish.rotation.set(Math.PI / 2, 0, -yawIn);
    g.add(dish);

    // Top lightning spire & pulsing red aviation beacon
    const spire = new THREE.Mesh(latticeLegGeo, skylineMatB);
    spire.scale.set(0.65, 3.6, 0.65);
    spire.position.y = height + 1.8;
    g.add(spire);

    const beacon = new THREE.Mesh(beaconSphereGeo, createPulsingRedMat(phase));
    beacon.position.y = height + 3.7;
    g.add(beacon);
  };

  addLatticeCommsTower(-36, -46, 44, 0.0);
  addLatticeCommsTower(28, -50, 48, 1.7);
  addLatticeCommsTower(-50, 8, 38, 3.1);
  addLatticeCommsTower(48, -14, 42, 4.5);

  // =========================================================================
  // 2. WET ASPHALT COURTYARD, 380m FOG-BLENDED SKIRT & INTENTIONAL LANE DECALS
  // =========================================================================
  const groundGeo = trackGeo(new THREE.PlaneGeometry(44.4, 44.4));
  const groundMesh = new THREE.Mesh(groundGeo, mats.wetAsphalt);
  groundMesh.rotation.x = -Math.PI / 2;
  groundMesh.position.y = 0;
  registerMesh(groundMesh, 'asphalt', false, true);
  root.add(groundMesh);

  addCollider(-23, -1.0, -23, 23, 0, 23, 'asphalt', 'ground');

  // Expansive 380m radius outer tarmac disc melting smoothly into FogExp2 (zero cutoff!)
  const skirtGeo = trackGeo(new THREE.CircleGeometry(380, 48));
  const skirtMesh = new THREE.Mesh(skirtGeo, mats.outerTarmac);
  skirtMesh.rotation.x = -Math.PI / 2;
  skirtMesh.position.y = -0.05;
  skirtMesh.receiveShadow = false;
  root.add(skirtMesh);

  // Flush entry staging stencil decal around player spawn (offset +0.008m, polygonOffset)
  const stagingTex = trackTex(createGroundStagingDecalTexture());
  const stagingMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: stagingTex,
      transparent: true,
      roughness: 0.45,
      metalness: 0.04,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -2,
    }),
  );
  const stagingDecal = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(5.4, 4.2)), stagingMat);
  stagingDecal.rotation.x = -Math.PI / 2;
  stagingDecal.position.set(0, 0.008, 16.2);
  stagingDecal.receiveShadow = true;
  root.add(stagingDecal);

  // Intentional world-space tactical corridor lane markings ONLY in unobstructed walkable lanes!
  const laneTex = trackTex(createLaneGuideDecalTexture());
  const laneMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: laneTex,
      transparent: true,
      opacity: 0.44,
      roughness: 0.56,
      metalness: 0.04,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -2,
    }),
  );
  const addLaneMarking = (x: number, z: number, w: number, len: number, yaw = 0) => {
    const m = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(w, len)), laneMat);
    m.rotation.x = -Math.PI / 2;
    m.rotation.z = yaw;
    m.position.set(x, 0.007, z);
    m.receiveShadow = true;
    root.add(m);
  };
  addLaneMarking(-0.35, 10.6, 2.3, 3.4, 0); // Open central entry lane (clear of flanking barriers)
  addLaneMarking(0.4, -6.8, 2.5, 3.4, 0); // Open central arch beneath catwalk
  addLaneMarking(-9.4, 1.4, 2.2, 3.8, 0.08); // Open West alley corridor between container & room
  addLaneMarking(13.2, 9.2, 2.2, 3.6, 0); // Open East container tunnel approach

  // Recessed galvanized storm-drain floor grates with dark sump pits positioned at drainage basins
  const drainPitMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x040608,
      roughness: 0.96,
      metalness: 0.0,
    }),
  );
  const drainCollarGeo = trackGeo(new THREE.BoxGeometry(1.26, 0.014, 0.84));
  const drainPitGeo = trackGeo(new THREE.BoxGeometry(1.12, 0.012, 0.70));
  const drainBarGeo = trackGeo(new THREE.BoxGeometry(0.055, 0.016, 0.70));
  const drainCrossGeo = trackGeo(new THREE.BoxGeometry(1.14, 0.015, 0.05));

  const drainSpots: Array<[number, number]> = [
    [-0.6, 8.2], // Hero Basin 1 central foreground storm drain
    [0.4, 1.4], // Hero Basin 2 central corridor storm drain
    [-5.4, 4.8],
    [5.8, -1.2],
    [0.0, -13.6],
    [-10.2, -9.4],
  ];
  for (const [dx, dz] of drainSpots) {
    const drainGrp = new THREE.Group();
    drainGrp.position.set(dx, 0, dz);
    root.add(drainGrp);

    // Outer galvanized steel curb collar
    const collar = new THREE.Mesh(drainCollarGeo, mats.darkSteel);
    collar.position.y = 0.004;
    collar.receiveShadow = true;
    drainGrp.add(collar);

    // Dark recessed storm-drain sump pit beneath grate bars
    const pit = new THREE.Mesh(drainPitGeo, drainPitMat);
    pit.position.y = 0.007;
    drainGrp.add(pit);

    // Recessed galvanized steel grate slats + center cross-spine
    const spine = new THREE.Mesh(drainCrossGeo, mats.metalGrate);
    spine.position.y = 0.011;
    spine.receiveShadow = true;
    drainGrp.add(spine);

    for (let sx = -0.48; sx <= 0.49; sx += 0.12) {
      const bar = new THREE.Mesh(drainBarGeo, mats.metalGrate);
      bar.position.set(sx, 0.012, 0);
      bar.receiveShadow = true;
      drainGrp.add(bar);
    }
  }

  // =========================================================================
  // 3. PERIMETER BLAST WALLS, 3-STRAND SECURITY WIRE & NORTHERN WAREHOUSE
  // =========================================================================
  const perimeterGroup = new THREE.Group();
  root.add(perimeterGroup);

  const wallLen = HALF_SIZE * 2 + WALL_THICK;
  addSolidBox(
    perimeterGroup,
    wallLen,
    WALL_HEIGHT,
    WALL_THICK,
    0,
    WALL_HEIGHT * 0.5,
    -HALF_SIZE,
    mats.concreteWall,
    'concrete',
    { tag: 'wall_north', tileMeters: 3.4 },
  );
  addSolidBox(
    perimeterGroup,
    wallLen,
    WALL_HEIGHT,
    WALL_THICK,
    0,
    WALL_HEIGHT * 0.5,
    HALF_SIZE,
    mats.concreteWall,
    'concrete',
    { tag: 'wall_south', tileMeters: 3.4 },
  );
  addSolidBox(
    perimeterGroup,
    WALL_THICK,
    WALL_HEIGHT,
    wallLen,
    -HALF_SIZE,
    WALL_HEIGHT * 0.5,
    0,
    mats.concreteWall,
    'concrete',
    { tag: 'wall_west', tileMeters: 3.4 },
  );
  addSolidBox(
    perimeterGroup,
    WALL_THICK,
    WALL_HEIGHT,
    wallLen,
    HALF_SIZE,
    WALL_HEIGHT * 0.5,
    0,
    mats.concreteWall,
    'concrete',
    { tag: 'wall_east', tileMeters: 3.4 },
  );

  // Properly proportioned dedicated SECTOR 04 stencil concrete panels (zero narrow stretching!)
  const stencilPanelGeo = trackGeo(new THREE.BoxGeometry(6.4, 3.6, 0.08));
  const addStencilPanel = (x: number, y: number, z: number, ry: number, scaleX = 1, scaleY = 1) => {
    const m = new THREE.Mesh(stencilPanelGeo, mats.concreteWallMarked);
    m.position.set(x, y, z);
    m.rotation.y = ry;
    m.scale.set(scaleX, scaleY, 1);
    registerMesh(m, 'concrete', false, true);
    perimeterGroup.add(m);
  };
  addStencilPanel(0, 2.35, -HALF_SIZE + WALL_THICK * 0.5 + 0.04, 0);
  addStencilPanel(-HALF_SIZE + WALL_THICK * 0.5 + 0.04, 2.35, -8.2, Math.PI / 2);
  addStencilPanel(HALF_SIZE - WALL_THICK * 0.5 - 0.04, 2.35, -10.5, -Math.PI / 2);

  // Clean concrete cap coping beams along perimeter wall tops (mats.concreteWall, NOT hazard barrier!)
  const capNSGeo = trackGeo(
    applyBoxWorldUVs(
      new THREE.BoxGeometry(wallLen + 0.4, 0.32, WALL_THICK + 0.24),
      wallLen + 0.4,
      0.32,
      WALL_THICK + 0.24,
      3.0,
    ),
  );
  const capEWGeo = trackGeo(
    applyBoxWorldUVs(
      new THREE.BoxGeometry(WALL_THICK + 0.24, 0.32, wallLen + 0.4),
      WALL_THICK + 0.24,
      0.32,
      wallLen + 0.4,
      3.0,
    ),
  );
  for (const sz of [-HALF_SIZE, HALF_SIZE]) {
    const cap = new THREE.Mesh(capNSGeo, mats.concreteWall);
    cap.position.set(0, WALL_HEIGHT + 0.16, sz);
    registerMesh(cap, 'concrete', true, true);
    perimeterGroup.add(cap);
  }
  for (const sx of [-HALF_SIZE, HALF_SIZE]) {
    const cap = new THREE.Mesh(capEWGeo, mats.concreteWall);
    cap.position.set(sx, WALL_HEIGHT + 0.16, 0);
    registerMesh(cap, 'concrete', true, true);
    perimeterGroup.add(cap);
  }

  // Instanced perimeter concrete buttress pilasters & upper angled security outrigger arms
  const pilasterPositions: Array<{ x: number; z: number; ry: number }> = [];
  for (let p = -16.5; p <= 16.5; p += 5.5) {
    pilasterPositions.push({ x: p, z: -HALF_SIZE + 0.58, ry: 0 });
    pilasterPositions.push({ x: p, z: HALF_SIZE - 0.58, ry: Math.PI });
    pilasterPositions.push({ x: -HALF_SIZE + 0.58, z: p, ry: Math.PI / 2 });
    pilasterPositions.push({ x: HALF_SIZE - 0.58, z: p, ry: -Math.PI / 2 });
  }

  const pilasterGeo = trackGeo(
    applyBoxWorldUVs(new THREE.BoxGeometry(0.56, WALL_HEIGHT, 0.42), 0.56, WALL_HEIGHT, 0.42, 3.0),
  );
  const pilasterInst = new THREE.InstancedMesh(
    pilasterGeo,
    mats.concreteWall,
    pilasterPositions.length,
  );
  const strutGeo = trackGeo(new THREE.BoxGeometry(0.08, 1.35, 0.08));
  const strutInst = new THREE.InstancedMesh(strutGeo, mats.darkSteel, pilasterPositions.length);
  const dummy = new THREE.Object3D();

  pilasterPositions.forEach((pp, i) => {
    dummy.position.set(pp.x, WALL_HEIGHT * 0.5, pp.z);
    dummy.rotation.set(0, pp.ry, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    pilasterInst.setMatrixAt(i, dummy.matrix);

    dummy.position.set(pp.x, WALL_HEIGHT + 0.72, pp.z);
    dummy.rotation.set(0, pp.ry, 0);
    dummy.rotateX(0.42);
    dummy.updateMatrix();
    strutInst.setMatrixAt(i, dummy.matrix);
  });
  pilasterInst.instanceMatrix.needsUpdate = true;
  strutInst.instanceMatrix.needsUpdate = true;
  registerMesh(pilasterInst, 'concrete', true, true);
  registerMesh(strutInst, 'metal', false, false);
  perimeterGroup.add(pilasterInst, strutInst);

  // 3 taut dark security wire strands strung cleanly across all perimeter outrigger arms
  const secWireNSGeo = trackGeo(new THREE.CylinderGeometry(0.011, 0.011, 43.2, 5));
  secWireNSGeo.rotateZ(Math.PI / 2);
  const secWireEWGeo = trackGeo(new THREE.CylinderGeometry(0.011, 0.011, 43.2, 5));
  secWireEWGeo.rotateX(Math.PI / 2);

  for (let s = 0; s < 3; s++) {
    const frac = 0.25 + s * 0.34; // Position along angled 1.35m outrigger arm
    const wy = WALL_HEIGHT + 0.24 + frac * 1.15;
    const inwardOffset = 0.58 + frac * 0.52;

    const wN = new THREE.Mesh(secWireNSGeo, mats.darkSteel);
    wN.position.set(0, wy, -HALF_SIZE + inwardOffset);
    perimeterGroup.add(wN);

    const wS = new THREE.Mesh(secWireNSGeo, mats.darkSteel);
    wS.position.set(0, wy, HALF_SIZE - inwardOffset);
    perimeterGroup.add(wS);

    const wW = new THREE.Mesh(secWireEWGeo, mats.darkSteel);
    wW.position.set(-HALF_SIZE + inwardOffset, wy, 0);
    perimeterGroup.add(wW);

    const wE = new THREE.Mesh(secWireEWGeo, mats.darkSteel);
    wE.position.set(HALF_SIZE - inwardOffset, wy, 0);
    perimeterGroup.add(wE);
  }

  // Horizontal wall steel cable conduits
  const conduitNSGeo = trackGeo(new THREE.CylinderGeometry(0.045, 0.045, 42.8, 8));
  conduitNSGeo.rotateZ(Math.PI / 2);
  const conduitEWGeo = trackGeo(new THREE.CylinderGeometry(0.045, 0.045, 42.8, 8));
  conduitEWGeo.rotateX(Math.PI / 2);
  for (const cy of [2.45, 5.15]) {
    const cN = new THREE.Mesh(conduitNSGeo, mats.darkSteel);
    cN.position.set(0, cy, -HALF_SIZE + 0.48);
    perimeterGroup.add(cN);
    const cW = new THREE.Mesh(conduitEWGeo, mats.darkSteel);
    cW.position.set(-HALF_SIZE + 0.48, cy, 0);
    perimeterGroup.add(cW);
    const cE = new THREE.Mesh(conduitEWGeo, mats.darkSteel);
    cE.position.set(HALF_SIZE - 0.48, cy, 0);
    perimeterGroup.add(cE);
  }

  // Northern Industrial Warehouse Upper Facade (y = 6.5..13.6m) with detailed 6x2 clerestory windows
  const warehouseGroup = new THREE.Group();
  root.add(warehouseGroup);

  const whFront = new THREE.Mesh(
    trackGeo(
      applyBoxWorldUVs(new THREE.BoxGeometry(44.8, 7.2, 1.2), 44.8, 7.2, 1.2, 4.0),
    ),
    mats.corrugatedNavy,
  );
  whFront.position.set(0, 6.5 + 3.6, -HALF_SIZE - 0.55);
  registerMesh(whFront, 'metal', true, true);
  warehouseGroup.add(whFront);

  // Roof parapet, structural vertical steel I-beam mullions & cornice drip hood
  const whCap = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(45.4, 0.45, 1.6)), mats.darkSteel);
  whCap.position.set(0, 13.85, -HALF_SIZE - 0.55);
  warehouseGroup.add(whCap);

  const mullionGeo = trackGeo(new THREE.BoxGeometry(0.32, 7.2, 0.42));
  for (let mx = -21; mx <= 21; mx += 7) {
    const mul = new THREE.Mesh(mullionGeo, mats.darkSteel);
    mul.position.set(mx, 10.1, -HALF_SIZE + 0.08);
    registerMesh(mul, 'metal', true, true);
    warehouseGroup.add(mul);
  }

  // Recessed steel-framed 6x2 industrial clerestory windows (3 lit, 2 dim slate — zero sticky notes!)
  const winRecessGeo = trackGeo(new THREE.BoxGeometry(5.72, 1.62, 0.24));
  const winHoodGeo = trackGeo(new THREE.BoxGeometry(5.96, 0.14, 0.46));
  const winSillGeo = trackGeo(new THREE.BoxGeometry(5.88, 0.12, 0.36));
  const winPaneGeo = trackGeo(new THREE.PlaneGeometry(5.44, 1.38));

  const windowSpecs: Array<{ x: number; lit: boolean }> = [
    { x: -14, lit: true },
    { x: -7, lit: false },
    { x: 0, lit: true },
    { x: 7, lit: false },
    { x: 14, lit: true },
  ];
  for (const ws of windowSpecs) {
    const recess = new THREE.Mesh(winRecessGeo, mats.darkSteel);
    recess.position.set(ws.x, 11.05, -HALF_SIZE + 0.05);
    warehouseGroup.add(recess);

    const hood = new THREE.Mesh(winHoodGeo, mats.darkSteel);
    hood.position.set(ws.x, 11.92, -HALF_SIZE + 0.2);
    warehouseGroup.add(hood);

    const sill = new THREE.Mesh(winSillGeo, mats.darkSteel);
    sill.position.set(ws.x, 10.2, -HALF_SIZE + 0.16);
    warehouseGroup.add(sill);

    const pane = new THREE.Mesh(
      winPaneGeo,
      ws.lit ? mats.warehouseWindowLit : mats.warehouseWindowDim,
    );
    pane.position.set(ws.x, 11.05, -HALF_SIZE + 0.185);
    warehouseGroup.add(pane);
  }

  // Rooftop HVAC units & galvanized exhaust ducting
  const hvacSpecs: Array<[number, number, number, number]> = [
    [-13, 3.6, 1.8, 2.4],
    [-2.5, 4.4, 2.2, 2.8],
    [11, 3.8, 1.7, 2.2],
  ];
  for (const [hx, hw, hh, hd] of hvacSpecs) {
    const hvac = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(hw, hh, hd)), mats.darkSteel);
    hvac.position.set(hx, 14.05 + hh * 0.5, -HALF_SIZE - 0.6);
    warehouseGroup.add(hvac);
  }

  // =========================================================================
  // 4. LIGHTING RIG & 4 FLOODLIGHT TOWERS WITH FIXED VOLUMETRIC SHAFTS
  // =========================================================================
  const moonLight = new THREE.DirectionalLight(0x7aa4d6, 1.45);
  moonLight.position.set(-26, 36, 18);
  moonLight.castShadow = true;
  moonLight.shadow.mapSize.set(2048, 2048);
  moonLight.shadow.camera.left = -26;
  moonLight.shadow.camera.right = 26;
  moonLight.shadow.camera.top = 26;
  moonLight.shadow.camera.bottom = -26;
  moonLight.shadow.camera.near = 6;
  moonLight.shadow.camera.far = 92;
  moonLight.shadow.bias = -0.0004;
  moonLight.shadow.normalBias = 0.025;
  root.add(moonLight);
  root.add(moonLight.target);

  const hemiLight = new THREE.HemisphereLight(0x4e6c91, 0x1a1e24, 0.65);
  root.add(hemiLight);

  const plinthGeo = trackGeo(
    applyBoxWorldUVs(new THREE.BoxGeometry(1.5, 0.85, 1.5), 1.5, 0.85, 1.5, 2.0),
  );
  const plinthTrimGeo = trackGeo(new THREE.BoxGeometry(1.54, 0.16, 1.54));
  const mastLegGeo = trackGeo(new THREE.CylinderGeometry(0.065, 0.095, 11.4, 8));
  const mastBraceGeo = trackGeo(new THREE.BoxGeometry(0.62, 0.06, 0.06));
  const headHousingGeo = trackGeo(new THREE.BoxGeometry(0.62, 0.42, 0.36));
  const lampFaceGeo = trackGeo(new THREE.PlaneGeometry(0.54, 0.34));
  const beamConeGeo = trackGeo(new THREE.CylinderGeometry(0.55, 7.6, 19.2, 24, 1, true));
  beamConeGeo.translate(0, -9.6, 0);

  // Ultra-silky filmic volumetric floodlight shaft (opacity 0.092, smooth top feather)
  const volumetricWarmMat = trackMat(createVolumetricBeamMaterial(0xffca82, 0.092, timeUniform));
  const towerBeaconGeo = trackGeo(new THREE.SphereGeometry(0.14, 10, 8));

  interface FloodlightSpec {
    pos: [number, number];
    aim: [number, number, number];
    intensity: number;
    castShadow: boolean;
    color: number;
  }

  const floodlightSpecs: FloodlightSpec[] = [
    { pos: [-19.2, -19.2], aim: [-3.0, 0, -4.5], intensity: 135, castShadow: true, color: 0xffc47d },
    { pos: [19.2, -19.2], aim: [3.5, 0, -4.5], intensity: 110, castShadow: false, color: 0xffcf8f },
    { pos: [-19.2, 19.2], aim: [-3.5, 0, 6.5], intensity: 100, castShadow: false, color: 0xffc882 },
    { pos: [19.8, 19.8], aim: [3.0, 0, 6.5], intensity: 100, castShadow: false, color: 0xffd59c },
  ];

  const _upAxis = new THREE.Vector3(0, -1, 0);
  const _beamDir = new THREE.Vector3();

  floodlightSpecs.forEach((spec, idx) => {
    const [tx, tz] = spec.pos;
    const tower = new THREE.Group();
    tower.position.set(tx, 0, tz);
    root.add(tower);

    const plinth = new THREE.Mesh(plinthGeo, mats.concreteWall);
    plinth.position.y = 0.425;
    registerMesh(plinth, 'concrete', true, true);
    tower.add(plinth);
    addRectContactAO(tx, tz, 2.2, 2.2, 0);

    const trim = new THREE.Mesh(plinthTrimGeo, mats.hazardTrim);
    trim.position.y = 0.72;
    registerMesh(trim, 'metal', false, true);
    tower.add(trim);

    addCollider(tx - 0.78, 0, tz - 0.78, tx + 0.78, 12.6, tz + 0.78, 'metal', `tower_${idx}`);

    const legOffsets: Array<[number, number]> = [
      [-0.28, -0.28],
      [0.28, -0.28],
      [-0.28, 0.28],
      [0.28, 0.28],
    ];
    for (const [lx, lz] of legOffsets) {
      const leg = new THREE.Mesh(mastLegGeo, mats.darkSteel);
      leg.position.set(lx, 0.85 + 5.7, lz);
      registerMesh(leg, 'metal', true, true);
      tower.add(leg);
    }

    for (let by = 2.0; by <= 11.5; by += 1.9) {
      const b1 = new THREE.Mesh(mastBraceGeo, mats.darkSteel);
      b1.position.set(0, by, 0.28);
      tower.add(b1);
      const b2 = new THREE.Mesh(mastBraceGeo, mats.darkSteel);
      b2.position.set(0, by, -0.28);
      tower.add(b2);
      const b3 = new THREE.Mesh(mastBraceGeo, mats.darkSteel);
      b3.rotation.y = Math.PI / 2;
      b3.position.set(0.28, by, 0);
      tower.add(b3);
      const b4 = new THREE.Mesh(mastBraceGeo, mats.darkSteel);
      b4.rotation.y = Math.PI / 2;
      b4.position.set(-0.28, by, 0);
      tower.add(b4);
    }

    const headPivot = new THREE.Group();
    headPivot.position.set(0, 12.25, 0);
    const aimWorld = new THREE.Vector3(spec.aim[0], spec.aim[1], spec.aim[2]);
    const headWorld = new THREE.Vector3(tx, 12.25, tz);
    headPivot.rotation.y = Math.atan2(aimWorld.x - tx, aimWorld.z - tz);
    tower.add(headPivot);

    const crossbar = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(2.75, 0.14, 0.18)),
      mats.darkSteel,
    );
    headPivot.add(crossbar);

    for (const hx of [-1.05, -0.35, 0.35, 1.05]) {
      const lampGroup = new THREE.Group();
      lampGroup.position.set(hx, 0.18, 0.14);
      lampGroup.rotation.x = 0.56;
      headPivot.add(lampGroup);

      const housing = new THREE.Mesh(headHousingGeo, mats.darkSteel);
      lampGroup.add(housing);

      const face = new THREE.Mesh(lampFaceGeo, mats.emissiveWarm);
      face.position.z = 0.186;
      lampGroup.add(face);
    }

    const topBeacon = new THREE.Mesh(towerBeaconGeo, createPulsingRedMat(idx * 1.3 + 0.5));
    topBeacon.position.set(0, 12.75, 0);
    tower.add(topBeacon);

    const spot = new THREE.SpotLight(
      spec.color,
      spec.intensity,
      46,
      Math.PI * 0.34,
      0.66,
      1.32,
    );
    spot.position.copy(headWorld);
    spot.target.position.copy(aimWorld);
    if (spec.castShadow) {
      spot.castShadow = true;
      spot.shadow.mapSize.set(1024, 1024);
      spot.shadow.camera.near = 2;
      spot.shadow.camera.far = 48;
      spot.shadow.bias = -0.0005;
      spot.shadow.normalBias = 0.03;
    }
    root.add(spot);
    root.add(spot.target);

    _beamDir.subVectors(aimWorld, headWorld).normalize();
    const beamMesh = new THREE.Mesh(beamConeGeo, volumetricWarmMat);
    beamMesh.position.copy(headWorld).addScaledVector(_beamDir, 0.35);
    beamMesh.quaternion.setFromUnitVectors(_upAxis, _beamDir);
    beamMesh.renderOrder = 4;
    root.add(beamMesh);
  });

  // =========================================================================
  // 5. ELEVATED STEEL TACTICAL CATWALK BRIDGE (z = -7.2, height 3.2m)
  // =========================================================================
  const catwalkGroup = new THREE.Group();
  root.add(catwalkGroup);

  const catZ = -7.2;
  const catY = 3.2;
  const catSpan = 25.0;
  const catDepth = 2.6;

  addSolidBox(
    catwalkGroup,
    catSpan,
    0.16,
    catDepth,
    0,
    catY - 0.08,
    catZ,
    mats.metalGrate,
    'metal',
    { tag: 'catwalk_deck' },
  );

  const girderGeo = trackGeo(new THREE.BoxGeometry(catSpan + 0.2, 0.38, 0.16));
  const hazardStripGeo = trackGeo(new THREE.BoxGeometry(10.6, 0.14, 0.02));
  for (const side of [-1, 1]) {
    const gz = catZ + side * (catDepth * 0.5 + 0.06);
    const girder = new THREE.Mesh(girderGeo, mats.darkSteel);
    girder.position.set(0, catY - 0.16, gz);
    registerMesh(girder, 'metal', true, true);
    catwalkGroup.add(girder);

    const hStrip = new THREE.Mesh(hazardStripGeo, mats.hazardTrim);
    hStrip.position.set(0, catY - 0.26, gz + side * 0.09);
    catwalkGroup.add(hStrip);

    const topRail = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(catSpan, 0.065, 0.065)),
      mats.darkSteel,
    );
    topRail.position.set(0, catY + 1.08, gz);
    registerMesh(topRail, 'metal', true, false);
    catwalkGroup.add(topRail);

    const midRail = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(catSpan, 0.05, 0.05)),
      mats.darkSteel,
    );
    midRail.position.set(0, catY + 0.56, gz);
    catwalkGroup.add(midRail);

    const kickPlate = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(catSpan, 0.14, 0.04)),
      mats.darkSteel,
    );
    kickPlate.position.set(0, catY + 0.08, gz - side * 0.02);
    catwalkGroup.add(kickPlate);
  }

  const postGeo = trackGeo(new THREE.BoxGeometry(0.06, 1.12, 0.06));
  const postXs: number[] = [];
  for (let px = -12.0; px <= 12.01; px += 2.0) postXs.push(px);
  const postInst = new THREE.InstancedMesh(postGeo, mats.darkSteel, postXs.length * 2);
  let pIdx = 0;
  for (const px of postXs) {
    for (const side of [-1, 1]) {
      dummy.position.set(px, catY + 0.56, catZ + side * (catDepth * 0.5 + 0.06));
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      postInst.setMatrixAt(pIdx++, dummy.matrix);
    }
  }
  postInst.instanceMatrix.needsUpdate = true;
  registerMesh(postInst, 'metal', true, true);
  catwalkGroup.add(postInst);

  const footingGeo = trackGeo(
    applyBoxWorldUVs(new THREE.BoxGeometry(0.68, 0.32, 0.68), 0.68, 0.32, 0.68, 1.4),
  );
  const braceGeo = trackGeo(new THREE.BoxGeometry(0.12, 1.45, 0.12));
  const bentXs = [-11.8, -5.4, 5.4, 11.8];
  for (const bx of bentXs) {
    for (const side of [-1, 1]) {
      const bz = catZ + side * (catDepth * 0.5 - 0.16);
      const foot = new THREE.Mesh(footingGeo, mats.concreteWall);
      foot.position.set(bx, 0.16, bz);
      registerMesh(foot, 'concrete', true, true);
      catwalkGroup.add(foot);
      addRoundContactAO(bx, bz, 1.15);

      addSolidBox(
        catwalkGroup,
        0.28,
        catY - 0.16,
        0.28,
        bx,
        (catY - 0.16) * 0.5,
        bz,
        mats.darkSteel,
        'metal',
        { tag: 'catwalk_pillar' },
      );

      const brace = new THREE.Mesh(braceGeo, mats.darkSteel);
      const inward = bx < 0 ? 1 : -1;
      brace.position.set(bx + inward * 0.52, catY - 0.72, bz);
      brace.rotation.z = inward * 0.76;
      catwalkGroup.add(brace);
    }

    const crossBeam = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.24, 0.28, catDepth)),
      mats.darkSteel,
    );
    crossBeam.position.set(bx, catY - 0.24, catZ);
    catwalkGroup.add(crossBeam);
  }

  const stairTreadGeo = trackGeo(new THREE.BoxGeometry(1.45, 0.08, 0.36));
  const stringerGeo = trackGeo(new THREE.BoxGeometry(0.1, 0.24, 5.75));
  for (const sx of [-11.8, 11.8]) {
    const steps = 12;
    for (let s = 0; s < steps; s++) {
      const t = (s + 0.5) / steps;
      const tread = new THREE.Mesh(stairTreadGeo, mats.metalGrate);
      tread.position.set(sx, catY * (1 - t), catZ - catDepth * 0.5 - 0.2 - t * 4.5);
      registerMesh(tread, 'metal', true, true);
      catwalkGroup.add(tread);
    }
    for (const side of [-0.72, 0.72]) {
      const stringer = new THREE.Mesh(stringerGeo, mats.darkSteel);
      stringer.position.set(sx + side, catY * 0.5, catZ - catDepth * 0.5 - 2.45);
      stringer.rotation.x = Math.atan2(catY, 4.5);
      registerMesh(stringer, 'metal', true, true);
      catwalkGroup.add(stringer);
    }
    addCollider(
      sx - 0.8,
      0,
      catZ - catDepth * 0.5 - 4.7,
      sx + 0.8,
      2.2,
      catZ - catDepth * 0.5,
      'metal',
      'catwalk_stair',
    );
  }

  // Overhead caged work lamps beneath catwalk archway (silky opacity 0.085)
  const catLampConeGeo = trackGeo(new THREE.CylinderGeometry(0.16, 2.5, 3.1, 16, 1, true));
  catLampConeGeo.translate(0, -1.55, 0);
  const catVolMat = trackMat(createVolumetricBeamMaterial(0xffd292, 0.085, timeUniform));
  for (const lx of [-2.8, 2.8]) {
    const hood = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.14, 0.28, 0.24, 12)),
      mats.darkSteel,
    );
    hood.position.set(lx, catY - 0.28, catZ);
    catwalkGroup.add(hood);

    const bulb = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.11, 10, 8)),
      mats.emissiveWarm,
    );
    bulb.position.set(lx, catY - 0.39, catZ);
    catwalkGroup.add(bulb);

    const cone = new THREE.Mesh(catLampConeGeo, catVolMat);
    cone.position.set(lx, catY - 0.36, catZ);
    cone.renderOrder = 4;
    catwalkGroup.add(cone);
  }
  const catwalkLight = new THREE.PointLight(0xffcf8d, 26, 18, 1.55);
  catwalkLight.position.set(0, catY - 0.55, catZ);
  root.add(catwalkLight);

  // =========================================================================
  // 6. TWO DETAILED CORRUGATED SHIPPING CONTAINERS (WITH ID DECALS & CONTACT AO)
  // =========================================================================
  const cornerCastGeo = trackGeo(new THREE.BoxGeometry(0.24, 0.24, 0.24));
  const lockRodGeo = trackGeo(new THREE.CylinderGeometry(0.022, 0.022, 2.38, 8));
  const containerDecalGeo = trackGeo(new THREE.PlaneGeometry(2.1, 1.05));

  // --- 6A. WEST ANGLED OLIVE SHIPPING CONTAINER ---
  {
    const cLen = 10.4;
    const cW = 2.52;
    const cH = 2.66;
    const cx = -14.6;
    const cz = 1.4;
    const yaw = -0.24;

    const westCont = new THREE.Group();
    westCont.position.set(cx, 0, cz);
    westCont.rotation.y = yaw;
    root.add(westCont);
    addRectContactAO(cx, cz, cW + 0.9, cLen + 0.9, yaw);

    const bodyGeo = trackGeo(
      applyBoxWorldUVs(
        new THREE.BoxGeometry(cW - 0.08, cH - 0.14, cLen - 0.08),
        cW - 0.08,
        cH - 0.14,
        cLen - 0.08,
        2.8,
      ),
    );
    const body = new THREE.Mesh(bodyGeo, mats.corrugatedOlive);
    body.position.y = cH * 0.5;
    registerMesh(body, 'metal', true, true);
    westCont.add(body);

    // Stenciled container ID plate (`BK-04 // 40FT`) on courtyard-facing east flank
    const idPlate = new THREE.Mesh(containerDecalGeo, mats.containerStencilDecal);
    idPlate.rotation.y = Math.PI / 2;
    idPlate.position.set(cW * 0.5 - 0.025, 1.65, 2.2);
    westCont.add(idPlate);

    const railLongGeo = trackGeo(new THREE.BoxGeometry(0.14, 0.16, cLen));
    const railEndGeo = trackGeo(new THREE.BoxGeometry(cW, 0.16, 0.14));
    const cornerPostGeo = trackGeo(new THREE.BoxGeometry(0.16, cH, 0.16));

    for (const sy of [0.08, cH - 0.08]) {
      for (const sx of [-cW * 0.5 + 0.07, cW * 0.5 - 0.07]) {
        const rl = new THREE.Mesh(railLongGeo, mats.darkSteel);
        rl.position.set(sx, sy, 0);
        registerMesh(rl, 'metal', true, true);
        westCont.add(rl);
      }
      for (const sz of [-cLen * 0.5 + 0.07, cLen * 0.5 - 0.07]) {
        const re = new THREE.Mesh(railEndGeo, mats.darkSteel);
        re.position.set(0, sy, sz);
        westCont.add(re);
      }
    }
    for (const sx of [-cW * 0.5 + 0.08, cW * 0.5 - 0.08]) {
      for (const sz of [-cLen * 0.5 + 0.08, cLen * 0.5 - 0.08]) {
        const cp = new THREE.Mesh(cornerPostGeo, mats.darkSteel);
        cp.position.set(sx, cH * 0.5, sz);
        westCont.add(cp);
        for (const sy of [0.12, cH - 0.12]) {
          const cast = new THREE.Mesh(cornerCastGeo, mats.darkSteel);
          cast.position.set(sx, sy, sz);
          westCont.add(cast);
        }
      }
    }

    for (const rz of [-cLen * 0.5 - 0.015, cLen * 0.5 + 0.015]) {
      for (const rx of [-0.72, -0.26, 0.26, 0.72]) {
        const rod = new THREE.Mesh(lockRodGeo, mats.darkSteel);
        rod.position.set(rx, cH * 0.5, rz);
        westCont.add(rod);
      }
    }

    const segments = 4;
    const segLen = cLen / segments;
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    for (let s = 0; s < segments; s++) {
      const localZ = -cLen * 0.5 + (s + 0.5) * segLen;
      const wx = cx + localZ * sinY;
      const wz = cz + localZ * cosY;
      const halfX = cW * 0.5 * Math.abs(cosY) + segLen * 0.5 * Math.abs(sinY);
      const halfZ = cW * 0.5 * Math.abs(sinY) + segLen * 0.5 * Math.abs(cosY);
      addCollider(wx - halfX, 0, wz - halfZ, wx + halfX, cH, wz + halfZ, 'metal', 'container_west');
    }
  }

  // --- 6B. EAST OPEN WALK-THROUGH NAVY BREACH TUNNEL CONTAINER ---
  let containerLight: THREE.PointLight;
  const containerLampMat = trackMat(mats.emissiveCool.clone());
  {
    const cLen = 11.0;
    const cW = 2.62;
    const cH = 2.72;
    const cx = 13.2;
    const cz = 1.0;
    const wallT = 0.14;

    const eastCont = new THREE.Group();
    eastCont.position.set(cx, 0, cz);
    root.add(eastCont);
    addRectContactAO(cx, cz, cW + 0.9, cLen + 0.8, 0);

    const sideWallGeo = trackGeo(
      applyBoxWorldUVs(
        new THREE.BoxGeometry(wallT, cH - 0.16, cLen),
        wallT,
        cH - 0.16,
        cLen,
        2.8,
      ),
    );
    const leftWall = new THREE.Mesh(sideWallGeo, mats.corrugatedNavy);
    leftWall.position.set(-cW * 0.5 + wallT * 0.5, cH * 0.5, 0);
    registerMesh(leftWall, 'metal', true, true);
    eastCont.add(leftWall);

    const rightWall = new THREE.Mesh(sideWallGeo, mats.corrugatedNavy);
    rightWall.position.set(cW * 0.5 - wallT * 0.5, cH * 0.5, 0);
    registerMesh(rightWall, 'metal', true, true);
    eastCont.add(rightWall);

    // Stenciled ID plate on courtyard-facing west flank of East navy container
    const idPlateE = new THREE.Mesh(containerDecalGeo, mats.containerStencilDecal);
    idPlateE.rotation.y = -Math.PI / 2;
    idPlateE.position.set(-cW * 0.5 - 0.015, 1.68, 2.4);
    eastCont.add(idPlateE);

    const roofGeo = trackGeo(
      applyBoxWorldUVs(new THREE.BoxGeometry(cW, 0.14, cLen), cW, 0.14, cLen, 2.8),
    );
    const roof = new THREE.Mesh(roofGeo, mats.corrugatedNavy);
    roof.position.set(0, cH - 0.07, 0);
    registerMesh(roof, 'metal', true, true);
    eastCont.add(roof);

    // Dedicated weathered timber container deck floor (ZERO "5.56 NATO" crate markings!)
    const deck = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(cW - wallT * 2, 0.06, cLen)),
      mats.containerWoodFloor,
    );
    deck.position.set(0, 0.03, 0);
    registerMesh(deck, 'wood', false, true);
    eastCont.add(deck);

    for (const sz of [-cLen * 0.5 + 0.08, cLen * 0.5 - 0.08]) {
      const header = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(cW + 0.06, 0.2, 0.18)),
        mats.darkSteel,
      );
      header.position.set(0, cH - 0.1, sz);
      eastCont.add(header);

      for (const sx of [-cW * 0.5 + 0.08, cW * 0.5 - 0.08]) {
        const jamb = new THREE.Mesh(
          trackGeo(new THREE.BoxGeometry(0.18, cH, 0.18)),
          mats.darkSteel,
        );
        jamb.position.set(sx, cH * 0.5, sz);
        eastCont.add(jamb);
        for (const sy of [0.12, cH - 0.12]) {
          const cast = new THREE.Mesh(cornerCastGeo, mats.darkSteel);
          cast.position.set(sx, sy, sz);
          eastCont.add(cast);
        }
      }
    }

    const doorGeo = trackGeo(
      applyBoxWorldUVs(new THREE.BoxGeometry(1.16, cH - 0.26, 0.09), 1.16, cH - 0.26, 0.09, 2.6),
    );
    const addOpenDoor = (hingeX: number, hingeZ: number, angleY: number, dirSign: number) => {
      const pivot = new THREE.Group();
      pivot.position.set(hingeX, cH * 0.5, hingeZ);
      pivot.rotation.y = angleY;
      eastCont.add(pivot);
      const door = new THREE.Mesh(doorGeo, mats.corrugatedNavy);
      door.position.set(dirSign * 0.58, 0, 0);
      registerMesh(door, 'metal', true, true);
      pivot.add(door);
      const rod = new THREE.Mesh(lockRodGeo, mats.darkSteel);
      rod.position.set(dirSign * 0.96, 0, 0.06);
      pivot.add(rod);
    };
    addOpenDoor(-cW * 0.5 + 0.05, cLen * 0.5, 2.15, 1);
    addOpenDoor(cW * 0.5 - 0.05, cLen * 0.5, -2.15, -1);
    addOpenDoor(-cW * 0.5 + 0.05, -cLen * 0.5, -2.15, 1);
    addOpenDoor(cW * 0.5 - 0.05, -cLen * 0.5, 2.15, -1);

    const fixture = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.28, 0.08, 1.85)),
      mats.darkSteel,
    );
    fixture.position.set(0, cH - 0.18, 0);
    eastCont.add(fixture);

    const tube = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.038, 0.038, 1.68, 10)),
      containerLampMat,
    );
    tube.rotation.x = Math.PI / 2;
    tube.position.set(0, cH - 0.25, 0);
    eastCont.add(tube);

    containerLight = new THREE.PointLight(0x7be4ff, 22, 16, 1.55);
    containerLight.position.set(cx, cH - 0.42, cz);
    root.add(containerLight);

    addCollider(
      cx - cW * 0.5,
      0,
      cz - cLen * 0.5,
      cx - cW * 0.5 + wallT + 0.04,
      cH,
      cz + cLen * 0.5,
      'metal',
      'container_east_w',
    );
    addCollider(
      cx + cW * 0.5 - wallT - 0.04,
      0,
      cz - cLen * 0.5,
      cx + cW * 0.5,
      cH,
      cz + cLen * 0.5,
      'metal',
      'container_east_e',
    );
    addCollider(
      cx - cW * 0.5,
      cH - 0.16,
      cz - cLen * 0.5,
      cx + cW * 0.5,
      cH,
      cz + cLen * 0.5,
      'metal',
      'container_east_roof',
    );
  }

  // =========================================================================
  // 7. BALLISTIC KILLHOUSE PARTITION ROOMS + MOUNTED SHOOTING TARGET BOARDS
  // =========================================================================
  const roomsGroup = new THREE.Group();
  root.add(roomsGroup);

  const addKillhouseWall = (
    x1: number,
    z1: number,
    x2: number,
    z2: number,
    height: number,
    mat: THREE.Material,
    surface: SurfaceType,
    yBase = 0,
    tag = 'killhouse_wall',
  ) => {
    const thickness = 0.24;
    const isX = Math.abs(x2 - x1) >= Math.abs(z2 - z1);
    const w = isX ? Math.abs(x2 - x1) : thickness;
    const d = isX ? thickness : Math.abs(z2 - z1);
    const cx = (x1 + x2) * 0.5;
    const cz = (z1 + z2) * 0.5;
    const cy = yBase + height * 0.5;

    // World-meter UVs prevent narrow piers and 0.24m edges from stretching!
    addSolidBox(roomsGroup, w, height, d, cx, cy, cz, mat, surface, {
      tag,
      tileMeters: 2.4,
    });

    const cap = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(w + 0.04, 0.08, d + 0.04)),
      mats.darkSteel,
    );
    cap.position.set(cx, yBase + height + 0.04, cz);
    roomsGroup.add(cap);

    if (yBase === 0 && height > 1.2) {
      const curbGeo = trackGeo(
        applyBoxWorldUVs(new THREE.BoxGeometry(w + 0.04, 0.24, d + 0.04), w + 0.04, 0.24, d + 0.04, 2.4),
      );
      const curb = new THREE.Mesh(curbGeo, mats.concreteWall);
      curb.position.set(cx, 0.12, cz);
      registerMesh(curb, 'concrete', true, true);
      roomsGroup.add(curb);
      addRectContactAO(cx, cz, w + 0.55, d + 0.55, 0);
    }
  };

  const addBulkheadLamp = (x: number, y: number, z: number, emitLight: boolean) => {
    const base = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.18, 0.28, 0.14)),
      mats.darkSteel,
    );
    base.position.set(x, y, z);
    roomsGroup.add(base);

    const lens = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.075, 10, 8)),
      mats.emissiveRed,
    );
    lens.position.set(x, y, z);
    roomsGroup.add(lens);

    if (emitLight) {
      const pt = new THREE.PointLight(0xff4a24, 9.0, 10.5, 1.75);
      pt.position.set(x, y - 0.05, z);
      root.add(pt);
    }
  };

  // Dedicated physical 1:2 cardboard silhouette shooting-range target boards with cleat frames
  const targetFaceGeo = trackGeo(new THREE.BoxGeometry(0.62, 1.18, 0.025));
  const targetCleatGeo = trackGeo(new THREE.BoxGeometry(0.68, 0.05, 0.04));
  const addTargetBoard = (x: number, y: number, z: number, ry: number) => {
    const tg = new THREE.Group();
    tg.position.set(x, y, z);
    tg.rotation.y = ry;
    roomsGroup.add(tg);

    const board = new THREE.Mesh(targetFaceGeo, mats.targetBoard);
    registerMesh(board, 'wood', true, true);
    tg.add(board);

    for (const cy of [-0.56, 0.56]) {
      const cleat = new THREE.Mesh(targetCleatGeo, mats.woodCrate);
      cleat.position.set(0, cy, -0.018);
      tg.add(cleat);
    }
  };

  // --- 7A. WEST-CENTER BREACH ROOM (x ∈ [-6.2, -2.8], z ∈ [-2.4, +2.8]) ---
  {
    const h = 2.85;
    addKillhouseWall(-6.2, -2.4, -6.2, 2.8, h, mats.concreteWall, 'concrete', 0, 'west_room_w');
    addKillhouseWall(-6.2, 2.8, -5.3, 2.8, h, mats.plywoodWall, 'wood', 0, 'west_room_s1');
    addKillhouseWall(-3.75, 2.8, -2.8, 2.8, h, mats.plywoodWall, 'wood', 0, 'west_room_s2');
    addKillhouseWall(-5.3, 2.8, -3.75, 2.8, 0.65, mats.concreteWall, 'concrete', 2.2, 'west_room_slint');

    // East wall facing central lane (uses clean mats.concreteWall — NO stretched marked text!)
    addKillhouseWall(-2.8, -2.4, -2.8, -0.9, h, mats.concreteWall, 'concrete', 0, 'west_room_e1');
    addKillhouseWall(-2.8, 1.1, -2.8, 2.8, h, mats.plywoodWall, 'wood', 0, 'west_room_e2');
    addKillhouseWall(-2.8, -0.9, -2.8, 1.1, 1.06, mats.concreteWall, 'concrete', 0, 'west_room_esill');
    addKillhouseWall(-2.8, -0.9, -2.8, 1.1, 0.65, mats.matteSteel, 'metal', 2.2, 'west_room_elint');

    addKillhouseWall(-6.2, -2.4, -5.35, -2.4, h, mats.plywoodWall, 'wood', 0, 'west_room_n1');
    addKillhouseWall(-3.55, -2.4, -2.8, -2.4, h, mats.plywoodWall, 'wood', 0, 'west_room_n2');

    for (const jz of [-1.2, 0.2, 1.6]) {
      const joist = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(3.45, 0.12, 0.12)),
        mats.matteSteel,
      );
      joist.position.set(-4.5, h + 0.02, jz);
      roomsGroup.add(joist);
    }

    addBulkheadLamp(-6.02, 2.25, 0.2, true);

    // Physical shooting-range target boards mounted cleanly off walls
    addTargetBoard(-6.04, 1.48, 0.2, Math.PI / 2); // Visible through East firing window!
    addTargetBoard(-3.26, 1.48, 2.95, 0); // Mounted on south breach facade facing player
  }

  // --- 7B. EAST-CENTER KILLHOUSE ROOM (x ∈ [3.2, 8.4], z ∈ [-3.2, +2.6]) ---
  {
    const h = 2.85;
    addKillhouseWall(3.2, -3.2, 3.2, -1.2, h, mats.concreteWall, 'concrete', 0, 'east_room_w1');
    addKillhouseWall(3.2, 0.9, 3.2, 2.6, h, mats.plywoodWall, 'wood', 0, 'east_room_w2');
    addKillhouseWall(3.2, -1.2, 3.2, 0.9, 1.06, mats.concreteWall, 'concrete', 0, 'east_room_wsill');
    addKillhouseWall(3.2, -1.2, 3.2, 0.9, 0.65, mats.matteSteel, 'metal', 2.2, 'east_room_wlint');

    addKillhouseWall(3.2, -3.2, 4.8, -3.2, h, mats.concreteWall, 'concrete', 0, 'east_room_n1');
    addKillhouseWall(6.6, -3.2, 8.4, -3.2, h, mats.plywoodWall, 'wood', 0, 'east_room_n2');
    addKillhouseWall(4.8, -3.2, 6.6, -3.2, 0.65, mats.matteSteel, 'metal', 2.2, 'east_room_nlint');

    addKillhouseWall(8.4, -3.2, 8.4, -1.4, h, mats.plywoodWall, 'wood', 0, 'east_room_e1');
    addKillhouseWall(8.4, 0.5, 8.4, 2.6, h, mats.concreteWall, 'concrete', 0, 'east_room_e2');

    addKillhouseWall(3.2, 2.6, 5.4, 2.6, h, mats.plywoodWall, 'wood', 0, 'east_room_s1');

    for (const jz of [-1.8, -0.3, 1.2]) {
      const joist = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(5.25, 0.12, 0.12)),
        mats.matteSteel,
      );
      joist.position.set(5.8, h + 0.02, jz);
      roomsGroup.add(joist);
    }

    addBulkheadLamp(8.22, 2.25, 1.6, true);

    addTargetBoard(4.3, 1.48, 2.75, 0); // South face greeting advancing player
    addTargetBoard(7.52, 1.48, -3.04, 0); // Interior back wall CQB target
  }

  // --- 7C. NORTHERN BACKLINE KILLHOUSE PARTITIONS ---
  addKillhouseWall(-9.8, -14.4, -7.6, -14.4, 2.75, mats.concreteWall, 'concrete', 0, 'nw_part_1');
  addKillhouseWall(-7.6, -14.4, -5.8, -14.4, 1.08, mats.concreteWall, 'concrete', 0, 'nw_part_sill');
  addKillhouseWall(-5.8, -14.4, -4.0, -14.4, 2.75, mats.plywoodWall, 'wood', 0, 'nw_part_2');

  addKillhouseWall(4.0, -14.8, 9.6, -14.8, 2.75, mats.concreteWall, 'concrete', 0, 'ne_part_1');
  addKillhouseWall(9.6, -14.8, 9.6, -11.6, 2.75, mats.plywoodWall, 'wood', 0, 'ne_part_2');
  // Dedicated proportioned stencil sign panel mounted cleanly on the broad 5.6m NE wall
  addStencilPanel(6.8, 1.55, -14.64, 0, 0.72, 0.64);

  addKillhouseWall(-2.2, -16.8, 2.2, -16.8, 1.28, mats.concreteWall, 'concrete', 0, 'nc_bastion');

  addTargetBoard(-4.9, 1.48, -14.24, 0);
  addTargetBoard(9.44, 1.48, -13.1, -Math.PI / 2);

  // --- 7D. CRISP CQB DOOR-FRAME BREACH STENCILS (01, 02, BREACH, CLEAR) ---
  const breachSignGeo = trackGeo(new THREE.PlaneGeometry(0.92, 0.46));
  const addBreachSign = (
    code: string,
    label: string,
    x: number,
    y: number,
    z: number,
    ry: number,
    accent?: string,
  ) => {
    const tex = trackTex(createBreachStencilTexture(code, label, accent));
    const mat = trackMat(
      new THREE.MeshStandardMaterial({
        map: tex,
        transparent: true,
        roughness: 0.65,
        metalness: 0.05,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -2,
      }),
    );
    const m = new THREE.Mesh(breachSignGeo, mat);
    m.position.set(x, y, z);
    m.rotation.y = ry;
    roomsGroup.add(m);
  };

  // West Breach Room: South doorway lintel & East courtyard corner
  addBreachSign('01', 'BREACH', -4.52, 2.52, 2.942, 0);
  addBreachSign('01', 'ENTRY', -2.658, 2.32, 1.95, Math.PI / 2);
  // East Killhouse Room: South breach wall & North doorway lintel
  addBreachSign('02', 'BREACH', 4.3, 2.38, 2.742, 0);
  addBreachSign('02', 'CLEAR', 5.7, 2.52, -3.342, Math.PI, 'rgba(116, 212, 245, 0.90)');

  // --- 7E. OVERHEAD CATENARY FESTOON STRING WORK-LIGHTS ---
  const festoonCableMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x13161b,
      roughness: 0.72,
      metalness: 0.12,
    }),
  );
  const festoonSocketGeo = trackGeo(new THREE.CylinderGeometry(0.022, 0.026, 0.075, 8));
  const festoonBulbGeo = trackGeo(new THREE.SphereGeometry(0.052, 10, 8));
  const festoonCageGeo = trackGeo(new THREE.TorusGeometry(0.068, 0.007, 6, 12));

  const addFestoonString = (
    p0: [number, number, number],
    pMid: [number, number, number],
    p1: [number, number, number],
    bulbCount: number,
  ) => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(p0[0], p0[1], p0[2]),
      new THREE.Vector3(pMid[0], pMid[1], pMid[2]),
      new THREE.Vector3(p1[0], p1[1], p1[2]),
    ]);
    const cableGeo = trackGeo(new THREE.TubeGeometry(curve, 24, 0.014, 6, false));
    const cableMesh = new THREE.Mesh(cableGeo, festoonCableMat);
    roomsGroup.add(cableMesh);

    for (let i = 1; i <= bulbCount; i++) {
      const t = i / (bulbCount + 1);
      const pt = curve.getPoint(t);

      const socket = new THREE.Mesh(festoonSocketGeo, mats.matteSteel);
      socket.position.set(pt.x, pt.y - 0.04, pt.z);
      roomsGroup.add(socket);

      const bulb = new THREE.Mesh(festoonBulbGeo, mats.emissiveWarm);
      bulb.position.set(pt.x, pt.y - 0.105, pt.z);
      roomsGroup.add(bulb);

      const cage = new THREE.Mesh(festoonCageGeo, mats.matteSteel);
      cage.position.set(pt.x, pt.y - 0.105, pt.z);
      roomsGroup.add(cage);
    }
  };

  // Drape sagging festoon strings from catwalk edge to West & East breach room corners + mid-corridor
  addFestoonString([-5.3, 3.16, -5.85], [-4.1, 2.72, -4.1], [-2.85, 2.94, -2.35], 4);
  addFestoonString([5.3, 3.16, -5.85], [4.25, 2.74, -4.5], [3.25, 2.94, -3.15], 4);
  addFestoonString([-2.85, 2.94, 0.15], [0.2, 2.62, 0.15], [3.25, 2.94, 0.15], 5);

  // Soft warm atmospheric pool from overhead central festoon reflecting in Basin 2 mirror puddle
  const festoonFillLight = new THREE.PointLight(0xffcb84, 7.5, 11.5, 1.7);
  festoonFillLight.position.set(0.2, 2.48, 0.15);
  root.add(festoonFillLight);

  // =========================================================================
  // 8. HERO GROUNDED COVER PROPS (BARRIERS, SANDBAGS, CRATES, DRUMS, TIRES, TRIPODS)
  // =========================================================================
  const propsGroup = new THREE.Group();
  root.add(propsGroup);

  // --- 8A. EXTRUDED BEVELED CONCRETE JERSEY BARRIERS ---
  const barrierGeo = trackGeo(createJerseyBarrierGeometry(2.6));
  const barrierSpecs: Array<[number, number, number]> = [
    [-3.5, 9.2, 0.16],
    [4.4, 10.4, -0.22],
    [2.0, 5.4, -0.14],
    [-8.8, 6.8, 0.34],
    [-4.4, -10.8, -0.16],
    [4.8, -10.4, 0.20],
    [-16.4, -5.2, 0.42],
    [16.6, -9.8, -0.34],
  ];

  for (const [bx, bz, byaw] of barrierSpecs) {
    const mesh = new THREE.Mesh(barrierGeo, mats.concreteBarrier);
    mesh.position.set(bx, 0, bz);
    mesh.rotation.y = byaw;
    registerMesh(mesh, 'concrete', true, true);
    propsGroup.add(mesh);
    addRectContactAO(bx, bz, 3.15, 1.25, byaw);

    const cosY = Math.abs(Math.cos(byaw));
    const sinY = Math.abs(Math.sin(byaw));
    const halfX = 1.32 * cosY + 0.33 * sinY;
    const halfZ = 1.32 * sinY + 0.33 * cosY;
    addCollider(bx - halfX, 0, bz - halfZ, bx + halfX, 1.08, bz + halfZ, 'concrete', 'jersey_barrier');
  }

  // --- 8B. INSTANCED STACKED PILLOW SANDBAGS (WITH PER-INSTANCE EARTH TONE VARIATION) ---
  const sandbagGeo = trackGeo(createSandbagGeometry());
  interface SandbagWallSpec {
    x: number;
    z: number;
    yaw: number;
    bagsWide: number;
    courses: number;
    curve: number;
  }
  const sandbagSpecs: SandbagWallSpec[] = [
    { x: -6.4, z: 13.0, yaw: 0.24, bagsWide: 5, courses: 4, curve: 0.16 },
    { x: 7.4, z: 7.6, yaw: -0.34, bagsWide: 5, courses: 4, curve: 0.18 },
    { x: -1.35, z: -1.5, yaw: 0.10, bagsWide: 4, courses: 4, curve: 0.12 },
    { x: 0.0, z: -11.6, yaw: 0.0, bagsWide: 6, courses: 4, curve: 0.24 },
    { x: -14.8, z: -10.8, yaw: 0.36, bagsWide: 5, courses: 4, curve: 0.16 },
    { x: 9.8, z: 12.8, yaw: -0.28, bagsWide: 4, courses: 4, curve: 0.14 },
  ];

  const sandbagMatrices: THREE.Matrix4[] = [];
  const sandbagColors: THREE.Color[] = [];
  const bagSpacing = 0.62;
  const courseHeight = 0.205;

  for (const spec of sandbagSpecs) {
    const cosY = Math.cos(spec.yaw);
    const sinY = Math.sin(spec.yaw);
    let minX = Infinity;
    let maxX = -Infinity;
    let minZ = Infinity;
    let maxZ = -Infinity;

    for (let c = 0; c < spec.courses; c++) {
      const count = c % 2 === 0 ? spec.bagsWide : spec.bagsWide - 1;
      for (let b = 0; b < count; b++) {
        const u = b - (count - 1) * 0.5;
        const localX = u * bagSpacing;
        const localZ = u * u * spec.curve * 0.18;
        const localYaw = -u * spec.curve * 0.28;

        const seedA = Math.sin((b + 1) * 12.9898 + c * 78.233 + spec.x * 4.13);
        const seedB = Math.cos((b + 3) * 39.346 + c * 11.135 + spec.z * 7.21);
        const jitterX = seedA * 0.015;
        const jitterZ = seedB * 0.018;
        const jitterYaw = Math.sin((b + 7) * 51.1 + c * 19.7) * 0.05;

        const lx = localX + jitterX;
        const lz = localZ + jitterZ;
        const wx = spec.x + lx * cosY + lz * sinY;
        const wz = spec.z - lx * sinY + lz * cosY;
        const wy = c * courseHeight;

        dummy.position.set(wx, wy, wz);
        dummy.rotation.set(0, spec.yaw + localYaw + jitterYaw, 0);
        dummy.scale.set(1.0, 1.0, 1.0);
        dummy.updateMatrix();
        sandbagMatrices.push(dummy.matrix.clone());

        // Organic earth-tone per-bag variation (damp slightly darker lower courses!)
        const dampCourse = 0.80 + (c / Math.max(1, spec.courses - 1)) * 0.20;
        const warmShift = 0.90 + (seedA * 0.5 + 0.5) * 0.18;
        const oliveShift = 0.92 + (seedB * 0.5 + 0.5) * 0.14;
        sandbagColors.push(
          new THREE.Color(
            dampCourse * warmShift,
            dampCourse * (0.96 * warmShift + 0.04 * oliveShift),
            dampCourse * oliveShift * 0.92,
          ),
        );

        minX = Math.min(minX, wx - 0.36);
        maxX = Math.max(maxX, wx + 0.36);
        minZ = Math.min(minZ, wz - 0.28);
        maxZ = Math.max(maxZ, wz + 0.28);
      }
    }

    addRectContactAO(spec.x, spec.z, spec.bagsWide * bagSpacing + 0.75, 1.1, spec.yaw);
    addCollider(
      minX,
      0,
      minZ,
      maxX,
      spec.courses * courseHeight + 0.04,
      maxZ,
      'concrete',
      'sandbag_bunker',
    );
  }

  const sandbagInst = new THREE.InstancedMesh(sandbagGeo, mats.sandbag, sandbagMatrices.length);
  sandbagMatrices.forEach((m, i) => {
    sandbagInst.setMatrixAt(i, m);
    sandbagInst.setColorAt(i, sandbagColors[i]);
  });
  sandbagInst.instanceMatrix.needsUpdate = true;
  if (sandbagInst.instanceColor) sandbagInst.instanceColor.needsUpdate = true;
  registerMesh(sandbagInst, 'concrete', true, true);
  propsGroup.add(sandbagInst);

  // --- 8C. STURDY SLATTED WOODEN SHIPPING PALLETS & MILITARY AMMO CRATES ---
  const PALLET_H = 0.13;
  const addWoodenPallet = (x: number, z: number, w: number, d: number, yaw = 0) => {
    const pg = new THREE.Group();
    pg.position.set(x, 0, z);
    pg.rotation.y = yaw;
    propsGroup.add(pg);

    // 3 heavy longitudinal timber stringer runners grounded flush at y = 0..0.095
    const runnerGeo = trackGeo(new THREE.BoxGeometry(0.11, 0.095, d));
    for (const rx of [-w * 0.44, 0, w * 0.44]) {
      const r = new THREE.Mesh(runnerGeo, mats.containerWoodFloor);
      r.position.set(rx, 0.0475, 0);
      registerMesh(r, 'wood', true, true);
      pg.add(r);
    }

    // 5 spaced top deck slats (y = 0.095..0.13)
    const slatD = d * 0.145;
    const slatGeo = trackGeo(new THREE.BoxGeometry(w, 0.035, slatD));
    for (let i = 0; i < 5; i++) {
      const sz = -d * 0.41 + (i / 4) * (d * 0.82);
      const slat = new THREE.Mesh(slatGeo, mats.containerWoodFloor);
      slat.position.set(0, 0.095 + 0.0175, sz);
      registerMesh(slat, 'wood', true, true);
      pg.add(slat);
    }

    addRectContactAO(x, z, w + 0.55, d + 0.55, yaw);

    const cosY = Math.abs(Math.cos(yaw));
    const sinY = Math.abs(Math.sin(yaw));
    const hx = w * 0.5 * cosY + d * 0.5 * sinY;
    const hz = w * 0.5 * sinY + d * 0.5 * cosY;
    addCollider(x - hx, 0, z - hz, x + hx, PALLET_H, z + hz, 'wood', 'wooden_pallet');
  };

  const addWoodCrate = (
    x: number,
    yBase: number,
    z: number,
    w: number,
    h: number,
    d: number,
    yaw = 0,
  ) => {
    const g = new THREE.Group();
    g.position.set(x, yBase, z);
    g.rotation.y = yaw;
    propsGroup.add(g);

    const body = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(w, h - 0.05, d)), mats.woodCrate);
    body.position.y = (h - 0.05) * 0.5;
    registerMesh(body, 'wood', true, true);
    g.add(body);

    const lid = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(w + 0.05, 0.06, d + 0.05)),
      mats.woodCrate,
    );
    lid.position.y = h - 0.03;
    registerMesh(lid, 'wood', true, true);
    g.add(lid);

    const claspGeo = trackGeo(new THREE.BoxGeometry(0.04, 0.14, 0.18));
    for (const side of [-1, 1]) {
      const clasp = new THREE.Mesh(claspGeo, mats.darkSteel);
      clasp.position.set(side * (w * 0.5 + 0.015), h * 0.65, 0);
      g.add(clasp);
    }

    if (yBase <= 0.01) {
      addRectContactAO(x, z, w + 0.55, d + 0.55, yaw);
    }

    const cosY = Math.abs(Math.cos(yaw));
    const sinY = Math.abs(Math.sin(yaw));
    const hx = (w * 0.5 + 0.03) * cosY + (d * 0.5 + 0.03) * sinY;
    const hz = (w * 0.5 + 0.03) * sinY + (d * 0.5 + 0.03) * cosY;
    addCollider(x - hx, yBase, z - hz, x + hx, yBase + h, z + hz, 'wood', 'ammo_crate');
  };

  // Palletized exterior supply stacks (grounded cleanly off the wet tarmac!)
  addWoodenPallet(5.9, 11.4, 1.56, 1.18, 0.12);
  addWoodCrate(5.9, PALLET_H, 11.4, 1.35, 0.92, 0.95, 0.12);
  addWoodCrate(5.85, PALLET_H + 0.92, 11.35, 0.96, 0.68, 0.78, -0.18);

  addWoodenPallet(-7.6, 13.8, 1.48, 1.14, 0.3);
  addWoodCrate(-7.6, PALLET_H, 13.8, 1.25, 0.88, 0.92, 0.3);

  addWoodCrate(-4.8, 0, -0.4, 1.12, 0.82, 0.82, 0.05);
  addWoodCrate(6.2, 0, 0.8, 1.25, 0.9, 0.88, -0.08);
  addWoodCrate(13.9, 0.06, -1.6, 0.82, 0.72, 1.15, 0.0);

  addWoodenPallet(-8.4, -16.8, 1.62, 1.18, 0.18);
  addWoodCrate(-8.4, PALLET_H, -16.8, 1.4, 0.95, 0.96, 0.18);
  addWoodCrate(-8.3, PALLET_H + 0.95, -16.8, 0.95, 0.68, 0.76, -0.1);

  addWoodenPallet(7.8, -17.2, 1.56, 1.16, -0.22);
  addWoodCrate(7.8, PALLET_H, -17.2, 1.35, 0.92, 0.95, -0.22);

  addWoodenPallet(17.4, -3.5, 1.54, 1.14, 0.14);
  addWoodCrate(17.4, PALLET_H, -3.5, 1.32, 0.9, 0.92, 0.14);
  addWoodCrate(17.4, PALLET_H + 0.9, -3.5, 0.92, 0.65, 0.74, -0.2);

  // --- 8D. RIBBED INDUSTRIAL STEEL OIL DRUMS ---
  const drumGeo = trackGeo(createOilDrumGeometry());
  const drumClusters: Array<[number, number]> = [
    [-5.0, 9.6],
    [-4.55, 10.15],
    [3.4, 5.8],
    [3.95, 5.45],
    [8.7, 7.9],
    [9.22, 8.32],
    [-11.6, -4.4],
    [-11.0, -4.75],
    [-2.7, -11.2],
    [3.2, -10.8],
    [3.76, -11.18],
    [16.2, 7.4],
    [16.8, 7.15],
    [-17.2, 9.2],
  ];
  const drumInst = new THREE.InstancedMesh(drumGeo, mats.oilDrum, drumClusters.length);
  drumClusters.forEach(([dx, dz], i) => {
    dummy.position.set(dx, 0, dz);
    dummy.rotation.set(0, i * 1.17, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    drumInst.setMatrixAt(i, dummy.matrix);
    addRoundContactAO(dx, dz, 0.98);
    addCollider(dx - 0.31, 0, dz - 0.31, dx + 0.31, 0.89, dz + 0.31, 'metal', 'oil_drum');
  });
  drumInst.instanceMatrix.needsUpdate = true;
  registerMesh(drumInst, 'metal', true, true);
  propsGroup.add(drumInst);

  // --- 8E. WEATHERED TIRE STACKS ---
  const tireRadius = 0.34;
  const tireTube = 0.125;
  const tireGeo = trackGeo(new THREE.TorusGeometry(tireRadius, tireTube, 10, 20));
  tireGeo.rotateX(Math.PI / 2);

  const tireStackCenters: Array<[number, number, number]> = [
    [-2.0, 9.6, 3],
    [10.2, 5.4, 4],
    [-10.4, 6.2, 3],
    [-6.6, -11.2, 4],
    [11.4, -13.6, 3],
    [-17.6, -13.5, 4],
  ];
  const tireMatrices: THREE.Matrix4[] = [];
  for (const [tx, tz, count] of tireStackCenters) {
    for (let i = 0; i < count; i++) {
      const ox = Math.sin(i * 2.4 + tx) * 0.035;
      const oz = Math.cos(i * 3.1 + tz) * 0.035;
      dummy.position.set(tx + ox, tireTube + i * (tireTube * 1.88), tz + oz);
      dummy.rotation.set(0, i * 0.9, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      tireMatrices.push(dummy.matrix.clone());
    }
    addRoundContactAO(tx, tz, 1.38);
    addCollider(
      tx - (tireRadius + tireTube),
      0,
      tz - (tireRadius + tireTube),
      tx + (tireRadius + tireTube),
      count * tireTube * 1.9 + 0.04,
      tz + (tireRadius + tireTube),
      'concrete',
      'tire_stack',
    );
  }
  const tireInst = new THREE.InstancedMesh(tireGeo, mats.rubberTire, tireMatrices.length);
  tireMatrices.forEach((m, i) => tireInst.setMatrixAt(i, m));
  tireInst.instanceMatrix.needsUpdate = true;
  registerMesh(tireInst, 'concrete', true, true);
  propsGroup.add(tireInst);

  // --- 8F. GROUNDED PORTABLE HALOGEN WORK-LIGHT TRIPODS (YELLOW STEEL + REAL POINT LIGHTS!) ---
  const addWorkTripod = (x: number, z: number, yaw: number) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = yaw;
    propsGroup.add(g);
    addRoundContactAO(x, z, 1.05);

    const legGeo = trackGeo(new THREE.CylinderGeometry(0.017, 0.017, 0.96, 6));
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      const leg = new THREE.Mesh(legGeo, mats.tripodYellow);
      leg.position.set(Math.cos(a) * 0.22, 0.42, Math.sin(a) * 0.22);
      leg.rotation.z = -Math.cos(a) * 0.46;
      leg.rotation.x = Math.sin(a) * 0.46;
      g.add(leg);
    }

    const mast = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.022, 0.026, 1.38, 8)),
      mats.darkSteel,
    );
    mast.position.y = 0.92;
    g.add(mast);

    const bar = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.54, 0.042, 0.042)), mats.tripodYellow);
    bar.position.y = 1.62;
    g.add(bar);

    for (const hx of [-0.18, 0.18]) {
      // Dark steel caged halogen housing
      const box = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.22, 0.16, 0.13)), mats.darkSteel);
      box.position.set(hx, 1.72, 0);
      g.add(box);
      const bezel = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.24, 0.18, 0.02)),
        mats.tripodYellow,
      );
      bezel.position.set(hx, 1.72, 0.06);
      g.add(bezel);
      const lens = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(0.18, 0.12)), mats.emissiveWarm);
      lens.position.set(hx, 1.72, 0.072);
      g.add(lens);
    }

    // Real warm amber local work-light pool on wet asphalt & nearby walls!
    const localLight = new THREE.PointLight(0xffcb82, 6.5, 9.5, 1.8);
    localLight.position.set(x + Math.sin(yaw) * 0.22, 1.68, z + Math.cos(yaw) * 0.22);
    root.add(localLight);
  };
  addWorkTripod(-8.0, 2.2, 0.65);
  addWorkTripod(9.6, -4.4, -0.75);

  // --- 8G. HEAVY BLACK RUBBER POWER CABLES (TubeGeometry) SNAKING ON WET ASPHALT ---
  const rubberCableMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x14181e,
      roughness: 0.62,
      metalness: 0.08,
      envMapIntensity: 0.9,
    }),
  );
  const addPowerCable = (pts: Array<[number, number]>) => {
    const curve = new THREE.CatmullRomCurve3(
      pts.map(([cx, cz]) => new THREE.Vector3(cx, 0.024, cz)),
    );
    const tubeGeo = trackGeo(new THREE.TubeGeometry(curve, 36, 0.024, 6, false));
    const mesh = new THREE.Mesh(tubeGeo, rubberCableMat);
    mesh.castShadow = false;
    mesh.receiveShadow = true;
    propsGroup.add(mesh);
  };

  // Perimeter wall junction box -> West portable work-light tripod
  addPowerCable([
    [-21.4, 5.2],
    [-18.8, 5.6],
    [-15.2, 7.2],
    [-11.8, 5.8],
    [-9.4, 3.6],
    [-8.0, 2.2],
  ]);
  // East floodlight plinth / wall conduit -> East portable work-light tripod -> East container tunnel
  addPowerCable([
    [21.4, -7.6],
    [18.2, -7.2],
    [14.6, -5.8],
    [11.4, -5.2],
    [9.6, -4.4],
  ]);
  addPowerCable([
    [19.4, 18.8],
    [17.8, 13.5],
    [16.2, 9.6],
    [14.7, 6.2],
  ]);

  // =========================================================================
  // 9. DYNAMIC ENVIRONMENTAL FX: TAPERED RAIN STREAKS & LOW-ALTITUDE MIST
  // =========================================================================
  // 9A. Sleek Vertex-Color Tapered Falling Rain Streaks (1200 streaks, opacity 0.22)
  const RAIN_COUNT = 1200;
  const RAIN_BOX_XZ = 28;
  const RAIN_HEIGHT = 17;
  const rainPositions = new Float32Array(RAIN_COUNT * 2 * 3);
  const rainColors = new Float32Array(RAIN_COUNT * 2 * 3);
  const rainSeeds = new Float32Array(RAIN_COUNT * 4);

  for (let i = 0; i < RAIN_COUNT; i++) {
    const rx = (Math.random() - 0.5) * RAIN_BOX_XZ;
    const ry = Math.random() * RAIN_HEIGHT;
    const rz = (Math.random() - 0.5) * RAIN_BOX_XZ;
    const spd = 0.85 + Math.random() * 0.35;

    rainSeeds[i * 4] = rx;
    rainSeeds[i * 4 + 1] = ry;
    rainSeeds[i * 4 + 2] = rz;
    rainSeeds[i * 4 + 3] = spd;

    const p = i * 6;
    rainPositions[p] = rx;
    rainPositions[p + 1] = ry;
    rainPositions[p + 2] = rz;
    rainPositions[p + 3] = rx - 0.05;
    rainPositions[p + 4] = ry + 0.52;
    rainPositions[p + 5] = rz + 0.04;

    // Bright cool-silver leading bottom droplet tip -> smoothly fades to black at upper tail
    const bright = 0.72 + Math.random() * 0.28;
    rainColors[p] = 0.76 * bright;
    rainColors[p + 1] = 0.89 * bright;
    rainColors[p + 2] = 1.0 * bright;
    rainColors[p + 3] = 0.0;
    rainColors[p + 4] = 0.0;
    rainColors[p + 5] = 0.0;
  }

  const rainGeo = trackGeo(new THREE.BufferGeometry());
  const rainAttr = new THREE.BufferAttribute(rainPositions, 3);
  rainAttr.setUsage(THREE.DynamicDrawUsage);
  rainGeo.setAttribute('position', rainAttr);
  rainGeo.setAttribute('color', new THREE.BufferAttribute(rainColors, 3));

  const rainMat = trackMat(
    new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  const rainMesh = new THREE.LineSegments(rainGeo, rainMat);
  rainMesh.frustumCulled = false;
  rainMesh.renderOrder = 5;
  root.add(rainMesh);

  // 9B. Low-Altitude Backlit Courtyard Mist (strictly y ∈ [0.35, 3.6], NEVER floating in sky!)
  const MIST_COUNT = 220;
  const mistPositions = new Float32Array(MIST_COUNT * 3);
  const mistColors = new Float32Array(MIST_COUNT * 3);
  const mistBase = new Float32Array(MIST_COUNT * 4);

  const warmTint = new THREE.Color(0xffd6a0);
  const coolTint = new THREE.Color(0x9bc4ec);
  const tmpCol = new THREE.Color();

  for (let i = 0; i < MIST_COUNT; i++) {
    const mx = (Math.random() - 0.5) * 36;
    const my = 0.55 + Math.random() * 2.8; // Stays strictly inside y ∈ [0.35, 3.6] even with drift!
    const mz = (Math.random() - 0.5) * 36;
    const phase = Math.random() * Math.PI * 2;

    mistBase[i * 4] = mx;
    mistBase[i * 4 + 1] = my;
    mistBase[i * 4 + 2] = mz;
    mistBase[i * 4 + 3] = phase;

    mistPositions[i * 3] = mx;
    mistPositions[i * 3 + 1] = my;
    mistPositions[i * 3 + 2] = mz;

    tmpCol.lerpColors(coolTint, warmTint, Math.random() * 0.72);
    mistColors[i * 3] = tmpCol.r;
    mistColors[i * 3 + 1] = tmpCol.g;
    mistColors[i * 3 + 2] = tmpCol.b;
  }

  const mistGeo = trackGeo(new THREE.BufferGeometry());
  const mistPosAttr = new THREE.BufferAttribute(mistPositions, 3);
  mistPosAttr.setUsage(THREE.DynamicDrawUsage);
  mistGeo.setAttribute('position', mistPosAttr);
  mistGeo.setAttribute('color', new THREE.BufferAttribute(mistColors, 3));

  const mistSprite = trackTex(createMistSpriteTexture());
  const mistMat = trackMat(
    new THREE.PointsMaterial({
      size: 1.65,
      map: mistSprite,
      vertexColors: true,
      transparent: true,
      opacity: 0.055,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  const mistPoints = new THREE.Points(mistGeo, mistMat);
  mistPoints.frustumCulled = false;
  mistPoints.renderOrder = 4;
  root.add(mistPoints);

  // 9C. Zero-Allocation Ground-Aligned Horizontal Rain Splash Ripple Rings (zero floating bubbles!)
  const SPLASH_COUNT = 84;
  // [x, baseY, z, phase, rate] per ripple
  const splashState = new Float32Array(SPLASH_COUNT * 5);

  const seedSplash = (i: number, centerX: number, centerZ: number, initialPhase: number) => {
    const s = i * 5;
    const sx = Math.max(-20.2, Math.min(20.2, centerX + (Math.random() - 0.5) * 24));
    const sz = Math.max(-20.2, Math.min(20.2, centerZ + (Math.random() - 0.5) * 24));
    splashState[s] = sx;
    splashState[s + 1] = 0.015;
    splashState[s + 2] = sz;
    splashState[s + 3] = initialPhase;
    splashState[s + 4] = 2.4 + Math.random() * 1.6; // Lifetime 0.25..0.42s
  };

  const splashRingGeo = trackGeo(new THREE.RingGeometry(0.052, 0.072, 18));
  splashRingGeo.rotateX(-Math.PI * 0.5);
  const splashRingMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  const splashMesh = new THREE.InstancedMesh(splashRingGeo, splashRingMat, SPLASH_COUNT);
  splashMesh.frustumCulled = false;
  splashMesh.renderOrder = 3;
  const splashDummy = new THREE.Object3D();
  const splashColor = new THREE.Color();

  for (let i = 0; i < SPLASH_COUNT; i++) {
    seedSplash(i, 0, 8.0, Math.random());
    const s = i * 5;
    splashDummy.position.set(splashState[s], splashState[s + 1], splashState[s + 2]);
    splashDummy.scale.setScalar(0.5);
    splashDummy.updateMatrix();
    splashMesh.setMatrixAt(i, splashDummy.matrix);
    splashMesh.setColorAt(i, splashColor.setRGB(0.4, 0.5, 0.6));
  }
  splashMesh.instanceMatrix.needsUpdate = true;
  if (splashMesh.instanceColor) splashMesh.instanceColor.needsUpdate = true;
  root.add(splashMesh);

  // =========================================================================
  // 10. TACTICAL COVER POINTS, ENEMY SPAWNS & QA ANCHORS (COLLIDER-VALIDATED)
  // =========================================================================
  const isPointClear = (x: number, z: number, radius = 0.45): boolean => {
    for (const col of colliders) {
      if (col.blocksMovement === false) continue;
      if (col.box.max.y <= 0.1 || col.box.min.y >= 1.95) continue;
      if (
        x + radius > col.box.min.x &&
        x - radius < col.box.max.x &&
        z + radius > col.box.min.z &&
        z - radius < col.box.max.z
      ) {
        return false;
      }
    }
    return Math.abs(x) < 20.6 && Math.abs(z) < 20.6;
  };

  const makeCover = (
    x: number,
    z: number,
    nx: number,
    nz: number,
    height: 'low' | 'high',
  ): CoverPoint => {
    const normal = new THREE.Vector3(nx, 0, nz).normalize();
    let px = x;
    let pz = z;
    for (let step = 0; step < 6 && !isPointClear(px, pz, 0.48); step++) {
      px += normal.x * 0.25;
      pz += normal.z * 0.25;
    }
    return {
      position: new THREE.Vector3(px, 0, pz),
      coverNormal: normal,
      height,
    };
  };

  const coverPoints: CoverPoint[] = [
    makeCover(-3.6, 10.6, 0.16, 0.98, 'low'),
    makeCover(4.6, 11.8, -0.22, 0.97, 'low'),
    makeCover(2.1, 6.7, -0.14, 0.99, 'low'),
    makeCover(1.9, 4.1, 0.14, -0.99, 'low'),
    makeCover(-6.2, 14.3, 0.24, 0.97, 'low'),
    makeCover(7.8, 9.0, -0.34, 0.94, 'low'),
    makeCover(-8.4, 8.2, 0.34, 0.94, 'low'),
    makeCover(-9.3, 5.5, -0.34, -0.94, 'low'),
    makeCover(-11.8, 3.8, 0.97, 0.24, 'high'),
    makeCover(-11.2, -2.2, 0.97, 0.24, 'high'),
    makeCover(-14.6, -9.4, 0.36, 0.93, 'low'),
    makeCover(-16.0, -3.6, 0.42, 0.90, 'low'),
    makeCover(-1.4, -2.7, -0.1, -0.99, 'low'),
    makeCover(-4.4, 1.4, 0.0, -1.0, 'high'),
    makeCover(-1.8, 1.8, 1.0, 0.0, 'high'),
    makeCover(4.5, -1.5, 0.0, 1.0, 'high'),
    makeCover(2.2, 1.6, -1.0, 0.0, 'high'),
    makeCover(11.1, 5.4, -1.0, 0.0, 'high'),
    makeCover(11.1, -3.6, -1.0, 0.0, 'high'),
    makeCover(16.2, -8.4, -0.34, 0.94, 'low'),
    makeCover(-4.2, -12.1, 0.16, -0.98, 'low'),
    makeCover(4.6, -11.8, -0.2, -0.98, 'low'),
    makeCover(0.0, -13.1, 0.0, -1.0, 'low'),
    makeCover(-6.8, -15.6, 0.0, -1.0, 'high'),
    makeCover(6.8, -16.1, 0.0, -1.0, 'high'),
    makeCover(0.0, -18.1, 0.0, -1.0, 'low'),
  ];

  const rawEnemySpawns: Array<[number, number]> = [
    [-16.5, -17.5],
    [-8.5, -18.8],
    [0.0, -19.2],
    [8.8, -19.0],
    [16.8, -17.2],
    [-17.2, -8.5],
    [-9.5, -9.8],
    [0.0, -9.2],
    [9.4, -9.4],
    [17.4, -6.2],
    [13.2, -5.8],
    [-17.8, 3.2],
  ];

  const enemySpawns: THREE.Vector3[] = rawEnemySpawns.map(([sx, sz]) => {
    let x = sx;
    let z = sz;
    if (!isPointClear(x, z, 0.55)) {
      const dirs: Array<[number, number]> = [
        [0, 1],
        [0, -1],
        [1, 0],
        [-1, 0],
      ];
      for (const [dx, dz] of dirs) {
        if (isPointClear(x + dx * 1.1, z + dz * 1.1, 0.55)) {
          x += dx * 1.1;
          z += dz * 1.1;
          break;
        }
      }
    }
    return new THREE.Vector3(x, 0, z);
  });

  const qaAnchors: Record<string, QAAnchor> = {
    vista: {
      position: new THREE.Vector3(0, 1.65, 16.5),
      lookAt: new THREE.Vector3(0, 1.8, -6),
    },
    alley: {
      position: new THREE.Vector3(-12.5, 1.65, 11),
      lookAt: new THREE.Vector3(-4, 1.6, -9),
    },
    overview: {
      position: new THREE.Vector3(17.5, 11.5, 18.5),
      lookAt: new THREE.Vector3(-1, 1.0, -3),
    },
    combatSpot: {
      position: new THREE.Vector3(-3.2, 1.65, 11.5),
      lookAt: new THREE.Vector3(1.0, 1.5, -2.5),
    },
  };

  // =========================================================================
  // 11. ZERO-ALLOCATION PER-FRAME DYNAMIC UPDATE LOOP
  // =========================================================================
  const update = (dt: number, elapsed: number, playerPos: THREE.Vector3): void => {
    const safeDt = Math.min(dt, 0.05);
    timeUniform.value = elapsed;
    pbr.updateTime(elapsed);

    // 1. Update tapered falling rain streaks wrapped seamlessly around playerPos
    const halfBox = RAIN_BOX_XZ * 0.5;
    const windX = 1.45;
    const fallY = -16.8;
    const windZ = -1.15;
    const streakLen = 0.032;

    for (let i = 0; i < RAIN_COUNT; i++) {
      const s = i * 4;
      const spd = rainSeeds[s + 3];

      let rx = rainSeeds[s] + windX * spd * safeDt;
      let ry = rainSeeds[s + 1] + fallY * spd * safeDt;
      let rz = rainSeeds[s + 2] + windZ * spd * safeDt;

      let dx = rx - playerPos.x;
      if (dx > halfBox || dx < -halfBox) {
        dx = ((((dx + halfBox) % RAIN_BOX_XZ) + RAIN_BOX_XZ) % RAIN_BOX_XZ) - halfBox;
        rx = playerPos.x + dx;
      }

      let dz = rz - playerPos.z;
      if (dz > halfBox || dz < -halfBox) {
        dz = ((((dz + halfBox) % RAIN_BOX_XZ) + RAIN_BOX_XZ) % RAIN_BOX_XZ) - halfBox;
        rz = playerPos.z + dz;
      }

      if (ry < 0.05) {
        ry += RAIN_HEIGHT;
      }

      rainSeeds[s] = rx;
      rainSeeds[s + 1] = ry;
      rainSeeds[s + 2] = rz;

      const p = i * 6;
      rainPositions[p] = rx;
      rainPositions[p + 1] = ry;
      rainPositions[p + 2] = rz;
      rainPositions[p + 3] = rx - windX * streakLen * spd;
      rainPositions[p + 4] = ry - fallY * streakLen * spd;
      rainPositions[p + 5] = rz - windZ * streakLen * spd;
    }
    rainAttr.needsUpdate = true;

    // 2. Drift low-altitude mist motes strictly inside y ∈ [0.35, 3.6]
    for (let i = 0; i < MIST_COUNT; i++) {
      const b = i * 4;
      const phase = mistBase[b + 3];
      const p = i * 3;
      mistPositions[p] = mistBase[b] + Math.sin(elapsed * 0.34 + phase) * 0.72;
      mistPositions[p + 1] = Math.min(
        3.6,
        Math.max(0.35, mistBase[b + 1] + Math.cos(elapsed * 0.28 + phase * 1.3) * 0.2),
      );
      mistPositions[p + 2] = mistBase[b + 2] + Math.cos(elapsed * 0.31 + phase * 0.8) * 0.68;
    }
    mistPosAttr.needsUpdate = true;

    // 2b. Animate zero-allocation horizontal tarmac rain splash ripple rings (zero vertical hop)
    for (let i = 0; i < SPLASH_COUNT; i++) {
      const s = i * 5;
      let phase = splashState[s + 3] + splashState[s + 4] * safeDt;
      if (phase >= 1.0) {
        phase -= Math.floor(phase);
        seedSplash(i, playerPos.x, playerPos.z - 4.0, phase);
      } else {
        splashState[s + 3] = phase;
      }

      const ringScale = 0.28 + phase * 1.25;
      splashDummy.position.set(splashState[s], splashState[s + 1], splashState[s + 2]);
      splashDummy.scale.set(ringScale, 1.0, ringScale);
      splashDummy.updateMatrix();
      splashMesh.setMatrixAt(i, splashDummy.matrix);

      // Subtle cool-silver horizontal raindrop ripple fading smoothly to zero
      const fade = Math.sin(phase * Math.PI) * (1.0 - phase * 0.55);
      splashColor.setRGB(0.68 * fade, 0.80 * fade, 0.94 * fade);
      splashMesh.setColorAt(i, splashColor);
    }
    splashMesh.instanceMatrix.needsUpdate = true;
    if (splashMesh.instanceColor) splashMesh.instanceColor.needsUpdate = true;

    // 3. Organic fluorescent flicker inside East open shipping container
    const baseHum = 0.94 + 0.06 * Math.sin(elapsed * 43.0);
    const burstCycle = Math.sin(elapsed * 1.73) * Math.sin(elapsed * 5.91);
    const dip = burstCycle > 0.84 ? 0.38 + 0.45 * Math.abs(Math.sin(elapsed * 67.0)) : 1.0;
    const flicker = baseHum * dip;
    containerLight.intensity = 22 * flicker;
    containerLampMat.emissiveIntensity = 2.6 * flicker;

    // 4. Slow pulse on aviation red tower beacons
    for (let i = 0; i < beaconMats.length; i++) {
      const m = beaconMats[i];
      const phase = (m.userData.phase as number) || 0;
      const pulse = 0.25 + 0.75 * Math.pow(0.5 + 0.5 * Math.sin(elapsed * 2.4 + phase), 3.0);
      m.emissiveIntensity = 3.4 * pulse;
    }
  };

  const dispose = (): void => {
    scene.remove(root);
    for (const g of ownedGeos) g.dispose();
    for (const m of ownedMats) m.dispose();
    for (const t of ownedTexs) t.dispose();
    pbr.dispose();
  };

  const playerSpawnPos = new THREE.Vector3(0, 0, 16.5);
  update(0.016, 0, playerSpawnPos);

  return {
    group: root,
    colliders,
    shootableMeshes,
    coverPoints,
    playerSpawn: {
      position: playerSpawnPos,
      yaw: 0,
    },
    enemySpawns,
    qaAnchors,
    bounds: new THREE.Box3(new THREE.Vector3(-21.6, 0, -21.6), new THREE.Vector3(21.6, 14, 21.6)),
    update,
    dispose,
  };
}
