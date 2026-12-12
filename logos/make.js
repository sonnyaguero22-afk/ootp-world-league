// Draws the custom team logos as SVG (logos/svg) and renders them to 500px transparent PNGs (logos/png),
// named with OOTP's logo file names so they drop straight into the game's logo folder.
// Usage: node logos/make.js [file name ...]   (needs Playwright's Chromium to render)
const fs = require('fs');
const path = require('path');

const DIR = __dirname;
const svgWrap = inner => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="500" height="500">${inner}</svg>`;

// ---- shared pieces ----
const SHIELD = 'M70,40 H430 V250 C430,372 340,440 250,472 C160,440 70,372 70,250 Z';
const FONT = `font-family="DejaVu Serif, Georgia, serif" font-weight="bold"`;
const SANS = `font-family="DejaVu Sans, Arial, sans-serif" font-weight="bold"`;
function baseball(cx, cy, r, { fill = '#fff', seam = '#c8102e', stroke = '#1a1a1a', sw = 4 } = {}) {
  const k = r * 0.62, stitches = [];
  for (let i = -3; i <= 3; i++) {
    const t = i / 3.6, y = cy + t * r * 0.8;
    const xl = cx - r + k * 0.55 * (1 - t * t) * 0.9 + r * 0.22, xr = cx + r - k * 0.55 * (1 - t * t) * 0.9 - r * 0.22;
    stitches.push(`M${xl - 7},${y - 4} L${xl + 3},${y + 2}`, `M${xr + 7},${y - 4} L${xr - 3},${y + 2}`);
  }
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>
    <path d="M${cx - r * 0.62},${cy - r * 0.78} C${cx - r * 0.25},${cy - r * 0.3} ${cx - r * 0.25},${cy + r * 0.3} ${cx - r * 0.62},${cy + r * 0.78}
             M${cx + r * 0.62},${cy - r * 0.78} C${cx + r * 0.25},${cy - r * 0.3} ${cx + r * 0.25},${cy + r * 0.3} ${cx + r * 0.62},${cy + r * 0.78}" fill="none" stroke="${seam}" stroke-width="${Math.max(2, r / 14)}"/>
    <path d="${stitches.join(' ')}" stroke="${seam}" stroke-width="${Math.max(1.5, r / 22)}" stroke-linecap="round" opacity="${r > 40 ? 1 : 0}"/>`;
}
// Text around a roundel: top reads left to right over the top, bottom left to right under it.
function ring(id, text, r, { size = 40, fill = '#fff', bottom = false, spacing = 4 } = {}) {
  const d = bottom
    ? `M${250 - r},250 A${r},${r} 0 0 0 ${250 + r},250`
    : `M${250 - r},250 A${r},${r} 0 0 1 ${250 + r},250`;
  return `<path id="${id}" d="${d}" fill="none"/><text ${FONT} font-size="${size}" fill="${fill}" letter-spacing="${spacing}" text-anchor="middle"><textPath href="#${id}" startOffset="50%">${text}</textPath></text>`;
}
const star = (cx, cy, r, fill) => {
  const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.42 : r; p.push((cx + rr * Math.cos(a)).toFixed(1) + ',' + (cy + rr * Math.sin(a)).toFixed(1)); }
  return `<polygon points="${p.join(' ')}" fill="${fill}"/>`;
};

// ---- the logos ----
const LOGOS = {
  // Porto Dragões: a club crest in blue and white, a dragon rearing over a baseball.
  'porto_dragões.png': { colors: ['#0B3D91', '#FFFFFF'], svg: () => {
    const B = '#0B3D91', G = '#D4AF37';
    return `<path d="${SHIELD}" fill="${G}" transform="translate(250 256) scale(1.07) translate(-250 -256)"/>
    <path d="${SHIELD}" fill="${B}" stroke="#fff" stroke-width="12"/>
    <path d="M76,46 H424 V122 H76 Z" fill="#fff"/>
    <text x="250" y="106" ${FONT} font-size="62" fill="${B}" text-anchor="middle" letter-spacing="10">PORTO</text>
    <g fill="#fff" stroke="${B}" stroke-width="4" stroke-linejoin="round">
      <path d="M252,222 L128,150 Q140,196 138,232 Q160,214 180,238 Q188,212 208,228 Q216,204 236,220 Q244,206 258,214 Z"/>
      <path d="M128,150 L252,222" fill="none"/>
      <path d="M232,372 C262,410 322,414 342,384 C350,370 346,356 336,350 L352,338 L346,366 C340,392 300,398 272,374 Z"/>
      <path d="M215,372 C200,326 222,288 254,264 C274,248 282,228 276,206 L268,170 L286,188 L298,160 L304,188 C322,186 342,192 362,206 L346,212 L362,224 C340,226 320,222 306,226 C312,258 300,288 274,306 C256,320 256,340 268,356 C252,372 230,378 215,372 Z"/>
      <path d="M270,300 L306,320 L318,312 L322,330 L304,334 L276,322 Z"/>
      <path d="M232,330 L204,346 L214,352 L206,366 L234,352 Z"/>
    </g>
    <circle cx="316" cy="202" r="5" fill="${B}"/>
    <path d="M300,232 Q314,240 330,236" fill="none" stroke="${B}" stroke-width="3"/>
    ${baseball(304, 372, 28, { stroke: '#0B3D91' })}
    ${star(118, 165, 16, G)}${star(382, 165, 16, G)}`;
  } },

  // Lisbon Caravels: a roundel with a caravel under the Order of Christ cross, the sails of the Age of Discovery.
  'lisbon_caravels.png': { colors: ['#006847', '#C8102E'], svg: () => {
    const GR = '#006847', R = '#C8102E', G = '#D4AF37', C = '#FBF3DF';
    const cross = (x, y, s) => `<path d="M${x - s},${y - s} L${x - s * 0.35},${y - s * 0.3} L${x - s * 0.35},${y - s} H${x + s * 0.35} L${x + s * 0.35},${y - s * 0.3} L${x + s},${y - s} V${y - s * 0.35} L${x + s * 0.3},${y - s * 0.35} L${x + s * 0.3},${y + s * 0.35} L${x + s},${y + s * 0.35} V${y + s} L${x + s * 0.35},${y + s * 0.3} L${x + s * 0.35},${y + s} H${x - s * 0.35} L${x - s * 0.35},${y + s * 0.3} L${x - s},${y + s} V${y + s * 0.35} L${x - s * 0.3},${y + s * 0.35} L${x - s * 0.3},${y - s * 0.35} L${x - s},${y - s * 0.35} Z" fill="${R}"/><path d="M${x - s * 0.12},${y - s * 0.75} H${x + s * 0.12} V${y + s * 0.75} H${x - s * 0.12} Z M${x - s * 0.75},${y - s * 0.12} H${x + s * 0.75} V${y + s * 0.12} H${x - s * 0.75} Z" fill="#fff"/>`;
    return `<circle cx="250" cy="250" r="240" fill="${G}"/><circle cx="250" cy="250" r="230" fill="${GR}"/>
    <circle cx="250" cy="250" r="160" fill="${C}" stroke="${G}" stroke-width="8"/>
    ${ring('lt', 'LISBON', 190, { size: 46, spacing: 10 })}${ring('lb', 'CARAVELS', 196, { size: 40, bottom: true, spacing: 8 })}
    ${star(66, 262, 14, G)}${star(434, 262, 14, G)}
    <clipPath id="lc"><circle cx="250" cy="250" r="156"/></clipPath>
    <g clip-path="url(#lc)">
      <path d="M80,330 Q120,315 160,330 T240,330 T320,330 T400,330 T480,330 V420 H80 Z" fill="#1F5FA8"/>
      <path d="M80,352 Q120,338 160,352 T240,352 T320,352 T400,352 T480,352" fill="none" stroke="#fff" stroke-width="5" opacity=".7"/>
      <path d="M150,300 L350,300 L322,336 L178,336 Z" fill="#6B3E1E" stroke="#3b2210" stroke-width="4"/>
      <path d="M148,300 L130,282 L176,290 Z" fill="#6B3E1E"/>
      <rect x="208" y="128" width="7" height="174" fill="#3b2210"/><rect x="282" y="150" width="7" height="152" fill="#3b2210"/>
      <path d="M170,150 Q212,140 254,150 L250,262 Q211,252 172,262 Z" fill="#fff" stroke="#3b2210" stroke-width="3"/>
      <path d="M252,170 Q286,162 320,170 L318,270 Q285,262 254,270 Z" fill="#fff" stroke="#3b2210" stroke-width="3"/>
      ${cross(212, 205, 30)}${cross(286, 220, 22)}
      <path d="M215,128 L240,134 L215,141 Z" fill="${R}"/>
    </g>`;
  } },

  // Madrid Blancos: royal white with a gold crown, a purple monogram over crossed bats.
  'madrid_blancos.png': { colors: ['#FFFFFF', '#4B2E83'], svg: () => {
    const PU = '#4B2E83', G = '#D4AF37';
    return `<circle cx="250" cy="275" r="210" fill="${G}"/><circle cx="250" cy="275" r="200" fill="${PU}"/><circle cx="250" cy="275" r="148" fill="#fff" stroke="${G}" stroke-width="6"/>
    <path id="mt" d="M70,275 A180,180 0 0 1 430,275" fill="none"/>
    <path id="mb" d="M62,275 A188,188 0 0 0 438,275" fill="none"/>
    <text ${FONT} font-size="30" fill="#fff" letter-spacing="5" text-anchor="middle"><textPath href="#mb" startOffset="50%">MADRID · BLANCOS</textPath></text>
    <g fill="${G}" stroke="#8a6d16" stroke-width="3">
      <path d="M150,96 L170,30 L208,74 L250,16 L292,74 L330,30 L350,96 Z"/>
      <rect x="146" y="92" width="208" height="26" rx="4"/>
    </g>
    <circle cx="170" cy="30" r="9" fill="${G}"/><circle cx="250" cy="16" r="10" fill="${G}"/><circle cx="330" cy="30" r="9" fill="${G}"/>
    <circle cx="200" cy="105" r="6" fill="${PU}"/><circle cx="250" cy="105" r="7" fill="#C8102E"/><circle cx="300" cy="105" r="6" fill="${PU}"/>
    <g stroke="#5a3d0c" stroke-width="3" fill="#B8862B">
      <path d="M168,374 L318,186 C324,178 338,186 332,196 L186,386 C180,394 162,384 168,374 Z"/><path d="M332,374 L182,186 C176,178 162,186 168,196 L314,386 C320,394 338,384 332,374 Z"/>
    </g>
    <text x="250" y="312" ${FONT} font-size="112" fill="${PU}" text-anchor="middle" stroke="#fff" stroke-width="6" paint-order="stroke" letter-spacing="-6">MB</text>
    ${star(250, 380, 14, G)}`;
  } },

  // Barcelona Blaugrana: blaugrana stripes under a trencadís mosaic lizard, for Gaudí's dragon in Park Güell.
  'barcelona_blaugrana.png': { colors: ['#004D98', '#A50044'], svg: () => {
    const BL = '#004D98', GA = '#A50044', G = '#EDBB00';
    const stripes = Array.from({ length: 7 }, (_, i) => `<rect x="${60 + i * 54.3}" y="60" width="54.3" height="380" fill="${i % 2 ? GA : BL}"/>`).join('');
    const tiles = [];
    // trencadís: broken tiles along the lizard's body
    for (let i = 0; i < 34; i++) { const t = i / 33; const x = 250 + Math.sin(t * 7) * 26 * (1 - t * 0.4); const y = 168 + t * 196; tiles.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(9 - t * 4).toFixed(1)}" fill="${['#2E9CCA', G, '#E85D2A', '#3FA34D'][i % 4]}" opacity=".95"/>`); }
    return `<circle cx="250" cy="250" r="242" fill="${G}"/><circle cx="250" cy="250" r="232" fill="#111"/>
    <clipPath id="bc"><circle cx="250" cy="250" r="176"/></clipPath>
    <g clip-path="url(#bc)">${stripes}</g>
    <circle cx="250" cy="250" r="176" fill="none" stroke="${G}" stroke-width="8"/>
    ${ring('bt', 'BARCELONA', 202, { size: 40, spacing: 8, fill: G })}${ring('bb', 'BLAUGRANA', 206, { size: 34, bottom: true, spacing: 8, fill: '#fff' })}
    ${baseball(80, 250, 14, { stroke: G, sw: 2 })}${baseball(420, 250, 14, { stroke: G, sw: 2 })}
    <g fill="#F2F2F2" stroke="#111" stroke-width="5" stroke-linejoin="round">
      <path d="M250,96 C276,96 290,124 282,150 C296,176 298,206 286,236 C306,270 300,312 274,338 C262,350 262,372 280,384 C302,398 330,388 334,366 C344,396 318,420 284,414 C246,408 228,376 236,346 C214,316 210,272 222,240 C206,206 210,172 222,150 C212,124 226,96 250,96 Z"/>
      <path d="M226,176 L176,150 L164,128 M228,180 L170,174 L150,182" fill="none" stroke-width="12" stroke-linecap="round"/>
      <path d="M278,176 L328,150 L340,128 M276,180 L334,174 L354,182" fill="none" stroke-width="12" stroke-linecap="round"/>
      <path d="M226,300 L176,326 L162,350 M228,296 L172,302 L152,296" fill="none" stroke-width="12" stroke-linecap="round"/>
      <path d="M272,300 L322,326 L336,350 M270,296 L326,302 L346,296" fill="none" stroke-width="12" stroke-linecap="round"/>
    </g>
    <g stroke="#F2F2F2" stroke-width="7" stroke-linecap="round" fill="none">
      <path d="M226,176 L176,150 L164,128 M228,180 L170,174 L150,182 M278,176 L328,150 L340,128 M276,180 L334,174 L354,182 M226,300 L176,326 L162,350 M228,296 L172,302 L152,296 M272,300 L322,326 L336,350 M270,296 L326,302 L346,296"/>
    </g>
    ${tiles.join('')}
    <circle cx="240" cy="116" r="5" fill="#111"/><circle cx="260" cy="116" r="5" fill="#111"/>`;
  } },

  // Sevilla Naranjas: a Seville orange stitched like a baseball, with its leaves.
  'sevilla_naranjas.png': { colors: ['#F28C00', '#1E6B3A'], svg: () => {
    const O = '#F28C00', GN = '#1E6B3A', C = '#FFF6E5';
    const dots = Array.from({ length: 40 }, (_, i) => { const a = i * 2.4, r = 20 + (i * 37) % 95; return `<circle cx="${(250 + r * Math.cos(a)).toFixed(1)}" cy="${(268 + r * Math.sin(a)).toFixed(1)}" r="2.6" fill="#D86F00" opacity=".55"/>`; }).join('');
    return `<circle cx="250" cy="250" r="242" fill="${O}"/><circle cx="250" cy="250" r="230" fill="${GN}"/>
    <circle cx="250" cy="250" r="166" fill="${C}" stroke="${O}" stroke-width="8"/>
    ${ring('st', 'SEVILLA', 194, { size: 48, spacing: 12 })}${ring('sb', 'NARANJAS', 198, { size: 40, bottom: true, spacing: 8 })}
    ${star(64, 260, 13, O)}${star(436, 260, 13, O)}
    <path d="M250,152 C214,110 168,118 150,138 C186,168 226,168 250,152 Z" fill="#2E8B47" stroke="${GN}" stroke-width="4"/>
    <path d="M250,152 C276,104 326,104 346,122 C318,158 278,164 250,152 Z" fill="#3FA34D" stroke="${GN}" stroke-width="4"/>
    <path d="M250,152 L246,174" stroke="${GN}" stroke-width="7" stroke-linecap="round"/>
    <circle cx="250" cy="268" r="104" fill="${O}" stroke="#B85C00" stroke-width="6"/>
    ${dots}
    <path d="M186,186 C222,232 222,304 186,350 M314,186 C278,232 278,304 314,350" fill="none" stroke="#fff" stroke-width="7"/>
    <path d="${[0, 1, 2, 3, 4, 5, 6].map(i => { const y = 206 + i * 21, dx = 10 + Math.sin((i / 6) * Math.PI) * 18; return `M${186 + dx - 8},${y - 5} L${186 + dx + 6},${y + 3} M${314 - dx + 8},${y - 5} L${314 - dx - 6},${y + 3}`; }).join(' ')}" stroke="#C8102E" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="214" cy="222" rx="26" ry="14" fill="#fff" opacity=".25" transform="rotate(-35 214 222)"/>`;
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
    const svg = svgWrap(LOGOS[f].svg());
    fs.writeFileSync(path.join(DIR, 'svg', f.replace(/\.png$/, '.svg')), svg);
    await page.setContent(`<html><body style="margin:0;background:transparent">${svg}</body></html>`);
    await page.screenshot({ path: path.join(DIR, 'png', f), omitBackground: true, clip: { x: 0, y: 0, width: 500, height: 500 } });
    console.log('drew', f);
  }
  await b.close();
  // The colors each logo was drawn in, so the site and OOTP can match them.
  fs.writeFileSync(path.join(DIR, 'colors.json'), JSON.stringify(Object.fromEntries(Object.entries(LOGOS).map(([f, l]) => [f, l.colors])), null, 1));
}
if (require.main === module) main();
module.exports = { LOGOS };
