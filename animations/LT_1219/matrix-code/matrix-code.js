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

    const columnsToPlay = [];
    for (let column = 1; column <= columns; column++) {
      if (layer.hiddenColumns.some(([from, to]) => from <= column && column <= to)) continue;
      const random = (...keys) => MatrixCode.random(settings.seed, layer.id, column, ...keys);
      const offset = layer.minStartOffset + random('start') * (layer.maxStartOffset - layer.minStartOffset);
      columnsToPlay.push({ column, random, start: -offset, pass: 0 });
    }

    const maxLife = (rows - 1) * layer.stepDuration + Math.max(
      layer.normalAnimation.duration, layer.goldAnimation?.duration ?? 0,
    );
    const activeRains = new Set();
    const startedAt = performance.now();
    function play(now) {
      const elapsed = now - startedAt;
      for (const active of activeRains) {
        if (active.end > elapsed) continue;
        active.rain.remove();
        activeRains.delete(active);
      }
      for (const state of columnsToPlay) {
        while (state.start <= elapsed) {
          const pass = state.pass++;
          const draw = (...keys) => state.random(pass, ...keys);
          const end = state.start + maxLife;
          if (end > elapsed) {
            const rain = MatrixCode.createRain(layer, rows, state.start - elapsed, draw);
            if (rain.childElementCount) {
              rain.dataset.column = state.column;
              rain.style.left = margin + (state.column - 1) * stride + 'px';
              rain.style.width = stride + 'px';
              element.append(rain);
              activeRains.add({ rain, end });
            }
          }
          state.start += layer.minCycleDuration + draw('cycle') * (layer.maxCycleDuration - layer.minCycleDuration);
        }
      }
      if (element.isConnected) requestAnimationFrame(play);
    }
    requestAnimationFrame(play);
    return element;
  }

  MatrixCode.mount = function (container, settings = MatrixCode.settings) {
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
