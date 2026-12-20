import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import * as T from './textures.js';
import { M, addBox, addSphere, addCylinder, addTube } from './actors.js';
import { STREETS, FENCE, PIER, groundHeight } from './roads.js';
import { batchRigidChildren } from './merge-utils.js';

const PI = Math.PI;
const V3 = THREE.Vector3;
const { mulberry32 } = T;

const basic = (color, opts = {}) => new THREE.MeshBasicMaterial({ color, toneMapped: false, ...opts });

/* ================================================================== */
/*  PALM TREES                                                         */
/* ================================================================== */

function makeFrondGeometry(length, width, droop, palette, seed) {
  const segs = 7;
  const rng = mulberry32(seed);
  const positions = [];
  const colors = [];
  const indices = [];
  const cEdgeA = new THREE.Color(palette[0]);
  const cEdgeB = new THREE.Color(palette[1]);
  const cRidge = new THREE.Color(palette[2]);
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const x = t * length;
    const y = (0.55 * t - droop * t * t) * length;
    const env = Math.pow(Math.sin(Math.min(1, t * 0.94 + 0.055) * PI), 0.62);
    const half = Math.max(0.012, env * width * 0.5 * (i % 2 ? 0.8 : 1.0));
    const edge = (i % 2 ? cEdgeA : cEdgeB).clone().offsetHSL(0, (rng() - 0.5) * 0.05, (rng() - 0.5) * 0.045);
    positions.push(x, y - 0.035 * env, -half, x, y + 0.075 * env, 0, x, y - 0.035 * env, half);
    colors.push(edge.r, edge.g, edge.b, cRidge.r, cRidge.g, cRidge.b, edge.r, edge.g, edge.b);
    if (i < segs) {
      const a = i * 3;
      const b = a + 3;
      indices.push(a, a + 1, b, a + 1, b + 1, b);
      indices.push(a + 1, a + 2, b + 1, a + 2, b + 2, b + 1);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function makeTrunkGeometry(height, bend, seed) {
  const rings = 10;
  const radial = 7;
  const rng = mulberry32(seed + 9);
  const positions = [];
  const colors = [];
  const indices = [];
  const cDark = new THREE.Color('#8f6042');
  const cLight = new THREE.Color('#b7825b');
  for (let i = 0; i <= rings; i++) {
    const t = i / rings;
    const y = t * height;
    const cx = bend * t * t + Math.sin(t * 5.5) * 0.08 * (1 - t);
    const radius = (0.37 - 0.2 * t + 0.07 * Math.pow(1 - t, 3)) * (i === 0 ? 1.15 : 1);
    for (let j = 0; j <= radial; j++) {
      const a = (j / radial) * PI * 2;
      const rib = j === radial ? 0 : j;
      positions.push(cx + Math.cos(a) * radius, y, Math.sin(a) * radius);
      const c = (i % 2 === 0 ? cDark : cLight).clone().offsetHSL(0, 0, (rib % 2 ? -0.025 : 0.015) + (rng() - 0.5) * 0.03);
      colors.push(c.r, c.g, c.b);
    }
  }
  for (let i = 0; i < rings; i++) {
    for (let j = 0; j < radial; j++) {
      const a = i * (radial + 1) + j;
      const b = a + radial + 1;
      indices.push(a, b, a + 1, a + 1, b, b + 1);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function makeCrownGeometry(seed, frondCount = 10, paletteIdx = 0) {
  const rng = mulberry32(seed);
  const palettes = [
    ['#2f9864', '#42a96f', '#93d27a'],
    ['#2b8f67', '#4eb27b', '#a5d982'],
    ['#368f5d', '#53ab6a', '#b1dc82'],
  ];
  const palette = palettes[paletteIdx % palettes.length];
  const geos = [];
  for (let f = 0; f < frondCount; f++) {
    const angle = (f / frondCount) * PI * 2 + (rng() - 0.5) * 0.25;
    const len = 3.5 + rng() * 1.0 - (f % 3 === 0 ? 0.35 : 0);
    const width = 0.65 + rng() * 0.2 - (f % 4 === 0 ? 0.16 : 0);
    const droop = 0.88 + rng() * 0.25 - (f % 4 === 0 ? 0.25 : 0);
    const tilt = 0.3 - (f % 4) * 0.14 + (rng() - 0.5) * 0.08;
    const geo = makeFrondGeometry(len, width, droop, palette, seed * 13 + f);
    const m = new THREE.Matrix4().makeRotationY(angle).multiply(new THREE.Matrix4().makeRotationZ(tilt));
    geo.applyMatrix4(m);
    geos.push(geo);
  }
  const merged = mergeGeometries(geos, false);
  geos.forEach((g) => g.dispose());
  return merged;
}

export function createPalms(scene) {
  const variants = [
    { h: 6.3, bend: -0.8, seed: 11, count: 11, palette: 0, coconuts: true },
    { h: 7.5, bend: 0.65, seed: 23, count: 10, palette: 1, coconuts: true },
    { h: 5.5, bend: 0.45, seed: 37, count: 10, palette: 2, coconuts: false },
    { h: 8.5, bend: -1.0, seed: 51, count: 11, palette: 1, coconuts: false },
  ].map((v) => ({
    ...v,
    trunkGeo: makeTrunkGeometry(v.h, v.bend, v.seed),
    crownGeo: makeCrownGeometry(v.seed, v.count, v.palette),
  }));
  const trunkMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.93, metalness: 0 });
  const frondMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, metalness: 0, side: THREE.DoubleSide });
  const coconutMat = M('#6d4529', { rough: 0.88 });
  const sway = [];
  const rng = mulberry32(414);
  let palmCount = 0;
  const addPalm = (x, z, variantIdx, scale = 1, rot = null) => {
    const v = variants[variantIdx % variants.length];
    const g = new THREE.Group();
    const gy = groundHeight(x, z);
    g.position.set(x, gy - 0.03, z);
    g.rotation.y = rot ?? rng() * PI * 2;
    g.scale.setScalar(scale);
    const trunk = new THREE.Mesh(v.trunkGeo, trunkMat);
    trunk.castShadow = true;
    g.add(trunk);
    const crown = new THREE.Group();
    crown.position.set(v.bend, v.h, 0);
    crown.userData.noMerge = true;
    const fronds = new THREE.Mesh(v.crownGeo, frondMat);
    fronds.castShadow = true;
    crown.add(fronds);
    if (v.coconuts) {
      addSphere(crown, 0.24, coconutMat, new V3(0.18, -0.06, 0.16), { x: 1, y: 1.05, z: 1 }, 12, true);
      addSphere(crown, 0.21, coconutMat, new V3(-0.2, -0.12, -0.07), { x: 1, y: 1.05, z: 1 }, 12, true);
      addSphere(crown, 0.2, coconutMat, new V3(0.02, -0.18, -0.2), { x: 1, y: 1.05, z: 1 }, 12, false);
    }
    batchRigidChildren(crown);
    g.add(crown);
    scene.add(g);
    sway.push({ crown, phase: rng() * 10, amp: 0.034 + rng() * 0.018, speed: 0.8 + rng() * 0.35 });
    palmCount++;
  };
  // Promenade row: tall, breezy, with gaps around the pier entrance.
  let idx = 0;
  for (let x = -166; x <= 166; x += 21.5) {
    if (Math.abs(x - PIER.x) < 10.5) continue;
    addPalm(x + (rng() - 0.5) * 3, -12.25, idx % 4, 0.95 + rng() * 0.17);
    idx++;
  }
  // Inland boulevard sidewalk
  for (let x = -158; x <= 158; x += 24.5) {
    if (STREETS.some((c) => Math.abs(x - c) < 6.3)) continue;
    if (x > FENCE.alleyMinX - 2 && x < FENCE.alleyMaxX + 2) continue;
    addPalm(x + (rng() - 0.5) * 3, 10.7, (idx + 1) % 4, 0.8 + rng() * 0.15);
    idx++;
  }
  // A few taller palms scattered over the sand
  const beachPalms = [-148, -116, -80, 0, 42, 102, 130, 164];
  for (const x of beachPalms) addPalm(x, -15.9 - rng() * 0.8, (idx + 2) % 4, 1.0 + rng() * 0.18);
  // Side streets get one palm each, alternating corners
  STREETS.forEach((cx, i) => {
    const side = i % 2 === 0 ? 1 : -1;
    addPalm(cx + side * 6.65, i % 2 === 0 ? 23.5 : 41, (i + 1) % 4, 0.82 + rng() * 0.14);
  });
  // Back street south sidewalk
  for (let x = -158; x <= 158; x += 30) {
    if (STREETS.some((c) => Math.abs(x - c) < 7)) continue;
    addPalm(x + (rng() - 0.5) * 4, 83.65, 3, 0.76 + rng() * 0.13);
  }
  // A palm in the little plaza beside Big Tuna's alley
  addPalm(-36.4, 15.3, 2, 0.86, 0.4);
  addPalm(16.5, 10.9, 0, 0.86, 1.1);

  function update(dt, time) {
    for (const p of sway) {
      const w = time * p.speed + p.phase;
      p.crown.rotation.x = Math.sin(w) * p.amp + Math.sin(w * 2.3 + 1) * p.amp * 0.35;
      p.crown.rotation.z = Math.cos(w * 0.8 + p.phase * 0.3) * p.amp * 0.8;
      p.crown.rotation.y = Math.sin(w * 0.42) * p.amp * 0.8;
    }
  }
  return { update, variants, count: palmCount };
}

/* ================================================================== */
/*  STREET FURNITURE                                                   */
/* ================================================================== */

function createLampPost(scene, x, z, armDir, opts = {}) {
  const g = new THREE.Group();
  g.position.set(x, groundHeight(x, z), z);
  const height = opts.height ?? 4.7;
  const poleMat = M('#18515e', { rough: 0.46, metal: 0.55 });
  const trimMat = M('#ffbd57', { rough: 0.35, metal: 0.45 });
  addCylinder(g, new V3(0, 0, 0), new V3(0, 0.55, 0), 0.2, poleMat, 14);
  addCylinder(g, new V3(0, 0.55, 0), new V3(0, 0.8, 0), 0.14, poleMat, 12);
  addCylinder(g, new V3(0, 0.8, 0), new V3(0, height, 0), 0.075, poleMat, 10);
  addCylinder(g, new V3(0, 1.0, 0), new V3(0, 1.12, 0), 0.1, trimMat, 10, false);
  addTube(
    g,
    [new V3(0, height - 0.04, 0), new V3(0, height + 0.42, armDir * 0.18), new V3(0, height + 0.58, armDir * 0.68), new V3(0, height + 0.5, armDir * 1.35)],
    0.055,
    poleMat,
    16,
    8
  );
  addCylinder(g, new V3(0, height + 0.5, armDir * 1.35), new V3(0, height + 0.26, armDir * 1.35), 0.045, trimMat, 8, false);
  // Lantern shade + warm globe
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.22, 14, 1, true), poleMat);
  cap.position.set(0, height + 0.24, armDir * 1.35);
  cap.castShadow = false;
  g.add(cap);
  addSphere(g, 0.23, basic('#fff0b4'), new V3(0, height + 0.03, armDir * 1.35), { x: 1, y: 1.18, z: 1 }, 14, false);
  addSphere(g, 0.06, trimMat, new V3(0, height + 0.32, armDir * 1.35), null, 8, false);
  // Hanging flower basket on the far side of some lamps
  if (opts.basket) {
    addCylinder(g, new V3(0, height - 0.7, 0), new V3(0, height - 0.95, -armDir * 0.45), 0.02, poleMat, 6, false);
    addSphere(g, 0.26, M('#a5663b', { rough: 0.9 }), new V3(0, height - 1.06, -armDir * 0.45), { x: 1, y: 0.65, z: 1 }, 12, true);
    const cols = ['#ff6f8e', '#ffd55d', '#fff1da', '#2e9f68'];
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * PI * 2;
      addSphere(g, 0.1, M(cols[i % 3], { rough: 0.75 }), new V3(Math.cos(a) * 0.18, height - 0.9 + (i % 2) * 0.08, -armDir * 0.45 + Math.sin(a) * 0.18), { x: 1, y: 0.7, z: 1 }, 8, false);
    }
    addSphere(g, 0.2, M(cols[3], { rough: 0.8 }), new V3(0, height - 0.82, -armDir * 0.45), { x: 1.2, y: 0.5, z: 1 }, 10, false);
  }
  // Simple banner flags on select posts
  if (opts.banner) {
    const col = opts.banner;
    addCylinder(g, new V3(0, height - 1.85, 0), new V3(0, height - 1.85, -armDir * 0.75), 0.024, poleMat, 6, false);
    const flagMat = new THREE.MeshStandardMaterial({ color: col, roughness: 0.8, side: THREE.DoubleSide });
    const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 1.1, 3, 3), flagMat);
    flag.position.set(0, height - 2.4, -armDir * 0.48);
    flag.rotation.y = 0.08;
    flag.castShadow = false;
    flag.userData.noMerge = true;
    g.add(flag);
    g.userData.flag = flag;
  }
  scene.add(g);
  return g;
}

function createBench(scene, x, z, facing = 0, color = '#cf8b55') {
  const g = new THREE.Group();
  g.position.set(x, groundHeight(x, z), z);
  g.rotation.y = facing;
  const wood = M(color, { rough: 0.86 });
  const metal = M('#1c4855', { rough: 0.45, metal: 0.5 });
  for (let i = 0; i < 4; i++) {
    addBox(g, new V3(2.1, 0.055, 0.13), wood, new V3(0, 0.53, -0.19 + i * 0.15), null, true);
  }
  for (let i = 0; i < 3; i++) {
    addBox(g, new V3(2.1, 0.115, 0.055), wood, new V3(0, 0.77 + i * 0.165, 0.31 + i * 0.035), new V3(-0.12, 0, 0), true);
  }
  for (const s of [-0.82, 0.82]) {
    addBox(g, new V3(0.09, 0.52, 0.09), metal, new V3(s, 0.29, -0.1));
    addBox(g, new V3(0.09, 0.52, 0.09), metal, new V3(s, 0.29, 0.27));
    addBox(g, new V3(0.08, 0.56, 0.08), metal, new V3(s, 0.78, 0.34), new V3(-0.13, 0, 0));
    addBox(g, new V3(0.1, 0.08, 0.62), metal, new V3(s, 0.57, 0.07));
  }
  addTube(g, [new V3(-0.82, 0.84, 0.34), new V3(-0.88, 1.02, 0.37), new V3(-0.82, 1.08, 0.4), new V3(-0.82, 0.86, 0.4)], 0.032, metal, 10, 6, false);
  addTube(g, [new V3(0.82, 0.84, 0.34), new V3(0.88, 1.02, 0.37), new V3(0.82, 1.08, 0.4), new V3(0.82, 0.86, 0.4)], 0.032, metal, 10, 6, false);
  scene.add(g);
  return g;
}

function createTrashCan(scene, x, z, color = '#1b9c9e') {
  const g = new THREE.Group();
  g.position.set(x, groundHeight(x, z), z);
  const mat = M(color, { rough: 0.55, metal: 0.3 });
  addCylinder(g, new V3(0, 0, 0), new V3(0, 0.78, 0), 0.28, mat, 14);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.045, 8, 20), M('#183f4e', { rough: 0.5, metal: 0.4 }));
  rim.rotation.x = PI / 2;
  rim.position.y = 0.8;
  g.add(rim);
  addSphere(g, 0.3, M('#183f4e', { rough: 0.5, metal: 0.4 }), new V3(0, 0.83, 0), { x: 1, y: 0.22, z: 1 }, 14, true);
  scene.add(g);
  return g;
}

function createBikeRack(scene, x, z, rot = 0) {
  const g = new THREE.Group();
  g.position.set(x, groundHeight(x, z), z);
  g.rotation.y = rot;
  const mat = M('#e7dcc5', { rough: 0.48, metal: 0.42 });
  for (let i = -1; i <= 1; i++) {
    addTube(
      g,
      [new V3(i * 0.7, 0.02, -0.42), new V3(i * 0.7, 0.7, -0.42), new V3(i * 0.7, 0.9, -0.22), new V3(i * 0.7, 0.9, 0.22), new V3(i * 0.7, 0.7, 0.42), new V3(i * 0.7, 0.02, 0.42)],
      0.038,
      mat,
      18,
      8,
      true
    );
  }
  addBox(g, new V3(2.2, 0.06, 0.14), M('#1a9d9e', { rough: 0.6 }), new V3(0, 0.03, 0), null, false);
  scene.add(g);
  return g;
}

export function createStreetFurniture(scene) {
  const lamps = [];
  const promenadeLampXs = [-160, -122, -82, -46, 4, 48, 96, 142, 168];
  let bi = 0;
  for (const x of promenadeLampXs) {
    if (Math.abs(x - PIER.x) < 8) continue;
    const cols = ['#ff7a69', '#25b9b4', '#ffd15c'];
    lamps.push(createLampPost(scene, x, -10.62, 1, { height: 4.7, basket: bi % 2 === 0, banner: cols[bi % 3] }));
    bi++;
  }
  const inlandLampXs = [-151, -118, -86, -54, -12, 44, 84, 121, 151];
  for (const x of inlandLampXs) {
    if (STREETS.some((cx) => Math.abs(x - cx) < 5.8)) continue;
    if (x > FENCE.alleyMinX - 2.5 && x < FENCE.alleyMaxX + 2.5) continue;
    const cols = ['#ffd15c', '#ff7a69', '#25b9b4'];
    lamps.push(createLampPost(scene, x, 8.68, -1, { height: 4.5, basket: bi % 2 === 1, banner: cols[bi % 3] }));
    bi++;
  }
  // A few lamps along the back street and the lower end of the side streets.
  for (const x of [-132, -90, -45, 0, 45, 90, 132]) {
    const z = 83.2;
    lamps.push(createLampPost(scene, x + 5.5, z, 1, { height: 4.1 }));
  }
  // Benches and bins on the promenade
  const benchXs = [-146, -98, -63, -5, 58, 108, 152];
  benchXs.forEach((x) => createBench(scene, x, -12.42, 0, '#cf8c58'));
  [-137, -88, 19, 76, 127].forEach((x) => createTrashCan(scene, x, -12.3, '#1b9fa0'));
  // Inland benches facing the street, plus a bike rack near Tide & Tan
  createBench(scene, 104, 9.15, PI, '#c98555');
  createBench(scene, 30, 9.15, PI, '#c98555');
  createBench(scene, -78, 9.15, PI, '#c98555');
  createTrashCan(scene, 110, 9.1, '#e46e68');
  createTrashCan(scene, -86, 9.1, '#e5ad47');
  createBikeRack(scene, 48.5, 10.1, PI / 2);
  createBikeRack(scene, -90.5, 10.1, PI / 2);
  // little sandwich board near the diner
  const board = new THREE.Group();
  board.position.set(67.3, 0.135, 9.4);
  board.rotation.y = 0.18;
  addBox(board, new V3(0.72, 1.1, 0.07), M('#15334e', { rough: 0.7 }), new V3(0, 0.62, 0), new V3(-0.16, 0, 0));
  const boardTex = T.makeSignTexture({ title: 'SHAKES', sub: '2 FOR $9', bg: '#ffe177', fg: '#e85050', accent: '#163b59', border: '#163b59', width: 300, height: 440, fontSize: 78, subSize: 44, radius: 18, shadow: null });
  const bm = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.9), new THREE.MeshBasicMaterial({ map: boardTex, toneMapped: false }));
  bm.position.set(0, 0.62, 0.045);
  bm.rotation.x = -0.16;
  board.add(bm);
  scene.add(board);
  // Parking meters dotted along the inland sidewalk
  const meterMat = M('#1b4656', { rough: 0.45, metal: 0.5 });
  for (let i = 0; i < 8; i++) {
    const x = -140 + i * 39;
    if (STREETS.some((cx) => Math.abs(x - cx) < 6.2)) continue;
    const g = new THREE.Group();
    g.position.set(x, 0.135, 8.15);
    addCylinder(g, new V3(0, 0, 0), new V3(0, 0.92, 0), 0.032, meterMat, 8, false);
    addBox(g, new V3(0.2, 0.3, 0.16), M('#e6aa49', { rough: 0.45, metal: 0.45 }), new V3(0, 1.05, 0));
    addBox(g, new V3(0.13, 0.09, 0.03), M('#143247', { rough: 0.3 }), new V3(0, 1.09, 0.09), null, false);
    scene.add(g);
  }
  function update(dt, time) {
    for (const l of lamps) {
      if (l.userData.flag) {
        l.userData.flag.rotation.y = 0.08 + Math.sin(time * 3.1 + l.position.x) * 0.22;
        l.userData.flag.rotation.x = Math.sin(time * 2.2 + l.position.z) * 0.05;
      }
    }
  }
  return { update, lamps };
}

/* ================================================================== */
/*  BEACH                                                              */
/* ================================================================== */

const canopyGeoCache = new Map();
function stripedCanopyGeo(radius, height, segments, cA, cB) {
  const key = `${radius}|${height}|${segments}|${cA}|${cB}`;
  if (canopyGeoCache.has(key)) return canopyGeoCache.get(key);
  const geo = new THREE.ConeGeometry(radius, height, segments, 1, true).toNonIndexed();
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const a = new THREE.Color(cA);
  const b = new THREE.Color(cB);
  for (let i = 0; i < pos.count; i += 3) {
    const c = (i / 3) % 2 === 0 ? a : b;
    for (let k = 0; k < 3; k++) {
      colors[(i + k) * 3] = c.r;
      colors[(i + k) * 3 + 1] = c.g;
      colors[(i + k) * 3 + 2] = c.b;
    }
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  canopyGeoCache.set(key, geo);
  return geo;
}

const canopyMat = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.84, metalness: 0 });
const towelMatCache = new Map();
function towelMat(cA, cB) {
  const key = `${cA}|${cB}`;
  if (!towelMatCache.has(key)) {
    towelMatCache.set(key, new THREE.MeshStandardMaterial({ map: T.makeStripeTexture(cA, cB, 7), roughness: 0.92 }));
  }
  return towelMatCache.get(key);
}

function createUmbrellaBeach(scene, bobbing, x, z, cA, cB, tA, tB, opts = {}) {
  const g = new THREE.Group();
  g.position.set(x, -0.28, z);
  g.rotation.y = opts.rot ?? 0;
  const pole = M('#fff1d7', { rough: 0.5, metal: 0.25 });
  addCylinder(g, new V3(0, 0, 0), new V3(0, 2.28, 0), 0.045, pole, 8);
  const canopy = new THREE.Mesh(stripedCanopyGeo(1.65, 0.58, 10, cA, cB), canopyMat);
  canopy.position.y = 2.02;
  canopy.castShadow = true;
  g.add(canopy);
  addSphere(g, 0.07, M(cA, { rough: 0.55 }), new V3(0, 2.33, 0), null, 10, false);
  // fringed rim
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1.64, 0.035, 6, 28), M(cA, { rough: 0.78 }));
  rim.rotation.x = PI / 2;
  rim.position.y = 1.73;
  g.add(rim);
  g.rotation.z = (opts.tilt ?? 1) * 0.075;
  g.rotation.x = -0.04;
  // Towel
  const towel = addBox(g, new V3(1.75, 0.035, 1.12), towelMat(tA, tB), new V3(0.68, 0.025, 0.38), new V3(0, 0.14, 0), false);
  towel.castShadow = false;
  // Cooler
  if (opts.cooler) {
    addBox(g, new V3(0.52, 0.38, 0.34), M(opts.cooler, { rough: 0.55 }), new V3(-0.55, 0.19, 0.35), new V3(0, -0.22, 0));
    addBox(g, new V3(0.55, 0.07, 0.37), M('#fff3dc', { rough: 0.5 }), new V3(-0.55, 0.41, 0.35), new V3(0, -0.22, 0), false);
  }
  // Lounger
  if (opts.lounger) {
    const lg = new THREE.Group();
    const frame = M('#fff2db', { rough: 0.5, metal: 0.15 });
    addBox(lg, new V3(0.68, 0.08, 1.46), frame, new V3(0, 0.3, 0));
    for (const sx of [-0.27, 0.27]) {
      for (const sz of [-0.6, 0.6]) addBox(lg, new V3(0.05, 0.3, 0.05), frame, new V3(sx, 0.15, sz), null, false);
    }
    addBox(lg, new V3(0.68, 0.07, 1.36), towelMat(cA, '#fff3da'), new V3(0, 0.36, -0.02), null, false);
    const back = addBox(lg, new V3(0.68, 0.075, 0.8), towelMat(cA, '#fff3da'), new V3(0, 0.6, 0.65), new V3(-0.9, 0, 0));
    back.castShadow = false;
    lg.position.set(-0.8, 0.02, 0.55);
    lg.rotation.y = 0.4;
    g.add(lg);
  }
  scene.add(g);
  return g;
}

function createBeachBall(scene, bobbing, x, z, radius = 0.33) {
  const mat = new THREE.MeshStandardMaterial({ map: T.makeBeachBallTexture(), roughness: 0.42, metalness: 0.02 });
  const ball = new THREE.Mesh(new THREE.SphereGeometry(radius, 22, 16), mat);
  const baseY = -0.28 + radius;
  ball.position.set(x, baseY, z);
  ball.rotation.set(0.4, 0.8, 0.1);
  ball.castShadow = true;
  ball.userData.noMerge = true;
  scene.add(ball);
  bobbing.push({ mesh: ball, baseY, phase: bobbing.length * 1.7, amp: 0.025 });
  return ball;
}

function createLifeguardTower(scene, colliders, x, z, idx) {
  const palettes = [
    { cabin: '#ffd0ab', trim: '#20ada9', roof: '#ff7965', accent: '#ffe277' },
    { cabin: '#a8e3d5', trim: '#ff826a', roof: '#ffe076', accent: '#1fa7a5' },
    { cabin: '#ffc5d2', trim: '#1da6a8', roof: '#ff8a6c', accent: '#ffe27c' },
    { cabin: '#ffe29b', trim: '#1fa5a3', roof: '#f66d5b', accent: '#fff2d7' },
  ];
  const p = palettes[idx % palettes.length];
  const g = new THREE.Group();
  g.position.set(x, -0.28, z);
  const woodMat = M('#d7b484', { rough: 0.88 });
  const whiteMat = M('#fff1d8', { rough: 0.75 });
  // stilts & cross braces
  for (const sx of [-1.45, 1.45]) {
    for (const sz of [-1.2, 1.2]) {
      addCylinder(g, new V3(sx, 0, sz), new V3(sx, 2.02, sz), 0.13, woodMat, 10);
    }
  }
  addCylinder(g, new V3(-1.45, 0.3, 1.2), new V3(1.45, 1.7, 1.2), 0.065, woodMat, 8, false);
  addCylinder(g, new V3(1.45, 0.3, 1.2), new V3(-1.45, 1.7, 1.2), 0.065, woodMat, 8, false);
  addBox(g, new V3(4.15, 0.22, 3.65), woodMat, new V3(0, 2.06, 0));
  // Cabin
  addBox(g, new V3(2.85, 2.15, 2.65), M(p.cabin, { rough: 0.85 }), new V3(0, 3.25, 0));
  addBox(g, new V3(2.98, 0.22, 2.78), whiteMat, new V3(0, 4.36, 0));
  // roof
  const roof = new THREE.Mesh(new THREE.ConeGeometry(2.78, 1.0, 4), M(p.roof, { rough: 0.76 }));
  roof.rotation.y = PI / 4;
  roof.position.y = 4.93;
  roof.castShadow = true;
  g.add(roof);
  addSphere(g, 0.11, M('#ffe079', { rough: 0.45, metal: 0.3 }), new V3(0, 5.48, 0), null, 10, false);
  // big ocean-facing and boulevard-facing windows
  for (const sz of [-1.34, 1.34]) {
    addBox(g, new V3(1.62, 0.92, 0.1), M('#ffd17c', { rough: 0.3, metal: 0.2, emissive: '#e8a441', emissiveIntensity: 0.35 }), new V3(0.25, 3.5, sz));
    addBox(g, new V3(1.76, 0.12, 0.16), whiteMat, new V3(0.25, 4.02, sz), null, false);
    addBox(g, new V3(1.76, 0.12, 0.16), whiteMat, new V3(0.25, 2.98, sz), null, false);
    addBox(g, new V3(0.08, 0.98, 0.17), whiteMat, new V3(0.25, 3.5, sz), null, false);
    addBox(g, new V3(1.76, 0.07, 0.17), whiteMat, new V3(0.25, 3.5, sz), null, false);
  }
  for (const sx of [-1.44, 1.44]) {
    addBox(g, new V3(0.08, 0.86, 1.15), M('#275a70', { rough: 0.22, metal: 0.45, emissive: '#12384a', emissiveIntensity: 0.4 }), new V3(sx, 3.5, 0.15));
    addBox(g, new V3(0.14, 0.1, 1.28), whiteMat, new V3(sx, 4.0, 0.15), null, false);
  }
  // Ladder on the boulevard side
  for (const sx of [-0.33, 0.33]) addCylinder(g, new V3(sx, 0.02, 1.86), new V3(sx, 2.7, 1.52), 0.05, whiteMat, 8, false);
  for (let i = 0; i < 6; i++) {
    const t = i / 5;
    addCylinder(g, new V3(-0.33, 0.25 + t * 2.18, 1.84 - t * 0.31), new V3(0.33, 0.25 + t * 2.18, 1.84 - t * 0.31), 0.04, whiteMat, 8, false);
  }
  // LIFEGUARD sign on the back and front
  const signTex = T.makeSignTexture({ title: 'LIFEGUARD', bg: p.trim, fg: '#fff2d9', accent: '#ffe178', border: '#fff2d9', width: 640, height: 150, fontSize: 72, radius: 16, sub: '', shadow: 'rgba(0,0,0,.2)' });
  for (const sz of [-1.345, 1.345]) {
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 0.49), new THREE.MeshBasicMaterial({ map: signTex, toneMapped: false }));
    sign.position.set(0, 4.08, sz + (sz > 0 ? 0.112 : -0.112));
    sign.rotation.y = sz > 0 ? 0 : PI;
    sign.rotation.x = -0.12;
    g.add(sign);
  }
  // Life ring
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.095, 10, 24), M('#ff6b58', { rough: 0.6 }));
  ring.position.set(-0.93, 3.3, 1.52);
  g.add(ring);
  for (let i = 0; i < 4; i++) {
    const band = addBox(g, new V3(0.15, 0.115, 0.12), whiteMat, new V3(-0.93 + Math.cos(i * PI / 2 + PI / 4) * 0.36, 3.3 + Math.sin(i * PI / 2 + PI / 4) * 0.36, 1.52), new V3(0, 0, i * PI / 2 + PI / 4), false);
    band.castShadow = false;
  }
  // flag pole
  addCylinder(g, new V3(-1.4, 4.0, -1.3), new V3(-1.4, 7.05, -1.3), 0.05, whiteMat, 8);
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 0.65, 4, 2), new THREE.MeshStandardMaterial({ color: p.roof, roughness: 0.75, side: THREE.DoubleSide }));
  flag.position.set(-0.82, 6.65, -1.3);
  flag.rotation.y = 0.12;
  flag.userData.noMerge = true;
  g.add(flag);
  g.userData.flag = flag;
  // surfboard leaning on the stilt
  const sb = new THREE.Mesh(new THREE.CapsuleGeometry(0.21, 1.95, 6, 12), M(idx % 2 ? '#ffd259' : '#ff7f67', { rough: 0.4 }));
  sb.scale.set(1.15, 1, 0.26);
  sb.position.set(1.85, 1.32, 1.52);
  sb.rotation.z = -0.18;
  sb.rotation.y = 0.2;
  sb.castShadow = true;
  g.add(sb);
  scene.add(g);
  colliders.push({ minX: x - 2.25, maxX: x + 2.25, minZ: z - 2.15, maxZ: z + 2.2, tag: 'tower', noLOS: true });
  return g;
}

function createSandcastle(scene, x, z) {
  const g = new THREE.Group();
  g.position.set(x, -0.28, z);
  const sand = M('#d9b273', { rough: 0.96 });
  const sandLight = M('#edcd94', { rough: 0.95 });
  addSphere(g, 1.5, sand, new V3(0, -0.12, 0), { x: 1.35, y: 0.26, z: 1.25 }, 18, true);
  const towers = [
    [-0.85, 0, 0.5, 0.9],
    [0.85, 0, 0.5, 0.78],
    [0, 0.55, 0.62, 1.32],
  ];
  for (const [tx, tz, r, hh] of towers) {
    addCylinder(g, new V3(tx, 0, tz), new V3(tx, hh, tz), r, sandLight, 14);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(r * 1.08, 0.5, 14), M('#c99f61', { rough: 0.96 }));
    cone.position.set(tx, hh + 0.25, tz);
    cone.castShadow = true;
    g.add(cone);
    for (let i = -1; i <= 1; i++) addBox(g, new V3(0.14, 0.18, 0.13), sand, new V3(tx + i * r * 0.62, hh - 0.02, tz), null, false);
  }
  addCylinder(g, new V3(0, 1.35, 0.55), new V3(0, 2.05, 0.55), 0.02, M('#fff1d7', { rough: 0.6 }), 6, false);
  addBox(g, new V3(0.38, 0.23, 0.025), M('#ff6d5b', { rough: 0.7 }), new V3(0.2, 1.93, 0.55), null, false);
  scene.add(g);
}

export function createBeach(scene, colliders) {
  const rng = mulberry32(919);
  const bobbing = [];
  const flags = [];
  const spots = [
    [-162, -22.4, '#ff7567', '#fff2dd', '#22b7b2', '#fff0d4', 1],
    [-153, -25.5, '#24b8b3', '#fff1da', '#ffd15a', '#ff806a', 0],
    [-144, -21.1, '#ffd15d', '#fff3dd', '#ff8e74', '#fff2d8', 1],
    [-119, -21.9, '#ff8cb0', '#fff1df', '#1fb4ae', '#fff1d8', 0],
    [-111, -25.6, '#1eb6b2', '#fff3de', '#ffd360', '#fff2d8', 1],
    [-100, -22.8, '#ffce58', '#fff2dd', '#ff7b67', '#fff3dd', 0],
    [-88, -25.8, '#27b8b4', '#fff1dc', '#ffd15c', '#ff866c', 0],
    [-59, -25.4, '#ffd15b', '#fff3df', '#24b8b1', '#fff2dd', 1],
    [-34.7, -25.7, '#ff8eb2', '#fff3de', '#1fb4af', '#fff2dc', 0],
    [34.8, -21.2, '#1fb6b1', '#fff1da', '#ffd25a', '#ff806c', 1],
    [43.7, -25.5, '#ffcd56', '#fff3df', '#ff7d67', '#fff3de', 0],
    [52.8, -21.7, '#ff8ab0', '#fff2df', '#1eb6b2', '#fff2dc', 1],
    [61.7, -25.2, '#22b8b3', '#fff2df', '#ffd35c', '#ff806b', 0],
    [70.6, -22.6, '#ffd159', '#fff3df', '#ff816b', '#fff1dc', 0],
    [96.3, -21.9, '#ff7e68', '#fff2dd', '#1fb4af', '#fff2da', 1],
    [105.2, -25.4, '#21b5b0', '#fff2de', '#ffd25a', '#ff8470', 0],
    [114.3, -21.6, '#ffd15b', '#fff3df', '#22b6b2', '#fff2de', 1],
    [124.0, -25.5, '#ff8db0', '#fff2df', '#1cacaa', '#fff2db', 0],
    [140.0, -23.5, '#22b6b2', '#fff2dd', '#ffce57', '#ff806a', 1],
    [162.2, -21.3, '#ffce56', '#fff2dd', '#ff7c68', '#fff3df', 0],
    [168.6, -25.8, '#ff8bb1', '#fff2df', '#1fb5b1', '#fff2da', 0],
  ];
  spots.forEach(([x, z, a, b, c, d, lon], i) => {
    createUmbrellaBeach(scene, bobbing, x, z, a, b, c, d, {
      rot: rng() * 2.2 - 1.1,
      tilt: i % 2 ? 1 : -1,
      cooler: i % 3 === 0 ? ['#1fa5a4', '#ffcf56', '#fa6e6c'][i % 3] : null,
      lounger: Boolean(lon),
    });
  });
  [
    [-156, -23.7, 0.36], [-106, -22.1, 0.3], [-85, -23.7, 0.34], [47, -22.8, 0.36], [67.5, -24.1, 0.3],
    [108.5, -22.7, 0.34], [143.5, -25.6, 0.32], [165, -22.9, 0.36],
  ].forEach(([x, z, r]) => createBeachBall(scene, bobbing, x, z, r));

  // Lifeguard towers
  const towerXs = [-128, -68, 84, 150];
  towerXs.forEach((tx, i) => {
    const t = createLifeguardTower(scene, colliders, tx, -17.8, i);
    flags.push({ mesh: t.userData.flag, phase: i * 1.4 });
  });

  // Big painted beach landmark, tilted toward the boulevard
  const signTex = T.makeSignTexture({
    title: 'MARIGOLD BEACH', sub: 'VICE BAY PARKS & RECREATION',
    bg: '#ffd35a', fg: '#113e56', accent: '#087e8e', border: '#0c7082',
    width: 1600, height: 360, fontSize: 156, subSize: 46, radius: 30, shadow: 'rgba(80,40,20,.25)',
  });
  const sign = new THREE.Group();
  sign.position.set(-47.5, 1.65, -23.7);
  sign.rotation.x = -0.72;
  addBox(sign, new V3(14.25, 3.45, 0.22), M('#0c7082', { rough: 0.62 }), new V3(0, 0, -0.13));
  const face = new THREE.Mesh(new THREE.PlaneGeometry(13.8, 3.1), new THREE.MeshBasicMaterial({ map: signTex, toneMapped: false }));
  face.position.z = 0.002;
  sign.add(face);
  scene.add(sign);
  for (const sx of [-5.6, 5.6]) addCylinder(scene, new V3(-47.5 + sx, -0.28, -25.1), new V3(-47.5 + sx, 2.3, -25.1), 0.1, M('#98633d', { rough: 0.9 }), 8);

  // Volleyball court
  const court = new THREE.Mesh(new THREE.PlaneGeometry(15.2, 11.3), M('#efd293', { rough: 0.94 }));
  court.rotation.x = -PI / 2;
  court.position.set(3.5, -0.272, -24.4);
  court.receiveShadow = true;
  scene.add(court);
  const lineMat = M('#fff6e6', { rough: 0.85 });
  for (const dx of [-6.9, 6.9]) addBox(scene, new V3(0.1, 0.025, 10.6), lineMat, new V3(3.5 + dx, -0.255, -24.4), null, false);
  for (const dz of [-5.3, 5.3]) addBox(scene, new V3(13.9, 0.025, 0.1), lineMat, new V3(3.5, -0.255, -24.4 + dz), null, false);
  addBox(scene, new V3(0.1, 0.025, 10.6), lineMat, new V3(3.5, -0.253, -24.4), null, false);
  const postMat = M('#fff1d8', { rough: 0.55, metal: 0.25 });
  for (const dx of [-5.8, 5.8]) {
    addCylinder(scene, new V3(3.5 + dx, -0.28, -24.4), new V3(3.5 + dx, 2.75, -24.4), 0.07, postMat, 10);
    addSphere(scene, 0.11, M('#ff7863', { rough: 0.6 }), new V3(3.5 + dx, 2.8, -24.4), null, 10, false);
  }
  const net = new THREE.Mesh(
    new THREE.PlaneGeometry(11.6, 1.08, 1, 1),
    new THREE.MeshStandardMaterial({ map: T.makeNetTexture(), transparent: true, alphaTest: 0.08, side: THREE.DoubleSide, roughness: 0.85 })
  );
  net.position.set(3.5, 2.12, -24.4);
  scene.add(net);
  addBox(scene, new V3(11.7, 0.07, 0.03), M('#fff6e5', { rough: 0.8 }), new V3(3.5, 2.68, -24.4), null, false);

  // Sandcastle + a few boards stuck in the sand
  createSandcastle(scene, -36.8, -24.1);
  const stuckBoards = [
    [-146, -27.1, '#ff7c66', '#ffe27b', 0.24], [-86, -20.0, '#24b8b2', '#fff2d8', -0.2],
    [44.5, -19.8, '#ffd05c', '#ff7b64', 0.3], [131, -26.2, '#f28ab0', '#fff3df', -0.24],
  ];
  for (const [x, z, col, stripe, rot] of stuckBoards) {
    const b = new THREE.Group();
    b.position.set(x, -0.28, z);
    const board = new THREE.Mesh(new THREE.CapsuleGeometry(0.23, 2.35, 6, 12), M(col, { rough: 0.4 }));
    board.scale.set(1.2, 1, 0.27);
    board.position.y = 1.22;
    board.rotation.z = rot;
    board.rotation.x = -0.1;
    board.castShadow = true;
    b.add(board);
    const st = addBox(b, new V3(0.12, 2.1, 0.05), M(stripe, { rough: 0.45 }), new V3(rot * 0.42, 1.25, 0.075), new V3(-0.1, 0, rot), false);
    st.castShadow = false;
    scene.add(b);
  }
  // Low dune grass tufts along the promenade edge
  const grassMat = M('#6a9c52', { rough: 0.9 });
  for (let i = 0; i < 28; i++) {
    const x = -170 + rng() * 340;
    if (x > -33 && x < -15) continue;
    const z = -13.65 - rng() * 0.55;
    for (let k = 0; k < 3; k++) {
      const blade = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.7 + rng() * 0.35, 4), grassMat);
      blade.position.set(x + (k - 1) * 0.16, -0.28 + 0.34, z + (rng() - 0.5) * 0.25);
      blade.rotation.z = (k - 1) * 0.26 + (rng() - 0.5) * 0.2;
      blade.rotation.x = (rng() - 0.5) * 0.2;
      scene.add(blade);
    }
  }
  // Beach sign sand mound & front tiki torches
  addSphere(scene, 1.7, M('#ecd095', { rough: 0.95 }), new V3(-47.5, -0.58, -23.8), { x: 1.7, y: 0.22, z: 0.6 }, 18, false);

  function update(dt, time) {
    for (const b of bobbing) {
      b.mesh.position.y = b.baseY + Math.sin(time * 1.7 + b.phase) * b.amp;
      b.mesh.rotation.z += dt * 0.12;
    }
    for (const f of flags) {
      f.mesh.rotation.y = 0.12 + Math.sin(time * 3.4 + f.phase) * 0.22;
      f.mesh.rotation.z = Math.sin(time * 2.6 + f.phase) * 0.05;
    }
  }
  return { update };
}

/* ================================================================== */
/*  PIER                                                               */
/* ================================================================== */

function buildLightStrings(scene, spans) {
  const bulbGeo = new THREE.SphereGeometry(0.095, 8, 6);
  const bulbMat = new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false });
  let total = 0;
  spans.forEach((s) => (total += s.count));
  const bulbs = new THREE.InstancedMesh(bulbGeo, bulbMat, total);
  const dummy = new THREE.Object3D();
  const palette = ['#ffe17a', '#ff8d92', '#6be5dc', '#fff2c0', '#ffb457', '#a6e5ff'];
  let bi = 0;
  spans.forEach((s, si) => {
    const pts = [s.a.clone(), s.a.clone().lerp(s.b, 0.5).add(new V3(0, -s.sag, 0)), s.b.clone()];
    addTube(scene, pts, 0.018, M('#1a2e42', { rough: 0.6 }), 16, 5, false);
    const curve = new THREE.CatmullRomCurve3(pts);
    for (let i = 0; i < s.count; i++) {
      const t = (i + 0.5) / s.count;
      const p = curve.getPoint(t);
      dummy.position.set(p.x, p.y - 0.12, p.z);
      dummy.scale.setScalar(0.85 + (i % 3) * 0.1);
      dummy.updateMatrix();
      bulbs.setMatrixAt(bi, dummy.matrix);
      bulbs.setColorAt(bi, new THREE.Color(s.colors ? s.colors[i % s.colors.length] : palette[(i + si) % palette.length]));
      bi++;
    }
  });
  bulbs.instanceMatrix.needsUpdate = true;
  if (bulbs.instanceColor) bulbs.instanceColor.needsUpdate = true;
  scene.add(bulbs);
  return bulbs;
}

function createFerrisWheel(scene, cx, baseZ) {
  const root = new THREE.Group();
  root.position.set(cx, 0, baseZ);
  root.rotation.y = -PI / 2;
  scene.add(root);
  const hubY = 22;
  const R = 15.5;
  const cream = M('#fff0d5', { rough: 0.5, metal: 0.12 });
  const coral = M('#ff7865', { rough: 0.5, metal: 0.12 });
  const teal = M('#22b4b0', { rough: 0.48, metal: 0.15 });
  const navy = M('#1b3d5b', { rough: 0.55, metal: 0.15 });
  // Support A-frames sit just outside the pier railings (world x = cx +/- 6.25)
  for (const zSide of [-6.25, 6.25]) {
    for (const xBase of [-5.1, 5.1]) {
      addTube(root, [new V3(xBase, -1.5, zSide), new V3(xBase * 0.45, hubY * 0.52, zSide), new V3(0, hubY, zSide)], 0.32, cream, 22, 10, true);
    }
    addCylinder(root, new V3(-2.9, hubY * 0.46, zSide), new V3(2.9, hubY * 0.46, zSide), 0.18, coral, 10, true);
    addCylinder(root, new V3(-4.2, 4.8, zSide), new V3(4.2, 4.8, zSide), 0.2, teal, 10, true);
    addBox(root, new V3(11.8, 1.1, 1.4), navy, new V3(0, 0.2, zSide), null, true);
  }
  // axle and marquee panel
  const axle = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 15.4, 20), coral);
  axle.rotation.x = PI / 2;
  axle.position.set(0, hubY, 0);
  root.add(axle);
  const marqueeTex = T.makeSignTexture({
    title: 'VICE BAY WHEEL', bg: '#16344e', fg: '#ffe27a', accent: '#ff9871', border: '#ffe27a',
    width: 1100, height: 220, fontSize: 96, radius: 22, sub: '',
  });
  const marquee = new THREE.Mesh(new THREE.PlaneGeometry(8.6, 1.72), new THREE.MeshBasicMaterial({ map: marqueeTex, toneMapped: false, side: THREE.DoubleSide }));
  marquee.position.set(0, hubY, -7.95);
  marquee.rotation.y = PI;
  root.add(marquee);
  addBox(root, new V3(9.0, 2.05, 0.22), navy, new V3(0, hubY, -7.76));

  const wheel = new THREE.Group();
  wheel.position.set(0, hubY, 0);
  wheel.userData.noMerge = true;
  root.add(wheel);
  for (const zz of [-0.42, 0.42]) {
    const rim = new THREE.Mesh(new THREE.TorusGeometry(R, 0.23, 10, 72), cream);
    rim.position.z = zz;
    rim.castShadow = true;
    wheel.add(rim);
    const inner = new THREE.Mesh(new THREE.TorusGeometry(R * 0.8, 0.085, 8, 64), teal);
    inner.position.z = zz * 0.8;
    wheel.add(inner);
    const inner2 = new THREE.Mesh(new THREE.TorusGeometry(R * 0.52, 0.065, 8, 48), coral);
    inner2.position.z = zz * 0.65;
    wheel.add(inner2);
  }
  // Cross braces along the rim
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * PI * 2;
    const a2 = ((i + 1) / 16) * PI * 2;
    addCylinder(wheel, new V3(Math.cos(a) * R, Math.sin(a) * R, -0.42), new V3(Math.cos(a2) * R, Math.sin(a2) * R, 0.42), 0.075, coral, 6, false);
    addCylinder(wheel, new V3(Math.cos(a) * R, Math.sin(a) * R, -0.42), new V3(0, 0, -0.4), 0.085, cream, 6, true);
    addCylinder(wheel, new V3(Math.cos(a) * R, Math.sin(a) * R, 0.42), new V3(0, 0, 0.4), 0.075, cream, 6, false);
    addCylinder(wheel, new V3(Math.cos(a) * R * 0.8, Math.sin(a) * R * 0.8, -0.34), new V3(Math.cos(a2) * R * 0.8, Math.sin(a2) * R * 0.8, 0.34), 0.06, teal, 6, false);
  }
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(2.25, 2.25, 2.3, 28), coral);
  hub.rotation.x = PI / 2;
  wheel.add(hub);
  const hubCap = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.45, 2.6, 24), cream);
  hubCap.rotation.x = PI / 2;
  wheel.add(hubCap);
  const star = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 2.75, 10), teal);
  star.rotation.x = PI / 2;
  wheel.add(star);
  // Rim lights
  const bulbGeo = new THREE.SphereGeometry(0.16, 8, 6);
  const bulbMat = new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false });
  const lightCount = 40;
  const rimLights = new THREE.InstancedMesh(bulbGeo, bulbMat, lightCount);
  const dummy = new THREE.Object3D();
  const cols = ['#ffe37a', '#ff9ca4', '#6ce7df', '#fff4c9', '#ffb95a'];
  for (let i = 0; i < lightCount; i++) {
    const a = (i / lightCount) * PI * 2;
    dummy.position.set(Math.cos(a) * (R + 0.02), Math.sin(a) * (R + 0.02), -0.68);
    dummy.updateMatrix();
    rimLights.setMatrixAt(i, dummy.matrix);
    rimLights.setColorAt(i, new THREE.Color(cols[i % cols.length]));
  }
  if (rimLights.instanceColor) rimLights.instanceColor.needsUpdate = true;
  wheel.add(rimLights);
  // Gondolas
  const gondolaCols = ['#ff7967', '#ffd15b', '#22b8b3', '#ff95b5', '#7b5ac8', '#55c78e', '#ff9e4d', '#56bce8'];
  const gondolas = [];
  const count = 12;
  for (let i = 0; i < count; i++) {
    const a = (i / count) * PI * 2;
    const g = new THREE.Group();
    g.position.set(Math.cos(a) * (R - 0.3), Math.sin(a) * (R - 0.3), -0.82);
    const mat = M(gondolaCols[i % gondolaCols.length], { rough: 0.48, metal: 0.1 });
    addCylinder(g, new V3(0, 0, 0), new V3(0, -1.15, 0), 0.07, navy, 8, false);
    addCylinder(g, new V3(0, -0.38, 0), new V3(0, -0.38, 0.55), 0.055, navy, 6, false);
    // rounded bucket
    const bucket = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), mat);
    bucket.scale.set(1.08, 0.92, 0.9);
    bucket.position.y = -1.9;
    bucket.castShadow = true;
    g.add(bucket);
    addBox(g, new V3(1.95, 0.14, 1.55), navy, new V3(0, -1.28, 0));
    addSphere(g, 1, mat, new V3(0, -1.18, 0), { x: 1.12, y: 0.28, z: 0.95 }, 16, false);
    // window band
    addBox(g, new V3(1.82, 0.42, 1.56), M('#d4f4f0', { rough: 0.22, metal: 0.2, emissive: '#8ed3d0', emissiveIntensity: 0.25 }), new V3(0, -1.78, 0), null, false);
    addBox(g, new V3(0.08, 0.42, 1.65), navy, new V3(0, -1.78, 0), null, false);
    batchRigidChildren(g);
    wheel.add(g);
    gondolas.push(g);
  }
  batchRigidChildren(wheel);
  return { root, wheel, gondolas, hubY };
}

function createKiosk(scene, colliders, x, z, side, opts) {
  const g = new THREE.Group();
  g.position.set(x, 0.13, z);
  const w = 2.5;
  const d = 4.0;
  const h = 2.7;
  const bodyMat = M(opts.body, { rough: 0.82 });
  const trimMat = M(opts.trim, { rough: 0.7 });
  const accentMat = M(opts.accent, { rough: 0.62 });
  addBox(g, new V3(w, h, d), bodyMat, new V3(0, h / 2, 0), null, true);
  addBox(g, new V3(w + 0.12, 0.22, d + 0.12), trimMat, new V3(0, h + 0.08, 0), null, true);
  const front = -side * (w / 2 + 0.03);
  // serving hatch facing the boardwalk
  addBox(g, new V3(0.12, 1.25, 2.9), M('#17394c', { rough: 0.3, metal: 0.2, emissive: '#e5a13b', emissiveIntensity: 0.35 }), new V3(front, 1.68, 0));
  addBox(g, new V3(0.55, 0.1, 3.2), trimMat, new V3(front - side * 0.2, 1.03, 0));
  addBox(g, new V3(0.16, 0.18, 3.1), trimMat, new V3(front, 2.35, 0));
  addBox(g, new V3(0.24, 0.18, 3.1), trimMat, new V3(front, 1.0, 0));
  // striped awning over hatch
  const awnMat = new THREE.MeshStandardMaterial({ map: T.makeStripeTexture(opts.accent, '#fff2da', 9), roughness: 0.85, side: THREE.DoubleSide });
  addBox(g, new V3(1.15, 0.09, 4.2), awnMat, new V3(front - side * 0.45, 2.62, 0), new V3(0, 0, side * 0.24), true);
  addBox(g, new V3(0.05, 0.26, 4.2), awnMat, new V3(front - side * 0.95, 2.37, 0), new V3(0, 0, side * 0.24), false);
  // sign above hatch facing the walkway
  const signTex = T.makeSignTexture({ title: opts.title, sub: opts.sub || '', bg: '#13304b', fg: '#ffe37a', accent: '#ff9b78', border: '#ffe37a', width: 768, height: 210, fontSize: 92, subSize: 32, radius: 18 });
  addBox(g, new V3(0.18, 1.06, 3.55), M('#13304b', { rough: 0.58 }), new V3(front - side * 0.06, 3.34, 0));
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(3.35, 0.93), new THREE.MeshBasicMaterial({ map: signTex, toneMapped: false }));
  sign.rotation.y = side > 0 ? -PI / 2 : PI / 2;
  sign.position.set(front - side * 0.16, 3.34, 0);
  g.add(sign);
  // roof cap + little vent
  addBox(g, new V3(w * 0.72, 0.35, d * 0.64), accentMat, new V3(0, h + 0.36, 0), null, true);
  addBox(g, new V3(w * 0.46, 0.22, d * 0.4), trimMat, new V3(0, h + 0.65, 0), null, false);
  addSphere(g, 0.25, accentMat, new V3(0, h + 0.88, 0), null, 12, true);
  // goods on the counter
  for (let i = 0; i < 4; i++) {
    const zz = -1.25 + i * 0.8;
    addCylinder(g, new V3(front - side * 0.18, 1.1, zz), new V3(front - side * 0.18, 1.34 + (i % 2) * 0.1, zz), 0.11, M(['#ff7b7a', '#ffd15c', '#50c8c2', '#ff9fb9'][i], { rough: 0.5 }), 10, false);
  }
  scene.add(g);
  colliders.push({ minX: x - w / 2 - 0.12, maxX: x + w / 2 + 0.12, minZ: z - d / 2 - 0.12, maxZ: z + d / 2 + 0.12, tag: 'kiosk', noLOS: true });
  return g;
}

export function createPier(scene, colliders) {
  const px = PIER.x;
  const cx = px;
  const woodDark = M('#6e4d36', { rough: 0.9 });
  const railMat = M('#fff1d8', { rough: 0.68 });
  const railAccent = M('#1da9aa', { rough: 0.55 });
  const deckMat = new THREE.MeshStandardMaterial({ map: T.makePlankTexture('#b97a4f', '#8e5636', '#d59764'), roughness: 0.88 });
  const deck = new THREE.Mesh(new THREE.PlaneGeometry(10, 90.2), deckMat);
  deck.rotation.x = -PI / 2;
  deck.position.set(px, 0.128, -57.55);
  const uv = deck.geometry.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 2.6, uv.getY(i) * 24);
  uv.needsUpdate = true;
  deck.receiveShadow = true;
  scene.add(deck);
  // Side fascia & piles
  for (const s of [-1, 1]) {
    addBox(scene, new V3(0.3, 0.46, 90.3), woodDark, new V3(px + s * 5.0, -0.09, -57.55), null, false);
    addBox(scene, new V3(0.26, 0.3, 90.3), railMat, new V3(px + s * 5.0, 0.22, -57.55), null, false);
    for (let z = -15; z >= -102; z -= 6.0) {
      addCylinder(scene, new V3(px + s * 4.62, -1.6, z), new V3(px + s * 4.62, 0.15, z), 0.22, woodDark, 10, false);
    }
  }
  // Entrance ramp/threshold
  addBox(scene, new V3(9.9, 0.12, 1.25), M('#bd8257', { rough: 0.86 }), new V3(px, 0.075, -12.65), null, false);

  // Railings: colliders + visible balusters
  for (const s of [-1, 1]) {
    const rx = px + s * 4.86;
    for (let z = -14.1; z >= -102.2; z -= 4.45) {
      addBox(scene, new V3(0.11, 1.05, 0.11), railMat, new V3(rx, 0.65, z), null, true);
      if (Math.abs(s) === 1) addSphere(scene, 0.085, railAccent, new V3(rx, 1.22, z), null, 8, false);
    }
    addBox(scene, new V3(0.13, 0.1, 88.2), railMat, new V3(rx, 1.15, -58.15), null, true);
    addBox(scene, new V3(0.08, 0.065, 88.2), railMat, new V3(rx, 0.72, -58.15), null, false);
    addBox(scene, new V3(0.06, 0.05, 88.2), railMat, new V3(rx, 0.38, -58.15), null, false);
    colliders.push({
      minX: rx - 0.28,
      maxX: rx + 0.28,
      minZ: -102.6,
      maxZ: -12.75,
      tag: 'pierRail',
      noLOS: true,
    });
  }
  // end barrier
  colliders.push({ minX: px - 5, maxX: px + 5, minZ: -103.1, maxZ: -102.35, tag: 'pierEnd', noLOS: true });
  addBox(scene, new V3(10, 1.15, 0.16), railMat, new V3(px, 0.7, -102.6), null, true);
  addBox(scene, new V3(10.2, 0.18, 0.28), railAccent, new V3(px, 1.28, -102.6), null, true);
  const endTex = T.makeSignTexture({ title: 'END OF THE PIER', sub: 'THE FISH ARE THAT WAY  ↓', bg: '#153750', fg: '#ffe27a', accent: '#ff9672', border: '#ffe27a', width: 900, height: 230, fontSize: 84, subSize: 32, radius: 20 });
  const endSign = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 1.64), new THREE.MeshBasicMaterial({ map: endTex, toneMapped: false }));
  endSign.position.set(px, 2.3, -102.5);
  scene.add(endSign);
  addBox(scene, new V3(6.7, 1.9, 0.14), M('#153750', { rough: 0.58 }), new V3(px, 2.3, -102.59));
  for (const s of [-1, 1]) addCylinder(scene, new V3(px + s * 2.6, 0.1, -102.55), new V3(px + s * 2.6, 3.3, -102.55), 0.07, railMat, 8);

  // Entrance arch & sign
  const archZ = -12.92;
  for (const s of [-1, 1]) {
    const ax = px + s * 4.85;
    addBox(scene, new V3(0.76, 6.0, 0.76), railMat, new V3(ax, 3.12, archZ), null, true);
    addBox(scene, new V3(0.88, 0.38, 0.88), railAccent, new V3(ax, 1.0, archZ), null, true);
    addBox(scene, new V3(0.88, 0.38, 0.88), railAccent, new V3(ax, 4.7, archZ), null, true);
    addBox(scene, new V3(0.95, 0.34, 0.95), M('#ffcf59', { rough: 0.4, metal: 0.35 }), new V3(ax, 6.1, archZ), null, true);
    addSphere(scene, 0.32, railAccent, new V3(ax, 6.6, archZ), { x: 1, y: 1.15, z: 1 }, 12, true);
  }
  addBox(scene, new V3(11.0, 0.42, 0.5), railMat, new V3(px, 6.0, archZ), null, true);
  addBox(scene, new V3(10.7, 2.15, 0.26), M('#143650', { rough: 0.58 }), new V3(px, 5.22, archZ));
  const archTex = T.makeSignTexture({
    title: 'PELICAN PIER', sub: 'CANDY · RIDES · SUNSETS',
    bg: '#163b57', fg: '#ffe27a', accent: '#ff9c7b', border: '#ffe27a',
    width: 1400, height: 300, fontSize: 140, subSize: 42, radius: 26,
  });
  const archSign = new THREE.Mesh(new THREE.PlaneGeometry(10.35, 2.02), new THREE.MeshBasicMaterial({ map: archTex, toneMapped: false }));
  archSign.position.set(px, 5.22, archZ + 0.15);
  archSign.rotation.x = -0.06;
  scene.add(archSign);
  // little flags on the arch
  const flagA = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 0.55, 4, 2), new THREE.MeshStandardMaterial({ color: '#ff7f6b', roughness: 0.78, side: THREE.DoubleSide }));
  flagA.position.set(px - 3.4, 6.86, archZ);
  flagA.rotation.y = 0.2;
  flagA.userData.noMerge = true;
  scene.add(flagA);
  const flagB = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 0.55, 4, 2), new THREE.MeshStandardMaterial({ color: '#20b4af', roughness: 0.78, side: THREE.DoubleSide }));
  flagB.position.set(px + 3.4, 6.86, archZ);
  flagB.rotation.y = -0.2;
  flagB.userData.noMerge = true;
  scene.add(flagB);

  // String lights + little row of lamps
  const spans = [];
  const lampZs = [-22, -39.5, -58, -76, -95];
  for (let i = 0; i < lampZs.length; i++) {
    const z = lampZs[i];
    const lp = createLampPost(scene, px - 4.5, z, 1, { height: 4.6, basket: i % 2 === 0 });
    const rp = createLampPost(scene, px + 4.5, z, -1, { height: 4.6, basket: i % 2 === 1 });
    const yA = 4.9 + (i % 2) * 0.25;
    const yB = 4.95 + ((i + 1) % 2) * 0.25;
    spans.push({
      a: new V3(px - 4.5, yA, z),
      b: new V3(px + 4.5, yB, z + 0.9),
      sag: 1.0,
      count: 10,
    });
  }
  buildLightStrings(scene, spans);
  // A zig-zag connecting wire between lamp posts
  for (let i = 0; i < lampZs.length - 1; i++) {
    addTube(scene, [new V3(px - 4.5, 4.95, lampZs[i]), new V3(px - 4.5, 4.3, (lampZs[i] + lampZs[i + 1]) / 2), new V3(px - 4.5, 4.95, lampZs[i + 1])], 0.018, M('#1a2e42', { rough: 0.6 }), 12, 5, false);
    addTube(scene, [new V3(px + 4.5, 4.95, lampZs[i]), new V3(px + 4.5, 4.3, (lampZs[i] + lampZs[i + 1]) / 2), new V3(px + 4.5, 4.95, lampZs[i + 1])], 0.018, M('#1a2e42', { rough: 0.6 }), 12, 5, false);
  }

  // Kiosks
  createKiosk(scene, colliders, px + 3.32, -34.0, 1, { title: 'SALTY TAFFY', sub: 'PULLED FRESH DAILY', body: '#ffb4a3', trim: '#fff1d6', accent: '#1fb4b0' });
  createKiosk(scene, colliders, px - 3.32, -49.5, -1, { title: 'FUNNEL CAKES', sub: 'POWDERED SUGAR · NO NAPKINS', body: '#ffe18a', trim: '#fff2dd', accent: '#ff7d6a' });
  createKiosk(scene, colliders, px + 3.32, -67.2, 1, { title: 'PIER PRESSURE', sub: 'COLD DRINKS · HOT GOSSIP', body: '#93d9d0', trim: '#fff1da', accent: '#7852bd' });

  // Small ticket booth just outside the entrance
  const tb = new THREE.Group();
  tb.position.set(px + 6.9, 0.02, -16.2);
  addBox(tb, new V3(3.3, 0.16, 3.6), M('#b97d54', { rough: 0.86 }), new V3(0, 0.02, 0));
  addBox(tb, new V3(2.3, 2.5, 2.3), M('#ffd6a4', { rough: 0.82 }), new V3(0, 1.38, 0), null, true);
  addBox(tb, new V3(2.5, 0.2, 2.5), M('#1caeaa', { rough: 0.65 }), new V3(0, 2.72, 0), null, true);
  addBox(tb, new V3(0.12, 1.0, 1.35), M('#163c52', { rough: 0.3, metal: 0.2, emissive: '#e7a43e', emissiveIntensity: 0.32 }), new V3(-1.18, 1.6, 0));
  addBox(tb, new V3(0.45, 0.09, 1.6), M('#fff0d6', { rough: 0.65 }), new V3(-1.35, 1.04, 0));
  const tbTex = T.makeSignTexture({ title: 'TICKETS', bg: '#143650', fg: '#ffe07a', accent: '#ff9a78', border: '#ffe07a', width: 512, height: 140, fontSize: 84, radius: 16 });
  const tbSign = new THREE.Mesh(new THREE.PlaneGeometry(2.15, 0.59), new THREE.MeshBasicMaterial({ map: tbTex, toneMapped: false }));
  tbSign.position.set(-1.25, 2.42, 0);
  tbSign.rotation.y = -PI / 2;
  tb.add(tbSign);
  const tbRoof = new THREE.Mesh(new THREE.ConeGeometry(2.1, 0.9, 4), M('#ff7e6b', { rough: 0.72 }));
  tbRoof.rotation.y = PI / 4;
  tbRoof.position.y = 3.24;
  tb.add(tbRoof);
  scene.add(tb);
  colliders.push({ minX: px + 5.4, maxX: px + 8.5, minZ: -18.1, maxZ: -14.3, tag: 'ticketBooth', noLOS: true });

  const ferris = createFerrisWheel(scene, cx, PIER.ferrisZ);
  let wheelAngle = 0;
  function update(dt, time) {
    wheelAngle -= dt * 0.085;
    ferris.wheel.rotation.z = wheelAngle;
    for (const g of ferris.gondolas) g.rotation.z = -wheelAngle;
    flagA.rotation.y = 0.2 + Math.sin(time * 3.1) * 0.25;
    flagB.rotation.y = -0.2 + Math.sin(time * 2.8 + 1.5) * 0.25;
  }
  return { update, ferris, archSign };
}

/* ================================================================== */
/*  BIG TUNA'S FENCE ALLEY                                             */
/* ================================================================== */

export function createFenceAlley(scene) {
  const fx = FENCE.x;
  const fz = FENCE.z;
  const yardBase = 0.07;
  // Ground ring
  const ringMat = new THREE.MeshBasicMaterial({ color: '#ffd45a', toneMapped: false });
  const outerMat = new THREE.MeshBasicMaterial({ color: '#fff1b4', toneMapped: false });
  const innerMat = new THREE.MeshBasicMaterial({ color: '#ffbe3e', transparent: true, opacity: 0.16, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.12, 10, 52), ringMat);
  ring.rotation.x = PI / 2;
  ring.position.set(fx, yardBase + 0.05, fz);
  ring.userData.noMerge = true;
  scene.add(ring);
  const outerRing = new THREE.Mesh(new THREE.TorusGeometry(2.98, 0.04, 8, 56), outerMat);
  outerRing.rotation.x = PI / 2;
  outerRing.position.set(fx, yardBase + 0.045, fz);
  outerRing.userData.noMerge = true;
  scene.add(outerRing);
  const inner = new THREE.Mesh(new THREE.CircleGeometry(2.48, 44), innerMat);
  inner.rotation.x = -PI / 2;
  inner.position.set(fx, yardBase + 0.025, fz);
  inner.userData.noMerge = true;
  scene.add(inner);
  // little arrow chevrons on the floor
  for (let i = 0; i < 3; i++) {
    const chev = addBox(scene, new V3(0.85, 0.035, 0.18), M('#ffd45a', { rough: 0.6, emissive: '#ffbf3f', emissiveIntensity: 0.35 }), new V3(fx, yardBase + 0.03, fz + 3.7 + i * 0.55), new V3(0, PI / 4, 0), false);
    chev.castShadow = false;
  }
  // Light column
  const beamMat = new THREE.MeshBasicMaterial({ color: '#ffd45a', transparent: true, opacity: 0.085, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(2.05, 2.5, 8.6, 28, 1, true), beamMat);
  beam.position.set(fx, yardBase + 4.35, fz);
  beam.userData.noMerge = true;
  scene.add(beam);
  // Floating dollar badge
  const dollarMat = new THREE.SpriteMaterial({ map: T.makeDollarBadgeTexture('#ffd45a', '#13263f'), transparent: true, depthWrite: false, toneMapped: false });
  const dollar = new THREE.Sprite(dollarMat);
  dollar.position.set(fx, 8.2, fz);
  dollar.scale.set(2.25, 2.25, 1);
  dollar.userData.noMerge = true;
  scene.add(dollar);
  const haloMat = new THREE.SpriteMaterial({ map: T.makeGlowTexture(), color: '#ffd15a', transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
  const halo = new THREE.Sprite(haloMat);
  halo.position.copy(dollar.position);
  halo.scale.set(5.2, 5.2, 1);
  halo.userData.noMerge = true;
  scene.add(halo);
  // Local warm marker light
  const glowLight = new THREE.PointLight('#ffce63', 18, 17, 2);
  glowLight.position.set(fx, 4.8, fz);
  scene.add(glowLight);

  // Entrance arch spanning the alley mouth
  const archZ = FENCE.archZ;
  const woodMat = M('#163a50', { rough: 0.6 });
  const yellowMat = M('#ffd15a', { rough: 0.55 });
  for (const sx of [-33.15, -24.85]) {
    addCylinder(scene, new V3(sx, 0.02, archZ), new V3(sx, 4.65, archZ), 0.085, woodMat, 10);
    addCylinder(scene, new V3(sx, 4.34, archZ), new V3(sx, 4.82, archZ), 0.125, yellowMat, 10, false);
  }
  addBox(scene, new V3(9.3, 0.22, 0.26), woodMat, new V3(-29, 4.72, archZ));
  addBox(scene, new V3(9.3, 2.08, 0.22), woodMat, new V3(-29, 5.02, archZ));
  const archTex = T.makeSignTexture({
    title: 'BIG TUNA’S', sub: 'PAWN & PEDALS · WE BUY HOT',
    bg: '#102941', fg: '#ffe46e', accent: '#75efe3', border: '#ffe46e',
    width: 1400, height: 310, fontSize: 150, subSize: 44, radius: 26,
  });
  const archSign = new THREE.Mesh(new THREE.PlaneGeometry(9.0, 2.0), new THREE.MeshBasicMaterial({ map: archTex, toneMapped: false }));
  archSign.position.set(-29, 5.02, archZ + 0.125);
  scene.add(archSign);
  // strings above the arch
  for (let i = 0; i < 3; i++) {
    const x = -32.2 + i * 3.2;
    addSphere(scene, 0.11, basic(i % 2 ? '#ffe178' : '#ff8f84'), new V3(x, 4.84, archZ + 0.18), null, 8, false);
  }
  // Mural on the Tide & Tan flank wall
  const mural = new THREE.Mesh(new THREE.PlaneGeometry(7.6, 9.5), new THREE.MeshBasicMaterial({ map: T.makeMuralTexture(), toneMapped: false }));
  mural.position.set(-24.49, 5.25, 19.3);
  mural.rotation.y = -PI / 2;
  scene.add(mural);
  // Overhead alley string lights
  const spans = [
    { a: new V3(-32.7, 4.75, 14.6), b: new V3(-25.35, 4.85, 15.4), sag: 0.55, count: 8 },
    { a: new V3(-32.7, 4.85, 17.4), b: new V3(-25.35, 4.7, 18.3), sag: 0.6, count: 8 },
    { a: new V3(-32.7, 4.7, 20.4), b: new V3(-25.35, 4.8, 21.1), sag: 0.55, count: 8 },
    { a: new V3(-32.7, 4.8, 23.2), b: new V3(-25.35, 4.7, 24.0), sag: 0.55, count: 8 },
  ];
  buildLightStrings(scene, spans);
  // Crates, barrels, an old tire & neon arrow on the wall
  const crateMat = M('#a96b3f', { rough: 0.9 });
  addBox(scene, new V3(1.05, 1.05, 1.05), crateMat, new V3(-34.2, 0.6, 24.3), new V3(0, 0.3, 0), true);
  addBox(scene, new V3(0.8, 0.8, 0.8), M('#c58b58', { rough: 0.9 }), new V3(-34.1, 1.55, 24.3), new V3(0, -0.2, 0), true);
  addCylinder(scene, new V3(-35.4, 0.04, 22.6), new V3(-35.4, 1.05, 22.6), 0.42, M('#1d8d99', { rough: 0.55, metal: 0.25 }), 16, true);
  addCylinder(scene, new V3(-35.4, 1.05, 22.6), new V3(-35.4, 1.12, 22.6), 0.445, M('#ffd15a', { rough: 0.5 }), 16, false);
  // tyre
  const tyre = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.14, 8, 20), M('#232d3a', { rough: 0.8 }));
  tyre.position.set(-25.45, 0.52, 13.55);
  tyre.rotation.y = PI / 2;
  scene.add(tyre);
  // glowing arrow sign on open corner (points into the alley)
  const arrowTex = T.makeSignTexture({ title: 'HOT BIKES?', sub: 'WE PAY CASH →', bg: '#ffd45a', fg: '#143049', accent: '#e8514d', border: '#143049', width: 520, height: 240, fontSize: 82, subSize: 40, radius: 18, shadow: null });
  const arrow = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 1.06), new THREE.MeshBasicMaterial({ map: arrowTex, toneMapped: false }));
  arrow.position.set(-34.7, 2.15, 12.42);
  scene.add(arrow);
  for (const sx of [-35.75, -33.65]) addCylinder(scene, new V3(sx, 0.05, 12.48), new V3(sx, 2.8, 12.48), 0.045, woodMat, 8, false);

  function update(dt, time) {
    const pulse = 0.5 + 0.5 * Math.sin(time * 3.2);
    outerRing.scale.setScalar(1 + Math.sin(time * 2.6) * 0.045);
    halo.scale.setScalar(4.7 + pulse * 0.9);
    halo.material.opacity = 0.35 + pulse * 0.25;
    innerMat.opacity = 0.12 + pulse * 0.1;
    dollar.position.y = 8.2 + Math.sin(time * 1.8) * 0.22;
    halo.position.y = dollar.position.y;
    halo.position.x = fx;
    halo.position.z = fz;
    beam.rotation.y = time * 0.25;
    outerRing.rotation.z = time * 0.35;
  }
  return {
    update,
    marker: { ring, outerRing, inner, beam, dollar, halo, glowLight, ringMat, outerMat, beamMat, innerMat, haloMat },
    dropPos: new V3(fx, yardBase, fz),
  };
}

export function createProps(scene, colliders) {
  const palms = createPalms(scene);
  const furniture = createStreetFurniture(scene);
  const beach = createBeach(scene, colliders);
  const pier = createPier(scene, colliders);
  const fence = createFenceAlley(scene);
  function update(dt, time) {
    palms.update(dt, time);
    furniture.update(dt, time);
    beach.update(dt, time);
    pier.update(dt, time);
    fence.update(dt, time);
  }
  return { palms, furniture, beach, pier, fence, update };
}
