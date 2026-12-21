import * as THREE from 'three';
import * as T from './textures.js';
import { createBuildings, BUILDING_SPECS } from './buildings.js';
import { createScenery } from './scenery.js';
import { createProps } from './props.js';
import { createAmbient } from './ambient.js';
import { M } from './actors.js';
import { mergeWorldStatic } from './merge-utils.js';
import {
  STREETS, BLVD_Z, BLVD_MIN_Z, BLVD_MAX_Z, BACK_Z, BACK_MIN_Z, BACK_MAX_Z,
  LANE_F, LANE_R, BACK_LANE_F, BACK_LANE_R, FENCE, PIER, START,
  surfaceAt, groundHeight, isOnPierDeck,
} from './roads.js';

const PI = Math.PI;
const V3 = THREE.Vector3;

function surfacePlane(parent, w, d, x, y, z, mat, tile = 4) {
  const geo = new THREE.PlaneGeometry(w, d);
  geo.rotateX(-PI / 2);
  const uv = geo.attributes.uv;
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, (uv.getX(i) * w) / tile, (uv.getY(i) * d) / tile);
  }
  uv.needsUpdate = true;
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function makeMarkingBatch(scene, entries, y, color) {
  if (!entries.length) return null;
  const geo = new THREE.PlaneGeometry(1, 1);
  geo.rotateX(-PI / 2);
  const mat = new THREE.MeshBasicMaterial({ color, toneMapped: false });
  const mesh = new THREE.InstancedMesh(geo, mat, entries.length);
  const dummy = new THREE.Object3D();
  entries.forEach((e, i) => {
    dummy.position.set(e.x, y, e.z);
    dummy.rotation.set(0, e.rot || 0, 0);
    dummy.scale.set(e.sx, 1, e.sz);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  });
  mesh.instanceMatrix.needsUpdate = true;
  mesh.frustumCulled = false;
  scene.add(mesh);
  return mesh;
}

function addRoadMarkings(scene) {
  const b = {
    roadWhite: [], roadYellow: [], laneCream: [], laneDark: [], sidewalkEdge: [],
  };
  const white = (x, z, sx, sz, rot = 0) => b.roadWhite.push({ x, z, sx, sz, rot });
  const yellow = (x, z, sx, sz, rot = 0) => b.roadYellow.push({ x, z, sx, sz, rot });
  const nearStreet = (x, pad = 8.2) => STREETS.some((cx) => Math.abs(x - cx) < pad);
  // Boulevard centre double-yellow
  yellow(0, BLVD_Z - 0.16, 354, 0.12);
  yellow(0, BLVD_Z + 0.16, 354, 0.12);
  // Lane dashes and edge lines
  for (let x = -171; x <= 171; x += 6.0) {
    if (nearStreet(x)) continue;
    for (const z of [-3.1, 4.1]) white(x, z, 2.7, 0.115);
  }
  white(0, BLVD_MIN_Z + 0.24, 354, 0.11);
  white(0, BLVD_MAX_Z - 0.24, 354, 0.11);

  for (const cx of STREETS) {
    // Zebra crossings across the boulevard on both sides of the junction
    for (const ox of [-7.4, 7.4]) {
      for (let z = -5.6; z <= 6.6; z += 1.15) white(cx + ox, z, 2.35, 0.54);
    }
    // Crossing across the side street mouth
    for (let x = cx - 4.15; x <= cx + 4.15; x += 1.05) white(x, 10.25, 0.52, 2.35);
    // Side street centre dashes, edges
    for (let z = 17; z <= 67; z += 6.0) {
      if (Math.abs(z - 42) < 2) continue;
      yellow(cx, z, 0.115, 2.7);
    }
    white(cx - 4.68, 43.0, 0.1, 57.5);
    white(cx + 4.68, 43.0, 0.1, 57.5);
    // stop line near boulevard
    white(cx - 2.3, 14.5, 4.3, 0.28);
    // Back street crossing across side street mouth
    for (let x = cx - 4.15; x <= cx + 4.15; x += 1.05) white(x, BACK_MIN_Z + 1.15, 0.52, 2.2);
  }
  // Back street
  for (let x = -171; x <= 171; x += 6.0) {
    if (nearStreet(x, 7.8)) continue;
    yellow(x, BACK_Z, 2.7, 0.115);
  }
  white(0, BACK_MIN_Z + 0.25, 354, 0.1);
  white(0, BACK_MAX_Z - 0.25, 354, 0.1);

  // Coastal cycle lane: cream edge lines and terracotta separators
  b.laneCream.push({ x: 0, z: -10.07, sx: 354, sz: 0.115 });
  b.laneCream.push({ x: 0, z: -6.84, sx: 354, sz: 0.115 });
  for (let x = -170; x <= 170; x += 5.5) {
    b.laneDark.push({ x, z: -8.45, sx: 1.1, sz: 0.055 });
  }
  // subtle diagonal chevron at lane edge (a row of short dashes)
  for (let x = -168; x <= 168; x += 10.5) {
    if (nearStreet(x, 7)) continue;
    b.laneCream.push({ x, z: -9.72, sx: 1.1, sz: 0.1 });
    b.laneCream.push({ x, z: -7.2, sx: 1.1, sz: 0.1 });
  }
  makeMarkingBatch(scene, b.roadWhite, 0.039, '#fff0d0');
  makeMarkingBatch(scene, b.roadYellow, 0.039, '#ffd056');
  makeMarkingBatch(scene, b.laneCream, 0.066, '#fff1d3');
  makeMarkingBatch(scene, b.laneDark, 0.065, '#b55744');
  // Bike lane stencils
  const stencilTex = T.makeBikeStencilTexture('#fff1d4');
  const stencilMat = new THREE.MeshBasicMaterial({ map: stencilTex, transparent: true, opacity: 0.9, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2 });
  for (let x = -160; x <= 160; x += 27) {
    if (Math.abs(x - PIER.x) < 11) continue;
    const geo = new THREE.PlaneGeometry(1.45, 2.9);
    geo.rotateX(-PI / 2);
    const mesh = new THREE.Mesh(geo, stencilMat);
    mesh.position.set(x, 0.069, -8.45);
    mesh.rotation.y = -PI / 2;
    mesh.renderOrder = 1;
    scene.add(mesh);
  }
  // A few painted lane arrows for westbound traffic.
  const arrowTex = T.makeCanvasTexture(160, 300, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#fff0d0';
    ctx.beginPath();
    ctx.moveTo(w / 2, 8);
    ctx.lineTo(w - 12, 124);
    ctx.lineTo(w * 0.65, 124);
    ctx.lineTo(w * 0.65, h - 12);
    ctx.lineTo(w * 0.35, h - 12);
    ctx.lineTo(w * 0.35, 124);
    ctx.lineTo(12, 124);
    ctx.closePath();
    ctx.fill();
  });
  const arrowMat = new THREE.MeshBasicMaterial({ map: arrowTex, transparent: true, opacity: 0.85, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2 });
  for (const [x, z] of [[128, -1.35], [64, -4.9], [0, -1.35], [-88, -4.9], [-132, -1.35], [104, 2.3], [-45, 5.9], [36, 2.3]]) {
    if (nearStreet(x, 9)) continue;
    const geo = new THREE.PlaneGeometry(1.05, 2.9);
    geo.rotateX(-PI / 2);
    const mesh = new THREE.Mesh(geo, arrowMat);
    const east = z > BLVD_Z;
    mesh.position.set(x, 0.043, z);
    mesh.rotation.y = east ? -PI / 2 : PI / 2;
    mesh.renderOrder = 1;
    scene.add(mesh);
  }
}

function addSidewalkTops(scene, sidewalkMat) {
  const add = (x1, x2, z1, z2) => {
    surfacePlane(scene, x2 - x1, z2 - z1, (x1 + x2) / 2, 0.132, (z1 + z2) / 2, sidewalkMat, 3.4);
  };
  // Boulevard inland sidewalk, interrupted at side streets.
  let prev = -178;
  for (const cx of STREETS) {
    add(prev, cx - 5.15, 7.72, 12.82);
    prev = cx + 5.15;
  }
  add(prev, 178, 7.72, 12.82);
  // Side street sidewalks
  for (const cx of STREETS) {
    add(cx - 8.1, cx - 5.15, 12.82, 71.5);
    add(cx + 5.15, cx + 8.1, 12.82, 71.5);
  }
  // Back street north sidewalk (broken at side streets) and south sidewalk
  prev = -178;
  for (const cx of STREETS) {
    add(prev, cx - 5.15, 71.5, BACK_MIN_Z);
    prev = cx + 5.15;
  }
  add(prev, 178, 71.5, BACK_MIN_Z);
  add(-178, 178, BACK_MAX_Z, 85.5);
}

function addBikeLaneArrows(scene) {
  // Reserved for future painted lane arrows.
}

export function createWorld(scene, opts = {}) {
  const colliders = [];
  const buildings = createBuildings(scene, colliders);
  const scenery = createScenery(scene, {
    shadowSize: opts.shadowSize || 2048,
    noShadows: Boolean(opts.noShadows),
    lowQuality: Boolean(opts.lowQuality),
  });

  // Textured surface materials
  const asphaltMat = new THREE.MeshStandardMaterial({ map: T.makeAsphaltTexture(), color: '#b9b5ce', roughness: 0.94, metalness: 0.0 });
  const sandMat = new THREE.MeshStandardMaterial({ map: T.makeSandTexture(), roughness: 0.97, metalness: 0.0 });
  const bikeLaneMat = new THREE.MeshStandardMaterial({ map: T.makeBikeLaneTexture(), roughness: 0.9, metalness: 0.0 });
  const concreteMat = new THREE.MeshStandardMaterial({ map: T.makeConcreteTexture('#f1e3c8', '#d4c2a1'), roughness: 0.93, metalness: 0.0 });
  const sidewalkMat = new THREE.MeshStandardMaterial({ map: T.makeConcreteTexture('#f5e8d1', '#dccbae'), roughness: 0.93, metalness: 0.0 });
  const groundMat = new THREE.MeshStandardMaterial({ map: T.makeConcreteTexture('#d3c3a9', '#bfae95'), roughness: 0.96, metalness: 0.0 });
  const wetSandMat = new THREE.MeshStandardMaterial({ map: T.makeSandTexture(), color: '#d8bd91', roughness: 0.62, metalness: 0.02 });
  const alleyMat = new THREE.MeshStandardMaterial({ map: T.makeConcreteTexture('#e8d5b5', '#c4ad8c'), roughness: 0.92, metalness: 0.0 });
  const promenadeMat = new THREE.MeshStandardMaterial({ map: T.makeConcreteTexture('#f7e5c6', '#d9c39f'), roughness: 0.91, metalness: 0.0 });
  // A separate tile size for the wide promenade surface
  const promTex = promenadeMat.map;
  promTex.wrapS = promTex.wrapT = THREE.RepeatWrapping;

  // City base, boulevard, side streets, back street
  surfacePlane(scene, 460, 126, 0, -0.012, 64, groundMat, 6.2);
  // apron between promenade and beach line is covered by sand & promenade
  surfacePlane(scene, 356, BLVD_MAX_Z - BLVD_MIN_Z, 0, 0.02, BLVD_Z, asphaltMat, 8);
  for (const cx of STREETS) surfacePlane(scene, 10.3, 74.35, cx, 0.019, 44.85, asphaltMat, 8);
  surfacePlane(scene, 356, BACK_MAX_Z - BACK_MIN_Z, 0, 0.02, BACK_Z, asphaltMat, 8);
  // Coastal bike lane & promenade
  surfacePlane(scene, 356, 3.5, 0, 0.058, -8.45, bikeLaneMat, 3.2);
  surfacePlane(scene, 356, 3.05, 0, 0.105, -11.75, concreteMat, 3.4);
  // Promenade curb edges
  addBoxF(scene, 356, 0.2, 0.2, 0, 0.03, -10.2, M('#e8d4b2', { rough: 0.85 }));
  addBoxF(scene, 356, 0.24, 0.26, 0, 0.02, -13.3, M('#e8d4b2', { rough: 0.85 }));
  // Low seawall, interrupted at the pier ramp
  const wallMat = M('#fff0d5', { rough: 0.82 });
  const capMat = M('#ff8b72', { rough: 0.66 });
  const wallLeftW = PIER.x - PIER.halfW - 0.1 - -178;
  const wallRightW = 178 - (PIER.x + PIER.halfW + 0.1);
  addBoxF(scene, wallLeftW, 0.34, 0.3, -178 + wallLeftW / 2, 0.24, -13.42, wallMat);
  addBoxF(scene, wallLeftW + 0.05, 0.08, 0.4, -178 + wallLeftW / 2, 0.45, -13.42, capMat);
  addBoxF(scene, wallRightW, 0.34, 0.3, 178 - wallRightW / 2, 0.24, -13.42, wallMat);
  addBoxF(scene, wallRightW + 0.05, 0.08, 0.4, 178 - wallRightW / 2, 0.45, -13.42, capMat);
  // Beach, wet sand, foreshore
  surfacePlane(scene, 430, 27.0, 0, -0.285, -25.0, sandMat, 7.5);
  surfacePlane(scene, 430, 4.5, 0, -0.272, -30.45, wetSandMat, 7.5);
  // Alley flagstone paving
  surfacePlane(scene, 9.2, 13.45, -29, 0.07, 19.42, alleyMat, 2.8);
  // Some warm terracotta tile band at the top of the alley mouth
  surfacePlane(scene, 8.2, 1.15, -29, 0.071, 13.2, new THREE.MeshStandardMaterial({ map: T.makeStripeTexture('#d77b62', '#f6e4bf', 8), roughness: 0.9 }), 2.8);
  // Sidewalk tops
  addSidewalkTops(scene, sidewalkMat);

  addRoadMarkings(scene);
  addBikeLaneArrows(scene);

  const props = createProps(scene, colliders);
  const ambient = createAmbient(scene, props, colliders, { lowQuality: Boolean(opts.lowQuality) });

  // Colliders for invisible hard limits inside the world geometry
  // (outer boundaries are enforced by gameplay logic).

  const sunDir = scenery.sunDir;
  function update(dt, time, camera, focus) {
    scenery.update(dt, time, camera, focus);
    props.update(dt, time);
    ambient.update(dt, time);
  }

  props.fence.update(0, 1.2);
  mergeWorldStatic(scene);

  return {
    colliders,
    buildings: buildings.groups,
    buildingSpecs: BUILDING_SPECS,
    scenery,
    props,
    ambient,
    update,
    groundHeight,
    surfaceAt,
    isOnPierDeck,
    sunDir,
    fence: {
      x: FENCE.x,
      z: FENCE.z,
      radius: FENCE.radius,
      dropPos: props.fence.dropPos,
    },
    pier: {
      x: PIER.x,
      halfW: PIER.halfW,
      startZ: PIER.startZ,
      endZ: PIER.endZ,
      ferrisZ: PIER.ferrisZ,
    },
    start: { ...START },
  };
}

// tiny local helpers that avoid importing the actors module for two calls
function addBoxF(parent, w, h, d, x, y, z, mat) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  mesh.position.set(x, y, z);
  mesh.castShadow = false;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}
