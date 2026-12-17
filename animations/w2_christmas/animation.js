(() => {
  const { background, colors, ribbon, snow, snowCharacters } = Christmas;
  const field = document.querySelector('.shared-field');
  field.style.setProperty('--background', background);
  for (const [name, color] of Object.entries(colors)) {
    field.style.setProperty(`--${name}`, color);
  }

  MatrixCode.mount(field);
  Christmas.drawRibbon(field.querySelector('.ribbon'), ribbon);

  const container = field.querySelector('.snow');
  container.style.setProperty('--snow-edge-width', `${snow.edgeWidth}px`);
  const flakes = [snow.left, snow.right].map((config, index) => {
    const start = snow.start + (index === 0 ? snow.leftDelay : 0);
    const element = document.createElement('div');
    element.className = 'snowflake';
    element.style.left = `${config.x}px`;
    element.style.font = `${config.size}px / 1 ${snow.font}`;
    container.append(element);
    element.animate([
      { transform: `translate(0px, ${snow.startY}px) rotate(0deg)` },
      { transform: `translate(${config.drift}px, ${snow.endY}px) rotate(${config.rotation}deg)` },
    ], { duration: snow.duration, delay: start, fill: 'both' });
    return { element, start, end: start + snow.duration, next: start, interval: 0, character: null };
  });

  function showCharacter(flake, other, at) {
    const choices = snowCharacters.filter(character => character !== flake.character && character !== other.character);
    const random = MatrixCode.random(snow.seed, flake.start, flake.interval);
    flake.character = choices[Math.floor(random * choices.length)];
    const duration = snow.intervals[flake.interval % snow.intervals.length];
    const letter = document.createElement('span');
    letter.textContent = flake.character;
    flake.element.append(letter);
    letter.animate([
      { opacity: 1, easing: 'steps(1, end)' },
      { opacity: 0 },
    ], {
      delay: at,
      duration: Math.min(duration, flake.end - at),
      fill: 'forwards',
    });
    flake.next = at + duration;
    flake.interval++;
  }

  // 左右を時刻順に更新し、その時点で見えるもう片方の文字も抽選から外す。
  while (flakes.some(flake => flake.next < flake.end)) {
    const [first, second] = flakes;
    const leftNext = first.next < first.end ? first.next : Infinity;
    const rightNext = second.next < second.end ? second.next : Infinity;
    if (leftNext <= rightNext) {
      showCharacter(first, second, leftNext);
    } else {
      showCharacter(second, first, rightNext);
    }
  }
})();
