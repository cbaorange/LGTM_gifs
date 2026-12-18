import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { captureFrames, expectedFrameCount, settingsFor } from './capture-frames.mjs';

const workspace = join('/app/animations', process.argv[2]);
const settings = await settingsFor(workspace, 'webp');
const count = expectedFrameCount(settings);
if (count < 2) throw new Error('Capture interval must include at least two frames.');
const browser = await chromium.launch({ headless: true });
try {
  await captureFrames(browser, workspace, '/app/frames', settings);
  await writeFile('/app/frames/frames.json', JSON.stringify({ ...settings, count }));
} finally {
  await browser.close();
}
