// Theme: System, Light or Dark, remembered in localStorage. The <head> of every page sets
// data-theme before the first paint; this wires up the nav toggle and keeps screenshots
// (<picture> with a dark <source>) in step with an explicit choice.
(function () {
  var root = document.documentElement;
  var order = ['system', 'light', 'dark'];

  function current() {
    var t = localStorage.getItem('theme');
    return t === 'light' || t === 'dark' ? t : 'system';
  }

  function apply(mode) {
    if (mode === 'system') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', mode);
    document.querySelectorAll('picture source[data-dark]').forEach(function (s) {
      s.media = mode === 'dark' ? 'all' : mode === 'light' ? 'not all' : '(prefers-color-scheme: dark)';
    });
    var btn = document.querySelector('.theme-toggle');
    if (btn) {
      btn.setAttribute('data-mode', mode);
      var label = 'Theme: ' + mode.charAt(0).toUpperCase() + mode.slice(1) + '. Click to change.';
      btn.setAttribute('aria-label', label);
      btn.title = label;
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    apply(current());
    var btn = document.querySelector('.theme-toggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var next = order[(order.indexOf(current()) + 1) % order.length];
      if (next === 'system') localStorage.removeItem('theme');
      else localStorage.setItem('theme', next);
      apply(next);
    });
  });
})();
