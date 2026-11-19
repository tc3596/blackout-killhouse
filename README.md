# BLACKOUT // KILLHOUSE

A 100% procedural Three.js tactical first-person shooter vertical slice built with TypeScript, WebGL2 PBR shaders, and procedural Web Audio — zero external 3D models, textures, or audio files.

**Play Live:** https://tc3596.github.io/blackout-killhouse/

---

## Highlights

- **Procedural Rain-Slicked Killhouse & PBR Materials:** 1024px band-limited wet tarmac with world-space domain-warped drainage mirror puddles & animated raindrop ripples, 84 instanced horizontal ground ripple rings, volumetric floodlight shafts, catenary overhead work lights, recessed storm drains, wooden crate pallets, `"01/02 BREACH"` stencils, and a 360° twilight industrial skyline.
- **Tactical Weapons & Ballistics:** Laser-engraved **M4A1 SOPMOD** (beveled EOTech EXPS3 holographic sight with centered 65-MOA crimson reticle, visible brass cartridges in PMAG window, PEQ-15 laser) and **M19 TACTICAL** sidearm (machined slide, loaded-chamber indicator, glowing green 3-dot tritium iron sights), plus compensator muzzle flashes, tracers, spinning 5.56mm brass casings, surface-specific sparks & bullet decals.
- **Modern Warfare Movement Feel:** Crisp ground acceleration, tactical sprint, crouch-slide with camera roll, wall-safe `Q/E` tactical lean, waist-high cover vault/mantle (`Space`), ADS hold-breath steady aim (`Shift` while ADS), directional hit-flinch, and auto-regenerating health.
- **Articulated Enemy Operators & Tactical AI:** Bloused combat trousers, Coyote SAPI plate carriers, titanium GPNVG-18 quad-tube night-vision goggles, gimbal-free chest-mounted MK18 carbines with analytical 2-bone arm IK, cover-seeking/peeking/flanking FSM, zone-specific hit staggers (head/torso/limb), and multi-stage death collapse.
- **Procedural Spatial Web Audio & Tactical HUD:** Multi-layer gunfire with outdoor courtyard convolution reverb, wet tarmac footsteps, vault/ADS foley, last-5-rounds magazine spring click, low-HP muffled heartbeat filter, distant thunder, frosted blueprint **Tactical Radar (`SEC-04 // KILLHOUSE`)** with live hostile gunfire pings, dynamic crosshair, compass, hitmarkers, and kinetic `+150 HEADSHOT` score popups.

---

## Controls

| Input | Action |
|---|---|
| `WASD` | Move |
| `Shift` | Tactical Sprint · Hold while ADS for **Steady Breath** |
| `C` / `Ctrl` | Crouch · Press while sprinting for **Tactical Crouch-Slide** |
| `Q` / `E` | **Tactical Lean / Peek** |
| `Space` | Jump · Press facing waist-high cover to **Vault / Mantle** |
| `LMB` / `RMB` | Fire / Aim Down Sights |
| `R` | Reload |
| `1` / `2` / `Scroll` | Switch **M4A1 SOPMOD** / **M19 TACTICAL** |
| `B` | Toggle Fire Mode (`AUTO` / `SEMI`) |
| `M` | Mute / Unmute Audio |
| `Esc` | Pause / Unlock Cursor |

---

## Run Locally

```bash
npm install
npm run dev
```

Build production bundle:

```bash
npm run build
```
