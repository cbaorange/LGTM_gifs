// 上昇、中央での静止、夜へ戻るフェードの時間（ms）。合計が1周の撮影時間。
const riseMs = 7200;
const holdMs = 2400;
const fadeMs = 960;

// 夜と朝の空の色。夜の山に重ねる夜空の不透明度（0〜1）。
const night = '#0b1a39';
const morning = '#a09782';
const shade = 0.78;

// LGTMの到達色、到達時を1とした開始時の明度・彩度の倍率、線幅（px）、原寸に対する倍率。
const ink = '#ee5741';
const initialInkLightness = 0.65025;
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
  {d:'M104 170H235 M163 170V196 M43 196H264', dx:-78},
  {d:'M666 187H797 M751 187V213 M717 213H867', dx:62},
];

// 富士山と左右の森の共通色相（度、0〜360）、各元色を1とした彩度の倍率。
const landscapeHue = 190.13;
const landscapeSaturation = 0.9;

// 富士山の元色と外周、雪の色、雪の境界より下の山肌（SVG座標、右下が正）。
const mountainBase = '#377784';
const mountainOutline = 'M42 300Q335 278 459 214H531Q655 278 948 300Z';
const snowColor = '#fff7df';
const bareSlope = 'M0 262H300L442 238L428 254L474 239L491 263L513 240L558 253L546 238L690 262H990V300H0Z';

// 奥と手前の森の元色と輪郭（SVG座標、右下が正）。
const forests = [
  {base:'#69a195',d:'M0 257Q62 240 121 274Q196 260 254 300H0ZM736 300Q796 265 855 274Q924 234 990 256V300Z'},
  {base:'#184753',d:'M0 273Q29 265 78 286Q134 275 193 300H0ZM808 300Q866 280 901 286Q950 267 990 274V300Z'},
];

// 鷹の外周とくちばし（原寸px、足元を原点に右下が正）。
const hawkOutline = 'M-60 -63C-60 -74 -52 -82 -41 -82C-30 -82 -25 -75 -14 -73C7 -69.18 38 -66 38 -34C38 -13 21 0 0 0C-25 0 -40 -14 -44 -35C-47 -50.75 -60 -49 -60 -63Z';
const hawkBill = 'M-56 -59Q-66 -56 -68 -49Q-61 -52 -51 -52Z';

// 目の中心と半径（原寸px、足元を原点に右下が正）。
const hawkEye = {x: -48.4, y: -61.9, radius: 3.6};

// 鷹の体、顔、目、くちばしの色。
const bodyColor = '#694f3c';
const cheek = '#fff7e6';
const eye = '#291e24';
const beak = '#ffb42f';

// 茄子の実、へた、照りの色。
const fruit = '#443364';
const calyx = '#292043';
const gleam = '#bf97d7';

// 茄子の外周、右の反射帯を除いた紫の塗り（原寸px、右下が正）、朝の反射の強さ（0〜1）。
const fruitOutline = 'M-14 -65C-13 -45 -30 -41 -29 -22C-28 7 26 10 27 -21C29 -42 12 -50 13 -65Q-1 -79 -14 -65Z';
const fruitInterior = 'M-40 -90H40V-60L17 -52C19 -40 23 -32 22.2 -21C21.8 -12 18 -6 10 1L0 10H-40Z';
const gleamOpacity = 1;

// 鷹と茄子の底の中心（px、右下が正）、原寸を1とした倍率、回転角（度、時計回りが正）。
const hawk = {x: 921, y: 293, size: 0.73, angle: 0};
const eggplant = {x: 100, y: 285, size: 0.87, angle: 22};
