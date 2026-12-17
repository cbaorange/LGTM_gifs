import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { link, mkdtemp, readFile, realpath, rename, rm, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

async function settingsFor(workspace) {
  const settings = JSON.parse(await readFile(join(workspace, 'capture.json'), 'utf8'));
  const { width, height, fps, startMs, endMs } = settings;
  if (![width, height].every(value => Number.isInteger(value) && value > 0)) {
    throw new Error('capture.json: width and height must be positive integers.');
  }
  if (!Number.isFinite(fps) || fps <= 0 || fps > 100) {
    throw new Error('capture.json: fps must be positive and at most 100 (GIF time unit is 10 ms).');
  }
  if (![startMs, endMs].every(Number.isFinite) || startMs < 0 || endMs <= startMs) {
    throw new Error('capture.json: expected 0 <= startMs < endMs.');
  }
  return settings;
}

function expectedFrameCount({ fps, startMs, endMs }) {
  const intervals = (endMs - startMs) / 1000 * fps;
  return Math.ceil(intervals - Number.EPSILON * intervals);
}

async function captureFrames(browser, workspace, directory, settings) {
  const { width, height, fps, startMs } = settings;
  const page = await browser.newPage({ viewport: { width, height } });
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));
  page.on('requestfailed', request => pageErrors.push(`Could not load ${request.url()}`));
  try {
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

function encodeGif(directory, output, { width, height, fps }) {
  const filter = `scale=${width}:${height}:flags=lanczos,split[frames][colors];` +
    '[colors]palettegen[palette];[frames][palette]paletteuse';
  execFileSync('ffmpeg', [
    '-nostdin', '-loglevel', 'error', '-framerate', String(fps), '-start_number', '0',
    '-i', join(directory, 'frame-%08d.png'), '-filter_complex', filter, '-loop', '0', output,
  ], { stdio: 'inherit' });
}

async function verifyGif(browser, path, settings) {
  const { width, height, fps } = settings;
  const data = JSON.parse(execFileSync('ffprobe', [
    '-v', 'error', '-ignore_loop', '1', '-min_delay', '0', '-select_streams', 'v:0',
    '-show_entries', 'format=format_name:stream=width,height:packet=pts_time,duration_time',
    '-of', 'json', path,
  ], { encoding: 'utf8' }));
  const stream = data.streams?.[0];
  if (data.format?.format_name !== 'gif' || stream?.width !== width || stream?.height !== height) {
    throw new Error(`Expected a ${width}×${height} GIF.`);
  }
  const frames = data.packets ?? [];
  const expected = expectedFrameCount(settings);
  if (frames.length !== expected) {
    throw new Error(`Expected ${expected} frames for the capture interval, found ${frames.length}.`);
  }
  // GIF timestamps and frame delays are quantized to centiseconds.
  const validTiming = frames.every((frame, index) => {
    const delay = Number(frame.duration_time);
    return Math.abs(Number(frame.pts_time) - index / fps) <= 0.0100001 &&
      delay > 0 && Math.abs(delay - 1 / fps) <= 0.0100001;
  });
  if (frames.length < 2 || !validTiming) throw new Error(`GIF frame timing does not match ${fps} FPS.`);

  const page = await browser.newPage();
  try {
    await page.goto(pathToFileURL(path).href);
    await page.locator('img').evaluate(image => image.decode());
    const repeated = await page.evaluate(async data => {
      const decoder = new ImageDecoder({ type: 'image/gif', data: Uint8Array.from(atob(data), character => character.charCodeAt(0)) });
      try {
        await decoder.tracks.ready;
        const track = decoder.tracks.selectedTrack;
        return track.animated && track.repetitionCount > 0;
      } finally {
        decoder.close();
      }
    }, (await readFile(path)).toString('base64'));
    if (!repeated) throw new Error('The browser did not detect loop playback.');
  } finally {
    await page.close();
  }
  return frames.length;
}

async function main() {
  const [action, name, option] = process.argv.slice(2);
  if (!['capture', 'verify'].includes(action) || !name || name === '.' || name === '..' || /[/\\\p{Cc}]/u.test(name) ||
      (option && (action !== 'capture' || option !== '--replace'))) {
    throw new Error('Usage: capture.mjs capture|verify WORKSPACE [--replace]');
  }
  const workspace = join('/app/animations', name);
  if (await realpath(workspace) !== workspace || !(await stat(workspace)).isDirectory()) {
    throw new Error('The workspace must be a directory under animations/.');
  }
  const settings = await settingsFor(workspace);
  if (action === 'capture' && !(await stat(join(workspace, 'workspace.html'))).isFile()) {
    throw new Error('Expected a workspace.html file.');
  }
  const asset = join('/app/images', `${name}.gif`);
  if (expectedFrameCount(settings) < 2) throw new Error('Capture interval must include at least two frames.');
  if (action === 'capture' && option !== '--replace' && existsSync(asset)) {
    throw new Error('GIF already exists. Use register or capture-and-register --resume to register it, or capture --replace to replace it.');
  }
  const browser = await chromium.launch({ headless: true });
  try {
    if (action === 'verify') {
      await verifyGif(browser, asset, settings);
      return;
    }
    const frames = await mkdtemp('/app/frames/capture-');
    const output = await mkdtemp('/app/images/.capture-');
    const gif = join(output, `${name}.gif`);
    try {
      await captureFrames(browser, workspace, frames, settings);
      encodeGif(frames, gif, settings);
      const count = await verifyGif(browser, gif, settings);
      if (option === '--replace') {
        await rename(gif, asset);
      } else {
        await link(gif, asset);
      }
      console.log(`Verified images/gifs/${name}.gif (${settings.width}×${settings.height}, ${settings.fps} FPS, ${count} frames, loop).`);
    } finally {
      await Promise.all([output, frames].map(directory => rm(directory, { recursive: true, force: true })));
    }
  } finally {
    await browser.close();
  }
}

try {
  await main();
} catch (error) {
  console.error(error.code === 'EEXIST' ? 'GIF already exists. Replacement requires --replace.' : error.message);
  process.exitCode = 1;
}
