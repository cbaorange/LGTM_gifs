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
for (const {fill, y, height, travel} of waves) {
  const span = Math.abs(travel);
  let d = 'M' + (-span) + ' ' + y;
  for (let x = -span; x < 990 + span; x += span) {
    d += 'q' + span/4 + ' ' + (-2*height) + ' ' + span/2 + ' 0t' + span/2 + ' 0';
  }
  const wave = draw('path', {fill, d:d + 'V330H-990Z'});
  loop(wave, [{transform:'translateX(0)'}, {transform:'translateX('+travel+'px)'}]);
}
beads.forEach(({x,y,r}, i) => {
  const bead = draw('circle', {cx:x,cy:y,r,fill:foam});
  loop(bead, [
    {opacity:0, transform:'translateY(0)'},
    {opacity:foamOpacity},
    {opacity:0, transform:'translateY(-'+drift+'px)'}
  ], -cycleMs*i/beads.length);
});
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
