// 明転開始、暗い画面から白くなるまで、白の維持、白が消えるまで（ms）。
const flashStartMs = 4000;
const flashRiseMs = 800;
const flashHoldMs = 300;
const flashFallMs = 900;

// 明転の指数係数（正、値を上げると白くなる直前に変化が集中する）。
const flashAcceleration = 4.2;

// 白飛び最上点、開始背景、最後の紙色と文字色、最初の血色とその陰。
const flashColor = '#fff9f4';
const darkColor = '#000000';
const paperColor = '#bea794';
const inkColor = '#000000';
const bloodColor = '#850d13';
const bloodShadowColor = '#500509';

// 最も明るいサイクルに対する暗い側の明るさ（0〜1）、切り替え間隔（ms）。
const flickerBrightness = 0.95;
const flickerIntervalMs = 200;

// 汚れ・飛沫の乱数シード、飛沫1つにつき飛ぶ破片と筋の数。
const noiseSeed = 42;
const splashParticleCount = 126;
const splashStreakCount = 24;

// 出現時刻（ms）、中心座標と直径（px）、回転角（度、正は時計回り）。
const splashes = [
  { start: 600, x: 35, y: 570, size: 420, angle: -34 },
  { start: 1000, x: 1945, y: 30, size: 360, angle: 149 },
];

// 先頭文字の出現時刻と文字間隔、1文字が出るまで（ms）。
// 文字サイズと字間（px）、書体。
const titleStartMs = 1800;
const titleIntervalMs = 400;
const titleRevealMs = 0;
const titleSize = 370;
const titleGap = 32;
const titleFont = '"Yu Mincho", "Hiragino Mincho ProN", "Noto Serif CJK JP", serif';
// 文字の出現時に残る縦ずれ（px、正は下向き）とぼけ（px）。
const titleEntryOffset = 0;
const titleEntryBlur = 0;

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
const scanlinePitch = 5;
const scanlineThickness = 1;
const scanlineOpacity = 0.15;
