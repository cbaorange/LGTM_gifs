// 1周の時間（ms）、朝日が昇りきる時点と暗転を始める時点（1周を1とする）。
const cycleMs = 5000;
const riseEnd = 0.52;
const fadeStart = 0.82;

// 夜明け前と朝の空、太陽の色。中心の横位置と到達高さ（左上基準、右下が正）、半径（px）。
const night = '#0c2144';
const morning = '#53436c';
const sunlight = '#ffdf86';
const sunX = 495;
const sunY = 290;
const radius = 78;

// LGTMの色、線幅（px）、原寸に対する倍率、各文字の登場間隔（ms）。
const ink = '#ffbe46';
const weight = 24;
const scale = 1;
const staggerMs = 85;

// 星の色、個数、最小半径（px）、不透明度（0〜1）、配置用の乱数種。
const starColor = '#fff3d3';
const starCount = 118;
const starSize = 0.7;
const starOpacity = 0.78;
const seed = 41;

// 光輪の半径（px）、不透明度（0〜1）。山並みの色と輪郭（SVG座標）。
const halos = [
  { r: 260, alpha: 0.09 },
  { r: 196, alpha: 0.15 },
  { r: 139, alpha: 0.27 },
  { r: 103, alpha: 0.48 },
];
const glow = '#ff9565';
const mountains = [
  { fill: '#735779', d: 'M0 144L109 202L164 184L334 249L390 243L505 280L675 218L727 228L880 161L990 188V300H0Z' },
  { fill: '#333762', d: 'M0 180L56 166L246 251L296 243L463 300H0ZM540 300L733 239L768 245L941 174L990 200V300Z' },
  { fill: '#111f41', d: 'M0 205L143 260L177 254L343 300H0ZM662 300L817 257L854 260L990 214V300Z' },
];
