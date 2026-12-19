// 時間はすべてms。作品にコピーした後も、見た目と動きはここで調整する。
window.MatrixCode = {
  settings: {
    seed: 43,
    duration: 20000, // この時刻までに発生する文字を配置。最後の残像は自然に消える。
    fontFamily: 'monospace',
    fontSize: 28.6,
    columnGapRatio: 6 / 22, // 文字サイズに対する列間の余白の比率
    rowGap: 3,

    // layers で同名の項目を指定すると、そのレイヤーだけ上書きする。
    defaults: {
      glowColor: '#a33840', // 色は #rrggbb
      normalColor: '#571b2d',
      glowDuration: 150,
      holdDuration: 420,
      fadeDuration: 950,
      scale: 1,
      atmosphereColor: '#b5a081',
      atmosphereAmount: 0, // 0〜1
      glowReduction: 0,    // 0〜1
      stepDuration: 165,   // 1文字ごとの発生間隔
      minStartOffset: -500, // 負なら開始を遅らせ、正なら途中から表示
      maxStartOffset: 2050,
      minCycleDuration: 2200, // 先頭文字から次の先頭文字まで
      maxCycleDuration: 4400,
      wordProbability: 0.035, // 通常の1文字を取る前に抽選（0〜1）
      hiddenColumns: [], // 左から1始まり、両端を含む。例 [[3, 5], [10, 10]]
    },

    // 奥から手前の順。id は乱数に使うので重複させない。
    layers: [
      {
        id: 'far', scale: 0.58, atmosphereAmount: 0.73, glowReduction: 0.82,
        stepDuration: 234, maxStartOffset: 3700,
        minCycleDuration: 3800, maxCycleDuration: 6200,
      },
      {
        id: 'middle', scale: 0.78, atmosphereAmount: 0.46, glowReduction: 0.54,
        stepDuration: 198, maxStartOffset: 2700,
        minCycleDuration: 3100, maxCycleDuration: 5000,
      },
      { id: 'near' },
    ],
  },
};
