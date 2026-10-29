// Moves the soft highlight on cards ([data-glow]) to follow the cursor.
export function initGlow() {
  if (!window.matchMedia('(hover: hover)').matches) return;

  document.addEventListener('pointermove', (event) => {
    const card = event.target.closest?.('[data-glow]');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    card.style.setProperty('--my', `${event.clientY - rect.top}px`);
  }, { passive: true });
}
