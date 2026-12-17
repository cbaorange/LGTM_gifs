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
  "--title-font": titleFont,
});

function makeWave() {
  const waveCount = Math.ceil(sceneWidth / waveLength) + 2;
  const segmentWidth = waveLength / 4;
  const controlRise = waveAmplitude * Math.PI / 6;
  const quarterLevels = [1, 0, 1, 2];
  const quarterSlopes = [-1, 0, 1, 0];
  const bottom = sceneHeight + 2 * waveAmplitude + 2;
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

const teaRiseMs = teaAccelerationMs + teaCruiseMs + teaBrakingMs;
const teaDistance = sceneHeight + 2 * waveAmplitude;
const teaSpeed = teaDistance / (teaAccelerationMs / 2 + teaCruiseMs + teaBrakingMs / 2);
const teaAfterAcceleration = sceneHeight - teaSpeed * teaAccelerationMs / 2;
const teaAfterCruise = teaAfterAcceleration - teaSpeed * teaCruiseMs;

setProperties(field, {
  "--tea-rise-duration": `${teaRiseMs}ms`,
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

function riseKeyframes(name, cruiseMs, brakingMs) {
  return `
    @keyframes ${name} {
      from { translate: 0; animation-timing-function: linear; }
      ${100 * cruiseMs / (cruiseMs + brakingMs)}% {
        translate: 0 var(--cruise-distance);
        animation-timing-function: ${braking};
      }
      to { translate: 0 var(--rise-distance); }
    }
  `;
}

motionRules.textContent = `
  @keyframes tea-rise {
    from {
      translate: 0 ${sceneHeight}px;
      animation-timing-function: ${acceleration};
    }
    ${100 * teaAccelerationMs / teaRiseMs}% {
      translate: 0 ${teaAfterAcceleration}px;
      animation-timing-function: linear;
    }
    ${100 * (teaAccelerationMs + teaCruiseMs) / teaRiseMs}% {
      translate: 0 ${teaAfterCruise}px;
      animation-timing-function: ${braking};
    }
    to { translate: 0 ${-2 * waveAmplitude}px; }
  }
  ${riseKeyframes("pearl-rise", pearlCruiseMs, pearlBrakingMs)}
  ${riseKeyframes("title-rise", titleCruiseMs, titleBrakingMs)}
`;
document.head.append(motionRules);

const pearlRiseMs = pearlCruiseMs + pearlBrakingMs;
const pearlRiseDistance = pearlRiseSpeed * (pearlCruiseMs + pearlBrakingMs / 2) / 1000;
// 始点・終点で指定の横速度になるよう、正規化した二次曲線を使う。
const glideEasing = `cubic-bezier(0.333333, ${2 / (3 * (1 + pearlDriftRatio))}, 0.666667, ${1 - 2 * pearlDriftRatio / (3 * (1 + pearlDriftRatio))})`;
const pearlContainer = document.querySelector(".pearls");

setProperties(pearlContainer, {
  "--rise-delay": `${pearlDelayMs}ms`,
  "--rise-duration": `${pearlRiseMs}ms`,
  "--cruise-distance": `${-pearlRiseSpeed * pearlCruiseMs / 1000}px`,
  "--rise-distance": `${-pearlRiseDistance}px`,
  "--sink-delay": `${pearlDelayMs + pearlRiseMs}ms`,
  "--glide-easing": glideEasing,
});

for (const { x, y, horizontalSpeed, diameter, edgeBlur, opacity } of pearls) {
  const motion = document.createElement("div");
  const pearl = document.createElement("div");
  const glideDistance = horizontalSpeed * (1 + pearlDriftRatio) / 2 * pearlRiseMs / 1000;
  const sinkDistance = sceneHeight + diameter / 2 - y + pearlRiseDistance;
  const sinkDuration = sinkDistance / pearlSinkSpeed;
  const driftDistance = horizontalSpeed * pearlDriftRatio * sinkDuration;

  motion.className = "pearl-motion";
  pearl.className = "pearl";
  setProperties(motion, {
    "--start-x": `${x}px`,
    "--start-y": `${y}px`,
    "--diameter": `${diameter}px`,
    "--edge-blur": `${edgeBlur}px`,
    "--opacity": opacity,
    "--glide-distance": `${glideDistance}px`,
    "--drift-distance": `${driftDistance}px`,
    "--sink-distance": `${sinkDistance}px`,
    "--sink-duration": `${sinkDuration}s`,
  });

  motion.append(pearl);
  pearlContainer.append(motion);
}

const titleDistance = titleStartY - sceneHeight / 2;
const titleSpeed = titleDistance / (titleCruiseMs + titleBrakingMs / 2);

setProperties(document.querySelector(".title-motion"), {
  "--start-y": `${titleStartY}px`,
  "--rise-delay": `${titleDelayMs}ms`,
  "--rise-duration": `${titleCruiseMs + titleBrakingMs}ms`,
  "--cruise-distance": `${-titleSpeed * titleCruiseMs}px`,
  "--rise-distance": `${-titleDistance}px`,
});

const bubbleContainer = document.querySelector(".bubbles");
setProperties(bubbleContainer, {
  "--bubble-color": bubbleColor,
  "--bubble-rise-distance": `${-bubbleRiseDistance}px`,
});
setProperties(pearlContainer, {
  "--pearl-shine-color": pearlShineColor,
  "--pearl-shine-opacity": pearlShineOpacity,
});

for (const { x, y, diameter, delayMs, durationMs } of bubbles) {
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  setProperties(bubble, {
    "--bubble-x": `${x}px`,
    "--bubble-y": `${y}px`,
    "--bubble-diameter": `${diameter}px`,
    "--bubble-delay": `${delayMs}ms`,
    "--bubble-duration": `${durationMs}ms`,
  });
  bubbleContainer.append(bubble);
}
