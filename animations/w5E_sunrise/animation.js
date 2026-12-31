const svg = document.querySelector('svg');
function draw(tag, attrs = {}, parent = svg) {
  const el = document.createElementNS(svg.namespaceURI, tag);
  for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
  parent.append(el);
  return el;
}

const cycleMs = riseMs + holdMs + fadeMs;
const peak = riseMs / cycleMs;
const fade = (riseMs + holdMs) / cycleMs;
const {width, height} = svg.viewBox.baseVal;

function animate(el, frames) {
  el.animate(frames, { duration: cycleMs, iterations: Infinity });
}
function light(el, dark, bright) {
  animate(el, [
    {opacity: dark}, {opacity: bright, offset: peak},
    {opacity: bright, offset: fade}, {opacity: dark}
  ]);
}

// 空と雲の色相を毎フレーム同じ継承色から取る。
draw('rect', {width, height, fill: 'currentColor'});
animate(svg, [
  {color: night}, {color: morning, offset: peak},
  {color: morning, offset: fade}, {color: night}
]);

const rising = draw('g');
const title = draw('g', {
  transform: 'translate(495 150) scale(' + scale + ')',
  fill: 'none', stroke: ink, 'stroke-width': weight
}, rising);
const initialInk = `hsl(from ${ink} h calc(s * ${initialInkSaturation}) calc(l * ${initialInkLightness}))`;
animate(title, [
  {stroke: initialInk}, {stroke: ink, offset: peak}, {stroke: ink}
]);
const glyphs = [
  'M-205 -46V46H-144',
  'M-38 -32A47 47 0 1 0 -39 34V5H-75',
  'M4 -46H81M42.5 -46V46',
  'M120 46V-46L162 32L204 -46V46'
];
for (const d of glyphs) draw('path', {d}, title);

// 文字の上端を山の裾に隠し、4文字を一緒に上げる。
const startY = height / 2 + (weight / 2 - title.getBBox().y) * scale;
animate(rising, [
  {transform: 'translateY('+startY+'px)', easing: 'cubic-bezier(0.25,0.42,0.58,1)', opacity: 1},
  {transform: 'translateY(0)', opacity: 1, offset: peak},
  {transform: 'translateY(0)', opacity: 1, offset: fade},
  {transform: 'translateY(0)', opacity: 0}
]);

// 文字の手前を流れる雲を、夜に戻る間にフェードアウトする。
const mist = `hsl(from currentColor h calc(min(100, s * ${mistSaturationRatio}) * ${mistSaturationScale}) calc(l * ${mistLightnessRatio}))`;
const clouds = draw('g', {fill: 'none', stroke: mist, 'stroke-width': thickness});
for (const {d, dx} of banks) {
  const bank = draw('path', {d}, clouds);
  animate(bank, [{transform: 'translateX(0)'}, {transform: 'translateX('+dx+'px)'}]);
}
animate(clouds, [{opacity: 1}, {opacity: 1, offset: fade}, {opacity: 0}]);

function landscapeColor(base) {
  return `hsl(from ${base} ${landscapeHue} calc(s * ${landscapeSaturation}) l)`;
}

// 雪の境界で青い塗りを止め、二色を合わせてから一度だけ稜線を描く。
const mountainPaint = draw('pattern', {
  id: 'mountain-paint', patternUnits: 'userSpaceOnUse', width, height
}, draw('defs'));
draw('rect', {width, height, fill: snowColor}, mountainPaint);
draw('path', {d: bareSlope, fill: landscapeColor(mountainBase)}, mountainPaint);
const ground = draw('g');
draw('path', {d: mountainOutline, fill: 'url(#mountain-paint)'}, ground);
for (const {base, d} of forests) {
  draw('path', {fill: landscapeColor(base), d}, ground);
}
drawHawk(place(ground, hawk));
const rim = drawEggplant(place(ground, eggplant));
const dusk = ground.cloneNode(true);
// 反射帯そのものの色を変え、夜も朝も外周を一度だけ描く。
const rimColor = `color-mix(in srgb, ${gleam} ${gleamOpacity * 100}%, ${fruit})`;
animate(rim, [
  {fill: fruit}, {fill: rimColor, offset: peak},
  {fill: rimColor, offset: fade}, {fill: fruit}
]);
for (const layer of dusk.querySelectorAll('[fill]')) layer.setAttribute('fill', night);
svg.append(dusk);
light(dusk, shade, 0);
