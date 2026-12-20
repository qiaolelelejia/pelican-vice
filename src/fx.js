import * as THREE from 'three';
import {
  makeFeatherTexture,
  makeGlowTexture,
  makeSparkTexture,
  makePuffTexture,
  makeStarSpriteTexture,
  makeCashTexture,
  makeBubbleTexture,
  makeMusicNoteTexture,
} from './textures.js';
import { poseRider } from './actors.js';

const V3 = THREE.Vector3;
const rand = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

const TYPES = {
  feather: {
    tex: 'feather',
    colors: ['#fff8e8', '#fff1d9', '#ffe5ea', '#f7f5f2'],
    gravity: 2.6,
    drag: 2.3,
    life: [1.4, 2.4],
    size: [0.34, 0.58],
    endScale: 0.75,
    opacity: 0.98,
    spin: 6,
    flutter: 1.1,
  },
  goldFeather: {
    tex: 'feather',
    colors: ['#ffe58a', '#ffd157', '#fff3c0', '#ffcc44'],
    gravity: 2.3,
    drag: 2.2,
    life: [1.6, 2.8],
    size: [0.36, 0.62],
    endScale: 0.75,
    opacity: 1,
    spin: 6,
    flutter: 1.1,
  },
  dust: {
    tex: 'puff',
    colors: ['#eadfcf', '#d8c9b7', '#f3eadc', '#cdbda7'],
    gravity: -0.25,
    drag: 2.4,
    life: [0.45, 0.9],
    size: [0.38, 0.9],
    endScale: 2.4,
    opacity: 0.5,
    spin: 1.6,
    flutter: 0,
  },
  sand: {
    tex: 'puff',
    colors: ['#edd098', '#e1bd7b', '#f6dda9', '#d4ad6d'],
    gravity: 0.6,
    drag: 2.1,
    life: [0.4, 0.8],
    size: [0.34, 0.8],
    endScale: 2.2,
    opacity: 0.52,
    spin: 1.2,
    flutter: 0,
  },
  spark: {
    tex: 'spark',
    colors: ['#ffe58a', '#ffcf5a', '#fff5d0', '#5ce6e0'],
    gravity: 5,
    drag: 0.4,
    life: [0.28, 0.58],
    size: [0.2, 0.42],
    endScale: 0.05,
    opacity: 1,
    spin: 4,
    flutter: 0,
    additive: true,
  },
  boost: {
    tex: 'spark',
    colors: ['#5beee2', '#ffc450', '#fff3b0', '#ff8a58'],
    gravity: -0.1,
    drag: 2.2,
    life: [0.24, 0.52],
    size: [0.24, 0.52],
    endScale: 0.1,
    opacity: 0.9,
    spin: 3,
    flutter: 0,
    additive: true,
  },
  cash: {
    tex: 'cash',
    colors: ['#b9f7c2', '#8ce6a0', '#d8ffcc', '#fff1a8'],
    gravity: 4.6,
    drag: 1.1,
    life: [1.0, 1.7],
    size: [0.42, 0.68],
    endScale: 0.8,
    opacity: 1,
    spin: 8,
    flutter: 0,
  },
  star: {
    tex: 'star',
    colors: ['#ffe371', '#fff1a8', '#ffb95a'],
    gravity: -0.4,
    drag: 1.4,
    life: [0.7, 1.25],
    size: [0.3, 0.5],
    endScale: 0.25,
    opacity: 1,
    spin: 5,
    flutter: 0,
    additive: true,
  },
  splash: {
    tex: 'bubble',
    colors: ['#c4f5ff', '#7adbea', '#ffffff', '#a4ebf3'],
    gravity: 7,
    drag: 0.7,
    life: [0.45, 0.9],
    size: [0.18, 0.42],
    endScale: 0.65,
    opacity: 0.9,
    spin: 1,
    flutter: 0,
  },
  note: {
    tex: 'note',
    colors: ['#ffe070', '#ff7da8', '#71e6dd'],
    gravity: -0.7,
    drag: 1,
    life: [1.0, 1.6],
    size: [0.34, 0.5],
    endScale: 0.85,
    opacity: 0.95,
    spin: 1.8,
    flutter: 0.7,
  },
};

export class Particles {
  constructor(scene) {
    this.scene = scene;
    this.floorFn = null;
    this.active = [];
    this.pool = new Map();
    this.maps = {
      feather: makeFeatherTexture(),
      glow: makeGlowTexture(),
      spark: makeSparkTexture(),
      puff: makePuffTexture(),
      star: makeStarSpriteTexture(),
      cash: makeCashTexture(),
      bubble: makeBubbleTexture(),
      note: makeMusicNoteTexture(),
    };
    this.maxActive = 260;
  }

  spawn(type, pos, opts = {}) {
    const cfg = TYPES[type];
    if (!cfg) return null;
    if (this.active.length >= this.maxActive) {
      const old = this.active.shift();
      this.release(old);
    }
    const bucket = this.pool.get(type) || [];
    let sp = bucket.pop();
    if (!sp) {
      const material = new THREE.SpriteMaterial({
        map: this.maps[cfg.tex],
        transparent: true,
        depthWrite: false,
        blending: cfg.additive ? THREE.AdditiveBlending : THREE.NormalBlending,
        toneMapped: false,
      });
      sp = new THREE.Sprite(material);
      sp.userData.fxType = type;
    }
    const material = sp.material;
    material.color.set(opts.color || pick(cfg.colors));
    material.rotation = rand(0, Math.PI * 2);
    material.opacity = opts.opacity ?? cfg.opacity;
    const size = opts.size ?? rand(cfg.size[0], cfg.size[1]);
    sp.scale.set(size, size, 1);
    sp.position.copy(pos);
    sp.visible = true;
    sp.renderOrder = cfg.additive ? 8 : 7;
    if (!sp.parent) this.scene.add(sp);
    const life = opts.life ?? rand(cfg.life[0], cfg.life[1]);
    const p = {
      type,
      cfg,
      sprite: sp,
      vel: opts.vel ? opts.vel.clone() : new V3(rand(-1, 1), rand(0.5, 2.2), rand(-1, 1)),
      gravity: opts.gravity ?? cfg.gravity,
      drag: opts.drag ?? cfg.drag,
      life,
      maxLife: life,
      size,
      endScale: opts.endScale ?? cfg.endScale,
      baseOpacity: opts.opacity ?? cfg.opacity,
      rot: material.rotation,
      rotV: rand(-cfg.spin, cfg.spin),
      flutter: opts.flutter ?? cfg.flutter,
      phase: rand(0, 10),
      additive: cfg.additive,
      scalePop: opts.pop ? 0 : 1,
      finalScale: opts.finalScale ?? 1,
    };
    this.active.push(p);
    return p;
  }

  release(p) {
    p.sprite.visible = false;
    const bucket = this.pool.get(p.type) || [];
    bucket.push(p.sprite);
    this.pool.set(p.type, bucket);
  }

  clear() {
    for (const p of this.active) this.release(p);
    this.active.length = 0;
  }

  update(dt, time, camera = null) {
    for (let i = this.active.length - 1; i >= 0; i--) {
      const p = this.active[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.release(p);
        this.active.splice(i, 1);
        continue;
      }
      const sp = p.sprite;
      p.vel.y -= p.gravity * dt;
      const damp = 1 / (1 + p.drag * dt);
      p.vel.x *= damp;
      p.vel.y *= damp;
      p.vel.z *= damp;
      sp.position.addScaledVector(p.vel, dt);
      if (p.flutter > 0) {
        sp.position.x += Math.sin(time * 5.2 + p.phase) * p.flutter * dt * 0.65;
        sp.position.z += Math.cos(time * 4.4 + p.phase) * p.flutter * dt * 0.45;
      }
      if (this.floorFn) {
        const floor = this.floorFn(sp.position.x, sp.position.z) + 0.08;
        if (sp.position.y < floor) {
          sp.position.y = floor;
          p.vel.y = Math.abs(p.vel.y) * 0.28;
          p.vel.x *= 0.55;
          p.vel.z *= 0.55;
          p.rotV *= 0.6;
        }
      }
      const t = 1 - p.life / p.maxLife;
      let scale = p.size * (1 + (p.endScale - 1) * t) * p.finalScale;
      if (p.scalePop) scale *= Math.min(1, t * 8);
      if (t > 0.72) scale *= Math.max(0.001, 1 - (t - 0.72) / 0.28);
      sp.scale.set(scale, scale, 1);
      p.rot += p.rotV * dt;
      sp.material.rotation = p.rot;
      const fadeIn = Math.min(1, t * 10);
      let fadeOut = 1;
      if (t > 0.62) fadeOut = Math.max(0, 1 - (t - 0.62) / 0.38);
      let opacity = p.baseOpacity * (p.type === 'dust' || p.type === 'sand' ? fadeOut : Math.min(fadeIn, fadeOut));
      if (camera) {
        // Never let a particle fly straight into the lens and fill the screen.
        const dx = sp.position.x - camera.position.x;
        const dy = sp.position.y - camera.position.y;
        const dz = sp.position.z - camera.position.z;
        const cd = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (cd < 2.6) opacity *= Math.max(0, Math.min(1, (cd - 0.75) / 1.85));
      }
      sp.material.opacity = opacity;
    }
  }

  burstFeathers(pos, colorSet = null, count = 17, power = 1) {
    for (let i = 0; i < count; i++) {
      const a = rand(0, Math.PI * 2);
      const sp = rand(1.8, 6.4) * power;
      const type = pick(['feather', 'feather', 'feather', 'goldFeather']);
      this.spawn(type, new V3(pos.x + rand(-0.2, 0.2), pos.y + rand(0.5, 2.2), pos.z + rand(-0.2, 0.2)), {
        color: colorSet && Math.random() < 0.55 ? pick(colorSet) : undefined,
        vel: new V3(Math.cos(a) * sp, rand(2.4, 7.4) * power, Math.sin(a) * sp),
      });
    }
  }

  burstDust(pos, color, count = 5, spread = 2, sizeScale = 1) {
    for (let i = 0; i < count; i++) {
      const a = rand(0, Math.PI * 2);
      const sp = rand(0.3, 1.8) * spread;
      this.spawn('dust', new V3(pos.x + rand(-0.25, 0.25), pos.y + rand(0.1, 0.4), pos.z + rand(-0.25, 0.25)), {
        color,
        vel: new V3(Math.cos(a) * sp, rand(0.35, 1.4), Math.sin(a) * sp),
        size: rand(0.35, 0.72) * sizeScale,
        endScale: rand(2.2, 3.2),
      });
    }
  }

  burstSand(pos, count = 5) {
    for (let i = 0; i < count; i++) {
      const a = rand(0, Math.PI * 2);
      const sp = rand(0.5, 2.4);
      this.spawn('sand', new V3(pos.x + rand(-0.2, 0.2), pos.y + 0.1, pos.z + rand(-0.2, 0.2)), {
        vel: new V3(Math.cos(a) * sp, rand(0.8, 2.5), Math.sin(a) * sp),
        size: rand(0.3, 0.62),
        endScale: 2.2,
      });
    }
  }

  burstSparks(pos, color = null, count = 9, power = 1) {
    for (let i = 0; i < count; i++) {
      const a = rand(0, Math.PI * 2);
      const sp = rand(1.6, 6.5) * power;
      this.spawn('spark', new V3(pos.x, pos.y, pos.z), {
        color: color || undefined,
        vel: new V3(Math.cos(a) * sp, rand(1.4, 5.8) * power, Math.sin(a) * sp),
        size: rand(0.16, 0.38) * (0.8 + power * 0.3),
      });
    }
  }

  burstStars(pos, count = 5, color = null) {
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + rand(-0.4, 0.4);
      this.spawn('star', new V3(pos.x, pos.y + 0.2, pos.z), {
        color: color || undefined,
        vel: new V3(Math.cos(a) * rand(0.8, 2), rand(1.2, 2.7), Math.sin(a) * rand(0.8, 2)),
        size: rand(0.3, 0.52),
      });
    }
  }

  burstCash(pos, count = 24) {
    for (let i = 0; i < count; i++) {
      const a = rand(0, Math.PI * 2);
      const sp = rand(1.2, 5.2);
      this.spawn('cash', new V3(pos.x + rand(-0.3, 0.3), pos.y + rand(0.2, 1.4), pos.z + rand(-0.3, 0.3)), {
        vel: new V3(Math.cos(a) * sp, rand(3.8, 8.8), Math.sin(a) * sp),
        life: rand(1.1, 1.9),
        size: rand(0.4, 0.72),
      });
    }
  }

  burstSplash(pos, count = 16) {
    for (let i = 0; i < count; i++) {
      const a = rand(0, Math.PI * 2);
      const sp = rand(0.8, 3.6);
      this.spawn('splash', new V3(pos.x + rand(-0.5, 0.5), pos.y + rand(0.05, 0.3), pos.z + rand(-0.5, 0.5)), {
        vel: new V3(Math.cos(a) * sp, rand(2.4, 6.4), Math.sin(a) * sp + 0.8),
        size: rand(0.16, 0.45),
      });
    }
  }

  burstNotes(pos, count = 3) {
    for (let i = 0; i < count; i++) {
      this.spawn('note', new V3(pos.x + rand(-0.4, 0.4), pos.y + 0.6, pos.z + rand(-0.3, 0.3)), {
        vel: new V3(rand(-1.2, 1.2), rand(1.2, 2.2), rand(-0.5, 0.5)),
        life: rand(1.0, 1.5),
      });
    }
  }
}

/* ------------------------------------------------------------------ */
/*  Detached, tumbling riders                                          */
/* ------------------------------------------------------------------ */

export class Wrecks {
  constructor(scene, particles) {
    this.scene = scene;
    this.particles = particles;
    this.items = [];
  }

  launch(rider, actorRoot, impulse, opts = {}) {
    if (!rider || !rider.root.parent) return;
    actorRoot.updateWorldMatrix(true, true);
    const pos = new V3();
    rider.root.getWorldPosition(pos);
    const q = new THREE.Quaternion();
    rider.root.getWorldQuaternion(q);
    this.scene.attach(rider.root);
    pos.y += opts.lift ?? 0.5;
    rider.root.position.copy(pos);
    const item = {
      rider,
      vel: new V3(impulse.x, opts.up ?? rand(5.4, 7.2), impulse.z),
      ang: new V3(rand(-3.4, 3.4), rand(-2.4, 2.4), rand(-4.4, 4.4)),
      life: opts.life ?? 4.3,
      landed: false,
      bounce: 0,
      seed: Math.random() * 10,
      shrinkStarted: false,
    };
    this.items.push(item);
    return item;
  }

  update(dt, time, groundFn) {
    for (let i = this.items.length - 1; i >= 0; i--) {
      const it = this.items[i];
      it.life -= dt;
      const root = it.rider.root;
      it.vel.y -= 17.5 * dt;
      root.position.addScaledVector(it.vel, dt);
      const ground = groundFn(root.position.x, root.position.z) + 0.55;
      if (root.position.y < ground) {
        root.position.y = ground;
        if (Math.abs(it.vel.y) > 2.2) {
          it.vel.y = Math.abs(it.vel.y) * 0.3;
          it.vel.x *= 0.62;
          it.vel.z *= 0.62;
          it.ang.multiplyScalar(0.55);
          if (!it.landed) {
            it.landed = true;
            this.particles.burstDust(root.position, '#e5d4c0', 8, 2.6, 1.3);
            this.particles.burstFeathers(root.position, null, 5, 0.7);
          }
        } else {
          it.vel.set(0, 0, 0);
          it.ang.multiplyScalar(0.84);
          root.rotation.z += Math.sign(root.rotation.z || 1) * Math.min(0.6, dt * 2.4);
        }
      }
      root.rotation.x += it.ang.x * dt;
      root.rotation.y += it.ang.y * dt;
      root.rotation.z += it.ang.z * dt;
      poseRider(it.rider, {
        time: time + it.seed,
        speed: 0,
        speedNorm: 0,
        pedaling: false,
        wreck: true,
        cadenceDelta: 0,
        mouthOpen: 0.8,
      });
      if (it.life < 0.55) {
        const s = Math.max(0.001, it.life / 0.55);
        root.scale.setScalar(s);
      }
      if (it.life <= 0) {
        if (root.parent) root.parent.remove(root);
        this.items.splice(i, 1);
      }
    }
  }

  clear() {
    for (const it of this.items) {
      if (it.rider.root.parent) it.rider.root.parent.remove(it.rider.root);
    }
    this.items.length = 0;
  }
}
