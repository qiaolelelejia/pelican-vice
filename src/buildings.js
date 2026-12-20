import * as THREE from 'three';
import * as T from './textures.js';
import { M, addBox, addSphere, addCylinder, addTube } from './actors.js';

const PI = Math.PI;
const V3 = THREE.Vector3;
const { mulberry32, shade, makeSignTexture, makeVerticalSignTexture } = T;

const glassDark = new THREE.MeshStandardMaterial({
  color: '#245a73',
  roughness: 0.16,
  metalness: 0.55,
  emissive: '#0b3348',
  emissiveIntensity: 0.5,
});
const glassWarm = new THREE.MeshStandardMaterial({
  color: '#ffd88e',
  roughness: 0.3,
  metalness: 0.15,
  emissive: '#ffab44',
  emissiveIntensity: 0.95,
});
const glassShop = new THREE.MeshStandardMaterial({
  color: '#ffd083',
  roughness: 0.26,
  metalness: 0.2,
  emissive: '#ff9e35',
  emissiveIntensity: 0.85,
});
const basic = (color) => new THREE.MeshBasicMaterial({ color, toneMapped: false });

const SOUTH_SPECS = [
  {
    x: 157.5, zFront: 12.8, w: 27, d: 23, h: 11.6, style: 'surf',
    name: 'CORAL & CO.', sub: 'SURF · SKATE · SUNSCREEN',
    facade: '#77cdbb', trim: '#fff0d1', accent: '#ff7b60', baseColor: '#3f9e9b',
    signBg: '#123e4d', signFg: '#fff2d8', signAccent: '#ffd158', signBorder: '#ffd158',
    signW: 10.6, signY: 4.08, sfW: 11.5,
  },
  {
    x: 112.5, zFront: 12.8, w: 28, d: 28, h: 22.8, style: 'hotel',
    name: 'TIKI TIDES', sub: 'HOTEL · POOL · PINA COLADAS',
    facade: '#ffd8a7', trim: '#fff0d1', accent: '#21b3ad', baseColor: '#e1a272',
    signBg: '#12354a', signFg: '#ffe17a', signAccent: '#ff9870', signBorder: '#ffe17a',
    vTitle: 'TIKI', signTitle: 'TIKI TIDES', roofSub: 'HOTEL · POOL · PINA COLADAS',
    signW: 9.4, sfW: 10.5, balconies: 3, tower: true, roofColor: '#b76760',
  },
  {
    x: 58.4, zFront: 12.8, w: 10.8, d: 18, h: 9.6, style: 'postcard',
    name: 'PELICAN POST', sub: 'POSTCARDS & BAD IDEAS',
    facade: '#ffe18d', trim: '#fff3d8', accent: '#16a6a5', baseColor: '#e0ac58',
    signBg: '#178f95', signFg: '#fff2d2', signAccent: '#ffe274', signBorder: '#fff2d2',
    signW: 9.1, sfW: 7.0,
  },
  {
    x: 73.4, zFront: 12.8, w: 16.4, d: 22, h: 13.3, style: 'diner',
    name: "KRILL'S", sub: 'BURGERS · SHAKES · SUNRISE',
    facade: '#ff7368', trim: '#fff2dd', accent: '#1ab1ac', baseColor: '#b7454e',
    signBg: '#13243e', signFg: '#fff0c2', signAccent: '#ffcf56', signBorder: '#fff0c2',
    signW: 10.7, sfW: 11.5, roofColor: '#7f3943',
  },
  {
    x: 14.1, zFront: 12.8, w: 11.5, d: 20, h: 15.8, style: 'cinema',
    name: 'SALTWATER', sub: 'CINEMA · 2 SCREENS',
    facade: '#f4e6c8', trim: '#b53b43', accent: '#f0ba47', baseColor: '#a85048',
    signBg: '#75243a', signFg: '#ffe7ae', signAccent: '#ffcf56', signBorder: '#ffcf56',
    signW: 8.7, sfW: 7.6, vTitle: 'CINEMA', roofColor: '#5f2a35', awning: false,
  },
  {
    x: 28.6, zFront: 12.8, w: 16.6, d: 24, h: 14.4, style: 'arcade',
    name: 'FLAMINGO ARCADE', signTitle: 'FLAMINGO', sub: 'ARCADE · PLAY · WIN · REPEAT',
    facade: '#302155', trim: '#ff8dca', accent: '#46e0e2', baseColor: '#1c133a',
    signBg: '#170d35', signFg: '#ffa5dc', signAccent: '#67f4e9', signBorder: '#ff8dca',
    signW: 11.6, sfW: 10.5, roofColor: '#20163f', awning: false,
  },
  {
    x: -16.5, zFront: 12.8, w: 16.1, d: 32, h: 11.4, style: 'shop',
    name: 'TIDE & TAN', sub: 'SUNNIES · SANDALS · SOUVENIRS',
    facade: '#ffcab6', trim: '#fff1da', accent: '#21b3ad', baseColor: '#e69586',
    signBg: '#fff0d4', signFg: '#143b5e', signAccent: '#e45d61', signBorder: '#e45d61',
    signW: 10.2, sfW: 10.2, roofColor: '#b96e65',
  },
  {
    x: -29, zFront: 26, w: 21, d: 20, h: 13.6, style: 'pawn',
    name: "BIG TUNA'S", sub: 'PAWN & PEDALS · WE BUY HOT',
    facade: '#16949d', trim: '#ffd76b', accent: '#ffcd4e', baseColor: '#0d5968',
    signBg: '#102941', signFg: '#ffe46e', signAccent: '#75efe3', signBorder: '#ffe46e',
    signW: 13.4, signH: 2.4, signY: 4.25, signTexW: 1400, signTexH: 256, signFontSize: 126, sfW: 8.5,
    upperStart: 8.35, roofColor: '#0e3f52', awning: false, warmWindows: 1,
  },
  {
    x: -74.9, zFront: 12.8, w: 12.2, d: 19, h: 10.2, style: 'creamery',
    name: 'GULLIBLE CREAMERY', signTitle: 'GULLIBLE', sub: 'CREAMERY · 32 FLAVORS · 0 REGRETS',
    facade: '#9fe4d3', trim: '#fff0d6', accent: '#ff8da6', baseColor: '#61bba9',
    signBg: '#ff8fab', signFg: '#fff8e7', signAccent: '#173958', signBorder: '#fff8e7',
    signW: 10.4, sfW: 8.6, roofColor: '#cc6b8c',
  },
  {
    x: -59.8, zFront: 12.8, w: 12.8, d: 24, h: 13.3, style: 'tattoo',
    name: 'SHELL SHOCK', sub: 'TATTOO · NO CRYBABIES',
    facade: '#243857', trim: '#ff8e75', accent: '#56ded5', baseColor: '#14233d',
    signBg: '#11233c', signFg: '#ffa089', signAccent: '#6ce8dd', signBorder: '#ff8e75',
    signW: 10.4, sfW: 8.6, roofColor: '#17223a', awning: false,
  },
  {
    x: -112.5, zFront: 12.8, w: 28, d: 28, h: 25.8, style: 'hotel',
    name: 'HOTEL MIRAMAR', sub: 'OCEANFRONT · COCKTAILS',
    facade: '#ffb7b2', trim: '#fff1d9', accent: '#1ba9af', baseColor: '#df7f86',
    signBg: '#15344e', signFg: '#fff4de', signAccent: '#ffce5d', signBorder: '#ffce5d',
    vTitle: 'MIRAMAR', signTitle: 'HOTEL MIRAMAR', roofSub: 'OCEANFRONT · COCKTAILS · 1927',
    signW: 9.0, sfW: 10.5, balconies: 4, tower: true, roofColor: '#8d4c62',
  },
  {
    x: -157.5, zFront: 12.8, w: 27, d: 28, h: 28.2, style: 'bank',
    name: 'BEACON BANK', sub: 'VICE BAY · EST. 1926',
    facade: '#eadfc7', trim: '#fff3dc', accent: '#1d9b9e', baseColor: '#a99983',
    signBg: '#143b53', signFg: '#ffe8b0', signAccent: '#ffce61', signBorder: '#ffce61',
    signW: 10.4, signY: 5.75, sfW: 11.2, upperStart: 7.5, roofColor: '#7b898c', awning: false,
  },
];

const BACK_SPECS = [
  {
    x: -112, w: 25, d: 17, h: 12.4, style: 'storage', facing: 'north',
    name: 'SAND DOLLAR STORAGE', sub: 'UNITS FROM $19 · BRING A BOAT',
    facade: '#f0d5a8', trim: '#fff0d7', accent: '#1b9a98', baseColor: '#bf9e70',
    signBg: '#173b52', signFg: '#ffe8b1', signAccent: '#50ddd1', signBorder: '#ffe8b1',
    signW: 10.8, roofColor: '#a98260',
  },
  {
    x: -68, w: 26, d: 16, h: 9.5, style: 'industrial', facing: 'north',
    name: "KRILL'S KOLD BREW", sub: 'COLD COFFEE · WARM BEER',
    facade: '#c97d60', trim: '#ffefd7', accent: '#1fa7a5', baseColor: '#8b5043',
    signBg: '#15263e', signFg: '#ffd980', signAccent: '#ffb25d', signBorder: '#ffbc65',
    signW: 10.4, roofColor: '#7f4d44',
  },
  {
    x: -22, w: 23, d: 18, h: 11.6, style: 'industrial', facing: 'north',
    name: 'VICE VOLT ELECTRIC', sub: 'LIGHTS · WIRES · QUESTIONABLE ADVICE',
    facade: '#7ccfc3', trim: '#fff1d9', accent: '#ffd15a', baseColor: '#3d9b98',
    signBg: '#17384f', signFg: '#fff0c4', signAccent: '#ffe068', signBorder: '#ffe068',
    signW: 10.2, roofColor: '#356f7b',
  },
  {
    x: 16, w: 23, d: 16, h: 13.6, style: 'motel', facing: 'north',
    name: 'BAY BREEZE LAUNDRY', sub: 'WASH · FOLD · FORGET YOUR TROUBLES',
    facade: '#f3b8c8', trim: '#fff1dd', accent: '#24aba8', baseColor: '#c782a2',
    signBg: '#1e4262', signFg: '#fff1dc', signAccent: '#ffdc72', signBorder: '#ffdc72',
    signW: 9.4, roofColor: '#a56182', balconies: 2,
  },
  {
    x: 68, w: 26, d: 17, h: 11.8, style: 'shop', facing: 'north',
    name: 'PARROT & PINE', sub: 'PLANTS · RECORDS · GOOD VIBES',
    facade: '#f6d18c', trim: '#fff0d2', accent: '#1b9d99', baseColor: '#c59a5d',
    signBg: '#144750', signFg: '#fff1d2', signAccent: '#ffcc5b', signBorder: '#ffcc5b',
    signW: 9.6, roofColor: '#a27a4c',
  },
  {
    x: 112, w: 25, d: 18, h: 16.2, style: 'factory', facing: 'north',
    name: "GULL'S GYM", sub: 'LIFT HEAVY · FLY HIGH',
    facade: '#fb9f7f', trim: '#ffefd9', accent: '#1fa7a5', baseColor: '#bd6a58',
    signBg: '#172d4a', signFg: '#ffecbc', signAccent: '#5ee5da', signBorder: '#5ee5da',
    signW: 9.2, roofColor: '#87483e',
  },
];

export const BUILDING_SPECS = [...SOUTH_SPECS.map((s) => ({ ...s, facing: 'south', z: s.zFront + s.d / 2 })), ...BACK_SPECS.map((s) => ({ ...s, zFront: 73.5, z: 73.5 - s.d / 2 }))];

function instancedBoxes(parent, items, material) {
  if (!items.length) return null;
  const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), material, items.length);
  const dummy = new THREE.Object3D();
  items.forEach((it, i) => {
    dummy.position.set(it.x, it.y, it.z);
    dummy.rotation.set(0, it.ry || 0, 0);
    dummy.scale.set(it.sx, it.sy, it.sz);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  });
  mesh.instanceMatrix.needsUpdate = true;
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  parent.add(mesh);
  return mesh;
}

function addSignPlane(parent, tex, width, height, x, y, z, opts = {}) {
  const geo = new THREE.PlaneGeometry(width, height);
  const mat = new THREE.MeshBasicMaterial({
    map: tex,
    toneMapped: false,
    transparent: Boolean(opts.transparent),
    side: opts.doubleSide ? THREE.DoubleSide : THREE.FrontSide,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  mesh.rotation.y = PI;
  parent.add(mesh);
  return mesh;
}

function makeFlag(colorA, colorB, stripe = false) {
  const g = new THREE.Group();
  let mat;
  if (stripe) {
    mat = new THREE.MeshStandardMaterial({ map: T.makeStripeTexture(colorA, colorB, 5), roughness: 0.8, side: THREE.DoubleSide });
  } else {
    mat = new THREE.MeshStandardMaterial({ color: colorA, roughness: 0.8, side: THREE.DoubleSide });
  }
  const geo = new THREE.PlaneGeometry(1.5, 0.9, 8, 2);
  const flag = new THREE.Mesh(geo, mat);
  flag.position.set(0.78, 0, 0);
  g.add(flag);
  g.userData.flag = flag;
  return g;
}

function buildStorefront(root, spec, trimMat, accentMat) {
  const { w, d, h, style } = spec;
  const frontZ = -d / 2;
  const sfShift = spec.sfShift ?? 0;
  if (style === 'pawn') {
    // Roll-up garage bay glowing from inside
    const gW = 6.7;
    addBox(root, new V3(gW + 0.55, 3.55, 0.28), M(spec.trim, { rough: 0.6 }), new V3(sfShift, 1.8, frontZ - 0.08));
    const shutterTex = T.makeStripeTexture('#263348', '#3f526b', 12);
    const inner = new THREE.MeshStandardMaterial({ color: '#ffd276', roughness: 0.5, emissive: '#ef9b33', emissiveIntensity: 0.5 });
    addBox(root, new V3(gW, 2.95, 0.16), inner, new V3(sfShift, 1.75, frontZ - 0.23));
    const shutter = new THREE.Mesh(new THREE.BoxGeometry(gW, 0.5, 0.2), new THREE.MeshStandardMaterial({ map: shutterTex, roughness: 0.55, metalness: 0.4 }));
    shutter.position.set(sfShift, 3.25, frontZ - 0.28);
    root.add(shutter);
    for (let i = 0; i < 4; i++) addBox(root, new V3(gW, 0.045, 0.08), M('#ffcf54', { rough: 0.6 }), new V3(sfShift, 1.0 + i * 0.7, frontZ - 0.33), null, false);
    // hazard strips
    for (let s = -1; s <= 1; s += 2) {
      addBox(root, new V3(0.25, 3.3, 0.12), M('#ffd452', { rough: 0.6, emissive: '#ffcc44', emissiveIntensity: 0.18 }), new V3(sfShift + s * (gW / 2 + 0.38), 1.85, frontZ - 0.27), null, false);
    }
    // door + crates
    addBox(root, new V3(1.15, 2.45, 0.14), M('#19374d', { rough: 0.55 }), new V3(-w / 2 + 2.2, 1.55, frontZ - 0.1));
    addBox(root, new V3(0.7, 1.0, 0.08), M('#ffd17a', { rough: 0.3, emissive: '#ffb244', emissiveIntensity: 0.45 }), new V3(-w / 2 + 2.2, 2.1, frontZ - 0.19), null, false);
    addSphere(root, 0.06, M('#ffd45a', { rough: 0.25, metal: 0.7 }), new V3(-w / 2 + 1.76, 1.52, frontZ - 0.2), null, 10, false);
    // crates by the bay
    const crateMat = M('#b57948', { rough: 0.9 });
    addBox(root, new V3(0.85, 0.85, 0.85), crateMat, new V3(w / 2 - 2.2, 0.55, frontZ - 0.65), new V3(0, 0.22, 0), true);
    addBox(root, new V3(0.68, 0.68, 0.68), M('#d79b63', { rough: 0.9 }), new V3(w / 2 - 2.0, 1.27, frontZ - 0.63), new V3(0, -0.18, 0), true);
    // a yellow awning frame
    const awnTex = T.makeStripeTexture(spec.accent, spec.trim, 11);
    const awnMat = new THREE.MeshStandardMaterial({ map: awnTex, roughness: 0.82 });
    addBox(root, new V3(gW + 0.5, 0.1, 1.5), awnMat, new V3(sfShift, 3.62, frontZ - 0.8), new V3(0.22, 0, 0));
    addBox(root, new V3(gW + 0.5, 0.28, 0.05), awnMat, new V3(sfShift, 3.38, frontZ - 1.52), null, false);
    return;
  }
  if (style === 'bank') {
    // Monumental entrance: columns, steps, bronze doors
    const doorMat = new THREE.MeshStandardMaterial({ color: '#8c5e2b', roughness: 0.3, metalness: 0.65, emissive: '#4d2b0c', emissiveIntensity: 0.25 });
    addBox(root, new V3(3.0, 3.75, 0.2), doorMat, new V3(0, 2.18, frontZ - 0.12));
    addBox(root, new V3(0.08, 3.6, 0.08), M('#ffd15a', { rough: 0.3, metal: 0.7 }), new V3(0, 2.18, frontZ - 0.25), null, false);
    for (let s = -1; s <= 1; s += 2) {
      addBox(root, new V3(1.06, 1.45, 0.07), glassWarm, new V3(s * 0.64, 2.75, frontZ - 0.24), null, false);
      addBox(root, new V3(2.25, 2.65, 0.12), glassWarm, new V3(s * 5.15, 2.05, frontZ - 0.11));
      addBox(root, new V3(2.45, 0.16, 0.26), trimMat, new V3(s * 5.15, 3.43, frontZ - 0.15));
      addBox(root, new V3(0.1, 2.8, 0.2), trimMat, new V3(s * 5.15, 2.05, frontZ - 0.16), null, false);
    }
    for (let i = 0; i < 4; i++) {
      const x = -3.55 + i * 2.36;
      addCylinder(root, new V3(x, 0.45, frontZ - 1.1), new V3(x, 4.42, frontZ - 1.1), 0.42, trimMat, 18);
      addBox(root, new V3(1.15, 0.26, 1.15), trimMat, new V3(x, 0.52, frontZ - 1.1));
      addBox(root, new V3(1.18, 0.24, 1.18), M('#fff3d8', { rough: 0.65 }), new V3(x, 4.45, frontZ - 1.1));
      addBox(root, new V3(0.92, 0.16, 0.92), M('#d5b36c', { rough: 0.5, metal: 0.25 }), new V3(x, 4.62, frontZ - 1.1));
    }
    addBox(root, new V3(10.8, 0.55, 1.35), trimMat, new V3(0, 4.85, frontZ - 1.0));
    addBox(root, new V3(11.5, 0.22, 1.7), M('#d1b274', { rough: 0.55, metal: 0.25 }), new V3(0, 5.2, frontZ - 1.0));
    // Steps
    for (let i = 0; i < 3; i++) {
      addBox(root, new V3(13.2 - i * 0.0, 0.18, 2.5 - i * 0.45), M('#d9ccb5', { rough: 0.88 }), new V3(0, 0.17 + i * 0.16, frontZ - 1.2 - i * 0.16));
    }
    // red carpet
    addBox(root, new V3(2.4, 0.035, 3.0), M('#a83444', { rough: 0.9 }), new V3(0, 0.68, frontZ - 1.6), null, false);
    return;
  }
  // Generic storefront
  const sfW = spec.sfW ?? Math.min(w - 3.0, 10.5);
  const doorW = 1.08;
  const gap = 0.32;
  const glassW = sfW - doorW - gap;
  const startX = sfShift - sfW / 2;
  const glassX = startX + glassW / 2;
  const doorX = startX + glassW + gap + doorW / 2;
  const shopMat = style === 'arcade' ? new THREE.MeshStandardMaterial({ color: '#3a215b', roughness: 0.25, metalness: 0.3, emissive: '#7f2f89', emissiveIntensity: 0.5 }) : glassShop;
  addBox(root, new V3(glassW, 2.6, 0.14), shopMat, new V3(glassX, 2.05, frontZ - 0.065));
  addBox(root, new V3(glassW + 0.35, 0.3, 0.32), trimMat, new V3(glassX, 0.7, frontZ - 0.1));
  addBox(root, new V3(glassW + 0.22, 0.2, 0.3), trimMat, new V3(glassX, 3.4, frontZ - 0.1));
  const frameMat = style === 'cinema' ? M('#7d273a', { rough: 0.5 }) : M(shade(spec.baseColor || '#1b3040', -20), { rough: 0.55 });
  for (let i = 0; i <= 4; i++) {
    addBox(root, new V3(0.085, 2.68, 0.2), frameMat, new V3(glassX - glassW / 2 + (glassW * i) / 4, 2.05, frontZ - 0.16), null, false);
  }
  // subtle display silhouettes inside the warm glass
  const shelfMat = M(style === 'arcade' ? '#ff6fbf' : '#9a531c', { rough: 0.55, emissive: style === 'arcade' ? '#8c236d' : '#6a320a', emissiveIntensity: 0.35 });
  for (let i = 0; i < 4; i++) {
    const sx = glassX - glassW / 2 + 0.65 + (i * (glassW - 1.3)) / 3;
    addBox(root, new V3(0.38, 0.72 + (i % 2) * 0.32, 0.07), shelfMat, new V3(sx, 1.52 + (i % 2) * 0.1, frontZ - 0.18), null, false);
    addSphere(root, 0.13, shelfMat, new V3(sx, 2.36 + (i % 2) * 0.2, frontZ - 0.19), { x: 1, y: 0.8, z: 0.3 }, 8, false);
  }
  // Door
  addBox(root, new V3(doorW + 0.22, 2.78, 0.2), trimMat, new V3(doorX, 2.0, frontZ - 0.08));
  addBox(root, new V3(doorW, 2.52, 0.14), M(spec.doorColor || spec.accent, { rough: 0.46, metal: 0.14 }), new V3(doorX, 1.9, frontZ - 0.16));
  addBox(root, new V3(doorW * 0.62, 1.2, 0.04), glassDark, new V3(doorX, 2.35, frontZ - 0.245), null, false);
  addSphere(root, 0.06, M('#ffd35a', { rough: 0.25, metal: 0.75 }), new V3(doorX + doorW * 0.3, 1.8, frontZ - 0.27), { x: 0.7, y: 0.7, z: 1 }, 10, false);
  // Awning
  if (spec.awning !== false) {
    const awnTex = T.makeStripeTexture(spec.accent, '#fff2da', 11);
    const awnMat = new THREE.MeshStandardMaterial({ map: awnTex, roughness: 0.86 });
    const awnW = Math.min(sfW + 0.75, w - 1.3);
    addBox(root, new V3(awnW, 0.1, 1.65), awnMat, new V3(sfShift, 3.25, frontZ - 0.78), new V3(0.22, 0, 0));
    addBox(root, new V3(awnW, 0.24, 0.05), awnMat, new V3(sfShift, 3.02, frontZ - 1.59), null, false);
    addBox(root, new V3(awnW + 0.1, 0.06, 0.75), awnMat, new V3(sfShift, 3.38, frontZ - 0.37), new V3(-0.8, 0, 0), false);
  }
}

function buildRoofStyle(root, spec, materials, rng) {
  const { w, d, h, style } = spec;
  const { facadeMat, trimMat, accentMat, roofMat } = materials;
  const frontZ = -d / 2;
  if (style === 'hotel') {
    // Art-deco stepped crown and a rounded corner rotunda
    addBox(root, new V3(w * 0.4, 4.2, d * 0.42), facadeMat, new V3(0, h + 2.2, d * 0.06));
    addBox(root, new V3(w * 0.46, 0.28, d * 0.48), trimMat, new V3(0, h + 4.35, d * 0.06));
    addBox(root, new V3(w * 0.25, 1.9, d * 0.28), trimMat, new V3(0, h + 5.4, d * 0.06));
    for (let i = -2; i <= 2; i++) {
      addBox(root, new V3(0.3, 4.0, 0.22), accentMat, new V3(i * w * 0.075, h + 2.4, d * 0.06 - d * 0.21 - 0.06), null, false);
    }
    for (let i = 0; i < 3; i++) {
      addBox(root, new V3(w * 0.08, 0.32, 0.28), glassWarm, new V3(-w * 0.12 + i * w * 0.12, h + 2.1, d * 0.06 - d * 0.21 - 0.12), null, false);
    }
    addCylinder(root, new V3(0, h + 6.2, d * 0.06), new V3(0, h + 9.0, d * 0.06), 0.09, trimMat, 8);
    addSphere(root, 0.25, M('#ffd25d', { rough: 0.25, metal: 0.75 }), new V3(0, h + 9.05, d * 0.06), null, 12, false);
    // Rounded corner rotunda
    const cx = w / 2 - 2.1;
    const cz = frontZ + 2.1;
    const rot = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.3, h - 1.2, 22), accentMat);
    rot.position.set(cx, (h - 1.2) / 2 + 0.2, cz);
    rot.castShadow = true;
    root.add(rot);
    for (let yy = 5.1; yy < h - 2; yy += 2.85) {
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(2.42, 2.42, 0.22, 22), trimMat);
      ring.position.set(cx, yy, cz);
      root.add(ring);
      for (let k = -1; k <= 1; k++) {
        const a = -PI / 2 + k * 0.55;
        const win = addBox(root, new V3(0.85, 1.45, 0.08), rng() < 0.42 ? glassWarm : glassDark, new V3(cx + Math.cos(a) * 2.27, yy + 1.1, cz + Math.sin(a) * 2.27 + 0.02), new V3(0, -(a + PI / 2) * 0.7, 0), false);
        win.castShadow = false;
      }
    }
    const cap = new THREE.Mesh(new THREE.ConeGeometry(2.55, 2.5, 22), trimMat);
    cap.position.set(cx, h + 1.65, cz);
    cap.castShadow = true;
    root.add(cap);
    addSphere(root, 0.26, M('#ffd25d', { rough: 0.25, metal: 0.75 }), new V3(cx, h + 3.05, cz), null, 12, false);
    // Rooftop neon sign, high above the crown
    const tex = makeSignTexture({
      title: spec.signTitle || spec.name,
      sub: spec.roofSub || spec.sub,
      bg: spec.signBg,
      fg: spec.signFg,
      accent: spec.signAccent,
      border: spec.signBorder,
      width: 1200,
      height: 300,
      fontSize: 112,
      subSize: 34,
      radius: 26,
    });
    const rw = Math.min(w * 0.7, 10.5);
    const rh = rw * 0.25;
    const signY = h + 6.95;
    addBox(root, new V3(rw + 0.28, rh + 0.22, 0.18), M(spec.signBg, { rough: 0.6 }), new V3(0, signY, frontZ + 0.9));
    addSignPlane(root, tex, rw, rh, 0, signY, frontZ + 0.79);
    for (let s = -1; s <= 1; s += 2) {
      addCylinder(root, new V3(s * rw * 0.36, h + 4.4, frontZ + 0.9), new V3(s * rw * 0.36, signY - rh * 0.4, frontZ + 0.9), 0.07, trimMat, 8);
    }
    // Vertical neon blade sign
    if (spec.vTitle) {
      const vTex = makeVerticalSignTexture(spec.vTitle, { bg: spec.signBg, fg: spec.signFg, accent: spec.signAccent, border: spec.signFg, width: 200, height: 740 });
      const vx = -w / 2 + 1.45;
      const vy = h + 1.25;
      addBox(root, new V3(1.95, 6.35, 0.3), M(spec.signBg, { rough: 0.55 }), new V3(vx, vy, frontZ - 0.04));
      addBox(root, new V3(2.18, 6.6, 0.14), accentMat, new V3(vx, vy, frontZ + 0.1));
      addSignPlane(root, vTex, 1.68, 6.0, vx, vy, frontZ - 0.21);
    }
    // Balconies
    const floors = spec.balconies || 0;
    for (let f = 0; f < floors; f++) {
      const by = 5.3 + f * 2.85;
      for (let c = -1; c <= 1; c++) {
        if (c === 0 && f % 2 === 1) continue;
        const bx = c * 3.1;
        addBox(root, new V3(2.65, 0.13, 0.98), trimMat, new V3(bx, by - 1.06, frontZ - 0.52));
        addBox(root, new V3(2.65, 0.58, 0.07), M('#78d9cf', { rough: 0.2, metal: 0.2, transparent: true, opacity: 0.58 }), new V3(bx, by - 0.72, frontZ - 1.0), null, false);
        addBox(root, new V3(2.65, 0.06, 0.11), trimMat, new V3(bx, by - 0.43, frontZ - 1.0), null, false);
        addCylinder(root, new V3(bx - 1.25, by - 1.03, frontZ - 0.98), new V3(bx + 1.25, by - 1.03, frontZ - 0.98), 0.045, accentMat, 6, false);
      }
    }
    // Flags on the corners
    const cols = [
      [spec.accent, '#fff4dd'],
      ['#ffce5a', spec.accent],
    ];
    for (let s = -1; s <= 1; s += 2) {
      const px = s * (w / 2 - 1.5);
      addCylinder(root, new V3(px, h, frontZ + 1.5), new V3(px, h + 4.0, frontZ + 1.5), 0.055, M('#f7f0e2', { rough: 0.45, metal: 0.4 }), 8, false);
      const flag = makeFlag(cols[s < 0 ? 0 : 1][0], cols[s < 0 ? 0 : 1][1], true);
      flag.position.set(px, h + 3.55, frontZ + 1.5);
      flag.rotation.y = s > 0 ? 0.25 : PI - 0.25;
      root.add(flag);
    }
    return;
  }
  if (style === 'diner') {
    const tex = makeSignTexture({
      title: spec.name,
      sub: spec.sub,
      bg: spec.signBg,
      fg: spec.signFg,
      accent: spec.signAccent,
      border: spec.signBorder,
      width: 1200,
      height: 300,
      fontSize: 138,
      subSize: 36,
      radius: 24,
    });
    const sw = w * 0.68;
    const sh = sw * 0.25;
    const sx = w * 0.1;
    const sy = h + 2.15;
    addBox(root, new V3(sw + 0.3, sh + 0.24, 0.2), M(spec.signBg, { rough: 0.55 }), new V3(sx, sy, frontZ + 1.3));
    addSignPlane(root, tex, sw, sh, sx, sy, frontZ + 1.18);
    for (let s = -1; s <= 1; s += 2) addCylinder(root, new V3(sx + s * sw * 0.34, h, frontZ + 1.3), new V3(sx + s * sw * 0.34, sy - 0.15, frontZ + 1.3), 0.075, trimMat, 8);
    // oversized donut
    const dx = -w * 0.31;
    const dy = h + 2.0;
    const dz = frontZ + 1.7;
    const base = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.55, 14, 32), M('#d49454', { rough: 0.72 }));
    base.rotation.y = 0.12;
    base.position.set(dx, dy, dz);
    base.castShadow = true;
    root.add(base);
    const glaze = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.43, 12, 32), M('#ff89aa', { rough: 0.42, emissive: '#a83b65', emissiveIntensity: 0.1 }));
    glaze.rotation.y = 0.12;
    glaze.position.set(dx, dy, dz - 0.18);
    root.add(glaze);
    const sprinkleCols = ['#fff1b8', '#68dfe0', '#ffd055', '#ffffff'];
    for (let i = 0; i < 16; i++) {
      const a = i * 2.1;
      const rr = 1.25 + Math.cos(a * 1.7) * 0.24;
      const sp = addBox(root, new V3(0.25, 0.06, 0.064), M(sprinkleCols[i % sprinkleCols.length], { rough: 0.55 }), new V3(dx + Math.cos(a) * rr, dy + Math.sin(a) * rr, dz - 0.62), new V3(0, 0, a), false);
      sp.castShadow = false;
    }
    addCylinder(root, new V3(dx, h, dz), new V3(dx, dy - 1.4, dz), 0.12, trimMat, 8);
    // roof neon strip + checker band
    addBox(root, new V3(w * 0.9, 0.13, 0.14), basic(spec.signAccent), new V3(0, h - 0.1, frontZ - 0.42), null, false);
    return;
  }
  if (style === 'surf') {
    const sw = 8.9;
    const sh = sw * 0.25;
    const sy = h + 1.25;
    const tex = makeSignTexture({
      title: spec.name,
      sub: spec.sub,
      bg: spec.signBg,
      fg: spec.signFg,
      accent: spec.signAccent,
      border: spec.signBorder,
      width: 1100,
      height: 280,
      fontSize: 128,
      subSize: 34,
      radius: 22,
    });
    addBox(root, new V3(sw + 0.3, sh + 0.24, 0.2), M(spec.signBg, { rough: 0.55 }), new V3(0, sy, frontZ + 1.3));
    addSignPlane(root, tex, sw, sh, 0, sy, frontZ + 1.18);
    for (let s = -1; s <= 1; s += 2) addCylinder(root, new V3(s * sw * 0.34, h, frontZ + 1.3), new V3(s * sw * 0.34, sy - sh * 0.35, frontZ + 1.3), 0.07, trimMat, 8);
    const cols = ['#ffd15a', '#ff8068', '#21b9b2'];
    for (let i = 0; i < 3; i++) {
      const board = new THREE.Mesh(new THREE.CapsuleGeometry(0.23, 2.5, 6, 12), M(cols[i], { rough: 0.36 }));
      board.rotation.z = (i - 1) * 0.36 + 0.22;
      board.rotation.y = 0.2;
      board.position.set(-w * 0.38 + i * 0.68, h + 1.6 + i * 0.28, frontZ + 2.3);
      board.scale.set(1.35, 1, 0.25);
      board.castShadow = true;
      root.add(board);
    }
    // two boards leaning outside
    for (let i = 0; i < 2; i++) {
      const board = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 2.1, 6, 12), M(i ? '#ffcf5a' : '#ff775e', { rough: 0.42 }));
      board.position.set(w * 0.31 + i * 0.7, 1.25, frontZ - 0.55 - i * 0.14);
      board.rotation.z = -0.24 + i * 0.08;
      board.rotation.x = -0.12;
      board.scale.set(1.15, 1, 0.28);
      board.castShadow = true;
      root.add(board);
    }
    return;
  }
  if (style === 'postcard') {
    const pTex = T.makePosterTexture('sun');
    const pw = 6.8;
    const ph = 2.25;
    const py = h + 1.45;
    addBox(root, new V3(pw + 0.42, ph + 0.38, 0.24), trimMat, new V3(0.35, py, frontZ + 1.25), new V3(-0.06, 0, 0));
    const poster = addSignPlane(root, pTex, pw, ph, 0.35, py, frontZ + 1.11);
    poster.rotation.x = -0.03;
    for (let s = -1; s <= 1; s += 2) addCylinder(root, new V3(0.35 + s * pw * 0.32, h, frontZ + 1.25), new V3(0.35 + s * pw * 0.32, py - ph * 0.35, frontZ + 1.25), 0.07, trimMat, 8);
    return;
  }
  if (style === 'cinema') {
    // Golden-age marquee with warm bulbs
    const mw = w - 1.6;
    const mz = frontZ - 1.05;
    addBox(root, new V3(mw, 0.48, 2.1), M('#7c253c', { rough: 0.58 }), new V3(0, 3.43, mz), null, true);
    addBox(root, new V3(mw + 0.18, 0.16, 2.28), M('#ffd063', { rough: 0.35, metal: 0.35 }), new V3(0, 3.7, mz), null, false);
    addBox(root, new V3(mw, 0.5, 0.14), M('#6e1f35', { rough: 0.55 }), new V3(0, 3.43, mz - 1.05), null, false);
    // bulbs
    const bulbMat = new THREE.MeshBasicMaterial({ color: '#ffe58a', toneMapped: false });
    const bulbs = [];
    const cols = Math.floor(mw / 0.55);
    for (let i = 0; i <= cols; i++) {
      const bx = -mw / 2 + (i / cols) * mw;
      bulbs.push({ x: bx, y: 3.43, z: mz - 1.14, sx: 0.115, sy: 0.115, sz: 0.06 });
      if (i > 0 && i < cols) bulbs.push({ x: bx, y: 3.22, z: mz - 0.98, sx: 0.1, sy: 0.065, sz: 0.1 });
    }
    instancedBoxes(root, bulbs, bulbMat);
    const tex = makeSignTexture({
      title: spec.name,
      sub: spec.sub,
      bg: '#7c243b',
      fg: '#ffe4aa',
      accent: '#ffce56',
      border: '#ffce56',
      width: 1024,
      height: 300,
      fontSize: 128,
      subSize: 36,
      radius: 16,
    });
    addSignPlane(root, tex, mw * 0.9, mw * 0.26, 0, 3.44, mz - 1.135);
    // vertical blade
    const vTex = makeVerticalSignTexture(spec.vTitle || 'CINEMA', { bg: spec.signBg, fg: spec.signFg, accent: spec.signAccent, border: spec.signBorder, width: 200, height: 800 });
    const vx = -w / 2 + 1.25;
    const vy = h + 1.35;
    addBox(root, new V3(1.85, 6.4, 0.28), M(spec.signBg, { rough: 0.55 }), new V3(vx, vy, frontZ + 0.15));
    addBox(root, new V3(2.06, 6.62, 0.12), accentMat, new V3(vx, vy, frontZ + 0.3));
    addSignPlane(root, vTex, 1.58, 6.05, vx, vy, frontZ + 0.0);
    // red curtains beside the doors
    const curtainMat = M('#9e263f', { rough: 0.82 });
    for (let s = -1; s <= 1; s += 2) {
      addBox(root, new V3(0.62, 2.75, 0.22), curtainMat, new V3(s * (w / 2 - 1.45), 2.05, frontZ - 0.22));
      addSphere(root, 1, curtainMat, new V3(s * (w / 2 - 1.78), 2.55, frontZ - 0.25), { x: 0.22, y: 0.8, z: 0.14 }, 12, false);
    }
    return;
  }
  if (style === 'arcade') {
    const neonPink = basic('#ff4fae');
    const neonCyan = basic('#46f3ed');
    const neonYellow = basic('#ffe16a');
    // three glowing arches on the roof
    const arch1 = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.16, 8, 36, PI), neonPink);
    arch1.position.set(-0.4, h + 0.3, frontZ + 1.8);
    root.add(arch1);
    const arch2 = new THREE.Mesh(new THREE.TorusGeometry(1.92, 0.13, 8, 32, PI), neonCyan);
    arch2.position.set(-0.4, h + 0.3, frontZ + 1.55);
    root.add(arch2);
    const arch3 = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.09, 8, 28, PI), neonYellow);
    arch3.position.set(-0.4, h + 0.3, frontZ + 1.3);
    root.add(arch3);
    addBox(root, new V3(6.6, 0.24, 0.28), M('#14305e', { rough: 0.6 }), new V3(-0.4, h + 0.25, frontZ + 1.8));
    // neon strips up the facade
    for (let s = -1; s <= 1; s += 2) {
      addBox(root, new V3(0.14, h - 4.5, 0.14), s < 0 ? neonPink : neonCyan, new V3(s * (w / 2 - 0.55), 4.35 + (h - 4.5) / 2, frontZ - 0.18), null, false);
    }
    addBox(root, new V3(w * 0.84, 0.14, 0.14), neonCyan, new V3(0, 4.92, frontZ - 0.2), null, false);
    const tx = 0;
    const ty = h + 2.0;
    const tw = w * 0.7;
    addBox(root, new V3(tw + 0.3, tw * 0.27 + 0.24, 0.2), M('#130b2d', { rough: 0.55 }), new V3(tx, ty, frontZ + 3.0));
    addSignPlane(root, makeSignTexture({
      title: spec.signTitle || spec.name,
      sub: spec.sub,
      bg: spec.signBg,
      fg: spec.signFg,
      accent: spec.signAccent,
      border: spec.signBorder,
      width: 1200,
      height: 300,
      fontSize: 120,
      subSize: 32,
      radius: 20,
    }), tw, tw * 0.25, tx, ty, frontZ + 2.88);
    for (let s = -1; s <= 1; s += 2) addCylinder(root, new V3(tx + s * tw * 0.34, h, frontZ + 3.0), new V3(tx + s * tw * 0.34, ty - 0.2, frontZ + 3.0), 0.07, trimMat, 8);
    return;
  }
  if (style === 'shop') {
    // Giant sunglasses perched on the roof
    const frame = M('#ffd15c', { rough: 0.25, metal: 0.75 });
    const lensMat = new THREE.MeshStandardMaterial({ color: '#183546', roughness: 0.12, metalness: 0.6, side: THREE.DoubleSide, emissive: '#0c2232', emissiveIntensity: 0.4 });
    const gy = h + 1.7;
    const gz = frontZ + 2.0;
    for (let s = -1; s <= 1; s += 2) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.09, 10, 30), frame);
      ring.position.set(0.2 + s * 0.84, gy, gz);
      ring.castShadow = true;
      root.add(ring);
      const lens = new THREE.Mesh(new THREE.CircleGeometry(0.74, 28), lensMat);
      lens.position.set(0.2 + s * 0.84, gy, gz - 0.01);
      root.add(lens);
      addBox(root, new V3(0.1, 0.1, 0.1), frame, new V3(0.2 + s * 1.62, gy + 0.18, gz), null, false);
      addCylinder(root, new V3(0.2 + s * 1.6, gy + 0.15, gz), new V3(0.2 + s * 1.5, gy + 0.3, gz + 1.1), 0.075, frame, 8);
    }
    addTube(root, [new V3(0.2 - 0.18, gy + 0.08, gz), new V3(0.2, gy + 0.22, gz - 0.05), new V3(0.2 + 0.18, gy + 0.08, gz)], 0.085, frame, 10, 8);
    addBox(root, new V3(0.4, 1.2, 0.25), trimMat, new V3(0.2, h + 0.6, gz + 0.1));
    return;
  }
  if (style === 'creamery') {
    const cx = -w * 0.18;
    const cz = frontZ + 2.1;
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.86, 1.85, 18), M('#e0a65e', { rough: 0.85 }));
    cone.rotation.x = PI;
    cone.position.set(cx, h + 1.45, cz);
    cone.castShadow = true;
    root.add(cone);
    const scoopCols = ['#ff8eab', '#9fe7d8', '#fff0b9', '#ff8eab'];
    for (let i = 0; i < 3; i++) {
      const sc = addSphere(root, 0.75 - i * 0.05, M(scoopCols[i], { rough: 0.62, emissive: i === 0 ? '#a33a59' : '#000000', emissiveIntensity: 0.08 }), new V3(cx + (i === 1 ? 0.18 : -0.08), h + 2.55 + i * 0.78, cz + (i === 1 ? -0.06 : 0.03)), { x: 1.02, y: 0.86, z: 1.0 }, 22, true);
      sc.rotation.z = i * 0.5;
    }
    addSphere(root, 0.22, M('#c92f48', { rough: 0.4 }), new V3(cx, h + 4.86, cz), null, 14, true);
    addCylinder(root, new V3(cx, h + 4.92, cz), new V3(cx + 0.2, h + 5.32, cz - 0.06), 0.03, M('#4c7a3d', { rough: 0.75 }), 6, false);
    addBox(root, new V3(0.5, 1.4, 0.3), trimMat, new V3(cx, h + 0.7, cz + 0.2));
    // sprinkle accents on roof
    for (let i = 0; i < 8; i++) {
      addBox(root, new V3(0.26, 0.06, 0.08), M(scoopCols[i % 3], { rough: 0.6 }), new V3(2.2 + (i % 4) * 0.45, h + 0.25, cz - 0.2 - Math.floor(i / 4) * 0.35), new V3(0, i * 0.8, 0), false);
    }
    return;
  }
  if (style === 'tattoo') {
    const n1 = basic('#ff6e91');
    const n2 = basic('#4ce9df');
    const n3 = basic('#ffd35b');
    // neon spiral-like arcs and lightning bolt
    for (let i = 0; i < 3; i++) {
      const arc = new THREE.Mesh(new THREE.TorusGeometry(2.1 - i * 0.45, 0.13, 8, 32, PI * 1.1), i % 2 ? n2 : n1);
      arc.rotation.z = 0.45 + i * 0.6;
      arc.position.set(-w * 0.15, h + 2.25, frontZ + 2.0 + i * 0.05);
      root.add(arc);
    }
    addTube(root, [new V3(1.7, h + 3.5, frontZ + 1.9), new V3(1.3, h + 2.6, frontZ + 1.9), new V3(2.05, h + 2.5, frontZ + 1.9), new V3(1.45, h + 0.9, frontZ + 1.9)], 0.105, n3, 12, 8, false);
    addBox(root, new V3(0.4, 1.6, 0.3), trimMat, new V3(-w * 0.15, h + 0.8, frontZ + 2.15));
    addBox(root, new V3(w * 0.76, 0.13, 0.14), n2, new V3(0, 4.75, frontZ - 0.22), null, false);
    for (let s = -1; s <= 1; s += 2) {
      addBox(root, new V3(0.13, h - 5, 0.14), s < 0 ? n1 : n2, new V3(s * (w / 2 - 0.6), 4.9 + (h - 5.2) / 2, frontZ - 0.2), null, false);
    }
    return;
  }
  if (style === 'bank') {
    // Art-deco tower and gold finial
    addBox(root, new V3(w * 0.42, 4.6, d * 0.46), facadeMat, new V3(0, h + 2.3, 0));
    addBox(root, new V3(w * 0.49, 0.3, d * 0.53), trimMat, new V3(0, h + 4.7, 0));
    addBox(root, new V3(w * 0.28, 3.5, d * 0.32), facadeMat, new V3(0, h + 6.55, 0));
    addBox(root, new V3(w * 0.34, 0.26, d * 0.38), trimMat, new V3(0, h + 8.4, 0));
    addBox(root, new V3(1.25, 6.8, 1.25), accentMat, new V3(0, h + 11.8, 0));
    addBox(root, new V3(1.6, 0.26, 1.6), trimMat, new V3(0, h + 15.3, 0));
    addCylinder(root, new V3(0, h + 15.4, 0), new V3(0, h + 19.0, 0), 0.08, trimMat, 8);
    addSphere(root, 0.3, M('#ffd05a', { rough: 0.22, metal: 0.8 }), new V3(0, h + 19.0, 0), null, 14, false);
    for (let i = -2; i <= 2; i++) {
      addBox(root, new V3(0.24, 4.2, 0.2), accentMat, new V3(i * w * 0.062, h + 2.35, -d * 0.23 - 0.12), null, false);
      addBox(root, new V3(0.5, 2.15, 0.16), glassWarm, new V3(i * w * 0.062, h + 6.5, -d * 0.16 - 0.12), null, false);
    }
    for (let s = -1; s <= 1; s += 2) {
      addCylinder(root, new V3(s * (w * 0.38), h, frontZ + 1.5), new V3(s * (w * 0.38), h + 4.6, frontZ + 1.5), 0.065, M('#fff1d7', { rough: 0.45, metal: 0.4 }), 8, false);
      const flag = makeFlag(s < 0 ? '#1d9fa1' : '#ffd15c', '#fff2db', true);
      flag.position.set(s * (w * 0.38), h + 4.05, frontZ + 1.5);
      flag.rotation.y = s > 0 ? 0.25 : PI - 0.25;
      root.add(flag);
    }
    return;
  }
  // Roof clutter for all other styles
  const units = 2 + Math.floor(rng() * 2);
  for (let i = 0; i < units; i++) {
    const ux = -w * 0.25 + rng() * w * 0.5;
    const uz = frontZ + 3.2 + rng() * Math.max(1, d - 6);
    addBox(root, new V3(1.6, 0.8, 1.4), M('#b9c3c7', { rough: 0.7, metal: 0.25 }), new V3(ux, h + 0.62, uz));
    addBox(root, new V3(1.35, 0.08, 1.15), M('#5a6b78', { rough: 0.5, metal: 0.4 }), new V3(ux, h + 1.04, uz), null, false);
  }
  addCylinder(root, new V3(w * 0.24, h + 0.2, frontZ + 2.8), new V3(w * 0.24, h + 2.8, frontZ + 2.8), 0.08, trimMat, 8);
}

function createBuilding(scene, spec, colliders) {
  const root = new THREE.Group();
  root.position.set(spec.x, 0, spec.z);
  root.rotation.y = spec.facing === 'north' ? PI : 0;
  const w = spec.w;
  const d = spec.d;
  const h = spec.h;
  const frontZ = -d / 2;
  const rng = mulberry32(Math.abs(spec.x * 73 + spec.h * 131 + spec.w * 17) | 0);
  scene.add(root);

  colliders.push({
    minX: spec.x - w / 2,
    maxX: spec.x + w / 2,
    minZ: spec.z - d / 2,
    maxZ: spec.z + d / 2,
    tag: 'building',
  });

  const facadeMat = M(spec.facade, { rough: 0.9, metal: 0.02 });
  const trimMat = M(spec.trim, { rough: 0.78, metal: 0.03 });
  const accentMat = M(spec.accent, { rough: 0.6, metal: 0.08 });
  const baseMat = M(spec.baseColor || shade(spec.facade, -45), { rough: 0.9, metal: 0.02 });
  const roofMat = M(spec.roofColor || '#a89984', { rough: 0.92, metal: 0.02 });
  const darkTrim = M(shade(spec.facade, -75), { rough: 0.75 });

  // Main volume
  addBox(root, new V3(w, h, d), facadeMat, new V3(0, h / 2, 0));
  addBox(root, new V3(w + 0.28, 0.62, d + 0.28), baseMat, new V3(0, 0.31, 0));
  addBox(root, new V3(w + 0.5, 0.32, d + 0.5), trimMat, new V3(0, h + 0.08, 0));
  addBox(root, new V3(w - 0.8, 0.13, d - 0.8), roofMat, new V3(0, h + 0.27, 0));
  addBox(root, new V3(w + 0.94, 0.22, 0.55), accentMat, new V3(0, h - 0.22, frontZ - 0.1));
  // Building shadow-catching side base band
  addBox(root, new V3(w + 0.32, 0.22, d + 0.32), darkTrim, new V3(0, 4.62, 0), null, false);

  // Facade pilasters & Art Deco banding
  const style = spec.style;
  const decoStyles = ['hotel', 'cinema', 'bank', 'diner'];
  if (decoStyles.includes(style)) {
    for (let yy = 7.9; yy < h - 1.2; yy += 5.7) {
      addBox(root, new V3(w + 0.16, 0.16, 0.22), accentMat, new V3(0, yy, frontZ - 0.1), null, false);
    }
    for (let s = -1; s <= 1; s += 2) {
      addBox(root, new V3(0.38, h - 4.9, 0.26), trimMat, new V3(s * (w / 2 - 0.45), 4.9 + (h - 4.9) / 2, frontZ - 0.1), null, false);
    }
  }

  // Storefront
  buildStorefront(root, spec, trimMat, accentMat);

  // Windows (instanced per building)
  const upperStart = spec.upperStart ?? 5.0;
  const avail = h - upperStart - 1.05;
  const floors = Math.max(1, Math.floor(avail / 2.85));
  const y0 = upperStart + (avail - floors * 2.85) / 2 + 1.48;
  const cols = Math.max(2, Math.floor((w - 2.3) / 2.65));
  const spacing = (w - 2.2) / cols;
  const ww = Math.min(1.78, spacing * 0.6);
  const wh = 1.72;
  const darkItems = [];
  const warmItems = [];
  const trimItems = [];
  const warmChance = spec.warmWindows ?? 0.34;
  for (let r = 0; r < floors; r++) {
    const y = y0 + r * 2.85;
    for (let c = 0; c < cols; c++) {
      const x = -w / 2 + 1.1 + spacing * (c + 0.5);
      const warm = rng() < warmChance || (style === 'arcade' && rng() < 0.45);
      (warm ? warmItems : darkItems).push({ x, y, z: frontZ - 0.055, sx: ww, sy: wh, sz: 0.08 });
      trimItems.push({ x, y: y + wh / 2 + 0.065, z: frontZ - 0.08, sx: ww + 0.2, sy: 0.085, sz: 0.15 });
      trimItems.push({ x, y: y - wh / 2 - 0.065, z: frontZ - 0.08, sx: ww + 0.26, sy: 0.08, sz: 0.2 });
      trimItems.push({ x, y, z: frontZ - 0.1, sx: 0.055, sy: wh, sz: 0.08 });
    }
  }
  // Side elevations get windows too, so side streets and the back street feel finished.
  const sideCols = Math.max(1, Math.floor((d - 5.0) / 3.3));
  const sSpace = (d - 5.0) / sideCols;
  const sideW = Math.min(1.5, sSpace * 0.55);
  for (let side = -1; side <= 1; side += 2) {
    for (let r = 0; r < floors; r++) {
      const y = y0 + r * 2.85;
      for (let c = 0; c < sideCols; c++) {
        const z = frontZ + 2.8 + sSpace * (c + 0.5);
        if (z > d / 2 - 1.0) continue;
        const warm = rng() < warmChance * 0.8;
        (warm ? warmItems : darkItems).push({ x: side * (w / 2 + 0.055), y, z, sx: 0.08, sy: wh, sz: sideW, ry: PI / 2 });
        trimItems.push({ x: side * (w / 2 + 0.08), y: y - wh / 2 - 0.065, z, sx: 0.18, sy: 0.08, sz: sideW + 0.24, ry: PI / 2 });
        trimItems.push({ x: side * (w / 2 + 0.08), y: y + wh / 2 + 0.065, z, sx: 0.15, sy: 0.08, sz: sideW + 0.18, ry: PI / 2 });
      }
    }
  }
  instancedBoxes(root, darkItems, glassDark);
  instancedBoxes(root, warmItems, glassWarm);
  instancedBoxes(root, trimItems, trimMat);

  // Front-facing sign board
  const signY = spec.signY ?? 4.1;
  const signW = spec.signW ?? Math.min(w * 0.66, 10.2);
  const signH = spec.signH ?? signW / 4;
  const signX = spec.signX ?? 0;
  const textTitle = spec.signTitle || spec.name;
  const signTex = makeSignTexture({
    title: textTitle,
    sub: spec.sub,
    bg: spec.signBg,
    fg: spec.signFg,
    accent: spec.signAccent,
    border: spec.signBorder || spec.signAccent,
    width: spec.signTexW || 1024,
    height: spec.signTexH || 256,
    fontSize: spec.signFontSize || 118,
    subSize: 33,
    radius: 24,
  });
  addBox(root, new V3(signW + 0.26, signH + 0.2, 0.18), M(spec.signBg, { rough: 0.55 }), new V3(signX, signY, frontZ - 0.19));
  addSignPlane(root, signTex, signW, signH, signX, signY, frontZ - 0.295);

  // A couple of facade lights / gooseneck lamps over the sign
  for (let s = -1; s <= 1; s += 2) {
    const lx = signX + s * signW * 0.38;
    addCylinder(root, new V3(lx, signY + signH * 0.56, frontZ - 0.12), new V3(lx, signY + signH * 0.56, frontZ - 0.7), 0.035, M('#1a3147', { rough: 0.5, metal: 0.4 }), 6, false);
    const lamp = addSphere(root, 0.13, basic('#fff1b5'), new V3(lx, signY + signH * 0.51, frontZ - 0.72), { x: 1, y: 0.7, z: 1 }, 12, false);
    lamp.castShadow = false;
  }

  const materials = { facadeMat, trimMat, accentMat, roofMat };
  buildRoofStyle(root, spec, materials, rng);

  // Level-of-detail friendly shadows: main volume casts, decor mostly doesn't.
  root.traverse((o) => {
    if (o.isMesh) {
      o.receiveShadow = false;
    }
  });
  root.userData.spec = spec;
  return root;
}

function createFarTower(scene, x, z, w, d, h, color, accent, crown = 'flat') {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  scene.add(g);
  const mat = M(color, { rough: 0.88, metal: 0.02 });
  const trim = M(accent, { rough: 0.72, metal: 0.08 });
  addBox(g, new V3(w, h, d), mat, new V3(0, h / 2, 0), null, true);
  const bands = Math.floor(h / 3.8);
  for (let i = 1; i <= bands; i++) {
    const yy = i * 3.8 - 0.9;
    addBox(g, new V3(w + 0.24, 0.34, d + 0.24), trim, new V3(0, yy, 0), null, false);
    addBox(g, new V3(w * 0.84, 1.25, 0.15), glassDark, new V3(0, yy + 1.6, -d / 2 - 0.08), null, false);
    addBox(g, new V3(w * 0.84, 1.25, 0.15), glassDark, new V3(0, yy + 1.6, d / 2 + 0.08), null, false);
  }
  if (crown === 'spire') {
    addBox(g, new V3(w * 0.55, 4.5, d * 0.55), trim, new V3(0, h + 2.25, 0), null, false);
    addCylinder(g, new V3(0, h + 4.5, 0), new V3(0, h + 12, 0), 0.16, trim, 6, false);
  } else if (crown === 'dome') {
    const dome = new THREE.Mesh(new THREE.SphereGeometry(Math.min(w, d) * 0.34, 16, 10, 0, PI * 2, 0, PI / 2), trim);
    dome.position.set(0, h, 0);
    g.add(dome);
  } else {
    addBox(g, new V3(w * 0.62, 0.65, d * 0.62), trim, new V3(0, h + 0.35, 0), null, false);
  }
  return g;
}

export function createBuildings(scene, colliders) {
  const groups = [];
  for (const spec of BUILDING_SPECS) {
    groups.push(createBuilding(scene, spec, colliders));
  }
  // Far skyline beyond the playable city. The player faces west, so the densest
  // cluster sits beyond the western end of Marigold Mile.
  const far = [
    [-194, 10, 19, 22, 48, '#f2d1b5', '#fff0d9', 'spire'],
    [-214, -8, 22, 24, 65, '#9fcbd3', '#fff3df', 'spire'],
    [-237, 18, 18, 22, 43, '#eec0c0', '#fff0dc', 'dome'],
    [-224, 44, 20, 22, 39, '#f1d59d', '#fff1d9', 'flat'],
    [-262, -2, 23, 26, 76, '#95c5c9', '#fff0df', 'spire'],
    [-190, -28, 14, 16, 31, '#f3cf9c', '#fff1db', 'flat'],
    [-244, 52, 22, 20, 46, '#e8b8c2', '#fff0d9', 'flat'],
    [-278, 42, 24, 24, 55, '#c8bddd', '#fff1e0', 'spire'],
    [202, 12, 19, 22, 42, '#f0cbb1', '#fff0dd', 'flat'],
    [224, -6, 21, 22, 54, '#a5cbd0', '#fff0dc', 'dome'],
    [250, 24, 22, 24, 61, '#e8c0ca', '#fff0dd', 'spire'],
  ];
  for (const [x, z, w, d, h, color, accent, crown] of far) createFarTower(scene, x, z, w, d, h, color, accent, crown);
  // Far northern backdrop blocks
  const north = [
    [-70, 112, 26, 18, 16, '#e8c5b5', '#fff0dd', 'flat'],
    [-25, 120, 28, 20, 22, '#a4cbd0', '#fff0de', 'dome'],
    [26, 112, 24, 18, 17, '#f1d29f', '#fff0da', 'flat'],
    [78, 118, 30, 20, 24, '#e7b9c0', '#fff1e0', 'spire'],
  ];
  for (const [x, z, w, d, h, color, accent, crown] of north) createFarTower(scene, x, z, w, d, h, color, accent, crown);
  return { groups };
}
