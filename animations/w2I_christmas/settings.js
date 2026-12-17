// 天頂・地平線、月の光・本体、山の斜面・積雪、丘、街の環境光の色。
const zenith = '#11132d';
const horizon = '#754e55';
const moonlight = '#514b8266';
const moonColor = '#fff0d1';
const ridge = '#373049';
const ridgeSnow = '#96859c';
const hills = '#292238';
const warmth = '#f8aa6388';

// 積雪の明部・影、屋根、木枠、窓と街灯の光の明部・暗部の色。
const snow = '#dad0d8';
const streetShade = '#635567';
const roof = '#30263b';
const wood = '#352538';
const candle = '#ffd99b';
const ember = '#d97142';

// 月の中心（左上から右・下へpx）、半径と光の広がり（px）。
const moonX = 1412;
const moonY = 112;
const moonRadius = 48;
const haloRadius = 345;

// 乱数種、星の数、最大半径（px）、星の明滅周期（ms）。
const skySeed = 907;
const starCount = 157;
const starRadius = 2.1;
const twinkleMs = 4000;

// 家の左端と地面の高さ（左上から右・下へpx）、壁の幅・高さと屋根の高さ（px）。
// 壁色、窓の列数・階数、窓辺の電飾、煙突から出る煙の有無。
const backHouses = [
  { x: -44, ground: 530, width: 132, height: 160, gable: 48, color: '#513b51', columns: 3, floors: 2, festive: false, smoke: false },
  { x: 88, ground: 516, width: 136, height: 185, gable: 53, color: '#564257', columns: 3, floors: 3, festive: false, smoke: false },
  { x: 234, ground: 523, width: 159, height: 142, gable: 80, color: '#543e56', columns: 3, floors: 2, festive: false, smoke: true },
  { x: 374, ground: 524, width: 161, height: 177, gable: 65, color: '#694553', columns: 3, floors: 2, festive: false, smoke: false },
  { x: 525, ground: 531, width: 147, height: 132, gable: 62, color: '#553f55', columns: 3, floors: 2, festive: false, smoke: false },
  { x: 672, ground: 527, width: 190, height: 153, gable: 49, color: '#614354', columns: 4, floors: 2, festive: false, smoke: false },
  { x: 855, ground: 535, width: 124, height: 179, gable: 69, color: '#5a4359', columns: 2, floors: 3, festive: false, smoke: false },
  { x: 978, ground: 524, width: 148, height: 149, gable: 51, color: '#644553', columns: 3, floors: 2, festive: false, smoke: false },
  { x: 1115, ground: 526, width: 184, height: 151, gable: 71, color: '#554159', columns: 4, floors: 2, festive: false, smoke: false },
  { x: 1289, ground: 518, width: 194, height: 164, gable: 72, color: '#523c55', columns: 4, floors: 2, festive: false, smoke: false },
  { x: 1476, ground: 516, width: 130, height: 183, gable: 68, color: '#5f4151', columns: 2, floors: 3, festive: false, smoke: false },
  { x: 1614, ground: 527, width: 153, height: 141, gable: 56, color: '#5a4155', columns: 3, floors: 2, festive: false, smoke: true },
  { x: 1772, ground: 514, width: 103, height: 159, gable: 67, color: '#564257', columns: 2, floors: 2, festive: false, smoke: false },
  { x: 1890, ground: 527, width: 117, height: 174, gable: 39, color: '#684458', columns: 2, floors: 2, festive: false, smoke: false },
];
const frontHouses = [
  { x: -53, ground: 569, width: 171, height: 158, gable: 79, color: '#844e54', columns: 3, floors: 2, festive: true, smoke: false },
  { x: 125, ground: 567, width: 210, height: 251, gable: 92, color: '#a46359', columns: 3, floors: 3, festive: true, smoke: true },
  { x: 334, ground: 559, width: 147, height: 150, gable: 60, color: '#765464', columns: 2, floors: 2, festive: true, smoke: false },
  { x: 1497, ground: 565, width: 158, height: 179, gable: 72, color: '#685369', columns: 3, floors: 2, festive: true, smoke: false },
  { x: 1650, ground: 565, width: 221, height: 239, gable: 86, color: '#946454', columns: 3, floors: 3, festive: true, smoke: true },
  { x: 1883, ground: 557, width: 144, height: 186, gable: 77, color: '#855061', columns: 2, floors: 2, festive: true, smoke: false },
];

// 灯柱の足元（左上から右・下へpx）、灯柱の高さと地面に映る光の横半径（px）。
const lamps = [
  { x: 106, ground: 584, height: 122, glowRadius: 83 },
  { x: 355, ground: 581, height: 156, glowRadius: 105 },
  { x: 1616, ground: 588, height: 144, glowRadius: 109 },
  { x: 1890, ground: 577, height: 128, glowRadius: 83 },
];

// 灯りと煙の各周期（ms）、手前の家1軒につく電飾の数、煙突1本から出る煙の数。
const lanternMs = 4000;
const chimneyMs = 4000;
const bulbsPerHouse = 11;
const puffsPerChimney = 3;

// リボン正面の半幅、両端上端の位置（下へ正）、アーチの高さ、帯の厚さ（px）。
const halfWidth = 500;
const ribbonTop = 195;
const rise = 23;
const thickness = 248;

// 折り返しの内側・下側へのずれ、尾の長さ（px）、尾幅の帯厚に対する倍率、
// 尾の角度（水平から下へ正、度）、切れ込みの深さ、金糸の太さ・縁からの距離（px）。
const foldOffset = 71;
const foldDrop = 49;
const tailLength = 214;
const tailWidthRatio = 0.66;
const tailAngle = 24;
const notchDepth = 48;
const trimWidth = 3;
const trimInset = 14;

// 文字サイズ、字間、帯上端からのベースライン（px）、光沢の通過周期（ms）。
const titleSize = 223;
const titleSpacing = 13;
const titleBaseline = 211;
const sheenMs = 4000;

// サテンの横方向の反射、上から下の陰影、尾の反射、金箔の縦方向の反射。
// 各組は開始点からの位置（0〜1）と色。
const satin = [[0,'#42182d'],[0.06,'#a6434e'],[0.15,'#cf6560'],[0.26,'#9f2d40'],[0.46,'#822444'],[0.58,'#a64450'],[0.75,'#92303f'],[0.88,'#cc6454'],[0.95,'#a8555d'],[1,'#42192e']];
const shading = [[0,'#c8c4e690'],[0.1,'#ffbc9466'],[0.35,'#93294400'],[0.88,'#250c2388'],[1,'#ed8d5755']];
const tail = [[0,'#351528'],[0.27,'#671f3a'],[0.59,'#b55852'],[0.85,'#964752'],[1,'#653048']];
const foil = [[0,'#d8d4eb'],[0.18,'#fff2d7'],[0.45,'#eeb479'],[0.49,'#fff0c1'],[0.54,'#b76b46'],[0.79,'#e9a769'],[0.97,'#ffe1a3'],[1,'#c37a53']];

// 金糸の明部・暗部、文字の影、折り目、葉の表・裏、実の色。
const gold = '#f5cd96';
const bronze = '#88483d';
const shadow = '#32162d';
const fold = '#512336';
const leaf = '#73977c';
const leafShade = '#284f53';
const berry = '#ce4650';

// ヒイラギと星の中心（左上から右・下へpx）、回転（度、時計回りが正）、原寸に対する倍率。
const ornaments = [
  { x: 539, y: 191, angle: -22, scale: 0.84 },
  { x: 1471, y: 203, angle: 188, scale: 0.78 },
];

// 左右の文字の初期中心X、文字サイズ、横移動量（px、右へ正）、落下開始時刻（ms）。
const glyphs = [
  { x: 83, size: 91, drift: 28, start: 2860 },
  { x: 1895, size: 108, drift: -41, start: 2400 },
];

// 文字の落下時間、切り替え間隔の最小・最大（ms）、文字色と発光半径（px）。
const fallMs = 7800;
const changeMinMs = 170;
const changeMaxMs = 355;
const glyphColor = '#ffe0b6';
const glyphGlow = 18;
