// 1周の時間（ms）、朝日が昇りきる時点と暗転を始める時点（1周を1とする）。
const cycleMs = 5000;
const riseEnd = 0.52;
const fadeStart = 0.82;

// 夜明け前と朝の空、太陽の色。中心の横位置と到達高さ（左上基準、右下が正）、半径（px）。
const night = '#f8c998';
const morning = '#ffdfb1';
const sunlight = '#fff2ce';
const sunX = 495;
const sunY = 213;
const radius = 204;

// LGTMの色、線幅（px）、原寸に対する倍率、各文字の登場間隔（ms）。
const ink = '#603226';
const weight = 24;
const scale = 1;
const staggerMs = 85;

// 波の色、中心の高さ、振幅、1周の移動距離（px、右下が正、移動距離の絶対値が波長）。
const waves = [
  { fill: '#f7b071', y: 232, height: 19, travel: 380 },
  { fill: '#e9925e', y: 254, height: 16, travel: -320 },
  { fill: '#bf694c', y: 282, height: 20, travel: 460 },
];
// 光の粒の色、不透明度（0〜1）、上昇距離（px）。
const foam = '#fff8df';
const foamOpacity = 0.72;
const drift = 61;
// 粒の初期中心（左上から右・下）と半径（px）。
const beads = [
  {x:23,y:181,r:28},
  {x:88,y:96,r:11},
  {x:140,y:206,r:19},
  {x:206,y:114,r:36},
  {x:242,y:221,r:7},
  {x:313,y:71,r:13},
  {x:699,y:77,r:8},
  {x:759,y:213,r:16},
  {x:803,y:125,r:25},
  {x:890,y:188,r:37},
  {x:933,y:77,r:14},
  {x:979,y:230,r:8},
];
