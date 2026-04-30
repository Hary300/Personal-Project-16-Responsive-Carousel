const dotButtons = document.querySelectorAll('button');
const track = document.querySelector('.track');
const outerWrapper = document.querySelector('.outer-wrapper');
const cards = document.querySelectorAll('.testimonial-card');

let indexActive = 0;

dotButtons[indexActive].dataset.active = 'true';
renderCarousel();

window.addEventListener('resize', () => renderCarousel());

dotButtons.forEach((button, index) => {
  button.addEventListener('click', function () {
    indexActive = index;

    dotButtons.forEach((button) => {
      button.dataset.active = 'false';
    });
    this.dataset.active = 'true';
    renderCarousel();
  });
});

function renderCarousel() {
  if (window.innerWidth >= 1024) {
    const centerPositionWrapper = outerWrapper.clientWidth / 2;

    const activeCard = cards[indexActive];
    const centerPositionCard =
      activeCard.offsetLeft + activeCard.clientWidth / 2;

    track.style.transform = `translateX(${centerPositionWrapper - centerPositionCard}px)`;
  } else {
    track.style.transform = `translateX(-${indexActive * 100}%)`;
  }
}
