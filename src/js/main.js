import { initNavMove } from "./navMove.js";
import { initHeroSlider } from "./slider.js";

initNavMove();

const slider = initHeroSlider();
// مثال تست
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") slider.next();
  if (e.key === "ArrowLeft") slider.prev();
});
