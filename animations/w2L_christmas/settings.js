// 夜空の天頂・地平線、下からの光、遠景と近景のモミの色。
const zenith = '#060b27';
const horizon = '#145976';
const lowerLight = '#58dfee';
const distantPine = '#103252';
const nearPine = '#071430';

// 星の青白色と金色。
const coolStarColor = '#e4ffff';
const warmStarColor = '#ffdf90';

// 星空と森の乱数種、星の数、最大半径（px）、明滅の周期（ms）、片側の木の本数。
const skySeed = 534;
const starCount = 255;
const starRadius = 2.7;
const twinkleMs = 2600;
const pineCount = 16;

// LGTMの文字サイズと字間（px）、文字色。
const titleSize = 284.4;
const titleSpacing = 11;
const titleColor = '#ffdf90';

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
