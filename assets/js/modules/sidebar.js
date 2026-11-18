// Sidebar: drawer on small screens (header menu button); collapsible (edge
// button on the sidebar) and resizable on desktop.
// Keeps the active link in view. Width and collapsed state are restored
// before paint by the inline script in _includes/head.html.

const DEFAULT_WIDTH = 400; // matches --sidebar-w in _sass/base/_tokens.scss
const MIN_WIDTH = 220;
const MAX_WIDTH = 560;
const STEP = 16;

function store(key, value) {
  try {
    if (value == null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    /* private mode: the choice just won't persist */
  }
}

export function initSidebar() {
  const sidebar = document.querySelector('[data-sidebar]');
  if (!sidebar) return;

  const root = document.documentElement;
  const body = document.body;
  const toggle = document.querySelector('[data-sidebar-toggle]');
  const backdrop = document.querySelector('[data-sidebar-backdrop]');
  const resizer = document.querySelector('[data-sidebar-resizer]');
  const collapseButton = document.querySelector('[data-sidebar-collapse]');
  const desktop = window.matchMedia('(min-width: 960px)');

  const isCollapsed = () => root.dataset.sidebar === 'collapsed';

  const syncToggle = () => {
    toggle?.setAttribute('aria-expanded', String(body.classList.contains('sidebar-open')));

    // Edge button / tab on the sidebar itself (desktop only)
    const label = isCollapsed() ? 'Expand navigation' : 'Collapse navigation';
    collapseButton?.setAttribute('aria-expanded', String(!isCollapsed()));
    collapseButton?.setAttribute('aria-label', label);
    collapseButton?.setAttribute('title', label);
  };

  // Small screens: slide-in drawer
  const setOpen = (open) => {
    body.classList.toggle('sidebar-open', open);
    syncToggle();
  };

  // Desktop: collapse the column entirely
  const setCollapsed = (collapsed) => {
    if (collapsed) root.dataset.sidebar = 'collapsed';
    else delete root.dataset.sidebar;
    store('sidebar-collapsed', collapsed ? '1' : null);
    syncToggle();
  };

  toggle?.addEventListener('click', () => setOpen(!body.classList.contains('sidebar-open')));
  collapseButton?.addEventListener('click', () => setCollapsed(!isCollapsed()));
  backdrop?.addEventListener('click', () => setOpen(false));
  desktop.addEventListener('change', () => {
    setOpen(false);
    syncToggle();
  });
  syncToggle();

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && body.classList.contains('sidebar-open')) {
      setOpen(false);
      toggle?.focus();
    }
  });

  sidebar.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });

  if (resizer) initResizer(resizer, root);

  // Scroll the current page's link into the middle of the sidebar
  const active = sidebar.querySelector('.nav-link.is-active');
  if (active) {
    const offset = active.offsetTop - sidebar.clientHeight / 2;
    if (offset > 0) sidebar.scrollTop = offset;
  }
}

function initResizer(resizer, root) {
  const shell = resizer.parentElement;
  const current = () => parseInt(getComputedStyle(root).getPropertyValue('--sidebar-w'), 10) || DEFAULT_WIDTH;

  const setWidth = (width, save = true) => {
    const clamped = Math.round(Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, width)));
    root.style.setProperty('--sidebar-w', `${clamped}px`);
    resizer.setAttribute('aria-valuenow', String(clamped));
    if (save) store('sidebar-width', String(clamped));
  };

  const reset = () => {
    root.style.removeProperty('--sidebar-w');
    resizer.setAttribute('aria-valuenow', String(DEFAULT_WIDTH));
    store('sidebar-width', null);
  };

  resizer.setAttribute('aria-valuemin', String(MIN_WIDTH));
  resizer.setAttribute('aria-valuemax', String(MAX_WIDTH));
  resizer.setAttribute('aria-valuenow', String(current()));

  resizer.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    event.preventDefault();
    resizer.setPointerCapture(event.pointerId);
    root.classList.add('is-resizing');
    const left = shell.getBoundingClientRect().left;

    const move = (e) => setWidth(e.clientX - left, false);
    const end = () => {
      root.classList.remove('is-resizing');
      store('sidebar-width', String(current()));
      resizer.removeEventListener('pointermove', move);
      resizer.removeEventListener('pointerup', end);
      resizer.removeEventListener('pointercancel', end);
    };

    resizer.addEventListener('pointermove', move);
    resizer.addEventListener('pointerup', end);
    resizer.addEventListener('pointercancel', end);
  });

  resizer.addEventListener('dblclick', reset);

  resizer.addEventListener('keydown', (event) => {
    const keys = {
      ArrowLeft: () => setWidth(current() - STEP),
      ArrowRight: () => setWidth(current() + STEP),
      Home: () => setWidth(MIN_WIDTH),
      End: () => setWidth(MAX_WIDTH),
    };
    if (!keys[event.key]) return;
    event.preventDefault();
    keys[event.key]();
  });
}
