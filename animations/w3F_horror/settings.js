// 明転開始、暗い画面から白くなるまで、白の維持、白が消えるまで（ms）。
const flashStartMs = 3650;
const flashRiseMs = 875;
const flashHoldMs = 170;
const flashFallMs = 1100;

// 明転の指数係数（正、値を上げると白くなる直前に変化が集中する）。
const flashAcceleration = 6.2;

// 白飛び最上点、開始背景、最後の紙色と文字色、最初の文字の色。
const flashColor = '#fff7d5';
const darkColor = '#10070b';
const paperColor = '#b5a081';
const inkColor = '#211115';
const bloodColor = '#a72d32';

// 最も明るいサイクルに対する暗い側の明るさ（0〜1）、切り替え間隔（ms）。
const flickerBrightness = 0.9;
const flickerIntervalMs = 100;

// 汚れの乱数シード。
const noiseSeed = 42;

// 先頭文字の出現時刻と文字間隔、1文字が出るまで（ms）。
// 文字サイズと字間（px）、書体。
const titleStartMs = 1190;
const titleIntervalMs = 240;
const titleRevealMs = 300;
const titleSize = 349;
const titleGap = 34;
const titleFont = '"Yu Mincho", "Hiragino Mincho ProN", "Noto Serif CJK JP", serif';
// 文字の出現時に残る縦ずれ（px、正は下向き）とぼけ（px）。
const titleEntryOffset = -42;
const titleEntryBlur = 8;

// ノイズ周期（ms）、粒の長径の変動幅（基準の左右への比率）。
const noiseCycleMs = 200;
const noiseSizeJitter = 0.25;
// 粒ごとの長径（px）と出現確率（0〜1）。
const noiseSpots = [
  { size: 5, probability: 0.85 },
  { size: 10, probability: 0.55 },
  { size: 17, probability: 0.30 },
  { size: 26, probability: 0.12 },
];

// 傷のループ周期（サイクル数）。
const scratchRepeat = 30;
// 各傷の左端座標と幅（px）、出現サイクル（左から1始まり）。
const scratches = [
  { x: 180, width: 2, cycles: [1, 2, 5, 18] },
  { x: 520, width: 4, cycles: [3, 8, 9, 10] },
  { x: 860, width: 1, cycles: [6, 14, 22] },
  { x: 1420, width: 3, cycles: [4, 5, 16, 27] },
  { x: 1810, width: 2, cycles: [12, 19, 20] },
];

// 走査線の間隔と太さ（px）、濃さ（0〜1）。
const scanlinePitch = 4;
const scanlineThickness = 1;
const scanlineOpacity = 0.2;

// 札の紙・焦げ・墨・印の色。
const sealPaper = '#d2ab75';
const sealBurn = '#5b352b';
const sealInk = '#331c1b';
const sealStamp = '#a0322a';

// 札の開始位置と裂けた後の中心座標、横幅（px）、最終角度（度、正は時計回り）。
// 過渡中に札が達する不透明度（0〜1）。
const seals = [
  { x: 118, y: 122, endX: -5, endY: 192, width: 98, angle: -27, opacity: 0.53 },
  { x: 362, y: 154, endX: 232, endY: 16, width: 125, angle: -14, opacity: 0.67 },
  { x: 683, y: -46, endX: 405, endY: -34, width: 162, angle: -28, opacity: 0.57 },
  { x: 986, y: 253, endX: 1210, endY: -105, width: 112, angle: 32, opacity: 0.87 },
  { x: 1290, y: 633, endX: 1620, endY: 682, width: 135, angle: 23, opacity: 0.62 },
  { x: 1630, y: 468, endX: 1760, endY: 534, width: 122, angle: 16, opacity: 0.76 },
  { x: 1860, y: 421, endX: 1985, endY: 459, width: 91, angle: 35, opacity: 0.71 },
];

// 札が画面に付く時刻と間隔、所要時間（ms）。
const sealStartMs = 350;
const sealIntervalMs = 185;
const sealLandingMs = 340;

// 札を裂く時刻、飛び散る時間（ms）。
const sealBreakMs = 4310;
const sealScatterMs = 1090;
