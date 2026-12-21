import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
const page = await browser.newPage({ viewport: { width: 960, height: 600 } });
const errs = [];
page.on('pageerror', (e) => errs.push(e.message));
await page.goto('http://127.0.0.1:4173/?quality=low', { waitUntil: 'load' });
await page.waitForFunction(() => window.__PV && window.__PV.getState().ready, null, { timeout: 30000 });
if ((await page.evaluate(() => window.__PV.getState().mode)) === 'title') {
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => window.__PV.getState().mode === 'playing', null, { timeout: 15000 });
  await page.waitForTimeout(300);
}
const state = () => page.evaluate(() => window.__PV.getState());
const sleep = (ms) => page.waitForTimeout(ms);
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
let held = new Set();
const setKey = async (code, on) => {
  if (on && !held.has(code)) {
    held.add(code);
    await page.keyboard.down(code);
  } else if (!on && held.has(code)) {
    held.delete(code);
    await page.keyboard.up(code);
  }
};
await setKey('KeyW', true);
const start = Date.now();
let s;
let grabbed = false;
while (Date.now() - start < 35000) {
  s = await state();
  if (s.mode !== 'playing') break;
  if (s.hot) { grabbed = true; break; }
  if (s.targetSnatch && s.targetSnatch.id === 'babs') {
    await page.keyboard.press('KeyE');
    await sleep(300);
    s = await state();
    grabbed = s.hot;
    break;
  }
  const b = s.rivals.find((r) => r.id === 'babs');
  const p = s.player;
  const desired = Math.atan2(b.x - p.x, b.z - p.z);
  const diff = wrap(desired - p.yaw);
  const DEAD = 0.07;
  await setKey('KeyD', diff < -DEAD);
  await setKey('KeyA', diff > DEAD);
  // brake a little if very close and not yet snatchable
  const dist = Math.hypot(b.x - p.x, b.z - p.z);
  await setKey('KeyS', dist < 6 && !s.targetSnatch && p.speed > b.value * 0 + 10);
  await sleep(70);
}
await setKey('KeyW', false);
await setKey('KeyA', false);
await setKey('KeyD', false);
await setKey('KeyS', false);
s = await state();
console.log(JSON.stringify({ grabbed, mode: s.mode, bike: s.player.bikeId, hot: s.hot, wanted: s.wanted, x: s.player.x, z: s.player.z, secs: ((Date.now() - start) / 1000).toFixed(1), errs }));
await browser.close();
process.exit(grabbed ? 0 : 1);
