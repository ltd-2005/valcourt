// Writes docs/image-prompts.md (one self-contained prompt per photo) and IMAGES.md (where each photo goes).
import fs from 'node:fs';
import path from 'node:path';

const RAIL = ['4:3', '2:3', '1:1', '16:10', '3:4', '4:5', '3:2'];
const r = (s) => { const [a, b] = s.split(':').map(Number); return a / b; };
const pct = (x) => `${Math.round(x * 100)}%`;

// Shapes listed for a photo's spots -> ratios.
function shapesOf(photo, SPOTS) {
  const out = [];
  for (const [, [n, , shapes]] of Object.entries(SPOTS)) {
    if (n !== photo.n) continue;
    for (const sh of shapes) {
      if (sh.startsWith('story rail')) RAIL.forEach((x) => out.push({ name: `story card ${x}`, ratio: x }));
      else { const m = sh.match(/(\d+(?:\.\d+)?):(\d+(?:\.\d+)?)/); if (m) out.push({ name: sh.replace(/ png.*$/, ''), ratio: `${m[1]}:${m[2]}` }); }
    }
  }
  const seen = new Set();
  return out.filter((s) => (seen.has(s.name) ? false : seen.add(s.name)));
}

function cropNote(photo, shapes) {
  const m = r(photo.master);
  let tightW = 1, tightWName = '', tightH = 1, tightHName = '';
  for (const s of shapes) {
    const k = r(s.ratio);
    if (k < m) { const f = k / m; if (f < tightW) { tightW = f; tightWName = s.name; } }
    else { const f = m / k; if (f < tightH) { tightH = f; tightHName = s.name; } }
  }
  const parts = [];
  if (tightW < 0.999) parts.push(`the ${tightWName} crop keeps only the middle ${pct(tightW)} of the width`);
  if (tightH < 0.999) parts.push(`the ${tightHName} crop keeps only the middle ${pct(tightH)} of the height`);
  return { parts, list: shapes.map((s) => s.name).join(', ') };
}

const PX = { '3:2': '6000 x 4000', '4:5': '4800 x 6000', '3:4': '4500 x 6000', '16:11': '6400 x 4400' };

const STYLE = 'STYLE: a real, unretouched editorial photograph for a luxury residential estate in western Paris, the kind printed in an architecture and interiors magazine. Shot on a full-frame camera (Sony A7R V or Leica SL2) with a 35 mm or 50 mm prime lens at f/4 to f/5.6, ISO 100 to 400, on a tripod for interiors. Natural light only, true-to-life colour with a restrained, slightly muted palette of Paris limestone cream, warm grey, zinc blue-grey, deep lime-leaf green and oak brown, soft natural contrast, gentle highlight roll-off, real depth of field, fine organic film-like grain, crisp detail in stone, wood, linen and leaves. Materials look worn and lived in: chipped paint, uneven stone joints, creased linen, scuffed parquet, moss in cracks. Highest resolution the tool allows, ideally';
const PEOPLE = 'PEOPLE: nobody faces the camera and no face is visible at all, not even partly or blurred; people are seen from behind, from the side at a distance, or cropped so only hands and body show. They look absorbed in what they are doing, unposed, wearing simple natural fabrics.';
const NOPEOPLE = 'No people in the frame.';
const EDGE = 'EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a photo of a printed or framed picture.';
const AVOID = 'AVOID: any sign of AI generation, plastic or waxy surfaces, over-smooth skin, oversaturated colour, HDR halos, glowing edges, fake bokeh, warped or melting architecture, bent window frames, impossible perspective, extra or missing fingers, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a catalogue-perfect staged look, lens flare stars, dramatic fake skies, italic or any overlaid text.';

const HERO_SIDES = '## Extra hero cut-outs (outside the 50 site photos)\n\nTwo more transparent buildings stand set back on either side of Le Grand Valcourt in the home hero. Send them with the same numbering, 51 and 52, and they replace the drawn stand-ins.\n\n## 51. Pavillon Ouest cut out on a transparent background (left side of the hero)\n\n**Save as:** `51-hero-building-left.png`\n**Shape:** 5:4\n**Used in:** Home hero, set back on the left behind Le Grand Valcourt (photo 1). Its right-hand part is hidden behind the centrepiece, so the left half and the roofline matter most.\n\n```text\nA photorealistic photograph, aspect ratio 5:4, delivered as a transparent PNG, at least 5000 x 4000 pixels: Pavillon Ouest, a six-storey Paris Haussmann apartment building in the same pale Lutetian limestone as Le Grand Valcourt but plainer: a smooth ground floor with square-headed windows, simple moulded window surrounds without carved keystones, one continuous wrought-iron balcony on the fifth floor only, tall French windows with grey shutters folded back, planted window boxes on a few sills, a zinc mansard with plain dormers and three stone chimney stacks of uneven height.\n\nCOMPOSITION: The façade turns a few degrees to the right, towards the centre of the hero, so its left end is the nearest and largest part; the strongest detail (a corner chimney stack, the end of the balcony) sits in the left two thirds. Seen from a raised viewpoint about two floors up, the same height as photo 1, so the three buildings line up in one street. The building fills the full width of the frame and its ground floor runs off the bottom edge, which the site hides under the edge of the hero. Uneven details: one shutter half closed, a few pots on one balcony only, one lit window, a slightly crooked dormer curtain.\n\nLIGHT: Soft bright overcast morning light with a faint warm side light from the left, exactly like photo 1, so the three cut-outs match when they stand together.\n\nSTYLE: a real, unretouched editorial architecture photograph, full-frame camera, 50 mm prime at f/5.6, ISO 100, natural light, true colour with a muted palette of Paris limestone cream, warm grey and zinc blue-grey, soft natural contrast, fine grain, crisp detail in stone and ironwork. Weathered stone joints, streaks under the cornice, a little moss on a ledge.\n\nNo people in the frame.\n\nTRANSPARENCY: the background is fully transparent: only the building, cut cleanly along the roofline, chimneys and dormers, with no sky, ground, street, trees or people left in, and no halo, fringe or leftover sky pixels. A small transparent margin above the chimneys; the sides and bottom run to the edges.\n\nAVOID: any sign of AI generation, plastic or waxy surfaces, oversaturated colour, HDR halos, glowing edges, warped or melting architecture, bent window frames, impossible perspective, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, a centred one-point straight-on view, a catalogue-perfect staged look, a building taller than seven storeys, dramatic fake skies, italic or any overlaid text, watermark, logo or sparkle in a corner.\n```\n\n## 52. Pavillon Est cut out on a transparent background (right side of the hero)\n\n**Save as:** `52-hero-building-right.png`\n**Shape:** 5:4\n**Used in:** Home hero, set back on the right behind Le Grand Valcourt (photo 1). Its left-hand part is hidden behind the centrepiece, so the right half and the roofline matter most.\n\n```text\nA photorealistic photograph, aspect ratio 5:4, delivered as a transparent PNG, at least 5000 x 4000 pixels: Pavillon Est, a six-storey Paris Haussmann apartment building in the same pale Lutetian limestone as Le Grand Valcourt but plainer: deep balconies planted with small shrubs and trailing ivy on the second and fourth floors, simple window surrounds, tall French windows with grey shutters, a zinc mansard with round oculus windows instead of dormers, and two tall stone chimney stacks plus one short one.\n\nCOMPOSITION: The façade turns a few degrees to the left, towards the centre of the hero, so its right end is the nearest and largest part; the strongest detail (the planted balconies, a corner chimney) sits in the right two thirds. It must not mirror photo 51: different floor details, different roofline, different planting. Seen from a raised viewpoint about two floors up, the same height as photo 1, so the three buildings line up in one street. The building fills the full width of the frame and its ground floor runs off the bottom edge, which the site hides under the edge of the hero. Uneven details: one shutter half closed, a few pots on one balcony only, one lit window, a slightly crooked dormer curtain.\n\nLIGHT: Soft bright overcast morning light with a faint warm side light from the left, exactly like photo 1, so the three cut-outs match when they stand together.\n\nSTYLE: a real, unretouched editorial architecture photograph, full-frame camera, 50 mm prime at f/5.6, ISO 100, natural light, true colour with a muted palette of Paris limestone cream, warm grey and zinc blue-grey, soft natural contrast, fine grain, crisp detail in stone and ironwork. Weathered stone joints, streaks under the cornice, a little moss on a ledge.\n\nNo people in the frame.\n\nTRANSPARENCY: the background is fully transparent: only the building, cut cleanly along the roofline, chimneys and dormers, with no sky, ground, street, trees or people left in, and no halo, fringe or leftover sky pixels. A small transparent margin above the chimneys; the sides and bottom run to the edges.\n\nAVOID: any sign of AI generation, plastic or waxy surfaces, oversaturated colour, HDR halos, glowing edges, warped or melting architecture, bent window frames, impossible perspective, duplicated objects, gibberish lettering, readable signs or brand names, mirrored halves, a centred one-point straight-on view, a catalogue-perfect staged look, a building taller than seven storeys, dramatic fake skies, italic or any overlaid text, watermark, logo or sparkle in a corner.\n```\n';

export function writeImageDocs({ ROOT, IMAGES, SPOTS, BATCHES, fileName, fileForPhoto }) {
  const pillN = SPOTS['statement-film'][0], footN = SPOTS['footer-photo'][0], ex = IMAGES.find((i) => i.n === footN);
  const spotsFor = (n) => Object.entries(SPOTS).filter(([, v]) => v[0] === n);
  const people = IMAGES.filter((i) => i.people);

  const prompts = IMAGES.map((p) => {
    const shapes = shapesOf(p, SPOTS);
    const c = cropNote(p, shapes);
    const where = spotsFor(p.n).map(([, v]) => v[1]).join('; ');
    const px = PX[p.master] || '6000 x 4000';
    const prompt = [
      `A photorealistic photograph, aspect ratio ${p.master}${p.png ? ', delivered as a transparent PNG' : ''}, at least ${px} pixels: ${p.subject}.`,
      `COMPOSITION: ${p.composition} Keep the main subject inside the middle half of the frame and slightly off centre, so it survives every crop the site makes (${c.list})${c.parts.length ? `; ${c.parts.join(', and ')}` : ''}.`,
      `LIGHT: ${p.light}`,
      `${STYLE} ${px} pixels, sharp from corner to corner, no upscaling artifacts, no noise smearing.`,
      p.people ? PEOPLE : NOPEOPLE,
      p.extra || '',
      p.png ? 'TRANSPARENCY: the background is fully transparent; edges of the cut-out are clean and natural, with no halo, fringe or leftover sky pixels.' : EDGE,
      AVOID,
    ].filter(Boolean).join('\n\n');
    const bi = BATCHES.findIndex((b) => b.ids[0] === p.n);
    const head = bi >= 0 ? `# Batch ${bi + 1}: ${BATCHES[bi].name} (photos ${BATCHES[bi].ids[0]} to ${BATCHES[bi].ids[BATCHES[bi].ids.length - 1]})\n\n${BATCHES[bi].note}\n\n` : '';
    return `${head}## ${p.n}. ${p.title}\n\n**Save as:** \`public/images/${fileName(p)}\`  \n**Shape:** ${p.master}${p.people ? '  \n**People:** yes, never facing the camera' : ''}  \n**Used in:** ${where}\n\n\`\`\`text\n${prompt}\n\`\`\`\n`;
  }).join('\n');

  const md = `# Domaine Valcourt: image prompts

These are the 50 photos the site uses. Each prompt below is complete on its own: paste one into your image generator as it is. The site has 70 photo spots, and several spots share a photo, so every photo here is used at least once.

Nothing has been generated yet. These are prompts only.

## Batches

The photos are numbered in batches. Photos in the same batch share a setting, light or season, so generate each batch in one sitting with the same tool and settings, and they will look like one shoot.

${BATCHES.map((b, i) => `${i + 1}. **${b.name}** (photos ${b.ids[0]} to ${b.ids[b.ids.length - 1]}): ${b.note}`).join('\n')}

## How to name and add the files

Every file name starts with its prompt number, then a short name from the caption, for example \`${fileName(ex)}\`. Numbers run from 1 to 50 with no gaps, so it is easy to see which ones are done. Put the file in \`public/images/\`, push, and the photo replaces its placeholder everywhere it is used. The site ignores the leading number when it matches files, so \`${ex.slug}.jpg\` works too. JPG, PNG, WebP and AVIF are all fine. Photo 1 must be a transparent PNG.

## How the pictures are cropped

The site cuts the same photo to different shapes in different places, so each prompt asks for the subject in the middle half of the frame, a little off centre.

- Full-screen headers are 16:9 on a computer and about 9:19.5 on a phone. On a phone only a narrow middle strip of a landscape photo shows.
- Cards and tiles are 4:5, 3:4 or square.
- The day panels on the home page are tall slivers (about 1:3) until you hover them, then open to about 3:4.
- The story cards on the home page come in 4:3, 2:3, square, 16:10, 3:4, 4:5 and 3:2.
- Photo ${pillN} is also shown as a small 2.3:1 pill inside the opening headline, so it needs a bold, simple shape in the middle band and no people.
- Photo ${footN} also sits behind the footer as a wide 21:9 strip that slowly drifts.

Each prompt names the tightest crop it gets and how much of the frame that crop keeps.

## Rules for the edges

Every photo must fill its canvas to all four edges: no white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a printed or framed picture. Each prompt says this, and the Avoid list repeats it. A generator's own corner watermark or logo can't be removed with a prompt. If one appears, regenerate or switch tools, and don't save that file. If you'd like a safety net, I can add a small script that trims a plain border off any photo before it goes on the site.

## Rules for people

${people.length} of the 50 photos include people (${people.map((p) => p.n).join(', ')}). Nobody faces the camera and no face is visible: people are seen from behind, from the side at a distance, or only as hands. There are no portraits anywhere on the site. The people pages use photos of each person's corner of the estate instead.

## Style shared by every prompt

Natural light, true colour, a muted palette of Paris limestone, zinc, lime-leaf green and oak, real lens depth of field and fine grain. Every composition is off-axis and a little uneven: no mirrored halves, centred subjects, matching pairs or tidy rows, plus small real-life imperfections. These rules are already written into every prompt below.

---

${prompts}

${HERO_SIDES}`;
  fs.mkdirSync(path.join(ROOT, 'docs'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'docs', 'image-prompts.md'), md);

  const rows = IMAGES.map((p) => `| ${fileForPhoto(p) ? 'yes' : ''} | ${p.n} | \`${fileName(p)}\` | ${spotsFor(p.n).map(([k]) => `\`${k}\``).join(', ')} |`).join('\n');
  fs.writeFileSync(path.join(ROOT, 'IMAGES.md'), `# Image list

The site has 70 photo spots, filled by 50 photos. The prompts for all 50 are in [docs/image-prompts.md](docs/image-prompts.md).

Save each photo in \`public/images/\` with the file name below and push. It fills every spot listed next to it. The leading number is only there to keep the files in order, so the site also accepts the name without it.

| Added | # | File | Spots |
| --- | --- | --- | --- |
${rows}
`);
}
