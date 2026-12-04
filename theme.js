'use strict';

(() => {
  const root = document.documentElement;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const storageKey = 'portfolio-theme';
  let savedTheme;

  try {
    savedTheme = localStorage.getItem(storageKey);
  } catch {
    // The toggle also works when browser storage is unavailable.
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;
    themeColor?.setAttribute('content', theme === 'dark' ? '#111312' : '#ffffff');
  }

  applyTheme(savedTheme === 'dark' ? 'dark' : 'light');

  function setupToggle() {
    const button = document.getElementById('theme-toggle');
    if (!button) return;

    function updateButton() {
      const dark = root.dataset.theme === 'dark';
      const label = dark ? 'Switch to light mode' : 'Switch to dark mode';
      button.setAttribute('aria-label', label);
      button.setAttribute('title', label);
      button.setAttribute('aria-pressed', String(dark));
    }

    button.addEventListener('click', () => {
      const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(theme);
      updateButton();
      try {
        localStorage.setItem(storageKey, theme);
      } catch {
        // Keep the current theme even if it cannot be saved.
      }
    });

    updateButton();
    button.hidden = false;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupToggle, { once: true });
  } else {
    setupToggle();
  }
})();
