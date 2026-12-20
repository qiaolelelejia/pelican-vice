import * as THREE from 'three';
import {
  makeShirtTexture,
  makePlateTexture,
  makeSignTexture,
  makeStripeTexture,
  makeGlowTexture,
  makeFeatherTexture,
} from './textures.js';
import { LANE_F, LANE_R } from './roads.js';
import { batchRigidChildren } from './merge-utils.js';

const V3 = THREE.Vector3;
const PI = Math.PI;
const matCache = new Map();
const geoCache = new Map();

/* ------------------------------------------------------------------ */
/*  Shared helpers                                                     */
/* ------------------------------------------------------------------ */

export function M(color, opts = {}) {
  const {
    rough = 0.68,
    metal = 0.05,
    emissive = 0x000000,
    emissiveIntensity = 0,
    side = THREE.FrontSide,
    transparent = false,
    opacity = 1,
    flat = false,
  } = opts;
  const key = `${color}|${rough}|${metal}|${emissive}|${emissiveIntensity}|${side}|${transparent}|${opacity}|${flat}`;
  if (matCache.has(key)) return matCache.get(key);
  const m = new THREE.MeshStandardMaterial({
    color,
    roughness: rough,
    metalness: metal,
    emissive,
    emissiveIntensity,
    side,
    transparent,
    opacity,
    flatShading: flat,
  });
  matCache.set(key, m);
  return m;
}

function unitCyl(radial = 10) {
  const key = `cyl${radial}`;
  if (!geoCache.has(key)) geoCache.set(key, new THREE.CylinderGeometry(1, 1, 1, radial, 1));
  return geoCache.get(key);
}

function sphereGeo(seg = 20) {
  const key = `sph${seg}`;
  if (!geoCache.has(key)) geoCache.set(key, new THREE.SphereGeometry(1, seg, Math.max(8, Math.round(seg * 0.7))));
  return geoCache.get(key);
}

export function addSphere(parent, radius, material, pos, scale = null, seg = 20, shadow = true) {
  const mesh = new THREE.Mesh(sphereGeo(seg), material);
  mesh.position.copy(pos);
  mesh.scale.setScalar(radius);
  if (scale) mesh.scale.multiply(new V3(scale.x, scale.y, scale.z));
  mesh.castShadow = shadow;
  parent.add(mesh);
  return mesh;
}

export function addBox(parent, size, material, pos = new V3(), rot = null, shadow = true) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(size.x, size.y, size.z), material);
  mesh.position.copy(pos);
  if (rot) mesh.rotation.set(rot.x, rot.y, rot.z);
  mesh.castShadow = shadow;
  parent.add(mesh);
  return mesh;
}

export function addCylinder(parent, a, b, radius, material, radial = 10, shadow = true, radiusB = null) {
  const mesh = new THREE.Mesh(unitCyl(radial), material);
  const from = a instanceof V3 ? a : new V3(a[0], a[1], a[2]);
  const to = b instanceof V3 ? b : new V3(b[0], b[1], b[2]);
  const dir = new V3().subVectors(to, from);
  const len = dir.length();
  mesh.position.copy(from).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(new V3(0, 1, 0), dir.normalize());
  mesh.scale.set(radius, len, radiusB ?? radius);
  mesh.castShadow = shadow;
  parent.add(mesh);
  return mesh;
}

export function addTube(parent, points, radius, material, tubular = 24, radial = 8, shadow = true) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => (p instanceof V3 ? p.clone() : new V3(p[0], p[1], p[2]))));
  const geo = new THREE.TubeGeometry(curve, tubular, radius, radial, false);
  const mesh = new THREE.Mesh(geo, material);
  mesh.castShadow = shadow;
  parent.add(mesh);
  return { mesh, curve };
}

/* Leaf / feather geometry, lying along +Z, with a slight raised spine. */
function leafGeo(length = 1, width = 0.3, cup = 0.035) {
  const key = `leaf${length}|${width}|${cup}`;
  if (geoCache.has(key)) return geoCache.get(key);
  const rows = [
    [0.0, 0.14],
    [0.16, 0.62],
    [0.38, 1.0],
    [0.64, 0.86],
    [0.86, 0.46],
    [1.0, 0.02],
  ];
  const positions = [];
  const indices = [];
  rows.forEach(([t, wf], i) => {
    const z = t * length;
    const half = wf * width * 0.5;
    const y = -cup * Math.sin(t * PI) + (t < 0.2 ? 0.02 : 0);
    positions.push(-half, y, z, 0, y + cup * 0.85, z, half, y, z);
    if (i < rows.length - 1) {
      const a = i * 3;
      const b = a + 3;
      indices.push(a, b, a + 1, a + 1, b, b + 1);
      indices.push(a + 1, b + 1, a + 2, a + 2, b + 1, b + 2);
    }
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  geoCache.set(key, geo);
  return geo;
}

function featherMesh(length, width, material, flip = false) {
  const mesh = new THREE.Mesh(leafGeo(length, width, 0.05), material);
  mesh.castShadow = true;
  if (flip) mesh.scale.y = -1;
  return mesh;
}

/* ------------------------------------------------------------------ */
/*  Cast and rides                                                     */
/* ------------------------------------------------------------------ */

export const CHARACTERS = {
  duke: {
    name: 'Duke Pellicano',
    body: '#fff8e8',
    shirt: { base: '#0b9d9a', mode: 'tropical', colors: ['#ffdd6a', '#ff806b', '#20c7bc', '#07516a'] },
    hat: 'cap',
    capColor: '#ffd34f',
    capBack: true,
    glasses: 'aviator',
    scarf: '#ff6e5b',
    chain: true,
    limb: '#ffa13f',
  },
  babs: {
    name: 'Babs Beakman',
    body: '#fff8e9',
    shirt: { base: '#a37bdd', mode: 'floral', colors: ['#fff2dd', '#ffd26a', '#ff93ad'] },
    hat: 'sunhat',
    hatColor: '#ffecb7',
    ribbon: '#ff7f93',
    glasses: 'round',
    glassesColor: '#ffd36a',
    limb: '#ffa348',
  },
  scooter: {
    name: 'Scooter McGee',
    body: '#fff7e5',
    shirt: { base: '#ffd13f', mode: 'dots', colors: ['#ff734d', '#274b9c'] },
    hat: 'cap',
    capColor: '#ff6d4d',
    glasses: 'shades',
    limb: '#ffa348',
  },
  chad: {
    name: 'Chad Krill',
    body: '#fffaf0',
    shirt: { base: '#e34b48', mode: 'stripes', colors: ['#f8ebd3', '#2852a6'] },
    hat: 'sweatband',
    hatColor: '#ffe066',
    glasses: 'sport',
    glassesColor: '#ff9f43',
    limb: '#ffab4e',
    crest: '#ff7a59',
  },
  brenda: {
    name: 'Brenda Billworth',
    body: '#fff8ed',
    shirt: { base: '#ff5c9d', mode: 'stripes', colors: ['#fff1e2', '#86217e'] },
    hat: 'visor',
    hatColor: '#ffe168',
    glasses: 'round',
    glassesColor: '#fff1d7',
    ponytail: '#ff85b2',
    limb: '#ffa348',
  },
  franny1: {
    name: 'Franny Feathers',
    body: '#fff8e8',
    shirt: { base: '#22b5ae', mode: 'floral', colors: ['#fff4dd', '#ffd15c', '#ff7c86'] },
    hat: 'flowercrown',
    glasses: 'shades',
    limb: '#ffa348',
  },
  franny2: {
    name: 'Tina Tailwind',
    body: '#fff6e3',
    shirt: { base: '#ff9654', mode: 'floral', colors: ['#fff1de', '#32c4bc', '#ffe16b'] },
    hat: 'sunhat',
    hatColor: '#fff0c4',
    ribbon: '#20b6b0',
    glasses: 'round',
    glassesColor: '#ffd46a',
    limb: '#ffa348',
  },
  countess: {
    name: 'Countess von Pouch',
    body: '#fff8ee',
    shirt: { base: '#6334a4', mode: 'diamond', colors: ['#ffe294', '#f1bedf'] },
    hat: 'bighat',
    hatColor: '#51238d',
    ribbon: '#ffd36a',
    glasses: 'round',
    glassesColor: '#ffdc82',
    plume: '#f4a6e6',
    limb: '#ffa348',
  },
  mayor: {
    name: 'Mayor Mortimer',
    body: '#fff8e9',
    shirt: { base: '#27345f', mode: 'suit', colors: ['#ffd45a', '#fff3d9', '#1eb2b0'] },
    hat: 'tophat',
    hatColor: '#253156',
    ribbon: '#ffce4d',
    glasses: 'monocle',
    glassesColor: '#ffd35e',
    mustache: '#f4f0e8',
    sash: '#ffcf4c',
    chain: true,
    limb: '#ffa348',
  },
  patrol: {
    name: 'Bay Patrol',
    body: '#fff8e9',
    shirt: { base: '#1f376b', mode: 'uniform', colors: ['#91f4ea', '#ffe377', '#f8f3e0'] },
    hat: 'police',
    hatColor: '#1c2e5c',
    ribbon: '#ffd25e',
    glasses: 'shades',
    mustache: '#483527',
    badge: '#ffd25e',
    limb: '#ffa348',
  },
};

export const BIKE_SPECS = {
  sunny: {
    id: 'sunny',
    name: 'Sunny D.',
    value: 0,
    tier: 'starter',
    plate: 'SUNNY D.',
    stats: { maxSpeed: 15.2, accel: 8.6, brake: 19, reverse: 5.2, reverseAccel: 5.4, turn: 2.26, boostSpeed: 23.8, boostAccel: 15.5 },
    model: {
      kind: 'cruiser',
      frame: '#ff744f',
      accent: '#ffd86a',
      accent2: '#1fc0b1',
      seat: '#2b3045',
      extras: ['basketFish', 'rack', 'bell', 'tassels', 'fenders', 'rack', 'plate'],
    },
  },
  mint: {
    id: 'mint',
    name: 'Mint Condition',
    value: 900,
    tier: 'standard',
    plate: 'MINT COND.',
    stats: { maxSpeed: 15.5, accel: 8.9, brake: 19, reverse: 5.2, reverseAccel: 5.4, turn: 2.32, boostSpeed: 24.3, boostAccel: 15.8 },
    model: {
      kind: 'cruiser',
      frame: '#78e0c0',
      accent: '#fbe9bd',
      accent2: '#ff7f95',
      seat: '#8a583e',
      extras: ['basketFlowers', 'rack', 'bell', 'tassels', 'fenders', 'plate'],
    },
  },
  boom: {
    id: 'boom',
    name: 'Boom Box',
    value: 1400,
    tier: 'standard',
    plate: 'BOOM BOX',
    stats: { maxSpeed: 14.7, accel: 8.2, brake: 18, reverse: 5, reverseAccel: 5, turn: 2.22, boostSpeed: 23.2, boostAccel: 15 },
    model: {
      kind: 'cargo',
      frame: '#ffd13f',
      accent: '#1e3155',
      accent2: '#ff6b4d',
      seat: '#262b3d',
      extras: ['boombox', 'frontCrate', 'bell', 'flag', 'plate'],
    },
  },
  aero: {
    id: 'aero',
    name: 'Aero Guzzler',
    value: 2200,
    tier: 'sport',
    plate: 'AERO 07',
    stats: { maxSpeed: 18.8, accel: 10.4, brake: 20, reverse: 4.4, reverseAccel: 4.8, turn: 1.98, boostSpeed: 27.8, boostAccel: 17 },
    model: {
      kind: 'road',
      frame: '#ef4c48',
      accent: '#f7f1e1',
      accent2: '#2e59b8',
      seat: '#1d2330',
      extras: ['dropbars', 'bottle', 'number7', 'plate'],
    },
  },
  bomber: {
    id: 'bomber',
    name: 'Billworth Bomber',
    value: 2600,
    tier: 'sport',
    plate: 'BOMBER',
    stats: { maxSpeed: 17.0, accel: 10.9, brake: 20, reverse: 4.8, reverseAccel: 5, turn: 2.1, boostSpeed: 25.8, boostAccel: 16.5 },
    model: {
      kind: 'ebike',
      frame: '#ff5c9d',
      accent: '#f6f0e3',
      accent2: '#782988',
      seat: '#262b3d',
      extras: ['battery', 'deliveryBox', 'headlight', 'fenders', 'phone', 'plate'],
    },
  },
  tandem: {
    id: 'tandem',
    name: 'Double Trouble',
    value: 3500,
    tier: 'premium',
    plate: '2X TROUBLE',
    stats: { maxSpeed: 15.9, accel: 8.8, brake: 18.5, reverse: 4.8, reverseAccel: 5, turn: 2.02, boostSpeed: 24.8, boostAccel: 15.4 },
    model: {
      kind: 'tandem',
      frame: '#28bdb5',
      accent: '#ffe5a0',
      accent2: '#ff755f',
      seat: '#7d4f39',
      extras: ['surfboard', 'rack', 'tassels', 'bell', 'plate'],
    },
  },
  royal: {
    id: 'royal',
    name: 'Royal Pouch',
    value: 4800,
    tier: 'premium',
    plate: 'ROYAL POUCH',
    stats: { maxSpeed: 16.0, accel: 9.2, brake: 19, reverse: 5, reverseAccel: 5.2, turn: 2.18, boostSpeed: 25.4, boostAccel: 16.2 },
    model: {
      kind: 'vintage',
      frame: '#7438ab',
      accent: '#ffd36c',
      accent2: '#ff92c2',
      seat: '#3a224f',
      gold: true,
      extras: ['parasol', 'goldFenders', 'filigree', 'basketFlowers', 'bell', 'tassels', 'plate'],
    },
  },
  golden: {
    id: 'golden',
    name: 'Golden Beak',
    value: 8000,
    tier: 'gold',
    plate: 'GOLDEN BEAK',
    stats: { maxSpeed: 18.0, accel: 10.6, brake: 21, reverse: 5, reverseAccel: 5.2, turn: 2.12, boostSpeed: 28.0, boostAccel: 17.8 },
    model: {
      kind: 'chopper',
      frame: '#f7bd2f',
      accent: '#fff0b8',
      accent2: '#1c2d55',
      seat: '#f2bb58',
      gold: true,
      extras: ['sweptBars', 'bananaSeat', 'sissyBar', 'flagMayor', 'horn', 'bell', 'plate'],
    },
  },
  patrol: {
    id: 'patrol',
    name: 'Bay Patrol Interceptor',
    value: 0,
    tier: 'patrol',
    plate: 'BAY PATROL',
    stats: { maxSpeed: 15.4, accel: 9.4, brake: 21, reverse: 5, reverseAccel: 5.4, turn: 2.36, boostSpeed: 24.5, boostAccel: 15.5 },
    model: {
      kind: 'patrol',
      frame: '#f3f4ef',
      accent: '#1a3e78',
      accent2: '#ff7758',
      seat: '#1d2740',
      extras: ['patrol', 'fenders', 'rack', 'headlight', 'plate'],
    },
  },
  loaner: {
    id: 'loaner',
    name: 'The Squeaker',
    value: 0,
    tier: 'loaner',
    plate: 'LOANER',
    stats: { maxSpeed: 13.8, accel: 8.3, brake: 18.5, reverse: 5, reverseAccel: 5.2, turn: 2.38, boostSpeed: 22.4, boostAccel: 15.2 },
    model: {
      kind: 'cruiser',
      frame: '#6ea9a0',
      accent: '#e7d4a5',
      accent2: '#c45a4b',
      seat: '#49392f',
      extras: ['basketCrate', 'crookedRack', 'rust', 'bell', 'plate'],
    },
  },
};

export const RIVAL_DEFS = [
  {
    id: 'babs',
    name: 'Babs Beakman',
    bike: 'mint',
    chars: ['babs'],
    speed: 4.25,
    route: 'coastEast',
    spawn: { x: 62, z: LANE_F, dirX: -1, dirZ: 0 },
    barks: ["HEY! THAT'S MY RIDE!", 'I JUST WAXED THAT!', 'SOMEONE CALL THE COAST GUARD!'],
  },
  {
    id: 'scooter',
    name: 'Scooter McGee',
    bike: 'boom',
    chars: ['scooter'],
    speed: 5.75,
    route: 'coastMid',
    spawn: { x: -10, z: LANE_F, dirX: -1, dirZ: 0 },
    barks: ['MY BOOM BOX!', 'NOT THE TAXI!', 'I HAD A PLAYLIST ON!'],
  },
  {
    id: 'chad',
    name: 'Chad Krill',
    bike: 'aero',
    chars: ['chad'],
    speed: 10.15,
    route: 'coast',
    spawn: { x: 18, z: LANE_F, dirX: -1, dirZ: 0 },
    barks: ['BRO! MY PRs ARE RUINED!', "THAT'S A RACE BIKE!", 'DO YOU EVEN KOM, BRO?'],
  },
  {
    id: 'brenda',
    name: 'Brenda Billworth',
    bike: 'bomber',
    chars: ['brenda'],
    speed: 7.35,
    route: 'center',
    spawn: { x: -35, z: LANE_R, dirX: 1, dirZ: 0 },
    barks: ["THAT'S MY DELIVERY!", 'FISH DASH WILL FIND YOU!', 'OH, CLUCK OFF!'],
  },
  {
    id: 'franny',
    name: 'Franny Feathers +1',
    bike: 'tandem',
    chars: ['franny1', 'franny2'],
    speed: 5.65,
    route: 'midEast',
    spawn: { x: 10, z: LANE_R, dirX: 1, dirZ: 0 },
    barks: ['TANDEM DOWN!', 'WE WERE ON A DATE!', 'NOT THE SURFBOARD!'],
  },
  {
    id: 'countess',
    name: 'Countess von Pouch',
    bike: 'royal',
    chars: ['countess'],
    speed: 4.72,
    route: 'coastMid',
    spawn: { x: 45, z: LANE_F, dirX: -1, dirZ: 0 },
    barks: ['HOW DARE YOU, PEASANT!', 'MY ROYAL POUCH!', "I'LL HAVE YOUR TAIL FRIED!"],
  },
  {
    id: 'mayor',
    name: 'Mayor Mortimer',
    bike: 'golden',
    chars: ['mayor'],
    speed: 6.9,
    route: 'coast',
    spawn: { x: 32, z: LANE_F, dirX: -1, dirZ: 0 },
    barks: ['MY GOLDEN BEAK!', 'VETO! VETO!', "I'LL BUILD A WALL AROUND YOU!"],
  },
];

export const PATROL_DEFS = [
  { id: 'p1', name: 'Officer Plume', route: 'coastEast', spawn: { x: 30, z: LANE_R, dirX: 1, dirZ: 0 } },
  { id: 'p2', name: 'Officer Sandpiper', route: 'coast', spawn: { x: 94, z: LANE_R, dirX: 1, dirZ: 0 } },
  { id: 'p3', name: 'Sergeant Seagull', route: 'coastWest', spawn: { x: -50, z: LANE_F, dirX: -1, dirZ: 0 } },
];

export const TIER_INFO = {
  starter: { label: 'YOUR RIDE', color: '#f6efe2' },
  loaner: { label: 'TUNA LOANER', color: '#d8c7a4' },
  standard: { label: 'EASY PICKIN’', color: '#7ce4c6' },
  sport: { label: 'FAST & FLASHY', color: '#6cc9ff' },
  premium: { label: 'HIGH ROLLER', color: '#ff94d0' },
  gold: { label: 'THE BIG ONE', color: '#ffd45a' },
  patrol: { label: 'BAY PATROL', color: '#ff706a' },
};

/* ------------------------------------------------------------------ */
/*  Wheels + bicycles                                                  */
/* ------------------------------------------------------------------ */

function resolveLayout(spec) {
  const kind = spec.model.kind;
  const base = {
    wheelR: 0.58,
    rearR: 0.58,
    frontR: 0.58,
    rearZ: -0.75,
    frontZ: 0.79,
    bbZ: -0.06,
    bbY: 0.54,
    bbR: 0.26,
    seatZ: -0.34,
    seatY: 1.24,
    barZ: 0.48,
    barY: 1.43,
    barW: 0.42,
    lean: 0.045,
  };
  if (kind === 'road') {
    Object.assign(base, { wheelR: 0.55, rearR: 0.55, frontR: 0.55, rearZ: -0.69, frontZ: 0.77, bbZ: -0.05, bbY: 0.5, bbR: 0.24, seatZ: -0.34, seatY: 1.31, barZ: 0.58, barY: 1.32, barW: 0.41, lean: 0.17 });
  } else if (kind === 'cargo') {
    Object.assign(base, { rearZ: -0.83, frontZ: 0.87, bbZ: -0.02, seatZ: -0.41, barZ: 0.53, barY: 1.42, barW: 0.45 });
  } else if (kind === 'ebike') {
    Object.assign(base, { wheelR: 0.57, rearR: 0.57, frontR: 0.57, rearZ: -0.75, frontZ: 0.81, bbZ: -0.06, bbY: 0.53, seatZ: -0.36, seatY: 1.27, barZ: 0.5, barY: 1.44, lean: 0.09 });
  } else if (kind === 'tandem') {
    Object.assign(base, { wheelR: 0.57, rearR: 0.57, frontR: 0.57, rearZ: -1.27, frontZ: 0.94, bbZ: -0.05, bbY: 0.54, seatZ: -0.31, seatY: 1.24, barZ: 0.5, barY: 1.43, barW: 0.42 });
  } else if (kind === 'vintage') {
    Object.assign(base, { seatZ: -0.37, seatY: 1.25, barZ: 0.5, barY: 1.46, barW: 0.44, bbZ: -0.08 });
  } else if (kind === 'chopper') {
    Object.assign(base, { wheelR: 0.67, rearR: 0.67, frontR: 0.53, rearZ: -0.94, frontZ: 1.0, bbZ: -0.1, bbY: 0.56, bbR: 0.25, seatZ: -0.43, seatY: 1.11, barZ: 0.62, barY: 1.52, barW: 0.53, lean: -0.035 });
  } else if (kind === 'patrol') {
    Object.assign(base, { seatZ: -0.34, seatY: 1.27, barZ: 0.5, barY: 1.46, barW: 0.43, bbZ: -0.06, lean: 0.08 });
  }
  const primary = {
    seatZ: base.seatZ,
    seatY: base.seatY,
    barZ: base.barZ,
    barY: base.barY,
    barW: base.barW,
    bbZ: base.bbZ,
    bbY: base.bbY,
    bbR: base.bbR,
    lean: base.lean,
    wheelR: base.wheelR,
    phase: 0,
  };
  const seats =
    kind === 'tandem'
      ? [
          { ...primary },
          {
            ...primary,
            seatZ: -1.05,
            barZ: -0.56,
            barY: 1.42,
            barW: 0.39,
            bbZ: -0.83,
            phase: 0.35,
            lean: 0.03,
          },
        ]
      : [primary];
  return { ...base, kind, seats };
}

export function layoutFor(spec) {
  return resolveLayout(spec);
}

function makeWheel(radius, kind, model, trimMat, popMat, accentMat) {
  const group = new THREE.Group();
  const thin = kind === 'road' || kind === 'tandem' && false;
  const tubeR = thin ? 0.043 : kind === 'patrol' ? 0.07 : 0.068;
  const tireMat = M('#232833', { rough: 0.88, metal: 0 });
  const whitewall = !thin && (kind !== 'patrol' || model.frame === '#f3f4ef') && kind !== 'chopper' ? true : (kind === 'chopper' || kind === 'patrol');
  const tireGeo = new THREE.TorusGeometry(radius - tubeR, tubeR, 10, 38);
  tireGeo.rotateY(PI / 2);
  const tire = new THREE.Mesh(tireGeo, tireMat);
  tire.castShadow = true;
  group.add(tire);
  if (kind === 'road') {
    const rimGeo = new THREE.TorusGeometry(radius - tubeR * 1.8, 0.022, 8, 36);
    rimGeo.rotateY(PI / 2);
    const rim = new THREE.Mesh(rimGeo, trimMat);
    group.add(rim);
    // deep-section carbon-style fairing ring
    const aeroGeo = new THREE.TorusGeometry(radius - 0.13, 0.026, 6, 32);
    aeroGeo.rotateY(PI / 2);
    const aero = new THREE.Mesh(aeroGeo, popMat);
    group.add(aero);
  } else {
    if (whitewall) {
      const wwGeo = new THREE.TorusGeometry(radius - tubeR * 1.35, 0.022, 6, 36);
      wwGeo.rotateY(PI / 2);
      const ww = new THREE.Mesh(wwGeo, M('#fff3d8', { rough: 0.8 }));
      group.add(ww);
    }
    const rimGeo = new THREE.TorusGeometry(radius - tubeR * 2.15, 0.018, 6, 36);
    rimGeo.rotateY(PI / 2);
    const rim = new THREE.Mesh(rimGeo, ((model.gold && (kind === 'vintage' || kind === 'chopper')) ? accentMat : trimMat));
    group.add(rim);
  }
  const hubGeo = new THREE.CylinderGeometry(0.065, 0.065, 0.18, 12);
  hubGeo.rotateZ(PI / 2);
  const hub = new THREE.Mesh(hubGeo, trimMat);
  group.add(hub);
  const spokeMat = M(model.gold ? '#ffd36a' : '#d8dde3', { rough: 0.35, metal: model.gold ? 0.75 : 0.5 });
  const spokes = kind === 'road' && false ? 8 : 12;
  for (let i = 0; i < spokes; i++) {
    const a = (i / spokes) * PI * 2;
    const spoke = new THREE.Mesh(unitCyl(6), spokeMat);
    spoke.position.set(0, Math.cos(a) * (radius - 0.08) * 0.5, Math.sin(a) * (radius - 0.08) * 0.5);
    spoke.quaternion.setFromAxisAngle(new V3(1, 0, 0), a);
    spoke.scale.set(0.008, radius - 0.09, 0.008);
    group.add(spoke);
  }
  batchRigidChildren(group);
  return group;
}

function makeFender(radius, material) {
  const geo = new THREE.TorusGeometry(radius + 0.045, 0.04, 6, 26, PI * 0.94);
  geo.rotateZ(PI * 0.03);
  geo.rotateY(PI / 2);
  const mesh = new THREE.Mesh(geo, material);
  mesh.castShadow = true;
  return mesh;
}

function buildBasket(kind, model, trimMat, popMat) {
  const g = new THREE.Group();
  const wicker = M('#c8955d', { rough: 0.92 });
  const wickerDark = M('#95643c', { rough: 0.92 });
  const w = 0.62;
  const h = 0.42;
  const d = 0.46;
  if (kind === 'basketCrate') {
    const wood = M('#b98c5c', { rough: 0.95 });
    addBox(g, new V3(w, 0.035, d), wood, new V3(0, -h / 2, 0));
    addBox(g, new V3(0.035, h, d), wood, new V3(-w / 2, 0, 0));
    addBox(g, new V3(0.035, h, d), wood, new V3(w / 2, 0, 0));
    addBox(g, new V3(w, h, 0.035), wood, new V3(0, 0, -d / 2));
    addBox(g, new V3(w, h, 0.035), wood, new V3(0, 0, d / 2));
    for (let i = -1; i <= 1; i += 2) {
      addBox(g, new V3(w + 0.045, 0.045, 0.045), wickerDark, new V3(0, h / 2, i * d / 2));
      addBox(g, new V3(0.045, 0.045, d + 0.045), wickerDark, new V3(i * w / 2, h / 2, 0));
    }
    // a couple of empty bottles in the crate
    for (let i = 0; i < 2; i++) {
      addCylinder(g, new V3(-0.12 + i * 0.22, -0.16, i ? 0.06 : -0.05), new V3(-0.12 + i * 0.22, 0.17, i ? 0.06 : -0.05), 0.055, M(i ? '#1fb6b0' : '#ffbb54', { rough: 0.25, metal: 0.15 }));
    }
    return g;
  }
  // woven open box
  addBox(g, new V3(w, 0.035, d), wicker, new V3(0, -h / 2, 0));
  addBox(g, new V3(0.035, h, d), wickerDark, new V3(-w / 2, 0, 0));
  addBox(g, new V3(0.035, h, d), wickerDark, new V3(w / 2, 0, 0));
  addBox(g, new V3(w, h, 0.035), wickerDark, new V3(0, 0, -d / 2));
  addBox(g, new V3(w, h, 0.035), wickerDark, new V3(0, 0, d / 2));
  for (let i = 0; i < 4; i++) {
    const yy = -h / 2 + 0.06 + i * (h - 0.12) / 3;
    const band = i % 2 ? wicker : wickerDark;
    addBox(g, new V3(w + 0.015, 0.034, 0.022), band, new V3(0, yy, d / 2 + 0.018), null, false);
    addBox(g, new V3(w + 0.015, 0.034, 0.022), band, new V3(0, yy, -d / 2 - 0.018), null, false);
    addBox(g, new V3(0.022, 0.034, d + 0.015), band, new V3(w / 2 + 0.018, yy, 0), null, false);
    addBox(g, new V3(0.022, 0.034, d + 0.015), band, new V3(-w / 2 - 0.018, yy, 0), null, false);
  }
  addBox(g, new V3(w + 0.05, 0.045, 0.05), wickerDark, new V3(0, h / 2, -d / 2));
  addBox(g, new V3(w + 0.05, 0.045, 0.05), wickerDark, new V3(0, h / 2, d / 2));
  addBox(g, new V3(0.05, 0.045, d + 0.05), wickerDark, new V3(-w / 2, h / 2, 0));
  addBox(g, new V3(0.05, 0.045, d + 0.05), wickerDark, new V3(w / 2, h / 2, 0));
  if (kind === 'basketFish') {
    for (let i = 0; i < 2; i++) {
      const fish = new THREE.Group();
      addSphere(fish, 1, M(i ? '#80bee2' : '#a7d9ef', { rough: 0.25, metal: 0.5 }), new V3(), { x: 0.075, y: 0.11, z: 0.28 }, 14);
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.16, 4), M(i ? '#5aa3d0' : '#86c3e4', { rough: 0.3, metal: 0.4 }));
      tail.rotation.x = -PI / 2;
      tail.position.z = -0.33;
      fish.add(tail);
      addSphere(fish, 0.018, M('#162230', { rough: 0.3 }), new V3(0.045, 0.04, 0.2), null, 8, false);
      addSphere(fish, 0.018, M('#162230', { rough: 0.3 }), new V3(-0.045, 0.04, 0.2), null, 8, false);
      fish.position.set(i ? 0.12 : -0.1, 0.09, i ? 0.02 : -0.03);
      fish.rotation.set(-0.55, i ? 0.25 : -0.2, i ? 0.2 : -0.3);
      batchRigidChildren(fish);
      g.add(fish);
    }
  } else if (kind === 'basketFlowers') {
    const stemMat = M('#2a8a53', { rough: 0.85 });
    const colors = [model.accent2 || '#ff8aa5', '#ffe178', '#fff3da', '#ff8c69'];
    for (let i = 0; i < 6; i++) {
      const x = -0.2 + (i % 3) * 0.2;
      const z = -0.09 + Math.floor(i / 3) * 0.17;
      const top = 0.22 + (i % 2) * 0.1;
      addCylinder(g, new V3(x, -0.1, z), new V3(x * 1.18, top, z * 1.1), 0.012, stemMat, 6, false);
      const flower = new THREE.Group();
      const petalMat = M(colors[i % colors.length], { rough: 0.7 });
      for (let p = 0; p < 5; p++) {
        const a = (p / 5) * PI * 2;
        addSphere(flower, 0.062, petalMat, new V3(Math.cos(a) * 0.055, 0, Math.sin(a) * 0.055), { x: 1, y: 0.48, z: 1 }, 8, false);
      }
      addSphere(flower, 0.045, M('#ffd34f', { rough: 0.7 }), new V3(0, 0.025, 0), { x: 1, y: 0.65, z: 1 }, 8, false);
      flower.position.set(x * 1.18, top, z * 1.1);
      batchRigidChildren(flower);
      g.add(flower);
    }
  }
  return g;
}

function buildBoombox(model) {
  const g = new THREE.Group();
  const casing = M('#222a3c', { rough: 0.5, metal: 0.2 });
  const trim = M(model.accent2, { rough: 0.4, metal: 0.2 });
  addBox(g, new V3(0.78, 0.47, 0.34), casing, new V3(0, 0.02, 0));
  addBox(g, new V3(0.82, 0.07, 0.38), trim, new V3(0, -0.12, 0.01));
  addBox(g, new V3(0.8, 0.07, 0.38), trim, new V3(0, 0.21, 0.01));
  const speakerMat = M('#111726', { rough: 0.55, metal: 0.3 });
  const coneMat = M('#505d78', { rough: 0.35, metal: 0.5 });
  for (let s = -1; s <= 1; s += 2) {
    const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.05, 24), speakerMat);
    sp.rotation.x = PI / 2;
    sp.position.set(s * 0.22, 0.01, -0.18);
    g.add(sp);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.018, 6, 24), coneMat);
    ring.position.set(s * 0.22, 0.01, -0.21);
    g.add(ring);
    addSphere(g, 0.05, coneMat, new V3(s * 0.22, 0.01, -0.21), { x: 1, y: 1, z: 0.45 }, 10, false);
  }
  // cassette deck
  addBox(g, new V3(0.12, 0.15, 0.035), M('#111726', { rough: 0.35, metal: 0.2 }), new V3(0, 0.07, -0.18));
  addBox(g, new V3(0.07, 0.03, 0.045), M('#ff7ca5', { rough: 0.3, emissive: '#ff4c90', emissiveIntensity: 0.5 }), new V3(0, 0.09, -0.2), null, false);
  // handle & antenna
  addTube(g, [new V3(-0.26, 0.25, 0), new V3(-0.2, 0.36, 0), new V3(0.2, 0.36, 0), new V3(0.26, 0.25, 0)], 0.026, trim, 16, 6);
  addCylinder(g, new V3(0.33, 0.24, 0.05), new V3(0.48, 0.78, 0.05), 0.012, trim, 6, false);
  // LED equaliser strips on the back, visible to the chase camera
  const leds = [];
  const colors = ['#ff5c9d', '#ffd45a', '#48e0d2', '#ff5c9d', '#48e0d2', '#ffd45a'];
  for (let i = 0; i < 6; i++) {
    const ledMat = new THREE.MeshBasicMaterial({ color: colors[i], toneMapped: false });
    const led = addBox(g, new V3(0.045, 0.028, 0.026), ledMat, new V3(-0.185 + i * 0.074, 0.16, -0.185), null, false);
    leds.push(led);
  }
  g.userData.leds = leds;
  return g;
}

function buildSurfboard(colorA, colorB) {
  const g = new THREE.Group();
  const boardMat = M(colorA, { rough: 0.35, metal: 0.05 });
  const boardGeo = new THREE.CapsuleGeometry(0.16, 1.95, 6, 14);
  const board = new THREE.Mesh(boardGeo, boardMat);
  board.rotation.x = PI / 2;
  board.scale.set(1.5, 1, 0.34);
  board.castShadow = true;
  g.add(board);
  const stripe = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 1.72, 4, 8), M(colorB, { rough: 0.4 }));
  stripe.rotation.x = PI / 2;
  stripe.scale.set(0.5, 1, 0.35);
  stripe.position.set(0, 0.075, 0.0);
  g.add(stripe);
  addCylinder(g, new V3(-0.26, 1.22, 0), new V3(0.26, 0.95, 0), 0.022, M('#f7ebd4', { rough: 0.8 }), 6, false);
  return g;
}

function buildParasol() {
  const g = new THREE.Group();
  const poleMat = M('#ffd36c', { rough: 0.35, metal: 0.6 });
  addCylinder(g, new V3(0, 0, 0), new V3(0, 1.8, 0), 0.022, poleMat, 8);
  const canopyGeo = new THREE.ConeGeometry(0.62, 0.24, 12, 1, true).toNonIndexed();
  const colors = [new THREE.Color('#ffd36c'), new THREE.Color('#8b56c4'), new THREE.Color('#fff1d7'), new THREE.Color('#8b56c4')];
  const pos = canopyGeo.attributes.position;
  const colArr = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i += 3) {
    const c = colors[(i / 3) % colors.length];
    for (let k = 0; k < 3; k++) {
      colArr[(i + k) * 3] = c.r;
      colArr[(i + k) * 3 + 1] = c.g;
      colArr[(i + k) * 3 + 2] = c.b;
    }
  }
  canopyGeo.setAttribute('color', new THREE.BufferAttribute(colArr, 3));
  canopyGeo.computeVertexNormals();
  const canopy = new THREE.Mesh(canopyGeo, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.8 }));
  canopy.position.y = 1.86;
  canopy.castShadow = true;
  g.add(canopy);
  const fringe = new THREE.Mesh(new THREE.TorusGeometry(0.59, 0.035, 6, 30), M('#ffd36c', { rough: 0.5, metal: 0.2 }));
  fringe.rotation.x = PI / 2;
  fringe.position.y = 1.74;
  g.add(fringe);
  addSphere(g, 0.065, M('#ffd36c', { rough: 0.3, metal: 0.7 }), new V3(0, 2.02, 0), null, 12, false);
  return g;
}

export function createBike(spec) {
  const model = spec.model;
  const kind = model.kind;
  const cfg = resolveLayout(spec);
  const group = new THREE.Group();
  const frameMat = M(model.frame, { rough: model.gold ? 0.24 : kind === 'road' ? 0.35 : 0.42, metal: model.gold ? 0.82 : kind === 'road' ? 0.35 : 0.28 });
  const trimMat = M(model.accent, { rough: 0.34, metal: model.gold ? 0.75 : 0.42 });
  const popMat = M(model.accent2, { rough: 0.44, metal: 0.15 });
  const seatMat = M(model.seat, { rough: 0.7, metal: 0.02 });
  const darkMat = M('#202736', { rough: 0.58, metal: 0.2 });
  const chromeMat = M('#dfe5e8', { rough: 0.22, metal: 0.72 });
  const goldMat = M('#f8c442', { rough: 0.22, metal: 0.82 });
  const accentMat = model.gold ? goldMat : trimMat;
  const rearAxle = new V3(0, cfg.rearR, cfg.rearZ);
  const frontAxle = new V3(0, cfg.frontR, cfg.frontZ);
  const bb = new V3(0, cfg.bbY, cfg.bbZ);
  const primary = cfg.seats[0];
  const seatTop = new V3(0, primary.seatY - 0.05, primary.seatZ + 0.05);
  const barCenter = new V3(0, primary.barY, primary.barZ);
  const headTop = new V3(0, primary.barY - 0.16, primary.barZ - 0.08);
  const headBot = new V3(0, headTop.y - 0.35, headTop.z + 0.045);
  const frameR = kind === 'road' ? 0.032 : kind === 'chopper' ? 0.043 : 0.04;

  // Wheels
  const rearWheel = makeWheel(cfg.rearR, kind, model, trimMat, popMat, accentMat);
  rearWheel.position.copy(rearAxle);
  group.add(rearWheel);
  const frontWheel = makeWheel(cfg.frontR, kind, model, trimMat, popMat, accentMat);
  frontWheel.position.copy(frontAxle);
  group.add(frontWheel);

  // Main frame
  if (kind === 'cruiser' || kind === 'vintage' || kind === 'cargo') {
    addTube(group, [seatTop, new V3(0, 0.94, 0.03), new V3(0, 0.81, 0.27), headBot], frameR, frameMat, 22, 10);
    addTube(group, [headBot, new V3(0, 0.64, 0.42), new V3(0, 0.51, 0.28), bb], frameR * 0.95, frameMat, 20, 10);
  } else if (kind === 'chopper') {
    addTube(group, [headTop, new V3(0, 1.19, 0.42), new V3(0, 0.98, 0.02), seatTop], frameR, frameMat, 24, 10);
    addTube(group, [headBot, new V3(0, 0.72, 0.56), new V3(0, 0.55, 0.36), bb], frameR, frameMat, 24, 10);
  } else if (kind === 'tandem') {
    addCylinder(group, seatTop, headTop, frameR, frameMat, 10);
    addCylinder(group, headBot, bb, frameR, frameMat, 10);
    addCylinder(group, bb, seatTop, frameR, frameMat, 10);
    const rearSeat = cfg.seats[1];
    const rearSeatTop = new V3(0, rearSeat.seatY - 0.05, rearSeat.seatZ + 0.05);
    const rearBB = new V3(0, cfg.bbY, rearSeat.bbZ);
    addCylinder(group, new V3(0, bb.y - 0.02, bb.z), rearBB, frameR, frameMat, 10);
    addCylinder(group, rearBB, rearSeatTop, frameR, frameMat, 10);
    addCylinder(group, new V3(0, seatTop.y - 0.13, seatTop.z), new V3(0, rearSeatTop.y - 0.08, rearSeatTop.z + 0.18), frameR * 0.82, frameMat, 10);
    addCylinder(group, new V3(0, rearSeat.barY - 0.02, rearSeat.barZ), new V3(0, primary.seatY - 0.09, primary.seatZ), 0.032, frameMat, 10);
  } else {
    // road / ebike / patrol
    addCylinder(group, seatTop, headTop, frameR, frameMat, 10);
    addCylinder(group, headBot, bb, frameR, frameMat, 10);
    addCylinder(group, bb, seatTop, frameR, frameMat, 10);
  }

  // Rear triangle
  addCylinder(group, bb, rearAxle, frameR * 0.62, frameMat, 8);
  addCylinder(group, seatTop, rearAxle, frameR * 0.58, frameMat, 8);
  if (kind === 'tandem') {
    const rearSeat = cfg.seats[1];
    const rearBB = new V3(0, cfg.bbY, rearSeat.bbZ);
    addCylinder(group, rearBB, rearAxle, frameR * 0.62, frameMat, 8);
    addCylinder(group, new V3(0, rearSeat.seatY - 0.05, rearSeat.seatZ + 0.05), rearAxle, frameR * 0.58, frameMat, 8);
  }
  // Head tube and fork
  addCylinder(group, headBot, headTop, frameR * 1.34, popMat, 12);
  addTube(group, [headBot, new V3(0, headBot.y - 0.18, frontAxle.z - 0.055), new V3(0, frontAxle.y + 0.1, frontAxle.z - 0.02), frontAxle], frameR * 0.72, chromeMat, 16, 8);
  // Rear dropouts & decorative lugs
  addSphere(group, 0.055, chromeMat, rearAxle, { x: 0.5, y: 1, z: 1 }, 10, false);
  addSphere(group, 0.052, chromeMat, new V3(0, cfg.bbY, cfg.bbZ), { x: 0.7, y: 1, z: 1 }, 10, false);
  // Bottom bracket shell
  const bbShell = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.24, 14), popMat);
  bbShell.rotation.z = PI / 2;
  bbShell.position.copy(bb);
  group.add(bbShell);

  // Seat post, saddle(s)
  for (let si = 0; si < cfg.seats.length; si++) {
    const st = cfg.seats[si];
    const top = new V3(0, st.seatY - 0.06, st.seatZ + 0.05);
    addCylinder(group, new V3(0, st.bbY, st.bbZ), top, 0.028, chromeMat, 8);
    const saddle = addSphere(group, 1, seatMat, new V3(0, st.seatY, st.seatZ), { x: 0.24, y: 0.09, z: kind === 'chopper' ? 0.58 : 0.38 }, 18, true);
    if (model.gold) {
      addBox(group, new V3(0.34, 0.025, 0.08), goldMat, new V3(0, st.seatY - 0.02, st.seatZ - 0.33), null, false);
    }
    void saddle;
  }

  // Handlebars
  const barMat = kind === 'chopper' || kind === 'road' ? chromeMat : frameMat;
  addCylinder(group, headTop, barCenter.clone().add(new V3(0, -0.035, 0)), 0.033, chromeMat, 10);
  const gripMat = M('#232735', { rough: 0.84, metal: 0 });
  const barW = primary.barW;
  const barZ = primary.barZ;
  const barY = primary.barY;
  if (kind === 'road') {
    for (let s = -1; s <= 1; s += 2) {
      addTube(
        group,
        [
          new V3(0, barY, barZ),
          new V3(s * 0.2, barY, barZ + 0.02),
          new V3(s * 0.37, barY - 0.02, barZ + 0.11),
          new V3(s * 0.405, barY - 0.17, barZ + 0.14),
          new V3(s * 0.4, barY - 0.3, barZ + 0.03),
          new V3(s * 0.385, barY - 0.32, barZ - 0.07),
        ],
        0.026,
        trimMat,
        22,
        8
      );
      addCylinder(group, new V3(s * 0.402, barY - 0.17, barZ + 0.14), new V3(s * 0.395, barY - 0.27, barZ - 0.01), 0.035, gripMat, 8, false);
    }
  } else if (kind === 'chopper') {
    for (let s = -1; s <= 1; s += 2) {
      addTube(
        group,
        [
          new V3(0, barY - 0.02, barZ),
          new V3(s * 0.25, barY + 0.09, barZ + 0.05),
          new V3(s * 0.47, barY + 0.11, barZ - 0.08),
          new V3(s * 0.56, barY + 0.08, barZ - 0.27),
        ],
        0.029,
        chromeMat,
        20,
        8
      );
      addCylinder(group, new V3(s * 0.47, barY + 0.11, barZ - 0.08), new V3(s * 0.57, barY + 0.08, barZ - 0.29), 0.04, gripMat, 8, false);
    }
  } else {
    addTube(
      group,
      [
        new V3(-barW, barY, barZ + 0.035),
        new V3(-barW * 0.72, barY, barZ),
        new V3(barW * 0.72, barY, barZ),
        new V3(barW, barY, barZ + 0.035),
      ],
      0.029,
      barMat,
      20,
      8
    );
    for (let s = -1; s <= 1; s += 2) {
      addCylinder(group, new V3(s * (barW - 0.17), barY, barZ + 0.032), new V3(s * (barW + 0.015), barY, barZ + 0.036), 0.043, gripMat, 10, false);
    }
    if (kind === 'patrol') {
      addTube(group, [new V3(-barW * 0.7, barY, barZ + 0.02), new V3(0, barY + 0.1, barZ + 0.1), new V3(barW * 0.7, barY, barZ + 0.02)], 0.022, chromeMat, 16, 6, false);
    }
  }

  // Cranks & chainring
  const cranks = [];
  const crankCount = kind === 'tandem' ? 2 : 1;
  for (let ci = 0; ci < crankCount; ci++) {
    const cbb = ci === 0 ? bb : new V3(0, cfg.bbY, cfg.seats[1].bbZ);
    const crank = new THREE.Group();
    crank.position.copy(cbb);
    const ringMat = model.gold ? goldMat : kind === 'road' ? popMat : chromeMat;
    const chainring = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.026, 8, 24), ringMat);
    chainring.rotation.y = PI / 2;
    chainring.position.x = 0.13;
    crank.add(chainring);
    // chainring spider
    for (let i = 0; i < 3; i++) {
      const arm = new THREE.Mesh(unitCyl(6), ringMat);
      const a = (i / 3) * PI * 2;
      arm.position.set(0.13, Math.cos(a) * 0.065, Math.sin(a) * 0.065);
      arm.quaternion.setFromAxisAngle(new V3(1, 0, 0), a);
      arm.scale.set(0.018, 0.13, 0.018);
      crank.add(arm);
    }
    // arms: left goes up (+Y), right goes down (-Y)
    addCylinder(crank, new V3(-0.15, 0, 0), new V3(-0.15, cfg.bbR, 0), 0.025, chromeMat, 8, false);
    addCylinder(crank, new V3(0.15, 0, 0), new V3(0.15, -cfg.bbR, 0), 0.025, chromeMat, 8, false);
    addBox(crank, new V3(0.16, 0.035, 0.11), darkMat, new V3(-0.23, cfg.bbR, 0), null, false);
    addBox(crank, new V3(0.16, 0.035, 0.11), darkMat, new V3(0.23, -cfg.bbR, 0), null, false);
    batchRigidChildren(crank);
    group.add(crank);
    cranks.push(crank);
    // chain
    if (ci === 0) {
      const rearSprocket = 0.075;
      addCylinder(group, new V3(0.11, cbb.y + cfg.bbR + 0.13, cbb.z), new V3(0.11, cfg.rearR + rearSprocket, cfg.rearZ), 0.012, darkMat, 6, false);
      addCylinder(group, new V3(0.11, cbb.y - cfg.bbR - 0.135, cbb.z), new V3(0.11, cfg.rearR - rearSprocket, cfg.rearZ), 0.012, darkMat, 6, false);
    }
  }

  // License plate on the back
  const plateText = spec.plate || spec.name.toUpperCase();
  const plateBg = spec.tier === 'gold' ? '#ffd45a' : spec.tier === 'patrol' ? '#d9efff' : '#fff1d4';
  const plateTex = makePlateTexture(plateText, plateBg, '#142843');
  const plateY = kind === 'chopper' ? 1.13 : 0.94;
  const plateZ = cfg.rearZ - 0.4;
  addBox(group, new V3(0.42, 0.155, 0.035), darkMat, new V3(0, plateY, plateZ), null, false);
  const plateMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.39, 0.13), new THREE.MeshBasicMaterial({ map: plateTex, toneMapped: false }));
  plateMesh.rotation.y = PI;
  plateMesh.position.set(0, plateY, plateZ - 0.022);
  group.add(plateMesh);

  // Extras
  const anim = { tassels: [], flags: [], leds: [], lights: null, headlight: null, parasol: null, boombox: null };
  const extras = model.extras || [];
  const basketCenter = new V3(0, barY - 0.17, frontAxle.z + 0.28);
  const rackY = 2 * cfg.rearR + 0.09;
  const rackZ = cfg.rearZ - 0.03;
  let rack = false;
  for (const extra of extras) {
    if (extra === 'fenders' || extra === 'goldFenders') {
      const mat = extra === 'goldFenders' ? goldMat : (kind === 'patrol' ? popMat : trimMat);
      const rf = makeFender(cfg.rearR, mat);
      rf.position.set(0, rearAxle.y, rearAxle.z);
      group.add(rf);
      const ff = makeFender(cfg.frontR, mat);
      ff.position.set(0, frontAxle.y, frontAxle.z);
      ff.rotation.x = 0.65;
      group.add(ff);
    } else if (extra === 'rack' || extra === 'crookedRack') {
      rack = true;
      addBox(group, new V3(0.34, 0.035, 0.52), trimMat, new V3(0, rackY, rackZ), new V3(0, 0, extra === 'crookedRack' ? 0.05 : 0), false);
      addCylinder(group, new V3(-0.16, rackY, rackZ - 0.2), new V3(-0.15, cfg.rearR, cfg.rearZ), 0.016, chromeMat, 6, false);
      addCylinder(group, new V3(0.16, rackY, rackZ - 0.2), new V3(0.15, cfg.rearR, cfg.rearZ), 0.016, chromeMat, 6, false);
      addCylinder(group, new V3(-0.16, rackY, rackZ + 0.22), new V3(-0.07, seatTop.y - 0.1, seatTop.z - 0.02), 0.016, chromeMat, 6, false);
      addCylinder(group, new V3(0.16, rackY, rackZ + 0.22), new V3(0.07, seatTop.y - 0.1, seatTop.z - 0.02), 0.016, chromeMat, 6, false);
      if (kind === 'tandem' && extra === 'rack') {
        addBox(group, new V3(0.38, 0.035, 0.42), trimMat, new V3(0, rackY, rackZ), null, false);
      }
    } else if (extra === 'basketFish' || extra === 'basketFlowers' || extra === 'basketCrate' || extra === 'frontCrate') {
      const basket = buildBasket(extra === 'frontCrate' ? 'basketCrate' : extra, model, trimMat, popMat);
      batchRigidChildren(basket);
      basket.position.copy(basketCenter);
      group.add(basket);
      addCylinder(group, new V3(-0.18, basketCenter.y + 0.18, basketCenter.z - 0.22), new V3(-0.25, barY - 0.03, barZ + 0.02), 0.018, chromeMat, 6, false);
      addCylinder(group, new V3(0.18, basketCenter.y + 0.18, basketCenter.z - 0.22), new V3(0.25, barY - 0.03, barZ + 0.02), 0.018, chromeMat, 6, false);
    } else if (extra === 'bell') {
      const bellMat = model.gold ? goldMat : chromeMat;
      addSphere(group, 0.055, bellMat, new V3(-barW * 0.68, barY + 0.065, barZ + 0.015), { x: 1, y: 0.72, z: 1 }, 12, false);
      addBox(group, new V3(0.07, 0.018, 0.025), popMat, new V3(-barW * 0.74, barY + 0.07, barZ - 0.02), null, false);
    } else if (extra === 'tassels') {
      const cols = [model.accent2, model.accent, '#fff1d8'];
      for (let s = -1; s <= 1; s += 2) {
        const tg = new THREE.Group();
        tg.position.set(s * barW, barY - 0.015, barZ + 0.045);
        for (let j = 0; j < 3; j++) {
          const ribbon = addBox(tg, new V3(0.022, 0.32, 0.012), M(cols[j % cols.length], { rough: 0.8 }), new V3(s * (j - 1) * 0.028, -0.17, -0.01 * j), null, false);
          ribbon.rotation.z = s * -0.05 * (j - 1);
        }
        batchRigidChildren(tg);
        group.add(tg);
        anim.tassels.push({ g: tg, phase: s * 0.8 });
      }
    } else if (extra === 'flag') {
      addCylinder(group, new V3(0.2, 0.95, rackZ - 0.25), new V3(0.27, 1.75, rackZ - 0.3), 0.016, chromeMat, 6, false);
      const flag = new THREE.Group();
      flag.position.set(0.265, 1.71, rackZ - 0.295);
      addBox(flag, new V3(0.32, 0.21, 0.02), popMat, new V3(0.17, 0, 0), null, false);
      flag.rotation.y = 0.38;
      group.add(flag);
      anim.flags.push({ g: flag, phase: 1.2 });
    } else if (extra === 'boombox') {
      if (!rack) {
        addBox(group, new V3(0.38, 0.035, 0.55), trimMat, new V3(0, rackY, rackZ), null, false);
      }
      const boom = buildBoombox(model);
      batchRigidChildren(boom);
      boom.position.set(0, rackY + 0.255, rackZ - 0.03);
      group.add(boom);
      anim.boombox = boom;
      anim.leds.push(...(boom.userData.leds || []));
    } else if (extra === 'dropbars') {
      // built above
    } else if (extra === 'bottle') {
      addCylinder(group, new V3(0, 0.82, 0.18), new V3(0, 1.1, 0.44), 0.062, popMat, 12, false);
      addCylinder(group, new V3(0, 1.1, 0.44), new V3(0, 1.16, 0.485), 0.038, M('#f4f0e6', { rough: 0.6 }), 10, false);
    } else if (extra === 'number7') {
      const tex = makeSignTexture({ title: '7', bg: '#f8f1df', fg: '#e94f4a', accent: '#1f3158', border: '#1f3158', width: 128, height: 128, fontSize: 86, radius: 16 });
      addBox(group, new V3(0.24, 0.24, 0.024), M('#fff5df', { rough: 0.6 }), new V3(0.06, 0.94, seatTop.z - 0.03), new V3(0, 0, 0.1), false);
      const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.21, 0.21), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
      plate.rotation.y = PI;
      plate.position.set(0.06, 0.94, seatTop.z - 0.046);
      plate.rotation.z = -0.1;
      group.add(plate);
    } else if (extra === 'battery') {
      addBox(group, new V3(0.16, 0.22, 0.52), darkMat, new V3(0, 0.77, 0.2), new V3(-0.42, 0, 0));
      addBox(group, new V3(0.175, 0.045, 0.34), M('#47f0df', { rough: 0.3, emissive: '#1fc1b9', emissiveIntensity: 0.6 }), new V3(0, 0.86, 0.2), new V3(-0.42, 0, 0), false);
    } else if (extra === 'deliveryBox') {
      const box = new THREE.Group();
      addBox(box, new V3(0.62, 0.54, 0.5), M('#ffc94d', { rough: 0.72 }), new V3(0, 0.27, 0));
      addBox(box, new V3(0.635, 0.12, 0.515), popMat, new V3(0, 0.4, 0));
      addBox(box, new V3(0.66, 0.07, 0.54), M('#fff3dd', { rough: 0.65 }), new V3(0, 0.58, 0));
      const tex = makeSignTexture({ title: 'FISH DASH', sub: 'HOT & FRESH', bg: '#ff5c9d', fg: '#fff4dd', accent: '#ffe16c', border: '#ffe16c', width: 512, height: 320, fontSize: 62, subSize: 28, radius: 20 });
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.36), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
      sign.rotation.y = PI;
      sign.position.set(0, 0.28, -0.253);
      box.add(sign);
      box.position.set(0, rackY - 0.02, rackZ + 0.02);
      group.add(box);
      if (!rack) {
        addBox(group, new V3(0.4, 0.035, 0.62), trimMat, new V3(0, rackY - 0.025, rackZ + 0.02), null, false);
      }
    } else if (extra === 'headlight') {
      addCylinder(group, headTop.clone().add(new V3(0, -0.06, 0.08)), headTop.clone().add(new V3(0, -0.06, 0.2)), 0.085, chromeMat, 14, false);
      const lens = new THREE.Mesh(new THREE.CircleGeometry(0.07, 18), new THREE.MeshBasicMaterial({ color: '#fff2b0', toneMapped: false }));
      lens.position.copy(headTop).add(new V3(0, -0.06, 0.205));
      group.add(lens);
      anim.headlight = lens;
    } else if (extra === 'phone') {
      addBox(group, new V3(0.19, 0.025, 0.12), darkMat, new V3(0, barY + 0.075, barZ + 0.02), new V3(-0.5, 0, 0), false);
      addBox(group, new V3(0.16, 0.012, 0.09), M('#4ce8dc', { rough: 0.3, emissive: '#1bbeb8', emissiveIntensity: 0.6 }), new V3(0, barY + 0.09, barZ + 0.025), new V3(-0.5, 0, 0), false);
    } else if (extra === 'surfboard') {
      const board = buildSurfboard('#ff8f62', '#ffe074');
      batchRigidChildren(board);
      board.position.set(0.38, 1.72, -0.3);
      board.rotation.set(0.04, 0, -0.09);
      group.add(board);
      addCylinder(group, new V3(0.14, 1.38, rackZ + 0.26), new V3(0.44, 1.82, -0.22), 0.026, darkMat, 6, false);
      addCylinder(group, new V3(0.14, 1.38, rackZ - 0.3), new V3(0.44, 1.98, -0.38), 0.026, darkMat, 6, false);
    } else if (extra === 'parasol') {
      const parasol = buildParasol();
      batchRigidChildren(parasol);
      parasol.position.set(0.13, 1.01, rackZ - 0.13);
      parasol.rotation.set(-0.2, 0, -0.14);
      group.add(parasol);
      anim.parasol = parasol;
    } else if (extra === 'filigree') {
      for (let s = -1; s <= 1; s += 2) {
        const curl = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.022, 6, 22, PI * 1.45), goldMat);
        curl.position.set(s * 0.06, 0.78, 0.08);
        curl.rotation.y = s * 0.3;
        curl.rotation.z = 0.5 * s;
        group.add(curl);
      }
      addSphere(group, 0.065, goldMat, new V3(0, 1.02, 0.36), null, 12, false);
      addBox(group, new V3(0.02, 0.1, 0.52), goldMat, new V3(0.113, cfg.bbY + 0.08, cfg.bbZ - 0.14), null, false);
    } else if (extra === 'sweptBars') {
      // built above
    } else if (extra === 'bananaSeat') {
      addSphere(group, 1, seatMat, new V3(0, primary.seatY - 0.01, primary.seatZ - 0.13), { x: 0.26, y: 0.085, z: 0.68 }, 18, true);
    } else if (extra === 'sissyBar') {
      for (let s = -1; s <= 1; s += 2) {
        addTube(group, [new V3(s * 0.16, cfg.rearR, cfg.rearZ), new V3(s * 0.17, 1.45, cfg.rearZ - 0.32), new V3(s * 0.13, 2.12, cfg.rearZ - 0.4)], 0.03, chromeMat, 16, 8);
      }
      addCylinder(group, new V3(-0.15, 2.08, cfg.rearZ - 0.398), new V3(0.15, 2.08, cfg.rearZ - 0.398), 0.032, chromeMat, 10, false);
      addCylinder(group, new V3(-0.15, 1.74, cfg.rearZ - 0.36), new V3(0.15, 1.74, cfg.rearZ - 0.36), 0.026, chromeMat, 10, false);
      addBox(group, new V3(0.32, 0.32, 0.08), seatMat, new V3(0, 1.86, cfg.rearZ - 0.37), null, false);
    } else if (extra === 'flagMayor') {
      addCylinder(group, new V3(0, 2.1, cfg.rearZ - 0.4), new V3(0, 2.85, cfg.rearZ - 0.42), 0.024, goldMat, 8);
      const flagTex = makeSignTexture({ title: 'MAYOR', bg: '#fff1d5', fg: '#1b315b', accent: '#ffcc4f', border: '#1b315b', width: 512, height: 220, fontSize: 92, sub: '4 VICE BAY', subSize: 30, radius: 14 });
      const flag = new THREE.Group();
      flag.position.set(0, 2.62, cfg.rearZ - 0.42);
      const flagMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.58, 0.25), new THREE.MeshBasicMaterial({ map: flagTex, side: THREE.DoubleSide, toneMapped: false }));
      flagMesh.position.set(0.32, 0.02, -0.12);
      flagMesh.rotation.y = Math.PI + 0.35;
      flag.add(flagMesh);
      group.add(flag);
      anim.flags.push({ g: flag, phase: 2.1 });
    } else if (extra === 'horn') {
      addCylinder(group, new V3(-0.2, barY - 0.12, barZ + 0.02), new V3(-0.34, barY - 0.12, barZ + 0.1), 0.055, goldMat, 14, false);
      const hornCone = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.04, 0.14, 16, 1, true), goldMat);
      hornCone.rotation.x = PI / 2;
      hornCone.rotation.z = -0.5;
      hornCone.position.set(-0.37, barY - 0.12, barZ + 0.16);
      group.add(hornCone);
    } else if (extra === 'rust') {
      const rustMat = M('#9c5b32', { rough: 0.95 });
      addBox(group, new V3(0.08, 0.16, 0.28), rustMat, new V3(0.01, 0.97, 0.15), new V3(0.2, 0.2, 0.1), false);
      addBox(group, new V3(0.07, 0.22, 0.18), rustMat, new V3(-0.06, 0.66, -0.31), null, false);
      addBox(group, new V3(0.05, 0.09, 0.24), rustMat, new V3(0.26, 0.78, -0.2), new V3(0, 0, 0.15), false);
      // crooked spare plate
      addBox(group, new V3(0.02, 0.18, 0.26), M('#d6c596', { rough: 0.9 }), new V3(-0.21, 0.92, -0.1), new V3(0.08, 0, 0.22), false);
    } else if (extra === 'patrol') {
      // emergency light bar, side lettering, rear box
      addBox(group, new V3(0.24, 0.035, 0.42), trimMat, new V3(0, rackY, rackZ), null, false);
      addCylinder(group, new V3(-0.14, rackY, rackZ - 0.17), new V3(0, rackY + 0.26, rackZ - 0.19), 0.016, chromeMat, 6, false);
      addCylinder(group, new V3(0.14, rackY, rackZ - 0.17), new V3(0, rackY + 0.26, rackZ - 0.19), 0.016, chromeMat, 6, false);
      addBox(group, new V3(0.54, 0.06, 0.16), darkMat, new V3(0, rackY + 0.3, rackZ - 0.2), null, false);
      const redMat = new THREE.MeshBasicMaterial({ color: '#ff2b4f', toneMapped: false });
      const blueMat = new THREE.MeshBasicMaterial({ color: '#2f77ff', toneMapped: false });
      addSphere(group, 0.105, redMat, new V3(-0.19, rackY + 0.39, rackZ - 0.2), { x: 0.9, y: 0.85, z: 0.85 }, 16, false);
      addSphere(group, 0.105, blueMat, new V3(0.19, rackY + 0.39, rackZ - 0.2), { x: 0.9, y: 0.85, z: 0.85 }, 16, false);
      const glowTex = makeGlowTexture();
      const mkGlow = (color, x) => {
        const sm = new THREE.SpriteMaterial({ map: glowTex, color, transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
        const sp = new THREE.Sprite(sm);
        sp.position.set(x, rackY + 0.39, rackZ - 0.26);
        sp.scale.set(1.3, 1.3, 1);
        group.add(sp);
        return sp;
      };
      anim.lights = { redMat, blueMat, redGlow: mkGlow('#ff304c', -0.19), blueGlow: mkGlow('#3d84ff', 0.19) };
      // side BAY PATROL panels
      const sideTex = makeSignTexture({ title: 'BAY PATROL', bg: '#f2f3ed', fg: '#1b3f79', accent: '#ff7c5a', border: '#1b3f79', width: 512, height: 160, fontSize: 78, radius: 14 });
      for (let s = -1; s <= 1; s += 2) {
        const panel = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.2), new THREE.MeshBasicMaterial({ map: sideTex, toneMapped: false }));
        panel.position.set(s * 0.2, 0.99, 0.02);
        panel.rotation.y = s * PI / 2;
        group.add(panel);
        addBox(group, new V3(0.025, 0.26, 0.66), trimMat, new V3(s * 0.18, 0.98, 0.02), null, false);
      }
      // rear radio box
      addBox(group, new V3(0.3, 0.22, 0.25), trimMat, new V3(0, rackY + 0.02, rackZ + 0.19));
      addBox(group, new V3(0.05, 0.16, 0.26), popMat, new V3(-0.16, rackY + 0.03, rackZ + 0.19), null, false);
      addBox(group, new V3(0.05, 0.16, 0.26), popMat, new V3(0.16, rackY + 0.03, rackZ + 0.19), null, false);
    } else if (extra === 'plate') {
      // the license plate is always built above
    }
  }

  group.traverse((o) => {
    if (o.isMesh) o.frustumCulled = true;
  });
  batchRigidChildren(group);

  return {
    group,
    spec,
    cfg,
    wheels: [rearWheel, frontWheel],
    cranks,
    anim,
    spin: 0,
    rearWheel,
    frontWheel,
  };
}

export function updateBikeVisual(bike, { time, speedNorm, cadence, dt = 0, pedaling = true, boosting = false, sirenPhase = 0, lightsActive = false }) {
  const norm = Math.min(1.25, Math.abs(speedNorm) / 24);
  if (dt > 0) {
    bike.spin += (speedNorm * dt) / Math.max(0.45, bike.cfg.wheelR);
    for (const w of bike.wheels) w.rotation.x = bike.spin;
  }
  for (const c of bike.cranks) c.rotation.x = cadence;
  const a = bike.anim;
  for (const t of a.tassels) {
    t.g.rotation.x = 0.28 + Math.sin(time * 8 + t.phase) * 0.12 - norm * 0.34;
    t.g.rotation.z = Math.sin(time * 6.3 + t.phase) * 0.1;
  }
  for (const f of a.flags) {
    f.g.rotation.x = Math.sin(time * 5 + f.phase) * 0.1 + Math.sin(time * 11 + f.phase) * 0.04;
    f.g.rotation.z = Math.sin(time * 7 + f.phase) * 0.06;
  }
  if (a.parasol) {
    a.parasol.rotation.z = -0.14 + Math.sin(time * 3.5) * 0.035 + Math.sin(time * 8) * norm * 0.025;
    a.parasol.rotation.x = -0.2 + Math.sin(time * 2.8 + 1) * 0.025;
  }
  if (a.leds.length) {
    a.leds.forEach((led, i) => {
      led.scale.y = 0.5 + Math.abs(Math.sin(time * (5.2 + i * 0.7) + i * 1.3)) * (boosting ? 1.5 : 0.9) + (i % 2 ? 0.5 : 0) * Math.max(0, Math.sin(time * 9 + i));
    });
  }
  if (a.lights) {
    const L = a.lights;
    const redOn = lightsActive ? (Math.sin(sirenPhase * 9) > 0) : true;
    const blueOn = lightsActive ? !redOn : true;
    L.redMat.color.set(redOn ? '#ff2a4a' : '#4e1322');
    L.blueMat.color.set(blueOn ? '#2d7aff' : '#162a60');
    L.redGlow.material.opacity = redOn ? 0.9 : 0.12;
    L.blueGlow.material.opacity = blueOn ? 0.9 : 0.12;
    const s = 1.15 + (lightsActive ? 0.25 * Math.abs(Math.sin(sirenPhase * 12)) : 0);
    L.redGlow.scale.set(s, s, 1);
    L.blueGlow.scale.set(s, s, 1);
  }
}

/* ------------------------------------------------------------------ */
/*  Pelican rider                                                      */
/* ------------------------------------------------------------------ */

function buildHat(head, ch) {
  const g = new THREE.Group();
  const color = ch.hatColor || '#ffd45a';
  const colorMat = M(color, { rough: 0.68 });
  const ribbonMat = M(ch.ribbon || '#ff826d', { rough: 0.55 });
  const crownMat = M('#fff8e8', { rough: 0.85 });
  const style = ch.hat;
  if (style === 'cap') {
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.295, 26, 14, 0, PI * 2, 0, PI / 2), colorMat);
    dome.scale.set(1, 0.65, 1.03);
    dome.position.set(0, 0.16, 0);
    dome.castShadow = true;
    g.add(dome);
    const brim = addSphere(g, 1, colorMat, new V3(0, 0.2, ch.capBack ? -0.27 : 0.27), { x: 0.29, y: 0.032, z: 0.19 }, 20, true);
    brim.rotation.x = ch.capBack ? -0.12 : 0.12;
    addSphere(g, 0.038, ribbonMat, new V3(0, 0.355, 0), null, 10, false);
    if (ch.capBack) {
      const strap = new THREE.Mesh(new THREE.TorusGeometry(0.275, 0.025, 6, 24, PI * 0.8), M('#1f2b46', { rough: 0.6 }));
      strap.rotation.x = PI / 2;
      strap.rotation.z = PI + 0.3;
      strap.position.y = 0.18;
      g.add(strap);
    } else {
      addBox(g, new V3(0.2, 0.085, 0.035), ribbonMat, new V3(0, 0.26, 0.277), new V3(-0.12, 0, 0), false);
    }
  } else if (style === 'sunhat') {
    g.rotation.set(-0.08, 0.08, -0.11);
    const brimMat = M('#ffe8b6', { rough: 0.86 });
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.66, 0.035, 36), brimMat);
    brim.position.y = 0.21;
    brim.castShadow = true;
    g.add(brim);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.3, 26, 14, 0, PI * 2, 0, PI * 0.54), colorMat);
    dome.scale.set(1, 0.72, 1.03);
    dome.position.y = 0.235;
    dome.castShadow = true;
    g.add(dome);
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.286, 0.036, 8, 28), ribbonMat);
    band.rotation.x = PI / 2;
    band.position.y = 0.305;
    g.add(band);
    // floppy bow
    addSphere(g, 1, ribbonMat, new V3(-0.3, 0.33, 0.09), { x: 0.11, y: 0.055, z: 0.06 }, 12, false);
    addSphere(g, 1, ribbonMat, new V3(-0.34, 0.25, 0.11), { x: 0.06, y: 0.14, z: 0.03 }, 12, false);
    addSphere(g, 0.035, M('#ffe178', { rough: 0.4 }), new V3(-0.3, 0.33, 0.13), null, 8, false);
  } else if (style === 'bighat') {
    g.rotation.set(-0.09, 0.05, -0.16);
    const brimMat = M(color, { rough: 0.62 });
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.82, 0.045, 40), brimMat);
    brim.position.y = 0.23;
    brim.castShadow = true;
    g.add(brim);
    const trim = new THREE.Mesh(new THREE.TorusGeometry(0.74, 0.022, 6, 40), ribbonMat);
    trim.rotation.x = PI / 2;
    trim.position.y = 0.258;
    g.add(trim);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.36, 26, 16, 0, PI * 2, 0, PI * 0.56), colorMat);
    dome.scale.set(1, 0.9, 1.02);
    dome.position.y = 0.25;
    dome.castShadow = true;
    g.add(dome);
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.335, 0.044, 8, 28), ribbonMat);
    band.rotation.x = PI / 2;
    band.position.y = 0.345;
    g.add(band);
    // sweeping plume + brooch
    const plumeMat = new THREE.MeshStandardMaterial({ color: ch.plume || '#f0a0e0', roughness: 0.7, side: THREE.DoubleSide });
    for (let i = 0; i < 3; i++) {
      const leaf = featherMesh(0.72 - i * 0.1, 0.26, plumeMat);
      leaf.position.set(0.2 + i * 0.03, 0.5, 0.0);
      leaf.rotation.order = 'YXZ';
      leaf.rotation.set(-0.75 - i * 0.12, 2.0 + i * 0.25, 0.35);
      g.add(leaf);
    }
    addSphere(g, 0.065, M('#ffd45a', { rough: 0.2, metal: 0.8 }), new V3(0.22, 0.42, 0.25), { x: 1, y: 1, z: 0.5 }, 12, false);
  } else if (style === 'tophat') {
    g.rotation.set(-0.02, 0.05, -0.08);
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.275, 0.295, 0.48, 28), colorMat);
    crown.position.y = 0.49;
    crown.castShadow = true;
    g.add(crown);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.283, 0.283, 0.035, 28), colorMat);
    top.position.y = 0.74;
    g.add(top);
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.44, 0.04, 32), colorMat);
    brim.position.y = 0.275;
    brim.castShadow = true;
    g.add(brim);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.299, 0.301, 0.105, 28, 1, true), ribbonMat);
    band.position.y = 0.34;
    g.add(band);
    addBox(g, new V3(0.11, 0.1, 0.035), M('#ffe06a', { rough: 0.25, metal: 0.75 }), new V3(0, 0.34, 0.295), null, false);
    // patriotic card
    addBox(g, new V3(0.18, 0.11, 0.02), M('#ff7461', { rough: 0.65 }), new V3(0.17, 0.37, 0.235), new V3(0, 0.6, 0.14), false);
  } else if (style === 'police') {
    g.rotation.set(-0.02, 0, 0);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.305, 26, 14, 0, PI * 2, 0, PI * 0.55), colorMat);
    dome.scale.set(1, 0.74, 1.04);
    dome.position.y = 0.17;
    dome.castShadow = true;
    g.add(dome);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.312, 0.314, 0.085, 28, 1, true), M('#101b35', { rough: 0.55 }));
    band.position.y = 0.252;
    g.add(band);
    const piping = new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.018, 6, 26), ribbonMat);
    piping.rotation.x = PI / 2;
    piping.position.y = 0.302;
    g.add(piping);
    const brim = addSphere(g, 1, M('#131c33', { rough: 0.48 }), new V3(0, 0.205, 0.28), { x: 0.3, y: 0.035, z: 0.2 }, 20, true);
    brim.rotation.x = 0.16;
    // badge shield
    const badge = new THREE.Mesh(new THREE.CircleGeometry(0.065, 8), M('#ffd25e', { rough: 0.25, metal: 0.7 }));
    badge.position.set(0, 0.335, 0.275);
    badge.rotation.x = -0.2;
    g.add(badge);
    addSphere(g, 0.042, M('#fff2ba', { rough: 0.3, metal: 0.5 }), new V3(0, 0.47, 0), { x: 1, y: 0.5, z: 1 }, 10, false);
  } else if (style === 'visor') {
    const brim = addSphere(g, 1, colorMat, new V3(0, 0.18, 0.26), { x: 0.31, y: 0.032, z: 0.22 }, 20, true);
    brim.rotation.x = 0.14;
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.268, 0.038, 8, 26), colorMat);
    band.rotation.x = PI / 2;
    band.position.y = 0.17;
    g.add(band);
    addBox(g, new V3(0.12, 0.06, 0.04), ribbonMat, new V3(0, 0.2, 0.275), null, false);
  } else if (style === 'sweatband') {
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.264, 0.042, 8, 26), colorMat);
    band.rotation.x = PI / 2;
    band.position.y = 0.15;
    g.add(band);
    // a little knot & tails at the back
    addSphere(g, 0.06, colorMat, new V3(0, 0.14, -0.27), null, 10, false);
    for (let s = -1; s <= 1; s += 2) {
      const tail = addBox(g, new V3(0.065, 0.3, 0.02), colorMat, new V3(s * 0.07, 0.0, -0.3), new V3(0.3, 0, s * 0.35), false);
      tail.castShadow = false;
    }
  } else if (style === 'flowercrown') {
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.266, 0.036, 8, 28), M('#3f8f58', { rough: 0.8 }));
    band.rotation.x = PI / 2;
    band.position.y = 0.2;
    g.add(band);
    const cols = ['#fff0d0', '#ffd35e', '#ff88a6', '#fff0d0', '#ffd35e', '#ff88a6', '#fff0d0'];
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * PI * 2;
      const f = new THREE.Group();
      const pm = M(cols[i], { rough: 0.72 });
      for (let p = 0; p < 5; p++) {
        const pa = (p / 5) * PI * 2;
        addSphere(f, 0.05, pm, new V3(Math.cos(pa) * 0.045, 0, Math.sin(pa) * 0.045), { x: 1, y: 0.55, z: 1 }, 8, false);
      }
      addSphere(f, 0.034, M('#ffb932', { rough: 0.7 }), new V3(0, 0.015, 0), { x: 1, y: 0.65, z: 1 }, 8, false);
      f.position.set(Math.sin(a) * 0.255, 0.245, Math.cos(a) * 0.255);
      g.add(f);
    }
  }
  head.add(g);
  return g;
}

function buildGlasses(head, ch) {
  const style = ch.glasses;
  const g = new THREE.Group();
  const metal = M(ch.glassesColor || '#ffd36a', { rough: 0.28, metal: 0.72 });
  const darkLens = new THREE.MeshStandardMaterial({ color: '#192a38', roughness: 0.15, metalness: 0.55, emissive: '#0a1720', emissiveIntensity: 0.35 });
  if (!style) {
    return null;
  }
  if (style === 'aviator') {
    for (let s = -1; s <= 1; s += 2) {
      const lens = addSphere(g, 0.1, darkLens, new V3(s * 0.12, 0.075, 0.238), { x: 0.95, y: 0.67, z: 0.22 }, 16, false);
      lens.rotation.y = s * 0.22;
      const brow = addBox(g, new V3(0.19, 0.025, 0.035), metal, new V3(s * 0.12, 0.147, 0.236), null, false);
      brow.rotation.y = s * 0.22;
      addCylinder(g, new V3(s * 0.215, 0.085, 0.21), new V3(s * 0.252, 0.065, -0.03), 0.018, metal, 6, false);
      // warm reflection
      addBox(g, new V3(0.08, 0.018, 0.018), M('#ffe4a8', { rough: 0.2, emissive: '#ffbb6e', emissiveIntensity: 0.25 }), new V3(s * 0.1, 0.09, 0.264), new V3(0, s * 0.2, -0.55), false);
    }
    addCylinder(g, new V3(-0.035, 0.095, 0.255), new V3(0.035, 0.095, 0.255), 0.016, metal, 6, false);
  } else if (style === 'round') {
    for (let s = -1; s <= 1; s += 2) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.082, 0.02, 8, 24), metal);
      ring.position.set(s * 0.118, 0.075, 0.252);
      ring.rotation.y = s * 0.22;
      ring.castShadow = false;
      g.add(ring);
      const lens = new THREE.Mesh(new THREE.CircleGeometry(0.07, 20), darkLens);
      lens.position.set(s * 0.118, 0.075, 0.249);
      lens.rotation.y = s * 0.22;
      g.add(lens);
      addBox(g, new V3(0.055, 0.018, 0.015), M('#fff4da', { rough: 0.2, emissive: '#ffe3a0', emissiveIntensity: 0.2 }), new V3(s * 0.1, 0.095, 0.267), new V3(0, s * 0.22, -0.6), false);
      addCylinder(g, new V3(s * 0.2, 0.09, 0.22), new V3(s * 0.25, 0.065, -0.04), 0.017, metal, 6, false);
    }
    addCylinder(g, new V3(-0.04, 0.085, 0.26), new V3(0.04, 0.085, 0.26), 0.015, metal, 6, false);
  } else if (style === 'shades') {
    for (let s = -1; s <= 1; s += 2) {
      const lens = addBox(g, new V3(0.2, 0.088, 0.046), darkLens, new V3(s * 0.117, 0.078, 0.248), null, false);
      lens.rotation.y = s * 0.24;
      lens.rotation.z = -s * 0.06;
      addBox(g, new V3(0.075, 0.017, 0.02), M('#6c96ab', { rough: 0.18, metal: 0.4, emissive: '#5d9ab3', emissiveIntensity: 0.25 }), new V3(s * 0.095, 0.102, 0.273), new V3(0, s * 0.24, -0.52), false);
      addCylinder(g, new V3(s * 0.218, 0.085, 0.225), new V3(s * 0.258, 0.065, -0.035), 0.02, M('#171d2d', { rough: 0.4 }), 6, false);
    }
    addBox(g, new V3(0.085, 0.032, 0.04), M('#171d2d', { rough: 0.4 }), new V3(0, 0.095, 0.254), null, false);
  } else if (style === 'sport') {
    const lensMat = new THREE.MeshStandardMaterial({ color: '#ff8a32', roughness: 0.12, metalness: 0.65, emissive: '#b9500f', emissiveIntensity: 0.35 });
    const shield = new THREE.Mesh(new THREE.SphereGeometry(0.25, 20, 12, 0.35, PI * 0.72, 1.25, 0.55), lensMat);
    shield.scale.set(1.05, 0.66, 0.68);
    shield.position.set(0, 0.08, 0.045);
    g.add(shield);
    addTube(g, [new V3(-0.022, 0.105, 0.273), new V3(0, 0.135, 0.282), new V3(0.022, 0.105, 0.273)], 0.018, metal, 8, 6, false);
    addBox(g, new V3(0.23, 0.025, 0.035), metal, new V3(0, 0.132, 0.236), null, false);
    for (let s = -1; s <= 1; s += 2) addCylinder(g, new V3(s * 0.22, 0.085, 0.17), new V3(s * 0.255, 0.065, -0.04), 0.016, metal, 6, false);
  } else if (style === 'monocle') {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.087, 0.021, 8, 24), metal);
    ring.position.set(0.122, 0.078, 0.255);
    ring.rotation.y = 0.22;
    g.add(ring);
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.073, 20), new THREE.MeshStandardMaterial({ color: '#d8f1f5', roughness: 0.05, metalness: 0.35, transparent: true, opacity: 0.42 }));
    lens.position.set(0.122, 0.078, 0.25);
    lens.rotation.y = 0.22;
    g.add(lens);
    addTube(g, [new V3(0.2, 0.02, 0.235), new V3(0.275, -0.1, 0.2), new V3(0.285, -0.24, 0.14), new V3(0.25, -0.35, 0.08)], 0.012, metal, 16, 6, false);
    // second, uncovered brow
    addBox(g, new V3(0.18, 0.035, 0.04), M('#f5f0e3', { rough: 0.8 }), new V3(-0.12, 0.19, 0.22), new V3(0, 0, 0.22), false);
  }
  head.add(g);
  return g;
}

function buildFeet(root, legMat, footMat) {
  // leg meshes are stored separately, added here once
  const legs = {};
  for (const side of [-1, 1]) {
    const thigh = new THREE.Mesh(unitCyl(10), legMat);
    const shin = new THREE.Mesh(unitCyl(10), legMat);
    const knee = new THREE.Mesh(sphereGeo(10), legMat);
    const hip = new THREE.Mesh(sphereGeo(10), legMat);
    const foot = new THREE.Group();
    const web = new THREE.Mesh(sphereGeo(14), footMat);
    web.scale.set(0.16, 0.06, 0.3);
    web.castShadow = true;
    foot.add(web);
    for (let i = -1; i <= 1; i++) {
      const toe = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.2, 5), footMat);
      toe.rotation.x = PI / 2;
      toe.position.set(i * 0.095, -0.01, 0.27);
      toe.scale.z = 0.55;
      foot.add(toe);
    }
    batchRigidChildren(foot);
    thigh.castShadow = shin.castShadow = knee.castShadow = hip.castShadow = true;
    knee.scale.setScalar(0.085);
    hip.scale.setScalar(0.1);
    root.add(thigh, shin, knee, hip, foot);
    legs[side] = { thigh, shin, knee, hip, foot };
  }
  return legs;
}

export function createRider(charKey, seat, opts = {}) {
  const ch = CHARACTERS[charKey];
  const root = new THREE.Group();
  const seed = (opts.seed ?? 0) + charKey.length * 0.37;
  const bodyRadius = 0.56;
  const bodyBaseY = seat.seatY + 0.62;
  const bodyBaseZ = seat.seatZ - 0.03;
  const bodyMat = M(ch.body || '#fff8e8', { rough: 0.84, metal: 0.02 });
  const whiteSoft = new THREE.MeshStandardMaterial({ color: ch.body || '#fff8e8', roughness: 0.85, metalness: 0.02, side: THREE.DoubleSide });
  const bodyGroup = new THREE.Group();
  bodyGroup.position.set(0, bodyBaseY, bodyBaseZ);
  bodyGroup.rotation.x = seat.lean;
  root.add(bodyGroup);
  addSphere(bodyGroup, bodyRadius, bodyMat, new V3(0, 0, 0), { x: 0.88, y: 1.03, z: 1.1 }, 28, true);

  // Shirt / plumage pattern shell
  const shirtTex = makeShirtTexture(ch.shirt);
  const shirtMat = new THREE.MeshStandardMaterial({ map: shirtTex, roughness: 0.8, metalness: 0.02, side: THREE.FrontSide });
  const shirtGeo = new THREE.SphereGeometry(0.572, 32, 20, 0, PI * 2, PI * 0.36, PI * 0.47);
  const shirt = new THREE.Mesh(shirtGeo, shirtMat);
  shirt.scale.set(0.88, 1.03, 1.1);
  shirt.castShadow = true;
  bodyGroup.add(shirt);
  // collar
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.185, 0.04, 8, 24), M(ch.ribbon || ch.shirt.base, { rough: 0.7 }));
  collar.rotation.x = PI / 2 - 0.2;
  collar.position.set(0, 0.45, 0.25);
  bodyGroup.add(collar);

  // Tail feathers
  const tail = new THREE.Group();
  tail.position.set(0, -0.03, -0.5);
  bodyGroup.add(tail);
  for (let i = -2; i <= 2; i++) {
    const leaf = featherMesh(0.86 - Math.abs(i) * 0.06, 0.3, whiteSoft);
    leaf.rotation.order = 'YXZ';
    leaf.rotation.set(-0.2 - Math.abs(i) * 0.04, PI + i * 0.22, 0);
    leaf.position.set(i * 0.045, 0, 0);
    tail.add(leaf);
  }

  // Neck and head
  const neckPivot = new THREE.Group();
  neckPivot.position.set(0, 0.34, 0.25);
  bodyGroup.add(neckPivot);
  addTube(
    neckPivot,
    [new V3(0, -0.07, -0.02), new V3(0, 0.25, -0.07), new V3(0, 0.56, 0.06), new V3(0, 0.68, 0.31)],
    0.155,
    bodyMat,
    22,
    14,
    true
  );
  const head = new THREE.Group();
  head.position.set(0, 0.72, 0.36);
  neckPivot.add(head);
  addSphere(head, 0.275, bodyMat, new V3(0, 0, 0), { x: 1.0, y: 0.98, z: 1.04 }, 28, true);
  // feathery cheek tufts
  for (let s = -1; s <= 1; s += 2) {
    const tuft = featherMesh(0.28, 0.14, whiteSoft);
    tuft.rotation.order = 'YXZ';
    tuft.rotation.set(-0.1, PI + s * 0.65, s * 0.25);
    tuft.position.set(s * 0.19, -0.05, -0.13);
    head.add(tuft);
  }

  // Eyes
  const blackMat = M('#121725', { rough: 0.25, metal: 0.05 });
  const glintMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });
  for (let s = -1; s <= 1; s += 2) {
    addSphere(head, 0.088, M('#fffaf0', { rough: 0.4 }), new V3(s * 0.178, 0.075, 0.165), { x: 0.8, y: 1, z: 0.55 }, 14, false);
    addSphere(head, 0.05, blackMat, new V3(s * 0.197, 0.075, 0.21), { x: 0.8, y: 1, z: 0.6 }, 12, false);
    addSphere(head, 0.017, glintMat, new V3(s * 0.213, 0.092, 0.236), null, 8, false);
  }
  // Brows: permanently a little smug
  for (let s = -1; s <= 1; s += 2) {
    const brow = addBox(head, new V3(0.16, 0.034, 0.05), M(ch.brow || '#f3e7d4', { rough: 0.85 }), new V3(s * 0.13, 0.2, 0.195), new V3(0, s * 0.2, -s * 0.24), false);
    brow.castShadow = false;
  }
  const glasses = buildGlasses(head, ch);

  // Beak: upper mandible and a magnificent wobbling pouch
  const upperBeakMat = new THREE.MeshStandardMaterial({ color: '#ffc44a', roughness: 0.42, metalness: 0.04, emissive: '#b46412', emissiveIntensity: 0.06 });
  const pouchMat = new THREE.MeshStandardMaterial({ color: '#ff9848', roughness: 0.5, metalness: 0.02, emissive: '#b43f12', emissiveIntensity: 0.08 });
  const upperBeak = new THREE.Group();
  upperBeak.position.set(0, 0.015, 0.17);
  head.add(upperBeak);
  const sections = [
    { z: 0.0, w: 0.195, top: 0.105, bot: -0.035 },
    { z: 0.38, w: 0.175, top: 0.09, bot: -0.035 },
    { z: 0.76, w: 0.135, top: 0.042, bot: -0.06 },
    { z: 1.02, w: 0.075, top: -0.012, bot: -0.1 },
    { z: 1.12, w: 0.03, top: -0.075, bot: -0.19 },
    { z: 1.13, w: 0.012, top: -0.17, bot: -0.235 },
  ];
  const pos = [];
  const idx = [];
  sections.forEach((s, i) => {
    pos.push(
      0, s.top + 0.032, s.z,
      -s.w, s.top, s.z,
      -s.w * 0.86, s.bot, s.z,
      s.w * 0.86, s.bot, s.z,
      s.w, s.top, s.z
    );
    if (i < sections.length - 1) {
      const a = i * 5;
      const b = a + 5;
      for (let k = 0; k < 5; k++) {
        const k2 = (k + 1) % 5;
        // Outward-facing winding for the closed upper-mandible tube.
        idx.push(a + k, a + k2, b + k, a + k2, b + k2, b + k);
      }
    }
  });
  const beakGeo = new THREE.BufferGeometry();
  beakGeo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  beakGeo.setIndex(idx);
  beakGeo.computeVertexNormals();
  const upperMesh = new THREE.Mesh(beakGeo, upperBeakMat);
  upperMesh.castShadow = true;
  upperBeak.add(upperMesh);
  // little orange tip hook
  addSphere(upperBeak, 0.06, M('#f38b2e', { rough: 0.45 }), new V3(0, -0.16, 1.1), { x: 0.65, y: 1.15, z: 1.1 }, 12, false);
  // upper ridge highlight
  addBox(upperBeak, new V3(0.03, 0.025, 0.62), M('#ffe48a', { rough: 0.45 }), new V3(0, 0.11, 0.36), new V3(0.075, 0, 0), false);
  const jaw = new THREE.Group();
  jaw.position.set(0, -0.02, 0.17);
  head.add(jaw);
  const pouch = addSphere(jaw, 0.22, pouchMat, new V3(0, -0.175, 0.6), { x: 0.98, y: 1.1, z: 2.55 }, 28, true);
  const pouchBaseScale = pouch.scale.clone();
  // mouth line / lower lip
  addBox(jaw, new V3(0.35, 0.045, 0.9), M('#ffd35e', { rough: 0.48 }), new V3(0, -0.055, 0.54), new V3(0.02, 0, 0), false);
  // nostril dots on upper beak
  for (let s = -1; s <= 1; s += 2) addSphere(upperBeak, 0.022, M('#744016', { rough: 0.7 }), new V3(s * 0.06, 0.115, 0.18), { x: 1, y: 0.3, z: 1.3 }, 8, false);
  // Mustache for the Mayor and Patrol
  if (ch.mustache) {
    const mustMat = new THREE.MeshStandardMaterial({ color: ch.mustache, roughness: 0.86, side: THREE.DoubleSide });
    for (let s = -1; s <= 1; s += 2) {
      const m = featherMesh(0.28, 0.12, mustMat);
      m.rotation.order = 'YXZ';
      m.rotation.set(-1.25, PI + s * 0.38, -s * 0.45);
      m.position.set(s * 0.03, 0.01, 0.235);
      head.add(m);
    }
  }

  // Hats, plume & hairdo
  const hat = buildHat(head, ch);
  if (ch.ponytail) {
    const ponyMat = new THREE.MeshStandardMaterial({ color: ch.ponytail, roughness: 0.82, side: THREE.DoubleSide });
    const scr = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.028, 6, 16), M('#fff1d6', { rough: 0.6 }));
    scr.position.set(0, 0.13, -0.28);
    scr.rotation.x = 0.4;
    head.add(scr);
    for (let i = 0; i < 3; i++) {
      const f = featherMesh(0.52 - i * 0.07, 0.19, ponyMat);
      f.rotation.order = 'YXZ';
      f.rotation.set(0.95 + i * 0.08, PI - 0.15 + i * 0.28, 0.12);
      f.position.set(0, 0.14, -0.29);
      head.add(f);
    }
  }
  if (ch.crest) {
    const crestMat = new THREE.MeshStandardMaterial({ color: ch.crest, roughness: 0.8, side: THREE.DoubleSide });
    for (let i = 0; i < 3; i++) {
      const f = featherMesh(0.27, 0.1, crestMat);
      f.rotation.order = 'YXZ';
      f.rotation.set(-0.25, PI + (i - 1) * 0.2, (i - 1) * 0.2);
      f.position.set((i - 1) * 0.04, 0.24, 0.0);
      head.add(f);
    }
  }

  // Scarf, gold chain, mayoral sash
  let scarf = null;
  if (ch.scarf) {
    scarf = new THREE.Group();
    scarf.position.set(0, 0.44, 0.13);
    const scarfMat = new THREE.MeshStandardMaterial({ color: ch.scarf, roughness: 0.78, side: THREE.DoubleSide });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.205, 0.06, 8, 24), scarfMat);
    ring.rotation.x = PI / 2 - 0.16;
    ring.position.set(0, 0.02, 0.11);
    bodyGroup.add(ring);
    for (let i = 0; i < 2; i++) {
      const ribbon = featherMesh(0.86 - i * 0.12, 0.2, scarfMat);
      ribbon.rotation.order = 'YXZ';
      ribbon.rotation.set(0.1, PI + (i ? 0.28 : -0.2), 0);
      ribbon.position.set(i ? 0.035 : -0.035, 0, 0);
      scarf.add(ribbon);
    }
    bodyGroup.add(scarf);
  }
  if (ch.chain) {
    const chainMat = M('#ffd45a', { rough: 0.25, metal: 0.78 });
    const chain = new THREE.Mesh(new THREE.TorusGeometry(0.255, 0.026, 6, 26, PI * 1.05), chainMat);
    chain.position.set(0, 0.28, 0.2);
    chain.rotation.set(0.35, 0, PI * 0.98);
    bodyGroup.add(chain);
    addSphere(bodyGroup, 0.062, chainMat, new V3(0, -0.02, 0.575), { x: 1, y: 1.15, z: 0.35 }, 12, false);
  }
  if (ch.sash) {
    const sashMat = M(ch.sash, { rough: 0.62 });
    addBox(bodyGroup, new V3(0.145, 1.02, 0.045), sashMat, new V3(0.06, 0.02, -0.588), new V3(0, 0, 0.55), false);
    addBox(bodyGroup, new V3(0.145, 1.02, 0.045), sashMat, new V3(0.06, 0.02, 0.6), new V3(0, 0, -0.55), false);
  }
  if (charKey === 'patrol') {
    const tex = makeSignTexture({ title: 'BAY PATROL', bg: '#ffd45a', fg: '#1b335c', accent: '#fff3da', border: '#1b335c', width: 512, height: 180, fontSize: 78, radius: 16 });
    const badge = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.15), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
    badge.rotation.y = PI;
    badge.position.set(0, 0.17, -0.608);
    bodyGroup.add(badge);
  }

  // Wing-arms reaching for the handlebars
  const wings = {};
  const wristLocal = new V3(seat.barW * 0.93, seat.barY - bodyBaseY, seat.barZ - bodyBaseZ);
  for (const s of [-1, 1]) {
    const wing = new THREE.Group();
    wing.position.set(s * 0.39, 0.24, 0.12);
    bodyGroup.add(wing);
    const wrist = new V3(s * wristLocal.x, wristLocal.y, wristLocal.z);
    const localWrist = wrist.clone().sub(wing.position);
    const elbow = new V3(s * 0.25, -0.13, 0.25);
    addTube(
      wing,
      [new V3(0, 0, 0), new V3(s * 0.15, -0.1, 0.16), elbow, localWrist.clone().multiplyScalar(0.76).add(new V3(s * 0.01, 0.01, 0.02)), localWrist],
      0.105,
      bodyMat,
      20,
      10,
      true
    );
    addSphere(wing, 0.105, bodyMat, localWrist, { x: 1.05, y: 0.82, z: 1.08 }, 14, true);
    // finger feathers curled around the grips
    for (let j = 0; j < 3; j++) {
      const f = featherMesh(0.32, 0.13, whiteSoft);
      f.rotation.order = 'YXZ';
      f.rotation.set(-0.62 - j * 0.06, PI - s * (0.2 + j * 0.14), s * 0.1);
      f.position.copy(localWrist).add(new V3(s * 0.045, 0.025, -0.02));
      wing.add(f);
    }
    // folded primaries along the flank
    for (let j = 0; j < 3; j++) {
      const f = featherMesh(0.68 - j * 0.07, 0.21, whiteSoft);
      f.rotation.order = 'YXZ';
      f.rotation.set(1.12 + j * 0.04, PI + s * (0.12 + j * 0.1), s * 0.08);
      f.position.set(s * 0.08, -0.07 - j * 0.025, -0.02);
      wing.add(f);
    }
    wings[s] = wing;
  }

  // Legs
  const legMat = M(ch.limb || '#ffa13f', { rough: 0.62, metal: 0.02 });
  const footMat = M('#f18d35', { rough: 0.58, metal: 0.02 });
  const legs = buildFeet(root, legMat, footMat);

  // Batch static geometry inside each animated pivot while keeping every
  // individually animated mesh (pouch, scarf ribbons, legs, wheels) separate.
  batchRigidChildren(bodyGroup);
  batchRigidChildren(tail);
  batchRigidChildren(head);
  if (glasses) batchRigidChildren(glasses);
  batchRigidChildren(upperBeak);
  batchRigidChildren(jaw, { skip: new Set([pouch]) });
  batchRigidChildren(hat);
  for (const side of [-1, 1]) batchRigidChildren(wings[side]);

  const rider = {
    root,
    charKey,
    ch,
    seed,
    bodyGroup,
    bodyBaseY,
    bodyBaseZ,
    lean: seat.lean,
    neckPivot,
    head,
    upperBeak,
    jaw,
    pouch,
    pouchBaseScale,
    glasses,
    hat,
    tail,
    scarf,
    wings,
    legs,
    seat,
    cadenceAngle: opts.phase || 0,
    mouthOpen: 0,
    lookBias: opts.lookBias ?? -0.27,
  };
  return rider;
}

const _tmpA = new V3();
const _tmpB = new V3();
const _tmpDir = new V3();
const _tmpKnee = new V3();
const _yAxis = new V3(0, 1, 0);

function setBoneCylinder(mesh, a, b, radius) {
  _tmpDir.subVectors(b, a);
  const len = _tmpDir.length();
  mesh.position.copy(a).addScaledVector(_tmpDir, 0.5);
  mesh.quaternion.setFromUnitVectors(_yAxis, _tmpDir.normalize());
  mesh.scale.set(radius, len, radius);
}

function poseOneLeg(rider, side, angle, opts) {
  const seat = rider.seat;
  const leg = rider.legs[side];
  const hipX = side * 0.205;
  const hipY = seat.seatY + 0.2;
  const hipZ = seat.seatZ + 0.045;
  const R = seat.bbR;
  let footX = side * 0.3;
  let footY = seat.bbY + R * Math.cos(angle) + 0.015;
  let footZ = seat.bbZ + R * Math.sin(angle) + 0.03;
  if (opts.kick > 0 && opts.kickSide === side) {
    const sw = Math.sin(Math.min(1, Math.max(0, opts.kick)) * PI);
    footX = side * (0.3 + 0.92 * sw);
    footY += 0.28 * sw;
    footZ += 0.16 * sw;
  }
  const L1 = 0.6;
  const L2 = 0.62;
  let dy = footY - hipY;
  let dz = footZ - hipZ;
  let d = Math.hypot(dy, dz);
  const maxD = L1 + L2 - 0.01;
  if (d > maxD) {
    const k = maxD / d;
    dy *= k;
    dz *= k;
    d = maxD;
    footY = hipY + dy;
    footZ = hipZ + dz;
  }
  const uy = dy / d;
  const uz = dz / d;
  const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
  const py = uz;
  const pz = -uy;
  const kneeX = hipX + (footX - hipX) * 0.5 + side * 0.04;
  const kneeY = hipY + uy * a + py * h;
  const kneeZ = hipZ + uz * a + pz * h;
  const hip = _tmpA.set(hipX, hipY, hipZ);
  const knee = _tmpB.set(kneeX, kneeY, kneeZ);
  setBoneCylinder(leg.thigh, hip, knee, 0.092);
  const footPos = new V3(footX, footY, footZ);
  setBoneCylinder(leg.shin, knee, footPos, 0.075);
  leg.knee.position.copy(knee);
  leg.hip.position.copy(hip);
  leg.foot.position.set(footX + side * 0.01, footY - 0.035, footZ + 0.075);
  leg.foot.rotation.x = -0.12 + Math.cos(angle) * 0.16;
  leg.foot.rotation.y = side * 0.06;
}

export function poseRider(rider, p) {
  const {
    time = 0,
    speed = 0,
    speedNorm = 0,
    pedaling = true,
    boosting = false,
    steer = 0,
    kick = 0,
    kickSide = 1,
    dazed = 0,
    wreck = false,
    mouthOpen = 0,
    cadenceDelta = 0,
    idle = false,
  } = p;
  if (cadenceDelta) rider.cadenceAngle += cadenceDelta * (rider.seat.phase ? 1 : 1);
  const cad = rider.cadenceAngle;
  const ped = pedaling && !wreck ? 1 : 0;
  const kickSwing = kick > 0 ? Math.sin(Math.min(1, Math.max(0, kick)) * PI) : 0;
  const bob = Math.sin(cad * 2 + rider.seed) * (0.018 + 0.014 * (ped ? 1 : 0.3));
  const bg = rider.bodyGroup;
  if (wreck) {
    bg.position.set(0, rider.bodyBaseY, rider.bodyBaseZ);
    bg.rotation.x = rider.lean + 0.25 + Math.sin(time * 9 + rider.seed) * 0.12;
    bg.rotation.z = Math.sin(time * 8 + rider.seed) * 0.18;
    bg.rotation.y = Math.sin(time * 7 + rider.seed) * 0.12;
  } else {
    bg.position.y = rider.bodyBaseY + bob - (boosting ? 0.02 : 0);
    bg.position.z = rider.bodyBaseZ;
    bg.rotation.x = rider.lean + (ped ? 0.022 : 0.01) + (boosting ? 0.09 : 0) + Math.sin(cad * 2 + rider.seed) * 0.012 + (dazed ? Math.sin(time * 7) * 0.09 * dazed : 0);
    bg.rotation.z = steer * 0.13 + kickSide * kickSwing * 0.16 + (dazed ? Math.sin(time * 10 + 1) * 0.12 * dazed : 0);
    bg.rotation.y = Math.sin(cad + rider.seed) * 0.022 * (ped ? 1 : 0.25);
  }

  const np = rider.neckPivot;
  const headYawLook = rider.lookBias + Math.sin(time * 0.85 + rider.seed * 2) * 0.06 + steer * 0.08 - (boosting ? 0.1 : 0);
  np.rotation.y = wreck ? Math.sin(time * 6 + rider.seed) * 0.25 : headYawLook - 0.04 * Math.sin(cad * 2) * ped;
  np.rotation.x = wreck ? -0.1 + Math.sin(time * 8) * 0.08 : (ped ? 0.028 + Math.sin(cad * 2 + rider.seed) * 0.018 : 0.02) + (boosting ? 0.1 : 0) - kickSwing * 0.1;
  np.rotation.z = wreck ? 0 : steer * 0.055 + (dazed ? Math.sin(time * 11) * 0.14 * dazed : 0);

  const hd = rider.head;
  hd.rotation.x = 0.035 + Math.sin(time * 1.6 + rider.seed) * 0.035 * (idle ? 1 : 0.5) + kickSwing * 0.14;
  hd.rotation.y = Math.sin(time * 1.1 + rider.seed * 1.7) * 0.035;
  hd.rotation.z = steer * 0.05 + (wreck ? Math.sin(time * 12) * 0.2 : 0);
  if (rider.hat) {
    rider.hat.rotation.x = Math.sin(time * 2.2 + rider.seed) * 0.018 + (boosting ? -0.06 : 0) + (wreck ? -0.12 : 0);
  }

  const mouth = Math.min(1, Math.max(mouthOpen, rider.mouthOpen));
  rider.upperBeak.rotation.x = -0.055 * mouth + Math.sin(time * 2.1 + rider.seed) * 0.01 - (boosting ? 0.015 : 0);
  rider.jaw.rotation.x = 0.1 * mouth + Math.sin(time * 2.6 + rider.seed) * 0.018 + (boosting ? 0.025 : 0);
  const wob = 1 + Math.sin(time * 5 + rider.seed + cad * 0.6) * 0.035 + speedNorm * 0.035 + (boosting ? 0.03 : 0);
  rider.pouch.scale.set(rider.pouchBaseScale.x, rider.pouchBaseScale.y * wob, rider.pouchBaseScale.z * (1 + Math.sin(time * 4.5 + cad) * 0.012));
  rider.pouch.rotation.x = -0.02 + Math.sin(time * 4.3 + rider.seed) * 0.014 - 0.05 * mouth;

  rider.tail.rotation.y = Math.sin(time * 3.6 + rider.seed) * 0.1 + steer * 0.17;
  rider.tail.rotation.x = 0.07 + Math.sin(time * 3 + rider.seed) * 0.05 + speedNorm * 0.12;

  if (rider.scarf) {
    const lift = wreck ? 0.6 + Math.sin(time * 13) * 0.3 : 0.14 + speedNorm * 0.58 + (boosting ? 0.34 : 0);
    rider.scarf.rotation.x = lift + Math.sin(time * (7 + speedNorm * 5) + rider.seed) * 0.14;
    rider.scarf.rotation.z = steer * 0.3 + Math.sin(time * 5.2) * 0.07;
    rider.scarf.children.forEach((c, i) => {
      c.rotation.x = Math.sin(time * 9 + i * 1.4) * 0.09;
      c.rotation.y = PI + (i ? 0.28 : -0.2) + Math.sin(time * 6 + i) * 0.12;
    });
  }

  const flap = wreck ? 0.72 + Math.sin(time * 17 + rider.seed) * 0.58 : kickSwing * 0.5 + Math.sin(time * 2.2 + rider.seed) * 0.025 + (boosting ? 0.04 : 0) + (dazed ? Math.sin(time * 12) * 0.32 * dazed : 0);
  rider.wings[-1].rotation.z = -flap;
  rider.wings[1].rotation.z = flap;
  if (wreck) {
    rider.wings[-1].rotation.x = -0.35 + Math.sin(time * 13) * 0.2;
    rider.wings[1].rotation.x = -0.35 + Math.sin(time * 13 + 1) * 0.2;
  }

  const opts = { kick, kickSide };
  poseOneLeg(rider, -1, cad, opts);
  poseOneLeg(rider, 1, cad + PI, opts);
}

export function riderSilhouetteInfo(charKey) {
  return CHARACTERS[charKey] || CHARACTERS.duke;
}

export function createGlowSprite(color = '#ffd45a', size = 1) {
  const map = makeGlowTexture();
  const material = new THREE.SpriteMaterial({ map, color, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
  const s = new THREE.Sprite(material);
  s.scale.set(size, size, 1);
  return s;
}

export function createFeatherMark() {
  return new THREE.SpriteMaterial({ map: makeFeatherTexture(), transparent: true, depthWrite: false });
}
