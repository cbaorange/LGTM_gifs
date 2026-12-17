// 各色は、空の暗部、天頂、環境光、地平線。
const skyDark = "#071326";
const skyTop = "#0f324e";
const skyLight = "#387873";
const skyHorizon = "#152945";

// 帯の明部・中間色・暗部、折り目、両端の明部・暗部、縁。
// 文字のハイライト・中間色・影色・落ち影。
// 柊の葉の明部・暗部・葉脈、実の明部・暗部、飾りの明部・暗部。
// 大きなコード文字の面・縁、背景のコードレインの先頭・残像。
const ribbonLight = "#7dc5c3";
const ribbonRed = "#326879";
const ribbonDark = "#20354e";
const foldDark = "#16273f";
const tailLight = "#5c9dae";
const tailDark = "#253d59";
const trim = "#bce2da";
const goldHighlight = "#fffce9";
const gold = "#d5e9d7";
const goldShade = "#93b3c6";
const titleShadow = "#153248";
const hollyLight = "#82b5b6";
const hollyDark = "#23516c";
const hollyVein = "#d0cbb9";
const berryLight = "#e5d9b0";
const berryDark = "#506d8b";
const starLight = "#f4ffec";
const starDark = "#5792a1";
const snowFill = "#edfffa";
const snowEdge = "#aad9d9";
const rainGlow = "#dbf8f1";
const rainNormal = "#9ecada";

// 帯の幅の半分、上端の高さ、中央で持ち上がる高さ、帯の厚み、端の絞り（px）。
// 帯の断面形状は 0 が曲面、1 が平らな中央と曲線の肩、2 が多面体。
// 折り返しの内向き・下向きの移動（px）、濃さ（0〜1）。
// 両端の長さ（px）、中央の厚みに対する比率、傾斜（度、正は下向き）、切り込み（px）。
// 金縁の幅・端からの距離、補助線の間隔（px、0 は補助線なし）。
// 文字の大きさ・字間（px）。
const halfWidth = 565;
const ribbonTop = 254;
const rise = 53;
const thickness = 208;
const endTaper = 52;
const faceProfile = 2;
const foldOffset = 57;
const foldDrop = 22;
const foldShade = 0.92;
const tailLength = 248;
const tailWidthRatio = 0.63;
const tailAngle = -13;
const notchDepth = 105;
const trimWidth = 3;
const trimInset = 14;
const stitchGap = 11;
const titleSize = 190;
const titleSpacing = 35;

// 大きなコード文字ごとの初期中心 x、サイズ、流れ終わるまでの横移動（px、正は右）と
// 回転（度、正は時計回り）、各文字列が動き始める時刻のずれ（ms）。
const fallingLetters = [
  { x: 103, size: 101, drift: 36, rotation: -29, delay: 0 },
  { x: 1830, size: 105, drift: -8, rotation: 37, delay: 350 },
];
// 横揺れ幅（px）、一緒に落ちる細い残像の間隔（px、0 は残像なし）。
// 文字の切り替えにかける時間（ms、0 は即時）、文字の輪郭の幅（px）、落ち切るまでの時間（ms）。
const swayDistance = 80;
const echoGap = 65;
const morphMs = 130;
const edgeWidth = 3;
const fallDurationMs = 8100;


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
const ornamentKind = "crystal";
const dashedTrim = 0;
const swingAngle = 5;
const sheenOpacity = 0.24;
const skyBands = 1;
const starCount = 119;
const ornamentScale = 1;

// 飾りごとの中心位置と大きさ（px）、傾き（度、正は時計回り）、揺れの位相ずれ（ms）。
const ornaments = [
  { x: 309, y: 214, size: 67, angle: 0, phase: 450 },
  { x: 385, y: 180, size: 38, angle: 0, phase: 1260 },
  { x: 1592, y: 249, size: 77, angle: 0, phase: 2100 },
  { x: 1670, y: 184, size: 35, angle: 0, phase: 2900 },
];
// 飾りの揺れと帯を横切る光沢の周期（ms）。
const ornamentPeriodMs = 4000;

// 乱数の種、背景コードの速さの倍率（1 が標準）、文字サイズ（px）、不透明度（0〜1）。
// 最前列のコード文字に混ぜる空気色の強さ（0〜1、小さいほど白く見える）。
const sceneSeed = 773;
const rainSpeed = 0.53;
const rainFontSize = 27;
const rainOpacity = 0.76;
const nearAtmosphere = 0.58;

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
