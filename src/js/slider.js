export function initHeroSlider(_time) {
  const slides = document.querySelectorAll(".hero-slider .slide");
  const progressBar = document.querySelector(".slider-progress__bar");

  if (!slides.length) return;

  let currentIndex = 0;
  const duration = _time;
  let autoInterval;

  function showSlide(index) {
    slides.forEach((slide) => slide.classList.remove("active"));
    slides[index].classList.add("active");
    restartProgress();
  }

  function next() {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
    resetAuto();
  }

  function prev() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    showSlide(currentIndex);
    resetAuto();
  }

  function restartProgress() {
    progressBar.style.transition = "none";
    progressBar.style.width = "0%";

    progressBar.offsetWidth;

    progressBar.style.transition = `width ${duration}ms linear`;
    progressBar.style.width = "100%";
  }

  function startAuto() {
    autoInterval = setInterval(() => {
      currentIndex = (currentIndex + 1) % slides.length;
      showSlide(currentIndex);
    }, duration);
  }

  function resetAuto() {
    clearInterval(autoInterval);
    startAuto();
  }

  // initial
  showSlide(currentIndex);
  startAuto();

  return { next, prev };
}
