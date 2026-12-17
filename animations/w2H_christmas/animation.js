(() => {
  const byId = id => document.getElementById(id);
  const field = document.querySelector('.field');
  const sky = document.querySelector('.sky');
  const ribbon = document.querySelector('.ribbon');
  const sceneCenterX = sceneWidth / 2;
  const sceneCenterY = sceneHeight / 2;
  sky.setAttribute('viewBox', `0 0 ${sceneWidth} ${sceneHeight}`);
  ribbon.setAttribute('viewBox', `${-sceneCenterX} ${-sceneCenterY} ${sceneWidth} ${sceneHeight}`);

  const colors = {
    zenith, horizon, snowlight, fold: foldColor, titleShadow, metal, mint: reflectedMint,
    lilac: reflectedViolet, glassLight, glassDark, glyph: glyphColor,
  };
  const lengths = {
    'scene-width': sceneWidth, 'scene-height': sceneHeight, 'aurora-blur': auroraBlur,
    'trim-width': trimWidth, 'title-size': titleSize, 'title-spacing': titleSpacing, glow: glyphGlow,
  };
  for (const [name, value] of Object.entries(colors)) field.style.setProperty('--' + name, value);
  for (const [name, value] of Object.entries(lengths)) field.style.setProperty('--' + name, value + 'px');
  document.body.style.setProperty('--zenith', zenith);

  function svgNode(parent, tag, attributes) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
    parent.append(node);
    return node;
  }

  function stops(parent, values) {
    for (const [offset, color, opacity = 1] of values) {
      svgNode(parent, 'stop', { offset, 'stop-color': color, 'stop-opacity': opacity });
    }
  }

  const loop = (duration, phase = 0) => ({
    duration, delay: -duration * phase, iterations: Infinity,
  });
  const random = (...keys) => MatrixCode.random(skySeed, ...keys);

  for (let i = 0; i < starCount; i++) {
    const x = random(i, 'x') * sceneWidth;
    const y = random(i, 'y') * sceneHeight * 0.7;
    const size = starRadius * (0.23 + random(i, 'size'));
    const fill = i % 5 ? starlight : warmStarlight;
    const star = i % 15
      ? svgNode(byId('stars'), 'circle', { cx: x, cy: y, r: size, fill })
      : svgNode(byId('stars'), 'use', { href: '#star', fill, transform: `translate(${x} ${y}) scale(${size / 3})` });
    star.animate([{ opacity: 0.29 }, { opacity: 0.81, easing: 'ease-in-out' }, { opacity: 0.29 }],
      loop(twinkleMs, random(i, 'twinkle')));
  }

  // 波打つ膜の下端から短い筋を上に伸ばし、上端で透明にする。
  for (const [index, curtain] of curtains.entries()) {
    const { x, y, width, height, opacity, driftX, driftY, phase, upper, lower, edge } = curtain;
    const group = svgNode(byId('aurora'), 'g', { class: 'aurora' });
    group.style.setProperty('--curtain-edge', edge);

    const floor = t => y
      - height * (0.48 * Math.sin(Math.PI * (t - 0.08)) + 0.17 * Math.sin(3 * Math.PI * t + index))
      + height * 0.075 * Math.sin(7 * Math.PI * t + index * 0.7);
    const line = Array.from({ length: 101 }, (_, step) => {
      const t = step / 100;
      return `${x + width * t},${floor(t)}`;
    });
    const gradient = svgNode(group, 'linearGradient', { id: `curtain-${index}`, x2: 0, y2: 1 });
    stops(gradient, [[0, upper, 0], [0.48, upper, 0.22], [0.74, lower, 0.55], [0.94, lower, 0.78], [1, edge, 0.25]]);
    const rays = svgNode(group, 'linearGradient', { id: `rays-${index}`, x2: 0, y2: 1 });
    stops(rays, [[0, upper, 0], [0.65, lower, 0.31], [1, edge, 0.72]]);
    const edgeGradient = svgNode(group, 'linearGradient', { id: `edge-${index}` });
    stops(edgeGradient, [[0, edge, 0], [0.16, edge, 0.53], [0.55, edge, 0.76], [0.89, edge, 0.18], [1, edge, 0]]);

    // 同じグラデーションを幕全体で共有せず分割し、曲線に沿って明るい下端を保つ。
    for (let step = 0; step < line.length - 1; step++) {
      const t = step / (line.length - 1);
      const next = (step + 1) / (line.length - 1);
      const bottom = floor(t);
      const nextBottom = floor(next);
      const top = bottom - height * (0.79 + 0.13 * Math.sin(t * 18 + index));
      const nextTop = nextBottom - height * (0.79 + 0.13 * Math.sin(next * 18 + index));
      const left = x + width * t;
      const right = x + width * next + 0.8;
      const envelope = Math.sin(Math.PI * t) ** 0.7;
      svgNode(group, 'polygon', {
        points: `${left + height * 0.2},${top} ${right + height * 0.2},${nextTop} ${right},${nextBottom} ${left},${bottom}`,
        fill: `url(#curtain-${index})`, opacity: envelope,
      });
    }
    svgNode(group, 'polyline', {
      points: line.join(' '), fill: 'none', stroke: `url(#edge-${index})`, 'stroke-width': auroraEdgeWidth,
    });
    for (let i = 0; i < rayCount; i++) {
      const t = (i + 0.15 + 0.7 * random(index, i, 'spacing')) / rayCount;
      const left = x + width * t;
      const bottom = floor(t);
      const rayHeight = height * (0.31 + 0.47 * random(index, i, 'height'));
      svgNode(group, 'path', {
        d: `M ${left + rayHeight * 0.24} ${bottom - rayHeight} L ${left} ${bottom}`,
        stroke: `url(#rays-${index})`,
        'stroke-width': 0.8 + random(index, i, 'width') * 2.8,
        opacity: Math.sin(Math.PI * t) * (0.25 + random(index, i, 'opacity') * 0.55),
      });
    }
    group.animate([
      { opacity, transform: 'translate(0, 0)', easing: 'ease-in-out' },
      { opacity: opacity * 0.62, transform: `translate(${driftX}px, ${driftY}px) skewX(-3deg)`, easing: 'ease-in-out' },
      { opacity, transform: 'translate(0, 0)' },
    ], loop(auroraMs, phase));
  }

  for (const [index, { fill, ridge }] of mountainLayers.entries()) {
    const layer = byId('mountains');
    svgNode(layer, 'polygon', { points: `${ridge} ${sceneWidth},${sceneHeight} 0,${sceneHeight}`, fill });
    if (index === 0) {
      svgNode(layer, 'path', {
        d: 'M145 327l79 38 -54 -14 -13 -10 -29 6 -40 14z M392 315l59 44 -48 -27 -33 3 -19 10 -36 10z M1787 278l118 73 -70 -26 -33 -25 -24 18 -35 3 -39 18z',
        fill: summitSnow, opacity: 0.39,
      });
    }
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i < pineCount; i++) {
      const t = i / pineCount;
      const x = sceneCenterX + side * sceneCenterX * (1.02 - t * 0.71);
      const y = sceneHeight + 11 - 42 * t;
      const height = pineHeight * (1 - t * 0.82) * (0.45 + 0.55 * random(side, i, 'pine'));
      svgNode(byId('mountains'), 'path', {
        d: 'M0 -100 9 -73 5 -76 15 -55 8 -58 22 -33 14 -37 31 -12 22 -15 33 -1 3 -3 3 12 -3 12 -3 -3 -33 -1 -22 -15 -31 -12 -14 -37 -22 -33 -8 -58 -15 -55 -5 -76 -9 -73Z',
        fill: pineColor, transform: `translate(${x} ${y}) scale(${height / 100})`,
      });
    }
  }

  MatrixCode.mount(field);
  const glyphSource = Array.from(new Set(MatrixCode.characters));
  for (const { x, size, drift, start } of glyphs) {
    const column = document.createElement('div');
    column.style.left = x + 'px';
    column.style.fontSize = size + 'px';
    field.querySelector('.letters').append(column);
    column.animate([{ transform: `translateY(${-size}px)` }, { transform: `translate(${drift}px, ${sceneHeight}px)` }],
      { delay: start, duration: fallMs, fill: 'both' });
    let previous;
    for (let elapsed = 0; elapsed < fallMs;) {
      const choices = glyphSource.filter(glyph => glyph !== previous);
      const cell = document.createElement('span');
      previous = choices[Math.floor(random(x, elapsed, 'char') * choices.length)];
      cell.textContent = previous;
      column.append(cell);
      const duration = changeMinMs + random(x, elapsed, 'time') * (changeMaxMs - changeMinMs);
      cell.animate([{ opacity: 1 }, { opacity: 0 }], { delay: start + elapsed, duration, easing: 'steps(1, end)' });
      elapsed += duration;
    }
  }

  for (const [id, values] of Object.entries({ satin, tailSatin, foil, thread })) stops(byId(id), values);

  // 帯の正面は左が低く、右が高い。上下に同じ曲線を使って文字の中央に余裕を作る。
  const halfThickness = ribbonThickness / 2;
  const edge = (start, end, y) =>
    `C ${start * 0.6} ${y - Math.sign(start) * ribbonBend} ${end * 0.6} ${y - Math.sign(end) * ribbonBend} ${end} ${y - Math.sign(end) * ribbonTilt}`;
  byId('ribbonFace').setAttribute('d',
    `M ${-halfWidth} ${-halfThickness + ribbonTilt} ${edge(-halfWidth, halfWidth, -halfThickness)}
    L ${halfWidth} ${halfThickness - ribbonTilt} ${edge(halfWidth, -halfWidth, halfThickness)} Z`);
  byId('faceTrim').setAttribute('d', [-halfThickness + trimInset, halfThickness - trimInset]
    .map(y => `M ${-halfWidth} ${y + ribbonTilt} ${edge(-halfWidth, halfWidth, y)}`).join(' '));

  for (const { side, x, y, width, notch } of tails) {
    const rootX = side * (halfWidth - 108);
    const tipY = y - sceneCenterY;
    const startY = -side * ribbonTilt;
    const turnX = x - side * 105;
    const halfTail = width / 2;
    const tailEdge = offset =>
      `C ${side * (halfWidth + 45)} ${startY + offset - side * 46} ${turnX} ${tipY + offset + side * 25} ${x} ${tipY + offset}`;
    svgNode(byId('tails'), 'path', {
      d: `M ${rootX} ${startY - halfTail} ${tailEdge(-halfTail)}
        L ${x - side * notch} ${tipY} ${x} ${tipY + halfTail}
        C ${turnX} ${tipY + halfTail + side * 25} ${side * (halfWidth + 45)} ${startY + halfTail - side * 46} ${rootX} ${startY + halfTail} Z`,
      fill: 'url(#tailSatin)', stroke: 'url(#thread)', 'stroke-opacity': 0.65,
    });
    svgNode(byId('tails'), 'path', {
      d: `M ${rootX} ${startY - halfTail + trimInset} ${tailEdge(-halfTail + trimInset)}`,
      class: 'trim', opacity: 0.72,
    });
  }

  for (const { shape, x, y, length, scale, angle, phase } of baubles) {
    const support = svgNode(byId('baubles'), 'g', { transform: `translate(${x - sceneCenterX} ${y - sceneCenterY})` });
    const swing = svgNode(support, 'g', {});
    svgNode(swing, 'path', { d: `M0 0 V${length}`, class: 'orbit' });
    const ornament = svgNode(swing, 'g', { transform: `translate(0 ${length}) scale(${scale})` });
    svgNode(ornament, 'use', { href: '#' + shape, fill: 'url(#glass)', stroke: 'url(#thread)', 'stroke-width': 1.7 });
    svgNode(ornament, 'use', { href: '#' + shape, fill: 'url(#glassLight)', opacity: 0.55 });
    svgNode(ornament, 'path', {
      class: 'orbit',
      d: 'M-6 12 H6 M-23 41 Q0 55 23 41 M-27 50 Q0 66 27 50 M-12 73 L0 85 12 73 0 61 Z',
    });
    svgNode(ornament, 'use', {
      href: '#star', transform: 'translate(-13 32) scale(.59)', fill: glassLight,
    });
    swing.animate([
      { transform: `rotate(${-angle}deg)`, easing: 'ease-in-out' },
      { transform: `rotate(${angle}deg)`, easing: 'ease-in-out' },
      { transform: `rotate(${-angle}deg)` },
    ], loop(auroraMs, phase));
  }

  const reflection = [
    { transform: 'translateX(-680px) skewX(-24deg)', opacity: 0, easing: 'ease-in-out' },
    { transform: 'translateX(-230px) skewX(-24deg)', opacity: 0.8, easing: 'ease-in-out' },
    { transform: 'translateX(390px) skewX(-24deg)', opacity: 0.52, easing: 'ease-in-out' },
    { transform: 'translateX(680px) skewX(-24deg)', opacity: 0 },
  ];
  byId('ribbonReflection').animate(reflection, loop(auroraMs, 0.44));
  byId('titleReflection').animate(reflection, loop(auroraMs, 0.44));
})();
