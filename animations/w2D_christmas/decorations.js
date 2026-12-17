Christmas.drawSky = function (sky, settings, seed) {
  sky.classList.toggle('has-bands', Boolean(settings.skyBands));
  for (let index = 0; index < settings.starCount; index++) {
    const star = document.createElement('i');
    const light = MatrixCode.random(seed, 'star-light', index);
    star.className = 'sky-star';
    star.style.left = `${MatrixCode.random(seed, 'star-x', index) * sky.clientWidth}px`;
    star.style.top = `${MatrixCode.random(seed, 'star-y', index) * sky.clientHeight}px`;
    star.style.opacity = .19 + light * .52;
    star.style.setProperty('--star-size', `${1.3 + light * light * 2.6}px`);
    sky.append(star);
  }
};

Christmas.drawDecorations = function (field, settings) {
  const designs = {
    holly: '<div class="holly"><i></i><i></i><i></i><b></b><b></b><b></b></div><div class="holly-star"></div>',
    bauble: `<path class="cord" d="M 50 CORD_TOP V 23"/>
      <circle fill="url(#FILL_ID)" cx="50" cy="58" r="35"/>
      <path class="lit-facet" d="M 42 18 H 58 V 27 H 42 Z"/>
      <path class="engraving" d="M 17 52 Q 50 72 83 52 M 17 65 Q 50 85 83 65
        M 26 34 Q 50 48 74 34 M 25 80 Q 50 94 75 80
        M 50 36 Q 20 66 50 88 Q 80 66 50 36 Z"/>`,
    star: `<circle class="cord" cx="50" cy="50" r="41"/>
      <path fill="url(#FILL_ID)" d="M 50 0 L 59 35 L 85 15 L 65 41 L 100 50 L 65 59
        L 85 85 L 59 65 L 50 100 L 41 65 L 15 85 L 35 59 L 0 50 L 35 41 L 15 15 L 41 35 Z"/>
      <path class="shaded-facet" d="M 50 0 L 52 48 L 100 50 L 52 52 L 50 100 L 48 52 L 0 50 L 48 48 Z"/>
      <circle class="lit-facet" cx="50" cy="50" r="4"/>`,
    crystal: `<path class="cord" d="M 50 CORD_TOP V 7 M 50 94 V 114"/>
      <path fill="url(#FILL_ID)" d="M 50 4 L 82 32 L 71 73 L 50 94 L 29 73 L 18 32 Z"/>
      <path class="lit-facet" d="M 50 4 L 54 37 L 29 73 L 18 32 Z"/>
      <path class="shaded-facet" d="M 54 37 L 82 32 L 71 73 L 50 94 Z"/>
      <path class="engraving" d="M 18 32 L 54 37 L 82 32 M 50 4 L 54 37 L 50 94 M 29 73 H 71"/>
      <path class="lit-facet" d="M 50 111 L 54 120 L 50 127 L 46 120 Z"/>`,
  };
  field.style.setProperty('--ornament-period', `${settings.periodMs}ms`);
  field.style.setProperty('--swing-angle', `${settings.swingAngle}deg`);
  for (const [index, { x, y, size, angle, phase }] of settings.ornaments.entries()) {
    const ornament = document.createElement('div');
    ornament.className = 'ornament';
    ornament.style.left = `${x}px`;
    ornament.style.top = `${y}px`;
    ornament.style.setProperty('--ornament-size', `${size * settings.ornamentScale}px`);
    ornament.style.setProperty('--tilt', `${angle}deg`);
    ornament.style.setProperty('--swing-phase', `${-phase}ms`);
    const design = designs[settings.ornamentKind];
    // 画面上端を吊り糸の支点に固定し、糸と飾りを一緒に振る。
    const pivotY = size * settings.ornamentScale / 2 - y;
    ornament.style.transformOrigin = `center ${pivotY}px`;
    const cordTop = pivotY * 100 / (size * settings.ornamentScale);
    const fillId = `ornament-metal-${index}`;
    ornament.innerHTML = settings.ornamentKind === 'holly' ? design :
      `<svg viewBox="0 0 100 100">
        <defs>
          <linearGradient id="${fillId}" x2=".83" y2="1">
            <stop stop-color="var(--starLight)"/>
            <stop offset=".48" stop-color="var(--gold)"/>
            <stop offset="1" stop-color="var(--starDark)"/>
          </linearGradient>
        </defs>
        ${design.replace('CORD_TOP', cordTop).replaceAll('FILL_ID', fillId)}
      </svg>`;
    field.append(ornament);
  }
};
