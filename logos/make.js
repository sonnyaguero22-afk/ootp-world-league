// Draws the custom team logos as SVG (logos/svg) and renders them to 500px transparent PNGs (logos/png),
// named with OOTP's logo file names so they drop straight into the game's logo folder.
// Each logo is a football-club style crest: one symbol, the club's colors, its name and 1871.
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

// ---- the logos ----
const LOGOS = {
  // Porto Dragões: the dragon of Porto's football tradition, as a sharp-angled head on a blue and white shield.
  'porto_dragões.png': { colors: ['#0A3A8C', '#FFFFFF'], svg: () => {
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
  'lisbon_caravels.png': { colors: ['#00613A', '#D21034'], svg: () => {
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
  'madrid_blancos.png': { colors: ['#FFFFFF', '#3D1F7A'], svg: () => {
    const PU = '#3D1F7A', G = '#D4AF37', cy = 285;
    return `<circle cx="250" cy="${cy}" r="196" fill="${G}"/><circle cx="250" cy="${cy}" r="188" fill="${PU}"/><circle cx="250" cy="${cy}" r="136" fill="#fff" stroke="${G}" stroke-width="6"/>
    ${ring('MADRID', 162, { cy, size: 40, spacing: 12, bottom: true })}
    ${star(88, cy, 11, G)}${star(412, cy, 11, G)}
    <path d="M168,96 L178,38 L214,74 L250,22 L286,74 L322,38 L332,96 Z" fill="${G}"/>
    <rect x="162" y="92" width="176" height="24" rx="4" fill="${G}"/>
    <circle cx="178" cy="36" r="9" fill="${G}"/><circle cx="250" cy="20" r="10" fill="${G}"/><circle cx="322" cy="36" r="9" fill="${G}"/>
    <circle cx="210" cy="104" r="6" fill="${PU}"/><circle cx="250" cy="104" r="7" fill="#C8102E"/><circle cx="290" cy="104" r="6" fill="${PU}"/>
    <text x="250" y="${cy + 30}" ${SERIF} font-size="104" fill="${PU}" text-anchor="middle" letter-spacing="-4">MB</text>
    <text x="250" y="${cy + 72}" ${SANS} font-size="24" fill="${PU}" text-anchor="middle" letter-spacing="6">1871</text>`;
  } },

  // Barcelona Blaugrana: blue and garnet stripes under the Catalan pales, a baseball where the ball sits on a club crest.
  'barcelona_blaugrana.png': { colors: ['#004D98', '#A50044'], svg: () => {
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

  // Sevilla Naranjas: a Seville orange stitched like a baseball.
  'sevilla_naranjas.png': { colors: ['#F28C00', '#1E6B3A'], svg: () => {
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
};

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
      const s = document.querySelector('svg'), bb = document.querySelector('#art').getBBox();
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
}
if (require.main === module) main();
module.exports = { LOGOS };
