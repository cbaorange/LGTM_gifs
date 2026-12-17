function drawVillage(byId, random) {
  function add(parent, tag, attributes) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
    parent.append(node);
    return node;
  }

  function pulse(node, phase, minimum = 0.65) {
    node.animate([{ opacity: minimum }, { opacity: 1 }, { opacity: minimum }], {
      duration: lanternMs, delay: -phase * lanternMs, easing: 'ease-in-out', iterations: Infinity,
    });
  }

  for (const [groupId, houses] of [['back-houses', backHouses], ['front-houses', frontHouses]]) {
    for (const { x, ground, width, height, gable, color, columns, floors, festive, smoke } of houses) {
      const house = add(byId(groupId), 'g', { transform: `translate(${x} ${ground - height})` });
      const chimneyX = width * 0.73;
      const chimneyTop = -gable * 0.8;
      add(house, 'rect', { x: chimneyX, y: chimneyTop, width: 14, height: gable * 0.8, fill: roof });
      add(house, 'path', { d: `M${chimneyX - 2} ${chimneyTop}h18`, stroke: snow, 'stroke-width': 3 });
      if (smoke) {
        for (let index = 0; index < puffsPerChimney; index++) {
          const puff = add(house, 'ellipse', {
            class: 'smoke', cx: chimneyX + 7, cy: chimneyTop - 8, rx: 12 + 4 * index, ry: 8 + 2 * index,
          });
          puff.animate([
            { transform: 'translate(0, 0)', opacity: 0 },
            { transform: 'translate(18px, -22px)', opacity: 0.28, offset: 0.35 },
            { transform: 'translate(103px, -57px)', opacity: 0 },
          ], { duration: chimneyMs, delay: -(index / puffsPerChimney + random(x, 'smoke')) * chimneyMs, iterations: Infinity });
        }
      }
      add(house, 'rect', { class: 'house-body', width, height, fill: color });
      const roofLine = `M-11 7 ${width / 2} ${-gable} ${width + 11} 7`;
      add(house, 'path', { class: 'roof', d: `${roofLine} V14 H-11Z` });
      add(house, 'path', { class: 'roof-snow', d: roofLine });
      add(house, 'path', { d: `M${width / 2} ${-gable * 0.64}l14 15 -14 15 -14 -15Z`, class: 'house-window' });

      const bay = width / (columns + 1);
      const storey = height / (floors + 0.4);
      const windowWidth = Math.min(bay * 0.48, 33);
      const windowHeight = Math.min(storey * 0.51, 44);
      for (let row = 0; row < floors; row++) {
        for (let column = 1; column <= columns; column++) {
          const center = column * bay;
          const left = center - windowWidth / 2;
          const top = (row + 0.29) * storey;
          const bottom = top + windowHeight;
          const windowShape = `M${left} ${bottom}V${top + 9}Q${left} ${top} ${center} ${top}T${left + windowWidth} ${top + 9}V${bottom}Z`;
          const window = add(house, 'path', { class: 'house-window', d: windowShape });
          pulse(window, random(x, row, column), festive ? 0.72 : 0.54);
          add(house, 'path', {
            class: 'window-bars',
            d: `M${center} ${top}V${bottom}M${left} ${top + windowHeight * 0.56}h${windowWidth}`,
          });
          add(house, 'path', {
            d: `M${left - 4} ${bottom + 1}h${windowWidth + 8}`, stroke: snow, 'stroke-width': 2.5,
          });
        }
      }

      if (festive) {
        const left = 5;
        const span = width - 2 * left;
        const y = 13;
        const drop = 7;
        add(house, 'path', { class: 'festoon-wire', d: `M${left} ${y}q${span / 2} ${2 * drop} ${span} 0` });
        for (let bulbIndex = 0; bulbIndex < bulbsPerHouse; bulbIndex++) {
          const progress = (bulbIndex + 0.5) / bulbsPerHouse;
          const bulb = add(house, 'circle', {
            class: 'festoon-bulb', cx: left + progress * span, cy: y + 4 * drop * progress * (1 - progress), r: 2.5,
          });
          pulse(bulb, progress + random(x, 'festoon'), 0.37);
        }
      }
    }
  }

  for (const { x, ground, height, glowRadius } of lamps) {
    const lamp = add(byId('lamps'), 'g', { transform: `translate(${x} ${ground})` });
    const lightPool = add(lamp, 'ellipse', { rx: glowRadius, ry: glowRadius * 0.18, fill: 'url(#pool)' });
    const lampHead = add(lamp, 'g', { transform: `translate(0 ${-height})` });
    add(lampHead, 'circle', { r: 62, fill: 'url(#pool)', opacity: 0.44 });
    add(lampHead, 'path', { class: 'lamp-metal', d: `M-4 ${height} -2 0H2L4 ${height}Z` });
    const light = add(lampHead, 'path', { class: 'lamp-light', d: 'M-13 -13H13L9 12H-9Z' });
    add(lampHead, 'path', { class: 'lamp-metal', d: 'M-16 -12 0 -25 16 -12Z M-10 12H10V16H-10Z' });
    add(lampHead, 'path', { d: 'M0 -12V12', stroke: wood, 'stroke-width': 2 });
    const phase = random(x, 'lamp');
    pulse(lightPool, phase);
    pulse(light, phase, 0.74);
  }
}
