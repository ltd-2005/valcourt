import '@fontsource-variable/inter-tight';
import '@fontsource-variable/instrument-sans';
// static Inter Tight Bold for outlined words: its outlines have no overlapping contours, unlike the variable font's
import '@fontsource/inter-tight/700.css';
import '../css/base.css';
import '../css/layout.css';
import '../css/home.css';
import '../css/pages.css';
import '../css/fx.css';

import {
  ScrollTrigger, reduced, initScroll, initSplits, initReveals, openReveals, initCovers, initHeader, initMenu,
  pageIntro, initTransitions, initScrollbar, initMagnetic, cursor, initFooter, initMarquees, initForms,
} from './core.js';
import {
  heroIntro, initHero, initShrink, initBuildingIndex, initScatter, initResidences, initHGallery, initAccordion, initLife,
  initNumbers, initEstateMap, initServices, initFloatCards, initTilt, initRails, initPeople, initTestimonials, initQuartier, initMisc,
} from './components.js';
import { initHalftone, initKinetic, initPointerParallax, initGhosts } from './fx.js';
import { initSound } from './sound.js';
import { initPhotos, criticalPhotos, registerPhotoCache } from './photos.js';

document.documentElement.classList.add('js');
if (reduced) document.documentElement.classList.add('no-motion');
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.scrollTo(0, 0);

async function start() {
  initPhotos(); // before anything moves the layout: the first screen is measured as the visitor sees it
  const critical = criticalPhotos(2600);
  registerPhotoCache(document.body.dataset.base || '/');
  // measure lines only once the two typefaces are ready
  try { await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 2500))]); } catch (e) { /* fonts API missing */ }
  initScroll();
  initSplits();
  initHeader();
  initMenu();
  initTransitions();
  initSound();
  initScrollbar();
  initForms();
  cursor.init();
  initFooter();
  // layout-affecting pieces first so every later trigger measures the right positions
  initHero();
  initShrink();
  initHGallery();
  initCovers();
  initBuildingIndex();
  initScatter();
  initResidences();
  initAccordion();
  initLife();
  initNumbers();
  initEstateMap();
  initFloatCards();
  initTilt();
  initRails();
  initPeople();
  initTestimonials();
  initQuartier();
  initServices();
  initMarquees();
  initMagnetic();
  initPointerParallax();
  initGhosts();
  initHalftone();
  initReveals();
  ScrollTrigger.refresh();
  // only what plays as the page opens is left for that moment
  pageIntro(() => {
    initKinetic();
    heroIntro();
    initMisc();
    openReveals();
  }, critical);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
else start();
