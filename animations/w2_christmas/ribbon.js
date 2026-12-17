Christmas.drawRibbon = function (svg, settings) {
  const {
    halfWidth, top, rise, thickness, foldOffset, foldDrop, foldShade,
    tailLength, tailWidthRatio, tailAngle, notchDepth, trimWidth, trimInset,
    titleSize, titleSpacing, titleBaseline, goldSplitY, goldSplitRise,
  } = settings;
  const setPath = (selector, path) => svg.querySelector(selector).setAttribute('d', path);
  const bottom = top + thickness;
  // 二次ベジェ曲線の頂点は帯の中央。
  const arch = (y, direction = 1) =>
    `Q 0 ${y - 2 * rise} ${direction * halfWidth} ${y}`;
  setPath('.ribbon-face', `M ${-halfWidth} ${top} ${arch(top)} V ${bottom} ${arch(bottom, -1)} Z`);
  setPath('.face-trim', [top + trimInset, bottom - trimInset]
    .map(y => `M ${-halfWidth} ${y} ${arch(y)}`).join(' '));

  const tailWidth = thickness * tailWidthRatio;
  const tailX = halfWidth - foldOffset;
  const tailY = bottom + foldDrop - tailWidth / 2;
  const angle = tailAngle * Math.PI / 180;
  const forwardX = Math.cos(angle);
  const forwardY = Math.sin(angle);
  // 尾の進行方向と、その直角方向を基準に頂点を置く。
  const point = (distance, side) =>
    `${tailX + forwardX * distance - forwardY * side} ${tailY + forwardY * distance + forwardX * side}`;
  const edge = tailWidth / 2;
  setPath('.tail',
    `M ${point(0, -edge)} L ${point(tailLength, -edge)} L ${point(tailLength - notchDepth, 0)} L ${point(tailLength, edge)} L ${point(0, edge)} Z`);
  setPath('.tail-trim', [-edge + trimInset, edge - trimInset]
    .map(side => `M ${point(0, side)} L ${point(tailLength - trimInset * notchDepth / edge, side)}`).join(' '));

  const fold = `M ${halfWidth} ${top + trimInset}
    Q ${halfWidth + 8} ${bottom - 75} ${halfWidth} ${bottom}
    Q ${halfWidth - 8} ${bottom + 21} ${point(0, edge)}
    L ${point(0, -edge)} Z`;
  setPath('.fold', fold);
  svg.style.setProperty('--fold-shade', foldShade);
  svg.style.setProperty('--trim-width', trimWidth);
  svg.style.setProperty('--title-size', `${titleSize}px`);
  svg.style.setProperty('--title-spacing', `${titleSpacing}px`);

  const baseline = top + titleBaseline;
  setPath('#title-arc', `M ${-halfWidth} ${baseline} ${arch(baseline)}`);
  setPath('#gold-boundary path', `M -990 ${goldSplitY + goldSplitRise / 2}
    L 990 ${goldSplitY - goldSplitRise / 2} V 600 H -990 Z`);
};
