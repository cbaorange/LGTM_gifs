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

// 最初の上昇量・下降量（px）、それぞれの所要時間（ms）。
const teaFirstRiseDistance = 125;
const teaFirstFallDistance = 35;
const teaFirstRiseMs = 450;
const teaFirstFallMs = 1200;

// 再上昇の加速・減速時間（ms）、完全に満たした液面より上への余分な上昇量（px）。
const teaAccelerationMs = 700;
const teaBrakingMs = 700;
const teaOverflowDistance = 65;

// 最後の水位下降の開始時刻（アニメーション開始からの秒）、下降速度（px/s、正は下向き）。
const teaDrainStartSeconds = 6;
const teaDrainSpeed = 400;

// タピオカの沈降速度（px/s）、再上昇終了後の横速度に掛ける倍率。
const pearlSinkSpeed = 16;
const pearlDriftRatio = 0.08;

// 各粒の初期中心座標（px）、横初速（px/s、正は右向き）。
// 直径、輪郭ぼかし距離（px）、全体の不透明度（0〜1）。
const pearls = [
  { x: 76, y: 682, horizontalSpeed: 142, diameter: 140, edgeBlur: 8, opacity: 0.95 },
  { x: 504, y: 825, horizontalSpeed: -90, diameter: 104, edgeBlur: 7, opacity: 0.84 },
  { x: 1010, y: 710, horizontalSpeed: -79, diameter: 71, edgeBlur: 6, opacity: 0.78 },
  { x: 1210, y: 765, horizontalSpeed: 112, diameter: 119, edgeBlur: 8, opacity: 0.91 },
  { x: 1896, y: 971, horizontalSpeed: -121, diameter: 154, edgeBlur: 10, opacity: 0.96 },
];

// タピオカのグラデーション開始半径（直径を1とする0〜0.5）。
const pearlGradientRadiusRatio = 0.5;

// 中心の明度・彩度倍率（外側のタピオカ色を1とする）。
// 現在の tapiocaColor での最大値は明度 510/127（約4.015748）、彩度 127/51（約2.490196）。
// 色を変更したら最大値を再計算する。最大値以上の指定を受けた場合は変更を中断する。
const pearlCenterLightnessRatio = 0.8;
const pearlCenterSaturationRatio = 1.2;

// 文字サイズ・縁取り幅・文字間隔・初期中心Y（px）とフォント。
const titleSize = 302;
const titleStroke = 16;
const titleLetterSpacing = 19;
const titleStartY = 900;
const titleFont = '"Arial Rounded MT Bold", "Hiragino Maru Gothic ProN", "Nunito", sans-serif';

// 文字の沈降速度（px/s）。
const titleSinkSpeed = 25;

// 泡の色、一定の上昇速度（px/s）、出現時のフェード時間（ms）。
const bubbleColor = "#FFF1D5";
const bubbleRiseSpeed = 160;
const bubbleFadeInMs = 300;

// 泡の最初の揺れ幅（片側、px）、往復周期（ms）、指数減衰係数（1/s、0以上、大きいほど速く減衰）。
const bubbleSwayAmplitude = 34;
const bubbleSwayPeriodMs = 1300;
const bubbleSwayDecayRate = 0.8;

// 水玉の液色からの彩度・明度の変化量（-1〜1）、不透明度（0〜1）。
const dotSaturationDelta = -0.2388;
const dotLightnessDelta = 0.1;
const dotOpacity = 0.4;

// 水玉の上昇速度（px/s）、最小・最大直径（px）、配置用の乱数シード。
const dotRiseSpeed = 85.24431818181818;
const dotMinDiameter = 24;
const dotMaxDiameter = 150.15;
const dotSeed = 17;

// 各水玉の固定サイズ値と表示設定（trueで表示、falseで非表示）。
// 非表示を含む全要素の最小・最大サイズ値が最小・最大直径に対応する。
const dots = [
  { sizeValue: 0.632025, visible: true },
  { sizeValue: 0.327184, visible: true },
  { sizeValue: 0.012544, visible: false },
  { sizeValue: 0.188356, visible: true },
  { sizeValue: 0.224676, visible: true },
  { sizeValue: 0.788544, visible: true },
  { sizeValue: 0.937024, visible: true },
  { sizeValue: 0.678976, visible: false },
  { sizeValue: 0.046225, visible: true },
  { sizeValue: 0.060516, visible: true },
  { sizeValue: 0.000144, visible: true },
  { sizeValue: 0.400689, visible: false },
  { sizeValue: 0.620944, visible: true },
  { sizeValue: 0.703921, visible: true },
  { sizeValue: 0.3721, visible: true },
  { sizeValue: 0.625681, visible: false },
  { sizeValue: 0.001369, visible: true },
  { sizeValue: 0.281961, visible: true },
  { sizeValue: 0.549081, visible: true },
  { sizeValue: 0.094249, visible: false },
  { sizeValue: 0.197136, visible: true },
  { sizeValue: 0.000196, visible: true },
  { sizeValue: 0.300304, visible: true },
  { sizeValue: 0.591361, visible: false },
  { sizeValue: 0.690561, visible: true },
  { sizeValue: 0.186624, visible: true },
  { sizeValue: 0.544644, visible: true },
  { sizeValue: 0.635209, visible: false },
  { sizeValue: 0.045369, visible: true },
];

// 各泡の初期中心座標・直径（px）、再上昇開始からの待機時間（ms）、最初の揺れ方向（1は右、-1は左）。
const bubbles = [
  { x: 240, y: 405, diameter: 22, delayMs: 760, swayDirection: 1 },
  { x: 305, y: 452, diameter: 12, delayMs: 990, swayDirection: -1 },
  { x: 395, y: 520, diameter: 17, delayMs: 1350, swayDirection: 1 },
  { x: 620, y: 495, diameter: 14, delayMs: 1900, swayDirection: -1 },
  { x: 925, y: 540, diameter: 19, delayMs: 1750, swayDirection: 1 },
  { x: 1508, y: 482, diameter: 26, delayMs: 850, swayDirection: -1 },
  { x: 1576, y: 406, diameter: 13, delayMs: 1130, swayDirection: 1 },
  { x: 1710, y: 435, diameter: 19, delayMs: 1490, swayDirection: -1 },
  { x: 1815, y: 535, diameter: 16, delayMs: 2000, swayDirection: 1 },
];

// 粒の反射光の色と不透明度（0〜1）。
const pearlShineColor = "#FFDCB1";
const pearlShineOpacity = 0.58;
