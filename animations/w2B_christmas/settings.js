// 各色は、空の暗部、天頂、環境光、地平線。
const skyDark = "#050c22";
const skyTop = "#101f45";
const skyLight = "#274674";
const skyHorizon = "#251826";

// 帯の明部・中間色・暗部、折り目、両端の明部・暗部、縁。
// 文字のハイライト・中間色・影色・落ち影。
// 柊の葉の明部・暗部・葉脈、実の明部・暗部、飾りの明部・暗部。
// 大きなコード文字の面・縁、背景のコードレインの先頭・残像。
const ribbonLight = "#f17570";
const ribbonRed = "#a52943";
const ribbonDark = "#62152f";
const foldDark = "#300d25";
const tailLight = "#b13d49";
const tailDark = "#642035";
const trim = "#f3c58c";
const goldHighlight = "#fff4d8";
const gold = "#f0c681";
const goldShade = "#a96b44";
const titleShadow = "#410d25";
const hollyLight = "#64a693";
const hollyDark = "#154a4c";
const hollyVein = "#95b9a3";
const berryLight = "#fa9980";
const berryDark = "#922a42";
const starLight = "#fff0c8";
const starDark = "#af825d";
const snowFill = "#edf6ff";
const snowEdge = "#91aed4";
const rainGlow = "#dceaff";
const rainNormal = "#a0b9df";

// 帯の幅の半分、上端の高さ、中央で持ち上がる高さ、帯の厚み、端の絞り（px）。
// 帯の断面形状は 0 が曲面、1 が平らな中央と曲線の肩、2 が多面体。
// 折り返しの内向き・下向きの移動（px）、濃さ（0〜1）。
// 両端の長さ（px）、中央の厚みに対する比率、傾斜（度、正は下向き）、切り込み（px）。
// 金縁の幅・端からの距離、補助線の間隔（px、0 は補助線なし）。
// 文字の大きさ・字間（px）。
const halfWidth = 535;
const ribbonTop = 237;
const rise = 77;
const thickness = 248;
const endTaper = 0;
const faceProfile = 0;
const foldOffset = 46;
const foldDrop = 38;
const foldShade = 0.78;
const tailLength = 230;
const tailWidthRatio = 0.9;
const tailAngle = 16;
const notchDepth = 52;
const trimWidth = 3;
const trimInset = 13;
const stitchGap = 0;
const titleSize = 240;
const titleSpacing = 9;

// 大きなコード文字ごとの初期中心 x、サイズ、流れ終わるまでの横移動（px、正は右）と
// 回転（度、正は時計回り）、各文字列が動き始める時刻のずれ（ms）。
const fallingLetters = [
  { x: 192, size: 100, drift: 23, rotation: -16, delay: 170 },
  { x: 1762, size: 146, drift: 36, rotation: 15, delay: 0 },
];
// 横揺れ幅（px）、一緒に落ちる細い残像の間隔（px、0 は残像なし）。
// 文字の切り替えにかける時間（ms、0 は即時）、文字の輪郭の幅（px）、落ち切るまでの時間（ms）。
const swayDistance = 0;
const echoGap = 0;
const morphMs = 0;
const edgeWidth = 4;
const fallDurationMs = 9050;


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
const ornamentKind = "holly";
const dashedTrim = 0;
const swingAngle = 0;
const sheenOpacity = 0;
const skyBands = 0;
const starCount = 94;
const ornamentScale = 1;

// 飾りごとの中心位置と大きさ（px）、傾き（度、正は時計回り）、揺れの位相ずれ（ms）。
const ornaments = [
  { x: 441, y: 239, size: 142, angle: -12, phase: 0 },
  { x: 1490, y: 471, size: 132, angle: 14, phase: 1000 },
];
// 飾りの揺れと帯を横切る光沢の周期（ms）。
const ornamentPeriodMs = 4000;

// 乱数の種、背景コードの速さの倍率（1 が標準）、文字サイズ（px）、不透明度（0〜1）。
// 最前列のコード文字に混ぜる空気色の強さ（0〜1、小さいほど白く見える）。
const sceneSeed = 846;
const rainSpeed = 0.7;
const rainFontSize = 28.6;
const rainOpacity = 1;
const nearAtmosphere = 0.76;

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
