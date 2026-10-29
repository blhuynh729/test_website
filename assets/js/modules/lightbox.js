// Click any image in page content to view it full screen.
export function initLightbox() {
  const dialog = document.querySelector('[data-lightbox]');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  const image = dialog.querySelector('[data-lightbox-img]');
  const caption = dialog.querySelector('[data-lightbox-caption]');
  const images = [...document.querySelectorAll('.prose img')].filter((img) => !img.closest('a'));

  images.forEach((img) => {
    img.classList.add('is-zoomable');
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', `Enlarge image${img.alt ? `: ${img.alt}` : ''}`);

    const open = () => {
      image.src = img.currentSrc || img.src;
      image.alt = img.alt;
      const figcaption = img.closest('figure')?.querySelector('figcaption');
      caption.textContent = figcaption ? figcaption.textContent : img.alt;
      dialog.showModal();
    };

    img.addEventListener('click', open);
    img.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        open();
      }
    });
  });

  // Any click closes it (image, backdrop, or the X button)
  dialog.addEventListener('click', () => dialog.close());
}
