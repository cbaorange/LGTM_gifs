(() => {
  function checkRange(min, max, name) {
    if (!Number.isFinite(min) || !Number.isFinite(max) || min > max) {
      throw new Error(name + ' の範囲を確認してください');
    }
  }

  function createLayer(settings, layer, width, height) {
    checkRange(layer.minStartOffset, layer.maxStartOffset, '再生開始位置');
    checkRange(layer.minCycleDuration, layer.maxCycleDuration, '周期');
    const stride = settings.fontSize * (1 + settings.columnGapRatio) * layer.scale;
    layer.pitch = (settings.fontSize + settings.rowGap) * layer.scale;
    for (const value of [stride, layer.pitch, layer.stepDuration, layer.minCycleDuration]) {
      if (!Number.isFinite(value) || value <= 0) throw new Error('文字の間隔と周期は正の値にしてください');
    }
    const columns = Math.floor(width / stride);
    const rows = Math.ceil(height / layer.pitch);
    const margin = (width - columns * stride) / 2;
    const element = document.createElement('div');
    element.className = 'mc-layer';
    element.dataset.layer = layer.id;
    element.style.fontSize = settings.fontSize * layer.scale + 'px';
    element.style.lineHeight = layer.pitch + 'px';
    layer.normalAnimation = MatrixCode.rainAnimation(layer);
    if (layer.goldProbability > 0) {
      layer.goldAnimation = MatrixCode.rainAnimation({
        ...layer,
        glowColor: layer.goldGlowColor,
        normalColor: layer.goldNormalColor,
        glowDuration: layer.goldGlowDuration ?? layer.glowDuration,
        holdDuration: layer.goldHoldDuration ?? layer.holdDuration,
        fadeDuration: layer.goldFadeDuration ?? layer.fadeDuration,
      });
    }

    for (let column = 1; column <= columns; column++) {
      if (layer.hiddenColumns.some(([from, to]) => from <= column && column <= to)) continue;
      const random = (...keys) => MatrixCode.random(settings.seed, layer.id, column, ...keys);
      const offset = layer.minStartOffset + random('start') * (layer.maxStartOffset - layer.minStartOffset);
      let start = -offset;
      for (let pass = 0; start < settings.duration; pass++) {
        const draw = (...keys) => random(pass, ...keys);
        const rain = MatrixCode.createRain(layer, rows, start, settings.duration, draw);
        if (rain.childElementCount) {
          rain.dataset.column = column;
          rain.style.left = margin + (column - 1) * stride + 'px';
          rain.style.width = stride + 'px';
          element.append(rain);
        }
        start += layer.minCycleDuration + draw('cycle') * (layer.maxCycleDuration - layer.minCycleDuration);
      }
    }
    return element;
  }

  MatrixCode.mount = function (container, settings = MatrixCode.settings) {
    checkRange(0, settings.duration, '再生時間');
    const field = document.createElement('div');
    field.className = 'mc-field';
    field.setAttribute('aria-hidden', 'true');
    field.style.fontFamily = settings.fontFamily;
    const ids = new Set();
    for (const config of settings.layers) {
      if (!config.id || ids.has(config.id)) throw new Error('各レイヤーに固有の id を指定してください');
      ids.add(config.id);
      const layer = { ...settings.defaults, ...config };
      field.append(createLayer(settings, layer, container.clientWidth, container.clientHeight));
    }
    container.querySelector(':scope > .mc-field')?.remove();
    container.prepend(field);
    return field;
  };
})();
