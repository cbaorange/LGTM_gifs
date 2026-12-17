// 明転開始、暗い画面から白くなるまで、白の維持、白が消えるまで（ms）。
const flashStartMs = 4200;
const flashRiseMs = 900;
const flashHoldMs = 125;
const flashFallMs = 1000;

// 明転の指数係数（正、値を上げると白くなる直前に変化が集中する）。
const flashAcceleration = 5.8;

// 白飛び最上点、開始背景、最後の紙色と文字色、最初の文字の色。
const flashColor = '#e9ffef';
const darkColor = '#030b0d';
const paperColor = '#9caa9c';
const inkColor = '#0b211e';
const bloodColor = '#9b4037';

// 最も明るいサイクルに対する暗い側の明るさ（0〜1）、切り替え間隔（ms）。
const flickerBrightness = 0.92;
const flickerIntervalMs = 100;

// 汚れの乱数シード。
const noiseSeed = 42;

// 先頭文字の出現時刻と文字間隔、1文字が出るまで（ms）。
// 文字サイズと字間（px）、書体。
const titleStartMs = 1670;
const titleIntervalMs = 210;
const titleRevealMs = 520;
const titleSize = 350;
const titleGap = 26;
const titleFont = '"Yu Mincho", "Hiragino Mincho ProN", "Noto Serif CJK JP", serif';
// 文字の出現時に残る縦ずれ（px、正は下向き）とぼけ（px）。
const titleEntryOffset = 52;
const titleEntryBlur = 13;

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
const scanlinePitch = 7;
const scanlineThickness = 1;
const scanlineOpacity = 0.13;

// 水面の陰、鏡の縁と波紋の色、鏡面の横幅と高さ（px）。
const waterShadow = '#102725';
const waterGlint = '#a4c6a6';
const mirrorWidth = 1300;
const mirrorHeight = 490;

// 波紋が広がる時間（ms）、直径に対する初期と最終の拡大率、最大不透明度（0〜1）。
const rippleDurationMs = 1640;
const rippleStartScale = 0.16;
const rippleEndScale = 1.42;
const rippleOpacity = 0.62;
// 水滴が落ちて波紋が始まる時刻（ms）。
const waterDrops = [410, 1180, 2170, 3420, 5640, 7410, 8520];
