// 距離はpx、時間はms。
window.Christmas = {
  background: '#454950',
  ribbon: {
    halfWidth: 540, // 帯の横幅の半分
    top: 237,      // アーチ両端の上辺の高さ
    rise: 77,      // 中央で盛り上がる高さ
    thickness: 250,
    foldOffset: 46, // 折り返した端が正面より内側へずれる距離
    foldDrop: 38,   // 折り返した端が正面より下がる距離
    foldShade: 0.78, // 折り目の暗さ（0〜1）
    tailLength: 236,
    tailWidthRatio: 0.90, // 切れ込み側の幅 ÷ 中央の帯の太さ（1で同じ幅）
    tailAngle: 17, // 水平から斜め下への角度（度）
    notchDepth: 53,
    trimWidth: 3,
    trimInset: 13,
    titleSize: 240,
    titleSpacing: 9,
    titleBaseline: 208, // 帯の上辺から文字の基準線まで
    goldSplitY: 308, // 中心で金色を切り替える高さ
    goldSplitRise: 128, // 右に向かって境界を持ち上げる高さ
  },
  colors: {
    ribbonLight: '#ee434a',
    ribbonRed: '#c51434',
    ribbonDark: '#8b1028',
    foldDark: '#420917',
    tailLight: '#d03140',
    tailDark: '#8f112c',
    trim: '#fff4e8',
    gold: '#ffe18a',
    goldShade: '#c38731',
    titleShadow: '#691020',
    hollyLight: '#379e71',
    hollyDark: '#0d583f',
    hollyVein: '#65b88a',
    berryLight: '#fa7b69',
    berryDark: '#a41329',
    starLight: '#fff0ac',
    starDark: '#cb862d',
    snowFill: '#f3fcff',
    snowEdge: '#a8dcf2',
  },
  snow: {
    seed: 846,
    font: "'Noto Sans Symbols 2', 'DejaVu Sans', 'Apple Symbols', sans-serif",
    left: { x: 202, size: 100, drift: 22, rotation: -16 },
    right: { x: 1753, size: 160, drift: 37, rotation: 15 },
    edgeWidth: 4,
    start: 2300,
    leftDelay: 170,
    duration: 9050,
    startY: -152,
    endY: 748,
    // 1文字ごとの表示時間。左右は同じ配列を170msずらして反復する。
    intervals: [
      283, 412, 319, 248, 381, 305, 458, 272, 338, 417,
      307, 362, 224, 395, 288, 437, 318, 255, 367, 330,
    ],
  },
};
