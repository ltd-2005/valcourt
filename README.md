**Live site: https://ltd-2005.github.io/valcourt/**

# Domaine Valcourt

Website for Domaine Valcourt, a fictional walled estate of five Haussmann-style buildings around one great yard in the 16th arrondissement of Paris. English copy, French names, no prices.

## Pages

- Home, with 18 sections plus the footer
- Résidences (6 home types, each with its own page)
- Bâtiments (5 buildings), Jardins (5 gardens), Espaces (6 shared spaces), Services (5 services)
- Histoires (8 stories), Personnes (8 people), Quartier, Visiter, Mentions légales, 404

55 pages in total.

## Photos

The site has 70 photo spots, filled by 50 photos. All 50 are in.

- `docs/image-prompts.md` has the image-generator prompt for each photo, numbered in batches (photos that share a setting, light or season sit next to each other).
- `IMAGES.md` lists the 50 file names and which spots each one fills.

The web files in `public/images/` are built from the originals, named `<number>-<slug>.png` (for example `4-la-grande-cour-from-the-roof.png`):

```bash
pip install pillow numpy opencv-python-headless
python3 tools/remove-gemini-mark.py <originals folder> <clean folder>   # removes the Gemini sparkle by reversing its blend
python3 tools/make-photos.py <clean folder>                              # add photo numbers to rebuild only those, --force to redo
```

`make-photos.py` writes AVIF and WebP at three or four widths per photo, picking the lowest quality that still scores SSIM 0.965 against the original, and records sizes, an average colour and a tiny preview in `scripts/photos.json`. To replace a photo, rebuild it and bump `CACHE` in `public/sw.js` (or rename the file), so returning visitors get the new one.

How photos load (`src/js/photos.js`): the hero photos are preloaded; the loader lifts when they are in (2.6 s at most); photos on the first screen start at high priority while the rest wait; then everything within two screens loads, then the rest of the page nearest first. Each photo is fetched at the width it is drawn at, up to 2x. On slow connections photos load at 1x first and sharpen afterwards. A small service worker keeps photos cached between visits, since GitHub Pages only caches for ten minutes.

## Running it locally

```bash
npm install
npm run dev      # local server with live reload
npm run build    # builds the site into dist/
npm run preview  # serves the built site
```

The pages are generated from `scripts/data.mjs` (all names, copy and facts) by `scripts/generate.mjs`, so edit the data file to change the text on any page.

## Stack

Vite, GSAP with ScrollTrigger, and Lenis for smooth scrolling. Two fonts: Inter Tight for headings and Instrument Sans for text, both self-hosted.

## Deploying

Every push to `main` builds and deploys the site to GitHub Pages through `.github/workflows/deploy.yml`.
