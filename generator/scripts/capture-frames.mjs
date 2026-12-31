import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

export async function settingsFor(workspace, format) {
  const settings = JSON.parse(await readFile(join(workspace, 'capture.json'), 'utf8'));
  const { width, height, fps, startMs, endMs, maxColors = 256, dither = 'sierra2_4a' } = settings;
  if (![width, height].every(value => Number.isInteger(value) && value > 0)) {
    throw new Error('capture.json: width and height must be positive integers.');
  }
  if (!Number.isFinite(fps) || fps <= 0 || fps > 100) {
    throw new Error('capture.json: fps must be positive and at most 100.');
  }
  if (![startMs, endMs].every(Number.isFinite) || startMs < 0 || endMs <= startMs) {
    throw new Error('capture.json: expected 0 <= startMs < endMs.');
  }
  if (format === 'webp') return { width, height, fps, startMs, endMs };
  if ('perFramePalette' in settings && typeof settings.perFramePalette !== 'boolean') {
    throw new Error('capture.json: perFramePalette must be a boolean.');
  }
  if (!Number.isInteger(maxColors) || maxColors < 2 || maxColors > 256) {
    throw new Error('capture.json: maxColors must be an integer from 2 to 256.');
  }
  if (!['none', 'bayer', 'sierra2_4a'].includes(dither)) {
    throw new Error('capture.json: dither must be none, bayer or sierra2_4a.');
  }
  return { ...settings, maxColors, dither };
}

export function expectedFrameCount({ fps, startMs, endMs }) {
  const intervals = (endMs - startMs) / 1000 * fps;
  return Math.ceil(intervals - Number.EPSILON * intervals);
}

export async function captureFrames(browser, workspace, directory, settings) {
  const { width, height, fps, startMs } = settings;
  const page = await browser.newPage({ viewport: { width, height } });
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));
  page.on('requestfailed', request => pageErrors.push(`Could not load ${request.url()}`));
  try {
    // 準備中に短いアニメーションが終了して getAnimations() から消えるのを防ぐ。
    const session = await page.context().newCDPSession(page);
    await session.send('Animation.enable');
    await session.send('Animation.setPlaybackRate', { playbackRate: 0 });
    await page.goto(pathToFileURL(join(workspace, 'workspace.html')).href);
    const field = page.locator('.shared-field');
    const initial = await field.boundingBox();
    if (!initial) throw new Error('No visible .shared-field.');
    const viewport = {
      width: Math.max(width, Math.ceil(initial.x + initial.width)),
      height: Math.max(height, Math.ceil(initial.y + initial.height)),
    };
    await page.setViewportSize(viewport);
    const box = await field.boundingBox();
    if (!box || box.x < 0 || box.y < 0 || box.x + box.width > viewport.width || box.y + box.height > viewport.height) {
      throw new Error('.shared-field must fit within the capture viewport.');
    }
    const animations = await page.evaluateHandle(async () => {
      await document.fonts.ready;
      await Promise.all([...document.querySelectorAll('.shared-field img')].map(image => image.decode()));
      const active = document.getAnimations();
      for (const animation of active) animation.pause();
      await Promise.all(active.map(animation => animation.ready));
      return active;
    });
    let first;
    let changed = false;
    const count = expectedFrameCount(settings);
    for (let frameIndex = 0; frameIndex < count; frameIndex += 1) {
      const time = startMs + frameIndex * 1000 / fps;
      await animations.evaluate((active, position) => {
        for (const animation of active) animation.currentTime = position;
      }, time);
      const filename = `frame-${String(frameIndex).padStart(8, '0')}.png`;
      const frame = await field.screenshot({ path: join(directory, filename), scale: 'css' });
      first ??= frame;
      changed ||= !first.equals(frame);
    }
    if (pageErrors.length) throw new Error(pageErrors.join('\n'));
    if (!changed) throw new Error('Captured frames are identical. Check the animation and capture interval.');
  } finally {
    await page.close();
  }
}
