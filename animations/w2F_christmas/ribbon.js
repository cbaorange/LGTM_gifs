Christmas.drawRibbon = function (svg, settings, periodMs) {
  const {
    halfWidth, top, rise, thickness, endTaper, faceProfile, foldOffset, foldDrop, foldShade,
    tailLength, tailWidthRatio, tailAngle, notchDepth, trimWidth, trimInset, stitchGap,
    titleSize, titleSpacing, dashedTrim, sheenOpacity,
  } = settings;
  const setPath = (selector, path) => svg.querySelector(selector).setAttribute('d', path);
  const topEnd = top + endTaper / 2;
  const bottom = top + thickness;
  const bottomEnd = bottom - endTaper / 2;
  const outline = (y, taper = 0, direction = 1) => {
    const x = halfWidth * direction;
    const centerY = y - rise;
    const endY = y + taper;
    if (faceProfile === 2) {
      return `L ${-x * .64} ${centerY} H ${x * .64} L ${x} ${endY}`;
    }
    if (faceProfile === 1) {
      return `C ${-x * .84} ${endY} ${-x * .56} ${centerY} ${-x * .22} ${centerY}
        H ${x * .22} C ${x * .56} ${centerY} ${x * .84} ${endY} ${x} ${endY}`;
    }
    return `Q 0 ${2 * centerY - endY} ${x} ${endY}`;
  };
  const contour = (y, taper) => `M ${-halfWidth} ${y + taper} ${outline(y, taper)}`;
  setPath('#face-outline', `${contour(top, endTaper / 2)} V ${bottomEnd} ${outline(bottom, -endTaper / 2, -1)} Z`);
  setPath('.face-trim', [contour(top + trimInset, endTaper / 2), contour(bottom - trimInset, -endTaper / 2)].join(' '));
  if (stitchGap) {
    const inset = trimInset + stitchGap;
    setPath('.secondary-trim', [contour(top + inset, endTaper / 2), contour(bottom - inset, -endTaper / 2)].join(' '));
  }
  if (faceProfile === 2) {
    const facetY = top + thickness * .46;
    setPath('.ribbon-facet', `${contour(top, endTaper / 2)} V ${facetY} ${outline(facetY, 0, -1)} Z`);
  }

  const tailWidth = thickness * tailWidthRatio;
  const tailX = halfWidth - foldOffset;
  const tailY = bottomEnd + foldDrop - tailWidth / 2;
  const angle = tailAngle * Math.PI / 180;
  const forwardX = Math.cos(angle);
  const forwardY = Math.sin(angle);
  const point = (distance, side) =>
    `${tailX + forwardX * distance - forwardY * side} ${tailY + forwardY * distance + forwardX * side}`;
  const edge = tailWidth / 2;
  setPath('.tail',
    `M ${point(0, -edge)} L ${point(tailLength, -edge)} L ${point(tailLength - notchDepth, 0)} L ${point(tailLength, edge)} L ${point(0, edge)} Z`);
  setPath('.tail-trim', [-edge + trimInset, edge - trimInset]
    .map(side => `M ${point(0, side)} L ${point(tailLength - trimInset * notchDepth / edge, side)}`).join(' '));

  const fold = `M ${halfWidth} ${topEnd + trimInset}
    Q ${halfWidth + 8} ${bottomEnd - 75} ${halfWidth} ${bottomEnd}
    Q ${halfWidth - 8} ${bottomEnd + 21} ${point(0, edge)}
    L ${point(0, -edge)} Z`;
  setPath('.fold', fold);
  svg.classList.toggle('has-stitch', Boolean(dashedTrim));
  svg.style.setProperty('--fold-shade', foldShade);
  svg.style.setProperty('--trim-width', trimWidth);
  svg.style.setProperty('--title-size', `${titleSize}px`);
  svg.style.setProperty('--title-spacing', `${titleSpacing}px`);
  svg.style.setProperty('--ornament-period', `${periodMs}ms`);
  svg.style.setProperty('--sheen-opacity', sheenOpacity);

  const center = svg.viewBox.baseVal.height / 2;
  const titleCurve = (faceProfile === 0 ? rise / 2 : 0);
  const titleHalfWidth = halfWidth * .9;
  const baseline = center + titleSize * .32;
  setPath('#letter-arc', `M ${-titleHalfWidth} ${baseline + titleCurve}
    Q 0 ${baseline - titleCurve} ${titleHalfWidth} ${baseline + titleCurve}`);
};
