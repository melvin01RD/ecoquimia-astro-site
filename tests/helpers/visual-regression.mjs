import { spawn } from 'node:child_process';
import { mkdir, mkdtemp, writeFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from '@playwright/test';
import sharp from 'sharp';

// Compare the locally built historical and current Vercel outputs.
// Usage: node tests/helpers/visual-regression.mjs <historical-project> [results-dir]
const [baselineArg, outputArg] = process.argv.slice(2);
if (!baselineArg) throw new Error('Provide the historical project.');
const baseline = resolve(baselineArg);
const temporaryRoot = resolve('playwright/.cache');
await mkdir(temporaryRoot, { recursive: true });
const output = await mkdtemp(join(temporaryRoot, 'visual-regression-'));
const resultsDir = outputArg ? resolve(outputArg) : output;
await mkdir(resultsDir, { recursive: true });
console.log(`Temporary visual captures: ${output}`);
const ports = [4333, 4334];
const servers = [baseline, process.cwd()].map((cwd, i) => spawn(process.execPath, ['tests/helpers/vercel-preview.mjs'], {
  cwd, env: { ...process.env, PORT: String(ports[i]) }, stdio: 'pipe', windowsHide: true,
}));
async function waitForServer(port, server) {
  for (let i = 0; i < 100; i++) {
    if (server.exitCode !== null) throw new Error(`Server ${port} exited: ${server.exitCode}`);
    try { await fetch(`http://127.0.0.1:${port}/`); return; } catch { await delay(200); }
  }
  throw new Error(`Server ${port} did not start`);
}
let browser;
try {
  await Promise.all(servers.map((server, i) => waitForServer(ports[i], server)));
  browser = await chromium.launch({ headless: true });
  const routes = [['inicio','/'],['nosotros','/nosotros'],['servicios','/servicios'],['contacto','/contacto'],['cotizacion','/cotizacion'],['politicas','/politicas'],['404','/404']];
  const sizes = [[375,812],[390,844],[768,1024],[1366,768],[1920,1080]];
  const results = [];
  for (const [width, height] of sizes) {
    const rows = [];
    for (const [name, route] of routes) {
      const captures = [];
      const statuses = [];
      for (const [i, port] of ports.entries()) {
        const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
        await context.route(/^https?:\/\/(?!127\.0\.0\.1:)/, request => request.abort());
        const page = await context.newPage();
        const response = await page.goto(`http://127.0.0.1:${port}${route}`, { waitUntil: 'networkidle' });
        statuses.push(response?.status());
        await page.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}' });
        await page.evaluate(() => document.fonts.ready);
        const buffer = await page.screenshot({ fullPage: true });
        const path = join(output, `${name}-${width}x${height}-${i ? 'actual' : 'base'}.png`);
        await writeFile(path, buffer);
        captures.push(buffer);
        if (name === 'inicio' && width < 768) {
          await page.locator('[aria-controls="mobileMenu"]').click();
          await page.screenshot({ path: join(output, `menu-${width}x${height}-${i ? 'actual' : 'base'}.png`) });
        }
        await context.close();
      }
      const thumbs = await Promise.all(captures.map(buffer => sharp(buffer).resize(380, 260, { fit: 'inside', withoutEnlargement: true }).png().toBuffer({ resolveWithObject: true })));
      const row = await sharp({ create: { width: 780, height: 290, channels: 4, background: '#eeeeee' } }).composite([
        { input: Buffer.from(`<svg width="780" height="30"><text x="8" y="21" font-size="16">${name}: referencia | actual (${width}x${height})</text></svg>`), left: 0, top: 0 },
        { input: thumbs[0].data, left: 5, top: 30 }, { input: thumbs[1].data, left: 395, top: 30 },
      ]).png().toBuffer();
      rows.push({ input: row, left: 0, top: rows.length * 290 });
      const [a, b] = await Promise.all(captures.map(buffer => sharp(buffer).metadata()));
      let changedPixelPercent = null;
      if (a.width === b.width && a.height === b.height) {
        const [before, after] = await Promise.all(captures.map(buffer => sharp(buffer).removeAlpha().raw().toBuffer()));
        let changed = 0;
        for (let j = 0; j < before.length; j += 3) {
          if (Math.max(Math.abs(before[j] - after[j]), Math.abs(before[j + 1] - after[j + 1]), Math.abs(before[j + 2] - after[j + 2])) > 16) changed++;
        }
        changedPixelPercent = +(100 * changed / (a.width * a.height)).toFixed(3);
      }
      results.push({ name, route, viewport: [width, height], statuses, imageDimensions: [[a.width,a.height],[b.width,b.height]], changedPixelPercent });
      console.log(`${name} ${width}x${height}: ${statuses.join('/')} height ${a.height}/${b.height}`);
    }
    await sharp({ create: { width: 780, height: rows.length * 290, channels: 4, background: '#eeeeee' } }).composite(rows).png().toFile(join(output, `contact-${width}x${height}.png`));
  }
  await writeFile(join(resultsDir, 'comparison.json'), JSON.stringify({ baseline: '6c76c4e', externalResources: 'blocked in both builds', results }, null, 2));
} finally {
  if (browser) await browser.close();
  for (const server of servers) server.kill();
}
