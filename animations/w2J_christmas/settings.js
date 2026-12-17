// 夜空、差し込む光と文字の発光、月、遠景と近景のモミの色。
const zenith = '#060b27';
const moonlight = '#58dfee';
const moonColor = '#e4ffff';
const distantPine = '#103252';
const nearPine = '#071430';

// 光の中心線の角度（水平から時計回りに0より大きく90以下の度）。
const beamAngle = 50;

// 内側の光の上端の横幅と下端までに増える横幅（px）、不透明度（0〜1）。
const beamTopWidth = 200;
const beamWidthIncrease = 300;
const beamOpacity = 0.2;

// 外側の光の上端の横幅と下端までに増える横幅（px）、不透明度（0〜1）。
const outerBeamTopWidth = 250;
const outerBeamWidthIncrease = 400;
const outerBeamOpacity = 0.1;

// 月の中心（左上から右・下へpx）、半径（px）。
const moonX = 307;
const moonY = 102;
const moonRadius = 52;

// 星空と森の乱数種、星の数、最大半径（px）、明滅の周期（ms）、片側の木の本数。
const skySeed = 534;
const starCount = 255;
const starRadius = 2.7;
const twinkleMs = 2600;
const pineCount = 16;

// リボン正面の半幅、両端の上端位置（下へ正）、アーチの高さ、帯の厚さ（px）。
const halfWidth = 536;
const ribbonTop = 222;
const rise = 62;
const thickness = 256;

// 折り返しの内側・下側へのずれ、尾の長さ（px）、尾幅の帯厚に対する倍率、
// 尾の角度（水平から下へ正、度）、切れ込みの深さ、金糸の太さ・縁からの距離（px）。
const foldOffset = 50;
const foldDrop = 35;
const tailLength = 245;
const tailWidthRatio = 0.83;
const tailAngle = 14;
const notchDepth = 65;
const trimWidth = 3;
const trimInset = 13;

// 文字サイズ、字間、帯上端からのベースライン（px）、光沢の通過周期（ms）。
const titleSize = 237;
const titleSpacing = 11;
const titleBaseline = 207;
const sheenMs = 4000;

// サテンの横方向の反射、上から下の陰影、尾の反射、金箔の縦方向の反射。
// 各組は開始点からの位置（0〜1）と色。
const satin = [[0,'#461137'],[0.045,'#ad2452'],[0.12,'#f15a73'],[0.24,'#b31341'],[0.49,'#df2442'],[0.71,'#b80f38'],[0.88,'#861238'],[0.958,'#ca3050'],[1,'#510e31']];
const shading = [[0,'#b8eaffaa'],[0.055,'#ff87aa44'],[0.35,'#fc555500'],[0.9,'#25062a88'],[1,'#690f3966']];
const tail = [[0,'#1c0829'],[0.24,'#5f1033'],[0.61,'#c82346'],[0.89,'#96183d'],[1,'#603054']];
const foil = [[0,'#d7faff'],[0.16,'#fffbe0'],[0.45,'#ffdc8f'],[0.49,'#fff3bc'],[0.51,'#c87b40'],[0.78,'#ffc96f'],[0.95,'#fff1ac'],[1,'#df9664']];

// 金糸の明部と暗部、文字の影、折り目、ヒイラギの表・裏・実の色。
const gold = '#ffdf90';
const bronze = '#924329';
const shadow = '#330b2b';
const fold = '#390c2c';
const leaf = '#31a398';
const leafShade = '#064357';
const berry = '#e81d48';

// ヒイラギと星の中心（左上から右・下へpx）、回転（度、時計回りが正）、原寸に対する倍率。
const ornaments = [
  { x: 477, y: 228, angle: -14, scale: 1 },
  { x: 1504, y: 461, angle: 166, scale: 0.9 },
];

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
