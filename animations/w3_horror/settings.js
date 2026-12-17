// 場面転換の時間（秒）
const FLASH = {
  start: 4,     // 明転開始時刻
  rise: 0.8,    // 白くなるまで
  hold: 0.3,    // 白を維持
  fall: 0.9,    // 最終画面が見えるまで
  color: '#fff9f4', // ホワイトアウトの色
};
const BLACK = '#000000'; // 開始背景・ノイズ・最後の文字
const PAPER = '#bea794'; // 最後の背景（空気遠近にも使用）
const FLICKER = 0.97; // 暗いサイクルのRGB倍率（1で変化なし）
const BLOOD = '#850d13'; // 血飛沫と最初の文字
const DEEP_RED = '#500509'; // 血飛沫の陰
// 出現時刻（秒）、中心座標・直径（px）、角度（度）
const SPLASHES = [
  { start: 0.6, x: 35, y: 570, size: 420, angle: -34 },
  { start: 1, x: 1945, y: 30, size: 360, angle: 149 },
];
const TITLE = {
  start: 1.8, interval: 0.4, // 先頭の出現時刻と文字間隔（秒）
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
const REPEAT = 30; // 縦線パターンの繰り返しサイクル数
const LINES = [ // 左端座標・幅（px）と出現サイクル（1始まり）
  { x: 180, width: 2, cycles: [1, 2, 5, 18] },
  { x: 520, width: 4, cycles: [3, 8, 9, 10] },
  { x: 860, width: 1, cycles: [6, 14, 22] },
  { x: 1420, width: 3, cycles: [4, 5, 16, 27] },
  { x: 1810, width: 2, cycles: [12, 19, 20] },
];
