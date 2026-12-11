/* Helpers shared by every quiz page. */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#039;');
}

/* Header menu (three-line button): toggles the dropdown, closes after a choice, on outside click or Escape. */
function setMenu(open) {
  var menu = document.getElementById('nav-menu'), btn = document.getElementById('menu-toggle');
  if (!menu || !btn) return;
  menu.classList.toggle('hidden', !open);
  btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  btn.querySelector('i').className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
}
function toggleMenu() {
  var menu = document.getElementById('nav-menu');
  if (menu) setMenu(menu.classList.contains('hidden'));
}
document.addEventListener('click', function (e) {
  var menu = document.getElementById('nav-menu');
  if (!menu || menu.classList.contains('hidden')) return;
  if (e.target.closest('#menu-toggle')) return;
  if (e.target.closest('#nav-menu button, #nav-menu a') || !e.target.closest('#nav-menu')) setMenu(false);
});
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
