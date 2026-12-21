// Golden-hour dressing: warm practical lights, parked retro cars, cafe
// terraces, shop-front surfboards and drifting bokeh. Everything here is
// decorative; it is built from the same primitives as the rest of the city.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { M, addBox, addSphere, addCylinder } from './actors.js';
import { batchRigidChildren } from './merge-utils.js';
import { groundHeight } from './roads.js';
import * as T from './textures.js';

const PI = Math.PI;
const V3 = THREE.Vector3;

function addRounded(parent, w, h, d, r, mat, pos, rot = null, shadow = true) {
  const mesh = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w * 0.45, h * 0.45, d * 0.45)), mat);
  mesh.position.copy(pos);
  if (rot) mesh.rotation.set(rot.x, rot.y, rot.z);
  mesh.castShadow = shadow;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

/* ------------------------------------------------------------------ */
/*  Retro parked cars & delivery van                                   */
/* ------------------------------------------------------------------ */

function createCar(spec) {
  const g = new THREE.Group();
  const body = M(spec.color, { rough: 0.34, metal: 0.22 });
  const roof = M(spec.roof || spec.color, { rough: 0.4, metal: 0.12 });
  const cream = M('#fff2dc', { rough: 0.55 });
  const chrome = M('#dbe9ef', { rough: 0.18, metal: 0.88 });
  const tire = M('#1b2029', { rough: 0.86, metal: 0.02 });
  const whitewall = M('#f6eedb', { rough: 0.8 });
  const hub = M('#f5dca5', { rough: 0.3, metal: 0.72 });
  const dark = M('#19222b', { rough: 0.55 });
  const glass = new THREE.MeshStandardMaterial({ color: '#173449', roughness: 0.1, metalness: 0.68, emissive: '#0a2234', emissiveIntensity: 0.45 });
  const headlamp = M('#fff0bd', { rough: 0.22, metal: 0.2, emissive: '#ffbd5b', emissiveIntensity: 2.4 });
  const tail = M('#e94840', { rough: 0.35, emissive: '#bd1b16', emissiveIntensity: 1.6 });
  const van = spec.style === 'van';
  const V = (x, y, z) => new V3(x, y, z);

  if (van) {
    addRounded(g, 2.04, 1.82, 4.95, 0.26, body, V(0, 1.33, 0));
    addRounded(g, 1.96, 0.45, 4.86, 0.18, cream, V(0, 0.62, 0));
    addBox(g, V(2.08, 0.13, 4.9), cream, V(0, 1.32, 0));
    addBox(g, V(0.035, 0.16, 4.4), M(spec.stripe || '#ff826a', { rough: 0.5 }), V(1.04, 1.05, 0));
    addBox(g, V(0.035, 0.16, 4.4), M(spec.stripe || '#ff826a', { rough: 0.5 }), V(-1.04, 1.05, 0));
    // Cab windows
    addRounded(g, 1.52, 0.55, 0.06, 0.08, glass, V(0, 1.83, 2.38), new V3(-0.13, 0, 0), false);
    addBox(g, V(0.05, 0.56, 1.12), glass, V(1.035, 1.82, 1.72), null, false);
    addBox(g, V(0.05, 0.56, 1.12), glass, V(-1.035, 1.82, 1.72), null, false);
    addBox(g, V(1.75, 0.06, 0.08), cream, V(0, 2.12, 2.27));
    addBox(g, V(1.9, 0.16, 0.24), chrome, V(0, 0.52, 2.52));
    addBox(g, V(1.9, 0.16, 0.24), chrome, V(0, 0.52, -2.52));
    addBox(g, V(1.1, 0.28, 0.08), dark, V(0, 0.88, 2.49), null, false);
    for (const s of [-1, 1]) {
      addSphere(g, 0.16, headlamp, V(s * 0.67, 0.94, 2.48), { x: 1, y: 1, z: 0.45 }, 14, false);
      addBox(g, V(0.22, 0.35, 0.05), tail, V(s * 0.78, 0.95, -2.5), null, false);
      addBox(g, V(0.06, 0.05, 1.16), chrome, V(s * 1.036, 1.08, -0.6), null, false);
    }
    // Roof sign & rear ladder give the delivery van some character.
    addRounded(g, 1.25, 0.54, 0.08, 0.12, M('#fff1d2', { rough: 0.5 }), V(0, 2.42, -0.55));
    addRounded(g, 1.09, 0.4, 0.03, 0.08, M(spec.stripe || '#ff826a', { rough: 0.5 }), V(0, 2.42, -0.59), null, false);
    for (const s of [-0.58, 0.58]) {
      addCylinder(g, V(1.05, 0.9, -2.46 + s * 0.02), V(1.05, 2.2, -2.46 + s * 0.02), 0.035, chrome, 8, false);
    }
    for (let i = 0; i < 4; i++) addBox(g, V(0.05, 0.045, 0.56), chrome, V(1.075, 1.15 + i * 0.28, -1.92), null, false);
    spec.length = 5.0;
  } else {
    addRounded(g, 1.78, 0.58, 4.25, 0.24, body, V(0, 0.68, 0));
    // Flowing fenders around each wheel
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        addSphere(g, 0.3, body, V(sx * 0.82, 0.58, sz * 1.33), { x: 1.05, y: 0.72, z: 1.5 }, 16, true);
      }
    }
    addRounded(g, 1.48, 0.56, 1.94, 0.25, roof, V(0, 1.16, -0.24));
    addBox(g, V(0.035, 0.055, 3.04), chrome, V(0.9, 0.871, 0.02), null, false);
    addBox(g, V(0.035, 0.055, 3.04), chrome, V(-0.9, 0.871, 0.02), null, false);
    addBox(g, V(0.04, 0.16, 1.55), M(spec.stripe || '#fff2dc', { rough: 0.5 }), V(0.898, 0.77, -0.2), null, false);
    addBox(g, V(0.04, 0.16, 1.55), M(spec.stripe || '#fff2dc', { rough: 0.5 }), V(-0.898, 0.77, -0.2), null, false);
    // Windscreen, rear glass, side windows
    addBox(g, V(1.35, 0.35, 0.045), glass, V(0, 1.22, 0.72), new V3(-0.32, 0, 0), false);
    addBox(g, V(1.3, 0.31, 0.045), glass, V(0, 1.23, -1.2), new V3(0.3, 0, 0), false);
    addBox(g, V(0.045, 0.31, 1.38), glass, V(0.746, 1.2, -0.23), null, false);
    addBox(g, V(0.045, 0.31, 1.38), glass, V(-0.746, 1.2, -0.23), null, false);
    // Chrome bumpers, grille and lamps
    addBox(g, V(1.87, 0.14, 0.22), chrome, V(0, 0.54, 2.13));
    addBox(g, V(1.87, 0.14, 0.22), chrome, V(0, 0.54, -2.13));
    addBox(g, V(0.88, 0.23, 0.06), dark, V(0, 0.7, 2.13), null, false);
    for (let i = 0; i < 3; i++) addBox(g, V(0.82, 0.026, 0.03), chrome, V(0, 0.63 + i * 0.07, 2.17), null, false);
    for (const s of [-1, 1]) {
      addSphere(g, 0.145, headlamp, V(s * 0.63, 0.8, 2.08), { x: 1, y: 1, z: 0.4 }, 14, false);
      addBox(g, V(0.27, 0.13, 0.055), tail, V(s * 0.6, 0.83, -2.135), null, false);
    }
    addRounded(g, 0.55, 0.17, 0.04, 0.04, cream, V(0, 0.58, -2.25), null, false);
    if (spec.style === 'surf') {
      // Bright surfboard strapped to a little roof rack
      addSphere(g, 0.38, M(spec.board || '#ffd45a', { rough: 0.42 }), V(0.13, 1.59, -0.28), { x: 1.12, y: 0.15, z: 2.55 }, 18, true);
      addBox(g, V(0.14, 0.016, 1.45), M(spec.stripe || '#fff2dc', { rough: 0.45 }), V(0.13, 1.65, -0.28), null, false);
      for (const zz of [-0.92, 0.4]) addBox(g, V(1.4, 0.045, 0.07), chrome, V(0, 1.48, zz), null, false);
    }
    spec.length = 4.45;
  }

  // Wheels (axis along local X): whitewalls, tyres and butter-yellow hubcaps.
  const wheelZ = van ? 1.65 : 1.34;
  const wheelR = van ? 0.43 : 0.38;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const wx = sx * (van ? 1.01 : 0.93);
      const tireMesh = addCylinder(g, V(wx - 0.13, wheelR, sz * wheelZ), V(wx + 0.13, wheelR, sz * wheelZ), wheelR, tire, 20, true);
      tireMesh.castShadow = true;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(wheelR * 0.62, 0.047, 8, 22), whitewall);
      ring.rotation.y = PI / 2;
      ring.position.set(wx + sx * 0.132, wheelR, sz * wheelZ);
      g.add(ring);
      addCylinder(g, V(wx + sx * 0.121, wheelR, sz * wheelZ), V(wx + sx * 0.158, wheelR, sz * wheelZ), wheelR * 0.39, hub, 16, false);
    }
  }

  batchRigidChildren(g);
  return g;
}

/* ------------------------------------------------------------------ */
/*  Sidewalk cafe terraces                                             */
/* ------------------------------------------------------------------ */

function stripedParasolGeometry(radius, height, segments) {
  const pos = [];
  const col = [];
  const cA = new THREE.Color('#ff806b');
  const cB = new THREE.Color('#fff2d8');
  for (let i = 0; i < segments; i++) {
    const a0 = (i / segments) * PI * 2;
    const a1 = ((i + 1) / segments) * PI * 2;
    const c = i % 2 ? cB : cA;
    // Winding is outward-up; material is double-sided so the underside is warm too.
    pos.push(0, height, 0, Math.cos(a1) * radius, 0, Math.sin(a1) * radius, Math.cos(a0) * radius, 0, Math.sin(a0) * radius);
    for (let k = 0; k < 3; k++) col.push(c.r, c.g, c.b);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  geo.computeVertexNormals();
  return geo;
}

function createCafeTable(scene, colliders, x, z, seed) {
  const g = new THREE.Group();
  g.position.set(x, groundHeight(x, z) + 0.006, z);
  const wood = M('#d98a56', { rough: 0.62, metal: 0.1 });
  const iron = M('#1c4351', { rough: 0.4, metal: 0.62 });
  const cream = M('#fff3de', { rough: 0.56 });
  const V = (a, b, c) => new V3(a, b, c);
  // Bistro table
  addCylinder(g, V(0, 0.04, 0), V(0, 0.78, 0), 0.055, iron, 10, true);
  addCylinder(g, V(0, 0.03, 0), V(0, 0.09, 0), 0.32, iron, 16, true);
  addCylinder(g, V(0, 0.77, 0), V(0, 0.835, 0), 0.58, cream, 24, true);
  addCylinder(g, V(0, 0.836, 0), V(0, 0.865, 0), 0.585, wood, 24, false);
  // Tiny espresso cup & a bud vase
  addCylinder(g, V(0.19, 0.875, 0.08), V(0.19, 1.01, 0.08), 0.085, cream, 12, false);
  addCylinder(g, V(0.19, 1.01, 0.08), V(0.19, 1.025, 0.08), 0.072, M('#743a28', { rough: 0.5 }), 12, false);
  addCylinder(g, V(-0.2, 0.866, -0.07), V(-0.2, 1.12, -0.07), 0.026, M('#6ac7c1', { rough: 0.22, metal: 0.15 }), 10, false);
  const petals = ['#ff7c8b', '#ffd05d', '#fff4dc'];
  for (let i = 0; i < 3; i++) {
    const a = i * 2.1 + seed;
    addSphere(g, 0.07, M(petals[i], { rough: 0.78 }), V(-0.2 + Math.cos(a) * 0.075, 1.2 + (i % 2) * 0.06, -0.07 + Math.sin(a) * 0.075), null, 10, false);
    addCylinder(g, V(-0.2, 1.1, -0.07), V(-0.2 + Math.cos(a) * 0.06, 1.2 + (i % 2) * 0.05, -0.07 + Math.sin(a) * 0.06), 0.012, M('#3f9e68', { rough: 0.8 }), 6, false);
  }
  // Two small bistro chairs
  for (const s of [-1, 1]) {
    const cx = s * 0.82;
    const seatY = 0.47;
    addBox(g, V(0.46, 0.055, 0.44), wood, V(cx, seatY, 0.06));
    for (const lx of [-1, 1]) {
      for (const lz of [-1, 1]) addCylinder(g, V(cx + lx * 0.19, 0.02, 0.06 + lz * 0.18), V(cx + lx * 0.18, seatY - 0.03, 0.06 + lz * 0.17), 0.022, iron, 8, false);
    }
    addBox(g, V(0.46, 0.4, 0.055), wood, V(cx, 0.76, 0.3), new V3(-0.15, 0, 0));
    for (const lx of [-1, 1]) addBox(g, V(0.04, 0.49, 0.04), iron, V(cx + lx * 0.19, 0.7, 0.27), new V3(-0.15, 0, 0));
  }
  // Striped parasol
  addCylinder(g, V(0, 0.08, 0), V(0, 2.64, 0), 0.036, cream, 10, true);
  const canopyMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, side: THREE.DoubleSide });
  const canopy = new THREE.Mesh(stripedParasolGeometry(1.48, 0.55, 14), canopyMat);
  canopy.position.y = 2.65;
  canopy.rotation.y = seed * 0.7;
  canopy.castShadow = true;
  canopy.receiveShadow = false;
  g.add(canopy);
  addSphere(g, 0.075, M('#ffd45a', { rough: 0.35, metal: 0.45 }), V(0, 3.23, 0), null, 10, false);
  // Scalloped valance: little alternating tiles under the rim
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * PI * 2 + seed * 0.7;
    const col = i % 2 ? '#fff2d8' : '#ff806b';
    const tile = addBox(g, V(0.25, 0.21, 0.035), M(col, { rough: 0.82 }), V(Math.cos(a) * 1.42, 2.63, Math.sin(a) * 1.42), null, false);
    tile.rotation.y = -a + PI / 2;
  }
  batchRigidChildren(g);
  scene.add(g);
  if (colliders) colliders.push({ minX: x - 0.58, maxX: x + 0.58, minZ: z - 0.58, maxZ: z + 0.58, tag: 'cafe', noLOS: true });
  return g;
}

/* ------------------------------------------------------------------ */
/*  Shop-front planters and surfboards                                 */
/* ------------------------------------------------------------------ */

function createPlanter(scene, x, z, seed) {
  const g = new THREE.Group();
  g.position.set(x, groundHeight(x, z), z);
  const tile = M(seed % 2 ? '#ffd7b0' : '#f5c8a2', { rough: 0.7 });
  const trim = M('#fff2db', { rough: 0.65 });
  const leaf = M('#3d9973', { rough: 0.88 });
  const leaf2 = M('#65b784', { rough: 0.9 });
  const soil = M('#6f4a34', { rough: 0.96 });
  addBox(g, new V3(1.85, 0.52, 0.6), tile, new V3(0, 0.28, 0));
  addBox(g, new V3(1.95, 0.11, 0.68), trim, new V3(0, 0.56, 0));
  addBox(g, new V3(1.68, 0.06, 0.47), soil, new V3(0, 0.62, 0));
  for (let i = 0; i < 5; i++) {
    const lx = -0.66 + i * 0.33;
    addSphere(g, 0.26, i % 2 ? leaf : leaf2, new V3(lx, 0.8 + (i % 2) * 0.07, (i % 3 - 1) * 0.06), { x: 1, y: 0.86, z: 0.85 }, 12, true);
  }
  const blooms = ['#ff7e8f', '#ffd45a', '#fff1dc', '#ff9f68'];
  for (let i = 0; i < 8; i++) {
    addSphere(g, 0.095, M(blooms[(i + seed) % blooms.length], { rough: 0.7 }), new V3(-0.72 + i * 0.205, 0.99 + (i % 3) * 0.06, ((i * 7) % 5 - 2) * 0.09), { x: 1, y: 0.85, z: 1 }, 8, false);
  }
  batchRigidChildren(g);
  scene.add(g);
}

function createSurfboard(scene, x, z, color, stripe, lean) {
  const g = new THREE.Group();
  g.position.set(x, groundHeight(x, z) + 0.02, z);
  g.rotation.z = lean;
  g.rotation.x = -0.09;
  addSphere(g, 1, M(color, { rough: 0.35, metal: 0.04 }), new V3(0, 1.18, 0), { x: 0.34, y: 1.16, z: 0.065 }, 22, true);
  addBox(g, new V3(0.07, 1.72, 0.045), M(stripe, { rough: 0.4 }), new V3(0, 1.18, 0.062), null, false);
  addSphere(g, 0.09, M('#142d42', { rough: 0.4 }), new V3(0.23, 0.28, -0.015), { x: 0.25, y: 2.2, z: 0.5 }, 10, false);
  batchRigidChildren(g);
  scene.add(g);
}

/* ------------------------------------------------------------------ */
/*  Bokeh points & lamp bloom sprites                                  */
/* ------------------------------------------------------------------ */

function makeBokeh(scene) {
  const tex = T.makeGlowTexture();
  const sets = [];
  let seed = 1337;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const palette = ['#ffd28a', '#ffbe83', '#ffe2aa', '#ff9c8a', '#ffd77a', '#9ee6d4'];
  const zone = () => {
    const r = rnd();
    if (r < 0.48) return [(rnd() - 0.42) * 210, 0.6 + rnd() * 6.0, -12.2 + rnd() * 22]; // promenade & boulevard
    if (r < 0.76) return [-24 + (rnd() - 0.5) * 16, 0.6 + rnd() * 5.2, -76 + rnd() * 62]; // pier
    return [(rnd() - 0.45) * 190, 0.5 + rnd() * 4.0, -29 + rnd() * 14]; // beach
  };
  const addSet = (count, size, opacity) => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const phase = new Float32Array(count);
    const base = new Float32Array(count * 3);
    const c = new THREE.Color();
    for (let i = 0; i < count; i++) {
      const [x, y, z] = zone();
      pos[i * 3] = base[i * 3] = x;
      pos[i * 3 + 1] = base[i * 3 + 1] = y;
      pos[i * 3 + 2] = base[i * 3 + 2] = z;
      c.set(palette[Math.floor(rnd() * palette.length)]);
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
      phase[i] = rnd() * PI * 2;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const mat = new THREE.PointsMaterial({
      map: tex, size, vertexColors: true, transparent: true, opacity,
      sizeAttenuation: true, depthWrite: false, blending: THREE.AdditiveBlending,
      toneMapped: false, alphaTest: 0.01, fog: false,
    });
    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    points.userData.noMerge = true;
    points.renderOrder = 3;
    scene.add(points);
    sets.push({ points, base, phase, count });
  };
  addSet(42, 1.0, 0.22);
  addSet(58, 0.46, 0.32);

  function update(time) {
    for (const set of sets) {
      const arr = set.points.geometry.attributes.position.array;
      for (let i = 0; i < set.count; i++) {
        const ph = set.phase[i];
        arr[i * 3] = set.base[i * 3] + Math.sin(time * 0.27 + ph) * 0.55;
        arr[i * 3 + 1] = set.base[i * 3 + 1] + Math.sin(time * 0.43 + ph * 1.7) * 0.34;
        arr[i * 3 + 2] = set.base[i * 3 + 2] + Math.cos(time * 0.21 + ph) * 0.45;
      }
      set.points.geometry.attributes.position.needsUpdate = true;
      set.points.material.opacity = (set.count === 42 ? 0.22 : 0.32) * (0.84 + Math.sin(time * 0.8) * 0.16);
    }
  }
  return { update, sets };
}

function addLampGlow(scene, lamps, tex) {
  const glowMat = new THREE.SpriteMaterial({
    map: tex, color: '#ffc27a', transparent: true, opacity: 0.42,
    blending: THREE.AdditiveBlending, depthWrite: false, depthTest: true,
    toneMapped: false, fog: false,
  });
  for (const lamp of lamps) {
    lamp.updateMatrixWorld(true);
    let globe = null;
    lamp.traverse((o) => {
      if (globe) return;
      if (o.isMesh && o.material && o.material.isMeshBasicMaterial) {
        const hex = o.material.color.getHexString();
        if (hex === 'fff0b4') globe = o;
      }
    });
    if (!globe) continue;
    const p = new V3();
    globe.getWorldPosition(p);
    const sprite = new THREE.Sprite(glowMat);
    sprite.position.copy(p);
    sprite.scale.set(2.7, 2.7, 1);
    sprite.userData.noMerge = true;
    scene.add(sprite);
  }
}

/* ------------------------------------------------------------------ */
/*  Assemble                                                           */
/* ------------------------------------------------------------------ */

export function createAmbient(scene, props, colliders, opts = {}) {
  const low = Boolean(opts.lowQuality);
  const glowTex = T.makeGlowTexture();
  if (props.furniture && props.furniture.lamps) addLampGlow(scene, props.furniture.lamps, glowTex);

  // Street-side parking bays: retro cruisers in the city's sunset palette.
  const cars = [
    { x: 56.0, z: 8.95, color: '#f3dcc0', roof: '#f7ead6', stripe: '#24b8b1', style: 'surf', board: '#ffd45a', rot: 1 },
    { x: 36.4, z: 8.95, color: '#ff8d78', roof: '#fff0dc', stripe: '#fff0dc', style: 'surf', board: '#63d4cb', rot: -1 },
    { x: 20.2, z: 8.95, color: '#68cfc0', roof: '#f8e9d2', stripe: '#fff2dc', style: 'coupe', rot: 1 },
    { x: -8.5, z: 8.95, color: '#ffd461', roof: '#fff0cf', stripe: '#f26e5e', style: 'coupe', rot: -1 },
    { x: -64.4, z: 8.95, color: '#2fbab6', roof: '#fff0d8', stripe: '#ff8d6e', style: 'van', rot: 1 },
    { x: -112.2, z: 8.95, color: '#f29cba', roof: '#fff0dd', stripe: '#fff2dc', style: 'coupe', rot: 1 },
  ];
  for (const spec of cars) {
    if (low && spec.x !== 56 && spec.x !== 36.4) continue;
    const car = createCar({ ...spec });
    car.position.set(spec.x, groundHeight(spec.x, spec.z) + 0.004, spec.z);
    car.rotation.y = (PI / 2) * spec.rot;
    scene.add(car);
    const half = spec.style === 'van' ? 2.72 : 2.38;
    colliders.push({ minX: spec.x - half, maxX: spec.x + half, minZ: spec.z - 1.05, maxZ: spec.z + 1.05, tag: 'parkedCar', noLOS: true });
  }

  // Krill's pavement cafe: two striped parasols right before the first lift.
  createCafeTable(scene, colliders, 75.3, 10.25, 1.2);
  if (!low) createCafeTable(scene, colliders, 78.25, 10.3, 3.7);

  // Planters along the south sidewalk, tucked against the shop windows.
  const planterXs = [61.9, 42.8, 26.4, 5.8, -18.5, -49.5, -75.0, -101.0, -139.0];
  planterXs.forEach((x, i) => {
    if (low && i % 2 === 1) return;
    createPlanter(scene, x, 12.25, i);
  });

  // A few boards leaning outside the surf and souvenir shops.
  createSurfboard(scene, 57.7, 12.32, '#ff796b', '#fff1d8', 0.11);
  createSurfboard(scene, 58.5, 12.2, '#25b7b1', '#ffe17c', 0.2);
  createSurfboard(scene, 155.8, 12.28, '#ffd15b', '#ff7a69', 0.13);
  createSurfboard(scene, -17.2, 12.26, '#8e6bd1', '#fff0dc', 0.18);

  const bokeh = makeBokeh(scene);
  if (low) bokeh.sets.forEach((s) => (s.points.visible = false));

  function update(dt, time) {
    bokeh.update(time);
  }

  return { update, bokeh, cars };
}
