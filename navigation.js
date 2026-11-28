const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('#site-nav');
function setMenu(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'إغلاق قائمة التنقل' : 'فتح قائمة التنقل');
  siteNav.classList.toggle('is-open', open);
}
menuToggle.addEventListener('click', () => setMenu(menuToggle.getAttribute('aria-expanded') === 'false'));
document.addEventListener('click', (event) => {
  if (!menuToggle.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && siteNav.classList.contains('is-open')) {
    setMenu(false);
    menuToggle.focus();
  }
});
matchMedia('(min-width: 701px)').addEventListener('change', () => setMenu(false));
