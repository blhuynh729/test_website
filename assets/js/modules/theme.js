// Light/dark toggle. The saved choice is applied before paint by the inline
// script in _includes/head.html; this module handles clicks and OS changes.
const root = document.documentElement;
const media = window.matchMedia('(prefers-color-scheme: dark)');

function storedTheme() {
  try {
    return localStorage.getItem('theme');
  } catch {
    return null;
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem('theme', theme);
  } catch {
    /* private mode: the choice just won't persist */
  }
}

function applyTheme(theme) {
  if (theme) root.dataset.theme = theme;
  else delete root.dataset.theme;
  root.dataset.themeResolved = theme || (media.matches ? 'dark' : 'light');
}

// Switch instantly: hover/color transitions are paused until the new colors
// are computed (forced reflow), so nothing fades between themes
function switchInstantly(next) {
  root.classList.add('theme-switching');
  applyTheme(next);
  void root.offsetWidth;
  setTimeout(() => root.classList.remove('theme-switching'));
}

export function initTheme() {
  applyTheme(storedTheme());

  media.addEventListener('change', () => {
    if (!storedTheme()) applyTheme(null);
  });

  document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
    button.addEventListener('click', () => {
      const next = root.dataset.themeResolved === 'dark' ? 'light' : 'dark';
      saveTheme(next);
      switchInstantly(next);
    });
  });
}
