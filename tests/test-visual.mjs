import { chromium } from 'playwright-core';
import fs from 'node:fs';

fs.mkdirSync('shots', { recursive: true });
const browser = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--ignore-gpu-blocklist', '--enable-gpu', '--autoplay-policy=no-user-gesture-required'],
});
const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const page = await context.newPage();
const logs = [];
page.on('console', (m) => {
  if (m.type() === 'error' || m.type() === 'warning') logs.push(`[${m.type()}] ${m.text()}`);
});
page.on('pageerror', (e) => logs.push(`[pageerror] ${e.stack || e.message}`));
await page.goto('http://127.0.0.1:4173/', { waitUntil: 'load', timeout: 60000 });
await page.waitForFunction(() => window.__PV && window.__PV.getState().ready, null, { timeout: 30000 });
const state = () => page.evaluate(() => window.__PV.getState());
const sleep = (ms) => page.waitForTimeout(ms);
async function waitState(pred, timeout = 25000, label = '') {
  const start = Date.now();
  let s;
  while (Date.now() - start < timeout) {
    s = await state();
    if (pred(s)) return s;
    await sleep(100);
  }
  console.log('TIMEOUT', label, JSON.stringify(await state()).slice(0, 500));
  return await state();
}

// 1. Cinematic title card (live 3D pier vista behind the HTML artwork).
await sleep(2400);
await page.screenshot({ path: 'shots/stage-title.png' });
console.log('TITLE', JSON.stringify({ mode: (await state()).mode, perf: await page.evaluate(() => window.__PV.getPerf()) }));

// 2. Start shift 1 and let the welcome toast arrive.
await page.click('#titleStart');
await page.waitForFunction(() => window.__PV.getState().mode === 'playing', null, { timeout: 20000 });
await sleep(2600);
await page.screenshot({ path: 'shots/stage-start.png' });
await sleep(3100);
await page.screenshot({ path: 'shots/stage-start-clean.png' });

// 3. Line up on Babs, hold the prompt, snatch her Mint Condition.
let s = await state();
const b = s.rivals.find((r) => r.id === 'babs');
await page.evaluate(([x, z, yaw]) => window.__PV.teleport(x, z, yaw), [b.x + 4.8, b.z + 0.5, -Math.PI / 2]);
await page.keyboard.down('KeyW');
s = await waitState((x) => x.targetSnatch && x.targetSnatch.id === 'babs', 25000, 'snatch ready');
// Snatch immediately: under software rendering a screenshot here would let
// Babs ride out of reach before the key press lands.
await page.keyboard.press('KeyE');
await page.keyboard.up('KeyW');
s = await waitState((x) => x.hot && x.player.bikeId === 'mint', 10000, 'snatched');
await sleep(160);
await page.screenshot({ path: 'shots/stage-snatch.png' });
await sleep(900);
await page.screenshot({ path: 'shots/stage-heat.png' });

// 4. Pause card on top of the chase.
await page.keyboard.press('KeyP');
await waitState((x) => x.mode === 'paused', 5000, 'paused');
await sleep(500);
await page.screenshot({ path: 'shots/stage-pause.png' });
const final = await state();
console.log('FINAL', JSON.stringify({ mode: final.mode, hot: final.hot, bike: final.player.bikeId, wanted: final.wanted }));
console.log('PERF', JSON.stringify(await page.evaluate(() => window.__PV.getPerf())));
console.log('LOGS', [...new Set(logs)].join('\n'));
await browser.close();
