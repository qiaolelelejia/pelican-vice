import * as THREE from 'three';

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function makeCanvasTexture(width, height, draw, options = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  draw(ctx, width, height);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = options.anisotropy ?? 8;
  if (options.repeat) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(options.repeat[0], options.repeat[1]);
  }
  tex.needsUpdate = true;
  return tex;
}

function speckle(ctx, w, h, count, colors, rng, min = 0.5, max = 2) {
  for (let i = 0; i < count; i++) {
    ctx.fillStyle = colors[Math.floor(rng() * colors.length)];
    ctx.globalAlpha = 0.25 + rng() * 0.45;
    const s = min + rng() * (max - min);
    ctx.fillRect(rng() * w, rng() * h, s, s);
  }
  ctx.globalAlpha = 1;
}

export function makeAsphaltTexture() {
  const rng = mulberry32(71);
  return makeCanvasTexture(
    256,
    256,
    (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, '#465367');
      g.addColorStop(0.5, '#3e4a5c');
      g.addColorStop(1, '#46556b');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      speckle(ctx, w, h, 1700, ['#2e3848', '#65748b', '#526176', '#303a49'], rng, 0.6, 1.8);
      ctx.strokeStyle = 'rgba(25,32,44,.22)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        let x = rng() * w;
        let y = rng() * h;
        ctx.moveTo(x, y);
        for (let j = 0; j < 5; j++) {
          x += (rng() - 0.5) * 38;
          y += rng() * 24;
          ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    },
    { repeat: [1, 1] }
  );
}

export function makeConcreteTexture(base = '#e8dcc8', accent = '#cdbda4') {
  const rng = mulberry32(192);
  return makeCanvasTexture(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, w, h);
      speckle(ctx, w, h, 420, [accent, '#fff8ec', '#b7a994'], rng, 0.6, 2.1);
      ctx.strokeStyle = 'rgba(110,92,72,.23)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, h / 2);
      ctx.lineTo(w, h / 2);
      ctx.moveTo(w / 2, 0);
      ctx.lineTo(w / 2, h);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,.22)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, h / 2 + 2);
      ctx.lineTo(w, h / 2 + 2);
      ctx.moveTo(w / 2 + 2, 0);
      ctx.lineTo(w / 2 + 2, h);
      ctx.stroke();
    },
    { repeat: [1, 1] }
  );
}

export function makePlankTexture(base = '#b97043', dark = '#8a4d2c', light = '#d58d59') {
  const rng = mulberry32(55);
  return makeCanvasTexture(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, w, h);
      const planks = 8;
      for (let i = 0; i < planks; i++) {
        const y = (i / planks) * h;
        const ph = h / planks;
        ctx.fillStyle = i % 2 ? light : base;
        ctx.globalAlpha = 0.35 + rng() * 0.25;
        ctx.fillRect(0, y, w, ph);
        ctx.globalAlpha = 1;
        ctx.fillStyle = dark;
        ctx.fillRect(0, y, w, 2);
        ctx.fillStyle = 'rgba(255,225,180,.18)';
        ctx.fillRect(0, y + 2, w, 1);
        const joint = (i % 3) * (w / 3) + rng() * 40;
        ctx.fillStyle = dark;
        ctx.fillRect(joint % w, y, 2, ph);
      }
      ctx.strokeStyle = 'rgba(92,45,22,.22)';
      for (let i = 0; i < 34; i++) {
        const y = rng() * h;
        const x = rng() * w;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.bezierCurveTo(x + 20, y + 2, x + 40, y - 2, x + 70, y + 1);
        ctx.stroke();
      }
    },
    { repeat: [1, 1] }
  );
}

export function makeSandTexture() {
  const rng = mulberry32(303);
  return makeCanvasTexture(
    256,
    256,
    (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#f6dba6');
      g.addColorStop(1, '#efd090');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      speckle(ctx, w, h, 1700, ['#d8b476', '#fff1c9', '#e4c187', '#c49e66'], rng, 0.5, 1.8);
      ctx.strokeStyle = 'rgba(190,150,96,.15)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 9; i++) {
        const y = (i / 9) * h + 8;
        ctx.beginPath();
        for (let x = 0; x <= w; x += 8) {
          const yy = y + Math.sin((x / w) * Math.PI * 4 + i) * 4;
          if (x === 0) ctx.moveTo(x, yy);
          else ctx.lineTo(x, yy);
        }
        ctx.stroke();
      }
    },
    { repeat: [1, 1] }
  );
}

export function makeBikeLaneTexture() {
  const rng = mulberry32(120);
  return makeCanvasTexture(
    256,
    256,
    (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, w, 0);
      g.addColorStop(0, '#d97862');
      g.addColorStop(0.5, '#e1846d');
      g.addColorStop(1, '#d97862');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      speckle(ctx, w, h, 600, ['#bf6550', '#f3a58c', '#e79279'], rng, 0.6, 2);
    },
    { repeat: [1, 1] }
  );
}

export function makeStripeTexture(colorA, colorB, count = 8) {
  return makeCanvasTexture(128, 128, (ctx, w, h) => {
    const sw = w / count;
    for (let i = 0; i < count; i++) {
      ctx.fillStyle = i % 2 === 0 ? colorA : colorB;
      ctx.fillRect(i * sw, 0, sw + 1, h);
    }
  });
}

export function makeShirtTexture(cfg) {
  const { base, mode = 'tropical', colors = ['#ffdc73', '#ff7a6e', '#f4f0dc'] } = cfg;
  const rng = mulberry32(
    [...(base + mode + colors.join(''))].reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 11) >>> 0
  );
  return makeCanvasTexture(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, w, h);
      if (mode === 'tropical') {
        for (let i = 0; i < 15; i++) {
          const x = rng() * w;
          const y = rng() * h;
          const a = rng() * Math.PI * 2;
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(a);
          ctx.fillStyle = colors[i % colors.length];
          ctx.beginPath();
          ctx.ellipse(0, 0, 29, 9.5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = 'rgba(6,64,65,.45)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(-27, 0);
          ctx.lineTo(27, 0);
          ctx.stroke();
          ctx.restore();
        }
        for (let i = 0; i < 5; i++) {
          const x = rng() * w;
          const y = rng() * h;
          ctx.fillStyle = colors[(i + 1) % colors.length];
          for (let p = 0; p < 5; p++) {
            const a = (p / 5) * Math.PI * 2;
            ctx.beginPath();
            ctx.ellipse(x + Math.cos(a) * 7, y + Math.sin(a) * 7, 7, 4, a, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.fillStyle = '#fff7c7';
          ctx.beginPath();
          ctx.arc(x, y, 3.5, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (mode === 'stripes') {
        ctx.lineWidth = 10;
        for (let i = -h; i < w + h; i += 26) {
          ctx.strokeStyle = colors[Math.floor(i / 26 + 100) % colors.length];
          ctx.beginPath();
          ctx.moveTo(i, 0);
          ctx.lineTo(i + h, h);
          ctx.stroke();
        }
      } else if (mode === 'dots') {
        for (let y = 16; y < h; y += 32) {
          for (let x = 16; x < w; x += 32) {
            ctx.fillStyle = colors[((x + y) / 32) % 2 ? 0 : 1];
            ctx.beginPath();
            ctx.arc(x + ((y / 32) % 2) * 12, y, 8, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      } else if (mode === 'floral') {
        for (let i = 0; i < 16; i++) {
          const x = rng() * w;
          const y = rng() * h;
          const r = 10 + rng() * 8;
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(rng() * 6);
          ctx.fillStyle = colors[i % colors.length];
          for (let p = 0; p < 5; p++) {
            ctx.rotate((Math.PI * 2) / 5);
            ctx.beginPath();
            ctx.ellipse(0, -r, r * 0.5, r * 0.85, 0, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.fillStyle = colors[(i + 2) % colors.length];
          ctx.beginPath();
          ctx.arc(0, 0, r * 0.36, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      } else if (mode === 'diamond') {
        for (let y = -16; y < h + 32; y += 30) {
          for (let x = -16; x < w + 32; x += 30) {
            ctx.save();
            ctx.translate(x + ((y / 30) % 2) * 15, y);
            ctx.rotate(Math.PI / 4);
            ctx.strokeStyle = colors[(x + y) % 2 ? 0 : 1];
            ctx.lineWidth = 4;
            ctx.strokeRect(-9, -9, 18, 18);
            ctx.restore();
          }
        }
      } else if (mode === 'uniform') {
        ctx.fillStyle = colors[0];
        ctx.fillRect(0, h * 0.45, w, 18);
        ctx.fillRect(0, h * 0.58, w, 8);
        ctx.fillStyle = colors[1];
        for (let x = 8; x < w; x += 28) ctx.fillRect(x, h * 0.22, 12, 6);
        ctx.fillStyle = 'rgba(255,255,255,.3)';
        for (let y = 16; y < h * 0.42; y += 22) ctx.fillRect(0, y, w, 2);
      } else if (mode === 'suit') {
        ctx.fillStyle = 'rgba(255,255,255,.13)';
        for (let y = 0; y < h; y += 12) ctx.fillRect(0, y, w, 1);
        ctx.strokeStyle = colors[1];
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 0);
        ctx.lineTo(w * 0.36, h * 0.75);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 0);
        ctx.lineTo(w * 0.64, h * 0.75);
        ctx.stroke();
        ctx.fillStyle = colors[0];
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 22);
        ctx.lineTo(w * 0.43, 80);
        ctx.lineTo(w * 0.52, 104);
        ctx.closePath();
        ctx.fill();
      }
    },
    { repeat: [2, 2] }
  );
}

export function makeSignTexture(options) {
  const {
    title = 'VICE BAY',
    sub = '',
    bg = '#13253d',
    fg = '#fff2d2',
    accent = '#ffcb58',
    border = '#ffcb58',
    width = 1024,
    height = 256,
    fontSize = 118,
    subSize = 34,
    font = 'Bungee',
    shadow = 'rgba(0,0,0,.32)',
    vignette = true,
    outline = null,
    arrow = '',
    radius = 26,
  } = options;
  return makeCanvasTexture(width, height, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    if (bg !== 'transparent') {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, bg);
      g.addColorStop(1, shade(bg, -18));
      ctx.fillStyle = g;
      roundRect(ctx, 6, 6, w - 12, h - 12, radius);
      ctx.fill();
      if (vignette) {
        const rg = ctx.createRadialGradient(w / 2, h / 2, h * 0.15, w / 2, h / 2, w * 0.7);
        rg.addColorStop(0, 'rgba(255,255,255,.08)');
        rg.addColorStop(1, 'rgba(0,0,0,.16)');
        ctx.fillStyle = rg;
        roundRect(ctx, 6, 6, w - 12, h - 12, radius);
        ctx.fill();
      }
      if (border) {
        ctx.strokeStyle = border;
        ctx.lineWidth = Math.max(5, height * 0.028);
        roundRect(ctx, 16, 16, w - 32, h - 32, Math.max(8, radius - 8));
        ctx.stroke();
        ctx.strokeStyle = 'rgba(255,255,255,.2)';
        ctx.lineWidth = 2;
        roundRect(ctx, 25, 25, w - 50, h - 50, Math.max(6, radius - 14));
        ctx.stroke();
      }
    }
    const hasSub = Boolean(sub);
    const mainY = hasSub ? h * 0.45 : h * 0.52;
    let size = fontSize;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `${size}px "${font}", "Arial Black", Impact, sans-serif`;
    while (ctx.measureText(title).width > w * 0.86 && size > 24) {
      size -= 3;
      ctx.font = `${size}px "${font}", "Arial Black", Impact, sans-serif`;
    }
    if (shadow) {
      ctx.fillStyle = shadow;
      ctx.fillText(title, w / 2 + 5, mainY + 7);
    }
    if (outline) {
      ctx.strokeStyle = outline;
      ctx.lineWidth = Math.max(5, size * 0.055);
      ctx.lineJoin = 'round';
      ctx.strokeText(title, w / 2, mainY);
    }
    ctx.fillStyle = fg;
    ctx.fillText(title, w / 2, mainY);
    if (hasSub) {
      const fs = Math.min(subSize, (w * 0.82) / Math.max(1, sub.length * 0.62));
      ctx.font = `700 ${fs}px "Outfit", "Arial", sans-serif`;
      if ('letterSpacing' in ctx) ctx.letterSpacing = '3px';
      ctx.fillStyle = accent;
      ctx.fillText(sub, w / 2, h * 0.79);
      if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
    }
    if (arrow) {
      ctx.fillStyle = accent;
      ctx.font = `700 ${h * 0.5}px "Arial Black", sans-serif`;
      ctx.fillText(arrow, w - 70, h * 0.52);
    }
  });
}

export function makeVerticalSignTexture(title, opts = {}) {
  const {
    bg = '#f7e1b5',
    fg = '#162d46',
    accent = '#ff7b60',
    border = '#162d46',
    width = 200,
    height = 720,
    sub = '',
  } = opts;
  return makeCanvasTexture(width, height, (ctx, w, h) => {
    ctx.fillStyle = bg;
    roundRect(ctx, 4, 4, w - 8, h - 8, 20);
    ctx.fill();
    ctx.strokeStyle = border;
    ctx.lineWidth = 10;
    roundRect(ctx, 12, 12, w - 24, h - 24, 14);
    ctx.stroke();
    const chars = title.replace(/\s+/g, '').split('');
    const step = (h - 80) / chars.length;
    const fs = Math.min(step * 0.86, w * 0.7);
    ctx.font = `${fs}px "Bungee", "Arial Black", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    chars.forEach((ch, i) => {
      ctx.fillStyle = 'rgba(0,0,0,.2)';
      ctx.fillText(ch, w / 2 + 4, 48 + step * (i + 0.5) + 4);
      ctx.fillStyle = i % 2 ? accent : fg;
      ctx.fillText(ch, w / 2, 48 + step * (i + 0.5));
    });
    if (sub) {
      ctx.fillStyle = accent;
      ctx.fillRect(26, 24, w - 52, 4);
    }
  });
}

export function shade(hex, amt) {
  const c = new THREE.Color(hex);
  c.offsetHSL(0, 0, amt / 255);
  return `#${c.getHexString()}`;
}

export function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

export function makeBikeStencilTexture(color = '#fff1c9') {
  return makeCanvasTexture(
    256,
    512,
    (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 15;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      // wheels
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.57, 56, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.80, 56, 0, Math.PI * 2);
      ctx.stroke();
      // frame
      ctx.beginPath();
      ctx.moveTo(w * 0.5, h * 0.57);
      ctx.lineTo(w * 0.5, h * 0.68);
      ctx.lineTo(w * 0.25, h * 0.80);
      ctx.lineTo(w * 0.46, h * 0.80);
      ctx.lineTo(w * 0.64, h * 0.69);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(w * 0.5, h * 0.57);
      ctx.lineTo(w * 0.76, h * 0.80);
      ctx.moveTo(w * 0.74, h * 0.68);
      ctx.lineTo(w * 0.55, h * 0.68);
      ctx.moveTo(w * 0.69, h * 0.64);
      ctx.lineTo(w * 0.84, h * 0.64);
      ctx.stroke();
      // arrow
      ctx.beginPath();
      ctx.moveTo(w * 0.5, h * 0.08);
      ctx.lineTo(w * 0.28, h * 0.31);
      ctx.lineTo(w * 0.42, h * 0.31);
      ctx.lineTo(w * 0.42, h * 0.43);
      ctx.lineTo(w * 0.58, h * 0.43);
      ctx.lineTo(w * 0.58, h * 0.31);
      ctx.lineTo(w * 0.72, h * 0.31);
      ctx.closePath();
      ctx.fill();
    },
    { anisotropy: 8 }
  );
}

export function makeMuralTexture() {
  return makeCanvasTexture(768, 1024, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#173b5a');
    g.addColorStop(0.55, '#147f95');
    g.addColorStop(1, '#f18a6c');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    // sun
    ctx.fillStyle = '#ffd76f';
    ctx.beginPath();
    ctx.arc(w * 0.72, h * 0.24, 100, 0, Math.PI * 2);
    ctx.fill();
    // waves
    const cols = ['#5ae0d0', '#20b7bf', '#ffbd5c', '#ff7180'];
    for (let i = 0; i < 7; i++) {
      ctx.fillStyle = cols[i % cols.length];
      ctx.globalAlpha = 0.85;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.58 + i * 46);
      for (let x = 0; x <= w; x += 16) {
        ctx.lineTo(x, h * 0.58 + i * 46 + Math.sin(x * 0.035 + i * 1.2) * 22);
      }
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    // big loose text
    ctx.save();
    ctx.translate(w * 0.5, h * 0.32);
    ctx.rotate(-0.06);
    ctx.textAlign = 'center';
    ctx.font = '106px "Bungee", "Arial Black", sans-serif';
    ctx.lineWidth = 18;
    ctx.strokeStyle = '#11263e';
    ctx.strokeText('NO QUESTIONS.', 0, 0);
    ctx.fillStyle = '#fff2d2';
    ctx.fillText('NO QUESTIONS.', 0, 0);
    ctx.font = '76px "Bungee", "Arial Black", sans-serif';
    ctx.strokeText('NO REFUNDS.', 0, 94);
    ctx.fillStyle = '#ffdb68';
    ctx.fillText('NO REFUNDS.', 0, 94);
    ctx.restore();
    ctx.font = '700 40px "Outfit", sans-serif';
    ctx.fillStyle = '#12253d';
    ctx.textAlign = 'center';
    ctx.fillText('BIG TUNA BUYS ANYTHING WITH TWO WHEELS', w / 2, h * 0.86);
    // decorative stars
    ctx.fillStyle = '#fff2d2';
    for (let i = 0; i < 10; i++) {
      const x = 40 + ((i * 97) % (w - 80));
      const y = 40 + ((i * 173) % 170);
      star(ctx, x, y, 12, 5, 2.4);
      ctx.fill();
    }
  });
}

function star(ctx, cx, cy, outer, inner, points) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 ? inner : outer;
    const a = (i * Math.PI) / points - Math.PI / 2;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

export function makeBeachBallTexture(colors = ['#ff6f69', '#fff2d2', '#22b8be', '#ffd35a', '#7a4bb3', '#fff2d2']) {
  return makeCanvasTexture(256, 128, (ctx, w, h) => {
    const sw = w / colors.length;
    colors.forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.fillRect(i * sw, 0, sw + 1, h);
    });
    ctx.fillStyle = '#fffaf0';
    ctx.beginPath();
    ctx.ellipse(w / 2, h / 2, 18, 16, 0, 0, Math.PI * 2);
    ctx.fill();
  });
}

export function makePosterTexture(kind = 'sun') {
  return makeCanvasTexture(768, 256, (ctx, w, h) => {
    if (kind === 'bike') {
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, '#ff835f');
      g.addColorStop(0.55, '#ffc65b');
      g.addColorStop(1, '#24b8b7');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#142843';
      ctx.font = '104px "Bungee", "Arial Black", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('RIDE THE', 38, 114);
      ctx.fillStyle = '#fff5df';
      ctx.strokeStyle = '#142843';
      ctx.lineWidth = 12;
      ctx.strokeText('COAST', 38, 220);
      ctx.fillText('COAST', 38, 220);
      ctx.fillStyle = 'rgba(255,255,255,.85)';
      ctx.beginPath();
      ctx.arc(640, 128, 82, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#142843';
      ctx.lineWidth = 12;
      ctx.beginPath();
      ctx.arc(640, 132, 54, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(552, 154, 30, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(552, 154);
      ctx.lineTo(610, 116);
      ctx.lineTo(654, 154);
      ctx.lineTo(598, 154);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(610, 116);
      ctx.lineTo(594, 84);
      ctx.lineTo(628, 82);
      ctx.stroke();
    } else {
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, '#fce6b8');
      g.addColorStop(1, '#ffba74');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#14324e';
      ctx.textAlign = 'center';
      ctx.font = '96px "Bungee", "Arial Black", sans-serif';
      ctx.fillText('VICE BAY', w / 2, 120);
      ctx.fillStyle = '#f15f62';
      ctx.font = '46px "Bungee", "Arial Black", sans-serif';
      ctx.fillText('SUN · SALT · PELICANS', w / 2, 196);
      ctx.strokeStyle = '#14324e';
      ctx.lineWidth = 6;
      ctx.strokeRect(14, 14, w - 28, h - 28);
    }
  });
}

export function makePlateTexture(text = 'SUNNY D.', bg = '#fff1d4', fg = '#142843') {
  return makeCanvasTexture(512, 160, (ctx, w, h) => {
    ctx.fillStyle = bg;
    roundRect(ctx, 6, 6, w - 12, h - 12, 24);
    ctx.fill();
    ctx.strokeStyle = fg;
    ctx.lineWidth = 8;
    roundRect(ctx, 16, 16, w - 32, h - 32, 18);
    ctx.stroke();
    ctx.fillStyle = fg;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    let fs = 68;
    ctx.font = `${fs}px "Bungee", "Arial Black", sans-serif`;
    while (ctx.measureText(text).width > w - 74 && fs > 24) {
      fs -= 3;
      ctx.font = `${fs}px "Bungee", "Arial Black", sans-serif`;
    }
    ctx.fillText(text, w / 2, h / 2 + 3);
  });
}

export function makeNetTexture() {
  return makeCanvasTexture(256, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(255,255,255,.88)';
    ctx.lineWidth = 2;
    for (let x = -h; x < w + h; x += 16) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + h * 0.55, h);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x - h * 0.55, h);
      ctx.stroke();
    }
  });
}

/* ---------------- FX sprite textures ---------------- */

export function makeFeatherTexture() {
  return makeCanvasTexture(128, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.rotate(-0.65);
    const g = ctx.createLinearGradient(0, -56, 0, 56);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(1, 'rgba(255,240,220,.92)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, -56);
    ctx.bezierCurveTo(28, -32, 26, 10, 0, 58);
    ctx.bezierCurveTo(-28, 16, -26, -30, 0, -56);
    ctx.fill();
    ctx.strokeStyle = 'rgba(120,100,90,.45)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, -53);
    ctx.lineTo(0, 64);
    ctx.stroke();
    ctx.lineWidth = 1.6;
    for (let i = -32; i < 32; i += 12) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(16, i - 8);
      ctx.moveTo(0, i);
      ctx.lineTo(-16, i - 8);
      ctx.stroke();
    }
    ctx.restore();
  });
}

export function makeGlowTexture() {
  return makeCanvasTexture(128, 128, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.25, 'rgba(255,255,255,.7)');
    g.addColorStop(0.6, 'rgba(255,255,255,.18)');
    g.addColorStop(0.84, 'rgba(255,255,255,.05)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });
}

export function makeSparkTexture() {
  return makeCanvasTexture(128, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.translate(w / 2, h / 2);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 62);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.25, 'rgba(255,255,255,.8)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const r = i % 2 ? 13 : 64;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
  });
}

export function makePuffTexture() {
  return makeCanvasTexture(128, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const g = ctx.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, 58);
    g.addColorStop(0, 'rgba(255,255,255,.95)');
    g.addColorStop(0.45, 'rgba(255,255,255,.55)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, 58, 0, Math.PI * 2);
    ctx.fill();
  });
}

export function makeStarSpriteTexture() {
  return makeCanvasTexture(128, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.translate(w / 2, h / 2);
    ctx.fillStyle = '#fff';
    ctx.strokeStyle = 'rgba(255,255,255,.6)';
    ctx.lineWidth = 5;
    ctx.lineJoin = 'round';
    star(ctx, 0, 0, 54, 24, 5);
    ctx.stroke();
    ctx.fill();
  });
}

export function makeCashTexture() {
  return makeCanvasTexture(128, 96, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#7ee09a';
    roundRect(ctx, 8, 16, 108, 60, 12);
    ctx.fill();
    ctx.strokeStyle = '#0e5a43';
    ctx.lineWidth = 5;
    roundRect(ctx, 14, 22, 96, 48, 8);
    ctx.stroke();
    ctx.fillStyle = '#fff5c9';
    ctx.beginPath();
    ctx.arc(61, 46, 19, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0e5a43';
    ctx.font = '34px "Bungee", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('$', 62, 48);
  });
}

export function makeDollarBadgeTexture(bg = '#ffd45a', fg = '#13263f') {
  return makeCanvasTexture(256, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, 108, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = fg;
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, 96, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = fg;
    ctx.font = '160px "Bungee", "Arial Black", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('$', w / 2, h / 2 + 12);
  });
}

export function makeSmokeTexture() {
  return makePuffTexture();
}

export function makeBubbleTexture() {
  return makeCanvasTexture(64, 64, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(255,255,255,.9)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, 24, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.35)';
    ctx.beginPath();
    ctx.arc(w / 2 - 7, h / 2 - 8, 6, 0, Math.PI * 2);
    ctx.fill();
  });
}

export function makeMusicNoteTexture() {
  return makeCanvasTexture(64, 64, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#fff';
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.ellipse(22, 46, 11, 8, -0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(32, 44);
    ctx.lineTo(32, 12);
    ctx.lineTo(52, 8);
    ctx.lineTo(52, 34);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(42, 38, 11, 8, -0.4, 0, Math.PI * 2);
    ctx.fill();
  });
}
