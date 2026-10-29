// Entry point. Each feature lives in its own module under ./modules/.
import { initTheme } from './modules/theme.js';
import { initHeader } from './modules/header.js';
import { initSidebar } from './modules/sidebar.js';
import { initCodeBlocks } from './modules/code-blocks.js';
import { initToc } from './modules/toc.js';
import { initLightbox } from './modules/lightbox.js';
import { initSearch } from './modules/search.js';
import { initReveal } from './modules/reveal.js';
import { initGlow } from './modules/glow.js';
import { initCounters } from './modules/counters.js';
import { initCat } from './modules/cat.js';

const features = [
  initTheme,
  initHeader,
  initSidebar,
  initCodeBlocks,
  initToc,
  initLightbox,
  initSearch,
  initReveal,
  initGlow,
  initCounters,
  initCat,
];

// One broken feature should never take the others down with it.
for (const init of features) {
  try {
    init();
  } catch (error) {
    console.error(`[site] ${init.name} failed`, error);
  }
}
