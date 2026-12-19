const FIRST_IDLE_MS = 7000;
const AFTER_RETURN_IDLE_MS = 6000;
const FIRST_DOT_MS = 1500;
const BLINK_STEP_MS = 150;
const BEFORE_LEAVING_MS = 2000;
const LEAVING_MS = 7000;
const RETURNING_MS = 150;

const FACING_LEFT_CLASS = "is-facing-left";
const person = document.querySelector(".mascot-person");
const returnArea = document.querySelector(".mascot-return-area");
const blinkFrames = [
  ["dot", FIRST_DOT_MS],
  ["bar", BLINK_STEP_MS],
  ["dot", BLINK_STEP_MS],
  ["bar", BLINK_STEP_MS],
  ["dot", BEFORE_LEAVING_MS],
];

let pointerInReturnArea = returnArea.matches(":hover");
let idleMs = FIRST_IDLE_MS;
let timerId;
let movement;

function scheduleBlink() {
  clearTimeout(timerId);
  if (!pointerInReturnArea && !movement) {
    timerId = setTimeout(blink, idleMs);
  }
}

function blink(index = 0) {
  const frame = blinkFrames[index];
  if (!frame) {
    moveOffscreen();
    return;
  }

  const [eyes, duration] = frame;
  person.dataset.eyes = eyes;
  timerId = setTimeout(() => blink(index + 1), duration);
}

function animatePerson(from, to, options) {
  return person.animate([{ transform: from }, { transform: to }], options);
}

function moveOffscreen() {
  const distance = Math.max(0, person.getBoundingClientRect().right);
  person.classList.add(FACING_LEFT_CLASS);
  movement = animatePerson("none", `translateX(${-distance}px)`, {
    duration: LEAVING_MS,
    fill: "forwards",
  });
  idleMs = AFTER_RETURN_IDLE_MS;
}

function returnHome() {
  clearTimeout(timerId);
  delete person.dataset.eyes;

  if (!person.classList.contains(FACING_LEFT_CLASS)) return;

  const currentTransform = getComputedStyle(person).transform;
  movement.cancel();
  person.classList.remove(FACING_LEFT_CLASS);

  movement = animatePerson(currentTransform, "none", {
    duration: RETURNING_MS,
    easing: "ease-out",
  });
  movement.onfinish = () => {
    movement = undefined;
    scheduleBlink();
  };
}

function handleReturnAreaPointer(event) {
  if (event.pointerType === "touch") return;

  pointerInReturnArea = event.type === "pointerenter";
  if (pointerInReturnArea) {
    returnHome();
  } else {
    scheduleBlink();
  }
}

function handleReturnAreaClick(event) {
  if (event.detail === 0) return;

  const { left, top, width, height } = returnArea.getBoundingClientRect();
  const distance = Math.hypot(event.clientX - (left + width / 2), event.clientY - (top + height / 2));
  if (distance > width / 2) return;

  returnHome();
  scheduleBlink();
}

returnArea.addEventListener("pointerenter", handleReturnAreaPointer);
returnArea.addEventListener("pointerleave", handleReturnAreaPointer);
document.addEventListener("click", handleReturnAreaClick, { capture: true });
scheduleBlink();
