// Generates every HTML page of the site into src/ from scripts/data.mjs.
// Images: any file found in public/images/<id>.(jpg|jpeg|png|webp|avif) replaces its placeholder.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as D from './data.mjs';
import { buildingSVG, estateMapSVG, quartierMapSVG, planSVG } from './svg.mjs';
import { IMAGES, SPOTS, BATCHES, photoOf } from './images.mjs';
import { writeImageDocs } from './image-docs.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'src');
const IMG_DIR = path.join(ROOT, 'public', 'images');
const BASE = process.env.BASE_PATH || '/valcourt/';

const u = (p = '') => BASE + p.replace(/^\//, '');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const byslug = (arr, s) => arr.find((x) => x.slug === s);

// ------------------------------------------------------------------ images
// The site has 70 photo spots (scripts/images.mjs), filled by 50 photos.
// A photo file is public/images/<n>-<slug>.<ext>; the leading number is optional.
const imageLog = new Map();
const EXT = ['jpg', 'jpeg', 'png', 'webp', 'avif'];
const imgFiles = fs.existsSync(IMG_DIR) ? fs.readdirSync(IMG_DIR) : [];
function fileForPhoto(photo) {
  for (const f of imgFiles) {
    const m = f.match(/^(?:\d+-)?(.+)\.([a-z0-9]+)$/i);
    if (m && m[1] === photo.slug && EXT.includes(m[2].toLowerCase())) return f;
  }
  return null;
}
// Older slot names that now point at one of the 70 spots.
const ALIAS = {
  'nav-residences': 'residence-appartement-haussmann-1', 'nav-batiments': 'building-grand-valcourt-1', 'nav-jardins': 'garden-grande-cour-1',
  'nav-espaces': 'space-bibliotheque-1', 'nav-services': 'service-conciergerie-1', 'nav-histoires': 'story-les-tilleuls-1',
  'nav-personnes': 'garden-potager-2', 'nav-quartier': 'quartier-1',
  'person-margaux-delaunay-1': 'garden-potager-2', 'person-hugo-marchetti-1': 'service-conciergerie-1', 'person-claire-varenne-1': 'story-l-escalier-1',
  'person-theo-lambert-1': 'residence-atelier-1', 'person-ines-belkacem-1': 'garden-cour-des-tilleuls-2', 'person-jean-baptiste-roux-1': 'space-cave-1',
  'person-amelie-fournier-1': 'story-le-miel-1', 'person-louis-perrin-1': 'building-pavillon-est-1',
  'story-l-escalier-2': 'building-grand-valcourt-1', 'story-la-fontaine-2': 'garden-grande-cour-1', 'story-la-pierre-2': 'building-grand-valcourt-1',
  'story-le-concierge-2': 'service-conciergerie-1', 'story-le-miel-2': 'garden-toits-verts-1', 'story-le-premier-hiver-2': 'garden-jardin-d-hiver-1',
  'story-les-ateliers-2': 'residence-atelier-1', 'story-les-tilleuls-2': 'garden-cour-des-tilleuls-2',
};
function spotOf(id) {
  const m = id.match(/^garden-(.+)-season-(\d)$/);
  if (m) return ['season-spring', `garden-${m[1]}-2`, 'season-autumn', 'season-winter'][+m[2] - 1];
  const s = ALIAS[id] || id;
  if (!SPOTS[s]) throw new Error(`Unknown photo spot: ${id}`);
  return s;
}
const photoN = (id) => SPOTS[spotOf(id)][0];
const fileName = (photo) => `${photo.n}-${photo.slug}.${photo.png ? 'png' : 'jpg'}`;
function findImage(id) { const ph = photoOf(spotOf(id)); imageLog.set(spotOf(id), ph); return fileForPhoto(ph); }
function hash(s) { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h); }

// Web photos built by tools/make-photos.py: AVIF + WebP at several widths, listed in scripts/photos.json.
const PHOTOS_JSON = path.join(ROOT, 'scripts', 'photos.json');
const PHOTOS = fs.existsSync(PHOTOS_JSON) ? JSON.parse(fs.readFileSync(PHOTOS_JSON, 'utf8')) : {};
const webPhoto = (photo) => {
  const m = PHOTOS[photo.n];
  return m && m.name.replace(/^\d+-/, '') === photo.slug && m.widths.every((w) => fs.existsSync(path.join(IMG_DIR, `${m.name}-${w}.webp`))) ? m : null;
};
let pagePreloads = [];
/** Runs in <head> before anything is fetched. Decides once how sharp the first screen loads: photos are sized for
 *  2x screens at most and may be upscaled 10%; slow links (Save-Data, 2G/3G, or under 3 Mbps reported, or ?slow) start
 *  at 1x and src/js/photos.js sharpens them once the page is in. Writes the first-screen preloads with those sizes
 *  and defines __vrel(), which releases the held first-screen photos with the same sizes. */
// the copy markers {{ }} and [[ ]] are replaced across the whole page, so inline scripts must never contain them
const safeJs = (js) => js.replace(/([[\]{}])(?=[[\]{}])/g, '$1 ');
const HEAD_SCRIPT_RAW = `(function(P){var c=navigator.connection||{},d=window.devicePixelRatio||1,
slow=/[?&]slow\\b/.test(location.search)||!!c.saveData||/2g|3g/.test(c.effectiveType||'')||(c.downlink>0&&c.downlink<3);
function sz(s,k){var out=[],depth=0,cur='';for(var i=0;i<s.length;i++){var ch=s[i];if(ch=='(')depth++;if(ch==')')depth--;
if(ch==','&&!depth){out.push(cur);cur='';}else cur+=ch;}out.push(cur);
return out.map(function(e){e=e.trim();var cond='';if(e[0]=='('){var n=0,j=0;for(;j<e.length;j++){if(e[j]=='(')n++;if(e[j]==')'&&!--n)break;}
cond=e.slice(0,j+1)+' ';e=e.slice(j+1).trim();}
return cond+e.replace(/([\\d.]+)(vw|vh|px)/g,function(m,n,u){return +(n*k).toFixed(2)+u;});}).join(', ');}
var k=Math.min(d,slow?1:2)/d*0.9;window.__vslow=slow;window.__vsz=sz;window.__vk=k;
document.write(P.map(function(p){return '<link rel="preload" as="image" type="image/avif" fetchpriority="high" imagesrcset="'+p[0]+'" imagesizes="'+sz(p[1],k)+'">';}).join(''));
window.__vrel=function(){var a=document.querySelectorAll('img[data-eager][data-srcset]');for(var i=0;i<a.length;i++){var im=a[i],
so=im.parentNode.querySelector('source'),z=sz(im.getAttribute('data-sizes'),k);[so,im].forEach(function(el){if(!el)return;
el.setAttribute('sizes',z);el.setAttribute('srcset',el.getAttribute('data-srcset'));el.removeAttribute('data-srcset');});}};})`;
const HEAD_SCRIPT = safeJs(HEAD_SCRIPT_RAW);
// Photos shown so far in the body of the page being built (the menu and footer are rendered after, in layout()).
let pageUsed = new Set();
/** The first spot whose photo is not already on this page (falls back to the first). */
const known = (id) => { try { return !!spotOf(id); } catch (e) { return false; } };
const fresh = (ids, also = []) => ids.find((id) => id && known(id) && !pageUsed.has(photoN(id)) && !also.includes(photoN(id))) || ids[0];

/** <picture> for one photo. Below-the-fold photos ship their srcset held in data-srcset;
 *  src/js/photos.js starts them in order (first screen first) with measured sizes. */
function picture(photo, label, { eager = false, sizes = '100vw', cls = '' } = {}) {
  const m = webPhoto(photo);
  if (!m) return null;
  const set = (ext) => m.widths.map((w) => `${u(`images/${m.name}-${w}.${ext}`)} ${w}w`).join(', ');
  // Eager photos (the first screen) are held too, and released by the inline __vrel() call right after them with
  // their sizes scaled for the screen: 2x at most, a 10% upscale allowed, 1x first on slow links (see HEAD_SCRIPT).
  // Their preloads are written by the same head script, so the preload and the <img> pick the same file.
  if (eager) pagePreloads.push([set('avif'), sizes]);
  const sz = eager ? ` data-sizes="${sizes}"` : '';
  return `<picture${cls ? ` class="${cls}"` : ''}><source type="image/avif" data-srcset="${set('avif')}"${sz}><img data-srcset="${set('webp')}"${sz} data-w="${m.widths.join(',')}" width="${m.w}" height="${m.h}" alt="${esc(label)}" decoding="async"${eager ? ' fetchpriority="high" data-eager' : ' loading="lazy"'} data-photo-img></picture>${eager ? '<script>__vrel()</script>' : ''}`;
}
/** The two buildings set back behind the centrepiece in the home hero. Transparent cut-outs built by
 *  tools/make-photos.py as photos 51 (51-hero-building-left.png) and 52 (52-hero-building-right.png);
 *  they sit outside the 50 site photos. A drawn facade stands in until the files are added. */
const heroSide = (side, n, label) => {
  const pic = picture({ n, slug: `hero-building-${side}` }, label, { eager: true, sizes: '(max-width: 900px) 42vh, min(59vh, 46vw)' });
  return `<div class="hero-side hero-side-${side}${pic ? '' : ' is-drawn'}" data-hero-side="${side}">${pic || buildingSVG(6, `${label} (placeholder drawing until the cut-out is added)`)}</div>`;
};
/** The home hero sky: Đạt's seamless panorama (tools/make-sky.py), two copies side by side drifting left in one
 *  endless loop. Each copy is its own composited image layer moved by a CSS transform, so the browser only slides
 *  the decoded picture along and never repaints it. Loaded like the other first-screen photos: preloaded from the
 *  head, held until __vrel() gives it sizes for this screen, and waited for by the loader. */
const SKY_W = [2816, 5632], SKY_SIZES = 'max(496vh, 130vw)'; // the strip is 62vh tall and 8:1, see .sky-loop in home.css
function skyLoop() {
  const set = (ext) => SKY_W.map((w) => `${u(`images/hero-sky-loop-${w}.${ext}`)} ${w}w`).join(', ');
  pagePreloads.push([set('avif'), SKY_SIZES]);
  const tile = (copy) => `<picture class="sky-tile"><source type="image/avif" data-srcset="${set('avif')}" data-sizes="${SKY_SIZES}"><img data-srcset="${set('webp')}" data-sizes="${SKY_SIZES}" width="5632" height="704" alt="${copy ? '' : 'Blue sky with clouds drifting slowly to the left'}"${copy ? ' aria-hidden="true"' : ''} decoding="async" fetchpriority="high" data-eager data-photo-img></picture>`;
  return `<div class="sky-loop" data-sky-loop>${tile(0)}${tile(1)}</div><script>__vrel()</script>`;
}
const tint = (photo) => { const m = webPhoto(photo); return m ? `background-color:${m.color};background-image:url(${m.lqip});` : ''; };

/** A media frame. Uses the real photo when present, otherwise a labelled placeholder. */
function media(id, label, { ratio = '4/5', cls = '', speed = 0.12, attrs = '', eager = false, sizes } = {}) {
  const spot = spotOf(id), photo = photoOf(spot);
  findImage(id);
  pageUsed.add(photo.n);
  const m = webPhoto(photo);
  const cover = m ? `max(100vw, ${Math.round((100 * m.w) / m.h)}vh)` : '100vw';
  const inner = picture(photo, label, { eager, sizes: sizes || cover })
    || `<div class="ph" data-tone="${photo.n % 6}"><span class="ph-label">${esc(photo.title)}</span><span class="ph-file">${fileName(photo)}</span></div>`;
  return `<div class="media ${cls}${m ? ' has-photo' : ''}" style="--ratio:${ratio}" data-photo="${photo.n}" ${attrs}><div class="media-inner" data-speed="${speed}" style="${tint(photo)}">${inner}</div></div>`;
}

function inlineMedia(id, label) {
  const photo = photoOf(spotOf(id));
  findImage(id);
  const pic = picture(photo, label);
  return pic ? pic.replace('<picture>', `<picture class="inl" style="${tint(photo)}">`) : `<span class="ph" data-tone="${photo.n % 6}" aria-label="${esc(label)}"></span>`;
}

// Trim every place's photo list to its spots (2 for homes, buildings and gardens; 1 or 2 for rooms; 1 for services).
const trimShots = (arr, prefix) => arr.forEach((x) => { x.shots = x.shots.filter((_, k) => SPOTS[`${prefix}-${x.slug}-${k + 1}`]); });
trimShots(D.residences, 'residence'); trimShots(D.buildings, 'building'); trimShots(D.gardens, 'garden'); trimShots(D.spaces, 'space'); trimShots(D.services, 'service');

// ------------------------------------------------------------------ text helpers
const split = (tag, text, cls = '', extra = '') => `<${tag} class="${cls}" data-split ${extra}>${text}</${tag}>`;
const arrow = `<svg class="ico-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>`;
const linkBtn = (href, label, cls = '') => `<a class="link-btn ${cls}" href="${href}"><span class="dot"></span><span class="link-btn-text">${label}</span></a>`;
const pill = (href, label, cls = '') => `<a class="pill ${cls}" href="${href}"><span class="pill-text" data-text="${esc(label)}">${label}</span></a>`;

// ------------------------------------------------------------------ layout
function header() {
  const links = D.nav.slice(0, 6).map((n, li) => `<a href="${u(n.href)}" data-nav-link style="--li:${li}" aria-label="${esc(n.label)}"><span class="nl-t" aria-hidden="true">${[...n.label].map((c, i) => `<span class="nl-c" style="--i:${i}">${c}</span>`).join('')}</span><i class="nl-line"></i></a>`).join('');
  return `
<header class="site-header" data-header>
  <a class="logo" href="${u()}" aria-label="Domaine Valcourt home"><span class="logo-mark">Valcourt</span></a>
  <nav class="header-nav" aria-label="Main">${links}</nav>
  <div class="header-actions">
    ${pill(u('visiter/'), 'Book a visit', 'pill-cta')}
    <button class="sound-btn is-on" type="button" data-sound-btn aria-pressed="true" aria-label="Turn sound off"><span class="sb-bar"></span><span class="sb-bar"></span><span class="sb-bar"></span><span class="sb-bar"></span></button>
    <button class="menu-btn" data-menu-btn aria-label="Open menu" aria-expanded="false"><span></span><span></span></button>
  </div>
</header>`;
}

function menu() {
  const items = D.nav.map((n, i) => `<li><a href="${u(n.href)}" data-menu-link="${i}"><span class="menu-link-inner">${n.label}</span></a></li>`).join('');
  return `
<div class="menu" data-menu aria-hidden="true">
  <div class="menu-bg"></div>
  <div class="menu-grid">
    <div class="menu-contact">
      <p><span class="muted">Visits</span><br><a href="mailto:${D.site.email}">${D.site.email}</a></p>
      <p><span class="muted">Phone</span><br><a href="tel:${D.site.phone.replace(/\s/g, '')}">${D.site.phone}</a></p>
      <p><span class="muted">Address</span><br>${D.site.address}<br>${D.site.city}</p>
    </div>
    <ul class="menu-links">${items}</ul>
  </div>
  <div class="menu-foot"><a href="${u('visiter/')}">Book a visit</a><a href="${u('histoires/')}">Journal</a><a href="${u('mentions-legales/')}">Legal notice</a></div>
</div>`;
}

function footer() {
  // Letters of the wordmark, scattered across the stage at different heights.
  const spots = [[2, 6], [13, 30], [24, 2], [37, 38], [50, 10], [62, 44], [74, 14], [86, 34]];
  const letters = 'VALCOURT'.split('').map((l, i) => `<span class="ft-l" style="left:${spots[i][0]}%;top:${spots[i][1]}%" data-ft-l data-depth="${(0.4 + (i % 3) * 0.35).toFixed(2)}">${l}</span>`).join('');
  const navLinks = D.nav.map((n) => `<a href="${u(n.href)}">${n.label}</a>`).join('');
  return `
<footer class="site-footer" data-theme="dark">
  <div class="footer-inner">
    <div class="ft-stage" data-ft-stage>
      <div class="ft-window" data-ft-window>
        <div class="ft-photo" data-ft-photo>${media('footer-photo', 'La Grande Cour from the roof at the end of a summer day', { ratio: 'auto', speed: 0 })}</div>
        <div class="ft-dots" aria-hidden="true"></div>
      </div>
      <div class="ft-letters" aria-hidden="true">${letters}</div>
      <div class="ft-call">
        <p class="ft-line">Five stone buildings.<br><b>One great yard.</b></p>
        <a class="pill pill-light" href="${u('visiter/')}"><span class="pill-text" data-text="Book a visit">Book a visit</span></a>
      </div>
    </div>
    <div class="footer-cols grid">
      <div class="footer-col"><h3>Visit</h3><p>${D.site.address}<br>${D.site.city}</p><p><a href="mailto:${D.site.email}">${D.site.email}</a><br><a href="tel:${D.site.phone.replace(/\s/g, '')}">${D.site.phone}</a></p></div>
      <div class="footer-col footer-nav"><h3>Navigation</h3>${navLinks}</div>
      <div class="footer-col"><h3>Follow</h3><a href="#" data-noop>Instagram</a><a href="#" data-noop>Pinterest</a><a href="#" data-noop>LinkedIn</a></div>
      <div class="footer-col"><h3>Letters from the estate</h3><p>Seasonal news from the gardens, the stories and the last homes available.</p>
        <form class="news-form" data-news><label class="sr-only" for="news-email">Email</label><input id="news-email" type="email" placeholder="Email address" required><button type="submit" class="btn btn-sub"><span class="pill-text" data-text="Subscribe">Subscribe</span></button><p class="form-done">Thank you. The next letter comes with the lime blossom.</p></form></div>
    </div>
    <div class="footer-base grid"><span>© ${new Date().getFullYear()} Domaine Valcourt. A fictional estate.</span><a href="${u('mentions-legales/')}">Legal notice</a><span>Paris 16e</span><button class="to-top" data-to-top>Back to top ${arrow}</button></div>
  </div>
</footer>`;
}

function layout({ title, description, body, page = 'page', theme = 'light' }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<!-- after the viewport (phones measure vw/vh against it) and before the stylesheet (an inline script after a
     stylesheet waits for it, and so would the first-screen preloads) -->
<!-- arriving through the cream page wipe: keep the page covered by the wipe from the very first paint, and never show
     the black welcome screen (main.js turns it on with html.js before it can tell that this visit came from a link) -->
<script>try{if(sessionStorage.getItem('valcourt-transition')){var h=document.documentElement;h.className+=' from-t';setTimeout(function(){h.classList.remove('from-t')},8000)}}catch(e){}</script>
<script>${HEAD_SCRIPT}(${safeJs(JSON.stringify(pagePreloads.splice(0)))})</script>
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Domaine Valcourt">
<meta property="og:image" content="https://ltd-2005.github.io/valcourt/share.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Domaine Valcourt: three Haussmann buildings under a blue sky, the word Valcourt along their rooftops">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="https://ltd-2005.github.io/valcourt/share.jpg">
<meta name="theme-color" content="#ECEAE5">
<link rel="icon" href="${u('favicon.svg')}" type="image/svg+xml">
<!-- resting on a link fetches that page ahead of the click (Chromium; the browser skips it on Save-Data) -->
<script type="speculationrules">${safeJs(JSON.stringify({ prefetch: [{ where: { href_matches: `${BASE}*` }, eagerness: 'moderate' }] }))}</script>
${(pageUsed = new Set(), '')}
<script type="module" src="/js/main.js"></script>
</head>
<body class="is-loading" data-page="${page}" data-base="${BASE}">
<a class="skip" href="#main">Skip to content</a>
<div class="loader" data-loader aria-hidden="true"><div class="loader-word">${'VALCOURT'.split('').map((l) => `<span>${l}</span>`).join('')}</div><div class="loader-bar"><i></i></div></div>
<div class="transition" data-transition aria-hidden="true"></div>
<div class="cursor" data-cursor aria-hidden="true"><span class="cursor-label">Drag</span></div>
<div class="scrollbar" data-scrollbar aria-hidden="true"><i></i></div>
${header()}
${menu()}
<div class="page-wrap" data-page-wrap>
<main id="main" data-theme="${theme}">
${body}
</main>
</div>
${footer()}
</body>
</html>`;
}

// ------------------------------------------------------------------ shared components
function factsBar(list, cls = '') {
  return `<dl class="facts ${cls}">${list.map((f) => `<div class="fact"><dt>${f.k}</dt><dd>${f.v}</dd></div>`).join('')}</dl>`;
}

const ghost = (word, cls = '') => `<span class="ghost ${cls}" data-ghost aria-hidden="true"><span data-pointer="36">${[...word].map((c) => `<span class="gl">${c}</span>`).join('')}</span></span>`;
function pageHead(title, intro, { theme = 'light' } = {}) {
  const letters = title.split(' ').map((w) => `<span class="kt-w">${[...w].map((c) => `<span class="kt-l">${c}</span>`).join('')}</span>`).join(' ');
  return `
<section class="page-head grid" data-theme="${theme}">
  ${ghost(title.split(' ').pop())}
  <h1 class="page-title" data-kt aria-label="${esc(title)}"><span class="kt-mask" aria-hidden="true">${letters}</span></h1>
  <p class="page-intro" data-fade>${intro}</p>
</section>`;
}

function floatingCard(items) {
  return `
<aside class="float-card" data-float-card>
  <button class="float-card-toggle" aria-label="Show all" data-float-toggle><span></span><span></span></button>
  <div class="float-card-stack">${items.map((it, i) => `<div class="float-card-item${i === 0 ? ' is-active' : ''}"><span class="fc-k">${it.k}</span><span class="fc-v">${it.v}</span></div>`).join('')}</div>
  <div class="float-card-dots">${items.map((_, i) => `<i class="${i === 0 ? 'is-active' : ''}"></i>`).join('')}</div>
</aside>`;
}

function residenceCard(r, i, scatter = false) {
  const b = byslug(D.buildings, r.building);
  const sc = scatter ? scatterAt(i) : null;
  const imgs = r.shots.slice(0, 3).map((s, k) => `<div class="cycle-item${k === 0 ? ' is-active' : ''}">${media(`residence-${r.slug}-${k + 1}`, s, { ratio: sc ? sc.ratio : i % 3 === 0 ? '4/5' : '1/1', speed: 0 })}</div>`).join('');
  return `
<a class="rcard${sc ? ' sc' : ''}" href="${u(`residences/${r.slug}/`)}" data-beds="${r.beds}" data-building="${r.building}" ${sc ? sc.attrs : 'data-fade'}>
  <div class="rcard-media" data-cycle>${imgs}<span class="rcard-plus" aria-hidden="true">+</span></div>
  <div class="rcard-meta"><h3>${r.name}</h3><p>${r.kind}. ${r.surface}</p><span class="tag">${b.name}</span></div>
</a>`;
}

function residenceRow(r, withThumbs = true) {
  const thumbs = !withThumbs ? '' : r.shots.slice(0, 4).map((s, k) => `<div class="thumb t${k}">${media(`residence-${r.slug}-${k + 1}`, s, { ratio: k % 2 ? '3/4' : '4/3', speed: 0 })}</div>`).join('');
  return `
<a class="rrow" href="${u(`residences/${r.slug}/`)}" data-beds="${r.beds}" data-building="${r.building}">
  <span class="rrow-name">${r.name}</span><span class="rrow-kind">${r.kind}</span><span class="rrow-surface">${r.surface}</span><span class="tag">${byslug(D.buildings, r.building).name}</span>
  <span class="rrow-thumbs">${thumbs}</span>
</a>`;
}

function residencesBrowser({ filters = false } = {}) {
  const filterUI = filters ? `
  <div class="filters" data-filters>
    <button class="filters-pill btn pill-dark" data-filters-toggle aria-expanded="false"><span class="pill-text" data-text="Filters">Filters</span> <span class="chev"></span></button>
    <div class="filters-panel">
      <fieldset><legend>Bedrooms</legend>${[['all', 'All'], ['1', '1'], ['2', '2'], ['3', '3'], ['4', '4 and more']].map(([v, l], i) => `<label><input type="radio" name="beds" value="${v}" ${i === 0 ? 'checked' : ''}><span>${l}</span></label>`).join('')}</fieldset>
      <fieldset><legend>Building</legend><label><input type="radio" name="building" value="all" checked><span>All</span></label>${D.buildings.filter((b) => b.homes).map((b) => `<label><input type="radio" name="building" value="${b.slug}"><span>${b.name}</span></label>`).join('')}</fieldset>
    </div>
  </div>` : '';
  return `
<div class="rbrowser" data-rbrowser>
  <div class="rbrowser-bar grid">
    <div class="view-toggle" role="tablist"><button class="is-active" data-view="grid">Grid</button><button data-view="list">List</button></div>
  </div>
  <div class="rgrid${filters ? ' scatter" data-scatter' : '"'}>${D.residences.map((r, i) => residenceCard(r, i, filters)).join('')}</div>
  <div class="rlist">${D.residences.map(residenceRow).join('')}</div>
  ${filterUI}
</div>`;
}

function buildingIndex() {
  const items = D.buildings.map((b, i) => {
    const layout = [
      ['l-a', '3/4'], ['l-b', '4/5'], ['l-c', '1/1'],
    ];
    const candidates = { 'grand-valcourt': ['garden-grande-cour-1'], 'pavillon-est': ['residence-appartement-1'], 'pavillon-ouest': ['space-bibliotheque-1'], orangerie: ['garden-jardin-d-hiver-1'], ateliers: ['residence-atelier-1', 'residence-atelier-2', 'service-chauffeur-1', 'quartier-3'] }[b.slug];
    const own = b.shots.map((_, k) => photoN(`building-${b.slug}-${k + 1}`));
    const third = fresh(candidates, own);
    const list = [...b.shots.map((s, k) => ({ id: `building-${b.slug}-${k + 1}`, s })), { id: third, s: b.name }];
    const imgs = list.map(({ id, s }, k) => `<a href="${u(`batiments/${b.slug}/`)}" class="bi-img ${layout[(k + i) % 3][0]}-${k}" tabindex="-1">${media(id, s, { ratio: layout[(k + i) % 3][1], speed: 0.08 })}</a>`).join('');
    return `<div class="bi-item" data-bi-item="${i}">${imgs}</div>`;
  }).join('');
  const labels = D.buildings.map((b, i) => `<a class="bi-label${i === 0 ? ' is-active' : ''}" href="${u(`batiments/${b.slug}/`)}" data-bi-label="${i}"><span class="bi-name">${b.name}</span><span class="tag">${b.role}</span><span class="bi-count">${b.homes ? `${b.homes} homes, ${b.floors} floors` : 'Shared pavilion'}</span></a>`).join('');
  return `
<section class="bindex" data-bindex data-theme="light">
  <div class="bi-rule"><div class="bi-line"><i data-bi-fill></i></div><div class="bi-labels">${labels}</div></div>
  <div class="bi-items">${items}</div>
</section>`;
}

function gardensGallery() {
  const cards = D.gardens.map((g, i) => `
  <a class="hcard" href="${u(`jardins/${g.slug}/`)}" data-drift>
    ${media(`garden-${g.slug}-1`, g.shots[0], { ratio: i % 2 ? '4/5' : '3/4', speed: 0 })}
    <div class="hcard-meta"><h3>${g.name}</h3><span>${g.size}</span></div>
  </a>`).join('');
  return `
<section class="hgallery" data-hgallery data-theme="light">
  <div class="hg-pin">
    <div class="hg-head grid">${split('h2', 'Gardens that [[change the house]] with every season.', 'h-xl')}<p>Over a hectare of yard, alleys, roofs and kitchen garden, all looked after by {{three full-time gardeners}}.</p></div>
    <div class="hg-track">${cards}<a class="hcard hcard-end" href="${u('jardins/')}"><span>All the gardens</span>${arrow}</a></div>
    <div class="hg-progress"><i data-hg-fill></i></div>
  </div>
</section>`;
}

function spacesAccordion({ full = false } = {}) {
  const items = D.spaces.map((s, i) => `
  <div class="acc-item${i === 0 ? ' is-active' : ''}" data-acc-item="${i}">
    <button class="acc-head"><span class="acc-name">${s.name}</span><span class="acc-icon"></span></button>
    <div class="acc-body"><div><p>${s.lead}</p><p class="muted">${s.where}. ${s.hours}.</p>${linkBtn(u(`espaces/${s.slug}/`), 'Discover')}</div></div>
  </div>`).join('');
  const imgs = D.spaces.map((s, i) => `<div class="acc-img${i === 0 ? ' is-active' : ''}" data-acc-img="${i}">${media(`space-${s.slug}-1`, s.shots[0], { ratio: '4/5', speed: 0 })}</div>`).join('');
  return `
<section class="accordion-sec" data-theme="dark" data-accordion data-cover>
  <div class="grid">
    ${full ? '' : split('h2', 'Rooms the whole estate shares, from [[a library with a fire]] to [[a pool under stone vaults]].', 'acc-title h-lg')}
    <div class="acc-imgs">${imgs}</div>
    <div class="acc-list">${items}</div>
  </div>
</section>`;
}

function lifeStack() {
  const H = [100, 64, 82, 56, 74, 60, 88];
  return `
<section class="day tx-grass" data-theme="light" data-day>
  <div class="day-row">
    <div class="day-panel day-intro" style="--h:${H[0]}%" tabindex="0">
      <div class="day-intro-top"><h2 class="day-intro-title">A day at Valcourt</h2><p class="day-intro-text">From the first rake of the gravel to the last lamp in the ateliers, one day on the estate in {{six moments}}.</p></div>
      <a class="day-intro-link" href="${u('visiter/')}">Book a visit <i></i></a>
    </div>
    ${D.life.map((l, i) => `
    <a class="day-panel" href="${u(l.href)}" style="--h:${H[i + 1]}%" data-day-panel>
      <span class="day-num">${String(i + 1).padStart(2, '0')}</span>
      <div class="day-clip">
        ${media(`life-${i + 1}`, l.shot, { ratio: 'auto', cls: 'day-media', speed: 0 })}
        <div class="day-info"><span class="day-hour">${l.hour}</span><h3 class="day-time">${l.time}</h3><p class="day-text">${l.text}</p><span class="day-place">${l.place}</span></div>
      </div>
    </a>`).join('')}
  </div>
</section>`;
}

function numbersSection() {
  return `
<section class="numbers" data-theme="light">
  ${ghost('1872', 'ghost-right')}
  <svg class="numbers-circles" viewBox="0 0 600 600" aria-hidden="true" data-rotate data-pointer="40"><circle cx="300" cy="300" r="290"/><ellipse cx="300" cy="300" rx="290" ry="130"/><ellipse cx="300" cy="300" rx="130" ry="290"/><ellipse cx="300" cy="300" rx="220" ry="290"/><circle cx="300" cy="300" r="200"/></svg>
  <div class="numbers-list">
    ${D.numbers.map((n, i) => `<div class="num num-${i}" data-fade><span class="num-v" data-count="${n.n}" data-dec="${n.dec || 0}" ${n.plain ? 'data-plain' : ''}>0</span><span class="num-s">${n.suffix}</span><p>${n.label}</p></div>`).join('')}
  </div>
</section>`;
}

function estateMap() {
  const list = [...D.buildings.map((b) => ({ id: b.slug, name: b.name, href: `batiments/${b.slug}/`, kind: b.role })), ...D.gardens.map((g) => ({ id: g.slug, name: g.name, href: `jardins/${g.slug}/`, kind: g.size }))];
  return `
<section class="estate-map tx-grid" data-theme="light" data-estate>
  ${ghost('Plan')}
  <div class="grid">
    ${split('h2', 'The plan of the estate, behind [[one gate]] on the rue des Tilleuls-Hauts.', 'em-title h-lg')}
    <ul class="em-list">${list.map((l) => `<li><a href="${u(l.href)}" data-map-link="${l.id}"><span>${l.name}</span><span class="muted">${l.kind}</span></a></li>`).join('')}</ul>
    <div class="em-svg">${estateMapSVG()}<div class="em-card" data-map-card><span class="em-card-name"></span><span class="em-card-kind muted"></span></div></div>
  </div>
</section>`;
}

function servicesSection({ full = false } = {}) {
  // An index: one sticky photo window on the left, the five services as a ruled list on the right.
  // Hovering or focusing a row (or scrolling past it on a phone) fills it with ink and swaps the photo and the big figure.
  const shots = D.services.map((s, i) => `<div class="svc-shot${i === 0 ? ' is-active' : ''}" data-svc-shot="${i}">${media(`service-${s.slug}-1`, s.shots[0], { ratio: '4/5', speed: 0 })}</div>`).join('');
  const stats = D.services.map((s, i) => `<span class="svc-big${i === 0 ? ' is-active' : ''}" data-svc-big="${i}"><span>${s.stat}</span></span>`).join('');
  const rows = D.services.map((s, i) => `
    <li><a class="svc-row${i === 0 ? ' is-active' : ''}" href="${u(`services/${s.slug}/`)}" data-svc-row="${i}">
      <span class="svc-n">0${i + 1}</span>
      <span class="svc-name">${s.name}</span>
      <span class="svc-stat"><b>${s.stat}</b>${s.statLabel}</span>
      <span class="svc-lead">${s.lead}</span>
      <span class="svc-go" aria-hidden="true">${arrow}</span>
    </a></li>`).join('');
  return `
<section class="services-sec tx-hatch" data-theme="light" data-services>
  <div class="grid svc-wrap">
    ${full ? '' : split('h2', 'Service that feels like a good hotel, in a home that is [[entirely yours]].', 'svc-title h-lg')}
    <div class="svc-stage" aria-hidden="true">${shots}<div class="svc-bigs">${stats}</div></div>
    <ol class="svc-list">${rows}</ol>
  </div>
</section>`;
}

const RAIL_RATIOS = ['4/3', '2/3', '1/1', '16/10', '3/4', '4/5', '1/1', '3/2'];
// Scattered listing galleries (people, stories, residences, detail galleries), after the home page's building index:
// varied widths and column starts, staggered tops, and each card drifting at its own speed (src/js/components.js initScatter).
// Each entry: desktop column, span, top offset (vh), phone column, span, photo ratio.
const SCATTER = [
  [1, 5, 0, 1, 9, '4/5'], [7, 3, 16, 5, 8, '3/4'], [10, 3, 4, 2, 7, '1/1'], [3, 3, 0, 6, 7, '2/3'],
  [7, 5, 10, 1, 8, '5/4'], [1, 4, 8, 4, 9, '3/4'], [6, 3, 26, 1, 7, '4/5'], [10, 3, 0, 6, 7, '1/1'],
];
const SCATTER_GAL = [[1, 6, 0, 1, 10, '4/5'], [8, 4, 18, 3, 10, '3/4'], [3, 7, 4, 1, 12, '16/9']];
const SCATTER_SPEED = [-120, 80, -40, 140, -90, 50, 110, -70];
function scatterAt(i, set = SCATTER) {
  const [c, s, y, mc, ms, ratio] = set[i % set.length];
  return { ratio, attrs: `style="--c:${c};--s:${s};--y:${y}vh;--mc:${mc};--ms:${ms}" data-sc="${SCATTER_SPEED[i % SCATTER_SPEED.length]}"` };
}

function storyCard(s, i, big = false, rail = false, sc = null) {
  const ratio = sc ? sc.ratio : rail ? RAIL_RATIOS[i % 8] : big ? '16/10' : i % 2 ? '4/5' : '3/4';
  return `
<a class="story-card${big ? ' is-big' : ''}${rail ? ` rv-${i % 8}` : ''}${sc ? ' sc' : ''}" href="${u(`histoires/${s.slug}/`)}" data-cat="${s.cat}" ${sc ? sc.attrs : ''}>
  ${media(`story-${s.slug}-1`, `${s.title}, lead image`, { ratio, speed: 0 })}
  <div class="story-meta"><span class="tag">${s.cat}</span><span class="muted">${s.date}. ${s.read}</span></div>
  <h3>${s.title}</h3>
</a>`;
}

function storiesRail() {
  return `
<section class="stories-sec tx-hatch" data-theme="light">
  ${ghost('Histoires', 'ghost-right')}
  <div class="grid">${split('h2', 'Stories and tales from a house with [[a long memory]].', 'h-lg stories-title')}${linkBtn(u('histoires/'), 'All stories', 'stories-all')}</div>
  <div class="rail" data-rail><div class="rail-track">${[...D.stories].sort((a, b) => pageUsed.has(photoN(`story-${a.slug}-1`)) - pageUsed.has(photoN(`story-${b.slug}-1`))).map((s, i) => storyCard(s, i, false, true)).join('')}</div></div>
</section>`;
}

function peopleList() {
  const items = D.people.map((p, i) => `<li><a href="${u(`personnes/${p.slug}/`)}" data-person="${i}"><span class="pl-name">${p.name}</span><span class="pl-role muted">${p.role}</span></a></li>`).join('');
  const portraits = D.people.map((p, i) => `<div class="pf-item" data-pf="${i}">${media(`person-${p.slug}-1`, `${p.name}, ${p.role.toLowerCase()}`, { ratio: '3/4', speed: 0 })}</div>`).join('');
  return `
<section class="people-sec tx-hatch" data-theme="light" data-people>
  <div class="grid">
    ${split('h2', 'The people who [[keep the house]], and the people who [[make it home]].', 'h-lg people-title')}
    <ul class="people-list">${items}</ul>
  </div>
  <div class="portrait-follow" data-portrait-follow aria-hidden="true">${portraits}</div>
</section>`;
}

function testimonialsSection() {
  return `
<section class="testi" data-theme="light" data-testi>
  <div class="grid">
    <div class="testi-count"><span data-testi-i>01</span> / 0${D.testimonials.length}</div>
    <div class="testi-quotes">${D.testimonials.map((t, i) => `<figure class="testi-item${i === 0 ? ' is-active' : ''}"><blockquote class="h-md">${t.q}</blockquote><figcaption><strong>${t.who}</strong><br><span class="muted">${t.where}</span></figcaption></figure>`).join('')}</div>
    <div class="testi-bar"><i data-testi-bar></i></div>
    <div class="testi-nav"><button data-testi-prev>Previous</button><button data-testi-next>Next</button></div>
  </div>
</section>`;
}

function quartierSection({ full = false } = {}) {
  return `
<section class="quartier-sec tx-dots" data-theme="light" data-quartier>
  <div class="grid">
    ${full ? '' : split('h2', 'Le Quartier: a village of markets and cafés, [[nine minutes from the Bois de Boulogne]].', 'h-lg q-title')}
    <div class="q-map" data-pointer="10">${quartierMapSVG(D.places)}</div>
    <ul class="q-list">${D.places.map((p, i) => `<li data-place="${i}"><span class="q-name">${p.name}</span><span class="muted">${p.type}</span><span class="q-walk"><b>${p.walk}</b> min walk</span></li>`).join('')}</ul>
  </div>
</section>`;
}

function availabilityTable(rows = D.availability) {
  return `
<div class="avail" data-stagger>
  <div class="avail-row avail-head"><span>Residence</span><span>Ref.</span><span>Building</span><span>Floor</span><span>Surface</span><span>Bedrooms</span><span>Status</span></div>
  ${rows.map((a) => {
    const r = byslug(D.residences, a.res);
    return `<a class="avail-row" href="${u(`residences/${r.slug}/`)}"><span>${r.name}</span><span>${a.ref}</span><span>${byslug(D.buildings, a.building).name}</span><span>${a.floor}</span><span>${a.surface}</span><span>${a.beds}</span><span class="status s-${a.status.toLowerCase().replace(/\s/g, '-')}"><i></i>${a.status}</span></a>`;
  }).join('')}
  <p class="avail-note muted">Prices on request. {{Every home is shown in person}} by appointment.</p>
</div>`;
}

function visitForm() {
  const opts = D.residences.map((r) => `<option>${r.name}</option>`).join('');
  return `
<form class="visit-form" data-visit-form novalidate>
  <div class="field"><input id="vf-name" name="name" required placeholder=" "><label for="vf-name">Full name</label><i></i></div>
  <div class="field"><input id="vf-email" name="email" type="email" required placeholder=" "><label for="vf-email">Email</label><i></i></div>
  <div class="field"><input id="vf-phone" name="phone" placeholder=" "><label for="vf-phone">Phone</label><i></i></div>
  <div class="field"><select id="vf-res" name="res"><option>Any residence</option>${opts}</select><label for="vf-res" class="is-up">Residence</label><i></i></div>
  <div class="field field-wide"><textarea id="vf-msg" name="msg" rows="3" placeholder=" "></textarea><label for="vf-msg">A word about what you are looking for</label><i></i></div>
  <button class="pill pill-dark" type="submit"><span class="pill-text" data-text="Request a visit">Request a visit</span></button>
  <p class="form-done">Thank you. A member of the visits team will call you within one working day.</p>
</form>`;
}

// A moving line of words and photo pills. Words thicken and darken as the pointer passes over them.
function marquee(items, { cls = '', theme = 'light', size = '' } = {}) {
  const seq = items.map((it) => (it.img
    ? `<span class="mq-pill" data-mq-item>${inlineMedia(it.img, photoOf(spotOf(it.img)).title)}</span>`
    : `<span class="mq-word${it.muted ? ' is-muted' : ''}" data-mq-item>${it.t}</span>`)).join('');
  const copies = Array(3).fill(`<span class="mq-seq">${seq}</span>`).join('');
  return `<section class="marquee-sec ${cls} ${size}" data-theme="${theme}"><div class="marquee mq" data-marquee data-mq><div class="marquee-track">${copies}</div></div></section>`;
}
const MQ = {
  home1: [{ t: 'Vivre' }, { img: 'garden-grande-cour-1' }, { t: 'à Valcourt', muted: true }, { img: 'building-grand-valcourt-2' }, { t: 'Paris 16e' }, { img: 'season-spring' }],
  home2: [{ t: 'Cinq bâtiments' }, { img: 'building-orangerie-1' }, { t: 'une cour', muted: true }, { img: 'garden-toits-verts-1' }, { t: 'mille saisons' }, { img: 'space-bibliotheque-1' }],
  residences: [{ t: 'Six façons de vivre' }, { img: 'residence-appartement-haussmann-1' }, { t: 'du pied-à-terre', muted: true }, { img: 'residence-penthouse-jardin-1' }, { t: 'au toit-jardin' }, { img: 'residence-duplex-sous-les-toits-1' }],
  buildings: [{ t: 'Pierre de Paris' }, { img: 'building-grand-valcourt-2' }, { t: 'zinc et ardoise', muted: true }, { img: 'building-orangerie-2' }, { t: 'depuis 1872' }, { img: 'story-la-pierre-1' }],
  gardens: [{ t: 'Tilleuls' }, { img: 'garden-cour-des-tilleuls-1' }, { t: 'potager', muted: true }, { img: 'garden-potager-1' }, { t: 'toits fleuris' }, { img: 'season-autumn' }],
  spaces: [{ t: 'Lire' }, { img: 'space-bibliotheque-1' }, { t: 'nager', muted: true }, { img: 'space-cinema-1' }, { t: 'goûter' }, { img: 'space-cave-1' }],
  services: [{ t: 'Jour et nuit' }, { img: 'service-menage-1' }, { t: 'à votre service', muted: true }, { img: 'building-pavillon-est-2' }],
  stories: [{ t: 'Histoires' }, { img: 'story-la-pierre-1' }, { t: 'et légendes', muted: true }, { img: 'story-la-fontaine-1' }, { t: 'de la maison' }, { img: 'season-winter' }],
  people: [{ t: 'Ceux qui font' }, { img: 'garden-potager-1' }, { t: 'la maison', muted: true }, { img: 'space-cave-1' }],
  quartier: [{ t: 'Marché' }, { img: 'quartier-1' }, { t: 'théâtre', muted: true }, { img: 'quartier-3' }, { t: 'Bois de Boulogne' }, { img: 'quartier-2' }],
  visit: [{ t: 'Venez voir' }, { img: 'building-grand-valcourt-1' }, { t: 'du lundi au samedi', muted: true }, { img: 'garden-grande-cour-2' }],
};

function imageRows(rows) {
  return `
<section class="irows" data-theme="light">
  ${rows.map((r, i) => `
  <div class="irow grid ${i % 2 ? 'is-flip' : ''}">
    <div class="irow-media" data-pointer="14">${media(r.img, r.shot, { ratio: '4/5', speed: 0.18, cls: 'is-shaded' })}</div>
    <div class="irow-text"><span class="irow-n">0${i + 1}</span>${split('h3', r.title, 'h-lg')}<p data-fade>${r.text}</p>${r.href ? linkBtn(r.href, 'Discover') : ''}</div>
  </div>`).join('')}
</section>`;
}

// ------------------------------------------------------------------ home
function home() {
  const statement = `Domaine Valcourt is <span class="inline-media" data-inline-media>${inlineMedia('statement-film', 'Short film of the yard at dawn')}</span> [[five stone buildings around one great yard]], in a quiet corner of the 16th arrondissement. Gardens on the ground, gardens on the roofs, and {{212 homes}} that open onto them.`;
  const body = `
<section class="hero" data-hero data-theme="dark">
  <div class="hero-sticky">
    <div class="hero-sky">
      ${skyLoop()}
    </div>
    <h1 class="hero-title hero-layer" data-depth="0.35" aria-label="Valcourt">${'VALCOURT'.split('').map((l) => `<span>${l}</span>`).join('')}</h1>
    ${heroSide('left', 51, 'Pavillon Ouest, set back on the left')}${heroSide('right', 52, 'Pavillon Est, set back on the right')}
    <div class="hero-building hero-layer" data-depth="0.7">${(findImage('hero-building'), picture(photoOf('hero-building'), 'Le Grand Valcourt, the centrepiece building', { eager: true, sizes: '(max-width: 900px) 210vw, min(124vw, 125vh)' })) || buildingSVG()}</div>
    <div class="hero-shade"></div><div class="hero-dim"></div>
    <p class="hero-sub hero-layer" data-depth="0.9">A walled estate of gardens and stone<br>in the 16th arrondissement of Paris</p>
    ${factsBar(D.facts, 'hero-facts')}
  </div>
  <div class="hero-scroll">
    <p class="hero-scroll-a" data-split>Behind one iron gate: {{a yard of 1.2 hectares}}, sixty-four lime trees and [[a fountain that has been found twice]].</p>
    <p class="hero-scroll-b" data-split>Around it stand five buildings in Paris limestone, and on their roofs, [[more gardens still]].</p>
  </div>
</section>

<section class="statement grid" data-theme="light" data-cover>
  <div class="statement-text h-lg" data-split>${statement}</div>
  <div class="statement-cols">
    <p data-fade>{{The estate is new to the market but not to Paris.}} Le Grand Valcourt was built in 1872 for a single family. Its yard, stables and orangery have been restored, and two new wings now stand where the old service buildings were.</p>
    ${linkBtn(u('batiments/'), 'Discover the buildings')}
  </div>
</section>

<section class="shrink" data-shrink data-theme="dark">
  <div class="shrink-sticky">
    ${media('grande-cour-hero', 'La Grande Cour from the roof of Le Grand Valcourt, summer evening', { ratio: 'auto', cls: 'shrink-media', speed: 0 })}
    <h2 class="shrink-title h-xl" data-shrink-title>La Grande Cour.<br>One hectare of yard at the heart of everything.</h2>
  </div>
</section>

${buildingIndex()}

<section class="res-sec" data-theme="light">
  <div class="grid res-head">${split('h2', '[[Six ways to live]] at Valcourt, from a pied-à-terre to a penthouse with a garden on the roof.', 'h-lg')}${linkBtn(u('residences/'), 'All residences', 'res-all')}</div>
  ${residencesBrowser()}
</section>

${gardensGallery()}

${spacesAccordion()}

${lifeStack()}

${numbersSection()}

${marquee(MQ.home2, { size: 'mq-big' })}

${estateMap()}

${servicesSection()}

${storiesRail()}

${peopleList()}

${testimonialsSection()}

${marquee(MQ.home1)}

${quartierSection()}`;
  return layout({ title: 'Domaine Valcourt, a garden estate in Paris 16e', description: 'Five stone buildings around one great yard in Paris 16e. 212 homes, 1.2 hectares of gardens, delivery 2028.', body, page: 'home' });
}

// ------------------------------------------------------------------ detail template (after the Lincoln page)
function detail({ kind, item, title, subtitle, facts, card, gallery, prefix, extra = '', similar, next, parentHref, parentLabel, related = [], mq = null }) {
  const shots = item.shots.map((s, k) => ({ id: `${prefix}-${item.slug}-${k + 1}`, s }));
  const hero = shots[0];
  // Gallery: this place's own photos, then related places, never repeating a photo on the page.
  const nextImg = next ? fresh([next.img, next.img.replace(/-1$/, '-2')], [photoN(hero.id)]) : null;
  const seenPhotos = new Set([photoN(hero.id), ...pageUsed, ...(nextImg ? [photoN(nextImg)] : [])]);
  if (similar && next) similar = similar.filter((x) => x.href !== next.href);
  const cells = [...shots.slice(1), ...related.map((id) => ({ id, s: photoOf(spotOf(id)).title }))].filter((c) => (seenPhotos.has(photoN(c.id)) ? false : seenPhotos.add(photoN(c.id)))).slice(0, 3);
  const g = gallery !== false && cells.length ? `
<section class="gallery scatter" data-scatter data-theme="light">
  ${cells.map((sh, k) => {
    const sc = scatterAt(k, SCATTER_GAL);
    return `<div class="gal-cell sc" ${sc.attrs}>${media(sh.id, sh.s, { ratio: sc.ratio, speed: 0.1 })}</div>`;
  }).join('')}
</section>` : '';
  const sim = similar && similar.length ? `
<section class="similar grid" data-theme="light">
  <h2 class="h-md">Similar</h2>
  <div class="similar-list">${similar.map((s) => `<a class="sim" href="${s.href}"><div class="sim-imgs">${s.imgs.map((im, k) => `<div class="sim-img s${k}">${media(im.id, im.s, { ratio: k ? '1/1' : '4/5', speed: 0 })}</div>`).join('')}</div><div class="sim-meta"><h3>${s.name}</h3><p>${s.text}</p>${'<span class="link-btn"><span class="dot"></span><span class="link-btn-text">Discover</span></span>'}</div></a>`).join('')}</div>
</section>` : '';
  const nx = next ? `
<a class="next" href="${next.href}" data-theme="dark">
  <div class="next-media">${media(nextImg, next.shot, { ratio: 'auto', speed: 0 })}</div>
  <span class="next-k">Next</span><span class="next-name h-xl">${next.name}</span>${arrow}
</a>` : '';
  const body = `
<section class="dhero" data-dhero data-theme="dark">
  <div class="dhero-media">${media(hero.id, hero.s, { ratio: 'auto', speed: 0, eager: true })}</div>
  <div class="dhero-shade"></div>
  <a class="dhero-back" href="${parentHref}">${parentLabel}</a>
  <h1 class="dhero-title" data-split>${title}</h1>
  <p class="dhero-sub" data-split>${subtitle}</p>
  ${factsBar(facts, 'dhero-facts')}
</section>
<div class="dcontent" data-cover>
<section class="dintro grid" data-theme="light">
  <p class="dlead h-md" data-split>${item.lead}</p>
  <div class="dbody">${item.body.map((p) => `<p data-fade>${p}</p>`).join('')}</div>
</section>
<section class="dinfo grid" data-theme="light">
  <h2 class="h-sm">Details</h2>
  <dl class="info-table" data-stagger>${facts.concat(item.features ? [{ k: 'Features', v: item.features.join('<br>') }] : []).map((f) => `<div class="info-row"><dt>${f.k}</dt><dd>${f.v}</dd></div>`).join('')}</dl>
</section>
${extra}
${g}
${sim}
${marquee(mq || MQ.home1)}
${nx}
</div>
${card ? floatingCard(card) : ''}`;
  return layout({ title: `${title.replace(/<[^>]+>/g, '')}, Domaine Valcourt`, description: item.lead, body, page: `detail detail-${kind}` });
}

const nextOf = (arr, i) => arr[(i + 1) % arr.length];

function residencePage(r, i) {
  const b = byslug(D.buildings, r.building);
  const n = nextOf(D.residences, i);
  const rows = D.availability.filter((a) => a.res === r.slug);
  const extra = `
<section class="plan grid" data-theme="light">
  <h2 class="h-sm">Typical plan</h2>
  <div class="plan-media" data-clip>${planSVG(r.slug, i)}</div>
  <div class="plan-avail">${rows.length ? availabilityTable(rows) : '<p class="muted">Every home of this type is currently reserved. Ask the visits team to join the waiting list.</p>'}${pill(u('visiter/'), 'Book a visit', 'pill-dark')}</div>
</section>`;
  const sims = D.residences.filter((x) => x.slug !== r.slug).slice(0, 2).map((x) => ({ href: u(`residences/${x.slug}/`), name: x.name, text: `${x.kind}. ${x.surface}`, imgs: x.shots.slice(0, 3).map((s, k) => ({ id: `residence-${x.slug}-${k + 1}`, s })) }));
  return detail({
    kind: 'residence', mq: MQ.residences, item: r, prefix: 'residence', title: r.name, subtitle: `${r.kind}.<br>${b.name}`,
    facts: [{ k: 'Surface', v: r.surface }, { k: 'Rooms', v: r.rooms }, { k: 'Floors', v: r.floors }, { k: 'Outdoor', v: r.outdoor }],
    card: [{ k: 'Homes of this type', v: r.count }, { k: 'Building', v: b.name }, { k: 'Delivery', v: D.site.delivery }],
    extra, similar: sims, related: [`building-${r.building}-1`, `building-${r.building}-2`, 'garden-grande-cour-1'], next: { href: u(`residences/${n.slug}/`), name: n.name, img: `residence-${n.slug}-1`, shot: n.shots[0] },
    parentHref: u('residences/'), parentLabel: 'Résidences',
  });
}

function buildingPage(b, i) {
  const n = nextOf(D.buildings, i);
  const inside = D.residences.filter((r) => r.building === b.slug || (b.slug === 'grand-valcourt' && ['appartement', 'appartement-haussmann', 'duplex-sous-les-toits', 'penthouse-jardin'].includes(r.slug)) || (b.slug === 'pavillon-ouest' && ['appartement', 'pied-a-terre'].includes(r.slug)) || (b.slug === 'pavillon-est' && r.slug === 'appartement'));
  const uniq = [...new Map(inside.map((r) => [r.slug, r])).values()];
  const extra = uniq.length ? `
<section class="inside grid" data-theme="light">
  <h2 class="h-sm">Homes inside</h2>
  <div class="inside-list">${uniq.map((r) => residenceRow(r, false)).join('')}</div>
</section>` : '';
  return detail({
    kind: 'building', mq: MQ.buildings, item: b, prefix: 'building', title: b.name, subtitle: `${b.role}.<br>${b.year}`,
    facts: [{ k: 'Role', v: b.role }, { k: 'Floors', v: b.floors }, { k: 'Homes', v: b.homes || 'None, shared' }, { k: 'Built', v: b.year }],
    card: [{ k: 'Floors', v: b.floors }, { k: 'Homes', v: b.homes || 'Shared' }, { k: 'Built', v: b.year.split(',')[0] }],
    extra, similar: null, related: uniq.map((r) => `residence-${r.slug}-1`).concat(['garden-grande-cour-2']), next: { href: u(`batiments/${n.slug}/`), name: n.name, img: `building-${n.slug}-1`, shot: n.shots[0] },
    parentHref: u('batiments/'), parentLabel: 'Bâtiments',
  });
}

function gardenPage(g, i) {
  const n = nextOf(D.gardens, i);
  const seasons = ['Printemps', 'Été', 'Automne', 'Hiver'];
  const extra = `
<section class="seasons" data-theme="light">
  <div class="grid"><h2 class="h-sm">Through the year</h2></div>
  <div class="seasons-strip">${seasons.map((s, k) => `<div class="season" data-fade>${media(`garden-${g.slug}-season-${k + 1}`, `${g.name} in ${['spring', 'summer', 'autumn', 'winter'][k]}`, { ratio: '3/4', speed: 0.06 })}<span>${s}</span></div>`).join('')}</div>
</section>`;
  return detail({
    kind: 'garden', mq: MQ.gardens, item: g, prefix: 'garden', title: g.name, subtitle: `${g.size} of garden.<br>${g.season}`,
    facts: [{ k: 'Size', v: g.size }, { k: 'Best', v: g.season }, { k: 'Trees', v: g.trees }, { k: 'Care', v: 'Estate gardeners' }],
    card: [{ k: 'Size', v: g.size }, { k: 'Trees', v: g.trees }, { k: 'Season', v: g.season }],
    extra, related: D.gardens.filter((x) => x.slug !== g.slug).map((x) => `garden-${x.slug}-1`), next: { href: u(`jardins/${n.slug}/`), name: n.name, img: `garden-${n.slug}-1`, shot: n.shots[0] },
    parentHref: u('jardins/'), parentLabel: 'Jardins',
  });
}

function spacePage(s, i) {
  const n = nextOf(D.spaces, i);
  return detail({
    kind: 'space', mq: MQ.spaces, item: s, prefix: 'space', title: s.name, subtitle: `${s.where}.<br>${s.hours}`,
    facts: [{ k: 'Where', v: s.where }, { k: 'Hours', v: s.hours }, { k: 'For', v: 'All residents' }, { k: 'Booking', v: 'Residents’ app' }],
    card: [{ k: 'Open', v: s.hours }, { k: 'Where', v: s.where.split(',')[0] }],
    related: D.spaces.filter((x) => x.slug !== s.slug).slice(i % 3, i % 3 + 3).map((x) => `space-${x.slug}-1`), next: { href: u(`espaces/${n.slug}/`), name: n.name, img: `space-${n.slug}-1`, shot: n.shots[0] },
    parentHref: u('espaces/'), parentLabel: 'Espaces',
  });
}

function servicePage(s, i) {
  const n = nextOf(D.services, i);
  const item = { ...s, features: null };
  const extra = `<section class="how grid" data-theme="light"><h2 class="h-sm">How to book</h2><p class="h-md" data-split>${s.how}</p></section>`;
  return detail({
    kind: 'service', mq: MQ.services, item, prefix: 'service', title: s.name, subtitle: `${s.stat}.<br>${s.statLabel}`,
    facts: [{ k: 'Availability', v: `${s.stat}, ${s.statLabel}` }, { k: 'For', v: 'All residents' }, { k: 'Included', v: 'Yes, in the service charge' }, { k: 'Contact', v: 'Concierge, ext. 1' }],
    card: null, extra, gallery: true, related: D.services.filter((x) => x.slug !== s.slug).map((x) => `service-${x.slug}-1`),
    next: { href: u(`services/${n.slug}/`), name: n.name, img: `service-${n.slug}-1`, shot: n.shots[0] },
    parentHref: u('services/'), parentLabel: 'Services',
  });
}

// ------------------------------------------------------------------ story (article template)
function storyPage(s, i) {
  const n = nextOf(D.stories, i);
  const body = `
<div class="read-progress" data-read-progress><i></i></div>
<article class="article" data-theme="light">
  <header class="art-head grid">
    <a class="art-back" href="${u('histoires/')}">Histoires</a>
    <div class="art-meta"><span class="tag">${s.cat}</span><span class="muted">${s.date}. ${s.read} read</span></div>
    ${split('h1', s.title, 'art-title')}
    <p class="art-lead h-md" data-split>${s.lead}</p>
  </header>
  <div class="art-hero">${media(`story-${s.slug}-1`, `${s.title}, lead image`, { ratio: '16/9', speed: 0.12, attrs: 'data-clip', eager: true, sizes: 'min(100vw, 1600px)' })}</div>
  <div class="art-body grid">
    <div class="art-text">
      <p data-fade>${s.body[0]}</p>
      <blockquote class="art-quote h-lg" data-split>${s.quote}</blockquote>
      ${s.body.slice(1).map((p) => `<p data-fade>${p}</p>`).join('')}
    </div>
  </div>
  <div class="art-wide">${media(`story-${s.slug}-2`, `${s.title}, second image`, { ratio: '21/9', speed: 0.15, attrs: 'data-clip' })}</div>
</article>
${marquee(MQ.stories)}
<a class="next" href="${u(`histoires/${n.slug}/`)}" data-theme="dark">
  <div class="next-media">${media(`story-${n.slug}-1`, `${n.title}, lead image`, { ratio: 'auto', speed: 0 })}</div>
  <span class="next-k">Next story</span><span class="next-name h-xl">${n.title}</span>${arrow}
</a>`;
  return layout({ title: `${s.title}, Histoires de Valcourt`, description: s.lead, body, page: 'story' });
}

// ------------------------------------------------------------------ person template
function personPage(p, i) {
  const n = nextOf(D.people, i);
  const loves = p.loves.map((slug) => byslug(D.gardens, slug) ? { ...byslug(D.gardens, slug), href: `jardins/${slug}/`, pre: 'garden' } : byslug(D.spaces, slug) ? { ...byslug(D.spaces, slug), href: `espaces/${slug}/`, pre: 'space' } : { ...byslug(D.buildings, slug), href: `batiments/${slug}/`, pre: 'building' });
  const body = `
<section class="person grid" data-theme="light">
  <a class="art-back" href="${u('personnes/')}">Personnes</a>
  <div class="person-portrait">${media(`person-${p.slug}-1`, `${p.name}, ${p.role.toLowerCase()}`, { ratio: '3/4', speed: 0.1, attrs: 'data-clip', eager: true, sizes: '(max-width: 900px) 140vw, 60vw' })}</div>
  <div class="person-text">
    ${split('h1', p.name, 'person-name')}
    <p class="person-role"><span class="tag">${p.role}</span> <span class="muted">${p.since}</span></p>
    <p class="person-lead h-md" data-split>${p.lead}</p>
    ${p.body.map((b) => `<p data-fade>${b}</p>`).join('')}
  </div>
</section>
<section class="person-quote grid" data-theme="dark"><blockquote class="h-xl" data-split>“${p.quote}”</blockquote><svg class="signature" viewBox="0 0 320 90" aria-hidden="true" data-signature><path d="M10 60 C 30 20, 50 20, 55 55 S 80 80, 95 40 S 120 10, 130 50 S 150 75, 170 45 C 180 30, 195 30, 200 50 S 220 70, 240 40 S 270 20, 310 35"/></svg></section>
${marquee(MQ.people)}
<section class="loves" data-theme="light">
  <div class="grid"><h2 class="h-sm">Places ${p.name.split(' ')[0]} loves</h2></div>
  <div class="loves-list grid">${loves.filter((l) => !pageUsed.has(photoN(fresh([`${l.pre}-${l.slug}-1`, `${l.pre}-${l.slug}-2`])))).map((l) => `<a class="love" href="${u(l.href)}" data-tilt>${media(fresh([`${l.pre}-${l.slug}-1`, `${l.pre}-${l.slug}-2`]), l.shots[0], { ratio: '4/5', speed: 0 })}<h3>${l.name}</h3></a>`).join('')}</div>
</section>
<a class="next" href="${u(`personnes/${n.slug}/`)}" data-theme="dark">
  <div class="next-media">${media(`person-${n.slug}-1`, `${n.name}, ${n.role.toLowerCase()}`, { ratio: 'auto', speed: 0 })}</div>
  <span class="next-k">Next</span><span class="next-name h-xl">${n.name}</span>${arrow}
</a>`;
  return layout({ title: `${p.name}, ${p.role}, Domaine Valcourt`, description: p.lead, body, page: 'person' });
}

// ------------------------------------------------------------------ index pages
function residencesIndex() {
  const rows = D.residences.slice(0, 3).map((r) => ({ img: `residence-${r.slug}-2`, shot: r.shots[1], title: r.name, text: r.lead, href: u(`residences/${r.slug}/`) }));
  const body = `
${pageHead('Les Résidences', 'Six types of home across five buildings, from 48 m² to 320 m². {{Every one opens onto a garden, a balcony or a roof terrace.}}')}
<section class="res-sec res-sec-page" data-theme="light">${residencesBrowser({ filters: true })}</section>
${marquee(MQ.residences)}
${imageRows(rows)}
<section class="visit-sec tx-check" data-theme="light"><div class="grid">${split('h2', 'Homes [[available now]]', 'h-lg visit-title')}<div class="visit-avail visit-avail-full">${availabilityTable()}</div></div></section>`;
  return layout({ title: 'Les Résidences, Domaine Valcourt', description: 'Six types of home at Domaine Valcourt, from a pied-à-terre to a penthouse with a roof garden.', body, page: 'residences' });
}

function buildingsIndex() {
  const body = `
${pageHead('Les Bâtiments', '{{One great house of 1872}}, two new wings, an orangery and a row of carriage houses, all in the same Paris limestone.')}
${buildingIndex()}
${marquee(MQ.buildings)}
${estateMap()}`;
  return layout({ title: 'Les Bâtiments, Domaine Valcourt', description: 'The five buildings of Domaine Valcourt.', body, page: 'buildings' });
}

function gardensIndex() {
  const rows = D.gardens.map((g) => ({ img: `garden-${g.slug}-2`, shot: g.shots[1], title: g.name, text: g.lead, href: u(`jardins/${g.slug}/`) }));
  const body = `
${pageHead('Les Jardins', '{{A yard of 1.2 hectares}}, a winter garden, roofs of wildflowers, a kitchen garden and one quiet court of old lime trees.')}
${gardensGallery()}
${marquee(MQ.gardens)}
${imageRows(rows)}`;
  return layout({ title: 'Les Jardins, Domaine Valcourt', description: 'The gardens of Domaine Valcourt.', body, page: 'gardens' });
}

function spacesIndex() {
  const body = `${pageHead('Les Espaces', '{{Six shared rooms}} for every resident, open early and late, and looked after by the estate team.')}${spacesAccordion({ full: true })}${marquee(MQ.spaces)}${lifeStack()}`;
  return layout({ title: 'Les Espaces, Domaine Valcourt', description: 'Shared spaces at Domaine Valcourt.', body, page: 'spaces' });
}

function servicesIndex() {
  const body = `${pageHead('Les Services', 'Five services run by the estate’s own team, {{included in every home’s service charge}}.')}${marquee(MQ.services)}${servicesSection({ full: true })}${numbersSection()}`;
  return layout({ title: 'Les Services, Domaine Valcourt', description: 'Services at Domaine Valcourt.', body, page: 'services' });
}

function storiesIndex() {
  const cats = [...new Set(D.stories.map((s) => s.cat))];
  const body = `
${pageHead('Histoires', '{{Stories and tales from the estate}}: its history, its gardens, its restorers and the people who live here now.')}
<section class="stories-page" data-theme="light" data-story-filter>
  <div class="grid"><div class="cat-filter">${['All', ...cats].map((c, i) => `<button class="btn btn-cat${i === 0 ? ' is-active' : ''}" data-cat="${c}"><span class="pill-text" data-text="${c}">${c}</span></button>`).join('')}</div></div>
  <div class="stories-grid grid scatter" data-scatter>${storyCard(D.stories[0], 0, true)}${D.stories.slice(1).map((s, i) => storyCard(s, i + 1, false, false, scatterAt(i))).join('')}</div>
</section>
${marquee(MQ.stories)}`;
  return layout({ title: 'Histoires, Domaine Valcourt', description: 'Stories and tales from Domaine Valcourt.', body, page: 'stories' });
}

function peopleIndex() {
  const cards = D.people.map((p, i) => { const sc = scatterAt(i); return `<a class="pcard sc" href="${u(`personnes/${p.slug}/`)}" ${sc.attrs}>${media(`person-${p.slug}-1`, `${p.name}, ${p.role.toLowerCase()}`, { ratio: sc.ratio, speed: 0 })}<div class="pcard-meta"><h3>${p.name}</h3><span>${p.role}</span></div></a>`; }).join('');
  const body = `
${pageHead('Les Personnes', 'Gardeners, concierges, makers and neighbours. {{The estate is only as good as the people in it.}}')}
${peopleList()}
${marquee(MQ.people)}
<section class="team" data-theme="light"><div class="team-grid grid scatter" data-scatter>${cards}</div></section>
<section class="founder grid" data-theme="light"><blockquote class="h-md" data-split>“My great-great-grandfather moved this house four metres [[to save nine trees]]. We tried to restore it in that spirit.”</blockquote><svg class="signature" viewBox="0 0 320 90" aria-hidden="true" data-signature><path d="M12 55 C 28 18, 52 22, 48 58 S 74 82, 92 44 S 118 12, 126 52 S 152 70, 168 42 C 184 24, 198 36, 204 52 S 226 66, 246 38 S 276 26, 308 40"/></svg><p class="muted">Claire Varenne, architect of the restoration</p></section>`;
  return layout({ title: 'Les Personnes, Domaine Valcourt', description: 'The people of Domaine Valcourt.', body, page: 'people' });
}

function quartierIndex() {
  const body = `
${pageHead('Le Quartier', 'Markets, schools, cafés and a theatre within a few minutes on foot, and {{the Bois de Boulogne at the end of the street}}.')}
${quartierSection({ full: true })}
${marquee(MQ.quartier)}
${imageRows([
    { img: 'quartier-1', shot: 'Market stalls under plane trees', title: 'Marché des Tilleuls', text: 'Three mornings a week, forty stalls fill the square at the end of the street: cheese, fish, flowers and the best bread in the arrondissement.' },
    { img: 'quartier-2', shot: 'Path into the Bois de Boulogne', title: 'Bois de Boulogne', text: 'Nine minutes on foot to 845 hectares of woods, lakes and riding paths. Residents run there most mornings.' },
    { img: 'quartier-3', shot: 'Theatre façade lit at night', title: 'Théâtre du Ranelagh', text: 'An old wooden theatre with a programme of chamber music, plays and the occasional silent film.' },
  ])}`;
  return layout({ title: 'Le Quartier, Domaine Valcourt', description: 'The neighbourhood around Domaine Valcourt.', body, page: 'quartier' });
}

function visitIndex() {
  const body = `
${pageHead('Visiter', 'Visits run Monday to Saturday, 9:00 to 19:00. Tell us a little about what you are looking for and we will {{call you back within a day}}.')}
<section class="visit-sec visit-page tx-check" data-theme="light">
  <div class="grid">
    <div class="visit-avail visit-avail-full">${availabilityTable()}</div>
    <div class="visit-form-wrap">${split('h2', 'Request [[a visit]]', 'h-md')}${visitForm()}</div>
    <div class="visit-contact"><p><span class="muted">Address</span><br>${D.site.address}<br>${D.site.city}</p><p><span class="muted">Email</span><br><a href="mailto:${D.site.email}">${D.site.email}</a></p><p><span class="muted">Phone</span><br>${D.site.phone}</p></div>
  </div>
</section>
${marquee(MQ.visit)}`;
  return layout({ title: 'Visiter, Domaine Valcourt', description: 'Book a visit to Domaine Valcourt.', body, page: 'visit' });
}

function legal() {
  const body = `
${pageHead('Mentions légales', 'Domaine Valcourt is a fictional estate created for this website. No homes are for sale, and no data you enter is sent anywhere.')}
<section class="legal grid" data-theme="light"><div class="legal-text">
<h2 class="h-sm">Publisher</h2><p>This site is a design project. Names, places, people and stories are invented.</p>
<h2 class="h-sm">Data</h2><p>The forms on this site do not send or store anything. There are no cookies and no tracking.</p>
<h2 class="h-sm">Typefaces</h2><p>Inter Tight and Instrument Sans, both under the SIL Open Font License.</p>
</div></section>`;
  return layout({ title: 'Mentions légales, Domaine Valcourt', description: 'Legal notice.', body, page: 'legal' });
}

function notFound() {
  const body = `<section class="nf" data-theme="light"><h1 class="h-xl" data-split>This door leads [[nowhere]].</h1><p data-fade>The page you were looking for is not on the estate.</p>${pill(u(), 'Back to the yard', 'pill-dark')}</section>`;
  return layout({ title: 'Page not found, Domaine Valcourt', description: 'Page not found.', body, page: 'nf' });
}

// ------------------------------------------------------------------ write
// Copy emphasis: {{words}} = bold, [[words]] = bold in the accent colour.
// Inside tags (alt, aria-label, data-text...), <title>, <script> and <style> the markers are simply removed.
const strip = (t) => t.replace(/\{\{|\}\}|\[\[|\]\]/g, '');
function emphasize(html) {
  let raw = false;
  return html.split(/(<[^>]+>)/).map((part) => {
    if (part.startsWith('<')) {
      if (/^<(script|style|title)\b/i.test(part)) raw = true;
      else if (/^<\/(script|style|title)>/i.test(part)) raw = false;
      return strip(part);
    }
    if (raw) return /\[\[|\{\{/.test(part) ? strip(part) : part;
    return part.replace(/\[\[(.+?)\]\]/g, '<b class="em em-c">$1</b>').replace(/\{\{(.+?)\}\}/g, '<b class="em">$1</b>');
  }).join('');
}
function write(rel, html) {
  html = emphasize(html);
  const file = path.join(SRC, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}
// clean previous html
(function clean(dir) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, f.name);
    if (f.isDirectory() && !['js', 'css'].includes(f.name)) { clean(p); if (!fs.readdirSync(p).length) fs.rmdirSync(p); }
    else if (f.isFile() && f.name.endsWith('.html')) fs.unlinkSync(p);
  }
})(SRC);

write('index.html', home());
write('residences/index.html', residencesIndex());
D.residences.forEach((r, i) => write(`residences/${r.slug}/index.html`, residencePage(r, i)));
write('batiments/index.html', buildingsIndex());
D.buildings.forEach((b, i) => write(`batiments/${b.slug}/index.html`, buildingPage(b, i)));
write('jardins/index.html', gardensIndex());
D.gardens.forEach((g, i) => write(`jardins/${g.slug}/index.html`, gardenPage(g, i)));
write('espaces/index.html', spacesIndex());
D.spaces.forEach((s, i) => write(`espaces/${s.slug}/index.html`, spacePage(s, i)));
write('services/index.html', servicesIndex());
D.services.forEach((s, i) => write(`services/${s.slug}/index.html`, servicePage(s, i)));
write('histoires/index.html', storiesIndex());
D.stories.forEach((s, i) => write(`histoires/${s.slug}/index.html`, storyPage(s, i)));
write('personnes/index.html', peopleIndex());
D.people.forEach((p, i) => write(`personnes/${p.slug}/index.html`, personPage(p, i)));
write('quartier/index.html', quartierIndex());
write('visiter/index.html', visitIndex());
write('mentions-legales/index.html', legal());
write('404.html', notFound());

// image checklist
// Every spot must be used somewhere, and the site must not invent new ones.
const unusedSpots = Object.keys(SPOTS).filter((k) => !imageLog.has(k) && k !== 'hero-sky');
const missing = IMAGES.filter((i) => !webPhoto(i)).map((i) => i.n);
if (missing.length) console.warn('Photos without web files (placeholders shown):', missing.join(', '));
if (unusedSpots.length) console.warn('Spots not placed on any page:', unusedSpots.join(', '));
writeImageDocs({ ROOT, IMAGES, SPOTS, BATCHES, fileName, fileForPhoto });
console.log(`Generated pages. ${Object.keys(SPOTS).length} photo spots, ${IMAGES.length} photos.`);
