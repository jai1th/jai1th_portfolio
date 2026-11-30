/* Light / dark theme.

   How it works
   - A tiny inline <script> in each page's <head> sets <html data-theme="light|dark"> before the page
     is drawn, so there is never a flash of the wrong theme. Keep that snippet inline; it can't live here.
   - This file wires up the "Dark mode / Light mode" button in the top bar, saves the visitor's choice
     in localStorage, and otherwise follows their operating-system setting (also when it changes).
   - Colours for each theme are tokens at the top of css/style.css. */
(function () {
  var root = document.documentElement;
  var STORAGE_KEY = 'theme';
  var BAR_COLOR = { light: '#FFFFFF', dark: '#0B0F19' }; // browser UI colour (mobile address bar)
  var systemDark = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function savedChoice() {
    try {
      var t = localStorage.getItem(STORAGE_KEY);
      return t === 'light' || t === 'dark' ? t : null;
    } catch (e) { return null; }
  }

  function apply(theme) {
    root.setAttribute('data-theme', theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', BAR_COLOR[theme]);
    // the button names the theme it switches TO
    var next = theme === 'dark' ? 'light' : 'dark';
    document.querySelectorAll('.theme-toggle').forEach(function (button) {
      button.querySelector('.txt').textContent = next === 'dark' ? 'Dark mode' : 'Light mode';
      button.title = 'Switch to ' + next + ' mode';
    });
  }

  apply(root.getAttribute('data-theme') || savedChoice() || (systemDark && systemDark.matches ? 'dark' : 'light'));

  document.addEventListener('click', function (e) {
    if (!(e.target.closest && e.target.closest('.theme-toggle'))) return;
    var theme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(STORAGE_KEY, theme); } catch (err) { /* private mode: still switch */ }
    apply(theme);
  });

  // follow the OS setting live, until the visitor makes their own choice
  if (systemDark && systemDark.addEventListener) {
    systemDark.addEventListener('change', function (e) { if (!savedChoice()) apply(e.matches ? 'dark' : 'light'); });
  }
})();
