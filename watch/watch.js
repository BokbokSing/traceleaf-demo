const video = document.querySelector("video");
const buttons = Array.from(document.querySelectorAll("button[data-sec]"));
for (const button of buttons) {
  button.addEventListener("click", () => {
    video.currentTime = Number(button.dataset.sec);
    video.play().catch(() => video.focus());
  });
}
function indicateChapter() {
  const current = buttons.filter(b => Number(b.dataset.sec) <= video.currentTime).pop();
  for (const button of buttons) {
    if (button === current) button.setAttribute("aria-current", "true");
    else button.removeAttribute("aria-current");
  }
}
video.addEventListener("timeupdate", indicateChapter);
indicateChapter();
