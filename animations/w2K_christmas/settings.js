// 夜空・丸い星・モミに共通するHSLの色相（度、0〜360）。明度と彩度は各色の元の値を使う。
const skyHue = 140;
const zenith = `hsl(from #060b27 ${skyHue} s l)`;
const paleStar = `hsl(from #e4ffff ${skyHue} s l)`;
const accentStar = `hsl(from #ffdf90 ${skyHue} s l)`;
const distantPine = `hsl(from #103252 ${skyHue} s l)`;
const nearPine = `hsl(from #071430 ${skyHue} s l)`;

// 雪の結晶、差し込む光と文字の発光の色。
const snowCrystalColor = '#ffdf90';
const lightColor = '#58dfee';

// 内側・外側の光が共有する基準点（左上から右・下へpx）と中心線の角度。
// 横位置は beamOriginX で両方が移動する。角度は水平から時計回りに0より大きく90以下の度。
const beamOriginX = 307;
const beamOriginY = 102;
const beamAngle = 50;

// 内側の光の上端の横幅と下端までに増える横幅（px）、不透明度（0〜1）。
const beamTopWidth = 200;
const beamWidthIncrease = 300;
const beamOpacity = 0.2;

// 外側の光の上端の横幅と下端までに増える横幅（px）、不透明度（0〜1）。
const outerBeamTopWidth = 250;
const outerBeamWidthIncrease = 400;
const outerBeamOpacity = 0.1;

// 星空と森の乱数種、星の数、最大半径（px）、明滅の周期（ms）、片側の木の本数。
const skySeed = 534;
const starCount = 255;
const starRadius = 2.7;
const twinkleMs = 2600;
const pineCount = 16;

// LGTMの文字サイズ・字間・縁取りの線幅（px）、文字色・光が通った部分の色・縁取りの色。
const titleSize = 284.4;
const titleSpacing = 11;
const titleStrokeWidth = 10;
const titleColor = '#e42d48';
const titleHighlight = '#f66875';
const titleOutline = '#ffffff';

// LGTMを横切る光の幅（px）、傾き（度、正は上端が右）、周期と通過時間（ms）。
const sheenWidth = 210;
const sheenTilt = 18;
const sheenMs = 4000;
const sheenTravelMs = 1840;

// 左右の文字の初期中心X、文字サイズ、横移動量（px、右へ正）、落下開始時刻（ms）。
const glyphs = [
  { x: 116, size: 112, drift: 34, start: 2590 },
  { x: 1858, size: 139, drift: -38, start: 2200 },
];

// 文字の落下時間、切り替え間隔の最小・最大（ms）、文字色、発光半径（px）。
const fallMs = 8050;
const changeMinMs = 165;
const changeMaxMs = 365;
const glyphColor = '#c1faff';
const glyphGlow = 16;
