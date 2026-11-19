import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import type { PostFXState } from '../types';

/**
 * Custom linear-HDR cinematic color grading, split-toning, micro film grain,
 * optical/damage vignette, and dynamic radial chromatic aberration shader.
 * Executes prior to OutputPass (which performs ACESFilmic tone mapping & sRGB output).
 */
export const TacticalGradeShader = {
  name: 'TacticalGradeShader',
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
    uTime: { value: 0 },
    uDamageVignette: { value: 0 },
    uChromaticPulse: { value: 0 },
    uAdsFocus: { value: 0 },
    uMuzzleExposure: { value: 0 },
    uAspect: { value: 16 / 9 },
    uTexelSize: { value: new THREE.Vector2(1 / 1280, 1 / 720) },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uDamageVignette;
    uniform float uChromaticPulse;
    uniform float uAdsFocus;
    uniform float uMuzzleExposure;
    uniform float uAspect;
    uniform vec2 uTexelSize;
    varying vec2 vUv;

    float hash12(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }

    void main() {
      vec2 centered = vUv - 0.5;
      vec2 aspectCentered = vec2(centered.x * uAspect, centered.y);
      float dist = length(centered);
      float aspectDist = length(aspectCentered);

      // 1. Dynamic radial chromatic aberration (near-zero at rest, pulses on gunfire/damage)
      float caAmount = (0.00025 + clamp(uChromaticPulse, 0.0, 1.0) * 0.0055) * smoothstep(0.12, 0.78, dist);
      vec2 caOffset = centered * caAmount;

      vec3 col;
      if (caAmount > 0.00035) {
        col.r = texture2D(tDiffuse, clamp(vUv + caOffset, 0.001, 0.999)).r;
        col.g = texture2D(tDiffuse, vUv).g;
        col.b = texture2D(tDiffuse, clamp(vUv - caOffset, 0.001, 0.999)).b;
      } else {
        col = texture2D(tDiffuse, vUv).rgb;
      }

      col = max(col, vec3(0.0));

      // 1b. Lightweight 4-tap CAS-style Contrast-Adaptive Sharpening (0.18 strength, anti-ringing clamp)
      vec3 cN = max(texture2D(tDiffuse, clamp(vUv + vec2(0.0, uTexelSize.y), 0.001, 0.999)).rgb, vec3(0.0));
      vec3 cS = max(texture2D(tDiffuse, clamp(vUv - vec2(0.0, uTexelSize.y), 0.001, 0.999)).rgb, vec3(0.0));
      vec3 cE = max(texture2D(tDiffuse, clamp(vUv + vec2(uTexelSize.x, 0.0), 0.001, 0.999)).rgb, vec3(0.0));
      vec3 cW = max(texture2D(tDiffuse, clamp(vUv - vec2(uTexelSize.x, 0.0), 0.001, 0.999)).rgb, vec3(0.0));
      vec3 avg4 = (cN + cS + cE + cW) * 0.25;
      vec3 cMin = min(col, min(min(cN, cS), min(cE, cW)));
      vec3 cMax = max(col, max(max(cN, cS), max(cE, cW)));
      float casLum = dot(col, vec3(0.2126, 0.7152, 0.0722));
      float casWeight = 0.18 * (1.0 - smoothstep(0.95, 2.2, casLum)) * smoothstep(0.015, 0.08, casLum);
      col = clamp(col + (col - avg4) * casWeight, cMin * 0.94, cMax * 1.06);

      // 2. Subtle linear exposure lift on muzzle flash
      col *= 1.0 + clamp(uMuzzleExposure, 0.0, 1.0) * 0.24;

      // 3. Cinematic S-curve contrast & Modern Warfare cool-shadow / warm-highlight split-toning
      float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
      float shadowMask = 1.0 - smoothstep(0.02, 0.34, lum);
      float highlightMask = smoothstep(0.22, 1.15, lum);

      // Cool steel-blue shadow grade + subtle warm amber-ivory highlight balance
      vec3 shadowTint = vec3(0.93, 0.99, 1.08);
      vec3 highlightTint = vec3(1.03, 1.00, 0.95);
      vec3 grade = mix(vec3(1.0), shadowTint, shadowMask * 0.55);
      grade = mix(grade, highlightTint, highlightMask * 0.48);
      col *= grade;

      // Gentle luminance-preserving midtone S-curve (keeps HDR highlights intact for ACESFilmic)
      float compressed = lum / (1.0 + lum);
      float sCurve = mix(compressed, compressed * compressed * (3.0 - 2.0 * compressed), 0.14);
      float curveScale = (lum > 0.0001) ? ((sCurve / max(1.0 - sCurve, 0.001)) / lum) : 1.0;
      col *= mix(1.0, clamp(curveScale, 0.86, 1.16), 0.65);

      // Slight tactical saturation refinement (clean, grounded filmic palette)
      float gradedLum = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(gradedLum), col, 1.04);

      // 4. Optical lens vignette (slightly tighter during ADS focus)
      float adsTighten = clamp(uAdsFocus, 0.0, 1.0) * 0.12;
      float vig = smoothstep(0.46 - adsTighten * 0.4, 1.06 - adsTighten, aspectDist);
      col *= 1.0 - vig * (0.24 + adsTighten * 0.55);

      // 4b. Ultra-subtle outer-corner rain-mist condensation glint (strictly aspectDist > 0.72, <= 0.04)
      float cornerMist = smoothstep(0.72, 1.08, aspectDist);
      if (cornerMist > 0.001) {
        vec2 dropGrid = aspectCentered * 9.5;
        float dSeed = hash12(floor(dropGrid));
        vec2 dLocal = fract(dropGrid) - 0.5;
        float dropShape = smoothstep(0.42, 0.08, length(dLocal));
        float dropGlint = smoothstep(0.58, 0.94, dSeed) * dropShape * (0.7 + 0.3 * sin(uTime * 1.6 + dSeed * 20.0));
        vec3 mistSheen = mix(vec3(0.26, 0.42, 0.62), avg4 * 0.85 + vec3(0.16, 0.24, 0.36), 0.5);
        col += mistSheen * cornerMist * (0.014 + 0.026 * dropGlint);
      }

      // 5. Pulsing crimson peripheral damage vignette
      float dmg = clamp(uDamageVignette, 0.0, 1.0);
      if (dmg > 0.001) {
        float pulse = 0.88 + 0.12 * sin(uTime * 11.0);
        float dmgEdge = smoothstep(0.24, 0.84, dist) * dmg * pulse;
        vec3 bloodDark = col * vec3(1.08, 0.30, 0.26) + vec3(0.42, 0.025, 0.02);
        col = mix(col, bloodDark, clamp(dmgEdge * 0.78, 0.0, 0.82));
      }

      // 6. Subtle animated micro film grain (~0.018 strength, luminance-adaptive so shadows stay clean)
      vec2 grainCoord = floor(gl_FragCoord.xy) + fract(uTime * vec2(17.3, 31.7)) * 256.0;
      float grain = hash12(grainCoord) - 0.5;
      float grainWeight = 0.018 * (0.35 + 0.65 * smoothstep(0.0, 0.25, gradedLum));
      col = max(col + vec3(grain * grainWeight), vec3(0.0));

      gl_FragColor = vec4(col, 1.0);
    }
  `,
};

/**
 * Pre-bloom HDR sanitizer pass: prevents any NaN/Inf pixel from ever entering
 * UnrealBloomPass's mip blur chain (which otherwise expands into giant black tiles).
 */
const HDRSanitizeShader = {
  name: 'HDRSanitizeShader',
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    varying vec2 vUv;
    float sanitize(float v) {
      return (v >= 0.0 && v <= 24.0) ? v : ((v > 24.0) ? 24.0 : 0.0);
    }
    void main() {
      vec4 tex = texture2D(tDiffuse, vUv);
      gl_FragColor = vec4(sanitize(tex.r), sanitize(tex.g), sanitize(tex.b), 1.0);
    }
  `,
};

export class TacticalPostProcessor {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly composer: EffectComposer;
  private readonly renderTarget: THREE.WebGLRenderTarget;
  private readonly renderPass: RenderPass;
  private readonly sanitizePass: ShaderPass;
  private readonly bloomPass: UnrealBloomPass;
  private readonly gradePass: ShaderPass;
  private readonly outputPass: OutputPass;

  constructor(
    renderer: THREE.WebGLRenderer,
    scene: THREE.Scene,
    camera: THREE.PerspectiveCamera,
  ) {
    this.renderer = renderer;

    // Calibrated HDR ACESFilmic & PCFSoftShadowMap renderer setup
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const size = new THREE.Vector2();
    renderer.getSize(size);
    const width = Math.max(1, size.x);
    const height = Math.max(1, size.y);
    const pixelRatio = renderer.getPixelRatio();

    // HalfFloat HDR render target with WebGL2 MSAA so bloom has true HDR range and edges stay crisp
    const samples = renderer.capabilities.isWebGL2
      ? Math.min(4, renderer.capabilities.maxSamples || 0)
      : 0;

    this.renderTarget = new THREE.WebGLRenderTarget(
      Math.max(1, Math.floor(width * pixelRatio)),
      Math.max(1, Math.floor(height * pixelRatio)),
      {
        type: THREE.HalfFloatType,
        samples,
      },
    );

    this.composer = new EffectComposer(renderer, this.renderTarget);
    this.composer.setPixelRatio(pixelRatio);
    this.composer.setSize(width, height);

    // 1. Primary 3D scene pass
    this.renderPass = new RenderPass(scene, camera);
    this.composer.addPass(this.renderPass);

    // 1b. Pre-bloom HDR NaN/Inf sanitizer pass
    this.sanitizePass = new ShaderPass(HDRSanitizeShader);
    this.composer.addPass(this.sanitizePass);

    // 2. Selective HDR bloom (strictly bright lamps, muzzle flash, red dots, NVGs, sparks)
    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.28, // strength
      0.45, // radius
      1.05, // threshold
    );
    this.composer.addPass(this.bloomPass);

    // 3. Custom tactical cinematic color grade, CAS sharpening, grain, vignette & chromatic pulse
    this.gradePass = new ShaderPass(TacticalGradeShader);
    this.gradePass.uniforms.uAspect.value = width / height;
    this.gradePass.uniforms.uTexelSize.value.set(
      1 / Math.max(1, width * pixelRatio),
      1 / Math.max(1, height * pixelRatio),
    );
    this.composer.addPass(this.gradePass);

    // 4. Canonical ACESFilmic tone mapping + linear-to-sRGB OutputPass
    this.outputPass = new OutputPass();
    this.composer.addPass(this.outputPass);
  }

  public render(state: PostFXState, time: number): void {
    const u = this.gradePass.uniforms;
    u.uTime.value = time;
    u.uDamageVignette.value = state.damageVignette;
    u.uChromaticPulse.value = state.chromaticPulse;
    u.uAdsFocus.value = state.adsFocus;
    u.uMuzzleExposure.value = state.muzzleExposure;

    this.composer.render();
  }

  public resize(width: number, height: number): void {
    const w = Math.max(1, width);
    const h = Math.max(1, height);
    const pixelRatio = this.renderer.getPixelRatio();

    this.composer.setPixelRatio(pixelRatio);
    this.composer.setSize(w, h);
    this.bloomPass.resolution.set(w, h);
    this.gradePass.uniforms.uAspect.value = w / h;
    this.gradePass.uniforms.uTexelSize.value.set(
      1 / Math.max(1, w * pixelRatio),
      1 / Math.max(1, h * pixelRatio),
    );
  }

  public dispose(): void {
    this.sanitizePass.dispose();
    this.bloomPass.dispose();
    this.gradePass.dispose();
    this.outputPass.dispose();
    this.renderTarget.dispose();
    this.composer.dispose();
  }
}
