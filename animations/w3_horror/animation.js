const field = document.querySelector('.field');
const noise = field.querySelector('.noise');
const scratches = field.querySelector('.scratches');
const peak = (FLASH.start + FLASH.rise) * 1000;
field.style.setProperty('--dark', darkColor);
field.style.setProperty('--ink', inkColor);
field.style.setProperty('--vignette-color', vignetteColor);
field.style.setProperty('--vignette-radius-x', vignetteRadiusX * 100 + '%');
field.style.setProperty('--vignette-radius-y', vignetteRadiusY * 100 + '%');
field.style.setProperty('--vignette-start', vignetteStart * 100 + '%');
field.style.setProperty('--screen-tint-color', screenTintColor);
field.style.setProperty('--screen-tint-opacity', screenTintOpacity);
field.style.setProperty('--red', BLOOD);
field.style.setProperty('--blood-base', bloodBase);
field.style.setProperty('--pool', bloodPool);
field.style.setProperty('--glint', bloodGlint);

MatrixCode.settings.defaults.atmosphereColor = PAPER;
MatrixCode.mount(field);

function mark(parent, style) {
  const element = document.createElement('i');
  Object.assign(element.style, style);
  parent.append(element);
  return element;
}

// 撮影側で任意の時刻に移動できるよう、表示切替もアニメーションにする。
function switchAt(element, before, after, time) {
  element.animate([before, after], { duration: time, easing: 'steps(1, end)', fill: 'both' });
}

field.querySelector('.side-spray').setAttribute('transform', 'scale(' + sideSprayScale + ' 1)');
field.querySelector('.lower-spray').setAttribute('transform', 'scale(1 ' + lowerSprayScale + ')');

field.querySelectorAll('.splash').forEach((element, index) => {
  const { start, x, y, size, angle, drops, spread, near, far, power } = SPLASHES[index];
  const pattern = streakPatterns[index];
  // 血だまりの回転を打ち消し、光の向きを画面基準にそろえる。
  const reflection = element.querySelector('.pool-reflection');
  const units = reflection.ownerSVGElement.viewBox.baseVal.width / size;
  const offset = element.classList.contains('round-spray')
    ? `translate(${rightReflectionX * units} ${rightReflectionY * units})`
    : '';
  reflection.setAttribute('transform', `rotate(${-angle}) ${offset} rotate(${reflectionAngle})`);
  if (index === 0) {
    const moveReflection = (selector, dx, dy) => {
      reflection.querySelector(selector).setAttribute('transform',
        `rotate(${-reflectionAngle}) translate(${dx * units} ${dy * units}) rotate(${reflectionAngle})`);
    };
    moveReflection('.left-main-reflection', leftMainReflectionX, 0);
    moveReflection('.left-small-reflection', leftSmallReflectionX, leftSmallReflectionY);
  }
  Object.assign(element.style, {
    width: size + 'px', height: size + 'px', left: x + 'px', top: y + 'px',
    transform: 'translate(-50%, -50%) rotate(' + angle + 'deg)',
  });
  switchAt(element, { opacity: 0 }, { opacity: 1 }, start * 1000);

  // 中心から右方向に飛び散る。親の回転で左右の向きを変える。
  for (let n = 0; n < streakCount + drops; n++) {
    const rand = key => MatrixCode.random(SEED, 'blood', index, n, key);
    const streak = n < streakCount;
    const direction = rand('angle') - 0.5;
    const theta = streak
      ? pattern.offset + direction * pattern.arc
      : direction * (2.4 * spread);
    const radius = streak ? pattern.radius * 100 : 100 * (near + rand('radius') ** power * (far - near));
    const width = streak ? 16 + rand('length') ** 3 * 78 : 0.6 + rand('length') ** 4 * 8;
    const height = streak ? 2 + rand('width') ** 2 * 14 : width * (0.3 + rand('width') * 0.7);
    const particle = mark(element, {
      backgroundColor: rand('tone') < darkDropRatio ? bloodBase : BLOOD,
      clipPath: streak ? "polygon(0 0, 48% 26%, 97% 41%, 100% 54%, 66% 53%, 32% 88%, 0 100%)" : "none",
      left: 50 + radius * Math.cos(theta) + '%', top: 50 + radius * Math.sin(theta) + '%',
      width: width + '%', height: height + '%',
      transform: 'translate(-50%, -50%) rotate(' + theta + 'rad)',
    });
    if (streak) particle.classList.add('streak');
  }
});
switchAt(field.querySelector('.opening'), { opacity: 1 }, { opacity: 0 }, peak);
switchAt(field.querySelector('.scenery'), { opacity: 0 }, { opacity: 1 }, peak);

const title = field.querySelector('.title');
Object.assign(title.style, { fontFamily: TITLE.font, fontSize: TITLE.size + 'px', gap: TITLE.gap + 'px' });
switchAt(title, { color: BLOOD }, { color: inkColor }, peak);
Array.from(title.children).forEach((letter, i) => {
  switchAt(letter, { opacity: 0 }, { opacity: 1 }, (TITLE.start + i * TITLE.interval) * 1000);
});

const flash = field.querySelector('.flash');
flash.hidden = !flashEnabled;
flash.style.background = FLASH.color;
const span = FLASH.rise + FLASH.hold + FLASH.fall;
flash.animate([
  { opacity: 0 }, { opacity: 1, offset: FLASH.rise / span },
  { opacity: 1, offset: (FLASH.rise + FLASH.hold) / span }, { opacity: 0 },
], { delay: FLASH.start * 1000, duration: span * 1000 });

field.querySelector('.ending').animate([{ opacity: 0 }, { opacity: 1 }], {
  delay: endingFadeStart * 1000,
  duration: endingFadeDuration * 1000,
  fill: 'both',
});

// 1始まりのカウントを全レイヤーで共有する。最終フレームを足して等間隔にする。
function cycles(element, count, frame) {
  const frames = Array.from({ length: count }, (_, i) => ({ ...frame(i + 1), easing: 'step-end' }));
  element.animate([...frames, frames[0]], { duration: count * CYCLE_MS, iterations: Infinity });
}

const channels = PAPER.slice(1).match(/../g).map(hex => Math.round(parseInt(hex, 16) * FLICKER));
cycles(field, 2, n => ({ backgroundColor: n === 1 ? PAPER : 'rgb(' + channels.join(',') + ')' }));

for (const line of LINES) {
  const scratch = mark(scratches, { left: line.x + 'px', width: line.width + 'px', backgroundColor: scratchColor });
  cycles(scratch, REPEAT, n => ({ opacity: Number(line.cycles.includes(n)) }));
}

const diameter = Math.max(...SPOTS.map(spot => spot.size)) * (1 + SIZE_JITTER);
const width = field.clientWidth;
const height = field.clientHeight;
SPOTS.forEach(({ size, probability }, i) => {
  const spot = mark(noise, { width: '1px', height: '1px', left: '0' });
  cycles(spot, Math.ceil(MatrixCode.settings.duration / CYCLE_MS), n => {
    const rand = key => MatrixCode.random(SEED, 'spot', i, n, key);
    const x = rand('x') * (width + diameter) - diameter / 2;
    const y = rand('y') * (height + diameter) - diameter / 2;
    const length = size * (1 + (rand('size') * 2 - 1) * SIZE_JITTER);
    return {
      opacity: Number(rand('show') < probability),
      width: length + 'px', height: length * (0.4 + rand('ratio') * 0.55) + 'px',
      transform: 'translate(' + x + 'px,' + y + 'px) translate(-50%,-50%) rotate(' + rand('angle') + 'turn)',
      borderRadius: [0, 1, 2, 3].map(key => 35 + rand(key) * 30 + '%').join(' '),
    };
  });
});
