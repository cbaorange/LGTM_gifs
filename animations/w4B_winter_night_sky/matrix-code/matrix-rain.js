(() => {
  function mix(from, to, amount) {
    return from.map((value, i) => value + (to[i] - value) * amount);
  }

  function rgb(hex) {
    if (!/^#[0-9a-f]{6}$/i.test(hex)) throw new Error('色は #rrggbb で指定してください');
    return hex.slice(1).match(/../g).map(pair => parseInt(pair, 16));
  }

  // レイヤー内で共通の色と変化のタイミングを一度だけ計算する。
  MatrixCode.rainAnimation = function (layer) {
    const normal = rgb(layer.normalColor);
    const glow = mix(rgb(layer.glowColor), normal, layer.glowReduction);
    const tint = color => 'rgb(' + mix(color, rgb(layer.atmosphereColor), layer.atmosphereAmount).join(',') + ')';
    const glowEnd = layer.glowDuration;
    const fadeStart = glowEnd + layer.holdDuration;
    const duration = fadeStart + layer.fadeDuration;
    const frames = duration === 0 ? [] : [
      { offset: 0, color: tint(glow) },
      { offset: glowEnd / duration, color: tint(normal) },
      { offset: fadeStart / duration, color: tint(normal) },
      { offset: 1, color: 'transparent' },
    ];
    return { frames, duration };
  };

  MatrixCode.createRain = function (layer, rows, start, end, random) {
    const rain = document.createElement('div');
    rain.className = 'mc-rain';
    const letters = MatrixCode.generateCharacters(rows, layer.wordProbability, random);
    for (let row = 0; row < rows; row++) {
      const time = start + row * layer.stepDuration;
      if (time >= end) break;
      const isGold = layer.goldAnimation && random('gold', row) < layer.goldProbability;
      const { frames, duration } = isGold ? layer.goldAnimation : layer.normalAnimation;
      if (duration === 0 || time + duration <= 0) continue;
      const cell = document.createElement('span');
      cell.textContent = letters[row];
      cell.style.top = row * layer.pitch + 'px';
      // 終了後も撮影時に任意の時刻へ巻き戻せるようにする。
      cell.animate(frames, { duration, delay: time, fill: 'forwards' });
      rain.append(cell);
    }
    return rain;
  };
})();
