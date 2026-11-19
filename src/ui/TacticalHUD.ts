import type {
  FireMode,
  GameStats,
  KillFeedEntry,
  PlayerSnapshot,
  PlayerStance,
  RadarPing,
  WeaponHUDState,
  WeaponId,
} from '../types';

export type HUDAction = 'deploy' | 'resume' | 'restart' | 'mute';
export type HUDOverlayState = 'start' | 'playing' | 'paused' | 'dead';

interface ActiveKillFeedItem {
  id: number;
  el: HTMLDivElement;
  age: number;
  lifetime: number;
}

interface ActiveRadarPing {
  x: number;
  z: number;
  age: number;
  lifetime: number;
  group: SVGGElement;
  pulseRing: SVGCircleElement;
  coreDot: SVGCircleElement;
}

interface ActiveScorePopup {
  el: HTMLDivElement;
  age: number;
  holdRemaining: number;
  lifetime: number;
}

const COMPASS_VIEW_WIDTH = 360;
const COMPASS_PX_PER_DEG = 2.8;
const RELOAD_RING_RADIUS = 18;
const RELOAD_RING_CIRCUMFERENCE = 2 * Math.PI * RELOAD_RING_RADIUS;
const HP_SEGMENTS = 10;
const MAX_KILLFEED_ITEMS = 5;
const KILLFEED_LIFETIME_SEC = 5.4;

const RADAR_SIZE = 142;
const RADAR_HALF = RADAR_SIZE * 0.5;
const RADAR_PX_PER_METER = 3.1;
const RADAR_CLAMP_RADIUS = 58;
const RADAR_PING_LIFETIME_SEC = 2.6;
const MAX_RADAR_PINGS = 10;

const MAX_SCORE_POPUPS = 4;
const SCORE_POPUP_LIFETIME_SEC = 1.4;

const CARDINAL_LABELS: Record<number, string> = {
  0: 'N',
  45: 'NE',
  90: 'E',
  135: 'SE',
  180: 'S',
  225: 'SW',
  270: 'W',
  315: 'NW',
};

const SVG_NS = 'http://www.w3.org/2000/svg';

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function pad2(n: number): string {
  const clamped = Math.max(0, Math.floor(n));
  return clamped < 10 ? `0${clamped}` : String(clamped);
}

function pad3(n: number): string {
  const clamped = Math.max(0, Math.floor(n));
  if (clamped < 10) return `00${clamped}`;
  if (clamped < 100) return `0${clamped}`;
  return String(clamped);
}

/**
 * TacticalHUD
 * Modern Warfare (2019–2024) minimal military precision HUD for "BLACKOUT // KILLHOUSE".
 * Zero external assets, zero per-frame DOM allocations, GPU-composited animations,
 * leaving ~85% of the viewport completely open and unobstructed.
 */
export class TacticalHUD {
  private readonly container: HTMLElement;
  private readonly styleEl: HTMLStyleElement;
  private readonly root: HTMLDivElement;
  private readonly liveLayer: HTMLDivElement;

  // Top-left frosted blueprint tactical radar
  private readonly radarWrap: HTMLDivElement;
  private readonly radarWorldGroup: SVGGElement;
  private readonly radarPingsGroup: SVGGElement;
  private readonly radarNorthEl: HTMLSpanElement;
  private readonly radarPings: ActiveRadarPing[] = [];

  // Top-center compass & wave pill
  private readonly compassTrack: HTMLDivElement;
  private readonly compassHeadingEl: HTMLSpanElement;
  private readonly waveTextEl: HTMLSpanElement;
  private readonly waveHostilesEl: HTMLSpanElement;
  private readonly waveDotEl: HTMLSpanElement;

  // Center reticle, reload ring, hitmarker, contextual prompts, score popups & damage arc
  private readonly crosshairGroup: HTMLDivElement;
  private readonly crossTop: HTMLSpanElement;
  private readonly crossBottom: HTMLSpanElement;
  private readonly crossLeft: HTMLSpanElement;
  private readonly crossRight: HTMLSpanElement;
  private readonly crossDot: HTMLSpanElement;

  private readonly reloadGroup: HTMLDivElement;
  private readonly reloadProgressCircle: SVGCircleElement;

  private readonly hitmarkerSvg: SVGSVGElement;
  private readonly hitmarkerOuterGroup: SVGGElement;

  private readonly vaultPromptEl: HTMLDivElement;
  private readonly steadyPillEl: HTMLDivElement;
  private readonly scorePopupsContainer: HTMLDivElement;
  private readonly scorePopups: ActiveScorePopup[] = [];

  private readonly damageArcWrap: HTMLDivElement;
  private readonly damageVignetteEl: HTMLDivElement;

  // Bottom-left vitals
  private readonly hpNumberEl: HTMLSpanElement;
  private readonly hpMaxEl: HTMLSpanElement;
  private readonly hpSegments: HTMLDivElement[] = [];
  private readonly hpTrailBar: HTMLDivElement;
  private readonly stanceBadgeEl: HTMLSpanElement;
  private readonly stanceDotEl: HTMLSpanElement;
  private readonly leanBadgeEl: HTMLSpanElement;
  private readonly scoreValEl: HTMLSpanElement;
  private readonly streakValEl: HTMLSpanElement;

  // Bottom-right weapon & ammo card
  private readonly weaponNameEl: HTMLSpanElement;
  private readonly weaponCaliberEl: HTMLSpanElement;
  private readonly fireModeEl: HTMLSpanElement;
  private readonly ammoMagEl: HTMLSpanElement;
  private readonly ammoReserveEl: HTMLSpanElement;
  private readonly reloadPromptEl: HTMLDivElement;
  private readonly slotM4El: HTMLDivElement;
  private readonly slotM19El: HTMLDivElement;

  // Top-right kill feed & perf
  private readonly fpsValEl: HTMLSpanElement;
  private readonly audioStatusEl: HTMLSpanElement;
  private readonly killFeedContainer: HTMLDivElement;
  private readonly killFeedItems: ActiveKillFeedItem[] = [];
  private readonly seenKillIds = new Set<number>();

  // Banner toast
  private readonly bannerEl: HTMLDivElement;
  private readonly bannerTitleEl: HTMLDivElement;
  private readonly bannerSubtitleEl: HTMLDivElement;

  // Overlays
  private readonly startOverlay: HTMLDivElement;
  private readonly pauseOverlay: HTMLDivElement;
  private readonly deadOverlay: HTMLDivElement;
  private readonly pauseMetaEl: HTMLDivElement;
  private readonly pauseAudioBtn: HTMLButtonElement;
  private readonly deadWaveEl: HTMLSpanElement;
  private readonly deadKillsEl: HTMLSpanElement;
  private readonly deadHeadshotsEl: HTMLSpanElement;
  private readonly deadScoreEl: HTMLSpanElement;

  // Action listeners & button cleanup
  private readonly actionCallbacks = new Set<(action: HUDAction) => void>();
  private readonly cleanupHandlers: Array<() => void> = [];

  // Runtime state (cached to avoid redundant DOM writes)
  private overlayState: HUDOverlayState = 'start';
  private qaHudOnly = false;
  private crosshairVisible = true;
  private muted = false;

  private smoothedGapPx = 7;
  private hpTrailRatio = 1;
  private hitmarkerHoldTimer = 0;
  private hitmarkerFadeTimer = 0;
  private hitmarkerFadeDuration = 0.16;
  private hitmarkerSnapTimer = 0;
  private hitmarkerCritical = false;

  private damageArcAlpha = 0;
  private damageArcAngleDeg = 0;
  private lastSeenDamageTime = -1;

  private bannerTimer = 0;
  private bannerVisible = false;

  // Cached text/state values
  private lastHeadingStr = '';
  private lastWave = -1;
  private lastEnemies = -1;
  private lastHpInt = -1;
  private lastMaxHpInt = -1;
  private lastHpState: 'ok' | 'warn' | 'crit' | '' = '';
  private lastStance: PlayerStance | '' = '';
  private lastLeanDir: -1 | 0 | 1 = 0;
  private lastCanVault = false;
  private lastSteadyVisible = false;
  private lastScore = -1;
  private lastStreak = -1;
  private lastFps = -1;
  private lastWeaponId: WeaponId | '' = '';
  private lastWeaponName = '';
  private lastCaliber = '';
  private lastFireMode: FireMode | '' = '';
  private lastAmmoMag = -1;
  private lastAmmoReserve = -1;
  private lastAmmoState: 'ok' | 'low' | 'empty' | '' = '';
  private lastPromptState: 'none' | 'reload' | 'empty' = 'none';
  private lastReloading = false;
  private lastStats: GameStats = {
    wave: 1,
    enemiesRemaining: 0,
    enemiesTotalInWave: 0,
    kills: 0,
    headshots: 0,
    score: 0,
    streak: 0,
    fps: 60,
  };

  constructor(container: HTMLElement) {
    this.container = container;

    // 1. Inject scoped minimal tactical CSS
    this.styleEl = document.createElement('style');
    this.styleEl.setAttribute('data-bk-hud', 'true');
    this.styleEl.textContent = TacticalHUD.buildStyles();
    document.head.appendChild(this.styleEl);

    // 2. Root wrapper over WebGL canvas
    this.root = document.createElement('div');
    this.root.className = 'bk-hud-root';

    // Peripheral hit / low-HP radial vignette
    this.damageVignetteEl = document.createElement('div');
    this.damageVignetteEl.className = 'bk-hud-vignette';
    this.root.appendChild(this.damageVignetteEl);

    // Live gameplay HUD layer (always non-interactive)
    this.liveLayer = document.createElement('div');
    this.liveLayer.className = 'bk-hud-live';
    this.root.appendChild(this.liveLayer);

    // --- TOP-LEFT FROSTED BLUEPRINT TACTICAL RADAR ---
    const radarBuilt = this.buildRadarElement();
    this.radarWrap = radarBuilt.wrap;
    this.radarWorldGroup = radarBuilt.worldGroup;
    this.radarPingsGroup = radarBuilt.pingsGroup;
    this.radarNorthEl = radarBuilt.northEl;
    this.liveLayer.appendChild(this.radarWrap);

    // --- TOP-CENTER COMPASS + WAVE PILL ---
    const topCenter = document.createElement('div');
    topCenter.className = 'bk-top-center';

    const compassShell = document.createElement('div');
    compassShell.className = 'bk-compass-shell';

    const compassChevron = document.createElement('div');
    compassChevron.className = 'bk-compass-chevron';
    compassShell.appendChild(compassChevron);

    const compassMask = document.createElement('div');
    compassMask.className = 'bk-compass-mask';

    this.compassTrack = document.createElement('div');
    this.compassTrack.className = 'bk-compass-track';
    this.populateCompassTrack(this.compassTrack);
    compassMask.appendChild(this.compassTrack);
    compassShell.appendChild(compassMask);

    this.compassHeadingEl = document.createElement('span');
    this.compassHeadingEl.className = 'bk-compass-heading';
    this.compassHeadingEl.textContent = '000';
    compassShell.appendChild(this.compassHeadingEl);

    const wavePill = document.createElement('div');
    wavePill.className = 'bk-wave-pill bk-glass';

    this.waveDotEl = document.createElement('span');
    this.waveDotEl.className = 'bk-wave-dot';
    wavePill.appendChild(this.waveDotEl);

    this.waveTextEl = document.createElement('span');
    this.waveTextEl.className = 'bk-wave-label';
    this.waveTextEl.textContent = 'WAVE 01';
    wavePill.appendChild(this.waveTextEl);

    const waveSep = document.createElement('span');
    waveSep.className = 'bk-slash';
    waveSep.textContent = '//';
    wavePill.appendChild(waveSep);

    this.waveHostilesEl = document.createElement('span');
    this.waveHostilesEl.className = 'bk-wave-hostiles';
    this.waveHostilesEl.textContent = 'HOSTILES: 00';
    wavePill.appendChild(this.waveHostilesEl);

    topCenter.appendChild(compassShell);
    topCenter.appendChild(wavePill);
    this.liveLayer.appendChild(topCenter);

    // --- CENTER RETICLE, RELOAD RING, HITMARKER, DIRECTIONAL DAMAGE ARC ---
    const centerAnchor = document.createElement('div');
    centerAnchor.className = 'bk-center-anchor';

    // Directional damage arc SVG
    this.damageArcWrap = document.createElement('div');
    this.damageArcWrap.className = 'bk-dmg-arc-wrap';
    this.damageArcWrap.appendChild(this.createDamageArcSvg());
    centerAnchor.appendChild(this.damageArcWrap);

    // Dynamic 4-bar crosshair
    this.crosshairGroup = document.createElement('div');
    this.crosshairGroup.className = 'bk-crosshair';

    this.crossTop = document.createElement('span');
    this.crossTop.className = 'bk-ch-bar bk-ch-v';
    this.crossBottom = document.createElement('span');
    this.crossBottom.className = 'bk-ch-bar bk-ch-v';
    this.crossLeft = document.createElement('span');
    this.crossLeft.className = 'bk-ch-bar bk-ch-h';
    this.crossRight = document.createElement('span');
    this.crossRight.className = 'bk-ch-bar bk-ch-h';
    this.crossDot = document.createElement('span');
    this.crossDot.className = 'bk-ch-dot';

    this.crosshairGroup.append(
      this.crossTop,
      this.crossBottom,
      this.crossLeft,
      this.crossRight,
      this.crossDot
    );
    centerAnchor.appendChild(this.crosshairGroup);

    // Minimal reload progress ring (only visible while reloading)
    this.reloadGroup = document.createElement('div');
    this.reloadGroup.className = 'bk-reload-ring-wrap';
    const { svg: reloadSvg, circle: reloadCircle } = this.createReloadRingSvg();
    this.reloadProgressCircle = reloadCircle;
    const reloadTag = document.createElement('span');
    reloadTag.className = 'bk-reload-ring-label';
    reloadTag.textContent = 'RELOADING';
    this.reloadGroup.append(reloadSvg, reloadTag);
    centerAnchor.appendChild(this.reloadGroup);

    // Hitmarker X SVG
    const { svg: hmSvg, outerGroup: hmOuter } = this.createHitmarkerSvg();
    this.hitmarkerSvg = hmSvg;
    this.hitmarkerOuterGroup = hmOuter;
    centerAnchor.appendChild(this.hitmarkerSvg);

    // Contextual tactical prompts below reticle ([SPACE] VAULT & ADS STEADY)
    this.vaultPromptEl = document.createElement('div');
    this.vaultPromptEl.className = 'bk-vault-prompt bk-glass';
    this.vaultPromptEl.innerHTML = `<kbd>SPACE</kbd><span>VAULT</span>`;
    centerAnchor.appendChild(this.vaultPromptEl);

    this.steadyPillEl = document.createElement('div');
    this.steadyPillEl.className = 'bk-steady-pill bk-glass';
    this.steadyPillEl.innerHTML = `<span class="bk-steady-dot"></span><span>STEADY</span>`;
    centerAnchor.appendChild(this.steadyPillEl);

    // Kinetic CoD score popups stack (right of reticle)
    this.scorePopupsContainer = document.createElement('div');
    this.scorePopupsContainer.className = 'bk-score-popups';
    centerAnchor.appendChild(this.scorePopupsContainer);

    this.liveLayer.appendChild(centerAnchor);

    // --- UPPER-THIRD WAVE / EVENT BANNER ---
    this.bannerEl = document.createElement('div');
    this.bannerEl.className = 'bk-banner';
    this.bannerEl.innerHTML = `
      <div class="bk-banner-rule"></div>
      <div class="bk-banner-body">
        <div class="bk-banner-title"></div>
        <div class="bk-banner-subtitle"></div>
      </div>
      <div class="bk-banner-rule"></div>
    `;
    this.bannerTitleEl = this.bannerEl.querySelector('.bk-banner-title') as HTMLDivElement;
    this.bannerSubtitleEl = this.bannerEl.querySelector('.bk-banner-subtitle') as HTMLDivElement;
    this.liveLayer.appendChild(this.bannerEl);

    // --- TOP-RIGHT PERF & KILL FEED ---
    const topRight = document.createElement('div');
    topRight.className = 'bk-top-right';

    const perfRow = document.createElement('div');
    perfRow.className = 'bk-perf-row';

    this.fpsValEl = document.createElement('span');
    this.fpsValEl.className = 'bk-perf-fps';
    this.fpsValEl.textContent = '60 FPS';

    const perfSep = document.createElement('span');
    perfSep.className = 'bk-perf-sep';
    perfSep.textContent = '|';

    this.audioStatusEl = document.createElement('span');
    this.audioStatusEl.className = 'bk-perf-audio';
    this.audioStatusEl.textContent = 'AUDIO ON';

    perfRow.append(this.fpsValEl, perfSep, this.audioStatusEl);

    this.killFeedContainer = document.createElement('div');
    this.killFeedContainer.className = 'bk-killfeed';

    topRight.append(perfRow, this.killFeedContainer);
    this.liveLayer.appendChild(topRight);

    // --- BOTTOM-LEFT OPERATOR VITALS ---
    const vitalsCard = document.createElement('div');
    vitalsCard.className = 'bk-vitals bk-glass bk-brackets';

    const vitalsTop = document.createElement('div');
    vitalsTop.className = 'bk-vitals-top';

    const stanceWrap = document.createElement('div');
    stanceWrap.className = 'bk-stance-wrap';
    this.stanceDotEl = document.createElement('span');
    this.stanceDotEl.className = 'bk-stance-dot';
    this.stanceBadgeEl = document.createElement('span');
    this.stanceBadgeEl.className = 'bk-stance-badge';
    this.stanceBadgeEl.textContent = 'STAND';
    this.leanBadgeEl = document.createElement('span');
    this.leanBadgeEl.className = 'bk-lean-badge';
    stanceWrap.append(this.stanceDotEl, this.stanceBadgeEl, this.leanBadgeEl);

    const hpReadout = document.createElement('div');
    hpReadout.className = 'bk-hp-readout';
    const hpTag = document.createElement('span');
    hpTag.className = 'bk-micro-label';
    hpTag.textContent = 'HP';
    this.hpNumberEl = document.createElement('span');
    this.hpNumberEl.className = 'bk-hp-val';
    this.hpNumberEl.textContent = '100';
    this.hpMaxEl = document.createElement('span');
    this.hpMaxEl.className = 'bk-hp-max';
    this.hpMaxEl.textContent = '/100';
    hpReadout.append(hpTag, this.hpNumberEl, this.hpMaxEl);

    vitalsTop.append(stanceWrap, hpReadout);

    const hpBarShell = document.createElement('div');
    hpBarShell.className = 'bk-hp-bar-shell';

    this.hpTrailBar = document.createElement('div');
    this.hpTrailBar.className = 'bk-hp-trail';
    hpBarShell.appendChild(this.hpTrailBar);

    const hpSegRow = document.createElement('div');
    hpSegRow.className = 'bk-hp-segments';
    for (let i = 0; i < HP_SEGMENTS; i++) {
      const seg = document.createElement('div');
      seg.className = 'bk-hp-seg';
      const fill = document.createElement('div');
      fill.className = 'bk-hp-seg-fill';
      seg.appendChild(fill);
      hpSegRow.appendChild(seg);
      this.hpSegments.push(fill);
    }
    hpBarShell.appendChild(hpSegRow);

    const vitalsMeta = document.createElement('div');
    vitalsMeta.className = 'bk-vitals-meta';

    const scoreItem = document.createElement('div');
    scoreItem.className = 'bk-meta-pair';
    scoreItem.innerHTML = `<span class="bk-micro-label">SCORE</span>`;
    this.scoreValEl = document.createElement('span');
    this.scoreValEl.className = 'bk-meta-val';
    this.scoreValEl.textContent = '00000';
    scoreItem.appendChild(this.scoreValEl);

    const streakItem = document.createElement('div');
    streakItem.className = 'bk-meta-pair';
    streakItem.innerHTML = `<span class="bk-micro-label">STREAK</span>`;
    this.streakValEl = document.createElement('span');
    this.streakValEl.className = 'bk-meta-val bk-accent-cyan';
    this.streakValEl.textContent = '00';
    streakItem.appendChild(this.streakValEl);

    vitalsMeta.append(scoreItem, streakItem);
    vitalsCard.append(vitalsTop, hpBarShell, vitalsMeta);
    this.liveLayer.appendChild(vitalsCard);

    // --- BOTTOM-RIGHT WEAPON & AMMO CARD ---
    const weaponWrap = document.createElement('div');
    weaponWrap.className = 'bk-weapon-wrap';

    this.reloadPromptEl = document.createElement('div');
    this.reloadPromptEl.className = 'bk-reload-prompt bk-glass';
    this.reloadPromptEl.textContent = '[R] RELOAD';
    weaponWrap.appendChild(this.reloadPromptEl);

    const weaponCard = document.createElement('div');
    weaponCard.className = 'bk-weapon-card bk-glass bk-brackets';

    const weaponHeader = document.createElement('div');
    weaponHeader.className = 'bk-weapon-header';

    this.fireModeEl = document.createElement('span');
    this.fireModeEl.className = 'bk-firemode-pill';
    this.fireModeEl.textContent = 'AUTO';

    this.weaponCaliberEl = document.createElement('span');
    this.weaponCaliberEl.className = 'bk-weapon-caliber';
    this.weaponCaliberEl.textContent = '5.56 NATO';

    this.weaponNameEl = document.createElement('span');
    this.weaponNameEl.className = 'bk-weapon-name';
    this.weaponNameEl.textContent = 'M4A1 SOPMOD';

    weaponHeader.append(this.fireModeEl, this.weaponCaliberEl, this.weaponNameEl);

    const ammoRow = document.createElement('div');
    ammoRow.className = 'bk-ammo-row';

    this.ammoMagEl = document.createElement('span');
    this.ammoMagEl.className = 'bk-ammo-mag';
    this.ammoMagEl.textContent = '30';

    const ammoDiv = document.createElement('span');
    ammoDiv.className = 'bk-ammo-div';
    ammoDiv.textContent = '/';

    this.ammoReserveEl = document.createElement('span');
    this.ammoReserveEl.className = 'bk-ammo-reserve';
    this.ammoReserveEl.textContent = '120';

    ammoRow.append(this.ammoMagEl, ammoDiv, this.ammoReserveEl);

    const slotRow = document.createElement('div');
    slotRow.className = 'bk-weapon-slots';

    this.slotM4El = document.createElement('div');
    this.slotM4El.className = 'bk-slot-tab is-active';
    this.slotM4El.innerHTML = `<span class="bk-slot-key">1</span><span>M4A1</span>`;

    this.slotM19El = document.createElement('div');
    this.slotM19El.className = 'bk-slot-tab';
    this.slotM19El.innerHTML = `<span class="bk-slot-key">2</span><span>M19</span>`;

    slotRow.append(this.slotM4El, this.slotM19El);

    weaponCard.append(weaponHeader, ammoRow, slotRow);
    weaponWrap.appendChild(weaponCard);
    this.liveLayer.appendChild(weaponWrap);

    // --- OVERLAYS (START / PAUSED / DEAD) ---
    this.startOverlay = this.buildStartOverlay();
    this.pauseOverlay = this.buildPauseOverlay();
    this.deadOverlay = this.buildDeadOverlay();

    this.pauseMetaEl = this.pauseOverlay.querySelector('.bk-pause-meta') as HTMLDivElement;
    this.pauseAudioBtn = this.pauseOverlay.querySelector('[data-action="mute"]') as HTMLButtonElement;

    this.deadWaveEl = this.deadOverlay.querySelector('[data-stat="wave"]') as HTMLSpanElement;
    this.deadKillsEl = this.deadOverlay.querySelector('[data-stat="kills"]') as HTMLSpanElement;
    this.deadHeadshotsEl = this.deadOverlay.querySelector('[data-stat="headshots"]') as HTMLSpanElement;
    this.deadScoreEl = this.deadOverlay.querySelector('[data-stat="score"]') as HTMLSpanElement;

    this.root.append(this.startOverlay, this.pauseOverlay, this.deadOverlay);
    this.container.appendChild(this.root);

    this.syncOverlayVisibility();
  }

  public onAction(cb: (action: HUDAction) => void): void {
    this.actionCallbacks.add(cb);
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    this.audioStatusEl.textContent = muted ? 'AUDIO MUTED' : 'AUDIO ON';
    this.audioStatusEl.classList.toggle('is-muted', muted);
    this.pauseAudioBtn.textContent = muted ? 'TOGGLE AUDIO  [MUTED]' : 'TOGGLE AUDIO  [ON]';
  }

  public setOverlayState(state: HUDOverlayState): void {
    this.overlayState = state;
    if (state === 'dead') {
      this.syncDeadStats();
    } else if (state === 'paused') {
      this.pauseMetaEl.textContent = `WAVE ${pad2(this.lastStats.wave)}  //  SCORE ${this.lastStats.score}`;
    }
    this.syncOverlayVisibility();
  }

  public setQAVisibility(hudOnly: boolean): void {
    this.qaHudOnly = hudOnly;
    this.syncOverlayVisibility();
  }

  public setCrosshairVisible(visible: boolean): void {
    this.crosshairVisible = visible;
    this.crosshairGroup.style.display = visible ? '' : 'none';
    this.radarWrap.style.display = visible ? '' : 'none';
    if (!visible) {
      this.crosshairGroup.style.opacity = '0';
      this.vaultPromptEl.classList.remove('is-visible');
      this.steadyPillEl.classList.remove('is-visible');
      this.lastCanVault = false;
      this.lastSteadyVisible = false;
    }
  }

  /**
   * Projects a sharp pulsing crimson hostile firing ping onto the player-up tactical radar
   * at world (x, z), fading organically over 2.6 seconds.
   */
  public pushRadarPing(ping: RadarPing): void {
    // Coalesce rapid bursts from the same hostile position so dots stay sharp & readable
    for (const existing of this.radarPings) {
      const dx = existing.x - ping.x;
      const dz = existing.z - ping.z;
      if (dx * dx + dz * dz < 1.44 && existing.age < 0.85) {
        existing.x = ping.x;
        existing.z = ping.z;
        existing.age = 0;
        existing.lifetime = RADAR_PING_LIFETIME_SEC;
        return;
      }
    }

    const group = document.createElementNS(SVG_NS, 'g');
    group.setAttribute('class', 'bk-radar-ping');

    const pulseRing = document.createElementNS(SVG_NS, 'circle');
    pulseRing.setAttribute('cx', '0');
    pulseRing.setAttribute('cy', '0');
    pulseRing.setAttribute('r', '3.5');
    pulseRing.setAttribute('class', 'bk-radar-ping-ring');

    const coreDot = document.createElementNS(SVG_NS, 'circle');
    coreDot.setAttribute('cx', '0');
    coreDot.setAttribute('cy', '0');
    coreDot.setAttribute('r', '3.1');
    coreDot.setAttribute('class', 'bk-radar-ping-core');

    group.append(pulseRing, coreDot);
    this.radarPingsGroup.appendChild(group);

    this.radarPings.push({
      x: ping.x,
      z: ping.z,
      age: 0,
      lifetime: RADAR_PING_LIFETIME_SEC,
      group,
      pulseRing,
      coreDot,
    });

    while (this.radarPings.length > MAX_RADAR_PINGS) {
      const removed = this.radarPings.shift();
      removed?.group.remove();
    }
  }

  /**
   * Spawns a crisp kinetic CoD-style combat score popup right-of-center
   * (e.g. "+150 HEADSHOT", "+100 ELIMINATION", "+350 WAVE CLEARED").
   */
  public pushScorePopup(
    points: number,
    label: string,
    critical = false,
    holdSec = 0
  ): void {
    const row = document.createElement('div');
    row.className = critical ? 'bk-score-popup is-critical' : 'bk-score-popup';

    const ptsText = points >= 0 ? `+${Math.round(points)}` : String(Math.round(points));
    row.innerHTML = `<span class="bk-sp-pts">${escapeHtml(ptsText)}</span><span class="bk-sp-lbl">${escapeHtml(label.toUpperCase())}</span>`;

    // Prepend newest score event at top of the compact kinetic stack
    this.scorePopupsContainer.prepend(row);
    this.scorePopups.push({
      el: row,
      age: 0,
      holdRemaining: Math.max(0, holdSec),
      lifetime: SCORE_POPUP_LIFETIME_SEC,
    });

    while (this.scorePopups.length > MAX_SCORE_POPUPS) {
      const oldest = this.scorePopups.shift();
      oldest?.el.remove();
    }
  }

  public showHitmarker(headshot: boolean, killed: boolean, holdSec = 0): void {
    this.hitmarkerCritical = headshot || killed;
    this.hitmarkerHoldTimer = Math.max(0, holdSec);
    this.hitmarkerFadeDuration = this.hitmarkerCritical ? 0.2 : 0.16;
    this.hitmarkerFadeTimer = this.hitmarkerFadeDuration;
    this.hitmarkerSnapTimer = 0.045;

    this.hitmarkerSvg.classList.toggle('is-critical', this.hitmarkerCritical);
    this.hitmarkerOuterGroup.style.display = this.hitmarkerCritical ? '' : 'none';
    this.hitmarkerSvg.style.opacity = '1';
    const initialScale = holdSec > 0 ? 1.06 : 1.22;
    this.hitmarkerSvg.style.transform = `translate(-50%, -50%) scale(${initialScale})`;
  }

  public pushKillFeed(entry: KillFeedEntry): void {
    if (this.seenKillIds.has(entry.id)) return;
    this.seenKillIds.add(entry.id);
    if (this.seenKillIds.size > 64) {
      const oldest = this.seenKillIds.values().next().value;
      if (oldest !== undefined) this.seenKillIds.delete(oldest);
    }

    const row = document.createElement('div');
    row.className = 'bk-kf-item bk-glass';

    const killerCls = entry.killer.toUpperCase() === 'YOU' ? 'bk-kf-killer is-you' : 'bk-kf-killer';
    const hsBadge = entry.headshot
      ? `<span class="bk-kf-hs" title="Headshot">${TacticalHUD.headshotIconSvg()}</span>`
      : '';

    row.innerHTML = `
      <span class="${killerCls}">${escapeHtml(entry.killer)}</span>
      <span class="bk-kf-weapon">[${escapeHtml(entry.weapon)}]</span>
      ${hsBadge}
      <span class="bk-kf-victim">${escapeHtml(entry.victim)}</span>
    `;

    this.killFeedContainer.appendChild(row);
    this.killFeedItems.push({
      id: entry.id,
      el: row,
      age: 0,
      lifetime: KILLFEED_LIFETIME_SEC,
    });

    // Trigger subtle slide-in
    requestAnimationFrame(() => {
      row.classList.add('is-shown');
    });

    while (this.killFeedItems.length > MAX_KILLFEED_ITEMS) {
      const removed = this.killFeedItems.shift();
      removed?.el.remove();
    }
  }

  public showBanner(title: string, subtitle?: string, durationSec = 3.2): void {
    this.bannerTitleEl.textContent = title.toUpperCase();
    if (subtitle && subtitle.trim().length > 0) {
      this.bannerSubtitleEl.textContent = subtitle.toUpperCase();
      this.bannerSubtitleEl.style.display = '';
    } else {
      this.bannerSubtitleEl.textContent = '';
      this.bannerSubtitleEl.style.display = 'none';
    }
    this.bannerTimer = Math.max(0.5, durationSec);
    if (!this.bannerVisible) {
      this.bannerVisible = true;
      this.bannerEl.classList.add('is-visible');
    }
  }

  public update(
    player: PlayerSnapshot,
    weapon: WeaponHUDState,
    stats: GameStats,
    dt: number
  ): void {
    const safeDt = Math.min(0.1, Math.max(0, dt));
    this.lastStats = stats;

    // 1. Compass tape + 3-digit heading
    const headingDeg = (((-player.yaw * 180) / Math.PI) % 360 + 360) % 360;
    const translateX = COMPASS_VIEW_WIDTH * 0.5 - (headingDeg + 180) * COMPASS_PX_PER_DEG;
    this.compassTrack.style.transform = `translate3d(${translateX.toFixed(2)}px, 0, 0)`;

    const roundedHeading = Math.round(headingDeg) % 360;
    const headingStr = pad3(roundedHeading);
    if (headingStr !== this.lastHeadingStr) {
      this.lastHeadingStr = headingStr;
      this.compassHeadingEl.textContent = headingStr;
    }

    // 1B. Top-left player-up tactical blueprint radar + orbiting North + crimson fire pings
    if (this.crosshairVisible) {
      const rotDeg = (player.yaw * 180) / Math.PI;
      const px = player.position.x;
      const pz = player.position.z;
      this.radarWorldGroup.setAttribute(
        'transform',
        `translate(${RADAR_HALF} ${RADAR_HALF}) rotate(${rotDeg.toFixed(2)}) scale(${RADAR_PX_PER_METER}) translate(${(-px).toFixed(2)} ${(-pz).toFixed(2)})`
      );

      const northRadius = 60.5;
      const nx = RADAR_HALF + northRadius * Math.sin(player.yaw);
      const ny = RADAR_HALF - northRadius * Math.cos(player.yaw);
      this.radarNorthEl.style.transform = `translate3d(${nx.toFixed(1)}px, ${ny.toFixed(1)}px, 0) translate(-50%, -50%)`;

      const fwdX = -Math.sin(player.yaw);
      const fwdZ = -Math.cos(player.yaw);
      const rightX = Math.cos(player.yaw);
      const rightZ = -Math.sin(player.yaw);

      for (let i = this.radarPings.length - 1; i >= 0; i--) {
        const ping = this.radarPings[i];
        ping.age += safeDt;
        if (ping.age >= ping.lifetime) {
          ping.group.remove();
          this.radarPings.splice(i, 1);
          continue;
        }

        const dx = ping.x - px;
        const dz = ping.z - pz;
        const distAhead = dx * fwdX + dz * fwdZ;
        const distRight = dx * rightX + dz * rightZ;

        let rx = distRight * RADAR_PX_PER_METER;
        let ry = -distAhead * RADAR_PX_PER_METER;
        const distPx = Math.hypot(rx, ry);
        const clamped = distPx > RADAR_CLAMP_RADIUS;
        if (clamped && distPx > 0.001) {
          const s = RADAR_CLAMP_RADIUS / distPx;
          rx *= s;
          ry *= s;
        }

        const sx = RADAR_HALF + rx;
        const sy = RADAR_HALF + ry;
        ping.group.setAttribute('transform', `translate(${sx.toFixed(1)} ${sy.toFixed(1)})`);

        const normAge = ping.age / ping.lifetime;
        const coreAlpha = normAge < 0.62 ? 1.0 : clamp(1 - (normAge - 0.62) / 0.38, 0, 1);
        ping.coreDot.style.opacity = coreAlpha.toFixed(3);
        ping.coreDot.setAttribute('r', clamped ? '2.6' : '3.2');

        // Crisp expanding sonar pulse ring over first 0.72s (repeating subtle beat)
        const pulsePhase = (ping.age % 0.85) / 0.85;
        const ringR = 3.2 + pulsePhase * 9.5;
        const ringAlpha = (1 - pulsePhase) * coreAlpha * 0.85;
        ping.pulseRing.setAttribute('r', ringR.toFixed(2));
        ping.pulseRing.style.opacity = ringAlpha.toFixed(3);
      }
    }

    // 2. Wave pill
    if (stats.wave !== this.lastWave) {
      this.lastWave = stats.wave;
      this.waveTextEl.textContent = `WAVE ${pad2(stats.wave)}`;
    }
    if (stats.enemiesRemaining !== this.lastEnemies) {
      this.lastEnemies = stats.enemiesRemaining;
      this.waveHostilesEl.textContent = `HOSTILES: ${pad2(stats.enemiesRemaining)}`;
      this.waveDotEl.classList.toggle('is-clear', stats.enemiesRemaining === 0);
    }

    // 3. Dynamic 4-bar crosshair (fades smoothly to 0 when ADS > 0.65)
    const targetGap = clamp(
      5.5 + weapon.spread * 190 + player.moveSpeedRatio * 10.5,
      4.5,
      42
    );
    const gapLerp = 1 - Math.exp(-safeDt * 20);
    this.smoothedGapPx += (targetGap - this.smoothedGapPx) * gapLerp;
    const gap = this.smoothedGapPx;

    this.crossTop.style.transform = `translate3d(-50%, ${(-gap - 10).toFixed(2)}px, 0)`;
    this.crossBottom.style.transform = `translate3d(-50%, ${gap.toFixed(2)}px, 0)`;
    this.crossLeft.style.transform = `translate3d(${(-gap - 10).toFixed(2)}px, -50%, 0)`;
    this.crossRight.style.transform = `translate3d(${gap.toFixed(2)}px, -50%, 0)`;

    let crosshairOpacity = 0.92;
    if (
      !this.crosshairVisible ||
      weapon.adsFactor > 0.65 ||
      weapon.isReloading ||
      weapon.isSwitching ||
      !player.isAlive
    ) {
      crosshairOpacity = 0;
    } else if (weapon.adsFactor > 0.12) {
      const t = (weapon.adsFactor - 0.12) / (0.65 - 0.12);
      crosshairOpacity = 0.92 * (1 - clamp(t, 0, 1));
    }
    this.crosshairGroup.style.opacity = crosshairOpacity.toFixed(3);
    this.crossDot.style.opacity = (crosshairOpacity * (1 - clamp(weapon.adsFactor * 2.5, 0, 1))).toFixed(3);

    // 4. Reload progress arc
    if (weapon.isReloading !== this.lastReloading) {
      this.lastReloading = weapon.isReloading;
      this.reloadGroup.classList.toggle('is-visible', weapon.isReloading);
    }
    if (weapon.isReloading) {
      const progress = clamp(weapon.reloadProgress, 0, 1);
      const offset = RELOAD_RING_CIRCUMFERENCE * (1 - progress);
      this.reloadProgressCircle.style.strokeDashoffset = offset.toFixed(2);
    }

    // 5. Hitmarker hold, fade & snap scale
    if (this.hitmarkerHoldTimer > 0 || this.hitmarkerFadeTimer > 0) {
      if (this.hitmarkerSnapTimer > 0) {
        this.hitmarkerSnapTimer = Math.max(0, this.hitmarkerSnapTimer - safeDt);
      }
      const snapRatio = this.hitmarkerSnapTimer / 0.045;
      const snapAmp = this.hitmarkerHoldTimer > 0 ? 0.06 : 0.22;
      const scale = 1.0 + snapRatio * snapAmp;

      let alpha = 1.0;
      if (this.hitmarkerHoldTimer > 0) {
        this.hitmarkerHoldTimer = Math.max(0, this.hitmarkerHoldTimer - safeDt);
      } else {
        this.hitmarkerFadeTimer = Math.max(0, this.hitmarkerFadeTimer - safeDt);
        const progress = 1 - this.hitmarkerFadeTimer / this.hitmarkerFadeDuration;
        alpha = progress < 0.35 ? 1.0 : clamp(1 - (progress - 0.35) / 0.65, 0, 1);
      }

      this.hitmarkerSvg.style.opacity = alpha.toFixed(3);
      this.hitmarkerSvg.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(3)})`;
    } else if (this.hitmarkerSvg.style.opacity !== '0') {
      this.hitmarkerSvg.style.opacity = '0';
    }

    // 6. Directional damage arc + subtle peripheral hit vignette
    if (
      player.lastDamageSourcePos !== null &&
      player.lastDamageTime !== this.lastSeenDamageTime
    ) {
      this.lastSeenDamageTime = player.lastDamageTime;
      this.damageArcAlpha = 1.0;
    }

    if (this.damageArcAlpha > 0) {
      this.damageArcAlpha = Math.max(0, this.damageArcAlpha - safeDt * 0.92);
    }

    const effectiveArcAlpha =
      player.lastDamageSourcePos !== null
        ? Math.max(this.damageArcAlpha, clamp(player.damageFlash * 1.15, 0, 1))
        : 0;

    if (effectiveArcAlpha > 0.01 && player.lastDamageSourcePos) {
      const dx = player.lastDamageSourcePos.x - player.position.x;
      const dz = player.lastDamageSourcePos.z - player.position.z;
      const fwdX = -Math.sin(player.yaw);
      const fwdZ = -Math.cos(player.yaw);
      const rightX = Math.cos(player.yaw);
      const rightZ = -Math.sin(player.yaw);
      const dotFwd = dx * fwdX + dz * fwdZ;
      const dotRight = dx * rightX + dz * rightZ;
      this.damageArcAngleDeg = (Math.atan2(dotRight, dotFwd) * 180) / Math.PI;

      this.damageArcWrap.style.opacity = effectiveArcAlpha.toFixed(3);
      this.damageArcWrap.style.transform = `translate(-50%, -50%) rotate(${this.damageArcAngleDeg.toFixed(1)}deg)`;
    } else if (this.damageArcWrap.style.opacity !== '0') {
      this.damageArcWrap.style.opacity = '0';
    }

    const hpRatio = player.maxHealth > 0 ? clamp(player.health / player.maxHealth, 0, 1) : 0;
    const lowHpPulse = hpRatio < 0.3 && player.isAlive ? (0.3 - hpRatio) * 1.1 : 0;
    const vignetteStrength = clamp(player.damageFlash * 0.72 + lowHpPulse, 0, 0.78);
    this.damageVignetteEl.style.opacity = vignetteStrength.toFixed(3);

    // 7. Operator vitals (bottom-left)
    const hpInt = Math.max(0, Math.ceil(player.health));
    const maxHpInt = Math.max(1, Math.round(player.maxHealth));

    if (hpInt !== this.lastHpInt) {
      this.lastHpInt = hpInt;
      this.hpNumberEl.textContent = String(hpInt);
    }
    if (maxHpInt !== this.lastMaxHpInt) {
      this.lastMaxHpInt = maxHpInt;
      this.hpMaxEl.textContent = `/${maxHpInt}`;
    }

    const hpState: 'ok' | 'warn' | 'crit' =
      hpInt < 30 ? 'crit' : hpInt < 50 ? 'warn' : 'ok';
    if (hpState !== this.lastHpState) {
      this.lastHpState = hpState;
      this.hpNumberEl.classList.toggle('is-warn', hpState === 'warn');
      this.hpNumberEl.classList.toggle('is-crit', hpState === 'crit');
    }

    // Delayed damage trail
    if (this.hpTrailRatio > hpRatio) {
      this.hpTrailRatio = Math.max(hpRatio, this.hpTrailRatio - safeDt * 0.45);
    } else {
      this.hpTrailRatio = hpRatio;
    }
    this.hpTrailBar.style.transform = `scaleX(${this.hpTrailRatio.toFixed(4)})`;

    // Segmented HP fill
    const segScaled = hpRatio * HP_SEGMENTS;
    for (let i = 0; i < HP_SEGMENTS; i++) {
      const fillAmt = clamp(segScaled - i, 0, 1);
      const segFill = this.hpSegments[i];
      segFill.style.transform = `scaleX(${fillAmt.toFixed(3)})`;
      segFill.classList.toggle('is-warn', hpState === 'warn');
      segFill.classList.toggle('is-crit', hpState === 'crit');
    }

    if (player.stance !== this.lastStance) {
      this.lastStance = player.stance;
      const stanceText =
        player.stance === 'sliding'
          ? 'SLIDE'
          : player.stance === 'crouching'
            ? 'CROUCH'
            : 'STAND';
      this.stanceBadgeEl.textContent = stanceText;
      this.stanceBadgeEl.classList.toggle('is-slide', player.stance === 'sliding');
      this.stanceDotEl.classList.toggle('is-slide', player.stance === 'sliding');
      this.stanceDotEl.classList.toggle('is-crouch', player.stance === 'crouching');
    }

    // Contextual lean indicator beside stance badge
    const leanVal = player.leanAmount ?? 0;
    const leanDir: -1 | 0 | 1 = leanVal < -0.25 ? -1 : leanVal > 0.25 ? 1 : 0;
    if (leanDir !== this.lastLeanDir) {
      this.lastLeanDir = leanDir;
      if (leanDir === 0) {
        this.leanBadgeEl.classList.remove('is-visible');
      } else {
        this.leanBadgeEl.textContent = leanDir < 0 ? 'LEAN L' : 'LEAN R';
        this.leanBadgeEl.classList.add('is-visible');
      }
    }

    // Contextual [SPACE] VAULT prompt & ADS STEADY breath indicator
    const showVault =
      this.crosshairVisible &&
      player.isAlive &&
      Boolean(player.canVault) &&
      !player.isVaulting;
    if (showVault !== this.lastCanVault) {
      this.lastCanVault = showVault;
      this.vaultPromptEl.classList.toggle('is-visible', showVault);
    }

    const showSteady =
      this.crosshairVisible &&
      player.isAlive &&
      weapon.adsFactor > 0.75 &&
      Boolean(player.isHoldingBreath);
    if (showSteady !== this.lastSteadyVisible) {
      this.lastSteadyVisible = showSteady;
      this.steadyPillEl.classList.toggle('is-visible', showSteady);
    }

    if (stats.score !== this.lastScore) {
      this.lastScore = stats.score;
      this.scoreValEl.textContent = String(Math.max(0, Math.floor(stats.score))).padStart(5, '0');
    }
    if (stats.streak !== this.lastStreak) {
      this.lastStreak = stats.streak;
      this.streakValEl.textContent = pad2(stats.streak);
    }

    // 8. Weapon & ammo card (bottom-right)
    if (weapon.id !== this.lastWeaponId) {
      this.lastWeaponId = weapon.id;
      this.slotM4El.classList.toggle('is-active', weapon.id === 'm4a1');
      this.slotM19El.classList.toggle('is-active', weapon.id === 'm19');
    }
    if (weapon.name !== this.lastWeaponName) {
      this.lastWeaponName = weapon.name;
      this.weaponNameEl.textContent = weapon.name.toUpperCase();
    }
    if (weapon.caliber !== this.lastCaliber) {
      this.lastCaliber = weapon.caliber;
      this.weaponCaliberEl.textContent = weapon.caliber.toUpperCase();
    }
    if (weapon.fireMode !== this.lastFireMode) {
      this.lastFireMode = weapon.fireMode;
      this.fireModeEl.textContent = weapon.fireMode;
      this.fireModeEl.classList.toggle('is-auto', weapon.fireMode === 'AUTO');
    }
    if (weapon.ammoInMag !== this.lastAmmoMag) {
      this.lastAmmoMag = weapon.ammoInMag;
      this.ammoMagEl.textContent = String(weapon.ammoInMag);
    }
    if (weapon.ammoReserve !== this.lastAmmoReserve) {
      this.lastAmmoReserve = weapon.ammoReserve;
      this.ammoReserveEl.textContent = String(weapon.ammoReserve);
    }

    const lowThreshold = Math.max(1, Math.floor(weapon.magSize * 0.25));
    const ammoState: 'ok' | 'low' | 'empty' =
      weapon.ammoInMag <= 0
        ? 'empty'
        : weapon.ammoInMag <= lowThreshold
          ? 'low'
          : 'ok';

    if (ammoState !== this.lastAmmoState) {
      this.lastAmmoState = ammoState;
      this.ammoMagEl.classList.toggle('is-low', ammoState === 'low');
      this.ammoMagEl.classList.toggle('is-empty', ammoState === 'empty');
    }

    const promptState: 'none' | 'reload' | 'empty' =
      weapon.isReloading || weapon.isSwitching
        ? 'none'
        : weapon.ammoInMag === 0 && weapon.ammoReserve === 0
          ? 'empty'
          : ammoState !== 'ok' && weapon.ammoReserve > 0
            ? 'reload'
            : 'none';

    if (promptState !== this.lastPromptState) {
      this.lastPromptState = promptState;
      if (promptState === 'none') {
        this.reloadPromptEl.classList.remove('is-visible', 'is-empty');
      } else if (promptState === 'empty') {
        this.reloadPromptEl.textContent = 'NO AMMO';
        this.reloadPromptEl.classList.add('is-visible', 'is-empty');
      } else {
        this.reloadPromptEl.textContent = '[R] RELOAD';
        this.reloadPromptEl.classList.add('is-visible');
        this.reloadPromptEl.classList.remove('is-empty');
      }
    }

    // 9. Perf FPS micro-readout
    const fpsInt = Math.max(0, Math.round(stats.fps));
    if (fpsInt !== this.lastFps) {
      this.lastFps = fpsInt;
      this.fpsValEl.textContent = `${fpsInt} FPS`;
    }

    // 10. Kill feed aging & clean fade-out
    for (let i = this.killFeedItems.length - 1; i >= 0; i--) {
      const item = this.killFeedItems[i];
      item.age += safeDt;
      if (item.age >= item.lifetime) {
        item.el.remove();
        this.killFeedItems.splice(i, 1);
      } else if (item.age > item.lifetime - 0.7) {
        const fade = clamp((item.lifetime - item.age) / 0.7, 0, 1);
        item.el.style.opacity = fade.toFixed(3);
      }
    }

    // 11. Banner toast timer
    if (this.bannerVisible) {
      this.bannerTimer -= safeDt;
      if (this.bannerTimer <= 0) {
        this.bannerVisible = false;
        this.bannerEl.classList.remove('is-visible');
      }
    }

    // 12. Kinetic score popups lifecycle (pop-in -> hold -> drift & fade)
    for (let i = this.scorePopups.length - 1; i >= 0; i--) {
      const pop = this.scorePopups[i];
      if (pop.holdRemaining > 0) {
        pop.holdRemaining = Math.max(0, pop.holdRemaining - safeDt);
        pop.el.style.opacity = '1';
        pop.el.style.transform = 'translate3d(0, 0, 0) scale(1)';
        continue;
      }

      pop.age += safeDt;
      if (pop.age >= pop.lifetime) {
        pop.el.remove();
        this.scorePopups.splice(i, 1);
        continue;
      }

      const t = pop.age / pop.lifetime;
      let scale = 1.0;
      let shiftX = 0;
      let shiftY = 0;
      let alpha = 1.0;

      if (pop.age < 0.09) {
        const p = pop.age / 0.09;
        scale = 1.16 - p * 0.16;
        shiftX = -6 * (1 - p);
      } else if (t > 0.68) {
        const f = clamp((t - 0.68) / 0.32, 0, 1);
        shiftY = -14 * f;
        alpha = 1 - f;
      }

      pop.el.style.opacity = alpha.toFixed(3);
      pop.el.style.transform = `translate3d(${shiftX.toFixed(1)}px, ${shiftY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
    }
  }

  public dispose(): void {
    for (const cleanup of this.cleanupHandlers) {
      cleanup();
    }
    this.cleanupHandlers.length = 0;
    this.actionCallbacks.clear();
    this.killFeedItems.length = 0;
    this.seenKillIds.clear();
    this.radarPings.length = 0;
    this.scorePopups.length = 0;
    this.root.remove();
    this.styleEl.remove();
  }

  // ---------------------------------------------------------------------------
  // Private UI builders & helpers
  // ---------------------------------------------------------------------------

  private emitAction(action: HUDAction): void {
    if (action === 'mute') {
      this.setMuted(!this.muted);
    }
    for (const cb of this.actionCallbacks) {
      cb(action);
    }
  }

  private bindButton(el: HTMLElement | null, action: HUDAction): void {
    if (!el) return;
    const handler = (ev: MouseEvent) => {
      ev.stopPropagation();
      this.emitAction(action);
    };
    el.addEventListener('click', handler);
    this.cleanupHandlers.push(() => el.removeEventListener('click', handler));
  }

  private syncOverlayVisibility(): void {
    const showStart = !this.qaHudOnly && this.overlayState === 'start';
    const showPause = !this.qaHudOnly && this.overlayState === 'paused';
    const showDead = !this.qaHudOnly && this.overlayState === 'dead';
    const showLiveHud = this.qaHudOnly || this.overlayState !== 'start';

    this.startOverlay.classList.toggle('is-open', showStart);
    this.pauseOverlay.classList.toggle('is-open', showPause);
    this.deadOverlay.classList.toggle('is-open', showDead);
    this.liveLayer.classList.toggle('is-hidden', !showLiveHud);
  }

  private syncDeadStats(): void {
    this.deadWaveEl.textContent = pad2(this.lastStats.wave);
    this.deadKillsEl.textContent = String(this.lastStats.kills);
    this.deadHeadshotsEl.textContent = String(this.lastStats.headshots);
    this.deadScoreEl.textContent = String(this.lastStats.score);
  }

  private populateCompassTrack(track: HTMLDivElement): void {
    // Span -180° to +540° (720° total) so 360° wraparound is completely seamless
    const totalWidth = 720 * COMPASS_PX_PER_DEG;
    track.style.width = `${totalWidth}px`;

    for (let deg = -180; deg <= 540; deg += 5) {
      const normalized = ((deg % 360) + 360) % 360;
      const x = (deg + 180) * COMPASS_PX_PER_DEG;
      const cardinal = CARDINAL_LABELS[normalized];
      const isMajor15 = normalized % 15 === 0;

      const tickWrap = document.createElement('div');
      tickWrap.className = 'bk-compass-mark';
      tickWrap.style.left = `${x}px`;

      const tick = document.createElement('span');
      tick.className = cardinal
        ? 'bk-compass-tick is-cardinal'
        : isMajor15
          ? 'bk-compass-tick is-major'
          : 'bk-compass-tick is-minor';
      tickWrap.appendChild(tick);

      if (cardinal) {
        const label = document.createElement('span');
        label.className =
          normalized === 0
            ? 'bk-compass-label is-north'
            : normalized % 90 === 0
              ? 'bk-compass-label is-cardinal'
              : 'bk-compass-label is-inter';
        label.textContent = cardinal;
        tickWrap.appendChild(label);
      } else if (isMajor15) {
        const label = document.createElement('span');
        label.className = 'bk-compass-deg';
        label.textContent = String(normalized);
        tickWrap.appendChild(label);
      }

      track.appendChild(tickWrap);
    }
  }

  private createReloadRingSvg(): { svg: SVGSVGElement; circle: SVGCircleElement } {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 44 44');
    svg.setAttribute('class', 'bk-reload-svg');

    const bg = document.createElementNS(SVG_NS, 'circle');
    bg.setAttribute('cx', '22');
    bg.setAttribute('cy', '22');
    bg.setAttribute('r', String(RELOAD_RING_RADIUS));
    bg.setAttribute('class', 'bk-reload-bg');

    const fg = document.createElementNS(SVG_NS, 'circle');
    fg.setAttribute('cx', '22');
    fg.setAttribute('cy', '22');
    fg.setAttribute('r', String(RELOAD_RING_RADIUS));
    fg.setAttribute('class', 'bk-reload-fg');
    fg.style.strokeDasharray = `${RELOAD_RING_CIRCUMFERENCE.toFixed(2)}`;
    fg.style.strokeDashoffset = `${RELOAD_RING_CIRCUMFERENCE.toFixed(2)}`;

    svg.append(bg, fg);
    return { svg, circle: fg };
  }

  private createHitmarkerSvg(): { svg: SVGSVGElement; outerGroup: SVGGElement } {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 44 44');
    svg.setAttribute('class', 'bk-hitmarker-svg');
    svg.style.opacity = '0';

    const inner = document.createElementNS(SVG_NS, 'g');
    inner.setAttribute('class', 'bk-hm-inner');
    const innerLines: ReadonlyArray<[number, number, number, number]> = [
      [12, 12, 17.5, 17.5],
      [32, 12, 26.5, 17.5],
      [12, 32, 17.5, 26.5],
      [32, 32, 26.5, 26.5],
    ];
    for (const [x1, y1, x2, y2] of innerLines) {
      const line = document.createElementNS(SVG_NS, 'line');
      line.setAttribute('x1', String(x1));
      line.setAttribute('y1', String(y1));
      line.setAttribute('x2', String(x2));
      line.setAttribute('y2', String(y2));
      inner.appendChild(line);
    }

    // Outer double-chevron ticks for headshot / kill confirmation
    const outer = document.createElementNS(SVG_NS, 'g');
    outer.setAttribute('class', 'bk-hm-outer');
    outer.style.display = 'none';
    const outerLines: ReadonlyArray<[number, number, number, number]> = [
      [7.5, 7.5, 11.5, 11.5],
      [36.5, 7.5, 32.5, 11.5],
      [7.5, 36.5, 11.5, 32.5],
      [36.5, 36.5, 32.5, 32.5],
    ];
    for (const [x1, y1, x2, y2] of outerLines) {
      const line = document.createElementNS(SVG_NS, 'line');
      line.setAttribute('x1', String(x1));
      line.setAttribute('y1', String(y1));
      line.setAttribute('x2', String(x2));
      line.setAttribute('y2', String(y2));
      outer.appendChild(line);
    }

    svg.append(inner, outer);
    return { svg, outerGroup: outer };
  }

  private createDamageArcSvg(): SVGSVGElement {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 220 220');
    svg.setAttribute('class', 'bk-dmg-arc-svg');

    const defs = document.createElementNS(SVG_NS, 'defs');
    const grad = document.createElementNS(SVG_NS, 'linearGradient');
    grad.setAttribute('id', 'bk-dmg-arc-grad');
    grad.setAttribute('x1', '0%');
    grad.setAttribute('y1', '0%');
    grad.setAttribute('x2', '100%');
    grad.setAttribute('y2', '0%');

    const stops: ReadonlyArray<[string, string, string]> = [
      ['0%', '#ff3b47', '0'],
      ['30%', '#ff3b47', '0.85'],
      ['50%', '#ff5a64', '1'],
      ['70%', '#ff3b47', '0.85'],
      ['100%', '#ff3b47', '0'],
    ];
    for (const [offset, color, opacity] of stops) {
      const stop = document.createElementNS(SVG_NS, 'stop');
      stop.setAttribute('offset', offset);
      stop.setAttribute('stop-color', color);
      stop.setAttribute('stop-opacity', opacity);
      grad.appendChild(stop);
    }
    defs.appendChild(grad);
    svg.appendChild(defs);

    // Tapered top arc pointing straight ahead (0 deg); container rotates to threat bearing
    const arc = document.createElementNS(SVG_NS, 'path');
    arc.setAttribute(
      'd',
      'M 64 29 A 96 96 0 0 1 156 29 L 151 37 A 88 88 0 0 0 69 37 Z'
    );
    arc.setAttribute('fill', 'url(#bk-dmg-arc-grad)');
    svg.appendChild(arc);

    // Crisp center apex chevron
    const apex = document.createElementNS(SVG_NS, 'path');
    apex.setAttribute('d', 'M 105 18 L 110 11 L 115 18 Z');
    apex.setAttribute('fill', '#ff3b47');
    svg.appendChild(apex);

    return svg;
  }

  private buildRadarElement(): {
    wrap: HTMLDivElement;
    worldGroup: SVGGElement;
    pingsGroup: SVGGElement;
    northEl: HTMLSpanElement;
  } {
    const wrap = document.createElement('div');
    wrap.className = 'bk-radar-wrap';

    const frame = document.createElement('div');
    frame.className = 'bk-radar-panel';

    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', `0 0 ${RADAR_SIZE} ${RADAR_SIZE}`);
    svg.setAttribute('class', 'bk-radar-svg');

    // Chamfered clip path + soft cyan FOV cone radial gradient
    const defs = document.createElementNS(SVG_NS, 'defs');
    const clip = document.createElementNS(SVG_NS, 'clipPath');
    clip.setAttribute('id', 'bk-radar-clip');
    const clipPoly = document.createElementNS(SVG_NS, 'polygon');
    clipPoly.setAttribute(
      'points',
      `1,1 ${RADAR_SIZE - 1},1 ${RADAR_SIZE - 1},${RADAR_SIZE - 13} ${RADAR_SIZE - 13},${RADAR_SIZE - 1} 1,${RADAR_SIZE - 1}`
    );
    clip.appendChild(clipPoly);
    defs.appendChild(clip);

    const fovGrad = document.createElementNS(SVG_NS, 'radialGradient');
    fovGrad.setAttribute('id', 'bk-radar-fov-grad');
    fovGrad.setAttribute('cx', '50%');
    fovGrad.setAttribute('cy', '100%');
    fovGrad.setAttribute('r', '100%');
    const fovStops: ReadonlyArray<[string, string, string]> = [
      ['0%', '#58c4ff', '0.32'],
      ['58%', '#58c4ff', '0.1'],
      ['100%', '#58c4ff', '0'],
    ];
    for (const [offset, color, opacity] of fovStops) {
      const s = document.createElementNS(SVG_NS, 'stop');
      s.setAttribute('offset', offset);
      s.setAttribute('stop-color', color);
      s.setAttribute('stop-opacity', opacity);
      fovGrad.appendChild(s);
    }
    defs.appendChild(fovGrad);
    svg.appendChild(defs);

    // Subtle frosted blueprint grid & concentric tactical range rings
    const gridGroup = document.createElementNS(SVG_NS, 'g');
    gridGroup.setAttribute('clip-path', 'url(#bk-radar-clip)');
    gridGroup.setAttribute('class', 'bk-radar-grid');
    for (let pos = 23; pos < RADAR_SIZE; pos += 24) {
      const hLine = document.createElementNS(SVG_NS, 'line');
      hLine.setAttribute('x1', '0');
      hLine.setAttribute('y1', String(pos));
      hLine.setAttribute('x2', String(RADAR_SIZE));
      hLine.setAttribute('y2', String(pos));
      const vLine = document.createElementNS(SVG_NS, 'line');
      vLine.setAttribute('x1', String(pos));
      vLine.setAttribute('y1', '0');
      vLine.setAttribute('x2', String(pos));
      vLine.setAttribute('y2', String(RADAR_SIZE));
      gridGroup.append(hLine, vLine);
    }
    for (const r of [31, 58]) {
      const ring = document.createElementNS(SVG_NS, 'circle');
      ring.setAttribute('cx', String(RADAR_HALF));
      ring.setAttribute('cy', String(RADAR_HALF));
      ring.setAttribute('r', String(r));
      ring.setAttribute('class', 'bk-radar-ring');
      gridGroup.appendChild(ring);
    }
    svg.appendChild(gridGroup);

    // Clipped Killhouse architectural vector blueprint (1 SVG unit = 1 world meter)
    const mapClipGroup = document.createElementNS(SVG_NS, 'g');
    mapClipGroup.setAttribute('clip-path', 'url(#bk-radar-clip)');

    const worldGroup = document.createElementNS(SVG_NS, 'g');
    worldGroup.setAttribute('class', 'bk-radar-world');
    worldGroup.innerHTML = `
      <!-- Compound footprint & perimeter blast walls (44m x 44m) -->
      <rect x="-22" y="-22" width="44" height="44" fill="rgba(46, 76, 108, 0.16)" stroke="rgba(218, 234, 248, 0.54)" stroke-width="0.85" />

      <!-- West angled shipping container (-14.6, 1.4, 2.52x10.4, yaw -0.24rad -> +13.75deg SVG) -->
      <g transform="translate(-14.6 1.4) rotate(13.75)">
        <rect x="-1.26" y="-5.2" width="2.52" height="10.4" fill="rgba(128, 154, 178, 0.32)" stroke="rgba(218, 234, 248, 0.68)" stroke-width="0.34" />
      </g>

      <!-- East open walk-through breach tunnel container (13.2, 1.0, 2.62x11.0) -->
      <rect x="11.9" y="-4.5" width="2.62" height="11.0" fill="rgba(54, 96, 134, 0.2)" />
      <line x1="11.96" y1="-4.5" x2="11.96" y2="6.5" stroke="rgba(218, 234, 248, 0.72)" stroke-width="0.38" />
      <line x1="14.44" y1="-4.5" x2="14.44" y2="6.5" stroke="rgba(218, 234, 248, 0.72)" stroke-width="0.38" />

      <!-- West-Center Breach Room (x [-6.2,-2.8], z [-2.4,+2.8]) -->
      <rect x="-6.2" y="-2.4" width="3.4" height="5.2" fill="rgba(96, 128, 158, 0.14)" />
      <path d="M -6.2 -2.4 L -6.2 2.8 M -6.2 2.8 L -5.3 2.8 M -3.75 2.8 L -2.8 2.8 M -2.8 -2.4 L -2.8 -0.9 M -2.8 1.1 L -2.8 2.8 M -6.2 -2.4 L -5.35 -2.4 M -3.55 -2.4 L -2.8 -2.4"
            fill="none" stroke="rgba(224, 238, 250, 0.78)" stroke-width="0.36" stroke-linecap="square" />
      <line x1="-2.8" y1="-0.9" x2="-2.8" y2="1.1" stroke="rgba(88, 196, 255, 0.5)" stroke-width="0.22" stroke-dasharray="0.45 0.3" />

      <!-- East-Center Killhouse Room (x [3.2,8.4], z [-3.2,+2.6]) -->
      <rect x="3.2" y="-3.2" width="5.2" height="5.8" fill="rgba(96, 128, 158, 0.14)" />
      <path d="M 3.2 -3.2 L 3.2 -1.2 M 3.2 0.9 L 3.2 2.6 M 3.2 -3.2 L 4.8 -3.2 M 6.6 -3.2 L 8.4 -3.2 M 8.4 -3.2 L 8.4 -1.4 M 8.4 0.5 L 8.4 2.6 M 3.2 2.6 L 5.4 2.6"
            fill="none" stroke="rgba(224, 238, 250, 0.78)" stroke-width="0.36" stroke-linecap="square" />
      <line x1="3.2" y1="-1.2" x2="3.2" y2="0.9" stroke="rgba(88, 196, 255, 0.5)" stroke-width="0.22" stroke-dasharray="0.45 0.3" />

      <!-- Northern Backline Partitions -->
      <path d="M -9.8 -14.4 L -4.0 -14.4 M 4.0 -14.8 L 9.6 -14.8 L 9.6 -11.6 M -2.2 -16.8 L 2.2 -16.8"
            fill="none" stroke="rgba(218, 234, 248, 0.72)" stroke-width="0.38" stroke-linecap="square" />

      <!-- Tactical Concrete Jersey Barriers -->
      <g fill="rgba(196, 214, 232, 0.45)">
        <rect x="-4.8" y="8.88" width="2.6" height="0.64" transform="rotate(-9.2 -3.5 9.2)" />
        <rect x="3.1" y="10.08" width="2.6" height="0.64" transform="rotate(12.6 4.4 10.4)" />
        <rect x="0.7" y="5.08" width="2.6" height="0.64" transform="rotate(8.0 2.0 5.4)" />
        <rect x="-10.1" y="6.48" width="2.6" height="0.64" transform="rotate(-19.5 -8.8 6.8)" />
        <rect x="-5.7" y="-11.12" width="2.6" height="0.64" transform="rotate(9.2 -4.4 -10.8)" />
        <rect x="3.5" y="-10.72" width="2.6" height="0.64" transform="rotate(-11.5 4.8 -10.4)" />
        <rect x="-17.7" y="-5.52" width="2.6" height="0.64" transform="rotate(-24.0 -16.4 -5.2)" />
        <rect x="15.3" y="-10.12" width="2.6" height="0.64" transform="rotate(19.5 16.6 -9.8)" />
      </g>

      <!-- Elevated Steel Tactical Catwalk Bridge (z = -7.2, span 25m) & North Stairs -->
      <rect x="-12.5" y="-8.5" width="25.0" height="2.6" fill="rgba(88, 196, 255, 0.18)" stroke="rgba(88, 196, 255, 0.56)" stroke-width="0.28" />
      <rect x="-12.55" y="-13.0" width="1.5" height="4.5" fill="rgba(88, 196, 255, 0.14)" stroke="rgba(88, 196, 255, 0.45)" stroke-width="0.22" stroke-dasharray="0.5 0.4" />
      <rect x="11.05" y="-13.0" width="1.5" height="4.5" fill="rgba(88, 196, 255, 0.14)" stroke="rgba(88, 196, 255, 0.45)" stroke-width="0.22" stroke-dasharray="0.5 0.4" />
    `;
    mapClipGroup.appendChild(worldGroup);
    svg.appendChild(mapClipGroup);

    // Player-up 74° tactical FOV cone centered at player arrow
    const fovCone = document.createElementNS(SVG_NS, 'path');
    fovCone.setAttribute('d', `M ${RADAR_HALF} ${RADAR_HALF} L ${RADAR_HALF - 31} ${RADAR_HALF - 42} A 52 52 0 0 1 ${RADAR_HALF + 31} ${RADAR_HALF - 42} Z`);
    fovCone.setAttribute('fill', 'url(#bk-radar-fov-grad)');
    fovCone.setAttribute('clip-path', 'url(#bk-radar-clip)');
    svg.appendChild(fovCone);

    // Screen-space hostile firing ping layer
    const pingsGroup = document.createElementNS(SVG_NS, 'g');
    pingsGroup.setAttribute('class', 'bk-radar-pings');
    svg.appendChild(pingsGroup);

    // Crisp player directional chevron arrow (pointing straight UP)
    const playerArrow = document.createElementNS(SVG_NS, 'polygon');
    playerArrow.setAttribute(
      'points',
      `${RADAR_HALF},${RADAR_HALF - 6.5} ${RADAR_HALF + 4.8},${RADAR_HALF + 5} ${RADAR_HALF},${RADAR_HALF + 2.3} ${RADAR_HALF - 4.8},${RADAR_HALF + 5}`
    );
    playerArrow.setAttribute('class', 'bk-radar-player');
    svg.appendChild(playerArrow);

    // Razor-crisp chamfered outer hairline frame + tactical cyan corner ticks
    const borderPath = document.createElementNS(SVG_NS, 'polygon');
    borderPath.setAttribute(
      'points',
      `0.5,0.5 ${RADAR_SIZE - 0.5},0.5 ${RADAR_SIZE - 0.5},${RADAR_SIZE - 12.5} ${RADAR_SIZE - 12.5},${RADAR_SIZE - 0.5} 0.5,${RADAR_SIZE - 0.5}`
    );
    borderPath.setAttribute('class', 'bk-radar-border');
    svg.appendChild(borderPath);

    const accentCorner = document.createElementNS(SVG_NS, 'path');
    accentCorner.setAttribute(
      'd',
      `M 0.5 9 L 0.5 0.5 L 9 0.5 M ${RADAR_SIZE - 0.5} ${RADAR_SIZE - 18} L ${RADAR_SIZE - 0.5} ${RADAR_SIZE - 12.5} L ${RADAR_SIZE - 12.5} ${RADAR_SIZE - 0.5} L ${RADAR_SIZE - 18} ${RADAR_SIZE - 0.5}`
    );
    accentCorner.setAttribute('class', 'bk-radar-corner-accent');
    svg.appendChild(accentCorner);

    frame.appendChild(svg);

    // Orbiting North indicator badge on perimeter
    const northEl = document.createElement('span');
    northEl.className = 'bk-radar-north';
    northEl.textContent = 'N';
    frame.appendChild(northEl);

    const footer = document.createElement('div');
    footer.className = 'bk-radar-footer';
    footer.innerHTML = `<span>SEC-04</span><span class="bk-radar-foot-sep">//</span><span>KILLHOUSE</span>`;

    wrap.append(frame, footer);
    return { wrap, worldGroup, pingsGroup, northEl };
  }

  private buildStartOverlay(): HTMLDivElement {
    const overlay = document.createElement('div');
    overlay.className = 'bk-overlay bk-overlay-start';

    overlay.innerHTML = `
      <div class="bk-briefing-panel bk-glass bk-brackets">
        <div class="bk-briefing-eyebrow">
          <span class="bk-live-dot"></span>
          <span>NIGHT OPS // CQB KILLHOUSE // SECTOR 04</span>
        </div>
        <h1 class="bk-briefing-title">BLACKOUT <span class="bk-slash">//</span> KILLHOUSE</h1>
        <div class="bk-briefing-subtitle">TACTICAL CQB VERTICAL SLICE</div>
        <div class="bk-hairline"></div>
        <div class="bk-controls-grid">
          <div class="bk-control-row"><kbd>WASD</kbd><span>MOVE</span></div>
          <div class="bk-control-row"><kbd>LMB</kbd><span>FIRE</span></div>
          <div class="bk-control-row"><kbd>SHIFT</kbd><span>SPRINT</span></div>
          <div class="bk-control-row"><kbd>RMB</kbd><span>ADS OPTIC</span></div>
          <div class="bk-control-row"><kbd>Q / E</kbd><span>LEAN PEEK</span></div>
          <div class="bk-control-row"><kbd>SHIFT (ADS)</kbd><span>STEADY BREATH</span></div>
          <div class="bk-control-row"><kbd>SPACE</kbd><span>JUMP / VAULT</span></div>
          <div class="bk-control-row"><kbd>C</kbd><span>CROUCH / SLIDE</span></div>
          <div class="bk-control-row"><kbd>R</kbd><span>RELOAD</span></div>
          <div class="bk-control-row"><kbd>1 / 2</kbd><span>WEAPONS</span></div>
          <div class="bk-control-row"><kbd>B</kbd><span>FIRE MODE</span></div>
          <div class="bk-control-row"><kbd>M / ESC</kbd><span>MUTE / PAUSE</span></div>
        </div>
        <div class="bk-briefing-actions">
          <button type="button" class="bk-btn bk-btn-primary" data-action="deploy">
            DEPLOY TO KILLHOUSE
          </button>
          <span class="bk-briefing-hint">POINTER LOCK ENGAGES ON DEPLOY</span>
        </div>
      </div>
    `;

    this.bindButton(overlay.querySelector('[data-action="deploy"]'), 'deploy');
    return overlay;
  }

  private buildPauseOverlay(): HTMLDivElement {
    const overlay = document.createElement('div');
    overlay.className = 'bk-overlay bk-overlay-modal';

    overlay.innerHTML = `
      <div class="bk-modal-card bk-glass bk-brackets">
        <div class="bk-modal-eyebrow">COMMS STANDBY</div>
        <h2 class="bk-modal-title">OPERATION PAUSED</h2>
        <div class="bk-pause-meta">WAVE 01 // SCORE 0</div>
        <div class="bk-hairline"></div>
        <div class="bk-modal-actions">
          <button type="button" class="bk-btn bk-btn-primary" data-action="resume">RESUME</button>
          <button type="button" class="bk-btn" data-action="restart">RESTART</button>
          <button type="button" class="bk-btn" data-action="mute">TOGGLE AUDIO  [ON]</button>
        </div>
      </div>
    `;

    this.bindButton(overlay.querySelector('[data-action="resume"]'), 'resume');
    this.bindButton(overlay.querySelector('[data-action="restart"]'), 'restart');
    this.bindButton(overlay.querySelector('[data-action="mute"]'), 'mute');
    return overlay;
  }

  private buildDeadOverlay(): HTMLDivElement {
    const overlay = document.createElement('div');
    overlay.className = 'bk-overlay bk-overlay-dead';

    overlay.innerHTML = `
      <div class="bk-dead-card bk-glass bk-brackets">
        <div class="bk-dead-eyebrow">SIGNAL LOST // EXTRACTION FAILED</div>
        <h2 class="bk-dead-title">KIA <span class="bk-slash-red">//</span> OPERATOR DOWN</h2>
        <div class="bk-hairline"></div>
        <div class="bk-aar-grid">
          <div class="bk-aar-cell">
            <span class="bk-micro-label">WAVE</span>
            <span class="bk-aar-val" data-stat="wave">01</span>
          </div>
          <div class="bk-aar-cell">
            <span class="bk-micro-label">KILLS</span>
            <span class="bk-aar-val" data-stat="kills">0</span>
          </div>
          <div class="bk-aar-cell">
            <span class="bk-micro-label">HEADSHOTS</span>
            <span class="bk-aar-val" data-stat="headshots">0</span>
          </div>
          <div class="bk-aar-cell">
            <span class="bk-micro-label">SCORE</span>
            <span class="bk-aar-val bk-accent-cyan" data-stat="score">0</span>
          </div>
        </div>
        <div class="bk-modal-actions">
          <button type="button" class="bk-btn bk-btn-danger" data-action="restart">REDEPLOY</button>
        </div>
      </div>
    `;

    this.bindButton(overlay.querySelector('[data-action="restart"]'), 'restart');
    return overlay;
  }

  private static headshotIconSvg(): string {
    return `<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
      <circle cx="8" cy="8" r="4.5"></circle>
      <line x1="8" y1="1.5" x2="8" y2="4.2"></line>
      <line x1="8" y1="11.8" x2="8" y2="14.5"></line>
      <line x1="1.5" y1="8" x2="4.2" y2="8"></line>
      <line x1="11.8" y1="8" x2="14.5" y2="8"></line>
      <circle cx="8" cy="8" r="1.1" fill="currentColor" stroke="none"></circle>
    </svg>`;
  }

  private static buildStyles(): string {
    return `
      .bk-hud-root {
        position: absolute;
        inset: 0;
        pointer-events: none;
        z-index: 20;
        overflow: hidden;
        color: #eef4fa;
        font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        font-variant-numeric: tabular-nums;
        -webkit-font-smoothing: antialiased;
      }

      .bk-hud-live {
        position: absolute;
        inset: 0;
        pointer-events: none;
        transition: opacity 200ms ease;
      }
      .bk-hud-live.is-hidden {
        opacity: 0;
      }

      .bk-glass {
        background: rgba(10, 14, 20, 0.56);
        backdrop-filter: blur(6px);
        -webkit-backdrop-filter: blur(6px);
        border: 1px solid rgba(255, 255, 255, 0.12);
      }

      .bk-brackets {
        position: relative;
      }
      .bk-brackets::before,
      .bk-brackets::after {
        content: '';
        position: absolute;
        width: 7px;
        height: 7px;
        pointer-events: none;
      }
      .bk-brackets::before {
        top: -1px;
        left: -1px;
        border-top: 1.5px solid rgba(238, 244, 250, 0.52);
        border-left: 1.5px solid rgba(238, 244, 250, 0.52);
      }
      .bk-brackets::after {
        bottom: -1px;
        right: -1px;
        border-bottom: 1.5px solid rgba(88, 196, 255, 0.55);
        border-right: 1.5px solid rgba(88, 196, 255, 0.55);
      }

      .bk-slash {
        color: #58c4ff;
        opacity: 0.78;
        margin: 0 4px;
      }
      .bk-slash-red {
        color: #ff3b47;
        margin: 0 5px;
      }
      .bk-accent-cyan {
        color: #58c4ff;
      }
      .bk-micro-label {
        font-size: 9px;
        font-weight: 600;
        color: #8ea3b8;
        letter-spacing: 0.16em;
      }
      .bk-hairline {
        height: 1px;
        width: 100%;
        background: linear-gradient(90deg, rgba(255,255,255,0.2), rgba(255,255,255,0.06));
        margin: 16px 0;
      }

      /* Peripheral hit / low-HP radial vignette */
      .bk-hud-vignette {
        position: absolute;
        inset: 0;
        pointer-events: none;
        opacity: 0;
        background: radial-gradient(
          ellipse at center,
          rgba(255, 32, 48, 0) 54%,
          rgba(215, 22, 36, 0.42) 86%,
          rgba(160, 12, 22, 0.72) 100%
        );
        transition: opacity 60ms linear;
      }

      /* --- TOP-CENTER COMPASS & WAVE PILL --- */
      .bk-top-center {
        position: absolute;
        top: 14px;
        left: 50%;
        transform: translateX(-50%);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
      }

      .bk-compass-shell {
        position: relative;
        width: ${COMPASS_VIEW_WIDTH + 72}px;
        padding: 3px 36px 5px;
        display: flex;
        flex-direction: column;
        align-items: center;
        background: radial-gradient(
          ellipse at 50% 0%,
          rgba(5, 9, 15, 0.58) 0%,
          rgba(5, 9, 15, 0.22) 48%,
          transparent 74%
        );
      }

      .bk-compass-chevron {
        width: 0;
        height: 0;
        border-left: 4px solid transparent;
        border-right: 4px solid transparent;
        border-top: 5px solid #58c4ff;
        margin-bottom: 2px;
        filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.9));
      }

      .bk-compass-mask {
        position: relative;
        width: ${COMPASS_VIEW_WIDTH}px;
        height: 24px;
        overflow: hidden;
        mask-image: linear-gradient(90deg, transparent 0%, #000 18%, #000 82%, transparent 100%);
        -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 18%, #000 82%, transparent 100%);
        border-top: 1px solid rgba(255, 255, 255, 0.14);
      }

      .bk-compass-track {
        position: relative;
        height: 100%;
        will-change: transform;
      }

      .bk-compass-mark {
        position: absolute;
        top: 0;
        transform: translateX(-50%);
        display: flex;
        flex-direction: column;
        align-items: center;
      }

      .bk-compass-tick {
        display: block;
        width: 1px;
        background: rgba(238, 244, 250, 0.35);
      }
      .bk-compass-tick.is-minor {
        height: 3px;
        opacity: 0.4;
      }
      .bk-compass-tick.is-major {
        height: 5px;
        background: rgba(238, 244, 250, 0.65);
      }
      .bk-compass-tick.is-cardinal {
        height: 6px;
        width: 1.5px;
        background: #eef4fa;
      }

      .bk-compass-label {
        margin-top: 2px;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-shadow: 0 1px 3px rgba(0, 0, 0, 0.88);
      }
      .bk-compass-label.is-north {
        color: #58c4ff;
      }
      .bk-compass-label.is-cardinal {
        color: #eef4fa;
      }
      .bk-compass-label.is-inter {
        font-size: 9.5px;
        font-weight: 600;
        color: rgba(220, 234, 248, 0.94);
        text-shadow: 0 1px 3px rgba(0, 0, 0, 0.94), 0 0 2px rgba(0, 0, 0, 0.85);
      }
      .bk-compass-deg {
        margin-top: 3px;
        font-size: 8.5px;
        font-weight: 600;
        color: rgba(220, 234, 248, 0.88);
        letter-spacing: 0.04em;
        text-shadow: 0 1px 3px rgba(0, 0, 0, 0.95), 0 0 2px rgba(0, 0, 0, 0.82);
      }

      .bk-compass-heading {
        margin-top: -2px;
        padding: 1px 7px;
        font-family: 'JetBrains Mono', 'SF Mono', Consolas, monospace;
        font-size: 10px;
        font-weight: 600;
        letter-spacing: 0.1em;
        color: #eef4fa;
        background: rgba(10, 14, 20, 0.68);
        border: 1px solid rgba(255, 255, 255, 0.14);
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.8);
      }

      .bk-wave-pill {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 3px 11px;
        font-size: 10px;
        font-weight: 600;
        letter-spacing: 0.15em;
        color: #d6e2ee;
      }
      .bk-wave-dot {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: #ff3b47;
        box-shadow: 0 0 6px rgba(255, 59, 71, 0.85);
      }
      .bk-wave-dot.is-clear {
        background: #58c4ff;
        box-shadow: 0 0 6px rgba(88, 196, 255, 0.85);
      }
      .bk-wave-hostiles {
        color: #eef4fa;
      }

      /* --- CENTER RETICLE & COMBAT FEEDBACK --- */
      .bk-center-anchor {
        position: absolute;
        top: 50%;
        left: 50%;
        width: 0;
        height: 0;
        pointer-events: none;
      }

      .bk-crosshair {
        position: absolute;
        top: 0;
        left: 0;
        will-change: opacity;
      }
      .bk-ch-bar {
        position: absolute;
        top: 0;
        left: 0;
        background: rgba(246, 250, 255, 0.98);
        box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.86), 0 1px 2px rgba(0, 0, 0, 0.72);
        will-change: transform;
      }
      .bk-ch-v {
        width: 2px;
        height: 10px;
      }
      .bk-ch-h {
        width: 10px;
        height: 2px;
      }
      .bk-ch-dot {
        position: absolute;
        top: 0;
        left: 0;
        width: 2px;
        height: 2px;
        transform: translate(-50%, -50%);
        background: rgba(246, 250, 255, 0.96);
        box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.86);
      }

      /* Reload progress ring */
      .bk-reload-ring-wrap {
        position: absolute;
        top: 0;
        left: 0;
        transform: translate(-50%, -50%);
        display: flex;
        flex-direction: column;
        align-items: center;
        opacity: 0;
        transition: opacity 110ms ease;
      }
      .bk-reload-ring-wrap.is-visible {
        opacity: 1;
      }
      .bk-reload-svg {
        width: 44px;
        height: 44px;
        transform: rotate(-90deg);
        filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.75));
      }
      .bk-reload-bg {
        fill: none;
        stroke: rgba(10, 14, 20, 0.55);
        stroke-width: 2.2;
      }
      .bk-reload-fg {
        fill: none;
        stroke: #eef4fa;
        stroke-width: 1.85;
        stroke-linecap: butt;
      }
      .bk-reload-ring-label {
        position: absolute;
        top: 50px;
        font-size: 8.5px;
        font-weight: 600;
        letter-spacing: 0.2em;
        color: #d4e3f0;
        text-shadow: 0 1px 3px rgba(0, 0, 0, 0.9);
        white-space: nowrap;
      }

      /* Hitmarker X */
      .bk-hitmarker-svg {
        position: absolute;
        top: 0;
        left: 0;
        width: 44px;
        height: 44px;
        transform: translate(-50%, -50%);
        will-change: transform, opacity;
        filter: drop-shadow(0 0 2px rgba(0, 0, 0, 0.85));
      }
      .bk-hm-inner line {
        stroke: #eef4fa;
        stroke-width: 1.85;
        stroke-linecap: square;
      }
      .bk-hm-outer line {
        stroke: #ff3b47;
        stroke-width: 1.85;
        stroke-linecap: square;
      }
      .bk-hitmarker-svg.is-critical .bk-hm-inner line {
        stroke: #ff3b47;
      }

      /* Directional damage arc */
      .bk-dmg-arc-wrap {
        position: absolute;
        top: 0;
        left: 0;
        width: 220px;
        height: 220px;
        transform: translate(-50%, -50%);
        opacity: 0;
        will-change: transform, opacity;
      }
      .bk-dmg-arc-svg {
        width: 100%;
        height: 100%;
        filter: drop-shadow(0 0 6px rgba(255, 59, 71, 0.55));
      }

      /* --- UPPER-THIRD WAVE / EVENT BANNER --- */
      .bk-banner {
        position: absolute;
        top: 102px;
        left: 50%;
        transform: translate(-50%, -10px);
        display: flex;
        align-items: center;
        gap: 14px;
        opacity: 0;
        transition: opacity 240ms ease, transform 280ms cubic-bezier(0.2, 0.8, 0.2, 1);
        pointer-events: none;
      }
      .bk-banner.is-visible {
        opacity: 1;
        transform: translate(-50%, 0);
      }
      .bk-banner-rule {
        width: 46px;
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(88, 196, 255, 0.72), transparent);
      }
      .bk-banner-body {
        text-align: center;
        padding: 6px 18px;
        background: linear-gradient(
          90deg,
          rgba(10, 14, 20, 0) 0%,
          rgba(10, 14, 20, 0.64) 22%,
          rgba(10, 14, 20, 0.64) 78%,
          rgba(10, 14, 20, 0) 100%
        );
      }
      .bk-banner-title {
        font-size: 16px;
        font-weight: 700;
        letter-spacing: 0.24em;
        color: #eef4fa;
        text-shadow: 0 2px 8px rgba(0, 0, 0, 0.9);
      }
      .bk-banner-subtitle {
        margin-top: 3px;
        font-size: 10px;
        font-weight: 600;
        letter-spacing: 0.2em;
        color: #58c4ff;
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.85);
      }

      /* --- TOP-RIGHT PERF & KILL FEED --- */
      .bk-top-right {
        position: absolute;
        top: 16px;
        right: 24px;
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 10px;
      }
      .bk-perf-row {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        font-family: 'JetBrains Mono', 'SF Mono', Consolas, monospace;
        font-size: 10px;
        font-weight: 500;
        letter-spacing: 0.1em;
        color: rgba(188, 206, 224, 0.72);
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.85);
      }
      .bk-perf-sep {
        opacity: 0.35;
      }
      .bk-perf-audio.is-muted {
        color: #f5a623;
      }

      .bk-killfeed {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 4px;
      }
      .bk-kf-item {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px 9px;
        font-size: 10.5px;
        font-weight: 600;
        letter-spacing: 0.1em;
        border-right: 2px solid rgba(88, 196, 255, 0.65);
        transform: translateX(16px);
        opacity: 0;
        transition: transform 180ms cubic-bezier(0.2, 0.8, 0.2, 1), opacity 180ms ease;
      }
      .bk-kf-item.is-shown {
        transform: translateX(0);
        opacity: 1;
      }
      .bk-kf-killer {
        color: #eef4fa;
      }
      .bk-kf-killer.is-you {
        color: #58c4ff;
      }
      .bk-kf-weapon {
        font-size: 9.5px;
        font-weight: 500;
        color: #8ea3b8;
      }
      .bk-kf-hs {
        display: inline-flex;
        align-items: center;
        color: #ff3b47;
      }
      .bk-kf-victim {
        color: #f2cfd2;
      }

      /* --- BOTTOM-LEFT OPERATOR VITALS --- */
      .bk-vitals {
        position: absolute;
        bottom: 24px;
        left: 28px;
        width: 226px;
        padding: 10px 13px 9px;
        border-left: 2px solid rgba(238, 244, 250, 0.55);
      }
      .bk-vitals-top {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        margin-bottom: 6px;
      }
      .bk-stance-wrap {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .bk-stance-dot {
        width: 5px;
        height: 5px;
        background: #8ea3b8;
      }
      .bk-stance-dot.is-crouch {
        background: #eef4fa;
      }
      .bk-stance-dot.is-slide {
        background: #58c4ff;
        box-shadow: 0 0 6px rgba(88, 196, 255, 0.9);
      }
      .bk-stance-badge {
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.16em;
        color: #c2d2e2;
      }
      .bk-stance-badge.is-slide {
        color: #58c4ff;
      }

      .bk-hp-readout {
        display: inline-flex;
        align-items: baseline;
        gap: 4px;
      }
      .bk-hp-val {
        font-size: 20px;
        font-weight: 700;
        line-height: 1;
        color: #eef4fa;
        letter-spacing: 0.04em;
      }
      .bk-hp-val.is-warn {
        color: #f5a623;
      }
      .bk-hp-val.is-crit {
        color: #ff3b47;
        animation: bk-pulse-crit 0.72s ease-in-out infinite;
      }
      .bk-hp-max {
        font-size: 10px;
        font-weight: 500;
        color: #8ea3b8;
        letter-spacing: 0.06em;
      }

      .bk-hp-bar-shell {
        position: relative;
        height: 6px;
        margin-bottom: 8px;
      }
      .bk-hp-trail {
        position: absolute;
        inset: 0;
        background: rgba(245, 166, 35, 0.36);
        transform-origin: left center;
        transform: scaleX(1);
        pointer-events: none;
      }
      .bk-hp-segments {
        position: relative;
        display: grid;
        grid-template-columns: repeat(${HP_SEGMENTS}, 1fr);
        gap: 2.5px;
        height: 100%;
      }
      .bk-hp-seg {
        background: rgba(255, 255, 255, 0.11);
        overflow: hidden;
      }
      .bk-hp-seg-fill {
        width: 100%;
        height: 100%;
        background: #eef4fa;
        transform-origin: left center;
        transform: scaleX(1);
        transition: background-color 140ms ease;
      }
      .bk-hp-seg-fill.is-warn {
        background: #f5a623;
      }
      .bk-hp-seg-fill.is-crit {
        background: #ff3b47;
        animation: bk-pulse-crit 0.72s ease-in-out infinite;
      }

      .bk-vitals-meta {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-top: 5px;
        border-top: 1px solid rgba(255, 255, 255, 0.09);
      }
      .bk-meta-pair {
        display: inline-flex;
        align-items: baseline;
        gap: 6px;
      }
      .bk-meta-val {
        font-family: 'JetBrains Mono', 'SF Mono', Consolas, monospace;
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.08em;
        color: #eef4fa;
      }

      /* --- BOTTOM-RIGHT WEAPON & AMMO CARD --- */
      .bk-weapon-wrap {
        position: absolute;
        bottom: 24px;
        right: 28px;
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 6px;
      }

      .bk-reload-prompt {
        padding: 3px 9px;
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.16em;
        color: #f5a623;
        border-color: rgba(245, 166, 35, 0.42);
        opacity: 0;
        transform: translateY(4px);
        transition: opacity 150ms ease, transform 150ms ease;
      }
      .bk-reload-prompt.is-visible {
        opacity: 1;
        transform: translateY(0);
      }
      .bk-reload-prompt.is-empty {
        color: #ff3b47;
        border-color: rgba(255, 59, 71, 0.5);
      }

      .bk-weapon-card {
        min-width: 248px;
        padding: 10px 14px 9px;
        text-align: right;
        border-right: 2px solid rgba(88, 196, 255, 0.65);
      }

      .bk-weapon-header {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 8px;
        margin-bottom: 4px;
      }
      .bk-firemode-pill {
        padding: 1px 6px;
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 0.14em;
        color: #8ea3b8;
        border: 1px solid rgba(255, 255, 255, 0.18);
      }
      .bk-firemode-pill.is-auto {
        color: #58c4ff;
        border-color: rgba(88, 196, 255, 0.45);
        background: rgba(88, 196, 255, 0.08);
      }
      .bk-weapon-caliber {
        font-size: 9.5px;
        font-weight: 600;
        color: #8ea3b8;
        letter-spacing: 0.12em;
      }
      .bk-weapon-name {
        font-size: 11px;
        font-weight: 700;
        color: #eef4fa;
        letter-spacing: 0.14em;
      }

      .bk-ammo-row {
        display: flex;
        align-items: baseline;
        justify-content: flex-end;
        gap: 7px;
        margin: 2px 0 8px;
      }
      .bk-ammo-mag {
        font-size: 34px;
        font-weight: 700;
        line-height: 0.95;
        letter-spacing: 0.02em;
        color: #eef4fa;
        text-shadow: 0 2px 6px rgba(0, 0, 0, 0.7);
      }
      .bk-ammo-mag.is-low {
        color: #f5a623;
        animation: bk-pulse-warn 0.95s ease-in-out infinite;
      }
      .bk-ammo-mag.is-empty {
        color: #ff3b47;
        animation: bk-pulse-crit 0.65s ease-in-out infinite;
      }
      .bk-ammo-div {
        font-size: 18px;
        font-weight: 300;
        color: rgba(142, 163, 184, 0.45);
      }
      .bk-ammo-reserve {
        font-size: 16px;
        font-weight: 600;
        color: #8ea3b8;
        letter-spacing: 0.05em;
      }

      .bk-weapon-slots {
        display: flex;
        justify-content: flex-end;
        gap: 10px;
        padding-top: 6px;
        border-top: 1px solid rgba(255, 255, 255, 0.09);
      }
      .bk-slot-tab {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-size: 10px;
        font-weight: 600;
        letter-spacing: 0.12em;
        color: rgba(142, 163, 184, 0.56);
        padding-bottom: 2px;
        border-bottom: 1.5px solid transparent;
        transition: color 140ms ease, border-color 140ms ease;
      }
      .bk-slot-tab.is-active {
        color: #eef4fa;
        border-bottom-color: #58c4ff;
      }
      .bk-slot-key {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 14px;
        height: 14px;
        font-size: 9px;
        font-weight: 700;
        border: 1px solid rgba(255, 255, 255, 0.22);
        color: #8ea3b8;
      }
      .bk-slot-tab.is-active .bk-slot-key {
        border-color: rgba(88, 196, 255, 0.7);
        color: #58c4ff;
      }

      /* --- CINEMATIC OVERLAYS --- */
      .bk-overlay {
        position: absolute;
        inset: 0;
        display: none;
        align-items: center;
        justify-content: center;
        pointer-events: auto;
        z-index: 30;
      }
      .bk-overlay.is-open {
        display: flex;
      }

      .bk-overlay-start {
        background:
          radial-gradient(ellipse at 50% 45%, rgba(12, 18, 28, 0.34) 0%, rgba(5, 8, 13, 0.82) 100%);
        backdrop-filter: blur(3px);
        -webkit-backdrop-filter: blur(3px);
      }

      .bk-briefing-panel {
        width: min(604px, 92vw);
        padding: 30px 34px 26px;
        background: rgba(9, 13, 19, 0.76);
        border: 1px solid rgba(255, 255, 255, 0.15);
      }
      .bk-briefing-eyebrow {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-size: 10px;
        font-weight: 600;
        letter-spacing: 0.2em;
        color: #8ea3b8;
        margin-bottom: 10px;
      }
      .bk-live-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: #58c4ff;
        box-shadow: 0 0 8px rgba(88, 196, 255, 0.9);
      }
      .bk-briefing-title {
        font-size: clamp(26px, 4vw, 36px);
        font-weight: 800;
        letter-spacing: 0.16em;
        line-height: 1.08;
        color: #eef4fa;
        text-shadow: 0 2px 14px rgba(0, 0, 0, 0.75);
      }
      .bk-briefing-subtitle {
        margin-top: 6px;
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.24em;
        color: #58c4ff;
      }

      .bk-controls-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 9px 24px;
        margin-bottom: 22px;
      }
      .bk-control-row {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 10px;
        font-weight: 600;
        letter-spacing: 0.13em;
        color: #c7d6e5;
        white-space: nowrap;
      }
      .bk-control-row kbd {
        min-width: 86px;
        flex-shrink: 0;
        white-space: nowrap;
        padding: 3px 7px;
        text-align: center;
        font-family: 'JetBrains Mono', 'SF Mono', Consolas, monospace;
        font-size: 9.5px;
        font-weight: 700;
        letter-spacing: 0.06em;
        color: #eef4fa;
        background: rgba(255, 255, 255, 0.06);
        border: 1px solid rgba(255, 255, 255, 0.2);
      }

      .bk-briefing-actions {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        flex-wrap: wrap;
      }
      .bk-briefing-hint {
        font-size: 9.5px;
        font-weight: 500;
        letter-spacing: 0.16em;
        color: #8ea3b8;
      }

      /* Pause modal */
      .bk-overlay-modal {
        background: rgba(5, 8, 13, 0.56);
        backdrop-filter: blur(5px);
        -webkit-backdrop-filter: blur(5px);
      }
      .bk-modal-card {
        width: min(360px, 88vw);
        padding: 26px 28px;
        background: rgba(10, 14, 20, 0.78);
      }
      .bk-modal-eyebrow {
        font-size: 9.5px;
        font-weight: 600;
        letter-spacing: 0.2em;
        color: #58c4ff;
        margin-bottom: 5px;
      }
      .bk-modal-title {
        font-size: 20px;
        font-weight: 700;
        letter-spacing: 0.18em;
        color: #eef4fa;
      }
      .bk-pause-meta {
        margin-top: 6px;
        font-family: 'JetBrains Mono', 'SF Mono', Consolas, monospace;
        font-size: 10.5px;
        color: #8ea3b8;
        letter-spacing: 0.12em;
      }
      .bk-modal-actions {
        display: flex;
        flex-direction: column;
        gap: 9px;
      }

      /* KIA overlay */
      .bk-overlay-dead {
        background:
          radial-gradient(ellipse at center, rgba(40, 8, 12, 0.42) 0%, rgba(7, 5, 8, 0.88) 100%);
        backdrop-filter: blur(5px);
        -webkit-backdrop-filter: blur(5px);
      }
      .bk-dead-card {
        width: min(460px, 90vw);
        padding: 28px 32px;
        background: rgba(12, 11, 15, 0.82);
        border: 1px solid rgba(255, 59, 71, 0.32);
      }
      .bk-dead-eyebrow {
        font-size: 10px;
        font-weight: 600;
        letter-spacing: 0.2em;
        color: #ff3b47;
        margin-bottom: 6px;
      }
      .bk-dead-title {
        font-size: clamp(22px, 3.6vw, 28px);
        font-weight: 800;
        letter-spacing: 0.16em;
        color: #eef4fa;
      }
      .bk-aar-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 10px;
        margin-bottom: 22px;
      }
      .bk-aar-cell {
        display: flex;
        flex-direction: column;
        gap: 5px;
        padding: 10px 8px;
        background: rgba(255, 255, 255, 0.035);
        border: 1px solid rgba(255, 255, 255, 0.08);
        text-align: center;
      }
      .bk-aar-val {
        font-family: 'JetBrains Mono', 'SF Mono', Consolas, monospace;
        font-size: 18px;
        font-weight: 700;
        color: #eef4fa;
        letter-spacing: 0.04em;
      }

      /* Tactical buttons */
      .bk-btn {
        cursor: pointer;
        pointer-events: auto;
        appearance: none;
        padding: 11px 22px;
        font-family: inherit;
        font-size: 11.5px;
        font-weight: 700;
        letter-spacing: 0.2em;
        text-transform: uppercase;
        color: #eef4fa;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.2);
        transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease, transform 90ms ease;
      }
      .bk-btn:hover {
        background: rgba(255, 255, 255, 0.13);
        border-color: rgba(238, 244, 250, 0.55);
      }
      .bk-btn:active {
        transform: translateY(1px);
      }
      .bk-btn-primary {
        background: rgba(88, 196, 255, 0.16);
        border-color: rgba(88, 196, 255, 0.72);
        color: #eef4fa;
      }
      .bk-btn-primary:hover {
        background: rgba(88, 196, 255, 0.28);
        border-color: #58c4ff;
      }
      .bk-btn-danger {
        background: rgba(255, 59, 71, 0.18);
        border-color: rgba(255, 59, 71, 0.72);
        color: #eef4fa;
      }
      .bk-btn-danger:hover {
        background: rgba(255, 59, 71, 0.32);
        border-color: #ff3b47;
      }

      /* --- TOP-LEFT FROSTED BLUEPRINT TACTICAL RADAR --- */
      .bk-radar-wrap {
        position: absolute;
        top: 16px;
        left: 24px;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 4px;
      }
      .bk-radar-panel {
        position: relative;
        width: ${RADAR_SIZE}px;
        height: ${RADAR_SIZE}px;
        background: rgba(8, 12, 18, 0.56);
        backdrop-filter: blur(6px);
        -webkit-backdrop-filter: blur(6px);
        clip-path: polygon(0 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%);
        overflow: hidden;
      }
      .bk-radar-svg {
        display: block;
        width: 100%;
        height: 100%;
      }
      .bk-radar-grid line {
        stroke: rgba(142, 163, 184, 0.11);
        stroke-width: 0.75;
      }
      .bk-radar-ring {
        fill: none;
        stroke: rgba(142, 163, 184, 0.16);
        stroke-width: 0.75;
        stroke-dasharray: 2.5 3.5;
      }
      .bk-radar-player {
        fill: #58c4ff;
        stroke: rgba(6, 10, 16, 0.92);
        stroke-width: 1.25;
        stroke-linejoin: miter;
        filter: drop-shadow(0 0 3px rgba(88, 196, 255, 0.75));
      }
      .bk-radar-ping-core {
        fill: #ff3b47;
        stroke: rgba(10, 8, 12, 0.85);
        stroke-width: 0.9;
        filter: drop-shadow(0 0 4px rgba(255, 59, 71, 0.95));
      }
      .bk-radar-ping-ring {
        fill: none;
        stroke: #ff4c58;
        stroke-width: 1.25;
      }
      .bk-radar-border {
        fill: none;
        stroke: rgba(255, 255, 255, 0.16);
        stroke-width: 1;
      }
      .bk-radar-corner-accent {
        fill: none;
        stroke: rgba(88, 196, 255, 0.72);
        stroke-width: 1.5;
      }
      .bk-radar-north {
        position: absolute;
        top: 0;
        left: 0;
        font-family: 'JetBrains Mono', 'SF Mono', Consolas, monospace;
        font-size: 9px;
        font-weight: 800;
        line-height: 1;
        letter-spacing: 0.04em;
        color: #58c4ff;
        padding: 1px 3px;
        background: rgba(6, 10, 16, 0.82);
        border: 1px solid rgba(88, 196, 255, 0.42);
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.95);
        will-change: transform;
      }
      .bk-radar-footer {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-family: 'JetBrains Mono', 'SF Mono', Consolas, monospace;
        font-size: 8.5px;
        font-weight: 600;
        letter-spacing: 0.16em;
        color: rgba(188, 206, 224, 0.72);
        text-shadow: 0 1px 3px rgba(0, 0, 0, 0.92);
        padding-left: 2px;
      }
      .bk-radar-foot-sep {
        color: #58c4ff;
        opacity: 0.7;
      }

      /* --- CONTEXTUAL TACTICAL PROMPTS & KINETIC SCORE POPUPS --- */
      .bk-vault-prompt,
      .bk-steady-pill {
        position: absolute;
        left: 0;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        white-space: nowrap;
        opacity: 0;
        pointer-events: none;
        transition: opacity 130ms ease, transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1);
      }
      .bk-vault-prompt {
        top: 64px;
        padding: 3px 9px 3px 7px;
        border-left: 2px solid #58c4ff;
        font-size: 9.5px;
        font-weight: 700;
        letter-spacing: 0.18em;
        color: #eef4fa;
        transform: translate(-50%, 4px);
      }
      .bk-vault-prompt.is-visible {
        opacity: 1;
        transform: translate(-50%, 0);
      }
      .bk-vault-prompt kbd {
        padding: 1px 5px;
        font-family: 'JetBrains Mono', 'SF Mono', Consolas, monospace;
        font-size: 8.5px;
        font-weight: 700;
        letter-spacing: 0.08em;
        color: #58c4ff;
        background: rgba(88, 196, 255, 0.12);
        border: 1px solid rgba(88, 196, 255, 0.45);
      }

      .bk-steady-pill {
        top: 84px;
        padding: 2px 8px;
        border-color: rgba(88, 196, 255, 0.48);
        font-size: 8.5px;
        font-weight: 700;
        letter-spacing: 0.22em;
        color: #58c4ff;
        transform: translate(-50%, 3px);
      }
      .bk-steady-pill.is-visible {
        opacity: 1;
        transform: translate(-50%, 0);
      }
      .bk-steady-dot {
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background: #58c4ff;
        box-shadow: 0 0 6px rgba(88, 196, 255, 0.95);
      }

      .bk-score-popups {
        position: absolute;
        left: 76px;
        top: -22px;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 4px;
        pointer-events: none;
      }
      .bk-score-popup {
        display: inline-flex;
        align-items: baseline;
        gap: 7px;
        padding: 2px 8px 2px 7px;
        border-left: 2px solid rgba(238, 244, 250, 0.72);
        background: linear-gradient(90deg, rgba(8, 12, 18, 0.64) 0%, rgba(8, 12, 18, 0) 100%);
        white-space: nowrap;
        will-change: transform, opacity;
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.95);
      }
      .bk-score-popup .bk-sp-pts {
        font-family: 'JetBrains Mono', 'SF Mono', Consolas, monospace;
        font-size: 13.5px;
        font-weight: 800;
        letter-spacing: 0.05em;
        color: #eef4fa;
      }
      .bk-score-popup .bk-sp-lbl {
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.16em;
        color: #c6d6e6;
      }
      .bk-score-popup.is-critical {
        border-left-color: #ff3b47;
        background: linear-gradient(90deg, rgba(28, 10, 14, 0.72) 0%, rgba(10, 12, 18, 0) 100%);
      }
      .bk-score-popup.is-critical .bk-sp-pts {
        color: #ffc845;
        text-shadow: 0 0 8px rgba(255, 200, 69, 0.55), 0 1px 4px rgba(0, 0, 0, 0.95);
      }
      .bk-score-popup.is-critical .bk-sp-lbl {
        color: #ff5b66;
      }

      /* Contextual lean micro-badge beside stance */
      .bk-lean-badge {
        display: none;
        padding: 1px 5px;
        font-family: 'JetBrains Mono', 'SF Mono', Consolas, monospace;
        font-size: 8.5px;
        font-weight: 700;
        letter-spacing: 0.12em;
        color: #58c4ff;
        background: rgba(88, 196, 255, 0.12);
        border: 1px solid rgba(88, 196, 255, 0.42);
      }
      .bk-lean-badge.is-visible {
        display: inline-block;
      }

      @keyframes bk-pulse-warn {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.62; }
      }
      @keyframes bk-pulse-crit {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.42; }
      }
    `;
  }
}
