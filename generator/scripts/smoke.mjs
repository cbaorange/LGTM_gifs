import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp } from 'node:fs/promises';
import { join } from 'node:path';
import { chromium } from 'playwright';
import playwright from 'playwright/package.json' with { type: 'json' };

const width = 240;
const height = 120;
const frameDir = await mkdtemp('frames/smoke-');
const browser = await chromium.launch({ headless: true });

console.log(`Node.js ${process.version}, Playwright ${playwright.version}, Chromium ${browser.version()}`);

try {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.goto(new URL('./fixtures/smoke.html', import.meta.url).href);
  assert.equal(await page.locator('#label').textContent(), 'Frame 1');
  const first = await page.screenshot({ path: join(frameDir, 'frame-1.png') });

  await page.evaluate(() => window.showSecondFrame());
  assert.equal(await page.locator('#label').textContent(), 'Frame 2');
  const second = await page.screenshot({ path: join(frameDir, 'frame-2.png') });
  assert.ok(!first.equals(second), 'The two screenshots should differ');
} finally {
  await browser.close();
}

const gif = join(frameDir, 'smoke.gif');
execFileSync('ffmpeg', [
  '-nostdin', '-loglevel', 'error',
  '-framerate', '2', '-i', join(frameDir, 'frame-%d.png'),
  '-filter_complex', 'split[frames][colors];[colors]palettegen[palette];[frames][palette]paletteuse',
  '-loop', '0', gif,
], { stdio: 'inherit' });

const probe = execFileSync('ffprobe', [
  '-v', 'error', '-select_streams', 'v:0', '-count_frames',
  '-show_entries', 'stream=codec_name,width,height,nb_read_frames',
  '-of', 'json', gif,
], { encoding: 'utf8' });
assert.deepEqual(JSON.parse(probe).streams, [
  { codec_name: 'gif', width, height, nb_read_frames: '2' },
]);

console.log(`Verified ${gif} (${width}×${height}, 2 frames)`);
