const field = document.querySelector('.field');
const picture = field.querySelector('.picture');
const opening = field.querySelector('.opening');
const noise = field.querySelector('.noise');
const flashPeakMs = flashStartMs + flashRiseMs;

for (const [name, value] of Object.entries({
  '--dark': darkColor,
  '--paper': paperColor,
  '--ink': inkColor,
  '--red': bloodColor,
  '--deep': bloodShadowColor,
  '--scanline-pitch': scanlinePitch + 'px',
  '--scanline-thickness': scanlineThickness + 'px',
  '--scanline-opacity': scanlineOpacity,
})) {
  picture.style.setProperty(name, value);
}

MatrixCode.settings.defaults.atmosphereColor = paperColor;
MatrixCode.mount(picture);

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

splashes.forEach(({ start, x, y, size, angle }, index) => {
  const element = document.createElement('div');
  element.className = 'splash';
  opening.append(element);
  Object.assign(element.style, {
    width: size + 'px', height: size + 'px', left: x + 'px', top: y + 'px',
    transform: 'translate(-50%, -50%) rotate(' + angle + 'deg)',
  });
  switchAt(element, { opacity: 0 }, { opacity: 1 }, start);

  // 中心から右方向に飛び散る。親の回転で左右の向きを変える。
  for (let n = 0; n < splashParticleCount; n++) {
    const rand = key => MatrixCode.random(noiseSeed, 'blood', index, n, key);
    const streak = n < splashStreakCount;
    const theta = (rand('angle') - 0.5) * (streak ? 5 : 2.4);
    const radius = streak ? 37 : 35 + rand('radius') ** 2 * 95;
    const width = streak ? 16 + rand('length') ** 3 * 78 : 0.6 + rand('length') ** 4 * 8;
    const height = streak ? 2 + rand('width') ** 2 * 14 : width * (0.3 + rand('width') * 0.7);
    mark(element, {
      clipPath: streak ? "polygon(0 0, 48% 26%, 97% 41%, 100% 54%, 66% 53%, 32% 88%, 0 100%)" : "none",
      left: 50 + radius * Math.cos(theta) + '%', top: 50 + radius * Math.sin(theta) + '%',
      width: width + '%', height: height + '%',
      transform: 'translate(-50%, -50%) rotate(' + theta + 'rad)',
    });
  }
});
switchAt(opening, { opacity: 1 }, { opacity: 0 }, flashPeakMs);

const title = field.querySelector('.title');
Object.assign(title.style, { fontFamily: titleFont, fontSize: titleSize + 'px', gap: titleGap + 'px' });
switchAt(title, { color: bloodColor }, { color: inkColor }, flashPeakMs);
Array.from(title.children).forEach((letter, index) => {
  const onsetMs = titleStartMs + index * titleIntervalMs;
  if (titleRevealMs === 0) {
    switchAt(letter, { opacity: 0 }, { opacity: 1 }, onsetMs);
    return;
  }
  letter.animate([
    { opacity: 0, transform: 'translateY(' + titleEntryOffset + 'px)', filter: 'blur(' + titleEntryBlur + 'px)' },
    { opacity: 1, transform: 'translateY(0)', filter: 'blur(0)' },
  ], { delay: onsetMs, duration: titleRevealMs, easing: 'ease-out', fill: 'both' });
});

const flash = field.querySelector('.flash');
flash.style.background = flashColor;
const flashSpanMs = flashRiseMs + flashHoldMs + flashFallMs;

// 正規化した指数曲線をキーフレームにして、時刻を指定した撮影でも同じ見え方にする。
const flashSamples = 48;
const flashFrames = Array.from({ length: flashSamples + 1 }, (_, index) => {
  const progress = index / flashSamples;
  return {
    opacity: Math.expm1(flashAcceleration * progress) / Math.expm1(flashAcceleration),
    offset: flashRiseMs * progress / flashSpanMs,
  };
});
flashFrames.push(
  { opacity: 1, offset: (flashRiseMs + flashHoldMs) / flashSpanMs },
  { opacity: 0, offset: 1, easing: 'linear' },
);
flash.animate(flashFrames, { delay: flashStartMs, duration: flashSpanMs });

// 走査線と画像の明るさをまとめて切り替え、白飛びは切り替えの対象外にする。
picture.animate([
  { filter: 'brightness(1)', offset: 0, easing: 'step-end' },
  { filter: 'brightness(' + flickerBrightness + ')', offset: 0.5, easing: 'step-end' },
  { filter: 'brightness(1)', offset: 1 },
], { duration: flickerIntervalMs * 2, iterations: Infinity });

// 1始まりのカウントを全レイヤーで共有する。最終フレームを足して等間隔にする。
function cycles(element, count, frame) {
  const frames = Array.from({ length: count }, (_, i) => ({ ...frame(i + 1), easing: 'step-end' }));
  element.animate([...frames, frames[0]], { duration: count * noiseCycleMs, iterations: Infinity });
}

for (const line of scratches) {
  const scratch = mark(noise, { left: line.x + 'px', width: line.width + 'px' });
  cycles(scratch, scratchRepeat, n => ({ opacity: Number(line.cycles.includes(n)) }));
}

const diameter = Math.max(...noiseSpots.map(spot => spot.size)) * (1 + noiseSizeJitter);
const width = field.clientWidth;
const height = field.clientHeight;
noiseSpots.forEach(({ size, probability }, i) => {
  const spot = mark(noise, { width: '1px', height: '1px', left: '0' });
  cycles(spot, Math.ceil(MatrixCode.settings.duration / noiseCycleMs), n => {
    const rand = key => MatrixCode.random(noiseSeed, 'spot', i, n, key);
    const x = rand('x') * (width + diameter) - diameter / 2;
    const y = rand('y') * (height + diameter) - diameter / 2;
    const length = size * (1 + (rand('size') * 2 - 1) * noiseSizeJitter);
    return {
      opacity: Number(rand('show') < probability),
      width: length + 'px', height: length * (0.4 + rand('ratio') * 0.55) + 'px',
      transform: 'translate(' + x + 'px,' + y + 'px) translate(-50%,-50%) rotate(' + rand('angle') + 'turn)',
      borderRadius: [0, 1, 2, 3].map(key => 35 + rand(key) * 30 + '%').join(' '),
    };
  });
});

const scenery = field.querySelector('.scenery');
scenery.style.setProperty('--lattice-color', latticeColor);
scenery.style.setProperty('--lattice-width', latticeWidth + 'px');
for (const side of ['left', 'right']) {
  const door = document.createElement('div');
  door.className = 'shoji shoji-' + side;
  scenery.append(door);
  const displacement = side === 'left' ? -doorTravel : doorTravel;
  door.animate([
    { transform: 'translateX(0)' },
    { transform: 'translateX(' + displacement * 0.16 + 'px)', offset: 0.22 },
    { transform: 'translateX(' + displacement * 0.14 + 'px)', offset: 0.32 },
    { transform: 'translateX(' + displacement + 'px)' },
  ], { delay: doorStartMs, duration: doorOpenMs, easing: 'ease-in', fill: 'both' });
  switchAt(door, { opacity: 0.56 }, { opacity: 0.72 }, flashPeakMs);
}
