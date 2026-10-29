// Builds the section pills (hero) and the "On this page" rail from the
// headings in the page, highlights the section being read, and adds # links.
import { el } from './utils.js';

function headingText(heading) {
  return [...heading.childNodes]
    .filter((node) => !(node.classList && node.classList.contains('heading-anchor')))
    .map((node) => node.textContent)
    .join('')
    .trim();
}

function addAnchors() {
  document.querySelectorAll('.prose h2[id], .prose h3[id]').forEach((heading) => {
    if (heading.querySelector('.heading-anchor')) return;
    const anchor = el('a', 'heading-anchor', '#');
    anchor.href = `#${heading.id}`;
    anchor.setAttribute('aria-label', `Link to "${headingText(heading)}"`);
    heading.append(anchor);
  });
}

function buildPills(container, sections) {
  sections.forEach((section) => {
    const heading = section.querySelector(':scope > h2[id]');
    if (!heading) return;
    const pill = el('a', 'section-pill');
    pill.href = `#${heading.id}`;
    const sectionIcon = section.querySelector('.doc-section__icon svg');
    if (sectionIcon) pill.append(sectionIcon.cloneNode(true));
    pill.append(document.createTextNode(headingText(heading)));
    container.append(pill);
  });
}

function buildToc(nav, headings) {
  const links = headings.map((heading) => {
    const link = el('a', `toc__link${heading.tagName === 'H3' ? ' toc__link--sub' : ''}`, headingText(heading));
    link.href = `#${heading.id}`;
    nav.append(link);
    return link;
  });

  const moveMarker = (link) => {
    nav.style.setProperty('--marker-y', `${link.offsetTop}px`);
    nav.style.setProperty('--marker-h', `${link.offsetHeight}px`);
  };

  // The active heading is the last one that has scrolled past the header
  let current = -1;
  let queued = false;
  const update = () => {
    queued = false;
    const threshold = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) + 120;
    let index = 0;
    headings.forEach((heading, i) => {
      if (heading.getBoundingClientRect().top < threshold) index = i;
    });
    // At the very bottom, highlight the last heading
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      index = headings.length - 1;
    }
    if (index === current) return;
    links[current]?.classList.remove('is-active');
    links[index].classList.add('is-active');
    moveMarker(links[index]);
    current = index;
  };

  window.addEventListener('scroll', () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  window.addEventListener('resize', () => links[current] && moveMarker(links[current]));
  update();
}

export function initToc() {
  const sections = [...document.querySelectorAll('.doc-section')];
  const pills = document.querySelector('[data-section-pills]');
  const nav = document.querySelector('[data-toc]');

  if (pills) buildPills(pills, sections);

  const headings = [...document.querySelectorAll('.prose h2[id], .prose h3[id]')];
  if (nav && headings.length) buildToc(nav, headings);

  addAnchors();
}
