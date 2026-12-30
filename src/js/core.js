// Core motion system: smooth scroll, line splitting, reveals, header, transitions, cursor, footer curtain.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { sfx } from './sound.js';

gsap.registerPlugin(ScrollTrigger);

export const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
export const EASE = 'expo.out';
export let lenis = null;

export const $ = (s, c = document) => c.querySelector(s);
export const $$ = (s, c = document) => [...c.querySelectorAll(s)];

// ------------------------------------------------------------ smooth scroll
export function initScroll() {
  if (reduced) return;
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true });
  window.__l = lenis;
  // One ScrollTrigger pass per frame: while Lenis glides, the browser's own scroll event reports the same movement a
  // second time, after the tweens have written their styles, and reading the position then forced a full style pass.
  // Window scroll listeners therefore miss the glide: anything that must hear every scroll uses lenis.on('scroll').
  document.addEventListener('scroll', (e) => { if (e.target === document && lenis.isScrolling === 'smooth') e.stopImmediatePropagation(); }, { capture: true, passive: true });
  lenis.on('scroll', ScrollTrigger.update);
  // prioritised: Lenis scrolls before GSAP renders its tweens, so window.scrollTo meets clean layout and the
  // scrubbed tweens ScrollTrigger sets from the new position render in the same frame
  gsap.ticker.add((t) => lenis.raf(t * 1000), false, true);
  gsap.ticker.lagSmoothing(0);
}
ScrollTrigger.config({ ignoreMobileResize: true });
gsap.config({ force3D: 'auto' }); // a GPU layer while a tween runs, given back when it ends
if (document.readyState !== 'complete') window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });

/** Calls fn(true/false) when el comes into or leaves the screen (with a margin), so hidden loops can idle. */
export function onVisible(el, fn, margin = '10% 0px') {
  const io = new IntersectionObserver((es) => es.forEach((e) => fn(e.isIntersecting)), { rootMargin: margin });
  io.observe(el);
  return io;
}
export const scrollTo = (y) => (lenis ? lenis.scrollTo(y, { duration: 1.6 }) : window.scrollTo({ top: typeof y === 'number' ? y : 0, behavior: 'smooth' }));

// ------------------------------------------------------------ line splitting
const store = new WeakMap();
// Three steps, so many titles can be split with a single layout: wrap every word, measure them all, then build the lines.
export function splitLines(el) { return buildLines(el, groupLines(el, wrapWords(el))); }
function wrapWords(el) {
  if (!store.has(el)) store.set(el, el.innerHTML);
  else el.innerHTML = store.get(el);
  const units = [];
  // a word that touches the unit before it (no space between), like the full stop after an emphasised word
  const glued = (n) => { const p = n.previousSibling; return !!p && p.nodeType === 1 && p.tagName !== 'BR'; };
  const walk = (node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const parts = n.textContent.split(/(\s+)/);
        const frag = document.createDocumentFragment();
        let first = glued(n);
        parts.forEach((p) => {
          if (!p) return;
          if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); first = false; }
          else { const s = document.createElement('span'); s.className = 'w'; s.textContent = p; s.style.display = 'inline-block'; if (first) s.dataset.glue = '1'; first = false; frag.appendChild(s); units.push(s); }
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName === 'BR') {
        units.push(n);
      } else if (n.nodeType === 1 && n.classList.contains('em')) {
        // emphasised phrases are split word by word too, so they wrap and reveal with their own line
        const frag = document.createDocumentFragment();
        let first = glued(n);
        n.textContent.split(/(\s+)/).forEach((p) => {
          if (!p) return;
          if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); first = false; }
          else { const s = n.cloneNode(false); s.classList.add('w'); s.textContent = p; s.style.display = 'inline-block'; if (first) s.dataset.glue = '1'; first = false; frag.appendChild(s); units.push(s); }
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) {
        units.push(n);
      }
    });
  };
  walk(el);
  return units;
}
// group by vertical position (reads layout only)
function groupLines(el, units) {
  const lines = [];
  let current = null, lastTop = null;
  const tol = parseFloat(getComputedStyle(el).fontSize) * 0.45;
  units.forEach((u) => {
    if (u.tagName === 'BR') { current = null; lastTop = null; return; }
    const r = u.getBoundingClientRect();
    const top = r.top + r.height / 2;
    if (lastTop === null || Math.abs(top - lastTop) > tol) { current = []; lines.push(current); lastTop = top; }
    current.push(u);
  });
  return lines;
}
function buildLines(el, lines) {
  el.innerHTML = '';
  lines.forEach((line) => {
    const l = document.createElement('span'); l.className = 'line';
    const inner = document.createElement('span'); inner.className = 'line-inner';
    line.forEach((u, i) => { if (i > 0 && !(u.dataset && u.dataset.glue)) inner.appendChild(document.createTextNode(' ')); inner.appendChild(u); });
    l.appendChild(inner); el.appendChild(l);
  });
  el.classList.add('is-split');
  return $$('.line-inner', el);
}

export function initSplits() {
  const els = $$('[data-split]');
  const units = els.map(wrapWords), lines = els.map((el, i) => groupLines(el, units[i]));
  els.forEach((el, i) => buildLines(el, lines[i]));
  let w = window.innerWidth;
  window.addEventListener('resize', debounce(() => {
    if (Math.abs(window.innerWidth - w) < 40) return;
    w = window.innerWidth;
    els.forEach((el) => { const shown = el.dataset.shown; const inners = splitLines(el); if (shown || reduced) { gsap.set(inners, { yPercent: 0, y: 0 }); el.classList.add('is-revealed'); } });
    ScrollTrigger.refresh();
  }, 250));
}

export function revealLines(el, delay = 0) {
  el.dataset.shown = '1';
  return gsap.to($$('.line-inner', el), { y: 0, yPercent: 0, duration: 1.3, ease: EASE, stagger: 0.085, delay, onComplete: () => el.classList.add('is-revealed') });
}

// ------------------------------------------------------------ reveals
// The reveals are set up under the welcome screen and wait here until it opens, so the opening itself has little to do.
let queue = [];
export const whenOpen = (fn) => () => (queue ? queue.push(fn) : fn());
export function openReveals() { const q = queue || []; queue = null; q.forEach((fn) => fn()); }
/** Anything that carries a photo is revealed in half the time of text. */
const hasPhoto = (el) => !!el.querySelector('.media');
export function initReveals(skipSelector = '[data-intro]') {
  if (reduced) {
    $$('[data-split] .line-inner').forEach((l) => (l.style.transform = 'none'));
    gsap.set('[data-fade], [data-clip]', { clearProps: 'all', opacity: 1 });
    return;
  }
  $$('[data-split]').forEach((el) => {
    if (el.closest(skipSelector)) return;
    ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: whenOpen(() => revealLines(el)) });
  });
  $$('[data-fade]').forEach((el) => {
    ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: whenOpen(() => gsap.to(el, { opacity: 1, y: 0, duration: hasPhoto(el) ? 0.65 : 1.3, ease: EASE, delay: (el.dataset.delay || 0) * 1 })) });
  });
  $$('[data-stagger]').forEach((el) => {
    const kids = [...el.children];
    gsap.set(kids, { opacity: 0, y: 24 });
    ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: whenOpen(() => gsap.to(kids, { opacity: 1, y: 0, duration: 1.1, ease: EASE, stagger: 0.06 })) });
  });
  $$('[data-clip]').forEach((el) => {
    const inner = $('.media-inner', el) || el.firstElementChild;
    ScrollTrigger.create({
      trigger: el, start: 'top 88%', once: true,
      onEnter: whenOpen(() => {
        gsap.to(el, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.75, ease: 'expo.inOut' });
        if (inner) gsap.fromTo(inner, { scale: 1.3 }, { scale: 1, duration: 1, ease: EASE });
      }),
    });
  });
  // parallax inside media frames
  $$('.media-inner').forEach((inner) => {
    const s = parseFloat(inner.dataset.speed || 0);
    if (!s) return;
    const amt = Math.min(s * 45, 7);
    gsap.fromTo(inner, { yPercent: -amt }, { yPercent: amt, ease: 'none', scrollTrigger: { trigger: inner.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

// ------------------------------------------------------------ sections that slide over the previous one
export function initCovers() {
  if (reduced) return;
  $$('[data-cover]').forEach((el) => {
    const prev = el.previousElementSibling;
    if (!prev) return;
    const dim = document.createElement('div');
    dim.className = 'is-covered-dim';
    prev.style.position = prev.style.position || 'relative';
    prev.appendChild(dim);
    const tl = gsap.timeline({ scrollTrigger: {
      trigger: el,
      // When the section already starts inside the first screen (a short page head), 'top bottom' lies before scroll 0,
      // so the cover was part way through on arrival: the head sat pushed down, half hidden and dimmed grey.
      // Start the cover at scroll 0 at the earliest, so every page opens with its head fully visible.
      start: () => Math.max(0, el.getBoundingClientRect().top + window.scrollY - window.innerHeight),
      end: 'top top',
      scrub: true,
      invalidateOnRefresh: true,
    } });
    // A section with a pinned panel inside (the gardens gallery) must not be transformed itself: a transform on an
    // ancestor turns the panel's position: fixed into "fixed to that ancestor", and for a frame or two at the end of
    // the pin the panel jumped a full screen up, leaving the page blank. The panel itself is ScrollTrigger's to move,
    // so its children carry the drift instead.
    const pin = prev.querySelector('.hg-pin');
    const target = pin ? [...pin.children] : prev;
    tl.to(target, { y: () => window.innerHeight * 0.55, ease: 'none' }, 0).to(dim, { opacity: 0.55, ease: 'none' }, 0);
  });
}

// ------------------------------------------------------------ header
export function initHeader() {
  const header = $('[data-header]');
  if (!header) return;
  // the section you are in keeps its underline
  const here = location.pathname;
  $$('[data-nav-link]', header).forEach((a) => {
    const p = new URL(a.href, location.href).pathname;
    if (here.startsWith(p)) { a.classList.add('is-current'); a.setAttribute('aria-current', 'page'); }
  });
  // The theme under the header, read once per frame at most, at the start of the frame while layout is still clean.
  // It reads the boxes of the themed sections instead of hit testing the page: elementsFromPoint inside the scroll
  // event forced a full style and layout pass every frame, and even at the start of the frame it cost ~1 ms.
  let compact = null, dark = null, dirty = true, switching = 0;
  const skip = '[data-header], [data-menu], .loader, .transition, .float-card, .filters, .portrait-follow';
  const zones = $$('[data-theme]').filter((z) => !z.closest(skip))
    .map((z, i) => { let d = 0; for (let p = z.parentElement; p; p = p.parentElement) if (p.dataset && p.dataset.theme) d++; return { z, d, i, foot: z.matches('footer, footer *') }; })
    // the page sits on top of the footer curtain, the innermost section wins, and a later section slides over an
    // earlier one (covers), so it wins too
    .sort((x, y) => (x.foot - y.foot) || (y.d - x.d) || (y.i - x.i));
  const probe = () => {
    if (!dirty) return;
    dirty = false;
    const c = window.scrollY > 40;
    if (c !== compact) header.classList.toggle('is-compact', (compact = c));
    const x = Math.max(window.innerWidth * 0.5, 10);
    let theme = 'light';
    for (const { z } of zones) {
      const r = z.getBoundingClientRect();
      if (r.top <= 30 && r.bottom > 30 && r.left <= x && r.right > x && r.height) { theme = z.dataset.theme; break; }
    }
    const d = theme === 'dark';
    if (d !== dark) {
      if (dark !== null) { header.classList.add('is-switching'); clearTimeout(switching); switching = setTimeout(() => header.classList.remove('is-switching'), 600); }
      header.classList.toggle('is-dark', (dark = d));
    }
  };
  const mark = () => (dirty = true);
  probe();
  if (lenis) { lenis.on('scroll', mark); gsap.ticker.add(probe, false, true); } // prioritised: runs before lenis.raf
  else window.addEventListener('scroll', () => { if (!dirty) { dirty = true; requestAnimationFrame(probe); } }, { passive: true });
  window.addEventListener('resize', () => { dirty = true; probe(); });
  ScrollTrigger.addEventListener('refresh', () => { dirty = true; probe(); });
}

// ------------------------------------------------------------ menu
export function initMenu() {
  const btn = $('[data-menu-btn]'), menu = $('[data-menu]');
  if (!btn || !menu) return;
  const bg = $('.menu-bg', menu), links = $$('.menu-link-inner', menu), foot = $('.menu-foot', menu), contact = $('.menu-contact', menu);
  let open = false;
  const tl = gsap.timeline({ paused: true })
    .set(menu, { visibility: 'visible' })
    // y: 0 matters: GSAP otherwise reads the CSS translateY(-101%) as a pixel offset and the panel never arrives
    .fromTo(bg, { y: 0, yPercent: -101 }, { y: 0, yPercent: 0, duration: 0.9, ease: 'expo.inOut' })
    .fromTo(links, { y: 0, yPercent: 105 }, { y: 0, yPercent: 0, duration: 1, ease: EASE, stagger: 0.05 }, '-=0.35')
    .fromTo([contact, foot], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.8, ease: EASE }, '-=0.8');
  const toggle = (state = !open) => {
    open = state;
    document.body.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open);
    menu.setAttribute('aria-hidden', !open);
    sfx.menu(open);
    if (open) { lenis?.stop(); tl.timeScale(1).play(); }
    else { lenis?.start(); tl.timeScale(1.6).reverse(); }
  };
  btn.addEventListener('click', () => toggle());
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && open) toggle(false); });
}

// ------------------------------------------------------------ page transitions and loader
const TKEY = 'valcourt-transition';
const store_ = { get: (k) => { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) { /* blocked */ } }, del: (k) => { try { sessionStorage.removeItem(k); } catch (e) { /* blocked */ } } };
export function pageIntro(onReady, critical = Promise.resolve()) {
  const panel = $('[data-transition]');
  const loader = $('[data-loader]');
  const fromTransition = store_.get(TKEY);
  store_.del(TKEY);
  // turning transitions on restyles the whole page, so it happens while the welcome word stands still, not as the screen opens
  const settle = () => document.documentElement.classList.add('is-settled');
  const done = () => { settle(); document.body.classList.remove('is-loading'); document.documentElement.classList.add('is-loaded'); onReady(); };
  if (reduced) { document.documentElement.classList.remove('from-t'); loader?.remove(); done(); return; }
  if (fromTransition) {
    loader?.remove();
    // y: 0 matters (as in the menu): GSAP otherwise reads the panel's CSS translateY(100%) as a pixel offset,
    // which cancels the -100% and leaves the new page covered for good
    gsap.set(panel, { y: 0, yPercent: 0 });
    critical.then(() => gsap.to(panel, { y: 0, yPercent: -100, duration: 1.1, ease: 'expo.inOut', delay: 0.05, onStart: () => { sfx.wipeIn(); done(); }, onComplete: () => document.documentElement.classList.remove('from-t') }));
    return;
  }
  // the welcome screen plays on every fresh load and reload (links inside the site use the panel above instead)
  if (loader) {
    const letters = $$('.loader-word span', loader), bar = $('.loader-bar i', loader);
    // the word rises into place letter by letter and the bar fills while the first-screen photos load;
    // once both are done (2.6 s at most for the photos) the word lifts away and the screen opens upward
    const out = gsap.timeline({ paused: true, onComplete: () => loader.remove() })
      .to(letters, { y: 0, yPercent: -110, duration: 0.7, ease: 'expo.in', stagger: 0.03 }, 0.35)
      .to(loader, { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut', onStart: done }, '-=0.3');
    const intro = gsap.timeline()
      .fromTo(letters, { y: 0, yPercent: 110 }, { y: 0, yPercent: 0, duration: 1.2, ease: EASE, stagger: 0.06 })
      .to(bar, { scaleX: 1, duration: 1.4, ease: 'power2.inOut' }, 0.1);
    Promise.all([critical, new Promise((r) => intro.eventCallback('onComplete', r))]).then(() => { settle(); out.play(); });
    return;
  }
  loader?.remove();
  critical.then(done);
}

export function initTransitions() {
  const panel = $('[data-transition]');
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a || e.defaultPrevented || reduced) return;
    if (a.hasAttribute('data-noop')) { e.preventDefault(); return; }
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;
    if (url.pathname === location.pathname && url.hash) return;
    e.preventDefault();
    sessionStorage.setItem(TKEY, '1');
    lenis?.stop();
    sfx.wipeOut();
    gsap.fromTo(panel, { y: 0, yPercent: 100 }, { y: 0, yPercent: 0, duration: 0.85, ease: 'expo.inOut', onComplete: () => { location.href = url.href; } });
  });
  window.addEventListener('pageshow', (e) => { if (e.persisted) { gsap.set(panel, { y: 0, yPercent: 100 }); lenis?.start(); document.body.classList.remove('menu-open'); } });
}

// ------------------------------------------------------------ scrollbar, magnetic buttons, cursor
export function initScrollbar() {
  const bar = $('[data-scrollbar] i');
  if (!bar) return;
  // page height is cached (ResizeObserver), so the scroll handler never reads layout after ScrollTrigger's writes
  let t, docH = document.documentElement.scrollHeight, vh = window.innerHeight, h = 0, on = false;
  const measure = () => { docH = document.documentElement.scrollHeight; vh = window.innerHeight; };
  new ResizeObserver(measure).observe(document.body);
  window.addEventListener('resize', measure);
  const upd = () => {
    const max = docH - vh;
    const nh = Math.round(Math.max(40, (vh / docH) * vh));
    if (nh !== h) bar.style.height = (h = nh) + 'px';
    bar.style.transform = `translate3d(0,${(((lenis ? lenis.animatedScroll : window.scrollY) / Math.max(max, 1)) * (vh - h)).toFixed(1)}px,0)`;
    if (!on) { on = true; document.documentElement.classList.add('is-scrolling'); }
    clearTimeout(t); t = setTimeout(() => { on = false; document.documentElement.classList.remove('is-scrolling'); }, 900);
  };
  if (lenis) lenis.on('scroll', upd); else window.addEventListener('scroll', upd, { passive: true });
}

// Buttons stay where they are: hover is handled in CSS (colour dissolve, text roll, hard shadow).
export function initMagnetic() {}

export const cursor = (() => {
  let el, xTo, yTo, shown = false;
  return {
    init() {
      el = $('[data-cursor]');
      if (!el || !finePointer) return;
      xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3' });
      yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3' });
      window.addEventListener('pointermove', (e) => { xTo(e.clientX); yTo(e.clientY); });
    },
    show(label = 'Drag') { if (!el || shown) return; shown = true; $('.cursor-label', el).textContent = label; gsap.to(el, { scale: 1, duration: 0.5, ease: EASE }); },
    hide() { if (!el || !shown) return; shown = false; gsap.to(el, { scale: 0, duration: 0.4, ease: EASE }); },
    press(on) { if (el) gsap.to(el, { scale: on ? 0.8 : 1, duration: 0.3 }); },
  };
})();

// ------------------------------------------------------------ footer curtain and wordmark
export function initFooter() {
  const footer = $('.site-footer'), wrap = $('[data-page-wrap]');
  if (!footer || !wrap) return;
  const win = $('[data-ft-window]', footer), dots = $('.ft-dots', footer), photo = $('[data-ft-photo]', footer), stage = $('[data-ft-stage]', footer);
  const letters = $$('[data-ft-l]', footer);
  const setup = () => {
    const fh = footer.offsetHeight;
    const curtain = !reduced && fh < window.innerHeight * 0.98;
    footer.classList.toggle('is-curtain', curtain);
    wrap.classList.toggle('has-curtain', curtain);
    wrap.style.setProperty('--footer-h', fh + 'px');
  };
  setup();
  window.addEventListener('resize', debounce(() => { setup(); ScrollTrigger.refresh(); }, 200));
  $('[data-to-top]', footer)?.addEventListener('click', () => scrollTo(0));
  // the fixed footer sits under the page: keep it hidden, and its drift and pointer work idle, until the page lifts off it
  let footerLive = false;
  ScrollTrigger.create({ trigger: wrap, start: 'bottom bottom+=200', end: 'max', onToggle: (st) => { footerLive = st.isActive; footer.classList.toggle('is-live', st.isActive); } });
  if (reduced) { if (win) win.style.clipPath = 'none'; return; }
  const phone = () => window.innerWidth < 900;
  // the arch opens to the full stage, the dots dissolve, the letters climb at different speeds
  const tl = gsap.timeline({ scrollTrigger: { trigger: wrap, start: 'bottom bottom', end: () => `bottom ${Math.max(0, window.innerHeight - footer.offsetHeight)}px`, scrub: 0.6, invalidateOnRefresh: true } });
  tl.fromTo(win, { clipPath: () => (phone() ? 'inset(10% 18% 0% 18% round 30vw 30vw 0vw 0vw)' : 'inset(14% 36% 0% 36% round 16vw 16vw 0vw 0vw)') }, { clipPath: 'inset(0% 0% 0% 0% round 0vw 0vw 0vw 0vw)', ease: 'power2.inOut' }, 0)
    .fromTo(dots, { '--dot': '2.6px' }, { '--dot': '0.7px', ease: 'none' }, 0)
    .fromTo($('.footer-inner', footer), { yPercent: -10 }, { yPercent: 0, ease: 'none' }, 0);
  letters.forEach((l, i) => tl.fromTo(l, { yPercent: 60 + (i % 3) * 50 }, { yPercent: 0, ease: 'power2.out' }, 0));
  // pointer: letters thicken near the pointer and the photo leans away from it
  if (!finePointer) return;
  const lx = letters.map((l) => ({ l, x: gsap.quickTo(l, 'x', { duration: 1.2, ease: 'power3' }), w: 420 }));
  const px = gsap.quickTo(photo, 'x', { duration: 1.6, ease: 'power3' }), py = gsap.quickTo(photo, 'y', { duration: 1.6, ease: 'power3' });
  let mx = null, my = null;
  stage.addEventListener('pointermove', (e) => {
    mx = e.clientX; my = e.clientY;
    const nx = e.clientX / window.innerWidth - 0.5, r = stage.getBoundingClientRect(), ny = (e.clientY - r.top) / r.height - 0.5;
    px(-nx * 40); py(-ny * 30);
    lx.forEach((o) => o.x(nx * 30 * parseFloat(o.l.dataset.depth)));
  });
  stage.addEventListener('pointerleave', () => { mx = null; px(0); py(0); lx.forEach((o) => o.x(0)); });
  gsap.ticker.add(() => {
    if (!footerLive) return;
    const rects = mx !== null ? lx.map((o) => o.l.getBoundingClientRect()) : null; // read everything first
    lx.forEach((o, i) => {
      let target = 420;
      if (rects) { const r = rects[i]; const d = Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2)); target = 420 + 480 * Math.max(0, 1 - d / 420); }
      if (Math.abs(target - o.w) < 0.5) return; // settled: no write
      o.w += (target - o.w) * 0.12;
      o.l.style.fontVariationSettings = `'wght' ${o.w.toFixed(0)}`;
    });
  });
}

// ------------------------------------------------------------ marquees driven by scroll velocity
export function initMarquees() {
  const marquees = $$('[data-marquee]');
  if (!marquees.length) return;
  const state = marquees.map((m) => {
    const t = $('.marquee-track', m), seq = $('.mq-seq', t);
    return { m, t, seq, x: 0, w: 0, px: null, words: $$('.mq-word', m) };
  });
  const measure = () => state.forEach((s) => (s.w = s.seq ? s.seq.offsetWidth : s.t.scrollWidth / 2));
  measure();
  const ro = new ResizeObserver(() => measure());
  state.forEach((s) => { if (s.seq) ro.observe(s.seq); s.live = true; onVisible(s.m, (v) => (s.live = v), '0px'); });
  // pointer: words near the pointer grow heavier, which pushes the rest of the line along
  state.forEach((s) => {
    s.m.addEventListener('pointermove', (e) => { s.px = e.clientX; s.py = e.clientY; });
    s.m.addEventListener('pointerleave', () => { s.px = null; });
  });
  let dir = -1;
  gsap.ticker.add(() => {
    const v = lenis ? lenis.velocity : 0;
    if (v > 0.5) dir = -1; else if (v < -0.5) dir = 1;
    const speed = reduced ? 0 : (0.6 + Math.min(Math.abs(v), 60) * 0.35) * dir;
    state.forEach((s) => {
      if (!s.w || !s.live) return;
      const hovering = s.px !== null;
      s.x += hovering ? speed * 0.25 : speed;
      if (s.x <= -s.w) s.x += s.w;
      if (s.x > 0) s.x -= s.w;
      s.t.style.transform = `translate3d(${s.x}px,0,0)`;
      if (hovering || s.hot) {
        s.hot = hovering;
        const rects = hovering ? s.words.map((w) => w.getBoundingClientRect()) : null; // read everything first
        s.words.forEach((w, k) => {
          let target = 480;
          if (hovering) {
            const r = rects[k];
            const d = s.px < r.left ? r.left - s.px : s.px > r.right ? s.px - r.right : 0;
            target = 480 + 420 * Math.max(0, 1 - d / 260);
            w.classList.toggle('is-hot', d === 0 && s.py > r.top && s.py < r.bottom);
          } else w.classList.remove('is-hot');
          const cur = w._wg || 480;
          if (Math.abs(target - cur) < 0.5) return;
          const next = cur + (target - cur) * 0.18;
          w._wg = next;
          w.style.fontVariationSettings = `'wght' ${next.toFixed(0)}`;
        });
      }
    });
  });
}

// ------------------------------------------------------------ forms (no network: confirmation only)
export function initForms() {
  $$('[data-news]').forEach((f) => f.addEventListener('submit', (e) => { e.preventDefault(); if (f.checkValidity()) f.classList.add('is-done'); }));
  $$('[data-visit-form]').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault();
    let ok = true;
    $$('input[required]', f).forEach((i) => { const bad = !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)); i.closest('.field').classList.toggle('is-invalid', bad); if (bad) ok = false; });
    if (ok) { f.classList.add('is-done'); ScrollTrigger.refresh(); }
  }));
}

export function debounce(fn, ms) { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; }
export { gsap, ScrollTrigger };
