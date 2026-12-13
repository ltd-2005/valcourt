// Halftone develop, kinetic type, cursor parallax and background ghost words.
import { gsap, ScrollTrigger, $, $$, reduced, finePointer, lenis, onVisible } from './core.js';

// Photos start as a coarse halftone screen and develop as they come into view.
export function initHalftone() {
  const frames = $$('.media').filter((m) => !m.closest('.hero, .mq-pill, .inline-media, .ft-window, .hgallery, .svc-stage'));
  frames.forEach((m) => m.classList.add('has-dots'));
  if (reduced) { frames.forEach((m) => m.classList.add('is-dev')); return; }
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('is-dev'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -12% 0px' });
  frames.forEach((m) => io.observe(m));
}

// Page titles: letters rise in, spread apart as you scroll, and thicken near the pointer.
export function initKinetic() {
  $$('[data-kt]').forEach((h) => {
    const letters = $$('.kt-l', h);
    if (reduced) { gsap.set(letters, { yPercent: 0 }); return; }
    // y: 0 matters: GSAP otherwise reads the CSS translateY(115%) as a pixel offset, and the letters stayed below
    // their mask until the CSS rule dropped at the end, about 1.5 s after the rest of the section had appeared
    gsap.fromTo(letters, { y: 0, yPercent: 115 }, { y: 0, yPercent: 0, duration: 1.4, ease: 'expo.out', stagger: 0.035, delay: 0.15, onComplete: () => h.classList.add('is-in') });
    const head = h.closest('section') || h;
    letters.forEach((l, i) => {
      const k = (i - (letters.length - 1) / 2) / letters.length;
      gsap.to(l, { x: () => k * window.innerWidth * 0.14, y: (i % 3) * -18, ease: 'none', scrollTrigger: { trigger: head, start: 'top top', end: 'bottom top', scrub: true } });
    });
    if (!finePointer) return;
    let mx = null, my = null;
    const ws = letters.map(() => 560);
    h.addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; });
    h.addEventListener('pointerleave', () => { mx = null; });
    let live = true;
    onVisible(h, (v) => (live = v), '0px');
    gsap.ticker.add(() => {
      if (!live) return;
      const rects = mx !== null ? letters.map((l) => l.getBoundingClientRect()) : null; // read everything first
      letters.forEach((l, i) => {
        let t = 560;
        if (rects) { const r = rects[i]; const d = Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2)); t = 560 + 340 * Math.max(0, 1 - d / 300); }
        if (Math.abs(t - ws[i]) < 0.5) return;
        ws[i] += (t - ws[i]) * 0.14;
        l.style.fontVariationSettings = `'wght' ${ws[i].toFixed(0)}`;
      });
    });
  });
}

// Elements marked data-pointer="n" drift a few pixels away from the pointer (CSS translate, so it never fights GSAP transforms).
export function initPointerParallax() {
  const els = $$('[data-pointer]');
  if (!els.length || reduced || !finePointer) return;
  const st = els.map((el) => { const o = { el, s: parseFloat(el.dataset.pointer) || 12, x: 0, y: 0, live: false }; onVisible(el, (v) => (o.live = v), '0px'); return o; });
  let nx = 0, ny = 0;
  window.addEventListener('pointermove', (e) => { nx = e.clientX / window.innerWidth - 0.5; ny = e.clientY / window.innerHeight - 0.5; });
  gsap.ticker.add(() => {
    st.forEach((o) => {
      if (!o.live) return;
      const tx = -nx * o.s, ty = -ny * o.s;
      if (Math.abs(tx - o.x) < 0.05 && Math.abs(ty - o.y) < 0.05) return;
      o.x += (tx - o.x) * 0.07; o.y += (ty - o.y) * 0.07;
      o.el.style.translate = `${o.x.toFixed(2)}px ${o.y.toFixed(2)}px`;
    });
  });
}

// Huge outlined words behind sections, moving slower than the page.
export function initGhosts() {
  // the words sit behind the content, so the host section watches the pointer and fills the letter under it
  if (finePointer) $$('[data-ghost]').forEach((g) => {
    const host = g.parentElement, letters = $$('.gl', g);
    letters.forEach((l) => l.addEventListener('animationend', () => l.classList.toggle('is-fill', false)));
    host.addEventListener('pointermove', (e) => {
      const hit = letters.find((l) => { const r = l.getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; });
      if (hit && !hit.classList.contains('is-fill')) hit.classList.add('is-fill');
    }, { passive: true });
  });
  if (reduced) return;
  $$('[data-ghost]').forEach((g) => {
    const host = g.parentElement;
    gsap.fromTo(g, { yPercent: 40 }, { yPercent: -40, ease: 'none', scrollTrigger: { trigger: host, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}
