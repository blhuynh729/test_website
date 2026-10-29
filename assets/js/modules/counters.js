// Counts numbers up from 0 ([data-count-to]) when they first appear.
import { prefersReducedMotion } from './utils.js';

function animate(node) {
  const target = Number(node.dataset.countTo) || 0;
  const duration = 1200;
  const start = performance.now();

  const step = (now) => {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - (1 - t) ** 3;
    node.textContent = Math.round(target * eased);
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export function initCounters() {
  const nodes = document.querySelectorAll('[data-count-to]');
  if (!nodes.length || prefersReducedMotion() || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      animate(entry.target);
      observer.unobserve(entry.target);
    });
  });

  nodes.forEach((node) => {
    node.textContent = '0';
    observer.observe(node);
  });
}
