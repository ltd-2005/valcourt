// Photo loading: the first screen first, then everything within two screens, then the rest nearest-first,
// so photos are in before the scroll reaches them. Below-the-fold photos ship their srcset held in
// data-srcset (see scripts/generate.mjs), so the browser cannot start them all at once on a slow link.

const conn = navigator.connection || {};
const saveData = !!conn.saveData || /(^|-)2g/.test(conn.effectiveType || '');
// the head script (HEAD_SCRIPT in scripts/generate.mjs) decides first, so the first-screen photos and the rest agree
export const slowNet = typeof window.__vslow === 'boolean' ? window.__vslow : /[?&]slow\b/.test(location.search) || saveData || /3g/.test(conn.effectiveType || '') || (conn.downlink > 0 && conn.downlink < 3);
let dprCap = slowNet ? 1 : 2; // slow links get 1x first, then sharpen to 2x

const HOLD = 'data-srcset';
const frameOf = (img) => img.closest('.media, .inl, .mq-pill, picture') || img;
const srcOf = (img) => img.parentElement.querySelector('source');

function needWidth(img) {
  // the width the photo is drawn at, allowing for object-fit: cover in a frame of another shape
  const r = img.getBoundingClientRect();
  let w = r.width, h = r.height;
  if (!w) { const f = frameOf(img).getBoundingClientRect(); w = f.width; h = f.height; }
  if (!w) { w = Math.min(innerWidth, 900) * 0.5; h = 0; }
  const ratio = (+img.getAttribute('width') || 4) / (+img.getAttribute('height') || 5);
  return Math.max(w, h * ratio);
}
function sizesFor(img) {
  const dpr = devicePixelRatio || 1;
  // cap at dprCap, and allow a 10% upscale so an 820px slot at 2x does not jump to the next file
  return Math.max(64, Math.round((needWidth(img) * Math.min(dpr, dprCap)) / dpr * 0.9));
}
function pickFor(img, sizePx) {
  const ws = (img.dataset.w || '').split(',').map(Number).filter(Boolean);
  const need = sizePx * (devicePixelRatio || 1);
  return ws.find((w) => w >= need) || ws[ws.length - 1];
}
function setSizes(img) {
  const px = sizesFor(img);
  img._pick = pickFor(img, px);
  const s = srcOf(img);
  if (s) s.sizes = px + 'px'; // the source first, or the browser starts a bigger file for an instant
  img.sizes = px + 'px';
}
function release(img) {
  [srcOf(img), img].forEach((el) => {
    if (el && el.hasAttribute(HOLD)) { el.setAttribute('srcset', el.getAttribute(HOLD)); el.removeAttribute(HOLD); }
  });
}
// resolve once loaded and decoded, so the photo fades in whole instead of painting in strips
const settle = (img) => new Promise((res) => {
  const done = () => { img.classList.add('is-in'); res(); };
  const ok = () => (img.decode ? img.decode().then(done, done) : done());
  if (img.complete && img.naturalWidth) ok();
  else { img.addEventListener('load', ok, { once: true }); img.addEventListener('error', done, { once: true }); }
});
function fetchNow(img, high = false) {
  if (img._p) { if (high) img.fetchPriority = 'high'; return img._p; }
  setSizes(img);
  img.fetchPriority = high ? 'high' : 'low';
  img.loading = 'eager';
  release(img);
  return (img._p = settle(img));
}
// on screen and really shown: the closed menu and inactive accordion images sit in the viewport but are hidden
const shown = (el) => (el.checkVisibility ? el.checkVisibility({ visibilityProperty: true, opacityProperty: true }) : !el.closest('.menu'));
const onScreen = (img) => {
  const f = frameOf(img), r = f.getBoundingClientRect();
  return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth && shown(f);
};
const idle = window.requestIdleCallback ? (f) => requestIdleCallback(f, { timeout: 400 }) : (f) => setTimeout(f, 50);

/** Photos the first screen needs (the hero, a page header): resolves when they are in, or after `cap` ms. */
export function criticalPhotos(cap = 2600) {
  const eager = [...document.querySelectorAll('img[data-eager]')];
  return Promise.race([Promise.all(eager.map(settle)), new Promise((r) => setTimeout(r, cap))]);
}

export function initPhotos() {
  const eager = [...document.querySelectorAll('img[data-eager]')].map(settle);
  const imgs = [...document.querySelectorAll(`img[${HOLD}]`)];
  if (!imgs.length) return;
  // 1. what is on screen now, at high priority
  const now = imgs.filter(onScreen);
  // everything else waits for these and for the page-header photos, 2.5 s at most
  const first = Promise.race([Promise.all([...eager, ...now.map((i) => fetchNow(i, true))]), new Promise((r) => setTimeout(r, 2500))]);
  // 2. anything within two screens in any direction (marquees and rails move sideways) once the first screen is in;
  //    a photo that scrolls into view while held starts at once
  const near = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    near.unobserve(e.target);
    (byFrame.get(e.target) || []).forEach((i) => (onScreen(i) ? fetchNow(i, true) : first.then(() => fetchNow(i))));
  }), { rootMargin: '200% 200% 200% 200%' });
  const byFrame = new Map();
  const seen = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting && shown(e.target)) { seen.unobserve(e.target); (byFrame.get(e.target) || []).forEach((i) => fetchNow(i, true)); }
  }));
  imgs.forEach((i) => {
    near.observe(frameOf(i));
    const f = frameOf(i); if (!byFrame.has(f)) { byFrame.set(f, []); seen.observe(f); } byFrame.get(f).push(i);
  });
  // 3. after load, everything else, nearest first, three at a time (not on Save-Data or 2G)
  const loaded = new Promise((r) => (document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true })));
  Promise.all([first, loaded]).then(() => idle(() => {
    if (saveData) return;
    const mid = innerHeight / 2;
    const q = imgs.filter((i) => !i._p).map((i) => { const r = frameOf(i).getBoundingClientRect(); return { i, d: Math.abs(r.top + r.height / 2 - mid) + Math.abs(r.left + r.width / 2 - innerWidth / 2) * 0.5 }; })
      .sort((a, b) => a.d - b.d).map((x) => x.i);
    let running = 0;
    const next = () => {
      while (running < 3 && q.length) {
        const i = q.shift(); if (i._p) continue;
        running++; fetchNow(i).then(() => { running--; setTimeout(next, 30); });
      }
      if (!running && !q.length) sharpen();
    };
    next();
  }));
  // 4. slow links: once every photo is in at 1x, sharpen to 2x one at a time, nearest first
  let sharpened = false;
  function sharpen() {
    if (sharpened || !slowNet || saveData || (devicePixelRatio || 1) <= 1) return;
    sharpened = true; dprCap = 2;
    // the first-screen photos first: same sizes as the head script would give a fast link
    const k2 = Math.min(devicePixelRatio || 1, 2) / (devicePixelRatio || 1) * 0.9;
    const heads = window.__vsz ? [...document.querySelectorAll('img[data-eager][data-sizes]')] : [];
    const stepHead = () => {
      const i = heads.shift(); if (!i) return step();
      const before = i.currentSrc, z = window.__vsz(i.dataset.sizes, k2), s = srcOf(i);
      if (s) s.setAttribute('sizes', z); i.setAttribute('sizes', z);
      // a new file fires load; the same file fires nothing, so move on after a short wait either way
      let moved = false; const go = () => { if (!moved) { moved = true; setTimeout(stepHead, 30); } };
      i.addEventListener('load', go, { once: true }); i.addEventListener('error', go, { once: true });
      setTimeout(() => { if (i.currentSrc === before) go(); }, 400);
      setTimeout(go, 6000);
    };
    const mid = innerHeight / 2;
    const q = imgs.filter((i) => i._p).sort((a, b) => Math.abs(frameOf(a).getBoundingClientRect().top - mid) - Math.abs(frameOf(b).getBoundingClientRect().top - mid));
    const step = () => {
      const i = q.shift(); if (!i) return;
      const px = sizesFor(i), pick = pickFor(i, px);
      if (pick === i._pick) return step(); // the same file: nothing to wait for
      i._pick = pick;
      const s = srcOf(i); if (s) s.sizes = px + 'px'; i.sizes = px + 'px';
      const go = () => setTimeout(step, 30);
      i.addEventListener('load', go, { once: true }); i.addEventListener('error', go, { once: true });
    };
    stepHead();
  }
  // 5. a wider window may need bigger files
  let t;
  addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => imgs.forEach((i) => { if (i._p) { const px = sizesFor(i), pick = pickFor(i, px); if (pick > i._pick) { i._pick = pick; const s = srcOf(i); if (s) s.sizes = px + 'px'; i.sizes = px + 'px'; } } }), 300); });
}

/** Repeat visits: a small service worker serves photos from its own cache (GitHub Pages sends max-age=600). */
export function registerPhotoCache(base) {
  try {
    if (!('serviceWorker' in navigator) || window.top !== window) return;
    if (location.protocol !== 'https:' && location.hostname !== 'localhost') return;
    addEventListener('load', () => navigator.serviceWorker.register(base + 'sw.js', { scope: base }).catch(() => {}), { once: true });
  } catch (e) { /* blocked */ }
}
