**Live site: https://ltd-2005.github.io/valcourt/**

# Domaine Valcourt

Website for Domaine Valcourt, a fictional walled estate of five Haussmann-style buildings around one great yard in the 16th arrondissement of Paris. English copy, French names, no prices.

## Pages

- Home, with 17 sections plus the footer
- Résidences (6 home types, each with its own page)
- Bâtiments (5 buildings), Jardins (5 gardens), Espaces (6 shared spaces), Services (5 services)
- Histoires (8 stories), Personnes (8 people), Quartier, Visiter, Mentions légales, 404

55 pages in total.

## Adding the photos

Every image is a placeholder for now. `IMAGES.md` lists all 186 of them with the file name each one expects and a short description of the shot.

1. Put the photo in `public/images/` with the exact file name from `IMAGES.md` (`.jpg`, `.jpeg`, `.png`, `.webp` and `.avif` all work).
2. Commit and push. The site rebuilds and the photo replaces its placeholder.

The hero needs `hero-building.png`: Le Grand Valcourt cut out on a transparent background. Until it is added, a drawn façade stands in. An optional `hero-sky.jpg` replaces the drawn sky and clouds.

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
