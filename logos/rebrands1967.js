// Club redesigns due in 1967 (and Torreón's of 1968). See logos/sixties.js for the rules these follow: a different archetype
// each, built on the city's own craft and history, no pinned baseball, no shared banner. `data-edge` marks the outline.
module.exports = ({ star, baseball, SERIF, SANS }) => {
  const K = '#111', W = '#fff', out = {};
  const SERIF_F = 'DejaVu Serif, Georgia, serif', SANS_F = 'DejaVu Sans, Arial, sans-serif';
  const SCRIPT = 'Brush Script MT, Segoe Script, DejaVu Serif, serif';
  const tx = (s, x, y, size, fill, o = {}) => `<text x="${x}" y="${y}" font-family="${o.font || SERIF_F}" font-weight="${o.weight || 'bold'}"${o.italic ? ' font-style="italic"' : ''} font-size="${size}" fill="${fill}" text-anchor="${o.anchor || 'middle'}"${o.ls ? ` letter-spacing="${o.ls}"` : ''}${o.len ? ` textLength="${o.len}" lengthAdjust="spacingAndGlyphs"` : ''}${o.line ? ` stroke="${o.line}" stroke-width="${o.w || 8}" paint-order="stroke" stroke-linejoin="round"` : ''}${o.tf ? ` transform="${o.tf}"` : ''}>${s}</text>`;
  const edge = (d, fill, w = 12, stroke = K) => `<path data-edge="" d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const flip = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  let arcN = 0;
  const arc = (s, r, size, fill, o = {}) => { const id = 'r67a' + arcN++, cx = o.cx || 250, cy = o.cy || 250;
    const d = o.bottom ? `M${cx - r},${cy} A${r},${r} 0 0 0 ${cx + r},${cy}` : `M${cx - r},${cy} A${r},${r} 0 0 1 ${cx + r},${cy}`;
    const st = o.line ? ` stroke="${o.line}" stroke-width="${o.w || 8}" paint-order="stroke" stroke-linejoin="round"` : '';
    return `<defs><path id="${id}" d="${d}"/></defs><text font-family="${o.font || SERIF_F}" font-weight="bold" font-size="${size}" fill="${fill}" letter-spacing="${o.ls || 4}" text-anchor="middle"${st}><textPath href="#${id}" startOffset="50%">${s}</textPath></text>`; };
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;

  // ---------- 1967 ----------
  out['managua_volcanes_1967.png'] = { colors: ['#A10D0D', '#111111'], about: 'Long before Managua, the Chorotega people of the Pacific lakes painted their pottery in cream, red, orange and black, and the potters of San Juan de Oriente, near Masaya, still make it. The 1967 mark is one of their tripod jars, with jaguar heads for feet, a step-fret on the neck and Momotombo smoking over Lake Managua on its belly. That February Anastasio Somoza Debayle was elected president, the third of his family to run the country since 1937.',
    svg: () => { const R = '#A10D0D', C = '#F1DFC0', O = '#D9772E', T = '#B5532E', Bl = '#4E6E86', D = '#5A0606';
      const JAR = 'M154,36 H346 C346,52 334,62 316,68 C312,86 316,100 328,112 C408,142 462,208 462,280 C462,372 380,440 250,446 C120,440 38,372 38,280 C38,208 92,142 172,112 C184,100 188,86 184,68 C166,62 154,52 154,36 Z';
      const foot = x => edge(`M${x - 30},${404} L${x - 26},${468} C${x - 26},${484} ${x + 26},${484} ${x + 26},${468} L${x + 30},${404} Z`, O, 9)
        + `<circle cx="${x - 11}" cy="${452}" r="6" fill="${K}"/><circle cx="${x + 11}" cy="${452}" r="6" fill="${K}"/><path d="M${x - 5},${460} H${x + 5} L${x},${466} Z" fill="${K}"/><path d="M${x - 8},${464} L${x - 22},${460} M${x - 8},${467} L${x - 22},${468} M${x + 8},${464} L${x + 22},${460} M${x + 8},${467} L${x + 22},${468}" stroke="${K}" stroke-width="2.5"/><circle cx="${x - 16}" cy="${438}" r="4" fill="${R}"/><circle cx="${x + 16}" cy="${438}" r="4" fill="${R}"/><circle cx="${x}" cy="${440}" r="4" fill="${R}"/>`;
      const fret = Array.from({ length: 7 }, (_, i) => { const x = 158 + i * 28; return `<path d="M${x},${58} V${44} H${x + 20} V${56} H${x + 9} V${50}" fill="none" stroke="${C}" stroke-width="4"/>`; }).join('');
      const tri = Array.from({ length: 16 }, (_, i) => { const x = 30 + i * 28; return `<path d="M${x},${160} L${x + 14},${126} L${x + 28},${160} Z" fill="${i % 2 ? O : R}"/><circle cx="${x + 14}" cy="${150}" r="3.5" fill="${C}"/>`; }).join('');
      const smoke = `<path d="M250,212 C236,200 244,184 258,186 C270,188 270,202 260,204 C252,206 250,198 256,196" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/><path d="M262,188 C262,170 286,166 294,180 C300,192 288,200 280,194 C274,188 280,182 286,184" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/><path d="M246,190 C236,176 218,176 214,188 C210,198 222,204 228,196" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`;
      const scene = `<path d="M30,172 H470 V378 H30 Z" fill="${C}"/>${smoke}<circle cx="112" cy="226" r="20" fill="${R}" stroke="${K}" stroke-width="5"/>` + Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<path d="M${(112 + 28 * Math.cos(a)).toFixed(1)},${(226 + 28 * Math.sin(a)).toFixed(1)} L${(112 + 40 * Math.cos(a)).toFixed(1)},${(226 + 40 * Math.sin(a)).toFixed(1)}" stroke="${K}" stroke-width="6" stroke-linecap="round"/>`; }).join('') + [[404, 210], [428, 226], [380, 230]].map(([x, y]) => `<path d="M${x - 12},${y} q6,-8 12,0 q6,-8 12,0" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`).join('')
        + `<path d="M132,318 L226,222 C236,212 264,212 274,222 L368,318 Z" fill="${O}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M226,222 C238,236 246,226 252,240 C260,228 266,236 274,222" fill="${R}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`
        + [[196, 268, 172, 304], [234, 250, 220, 304], [270, 254, 286, 304], [312, 272, 334, 308]].map(([x1, y1, x2, y2]) => `<path d="M${x1},${y1} L${x2},${y2}" stroke="${R}" stroke-width="7" stroke-linecap="round"/>`).join('')
        + `<path d="M330,320 L362,286 C366,282 376,282 380,286 L408,320 Z" fill="${T}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`
        + `<path d="M30,318 H470 V378 H30 Z" fill="${Bl}"/>` + [332, 348, 364].map((y, i) => `<path d="M${60 + i * 16},${y} q16,-8 32,0 t32,0 t32,0 M${270 + i * 10},${y} q16,-8 32,0 t32,0 t32,0" fill="none" stroke="${C}" stroke-width="4" stroke-linecap="round"/>`).join('');
      const inner = `<rect width="500" height="500" fill="${R}"/><path d="M0,36 H500 V70 H0 Z" fill="${K}"/>${fret}<path d="M0,120 H500 V168 H0 Z" fill="${K}"/>${tri}${scene}`
        + `<path d="M0,378 H500 V430 H0 Z" fill="${K}"/><path d="M0,382 H500 M0,426 H500" stroke="${O}" stroke-width="4"/>`;
      return foot(140) + foot(360) + foot(250) + edge(JAR, R, 12) + clip('mg67', JAR, inner)
        + `<ellipse cx="250" cy="36" rx="96" ry="9" fill="${D}" stroke="${K}" stroke-width="6"/>`
        + tx('MANAGUA', 250, 106, 26, C, { font: SANS_F, ls: 3, len: 124 })
        + tx('VOLCANES', 250, 418, 38, C, { ls: 4, len: 232 })
        + `<path d="M38,280 C38,372 120,440 250,446 C380,440 462,372 462,280" fill="none" stroke="${K}" stroke-width="12" stroke-linejoin="round"/>`; } };

  out['charlotte_knights_1967.png'] = { colors: ['#00AFDB', '#0B2D5B'], about: 'Charlotte Motor Speedway opened in June 1960 at Concord, just outside the city, a mile and a half of banked asphalt laid out as a quad-oval, with a kink in the front stretch so the grandstand sees more of the race. The 1967 crest takes that outline, and the Knights\' rider has traded his horse for an open-wheeled racer: crowned helm down, lance up, a checkered flag for a pennon, and 71 on the door for the year the club was founded.',
    svg: () => { const B = '#00AFDB', N = '#0B2D5B', S = '#C4CDE4', Y = '#E0AE3A', A = '#4A4F57', G = '#3E8E4A', C = '#FFFFFF';
      const QUAD = 'M126,60 H374 C446,60 482,124 482,206 C482,282 452,324 398,346 L250,392 L102,346 C48,324 18,282 18,206 C18,124 54,60 126,60 Z';
      const IN = 'M142,118 H358 C404,118 426,160 426,208 C426,256 404,282 370,296 L250,332 L130,296 C96,282 74,256 74,208 C74,160 96,118 142,118 Z';
      const flag = Array.from({ length: 4 }, (_, i) => Array.from({ length: 3 }, (_, j) => `<rect x="${404 + i * 14}" y="${40 + j * 14}" width="14" height="14" fill="${(i + j) % 2 ? C : K}"/>`).join('')).join('');
      const car = `<path data-edge="" d="M34,404 C34,384 50,374 80,370 L176,360 C184,346 198,340 214,342 L300,350 L430,358 C456,360 470,378 470,398 V420 C470,432 462,438 450,438 H50 C40,438 34,432 34,422 Z" fill="${B}" stroke="${K}" stroke-width="10" stroke-linejoin="round"/>`
        + `<path d="M44,404 H462" stroke="${N}" stroke-width="12"/><path d="M44,404 H462" stroke="${C}" stroke-width="3"/>`
        + `<path d="M298,350 L318,318 L330,320 L316,352 Z" fill="#BFE8F5" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`
        + `<circle cx="210" cy="400" r="30" fill="${C}" stroke="${K}" stroke-width="6"/>` + tx('71', 210, 412, 32, N, { font: SANS_F, len: 38 })
        + `<path d="M420,370 L466,380" stroke="${K}" stroke-width="4"/><path d="M34,392 L14,388 V412 L34,414" fill="${S}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
      const wheel = x => `<circle data-edge="" cx="${x}" cy="440" r="42" fill="${K}"/><circle cx="${x}" cy="440" r="22" fill="${S}" stroke="${A}" stroke-width="4"/><circle cx="${x}" cy="440" r="7" fill="${A}"/>` + Array.from({ length: 6 }, (_, i) => `<path d="M${x},440 L${(x + 20 * Math.cos(i * Math.PI / 3)).toFixed(1)},${(440 + 20 * Math.sin(i * Math.PI / 3)).toFixed(1)}" stroke="${A}" stroke-width="3"/>`).join('');
      const knight = `<path d="M198,354 C196,322 206,304 226,298 H278 C298,304 308,322 306,354 Z" fill="${B}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M226,300 L252,336 L278,300" fill="none" stroke="${C}" stroke-width="8"/><circle cx="214" cy="312" r="17" fill="${S}" stroke="${K}" stroke-width="5"/><circle cx="292" cy="312" r="17" fill="${S}" stroke="${K}" stroke-width="5"/>`
        + `<path d="M128,226 C104,224 84,232 64,248 C88,244 104,250 118,252 C100,262 90,276 84,292 C108,276 128,268 152,262 Z" fill="${B}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`
        + `<path d="M210,232 C210,212 228,204 251,204 C274,204 292,212 292,232 V282 C292,294 284,302 272,302 H230 C218,302 210,294 210,282 Z" fill="${S}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M212,220 C150,214 136,234 140,256 C166,240 190,236 212,240" fill="${N}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`
        + `<path d="M238,250 H292" stroke="${K}" stroke-width="9"/><path d="M251,208 V300" stroke="#8C98AE" stroke-width="5"/>` + [[264, 270], [276, 270], [264, 284], [276, 284], [270, 277]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="${K}"/>`).join('') + ``
        + edge('M218,214 L208,166 L230,184 L251,154 L272,184 L294,166 L284,214 Z', Y, 7) + [[208, 166], [251, 154], [294, 166]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${C}" stroke="${K}" stroke-width="3.5"/>`).join('') + `<circle cx="251" cy="200" r="6" fill="#C8202F"/>`
        + `<path d="M286,330 L414,40" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M286,330 L414,40" stroke="${Y}" stroke-width="6" stroke-linecap="round"/><path d="M280,318 C296,312 306,320 304,336 C290,344 276,336 280,318 Z" fill="${S}" stroke="${K}" stroke-width="5"/>`
        + `<path d="M404,40 H460 V82 H404 Z" fill="${C}"/>` + flag + `<path d="M404,40 H460 V82 H404 Z" fill="none" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
      const speed = [[40, 300, 110], [20, 330, 90], [56, 270, 76]].map(([x, y, l]) => `<path d="M${x},${y} H${x + l}" stroke="${C}" stroke-width="7" stroke-linecap="round"/>`).join('');
      return edge(QUAD, A, 12) + clip('ch67', QUAD, `<path d="M374,82 C430,82 460,138 460,206 C460,270 436,306 390,326 L250,370 L110,326 C64,306 40,270 40,206 C40,138 70,82 126,82" fill="none" stroke="${C}" stroke-width="3" stroke-dasharray="14 12"/><path d="${IN}" fill="${G}" stroke="${C}" stroke-width="6"/><path d="M142,132 H358 C394,132 412,166 412,208 C412,250 392,272 364,284 L250,318 L136,284 C108,272 88,250 88,208 C88,166 106,132 142,132 Z" fill="${N}"/>${speed}`)
        + ``
        + tx('CHARLOTTE', 250, 104, 34, C, { font: SANS_F, ls: 6, len: 268 })
        + knight + wheel(118) + wheel(384) + car
        + tx('KNIGHTS', 344, 422, 36, N, { font: SANS_F, len: 168, line: C, w: 6 }); } };

  out['milwaukee_brewers_1967.png'] = { colors: ['#0A2351', '#B6922E'], about: 'The Braves left Milwaukee for Atlanta after the 1965 season, and the city went looking for things to be proud of. It found one on its south side, where the Mitchell Park Domes, three beehive-shaped glass conservatories, opened one by one from 1964 to 1967. The Brewers put them on the front of a lidded German beer stein, in relief, as the city\'s old breweries did their own buildings, with the club\'s name in script below and hops climbing around the foot.',
    svg: () => { const N = '#0A2351', Y = '#B6922E', P = '#A9B1BA', Pd = '#6E7680', C = '#F6EBD2', H = '#6FA34A', Hd = '#3F6E2A', L = '#BFE3EE';
      const BODY = 'M116,118 H364 L374,440 C374,452 366,458 354,458 H126 C114,458 106,452 106,440 Z';
      const handle = `<path data-edge="" d="M362,168 C432,164 472,196 472,270 C472,350 440,392 368,404 L366,366 C412,356 432,326 432,272 C432,222 410,204 364,206 Z" fill="${P}" stroke="${K}" stroke-width="10" stroke-linejoin="round"/><path d="M378,186 C430,190 452,220 452,270 C452,330 426,370 376,384" fill="none" stroke="#D5DBE1" stroke-width="5" stroke-linecap="round"/>`;
      const lid = edge('M100,124 C100,74 170,48 240,46 C310,48 380,74 380,124 Z', P, 10) + `<path d="M120,104 C150,80 330,80 360,104" fill="none" stroke="#D5DBE1" stroke-width="5"/>`
        + edge('M222,48 C222,22 258,22 258,48 Z', P, 8) + `<circle data-edge="" cx="240" cy="18" r="12" fill="${P}" stroke="${K}" stroke-width="7"/>`
        + edge('M352,92 L392,52 L414,62 L398,82 L376,120 Z', P, 8) + `<path d="M98,124 H382" stroke="${K}" stroke-width="10" stroke-linecap="round"/>`;
      const dome = (cx, by, w, h) => { const id = 'mk67d' + cx; const d = `M${cx - w / 2},${by} C${cx - w / 2},${by - h * 0.55} ${cx - w * 0.28},${by - h} ${cx},${by - h} C${cx + w * 0.28},${by - h} ${cx + w / 2},${by - h * 0.55} ${cx + w / 2},${by} Z`;
        const grid = Array.from({ length: 9 }, (_, i) => `<path d="M${cx - w / 2 + i * w / 8},${by} L${cx},${by - h}" stroke="${N}" stroke-width="2"/>`).join('') + Array.from({ length: 5 }, (_, i) => `<path d="M${cx - w / 2},${by - (i + 1) * h / 6} H${cx + w / 2}" stroke="${N}" stroke-width="2"/>`).join('');
        return `<path d="${d}" fill="${L}"/>` + clip(id, d, grid) + `<path d="${d}" fill="none" stroke="${N}" stroke-width="5" stroke-linejoin="round"/>`; };
      const panel = `<ellipse cx="240" cy="246" rx="104" ry="78" fill="${C}" stroke="${Y}" stroke-width="8"/>`
        + clip('mk67p', 'M136,246 A104,78 0 1 0 344,246 A104,78 0 1 0 136,246 Z', `<path d="M130,274 H350 V330 H130 Z" fill="#9CC48A"/>` + dome(186, 284, 74, 80) + dome(294, 284, 74, 80) + dome(240, 290, 98, 116) + `<path d="M130,288 H350" stroke="${N}" stroke-width="4"/>`);
      const hop = (x, y, r = 1) => `<g transform="translate(${x} ${y}) scale(${r})"><path d="M0,-18 C12,-18 14,-4 12,6 C8,16 4,20 0,22 C-4,20 -8,16 -12,6 C-14,-4 -12,-18 0,-18 Z" fill="${H}" stroke="${Hd}" stroke-width="3"/><path d="M-10,-4 Q0,2 10,-4 M-9,8 Q0,14 9,8" fill="none" stroke="${Hd}" stroke-width="2.5"/></g>`;
      const vine = `<path d="M120,442 C150,420 170,444 200,428 C230,412 250,440 280,426 C310,412 330,440 362,424" fill="none" stroke="${Hd}" stroke-width="4"/>` + [[138, 428], [196, 420], [252, 430], [312, 418], [352, 428]].map(([x, y]) => hop(x, y, 0.8)).join('');
      const inner = `<rect width="500" height="500" fill="${N}"/><path d="M100,118 H380 V170 H100 Z" fill="${Y}"/><path d="M100,170 H380" stroke="${K}" stroke-width="5"/>`
        + Array.from({ length: 6 }, (_, i) => `<path d="M${112 + i * 54},${400} V${458}" stroke="#14336E" stroke-width="3"/>`).join('') + `<path d="M100,398 H380 V412 H100 Z" fill="${Y}"/><path d="M100,412 H380 V470 H100 Z" fill="#E7D7A8"/>`;
      return handle + edge(BODY, N, 12) + clip('mk67', BODY, inner) + lid
        + tx('MILWAUKEE', 240, 156, 32, N, { ls: 4, len: 220 }) + panel
        + tx('Brewers', 242, 384, 92, Y, { font: SCRIPT, weight: 'normal', line: K, w: 9, len: 230 })
        + vine + `<path d="M106,440 C106,452 114,458 126,458 H354 C366,458 374,452 374,440" fill="none" stroke="${K}" stroke-width="12"/>`
        + edge('M94,458 H386 V478 C386,486 380,490 372,490 H108 C100,490 94,486 94,478 Z', Pd, 8); } };

  out['cape_town_penguins_1967.png'] = { colors: ['#EE9C21', '#111111'], about: 'Every second of January the Kaapse Klopse, the minstrel troupes of Cape Town\'s Coloured neighborhoods, march through the city in satin suits, boaters and parasols, a New Year carnival as old as the 1800s. The 1967 ring is striped like their satin, and the penguin marches in their kit under Table Mountain. Many of the troupes came from District Six, which the apartheid government declared a white area in February 1966; the forced removals of its people began in 1968.',
    svg: () => { const O = '#EE9C21', B = '#111111', C = '#FFF6E2', Sk = '#9FD3E6', M = '#5B6B8C', R = '#D0342C', Gr = '#2E8B57', Pu = '#7B3F9E';
      const ringD = 'M250,16 A234,234 0 1 0 250.1,16 Z';
      const satin = Array.from({ length: 48 }, (_, i) => { const a = i * 7.5; return `<path d="M250,250 L${(250 + 260 * Math.cos(a * Math.PI / 180)).toFixed(1)},${(250 + 260 * Math.sin(a * Math.PI / 180)).toFixed(1)} L${(250 + 260 * Math.cos((a + 7.5) * Math.PI / 180)).toFixed(1)},${(250 + 260 * Math.sin((a + 7.5) * Math.PI / 180)).toFixed(1)} Z" fill="${[O, C, R, C, Gr, C][i % 6]}"/>`; }).join('');
      const sequins = Array.from({ length: 48 }, (_, i) => { const a = (i * 7.5 + 3.75) * Math.PI / 180; return `<circle cx="${(250 + 216 * Math.cos(a)).toFixed(1)}" cy="${(250 + 216 * Math.sin(a)).toFixed(1)}" r="3.5" fill="${B}"/>`; }).join('');
      const houses = [[70, Pu], [116, '#F2C200'], [162, '#E85D8A'], [298, '#3FA7D6'], [344, Gr], [390, O]].map(([x, f]) => `<path d="M${x},${396} V${336} H${x + 18} L${x + 23},${326} L${x + 28},${336} H${x + 46} V${396} Z" fill="${f}" stroke="${B}" stroke-width="4" stroke-linejoin="round"/><rect x="${x + 8}" y="${350}" width="10" height="16" fill="${C}" stroke="${B}" stroke-width="2"/><rect x="${x + 28}" y="${350}" width="10" height="16" fill="${C}" stroke="${B}" stroke-width="2"/>`).join('');
      const centre = `<rect width="500" height="500" fill="${Sk}"/><path d="M60,300 C80,290 96,262 112,250 L136,236 H330 L356,250 C372,240 384,220 392,214 C402,226 410,262 440,300 V420 H60 Z" fill="${M}"/><path d="M136,236 H330" stroke="#E8EEF5" stroke-width="9" stroke-linecap="round"/><path d="M150,236 C170,228 200,226 230,232 C260,226 290,226 316,234" fill="none" stroke="#F4F7FA" stroke-width="7" stroke-linecap="round"/><path d="M150,300 L170,248 M200,300 L210,246 M260,300 L256,244 M310,300 L320,246" stroke="#46546F" stroke-width="4"/>${houses}<path d="M60,392 H440 V440 H60 Z" fill="#C9B48A"/>`;
      const parasol = `<path d="M312,212 L336,132" stroke="${B}" stroke-width="7" stroke-linecap="round"/><path d="M282,148 C296,96 376,94 388,146 Z" fill="${O}" stroke="${B}" stroke-width="6" stroke-linejoin="round"/>` + [[308, 146, 324, 106], [336, 146, 336, 100], [364, 146, 350, 106]].map(([x1, y1, x2, y2]) => `<path d="M${x1},${y1} L${x2},${y2}" stroke="${C}" stroke-width="9"/>`).join('') + `<path d="M282,148 C296,96 376,94 388,146 Z" fill="none" stroke="${B}" stroke-width="6" stroke-linejoin="round"/><circle cx="335" cy="96" r="6" fill="${B}"/>`;
      const peng = `<path d="M196,388 C176,330 182,262 210,226 C224,208 276,208 290,226 C318,262 324,330 304,388 Z" fill="${B}" stroke="${B}" stroke-width="6"/>`
        + `<path d="M216,384 C204,334 208,276 230,248 C242,240 258,240 270,248 C292,276 296,334 284,384 Z" fill="${C}"/>`
        + `<path d="M222,268 C232,290 268,290 278,268 L274,300 H226 Z" fill="${R}" stroke="${B}" stroke-width="3"/><path d="M234,300 V378 M266,300 V378" stroke="${O}" stroke-width="7"/><path d="M226,300 H274" stroke="${B}" stroke-width="3"/>`
        + `<path d="M204,256 C176,280 170,312 176,336 C190,318 200,300 210,284 Z" fill="${B}"/><path d="M296,254 C312,236 316,222 316,212" fill="none" stroke="${B}" stroke-width="18" stroke-linecap="round"/>`
        + `<circle cx="250" cy="196" r="40" fill="${B}"/><path d="M232,196 C232,176 268,176 268,196 C268,212 232,212 232,196 Z" fill="${C}"/><circle cx="242" cy="194" r="5" fill="${B}"/><circle cx="258" cy="194" r="5" fill="${B}"/><path d="M240,208 L250,226 L260,208 Z" fill="${O}" stroke="${B}" stroke-width="3" stroke-linejoin="round"/>`
        + `<path d="M196,166 C196,156 304,156 304,166 C304,174 196,174 196,166 Z" fill="#E9CF7E" stroke="${B}" stroke-width="5"/><path d="M216,164 V136 C216,130 284,130 284,136 V164 Z" fill="#E9CF7E" stroke="${B}" stroke-width="5" stroke-linejoin="round"/><path d="M216,150 H284 V162 H216 Z" fill="${R}"/>`
        + `<path d="M218,388 L202,400 H238 Z M282,388 L262,400 H298 Z" fill="${O}" stroke="${B}" stroke-width="4" stroke-linejoin="round"/>`;
      return `<circle data-edge="" cx="250" cy="250" r="236" fill="${B}" stroke="${K}" stroke-width="10"/>` + clip('ct67s', ringD, satin) + sequins
        + `<circle cx="250" cy="250" r="200" fill="${B}"/>` + arc('CAPE TOWN · 1871', 172, 30, C, { ls: 5 })
        + `<circle cx="250" cy="250" r="160" fill="${Sk}"/>` + clip('ct67', 'M90,250 A160,160 0 1 0 410,250 A160,160 0 1 0 90,250 Z', centre)
        + `<circle cx="250" cy="250" r="160" fill="none" stroke="${O}" stroke-width="6"/><g transform="translate(234 400) scale(0.8) translate(-250 -400)">` + parasol + peng + `</g>`
        + edge('M44,388 L92,372 L84,408 L102,432 L52,446 L62,418 Z', R, 8) + `<g transform="translate(500 0) scale(-1 1)">${edge('M44,388 L92,372 L84,408 L102,432 L52,446 L62,418 Z', R, 8)}</g>`
        + edge('M82,384 C170,410 330,410 418,384 L412,432 C330,458 170,458 88,432 Z', O, 9)
        + `<defs><path id="ct67r" d="M96,420 C176,444 324,444 404,420"/></defs><text font-family="${SANS_F}" font-weight="bold" font-size="34" fill="${B}" text-anchor="middle" letter-spacing="5"><textPath href="#ct67r" startOffset="50%">PENGUINS</textPath></text>`; } };

  out['paris_musketeers_1967.png'] = { colors: ['#13285E', '#C8102E'], about: 'The arms of Paris go back to the river merchants of the Middle Ages: a ship on the waves under a chief of golden lilies, with the motto Fluctuat nec mergitur, tossed by the waves but never sunk, made official in 1853. The 1967 crest is drawn as those arms, as a French football badge might be. Where the city wears a mural crown, the club wears a musketeer\'s plumed felt hat, and two rapiers cross behind the shield.',
    svg: () => { const N = '#13285E', R = '#C8102E', Y = '#E2B33F', C = '#FFFFFF', Sv = '#DDE3EA', Br = '#5A3A1E', Wv = '#9CC7E8';
      const SH = 'M92,148 H408 V320 C408,400 348,440 290,452 C270,456 258,462 250,474 C242,462 230,456 210,452 C152,440 92,400 92,320 Z';
      const lis = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0,-26 C10,-14 12,-2 4,10 L4,16 L-4,16 L-4,10 C-12,-2 -10,-14 0,-26 Z" fill="${Y}"/><path d="M-4,6 C-14,-8 -30,-4 -26,8 C-22,18 -10,14 -6,10 Z M4,6 C14,-8 30,-4 26,8 C22,18 10,14 6,10 Z" fill="${Y}"/><path d="M-14,14 H14 V20 H-14 Z" fill="${Y}"/><path d="M-4,20 L-8,30 H8 L4,20 Z" fill="${Y}"/></g>`;
      const rapier = flip(`<path d="M52,92 L404,452" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M52,92 L404,452" stroke="${Sv}" stroke-width="6" stroke-linecap="round"/><path d="M26,106 C18,80 42,62 70,68" fill="none" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M26,106 C18,80 42,62 70,68" fill="none" stroke="${Y}" stroke-width="6" stroke-linecap="round"/><path d="M38,58 L86,108" stroke="${K}" stroke-width="14" stroke-linecap="round"/><path d="M38,58 L86,108" stroke="${Y}" stroke-width="7" stroke-linecap="round"/><path d="M42,82 L20,60" stroke="${Br}" stroke-width="14" stroke-linecap="round"/><circle cx="16" cy="56" r="10" fill="${Y}" stroke="${K}" stroke-width="5"/>`);
      const ship = `<path d="M150,334 H350 L330,372 C300,384 200,384 170,372 Z" fill="${Sv}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M138,322 L156,334 M362,322 L344,334" stroke="${K}" stroke-width="6" stroke-linecap="round"/><path d="M160,350 H340" stroke="${K}" stroke-width="3"/>`
        + `<path d="M250,334 V226" stroke="${K}" stroke-width="7"/><path d="M196,240 C220,232 280,232 304,240 C312,270 312,300 304,322 C280,316 220,316 196,322 C188,300 188,270 196,240 Z" fill="${C}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>` + lis(250, 282, 1.15)
        + `<path d="M250,226 L286,214 L250,206 Z" fill="${N}" stroke="${K}" stroke-width="3"/>`;
      const waves = [388, 410, 432].map(y => `<path d="M80,${y} q22,-12 44,0 t44,0 t44,0 t44,0 t44,0 t44,0 t44,0 t44,0" fill="none" stroke="${Wv}" stroke-width="6" stroke-linecap="round"/>`).join('');
      const inner = `<rect width="500" height="500" fill="${R}"/>${ship}${waves}<path d="M0,148 H500 V214 H0 Z" fill="${N}"/>` + [130, 190, 250, 310, 370].map(x => lis(x, 182, 0.9)).join('') + `<path d="M0,214 H500" stroke="${Y}" stroke-width="6"/>`;
      const hat = edge('M70,146 C110,124 170,118 250,118 C330,118 390,124 430,146 C404,158 340,160 250,160 C160,160 96,158 70,146 Z', K, 7)
        + `<path data-edge="" d="M178,128 C172,82 200,56 250,54 C300,56 328,82 322,128 Z" fill="${K}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M180,118 C220,126 280,126 320,118 L322,104 C280,112 220,112 178,104 Z" fill="${R}"/>`
        + `<path data-edge="" d="M300,110 C330,70 380,40 440,34 C420,52 400,62 380,70 C410,66 436,74 452,88 C420,90 392,96 366,108 C390,112 406,122 414,138 C380,128 340,122 306,124 Z" fill="${C}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M308,118 C350,86 390,66 430,46 M330,116 C370,100 410,92 440,88" fill="none" stroke="#B8C2CC" stroke-width="3"/><circle cx="306" cy="116" r="10" fill="${Y}" stroke="${K}" stroke-width="4"/>`;
      return rapier + `<path data-edge="" d="${SH}" fill="none" stroke="${K}" stroke-width="24" stroke-linejoin="round"/>` + clip('pa67', SH, inner) + `<path d="${SH}" fill="none" stroke="${Y}" stroke-width="8" stroke-linejoin="round"/>`
        + hat
        + edge('M30,420 C150,458 350,458 470,420 L458,468 C340,490 160,490 42,468 Z', N, 8)
        + `<defs><path id="pa67r" d="M44,448 C160,478 340,478 456,448"/></defs><text font-family="${SERIF_F}" font-weight="bold" font-size="19" fill="${Y}" text-anchor="middle" letter-spacing="1.5"><textPath href="#pa67r" startOffset="50%">MOUSQUETAIRES · PARIS · 1871</textPath></text>`; } };

  out['berlin_bears_1967.png'] = { colors: ['#7DC3D9', '#091F40'], about: 'In 1950 sixteen million Americans signed the Crusade for Freedom and paid for a bell, modeled on the Liberty Bell, that was hung in the tower of Schöneberg Town Hall, West Berlin\'s city hall. It still rings every day at noon. On the square below it John F. Kennedy said "Ich bin ein Berliner" in June 1963, two years after the Wall cut the city in two. The 1967 crest is the Freedom Bell, cast with the Berlin bear, and the club\'s name in German around its lip.',
    svg: () => { const B = '#7DC3D9', N = '#091F40', Br = '#8C6A3A', Y = '#D9B25A', C = '#FFFFFF', R = '#C8202F';
      const BELL = 'M250,84 C196,84 162,112 158,160 C152,232 146,306 120,362 C108,388 82,402 62,410 C52,414 50,438 64,440 H436 C450,438 448,414 438,410 C418,402 392,388 380,362 C354,306 348,232 342,160 C338,112 304,84 250,84 Z';
      const yoke = edge('M150,20 H350 V58 H150 Z', Br, 9) + `<path d="M160,34 H340 M160,46 H340" stroke="#6B4E28" stroke-width="3"/>` + edge('M214,58 H286 V92 H214 Z', N, 8) + `<path d="M226,58 V92 M274,58 V92" stroke="${B}" stroke-width="4"/>`;
      const claws = (x, y, a) => [-0.5, 0, 0.5].map(d => `<path d="M${x},${y} l${(9 * Math.cos(a + d)).toFixed(1)},${(9 * Math.sin(a + d)).toFixed(1)}" stroke="${R}" stroke-width="3.5" stroke-linecap="round"/>`).join('');
      const bear = `<ellipse cx="266" cy="284" rx="44" ry="58" fill="${K}" transform="rotate(-14 266 284)"/>`
        + `<path d="M240,250 L196,240 M246,280 L200,286" stroke="${K}" stroke-width="20" stroke-linecap="round"/>` + claws(190, 239, Math.PI * 1.05) + claws(194, 287, Math.PI * 0.95)
        + `<path d="M256,324 L238,346 M284,326 L292,348" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M226,350 H248 M284,352 H306" stroke="${K}" stroke-width="12" stroke-linecap="round"/>` + claws(222, 352, Math.PI) + claws(310, 354, 0)
        
        + `<circle cx="236" cy="216" r="28" fill="${K}"/><circle cx="250" cy="194" r="10" fill="${K}"/><circle cx="250" cy="194" r="4" fill="#333"/><ellipse cx="208" cy="226" rx="20" ry="13" fill="${K}"/>`
        + `<circle cx="190" cy="221" r="5" fill="#333"/><circle cx="228" cy="208" r="4" fill="${C}"/><path d="M196,236 C200,246 210,246 214,238" fill="${R}"/>`;
      const inner = `<rect width="500" height="500" fill="${N}"/><path d="M0,0 H500 V500 H0 Z" fill="url(#bb67g)"/>`
        + `<path d="M0,128 H500 V138 H0 Z M0,170 H500 V176 H0 Z" fill="${B}"/>`
        + `<circle cx="250" cy="274" r="88" fill="${C}" stroke="${B}" stroke-width="8"/>` + bear
        + `<path d="M0,368 H500 V375 H0 Z" fill="${B}"/><path d="M0,380 H500 V500 H0 Z" fill="#0F2C58"/><path d="M0,380 H500" stroke="${B}" stroke-width="4"/>`;
      const waves = flip([[92, 220, 56], [70, 250, 76], [92, 290, 56]].map(([x, y, h]) => `<path d="M${x},${y - h / 2} C${x - 16},${y - h / 4} ${x - 16},${y + h / 4} ${x},${y + h / 2}" fill="none" stroke="${B}" stroke-width="8" stroke-linecap="round"/>`).join(''));
      return `<defs><linearGradient id="bb67g" x1="0" x2="1"><stop offset="0" stop-color="#091F40"/><stop offset="0.35" stop-color="#1B3E72"/><stop offset="0.55" stop-color="#14325F"/><stop offset="1" stop-color="#06162E"/></linearGradient></defs>`
        + yoke + `<circle data-edge="" cx="250" cy="466" r="20" fill="${Y}" stroke="${K}" stroke-width="8"/>` + edge(BELL, N, 12) + clip('bb67', BELL, inner)
        + `<path d="${BELL}" fill="none" stroke="${K}" stroke-width="12" stroke-linejoin="round"/>`
        + tx('1871', 250, 164, 26, B, { ls: 8, font: SANS_F })
        + tx('BERLINER BÄREN', 250, 424, 34, C, { ls: 3, len: 300 })
        + waves; } };

  // ---------- 1968 ----------
  out['torreón_algodoneros_1968.png'] = { colors: ['#FFC001', '#155918'], about: 'Mexico held the Olympic Games in October 1968, and Lance Wyman\'s graphics for them, letters and rings traced in parallel lines like Huichol yarn paintings and the op art of the day, ran on posters, stamps and pavements across the country. Torreón\'s 1968 badge is drawn in that style: an open cotton boll from the Laguna fields in rings of green and gold, the city\'s name in lined letters, and Algodoneros slanted across it, as the club has always had it.',
    svg: () => { const Y = '#FFC001', G = '#155918', C = '#FFFFFF', Cr = '#FFF8E6', Bn = '#7A4E22';
      const rings = Array.from({ length: 9 }, (_, i) => `<circle cx="250" cy="250" r="${222 - i * 14}" fill="none" stroke="${i % 2 ? Y : C}" stroke-width="7"/>`).join('');
      const lined = (s, x, y, size, o = {}) => [[30, G], [22, C], [14, G], [6, C]].map(([w, f]) => tx(s, x, y, size, G, { ...o, line: f, w })).join('') + tx(s, x, y, size, G, o);
      const lobe = (cx, cy, r) => [0, 1, 2].map(k => `<circle cx="${cx}" cy="${cy}" r="${r - k * 12}" fill="${k % 2 ? C : Cr}" stroke="${G}" stroke-width="5"/>`).join('');
      const boll = `<path d="M180,270 L150,320 L196,300 L210,344 L240,304 L262,346 L278,302 L306,342 L314,298 L356,318 L324,268 Z" fill="${Bn}" stroke="${G}" stroke-width="6" stroke-linejoin="round"/>`
        + lobe(196, 246, 46) + lobe(304, 246, 46) + lobe(250, 210, 52) + lobe(250, 264, 44);
      const BADGE = 'M250,14 A236,236 0 1 0 250.1,14 Z';
      return `<circle data-edge="" cx="250" cy="250" r="236" fill="${G}" stroke="${K}" stroke-width="12"/>` + `<circle cx="250" cy="250" r="226" fill="${Y}"/>` + clip('tr68', BADGE, rings)
        + `<circle cx="250" cy="250" r="96" fill="${G}"/>` + boll
        + `<defs><path id="tr68t" d="M86,250 A164,164 0 0 1 414,250"/></defs>` + [[26, G], [18, C], [10, G]].map(([w, f]) => `<text font-family="${SANS_F}" font-weight="bold" font-size="54" fill="${G}" text-anchor="middle" letter-spacing="6" stroke="${f}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"><textPath href="#tr68t" startOffset="50%">TORREÓN</textPath></text>`).join('') + `<text font-family="${SANS_F}" font-weight="bold" font-size="54" fill="${C}" text-anchor="middle" letter-spacing="6"><textPath href="#tr68t" startOffset="50%">TORREÓN</textPath></text>`
        + `<g transform="rotate(-9 250 360)">` + edge('M10,324 H490 L474,398 H26 Z', G, 10) + `<path d="M26,334 H474 M22,388 H478" stroke="${Y}" stroke-width="4"/>`
        + tx('Algodoneros', 250, 384, 66, C, { font: SCRIPT, weight: 'normal', line: K, w: 7, len: 396 }) + `</g>`
        + lined('1871', 250, 456, 38, { font: SANS_F, ls: 4 }); } };

  return out;
};
