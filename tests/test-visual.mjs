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
async function waitState(pred, timeout = 25000) {
  const start = Date.now();
  let s;
  while (Date.now() - start < timeout) {
    s = await state();
    if (pred(s)) return s;
    await sleep(100);
  }
  return await state();
}
await sleep(1300);
await page.screenshot({ path: 'shots/stage-start.png' });
// wait for the intro + welcome toast to clear, then capture clean start
await sleep(5000);
await page.screenshot({ path: 'shots/stage-start-clean.png' });

let s = await state();
const b = s.rivals.find((r) => r.id === 'babs');
await page.evaluate(([x, z, yaw]) => window.__PV.teleport(x, z, yaw), [b.x + 4.6, b.z + 0.5, -Math.PI / 2]);
await page.keyboard.down('KeyW');
s = await waitState((x) => x.targetSnatch && x.targetSnatch.id === 'babs', 20000);
await page.keyboard.press('KeyE');
s = await waitState((x) => x.hot && x.player.bikeId === 'mint', 10000);
await sleep(120);
await page.screenshot({ path: 'shots/stage-snatch.png' });
await page.keyboard.up('KeyW');
await sleep(750);
await page.screenshot({ path: 'shots/stage-heat.png' });
await page.keyboard.press('KeyP');
await waitState((x) => x.mode === 'paused', 4000);
await sleep(450);
await page.screenshot({ path: 'shots/stage-pause.png' });
console.log('STATE', JSON.stringify(await state()).slice(0, 600));
console.log('PERF', JSON.stringify(await page.evaluate(() => window.__PV.getPerf())));
console.log('LOGS', [...new Set(logs)].join('\n'));
await browser.close();
