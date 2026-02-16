export function initNavMove() {
  const menu = document.querySelector(".menu-wrapper");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      menu.classList.add("is-fixed");
    } else {
      menu.classList.remove("is-fixed");
    }
  });
}
