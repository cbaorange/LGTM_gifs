(() => {
  const field = document.querySelector('.field');
  const byId = id => document.getElementById(id);
  const variables = {
    zenith,
    'light-x': lightX * 100 + '%',
    'light-y': lightY * 100 + '%',
    'radius-x': lightRadiusX * 100 + '%',
    'radius-y': lightRadiusY * 100 + '%',
    'rain-opacity': rainOpacity,
    light: lowerLight,
    glyph: glyphColor,
  };
  for (const [key, value] of Object.entries(variables)) {
    document.body.style.setProperty('--' + key, value);
  }

  function litColor(base, baseWeight, lightWeight) {
    const channels = [1, 3, 5].map(i => {
      const gold = parseInt(base.slice(i, i + 2), 16);
      const light = parseInt(lowerLight.slice(i, i + 2), 16);
      return Math.min(255, Math.round(gold * baseWeight + light * lightWeight));
    });
    return 'rgb(' + channels.join(',') + ')';
  }

  function drawTitle() {
    const canvas = field.querySelector('.title');
    canvas.width = field.clientWidth;
    canvas.height = field.clientHeight;
    const ctx = canvas.getContext('2d');
    ctx.font = titleWeight + ' ' + titleSize + 'px ' + titleFont;
    ctx.letterSpacing = titleSpacing + 'px';
    const word = canvas.getAttribute('aria-label');
    const metrics = ctx.measureText(word);
    const height = metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent;
    const top = (canvas.height - height) / 2;
    const baseline = top + metrics.actualBoundingBoxAscent;
    const x = (canvas.width + metrics.actualBoundingBoxLeft - metrics.actualBoundingBoxRight) / 2;
    ctx.fillStyle = titleColor;
    ctx.fillText(word, x, baseline);

    // 文字の内側だけに下部の金色と反射線を重ねる。
    ctx.globalCompositeOperation = 'source-atop';
    ctx.fillStyle = litColor(titleColor, 1, goldLightAmount);
    // 環境光と同じ楕円を、弧の頂点が指定の境界に来るまで縦に移動する。
    const radiusX = canvas.width * lightRadiusX;
    const radiusY = canvas.height * lightRadiusY;
    const centerX = canvas.width * lightX;
    const centerY = top + height * goldSplit + radiusY;
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, radiusX, radiusY, 0, Math.PI, 2 * Math.PI);
    ctx.lineTo(centerX + radiusX, canvas.height);
    ctx.lineTo(centerX - radiusX, canvas.height);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 1 - reflectionTransparency;
    ctx.strokeStyle = litColor('#ffffff', 1 - reflectionLightRatio, reflectionLightRatio);
    ctx.lineCap = 'round';
    ctx.lineWidth = titleSize * reflectionWidth;
    for (const { letter, left, right, rise = 0 } of reflections) {
      const glyph = ctx.measureText(letter);
      const origin = x + ctx.measureText(word.slice(0, word.indexOf(letter))).width;
      const start = origin - glyph.actualBoundingBoxLeft;
      const width = glyph.actualBoundingBoxLeft + glyph.actualBoundingBoxRight;
      const y = baseline + glyph.actualBoundingBoxDescent - titleSize * reflectionInset;
      const x1 = start + width * left;
      const x2 = start + width * right;
      const lift = height * rise;
      ctx.beginPath();
      ctx.moveTo(x1, y - lift);
      if (lift) ctx.quadraticCurveTo((x1 + x2) / 2, y + lift, x2, y - lift);
      else ctx.lineTo(x2, y);
      ctx.stroke();
    }
    return x + metrics.actualBoundingBoxRight;
  }
  const titleRight = drawTitle();

  function append(parent, tag, attributes) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
    byId(parent).append(node);
    return node;
  }
  const random = (...keys) => MatrixCode.random(skySeed, ...keys);
  for (let i = 0; i < starCount; i++) {
    if (hiddenStarIds.includes(i)) continue;
    const x = random(i, 'x') * field.clientWidth;
    const y = random(i, 'y') * field.clientHeight;
    const r = starRadius * (0.3 + random(i, 'size'));
    const fill = i % 4 ? coolStarColor : warmStarColor;
    const star = i % 12
      ? append('stars', 'circle', { cx: x, cy: y, r, fill })
      : append('stars', 'use', { href: '#spark', transform: `translate(${x} ${y}) scale(${r / 3})`, fill });
    star.animate([{ opacity: dimStarOpacity }, { opacity: brightStarOpacity }, { opacity: dimStarOpacity }],
      { duration: twinkleMs, delay: -random(i, 'phase') * twinkleMs, iterations: Infinity });
  }
  for (const [trees, fill] of [[distantTrees, distantPine], [nearTrees, nearPine]]) {
    for (const { x, height } of trees) {
      append('forest', 'use', {
        href: '#pine', fill,
        transform: `translate(${x} ${field.clientHeight}) scale(${height / 100})`,
      });
    }
  }

  function snowDriftKeyframes(drift) {
    const keyframes = [{ offset: 0, translate: '0px' }];
    let elapsed = 0;
    let displacement = 0;
    while (elapsed < rainEndMs) {
      const multiplier = driftMultiplierMin + Math.random() * (driftMultiplierMax - driftMultiplierMin);
      const interval = driftIntervalMinMs + Math.random() * (driftIntervalMaxMs - driftIntervalMinMs);
      const end = Math.min(elapsed + interval, rainEndMs);
      displacement += drift * multiplier * (end - elapsed) / fallMs;
      keyframes.push({ offset: end / rainEndMs, translate: `${displacement}px` });
      elapsed = end;
    }
    return keyframes;
  }

  MatrixCode.mount(field);
  const source = snowCharacters;
  if (!source.length) return;
  for (const { x, fromM, y, size, drift } of glyphs) {
    const initialX = fromM == null ? x : titleRight + fromM;
    const distance = field.clientHeight + size;
    const phase = (y + size / 2) / distance;
    const start = -phase * fallMs;
    const column = document.createElement('div');
    column.style.left = initialX + 'px';
    column.style.fontSize = size + 'px';
    field.querySelector('.letters').append(column);
    column.animate([
      { transform: `translateY(-${size}px)` },
      { transform: `translateY(${field.clientHeight}px)` },
    ], { delay: start, duration: fallMs, iterations: (rainEndMs - start) / fallMs });
    column.animate(snowDriftKeyframes(drift), { duration: rainEndMs });
    let previous;
    for (let elapsed = 0; elapsed < rainEndMs;) {
      // 重複は抽選の重みとして残し、ほかの文字があるときだけ直前の文字を除く。
      const others = source.filter(c => c !== previous);
      const choices = others.length ? others : source;
      const cell = document.createElement('span');
      previous = choices[Math.floor(random(x ?? fromM, elapsed, 'char') * choices.length)];
      cell.textContent = previous;
      column.append(cell);
      const duration = changeMinMs + random(x ?? fromM, elapsed, 'time') * (changeMaxMs - changeMinMs);
      cell.animate([{ opacity: 1 }, { opacity: 0 }], { delay: elapsed, duration: Math.min(duration, rainEndMs - elapsed), easing: 'steps(1, end)' });
      elapsed += duration;
    }
  }
})();
