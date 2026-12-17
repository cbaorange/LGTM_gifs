// 文字の雨の速度（元の速さを1とする正の倍率）、乱数種、発生終了時刻（ms）。
const rainSpeed = 0.5;
const rainSeed = 42;
const rainEndMs = 24000;

// 書体、文字サイズ（px）、列の余白（文字サイズを1とする倍率）、行の余白（px）。
const rainFont = 'monospace';
const rainSize = 40;
const columnGapRatio = 6 / 22;
const rowGap = 3;

// 先頭と通常の文字色、等速時の発光・保持・消失の所要時間（ms）。
const glowColor = '#40636d';
const normalColor = '#29516c';
const glowMs = 300;
const holdMs = 420;
const fadeMs = 750;

// 文字ごとに金色になる確率（0〜1）、金色の文字の発光色と通常色（#rrggbb）。
const goldProbability = 0.08;
const goldGlowColor = '#FFEF73';
const goldNormalColor = '#534A07';

// 金色の文字の等速時の発光・保持・消失の所要時間（ms、0以上）。
const goldGlowMs = 250;
const goldHoldMs = 0;
const goldFadeMs = 1400;

// 単語の出現確率（0〜1）、非表示の列区間（左から1始まりで両端を含む）。
const wordProbability = 0.05;
const hiddenColumns = [];

// 奥から順に識別名、文字倍率（rainSizeを1）、空の色を混ぜる量と発光の抑制量（0〜1）。
// 等速時の文字間隔、開始位置の下限・上限（負は遅延、正は先行）、周期の下限・上限（ms）。
const rainLayers = [
  { id: 'far', scale: 0.58, atmosphereAmount: 0.73, glowReduction: 0.82, step: 234, minOffset: -500, maxOffset: 3700, minCycle: 3800, maxCycle: 6200 },
  { id: 'middle', scale: 0.78, atmosphereAmount: 0.46, glowReduction: 0.54, step: 198, minOffset: -500, maxOffset: 2700, minCycle: 3100, maxCycle: 5000 },
  { id: 'near', scale: 1, atmosphereAmount: 0.32, glowReduction: 0, step: 165, minOffset: -500, maxOffset: 2050, minCycle: 2200, maxCycle: 4400 },
];

// 各層の時間を速度に合わせて換算し、描画側の設定にまとめる。
window.MatrixCode = {
  settings: {
    seed: rainSeed,
    duration: rainEndMs,
    fontFamily: rainFont,
    fontSize: rainSize,
    columnGapRatio,
    rowGap,
    defaults: {
      glowColor, normalColor, goldProbability, goldGlowColor, goldNormalColor, atmosphereColor: zenith,
      wordProbability, hiddenColumns,
      glowDuration: glowMs / rainSpeed,
      holdDuration: holdMs / rainSpeed,
      fadeDuration: fadeMs / rainSpeed,
      goldGlowDuration: goldGlowMs / rainSpeed,
      goldHoldDuration: goldHoldMs / rainSpeed,
      goldFadeDuration: goldFadeMs / rainSpeed,
    },
    layers: rainLayers.map(layer => ({
      id: layer.id,
      scale: layer.scale,
      atmosphereAmount: layer.atmosphereAmount,
      glowReduction: layer.glowReduction,
      stepDuration: layer.step / rainSpeed,
      minStartOffset: layer.minOffset / rainSpeed,
      maxStartOffset: layer.maxOffset / rainSpeed,
      minCycleDuration: layer.minCycle / rainSpeed,
      maxCycleDuration: layer.maxCycle / rainSpeed,
    })),
  },
};
