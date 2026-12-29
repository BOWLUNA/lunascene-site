(() => {
  const root = document.documentElement;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const colorScheme = document.querySelector('meta[name="color-scheme"]');
  const storageKey = 'lunascene-theme';

  function storedTheme() {
    try { return localStorage.getItem(storageKey) === 'light' ? 'light' : 'dark'; }
    catch { return null; }
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;
    if (themeColor) themeColor.content = theme === 'light' ? '#FAF7F0' : '#131313';
    if (colorScheme) colorScheme.content = theme;
  }

  // Set the palette before the stylesheet is read so a returning visit paints in the saved theme.
  applyTheme(storedTheme() ?? 'dark');

  document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('[data-theme-toggle]');
    if (!button) return;

    function syncControl() {
      const light = root.dataset.theme === 'light';
      const english = root.lang === 'en';
      const bilingual = button.hasAttribute('data-bilingual');
      button.setAttribute('aria-pressed', String(light));
      button.setAttribute('aria-label', bilingual ? '浅色主题 · Light theme' : english ? 'Light theme' : '浅色主题');
      const chineseAction = light ? '切换到深色主题' : '切换到浅色主题';
      const englishAction = light ? 'Switch to dark theme' : 'Switch to light theme';
      button.title = bilingual ? chineseAction + ' · ' + englishAction : english ? englishAction : chineseAction;
    }

    syncControl();
    document.addEventListener('lunascene-language', syncControl);
    button.addEventListener('click', () => {
      const theme = root.dataset.theme === 'light' ? 'dark' : 'light';
      applyTheme(theme);
      syncControl();
      try { localStorage.setItem(storageKey, theme); } catch { /* The current page can still switch. */ }
    });

    window.addEventListener('pageshow', event => {
      if (!event.persisted) return;
      const theme = storedTheme();
      if (theme !== null) applyTheme(theme);
      syncControl();
    });
  });
})();
