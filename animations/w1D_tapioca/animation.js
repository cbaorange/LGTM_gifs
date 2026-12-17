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
  "--disk": diskColor,
  "--ink": inkColor,
  "--outline": outlineColor,
  "--tea": teaColor,
  "--straw": strawColor,
  "--pearl": pearlColor,
  "--title-font": titleFont,
  "--title-size": `${titleSize}px`,
  "--title-delay": `${titleDelayMs}ms`,
  "--title-enter": `${titleEnterMs}ms`,
  "--cup-width": `${cupWidth}px`,
  "--cup-height": `${cupHeight}px`,
  "--cup-enter-distance": `${cupEnterDistance}px`,
  "--cup-enter": `${cupEnterMs}ms`,
  "--pearl-hop-height": `${-pearlHopHeight}px`,
  "--pearl-hop-duration": `${pearlHopIntervalMs}ms`,
});

const cupContainer = document.querySelector(".cups");
for (const { x, y, angle, delayMs } of cups) {
  const cup = document.createElement("div");
  cup.className = "cup";
  cup.innerHTML = '<div class="straw"></div><div class="glass"></div><div class="lid"></div>';
  setProperties(cup, {
    "--cup-x": `${x}px`,
    "--cup-y": `${y}px`,
    "--cup-angle": `${angle}deg`,
    "--cup-delay": `${delayMs}ms`,
  });
  const glass = cup.querySelector(".glass");

  for (const pearl of pearls) {
    const dot = document.createElement("div");
    dot.className = "pearl";
    setProperties(dot, {
      "--pearl-x": `${pearl.x * cupWidth}px`,
      "--pearl-y": `${pearl.y * cupHeight}px`,
      "--pearl-diameter": `${pearl.diameter}px`,
      "--pearl-delay": `${delayMs + cupEnterMs / 2 + pearl.delayMs}ms`,
    });
    glass.append(dot);
  }
  cupContainer.append(cup);
}

const pearlMotion = document.createElement("style");
const pearlHopFraction = pearlHopMs / pearlHopIntervalMs;
pearlMotion.textContent = `
  @keyframes pearl-hop {
    from, ${100 * pearlHopFraction}%, to { transform: none; }
    ${43 * pearlHopFraction}% { transform: translateY(var(--pearl-hop-height)) scale(.9, 1.1); }
    ${75 * pearlHopFraction}% { transform: scale(1.12, .86); }
  }
`;
document.head.append(pearlMotion);
