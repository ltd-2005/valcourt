**Live site: https://ltd-2005.github.io/valcourt/**

# Domaine Valcourt

Website for Domaine Valcourt, a fictional walled estate of five Haussmann-style buildings around one great yard in the 16th arrondissement of Paris. English copy, French names, no prices.

## Pages

- Home, with 18 sections plus the footer
- Résidences (6 home types, each with its own page)
- Bâtiments (5 buildings), Jardins (5 gardens), Espaces (6 shared spaces), Services (5 services)
- Histoires (8 stories), Personnes (8 people), Quartier, Visiter, Mentions légales, 404

55 pages in total.

## Adding the photos

The site has 70 photo spots, filled by 50 photos. Every image is a placeholder for now.

- `docs/image-prompts.md` has one complete image-generator prompt for each of the 50 photos, with its shape, crops and file name.
- `IMAGES.md` lists the 50 file names and which spots each one fills.

Each file name starts with its prompt number, for example `4-la-grande-cour-from-the-roof.jpg`, so you can track which ones are done. Photos are numbered in batches: photos that share a setting, light or season sit next to each other, so you can generate each batch in one sitting. Put the photo in `public/images/` and push. It replaces its placeholder everywhere it's used. The build ignores the leading number when it matches files, so the name without it works too. JPG, PNG, WebP and AVIF are all fine.

The hero needs `1-le-grand-valcourt-cut-out.png`: Le Grand Valcourt cut out on a transparent background. Until it is added, a drawn façade stands in. `2-cloudy-blue-paris-sky.jpg` replaces the drawn sky and clouds.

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
