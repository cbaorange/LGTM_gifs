// 時間はすべてms。作品にコピーした後も、見た目と動きはここで調整する。
const { speed: rainTempo } = Christmas.rain;
window.MatrixCode = {
  settings: {
    seed: Christmas.rain.seed,
    duration: 8000, // この時刻までに発生する文字を配置。最後の残像は自然に消える。
    fontFamily: 'monospace',
    fontSize: Christmas.rain.size,
    columnGapRatio: 6 / 22, // 文字サイズに対する列間の余白の比率
    rowGap: 3,

    // layers で同名の項目を指定すると、そのレイヤーだけ上書きする。
    defaults: {
      glowColor: Christmas.colors.rainGlow, // 色は #rrggbb
      normalColor: Christmas.colors.rainNormal,
      glowDuration: 150 / rainTempo,
      holdDuration: 420 / rainTempo,
      fadeDuration: 950 / rainTempo,
      scale: 1,
      atmosphereColor: Christmas.background,
      atmosphereAmount: 0, // 0〜1
      glowReduction: 0,    // 0〜1
      stepDuration: 165 / rainTempo,   // 1文字ごとの発生間隔
      minStartOffset: -500 / rainTempo, // 負なら開始を遅らせ、正なら途中から表示
      maxStartOffset: 2050 / rainTempo,
      minCycleDuration: 2200 / rainTempo, // 先頭文字から次の先頭文字まで
      maxCycleDuration: 4400 / rainTempo,
      wordProbability: 0.035, // 通常の1文字を取る前に抽選（0〜1）
      hiddenColumns: [], // 左から1始まり、両端を含む。例 [[3, 5], [10, 10]]
    },

    // 奥から手前の順。id は乱数に使うので重複させない。
    layers: [
      {
        id: 'far', scale: 0.58, atmosphereAmount: 0.73, glowReduction: 0.82,
        stepDuration: 234 / rainTempo, maxStartOffset: 3700 / rainTempo,
        minCycleDuration: 3800 / rainTempo, maxCycleDuration: 6200 / rainTempo,
      },
      {
        id: 'middle', scale: 0.78, atmosphereAmount: 0.46, glowReduction: 0.54,
        stepDuration: 198 / rainTempo, maxStartOffset: 2700 / rainTempo,
        minCycleDuration: 3100 / rainTempo, maxCycleDuration: 5000 / rainTempo,
      },
      { id: 'near', atmosphereAmount: Christmas.rain.nearAtmosphere },
    ],
  },
};
