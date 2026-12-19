const siteGuideSize = document.querySelector(".site-guide-size");
const sizeLabel = siteGuideSize.querySelector(".site-guide-size-label");
const siteGuideSizeDescription = document.querySelector("#site-guide-size-description");

siteGuideSize.addEventListener("click", () => {
  const isExpanded = siteGuideSize.getAttribute("aria-expanded") === "true";
  siteGuideSize.setAttribute("aria-expanded", String(!isExpanded));
  siteGuideSizeDescription.hidden = isExpanded;
});

const siteGuide = document.querySelector(".site-guide");
const guideContent = siteGuide.querySelector(".site-guide-inline");
const guideDialog = document.querySelector("#site-guide-dialog");
const guideOpen = document.querySelector(".site-guide-open");

// 横並びのうちに線の内側を測り、縦並びに変わっても同じ境界を使う。
const [leftLine, rightLine] = siteGuide.querySelectorAll(".site-guide-partition");
const guideWidth = rightLine.getBoundingClientRect().left - leftLine.getBoundingClientRect().right;
// 範囲構文に対応していないブラウザでも境界値ちょうどはPC表示にする。
const mobileView = matchMedia(`not all and (min-width: ${guideWidth * mobileWidthRatio}px)`);

function updateGuideLayout() {
  document.body.classList.toggle("is-mobile", mobileView.matches);
  siteGuideSizeDescription.hidden = !mobileView.matches;
  if (mobileView.matches) {
    siteGuideSize.setAttribute("aria-expanded", "false");
    siteGuideSize.after(sizeLabel, siteGuideSizeDescription);
    guideDialog.append(guideContent);
  } else {
    guideDialog.close();
    siteGuideSize.prepend(sizeLabel);
    siteGuide.append(guideContent, siteGuideSizeDescription);
  }
}

guideOpen.addEventListener("click", () => guideDialog.showModal());

// closedby 未対応のブラウザでも、ダイアログ内の余白は閉じる操作から除く。
if (!("closedBy" in guideDialog)) {
  guideDialog.addEventListener("click", (event) => {
    if (event.target !== guideDialog) return;
    const { left, right, top, bottom } = guideDialog.getBoundingClientRect();
    const { clientX, clientY } = event;
    if (clientX < left || clientX >= right || clientY < top || clientY >= bottom) {
      guideDialog.close();
    }
  });
}

mobileView.addEventListener("change", updateGuideLayout);
updateGuideLayout();
