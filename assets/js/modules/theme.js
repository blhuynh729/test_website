// Light/dark toggle. The saved choice is applied before paint by the inline
// script in _includes/head.html; this module handles clicks and OS changes.
import { prefersReducedMotion } from './utils.js';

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

// Circular reveal from the toggle button using the View Transitions API
function switchWithTransition(next, button) {
  if (!document.startViewTransition || prefersReducedMotion()) {
    applyTheme(next);
    return;
  }

  const rect = button.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

  root.classList.add('theme-transition');
  const transition = document.startViewTransition(() => applyTheme(next));
  transition.ready
    .then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 550, easing: 'cubic-bezier(.22,1,.36,1)', pseudoElement: '::view-transition-new(root)' },
      );
    })
    .catch(() => { /* transition skipped (e.g. tab hidden); the theme is still applied */ });
  transition.finished
    .catch(() => {})
    .finally(() => root.classList.remove('theme-transition'));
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
      switchWithTransition(next, button);
    });
  });
}
