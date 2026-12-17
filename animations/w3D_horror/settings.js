// 明転開始、暗い画面から白くなるまで、白の維持、白が消えるまで（ms）。
const flashStartMs = 4180;
const flashRiseMs = 720;
const flashHoldMs = 180;
const flashFallMs = 1010;

// 明転の指数係数（正、値を上げると白くなる直前に変化が集中する）。
const flashAcceleration = 5.0;

// 白飛び最上点、開始背景、最後の紙色と文字色、最初の文字の色。
const flashColor = '#fff0d1';
const darkColor = '#100b0c';
const paperColor = '#bb9271';
const inkColor = '#271210';
const bloodColor = '#a33329';

// 最も明るいサイクルに対する暗い側の明るさ（0〜1）、切り替え間隔（ms）。
const flickerBrightness = 0.93;
const flickerIntervalMs = 125;

// 汚れの乱数シード。
const noiseSeed = 42;

// 先頭文字の出現時刻と文字間隔、1文字が出るまで（ms）。
// 文字サイズと字間（px）、書体。
const titleStartMs = 2060;
const titleIntervalMs = 270;
const titleRevealMs = 260;
const titleSize = 320;
const titleGap = 31;
const titleFont = '"Yu Mincho", "Hiragino Mincho ProN", "Noto Serif CJK JP", serif';
// 文字の出現時に残る縦ずれ（px、正は下向き）とぼけ（px）。
const titleEntryOffset = 36;
const titleEntryBlur = 7;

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
const scanlineOpacity = 0.17;

// 鳥居の材色と陰、参道の霞色。
const gatePaint = '#922d23';
const gateShadow = '#281419';
const mistColor = '#deb691';

// 鳥居ごとの中心の高さと横幅（px）、出現時刻とせり出す時間（ms）。
// 初期と最終の拡大率（横幅を1）、明転後の不透明度（0〜1）。
const gates = [
  { y: 78, width: 460, delay: 0, duration: 4380, scaleFrom: 0.62, scaleTo: 1.0, opacity: 0.52 },
  { y: 35, width: 825, delay: 230, duration: 4460, scaleFrom: 0.83, scaleTo: 1.28, opacity: 0.66 },
  { y: -108, width: 1330, delay: 480, duration: 4510, scaleFrom: 0.93, scaleTo: 1.63, opacity: 0.82 },
];
