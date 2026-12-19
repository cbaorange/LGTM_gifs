// ホワイトアウトの表示（trueで表示、falseで非表示）。
const flashEnabled = true;

// 場面転換の時間（秒）
const FLASH = {
  start: 5.9,     // 明転開始時刻
  rise: 0.8,    // 白くなるまで
  hold: 0.5,    // 白を維持
  fall: 0.6,    // 最終画面が見えるまで
  color: '#4a1215', // ホワイトアウトの色
};
// 開始背景、ノイズ・最後の文字、最後の背景の色。
const darkColor = '#10070b';
// 終了時の暗い背景のフェード開始時刻・完全に暗くなるまでの時間（秒）。
const endingFadeStart = 12.4;
const endingFadeDuration = 1;
const inkColor = '#211115';
const PAPER = '#80725c'; // 最後の背景（空気遠近にも使用）
const FLICKER = 0.97; // 暗いサイクルのRGB倍率（1で変化なし）
const BLOOD = '#a72d32'; // 血飛沫と最初の文字
// 血だまりの地色、深い部分、濡れた縁の照り。
const bloodBase = '#81141d';
const bloodPool = '#490810';
const bloodGlint = '#cf4643';

// 血だまりに映る光の方向（度、画面の真上が0、左が負、右が正）。
const reflectionAngle = -18;

// 右上の反射の移動量（制作画面のpx、右・下が正）。
const rightReflectionX = -30;
const rightReflectionY = -1.5;

// 左下の主反射の横移動、小反射の横・縦移動（画面px、右・下が正）。
const leftMainReflectionX = -13.7;
const leftSmallReflectionX = 6.8;
const leftSmallReflectionY = -29;

// 放射状の筋の個数、暗い地色を使う割合（0〜1）。
const streakCount = 24;
const darkDropRatio = 0.46;

// 周辺の影の色、楕円の横・縦半径（画面サイズに対する倍率）、影が始まる位置（0〜1）。
const vignetteColor = '#210d13';
const vignetteRadiusX = 0.69;
const vignetteRadiusY = 0.83;
const vignetteStart = 0.42;

// テレビ画面に重ねる色と不透明度（0〜1）。元の走査線の平均的な濃さを維持する。
const screenTintColor = '#080403';
const screenTintOpacity = 0.05;

// 出現時刻（秒）、中心座標（px、右・下が正）、基準サイズ（px）、角度（度、時計回りが正）。
// 自動生成する粒数、広がる角度の倍率（1で元の広がり）。
// 飛距離の下限・上限（基準サイズの倍率）、距離分布の指数（1で等分布、1より大きいと近くに集中）。
const SPLASHES = [
  { start: 1.5, x: 35, y: 570, size: 420, angle: -34, drops: 102, spread: 1, near: 0.35, far: 1.3, power: 2 },
  { start: 1.54, x: 1945, y: 30, size: 360, angle: 161, drops: 48, spread: 0.69, near: 0.36, far: 1.3, power: 1.35 },
];
// 左下・右上の突起の中心距離（基準サイズの倍率）、向きの補正と散らばる角度（ラジアン、時計回りが正）。
const streakPatterns = [
  { radius: 0.37, offset: 0, arc: 5 },
  { radius: 0.31, offset: -0.23, arc: 4.19 },
];

// 右上から左に散る飛沫の横幅、下に散る飛沫の縦幅（各1で原寸、回転前）。
const sideSprayScale = 1;
const lowerSprayScale = 1;

const TITLE = {
  start: 3, interval: 0.7, // 先頭の出現時刻と文字間隔（秒）
  size: 370, gap: 32, // 文字サイズと字間（px）
  font: '"Yu Mincho", "Hiragino Mincho ProN", "Noto Serif CJK JP", serif', // 明朝体
};

const CYCLE_MS = 200; // ノイズ共通周期（ミリ秒）
const SEED = 42; // 汚れの乱数シード
const SIZE_JITTER = 0.25; // 長径の変動幅（±比率）
const SPOTS = [ // 長径（px）と個別の出現確率
  { size: 5, probability: 0.85 },
  { size: 10, probability: 0.55 },
  { size: 17, probability: 0.30 },
  { size: 26, probability: 0.12 },
];
// 縦線の色。
const scratchColor = '#211115';
const REPEAT = 30; // 縦線パターンの繰り返しサイクル数
const LINES = [ // 左端座標・幅（px）と出現サイクル（1始まり）
  { x: 180, width: 2, cycles: [1, 2, 5, 18] },
  { x: 520, width: 4, cycles: [3, 8, 9, 10] },
  { x: 860, width: 1, cycles: [6, 14, 22] },
  { x: 1420, width: 3, cycles: [4, 5, 16, 27] },
  { x: 1810, width: 2, cycles: [12, 19, 20] },
];
