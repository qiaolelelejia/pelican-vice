import { chromium } from 'playwright-core';
import fs from 'node:fs';

const outDir = 'shots';
fs.mkdirSync(outDir, { recursive: true });
const results = [];
const check = (name, ok, detail = '') => {
  results.push({ name, ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ' — ' + detail : ''}`);
};
const mode = process.argv[2] || 'landscape';
const dims = mode === 'portrait' ? { width: 390, height: 844 } : mode === 'small' ? { width: 667, height: 375 } : { width: 844, height: 390 };
const browser = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--ignore-gpu-blocklist', '--enable-gpu', '--autoplay-policy=no-user-gesture-required'],
});
const context = await browser.newContext({ viewport: dims, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
const page = await context.newPage();
const logs = [];
page.on('console', (msg) => {
  if (msg.type() === 'error' || msg.type() === 'warning') logs.push(`[${msg.type()}] ${msg.text()}`);
});
page.on('pageerror', (err) => logs.push(`[pageerror] ${err.stack || err.message}`));
const hq = process.argv.includes('--hq');
await page.goto(`http://127.0.0.1:4173/${hq ? '' : '?quality=low'}`, { waitUntil: 'load', timeout: 60000 });
await page.waitForFunction(() => window.__PV && window.__PV.getState().ready, null, { timeout: 30000 });
const state = () => page.evaluate(() => window.__PV.getState());
const sleep = (ms) => page.waitForTimeout(ms);
async function waitState(pred, timeout = 18000, label = '') {
  const start = Date.now();
  let s;
  while (Date.now() - start < timeout) {
    s = await state();
    if (pred(s)) return s;
    await sleep(80);
  }
  console.log('TIMEOUT', label, JSON.stringify(await state()).slice(0, 700));
  return await state();
}
async function hold(selector, type = 'pointerdown') {
  await page.locator(selector).dispatchEvent(type, { pointerId: 11, pointerType: 'touch', isPrimary: true, button: 0, buttons: 1 });
}
async function release(selector) {
  await page.locator(selector).dispatchEvent('pointerup', { pointerId: 11, pointerType: 'touch', isPrimary: true, button: 0, buttons: 0 });
}
const boxes = () =>
  page.evaluate(() => {
    const sel = ['#brandCard', '.objective-card', '.bank-card', '#rideCard', '#mapCard', '#promptDock', '#touchControls', '.touch-left', '.touch-right', '.touch-actions', '.touch-drive'];
    const out = {};
    for (const s of sel) {
      const el = document.querySelector(s);
      if (!el) continue;
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      out[s] = { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height), display: cs.display, vis: cs.visibility };
    }
    return { vw: innerWidth, vh: innerHeight, boxes: out, touchMode: document.body.classList.contains('touch-mode'), coarse: matchMedia('(pointer: coarse)').matches, maxTouch: navigator.maxTouchPoints };
  });

let s = await state();
check('phone opens on the cinematic title screen', s.mode === 'title' && s.touch, s.mode);
await page.screenshot({ path: `${outDir}/mobile-${mode}${hq ? '-hq' : ''}-title.png` });
await page.locator('#titleStart').tap();
s = await waitState((x) => x.mode === 'playing', 16000, 'phone title start');
await sleep(350);
s = await state();
let info = await boxes();
console.log('INFO', JSON.stringify(info));
check('touch mode auto-detects on phone', s.touch && info.touchMode, JSON.stringify({ touch: s.touch, coarse: info.coarse, maxTouch: info.maxTouch }));
await page.screenshot({ path: `${outDir}/mobile-${mode}${hq ? '-hq' : ''}-start.png` });
const gas = '[data-hold="gas"]';
const right = '[data-hold="right"]';
const snatch = '#touchSnatch';
const x0 = s.player.x;
const yaw0 = s.player.yaw;
await hold(gas);
s = await waitState((x) => x.player.x < x0 - 2.5, 12000, 'touch gas');
check('touch pedal accelerates', s.player.x < x0 - 2.5 && s.player.speed > 4.5, `x ${x0} → ${s.player.x}`);
await hold(right);
s = await waitState((x) => x.player.yaw < yaw0 - 0.12, 7000, 'touch steer right');
await release(right);
check('touch right steers right from rider POV', s.player.yaw < yaw0 - 0.12, `yaw ${yaw0} → ${s.player.yaw}`);
await release(gas);

// teleport alongside Babs and grab using the touch snatch button
s = await state();
const b = s.rivals.find((r) => r.id === 'babs');
await page.evaluate(([x, z, yaw]) => window.__PV.teleport(x, z, yaw), [b.x + 4.5, b.z + 0.6, -Math.PI / 2]);
await hold(gas);
s = await waitState((x) => x.targetSnatch && x.targetSnatch.id === 'babs', 16000, 'touch snatch ready');
const readyClass = await page.locator(snatch).evaluate((el) => el.classList.contains('ready'));
check('contextual snatch button lights up in range', readyClass, JSON.stringify(s.targetSnatch));
await page.screenshot({ path: `${outDir}/mobile-${mode}-ready.png` });
await hold(snatch);
await page.locator(snatch).dispatchEvent('pointerup', { pointerId: 12, pointerType: 'touch', isPrimary: true, button: 0, buttons: 0 });
s = await waitState((x) => x.hot && x.player.bikeId === 'mint', 8000, 'touch snatch');
await release(gas);
check('touch snatch grabs Babs’s bike', s.hot && s.player.bikeId === 'mint' && s.wanted >= 1, JSON.stringify({ bike: s.player.bikeId, hot: s.hot, wanted: s.wanted }));
await sleep(300);
await page.screenshot({ path: `${outDir}/mobile-${mode}-heat.png` });

// pause menu on phone
await page.locator('#pauseBtn').tap();
await sleep(500);
s = await state();
check('phone pause opens', s.mode === 'paused');
await page.screenshot({ path: `${outDir}/mobile-${mode}-pause.png` });
const pauseInfo = await page.evaluate(() => {
  const card = document.querySelector('.pause-card');
  const r = card.getBoundingClientRect();
  const btn = document.getElementById('resumeBtn').getBoundingClientRect();
  return { card: { x: r.x, y: r.y, w: r.width, h: r.height, scrollH: card.scrollHeight, clientH: card.clientHeight }, resume: { x: btn.x, y: btn.y, w: btn.width, h: btn.height }, vw: innerWidth, vh: innerHeight };
});
console.log('PAUSEINFO', JSON.stringify(pauseInfo));
check('pause modal fits inside phone viewport', pauseInfo.card.x >= 0 && pauseInfo.card.y >= 0 && pauseInfo.card.x + pauseInfo.card.w <= pauseInfo.vw + 1 && pauseInfo.card.y + pauseInfo.card.h <= pauseInfo.vh + 1, JSON.stringify(pauseInfo.card));
await page.locator('#resumeBtn').tap();
s = await waitState((x) => x.mode === 'playing', 4000, 'resume phone');
check('phone resume works', s.mode === 'playing');

const summary = { passed: results.filter((r) => r.ok).length, total: results.length, results };
fs.writeFileSync(`${outDir}/mobile-${mode}-results.json`, JSON.stringify({ summary, logs, info, pauseInfo }, null, 2));
console.log(`SUMMARY ${summary.passed}/${summary.total}`);
console.log('LOGS', [...new Set(logs)].slice(0, 20).join('\n'));
await browser.close();
