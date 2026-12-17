// 各色は、空の暗部、天頂、環境光、地平線。
const skyDark = "#071024";
const skyTop = "#1b3861";
const skyLight = "#467ea1";
const skyHorizon = "#203449";

// 帯の明部・中間色・暗部、折り目、両端の明部・暗部、縁。
// 文字のハイライト・中間色・影色・落ち影。
// 柊の葉の明部・暗部・葉脈、実の明部・暗部、飾りの明部・暗部。
// 大きなコード文字の面・縁、背景のコードレインの先頭・残像。
const ribbonLight = "#ea936f";
const ribbonRed = "#a83f37";
const ribbonDark = "#5e233c";
const foldDark = "#322135";
const tailLight = "#b95e51";
const tailDark = "#622e41";
const trim = "#ecc8ac";
const goldHighlight = "#fff7e7";
const gold = "#f6d8b6";
const goldShade = "#bc8879";
const titleShadow = "#432239";
const hollyLight = "#7eaaa5";
const hollyDark = "#245063";
const hollyVein = "#c2d2bd";
const berryLight = "#f8a49b";
const berryDark = "#993f55";
const starLight = "#fff0d0";
const starDark = "#ac806b";
const snowFill = "#effbff";
const snowEdge = "#a2cde1";
const rainGlow = "#e2f8ff";
const rainNormal = "#a9d2e8";

// 帯の幅の半分、上端の高さ、中央で持ち上がる高さ、帯の厚み、端の絞り（px）。
// 帯の断面形状は 0 が曲面、1 が平らな中央と曲線の肩、2 が多面体。
// 折り返しの内向き・下向きの移動（px）、濃さ（0〜1）。
// 両端の長さ（px）、中央の厚みに対する比率、傾斜（度、正は下向き）、切り込み（px）。
// 金縁の幅・端からの距離、補助線の間隔（px、0 は補助線なし）。
// 文字の大きさ・字間（px）。
const halfWidth = 550;
const ribbonTop = 221;
const rise = 52;
const thickness = 232;
const endTaper = 15;
const faceProfile = 0;
const foldOffset = 49;
const foldDrop = 34;
const foldShade = 0.86;
const tailLength = 225;
const tailWidthRatio = 0.82;
const tailAngle = 6;
const notchDepth = 69;
const trimWidth = 2;
const trimInset = 14;
const stitchGap = 8;
const titleSize = 226;
const titleSpacing = 16;

// 大きなコード文字ごとの初期中心 x、サイズ、流れ終わるまでの横移動（px、正は右）と
// 回転（度、正は時計回り）、各文字列が動き始める時刻のずれ（ms）。
const fallingLetters = [
  { x: 141, size: 118, drift: 59, rotation: -14, delay: 120 },
  { x: 1772, size: 126, drift: 42, rotation: 21, delay: 0 },
];
// 横揺れ幅（px）、一緒に落ちる細い残像の間隔（px、0 は残像なし）。
// 文字の切り替えにかける時間（ms、0 は即時）、文字の輪郭の幅（px）、落ち切るまでの時間（ms）。
const swayDistance = 57;
const echoGap = 30;
const morphMs = 95;
const edgeWidth = 3;
const fallDurationMs = 8400;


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
const dashedTrim = 1;
const swingAngle = 0;
const sheenOpacity = 0;
const skyBands = 0;
const starCount = 83;
const ornamentScale = 1;

// 飾りごとの中心位置と大きさ（px）、傾き（度、正は時計回り）、揺れの位相ずれ（ms）。
const ornaments = [
  { x: 436, y: 225, size: 116, angle: 7, phase: 0 },
  { x: 1514, y: 450, size: 104, angle: -15, phase: 1500 },
];
// 飾りの揺れと帯を横切る光沢の周期（ms）。
const ornamentPeriodMs = 4000;

// 乱数の種、背景コードの速さの倍率（1 が標準）、文字サイズ（px）、不透明度（0〜1）。
// 最前列のコード文字に混ぜる空気色の強さ（0〜1、小さいほど白く見える）。
const sceneSeed = 1088;
const rainSpeed = 0.61;
const rainFontSize = 27.5;
const rainOpacity = 0.92;
const nearAtmosphere = 0.7;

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
