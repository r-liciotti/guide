(function () {
  var STORAGE_KEY = 'guide-theme';
  var root = document.documentElement;

  function getPreferredTheme() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch (_) {}
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (_) {}
    var buttons = document.querySelectorAll('[data-guide-theme-toggle]');
    buttons.forEach(function (btn) {
      updateButton(btn, theme);
    });
  }

  var SUN_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="12" cy="12" r="4"></circle>' +
    '<path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>' +
    '</svg>';

  var MOON_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>' +
    '</svg>';

  function updateButton(btn, theme) {
    var isDark = theme === 'dark';
    btn.setAttribute('aria-label', isDark ? 'Passa al tema chiaro' : 'Passa al tema scuro');
    btn.setAttribute('title', isDark ? 'Passa al tema chiaro' : 'Passa al tema scuro');
    btn.innerHTML = (isDark ? SUN_ICON : MOON_ICON) + '<span>' + (isDark ? 'Chiaro' : 'Scuro') + '</span>';
  }

  // Applica subito il tema prima del paint per evitare flash visivi
  var initialTheme = getPreferredTheme();
  root.setAttribute('data-theme', initialTheme);

  window.GuideTheme = {
    get: function () {
      return root.getAttribute('data-theme') || 'light';
    },
    toggle: function () {
      applyTheme(this.get() === 'dark' ? 'light' : 'dark');
    },
    set: applyTheme,
    bind: function (btn) {
      if (!btn) return;
      btn.setAttribute('data-guide-theme-toggle', '');
      updateButton(btn, this.get());
      btn.addEventListener('click', function () {
        window.GuideTheme.toggle();
      });
    },
  };

  function injectGuideBar() {
    if (document.body.hasAttribute('data-guide-hub')) return;
    if (document.querySelector('.guide-shell-bar')) return;

    var bar = document.createElement('nav');
    bar.className = 'guide-shell-bar';
    bar.setAttribute('aria-label', 'Navigazione guide');

    var inner = document.createElement('div');
    inner.className = 'guide-shell-inner';

    var back = document.createElement('a');
    back.className = 'guide-shell-back';
    back.href = '../';
    back.innerHTML =
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M19 12H5"></path><path d="m12 19-7-7 7-7"></path></svg>' +
      '<span>Tutte le guide</span>';

    var title = document.createElement('span');
    title.className = 'guide-shell-title';
    title.textContent = document.title || '';

    var toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'guide-theme-toggle';
    window.GuideTheme.bind(toggle);

    inner.appendChild(back);
    inner.appendChild(title);
    inner.appendChild(toggle);
    bar.appendChild(inner);

    document.body.insertBefore(bar, document.body.firstChild);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectGuideBar);
  } else {
    injectGuideBar();
  }
})();
