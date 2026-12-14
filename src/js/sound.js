// Sound: soft interface sounds made in the browser with Web Audio (no audio files to download).
// Every sound is synthesised once into a tiny buffer when the visitor first interacts, then replayed on the
// audio thread, so nothing here touches layout or the scroll loop.
// Browsers keep audio locked until the first click, tap or key press: until then everything stays silent.
// The header button turns sound on and off; the choice is remembered in localStorage.

const KEY = 'valcourt-sound';
const TKEY = 'valcourt-transition';
const read = (k, s = localStorage) => { try { return s.getItem(k); } catch (e) { return null; } };
const write = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* storage blocked */ } };

const AC = window.AudioContext || window.webkitAudioContext;
let on = read(KEY) !== 'off';
let ctx = null, master = null, bufs = null;
const last = {};

// ------------------------------------------------------------ synthesis (runs once, ~5 ms)
function make() {
  const sr = ctx.sampleRate;
  const render = (dur, fn) => {
    const n = Math.ceil(dur * sr), b = ctx.createBuffer(1, n, sr), d = b.getChannelData(0);
    let peak = 0;
    for (let i = 0; i < n; i++) { d[i] = fn(i / sr, i); peak = Math.max(peak, Math.abs(d[i])); }
    // normalise, then a 4 ms fade at both ends so no sound starts or stops with a click
    const f = Math.floor(0.004 * sr);
    for (let i = 0; i < n; i++) { let g = 1 / (peak || 1); if (i < f) g *= i / f; if (i > n - f) g *= (n - i) / f; d[i] *= g; }
    return b;
  };
  const TAU = Math.PI * 2;
  let seed = 7;
  const noise = () => { seed = (seed * 16807) % 2147483647; return (seed / 2147483647) * 2 - 1; };

  // hover: a light tap on fine paper (a high, very short tone with a breath of noise)
  let hp = 0, hpPrev = 0;
  const hover = render(0.07, (t) => {
    const x = noise(); hp = 0.86 * (hp + x - hpPrev); hpPrev = x; // high-passed noise
    const att = Math.min(1, t / 0.002);
    return att * (Math.sin(TAU * 2350 * t) * Math.exp(-t * 85) * 0.55 + Math.sin(TAU * 3720 * t) * Math.exp(-t * 140) * 0.18 + hp * Math.exp(-t * 320) * 0.35);
  });

  // click: a soft wooden "tock" whose pitch settles as it rings
  let ph = 0, lp = 0;
  const click = render(0.16, (t) => {
    const f = 380 + 260 * Math.exp(-t * 60);
    ph += (TAU * f) / sr;
    lp += 0.25 * (noise() - lp); // low-passed noise for the knock
    const att = Math.min(1, t / 0.0015);
    return att * (Math.sin(ph) * Math.exp(-t * 38) + Math.sin(ph * 2.76) * Math.exp(-t * 95) * 0.28 + lp * Math.exp(-t * 260) * 0.9);
  });

  // chime: a felt-piano bell at A4, pitched by playbackRate, for sections and the sound button
  const partials = [[1, 1, 3.2], [2.005, 0.32, 5.5], [3.01, 0.11, 8], [4.23, 0.05, 12]];
  const chime = render(1.8, (t) => {
    const att = Math.min(1, t / 0.008);
    let s = 0;
    for (const [m, a, dk] of partials) s += Math.sin(TAU * 440 * m * t) * a * Math.exp(-t * dk);
    return att * s;
  });

  // wipe: an airy whoosh (noise through a band-pass that sweeps up then settles) for the cream page wipe
  let lo = 0, bp = 0;
  const WD = 1.05;
  const wipe = render(WD, (t) => {
    const p = t / WD;
    const fc = 260 + 1900 * Math.sin(Math.PI * Math.min(1, p * 1.15)) ** 2;
    const F = 2 * Math.sin((Math.PI * fc) / sr), Q = 0.9;
    const hi = noise() - lo - Q * bp; bp += F * hi; lo += F * bp; // state-variable band-pass
    const env = Math.sin(Math.PI * Math.min(1, p ** 0.8)) ** 2;
    return bp * env;
  });
  bufs = { hover, click, chime, wipe };
}

function ensure() {
  if (!AC) return false;
  if (!ctx) {
    try { ctx = new AC({ latencyHint: 'interactive' }); } catch (e) { return false; }
    master = ctx.createGain();
    master.gain.value = 0.9;
    const soften = ctx.createBiquadFilter(); // takes the edge off the top end on bright speakers
    soften.type = 'lowpass'; soften.frequency.value = 9000;
    master.connect(soften).connect(ctx.destination);
    make();
  }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  return true;
}

/** Plays a sound if sound is on and the browser lets it. opts: { vol, rate, pan, gap } */
export function play(name, { vol = 1, rate = 1, pan = 0, gap = 0 } = {}) {
  if (!on || !ctx || ctx.state !== 'running' || !bufs) return;
  const now = ctx.currentTime;
  if (gap && last[name] && now - last[name] < gap) return;
  last[name] = now;
  const src = ctx.createBufferSource();
  src.buffer = bufs[name];
  src.playbackRate.value = rate;
  const g = ctx.createGain();
  g.gain.value = vol;
  let node = src.connect(g);
  if (pan && ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = pan; node = node.connect(p); }
  node.connect(master);
  src.start(now);
}

const SCALE = [1, 1.122, 1.26, 1.498, 1.682, 2]; // A major pentatonic, with the octave
let note = 0;
export const sfx = {
  hover: () => play('hover', { vol: 0.07, rate: 0.96 + Math.random() * 0.08, gap: 0.05 }),
  click: () => play('click', { vol: 0.17, rate: 0.97 + Math.random() * 0.06, gap: 0.04 }),
  // dark sections ring an octave lower; notes walk up the scale as the visitor goes down the page
  section: (dark) => { note = (note + 1 + (Math.random() < 0.3 ? 1 : 0)) % SCALE.length; play('chime', { vol: 0.075, rate: SCALE[note] * (dark ? 0.5 : 1), gap: 0.9 }); },
  wipeOut: () => play('wipe', { vol: 0.15, rate: 1, pan: 0 }),
  wipeIn: () => play('wipe', { vol: 0.11, rate: 1.12, pan: 0 }),
  menu: (open) => play('wipe', { vol: 0.09, rate: open ? 1.35 : 1.6 }),
};

// ------------------------------------------------------------ wiring
const HOVER = 'a[href], button, summary, label[for], [role="button"], [data-sound]';

export function initSound() {
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  // the page we arrive on from an in-site link may already be allowed to play (Chrome remembers the site):
  // try, so the incoming wipe is heard; otherwise wait for the first interaction
  if (on && read(TKEY, sessionStorage) && AC) ensure();
  const unlock = () => { if (on) ensure(); };
  ['pointerdown', 'keydown', 'touchend'].forEach((ev) => window.addEventListener(ev, unlock, { capture: true, passive: true }));

  // hover: once per element entered (moving between the letters of one link stays quiet)
  if (fine) {
    let cur = null;
    document.addEventListener('pointerover', (e) => {
      const el = e.target.closest?.(HOVER);
      if (el === cur) return;
      cur = el;
      if (el && !el.disabled) sfx.hover();
    }, { passive: true });
  }
  // click: on press, so it lands with the button's own press animation
  document.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    const el = e.target.closest?.(HOVER);
    if (el && !el.disabled && !el.hasAttribute('data-sound-btn')) sfx.click();
  }, { capture: true, passive: true });
  document.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest?.(HOVER)) sfx.click(); }, { passive: true });

  // sections: a soft chime as each one comes up past the lower third of the screen (once each, never the hero)
  const secs = [...document.querySelectorAll('main > section')].slice(1);
  if (secs.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      // only when it rises into view from below (scrolling down), not when it is already on screen at load
      if (!e.isIntersecting || e.boundingClientRect.top < window.innerHeight * 0.3) return;
      io.unobserve(e.target);
      sfx.section(e.target.dataset.theme === 'dark');
    }), { rootMargin: '0px 0px -35% 0px' });
    secs.forEach((s) => io.observe(s));
  }

  // pause the audio clock while the tab is hidden
  document.addEventListener('visibilitychange', () => { if (!ctx) return; if (document.hidden) ctx.suspend().catch(() => {}); else if (on) ctx.resume().catch(() => {}); });

  // the header button
  document.querySelectorAll('[data-sound-btn]').forEach((btn) => {
    const sync = () => {
      btn.classList.toggle('is-on', on);
      btn.setAttribute('aria-pressed', String(on));
      btn.setAttribute('aria-label', on ? 'Turn sound off' : 'Turn sound on');
      btn.title = on ? 'Sound on' : 'Sound off';
    };
    sync();
    btn.addEventListener('click', () => {
      on = !on;
      write(KEY, on ? 'on' : 'off');
      document.querySelectorAll('[data-sound-btn]').forEach((b) => b.dispatchEvent(new Event('sound-sync')));
      if (on && ensure()) ctx.resume().then(() => play('chime', { vol: 0.09, rate: 1.498 })).catch(() => {});
    });
    btn.addEventListener('sound-sync', sync);
  });
}
