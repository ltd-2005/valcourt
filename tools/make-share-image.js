// Renders public/share.jpg (link preview image) from the local preview: npx vite preview --port 4173, then node tools/make-share-image.js and resize /tmp/share2x.png to 1200x630.
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 2 });
 await p.goto('http://localhost:4173/valcourt/', { waitUntil: 'load' }); await p.waitForTimeout(6500);
 await p.addStyleTag({ content: '.site-header,.grain,.hero-scroll,.hero-sub,.hero-facts,.hero-shade{visibility:hidden!important}' });
 await p.waitForTimeout(500);
 await p.screenshot({ path: '/tmp/share2x.png' }); await b.close(); })();
