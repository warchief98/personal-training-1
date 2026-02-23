export function initHeroSlider() {
  const slides = document.querySelectorAll(".hero-slider .slide");

  if (!slides.length) return;

  let currentIndex = 0;

  function showSlide(index) {
    slides.forEach((slide) => slide.classList.remove("active"));
    slides[index].classList.add("active");
  }

  function next() {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  }

  function prev() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    showSlide(currentIndex);
  }

  // initial
  showSlide(currentIndex);

  // برای استفاده بیرونی
  return { next, prev };
}
