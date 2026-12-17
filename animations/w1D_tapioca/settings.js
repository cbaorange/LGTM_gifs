// 描画領域の幅・高さ（px）。
const sceneWidth = 1980;
const sceneHeight = 600;

// 背景、背景の円、輪郭、文字の縁取り、ミルクティー、ストロー、粒の色。
const backgroundColor = "#EEE2FF";
const diskColor = "#F9F0FF";
const inkColor = "#43294B";
const outlineColor = "#FFF4E1";
const teaColor = "#EAB882";
const strawColor = "#F995A3";
const pearlColor = "#75454D";

// タイトルの書体と文字サイズ（px）。
const titleFont = '"Arial Rounded MT Bold", "Hiragino Maru Gothic ProN", "Nunito", sans-serif';
const titleSize = 268;

// カップ本体の幅と高さ（px）。登場時に下から移動する距離（px）と所要時間（ms）。
const cupWidth = 250;
const cupHeight = 260;
const cupEnterDistance = 480;
const cupEnterMs = 1040;

// 各カップの中心座標（px）、傾き（度、正は時計回り）、開始時刻（ms）。
const cups = [
  { x: 358, y: 363, angle: 17, delayMs: 100 },
  { x: 1622, y: 363, angle: -17, delayMs: 200 },
];

// 各粒の、カップ本体の幅・高さに対する中心位置（0〜1）、直径（px）、弾みの時間差（ms）。
const pearls = [
  { x: 0.18, y: 0.69, diameter: 40, delayMs: 0 },
  { x: 0.36, y: 0.84, diameter: 37, delayMs: 85 },
  { x: 0.56, y: 0.73, diameter: 45, delayMs: 130 },
  { x: 0.73, y: 0.86, diameter: 36, delayMs: 195 },
  { x: 0.83, y: 0.65, diameter: 33, delayMs: 265 },
];

// 粒の弾みの高さ（px）と所要時間（ms）。
const pearlHopHeight = 31;
const pearlHopMs = 490;

// 文字が弾んで登場する開始時刻と所要時間（ms）。
const titleDelayMs = 490;
const titleEnterMs = 825;

// 粒が弾み始めて次に弾み始めるまでの間隔（ms）。
const pearlHopIntervalMs = 3100;
