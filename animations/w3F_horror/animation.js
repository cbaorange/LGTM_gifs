const field = document.querySelector('.field');
const picture = field.querySelector('.picture');
const opening = field.querySelector('.opening');
const noise = field.querySelector('.noise');
const flashPeakMs = flashStartMs + flashRiseMs;

for (const [name, value] of Object.entries({
  '--dark': darkColor,
  '--paper': paperColor,
  '--ink': inkColor,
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
for (const [name, value] of Object.entries({
  '--seal-paper': sealPaper,
  '--seal-burn': sealBurn,
  '--seal-ink': sealInk,
  '--seal-stamp': sealStamp,
})) {
  scenery.style.setProperty(name, value);
}

for (const [index, seal] of seals.entries()) {
  const talisman = document.createElement('div');
  talisman.className = 'talisman';
  talisman.style.width = seal.width + 'px';
  const distanceX = seal.endX - seal.x;
  const distanceY = seal.endY - seal.y;
  const entry = index < 4 ? -250 : 250;
  const settleAngle = seal.angle * 0.25;
  talisman.style.translate = '-50% -50%';
  talisman.style.left = seal.x + 'px';
  talisman.style.top = seal.y + 'px';
  scenery.append(talisman);
  const landingDelay = sealStartMs + index * sealIntervalMs;
  const holdMs = sealBreakMs - landingDelay - sealLandingMs;
  const spanMs = sealLandingMs + holdMs + sealScatterMs;
  const landed = 'translateY(0) rotate(' + settleAngle + 'deg)';
  const torn = 'translate(' + distanceX + 'px, ' + distanceY + 'px) rotate(' + seal.angle + 'deg)';
  talisman.animate([
    { opacity: 0, transform: 'translateY(' + entry + 'px)', easing: 'ease-out' },
    { opacity: seal.opacity, transform: landed, offset: sealLandingMs / spanMs },
    { opacity: seal.opacity, transform: landed, offset: (sealLandingMs + holdMs) / spanMs, easing: 'ease-out' },
    { opacity: seal.opacity, transform: torn },
  ], { delay: landingDelay, duration: spanMs, fill: 'both' });
}
