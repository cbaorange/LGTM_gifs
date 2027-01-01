import { execFileSync } from 'node:child_process';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import { captureFrames, expectedFrameCount, settingsFor } from './capture-frames.mjs';

function encodeGif(directory, output, { width, height, fps, maxColors, dither, perFramePalette = false }) {
  // 同じフレームから作ったパレットをそのフレームだけに適用する。
  const paletteMode = perFramePalette ? ':stats_mode=single' : '';
  const refresh = perFramePalette ? ':new=1' : '';
  const filter = `scale=${width}:${height}:flags=lanczos,split[frames][colors];` +
    `[colors]palettegen=max_colors=${maxColors}${paletteMode}[palette];` +
    `[frames][palette]paletteuse=dither=${dither === 'none' ? 0 : dither}${refresh}`;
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

// The host mounts an isolated output directory for each capture.
const [action, name] = process.argv.slice(2);
if (!['capture', 'verify'].includes(action) || !name || /[/\\\p{Cc}]/u.test(name) || ['.', '..'].includes(name)) {
  throw new Error('Expected capture|verify WORKSPACE');
}
const workspace = join('/app/animations', name);
const gif = join('/app/images', name + '.gif');
const settings = await settingsFor(workspace, 'gif');
if (expectedFrameCount(settings) < 2) throw new Error('Capture interval must include at least two frames.');
const browser = await chromium.launch({ headless: true });
try {
  if (action === 'capture') {
    const frames = await mkdtemp('/app/frames/capture-');
    try {
      await captureFrames(browser, workspace, frames, settings);
      encodeGif(frames, gif, settings);
    } finally {
      await rm(frames, { recursive: true, force: true });
    }
  }
  const count = await verifyGif(browser, gif, settings);
  console.log(`Verified ${settings.width}×${settings.height}, ${settings.fps} FPS, ${count} frames, loop.`);
} finally {
  await browser.close();
}
