// 夜空と下から差す光の色、光源の位置（左上から右・下へ、画面幅・高さを1とする）。
// 光の横・縦の半径（画面幅・高さを1とする正の倍率）、文字の雨の不透明度（0〜1）。
const zenith = '#091c3b';
const lowerLight = '#58dfee';
const lightX = 0.5;
const lightY = 1.1;
const lightRadiusX = 0.58;
const lightRadiusY = 0.49;
const rainOpacity = 0.8;

// 星と落下文字の乱数種、星の数、基本半径（px）、光条のある星の明滅周期（ms）。
const skySeed = 545;
const starCount = 255;
const starRadius = 2.7;
const twinkleMs = 2600;

// 金色の星を表示する（true）、非表示にする（false）。
const showGoldStars = false;

// 非表示にする星の番号（0始まり）。乱数種534でGの内側にある金色の星。
const hiddenStarIds = [168];

// 星の青白色と金色、丸い星の不透明度、光条のある星の最暗時と最明時の不透明度（各0〜1）。
const coolStarColor = '#e4ffff';
const warmStarColor = '#ffc52a';
const roundStarOpacity = 0.5;
const dimStarOpacity = 0.14;
const brightStarOpacity = 0.85;

// 遠景と近景のモミの色。
const distantPine = '#164060';
const nearPine = '#06132c';

// 遠景の各木の幹の中心（左端から右へpx）、下端からの高さ（px）。
const distantTrees = [
  { x: -12, height: 225 },
  { x: 56, height: 306 },
  { x: 94, height: 198 },
  { x: 171, height: 240 },
  { x: 204, height: 184 },
  { x: 280, height: 137 },
  { x: 314, height: 208 },
  { x: 365, height: 165 },
  { x: 433, height: 92 },
  { x: 462, height: 135 },
  { x: 493, height: 104 },
  { x: 560, height: 78 },
  { x: 582, height: 108 },
  { x: 626, height: 59 },
  { x: 648, height: 77 },
  { x: 1310, height: 62 },
  { x: 1348, height: 87 },
  { x: 1375, height: 65 },
  { x: 1429, height: 120 },
  { x: 1462, height: 92 },
  { x: 1534, height: 138 },
  { x: 1568, height: 177 },
  { x: 1616, height: 116 },
  { x: 1675, height: 204 },
  { x: 1706, height: 144 },
  { x: 1778, height: 171 },
  { x: 1849, height: 267 },
  { x: 1892, height: 212 },
  { x: 1960, height: 304 },
];

// 近景の各木の幹の中心（左端から右へpx）、下端からの高さ（px）。
const nearTrees = [
  { x: 15, height: 167 },
  { x: 74, height: 114 },
  { x: 129, height: 214 },
  { x: 155, height: 116 },
  { x: 232, height: 157 },
  { x: 258, height: 109 },
  { x: 337, height: 95 },
  { x: 395, height: 145 },
  { x: 417, height: 88 },
  { x: 476, height: 63 },
  { x: 519, height: 99 },
  { x: 539, height: 60 },
  { x: 605, height: 71 },
  { x: 672, height: 44 },
  { x: 1290, height: 39 },
  { x: 1331, height: 53 },
  { x: 1405, height: 77 },
  { x: 1444, height: 50 },
  { x: 1495, height: 114 },
  { x: 1516, height: 73 },
  { x: 1593, height: 89 },
  { x: 1643, height: 142 },
  { x: 1691, height: 92 },
  { x: 1737, height: 162 },
  { x: 1759, height: 109 },
  { x: 1811, height: 213 },
  { x: 1869, height: 117 },
  { x: 1923, height: 177 },
  { x: 1991, height: 227 },
];

// タイトルの書体、太さ（100〜900）、サイズと字間（px、正で広がる）、塗りの色。
const titleFont = '"Liberation Sans", Arial, sans-serif';
const titleWeight = 700;
const titleSize = 300;
const titleSpacing = 22;
const titleColor = '#E6AB22';

// タイトルの中心位置（画面上端0〜下端1）。
const titleCenterY = 0.5;

// フィールド下端から画像までの間隔、各画像の横幅、画像間の隙間（元のフィールド幅1980pxのときのpx）。
const galleryTopGap = 24;
const galleryImageWidth = 530;
const galleryGap = 24;

// 画像の下方向への追加移動量（画像1枚の高さを1とする倍率）。
const galleryDownshift = 1.2;

// アイコンの直径、アイコンと文章の横の間隔、見出し・本文の文字サイズ、行間（元のフィールド幅1980pxのときのpx）。
const profileIconDiameter = 176;
const profileTextGap = 32;
const nextYearHeadingSize = 42;
const nextYearTextSize = 62;
const nextYearLineGap = 8;

// 元画像上の円形切り抜きの直径と、切り抜き上端の座標（元画像のpx、負で上側に余白）。
const profileCropDiameter = 260;
const profileCropTop = -20;

// 境界の弧の頂点（文字の上端0〜下端1）、下部に加算する環境光の強さ（各0〜1）。
const goldSplit = 2 / 3;
const goldLightAmount = 0.07;

// 雪と雪に混ざる文字の書体。
const snowFont = 'monospace';

// 雪の結晶と「|」を除く文字のサイズ倍率（各列の雪のサイズを1とする正の数）。
const nonSnowScale = 0.65;

// 雪に混ざる「|」の文字サイズ倍率（各列の雪のサイズを1とする正の数）。
const snowBarScale = 0.9;

// 左右に降る雪の結晶の候補。最初の記号は絵文字ではなく文字として表示する指定付き。
const snowCharacters = ['❄︎','❄︎','❄︎','❄︎','❄︎','❄︎','❄︎','❄︎','❅','❅','❅','❅','❆','❆','❆','|','|','|','|','晶'];

// 雪の初期中心（左上から右・下へpx）、文字サイズ（px）、倍率1で落下時間ぶん進む横移動量（px、右へ正）。
// タイトルにかかる雪だけは、画面左端の代わりにタイトルの右端からの距離を指定する。
const glyphs = [
  { x: 116, y: 78, size: 140, drift: 134 },
  { x: 414, y: 146, size: 75, drift: 70 },
  { fromTitle: 14, y: 210, size: 100, drift: 90 },
  { x: 1839, y: 2, size: 135, drift: 95 },
];

// 雪の横速度にかける倍率の最小・最大（1で元の速度、0で停止、負で逆向き）。
const driftMultiplierMin = -2;
const driftMultiplierMax = 2;

// 雪ごとに倍率を保つ時間の最小・最大（ms、0より大きい値）。
const driftIntervalMinMs = 800;
const driftIntervalMaxMs = 4000;

// 文字の落下時間（ms）、切り替え間隔の候補（ms、正の整数を1つ以上）、文字色。
// 各候補は等確率。同じ値を複数入れると、その分だけ選ばれやすくなる。
const fallMs = 12000;
const changeIntervalsMs = [100,110,60,170,180,100,110,60,170,180,  400, 1200];
const glyphColor = 'rgba(196, 249, 255, 0.8)';
