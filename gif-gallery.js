const GIF_COPY_FEEDBACK_MS = 1000;

const gifGallery = document.querySelector(".gif-gallery");
const gifCopyStatus = document.querySelector("#gif-copy-status");
const gifCopyRequests = new WeakMap();
let latestGifCopyRequest;

async function copyGifUrl(event) {
  const item = event.target.closest(".gif-gallery-item");
  if (!item) return;

  clearTimeout(gifCopyRequests.get(item)?.timeoutId);
  delete item.dataset.copyState;

  const request = {};
  gifCopyRequests.set(item, request);
  latestGifCopyRequest = request;
  gifCopyStatus.textContent = "";

  const image = item.querySelector("img");
  const title = item.querySelector(".gif-gallery-title").textContent.trim();
  let state;
  let message;

  try {
    await navigator.clipboard.writeText(image.src);
    state = "copied";
    message = `「${title}」のGIF画像のURLをコピーしました。`;
  } catch {
    state = "failed";
    message = `「${title}」のGIF画像のURLをコピーできませんでした。`;
  }

  if (gifCopyRequests.get(item) !== request) return;

  item.dataset.copyState = state;
  if (latestGifCopyRequest === request) gifCopyStatus.textContent = message;

  request.timeoutId = setTimeout(() => {
    delete item.dataset.copyState;
    gifCopyRequests.delete(item);
  }, GIF_COPY_FEEDBACK_MS);
}

gifGallery.addEventListener("click", copyGifUrl);
