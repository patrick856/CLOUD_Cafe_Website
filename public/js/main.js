const toggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('.nav-menu');

function setMenuOpen(open) {
  menu.classList.toggle('active', open);
  toggle.classList.toggle('active', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

toggle.addEventListener('click', () => setMenuOpen(!menu.classList.contains('active')));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('active')) {
    setMenuOpen(false);
    toggle.focus();
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.nav') || event.target.closest('.nav-menu a')) setMenuOpen(false);
});
window.matchMedia('(min-width: 760px)').addEventListener('change', () => setMenuOpen(false));
