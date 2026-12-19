const field = document.querySelector(".field");
const motionRules = document.createElement("style");
const svgNamespace = "http://www.w3.org/2000/svg";

const acceleration = "cubic-bezier(0.333333, 0, 0.666667, 0.333333)";
const braking = "cubic-bezier(0.333333, 0.666667, 0.666667, 1)";

function setProperties(element, properties) {
  for (const [name, value] of Object.entries(properties)) {
    element.style.setProperty(name, value);
  }
}

setProperties(document.body, {
  "--scene-width": `${sceneWidth}px`,
  "--scene-height": `${sceneHeight}px`,
  "--background-color": backgroundColor,
  "--back-tea-color": backTeaColor,
  "--front-tea-color": frontTeaColor,
  "--tapioca-color": tapiocaColor,
  "--title-size": `${titleSize}px`,
  "--title-stroke": `${titleStroke}px`,
  "--title-letter-spacing": `${titleLetterSpacing}px`,
  "--title-font": titleFont,
});

function makeWave() {
  const waveCount = Math.ceil(sceneWidth / waveLength) + 2;
  const segmentWidth = waveLength / 4;
  const controlRise = waveAmplitude * Math.PI / 6;
  const quarterLevels = [1, 0, 1, 2];
  const quarterSlopes = [-1, 0, 1, 0];
  const bottom = sceneHeight + 2 * waveAmplitude + teaOverflowDistance + 2;
  const width = waveCount * waveLength;
  let pathData = `M 0 ${waveAmplitude}`;

  // 正弦波の四分の一周期ごとに、端点と接線を合わせた三次ベジェ曲線を結ぶ。
  for (let segment = 0; segment < waveCount * 4; segment += 1) {
    const quarter = segment % 4;
    const nextQuarter = (quarter + 1) % 4;
    const startX = segment * segmentWidth;
    const startY = quarterLevels[quarter] * waveAmplitude;
    const endY = quarterLevels[nextQuarter] * waveAmplitude;
    const firstControlY = startY + quarterSlopes[quarter] * controlRise;
    const secondControlY = endY - quarterSlopes[nextQuarter] * controlRise;
    pathData += ` C ${startX + segmentWidth / 3} ${firstControlY} ${startX + 2 * segmentWidth / 3} ${secondControlY} ${startX + segmentWidth} ${endY}`;
  }

  const svg = document.createElementNS(svgNamespace, "svg");
  const path = document.createElementNS(svgNamespace, "path");
  svg.classList.add("wave");
  svg.setAttribute("width", width);
  svg.setAttribute("height", bottom);
  path.setAttribute("d", `${pathData} V ${bottom} H 0 Z`);
  svg.append(path);
  return svg;
}

const secondRiseDelayMs = teaFirstRiseMs + teaFirstFallMs;
const secondRiseMs = teaAccelerationMs + teaBrakingMs;
const teaRiseMs = secondRiseDelayMs + secondRiseMs;
const firstPeakY = sceneHeight - teaFirstRiseDistance;
const secondStartY = firstPeakY + teaFirstFallDistance;
const finalTeaY = -2 * waveAmplitude - teaOverflowDistance;
const teaDrainDistance = sceneHeight - finalTeaY;
const secondRiseDistance = secondStartY - finalTeaY;
const accelerationDistance = secondRiseDistance * teaAccelerationMs / secondRiseMs;

setProperties(field, {
  "--tea-rise-duration": `${teaRiseMs}ms`,
  "--rise-delay": `${secondRiseDelayMs}ms`,
  "--rise-duration": `${secondRiseMs}ms`,
  "--sink-delay": `${teaRiseMs}ms`,
  "--tea-drain-delay": `${teaDrainStartSeconds}s`,
  "--tea-drain-duration": `${teaDrainDistance / teaDrainSpeed}s`,
  "--tea-drain-distance": `${teaDrainDistance}px`,
  "--wave-period": `${waveLength / waveSpeed}s`,
});

const backWave = makeWave();
const frontWave = backWave.cloneNode(true);
setProperties(backWave, {
  "--wave-from": `${-(backWavePhase + 1) * waveLength}px`,
  "--wave-to": `${-backWavePhase * waveLength}px`,
});
setProperties(frontWave, {
  "--wave-from": `${-frontWavePhase * waveLength}px`,
  "--wave-to": `${-(frontWavePhase + 1) * waveLength}px`,
});
document.querySelector(".tea--back").append(backWave);
document.querySelector(".tea--front").append(frontWave);

// 水玉と泡のマスクを最上部に固定し、波の横移動だけに合わせる。
const waveMask = new XMLSerializer().serializeToString(frontWave);
setProperties(document.querySelector(".liquid-details"), {
  "--wave-mask": `url("data:image/svg+xml,${encodeURIComponent(waveMask.replace("<path ", '<path fill="black" '))}")`,
  "--wave-from": `${-frontWavePhase * waveLength}px`,
  "--wave-to": `${-(frontWavePhase + 1) * waveLength}px`,
  "--mask-start-y": `${finalTeaY}px`,
});

motionRules.textContent = `
  @keyframes tea-rise {
    from {
      translate: 0 ${sceneHeight}px;
      animation-timing-function: ${braking};
    }
    ${100 * teaFirstRiseMs / teaRiseMs}% {
      translate: 0 ${firstPeakY}px;
      animation-timing-function: linear;
    }
    ${100 * secondRiseDelayMs / teaRiseMs}% {
      translate: 0 ${secondStartY}px;
      animation-timing-function: ${acceleration};
    }
    ${100 * (secondRiseDelayMs + teaAccelerationMs) / teaRiseMs}% {
      translate: 0 ${secondStartY - accelerationDistance}px;
      animation-timing-function: ${braking};
    }
    to { translate: 0 ${finalTeaY}px; }
  }
  @keyframes object-rise {
    from {
      translate: 0;
      animation-timing-function: ${acceleration};
    }
    ${100 * teaAccelerationMs / secondRiseMs}% {
      translate: 0 ${-accelerationDistance}px;
      animation-timing-function: ${braking};
    }
    to { translate: 0 ${-secondRiseDistance}px; }
  }
`;
document.head.append(motionRules);

// 始点・終点で指定の横速度になるよう、正規化した二次曲線を使う。
const glideEasing = `cubic-bezier(0.333333, ${2 / (3 * (1 + pearlDriftRatio))}, 0.666667, ${1 - 2 * pearlDriftRatio / (3 * (1 + pearlDriftRatio))})`;
const pearlContainer = document.querySelector(".pearls");
setProperties(pearlContainer, {
  "--glide-easing": glideEasing,
  "--pearl-center-color": `hsl(from ${tapiocaColor} h calc(s * ${pearlCenterSaturationRatio}) calc(l * ${pearlCenterLightnessRatio}))`,
});

for (const { x, y, horizontalSpeed, diameter, edgeBlur, opacity } of pearls) {
  const motion = document.createElement("div");
  const pearl = document.createElement("div");
  const glideDistance = horizontalSpeed * (1 + pearlDriftRatio) / 2 * secondRiseMs / 1000;
  const sinkDistance = sceneHeight + diameter / 2 - y + secondRiseDistance;
  const sinkDuration = sinkDistance / pearlSinkSpeed;
  const driftDistance = horizontalSpeed * pearlDriftRatio * sinkDuration;

  motion.className = "pearl-motion";
  pearl.className = "pearl";
  setProperties(motion, {
    "--start-x": `${x}px`,
    "--start-y": `${y}px`,
    "--diameter": `${diameter}px`,
    "--edge-blur": `${edgeBlur}px`,
    "--pearl-gradient-start": `${diameter * pearlGradientRadiusRatio}px`,
    "--opacity": opacity,
    "--glide-distance": `${glideDistance}px`,
    "--drift-distance": `${driftDistance}px`,
    "--sink-distance": `${sinkDistance}px`,
    "--sink-duration": `${sinkDuration}s`,
  });

  motion.append(pearl);
  pearlContainer.append(motion);
}

const titleAfterRiseY = titleStartY - secondRiseDistance;
// 画面中央を通過して、文字の縁取りまで画面外に出る位置まで沈み続ける。
const titleSinkDistance = sceneHeight + (titleSize + titleStroke) / 2 - titleAfterRiseY;

setProperties(document.querySelector(".title-motion"), {
  "--start-y": `${titleStartY}px`,
  "--sink-distance": `${titleSinkDistance}px`,
  "--sink-duration": `${titleSinkDistance / titleSinkSpeed}s`,
});

// 最初の揺れで最大幅に達し、その時点から指数関数的に減衰する。
const bubbleFirstPeakMs = bubbleSwayPeriodMs / 4;
const longestBubbleRiseMs = Math.max(...bubbles.map(({ y, diameter }) =>
  1000 * (y + diameter / 2 + 1) / bubbleRiseSpeed
));
const bubbleSwayCycles = Math.ceil(longestBubbleRiseMs / bubbleSwayPeriodMs);
const bubbleSwayDurationMs = bubbleSwayCycles * bubbleSwayPeriodMs;
const bubbleSwaySamplesPerCycle = 32;
const bubbleSwaySampleCount = bubbleSwayCycles * bubbleSwaySamplesPerCycle;
const bubbleSwayKeyframes = [];

for (let index = 0; index <= bubbleSwaySampleCount; index += 1) {
  const elapsedMs = index * bubbleSwayPeriodMs / bubbleSwaySamplesPerCycle;
  const decaySeconds = Math.max(0, elapsedMs - bubbleFirstPeakMs) / 1000;
  const envelope = Math.exp(-bubbleSwayDecayRate * decaySeconds);
  const phase = 2 * Math.PI * index / bubbleSwaySamplesPerCycle;
  const displacementRatio = envelope * Math.sin(phase);
  const offset = 100 * index / bubbleSwaySampleCount;
  bubbleSwayKeyframes.push(`${offset}% { translate: calc(var(--bubble-sway) * ${displacementRatio.toFixed(8)}) 0; }`);
}

motionRules.textContent += `@keyframes bubble-sway { ${bubbleSwayKeyframes.join("\n")} }`;

const bubbleContainer = document.querySelector(".bubbles");
setProperties(bubbleContainer, {
  "--bubble-color": bubbleColor,
  "--bubble-fade-in": `${bubbleFadeInMs}ms`,
  "--bubble-sway-duration": `${bubbleSwayDurationMs}ms`,
});
setProperties(pearlContainer, {
  "--pearl-shine-color": pearlShineColor,
  "--pearl-shine-opacity": pearlShineOpacity,
});

for (const { x, y, diameter, delayMs, swayDirection } of bubbles) {
  const bubble = document.createElement("div");
  const riseDistance = y + diameter / 2 + 1;
  bubble.className = "bubble";
  setProperties(bubble, {
    "--bubble-x": `${x}px`,
    "--bubble-y": `${y}px`,
    "--bubble-diameter": `${diameter}px`,
    "--bubble-delay": `${secondRiseDelayMs + delayMs}ms`,
    "--bubble-rise-distance": `${-riseDistance}px`,
    "--bubble-duration": `${riseDistance / bubbleRiseSpeed}s`,
    "--bubble-sway": `${bubbleSwayAmplitude * swayDirection}px`,
  });
  bubbleContainer.append(bubble);
}


// 撮影ごとに水玉の配置が変わらないよう固定シードで生成する。
let dotRandomState = dotSeed >>> 0;
function dotRandom() {
  dotRandomState = (Math.imul(1664525, dotRandomState) + 1013904223) >>> 0;
  return dotRandomState / 4294967296;
}

const dotContainer = document.querySelector(".dots");
const dotTravelDistance = sceneHeight + dotMaxDiameter;
const dotTravelMs = 1000 * dotTravelDistance / dotRiseSpeed;
const dotCount = dots.length;
const dotSizeValues = dots.map(({ sizeValue }) => sizeValue);
const dotMinSizeValue = Math.min(...dotSizeValues);
const dotMaxSizeValue = Math.max(...dotSizeValues);
const dotSizeValueRange = dotMaxSizeValue - dotMinSizeValue;
setProperties(dotContainer, {
  "--dot-color": `hsl(from ${frontTeaColor} h calc(s + ${100 * dotSaturationDelta}) calc(l + ${100 * dotLightnessDelta}))`,
  "--dot-opacity": dotOpacity,
  "--dot-travel": `${-dotTravelDistance}px`,
  "--dot-duration": `${dotTravelMs}ms`,
});

for (let index = 0; index < dotCount; index += 1) {
  const dot = document.createElement("div");
  const { sizeValue, visible } = dots[index];
  const sizeRatio = dotSizeValueRange === 0 ? 0 : (sizeValue - dotMinSizeValue) / dotSizeValueRange;
  const diameter = dotMinDiameter + sizeRatio * (dotMaxDiameter - dotMinDiameter);
  dot.className = "dot";
  dot.hidden = !visible;
  setProperties(dot, {
    "--dot-x": `${dotRandom() * sceneWidth}px`,
    "--dot-y": `${sceneHeight + dotMaxDiameter / 2}px`,
    "--dot-diameter": `${diameter}px`,
    "--dot-delay": `${-index * dotTravelMs / dotCount}ms`,
  });
  dotContainer.append(dot);
}
