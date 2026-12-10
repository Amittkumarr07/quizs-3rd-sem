/* Shared theme for every page: dark by default, remembered across pages. */
(function () {
  var KEY = 'sbte-theme';
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function apply(theme) {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    var icons = document.querySelectorAll('[data-theme-icon]');
    for (var i = 0; i < icons.length; i++) {
      icons[i].className = theme === 'dark'
        ? 'fa-solid fa-sun text-amber-400'
        : 'fa-solid fa-moon text-slate-700';
    }
  }
  window.toggleTheme = function () {
    var next = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
    try { localStorage.setItem(KEY, next); } catch (e) {}
    apply(next);
  };
  apply(stored() === 'light' ? 'light' : 'dark');            // before first paint
  document.addEventListener('DOMContentLoaded', function () {
    apply(document.documentElement.classList.contains('dark') ? 'dark' : 'light');
  });
})();
