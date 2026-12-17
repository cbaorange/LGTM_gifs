// 描画領域の幅・高さ（px）。
const sceneWidth = 1980;
const sceneHeight = 600;

// 背景、奥のミルク、手前のミルクティー、タピオカの色。
const backgroundColor = "#FFF7E6";
const backTeaColor = "#FAE4C2";
const frontTeaColor = "#E8BC8E";
const tapiocaColor = "#593426";

// 2層で共通の波の振幅（px）、波長（px）、横方向の速さ（px/s）。
const waveAmplitude = 38;
const waveLength = 740;
const waveSpeed = 205;

// 奥・手前の波の初期位相（0以上1未満、1が1波長）。
const backWavePhase = 0.92;
const frontWavePhase = 0.1;

// 液面上昇の加速・等速・減速区間（ms）。
const teaAccelerationMs = 200;
const teaCruiseMs = 500;
const teaBrakingMs = 300;

// タピオカ共通の待機時間と上昇の等速・減速区間（ms）。
const pearlDelayMs = 445;
const pearlCruiseMs = 120;
const pearlBrakingMs = 340;

// タピオカの最高上昇速度と沈降速度（px/s）。
const pearlRiseSpeed = 1840;
const pearlSinkSpeed = 16;

// 上昇終了後の横速度に掛ける、横初速に対する倍率。
const pearlDriftRatio = 0.08;

// 各粒の初期中心座標（px）、横初速（px/s、正は右向き）。
// 直径、輪郭ぼかし距離（px）、全体の不透明度（0〜1）。
const pearls = [
  { x: 76, y: 682, horizontalSpeed: 142, diameter: 140, edgeBlur: 8, opacity: 0.95 },
  { x: 504, y: 788, horizontalSpeed: -90, diameter: 104, edgeBlur: 7, opacity: 0.84 },
  { x: 1010, y: 673, horizontalSpeed: -79, diameter: 71, edgeBlur: 6, opacity: 0.78 },
  { x: 1210, y: 667, horizontalSpeed: 112, diameter: 119, edgeBlur: 8, opacity: 0.91 },
  { x: 1896, y: 789, horizontalSpeed: -121, diameter: 154, edgeBlur: 10, opacity: 0.96 },
];

// 文字サイズ・縁取り幅・初期中心Y（px）とフォント。
const titleSize = 302;
const titleStroke = 8;
const titleStartY = 900;
const titleFont = '"Arial Rounded MT Bold", "Hiragino Maru Gothic ProN", "Nunito", sans-serif';

// 文字の待機・等速上昇・減速区間（ms）。
const titleDelayMs = 690;
const titleCruiseMs = 210;
const titleBrakingMs = 380;

// 奥から浮かぶ泡の色と、上昇する距離（px）。
const bubbleColor = "#FFF1D5";
const bubbleRiseDistance = 245;

// 各泡の初期中心座標・直径（px）、開始時刻・所要時間（ms）。
const bubbles = [
  { x: 240, y: 405, diameter: 22, delayMs: 760, durationMs: 1630 },
  { x: 305, y: 452, diameter: 12, delayMs: 990, durationMs: 2100 },
  { x: 1508, y: 482, diameter: 26, delayMs: 850, durationMs: 2050 },
  { x: 1576, y: 406, diameter: 13, delayMs: 1130, durationMs: 1650 },
  { x: 1710, y: 435, diameter: 19, delayMs: 1490, durationMs: 1940 },
];

// 粒の反射光の色と不透明度（0〜1）。
const pearlShineColor = "#FFDCB1";
const pearlShineOpacity = 0.58;
