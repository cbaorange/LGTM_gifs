// フィールドの幅・高さ（px）。撮影サイズとは別に制作中の座標系を決める。
const sceneWidth = 1980;
const sceneHeight = 600;

// 星空の天頂・地平線、星の明部・暖色、雪原の背光。
const zenith = '#061426';
const horizon = '#1a3b53';
const starlight = '#d0f3ff';
const warmStarlight = '#f6d99e';
const snowlight = '#38708a';

// 星空の乱数種、星の数、星の最大半径（px）、明滅の周期（ms）。
const skySeed = 1182;
const starCount = 156;
const starRadius = 2.4;
const twinkleMs = 4000;

// オーロラの周期（ms）、各カーテンの下辺・膜の高さ（px）、明るさ（0〜1）、
// 揺れの最大横・縦移動（px、右・下へ正）、周期の開始位置（0〜1）、光の色（上端から順）。
const auroraMs = 8000;
const curtains = [
  { x: -135, y: 278, width: 2270, height: 258, opacity: 0.63, driftX: 114, driftY: -31, phase: 0.14, upper: '#6d60ea', lower: '#4ae9ae', edge: '#a7fbd9' },
  { x: -180, y: 223, width: 2290, height: 321, opacity: 0.8, driftX: -145, driftY: 38, phase: 0.56, upper: '#7678f2', lower: '#3be9b1', edge: '#b0ffe2' },
  { x: 390, y: 274, width: 1740, height: 225, opacity: 0.49, driftX: 96, driftY: 39, phase: 0.77, upper: '#8c63e0', lower: '#39cbd9', edge: '#c7fcff' },
];

// 幕の筋の数、下端の発光線の太さ（px）、発光のぼかし半径（px）。
const rayCount = 83;
const auroraEdgeWidth = 2.7;
const auroraBlur = 10;

// 山・雪面・樹林の奥から手前への色。点は左上から右・下へpx。
const mountainLayers = [
  { fill: '#203c59', ridge: '0,413 145,327 224,365 392,315 451,359 531,349 699,440 933,402 1143,440 1330,384 1419,404 1550,338 1617,354 1787,278 1905,351 1980,316' },
  { fill: '#102b41', ridge: '0,424 216,398 325,418 466,380 590,455 764,436 900,472 1148,459 1319,443 1448,459 1577,395 1719,415 1867,363 1980,390' },
  { fill: '#0b1d32', ridge: '0,477 257,440 462,458 571,498 768,515 1016,533 1266,509 1459,474 1712,478 1980,442' },
];
const summitSnow = '#9bcce2';
const pineColor = '#081728';

// 左右のモミの本数、最大の木の高さ（px）。
const pineCount = 19;
const pineHeight = 220;

// 帯の半幅、帯の厚さ、上辺右端を上げる距離、正面の反り幅（px）。
const halfWidth = 558;
const ribbonThickness = 238;
const ribbonTilt = 26;
const ribbonBend = 30;

// 左右の尾の先端基準（中央から右・下へpx）、尾の幅、切れ込みの奥行き（px）。
const tails = [
  { side: -1, x: -815, y: 446, width: 141, notch: 49 },
  { side: 1, x: 823, y: 276, width: 120, notch: 46 },
];

// 金糸の縁からの距離・太さ（px）。タイトルの字の高さ（px）、字間（px）。
const trimInset = 13;
const trimWidth = 2.3;
const titleSize = 202;
const titleSpacing = 13;

// サテン正面・尾、文字の金属面、金糸のグラデーション。各組は開始点からの位置（0〜1）と色。
const satin = [[0, '#401932'], [0.14, '#843451'], [0.32, '#623049'], [0.46, '#a34366'], [0.7, '#5c2349'], [0.85, '#a64c70'], [1, '#511c40']];
const tailSatin = [[0, '#254b5d'], [0.26, '#673758'], [0.53, '#341b41'], [0.8, '#7e3658'], [1, '#294252']];
const foil = [[0,'#acffdc'], [0.17,'#efffe7'], [0.43,'#edd29f'], [0.53,'#ae785e'], [0.75,'#f3d99c'], [1,'#fce6ae']];
const thread = [[0, '#64e2b9'], [0.27, '#e2ce94'], [0.55, '#b98168'], [0.79, '#efd99e'], [1, '#83ddd9']];

// リボンの裏、文字の影、反射光、金属の縁、飾りのガラスの明部と暗部。
const foldColor = '#22152e';
const titleShadow = '#25152f';
const reflectedMint = '#75ffe2';
const reflectedViolet = '#b998ff';
const metal = '#e2ca99';
const glassLight = '#b6fdf4';
const glassDark = '#20304c';

// つり飾りの種類・支点（左上から右・下へpx）、糸の長さ（px）、原寸に対する倍率、
// 揺れ幅（度）、揺れ周期の開始位置（0〜1）。
const baubles = [
  { shape: 'sphere', x: 414, y: 452, length: 35, scale: 0.95, angle: 8, phase: 0.2 },
  { shape: 'drop', x: 1557, y: 316, length: 116, scale: 1.15, angle: 13, phase: 0.54 },
];

// 各文字の初期位置・文字サイズ・横移動量（px、右へ正）、落下開始時刻（ms）。
const glyphs = [
  { x: 117, size: 112, drift: 45, start: 2600 },
  { x: 1854, size: 126, drift: -27, start: 1880 },
];

// 文字の落下時間、切り替え間隔の最小・最大（ms）、文字色、発光半径（px）。
const fallMs = 7900;
const changeMinMs = 160;
const changeMaxMs = 340;
const glyphColor = '#b4efdf';
const glyphGlow = 14;
