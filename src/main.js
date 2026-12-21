import '@fontsource/bungee/400.css';
import '@fontsource/lilita-one/400.css';
import '@fontsource-variable/outfit/wght.css';
import './styles.css';
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { createWorld } from './world.js';
import {
  BIKE_SPECS, RIVAL_DEFS, PATROL_DEFS, TIER_INFO,
  createBike, createRider, poseRider, updateBikeVisual,
} from './actors.js';
import {
  buildRoutes, createRoadGraph, closestAheadIndex, wrapAngle, forwardOf, rightOf,
  angleTo, hasLineOfSight, resolveCircleAABB, START, FENCE, PIER, WORLD,
  LANE_F, LANE_R, BACK_Z, STREETS, groundHeight, surfaceAt, isOnPierDeck, raySegmentAABB,
} from './roads.js';
import { Particles, Wrecks } from './fx.js';
import { AudioEngine } from './audio.js';

/* ================================================================== */
/*  DOM + small helpers                                                */
/* ================================================================== */

const $id = (id) => document.getElementById(id);
const els = {};
[
  'app', 'game-canvas', 'speedlines', 'vignette', 'grain', 'hud',
  'titleScreen', 'titleStart', 'titleStartHint', 'titleStartLabel', 'titleHow',
  'titleHowPanel', 'titleHowClose', 'titleSound', 'titleSoundLabel', 'titleRank',
  'titleBanked', 'titleBest', 'titleLifted',
  'brandCard', 'heatStars', 'heatStatus', 'evadeFill',
  'objectiveCard', 'objIcon', 'objEyebrow', 'objTitle', 'objSub',
  'bankValue', 'bestValue', 'bankRank', 'pauseBtn', 'goalFill', 'goalLabel',
  'worldTags', 'toasts', 'introCard', 'introKicker', 'introTitle', 'introSub',
  'bustWarning', 'bustFill', 'rideCard', 'rideKicker', 'rideName', 'ridePill',
  'boostRow', 'boostKey', 'boostBar', 'boostPct', 'radioChip', 'radioEq',
  'radioStation', 'radioTrack', 'radioHint', 'promptDock', 'mapCard',
  'minimap', 'speedValue', 'touchControls', 'touchKick', 'touchSnatch',
  'pauseScreen', 'bustedScreen', 'resumeX', 'pauseBank', 'pauseBest',
  'pauseLifted', 'pauseKicks', 'pauseRank', 'musicSlider', 'musicOut',
  'sfxSlider', 'sfxOut', 'muteToggle', 'touchToggle', 'pauseRadioTitle',
  'pauseRadioSub', 'resumeBtn', 'restartBtn', 'bustedCase', 'bustedQuip',
  'bustedBank', 'bustedBestFlag', 'bustedImpounded', 'bustedImpoundedName',
  'bustedLifted', 'bustedBest', 'bustedDistance', 'bustedKicks', 'bustedRank',
  'againBtn', 'fadeCurtain', 'loadingScreen', 'loadingCopy',
].forEach((id) => {
  els[id] = $id(id);
});
els.mapNorth = document.querySelector('.map-north');
els.pauseCard = document.querySelector('.pause-card');
els.pauseRadioSub = $id('pauseRadioSub');

const PI = Math.PI;
const V3 = THREE.Vector3;
const clamp = THREE.MathUtils.clamp;
const lerp = THREE.MathUtils.lerp;
const params = new URLSearchParams(window.location.search);
const LOW_Q = params.get('quality') === 'low';
const WEAK_DEVICE =
  LOW_Q ||
  (() => {
    try {
      return (navigator.hardwareConcurrency || 4) <= 4 || (navigator.deviceMemory || 4) <= 3;
    } catch (err) {
      return false;
    }
  })();
const BOOST_SEGMENTS = 12;
const GOAL = 15000;
const SAVE_KEY = 'pelican-vice-save-v1';
// Cinematic title-card staging on Pelican Pier, with the wheel behind Duke.
const HERO = {
  x: -24.2, z: -21.8, yaw: 0.2, lookBias: -0.34,
  camX: -25.3, camY: 2.4, camZ: -14.4,
  lookX: -26.35, lookY: 2.8, lookZ: -22.5,
};
const _v1 = new V3();
const _v2 = new V3();
const _v3 = new V3();
const _camDir = new V3();

const fmtMoney = (n) => `$${Math.round(n).toLocaleString('en-US')}`;
const signed = (n) => (n > 0 ? '+' : n < 0 ? '−' : '');
const fmtSigned = (n) => `${signed(n)}$${Math.abs(Math.round(n)).toLocaleString('en-US')}`;

const boostSegs = [];
for (let i = 0; i < BOOST_SEGMENTS; i++) {
  const seg = document.createElement('i');
  seg.className = 'boost-seg';
  els.boostBar.appendChild(seg);
  boostSegs.push(seg);
}
const rideStatEls = {};
document.querySelectorAll('[data-ride-stat]').forEach((el) => {
  rideStatEls[el.dataset.rideStat] = el;
});

const RANKS = [
  { min: 0, name: 'SUNBURNT ROOKIE', blurb: 'Everyone starts with sand in their feathers.' },
  { min: 1500, name: 'BOARDWALK BANDIT', blurb: 'The hot-dog carts know your name now.' },
  { min: 4000, name: 'CURB-SIDE MENACE', blurb: 'Parents cross the street when they see you.' },
  { min: 8000, name: 'PELICAN OF INTEREST', blurb: 'The mayor has mentioned you twice. Unprompted.' },
  { min: 15000, name: 'COAST KING', blurb: 'Big Tuna framed your beak. You’ve made it.' },
  { min: 28000, name: 'VICE BAY LEGEND', blurb: 'They’ll tell exaggerated stories about this shift forever.' },
];
function rankFor(amount) {
  let r = RANKS[0];
  for (const x of RANKS) if (amount >= x.min) r = x;
  return r;
}
function nextRank(amount) {
  return RANKS.find((r) => r.min > amount) || null;
}

const BUSTED_QUIPS = [
  'The patrol found your beak on camera. Honestly, it’s very photogenic.',
  'Your getaway had a flat tire. And no tires. You were riding a bicycle.',
  'Big Tuna does not accept collect calls from jail. He barely accepts cash.',
  'Witnesses describe the suspect as “tall, white, and extremely beak-forward.”',
  'Officer Plume says you “pedalled like a maniac and squawked like a goose.”',
  'You can’t outrun a police bicycle by riding directly into a wall. We checked.',
  'The cuffs barely fit around the wings. They made it work with zip ties.',
  'Somewhere, a pelican you kicked is laughing. He’s also pressing charges.',
];
const PATROL_BARKS = [
  'PULL OVER, HOTSHOT!',
  'BAY PATROL! KICK IT DOWN!',
  'YOU’RE BUSTED, BEAKMAN!',
  'STOP THAT BICYCLE!',
  'WE HAVE YOUR PLATE NUMBER!',
];

/* ================================================================== */
/*  Save data + global state                                           */
/* ================================================================== */

function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch (err) {
    return {};
  }
}

const saved = loadSave();
const careerDefaults = { bestShift: 0, totalBanked: 0, bikesLifted: 0, kicks: 0, bestBike: 0, bestWanted: 0, runs: 0 };
const career = Object.assign({}, careerDefaults, saved.career || {});
for (const k of Object.keys(careerDefaults)) {
  if (typeof career[k] !== 'number' || !Number.isFinite(career[k]) || career[k] < 0) career[k] = careerDefaults[k];
}
const settingsDefaults = { music: 0.56, sfx: 0.82, muted: false, touchMode: 'auto' };
const settings = Object.assign({}, settingsDefaults, saved.settings || {});
if (!['auto', 'on', 'off'].includes(settings.touchMode)) settings.touchMode = 'auto';
settings.music = clamp(Number(settings.music) || 0, 0, 1);
settings.sfx = clamp(Number(settings.sfx) || 0, 0, 1);

const audio = new AudioEngine();
audio.musicVol = settings.music;
audio.sfxVol = settings.sfx;
audio.muted = Boolean(settings.muted);

const G = {
  ready: false,
  mode: 'loading',
  touch: false,
  time: 0,
  lastNow: 0,
  viewW: window.innerWidth,
  viewH: window.innerHeight,
  career,
  settings,
  player: null,
  rivals: [],
  patrols: [],
  wanted: 0,
  wantedPeak: 0,
  spotted: false,
  evadeTimer: 0,
  evadeNeed: 3.8,
  bustMeter: 0,
  bustCop: null,
  targetSnatch: null,
  targetKick: null,
  fenceDist: 999,
  fenceIn: false,
  fenceNear: false,
  fenceCooldown: 0,
  fenceNagCooldown: 0,
  fenceBarkText: '',
  fenceBarkTimer: 0,
  hot: false,
  hotBikeId: null,
  hotName: '',
  hotValue: 0,
  shiftBank: 0,
  shiftLifted: 0,
  shiftKicks: 0,
  shiftDistance: 0,
  shiftDeliveries: 0,
  shiftEscapes: 0,
  shiftBestDelivered: 0,
  shiftNumber: 0,
  shiftFinalized: true,
  shiftStartBest: 0,
  newBestFlag: false,
  camYaw: START.yaw,
  camPos: new V3(),
  camLook: new V3(),
  camSnap: true,
  orbitAngle: 0,
  shake: 0,
  hitStop: 0,
  slowmo: 0,
  kickToastCooldown: 0,
  hintsTimer: 10,
  wallNag: 0,
  snatchNag: 0,
  boostEmptyNag: 0,
  sirenLevel: -1,
  introTimer: null,
  toasts: [],
  promptsSig: '__init__',
  objectiveSig: '__init__',
  fade: false,
  restarting: false,
  orbitBase: 0,
  bustedInfo: null,
  ui: {
    speed: -1, boostCount: -1, boostPct: -1, bank: -1, best: -1, rank: '', heat: -1,
    heatStatus: '', evade: -1, goal: -1, goalLabel: '', bust: -1, bustShow: null,
    rideKey: '', radioState: '', radioTrack: '',
  },
  lastKickToastAt: -10,
  perf: { acc: 0, frames: 0, adjusted: false },
  loadingDone: false,
  audioFreshUntil: 0,
  welcomeTimer: null,
};

let scene, camera, renderer, world, particles, wrecks, routes, graph, targetRing, targetPointer;
let composer = null;
let bloomPass = null;
let usePost = false;

function saveGame() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({ career: G.career, settings: G.settings }));
  } catch (err) {
    /* Private mode / storage disabled: the game still plays fine. */
  }
}

/* ================================================================== */
/*  World setup                                                        */
/* ================================================================== */

function initThree() {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 1500);
  renderer = new THREE.WebGLRenderer({
    canvas: els['game-canvas'],
    antialias: true,
    powerPreference: 'high-performance',
    stencil: false,
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.04;
  renderer.shadowMap.enabled = !WEAK_DEVICE;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setClearColor('#7ecbe7', 1);
  usePost = !WEAK_DEVICE && !G.touch;
  if (usePost) {
    try {
      const target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 });
      composer = new EffectComposer(renderer, target);
      composer.addPass(new RenderPass(scene, camera));
      bloomPass = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.27, 0.56, 0.82);
      composer.addPass(bloomPass);
      composer.addPass(new OutputPass());
    } catch (err) {
      console.warn('Bloom unavailable, using direct rendering.', err);
      composer = null;
      bloomPass = null;
      usePost = false;
    }
  }
  resize();
}

function syncComposerSize() {
  if (!composer) return;
  const pr = renderer.getPixelRatio();
  composer.setPixelRatio(pr);
  composer.setSize(G.viewW, G.viewH);
  if (bloomPass) {
    bloomPass.setSize(Math.max(64, Math.floor(G.viewW * pr * 0.5)), Math.max(64, Math.floor(G.viewH * pr * 0.5)));
  }
}

function renderScene() {
  if (composer) composer.render();
  else renderer.render(scene, camera);
}

function resize() {
  if (!renderer || !camera) return;
  const w = Math.max(320, window.innerWidth);
  const h = Math.max(320, window.innerHeight);
  G.viewW = w;
  G.viewH = h;
  const cap = G.touch ? 1.75 : 2;
  renderer.setPixelRatio(WEAK_DEVICE ? 1 : Math.min(window.devicePixelRatio || 1, cap));
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  els['game-canvas'].style.width = `${w}px`;
  els['game-canvas'].style.height = `${h}px`;
  syncComposerSize();
}

function buildGame() {
  const enoughCores = (navigator.hardwareConcurrency || 4) >= 6;
  const shadowSize = LOW_Q ? 512 : G.touch || !enoughCores ? 1024 : 2048;
  world = createWorld(scene, { shadowSize, noShadows: WEAK_DEVICE, lowQuality: WEAK_DEVICE });
  particles = new Particles(scene);
  particles.floorFn = world.groundHeight;
  wrecks = new Wrecks(scene, particles);
  routes = buildRoutes();
  graph = createRoadGraph();

  createTargetMarkers();
  createPlayerRig();
  G.rivals = RIVAL_DEFS.map((def, idx) => makeRival(def, idx));
  G.patrols = PATROL_DEFS.map((def, idx) => makePatrol(def, idx));
  createWorldTagElements();
  const counts = { meshes: 0, instanced: 0, groups: 0, materials: 0, cast: 0 };
  const matSet = new Set();
  scene.traverse((o) => {
    if (o.isMesh) {
      counts.meshes++;
      if (o.isInstancedMesh) counts.instanced++;
      if (o.castShadow) counts.cast++;
      if (o.material) matSet.add(o.material.uuid);
    } else if (o.isGroup) counts.groups++;
  });
  counts.materials = matSet.size;
  G.sceneCounts = counts;
}

function createTargetMarkers() {
  targetRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.46, 0.085, 8, 40),
    new THREE.MeshBasicMaterial({ color: '#ffe178', transparent: true, opacity: 0.95, depthWrite: false, toneMapped: false })
  );
  targetRing.rotation.x = PI / 2;
  targetRing.visible = false;
  targetRing.renderOrder = 4;
  scene.add(targetRing);
  const outer = new THREE.Mesh(
    new THREE.TorusGeometry(1.76, 0.03, 6, 40),
    new THREE.MeshBasicMaterial({ color: '#fff3d0', transparent: true, opacity: 0.7, depthWrite: false, toneMapped: false })
  );
  targetRing.add(outer);
  targetRing.userData.outer = outer;

  targetPointer = new THREE.Mesh(
    new THREE.ConeGeometry(0.28, 0.56, 4),
    new THREE.MeshBasicMaterial({ color: '#ffe178', toneMapped: false })
  );
  targetPointer.rotation.z = PI;
  targetPointer.rotation.y = PI / 4;
  targetPointer.visible = false;
  scene.add(targetPointer);
}

/* ================================================================== */
/*  Player rig                                                         */
/* ================================================================== */

function createPlayerRig() {
  const root = new THREE.Group();
  root.rotation.order = 'YXZ';
  scene.add(root);
  G.player = {
    root,
    yaw: START.yaw,
    speed: 0,
    steer: 0,
    roll: 0,
    boost: 100,
    boosting: false,
    bikeId: 'sunny',
    bike: null,
    rider: null,
    riders: [],
    cadence: 0,
    cadenceDelta: 0,
    pedaling: false,
    kickTime: 0,
    kickDur: 0.42,
    kickSide: 1,
    kickCooldown: 0,
    hitCooldown: 0,
    shoreCooldown: 0,
    boundaryCooldown: 0,
    boostTrailAcc: 0,
    dustAcc: 0,
    mouthT: 0,
    surface: 'road',
    groundY: 0,
    hasMoved: false,
    lastInp: null,
  };
}

function switchPlayerBike(bikeId, opts = {}) {
  const p = G.player;
  const spec = BIKE_SPECS[bikeId];
  if (!spec) return;
  if (p.bike) p.root.remove(p.bike.group);
  if (p.rider) p.root.remove(p.rider.root);
  const bike = createBike(spec);
  p.root.add(bike.group);
  const rider = createRider('duke', bike.cfg.seats[0], { lookBias: -0.66, seed: 1.4 });
  p.root.add(rider.root);
  rider.cadenceAngle = p.cadence;
  p.bike = bike;
  p.rider = rider;
  p.riders = [rider];
  p.bikeId = bikeId;
  updateRideCard(!opts.silent);
}

/* ================================================================== */
/*  Rivals                                                             */
/* ================================================================== */

function makeRival(def, idx) {
  const root = new THREE.Group();
  root.rotation.order = 'YXZ';
  scene.add(root);
  return {
    id: def.id,
    def,
    root,
    bike: null,
    riders: [],
    route: routes[def.route],
    routeIndex: 0,
    yaw: 0,
    speed: 0,
    cadence: 0,
    cadenceDelta: 0,
    state: 'wrecked',
    respawnTimer: 0,
    looseTimer: 0,
    barkText: '',
    barkTimer: 0,
    barkIdx: 0,
    seed: idx * 1.37 + 0.5,
    tag: null,
  };
}

function buildRivalRig(r) {
  if (r.bike && r.bike.group.parent) r.bike.group.parent.remove(r.bike.group);
  for (const rd of r.riders) {
    if (rd.root.parent === r.root) r.root.remove(rd.root);
  }
  r.bike = createBike(BIKE_SPECS[r.def.bike]);
  r.root.add(r.bike.group);
  r.riders = r.def.chars.map((ch, i) =>
    createRider(ch, r.bike.cfg.seats[i] || r.bike.cfg.seats[0], {
      seed: 2.2 + i * 1.6 + r.id.length * 0.31,
      lookBias: -0.13,
    })
  );
  r.riders.forEach((rd) => {
    r.root.add(rd.root);
    rd.root.visible = true;
    rd.cadenceAngle = r.cadence + (rd.seat.phase || 0);
  });
  r.root.visible = true;
}

function resetRival(r) {
  r.cadence = 0;
  r.cadenceDelta = 0;
  buildRivalRig(r);
  const sp = r.def.spawn;
  const idx = closestAheadIndex(r.route, sp.x, sp.z, sp.dirX, sp.dirZ, 16);
  const pt = r.route[idx];
  r.root.position.set(pt[0], groundHeight(pt[0], pt[1]), pt[1]);
  r.routeIndex = (idx + 1) % r.route.length;
  const next = r.route[r.routeIndex];
  r.yaw = angleTo(pt[0], pt[1], next[0], next[1]);
  r.speed = r.def.speed * 0.82;
  r.state = 'riding';
  r.respawnTimer = 0;
  r.looseTimer = 0;
  r.barkText = '';
  r.barkTimer = 0;
  r.root.rotation.set(0, r.yaw, 0);
  r.riders.forEach((rd) => (rd.cadenceAngle = 0));
}

function respawnRival(r) {
  let idx = r.routeIndex;
  const px = G.player.root.position.x;
  const pz = G.player.root.position.z;
  for (let tries = 0; tries < 16; tries++) {
    idx = (idx + 5 + Math.floor(Math.random() * 6)) % r.route.length;
    const pt = r.route[idx];
    if (Math.hypot(pt[0] - px, pt[1] - pz) > 42) break;
  }
  r.cadence = 0;
  r.cadenceDelta = 0;
  r.routeIndex = idx;
  buildRivalRig(r);
  const pt = r.route[idx];
  r.root.position.set(pt[0], groundHeight(pt[0], pt[1]), pt[1]);
  r.routeIndex = (idx + 1) % r.route.length;
  const next = r.route[r.routeIndex];
  r.yaw = angleTo(pt[0], pt[1], next[0], next[1]);
  r.speed = r.def.speed * 0.9;
  r.state = 'riding';
  r.respawnTimer = 0;
  r.looseTimer = 0;
  r.root.rotation.set(0, r.yaw, 0);
  r.riders.forEach((rd) => (rd.cadenceAngle = 0));
  particles.burstDust(r.root.position, '#f8ecd7', 6, 1.6, 0.8);
  particles.burstStars(new V3(pt[0], r.root.position.y + 2.4, pt[1]), 3, '#ffe078');
}

function nextBark(r) {
  const arr = r.def.barks;
  const text = arr[r.barkIdx % arr.length];
  r.barkIdx++;
  return text;
}

function setRivalBark(r, text, time = 2.2) {
  r.barkText = text;
  r.barkTimer = time;
}

/* ================================================================== */
/*  Patrol                                                             */
/* ================================================================== */

function makePatrol(def, idx) {
  const root = new THREE.Group();
  root.rotation.order = 'YXZ';
  scene.add(root);
  return {
    id: def.id,
    def,
    root,
    bike: null,
    rider: null,
    route: routes[def.route],
    routeIndex: 0,
    yaw: 0,
    speed: 0,
    cadence: 0,
    cadenceDelta: 0,
    state: 'patrol',
    path: [],
    pathIndex: 0,
    pathTimer: 0,
    radioTimer: 0,
    searchTimer: 0,
    stunTimer: 0,
    losLost: 0,
    sees: false,
    distToPlayer: 999,
    lastSeen: new V3(),
    barkText: '',
    barkTimer: 0,
    barkIdx: 0,
    seed: idx * 1.93 + 2.7,
    skill: idx * 0.22,
    turnInput: 0,
    tag: null,
  };
}

function buildPatrolRig(p) {
  if (p.bike && p.bike.group.parent) p.bike.group.parent.remove(p.bike.group);
  if (p.rider && p.rider.root.parent === p.root) p.root.remove(p.rider.root);
  p.bike = createBike(BIKE_SPECS.patrol);
  p.root.add(p.bike.group);
  p.rider = createRider('patrol', p.bike.cfg.seats[0], { seed: 4.4 + p.id.length, lookBias: -0.15 });
  p.root.add(p.rider.root);
  p.rider.root.visible = true;
  p.rider.cadenceAngle = p.cadence;
  p.root.visible = true;
}

function resetPatrol(p) {
  p.cadence = 0;
  p.cadenceDelta = 0;
  buildPatrolRig(p);
  const sp = p.def.spawn;
  const idx = closestAheadIndex(p.route, sp.x, sp.z, sp.dirX, sp.dirZ, 16);
  const pt = p.route[idx];
  p.root.position.set(pt[0], groundHeight(pt[0], pt[1]), pt[1]);
  p.routeIndex = (idx + 1) % p.route.length;
  const next = p.route[p.routeIndex];
  p.yaw = angleTo(pt[0], pt[1], next[0], next[1]);
  p.speed = 5.0;
  p.state = 'patrol';
  p.path = [];
  p.pathIndex = 0;
  p.pathTimer = 0;
  p.radioTimer = 0;
  p.searchTimer = 0;
  p.stunTimer = 0;
  p.losLost = 0;
  p.sees = false;
  p.distToPlayer = 999;
  p.barkText = '';
  p.barkTimer = 0;
  p.turnInput = 0;
  p.root.rotation.set(0, p.yaw, 0);
  p.rider.cadenceAngle = 0;
}

function patrolBark(p, text, time = 2.1) {
  p.barkText = text;
  p.barkTimer = time;
}

function nextPatrolBark(p) {
  const text = PATROL_BARKS[(p.barkIdx + Math.floor(Math.random() * PATROL_BARKS.length)) % PATROL_BARKS.length];
  p.barkIdx++;
  return text;
}

/* ================================================================== */
/*  Input                                                              */
/* ================================================================== */

const input = {
  keys: new Set(),
  touch: { left: false, right: false, gas: false, brake: false, boost: false },
  activePointers: new Map(),
};

const GAME_KEYS = new Set([
  'KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
  'Space', 'ShiftLeft', 'ShiftRight', 'KeyE', 'KeyF', 'KeyP', 'Escape', 'KeyR', 'Enter',
]);

function clearTouchInputs() {
  for (const k of Object.keys(input.touch)) input.touch[k] = false;
  input.activePointers.clear();
  document.querySelectorAll('#touchControls .tbtn').forEach((b) => {
    b.classList.remove('active');
    if (b._pid !== undefined) b._pid = null;
  });
}

function ensureAudio() {
  const wasLocked = !audio.available || audio.state !== 'running';
  if (wasLocked) G.audioFreshUntil = performance.now() + 900;
  audio.unlock().then(() => {
    if (wasLocked) updatePauseUI();
    updateRadioUI();
  });
}

function onKeyDown(e) {
  if (!G.ready) return;
  const titleButton = G.mode === 'title' && e.target && typeof e.target.closest === 'function' && e.target.closest('button');
  if (GAME_KEYS.has(e.code) && !(titleButton && (e.code === 'Enter' || e.code === 'Space'))) e.preventDefault();
  if (e.repeat) {
    if (['KeyP', 'Escape', 'KeyE', 'KeyF', 'KeyR', 'Enter'].includes(e.code)) return;
    return;
  }
  ensureAudio();
  if (G.mode === 'title' && els.titleScreen.classList.contains('open')) {
    if (els.titleHowPanel.classList.contains('open')) {
      if (e.code === 'Escape') {
        e.preventDefault();
        closeTitleHow();
        return;
      }
      if (titleButton) return;
      if (e.code === 'Enter' || e.code === 'Space') closeTitleHow();
      return;
    }
    // Let keyboard users activate whichever title button currently has focus.
    if (titleButton) return;
    if (e.code === 'Enter' || e.code === 'Space' || e.code === 'KeyR') beginFromTitle();
    return;
  }
  if (e.code === 'KeyP' || e.code === 'Escape') {
    if (G.mode === 'playing' || G.mode === 'paused') togglePause();
    return;
  }
  if (G.mode === 'busted') {
    if (e.code === 'KeyR' || e.code === 'Enter') restartShift();
    return;
  }
  if (G.mode === 'paused') {
    if (e.code === 'Enter') togglePause();
    return;
  }
  if (G.mode !== 'playing') return;
  if (e.code === 'KeyE') {
    trySnatch();
    return;
  }
  if (e.code === 'KeyF') {
    tryKick();
    return;
  }
  input.keys.add(e.code);
}

function onKeyUp(e) {
  input.keys.delete(e.code);
}

function getInput() {
  const k = input.keys;
  const t = input.touch;
  return {
    gas: k.has('KeyW') || k.has('ArrowUp') || t.gas,
    brake: k.has('KeyS') || k.has('ArrowDown') || t.brake,
    left: k.has('KeyA') || k.has('ArrowLeft') || t.left,
    right: k.has('KeyD') || k.has('ArrowRight') || t.right,
    boost: k.has('Space') || k.has('ShiftLeft') || k.has('ShiftRight') || t.boost,
  };
}

/* ================================================================== */
/*  Steal + kick actions                                               */
/* ================================================================== */

function findTargets() {
  const p = G.player;
  if (G.mode !== 'playing') {
    G.targetSnatch = null;
    G.targetKick = null;
    return;
  }
  const pf = forwardOf(p.yaw);
  const pr = rightOf(p.yaw);
  const px = p.root.position.x;
  const pz = p.root.position.z;
  let sBest = null;
  let sScore = Infinity;
  let kBest = null;
  let kScore = Infinity;
  for (const r of G.rivals) {
    if (r.state !== 'riding' && r.state !== 'loose') continue;
    const dx = r.root.position.x - px;
    const dz = r.root.position.z - pz;
    const dist = Math.hypot(dx, dz);
    if (dist > 8.2) continue;
    const fdot = dx * pf.x + dz * pf.z;
    const rdot = dx * pr.x + dz * pr.z;
    if (dist < 5.65 && fdot > -2.9 && fdot < 7.2 && Math.abs(rdot) < 5.4) {
      const score = dist + Math.abs(fdot - 0.8) * 0.25 + (r.state === 'loose' ? 0 : 0.18);
      if (score < sScore) {
        sScore = score;
        sBest = { kind: 'rival', actor: r, loose: r.state === 'loose' };
      }
    }
    if (r.state === 'riding' && dist < 4.9 && fdot > -1.8 && Math.abs(rdot) < 4.4) {
      const score = dist + Math.abs(fdot - 0.3) * 0.2;
      if (score < kScore) {
        kScore = score;
        kBest = { kind: 'rival', actor: r };
      }
    }
  }
  for (const c of G.patrols) {
    if (c.state === 'stunned') continue;
    const dx = c.root.position.x - px;
    const dz = c.root.position.z - pz;
    const dist = Math.hypot(dx, dz);
    if (dist < 4.85) {
      const fdot = dx * pf.x + dz * pf.z;
      const rdot = dx * pr.x + dz * pr.z;
      if (fdot > -1.8 && Math.abs(rdot) < 4.4) {
        const score = dist + Math.abs(fdot - 0.3) * 0.2;
        if (score < kScore) {
          kScore = score;
          kBest = { kind: 'patrol', actor: c };
        }
      }
    }
  }
  G.targetSnatch = sBest;
  G.targetKick = kBest;
}

function trySnatch() {
  if (!G.ready || G.mode !== 'playing' || G.fade || G.restarting) return;
  ensureAudio();
  const t = G.targetSnatch;
  const p = G.player;
  if (!t) {
    if (G.snatchNag <= 0) {
      showToast({ eyebrow: 'CLOSE, BUT NO BEAK', title: 'Pull alongside first', sub: 'Ride within a bike’s length of a pelican, then tap E again.', tone: 'cool', mark: 'E' });
      G.snatchNag = 4;
    }
    audio.sfx('ui');
    return;
  }
  const r = t.actor;
  const spec = BIKE_SPECS[r.def.bike];
  const fromPos = new V3(r.root.position.x, r.root.position.y + 2.2, r.root.position.z);
  const rf = forwardOf(r.yaw);
  const rr = rightOf(r.yaw);
  if (!t.loose) {
    setRivalBark(r, nextBark(r), 2.3);
    const side = Math.random() < 0.5 ? -1 : 1;
    r.riders.forEach((rd, i) => {
      const lateral = (i === 0 ? side : -side) * (2.9 + i * 0.8);
      wrecks.launch(
        rd,
        r.root,
        { x: rf.x * (r.speed * 0.32 + 1.9) + rr.x * lateral, z: rf.z * (r.speed * 0.32 + 1.9) + rr.z * lateral },
        { up: 6.3 + i * 0.7, lift: 0.7, life: 4.7 + i * 0.25 }
      );
    });
    particles.burstFeathers(fromPos, null, 23, 1.06);
  }
  r.state = 'wrecked';
  r.respawnTimer = 10.5 + Math.random() * 3.5;
  r.root.visible = false;
  particles.burstStars(fromPos, 4, '#ffe078');
  particles.burstSparks(fromPos, '#ffe078', 8, 1.0);

  const oldHot = G.hot ? { name: G.hotName, value: G.hotValue } : null;
  G.hot = true;
  G.hotBikeId = r.def.bike;
  G.hotName = spec.name;
  G.hotValue = spec.value;
  G.shiftLifted++;

  switchPlayerBike(r.def.bike);
  p.speed = Math.max(p.speed * 0.93, Math.min(spec.stats.maxSpeed * 0.62, Math.max(p.speed * 0.9, r.speed || 0) + 2.2));
  p.mouthT = 0.6;
  p.kickTime = 0;
  p.steer *= 0.4;

  G.slowmo = Math.max(G.slowmo, 0.2);
  G.hitStop = Math.max(G.hitStop, 0.065);
  G.shake = Math.max(G.shake, 0.48);
  audio.sfx('snatch');
  if (spec.tier === 'gold' || spec.tier === 'premium') {
    particles.burstCash(new V3(fromPos.x, fromPos.y + 0.6, fromPos.z), 16);
  }

  let sub = 'Now shake the patrol, then fence it at Big Tuna’s for cash.';
  if (oldHot) {
    if (oldHot.value > spec.value) sub = `Ditched ${oldHot.name} (${fmtMoney(oldHot.value)}) for a cheaper ride. Bold.`;
    else if (oldHot.value === spec.value) sub = `Ditched ${oldHot.name} for a sideways move. Honk if you’re thriving.`;
    else sub = `Ditched ${oldHot.name} (${fmtMoney(oldHot.value)}). Now THAT’s a haul.`;
  }
  showToast({
    eyebrow: oldHot ? 'RIDE SWAPPED!' : 'BIKE LIFTED!',
    title: `${spec.name} · ${fmtMoney(spec.value)}`,
    sub,
    tone: spec.tier === 'gold' ? 'gold' : 'good',
    mark: '$',
    hero: spec.tier === 'gold' || spec.tier === 'premium',
  });
  addWanted(1, 'theft');
  audio.sfx('whoosh', { strength: 0.8, dur: 0.25 });
  G.targetSnatch = null;
  G.targetKick = null;
}

function tryKick() {
  if (!G.ready || G.mode !== 'playing' || G.fade || G.restarting) return;
  ensureAudio();
  const p = G.player;
  if (p.kickCooldown > 0) return;
  p.kickCooldown = 0.62;
  p.kickTime = 0.001;
  p.kickDur = 0.42;
  const target = G.targetKick;
  if (!target) {
    p.kickSide = 1;
    audio.sfx('kickAir');
    return;
  }
  const a = target.actor;
  const pf = forwardOf(p.yaw);
  const pr = rightOf(p.yaw);
  const dx = a.root.position.x - p.root.position.x;
  const dz = a.root.position.z - p.root.position.z;
  const rdot = dx * pr.x + dz * pr.z;
  // Local +X is the rider's left, so a target on the right (rdot > 0) uses side -1.
  p.kickSide = rdot > 0 ? -1 : 1;
  G.shiftKicks++;
  G.slowmo = Math.max(G.slowmo, 0.1);
  G.hitStop = Math.max(G.hitStop, 0.055);
  G.shake = Math.max(G.shake, 0.58);
  p.mouthT = 0.4;
  const headPos = new V3(a.root.position.x, a.root.position.y + 3.25, a.root.position.z);
  particles.burstStars(headPos, 4, '#ffe078');

  if (target.kind === 'rival') {
    const r = a;
    const rf = forwardOf(r.yaw);
    const rr = rightOf(r.yaw);
    setRivalBark(r, nextBark(r), 2.3);
    if (r.state === 'riding') {
      r.state = 'loose';
      r.looseTimer = 12;
      r.speed = Math.max(1.3, r.speed * 0.78);
      r.looseSpeed = r.speed;
      const side = Math.random() < 0.5 ? -1 : 1;
      r.riders.forEach((rd, i) => {
        const lateral = (i === 0 ? side : -side) * (3.4 + i * 0.8);
        wrecks.launch(
          rd,
          r.root,
          { x: rf.x * (r.speed * 0.42 + 2.4) + rr.x * lateral, z: rf.z * (r.speed * 0.42 + 2.4) + rr.z * lateral },
          { up: 6.6 + i * 0.7, lift: 0.75, life: 4.8 + i * 0.2 }
        );
      });
      particles.burstFeathers(new V3(r.root.position.x, r.root.position.y + 2.4, r.root.position.z), null, 26, 1.12);
      particles.burstDust(r.root.position, '#f3e4ca', 5, 1.8, 0.85);
    }
    p.boost = Math.min(100, p.boost + 32);
    audio.sfx('kickHit');
    if (G.time - G.lastKickToastAt > 1.8) {
      G.lastKickToastAt = G.time;
      showToast({ eyebrow: 'TAIL KICK! · +32 BOOST', title: 'Rider down, ride up for grabs', sub: 'The bike’s still rolling. Tap E beside it to grab your prize.', tone: 'good', mark: '↯' });
    }
  } else if (target.kind === 'patrol') {
    const cop = a;
    cop.state = 'stunned';
    cop.stunTimer = 2.9;
    cop.sees = false;
    cop.speed = 0;
    cop.path = [];
    cop.pathIndex = 0;
    cop.barkText = 'OW! MY BEAK! I’M TELLING!';
    cop.barkTimer = 2.7;
    particles.burstFeathers(new V3(cop.root.position.x, cop.root.position.y + 2.3, cop.root.position.z), null, 12, 0.85);
    p.boost = Math.min(100, p.boost + 20);
    audio.sfx('kickHit');
    if (G.wanted === 0) addWanted(1, 'assault');
    else {
      G.evadeTimer = 0;
      ensurePursuers();
    }
    showToast({ eyebrow: 'PATROL PROBLEM · +20 BOOST', title: 'Officer down — briefly', sub: 'They’ll remember that. Use the head start.', tone: 'danger', mark: '!' });
  }
  G.targetKick = null;
  G.targetSnatch = null;
}

/* ================================================================== */
/*  Player physics + feel                                              */
/* ================================================================== */

function bounceBoundary(nx, nz) {
  const p = G.player;
  p.speed *= -0.12;
  G.shake = Math.max(G.shake, 0.28);
  if (p.boundaryCooldown <= 0) {
    p.boundaryCooldown = 4;
    audio.sfx('kickAir');
    showToast({ eyebrow: 'EDGE OF THE MAP', title: 'That’s as far as the coast goes', sub: 'Even Vice Bay has a planning department.', tone: 'cool', mark: '↺' });
  }
}

function updatePlayer(dt) {
  const p = G.player;
  const st = BIKE_SPECS[p.bikeId].stats;
  const inp = getInput();
  p.lastInp = inp;
  p.kickCooldown = Math.max(0, p.kickCooldown - dt);
  p.hitCooldown = Math.max(0, p.hitCooldown - dt);
  p.shoreCooldown = Math.max(0, p.shoreCooldown - dt);
  p.boundaryCooldown = Math.max(0, p.boundaryCooldown - dt);
  G.wallNag = Math.max(0, G.wallNag - dt);
  G.snatchNag = Math.max(0, G.snatchNag - dt);
  G.boostEmptyNag = Math.max(0, G.boostEmptyNag - dt);
  G.fenceCooldown = Math.max(0, G.fenceCooldown - dt);
  G.fenceNagCooldown = Math.max(0, G.fenceNagCooldown - dt);
  if (G.fenceBarkTimer > 0) G.fenceBarkTimer -= dt;
  if (G.hintsTimer > 0) G.hintsTimer -= dt;
  p.mouthT = Math.max(0, p.mouthT - dt);
  if (p.kickTime > 0) {
    p.kickTime += dt;
    if (p.kickTime >= p.kickDur) p.kickTime = 0;
  }
  const pos = p.root.position;
  const surf = surfaceAt(pos.x, pos.z);
  p.surface = surf.type;
  const sandy = surf.type === 'sand';
  const maxSpeed = st.maxSpeed * (sandy ? 0.76 : 1);
  const boostMax = st.boostSpeed * (sandy ? 0.82 : 1);
  const accel = st.accel * (sandy ? 0.8 : 1);

  if ((inp.gas || inp.brake || inp.left || inp.right) && !p.hasMoved) {
    p.hasMoved = true;
  }
  if (inp.gas && !p.bellPlayed) {
    p.bellPlayed = true;
    audio.sfx('bell');
  }

  // Steering: A/Left turns left, D/Right turns right, always relative to the rider's view.
  const steerIn = (inp.right ? 1 : 0) - (inp.left ? 1 : 0);
  p.steer += (steerIn - p.steer) * Math.min(1, dt * (steerIn !== 0 ? 9.5 : 11.5));
  if (Math.abs(p.steer) < 0.002) p.steer = 0;
  const speedAbs0 = Math.abs(p.speed);
  const turnEffect = 0.34 + 0.66 * Math.min(1, speedAbs0 / 7);
  p.yaw -= p.steer * st.turn * turnEffect * dt;

  // Throttle, brakes, reverse and the fish-oil boost.
  const wantBoost = inp.boost && p.boost > 0.4 && !inp.brake;
  const canBoost = wantBoost && (speedAbs0 > 0.4 || inp.gas);
  if (canBoost && !p.boosting) {
    audio.sfx('boost');
    G.shake = Math.max(G.shake, 0.18);
  }
  const wasBoosting = p.boosting;
  p.boosting = canBoost;

  if (inp.brake) {
    p.boosting = false;
    if (p.speed > 0.35) p.speed = Math.max(0, p.speed - st.brake * dt);
    else p.speed = Math.max(-st.reverse, p.speed - st.reverseAccel * dt);
  } else if (p.boosting) {
    p.boost = Math.max(0, p.boost - 27 * dt);
    p.speed += st.boostAccel * dt * (1 + Math.max(0, 1 - Math.max(0, p.speed) / boostMax) * 0.55);
    if (p.boost <= 0) {
      p.boost = 0;
      p.boosting = false;
    }
  } else if (inp.gas) {
    if (p.speed < 0) p.speed = Math.min(0, p.speed + st.brake * 0.62 * dt);
    else {
      const curve = 1 - 0.58 * Math.min(1, Math.max(0, p.speed) / maxSpeed);
      p.speed += accel * curve * dt;
    }
  } else {
    const decel = 1.55 + speedAbs0 * 0.085 + (sandy ? 0.9 : 0);
    if (p.speed > 0) p.speed = Math.max(0, p.speed - decel * dt);
    else if (p.speed < 0) p.speed = Math.min(0, p.speed + decel * dt);
  }

  if (!p.boosting) p.boost = Math.min(100, p.boost + 4.0 * dt);
  const clampMax = (p.boosting ? boostMax : maxSpeed) + 0.2;
  if (p.speed > clampMax) p.speed = Math.max(clampMax, p.speed - 9 * dt);
  if (p.speed < -st.reverse) p.speed = -st.reverse;
  if (Math.abs(p.speed) < 0.012 && !inp.gas && !inp.brake) p.speed = 0;

  if (wasBoosting && !p.boosting && p.boost <= 0) {
    audio.sfx('boostEnd');
    if (G.boostEmptyNag <= 0) {
      G.boostEmptyNag = 5.5;
      showToast({ eyebrow: 'BOOST DRY', title: 'Fish-oil tank empty', sub: 'Land a tail kick to top it up. You’re welcome.', tone: 'cool', mark: '!' });
    }
  }

  // Cadence + cranks
  let pedaling = (inp.gas || p.boosting) && !inp.brake && p.speed > 0.1;
  let cadDelta = 0;
  if (p.speed > 0.2) {
    const rate = (Math.abs(p.speed) / p.bike.cfg.wheelR) * (pedaling ? 0.36 : 0.06) + (p.boosting ? 2.7 : 0);
    cadDelta = rate * dt * (pedaling ? 1 : 0.3);
  } else if (inp.gas && !inp.brake && p.speed >= -0.1) {
    pedaling = true;
    cadDelta = 2.8 * dt;
  } else if (p.speed < -0.1) {
    camDeltaBackwards(p, dt);
    cadDelta = -0.9 * dt;
  }
  if (p.boosting && !inp.gas) pedaling = true;
  p.pedaling = pedaling;
  p.cadenceDelta = cadDelta;
  p.cadence += cadDelta;

  const f = forwardOf(p.yaw);
  const pr = rightOf(p.yaw);
  const prevX = pos.x;
  const prevZ = pos.z;
  pos.x += f.x * p.speed * dt;
  pos.z += f.z * p.speed * dt;
  const stepDist = Math.hypot(pos.x - prevX, pos.z - prevZ);
  p.distance += stepDist;
  G.shiftDistance += stepDist;

  // Collide with buildings, pier rails, kiosks, lifeguard towers and Big Tuna's booth.
  for (let pass = 0; pass < 2; pass++) {
    for (const c of world.colliders) {
      const hit = resolveCircleAABB(pos, 0.68, c);
      if (!hit) continue;
      const into = -(f.x * hit.nx + f.z * hit.nz);
      const impact = Math.abs(p.speed * into);
      if (into > 0.02) {
        if (p.hitCooldown <= 0 && impact > 2.0) {
          p.hitCooldown = 0.26;
          G.shake = Math.max(G.shake, Math.min(0.72, 0.2 + impact * 0.045));
          audio.sfx('crash', { strength: Math.min(1.1, 0.45 + impact * 0.055) });
          particles.burstSparks(new V3(pos.x - f.x * 0.6, pos.y + 1.0, pos.z - f.z * 0.6), null, 7, 0.8);
          if (impact > 6.5 && G.wallNag <= 0 && c.tag === 'building') {
            G.wallNag = 5;
            showToast({ eyebrow: 'OOF', title: 'Wall: 1 · Pelican: 0', sub: 'The wall didn’t even apologize.', tone: 'danger', mark: '!' });
          }
          p.speed *= -0.14;
        } else {
          p.speed *= pass === 0 ? 0.62 : 0.85;
        }
      } else {
        p.speed *= 0.94;
      }
    }
  }

  // World edges, shoreline and pier end
  if (pos.x < WORLD.minX + 1.3) {
    pos.x = WORLD.minX + 1.3;
    bounceBoundary(-1, 0);
  }
  if (pos.x > WORLD.maxX - 1.3) {
    pos.x = WORLD.maxX - 1.3;
    bounceBoundary(1, 0);
  }
  if (pos.z > WORLD.maxZ - 0.9) {
    pos.z = WORLD.maxZ - 0.9;
    bounceBoundary(0, 1);
  }
  const onPier = isOnPierDeck(pos.x, pos.z, 0.4);
  if (onPier) {
    if (pos.z < PIER.endZ + 0.7) {
      pos.z = PIER.endZ + 0.7;
      bounceBoundary(0, -1);
    }
  } else if (pos.z < WORLD.shoreZ + 0.85) {
    pos.z = WORLD.shoreZ + 0.85;
    if (p.shoreCooldown <= 0) {
      p.shoreCooldown = 4;
      audio.sfx('splash');
      particles.burstSplash(new V3(pos.x, p.root.position.y + 0.15, pos.z - 1.2), 24);
      showToast({ eyebrow: 'SALTWATER RINSE', title: 'Pelicans: 0 · Tide: 1', sub: 'The ocean is not a bike lane. Even the ocean agrees.', tone: 'cool', mark: '~' });
      G.shake = Math.max(G.shake, 0.3);
    }
    p.speed = Math.min(p.speed * 0.22, 2.2);
  }

  // Ground follow (smooth little curbs, sand, pier deck)
  const gy = world.groundHeight(pos.x, pos.z);
  p.groundY += (gy - p.groundY) * Math.min(1, dt * 13);
  pos.y = p.groundY;

  // Lean into turns, true to the rider's point of view.
  const rollTarget = p.steer * Math.min(1, speedAbs0 / 8) * 0.34 * (p.speed >= 0 ? 1 : 0.35) + (p.boosting ? 0.018 : 0);
  p.roll += (rollTarget - p.roll) * (1 - Math.exp(-9 * dt));
  p.root.rotation.set(0, p.yaw, p.roll);

  // Fish-oil boost trail
  if (p.boosting) {
    p.boostTrailAcc += dt;
    let guard = 0;
    while (p.boostTrailAcc > 0.032 && guard++ < 5) {
      p.boostTrailAcc -= 0.032;
      const back = 0.9 + Math.random() * 0.5;
      particles.spawn(
        'boost',
        new V3(pos.x - f.x * back + pr.x * (Math.random() - 0.5) * 0.7, pos.y + 0.5 + Math.random() * 0.55, pos.z - f.z * back + pr.z * (Math.random() - 0.5) * 0.7),
        {
          vel: new V3(-f.x * (1.4 + Math.random() * 2.2) + pr.x * (Math.random() - 0.5) * 3, 0.2 + Math.random() * 1.2, -f.z * (1.4 + Math.random() * 2.2) + pr.z * (Math.random() - 0.5) * 3),
          size: 0.28 + Math.random() * 0.34,
          life: 0.22 + Math.random() * 0.22,
          pop: true,
        }
      );
    }
  } else {
    p.boostTrailAcc = 0;
  }

  // Wheel dust / sand spray
  const wheelPos = new V3(pos.x - f.x * 0.72, pos.y + 0.08, pos.z - f.z * 0.72);
  const spinIntensity = inp.brake ? 8 : sandy ? 5.2 : Math.abs(p.steer) > 0.72 ? 2.7 : p.boosting ? 5.5 : 0.55;
  p.dustAcc += dt * Math.min(1.2, Math.abs(p.speed) / 13) * spinIntensity;
  let dustGuard = 0;
  while (p.dustAcc > 1 && dustGuard++ < 4) {
    p.dustAcc -= 1;
    if (sandy) particles.burstSand(wheelPos, 2);
    else if (surf.type === 'pier' || surf.type === 'sidewalk' || surf.type === 'boardwalk' || surf.type === 'alley') {
      particles.burstDust(wheelPos, '#eee2ce', 1, 0.85, 0.72);
    } else if (inp.brake || Math.abs(p.steer) > 0.82 || p.boosting) {
      particles.burstDust(wheelPos, '#d8d9d8', 1, 0.8, 0.65);
    }
  }
}

function camDeltaBackwards(p, dt) {
  // Kept as a named hook for backwards pedalling feel; visual cadence is handled by the caller.
  void p;
  void dt;
}

/* ================================================================== */
/*  Rival movement                                                     */
/* ================================================================== */

function computeAvoidance(r) {
  let push = 0;
  let slow = 1;
  const pos = r.root.position;
  const rf = forwardOf(r.yaw);
  const rr = rightOf(r.yaw);
  const consider = (o, minDist) => {
    const dx = o.x - pos.x;
    const dz = o.z - pos.z;
    const d = Math.hypot(dx, dz);
    if (d > minDist || d < 0.02) return;
    const fdot = dx * rf.x + dz * rf.z;
    const rdot = dx * rr.x + dz * rr.z;
    if (fdot > 0.5 && Math.abs(rdot) < 2.3) {
      const w = 1 - d / minDist;
      // Other rider on the right (rdot > 0) → nudge left (increase yaw).
      push += (rdot >= 0 ? 1 : -1) * w * 1.5;
      slow = Math.min(slow, 1 - w * 0.34);
    }
  };
  for (const o of G.rivals) {
    if (o !== r && o.state === 'riding') consider(o.root.position, 3.9);
  }
  if (G.mode === 'playing') consider(G.player.root.position, 3.5);
  return { push, slow };
}

function updateRival(r, dt) {
  if (r.barkTimer > 0) r.barkTimer -= dt;
  r.cadenceDelta = 0;
  r.steerVis = 0;
  const pos = r.root.position;
  if (r.state === 'wrecked') {
    r.respawnTimer -= dt;
    if (r.respawnTimer <= 0) respawnRival(r);
    return;
  }
  if (r.state === 'loose') {
    r.looseTimer -= dt;
    r.speed = Math.max(0, r.speed - 2.35 * dt);
    const f = forwardOf(r.yaw);
    pos.x += f.x * r.speed * dt;
    pos.z += f.z * r.speed * dt;
    for (const c of world.colliders) {
      const hit = resolveCircleAABB(pos, 0.8, c);
      if (hit) {
        const into = -(f.x * hit.nx + f.z * hit.nz);
        if (into > 0.05) r.speed *= 0.25;
      }
    }
    pos.y += (groundHeight(pos.x, pos.z) - pos.y) * Math.min(1, dt * 11);
    const wobble = Math.sin(G.time * 11.5 + r.seed) * 0.17 * Math.min(1, r.speed / 3);
    r.root.rotation.set(Math.sin(G.time * 7 + r.seed) * 0.015, r.yaw, wobble);
    r.cadence += dt * 0.22;
    if (r.looseTimer <= 0) {
      r.state = 'wrecked';
      r.root.visible = false;
      r.respawnTimer = 6.5 + Math.random() * 3;
    }
    return;
  }

  // Riding along the route
  let guard = 0;
  let wp = r.route[r.routeIndex];
  let dx = wp[0] - pos.x;
  let dz = wp[1] - pos.z;
  let dist = Math.hypot(dx, dz);
  while (dist < 2.95 && guard++ < 6) {
    r.routeIndex = (r.routeIndex + 1) % r.route.length;
    wp = r.route[r.routeIndex];
    dx = wp[0] - pos.x;
    dz = wp[1] - pos.z;
    dist = Math.hypot(dx, dz);
  }
  const desiredYaw = Math.atan2(dx, dz);
  let diff = wrapAngle(desiredYaw - r.yaw);
  const turnRate = 2.65;
  r.yaw += clamp(diff, -turnRate * dt, turnRate * dt);
  if (r.avoidPush) r.yaw += clamp(r.avoidPush, -1, 1) * 1.45 * dt;
  const targetSpeed = r.def.speed * (1 - 0.36 * Math.min(1, Math.abs(diff) / 1.4)) * (r.avoidSlow ?? 1);
  r.speed += clamp(targetSpeed - r.speed, -5.2 * dt, 3.7 * dt);
  pos.x += Math.sin(r.yaw) * r.speed * dt;
  pos.z += Math.cos(r.yaw) * r.speed * dt;
  pos.y += (groundHeight(pos.x, pos.z) - pos.y) * Math.min(1, dt * 12);
  const leanDiff = clamp(diff, -0.85, 0.85);
  r.root.rotation.set(0, r.yaw, -leanDiff * 0.25 * Math.min(1, r.speed / 5));
  r.steerVis = -leanDiff;
  r.cadenceDelta = dt * (2.0 + r.speed * 0.38) * Math.min(1, 0.35 + r.speed / 4);
  r.cadence += r.cadenceDelta;
}

function updateRivals(dt) {
  for (const r of G.rivals) {
    if (r.state === 'riding') {
      const av = computeAvoidance(r);
      r.avoidPush = av.push;
      r.avoidSlow = av.slow;
    } else {
      r.avoidPush = 0;
      r.avoidSlow = 1;
    }
    updateRival(r, dt);
  }
}

/* ================================================================== */
/*  Patrol AI                                                          */
/* ================================================================== */

function patrolDetect(p) {
  const pos = p.root.position;
  const pp = G.player.root.position;
  const dx = pp.x - pos.x;
  const dz = pp.z - pos.z;
  const dist = Math.hypot(dx, dz);
  const sees = G.mode === 'playing' && dist < 46 && hasLineOfSight(pos.x, pos.z, pp.x, pp.z, world.colliders);
  p.distToPlayer = dist;
  p.sees = sees;
  return { dist, sees };
}

function setPatrolPath(p, tx, tz) {
  p.path = graph.pathPoints(p.root.position.x, p.root.position.z, tx, tz);
  p.pathIndex = 0;
  p.pathTimer = 0.46;
}

function steerAgent(a, tx, tz, dt, targetSpeed, turnRate = 3.0, accel = 8.0, brake = 13.0) {
  const pos = a.root.position;
  const dx = tx - pos.x;
  const dz = tz - pos.z;
  if (Math.abs(dx) + Math.abs(dz) < 0.02) return 0;
  const desiredYaw = Math.atan2(dx, dz);
  const diff = wrapAngle(desiredYaw - a.yaw);
  a.yaw += clamp(diff, -turnRate * dt, turnRate * dt);
  const target = Math.max(0, targetSpeed) * clamp(1 - Math.abs(diff) * 0.42, 0.32, 1);
  if (a.speed < target) a.speed = Math.min(target, a.speed + accel * dt);
  else a.speed = Math.max(target, a.speed - brake * dt);
  pos.x += Math.sin(a.yaw) * a.speed * dt;
  pos.z += Math.cos(a.yaw) * a.speed * dt;
  pos.y += (groundHeight(pos.x, pos.z) - pos.y) * Math.min(1, dt * 12);
  const turn = clamp(diff, -0.85, 0.85);
  // Negative diff = right turn → lean right with positive local roll.
  a.turnInput = -turn;
  a.root.rotation.set(0, a.yaw, -turn * 0.25 * Math.min(1, a.speed / 5));
  return diff;
}

function followPatrolPath(p, dt, speed) {
  if (!p.path.length) {
    p.speed = Math.max(0, p.speed - 6 * dt);
    return;
  }
  let guard = 0;
  let wp = p.path[p.pathIndex];
  while (guard++ < 6 && p.pathIndex < p.path.length - 1) {
    const d = Math.hypot(wp.x - p.root.position.x, wp.z - p.root.position.z);
    if (d < 3.25) {
      p.pathIndex++;
      wp = p.path[p.pathIndex];
    } else break;
  }
  steerAgent(p, wp.x, wp.z, dt, speed, 3.15, 8.2, 14.0);
}

function setChase(p) {
  if (p.state === 'chase') return;
  p.state = 'chase';
  p.path = [];
  p.pathIndex = 0;
  p.pathTimer = 0;
  p.losLost = 0;
  p.searchTimer = 11;
  p.radioTimer = 2.6;
  p.lastSeen.copy(G.player.root.position);
  if (p.barkTimer <= 0) patrolBark(p, nextPatrolBark(p), 1.9);
  G.evadeTimer = 0;
}

function activatePatrol(p) {
  p.state = 'search';
  p.searchTimer = 13;
  p.radioTimer = 6;
  p.path = [];
  p.pathIndex = 0;
  p.pathTimer = 0;
  p.losLost = 0;
  p.lastSeen.copy(G.player.root.position);
  if (p.barkTimer <= 0) patrolBark(p, nextPatrolBark(p), 2.2);
}

function ensurePursuers() {
  if (G.wanted <= 0) return;
  const need = Math.min(G.wanted, G.patrols.length);
  const active = G.patrols.filter((p) => p.state === 'chase' || p.state === 'search' || p.state === 'stunned');
  if (active.length >= need) return;
  const idle = G.patrols
    .filter((p) => p.state === 'patrol' || p.state === 'return')
    .sort((a, b) => (a.distToPlayer ?? 999) - (b.distToPlayer ?? 999));
  for (const p of idle) {
    if (active.length >= need) break;
    activatePatrol(p);
    active.push(p);
  }
}

function releasePatrolToRoute(p) {
  p.state = 'patrol';
  p.stunTimer = 0;
  p.path = [];
  p.pathIndex = 0;
  p.pathTimer = 0;
  p.sees = false;
  p.searchTimer = 0;
  p.radioTimer = 0;
  p.losLost = 0;
  p.speed *= 0.7;
  const f = forwardOf(p.yaw);
  const idx = closestAheadIndex(p.route, p.root.position.x, p.root.position.z, f.x, f.z, 50);
  p.routeIndex = idx;
  const pt = p.route[idx];
  p.yaw = angleTo(p.root.position.x, p.root.position.z, pt[0], pt[1]);
  p.root.rotation.set(0, p.yaw, 0);
}

function updatePatrol(p, dt) {
  if (p.barkTimer > 0) p.barkTimer -= dt;
  p.cadenceDelta = 0;
  p.turnInput = 0;
  const pos = p.root.position;

  if (p.state === 'stunned') {
    p.stunTimer -= dt;
    p.speed = Math.max(0, p.speed - 22 * dt);
    const f = forwardOf(p.yaw);
    pos.x += f.x * p.speed * dt;
    pos.z += f.z * p.speed * dt;
    pos.y += (groundHeight(pos.x, pos.z) - pos.y) * Math.min(1, dt * 12);
    p.root.rotation.set(0, p.yaw, Math.sin(G.time * 16 + p.seed) * 0.24 * clamp(p.stunTimer, 0, 1));
    if (p.stunTimer <= 0) {
      p.state = 'patrol';
      p.path = [];
      p.pathTimer = 0;
      patrolBark(p, 'ALRIGHT, WHERE WERE WE?', 1.6);
      if (G.wanted > 0) {
        p.state = 'search';
        p.searchTimer = 9;
        p.radioTimer = 3.2;
        p.lastSeen.copy(G.player.root.position);
        setPatrolPath(p, G.player.root.position.x, G.player.root.position.z);
      } else {
        const f2 = forwardOf(p.yaw);
        p.routeIndex = closestAheadIndex(p.route, pos.x, pos.z, f2.x, f2.z, 50);
        const pt = p.route[p.routeIndex];
        p.yaw = angleTo(pos.x, pos.z, pt[0], pt[1]);
      }
    }
    return;
  }

  const det = patrolDetect(p);

  if (p.state === 'patrol' || p.state === 'return') {
    if (G.wanted > 0 && det.sees && det.dist < 40) {
      setChase(p);
    } else {
      let guard = 0;
      let wp = p.route[p.routeIndex];
      let dx = wp[0] - pos.x;
      let dz = wp[1] - pos.z;
      let d = Math.hypot(dx, dz);
      while (d < 3.25 && guard++ < 5) {
        p.routeIndex = (p.routeIndex + 1) % p.route.length;
        wp = p.route[p.routeIndex];
        dx = wp[0] - pos.x;
        dz = wp[1] - pos.z;
        d = Math.hypot(dx, dz);
      }
      steerAgent(p, wp[0], wp[1], dt, 5.1, 2.45, 3.8, 8.0);
      p.cadenceDelta = dt * (2.1 + p.speed * 0.36);
      p.cadence += p.cadenceDelta;
      return;
    }
  }

  if (p.state === 'chase') {
    p.searchTimer = 11;
    if (det.sees) {
      p.lastSeen.copy(G.player.root.position);
      p.losLost = 0;
    } else {
      p.losLost += dt;
      if (p.losLost > 0.26) {
        p.state = 'search';
        p.searchTimer = 10.5;
        p.radioTimer = 2.8;
        p.path = [];
        p.pathIndex = 0;
        p.pathTimer = 0;
        setPatrolPath(p, p.lastSeen.x, p.lastSeen.z);
        patrolBark(p, 'WHERE’D THAT BEAK GO?', 1.8);
      }
    }
  }

  if (p.state === 'chase') {
    const speed = 13.7 + G.wanted * 0.95 + p.skill;
    if (det.sees && det.dist < 28) {
      steerAgent(p, G.player.root.position.x, G.player.root.position.z, dt, det.dist < 4.0 ? speed * 0.42 : speed, 3.25, 9.0, 14.0);
      p.path = [];
      p.pathIndex = 0;
      p.pathTimer = 0;
    } else {
      p.pathTimer -= dt;
      if (p.pathTimer <= 0 || !p.path.length) {
        setPatrolPath(p, G.player.root.position.x, G.player.root.position.z);
        p.pathTimer = 0.44;
      }
      followPatrolPath(p, dt, speed);
    }
    p.cadenceDelta = dt * (2.2 + p.speed * 0.27);
    p.cadence += p.cadenceDelta;
    return;
  }

  if (p.state === 'search') {
    p.searchTimer -= dt;
    p.radioTimer -= dt;
    if (det.sees && det.dist < 43 && G.wanted > 0) {
      setChase(p);
      p.cadenceDelta = dt * 3;
      p.cadence += p.cadenceDelta;
      return;
    }
    if (p.searchTimer <= 0) {
      releasePatrolToRoute(p);
      return;
    }
    if (p.radioTimer > 0) p.lastSeen.copy(G.player.root.position);
    const target = p.radioTimer > 0 || p.searchTimer > 7.2 ? G.player.root.position : p.lastSeen;
    p.pathTimer -= dt;
    if (p.pathTimer <= 0 || !p.path.length) {
      setPatrolPath(p, target.x, target.z);
      p.pathTimer = 0.48;
    }
    followPatrolPath(p, dt, 11.4 + G.wanted * 0.5);
    p.cadenceDelta = dt * (2.1 + p.speed * 0.32);
    p.cadence += p.cadenceDelta;
  }
}

function updatePatrols(dt) {
  for (const p of G.patrols) updatePatrol(p, dt);
}

/* ================================================================== */
/*  Wanted, consequences and clean getaways                            */
/* ================================================================== */

function addWanted(n, reason = 'theft') {
  const prev = G.wanted;
  G.wanted = Math.min(3, G.wanted + n);
  G.wantedPeak = Math.max(G.wantedPeak, G.wanted);
  G.evadeTimer = 0;
  G.bustMeter = Math.max(0, G.bustMeter * 0.35);
  ensurePursuers();
  audio.setMode('heat');
  updateRadioUI();
  if (prev > 0) {
    showToast({
      eyebrow: `HEAT LEVEL ${G.wanted}`,
      title: G.wanted >= 3 ? 'MAX HEAT — EVERYBODY’S COMING' : 'More patrols on your tail',
      sub: 'Lose line of sight for four seconds — or kick the cuffs off.',
      tone: 'danger',
      mark: '★',
    });
  }
  void reason;
}

function clearWanted(reason = 'evaded') {
  if (G.wanted <= 0) return;
  G.wanted = 0;
  G.spotted = false;
  G.evadeTimer = 0;
  G.bustMeter = 0;
  G.bustCop = null;
  G.sirenLevel = 0;
  audio.setChase(0);
  audio.setMode('cruise');
  for (const p of G.patrols) {
    releasePatrolToRoute(p);
    p.barkText = '';
    p.barkTimer = 0;
  }
  updateRadioUI();
  if (reason === 'evaded') {
    G.shiftEscapes++;
    const prev = G.shiftBank;
    const bonus = 150;
    G.shiftBank += bonus;
    audio.sfx('evade');
    const pos = G.player.root.position;
    particles.burstStars(new V3(pos.x, pV(pos) + 3.0, pos.z), 7, '#ffe078');
    particles.burstCash(new V3(pos.x, pV(pos) + 2.2, pos.z), 10);
    showToast({
      eyebrow: `CLEAN GETAWAY · +$${bonus}`,
      title: 'OFF THE HOOK!',
      sub: G.hot ? `You’re clean for now. Fence ${G.hotName} at Big Tuna’s for ${fmtMoney(G.hotValue)}.` : 'The patrol lost the scent. Use the quiet — or don’t.',
      tone: 'cool',
      mark: '✓',
      hero: true,
    });
    checkBankProgress(prev, G.shiftBank, true);
  }
}

function pV(pos) {
  return pos.y;
}

function updateWantedSystem(dt) {
  if (G.wanted <= 0) {
    G.spotted = false;
    G.evadeTimer = 0;
    G.bustMeter = Math.max(0, G.bustMeter - dt * 2.2);
    G.bustCop = null;
    return;
  }
  ensurePursuers();
  let seen = false;
  let nearest = Infinity;
  let nearCop = null;
  let activeCount = 0;
  for (const c of G.patrols) {
    if (c.state === 'chase' || c.state === 'search' || c.state === 'stunned') activeCount++;
    if (c.state === 'chase' && c.sees) seen = true;
    if (c.state === 'chase' || c.state === 'search') {
      const d = c.distToPlayer ?? 999;
      if (d < nearest) {
        nearest = d;
        nearCop = c;
      }
    }
  }
  G.spotted = seen;
  if (seen) G.evadeTimer = 0;
  else {
    G.evadeTimer += dt;
    if (G.evadeTimer >= G.evadeNeed) {
      clearWanted('evaded');
      return;
    }
  }
  const p = G.player;
  const canBust = nearCop && nearest < 3.2 && Math.abs(p.speed) < 9.0 && !p.boosting && p.hitCooldown <= 0;
  if (canBust) {
    G.bustMeter = Math.min(1, G.bustMeter + dt * (0.78 + (3.2 - nearest) * 0.2) * (1 - Math.min(1, Math.abs(p.speed) / 11) * 0.35));
    G.bustCop = nearCop;
  } else {
    G.bustMeter = Math.max(0, G.bustMeter - dt * 0.9);
    if (G.bustMeter <= 0) G.bustCop = null;
  }
  if (G.bustMeter >= 1) triggerBusted(G.bustCop || nearCop);
}

function finalizeShift() {
  if (G.shiftFinalized) return;
  G.shiftFinalized = true;
  const c = G.career;
  c.totalBanked += G.shiftBank;
  c.bikesLifted += G.shiftLifted;
  c.kicks += G.shiftKicks;
  c.runs += 1;
  c.bestWanted = Math.max(c.bestWanted, G.wantedPeak);
  c.bestBike = Math.max(c.bestBike, G.shiftBestDelivered || 0);
  c.bestShift = Math.max(c.bestShift, G.shiftBank);
  saveGame();
}

function triggerBusted(cop) {
  if (G.mode !== 'playing') return;
  const p = G.player;
  p.speed = 0;
  p.boosting = false;
  p.steer = 0;
  p.roll = 0;
  p.kickTime = 0;
  G.targetSnatch = null;
  G.targetKick = null;
  G.bustedInfo = {
    bank: G.shiftBank,
    lifted: G.shiftLifted,
    kicks: G.shiftKicks,
    distance: G.shiftDistance,
    impounded: G.hot ? { name: G.hotName, value: G.hotValue } : null,
  };
  const prevBest = G.shiftStartBest;
  finalizeShift();
  G.newBestFlag = G.bustedInfo.bank > prevBest && G.bustedInfo.bank > 0;
  G.wanted = 0;
  G.spotted = false;
  G.bustMeter = 1;
  G.bustCop = null;
  G.sirenLevel = 0;
  G.mode = 'busted';
  G.orbitAngle = p.yaw - 0.66;
  G.orbitBase = G.orbitAngle;
  for (const c of G.patrols) {
    c.state = 'patrol';
    c.sees = false;
    c.speed = 0;
    c.path = [];
    c.pathText = '';
    c.barkText = '';
    c.barkTimer = 0;
    c.cadenceDelta = 0;
  }
  if (cop) {
    cop.root.visible = true;
    // the arresting officer stops nearby, looking smug
    cop.speed = 0;
    cop.sees = false;
  }
  audio.setChase(0);
  audio.setMode('cruise');
  audio.setPaused(false);
  audio.sfx('busted');
  const pos = p.root.position;
  particles.burstFeathers(new V3(pos.x, pos.y + 2.2, pos.z), null, 14, 0.8);
  updateRadioUI();
  showBustedOverlay();
  syncOverlayClasses();
}

function deliverBike() {
  const p = G.player;
  const value = G.hotValue;
  const name = G.hotName;
  const prev = G.shiftBank;
  G.shiftBank += value;
  G.shiftDeliveries++;
  G.shiftBestDelivered = Math.max(G.shiftBestDelivered || 0, value);
  G.hot = false;
  G.hotBikeId = null;
  G.hotName = '';
  G.hotValue = 0;
  switchPlayerBike('loaner');
  p.speed = Math.min(p.speed, 5.4) * 0.55;
  p.steer *= 0.35;
  p.mouthT = 0.4;
  const fx = world.fence.x;
  const fz = world.fence.z;
  particles.burstCash(new V3(fx, 2.2, fz), 32);
  particles.burstSparks(new V3(fx, 2.3, fz), '#ffe078', 12, 1.1);
  particles.burstStars(new V3(fx, 3.4, fz), 7, '#ffe078');
  audio.sfx('cash');
  G.shake = Math.max(G.shake, 0.26);
  G.hitStop = Math.max(G.hitStop, 0.035);
  fenceBark('PLEASURE DOING BUSINESS! Here’s a loaner. Don’t scratch it.', 3.2);
  showToast({
    eyebrow: 'SOLD TO BIG TUNA',
    title: `+${fmtMoney(value)} · ${name}`,
    sub: 'He slides you The Squeaker and a knowing wink. Now go find a bigger haul.',
    tone: 'gold',
    mark: '$',
    hero: value >= 3500,
  });
  checkBankProgress(prev, G.shiftBank, false);
  updateRideCard(true);
}

function checkBankProgress(prev, next, fromEscape = false) {
  const c = G.career;
  if (next > c.bestShift) c.bestShift = next;
  const oldRank = rankFor(prev);
  const newRank = rankFor(next);
  if (newRank.name !== oldRank.name) {
    const pp = G.player.root.position;
    audio.sfx('level');
    particles.burstStars(new V3(pp.x, pp.y + 3.2, pp.z), 9, '#ffe078');
    if (newRank.name === 'COAST KING') particles.burstCash(new V3(pp.x, pp.y + 2.5, pp.z), 18);
    showToast({
      eyebrow: 'NEW RANK',
      title: newRank.name,
      sub: newRank.blurb,
      tone: 'gold',
      mark: '★',
      duration: 4200,
    });
  } else if (fromEscape) {
    // keep the clean-getaway banner as the star of the moment
  }
  saveGame();
}

function fenceBark(text, time = 3.0) {
  G.fenceBarkText = text;
  G.fenceBarkTimer = time;
}

function updateFence(dt) {
  const p = G.player;
  const dx = world.fence.x - p.root.position.x;
  const dz = world.fence.z - p.root.position.z;
  const dist = Math.hypot(dx, dz);
  G.fenceDist = dist;
  G.fenceNear = dist < world.fence.radius + 5.6;
  G.fenceIn = dist < world.fence.radius;
  if (G.fenceIn && G.hot && G.wanted === 0) {
    G.fenceCooldown = 2.4;
    deliverBike();
  } else if (G.fenceIn && G.fenceCooldown <= 0) {
    if (G.hot && G.wanted > 0) {
      G.fenceCooldown = 2.8;
      G.fenceNagCooldown = 5.8;
      fenceBark('TOO HOT TO HOCK! Lose the patrol first, hotshot.');
      audio.sfx('squawk', { pitch: 0.72, gain: 0.055 });
      showToast({
        eyebrow: 'BIG TUNA SAYS NO',
        title: 'TOO HOT TO HOCK!',
        sub: 'Lose the patrol before he’ll touch it. The ring stays dark until you do.',
        tone: 'danger',
        mark: '!',
      });
    } else {
      G.fenceCooldown = 3.6;
      G.fenceNagCooldown = 9;
      fenceBark('COME BACK WITH SOMETHING HOT — I only buy stolen.');
      audio.sfx('squawk', { pitch: 0.68, gain: 0.05 });
      showToast({
        eyebrow: 'BIG TUNA’S PAWN & PEDALS',
        title: 'Bring me something hot',
        sub: 'No hot bike, no sale. He only buys freshly lifted rides.',
        tone: 'cool',
        mark: '$',
      });
    }
  } else if (G.fenceNear && G.wanted > 0 && G.hot && G.fenceNagCooldown <= 0) {
    fenceBark('NOT WHILE THEY’RE WATCHING!');
    G.fenceNagCooldown = 8;
  }
  if (G.fenceBarkTimer <= 0) G.fenceBarkText = '';
}

/* ================================================================== */
/*  Rig animation                                                      */
/* ================================================================== */

function updateRigVisuals(dt) {
  const p = G.player;
  if (p.bike && p.rider) {
    const st = BIKE_SPECS[p.bikeId].stats;
    const speedNorm = Math.min(1, Math.abs(p.speed) / st.boostSpeed);
    const kickProg = p.kickTime > 0 ? Math.min(1, p.kickTime / p.kickDur) : 0;
    poseRider(p.rider, {
      time: G.time,
      speed: p.speed,
      speedNorm,
      pedaling: p.pedaling,
      boosting: p.boosting,
      steer: p.steer,
      kick: kickProg,
      kickSide: p.kickSide,
      dazed: 0,
      wreck: false,
      mouthOpen: Math.min(1, p.mouthT * 2.2 + (p.boosting ? 0.32 : 0)),
      cadenceDelta: p.cadenceDelta || 0,
    });
    updateBikeVisual(p.bike, {
      time: G.time,
      speedNorm: p.speed,
      cadence: p.cadence,
      dt,
      pedaling: p.pedaling,
      boosting: p.boosting,
    });
  }
  for (const r of G.rivals) {
    if (!r.root.visible || !r.bike) continue;
    if (r.state === 'riding' || r.state === 'loose') {
      updateBikeVisual(r.bike, {
        time: G.time,
        speedNorm: r.speed,
        cadence: r.cadence,
        dt: r.state === 'riding' ? dt : dt * 0.5,
        pedaling: r.state === 'riding',
        boosting: false,
      });
      for (const rd of r.riders) {
        if (rd.root.parent === r.root) {
          poseRider(rd, {
            time: G.time,
            speed: r.speed,
            speedNorm: Math.min(1, r.speed / 13),
            pedaling: r.state === 'riding',
            boosting: false,
            steer: r.steerVis || 0,
            kick: 0,
            kickSide: 1,
            dazed: 0,
            wreck: false,
            mouthOpen: r.barkTimer > 0 ? 0.55 : 0,
            cadenceDelta: r.cadenceDelta || 0,
          });
        }
      }
    }
  }
  for (const c of G.patrols) {
    if (!c.root.visible || !c.bike || !c.rider) continue;
    const stunned = c.state === 'stunned';
    const chase = c.state === 'chase' || c.state === 'search';
    updateBikeVisual(c.bike, {
      time: G.time,
      speedNorm: stunned ? 0 : c.speed,
      cadence: c.cadence,
      dt: stunned ? dt * 0.25 : dt,
      pedaling: !stunned,
      boosting: false,
      sirenPhase: G.time * 1.1,
      lightsActive: chase,
    });
    poseRider(c.rider, {
      time: G.time,
      speed: c.speed,
      speedNorm: Math.min(1, c.speed / 15),
      pedaling: !stunned,
      boosting: false,
      steer: c.turnInput || 0,
      kick: 0,
      kickSide: 1,
      dazed: stunned ? Math.min(1, 0.35 + Math.max(0, c.stunTimer) / 2.2) : 0,
      wreck: false,
      mouthOpen: c.barkTimer > 0 ? 0.62 : 0,
      cadenceDelta: c.cadenceDelta || 0,
    });
  }
}

function hideTargetMarkers() {
  if (targetRing) targetRing.visible = false;
  if (targetPointer) targetPointer.visible = false;
}

function updateTargetMarkers(dt) {
  if (!targetRing) return;
  if (G.mode !== 'playing') {
    hideTargetMarkers();
    return;
  }
  const t = G.targetSnatch || G.targetKick;
  if (!t) {
    hideTargetMarkers();
    return;
  }
  const a = t.actor;
  const spec = t.kind === 'patrol' ? BIKE_SPECS.patrol : BIKE_SPECS[a.def.bike];
  const info = TIER_INFO[spec.tier] || TIER_INFO.patrol;
  const color = t.kind === 'patrol' ? '#ff8274' : info.color;
  const pos = a.root.position;
  targetRing.position.set(pos.x, pos.y + 0.08, pos.z);
  const s = 1 + Math.sin(G.time * 4.2) * 0.035;
  targetRing.scale.set(s, s, 1);
  targetRing.material.color.set(color);
  targetRing.userData.outer.material.color.set(color);
  targetRing.userData.outer.rotation.x = 0;
  targetRing.userData.outer.scale.setScalar(1.02 + Math.sin(G.time * 3.1 + 1) * 0.06);
  targetRing.visible = true;
  const loose = t.kind === 'rival' && a.state === 'loose';
  targetPointer.position.set(pos.x, pos.y + (loose ? 3.5 : 5.08) + Math.sin(G.time * 3.4) * 0.13, pos.z);
  targetPointer.material.color.set(color);
  targetPointer.rotation.y += dt * 2.2;
  targetPointer.visible = true;
}

/* ================================================================== */
/*  Camera                                                             */
/* ================================================================== */

function baseFovForAspect(aspect) {
  if (aspect < 0.82) return 76;
  if (aspect < 1.25) return 64;
  if (aspect < 1.6) return 61;
  return 58;
}

function updateCamera(dt) {
  const p = G.player;
  if (!p) return;
  const rootPos = p.root.position;
  const st = BIKE_SPECS[p.bikeId].stats;

  if (G.mode === 'busted') {
    G.orbitAngle += dt * 0.42;
    const r = 6.7 + Math.sin(G.time * 0.35) * 0.45;
    const ang = G.orbitAngle;
    const desired = _v1.set(rootPos.x + Math.sin(ang) * r, rootPos.y + 2.75 + Math.sin(G.time * 0.45) * 0.35, rootPos.z + Math.cos(ang) * r);
    if (G.camSnap) {
      G.camSnap = false;
      G.camPos.copy(desired);
      G.camLook.set(rootPos.x, rootPos.y + 2.25, rootPos.z);
    } else {
      G.camPos.lerp(desired, 1 - Math.exp(-2.4 * dt));
      G.camLook.lerp(_v2.set(rootPos.x, rootPos.y + 2.25, rootPos.z), 1 - Math.exp(-3.4 * dt));
    }
    camera.position.copy(G.camPos);
    camera.lookAt(G.camLook);
    const tf = 51;
    camera.fov += (tf - camera.fov) * (1 - Math.exp(-3 * dt));
    camera.updateProjectionMatrix();
    return;
  }

  if (G.camSnap) G.camYaw = p.yaw;
  const diff = wrapAngle(p.yaw - G.camYaw);
  if (!G.camSnap) G.camYaw += diff * (1 - Math.exp(-7.2 * dt));
  const f = forwardOf(G.camYaw);
  const r = rightOf(G.camYaw);
  const baseFov = baseFovForAspect(camera.aspect);
  const speedN = Math.min(1, Math.abs(p.speed) / st.boostSpeed);
  const portrait = camera.aspect < 0.82;
  const compact = camera.aspect < 1.25;
  const dist = (portrait ? 9.6 : compact ? 8.1 : 6.8) + speedN * 0.7 + (p.boosting ? 0.7 : 0);
  const height = (portrait ? 4.85 : compact ? 4.1 : 3.58) + speedN * 0.16 - (p.boosting ? 0.08 : 0);
  const rightOff = portrait ? 0.06 : compact ? 0.42 : 0.5;
  const lookRight = portrait ? 1.85 : compact ? 1.35 : 1.68;
  const desired = _v1.set(
    rootPos.x - f.x * dist + r.x * rightOff,
    rootPos.y + height,
    rootPos.z - f.z * dist + r.z * rightOff
  );
  // Keep the camera out of buildings and kiosks: pull it in along the boom
  // when a wall would otherwise sit between the camera and the rider.
  let camT = 1;
  for (const c of world.colliders) {
    if (c.noLOS && c.tag !== 'kiosk' && c.tag !== 'tower' && c.tag !== 'ticketBooth') continue;
    const box = {
      minX: c.minX - 0.42,
      maxX: c.maxX + 0.42,
      minZ: c.minZ - 0.42,
      maxZ: c.maxZ + 0.42,
    };
    const tHit = raySegmentAABB(rootPos.x, rootPos.z, desired.x, desired.z, box);
    if (tHit !== null && tHit > 0.06 && tHit < camT) camT = tHit;
  }
  if (camT < 1) {
    const tt = Math.max(0.12, camT - 0.04);
    desired.x = rootPos.x + (desired.x - rootPos.x) * tt;
    desired.z = rootPos.z + (desired.z - rootPos.z) * tt;
    desired.y += (1 - tt) * 1.15;
  }
  const look = _v2.set(
    rootPos.x + f.x * (2.7 + speedN * 1.8) + r.x * lookRight,
    rootPos.y + 2.22 + (p.boosting ? 0.06 : 0),
    rootPos.z + f.z * (2.7 + speedN * 1.8) + r.z * lookRight
  );
  if (G.camSnap) {
    G.camSnap = false;
    G.camPos.copy(desired);
    G.camLook.copy(look);
    camera.fov = baseFov;
  }
  G.camPos.lerp(desired, 1 - Math.exp(-(p.boosting ? 8.4 : 7.2) * dt));
  G.camLook.lerp(look, 1 - Math.exp(-10 * dt));
  G.shake += (0 - G.shake) * (1 - Math.exp(-7.5 * dt));
  if (G.shake < 0.001) G.shake = 0;
  camera.position.copy(G.camPos);
  if (G.shake > 0.001) {
    const s = G.time;
    camera.position.x += (Math.sin(s * 59) + Math.sin(s * 97 + 1.1)) * 0.5 * G.shake * 0.15;
    camera.position.y += Math.sin(s * 71 + 2.1) * G.shake * 0.12;
    camera.position.z += Math.cos(s * 67 + 0.6) * G.shake * 0.13;
  }
  camera.lookAt(G.camLook);
  camera.rotateZ(-p.steer * 0.018 - p.roll * 0.045);
  const targetFov = baseFov + speedN * 3.6 + (p.boosting ? 7.5 : 0) - (G.slowmo > 0 ? 1.2 : 0);
  camera.fov += (targetFov - camera.fov) * (1 - Math.exp(-4.8 * dt));
  camera.updateProjectionMatrix();
}

/* ================================================================== */
/*  Toasts, overlays, pause and busted flows                           */
/* ================================================================== */

function showToast(opts) {
  const { eyebrow = '', title = '', sub = '', tone = 'good', mark = '!', hero = false, duration } = opts;
  const el = document.createElement('div');
  el.className = `toast ${tone}${hero ? ' hero' : ''}`;
  const markEl = document.createElement('div');
  markEl.className = 't-mark';
  markEl.textContent = mark;
  const copy = document.createElement('div');
  copy.className = 'toast-copy';
  const eb = document.createElement('span');
  eb.className = 'toast-eyebrow';
  eb.textContent = eyebrow;
  const ti = document.createElement('span');
  ti.className = 'toast-title';
  ti.textContent = title;
  copy.appendChild(eb);
  copy.appendChild(ti);
  if (sub) {
    const su = document.createElement('span');
    su.className = 'toast-sub';
    su.textContent = sub;
    copy.appendChild(su);
  }
  el.appendChild(markEl);
  el.appendChild(copy);
  if (hero) {
    while (els.toasts.firstChild) els.toasts.removeChild(els.toasts.firstChild);
  }
  while (els.toasts.children.length >= 2) {
    els.toasts.removeChild(els.toasts.firstChild);
  }
  els.toasts.appendChild(el);
  G.toasts.push({ at: G.time, title });
  if (G.toasts.length > 6) G.toasts.shift();
  const dur = duration ?? (hero ? 3700 : 2900);
  setTimeout(() => {
    el.classList.add('out');
    setTimeout(() => el.remove(), 340);
  }, dur);
}

function playIntro(kicker, title, sub) {
  els.introKicker.textContent = kicker;
  els.introTitle.textContent = title;
  els.introSub.textContent = sub;
  els.introCard.classList.remove('show');
  void els.introCard.offsetWidth;
  els.introCard.classList.add('show');
  clearTimeout(G.introTimer);
  G.introTimer = setTimeout(() => els.introCard.classList.remove('show'), 4500);
}

/* ------------------------------------------------------------------ */
/*  Cinematic title card                                               */
/* ------------------------------------------------------------------ */

function updateTitleUI() {
  const best = G.career.bestShift || 0;
  const hasCareer = G.career.runs > 0 || best > 0 || G.career.bikesLifted > 0;
  els.titleRank.textContent = rankFor(best).name;
  els.titleBanked.textContent = fmtMoney(G.career.totalBanked || 0);
  els.titleBest.textContent = fmtMoney(best);
  els.titleLifted.textContent = String(G.career.bikesLifted || 0);
  els.titleStartLabel.textContent = hasCareer ? 'KEEP RIDING' : 'START RIDING';
  els.titleStartHint.textContent = hasCareer ? `CONTINUE · BEST SHIFT ${fmtMoney(best)}` : 'SHIFT 1 · GOLDEN HOUR';
  els.titleSoundLabel.textContent = G.settings.muted ? 'SOUND OFF' : 'SOUND ON';
  els.titleSound.classList.toggle('off', G.settings.muted);
}

function updateTitleCamera(dt, snap = false) {
  const aspect = camera.aspect;
  const portrait = aspect < 0.82;
  const compact = aspect < 1.25;
  const targetFov = portrait ? 60 : compact ? 55 : 52;
  const t = G.time;
  const portraitLift = portrait ? 0.35 : 0;
  const cx = HERO.camX + Math.sin(t * 0.13) * 0.22 + (portrait ? 0.45 : 0);
  const cy = HERO.camY + Math.sin(t * 0.21) * 0.07 + (portrait ? 0.5 : 0);
  const cz = HERO.camZ + Math.cos(t * 0.16) * 0.14 - (portrait ? 0.8 : 0);
  const lx = HERO.lookX + Math.sin(t * 0.17) * 0.09 + (portrait ? 0.75 : 0);
  const ly = HERO.lookY + Math.sin(t * 0.19) * 0.06 + portraitLift;
  camera.position.set(cx, cy, cz);
  camera.lookAt(lx, ly, HERO.lookZ);
  if (snap) camera.fov = targetFov;
  else camera.fov += (targetFov - camera.fov) * (1 - Math.exp(-3 * dt));
  camera.updateProjectionMatrix();
}

function closeTitleHow() {
  els.titleHowPanel.classList.remove('open');
  els.titleHowPanel.setAttribute('aria-hidden', 'true');
  if (G.mode === 'title') {
    try {
      els.titleStart.focus({ preventScroll: true });
    } catch (err) {
      /* ignore */
    }
  }
}

function openTitleHow() {
  els.titleHowPanel.classList.add('open');
  els.titleHowPanel.setAttribute('aria-hidden', 'false');
  setTimeout(() => {
    try {
      els.titleHowClose.focus({ preventScroll: true });
    } catch (err) {
      /* ignore */
    }
  }, 80);
}

function queueWelcomeToast() {
  clearTimeout(G.welcomeTimer);
  if (G.touch) return;
  G.welcomeTimer = setTimeout(() => {
    if (G.mode === 'playing' && G.toasts.length === 0) {
      showToast({
        eyebrow: 'SHIFT 1 · MARIGOLD MILE',
        title: 'Babs is 19 m ahead — go say hi',
        sub: 'Hold W to pedal. Pull alongside, then E to snatch or F to kick.',
        tone: 'cool',
        mark: '◆',
        duration: 4200,
      });
    }
  }, 1400);
}

function enterTitle() {
  G.mode = 'title';
  clearTimeout(G.introTimer);
  clearTimeout(G.welcomeTimer);
  els.introCard.classList.remove('show');
  while (els.toasts.firstChild) els.toasts.removeChild(els.toasts.firstChild);
  G.toasts.length = 0;
  els.pauseScreen.classList.remove('open');
  els.bustedScreen.classList.remove('open');
  els.pauseScreen.setAttribute('aria-hidden', 'true');
  els.bustedScreen.setAttribute('aria-hidden', 'true');
  closeTitleHow();
  els.titleScreen.classList.add('open');
  els.titleScreen.setAttribute('aria-hidden', 'false');
  syncOverlayClasses();
  audio.setPaused(true);
  const p = G.player;
  p.root.position.set(HERO.x, groundHeight(HERO.x, HERO.z), HERO.z);
  p.yaw = HERO.yaw;
  p.speed = 0;
  p.steer = 0;
  p.roll = 0;
  p.boosting = false;
  p.pedaling = true;
  p.cadence = 0;
  p.cadenceDelta = 0;
  p.root.rotation.set(0, HERO.yaw, 0);
  if (p.rider) p.rider.lookBias = HERO.lookBias;
  G.targetSnatch = null;
  G.targetKick = null;
  G.spotted = false;
  G.camSnap = true;
  updateRigVisuals(0.016);
  updateTitleCamera(0.016, true);
  updateTitleUI();
  setTimeout(() => {
    if (G.mode !== 'title' || els.titleHowPanel.classList.contains('open')) return;
    try {
      els.titleStart.focus({ preventScroll: true });
    } catch (err) {
      /* ignore */
    }
  }, 500);
}

function beginFromTitle() {
  if (G.mode !== 'title' || G.fade) return;
  closeTitleHow();
  ensureAudio();
  G.fade = true;
  input.keys.clear();
  els.fadeCurtain.classList.add('on');
  els.titleScreen.classList.add('leaving');
  audio.sfx('ui');
  setTimeout(() => {
    els.titleScreen.classList.remove('open', 'leaving');
    els.titleScreen.setAttribute('aria-hidden', 'true');
    performReset(true);
    els.fadeCurtain.classList.remove('on');
    G.fade = false;
    G.lastNow = performance.now();
    audio.sfx('start');
    queueWelcomeToast();
  }, 390);
}

function syncOverlayClasses() {
  const open = els.pauseScreen.classList.contains('open') || els.bustedScreen.classList.contains('open');
  els.app.classList.toggle('overlay-open', open);
  els.app.classList.toggle('is-paused', G.mode === 'paused');
  els.app.classList.toggle('is-busted', G.mode === 'busted');
  els.app.classList.toggle('title-open', G.mode === 'title');
}

function showBustedOverlay() {
  const info = G.bustedInfo;
  els.bustedCase.textContent = String(1042 + ((G.shiftNumber * 37) % 8999)).padStart(4, '0');
  let quip = BUSTED_QUIPS[Math.floor(Math.random() * BUSTED_QUIPS.length)];
  if (quip === G.lastQuip) quip = BUSTED_QUIPS[(BUSTED_QUIPS.indexOf(quip) + 1) % BUSTED_QUIPS.length];
  G.lastQuip = quip;
  els.bustedQuip.textContent = quip;
  els.bustedBank.textContent = fmtMoney(info.bank);
  els.bustedBestFlag.classList.toggle('hidden', !G.newBestFlag);
  els.bustedImpounded.textContent = info.impounded ? fmtMoney(info.impounded.value) : '—';
  els.bustedImpoundedName.textContent = info.impounded ? `${info.impounded.name} · “finders keepers”` : 'Nothing hot on you';
  els.bustedLifted.textContent = String(info.lifted);
  els.bustedBest.textContent = fmtMoney(G.career.bestShift);
  els.bustedDistance.textContent = `${(info.distance / 1000).toFixed(2)} km`;
  els.bustedKicks.textContent = String(info.kicks);
  els.bustedRank.textContent = rankFor(info.bank).name;
  els.bustedScreen.classList.add('open');
  els.bustedScreen.setAttribute('aria-hidden', 'false');
  setTimeout(() => {
    if (G.mode !== 'busted') return;
    try {
      els.againBtn.focus({ preventScroll: true });
    } catch (err) {
      /* ignore */
    }
  }, 280);
}

function updateTouchToggleLabel() {
  if (!els.touchToggle) return;
  els.touchToggle.textContent = `TOUCH CONTROLS: ${G.settings.touchMode.toUpperCase()}`;
  els.touchToggle.classList.toggle('off', G.settings.touchMode === 'off');
}

function updatePauseUI() {
  els.pauseBank.textContent = fmtMoney(G.shiftBank);
  els.pauseBest.textContent = fmtMoney(Math.max(G.career.bestShift, G.shiftBank));
  els.pauseLifted.textContent = String(G.shiftLifted);
  els.pauseKicks.textContent = String(G.shiftKicks);
  els.pauseRank.textContent = rankFor(G.shiftBank).name;
  const mv = Math.round(G.settings.music * 100);
  const sv = Math.round(G.settings.sfx * 100);
  els.musicSlider.value = String(mv);
  els.sfxSlider.value = String(sv);
  els.musicOut.textContent = `${mv}%`;
  els.sfxOut.textContent = `${sv}%`;
  els.muteToggle.textContent = `SOUND: ${G.settings.muted ? 'OFF' : 'ON'}`;
  els.muteToggle.classList.toggle('off', G.settings.muted);
  updateTouchToggleLabel();
  els.pauseRadioTitle.textContent = G.wanted > 0 ? 'Heatwave (Pursuit Mix)' : 'Marigold Cruise';
  els.pauseRadioSub.textContent =
    G.wanted > 0
      ? 'Original soundtrack · faster, louder, significantly more sirens'
      : 'Original soundtrack · synths, steel drums & questionable decisions';
}

function updateRadioUI() {
  const running = Boolean(audio.available && audio.ctx && audio.ctx.state === 'running' && !audio.paused);
  const track = G.wanted > 0 ? 'Heatwave (Pursuit Mix)' : 'Marigold Cruise';
  if (G.ui.radioTrack !== track) {
    G.ui.radioTrack = track;
    els.radioTrack.textContent = track;
  }
  els.radioStation.textContent = 'VICE FM 98.6';
  const muted = G.settings.muted;
  els.radioEq.classList.toggle('muted', muted || !running);
  els.radioEq.classList.toggle('paused', G.mode === 'paused');
  els.radioChip.classList.toggle('muted', muted || !running);
  els.radioHint.textContent = muted ? 'MUTED' : !running ? (audio.state === 'suspended' ? 'TAP TO RESUME' : 'TAP FOR SOUND') : 'ON AIR';
  if (G.mode === 'paused') updatePauseUI();
}

function toggleMute() {
  G.settings.muted = !G.settings.muted;
  audio.setMuted(G.settings.muted);
  saveGame();
  updatePauseUI();
  updateRadioUI();
  audio.sfx('ui');
}

function togglePause() {
  if (!G.ready || G.fade || G.restarting) return;
  if (G.mode === 'playing') {
    G.mode = 'paused';
    ensureAudio();
    audio.setPaused(true);
    audio.setChase(0);
    G.sirenLevel = 0;
    input.keys.clear();
    clearTouchInputs();
    updatePauseUI();
    els.pauseScreen.classList.add('open');
    els.pauseScreen.setAttribute('aria-hidden', 'false');
    els.pauseCard.scrollTop = 0;
    syncOverlayClasses();
    updateRadioUI();
    audio.sfx('ui');
    setTimeout(() => {
      if (G.mode !== 'paused') return;
      try {
        els.resumeBtn.focus({ preventScroll: true });
      } catch (err) {
        /* ignore */
      }
    }, 90);
  } else if (G.mode === 'paused') {
    G.mode = 'playing';
    audio.setPaused(false);
    audio.sfx('ui');
    els.pauseScreen.classList.remove('open');
    els.pauseScreen.setAttribute('aria-hidden', 'true');
    try {
      if (els.pauseScreen.contains(document.activeElement)) document.activeElement.blur();
    } catch (err) {
      /* ignore */
    }
    syncOverlayClasses();
    updateRadioUI();
    G.lastNow = performance.now();
  }
}

function restartShift() {
  if (!G.ready || G.restarting || G.fade) return;
  ensureAudio();
  G.restarting = true;
  G.fade = true;
  input.keys.clear();
  clearTouchInputs();
  audio.sfx('whoosh', { strength: 0.7, dur: 0.3 });
  els.fadeCurtain.classList.add('on');
  setTimeout(() => {
    performReset(false);
    els.fadeCurtain.classList.remove('on');
    G.fade = false;
    G.restarting = false;
    G.lastNow = performance.now();
  }, 370);
}

/* ================================================================== */
/*  Objective + contextual prompts                                     */
/* ================================================================== */

function objectiveData() {
  const p = G.player;
  const ppos = p.root.position;
  if (G.wanted > 0) {
    if (G.spotted) {
      return {
        eyebrow: `HEAT LEVEL ${G.wanted} · PATROL ON YOUR TAIL`,
        title: 'Break their line of sight',
        sub: G.hot ? 'Duck behind a building or down a side street. Keep out of sight for 4 seconds.' : 'Alleys, side streets and the back street break their sight.',
        tone: 'danger',
        icon: '!',
      };
    }
    return {
      eyebrow: `HEAT LEVEL ${G.wanted} · PATROL BLIND`,
      title: 'Stay out of sight — they’re guessing',
      sub: G.hot ? 'Four seconds hidden and the coast is clear. Boost if they get close.' : 'A tail kick can buy you a few precious seconds.',
      tone: 'danger',
      icon: '◌',
    };
  }
  if (G.hot) {
    const d = G.fenceDist;
    if (d < world.fence.radius + 5.2) {
      return {
        eyebrow: `HOT RIDE · ${fmtMoney(G.hotValue)}`,
        title: 'Roll into the golden ring',
        sub: 'Big Tuna buys first, asks never. You’ll get a loaner.',
        tone: 'gold',
        icon: '$',
      };
    }
    return {
      eyebrow: `HOT RIDE · ${G.hotName} · ${fmtMoney(G.hotValue)}`,
      title: 'Fence it at Big Tuna’s',
      sub: `Gold beacon in the alley on Marigold Mile — ${Math.max(0, Math.round(d / 5) * 5)} m away.`,
      tone: 'gold',
      icon: '$',
    };
  }
  if (G.shiftLifted === 0) {
    const babs = G.rivals.find((r) => r.id === 'babs');
    const d = babs ? Math.hypot(babs.root.position.x - ppos.x, babs.root.position.z - ppos.z) : 0;
    return {
      eyebrow: 'FIRST LIFT',
      title: 'Catch Babs on the boulevard',
      sub: d < 9 ? 'Pull alongside, then press E to snatch her ride — or F to kick.' : `She’s ${Math.max(1, Math.round(d - 3))} m ahead in the coral bike lane. Hold W to pedal.`,
      tone: 'teal',
      icon: '◆',
    };
  }
  let best = null;
  let bd = Infinity;
  for (const r of G.rivals) {
    if (r.state !== 'riding') continue;
    const d = Math.hypot(r.root.position.x - ppos.x, r.root.position.z - ppos.z);
    if (d < bd) {
      bd = d;
      best = r;
    }
  }
  if (G.shiftBank >= GOAL) {
    return {
      eyebrow: 'SHIFT GOAL CRUSHED · COAST KING',
      title: 'Bigger haul? The coast is yours',
      sub: 'Stack the bank or chase a new best shift. The gold bike is worth $8,000.',
      tone: 'gold',
      icon: '★',
    };
  }
  return {
    eyebrow: best ? `CHOOSE YOUR NEXT RIDE · ${best.def.name}` : 'ROAM THE COAST',
    title: 'Find a bigger haul',
    sub: best
      ? `Nearest: ${BIKE_SPECS[best.def.bike].name} · ${fmtMoney(BIKE_SPECS[best.def.bike].value)} — ${Math.round(bd)} m. Shop by value, speed and swagger.`
      : 'Roll the boulevard or the back street. Every pelican is fair game.',
    tone: 'teal',
    icon: '◆',
  };
}

function updateObjective() {
  if (G.mode !== 'playing') return;
  const o = objectiveData();
  const sig = `${o.eyebrow}|${o.title}|${o.sub}|${o.tone}|${o.icon}`;
  if (sig === G.objectiveSig) return;
  G.objectiveSig = sig;
  const eyebrowChanged = G.objectiveEyebrow !== o.eyebrow;
  G.objectiveEyebrow = o.eyebrow;
  els.objEyebrow.textContent = o.eyebrow;
  els.objTitle.textContent = o.title;
  els.objSub.textContent = o.sub;
  els.objIcon.textContent = o.icon;
  els.objectiveCard.dataset.tone = o.tone || 'calm';
  if (eyebrowChanged) {
    els.objectiveCard.classList.remove('flash');
    void els.objectiveCard.offsetWidth;
    els.objectiveCard.classList.add('flash');
  }
}

function buildPromptDock(sig) {
  if (sig === 'hidden' || sig === 'none') {
    els.promptDock.innerHTML = '';
    return;
  }
  let html = '';
  const st = G.targetSnatch;
  const kt = G.targetKick;
  if (st) {
    const spec = BIKE_SPECS[st.actor.def.bike];
    let title = 'SNATCH RIDE';
    let small = `${spec.name} · ${fmtMoney(spec.value)}`;
    let cls = 'primary';
    if (st.loose) {
      title = 'GRAB RIDERLESS BIKE';
      small = `${spec.name} · ${fmtMoney(spec.value)}`;
    } else if (G.hot && G.hotValue > 0) {
      if (spec.value < G.hotValue) {
        cls = 'warn';
        title = `SWAP & DITCH ${fmtMoney(G.hotValue)}`;
        small = `${spec.name} is only ${fmtMoney(spec.value)}`;
      } else if (spec.value === G.hotValue) {
        title = 'SWAP RIDES';
        small = `${spec.name} · ${fmtMoney(spec.value)} · sidegrade`;
      } else {
        title = 'UPGRADE RIDE';
        small = `${spec.name} · ${fmtMoney(spec.value)} — upgrade`;
      }
    }
    html += `<button class="prompt-btn ${cls} prompt-snatch" type="button" data-action="snatch"><span class="prompt-key">E</span><span class="prompt-text"><b>${title}</b><small>${small}</small></span></button>`;
  }
  if (kt) {
    const isPatrol = kt.kind === 'patrol';
    const cls = st ? 'secondary' : 'primary';
    const title = isPatrol ? 'KICK THE PATROL' : 'TAIL KICK';
    const small = isPatrol ? 'Stun them · +20 boost' : 'Send them tumbling · +32 boost';
    html += `<button class="prompt-btn ${cls} prompt-kick" type="button" data-action="kick"><span class="prompt-key">F</span><span class="prompt-text"><b>${title}</b><small>${small}</small></span></button>`;
  }
  if (G.hot && G.wanted > 0 && G.fenceNear) {
    html += '<div class="dock-chip warn">TOO HOT TO HOCK<small>Lose the patrol before Big Tuna will touch it.</small></div>';
  } else if (G.hot && G.wanted === 0 && G.fenceNear) {
    html += `<div class="dock-chip gold">FENCE RING AHEAD<small>Roll in to sell ${G.hotName} for ${fmtMoney(G.hotValue)}.</small></div>`;
  }
  if (!html && sig === 'hints') {
    html +=
      '<span class="dock-hint"><kbd>W</kbd> PEDAL</span>' +
      '<span class="dock-hint"><kbd>A</kbd><kbd>D</kbd> STEER</span>' +
      '<span class="dock-hint"><kbd>SPACE</kbd> BOOST</span>';
  }
  els.promptDock.innerHTML = html;
}

function updatePromptDock() {
  let sig = 'hidden';
  if (G.mode === 'playing') {
    const parts = [];
    const st = G.targetSnatch;
    const kt = G.targetKick;
    if (st) parts.push(`s:${st.actor.id}:${st.loose ? 1 : 0}:${G.hot ? G.hotValue : 0}:${st.actor.def.bike}`);
    if (kt) parts.push(`k:${kt.kind}:${kt.actor.id}`);
    if (G.fenceNear || G.fenceIn) parts.push(`f:${G.hot ? 1 : 0}:${G.wanted > 0 ? 1 : 0}:${G.fenceIn ? 1 : 0}:${G.hotName}:${G.hotValue}`);
    if (parts.length === 0 && !G.player.hasMoved && G.hintsTimer > 0) parts.push('hints');
    sig = parts.join('|') || 'none';
  }
  if (sig === G.promptsSig) return;
  G.promptsSig = sig;
  buildPromptDock(sig);
}

/* ================================================================== */
/*  World-space tags                                                   */
/* ================================================================== */

function createWorldTagElements() {
  els.worldTags.innerHTML = '';
  const make = (cls, tier) => {
    const el = document.createElement('div');
    el.className = `wtag ${cls}`;
    if (tier) el.dataset.tier = tier;
    el.innerHTML =
      '<div class="wtag-bubble">' +
      '<div class="wtag-top"><span class="wtag-name"></span><span class="wtag-value"></span></div>' +
      '<div class="wtag-sub"></div>' +
      '</div><div class="wtag-tip"></div>';
    els.worldTags.appendChild(el);
    return {
      el,
      key: '',
      refs: {
        name: el.querySelector('.wtag-name'),
        value: el.querySelector('.wtag-value'),
        sub: el.querySelector('.wtag-sub'),
      },
    };
  };
  for (const r of G.rivals) r.tag = make('rival', BIKE_SPECS[r.def.bike].tier);
  for (const p of G.patrols) p.tag = make('patrol', 'patrol');
  G.fenceTag = make('fence', 'gold');
}

function applyTag(tag, cls, name, value, sub) {
  const key = `${cls}|${name}|${value}|${sub}`;
  if (tag.key === key) return;
  tag.key = key;
  tag.el.className = cls;
  tag.refs.name.textContent = name;
  tag.refs.value.textContent = value;
  tag.refs.sub.textContent = sub;
}

const _tagOut = { x: 0, y: 0 };

function projectToScreen(x, y, z, out) {
  const vx = x - camera.position.x;
  const vy = y - camera.position.y;
  const vz = z - camera.position.z;
  if (vx * _camDir.x + vy * _camDir.y + vz * _camDir.z < 0.7) return false;
  _v3.set(x, y, z).project(camera);
  if (_v3.z < -1 || _v3.z > 1) return false;
  out.x = (_v3.x * 0.5 + 0.5) * G.viewW;
  out.y = (-_v3.y * 0.5 + 0.5) * G.viewH;
  return out.x > -130 && out.x < G.viewW + 130 && out.y > -70 && out.y < G.viewH + 100;
}

function updateWorldTags() {
  if (G.mode === 'paused' || !G.player) return;
  camera.getWorldDirection(_camDir);
  const px = G.player.root.position.x;
  const pz = G.player.root.position.z;
  const maxDist = G.touch ? 48 : 82;
  const out = _tagOut;
  const candidates = [];
  const shownMap = new Map();
  const add = (tag, cls, name, value, sub, dist, priority, width) => {
    candidates.push({ tag, cls, name, value, sub, x: out.x, y: out.y, dist, priority, w: width });
  };

  for (const r of G.rivals) {
    const tag = r.tag;
    if (!tag) continue;
    const dist = Math.hypot(r.root.position.x - px, r.root.position.z - pz);
    const spec = BIKE_SPECS[r.def.bike];
    if (r.barkTimer > 0 && r.state !== 'riding' && dist < maxDist + 10) {
      if (projectToScreen(r.root.position.x, r.root.position.y + 4.95, r.root.position.z, out)) {
        add(tag, 'wtag rival visible barking', r.barkText, '', '', dist, 0, Math.min(206, Math.max(120, r.barkText.length * 6.6 + 26)));
      }
    } else if (r.state === 'riding' && dist < maxDist) {
      if (projectToScreen(r.root.position.x, r.root.position.y + 4.95, r.root.position.z, out)) {
        let cls = 'wtag rival visible';
        const ready = (G.targetSnatch && G.targetSnatch.actor === r) || (G.targetKick && G.targetKick.actor === r);
        if (ready) cls += ' ready';
        if (dist > maxDist * 0.76) cls += ' dim';
        const tier = TIER_INFO[spec.tier] || TIER_INFO.standard;
        const name = r.def.name.toUpperCase();
        const value = fmtMoney(spec.value);
        add(tag, cls, name, value, `${spec.name.toUpperCase()} · ${tier.label}`, dist, ready ? 0 : 1, Math.min(196, Math.max(118, name.length * 6.9 + value.length * 7.1 + 22)));
      }
    } else if (r.state === 'loose' && dist < maxDist) {
      if (projectToScreen(r.root.position.x, r.root.position.y + 3.45, r.root.position.z, out)) {
        let cls = 'wtag rival visible';
        const ready = G.targetSnatch && G.targetSnatch.actor === r;
        if (ready) cls += ' ready';
        add(tag, cls, 'RIDERLESS', fmtMoney(spec.value), `${spec.name.toUpperCase()} · TAP E TO GRAB`, dist, ready ? 0 : 1, 166);
      }
    }
  }

  for (const c of G.patrols) {
    const tag = c.tag;
    if (!tag) continue;
    const dist = Math.hypot(c.root.position.x - px, c.root.position.z - pz);
    const range = G.touch ? 62 : 90;
    const visible = dist < range && (G.wanted > 0 || c.state === 'stunned' || dist < 24);
    if (visible && projectToScreen(c.root.position.x, c.root.position.y + 5.0, c.root.position.z, out)) {
      let cls = 'wtag patrol visible';
      if (c.state === 'stunned') cls += ' stunned';
      const ready = G.targetKick && G.targetKick.kind === 'patrol' && G.targetKick.actor === c;
      if (ready) cls += ' ready';
      if (c.barkTimer > 0 && c.barkText) {
        cls += ' barking';
        add(tag, cls, c.barkText, '', '', dist, ready ? 0 : 1, Math.min(206, Math.max(112, c.barkText.length * 6.7 + 24)));
      } else {
        const sub =
          c.state === 'chase'
            ? c.sees
              ? 'ON YOUR TAIL'
              : 'HUNTING'
            : c.state === 'search'
              ? 'SEARCHING'
              : c.state === 'stunned'
                ? 'DAZED — NICE KICK'
                : 'ON PATROL';
        add(tag, cls, 'BAY PATROL', '', sub, dist, ready ? 0 : 1, 122);
      }
    }
  }

  // Big Tuna's golden beacon + speech blurb
  const ft = G.fenceTag;
  if (ft) {
    const showFence = G.hot || G.wanted > 0 || G.fenceDist < 34 || G.fenceBarkTimer > 0;
    if (showFence && projectToScreen(world.fence.x, 10.35, world.fence.z, out)) {
      if (G.fenceBarkTimer > 0 && G.fenceBarkText) {
        const text = `BIG TUNA: “${G.fenceBarkText}”`;
        add(ft, 'wtag fence visible barking', text, '', '', G.fenceDist, 2, Math.min(246, Math.max(140, text.length * 6.2 + 24)));
      } else {
        const sub =
          G.wanted > 0
            ? 'TOO HOT — LOSE THE PATROL'
            : G.hot
              ? `SELL ${G.hotName.toUpperCase()} · ${fmtMoney(G.hotValue)}`
              : 'BRING SOMETHING HOT';
        add(ft, 'wtag fence visible', 'BIG TUNA’S FENCE', `${Math.round(G.fenceDist)}m`, sub, G.fenceDist, 2, 168);
      }
    }
  }

  // Greedy de-overlap: nearest / ready targets keep their natural spot; far
  // tags step upward above closer ones, and disappear if they run under the HUD.
  candidates.sort((a, b) => a.priority - b.priority || a.dist - b.dist);
  const placed = [];
  const addBlocker = (el, pad = 6) => {
    if (!el) return;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0') return;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return;
    placed.push({ x1: r.left - pad, x2: r.right + pad, y1: r.top - pad, y2: r.bottom + pad });
  };
  for (const el of [els.brandCard, els.objectiveCard, els.bankCard, els.rideCard, els.mapCard]) addBlocker(el, 7);
  if (els.promptDock && els.promptDock.children.length) addBlocker(els.promptDock, 6);
  if (els.toasts) for (const node of els.toasts.children) addBlocker(node, 6);
  const topLimit = 6;
  for (const c of candidates) {
    const height = c.tag === ft ? 54 : 48;
    let y = c.y;
    let ok = false;
    for (let attempt = 0; attempt < 5; attempt++) {
      const x1 = c.x - c.w / 2 - 5;
      const x2 = c.x + c.w / 2 + 5;
      const y1 = y - height;
      const y2 = y + 3;
      if (y1 < topLimit) break;
      const hit = placed.some((r) => !(x2 < r.x1 || x1 > r.x2 || y2 < r.y1 || y1 > r.y2));
      if (!hit) {
        placed.push({ x1, x2, y1, y2 });
        shownMap.set(c.tag, { x: c.x, y, cls: c.cls, name: c.name, value: c.value, sub: c.sub });
        ok = true;
        break;
      }
      y -= height;
    }
    void ok;
  }
  const apply = (tag, baseCls) => {
    const s = shownMap.get(tag);
    if (s) {
      applyTag(tag, s.cls, s.name, s.value, s.sub);
      tag.el.style.transform = `translate3d(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px, 0) translate(-50%, -100%)`;
    } else if (tag.el.className !== baseCls) {
      tag.el.className = baseCls;
      tag.key = '';
    }
  };
  for (const r of G.rivals) if (r.tag) apply(r.tag, 'wtag rival');
  for (const c of G.patrols) if (c.tag) apply(c.tag, 'wtag patrol');
  if (ft) apply(ft, 'wtag fence');
}

/* ================================================================== */
/*  Minimap                                                            */
/* ================================================================== */

function clampToMiniRing(x, y, c, limit) {
  const dx = x - c;
  const dy = y - c;
  const d = Math.hypot(dx, dy);
  if (d <= limit) return { x, y };
  const k = limit / d;
  return { x: c + dx * k, y: c + dy * k };
}

function drawMinimap(time) {
  const p = G.player;
  if (!p || !world) return;
  if (!G.miniCtx) G.miniCtx = els.minimap.getContext('2d');
  const ctx = G.miniCtx;
  const S = 220;
  const c = S / 2;
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  ctx.clearRect(0, 0, S, S);
  ctx.save();
  ctx.beginPath();
  ctx.arc(c, c, c - 1, 0, PI * 2);
  ctx.clip();

  const og = ctx.createLinearGradient(0, 0, S, S);
  og.addColorStop(0, '#1ca9c2');
  og.addColorStop(1, '#0b6c98');
  ctx.fillStyle = og;
  ctx.fillRect(0, 0, S, S);

  const px = p.root.position.x;
  const pz = p.root.position.z;
  const yaw = p.yaw;
  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);
  const R = 66;
  const K = (c - 7) / R;

  ctx.save();
  ctx.translate(c, c);
  ctx.rotate(yaw + PI);
  ctx.scale(K, K);
  ctx.translate(-px, -pz);

  // Land + sandy shore
  ctx.fillStyle = '#193950';
  ctx.fillRect(-240, -13.2, 480, 170);
  ctx.fillStyle = '#e7c98e';
  ctx.fillRect(-240, -35.4, 480, 22.2);
  ctx.fillStyle = '#cfb07a';
  ctx.fillRect(-240, -34.6, 480, 3.1);
  ctx.strokeStyle = 'rgba(255,246,224,.88)';
  ctx.lineWidth = 0.75;
  ctx.beginPath();
  ctx.moveTo(-240, -35.4);
  ctx.lineTo(240, -35.4);
  ctx.stroke();
  // Promenade + coastal cycle lane
  ctx.fillStyle = '#bd865f';
  ctx.fillRect(-240, -13.2, 480, 2.95);
  ctx.fillStyle = '#e27a62';
  ctx.fillRect(-240, -10.25, 480, 3.55);
  // Roads
  ctx.fillStyle = '#f3e3c3';
  ctx.fillRect(-240, -6.7, 480, 14.4);
  for (const sx of STREETS) ctx.fillRect(sx - 5.15, 7.7, 10.3, 74.3);
  ctx.fillRect(-240, 74, 480, 8);
  ctx.fillStyle = 'rgba(213,161,57,.92)';
  ctx.fillRect(-230, 0.15, 460, 0.55);
  ctx.fillRect(-230, 77.65, 460, 48 / 100);
  // Buildings
  ctx.fillStyle = '#244b64';
  ctx.strokeStyle = '#4b7892';
  ctx.lineWidth = 0.55;
  for (const b of world.buildingSpecs) {
    const x = b.x - b.w / 2;
    const z = b.z - b.d / 2;
    ctx.fillRect(x, z, b.w, b.d);
    ctx.strokeRect(x, z, b.w, b.d);
  }
  // Alley, pier, wheel
  ctx.fillStyle = '#dfb860';
  ctx.fillRect(FENCE.alleyMinX, 12.8, FENCE.alleyMaxX - FENCE.alleyMinX, 12.9);
  ctx.fillStyle = '#d69b64';
  ctx.fillRect(PIER.x - PIER.halfW, PIER.endZ, PIER.halfW * 2, PIER.startZ - PIER.endZ);
  ctx.strokeStyle = 'rgba(51,73,86,.6)';
  ctx.lineWidth = 0.7;
  ctx.beginPath();
  ctx.moveTo(PIER.x, PIER.endZ);
  ctx.lineTo(PIER.x, PIER.startZ);
  ctx.stroke();
  ctx.strokeStyle = '#ffe17a';
  ctx.lineWidth = 1.15;
  ctx.beginPath();
  ctx.arc(PIER.x, PIER.ferrisZ, 4.8, 0, PI * 2);
  ctx.stroke();
  ctx.restore();

  const mapPt = (wx, wz) => {
    const dx = wx - px;
    const dz = wz - pz;
    return { x: c + K * (-cosY * dx + sinY * dz), y: c + K * (-sinY * dx - cosY * dz) };
  };
  const inView = (pt, pad = 8) => Math.hypot(pt.x - c, pt.y - c) < c - pad;

  // Big Tuna's fence beacon
  if (G.hot || G.wanted > 0 || G.fenceDist < 96) {
    const raw = mapPt(world.fence.x, world.fence.z);
    const pt = clampToMiniRing(raw.x, raw.y, c, c - 11);
    const pulse = 1 + Math.sin(time * 4) * 0.08;
    ctx.save();
    ctx.globalAlpha = G.hot ? 1 : 0.8;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, 8.6 * pulse, 0, PI * 2);
    ctx.fillStyle = '#153048';
    ctx.fill();
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = '#ffd45a';
    ctx.stroke();
    ctx.fillStyle = '#ffd45a';
    ctx.font = '700 11px "Bungee", "Arial Black", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('$', pt.x, pt.y + 0.8);
    ctx.restore();
  }

  // Rival blips
  for (const r of G.rivals) {
    if (r.state !== 'riding' && r.state !== 'loose') continue;
    const dist = Math.hypot(r.root.position.x - px, r.root.position.z - pz);
    if (dist > R * 1.02) continue;
    const pt = mapPt(r.root.position.x, r.root.position.z);
    if (!inView(pt, 8)) continue;
    const spec = BIKE_SPECS[r.def.bike];
    const col = (TIER_INFO[spec.tier] || TIER_INFO.standard).color;
    const rad = spec.tier === 'gold' ? 4.2 : spec.tier === 'premium' ? 3.6 : spec.tier === 'sport' ? 3.2 : 3.0;
    if (r.state === 'loose') {
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, rad + 0.2, 0, PI * 2);
      ctx.fillStyle = '#102940';
      ctx.fill();
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = col;
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, rad, 0, PI * 2);
      ctx.fillStyle = col;
      ctx.fill();
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = '#102940';
      ctx.stroke();
      if (spec.tier === 'gold') {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, rad + 2.2 + Math.sin(time * 4.5) * 0.7, 0, PI * 2);
        ctx.strokeStyle = 'rgba(255,225,122,.9)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    }
    if (G.targetSnatch && G.targetSnatch.actor === r) {
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, rad + 3.4 + Math.sin(time * 6) * 0.6, 0, PI * 2);
      ctx.strokeStyle = '#fff4de';
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }
  }

  // Patrol blips
  for (const cop of G.patrols) {
    const dist = Math.hypot(cop.root.position.x - px, cop.root.position.z - pz);
    if (dist > R * 1.05) continue;
    const pt = mapPt(cop.root.position.x, cop.root.position.z);
    if (!inView(pt, 7)) continue;
    if (G.wanted <= 0) {
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 2.6, 0, PI * 2);
      ctx.fillStyle = '#a8d0e2';
      ctx.fill();
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = '#12324a';
      ctx.stroke();
      continue;
    }
    const col = cop.state === 'stunned' ? '#ffd85e' : Math.floor(time * 6 + cop.seed) % 2 === 0 ? '#ff5b60' : '#5f96ff';
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, 4.3, 0, PI * 2);
    ctx.fillStyle = col;
    ctx.fill();
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = '#fff1dc';
    ctx.stroke();
    if (cop.state === 'chase') {
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 7.1 + Math.sin(time * 8) * 1.0, 0, PI * 2);
      ctx.strokeStyle = col;
      ctx.lineWidth = 1.25;
      ctx.stroke();
    }
  }

  // Player arrow
  ctx.save();
  ctx.translate(c, c);
  ctx.beginPath();
  ctx.moveTo(0, -9.2);
  ctx.lineTo(6.8, 6.5);
  ctx.lineTo(0, 3.4);
  ctx.lineTo(-6.8, 6.5);
  ctx.closePath();
  ctx.fillStyle = '#fff4de';
  ctx.fill();
  ctx.lineWidth = 2.4;
  ctx.strokeStyle = '#102940';
  ctx.lineJoin = 'round';
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, -9.2);
  ctx.lineTo(0, 3.4);
  ctx.lineTo(-2.7, 2.2);
  ctx.lineTo(-4.2, 5.3);
  ctx.closePath();
  ctx.fillStyle = '#ffd45a';
  ctx.fill();
  ctx.restore();
  ctx.restore();

  // Compass marker follows true north (inland, +Z) on the rotating radar
  if (els.mapNorth) {
    els.mapNorth.style.left = `${50 + Math.sin(yaw) * 41}%`;
    els.mapNorth.style.top = `${50 - Math.cos(yaw) * 41}%`;
    els.mapNorth.style.transform = 'translate(-50%, -50%)';
  }
}

/* ================================================================== */
/*  HUD refresh                                                        */
/* ================================================================== */

function updateHud(dt) {
  if (!G.player) return;
  drawMinimap(G.time);
  updateWorldTags();
  if (G.mode === 'paused') return;
  const p = G.player;
  const st = BIKE_SPECS[p.bikeId].stats;
  const ui = G.ui;

  const speed = Math.round(Math.abs(p.speed) * 3.6);
  if (speed !== ui.speed) {
    els.speedValue.textContent = String(speed);
    ui.speed = speed;
  }

  const bf = clamp(p.boost / 100, 0, 1);
  const count = Math.round(bf * BOOST_SEGMENTS);
  if (count !== ui.boostCount) {
    for (let i = 0; i < BOOST_SEGMENTS; i++) boostSegs[i].classList.toggle('on', i < count);
    els.boostBar.setAttribute('aria-valuenow', String(Math.round(bf * 100)));
    ui.boostCount = count;
  }
  els.boostRow.classList.toggle('low', bf <= 0.24);
  els.boostRow.classList.toggle('high', bf > 0.68);
  const bpct = Math.round(bf * 100);
  if (bpct !== ui.boostPct) {
    els.boostPct.textContent = `${bpct}%`;
    ui.boostPct = bpct;
  }

  const bankInt = Math.floor(G.shiftBank);
  if (bankInt !== ui.bank) {
    const prev = ui.bank;
    els.bankValue.textContent = fmtMoney(bankInt);
    if (prev >= 0 && bankInt > prev) {
      els.bankValue.classList.remove('bump');
      void els.bankValue.offsetWidth;
      els.bankValue.classList.add('bump');
    }
    ui.bank = bankInt;
  }
  const bestInt = Math.floor(Math.max(G.career.bestShift, G.shiftBank));
  if (bestInt !== ui.best) {
    els.bestValue.textContent = fmtMoney(bestInt);
    ui.best = bestInt;
  }
  const rk = rankFor(G.shiftBank).name;
  if (rk !== ui.rank) {
    els.bankRank.textContent = rk;
    ui.rank = rk;
  }
  const goalPct = Math.round(clamp(G.shiftBank / GOAL, 0, 1) * 100);
  if (goalPct !== ui.goal) {
    els.goalFill.style.width = `${goalPct}%`;
    ui.goal = goalPct;
  }
  const goalLabel = G.shiftBank >= GOAL ? `COAST KING · ${fmtMoney(G.shiftBank)}` : `${fmtMoney(G.shiftBank)} / ${fmtMoney(GOAL)}`;
  if (goalLabel !== ui.goalLabel) {
    els.goalLabel.textContent = goalLabel;
    ui.goalLabel = goalLabel;
  }

  const heat = G.mode === 'playing' ? G.wanted : 0;
  if (heat !== ui.heat) {
    const stars = els.heatStars.children;
    for (let i = 0; i < stars.length; i++) stars[i].classList.toggle('active', i < heat);
    els.brandCard.classList.toggle('wanted', heat > 0);
    els.mapCard.classList.toggle('wanted', heat > 0);
    ui.heat = heat;
  }
  let heatStatus = 'LOW PROFILE';
  let evadeFrac = 0;
  if (heat > 0) {
    if (G.spotted) heatStatus = G.touch ? 'SPOTTED!' : 'SPOTTED — BREAK AWAY';
    else {
      const left = Math.max(0, G.evadeNeed - G.evadeTimer).toFixed(1);
      heatStatus = G.touch ? `HIDDEN · ${left}s` : `PATROL BLIND · ${left}s`;
      evadeFrac = clamp(G.evadeTimer / G.evadeNeed, 0, 1);
    }
  }
  if (heatStatus !== ui.heatStatus) {
    els.heatStatus.textContent = heatStatus;
    ui.heatStatus = heatStatus;
  }
  const evPct = Math.round(evadeFrac * 100);
  if (evPct !== ui.evade) {
    els.evadeFill.style.width = `${evPct}%`;
    ui.evade = evPct;
  }
  els.mapCard.classList.toggle('hot', G.hot);
  els.app.classList.toggle('is-wanted', G.mode === 'playing' && G.wanted > 0);
  els.app.classList.toggle('is-boosting', G.mode === 'playing' && p.boosting);

  const showBust = G.mode === 'playing' && G.wanted > 0 && G.bustMeter > 0.015;
  if (showBust !== ui.bustShow) {
    els.bustWarning.classList.toggle('show', showBust);
    ui.bustShow = showBust;
  }
  if (showBust) {
    const bp = Math.round(clamp(G.bustMeter, 0, 1) * 100);
    if (bp !== ui.bust) {
      els.bustFill.style.width = `${bp}%`;
      ui.bust = bp;
    }
  } else if (ui.bust !== 0) {
    ui.bust = 0;
    els.bustFill.style.width = '0%';
  }

  updateObjective();
  updatePromptDock();
  els.touchSnatch.classList.toggle('ready', G.mode === 'playing' && Boolean(G.targetSnatch));
  els.touchKick.classList.toggle('ready', G.mode === 'playing' && Boolean(G.targetKick));
}

/* ================================================================== */
/*  Reset, frame loop and boot                                         */
/* ================================================================== */

function performReset(first) {
  const p = G.player;
  if (!first) {
    if (!G.shiftFinalized) finalizeShift();
    G.shiftNumber++;
  } else {
    G.shiftNumber = 1;
  }
  audio.setPaused(false);
  audio.setChase(0);
  audio.setMode('cruise');
  G.mode = 'playing';
  els.pauseScreen.classList.remove('open');
  els.bustedScreen.classList.remove('open');
  els.pauseScreen.setAttribute('aria-hidden', 'true');
  els.bustedScreen.setAttribute('aria-hidden', 'true');
  try {
    if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
  } catch (err) {
    /* ignore */
  }
  syncOverlayClasses();
  if (els.app.scrollTo) els.app.scrollTo(0, 0);
  els.app.scrollTop = 0;
  els.app.scrollLeft = 0;
  if (document.scrollingElement) {
    document.scrollingElement.scrollTop = 0;
    document.scrollingElement.scrollLeft = 0;
  }
  particles.clear();
  wrecks.clear();
  G.wanted = 0;
  G.wantedPeak = 0;
  G.spotted = false;
  G.evadeTimer = 0;
  G.bustMeter = 0;
  G.bustCop = null;
  G.targetSnatch = null;
  G.targetKick = null;
  G.hot = false;
  G.hotBikeId = null;
  G.hotName = '';
  G.hotValue = 0;
  G.shiftBank = 0;
  G.shiftLifted = 0;
  G.shiftKicks = 0;
  G.shiftDistance = 0;
  G.shiftDeliveries = 0;
  G.shiftEscapes = 0;
  G.shiftBestDelivered = 0;
  G.shiftFinalized = false;
  G.shiftStartBest = G.career.bestShift;
  G.newBestFlag = false;
  G.fenceDist = 999;
  G.fenceIn = false;
  G.fenceNear = false;
  G.fenceCooldown = 1.2;
  G.fenceNagCooldown = 0;
  G.fenceBarkText = '';
  G.fenceBarkTimer = 0;
  G.camYaw = START.yaw;
  G.camSnap = true;
  G.shake = 0;
  G.hitStop = 0;
  G.slowmo = 0;
  G.orbitAngle = 0;
  G.bustedInfo = null;
  G.bustedCop = null;
  G.kickToastCooldown = 0;
  G.hintsTimer = 9;
  G.wallNag = 0;
  G.snatchNag = 0;
  G.boostEmptyNag = 0;
  G.lastKickToastAt = -10;
  G.sirenLevel = 0;
  G.promptsSig = '__reset__';
  G.objectiveSig = '__reset__';
  G.objectiveEyebrow = '';
  els.promptDock.innerHTML = '';
  while (els.toasts.firstChild) els.toasts.removeChild(els.toasts.firstChild);
  G.toasts.length = 0;
  els.bustWarning.classList.remove('show');
  els.bustFill.style.width = '0%';
  G.ui.speed = -1;
  G.ui.boostCount = -1;
  G.ui.boostPct = -1;
  G.ui.bank = -1;
  G.ui.best = -1;
  G.ui.rank = '';
  G.ui.heat = -1;
  G.ui.heatStatus = '';
  G.ui.evade = -1;
  G.ui.goal = -1;
  G.ui.goalLabel = '';
  G.ui.bust = 0;
  G.ui.bustShow = false;
  G.ui.rideKey = '';
  G.ui.radioTrack = '';

  // Player at the start, already rolling on Sunny D.
  const gy = groundHeight(START.x, START.z);
  p.root.position.set(START.x, gy, START.z);
  p.yaw = START.yaw;
  p.speed = 3.8;
  p.steer = 0;
  p.roll = 0;
  p.boost = 100;
  p.boosting = false;
  p.kickTime = 0;
  p.kickCooldown = 0;
  p.hitCooldown = 0;
  p.shoreCooldown = 0;
  p.boundaryCooldown = 0;
  p.cadence = 0;
  p.cadenceDelta = 0;
  p.mouthT = 0;
  p.pedaling = false;
  p.hasMoved = false;
  p.bellPlayed = false;
  p.groundY = gy;
  p.distance = 0;
  p.surface = 'road';
  p.root.position.y = gy;
  p.root.rotation.set(0, p.yaw, 0);
  switchPlayerBike('sunny', { silent: true });
  updateRideCard(false);

  for (const r of G.rivals) {
    r.barkText = '';
    r.barkTimer = 0;
    r.barkIdx = 0;
    resetRival(r);
  }
  for (const c of G.patrols) {
    c.barkText = '';
    c.barkTimer = 0;
    c.barkIdx = 0;
    resetPatrol(c);
  }
  input.keys.clear();
  clearTouchInputs();
  G.camYaw = p.yaw;
  G.camSnap = true;
  G.camPos.set(START.x + 7, gy + 4, START.z - 2.5);
  G.camLook.set(START.x - 3, gy + 2.2, START.z);
  camera.fov = baseFovForAspect(camera.aspect);
  camera.updateProjectionMatrix();
  updateCamera(0.016);
  updateRadioUI();
  updateHud(0.016);
  G.lastNow = performance.now();

  if (first) {
    playIntro('VICE BAY · 6:42 PM · 78°F · GOLDEN HOUR', 'MARIGOLD MILE', 'Golden hour. Beaks out.');
  } else {
    playIntro(`SHIFT ${G.shiftNumber} · GOLDEN HOUR`, 'MARIGOLD MILE', 'Same coast. Bigger haul.');
    showToast({
      eyebrow: `SHIFT ${G.shiftNumber} · FRESH START`,
      title: 'Fresh loaner. Fresh victims.',
      sub: 'The coast reset. Your reputation didn’t.',
      tone: 'cool',
      mark: '↻',
    });
    audio.sfx('start');
  }
}

function frame(now) {
  requestAnimationFrame(frame);
  if (!G.ready) return;
  const raw = G.lastNow ? Math.min(0.05, Math.max(0.0005, (now - G.lastNow) / 1000)) : 0.016;
  G.lastNow = now;
  if (G.mode === 'paused') return;

  if (G.mode === 'title') {
    const tdt = raw;
    G.time += tdt;
    const heroP = G.player;
    if (heroP && heroP.rider) {
      // A slow, stationary roll-in: legs and pedals turn while the camera drifts.
      heroP.cadence += tdt * 1.9;
      heroP.cadenceDelta = tdt * 1.9;
    }
    updateRigVisuals(tdt);
    hideTargetMarkers();
    world.update(tdt, G.time, camera, heroP.root.position);
    updateTitleCamera(raw);
    renderScene();
    return;
  }

  if (G.mode === 'playing') {
    let dt = raw;
    if (G.hitStop > 0) {
      G.hitStop -= raw;
      dt = raw * 0.08;
    }
    if (G.slowmo > 0) {
      G.slowmo -= raw;
      dt *= 0.36;
    }
    G.time += dt;
    updatePlayer(dt);
    updateRivals(dt);
    updatePatrols(dt);
    updateWantedSystem(dt);
    if (G.mode === 'playing') {
      updateFence(dt);
      findTargets();
    }
    // Environment + particles
    wrecks.update(dt, G.time, world.groundHeight);
    particles.update(dt, G.time, camera);
    world.update(dt, G.time, camera, G.player.root.position);
    updateRigVisuals(dt);
    updateTargetMarkers(dt);
    updateCamera(raw);
    updateHud(raw);

    const siren = G.mode === 'playing' && G.wanted > 0 ? (G.spotted ? 1 : 0.42) : 0;
    if (Math.abs(siren - G.sirenLevel) > 0.03) {
      G.sirenLevel = siren;
      audio.setChase(siren);
    }
    // Lower resolution only if a device is clearly choking on the scene.
    G.perf.acc += raw;
    G.perf.frames++;
    if (G.perf.acc >= 4.5) {
      const fps = G.perf.frames / G.perf.acc;
      G.perf.acc = 0;
      G.perf.frames = 0;
      if (!G.perf.adjusted && fps < 25) {
        if (renderer.getPixelRatio() > 1.05) {
          renderer.setPixelRatio(1);
          renderer.setSize(G.viewW, G.viewH, false);
          syncComposerSize();
          G.perf.adjusted = true;
        } else if (composer) {
          // Software / integrated GPUs: trade the bloom pass for a responsive ride.
          usePost = false;
          composer = null;
          bloomPass = null;
          G.perf.adjusted = true;
          G.perf.postDropped = true;
        }
      }
    }
  } else if (G.mode === 'busted') {
    const bdt = raw * 0.5;
    G.time += bdt;
    updateRivals(bdt);
    wrecks.update(bdt, G.time, world.groundHeight);
    particles.update(bdt, G.time, camera);
    world.update(bdt, G.time, camera, G.player.root.position);
    updateRigVisuals(bdt);
    hideTargetMarkers();
    updateCamera(raw);
    updateHud(raw);
  }
  renderScene();
}

function updateBikeCardHot() {
  updateRideCard(false);
}

function updateRideCard(swap = false) {
  const p = G.player;
  if (!p || !p.bike) return;
  const spec = BIKE_SPECS[p.bikeId];
  const info = TIER_INFO[spec.tier] || TIER_INFO.starter;
  els.rideName.textContent = spec.name;
  els.rideName.title = spec.name;
  let kicker;
  if (G.hot) kicker = `HOT RIDE · ${info.label}`;
  else if (spec.tier === 'loaner') kicker = 'BIG TUNA’S LOANER · CLEAN';
  else kicker = 'HOME BIKE · CLEAN';
  els.rideKicker.textContent = kicker;
  let pill;
  if (G.hot) pill = `HOT ${fmtMoney(G.hotValue)}`;
  else if (spec.tier === 'loaner') pill = 'LOANER';
  else pill = 'STARTER';
  els.ridePill.textContent = pill;
  els.ridePill.classList.toggle('hot', G.hot);
  els.ridePill.classList.toggle('gold', G.hot && G.hotValue >= 3500);
  const stats = spec.stats;
  const pct = (v) => `${Math.round(clamp(v, 0.08, 1) * 100)}%`;
  if (rideStatEls.top) {
    rideStatEls.top.style.width = pct((stats.maxSpeed - 11) / 8.2);
    rideStatEls.acc.style.width = pct((stats.accel - 7) / 4.2);
    rideStatEls.grip.style.width = pct((stats.turn - 1.8) / 0.65);
    rideStatEls.nitro.style.width = pct((stats.boostSpeed - 21) / 7.2);
  }
  if (swap) {
    els.rideCard.classList.remove('swap');
    void els.rideCard.offsetWidth;
    els.rideCard.classList.add('swap');
  }
}

/* ================================================================== */
/*  Touch mode, event binding, boot                                    */
/* ================================================================== */

function detectCoarse() {
  try {
    return (
      window.matchMedia('(pointer: coarse)').matches ||
      (navigator.maxTouchPoints > 0 && !window.matchMedia('(any-pointer: fine)').matches)
    );
  } catch (err) {
    return false;
  }
}

function shouldUseTouch() {
  if (params.get('touch') === '1') return true;
  if (params.get('touch') === '0') return false;
  if (G.settings.touchMode === 'on') return true;
  if (G.settings.touchMode === 'off') return false;
  return detectCoarse();
}

function applyTouchMode() {
  const use = shouldUseTouch();
  G.touch = use;
  document.body.classList.toggle('touch-mode', use);
  els.touchControls.setAttribute('aria-hidden', String(!use));
  updateTouchToggleLabel();
  if (G.ready) resize();
}

function bindTouchButtons() {
  document.querySelectorAll('#touchControls [data-hold]').forEach((btn) => {
    const act = btn.dataset.hold;
    const down = (ev) => {
      if (ev.pointerType === 'mouse' && ev.button !== 0) return;
      ev.preventDefault();
      ensureAudio();
      if (btn._pid !== undefined && btn._pid !== null) return;
      btn._pid = ev.pointerId;
      try {
        btn.setPointerCapture(ev.pointerId);
      } catch (err) {
        /* ignore */
      }
      input.touch[act] = true;
      btn.classList.add('active');
    };
    const up = (ev) => {
      if (btn._pid === undefined || btn._pid === null) return;
      if (ev && ev.pointerId !== undefined && ev.pointerId !== btn._pid) return;
      btn._pid = null;
      input.touch[act] = false;
      btn.classList.remove('active');
    };
    btn.addEventListener('pointerdown', down);
    btn.addEventListener('pointerup', up);
    btn.addEventListener('pointercancel', up);
    btn.addEventListener('lostpointercapture', up);
    btn.addEventListener('contextmenu', (ev) => ev.preventDefault());
  });
  document.querySelectorAll('#touchControls [data-action]').forEach((btn) => {
    const act = btn.dataset.action;
    btn.addEventListener('pointerdown', (ev) => {
      if (ev.pointerType === 'mouse' && ev.button !== 0) return;
      ev.preventDefault();
      ensureAudio();
      if (act === 'snatch') trySnatch();
      else if (act === 'kick') tryKick();
    });
    btn.addEventListener('click', (ev) => ev.preventDefault());
    btn.addEventListener('contextmenu', (ev) => ev.preventDefault());
  });
}

function bindUI() {
  els.titleStart.addEventListener('click', (ev) => {
    ev.preventDefault();
    beginFromTitle();
  });
  els.titleHow.addEventListener('click', (ev) => {
    ev.preventDefault();
    ensureAudio();
    audio.sfx('ui');
    openTitleHow();
  });
  els.titleHowClose.addEventListener('click', (ev) => {
    ev.preventDefault();
    audio.sfx('ui');
    closeTitleHow();
  });
  els.titleSound.addEventListener('click', (ev) => {
    ev.preventDefault();
    ensureAudio();
    toggleMute();
    updateTitleUI();
  });
  els.pauseBtn.addEventListener('click', (ev) => {
    ev.preventDefault();
    ensureAudio();
    togglePause();
  });
  els.resumeBtn.addEventListener('click', (ev) => {
    ev.preventDefault();
    ensureAudio();
    audio.sfx('ui');
    togglePause();
  });
  els.resumeX.addEventListener('click', (ev) => {
    ev.preventDefault();
    ensureAudio();
    audio.sfx('ui');
    togglePause();
  });
  els.restartBtn.addEventListener('click', (ev) => {
    ev.preventDefault();
    restartShift();
  });
  els.againBtn.addEventListener('click', (ev) => {
    ev.preventDefault();
    restartShift();
  });
  els.radioChip.addEventListener('click', (ev) => {
    ev.preventDefault();
    if (performance.now() < G.audioFreshUntil) {
      // The pointerdown that opened the page's audio also triggered this click —
      // treat it as "turn the radio on", not "mute the radio".
      if (G.settings.muted) {
        G.settings.muted = false;
        audio.setMuted(false);
        saveGame();
        updatePauseUI();
        updateRadioUI();
      }
      return;
    }
    ensureAudio();
    toggleMute();
  });
  els.muteToggle.addEventListener('click', () => {
    ensureAudio();
    toggleMute();
  });
  els.musicSlider.addEventListener('input', () => {
    G.settings.music = clamp(Number(els.musicSlider.value) / 100, 0, 1);
    audio.setVolumes(G.settings.music, G.settings.sfx);
    els.musicOut.textContent = `${Math.round(G.settings.music * 100)}%`;
    ensureAudio();
    saveGame();
  });
  els.sfxSlider.addEventListener('input', () => {
    G.settings.sfx = clamp(Number(els.sfxSlider.value) / 100, 0, 1);
    audio.setVolumes(G.settings.music, G.settings.sfx);
    els.sfxOut.textContent = `${Math.round(G.settings.sfx * 100)}%`;
    ensureAudio();
    saveGame();
  });
  els.touchToggle.addEventListener('click', () => {
    const order = ['auto', 'on', 'off'];
    const cur = order.indexOf(G.settings.touchMode);
    G.settings.touchMode = order[(cur + 1) % order.length];
    applyTouchMode();
    updatePauseUI();
    saveGame();
    audio.sfx('ui');
  });
  els.promptDock.addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-action]');
    if (!btn) return;
    ev.preventDefault();
    ensureAudio();
    if (btn.dataset.action === 'snatch') trySnatch();
    else if (btn.dataset.action === 'kick') tryKick();
  });
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', () => {
    input.keys.clear();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && G.mode === 'playing' && G.ready) togglePause();
  });
  window.addEventListener(
    'pointerdown',
    () => {
      if (G.ready) ensureAudio();
    },
    { passive: true }
  );
  bindTouchButtons();
  window.addEventListener(
    'touchstart',
    () => {
      if (params.get('touch') === '0') return;
      if (!document.body.classList.contains('touch-mode') && G.settings.touchMode !== 'off') {
        G.settings.touchMode = 'on';
        applyTouchMode();
        saveGame();
      }
    },
    { passive: true }
  );
  window.addEventListener('resize', () => {
    if (G.ready) resize();
  });
  window.addEventListener('orientationchange', () => setTimeout(() => G.ready && resize(), 160));
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', () => {
      if (G.ready && !G.touch) resize();
    });
  }
  els['game-canvas'].addEventListener('contextmenu', (ev) => ev.preventDefault());
}

async function init() {
  bindUI();
  applyTouchMode();
  try {
    const fontLoads = Promise.all([
      document.fonts.load('400 64px "Bungee"'),
      document.fonts.load('400 64px "Lilita One"'),
      document.fonts.load('700 24px "Outfit Variable"'),
    ]).catch(() => {});
    await Promise.race([fontLoads, new Promise((r) => setTimeout(r, 2200))]);
    await Promise.race([document.fonts.ready.catch(() => {}), new Promise((r) => setTimeout(r, 900))]);
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    if (els.loadingCopy) els.loadingCopy.textContent = 'BUILDING MARIGOLD MILE…';
    initThree();
    buildGame();
    G.ready = true;
    performReset(true);
    enterTitle();
    els.loadingScreen.classList.add('hidden');
    G.lastNow = performance.now();
    requestAnimationFrame(frame);
  } catch (err) {
    console.error(err);
    if (els.loadingCopy) els.loadingCopy.textContent = 'THE COAST REFUSED TO LOAD — WebGL may be unavailable in this browser.';
  }
}

window.__PV = {
  startGame() {
    beginFromTitle();
  },
  rigTree(kind = 'player', index = 0) {
    const root = kind === 'player' ? G.player.root : kind === 'rival' ? G.rivals[index].root : G.patrols[index].root;
    const brief = (o, depth = 0) => ({
      m: o.children.filter((c) => c.isMesh).length,
      g: o.children.filter((c) => c.isGroup && depth < 3).map((c) => brief(c, depth + 1)),
    });
    return brief(root);
  },
  rigDetail(kind = 'player', index = 0) {
    const root = kind === 'player' ? G.player.root : kind === 'rival' ? G.rivals[index].root : G.patrols[index].root;
    const rows = [];
    const walk = (o, path, depth) => {
      if (depth > 3) return;
      for (const c of o.children) {
        if (c.isMesh) {
          const m = c.material;
          rows.push(`${path}:${c.type}:${m?.type}:${m?.color?.getHexString?.() || '-'}:${m?.roughness ?? m?.rough ?? '-'}:${m?.metalness ?? m?.metal ?? '-'}:${m?.map ? 'map' : ''}:${m?.vertexColors ? 'vc' : ''}:${m?.emissive?.getHex() ? 'em' : ''}:${c.castShadow ? 'cast' : ''}`);
        } else if (c.isGroup) {
          walk(c, path + '/' + c.children.length, depth + 1);
        }
      }
    };
    walk(root, kind, 0);
    return rows;
  },
  getPerf() {
    const count = (root) => {
      let n = 0;
      let c = 0;
      root.traverse((o) => {
        if (o.isMesh) {
          n++;
          if (o.castShadow) c++;
        }
      });
      return { meshes: n, cast: c };
    };
    return {
      calls: renderer.info.render.calls,
      triangles: renderer.info.render.triangles,
      geometries: renderer.info.memory.geometries,
      textures: renderer.info.memory.textures,
      pixelRatio: renderer.getPixelRatio(),
      shadowMap: renderer.shadowMap.enabled,
      post: usePost,
      postDropped: Boolean(G.perf.postDropped),
      view: [G.viewW, G.viewH],
      scene: G.sceneCounts,
      rigs: {
        player: count(G.player.root),
        rivals: G.rivals.map((r) => count(r.root)),
        patrols: G.patrols.map((r) => count(r.root)),
        worldRootMeshes: scene.children.filter((o) => o.isMesh).length,
      },
    };
  },
  getState() {
    const p = G.player;
    return {
      ready: G.ready,
      mode: G.mode,
      time: G.time,
      player: p
        ? {
            x: +p.root.position.x.toFixed(2),
            y: +p.root.position.y.toFixed(2),
            z: +p.root.position.z.toFixed(2),
            yaw: +p.yaw.toFixed(3),
            speed: +p.speed.toFixed(2),
            steer: +p.steer.toFixed(2),
            boost: +p.boost.toFixed(1),
            boosting: p.boosting,
            bikeId: p.bikeId,
          }
        : null,
      wanted: G.wanted,
      spotted: G.spotted,
      evadeTimer: +G.evadeTimer.toFixed(2),
      bustMeter: +G.bustMeter.toFixed(2),
      hot: G.hot,
      hotName: G.hotName,
      hotValue: G.hotValue,
      fenceBark: G.fenceBarkTimer > 0 ? G.fenceBarkText : '',
      fence: {
        dist: +G.fenceDist.toFixed(2),
        inside: G.fenceIn,
        near: G.fenceNear,
        cooldown: +G.fenceCooldown.toFixed(2),
        nag: +G.fenceNagCooldown.toFixed(2),
      },
      shiftBank: G.shiftBank,
      shiftLifted: G.shiftLifted,
      shiftKicks: G.shiftKicks,
      shiftDeliveries: G.shiftDeliveries,
      targetSnatch: G.targetSnatch
        ? { id: G.targetSnatch.actor.id, kind: G.targetSnatch.kind, loose: G.targetSnatch.loose }
        : null,
      targetKick: G.targetKick ? { id: G.targetKick.actor.id, kind: G.targetKick.kind } : null,
      rivals: G.rivals.map((r) => ({
        id: r.id,
        state: r.state,
        x: +r.root.position.x.toFixed(1),
        z: +r.root.position.z.toFixed(1),
        value: BIKE_SPECS[r.def.bike].value,
        bark: r.barkTimer > 0 ? r.barkText : '',
      })),
      patrols: G.patrols.map((c) => ({
        id: c.id,
        state: c.state,
        sees: c.sees,
        x: +c.root.position.x.toFixed(1),
        z: +c.root.position.z.toFixed(1),
        dist: +(c.distToPlayer || 0).toFixed(1),
      })),
      career: { ...G.career },
      settings: { ...G.settings },
      camera: camera
        ? {
            x: +camera.position.x.toFixed(2),
            y: +camera.position.y.toFixed(2),
            z: +camera.position.z.toFixed(2),
            fov: +camera.fov.toFixed(1),
            aspect: +camera.aspect.toFixed(2),
          }
        : null,
      touch: G.touch,
      audio: { ctx: audio.state, mode: audio.mode, siren: audio.chaseLevel },
    };
  },
  teleport(x, z, yaw = null) {
    const p = G.player;
    if (!p) return;
    p.root.position.x = x;
    p.root.position.z = z;
    p.groundY = groundHeight(x, z);
    p.root.position.y = p.groundY;
    if (typeof yaw === 'number') p.yaw = yaw;
    p.speed = 0;
    G.camYaw = p.yaw;
    G.camSnap = true;
  },
};

init();
