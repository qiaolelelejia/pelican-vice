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
const context = await browser.newContext({ viewport: { width: 960, height: 600 }, deviceScaleFactor: 1 });
const page = await context.newPage();
const logs = [];
page.on('console', (msg) => {
  if (msg.type() === 'error' || msg.type() === 'warning') logs.push(`[${msg.type()}] ${msg.text()}`);
});
page.on('pageerror', (err) => logs.push(`[pageerror] ${err.stack || err.message}`));
await page.goto('http://127.0.0.1:4173/?quality=low', { waitUntil: 'load', timeout: 60000 });
await page.waitForFunction(() => window.__PV && window.__PV.getState().ready, null, { timeout: 30000 });

const state = () => page.evaluate(() => window.__PV.getState());
const sleep = (ms) => page.waitForTimeout(ms);
async function waitState(predicate, timeout = 20000, label = '') {
  const start = Date.now();
  let s;
  while (Date.now() - start < timeout) {
    s = await state();
    if (predicate(s)) return s;
    await sleep(80);
  }
  console.log('TIMEOUT', label, JSON.stringify(await state()).slice(0, 900));
  return await state();
}
async function teleport(x, z, yaw) {
  await page.evaluate(([px, pz, pyaw]) => window.__PV.teleport(px, pz, pyaw), [x, z, yaw]);
}
async function raceReset() {
  // cleanly start a fresh shift through the real pause → restart UI if needed
  const s = await state();
  if (s.mode === 'playing') {
    await page.keyboard.press('KeyP');
    await waitState((x) => x.mode === 'paused', 5000, 'pause for reset');
  }
  if ((await state()).mode === 'paused') {
    await page.click('#restartBtn');
    await waitState((x) => x.mode === 'playing', 12000, 'reset playing');
    await sleep(500);
  }
}

let s = await state();
check('opens on the cinematic title screen before the ride', s.mode === 'title', s.mode);
await page.click('#titleStart');
s = await waitState((x) => x.mode === 'playing', 15000, 'start from title');
await sleep(350);
s = await state();
check('starts in the street on a bicycle', s.mode === 'playing' && s.player.bikeId === 'sunny' && s.player.speed > 0, JSON.stringify(s.player));
const babs0 = s.rivals.find((r) => r.id === 'babs');
check('first victim Babs is close ahead', babs0 && Math.abs(babs0.x - s.player.x) < 24 && Math.abs(babs0.z - s.player.z) < 6, JSON.stringify(babs0));
check('audio context unlocks on first key', s.audio.ctx === 'locked' || s.audio.ctx === 'running', s.audio.ctx);

// ---- Pedalling + steering from rider POV ----
const x0 = s.player.x;
await page.keyboard.down('KeyW');
s = await waitState((x) => x.player.x < x0 - 3, 10000, 'W moves west');
check('W pedals forward', s.player.x < x0 - 3 && s.player.speed > 4, `x ${x0} → ${s.player.x}, speed ${s.player.speed}`);
check('audio runs after gesture', s.audio.ctx === 'running', s.audio.ctx);
const yawA = s.player.yaw;
await page.keyboard.down('KeyD');
s = await waitState((x) => x.player.yaw < yawA - 0.12, 6000, 'D turns right');
await page.keyboard.up('KeyD');
check('D steers right from rider POV', s.player.yaw < yawA - 0.12, `yaw ${yawA} → ${s.player.yaw}`);
const yawB = s.player.yaw;
await page.keyboard.down('KeyA');
s = await waitState((x) => x.player.yaw > yawB + 0.12, 6000, 'A turns left');
await page.keyboard.up('KeyA');
check('A steers left from rider POV', s.player.yaw > yawB + 0.12, `yaw ${yawB} → ${s.player.yaw}`);
await page.keyboard.up('KeyW');

// ---- Boost ----
await raceReset();
s = await state();
const boost0 = s.player.boost;
await page.keyboard.down('KeyW');
await page.keyboard.down('Space');
s = await waitState((x) => x.player.boosting && x.player.boost < boost0 - 8, 8000, 'boost');
check('boost engages and drains fish-oil', s.player.boosting && s.player.boost < boost0 - 8, `boost ${boost0} → ${s.player.boost}`);
await page.keyboard.up('Space');
await page.keyboard.up('KeyW');
await sleep(200);

// ---- Snatch Babs ----
await raceReset();
s = await state();
const b = s.rivals.find((r) => r.id === 'babs');
await teleport(b.x + 5, b.z + 0.8, -Math.PI / 2);
await page.keyboard.down('KeyW');
s = await waitState((x) => x.targetSnatch && x.targetSnatch.id === 'babs', 15000, 'snatch readiness');
check('Babs becomes snatchable alongside', Boolean(s.targetSnatch && s.targetSnatch.id === 'babs'), JSON.stringify(s.targetSnatch));
await page.keyboard.press('KeyE');
s = await waitState((x) => x.hot && x.shiftLifted >= 1 && x.wanted >= 1, 8000, 'snatched');
check('E snatches her Mint Condition', s.player.bikeId === 'mint' && s.hot && s.hotValue === 900 && s.shiftLifted === 1, JSON.stringify({ bike: s.player.bikeId, hot: s.hot, value: s.hotValue }));
check('theft raises heat and starts patrol mode', s.wanted >= 1 && s.patrols.some((p) => p.state === 'chase' || p.state === 'search'), JSON.stringify(s.patrols));
await sleep(500);
await page.screenshot({ path: `${outDir}/flow-heat.png` });
await page.keyboard.up('KeyW');

// ---- Break line of sight behind buildings; should become OFF THE HOOK ----
await page.keyboard.down('KeyW');
await teleport(-29.2, 24.2, -Math.PI / 2);
await page.keyboard.up('KeyW');
s = await waitState((x) => x.wanted === 0, 25000, 'evade');
check('breaking line of sight loses the patrol', s.wanted === 0, JSON.stringify({ wanted: s.wanted, patrols: s.patrols }));
check('clean getaway bonus is banked', s.shiftBank >= 150, `shiftBank ${s.shiftBank}`);
await sleep(400);

// ---- Roll into the fence ring ----
await teleport(-29.2, 23.0, Math.PI);
await page.keyboard.down('KeyW');
s = await waitState((x) => x.shiftDeliveries >= 1 && !x.hot, 12000, 'fence delivery');
await page.keyboard.up('KeyW');
check('Big Tuna buys the hot bike with no questions', s.shiftDeliveries === 1 && !s.hot && s.shiftBank >= 1050 && s.player.bikeId === 'loaner', JSON.stringify({ bank: s.shiftBank, bike: s.player.bikeId, deliveries: s.shiftDeliveries }));
await page.screenshot({ path: `${outDir}/flow-sold.png` });

// ---- Kick a rider and scoop the riderless bike ----
s = await state();
const scooter = s.rivals.find((r) => r.id === 'scooter');
await teleport(scooter.x + 3.2, scooter.z + 0.5, -Math.PI / 2 + 0.05);
await page.keyboard.down('KeyW');
s = await waitState((x) => x.targetKick && x.targetKick.id === 'scooter', 9000, 'kick readiness');
check('rider becomes kickable alongside', Boolean(s.targetKick && s.targetKick.id === 'scooter'), JSON.stringify(s.targetKick));
await page.keyboard.press('KeyF');
s = await waitState((x) => x.shiftKicks >= 1, 5000, 'kick landed');
const scAfter = s.rivals.find((r) => r.id === 'scooter');
check('F sends the rider tumbling off the bike', s.shiftKicks >= 1 && scAfter.state === 'loose', JSON.stringify(scAfter));
s = await waitState((x) => x.targetSnatch && x.targetSnatch.loose && x.targetSnatch.id === 'scooter', 6000, 'riderless grab');
check('riderless bike is offered as a grab', Boolean(s.targetSnatch && s.targetSnatch.loose), JSON.stringify(s.targetSnatch));
await page.keyboard.press('KeyE');
s = await waitState((x) => x.player.bikeId === 'boom' && x.hot, 6000, 'riderless grabbed');
await page.keyboard.up('KeyW');
check('E grabs the riderless Boom Box', s.player.bikeId === 'boom' && s.hot && s.hotValue === 1400, JSON.stringify({ bike: s.player.bikeId, hot: s.hot, value: s.hotValue }));
await page.screenshot({ path: `${outDir}/flow-boom.png` });

// ---- Get busted: sit still near the patrol ----
await teleport(0, 1.0, -Math.PI / 2);
await sleep(150);
// Put the player right beside the nearest searching/chasing cop so the cuffs can land.
s = await state();
const cop = s.patrols.find((p) => p.state === 'chase' || p.state === 'search') || s.patrols[0];
await teleport(cop.x + 2.4, cop.z, -Math.PI / 2);
s = await waitState((x) => x.mode === 'busted', 25000, 'busted');
check('stopping beside the patrol gets you busted', s.mode === 'busted', JSON.stringify({ mode: s.mode, wanted: s.wanted, bustMeter: s.bustMeter }));
const bankAtBust = s.shiftBank;
await sleep(500);
await page.screenshot({ path: `${outDir}/flow-busted.png` });
const bustedVisible = await page.locator('#bustedScreen.open').count();
check('busted modal is shown', bustedVisible === 1);
check('career totals update on bust', s.career.runs >= 1 && s.career.bestShift >= Math.max(900, bankAtBust), JSON.stringify(s.career));

// ---- Restart with R ----
await page.keyboard.press('KeyR');
s = await waitState((x) => x.mode === 'playing' && x.shiftBank === 0 && x.player.bikeId === 'sunny', 15000, 'restart via R');
check('R restarts a fresh shift on Sunny D.', s.mode === 'playing' && s.shiftBank === 0 && s.shiftLifted === 0 && s.player.bikeId === 'sunny' && s.wanted === 0, JSON.stringify({ mode: s.mode, bank: s.shiftBank, bike: s.player.bikeId }));
check('restart preserves career best', s.career.bestShift >= 900, JSON.stringify(s.career));
await sleep(700);
await page.screenshot({ path: `${outDir}/flow-restarted.png` });

// ---- Pause menu + resume ----
await page.keyboard.press('KeyP');
s = await waitState((x) => x.mode === 'paused', 4000, 'paused');
const pauseOpen = await page.locator('#pauseScreen.open').count();
check('P opens the pause menu', s.mode === 'paused' && pauseOpen === 1);
await sleep(350);
await page.screenshot({ path: `${outDir}/flow-pause.png` });
await page.click('#resumeBtn');
s = await waitState((x) => x.mode === 'playing', 4000, 'resumed');
check('Resume button returns to the ride', s.mode === 'playing');

const summary = { passed: results.filter((r) => r.ok).length, total: results.length, results, career: (await state()).career };
fs.writeFileSync(`${outDir}/flow-results.json`, JSON.stringify({ summary, logs }, null, 2));
console.log(`SUMMARY ${summary.passed}/${summary.total}`);
console.log('LOGS', [...new Set(logs)].slice(0, 20).join('\n'));
await browser.close();
process.exit(summary.passed === summary.total ? 0 : 1);
