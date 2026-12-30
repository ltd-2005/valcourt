import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('src');
function htmlFiles(dir, out = {}) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, f.name);
    if (f.isDirectory()) htmlFiles(p, out);
    else if (f.name.endsWith('.html')) out[path.relative(root, p).replace(/\\/g, '/').replace(/\.html$/, '')] = p;
  }
  return out;
}

const base = process.env.BASE_PATH || '/valcourt/';

// The page opens only once the typefaces are in, and the browser finds them late (after the stylesheet), so every page
// asks for its Latin files at the top of <head>. The static bold is only used by the outlined ghost words.
const preloadFonts = {
  name: 'preload-fonts',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    handler(html, { bundle }) {
      const names = ['inter-tight-latin-wght-normal', 'instrument-sans-latin-wght-normal'];
      if (html.includes('data-ghost')) names.push('inter-tight-latin-700-normal');
      const files = Object.keys(bundle || {});
      const links = names.map((n) => files.find((f) => f.includes(`${n}-`) && f.endsWith('.woff2'))).filter(Boolean)
        .map((f) => `<link rel="preload" as="font" type="font/woff2" crossorigin href="${base}${f}">\n`);
      return html.replace('<meta name="viewport"', `${links.join('')}<meta name="viewport"`);
    },
  },
};

export default defineConfig({
  root,
  plugins: [preloadFonts],
  base,
  publicDir: path.resolve('public'),
  build: {
    outDir: path.resolve('dist'),
    emptyOutDir: true,
    rollupOptions: { input: htmlFiles(root) },
  },
});
