import { chromium } from 'playwright-core';
import fs from 'node:fs';

const outDir = 'shots';
fs.mkdirSync(outDir, { recursive: true });
const results = [];
const check = (name, ok, detail = '') => {
  results.push({ name, ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ' — ' + detail : ''}`);
};
const browser = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--ignore-gpu-blocklist', '--enable-gpu', '--autoplay-policy=no-user-gesture-required'],
});
const context = await browser.newContext({ viewport: { width: 1024, height: 700 }, deviceScaleFactor: 1 });
const page = await context.newPage();
const logs = [];
page.on('console', (msg) => {
  if (msg.type() === 'error' || msg.type() === 'warning') logs.push(`[${msg.type()}] ${msg.text()}`);
});
page.on('pageerror', (err) => logs.push(`[pageerror] ${err.stack || err.message}`));
const open = async () => {
  await page.goto('http://127.0.0.1:4173/?quality=low', { waitUntil: 'load', timeout: 60000 });
  await page.waitForFunction(() => window.__PV && window.__PV.getState().ready, null, { timeout: 30000 });
  if ((await page.evaluate(() => window.__PV.getState().mode)) === 'title') {
    await page.click('#titleStart');
    await page.waitForFunction(() => window.__PV.getState().mode === 'playing', null, { timeout: 15000 });
    await page.waitForTimeout(250);
  }
};
await open();
await page.evaluate(() => localStorage.removeItem('pelican-vice-save-v1'));
await open();
const state = () => page.evaluate(() => window.__PV.getState());
const sleep = (ms) => page.waitForTimeout(ms);
async function waitState(pred, timeout = 20000, label = '') {
  const start = Date.now();
  let s;
  while (Date.now() - start < timeout) {
    s = await state();
    if (pred(s)) return s;
    await sleep(70);
  }
  console.log('TIMEOUT', label, JSON.stringify(await state()).slice(0, 700));
  return await state();
}
async function teleport(x, z, yaw) {
  await page.evaluate(([px, pz, pyaw]) => window.__PV.teleport(px, pz, pyaw), [x, z, yaw]);
}
async function hideAndEvade(x = -24, z = -96) {
  const s = await state();
  if (s.wanted === 0) return s;
  await page.keyboard.up('KeyW');
  await teleport(x, z, Math.PI);
  return await waitState((v) => v.wanted === 0, 26000, 'evade hide');
}
async function snatchRival(id, hold = true) {
  let s = await state();
  const r = s.rivals.find((v) => v.id === id);
  await teleport(r.x + 4.8, r.z + 0.5, -Math.PI / 2);
  if (hold) await page.keyboard.down('KeyW');
  s = await waitState((x) => x.targetSnatch && x.targetSnatch.id === id, 16000, 'snatch ' + id);
  return s;
}

// ---- Arrow keys, reverse and rider-relative steering in reverse ----
let s = await state();
const x0 = s.player.x;
await page.keyboard.down('ArrowUp');
s = await waitState((x) => x.player.x < x0 - 2.5, 12000, 'ArrowUp');
await page.keyboard.up('ArrowUp');
check('ArrowUp pedals forward', s.player.x < x0 - 2.5, `x ${x0} → ${s.player.x}`);
const y0 = s.player.yaw;
await page.keyboard.down('ArrowRight');
s = await waitState((x) => x.player.yaw < y0 - 0.12, 7000, 'ArrowRight');
await page.keyboard.up('ArrowRight');
check('ArrowRight steers right', s.player.yaw < y0 - 0.12, `yaw ${y0} → ${s.player.yaw}`);
await page.keyboard.down('ArrowDown');
s = await waitState((x) => x.player.speed < -0.9, 10000, 'reverse');
await page.keyboard.up('ArrowDown');
check('ArrowDown brakes, then backs up', s.player.speed < -0.9, `speed ${s.player.speed}`);
const yr = s.player.yaw;
await page.keyboard.down('ArrowLeft');
s = await waitState((x) => x.player.yaw > yr + 0.06, 6000, 'reverse left');
await page.keyboard.up('ArrowLeft');
check('left input still turns left while reversing', s.player.yaw > yr + 0.06, `yaw ${yr} → ${s.player.yaw}`);

// ---- Mouse-clickable prompt + Shift boost ----
await page.keyboard.press('KeyP');
await waitState((x) => x.mode === 'paused', 4000);
await page.click('#restartBtn');
await waitState((x) => x.mode === 'playing', 15000);
await sleep(400);
await page.keyboard.down('KeyW');
await page.keyboard.down('ShiftLeft');
s = await waitState((x) => x.player.boosting, 7000, 'shift boost');
await page.keyboard.up('ShiftLeft');
await page.keyboard.up('KeyW');
check('Shift boosts just like Space', s.player.boosting, `boost ${s.player.boost}`);

s = await snatchRival('babs');
const snatchBtn = page.locator('#promptDock .prompt-btn[data-action="snatch"]');
check('snatch prompt is a clickable mouse button', (await snatchBtn.count()) === 1, await page.locator('#promptDock').innerText());
await snatchBtn.click();
s = await waitState((x) => x.hot && x.player.bikeId === 'mint', 8000, 'mouse snatch');
await page.keyboard.up('KeyW');
check('clicking the snatch prompt works', s.hot && s.player.bikeId === 'mint' && s.wanted >= 1, JSON.stringify({ bike: s.player.bikeId, wanted: s.wanted }));

// ---- Big Tuna refuses to buy while the patrol is watching ----
await teleport(-29.2, 19.2, Math.PI);
s = await waitState((x) => x.mode !== 'playing' || /TOO HOT|WATCHING/i.test(x.fenceBark || ''), 14000, 'fence blocked');
const fenceToast = await page.locator('#toasts').innerText();
check('fence ring refuses hot goods while wanted', s.mode === 'playing' && s.hot && s.shiftDeliveries === 0 && /TOO HOT|WATCHING/i.test(s.fenceBark || fenceToast), JSON.stringify({ bark: s.fenceBark, toast: fenceToast.slice(0, 160) }));

// ---- Camera does not enter the pawn shop when the rider faces the boulevard ----
s = await hideAndEvade();
await teleport(-29.2, 23.6, Math.PI);
await sleep(650);
s = await state();
check('camera boom pulls in instead of clipping into the building', s.camera.z < 26.01, JSON.stringify({ cam: s.camera, pawnFrontZ: 26 }));

// ---- Upgrade then swap-and-ditch a cheaper ride ----
s = await snatchRival('countess');
await page.keyboard.press('KeyE');
s = await waitState((x) => x.player.bikeId === 'royal', 8000, 'snatch countess');
await page.keyboard.up('KeyW');
check('snatching the Countess upgrades to Royal Pouch', s.player.bikeId === 'royal' && s.hotValue === 4800, JSON.stringify({ bike: s.player.bikeId, value: s.hotValue, wanted: s.wanted }));
await sleep(120);
await page.screenshot({ path: `${outDir}/extra-royal.png` });
s = await state();
const sc = s.rivals.find((v) => v.id === 'scooter');
await teleport(sc.x + 4.8, sc.z + 0.5, -Math.PI / 2);
await page.keyboard.down('KeyW');
s = await waitState((x) => x.targetSnatch && x.targetSnatch.id === 'scooter', 15000, 'scooter swap readiness');
const swapText = await page.locator('#promptDock').innerText();
check('cheaper target prompt warns about the swap', /SWAP & DITCH \$4,800/i.test(swapText), swapText.replace(/\n/g, ' | '));
await page.locator('#promptDock .prompt-btn[data-action="snatch"]').click();
s = await waitState((x) => x.player.bikeId === 'boom', 8000, 'scooter swap');
await page.keyboard.up('KeyW');
check('swapping ditches the pricier bike for Boom Box', s.player.bikeId === 'boom' && s.hotValue === 1400, JSON.stringify({ bike: s.player.bikeId, value: s.hotValue }));

// ---- Kick a patrol, then lose them ----
await page.keyboard.up('KeyW');
await page.keyboard.down('KeyW');
s = await hideAndEvade();
await page.keyboard.up('KeyW');
await sleep(200);
s = await state();
const cop = s.patrols[0];
await teleport(cop.x + 3.1, cop.z, -Math.PI / 2);
s = await waitState((x) => x.targetKick && x.targetKick.kind === 'patrol', 2500, 'cop kick ready');
const beforeKicks = s.shiftKicks;
const beforeBoost = s.player.boost;
if (s.targetKick && s.targetKick.kind === 'patrol') await page.keyboard.press('KeyF');
s = await waitState((x) => x.shiftKicks > beforeKicks, 5000, 'cop kicked');
const stunned = s.patrols.some((p) => p.state === 'stunned');
check('F stuns a patrol and tops up boost', stunned && s.shiftKicks > beforeKicks && s.player.boost >= beforeBoost, JSON.stringify({ kicks: s.shiftKicks, boost: s.player.boost, patrols: s.patrols }));
check('kicking a cop raises heat', s.wanted >= 1, `wanted ${s.wanted}`);

// ---- Pause settings & persistence ----
await page.keyboard.press('KeyP');
await waitState((x) => x.mode === 'paused', 4000);
await page.locator('#musicSlider').evaluate((el) => {
  el.value = '30';
  el.dispatchEvent(new Event('input', { bubbles: true }));
});
await page.locator('#sfxSlider').evaluate((el) => {
  el.value = '50';
  el.dispatchEvent(new Event('input', { bubbles: true }));
});
await page.click('#muteToggle');
await page.click('#touchToggle');
s = await state();
check('pause sliders, mute and touch toggle update settings', s.settings.music === 0.3 && s.settings.sfx === 0.5 && s.settings.muted === true && s.settings.touchMode === 'on' && s.touch === true, JSON.stringify(s.settings));
const touchVisible = await page.locator('#touchControls').evaluate((el) => getComputedStyle(el).display);
check('touch controls can be forced on for hybrid devices', touchVisible === 'flex', touchVisible);
await page.screenshot({ path: `${outDir}/extra-pause-touch.png` });
await page.click('#touchToggle'); // on → off
await page.click('#touchToggle'); // off → auto
await page.click('#resumeBtn');
await waitState((x) => x.mode === 'playing', 4000);
await page.keyboard.down('KeyW');
const sBeforeReload = await hideAndEvade();
await page.keyboard.up('KeyW');
const bankBefore = sBeforeReload.shiftBank;
await page.keyboard.press('KeyP');
await waitState((x) => x.mode === 'paused', 4000);
await page.click('#restartBtn');
await waitState((x) => x.mode === 'playing', 12000);
await sleep(400);
await open();
await sleep(300);
s = await state();
check('settings survive a page reload', s.settings.music === 0.3 && s.settings.sfx === 0.5 && s.settings.muted === true, JSON.stringify(s.settings));
check('career best survives a page reload', s.career.bestShift >= Math.max(150, bankBefore) && s.career.totalBanked >= 150, JSON.stringify(s.career));

const summary = { passed: results.filter((r) => r.ok).length, total: results.length, results };
fs.writeFileSync(`${outDir}/extra-results.json`, JSON.stringify({ summary, logs }, null, 2));
console.log(`SUMMARY ${summary.passed}/${summary.total}`);
console.log('LOGS', [...new Set(logs)].slice(0, 15).join('\n'));
await browser.close();
process.exit(summary.passed === summary.total ? 0 : 1);
