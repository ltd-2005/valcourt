// Core motion system: smooth scroll, line splitting, reveals, header, transitions, cursor, footer curtain.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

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
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
export const scrollTo = (y) => (lenis ? lenis.scrollTo(y, { duration: 1.6 }) : window.scrollTo({ top: typeof y === 'number' ? y : 0, behavior: 'smooth' }));

// ------------------------------------------------------------ line splitting
const store = new WeakMap();
export function splitLines(el) {
  if (!store.has(el)) store.set(el, el.innerHTML);
  else el.innerHTML = store.get(el);
  const units = [];
  const walk = (node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const parts = n.textContent.split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach((p) => {
          if (!p) return;
          if (/^\s+$/.test(p)) frag.appendChild(document.createTextNode(' '));
          else { const s = document.createElement('span'); s.className = 'w'; s.textContent = p; s.style.display = 'inline-block'; frag.appendChild(s); units.push(s); }
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName === 'BR') {
        units.push(n);
      } else if (n.nodeType === 1) {
        units.push(n);
      }
    });
  };
  walk(el);
  // group by vertical position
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
  el.innerHTML = '';
  lines.forEach((line) => {
    const l = document.createElement('span'); l.className = 'line';
    const inner = document.createElement('span'); inner.className = 'line-inner';
    line.forEach((u, i) => { inner.appendChild(u); if (i < line.length - 1) inner.appendChild(document.createTextNode(' ')); });
    l.appendChild(inner); el.appendChild(l);
  });
  el.classList.add('is-split');
  return $$('.line-inner', el);
}

export function initSplits() {
  const els = $$('[data-split]');
  els.forEach((el) => splitLines(el));
  let w = window.innerWidth;
  window.addEventListener('resize', debounce(() => {
    if (Math.abs(window.innerWidth - w) < 40) return;
    w = window.innerWidth;
    els.forEach((el) => { const shown = el.dataset.shown; const inners = splitLines(el); if (shown || reduced) gsap.set(inners, { yPercent: 0, y: 0 }); });
    ScrollTrigger.refresh();
  }, 250));
}

export function revealLines(el, delay = 0) {
  el.dataset.shown = '1';
  return gsap.to($$('.line-inner', el), { y: 0, yPercent: 0, duration: 1.3, ease: EASE, stagger: 0.085, delay });
}

// ------------------------------------------------------------ reveals
export function initReveals(skipSelector = '[data-intro]') {
  if (reduced) {
    $$('[data-split] .line-inner').forEach((l) => (l.style.transform = 'none'));
    gsap.set('[data-fade], [data-clip]', { clearProps: 'all', opacity: 1 });
    return;
  }
  $$('[data-split]').forEach((el) => {
    if (el.closest(skipSelector)) return;
    ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => revealLines(el) });
  });
  $$('[data-fade]').forEach((el) => {
    ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: () => gsap.to(el, { opacity: 1, y: 0, duration: 1.3, ease: EASE, delay: (el.dataset.delay || 0) * 1 }) });
  });
  $$('[data-stagger]').forEach((el) => {
    const kids = [...el.children];
    gsap.set(kids, { opacity: 0, y: 24 });
    ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => gsap.to(kids, { opacity: 1, y: 0, duration: 1.1, ease: EASE, stagger: 0.06 }) });
  });
  $$('[data-clip]').forEach((el) => {
    const inner = $('.media-inner', el) || el.firstElementChild;
    ScrollTrigger.create({
      trigger: el, start: 'top 88%', once: true,
      onEnter: () => {
        gsap.to(el, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut' });
        if (inner) gsap.fromTo(inner, { scale: 1.3 }, { scale: 1, duration: 2, ease: EASE });
      },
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
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top bottom', end: 'top top', scrub: true } });
    tl.to(prev, { y: () => window.innerHeight * 0.55, ease: 'none' }, 0).to(dim, { opacity: 0.55, ease: 'none' }, 0);
  });
}

// ------------------------------------------------------------ header
export function initHeader() {
  const header = $('[data-header]');
  if (!header) return;
  let lastY = 0;
  const probe = () => {
    const y = window.scrollY;
    const vh = window.innerHeight;
    header.classList.toggle('is-compact', y > vh * 0.5);
    if (!document.body.classList.contains('menu-open')) header.classList.toggle('is-hidden', y > vh * 1.2 && y > lastY + 2);
    if (y < lastY - 2) header.classList.remove('is-hidden');
    lastY = y;
    // theme under the header
    header.style.pointerEvents = 'none';
    const hits = document.elementsFromPoint(Math.max(window.innerWidth * 0.5, 10), 30);
    header.style.pointerEvents = '';
    let theme = 'light';
    for (const h of hits) {
      if (h.closest('[data-header], [data-menu], .loader, .transition, .float-card, .filters, .portrait-follow')) continue;
      const t = h.closest('[data-theme]');
      if (t) { theme = t.dataset.theme; break; }
    }
    header.classList.toggle('is-dark', theme === 'dark');
  };
  probe();
  if (lenis) lenis.on('scroll', probe); else window.addEventListener('scroll', probe, { passive: true });
  window.addEventListener('resize', probe);
  ScrollTrigger.addEventListener('refresh', probe);
}

// ------------------------------------------------------------ menu
export function initMenu() {
  const btn = $('[data-menu-btn]'), menu = $('[data-menu]');
  if (!btn || !menu) return;
  const bg = $('.menu-bg', menu), links = $$('.menu-link-inner', menu), foot = $('.menu-foot', menu), contact = $('.menu-contact', menu);
  const previews = $$('[data-menu-preview]', menu);
  let open = false;
  const tl = gsap.timeline({ paused: true })
    .set(menu, { visibility: 'visible' })
    .fromTo(bg, { yPercent: -101 }, { yPercent: 0, duration: 0.9, ease: 'expo.inOut' })
    .fromTo(links, { yPercent: 105, filter: 'blur(6px)' }, { yPercent: 0, filter: 'blur(0px)', duration: 1, ease: EASE, stagger: 0.05 }, '-=0.35')
    .fromTo([contact, foot], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.8, ease: EASE }, '-=0.8');
  const toggle = (state = !open) => {
    open = state;
    document.body.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open);
    menu.setAttribute('aria-hidden', !open);
    if (open) { lenis?.stop(); previews[0]?.classList.add('is-active'); tl.timeScale(1).play(); }
    else { lenis?.start(); tl.timeScale(1.6).reverse(); }
  };
  btn.addEventListener('click', () => toggle());
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && open) toggle(false); });
  $$('[data-menu-link]', menu).forEach((a) => a.addEventListener('pointerenter', () => {
    previews.forEach((p) => p.classList.toggle('is-active', p.dataset.menuPreview === a.dataset.menuLink));
  }));
}

// ------------------------------------------------------------ page transitions and loader
const TKEY = 'valcourt-transition', LKEY = 'valcourt-seen';
export function pageIntro(onReady) {
  const panel = $('[data-transition]');
  const loader = $('[data-loader]');
  const fromTransition = sessionStorage.getItem(TKEY);
  sessionStorage.removeItem(TKEY);
  const done = () => { document.body.classList.remove('is-loading'); document.documentElement.classList.add('is-loaded'); onReady(); };
  if (reduced) { loader?.remove(); done(); return; }
  if (fromTransition) {
    loader?.remove();
    gsap.set(panel, { yPercent: 0 });
    gsap.to(panel, { yPercent: -100, duration: 1.1, ease: 'expo.inOut', delay: 0.1, onStart: done });
    return;
  }
  if (!sessionStorage.getItem(LKEY) && loader) {
    sessionStorage.setItem(LKEY, '1');
    const letters = $$('.loader-word span', loader), bar = $('.loader-bar i', loader);
    gsap.timeline({ onComplete: () => loader.remove() })
      .to(letters, { yPercent: -105, y: 0, duration: 1.1, ease: EASE, stagger: 0.05, startAt: { yPercent: 105 } })
      .to(bar, { scaleX: 1, duration: 1.2, ease: 'power2.inOut' }, 0.1)
      .to(letters, { yPercent: -210, duration: 0.8, ease: 'expo.in', stagger: 0.03 }, '+=0.15')
      .to(loader, { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut', onStart: done }, '-=0.35');
    return;
  }
  loader?.remove();
  done();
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
    gsap.fromTo(panel, { yPercent: 100 }, { yPercent: 0, duration: 0.85, ease: 'expo.inOut', onComplete: () => { location.href = url.href; } });
  });
  window.addEventListener('pageshow', (e) => { if (e.persisted) { gsap.set(panel, { yPercent: 100 }); lenis?.start(); document.body.classList.remove('menu-open'); } });
}

// ------------------------------------------------------------ scrollbar, magnetic buttons, cursor
export function initScrollbar() {
  const bar = $('[data-scrollbar] i');
  if (!bar) return;
  let t;
  const upd = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const h = Math.max(40, (window.innerHeight / document.documentElement.scrollHeight) * window.innerHeight);
    bar.style.height = h + 'px';
    bar.style.transform = `translateY(${(window.scrollY / Math.max(max, 1)) * (window.innerHeight - h)}px)`;
    document.documentElement.classList.add('is-scrolling');
    clearTimeout(t); t = setTimeout(() => document.documentElement.classList.remove('is-scrolling'), 900);
  };
  if (lenis) lenis.on('scroll', upd); else window.addEventListener('scroll', upd, { passive: true });
}

export function initMagnetic() {
  if (!finePointer || reduced) return;
  $$('[data-magnetic]').forEach((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' }), yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' });
    el.addEventListener('pointermove', (e) => { const r = el.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * 0.3); yTo((e.clientY - r.top - r.height / 2) * 0.4); });
    el.addEventListener('pointerleave', () => { gsap.to(el, { x: 0, y: 0, duration: 1, ease: 'elastic.out(1, 0.4)' }); });
  });
}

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
  const letters = $$('.footer-word span', footer);
  const setup = () => {
    const fh = footer.offsetHeight;
    const curtain = !reduced && fh < window.innerHeight * 0.98;
    footer.classList.toggle('is-curtain', curtain);
    wrap.classList.toggle('has-curtain', curtain);
    wrap.style.setProperty('--footer-h', fh + 'px');
  };
  setup();
  window.addEventListener('resize', debounce(() => { setup(); ScrollTrigger.refresh(); }, 200));
  if (reduced) { gsap.set(letters, { yPercent: 0 }); return; }
  ScrollTrigger.create({
    trigger: footer, start: 'top 75%', endTrigger: document.documentElement, end: 'bottom bottom',
    onEnter: () => gsap.to(letters, { yPercent: 0, duration: 1.3, ease: EASE, stagger: 0.05 }),
  });
  // when the footer is fixed, the trigger above never moves, so also watch the wrap's bottom edge
  ScrollTrigger.create({ trigger: wrap, start: 'bottom 45%', once: true, onEnter: () => gsap.to(letters, { yPercent: 0, duration: 1.3, ease: EASE, stagger: 0.05 }) });
  gsap.fromTo($('.footer-inner', footer), { yPercent: -18 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: wrap, start: 'bottom bottom', end: () => `bottom ${window.innerHeight - footer.offsetHeight}px`, scrub: true } });
  $('[data-to-top]', footer)?.addEventListener('click', () => scrollTo(0));
}

// ------------------------------------------------------------ marquees driven by scroll velocity
export function initMarquees() {
  const tracks = $$('[data-marquee] .marquee-track');
  if (!tracks.length || reduced) return;
  const state = tracks.map((t) => ({ t, x: 0, w: 0 }));
  const measure = () => state.forEach((s) => (s.w = s.t.scrollWidth / 2));
  measure();
  window.addEventListener('resize', debounce(measure, 200));
  let dir = -1;
  gsap.ticker.add(() => {
    const v = lenis ? lenis.velocity : 0;
    if (v > 0.5) dir = -1; else if (v < -0.5) dir = 1;
    const speed = (0.6 + Math.min(Math.abs(v), 60) * 0.35) * dir;
    state.forEach((s) => {
      if (!s.w) return;
      s.x += speed;
      if (s.x <= -s.w) s.x += s.w;
      if (s.x > 0) s.x -= s.w;
      s.t.style.transform = `translate3d(${s.x}px,0,0)`;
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
