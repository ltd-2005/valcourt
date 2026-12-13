// Drawn SVGs: the placeholder hero building, the estate plan and the neighbourhood map.

/** Haussmann-style façade used until hero-building.png is supplied. Transparent background. */
export function buildingSVG(bays = 11, label = 'Le Grand Valcourt (placeholder drawing until the building photo is added)') {
  const left = 60, bayW = (1600 - left * 2) / 11, W = Math.round(left * 2 + bayW * bays);
  const floorsY = [300, 425, 550, 675, 800]; // window rows, floors 1 to 5 (top row first)
  let s = '';
  // chimneys
  [150, 420, 760, 1080, 1420].map((x) => Math.round(x * W / 1600)).filter((x, i, a) => bays > 6 || i % 2 === 0).forEach((x, i) => {
    s += `<rect x="${x}" y="${40 + (i % 2) * 18}" width="46" height="110" fill="#a59f95"/><rect x="${x - 4}" y="${34 + (i % 2) * 18}" width="54" height="12" fill="#8f897f"/>`;
    s += `<rect x="${x + 8}" y="${20 + (i % 2) * 18}" width="10" height="16" fill="#7c766d"/><rect x="${x + 26}" y="${22 + (i % 2) * 18}" width="10" height="14" fill="#7c766d"/>`;
  });
  // mansard
  s += `<path d="M${left - 10} 250 L${left + 70} 110 L${W - left - 70} 110 L${W - left + 10} 250 Z" fill="#6f7782"/>`;
  s += `<path d="M${left + 70} 110 L${W - left - 70} 110 L${W - left - 60} 100 L${left + 60} 100 Z" fill="#5a616b"/>`;
  for (let i = 0; i < 40; i++) { const x = left + 40 + i * ((W - 2 * left - 80) / 40); s += `<line x1="${x}" y1="${118}" x2="${x + (i < 20 ? -14 : 14)}" y2="${248}" stroke="#636b75" stroke-width="2"/>`; }
  // dormers
  for (let b = 0; b < bays; b++) {
    const cx = left + bayW * b + bayW / 2;
    s += `<rect x="${cx - 32}" y="150" width="64" height="92" fill="#d8d1c3"/><rect x="${cx - 22}" y="166" width="44" height="70" fill="#3f4650"/><line x1="${cx}" y1="166" x2="${cx}" y2="236" stroke="#d8d1c3" stroke-width="3"/><line x1="${cx - 22}" y1="196" x2="${cx + 22}" y2="196" stroke="#d8d1c3" stroke-width="3"/>`;
    s += b % 2 ? `<path d="M${cx - 42} 152 Q${cx} 112 ${cx + 42} 152 Z" fill="#cfc7b7"/>` : `<path d="M${cx - 42} 152 L${cx} 120 L${cx + 42} 152 Z" fill="#cfc7b7"/>`;
  }
  // main stone body
  s += `<rect x="${left}" y="250" width="${W - 2 * left}" height="850" fill="#e2dccf"/>`;
  // cornices
  s += `<rect x="${left - 16}" y="246" width="${W - 2 * left + 32}" height="18" fill="#cbc3b3"/><rect x="${left - 10}" y="264" width="${W - 2 * left + 20}" height="8" fill="#b9b09f"/>`;
  [395, 520, 645, 770, 900].forEach((y, i) => { s += `<rect x="${left - (i === 0 || i === 3 ? 8 : 0)}" y="${y}" width="${W - 2 * left + (i === 0 || i === 3 ? 16 : 0)}" height="${i === 4 ? 14 : 6}" fill="#cfc7b7"/>`; });
  // stone coursing lines
  for (let y = 280; y < 900; y += 25) s += `<line x1="${left}" y1="${y}" x2="${W - left}" y2="${y}" stroke="#d6cfc1" stroke-width="1"/>`;
  // windows
  for (let f = 0; f < floorsY.length; f++) {
    const y = floorsY[f];
    const h = f === 2 ? 108 : 96;
    for (let b = 0; b < bays; b++) {
      const cx = left + bayW * b + bayW / 2, w = 60;
      s += `<rect x="${cx - w / 2 - 8}" y="${y - 8}" width="${w + 16}" height="${h + 14}" fill="#d3cbbb"/>`;
      s += `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="${h}" fill="#4a525d"/>`;
      s += `<rect x="${cx - w / 2 + 4}" y="${y + 4}" width="${w - 8}" height="${h * 0.35}" fill="#5d6772" opacity=".8"/>`;
      s += `<line x1="${cx}" y1="${y}" x2="${cx}" y2="${y + h}" stroke="#e7e1d5" stroke-width="3"/><line x1="${cx - w / 2}" y1="${y + h * 0.42}" x2="${cx + w / 2}" y2="${y + h * 0.42}" stroke="#e7e1d5" stroke-width="3"/>`;
      // pediments on the étage noble
      if (f === 2) s += b % 2 ? `<path d="M${cx - 44} ${y - 10} Q${cx} ${y - 44} ${cx + 44} ${y - 10} Z" fill="#cdc4b3"/>` : `<path d="M${cx - 44} ${y - 10} L${cx} ${y - 36} L${cx + 44} ${y - 10} Z" fill="#cdc4b3"/>`;
      else s += `<rect x="${cx - 42}" y="${y - 16}" width="84" height="8" fill="#cdc4b3"/>`;
      // keystone
      s += `<path d="M${cx - 8} ${y - 8} L${cx + 8} ${y - 8} L${cx + 5} ${y + 6} L${cx - 5} ${y + 6} Z" fill="#c4bba9"/>`;
      // individual balconettes
      if (f !== 2 && f !== 0) s += `<rect x="${cx - w / 2 - 4}" y="${y + h - 30}" width="${w + 8}" height="30" fill="none" stroke="#2e3238" stroke-width="2"/>` + Array.from({ length: 9 }, (_, k) => `<line x1="${cx - w / 2 + k * 8}" y1="${y + h - 30}" x2="${cx - w / 2 + k * 8}" y2="${y + h}" stroke="#2e3238" stroke-width="1.5"/>`).join('');
    }
  }
  // continuous balconies (2nd floor = f index 2, and 5th = index 0)
  [[550 + 108, 1], [300 + 96, 0]].forEach(([y]) => {
    s += `<rect x="${left + 10}" y="${y - 2}" width="${W - 2 * left - 20}" height="10" fill="#c3baa8"/>`;
    s += `<rect x="${left + 14}" y="${y - 40}" width="${W - 2 * left - 28}" height="38" fill="none" stroke="#2b2f35" stroke-width="2.5"/>`;
    for (let x = left + 20; x < W - left - 14; x += 10) s += `<line x1="${x}" y1="${y - 40}" x2="${x}" y2="${y - 2}" stroke="#2b2f35" stroke-width="1.4"/>`;
    for (let x = left + 40; x < W - left - 20; x += 46) s += `<circle cx="${x}" cy="${y - 21}" r="9" fill="none" stroke="#2b2f35" stroke-width="1.6"/>`;
  });
  // ground floor, rusticated with arches
  s += `<rect x="${left}" y="914" width="${W - 2 * left}" height="186" fill="#d4ccbc"/>`;
  for (let y = 930; y < 1100; y += 22) s += `<line x1="${left}" y1="${y}" x2="${W - left}" y2="${y}" stroke="#c2b9a7" stroke-width="2"/>`;
  for (let b = 0; b < bays; b++) {
    const cx = left + bayW * b + bayW / 2, w = 92;
    const door = b === Math.floor(bays / 2);
    s += `<path d="M${cx - w / 2} 1100 L${cx - w / 2} ${door ? 980 : 990} A${w / 2} ${w / 2} 0 0 1 ${cx + w / 2} ${door ? 980 : 990} L${cx + w / 2} 1100 Z" fill="${door ? '#2c3036' : '#46505b'}"/>`;
    if (!door) s += `<line x1="${cx}" y1="${960}" x2="${cx}" y2="1100" stroke="#cfc7b6" stroke-width="3"/><line x1="${cx - w / 2}" y1="1030" x2="${cx + w / 2}" y2="1030" stroke="#cfc7b6" stroke-width="3"/>`;
    s += `<path d="M${cx - 10} ${door ? 930 : 942} L${cx + 10} ${door ? 930 : 942} L${cx + 6} ${door ? 950 : 962} L${cx - 6} ${door ? 950 : 962} Z" fill="#bfb5a2"/>`;
  }
  // pilasters at the ends
  s += `<rect x="${left}" y="272" width="22" height="828" fill="#d6cebf"/><rect x="${W - left - 22}" y="272" width="22" height="828" fill="#d6cebf"/>`;
  return `<svg class="building-svg" viewBox="0 0 ${W} 1100" preserveAspectRatio="xMidYMax meet" role="img" aria-label="${label}">${s}</svg>`;
}

/** Plan of the estate. Each element carries data-map-id so the list and the plan can light each other up. */
export function estateMapSVG() {
  const el = (id, name, kind, inner) => `<g class="em-el" data-map-id="${id}" data-name="${name}" data-kind="${kind}" tabindex="0">${inner}</g>`;
  const trees = (pts, r = 9) => pts.map(([x, y]) => `<circle class="em-tree" cx="${x}" cy="${y}" r="${r}"/>`).join('');
  const alley = [];
  for (let y = 395; y <= 700; y += 38) { alley.push([262, y], [298, y], [702, y], [738, y]); }
  const tilleuls = [[455, 105], [500, 95], [545, 108], [450, 150], [500, 145], [550, 155], [460, 200], [505, 195], [548, 205]];
  return `
<svg class="estate-svg" viewBox="0 0 1000 820" role="img" aria-label="Plan of Domaine Valcourt">
  <defs>
    <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="currentColor" stroke-width="1"/></pattern>
    <pattern id="dots" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1" fill="currentColor"/></pattern>
  </defs>
  <rect class="draw em-wall" x="40" y="40" width="920" height="720" pathLength="1"/>
  ${el('ateliers', 'Les Ateliers', 'Carriage houses', `<rect class="em-b draw" x="80" y="62" width="320" height="52" pathLength="1"/>${[0, 1, 2, 3, 4, 5].map((i) => `<line class="draw" x1="${80 + i * 53.3}" y1="62" x2="${80 + i * 53.3}" y2="114" pathLength="1"/>`).join('')}`)}
  ${el('potager', 'Le Potager', 'Kitchen garden', `<rect class="em-g draw" x="80" y="128" width="320" height="96" pathLength="1"/>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<rect class="em-bed" x="${94 + i * 43}" y="142" width="30" height="68"/>`).join('')}`)}
  ${el('cour-des-tilleuls', 'La Cour des Tilleuls', 'Quiet court', `<rect class="em-g draw" x="425" y="72" width="150" height="160" pathLength="1"/>${trees(tilleuls, 14)}<circle class="em-basin" cx="500" cy="172" r="0"/>`)}
  ${el('orangerie', "L'Orangerie", 'Winter garden', `<rect class="em-b em-glass draw" x="600" y="72" width="320" height="96" pathLength="1"/>${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<path class="draw" d="M${620 + i * 38} 168 v-60 a14 14 0 0 1 28 0 v60" pathLength="1"/>`).join('')}`)}
  ${el('jardin-d-hiver', "Le Jardin d'Hiver", 'Inside the orangerie', `<rect class="em-g" x="612" y="180" width="296" height="46"/>${trees([[640, 203], [690, 203], [740, 203], [790, 203], [840, 203], [885, 203]], 8)}`)}
  ${el('grand-valcourt', 'Le Grand Valcourt', 'The centrepiece', `<rect class="em-b em-main draw" x="250" y="250" width="500" height="100" pathLength="1"/><ellipse class="draw" cx="500" cy="300" rx="34" ry="24" pathLength="1"/><rect class="em-roof" x="262" y="262" width="476" height="76"/>`)}
  ${el('pavillon-ouest', 'Pavillon Ouest', 'West wing', `<rect class="em-b draw" x="80" y="370" width="120" height="340" pathLength="1"/><rect class="em-roof" x="92" y="382" width="96" height="316"/>`)}
  ${el('pavillon-est', 'Pavillon Est', 'East wing', `<rect class="em-b draw" x="800" y="370" width="120" height="340" pathLength="1"/><rect class="em-roof" x="812" y="382" width="96" height="316"/>`)}
  ${el('toits-verts', 'Les Toits Verts', 'Planted roofs', `<rect class="em-hatch" x="262" y="262" width="476" height="76"/><rect class="em-hatch" x="92" y="382" width="96" height="316"/><rect class="em-hatch" x="812" y="382" width="96" height="316"/>`)}
  ${el('grande-cour', 'La Grande Cour', 'Front yard', `<rect class="em-g draw" x="230" y="372" width="540" height="350" pathLength="1"/><rect class="em-lawn draw" x="330" y="410" width="140" height="270" rx="6" pathLength="1"/><rect class="em-lawn draw" x="530" y="410" width="140" height="270" rx="6" pathLength="1"/>${trees(alley, 9)}<circle class="em-fountain draw" cx="500" cy="545" r="30" pathLength="1"/><circle class="em-fountain-in" cx="500" cy="545" r="12"/><line class="draw" x1="500" y1="350" x2="500" y2="515" pathLength="1"/><line class="draw" x1="500" y1="575" x2="500" y2="740" pathLength="1"/>`)}
  <rect class="em-gate" x="470" y="752" width="60" height="16"/>
  <text class="em-street" x="500" y="800" text-anchor="middle">Rue des Tilleuls-Hauts</text>
  <g class="em-north"><line x1="930" y1="790" x2="930" y2="760"/><path d="M924 768 L930 756 L936 768"/><text x="944" y="792">N</text></g>
</svg>`;
}

/** Stylised map of the fictional streets around the estate, with pins for each place. */
export function quartierMapSVG(places) {
  const streets = [
    'M0 520 C 180 500, 320 470, 480 430 S 780 360, 1000 330',
    'M120 0 C 160 200, 200 380, 260 560 S 360 760, 380 800',
    'M520 0 C 500 180, 470 330, 470 430 S 520 650, 600 800',
    'M0 260 C 200 280, 420 300, 640 250 S 900 180, 1000 140',
    'M300 800 C 420 650, 560 600, 760 560 S 940 520, 1000 520',
    'M700 0 C 690 150, 700 300, 760 420 S 860 620, 900 800',
    'M0 680 C 150 640, 260 620, 380 640',
  ];
  const pins = places.map((p, i) => {
    const x = p.x * 10, y = p.y * 8;
    return `<g class="q-pin" data-pin="${i}" transform="translate(${x} ${y})"><g class="q-pin-in"><path d="M0 0 C -14 -18, -14 -34, 0 -38 C 14 -34, 14 -18, 0 0 Z"/><circle cx="0" cy="-24" r="5"/></g><text x="16" y="-20">${p.name}</text></g>`;
  }).join('');
  return `
<svg class="quartier-svg" viewBox="0 0 1000 800" role="img" aria-label="Map of the neighbourhood around Domaine Valcourt">
  <defs><pattern id="woods" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="3" fill="currentColor"/></pattern></defs>
  <path class="q-woods" d="M0 0 H 160 C 140 120, 120 240, 60 330 L 0 360 Z"/>
  <path class="q-river" d="M620 800 C 720 700, 820 690, 900 640 S 980 560, 1000 560 L 1000 800 Z"/>
  ${streets.map((d) => `<path class="q-street draw" d="${d}" pathLength="1"/>`).join('')}
  <g class="q-home"><rect x="442" y="372" width="76" height="56"/><text x="480" y="452" text-anchor="middle">Valcourt</text></g>
  <circle class="q-radius" cx="480" cy="400" r="260"/>
  ${pins}
</svg>`;
}

// A simple line-drawn floor plan, different for each home type.
export function planSVG(slug, seed = 0) {
  const W = 1000, H = 625;
  let x = 0; const rnd = () => { x = (x * 9301 + 49297 + seed * 233 + slug.length * 17) % 233280; return x / 233280; };
  for (const c of slug) x = (x + c.charCodeAt(0) * 31) % 233280;
  const cols = 3 + Math.floor(rnd() * 3), left = 90, top = 80, w = 820, h = 440;
  const xs = [left]; for (let i = 1; i < cols; i++) xs.push(left + Math.round((w / cols) * (i + (rnd() - 0.5) * 0.5))); xs.push(left + w);
  const split = top + Math.round(h * (0.45 + rnd() * 0.15));
  const names = ['Salon', 'Chambre', 'Cuisine', 'Bain', 'Bureau', 'Salle à manger', 'Chambre', 'Dressing'];
  let s = `<svg class="plan-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Typical floor plan"><g fill="none" stroke="currentColor">`;
  s += `<rect class="draw" x="${left}" y="${top}" width="${w}" height="${h}" stroke-width="6" pathLength="1"/>`;
  xs.slice(1, -1).forEach((xx, i) => { s += `<line class="draw" x1="${xx}" y1="${i % 2 ? top : split}" x2="${xx}" y2="${i % 2 ? split : top + h}" stroke-width="3" pathLength="1"/>`; });
  s += `<line class="draw" x1="${left}" y1="${split}" x2="${left + w * 0.78}" y2="${split}" stroke-width="3" pathLength="1"/>`;
  // windows along the top wall
  for (let i = 0; i < cols + 2; i++) { const wx = left + 40 + i * ((w - 80) / (cols + 1)); s += `<line x1="${wx}" y1="${top}" x2="${wx + 46}" y2="${top}" stroke="var(--bg)" stroke-width="8"/><line x1="${wx}" y1="${top - 4}" x2="${wx + 46}" y2="${top - 4}" stroke-width="1.5"/><line x1="${wx}" y1="${top + 4}" x2="${wx + 46}" y2="${top + 4}" stroke-width="1.5"/>`; }
  // door swings
  xs.slice(0, -1).forEach((xx, i) => { const dx = xx + 30; s += `<path d="M${dx} ${split} a40 40 0 0 ${i % 2} 40 ${i % 2 ? -40 : 40}" stroke-width="1.5" stroke-dasharray="4 4"/>`; });
  // balcony
  s += `<rect x="${left + 30}" y="${top - 46}" width="${w - 60}" height="26" stroke-width="1.5"/>`;
  s += `</g><g font-size="15" fill="currentColor" font-family="var(--text)">`;
  xs.slice(0, -1).forEach((xx, i) => { const cx = (xx + xs[i + 1]) / 2; s += `<text x="${cx}" y="${top + (split - top) / 2}" text-anchor="middle">${names[(i + seed) % names.length]}</text><text x="${cx}" y="${split + (top + h - split) / 2}" text-anchor="middle" opacity="0.6">${names[(i + seed + 3) % names.length]}</text>`; });
  s += `<text x="${left}" y="${H - 30}" opacity="0.6">Typical plan, not to scale</text></g></svg>`;
  return s;
}
