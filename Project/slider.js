let currentIndex = 0;
const itemWidth = 300;
const totalItems = 5;

function updateSlider() {
  const track = document.getElementById("slide-track");
  track.style.transform = `translateX(-${currentIndex * itemWidth}px)`;
}

function moveLeft() {
  if (currentIndex > 0) {
    currentIndex--;
    updateSlider();
  }
}

function moveRight() {
  if (currentIndex < totalItems - 1) {
    currentIndex++;
    updateSlider();
  }
}
