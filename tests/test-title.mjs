import { chromium } from 'playwright-core';
import fs from 'node:fs';

fs.mkdirSync('shots', { recursive: true });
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
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const logs = [];
page.on('console', (msg) => {
  if (msg.type() === 'error' || msg.type() === 'warning') logs.push(`[${msg.type()}] ${msg.text()}`);
});
page.on('pageerror', (err) => logs.push(`[pageerror] ${err.stack || err.message}`));
await page.goto('http://127.0.0.1:4173/?quality=low', { waitUntil: 'load', timeout: 60000 });
await page.waitForFunction(() => window.__PV && window.__PV.getState().ready, null, { timeout: 30000 });
const state = () => page.evaluate(() => window.__PV.getState());
const sleep = (ms) => page.waitForTimeout(ms);
async function waitState(pred, timeout = 15000, label = '') {
  const start = Date.now();
  let s;
  while (Date.now() - start < timeout) {
    s = await state();
    if (pred(s)) return s;
    await sleep(80);
  }
  console.log('TIMEOUT', label, JSON.stringify(await state()).slice(0, 600));
  return await state();
}

let s = await state();
check('loads onto the title card', s.mode === 'title' && (await page.locator('#titleScreen.open').count()) === 1, s.mode);
const hudHidden = await page.locator('#hud').evaluate((el) => getComputedStyle(el).display === 'none');
check('gameplay HUD stays hidden behind the title card', hudHidden);
const copy = await page.evaluate(() => ({
  cta: document.getElementById('titleStartLabel').textContent,
  hint: document.getElementById('titleStartHint').textContent,
  rank: document.getElementById('titleRank').textContent,
  bank: document.getElementById('titleBanked').textContent,
  best: document.getElementById('titleBest').textContent,
  lifted: document.getElementById('titleLifted').textContent,
}));
check('title shows first-shift call to action and career strip', copy.cta === 'START RIDING' && copy.hint.includes('SHIFT 1') && copy.rank === 'SUNBURNT ROOKIE' && copy.bank === '$0', JSON.stringify(copy));
await sleep(700);
await page.screenshot({ path: 'shots/title-test.png' });
await page.click('#titleHow');
await sleep(200);
check('How to Play opens from the title card', (await page.locator('#titleHowPanel.open').count()) === 1);
await sleep(280);
await page.screenshot({ path: 'shots/title-how.png' });
const focusedClose = await page.evaluate(() => document.activeElement && document.activeElement.id);
check('How to Play moves focus to its close button', focusedClose === 'titleHowClose', focusedClose);
await page.keyboard.press('Escape');
await sleep(120);
check('Escape closes How to Play without starting the ride', (await page.locator('#titleHowPanel.open').count()) === 0 && (await state()).mode === 'title');
check('closing How to Play returns focus to the CTA', (await page.evaluate(() => document.activeElement && document.activeElement.id)) === 'titleStart');
await page.keyboard.press('Tab');
const focusedAfterTab = await page.evaluate(() => document.activeElement && document.activeElement.id);
await page.keyboard.press('Enter');
await sleep(220);
check('keyboard Enter activates the focused How to Play button', (await page.locator('#titleHowPanel.open').count()) === 1, focusedAfterTab);
await page.keyboard.press('Escape');
await sleep(150);
await page.keyboard.press('Enter');
s = await waitState((x) => x.mode === 'playing', 15000, 'start with Enter');
check('Enter on the focused CTA starts shift 1 on Sunny D.', s.mode === 'playing' && s.shiftLifted === 0 && s.player.bikeId === 'sunny', JSON.stringify({ mode: s.mode, bike: s.player.bikeId }));
check('title card closes and HUD returns', (await page.locator('#titleScreen.open').count()) === 0 && !(await page.locator('#hud').evaluate((el) => getComputedStyle(el).display === 'none')));
await sleep(600);
await page.keyboard.press('KeyP');
s = await waitState((x) => x.mode === 'paused', 4000, 'pause after title');
await page.click('#resumeBtn');
s = await waitState((x) => x.mode === 'playing', 4000, 'resume after title');
check('pause / resume never returns to the title card', s.mode === 'playing' && (await page.locator('#titleScreen.open').count()) === 0);
await page.keyboard.press('KeyP');
await waitState((x) => x.mode === 'paused', 4000, 'pause for restart');
await page.click('#restartBtn');
s = await waitState((x) => x.mode === 'playing', 12000, 'restart after title');
await sleep(200);
check('restarting a shift goes straight back to the street', s.mode === 'playing' && s.shiftBank === 0 && (await page.locator('#titleScreen.open').count()) === 0, JSON.stringify({ mode: s.mode, bank: s.shiftBank }));

const summary = { passed: results.filter((r) => r.ok).length, total: results.length, results };
fs.writeFileSync('shots/title-results.json', JSON.stringify({ summary, logs }, null, 2));
console.log(`SUMMARY ${summary.passed}/${summary.total}`);
console.log('LOGS', [...new Set(logs)].slice(0, 12).join('\n'));
await browser.close();
process.exit(summary.passed === summary.total ? 0 : 1);
