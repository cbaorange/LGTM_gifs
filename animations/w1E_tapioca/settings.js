// 描画領域の幅・高さ（px）。
const sceneWidth = 1980;
const sceneHeight = 600;

// 背景、背景のドット、ラベル表面・影、文字・輪郭、粒・反射光の色。
const backgroundColor = "#BCE9D9";
const backgroundDotColor = "#9ED9C5";
const labelColor = "#FFF0C9";
const labelShadowColor = "#E8B875";
const inkColor = "#462D24";
const pearlColor = "#734239";
const shineColor = "#FFD2AD";

// 背景ドットの間隔（px）。
const dotGap = 73;

// ラベルの幅・高さ・縁取り幅・文字サイズ（px）と書体。
const labelWidth = 1060;
const labelHeight = 282;
const labelOutline = 8;
const titleSize = 231;
const titleFont = '"Arial Rounded MT Bold", "Hiragino Maru Gothic ProN", "Nunito", sans-serif';

// ラベルの登場開始時刻と所要時間（ms）。
const labelDelayMs = 235;
const labelEnterMs = 970;

// 各粒の終点（px）、直径（px）、進入方向（左 1・右 -1）、開始時刻（ms）。
const pearls = [
  { x: 166, y: 376, diameter: 115, direction: 1, delayMs: 90 },
  { x: 335, y: 329, diameter: 72, direction: 1, delayMs: 165 },
  { x: 245, y: 227, diameter: 49, direction: 1, delayMs: 230 },
  { x: 432, y: 169, diameter: 64, direction: 1, delayMs: 275 },
  { x: 575, y: 96, diameter: 42, direction: 1, delayMs: 335 },
  { x: 710, y: 88, diameter: 24, direction: 1, delayMs: 470 },
  { x: 1699, y: 208, diameter: 112, direction: -1, delayMs: 115 },
  { x: 1601, y: 317, diameter: 71, direction: -1, delayMs: 185 },
  { x: 1790, y: 349, diameter: 57, direction: -1, delayMs: 250 },
  { x: 1540, y: 453, diameter: 67, direction: -1, delayMs: 305 },
  { x: 1360, y: 494, diameter: 42, direction: -1, delayMs: 390 },
  { x: 1249, y: 514, diameter: 24, direction: -1, delayMs: 495 },
];

// 粒の進入距離・弾みの高さ（px）。進入・その後の浮遊の所要時間（ms）。
const pearlEnterDistance = 510;
const pearlHopHeight = 48;
const pearlEnterMs = 820;
const pearlFloatMs = 3650;
