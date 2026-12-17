(() => {
  const field = document.querySelector('.field');
  const byId = id => document.getElementById(id);
  const variables = {
    zenith,
    horizon,
    light: lowerLight,
    glyph: glyphColor,
    glow: glyphGlow + 'px',
    'title-size': titleSize + 'px',
    'title-spacing': titleSpacing + 'px',
    'title-color': titleColor,
  };
  for (const [key, value] of Object.entries(variables)) {
    document.body.style.setProperty('--' + key, value);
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
    const fill = i % 4 ? coolStarColor : warmStarColor;
    const star = i % 12
      ? append('stars', 'circle', { cx: x, cy: y, r, fill })
      : append('stars', 'use', { href: '#spark', transform: `translate(${x} ${y}) scale(${r / 3})`, fill });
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
})();
