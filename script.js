let currentSlideIndex = 1;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

function showSlide(n) {
  if (n > slides.length) currentSlideIndex = 1;
  if (n < 1) currentSlideIndex = slides.length;
  slides.forEach(slide => slide.classList.remove('active'));
  dots.forEach(dot => dot.classList.remove('active'));
  slides[currentSlideIndex - 1].classList.add('active');
  dots[currentSlideIndex - 1].classList.add('active');
}

function nextSlide() {
  showSlide(currentSlideIndex += 1);
}

function prevSlide() {
  showSlide(currentSlideIndex -= 1);
}

function currentSlide(n) {
  showSlide(currentSlideIndex = n);
}

function changeText() {
  if (currentSlideIndex < 4) currentSlide(currentSlideIndex + 1);
  else currentSlide(1);
}

setInterval(() => {
  if (currentSlideIndex < 4) nextSlide();
  else currentSlide(1);
}, 5000);
