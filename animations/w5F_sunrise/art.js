// 足元を原点とし、拡大しても細部がずれないように一体で配置する。
function place(parent, {x, y, size, angle}) {
  return draw('g', {transform: `translate(${x} ${y}) rotate(${angle}) scale(${size})`}, parent);
}
function shape(group, fill, d) {
  draw('path', {d, fill}, group);
}
function oval(group, fill, cx, cy, rx, ry = rx) {
  draw('ellipse', {cx, cy, rx, ry, fill}, group);
}

function drawHawk(g) {
  shape(g, hood, 'M-54 -4Q-61 -87 0 -87Q57 -87 54 -4Z');
  oval(g, breast, 0,-21,40,29);
  shape(g, wing, 'M-38 -48Q-60 -42 -56 -1L-38 -6Q-26 -35 -38 -48 M39 -43Q54 -49 57 -2L34 -5Z');
  shape(g, cheek, 'M0 -60Q-18 -72 -40 -69L-30 -62C-48 -41 -19 -28 0 -35C20 -28 48 -41 30 -62L40 -69Q18 -72 0 -60Z');
  shape(g, eye, 'M-26 -54Q-19 -47 -11 -54Q-17 -40 -26 -54 M11 -54Q19 -47 26 -54Q18 -40 11 -54');
  shape(g, beak, 'M-10 -47Q0 -58 10 -47Q10 -39 -1 -34Q-2 -41 -10 -47');
  shape(g, wing, 'M-2 -39L6 -40L-1 -34Z');
  oval(g, fleck,-25,-44,5,2);
  oval(g, fleck,25,-44,5,2);
  shape(g, fleck, 'M-16 -27L-10 -24L-4 -27Q-10 -16 -16 -27 M4 -27L10 -24L16 -27Q10 -16 4 -27');
}
function drawEggplant(g) {
  oval(g, fruit,0,-32,45,35);
  shape(g, calyx, 'M-6 -65Q0 -73 -7 -81L3 -85Q9 -79 6 -67Q23 -65 34 -51L18 -54L13 -44L1 -56L-14 -46L-13 -56L-34 -52Q-23 -65 -6 -65');
  shape(g, gleam, 'M-38 -25Q-40 -40 -28 -45Q-21 -45 -24 -40Q-31 -34 -32 -26Q-34 -21 -38 -25');
  oval(g, gleam,-32,-17,2.5);
}
