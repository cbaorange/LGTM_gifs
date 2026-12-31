const svg = document.querySelector('svg');
function draw(tag, attrs = {}, parent = svg) {
  const el = document.createElementNS(svg.namespaceURI, tag);
  for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
  parent.append(el);
  return el;
}
function loop(el, frames, delay = 0, duration = cycleMs) {
  el.animate(frames, { duration, delay, iterations: Infinity, fill: 'both', easing: 'linear' });
}
function dawn(el, from, to) {
  loop(el, [
    { ...from, offset: 0, easing: 'ease-in-out' },
    { ...to, offset: riseEnd },
    { ...to, offset: fadeStart, easing: 'ease-in-out' },
    { ...from, offset: 1 }
  ]);
}
draw('rect', { width: 990, height: 300, fill: night });
dawn(draw('rect', { width: 990, height: 300, fill: morning }), { opacity: 0 }, { opacity: 1 });
const sun = draw('g');
const lift = 300 + radius - sunY;
dawn(sun, { transform: 'translateY(' + lift + 'px)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 });
draw('circle', { cx: sunX, cy: sunY, r: radius, fill: sunlight }, sun);
for (const {r, alpha} of halos) {
  const ring = draw('circle', {cx: sunX, cy: sunY, r, fill: glow, opacity: alpha}, sun);
  sun.insertBefore(ring, sun.lastElementChild.previousElementSibling);
}
let state = seed;
function random() {
  state = state * 16807 % 2147483647;
  return state / 2147483647;
}
const stars = draw('g', {fill: starColor, opacity: starOpacity});
for (let i = 0; i < starCount; i++) {
  const x = random() * 990;
  const y = random() * 270;
  if (x > 255 && x < 735 && y > 72) continue;
  const star = i % 6 ? draw('circle', {cx:x, cy:y, r:starSize * (1 + random() * 1.6)}, stars)
    : draw('path', {transform:'translate('+x+' '+y+')', d:'M0 -10Q1 -1 7 0Q1 1 0 10Q-1 1 -7 0Q-1 -1 0 -10'}, stars);
  loop(star, [{opacity:0.16}, {opacity:1}, {opacity:0.16}], -random()*cycleMs, cycleMs/2);
}
for (const layer of mountains) draw('path', layer);
const title = draw('g', {
  transform: 'translate(495 150) scale(' + scale + ')',
  fill: 'none', stroke: ink, 'stroke-width': weight
});
const glyphs = [
  'M-205 -46V46H-144',
  'M-38 -32A47 47 0 1 0 -39 34V5H-75',
  'M4 -46H81M42.5 -46V46',
  'M120 46V-46L162 32L204 -46V46'
];
glyphs.forEach((d, i) => {
  const glyph = draw('path', {d}, title);
  loop(glyph, [
    {transform:'translateY(14px)', opacity:0, easing:'ease-out'},
    {transform:'translateY(-3px)', opacity:1, offset:0.1},
    {transform:'translateY(0)', opacity:1, offset:0.16},
    {opacity:1, offset:fadeStart - i * staggerMs / cycleMs},
    {opacity:0, offset:1 - i * staggerMs / cycleMs}, {opacity:0, offset:1}
  ], i * staggerMs);
});
