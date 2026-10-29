// Header shadow once the page scrolls, plus the reading-progress bar.
export function initHeader() {
  const header = document.querySelector('[data-header]');
  const progress = document.querySelector('[data-read-progress]');
  if (!header) return;

  let queued = false;

  const update = () => {
    queued = false;
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 4);

    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.setProperty('--progress', max > 0 ? Math.min(1, y / max).toFixed(4) : 0);
    }
  };

  window.addEventListener('scroll', () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });

  update();
}
