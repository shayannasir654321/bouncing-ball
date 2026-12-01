/**
 * SECOND WIND: 3D HELIX ASCENT
 * 10-Level Campaign (Easy, Medium, Hard)
 * Inspired by Voodoo's "Helix Jump" & Azur Games' "Stack Ball 3D"
 */

import * as THREE from 'three';
import { SoundEngine } from './audio.js';

/* ==========================================================================
   1. 10-LEVEL CAMPAIGN CONFIGURATION WITH PHASING RATIOS
   ========================================================================== */
export const LEVEL_CAMPAIGN = [
  // --- EASY TIER (Levels 1 - 3): Fresh Sky Blue & Sunny Gold ---
  {
    id: 1,
    name: 'Daybreak Ascent',
    tier: 'easy',
    apexHeight: 45.0,
    skyTop: 0x38bdf8,
    skyBottom: 0xe0f2fe,
    safeColor: 0x0ea5e9,
    goldColor: 0xfacc15,
    arcSize: 2.62,           // ~150° wide platforms
    phaseRatio: 0.25,        // 25% phasing platforms
    superChance: 0.28,       // Generous yellow boost pads
    hasMovingPads: false,
    hasHazards: false,
    hasRisingLava: false,
    lavaSpeed: 0.0
  },
  {
    id: 2,
    name: 'Cloudbreak Drift',
    tier: 'easy',
    apexHeight: 55.0,
    skyTop: 0x0ea5e9,
    skyBottom: 0xbae6fd,
    safeColor: 0x0284c7,
    goldColor: 0xfacc15,
    arcSize: 2.30,           // ~132° arc
    phaseRatio: 0.28,
    superChance: 0.24,
    hasMovingPads: false,
    hasHazards: false,
    hasRisingLava: false,
    lavaSpeed: 0.0
  },
  {
    id: 3,
    name: 'Breeze Orbit',
    tier: 'easy',
    apexHeight: 65.0,
    skyTop: 0x0284c7,
    skyBottom: 0x7dd3fc,
    safeColor: 0x0369a1,
    goldColor: 0xfacc15,
    arcSize: 2.15,
    phaseRatio: 0.30,
    superChance: 0.22,
    hasMovingPads: false,    // Easy tier keeps wide, predictable platforms
    movingSpeed: 0.75,
    hasHazards: true,        // First red Coral-Red hazard zones appear
    hazardChance: 0.22,      // Gentle intro to hazard platforms
    hasRisingLava: false,
    lavaSpeed: 0.0
  },

  // --- MEDIUM TIER (Levels 4 - 7): Sunset Orange & Coral Theme ---
  {
    id: 4,
    name: 'Sunset Spire',
    tier: 'medium',
    apexHeight: 75.0,
    skyTop: 0xf97316,
    skyBottom: 0xfef08a,
    safeColor: 0x0284c7,
    goldColor: 0xfacc15,
    arcSize: 2.05,
    phaseRatio: 0.38,        // ~40% phasing platforms
    superChance: 0.20,
    hasMovingPads: false,
    hasHazards: true,        // Red Hazard zones!
    hazardChance: 0.28,
    hasRisingLava: false,
    lavaSpeed: 0.0
  },
  {
    id: 5,
    name: 'Magma Awakening',
    tier: 'medium',
    apexHeight: 85.0,
    skyTop: 0xea580c,
    skyBottom: 0xfde047,
    safeColor: 0x0369a1,
    goldColor: 0xfacc15,
    arcSize: 2.00,
    phaseRatio: 0.40,
    superChance: 0.20,
    hasMovingPads: false,
    hasHazards: true,
    hazardChance: 0.30,
    hasRisingLava: true,     // Rising lava after 15m
    lavaSpeed: 0.45
  },
  {
    id: 6,
    name: 'Amber Cascade',
    tier: 'medium',
    apexHeight: 95.0,
    skyTop: 0xd97706,
    skyBottom: 0xfef08a,
    safeColor: 0x0ea5e9,
    goldColor: 0xfacc15,
    arcSize: 1.92,           // ~110° arc
    phaseRatio: 0.42,
    superChance: 0.18,
    hasMovingPads: true,
    movingSpeed: 1.15,
    hasHazards: true,
    hazardChance: 0.30,
    hasRisingLava: true,
    lavaSpeed: 0.52
  },
  {
    id: 7,
    name: 'Crimson Ascent',
    tier: 'medium',
    apexHeight: 110.0,
    skyTop: 0xc2410c,
    skyBottom: 0xfcd34d,
    safeColor: 0x0284c7,
    goldColor: 0xfacc15,
    arcSize: 1.85,
    phaseRatio: 0.45,
    superChance: 0.22,
    hasMovingPads: true,
    movingSpeed: 1.25,
    hasHazards: true,
    hazardChance: 0.32,
    hasRisingLava: true,
    lavaSpeed: 0.60
  },

  // --- HARD TIER (Levels 8 - 10): Deep Royal Violet & Crimson Theme ---
  {
    id: 8,
    name: 'Violet Zenith',
    tier: 'hard',
    apexHeight: 125.0,
    skyTop: 0x7c3aed,
    skyBottom: 0xddd6fe,
    safeColor: 0x06b6d4,
    goldColor: 0xfacc15,
    arcSize: 1.66,           // Tight ~95° platforms
    phaseRatio: 0.50,        // ~50-55% phasing platforms
    superChance: 0.18,
    hasMovingPads: true,
    movingSpeed: 1.45,
    hasHazards: true,
    hazardChance: 0.35,
    hasRisingLava: true,
    lavaSpeed: 0.70
  },
  {
    id: 9,
    name: 'Abyssal Surge',
    tier: 'hard',
    apexHeight: 140.0,
    skyTop: 0x6d28d9,
    skyBottom: 0xc4b5fd,
    safeColor: 0x0284c7,
    goldColor: 0xfacc15,
    arcSize: 1.60,
    phaseRatio: 0.52,
    superChance: 0.24,
    hasMovingPads: true,
    movingSpeed: 1.55,
    hasHazards: true,
    hazardChance: 0.38,
    hasRisingLava: true,
    lavaSpeed: 0.82
  },
  {
    id: 10,
    name: 'The Crown Apex (Boss)',
    tier: 'hard',
    apexHeight: 160.0,       // 160m Final Boss Tower
    skyTop: 0x4c1d95,
    skyBottom: 0xa78bfa,
    safeColor: 0x0ea5e9,
    goldColor: 0xfacc15,
    arcSize: 1.55,
    phaseRatio: 0.55,
    superChance: 0.22,
    hasMovingPads: true,
    movingSpeed: 1.65,
    hasHazards: true,
    hazardChance: 0.40,
    hasRisingLava: true,
    lavaSpeed: 0.95
  }
];

export const CONFIG = {
  // Dimensions
  TOWER_RADIUS: 2.2,
  PLATFORM_INNER_R: 2.22,
  PLATFORM_OUTER_R: 5.10,
  ORBIT_RADIUS: 3.65,       // Clean center on [2.22, 5.10] platform shelf
  BALL_RADIUS: 0.44,
  PAD_HEIGHT: 0.28,         // Thinner, sleek curved step
  PLATFORM_SPACING: 4.0,    // Wider vertical spacing between platform layers

  // Jump Kinematics
  BASE_GRAVITY: -32.0,       // Stronger gravity for snappy, responsive falls
  DIVE_GRAVITY: -60.0,       // Kinetic fast-fall gravity
  TERMINAL_VELOCITY: -38.0,
  DIVE_TERMINAL_VELOCITY: -72.0,
  NORMAL_BOUNCE_SPEED: 18.2,  // Reaches ~5.2m (1.45x PLATFORM_SPACING) — always climbable
  SUPER_BOUNCE_SPEED: 26.0,   // Reaches ~10.5m (2-3 platforms up)

  // Fixed Fall Death Distance (16 meters = 5-6 platforms)
  MAX_FALL_DISTANCE: 16.0,

  // Controls
  ORBIT_ACCEL: 9.8,
  ORBIT_DAMPING: 0.84,
  MAX_ORBIT_SPEED: 4.5,

  // Camera Settings
  CAMERA_DISTANCE: 13.2, // Zoomed out for more view
  CAMERA_HEIGHT_OFFSET: 3.4, // Angled gameplay offset (never top-down on frame 1)
  CAMERA_LOOK_OFFSET: -0.2,
  CAMERA_FOV: 60
};

/* ==========================================================================
   2. ANGLE NORMALIZATION & WRAP-AROUND HELPERS
   ========================================================================== */
function normalizeAngle(a) {
  const TWO_PI = Math.PI * 2;
  return ((a % TWO_PI) + TWO_PI) % TWO_PI;
}

function isAngleInArc(angle, startAngle, arcAngle) {
  const TWO_PI = Math.PI * 2;
  if (arcAngle >= TWO_PI - 0.001) return true; // Full circle

  const a = normalizeAngle(angle);
  const s = normalizeAngle(startAngle);
  const e = normalizeAngle(startAngle + arcAngle);

  if (s <= e) {
    return a >= s && a <= e;
  } else {
    // Arc crosses 0 / 2*PI boundary
    return a >= s || a <= e;
  }
}

/* ==========================================================================
   3. PROGRESS PERSISTENCE (LOCAL STORAGE)
   ========================================================================== */
function getUnlockedLevel() {
  try {
    const saved = localStorage.getItem('second_wind_unlocked_lvl');
    return saved ? parseInt(saved, 10) : 1;
  } catch (e) {
    return 1;
  }
}

function saveUnlockedLevel(lvl) {
  try {
    const cur = getUnlockedLevel();
    if (lvl > cur) {
      localStorage.setItem('second_wind_unlocked_lvl', lvl.toString());
    }
  } catch (e) {}
}

/* ==========================================================================
   4. DOM REFERENCES & AUDIO SYNTHESIZER
   ========================================================================== */
const sound = new SoundEngine();

const DOM = {
  container: document.getElementById('canvas-container'),
  hud: document.getElementById('hud'),
  hudTierTag: document.getElementById('hud-tier-tag'),
  hudCurLevel: document.getElementById('hud-cur-level'),
  hudNextLevel: document.getElementById('hud-next-level'),
  progressFill: document.getElementById('progress-fill'),
  progressBall: document.getElementById('progress-ball'),
  scoreVal: document.getElementById('score-val'),
  diveHint: document.getElementById('dive-hint'),
  bounceBackPopup: document.getElementById('bounce-back-popup'),
  btnAudio: document.getElementById('btn-audio'),
  audioIcon: document.getElementById('audio-icon'),
  btnMenuBack: document.getElementById('btn-menu-back'),

  // Overlays
  startOverlay: document.getElementById('start-overlay'),
  btnPlay: document.getElementById('btn-play'),
  btnPlayLabel: document.getElementById('btn-play-label'),
  levelGrid10: document.getElementById('level-grid-10'),

  levelCompleteModal: document.getElementById('level-complete-modal'),
  clearLevelText: document.getElementById('clear-level-text'),
  statTime: document.getElementById('stat-time'),
  statCombo: document.getElementById('stat-combo'),
  btnNextLevel: document.getElementById('btn-next-level'),
  btnNextText: document.getElementById('btn-next-text'),

  gameoverModal: document.getElementById('gameover-modal'),
  failTitle: document.getElementById('fail-title'),
  failDesc: document.getElementById('fail-desc'),
  statBestHeight: document.getElementById('stat-best-height'),
  btnRetry: document.getElementById('btn-retry')
};

/* ==========================================================================
   5. THREE.JS SCENE, SKY GRADIENT & LIGHTING
   ========================================================================== */
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  CONFIG.CAMERA_FOV,
  window.innerWidth / window.innerHeight,
  0.1,
  450
);

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  DOM.container.appendChild(renderer.domElement);
} catch (e) {
  console.error('WebGL Init error:', e);
}

// Sky Gradient Sphere Mesh
function createSkyMesh(topHex, bottomHex) {
  const canvas = document.createElement('canvas');
  canvas.width = 16;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#' + topHex.toString(16).padStart(6, '0'));
  grad.addColorStop(1, '#' + bottomHex.toString(16).padStart(6, '0'));
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 16, 256);

  const texture = new THREE.CanvasTexture(canvas);
  const skyGeo = new THREE.SphereGeometry(220, 32, 16);
  const skyMat = new THREE.MeshBasicMaterial({
    map: texture,
    side: THREE.BackSide,
    depthWrite: false
  });
  return new THREE.Mesh(skyGeo, skyMat);
}

let skyMesh = createSkyMesh(LEVEL_CAMPAIGN[0].skyTop, LEVEL_CAMPAIGN[0].skyBottom);
scene.add(skyMesh);

function updateSkyGradient(levelConfig) {
  scene.remove(skyMesh);
  skyMesh.geometry.dispose();
  skyMesh.material.map.dispose();
  skyMesh.material.dispose();
  skyMesh = createSkyMesh(levelConfig.skyTop, levelConfig.skyBottom);
  scene.add(skyMesh);
}

// Vibrant Lighting Setup
const hemiLight = new THREE.HemisphereLight(0xffffff, 0x94a3b8, 1.3);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight(0xffffff, 1.7);
sunLight.position.set(28, 50, 28);
scene.add(sunLight);

const fillLight = new THREE.DirectionalLight(0xffffff, 0.65);
fillLight.position.set(-25, 25, -25);
scene.add(fillLight);

/* ==========================================================================
   6. CENTRAL MATTE PILLAR
   ========================================================================== */
const towerGroup = new THREE.Group();
scene.add(towerGroup);

const towerGeo = new THREE.CylinderGeometry(CONFIG.TOWER_RADIUS, CONFIG.TOWER_RADIUS, 240, 48);
const towerMat = new THREE.MeshStandardMaterial({
  color: 0xf8fafc,
  roughness: 0.35,
  metalness: 0.05
});
const towerMesh = new THREE.Mesh(towerGeo, towerMat);
towerMesh.position.y = 110;
towerGroup.add(towerMesh);

/* ==========================================================================
   7. RISING LAVA / VOID WAVE
   ========================================================================== */
const lavaGroup = new THREE.Group();
scene.add(lavaGroup);

const lavaGeo = new THREE.CylinderGeometry(20, 20, 8, 36);
const lavaMat = new THREE.MeshStandardMaterial({
  color: 0xff3b30,
  emissive: 0xd32f2f,
  emissiveIntensity: 0.85,
  roughness: 0.3
});
const lavaMesh = new THREE.Mesh(lavaGeo, lavaMat);
lavaMesh.position.y = -4;
lavaGroup.add(lavaMesh);

const lavaLight = new THREE.PointLight(0xff3b30, 3.5, 25, 2);
lavaGroup.add(lavaLight);

let lavaY = -25.0;

/* ==========================================================================
   8. GLOSSY BALL PLAYER, SHADOW & PAINT SPLASH RING
   ========================================================================== */
const playerGroup = new THREE.Group();
playerGroup.renderOrder = 2; // Always render player in front
scene.add(playerGroup);

const ballGeo = new THREE.SphereGeometry(CONFIG.BALL_RADIUS, 32, 32);
const ballMat = new THREE.MeshPhysicalMaterial({
  color: 0xffffff,
  emissive: 0x38bdf8,
  emissiveIntensity: 0.45,
  roughness: 0.12,
  metalness: 0.1,
  clearcoat: 1.0,
  clearcoatRoughness: 0.1
});
const ballMesh = new THREE.Mesh(ballGeo, ballMat);
ballMesh.renderOrder = 2;
playerGroup.add(ballMesh);

// Snapped Drop Shadow Disc directly beneath ball
const shadowGeo = new THREE.CircleGeometry(0.52, 32);
const shadowMat = new THREE.MeshBasicMaterial({
  color: 0x0f172a,
  transparent: true,
  opacity: 0.32,
  depthWrite: false
});
const dropShadow = new THREE.Mesh(shadowGeo, shadowMat);
dropShadow.rotation.x = -Math.PI / 2;
scene.add(dropShadow);

// Paint-Splash Ring Decal
const splashGeo = new THREE.RingGeometry(0.28, 0.62, 32);
const splashMat = new THREE.MeshBasicMaterial({
  color: 0x38bdf8,
  side: THREE.DoubleSide,
  transparent: true,
  opacity: 0.0,
  depthWrite: false
});
const splashRing = new THREE.Mesh(splashGeo, splashMat);
splashRing.rotation.x = -Math.PI / 2;
scene.add(splashRing);

// Kinetic Charge Ring — subtle amber arc around the ball while diving/charging
const chargeRingGeo = new THREE.RingGeometry(CONFIG.BALL_RADIUS * 1.05, CONFIG.BALL_RADIUS * 1.45, 64);
const chargeRingMat = new THREE.MeshBasicMaterial({
  color: 0xfacc15,
  side: THREE.DoubleSide,
  transparent: true,
  opacity: 0.0,
  depthWrite: false
});
const chargeRing = new THREE.Mesh(chargeRingGeo, chargeRingMat);
chargeRing.rotation.x = -Math.PI / 2;
chargeRing.position.y = CONFIG.BALL_RADIUS + 0.03;
playerGroup.add(chargeRing);

let splashLife = 0.0;

function triggerPaintSplash(position, colorHex) {
  splashRing.position.copy(position);
  splashRing.position.y += 0.02;
  splashRing.material.color.setHex(colorHex);
  splashRing.scale.set(0.65, 0.65, 0.65);
  splashMat.opacity = 0.95;
  splashLife = 1.0;
}

// Tapered Ribbon Trail
const TRAIL_COUNT = 12;
const trailHistory = [];
const trailSpheres = [];
const trailMat = new THREE.MeshBasicMaterial({
  color: 0x38bdf8,
  transparent: true,
  opacity: 0.4
});
for (let i = 0; i < TRAIL_COUNT; i++) {
  const t = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 12), trailMat.clone());
  t.visible = false;
  t.renderOrder = 2;
  scene.add(t);
  trailSpheres.push(t);
}

function updateTrail(pos, isCharged) {
  trailHistory.unshift(pos.clone());
  if (trailHistory.length > TRAIL_COUNT) trailHistory.pop();

  for (let i = 0; i < trailSpheres.length; i++) {
    if (i < trailHistory.length) {
      trailSpheres[i].position.copy(trailHistory[i]);
      trailSpheres[i].visible = true;
      const progress = 1.0 - (i / TRAIL_COUNT);
      trailSpheres[i].scale.setScalar(progress * 0.9);
      trailSpheres[i].material.color.setHex(isCharged ? 0xfacc15 : 0x38bdf8);
    } else {
      trailSpheres[i].visible = false;
    }
  }
}

/* ==========================================================================
   9. CLEAN GLOSSY SOLID PLATFORMS & PHASING BLUE PLATFORMS
   ========================================================================== */
export const PAD_TYPE = {
  SAFE: 'safe',         // Blue SOLID 3D platform (Can phase in/out dynamically)
  HAZARD: 'hazard',     // Bright Coral-Red danger pad
  SUPER: 'super'        // Bright Gold SOLID super-bounce pad
};

/**
 * Creates clean, glossy curved step platform cleanly wrapping the pillar.
 * Uses exact startAngle and arcAngle with smooth shading (zero bevel lines).
 */
function createCurvedPlatform(innerR, outerR, height, startAngle, arcAngle, material) {
  const shape = new THREE.Shape();
  const segments = 32;
  for (let i = 0; i <= segments; i++) {
    const a = startAngle + (i / segments) * arcAngle;
    const x = Math.cos(a) * outerR;
    const y = Math.sin(a) * outerR;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  for (let i = segments; i >= 0; i--) {
    const a = startAngle + (i / segments) * arcAngle;
    const x = Math.cos(a) * innerR;
    const y = Math.sin(a) * innerR;
    shape.lineTo(x, y);
  }
  shape.closePath();

  // Clean, flat bevel-free extrusion matching screenshot 2
  const extrudeSettings = {
    depth: height,
    bevelEnabled: false,
    steps: 1
  };

  const geom = new THREE.ExtrudeGeometry(shape, extrudeSettings);
  geom.rotateX(Math.PI / 2); // Depth extends vertically along Y

  const mesh = new THREE.Mesh(geom, material);
  return mesh;
}

let platforms = [];
const apexPortalGroup = new THREE.Group();
scene.add(apexPortalGroup);

// Tracks the exact world-Y of the golden finish ring for the height-based trigger
let finishRingY = 999;

/**
 * Builds the 10-level campaign world
 */
function buildLevel(levelIndex) {
  const lvlConfig = LEVEL_CAMPAIGN[levelIndex];

  updateSkyGradient(lvlConfig);

  platforms.forEach(p => {
    scene.remove(p.mesh);
    if (p.mesh.material && p.mesh.material.dispose) {
      p.mesh.material.dispose();
    }
  });
  platforms = [];

  while (apexPortalGroup.children.length > 0) {
    apexPortalGroup.remove(apexPortalGroup.children[0]);
  }

  // 1. BASE FLOOR AT Y = 0 (Full 360-degree ring safety net)
  const baseFloorMat = new THREE.MeshPhysicalMaterial({
    color: lvlConfig.safeColor,
    roughness: 0.15,
    metalness: 0.05,
    clearcoat: 0.8,
    clearcoatRoughness: 0.1
  });

  const baseFloorPad = createCurvedPlatform(
    CONFIG.PLATFORM_INNER_R,
    CONFIG.PLATFORM_OUTER_R + 0.5,
    CONFIG.PAD_HEIGHT,
    0,
    Math.PI * 2,
    baseFloorMat
  );
  baseFloorPad.position.y = 0;
  scene.add(baseFloorPad);
  platforms.push({
    mesh: baseFloorPad,
    y: 0,
    startAngle: 0,
    arcAngle: Math.PI * 2,
    type: PAD_TYPE.SAFE,
    isPhasing: false,
    isSolid: true,
    isMoving: false,
    intact: true,
    isBaseFloor: true
  });

  let currentAngle = 0.0;
  let currentY = CONFIG.PLATFORM_SPACING;
  let prevWasHazard = false;   // Prevent consecutive red hazard platforms

  // 2. Build Curved Platforms up to apexHeight
  // Stop 2.2u below the apex so the finish ring sits just above the top platform,
  // and a normal bounce (5.2m) always clears it on all 10 levels
  while (currentY < lvlConfig.apexHeight - 2.2) {
    const angleStep = (0.75 + Math.random() * 0.5) * (Math.random() < 0.5 ? 1 : -1);
    currentAngle += angleStep;

    let type = PAD_TYPE.SAFE;
    // Never spawn two red hazard platforms in a row — always give a safe landing between traps
    if (prevWasHazard) {
      type = PAD_TYPE.SAFE; // forced safe after a hazard
    } else {
      const roll = Math.random();
      if (roll < lvlConfig.superChance) {
        type = PAD_TYPE.SUPER;   // Solid golden super bounce pad
      } else if (lvlConfig.hasHazards && currentY > 8 && Math.random() < lvlConfig.hazardChance) {
        type = PAD_TYPE.HAZARD;  // Red hazard pad
      }
    }

    const arcAngle = (type === PAD_TYPE.SUPER) ? (lvlConfig.arcSize * 0.85) : lvlConfig.arcSize;
    const startAngle = normalizeAngle(currentAngle - arcAngle / 2);

    // Dynamic Phasing Blue Platform Selection
    // Rules: only SAFE pads can phase, never two consecutive phasers,
    // target ratio clamped to [0.35, 0.50] for visible gameplay variety.
    const effectivePhaseRatio = Math.min(0.50, Math.max(0.35, lvlConfig.phaseRatio));
    const prevWasPhasing = platforms.length > 0 && platforms[platforms.length - 1].isPhasing;
    const isPhasing = (type === PAD_TYPE.SAFE) && !prevWasPhasing && (Math.random() < effectivePhaseRatio);

    // Each platform gets an independent, clean glossy material instance
    let padMat;
    if (type === PAD_TYPE.SUPER) {
      padMat = new THREE.MeshPhysicalMaterial({
        color: lvlConfig.goldColor,
        emissive: 0xeab308,
        emissiveIntensity: 0.45,
        roughness: 0.15,
        clearcoat: 0.8
      });
    } else if (type === PAD_TYPE.HAZARD) {
      padMat = new THREE.MeshStandardMaterial({
        color: 0xf43f5e,
        emissive: 0xbe123c,
        emissiveIntensity: 0.4,
        roughness: 0.25
      });
    } else {
      // All blue platforms — solid, unified bright sky-blue (#0ea5e9) regardless of level theme
      padMat = new THREE.MeshPhysicalMaterial({
        color: 0x0ea5e9,       // unified sky-blue — no dark-blue mismatches
        roughness: 0.15,
        metalness: 0.05,
        clearcoat: 0.85,
        clearcoatRoughness: 0.1,
        transparent: true,     // needed for phasing blink to work smoothly
        opacity: 1.0
      });
    }

    const padMesh = createCurvedPlatform(
      CONFIG.PLATFORM_INNER_R,
      CONFIG.PLATFORM_OUTER_R,
      CONFIG.PAD_HEIGHT,
      startAngle,
      arcAngle,
      padMat
    );

    padMesh.position.y = currentY;
    scene.add(padMesh);

    const isMoving = lvlConfig.hasMovingPads && Math.random() < 0.40;

    platforms.push({
      mesh: padMesh,
      material: padMat,
      y: currentY,
      startAngle: startAngle,
      baseStartAngle: startAngle,
      arcAngle: arcAngle,
      type: type,
      isPhasing: isPhasing,
      phaseOffset: Math.random() * 5.0, // Staggered independent phase cycle
      phaseVisible: true,               // Current live collision state
      isSolid: true,
      isMoving: isMoving,
      moveSpeed: (lvlConfig.movingSpeed || 1.0) * (0.8 + Math.random() * 0.4),
      moveRange: 0.45 + Math.random() * 0.3,
      movePhase: Math.random() * Math.PI * 2,
      intact: true,
      isBaseFloor: false
    });

    // Balance: when a red hazard spawns, always place a companion safe
    // blue/yellow platform on the opposite side of the tower so the player
    // always has a fair landing option next to the trap.
    if (type === PAD_TYPE.HAZARD) {
      const companionStart = normalizeAngle(currentAngle + Math.PI - lvlConfig.arcSize / 2);
      const companionMat = new THREE.MeshPhysicalMaterial({
        color: 0x0ea5e9, // unified sky-blue safe companion
        roughness: 0.15,
        metalness: 0.05,
        clearcoat: 0.85,
        clearcoatRoughness: 0.1,
        transparent: true,
        opacity: 1.0
      });
      const companionMesh = createCurvedPlatform(
        CONFIG.PLATFORM_INNER_R,
        CONFIG.PLATFORM_OUTER_R,
        CONFIG.PAD_HEIGHT,
        companionStart,
        lvlConfig.arcSize,
        companionMat
      );
      companionMesh.position.y = currentY;
      scene.add(companionMesh);
      platforms.push({
        mesh: companionMesh,
        material: companionMat,
        y: currentY,
        startAngle: companionStart,
        baseStartAngle: companionStart,
        arcAngle: lvlConfig.arcSize,
        type: PAD_TYPE.SAFE,
        isPhasing: false,
        phaseOffset: 0,
        phaseVisible: true,
        isSolid: true,
        isMoving: false,
        moveSpeed: 0,
        moveRange: 0,
        movePhase: 0,
        intact: true,
        isBaseFloor: false,
        isHazardCompanion: true
      });
    }

    // Track hazard state so the next tier can't be another consecutive red trap
    prevWasHazard = (type === PAD_TYPE.HAZARD);

    currentY += CONFIG.PLATFORM_SPACING; // Exact 2.8m vertical spacing
  }

  // 3. Glowing Apex Crown Portal at top
  // Store finish ring Y so the update loop can trigger level-complete on approach
  finishRingY = lvlConfig.apexHeight;
  apexPortalGroup.position.set(0, lvlConfig.apexHeight, 0);

  const portalRing = new THREE.Mesh(
    new THREE.TorusGeometry(3.5, 0.24, 16, 48),
    new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      emissive: 0xeab308,
      emissiveIntensity: 0.7,
      roughness: 0.2
    })
  );
  portalRing.rotation.x = Math.PI / 2;
  apexPortalGroup.add(portalRing);

  // Victory landing pad
  const apexPadMat = new THREE.MeshPhysicalMaterial({
    color: lvlConfig.goldColor,
    emissive: 0xeab308,
    emissiveIntensity: 0.5,
    roughness: 0.15,
    clearcoat: 0.8
  });
  const apexPad = createCurvedPlatform(
    CONFIG.PLATFORM_INNER_R,
    CONFIG.PLATFORM_OUTER_R + 0.6,
    CONFIG.PAD_HEIGHT + 0.1,
    0,
    Math.PI * 2,
    apexPadMat
  );
  apexPad.position.y = lvlConfig.apexHeight;
  apexPortalGroup.add(apexPad);

  platforms.push({
    mesh: apexPad,
    material: apexPadMat,
    y: lvlConfig.apexHeight,
    startAngle: 0,
    arcAngle: Math.PI * 2,
    type: PAD_TYPE.SUPER,
    isPhasing: false,
    isSolid: true,
    isMoving: false,
    intact: true,
    isPortalPad: true
  });
}

/* ==========================================================================
   10. PARTICLES
   ========================================================================== */
const particles = [];
const shardGeo = new THREE.DodecahedronGeometry(0.12, 0);

function spawnBounceBackBurst(position) {
  const mat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
  for (let i = 0; i < 30; i++) {
    const shard = new THREE.Mesh(shardGeo, mat);
    shard.position.copy(position);

    const theta = Math.random() * Math.PI * 2;
    const speed = 4.0 + Math.random() * 6.5;

    const vel = new THREE.Vector3(
      Math.cos(theta) * speed,
      (Math.random() * 0.8 + 0.4) * speed * 1.6,
      Math.sin(theta) * speed
    );

    scene.add(shard);
    particles.push({ mesh: shard, vel, life: 1.2, decay: 1.8 + Math.random() });
  }
}

function updateParticles(dt) {
  for (let i = particles.length - 1; i >= 0; i--) {
    const pt = particles[i];
    pt.mesh.position.addScaledVector(pt.vel, dt);
    pt.vel.y -= 18.0 * dt;
    pt.life -= pt.decay * dt;
    pt.mesh.scale.setScalar(Math.max(0.001, pt.life));

    if (pt.life <= 0) {
      scene.remove(pt.mesh);
      particles.splice(i, 1);
    }
  }
}

/* ==========================================================================
   11. GAME STATE & HYPER-CASUAL CONTROLS
   ========================================================================== */
const STATE = {
  MENU: 0,
  PLAYING: 1,
  COMPLETE: 2,
  GAMEOVER: 3
};

let currentLevelIdx = 0;
let gameState = STATE.MENU;

let playerAngle = 0.0;
let playerAngularVel = 0.0;
let playerY = 1.0;
let prevPlayerY = 1.0;
let playerVerticalVel = 0.0;

let bounceCharge = 0.0;
let comboMultiplier = 1.0;
let sessionStartTime = 0;
let highestY = 0.0;

let squashTime = 0.0;
let cameraShake = 0.0;

const keys = { left: false, right: false, dive: false };

// Touch & Mouse Drag to Orbit Tower
let isDragging = false;
let previousMouseX = 0;

window.addEventListener('pointerdown', (e) => {
  if (e.target.closest('button')) return;
  if (e.button === 2) {
    keys.dive = true;
    sound.init();
    return;
  }
  isDragging = true;
  previousMouseX = e.clientX;
});

window.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  const deltaX = e.clientX - previousMouseX;
  previousMouseX = e.clientX;
  playerAngularVel -= deltaX * 0.008;
});

window.addEventListener('pointerup', (e) => {
  if (e.button === 2) keys.dive = false;
  isDragging = false;
});
window.addEventListener('pointercancel', () => { isDragging = false; });
window.addEventListener('contextmenu', (e) => { e.preventDefault(); });

// Keyboard controls
window.addEventListener('keydown', (e) => {
  if (e.code === 'KeyA' || e.code === 'ArrowLeft') keys.left = true;
  if (e.code === 'KeyD' || e.code === 'ArrowRight') keys.right = true;
  if (e.code === 'Space' || e.code === 'KeyS' || e.code === 'ArrowDown') {
    keys.dive = true;
    sound.init();
    e.preventDefault();
  }
});

window.addEventListener('keyup', (e) => {
  if (e.code === 'KeyA' || e.code === 'ArrowLeft') keys.left = false;
  if (e.code === 'KeyD' || e.code === 'ArrowRight') keys.right = false;
  if (e.code === 'Space' || e.code === 'KeyS' || e.code === 'ArrowDown') {
    keys.dive = false;
  }
});

// Audio Toggle Button
DOM.btnAudio.addEventListener('click', () => {
  sound.init();
  const muted = sound.toggleMute();
  DOM.audioIcon.innerText = muted ? '🔇' : '🔊';
});

// Menu Back Button
DOM.btnMenuBack.addEventListener('click', () => {
  gameState = STATE.MENU;
  DOM.hud.classList.add('hidden');
  DOM.levelCompleteModal.classList.add('hidden');
  DOM.gameoverModal.classList.add('hidden');
  DOM.startOverlay.classList.remove('hidden');
  renderLevelGrid();
});

// Render 10-Level Select Grid
function renderLevelGrid() {
  const unlocked = getUnlockedLevel();
  DOM.levelGrid10.innerHTML = '';

  LEVEL_CAMPAIGN.forEach((lvl, idx) => {
    const card = document.createElement('button');
    const isLocked = lvl.id > unlocked;
    card.className = `lvl-card-10 tier-${lvl.tier} ${idx === currentLevelIdx ? 'active' : ''} ${isLocked ? 'locked' : ''}`;
    card.innerHTML = `
      <span class="lvl-num">${lvl.id}</span>
      <span class="lvl-ht">${lvl.apexHeight}m</span>
    `;

    if (!isLocked) {
      card.addEventListener('click', () => {
        currentLevelIdx = idx;
        renderLevelGrid();
        DOM.btnPlayLabel.innerText = `PLAY LEVEL ${lvl.id}`;
        buildLevel(idx);
      });
    }

    DOM.levelGrid10.appendChild(card);
  });

  DOM.btnPlayLabel.innerText = `PLAY LEVEL ${LEVEL_CAMPAIGN[currentLevelIdx].id}`;
}

DOM.btnPlay.addEventListener('click', () => {
  sound.init();
  startLevel(currentLevelIdx);
});

DOM.btnRetry.addEventListener('click', () => {
  sound.init();
  startLevel(currentLevelIdx);
});

DOM.btnNextLevel.addEventListener('click', () => {
  sound.init();
  const nextLvl = (currentLevelIdx + 1) % LEVEL_CAMPAIGN.length;
  currentLevelIdx = nextLvl;
  startLevel(nextLvl);
});

function showBounceBackPopup() {
  if (!DOM.bounceBackPopup) return;
  DOM.bounceBackPopup.classList.remove('hidden');
  DOM.bounceBackPopup.style.animation = 'none';
  void DOM.bounceBackPopup.offsetWidth;
  DOM.bounceBackPopup.style.animation = 'bounceBackPop 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards';
}

function startLevel(index) {
  currentLevelIdx = index;
  const lvlConfig = LEVEL_CAMPAIGN[index];

  buildLevel(index);

  playerAngle = 0.0;
  playerAngularVel = 0.0;
  playerY = CONFIG.PAD_HEIGHT / 2 + CONFIG.BALL_RADIUS;
  prevPlayerY = playerY;
  playerVerticalVel = CONFIG.NORMAL_BOUNCE_SPEED;

  // Snap the camera immediately to its proper angled gameplay offset
  // (playerY + CAMERA_HEIGHT_OFFSET, at CAMERA_DISTANCE from the tower)
  // so the very first frame is never a top-down view — no black-circle
  // flash on a fresh start, retry, or level transition.
  camera.position.x = Math.cos(playerAngle) * CONFIG.CAMERA_DISTANCE;
  camera.position.z = Math.sin(playerAngle) * CONFIG.CAMERA_DISTANCE;
  camera.position.y = playerY + CONFIG.CAMERA_HEIGHT_OFFSET;
  camera.lookAt(0, playerY + CONFIG.CAMERA_LOOK_OFFSET, 0);

  bounceCharge = 0.0;
  comboMultiplier = 1.0;
  highestY = playerY;
  lavaY = -25.0;
  lavaGroup.visible = false;
  sessionStartTime = performance.now();

  // Update HUD
  DOM.hudTierTag.innerText = lvlConfig.tier.toUpperCase();
  DOM.hudTierTag.className = `tier-tag-pill ${lvlConfig.tier}`;
  DOM.hudCurLevel.innerText = `${lvlConfig.id}`;
  DOM.hudNextLevel.innerText = `${lvlConfig.id < 10 ? lvlConfig.id + 1 : '★'}`;
  DOM.progressFill.style.width = '0%';
  DOM.progressBall.style.left = '0%';

  DOM.startOverlay.classList.add('hidden');
  DOM.hud.classList.remove('hidden');
  DOM.levelCompleteModal.classList.add('hidden');
  DOM.gameoverModal.classList.add('hidden');

  gameState = STATE.PLAYING;
}

function handleLevelComplete() {
  if (gameState === STATE.COMPLETE) return; // Guard: prevent double-fire
  gameState = STATE.COMPLETE;
  sound.playLevelClear();

  // Save unlock progress for next level
  saveUnlockedLevel(LEVEL_CAMPAIGN[currentLevelIdx].id + 1);

  const elapsed = (performance.now() - sessionStartTime) / 1000;
  const mins = Math.floor(elapsed / 60);
  const secs = Math.floor(elapsed % 60);

  const isLastLevel = currentLevelIdx === LEVEL_CAMPAIGN.length - 1;

  if (isLastLevel) {
    // Final boss level beaten — champion screen
    DOM.clearLevelText.innerText = '🏆 YOU WIN! CHAMPION!';
    DOM.statTime.innerText = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    DOM.statCombo.innerText = `x${comboMultiplier.toFixed(1)}`;
    DOM.btnNextText.innerText = 'PLAY AGAIN';
  } else {
    DOM.clearLevelText.innerText = `Level ${LEVEL_CAMPAIGN[currentLevelIdx].id} — ${LEVEL_CAMPAIGN[currentLevelIdx].name} Conquered!`;
    DOM.statTime.innerText = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    DOM.statCombo.innerText = `x${comboMultiplier.toFixed(1)}`;
    DOM.btnNextText.innerText = `NEXT: LEVEL ${LEVEL_CAMPAIGN[currentLevelIdx + 1].id}`;
  }

  DOM.levelCompleteModal.classList.remove('hidden');
}

function handleGameOver(title = 'DIED', desc = `Max Height: ${Math.floor(highestY)}m`) {
  gameState = STATE.GAMEOVER;
  sound.playGameOver();

  DOM.failTitle.innerText = title;
  DOM.failDesc.innerText = desc;
  DOM.statBestHeight.innerText = `${Math.floor(highestY)}m`;

  DOM.gameoverModal.classList.remove('hidden');
}

/* ==========================================================================
   12. MAIN ENGINE ANIMATION LOOP
   ========================================================================== */
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);

  const dt = Math.min(clock.getDelta(), 0.05);
  const time = clock.getElapsedTime();

  // Idle portal ring spin
  if (apexPortalGroup.children.length > 0) {
    apexPortalGroup.children[0].rotation.z += 0.02;
  }

  // Paint Splash fade out
  if (splashLife > 0) {
    splashLife -= dt * 2.8;
    splashRing.scale.addScalar(dt * 0.8);
    splashMat.opacity = Math.max(0, splashLife);
  }

  const lvlConfig = LEVEL_CAMPAIGN[currentLevelIdx];

  // ----------------------------------------------------
  // DYNAMIC PHASING / BLINKING PLATFORMS UPDATE
  // Cycle: VISIBLE (2.2s) -> WARNING blink (0.5s) -> INVISIBLE (1.6s) -> repeat
  // Total cycle = 4.3s
  // During INVISIBLE: mesh.visible=false, isSolid=false — zero rendering artifacts.
  // ----------------------------------------------------
  const PHASE_CYCLE_TOTAL = 4.3;
  const T_VISIBLE_END = 2.2;
  const T_WARNING_END = 2.7;

  platforms.forEach(p => {
    if (!p.isPhasing) return;
    const cycleTime = (time + p.phaseOffset) % PHASE_CYCLE_TOTAL;

    if (cycleTime < T_VISIBLE_END) {
      // State 1: Fully opaque, fully solid — no transparency at all
      p.mesh.visible = true;
      p.material.transparent = false;
      p.material.opacity = 1.0;
      p.isSolid = true;
      p.phaseVisible = true;
    } else if (cycleTime < T_WARNING_END) {
      // State 2: Warning blink — fast pulse 0.35 <-> 0.95 so player can see it's fading
      const t = (cycleTime - T_VISIBLE_END) / (T_WARNING_END - T_VISIBLE_END);
      const pulse = Math.sin(t * Math.PI * 5); // ~2.5 fast blinks
      p.mesh.visible = true;
      p.material.transparent = true;
      p.material.opacity = 0.625 + pulse * 0.325; // range 0.30 – 0.95
      p.isSolid = true;      // Still solid during warning
      p.phaseVisible = true;
    } else {
      // State 3: Completely invisible — NO ghost outline, NO collision, NO shadow
      p.mesh.visible = false;
      p.material.transparent = true;
      p.material.opacity = 0.0;
      p.isSolid = false;
      p.phaseVisible = false;
    }
  });

  if (gameState === STATE.PLAYING || gameState === STATE.MENU) {
    const ballRadius = CONFIG.BALL_RADIUS;
    const halfPad = CONFIG.PAD_HEIGHT / 2;

    // ====================================================
    // STEP 1: VERTICAL KINEMATICS (move first)
    // ====================================================
    const isDiving = keys.dive && playerVerticalVel <= 2.0;

    if (DOM.diveHint) {
      if (isDiving) DOM.diveHint.classList.add('active');
      else DOM.diveHint.classList.remove('active');
    }

    const currentGravity = isDiving ? CONFIG.DIVE_GRAVITY : CONFIG.BASE_GRAVITY;
    playerVerticalVel += currentGravity * dt;

    const termSpeed = isDiving ? CONFIG.DIVE_TERMINAL_VELOCITY : CONFIG.TERMINAL_VELOCITY;
    playerVerticalVel = Math.max(termSpeed, playerVerticalVel);

    // Save previous Y for swept continuous collision
    prevPlayerY = playerY;
    playerY += playerVerticalVel * dt;

    // Fast-falling or plunging downwards rapidly builds Bounce Back charge
    if (playerVerticalVel < 0) {
      const chargeRate = isDiving ? 85.0 : 25.0;
      bounceCharge = Math.min(100.0, bounceCharge + chargeRate * dt);
    }

    // Update highestY
    if (playerY > highestY) {
      highestY = playerY;
    }

    // Kinetic Charge Ring — glows amber-to-gold as Bounce Back charge builds
    const chargePct = bounceCharge / 100.0;
    if (isDiving && bounceCharge > 5.0) {
      chargeRingMat.opacity = 0.25 + chargePct * 0.55;
      chargeRingMat.color.setHSL(0.13 + chargePct * 0.08, 1.0, 0.55 + chargePct * 0.25);
      chargeRing.visible = true;
      chargeRing.scale.setScalar(1.0 + chargePct * 0.4);
    } else {
      chargeRingMat.opacity = 0.0;
      chargeRing.visible = false;
    }

    // ----------------------------------------------------
    // FINISH RING HEIGHT TRIGGER — fires as soon as ball
    // reaches the golden ring (generous 2.5u window so even
    // a normal bounce from the last platform always triggers
    // across all 10 levels, regardless of apexHeight).
    // ----------------------------------------------------
    if (gameState === STATE.PLAYING && playerY + CONFIG.BALL_RADIUS >= finishRingY - 0.7) {
      handleLevelComplete();
      return;
    }

    // ----------------------------------------------------
    // C. "DIED" CHECK: FALLING TOO FAR (>16m) BELOW HIGHEST Y
    // ----------------------------------------------------
    if (gameState === STATE.PLAYING) {
      // Free-fall death distance: 16m continuously without catching a platform
      if (highestY > 10.0 && (highestY - playerY) >= CONFIG.MAX_FALL_DISTANCE) {
        handleGameOver('DIED', `Fell ${Math.floor(highestY - playerY)}m without landing!`);
        return;
      }
    }

    // Squash & Stretch Juice
    if (squashTime > 0) {
      squashTime -= dt * 7.0;
      const squashVal = Math.sin(squashTime * Math.PI) * 0.35;
      ballMesh.scale.set(1.0 + squashVal, 1.0 - squashVal, 1.0 + squashVal);
    } else {
      const stretch = 1.0 + Math.abs(playerVerticalVel) * 0.012;
      const squash = 1.0 / Math.sqrt(stretch);
      ballMesh.scale.set(squash, stretch, squash);
    }

    // Gloss color glow shift: Cool Ice-White to Solar Gold as charge builds
    const chargeRatio = bounceCharge / 100.0;
    const r = THREE.MathUtils.lerp(1.0, 0.98, chargeRatio);
    const g = THREE.MathUtils.lerp(1.0, 0.80, chargeRatio);
    const b = THREE.MathUtils.lerp(1.0, 0.08, chargeRatio);
    ballMat.color.setRGB(r, g, b);
    ballMat.emissive.setRGB(r * 0.4, g * 0.32, b * 0.06);

    // ----------------------------------------------------
    // Step 2: Moving Platforms (Oscillation)
    // ----------------------------------------------------
    platforms.forEach(p => {
      if (p.isMoving && p.intact) {
        const offset = Math.sin(time * p.moveSpeed + p.movePhase) * p.moveRange;
        p.startAngle = normalizeAngle(p.baseStartAngle + offset);
        p.mesh.rotation.y = offset;
      }
    });

    // ----------------------------------------------------
    // Step 3: Vertical Collision (Top Landing & Head-Bonk)
    // Currently invisible/phased platforms have ZERO collision!
    // ----------------------------------------------------
    let nearestGroundSurfaceY = -999;

    for (let i = 0; i < platforms.length; i++) {
      const p = platforms[i];
      if (!p.intact) continue;

      const isOverPlatform = isAngleInArc(playerAngle, p.startAngle, p.arcAngle);
      const platformTopY = p.y + halfPad;
      const platformBottomY = p.y - halfPad;

      // Track platform top surface directly below ball for snapped drop shadow ONLY if platform is SOLID
      if (p.isSolid && (p.isBaseFloor || isOverPlatform) && platformTopY <= (playerY - ballRadius * 0.3) && platformTopY > nearestGroundSurfaceY) {
        nearestGroundSurfaceY = platformTopY;
      }

      // INVISIBLE/PHASED-OUT PLATFORMS: ZERO COLLISION -> Ball passes straight through!
      if (!p.isSolid) {
        continue;
      }

      // SOLID PLATFORM COLLISION RESOLUTION:
      if (p.isBaseFloor || isOverPlatform) {
        // 1. BOTTOM HEAD BONK: Moving UPWARD (velocityY > 0)
        if (playerVerticalVel > 0) {
          const prevTop = prevPlayerY + ballRadius;
          const currentTop = playerY + ballRadius;

          if (prevTop <= platformBottomY + 0.15 && currentTop >= platformBottomY - 0.20) {
            playerY = platformBottomY - ballRadius;
            playerVerticalVel = -Math.abs(playerVerticalVel) * 0.4;
            cameraShake = 0.2;
            sound.playNormalBounce(0);
            break;
          }
        }

        // 2. TOP LANDING & BOUNCE: Moving DOWNWARD (velocityY <= 0)
        // Edge-bevel forgiveness: if ball is near a platform edge angularly
        // (within 0.15 rad) while falling, treat it as a top-surface bounce
        // rather than letting it snag on the side wall.
        if (playerVerticalVel <= 0) {
          const prevBottom = prevPlayerY - ballRadius;
          const currentBottom = playerY - ballRadius;

          // Check angular closeness to platform edges for bevel forgiveness
          const edgeStart = p.startAngle;
          const edgeEnd   = normalizeAngle(p.startAngle + p.arcAngle);
          const dStart = Math.abs(normalizeAngle(playerAngle - edgeStart + Math.PI) - Math.PI);
          const dEnd   = Math.abs(normalizeAngle(playerAngle - edgeEnd   + Math.PI) - Math.PI);
          const nearEdge = (dStart < 0.15 || dEnd < 0.15);

          // Wider snap window on edge corners (forgiveness), tight elsewhere
          const snapTolerance = nearEdge ? 0.35 : 0.15;

          if (prevBottom >= platformTopY - snapTolerance && currentBottom <= platformTopY + snapTolerance) {
            playerY = platformTopY + ballRadius; // exact snap — never sinks in
            squashTime = 1.0;

            // Reset fall death reference on any successful solid platform landing!
            highestY = playerY;

            // 1. Apex Portal Victory
            if (p.isPortalPad) {
              handleLevelComplete();
              return;
            }

            // 2. Coral Red Hazard Detonation
            if (p.type === PAD_TYPE.HAZARD && gameState === STATE.PLAYING) {
              handleGameOver('DIED', 'Landed directly on a red hazard zone');
              return;
            }

            // 3. TRUE "BOUNCE BACK" (BASE FLOOR REBOUND OR CHARGED PLUNGE)
            if (p.isBaseFloor || bounceCharge > 40.0) {
              sound.playOverdriveLaunch();
              cameraShake = 0.65;

              // Reaches 8.5m high (clearing 3+ platforms!)
              playerVerticalVel = CONFIG.SUPER_BOUNCE_SPEED;

              spawnBounceBackBurst(playerGroup.position);
              triggerPaintSplash(new THREE.Vector3(playerGroup.position.x, platformTopY, playerGroup.position.z), 0xfacc15);
              showBounceBackPopup();
              bounceCharge = 0.0;
              break;
            }

            // 4. Golden Super Bounce Pad
            if (p.type === PAD_TYPE.SUPER) {
              sound.playOverdriveLaunch();
              cameraShake = 0.55;
              playerVerticalVel = CONFIG.SUPER_BOUNCE_SPEED;
              triggerPaintSplash(new THREE.Vector3(playerGroup.position.x, platformTopY, playerGroup.position.z), 0xfacc15);
              bounceCharge = 0.0;
              break;
            }

            // 5. Standard Solid Blue Pad Bounce (Reaches 4.6m high)
            if (bounceCharge > 15.0) {
              sound.playSuperBounce(chargeRatio);
              cameraShake = 0.18 + chargeRatio * 0.25;
              playerVerticalVel = CONFIG.NORMAL_BOUNCE_SPEED + (chargeRatio * (CONFIG.SUPER_BOUNCE_SPEED - CONFIG.NORMAL_BOUNCE_SPEED));
            } else {
              sound.playNormalBounce(chargeRatio);
              playerVerticalVel = CONFIG.NORMAL_BOUNCE_SPEED;
            }

            triggerPaintSplash(new THREE.Vector3(playerGroup.position.x, platformTopY, playerGroup.position.z), lvlConfig.safeColor);
            bounceCharge = 0.0;
            break;
          }
        }
      }
    }

    // ====================================================
    // Step 4: Horizontal Angular Movement with Side-Edge Push-Out
    // If ball Y overlaps a platform's thickness band, push angle out to nearest edge
    // ====================================================
    let desiredVel = playerAngularVel;
    if (keys.left) desiredVel += CONFIG.ORBIT_ACCEL * dt;
    else if (keys.right) desiredVel -= CONFIG.ORBIT_ACCEL * dt;
    else desiredVel *= Math.pow(CONFIG.ORBIT_DAMPING, dt * 60);

    desiredVel = Math.max(-CONFIG.MAX_ORBIT_SPEED, Math.min(CONFIG.MAX_ORBIT_SPEED, desiredVel));

    const ballAngularRadius = CONFIG.BALL_RADIUS / CONFIG.ORBIT_RADIUS;
    let sidePushedOut = false;

    for (let i = 0; i < platforms.length; i++) {
      const p = platforms[i];
      if (!p.intact || !p.isSolid || p.isBaseFloor) continue;

      const platformTopY = p.y + halfPad;
      const platformBottomY = p.y - halfPad;

      // Vertical thickness band check: ball Y inside platform slab
      const bandBottom = platformBottomY - ballRadius * 0.7;
      const bandTop = platformTopY + ballRadius * 0.7;
      if (playerY < bandBottom || playerY > bandTop) continue;

      const inside = isAngleInArc(playerAngle, p.startAngle, p.arcAngle);
      if (!inside) continue;

      // Push to nearest angular edge: edge ± (ballAngularRadius + 0.02)
      const edgeStart = p.startAngle;
      const edgeEnd = normalizeAngle(p.startAngle + p.arcAngle);
      const dStart = Math.abs(normalizeAngle(playerAngle - edgeStart + Math.PI) - Math.PI);
      const dEnd = Math.abs(normalizeAngle(playerAngle - edgeEnd + Math.PI) - Math.PI);

      const pushDir = dStart < dEnd ? -1 : 1;
      const edgeAngle = dStart < dEnd ? edgeStart : edgeEnd;

      playerAngle = normalizeAngle(edgeAngle + pushDir * (ballAngularRadius + 0.02));

      // Zero out angular momentum pushing INTO the wall; allow momentum away from it
      if (pushDir * desiredVel > 0) {
        playerAngularVel = 0;
      } else {
        playerAngularVel = desiredVel;
      }

      sidePushedOut = true;
      break;
    }

    if (!sidePushedOut) {
      playerAngle = normalizeAngle(playerAngle + desiredVel * dt);
      playerAngularVel = desiredVel;
    }

    // ----------------------------------------------------
    // Step 5: Snapped Drop Shadow Positioning (SOLID PLATFORMS ONLY)
    // ----------------------------------------------------
    if (nearestGroundSurfaceY > -900) {
      dropShadow.visible = true;
      const lx = Math.cos(playerAngle) * CONFIG.ORBIT_RADIUS;
      const lz = Math.sin(playerAngle) * CONFIG.ORBIT_RADIUS;
      dropShadow.position.set(lx, nearestGroundSurfaceY + 0.02, lz);

      const distAbove = Math.max(0, (playerY - ballRadius) - nearestGroundSurfaceY);
      const sScale = Math.max(0.35, 1.0 - distAbove * 0.1);
      dropShadow.scale.set(sScale, sScale, sScale);
      shadowMat.opacity = Math.max(0.08, 0.35 - distAbove * 0.035);
    } else {
      dropShadow.visible = false;
    }

    // ----------------------------------------------------
    // Step 6: Rising Lava Logic (Levels with hasRisingLava === true)
    // ----------------------------------------------------
    if (gameState === STATE.PLAYING && lvlConfig.hasRisingLava) {
      if (playerY > 15.0) {
        lavaY += lvlConfig.lavaSpeed * dt;
        lavaGroup.position.y = lavaY;
        lavaGroup.visible = true;

        if (playerY <= (lavaY + 0.8)) {
          handleGameOver('DIED', 'The rising lava caught you from below');
        }
      } else {
        lavaGroup.position.y = -25.0;
      }
    } else {
      lavaGroup.visible = false;
    }

    // Update Progress & Score
    if (gameState === STATE.PLAYING) {
      const progressRatio = Math.max(0, Math.min(1, playerY / lvlConfig.apexHeight));
      const pct = (progressRatio * 100).toFixed(1);
      DOM.progressFill.style.width = `${pct}%`;
      DOM.progressBall.style.left = `${pct}%`;
      DOM.scoreVal.innerText = `${Math.max(0, Math.floor(playerY))}`;
    }
  }

  // Update Particles
  updateParticles(dt);

  // Position Player Ball at perfect orbit radius
  const px = Math.cos(playerAngle) * CONFIG.ORBIT_RADIUS;
  const pz = Math.sin(playerAngle) * CONFIG.ORBIT_RADIUS;
  playerGroup.position.set(px, playerY, pz);

  updateTrail(playerGroup.position, bounceCharge > 35.0 || playerVerticalVel > CONFIG.NORMAL_BOUNCE_SPEED * 1.15);

  // ----------------------------------------------------
  // H. Camera Follow
  // ----------------------------------------------------
  if (cameraShake > 0) {
    cameraShake = Math.max(0, cameraShake - dt * 2.2);
  }
  const shakeOffset = (Math.random() - 0.5) * cameraShake * 0.5;

  const camX = Math.cos(playerAngle) * CONFIG.CAMERA_DISTANCE + shakeOffset;
  const camZ = Math.sin(playerAngle) * CONFIG.CAMERA_DISTANCE;
  const targetCamY = playerY + CONFIG.CAMERA_HEIGHT_OFFSET + shakeOffset;

  camera.position.x = camX;
  camera.position.z = camZ;
  camera.position.y = THREE.MathUtils.lerp(camera.position.y || targetCamY, targetCamY, 0.14);
  camera.lookAt(0, playerY + CONFIG.CAMERA_LOOK_OFFSET, 0);

  renderer.render(scene, camera);
}

// Window resizing
window.addEventListener('resize', () => {
  if (!renderer || !camera) return;
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Initial Setup
renderLevelGrid();
animate();
