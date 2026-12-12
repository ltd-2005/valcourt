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

export default defineConfig({
  root,
  base: process.env.BASE_PATH || '/valcourt/',
  publicDir: path.resolve('public'),
  build: {
    outDir: path.resolve('dist'),
    emptyOutDir: true,
    rollupOptions: { input: htmlFiles(root) },
  },
});
