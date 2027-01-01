// 上昇、中央での静止、夜へ戻るフェードの時間（ms）。合計が1周の撮影時間。
const riseMs = 6000;
const holdMs = 2000;
const fadeMs = 800;

// 夜と朝の空の色。夜の山に重ねる夜空の不透明度（0〜1）。
const night = '#0b1a39';
const morning = '#8b8371';
const shade = 0.78;

// LGTMの到達色、到達時を1とした開始時の明度・彩度の倍率、線幅（px）、原寸に対する倍率。
const ink = '#ee5741';
const initialInkLightness = 0.85;
const initialInkSaturation = 0.85;
const weight = 24;
const scale = 1;

// 空を1とした雲の明度・彩度の倍率、彩度の上限適用後に掛ける係数（0〜1）、線幅（px）。
const mistLightnessRatio = 0.57;
const mistSaturationRatio = 4.8;
const mistSaturationScale = 0.8;
const thickness = 13;

// 雲ごとの横線とつなぎの形（SVG座標、左上から右・下が正）、横移動量（px、正は右）。
const banks = [
  {d:'M128 170H259 M187 170V196 M67 196H288', dx:-78},
  {d:'M680 187H811 M765 187V213 M731 213H881', dx:62},
];

// 富士山と左右の森の共通色相（度、0〜360）、各元色を1とした彩度の倍率。
const landscapeHue = 190.13;
const landscapeSaturation = 0.9;

// 富士山の元色と外周、雪の色と雪までの境界を含む領域（SVG座標、右下が正）。
const mountainBase = '#377784';
const mountainOutline = 'M42 300Q335 278 459 214H531Q655 278 948 300Z';
const snowColor = '#fff7df';
const snowField = 'M300 180H690V262L546 238L558 253L513 240L491 263L474 239L428 254L442 238L300 262Z';

// 奥と手前の森の元色と輪郭（SVG座標、右下が正）。
const forests = [
  {base:'#69a195',d:'M0 257Q62 240 121 274Q196 260 254 300H0ZM736 300Q796 265 855 274Q924 234 990 256V300Z'},
  {base:'#184753',d:'M0 273Q29 265 78 286Q134 275 193 300H0ZM808 300Q866 280 901 286Q950 267 990 274V300Z'},
];

// 鷹の頭、翼、胸、顔、目、くちばしと足、胸の斑点の色。
const hood = '#754134';
const wing = '#452731';
const breast = '#f2b469';
const cheek = '#fff2d1';
const eye = '#291e24';
const beak = '#ffb42f';
const fleck = '#bd7541';

// 茄子の実、へた、照りの色。
const fruit = '#553475';
const calyx = '#292043';
const gleam = '#bf97d7';

// 鷹と丸茄子の下端中心（px、右下が正）、原寸を1とした倍率、回転角（度、時計回りが正）。
const hawk = {x: 70, y: 309, size: 1.12, angle: 8};
const eggplants = [
  {x: 925, y: 304, size: 0.94, angle: -14},
];
