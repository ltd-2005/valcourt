// Section components. Each init function is safe to call on any page.
import { gsap, ScrollTrigger, $, $$, reduced, finePointer, EASE, revealLines, cursor, lenis, debounce, onVisible, whenOpen } from './core.js';

// ------------------------------------------------------------ home hero: four depths + pointer tilt
export function heroIntro() {
  const hero = $('[data-hero]');
  if (!hero) return;
  const letters = $$('.hero-title span', hero), building = $('.hero-building', hero), sides = $$('[data-hero-side]', hero);
  gsap.set(building, { xPercent: -50, x: 0 });
  if (reduced) return;
  gsap.timeline()
    .fromTo(letters, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.6, ease: EASE, stagger: 0.06 }, 0.1)
    .fromTo(sides, { yPercent: 14 }, { yPercent: 0, duration: 1.1, ease: EASE, stagger: 0.04 }, 0.1)
    .fromTo(building, { yPercent: 18 }, { yPercent: 0, duration: 1, ease: EASE }, 0.125)
    .fromTo($$('.hero-sub, .hero-facts .fact', hero), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1.2, ease: EASE, stagger: 0.07 }, 0.9);
}

// Each VALCOURT letter drops to the skyline of the buildings in front of it, so the roofs cover its foot.
// The skyline is read from the cut-outs' own alpha (top opaque row per column), mapped to where each
// image is drawn (object-fit: contain), and the highest roof under a letter sets how low it sits.
function heroSkyline(hero) {
  const title = $('.hero-title', hero);
  const letters = $$('.hero-title span', hero);
  const imgs = $$('.hero-building img, .hero-side img', hero);
  if (!title || !letters.length || !imgs.length) return;
  const COLS = 120;
  const profiles = new Map();
  const profile = (img) => {
    if (profiles.has(img)) return profiles.get(img);
    const w = COLS, h = 160, c = document.createElement('canvas');
    c.width = w; c.height = h;
    const x = c.getContext('2d', { willReadFrequently: true });
    let tops = null;
    try {
      x.drawImage(img, 0, 0, w, h);
      const d = x.getImageData(0, 0, w, h).data;
      tops = new Float32Array(w).fill(1);
      for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) if (d[(j * w + i) * 4 + 3] > 140) { tops[i] = j / h; break; }
    } catch (e) { tops = null; }
    profiles.set(img, tops);
    return tops;
  };
  // drawn rect of an image inside its frame, from layout only (transforms such as the intro rise are ignored)
  const drawn = (img) => {
    const frame = img.closest('.hero-building, .hero-side');
    let left = frame.offsetLeft, top = frame.offsetTop;
    const fw = frame.offsetWidth, fh = frame.offsetHeight;
    if (frame.classList.contains('hero-building')) left -= fw / 2; // centred with xPercent -50
    const r = img.naturalWidth / img.naturalHeight || 1;
    let w = fw, h = fw / r;
    if (h > fh) { h = fh; w = fh * r; }
    const right = frame.classList.contains('hero-side-right');
    const sideLeft = frame.classList.contains('hero-side-left');
    const x0 = left + (sideLeft ? 0 : right ? fw - w : (fw - w) / 2);
    return { x0, y0: top + fh - h, w, h };
  };
  const place = () => {
    const parts = imgs.filter((i) => i.complete && i.naturalWidth).map((img) => ({ p: profile(img), r: drawn(img) })).filter((o) => o.p);
    if (!parts.length) return;
    const sky = (x) => { let y = Infinity; parts.forEach(({ p, r }) => { if (x < r.x0 || x > r.x0 + r.w) return; const t = p[Math.min(COLS - 1, Math.floor(((x - r.x0) / r.w) * COLS))]; if (t < 1) y = Math.min(y, r.y0 + t * r.h); }); return y; };
    const fs = parseFloat(getComputedStyle(title).fontSize);
    const minTop = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header')) || 64) + 12;
    letters.forEach((l) => (l.style.top = '0px'));
    const tTop = title.offsetTop;
    letters.forEach((l) => {
      const x0 = l.offsetLeft + l.offsetWidth * 0.18, x1 = l.offsetLeft + l.offsetWidth * 0.82;
      const ys = [];
      for (let k = 0; k <= 8; k++) { const y = sky(x0 + ((x1 - x0) * k) / 8); if (isFinite(y)) ys.push(y); }
      if (!ys.length) return;
      ys.sort((a, b) => a - b);
      const roof = ys[Math.floor(ys.length * 0.3)]; // ignore a lone chimney poking up
      // glyph bottom sits about a fifth of the cap height below the roof
      const target = roof + fs * 0.15;
      const glyphBottom = tTop + l.offsetTop + l.offsetHeight - fs * 0.02;
      let dy = target - glyphBottom;
      const top = tTop + l.offsetTop + dy;
      if (top < minTop) dy += minTop - top;
      l.style.top = `${Math.round(dy)}px`;
    });
    title.classList.add('is-placed');
  };
  imgs.forEach((img) => { if (!(img.complete && img.naturalWidth)) img.addEventListener('load', place, { once: true }); });
  place();
  window.addEventListener('resize', debounce(place, 150));
}

export function initHero() {
  const hero = $('[data-hero]');
  if (hero) heroSkyline(hero);
  // the drifting sky (a CSS loop, see .sky-loop in home.css) rests while the hero is off screen
  const sky = hero && $('[data-sky-loop]', hero);
  if (sky && 'IntersectionObserver' in window) new IntersectionObserver(([e]) => sky.classList.toggle('is-paused', !e.isIntersecting)).observe(hero);
  if (!hero || reduced) return;
  const title = $('.hero-title', hero), building = $('.hero-building', hero), left = $('.hero-side-left', hero), right = $('.hero-side-right', hero), sub = $('.hero-sub', hero), facts = $('.hero-facts', hero), shade = $('.hero-shade', hero);
  const tl = gsap.timeline({ scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom bottom', scrub: true } });
  // the sky only drifts sideways on its own: no zoom, scroll drift or pointer parallax
  tl.to(title, { y: () => window.innerHeight * 0.2, scale: 0.92, ease: 'none' }, 0)
    .to(building, { scale: 1.08, ease: 'none' }, 0) // grows from its base, so the hidden base never rises into view
    // the side buildings are further away: they drift apart and sink a little, slower than the centrepiece grows
    .to(left, { xPercent: -7, yPercent: 4, ease: 'none' }, 0)
    .to(right, { xPercent: 7, yPercent: 4, ease: 'none' }, 0)
    .to([sub, facts], { opacity: 0, y: -40, ease: 'none', duration: 0.1 }, 0)
    .to($('.hero-dim', hero), { opacity: 0.58, ease: 'power1.in' }, 0);
  $$('.hero-scroll [data-split]', hero).forEach((p) => ScrollTrigger.create({ trigger: p, start: 'top 85%', once: true, onEnter: () => revealLines(p) }));
  if (!finePointer) return;
  const layers = [[title, 14], [left, 26], [right, 26], [building, 46]].filter(([el]) => el).map(([el, d]) => ({ x: gsap.quickTo(el, 'x', { duration: 1.4, ease: 'power3' }), r: gsap.quickTo(el, 'rotationY', { duration: 1.4, ease: 'power3' }), d }));
  hero.addEventListener('pointermove', (e) => {
    const nx = e.clientX / window.innerWidth - 0.5;
    layers.forEach((l) => { l.x(-nx * l.d); });
  });
}

// ------------------------------------------------------------ shrink full-bleed into an inset card
export function initShrink() {
  $$('[data-shrink]').forEach((sec) => {
    const media = $('.shrink-media', sec), title = $('[data-shrink-title]', sec), inner = $('.media-inner', media);
    if (reduced) { gsap.set(title, { opacity: 1 }); return; }
    const tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom bottom', scrub: true } });
    tl.fromTo(media, { clipPath: 'inset(0% 0% 0% 0% round 0px)' }, { clipPath: 'inset(16% 26% 16% 26% round 8px)', ease: 'none', duration: 1 }, 0.15)
      .fromTo(inner, { scale: 1.25 }, { scale: 1, ease: 'none', duration: 1.15 }, 0)
      .fromTo(title, { opacity: 0, y: 60 }, { opacity: 1, y: 0, ease: 'power2.out', duration: 0.35 }, 0.05)
      .to(title, { opacity: 0, y: -40, ease: 'none', duration: 0.12 }, 1.03);
    ScrollTrigger.create({ trigger: sec, start: 'top top', end: 'bottom bottom', onUpdate: (s) => { sec.dataset.theme = s.progress > 0.55 ? 'light' : 'dark'; }, onLeave: () => (sec.dataset.theme = 'light'), onLeaveBack: () => (sec.dataset.theme = 'dark') });
  });
}

// ------------------------------------------------------------ building index: centre rule, scattered images
export function initBuildingIndex() {
  $$('[data-bindex]').forEach((sec) => {
    const labels = $$('[data-bi-label]', sec), fill = $('[data-bi-fill]', sec);
    const items = $$('[data-bi-item]', sec);
    const setActive = (i) => labels.forEach((l) => l.classList.toggle('is-active', +l.dataset.biLabel === i));
    items.forEach((it, i) => ScrollTrigger.create({ trigger: it, start: 'top 50%', end: 'bottom 50%', onToggle: (s) => s.isActive && setActive(i) }));
    if (reduced) return;
    gsap.to(fill, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: $('.bi-items', sec), start: 'top 50%', end: 'bottom 50%', scrub: true } });
    $$('.bi-img', sec).forEach((img, k) => {
      const speed = [-120, 80, -40, 140, -90, 50][k % 6];
      // the scrubbed drift moves y only; the clip reveal is its own one-off tween (the two used to fight over clip-path,
      // which left some photos, Les Ateliers' among them, clipped shut)
      gsap.set(img, { clipPath: 'inset(100% 0% 0% 0%)' });
      gsap.fromTo(img, { y: speed * -0.5 }, { y: speed * 0.5, ease: 'none', scrollTrigger: { trigger: img, start: 'top bottom', end: 'bottom top', scrub: true } });
      ScrollTrigger.create({ trigger: img, start: 'top 100%', once: true, onEnter: whenOpen(() => gsap.to(img, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.465, ease: 'expo.inOut' })) });
    });
  });
}

// ------------------------------------------------------------ scattered listings: each card drifts at its own speed and
// opens from the bottom, like the building index photos (speeds come from data-sc, set in scripts/generate.mjs)
export function initScatter() {
  if (reduced) return;
  const k = window.innerWidth < 900 ? 0.25 : 0.5;
  $$('[data-scatter] > .sc').forEach((card) => {
    const speed = +card.dataset.sc * k;
    const frame = $('.rcard-media, .media', card);
    gsap.fromTo(card, { y: -speed }, { y: speed, ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true } });
    if (!frame) return;
    gsap.set(frame, { clipPath: 'inset(100% 0% 0% 0%)' });
    const inner = $('.media-inner', frame);
    ScrollTrigger.create({ trigger: card, start: 'top 92%', once: true, onEnter: whenOpen(() => {
      gsap.to(frame, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, ease: 'expo.inOut', onComplete: () => gsap.set(frame, { clearProps: 'clipPath' }) });
      if (inner) gsap.fromTo(inner, { scale: 1.25 }, { scale: 1, duration: 0.95, ease: EASE });
    }) });
  });
}

// ------------------------------------------------------------ residences: grid/list, cycling cards, filters
export function initResidences() {
  $$('[data-rbrowser]').forEach((rb) => {
    $$('[data-view]', rb).forEach((b) => b.addEventListener('click', () => {
      $$('[data-view]', rb).forEach((x) => x.classList.toggle('is-active', x === b));
      const list = b.dataset.view === 'list';
      const target = list ? $('.rlist', rb) : $('.rgrid', rb);
      rb.classList.toggle('is-list', list);
      gsap.fromTo(target.children, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.45, ease: EASE, stagger: 0.025, overwrite: true });
      ScrollTrigger.refresh();
    }));
    // touch: show thumbnails for rows in view
    if (!finePointer) $$('.rrow', rb).forEach((r) => ScrollTrigger.create({ trigger: r, start: 'top 80%', onEnter: () => r.classList.add('is-in') }));
    const filters = $('[data-filters]', rb);
    if (filters) {
      ScrollTrigger.create({ trigger: rb, start: 'top 70%', end: 'bottom 60%', toggleClass: { targets: filters, className: 'is-shown' } });
      $('[data-filters-toggle]', filters).addEventListener('click', () => { const o = filters.classList.toggle('is-open'); $('[data-filters-toggle]', filters).setAttribute('aria-expanded', o); });
      filters.addEventListener('change', () => {
        const beds = $('input[name=beds]:checked', filters).value, building = $('input[name=building]:checked', filters).value;
        $$('.rcard, .rrow', rb).forEach((c) => {
          const b = +c.dataset.beds;
          const okBeds = beds === 'all' || (beds === '4' ? b >= 4 : b === +beds);
          const okB = building === 'all' || c.dataset.building === building;
          c.classList.toggle('is-filtered-out', !(okBeds && okB));
        });
        gsap.fromTo($$('.rcard:not(.is-filtered-out), .rrow:not(.is-filtered-out)', rb), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: EASE, stagger: 0.02 });
        ScrollTrigger.refresh();
      });
    }
  });
  // cycling images in cards while they are on screen
  const cycles = $$('[data-cycle]');
  if (!cycles.length || reduced) return;
  const visible = new Set();
  const io = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target))), { threshold: 0.3 });
  cycles.forEach((c) => io.observe(c));
  let tick = 0;
  setInterval(() => {
    tick++;
    [...visible].forEach((c, i) => {
      if ((tick + i) % 2) return;
      const items = $$('.cycle-item', c);
      const cur = items.findIndex((x) => x.classList.contains('is-active'));
      items[cur].classList.remove('is-active');
      items[(cur + 1) % items.length].classList.add('is-active');
    });
  }, 1600);
}

// ------------------------------------------------------------ horizontal gallery pinned to vertical scroll
export function initHGallery() {
  $$('[data-hgallery]').forEach((sec) => {
    const pin = $('.hg-pin', sec), track = $('.hg-track', sec), fill = $('[data-hg-fill]', sec);
    const cards = $$('.hcard', track);
    if (reduced || window.innerWidth < 700) { track.style.overflowX = 'auto'; track.style.width = 'auto'; return; }
    const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
    const tween = gsap.to(track, { x: () => -dist(), ease: 'none' });
    // scrub: true and no anticipatePin. Lenis already smooths the scroll, so the track follows it 1:1. A scrub lag kept the
    // cards sliding sideways after the pin let go, so the page moved two ways at once; anticipatePin (meant for native
    // scroll) fixed the panel a few frames early on the way back up, and the heading jumped 40-65 px then crept back.
    ScrollTrigger.create({ trigger: sec, start: 'top top', end: () => '+=' + dist(), pin, scrub: true, animation: tween, invalidateOnRefresh: true, onUpdate: (s) => gsap.set(fill, { scaleX: s.progress }) });
    // scroll-linked entrance: as the section climbs into view the cards rise and unveil one after another,
    // finishing as the section pins, so nothing pops in at a fixed moment
    // it ends well before the pin engages and follows the scroll closely, so nothing is still moving when the section locks
    const intro = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top 100%', end: 'top 25%', scrub: 0.4 } });
    intro.fromTo(cards, { yPercent: 28, clipPath: 'inset(100% 0% 0% 0% round 6px)' }, { yPercent: 0, clipPath: 'inset(0% 0% 0% 0% round 6px)', ease: 'power2.out', stagger: 0.12, duration: 1 }, 0)
      .fromTo($('.hg-head p', sec), { opacity: 0, y: 30 }, { opacity: 1, y: 0, ease: 'power2.out', duration: 0.8 }, 0.1)
      .fromTo($('.hg-progress', sec), { scaleX: 0, transformOrigin: 'left' }, { scaleX: 1, ease: 'power2.out', duration: 1 }, 0.3);
    if (!finePointer) return;
    const inners = cards.map((c) => $('.media-inner', c)).filter(Boolean);
    const setters = inners.map((m) => ({ x: gsap.quickTo(m, 'x', { duration: 1.2, ease: 'power3' }), s: gsap.quickTo(m, 'scale', { duration: 1.2, ease: 'power3' }) }));
    sec.addEventListener('pointermove', (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      setters.forEach((st, i) => { st.x(nx * (18 + (i % 3) * 10)); st.s(1.08); });
    });
    sec.addEventListener('pointerleave', () => setters.forEach((st) => { st.x(0); st.s(1); }));
  });
}

// ------------------------------------------------------------ dark accordion with swapping image
export function initAccordion() {
  $$('[data-accordion]').forEach((sec) => {
    const items = $$('[data-acc-item]', sec), imgs = $$('[data-acc-img]', sec);
    const set = (i) => { items.forEach((it, k) => it.classList.toggle('is-active', k === i)); imgs.forEach((im, k) => im.classList.toggle('is-active', k === i)); };
    items.forEach((it, i) => {
      $('.acc-head', it).addEventListener('click', () => { set(i); setTimeout(() => ScrollTrigger.refresh(), 750); });
      $('.acc-head', it).addEventListener('pointerenter', () => { imgs.forEach((im, k) => im.classList.toggle('is-active', k === i)); });
      if (!reduced && window.innerWidth > 900) ScrollTrigger.create({ trigger: it, start: 'top 55%', end: 'bottom 55%', onEnter: () => set(i), onEnterBack: () => set(i) });
    });
  });
}

// ------------------------------------------------------------ stacked life cards
export function initLife() {
  $$('[data-day]').forEach((sec) => {
    const row = $('.day-row', sec), panels = $$('.day-panel', row), intro = $('.day-intro', row);
    const desktop = () => window.matchMedia('(min-width: 901px) and (hover: hover)').matches;
    const activate = (p) => {
      panels.forEach((x) => x.classList.toggle('is-active', x === p));
      row.classList.toggle('is-hovering', p !== intro);
    };
    const reset = () => { if (desktop()) activate(intro); else panels.forEach((x) => x.classList.remove('is-active')); };
    reset();
    panels.forEach((p) => {
      p.addEventListener('pointerenter', () => {
        if (!desktop()) return;
        activate(p);
        if (p !== intro) cursor.show('Explore'); else cursor.hide();
      });
      p.addEventListener('focus', () => desktop() && activate(p));
    });
    row.addEventListener('pointerleave', () => { if (!desktop()) return; reset(); cursor.hide(); });
    window.addEventListener('resize', debounce(reset, 200));
    if (reduced) return;
    const clips = panels.map((p) => $('.day-clip', p) || p);
    gsap.set(clips, { clipPath: 'inset(100% 0% 0% 0%)' });
    ScrollTrigger.create({ trigger: row, start: 'top 78%', once: true, onEnter: whenOpen(() => {
      gsap.to(clips, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, ease: 'expo.out', stagger: 0.04, clearProps: 'clipPath' });
    }) });
    gsap.fromTo(row, { y: 60 }, { y: -40, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

// ------------------------------------------------------------ count-up numbers and turning circles
export function initNumbers() {
  $$('[data-count]').forEach((el) => {
    const to = parseFloat(el.dataset.count), dec = +el.dataset.dec || 0, plain = el.hasAttribute('data-plain');
    const fmt = (v) => (plain ? Math.round(v).toString() : v.toLocaleString('en-GB', { minimumFractionDigits: dec, maximumFractionDigits: dec }));
    if (reduced) { el.textContent = fmt(to); return; }
    const o = { v: plain ? to - 140 : 0 };
    ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => gsap.to(o, { v: to, duration: 2.2, ease: 'power3.out', onUpdate: () => (el.textContent = fmt(o.v)) }) });
  });
  $$('[data-rotate]').forEach((svg) => { if (!reduced) gsap.to(svg, { rotation: 120, ease: 'none', scrollTrigger: { trigger: svg.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }); });
}

// ------------------------------------------------------------ estate plan
export function initEstateMap() {
  $$('[data-estate]').forEach((sec) => {
    const svg = $('.estate-svg', sec), card = $('[data-map-card]', sec), wrap = $('.em-svg', sec);
    const els = $$('.em-el', svg), links = $$('[data-map-link]', sec);
    const hrefOf = (id) => links.find((l) => l.dataset.mapLink === id)?.href;
    const hot = (id, on) => {
      svg.classList.toggle('has-hot', on);
      els.forEach((e) => e.classList.toggle('is-hot', on && e.dataset.mapId === id));
      links.forEach((l) => l.classList.toggle('is-hot', on && l.dataset.mapLink === id));
      const el = els.find((e) => e.dataset.mapId === id);
      if (on && el) {
        const b = el.getBoundingClientRect(), w = wrap.getBoundingClientRect();
        card.style.left = b.left - w.left + b.width / 2 + 'px';
        card.style.top = b.top - w.top + 'px';
        $('.em-card-name', card).textContent = el.dataset.name;
        $('.em-card-kind', card).textContent = el.dataset.kind;
      }
      card.classList.toggle('is-on', on);
    };
    els.forEach((e) => {
      e.addEventListener('pointerenter', () => hot(e.dataset.mapId, true));
      e.addEventListener('pointerleave', () => hot(e.dataset.mapId, false));
      e.addEventListener('focus', () => hot(e.dataset.mapId, true));
      e.addEventListener('blur', () => hot(e.dataset.mapId, false));
      const go = () => { const h = hrefOf(e.dataset.mapId); if (h) { const a = document.createElement('a'); a.href = h; document.body.appendChild(a); a.click(); a.remove(); } };
      e.addEventListener('click', go);
      e.addEventListener('keydown', (k) => { if (k.key === 'Enter') go(); });
    });
    links.forEach((l) => { l.addEventListener('pointerenter', () => hot(l.dataset.mapLink, true)); l.addEventListener('pointerleave', () => hot(l.dataset.mapLink, false)); });
    const draws = $$('.draw', svg), trees = $$('.em-tree', svg);
    if (reduced) { gsap.set(draws, { strokeDashoffset: 0 }); return; }
    trees.forEach((t) => (t.dataset.r = t.getAttribute('r')));
    gsap.set(trees, { attr: { r: 0 } });
    ScrollTrigger.create({ trigger: svg, start: 'top 80%', once: true, onEnter: () => {
      gsap.to(draws, { strokeDashoffset: 0, duration: 2.2, ease: 'power2.inOut', stagger: 0.025 });
      gsap.to(trees, { attr: { r: (i, t) => t.dataset.r }, duration: 0.8, ease: 'back.out(2)', stagger: 0.015, delay: 0.8 });
    } });
  });
}

// ------------------------------------------------------------ floating card (cycles, expands on click)
export function initFloatCards() {
  $$('[data-float-card]').forEach((card) => {
    const items = $$('.float-card-item', card), dots = $$('.float-card-dots i', card);
    let i = 0;
    const host = card.closest('section') || $('.dcontent') || $('main');
    ScrollTrigger.create({ trigger: host, start: 'top 60%', end: 'bottom 70%', toggleClass: { targets: card, className: 'is-shown' } });
    setInterval(() => {
      if (card.classList.contains('is-open') || items.length < 2) return;
      items[i].classList.remove('is-active'); dots[i].classList.remove('is-active');
      i = (i + 1) % items.length;
      items[i].classList.add('is-active'); dots[i].classList.add('is-active');
    }, 2600);
    $('[data-float-toggle]', card).addEventListener('click', () => card.classList.toggle('is-open'));
  });
}

// ------------------------------------------------------------ 3D tilt toward the pointer
export function initTilt() {
  if (!finePointer || reduced) return;
  $$('[data-tilt]').forEach((el) => {
    const rx = gsap.quickTo(el, 'rotationX', { duration: 0.8, ease: 'power3' }), ry = gsap.quickTo(el, 'rotationY', { duration: 0.8, ease: 'power3' });
    el.addEventListener('pointermove', (e) => { const r = el.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - 0.5) * 10); rx(-((e.clientY - r.top) / r.height - 0.5) * 10); });
    el.addEventListener('pointerleave', () => { rx(0); ry(0); });
  });
}

// ------------------------------------------------------------ drag rail with inertia
export function initRails() {
  $$('[data-rail]').forEach((rail) => {
    const track = $('.rail-track', rail);
    let x = 0, target = 0, down = false, startX = 0, startT = 0, moved = 0, lastX = 0, vel = 0;
    const min = () => Math.min(0, rail.clientWidth - track.scrollWidth - parseFloat(getComputedStyle(rail).paddingLeft) * 2);
    const clamp = (v) => Math.max(min(), Math.min(0, v));
    rail.addEventListener('pointerenter', () => cursor.show('Drag'));
    rail.addEventListener('pointerleave', () => { cursor.hide(); down = false; });
    rail.addEventListener('pointerdown', (e) => { down = true; moved = 0; startX = lastX = e.clientX; startT = target; vel = 0; cursor.press(true); });
    window.addEventListener('pointermove', (e) => { if (!down) return; const d = e.clientX - startX; moved = Math.abs(d); vel = e.clientX - lastX; lastX = e.clientX; target = clamp(startT + d * 1.2); });
    window.addEventListener('pointerup', () => { if (!down) return; down = false; cursor.press(false); target = clamp(target + vel * 14); });
    rail.addEventListener('click', (e) => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
    rail.addEventListener('dragstart', (e) => e.preventDefault());
    // vertical scroll nudges the rail too
    ScrollTrigger.create({ trigger: rail, start: 'top bottom', end: 'bottom top', onUpdate: (s) => { if (!down) target = clamp(target - s.getVelocity() * 0.012); } });
    let live = false;
    onVisible(rail, (v) => (live = v), '0px');
    gsap.ticker.add(() => {
      if (!live || Math.abs(target - x) < 0.05) return;
      x += (target - x) * 0.09;
      const skew = Math.max(-4, Math.min(4, (target - x) * 0.01));
      track.style.transform = `translate3d(${x.toFixed(2)}px,0,0) skewX(${skew.toFixed(2)}deg)`;
    });
    if (!reduced) gsap.fromTo($$('.story-card', track), { opacity: 0, x: 120 }, { opacity: 1, x: 0, duration: 0.7, ease: EASE, stagger: 0.035, scrollTrigger: { trigger: rail, start: 'top 85%', once: true } });
  });
}

// ------------------------------------------------------------ people list: portrait follows the pointer
export function initPeople() {
  $$('[data-people]').forEach((sec) => {
    const follow = $('[data-portrait-follow]', sec);
    if (!follow || !finePointer) return;
    document.body.appendChild(follow);
    const items = $$('[data-pf]', follow), links = $$('[data-person]', sec);
    const xTo = gsap.quickTo(follow, 'x', { duration: 0.7, ease: 'power3' }), yTo = gsap.quickTo(follow, 'y', { duration: 0.7, ease: 'power3' }), rTo = gsap.quickTo(follow, 'rotation', { duration: 0.9, ease: 'power3' });
    let lx = 0;
    const list = $('.people-list', sec);
    list.addEventListener('pointermove', (e) => { xTo(e.clientX + 30); yTo(e.clientY - 160); rTo(Math.max(-12, Math.min(12, (e.clientX - lx) * 0.6))); lx = e.clientX; });
    list.addEventListener('pointerenter', () => gsap.to(follow, { opacity: 1, scale: 1, duration: 0.25, ease: EASE }));
    list.addEventListener('pointerleave', () => gsap.to(follow, { opacity: 0, scale: 0.6, duration: 0.4, ease: EASE }));
    links.forEach((l) => l.addEventListener('pointerenter', () => items.forEach((it) => it.classList.toggle('is-active', it.dataset.pf === l.dataset.person))));
  });
}

// ------------------------------------------------------------ testimonials
export function initTestimonials() {
  $$('[data-testi]').forEach((sec) => {
    const items = $$('.testi-item', sec), bar = $('[data-testi-bar]', sec), count = $('[data-testi-i]', sec);
    let i = 0, tween;
    const go = (n) => {
      items[i].classList.remove('is-active');
      i = (n + items.length) % items.length;
      items[i].classList.add('is-active');
      count.textContent = String(i + 1).padStart(2, '0');
      const q = $('blockquote', items[i]);
      if (!reduced) gsap.fromTo(q, { opacity: 0, y: 30, filter: 'blur(4px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1, ease: EASE });
      tween?.kill();
      tween = gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: 7, ease: 'none', onComplete: () => go(i + 1) });
    };
    $('[data-testi-next]', sec).addEventListener('click', () => go(i + 1));
    $('[data-testi-prev]', sec).addEventListener('click', () => go(i - 1));
    ScrollTrigger.create({ trigger: sec, start: 'top 70%', once: true, onEnter: () => go(0) });
  });
}

// ------------------------------------------------------------ neighbourhood map
export function initQuartier() {
  $$('[data-quartier]').forEach((sec) => {
    const pins = $$('.q-pin', sec), rows = $$('[data-place]', sec), streets = $$('.q-street', sec);
    const hot = (i, on) => { pins[i]?.classList.toggle('is-hot', on); rows[i]?.classList.toggle('is-hot', on); };
    rows.forEach((r, i) => { r.addEventListener('pointerenter', () => hot(i, true)); r.addEventListener('pointerleave', () => hot(i, false)); });
    pins.forEach((p, i) => { p.addEventListener('pointerenter', () => hot(i, true)); p.addEventListener('pointerleave', () => hot(i, false)); });
    const inners = pins.map((p) => $('.q-pin-in', p));
    if (reduced) { gsap.set(streets, { strokeDashoffset: 0 }); gsap.set(inners, { y: 0, opacity: 1 }); return; }
    ScrollTrigger.create({ trigger: sec, start: 'top 70%', once: true, onEnter: () => {
      gsap.to(streets, { strokeDashoffset: 0, duration: 2, ease: 'power2.inOut', stagger: 0.12 });
      gsap.to(inners, { y: 0, opacity: 1, duration: 0.9, ease: 'bounce.out', stagger: 0.12, delay: 0.9 });
    } });
  });
}

// ------------------------------------------------------------ signatures, read progress, story filter, detail hero
export function initMisc() {
  $$('[data-signature] path').forEach((p) => {
    p.setAttribute('pathLength', '1');
    if (reduced) { p.style.strokeDashoffset = 0; return; }
    gsap.to(p, { strokeDashoffset: 0, duration: 2.4, ease: 'power2.inOut', scrollTrigger: { trigger: p.closest('svg'), start: 'top 85%', once: true } });
  });
  const rp = $('[data-read-progress] i');
  if (rp) gsap.to(rp, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.article', start: 'top top', end: 'bottom bottom', scrub: true } });
  $$('[data-story-filter]').forEach((sec) => {
    const btns = $$('[data-cat]', $('.cat-filter', sec)), cards = $$('.story-card', sec);
    btns.forEach((b) => b.addEventListener('click', () => {
      btns.forEach((x) => x.classList.toggle('is-active', x === b));
      cards.forEach((c) => c.classList.toggle('is-filtered-out', b.dataset.cat !== 'All' && c.dataset.cat !== b.dataset.cat));
      gsap.fromTo(cards.filter((c) => !c.classList.contains('is-filtered-out')), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.45, ease: EASE, stagger: 0.025 });
      ScrollTrigger.refresh();
    }));
  });
  if (!reduced) {
    const dh = $('[data-dhero]');
    if (dh) {
      const m = $('.dhero-media', dh);
      gsap.fromTo(m, { scale: 1.18 }, { scale: 1, duration: 1.2, ease: EASE });
      gsap.fromTo($$('.dhero-facts .fact, .dhero-back', dh), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1.2, ease: EASE, stagger: 0.06, delay: 0.5 });
    }
  }
}

// ------------------------------------------------------------ intro reveal of the first screen
export function introReveal() {
  const first = $$('[data-split]').filter((el) => el.getBoundingClientRect().top < window.innerHeight && !el.closest('.hero-scroll'));
  first.forEach((el, i) => revealLines(el, 0.15 + i * 0.12));
}

// ------------------------------------------------------------ services index: the row under the pointer (or, on touch, at mid-screen) takes the photo window
export function initServices() {
  $$('[data-services]').forEach((sec) => {
    const rows = $$('[data-svc-row]', sec), shots = $$('[data-svc-shot]', sec), bigs = $$('[data-svc-big]', sec);
    let cur = 0;
    const set = (i) => {
      if (i === cur) return; cur = i;
      rows.forEach((r, k) => r.classList.toggle('is-active', k === i));
      shots.forEach((r, k) => r.classList.toggle('is-active', k === i));
      bigs.forEach((r, k) => r.classList.toggle('is-active', k === i));
    };
    rows.forEach((r, i) => { r.addEventListener('pointerenter', () => set(i)); r.addEventListener('focus', () => set(i)); });
    if (!finePointer) rows.forEach((r, i) => ScrollTrigger.create({ trigger: r, start: 'top 60%', end: 'bottom 60%', onToggle: (st) => st.isActive && set(i) }));
  });
}
