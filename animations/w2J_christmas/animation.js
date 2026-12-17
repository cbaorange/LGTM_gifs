(() => {
  const field = document.querySelector('.field');
  const byId = id => document.getElementById(id);
  const variables = {
    zenith, light: moonlight, moon: moonColor, gold, bronze, shadow, fold, leaf, leafShade, berry,
    'beam-opacity': beamOpacity,
    'outer-beam-opacity': outerBeamOpacity,
    glyph: glyphColor, glow: glyphGlow + 'px',
  };
  for (const [key, value] of Object.entries(variables)) {
    document.body.style.setProperty('--' + key, value);
  }

  const skyHeight = document.querySelector('.sky').viewBox.baseVal.height;
  const horizontalPerVertical = 1 / Math.tan(beamAngle * Math.PI / 180);
  const beamTopX = moonX - moonY * horizontalPerVertical;
  const beamBottomX = moonX + (skyHeight - moonY) * horizontalPerVertical;
  for (const [id, topWidth, widthIncrease] of [
    ['sky-beam-outer', outerBeamTopWidth, outerBeamWidthIncrease],
    ['sky-beam', beamTopWidth, beamWidthIncrease],
  ]) {
    const topHalfWidth = topWidth / 2;
    const bottomHalfWidth = (topWidth + widthIncrease) / 2;
    const points = [
      [beamTopX - topHalfWidth, 0], [beamTopX + topHalfWidth, 0],
      [beamBottomX + bottomHalfWidth, skyHeight], [beamBottomX - bottomHalfWidth, skyHeight],
    ];
    byId(id).setAttribute('points', points.map(point => point.join(',')).join(' '));
  }

  function append(parent, tag, attributes) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
    byId(parent).append(node);
    return node;
  }
  const random = (...keys) => MatrixCode.random(skySeed, ...keys);
  for (let i = 0; i < starCount; i++) {
    const x = random(i, 'x') * field.clientWidth;
    const y = random(i, 'y') * field.clientHeight;
    const r = starRadius * (0.3 + random(i, 'size'));
    const fill = i % 4 ? moonColor : gold;
    const star = i % 12
      ? append('stars', 'circle', { cx: x, cy: y, r, fill })
      : append('stars', 'use', { href: '#spark', transform: `translate(${x} ${y}) scale(${r / 3})`, fill });
    star.animate([{ opacity: 0.16 }, { opacity: 1 }, { opacity: 0.16 }],
      { duration: twinkleMs, delay: -random(i, 'phase') * twinkleMs, iterations: Infinity });
  }
  byId('moon').setAttribute('d', 'M-.5 -.866 A1 1 0 1 0 .866 .5 A.98 .98 0 0 1 -.5 -.866');
  byId('moon').setAttribute('transform', `translate(${moonX} ${moonY}) scale(${moonRadius}) rotate(-12)`);
  for (const [depth, fill] of [distantPine, nearPine].entries()) {
    for (const side of [-1, 1]) {
      for (let i = 0; i < pineCount; i++) {
        const t = i / pineCount;
        const x = field.clientWidth * (0.5 + side * (0.5 - t * 0.34));
        const height = (0.9 + random(depth, side, i) * 2.3) * (1 - t * 0.78) * (1 - depth * 0.32);
        append('forest', 'use', { href: '#pine', fill, transform: `translate(${x} 600) scale(${height})` });
      }
    }
  }

  MatrixCode.mount(field);
  const source = Array.from(new Set(MatrixCode.characters));
  for (const { x, size, drift, start } of glyphs) {
    const column = document.createElement('div');
    column.style.left = x + 'px';
    column.style.fontSize = size + 'px';
    field.querySelector('.letters').append(column);
    column.animate([{ transform: `translateY(-${size}px)` }, { transform: `translate(${drift}px, 600px)` }],
      { delay: start, duration: fallMs, fill: 'both' });
    let previous;
    for (let elapsed = 0; elapsed < fallMs;) {
      const choices = source.filter(c => c !== previous);
      const cell = document.createElement('span');
      previous = choices[Math.floor(random(x, elapsed, 'char') * choices.length)];
      cell.textContent = previous;
      column.append(cell);
      const duration = changeMinMs + random(x, elapsed, 'time') * (changeMaxMs - changeMinMs);
      cell.animate([{ opacity: 1 }, { opacity: 0 }], { delay: start + elapsed, duration, easing: 'steps(1, end)' });
      elapsed += duration;
    }
  }

  drawRibbon(document.querySelector('.ribbon'));
  for (const [id, stops] of Object.entries({ satin, shading, tail, foil })) {
    for (const [offset, color] of stops) append(id, 'stop', { offset, 'stop-color': color });
  }
  // 星の各面を中心から張り、月側の面を明るくする。
  const point = i => {
    const angle = Math.PI * i / 5;
    const radius = i % 2 ? 28 : 64;
    return [Math.sin(angle) * radius, -Math.cos(angle) * radius];
  };
  const faces = [moonColor, gold, bronze, gold, bronze, gold, bronze, gold, moonColor, gold];
  faces.forEach((fill, i) => append('jewel', 'path', {
    d: `M0 0 L${point(i)} ${point(i + 1)} Z`, fill, stroke: gold, 'stroke-width': 0.8,
  }));
  for (const { x, y, angle, scale } of ornaments) {
    append('decor', 'use', { href: '#holly', transform: `translate(${x - 990} ${y}) rotate(${angle}) scale(${scale})` });
  }
  byId('glint').animate([
    { transform: 'translateX(-640px) skewX(-18deg)' },
    { transform: 'translateX(850px) skewX(-18deg)', offset: 0.46 },
    { transform: 'translateX(850px) skewX(-18deg)' },
  ], { duration: sheenMs, iterations: Infinity });
})();
