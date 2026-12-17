const field = document.querySelector(".field");

function setProperties(element, properties) {
  for (const [name, value] of Object.entries(properties)) {
    element.style.setProperty(name, value);
  }
}

setProperties(field, {
  "--scene-width": `${sceneWidth}px`,
  "--scene-height": `${sceneHeight}px`,
  "--background": backgroundColor,
  "--background-dot": backgroundDotColor,
  "--dot-gap": `${dotGap}px`,
  "--label-color": labelColor,
  "--label-shadow": labelShadowColor,
  "--label-width": `${labelWidth}px`,
  "--label-height": `${labelHeight}px`,
  "--label-outline": `${labelOutline}px`,
  "--label-delay": `${labelDelayMs}ms`,
  "--label-enter": `${labelEnterMs}ms`,
  "--ink": inkColor,
  "--title-font": titleFont,
  "--title-size": `${titleSize}px`,
  "--pearl": pearlColor,
  "--shine": shineColor,
  "--hop-height": `${-pearlHopHeight}px`,
  "--pearl-enter": `${pearlEnterMs}ms`,
  "--pearl-float": `${pearlFloatMs}ms`,
});

const container = document.querySelector(".pearls");
for (const { x, y, diameter, direction, delayMs } of pearls) {
  const pearl = document.createElement("div");
  pearl.className = "pearl";
  setProperties(pearl, {
    "--x": `${x}px`,
    "--y": `${y}px`,
    "--diameter": `${diameter}px`,
    "--enter-x": `${-direction * pearlEnterDistance}px`,
    "--enter-angle": `${-direction * pearlEnterDistance * 360 / (Math.PI * diameter)}deg`,
    "--entry-delay": `${delayMs}ms`,
    "--float-delay": `${delayMs + pearlEnterMs}ms`,
  });
  container.append(pearl);
}
