# BLACKOUT // KILLHOUSE

**[在线试玩 · Play](https://tc3596.github.io/blackout-killhouse/)** · **[自动演示与录屏 · 34 秒](https://tc3596.github.io/blackout-killhouse/?showcase=1)** · [English quick start](#english-quick-start)

一款在浏览器里玩的单人第一人称射击游戏原型。你带着 M4A1 步枪和 M19 手枪进入雨夜训练场，在集装箱和沙袋之间迎战 AI 敌人。地图固定，波次没有上限，目标是尽量活得更久、拿到更高分。

![雨夜训练场实机画面，左上角雷达标出敌人开火的位置，右下角显示当前武器和弹药](docs/gameplay.png)

## 怎么玩

用支持 WebGL 2 的桌面浏览器打开[游戏](https://tc3596.github.io/blackout-killhouse/)，准备好键盘和鼠标。点击 **DEPLOY TO KILLHOUSE** 进入训练场，允许浏览器锁定鼠标。按 `Esc` 暂停并释放鼠标，点击 **RESUME** 继续。

- **看雷达找人。** 左上角的红点会短暂标出敌人开火的位置。敌人会从掩体后探头，也会绕到你侧面。红点消失后，他们可能已经换了位置。
- **清场后补弹。** 第一波有 6 名敌人，之后每波增加 2 名，最多每波 12 名。清场约 3 秒后，两把武器都会补满弹药，下一波开始。
- **受伤后找掩护。** 连续 4.5 秒没有受到伤害就会开始回血。阵亡后可以查看波次、击杀数、爆头数和总分，点击 **REDEPLOY** 从第一波重来。

普通击杀得 **100 分**，爆头击杀得 **150 分**，每清完一波额外得 **350 分**。

| 操作 | 键鼠 |
| --- | --- |
| 移动 / 转向 | `W A S D` / 移动鼠标 |
| 射击 / 开镜 | 鼠标左键 / 按住右键 |
| 冲刺 / 屏息稳枪 | 前进时按住 `Shift` 冲刺，开镜时按住 `Shift` 屏息 |
| 蹲下 / 滑铲 | `C` 切换蹲姿，或按住 `Ctrl` 蹲下。冲刺起来后按任一键滑铲 |
| 左右探身 | 按住 `Q` / `E` |
| 跳跃 / 翻越 | `Space`，靠近并面向低掩体时翻越 |
| 换弹 / 切换射击模式 | `R` 换弹，`B` 在半自动和全自动之间切换（仅 M4A1） |
| 切换武器 | `1` 选 M4A1，`2` 选 M19，或滚动鼠标滚轮 |
| 静音 / 暂停 | `M` / `Esc` |

## 自动演示与录屏

打开[演示模式](https://tc3596.github.io/blackout-killhouse/?showcase=1)，点击页面底部的 **START LIVE SELF-TEST & RECORD VIDEO**。游戏会实时演示滑铲、翻越、探身、瞄准、换弹和切枪，无需手动操作。

演示约 34 秒。结束时，浏览器会尝试下载带游戏声音的 `blackout-killhouse-gameplay.webm`（1280 × 720，目标 30 fps）。录制需要浏览器支持 WebM 格式的 `MediaRecorder`。只想看场景可以直接打开[训练场全景](https://tc3596.github.io/blackout-killhouse/?qa=vista)。

## 项目由来

这个原型源于 2026 年 11 月的一次 AI 编程实验。受《使命召唤》近距离战斗的启发，我在 Antigravity 里用 Gemini 4 Neon 测试了一个想法——只用代码生成模型、贴图和声音，能在浏览器里做出怎样的交火体验？

游戏用 TypeScript 和 Three.js 编写。枪械和场景由几何体搭建，着色器绘制路面积水的反光和雨滴涟漪，Web Audio 实时合成枪声、脚步声和雷声。游戏运行时无需加载外部 3D 模型、贴图或音频文件。

## 本地运行

需要 Git、Node.js（建议 22 或更高版本）和 npm。

```bash
git clone https://github.com/tc3596/blackout-killhouse.git
cd blackout-killhouse
npm ci
npm run dev
```

打开 <http://127.0.0.1:5173/>。本地也可以在地址末尾加上 `?showcase=1` 启动演示模式。

| 命令 | 用途 |
| --- | --- |
| `npm run typecheck` | 只检查 TypeScript 类型 |
| `npm run build` | 检查类型并将静态文件构建到 `dist/` |
| `npm run preview` | 构建后在本地预览，默认端口为 `4173` |

## 从哪里读代码

| 想了解的功能 | 源码入口 |
| --- | --- |
| 游戏循环、命中判定、计分和波次切换 | [main.ts](src/main.ts) |
| 训练场布局、雨水材质和画面后处理 | [KillhouseMap](src/world/KillhouseMap.ts) · [ProceduralPBR](src/textures/ProceduralPBR.ts) · [PostProcessing](src/post/PostProcessing.ts) |
| 玩家移动、枪械和弹道特效 | [PlayerController](src/player/PlayerController.ts) · [WeaponSystem](src/weapons/WeaponSystem.ts) · [BallisticsVFX](src/weapons/BallisticsVFX.ts) |
| 敌人生成、掩体选择和交战逻辑 | [EnemyManager](src/ai/EnemyManager.ts) |
| 空间音效、雷达和界面 | [SpatialAudio](src/audio/SpatialAudio.ts) · [TacticalHUD](src/ui/TacticalHUD.ts) |
| 自动操作、功能自测和视频录制 | [ShowcaseRecorder](src/demo/ShowcaseRecorder.ts) |

## English quick start

This single-player Three.js shooter generates its models, textures and sounds in code. Survive successive waves of AI opponents on a single map. Each cleared wave refills both weapons. Take cover for 4.5 seconds without taking damage to start healing.

[Play in a desktop browser](https://tc3596.github.io/blackout-killhouse/) with WebGL 2, a mouse and a keyboard. Click **DEPLOY TO KILLHOUSE** and allow pointer lock.

- **Move** with WASD, sprint with Shift, lean with Q/E and jump or vault with Space. Press C or hold Ctrl to crouch. Use either while sprinting to slide.
- **Fire** with the left mouse button. Hold the right button to aim and Shift to steady your aim. Reload with R, switch weapons with 1/2 or the wheel and toggle the M4A1 fire mode with B.
- **Mute** with M. Press Esc to pause and release the cursor.

For a hands-free demo, [open showcase mode](https://tc3596.github.io/blackout-killhouse/?showcase=1) and click **START LIVE SELF-TEST & RECORD VIDEO**. After about 34 seconds, the browser will attempt to download a WebM recording with game audio.

To run locally, clone the repository, then run `npm ci` and `npm run dev` in its root directory. Open <http://127.0.0.1:5173/>. Run `npm run build` to generate the static site in `dist/`.
