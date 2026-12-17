// 明転開始、暗い画面から白くなるまで、白の維持、白が消えるまで（ms）。
const flashStartMs = 3880;
const flashRiseMs = 760;
const flashHoldMs = 210;
const flashFallMs = 880;

// 明転の指数係数（正、値を上げると白くなる直前に変化が集中する）。
const flashAcceleration = 4.6;

// 白飛び最上点、開始背景、最後の紙色と文字色、最初の血色とその陰。
const flashColor = '#fff5df';
const darkColor = '#100808';
const paperColor = '#cdb08c';
const inkColor = '#26130f';
const bloodColor = '#902b22';
const bloodShadowColor = '#4d1711';

// 最も明るいサイクルに対する暗い側の明るさ（0〜1）、切り替え間隔（ms）。
const flickerBrightness = 0.94;
const flickerIntervalMs = 150;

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
const titleStartMs = 1630;
const titleIntervalMs = 360;
const titleRevealMs = 120;
const titleSize = 354;
const titleGap = 28;
const titleFont = '"Yu Mincho", "Hiragino Mincho ProN", "Noto Serif CJK JP", serif';
// 文字の出現時に残る縦ずれ（px、正は下向き）とぼけ（px）。
const titleEntryOffset = 16;
const titleEntryBlur = 4;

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
const scanlinePitch = 6;
const scanlineThickness = 1;
const scanlineOpacity = 0.13;

// 障子の格子色、枠の幅（px）、板の引き幅（px）。
const latticeColor = '#241512';
const latticeWidth = 678;
const doorTravel = 245;

// 開く時刻と所要時間（ms）。
const doorStartMs = 3130;
const doorOpenMs = 870;
