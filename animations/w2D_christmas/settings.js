// 各色は、空の暗部、天頂、環境光、地平線。
const skyDark = "#041316";
const skyTop = "#0c2c2e";
const skyLight = "#42736d";
const skyHorizon = "#193731";

// 帯の明部・中間色・暗部、折り目、両端の明部・暗部、縁。
// 文字のハイライト・中間色・影色・落ち影。
// 柊の葉の明部・暗部・葉脈、実の明部・暗部、飾りの明部・暗部。
// 大きなコード文字の面・縁、背景のコードレインの先頭・残像。
const ribbonLight = "#407e6e";
const ribbonRed = "#1d564d";
const ribbonDark = "#112d34";
const foldDark = "#0d2228";
const tailLight = "#3c7360";
const tailDark = "#203d3e";
const trim = "#e0b985";
const goldHighlight = "#ffeed2";
const gold = "#d8bb82";
const goldShade = "#9a7153";
const titleShadow = "#0b2425";
const hollyLight = "#659c79";
const hollyDark = "#193c35";
const hollyVein = "#a4b494";
const berryLight = "#ffc599";
const berryDark = "#a86650";
const starLight = "#fce8b2";
const starDark = "#8c6548";
const snowFill = "#ebfff3";
const snowEdge = "#87c2ae";
const rainGlow = "#d1f0da";
const rainNormal = "#a2cabb";

// 帯の幅の半分、上端の高さ、中央で持ち上がる高さ、帯の厚み、端の絞り（px）。
// 帯の断面形状は 0 が曲面、1 が平らな中央と曲線の肩、2 が多面体。
// 折り返しの内向き・下向きの移動（px）、濃さ（0〜1）。
// 両端の長さ（px）、中央の厚みに対する比率、傾斜（度、正は下向き）、切り込み（px）。
// 金縁の幅・端からの距離、補助線の間隔（px、0 は補助線なし）。
// 文字の大きさ・字間（px）。
const halfWidth = 540;
const ribbonTop = 210;
const rise = 24;
const thickness = 232;
const endTaper = 20;
const faceProfile = 1;
const foldOffset = 52;
const foldDrop = 32;
const foldShade = 0.94;
const tailLength = 250;
const tailWidthRatio = 0.67;
const tailAngle = 12;
const notchDepth = 84;
const trimWidth = 3;
const trimInset = 21;
const stitchGap = 9;
const titleSize = 216;
const titleSpacing = 22;

// 大きなコード文字ごとの初期中心 x、サイズ、流れ終わるまでの横移動（px、正は右）と
// 回転（度、正は時計回り）、各文字列が動き始める時刻のずれ（ms）。
const fallingLetters = [
  { x: 112, size: 100, drift: 58, rotation: -29, delay: 0 },
  { x: 1815, size: 126, drift: 32, rotation: 28, delay: 260 },
];
// 横揺れ幅（px）、一緒に落ちる細い残像の間隔（px、0 は残像なし）。
// 文字の切り替えにかける時間（ms、0 は即時）、文字の輪郭の幅（px）、落ち切るまでの時間（ms）。
const swayDistance = 76;
const echoGap = 50;
const morphMs = 115;
const edgeWidth = 3;
const fallDurationMs = 8190;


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
const ornamentKind = "bauble";
const dashedTrim = 1;
const swingAngle = 3;
const sheenOpacity = 0;
const skyBands = 0;
const starCount = 84;
const ornamentScale = 1;

// 飾りごとの中心位置と大きさ（px）、傾き（度、正は時計回り）、揺れの位相ずれ（ms）。
const ornaments = [
  { x: 354, y: 218, size: 55, angle: 0, phase: 0 },
  { x: 416, y: 154, size: 33, angle: 0, phase: 830 },
  { x: 1573, y: 284, size: 60, angle: 0, phase: 1950 },
  { x: 1641, y: 174, size: 39, angle: 0, phase: 1380 },
];
// 飾りの揺れと帯を横切る光沢の周期（ms）。
const ornamentPeriodMs = 4000;

// 乱数の種、背景コードの速さの倍率（1 が標準）、文字サイズ（px）、不透明度（0〜1）。
// 最前列のコード文字に混ぜる空気色の強さ（0〜1、小さいほど白く見える）。
const sceneSeed = 911;
const rainSpeed = 0.56;
const rainFontSize = 30;
const rainOpacity = 0.83;
const nearAtmosphere = 0.63;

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
