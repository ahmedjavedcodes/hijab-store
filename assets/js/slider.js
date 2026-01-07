const slider = document.getElementById("slider");
const slides = document.querySelectorAll("#slider > div");
const next = document.getElementById("next");
const prev = document.getElementById("prev");
const totalSlides = slides.length;

let index = 0;

// Auto slide every 4 seconds
let autoSlide = setInterval(nextSlide, 4000);

// Go to next slide
function nextSlide() {
  index = (index + 1) % totalSlides;
  updateSlidePosition();
}

// Go to previous slide
function prevSlide() {
  index = (index - 1 + totalSlides) % totalSlides;
  updateSlidePosition();
}

// Update slider transform position
function updateSlidePosition() {
  slider.style.transform = `translateX(-${index * 100}%)`;
}

// Manual navigation
next.addEventListener("click", () => {
  clearInterval(autoSlide); // stop auto on manual click
  nextSlide();
  autoSlide = setInterval(nextSlide, 4000); // resume auto
});

prev.addEventListener("click", () => {
  clearInterval(autoSlide);
  prevSlide();
  autoSlide = setInterval(nextSlide, 4000);
});
