# BLACKOUT // KILLHOUSE

[简体中文](README.md) | **English**

**[Play online](https://tc3596.github.io/blackout-killhouse/)** · **[Watch and record a 34-second demo](https://tc3596.github.io/blackout-killhouse/?showcase=1)**

BLACKOUT // KILLHOUSE is a single-player first-person shooter prototype that runs in your browser. Armed with an M4A1 rifle and an M19 pistol, you fight through a rain-soaked training yard at night. Take cover behind shipping containers and sandbags as you face endless waves of AI opponents on a single map. How long can you survive, and how high can you score?

![A firefight in the training yard at night. The radar in the upper left marks enemy gunfire, and the lower right shows the current weapon and ammunition.](docs/gameplay.png)

## How to play

[Open the game](https://tc3596.github.io/blackout-killhouse/) in a desktop browser with WebGL 2 support. You'll need a mouse and keyboard. Click **DEPLOY TO KILLHOUSE** and allow the browser to lock the pointer. Press `Esc` to pause and release the cursor. Click **RESUME** to continue.

- **Watch the radar.** Red dots in the upper left briefly mark where enemies fired. Enemies peek out from cover and flank you, so they may have moved by the time a dot fades.
- **Clear a wave to resupply.** The first wave has 6 enemies. Each wave adds 2 more, up to 12 per wave. About 3 seconds after you clear the yard, both weapons refill and the next wave begins.
- **Take cover to heal.** Health starts regenerating after 4.5 seconds without taking damage. When you die, the results screen shows your wave, kills, headshots and score. Click **REDEPLOY** to start again at wave one.

A regular kill earns **100 points** and a headshot kill earns **150 points**. Clearing a wave adds **350 bonus points**.

| Action | Keyboard and mouse |
| --- | --- |
| Move / look around | `W A S D` / move the mouse |
| Fire / aim down sights | Left-click / hold the right mouse button |
| Sprint / steady your aim | Hold `Shift` while moving forward to sprint. Hold `Shift` while aiming to hold your breath |
| Crouch / slide | Press `C` to toggle crouch or hold `Ctrl` to crouch. Press either key while sprinting to slide |
| Lean left / right | Hold `Q` / `E` |
| Jump / vault | Press `Space` to jump. Stand close to low cover and face it to vault instead |
| Reload / change fire mode | Press `R` to reload or `B` to switch between semi-auto and full-auto on the M4A1 |
| Switch weapons | Press `1` for the M4A1 or `2` for the M19, or use the mouse wheel |
| Toggle sound / pause | `M` / `Esc` |

## Automated demo and recording

[Open showcase mode](https://tc3596.github.io/blackout-killhouse/?showcase=1) and click **START LIVE SELF-TEST & RECORD VIDEO** at the bottom of the page. The game runs a live demonstration of sliding, vaulting, leaning, aiming, reloading and switching weapons. You can sit back and watch.

After about 34 seconds, the browser will try to download `blackout-killhouse-gameplay.webm` with game audio (1280 × 720, targeting 30 fps). Recording requires a browser that supports WebM through `MediaRecorder`. For a look at the map without recording, open the [training yard overview](https://tc3596.github.io/blackout-killhouse/?qa=vista).

## How the project started

I built this prototype in November 2026 as an AI coding experiment with Gemini 4 Neon in Antigravity. Inspired by the close-quarters combat in *Call of Duty*, I wanted to see how a firefight would feel in a browser if code generated every model, texture and sound.

The game uses TypeScript and Three.js. Geometric shapes form the weapons and the training yard. Shaders draw reflections and raindrop ripples in puddles, while Web Audio synthesizes gunshots, footsteps and thunder in real time. The game loads no external 3D models, textures or audio files.

## Run locally

You'll need Git, Node.js (version 22 or later recommended) and npm.

```bash
git clone https://github.com/tc3596/blackout-killhouse.git
cd blackout-killhouse
npm ci
npm run dev
```

Open <http://127.0.0.1:5173/>. Append `?showcase=1` to the URL to run the demo locally.

| Command | Purpose |
| --- | --- |
| `npm run typecheck` | Check TypeScript types without building |
| `npm run build` | Check types and build the static site in `dist/` |
| `npm run preview` | Preview the built site locally on port `4173` by default |

## Where to start in the code

| Feature | Source files |
| --- | --- |
| Game loop, hit detection, scoring and wave progression | [main.ts](src/main.ts) |
| Map layout, wet surfaces and post-processing | [KillhouseMap](src/world/KillhouseMap.ts) · [ProceduralPBR](src/textures/ProceduralPBR.ts) · [PostProcessing](src/post/PostProcessing.ts) |
| Movement, weapons and ballistic effects | [PlayerController](src/player/PlayerController.ts) · [WeaponSystem](src/weapons/WeaponSystem.ts) · [BallisticsVFX](src/weapons/BallisticsVFX.ts) |
| Enemy spawning, cover selection and combat behavior | [EnemyManager](src/ai/EnemyManager.ts) |
| Spatial audio, radar and interface | [SpatialAudio](src/audio/SpatialAudio.ts) · [TacticalHUD](src/ui/TacticalHUD.ts) |
| Automated controls, self-tests and video recording | [ShowcaseRecorder](src/demo/ShowcaseRecorder.ts) |
