// 足元を原点とし、拡大しても細部がずれないように一体で配置する。
function place(parent, {x, y, size, angle}) {
  return draw('g', {transform: `translate(${x} ${y}) rotate(${angle}) scale(${size})`}, parent);
}
function shape(group, fill, d) {
  draw('path', {d, fill}, group);
}

function drawHawk(g) {
  shape(g, beak, hawkBill);
  // 頭から胴までひと続きの輪郭にして、首の内側で色を分ける。
  const outline = draw('clipPath', {id: 'hawk-outline'}, draw('defs'));
  draw('path', {d: hawkOutline}, outline);
  const bird = draw('g', {'clip-path': 'url(#hawk-outline)'}, g);
  draw('rect', {x: -width, y: -height, width: 2 * width, height: 2 * height, fill: bodyColor}, bird);
  shape(bird, cheek, 'M-80 -100H-12C-26 -77 -20 -48 -58 -45H-80Z');
  draw('circle', {cx: hawkEye.x, cy: hawkEye.y, r: hawkEye.radius, fill: eye}, bird);
}

function drawEggplant(g) {
  // 反射面を下に敷き、紫の塗りは反射帯の内側で止める。
  const outline = draw('clipPath', {id: 'fruit-outline'}, draw('defs'));
  draw('path', {d: fruitOutline}, outline);
  const skin = draw('g', {'clip-path': 'url(#fruit-outline)'}, g);
  const rim = draw('rect', {x: -width, y: -height, width: 2 * width, height: 2 * height, fill: fruit}, skin);
  shape(skin, fruit, fruitInterior);
  shape(g, calyx, 'M-4 -71L-10 -81L-2 -85L4 -73Q17 -70 21 -56L9 -61L0 -53L-7 -62L-20 -57Q-15 -69 -4 -71');
  return rim;
}
