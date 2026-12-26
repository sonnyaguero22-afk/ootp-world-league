// Draws the custom team logos as SVG (logos/svg) and renders them to 500px transparent PNGs (logos/png),
// named with OOTP's logo file names so they drop straight into the game's logo folder.
// Each logo is a football-club style crest: one symbol, the club's colors, its name and 1871.
// `about` says what the logo shows and why it fits the city; the site prints it on the team page.
// Rendering trims every drawing to its own bounds and centers it, so all logos sit the same in the frame.
// Usage: node logos/make.js [file name ...]   (needs Playwright's Chromium to render)
const fs = require('fs');
const path = require('path');

const DIR = __dirname;
const SERIF = `font-family="DejaVu Serif, Georgia, serif" font-weight="bold"`;
const SANS = `font-family="DejaVu Sans, Arial, sans-serif" font-weight="bold"`;

// ---- shared pieces ----
// A heater shield, the classic club-crest shape.
const SHIELD = 'M90,50 H410 V230 C410,352 330,420 250,452 C170,420 90,352 90,230 Z';
const shieldAt = s => `transform="translate(250 251) scale(${s}) translate(-250 -251)"`;
// Seams with stitches: a thin seam, then short red dashes across it.
const seams = (cx, cy, r, color = '#fff', stitch = '#C8102E') => {
  const d = `M${cx - r * 0.66},${cy - r * 0.75} C${cx - r * 0.28},${cy - r * 0.3} ${cx - r * 0.28},${cy + r * 0.3} ${cx - r * 0.66},${cy + r * 0.75} M${cx + r * 0.66},${cy - r * 0.75} C${cx + r * 0.28},${cy - r * 0.3} ${cx + r * 0.28},${cy + r * 0.3} ${cx + r * 0.66},${cy + r * 0.75}`;
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${r / 18}"/><path d="${d}" fill="none" stroke="${stitch}" stroke-width="${r / 6}" stroke-dasharray="${r / 30} ${r / 8}"/>`;
};
const baseball = (cx, cy, r, ring = '#1a1a1a') => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${ring}" stroke-width="${r / 12}"/>${seams(cx, cy, r, '#C8102E')}`;
// Text set on a circle around (cx, cy): over the top, or along the bottom reading left to right.
let ringN = 0;
function ring(text, r, { cx = 250, cy = 250, size = 44, fill = '#fff', bottom = false, spacing = 6 } = {}) {
  const id = 'r' + ringN++;
  const d = bottom ? `M${cx - r},${cy} A${r},${r} 0 0 0 ${cx + r},${cy}` : `M${cx - r},${cy} A${r},${r} 0 0 1 ${cx + r},${cy}`;
  return `<defs><path id="${id}" d="${d}"/></defs><text ${SERIF} font-size="${size}" fill="${fill}" letter-spacing="${spacing}" text-anchor="middle" dominant-baseline="${bottom ? 'hanging' : 'auto'}"><textPath href="#${id}" startOffset="50%">${text}</textPath></text>`;
}
const star = (cx, cy, r, fill) => {
  const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.42 : r; p.push((cx + rr * Math.cos(a)).toFixed(1) + ',' + (cy + rr * Math.sin(a)).toFixed(1)); }
  return `<polygon points="${p.join(' ')}" fill="${fill}"/>`;
};
// Cross pattée, the Order of Christ cross on Portuguese sails.
const pattee = (x, y, s, fill) => `<path d="M${x - s * 0.18},${y - s * 0.2} L${x - s * 0.5},${y - s} H${x + s * 0.5} L${x + s * 0.18},${y - s * 0.2} L${x + s},${y - s * 0.5} V${y + s * 0.5} L${x + s * 0.18},${y + s * 0.18} L${x + s * 0.5},${y + s} H${x - s * 0.5} L${x - s * 0.18},${y + s * 0.18} L${x - s},${y + s * 0.5} V${y - s * 0.5} Z" fill="${fill}"/>`;

// Africa: a ring patterned after the city's own craft (kente, adire, Maasai beadwork, Ndebele painting),
// the art in the middle, and the name on a ribbon across the bottom.
const annulus = (r1, r2) => `M${250 - r2},250 A${r2},${r2} 0 1 0 ${250 + r2},250 A${r2},${r2} 0 1 0 ${250 - r2},250 Z M${250 - r1},250 A${r1},${r1} 0 1 1 ${250 + r1},250 A${r1},${r1} 0 1 1 ${250 - r1},250 Z`;
const wedge = (a0, a1, r1, r2) => { const p = (a, r) => `${(250 + r * Math.cos(a)).toFixed(1)},${(250 + r * Math.sin(a)).toFixed(1)}`; return `M${p(a0, r1)} L${p(a0, r2)} A${r2},${r2} 0 0 1 ${p(a1, r2)} L${p(a1, r1)} A${r1},${r1} 0 0 0 ${p(a0, r1)} Z`; };
function afroRing(kind, pal) {
  const R1 = 172, R2 = 236, K = '#111';
  let g = '';
  if (kind === 'kente') {
    const n = 28;
    for (let i = 0; i < n; i++) {
      const a0 = i * 2 * Math.PI / n, a1 = (i + 1) * 2 * Math.PI / n;
      g += `<path d="${wedge(a0, a1, R1, R2)}" fill="${pal[i % pal.length]}" stroke="${K}" stroke-width="3"/>`;
      if (i % 2 === 0) { const am = (a0 + a1) / 2; for (const r of [188, 204, 220]) g += `<rect x="${(250 + r * Math.cos(am) - 6).toFixed(1)}" y="${(250 + r * Math.sin(am) - 3).toFixed(1)}" width="12" height="6" fill="${K}" transform="rotate(${(am * 180 / Math.PI + 90).toFixed(1)} ${(250 + r * Math.cos(am)).toFixed(1)} ${(250 + r * Math.sin(am)).toFixed(1)})"/>`; }
    }
  } else if (kind === 'ndebele') {
    const n = 16;
    for (let i = 0; i < n; i++) {
      const a0 = i * 2 * Math.PI / n, a1 = (i + 1) * 2 * Math.PI / n, am = (a0 + a1) / 2;
      const p = (a, r) => `${(250 + r * Math.cos(a)).toFixed(1)},${(250 + r * Math.sin(a)).toFixed(1)}`;
      g += `<path d="${wedge(a0, a1, R1, R2)}" fill="#fff" stroke="${K}" stroke-width="6"/>`;
      g += `<path d="M${p(a0 + 0.04, R1 + 8)} L${p(am, R2 - 8)} L${p(a1 - 0.04, R1 + 8)} Z" fill="${pal[i % (pal.length - 1)]}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
      g += `<path d="M${p(am - 0.05, R1 + 10)} L${p(am, R1 + 30)} L${p(am + 0.05, R1 + 10)} Z" fill="${K}"/>`;
    }
  } else if (kind === 'adire') {
    g += `<path d="${annulus(R1, R2)}" fill="${pal[0]}" fill-rule="evenodd"/>`;
    const n = 24;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = a + Math.PI / n;
      const at = (a, r) => [250 + r * Math.cos(a), 250 + r * Math.sin(a)];
      const [x, y] = at(a, 204); g += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="13" fill="none" stroke="#fff" stroke-width="3"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="#fff"/>`;
      const [x1, y1] = at(b, 184), [x2, y2] = at(b, 224); g += `<path d="M${x1.toFixed(1)},${y1.toFixed(1)} L${x2.toFixed(1)},${y2.toFixed(1)}" stroke="#fff" stroke-width="3" stroke-dasharray="4 5"/>`;
    }
  } else if (kind === 'beads') {
    g += `<path d="${annulus(R1, R2)}" fill="#fff" fill-rule="evenodd"/>`;
    const rows = [180, 193, 206, 219, 230];
    rows.forEach((r, k) => { const c = 2 * Math.PI * r, n = Math.round(c / 12.5); g += `<circle cx="250" cy="250" r="${r}" fill="none" stroke="${pal[k % pal.length]}" stroke-width="10" stroke-linecap="round" stroke-dasharray="0.1 ${(c / n - 0.1).toFixed(3)}"/>`; });
  }
  return `<g>${g}</g><circle cx="250" cy="250" r="${R2}" fill="none" stroke="${K}" stroke-width="6"/><circle cx="250" cy="250" r="${R1}" fill="none" stroke="${K}" stroke-width="5"/>`;
}
function afroBadge(kind, pal, accent, dark, city, nick, art, citySize = 32) {
  const ribbon = `<path d="M66,404 L104,384 L104,446 L66,466 L88,436 Z M434,404 L396,384 L396,446 L434,466 L412,436 Z" fill="${dark}" stroke="#111" stroke-width="4" stroke-linejoin="round"/>
    <path d="M100,380 Q250,404 400,380 L400,442 Q250,466 100,442 Z" fill="${accent}" stroke="#111" stroke-width="5" stroke-linejoin="round"/>`;
  return `${afroRing(kind, pal)}${art}
    <rect x="206" y="66" width="88" height="34" rx="6" fill="${dark}" stroke="#111" stroke-width="4"/>
    <text x="250" y="92" ${SANS} font-size="22" fill="#fff" text-anchor="middle" letter-spacing="3">1871</text>
    ${ribbon}
    <text x="250" y="420" ${SERIF} font-size="${citySize}" fill="${dark}" text-anchor="middle" letter-spacing="2"${city.length > 8 ? ' textLength="250" lengthAdjust="spacingAndGlyphs"' : ''}>${city}</text>
    <text x="250" y="440" ${SANS} font-size="15" fill="${dark}" text-anchor="middle" letter-spacing="6">${nick}</text>`;
}

// Arabia: the round badge of Gulf and Egyptian football clubs, the name in Arabic over the top and English along the
// bottom, the emblem inside the eight-pointed star (the Rub el Hizb), on a lattice-patterned ring.
const rubElHizb = (cx, cy, r, fill, stroke = 'none', sw = 0) => {
  const sq = rot => { const p = []; for (let i = 0; i < 4; i++) { const a = rot + i * Math.PI / 2; p.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`); } return p.join(' '); };
  return `<polygon points="${sq(Math.PI / 4)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/><polygon points="${sq(0)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;
};
const starPath = (cx, cy, R) => { const p = []; for (let i = 0; i < 16; i++) { const a = -Math.PI / 2 + i * Math.PI / 8, r = i % 2 ? R * 0.8 : R; p.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`); } return p.join(' '); };
let gulfN = 0;
function gulfBadge(main, gold, arabic, english, field, art) {
  const id = 'gb' + gulfN++;
  let lattice = '';
  for (let i = 0; i < 40; i++) { const a = i * 2 * Math.PI / 40; lattice += rubElHizb(250 + 222 * Math.cos(a), 250 + 222 * Math.sin(a), 7, 'none', gold, 2); }
  return `<circle cx="250" cy="250" r="244" fill="${gold}"/><circle cx="250" cy="250" r="236" fill="${main}"/>${lattice}
    <circle cx="250" cy="250" r="208" fill="${main}" stroke="${gold}" stroke-width="3"/>
    <defs><path id="${id}t" d="M${250 - 170},250 A170,170 0 0 1 ${250 + 170},250"/><path id="${id}b" d="M${250 - 178},250 A178,178 0 0 0 ${250 + 178},250"/></defs>
    <text font-family="DejaVu Sans, sans-serif" font-weight="bold" font-size="32" fill="#fff" text-anchor="middle"><textPath href="#${id}t" startOffset="50%">${arabic}</textPath></text>
    <text ${SANS} font-size="${english.length > 13 ? 21 : 24}" fill="#fff" text-anchor="middle" letter-spacing="4" dominant-baseline="hanging"><textPath href="#${id}b" startOffset="50%">${english} · 1871</textPath></text>
    ${rubElHizb(70, 250, 13, gold)}${rubElHizb(430, 250, 13, gold)}
    <polygon points="${starPath(250, 254, 156)}" fill="${gold}"/>
    <clipPath id="${id}c"><polygon points="${starPath(250, 254, 146)}"/></clipPath>
    <polygon points="${starPath(250, 254, 146)}" fill="${field}"/>
    <g clip-path="url(#${id}c)">${art}</g>
`;
}

// Latin America: a bold winter-league badge, the city arched over the top, the nickname on a slanted banner across it.
function latBadge(main, accent, light, city, nick, art, shape = 'round', bstyle = 'slant') {
  const long = nick.length > 9, id = 'lb' + nick.length + city.length + shape;
  const fit = long ? ' textLength="300" lengthAdjust="spacingAndGlyphs"' : '';
  const styles = {
    plate: y => `<rect x="86" y="${y - 6}" width="328" height="64" rx="10" fill="${accent}" stroke="#111" stroke-width="6"/>
    <text x="250" y="${y + 42}" ${SERIF} font-size="${long ? 40 : 46}" fill="${main}" text-anchor="middle" letter-spacing="3"${fit}>${nick.toUpperCase()}</text>`,
    ribbon: y => `<path d="M58,${y + 20} L98,${y} L98,${y + 62} L58,${y + 82} L78,${y + 50} Z M442,${y + 20} L402,${y} L402,${y + 62} L442,${y + 82} L422,${y + 50} Z" fill="${main}" stroke="#111" stroke-width="5" stroke-linejoin="round"/>
    <path d="M94,${y - 6} Q250,${y + 24} 406,${y - 6} L406,${y + 58} Q250,${y + 88} 94,${y + 58} Z" fill="${accent}" stroke="#111" stroke-width="6" stroke-linejoin="round"/>
    <text x="250" y="${y + 50}" font-family="DejaVu Sans, sans-serif" font-weight="bold" font-size="${long ? 40 : 48}" fill="#fff" text-anchor="middle" stroke="${main}" stroke-width="8" paint-order="stroke"${fit}>${nick}</text>`,
    arch: y => `<defs><path id="${id}a" d="M86,${y} Q250,${y + 70} 414,${y}"/></defs>
    <text font-family="DejaVu Sans, sans-serif" font-weight="bold" font-size="${long ? 46 : 56}" fill="#fff" text-anchor="middle" stroke="${main}" stroke-width="10" paint-order="stroke" letter-spacing="1"><textPath href="#${id}a" startOffset="50%"${long ? ' textLength="320" lengthAdjust="spacingAndGlyphs"' : ''}>${nick}</textPath></text>
    <text font-family="DejaVu Sans, sans-serif" font-weight="bold" font-size="${long ? 46 : 56}" fill="#fff" text-anchor="middle" stroke="${accent}" stroke-width="4" paint-order="stroke" letter-spacing="1"><textPath href="#${id}a" startOffset="50%"${long ? ' textLength="320" lengthAdjust="spacingAndGlyphs"' : ''}>${nick}</textPath></text>`,
    swoosh: y => `<text x="250" y="${y + 44}" font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold" font-size="${long ? 54 : 66}" fill="${accent}" text-anchor="middle" stroke="${main}" stroke-width="10" paint-order="stroke"${long ? ' textLength="330" lengthAdjust="spacingAndGlyphs"' : ''}>${nick}</text>
    <path d="M96,${y + 62} Q250,${y + 92} 404,${y + 62}" fill="none" stroke="${main}" stroke-width="16" stroke-linecap="round"/><path d="M96,${y + 62} Q250,${y + 92} 404,${y + 62}" fill="none" stroke="${accent}" stroke-width="7" stroke-linecap="round"/>`,
  };
  const banner = (y = 330) => styles[bstyle] ? styles[bstyle](y) : `<polygon points="64,${y} 440,${y - 24} 436,${y + 46} 60,${y + 70}" fill="${accent}" stroke="#111" stroke-width="6" stroke-linejoin="round"/>
    <text x="250" y="${y + (long ? 42 : 48)}" font-family="DejaVu Sans, sans-serif" font-style="italic" font-weight="bold" font-size="${long ? 46 : 58}" fill="#fff" text-anchor="middle" stroke="${main}" stroke-width="9" paint-order="stroke" transform="rotate(-3.7 250 ${y + 23})"${long ? ' textLength="340" lengthAdjust="spacingAndGlyphs"' : ''}>${nick}</text>`;
  const straight = (y, size, fill) => `<text x="250" y="${y}" ${SERIF} font-size="${size}" fill="${fill}" text-anchor="middle" letter-spacing="4"${city.length > 10 ? ` textLength="${Math.min(300, city.length * size * 0.72)}" lengthAdjust="spacingAndGlyphs"` : ''}>${city}</text>`;
  if (shape === 'shield' || shape === 'crown') {
    const sh = 'M70,96 H430 V260 C430,366 350,432 250,470 C150,432 70,366 70,260 Z';
    const crown = shape === 'crown' ? `<path d="M120,100 L104,30 L176,70 L250,10 L324,70 L396,30 L380,100 Z" fill="${accent}" stroke="#111" stroke-width="6" stroke-linejoin="round"/>${[104, 250, 396].map((x, k) => `<circle cx="${x}" cy="${k === 1 ? 12 : 30}" r="10" fill="${accent}" stroke="#111" stroke-width="4"/>`).join('')}` : '';
    return `${crown}<path d="${sh}" fill="${accent}" transform="translate(250 280) scale(1.05) translate(-250 -280)"/><path d="${sh}" fill="${main}"/>
    <clipPath id="${id}"><path d="M92,170 H408 V262 C408,352 340,410 250,444 C160,410 92,352 92,262 Z"/></clipPath>
    <path d="M92,170 H408 V262 C408,352 340,410 250,444 C160,410 92,352 92,262 Z" fill="${light}"/>
    <g clip-path="url(#${id})"><g transform="translate(250 300) scale(0.92) translate(-250 -262)">${art}</g></g>
    ${straight(150, 38, '#fff')}${banner(346)}`;
  }
  if (shape === 'diamond') {
    const d = '250,16 484,250 250,484 16,250';
    return `<polygon points="${d}" fill="${accent}" stroke="#111" stroke-width="6" stroke-linejoin="round"/>
    <polygon points="250,34 466,250 250,466 34,250" fill="${main}"/>
    <clipPath id="${id}"><polygon points="250,92 408,250 250,408 92,250"/></clipPath>
    <polygon points="250,92 408,250 250,408 92,250" fill="${light}" stroke="${accent}" stroke-width="6"/>
    <g clip-path="url(#${id})"><g transform="translate(250 262) scale(0.9) translate(-250 -262)">${art}</g></g>
    <text x="250" y="80" ${SANS} font-size="18" fill="#fff" text-anchor="middle" letter-spacing="4">1871</text>
    ${banner(290)}<text x="250" y="414" ${SANS} font-size="17" fill="#fff" text-anchor="middle" letter-spacing="1">${city}</text>`;
  }
  if (shape === 'gear') {
    let g = '';
    for (let i = 0; i < 24; i++) { const a0 = (i * 15 - 4) * Math.PI / 180, a1 = (i * 15 + 4) * Math.PI / 180, b0 = (i * 15 + 7.5 - 4) * Math.PI / 180, b1 = (i * 15 + 7.5 + 4) * Math.PI / 180;
      const p = (a, r) => `${(250 + r * Math.cos(a)).toFixed(1)},${(250 + r * Math.sin(a)).toFixed(1)}`; g += `${p(a0, 240)} ${p(a1, 240)} ${p(b0, 214)} ${p(b1, 214)} `; }
    return `<polygon points="${g}" fill="${accent}" stroke="#111" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="250" cy="250" r="204" fill="${main}"/>
    <circle cx="250" cy="250" r="150" fill="${light}" stroke="${accent}" stroke-width="7"/>
    ${ring(city, 172, { size: 34, spacing: 10, fill: '#fff' })}
    <clipPath id="${id}"><circle cx="250" cy="250" r="146"/></clipPath>
    <g clip-path="url(#${id})"><g transform="translate(250 250) scale(0.92) translate(-250 -250)">${art}</g></g>
    ${banner()}`;
  }
  if (shape === 'free') {
    return `${art}${banner(340)}
    <text x="250" y="470" ${SERIF} font-size="30" fill="${main}" text-anchor="middle" letter-spacing="4" stroke="#fff" stroke-width="6" paint-order="stroke"${city.length > 10 ? ' textLength="330" lengthAdjust="spacingAndGlyphs"' : ''}>${city}</text>`;
  }
  return `<circle cx="250" cy="250" r="238" fill="${accent}"/><circle cx="250" cy="250" r="228" fill="${main}"/>
    <circle cx="250" cy="250" r="162" fill="${light}" stroke="${accent}" stroke-width="8"/>
    ${ring(city, 190, { size: city.length > 11 ? 32 : 40, spacing: city.length > 11 ? 4 : 10, fill: '#fff' })}
    ${star(66, 236, 11, accent)}${star(434, 236, 11, accent)}
    <clipPath id="${id}"><circle cx="250" cy="250" r="158"/></clipPath>
    <g clip-path="url(#${id})">${art}</g>
    ${banner()}
    <text x="250" y="452" ${SANS} font-size="22" fill="#fff" text-anchor="middle" letter-spacing="6">1871</text>`;
}

// League marks: the sub-league globes and the division shields share one look, like real league marks.
function subMark(name, main, accent, land) {
  let grid = '';
  for (const r of [40, 80]) grid += `<ellipse cx="250" cy="236" rx="${r}" ry="118" fill="none" stroke="#9FC5E8" stroke-width="2"/>`;
  for (const y of [176, 236, 296]) grid += `<path d="M${250 - Math.sqrt(118 * 118 - (y - 236) ** 2)},${y} H${250 + Math.sqrt(118 * 118 - (y - 236) ** 2)}" stroke="#9FC5E8" stroke-width="2"/>`;
  return `<circle cx="250" cy="250" r="240" fill="${accent}"/><circle cx="250" cy="250" r="230" fill="${main}"/>
    <clipPath id="sg${name}"><circle cx="250" cy="236" r="118"/></clipPath>
    <circle cx="250" cy="236" r="118" fill="#DCEBF7"/><g clip-path="url(#sg${name})">${grid}${land}</g>
    <circle cx="250" cy="236" r="118" fill="none" stroke="${accent}" stroke-width="8"/>
    ${ring(name, 186, { size: 44, spacing: 14 })}
    <text x="250" y="410" ${SANS} font-size="22" fill="${accent}" text-anchor="middle" letter-spacing="6">SBL · 1871</text>`;
}
const DIVICON = {
  lighthouse: c => `<path d="M236,250 L242,170 H258 L264,250 Z" fill="#fff" stroke="#111" stroke-width="3"/><rect x="241" y="190" width="18" height="10" fill="${c}"/><rect x="239" y="222" width="22" height="10" fill="${c}"/><rect x="238" y="150" width="24" height="20" fill="#FFE14D" stroke="#111" stroke-width="3"/><path d="M234,152 L250,136 L266,152 Z" fill="${c}"/><path d="M262,158 L320,140 V176 Z" fill="#FFF3A0" opacity="0.8"/>`,
  sail: c => `<path d="M250,140 V244" stroke="#111" stroke-width="4"/><path d="M254,146 C290,170 300,210 296,236 H254 Z" fill="#fff" stroke="#111" stroke-width="3"/><path d="M246,160 C220,180 214,214 216,236 H246 Z" fill="#fff" stroke="#111" stroke-width="3"/><path d="M200,244 H300 L288,262 H212 Z" fill="${c}" stroke="#111" stroke-width="3"/><path d="M190,272 Q210,264 230,272 T270,272 T310,272" fill="none" stroke="#2F6DB5" stroke-width="4"/>`,
  wheat: c => `${[-24, -8, 8, 24].map(dx => `<path d="M${250 + dx * 0.3},264 Q${250 + dx},210 ${250 + dx * 1.6},150" fill="none" stroke="#C9A24A" stroke-width="4"/>${[0, 1, 2, 3].map(k => `<ellipse cx="${250 + dx * (1.2 + k * 0.1)}" cy="${196 - k * 14}" rx="5" ry="10" fill="#E3C878" stroke="#111" stroke-width="1.5"/>`).join('')}`).join('')}<rect x="230" y="232" width="40" height="10" fill="${c}"/>`,
  dome: c => `<rect x="200" y="236" width="100" height="22" fill="#fff" stroke="#111" stroke-width="3"/>${[212, 228, 244, 260, 276, 290].map(x => `<path d="M${x},238 V256" stroke="#111" stroke-width="2"/>`).join('')}<rect x="216" y="212" width="68" height="24" fill="#fff" stroke="#111" stroke-width="3"/><path d="M212,214 C212,160 288,160 288,214 Z" fill="#fff" stroke="#111" stroke-width="3"/><rect x="244" y="150" width="12" height="18" fill="#fff" stroke="#111" stroke-width="3"/><path d="M246,150 L250,136 L254,150 Z" fill="${c}"/>`,
  magnolia: c => `${[0, 72, 144, 216, 288].map(a => `<ellipse cx="250" cy="170" rx="22" ry="42" fill="#fff" stroke="#111" stroke-width="3" transform="rotate(${a} 250 206)"/>`).join('')}<circle cx="250" cy="206" r="14" fill="#E3C878" stroke="#111" stroke-width="2"/><path d="M200,250 C220,240 230,236 240,230" stroke="#2E7D4F" stroke-width="6" fill="none"/>`,
  lonestar: c => `${star(250, 206, 62, '#fff').replace('/>', ' stroke="#111" stroke-width="4" stroke-linejoin="round"/>')}${star(250, 210, 30, c)}`,
  redwood: c => `<path d="M170,262 L210,190 L232,214 L262,150 L330,262 Z" fill="#8EA4B8"/><path d="M262,150 L276,172 L270,176 L262,166 L254,178 L248,172 Z" fill="#fff"/><path d="M232,262 V230" stroke="#6B3E1F" stroke-width="10"/><path d="M232,234 L206,234 L232,196 L212,198 L232,160 L252,198 L232,196 L258,234 Z" fill="#2E7D4F" stroke="#111" stroke-width="2"/>`,
  sunstone: c => `<circle cx="250" cy="206" r="62" fill="#E3C878" stroke="#111" stroke-width="4"/><circle cx="250" cy="206" r="44" fill="none" stroke="#111" stroke-width="3"/>${Array.from({ length: 16 }, (_, k) => { const a = k * 22.5 * Math.PI / 180; return `<path d="M${(250 + 46 * Math.cos(a)).toFixed(1)},${(206 + 46 * Math.sin(a)).toFixed(1)} L${(250 + 60 * Math.cos(a)).toFixed(1)},${(206 + 60 * Math.sin(a)).toFixed(1)}" stroke="#111" stroke-width="3"/>`; }).join('')}<circle cx="250" cy="206" r="20" fill="${c}" stroke="#111" stroke-width="3"/><circle cx="243" cy="202" r="3" fill="#111"/><circle cx="257" cy="202" r="3" fill="#111"/>`,
  palm: c => `<circle cx="292" cy="176" r="26" fill="#FFD166"/><rect x="180" y="236" width="140" height="28" fill="#2F6DB5"/><path d="M236,248 C240,210 238,186 248,160" fill="none" stroke="#8A6A4A" stroke-width="9" stroke-linecap="round"/>${[-70, -30, 10, 50, 90].map(a => `<path d="M248,162 q${30 * Math.cos(a * Math.PI / 180)},${-26 + 26 * Math.sin(a * Math.PI / 180)} ${56 * Math.cos(a * Math.PI / 180)},${8 + 46 * Math.sin(a * Math.PI / 180)}" fill="none" stroke="#2E7D4F" stroke-width="9" stroke-linecap="round"/>`).join('')}`,
  andes: c => `<path d="M170,262 L214,180 L234,206 L262,146 L292,200 L306,184 L330,262 Z" fill="#7C8C9A" stroke="#111" stroke-width="3"/><path d="M262,146 L276,172 L268,170 L260,180 L252,168 Z M214,180 L222,196 L208,192 Z" fill="#fff"/><path d="M200,150 C220,140 236,146 250,154 C264,146 280,140 300,150" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round"/>`,
  castle: c => `<rect x="214" y="170" width="72" height="92" fill="#E3D3A8" stroke="#111" stroke-width="3"/>${[214, 238, 262].map(x => `<rect x="${x}" y="156" width="14" height="16" fill="#E3D3A8" stroke="#111" stroke-width="3"/>`).join('')}<rect x="276" y="156" width="10" height="16" fill="#E3D3A8" stroke="#111" stroke-width="3"/><path d="M238,262 V230 C238,214 262,214 262,230 V262 Z" fill="#111"/><rect x="230" y="186" width="10" height="16" fill="#111"/><rect x="260" y="186" width="10" height="16" fill="#111"/><path d="M250,156 V128 L272,136 L250,144" fill="${c}" stroke="#111" stroke-width="2"/>`,
  anchor: c => `<circle cx="250" cy="150" r="14" fill="none" stroke="#111" stroke-width="8"/><path d="M250,164 V258" stroke="#111" stroke-width="10"/><path d="M222,182 H278" stroke="#111" stroke-width="9" stroke-linecap="round"/><path d="M196,222 C200,250 228,262 250,262 C272,262 300,250 304,222" fill="none" stroke="#111" stroke-width="10" stroke-linecap="round"/><path d="M188,230 L196,210 L208,228 Z M312,230 L304,210 L292,228 Z" fill="#111"/>`,
  alps: c => `<path d="M170,262 L230,150 L254,190 L272,168 L330,262 Z" fill="#7C8C9A" stroke="#111" stroke-width="3"/><path d="M230,150 L248,182 L238,178 L230,190 L220,174 Z M272,168 L284,188 L272,184 Z" fill="#fff"/><path d="M180,262 C210,244 240,250 260,240 C280,232 300,240 320,262 Z" fill="#4C8F4A"/>`,
  column: c => `<rect x="208" y="148" width="84" height="14" fill="#F2ECDD" stroke="#111" stroke-width="3"/><path d="M204,162 C214,150 222,150 226,162 M296,162 C286,150 278,150 274,162" fill="none" stroke="#111" stroke-width="3"/><rect x="226" y="164" width="48" height="84" fill="#F2ECDD" stroke="#111" stroke-width="3"/>${[236, 246, 256, 266].map(x => `<path d="M${x},168 V244" stroke="#B8AE96" stroke-width="2.5"/>`).join('')}<rect x="214" y="248" width="72" height="14" fill="#F2ECDD" stroke="#111" stroke-width="3"/>`,
  torii: c => `<path d="M184,156 C220,166 280,166 316,156 L312,174 C280,182 220,182 188,174 Z" fill="${c === '#D4AF37' ? '#C8102E' : '#C8102E'}" stroke="#111" stroke-width="3"/><rect x="200" y="186" width="100" height="12" fill="#C8102E" stroke="#111" stroke-width="3"/><rect x="212" y="176" width="14" height="88" fill="#C8102E" stroke="#111" stroke-width="3"/><rect x="274" y="176" width="14" height="88" fill="#C8102E" stroke="#111" stroke-width="3"/>`,
  pagoda: c => `${[0, 1, 2, 3].map(k => { const y = 250 - k * 30, w = 64 - k * 10; return `<rect x="${250 - w * 0.6}" y="${y - 18}" width="${w * 1.2}" height="18" fill="#F2ECDD" stroke="#111" stroke-width="2.5"/><path d="M${250 - w},${y - 16} Q250,${y - 30} ${250 + w},${y - 16} L${250 + w - 8},${y - 22} Q250,${y - 36} ${250 - w + 8},${y - 22} Z" fill="${c === '#D4AF37' ? '#2E7D4F' : '#2E7D4F'}" stroke="#111" stroke-width="2.5"/>`; }).join('')}<path d="M250,136 V116" stroke="#111" stroke-width="4"/>`,
  lotus: c => `${[-60, -30, 0, 30, 60].map(a => `<path d="M250,252 C226,224 230,186 250,160 C270,186 274,224 250,252 Z" fill="#F4A6C0" stroke="#111" stroke-width="2.5" transform="rotate(${a} 250 252)"/>`).join('')}<path d="M190,258 Q250,276 310,258" fill="none" stroke="#2E7D4F" stroke-width="8" stroke-linecap="round"/>`,
  baobab: c => `<path d="M170,262 H330" stroke="#C98A4B" stroke-width="8"/><path d="M232,262 C236,226 230,200 222,184 H278 C270,200 264,226 268,262 Z" fill="#8A6A4A" stroke="#111" stroke-width="3"/><path d="M222,186 L196,160 M234,184 L226,150 M250,184 V146 M266,184 L274,150 M278,186 L304,160" stroke="#8A6A4A" stroke-width="7" stroke-linecap="round"/>${[[196, 156], [226, 144], [250, 140], [274, 144], [304, 156]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="14" fill="#4C8F4A"/>`).join('')}`,
  dhow: c => `<path d="M196,234 H304 C298,252 280,262 250,262 C220,262 204,252 196,234 Z" fill="#8A6A4A" stroke="#111" stroke-width="3"/><path d="M250,234 V146" stroke="#111" stroke-width="4"/><path d="M254,148 C300,176 312,214 302,232 L254,228 Z" fill="#fff" stroke="#111" stroke-width="3"/><path d="M236,140 L290,232" stroke="#111" stroke-width="3"/><path d="M180,270 Q200,262 220,270 T260,270 T300,270 T320,270" fill="none" stroke="#2F6DB5" stroke-width="4"/>`,
  southcross: c => `${[[250, 150, 18], [214, 196, 15], [290, 186, 15], [250, 250, 18], [272, 218, 9]].map(([x, y, r]) => star(x, y, r, '#1C2A44')).join('')}`,
};
function divMark(sub, name, icon) {
  const [main, accent, field] = sub === 0 ? ['#14213D', '#C8102E', '#EAF1F8'] : ['#0F4D3A', '#D4AF37', '#F3EFE2'];
  const long = name.length > 10;
  return `<path d="${SHIELD}" fill="${accent}" ${shieldAt(1.06)}/><path d="${SHIELD}" fill="${main}"/>
    <clipPath id="dv${name.replace(/\W/g, '')}"><path d="${SHIELD}"/></clipPath>
    <path d="M110,126 H390 V232 C390,322 330,382 250,410 C170,382 110,322 110,232 Z" fill="${field}"/>
    <text x="250" y="104" ${SANS} font-size="30" fill="#fff" text-anchor="middle" letter-spacing="8">${sub === 0 ? 'AMERICAS' : 'WORLD'}</text>
    <g transform="translate(250 230) scale(1.15) translate(-250 -206)">${DIVICON[icon](accent)}</g>
    <path d="M70,318 L104,298 V360 L70,380 L90,350 Z M430,318 L396,298 V360 L430,380 L410,350 Z" fill="${main}" stroke="#111" stroke-width="4" stroke-linejoin="round"/>
    <path d="M100,296 Q250,322 400,296 V358 Q250,384 100,358 Z" fill="${accent}" stroke="#111" stroke-width="5" stroke-linejoin="round"/>
    <text x="250" y="352" ${SERIF} font-size="${long ? 30 : 36}" fill="${sub === 0 ? '#fff' : main}" text-anchor="middle" letter-spacing="2"${long ? ' textLength="270" lengthAdjust="spacingAndGlyphs"' : ''}>${name}</text>
    <text x="250" y="432" ${SANS} font-size="18" fill="#fff" text-anchor="middle" letter-spacing="6">SBL</text>`;
}

// ---- the logos ----
const LOGOS = {
  // Porto Dragões: the dragon of Porto's football tradition, as a sharp-angled head on a blue and white shield.
  'porto_dragões.png': { colors: ['#0A3A8C', '#FFFFFF'],
    about: "A dragon's head in white on a blue shield, under a white band with the city's name. A dragon crowns Porto's old coat of arms and has become the emblem of the city's football tradition. Blue and white are Porto's colors.",
    svg: () => {
    const B = '#0A3A8C', G = '#C9A227';
    return `<path d="${SHIELD}" fill="${G}" ${shieldAt(1.06)}/>
    <path d="${SHIELD}" fill="${B}"/>
    <clipPath id="pc"><path d="${SHIELD}"/></clipPath>
    <rect x="80" y="40" width="340" height="96" fill="#fff" clip-path="url(#pc)"/>
    <text x="250" y="114" ${SERIF} font-size="60" fill="${B}" text-anchor="middle" letter-spacing="12">PORTO</text>
    <path d="M172,392 L184,334 L166,326 L190,310 L176,292 L204,286 L194,266 L222,262 L188,206 L246,236 L292,226 L352,248 L364,266 L340,272 L304,276 L348,292 L340,306 L292,308 L274,334 L264,392 Z" fill="#fff"/>
    <path d="M276,244 L300,240 L292,254 Z" fill="${B}"/><path d="M340,256 L350,258 L346,264 Z" fill="${B}"/>
    <text x="250" y="420" ${SANS} font-size="30" fill="#fff" text-anchor="middle" letter-spacing="4">1871</text>`;
  } },

  // Lisbon Caravels: the caravels that sailed from Lisbon, Order of Christ cross on the sail, in Portugal's green and red.
  'lisbon_caravels.png': { colors: ['#00613A', '#D21034'],
    about: "A caravel, the light sailing ship of the Portuguese voyages of discovery that left Lisbon in the 15th century. Its sail carries the red cross of the Order of Christ, as theirs did. Green and red are the colors of Portugal.",
    svg: () => {
    const GR = '#00613A', R = '#D21034', G = '#E0B43C', C = '#FBF3DF';
    return `<circle cx="250" cy="250" r="240" fill="${G}"/><circle cx="250" cy="250" r="230" fill="${GR}"/>
    <circle cx="250" cy="250" r="162" fill="${C}" stroke="${G}" stroke-width="8"/>
    ${ring('LISBON', 186, { size: 50, spacing: 14 })}${ring('EST. 1871', 186, { size: 30, bottom: true, spacing: 6 })}
    ${star(62, 250, 13, G)}${star(438, 250, 13, G)}
    <clipPath id="lc"><circle cx="250" cy="250" r="158"/></clipPath>
    <g clip-path="url(#lc)"><rect x="80" y="338" width="340" height="80" fill="#1F5FA8"/><path d="M80,338 Q115,326 150,338 T220,338 T290,338 T360,338 T430,338" fill="#1F5FA8"/></g>
    <rect x="246" y="120" width="8" height="196" fill="#5A3418"/>
    <path d="M180,156 Q250,146 320,156 L314,290 Q250,280 186,290 Z" fill="#fff" stroke="#5A3418" stroke-width="5"/>
    ${pattee(250, 222, 42, R)}
    <path d="M150,312 H350 L322,350 H178 Z" fill="#5A3418"/>
    <path d="M254,120 L290,130 L254,140 Z" fill="${R}"/>`;
  } },

  // Madrid Blancos: the all-white side with a royal crown, in white, purple and gold.
  'madrid_blancos.png': { colors: ['#FFFFFF', '#3D1F7A'],
    about: "A royal crown over a white roundel with the club's initials. Madrid is Spain's royal capital, and Blancos (\"the whites\") is the name of the all-white kit. Purple is the color of Castile, and gold the color of the crown.",
    svg: () => {
    const PU = '#3D1F7A', G = '#D4AF37', cy = 285;
    return `<circle cx="250" cy="${cy}" r="196" fill="${G}"/><circle cx="250" cy="${cy}" r="188" fill="${PU}"/><circle cx="250" cy="${cy}" r="136" fill="#fff" stroke="${G}" stroke-width="6"/>
    ${ring('MADRID', 142, { cy, size: 36, spacing: 12, bottom: true })}
    ${star(88, cy, 11, G)}${star(412, cy, 11, G)}
    <path d="M168,96 L178,38 L214,74 L250,22 L286,74 L322,38 L332,96 Z" fill="${G}"/>
    <rect x="162" y="92" width="176" height="24" rx="4" fill="${G}"/>
    <circle cx="178" cy="36" r="9" fill="${G}"/><circle cx="250" cy="20" r="10" fill="${G}"/><circle cx="322" cy="36" r="9" fill="${G}"/>
    <circle cx="210" cy="104" r="6" fill="${PU}"/><circle cx="250" cy="104" r="7" fill="#C8102E"/><circle cx="290" cy="104" r="6" fill="${PU}"/>
    <text x="250" y="${cy + 30}" ${SERIF} font-size="104" fill="${PU}" text-anchor="middle" letter-spacing="-4">MB</text>
    <text x="250" y="${cy + 72}" ${SANS} font-size="24" fill="${PU}" text-anchor="middle" letter-spacing="6">1871</text>`;
  } },

  // Barcelona Blaugrana: blue and garnet stripes under the Catalan pales, a baseball where the ball sits on a club crest.
  'barcelona_blaugrana.png': { colors: ['#004D98', '#A50044'],
    about: "Blaugrana is Catalan for blue and garnet, the stripes in the lower field. Above them are the red and gold stripes of the Senyera, the flag of Catalonia. A baseball sits where the ball would be on a football crest, and BCN is the city's usual abbreviation.",
    svg: () => {
    const BL = '#004D98', GA = '#A50044', G = '#EDBB00', RD = '#DA121A';
    const stripes = Array.from({ length: 7 }, (_, i) => `<rect x="${90 + i * 320 / 7}" y="150" width="${320 / 7 + 0.5}" height="310" fill="${i % 2 ? GA : BL}"/>`).join('');
    const pales = Array.from({ length: 4 }, (_, i) => `<rect x="${90 + (2 * i + 1) * 320 / 9}" y="50" width="${320 / 9}" height="100" fill="${RD}"/>`).join('');
    return `<path d="${SHIELD}" fill="${G}" ${shieldAt(1.06)}/>
    <clipPath id="bc"><path d="${SHIELD}"/></clipPath>
    <g clip-path="url(#bc)"><rect x="90" y="50" width="320" height="100" fill="${G}"/>${pales}${stripes}</g>
    <rect x="90" y="146" width="320" height="8" fill="${G}"/>
    <circle cx="250" cy="282" r="74" fill="${G}"/>
    ${baseball(250, 282, 64, '#fff')}
    <text x="250" y="414" ${SANS} font-size="28" fill="#fff" text-anchor="middle" letter-spacing="10">BCN</text>`;
  } },

  // Spain under the Republic and Franco (Sonny, December 2026): what politics did to the clubs' own badges, no war symbols.
  // Both clubs go back to the original afterwards (reverts in data/rebrands.json: Madrid 1941, Barcelona 1949).
  'madrid_blancos_1931.png': { colors: ['#FFFFFF', '#3D1F7A'],
    about: "The crown came off in 1931, when King Alfonso XIII left Spain and the Second Republic was proclaimed. Real Madrid lost its royal title and crown the same way. A mulberry band, the color of Castile, crosses the badge in its place. The crown returned in 1941, under Franco's dictatorship.",
    svg: () => {
    const PU = '#3D1F7A', G = '#D4AF37', MB = '#8E4585';
    return `<circle cx="250" cy="250" r="226" fill="${G}"/><circle cx="250" cy="250" r="217" fill="${PU}"/><circle cx="250" cy="250" r="157" fill="#fff"/>
    <clipPath id="mb31"><circle cx="250" cy="250" r="157"/></clipPath><g clip-path="url(#mb31)"><path d="M60,134 L134,60 L440,366 L366,440 Z" fill="${MB}"/></g>
    <circle cx="250" cy="250" r="157" fill="none" stroke="${G}" stroke-width="7"/>
    ${ring('MADRID', 164, { cy: 250, size: 42, spacing: 14, bottom: true })}
    ${star(63, 250, 13, G)}${star(437, 250, 13, G)}
    <text x="250" y="286" ${SERIF} font-size="120" fill="${PU}" stroke="#fff" stroke-width="12" paint-order="stroke" text-anchor="middle" letter-spacing="-4">MB</text>
    <text x="250" y="336" ${SANS} font-size="27" fill="${PU}" stroke="#fff" stroke-width="8" paint-order="stroke" text-anchor="middle" letter-spacing="6">1871</text>`;
  } },

  'barcelona_blaugrana_1940.png': { colors: ['#004D98', '#A50044'],
    about: "Two of the four red bars of the Senyera are gone. After the Civil War, Franco's dictatorship suppressed the Catalan language and flag, and FC Barcelona had to put its name into Spanish and cut the bars on its crest from four to two. The four bars came back in 1949, for that club's 50th anniversary.",
    svg: () => {
    const BL = '#004D98', GA = '#A50044', G = '#EDBB00', RD = '#DA121A';
    const stripes = Array.from({ length: 7 }, (_, i) => `<rect x="${90 + i * 320 / 7}" y="150" width="${320 / 7 + 0.5}" height="310" fill="${i % 2 ? GA : BL}"/>`).join('');
    const pales = [0, 1].map(i => `<rect x="${90 + (2 * i + 1) * 64}" y="50" width="64" height="100" fill="${RD}"/>`).join('');
    return `<path d="${SHIELD}" fill="${G}" ${shieldAt(1.06)}/>
    <clipPath id="bc40"><path d="${SHIELD}"/></clipPath>
    <g clip-path="url(#bc40)"><rect x="90" y="50" width="320" height="100" fill="${G}"/>${pales}${stripes}</g>
    <rect x="90" y="146" width="320" height="8" fill="${G}"/>
    <circle cx="250" cy="282" r="74" fill="${G}"/>
    ${baseball(250, 282, 64, '#fff')}
    <text x="250" y="414" ${SANS} font-size="28" fill="#fff" text-anchor="middle" letter-spacing="10">BCN</text>`;
  } },

  // Sevilla Naranjas: a Seville orange stitched like a baseball.
  'sevilla_naranjas.png': { colors: ['#F28C00', '#1E6B3A'],
    about: "A Seville orange, stitched like a baseball. Bitter orange trees line the streets of Seville, and their fruit is the one used in marmalade.",
    svg: () => {
    const O = '#F28C00', GN = '#1E6B3A', C = '#FFF6E5';
    return `<circle cx="250" cy="250" r="240" fill="${O}"/><circle cx="250" cy="250" r="230" fill="${GN}"/>
    <circle cx="250" cy="250" r="162" fill="${C}" stroke="${O}" stroke-width="8"/>
    ${ring('SEVILLA', 186, { size: 50, spacing: 14 })}${ring('NARANJAS', 186, { size: 36, bottom: true, spacing: 8 })}
    ${star(62, 250, 13, O)}${star(438, 250, 13, O)}
    <path d="M250,170 C222,132 180,136 164,154 C192,180 228,182 250,170 Z" fill="#3FA34D"/>
    <path d="M250,170 C276,128 318,128 336,146 C312,178 274,184 250,170 Z" fill="#2E8B47"/>
    <circle cx="250" cy="272" r="98" fill="${O}" stroke="#C46200" stroke-width="6"/>
    ${seams(250, 272, 98, '#fff')}
    <circle cx="250" cy="174" r="7" fill="${GN}"/>`;
  } },
  // ---------- Atlantic Europe ----------
  // London Monarchs: an arched royal crown over the city's name on a navy shield.
  'london_monarchs.png': { colors: ['#0B1F4B', '#C8102E'],
    about: "An arched royal crown over a red band with the city's name, on a navy shield. London is the seat of the British monarchy.",
    svg: () => {
    const N = '#0B1F4B', R = '#C8102E', G = '#D4AF37';
    return `<path d="${SHIELD}" fill="${G}" ${shieldAt(1.06)}/><path d="${SHIELD}" fill="${N}"/>
    <clipPath id="lnc"><path d="${SHIELD}"/></clipPath>
    <rect x="80" y="298" width="340" height="62" fill="${R}" clip-path="url(#lnc)"/>
    <path d="M176,250 C176,180 232,152 250,152 C268,152 324,180 324,250 Z" fill="${G}"/>
    <path d="M194,248 C196,198 236,176 250,176 C264,176 304,198 306,248 Z" fill="${R}"/>
    <path d="M250,154 V248 M198,246 C204,206 232,184 250,178 M302,246 C296,206 268,184 250,178" fill="none" stroke="${G}" stroke-width="10"/>
    <rect x="168" y="244" width="164" height="32" rx="5" fill="${G}"/>
    <circle cx="206" cy="260" r="6" fill="${R}"/><rect x="243" y="253" width="14" height="14" fill="${N}" transform="rotate(45 250 260)"/><circle cx="294" cy="260" r="6" fill="${R}"/>
    <circle cx="250" cy="138" r="13" fill="${G}"/><rect x="245" y="96" width="10" height="34" fill="${G}"/><rect x="236" y="104" width="28" height="9" fill="${G}"/>
    <text x="250" y="347" ${SERIF} font-size="44" fill="#fff" text-anchor="middle" letter-spacing="6">LONDON</text>
    <text x="250" y="412" ${SANS} font-size="28" fill="${G}" text-anchor="middle" letter-spacing="4">1871</text>`;
  } },

  // Manchester Bees: the worker bee, the city's symbol since the mills, in black and gold.
  'manchester_bees.png': { colors: ['#111111', '#FFD100'],
    about: "The worker bee has been Manchester's symbol since the 19th century, when it stood for the industry of the city's cotton mills, and it is on the city's coat of arms. The crest is in the bee's own black and gold.",
    svg: () => {
    const Y = '#FFD100', K = '#111', R = '#DA291C';
    return `<circle cx="250" cy="250" r="240" fill="${K}"/><circle cx="250" cy="250" r="230" fill="${Y}"/>
    <circle cx="250" cy="250" r="160" fill="${K}"/>
    ${ring('MANCHESTER', 186, { size: 40, fill: K, spacing: 5 })}${ring('BEES · 1871', 186, { size: 34, bottom: true, fill: K, spacing: 8 })}
    ${star(60, 250, 12, R)}${star(440, 250, 12, R)}
    <ellipse cx="200" cy="214" rx="56" ry="30" fill="#E9EEF2" transform="rotate(-28 200 214)"/>
    <ellipse cx="300" cy="214" rx="56" ry="30" fill="#E9EEF2" transform="rotate(28 300 214)"/>
    <clipPath id="mbc"><ellipse cx="250" cy="282" rx="46" ry="64"/></clipPath>
    <ellipse cx="250" cy="282" rx="46" ry="64" fill="${Y}"/>
    <g clip-path="url(#mbc)" fill="${K}"><rect x="190" y="262" width="120" height="16"/><rect x="190" y="296" width="120" height="16"/><rect x="190" y="330" width="120" height="16"/></g>
    <circle cx="250" cy="204" r="28" fill="${Y}"/>
    <circle cx="240" cy="200" r="5" fill="${K}"/><circle cx="260" cy="200" r="5" fill="${K}"/>
    <path d="M240,180 C232,160 220,152 208,152 M260,180 C268,160 280,152 292,152" fill="none" stroke="${Y}" stroke-width="5" stroke-linecap="round"/>
    <circle cx="208" cy="152" r="7" fill="${Y}"/><circle cx="292" cy="152" r="7" fill="${Y}"/>
    <path d="M240,342 L260,342 L250,362 Z" fill="${Y}"/>`;
  } },

  // Dublin Shamrocks: a white shamrock on Irish green, edged in orange.
  'dublin_shamrocks.png': { colors: ['#169B62', '#FF883E'],
    about: "A shamrock, the three-leaved clover tied to Saint Patrick and the best-known emblem of Ireland. It is drawn in white on green, edged in orange, the three colors of the Irish flag.",
    svg: () => {
    const GR = '#169B62', O = '#FF883E';
    const leaf = r => `<path d="M0,0 C-58,-44 -30,-96 0,-66 C30,-96 58,-44 0,0 Z" fill="#fff" transform="translate(250 268) rotate(${r}) scale(1.1)"/>`;
    return `<path d="${SHIELD}" fill="${O}" ${shieldAt(1.06)}/><path d="${SHIELD}" fill="${GR}"/>
    <clipPath id="dc"><path d="${SHIELD}"/></clipPath>
    <rect x="80" y="40" width="340" height="92" fill="#fff" clip-path="url(#dc)"/>
    <text x="250" y="110" ${SERIF} font-size="56" fill="${GR}" text-anchor="middle" letter-spacing="10">DUBLIN</text>
    <path d="M252,272 C262,320 286,350 312,368" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round"/>
    ${leaf(0)}${leaf(-112)}${leaf(112)}
    <circle cx="250" cy="268" r="10" fill="${GR}"/>
    <text x="250" y="414" ${SANS} font-size="28" fill="#fff" text-anchor="middle" letter-spacing="4">1871</text>`;
  } },

  // Paris Musketeers: crossed rapiers behind a fleur-de-lis, in the blue, white and red of Paris.
  'paris_musketeers.png': { colors: ['#002654', '#ED2939'],
    about: "Crossed rapiers behind a fleur-de-lis. The musketeers were the guard of the French kings in Paris, made famous by Alexandre Dumas' The Three Musketeers, and the fleur-de-lis was the royal emblem. Blue and red are the colors of Paris.",
    svg: () => {
    const N = '#002654', R = '#ED2939', G = '#D4AF37';
    const sword = flip => `<g transform="${flip ? 'translate(500 0) scale(-1 1)' : ''}"><path d="M176,346 L334,150" stroke="${N}" stroke-width="7" stroke-linecap="round"/>
      <path d="M160,330 L196,364" stroke="${G}" stroke-width="10" stroke-linecap="round"/><path d="M178,348 L150,382" stroke="#7a5a12" stroke-width="12" stroke-linecap="round"/><circle cx="148" cy="384" r="9" fill="${G}"/>
      <path d="M170,352 C176,330 196,330 198,346" fill="none" stroke="${G}" stroke-width="5"/></g>`;
    return `<circle cx="250" cy="250" r="240" fill="${G}"/><circle cx="250" cy="250" r="230" fill="${N}"/>
    <circle cx="250" cy="250" r="162" fill="#fff" stroke="${G}" stroke-width="8"/>
    ${ring('PARIS', 186, { size: 52, spacing: 20 })}${ring('MUSKETEERS', 186, { size: 32, bottom: true, spacing: 6 })}
    ${star(62, 250, 13, R)}${star(438, 250, 13, R)}
    ${sword(false)}${sword(true)}
    <g fill="${R}">
      <path d="M250,150 C220,190 218,236 250,286 C282,236 280,190 250,150 Z"/>
      <path d="M244,268 C204,282 168,254 180,214 C190,184 226,186 230,214 C212,208 200,228 212,244 C220,256 236,258 244,252 Z"/>
      <path d="M256,268 C296,282 332,254 320,214 C310,184 274,186 270,214 C288,208 300,228 288,244 C280,256 264,258 256,252 Z"/>
      <rect x="214" y="276" width="72" height="16" rx="3"/>
      <path d="M234,292 L250,334 L266,292 Z"/>
    </g>`;
  } },

  // Amsterdam Ajax: the city's arms, three St Andrew's crosses on a black pale over red.
  'amsterdam_ajax.png': { colors: ['#DA1A35', '#111111'],
    about: "Taken from Amsterdam's coat of arms: three white Saint Andrew's crosses on a black stripe over red. The same three crosses are seen all over the city, from its flag to the bollards along the streets.",
    svg: () => {
    const R = '#DA1A35', K = '#111';
    const x = cy => `<g transform="translate(250 ${cy}) rotate(45)" fill="#fff"><rect x="-30" y="-8" width="60" height="16"/><rect x="-8" y="-30" width="16" height="60"/></g>`;
    return `<path d="${SHIELD}" fill="${K}" ${shieldAt(1.06)}/><path d="${SHIELD}" fill="${R}"/>
    <clipPath id="ac"><path d="${SHIELD}"/></clipPath>
    <g clip-path="url(#ac)"><rect x="206" y="40" width="88" height="440" fill="${K}"/><rect x="80" y="40" width="340" height="86" fill="#fff"/></g>
    <rect x="90" y="122" width="320" height="6" fill="${K}"/>
    <text x="250" y="102" ${SERIF} font-size="33" fill="${K}" text-anchor="middle" letter-spacing="3">AMSTERDAM</text>
    ${x(186)}${x(262)}${x(338)}
    <text x="250" y="420" ${SANS} font-size="22" fill="#fff" text-anchor="middle" letter-spacing="3">1871</text>`;
  } },

  // ---------- US: classic American baseball marks ----------
  // Raleigh Oaks: the City of Oaks' leaf under an italic script wordmark with a tail.
  'raleigh_oaks.png': { colors: ['#1F4D2B', '#C9A227'],
    about: "Raleigh is known as the City of Oaks. The logo puts an oak leaf behind a script wordmark with a tail, in the style of classic American baseball.",
    svg: () => {
    const GN = '#1F4D2B', G = '#C9A227', L = '#2F6B3C';
    const lobes = [[250, 92, 42], [196, 146, 44], [304, 146, 44], [176, 214, 50], [324, 214, 50], [190, 282, 46], [310, 282, 46], [222, 336, 36], [278, 336, 36]];
    return `<g fill="${L}">${lobes.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}<ellipse cx="250" cy="226" rx="78" ry="146"/></g>
    <path d="M250,96 V392 M250,170 L204,142 M250,170 L296,142 M250,228 L184,212 M250,228 L316,212 M250,288 L198,282 M250,288 L302,282" fill="none" stroke="#5E9A6A" stroke-width="6" stroke-linecap="round"/>
    <text x="250" y="168" ${SANS} font-size="30" fill="${G}" text-anchor="middle" letter-spacing="10" stroke="${GN}" stroke-width="8" paint-order="stroke">RALEIGH</text>
    <text x="246" y="306" font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold" font-size="146" fill="#fff" text-anchor="middle" stroke="${GN}" stroke-width="12" paint-order="stroke" transform="rotate(-8 250 280)">Oaks</text>
    <path d="M150,330 C220,352 300,344 384,300" fill="none" stroke="${GN}" stroke-width="22" stroke-linecap="round" transform="rotate(-8 250 280)"/>
    <path d="M150,330 C220,352 300,344 384,300" fill="none" stroke="${G}" stroke-width="12" stroke-linecap="round" transform="rotate(-8 250 280)"/>`;
  } },

  // Austin Bats: the Congress Avenue bats, one swooping over a baseball under an arched name.
  'austin_bats.png': { colors: ['#4B2E83', '#A1A9AD'],
    about: "Every summer about one and a half million Mexican free-tailed bats live under Austin's Congress Avenue Bridge, the largest urban bat colony in North America. Their flight at dusk is one of the city's best-known sights.",
    svg: () => {
    const P = '#4B2E83', S = '#A1A9AD', K = '#151515';
    const right = [[0, -44], [12, -70], [22, -40], [44, -34], [196, -80], [168, -4], [126, -22], [96, 18], [56, 2], [26, 44], [0, 64]];
    const pts = right.concat(right.slice(1, -1).reverse().map(([x, y]) => [-x, y]));
    const d = 'M' + pts.map(([x, y]) => `${250 + x},${262 + y}`).join(' L') + ' Z';
    return `${baseball(250, 268, 96, K)}
    <path d="${d}" fill="${K}" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>
    <circle cx="242" cy="226" r="4" fill="#fff"/><circle cx="258" cy="226" r="4" fill="#fff"/>
    ${ring('AUSTIN', 150, { cy: 268, size: 62, fill: P, spacing: 10 }).replace('<text ', `<text stroke="#fff" stroke-width="10" paint-order="stroke" `)}
    <text x="250" y="420" ${SANS} font-size="54" fill="${P}" text-anchor="middle" letter-spacing="14" stroke="#fff" stroke-width="10" paint-order="stroke">BATS</text>`;
  } },

  // Indianapolis Racers: a checkered flag over a baseball, with a racing script wordmark.
  'indianapolis_racers.png': { colors: ['#C8102E', '#111111'],
    about: "Indianapolis is home to the Indianapolis Motor Speedway and the Indianapolis 500, first run in 1911. A checkered flag flies over a baseball, with a racing script and speed lines.",
    svg: () => {
    const R = '#C8102E', K = '#111';
    let checks = '';
    for (let i = 0; i < 7; i++) for (let j = 0; j < 5; j++) if ((i + j) % 2) checks += `<rect x="${166 + i * 30}" y="${96 + j * 30}" width="30" height="30" fill="${K}"/>`;
    return `${baseball(250, 270, 110, K)}
    <path d="M150,84 L150,330" stroke="${K}" stroke-width="12" stroke-linecap="round"/>
    <clipPath id="ic"><path d="M156,96 C210,76 260,120 376,94 L376,246 C260,272 210,228 156,248 Z"/></clipPath>
    <g clip-path="url(#ic)"><rect x="156" y="70" width="230" height="200" fill="#fff"/><g transform="skewY(-4)">${checks}</g></g>
    <path d="M156,96 C210,76 260,120 376,94 L376,246 C260,272 210,228 156,248 Z" fill="none" stroke="${K}" stroke-width="5"/>
    <path d="M64,336 H130 M84,360 H140 M104,384 H150" stroke="${R}" stroke-width="9" stroke-linecap="round"/>
    <text x="282" y="392" font-family="DejaVu Sans, sans-serif" font-style="italic" font-weight="bold" font-size="88" fill="${R}" text-anchor="middle" stroke="#fff" stroke-width="12" paint-order="stroke">Racers</text>`;
  } },

  // ---------- Central Europe ----------
  // Zurich Gnomes: the "gnomes of Zurich", a bearded gnome over the city's white and blue bend, in black and gold.
  'zurich_gnomes.png': { colors: ['#111111', '#FFD700'],
    about: "\"The gnomes of Zurich\" was a nickname British politicians gave the city's Swiss bankers in the 1960s. The gnome stands on the coat of arms of Zurich, which is split diagonally into white and blue.",
    svg: () => {
    const K = '#111', G = '#FFD700', B = '#0F5CA8', R = '#C8102E', SK = '#F2C9A0';
    return `<circle cx="250" cy="250" r="240" fill="${G}"/><circle cx="250" cy="250" r="230" fill="${K}"/>
    <clipPath id="zc"><circle cx="250" cy="250" r="158"/></clipPath>
    <circle cx="250" cy="250" r="162" fill="#fff" stroke="${G}" stroke-width="8"/>
    <path d="M60,60 L440,440 L60,440 Z" fill="${B}" clip-path="url(#zc)"/>
    ${ring('ZURICH', 186, { size: 50, spacing: 14, fill: G })}${ring('GNOMES · 1871', 186, { size: 32, bottom: true, spacing: 6, fill: G })}
    ${star(62, 250, 13, '#fff')}${star(438, 250, 13, '#fff')}
    <path d="M250,98 C238,146 204,196 186,236 H314 C296,196 262,146 250,98 Z" fill="${R}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <ellipse cx="250" cy="260" rx="50" ry="30" fill="${SK}" stroke="${K}" stroke-width="5"/>
    <rect x="176" y="226" width="148" height="22" rx="11" fill="${R}" stroke="${K}" stroke-width="5"/>
    <path d="M198,266 C196,330 226,372 250,396 C274,372 304,330 302,266 C288,290 270,294 250,292 C230,294 212,290 198,266 Z" fill="#fff" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M250,288 C236,300 218,298 210,286 M250,288 C264,300 282,298 290,286" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/>
    <circle cx="232" cy="258" r="5" fill="${K}"/><circle cx="268" cy="258" r="5" fill="${K}"/>
    <circle cx="250" cy="276" r="14" fill="#E8A07A" stroke="${K}" stroke-width="4"/>`;
  } },

  // Munich Monks: the Münchner Kindl, the little monk on the city's arms, holding his book, in black and gold.
  'munich_monks.png': { colors: ['#111111', '#FFEA01'],
    about: "Munich takes its name from the monks whose settlement it grew from. The Münchner Kindl, a monk in a black habit holding a book, is on the city's coat of arms. Black and gold are Munich's colors.",
    svg: () => {
    const K = '#111', G = '#FFD200', SK = '#F2C9A0';
    return `<path d="${SHIELD}" fill="${K}" ${shieldAt(1.06)}/><path d="${SHIELD}" fill="${G}"/>
    <clipPath id="muc"><path d="${SHIELD}"/></clipPath>
    <rect x="80" y="40" width="340" height="92" fill="${K}" clip-path="url(#muc)"/>
    <text x="250" y="108" ${SERIF} font-size="50" fill="${G}" text-anchor="middle" letter-spacing="8">MUNICH</text>
    <path d="M208,214 C192,270 180,320 174,372 H326 C320,320 308,270 292,214 Z" fill="${K}"/>
    <rect x="245" y="250" width="10" height="122" fill="${G}"/>
    <path d="M212,232 C196,262 204,286 226,292 L232,272 C220,268 220,254 226,240 Z M288,232 C304,262 296,286 274,292 L268,272 C280,268 280,254 274,240 Z" fill="${K}"/>
    <rect x="220" y="252" width="60" height="50" rx="3" fill="#7A4A1E" stroke="${K}" stroke-width="4"/>
    <path d="M250,256 V298" stroke="${G}" stroke-width="3"/><path d="M226,258 H246 M254,258 H274" stroke="#F3E3C0" stroke-width="3"/>
    <circle cx="222" cy="290" r="10" fill="${SK}" stroke="${K}" stroke-width="3"/><circle cx="278" cy="290" r="10" fill="${SK}" stroke="${K}" stroke-width="3"/>
    <path d="M204,236 C198,172 224,146 250,146 C276,146 302,172 296,236 Z" fill="${K}"/>
    <ellipse cx="250" cy="206" rx="28" ry="34" fill="${SK}"/>
    <circle cx="240" cy="200" r="4" fill="${K}"/><circle cx="260" cy="200" r="4" fill="${K}"/>
    <text x="250" y="420" ${SANS} font-size="28" fill="${K}" text-anchor="middle" letter-spacing="4">1871</text>`;
  } },

  // Prague Golems: the clay golem of Prague's old town, emet on its brow, in teal and white.
  'prague_golems.png': { colors: ['#20D0C6', '#0E4F4B'],
    about: "In the legend of Prague's Jewish Quarter, Rabbi Judah Loew shaped a golem from river clay to protect the community and brought it to life with the word emet (אמת, \"truth\") on its forehead.",
    svg: () => {
    const T = '#20B5AC', D = '#0E4F4B', CL = '#9A6B4A', CD = '#5B3A26';
    return `<circle cx="250" cy="250" r="240" fill="${T}"/><circle cx="250" cy="250" r="230" fill="${D}"/>
    <circle cx="250" cy="250" r="162" fill="#fff" stroke="${T}" stroke-width="8"/>
    ${ring('PRAGUE', 186, { size: 50, spacing: 14 })}${ring('GOLEMS · 1871', 186, { size: 32, bottom: true, spacing: 6 })}
    ${star(62, 250, 13, T)}${star(438, 250, 13, T)}
    <clipPath id="pgc"><circle cx="250" cy="250" r="158"/></clipPath>
    <g clip-path="url(#pgc)"><path d="M150,420 L164,318 C168,296 192,284 214,282 H286 C308,284 332,296 336,318 L350,420 Z" fill="${CL}" stroke="${CD}" stroke-width="6"/>
    <path d="M210,330 L224,352 L216,376 M296,320 L282,346" fill="none" stroke="${CD}" stroke-width="5" stroke-linecap="round"/></g>
    <rect x="202" y="156" width="96" height="124" rx="20" fill="${CL}" stroke="${CD}" stroke-width="6"/>
    <text x="250" y="196" font-family="DejaVu Sans, sans-serif" font-weight="bold" font-size="22" fill="${CD}" text-anchor="middle">אמת</text>
    <rect x="204" y="208" width="92" height="12" fill="${CD}"/>
    <rect x="218" y="226" width="22" height="10" rx="3" fill="${T}"/><rect x="260" y="226" width="22" height="10" rx="3" fill="${T}"/>
    <path d="M226,258 H274" stroke="${CD}" stroke-width="6" stroke-linecap="round"/>
    <path d="M284,170 L276,186 L284,198" fill="none" stroke="${CD}" stroke-width="4" stroke-linecap="round"/>`;
  } },

  // Berlin Bears: the bear rampant of Berlin's arms, in navy on light blue.
  'berlin_bears.png': { colors: ['#091F40', '#7DC3D9'],
    about: "The bear has been Berlin's emblem since the Middle Ages, and it stands upright on the city's coat of arms and flag.",
    svg: () => {
    const N = '#091F40', LB = '#7DC3D9', R = '#C8102E';
    const limb = (pts, w) => `<path d="M${pts.join(' L')}" fill="none" stroke="${N}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
    return `<path d="${SHIELD}" fill="${N}" ${shieldAt(1.06)}/><path d="${SHIELD}" fill="${LB}"/>
    <clipPath id="bec"><path d="${SHIELD}"/></clipPath>
    <rect x="80" y="40" width="340" height="92" fill="${N}" clip-path="url(#bec)"/>
    <rect x="90" y="132" width="320" height="6" fill="#fff"/>
    <text x="250" y="110" ${SERIF} font-size="56" fill="#fff" text-anchor="middle" letter-spacing="10">BERLIN</text>
    <g transform="translate(250 270) scale(0.86) translate(-250 -280)">${limb(['234,236', '206,224', '192,238'], 30)}${limb(['244,276', '214,282', '202,298'], 28)}
    <ellipse cx="266" cy="282" rx="56" ry="84" fill="${N}" transform="rotate(-14 266 282)"/>
    ${limb(['290,336', '262,384', '232,392'], 34)}${limb(['312,330', '326,384', '346,392'], 32)}
    <path d="M318,312 C344,316 352,300 348,290" fill="none" stroke="${N}" stroke-width="14" stroke-linecap="round"/>
    <circle cx="238" cy="196" r="34" fill="${N}"/><circle cx="254" cy="166" r="12" fill="${N}"/>
    <ellipse cx="208" cy="208" rx="24" ry="15" fill="${N}" transform="rotate(14 208 208)"/>
    <path d="M190,216 L178,226 L194,224" fill="${R}"/>
    <circle cx="232" cy="190" r="4" fill="#fff"/></g>
    <text x="250" y="428" ${SANS} font-size="26" fill="${N}" text-anchor="middle" letter-spacing="4">1871</text>`;
  } },

  // Vienna Emperors: the Habsburg double-headed eagle under the imperial crown, a baseball on its breast, in navy and gold.
  'vienna_emperors.png': { colors: ['#FFE300', '#203468'],
    about: "Vienna was the seat of the Habsburg emperors. Their emblem was the double-headed eagle, drawn here under an imperial crown with a baseball on its breast.",
    svg: () => {
    const N = '#203468', G = '#F2C200', C = '#FFF6D0';
    const right = [[0, -30], [20, -66], [26, -100], [42, -120], [62, -124], [76, -114], [92, -106], [72, -100], [58, -98], [46, -82], [42, -58], [72, -76], [148, -116], [170, -94], [176, -64], [150, -58], [168, -32], [140, -26], [154, 0], [124, 0], [132, 26], [100, 20], [64, 26], [58, 64], [84, 86], [52, 80], [34, 104], [16, 94], [0, 110]];
    const pts = right.concat(right.slice(1, -1).reverse().map(([x, y]) => [-x, y]));
    const d = 'M' + pts.map(([x, y]) => `${250 + x},${266 + y}`).join(' L') + ' Z';
    return `<circle cx="250" cy="250" r="240" fill="${G}"/><circle cx="250" cy="250" r="230" fill="${N}"/>
    <circle cx="250" cy="250" r="162" fill="${C}" stroke="${G}" stroke-width="8"/>
    ${ring('VIENNA', 186, { size: 50, spacing: 14, fill: G })}${ring('EMPERORS', 186, { size: 36, bottom: true, spacing: 8, fill: G })}
    ${star(62, 250, 13, '#fff')}${star(438, 250, 13, '#fff')}
    <g transform="translate(250 262) scale(0.8) translate(-250 -262)"><path d="${d}" fill="${N}" stroke="${N}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="300" cy="148" r="4" fill="#fff"/><circle cx="200" cy="148" r="4" fill="#fff"/>
    <path d="M226,128 L226,104 C226,90 240,86 250,96 C260,86 274,90 274,104 L274,128 Z" fill="${G}" stroke="${N}" stroke-width="4"/>
    <rect x="222" y="124" width="56" height="12" rx="3" fill="${G}" stroke="${N}" stroke-width="4"/>
    <circle cx="250" cy="84" r="7" fill="${G}" stroke="${N}" stroke-width="3"/>
    ${baseball(250, 262, 34, G)}</g>`;
  } },

  // ---------- Mediterranean ----------
  // Athens Olympians: the Olympic torch inside a laurel wreath, in red, navy and gold.
  'athens_olympians.png': { colors: ['#CC202A', '#203468'],
    about: "Athens hosted the first modern Olympic Games in 1896, and the flame for every Olympics is lit in Greece. The torch stands inside a victor's wreath, the prize of the ancient Greek games.",
    svg: () => {
    const R = '#CC202A', N = '#203468', G = '#C9A227', C = '#FFFFFF';
    let leaves = '';
    for (const s of [-1, 1]) for (let i = 0; i < 8; i++) for (const io of [-1, 1]) {
      const deg = 100 + i * 15 + (io > 0 ? 7 : 0), a = deg * Math.PI / 180, r = 116 + io * 13;
      const x = 250 + s * r * Math.cos(a), y = 244 + r * Math.sin(a);
      leaves += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="8" ry="19" fill="${G}" transform="rotate(${s * (deg - io * 28)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
    }
    for (const s of [-1, 1]) leaves = `<path d="M${Array.from({ length: 19 }, (_, k) => { const a = (96 + k * 6.5) * Math.PI / 180; return `${(250 + s * 116 * Math.cos(a)).toFixed(1)},${(244 + 116 * Math.sin(a)).toFixed(1)}`; }).join(' L')}" fill="none" stroke="${G}" stroke-width="4"/>` + leaves;
    return `<circle cx="250" cy="250" r="240" fill="${G}"/><circle cx="250" cy="250" r="230" fill="${N}"/>
    <circle cx="250" cy="250" r="162" fill="${C}" stroke="${G}" stroke-width="8"/>
    ${ring('ATHENS', 186, { size: 50, spacing: 14 })}${ring('OLYMPIANS', 186, { size: 34, bottom: true, spacing: 7 })}
    ${star(62, 250, 13, R)}${star(438, 250, 13, R)}
    ${leaves}
    <path d="M232,214 H268 L258,372 C256,380 244,380 242,372 Z" fill="${N}"/>
    <rect x="224" y="204" width="52" height="16" rx="4" fill="${G}"/><rect x="236" y="256" width="28" height="8" fill="${G}"/>
    <path d="M250,108 C278,142 288,170 272,200 H228 C212,176 220,150 236,132 C238,150 244,158 250,160 C246,140 244,124 250,108 Z" fill="${R}"/>
    <path d="M250,150 C264,166 268,184 260,200 H240 C234,186 238,170 250,150 Z" fill="#F5A623"/>
    `;
  } },

  // Milan Vipers: the crowned serpent of Milan's old arms, in black and tan.
  'milan_vipers.png': { colors: ['#111111', '#D8C18D'],
    about: "The biscione, a crowned serpent, was the emblem of the Visconti family, who ruled Milan in the 14th and 15th centuries. It is still one of the city's symbols.",
    svg: () => {
    const K = '#111', T = '#D8C18D', G = '#D4AF37', R = '#C8102E';
    return `<path d="${SHIELD}" fill="${K}" ${shieldAt(1.06)}/><path d="${SHIELD}" fill="${T}"/>
    <clipPath id="mic"><path d="${SHIELD}"/></clipPath>
    <rect x="80" y="40" width="340" height="92" fill="${K}" clip-path="url(#mic)"/>
    <text x="250" y="110" ${SERIF} font-size="58" fill="${T}" text-anchor="middle" letter-spacing="14">MILAN</text>
    <path d="M232,204 C326,214 336,262 250,274 C164,286 170,338 250,346 C300,352 316,376 290,398" fill="none" stroke="${K}" stroke-width="36" stroke-linecap="round"/>
    <path d="M232,204 C326,214 336,262 250,274 C164,286 170,338 250,346 C300,352 316,376 290,398" fill="none" stroke="${G}" stroke-width="6" stroke-dasharray="14 12" stroke-linecap="round"/>
    <path d="M190,206 L170,200 L160,190 M170,200 L158,206" fill="none" stroke="${R}" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="220" cy="198" rx="38" ry="24" fill="${K}"/>
    <circle cx="212" cy="190" r="5" fill="${G}"/>
    <path d="M196,170 L200,140 L214,156 L226,134 L238,156 L252,140 L254,170 Z" fill="${G}" stroke="${K}" stroke-width="3"/>
    <text x="250" y="428" ${SANS} font-size="26" fill="${K}" text-anchor="middle" letter-spacing="4">1871</text>`;
  } },

  // Naples Vesuvians: Vesuvius smoking over the bay, in Naples blue and orange.
  'naples_vesuvians.png': { colors: ['#1E1E9E', '#F37A03'],
    about: "Mount Vesuvius rises over the Bay of Naples. Its eruption in AD 79 buried Pompeii and Herculaneum, and it is still an active volcano. Blue is the traditional color of Naples' sports teams.",
    svg: () => {
    const B = '#1E1E9E', O = '#F37A03', V = '#3B2A26', C = '#FFF4E2', SEA = '#3A7BD5';
    return `<circle cx="250" cy="250" r="240" fill="${O}"/><circle cx="250" cy="250" r="230" fill="${B}"/>
    <circle cx="250" cy="250" r="162" fill="${C}" stroke="${O}" stroke-width="8"/>
    ${ring('NAPLES', 186, { size: 50, spacing: 14 })}${ring('VESUVIANS', 186, { size: 34, bottom: true, spacing: 7 })}
    ${star(62, 250, 13, O)}${star(438, 250, 13, O)}
    <clipPath id="nac"><circle cx="250" cy="250" r="158"/></clipPath>
    <g clip-path="url(#nac)">
      <g fill="#9A9AA8"><circle cx="262" cy="176" r="26"/><circle cx="236" cy="148" r="30"/><circle cx="270" cy="124" r="28"/><circle cx="240" cy="104" r="24"/></g>
      <path d="M80,330 L150,262 L184,246 L210,226 H290 L340,272 L420,330 Z" fill="${V}"/>
      <path d="M220,228 C226,212 274,212 280,228 L266,244 L258,236 L250,256 L242,238 L234,246 Z" fill="${O}"/>
      <path d="M248,252 C244,280 260,296 252,326" fill="none" stroke="${O}" stroke-width="7" stroke-linecap="round"/>
      <path d="M232,214 C220,196 236,182 248,192 C252,176 274,178 272,196 C286,192 290,208 278,214 Z" fill="${O}"/>
      <rect x="80" y="322" width="340" height="100" fill="${SEA}"/>
      <path d="M100,350 Q120,340 140,350 T180,350 T220,350 T260,350 T300,350 T340,350 T380,350 T420,350" fill="none" stroke="#fff" stroke-width="5"/>
      <path d="M120,378 Q140,368 160,378 T200,378 T240,378 T280,378 T320,378 T360,378 T400,378" fill="none" stroke="#fff" stroke-width="5"/>
    </g>`;
  } },

  // Rome Gladiators: a crested gladiator's helmet with the year in Roman numerals, in maroon and silver.
  'rome_gladiators.png': { colors: ['#791730', '#A1A9AD'],
    about: "Gladiators fought in Rome's amphitheaters, the Colosseum most famous among them. The crest shows a crested gladiator's helmet with its grilled visor, names the city in Latin as ROMA, and gives the founding year in Roman numerals: MDCCCLXXI is 1871.",
    svg: () => {
    const M = '#791730', S = '#C9CDD2', SD = '#5A5F66', G = '#D4AF37';
    let grille = '';
    for (let x = 206; x <= 246; x += 10) grille += `<path d="M${x},236 V290" stroke="${SD}" stroke-width="3"/>`;
    for (let y = 246; y <= 286; y += 10) grille += `<path d="M200,${y} H252" stroke="${SD}" stroke-width="3"/>`;
    return `<path d="${SHIELD}" fill="${S}" ${shieldAt(1.06)}/><path d="${SHIELD}" fill="${M}"/>
    <clipPath id="roc"><path d="${SHIELD}"/></clipPath>
    <rect x="80" y="40" width="340" height="92" fill="${S}" clip-path="url(#roc)"/>
    <text x="250" y="110" ${SERIF} font-size="62" fill="${M}" text-anchor="middle" letter-spacing="16">ROMA</text>
    <path d="M214,206 C214,150 292,128 358,160 C336,164 312,172 300,200 Z" fill="${G}" stroke="${SD}" stroke-width="4"/>
    <path d="M232,196 C250,164 300,152 340,162 M250,198 C266,176 298,168 322,172" fill="none" stroke="#A8861F" stroke-width="4"/>
    <path d="M194,300 C190,228 226,194 268,194 C314,194 338,234 336,300 Z" fill="${S}" stroke="${SD}" stroke-width="5"/>
    <path d="M198,232 C200,232 252,232 254,232 L254,292 H198 Z" fill="#2A2A2E" stroke="${SD}" stroke-width="4"/>
    ${grille}
    <path d="M164,296 H352 L376,326 H146 Z" fill="${S}" stroke="${SD}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M280,206 C300,230 306,262 304,296" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity="0.6"/>
    <text x="250" y="378" ${SERIF} font-size="22" fill="${S}" text-anchor="middle" letter-spacing="3">MDCCCLXXI</text>`;
  } },

  // Marseille Corsairs: a corsair's skull in a red bandana on the blue cross of Marseille's arms.
  'marseille_corsairs.png': { colors: ['#005087', '#ED2024'],
    about: "The blue cross on white is Marseille's coat of arms. On it is a corsair's skull in a red bandana, for the privateers of the Mediterranean, the sea Marseille has faced as a port since its founding by Greek sailors around 600 BC.",
    svg: () => {
    const B = '#005087', R = '#ED2024', K = '#111', G = '#D4AF37';
    return `<path d="${SHIELD}" fill="${B}" ${shieldAt(1.06)}/><path d="${SHIELD}" fill="#fff"/>
    <clipPath id="mac"><path d="${SHIELD}"/></clipPath>
    <g clip-path="url(#mac)"><rect x="80" y="40" width="340" height="92" fill="${B}"/><rect x="222" y="130" width="56" height="340" fill="${B}"/><rect x="80" y="234" width="340" height="56" fill="${B}"/></g>
    <rect x="90" y="132" width="320" height="6" fill="${R}"/>
    <text x="250" y="104" ${SERIF} font-size="40" fill="#fff" text-anchor="middle" letter-spacing="5">MARSEILLE</text>
    <circle cx="250" cy="262" r="80" fill="#fff" stroke="${B}" stroke-width="8"/>
    <circle cx="250" cy="254" r="50" fill="#fff" stroke="${K}" stroke-width="6"/>
    <rect x="224" y="284" width="52" height="34" rx="8" fill="#fff" stroke="${K}" stroke-width="6"/>
    <rect x="216" y="270" width="68" height="20" fill="#fff"/>
    <ellipse cx="230" cy="260" rx="14" ry="16" fill="${K}"/><ellipse cx="270" cy="260" rx="14" ry="16" fill="${K}"/>
    <path d="M250,276 L242,292 H258 Z" fill="${K}"/>
    <path d="M238,302 V318 M250,302 V318 M262,302 V318" stroke="${K}" stroke-width="4"/>
    <path d="M198,252 C198,204 302,204 302,252 C280,240 220,240 198,252 Z" fill="${R}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="236" cy="226" r="4" fill="#fff"/><circle cx="262" cy="220" r="4" fill="#fff"/><circle cx="282" cy="232" r="4" fill="#fff"/>
    <path d="M300,240 L330,226 L322,248 Z M300,244 L326,262 L304,262 Z" fill="${R}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="200" cy="282" r="8" fill="none" stroke="${G}" stroke-width="4"/>
    <rect x="198" y="390" width="104" height="34" rx="6" fill="${B}"/>
    <text x="250" y="417" ${SANS} font-size="26" fill="#fff" text-anchor="middle" letter-spacing="4">1871</text>`;
  } },

  // ---------- Africa: a patterned ring from the city's own craft, the name on a ribbon ----------
  // Cape Town Penguins: an African penguin under Table Mountain, in an Ndebele-painted ring.
  'cape_town_penguins.png': { colors: ['#EE9C21', '#111111'],
    about: "An African penguin standing before the flat top of Table Mountain. The colony at Boulders Beach, just outside Cape Town, is one of the few places in the world where these penguins nest on the mainland. The ring is painted in the bold, black-outlined geometry of Ndebele house painting.",
    svg: () => {
    const O = '#EE9C21', K = '#111', C = '#FFF6E5', SKY = '#8EC9E8';
    return afroBadge('ndebele', [O, '#1F6FB2', '#2E9A4E', '#D7263D', '#fff'], O, K, 'CAPE TOWN', 'PENGUINS', `
    <clipPath id="ctc"><circle cx="250" cy="250" r="170"/></clipPath>
    <g clip-path="url(#ctc)"><rect x="60" y="60" width="380" height="220" fill="${SKY}"/>
      <path d="M60,250 L120,214 L150,170 H330 L356,200 L440,240 V300 H60 Z" fill="#5B6B78"/>
      <rect x="60" y="296" width="380" height="160" fill="#E9D7B0"/></g>
    <path d="M250,146 C214,146 200,186 200,236 C200,300 210,360 250,378 C290,360 300,300 300,236 C300,186 286,146 250,146 Z" fill="${K}"/>
    <path d="M250,200 C226,200 220,236 220,270 C220,320 230,352 250,362 C270,352 280,320 280,270 C280,236 274,200 250,200 Z" fill="#fff"/>
    <path d="M222,262 C232,272 268,272 278,262" fill="none" stroke="${K}" stroke-width="8"/>
    <path d="M226,176 C236,190 264,190 274,176" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
    <circle cx="238" cy="172" r="4" fill="#fff"/><circle cx="262" cy="172" r="4" fill="#fff"/>
    <path d="M240,186 L250,204 L260,186 Z" fill="${K}"/><path d="M243,190 L257,190" stroke="#E79B9B" stroke-width="3"/>
    <path d="M204,240 C186,270 184,306 196,330 C206,300 212,270 212,250 Z M296,240 C314,270 316,306 304,330 C294,300 288,270 288,250 Z" fill="${K}"/>
    <path d="M230,376 L218,386 H246 Z M270,376 L282,386 H254 Z" fill="${O}"/>`);
  } },

  // Accra Black Stars: the black star on Ghana's red, gold and green, in a ring of kente cloth.
  'accra_black_stars.png': { colors: ['#111111', '#FCD116'],
    about: "The black star at the center of Ghana's flag stands for African freedom; Ghana was the first colony in sub-Saharan Africa to win its independence. It sits on the flag's red, gold and green, ringed by kente, the woven cloth of the Ashanti and Ewe peoples.",
    svg: () => {
    const K = '#111', Y = '#FCD116', R = '#CE1126', GN = '#006B3F';
    return afroBadge('kente', [Y, GN, R, Y], Y, K, 'ACCRA', 'BLACK STARS', `
    <clipPath id="acc"><circle cx="250" cy="250" r="170"/></clipPath>
    <g clip-path="url(#acc)"><rect x="60" y="60" width="380" height="140" fill="${R}"/><rect x="60" y="200" width="380" height="100" fill="${Y}"/><rect x="60" y="300" width="380" height="160" fill="${GN}"/></g>
    ${star(250, 252, 96, K)}`);
  } },

  // Lagos Lions: a lion's head in a ring of adire, the indigo-dyed cloth of the Yoruba.
  'lagos_lions.png': { colors: ['#233F94', '#D8C18D'],
    about: "A lion's head in Lagos blue and tan. The lion stands for strength across Africa and names some of its best-known national teams, like Cameroon's Indomitable Lions and Senegal's Lions of Teranga. The ring is adire, the indigo resist-dyed cloth of the Yoruba of southwestern Nigeria.",
    svg: () => {
    const B = '#233F94', T = '#D8C18D', M = '#A9772E', F = '#E2B66A', K = '#1a1a1a';
    let mane = '';
    for (let i = 0; i < 18; i++) { const a = i * 20 * Math.PI / 180; mane += `${(250 + 104 * Math.cos(a)).toFixed(1)},${(256 + 104 * Math.sin(a)).toFixed(1)} `; const a2 = (i * 20 + 10) * Math.PI / 180; mane += `${(250 + 78 * Math.cos(a2)).toFixed(1)},${(256 + 78 * Math.sin(a2)).toFixed(1)} `; }
    return afroBadge('adire', ['#1E2F6E', '#fff'], T, B, 'LAGOS', 'LIONS', `
    <circle cx="250" cy="250" r="170" fill="#FBF6EA"/>
    <g transform="translate(0 -6)"><polygon points="${mane}" fill="${M}"/><circle cx="250" cy="256" r="84" fill="${M}"/>
    <circle cx="200" cy="194" r="16" fill="${F}"/><circle cx="300" cy="194" r="16" fill="${F}"/>
    <path d="M250,192 C206,192 190,230 194,266 C198,304 224,330 250,332 C276,330 302,304 306,266 C310,230 294,192 250,192 Z" fill="${F}"/>
    <path d="M222,240 L238,246 M278,240 L262,246" stroke="${K}" stroke-width="6" stroke-linecap="round"/>
    <path d="M232,264 C240,258 260,258 268,264 L250,286 Z" fill="${K}"/>
    <ellipse cx="250" cy="298" rx="30" ry="18" fill="#F4D9A3"/>
    <path d="M250,286 V300 M250,300 C242,308 232,306 228,300 M250,300 C258,308 268,306 272,300" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/></g>`);
  } },

  // Nairobi Runners: a Maasai shield and crossed spears, as on Kenya's flag, in a ring of Maasai beadwork.
  'nairobi_runners.png': { colors: ['#111111', '#F37A03'],
    about: "Kenya's distance runners are the best in the world, and the crest takes its shape from the country's flag: a Maasai shield over two crossed spears. The ring is Maasai beadwork, rows of red, white, blue and orange beads.",
    svg: () => {
    const K = '#111', O = '#F37A03', R = '#BB0000', W = '#fff';
    return afroBadge('beads', [R, W, '#1F5FBF', O, '#2E9A4E'], O, K, 'NAIROBI', 'RUNNERS', `
    <circle cx="250" cy="250" r="170" fill="#FFF6E5"/>
    <g stroke="${K}" stroke-width="8" stroke-linecap="round"><path d="M164,132 L336,368"/><path d="M336,132 L164,368"/></g>
    <path d="M164,132 L152,108 L180,122 Z M336,132 L348,108 L320,122 Z" fill="${K}"/>
    <path d="M250,110 C300,150 312,210 312,250 C312,290 300,350 250,390 C200,350 188,290 188,250 C188,210 200,150 250,110 Z" fill="${R}" stroke="${K}" stroke-width="8"/>
    <path d="M250,128 C286,164 294,214 294,250 C294,286 286,336 250,372 C214,336 206,286 206,250 C206,214 214,164 250,128 Z" fill="${K}"/>
    <path d="M250,150 C270,180 276,216 276,250 C276,284 270,320 250,350 C230,320 224,284 224,250 C224,216 230,180 250,150 Z" fill="${O}"/>
    <path d="M234,200 C242,208 258,208 266,200 M234,300 C242,292 258,292 266,300" fill="none" stroke="${W}" stroke-width="6"/>
    <ellipse cx="250" cy="250" rx="14" ry="22" fill="${W}"/>`);
  } },

  // Johannesburg Goldminers: crossed pickaxes over a gold nugget, in an Ndebele-painted ring.
  'johannesburg_goldminers.png': { colors: ['#FFD700', '#9B0101'],
    about: "Johannesburg grew out of the Witwatersrand gold rush and is still called eGoli, the place of gold. Crossed miners' pickaxes stand over a gold nugget, ringed by the bold geometry of Ndebele house painting from the country around the city.",
    svg: () => {
    const G = '#FFD700', M = '#9B0101', GD = '#C9A227', WD = '#6B3E1F', S = '#B8BEC4';
    const pick = flip => `<g transform="${flip ? 'translate(500 0) scale(-1 1)' : ''}"><path d="M176,346 L320,190" stroke="${WD}" stroke-width="16" stroke-linecap="round"/>
      <path d="M268,150 C300,160 336,192 350,228 L334,236 C320,206 296,184 264,170 Z" fill="${S}" stroke="#555" stroke-width="3"/></g>`;
    return afroBadge('ndebele', [G, '#1F6FB2', M, '#2E9A4E', '#fff'], G, M, 'JOHANNESBURG', 'GOLDMINERS', `
    <circle cx="250" cy="250" r="170" fill="${M}"/>
    ${pick(false)}${pick(true)}
    <path d="M206,326 L224,286 L262,274 L298,294 L306,330 L276,354 L228,352 Z" fill="${G}" stroke="${GD}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M228,296 L248,308 L262,286 M248,308 L246,342 M276,316 L298,326" fill="none" stroke="${GD}" stroke-width="4"/>
    <path d="M232,298 L242,292" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`);
  } },

  // ---------- Arabia: a round Gulf-club badge, Arabic name above and English below, the emblem in an eight-pointed star ----------
  // Doha Pearls: a pearl in an open oyster.
  'doha_pearls.png': { colors: ['#1E1E9E', '#FFFFFF'],
    about: "Before oil, Qatar lived from the sea: pearl divers worked the waters off Doha for centuries. A pearl sits in an open oyster inside an eight-pointed star, with the city's name in Arabic above and English below, as on the badges of Gulf football clubs.",
    svg: () => {
    const B = '#1E1E9E', SH = '#C9CDD8', SD = '#7C8396';
    return gulfBadge(B, '#C9A227', 'الدوحة', 'DOHA PEARLS', '#EEF1FA', `
    <path d="M160,262 C160,202 200,168 250,168 C300,168 340,202 340,262 Z" fill="${SH}" stroke="${SD}" stroke-width="6"/>
    <path d="M184,258 C190,218 212,192 250,188 M316,258 C310,218 288,192 250,188 M220,258 C222,228 234,206 250,198 M280,258 C278,228 266,206 250,198 M250,188 V258" fill="none" stroke="${SD}" stroke-width="4"/>
    <path d="M154,268 C170,322 210,342 250,342 C290,342 330,322 346,268 Z" fill="${SH}" stroke="${SD}" stroke-width="6"/>
    <path d="M176,274 C196,310 224,324 250,324 C276,324 304,310 324,274 Z" fill="#F0E6EE"/>
    <circle cx="250" cy="288" r="28" fill="#fff" stroke="${SD}" stroke-width="3"/><circle cx="240" cy="278" r="8" fill="#F4F4FF"/>`);
  } },

  // Abu Dhabi Oryx: the Arabian oryx in profile.
  'abu_dhabi_oryx.png': { colors: ['#32939C', '#FFC001'],
    about: "The Arabian oryx, the white desert antelope of the Arabian Peninsula, is the national animal of the United Arab Emirates. Hunted out of the wild by the 1970s, it was bred back in Abu Dhabi and returned to the desert.",
    svg: () => {
    const T = '#32939C', K = '#1a1a1a', W = '#F7F3EA';
    return gulfBadge(T, '#FFC001', 'أبوظبي', 'ABU DHABI ORYX', '#E9F4F4', `
    <g transform="translate(250 262) scale(0.82) translate(-262 -250)">
    <path d="M80,360 C160,330 220,350 260,342 C320,330 380,342 440,360 V460 H80 Z" fill="#E3C27A"/>
    <path d="M258,196 L352,104 M274,200 L370,116" stroke="${K}" stroke-width="10" stroke-linecap="round"/>
    <path d="M178,282 C172,270 176,256 190,246 L250,196 C266,184 288,188 296,204 L304,236 C312,270 318,320 324,376 H240 C242,346 248,320 252,300 C236,302 210,300 190,296 C182,294 180,288 178,282 Z" fill="${W}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M290,204 L326,196 L304,222 Z" fill="${W}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M254,202 L222,262 L238,270 L270,208 Z" fill="${K}"/>
    <path d="M179,281 C186,268 200,262 214,266 L206,292 C196,294 186,292 179,281 Z" fill="${K}"/>
    <circle cx="242" cy="230" r="5" fill="#fff"/></g>`);
  } },

  // Cairo Pharaohs: a pharaoh's striped nemes headdress and false beard.
  'cairo_pharohs.png': { colors: ['#F37A03', '#1F3A8A'],
    about: "The striped nemes headdress and braided beard of the pharaohs, as on Tutankhamun's gold mask in Cairo's Egyptian Museum; the pyramids of Giza stand at the city's western edge. The badge is round with the name in Arabic and English, like those of Cairo's great football clubs.",
    svg: () => {
    const B = '#1F3A8A', G = '#E8B03A', SK = '#C98A4B', K = '#1a1a1a';
    let stripes = '';
    for (let i = 0; i < 9; i++) stripes += `<path d="M${150 + i * 25},170 L${120 + i * 32.5},380" stroke="${B}" stroke-width="10"/>`;
    const nemes = 'M250,104 C300,104 330,130 338,178 L372,372 H128 L162,178 C170,130 200,104 250,104 Z';
    return gulfBadge(B, '#F37A03', 'القاهرة', 'CAIRO PHARAOHS', '#FFF6E5', `
    <g transform="translate(250 252) scale(0.78) translate(-250 -244)">
    <clipPath id="cpc"><path d="${nemes}"/></clipPath>
    <path d="${nemes}" fill="${G}"/><g clip-path="url(#cpc)">${stripes}</g><path d="${nemes}" fill="none" stroke="${K}" stroke-width="5"/>
    <path d="M196,170 H304 V280 C304,318 280,338 250,338 C220,338 196,318 196,280 Z" fill="${SK}" stroke="${K}" stroke-width="5"/>
    <rect x="190" y="160" width="120" height="18" fill="${G}" stroke="${K}" stroke-width="4"/>
    <path d="M244,160 C240,140 246,128 256,126 C262,136 258,150 256,160 Z" fill="${G}" stroke="${K}" stroke-width="3"/>
    <path d="M212,220 H238 M262,220 H288" stroke="${K}" stroke-width="7" stroke-linecap="round"/>
    <path d="M206,226 C214,232 232,232 240,226 M260,226 C268,232 286,232 294,226" fill="none" stroke="${B}" stroke-width="4"/>
    <path d="M250,234 L242,276 H258 Z" fill="#B07438"/><path d="M234,298 H266" stroke="${K}" stroke-width="5" stroke-linecap="round"/>
    <path d="M238,336 H262 L258,384 H242 Z" fill="${G}" stroke="${K}" stroke-width="4"/>
    <path d="M240,350 H260 M240,364 H260" stroke="${B}" stroke-width="4"/></g>`);
  } },

  // Dubai Falcons: a falcon's head in profile, the bird of Emirati falconry.
  'dubai_falcons.png': { colors: ['#D8C18D', '#233F94'],
    about: "Falconry is one of the oldest traditions of the Arabian desert, and the falcon is the national bird of the United Arab Emirates. A falcon's head in profile, in sand and navy.",
    svg: () => {
    const N = '#233F94', K = '#1a1a1a', Y = '#F2C200';
    return gulfBadge(N, '#D8C18D', 'دبي', 'DUBAI FALCONS', '#FBF6EA', `
    <g transform="translate(250 258) scale(0.86) translate(-240 -250)">
    <path d="M330,180 C300,130 230,120 190,150 C162,170 152,200 156,222 L124,240 L160,244 C176,262 196,270 214,274 C200,310 196,350 204,380 H352 C356,310 350,240 330,180 Z" fill="${N}"/>
    <path d="M214,274 C236,262 256,262 270,276 C262,320 262,350 266,380 H204 C196,350 200,310 214,274 Z" fill="#E9E2CF"/>
    <path d="M226,300 L240,304 M222,330 L238,334 M228,358 L242,362 M248,320 L260,322 M246,348 L258,350" stroke="${N}" stroke-width="5" stroke-linecap="round"/>
    <path d="M232,176 C244,196 246,220 236,244 C226,226 212,214 196,210 Z" fill="${K}" opacity="0.85"/>
    <path d="M156,222 L124,240 L160,244 C152,236 152,228 156,222 Z" fill="${Y}" stroke="${K}" stroke-width="3"/>
    <path d="M124,240 L132,252 L146,246" fill="${K}"/>
    <circle cx="214" cy="190" r="16" fill="${Y}" stroke="${K}" stroke-width="4"/><circle cx="216" cy="190" r="8" fill="${K}"/><circle cx="219" cy="187" r="3" fill="#fff"/></g>`);
  } },

  // Riyadh Stallions: an Arabian horse's head beside a date palm.
  'riyadh_stallions.png': { colors: ['#111111', '#D8C18D'],
    about: "The Arabian horse was bred in the deserts of the Arabian Peninsula and is famous for its dished face and arched neck. A stallion's head stands beside the date palm from Saudi Arabia's national emblem.",
    svg: () => {
    const K = '#111', T = '#D8C18D', GN = '#2E7D4F';
    const fronds = [-70, -40, -12, 12, 40, 70].map(a => `<path d="M250,150 C${250 + Math.sin(a * Math.PI / 180) * 50},${150 - Math.cos(a * Math.PI / 180) * 40} ${250 + Math.sin(a * Math.PI / 180) * 90},${150 - Math.cos(a * Math.PI / 180) * 20} ${250 + Math.sin(a * Math.PI / 180) * 100},${150 + 24}" fill="none" stroke="${GN}" stroke-width="12" stroke-linecap="round"/>`).join('');
    return gulfBadge(K, '#C9A227', 'الرياض', 'RIYADH STALLIONS', '#F3EAD3', `
    <g transform="translate(250 256) scale(0.8) translate(-256 -270)">
    <g transform="translate(336 214) scale(0.7) translate(-250 -150)"><rect x="244" y="150" width="12" height="190" fill="#7A5A3A"/>${fronds}</g>
    <g transform="translate(-10 20)">
    <path d="M262,176 L268,150 L280,184 C310,200 332,236 340,280 C346,320 346,360 344,384 H232 C238,350 246,320 250,296 C238,300 222,306 208,308 C192,312 178,308 172,298 C166,286 168,272 176,262 C190,240 206,218 222,200 C232,188 246,180 262,176 Z" fill="${K}"/>
    <path d="M248,184 L250,156 L264,180 Z" fill="${K}"/>
    <path d="M276,190 C296,204 312,224 324,248 M284,196 C300,214 316,236 330,268 M292,206 C308,228 322,256 336,292" fill="none" stroke="${T}" stroke-width="4" stroke-linecap="round" opacity="0.7"/>
    <circle cx="230" cy="214" r="6" fill="${T}"/><ellipse cx="184" cy="284" rx="5" ry="7" fill="${T}"/>
    <path d="M176,300 C186,304 196,302 204,298" stroke="${T}" stroke-width="3" fill="none"/></g></g>`);
  } },

  // ---------- Southeast and South Asia: each badge takes a shape from local craft ----------
  // Singapore Merlions: the Merlion, framed as a Peranakan tile.
  'singapore_merlions.png': { colors: ['#560F73', '#111111'],
    about: "The Merlion, half lion and half fish, is Singapore's emblem: the lion for Singapura, the lion city, and the fish for its beginnings as a fishing village. The frame is a Peranakan tile, like the bright glazed tiles on the shophouses of Singapore's Straits Chinese families.",
    svg: () => {
    const P = '#560F73', K = '#111', C = '#FFF8EC', TL = '#2E9C9A', PK = '#E86F8C', Y = '#F2C200', GN = '#5BAA5B';
    const corner = (x, y, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})">${[0, 30, 60, 90].map(a => `<ellipse cx="0" cy="-40" rx="13" ry="34" fill="${PK}" stroke="${K}" stroke-width="2" transform="rotate(${a + 90} 0 0)"/>`).join('')}<circle r="22" fill="${Y}" stroke="${K}" stroke-width="2"/></g>`;
    let mane = '';
    for (let i = 0; i < 16; i++) { const a = i * 22.5 * Math.PI / 180, r = i % 2 ? 46 : 62; mane += `${(212 + r * Math.cos(a)).toFixed(1)},${(220 + r * Math.sin(a)).toFixed(1)} `; }
    return `<rect x="40" y="40" width="420" height="420" rx="26" fill="${P}"/>
    <rect x="58" y="58" width="384" height="384" rx="14" fill="${TL}"/>
    <rect x="74" y="74" width="352" height="352" rx="8" fill="${C}" stroke="${K}" stroke-width="3"/>
    <clipPath id="sgc"><rect x="74" y="74" width="352" height="352" rx="8"/></clipPath>
    <g clip-path="url(#sgc)">${corner(74, 74, 90)}${corner(426, 74, 180)}${corner(426, 426, 270)}${corner(74, 426, 0)}</g>
    <path d="M120,92 H380" stroke="${GN}" stroke-width="3"/><path d="M120,408 H380" stroke="${GN}" stroke-width="3"/>
    <text x="250" y="126" ${SERIF} font-size="34" fill="${P}" text-anchor="middle" letter-spacing="5">SINGAPORE</text>
    <path d="M202,262 C200,330 246,362 296,350 C326,342 342,322 346,296" fill="none" stroke="${K}" stroke-width="62" stroke-linecap="round"/>
    <path d="M202,262 C200,330 246,362 296,350 C326,342 342,322 346,296" fill="none" stroke="#F1F1EC" stroke-width="54" stroke-linecap="round"/>
    <path d="M202,280 C204,326 246,350 292,340 C318,334 332,316 336,300" fill="none" stroke="#B9C6CF" stroke-width="22" stroke-dasharray="3 12" stroke-linecap="round"/>
    <path d="M342,286 L360,236 L370,282 L402,254 L376,300 Z" fill="#F1F1EC" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    ${Array.from({ length: 12 }, (_, i) => { const t = i * 30 * Math.PI / 180; return `<circle cx="${(212 + 42 * Math.cos(t)).toFixed(1)}" cy="${(220 + 42 * Math.sin(t)).toFixed(1)}" r="18" fill="#E6E2D6" stroke="${K}" stroke-width="4"/>`; }).join('')}<circle cx="212" cy="220" r="44" fill="#E6E2D6"/>
    <circle cx="212" cy="220" r="32" fill="#FAFAF6" stroke="${K}" stroke-width="4"/>
    <circle cx="200" cy="212" r="4.5" fill="${K}"/><path d="M180,228 C188,240 202,240 210,232" fill="${K}"/>
    <path d="M182,230 C150,214 132,186 136,156" fill="none" stroke="#5DB7E6" stroke-width="9" stroke-linecap="round" stroke-dasharray="16 9"/>
    <text x="250" y="398" ${SANS} font-size="20" fill="${P}" text-anchor="middle" letter-spacing="6">MERLIONS · 1871</text>`;
  } },

  // Mumbai Monsoon: monsoon rain over the Gateway of India, on a cricket-club shield.
  'mumbai_monsoon.png': { colors: ['#008253', '#FFFFFF'],
    about: "Mumbai's year turns on the monsoon, which arrives every June with gales and huge seas that break over the city's sea walls. A monsoon wave curls over the Gateway of India by the harbour, with wind and lightning behind it, inside a shield in the style of Indian cricket clubs, with the city's name in Marathi, मुंबई.",
    svg: () => {
    const GN = '#008253', G = '#D4AF37', K = '#1a1a1a', ST = '#E9D8B4', SEA = '#2B6CB0';
    const shield = 'M70,70 L150,54 L250,40 L350,54 L430,70 L420,250 C410,350 340,420 250,462 C160,420 90,350 80,250 Z';
    return `<path d="${shield}" fill="${G}" transform="translate(250 251) scale(1.07) translate(-250 -251)"/>
    <path d="${shield}" fill="${GN}"/>
    <clipPath id="mmc"><path d="${shield}"/></clipPath>
    <text x="250" y="104" ${SERIF} font-size="44" fill="${G}" text-anchor="middle" letter-spacing="10">MUMBAI</text>
    <text x="250" y="138" font-family="FreeSans, FreeSerif, sans-serif" font-size="26" fill="#fff" text-anchor="middle">मुंबई</text>
    <g clip-path="url(#mmc)">
      <path d="M60,372 C70,280 130,190 222,168 C262,158 300,170 316,196 C286,184 254,190 236,214 C220,236 226,262 248,272 C214,272 190,292 186,330 L184,372 Z" fill="${SEA}"/>
      <path d="M100,372 C110,300 150,230 214,206 C190,226 180,260 190,290 C168,300 156,330 156,372 Z" fill="#4C8FD6"/>
      <path d="M222,168 C262,158 300,170 316,196 C300,190 286,190 272,196 C290,198 300,206 306,218 C284,206 256,208 240,222" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
      <circle cx="300" cy="214" r="5" fill="#fff"/><circle cx="318" cy="226" r="4" fill="#fff"/><circle cx="284" cy="232" r="3.5" fill="#fff"/>
      <path d="M330,160 C360,154 384,160 404,172 M338,182 C366,178 388,186 406,198 M344,204 C368,202 386,208 400,218" fill="none" stroke="#CFE6F7" stroke-width="5" stroke-linecap="round"/>
      <path d="M372,128 L344,186 L364,186 L342,234 L392,168 L370,168 L390,128 Z" fill="${G}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>
      <rect x="80" y="352" width="340" height="120" fill="${SEA}"/>
      <path d="M90,360 Q110,350 130,360 T170,360 T210,360 T250,360 T290,360 T330,360 T370,360 T410,360" fill="none" stroke="#fff" stroke-width="4"/>
    </g>
    <path d="M178,350 V262 H322 V350 H276 V306 C276,286 264,276 250,276 C236,276 224,286 224,306 V350 Z" fill="${ST}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <rect x="172" y="250" width="156" height="14" fill="${ST}" stroke="${K}" stroke-width="4"/>
    ${[184, 216, 284, 316].map(x => `<rect x="${x - 8}" y="222" width="16" height="30" fill="${ST}" stroke="${K}" stroke-width="3"/><path d="M${x - 9},224 C${x - 9},208 ${x + 9},208 ${x + 9},224 Z" fill="${ST}" stroke="${K}" stroke-width="3"/>`).join('')}
    <path d="M190,280 v54 M310,280 v54" stroke="${K}" stroke-width="3"/>
    <path d="M128,392 Q250,420 372,392 L364,430 Q250,456 136,430 Z" fill="${G}" stroke="${K}" stroke-width="3"/>
    <text x="250" y="427" ${SANS} font-size="18" fill="${GN}" text-anchor="middle" letter-spacing="3">MONSOON · 1871</text>`;
  } },

  // Jakarta Komodos: a Komodo dragon inside a gunungan, the mountain figure of the wayang shadow play.
  'jakarta_komodos.png': { colors: ['#1D556C', '#FFC001'],
    about: "The Komodo dragon, the largest lizard on earth, lives only on a few islands of Indonesia. The badge takes the shape of the gunungan, the mountain-shaped figure that opens and closes a Javanese wayang shadow play, edged with kawung, one of the oldest batik patterns.",
    svg: () => {
    const T = '#1D556C', G = '#FFC001', K = '#1a1a1a', BR = '#7A6A4F', BD = '#5B4E3A';
    const gun = 'M250,30 C320,110 420,230 420,350 C420,420 360,446 250,446 C140,446 80,420 80,350 C80,230 180,110 250,30 Z';
    let kawung = '';
    const pts = [];
    for (let t = 0; t <= 1.0001; t += 1 / 26) pts.push(t);
    const along = t => { const a = Math.PI * (1.08 + 0.84 * t); return null; };
    for (let i = 0; i < 22; i++) {
      const a = Math.PI * (0.62 + i * 1.76 / 21), x = 250 + 150 * Math.cos(a) * 1.05, y = 280 + 190 * Math.sin(a) * -1;
      kawung += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">${[0, 90, 180, 270].map(r => `<ellipse cx="0" cy="-8" rx="5" ry="8" fill="${G}" transform="rotate(${r + 45})"/>`).join('')}<circle r="2.5" fill="${T}"/></g>`;
    }
    return `<path d="${gun}" fill="${G}" transform="translate(250 240) scale(1.07) translate(-250 -240)"/>
    <path d="${gun}" fill="${T}"/>
    <clipPath id="jkc"><path d="${gun}"/></clipPath>
    <g clip-path="url(#jkc)">${kawung}</g>
    <path d="M250,92 C300,150 360,240 360,320 H140 C140,240 200,150 250,92 Z" fill="#E7F0EF"/>
    <text x="250" y="190" ${SANS} font-size="18" fill="${T}" text-anchor="middle" letter-spacing="4">1871</text>
    <g transform="translate(250 278) scale(1.08) translate(-280 -318)">
    <path d="M140,300 C150,286 176,280 200,284 L250,288 C290,290 330,296 360,310 C390,324 410,320 424,302 C420,332 394,344 360,338 C330,332 300,328 270,328 L220,324 C200,324 180,322 160,318 C148,316 138,310 140,300 Z" fill="${BR}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    ${[['200,320', '190,348', '174,354'], ['224,322', '236,348', '252,352'], ['300,326', '290,352', '274,358'], ['322,328', '336,354', '352,356']].map(p => `<path d="M${p.join(' L')}" fill="none" stroke="${BR}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}
    <path d="M170,300 c6,-4 12,-4 18,0 M200,298 c6,-4 12,-4 18,0 M232,300 c6,-4 12,-4 18,0 M266,302 c6,-4 12,-4 18,0 M300,306 c6,-4 12,-4 18,0 M334,314 c6,-4 12,-4 18,0" fill="none" stroke="${BD}" stroke-width="3"/>
    <circle cx="160" cy="294" r="4" fill="${G}"/>
    <path d="M140,302 L118,300 M118,300 L110,294 M118,300 L110,306" stroke="#D64545" stroke-width="3" stroke-linecap="round"/></g>
    <path d="M140,330 H360 L372,350 H128 Z" fill="${G}"/>
    <rect x="150" y="350" width="200" height="56" fill="${G}"/>
    <text x="250" y="382" ${SERIF} font-size="28" fill="${T}" text-anchor="middle" letter-spacing="3">JAKARTA</text>
    <text x="250" y="400" ${SANS} font-size="14" fill="${T}" text-anchor="middle" letter-spacing="6">KOMODOS</text>`;
  } },

  // Bangkok Elephants: a white elephant, as on the flag of Siam, under the gable of a Thai temple.
  'bangkok_elephants.png': { colors: ['#233F94', '#E6E6E6'],
    about: "Elephants are Thailand's national animal, and a white elephant on red was the flag of Siam when the league was founded. The badge is shaped like the gable of a Thai temple, with chofa finials at its peaks, and carries the city's Thai name, Krung Thep.",
    svg: () => {
    const B = '#233F94', G = '#D4AF37', R = '#B3192C', W = '#F4F4F0', K = '#1a1a1a';
    const gable = 'M250,56 C228,100 160,176 88,226 L104,234 V430 Q104,452 126,452 H374 Q396,452 396,430 V234 L412,226 C340,176 272,100 250,56 Z';
    const chofa = (x, y, s) => `<path d="M${x},${y} c${-6 * s},-14 ${-2 * s},-30 ${10 * s},-34 c${-4 * s},8 ${-2 * s},16 ${4 * s},18" fill="none" stroke="${G}" stroke-width="7" stroke-linecap="round"/>`;
    return `<path d="${gable}" fill="${G}" transform="translate(250 254) scale(1.06) translate(-250 -254)"/>
    <path d="${gable}" fill="${B}"/>
    ${chofa(250, 56, 1)}${chofa(88, 226, -1)}${chofa(412, 226, 1)}
    <path d="M250,96 C236,124 192,170 150,200 H350 C308,170 264,124 250,96 Z" fill="${R}" stroke="${G}" stroke-width="4"/>
    <text x="250" y="186" font-family="Loma, sans-serif" font-weight="bold" font-size="24" fill="${G}" text-anchor="middle">กรุงเทพฯ</text>
    <path d="M120,214 H380" stroke="${G}" stroke-width="5"/>
    <ellipse cx="276" cy="306" rx="84" ry="54" fill="${W}"/>
    <rect x="214" y="330" width="28" height="56" rx="8" fill="${W}"/><rect x="248" y="334" width="28" height="52" rx="8" fill="${W}"/>
    <rect x="300" y="330" width="28" height="56" rx="8" fill="${W}"/><rect x="330" y="326" width="26" height="58" rx="8" fill="${W}"/>
    <path d="M356,296 C374,300 378,318 372,330" fill="none" stroke="${W}" stroke-width="6" stroke-linecap="round"/>
    <circle cx="196" cy="276" r="44" fill="${W}"/>
    <path d="M162,288 C146,316 152,350 132,366 C124,372 116,368 118,360" fill="none" stroke="${W}" stroke-width="22" stroke-linecap="round"/>
    <ellipse cx="220" cy="282" rx="26" ry="36" fill="#E3E3DE" stroke="#BDBDB6" stroke-width="3"/>
    <path d="M170,304 C160,316 150,320 140,318" fill="none" stroke="#FFF4D6" stroke-width="7" stroke-linecap="round"/>
    <circle cx="184" cy="266" r="4" fill="${K}"/>
    <path d="M250,256 H318 L326,300 H244 Z" fill="${R}" stroke="${G}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M254,268 H316 M252,288 H322" stroke="${G}" stroke-width="3"/>
    <rect x="104" y="392" width="292" height="44" fill="${G}"/>
    <text x="250" y="422" ${SERIF} font-size="24" fill="${B}" text-anchor="middle" letter-spacing="4">BANGKOK · 1871</text>`;
  } },

  // Manila Typhoons: a typhoon turning around a baseball, inside the eight-rayed sun of the Philippine flag.
  'manila_typhoons.png': { colors: ['#32939C', '#1E1E9E'],
    about: "Manila sits in the typhoon belt of the western Pacific, where storms come in each summer and autumn. A typhoon turns around a baseball inside the eight-rayed sun of the Philippine flag, whose rays stand for the first provinces to rise against Spanish rule.",
    svg: () => {
    const T = '#32939C', N = '#1E1E9E', G = '#FCD116', K = '#1a1a1a';
    let rays = '';
    for (let i = 0; i < 8; i++) for (const d of [-9, 0, 9]) {
      const a = (i * 45 - 90 + d) * Math.PI / 180, len = d ? 220 : 242, w = d ? 5 : 8;
      const p = (r, o) => `${(250 + r * Math.cos(a) + o * Math.cos(a + Math.PI / 2)).toFixed(1)},${(250 + r * Math.sin(a) + o * Math.sin(a + Math.PI / 2)).toFixed(1)}`;
      rays += `<polygon points="${p(150, -w * 1.6)} ${p(len, 0)} ${p(150, w * 1.6)}" fill="${G}" stroke="${K}" stroke-width="2"/>`;
    }
    const arm = rot => { const pts = []; for (let t = 0; t <= 1; t += 0.04) { const th = rot + t * 3.4, r = 46 + 52 * t; pts.push(`${(250 + r * Math.cos(th)).toFixed(1)},${(250 + r * Math.sin(th)).toFixed(1)}`); } return `<path d="M${pts.join(' L')}" fill="none" stroke="#fff" stroke-width="${16}" stroke-linecap="round"/>`; };
    return `${rays}
    <circle cx="250" cy="250" r="156" fill="${G}" stroke="${K}" stroke-width="3"/>
    <circle cx="250" cy="250" r="146" fill="${N}"/>
    <circle cx="250" cy="250" r="110" fill="${T}"/>
    ${ring('MANILA', 128, { size: 30, spacing: 10 })}${ring('TYPHOONS · 1871', 128, { size: 18, bottom: true, spacing: 4 })}
    ${arm(0)}${arm(Math.PI)}
    ${baseball(250, 250, 36, K)}`;
  } },

  // ---------- East Asia: KBO and CPBL-style marks, a mascot over a baseball with a bold English wordmark ----------
  // Busan Seagulls: Busan's city bird swooping over a baseball.
  'busan_seagulls.png': { colors: ['#FF6600', '#0B2D5B'],
    about: "The seagull is Busan's official city bird, and Busan Galmaegi (Busan Seagull) is the song the city's baseball fans have sung in the stands for decades. A gull swoops over a baseball under a script wordmark, in the style of Korean baseball marks, with the city's name in Hangul.",
    svg: () => {
    const O = '#FF6600', N = '#0B2D5B', GR = '#B9C2CC', K = '#1a1a1a';
    const KO = `font-family="WenQuanYi Zen Hei, sans-serif" font-weight="bold"`;
    return `${baseball(250, 230, 108, N)}
    ${ring('BUSAN', 126, { cy: 230, size: 44, fill: N, spacing: 12 }).replace('<text ', '<text stroke="#fff" stroke-width="8" paint-order="stroke" ')}
    <path d="M104,206 C150,140 214,152 250,208 C286,152 350,140 396,206 C356,190 316,200 282,240 L250,232 L218,240 C184,200 144,190 104,206 Z" fill="${GR}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M104,206 C120,186 136,176 152,172 L158,196 C140,196 120,200 104,206 Z M396,206 C380,186 364,176 348,172 L342,196 C360,196 380,200 396,206 Z" fill="${K}"/>
    <ellipse cx="250" cy="246" rx="30" ry="40" fill="#fff" stroke="${K}" stroke-width="5"/>
    <circle cx="250" cy="200" r="26" fill="#fff" stroke="${K}" stroke-width="5"/>
    <path d="M232,206 L204,216 L230,218 Z" fill="${O}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="246" cy="194" r="5" fill="${K}"/><path d="M236,186 L256,190" stroke="${K}" stroke-width="4" stroke-linecap="round"/>
    <path d="M238,284 L232,300 M262,284 L268,300" stroke="${O}" stroke-width="6" stroke-linecap="round"/>
    <text x="246" y="378" font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold" font-size="104" fill="${O}" text-anchor="middle" stroke="${N}" stroke-width="12" paint-order="stroke">Seagulls</text>
    <path d="M90,400 Q250,436 410,400" fill="none" stroke="${N}" stroke-width="20" stroke-linecap="round"/>
    <path d="M90,400 Q250,436 410,400" fill="none" stroke="${O}" stroke-width="10" stroke-linecap="round"/>
    <text x="250" y="456" ${KO} font-size="24" fill="${N}" text-anchor="middle" letter-spacing="4">부산 · 1871</text>`;
  } },

  // Shanghai Dragons: a Chinese dragon coiled around a baseball.
  'shanghai_dragons.png': { colors: ['#008CC1', '#BE1E2D'],
    about: "The long dragon of Chinese tradition brings rain, luck and power rather than fire, and dances through Shanghai's streets every New Year. It coils around a baseball under a bold wordmark, in the style of Asian baseball marks, with the city's name in Chinese.",
    svg: () => {
    const B = '#008CC1', R = '#BE1E2D', G = '#F2C200', K = '#1a1a1a', DB = '#0A4F7A';
    const ZH = `font-family="WenQuanYi Zen Hei, sans-serif" font-weight="bold"`;
    const body = 'M182,176 C262,110 372,150 366,240 C360,322 262,352 196,316 C150,290 150,236 196,226 C230,218 262,240 300,232';
    let spines = '';
    for (let t = 0; t < 1; t += 0.07) spines += '';
    return `${baseball(250, 250, 92, K)}
    <path d="${body}" fill="none" stroke="${K}" stroke-width="40" stroke-linecap="round"/>
    <path d="${body}" fill="none" stroke="${R}" stroke-width="32" stroke-linecap="round"/>
    <path d="${body}" fill="none" stroke="${G}" stroke-width="10" stroke-linecap="round" stroke-dasharray="10 8"/>
    <path d="M300,232 L346,214 L332,240 L352,252 Z" fill="${R}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M214,170 L232,132 L238,164 L262,140 L250,178 Z M196,206 L214,238 L222,208 L246,226 L228,190 Z" fill="${B}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M222,192 C206,148 166,136 132,148 L96,142 L114,164 L86,178 L122,184 L108,206 L146,202 C164,220 200,220 222,208 Z" fill="${R}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M114,164 L122,170 L128,162 L134,170 L140,162 M122,184 L128,178 L134,186 L140,178" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>
    <path d="M182,146 C186,118 206,100 232,98 M198,150 C208,128 228,118 250,122" fill="none" stroke="${G}" stroke-width="7" stroke-linecap="round"/>
    <path d="M100,160 C78,150 62,160 60,178 M110,200 C90,212 84,232 94,248" fill="none" stroke="${G}" stroke-width="5" stroke-linecap="round"/>
    <circle cx="164" cy="166" r="8" fill="${G}" stroke="${K}" stroke-width="3"/><circle cx="166" cy="166" r="3" fill="${K}"/>
    <text x="250" y="420" ${SANS} font-style="italic" font-size="80" fill="${B}" text-anchor="middle" stroke="${DB}" stroke-width="10" paint-order="stroke" letter-spacing="2">DRAGONS</text>
    <text x="250" y="96" ${SANS} font-size="34" fill="${DB}" text-anchor="middle" letter-spacing="10">SHANGHAI</text>
    <text x="250" y="462" ${ZH} font-size="28" fill="${R}" text-anchor="middle" letter-spacing="6">上海 · 1871</text>`;
  } },

  // Pyongyang Supreme Leaders: the Chollima, the winged horse of Korean legend, leaping over a baseball.
  'pyongyang_supreme_leaders.png': { colors: ['#560F73', '#FFEA01'],
    about: "The Chollima, a winged horse of Korean legend said to cover a thousand li in a day, stands on the city's most famous monument. Its head and wing fill a baseball under a heavy block wordmark, with the city's name in Hangul.",
    svg: () => {
    const P = '#560F73', Y = '#FFEA01', K = '#1a1a1a', R = '#C8102E';
    const KO = `font-family="WenQuanYi Zen Hei, sans-serif" font-weight="bold"`;
    return `${baseball(250, 250, 118, K)}
    <circle cx="250" cy="250" r="104" fill="${P}" stroke="${K}" stroke-width="6"/>
    <clipPath id="pyc"><circle cx="250" cy="250" r="101"/></clipPath>
    <g clip-path="url(#pyc)"><g transform="translate(250 262) scale(0.86) translate(-262 -262)">
    <path d="M262,176 L268,150 L280,184 C310,200 332,236 340,280 C346,320 346,360 344,384 H232 C238,350 246,320 250,296 C238,300 222,306 208,308 C192,312 178,308 172,298 C166,286 168,272 176,262 C190,240 206,218 222,200 C232,188 246,180 262,176 Z" fill="${Y}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M248,184 L250,156 L264,180 Z" fill="${Y}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M270,182 C296,196 316,222 330,256 C340,280 344,312 344,340" fill="none" stroke="${R}" stroke-width="12" stroke-linecap="round"/>
    <circle cx="230" cy="214" r="6" fill="${K}"/><ellipse cx="184" cy="284" rx="5" ry="7" fill="${K}"/>
    <path d="M176,300 C186,304 196,302 204,298" stroke="${K}" stroke-width="3" fill="none"/></g></g>
    <g transform="translate(250 262) scale(0.86) translate(-262 -262)">
    <path d="M272,206 C300,150 352,116 412,112 C388,130 374,146 368,162 C394,156 416,160 432,172 C402,174 382,182 370,194 C388,196 402,204 410,216 C376,214 340,222 314,240 Z" fill="${Y}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M300,152 L334,166 M318,140 L346,158 M342,170 L370,178 M340,192 L366,198" stroke="${K}" stroke-width="3" stroke-linecap="round"/>
    </g>
    ${star(250, 110, 22, R)}
    <text x="250" y="414" ${SANS} font-size="78" fill="${Y}" text-anchor="middle" stroke="${P}" stroke-width="14" paint-order="stroke" letter-spacing="2">LEADERS</text>
    <text x="250" y="446" ${SANS} font-size="22" fill="${P}" text-anchor="middle" letter-spacing="8">PYONGYANG</text>
    <text x="250" y="476" ${KO} font-size="22" fill="${P}" text-anchor="middle" letter-spacing="6">평양 · 1871</text>`;
  } },

  // ---------- Latin America: bold winter-league roundels, a mascot in the middle and Spanish or Portuguese lettering ----------
  // Buenos Aires Gauchos: a gaucho's hat and neckerchief on a baseball, before the Sun of May.
  'buenos_aires_gauchos.png': { colors: ['#791730', '#FFE300'],
    about: "The gaucho, the horseman of the Argentine pampas, is the country's folk hero. His flat-brimmed hat and neckerchief sit on a baseball with his boleadoras behind, before the Sun of May from Argentina's flag, in a roundel lettered in Spanish like those of Latin American winter-league clubs.",
    svg: () => {
    const M = '#791730', Y = '#FFE300', G = '#F2B705', K = '#1a1a1a', R = '#C8102E';
    let sun = '';
    for (let i = 0; i < 32; i++) {
      const a = i * 11.25 * Math.PI / 180, wavy = i % 2;
      const p = (r, o) => `${(250 + r * Math.cos(a) + o * Math.cos(a + Math.PI / 2)).toFixed(1)},${(262 + r * Math.sin(a) + o * Math.sin(a + Math.PI / 2)).toFixed(1)}`;
      sun += wavy ? `<path d="M${p(100, 0)} Q${p(118, 8)} ${p(130, 0)} T${p(152, 0)}" fill="none" stroke="${G}" stroke-width="5" stroke-linecap="round"/>` : `<polygon points="${p(100, -7)} ${p(158, 0)} ${p(100, 7)}" fill="${G}"/>`;
    }
    return `<circle cx="250" cy="250" r="240" fill="${Y}"/><circle cx="250" cy="250" r="230" fill="${M}"/>
    <circle cx="250" cy="250" r="166" fill="#FFF8E1" stroke="${Y}" stroke-width="8"/>
    ${ring('BUENOS AIRES', 190, { size: 38, spacing: 6, fill: Y })}${ring('GAUCHOS', 190, { size: 40, bottom: true, spacing: 12, fill: Y })}
    ${star(60, 250, 12, '#fff')}${star(440, 250, 12, '#fff')}
    <clipPath id="bac"><circle cx="250" cy="250" r="160"/></clipPath><g clip-path="url(#bac)">${sun}</g>
    <path d="M150,330 C176,300 214,320 222,350 M350,330 C324,300 286,320 278,350" fill="none" stroke="#7A5A3A" stroke-width="5"/>
    <circle cx="146" cy="336" r="13" fill="#7A5A3A" stroke="${K}" stroke-width="3"/><circle cx="354" cy="336" r="13" fill="#7A5A3A" stroke="${K}" stroke-width="3"/>
    ${baseball(250, 280, 78, K)}
    <path d="M214,350 C232,370 268,370 286,350 L276,384 L250,372 L224,384 Z" fill="${R}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <ellipse cx="250" cy="214" rx="122" ry="24" fill="${K}"/>
    <path d="M196,212 C198,176 214,160 250,160 C286,160 302,176 304,212 Z" fill="${K}"/>
    <path d="M198,200 C230,208 270,208 302,200" fill="none" stroke="${M}" stroke-width="8"/>`;
  } },

  // São Paulo Jaguares: a jaguar's head, the big cat of Brazil's forests.
  'são_paulo_jaguares.png': { colors: ['#B50514', '#111111'],
    about: "The jaguar, the onça-pintada, is the largest cat in the Americas and the king of Brazil's forests. Its spotted head fills a roundel lettered in Portuguese, in the São Paulo club's red and black.",
    svg: () => {
    const R = '#B50514', K = '#111', F = '#E8A33D', L = '#F6D9A0', W = '#fff';
    const ros = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${[20, 110, 200, 290].map(d => `<ellipse cx="${(9 * Math.cos(d * Math.PI / 180)).toFixed(1)}" cy="${(9 * Math.sin(d * Math.PI / 180)).toFixed(1)}" rx="5" ry="3.2" fill="${K}" transform="rotate(${d + 90} ${(9 * Math.cos(d * Math.PI / 180)).toFixed(1)} ${(9 * Math.sin(d * Math.PI / 180)).toFixed(1)})"/>`).join('')}<circle r="4" fill="#C97A28"/></g>`;
    return `<circle cx="250" cy="250" r="240" fill="${K}"/><circle cx="250" cy="250" r="230" fill="${R}"/>
    <circle cx="250" cy="250" r="166" fill="#FFF3E2" stroke="${K}" stroke-width="8"/>
    ${ring('SÃO PAULO', 190, { size: 42, spacing: 10 })}${ring('JAGUARES · 1871', 190, { size: 32, bottom: true, spacing: 6 })}
    ${star(60, 250, 12, K)}${star(440, 250, 12, K)}
    <circle cx="186" cy="178" r="22" fill="${F}" stroke="${K}" stroke-width="5"/><circle cx="186" cy="178" r="10" fill="${K}"/>
    <circle cx="314" cy="178" r="22" fill="${F}" stroke="${K}" stroke-width="5"/><circle cx="314" cy="178" r="10" fill="${K}"/>
    <path d="M250,160 C326,160 356,210 352,262 C348,318 304,362 250,368 C196,362 152,318 148,262 C144,210 174,160 250,160 Z" fill="${F}" stroke="${K}" stroke-width="6"/>
    <path d="M250,262 C226,262 200,282 200,312 C200,340 222,356 250,358 C278,356 300,340 300,312 C300,282 274,262 250,262 Z" fill="${L}"/>
    ${ros(196, 206)}${ros(250, 192)}${ros(304, 206)}${ros(178, 248, 0.9)}${ros(322, 248, 0.9)}${ros(222, 222, 0.7)}${ros(278, 222, 0.7)}${ros(182, 296, 0.8)}${ros(318, 296, 0.8)}
    <path d="M204,246 L236,254 L228,266 C218,266 208,258 204,246 Z M296,246 L264,254 L272,266 C282,266 292,258 296,246 Z" fill="#F2B233" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="226" cy="257" r="4" fill="${K}"/><circle cx="274" cy="257" r="4" fill="${K}"/>
    <path d="M232,286 H268 L250,306 Z" fill="${K}"/>
    <path d="M250,306 V318 M250,318 C240,330 222,330 214,320 M250,318 C260,330 278,330 286,320" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/>
    <path d="M226,326 L230,342 L236,328 M274,326 L270,342 L264,328" fill="${W}" stroke="${K}" stroke-width="2"/>
    ${[[214, 300], [206, 310], [218, 312], [286, 300], [294, 310], [282, 312]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5" fill="${K}"/>`).join('')}`;
  } },

  // Dallas Rangers: the star-in-a-circle badge of the Texas Rangers lawmen, with a script wordmark.
  'dallas_rangers.png': { colors: ['#005933', '#D8C18D'],
    about: "The Texas Rangers, the oldest state law-enforcement agency in North America, wore a five-pointed star cut into a silver circle, the cinco peso badge. It hangs above a script wordmark with a tail, in the style of classic American baseball marks.",
    svg: () => {
    const GN = '#005933', T = '#D8C18D', S = '#C8CDD2', SD = '#7C858C', K = '#1a1a1a';
    let rim = '';
    for (let i = 0; i < 36; i++) { const a = i * 10 * Math.PI / 180; rim += `<circle cx="${(250 + 104 * Math.cos(a)).toFixed(1)}" cy="${(196 + 104 * Math.sin(a)).toFixed(1)}" r="4" fill="${SD}"/>`; }
    return `<circle cx="250" cy="196" r="114" fill="${S}" stroke="${K}" stroke-width="6"/>${rim}
    <circle cx="250" cy="196" r="92" fill="${GN}" stroke="${K}" stroke-width="4"/>
    ${star(250, 200, 84, S).replace('/>', ` stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`)}
    ${star(250, 200, 60, '#E4E7EA')}
    ${ring('DALLAS', 128, { cy: 196, size: 40, fill: GN, spacing: 14 })}
    <text x="246" y="384" font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold" font-size="112" fill="${T}" text-anchor="middle" stroke="${GN}" stroke-width="14" paint-order="stroke">Rangers</text>
    <path d="M96,404 Q250,440 404,404" fill="none" stroke="${GN}" stroke-width="22" stroke-linecap="round"/>
    <path d="M96,404 Q250,440 404,404" fill="none" stroke="${T}" stroke-width="11" stroke-linecap="round"/>
    <text x="250" y="460" ${SANS} font-size="22" fill="${GN}" text-anchor="middle" letter-spacing="8">EST. 1871</text>`;
  } },

  // ---------- Mexico ----------
  // Torreón Algodoneros: an open cotton boll, for the cotton fields of the Comarca Lagunera.
  'torreón_algodoneros.png': { colors: ['#155918', '#FFC001'],
    about: "Torreón grew up as the capital of the Comarca Lagunera, Mexico's great cotton-growing country, and algodonero means cotton grower. An open cotton boll stands over a baseball, on a badge lettered in Spanish like those of the Mexican League.",
    svg: () => {
    const GN = '#155918', Y = '#FFC001', K = '#1a1a1a', LB = '#7A5A3A';
    const puff = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#C9C2B4" stroke-width="3"/>`;
    return latBadge(GN, Y, '#FFF8E1', 'TORREÓN', 'Algodoneros', `
    ${baseball(250, 290, 62, K)}
        <polygon points="186,232 214,236 222,210 240,232 250,206 260,232 278,210 286,236 314,232 296,252 204,252" fill="${LB}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>
    ${puff(250, 160, 34)}${puff(210, 184, 32)}${puff(290, 184, 32)}${puff(226, 212, 30)}${puff(274, 212, 30)}${puff(250, 196, 30)}
    <path d="M150,150 C164,126 192,124 204,142 C186,146 168,152 150,150 Z M350,150 C336,126 308,124 296,142 C314,146 332,152 350,150 Z" fill="#3F8F3A" stroke="${K}" stroke-width="2"/>`);
  } },

  // Hermosillo Naranjeros: a sliced Sonoran orange before the saguaros of the desert.
  'hermosillo_naranjeros.png': { colors: ['#008253', '#FFEA01'],
    about: "The orange groves irrigated out of the Sonoran Desert around Hermosillo gave the city's ballclub its name: naranjero means orange grower. A cut orange rises like a sun over the desert's saguaro cactus.",
    svg: () => {
    const GN = '#008253', Y = '#FFEA01', O = '#F7931E', K = '#1a1a1a', SG = '#2E7D4F';
    let seg = '';
    for (let i = 0; i < 10; i++) { const a = i * 36 * Math.PI / 180, b = (i + 1) * 36 * Math.PI / 180; seg += `<path d="M250,214 L${(250 + 66 * Math.cos(a + 0.06)).toFixed(1)},${(214 + 66 * Math.sin(a + 0.06)).toFixed(1)} A66,66 0 0 1 ${(250 + 66 * Math.cos(b - 0.06)).toFixed(1)},${(214 + 66 * Math.sin(b - 0.06)).toFixed(1)} Z" fill="#FDB347"/>`; }
    const cactus = (x, s) => `<g transform="translate(${x} 310) scale(${s})"><path d="M-10,0 V-90 C-10,-104 10,-104 10,-90 V0 Z M-10,-40 H-28 C-36,-40 -38,-48 -38,-56 V-74 C-38,-84 -24,-84 -24,-74 V-56 H-10 Z M10,-56 H28 V-80 C28,-90 42,-90 42,-80 V-58 C42,-48 38,-42 30,-42 H10 Z" fill="${SG}"/></g>`;
    return latBadge(GN, Y, '#FFF4D6', 'HERMOSILLO', 'Naranjeros', `
    <circle cx="250" cy="214" r="80" fill="${O}" stroke="${K}" stroke-width="4"/><circle cx="250" cy="214" r="70" fill="#FFF1D0"/>${seg}<circle cx="250" cy="214" r="8" fill="#FFF1D0"/>
    <path d="M80,300 C150,280 210,290 250,286 C300,282 360,280 420,300 V420 H80 Z" fill="#E4B977"/>
    ${cactus(140, 1.1)}${cactus(366, 0.9)}`, 'shield', 'plate');
  } },

  // Guadalajara Mariachis: a charro sombrero over a vihuela, for the city where mariachi was born.
  'guadalajara_mariachis.png': { colors: ['#1E1E9E', '#FFC001'],
    about: "Guadalajara and the state of Jalisco are the birthplace of mariachi, the music of violins, trumpets and guitars played in charro suits. A wide charro sombrero tops a vihuela, the mariachi's small round-backed guitar.",
    svg: () => {
    const N = '#1E1E9E', Y = '#FFC001', K = '#1a1a1a', WD = '#A0522D', SB = '#2B2B2B';
    return latBadge(N, Y, '#FFF8E1', 'GUADALAJARA', 'Mariachis', `
    <g transform="rotate(-28 250 270)">
    <rect x="242" y="140" width="16" height="96" fill="#5A3418"/>
    <rect x="236" y="120" width="28" height="26" rx="4" fill="#5A3418"/>
    <path d="M250,232 C206,232 192,262 204,290 C186,300 182,332 202,350 C222,368 278,368 298,350 C318,332 314,300 296,290 C308,262 294,232 250,232 Z" fill="${WD}" stroke="${K}" stroke-width="4"/>
    <circle cx="250" cy="300" r="16" fill="${K}"/><rect x="232" y="334" width="36" height="8" fill="${K}"/>
    <path d="M246,146 V334 M254,146 V334" stroke="#E8E0D0" stroke-width="1.5"/></g>
    <ellipse cx="250" cy="196" rx="138" ry="30" fill="${SB}" stroke="${Y}" stroke-width="5"/>
    <path d="M196,192 C196,136 220,110 250,110 C280,110 304,136 304,192 Z" fill="${SB}" stroke="${Y}" stroke-width="5"/>
    <path d="M200,176 C230,186 270,186 300,176" fill="none" stroke="${Y}" stroke-width="8"/>
    ${[150, 190, 230, 270, 310, 350].map(x => `<circle cx="${x}" cy="${200 + Math.abs(x - 250) / 12}" r="4" fill="${Y}"/>`).join('')}`, 'diamond', 'ribbon');
  } },

  // Mexico City Diablos Rojos: a grinning red devil.
  'mexico_city_diablos_rojos.png': { colors: ['#9B0101', '#111111'],
    about: "A red devil's head, horned and grinning, for the Diablos Rojos (Red Devils) of the capital, on a badge lettered in Spanish in the style of the Mexican League.",
    svg: () => {
    const R = '#9B0101', RL = '#D7261E', K = '#111', W = '#fff';
    return latBadge(K, RL, '#FFF1E6', 'CIUDAD DE MÉXICO', 'Diablos Rojos', `
    <path d="M186,168 C170,130 176,104 196,86 C196,118 206,140 220,154 Z M314,168 C330,130 324,104 304,86 C304,118 294,140 280,154 Z" fill="#F2E4C9" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M250,146 C308,146 336,186 334,232 C332,278 300,318 250,336 C200,318 168,278 166,232 C164,186 192,146 250,146 Z" fill="${RL}" stroke="${K}" stroke-width="6"/>
    <path d="M196,206 L238,222 L226,238 C210,238 198,226 196,206 Z M304,206 L262,222 L274,238 C290,238 302,226 304,206 Z" fill="#FFE14D" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="224" cy="228" r="5" fill="${K}"/><circle cx="276" cy="228" r="5" fill="${K}"/>
    <path d="M190,196 L240,214 M310,196 L260,214" stroke="${K}" stroke-width="8" stroke-linecap="round"/>
    <path d="M208,268 C232,292 268,292 292,268 C282,296 266,306 250,306 C234,306 218,296 208,268 Z" fill="${K}"/>
    <path d="M222,276 L230,288 L238,280 L246,292 L254,280 L262,292 L270,280 L278,288" fill="none" stroke="${W}" stroke-width="3"/>
    <path d="M236,312 L250,348 L264,312 Z" fill="${K}"/>`, 'free', 'arch');
  } },

  // Monterrey Sultanes: the Cerro de la Silla under a sultan's crown, for the Sultana del Norte.
  'monterrey_sultanes.png': { colors: ['#155918', '#FFC001'],
    about: "Monterrey is called La Sultana del Norte, the Sultana of the North, and its ballclub took the name. A sultan's crown tops a shield showing the Cerro de la Silla, the saddle-shaped mountain that rises over the city.",
    svg: () => {
    const GN = '#155918', Y = '#FFC001', K = '#1a1a1a', MT = '#4E5D6C';
    return latBadge(GN, Y, '#EAF4FB', 'MONTERREY', 'Sultanes', `
    <path d="M80,320 L140,250 L176,214 L204,236 L232,230 L262,250 L290,238 L320,170 L352,214 L420,300 V420 H80 Z" fill="${MT}"/>
    <path d="M320,170 L336,192 L326,196 L344,214 L352,214 Z M176,214 L190,226 L182,230 Z" fill="#fff" opacity="0.6"/>
    <rect x="80" y="314" width="340" height="110" fill="#6B8F4E"/>
`, 'crown', 'arch');
  } },

  // ---------- Caribbean ----------
  // Panama City Canaleros: a ship in the locks of the Panama Canal.
  'panama_city_canaleros.png': { colors: ['#008253', '#FFFFFF'],
    about: "Canalero means canal man, for the Panama Canal that joins the Atlantic and the Pacific. A ship rides between the great steel gates of a canal lock.",
    svg: () => {
    const GN = '#008253', K = '#1a1a1a', W = '#fff', WT = '#2B6CB0', C = '#7C858C';
    return latBadge(GN, '#F2C200', '#EAF4FB', 'PANAMÁ', 'Canaleros', `
    <rect x="60" y="230" width="380" height="200" fill="#B9C2CC"/>
    <rect x="120" y="236" width="260" height="200" fill="${WT}"/>
    <path d="M120,236 L178,300 L120,330 Z M380,236 L322,300 L380,330 Z" fill="${C}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M176,250 H328 L314,290 H190 Z" fill="#C8102E" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <rect x="214" y="214" width="64" height="38" fill="${W}" stroke="${K}" stroke-width="4"/><rect x="226" y="222" width="10" height="10" fill="${WT}"/><rect x="244" y="222" width="10" height="10" fill="${WT}"/><rect x="262" y="222" width="10" height="10" fill="${WT}"/>
    <rect x="240" y="186" width="14" height="30" fill="${K}"/>
    <path d="M120,300 Q140,292 160,300 T200,300 T240,300 T280,300 T320,300 T360,300 T380,300" fill="none" stroke="${W}" stroke-width="4"/>`, 'shield', 'ribbon');
  } },

  // San Juan Senadores: a garita, the round sentry box on the walls of Old San Juan.
  'san_juan_senadores.png': { colors: ['#1E1E9E', '#C0C0C0'],
    about: "The garita, a round stone sentry box with a domed roof, stands on the Spanish walls of Old San Juan and is the symbol of Puerto Rico. One looks out to sea from the city wall.",
    svg: () => {
    const N = '#1E1E9E', ST = '#E8D9B8', SD = '#B89B6A', K = '#1a1a1a';
    return latBadge(N, '#C0C0C0', '#EAF4FB', 'SAN JUAN', 'Senadores', `
    <rect x="80" y="250" width="340" height="180" fill="#3A7BD5"/>
    <path d="M80,300 H420 V430 H80 Z" fill="${ST}" stroke="${K}" stroke-width="4"/>
    ${[100, 150, 200, 300, 350, 400].map(x => `<rect x="${x - 14}" y="284" width="28" height="20" fill="${ST}" stroke="${K}" stroke-width="3"/>`).join('')}
    <path d="M206,300 V200 H294 V300 Z" fill="${ST}" stroke="${K}" stroke-width="4"/>
    <path d="M198,204 H302 L294,190 H206 Z" fill="${SD}" stroke="${K}" stroke-width="3"/>
    <path d="M210,190 C210,140 290,140 290,190 Z" fill="${ST}" stroke="${K}" stroke-width="4"/>
    <circle cx="250" cy="134" r="8" fill="${SD}" stroke="${K}" stroke-width="3"/>
    <rect x="236" y="222" width="28" height="48" rx="14" fill="${K}"/>
    <path d="M206,330 L294,330 L320,360 H180 Z" fill="${SD}" stroke="${K}" stroke-width="3"/>`, 'round', 'arch');
  } },

  // Havana Industriales: the Morro lighthouse inside a factory cog.
  'havana_industriales.png': { colors: ['#111111', '#FFFFFF'],
    about: "Industriales means the industrial workers, and the badge is a factory cog. Inside it stands the lighthouse of the Morro Castle, which has guarded the entrance to Havana's harbour since the Spanish built the fortress in the 1590s.",
    svg: () => {
    const K = '#111', R = '#C8102E', ST = '#E6D3A8', W = '#fff';
    return latBadge(K, '#1F5FBF', '#EAF4FB', 'LA HABANA', 'Industriales', `
    <path d="M140,170 L180,100 M140,200 L120,150" stroke="#F2E27A" stroke-width="10" stroke-linecap="round" opacity="0"/>
    <path d="M330,180 L420,140 L420,220 Z" fill="#FFF3A0" opacity="0.8"/>
    <rect x="80" y="300" width="340" height="130" fill="#3A7BD5"/>
    <path d="M90,320 L130,268 H210 L232,300 L268,300 L290,268 H380 L410,320 Z" fill="${ST}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M238,300 V160 H276 V300 Z" fill="${W}" stroke="${K}" stroke-width="4"/>
    <rect x="238" y="196" width="38" height="14" fill="${R}"/><rect x="238" y="232" width="38" height="14" fill="${R}"/><rect x="238" y="268" width="38" height="14" fill="${R}"/>
    <rect x="232" y="146" width="50" height="16" fill="${K}"/>
    <rect x="240" y="120" width="34" height="28" fill="#FFE14D" stroke="${K}" stroke-width="4"/>
    <path d="M236,122 L257,100 L278,122 Z" fill="${K}"/>`, 'gear', 'plate');
  } },

  // Managua Volcanes: Momotombo smoking over Lake Managua.
  'managua_volcanes.png': { colors: ['#A10D0D', '#111111'],
    about: "Momotombo, the perfect cone of a volcano that still smokes, rises over the northern shore of Lake Managua and is the best-known sight of Nicaragua's volcano country.",
    svg: () => {
    const R = '#A10D0D', K = '#111', V = '#3B2A26', O = '#F37A03';
    return latBadge(K, R, '#FFE9D6', 'MANAGUA', 'Volcanes', `
    <g fill="#8D8D99"><circle cx="252" cy="136" r="20"/><circle cx="234" cy="114" r="22"/><circle cx="262" cy="94" r="18"/></g>
    <path d="M70,320 L196,190 C210,176 230,168 236,162 H266 C272,168 290,176 304,190 L430,320 Z" fill="${V}"/>
    <path d="M236,162 H266 L262,186 L252,176 L246,192 L238,180 Z" fill="${O}"/>
    <path d="M250,184 C246,220 262,246 254,286" fill="none" stroke="${O}" stroke-width="7" stroke-linecap="round"/>
    <rect x="60" y="310" width="380" height="140" fill="#3A7BD5"/>
    <path d="M70,330 Q90,322 110,330 T150,330 T190,330 T230,330 T270,330 T310,330 T350,330 T390,330 T430,330" fill="none" stroke="#fff" stroke-width="4"/>`, 'diamond', 'arch');
  } },

  // Santo Domingo Tigres: a roaring tiger's head.
  'santo_domingo_tigres.png': { colors: ['#111111', '#FFC001'],
    about: "A roaring tiger's head in black and gold for the Tigres of Santo Domingo, the oldest city founded by Europeans in the Americas, on a frameless mark lettered in Spanish like the clubs of Dominican winter ball.",
    svg: () => {
    const K = '#111', O = '#F28C1B', W = '#fff', Y = '#FFC001';
    const stripe = (d) => `<path d="${d}" fill="${K}"/>`;
    return latBadge(K, Y, '#fff', 'SANTO DOMINGO', 'Tigres', `
    <path d="M150,120 L176,70 L214,110 Z M350,120 L324,70 L286,110 Z" fill="${O}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M250,84 C330,84 372,138 370,206 C368,270 330,318 250,334 C170,318 132,270 130,206 C128,138 170,84 250,84 Z" fill="${O}" stroke="${K}" stroke-width="7"/>
    ${stripe('M250,90 L240,130 L250,146 L260,130 Z')}${stripe('M150,170 L196,186 L150,196 Z')}${stripe('M350,170 L304,186 L350,196 Z')}${stripe('M140,226 L184,232 L146,250 Z')}${stripe('M360,226 L316,232 L354,250 Z')}
    <path d="M196,234 C210,214 232,214 240,234 C240,258 220,272 196,234 Z M304,234 C290,214 268,214 260,234 C260,258 280,272 304,234 Z" fill="${W}"/>
    <path d="M186,212 L238,226 L228,246 C210,246 194,232 186,212 Z M314,212 L262,226 L272,246 C290,246 306,232 314,212 Z" fill="#FFE14D" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="222" cy="232" r="5" fill="${K}"/><circle cx="278" cy="232" r="5" fill="${K}"/>
    <path d="M232,254 H268 L250,272 Z" fill="${K}"/>
    <path d="M206,282 C220,276 280,276 294,282 C292,316 274,330 250,330 C226,330 208,316 206,282 Z" fill="#8B1A1A" stroke="${K}" stroke-width="5"/>
    <path d="M214,284 L222,302 L230,284 M286,284 L278,302 L270,284" fill="${W}" stroke="${K}" stroke-width="2"/>`, 'free');
  } },

  // ---------- South America (Latin American banner badges) ----------
  // Caracas Leones: the lion from the city's coat of arms.
  'caracas_leones.png': { colors: ['#1A347E', '#FFFFFF'],
    about: "A lion has stood on the coat of arms of Caracas since the Spanish granted it in 1591, holding the scallop shell of Saint James, the city's patron. A crowned lion's head fills a shield lettered in Spanish.",
    svg: () => {
    const B = '#1A347E', M = '#C58A2C', F = '#E9B85A', K = '#1a1a1a', R = '#C8102E';
    let mane = '';
    for (let i = 0; i < 18; i++) { const a = i * 20 * Math.PI / 180; mane += `${(250 + 100 * Math.cos(a)).toFixed(1)},${(270 + 100 * Math.sin(a)).toFixed(1)} `; const a2 = (i * 20 + 10) * Math.PI / 180; mane += `${(250 + 76 * Math.cos(a2)).toFixed(1)},${(270 + 76 * Math.sin(a2)).toFixed(1)} `; }
    return latBadge(B, R, '#F6EEDC', 'CARACAS', 'Leones', `<g transform="translate(0 -44)">
    <polygon points="${mane}" fill="${M}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M250,206 C210,206 194,240 198,276 C202,312 226,336 250,338 C274,336 298,312 302,276 C306,240 290,206 250,206 Z" fill="${F}" stroke="${K}" stroke-width="4"/>
    <path d="M220,256 L240,262 M280,256 L260,262" stroke="${K}" stroke-width="6" stroke-linecap="round"/>
    <path d="M234,282 C242,276 258,276 266,282 L250,300 Z" fill="${K}"/>
    <path d="M250,300 V310 C240,320 228,318 224,310 M250,310 C260,320 272,318 276,310" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/>
    <path d="M212,196 L206,166 L230,184 L250,156 L270,184 L294,166 L288,196 Z" fill="#F2C200" stroke="${K}" stroke-width="4" stroke-linejoin="round"/></g>`, 'shield', 'plate');
  } },

  // Barranquilla Caimanes: a caiman rising from the Magdalena River.
  'barranquilla_caimanes.png': { colors: ['#008253', '#FFFFFF'],
    about: "Barranquilla sits where the Magdalena River meets the Caribbean, and the caiman of the river is the city's emblem: El Caimán Cienaguero is a famous Colombian cumbia, and a caiman parades at the city's great Carnival. A caiman rises from the river on a badge lettered in Spanish.",
    svg: () => {
    const GN = '#008253', C = '#5E8C3A', CD = '#3D6B26', K = '#1a1a1a', W = '#fff';
    return latBadge(GN, '#F2C200', '#EAF4FB', 'BARRANQUILLA', 'Caimanes', `
    <rect x="80" y="250" width="340" height="180" fill="#3A7BD5"/>
    <path d="M118,250 C150,226 196,210 246,206 L360,198 C384,198 396,212 392,226 L370,230 L392,240 C384,252 366,256 346,254 L250,262 C200,266 160,268 118,262 Z" fill="${C}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M250,262 L346,254 C366,256 384,252 392,240" fill="none" stroke="${K}" stroke-width="4"/>
    ${[262, 284, 306, 328, 350].map(x => `<path d="M${x},${232 - (x - 262) / 10} l6,14 l6,-14" fill="${W}" stroke="${K}" stroke-width="2"/>`).join('')}
    <circle cx="232" cy="210" r="16" fill="${C}" stroke="${K}" stroke-width="4"/><circle cx="236" cy="208" r="7" fill="#F2C200"/><circle cx="237" cy="208" r="3" fill="${K}"/>
    ${[140, 170, 200].map(x => `<path d="M${x},252 l8,-14 l8,14" fill="${CD}"/>`).join('')}
    <path d="M90,270 Q110,262 130,270 T170,270 T210,270 T250,270 T290,270 T330,270 T370,270 T410,270" fill="none" stroke="${W}" stroke-width="4"/>
    <path d="M100,300 Q120,292 140,300 T180,300 T220,300 T260,300 T300,300 T340,300 T380,300" fill="none" stroke="${W}" stroke-width="3" opacity="0.7"/>`, 'round', 'ribbon');
  } },

  // Maracaibo Águilas: an eagle with the Catatumbo lightning of Lake Maracaibo.
  'maracaibo_águilas.png': { colors: ['#111111', '#20D0C6'],
    about: "Over the mouth of the Catatumbo River at Lake Maracaibo, lightning flashes on as many as 260 nights a year, the most lightning-struck place on earth. An eagle's head stands against the storm, in a diamond lettered in Spanish.",
    svg: () => {
    const K = '#111', T = '#20D0C6', BR = '#5A3A22', W = '#fff', Y = '#F2C200';
    return latBadge(K, T, '#1E2B3A', 'MARACAIBO', 'Águilas', `
    <path d="M330,96 L300,170 L326,170 L294,246 L360,150 L334,150 L356,96 Z" fill="${Y}" stroke="${K}" stroke-width="3"/>
    <path d="M164,108 L152,150 L166,150 L150,196" fill="none" stroke="${Y}" stroke-width="5" opacity="0.7"/>
    <path d="M300,330 C300,260 286,212 250,196 C220,184 186,190 170,212 C158,228 156,250 166,262 L150,272 L176,276 C190,288 210,290 228,286 C224,300 220,318 212,330 Z" fill="${BR}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M170,212 C186,190 220,184 250,196 C262,202 272,212 278,226 C256,218 230,220 214,232 C200,242 184,244 170,236 Z" fill="${W}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M166,262 L150,272 L176,276 C170,270 168,266 166,262 Z M166,248 C160,256 160,262 166,262 L184,256 Z" fill="${Y}" stroke="${K}" stroke-width="3"/>
    <circle cx="200" cy="222" r="7" fill="${Y}" stroke="${K}" stroke-width="2"/><circle cx="201" cy="222" r="3" fill="${K}"/>
    <path d="M190,212 L214,216" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`, 'diamond', 'swoosh');
  } },

  // ---------- Japan (NPB-style marks: a clean emblem, an English wordmark, the city in kanji) ----------
  // Yokohama BayStars: a star rising over the waves of Yokohama Bay.
  'yokohama_baystars.png': { colors: ['#560F73', '#FFC001'],
    about: "Yokohama was a small fishing village until it opened to foreign ships in 1859, a dozen years before the league began, and grew into Japan's great port on Tokyo Bay. A star rises over the waves of the bay, in the clean style of Japanese baseball marks, with the city's name in kanji.",
    svg: () => {
    const P = '#560F73', Y = '#FFC001', B = '#2B6CB0', K = '#1a1a1a';
    const JA = `font-family="WenQuanYi Zen Hei, sans-serif" font-weight="bold"`;
    return `<circle cx="250" cy="190" r="128" fill="${P}" stroke="${Y}" stroke-width="8"/>
    <clipPath id="ybc"><circle cx="250" cy="190" r="122"/></clipPath>
    <g clip-path="url(#ybc)"><rect x="100" y="220" width="300" height="120" fill="${B}"/>
      <path d="M110,232 C140,212 170,212 196,232 C222,212 252,212 278,232 C304,212 334,212 360,232 C386,212 400,216 410,226" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
      <path d="M120,270 C150,252 176,252 200,270 C226,252 254,252 280,270 C306,252 336,252 362,270" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0.8"/></g>
    ${star(250, 160, 70, Y).replace('/>', ` stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`)}
    <text x="246" y="394" font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold" font-size="96" fill="${Y}" text-anchor="middle" stroke="${P}" stroke-width="12" paint-order="stroke">BayStars</text>
    <rect x="120" y="412" width="260" height="10" rx="5" fill="${Y}" stroke="${P}" stroke-width="4"/>
    <text x="250" y="460" ${JA} font-size="30" fill="${P}" text-anchor="middle" letter-spacing="8">横浜 · 1871</text>`;
  } },

  // Tokyo Swallows: a swallow in flight over a baseball.
  'tokyo_swallos.png': { colors: ['#155918', '#FFEA01'],
    about: "The swallow, tsubame, returns to Tokyo every spring and nests under the eaves of houses and stations, a sign of good luck in Japan. A swallow sweeps over a baseball under a script wordmark, with the city's name in kanji.",
    svg: () => {
    const GN = '#155918', Y = '#FFEA01', N = '#14213D', K = '#1a1a1a', R = '#C8102E';
    const JA = `font-family="WenQuanYi Zen Hei, sans-serif" font-weight="bold"`;
    return `${baseball(250, 196, 112, GN)}
    <g transform="translate(254 200) rotate(-58) scale(0.8)"><path d="M0,-76 L6,-63 C17,-58 19,-47 17,-36 C50,-44 92,-30 120,18 C86,-4 48,-4 17,12 C17,26 13,38 9,46 C18,62 27,82 36,110 C20,94 8,78 0,62 C-8,78 -20,94 -36,110 C-27,82 -18,62 -9,46 C-13,38 -17,26 -17,12 C-48,-4 -86,-4 -120,18 C-92,-30 -50,-44 -17,-36 C-19,-47 -17,-58 -6,-63 Z" fill="${N}" /><path d="M-7,-61 Q0,-66 7,-61 Q10,-54 0,-49 Q-10,-54 -7,-61 Z" fill="#C8102E"/></g>
    <text x="246" y="392" font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold" font-size="98" fill="${Y}" text-anchor="middle" stroke="${GN}" stroke-width="13" paint-order="stroke">Swallows</text>
    <path d="M84,410 Q250,446 416,410" fill="none" stroke="${GN}" stroke-width="18" stroke-linecap="round"/>
    <path d="M84,410 Q250,446 416,410" fill="none" stroke="${Y}" stroke-width="8" stroke-linecap="round"/>
    <text x="250" y="470" ${JA} font-size="30" fill="${GN}" text-anchor="middle" letter-spacing="8">東京 · 1871</text>`;
  } },

  // ---------- Taiwan (CPBL style) ----------
  // Taipei Brothers: Taipei 101 between two crossed bats.
  'taipei_brothers.png': { colors: ['#1A347E', '#32939C'],
    about: "Taipei 101, built like a stalk of bamboo in eight-storey segments, rises over the city that was then the capital of Qing Taiwan. Two crossed bats, one for each brother, stand behind it under a bold wordmark in the style of Taiwanese baseball, with the city's name in Chinese.",
    svg: () => {
    const B = '#1A347E', T = '#32939C', K = '#1a1a1a', G = '#B8D8D8', WD = '#C8954E';
    const ZH = `font-family="WenQuanYi Zen Hei, sans-serif" font-weight="bold"`;
    let tower = '';
    for (let i = 0; i < 6; i++) { const y = 300 - i * 28; tower += `<path d="M${226 - 2},${y} L${222},${y - 26} H${278} L${276},${y} Z" fill="${G}" stroke="${K}" stroke-width="3"/>`; }
    return `<circle cx="250" cy="200" r="150" fill="${T}" stroke="${B}" stroke-width="10"/>
    <g stroke="${K}" stroke-width="3"><path d="M150,310 L330,110 L342,120 L162,320 Z" fill="${WD}"/><path d="M350,310 L170,110 L158,120 L338,320 Z" fill="${WD}"/></g>
    <rect x="232" y="300" width="36" height="40" fill="${G}" stroke="${K}" stroke-width="3"/>
    ${tower}
    <path d="M236,132 H264 L258,104 H242 Z" fill="${G}" stroke="${K}" stroke-width="3"/>
    <path d="M250,104 V60" stroke="${K}" stroke-width="4"/>
    <text x="250" y="414" ${SANS} font-style="italic" font-size="74" fill="#fff" text-anchor="middle" stroke="${B}" stroke-width="14" paint-order="stroke" letter-spacing="1">BROTHERS</text>
    <text x="250" y="466" ${ZH} font-size="32" fill="${B}" text-anchor="middle" letter-spacing="8">台北 · 1871</text>`;
  } },

  // ---------- Oceania: modern badges on a local motif (the Southern Cross, the koru) ----------
  // Melbourne Aces: the ace of spades under the Southern Cross.
  'melbourne_aces.png': { colors: ['#111111', '#E6E6E6'],
    about: "An ace of spades, a baseball for its pip, under the five stars of the Southern Cross from Australia's flag, on a dark badge in silver and black.",
    svg: () => {
    const K = '#111', S = '#C9CDD2', W = '#fff', R = '#C8102E';
    const cross = [[250, 76, 12], [214, 112, 10], [286, 104, 10], [250, 146, 12], [270, 124, 6]];
    return `<path d="M250,22 L440,92 V260 C440,370 360,440 250,478 C140,440 60,370 60,260 V92 Z" fill="${S}"/>
    <path d="M250,36 L426,102 V260 C426,362 352,428 250,462 C148,428 74,362 74,260 V102 Z" fill="${K}"/>
    ${cross.map(([x, y, r]) => star(x, y, r, W)).join('')}
    <g transform="translate(250 270) scale(0.82) translate(-250 -285)"><rect x="166" y="170" width="168" height="230" rx="16" fill="${W}" stroke="${S}" stroke-width="6" transform="rotate(-8 250 285)"/>
    <g transform="rotate(-8 250 285)"><text x="186" y="212" ${SERIF} font-size="34" fill="${K}">A</text>
    <path d="M250,232 C228,262 196,272 196,298 C196,318 218,328 240,314 L232,346 H268 L260,314 C282,328 304,318 304,298 C304,272 272,262 250,232 Z" fill="${K}"/>
    <circle cx="250" cy="296" r="18" fill="${W}"/><path d="M240,284 C246,292 246,300 240,308 M260,284 C254,292 254,300 260,308" fill="none" stroke="${R}" stroke-width="2.5"/></g></g>
    <text x="250" y="396" ${SANS} font-size="28" fill="${S}" text-anchor="middle" letter-spacing="4">MELBOURNE</text>
    <text x="250" y="420" ${SANS} font-size="15" fill="${S}" text-anchor="middle" letter-spacing="5">ACES · 1871</text>`;
  } },

  // Auckland Tuatara: a tuatara framed by koru spirals.
  'auckland_tuatara.png': { colors: ['#FFC001', '#171775'],
    about: "The tuatara, found only in New Zealand, is the last survivor of a line of reptiles that lived alongside the dinosaurs. It sits in a ring of koru, the unfurling fern frond of Māori carving and design that stands for new life.",
    svg: () => {
    const Y = '#FFC001', N = '#171775', GN = '#5E7F3A', GD = '#3E5A24', K = '#1a1a1a';
    const koru = (x, y, r, rot) => { const pts = []; for (let t = 0; t <= 1; t += 0.04) { const th = t * 4.2, rr = r * (1 - t * 0.8); pts.push(`${(rr * Math.cos(th)).toFixed(1)},${(rr * Math.sin(th)).toFixed(1)}`); } return `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M${pts.join(' L')}" fill="none" stroke="${Y}" stroke-width="7" stroke-linecap="round"/><circle cx="${(r * 0.2 * Math.cos(4.2)).toFixed(1)}" cy="${(r * 0.2 * Math.sin(4.2)).toFixed(1)}" r="5" fill="${Y}"/></g>`; };
    let ring8 = '';
    for (let i = 0; i < 12; i++) { const a = i * 30 * Math.PI / 180; ring8 += koru(250 + 196 * Math.cos(a), 250 + 196 * Math.sin(a), 22, i * 30); }
    return `<circle cx="250" cy="250" r="236" fill="${N}"/>${ring8}
    <circle cx="250" cy="250" r="168" fill="#F4EEDC" stroke="${Y}" stroke-width="8"/>
    <path d="M130,292 C150,270 190,262 226,264 L296,262 C330,262 356,272 380,290 C398,304 404,318 394,322 C380,312 362,306 344,306 L300,308 C270,310 238,312 206,310 C176,308 150,304 130,292 Z" fill="${GN}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M136,288 C128,280 128,268 140,264 C152,260 168,264 176,272" fill="${GN}" stroke="${K}" stroke-width="4"/>
    ${[196, 222, 248, 274, 300, 326].map((x, i) => `<path d="M${x},${264 - (i < 4 ? 0 : 2)} l7,-16 l7,16" fill="#F2E27A" stroke="${K}" stroke-width="2"/>`).join('')}
    ${[['206,306', '196,334', '182,338'], ['230,310', '242,336', '256,338'], ['306,306', '296,334', '282,338'], ['330,304', '344,330', '358,332']].map(p => `<path d="M${p.join(' L')}" fill="none" stroke="${GN}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}
    <path d="M160,290 C180,284 220,286 240,290 M260,292 C290,288 320,288 344,294" fill="none" stroke="${GD}" stroke-width="3" stroke-dasharray="4 6"/>
    <circle cx="150" cy="276" r="5" fill="${K}"/>
    <text x="250" y="190" ${SERIF} font-size="40" fill="${N}" text-anchor="middle" letter-spacing="6">AUCKLAND</text>
    <text x="250" y="390" ${SANS} font-size="26" fill="${N}" text-anchor="middle" letter-spacing="6">TUATARA</text>
    <text x="250" y="414" ${SANS} font-size="16" fill="${N}" text-anchor="middle" letter-spacing="6">1871</text>`;
  } },

  // ---------- Northeast (American marks, each its own layout) ----------
  // New York Yankees: the torch of the Statue of Liberty over a block wordmark.
  'new_york_yankees.png': { colors: ['#132448', '#FFFFFF'],
    about: "The torch of the Statue of Liberty, the copper giant France gave New York in 1886, rises over a stacked block wordmark in navy and white.",
    svg: () => {
    const N = '#132448', CU = '#5FA594', CD = '#3E7F70', G = '#F2B705', K = '#1a1a1a';
    return `<path d="M250,40 C228,70 222,94 236,116 C226,100 236,82 250,72 C258,92 270,100 264,118 C280,100 276,70 250,40 Z" fill="${G}" stroke="${K}" stroke-width="4"/>
    <path d="M222,120 H278 L268,150 H232 Z" fill="${CU}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M232,150 H268 L262,250 H238 Z" fill="${CU}" stroke="${K}" stroke-width="4"/>
    <path d="M240,170 H260 M240,196 H260 M241,222 H259" stroke="${CD}" stroke-width="4"/>
    <path d="M200,250 H300 L292,270 H208 Z" fill="${CD}" stroke="${K}" stroke-width="4"/>
    <text x="250" y="352" ${SANS} font-size="90" fill="${N}" text-anchor="middle" letter-spacing="-2" stroke="#fff" stroke-width="2">YANKEES</text>
    <rect x="70" y="370" width="360" height="12" fill="${N}"/>
    <text x="250" y="426" ${SERIF} font-size="34" fill="${N}" text-anchor="middle" letter-spacing="14">NEW YORK</text>
    <text x="250" y="458" ${SANS} font-size="18" fill="${N}" text-anchor="middle" letter-spacing="8">1871</text>`;
  } },

  // Philadelphia Phillies: the cracked Liberty Bell over a baseball.
  'philadelphia_phillies.png': { colors: ['#E81828', '#003278'],
    about: "The Liberty Bell, rung in Philadelphia for American independence and famous for its crack, hangs over a baseball under the arched city name, with a script wordmark below in red and blue.",
    svg: () => {
    const R = '#E81828', B = '#003278', BR = '#A97B3B', BD = '#6E4F24', K = '#1a1a1a';
    return `${baseball(250, 210, 104, B)}
    ${ring('PHILADELPHIA', 124, { cy: 210, size: 34, fill: B, spacing: 4 }).replace('<text ', '<text stroke="#fff" stroke-width="7" paint-order="stroke" ')}
    <rect x="196" y="112" width="108" height="16" rx="4" fill="#6B4A2A" stroke="${K}" stroke-width="3"/>
    <path d="M214,128 C214,150 206,150 206,192 C206,236 194,250 184,262 H316 C306,250 294,236 294,192 C294,150 286,150 286,128 Z" fill="${BR}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <rect x="178" y="256" width="144" height="16" rx="6" fill="${BD}" stroke="${K}" stroke-width="4"/>
    <path d="M246,150 L254,176 L244,198 L256,226 L248,256" fill="none" stroke="${K}" stroke-width="4"/>
    <path d="M222,176 H278" stroke="${BD}" stroke-width="3"/><circle cx="250" cy="282" r="10" fill="${BD}" stroke="${K}" stroke-width="3"/>
    <text x="250" y="392" font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold" font-size="100" fill="${R}" text-anchor="middle" stroke="${B}" stroke-width="10" paint-order="stroke">Phillies</text>
    <text x="250" y="440" ${SANS} font-size="20" fill="${B}" text-anchor="middle" letter-spacing="10">EST. 1871</text>`;
  } },

  // Montreal Expos: the Biosphère of Expo 67 on a round patch, lettered in French.
  'montreal_expos.png': { colors: ['#003087', '#E4002B'],
    about: "The Expos are named for Expo 67, the world's fair whose geodesic dome, the Biosphère, still stands on Île Sainte-Hélène in the St. Lawrence. It rises over the river on a round sewn patch lettered in French, Montréal's own language.",
    svg: () => {
    const B = '#003087', R = '#E4002B', W = '#fff';
    let lat = '';
    for (const ang of [0, 60, 120]) { let g = ''; for (let k = -6; k <= 6; k++) g += `<path d="M${150},${232 + k * 22} H350" stroke="${B}" stroke-width="2.5"/>`; lat += `<g transform="rotate(${ang} 250 232)">${g}</g>`; }
    return `<circle cx="250" cy="250" r="236" fill="${W}" stroke="${B}" stroke-width="12" stroke-dasharray="6 6"/>
    <circle cx="250" cy="250" r="222" fill="${B}"/>
    <circle cx="250" cy="250" r="158" fill="#EAF4FB"/>
    ${ring('MONTRÉAL', 180, { size: 32, spacing: 10 })}${ring('LES EXPOS · 1871', 184, { size: 24, bottom: true, spacing: 5 })}
    ${star(64, 250, 12, R)}${star(436, 250, 12, R)}
    <clipPath id="mtc"><circle cx="250" cy="232" r="98"/></clipPath>
    <circle cx="250" cy="232" r="98" fill="#CFE6F7"/>
    <g clip-path="url(#mtc)">${lat}<path d="M150,300 H350 V340 H150 Z" fill="#CFE6F7"/></g>
    <circle cx="250" cy="232" r="98" fill="none" stroke="${B}" stroke-width="6"/>
    <path d="M206,166 C226,152 252,148 274,154" fill="none" stroke="${W}" stroke-width="7" stroke-linecap="round" opacity="0.8"/>
    <clipPath id="mtw"><circle cx="250" cy="250" r="156"/></clipPath>
    <g clip-path="url(#mtw)"><rect x="80" y="300" width="340" height="120" fill="#2F6DB5"/>
      <path d="M90,316 Q110,308 130,316 T170,316 T210,316 T250,316 T290,316 T330,316 T370,316 T410,316" fill="none" stroke="${W}" stroke-width="4"/>
      <path d="M110,346 Q130,338 150,346 T190,346 T230,346 T270,346 T310,346 T350,346 T390,346" fill="none" stroke="${W}" stroke-width="3" opacity="0.7"/></g>`;
  } },

  // Boston Red Sox: the two lanterns of the Old North Church on a felt pennant.
  'boston_red_sox.png': { colors: ['#BD3039', '#0D2B56'],
    about: "On December 16, 1773, Boston's Sons of Liberty dumped 342 chests of British tea into the harbor rather than pay the tax on it. A chest of tea tumbles into the splash on a round sewn patch, in red and navy.",
    svg: () => {
    const R = '#BD3039', N = '#0D2B56', W = '#fff', WD = '#A0703A', WDD = '#6E4A22', K = '#1a1a1a', SEA = '#2F6DB5';
    return `<circle cx="250" cy="250" r="236" fill="${N}"/><circle cx="250" cy="250" r="224" fill="none" stroke="${W}" stroke-width="4" stroke-dasharray="8 7"/>
    <circle cx="250" cy="250" r="160" fill="${R}"/>
    ${ring('BOSTON', 184, { size: 40, spacing: 14 })}${ring('RED SOX · 1871', 186, { size: 26, bottom: true, spacing: 6 })}
    ${star(62, 250, 12, R)}${star(438, 250, 12, R)}
    <clipPath id="bsc"><circle cx="250" cy="250" r="156"/></clipPath>
    <g clip-path="url(#bsc)"><rect x="80" y="296" width="340" height="130" fill="${SEA}"/>
      <path d="M90,306 Q110,298 130,306 T170,306 T210,306 T250,306 T290,306 T330,306 T370,306 T410,306" fill="none" stroke="${W}" stroke-width="4"/></g>
    <path d="M170,300 C160,262 176,236 196,250 C192,222 214,206 226,232 C236,204 266,204 274,232 C286,206 308,222 304,250 C324,236 340,262 330,300 Z" fill="${W}" opacity="0.95"/>
    <g transform="rotate(-18 250 220)">
    <rect x="180" y="150" width="140" height="110" fill="${WD}" stroke="${K}" stroke-width="5"/>
    <path d="M180,186 H320 M180,224 H320" stroke="${WDD}" stroke-width="4"/>
    <path d="M180,150 L320,260 M320,150 L180,260" stroke="${WDD}" stroke-width="5" opacity="0.5"/>
    <rect x="212" y="186" width="76" height="38" fill="${WD}"/>
    <text x="250" y="218" ${SANS} font-size="34" fill="${K}" text-anchor="middle" letter-spacing="4">TEA</text></g>
    <circle cx="160" cy="226" r="7" fill="${W}"/><circle cx="342" cy="216" r="6" fill="${W}"/><circle cx="326" cy="186" r="4" fill="${W}"/>`;
  } },

  // Toronto Blue Jays: a blue jay on a maple branch over a block wordmark.
  'toronto_blue_jays.png': { colors: ['#134A8E', '#D50032'],
    about: "The blue jay, a bold crested bird of the Ontario woods, perches on a branch of red maple, Canada's tree, over a block wordmark.",
    svg: () => {
    const B = '#134A8E', LB = '#4A90D9', R = '#D50032', K = '#1a1a1a', W = '#fff';
    const leaf = (x, y, r, s) => `<path d="M0,-30 L6,-14 L18,-20 L14,-4 L28,-2 L18,8 L22,22 L6,16 L2,30 H-2 L-6,16 L-22,22 L-18,8 L-28,-2 L-14,-4 L-18,-20 L-6,-14 Z" fill="${R}" stroke="${K}" stroke-width="2" transform="translate(${x} ${y}) rotate(${r}) scale(${s})"/>`;
    return `<path d="M70,290 C200,282 300,288 440,276" fill="none" stroke="#6B4A2A" stroke-width="12" stroke-linecap="round"/>
    ${leaf(96, 270, -20, 1.2)}${leaf(410, 258, 18, 1.2)}
    <path d="M318,236 L420,296 L408,306 L404,300 L396,312 L388,304 L380,314 L312,262 Z" fill="${LB}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M352,256 L344,268 M370,268 L362,280 M388,280 L380,292" stroke="${K}" stroke-width="4"/>
    <path d="M186,196 C186,156 214,136 250,140 C296,146 326,182 334,230 C338,256 318,276 286,280 L256,282 C216,280 188,250 186,196 Z" fill="${LB}" stroke="${K}" stroke-width="5"/>
    <path d="M214,150 L202,98 L230,128 L240,90 L254,138 Z" fill="${LB}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M248,178 C290,172 318,196 330,232 C304,234 276,226 254,212 C244,204 242,190 248,178 Z" fill="${B}" stroke="${K}" stroke-width="4"/>
    <path d="M266,196 L278,214 M286,194 L298,214 M306,200 L316,220" stroke="${W}" stroke-width="5" stroke-linecap="round"/>
    <path d="M190,200 C192,236 218,262 256,268 C244,246 236,224 238,204 Z" fill="${W}"/>
    <path d="M194,212 C210,240 244,252 270,246" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/>
    <path d="M188,180 L154,190 L190,200 Z" fill="${K}"/>
    <circle cx="208" cy="172" r="8" fill="${K}"/><circle cx="211" cy="169" r="3" fill="${W}"/>
    <path d="M196,160 C204,154 216,154 224,160" fill="none" stroke="${K}" stroke-width="4"/>
    <path d="M238,280 L232,294 M266,280 L270,294" stroke="${K}" stroke-width="5" stroke-linecap="round"/>
    <text x="250" y="372" ${SANS} font-size="78" fill="${B}" text-anchor="middle" letter-spacing="1">BLUE JAYS</text>
    <text x="250" y="418" ${SERIF} font-size="34" fill="${R}" text-anchor="middle" letter-spacing="16">TORONTO</text>
    <text x="250" y="450" ${SANS} font-size="18" fill="${B}" text-anchor="middle" letter-spacing="8">1871</text>`;
  } },

  // ---------- Great Lakes ----------
  // Detroit Tigers: a tiger's head inside a steering wheel, for the Motor City.
  'detroit_tigers.png': { colors: ['#0C2C56', '#FF6600'],
    about: "Detroit became the Motor City when Henry Ford and the automakers built there, so the tiger's head rides on a chrome hood emblem with swept-back wings, like a 1950s Detroit car, in navy and orange.",
    svg: () => {
    const N = '#0C2C56', O = '#FF6600', K = '#111', CH = '#D9DEE3', CD = '#8C96A0', OL = '#F8A35A';
    const wing = flip => `<g transform="${flip ? 'translate(500 0) scale(-1 1)' : ''}">${[0, 1, 2, 3].map(i => `<path d="M${170 - i * 6},${190 + i * 26} L${40 + i * 26},${178 + i * 30} L${52 + i * 26},${196 + i * 30} L${170 - i * 6},${206 + i * 26} Z" fill="${CH}" stroke="${CD}" stroke-width="3" stroke-linejoin="round"/>`).join('')}</g>`;
    return `${wing(false)}${wing(true)}
    <circle cx="250" cy="230" r="112" fill="${CH}" stroke="${CD}" stroke-width="6"/>
    <circle cx="250" cy="230" r="96" fill="${N}"/>
    <path d="M186,166 L196,134 L224,156 Z M314,166 L304,134 L276,156 Z" fill="${O}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M250,146 C302,146 328,182 326,222 C324,268 292,298 250,306 C208,298 176,268 174,222 C172,182 198,146 250,146 Z" fill="${O}" stroke="${K}" stroke-width="5"/>
    <path d="M250,150 L243,174 L250,184 L257,174 Z M180,196 L208,203 L180,212 Z M320,196 L292,203 L320,212 Z M178,236 L204,238 L182,250 Z M322,236 L296,238 L318,250 Z" fill="${K}"/>
    <path d="M210,242 C222,226 240,228 245,246 C243,264 228,270 210,242 Z M290,242 C278,226 260,228 255,246 C257,264 272,270 290,242 Z" fill="${OL}"/>
    <path d="M202,214 L238,224 L230,238 C216,238 205,228 202,214 Z M298,214 L262,224 L270,238 C284,238 295,228 298,214 Z" fill="#FFE14D" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="226" cy="228" r="4" fill="${K}"/><circle cx="274" cy="228" r="4" fill="${K}"/>
    <path d="M238,250 H262 L250,264 Z" fill="${K}"/><path d="M250,264 V274 M250,274 C241,283 228,281 224,274 M250,274 C259,283 272,281 276,274" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/>
    <rect x="96" y="352" width="308" height="70" rx="35" fill="${CH}" stroke="${CD}" stroke-width="5"/>
    <text x="250" y="402" font-family="DejaVu Sans, sans-serif" font-style="italic" font-weight="bold" font-size="50" fill="${N}" text-anchor="middle" stroke="${O}" stroke-width="3" letter-spacing="2">TIGERS</text>
    <text x="250" y="456" ${SANS} font-size="22" fill="${N}" text-anchor="middle" letter-spacing="10">DETROIT · 1871</text>`;
  } },

  // Chicago White Sox: the four stars and two blue bars of the Chicago flag.
  'chicago_white_sox.png': { colors: ['#1D1D1B', '#FFFFFF'],
    about: "The Chicago Water Tower, a castle of yellow limestone finished in 1869, was one of the few buildings to survive the Great Fire of 1871, the year the league began. It stands under the red six-pointed stars of the city flag, above a script wordmark on the flag's light blue.",
    svg: () => {
    const K = '#1D1D1B', LB = '#41B6E6', R = '#E4002B', ST = '#E8D9A8', SD = '#A8946A', W = '#fff';
    const star6 = (x, y, r) => { const p = []; for (let i = 0; i < 12; i++) { const a = -Math.PI / 2 + i * Math.PI / 6, rr = i % 2 ? r * 0.55 : r; p.push(`${(x + rr * Math.cos(a)).toFixed(1)},${(y + rr * Math.sin(a)).toFixed(1)}`); } return `<polygon points="${p.join(' ')}" fill="${R}" stroke="${K}" stroke-width="2"/>`; };
    const turret = (x, y, h) => `<rect x="${x - 9}" y="${y}" width="18" height="${h}" fill="${ST}" stroke="${K}" stroke-width="3"/><path d="M${x - 11},${y} L${x},${y - 18} L${x + 11},${y} Z" fill="${SD}" stroke="${K}" stroke-width="3"/>`;
    return `${star6(110, 92, 22)}${star6(190, 64, 22)}${star6(310, 64, 22)}${star6(390, 92, 22)}
    <rect x="176" y="226" width="148" height="84" fill="${ST}" stroke="${K}" stroke-width="4"/>
    ${turret(176, 214, 96)}${turret(324, 214, 96)}${turret(212, 198, 28)}${turret(288, 198, 28)}
    <rect x="222" y="104" width="56" height="124" fill="${ST}" stroke="${K}" stroke-width="4"/>
    ${turret(222, 112, 40)}${turret(278, 112, 40)}
    <rect x="236" y="70" width="28" height="36" fill="${ST}" stroke="${K}" stroke-width="4"/>
    <path d="M232,70 L250,34 L268,70 Z" fill="${SD}" stroke="${K}" stroke-width="4"/>
    <path d="M244,150 V128 C244,120 256,120 256,128 V150 Z M244,196 V174 C244,166 256,166 256,174 V196 Z M234,310 V270 C234,252 266,252 266,270 V310 Z" fill="${K}"/>
    <path d="M196,260 V244 C196,238 204,238 204,244 V260 Z M296,260 V244 C296,238 304,238 304,244 V260 Z" fill="${K}"/>
    <rect x="60" y="316" width="380" height="88" rx="10" fill="${LB}" stroke="${K}" stroke-width="5"/>
    <text x="250" y="382" font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold" font-size="70" fill="${W}" text-anchor="middle" stroke="${K}" stroke-width="9" paint-order="stroke">White Sox</text>
    <text x="250" y="450" ${SANS} font-size="26" fill="${K}" text-anchor="middle" letter-spacing="12">CHICAGO · 1871</text>`;
  } },

  // Pittsburgh Pirates: a skull over crossed bats on a pirate flag.
  'pittsburgh_pirates.png': { colors: ['#FDB827', '#000000'],
    about: "A pirate's flag flies for the Pirates, with a skull over crossed bats in place of bones, in the black and gold that all of Pittsburgh's teams share, the colors of the city's coat of arms.",
    svg: () => {
    const Y = '#FDB827', K = '#111', W = '#fff', WD = '#C8954E';
    return `<rect x="30" y="70" width="18" height="380" rx="6" fill="#7A5A3A" stroke="${K}" stroke-width="4"/>
    <path d="M48,80 C160,60 300,110 470,84 C450,180 462,260 470,350 C300,380 160,330 48,356 Z" fill="${K}" stroke="${Y}" stroke-width="8" stroke-linejoin="round"/>
    <g transform="translate(258 216)">
    <g stroke="${K}" stroke-width="3"><path d="M-110,90 L96,-84 L108,-72 L-98,102 Z" fill="${WD}"/><path d="M110,90 L-96,-84 L-108,-72 L98,102 Z" fill="${WD}"/></g>
    <path d="M0,-70 C44,-70 66,-42 66,-8 C66,16 54,30 40,38 V60 H-40 V38 C-54,30 -66,16 -66,-8 C-66,-42 -44,-70 0,-70 Z" fill="${W}" stroke="${K}" stroke-width="4"/>
    <ellipse cx="-24" cy="-6" rx="15" ry="18" fill="${K}"/><ellipse cx="24" cy="-6" rx="15" ry="18" fill="${K}"/>
    <path d="M0,16 L-9,32 H9 Z" fill="${K}"/><path d="M-22,46 V60 M-7,46 V60 M8,46 V60 M23,46 V60" stroke="${K}" stroke-width="4"/>
    <path d="M-80,-64 C-40,-104 40,-104 80,-64 L60,-58 C30,-80 -30,-80 -60,-58 Z" fill="${K}" stroke="${Y}" stroke-width="4"/></g>
    <text x="258" y="420" ${SERIF} font-size="40" fill="${K}" text-anchor="middle" letter-spacing="10" stroke="${Y}" stroke-width="8" paint-order="stroke">PITTSBURGH</text>
    <text x="258" y="460" ${SANS} font-size="28" fill="${Y}" text-anchor="middle" letter-spacing="8" stroke="${K}" stroke-width="6" paint-order="stroke">PIRATES · 1871</text>`;
  } },

  // Milwaukee Brewers: hops and wheat inside a bottle cap.
  'milwaukee_brewers.png': { colors: ['#0A2351', '#B6922E'],
    about: "Milwaukee became America's beer capital in the 1800s, when German brewers set up along its rivers. A cone of hops between two ears of barley sits inside a crimped bottle cap, in navy and gold.",
    svg: () => {
    const N = '#0A2351', G = '#B6922E', GL = '#E3C878', HG = '#7FB23A', HD = '#4E7A1E', K = '#1a1a1a';
    let crimp = '';
    for (let i = 0; i < 21; i++) { const a0 = i * 2 * Math.PI / 21, a1 = (i + 0.5) * 2 * Math.PI / 21; crimp += `${(250 + 236 * Math.cos(a0)).toFixed(1)},${(250 + 236 * Math.sin(a0)).toFixed(1)} ${(250 + 212 * Math.cos(a1)).toFixed(1)},${(250 + 212 * Math.sin(a1)).toFixed(1)} `; }
    const barley = flip => { let g = `<path d="M228,300 Q190,250 178,170" fill="none" stroke="${GL}" stroke-width="5" stroke-linecap="round"/>`;
      for (let i = 0; i < 6; i++) { const t = 0.35 + i * 0.12, x = (1 - t) * (1 - t) * 228 + 2 * (1 - t) * t * 190 + t * t * 178, y = (1 - t) * (1 - t) * 300 + 2 * (1 - t) * t * 250 + t * t * 170;
        for (const sd of [-1, 1]) g += `<ellipse cx="${(x + sd * 9).toFixed(1)}" cy="${y.toFixed(1)}" rx="6" ry="12" fill="${GL}" stroke="${K}" stroke-width="1.5" transform="rotate(${sd * 28 - 12} ${(x + sd * 9).toFixed(1)} ${y.toFixed(1)})"/><path d="M${(x + sd * 12).toFixed(1)},${(y - 10).toFixed(1)} l${sd * 10},-22" stroke="${GL}" stroke-width="1.5"/>`; }
      return `<g transform="${flip ? 'translate(500 0) scale(-1 1)' : ''}">${g}</g>`; };
    let hop = '';
    const rows = [3, 4, 4, 3, 2, 1];
    rows.forEach((n, r) => { for (let c = 0; c < n; c++) { const x = 250 + (c - (n - 1) / 2) * 24, y = 150 + r * 22; hop += `<path d="M${x - 15},${y - 8} C${x - 14},${y + 8} ${x - 6},${y + 16} ${x},${y + 20} C${x + 6},${y + 16} ${x + 14},${y + 8} ${x + 15},${y - 8} C${x + 6},${y - 2} ${x - 6},${y - 2} ${x - 15},${y - 8} Z" fill="${HG}" stroke="${HD}" stroke-width="3" stroke-linejoin="round"/>`; } });
    return `<polygon points="${crimp}" fill="${G}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="250" cy="250" r="200" fill="${N}"/><circle cx="250" cy="250" r="186" fill="none" stroke="${GL}" stroke-width="3"/>
    ${barley(false)}${barley(true)}
    <path d="M250,140 C240,122 250,108 266,106" fill="none" stroke="${HD}" stroke-width="5" stroke-linecap="round"/>
    <path d="M262,128 C284,118 300,126 304,140 C288,144 272,140 262,128 Z" fill="${HG}" stroke="${HD}" stroke-width="3"/>
    ${hop}
    <text x="250" y="336" ${SERIF} font-size="50" fill="${GL}" text-anchor="middle" letter-spacing="4">BREWERS</text>
    <text x="250" y="366" ${SANS} font-size="16" fill="#fff" text-anchor="middle" letter-spacing="3">MILWAUKEE · 1871</text>`;
  } },

  // Cleveland Guardians: the harbor lighthouse, guardian of the lake, on a home-plate badge.
  'cleveland_guardians.png': { colors: ['#E31937', '#002B5C'],
    about: "The lighthouse at the mouth of the Cuyahoga River has guarded Cleveland's harbor on Lake Erie since the city's earliest days. It stands on a badge cut in the shape of home plate, in red and navy.",
    svg: () => {
    const R = '#E31937', N = '#002B5C', W = '#fff', K = '#1a1a1a';
    const plate = 'M70,40 H430 V300 L250,470 L70,300 Z';
    return `<path d="${plate}" fill="${N}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M90,60 H410 V292 L250,442 L90,292 Z" fill="#DCEBF7"/>
    <clipPath id="clc"><path d="M90,60 H410 V292 L250,442 L90,292 Z"/></clipPath>
    <g clip-path="url(#clc)"><rect x="80" y="300" width="340" height="160" fill="#3A7BD5"/>
      <path d="M90,312 Q110,304 130,312 T170,312 T210,312 T250,312 T290,312 T330,312 T370,312 T410,312" fill="none" stroke="${W}" stroke-width="4"/>
      <path d="M262,150 L410,110 V200 Z" fill="#FFF3A0" opacity="0.8"/>
      <path d="M196,300 H304 L296,318 H204 Z" fill="#8C8C8C" stroke="${K}" stroke-width="3"/></g>
    <path d="M226,300 L232,170 H268 L274,300 Z" fill="${W}" stroke="${K}" stroke-width="4"/>
    <rect x="229" y="206" width="42" height="18" fill="${R}"/><rect x="227" y="252" width="46" height="18" fill="${R}"/>
    <rect x="220" y="158" width="60" height="14" fill="${N}"/>
    <rect x="232" y="128" width="36" height="30" fill="#FFE14D" stroke="${K}" stroke-width="4"/>
    <path d="M226,130 L250,106 L274,130 Z" fill="${R}" stroke="${K}" stroke-width="3"/>
    <rect x="70" y="40" width="360" height="56" fill="${R}"/>
    <text x="250" y="82" ${SERIF} font-size="40" fill="${W}" text-anchor="middle" letter-spacing="8">CLEVELAND</text>
    <text x="250" y="372" ${SANS} font-size="36" fill="${N}" text-anchor="middle" letter-spacing="4" stroke="${W}" stroke-width="6" paint-order="stroke">GUARDIANS</text>
    <text x="250" y="404" ${SANS} font-size="16" fill="${N}" text-anchor="middle" letter-spacing="6">1871</text>`;
  } },

  // ---------- Heartland ----------
  // St. Louis Cardinals: a cardinal flying through the Gateway Arch, the badge cut in the arch's shape.
  'st_louis_cardinals.png': { colors: ['#BE0A14', '#001541'],
    about: "St. Louis was the Gateway to the West, where wagon trains set out across the plains, and its steel Gateway Arch rises over the Mississippi. The badge is cut in the arch's shape, with a cardinal, the red bird that names the club, flying through it.",
    svg: () => {
    const R = '#BE0A14', N = '#001541', S = '#C9CDD2', K = '#1a1a1a', W = '#fff';
    const arch = (w, top, base) => `M${250 - w},${base} C${250 - w * 0.86},${top + 120} ${250 - w * 0.36},${top} 250,${top} C${250 + w * 0.36},${top} ${250 + w * 0.86},${top + 120} ${250 + w},${base}`;
    return `<path d="${arch(196, 20, 470)} Z" fill="${N}"/>
    <path d="${arch(196, 20, 470)}" fill="none" stroke="${S}" stroke-width="22" stroke-linejoin="round"/>
    <path d="${arch(150, 74, 470)} Z" fill="#DCEBF7"/>
    <rect x="80" y="372" width="340" height="98" fill="#4C7FB5"/>
    <path d="M100,388 Q120,380 140,388 T180,388 T220,388 T260,388 T300,388 T340,388 T380,388 T400,388" fill="none" stroke="${W}" stroke-width="4"/>
    <path d="M170,236 C200,206 236,206 262,226 C278,206 312,186 352,186 C330,200 316,216 310,232 L364,240 L312,252 L334,282 L290,258 C268,272 236,272 212,256 C196,246 180,242 170,236 Z" fill="${R}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M196,214 L204,186 L218,210 Z" fill="${R}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M178,226 C186,234 196,236 206,232 L198,218 C190,218 182,220 178,226 Z" fill="${K}"/>
    <path d="M172,230 L150,238 L174,240 Z" fill="#F2B233" stroke="${K}" stroke-width="3"/>
    <circle cx="198" cy="222" r="4" fill="${W}"/>
    <text x="250" y="336" ${SERIF} font-size="34" fill="${N}" text-anchor="middle" letter-spacing="4" stroke="${W}" stroke-width="6" paint-order="stroke">CARDINALS</text>
    <text x="250" y="440" ${SANS} font-size="22" fill="${W}" text-anchor="middle" letter-spacing="8">ST. LOUIS · 1871</text>`;
  } },

  // Omaha Storm Chasers: a supercell storm on an old ballpark ticket stub.
  'omaha_storm_chasers.png': { colors: ['#85714D', '#002D72'],
    about: "Omaha sits in the heart of the Great Plains, where spring brings the towering supercell thunderstorms that storm chasers follow across the country. The storm breaks over a wheat field on an old ballpark ticket stub.",
    svg: () => {
    const T = '#85714D', N = '#002D72', C = '#F4EAD5', K = '#1a1a1a', Y = '#F2C200', W = '#fff';
    let perf = '';
    for (let y = 70; y <= 430; y += 20) perf += `<circle cx="360" cy="${y}" r="5" fill="#ddd"/>`;
    return `<path d="M30,60 H470 V120 C452,120 452,150 470,150 V350 C452,350 452,380 470,380 V440 H30 V380 C48,380 48,350 30,350 V150 C48,150 48,120 30,120 Z" fill="${C}" stroke="${N}" stroke-width="8"/>
    <path d="M360,60 V440" stroke="${N}" stroke-width="3" stroke-dasharray="8 8"/>
    <rect x="52" y="80" width="290" height="190" fill="#5C6B7A"/>
    <path d="M52,140 C90,100 150,96 196,112 C232,84 300,84 342,118 V160 C300,150 240,160 196,150 C150,160 100,170 52,160 Z" fill="#3E4A57"/>
    <path d="M220,150 L196,200 L214,200 L192,250 L246,186 L226,186 L246,150 Z" fill="${Y}" stroke="${K}" stroke-width="3"/>
    <path d="M110,162 C120,200 118,236 104,270 M126,162 C138,204 138,240 126,270" stroke="#A8B4C0" stroke-width="5" fill="none" opacity="0.7"/>
    <rect x="52" y="236" width="290" height="34" fill="#D9B54A"/>
    <path d="M60,250 l8,-12 l8,12 M90,252 l8,-12 l8,12 M120,250 l8,-12 l8,12 M280,250 l8,-12 l8,12 M310,252 l8,-12 l8,12" stroke="#A8862A" stroke-width="3" fill="none"/>
    <text x="196" y="324" ${SERIF} font-size="30" fill="${N}" text-anchor="middle" letter-spacing="1" textLength="270" lengthAdjust="spacingAndGlyphs">STORM CHASERS</text>
    <text x="196" y="372" ${SANS} font-size="24" fill="${T}" text-anchor="middle" letter-spacing="10">OMAHA</text>
    <text x="196" y="414" ${SANS} font-size="14" fill="${N}" text-anchor="middle" letter-spacing="3">ADMIT ONE · GRANDSTAND</text>
    <text x="412" y="250" ${SANS} font-size="30" fill="${N}" text-anchor="middle" letter-spacing="4" transform="rotate(-90 412 250)">1871</text>`;
  } },

  // Kansas City Royals: a fountain in a royal cameo, for the City of Fountains.
  'ger_royals.png': { colors: ['#016960', '#FCB713'],
    about: "Kansas City calls itself the City of Fountains and has more than almost any city in the world. One plays inside a gold cameo crowned like a royal medallion, in green and gold.",
    svg: () => {
    const GN = '#016960', G = '#FCB713', GD = '#B8860B', K = '#1a1a1a', W = '#fff', WT = '#7FC8E8';
    let beads = '';
    for (let i = 0; i < 36; i++) { const a = i * 10 * Math.PI / 180; beads += `<circle cx="${(250 + 168 * Math.cos(a)).toFixed(1)}" cy="${(274 + 200 * Math.sin(a)).toFixed(1)}" r="5" fill="${G}"/>`; }
    return `<path d="M170,96 L160,38 L206,70 L250,22 L294,70 L340,38 L330,96 Z" fill="${G}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="250" cy="22" r="9" fill="${G}" stroke="${K}" stroke-width="3"/><circle cx="160" cy="38" r="7" fill="${G}" stroke="${K}" stroke-width="3"/><circle cx="340" cy="38" r="7" fill="${G}" stroke="${K}" stroke-width="3"/>
    <ellipse cx="250" cy="274" rx="190" ry="222" fill="${GD}"/>
    <ellipse cx="250" cy="274" rx="180" ry="212" fill="${GN}"/>${beads}
    <ellipse cx="250" cy="246" rx="128" ry="136" fill="#F4F7F2" stroke="${G}" stroke-width="6"/>
    <path d="M150,330 H350 L336,352 H164 Z" fill="#B9C2CC" stroke="${K}" stroke-width="4"/>
    <path d="M176,330 C176,304 324,304 324,330 Z" fill="${WT}" stroke="${K}" stroke-width="3"/>
    <rect x="240" y="232" width="20" height="78" fill="#B9C2CC" stroke="${K}" stroke-width="3"/>
    <path d="M214,240 C214,226 286,226 286,240 Z" fill="#B9C2CC" stroke="${K}" stroke-width="3"/>
    <path d="M250,226 C250,170 250,150 250,138 M250,150 C226,160 206,196 200,236 M250,150 C274,160 294,196 300,236 M250,170 C236,186 226,216 222,250 M250,170 C264,186 274,216 278,250" fill="none" stroke="${WT}" stroke-width="7" stroke-linecap="round"/>
    <circle cx="250" cy="134" r="8" fill="${WT}"/>
    <text x="250" y="424" ${SERIF} font-size="34" fill="${G}" text-anchor="middle" letter-spacing="6">ROYALS</text>
    <text x="250" y="448" ${SANS} font-size="13" fill="${W}" text-anchor="middle" letter-spacing="3">KANSAS CITY · 1871</text>`;
  } },

  // Minnesota Twins: two loons on a lake, for the Twin Cities and the land of lakes.
  'minnesota_twins.png': { colors: ['#031F40', '#E20E32'],
    about: "Minneapolis and St. Paul face each other across the Mississippi as the Twin Cities, in a state of more than ten thousand lakes. Two common loons, Minnesota's state bird, swim face to face on a lake at dusk, inside an oval like a lake's shore.",
    svg: () => {
    const N = '#031F40', R = '#E20E32', K = '#111', W = '#fff', WT = '#2F6DB5';
    const loon = flip => `<g transform="${flip ? 'translate(500 0) scale(-1 1)' : ''}">
      <path d="M118,282 C120,262 150,252 186,256 C206,258 218,262 226,270 L214,292 C186,300 140,298 118,282 Z" fill="${K}"/>
      ${[[140, 268], [156, 266], [172, 268], [188, 270], [150, 280], [166, 280], [182, 282]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5" fill="${W}"/>`).join('')}
      <path d="M200,266 C204,236 206,216 216,206 C226,196 240,200 242,212 C244,224 236,236 230,262 Z" fill="${K}"/>
      <path d="M204,240 L230,238" stroke="${W}" stroke-width="3" stroke-dasharray="3 3"/>
      <path d="M240,210 L262,218 L240,218 Z" fill="${K}"/><circle cx="230" cy="208" r="3" fill="${R}"/></g>`;
    return `<ellipse cx="250" cy="250" rx="236" ry="176" fill="${N}"/>
    <ellipse cx="250" cy="250" rx="220" ry="160" fill="none" stroke="${R}" stroke-width="4"/>
    <clipPath id="mnc"><ellipse cx="250" cy="250" rx="200" ry="140"/></clipPath>
    <g clip-path="url(#mnc)"><rect x="40" y="100" width="420" height="300" fill="#F7B57A"/>
      <circle cx="250" cy="250" r="50" fill="#FCE38A"/>
      <path d="M40,214 L120,174 L170,200 L230,166 L290,198 L350,170 L460,212 V260 H40 Z" fill="#2E5A3A"/>
      <rect x="40" y="256" width="420" height="160" fill="${WT}"/>
      <path d="M60,318 Q90,310 120,318 T180,318 T240,318 T300,318 T360,318 T420,318" fill="none" stroke="#9CC8EE" stroke-width="3"/></g>
    ${loon(false)}${loon(true)}
    <text x="250" y="152" ${SERIF} font-size="44" fill="${N}" text-anchor="middle" letter-spacing="10" stroke="${W}" stroke-width="7" paint-order="stroke">TWINS</text>
    <text x="250" y="366" ${SANS} font-size="14" fill="${W}" text-anchor="middle" letter-spacing="2">MINNEAPOLIS · ST. PAUL · 1871</text>`;
  } },

  // ---------- Mid-Atlantic ----------
  // Washington Nationals: the Capitol dome on a postage stamp.
  'washington_nationals.png': { colors: ['#AB0003', '#11225B'],
    about: "The Capitol's cast-iron dome was finished in 1866, five years before the league began, and has stood over Washington ever since. It is engraved on a postage stamp, with cherry blossoms in the corners.",
    svg: () => {
    const R = '#AB0003', N = '#11225B', C = '#F6EFE2', K = '#1a1a1a', W = '#fff', P = '#F4B6C8';
    let edge = '';
    for (let x = 70; x <= 430; x += 24) edge += `<circle cx="${x}" cy="40" r="9" fill="#ddd"/><circle cx="${x}" cy="460" r="9" fill="#ddd"/>`;
    for (let y = 64; y <= 436; y += 24) edge += `<circle cx="58" cy="${y}" r="9" fill="#ddd"/><circle cx="442" cy="${y}" r="9" fill="#ddd"/>`;
    const blossom = (x, y) => `${[0, 72, 144, 216, 288].map(a => `<circle cx="${(x + 9 * Math.cos(a * Math.PI / 180)).toFixed(1)}" cy="${(y + 9 * Math.sin(a * Math.PI / 180)).toFixed(1)}" r="7" fill="${P}"/>`).join('')}<circle cx="${x}" cy="${y}" r="4" fill="#E06A8C"/>`;
    return `<rect x="58" y="40" width="384" height="420" fill="${C}"/>${edge}
    <rect x="84" y="66" width="332" height="368" fill="none" stroke="${N}" stroke-width="6"/>
    <rect x="96" y="78" width="308" height="250" fill="#DCE8F2"/>
    <path d="M150,300 H350 V320 H150 Z" fill="${W}" stroke="${N}" stroke-width="3"/>
    <rect x="166" y="260" width="168" height="42" fill="${W}" stroke="${N}" stroke-width="3"/>
    ${[178, 196, 214, 232, 250, 268, 286, 304, 322].map(x => `<path d="M${x},264 V300" stroke="${N}" stroke-width="2"/>`).join('')}
    <path d="M178,260 H322 L312,246 H188 Z" fill="${W}" stroke="${N}" stroke-width="3"/>
    <rect x="200" y="214" width="100" height="34" fill="${W}" stroke="${N}" stroke-width="3"/>
    <path d="M196,216 C196,160 304,160 304,216 Z" fill="${W}" stroke="${N}" stroke-width="3"/>
    <path d="M214,200 C222,180 278,180 286,200 M206,212 H294" fill="none" stroke="${N}" stroke-width="2"/>
    <rect x="240" y="150" width="20" height="20" fill="${W}" stroke="${N}" stroke-width="3"/><path d="M244,150 L250,130 L256,150 Z" fill="${N}"/>
    ${blossom(110, 92)}${blossom(390, 92)}${blossom(124, 112)}${blossom(376, 112)}
    <rect x="96" y="334" width="308" height="88" fill="${R}"/>
    <text x="250" y="376" ${SERIF} font-size="34" fill="${W}" text-anchor="middle" letter-spacing="3">NATIONALS</text>
    <text x="250" y="408" ${SANS} font-size="17" fill="${W}" text-anchor="middle" letter-spacing="5">WASHINGTON · 1871</text>`;
  } },

  // Charlotte Knights: a crowned chess knight, for the Queen City.
  'charlotte_knights.png': { colors: ['#00AFDB', '#C4CDE4'],
    about: "Charlotte was named for Queen Charlotte, wife of King George III, and is still called the Queen City. A chess knight wears her crown, cut as a single silhouette in the club's blue and silver.",
    svg: () => {
    const B = '#00AFDB', S = '#C4CDE4', N = '#0B3A5C', K = '#1a1a1a', G = '#F2C200';
    return `<path d="M150,440 H350 L336,404 H164 Z" fill="${N}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <rect x="170" y="384" width="160" height="22" rx="4" fill="${N}" stroke="${K}" stroke-width="4"/>
    <path d="M186,384 C186,334 214,306 226,282 C200,284 168,290 150,268 C138,252 146,232 164,226 L222,192 C232,160 250,140 278,132 L276,110 L300,128 C340,140 362,200 360,260 C358,320 340,356 320,384 Z" fill="${B}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M290,140 C326,160 344,206 342,256 C340,310 324,346 306,384" fill="none" stroke="${S}" stroke-width="14" stroke-linecap="round"/>
    <circle cx="246" cy="182" r="7" fill="${K}"/>
    <path d="M158,248 C166,252 174,252 180,248" stroke="${K}" stroke-width="4" fill="none"/>
    <path d="M236,112 L230,74 L254,96 L270,62 L286,96 L310,74 L304,112 Z" fill="${G}" stroke="${K}" stroke-width="5" stroke-linejoin="round" transform="rotate(14 270 96)"/>
    <text x="250" y="486" ${SANS} font-size="26" fill="${N}" text-anchor="middle" letter-spacing="6">CHARLOTTE KNIGHTS</text>`;
  } },

  // Baltimore Orioles: a Baltimore oriole on a baseball inside a ship's rope ring.
  'baltimore_orioles.png': { colors: ['#DF4601', '#000000'],
    about: "The Baltimore oriole was named for the orange and black of the Calverts, the Lords Baltimore who founded Maryland. One perches on a baseball inside a ring of ship's rope, for the city's harbor.",
    svg: () => {
    const O = '#DF4601', K = '#111', W = '#fff', RP = '#C9A46A', RD = '#8C6A3A';
    let rope = '';
    for (let i = 0; i < 48; i++) { const a = i * 7.5 * Math.PI / 180; rope += `<ellipse cx="${(250 + 206 * Math.cos(a)).toFixed(1)}" cy="${(250 + 206 * Math.sin(a)).toFixed(1)}" rx="16" ry="9" fill="${RP}" stroke="${RD}" stroke-width="2" transform="rotate(${(i * 7.5 + 45).toFixed(1)} ${(250 + 206 * Math.cos(a)).toFixed(1)} ${(250 + 206 * Math.sin(a)).toFixed(1)})"/>`; }
    return `<circle cx="250" cy="250" r="226" fill="${K}"/>${rope}
    <circle cx="250" cy="250" r="186" fill="${K}"/>
    ${ring('BALTIMORE', 152, { size: 36, spacing: 8, fill: O })}${ring('ORIOLES · 1871', 152, { size: 26, bottom: true, spacing: 6, fill: O })}
    ${baseball(250, 270, 84, K)}
    <path d="M196,214 C206,180 236,166 268,170 C298,174 318,196 322,222 L382,206 L330,240 C316,256 290,262 266,260 C236,258 210,244 196,214 Z" fill="${O}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M196,214 C200,184 222,166 250,166 C238,180 234,200 238,220 C222,226 206,224 196,214 Z" fill="${K}"/>
    <path d="M262,196 C290,192 314,206 324,226 C300,230 278,222 262,210 Z" fill="${K}"/>
    <path d="M276,204 L290,216 M292,202 L304,216" stroke="${W}" stroke-width="4"/>
    <path d="M198,200 L174,208 L198,214 Z" fill="#9AA3AB" stroke="${K}" stroke-width="2"/>
    <circle cx="216" cy="196" r="4" fill="${W}"/>
    <path d="M246,258 L242,272 M264,258 L268,272" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`;
  } },

  // Richmond Flying Squirrels: a flying squirrel gliding over an acorn.
  'richmond_flying_squirrels.png': { colors: ['#D31245', '#BABCBE'],
    about: "The southern flying squirrel glides from tree to tree through the oak woods along Richmond's James River, steering with the furred skin stretched between its legs. One sails over the city's name.",
    svg: () => {
    const R = '#D31245', G = '#BABCBE', BR = '#8A6E58', BL = '#C9AE94', K = '#1a1a1a', W = '#fff';
    return `<ellipse cx="250" cy="330" rx="34" ry="64" fill="${BR}" stroke="${K}" stroke-width="5"/><path d="M234,290 C230,320 232,350 240,380 M266,290 C270,320 268,350 260,380" stroke="#6E5644" stroke-width="3" fill="none"/>
    <path d="M250,96 C300,96 330,126 336,150 L420,176 C440,182 444,206 426,214 L356,240 C350,278 320,300 290,306 L330,360 C316,372 296,368 286,356 L250,318 L214,356 C204,368 184,372 170,360 L210,306 C180,300 150,278 144,240 L74,214 C56,206 60,182 80,176 L164,150 C170,126 200,96 250,96 Z" fill="${BR}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M200,180 C214,236 286,236 300,180 C300,240 286,286 250,290 C214,286 200,240 200,180 Z" fill="${BL}"/>
    <path d="M226,98 L214,62 L242,90 Z M274,98 L286,62 L258,90 Z" fill="${BR}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="226" cy="140" r="13" fill="${K}"/><circle cx="274" cy="140" r="13" fill="${K}"/><circle cx="230" cy="136" r="4" fill="${W}"/><circle cx="278" cy="136" r="4" fill="${W}"/>
    <path d="M240,164 L250,174 L260,164 Z" fill="${K}"/><path d="M250,174 V182 M250,182 C244,188 236,186 234,180 M250,182 C256,188 264,186 266,180" stroke="${K}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M226,180 L196,174 M226,186 L198,190 M274,180 L304,174 M274,186 L302,190" stroke="${K}" stroke-width="2"/>
    <path d="M250,306 C246,340 226,366 198,380 C226,388 256,374 272,346 C266,334 258,320 250,306 Z" fill="${BR}" stroke="${K}" stroke-width="4" opacity="0"/>
    <text x="250" y="420" font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold" font-size="50" fill="${R}" text-anchor="middle" stroke="${K}" stroke-width="3" textLength="400" lengthAdjust="spacingAndGlyphs">Flying Squirrels</text>
    <text x="250" y="462" ${SANS} font-size="22" fill="${K}" text-anchor="middle" letter-spacing="10">RICHMOND · 1871</text>`;
  } },

  // ---------- Southeast ----------
  // Nashville Sounds: the badge is a guitar body, for Music City.
  'nashville_sounds.png': { colors: ['#DD052B', '#19235F'],
    about: "Nashville is Music City, home of the Grand Ole Opry and the country-music business, so the badge is the body of an acoustic guitar, its sound hole a baseball.",
    svg: () => {
    const R = '#DD052B', N = '#19235F', WD = '#D9A45B', WDD = '#9A6A2E', K = '#1a1a1a', W = '#fff';
    const body = 'M250,128 C300,128 330,150 330,190 C330,218 316,232 316,250 C316,268 350,282 350,340 C350,410 300,456 250,456 C200,456 150,410 150,340 C150,282 184,268 184,250 C184,232 170,218 170,190 C170,150 200,128 250,128 Z';
    return `<rect x="234" y="20" width="32" height="140" rx="6" fill="#5A3418" stroke="${K}" stroke-width="4"/>
    <rect x="226" y="10" width="48" height="40" rx="8" fill="#3E2412" stroke="${K}" stroke-width="4"/>
    ${[24, 36].map(y => `<circle cx="220" cy="${y}" r="5" fill="#C9CDD2"/><circle cx="280" cy="${y}" r="5" fill="#C9CDD2"/>`).join('')}
    <path d="${body}" fill="${WD}" stroke="${K}" stroke-width="6"/>
    <path d="${body}" fill="none" stroke="${N}" stroke-width="10" transform="translate(250 290) scale(0.94) translate(-250 -290)"/>
    ${baseball(250, 300, 46, K)}
    <rect x="214" y="384" width="72" height="14" rx="4" fill="#3E2412"/>
    <path d="M243,160 V384 M250,160 V384 M257,160 V384" stroke="#E8E0D0" stroke-width="1.5"/>
    <text x="250" y="192" ${SERIF} font-size="18" fill="${N}" text-anchor="middle" letter-spacing="1">NASHVILLE</text>
    <rect x="130" y="414" width="240" height="0"/>
    <text x="250" y="374" ${SANS} font-size="30" fill="${R}" text-anchor="middle" letter-spacing="4" stroke="${W}" stroke-width="5" paint-order="stroke">SOUNDS</text>
    <text x="250" y="432" ${SANS} font-size="16" fill="${N}" text-anchor="middle" letter-spacing="5">1871</text>`;
  } },

  // New Orleans Pelicans: a brown pelican inside French Quarter ironwork.
  'new_orleans_pelicans.png': { colors: ['#EF4923', '#203468'],
    about: "The brown pelican is Louisiana's state bird and stands on the state flag. One perches inside a frame of the lacy wrought-iron balconies of the French Quarter.",
    svg: () => {
    const O = '#EF4923', N = '#203468', BR = '#8C6A4F', BL = '#D9C2A6', K = '#1a1a1a', W = '#fff', Y = '#F2B233';
    let iron = '';
    for (let i = 0; i < 9; i++) { const x = 96 + i * 38.5; iron += `<path d="M${x},96 V404" stroke="${N}" stroke-width="5"/><path d="M${x},140 c12,0 12,20 0,20 c-12,0 -12,20 0,20" fill="none" stroke="${N}" stroke-width="3"/>`; }
    return `<rect x="60" y="60" width="380" height="380" rx="24" fill="${N}"/>
    <rect x="80" y="80" width="340" height="340" rx="14" fill="#F7EAD8"/>
    ${iron}
    <path d="M80,100 C150,70 350,70 420,100" fill="none" stroke="${N}" stroke-width="8"/>
    ${[0, 1, 2, 3].map(i => `<path d="M${130 + i * 80},84 c-18,22 18,22 0,0 Z" fill="none" stroke="${N}" stroke-width="4"/>`).join('')}
    <rect x="80" y="300" width="340" height="16" fill="${N}"/>
    <path d="M200,296 C190,236 206,200 236,196 C256,194 270,206 272,224 L268,296 Z" fill="${BR}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M222,204 C220,168 238,140 262,138 C284,136 294,154 290,170 C286,186 270,190 262,186" fill="none" stroke="${K}" stroke-width="20" stroke-linecap="round"/>
    <path d="M222,204 C220,168 238,140 262,138 C284,136 294,154 290,170 C286,186 270,190 262,186" fill="none" stroke="${BL}" stroke-width="13" stroke-linecap="round"/>
    <path d="M282,162 L366,190 L352,200 L286,182 Z" fill="${Y}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M286,182 C306,206 330,210 352,200" fill="#E7A23B" stroke="${K}" stroke-width="3"/>
    <circle cx="274" cy="156" r="4" fill="${K}"/>
    <path d="M216,296 L210,314 M250,296 L252,314" stroke="${O}" stroke-width="6" stroke-linecap="round"/>
    <rect x="80" y="340" width="340" height="70" fill="${O}"/>
    <text x="250" y="374" ${SERIF} font-size="32" fill="${W}" text-anchor="middle" letter-spacing="3">PELICANS</text>
    <text x="250" y="400" ${SANS} font-size="16" fill="${W}" text-anchor="middle" letter-spacing="4">NEW ORLEANS · 1871</text>`;
  } },

  // Miami Marlins: a leaping marlin in an Art Deco sunburst.
  'miami_marlins.png': { colors: ['#00A3E0', '#EF3340'],
    about: "The blue marlin, the great sport fish of the Florida Straits, leaps from the sea inside a stepped Art Deco sunburst like the facades of Miami Beach.",
    svg: () => {
    const B = '#00A3E0', R = '#EF3340', N = '#0B2A4A', K = '#1a1a1a', W = '#fff', Y = '#FFD166';
    let rays = '';
    for (let i = 0; i < 13; i++) { const a = Math.PI + i * Math.PI / 12; rays += `<path d="M250,300 L${(250 + 230 * Math.cos(a - 0.05)).toFixed(1)},${(300 + 230 * Math.sin(a - 0.05)).toFixed(1)} L${(250 + 230 * Math.cos(a + 0.05)).toFixed(1)},${(300 + 230 * Math.sin(a + 0.05)).toFixed(1)} Z" fill="${i % 2 ? Y : '#FFB347'}"/>`; }
    return `<path d="M40,300 A210,210 0 0 1 460,300 Z" fill="${R}"/>
    <clipPath id="mic2"><path d="M56,300 A194,194 0 0 1 444,300 Z"/></clipPath>
    <g clip-path="url(#mic2)"><rect x="40" y="60" width="420" height="260" fill="#FFE8B0"/>${rays}<circle cx="250" cy="300" r="70" fill="${R}"/></g>
    <path d="M40,300 H460 V330 H430 V350 H400 V370 H100 V350 H70 V330 H40 Z" fill="${N}"/>
    <path d="M150,246 C190,180 260,150 330,162 L410,120 L372,176 C380,200 372,226 350,240 L380,282 L330,252 C300,268 260,276 220,270 L196,300 L196,262 C178,258 162,254 150,246 Z" fill="${B}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M220,190 L236,150 L262,170 L284,142 L300,166 Z" fill="${N}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M176,250 C220,262 270,262 320,246" fill="none" stroke="${W}" stroke-width="5"/>
    <circle cx="336" cy="190" r="6" fill="${K}"/>
    <path d="M120,300 Q150,288 180,300 T240,300 T300,300 T360,300 T400,300" fill="none" stroke="${W}" stroke-width="5"/>
    <text x="250" y="408" ${SANS} font-size="48" fill="${N}" text-anchor="middle" letter-spacing="8">MARLINS</text>
    <text x="250" y="446" ${SANS} font-size="20" fill="${B}" text-anchor="middle" letter-spacing="12">MIAMI · 1871</text>`;
  } },

  // Tampa Bay Rays: a cigar-box label, for the cigar makers of Ybor City.
  'tampa_bay_rays.png': { colors: ['#092C5C', '#8FBCE6'],
    about: "Tampa was the Cigar City: from the 1880s its Ybor City factories rolled millions of cigars a year. The badge is a cigar-box label, with the Gulf sun's rays over the bay and gold medallions in the corners.",
    svg: () => {
    const N = '#092C5C', LB = '#8FBCE6', G = '#D4AF37', GD = '#9C7A1E', K = '#1a1a1a', C = '#FBF3DF', W = '#fff';
    const medal = (x, y) => `<circle cx="${x}" cy="${y}" r="30" fill="${G}" stroke="${GD}" stroke-width="4"/><circle cx="${x}" cy="${y}" r="20" fill="none" stroke="${GD}" stroke-width="2"/>${star(x, y, 12, GD)}`;
    let rays = '';
    for (let i = 0; i < 11; i++) { const a = Math.PI + (i + 0.5) * Math.PI / 11; rays += `<path d="M250,270 L${(250 + 160 * Math.cos(a - 0.06)).toFixed(1)},${(270 + 160 * Math.sin(a - 0.06)).toFixed(1)} L${(250 + 160 * Math.cos(a + 0.06)).toFixed(1)},${(270 + 160 * Math.sin(a + 0.06)).toFixed(1)} Z" fill="#FFD166"/>`; }
    return `<rect x="30" y="80" width="440" height="340" rx="10" fill="${N}" stroke="${G}" stroke-width="8"/>
    <rect x="52" y="102" width="396" height="296" rx="6" fill="${C}" stroke="${G}" stroke-width="3"/>
    <clipPath id="tbc"><path d="M110,270 A140,140 0 0 1 390,270 Z"/></clipPath>
    <path d="M110,270 A140,140 0 0 1 390,270 Z" fill="${LB}" transform="translate(250 270) scale(0.82) translate(-250 -270)"/>
    <g clip-path="url(#tbc)" transform="translate(250 270) scale(0.82) translate(-250 -270)">${rays}<circle cx="250" cy="270" r="40" fill="#FFB347"/></g>
    <path d="M110,270 H390" stroke="${N}" stroke-width="4"/>
    <path d="M120,284 Q150,276 180,284 T240,284 T300,284 T360,284 T380,284" fill="none" stroke="${LB}" stroke-width="4"/>
    ${medal(92, 142)}${medal(408, 142)}
    <path d="M70,304 H430 L416,340 L430,376 H70 L84,340 Z" fill="${N}" stroke="${G}" stroke-width="4"/>
    <text x="250" y="352" ${SERIF} font-size="40" fill="${G}" text-anchor="middle" letter-spacing="10">RAYS</text>
    <text x="250" y="148" ${SERIF} font-size="24" fill="${N}" text-anchor="middle" letter-spacing="5">TAMPA BAY</text>
    <text x="250" y="390" ${SANS} font-size="13" fill="${G}" text-anchor="middle" letter-spacing="4">FINEST QUALITY · 1871</text>`;
  } },

  // Atlanta Braves: the phoenix from the city seal, rising from the flames.
  'atlanta_braves.png': { colors: ['#002D59', '#D0043C'],
    about: "Atlanta was burned in 1864 and rebuilt so fast that its seal shows a phoenix rising from the flames, with the motto Resurgens, rising again. The phoenix spreads its wings over the fire above the city's name.",
    svg: () => {
    const N = '#002D59', R = '#D0043C', O = '#F28C1B', Y = '#FFD166', K = '#1a1a1a';
    const wing = flip => `<g transform="${flip ? 'translate(500 0) scale(-1 1)' : ''}"><path d="M240,200 C200,150 140,120 60,120 C90,140 104,158 110,176 C84,176 66,186 54,200 C84,200 104,206 116,218 C96,228 84,244 80,262 C130,244 190,246 236,256 Z" fill="${R}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M200,176 C170,160 130,150 96,150 M206,210 C170,200 136,200 108,204 M212,238 C176,236 140,240 112,250" fill="none" stroke="${O}" stroke-width="5" stroke-linecap="round"/></g>`;
    return `${wing(false)}${wing(true)}
    <path d="M226,210 C222,170 236,140 250,128 C264,140 278,170 274,210 C278,250 266,290 250,306 C234,290 222,250 226,210 Z" fill="${R}" stroke="${K}" stroke-width="5"/>
    <path d="M250,128 C240,108 244,90 256,78 C254,96 266,104 272,118 C262,116 256,122 250,128 Z" fill="${O}" stroke="${K}" stroke-width="3"/>
    <path d="M244,138 L232,146 L246,150 Z" fill="${Y}" stroke="${K}" stroke-width="2"/><circle cx="254" cy="140" r="3.5" fill="${K}"/>
    <path d="M190,378 C176,340 196,320 206,300 C208,320 222,330 226,318 C224,296 238,280 250,266 C262,280 276,296 274,318 C278,330 292,320 294,300 C304,320 324,340 310,378 Z" fill="${O}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M222,378 C214,354 228,340 236,328 C240,344 248,348 250,336 C254,348 262,344 264,328 C272,340 286,354 278,378 Z" fill="${Y}"/>
    <rect x="80" y="372" width="340" height="12" rx="6" fill="${N}"/>
    <text x="250" y="436" ${SERIF} font-size="50" fill="${N}" text-anchor="middle" letter-spacing="10">ATLANTA</text>
    <text x="250" y="470" ${SANS} font-size="18" fill="${R}" text-anchor="middle" letter-spacing="8">RESURGENS · 1871</text>`;
  } },

  // ---------- Texas ----------
  // Oklahoma City Comets: a comet-shaped badge streaking over the plains.
  'oklahoma_city_comets.png': { colors: ['#005DAA', '#89D1F4'],
    about: "A comet streaks across the wide night sky over the Oklahoma plains, the badge itself cut in its shape, the head a baseball and the tail the club's name.",
    svg: () => {
    const B = '#005DAA', LB = '#89D1F4', N = '#0A2A55', K = '#1a1a1a', W = '#fff', Y = '#FFE14D';
    const tail = 'M140,250 C190,170 300,120 470,100 C400,140 380,160 372,176 C420,170 450,176 470,184 C410,204 380,218 360,234 C400,240 430,252 450,268 C360,280 260,306 140,320 Z';
    return `<path d="${tail}" fill="${B}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M180,252 C230,200 320,166 430,148 M190,282 C260,262 330,250 420,252" fill="none" stroke="${LB}" stroke-width="6" stroke-linecap="round"/>
    ${[[360, 120], [420, 214], [300, 300], [440, 290]].map(([x, y]) => star(x, y, 6, W)).join('')}
    <circle cx="140" cy="284" r="92" fill="${Y}" opacity="0.35"/>
    ${baseball(140, 284, 72, K)}
    <text x="320" y="238" ${SANS} font-size="44" fill="${W}" text-anchor="middle" letter-spacing="4" stroke="${N}" stroke-width="6" paint-order="stroke">COMETS</text>
    <path d="M60,410 C150,380 250,380 330,396 C380,406 420,404 460,392 V440 H60 Z" fill="#C98A4B"/>
    <text x="260" y="432" ${SANS} font-size="20" fill="${N}" text-anchor="middle" letter-spacing="6">OKLAHOMA CITY · 1871</text>`;
  } },

  // Houston Astros: a NASA-style mission patch, for Space City.
  'houston_astros.png': { colors: ['#002D62', '#EB6E1F'],
    about: "Houston became Space City when NASA put Mission Control there, and every Apollo flight answered to it. The badge is a mission patch: a rocket climbing out of orbit around the earth, in navy and orange.",
    svg: () => {
    const N = '#002D62', O = '#EB6E1F', K = '#1a1a1a', W = '#fff', E = '#3A7BD5', S = '#C9CDD2';
    return `<path d="M250,24 C360,24 460,110 460,250 C460,390 360,476 250,476 C140,476 40,390 40,250 C40,110 140,24 250,24 Z" fill="${O}"/>
    <path d="M250,40 C350,40 444,120 444,250 C444,380 350,460 250,460 C150,460 56,380 56,250 C56,120 150,40 250,40 Z" fill="${N}"/>
    ${[[110, 140], [380, 110], [400, 230], [100, 260], [160, 90], [330, 70]].map(([x, y]) => star(x, y, 5, W)).join('')}
    <clipPath id="hoc"><path d="M250,40 C350,40 444,120 444,250 C444,380 350,460 250,460 C150,460 56,380 56,250 C56,120 150,40 250,40 Z"/></clipPath>
    <g clip-path="url(#hoc)"><circle cx="250" cy="520" r="200" fill="${E}"/><path d="M110,380 C160,360 200,372 240,350 C280,330 330,340 380,322" fill="none" stroke="#5FAF6A" stroke-width="16" stroke-linecap="round"/></g>
    <ellipse cx="250" cy="236" rx="170" ry="54" fill="none" stroke="${O}" stroke-width="6" transform="rotate(-20 250 236)"/>
    <g transform="rotate(30 250 220)">
    <path d="M250,100 C270,124 278,160 276,220 H224 C222,160 230,124 250,100 Z" fill="${W}" stroke="${K}" stroke-width="5"/>
    <circle cx="250" cy="160" r="12" fill="${E}" stroke="${K}" stroke-width="3"/>
    <path d="M224,196 L200,236 H226 Z M276,196 L300,236 H274 Z" fill="${O}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <rect x="232" y="220" width="36" height="14" fill="${S}" stroke="${K}" stroke-width="3"/>
    <path d="M236,236 C232,262 250,284 250,300 C250,284 268,262 264,236 Z" fill="#FFD166" stroke="${O}" stroke-width="3"/></g>
    ${ring('HOUSTON', 176, { size: 34, spacing: 12 })}
    <text x="250" y="424" ${SANS} font-size="30" fill="${W}" text-anchor="middle" letter-spacing="8">ASTROS</text>`;
  } },

  // San Antonio Missions: the badge is the Alamo's curved facade.
  'san_antonio_missions.png': { colors: ['#002E5F', '#D5B079'],
    about: "San Antonio grew around its Spanish missions, and the most famous, the Alamo, is remembered for the siege of 1836. The badge is the mission's stone facade, with its curved parapet and arched door.",
    svg: () => {
    const N = '#002E5F', T = '#D5B079', ST = '#E9D9B6', SD = '#B89B6A', K = '#1a1a1a', W = '#fff';
    const fac = 'M60,460 V220 H120 V190 H170 C180,150 200,120 220,112 C232,90 268,90 280,112 C300,120 320,150 330,190 H380 V220 H440 V460 Z';
    return `<path d="${fac}" fill="${N}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M80,460 V236 H136 V206 H184 C192,168 210,142 228,134 C238,116 262,116 272,134 C290,142 308,168 316,206 H364 V236 H420 V460 Z" fill="${ST}"/>
    <path d="M200,460 V330 C200,290 300,290 300,330 V460 Z" fill="${N}"/>
    <path d="M140,300 V260 H170 V300 Z M330,300 V260 H360 V300 Z" fill="${SD}" stroke="${K}" stroke-width="3"/>
    <path d="M140,388 V340 H170 V388 Z M330,388 V340 H360 V388 Z" fill="${SD}" stroke="${K}" stroke-width="3"/>
    <path d="M234,216 C234,196 266,196 266,216 V236 H234 Z" fill="${SD}" stroke="${K}" stroke-width="3"/>
    <rect x="80" y="236" width="340" height="10" fill="${SD}"/>
    <text x="250" y="182" ${SERIF} font-size="22" fill="${N}" text-anchor="middle" letter-spacing="3">1871</text>
    <rect x="40" y="380" width="420" height="80" fill="${T}" stroke="${K}" stroke-width="5"/>
    <text x="250" y="420" ${SERIF} font-size="38" fill="${N}" text-anchor="middle" letter-spacing="6">MISSIONS</text>
    <text x="250" y="448" ${SANS} font-size="17" fill="${N}" text-anchor="middle" letter-spacing="8">SAN ANTONIO</text>`;
  } },

  // ---------- Pacific ----------
  // Seattle Mariners: the Space Needle and Mount Rainier seen through a ship's brass porthole.
  'seattle_mariners.png': { colors: ['#0C2C56', '#005C5C'],
    about: "Seattle is a port city on Puget Sound, so the badge is a ship's brass porthole, looking out at the Space Needle and Mount Rainier across the water.",
    svg: () => {
    const N = '#0C2C56', T = '#005C5C', BR = '#C9A04A', BD = '#8A6A2A', K = '#1a1a1a', W = '#fff', S = '#E8EEF2';
    let bolts = '';
    for (let i = 0; i < 10; i++) { const a = i * 36 * Math.PI / 180; bolts += `<circle cx="${(250 + 206 * Math.cos(a)).toFixed(1)}" cy="${(250 + 206 * Math.sin(a)).toFixed(1)}" r="11" fill="${BD}" stroke="${K}" stroke-width="3"/><path d="M${(250 + 206 * Math.cos(a) - 6).toFixed(1)},${(250 + 206 * Math.sin(a)).toFixed(1)} h12" stroke="${K}" stroke-width="2"/>`; }
    return `<circle cx="250" cy="250" r="238" fill="${BR}" stroke="${K}" stroke-width="6"/>${bolts}
    <circle cx="250" cy="250" r="176" fill="${BD}" stroke="${K}" stroke-width="5"/>
    <clipPath id="sec"><circle cx="250" cy="250" r="162"/></clipPath>
    <g clip-path="url(#sec)"><rect x="80" y="80" width="340" height="340" fill="#BFE0F2"/>
      <path d="M150,280 L250,170 L290,206 L310,192 L380,280 Z" fill="#8EA4B8"/><path d="M226,196 L250,170 L274,192 L262,200 L250,190 L238,204 Z" fill="${W}"/>
      <rect x="80" y="276" width="340" height="150" fill="${T}"/>
      <path d="M90,296 Q110,288 130,296 T170,296 T210,296 T250,296 T290,296 T330,296 T370,296 T410,296" fill="none" stroke="${W}" stroke-width="4"/>
      <path d="M150,282 V150 M154,282 V150" stroke="${N}" stroke-width="4"/>
      <path d="M112,140 C112,126 192,126 192,140 C192,150 112,150 112,140 Z" fill="${S}" stroke="${N}" stroke-width="4"/>
      <path d="M124,146 L140,200 M180,146 L164,200 M144,200 H160" stroke="${N}" stroke-width="4" fill="none"/>
      <path d="M152,126 V104" stroke="${N}" stroke-width="4"/>
      <path d="M140,200 L146,282 M164,200 L158,282" stroke="${N}" stroke-width="4"/>
      <text x="250" y="336" ${SERIF} font-size="30" fill="${W}" text-anchor="middle" letter-spacing="5">MARINERS</text>
      <text x="250" y="362" ${SANS} font-size="14" fill="${W}" text-anchor="middle" letter-spacing="4">SEATTLE · 1871</text></g>
    <circle cx="250" cy="250" r="162" fill="none" stroke="${K}" stroke-width="5"/>
    <path d="M150,130 C176,108 210,96 240,96" fill="none" stroke="${W}" stroke-width="8" stroke-linecap="round" opacity="0.5"/>`;
  } },

  // Vancouver Canadians: an orca breaching below the North Shore mountains, on a vintage luggage label.
  'vancouver_canadians.png': { colors: ['#D50032', '#FFFFFF'],
    about: "Orcas hunt the waters off Vancouver beneath the North Shore mountains. One breaches on a vintage travel label, the kind stuck on steamer trunks bound for the Pacific, in Canada's red and white.",
    svg: () => {
    const R = '#D50032', K = '#111', W = '#fff', C = '#FFF6E5', M = '#3E5A6E', SEA = '#2F6DB5';
    return `<path d="M60,90 L440,60 L460,410 L40,440 Z" fill="${R}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M80,110 L422,84 L438,392 L60,418 Z" fill="${C}"/>
    <clipPath id="vac"><path d="M80,110 L422,84 L438,392 L60,418 Z"/></clipPath>
    <g clip-path="url(#vac)"><rect x="40" y="80" width="420" height="360" fill="#F8D9B6"/>
      <g transform="translate(0 40)"><path d="M40,260 L120,170 L170,210 L230,140 L300,214 L350,170 L460,250 V300 H40 Z" fill="${M}"/>
      <path d="M216,156 L230,140 L246,158 L236,164 Z M110,182 L120,170 L130,180 Z" fill="${W}"/></g>
      <rect x="40" y="286" width="420" height="160" fill="${SEA}"/>
      <path d="M50,306 Q80,298 110,306 T170,306 T230,306 T290,306 T350,306 T410,306 T470,306" fill="none" stroke="${W}" stroke-width="4"/></g>
    <path d="M150,316 C170,250 230,214 300,222 C330,226 350,240 356,258 L392,240 L374,276 L396,300 L350,286 C320,312 270,322 220,316 C196,326 170,330 150,316 Z" fill="${K}" stroke="${K}" stroke-width="3"/>
    <path d="M246,222 L258,184 L280,224 Z" fill="${K}"/>
    <path d="M196,300 C220,310 270,308 300,294 C280,300 230,302 196,300 Z" fill="${W}"/>
    <ellipse cx="200" cy="262" rx="16" ry="8" fill="${W}" transform="rotate(-20 200 262)"/>
    <path d="M300,268 C312,262 324,264 332,272" fill="none" stroke="#9AA3AB" stroke-width="6"/>
    <text x="250" y="380" ${SERIF} font-size="40" fill="${W}" text-anchor="middle" letter-spacing="4" transform="rotate(-4 250 370)">VANCOUVER</text>
    <rect x="150" y="452" width="0" height="0"/>
    <text x="250" y="172" ${SANS} font-size="24" fill="${R}" text-anchor="middle" letter-spacing="6" transform="rotate(-4 250 160)">CANADIANS · 1871</text>`;
  } },

  // Los Angeles Dodgers: a Hollywood theater marquee lit up with the club's name.
  'los_angeles_dodgers.png': { colors: ['#005A9C', '#FFFFFF'],
    about: "Los Angeles is the home of the movies, so the club's name goes up in lights on a Hollywood theater marquee, with palm trees on either side.",
    svg: () => {
    const B = '#005A9C', K = '#111', W = '#fff', Y = '#FFE14D', G = '#D4AF37', PG = '#2E7D4F', R = '#C8102E';
    let bulbs = '';
    for (let x = 96; x <= 404; x += 22) bulbs += `<circle cx="${x}" cy="196" r="6" fill="${Y}" stroke="${G}" stroke-width="2"/><circle cx="${x}" cy="344" r="6" fill="${Y}" stroke="${G}" stroke-width="2"/>`;
    for (let y = 218; y <= 322; y += 22) bulbs += `<circle cx="84" cy="${y}" r="6" fill="${Y}" stroke="${G}" stroke-width="2"/><circle cx="416" cy="${y}" r="6" fill="${Y}" stroke="${G}" stroke-width="2"/>`;
    const palm = (x, flip) => `<g transform="translate(${x} 0) ${flip ? 'scale(-1 1)' : ''}"><path d="M0,470 C4,400 2,330 -8,260" fill="none" stroke="#8A6A4A" stroke-width="12" stroke-linecap="round"/>${[-60, -25, 10, 45, 80].map(a => `<path d="M-8,262 q${30 * Math.cos(a * Math.PI / 180)},${-30 + 30 * Math.sin(a * Math.PI / 180)} ${60 * Math.cos(a * Math.PI / 180)},${10 + 50 * Math.sin(a * Math.PI / 180)}" fill="none" stroke="${PG}" stroke-width="10" stroke-linecap="round"/>`).join('')}</g>`;
    return `${palm(42, false)}${palm(458, true)}
    <path d="M120,180 L180,60 H320 L380,180 Z" fill="${B}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <text x="250" y="132" ${SERIF} font-size="30" fill="${W}" text-anchor="middle" letter-spacing="4">LOS ANGELES</text>
    <text x="250" y="166" ${SANS} font-size="16" fill="${Y}" text-anchor="middle" letter-spacing="6">NOW PLAYING</text>
    <rect x="70" y="180" width="360" height="180" rx="12" fill="${K}" stroke="${G}" stroke-width="6"/>${bulbs}
    <rect x="104" y="214" width="292" height="112" fill="${W}"/>
    <text x="250" y="290" ${SANS} font-size="54" fill="${B}" text-anchor="middle" letter-spacing="1" textLength="260" lengthAdjust="spacingAndGlyphs">DODGERS</text>
    <path d="M150,360 H350 L330,410 H170 Z" fill="${R}" stroke="${K}" stroke-width="5"/>
    <text x="250" y="394" ${SANS} font-size="22" fill="${W}" text-anchor="middle" letter-spacing="8">1871</text>`;
  } },

  // San Diego Padres: a mission bell on its shepherd's-crook post, as along El Camino Real.
  'san_diego_padres.png': { colors: ['#2F241D', '#FFC425'],
    about: "San Diego began in 1769 with the first of California's Spanish missions, founded by the Franciscan padres. The bell hangs from the shepherd's-crook post that marks El Camino Real, the old road linking the missions, under a roof of red clay tiles.",
    svg: () => {
    const BR = '#2F241D', Y = '#FFC425', BZ = '#A97B3B', BD = '#6E4F24', K = '#1a1a1a', TL = '#C4532D', ST = '#F2E6CF';
    let tiles = '';
    for (let i = 0; i < 9; i++) tiles += `<path d="M${74 + i * 40},120 C${74 + i * 40},92 ${114 + i * 40},92 ${114 + i * 40},120" fill="${TL}" stroke="${K}" stroke-width="3"/>`;
    return `<path d="M60,120 H440 V420 C440,440 420,460 400,460 H100 C80,460 60,440 60,420 Z" fill="${ST}" stroke="${BR}" stroke-width="8"/>
    <path d="M50,124 L250,40 L450,124 Z" fill="${TL}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>${tiles}
    <path d="M190,430 V180 C190,140 220,124 250,124 C290,124 314,148 314,180 V196" fill="none" stroke="${BR}" stroke-width="14" stroke-linecap="round"/>
    <path d="M314,196 V214" stroke="${BR}" stroke-width="5"/>
    <path d="M290,214 H338 C338,236 346,250 354,270 H274 C282,250 290,236 290,214 Z" fill="${BZ}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <rect x="268" y="268" width="92" height="10" rx="3" fill="${BD}" stroke="${K}" stroke-width="3"/>
    <circle cx="314" cy="286" r="8" fill="${BD}" stroke="${K}" stroke-width="3"/>
    <rect x="160" y="420" width="60" height="16" rx="4" fill="${BR}"/>
    <text x="320" y="336" ${SERIF} font-size="40" fill="${BR}" text-anchor="middle" letter-spacing="3">PADRES</text>
    <text x="320" y="370" ${SANS} font-size="17" fill="${BR}" text-anchor="middle" letter-spacing="3">SAN DIEGO</text>
    <text x="320" y="398" ${SANS} font-size="16" fill="${BZ}" text-anchor="middle" letter-spacing="6">1871</text>`;
  } },

  // San Francisco Giants: the front of a cable car with the club's name on its destination sign.
  'san_francisco_giants.png': { colors: ['#EE712A', '#1D1D1B'],
    about: "San Francisco's cable cars first climbed Clay Street in 1873, two years after the league began, and still ride the city's hills. The badge is the front of a cable car, the club's name on its destination sign.",
    svg: () => {
    const O = '#EE712A', K = '#1D1D1B', W = '#fff', R = '#B5261E', C = '#F3E3C3', G = '#D4AF37';
    return `<path d="M90,110 C90,70 410,70 410,110 V430 H90 Z" fill="${R}" stroke="${K}" stroke-width="6"/>
    <rect x="70" y="96" width="360" height="22" rx="8" fill="${K}"/>
    <rect x="118" y="126" width="264" height="56" rx="8" fill="${K}"/>
    <text x="250" y="168" ${SANS} font-size="42" fill="${O}" text-anchor="middle" letter-spacing="6">GIANTS</text>
    <rect x="110" y="196" width="130" height="110" rx="6" fill="#BFE0F2" stroke="${K}" stroke-width="5"/>
    <rect x="260" y="196" width="130" height="110" rx="6" fill="#BFE0F2" stroke="${K}" stroke-width="5"/>
    <path d="M110,252 H240 M260,252 H390" stroke="${K}" stroke-width="3"/>
    <rect x="96" y="318" width="308" height="60" fill="${C}" stroke="${K}" stroke-width="4"/>
    <text x="250" y="346" ${SERIF} font-size="22" fill="${R}" text-anchor="middle" letter-spacing="3">SAN FRANCISCO</text>
    <text x="250" y="370" ${SANS} font-size="15" fill="${K}" text-anchor="middle" letter-spacing="5">CLAY ST. · 1871</text>
    <circle cx="250" cy="404" r="16" fill="#FFF3A0" stroke="${K}" stroke-width="4"/>
    <rect x="70" y="428" width="360" height="18" rx="6" fill="${K}"/>
    <circle cx="140" cy="456" r="18" fill="${K}"/><circle cx="360" cy="456" r="18" fill="${K}"/>
    <path d="M60,476 H440" stroke="#8C8C8C" stroke-width="6"/>
    <path d="M250,96 V40" stroke="${K}" stroke-width="5"/><path d="M80,40 H420" stroke="#8C8C8C" stroke-width="4"/>`;
  } },

  // ---------- Japan and Korea (the last NPB and KBO clubs) ----------
  // Fukuoka Hawks: a hawk diving across a rising sun over a block wordmark.
  'fukuoka_hawks.png': { colors: ['#091F40', '#EF4923'],
    about: "Fukuoka faces the sea at the western end of Japan, where the sun sets last. A hawk dives across a red sun over a block wordmark in the clean style of Japanese baseball, with the city's name in kanji.",
    svg: () => {
    const N = '#091F40', O = '#EF4923', K = '#111', W = '#fff', Y = '#F2B233';
    const JA = `font-family="WenQuanYi Zen Hei, sans-serif" font-weight="bold"`;
    return `<circle cx="250" cy="190" r="130" fill="${O}"/>
    <path d="M80,150 C150,120 200,130 236,160 C260,120 320,96 410,96 C360,120 330,146 316,170 C350,172 380,186 400,206 C360,206 330,210 306,222 L330,262 L286,240 C262,258 230,262 206,252 C180,240 150,220 120,214 C108,190 96,170 80,150 Z" fill="${N}" stroke="${W}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M206,252 C230,262 262,258 286,240 L276,228 C254,240 230,242 212,236 Z" fill="${W}"/>
    <path d="M80,150 L58,150 L78,164 Z" fill="${Y}" stroke="${K}" stroke-width="2"/>
    <circle cx="104" cy="158" r="5" fill="${Y}"/><circle cx="105" cy="158" r="2" fill="${K}"/>
    <text x="250" y="390" ${SANS} font-size="92" fill="${N}" text-anchor="middle" letter-spacing="2">HAWKS</text>
    <rect x="90" y="404" width="320" height="12" fill="${O}"/>
    <text x="250" y="462" ${JA} font-size="32" fill="${N}" text-anchor="middle" letter-spacing="8">福岡 · 1871</text>`;
  } },

  // Sapporo Fighters: the badge is the Sapporo Clock Tower in the snow.
  'spporo_fighters.png': { colors: ['#0071BC', '#EE9C21'],
    about: "The Sapporo Clock Tower, a white wooden hall built in 1878 for the farm school that founded the city, still rings the hours in the snow of Hokkaido. The badge is the tower itself, over a script wordmark with the city's name in kanji.",
    svg: () => {
    const B = '#0071BC', O = '#EE9C21', K = '#1a1a1a', W = '#fff', R = '#B5261E';
    const JA = `font-family="WenQuanYi Zen Hei, sans-serif" font-weight="bold"`;
    const flake = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${W}" stroke-width="3" stroke-linecap="round">${[0, 60, 120].map(a => `<path d="M-12,0 H12" transform="rotate(${a})"/>`).join('')}</g>`;
    return `<path d="M120,300 V170 L250,96 L380,170 V300 Z" fill="${B}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M206,118 V60 L250,30 L294,60 V118 Z" fill="${W}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M200,64 L250,20 L300,64 Z" fill="${R}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="250" cy="86" r="18" fill="${W}" stroke="${K}" stroke-width="4"/><path d="M250,86 V74 M250,86 L258,90" stroke="${K}" stroke-width="3"/>
    <path d="M140,300 V182 L250,118 L360,182 V300 Z" fill="${W}" stroke="${K}" stroke-width="4"/>
    <path d="M130,182 L250,112 L370,182" fill="none" stroke="${R}" stroke-width="10" stroke-linejoin="round"/>
    ${[170, 214, 286, 330].map(x => `<rect x="${x - 12}" y="206" width="24" height="34" fill="${B}" stroke="${K}" stroke-width="3"/><rect x="${x - 12}" y="252" width="24" height="34" fill="${B}" stroke="${K}" stroke-width="3"/>`).join('')}
    <path d="M232,300 V256 C232,244 268,244 268,256 V300 Z" fill="${R}" stroke="${K}" stroke-width="3"/>
    <path d="M90,300 Q250,280 410,300 V316 H90 Z" fill="${W}" stroke="#BFD6E8" stroke-width="3"/>
    ${flake(100, 140, 1)}${flake(410, 120, 0.8)}${flake(90, 240, 0.7)}${flake(420, 230, 1)}
    <text x="250" y="398" font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold" font-size="90" fill="${O}" text-anchor="middle" stroke="${B}" stroke-width="12" paint-order="stroke">Fighters</text>
    <text x="250" y="458" ${JA} font-size="30" fill="${B}" text-anchor="middle" letter-spacing="8">札幌 · 1871</text>`;
  } },

  // Osaka Buffaloes: a water buffalo's head before the tower of Osaka Castle.
  'osaka_buffaloes.png': { colors: ['#203468', '#A1A9AD'],
    about: "Osaka Castle, raised by Toyotomi Hideyoshi in 1583, towers over Japan's merchant city. A horned buffalo's head stands before its main tower, inside a round emblem with the city's name in kanji.",
    svg: () => {
    const N = '#203468', S = '#A1A9AD', K = '#111', W = '#fff', G = '#D4AF37', BF = '#4A3A30', BL = '#6B5646';
    const JA = `font-family="WenQuanYi Zen Hei, sans-serif" font-weight="bold"`;
    const roof = (y, w) => `<path d="M${250 - w},${y} C${250 - w * 0.6},${y - 6} ${250 - w * 0.3},${y - 22} 250,${y - 26} C${250 + w * 0.3},${y - 22} ${250 + w * 0.6},${y - 6} ${250 + w},${y} Z" fill="#2F6B5A" stroke="${K}" stroke-width="3"/>`;
    return `<circle cx="250" cy="250" r="236" fill="${N}"/><circle cx="250" cy="250" r="222" fill="none" stroke="${S}" stroke-width="6"/>
    <circle cx="250" cy="226" r="168" fill="#E7EEF5"/>
    <g opacity="0.95"><rect x="200" y="100" width="100" height="40" fill="${W}" stroke="${K}" stroke-width="3"/>${roof(104, 70)}<rect x="210" y="66" width="80" height="34" fill="${W}" stroke="${K}" stroke-width="3"/>${roof(70, 56)}
      <path d="M232,44 L238,36 M268,44 L262,36" stroke="${G}" stroke-width="5" stroke-linecap="round"/></g>
    <path d="M110,190 C70,170 60,130 80,104 C96,140 130,160 172,168 Z M390,190 C430,170 440,130 420,104 C404,140 370,160 328,168 Z" fill="${S}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M250,150 C306,150 340,180 340,226 C340,272 312,300 292,324 C280,340 266,352 250,352 C234,352 220,340 208,324 C188,300 160,272 160,226 C160,180 194,150 250,150 Z" fill="${BF}" stroke="${K}" stroke-width="6"/>
    <path d="M160,200 C140,196 126,206 124,222 C140,226 156,222 166,214 Z M340,200 C360,196 374,206 376,222 C360,226 344,222 334,214 Z" fill="${BL}" stroke="${K}" stroke-width="4"/>
    <path d="M212,320 C220,300 280,300 288,320 C288,340 270,352 250,352 C230,352 212,340 212,320 Z" fill="${BL}"/>
    <circle cx="234" cy="326" r="6" fill="${K}"/><circle cx="266" cy="326" r="6" fill="${K}"/>
    <path d="M196,226 L226,236 M304,226 L274,236" stroke="${K}" stroke-width="8" stroke-linecap="round"/>
    <path d="M250,170 V198" stroke="${BL}" stroke-width="10" stroke-linecap="round"/>
    <text x="250" y="424" ${SANS} font-size="32" fill="${W}" text-anchor="middle" letter-spacing="3">BUFFALOES</text>
    <text x="250" y="454" ${JA} font-size="20" fill="${W}" text-anchor="middle" letter-spacing="6">大阪 · 1871</text>`;
  } },

  // Seoul Heroes: Admiral Yi Sun-sin's turtle ship over a baseball.
  'seoul_heroes.png': { colors: ['#EF4923', '#5C0E67'],
    about: "Admiral Yi Sun-sin, Korea's greatest hero, beat the Japanese navy in the 1590s with his iron-roofed turtle ships, and his statue stands in the middle of Seoul at Gwanghwamun. A turtle ship sails over a baseball under a bold wordmark, with the city's name in Hangul.",
    svg: () => {
    const O = '#EF4923', P = '#5C0E67', K = '#111', W = '#fff', WD = '#8A5A2E', GR = '#5E6B4E', SEA = '#2F6DB5';
    const KO = `font-family="WenQuanYi Zen Hei, sans-serif" font-weight="bold"`;
    let spikes = '';
    for (let x = 160; x <= 340; x += 18) spikes += `<path d="M${x - 6},${200 - Math.max(0, 40 - Math.abs(x - 250) / 3)} l6,-12 l6,12" fill="#C9CDD2" stroke="${K}" stroke-width="1.5"/>`;
    return `${baseball(250, 230, 120, P)}
    <path d="M110,290 Q140,280 170,290 T230,290 T290,290 T350,290 T390,290" fill="none" stroke="${SEA}" stroke-width="8" stroke-linecap="round"/>
    <path d="M130,240 C150,190 350,190 370,240 Z" fill="${GR}" stroke="${K}" stroke-width="5"/>
    ${[180, 210, 240, 270, 300, 330].map(x => `<path d="M${x},${232 - Math.max(0, 26 - Math.abs(x - 255) / 5)} L${x + 22},236" stroke="${K}" stroke-width="2"/>`).join('')}
    <path d="M120,240 H380 L360,276 H140 Z" fill="${WD}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    ${[160, 190, 220, 250, 280, 310, 340].map(x => `<rect x="${x - 6}" y="250" width="12" height="10" fill="${K}"/>`).join('')}
    <path d="M120,240 C100,232 92,214 104,200 C112,212 122,218 132,222 Z" fill="${O}" stroke="${K}" stroke-width="4"/>
    <circle cx="108" cy="212" r="3" fill="${K}"/>
    <path d="M250,196 V108" stroke="${K}" stroke-width="5"/><path d="M218,118 H282 L288,184 H212 Z" fill="#F2E6CF" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M216,136 H284 M215,152 H285 M214,168 H286" stroke="${K}" stroke-width="2.5"/>
    <text x="250" y="414" ${SANS} font-style="italic" font-size="86" fill="${O}" text-anchor="middle" stroke="${P}" stroke-width="12" paint-order="stroke" letter-spacing="1">HEROES</text>
    <text x="250" y="464" ${KO} font-size="30" fill="${P}" text-anchor="middle" letter-spacing="8">서울 · 1871</text>`;
  } },

  // ---------- Australia (the last Oceania clubs) ----------
  // Brisbane Bandits: a bushranger's hat and mask under the Southern Cross, on a hexagon.
  'brisbane_bandits.png': { colors: ['#D8C18D', '#CC202A'],
    about: "Bushrangers, the bandits of the Australian outback, robbed coaches and banks across Queensland and the other colonies in the 1800s. A bushranger's wide hat and kerchief mask sit under the Southern Cross on a hexagon badge.",
    svg: () => {
    const T = '#D8C18D', R = '#CC202A', K = '#111', W = '#fff', HB = '#6B4A2A', SK = '#E2B07A';
    const cross = [[250, 64, 11], [214, 98, 9], [290, 92, 9], [250, 132, 11], [272, 112, 5]];
    return `<polygon points="250,16 456,134 456,366 250,484 44,366 44,134" fill="${R}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <polygon points="250,40 434,146 434,354 250,460 66,354 66,146" fill="#1C2A44"/>
    ${cross.map(([x, y, r]) => star(x, y, r, W)).join('')}
    <ellipse cx="250" cy="200" rx="150" ry="30" fill="${HB}" stroke="${K}" stroke-width="5"/>
    <path d="M178,196 C178,150 204,130 250,130 C296,130 322,150 322,196 Z" fill="${HB}" stroke="${K}" stroke-width="5"/>
    <path d="M180,184 C210,192 290,192 320,184" fill="none" stroke="${T}" stroke-width="8"/>
    <path d="M196,216 C196,262 222,300 250,304 C278,300 304,262 304,216 Z" fill="${SK}" stroke="${K}" stroke-width="5"/>
    <path d="M192,252 C210,262 290,262 308,252 L312,300 C290,320 210,320 188,300 Z" fill="${R}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M308,280 L338,300 L316,310 Z" fill="${R}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M216,236 L240,240 M284,236 L260,240" stroke="${K}" stroke-width="7" stroke-linecap="round"/>
    <text x="250" y="376" ${SERIF} font-size="44" fill="${T}" text-anchor="middle" letter-spacing="6">BANDITS</text>
    <text x="250" y="412" ${SANS} font-size="18" fill="${W}" text-anchor="middle" letter-spacing="6">BRISBANE · 1871</text>`;
  } },

  // Sydney Blue Sox: the sails of the Opera House on the harbor under the Southern Cross.
  'sydney_blue_sox.png': { colors: ['#233F94', '#D8C18D'],
    about: "The white shell roofs of the Sydney Opera House rise like sails over the harbor where the colony was founded in 1788. They sit under the Southern Cross on a rounded badge in blue and sand.",
    svg: () => {
    const B = '#233F94', T = '#D8C18D', K = '#111', W = '#fff', SEA = '#2F6DB5', SH = '#F4F1EA', SD = '#C9C4B8';
    const cross = [[250, 80, 10], [218, 110, 8], [286, 104, 8], [250, 142, 10], [270, 124, 5]];
    const sail = (x, h, w, flip) => `<path d="M${x},300 C${x + (flip ? -1 : 1) * w * 0.1},${300 - h} ${x + (flip ? -1 : 1) * w},${300 - h * 0.9} ${x + (flip ? -1 : 1) * w},${300 - h * 0.9} C${x + (flip ? -1 : 1) * w * 0.7},${300 - h * 0.5} ${x + (flip ? -1 : 1) * w * 0.9},300 ${x + (flip ? -1 : 1) * w * 0.9},300 Z" fill="${SH}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`;
    return `<path d="M60,60 H440 V300 C440,400 350,460 250,478 C150,460 60,400 60,300 Z" fill="${B}" stroke="${T}" stroke-width="10"/>
    ${cross.map(([x, y, r]) => star(x, y, r, W)).join('')}
    <clipPath id="syc"><path d="M60,60 H440 V300 C440,400 350,460 250,478 C150,460 60,400 60,300 Z"/></clipPath>
    <g clip-path="url(#syc)"><rect x="40" y="300" width="420" height="200" fill="${SEA}"/>
      <path d="M60,320 Q90,312 120,320 T180,320 T240,320 T300,320 T360,320 T420,320 T460,320" fill="none" stroke="${W}" stroke-width="4"/></g>
    <rect x="120" y="290" width="270" height="14" fill="${SD}" stroke="${K}" stroke-width="3"/>
    ${sail(140, 110, 70, false)}${sail(200, 150, 80, false)}${sail(270, 130, 76, false)}${sail(330, 96, 60, false)}
    <text x="250" y="374" ${SERIF} font-size="40" fill="${W}" text-anchor="middle" letter-spacing="5">BLUE SOX</text>
    <text x="250" y="410" ${SANS} font-size="18" fill="${T}" text-anchor="middle" letter-spacing="8">SYDNEY · 1871</text>`;
  } },

  // Perth Heat: a black swan, the emblem of Western Australia, against a blazing sun.
  'perth_heat.png': { colors: ['#E41E2D', '#E6E6E6'],
    about: "The black swan of the Swan River at Perth has been the emblem of Western Australia since colonial days, and the city bakes in some of the hottest summers of any capital. A black swan glides before a blazing sun under the Southern Cross.",
    svg: () => {
    const R = '#E41E2D', S = '#E6E6E6', K = '#111', W = '#fff', O = '#F7931E', Y = '#FFD166';
    let rays = '';
    for (let i = 0; i < 24; i++) { const a = i * 15 * Math.PI / 180, r1 = 150, r2 = i % 2 ? 210 : 236; rays += `<path d="M${(250 + r1 * Math.cos(a - 0.06)).toFixed(1)},${(250 + r1 * Math.sin(a - 0.06)).toFixed(1)} L${(250 + r2 * Math.cos(a)).toFixed(1)},${(250 + r2 * Math.sin(a)).toFixed(1)} L${(250 + r1 * Math.cos(a + 0.06)).toFixed(1)},${(250 + r1 * Math.sin(a + 0.06)).toFixed(1)} Z" fill="${i % 2 ? O : R}"/>`; }
    const cross = [[250, 130, 8], [224, 154, 6], [278, 150, 6], [250, 180, 8], [266, 164, 4]];
    return `${rays}<circle cx="250" cy="250" r="156" fill="${R}" stroke="${K}" stroke-width="5"/>
    <circle cx="250" cy="250" r="142" fill="${Y}"/>
    ${cross.map(([x, y, r]) => star(x, y, r, R)).join('')}
    <path d="M140,306 Q170,296 200,306 T260,306 T320,306 T360,306" fill="none" stroke="${W}" stroke-width="4"/>
    <path d="M160,290 C170,272 196,268 214,272 C230,262 262,260 290,272 C302,278 306,292 296,300 C260,310 200,310 168,302 Z" fill="${K}"/>
    <path d="M196,274 c6,-14 18,-16 22,-4 c6,-14 18,-14 22,-2 c6,-12 18,-10 20,2" fill="${K}" stroke="${Y}" stroke-width="2"/>
    <path d="M286,282 C306,252 286,226 292,200 C296,180 318,174 328,186" fill="none" stroke="${K}" stroke-width="14" stroke-linecap="round"/>
    <path d="M326,182 L350,190 L328,196 Z" fill="${R}" stroke="${K}" stroke-width="2"/>
    <circle cx="318" cy="184" r="2.5" fill="${W}"/>
    <text x="250" y="342" ${SERIF} font-size="32" fill="${K}" text-anchor="middle" letter-spacing="8">HEAT</text>
    <text x="250" y="364" ${SANS} font-size="13" fill="${K}" text-anchor="middle" letter-spacing="4">PERTH · 1871</text>`;
  } },

  // ---------- League, sub-league and division marks ----------
  // The league: a straw boater on a baseball, for the Strawhat Baseball League.
  'strawhat_baseball_league.png': { colors: ['#14213D', '#C8102E'],
    about: "A straw boater hat, the summer hat of the ballparks of the 1870s and the league's namesake, sits on a baseball inside the league's roundel.",
    svg: () => {
    const N = '#14213D', R = '#C8102E', S = '#E8C872', SD = '#B8913A', K = '#1a1a1a', W = '#fff';
    let weave = '';
    for (let i = 0; i < 7; i++) weave += `<path d="M${142 + i * 36},236 l12,-8 l12,8" fill="none" stroke="${SD}" stroke-width="3"/>`;
    return `<circle cx="250" cy="250" r="240" fill="${S}"/><circle cx="250" cy="250" r="230" fill="${N}"/>
    <circle cx="250" cy="250" r="162" fill="#FBF6EA" stroke="${S}" stroke-width="8"/>
    ${ring('STRAWHAT BASEBALL', 188, { size: 34, spacing: 5 })}${ring('LEAGUE · EST. 1871', 188, { size: 30, bottom: true, spacing: 6 })}
    ${star(62, 250, 12, R)}${star(438, 250, 12, R)}
    ${baseball(250, 300, 92, K)}
    <ellipse cx="250" cy="246" rx="140" ry="30" fill="${S}" stroke="${K}" stroke-width="5"/>
    <path d="M168,242 V176 C168,166 332,166 332,176 V242 Z" fill="${S}" stroke="${K}" stroke-width="5"/>
    <ellipse cx="250" cy="176" rx="82" ry="12" fill="#F2D88E" stroke="${K}" stroke-width="4"/>
    ${weave}
    <rect x="168" y="208" width="164" height="22" fill="${R}" stroke="${K}" stroke-width="4"/>
    <rect x="168" y="214" width="164" height="5" fill="${N}"/>`;
  } },

  // The Americas: a globe showing the western hemisphere.
  'sub_americas.png': { colors: ['#14213D', '#C8102E'],
    about: "The Americas, from Montreal to Buenos Aires: a globe turned to the western hemisphere, in navy and red.",
    svg: () => subMark('AMERICAS', '#14213D', '#C8102E', `<path d="M196,150 C176,160 166,186 176,206 C186,222 204,220 214,232 C226,246 222,262 232,278 C244,296 252,322 262,350 C270,330 278,306 290,290 C300,276 312,266 304,250 C296,236 278,238 270,226 C262,212 270,196 262,182 C252,166 230,146 196,150 Z M210,118 C226,108 260,112 274,126 C258,132 236,130 222,138 C214,132 208,126 210,118 Z" fill="#4C8F4A" stroke="#1a1a1a" stroke-width="3"/>`),
  },

  // The World: a globe showing Europe, Africa and Asia.
  'sub_world.png': { colors: ['#0F4D3A', '#D4AF37'],
    about: "The World, from Lisbon to Auckland: a globe turned to Europe, Africa and Asia, in green and gold.",
    svg: () => subMark('WORLD', '#0F4D3A', '#D4AF37', `<path d="M196,140 C214,128 240,132 252,144 C268,132 300,132 322,146 C340,158 350,178 336,192 C322,204 300,196 290,208 C282,220 296,236 284,246 C274,254 260,246 252,236 C244,226 232,232 226,222 C220,212 206,214 198,204 C188,190 182,160 196,140 Z M214,226 C230,224 250,236 258,256 C266,276 262,304 248,326 C238,342 230,350 224,336 C216,318 220,296 212,280 C204,264 196,250 200,238 C204,230 208,226 214,226 Z M314,300 C330,294 350,302 350,316 C342,328 322,328 314,316 Z" fill="#C9A24A" stroke="#1a1a1a" stroke-width="3"/>`),
  },

  // ---------- The twenty divisions, each in its own region's style ----------
  'div_northeast.png': { colors: ['#14213D', '#C8102E'], about: 'A felt pennant, the souvenir of the old Northeastern ballparks, with a lighthouse for the harbors from Boston to Montreal.',
    svg: () => { const N = '#14213D', R = '#C8102E', K = '#111', W = '#fff';
    return `<rect x="34" y="90" width="20" height="320" rx="6" fill="#7A5A3A" stroke="${K}" stroke-width="4"/>
    <path d="M54,96 L470,250 L54,404 Z" fill="${N}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M70,118 L436,250 L70,382" fill="none" stroke="${R}" stroke-width="5"/>
    <g transform="translate(118 196) scale(0.62) translate(-250 -206)">${DIVICON.lighthouse(R)}</g>
    <text x="236" y="262" ${SERIF} font-size="30" fill="${W}" text-anchor="middle" letter-spacing="2">NORTHEAST</text>
    <text x="214" y="288" ${SANS} font-size="12" fill="#fff" text-anchor="middle" letter-spacing="4">DIVISION · SBL</text>`; } },

  'div_great_lakes.png': { colors: ['#C8102E', '#FFFFFF'], about: 'A ship\'s life ring, red and white like those on every Great Lakes pier, around a schooner on the water.',
    svg: () => { const R = '#C8102E', K = '#111', W = '#fff';
    const seg = [0, 1, 2, 3].map(k => `<path d="${wedge((k * 90 - 20) * Math.PI / 180, (k * 90 + 20) * Math.PI / 180, 150, 236)}" fill="${R}"/>`).join('');
    return `<circle cx="250" cy="250" r="236" fill="${W}" stroke="${K}" stroke-width="6"/>${seg}
    <circle cx="250" cy="250" r="150" fill="#DCEBF7" stroke="${K}" stroke-width="6"/>
    ${ring('GREAT LAKES', 188, { size: 32, fill: K, spacing: 6 }).replace('<text ', '<text stroke="#fff" stroke-width="7" paint-order="stroke" ')}${ring('DIVISION', 190, { size: 24, fill: K, bottom: true, spacing: 10 }).replace('<text ', '<text stroke="#fff" stroke-width="7" paint-order="stroke" ')}
    <g transform="translate(250 254) scale(1.05) translate(-250 -206)">${DIVICON.sail(R)}</g>`; } },

  'div_heartland.png': { colors: ['#8B1E1E', '#E3C878'], about: 'A barn quilt, the painted quilt-block squares hung on barns across the farm country, with a sheaf of wheat at its heart.',
    svg: () => { const R = '#8B1E1E', Y = '#E3C878', G = '#2E5E3A', K = '#111', W = '#fff';
    let q = '';
    const tri = (pts, f) => `<polygon points="${pts}" fill="${f}" stroke="${K}" stroke-width="3"/>`;
    q += tri('250,40 330,120 250,120', R) + tri('250,40 170,120 250,120', G) + tri('460,250 380,330 380,250', R) + tri('460,250 380,170 380,250', G) + tri('250,460 170,380 250,380', R) + tri('250,460 330,380 250,380', G) + tri('40,250 120,170 120,250', R) + tri('40,250 120,330 120,250', G);
    return `<polygon points="250,20 480,250 250,480 20,250" fill="${W}" stroke="${K}" stroke-width="8"/>${q}
    <polygon points="250,120 380,250 250,380 120,250" fill="${Y}" stroke="${K}" stroke-width="5"/>
    <g transform="translate(250 228) scale(0.8) translate(-250 -206)">${DIVICON.wheat(R)}</g>
    <rect x="130" y="276" width="240" height="44" fill="${R}" stroke="${K}" stroke-width="4"/>
    <text x="250" y="308" ${SERIF} font-size="28" fill="${W}" text-anchor="middle" letter-spacing="4">HEARTLAND</text>`; } },

  'div_mid_atlantic.png': { colors: ['#1F3A6B', '#C9A24A'], about: 'A colonial seal ringed with thirteen stars, for the original colonies that met in the Mid-Atlantic, around the dome of the capitol.',
    svg: () => { const N = '#1F3A6B', G = '#C9A24A', K = '#111', C = '#F6EFE2';
    let stars = ''; for (let k = 0; k < 13; k++) { const a = (-90 + k * 360 / 13) * Math.PI / 180; stars += star(250 + 140 * Math.cos(a), 236 + 140 * Math.sin(a), 11, G); }
    return `<circle cx="250" cy="250" r="236" fill="${G}"/><circle cx="250" cy="250" r="226" fill="${C}" stroke="${N}" stroke-width="4"/>
    <circle cx="250" cy="250" r="216" fill="none" stroke="${N}" stroke-width="2" stroke-dasharray="3 5"/>
    ${ring('MID-ATLANTIC', 182, { size: 25, fill: N, spacing: 4 })}${ring('DIVISION · MDCCCLXXI', 188, { size: 18, fill: N, bottom: true, spacing: 3 })}
    <circle cx="250" cy="236" r="160" fill="none" stroke="${N}" stroke-width="3"/>${stars}
    <g transform="translate(250 240) scale(1.0) translate(-250 -206)">${DIVICON.dome(G)}</g>`; } },

  'div_southeast.png': { colors: ['#5A1E2E', '#F2E6CF'], about: 'The paddle wheel of a Mississippi riverboat, the old highway of the South, around a magnolia blossom.',
    svg: () => { const M = '#5A1E2E', C = '#F2E6CF', K = '#111', W = '#fff';
    let paddles = ''; for (let k = 0; k < 16; k++) paddles += `<rect x="242" y="16" width="16" height="70" fill="${M}" stroke="${K}" stroke-width="3" transform="rotate(${k * 22.5} 250 250)"/>`;
    return `${paddles}<circle cx="250" cy="250" r="176" fill="${M}" stroke="${K}" stroke-width="6"/>
    <circle cx="250" cy="250" r="128" fill="${C}" stroke="${K}" stroke-width="4"/>
    ${ring('SOUTHEAST', 150, { size: 30, fill: C, spacing: 8 })}${ring('DIVISION', 150, { size: 20, fill: C, bottom: true, spacing: 10 })}
    <g transform="translate(250 250) scale(0.95) translate(-250 -206)">${DIVICON.magnolia(M)}</g>`; } },

  'div_texas.png': { colors: ['#6B3E1F', '#C9A24A'], about: 'A rodeo belt buckle in silver and gold, with a longhorn skull under the lone star of Texas.',
    svg: () => { const S = '#C9CDD2', SD = '#7C858C', G = '#C9A24A', BR = '#6B3E1F', K = '#111', W = '#fff';
    let rope = ''; for (let k = 0; k < 40; k++) { const a = k * 9 * Math.PI / 180; rope += `<ellipse cx="${(250 + 222 * Math.cos(a)).toFixed(1)}" cy="${(250 + 168 * Math.sin(a)).toFixed(1)}" rx="12" ry="6" fill="${G}" stroke="${BR}" stroke-width="1.5" transform="rotate(${k * 9 + 45} ${(250 + 222 * Math.cos(a)).toFixed(1)} ${(250 + 168 * Math.sin(a)).toFixed(1)})"/>`; }
    return `<ellipse cx="250" cy="250" rx="240" ry="186" fill="${S}" stroke="${K}" stroke-width="6"/>${rope}
    <ellipse cx="250" cy="250" rx="196" ry="144" fill="${BR}" stroke="${SD}" stroke-width="5"/>
    ${star(250, 154, 30, G).replace('/>', ` stroke="${K}" stroke-width="3"/>`)}
    <path d="M250,190 C228,190 216,206 218,226 C220,246 232,262 250,276 C268,262 280,246 282,226 C284,206 272,190 250,190 Z" fill="${W}" stroke="${K}" stroke-width="4"/>
    <path d="M222,206 C180,204 150,186 130,160 C150,166 172,170 196,176 C182,168 176,160 176,150 C196,170 212,186 226,196 Z M278,206 C320,204 350,186 370,160 C350,166 328,170 304,176 C318,168 324,160 324,150 C304,170 288,186 274,196 Z" fill="#F2E6CF" stroke="${K}" stroke-width="3"/>
    <ellipse cx="238" cy="222" rx="8" ry="10" fill="${K}"/><ellipse cx="262" cy="222" rx="8" ry="10" fill="${K}"/><path d="M244,256 H256" stroke="${K}" stroke-width="3"/>
    <text x="250" y="334" ${SERIF} font-size="52" fill="${G}" text-anchor="middle" letter-spacing="10" stroke="${K}" stroke-width="2">TEXAS</text>
    <text x="250" y="362" ${SANS} font-size="16" fill="${S}" text-anchor="middle" letter-spacing="8">DIVISION · SBL</text>`; } },

  'div_pacific.png': { colors: ['#2E4A2E', '#8A6A4A'], about: 'The arrowhead badge of the western parks, with a redwood before the snowy peaks of the Pacific coast.',
    svg: () => { const GN = '#2E4A2E', BR = '#6B4A2A', C = '#F2E6CF', K = '#111';
    const ah = 'M250,20 C320,40 400,40 446,70 C430,200 380,330 250,480 C120,330 70,200 54,70 C100,40 180,40 250,20 Z';
    return `<path d="${ah}" fill="${BR}" stroke="${K}" stroke-width="6"/>
    <path d="M250,44 C312,62 384,62 422,86 C408,200 362,318 250,450 C138,318 92,200 78,86 C116,62 188,62 250,44 Z" fill="${C}"/>
    <clipPath id="pcc"><path d="M250,44 C312,62 384,62 422,86 C408,200 362,318 250,450 C138,318 92,200 78,86 C116,62 188,62 250,44 Z"/></clipPath>
    <g clip-path="url(#pcc)"><rect x="60" y="230" width="380" height="240" fill="#7FA6C9"/>
      <path d="M70,250 L170,120 L210,170 L270,90 L360,230 L430,180 V260 H70 Z" fill="#8EA4B8"/><path d="M270,90 L290,122 L276,118 L266,132 L254,114 Z M170,120 L184,140 L170,138 Z" fill="#fff"/></g>
    ${[[150, 1.3], [210, 1.6], [300, 1.2], [350, 1.4]].map(([x, s]) => `<g transform="translate(${x} 300) scale(${s})"><path d="M0,40 V10" stroke="#5A3418" stroke-width="5"/><path d="M0,-50 L22,0 H8 L26,30 H-26 L-8,0 H-22 Z" fill="${GN}"/></g>`).join('')}
    <text x="250" y="172" ${SERIF} font-size="34" fill="${GN}" text-anchor="middle" letter-spacing="6" stroke="${C}" stroke-width="5" paint-order="stroke">PACIFIC</text>
    <text x="250" y="110" ${SANS} font-size="16" fill="${GN}" text-anchor="middle" letter-spacing="6">DIVISION · SBL</text>`; } },

  'div_mexico.png': { colors: ['#6E5A3A', '#C8102E'], about: 'The Aztec calendar stone, the Piedra del Sol unearthed in Mexico City in 1790, lettered in Spanish.',
    svg: () => { const ST = '#C9B48A', SD = '#6E5A3A', R = '#C8102E', GN = '#1E6B3A', K = '#111';
    let glyphs = ''; for (let k = 0; k < 20; k++) glyphs += `<rect x="240" y="66" width="20" height="20" rx="3" fill="none" stroke="${SD}" stroke-width="3" transform="rotate(${k * 18} 250 250)"/>`;
    let rays = ''; for (let k = 0; k < 8; k++) rays += `<path d="M250,96 L266,150 L234,150 Z" fill="${SD}" transform="rotate(${k * 45 + 22.5} 250 250)"/>`;
    return `<circle cx="250" cy="250" r="236" fill="${ST}" stroke="${K}" stroke-width="6"/>
    <circle cx="250" cy="250" r="214" fill="none" stroke="${SD}" stroke-width="4"/>${glyphs}
    <circle cx="250" cy="250" r="160" fill="none" stroke="${SD}" stroke-width="4"/>${rays}
    <circle cx="250" cy="250" r="96" fill="#D9C79F" stroke="${K}" stroke-width="4"/>
    <circle cx="250" cy="236" r="40" fill="${ST}" stroke="${K}" stroke-width="3"/><circle cx="236" cy="230" r="5" fill="${K}"/><circle cx="264" cy="230" r="5" fill="${K}"/><path d="M238,252 L250,270 L262,252" fill="${R}" stroke="${K}" stroke-width="2"/>
    <rect x="90" y="300" width="320" height="56" fill="${GN}" stroke="${K}" stroke-width="4"/><rect x="90" y="300" width="320" height="10" fill="#fff"/><rect x="90" y="346" width="320" height="10" fill="${R}"/>
    <text x="250" y="342" ${SERIF} font-size="34" fill="#fff" text-anchor="middle" letter-spacing="8">MÉXICO</text>`; } },

  'div_caribbean.png': { colors: ['#0B5F6E', '#F2B233'], about: 'A ship\'s wheel, for the sailing trade that bound the islands together, around a palm by the Caribbean sea, lettered in Spanish.',
    svg: () => { const T = '#0B5F6E', Y = '#F2B233', WD = '#8A5A2E', K = '#111';
    let spokes = ''; for (let k = 0; k < 8; k++) spokes += `<g transform="rotate(${k * 45} 250 250)"><rect x="243" y="6" width="14" height="70" rx="5" fill="${WD}" stroke="${K}" stroke-width="3"/><circle cx="250" cy="14" r="12" fill="${WD}" stroke="${K}" stroke-width="3"/></g>`;
    return `${spokes}<circle cx="250" cy="250" r="186" fill="${WD}" stroke="${K}" stroke-width="6"/>
    <circle cx="250" cy="250" r="160" fill="${T}" stroke="${K}" stroke-width="4"/>
    ${ring('CARIBE', 132, { size: 36, fill: Y, spacing: 16 })}
    <g transform="translate(250 262) scale(1.0) translate(-250 -206)">${DIVICON.palm(Y)}</g>
    <text x="250" y="352" ${SANS} font-size="18" fill="${Y}" text-anchor="middle" letter-spacing="8">DIVISIÓN</text>`; } },

  'div_south_america.png': { colors: ['#7A1E2E', '#E3A33B'], about: 'Bands of Andean weaving, the striped aguayo cloth of the highlands, around a condor over the Andes, lettered in Spanish.',
    svg: () => { const M = '#7A1E2E', O = '#E3A33B', GN = '#2E7D4F', B = '#1F4E8C', K = '#111', C = '#F6EEDC';
    const band = (r, c) => `<circle cx="250" cy="250" r="${r}" fill="none" stroke="${c}" stroke-width="14"/>`;
    let diam = ''; for (let k = 0; k < 24; k++) diam += `<rect x="244" y="28" width="12" height="12" fill="${C}" stroke="${K}" stroke-width="1.5" transform="rotate(${k * 15} 250 250) rotate(45 250 34)"/>`;
    return `<circle cx="250" cy="250" r="236" fill="${M}" stroke="${K}" stroke-width="6"/>${diam}${band(196, O)}${band(182, GN)}${band(168, B)}${band(154, O)}
    <circle cx="250" cy="250" r="146" fill="${C}" stroke="${K}" stroke-width="4"/>
    <g transform="translate(250 230) scale(0.95) translate(-250 -206)">${DIVICON.andes(M)}</g>
    <text x="250" y="318" ${SERIF} font-size="28" fill="${M}" text-anchor="middle" letter-spacing="3">SUDAMÉRICA</text>
    <text x="250" y="344" ${SANS} font-size="15" fill="${M}" text-anchor="middle" letter-spacing="6">DIVISIÓN</text>`; } },

  'div_iberia.png': { colors: ['#1F4E8C', '#FFFFFF'], about: 'A blue-and-white azulejo, the glazed tile that covers the walls of Lisbon, Porto and Seville, with a castle tower for the land of castles.',
    svg: () => { const B = '#1F4E8C', W = '#F7F4EC', K = '#111';
    const corner = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(0.62)"><path d="M0,0 C40,10 60,40 70,80 C40,70 10,50 0,0 Z" fill="${B}"/><path d="M0,0 C10,40 40,60 80,70 C70,40 40,10 0,0 Z" fill="${B}" opacity="0.6"/><circle cx="34" cy="34" r="10" fill="${B}"/></g>`;
    return `<rect x="30" y="30" width="440" height="440" rx="8" fill="${W}" stroke="${B}" stroke-width="10"/>
    <rect x="52" y="52" width="396" height="396" fill="none" stroke="${B}" stroke-width="3"/>
    ${corner(52, 52, 0)}${corner(448, 52, 90)}${corner(448, 448, 180)}${corner(52, 448, 270)}
    <circle cx="250" cy="236" r="118" fill="none" stroke="${B}" stroke-width="5"/>
    ${Array.from({ length: 16 }, (_, k) => `<circle cx="${(250 + 132 * Math.cos(k * Math.PI / 8)).toFixed(1)}" cy="${(236 + 132 * Math.sin(k * Math.PI / 8)).toFixed(1)}" r="6" fill="${B}"/>`).join('')}
    <g transform="translate(250 232) scale(1.05) translate(-250 -206)">${DIVICON.castle(B)}</g>
    <text x="250" y="414" ${SERIF} font-size="38" fill="${B}" text-anchor="middle" letter-spacing="10">IBERIA</text>`; } },

  'div_atlantic_europe.png': { colors: ['#0B2D5B', '#D4AF37'], about: 'A compass rose on a heraldic shield, for the seafaring nations of the Atlantic coast that charted the world\'s oceans.',
    svg: () => { const N = '#0B2D5B', G = '#D4AF37', W = '#fff', K = '#111';
    let rose = '';
    for (let k = 0; k < 8; k++) rose += `<path d="M250,${k % 2 ? 196 : 150} L262,246 L250,256 L238,246 Z" fill="${k % 2 ? G : W}" stroke="${K}" stroke-width="2" transform="rotate(${k * 45} 250 256)"/>`;
    return `<path d="${SHIELD}" fill="${G}" ${shieldAt(1.06)}/><path d="${SHIELD}" fill="${N}"/>
    <circle cx="250" cy="256" r="110" fill="none" stroke="${G}" stroke-width="4"/><circle cx="250" cy="256" r="96" fill="none" stroke="${G}" stroke-width="2" stroke-dasharray="2 6"/>
    ${rose}<circle cx="250" cy="256" r="10" fill="${G}" stroke="${K}" stroke-width="2"/>
    <text x="250" y="138" ${SANS} font-size="16" fill="${G}" text-anchor="middle" letter-spacing="8">N</text>
    <rect x="90" y="54" width="320" height="56" fill="${G}"/>
    <text x="250" y="90" ${SERIF} font-size="24" fill="${N}" text-anchor="middle" letter-spacing="2">ATLANTIC EUROPE</text>
    <text x="250" y="410" ${SANS} font-size="18" fill="${G}" text-anchor="middle" letter-spacing="8">DIVISION</text>`; } },

  'div_central_europe.png': { colors: ['#4A2A6B', '#D4AF37'], about: 'A Gothic stained-glass window, like those of the cathedrals of Prague, Vienna and Cologne, with an Alpine peak at its center.',
    svg: () => { const P = '#4A2A6B', G = '#D4AF37', K = '#111';
    const win = 'M100,470 V230 C100,120 170,50 250,20 C330,50 400,120 400,230 V470 Z';
    const cols = ['#C8102E', '#1F4E8C', '#2E7D4F', '#E3A33B', '#6B3FA0'];
    let glass = ''; let k = 0;
    for (let y = 30; y < 470; y += 44) for (let x = 100; x < 400; x += 50) glass += `<rect x="${x}" y="${y}" width="50" height="44" fill="${cols[(k++ * 7 + y) % 5]}" opacity="0.75"/>`;
    return `<path d="${win}" fill="${K}"/><clipPath id="cec"><path d="${win}"/></clipPath>
    <g clip-path="url(#cec)">${glass}<path d="M100,30 V470 M150,30 V470 M200,30 V470 M250,0 V470 M300,30 V470 M350,30 V470" stroke="${K}" stroke-width="4"/>${Array.from({ length: 11 }, (_, i) => `<path d="M90,${30 + i * 44} H410" stroke="${K}" stroke-width="4"/>`).join('')}</g>
    <path d="${win}" fill="none" stroke="${G}" stroke-width="10"/>
    <circle cx="250" cy="226" r="96" fill="#F3EFE2" stroke="${G}" stroke-width="8"/>
    <g transform="translate(250 230) scale(0.85) translate(-250 -206)">${DIVICON.alps(P)}</g>
    <rect x="110" y="352" width="280" height="64" fill="${P}" stroke="${G}" stroke-width="5"/>
    <text x="250" y="392" ${SERIF} font-size="22" fill="${G}" text-anchor="middle" letter-spacing="1">CENTRAL EUROPE</text>`; } },

  'div_mediterranean.png': { colors: ['#1F4E8C', '#C9A24A'], about: 'A mosaic roundel bordered with the Greek meander, with a classical column and an olive branch, for the sea of Greece and Rome.',
    svg: () => { const B = '#1F4E8C', T = '#C9734A', C = '#F2ECDD', GN = '#5E7F3A', K = '#111';
    let mean = '';
    for (let k = 0; k < 28; k++) mean += `<path d="M0,-8 H10 V8 H-4 V0 H4" fill="none" stroke="${C}" stroke-width="3" transform="rotate(${k * 360 / 28} 250 250) translate(250 30)"/>`;
    let tess = ''; for (let k = 0; k < 60; k++) { const a = k * 6 * Math.PI / 180; tess += `<rect x="${(250 + 172 * Math.cos(a) - 5).toFixed(1)}" y="${(250 + 172 * Math.sin(a) - 5).toFixed(1)}" width="10" height="10" fill="${k % 2 ? T : C}" transform="rotate(${k * 6} ${(250 + 172 * Math.cos(a)).toFixed(1)} ${(250 + 172 * Math.sin(a)).toFixed(1)})"/>`; }
    return `<circle cx="250" cy="250" r="236" fill="${B}" stroke="${K}" stroke-width="6"/>${mean}
    <circle cx="250" cy="250" r="190" fill="${B}" stroke="${C}" stroke-width="4"/>${tess}
    <circle cx="250" cy="250" r="160" fill="${C}"/>
    <g transform="translate(250 230) scale(1.0) translate(-250 -206)">${DIVICON.column(B)}</g>
    <path d="M300,290 C330,270 350,250 360,220" fill="none" stroke="${GN}" stroke-width="4"/>${[0, 1, 2, 3].map(k => `<ellipse cx="${312 + k * 12}" cy="${282 - k * 16}" rx="5" ry="11" fill="${GN}" transform="rotate(${40 - k * 6} ${312 + k * 12} ${282 - k * 16})"/>`).join('')}
    <text x="250" y="334" ${SERIF} font-size="20" fill="${B}" text-anchor="middle" letter-spacing="1">MEDITERRANEAN</text>`; } },

  'div_japan.png': { colors: ['#C8102E', '#14213D'], about: 'A kamon, the round crest of a Japanese family, drawn with Mount Fuji over the seigaiha wave pattern, with the name in kanji.',
    svg: () => { const R = '#C8102E', N = '#14213D', W = '#fff';
    const JA = `font-family="WenQuanYi Zen Hei, sans-serif" font-weight="bold"`;
    let waves = ''; for (let row = 0; row < 4; row++) for (let x = 100 + (row % 2) * 24; x < 420; x += 48) waves += [22, 14, 6].map(r => `<path d="M${x - r},${300 + row * 20} A${r},${r} 0 0 1 ${x + r},${300 + row * 20}" fill="${W}" stroke="${N}" stroke-width="2.5"/>`).join('');
    return `<circle cx="250" cy="250" r="236" fill="${N}"/><circle cx="250" cy="250" r="218" fill="${W}"/>
    <circle cx="250" cy="250" r="200" fill="none" stroke="${N}" stroke-width="6"/>
    <clipPath id="jpc"><circle cx="250" cy="250" r="190"/></clipPath>
    <g clip-path="url(#jpc)"><circle cx="250" cy="170" r="54" fill="${R}"/>
      <path d="M100,300 L210,190 C226,176 274,176 290,190 L400,300 Z" fill="${N}"/><path d="M210,190 C226,176 274,176 290,190 L270,214 L256,200 L244,216 L230,202 Z" fill="${W}"/>
      <rect x="60" y="300" width="380" height="120" fill="${W}"/>${waves}</g>
    <rect x="160" y="378" width="180" height="44" rx="6" fill="${N}"/><text x="250" y="410" ${JA} font-size="24" fill="${W}" text-anchor="middle" letter-spacing="4">日本 · JAPAN</text>`; } },

  'div_east_asia.png': { colors: ['#B5261E', '#F2E6CF'], about: 'A red seal stamp, the carved chop used to sign documents across China, Korea and Japan, cut with a pagoda and the characters for East Asia.',
    svg: () => { const R = '#B5261E', C = '#F6EEDC';
    const ZH = `font-family="WenQuanYi Zen Hei, sans-serif" font-weight="bold"`;
    return `<rect x="40" y="40" width="420" height="420" rx="24" fill="${R}"/>
    <rect x="66" y="66" width="368" height="368" rx="10" fill="none" stroke="${C}" stroke-width="8"/>
    <g transform="translate(160 260) scale(1.25) translate(-250 -206)" opacity="1">${DIVICON.pagoda(R).replace(/#F2ECDD/g, C).replace(/#2E7D4F/g, C).replace(/stroke="#111"/g, `stroke="${R}"`)}</g>
    <text x="340" y="210" ${ZH} font-size="96" fill="${C}" text-anchor="middle">東</text>
    <text x="340" y="320" ${ZH} font-size="96" fill="${C}" text-anchor="middle">亞</text>
    <text x="250" y="408" font-family="DejaVu Sans, sans-serif" font-weight="bold" font-size="26" fill="${C}" text-anchor="middle" letter-spacing="8">EAST ASIA</text>`; } },

  'div_southeast_asia.png': { colors: ['#B8860B', '#4A2A6B'], about: 'The tiered spire of a Southeast Asian temple, like those of Bangkok and Angkor, rising over a lotus.',
    svg: () => { const G = '#D4AF37', GD = '#9C7A1E', P = '#4A2A6B', K = '#111';
    const spire = 'M250,14 C262,60 280,90 300,110 C290,112 286,120 296,130 C322,150 340,180 344,210 C334,212 330,220 340,228 C372,256 390,300 392,340 H108 C110,300 128,256 160,228 C170,220 166,212 156,210 C160,180 178,150 204,130 C214,120 210,112 200,110 C220,90 238,60 250,14 Z';
    return `<path d="${spire}" fill="${G}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M250,60 C258,90 270,108 282,120 M250,60 C242,90 230,108 218,120 M196,150 H304 M176,230 H324" fill="none" stroke="${GD}" stroke-width="4"/>
    <rect x="80" y="340" width="340" height="110" rx="8" fill="${P}" stroke="${K}" stroke-width="5"/>
    <g transform="translate(250 262) scale(0.62) translate(-250 -206)">${DIVICON.lotus(G)}</g>
    <text x="250" y="400" ${SERIF} font-size="25" fill="${G}" text-anchor="middle" letter-spacing="1">SOUTHEAST ASIA</text>
    <text x="250" y="430" ${SANS} font-size="15" fill="${G}" text-anchor="middle" letter-spacing="8">DIVISION</text>`; } },

  'div_africa.png': { colors: ['#3E2A1E', '#E8D9B8'], about: 'Bogolan, the mudcloth of Mali, painted in earth tones around a baobab, the great tree of the African savanna.',
    svg: () => { const D2 = '#3E2A1E', C = '#E8D9B8', O = '#C9734A', K = '#111';
    let mud = '';
    for (let k = 0; k < 24; k++) { const a = k * 15; mud += `<g transform="rotate(${a} 250 250)"><path d="M244,26 H256 M244,40 H256 M250,22 V44" stroke="${C}" stroke-width="3"/><circle cx="250" cy="58" r="3" fill="${C}"/></g>`; }
    for (let k = 0; k < 48; k++) mud += `<path d="M0,0 l6,-8 l6,8" fill="none" stroke="${C}" stroke-width="2.5" transform="rotate(${k * 7.5} 250 250) translate(244 74)"/>`;
    return `<circle cx="250" cy="250" r="236" fill="${D2}" stroke="${K}" stroke-width="6"/>${mud}
    <circle cx="250" cy="250" r="160" fill="${C}" stroke="${O}" stroke-width="8"/>
    <g transform="translate(250 230) scale(1.05) translate(-250 -206)">${DIVICON.baobab(O)}</g>
    <path d="M110,308 Q250,330 390,308 L390,356 Q250,378 110,356 Z" fill="${O}" stroke="${K}" stroke-width="4"/>
    <text x="250" y="346" ${SERIF} font-size="34" fill="${C}" text-anchor="middle" letter-spacing="10">AFRICA</text>`; } },

  'div_arabia.png': { colors: ['#0B5F5A', '#D4AF37'], about: 'A mashrabiya, the carved wooden lattice of Arab windows, framing a dhow under sail, with the name in Arabic and English.',
    svg: () => { const T = '#0B5F5A', G = '#D4AF37', C = '#F3EAD3', K = '#111';
    const arch = 'M90,470 V200 C90,110 160,50 250,24 C340,50 410,110 410,200 V470 Z';
    let lat = ''; for (let y = 40; y < 470; y += 30) for (let x = 90 + ((y / 30) % 2) * 15; x < 410; x += 30) lat += rubElHizb(x, y, 9, 'none', G, 2);
    return `<path d="${arch}" fill="${T}" stroke="${G}" stroke-width="10"/>
    <clipPath id="arc"><path d="${arch}"/></clipPath><g clip-path="url(#arc)">${lat}</g>
    <path d="M150,330 V210 C150,160 190,124 250,110 C310,124 350,160 350,210 V330 Z" fill="${C}" stroke="${G}" stroke-width="6"/>
    <g transform="translate(250 232) scale(0.95) translate(-250 -206)">${DIVICON.dhow(T)}</g>
    <rect x="110" y="344" width="280" height="96" rx="8" fill="${T}" stroke="${G}" stroke-width="5"/>
    <text x="250" y="386" font-family="DejaVu Sans, sans-serif" font-weight="bold" font-size="32" fill="${G}" text-anchor="middle">العربية</text>
    <text x="250" y="424" ${SERIF} font-size="26" fill="${C}" text-anchor="middle" letter-spacing="8">ARABIA</text>`; } },

  'div_oceania.png': { colors: ['#14213D', '#E3A33B'], about: 'The crab-claw sail of a Polynesian voyaging canoe under the Southern Cross, ringed with the triangles of tapa cloth.',
    svg: () => { const N = '#14213D', O = '#E3A33B', BR = '#6B4A2A', C = '#F3EAD3', K = '#111';
    let tapa = ''; for (let k = 0; k < 36; k++) tapa += `<path d="M-8,0 L0,-14 L8,0 Z" fill="${k % 2 ? O : C}" transform="rotate(${k * 10} 250 250) translate(250 30)"/>`;
    return `<circle cx="250" cy="250" r="236" fill="${BR}" stroke="${K}" stroke-width="6"/>${tapa}
    <circle cx="250" cy="250" r="196" fill="${N}" stroke="${O}" stroke-width="6"/>
    ${[[250, 96, 12], [214, 130, 10], [290, 122, 10], [250, 166, 12], [272, 146, 6]].map(([x, y, r]) => star(x, y, r, C)).join('')}
    <path d="M250,300 V176" stroke="${C}" stroke-width="5"/>
    <path d="M250,182 C300,200 326,240 322,290 L256,286 Z" fill="${O}" stroke="${K}" stroke-width="3"/><path d="M244,190 C214,212 200,250 206,286 L244,284 Z" fill="${C}" stroke="${K}" stroke-width="3"/>
    <path d="M170,300 H330 L316,318 H184 Z" fill="${BR}" stroke="${K}" stroke-width="3"/><path d="M190,330 H310" stroke="${BR}" stroke-width="6"/>
    <path d="M140,344 Q170,334 200,344 T260,344 T320,344 T360,344" fill="none" stroke="#6FA8DC" stroke-width="5"/>
    <text x="250" y="398" ${SERIF} font-size="36" fill="${C}" text-anchor="middle" letter-spacing="8">OCEANIA</text>`; } },
  // ---- All-Star Games: one logo a year, for the host city, in its region's style, with the year and a star ----
  'allstar_1873.png': { colors: ['#C8102E', '#D4AF37'], about: 'Taipei was to host the 1873 All-Star Game. A Taiwanese temple roof with swallowtail ridges sits under a gold star, ringed in red and gold, with the game\'s name in Chinese: 台北全明星賽, the Taipei All-Star Game.',
    svg: () => { const R = '#C8102E', G = '#D4AF37', N = '#14213D', C = '#FBF3E0', K = '#111';
    const ZH = `font-family="WenQuanYi Zen Hei, sans-serif" font-weight="bold"`;
    return `<circle cx="250" cy="250" r="238" fill="${G}"/><circle cx="250" cy="250" r="226" fill="${R}"/><circle cx="250" cy="250" r="168" fill="${C}" stroke="${G}" stroke-width="8"/>
    ${ring('SBL ALL-STAR GAME', 192, { size: 30, spacing: 6 })}${ring('TAIPEI · 1873', 192, { size: 30, spacing: 8, bottom: true })}
    ${star(250, 140, 46, G).replace('/>', ` stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`)}
    <path d="M118,236 C160,236 200,222 220,200 H280 C300,222 340,236 382,236 C392,226 398,210 404,196 L410,214 C398,240 380,256 360,256 H140 C120,256 102,240 90,214 L96,196 C102,210 108,226 118,236 Z" fill="${R}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <rect x="160" y="256" width="180" height="16" fill="${G}" stroke="${K}" stroke-width="3"/>
    <rect x="176" y="272" width="148" height="50" fill="${R}" stroke="${K}" stroke-width="3"/>${[188, 226, 264, 302].map(x => `<rect x="${x}" y="282" width="12" height="40" fill="${G}"/>`).join('')}
    <text x="250" y="368" ${ZH} font-size="36" fill="${N}" text-anchor="middle">台北全明星賽</text>`; } },

  'allstar_1874.png': { colors: ['#14213D', '#F2B705'], about: 'Caracas hosted the 1874 All-Star Game. El Ávila, the mountain over the city, rises under a gold star in a Venezuelan winter-league badge, with the game\'s name in Spanish: Juego de Estrellas.',
    svg: () => latBadge('#14213D', '#F2B705', '#DDEBF7', 'CARACAS · 1874', 'Juego de Estrellas',
      `<rect x="60" y="140" width="380" height="300" fill="#DDEBF7"/>${star(318, 196, 30, '#F2B705').replace('/>', ' stroke="#111" stroke-width="3" stroke-linejoin="round"/>')}
      <path d="M70,360 L150,262 L196,292 L262,214 L330,280 L370,250 L440,360 Z" fill="#2F7D4A" stroke="#111" stroke-width="4" stroke-linejoin="round"/>
      <path d="M262,214 L282,240 L270,236 L262,248 L252,236 Z" fill="#fff"/><path d="M70,360 H440 V440 H70 Z" fill="#C9A24A"/>
      ${[120, 170, 220, 280, 330, 380].map(x => `<rect x="${x}" y="334" width="26" height="30" fill="#F3EAD3" stroke="#111" stroke-width="2"/><path d="M${x - 3},334 L${x + 13},322 L${x + 29},334 Z" fill="#B5462E" stroke="#111" stroke-width="2"/>`).join('')}`, 'shield', 'ribbon') },

  'allstar_1875.png': { colors: ['#0B3D91', '#E3A33B'], about: 'Mumbai hosted the 1875 All-Star Game. An Indian cricket-club shield frames a carved arch facing the Arabian Sea under a gold star, with the city\'s name in Devanagari, मुंबई.',
    svg: () => { const B = '#0B3D91', S = '#E3A33B', C = '#FBF3E0', K = '#111', DV = `font-family="FreeSans, sans-serif" font-weight="bold"`;
    return `<path d="${SHIELD}" fill="${S}" ${shieldAt(1.06)}/><path d="${SHIELD}" fill="${B}"/>
    <rect x="90" y="50" width="320" height="70" fill="${S}"/><text x="250" y="96" ${SERIF} font-size="30" fill="${B}" text-anchor="middle" letter-spacing="2" textLength="280" lengthAdjust="spacingAndGlyphs">ALL-STAR GAME</text>
    <clipPath id="mbc"><path d="M120,136 H380 V236 C380,320 320,370 250,396 C180,370 120,320 120,236 Z"/></clipPath>
    <path d="M120,136 H380 V236 C380,320 320,370 250,396 C180,370 120,320 120,236 Z" fill="${C}"/>
    <g clip-path="url(#mbc)"><rect x="110" y="312" width="280" height="100" fill="#6FA8DC"/><path d="M110,322 Q140,312 170,322 T230,322 T290,322 T350,322 T410,322" fill="none" stroke="#fff" stroke-width="4"/>
    <path d="M176,312 V214 C176,176 210,150 250,140 C290,150 324,176 324,214 V312 Z" fill="#E8D5B0" stroke="${K}" stroke-width="4"/>
    <path d="M206,312 V230 C206,204 226,188 250,182 C274,188 294,204 294,230 V312 Z" fill="${B}" stroke="${K}" stroke-width="3"/>
    ${[170, 330].map(x => `<rect x="${x - 10}" y="168" width="20" height="144" fill="#E8D5B0" stroke="${K}" stroke-width="3"/><path d="M${x - 12},168 Q${x},146 ${x + 12},168 Z" fill="${S}" stroke="${K}" stroke-width="3"/>`).join('')}
    ${star(250, 244, 30, S).replace('/>', ` stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`)}</g>
    <text x="250" y="418" ${DV} font-size="28" fill="#fff" text-anchor="middle">मुंबई 1875</text>`; } },

  'allstar_1876.png': { colors: ['#B5121B', '#14213D'], about: 'Montreal hosted the 1876 All-Star Game. Mount Royal stands behind a red maple leaf and a gold star, and the name is in both of the city\'s languages: Match des étoiles and All-Star Game.',
    svg: () => { const R = '#B5121B', N = '#14213D', G = '#D4AF37', C = '#F4F1EA', K = '#111';
    const leaf = 'M250,150 L262,182 L290,170 L282,206 L314,196 L304,222 L328,232 L290,256 L298,276 L262,268 L256,300 H244 L238,268 L202,276 L210,256 L172,232 L196,222 L186,196 L218,206 L210,170 L238,182 Z';
    return `<circle cx="250" cy="250" r="238" fill="${N}"/><circle cx="250" cy="250" r="226" fill="#fff"/><circle cx="250" cy="250" r="214" fill="${N}"/>
    <circle cx="250" cy="250" r="156" fill="${C}" stroke="${G}" stroke-width="6"/>
    ${ring('MATCH DES ÉTOILES', 180, { size: 30, spacing: 5 })}${ring('ALL-STAR GAME', 180, { size: 30, spacing: 8, bottom: true })}
    <clipPath id="mtc"><circle cx="250" cy="250" r="152"/></clipPath><g clip-path="url(#mtc)"><path d="M90,330 C160,250 220,236 260,250 C310,236 360,262 420,330 V420 H90 Z" fill="#5E8C5A"/></g>
    <path d="${leaf}" fill="${R}" stroke="${K}" stroke-width="4" stroke-linejoin="round" transform="translate(0 -24)"/>
    ${star(250, 206, 26, G).replace('/>', ` stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`)}
    <text x="250" y="338" font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold" font-size="46" fill="${N}" text-anchor="middle" stroke="#fff" stroke-width="6" paint-order="stroke">Montréal</text>
    <text x="250" y="378" ${SANS} font-size="24" fill="${R}" text-anchor="middle" letter-spacing="8">1876</text>`; } },

  'allstar_1877.png': { colors: ['#1F4E8C', '#FFFFFF'], about: 'Porto hosted the 1877 All-Star Game. The Clérigos Tower rises over the Douro and a rabelo wine boat on a crest of blue-and-white azulejo tiles, with the game\'s name in Portuguese: Jogo das Estrelas.',
    svg: () => { const B = '#1F4E8C', W = '#fff', G = '#C9A227', K = '#111';
    let tiles = ''; for (let x = 90; x < 410; x += 40) for (let y = 50; y < 460; y += 40) tiles += `<rect x="${x + 4}" y="${y + 4}" width="32" height="32" fill="none" stroke="${B}" stroke-width="2"/><circle cx="${x + 20}" cy="${y + 20}" r="6" fill="${B}"/>`;
    return `<path d="${SHIELD}" fill="${G}" ${shieldAt(1.06)}/><path d="${SHIELD}" fill="${W}"/><clipPath id="poc"><path d="${SHIELD}"/></clipPath><g clip-path="url(#poc)" opacity="0.22">${tiles}</g>
    <rect x="90" y="50" width="320" height="76" fill="${B}"/><text x="250" y="100" ${SERIF} font-size="28" fill="${W}" text-anchor="middle" letter-spacing="2" textLength="290" lengthAdjust="spacingAndGlyphs">JOGO DAS ESTRELAS</text>
    ${star(250, 146, 18, G).replace('/>', ` stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`)}
    <rect x="232" y="190" width="36" height="120" fill="#E8D5B0" stroke="${K}" stroke-width="3"/><path d="M228,190 H272 L262,176 H238 Z" fill="#E8D5B0" stroke="${K}" stroke-width="3"/><path d="M244,176 Q250,156 256,176 Z" fill="${G}" stroke="${K}" stroke-width="2"/>
    ${[210, 240, 270].map(y => `<rect x="244" y="${y}" width="12" height="18" rx="6" fill="${B}"/>`).join('')}
    <path d="M150,310 H350 V326 H150 Z" fill="#E8D5B0" stroke="${K}" stroke-width="3"/>
    <path d="M110,336 Q140,326 170,336 T230,336 T290,336 T350,336 T390,336 V360 H110 Z" fill="${B}"/>
    <path d="M196,332 H300 L288,346 H208 Z" fill="#7A5A3A" stroke="${K}" stroke-width="2"/><path d="M246,332 V296 L276,326 Z" fill="${W}" stroke="${K}" stroke-width="2"/>
    <text x="250" y="402" ${SERIF} font-size="44" fill="${B}" text-anchor="middle" letter-spacing="8">PORTO</text>
    <text x="250" y="432" ${SANS} font-size="20" fill="${B}" text-anchor="middle" letter-spacing="6">1877 · SBL</text>`; } },

  'allstar_1878.png': { colors: ['#C41E3A', '#0C2340'], about: 'St. Louis hosted the 1878 All-Star Game. The Eads Bridge, whose steel arches first spanned the Mississippi in 1874, crosses the river under a gold star, on a home plate with the city in script.',
    svg: () => { const R = '#C41E3A', N = '#0C2340', G = '#E3B23C', K = '#111';
    const plate = 'M60,60 H440 V300 L250,470 L60,300 Z';
    return `<path d="${plate}" fill="${N}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M80,80 H420 V292 L250,444 L80,292 Z" fill="#fff"/>
    <text x="250" y="126" ${SANS} font-size="30" fill="${N}" text-anchor="middle" letter-spacing="3" textLength="300" lengthAdjust="spacingAndGlyphs">ALL-STAR GAME</text>
    ${star(250, 176, 30, G).replace('/>', ` stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`)}
    <path d="M92,286 Q130,268 168,286 T244,286 T320,286 T408,286 V300 L360,344 H140 L92,300 Z" fill="#6FA8DC"/>
    <path d="M92,236 H408" stroke="${N}" stroke-width="10"/><path d="M92,250 H408" stroke="${N}" stroke-width="4"/>
    ${[[100, 180], [180, 320], [320, 400]].map(([a, b]) => `<path d="M${a},286 Q${(a + b) / 2},${b - a > 100 ? 206 : 222} ${b},286" fill="none" stroke="${N}" stroke-width="7"/>`).join('')}
    ${[180, 320].map(x => `<rect x="${x - 9}" y="236" width="18" height="60" fill="#B8A88A" stroke="${K}" stroke-width="3"/>`).join('')}
    <text x="250" y="336" font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold" font-size="52" fill="${R}" text-anchor="middle" stroke="${N}" stroke-width="3" paint-order="stroke" textLength="280" lengthAdjust="spacingAndGlyphs">St. Louis</text>
    <path d="M160,350 Q250,364 340,350" fill="none" stroke="${R}" stroke-width="6" stroke-linecap="round"/>
    <text x="250" y="392" ${SANS} font-size="22" fill="${N}" text-anchor="middle" letter-spacing="4">1878</text>`; } },

  'allstar_1879.png': { colors: ['#0D2C6C', '#D71920'], about: 'Paris hosted the 1879 All-Star Game. The Arc de Triomphe stands under a gold star on a blue roundel with a red ring, in the manner of a Paris football club, with the game\'s name in French: Match des étoiles.',
    svg: () => { const B = '#0D2C6C', R = '#D71920', G = '#D4AF37', C = '#F4F1EA', K = '#111';
    return `<circle cx="250" cy="250" r="238" fill="${R}"/><circle cx="250" cy="250" r="224" fill="${B}"/><circle cx="250" cy="250" r="150" fill="${C}" stroke="${G}" stroke-width="6"/>
    ${ring('MATCH DES ÉTOILES', 180, { size: 32, spacing: 5 })}${ring('PARIS · 1879', 180, { size: 32, spacing: 10, bottom: true })}
    ${star(250, 152, 26, G).replace('/>', ` stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`)}
    <path d="M166,330 V214 H334 V330 H284 V262 C284,236 268,222 250,222 C232,222 216,236 216,262 V330 Z" fill="#E8D5B0" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <rect x="156" y="190" width="188" height="24" fill="#E8D5B0" stroke="${K}" stroke-width="4"/><rect x="166" y="180" width="168" height="10" fill="#E8D5B0" stroke="${K}" stroke-width="3"/>
    <path d="M172,232 H208 M292,232 H328" stroke="${K}" stroke-width="3"/>
    <path d="M110,334 H390" stroke="${B}" stroke-width="6"/>
    <text x="250" y="362" ${SANS} font-size="17" fill="${B}" text-anchor="middle" letter-spacing="3">ALL-STAR GAME</text>`; } },

  'allstar_1880.png': { colors: ['#0C2340', '#C4CED3'], about: 'New York hosted the 1880 All-Star Game. A Gothic tower of the Brooklyn Bridge, already standing over the East River while the span was being built, rises on a big navy star, with the city in script on a red ribbon.',
    svg: () => { const N = '#0C2340', R = '#C8102E', S = '#C4CED3', K = '#111';
    const pts = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 104 : 240; pts.push(`${(250 + r * Math.cos(a)).toFixed(1)},${(262 + r * Math.sin(a)).toFixed(1)}`); }
    return `<polygon points="${pts.join(' ')}" fill="${N}" stroke="${S}" stroke-width="10" stroke-linejoin="round"/>
    <text x="250" y="150" ${SANS} font-size="30" fill="#fff" text-anchor="middle" letter-spacing="2">1880</text>
    <path d="M214,300 V196 H286 V300 Z" fill="#B8A88A" stroke="${K}" stroke-width="4"/><path d="M208,196 H292 V182 H208 Z" fill="#B8A88A" stroke="${K}" stroke-width="3"/>
    ${[226, 258].map(x => `<path d="M${x},300 V236 Q${x + 8},220 ${x + 16},236 V300 Z" fill="${N}" stroke="${K}" stroke-width="2"/>`).join('')}
    <path d="M60,260 Q214,180 214,200 M286,200 Q286,180 440,260" fill="none" stroke="${S}" stroke-width="4"/>
    <path d="M40,290 L80,276 V330 L40,344 L58,316 Z M460,290 L420,276 V330 L460,344 L442,316 Z" fill="${R}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M76,272 Q250,300 424,272 V326 Q250,354 76,326 Z" fill="${R}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <text x="250" y="322" font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold" font-size="44" fill="#fff" text-anchor="middle">New York</text>
    <text x="250" y="508" ${SANS} font-size="34" fill="${N}" text-anchor="middle" letter-spacing="5">ALL-STAR GAME</text>`; } },

  'allstar_1881.png': { colors: ['#0B2D5B', '#FF6600'], about: 'Busan hosted the 1881 All-Star Game. A seagull, the city\'s bird, flies over the waves of the harbor and a gold star on a baseball, in the style of Korean baseball marks, with the game\'s name in Hangul: 부산 올스타전, the Busan All-Star Game.',
    svg: () => { const N = '#0B2D5B', O = '#FF6600', G = '#F2B705', K = '#1a1a1a', KO = `font-family="WenQuanYi Zen Hei, sans-serif" font-weight="bold"`;
    return `${baseball(250, 220, 150, N)}
    ${star(250, 150, 40, G).replace('/>', ` stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`)}
    <path d="M140,236 C176,196 222,204 250,240 C278,204 324,196 360,236 C330,226 296,232 272,262 L250,256 L228,262 C204,232 170,226 140,236 Z" fill="#fff" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M232,248 L214,256 L232,258 Z" fill="${O}" stroke="${K}" stroke-width="2"/>
    <path d="M110,300 Q140,284 170,300 T230,300 T290,300 T350,300 T390,300" fill="none" stroke="#3D7CC9" stroke-width="8" stroke-linecap="round"/>
    <text x="250" y="398" font-family="DejaVu Sans, sans-serif" font-style="italic" font-weight="bold" font-size="70" fill="${O}" text-anchor="middle" stroke="${N}" stroke-width="10" paint-order="stroke">ALL-STAR</text>
    <text x="250" y="452" ${KO} font-size="40" fill="${N}" text-anchor="middle" stroke="#fff" stroke-width="6" paint-order="stroke">부산 올스타전 1881</text>`; } },
  'allstar_1882.png': { colors: ['#0C2340', '#E31937'], about: 'Cleveland hosted the 1882 All-Star Game. The harbor lighthouse on Lake Erie, rebuilt in 1872, shines from the middle of a baseball diamond under a gold star, with the city in script.',
    svg: () => { const N = '#0C2340', R = '#E31937', G = '#E3B23C', K = '#111';
    return `<polygon points="250,14 486,250 250,486 14,250" fill="${N}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <polygon points="250,44 456,250 250,456 44,250" fill="#5E8C3A"/><polygon points="250,112 388,250 250,388 112,250" fill="#C9A26B"/>
    ${[[250, 52], [448, 250], [52, 250]].map(([x, y]) => `<rect x="${x - 12}" y="${y - 12}" width="24" height="24" fill="#fff" transform="rotate(45 ${x} ${y})"/>`).join('')}
    <clipPath id="clc"><circle cx="250" cy="232" r="96"/></clipPath><circle cx="250" cy="232" r="96" fill="#DDEBF7" stroke="#fff" stroke-width="6"/>
    <g clip-path="url(#clc)"><rect x="150" y="270" width="200" height="60" fill="#3D7CC9"/><path d="M150,276 Q175,268 200,276 T250,276 T300,276 T350,276" fill="none" stroke="#fff" stroke-width="3"/>
    <path d="M236,270 L240,196 H260 L264,270 Z" fill="#fff" stroke="${K}" stroke-width="3"/><rect x="240" y="214" width="20" height="10" fill="${R}"/><rect x="238" y="240" width="24" height="10" fill="${R}"/>
    <rect x="236" y="180" width="28" height="16" fill="#FFE58A" stroke="${K}" stroke-width="3"/><path d="M232,180 L250,164 L268,180 Z" fill="${N}" stroke="${K}" stroke-width="3"/>
    <path d="M268,188 L330,170 V206 Z M232,188 L170,170 V206 Z" fill="#FFE58A" opacity="0.7"/></g>
    ${star(250, 116, 22, G).replace('/>', ` stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`)}
    <text x="250" y="366" font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold" font-size="54" fill="#fff" text-anchor="middle" stroke="${N}" stroke-width="10" paint-order="stroke" textLength="290" lengthAdjust="spacingAndGlyphs">Cleveland</text>
    <text x="250" y="406" ${SANS} font-size="20" fill="#fff" text-anchor="middle" letter-spacing="3" stroke="${N}" stroke-width="6" paint-order="stroke">ALL-STAR GAME</text>
    <text x="250" y="436" ${SANS} font-size="22" fill="${G}" text-anchor="middle" letter-spacing="4" stroke="${N}" stroke-width="6" paint-order="stroke">1882</text>`; } },

  'allstar_1883.png': { colors: ['#0B2A5B', '#D7263D'], about: 'Sydney hosted the 1883 All-Star Game. A ship under sail crosses the harbor beneath the Southern Cross, beside a red waratah, the flower of New South Wales, on a modern Australian badge.',
    svg: () => { const N = '#0B2A5B', R = '#D7263D', S = '#7FB2E5', W = '#fff', G = '#E3B23C', K = '#111';
    const hex = [0, 1, 2, 3, 4, 5].map(k => { const a = Math.PI / 6 + k * Math.PI / 3; return `${(250 + 236 * Math.cos(a)).toFixed(1)},${(250 + 236 * Math.sin(a)).toFixed(1)}`; }).join(' ');
    const hex2 = [0, 1, 2, 3, 4, 5].map(k => { const a = Math.PI / 6 + k * Math.PI / 3; return `${(250 + 214 * Math.cos(a)).toFixed(1)},${(250 + 214 * Math.sin(a)).toFixed(1)}`; }).join(' ');
    return `<polygon points="${hex}" fill="${R}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><polygon points="${hex2}" fill="${N}"/>
    <text x="250" y="128" ${SANS} font-size="24" fill="${W}" text-anchor="middle" letter-spacing="3" textLength="240" lengthAdjust="spacingAndGlyphs">ALL-STAR GAME</text>
    ${[[312, 150, 13], [286, 186, 11], [340, 180, 11], [312, 214, 13], [326, 196, 6]].map(([x, y, r]) => star(x, y, r, W)).join('')}
    <path d="M100,300 Q130,290 160,300 T220,300 T280,300 T340,300 T400,300 V320 H100 Z" fill="${S}"/>
    <path d="M186,300 H262 L252,312 H196 Z" fill="#7A5A3A" stroke="${K}" stroke-width="2"/><path d="M222,300 V188" stroke="${K}" stroke-width="3"/>
    <path d="M224,192 C244,214 250,256 244,294 H224 Z M220,206 C204,226 198,262 202,292 H220 Z" fill="${W}" stroke="${K}" stroke-width="2"/>
    ${[0, 40, 80, 120, 160, 200, 240, 280, 320].map(a => `<ellipse cx="150" cy="208" rx="9" ry="26" fill="${R}" stroke="${K}" stroke-width="2" transform="rotate(${a} 150 236)"/>`).join('')}<circle cx="150" cy="236" r="16" fill="#8E1B2B" stroke="${K}" stroke-width="2"/>
    ${star(400, 236, 16, G).replace('/>', ` stroke="${K}" stroke-width="2"/>`)}
    <text x="250" y="378" ${SERIF} font-size="58" fill="${W}" text-anchor="middle" letter-spacing="6">SYDNEY</text>
    <text x="250" y="418" ${SANS} font-size="24" fill="${G}" text-anchor="middle" letter-spacing="8">1883</text>`; } },
  'allstar_1884.png': { colors: ['#00778B', '#1D1160'], about: 'Charlotte hosted the 1884 All-Star Game. The Queen City\'s crown sits over a hornets\' nest, the emblem the city took from the Revolution, when a British general called it a hornets\' nest of rebellion, on a chain-stitched patch with the city in script.',
    svg: () => { const T = '#00778B', P = '#1D1160', G = '#E3B23C', C = '#F4F1EA', K = '#111';
    return `<rect x="30" y="70" width="440" height="360" rx="70" fill="${P}" stroke="${K}" stroke-width="6"/>
    <rect x="46" y="86" width="408" height="328" rx="56" fill="${C}"/><rect x="58" y="98" width="384" height="304" rx="46" fill="none" stroke="${T}" stroke-width="4" stroke-dasharray="10 7"/>
    <path d="M186,196 L172,140 L214,166 L250,124 L286,166 L328,140 L314,196 Z" fill="${G}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    ${[172, 250, 328].map((x, k) => `<circle cx="${x}" cy="${k === 1 ? 122 : 138}" r="8" fill="${G}" stroke="${K}" stroke-width="3"/>`).join('')}
    ${star(250, 170, 16, P)}
    <ellipse cx="250" cy="232" rx="58" ry="34" fill="#C9A26B" stroke="${K}" stroke-width="4"/>${[214, 232, 250].map(y => `<path d="M${250 - Math.sqrt(1 - ((y - 232) / 34) ** 2) * 56},${y} H${250 + Math.sqrt(1 - ((y - 232) / 34) ** 2) * 56}" stroke="${K}" stroke-width="2.5"/>`).join('')}<circle cx="250" cy="256" r="6" fill="${K}"/>
    <text x="250" y="322" font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold" font-size="64" fill="${T}" text-anchor="middle" stroke="${P}" stroke-width="3" paint-order="stroke" textLength="320" lengthAdjust="spacingAndGlyphs">Charlotte</text>
    <path d="M110,338 Q250,358 390,338" fill="none" stroke="${T}" stroke-width="6" stroke-linecap="round"/>
    <text x="250" y="384" ${SANS} font-size="22" fill="${P}" text-anchor="middle" letter-spacing="3">ALL-STAR GAME · 1884</text>`; } },

  'allstar_1885.png': { colors: ['#DA291C', '#1C2C5B'], about: 'Manchester hosted the 1885 All-Star Game. The red rose of Lancashire blooms before the mill chimneys of Cottonopolis, the cotton capital of the world, on an oval crest in the manner of an English football club.',
    svg: () => { const R = '#DA291C', N = '#1C2C5B', G = '#D4AF37', C = '#F4F1EA', K = '#111';
    const rose = [0, 72, 144, 216, 288].map(a => `<circle cx="250" cy="214" r="22" fill="${R}" stroke="${K}" stroke-width="3" transform="rotate(${a} 250 240)"/>`).join('') + [36, 108, 180, 252, 324].map(a => `<path d="M250,206 L256,198 L262,210 Z" fill="#2F6B2F" transform="rotate(${a} 250 240)"/>`).join('');
    return `<ellipse cx="250" cy="250" rx="206" ry="242" fill="${G}"/><ellipse cx="250" cy="250" rx="194" ry="230" fill="${N}"/>
    <ellipse cx="250" cy="238" rx="150" ry="168" fill="${C}" stroke="${G}" stroke-width="6"/>
    <clipPath id="mnc"><ellipse cx="250" cy="238" rx="146" ry="164"/></clipPath><g clip-path="url(#mnc)">
    <path d="M100,330 V270 H150 V230 H200 V280 H300 V240 H350 V270 H400 V330 Z" fill="#7A3B2E" stroke="${K}" stroke-width="3"/>
    ${[[136, 150], [178, 128], [322, 128], [364, 150]].map(([x, y]) => `<rect x="${x - 8}" y="${y}" width="16" height="${280 - y}" fill="#7A3B2E" stroke="${K}" stroke-width="3"/><path d="M${x - 6},${y - 6} q8,-14 20,-20 q10,-6 24,-4" fill="none" stroke="#9AA4AE" stroke-width="8" stroke-linecap="round" opacity="0.8"/>`).join('')}
    ${[120, 160, 220, 260, 320, 360].map(x => `<rect x="${x}" y="292" width="14" height="18" fill="#FFE58A"/>`).join('')}</g>
    ${rose}<circle cx="250" cy="240" r="12" fill="${G}" stroke="${K}" stroke-width="2"/>
    ${star(250, 108, 18, G).replace('/>', ` stroke="${K}" stroke-width="2"/>`)}
        <path d="M60,360 L96,344 V400 L60,416 L80,388 Z M440,360 L404,344 V400 L440,416 L420,388 Z" fill="${R}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M90,340 Q250,364 410,340 V398 Q250,422 90,398 Z" fill="${C}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <text x="250" y="390" ${SERIF} font-size="38" fill="${N}" text-anchor="middle" letter-spacing="2" textLength="290" lengthAdjust="spacingAndGlyphs">MANCHESTER</text>
    <text x="250" y="440" ${SANS} font-size="17" fill="#fff" text-anchor="middle" letter-spacing="3">ALL-STAR GAME</text>
    <text x="250" y="466" ${SANS} font-size="20" fill="${G}" text-anchor="middle" letter-spacing="6">1885</text>`; } },

  'allstar_1886.png': { colors: ['#005293', '#D21034'], about: 'Panama City hosted the 1886 All-Star Game, while the French were digging their canal across the isthmus. A steam dredge works the cut between green hills under a gold star, on a gear-shaped winter-league badge with the game\'s name in Spanish.',
    svg: () => latBadge('#005293', '#D21034', '#DDEBF7', 'PANAMÁ · 1886', 'Juego de Estrellas',
      `<rect x="80" y="80" width="340" height="340" fill="#DDEBF7"/>${star(250, 148, 26, '#F2B705').replace('/>', ' stroke="#111" stroke-width="3"/>')}
      <path d="M90,300 C140,220 190,214 226,262 L226,300 Z M410,300 C360,220 310,214 274,262 L274,300 Z" fill="#2F7D4A" stroke="#111" stroke-width="3"/>
      <rect x="90" y="292" width="320" height="40" fill="#3D7CC9"/>
      <path d="M210,292 H300 L292,306 H218 Z" fill="#6B4A2A" stroke="#111" stroke-width="3"/><rect x="228" y="262" width="36" height="30" fill="#8A6A4A" stroke="#111" stroke-width="3"/>
      <rect x="252" y="230" width="8" height="32" fill="#333"/><path d="M256,226 q6,-12 18,-16" fill="none" stroke="#9AA4AE" stroke-width="7" stroke-linecap="round"/>
      <path d="M232,270 L196,236 L188,246 L224,280" fill="none" stroke="#111" stroke-width="5"/><path d="M182,240 l-10,12 l14,6 z" fill="#555" stroke="#111" stroke-width="2"/>`, 'gear', 'arch') },

  'allstar_1887.png': { colors: ['#8B4513', '#F2B705'], about: 'Accra hosted the 1887 All-Star Game. Osu Castle stands on the coast under Nsoromma, the adinkra symbol of a star of the heavens, inside a ring of adinkra stamps, the symbols printed on cloth across Ghana.',
    svg: () => { const B = '#5A3A1E', T = '#C67B3C', G = '#F2B705', GN = '#006B3F', C = '#F3EAD3', K = '#111';
    let r = ''; const n = 16;
    for (let i = 0; i < n; i++) { const a = i * 2 * Math.PI / n, x = 250 + 204 * Math.cos(a), y = 250 + 204 * Math.sin(a), rot = a * 180 / Math.PI + 90;
      r += i % 2 ? `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)})"><circle r="16" fill="none" stroke="${K}" stroke-width="4"/><circle r="9" fill="none" stroke="${K}" stroke-width="3"/><circle r="3" fill="${K}"/></g>`
        : `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)})"><path d="M0,-16 L4,-4 L16,0 L4,4 L0,16 L-4,4 L-16,0 L-4,-4 Z" fill="${K}"/><circle r="4" fill="${T}"/></g>`; }
    const nsoromma = `<g transform="translate(250 150)">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M0,-34 Q8,-16 0,-8 Q-8,-16 0,-34 Z" fill="${G}" stroke="${K}" stroke-width="2.5" transform="rotate(${a})"/>`).join('')}<circle r="10" fill="${G}" stroke="${K}" stroke-width="3"/></g>`;
    return `<circle cx="250" cy="250" r="238" fill="${T}" stroke="${K}" stroke-width="6"/>${r}<circle cx="250" cy="250" r="170" fill="${C}" stroke="${K}" stroke-width="5"/>
    ${nsoromma}
    <path d="M150,300 V238 H176 V222 H192 V238 H226 V214 H246 V196 H258 V214 H278 V238 H312 V222 H328 V238 H350 V300 Z" fill="#fff" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    ${[184, 236, 268, 320].map(x => `<rect x="${x - 6}" y="252" width="12" height="18" rx="6" fill="${B}"/>`).join('')}
    <path d="M94,300 Q130,290 166,300 T238,300 T310,300 T406,300 V318 H94 Z" fill="#3D7CC9"/>
    <path d="M60,370 L98,350 L98,412 L60,432 L82,402 Z M440,370 L402,350 L402,412 L440,432 L418,402 Z" fill="${GN}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M94,346 Q250,370 406,346 L406,408 Q250,432 94,408 Z" fill="${G}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <text x="250" y="384" ${SERIF} font-size="34" fill="${B}" text-anchor="middle" letter-spacing="6">ACCRA</text>
    <text x="250" y="404" ${SANS} font-size="13" fill="${B}" text-anchor="middle" letter-spacing="2">ALL-STAR GAME · 1887</text>`; } },

  'allstar_1888.png': { colors: ['#1E1E9E', '#D4AF37'], about: 'Naples hosted the 1888 All-Star Game. Castel Nuovo, the castle of the Angevin and Aragonese kings, stands on the harbor with its white marble triumphal arch between two round towers, under an eight-pointed star like those on Neapolitan majolica tiles, on an Italian football shield with the game\'s name in Italian: Partita delle Stelle.',
    svg: () => { const B = '#1E1E9E', G = '#D4AF37', S = '#CFE3F5', T = '#C9B79C', W = '#F4F1EA', K = '#111';
    const sh = 'M100,70 Q175,70 250,40 Q325,70 400,70 V290 C400,380 330,432 250,466 C170,432 100,380 100,290 Z';
    return `<path d="${sh}" fill="${G}" transform="translate(250 255) scale(1.05) translate(-250 -255)"/><path d="${sh}" fill="${B}"/>
    <polygon points="${starPath(250, 100, 30).split(' ').map((p, i) => { const [x, y] = p.split(',').map(Number); return i % 2 ? `${(250 + (x - 250) * 0.5).toFixed(1)},${(100 + (y - 100) * 0.5).toFixed(1)}` : p; }).join(' ')}" fill="#fff" stroke="${G}" stroke-width="3" stroke-linejoin="round"/><circle cx="250" cy="100" r="7" fill="${B}"/>
    <text x="250" y="172" ${SERIF} font-size="44" fill="#fff" text-anchor="middle" letter-spacing="8">NAPOLI</text>
    <rect x="132" y="190" width="236" height="176" rx="14" fill="${S}" stroke="${G}" stroke-width="5"/>
    <clipPath id="nac"><rect x="134" y="192" width="232" height="172" rx="12"/></clipPath><g clip-path="url(#nac)">
    <rect x="140" y="276" width="220" height="62" fill="${T}" stroke="${K}" stroke-width="3"/>
    ${[[164, 240], [214, 226], [286, 226], [336, 240]].map(([x, y]) => `<rect x="${x - 19}" y="${y}" width="38" height="${338 - y}" fill="${T}" stroke="${K}" stroke-width="3"/>
    <path d="M${x - 22},${y} V${y - 10} H${x - 14} V${y - 4} H${x - 6} V${y - 10} H${x + 2} V${y - 4} H${x + 10} V${y - 10} H${x + 22} V${y} Z" fill="${T}" stroke="${K}" stroke-width="3"/>`).join('')}
    <path d="M233,338 V246 H267 V338 Z" fill="${W}" stroke="${K}" stroke-width="3"/><path d="M241,338 V300 Q250,284 259,300 V338 Z" fill="${B}"/>
    ${[262, 276].map(y => `<path d="M235,${y} H265" stroke="${K}" stroke-width="2"/>`).join('')}
    <rect x="130" y="338" width="240" height="30" fill="#3D7CC9"/><path d="M130,344 Q150,338 170,344 T210,344 T250,344 T290,344 T330,344 T370,344" fill="none" stroke="#fff" stroke-width="3"/></g>
    <text x="250" y="392" ${SANS} font-size="14" fill="#fff" text-anchor="middle" letter-spacing="1.5">PARTITA DELLE STELLE</text>
    <text x="250" y="420" ${SANS} font-size="22" fill="${G}" text-anchor="middle" letter-spacing="6">1888</text>`; } },

  'allstar_1889.png': { colors: ['#B8BCC2', '#203468'], about: 'Athens hosted the 1889 All-Star Game. Its logo is struck like an Athenian tetradrachm, the silver coin of the ancient city: Athena\'s owl with an olive sprig, the waning crescent and the letters ΑΘΕ, with the game\'s name in Greek: Αγώνας των Αστέρων.',
    svg: () => { const S = '#B8BCC2', D = '#6E737A', N = '#203468', G = '#D4AF37', K = '#2B2E33';
    const edge = Array.from({ length: 72 }, (_, i) => { const a = i * Math.PI / 36, r = 234 + 5 * Math.sin(7 * a) + 3 * Math.cos(11 * a); return `${(250 + r * Math.cos(a)).toFixed(1)},${(250 + r * Math.sin(a)).toFixed(1)}`; }).join(' ');
    const leaves = [[160, 190, -40], [174, 214, -20], [150, 222, -70], [182, 240, -10], [160, 250, -60]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="16" fill="${D}" stroke="${K}" stroke-width="2" transform="rotate(${r} ${x} ${y})"/>`).join('');
    return `<polygon points="${edge}" fill="${S}" stroke="${D}" stroke-width="6" stroke-linejoin="round"/>
    <circle cx="250" cy="250" r="166" fill="#A7ACB3" stroke="${D}" stroke-width="4"/>
    ${ring('ΑΓΩΝΑΣ ΤΩΝ ΑΣΤΕΡΩΝ', 190, { size: 28, spacing: 4, fill: N })}${ring('ATHENS · 1889', 190, { size: 28, spacing: 8, fill: N, bottom: true })}
    <path d="M146,170 A26,26 0 1 0 172,128 A20,20 0 1 1 146,170 Z" fill="${D}" stroke="${K}" stroke-width="2.5"/>
    <path d="M170,256 Q190,226 200,196" fill="none" stroke="${K}" stroke-width="3"/>${leaves}<circle cx="196" cy="204" r="6" fill="${D}" stroke="${K}" stroke-width="2"/>
    <path d="M250,176 C306,176 322,236 314,296 C308,336 284,356 250,358 C216,356 192,336 186,296 C178,236 194,176 250,176 Z" fill="#9097A0" stroke="${K}" stroke-width="4"/>
    <path d="M212,186 L206,156 L230,176 Z M288,186 L294,156 L270,176 Z" fill="#9097A0" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>
    ${[230, 270].map(x => `<circle cx="${x}" cy="206" r="18" fill="#DADDE1" stroke="${K}" stroke-width="3"/><circle cx="${x}" cy="206" r="8" fill="${K}"/>`).join('')}
    <path d="M244,222 L256,222 L250,238 Z" fill="${D}" stroke="${K}" stroke-width="2"/>
    ${[262, 284, 306, 328].map(y => `<path d="M${214 + (y - 262) / 6},${y} Q250,${y + 12} ${286 - (y - 262) / 6},${y}" fill="none" stroke="${K}" stroke-width="2.5"/>`).join('')}
    <path d="M226,358 V370 M238,358 V370 M262,358 V370 M274,358 V370 M206,370 H296" stroke="${K}" stroke-width="3"/>
    ${['Α', 'Θ', 'Ε'].map((c, k) => `<text x="356" y="${232 + k * 40}" ${SERIF} font-size="36" fill="${K}" text-anchor="middle">${c}</text>`).join('')}`; } },

  'allstar_1890.png': { colors: ['#003278', '#E81828'], about: 'Philadelphia hosted the 1890 All-Star Game. The steeple of Independence Hall, where the Declaration and the Constitution were signed, rises on a felt pennant, with the city in script.',
    svg: () => { const N = '#003278', R = '#E81828', G = '#E3B23C', C = '#F4F1EA', K = '#111';
    return `<polygon points="28,110 474,250 28,390" fill="${N}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <polygon points="44,132 420,250 44,368" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="9 6"/>
    <rect x="28" y="110" width="88" height="280" fill="${R}" stroke="${K}" stroke-width="6"/>
    ${[136, 364].map(y => `<path d="M28,${y} H12" stroke="${K}" stroke-width="4"/><circle cx="10" cy="${y}" r="5" fill="${C}" stroke="${K}" stroke-width="2"/>`).join('')}
    <path d="M60,370 V284 H84 V370 Z" fill="#B5543A" stroke="${K}" stroke-width="3"/><rect x="56" y="262" width="32" height="22" fill="${C}" stroke="${K}" stroke-width="3"/>
    <circle cx="72" cy="273" r="7" fill="#fff" stroke="${K}" stroke-width="2"/><rect x="60" y="232" width="24" height="30" fill="${C}" stroke="${K}" stroke-width="3"/>
    <path d="M62,232 L72,184 L82,232 Z" fill="${C}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M72,184 V160" stroke="${K}" stroke-width="3"/><circle cx="72" cy="170" r="5" fill="${G}" stroke="${K}" stroke-width="2"/><path d="M72,160 L88,154 L72,150 Z" fill="${G}" stroke="${K}" stroke-width="2"/>
    ${[300, 326, 352].map(y => `<rect x="67" y="${y}" width="10" height="14" fill="#fff"/>`).join('')}
    <text x="236" y="262" font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold" font-size="42" fill="#fff" text-anchor="middle" stroke="${R}" stroke-width="3" paint-order="stroke" textLength="206" lengthAdjust="spacingAndGlyphs">Philadelphia</text>
    <text x="206" y="288" ${SANS} font-size="13" fill="${C}" text-anchor="middle" letter-spacing="1.5">ALL-STAR GAME · 1890</text>`; } },

  'allstar_1891.png': { colors: ['#1B3A8C', '#8E1B2B'], about: 'Madrid hosted the 1891 All-Star Game. The bear reaching up into the strawberry tree, the old arms of the city, stands on a Spanish shield inside the blue border of seven stars from Madrid\'s arms, the Great Bear in the sky over the city, with its name in Spanish: Partido de las Estrellas.',
    svg: () => { const B = '#1B3A8C', R = '#8E1B2B', G = '#D4AF37', W = '#F4F1EA', BR = '#5A3A1E', GN = '#2F7D4A', K = '#111';
    const sh = 'M100,56 H400 V290 C400,380 330,446 250,452 C170,446 100,380 100,290 Z';
    const inner = 'M140,100 H360 V285 C360,352 310,404 250,410 C190,404 140,352 140,285 Z';
    return `<path d="${sh}" fill="${G}" transform="translate(250 254) scale(1.04) translate(-250 -254)"/><path d="${sh}" fill="${B}"/>
    <path d="${inner}" fill="${W}" stroke="${G}" stroke-width="4"/>
    ${star(250, 79, 16, '#fff')}
    ${[[120, 140], [120, 230], [146, 330], [380, 140], [380, 230], [354, 330]].map(([x, y]) => star(x, y, 15, '#fff')).join('')}
    <clipPath id="mdc"><path d="${inner}"/></clipPath><g clip-path="url(#mdc)">
    <rect x="130" y="352" width="240" height="70" fill="#8FB15A"/>
    <rect x="282" y="230" width="16" height="126" fill="${BR}" stroke="${K}" stroke-width="3"/>
    ${[[290, 186, 44], [250, 214, 30], [330, 214, 30], [290, 236, 30]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${GN}" stroke="${K}" stroke-width="3"/>`).join('')}
    ${[[268, 170], [300, 160], [318, 196], [258, 216], [300, 222], [334, 228], [282, 198]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#D21034" stroke="${K}" stroke-width="1.5"/>`).join('')}
    <path d="M190,356 C186,320 194,290 212,270 C220,256 232,250 244,252 L262,226 L272,232 L256,262 C262,282 258,316 246,356 Z" fill="${BR}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="232" cy="242" r="20" fill="${BR}" stroke="${K}" stroke-width="4"/><circle cx="222" cy="225" r="7" fill="${BR}" stroke="${K}" stroke-width="3"/><circle cx="242" cy="224" r="7" fill="${BR}" stroke="${K}" stroke-width="3"/>
    <path d="M248,236 Q262,238 266,246 Q256,252 246,250 Z" fill="${BR}" stroke="${K}" stroke-width="3"/><circle cx="265" cy="245" r="3" fill="${K}"/><circle cx="240" cy="236" r="3" fill="#fff"/></g>
    <path d="M60,404 L98,388 V446 L60,462 L80,432 Z M440,404 L402,388 V446 L440,462 L420,432 Z" fill="${B}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M92,386 Q250,410 408,386 V446 Q250,470 92,446 Z" fill="${R}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <text x="250" y="426" ${SERIF} font-size="30" fill="#fff" text-anchor="middle" letter-spacing="8">MADRID</text>
    <text x="250" y="450" ${SANS} font-size="12" fill="${G}" text-anchor="middle" letter-spacing="1.5">PARTIDO DE LAS ESTRELLAS · 1891</text>`; } },

  'allstar_1892.png': { colors: ['#072357', '#DA121A'], about: 'Panama City hosted the 1892 All-Star Game. The Arco Chato, the nearly flat brick arch of the ruined Santo Domingo convent, still standing after two centuries and offered as proof that the isthmus was steady enough for a canal, spans an octagonal winter-league badge before the morning sun over the Pacific, with the game\'s name in Spanish.',
    svg: () => { const N = '#072357', R = '#DA121A', G = '#F2B705', C = '#F3EAD3', BRK = '#B5643A', K = '#111';
    const oct = r => Array.from({ length: 8 }, (_, i) => { const a = (i * 45 + 22.5) * Math.PI / 180; return `${(250 + r * Math.cos(a)).toFixed(1)},${(232 + r * Math.sin(a)).toFixed(1)}`; }).join(' ');
    const bricks = (x, y, w, h) => { let s = ''; for (let yy = y + 12; yy < y + h; yy += 12) s += `<path d="M${x},${yy} H${x + w}" stroke="#7A3B22" stroke-width="1.5"/>`; return s; };
    return latBadge(N, R, C, 'PANAMÁ · 1892', 'Juego de Estrellas',
      `<polygon points="${oct(222)}" fill="${R}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><polygon points="${oct(204)}" fill="${N}"/>
      <polygon points="${oct(176)}" fill="${C}" stroke="${G}" stroke-width="6"/>
      ${Array.from({ length: 12 }, (_, k) => { const a = Math.PI + k * Math.PI / 11; return `<path d="M${(250 + 46 * Math.cos(a)).toFixed(1)},${(190 + 46 * Math.sin(a)).toFixed(1)} L${(250 + 84 * Math.cos(a)).toFixed(1)},${(190 + 84 * Math.sin(a)).toFixed(1)}" stroke="${G}" stroke-width="6" stroke-linecap="round"/>`; }).join('')}<path d="M210,190 A40,40 0 0 1 290,190 Z" fill="${G}" stroke="${K}" stroke-width="3"/>
      <path d="M150,330 V178 L166,164 H194 V330 Z M306,330 V164 H334 L350,178 V330 Z" fill="${BRK}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
      ${bricks(152, 178, 40, 150)}${bricks(308, 178, 40, 150)}
      <path d="M194,206 Q250,196 306,206 V230 Q250,220 194,230 Z" fill="${BRK}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
      ${[206, 222, 238, 254, 270, 286].map(x => `<path d="M${x},${203 - (x > 250 ? 300 - x : x - 200) * 0.05} V${226 - (x > 250 ? 300 - x : x - 200) * 0.05}" stroke="#7A3B22" stroke-width="2"/>`).join('')}
      <path d="M140,330 H360" stroke="#6B8E3A" stroke-width="8"/>`, 'free', 'plate'); } },

  'allstar_1893.png': { colors: ['#791730', '#D4AF37'], about: 'Rome hosted the 1893 All-Star Game. The Pantheon, its portico and dome standing since the emperor Hadrian, is worked on a vexillum, the banner of a Roman legion, hung from a crossbar under a victor\'s laurel wreath, with the game\'s name in Italian and the year in Roman numerals: MDCCCXCIII.',
    svg: () => { const R = '#791730', G = '#D4AF37', W = '#F4F1EA', ST = '#E8D5B0', BR = '#6B4A2A', K = '#111';
    return `<rect x="244" y="60" width="12" height="430" fill="${BR}" stroke="${K}" stroke-width="3"/>
    <rect x="104" y="84" width="292" height="12" rx="6" fill="${BR}" stroke="${K}" stroke-width="3"/>${[104, 396].map(x => `<circle cx="${x}" cy="90" r="11" fill="${G}" stroke="${K}" stroke-width="3"/>`).join('')}
    <circle cx="250" cy="42" r="28" fill="none" stroke="#2F6B2F" stroke-width="9"/>${Array.from({ length: 14 }, (_, k) => { const a = k * Math.PI / 7; return `<ellipse cx="${(250 + 28 * Math.cos(a)).toFixed(1)}" cy="${(42 + 28 * Math.sin(a)).toFixed(1)}" rx="5" ry="10" fill="#3E8E3E" stroke="${K}" stroke-width="1.5" transform="rotate(${(k * 180 / 7 + 90).toFixed(1)} ${(250 + 28 * Math.cos(a)).toFixed(1)} ${(42 + 28 * Math.sin(a)).toFixed(1)})"/>`; }).join('')}
    <path d="M140,96 L150,108 M360,96 L350,108" stroke="${G}" stroke-width="4"/>
    <rect x="120" y="104" width="260" height="300" fill="${R}" stroke="${K}" stroke-width="5"/><rect x="132" y="116" width="236" height="276" fill="none" stroke="${G}" stroke-width="4"/>
    ${Array.from({ length: 13 }, (_, i) => `<path d="M${130 + i * 20},404 V430" stroke="${G}" stroke-width="7" stroke-linecap="round"/>`).join('')}
    <text x="250" y="166" ${SERIF} font-size="50" fill="${G}" text-anchor="middle" letter-spacing="10">ROMA</text>
    <path d="M176,252 A74,54 0 0 1 324,252 Z" fill="${ST}" stroke="${K}" stroke-width="3"/><rect x="172" y="252" width="156" height="10" fill="${ST}" stroke="${K}" stroke-width="3"/>
    <path d="M164,276 L250,236 L336,276 Z" fill="${ST}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>
    <rect x="164" y="276" width="172" height="12" fill="${ST}" stroke="${K}" stroke-width="3"/>
    ${Array.from({ length: 8 }, (_, i) => `<rect x="${172 + i * 21.4}" y="288" width="10" height="38" fill="${W}" stroke="${K}" stroke-width="2"/>`).join('')}
    <rect x="160" y="326" width="180" height="10" fill="${ST}" stroke="${K}" stroke-width="3"/>
    <text x="250" y="362" ${SANS} font-size="15" fill="${W}" text-anchor="middle" letter-spacing="2">PARTITA DELLE STELLE</text>
    <text x="250" y="386" ${SERIF} font-size="20" fill="${G}" text-anchor="middle" letter-spacing="3">MDCCCXCIII</text>`; } },

  'allstar_1894.png': { colors: ['#006847', '#CE1126'], about: 'Mexico City hosted the 1894 All-Star Game. The towers of the Metropolitan Cathedral stand before the two volcanoes over the Valley of Mexico, smoking Popocatépetl and Iztaccíhuatl, the sleeping woman, under the morning star, on a winter-league shield with the game\'s name in Spanish.',
    svg: () => latBadge('#006847', '#CE1126', '#DDEBF7', 'MÉXICO · 1894', 'Juego de Estrellas',
      `<g transform="translate(0 -62)"><rect x="60" y="140" width="380" height="320" fill="#DDEBF7"/><path d="M366,178 Q370,202 394,206 Q370,210 366,234 Q362,210 338,206 Q362,202 366,178 Z" fill="#F2B705" stroke="#111" stroke-width="3" stroke-linejoin="round"/>
      <path d="M80,330 L166,214 L184,206 L200,218 L270,300 Z" fill="#6E6A7A" stroke="#111" stroke-width="4" stroke-linejoin="round"/>
      <path d="M150,236 L166,214 L184,206 L200,218 L214,236 L194,230 L180,242 L166,232 Z" fill="#fff"/>
      <path d="M180,204 q10,-18 26,-24 q12,-6 26,-2" fill="none" stroke="#9AA4AE" stroke-width="9" stroke-linecap="round" opacity="0.85"/>
      <path d="M232,330 L290,256 Q312,240 334,248 L366,240 Q396,250 430,300 L440,330 Z" fill="#7C7889" stroke="#111" stroke-width="4" stroke-linejoin="round"/>
      <path d="M296,252 Q312,240 334,248 L366,240 Q384,246 400,262 L370,258 L340,264 L310,262 Z" fill="#fff"/>
      <rect x="150" y="300" width="200" height="60" fill="#D8C7A8" stroke="#111" stroke-width="3"/>
      ${[176, 324].map(x => `<rect x="${x - 20}" y="262" width="40" height="40" fill="#D8C7A8" stroke="#111" stroke-width="3"/><path d="M${x - 14},262 Q${x},236 ${x + 14},262 Z" fill="#C9A24A" stroke="#111" stroke-width="3"/><rect x="${x - 6}" y="272" width="12" height="20" rx="6" fill="#6B4A2A"/>`).join('')}
      <path d="M226,300 Q250,268 274,300 Z" fill="#C9A24A" stroke="#111" stroke-width="3"/><path d="M236,360 V326 Q250,310 264,326 V360 Z" fill="#6B4A2A" stroke="#111" stroke-width="2"/><rect x="60" y="360" width="380" height="140" fill="#B9A27A"/></g>`, 'shield', 'swoosh') },
  // ---- expansion clubs, 1903 ----
  'louisville_sluggers.png': { colors: ['#4A2412', '#E3B565'], about: 'Louisville has been turning baseball bats since the 1880s. The fleur-de-lis, the city\'s emblem since it was named for King Louis XVI of France, has a bat for its middle petal, over the club\'s name in script.',
    svg: () => { const B = '#4A2412', G = '#E3B565', K = '#111', W = '#fff', L = '#F3D9A4';
    const side = `<path d="M236,222 C226,168 198,112 148,106 C100,102 78,142 92,180 C104,212 144,210 150,184 C153,168 138,158 126,166 C130,146 160,144 178,170 C192,190 198,206 202,222 Z" fill="${B}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M204,242 C200,270 180,290 150,298 C178,314 220,302 238,262 L240,242 Z" fill="${B}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
    return `${side}<g transform="translate(500 0) scale(-1 1)">${side}</g>
    <path d="M250,8 C278,8 290,26 290,54 C290,120 268,190 263,304 L271,314 Q271,328 250,328 Q229,328 229,314 L237,304 C232,190 210,120 210,54 C210,26 222,8 250,8 Z" fill="${G}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M228,50 C230,110 242,160 245,206 M250,30 V204 M272,50 C270,110 258,160 255,206" fill="none" stroke="#B98840" stroke-width="3" stroke-linecap="round"/>
    <path d="M222,40 C224,28 232,20 242,18" fill="none" stroke="${L}" stroke-width="6" stroke-linecap="round"/>
    <rect x="184" y="216" width="132" height="30" rx="9" fill="${W}" stroke="${K}" stroke-width="5"/><path d="M196,226 H304 M196,236 H304" stroke="${B}" stroke-width="3"/>
    <text x="250" y="414" font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold" font-size="94" fill="${B}" text-anchor="middle" stroke="${G}" stroke-width="12" paint-order="stroke" textLength="410" lengthAdjust="spacingAndGlyphs">Sluggers</text>
    <rect x="76" y="444" width="348" height="40" rx="8" fill="${B}" stroke="${K}" stroke-width="4"/>
    <text x="250" y="473" ${SANS} font-size="25" fill="${G}" text-anchor="middle" textLength="310" lengthAdjust="spacing">LOUISVILLE · 1903</text>`; } },

  'kobe_blue_wave.png': { colors: ['#0B4EA2', '#8FD3EE'], about: 'Kobe opened to foreign ships in 1868 and grew into one of Japan\'s great ports, on a strip of shore between the Rokko mountains and the sea. A blue wave curls over a baseball below the mountains, with the city\'s name in kanji.',
    svg: () => { const B = '#0B4EA2', S = '#8FD3EE', N = '#0A2A5E', W = '#fff';
    const JA = `font-family="WenQuanYi Zen Hei, sans-serif" font-weight="bold"`;
    const HEX = 'M428,174 L339,20 H161 L72,174 L161,328 H339 Z';
    const scale = (x, y) => [24, 15, 7].map((r, i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${i === 1 ? S : W}" stroke="${B}" stroke-width="3.5"/>`).join('');
    const rows = [0, 1, 2].map(j => Array.from({ length: 6 }, (_, i) => scale(120 + i * 48 + (j % 2 ? 24 : 0), 284 + j * 16)).join('')).join('');
    const foam = [[354, 168, 13], [345, 146, 15], [326, 130, 15], [303, 124, 14], [281, 130, 14], [262, 144, 12]];
    const dots = (grow, fill) => foam.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + grow}" fill="${fill}"/>`).join('');
    return `<clipPath id="kbw"><path d="${HEX}"/></clipPath><path d="${HEX}" fill="#DDF1FA"/>
    <g clip-path="url(#kbw)">
      <path d="M210,270 L300,96 L330,130 L362,84 L440,200 V270 Z" fill="${S}" stroke="${N}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M60,340 V176 C92,82 180,36 262,50 C328,62 366,108 358,166 C340,138 312,126 284,136 C246,150 232,188 250,222 C270,256 330,270 440,266 V340 Z" fill="${B}" stroke="${N}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M104,270 C104,180 160,98 252,84 M146,272 C144,204 178,142 240,120 M188,272 C180,226 190,188 214,166" fill="none" stroke="${S}" stroke-width="10" stroke-linecap="round"/>
      ${baseball(316, 208, 46, N)}${dots(4, N)}${dots(0, W)}${rows}</g>
    <path d="${HEX}" fill="none" stroke="${N}" stroke-width="16" stroke-linejoin="round"/><path d="${HEX}" fill="none" stroke="${W}" stroke-width="4" stroke-linejoin="round"/>
    <text x="250" y="408" font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold" font-size="86" fill="${B}" text-anchor="middle" stroke="${S}" stroke-width="11" paint-order="stroke" textLength="440" lengthAdjust="spacingAndGlyphs">Blue Wave</text>
    <text x="250" y="462" ${JA} font-size="32" fill="${N}" text-anchor="middle" letter-spacing="8">神戸 · 1903</text>`; } },

  // ---- expansion clubs, 1901 ----
  'brooklyn_bridegrooms.png': { colors: ['#14295C', '#C8102E'], about: 'The Bridegrooms were named when several of the club\'s players married in one winter. A baseball dressed for the wedding, in a silk top hat and a bow tie with a red carnation, sits over the borough\'s name in script.',
    svg: () => { const N = '#14295C', R = '#C8102E', K = '#111', W = '#fff';
    return `${baseball(250, 220, 112, N)}
    <path d="M170,136 L178,30 Q250,14 322,30 L330,136 Z" fill="${N}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M173,108 Q250,126 327,108 L330,136 Q250,154 170,136 Z" fill="${R}" stroke="${K}" stroke-width="4"/>
    <path d="M118,136 Q250,176 382,136 Q374,166 250,170 Q126,166 118,136 Z" fill="${N}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M246,298 L196,272 V332 Z M254,298 L304,272 V332 Z" fill="${N}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><circle cx="250" cy="300" r="13" fill="${N}" stroke="${K}" stroke-width="5"/>
    ${[0, 60, 120, 180, 240, 300].map(a => `<circle cx="334" cy="262" r="10" fill="${R}" stroke="${K}" stroke-width="2.5" transform="rotate(${a} 334 274)"/>`).join('')}<circle cx="334" cy="274" r="8" fill="#E8556A" stroke="${K}" stroke-width="2"/>
    <text x="250" y="412" font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold" font-size="92" fill="${N}" text-anchor="middle" stroke="${W}" stroke-width="10" paint-order="stroke" textLength="400" lengthAdjust="spacingAndGlyphs">Brooklyn</text>
    <path d="M70,434 Q250,462 436,426 Q420,462 250,470 Q120,470 70,434 Z" fill="${R}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <text x="250" y="500" ${SANS} font-size="26" fill="${N}" text-anchor="middle" letter-spacing="5">BRIDEGROOMS · 1901</text>`; } },

  'cincinnati_red_stockings.png': { colors: ['#C6011F', '#FFFFFF'], about: 'Cincinnati fielded the first openly professional baseball club in 1869. The Roebling Suspension Bridge, the longest in the world when it opened over the Ohio River in 1866, stands on a sign banded in red and white like the stockings that gave the club its name.',
    svg: () => { const R = '#C6011F', W = '#fff', K = '#111', T = '#C9B08A', B = '#3D7CC9';
    const tower = x => `<path d="M${x - 22},300 V166 H${x + 22} V300 H${x + 9} V214 Q${x},198 ${x - 9},214 V300 Z" fill="${T}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><rect x="${x - 27}" y="154" width="54" height="13" fill="${T}" stroke="${K}" stroke-width="4"/><path d="M${x - 14},154 Q${x},132 ${x + 14},154 Z" fill="${R}" stroke="${K}" stroke-width="3"/>`;
    const hang = []; for (let x = 186; x <= 314; x += 16) { const t = (x - 250) / 86; hang.push(`M${x},${(246 - 76 * t * t).toFixed(1)} V262`); }
    return `<rect x="30" y="50" width="440" height="400" rx="44" fill="${R}" stroke="${K}" stroke-width="7"/><rect x="46" y="66" width="408" height="368" rx="32" fill="${W}"/><rect x="58" y="78" width="384" height="344" rx="24" fill="${R}"/>
    <clipPath id="cnc"><rect x="72" y="124" width="356" height="200"/></clipPath><rect x="72" y="124" width="356" height="200" fill="#E7EEF5" stroke="${K}" stroke-width="4"/>
    <g clip-path="url(#cnc)"><rect x="72" y="286" width="356" height="40" fill="${B}"/><path d="M72,296 Q92,288 112,296 T152,296 T192,296 T232,296 T272,296 T312,296 T352,296 T392,296 T432,296" fill="none" stroke="${W}" stroke-width="4"/>
    <path d="M60,250 Q120,226 164,170 Q250,322 336,170 Q380,226 440,250" fill="none" stroke="${K}" stroke-width="6"/><path d="${hang.join(' ')}" stroke="${K}" stroke-width="2.5"/>
    <rect x="66" y="260" width="368" height="12" fill="${R}" stroke="${K}" stroke-width="3"/>${tower(164)}${tower(336)}</g>
    <text x="250" y="114" ${SERIF} font-size="36" fill="${W}" text-anchor="middle" letter-spacing="4" textLength="320" lengthAdjust="spacingAndGlyphs">CINCINNATI</text>
    <text x="250" y="370" ${SANS} font-size="36" fill="${W}" text-anchor="middle" textLength="340" lengthAdjust="spacingAndGlyphs">RED STOCKINGS</text>
    <text x="250" y="406" ${SANS} font-size="22" fill="${W}" text-anchor="middle" letter-spacing="8">1901</text>`; } },

  'rio_de_janeiro_cariocas.png': { colors: ['#00508F', '#F2B705'], about: 'Cariocas are the people of Rio de Janeiro. Sugarloaf Mountain, the Pão de Açúcar, rises from Guanabara Bay beside the morning sun.',
    svg: () => latBadge('#00508F', '#F2B705', '#CFE8F7', 'RIO DE JANEIRO', 'Cariocas',
      `<rect x="60" y="140" width="380" height="320" fill="#CFE8F7"/><circle cx="168" cy="216" r="34" fill="#F2B705" stroke="#111" stroke-width="3"/>
      <path d="M90,296 Q130,246 176,262 Q206,272 222,296 Z" fill="#5FA36B" stroke="#111" stroke-width="4" stroke-linejoin="round"/>
      <path d="M206,296 C214,232 236,176 276,174 C318,176 336,236 350,296 Z" fill="#6B5B4B" stroke="#111" stroke-width="4" stroke-linejoin="round"/><path d="M228,296 C232,274 252,262 276,272 C302,258 326,274 332,296 Z" fill="#2F7D4A"/>
      <path d="M338,296 Q372,262 420,296 Z" fill="#5FA36B" stroke="#111" stroke-width="4"/>
      <rect x="60" y="294" width="380" height="180" fill="#1F78B4"/><path d="M70,310 Q90,300 110,310 T150,310 T190,310 T230,310 T270,310 T310,310 T350,310 T390,310 T430,310" fill="none" stroke="#fff" stroke-width="5"/>
      ${[396, 416].map(y => `<path d="M60,${y} Q95,${y - 18} 130,${y} T200,${y} T270,${y} T340,${y} T410,${y} T480,${y}" fill="none" stroke="#fff" stroke-width="7"/>`).join('')}`, 'shield', 'ribbon') },

  'constantinople_janissaries.png': { colors: ['#A6192E', '#D4AF37'], about: 'The Galata Tower, built by the Genoese in 1348, looks over the Golden Horn at Constantinople. It stands on a football-club crest between two crossed yatagans, the curved swords carried by the Janissaries, the sultan\'s household troops.',
    svg: () => { const R = '#A6192E', G = '#D4AF37', C = '#F4E9D2', K = '#111', S = '#C9CED6', T = '#D9C29A';
    const sh = 'M84,70 H416 V262 C416,352 338,414 250,470 C162,414 84,352 84,262 Z';
    const sword = f => `<g transform="${f ? 'translate(500 0) scale(-1 1)' : ''}"><path d="M150,352 C176,300 190,268 232,226 C262,196 300,186 330,168 C316,206 286,222 258,246 C218,282 200,318 170,362 Z" fill="${S}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M166,344 L136,384 L150,396 L182,358 Z" fill="${G}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/></g>`;
    return `<path d="${sh}" fill="${G}" stroke="${K}" stroke-width="6" transform="translate(250 260) scale(1.07) translate(-250 -260)"/><path d="${sh}" fill="${R}"/>
    <path d="M104,140 H396 V260 C396,338 326,394 250,442 C174,394 104,338 104,260 Z" fill="${C}" stroke="${G}" stroke-width="5"/>
    <text x="250" y="120" ${SERIF} font-size="32" fill="${C}" text-anchor="middle" textLength="304" lengthAdjust="spacingAndGlyphs">CONSTANTINOPLE</text>
    ${sword(false)}${sword(true)}
    <path d="M212,350 V228 H288 V350 Z" fill="${T}" stroke="${K}" stroke-width="5"/><rect x="202" y="212" width="96" height="18" fill="${T}" stroke="${K}" stroke-width="4"/>
    <path d="M206,212 L250,152 L294,212 Z" fill="#4A5D73" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    ${[[230, 248], [250, 248], [270, 248], [230, 286], [270, 286]].map(([x, y]) => `<path d="M${x - 6},${y + 18} V${y + 6} Q${x},${y - 4} ${x + 6},${y + 6} V${y + 18} Z" fill="${K}"/>`).join('')}<path d="M238,350 V322 Q250,306 262,322 V350 Z" fill="${K}"/>
    <rect x="112" y="346" width="276" height="40" rx="6" fill="${R}" stroke="${K}" stroke-width="4"/><text x="250" y="375" ${SANS} font-size="27" fill="#fff" text-anchor="middle" textLength="250" lengthAdjust="spacingAndGlyphs">JANISSARIES</text>
    <text x="250" y="414" ${SANS} font-size="20" fill="${R}" text-anchor="middle" letter-spacing="4">1901</text>`; } },

  'hong_kong_junks.png': { colors: ['#B3202A', '#F2B705'], about: 'Junks, the battened-sail ships of the South China coast, have filled Hong Kong\'s harbor since before the city was built. A red-sailed junk crosses a baseball over a bold wordmark, with the city\'s name in Chinese: 香港.',
    svg: () => { const R = '#B3202A', Y = '#F2B705', N = '#12355B', K = '#111', W = '#fff', ZH = `font-family="WenQuanYi Zen Hei, Microsoft YaHei, sans-serif" font-weight="bold"`;
    const sail = (d, bat) => `<path d="${d}" fill="${R}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="${bat}" stroke="${Y}" stroke-width="4" fill="none"/>`;
    return `${baseball(250, 196, 172, N)}
    <path d="M246,290 V58 M166,292 V116 M330,290 V132" stroke="#5A3A1E" stroke-width="8"/>
    ${sail('M252,64 C306,84 322,160 312,250 L252,258 Z', 'M252,102 L299,112 M252,140 L311,148 M252,178 L316,184 M252,218 L315,220')}
    ${sail('M170,122 C208,138 222,190 214,252 L170,258 Z', 'M170,156 L206,162 M170,190 L215,194 M170,224 L217,226')}
    ${sail('M334,138 C364,152 374,200 366,250 L334,254 Z', 'M334,168 L363,174 M334,200 L370,204 M334,230 L369,230')}
    <path d="M100,262 L136,282 H362 L404,246 L384,322 H150 Z" fill="#7A4A26" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M144,298 H388" stroke="${Y}" stroke-width="5"/>
    <path d="M78,328 Q104,312 130,328 T182,328 T234,328 T286,328 T338,328 T390,328 T424,328" fill="none" stroke="#3D7CC9" stroke-width="10" stroke-linecap="round"/>
    <text x="250" y="408" ${SANS} font-size="74" fill="${R}" text-anchor="middle" stroke="${K}" stroke-width="12" paint-order="stroke" stroke-linejoin="round" textLength="420" lengthAdjust="spacingAndGlyphs">HONG KONG</text>
    <text x="160" y="466" ${SANS} font-size="44" fill="${N}" text-anchor="middle" textLength="180" lengthAdjust="spacingAndGlyphs">JUNKS</text>
    <text x="318" y="467" ${ZH} font-size="46" fill="${N}" text-anchor="middle">香港</text><text x="412" y="462" ${SANS} font-size="26" fill="${R}" text-anchor="middle">1901</text>`; } },

  'glasgow_thistles.png': { colors: ['#4B2E83', '#2F7D4A'], about: 'The thistle is the flower of Scotland. It grows here over the Clyde, whose shipyards built a fifth of the world\'s ships around 1900, on a lozenge crest in the manner of a Scottish football club.',
    svg: () => { const P = '#4B2E83', GN = '#2F7D4A', W = '#F6F3EA', K = '#111', L = '#8E63C7', B = '#3D7CC9';
    const leaf = f => `<path d="M250,318 C228,300 206,304 190,286 L198,276 L172,270 L184,256 L156,242 C190,236 206,250 220,262 L222,248 C238,266 246,288 250,318 Z" fill="${GN}" stroke="${K}" stroke-width="4" stroke-linejoin="round" ${f ? 'transform="translate(500 0) scale(-1 1)"' : ''}/>`;
    const petals = [-60, -40, -20, 0, 20, 40, 60].map(a => `<path d="M238,178 L232,104 L250,124 L268,104 L262,178 Z" fill="${a % 40 ? L : P}" stroke="${K}" stroke-width="3" stroke-linejoin="round" transform="rotate(${a * 0.75} 250 190)"/>`).join('');
    return `<polygon points="250,8 492,250 250,492 8,250" fill="${GN}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><polygon points="250,34 466,250 250,466 34,250" fill="${W}"/><polygon points="250,46 454,250 250,454 46,250" fill="${P}"/><polygon points="250,70 430,250 250,430 70,250" fill="${W}"/>
    <clipPath id="glc"><polygon points="250,70 430,250 250,430 70,250"/></clipPath><g clip-path="url(#glc)"><rect x="60" y="318" width="380" height="120" fill="${B}"/><path d="M60,328 Q84,318 108,328 T156,328 T204,328 T252,328 T300,328 T348,328 T396,328 T444,328" fill="none" stroke="#fff" stroke-width="5"/></g>
    <path d="M250,336 V230" stroke="${GN}" stroke-width="13"/><path d="M250,336 V230" stroke="${K}" stroke-width="2" opacity="0.4"/>${leaf(false)}${leaf(true)}
    ${petals}<ellipse cx="250" cy="206" rx="42" ry="38" fill="${GN}" stroke="${K}" stroke-width="5"/><path d="M218,192 L282,226 M214,212 L264,240 M236,172 L288,202 M282,192 L218,226 M286,212 L236,240 M264,172 L212,202" stroke="${K}" stroke-width="2.5"/>
    <path d="M40,340 L82,322 V388 L40,406 L62,372 Z M460,340 L418,322 V388 L460,406 L438,372 Z" fill="${GN}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M76,318 Q250,344 424,318 V388 Q250,414 76,388 Z" fill="${P}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <text x="250" y="370" ${SERIF} font-size="38" fill="#fff" text-anchor="middle" letter-spacing="5" textLength="260" lengthAdjust="spacingAndGlyphs">GLASGOW</text>
    <text x="250" y="392" ${SANS} font-size="17" fill="#fff" text-anchor="middle" letter-spacing="4">THISTLES · 1901</text>`; } },

  // ---- rebrands: a club's later logos, named <logo>_<year>.png, drawn when the schedule (data/rebrands.json) reaches
  // them. Site only: OOTP keeps the original. Same region, colors and city symbol; a new frame, lettering and art.
  'buenos_aires_gauchos_1885.png': { colors: ['#791730', '#FFE300'], about: 'The 1885 redesign put the gaucho\'s flat-brimmed hat under the Sun of May, the golden sun of Argentina, on a crowned winter-league shield.',
    svg: () => latBadge('#791730', '#FFE300', '#FBF3E0', 'BUENOS AIRES', 'Gauchos',
      `<rect x="60" y="140" width="380" height="320" fill="#FBF3E0"/>${Array.from({ length: 16 }, (_, k) => { const a = k * 22.5 * Math.PI / 180; return `<path d="M${(250 + 48 * Math.cos(a)).toFixed(1)},${(262 + 48 * Math.sin(a)).toFixed(1)} L${(250 + (k % 2 ? 86 : 104) * Math.cos(a + 0.12)).toFixed(1)},${(262 + (k % 2 ? 86 : 104) * Math.sin(a + 0.12)).toFixed(1)} L${(250 + (k % 2 ? 86 : 104) * Math.cos(a - 0.12)).toFixed(1)},${(262 + (k % 2 ? 86 : 104) * Math.sin(a - 0.12)).toFixed(1)} Z" fill="#FFC72C" stroke="#111" stroke-width="2"/>`; }).join('')}
      <circle cx="250" cy="262" r="48" fill="#FFC72C" stroke="#111" stroke-width="3"/><path d="M178,250 Q250,236 322,250 Q300,262 250,262 Q200,262 178,250 Z" fill="#111"/><path d="M214,250 C216,222 284,222 286,250 Z" fill="#111"/><rect x="214" y="240" width="72" height="8" fill="#791730"/>`, 'crown', 'ribbon') },

  'charlotte_knights_1885.png': { colors: ['#00AFDB', '#14213D'], about: 'The 1885 redesign traded the chess piece for a script wordmark with a tail, under the knight\'s crowned head: Charlotte, the Queen City.',
    svg: () => { const B = '#00AFDB', N = '#14213D', G = '#E3B23C', K = '#111';
    return `<g transform="translate(250 196) scale(0.52) translate(-255 -250)"><path d="M186,384 C186,334 214,306 226,282 C200,284 168,290 150,268 C138,252 146,232 164,226 L222,192 C232,160 250,140 278,132 L276,110 L300,128 C340,140 362,200 360,260 C358,320 340,356 320,384 Z" fill="${B}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
    <circle cx="246" cy="182" r="9" fill="${K}"/><path d="M236,112 L230,74 L254,96 L270,62 L286,96 L310,74 L304,112 Z" fill="${G}" stroke="${K}" stroke-width="7" stroke-linejoin="round" transform="rotate(14 270 96)"/></g>
    <text x="250" y="378" font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold" font-size="92" fill="${B}" text-anchor="middle" stroke="${N}" stroke-width="12" paint-order="stroke" textLength="380" lengthAdjust="spacingAndGlyphs">Knights</text>
    <path d="M70,394 Q160,420 300,404 T440,398" fill="none" stroke="${N}" stroke-width="14" stroke-linecap="round"/><path d="M70,394 Q160,420 300,404 T440,398" fill="none" stroke="${B}" stroke-width="6" stroke-linecap="round"/>
    <text x="250" y="446" ${SANS} font-size="20" fill="${N}" text-anchor="middle" letter-spacing="6">CHARLOTTE · 1871</text>`; } },

  'milwaukee_brewers_1887.png': { colors: ['#0A2351', '#B6922E'], about: 'The 1887 redesign set a brewer\'s barrel, bound with hops, under an arched BREWERS, a classic American mark for the beer capital.',
    svg: () => { const N = '#0A2351', G = '#B6922E', W = '#7A4E2D', K = '#111';
    return `<defs><path id="mwa" d="M70,236 Q250,40 430,236"/></defs><text ${SERIF} font-size="66" fill="${N}" text-anchor="middle" letter-spacing="4" stroke="${G}" stroke-width="3" paint-order="stroke"><textPath href="#mwa" startOffset="50%">BREWERS</textPath></text>
    <path d="M176,214 Q250,196 324,214 Q340,290 324,366 Q250,384 176,366 Q160,290 176,214 Z" fill="${W}" stroke="${K}" stroke-width="5"/>
    ${[214, 252, 290, 328, 366].map(y => `<path d="M${y === 214 || y === 366 ? 176 : 166},${y} Q250,${y - 14} ${y === 214 || y === 366 ? 324 : 334},${y}" fill="none" stroke="${G}" stroke-width="${y === 290 ? 0 : 8}"/>`).join('')}
    ${[200, 226, 252, 278, 300].map((x, i) => `<ellipse cx="${x}" cy="${i % 2 ? 300 : 286}" rx="12" ry="16" fill="#7CB342" stroke="${K}" stroke-width="2.5"/>`).join('')}<path d="M186,280 Q250,262 314,280" fill="none" stroke="#2E5E1E" stroke-width="4"/>
    <text x="250" y="430" ${SANS} font-size="26" fill="${N}" text-anchor="middle" letter-spacing="6">MILWAUKEE · 1871</text>`; } },

  'richmond_flying_squirrels_1887.png': { colors: ['#D31245', '#14213D'], about: 'The 1887 redesign put the flying squirrel in full glide over the James River on a round patch, the city arched over the top.',
    svg: () => { const R = '#D31245', N = '#14213D', S = '#BABCBE', C = '#F4F1EA', K = '#111';
    return `<circle cx="250" cy="250" r="236" fill="${N}"/><circle cx="250" cy="250" r="222" fill="${C}"/><circle cx="250" cy="250" r="210" fill="none" stroke="${R}" stroke-width="4" stroke-dasharray="10 8"/>
    ${ring('RICHMOND', 176, { size: 46, spacing: 10, fill: N })}
    <path d="M70,330 Q160,300 250,330 T430,330 V360 H70 Z" fill="#6FA8DC"/>
    <path d="M140,232 L250,196 L360,232 L336,266 L250,252 L164,266 Z" fill="#8A6A4A" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="250" cy="208" r="26" fill="#8A6A4A" stroke="${K}" stroke-width="5"/><circle cx="241" cy="204" r="5" fill="${K}"/><circle cx="259" cy="204" r="5" fill="${K}"/><path d="M234,186 L240,170 L246,184 M266,186 L260,170 L254,184" fill="#8A6A4A" stroke="${K}" stroke-width="3"/>
    <path d="M250,252 C244,280 256,300 250,320" fill="none" stroke="#8A6A4A" stroke-width="14" stroke-linecap="round"/>
    <text x="250" y="400" font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold" font-size="38" fill="${R}" text-anchor="middle" stroke="${N}" stroke-width="3" paint-order="stroke" textLength="290" lengthAdjust="spacingAndGlyphs">Flying Squirrels</text>
    <text x="250" y="436" ${SANS} font-size="18" fill="${N}" text-anchor="middle" letter-spacing="6">1871</text>`; } },

  'mumbai_monsoon_1887.png': { colors: ['#008253', '#E3B23C'], about: 'The 1887 redesign split the cricket-club shield in two: monsoon clouds and rain over the sea wall on one side, the club\'s green on the other, with the city\'s name in Devanagari.',
    svg: () => { const G = '#008253', Y = '#E3B23C', B = '#2E6DB4', C = '#F4F1EA', K = '#111', DV = `font-family="FreeSans, sans-serif" font-weight="bold"`;
    return `<path d="${SHIELD}" fill="${Y}" ${shieldAt(1.06)}/><path d="${SHIELD}" fill="${G}"/>
    <clipPath id="mb2"><path d="${SHIELD}"/></clipPath><g clip-path="url(#mb2)"><path d="M90,50 H410 L90,452 Z" fill="${C}"/></g>
    ${[[160, 120], [210, 104], [258, 124]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="42" ry="26" fill="#9AA4AE" stroke="${K}" stroke-width="3"/>`).join('')}
    ${[150, 180, 210, 240].map(x => `<path d="M${x},150 l-8,26" stroke="${B}" stroke-width="5" stroke-linecap="round"/><path d="M${x + 14},170 l-8,26" stroke="${B}" stroke-width="5" stroke-linecap="round"/>`).join('')}
    <path d="M100,250 Q130,236 160,250 T220,250 L210,262 L100,262 Z" fill="${B}"/><rect x="104" y="262" width="110" height="16" fill="#C9B48A" stroke="${K}" stroke-width="2"/>
    <text x="330" y="250" ${DV} font-size="44" fill="${Y}" text-anchor="middle">मुंबई</text>
    <text x="250" y="340" ${SERIF} font-size="36" fill="${Y}" text-anchor="middle" letter-spacing="4" stroke="${G}" stroke-width="4" paint-order="stroke">MONSOON</text>
    <text x="250" y="384" ${SANS} font-size="20" fill="#fff" text-anchor="middle" letter-spacing="6">1871</text>`; } },

  'jakarta_komodos_1886.png': { colors: ['#1D556C', '#FFC001'], about: 'The 1886 redesign put the Komodo dragon\'s head inside a ring of parang, the diagonal batik pattern of Java\'s royal courts, with the name across a ribbon.',
    svg: () => { const T = '#1D556C', Y = '#FFC001', C = '#F3EAD3', K = '#111';
    let parang = ''; for (let k = 0; k < 36; k++) parang += `<path d="M-10,-14 Q0,-4 10,-14 L4,14 Q0,4 -4,14 Z" fill="${k % 2 ? Y : C}" stroke="${K}" stroke-width="1.5" transform="rotate(${k * 10} 250 250) translate(250 46) rotate(30)"/>`;
    return `<circle cx="250" cy="250" r="236" fill="${T}" stroke="${K}" stroke-width="5"/>${parang}<circle cx="250" cy="250" r="176" fill="${C}" stroke="${Y}" stroke-width="8"/>
    <path d="M136,266 C150,206 214,180 268,186 C312,190 352,212 372,244 L360,258 C330,250 300,256 280,272 C256,290 210,298 172,290 Z" fill="#6B7B4F" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="306" cy="220" r="7" fill="${Y}" stroke="${K}" stroke-width="2"/><path d="M370,248 L404,244 L414,234 M404,244 L416,254" fill="none" stroke="#D62828" stroke-width="4" stroke-linecap="round"/>
    ${[180, 210, 240, 270].map(x => `<path d="M${x},270 l6,-10 l6,10" fill="none" stroke="${K}" stroke-width="2"/>`).join('')}
    <path d="M60,330 L98,312 V372 L60,390 L80,360 Z M440,330 L402,312 V372 L440,390 L420,360 Z" fill="${T}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M94,308 Q250,330 406,308 V368 Q250,392 94,368 Z" fill="${Y}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <text x="250" y="354" ${SERIF} font-size="38" fill="${T}" text-anchor="middle" letter-spacing="6">JAKARTA</text>
    <text x="250" y="166" ${SANS} font-size="18" fill="${T}" text-anchor="middle" letter-spacing="5">KOMODOS · 1871</text>`; } },

  'zurich_gnomes_1886.png': { colors: ['#111111', '#FFD700'], about: 'The 1886 redesign moved to a football-club shield on Zurich\'s diagonal blue and white arms, with the gnome reduced to his red cap and the name in German, Zürich.',
    svg: () => { const K = '#111', Y = '#FFD700', B = '#0F5FA8', R = '#C8102E', W = '#fff';
    return `<path d="${SHIELD}" fill="${Y}" ${shieldAt(1.06)}/><path d="${SHIELD}" fill="${K}"/>
    <clipPath id="zr2"><path d="M120,130 H380 V240 C380,330 320,380 250,410 C180,380 120,330 120,240 Z"/></clipPath>
    <path d="M120,130 H380 V240 C380,330 320,380 250,410 C180,380 120,330 120,240 Z" fill="${W}"/><g clip-path="url(#zr2)"><path d="M120,410 L380,130 V410 Z" fill="${B}"/></g>
    <path d="M120,130 H380 V240 C380,330 320,380 250,410 C180,380 120,330 120,240 Z" fill="none" stroke="${Y}" stroke-width="6"/>
    <path d="M196,320 Q250,150 262,150 Q286,190 304,320 Z" fill="${R}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><rect x="186" y="314" width="128" height="22" rx="10" fill="${W}" stroke="${K}" stroke-width="4"/><circle cx="262" cy="150" r="10" fill="${W}" stroke="${K}" stroke-width="3"/>
    <text x="250" y="98" ${SERIF} font-size="44" fill="${Y}" text-anchor="middle" letter-spacing="8">ZÜRICH</text>
    <text x="250" y="122" ${SANS} font-size="16" fill="${Y}" text-anchor="middle" letter-spacing="5">GNOMES · 1871</text>`; } },

  'seoul_heroes_1885.png': { colors: ['#EF4923', '#5C0E67'], about: 'The 1885 redesign put the dragon head of Admiral Yi\'s turtle ship, which breathed smoke at the enemy, over a baseball, in the style of Korean baseball marks, with a bold wordmark and 서울 in Hangul.',
    svg: () => { const O = '#EF4923', P = '#5C0E67', G = '#E3B23C', K = '#1a1a1a', KO = `font-family="WenQuanYi Zen Hei, sans-serif" font-weight="bold"`;
    return `${baseball(250, 200, 130, P)}
    <path d="M150,250 C150,180 196,132 256,132 C300,132 330,152 344,184 L368,176 L356,204 L376,214 L346,222 C340,252 316,270 290,272 L276,300 L244,282 C214,292 176,286 150,250 Z" fill="${O}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <circle cx="296" cy="180" r="11" fill="#fff" stroke="${K}" stroke-width="4"/><circle cx="298" cy="180" r="5" fill="${K}"/>
    <path d="M346,222 C326,232 304,236 286,232" fill="none" stroke="${K}" stroke-width="5"/>${[300, 314, 328].map(x => `<path d="M${x},${232 - (x - 300) * 0.25} l5,10 l5,-11" fill="#fff" stroke="${K}" stroke-width="2"/>`).join('')}
    <circle cx="352" cy="196" r="4" fill="${K}"/><path d="M226,236 q14,-10 28,0 M246,256 q14,-10 28,0" fill="none" stroke="#B8341A" stroke-width="4" stroke-linecap="round"/>
    <path d="M200,150 L188,118 L214,140 M232,136 L228,104 L246,132" fill="${G}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M330,226 C344,240 352,242 366,240" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M372,236 q14,-10 28,0 q14,10 28,0" fill="none" stroke="#9AA4AE" stroke-width="7" stroke-linecap="round"/>
    <text x="250" y="398" ${SANS} font-size="92" fill="${O}" text-anchor="middle" stroke="${P}" stroke-width="12" paint-order="stroke" letter-spacing="4">SEOUL</text>
    <text x="250" y="450" ${KO} font-size="34" fill="${P}" text-anchor="middle" stroke="#fff" stroke-width="5" paint-order="stroke">서울 히어로즈 1871</text>`; } },

  'riyadh_stallions_1885.png': { colors: ['#D8C18D', '#111111'], about: 'The 1885 redesign turned the Gulf badge gold, with a stallion\'s head over a skyline of date palms inside the eight-pointed star, the name in Arabic over the top and English along the bottom.',
    svg: () => { const G = '#D8C18D', K = '#111', W = '#F7F1E1', GR = '#2E6B3A';
    return `<circle cx="250" cy="250" r="238" fill="${K}"/><circle cx="250" cy="250" r="226" fill="${G}"/>${Array.from({ length: 40 }, (_, k) => { const a = k * 9 * Math.PI / 180; return `<circle cx="${(250 + 206 * Math.cos(a)).toFixed(1)}" cy="${(250 + 206 * Math.sin(a)).toFixed(1)}" r="4" fill="${K}"/>`; }).join('')}
    <circle cx="250" cy="250" r="190" fill="${K}"/>
    <polygon points="${starPath(250, 256, 132)}" fill="${W}" stroke="${G}" stroke-width="6"/>
    ${[176, 324].map(x => `<path d="M${x},330 V262" stroke="#6B4A2A" stroke-width="6"/>${[-60, -20, 20, 60].map(a => `<path d="M${x},262 q${a * 0.5},-20 ${a},-6" fill="none" stroke="${GR}" stroke-width="7" stroke-linecap="round"/>`).join('')}`).join('')}
    <path d="M214,330 C204,282 214,238 246,210 L238,178 L262,198 C290,196 312,214 320,244 C326,264 316,276 300,274 C290,262 278,258 270,266 C276,290 288,310 292,330 Z" fill="${K}"/><circle cx="292" cy="228" r="4" fill="${W}"/>
    <text x="250" y="96" font-family="DejaVu Sans, sans-serif" font-weight="bold" font-size="40" fill="${G}" text-anchor="middle">الرياض</text>
    ${ring('RIYADH · 1871', 168, { size: 24, spacing: 8, fill: G, bottom: true })}`; } },

  // ---- 1888 to 1897 rebrands (drawn ahead of the sim, December 2026; the autopilot copies each into the save).
  'san_antonio_missions_1888.png': { colors: ['#002E5F', '#D5B079'], about: 'The 1888 redesign framed Rosa\'s Window, the carved stone rose window of Mission San José, the queen of San Antonio\'s missions, under an arched city name, with a script wordmark below.',
    svg: () => { const N = '#002E5F', T = '#D5B079', S = '#EFE3C6', K = '#111';
    let petals = ''; for (let k = 0; k < 12; k++) petals += `<ellipse cx="250" cy="170" rx="13" ry="30" fill="${T}" stroke="${K}" stroke-width="3" transform="rotate(${k * 30} 250 210)"/>`;
    return `${ring('SAN ANTONIO', 128, { cy: 214, size: 36, spacing: 6, fill: N })}
    <circle cx="250" cy="210" r="96" fill="${S}" stroke="${K}" stroke-width="6"/><circle cx="250" cy="210" r="78" fill="${N}" stroke="${K}" stroke-width="4"/>${petals}
    <circle cx="250" cy="210" r="18" fill="${S}" stroke="${K}" stroke-width="4"/>
    <text x="250" y="384" font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold" font-size="90" fill="${T}" text-anchor="middle" stroke="${N}" stroke-width="12" paint-order="stroke" textLength="380" lengthAdjust="spacingAndGlyphs">Missions</text>
    <path d="M80,402 Q230,428 420,396" fill="none" stroke="${N}" stroke-width="12" stroke-linecap="round"/>
    <text x="250" y="450" ${SANS} font-size="20" fill="${N}" text-anchor="middle" letter-spacing="6">EST. 1871</text>`; } },

  'maracaibo_águilas_1888.png': { colors: ['#111111', '#20D0C6'], about: 'The 1888 redesign spread the eagle\'s wings and put the Catatumbo lightning in its talons, against the storm over Lake Maracaibo, on a shield lettered in Spanish.',
    svg: () => latBadge('#111111', '#20D0C6', '#E9F7F6', 'MARACAIBO', 'Águilas',
      `<rect x="60" y="140" width="380" height="330" fill="#2B3440"/><path d="M60,330 Q150,318 250,330 T440,330 V470 H60 Z" fill="#1C5D73"/>
      ${[[120, 170], [370, 180]].map(([x, y]) => `<path d="M${x},${y} l-16,40 h16 l-14,44" fill="none" stroke="#FFE066" stroke-width="6" stroke-linejoin="round"/>`).join('')}
      <g transform="translate(0 -26)"><path d="M250,250 L110,196 L146,222 L106,232 L152,248 L120,262 L206,272 Z" fill="#5A3A1E" stroke="#111" stroke-width="4" stroke-linejoin="round"/>
      <g transform="translate(500 0) scale(-1 1)"><path d="M250,250 L110,196 L146,222 L106,232 L152,248 L120,262 L206,272 Z" fill="#5A3A1E" stroke="#111" stroke-width="4" stroke-linejoin="round"/></g>
      <ellipse cx="250" cy="270" rx="30" ry="46" fill="#5A3A1E" stroke="#111" stroke-width="4"/><circle cx="250" cy="216" r="24" fill="#fff" stroke="#111" stroke-width="4"/>
      <path d="M262,212 L286,220 L266,230 Z" fill="#FFC001" stroke="#111" stroke-width="3" stroke-linejoin="round"/><circle cx="254" cy="210" r="4" fill="#111"/>
      <path d="M236,310 l26,0 l-14,20 h18 l-30,34 l10,-26 h-16 Z" fill="#FFE066" stroke="#111" stroke-width="3" stroke-linejoin="round"/></g>`, 'shield', 'plate') },

  'manchester_bees_1888.png': { colors: ['#111111', '#FFD100'], about: 'The 1888 redesign moved the worker bee onto a honeycomb, seen from above as on the mosaic floor of Manchester Town Hall, on a football-club shield in black and gold.',
    svg: () => { const K = '#111', Y = '#FFD100', D = '#2A2A2A';
    let comb = ''; for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) { const x = 110 + c * 48 + (r % 2) * 24, y = 140 + r * 42; comb += `<polygon points="${[0, 60, 120, 180, 240, 300].map(a => `${(x + 26 * Math.cos((a + 30) * Math.PI / 180)).toFixed(1)},${(y + 26 * Math.sin((a + 30) * Math.PI / 180)).toFixed(1)}`).join(' ')}" fill="none" stroke="#6B5A12" stroke-width="3"/>`; }
    return `<path d="${SHIELD}" fill="${Y}" ${shieldAt(1.06)}/><path d="${SHIELD}" fill="${K}"/>
    <clipPath id="mbz"><path d="M112,130 H388 V236 C388,334 322,392 250,420 C178,392 112,334 112,236 Z"/></clipPath>
    <path d="M112,130 H388 V236 C388,334 322,392 250,420 C178,392 112,334 112,236 Z" fill="${D}"/><g clip-path="url(#mbz)">${comb}</g>
    <path d="M112,130 H388 V236 C388,334 322,392 250,420 C178,392 112,334 112,236 Z" fill="none" stroke="${Y}" stroke-width="5"/>
    <ellipse cx="206" cy="226" rx="44" ry="22" fill="#E8F1F6" stroke="${K}" stroke-width="4" transform="rotate(-30 206 226)" opacity="0.95"/><ellipse cx="294" cy="226" rx="44" ry="22" fill="#E8F1F6" stroke="${K}" stroke-width="4" transform="rotate(30 294 226)" opacity="0.95"/>
    <ellipse cx="250" cy="292" rx="34" ry="62" fill="${Y}" stroke="${K}" stroke-width="5"/>${[270, 296, 322].map(y => `<path d="M${218},${y} Q250,${y + 10} 282,${y}" fill="none" stroke="${K}" stroke-width="10"/>`).join('')}
    <ellipse cx="250" cy="222" rx="24" ry="20" fill="${K}"/><circle cx="250" cy="192" r="16" fill="${K}"/><path d="M242,180 q-10,-20 -22,-22 M258,180 q10,-20 22,-22" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/>
    <text x="250" y="94" ${SERIF} font-size="36" fill="${Y}" text-anchor="middle" letter-spacing="3" textLength="280" lengthAdjust="spacingAndGlyphs">MANCHESTER</text>
    <text x="250" y="120" ${SANS} font-size="15" fill="${Y}" text-anchor="middle" letter-spacing="5">BEES · 1871</text>`; } },

  'bangkok_elephants_1888.png': { colors: ['#233F94', '#E6E6E6'], about: 'The 1888 redesign set a royal elephant, head-on in its gold headdress, inside a ring of lotus petals, the flower offered at every Thai temple, with the city\'s Thai name, Krung Thep, over the top.',
    svg: () => { const N = '#233F94', L = '#E6E6E6', G = '#D4A017', R = '#B3202A', K = '#111', TH = 'font-family="Loma, sans-serif" font-weight="bold"';
    let petals = ''; for (let k = 0; k < 24; k++) petals += `<path d="M250,10 Q276,38 250,70 Q224,38 250,10 Z" fill="${k % 2 ? G : L}" stroke="${K}" stroke-width="3" transform="rotate(${k * 15} 250 250)"/>`;
    return `${petals}<circle cx="250" cy="250" r="184" fill="${N}" stroke="${K}" stroke-width="5"/><circle cx="250" cy="250" r="140" fill="${L}" stroke="${G}" stroke-width="6"/>
    <defs><path id="bkt" d="M88,250 A162,162 0 0 1 412,250"/><path id="bkb" d="M86,250 A164,164 0 0 0 414,250"/></defs>
    <text ${TH} font-size="34" fill="${L}" text-anchor="middle"><textPath href="#bkt" startOffset="50%">กรุงเทพ</textPath></text>
    <text ${SANS} font-size="20" fill="${L}" text-anchor="middle" letter-spacing="4" dominant-baseline="hanging"><textPath href="#bkb" startOffset="50%">ELEPHANTS · 1871</textPath></text>
    <path d="M168,200 C130,200 124,280 170,300 L204,282 Z M332,200 C370,200 376,280 330,300 L296,282 Z" fill="#9AA0AA" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M196,214 C196,170 304,170 304,214 C304,256 286,276 272,290 C270,320 280,344 296,356 C280,366 258,352 252,322 C246,300 236,290 226,282 C206,266 196,246 196,214 Z" fill="#B7BCC6" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M226,280 q-18,22 -10,44 M274,280 q18,22 10,44" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>
    <circle cx="228" cy="232" r="5" fill="${K}"/><circle cx="272" cy="232" r="5" fill="${K}"/>
    <path d="M206,196 L218,150 L250,128 L282,150 L294,196 Q250,180 206,196 Z" fill="${G}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><circle cx="250" cy="170" r="8" fill="${R}" stroke="${K}" stroke-width="2"/><path d="M250,128 V112" stroke="${G}" stroke-width="6"/>`; } },

  'munich_monks_1888.png': { colors: ['#111111', '#FFEA01'], about: 'The 1888 redesign turned the monk around and handed him a stein: Munich\'s monasteries brewed its first beers, and the city still has breweries named for them. He stands in profile on a black and gold roundel, the name in German, München.',
    svg: () => { const K = '#111', Y = '#FFEA01', B = '#5B3A1E', F = '#E9B98E';
    return `<circle cx="250" cy="250" r="238" fill="${K}"/><circle cx="250" cy="250" r="226" fill="none" stroke="${Y}" stroke-width="4"/>
    ${ring('MÜNCHEN', 186, { size: 42, spacing: 10, fill: Y })}${ring('MONKS · 1871', 192, { size: 24, spacing: 8, fill: Y, bottom: true })}
    <circle cx="250" cy="250" r="150" fill="${Y}" stroke="${K}" stroke-width="5"/>
    <clipPath id="mkc"><circle cx="250" cy="250" r="147"/></clipPath><g clip-path="url(#mkc)">
    <path d="M176,400 C170,320 176,250 200,214 C196,170 220,136 258,136 C292,136 306,170 300,206 C322,250 330,330 326,400 Z" fill="${K}"/>
    <path d="M262,170 C280,172 290,190 286,212 C280,224 266,226 256,222 C252,204 254,186 262,170 Z" fill="${F}" stroke="${K}" stroke-width="3"/>
    <path d="M286,262 C310,252 330,238 340,214" fill="none" stroke="${K}" stroke-width="26" stroke-linecap="round"/>
    <rect x="322" y="160" width="44" height="58" rx="6" fill="#F6C343" stroke="${K}" stroke-width="5"/><path d="M366,172 q22,0 22,18 q0,18 -22,18" fill="none" stroke="${K}" stroke-width="6"/>
    <path d="M318,164 q8,-18 26,-12 q14,-12 26,2 q-2,14 -12,14 h-36 Z" fill="#fff" stroke="${K}" stroke-width="4"/></g>`; } },

  'naples_vesuvians_1888.png': { colors: ['#1E1E9E', '#F37A03'], about: 'The 1888 redesign drew the view every postcard of Naples shows: Vesuvius smoking over the bay, framed by an umbrella pine, on an Italian football shield with the city\'s own name, Napoli.',
    svg: () => { const B = '#1E1E9E', O = '#F37A03', S = '#CFE6F7', K = '#111', sh = 'M96,62 Q250,30 404,62 V250 Q404,398 250,462 Q96,398 96,250 Z', inner = 'M118,140 H382 V252 Q382,372 250,432 Q118,372 118,252 Z';
    return `<path d="${sh}" fill="${O}" ${shieldAt(1.05)}/><path d="${sh}" fill="${B}"/>
    <clipPath id="npc"><path d="${inner}"/></clipPath><path d="${inner}" fill="${S}"/>
    <g clip-path="url(#npc)"><path d="M110,300 L196,216 L232,244 L284,196 L390,300 Z" fill="#5B4A44" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M284,196 C276,170 300,156 292,130 C318,140 326,118 350,126" fill="none" stroke="#9AA4AE" stroke-width="16" stroke-linecap="round"/><path d="M276,206 l8,-12 l8,12" fill="${O}"/>
    <path d="M110,300 H390 V440 H110 Z" fill="#2F7EC4"/>${[322, 346, 370].map(y => `<path d="M118,${y} q20,-8 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0" fill="none" stroke="#fff" stroke-width="3"/>`).join('')}
    <path d="M150,440 C156,360 152,300 162,250" stroke="#4A2E1A" stroke-width="10" fill="none"/><path d="M106,246 Q162,196 226,236 Q170,226 106,246 Z" fill="#2F5D2A" stroke="${K}" stroke-width="3"/></g>
    <path d="${inner}" fill="none" stroke="${O}" stroke-width="6"/>
    <text x="250" y="116" ${SERIF} font-size="50" fill="#fff" text-anchor="middle" letter-spacing="10">NAPOLI</text>
    <rect x="160" y="370" width="180" height="34" rx="4" fill="${B}" stroke="${O}" stroke-width="4"/><text x="250" y="394" ${SANS} font-size="16" fill="#fff" text-anchor="middle" letter-spacing="3">VESUVIANS 1871</text>`; } },

  'accra_black_stars_1889.png': { colors: ['#111111', '#FCD116'], about: 'The 1889 redesign raised the black star like a sun over the Gulf of Guinea, where Ga fishermen launch their painted canoes from Accra\'s beaches, inside a ring of kente woven in the club\'s own black and gold.',
    svg: () => afroBadge('kente', ['#FCD116', '#111111', '#FCD116', '#7A5C12'], '#FCD116', '#111111', 'ACCRA', 'BLACK STARS',
      `<circle cx="250" cy="250" r="170" fill="#FFF4CC"/><clipPath id="acc"><circle cx="250" cy="250" r="168"/></clipPath><g clip-path="url(#acc)">
      <circle cx="250" cy="236" r="84" fill="#FCD116" stroke="#111" stroke-width="4"/>${star(250, 236, 62, '#111')}
      <path d="M80,300 H420 V420 H80 Z" fill="#1F6FB2"/>${[318, 340].map(y => `<path d="M80,${y} q20,-8 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0" fill="none" stroke="#fff" stroke-width="3"/>`).join('')}
      <path d="M150,300 L350,300 L330,320 H170 Z" fill="#C8102E" stroke="#111" stroke-width="4" stroke-linejoin="round"/><path d="M178,312 H322" stroke="#FCD116" stroke-width="4" stroke-dasharray="10 6"/>
      ${[200, 240, 280].map(x => `<path d="M${x},300 l-14,-26" stroke="#111" stroke-width="5" stroke-linecap="round"/>`).join('')}</g>`, 34) },

  'porto_dragões_1889.png': { colors: ['#0A3A8C', '#FFFFFF'], about: 'The 1889 redesign sent the dragon flying over the Dom Luís I bridge, the double-decked iron arch over the Douro opened in 1886, on a blue and white football roundel.',
    svg: () => { const B = '#0A3A8C', W = '#fff', K = '#111', S = '#DCE8F7';
    return `<circle cx="250" cy="250" r="238" fill="${B}"/><circle cx="250" cy="250" r="230" fill="none" stroke="${W}" stroke-width="3"/>
    ${ring('PORTO', 184, { size: 48, spacing: 14, fill: W })}${ring('DRAGÕES · 1871', 190, { size: 24, spacing: 6, fill: W, bottom: true })}
    <circle cx="250" cy="250" r="150" fill="${S}" stroke="${W}" stroke-width="8"/>
    <clipPath id="ptc"><circle cx="250" cy="250" r="146"/></clipPath><g clip-path="url(#ptc)">
    <path d="M100,330 H400 V420 H100 Z" fill="#2F6FB8"/><path d="M100,300 Q170,290 170,330 H100 Z M400,296 Q330,290 330,330 H400 Z" fill="#8C7A5E"/>
    <path d="M150,330 Q250,190 350,330" fill="none" stroke="${B}" stroke-width="10"/><path d="M164,330 Q250,212 336,330" fill="none" stroke="${B}" stroke-width="4"/>
    ${[180, 210, 240, 270, 300, 320].map(x => `<path d="M${x},${x < 250 ? 330 - (x - 150) * 1.3 : 330 - (350 - x) * 1.3} V266" stroke="${B}" stroke-width="3"/>`).join('')}
    <path d="M120,266 H380" stroke="${B}" stroke-width="9"/><path d="M120,326 H380" stroke="${B}" stroke-width="6"/>
    <g stroke="${W}" stroke-width="3" stroke-linejoin="round" fill="${B}"><path d="M236,206 C214,170 190,140 160,124 C196,124 214,132 226,144 C222,126 228,112 240,100 C246,126 256,138 270,150 C272,136 282,126 296,122 C290,150 290,176 290,198 Z"/>
    <path d="M150,232 C176,206 210,226 240,214 C262,204 280,190 300,188 L316,172 L314,186 L338,182 L332,194 L346,200 L322,206 C310,214 300,222 284,228 C258,240 222,250 196,244 C176,240 162,236 150,232 Z"/>
    <path d="M150,232 C132,228 122,214 132,200 C140,192 150,198 146,206" fill="none" stroke="${B}" stroke-width="6" stroke-linecap="round"/></g><circle cx="312" cy="192" r="3" fill="${W}"/></g>`; } },

  'dubai_falcons_1889.png': { colors: ['#D8C18D', '#233F94'], about: 'The 1889 redesign perched a hooded hunting falcon on the falconer\'s gloved fist, inside the eight-pointed star, on a badge ringed with pointed arches, the name in Arabic over the top and English along the bottom.',
    svg: () => { const S = '#D8C18D', N = '#233F94', K = '#111', W = '#F7F1E1';
    let arches = ''; for (let k = 0; k < 36; k++) arches += `<path d="M-8,10 V-2 Q-8,-12 0,-16 Q8,-12 8,-2 V10" fill="none" stroke="${S}" stroke-width="3" transform="rotate(${k * 10} 250 250) translate(250 28)"/>`;
    return `<circle cx="250" cy="250" r="242" fill="${S}"/><circle cx="250" cy="250" r="234" fill="${N}"/>${arches}<circle cx="250" cy="250" r="208" fill="${N}" stroke="${S}" stroke-width="4"/>
    <defs><path id="dbt" d="M82,250 A168,168 0 0 1 418,250"/><path id="dbb" d="M74,250 A176,176 0 0 0 426,250"/></defs>
    <text font-family="DejaVu Sans, sans-serif" font-weight="bold" font-size="34" fill="${W}" text-anchor="middle"><textPath href="#dbt" startOffset="50%">صقور دبي</textPath></text>
    <text ${SANS} font-size="22" fill="${W}" text-anchor="middle" letter-spacing="4" dominant-baseline="hanging"><textPath href="#dbb" startOffset="50%">DUBAI FALCONS · 1871</textPath></text>
    ${rubElHizb(70, 250, 12, S)}${rubElHizb(430, 250, 12, S)}
    <polygon points="${starPath(250, 256, 150)}" fill="${S}"/><polygon points="${starPath(250, 256, 140)}" fill="${W}"/>
    <path d="M190,352 C200,322 236,310 270,316 L304,334 L296,362 C264,370 220,368 190,352 Z" fill="#8C5A2B" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M226,330 L214,388 L246,392 L250,330 Z" fill="${N}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M222,332 C210,290 218,240 244,214 C260,200 286,202 296,222 C306,246 302,292 282,332 Z" fill="#E9DFC7" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    ${[250, 270, 290, 310].map(y => `<path d="M${238},${y} q8,6 16,0 M${262},${y + 8} q8,6 16,0" fill="none" stroke="${N}" stroke-width="3"/>`).join('')}
    <path d="M226,334 C214,290 220,248 240,226 C248,262 262,300 262,334 Z" fill="${N}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="270" cy="196" r="32" fill="#E9DFC7" stroke="${K}" stroke-width="4"/>
    <path d="M240,188 C242,164 264,154 284,160 C300,166 304,182 302,194 Z" fill="#B5352B" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M268,158 l2,-16 l8,14" fill="#B5352B" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M298,196 Q318,198 316,214 L304,208 Z" fill="#E3B23C" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>
    ${[256, 272].map(x => `<path d="M${x},334 v18" stroke="#E3B23C" stroke-width="6" stroke-linecap="round"/>`).join('')}`; } },

  'washington_nationals_1890.png': { colors: ['#AB0003', '#11225B'], about: 'The 1890 redesign put the Washington Monument, finished in 1884 as the tallest structure in the world, over its reflecting water, under an arched block NATIONALS between the stars.',
    svg: () => { const R = '#AB0003', N = '#11225B', W = '#F4F1EA', K = '#111';
    return `<defs><path id="wna" d="M64,250 Q250,40 436,250"/></defs>
    <text ${SANS} font-size="64" fill="${R}" text-anchor="middle" letter-spacing="3" stroke="${N}" stroke-width="5" paint-order="stroke"><textPath href="#wna" startOffset="50%">NATIONALS</textPath></text>
    <path d="M250,166 L262,184 L268,330 H232 L238,184 Z" fill="${W}" stroke="${N}" stroke-width="6" stroke-linejoin="round"/><path d="M242,220 H258" stroke="#C9C2B0" stroke-width="4"/>
    ${[[150, 236], [350, 236], [180, 290], [320, 290]].map(([x, y]) => star(x, y, 15, N)).join('')}
    <path d="M140,330 H360" stroke="${N}" stroke-width="8" stroke-linecap="round"/><path d="M160,346 H340 M190,360 H310" stroke="#6FA8DC" stroke-width="6" stroke-linecap="round"/>
    <path d="M60,384 L100,366 V420 L60,438 L82,410 Z M440,384 L400,366 V420 L440,438 L418,410 Z" fill="${N}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <rect x="96" y="372" width="308" height="52" fill="${R}" stroke="${K}" stroke-width="5"/>
    <text x="250" y="406" ${SANS} font-size="21" fill="#fff" text-anchor="middle" letter-spacing="2">WASHINGTON · 1871</text>`; } },

  'guadalajara_mariachis_1890.png': { colors: ['#1E1E9E', '#FFC001'], about: 'The 1890 redesign crossed the mariachi\'s violin and trumpet under the charro sombrero, on a round winter-league badge with the nickname arched across it.',
    svg: () => latBadge('#1E1E9E', '#FFC001', '#FFF6DA', 'GUADALAJARA', 'Mariachis',
      `<g transform="rotate(-35 250 250)"><ellipse cx="250" cy="270" rx="34" ry="48" fill="#8B4A1F" stroke="#111" stroke-width="4"/><ellipse cx="250" cy="214" rx="26" ry="32" fill="#8B4A1F" stroke="#111" stroke-width="4"/><rect x="244" y="110" width="12" height="100" fill="#3B2412" stroke="#111" stroke-width="3"/><path d="M240,104 q10,-16 20,0" fill="none" stroke="#111" stroke-width="6"/></g>
      <g transform="rotate(35 250 250)"><rect x="244" y="130" width="12" height="160" rx="4" fill="#FFC001" stroke="#111" stroke-width="3"/><path d="M234,290 L266,290 L290,340 H210 Z" fill="#FFC001" stroke="#111" stroke-width="4" stroke-linejoin="round"/><rect x="236" y="180" width="28" height="36" rx="6" fill="none" stroke="#111" stroke-width="4"/></g>
      <ellipse cx="250" cy="170" rx="120" ry="22" fill="#111" stroke="#FFC001" stroke-width="4"/><path d="M202,170 C202,120 298,120 298,170 Z" fill="#111" stroke="#FFC001" stroke-width="4"/>`, 'round', 'arch') },

  'san_diego_padres_1890.png': { colors: ['#2F241D', '#FFC425'], about: 'The 1890 redesign drew the campanario of Mission San Diego de Alcalá, the stepped bell wall with its five bells, mother of California\'s missions, over a script Padres in brown and gold.',
    svg: () => { const B = '#2F241D', G = '#FFC425', W = '#F5EBDD', K = '#111';
    return `<path d="M120,300 V176 H168 V128 H214 V86 H286 V128 H332 V176 H380 V300 Z" fill="${W}" stroke="${B}" stroke-width="8" stroke-linejoin="round"/>
    <path d="M250,86 V54 M238,66 H262" stroke="${B}" stroke-width="7" stroke-linecap="round"/>
    ${[[250, 104], [190, 150], [310, 150], [146, 200], [354, 200]].map(([x, y]) => `<path d="M${x - 18},${y + 46} V${y + 14} Q${x},${y - 6} ${x + 18},${y + 14} V${y + 46} Z" fill="${B}"/><path d="M${x - 10},${y + 40} Q${x - 10},${y + 16} ${x},${y + 16} Q${x + 10},${y + 16} ${x + 10},${y + 40} Z" fill="${G}"/>`).join('')}
    <path d="M100,300 H400" stroke="${B}" stroke-width="10" stroke-linecap="round"/>
    <text x="250" y="392" font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold" font-size="96" fill="${G}" text-anchor="middle" stroke="${B}" stroke-width="12" paint-order="stroke" textLength="330" lengthAdjust="spacingAndGlyphs">Padres</text>
    <text x="250" y="446" ${SANS} font-size="22" fill="${B}" text-anchor="middle" letter-spacing="6">SAN DIEGO · 1871</text>`; } },

  'monterrey_sultanes_1890.png': { colors: ['#155918', '#FFC001'], about: 'The 1890 redesign hung the sultan\'s crescent and star over the Cerro de la Silla, the saddle mountain of the Sultana del Norte, as a frameless winter-league mark with the nickname on a plate.',
    svg: () => latBadge('#155918', '#FFC001', '#FFF6DA', 'MONTERREY', 'Sultanes',
      `<circle cx="250" cy="200" r="160" fill="#155918" stroke="#FFC001" stroke-width="8"/>
      <path d="M232,90 A62,62 0 1 0 292,170 A50,50 0 1 1 232,90 Z" fill="#FFC001" stroke="#111" stroke-width="4"/>${star(300, 114, 22, '#FFC001')}
      <path d="M96,300 L150,224 L190,250 L236,190 L268,232 L298,192 L350,250 L404,300 Z" fill="#6E8B5A" stroke="#111" stroke-width="5" stroke-linejoin="round"/>
      <path d="M236,190 L252,214 L268,232 L250,224 Z M298,192 L310,214 L290,212 Z" fill="#fff"/>`, 'free', 'plate') },

  'lisbon_caravels_1890.png': { colors: ['#00613A', '#D21034'], about: 'The 1890 redesign set the caravel before a golden armillary sphere, the navigator\'s instrument and the emblem of Portugal\'s voyages, on a football shield with the city\'s own name, Lisboa.',
    svg: () => { const G = '#00613A', R = '#D21034', Y = '#E3B23C', W = '#FBF6EA', K = '#111', sh = 'M100,70 H400 V250 C400,370 330,428 250,460 C170,428 100,370 100,250 Z';
    return `<path d="${sh}" fill="${R}" ${shieldAt(1.05)}/><path d="${sh}" fill="${G}"/>
    <path d="M100,70 H400 V130 H100 Z" fill="${W}"/><text x="250" y="116" ${SERIF} font-size="46" fill="${G}" text-anchor="middle" letter-spacing="10">LISBOA</text>
    <circle cx="250" cy="262" r="104" fill="none" stroke="${Y}" stroke-width="10"/><ellipse cx="250" cy="262" rx="104" ry="34" fill="none" stroke="${Y}" stroke-width="8" transform="rotate(-24 250 262)"/>
    <ellipse cx="250" cy="262" rx="34" ry="104" fill="none" stroke="${Y}" stroke-width="8"/><path d="M146,262 H354" stroke="${Y}" stroke-width="6"/>
    <path d="M186,316 H314 L296,344 H204 Z" fill="#7A4E2D" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M250,316 V196" stroke="${K}" stroke-width="5"/>
    <path d="M206,206 Q252,196 290,206 L298,302 Q252,292 206,302 Z" fill="${W}" stroke="${K}" stroke-width="4"/>${pattee(252, 252, 28, R)}
    <text x="250" y="396" ${SANS} font-size="15" fill="${W}" text-anchor="middle" letter-spacing="3">CARAVELS · 1871</text>`; } },

  'auckland_tuatara_1890.png': { colors: ['#FFC001', '#171775'], about: 'The 1890 redesign set the tuatara on the slopes of Rangitoto, the youngest of the volcanoes in Auckland\'s harbor, on a shield edged with koru, the unfurling fern frond of Māori design.',
    svg: () => { const Y = '#FFC001', N = '#171775', K = '#111', S = '#E5F1F7', sh = 'M80,60 H420 V240 C420,360 340,430 250,462 C160,430 80,360 80,240 Z';
    const koru = (x, y, r, s = 1) => `<path d="M${x},${y} m0,${r} a${r},${r} 0 1 1 ${r * s},-${r} a${r * 0.5},${r * 0.5} 0 1 0 -${r * 0.5 * s},${r * 0.5}" fill="none" stroke="${Y}" stroke-width="5" stroke-linecap="round"/>`;
    return `<path d="${sh}" fill="${N}" stroke="${Y}" stroke-width="8"/>
    ${[110, 160, 210].map(y => koru(106, y, 14) + koru(394, y, 14, -1)).join('')}${[260, 310].map((y, i) => koru(118 + i * 18, y, 14) + koru(382 - i * 18, y, 14, -1)).join('')}
    <path d="M136,110 H364 V244 C364,330 310,380 250,404 C190,380 136,330 136,244 Z" fill="${S}"/>
    <clipPath id="akc"><path d="M136,110 H364 V244 C364,330 310,380 250,404 C190,380 136,330 136,244 Z"/></clipPath><g clip-path="url(#akc)">
    <path d="M120,250 Q250,150 380,250 V420 H120 Z" fill="#5C6E4A"/><path d="M120,300 H380 V420 H120 Z" fill="#3C88C2"/>
    <path d="M150,300 C170,262 220,250 260,256 C296,260 322,274 346,286 L332,296 C308,288 290,292 270,300 C240,306 200,316 150,300 Z" fill="#7C8C3A" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    ${[200, 222, 244, 266, 288].map(x => `<path d="M${x},${258 - (x - 200) * 0.02} l6,-14 l6,14" fill="${Y}" stroke="${K}" stroke-width="2"/>`).join('')}<circle cx="318" cy="278" r="4" fill="${K}"/></g>
    <text x="250" y="98" ${SERIF} font-size="30" fill="${Y}" text-anchor="middle" letter-spacing="6">AUCKLAND</text>
    <text x="250" y="150" ${SANS} font-size="17" fill="${N}" text-anchor="middle" letter-spacing="4">TUATARA · 1871</text>`; } },

  'vienna_emperors_1890.png': { colors: ['#FFE300', '#203468'], about: 'The 1890 redesign gave the shield over to the Imperial Crown of Austria, the Habsburgs\' mitred crown with its arch and cross, with the city\'s own name, Wien.',
    svg: () => { const Y = '#FFE300', N = '#203468', R = '#B3202A', K = '#111', sh = 'M90,60 H410 L400,250 C394,360 330,420 250,456 C170,420 106,360 100,250 Z';
    return `<path d="${sh}" fill="${Y}" ${shieldAt(1.06)}/><path d="${sh}" fill="${N}"/>
    <text x="250" y="124" ${SERIF} font-size="58" fill="${Y}" text-anchor="middle" letter-spacing="14">WIEN</text>
    <path d="M164,320 H336 V350 H164 Z" fill="${Y}" stroke="${K}" stroke-width="4"/>${[188, 220, 250, 280, 312].map((x, i) => `<circle cx="${x}" cy="335" r="${i % 2 ? 5 : 7}" fill="${i % 2 ? '#fff' : R}"/>`).join('')}
    <path d="M172,320 C160,250 190,200 232,190 V320 Z M328,320 C340,250 310,200 268,190 V320 Z" fill="${R}" stroke="${Y}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M232,320 V178 Q250,160 268,178 V320" fill="${Y}" stroke="${K}" stroke-width="4"/>
    <path d="M186,320 Q250,110 314,320" fill="none" stroke="${Y}" stroke-width="8"/><circle cx="250" cy="168" r="14" fill="#2E6DB4" stroke="${Y}" stroke-width="5"/>
    <path d="M250,154 V128 M238,140 H262" stroke="${Y}" stroke-width="7" stroke-linecap="round"/>
    <text x="250" y="384" ${SANS} font-size="14" fill="${Y}" text-anchor="middle" letter-spacing="3">EMPERORS · 1871</text>`; } },

  'rome_gladiators_1891.png': { colors: ['#791730', '#A1A9AD'], about: 'The 1891 redesign crossed two gladii, the short swords that gave gladiators their name, before the arches of the Colosseum, inside a victor\'s laurel, on a roundel lettered ROMA and S·P·Q·R, the Senate and People of Rome.',
    svg: () => { const M = '#791730', S = '#A1A9AD', C = '#E9DCC0', G = '#C9A227', K = '#111';
    let laurel = ''; for (let k = 0; k < 14; k++) { const a = (200 - k * 11) * Math.PI / 180; for (const sd of [-1, 1]) { const x = 250 + sd * 150 * Math.cos(a), y = 250 - 150 * Math.sin(a); laurel += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="7" ry="15" fill="${G}" stroke="${K}" stroke-width="2" transform="rotate(${(sd * (90 - (200 - k * 11)) + (sd > 0 ? 30 : -30)).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; } }
    return `<circle cx="250" cy="250" r="238" fill="${M}"/><circle cx="250" cy="250" r="226" fill="none" stroke="${S}" stroke-width="4"/>
    ${ring('ROMA', 186, { size: 52, spacing: 20, fill: C })}${ring('GLADIATORS · 1871', 192, { size: 22, spacing: 6, fill: C, bottom: true })}
    <circle cx="250" cy="250" r="140" fill="${C}" stroke="${S}" stroke-width="6"/>${laurel}
    <path d="M160,330 V244 Q250,214 340,244 V330 Z" fill="#CBB892" stroke="${K}" stroke-width="4"/>
    ${[180, 214, 250, 286, 320].map(x => `<path d="M${x - 11},326 V292 Q${x},276 ${x + 11},292 V326 Z" fill="${M}"/><path d="M${x - 9},270 V256 Q${x},250 ${x + 9},256 V270 Z" fill="${M}"/>`).join('')}
    ${[-1, 1].map(sd => `<g transform="rotate(${sd * 38} 250 250)"><path d="M243,120 L257,120 L260,268 L250,284 L240,268 Z" fill="${S}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><rect x="226" y="268" width="48" height="10" rx="4" fill="${G}" stroke="${K}" stroke-width="3"/><rect x="244" y="278" width="12" height="30" fill="#5A3A1E" stroke="${K}" stroke-width="3"/><circle cx="250" cy="314" r="9" fill="${G}" stroke="${K}" stroke-width="3"/></g>`).join('')}
    <text x="250" y="358" ${SERIF} font-size="18" fill="${M}" text-anchor="middle" letter-spacing="4">S·P·Q·R</text>`; } },

  'perth_heat_1891.png': { colors: ['#E41E2D', '#E6E6E6'], about: 'The 1891 redesign put the black swan on the Swan River under the Southern Cross, with heat rising off the water, on a modern shield in red and silver.',
    svg: () => { const R = '#E41E2D', S = '#E6E6E6', N = '#1A2A4A', K = '#111', sh = 'M76,70 L250,40 L424,70 V250 C424,370 340,432 250,462 C160,432 76,370 76,250 Z';
    return `<path d="${sh}" fill="${S}" ${shieldAt(1.05)}/><path d="${sh}" fill="${R}"/>
    <path d="M110,100 L250,76 L390,100 V230 H110 Z" fill="${N}"/>${[[200, 110, 12], [250, 150, 14], [300, 118, 12], [262, 196, 13], [222, 168, 7]].map(([x, y, r]) => star(x, y, r, '#fff')).join('')}
    <path d="M110,230 H390 V280 C390,350 330,400 250,428 C170,400 110,350 110,280 Z" fill="#F7A23B"/>
    ${[250, 270].map(y => `<path d="M130,${y} q15,-10 30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0" fill="none" stroke="${R}" stroke-width="5"/>`).join('')}
    <path d="M110,300 H390 V330 C390,370 330,404 250,428 C170,404 110,370 110,330 Z" fill="#2F6FB8"/>
    <path d="M170,330 C170,300 214,292 250,300 C276,306 296,304 304,290 C300,262 290,240 300,222 C312,204 336,208 340,224 L358,232 L338,236 C332,248 326,266 330,296 C334,322 300,344 250,344 C214,344 180,342 170,330 Z" fill="${K}"/>
    <path d="M190,318 Q230,300 280,318" fill="none" stroke="#555" stroke-width="5"/><circle cx="330" cy="222" r="3" fill="#fff"/>
    <text x="250" y="390" ${SANS} font-size="34" fill="#fff" text-anchor="middle" letter-spacing="4" stroke="${K}" stroke-width="4" paint-order="stroke">PERTH</text>`; } },

  'austin_bats_1892.png': { colors: ['#4B2E83', '#A1A9AD'], about: 'The 1892 redesign sent the bats streaming out from under the river bridge at dusk, as they do every summer evening, on a round patch with a script wordmark across it.',
    svg: () => { const P = '#4B2E83', S = '#A1A9AD', O = '#F28C38', K = '#111';
    const bat = (x, y, s) => `<path d="M${x},${y} q${-6 * s},${-8 * s} ${-14 * s},${-4 * s} q${-2 * s},${4 * s} ${-6 * s},${6 * s} q${6 * s},0 ${8 * s},${4 * s} q${4 * s},${-4 * s} ${12 * s},${-6 * s} q${8 * s},${2 * s} ${12 * s},${6 * s} q${2 * s},${-4 * s} ${8 * s},${-4 * s} q${-4 * s},${-2 * s} ${-6 * s},${-6 * s} q${-8 * s},${-4 * s} ${-14 * s},${4 * s} Z" fill="${K}"/>`;
    return `<circle cx="250" cy="250" r="238" fill="${S}"/><circle cx="250" cy="250" r="230" fill="${P}"/>
    <clipPath id="abc"><circle cx="250" cy="250" r="188"/></clipPath><g clip-path="url(#abc)">
    <rect x="40" y="40" width="420" height="420" fill="#E9A05B"/><rect x="40" y="40" width="420" height="140" fill="#8A5BB0"/><rect x="40" y="150" width="420" height="60" fill="#C77AA0" opacity="0.7"/>
    <path d="M40,330 H460 V460 H40 Z" fill="#3E6E8E"/><path d="M40,300 H460 V318 H40 Z" fill="#6B5B4B" stroke="${K}" stroke-width="3"/>
    ${[100, 190, 280, 370].map(x => `<path d="M${x},318 Q${x + 45},266 ${x + 90},318" fill="none" stroke="#6B5B4B" stroke-width="12"/>`).join('')}
    ${[[150, 270, 1.6], [190, 246, 1.4], [226, 222, 1.8], [270, 196, 1.5], [300, 168, 2], [340, 140, 1.6], [372, 112, 1.4], [240, 160, 1.2], [320, 230, 1.1], [180, 200, 1.1], [390, 170, 1.2], [280, 110, 1.1]].map(([x, y, s]) => bat(x, y, s)).join('')}</g>
    <text x="250" y="370" font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold" font-size="110" fill="#fff" text-anchor="middle" stroke="${P}" stroke-width="14" paint-order="stroke">Bats</text>
    <circle cx="250" cy="250" r="188" fill="none" stroke="${S}" stroke-width="5"/>${ring('AUSTIN · 1871', 200, { size: 22, spacing: 6, fill: '#fff', bottom: true })}`; } },

  'seattle_mariners_1892.png': { colors: ['#0C2C56', '#005C5C'], about: 'The 1892 redesign flew a yacht club\'s swallowtail burgee for the port on Puget Sound, with a fouled anchor before Mount Rainier and a script wordmark.',
    svg: () => { const N = '#0C2C56', T = '#005C5C', W = '#F4F1EA', K = '#111';
    return `<path d="M60,90 H440 L360,250 L440,410 H60 Z" fill="${N}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M60,90 H440 L360,250 L440,410 H60 Z" fill="none" stroke="${W}" stroke-width="4" transform="translate(250 250) scale(0.94) translate(-250 -250)"/>
    <path d="M90,230 L190,140 L230,176 L250,160 L340,230 Z" fill="${W}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M90,230 L150,200 L190,214 L230,196 L290,214 L340,230 Z" fill="${T}"/>
    <g transform="translate(110 0)"><path d="M190,110 V250" stroke="${W}" stroke-width="12"/><circle cx="190" cy="104" r="12" fill="none" stroke="${W}" stroke-width="7"/><path d="M162,130 H218" stroke="${W}" stroke-width="10" stroke-linecap="round"/>
    <path d="M140,212 Q150,262 190,262 Q230,262 240,212" fill="none" stroke="${W}" stroke-width="12" stroke-linecap="round"/><path d="M130,218 L140,204 L152,220 M228,220 L240,204 L250,218" fill="${W}" stroke="${W}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M190,104 C150,120 160,160 190,170 C220,180 220,220 190,230" fill="none" stroke="${T}" stroke-width="5"/></g>
    <text x="218" y="334" font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold" font-size="72" fill="${W}" text-anchor="middle" stroke="${T}" stroke-width="8" paint-order="stroke" textLength="250" lengthAdjust="spacingAndGlyphs">Seattle</text>
    <text x="210" y="376" ${SANS} font-size="15" fill="${W}" text-anchor="middle" letter-spacing="3">MARINERS · 1871</text>`; } },

  'oklahoma_city_comets_1892.png': { colors: ['#005DAA', '#89D1F4'], about: 'Oklahoma City was born in a single day, in the Land Run of April 22, 1889. The 1892 redesign sends the comet over the claim flags of the run, on a night-sky patch with a block wordmark.',
    svg: () => { const B = '#005DAA', L = '#89D1F4', N = '#0A1E3C', K = '#111', W = '#fff';
    return `<rect x="40" y="70" width="420" height="300" rx="40" fill="${B}" stroke="${K}" stroke-width="6"/><rect x="56" y="86" width="388" height="268" rx="28" fill="${N}"/>
    <clipPath id="okc"><rect x="56" y="86" width="388" height="268" rx="28"/></clipPath><g clip-path="url(#okc)">
    ${[[90, 120], [140, 160], [210, 110], [380, 130], [420, 200], [300, 100], [100, 220]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="${W}"/>`).join('')}
    <path d="M110,250 Q250,120 360,140 L372,162 Q250,170 116,264 Z" fill="${L}" opacity="0.8"/><path d="M150,236 Q260,150 350,150" fill="none" stroke="${W}" stroke-width="5" opacity="0.8"/>
    ${baseball(368, 150, 30, B)}
    <path d="M56,300 Q250,270 444,300 V354 H56 Z" fill="#7A6A3A"/>
    ${[[120, 300], [200, 290], [300, 292], [380, 300]].map(([x, y]) => `<path d="M${x},${y} V${y - 40}" stroke="${W}" stroke-width="4"/><path d="M${x},${y - 40} l26,8 l-26,8 Z" fill="#E4002B"/>`).join('')}</g>
    <text x="250" y="436" ${SANS} font-size="72" fill="${L}" text-anchor="middle" stroke="${B}" stroke-width="10" paint-order="stroke" letter-spacing="4">COMETS</text>
    <text x="250" y="60" ${SANS} font-size="22" fill="${B}" text-anchor="middle" letter-spacing="5">OKLAHOMA CITY · 1871</text>`; } },

  'houston_astros_1892.png': { colors: ['#002D62', '#EB6E1F'], about: 'The 1892 redesign made the baseball a ringed planet among the stars of the Lone Star State, under a script Astros with a tail, for Space City.',
    svg: () => { const N = '#002D62', O = '#EB6E1F', K = '#111';
    return `${[[110, 120, 16], [390, 110, 20], [420, 230, 12], [80, 240, 12], [330, 60, 10], [160, 60, 10]].map(([x, y, r]) => star(x, y, r, O)).join('')}
    ${baseball(250, 180, 96, N)}
    <ellipse cx="250" cy="186" rx="170" ry="38" fill="none" stroke="${O}" stroke-width="14" transform="rotate(-14 250 186)"/>
    <text x="250" y="372" font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold" font-size="104" fill="${O}" text-anchor="middle" stroke="${N}" stroke-width="12" paint-order="stroke" textLength="360" lengthAdjust="spacingAndGlyphs">Astros</text>
    <path d="M330,392 Q390,394 440,366" fill="none" stroke="${N}" stroke-width="14" stroke-linecap="round"/><path d="M330,392 Q390,394 440,366" fill="none" stroke="${O}" stroke-width="5" stroke-linecap="round"/>
    <text x="230" y="430" ${SANS} font-size="22" fill="${N}" text-anchor="middle" letter-spacing="6">HOUSTON · 1871</text>`; } },

  'prague_golems_1892.png': { colors: ['#20D0C6', '#0E4F4B'], about: 'Legend says the golem still lies in the attic of the Old New Synagogue in Prague, under its stepped brick gable. The 1892 redesign drew that gable on a Gothic shield, with the word emet, truth, that woke the golem, and the city\'s Czech name, Praha.',
    svg: () => { const T = '#20D0C6', D = '#0E4F4B', B = '#B5653C', K = '#111', C = '#F1E6D2', sh = 'M90,60 H410 V230 C410,350 340,420 250,456 C160,420 90,350 90,230 Z';
    return `<path d="${sh}" fill="${T}" ${shieldAt(1.06)}/><path d="${sh}" fill="${D}"/>
    <text x="250" y="118" ${SERIF} font-size="52" fill="${T}" text-anchor="middle" letter-spacing="14">PRAHA</text>
    <path d="M140,360 V268 H162 V240 H184 V212 H206 V184 H228 V156 H272 V184 H294 V212 H316 V240 H338 V268 H360 V360 Z" fill="${B}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    ${[268, 240, 212, 184].map((y, i) => `<path d="M${162 + i * 22},${y} H${338 - i * 22}" stroke="${K}" stroke-width="2" opacity="0.5"/>`).join('')}
    <rect x="200" y="280" width="100" height="56" rx="6" fill="${C}" stroke="${K}" stroke-width="4"/>
    <text x="250" y="322" font-family="DejaVu Sans, sans-serif" font-weight="bold" font-size="40" fill="${D}" text-anchor="middle">אמת</text>
    ${[176, 324].map(x => `<path d="M${x - 10},${x < 250 ? 340 : 340} V306 Q${x},292 ${x + 10},306 V340 Z" fill="${D}"/>`).join('')}
    <text x="250" y="384" ${SANS} font-size="14" fill="${T}" text-anchor="middle" letter-spacing="3">GOLEMS · 1871</text>`; } },

  'managua_volcanes_1893.png': { colors: ['#A10D0D', '#111111'], about: 'The 1893 redesign drew Momotombo in eruption over Lake Managua, lava running down its cone, on a winter-league shield with the nickname arched across it.',
    svg: () => latBadge('#A10D0D', '#111111', '#FCE9D9', 'MANAGUA', 'Volcanes',
      `<rect x="60" y="140" width="380" height="330" fill="#F6B26B"/><rect x="60" y="140" width="380" height="70" fill="#E06633"/>
      <path d="M110,320 L230,190 H270 L390,320 Z" fill="#3B2E2A" stroke="#111" stroke-width="5" stroke-linejoin="round"/>
      <path d="M236,192 C226,160 246,150 240,124 M264,192 C276,166 262,150 270,128" fill="none" stroke="#D62828" stroke-width="10" stroke-linecap="round"/>
      <path d="M244,194 L232,250 L246,240 L240,300 M258,194 L276,256 L262,248 L272,300" fill="none" stroke="#FF7A1A" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M60,310 H440 V470 H60 Z" fill="#2F6FB8"/>`, 'shield', 'arch') },

  'mexico_city_diablos_rojos_1893.png': { colors: ['#9B0101', '#111111'], about: 'The 1893 redesign gave the baseball itself a devil\'s horns and crossed it with a pitchfork, on a round badge in red and black lettered for the capital, Ciudad de México.',
    svg: () => latBadge('#9B0101', '#111111', '#FBE6E6', 'CIUDAD DE MÉXICO', 'Diablos Rojos',
      `<g transform="rotate(-30 250 230)"><path d="M250,110 V330" stroke="#111" stroke-width="10"/><path d="M212,118 V150 Q250,176 288,150 V118 M250,96 V150" fill="none" stroke="#111" stroke-width="10" stroke-linejoin="round"/><path d="M204,124 l8,-20 l8,20 M242,102 l8,-20 l8,20 M280,124 l8,-20 l8,20" fill="#111" stroke="#111" stroke-width="4"/></g>
      ${baseball(250, 232, 70, '#111')}
      <path d="M200,186 C186,160 190,130 206,116 C206,140 216,158 226,168 Z M300,186 C314,160 310,130 294,116 C294,140 284,158 274,168 Z" fill="#9B0101" stroke="#111" stroke-width="4" stroke-linejoin="round"/>
      <path d="M318,282 C340,296 352,288 360,270 L366,286 L352,282" fill="none" stroke="#9B0101" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`, 'round', 'plate') },

  'tokyo_swallos_1893.png': { colors: ['#155918', '#FFEA01'], about: 'The 1893 redesign sent the swallow through a cherry blossom, the flower of a Tokyo spring, the season the swallows come back, over a clean block wordmark with the city\'s name in kanji.',
    svg: () => { const G = '#155918', Y = '#FFEA01', P = '#F6C1D0', K = '#111', CJ = 'font-family="WenQuanYi Zen Hei, sans-serif" font-weight="bold"';
    let petals = ''; for (let k = 0; k < 5; k++) petals += `<path d="M250,190 C214,160 206,96 238,72 L250,88 L262,72 C294,96 286,160 250,190 Z" fill="${P}" stroke="${G}" stroke-width="5" stroke-linejoin="round" transform="rotate(${k * 72} 250 190)"/>`;
    return `${petals}<circle cx="250" cy="190" r="22" fill="${Y}" stroke="${G}" stroke-width="4"/>
    <g transform="translate(248 194) rotate(52) scale(0.84)"><path d="M0,-76 L6,-63 C17,-58 19,-47 17,-36 C50,-44 92,-30 120,18 C86,-4 48,-4 17,12 C17,26 13,38 9,46 C18,62 27,82 36,110 C20,94 8,78 0,62 C-8,78 -20,94 -36,110 C-27,82 -18,62 -9,46 C-13,38 -17,26 -17,12 C-48,-4 -86,-4 -120,18 C-92,-30 -50,-44 -17,-36 C-19,-47 -17,-58 -6,-63 Z" fill="${G}" stroke="#fff" stroke-width="10" stroke-linejoin="round" paint-order="stroke"/><path d="M-7,-61 Q0,-66 7,-61 Q10,-54 0,-49 Q-10,-54 -7,-61 Z" fill="#C8102E"/></g>
    <text x="250" y="376" ${SANS} font-size="78" fill="${Y}" text-anchor="middle" stroke="${G}" stroke-width="12" paint-order="stroke" letter-spacing="2" textLength="420" lengthAdjust="spacingAndGlyphs">SWALLOWS</text>
    <text x="250" y="430" ${CJ} font-size="32" fill="${G}" text-anchor="middle" letter-spacing="8">東京 · 1871</text>`; } },

  'lagos_lions_1893.png': { colors: ['#233F94', '#D8C18D'], about: 'The 1893 redesign showed the lion in full roar beside the Lagos lagoon, inside a ring patterned after aso-oke, the strip-woven cloth the Yoruba wear for celebrations, in the club\'s blue and tan.',
    svg: () => afroBadge('kente', ['#233F94', '#D8C18D', '#F4ECDC', '#233F94', '#8C6B3A'], '#D8C18D', '#233F94', 'LAGOS', 'LIONS',
      `<circle cx="250" cy="250" r="170" fill="#F4ECDC"/><clipPath id="lgc"><circle cx="250" cy="250" r="168"/></clipPath><g clip-path="url(#lgc)">
      <path d="M80,300 H420 V420 H80 Z" fill="#3C7FB8"/>${[316, 336].map(y => `<path d="M80,${y} q20,-6 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0" fill="none" stroke="#fff" stroke-width="3"/>`).join('')}
      ${Array.from({ length: 18 }, (_, k) => { const a = k * 20 * Math.PI / 180; return `<path d="M250,214 L${(250 + 84 * Math.cos(a - 0.12)).toFixed(1)},${(214 + 84 * Math.sin(a - 0.12)).toFixed(1)} L${(250 + 100 * Math.cos(a)).toFixed(1)},${(214 + 100 * Math.sin(a)).toFixed(1)} L${(250 + 84 * Math.cos(a + 0.12)).toFixed(1)},${(214 + 84 * Math.sin(a + 0.12)).toFixed(1)} Z" fill="#8C5A2B" stroke="#111" stroke-width="2"/>`; }).join('')}
      <circle cx="250" cy="214" r="80" fill="#8C5A2B" stroke="#111" stroke-width="4"/><path d="M196,196 C196,150 304,150 304,196 C304,240 286,266 250,278 C214,266 196,240 196,196 Z" fill="#D8C18D" stroke="#111" stroke-width="4"/>
      <path d="M222,196 l14,6 M278,196 l-14,6" stroke="#111" stroke-width="5" stroke-linecap="round"/><path d="M236,226 L264,226 L250,240 Z" fill="#111"/>
      <path d="M220,250 Q250,288 280,250 Q250,262 220,250 Z" fill="#B3202A" stroke="#111" stroke-width="3"/><path d="M228,252 l6,10 l6,-8 M272,252 l-6,10 l-6,-8" fill="#fff"/></g>`, 32) },

  'philadelphia_phillies_1894.png': { colors: ['#E81828', '#003278'], about: 'The 1894 redesign hung the Liberty Bell in a keystone, the badge of Pennsylvania, the Keystone State, with the thirteen stars of the first flag and an arched block wordmark.',
    svg: () => { const R = '#E81828', B = '#003278', W = '#F7F2E7', K = '#111', ks = 'M110,90 H390 L360,180 L390,190 L350,420 H150 L110,190 L140,180 Z';
    return `<path d="${ks}" fill="${B}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="${ks}" fill="none" stroke="${W}" stroke-width="4" transform="translate(250 255) scale(0.92) translate(-250 -255)"/>
    ${Array.from({ length: 13 }, (_, k) => { const a = Math.PI + k * Math.PI / 12; return star(250 + 116 * Math.cos(a), 236 + 116 * Math.sin(a) * 0.9, 9, W); }).join('')}
    <path d="M206,160 Q206,140 250,140 Q294,140 294,160 L300,250 Q306,272 326,282 H174 Q194,272 200,250 Z" fill="#9C6B30" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M232,140 V124 H268 V140" fill="none" stroke="${K}" stroke-width="6"/><path d="M250,182 l-8,20 l10,14 l-6,22 l8,14 l-4,22" fill="none" stroke="${K}" stroke-width="4"/>
    <circle cx="250" cy="292" r="10" fill="#6B4A1E" stroke="${K}" stroke-width="3"/>
    <rect x="132" y="322" width="236" height="56" rx="6" fill="${R}" stroke="${W}" stroke-width="4"/>
    <text x="250" y="364" ${SANS} font-size="38" fill="#fff" text-anchor="middle" letter-spacing="3" textLength="210" lengthAdjust="spacingAndGlyphs">PHILLIES</text>
    <text x="250" y="400" ${SANS} font-size="12" fill="${W}" text-anchor="middle" letter-spacing="2">PHILADELPHIA · 1871</text>`; } },

  'minnesota_twins_1894.png': { colors: ['#031F40', '#E20E32'], about: 'The 1894 redesign put the North Star, L\'Étoile du Nord of the state motto, over twin pines on either bank of the Mississippi, the river between Minneapolis and St. Paul, on a felt patch with a script wordmark.',
    svg: () => { const N = '#031F40', R = '#E20E32', W = '#F4F1EA', K = '#111';
    const pine = x => `<path d="M${x},140 L${x - 34},210 H${x - 16} L${x - 44},260 H${x - 20} L${x - 52},310 H${x + 52} L${x + 20},260 H${x + 44} L${x + 16},210 H${x + 34} Z" fill="#1F5A3A" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><rect x="${x - 7}" y="310" width="14" height="18" fill="#5A3A1E"/>`;
    return `<circle cx="250" cy="250" r="236" fill="${R}"/><circle cx="250" cy="250" r="224" fill="${N}"/><circle cx="250" cy="250" r="212" fill="none" stroke="${W}" stroke-width="3" stroke-dasharray="8 7"/>
    ${star(250, 110, 34, W)}<path d="M250,64 V156 M204,110 H296" stroke="${W}" stroke-width="3"/>
    ${pine(150)}${pine(350)}<path d="M206,330 Q236,250 250,170 Q264,250 294,330 Z" fill="#4A90C8" opacity="0.9"/>
    <text x="250" y="378" font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold" font-size="96" fill="${W}" text-anchor="middle" stroke="${R}" stroke-width="10" paint-order="stroke">Twins</text>
    <text x="250" y="422" ${SANS} font-size="15" fill="${W}" text-anchor="middle" letter-spacing="3">MINNESOTA · 1871</text>`; } },

  'athens_olympians_1894.png': { colors: ['#CC202A', '#203468'], about: 'The 1894 redesign drew the Panathenaic Stadium, the marble horseshoe of ancient Athens, rebuilt for the first modern Olympics of 1896, under the Olympic flame, on a shield edged with the Greek key and the city\'s Greek name, Athína.',
    svg: () => { const R = '#CC202A', B = '#203468', W = '#F4F1EA', K = '#111', sh = 'M90,70 H410 V250 C410,360 340,424 250,458 C160,424 90,360 90,250 Z';
    let key = ''; for (let x = 106; x < 394; x += 24) key += `<path d="M${x},146 V130 H${x + 18} V142 H${x + 8} V138" fill="none" stroke="${W}" stroke-width="3"/>`;
    return `<path d="${sh}" fill="${W}" ${shieldAt(1.05)}/><path d="${sh}" fill="${B}"/>
    <text x="250" y="118" font-family="DejaVu Serif, serif" font-weight="bold" font-size="44" fill="${W}" text-anchor="middle" letter-spacing="10">ΑΘΗΝΑ</text>${key}
    <path d="M140,340 V250 C140,190 360,190 360,250 V340 H316 V256 C316,226 184,226 184,256 V340 Z" fill="${W}" stroke="${K}" stroke-width="4"/>
    ${[214, 232].map(y => `<path d="M${150},${y + 40} C150,${y - 10} 350,${y - 10} 350,${y + 40}" fill="none" stroke="#C9C2B0" stroke-width="3"/>`).join('')}
    <path d="M184,340 V256 C184,226 316,226 316,256 V340 Z" fill="#C46A3A"/>
    <path d="M238,250 H262 L258,300 H242 Z" fill="#E3B23C" stroke="${K}" stroke-width="3"/><path d="M250,250 C230,226 244,206 250,186 C258,206 272,226 250,250 Z" fill="${R}" stroke="${K}" stroke-width="3"/>
    <text x="250" y="376" ${SANS} font-size="15" fill="${W}" text-anchor="middle" letter-spacing="2">OLYMPIANS · 1871</text>`; } },

  'fukuoka_hawks_1894.png': { colors: ['#091F40', '#EF4923'], about: 'The 1894 redesign drew the hawk\'s head close up, brow lowered and beak hooked, on the setting sun of Japan\'s western shore, over a script wordmark with a tail in the clean style of Japanese baseball, with the city\'s name in kanji.',
    svg: () => { const N = '#091F40', O = '#EF4923', W = '#fff', K = '#111', CJ = 'font-family="WenQuanYi Zen Hei, sans-serif" font-weight="bold"';
    return `<circle cx="250" cy="170" r="128" fill="${O}"/><circle cx="250" cy="170" r="116" fill="none" stroke="${N}" stroke-width="6"/>
    <path d="M150,206 C150,136 200,92 262,92 C304,92 332,108 348,130 L344,150 L330,188 L320,214 C300,236 270,250 240,254 L172,262 Z" fill="${N}" stroke="${W}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M346,128 L388,138 C402,158 398,184 376,202 L364,186 C378,176 380,162 372,152 L342,152 Z" fill="#F6C343" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M250,170 C282,178 310,186 334,186 L322,212 C292,208 264,196 242,184 Z" fill="${W}"/>
    <path d="M244,140 L344,126 L334,150 L258,158 Z" fill="${W}"/><circle cx="314" cy="156" r="9" fill="${O}" stroke="${K}" stroke-width="3"/><circle cx="316" cy="156" r="4" fill="${K}"/>
    <text x="246" y="380" font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold" font-size="100" fill="${O}" text-anchor="middle" stroke="${N}" stroke-width="12" paint-order="stroke">Hawks</text>
    <path d="M80,402 Q250,420 430,390" fill="none" stroke="${N}" stroke-width="10" stroke-linecap="round"/>
    <text x="250" y="450" ${CJ} font-size="30" fill="${N}" text-anchor="middle" letter-spacing="8">福岡 · 1871</text>`; } },

  'manila_typhoons_1895.png': { colors: ['#32939C', '#1E1E9E'], about: 'The 1895 redesign framed the typhoon in a capiz window, the lattice of translucent shell panes in the old houses of Manila, with the city\'s Tagalog name, Maynila.',
    svg: () => { const T = '#32939C', B = '#1E1E9E', C = '#F3EEE2', W = '#fff', K = '#111';
    let grid = ''; for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) grid += `<rect x="${80 + i * 57}" y="${80 + j * 57}" width="51" height="51" fill="${(i + j) % 2 ? C : '#E6DCC6'}"/>`;
    return `<rect x="50" y="50" width="400" height="400" rx="16" fill="#6B4A2A" stroke="${K}" stroke-width="6"/><rect x="74" y="74" width="352" height="352" fill="#4A2E1A"/>${grid}
    <circle cx="250" cy="250" r="118" fill="${B}" stroke="${K}" stroke-width="5"/>
    <path d="M250,250 m0,-96 a96,96 0 0 1 80,150 a70,70 0 0 0 -40,-110 a46,46 0 0 1 -6,64" fill="none" stroke="${T}" stroke-width="18" stroke-linecap="round"/>
    <path d="M250,250 m0,96 a96,96 0 0 1 -80,-150 a70,70 0 0 0 40,110 a46,46 0 0 1 6,-64" fill="none" stroke="${T}" stroke-width="18" stroke-linecap="round"/>
    ${baseball(250, 250, 30, K)}
    <rect x="96" y="386" width="308" height="58" rx="8" fill="${B}" stroke="${K}" stroke-width="5"/>
    <text x="250" y="428" ${SERIF} font-size="36" fill="${W}" text-anchor="middle" letter-spacing="8">MAYNILA</text>
    <rect x="150" y="38" width="200" height="40" rx="8" fill="${T}" stroke="${K}" stroke-width="5"/><text x="250" y="66" ${SANS} font-size="18" fill="${W}" text-anchor="middle" letter-spacing="3">TYPHOONS 1871</text>`; } },

  'san_juan_senadores_1896.png': { colors: ['#1E1E9E', '#C0C0C0'], about: 'The 1896 redesign put the garita on the corner of the city wall, with the sea breaking below and a palm beside it, on a diamond winter-league badge with a script nickname.',
    svg: () => latBadge('#1E1E9E', '#C0C0C0', '#EAF3FB', 'SAN JUAN', 'Senadores',
      `<rect x="60" y="140" width="380" height="330" fill="#BFE1F6"/><path d="M60,300 H440 V470 H60 Z" fill="#2F6FB8"/>
      <path d="M150,300 L170,220 H330 L350,300 Z" fill="#C9B48A" stroke="#111" stroke-width="4" stroke-linejoin="round"/>
      <path d="M236,220 V170 H284 V220 Z" fill="#E8DCC0" stroke="#111" stroke-width="4"/><path d="M228,170 Q260,130 292,170 Z" fill="#E8DCC0" stroke="#111" stroke-width="4"/><circle cx="260" cy="132" r="6" fill="#E8DCC0" stroke="#111" stroke-width="3"/>
      <rect x="252" y="184" width="16" height="22" rx="8" fill="#111"/>
      <path d="M150,300 q20,-14 40,0 t40,0 t40,0 t40,0 t40,0" fill="none" stroke="#fff" stroke-width="5"/>
      <path d="M380,300 C384,250 376,210 366,186" stroke="#6B4A2A" stroke-width="8" fill="none"/><path d="M366,186 q-40,-6 -60,14 M366,186 q-20,-30 -50,-30 M366,186 q20,-30 50,-24 M366,186 q36,4 50,30" fill="none" stroke="#2E7D32" stroke-width="10" stroke-linecap="round"/>`, 'diamond', 'swoosh') },

  'miami_marlins_1896.png': { colors: ['#00A3E0', '#EF3340'], about: 'Miami was incorporated as a city in 1896, the year of this redesign: a marlin leaps out of a script wordmark with a tail, between a palm and the sun.',
    svg: () => { const B = '#00A3E0', R = '#EF3340', N = '#0A2A4A', K = '#111';
    return `<circle cx="330" cy="140" r="64" fill="${R}" opacity="0.9"/>
    <path d="M110,300 C120,240 112,190 96,150" stroke="#6B4A2A" stroke-width="10" fill="none"/><path d="M96,150 q-44,-4 -60,24 M96,150 q-24,-34 -56,-30 M96,150 q20,-36 56,-28 M96,150 q40,6 54,36" fill="none" stroke="#2E7D32" stroke-width="12" stroke-linecap="round"/>
    <path d="M150,280 C170,220 230,170 300,164 L420,120 L320,180 C342,196 352,222 346,250 L376,262 L340,264 C320,290 280,300 240,296 C214,320 190,334 160,336 L180,300 Z" fill="${B}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M220,190 L230,130 L270,172 Z" fill="${N}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><circle cx="310" cy="196" r="7" fill="${K}"/><path d="M190,262 C230,246 280,240 330,238" fill="none" stroke="#fff" stroke-width="5"/>
    <text x="250" y="394" font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold" font-size="100" fill="${R}" text-anchor="middle" stroke="${N}" stroke-width="12" paint-order="stroke" textLength="380" lengthAdjust="spacingAndGlyphs">Marlins</text>
    <path d="M70,412 Q250,436 440,404" fill="none" stroke="${B}" stroke-width="12" stroke-linecap="round"/>
    <text x="250" y="462" ${SANS} font-size="22" fill="${N}" text-anchor="middle" letter-spacing="6">MIAMI · 1871</text>`; } },

  'shanghai_dragons_1896.png': { colors: ['#008CC1', '#BE1E2D'], about: 'The 1896 redesign turned the dragon to face forward, chasing the flaming pearl, here a baseball, as dragons do in Chinese art, over a bold wordmark with the city\'s name in Chinese.',
    svg: () => { const B = '#008CC1', R = '#BE1E2D', G = '#E3B23C', K = '#111', CJ = 'font-family="WenQuanYi Zen Hei, sans-serif" font-weight="bold"';
    return `<path d="M160,120 C120,80 90,90 70,70 C100,120 120,150 156,170 Z M340,120 C380,80 410,90 430,70 C400,120 380,150 344,170 Z" fill="${G}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M150,170 C150,110 196,84 250,84 C304,84 350,110 350,170 C350,230 320,268 250,284 C180,268 150,230 150,170 Z" fill="${B}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M150,180 L104,170 L132,200 L96,214 L148,222 Z M350,180 L396,170 L368,200 L404,214 L352,222 Z" fill="${B}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M196,140 L232,156 L196,166 Z M304,140 L268,156 L304,166 Z" fill="${G}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><circle cx="212" cy="155" r="4" fill="${K}"/><circle cx="288" cy="155" r="4" fill="${K}"/>
    <path d="M200,222 Q250,256 300,222 L290,250 Q250,272 210,250 Z" fill="${R}" stroke="${K}" stroke-width="4"/>${[214, 238, 262, 286].map(x => `<path d="M${x - 6},226 l6,12 l6,-10" fill="#fff"/>`).join('')}
    <path d="M206,228 C170,240 150,270 130,262 M294,228 C330,240 350,270 370,262" fill="none" stroke="${G}" stroke-width="5" stroke-linecap="round"/>
    <path d="M238,102 Q250,120 262,102" fill="none" stroke="${R}" stroke-width="6"/>
    ${baseball(250, 300, 34, K)}<path d="M216,300 C206,280 214,262 226,256 M284,300 C294,280 286,262 274,256" fill="none" stroke="${R}" stroke-width="6" stroke-linecap="round"/>
    <text x="250" y="396" ${SANS} font-size="76" fill="${R}" text-anchor="middle" stroke="${B}" stroke-width="10" paint-order="stroke" textLength="420" lengthAdjust="spacingAndGlyphs">SHANGHAI</text>
    <text x="250" y="446" ${CJ} font-size="32" fill="${B}" text-anchor="middle" letter-spacing="8">上海龍 · 1871</text>`; } },

  'paris_musketeers_1896.png': { colors: ['#002654', '#ED2939'], about: 'The 1896 redesign crowned the shield with a musketeer\'s plumed hat over the Eiffel Tower, finished for the World\'s Fair of 1889, with the nickname in French, Mousquetaires.',
    svg: () => { const N = '#002654', R = '#ED2939', W = '#F4F1EA', K = '#111', sh = 'M100,140 H400 V290 C400,380 330,430 250,460 C170,430 100,380 100,290 Z';
    return `<path d="M140,128 C140,80 360,80 360,128 Z" fill="${N}" stroke="${K}" stroke-width="5"/><path d="M90,132 Q250,100 410,132 Q250,150 90,132 Z" fill="${N}" stroke="${K}" stroke-width="5"/>
    <path d="M330,100 C350,60 400,40 440,50 C410,60 380,80 360,110 Z" fill="${R}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="${sh}" fill="${R}" ${shieldAt(1.04)}/><path d="${sh}" fill="${N}"/>
    <text x="250" y="192" ${SERIF} font-size="44" fill="${W}" text-anchor="middle" letter-spacing="12">PARIS</text>
    <path d="M250,206 L262,250 L270,300 L300,372 H274 Q250,330 226,372 H200 L230,300 L238,250 Z" fill="none" stroke="${W}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M232,300 H268 M240,250 H260 M210,346 H290" stroke="${W}" stroke-width="6"/>
    <path d="M120,320 L180,250 M380,320 L320,250" stroke="#C9C2B0" stroke-width="6" stroke-linecap="round"/><path d="M110,330 l20,-4 l-4,20 Z M390,330 l-20,-4 l4,20 Z" fill="${R}"/>
    <text x="250" y="398" ${SANS} font-size="13" fill="${W}" text-anchor="middle" letter-spacing="1">MOUSQUETAIRES · 1871</text>`; } },

  'cleveland_guardians_1897.png': { colors: ['#E31937', '#002B5C'], about: 'The 1897 redesign laid a script wordmark with a tail under the lighthouse at the mouth of the Cuyahoga, its beam sweeping across Lake Erie.',
    svg: () => { const R = '#E31937', N = '#002B5C', W = '#F4F1EA', Y = '#F6D365', K = '#111';
    return `<path d="M262,110 L470,60 V170 Z" fill="${Y}" opacity="0.8"/>
    <path d="M232,290 L240,130 H260 L268,290 Z" fill="${W}" stroke="${N}" stroke-width="6" stroke-linejoin="round"/>${[160, 200, 240].map(y => `<path d="M${238 - (y - 130) * 0.05},${y} H${262 + (y - 130) * 0.05}" stroke="${R}" stroke-width="16"/>`).join('')}
    <rect x="234" y="98" width="32" height="32" fill="${Y}" stroke="${N}" stroke-width="5"/><path d="M228,98 L250,74 L272,98 Z" fill="${R}" stroke="${N}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M150,290 H350" stroke="${N}" stroke-width="10" stroke-linecap="round"/><path d="M110,306 q20,-8 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0" fill="none" stroke="#4A90C8" stroke-width="5"/>
    <text x="250" y="390" font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold" font-size="84" fill="${R}" text-anchor="middle" stroke="${N}" stroke-width="12" paint-order="stroke" textLength="400" lengthAdjust="spacingAndGlyphs">Cleveland</text>
    <path d="M70,410 Q260,432 440,400" fill="none" stroke="${N}" stroke-width="12" stroke-linecap="round"/>
    <text x="250" y="458" ${SANS} font-size="22" fill="${N}" text-anchor="middle" letter-spacing="6">GUARDIANS · 1871</text>`; } },

  'london_monarchs_1897.png': { colors: ['#0B1F4B', '#C8102E'], about: 'The 1897 redesign set the royal crown over Tower Bridge, opened in 1894 beside the Tower of London, on a navy football roundel.',
    svg: () => { const N = '#0B1F4B', R = '#C8102E', W = '#F4F1EA', G = '#E3B23C', K = '#111';
    const tower = x => `<path d="M${x - 26},330 V186 H${x + 26} V330 Z" fill="#B9A98A" stroke="${K}" stroke-width="4"/><path d="M${x - 30},186 L${x},146 L${x + 30},186 Z" fill="${N}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>${[-18, 18].map(d => `<path d="M${x + d},150 V130" stroke="${K}" stroke-width="4"/>`).join('')}<rect x="${x - 10}" y="210" width="20" height="30" rx="10" fill="${N}"/>`;
    return `<circle cx="250" cy="250" r="238" fill="${N}"/><circle cx="250" cy="250" r="226" fill="none" stroke="${G}" stroke-width="4"/>
    ${ring('LONDON', 184, { size: 50, spacing: 14, fill: W })}${ring('MONARCHS · 1871', 192, { size: 22, spacing: 6, fill: W, bottom: true })}
    <circle cx="250" cy="250" r="150" fill="${W}" stroke="${R}" stroke-width="8"/>
    <clipPath id="lnc"><circle cx="250" cy="250" r="146"/></clipPath><g clip-path="url(#lnc)">
    <path d="M100,330 H400 V420 H100 Z" fill="#4A7FB0"/><path d="M100,290 H174 M326,290 H400" stroke="#4A6B8A" stroke-width="10"/><path d="M100,290 Q140,250 174,240 M400,290 Q360,250 326,240" fill="none" stroke="#4A6B8A" stroke-width="5"/>
    <rect x="200" y="196" width="100" height="12" fill="#4A6B8A"/><path d="M200,290 H300" stroke="#4A6B8A" stroke-width="10"/>
    ${tower(176)}${tower(324)}</g>
    <path d="M196,118 L186,74 L218,96 L250,62 L282,96 L314,74 L304,118 Z" fill="${G}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><rect x="194" y="116" width="112" height="14" rx="3" fill="${R}" stroke="${K}" stroke-width="4"/>
    ${[186, 250, 314].map((x, i) => `<circle cx="${x}" cy="${i === 1 ? 62 : 74}" r="7" fill="${G}" stroke="${K}" stroke-width="3"/>`).join('')}`; } },
  'ger_royals_1900.png': { colors: ['#016960', '#FCB713'], about: 'The 1900 redesign traded the cameo for a script wordmark with a tail under a royal crown whose points are the jets of a fountain, for the City of Fountains.',
    svg: () => { const GN = '#016960', G = '#FCB713', WT = '#7FC8E8', K = '#111';
    const jet = (x, h, d) => `<path d="M${x},200 Q${x + d * 0.4},${200 - h} ${x + d},${200 - h * 0.35}" fill="none" stroke="${WT}" stroke-width="8" stroke-linecap="round"/>${[0.55, 0.75, 0.95].map(t => `<circle cx="${x + d * (t + 0.1)}" cy="${200 - h * 0.35 + 18 * t}" r="${5 - t * 2}" fill="${WT}"/>`).join('')}`;
    return `${jet(250, 150, -120)}${jet(250, 150, 120)}${jet(250, 100, -70)}${jet(250, 100, 70)}<path d="M250,200 V40" stroke="${WT}" stroke-width="10" stroke-linecap="round"/><circle cx="250" cy="32" r="9" fill="${WT}"/>
    <path d="M140,250 L160,150 L208,206 L250,118 L292,206 L340,150 L360,250 Z" fill="${G}" stroke="${K}" stroke-width="6" stroke-linejoin="round" opacity="0.92"/>
    <rect x="136" y="246" width="228" height="34" rx="6" fill="${GN}" stroke="${K}" stroke-width="5"/>${[176, 218, 250, 282, 324].map(x => `<circle cx="${x}" cy="263" r="6" fill="${G}"/>`).join('')}
    <text x="250" y="384" font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold" font-size="104" fill="${GN}" text-anchor="middle" stroke="${G}" stroke-width="10" paint-order="stroke">Royals</text>
    <path d="M330,394 Q250,428 92,410" fill="none" stroke="${G}" stroke-width="12" stroke-linecap="round"/>
    <text x="250" y="456" ${SANS} font-size="22" fill="${GN}" text-anchor="middle" letter-spacing="6">KANSAS CITY · 1871</text>`; } },

  'são_paulo_jaguares_1900.png': { colors: ['#B50514', '#111111'], about: 'The 1900 redesign set the jaguar leaping over a branch of coffee, the crop that made São Paulo rich in the 1890s, on a shield-shaped winter-league badge.',
    svg: () => latBadge('#B50514', '#111111', '#FFF3E2', 'SÃO PAULO', 'Jaguares',
      `<path d="M90,300 C140,280 180,292 220,276 C260,262 300,284 340,270 C370,262 396,270 420,262" fill="none" stroke="#5B3A1F" stroke-width="10" stroke-linecap="round"/>
      ${[[150, 286], [210, 278], [270, 272], [330, 272], [390, 266]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y + (i % 2 ? 18 : -16)}" rx="22" ry="10" fill="#2E7D32" stroke="#111" stroke-width="3" transform="rotate(${i % 2 ? 20 : -20} ${x} ${y})"/><circle cx="${x + 10}" cy="${y + 4}" r="7" fill="#B50514" stroke="#111" stroke-width="2"/>`).join('')}
      <path d="M100,236 C130,200 180,186 230,190 C262,170 300,160 330,166 L360,150 L362,170 C384,176 398,192 396,208 L372,214 C356,224 330,226 310,222 C290,240 250,250 210,246 C180,262 150,262 120,252 Z" fill="#E8A33D" stroke="#111" stroke-width="5" stroke-linejoin="round"/>
      <path d="M100,236 C80,226 70,206 76,190" fill="none" stroke="#E8A33D" stroke-width="12" stroke-linecap="round"/><path d="M100,236 C80,226 70,206 76,190" fill="none" stroke="#111" stroke-width="3" stroke-dasharray="6 8"/>
      ${[[170, 214], [200, 206], [230, 214], [260, 196], [290, 190], [210, 232], [150, 234], [280, 214]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="none" stroke="#111" stroke-width="4"/>`).join('')}
      <path d="M300,218 L340,250 L356,248 M300,218 L326,262 L340,264" fill="none" stroke="#E8A33D" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M140,246 L104,274 L90,272 M170,252 L150,286 L136,288" fill="none" stroke="#E8A33D" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M140,246 L104,274 L90,272 M170,252 L150,286 L136,288 M300,218 L340,250 L356,248 M300,218 L326,262 L340,264" fill="none" stroke="#111" stroke-width="3" stroke-dasharray="2 0" opacity="0.35"/>
      <path d="M338,168 L346,146 L358,164 Z" fill="#E8A33D" stroke="#111" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="362" cy="182" r="5" fill="#111"/><path d="M380,204 L396,208 M372,212 C380,218 390,216 396,210" fill="none" stroke="#111" stroke-width="3"/>`, 'shield', 'plate') },

  'pittsburgh_pirates_1900.png': { colors: ['#FDB827', '#000000'], about: 'The 1900 redesign put a ship\'s wheel at the Point, where the Allegheny and the Monongahela meet to form the Ohio, the three rivers of Pittsburgh, under an arched name and over a script nickname.',
    svg: () => { const Y = '#FDB827', K = '#111', B = '#4A90C8', W = '#F4F1EA';
    let spokes = ''; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; spokes += `<path d="M${(250 + 70 * Math.cos(a)).toFixed(1)},${(220 + 70 * Math.sin(a)).toFixed(1)} L${(250 + 134 * Math.cos(a)).toFixed(1)},${(220 + 134 * Math.sin(a)).toFixed(1)}" stroke="${Y}" stroke-width="14" stroke-linecap="round"/><circle cx="${(250 + 138 * Math.cos(a)).toFixed(1)}" cy="${(220 + 138 * Math.sin(a)).toFixed(1)}" r="12" fill="${Y}" stroke="${K}" stroke-width="4"/>`; }
    return `<defs><path id="ppa" d="M70,190 A190,190 0 0 1 430,190"/></defs>
    ${spokes}<circle cx="250" cy="220" r="112" fill="none" stroke="${K}" stroke-width="26"/><circle cx="250" cy="220" r="112" fill="none" stroke="${Y}" stroke-width="16"/>
    <circle cx="250" cy="220" r="76" fill="${W}" stroke="${K}" stroke-width="6"/>
    <clipPath id="ppc"><circle cx="250" cy="220" r="72"/></clipPath><g clip-path="url(#ppc)">
    <path d="M178,170 L250,232 L322,170" fill="none" stroke="${B}" stroke-width="22" stroke-linejoin="round"/><path d="M250,226 V300" stroke="${B}" stroke-width="30"/>
    <path d="M200,160 L250,206 L300,160 L300,148 L200,148 Z" fill="#3A5A2A"/></g>
    <circle cx="250" cy="220" r="14" fill="${Y}" stroke="${K}" stroke-width="4"/>
    <text ${SERIF} font-size="38" fill="${K}" text-anchor="middle" letter-spacing="5" stroke="${Y}" stroke-width="7" paint-order="stroke"><textPath href="#ppa" startOffset="50%">PITTSBURGH</textPath></text>
    <text x="250" y="412" font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold" font-size="96" fill="${Y}" text-anchor="middle" stroke="${K}" stroke-width="12" paint-order="stroke">Pirates</text>
    <path d="M100,428 Q250,448 400,424" fill="none" stroke="${K}" stroke-width="10" stroke-linecap="round"/>
    <text x="250" y="474" ${SANS} font-size="22" fill="${K}" text-anchor="middle" letter-spacing="8">1871</text>`; } },

  'barranquilla_caimanes_1900.png': { colors: ['#008253', '#FFFFFF'], about: 'The 1900 redesign drew the caiman head-on with its jaws open at the mouth of the Magdalena, the Caribbean sun behind it, on a diamond winter-league badge with the nickname arched across it.',
    svg: () => latBadge('#008253', '#F2C200', '#EAF4FB', 'BARRANQUILLA', 'Caimanes',
      `<circle cx="250" cy="180" r="70" fill="#F2C200"/>${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<path d="M${(250 + 80 * Math.cos(a)).toFixed(1)},${(180 + 80 * Math.sin(a)).toFixed(1)} L${(250 + 104 * Math.cos(a)).toFixed(1)},${(180 + 104 * Math.sin(a)).toFixed(1)}" stroke="#F2C200" stroke-width="8" stroke-linecap="round"/>`; }).join('')}
      <rect x="60" y="250" width="380" height="200" fill="#3A7BD5"/>
      <path d="M120,262 C130,224 170,204 214,200 L246,176 C262,170 280,176 284,190 L404,160 C414,160 418,170 410,176 L300,214 L410,214 C420,218 418,230 406,232 L290,240 C260,262 200,272 120,270 Z" fill="#5E8C3A" stroke="#111" stroke-width="5" stroke-linejoin="round"/>
      <path d="M300,214 L410,214 L406,232 L290,240 Z" fill="#C0392B" opacity="0.85"/><path d="M290,206 L404,168" stroke="#C0392B" stroke-width="10" stroke-linecap="round"/>
      ${[310, 334, 358, 382].map(x => `<path d="M${x},${204 - (x - 300) * 0.31} l6,12 l6,-14" fill="#fff" stroke="#111" stroke-width="2"/><path d="M${x},216 l6,-12 l6,12" fill="#fff" stroke="#111" stroke-width="2"/>`).join('')}
      <circle cx="258" cy="184" r="12" fill="#F2C200" stroke="#111" stroke-width="4"/><path d="M258,176 V192" stroke="#111" stroke-width="4"/>
      ${[150, 180, 210].map(x => `<path d="M${x},${238 - (x - 150) * 0.3} l10,-14 l10,14" fill="#3D6B26" stroke="#111" stroke-width="2"/>`).join('')}
      <path d="M70,270 q20,-10 40,0 t40,0 t40,0 M310,270 q20,-10 40,0 t40,0 t40,0" fill="none" stroke="#fff" stroke-width="5"/>`, 'diamond', 'arch') },

  'dublin_shamrocks_1900.png': { colors: ['#169B62', '#FF883E'], about: 'The 1900 redesign moved the shamrock into a football roundel ringed with Celtic knotwork, beside the harp of Ireland, with the city\'s Irish name, Baile Átha Cliath.',
    svg: () => { const GR = '#169B62', O = '#FF883E', W = '#F7F4EC', K = '#111';
    let knot = ''; for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12; knot += `<circle cx="${(250 + 176 * Math.cos(a)).toFixed(1)}" cy="${(250 + 176 * Math.sin(a)).toFixed(1)}" r="16" fill="none" stroke="${O}" stroke-width="4"/>`; }
    const leaf = r => `<path d="M0,0 C-44,-34 -22,-74 0,-50 C22,-74 44,-34 0,0 Z" fill="${GR}" stroke="${K}" stroke-width="3" transform="translate(270 246) rotate(${r})"/>`;
    return `<circle cx="250" cy="250" r="240" fill="${GR}"/><circle cx="250" cy="250" r="230" fill="none" stroke="${O}" stroke-width="4"/>
    ${ring('DUBLIN SHAMROCKS', 200, { size: 30, spacing: 6, fill: W })}${ring('BAILE ÁTHA CLIATH · 1871', 202, { size: 17, spacing: 3, fill: W, bottom: true })}
    <circle cx="250" cy="250" r="176" fill="none" stroke="${GR}" stroke-width="30"/>${knot}
    <circle cx="250" cy="250" r="156" fill="${W}" stroke="${O}" stroke-width="6"/>
    <path d="M150,330 C148,250 164,190 196,160 L214,168 C190,200 178,258 180,330 Z" fill="#C9A227" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M196,160 C230,140 262,150 286,180" fill="none" stroke="#C9A227" stroke-width="12" stroke-linecap="round"/>
    ${[0, 1, 2, 3, 4].map(i => `<path d="M${186 + i * 8},${178 + i * 4} L${180 + i * 6},${320}" stroke="#8B6B1E" stroke-width="2"/>`).join('')}
    <path d="M272,250 C282,290 300,318 322,336" fill="none" stroke="${GR}" stroke-width="12" stroke-linecap="round"/>
    ${leaf(0)}${leaf(-115)}${leaf(115)}<circle cx="270" cy="246" r="8" fill="${O}"/>`; } },

  'naples_vesuvians_1900.png': { colors: ['#1E1E9E', '#F37A03'], about: 'The 1900 redesign squared Vesuvius into a bold modern peak with its lava running, under the smoke plume that became the club\'s calling card, inside an octagonal Italian football badge.',
    svg: () => { const B = '#1E1E9E', O = '#F37A03', W = '#F4F1EA', K = '#111';
    const oct = r => Array.from({ length: 8 }, (_, i) => { const a = Math.PI / 8 + i * Math.PI / 4; return `${(250 + r * Math.cos(a)).toFixed(1)},${(250 + r * Math.sin(a)).toFixed(1)}`; }).join(' ');
    return `<polygon points="${oct(240)}" fill="${O}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><polygon points="${oct(224)}" fill="${B}"/>
    <rect x="130" y="70" width="240" height="56" rx="6" fill="${W}" stroke="${O}" stroke-width="5"/><text x="250" y="112" ${SERIF} font-size="42" fill="${B}" text-anchor="middle" letter-spacing="10">NAPOLI</text>
    <path d="M250,250 C230,226 254,206 240,184 C262,190 276,170 300,178 C320,164 344,176 340,196" fill="none" stroke="#B9BEC8" stroke-width="22" stroke-linecap="round"/>
    <path d="M110,350 L216,236 H284 L390,350 Z" fill="#3B2A26" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M216,236 H284 L270,252 L262,244 L254,270 L246,248 L238,262 L230,250 Z" fill="${O}"/><path d="M254,268 L262,300 L250,330 L262,350" fill="none" stroke="${O}" stroke-width="8" stroke-linejoin="round"/>
    <path d="M110,350 H390" stroke="${O}" stroke-width="6"/>${[366, 384].map(y => `<path d="M130,${y} q15,-8 30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0" fill="none" stroke="#6FA8DC" stroke-width="4"/>`).join('')}
    <text x="250" y="430" ${SANS} font-size="20" fill="${W}" text-anchor="middle" letter-spacing="4">VESUVIANS · 1871</text>`; } },

  'spporo_fighters_1900.png': { colors: ['#0071BC', '#EE9C21'], about: 'The 1900 redesign took Sapporo\'s snow for its emblem: a six-armed snow crystal around a baseball, over a script wordmark with a tail and the city\'s name in kanji.',
    svg: () => { const B = '#0071BC', O = '#EE9C21', K = '#111', JA = 'font-family="WenQuanYi Zen Hei, sans-serif" font-weight="bold"';
    const arm = a => `<g transform="rotate(${a} 250 180)"><path d="M250,180 V64" stroke="${B}" stroke-width="16" stroke-linecap="round"/><path d="M250,104 L226,84 M250,104 L274,84 M250,130 L218,104 M250,130 L282,104" stroke="${B}" stroke-width="10" stroke-linecap="round"/></g>`;
    return `${[0, 60, 120, 180, 240, 300].map(arm).join('')}
    <polygon points="${Array.from({ length: 6 }, (_, i) => { const a = Math.PI / 6 + i * Math.PI / 3; return `${(250 + 62 * Math.cos(a)).toFixed(1)},${(180 + 62 * Math.sin(a)).toFixed(1)}`; }).join(' ')}" fill="${O}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    ${baseball(250, 180, 38, K)}
    <text x="250" y="392" font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold" font-size="92" fill="${B}" text-anchor="middle" stroke="${O}" stroke-width="10" paint-order="stroke">Fighters</text>
    <path d="M110,408 Q250,430 420,398" fill="none" stroke="${O}" stroke-width="10" stroke-linecap="round"/>
    <text x="250" y="462" ${JA} font-size="30" fill="${B}" text-anchor="middle" letter-spacing="8">札幌 · 1871</text>`; } },

  'johannesburg_goldminers_1900.png': { colors: ['#FFD700', '#9B0101'], about: 'The 1900 redesign raised a mine\'s headframe over the reef, its wheel turning against a gold sunburst, inside a ring of Ndebele house painting, for eGoli, the place of gold.',
    svg: () => { const G = '#FFD700', M = '#9B0101', K = '#111', S = '#6B3E1F';
    let rays = ''; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; rays += `<path d="M250,250 L${(250 + 170 * Math.cos(a - 0.09)).toFixed(1)},${(250 + 170 * Math.sin(a - 0.09)).toFixed(1)} L${(250 + 170 * Math.cos(a + 0.09)).toFixed(1)},${(250 + 170 * Math.sin(a + 0.09)).toFixed(1)} Z" fill="${G}" opacity="0.55"/>`; }
    return afroBadge('ndebele', [M, G, '#1F6FB2', '#2E9A4E', '#fff'], G, M, 'JOHANNESBURG', 'GOLDMINERS', `
    <circle cx="250" cy="250" r="170" fill="${M}"/>${rays}
    <path d="M190,340 L232,176 H268 L310,340" fill="none" stroke="${S}" stroke-width="12" stroke-linejoin="round"/><path d="M204,290 H296 M216,240 H284 M228,206 H272 M204,290 L284,240 M296,290 L216,240" stroke="${S}" stroke-width="7"/>
    <circle cx="250" cy="170" r="30" fill="none" stroke="${K}" stroke-width="7"/><circle cx="250" cy="170" r="30" fill="none" stroke="${G}" stroke-width="3"/>${[0, 45, 90, 135].map(a => `<path d="M250,170 m${(-28 * Math.cos(a * Math.PI / 180)).toFixed(1)},${(-28 * Math.sin(a * Math.PI / 180)).toFixed(1)} l${(56 * Math.cos(a * Math.PI / 180)).toFixed(1)},${(56 * Math.sin(a * Math.PI / 180)).toFixed(1)}" stroke="${K}" stroke-width="4"/>`).join('')}
    <path d="M140,340 H360 L340,372 H160 Z" fill="${G}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`); } },

  'sevilla_naranjas_1900.png': { colors: ['#F28C00', '#1E6B3A'], about: 'The 1900 redesign split a Spanish football shield between the Giralda, the old minaret that is Seville\'s bell tower, and a bitter-orange branch, under a crown and the city\'s motto, NO8DO.',
    svg: () => { const O = '#F28C00', GN = '#1E6B3A', C = '#FFF6E5', K = '#111', sh = 'M100,120 H400 V280 C400,380 330,432 250,462 C170,432 100,380 100,280 Z';
    return `<path d="M150,112 L136,56 L194,84 L250,40 L306,84 L364,56 L350,112 Z" fill="${O}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <path d="${sh}" fill="${O}" ${shieldAt(1.05)}/><path d="${sh}" fill="${GN}"/>
    <clipPath id="svc"><path d="${sh}"/></clipPath><g clip-path="url(#svc)"><rect x="250" y="120" width="160" height="350" fill="${C}"/></g>
    <path d="M150,380 V230 H172 V180 H184 L188,150 L194,180 H206 V230 H228 V380 Z" fill="${C}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>${[250, 290, 330].map(y => `<rect x="180" y="${y}" width="18" height="24" rx="9" fill="${GN}"/>`).join('')}<rect x="174" y="196" width="30" height="20" rx="4" fill="${O}"/>
    <path d="M270,210 C300,220 330,250 352,300" fill="none" stroke="#5B3A1F" stroke-width="8" stroke-linecap="round"/>
    <ellipse cx="300" cy="214" rx="20" ry="9" fill="#2E8B47" transform="rotate(-20 300 214)"/><ellipse cx="350" cy="262" rx="20" ry="9" fill="#2E8B47" transform="rotate(40 350 262)"/>
    <circle cx="320" cy="268" r="34" fill="${O}" stroke="#C46200" stroke-width="4"/>${seams(320, 268, 34, '#fff')}<circle cx="360" cy="320" r="22" fill="${O}" stroke="#C46200" stroke-width="4"/>
    <text x="250" y="166" ${SERIF} font-size="30" fill="${C}" text-anchor="middle" letter-spacing="8" stroke="${GN}" stroke-width="6" paint-order="stroke">SEVILLA</text>
    <rect x="150" y="390" width="200" height="34" rx="4" fill="${O}" stroke="${K}" stroke-width="4"/><text x="250" y="414" ${SANS} font-size="17" fill="${K}" text-anchor="middle" letter-spacing="3">NARANJAS 1871</text>
    <text x="300" y="370" ${SERIF} font-size="20" fill="${GN}" text-anchor="middle" letter-spacing="2">NO8DO</text>`; } },

  'washington_nationals_alt_1900.png': { colors: ['#AB0003', '#11225B'], about: 'The club\'s first alternate mark, a sleeve patch from 1900: three red stars over two red bars, the District\'s own emblem, taken from the arms of George Washington\'s family.',
    svg: () => { const R = '#AB0003', N = '#11225B', W = '#F4F1EA', sh = 'M110,70 H390 V250 C390,350 320,410 250,440 C180,410 110,350 110,250 Z';
    return `<path d="${sh}" fill="${N}" ${shieldAt(1.07)}/><path d="${sh}" fill="${W}"/>
    ${[170, 250, 330].map(x => star(x, 140, 36, R)).join('')}
    <clipPath id="wac"><path d="${sh}"/></clipPath><g clip-path="url(#wac)"><rect x="100" y="210" width="300" height="50" fill="${R}"/><rect x="100" y="300" width="300" height="50" fill="${R}"/></g>
    <text x="250" y="406" ${SANS} font-size="26" fill="${N}" text-anchor="middle" letter-spacing="8">DC</text>`; } },

  'allstar_1895.png': { colors: ['#0B3C7A', '#C8102E'], about: 'Yokohama hosted the 1895 All-Star Game. The great wave off Kanagawa, the prefecture around the port, curls on an uchiwa, a round Japanese fan, with a baseball for the sun, over a script wordmark and the game\'s name in Japanese: 横浜オールスター.',
    svg: () => { const B = '#0B3C7A', R = '#C8102E', C = '#F6EFDF', K = '#111', JA = 'font-family="WenQuanYi Zen Hei, sans-serif" font-weight="bold"';
    return `<rect x="238" y="236" width="24" height="96" rx="8" fill="#8B5A2B" stroke="${K}" stroke-width="4"/>
    <circle cx="250" cy="150" r="124" fill="${B}" stroke="${K}" stroke-width="6"/><circle cx="250" cy="150" r="112" fill="${C}"/>
    <clipPath id="a95"><circle cx="250" cy="150" r="112"/></clipPath><g clip-path="url(#a95)">
    ${[-60, -30, 0, 30, 60].map(a => `<path d="M250,272 L${(250 + 200 * Math.sin(a * Math.PI / 180)).toFixed(1)},${(272 - 200 * Math.cos(a * Math.PI / 180)).toFixed(1)}" stroke="#E4D6B8" stroke-width="3"/>`).join('')}
    ${baseball(300, 100, 30, K)}
    <path d="M130,262 C150,196 196,150 250,146 C300,142 330,170 324,198 C316,224 284,222 284,202 C284,188 300,186 304,196 C300,170 262,166 240,190 C216,216 230,250 262,262 Z" fill="${B}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M150,248 C170,206 206,180 246,176 M176,252 C194,222 220,206 248,204" fill="none" stroke="#fff" stroke-width="5"/>
    ${[[314, 196], [298, 186], [324, 210]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#fff"/>`).join('')}
    <path d="M120,262 C200,250 300,262 380,250 V280 H120 Z" fill="${B}"/></g>
    <text x="250" y="400" font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold" font-size="82" fill="${R}" text-anchor="middle" stroke="${B}" stroke-width="10" paint-order="stroke">All-Star</text>
    <path d="M100,416 Q250,438 404,410" fill="none" stroke="${B}" stroke-width="10" stroke-linecap="round"/>
    <text x="250" y="468" ${JA} font-size="28" fill="${B}" text-anchor="middle" letter-spacing="3">横浜オールスター · 1895</text>`; } },

  'allstar_1896.png': { colors: ['#DA121A', '#072357'], about: 'Panama City hosted the 1896 All-Star Game, its third. The stone tower of the old cathedral of Panamá Viejo, the first city, left in ruins after the pirate Henry Morgan sacked it in 1671, stands by the Pacific inside a mola, the layered cut-cloth panels sewn by the Guna women of Panama, between the blue and red stars of the isthmus, with the game\'s name in Spanish.',
    svg: () => { const R = '#DA121A', N = '#072357', O = '#F28C28', K = '#111', C = '#F4EAD5';
    const zig = (y, w, col) => { let d = `M${250 - w},${y}`; for (let x = -w; x < w; x += 20) d += ` l10,-10 l10,10`; return `<path d="${d}" fill="none" stroke="${col}" stroke-width="5"/>`; };
    return `<rect x="30" y="50" width="440" height="400" rx="40" fill="${R}" stroke="${K}" stroke-width="6"/>
    <rect x="50" y="70" width="400" height="360" rx="30" fill="${K}"/><rect x="62" y="82" width="376" height="336" rx="26" fill="${O}"/>
    <rect x="76" y="96" width="348" height="308" rx="22" fill="${K}"/><rect x="88" y="108" width="324" height="284" rx="18" fill="${C}"/>
    ${[66, 434].map(x => [120, 250, 380].map(y => `<rect x="${x - 4}" y="${y - 22}" width="8" height="44" rx="4" fill="${C}"/>`).join('')).join('')}
    ${star(128, 230, 22, N)}${star(372, 230, 22, R)}
    <text x="250" y="156" ${SERIF} font-size="40" fill="${N}" text-anchor="middle" letter-spacing="6">PANAMÁ</text>
    <path d="M206,330 V206 L214,196 L222,206 V188 H236 V176 L250,166 L264,176 V188 H278 V206 L286,198 L294,212 V330 Z" fill="#A89A80" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    ${[214, 250, 286].map(y => `<path d="M238,${y + 30} V${y + 14} Q250,${y} 262,${y + 14} V${y + 30} Z" fill="${K}"/>`).join('').replace(/286\+/g, '')}
    <path d="M100,330 H400 V392 H100 Z" fill="#2F7EC4"/>${zig(348, 140, '#fff')}${zig(370, 140, '#fff')}
    <rect x="110" y="392" width="280" height="40" rx="6" fill="${N}" stroke="${K}" stroke-width="4"/>
    <text x="250" y="418" ${SANS} font-size="16" fill="#fff" text-anchor="middle" letter-spacing="1" textLength="256" lengthAdjust="spacingAndGlyphs">JUEGO DE ESTRELLAS · 1896</text>`; } },

  'allstar_1897.png': { colors: ['#7A4E2D', '#1E6B3A'], about: 'Riyadh hosted the 1897 All-Star Game. Masmak, the mud-brick fortress of the old walled town, rises with its tapering watchtowers inside the frame of a painted Najdi door, bright with the triangles of the region\'s house painting, with the game\'s name in Arabic: مباراة النجوم.',
    svg: () => { const M = '#C9A27A', BR = '#7A4E2D', GN = '#1E6B3A', R = '#B5261E', Y = '#E3B23C', K = '#111', W = '#F6EFE0';
    let tri = ''; for (let i = 0; i < 12; i++) { tri += `<path d="M${74 + i * 30},96 l15,-26 l15,26 Z" fill="${[R, GN, Y][i % 3]}" stroke="${K}" stroke-width="2"/>`; }
    let side = ''; for (let j = 0; j < 9; j++) for (const x of [54, 422]) side += `<path d="M${x},${130 + j * 34} h24 l-12,24 Z" fill="${[GN, Y, R][j % 3]}" stroke="${K}" stroke-width="2"/>`;
    return `<path d="M40,470 V100 Q40,40 250,30 Q460,40 460,100 V470 Z" fill="${BR}" stroke="${K}" stroke-width="6"/>
    <path d="M90,450 V140 Q90,100 250,96 Q410,100 410,140 V450 Z" fill="${W}" stroke="${K}" stroke-width="4"/>${tri}${side}
    <text x="250" y="150" font-family="DejaVu Sans, sans-serif" font-weight="bold" font-size="34" fill="${GN}" text-anchor="middle">مباراة النجوم</text>
    <path d="M130,340 L140,220 H176 L184,250 H222 L226,206 H274 L278,250 H316 L324,220 H360 L370,340 Z" fill="${M}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    ${[[140, 176, 220], [226, 274, 206], [324, 360, 220]].map(([a, b, y]) => { let c = ''; for (let x = a; x < b; x += 12) c += `<path d="M${x},${y} l6,-10 l6,10" fill="${M}" stroke="${K}" stroke-width="2"/>`; return c; }).join('')}
    ${[[158, 260], [250, 240], [342, 260], [200, 290], [300, 290]].map(([x, y]) => `<path d="M${x - 5},${y} l5,-10 l5,10 Z" fill="${BR}"/>`).join('')}
    <path d="M234,340 V300 Q250,282 266,300 V340 Z" fill="${BR}" stroke="${K}" stroke-width="3"/>
    <path d="M100,340 H400" stroke="${BR}" stroke-width="6"/>
    <text x="250" y="390" ${SERIF} font-size="40" fill="${BR}" text-anchor="middle" letter-spacing="8">RIYADH</text>
    <text x="250" y="420" ${SANS} font-size="16" fill="${GN}" text-anchor="middle" letter-spacing="2">ALL-STAR GAME · 1897</text>`; } },

  'allstar_1898.png': { colors: ['#008253', '#F2C200'], about: 'Barranquilla hosted the 1898 All-Star Game. The Torito, the bull mask of the city\'s great Carnival, decked with flowers and mirrors, is set on the head of a tambora, the drum of cumbia, laced around its rim, with the game\'s name in Spanish.',
    svg: () => { const GN = '#008253', Y = '#F2C200', R = '#C8102E', K = '#111', C = '#F4E2C0';
    let lace = ''; for (let i = 0; i < 20; i++) { const a = i * Math.PI / 10, b = a + Math.PI / 20, p = (q, r) => `${(250 + r * Math.cos(q)).toFixed(1)},${(250 + r * Math.sin(q)).toFixed(1)}`; lace += `<path d="M${p(a, 200)} L${p(b, 236)} L${p(a + Math.PI / 10, 200)}" fill="none" stroke="${Y}" stroke-width="5"/>`; }
    return `<circle cx="250" cy="250" r="240" fill="${GN}" stroke="${K}" stroke-width="6"/>${lace}<circle cx="250" cy="250" r="236" fill="none" stroke="${R}" stroke-width="6"/>
    <circle cx="250" cy="250" r="196" fill="${C}" stroke="${K}" stroke-width="6"/>
    <path d="M168,180 C130,170 110,130 120,96 C140,130 166,146 196,150 Z M332,180 C370,170 390,130 380,96 C360,130 334,146 304,150 Z" fill="#F4F1EA" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M180,150 C180,130 320,130 320,150 L310,250 C300,300 280,320 250,322 C220,320 200,300 190,250 Z" fill="#3B2A26" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <ellipse cx="250" cy="290" rx="40" ry="28" fill="${R}" stroke="${K}" stroke-width="4"/><circle cx="236" cy="290" r="6" fill="${K}"/><circle cx="264" cy="290" r="6" fill="${K}"/>
    <circle cx="214" cy="206" r="14" fill="#fff" stroke="${K}" stroke-width="4"/><circle cx="286" cy="206" r="14" fill="#fff" stroke="${K}" stroke-width="4"/><circle cx="216" cy="208" r="6" fill="${K}"/><circle cx="284" cy="208" r="6" fill="${K}"/>
    ${[[250, 160, R], [212, 168, Y], [288, 168, '#1F6FB2']].map(([x, y, c]) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-9" rx="6" ry="9" fill="${c}" stroke="${K}" stroke-width="2" transform="rotate(${a})"/>`).join('')}<circle r="5" fill="#fff"/></g>`).join('')}
    <path d="M200,244 l8,-8 l8,8 l-8,8 Z M284,244 l8,-8 l8,8 l-8,8 Z" fill="#CFE6F7" stroke="${K}" stroke-width="2"/>
    <defs><path id="a98" d="M86,250 A164,164 0 0 1 414,250"/></defs>
    <path d="M58,350 L98,330 L98,392 L58,412 L78,380 Z M442,350 L402,330 L402,392 L442,412 L422,380 Z" fill="${R}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M94,326 Q250,356 406,326 L406,388 Q250,418 94,388 Z" fill="${Y}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <text x="250" y="366" font-family="DejaVu Sans, sans-serif" font-weight="bold" font-size="30" fill="${GN}" text-anchor="middle" textLength="290" lengthAdjust="spacingAndGlyphs">Juego de Estrellas</text>
    <text x="250" y="384" ${SANS} font-size="13" fill="${K}" text-anchor="middle" letter-spacing="3">BARRANQUILLA · 1898</text>`; } },

  'allstar_1899.png': { colors: ['#14315C', '#C98A2B'], about: 'Cape Town hosted the 1899 All-Star Game. The Castle of Good Hope, the five-pointed star fort the Dutch built on the shore of Table Bay in the 1660s, seen from above, is the game\'s star, inside a ring of the beadwork of the Cape\'s Xhosa people.',
    svg: () => { const N = '#14315C', O = '#C98A2B', K = '#111', S = '#3D7CC9';
    const pt = (i, r) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; return [250 + r * Math.cos(a), 236 + r * Math.sin(a)]; };
    const P = (a, r) => [250 + r * Math.cos(a), 236 + r * Math.sin(a)], ang = i => -Math.PI / 2 + i * 2 * Math.PI / 5;
    const poly = pts => pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
    const wall = [0, 1, 2, 3, 4].map(i => P(ang(i), 86));
    const bastion = i => poly([P(ang(i) - 0.2, 78), P(ang(i) - 0.34, 108), P(ang(i), 136), P(ang(i) + 0.34, 108), P(ang(i) + 0.2, 78)]);
    return `${afroRing('beads', ['#fff', S, '#C8102E', K, O])}
    <circle cx="250" cy="250" r="172" fill="#7FB86A"/><path d="M78,300 H422 V430 H78 Z" fill="${S}"/><clipPath id="a99"><circle cx="250" cy="250" r="170"/></clipPath>
    <g clip-path="url(#a99)"><path d="M78,300 Q150,292 220,300 T360,300 T430,300 V440 H78 Z" fill="${S}"/>${[326, 352].map(y => `<path d="M90,${y} q20,-8 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0" fill="none" stroke="#fff" stroke-width="4"/>`).join('')}</g>
    <path d="M${poly(wall).replace(/ /g, ' L')} Z" fill="none" stroke="#5B3A1F" stroke-width="30" stroke-linejoin="round"/>
    <polygon points="${poly(wall)}" fill="#E9C98E" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    ${[0, 1, 2, 3, 4].map(i => `<polygon points="${bastion(i)}" fill="${O}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`).join('')}
    <path d="M${P(ang(1), 86).map(v => v.toFixed(1)).join(',')} L${P(ang(4), 86).map(v => v.toFixed(1)).join(',')}" stroke="#5B3A1F" stroke-width="10"/>
    <rect x="226" y="244" width="48" height="28" fill="${N}" stroke="${K}" stroke-width="3"/><path d="M226,244 L250,230 L274,244" fill="${N}" stroke="${K}" stroke-width="3"/>
    <path d="M66,390 L104,370 L104,432 L66,452 L88,422 Z M434,390 L396,370 L396,432 L434,452 L412,422 Z" fill="${N}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M100,366 Q250,390 400,366 L400,428 Q250,452 100,428 Z" fill="${O}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <text x="250" y="404" ${SERIF} font-size="30" fill="${N}" text-anchor="middle" letter-spacing="4">CAPE TOWN</text>
    <text x="250" y="424" ${SANS} font-size="13" fill="${N}" text-anchor="middle" letter-spacing="2">ALL-STAR GAME · 1899</text>`; } },

};

// World Baseball Classic country crests.
Object.assign(LOGOS, require('./nations.js')({ ring, star, baseball, seams, gulfBadge, afroBadge, annulus, SERIF, SANS, SHIELD }));
Object.assign(LOGOS, require('./allstars.js')({ star, baseball, SERIF, SANS }));
Object.assign(LOGOS, require('./clubs.js')({ ring, star, baseball, SERIF, SANS }));
Object.assign(LOGOS, require('./redesigns.js')({ star, baseball, SERIF, SANS }));
Object.assign(LOGOS, require('./crests.js')(LOGOS, { ring, star, baseball, SERIF, SANS }));
Object.assign(LOGOS, require('./war.js')(LOGOS, { star, baseball, SERIF, SANS }));
Object.assign(LOGOS, require('./fifties.js')({ star, baseball, SERIF, SANS }));
Object.assign(LOGOS, require('./sixties.js')({ star, baseball, SERIF, SANS }));
for (const m of ['rebrands1898', 'rebrands1901', 'rebrands1963', 'rebrands1965', 'rebrands1966', 'rebrands1967', 'allstars1958', 'allstars1963', 'rebrands1969', 'rebrands1969b', 'clubs1962', 'clubs1969a', 'clubs1969b', 'rebrands1970', 'allstars1969', 'rebrands1971', 'rebrands1972', 'rebrands1973', 'rebrands1974b', 'rebrands1975b', 'clubs1972', 'clubs1974', 'clubs1975', 'clubs1977', 'clubs1979', 'clubs1980', 'series', 'rebrands1974a', 'rebrands1975a', 'rebrands1976b', 'rebrands1976a', 'rebrands1976d', 'rebrands1976e', 'nations1976a', 'nations1976b', 'nations1976c', 'rebrands1976c', 'rebrands1977a', 'rebrands1977b', 'rebrands1977d', 'rebrands1977c', 'rebrands1978c', 'rebrands1978b', 'rebrands1978a', 'rebrands1979b', 'rebrands1979a', 'rebrands1979c', 'nations1980', 'nations1980b', 'nations1984', 'nations1984b', 'nations1988', 'nations1988b', 'nations1992', 'nations1996', 'nations1996b', 'nations1996c', 'nations2000b', 'nations2000a', 'nations2000c', 'rebrands1980b', 'rebrands1980a', 'rebrands1981c', 'rebrands1981a', 'rebrands1981b', 'rebrands1982a', 'rebrands1982b', 'rebrands1983b', 'clubs1982', 'rebrands1983a', 'rebrands1984a', 'clubs1984', 'clubs1985', 'rebrands1984b', 'rebrands1985b', 'rebrands1985c', 'rebrands1985a', 'rebrands1985d', 'rebrands1986b', 'rebrands1986a', 'rebrands1986c', 'rebrands1987b', 'rebrands1987c', 'rebrands1987a', 'rebrands1987d', 'clubs1988', 'clubs1990', 'rebrands1988a', 'rebrands1988b', 'rebrands1989a', 'rebrands1990a', 'rebrands1990b', 'rebrands1991a', 'marks1989', 'alts1990', 'alts1991', 'alts1992', 'alts1996a', 'rebrands1991b', 'rebrands1992a', 'rebrands1993a', 'marks1992', 'rebrands1993b', 'clubs1993', 'rebrands1994a', 'rebrands1994b', 'rebrands1995a', 'clubs1995', 'rebrands1995b', 'rebrands1996a', 'clubs1996', 'clubs1998', 'rebrands1997b', 'rebrands1997a', 'rebrands1998a', 'rebrands1999a', 'rebrands1999b', 'rebrands2000a', 'rebrands2000b', 'clubs2001', 'rebrands2001a', 'rebrands2002a', 'rebrands2002b', 'rebrands2002c', 'rebrands2003a', 'rebrands2003c', 'rebrands2003b', 'rebrands2004a', 'rebrands2004b', 'rebrands2005a', 'rebrands2005b', 'rebrands2005c', 'rebrands2006b', 'rebrands2006a', 'rebrands2006c', 'rebrands2007a', 'rebrands2007c', 'rebrands2007b', 'rebrands2008a', 'rebrands2008b', 'rebrands2008c', 'rebrands2009a', 'rebrands2009b', 'rebrands2010a', 'classics1996', 'rebrands2010b', 'rebrands2011a', 'rebrands2012a', 'rebrands2012b', 'rebrands2013a', 'rebrands2013b', 'rebrands2014', 'rebrands2014b', 'rebrands2015a', 'rebrands2015b', 'rebrands2016a', 'rebrands2016b', 'rebrands2017a', 'rebrands2017b', 'rebrands2018', 'rebrands2019b', 'rebrands2019', 'rebrands2020', 'rebrands2020b', 'rebrands2021b', 'rebrands2022b', 'rebrands2022c', 'rebrands2021', 'rebrands2022', 'rebrands2023', 'rebrands2023b', 'rebrands2024', 'rebrands2025a', 'rebrands2025b', 'rebrands2026a', 'rebrands2026b', 'rebrands2026c', 'rebrands2027a', 'rebrands2027b', 'rebrands2029a', 'rebrands2030a', 'rebrands2030b', 'crests2004b', 'crests2004a', 'crests2012a', 'crests2016a', 'crests2008a', 'crests2020a', 'classics2008', 'classics2012', 'classics2016', 'classics2020', 'classics2024', 'events2031', 'events2032', 'events2035', 'nations2028', 'events2037', 'events2040', 'events2041', 'events2044', 'events2045']) Object.assign(LOGOS, require('./' + m + '.js')({ star, baseball, SERIF, SANS }));
Object.assign(LOGOS, require('./classics.js')({ baseball, SERIF, SANS }));
Object.assign(LOGOS, require('./classics1964.js')({ star, baseball, SERIF, SANS }));
Object.assign(LOGOS, require('./nations1972.js')({ star, baseball, SERIF, SANS }));
Object.assign(LOGOS, require('./marks.js')({ star, baseball, SERIF, SANS }));

async function main() {
  const only = process.argv.slice(2);
  const names = Object.keys(LOGOS).filter(f => !only.length || only.includes(f));
  fs.mkdirSync(path.join(DIR, 'svg'), { recursive: true });
  fs.mkdirSync(path.join(DIR, 'png'), { recursive: true });
  const { chromium } = require('playwright');
  const b = await chromium.launch();
  const page = await b.newPage({ viewport: { width: 500, height: 500 } });
  for (const f of names) {
    const raw = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="500" height="500"><g id="art">${LOGOS[f].svg()}</g></svg>`;
    await page.setContent(`<html><body style="margin:0;background:transparent">${raw}</body></html>`);
    // Trim to the drawing and center it in a square with a small margin.
    const svg = await page.evaluate(() => {
      const s = document.querySelector('svg'), es = [...document.querySelectorAll('#art [data-edge]')].map(e => e.getBoundingClientRect()), o = s.getBoundingClientRect();
      const lo = k => Math.min(...es.map(r => r[k])), hi = k => Math.max(...es.map(r => r[k]));
      const bb = es.length ? { x: lo('left') - o.left - 6, y: lo('top') - o.top - 6, width: hi('right') - lo('left') + 12, height: hi('bottom') - lo('top') + 12 } : document.querySelector('#art').getBBox();
      const size = Math.max(bb.width, bb.height) * 1.04, x = bb.x + bb.width / 2 - size / 2, y = bb.y + bb.height / 2 - size / 2;
      s.setAttribute('viewBox', [x, y, size, size].map(v => v.toFixed(1)).join(' '));
      return s.outerHTML;
    });
    fs.writeFileSync(path.join(DIR, 'svg', f.replace(/\.png$/, '.svg')), svg);
    await page.screenshot({ path: path.join(DIR, 'png', f), omitBackground: true, clip: { x: 0, y: 0, width: 500, height: 500 } });
    console.log('drew', f);
  }
  await b.close();
  // The colors each logo was drawn in, so the site and OOTP can match them.
  fs.writeFileSync(path.join(DIR, 'colors.json'), JSON.stringify(Object.fromEntries(Object.entries(LOGOS).map(([f, l]) => [f, l.colors])), null, 1));
  // What each logo shows and why, for the team pages and the logo gallery.
  fs.writeFileSync(path.join(DIR, 'about.json'), JSON.stringify(Object.fromEntries(Object.entries(LOGOS).map(([f, l]) => [f, l.about])), null, 1));
}
if (require.main === module) main();
module.exports = { LOGOS };
