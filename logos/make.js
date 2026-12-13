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

  // ---------- Africa ----------
  // Cape Town Penguins: an African penguin under Table Mountain, in orange and black.
  'cape_town_penguins.png': { colors: ['#EE9C21', '#111111'],
    about: "An African penguin standing before the flat top of Table Mountain. The colony at Boulders Beach, just outside Cape Town, is one of the few places in the world where these penguins nest on the mainland.",
    svg: () => {
    const O = '#EE9C21', K = '#111', C = '#FFF6E5', SKY = '#8EC9E8';
    return `<circle cx="250" cy="250" r="240" fill="${O}"/><circle cx="250" cy="250" r="230" fill="${K}"/>
    <circle cx="250" cy="250" r="162" fill="${C}" stroke="${O}" stroke-width="8"/>
    ${ring('CAPE TOWN', 186, { size: 44, spacing: 8 })}${ring('PENGUINS', 186, { size: 36, bottom: true, spacing: 8 })}
    ${star(62, 250, 13, O)}${star(438, 250, 13, O)}
    <clipPath id="ctc"><circle cx="250" cy="250" r="158"/></clipPath>
    <g clip-path="url(#ctc)"><rect x="80" y="80" width="340" height="200" fill="${SKY}"/>
      <path d="M80,250 L120,214 L150,170 H330 L356,200 L420,236 V300 H80 Z" fill="#5B6B78"/>
      <rect x="80" y="296" width="340" height="140" fill="#E9D7B0"/></g>
    <path d="M250,146 C214,146 200,186 200,236 C200,300 210,360 250,378 C290,360 300,300 300,236 C300,186 286,146 250,146 Z" fill="${K}"/>
    <path d="M250,200 C226,200 220,236 220,270 C220,320 230,352 250,362 C270,352 280,320 280,270 C280,236 274,200 250,200 Z" fill="#fff"/>
    <path d="M222,262 C232,272 268,272 278,262" fill="none" stroke="${K}" stroke-width="8"/>
    <path d="M226,176 C236,190 264,190 274,176" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
    <circle cx="238" cy="172" r="4" fill="#fff"/><circle cx="262" cy="172" r="4" fill="#fff"/>
    <path d="M240,186 L250,204 L260,186 Z" fill="${K}"/><path d="M243,190 L257,190" stroke="#E79B9B" stroke-width="3"/>
    <path d="M204,240 C186,270 184,306 196,330 C206,300 212,270 212,250 Z M296,240 C314,270 316,306 304,330 C294,300 288,270 288,250 Z" fill="${K}"/>
    <path d="M230,376 L218,386 H246 Z M270,376 L282,386 H254 Z" fill="${O}"/>`;
  } },

  // Accra Black Stars: the black star of Ghana's flag over its red, gold and green.
  'accra_black_stars.png': { colors: ['#111111', '#FCD116'],
    about: "The black star at the center of Ghana's flag, the first flag in sub-Saharan Africa to carry it, stands for African freedom. It sits over the flag's red, gold and green, with the city's name above.",
    svg: () => {
    const K = '#111', Y = '#FCD116', R = '#CE1126', GN = '#006B3F';
    return `<path d="${SHIELD}" fill="${K}" ${shieldAt(1.06)}/><path d="${SHIELD}" fill="${Y}"/>
    <clipPath id="acc"><path d="${SHIELD}"/></clipPath>
    <g clip-path="url(#acc)"><rect x="80" y="40" width="340" height="92" fill="${K}"/><rect x="80" y="330" width="340" height="40" fill="${R}"/><rect x="80" y="370" width="340" height="40" fill="${Y}"/><rect x="80" y="410" width="340" height="60" fill="${GN}"/></g>
    <text x="250" y="110" ${SERIF} font-size="58" fill="${Y}" text-anchor="middle" letter-spacing="14">ACCRA</text>
    ${star(250, 236, 92, K)}
    <text x="250" y="398" ${SANS} font-size="24" fill="${K}" text-anchor="middle" letter-spacing="4">1871</text>`;
  } },

  // Lagos Lions: a lion's head in Lagos blue and tan.
  'lagos_lions.png': { colors: ['#233F94', '#D8C18D'],
    about: "A lion's head in Lagos blue and tan. The lion stands for strength across Africa and names some of its best-known national teams, like Cameroon's Indomitable Lions and Senegal's Lions of Teranga.",
    svg: () => {
    const B = '#233F94', T = '#D8C18D', M = '#A9772E', F = '#E2B66A', K = '#1a1a1a';
    let mane = '';
    for (let i = 0; i < 18; i++) { const a = i * 20 * Math.PI / 180; const x = 250 + 104 * Math.cos(a), y = 262 + 104 * Math.sin(a); mane += `${x.toFixed(1)},${y.toFixed(1)} `; const a2 = (i * 20 + 10) * Math.PI / 180; mane += `${(250 + 78 * Math.cos(a2)).toFixed(1)},${(262 + 78 * Math.sin(a2)).toFixed(1)} `; }
    return `<circle cx="250" cy="250" r="240" fill="${T}"/><circle cx="250" cy="250" r="230" fill="${B}"/>
    <circle cx="250" cy="250" r="162" fill="#fff" stroke="${T}" stroke-width="8"/>
    ${ring('LAGOS', 186, { size: 52, spacing: 18 })}${ring('LIONS · 1871', 186, { size: 32, bottom: true, spacing: 6 })}
    ${star(62, 250, 13, T)}${star(438, 250, 13, T)}
    <polygon points="${mane}" fill="${M}"/><circle cx="250" cy="262" r="84" fill="${M}"/>
    <circle cx="200" cy="200" r="16" fill="${F}"/><circle cx="300" cy="200" r="16" fill="${F}"/>
    <path d="M250,198 C206,198 190,236 194,272 C198,310 224,336 250,338 C276,336 302,310 306,272 C310,236 294,198 250,198 Z" fill="${F}"/>
    <path d="M222,246 L238,252 M278,246 L262,252" stroke="${K}" stroke-width="6" stroke-linecap="round"/>
    <path d="M232,270 C240,264 260,264 268,270 L250,292 Z" fill="${K}"/>
    <ellipse cx="250" cy="304" rx="30" ry="18" fill="#F4D9A3"/>
    <path d="M250,292 V306 M250,306 C242,314 232,312 228,306 M250,306 C258,314 268,312 272,306" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`;
  } },

  // Nairobi Runners: a Maasai shield and crossed spears, as on Kenya's flag, in black and orange.
  'nairobi_runners.png': { colors: ['#111111', '#F37A03'],
    about: "Kenya's distance runners are the best in the world, and the crest takes its shape from the country's flag: a Maasai shield over two crossed spears. The shield's pattern is drawn in the club's black and orange.",
    svg: () => {
    const K = '#111', O = '#F37A03', R = '#BB0000', W = '#fff';
    return `<circle cx="250" cy="250" r="240" fill="${O}"/><circle cx="250" cy="250" r="230" fill="${K}"/>
    <circle cx="250" cy="250" r="162" fill="#FFF6E5" stroke="${O}" stroke-width="8"/>
    ${ring('NAIROBI', 186, { size: 50, spacing: 14 })}${ring('RUNNERS', 186, { size: 38, bottom: true, spacing: 10 })}
    ${star(62, 250, 13, O)}${star(438, 250, 13, O)}
    <g stroke="${K}" stroke-width="8" stroke-linecap="round"><path d="M160,128 L340,372"/><path d="M340,128 L160,372"/></g>
    <path d="M160,128 L148,104 L176,118 Z M340,128 L352,104 L324,118 Z" fill="${K}"/>
    <path d="M250,110 C300,150 312,210 312,250 C312,290 300,350 250,390 C200,350 188,290 188,250 C188,210 200,150 250,110 Z" fill="${R}" stroke="${K}" stroke-width="8"/>
    <path d="M250,128 C286,164 294,214 294,250 C294,286 286,336 250,372 C214,336 206,286 206,250 C206,214 214,164 250,128 Z" fill="${K}"/>
    <path d="M250,150 C270,180 276,216 276,250 C276,284 270,320 250,350 C230,320 224,284 224,250 C224,216 230,180 250,150 Z" fill="${O}"/>
    <path d="M234,200 C242,208 258,208 266,200 M234,300 C242,292 258,292 266,300" fill="none" stroke="${W}" stroke-width="6"/>
    <ellipse cx="250" cy="250" rx="14" ry="22" fill="${W}"/>`;
  } },

  // Johannesburg Goldminers: crossed pickaxes over a gold nugget, for the city of gold.
  'johannesburg_goldminers.png': { colors: ['#FFD700', '#9B0101'],
    about: "Johannesburg grew out of the Witwatersrand gold rush and is still called eGoli, the place of gold. Crossed miners' pickaxes stand over a gold nugget on a maroon shield.",
    svg: () => {
    const G = '#FFD700', M = '#9B0101', GD = '#C9A227', WD = '#6B3E1F', S = '#B8BEC4';
    const pick = flip => `<g transform="${flip ? 'translate(500 0) scale(-1 1)' : ''}"><path d="M172,350 L320,190" stroke="${WD}" stroke-width="16" stroke-linecap="round"/>
      <path d="M268,150 C300,160 336,192 350,228 L334,236 C320,206 296,184 264,170 Z" fill="${S}" stroke="#555" stroke-width="3"/></g>`;
    return `<path d="${SHIELD}" fill="${G}" ${shieldAt(1.06)}/><path d="${SHIELD}" fill="${M}"/>
    <clipPath id="jhc"><path d="${SHIELD}"/></clipPath>
    <rect x="80" y="40" width="340" height="92" fill="${G}" clip-path="url(#jhc)"/>
    <text x="250" y="100" ${SERIF} font-size="26" fill="${M}" text-anchor="middle" letter-spacing="1">JOHANNESBURG</text>
    ${pick(false)}${pick(true)}
    <path d="M206,330 L224,290 L262,278 L298,298 L306,334 L276,358 L228,356 Z" fill="${G}" stroke="${GD}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M228,300 L248,312 L262,290 M248,312 L246,346 M276,320 L298,330" fill="none" stroke="${GD}" stroke-width="4"/>
    <path d="M232,302 L242,296" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    <text x="250" y="414" ${SANS} font-size="26" fill="${G}" text-anchor="middle" letter-spacing="4">1871</text>`;
  } },

  // ---------- Arabia ----------
  // Doha Pearls: a pearl in an open oyster, inside the serrated edge of Qatar's flag.
  'doha_pearls.png': { colors: ['#1E1E9E', '#FFFFFF'],
    about: "Before oil, Qatar lived from the sea: pearl divers worked the waters off Doha for centuries. A pearl sits in an open oyster, ringed by the nine-pointed serrated edge of the Qatari flag.",
    svg: () => {
    const B = '#1E1E9E', SH = '#C9CDD8', SD = '#7C8396';
    let zig = 'M';
    for (let i = 0; i <= 36; i++) { const a = (i * 10 - 90) * Math.PI / 180, r = i % 2 ? 150 : 166; zig += `${(250 + r * Math.cos(a)).toFixed(1)},${(250 + r * Math.sin(a)).toFixed(1)} `; }
    return `<circle cx="250" cy="250" r="240" fill="#fff"/><circle cx="250" cy="250" r="232" fill="${B}"/>
    <path d="${zig}Z" fill="#fff"/>
    ${ring('DOHA', 192, { size: 52, spacing: 22 })}${ring('PEARLS · 1871', 192, { size: 30, bottom: true, spacing: 6 })}
    ${star(60, 250, 12, '#fff')}${star(440, 250, 12, '#fff')}
    <path d="M160,270 C160,210 200,176 250,176 C300,176 340,210 340,270 Z" fill="${SH}" stroke="${SD}" stroke-width="6"/>
    <path d="M184,266 C190,226 212,200 250,196 M316,266 C310,226 288,200 250,196 M220,266 C222,236 234,214 250,206 M280,266 C278,236 266,214 250,206 M250,196 V266" fill="none" stroke="${SD}" stroke-width="4"/>
    <path d="M154,276 C170,330 210,350 250,350 C290,350 330,330 346,276 Z" fill="${SH}" stroke="${SD}" stroke-width="6"/>
    <path d="M176,282 C196,318 224,332 250,332 C276,332 304,318 324,282 Z" fill="#F0E6EE"/>
    <circle cx="250" cy="296" r="28" fill="#fff" stroke="${SD}" stroke-width="3"/><circle cx="240" cy="286" r="8" fill="#F4F4FF"/>`;
  } },

  // Abu Dhabi Oryx: the Arabian oryx in profile, its long horns straight back, in teal and gold.
  'abu_dhabi_oryx.png': { colors: ['#32939C', '#FFC001'],
    about: "The Arabian oryx, the white desert antelope of the Arabian Peninsula, is the national animal of the United Arab Emirates. Hunted out of the wild by the 1970s, it was bred back in Abu Dhabi and returned to the desert.",
    svg: () => {
    const T = '#32939C', G = '#FFC001', K = '#1a1a1a', W = '#F7F3EA';
    return `<path d="${SHIELD}" fill="${G}" ${shieldAt(1.06)}/><path d="${SHIELD}" fill="${T}"/>
    <clipPath id="adc"><path d="${SHIELD}"/></clipPath>
    <g clip-path="url(#adc)"><rect x="80" y="40" width="340" height="92" fill="#fff"/><path d="M80,380 C160,340 220,360 260,350 C320,336 380,350 420,370 V470 H80 Z" fill="#E3C27A"/></g>
    <text x="250" y="104" ${SERIF} font-size="40" fill="${T}" text-anchor="middle" letter-spacing="5">ABU DHABI</text>
    <path d="M258,196 L352,104 M274,200 L370,116" stroke="${K}" stroke-width="10" stroke-linecap="round"/>
    <path d="M178,282 C172,270 176,256 190,246 L250,196 C266,184 288,188 296,204 L304,236 C312,270 318,320 324,376 H240 C242,346 248,320 252,300 C236,302 210,300 190,296 C182,294 180,288 178,282 Z" fill="${W}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M290,204 L326,196 L304,222 Z" fill="${W}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M254,202 L222,262 L238,270 L270,208 Z" fill="${K}"/>
    <path d="M179,281 C186,268 200,262 214,266 L206,292 C196,294 186,292 179,281 Z" fill="${K}"/>
    <circle cx="242" cy="230" r="5" fill="#fff"/>
    <text x="250" y="420" ${SANS} font-size="26" fill="${T}" text-anchor="middle" letter-spacing="4">1871</text>`;
  } },

  // Cairo Pharaohs: a pharaoh's striped nemes headdress and false beard, in gold, blue and orange.
  'cairo_pharohs.png': { colors: ['#F37A03', '#1F3A8A'],
    about: "The striped nemes headdress and braided beard of the pharaohs, as on Tutankhamun's gold mask in Cairo's Egyptian Museum. The pyramids of Giza stand at the city's western edge.",
    svg: () => {
    const O = '#F37A03', B = '#1F3A8A', G = '#E8B03A', SK = '#C98A4B', K = '#1a1a1a';
    let stripes = '';
    for (let i = 0; i < 9; i++) stripes += `<path d="M${150 + i * 25},170 L${120 + i * 32.5},380" stroke="${B}" stroke-width="10"/>`;
    return `<circle cx="250" cy="250" r="240" fill="${O}"/><circle cx="250" cy="250" r="230" fill="${B}"/>
    <circle cx="250" cy="250" r="162" fill="#FFF6E5" stroke="${O}" stroke-width="8"/>
    ${ring('CAIRO', 186, { size: 52, spacing: 18 })}${ring('PHARAOHS', 186, { size: 36, bottom: true, spacing: 8 })}
    ${star(62, 250, 13, O)}${star(438, 250, 13, O)}
    <clipPath id="cpc"><path d="M250,104 C300,104 330,130 338,178 L372,372 H128 L162,178 C170,130 200,104 250,104 Z"/></clipPath>
    <path d="M250,104 C300,104 330,130 338,178 L372,372 H128 L162,178 C170,130 200,104 250,104 Z" fill="${G}"/>
    <g clip-path="url(#cpc)">${stripes}</g>
    <path d="M250,104 C300,104 330,130 338,178 L372,372 H128 L162,178 C170,130 200,104 250,104 Z" fill="none" stroke="${K}" stroke-width="5"/>
    <path d="M196,170 H304 V280 C304,318 280,338 250,338 C220,338 196,318 196,280 Z" fill="${SK}" stroke="${K}" stroke-width="5"/>
    <rect x="190" y="160" width="120" height="18" fill="${G}" stroke="${K}" stroke-width="4"/>
    <path d="M244,160 C240,140 246,128 256,126 C262,136 258,150 256,160 Z" fill="${G}" stroke="${K}" stroke-width="3"/>
    <path d="M212,220 H238 M262,220 H288" stroke="${K}" stroke-width="7" stroke-linecap="round"/>
    <path d="M206,226 C214,232 232,232 240,226 M260,226 C268,232 286,232 294,226" fill="none" stroke="${B}" stroke-width="4"/>
    <path d="M250,234 L242,276 H258 Z" fill="#B07438"/><path d="M234,298 H266" stroke="${K}" stroke-width="5" stroke-linecap="round"/>
    <path d="M238,336 H262 L258,384 H242 Z" fill="${G}" stroke="${K}" stroke-width="4"/>
    <path d="M240,350 H260 M240,364 H260" stroke="${B}" stroke-width="4"/>`;
  } },

  // Dubai Falcons: a falcon's head in profile, the bird of Emirati falconry, in tan and navy.
  'dubai_falcons.png': { colors: ['#D8C18D', '#233F94'],
    about: "Falconry is one of the oldest traditions of the Arabian desert, and the falcon is the national bird of the United Arab Emirates. A falcon's head in profile, in sand and navy.",
    svg: () => {
    const T = '#D8C18D', N = '#233F94', K = '#1a1a1a', Y = '#F2C200';
    return `<circle cx="250" cy="250" r="240" fill="${T}"/><circle cx="250" cy="250" r="230" fill="${N}"/>
    <circle cx="250" cy="250" r="162" fill="#FBF6EA" stroke="${T}" stroke-width="8"/>
    ${ring('DUBAI', 186, { size: 52, spacing: 18 })}${ring('FALCONS · 1871', 186, { size: 30, bottom: true, spacing: 6 })}
    ${star(62, 250, 13, T)}${star(438, 250, 13, T)}
    <clipPath id="dfc"><circle cx="250" cy="250" r="158"/></clipPath>
    <g clip-path="url(#dfc)">
    <path d="M330,180 C300,130 230,120 190,150 C162,170 152,200 156,222 L124,240 L160,244 C176,262 196,270 214,274 C200,310 196,350 210,420 H360 C360,330 350,240 330,180 Z" fill="${N}"/>
    <path d="M214,274 C236,262 256,262 270,276 C262,320 262,370 272,420 H210 C196,350 200,310 214,274 Z" fill="#E9E2CF"/>
    <path d="M226,300 L240,304 M222,330 L238,334 M224,360 L240,364 M248,320 L260,322 M246,350 L258,352" stroke="${N}" stroke-width="5" stroke-linecap="round"/>
    <path d="M232,176 C244,196 246,220 236,244 C226,226 212,214 196,210 Z" fill="${K}" opacity="0.85"/>
    </g>
    <path d="M156,222 L124,240 L160,244 C152,236 152,228 156,222 Z" fill="${Y}" stroke="${K}" stroke-width="3"/>
    <path d="M124,240 L132,252 L146,246" fill="${K}"/>
    <circle cx="214" cy="190" r="16" fill="${Y}" stroke="${K}" stroke-width="4"/><circle cx="216" cy="190" r="8" fill="${K}"/><circle cx="219" cy="187" r="3" fill="#fff"/>`;
  } },

  // Riyadh Stallions: an Arabian horse's head beneath a date palm, after the palm of Saudi Arabia's emblem, in black and tan.
  'riyadh_stallions.png': { colors: ['#111111', '#D8C18D'],
    about: "The Arabian horse was bred in the deserts of the Arabian Peninsula and is famous for its dished face and arched neck. A stallion's head stands beneath the date palm from Saudi Arabia's national emblem.",
    svg: () => {
    const K = '#111', T = '#D8C18D', GN = '#2E7D4F', G = '#C9A227';
    const fronds = [-70, -40, -12, 12, 40, 70].map(a => `<path d="M250,150 C${250 + Math.sin(a * Math.PI / 180) * 50},${150 - Math.cos(a * Math.PI / 180) * 40} ${250 + Math.sin(a * Math.PI / 180) * 90},${150 - Math.cos(a * Math.PI / 180) * 20} ${250 + Math.sin(a * Math.PI / 180) * 100},${150 + 24}" fill="none" stroke="${GN}" stroke-width="12" stroke-linecap="round"/>`).join('');
    return `<path d="${SHIELD}" fill="${G}" ${shieldAt(1.06)}/><path d="${SHIELD}" fill="${T}"/>
    <clipPath id="rhc"><path d="${SHIELD}"/></clipPath>
    <rect x="80" y="40" width="340" height="80" fill="${K}" clip-path="url(#rhc)"/>
    <text x="250" y="98" ${SERIF} font-size="52" fill="${T}" text-anchor="middle" letter-spacing="12">RIYADH</text>
    <g transform="translate(336 214) scale(0.7) translate(-250 -150)"><rect x="244" y="150" width="12" height="190" fill="#7A5A3A"/>${fronds}</g>
    <g transform="translate(-10 20)">
    <path d="M262,176 L268,150 L280,184 C310,200 332,236 340,280 C346,320 346,360 344,384 H232 C238,350 246,320 250,296 C238,300 222,306 208,308 C192,312 178,308 172,298 C166,286 168,272 176,262 C190,240 206,218 222,200 C232,188 246,180 262,176 Z" fill="${K}"/>
    <path d="M248,184 L250,156 L264,180 Z" fill="${K}"/>
    <path d="M276,190 C296,204 312,224 324,248 M284,196 C300,214 316,236 330,268 M292,206 C308,228 322,256 336,292" fill="none" stroke="${T}" stroke-width="4" stroke-linecap="round" opacity="0.7"/>
    <circle cx="230" cy="214" r="6" fill="${T}"/><ellipse cx="184" cy="284" rx="5" ry="7" fill="${T}"/>
    <path d="M176,300 C186,304 196,302 204,298" stroke="${T}" stroke-width="3" fill="none"/></g>
    <text x="250" y="420" ${SANS} font-size="26" fill="${K}" text-anchor="middle" letter-spacing="4">1871</text>`;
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
  // What each logo shows and why, for the team pages and the logo gallery.
  fs.writeFileSync(path.join(DIR, 'about.json'), JSON.stringify(Object.fromEntries(Object.entries(LOGOS).map(([f, l]) => [f, l.about])), null, 1));
}
if (require.main === module) main();
module.exports = { LOGOS };
