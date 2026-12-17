(() => {
  const field = document.querySelector('.field');
  const byId = id => document.getElementById(id);
  const variables = {
    zenith, light: lightColor,
    'beam-opacity': beamOpacity,
    'outer-beam-opacity': outerBeamOpacity,
    glyph: glyphColor, glow: glyphGlow + 'px',
    'title-size': titleSize + 'px',
    'title-spacing': titleSpacing + 'px',
    'title-stroke-width': titleStrokeWidth,
    'title-color': titleColor,
    'title-highlight': titleHighlight,
    'title-outline': titleOutline,
  };
  for (const [key, value] of Object.entries(variables)) {
    document.body.style.setProperty('--' + key, value);
  }

  const skyHeight = document.querySelector('.sky').viewBox.baseVal.height;
  const horizontalPerVertical = 1 / Math.tan(beamAngle * Math.PI / 180);
  const beamCenterX = y => beamOriginX + (y - beamOriginY) * horizontalPerVertical;
  const beamTopX = beamCenterX(0);
  const beamBottomX = beamCenterX(skyHeight);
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
    const fill = i % 4 ? paleStar : accentStar;
    const star = i % 12
      ? append('stars', 'circle', { cx: x, cy: y, r, fill })
      : append('stars', 'use', { href: '#spark', transform: `translate(${x} ${y}) scale(${r / 3})`, fill: snowCrystalColor });
    star.animate([{ opacity: 0.16 }, { opacity: 1 }, { opacity: 0.16 }],
      { duration: twinkleMs, delay: -random(i, 'phase') * twinkleMs, iterations: Infinity });
  }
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

  const glint = byId('glint');
  const halfField = document.querySelector('.title').viewBox.baseVal.width / 2;
  const travelEdge = halfField + sheenWidth / 2 + skyHeight * Math.tan(sheenTilt * Math.PI / 180);
  const sweep = x => `translateX(${x}px) skewX(${-sheenTilt}deg)`;
  glint.setAttribute('x', -sheenWidth / 2);
  glint.setAttribute('width', sheenWidth);
  glint.animate([
    { transform: sweep(-travelEdge) },
    { transform: sweep(travelEdge), offset: sheenTravelMs / sheenMs },
    { transform: sweep(travelEdge) },
  ], { duration: sheenMs, iterations: Infinity });
})();
