import * as THREE from 'three';
import * as T from './textures.js';
import { batchRigidChildren } from './merge-utils.js';

const PI = Math.PI;
const V3 = THREE.Vector3;
const { mulberry32 } = T;

export const SUN_DIR = new V3(-0.9, 0.165, -0.3).normalize();

const SKY_VERT = `
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const SKY_FRAG = `
varying vec3 vDir;
uniform vec3 uSunDir;
uniform float uTime;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 345.45));
  p += dot(p, p + 34.345);
  return fract(p.x * p.y);
}
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * vnoise(p);
    p = p * 2.03 + vec2(17.1, 9.2);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec3 d = normalize(vDir);
  float h = max(d.y, 0.0);
  // Golden hour: molten apricot on the horizon, rose haze, then a deep
  // periwinkle zenith. The bloom pass turns the sun and lit windows into glow.
  vec3 horizon = vec3(1.00, 0.42, 0.24);
  vec3 low = vec3(1.00, 0.55, 0.42);
  vec3 mid = vec3(0.25, 0.27, 0.68);
  vec3 top = vec3(0.028, 0.052, 0.25);
  vec3 col = mix(horizon, low, smoothstep(0.0, 0.055, h));
  col = mix(col, mid, smoothstep(0.032, 0.17, h));
  col = mix(col, top, smoothstep(0.15, 0.68, h));

  float sd = max(dot(d, uSunDir), 0.0);
  col += vec3(1.0, 0.36, 0.14) * pow(sd, 5.0) * 0.28;
  col += vec3(1.0, 0.62, 0.29) * pow(sd, 24.0) * 0.42;
  col += vec3(1.0, 0.84, 0.55) * pow(sd, 120.0) * 0.55;
  float disc = smoothstep(0.99935, 0.99972, sd);
  col = mix(col, vec3(1.0, 0.91, 0.68), disc);
  col += vec3(1.0, 0.68, 0.32) * disc * 0.55;

  // feathery high cloud bands
  vec2 cuv = d.xz / (abs(d.y) + 0.26);
  float cl = fbm(cuv * 1.15 + vec2(uTime * 0.014, uTime * 0.004));
  cl = smoothstep(0.53, 0.80, cl) * smoothstep(0.035, 0.2, h) * (1.0 - smoothstep(0.46, 0.86, h));
  vec3 cloudCol = mix(vec3(1.0, 0.48, 0.36), vec3(1.0, 0.76, 0.64), smoothstep(0.02, 0.25, h));
  cloudCol = mix(cloudCol, vec3(0.76, 0.64, 0.84), smoothstep(0.24, 0.6, h));
  // Sun-kissed bellies and edges on the clouds nearest the light.
  cloudCol += vec3(1.0, 0.44, 0.20) * pow(sd, 5.0) * 0.75;
  col = mix(col, cloudCol, cl * 0.58);

  if (d.y < 0.0) {
    col = mix(horizon, vec3(0.06, 0.16, 0.34), smoothstep(0.0, -0.28, d.y));
  }
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

const OCEAN_VERT = `
uniform float uTime;
varying vec3 vWorld;
varying float vCrest;

float wave(float x, float z, float t) {
  return sin(x * 0.105 + t * 0.85) * 0.20
       + sin(z * 0.215 - t * 1.15 + x * 0.032) * 0.14
       + sin((x + z) * 0.36 + t * 1.62) * 0.055;
}

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  float w = wave(wp.x, wp.z, uTime);
  wp.y += w;
  vWorld = wp.xyz;
  vCrest = w;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const OCEAN_FRAG = `
uniform float uTime;
uniform vec3 uSunDir;
varying vec3 vWorld;
varying float vCrest;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 345.45));
  p += dot(p, p + 34.345);
  return fract(p.x * p.y);
}

void main() {
  float d = max(0.0, -31.3 - vWorld.z);
  float t1 = smoothstep(0.0, 26.0, d);
  float t2 = smoothstep(28.0, 120.0, d);
  vec3 cShallow = vec3(0.21, 0.63, 0.65);
  vec3 cMid = vec3(0.065, 0.36, 0.56);
  vec3 cDeep = vec3(0.030, 0.16, 0.41);
  vec3 col = mix(cShallow, cMid, t1);
  col = mix(col, cDeep, t2);

  // Glassy swell bands
  float swirl = sin(vWorld.x * 0.12 + vWorld.z * 0.42 + uTime * 0.72 + sin(vWorld.z * 0.18 - uTime * 0.4) * 2.1);
  float swell = smoothstep(0.76, 0.97, swirl) * 0.20 * (1.0 - t2 * 0.55);
  col += vec3(0.44, 0.36, 0.34) * swell;

  // Sparkling facets
  vec2 cell = floor(vWorld.xz * vec2(1.2, 1.9) + vec2(uTime * 0.5, -uTime * 0.75));
  float sparkle = hash21(cell);
  float facet = step(0.988, sparkle) * (0.5 + 0.5 * sin(uTime * 3.2 + sparkle * 30.0));
  col += vec3(1.0, 0.78, 0.52) * facet * 0.36 * smoothstep(4.0, 22.0, d);

  // Foam rolling into the shore
  float lines = sin(d * 1.62 - uTime * 1.55 + sin(vWorld.x * 0.13) * 2.4 + sin(vWorld.x * 0.033) * 3.4);
  float foam = smoothstep(0.54, 0.94, lines) * (1.0 - smoothstep(3.0, 17.0, d));
  float edgeFoam = (1.0 - smoothstep(0.0, 2.1, d)) * (0.72 + 0.28 * sin(vWorld.x * 0.62 + uTime * 2.1));
  foam = clamp(max(foam, edgeFoam), 0.0, 1.0);
  col = mix(col, vec3(1.0, 0.90, 0.76), foam * 0.9);

  // Sparse whitecaps farther out
  float cap = smoothstep(0.31, 0.54, vCrest + sin(vWorld.x * 0.28 + vWorld.z * 0.7 + uTime * 0.4) * 0.12)
            * smoothstep(12.0, 44.0, d) * 0.18 * sparkle;
  col = mix(col, vec3(1.0, 0.88, 0.76), cap);

  // Sun glitter
  vec3 N = normalize(vec3(
    sin(vWorld.x * 0.46 + uTime * 1.15) * 0.13 + sin(vWorld.z * 0.7 - uTime * 0.7) * 0.08,
    1.0,
    cos(vWorld.z * 0.52 + uTime * 0.92) * 0.13
  ));
  vec3 V = normalize(cameraPosition - vWorld);
  vec3 H = normalize(V + normalize(uSunDir));
  float spec = pow(max(dot(N, H), 0.0), 110.0);
  float glint = step(0.993, sparkle) * smoothstep(0.0, 0.72, spec + 0.22);
  col += vec3(1.0, 0.69, 0.33) * (spec * 2.0 + glint * 1.35);

  // Warm sea haze at the horizon
  float dist = distance(cameraPosition, vWorld);
  float haze = smoothstep(150.0, 430.0, dist);
  col = mix(col, vec3(1.0, 0.57, 0.40), haze * 0.88);

  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

function makeCloudCluster(scale, rng, tint = '#ffd0b8') {
  const g = new THREE.Group();
  const mat = new THREE.MeshBasicMaterial({ color: tint, transparent: true, opacity: 0.58, depthWrite: false, fog: false, toneMapped: false });
  const geo = new THREE.IcosahedronGeometry(1, 2);
  const puffs = 4 + Math.floor(rng() * 3);
  for (let i = 0; i < puffs; i++) {
    const m = new THREE.Mesh(geo, mat);
    const t = i / Math.max(1, puffs - 1) - 0.5;
    m.position.set(t * 44 + (rng() - 0.5) * 10, (rng() - 0.5) * 5, (rng() - 0.5) * 14);
    m.scale.set(15 + rng() * 12, 4.4 + rng() * 4.2, 11 + rng() * 8);
    if (i === 0) m.scale.multiplyScalar(1.25);
    g.add(m);
  }
  g.scale.setScalar(scale);
  batchRigidChildren(g, { allowBasic: true });
  return g;
}

function makeGull() {
  const g = new THREE.Group();
  const white = new THREE.MeshStandardMaterial({ color: '#fff9ec', roughness: 0.8 });
  const gray = new THREE.MeshStandardMaterial({ color: '#c7d5e0', roughness: 0.8, side: THREE.DoubleSide });
  const body = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), white);
  body.scale.set(0.27, 0.23, 0.72);
  g.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), white);
  head.position.set(0, 0.14, 0.64);
  g.add(head);
  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.3, 6), new THREE.MeshStandardMaterial({ color: '#ffb338', roughness: 0.6 }));
  beak.rotation.x = PI / 2;
  beak.position.set(0, 0.11, 0.94);
  g.add(beak);
  const wingGeo = new THREE.SphereGeometry(1, 8, 6);
  const wingR = new THREE.Group();
  const wr = new THREE.Mesh(wingGeo, gray);
  wr.position.x = 0.64;
  wr.scale.set(0.64, 0.035, 0.27);
  wingR.add(wr);
  wingR.position.set(0.16, 0.08, 0.02);
  g.add(wingR);
  const wingL = new THREE.Group();
  const wl = new THREE.Mesh(wingGeo, gray);
  wl.position.x = -0.64;
  wl.scale.set(0.64, 0.035, 0.27);
  wingL.add(wl);
  wingL.position.set(-0.16, 0.08, 0.02);
  g.add(wingL);
  g.traverse((o) => {
    if (o.isMesh) o.frustumCulled = false;
  });
  batchRigidChildren(g);
  g.userData = { wingR, wingL };
  return g;
}

function makeSailboat(colorA, colorB, seed) {
  const g = new THREE.Group();
  const white = new THREE.MeshStandardMaterial({ color: '#fff6e8', roughness: 0.65 });
  const hullMat = new THREE.MeshStandardMaterial({ color: colorA, roughness: 0.55, metalness: 0.06 });
  const hull = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 10), hullMat);
  hull.scale.set(4.2, 0.65, 1.35);
  hull.position.y = 0.25;
  g.add(hull);
  const deck = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.16, 1.4), white);
  deck.position.y = 0.72;
  g.add(deck);
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.55, 1.0), white);
  cabin.position.set(-0.8, 1.04, 0);
  g.add(cabin);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 6.8, 8), new THREE.MeshStandardMaterial({ color: '#d6b27b', roughness: 0.65 }));
  mast.position.set(0.5, 4.1, 0);
  g.add(mast);
  const sailGeo = new THREE.BufferGeometry();
  sailGeo.setAttribute('position', new THREE.Float32BufferAttribute([0.62, 1.2, 0, 0.62, 7.25, 0, 3.55, 1.25, 0], 3));
  sailGeo.setIndex([0, 1, 2]);
  sailGeo.computeVertexNormals();
  const sailMat = new THREE.MeshStandardMaterial({ color: colorB, roughness: 0.78, side: THREE.DoubleSide });
  const sail = new THREE.Mesh(sailGeo, sailMat);
  g.add(sail);
  const jibGeo = new THREE.BufferGeometry();
  jibGeo.setAttribute('position', new THREE.Float32BufferAttribute([0.36, 1.2, 0, 0.36, 6.5, 0, -2.1, 1.2, 0], 3));
  jibGeo.setIndex([0, 1, 2]);
  jibGeo.computeVertexNormals();
  const jib = new THREE.Mesh(jibGeo, new THREE.MeshStandardMaterial({ color: '#fff7e8', roughness: 0.78, side: THREE.DoubleSide }));
  g.add(jib);
  const flag = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.26, 0.03), new THREE.MeshStandardMaterial({ color: colorA, roughness: 0.7, side: THREE.DoubleSide }));
  flag.position.set(0.25, 7.55, 0);
  g.add(flag);
  batchRigidChildren(g);
  g.userData.seed = seed;
  return g;
}

export function createScenery(scene, opts = {}) {
  const rng = mulberry32(881);
  scene.fog = new THREE.Fog(0xd99689, 150, 520);
  scene.background = new THREE.Color('#b08c9d');

  // --- Sky dome
  const skyUniforms = {
    uSunDir: { value: SUN_DIR.clone() },
    uTime: { value: 0 },
  };
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(760, 48, 24),
    new THREE.ShaderMaterial({
      vertexShader: SKY_VERT,
      fragmentShader: SKY_FRAG,
      uniforms: skyUniforms,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
    })
  );
  sky.renderOrder = -10;
  sky.frustumCulled = false;
  sky.userData.noMerge = true;
  scene.add(sky);

  // --- Sun glow sprite
  const sunSprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: T.makeGlowTexture(),
      color: '#ffc17d',
      transparent: true,
      opacity: 0.48,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: true,
      toneMapped: false,
      fog: false,
    })
  );
  sunSprite.scale.set(155, 155, 1);
  sunSprite.renderOrder = -4;
  sunSprite.userData.noMerge = true;
  scene.add(sunSprite);

  // --- Lights
  const hemi = new THREE.HemisphereLight(0x9eb8ff, 0xff9d79, 1.22);
  scene.add(hemi);
  const sunLight = new THREE.DirectionalLight(0xffb071, 2.95);
  sunLight.castShadow = !opts.noShadows;
  sunLight.shadow.mapSize.set(opts.shadowSize || 2048, opts.shadowSize || 2048);
  sunLight.shadow.camera.left = -46;
  sunLight.shadow.camera.right = 46;
  sunLight.shadow.camera.top = 46;
  sunLight.shadow.camera.bottom = -46;
  sunLight.shadow.camera.near = 10;
  sunLight.shadow.camera.far = 280;
  sunLight.shadow.bias = -0.0004;
  sunLight.shadow.normalBias = 0.035;
  scene.add(sunLight);
  scene.add(sunLight.target);
  // A cool fill from the opposite side keeps the shadowed plumage readable
  // and gives the town that blue-hour / golden-hour colour split.
  const fill = new THREE.DirectionalLight(0x7da8ff, 0.5);
  fill.position.set(60, 42, 85);
  scene.add(fill);
  scene.add(fill.target);

  // --- Ocean
  const oceanUniforms = {
    uTime: { value: 0 },
    uSunDir: { value: SUN_DIR.clone() },
  };
  const oceanGeo = new THREE.PlaneGeometry(980, 320, 110, 34);
  oceanGeo.rotateX(-PI / 2);
  const ocean = new THREE.Mesh(
    oceanGeo,
    new THREE.ShaderMaterial({
      vertexShader: OCEAN_VERT,
      fragmentShader: OCEAN_FRAG,
      uniforms: oceanUniforms,
      fog: false,
    })
  );
  ocean.position.set(0, -0.19, -191.2);
  ocean.frustumCulled = false;
  ocean.userData.noMerge = true;
  scene.add(ocean);

  // --- 3D clouds
  const cloudSpecs = [
    [-300, -110, 78, 29, 0.42], [-360, -20, 92, 36, 0.3], [-270, -220, 72, 25, 0.48],
    [-425, -155, 108, 33, 0.35], [-220, 150, 86, 27, 0.4], [-400, 195, 96, 32, 0.3],
    [300, -170, 80, 28, 0.36], [360, 110, 98, 35, 0.28], [120, -300, 86, 33, 0.3],
    [-40, -330, 102, 38, 0.22], [-490, 80, 136, 36, 0.26], [70, 300, 92, 30, 0.25],
    [-130, 310, 86, 28, 0.32], [240, 240, 88, 26, 0.3],
  ];
  const clouds = [];
  cloudSpecs.forEach(([x, z, y, s, speed], i) => {
    if (opts.lowQuality && i % 2 === 1) return;
    const c = makeCloudCluster(s / 30, rng, i % 3 === 0 ? '#c7b5dc' : i % 3 === 1 ? '#ffc0a6' : '#ffe0c4');
    c.position.set(x, y, z);
    c.rotation.y = rng() * 2;
    c.userData.speed = speed;
    c.userData.noMerge = true;
    scene.add(c);
    clouds.push(c);
  });

  // --- Seagulls wheeling above the pier and surf
  const gulls = [];
  const orbitDefs = [
    [-24, -58, 24, 22, 0.28, 0.8], [-72, -42, 32, 18, -0.22, 4.1], [28, -62, 26, 21, 0.24, 2.2],
    [-112, -64, 25, 16, 0.2, 5.3], [92, -48, 34, 25, -0.19, 1.4], [-152, -42, 24, 18, 0.26, 3.2],
    [8, -108, 30, 27, 0.17, 5.8],
  ];
  orbitDefs.forEach(([cx, cz, r, y, sp, phase]) => {
    const g = makeGull();
    g.userData.noMerge = true;
    scene.add(g);
    gulls.push({ g, cx, cz, r, y, sp, phase });
  });

  // --- Sailboats out on the bay
  const boats = [];
  const boatDefs = [
    [-70, -132, '#f27f69', '#fff2d5', 0.55, 0.1], [38, -158, '#1baab0', '#ffe27b', -0.4, 2.2],
    [150, -140, '#6f45a8', '#fff2dd', 0.42, 4.0], [-175, -170, '#ffc956', '#fff0d5', 0.3, 1.4],
    [250, -190, '#e45f8f', '#fff6e4', -0.35, 3.3], [-282, -150, '#f27f69', '#ffe588', 0.28, 5.1],
  ];
  boatDefs.forEach(([x, z, a, b, speed, phase], i) => {
    if (opts.lowQuality && i % 2 === 1) return;
    const bObj = makeSailboat(a, b, phase);
    bObj.userData.noMerge = true;
    bObj.position.set(x, 0.3, z);
    bObj.rotation.y = (i % 2 ? PI : 0) * 0.96;
    scene.add(bObj);
    boats.push({ g: bObj, baseY: 0.3, speed, phase });
  });

  const tmpTarget = new V3();

  function update(dt, time, camera, focus) {
    sky.position.set(camera.position.x, 0, camera.position.z);
    skyUniforms.uTime.value = time;
    oceanUniforms.uTime.value = time;
    sunSprite.position.copy(camera.position).addScaledVector(SUN_DIR, 635);
    // Keep headlight / shadow volume centred on the rider.
    tmpTarget.copy(focus);
    tmpTarget.y = 0;
    sunLight.target.position.copy(tmpTarget);
    sunLight.position.copy(tmpTarget).addScaledVector(SUN_DIR, 140);
    sunLight.target.updateMatrixWorld();
    for (const c of clouds) {
      c.position.x += c.userData.speed * dt;
      if (c.position.x > 560) c.position.x -= 1120;
    }
    for (const b of boats) {
      b.g.position.x += b.speed * dt;
      if (b.g.position.x > 360) b.g.position.x = -360;
      if (b.g.position.x < -360) b.g.position.x = 360;
      b.g.position.y = b.baseY + Math.sin(time * 0.9 + b.phase) * 0.18;
      b.g.rotation.z = Math.sin(time * 0.75 + b.phase) * 0.055;
      b.g.rotation.x = Math.sin(time * 0.62 + b.phase * 1.3) * 0.035;
    }
    for (const q of gulls) {
      const a = q.phase + time * q.sp;
      const x = q.cx + Math.cos(a) * q.r;
      const z = q.cz + Math.sin(a) * q.r * 0.72;
      const y = q.y + Math.sin(time * 0.55 + q.phase) * 2.2;
      q.g.position.set(x, y, z);
      const tx = -Math.sin(a) * q.r * q.sp;
      const tz = Math.cos(a) * q.r * 0.72 * q.sp;
      q.g.rotation.y = Math.atan2(tx, tz);
      q.g.rotation.z = q.sp > 0 ? 0.22 : -0.22;
      const flap = Math.sin(time * 7.5 + q.phase * 2.1) * 0.46 + 0.12;
      q.g.userData.wingR.rotation.z = flap;
      q.g.userData.wingL.rotation.z = -flap;
    }
  }

  return { sky, ocean, sunSprite, sunLight, hemi, fill, clouds, gulls, boats, update, sunDir: SUN_DIR };
}
