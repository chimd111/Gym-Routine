const elements = document.querySelectorAll('.daycard, .section h1');

elements.forEach(el => el.classList.add('fade-in'));

function revealVisibleElements() {
  elements.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 50) {
      el.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', revealVisibleElements, { passive: true });
window.addEventListener('resize', revealVisibleElements);
revealVisibleElements();

function toggle(card) {
  const exercises = card.querySelector('.exercises');
  const isOpen = exercises.classList.contains('open');
  exercises.classList.toggle('open', !isOpen);
}

document.querySelectorAll('.exercise-link').forEach(link => {
  link.addEventListener('click', event => event.stopPropagation());
});
