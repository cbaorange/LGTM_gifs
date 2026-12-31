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
  oval(g, beak, -13,-4,10,4);
  oval(g, beak, 13,-4,10,4);
  shape(g, hood, 'M0 -92C28 -92 43 -70 45 -40Q50 -3 0 -5Q-50 -3 -45 -40C-43 -70 -28 -92 0 -92Z');
  oval(g, breast, 0,-33,33,28);
  shape(g, wing, 'M-35 -56Q-55 -45 -43 -14Q-25 -18 -27 -48Z M35 -56Q55 -45 43 -14Q25 -18 27 -48Z');
  shape(g, cheek, 'M0 -67Q-12 -76 -31 -76L-24 -69C-44 -56 -28 -36 0 -38C28 -36 44 -56 24 -69L31 -76Q12 -76 0 -67Z');
  for (const x of [-16,16]) {
    oval(g, eye, x,-58,5,6);
    oval(g, cheek, x-1,-60,1.5);
  }
  shape(g, beak, 'M-9 -51Q0 -63 9 -51Q7 -43 0 -40Q-8 -45 -9 -51');
  shape(g, wing, 'M-4 -46Q0 -43 5 -48Q4 -42 0 -40Z');
  shape(g, fleck, 'M-17 -32L-8 -29L-4 -32Q-8 -19 -17 -32 M4 -32L9 -29L17 -32Q9 -19 4 -32 M-6 -21L0 -19L6 -21Q0 -10 -6 -21');
}
function drawEggplant(g) {
  shape(g, fruit, 'M-19 -53C-3 -59 -2 -79 13 -78C38 -76 38 -36 21 -15C4 7 -32 6 -36 -18Q-40 -42 -19 -53Z');
  shape(g, calyx, 'M6 -74Q12 -81 13 -89L21 -87L18 -78Q33 -77 36 -61L24 -65L20 -54L12 -66L-3 -64Z');
  shape(g, gleam, 'M-28 -27Q-29 -40 -15 -46Q-10 -47 -12 -42Q-20 -36 -22 -26Q-25 -21 -28 -27');
  oval(g, gleam, -24,-17,2.6);
}
