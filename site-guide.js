const siteGuideSize = document.querySelector(".site-guide-size");
const siteGuideSizeDescription = document.querySelector("#site-guide-size-description");

siteGuideSize.addEventListener("click", () => {
  const isExpanded = siteGuideSize.getAttribute("aria-expanded") === "true";
  siteGuideSize.setAttribute("aria-expanded", String(!isExpanded));
  siteGuideSizeDescription.hidden = isExpanded;
});
