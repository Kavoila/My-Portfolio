// Simple hero slider functionality
document.addEventListener('DOMContentLoaded', () => {
  const slides = document.querySelectorAll('.hero-slider .slide');
  const dots = document.querySelectorAll('.slider-controls .dot');
  let currentSlide = 0;
  let intervalId;

  // Function to show a slide by index
  function showSlide(index) {
    // Normalize index within range
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;
    // Update active classes
    slides.forEach((slide) => slide.classList.remove('active'));
    dots.forEach((dot) => dot.classList.remove('active'));
    slides[index].classList.add('active');
    dots[index].classList.add('active');
    currentSlide = index;
  }

  // Set up automatic slide rotation
  function startAutoSlide() {
    intervalId = setInterval(() => {
      showSlide(currentSlide + 1);
    }, 6000); // Change slide every 6 seconds
  }

  function stopAutoSlide() {
    clearInterval(intervalId);
  }

  // Initialize controls
  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      stopAutoSlide();
      showSlide(idx);
      startAutoSlide();
    });
  });

  // Kick off slider
  showSlide(currentSlide);
  startAutoSlide();
});