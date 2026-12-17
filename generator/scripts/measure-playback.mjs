import { execFileSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright';

function recordedFps(path) {
  const { packets } = JSON.parse(execFileSync('ffprobe', [
    '-v', 'error', '-ignore_loop', '1', '-min_delay', '0', '-select_streams', 'v:0',
    '-show_entries', 'packet=duration_time', '-of', 'json', path,
  ], { encoding: 'utf8' }));
  const seconds = packets.reduce((sum, packet) => sum + Number(packet.duration_time), 0);
  if (!(seconds > 0)) throw new Error('GIFの再生時間を取得できません。');
  return packets.length / seconds;
}

// 画面の変化を数える。連続する同一画像や観測の遅れも低い値の原因になる。
function summarize(times, changes, fps) {
  const elapsed = times.at(-1) - times[0];
  const sampleRate = 1000 * (times.length - 1) / elapsed;
  const observed = 1000 * changes.length / elapsed;
  const ratio = observed / fps;
  const longGap = Math.max(150, 3000 / fps);
  const gaps = [...changes, times.at(-1)].filter((time, i) =>
    time - (changes[i - 1] ?? times[0]) > longGap).length;
  let result = '良好';
  if (times.length < 2 || sampleRate < fps * 1.2 || elapsed * fps < 10000 || ratio > 1.1) {
    result = '判定不能（観測精度不足）';
  } else if (ratio < 0.8) {
    result = '処理落ちの疑い';
  } else if (ratio < 0.95 || gaps) {
    result = '一部の更新に遅れの可能性';
  }
  return { observed, ratio, gaps, sampleRate, result };
}

async function measure(page, path, fps) {
  await page.goto('file:///site/index.html');
  const image = await page.evaluateHandle(async path => {
    const target = [...document.querySelectorAll('.gif-gallery img')].find(img =>
      decodeURIComponent(new URL(img.src).pathname) === path);
    if (!target) throw new Error('ギャラリーに対象画像がありません。');
    await target.decode();
    target.scrollIntoView({ block: 'center', behavior: 'instant' });
    return target;
  }, path);
  await page.waitForTimeout(1000);
  const box = await image.asElement().boundingBox();
  if (!box || box.width < 1 || box.height < 1) throw new Error('画像が表示されていません。');
  const times = [];
  const changes = [];
  let previous;
  const start = performance.now();
  do {
    const frame = await page.screenshot({ clip: box, timeout: 5000 });
    const now = performance.now();
    times.push(now);
    if (previous && !frame.equals(previous)) changes.push(now);
    previous = frame;
  } while (performance.now() - start < 10000);
  if (times.length < 2) throw new Error('観測回数が不足しています。');
  return summarize(times, changes, fps);
}

async function main(name) {
  if (!name || name === '.' || name === '..' || /[/\\\p{Cc}]/u.test(name)) {
    throw new Error('ワークスペース名が不正です。');
  }
  const settings = JSON.parse(await readFile('/app/animations/' + name + '/capture.json', 'utf8'));
  const path = '/site/images/gifs/' + name + '.gif';
  const fps = recordedFps(path);
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    const { observed, ratio, gaps, sampleRate, result } = await measure(page, path, fps);
    console.log('再生計測（Docker Chromium） 設定 ' + settings.fps + 'fps / GIF ' + fps.toFixed(2) +
      'fps / 表示変化 ' + observed.toFixed(2) + '回/秒（' + (ratio * 100).toFixed(1) +
      '%）/ 長い停止 ' + gaps + '回 / 観測 ' + sampleRate.toFixed(1) + '回/秒 / ' + result);
  } finally {
    await browser.close();
  }
}

main(process.argv[2]).catch(error => {
  console.error('再生計測失敗: ' + error.message.split('\n')[0]);
  process.exitCode = 1;
});
