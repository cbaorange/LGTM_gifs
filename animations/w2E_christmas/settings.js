// 各色は、空の暗部、天頂、環境光、地平線。
const skyDark = "#0c1029";
const skyTop = "#262044";
const skyLight = "#54416b";
const skyHorizon = "#392a4d";

// 帯の明部・中間色・暗部、折り目、両端の明部・暗部、縁。
// 文字のハイライト・中間色・影色・落ち影。
// 柊の葉の明部・暗部・葉脈、実の明部・暗部、飾りの明部・暗部。
// 大きなコード文字の面・縁、背景のコードレインの先頭・残像。
const ribbonLight = "#b984a0";
const ribbonRed = "#713858";
const ribbonDark = "#3b2346";
const foldDark = "#251831";
const tailLight = "#a27290";
const tailDark = "#52324f";
const trim = "#e4c19d";
const goldHighlight = "#fff7dd";
const gold = "#f4cd96";
const goldShade = "#bd8a85";
const titleShadow = "#301831";
const hollyLight = "#7b86a0";
const hollyDark = "#443c69";
const hollyVein = "#b8adc4";
const berryLight = "#f7c4b3";
const berryDark = "#8a557b";
const starLight = "#fff2c2";
const starDark = "#986d9f";
const snowFill = "#fff0fc";
const snowEdge = "#ccace6";
const rainGlow = "#ebdafd";
const rainNormal = "#aa9bca";

// 帯の幅の半分、上端の高さ、中央で持ち上がる高さ、帯の厚み、端の絞り（px）。
// 帯の断面形状は 0 が曲面、1 が平らな中央と曲線の肩、2 が多面体。
// 折り返しの内向き・下向きの移動（px）、濃さ（0〜1）。
// 両端の長さ（px）、中央の厚みに対する比率、傾斜（度、正は下向き）、切り込み（px）。
// 金縁の幅・端からの距離、補助線の間隔（px、0 は補助線なし）。
// 文字の大きさ・字間（px）。
const halfWidth = 548;
const ribbonTop = 250;
const rise = 48;
const thickness = 214;
const endTaper = 39;
const faceProfile = 2;
const foldOffset = 46;
const foldDrop = 27;
const foldShade = 0.85;
const tailLength = 226;
const tailWidthRatio = 0.69;
const tailAngle = -3;
const notchDepth = 98;
const trimWidth = 3;
const trimInset = 15;
const stitchGap = 10;
const titleSize = 201;
const titleSpacing = 29;

// 大きなコード文字ごとの初期中心 x、サイズ、流れ終わるまでの横移動（px、正は右）と
// 回転（度、正は時計回り）、各文字列が動き始める時刻のずれ（ms）。
const fallingLetters = [
  { x: 137, size: 104, drift: 58, rotation: 31, delay: 200 },
  { x: 1806, size: 114, drift: -55, rotation: -22, delay: 0 },
];
// 横揺れ幅（px）、一緒に落ちる細い残像の間隔（px、0 は残像なし）。
// 文字の切り替えにかける時間（ms、0 は即時）、文字の輪郭の幅（px）、落ち切るまでの時間（ms）。
const swayDistance = 127;
const echoGap = 55;
const morphMs = 125;
const edgeWidth = 3;
const fallDurationMs = 7850;


// 大きな文字の出現時刻（ms）、開始・終了位置の y（px、正は下）。
const letterStartMs = 2300;
const letterStartY = -152;
const letterEndY = 748;

// 文字ごとの表示時間（ms）。順に適用して反復する。
const letterIntervalsMs = [
  283, 412, 319, 248, 381, 305, 458, 272, 338, 417,
  307, 362, 224, 395, 288, 437, 318, 255, 367, 330,
];

// 飾りの形（holly、bauble、star、crystal）。
// 補助線の点線（0/1）、飾りが揺れる片側の角度（度）、光沢の最大不透明度（0〜1）。
// 静止する空の光の帯（0/1）、星の数、飾りの大きさの倍率。
const ornamentKind = "star";
const dashedTrim = 0;
const swingAngle = 5;
const sheenOpacity = 0.18;
const skyBands = 1;
const starCount = 62;
const ornamentScale = 1;

// 飾りごとの中心位置と大きさ（px）、傾き（度、正は時計回り）、揺れの位相ずれ（ms）。
const ornaments = [
  { x: 363, y: 180, size: 87, angle: -16, phase: 1000 },
  { x: 449, y: 132, size: 22, angle: 17, phase: 2000 },
  { x: 1526, y: 419, size: 81, angle: 12, phase: 2800 },
  { x: 1666, y: 368, size: 32, angle: -7, phase: 760 },
];
// 飾りの揺れと帯を横切る光沢の周期（ms）。
const ornamentPeriodMs = 4000;

// 乱数の種、背景コードの速さの倍率（1 が標準）、文字サイズ（px）、不透明度（0〜1）。
// 最前列のコード文字に混ぜる空気色の強さ（0〜1、小さいほど白く見える）。
const sceneSeed = 1204;
const rainSpeed = 0.61;
const rainFontSize = 27;
const rainOpacity = 0.8;
const nearAtmosphere = 0.66;

window.Christmas = {
  background: skyDark,
  colors: {
    skyDark, skyTop, skyLight, skyHorizon,
    ribbonLight, ribbonRed, ribbonDark, foldDark, tailLight, tailDark, trim,
    goldHighlight, gold, goldShade, titleShadow, hollyLight, hollyDark, hollyVein,
    berryLight, berryDark, starLight, starDark, snowFill, snowEdge, rainGlow, rainNormal,
  },
  ribbon: {
    halfWidth, top: ribbonTop, rise, thickness, endTaper, faceProfile, foldOffset, foldDrop, foldShade,
    tailLength, tailWidthRatio, tailAngle, notchDepth, trimWidth, trimInset, stitchGap,
    titleSize, titleSpacing, dashedTrim, sheenOpacity,
  },
  snow: {
    seed: sceneSeed, fallingLetters, swayDistance, echoGap, morphMs, edgeWidth,
    duration: fallDurationMs, start: letterStartMs, startY: letterStartY, endY: letterEndY,
    intervals: letterIntervalsMs,
  },
  sky: { starCount, skyBands },
  decoration: { ornaments, ornamentKind, swingAngle, ornamentScale, periodMs: ornamentPeriodMs },
  rain: { seed: sceneSeed, speed: rainSpeed, size: rainFontSize, opacity: rainOpacity, nearAtmosphere },
};
