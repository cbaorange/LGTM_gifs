(() => {
  const { colors, ribbon, snow, sky, decoration, rain } = Christmas;
  const field = document.querySelector('.shared-field');
  for (const [name, color] of Object.entries(colors)) {
    field.style.setProperty(`--${name}`, color);
  }

  Christmas.drawSky(field.querySelector('.sky'), sky, snow.seed);
  MatrixCode.mount(field).style.opacity = rain.opacity;
  Christmas.drawRibbon(field.querySelector('.ribbon'), ribbon, decoration.periodMs);
  Christmas.drawDecorations(field.querySelector('.decorations'), decoration);

  const container = field.querySelector('.snow');
  container.style.setProperty('--snow-edge-width', `${snow.edgeWidth}px`);
  const characters = [...new Set(Array.from(MatrixCode.characters))];
  const flakes = snow.fallingLetters.map((config, index) => {
    const start = snow.start + config.delay;
    const count = snow.echoGap ? 3 : 1;
    const tracks = Array.from({ length: count }, (_, echo) => {
      const element = document.createElement('div');
      element.className = echo ? 'snowflake snow-echo' : 'snowflake';
      element.style.left = `${config.x}px`;
      element.style.fontSize = `${config.size * (1 - echo * .28)}px`;
      element.style.setProperty('--echo-offset', `${-snow.echoGap * echo}px`);
      element.style.setProperty('--echo-opacity', .42 - echo * .12);
      container.append(element);

      const transformAt = (progress, sway = 0) => {
        const x = config.drift * progress + sway;
        const y = snow.startY + (snow.endY - snow.startY) * progress;
        return { transform: `translate(${x}px, ${y}px) rotate(${config.rotation * progress}deg)` };
      };
      const direction = index % 2 === 0 ? 1 : -1;
      const frames = snow.swayDistance ? [
        transformAt(0),
        transformAt(.31, direction * snow.swayDistance),
        transformAt(.67, -direction * snow.swayDistance * .52),
        transformAt(1),
      ] : [transformAt(0), transformAt(1)];
      for (const [frame, offset] of frames.length === 4 ? [.0, .31, .67, 1].entries() : [0, 1].entries()) {
        frames[frame].offset = offset;
      }
      element.animate(frames, { duration: snow.duration, delay: start, fill: 'both' });
      return element;
    });
    return { tracks, start, end: start + snow.duration, next: start, interval: 0, character: null };
  });

  function showCharacter(flake, at) {
    const choices = characters.filter(character => flakes.every(other => other.character !== character));
    const random = MatrixCode.random(snow.seed, flake.start, flake.interval);
    const choiceIndex = Math.floor(random * choices.length);
    flake.character = choices[choiceIndex];
    const duration = snow.intervals[flake.interval % snow.intervals.length];
    const activeDuration = Math.min(duration, flake.end - at);

    for (const [echo, track] of flake.tracks.entries()) {
      const letter = document.createElement('span');
      letter.textContent = echo ? characters[(characters.indexOf(flake.character) + echo) % characters.length] : flake.character;
      track.append(letter);
      const fade = Math.min(snow.morphMs, activeDuration / 2) / activeDuration;
      const frames = fade ? [
        { opacity: 0, offset: 0 },
        { opacity: 1, offset: fade },
        { opacity: 1, offset: 1 - fade },
        { opacity: 0, offset: 1 },
      ] : [
        { opacity: 1, easing: 'steps(1, end)' },
        { opacity: 0 },
      ];
      letter.animate(frames, { delay: at, duration: activeDuration, fill: 'forwards' });
    }
    flake.next = at + duration;
    flake.interval++;
  }

  // 時刻順に更新し、表示中の文字を抽選の対象から外す。
  const nextFlake = () => flakes.reduce((first, flake) =>
    flake.next < flake.end && (!first || flake.next < first.next) ? flake : first, null);
  for (let flake = nextFlake(); flake; flake = nextFlake()) {
    showCharacter(flake, flake.next);
  }
})();
