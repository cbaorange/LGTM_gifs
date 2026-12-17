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
  "--halo": haloColor,
  "--glass": glassColor,
  "--ink": inkColor,
  "--tea": teaColor,
  "--back-tea": backTeaColor,
  "--syrup": syrupColor,
  "--pearl": pearlColor,
  "--title-color": titleColor,
  "--title-outline": titleOutlineColor,
  "--title-shadow": titleShadowColor,
  "--title-font": titleFont,
  "--title-size": `${titleSize}px`,
  "--title-stroke": `${titleStroke}px`,
  "--title-delay": `${titleDelayMs}ms`,
  "--title-enter": `${titleEnterMs}ms`,
  "--glass-width": `${glassWidth}px`,
  "--glass-height": `${glassHeight}px`,
  "--glass-top": `${glassTop}px`,
  "--straw-width": `${strawWidth}px`,
  "--straw-height": `${strawHeight}px`,
  "--straw-x": `${strawX}px`,
  "--straw-angle": `${strawAngle}deg`,
  "--tea-delay": `${teaDelayMs}ms`,
  "--tea-pour": `${teaPourMs}ms`,
  "--front-wave": `${frontWaveMs}ms`,
  "--back-wave": `${backWaveMs}ms`,
  "--pearl-enter": `${pearlEnterMs}ms`,
  "--pearl-drift": `${pearlDriftMs}ms`,
  "--pearl-drift-y": `${-pearlDriftY}px`,
  "--pearl-drift-x": `${pearlDriftX}px`,
});

const container = document.querySelector(".pearls");
for (const { x, y, diameter, delayMs } of pearls) {
  const pearl = document.createElement("div");
  pearl.className = "pearl";
  setProperties(pearl, {
    "--x": `${x}px`,
    "--y": `${y}px`,
    "--diameter": `${diameter}px`,
    "--enter-y": `${glassHeight - y + diameter}px`,
    "--entry-delay": `${delayMs}ms`,
    "--drift-delay": `${delayMs + pearlEnterMs}ms`,
  });
  container.append(pearl);
}
