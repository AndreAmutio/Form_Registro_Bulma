// Navbar burger 
document.addEventListener('DOMContentLoaded', () => {
  const burger = document.querySelector('.navbar-burger');
  const menu = document.getElementById(burger.dataset.target);

  burger.addEventListener('click', () => {
    burger.classList.toggle('is-active');
    menu.classList.toggle('is-active');
  });
});

// Modo oscuro toggle
const toggleBtn = document.getElementById('modoOscuroToggle');
toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
});