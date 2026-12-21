import { chromium } from 'playwright-core';
import fs from 'node:fs';

const outDir = 'shots';
fs.mkdirSync(outDir, { recursive: true });
const width = Number(process.argv[2] || 1440);
const height = Number(process.argv[3] || 900);
const waitMs = Number(process.argv[4] || 1800);
const label = process.argv[5] || 'desktop';
const url = process.argv[6] || 'http://127.0.0.1:4173/';
const isMobile = process.argv.includes('--mobile');
const useGl = process.argv.includes('--gl');
const play = process.argv.includes('--play');

const browser = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: useGl
    ? ['--use-gl=angle', '--use-angle=gl', '--ignore-gpu-blocklist', '--enable-gpu']
    : ['--ignore-gpu-blocklist', '--enable-gpu'],
});
const context = await browser.newContext({
  viewport: { width, height },
  deviceScaleFactor: 1,
  hasTouch: isMobile,
  isMobile,
});
const page = await context.newPage();
const logs = [];
page.on('console', (msg) => logs.push(`[${msg.type()}] ${msg.text()}`));
page.on('pageerror', (err) => logs.push(`[pageerror] ${err.stack || err.message}`));
page.on('requestfailed', (req) => logs.push(`[requestfailed] ${req.url()} ${req.failure()?.errorText}`));
await page.goto(url, { waitUntil: 'load', timeout: 60000 });
let state = null;
try {
  await page.waitForFunction(() => window.__PV && window.__PV.getState().ready, null, { timeout: 30000 });
  await page.waitForTimeout(waitMs);
  if (play && (await page.evaluate(() => window.__PV.getState().mode)) === 'title') {
    await page.click('#titleStart');
    await page.waitForTimeout(1400);
  }
  state = await page.evaluate(() => window.__PV.getState());
  const perf = await page.evaluate(() => window.__PV.getPerf());
  logs.push(`[perf] ${JSON.stringify(perf)}`);
} catch (err) {
  logs.push(`[wait error] ${err.message}`);
}
await page.screenshot({ path: `${outDir}/${label}.png` });
fs.writeFileSync(`${outDir}/${label}-state.json`, JSON.stringify({ state, logs }, null, 2));
console.log('STATE', JSON.stringify(state, null, 2));
console.log('LOGS', logs.slice(0, 40).join('\n'));
await browser.close();
