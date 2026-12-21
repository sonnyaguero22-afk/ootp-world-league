// Club rebrands of 1966 (Dallas, Dubai, Sapporo, Osaka) and 1967 (Vancouver, Omaha). data/rebrands.json has the dates;
// logos/styles.json tags each mark's archetype. Each takes a different archetype and leans on its own place, as in
// logos/sixties.js: no pinned baseball, no shared banner. `data-edge` marks the outline the renderer trims to.
module.exports = ({ star }) => {
  const K = '#111', W = '#fff', out = {};
  const SERIF_F = 'DejaVu Serif, Georgia, serif', SANS_F = 'DejaVu Sans, Arial, sans-serif';
  const SCRIPT = 'Brush Script MT, Segoe Script, DejaVu Serif, serif', ARAB = 'DejaVu Sans, Segoe UI, sans-serif';
  const JA = 'WenQuanYi Zen Hei, Yu Gothic, Meiryo, sans-serif';
  const tx = (s, x, y, size, fill, o = {}) => `<text x="${x}" y="${y}" font-family="${o.font || SERIF_F}" font-weight="${o.weight || 'bold'}"${o.italic ? ' font-style="italic"' : ''} font-size="${size}" fill="${fill}" text-anchor="${o.anchor || 'middle'}"${o.ls ? ` letter-spacing="${o.ls}"` : ''}${o.len ? ` textLength="${o.len}" lengthAdjust="spacingAndGlyphs"` : ''}${o.line ? ` stroke="${o.line}" stroke-width="${o.w || 8}" paint-order="stroke" stroke-linejoin="round"` : ''}>${s}</text>`;
  const edge = (d, fill, w = 12, stroke = K) => `<path data-edge="" d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  let arcN = 0;
  const arc = (s, r, size, fill, o = {}) => { const id = 'r66_' + arcN++, cx = o.cx || 250, cy = o.cy || 250;
    const d = o.bottom ? `M${cx - r},${cy} A${r},${r} 0 0 0 ${cx + r},${cy}` : `M${cx - r},${cy} A${r},${r} 0 0 1 ${cx + r},${cy}`;
    return `<defs><path id="${id}" d="${d}"/></defs><text font-family="${o.font || SERIF_F}" font-weight="bold" font-size="${size}" fill="${fill}" letter-spacing="${o.ls == null ? 4 : o.ls}" text-anchor="middle"><textPath href="#${id}" startOffset="50%">${s}</textPath></text>`; };
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const star8 = (cx, cy, r, fill, stroke = 'none', sw = 0) => { const s = r * 0.72;
    return `<g fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"><rect x="${cx - s}" y="${cy - s}" width="${2 * s}" height="${2 * s}"/><rect x="${cx - s}" y="${cy - s}" width="${2 * s}" height="${2 * s}" transform="rotate(45 ${cx} ${cy})"/></g>`; };

  // ---------- 1966 ----------
  // Texas, drawn from longitude and latitude; Dallas sits up in its northeast corner.
  const TX = [[-103.04, 36.5], [-100.0, 36.5], [-100.0, 34.56], [-99.6, 34.38], [-99.2, 34.33], [-98.6, 34.15], [-98.1, 34.13], [-97.6, 33.9], [-97.2, 33.75], [-96.6, 33.85], [-96.0, 33.85], [-95.5, 33.88], [-95.0, 33.85], [-94.5, 33.62], [-94.04, 33.55], [-94.04, 33.0], [-94.04, 31.99], [-93.85, 31.6], [-93.55, 31.18], [-93.7, 30.6], [-93.72, 30.05], [-93.85, 29.7], [-94.6, 29.5], [-95.0, 29.2], [-95.6, 28.75], [-96.4, 28.4], [-96.9, 28.05], [-97.2, 27.6], [-97.4, 27.0], [-97.3, 26.5], [-97.15, 25.95], [-97.6, 25.92], [-98.2, 26.1], [-98.8, 26.37], [-99.2, 26.9], [-99.5, 27.5], [-99.9, 27.9], [-100.3, 28.4], [-100.7, 29.1], [-101.2, 29.6], [-101.7, 29.75], [-102.3, 29.88], [-102.7, 29.7], [-102.9, 29.25], [-103.2, 28.98], [-103.6, 29.2], [-104.0, 29.35], [-104.5, 29.7], [-104.7, 30.2], [-105.0, 30.7], [-105.6, 31.1], [-106.2, 31.5], [-106.53, 31.78], [-106.62, 32.0], [-103.06, 32.0]];
  const txP = ([lon, lat]) => [24 + (lon + 106.65) * 0.857 * 40.5, 38 + (36.5 - lat) * 40.5];
  const txPath = 'M' + TX.map(p => txP(p).map(v => v.toFixed(1)).join(',')).join(' L') + ' Z';
  out['dallas_rangers_1966.png'] = { colors: ['#005933', '#D8C18D'], about: 'Dallas spent the 1960s turning itself into a big-league city, and the Rangers\' 1966 crest is the whole of Texas, drawn to the map, with the club\'s cinco peso star pinned where Dallas sits on the Trinity River. The Texas Rangers carried that badge, a star cut from a silver five-peso coin, and it has been the club\'s since 1871. The name runs across the state in a slab-serif poster face, with the year in the Panhandle.',
    svg: () => { const G = '#005933', D = '#00391F', S = '#D8C18D', C = '#FFF8E6', B = '#6FA8C8';
      const [dx, dy] = txP([-96.8, 32.78]), [gx, gy] = txP([-94.8, 29.3]);
      const inset = `<g transform="translate(250 250) scale(0.93) translate(-250 -250)"><path d="${txPath}" fill="none" stroke="${S}" stroke-width="5" stroke-dasharray="14 6" stroke-linejoin="round"/></g>`;
      const river = `<path d="M${dx - 34},${dy - 10} C${dx - 10},${dy + 6} ${dx + 6},${dy + 34} ${dx + 18},${dy + 70} C${dx + 30},${dy + 108} ${gx - 30},${gy - 50} ${gx},${gy}" fill="none" stroke="${B}" stroke-width="6" stroke-linecap="round"/>`;
      const hills = `<path d="M70,240 C110,226 150,232 190,222 M60,262 C100,250 140,256 176,246" fill="none" stroke="${D}" stroke-width="5" stroke-linecap="round" opacity="0.6"/>`;
      const peso = `<circle cx="${dx}" cy="${dy}" r="58" fill="${S}" stroke="${K}" stroke-width="7"/><circle cx="${dx}" cy="${dy}" r="47" fill="none" stroke="#9C8550" stroke-width="3" stroke-dasharray="3 5"/>` + star(dx, dy + 3, 46, G) + `<circle cx="${dx}" cy="${dy + 3}" r="7" fill="${S}"/>`;
      return edge(txPath, G, 13) + inset + river + peso
        + tx('1871', 204, 110, 28, S, { font: SANS_F, ls: 3 }) + `<path d="M172,124 H236" stroke="${S}" stroke-width="4"/>`
        + tx('RANGERS', 238, 322, 92, C, { len: 370, line: K, w: 14 }) + `<path d="M64,342 H414" stroke="${S}" stroke-width="6"/>`
        + tx('DALLAS', 232, 384, 32, S, { font: SANS_F, ls: 10 }); } };

  out['dubai_falcons_1966.png'] = { colors: ['#233F94', '#D8C18D'], about: 'In 1966 Dubai struck oil offshore at the Fateh field, and the money that followed would remake the town on the Creek. The Falcons\' new badge is a falcon\'s head cut in clean modern planes, inside the eight-pointed star of Gulf badges, ringed with the red and black triangles of al-sadu, the Bedouin women\'s weaving. The name runs in Arabic over the top (صقور دبي) and English along the bottom.',
    svg: () => { const N = '#233F94', S = '#D8C18D', DN = '#14275E', R = '#B3282D', C = '#FFF6E2';
      const sadu = Array.from({ length: 48 }, (_, i) => { const a = i * Math.PI / 24, a2 = (i + 0.5) * Math.PI / 24, a3 = (i + 1) * Math.PI / 24;
        const p = (r, t) => `${(250 + r * Math.sin(t)).toFixed(1)},${(250 - r * Math.cos(t)).toFixed(1)}`;
        return `<path d="M${p(152, a)} L${p(172, a2)} L${p(152, a3)} Z" fill="${i % 2 ? K : R}"/><path d="M${p(172, a)} L${p(152, a2)} L${p(172, a3)} Z" fill="${C}"/>`; }).join('');
      const head = `<path d="M318,346 C322,290 312,226 282,196 C258,172 222,166 198,180 C182,190 170,200 162,208 C150,212 140,222 138,236 C138,246 144,252 150,248 C150,240 156,234 164,236 C174,244 186,250 200,252 C214,282 206,316 192,346 Z" fill="${C}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`
        + `<path d="M198,180 C222,166 258,172 282,196 C304,218 316,262 318,300 C298,262 270,236 236,222 C222,214 206,212 192,214 C186,204 188,190 198,180 Z" fill="${DN}"/>`
        + [[262,274],[290,268],[244,304],[276,300],[302,296],[262,330],[292,328]].map(([x,y]) => `<path d="M${x - 10},${y - 6} L${x},${y + 4} L${x + 10},${y - 6}" fill="none" stroke="${DN}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`).join('')
        + `<path d="M186,226 C198,236 206,260 204,288 C196,272 186,252 180,234 Z" fill="${DN}"/>`
        + `<path d="M162,208 C150,212 140,222 138,236 C138,246 144,252 150,248 C150,240 156,234 164,236 Z" fill="#3B3B3B"/><path d="M162,208 C168,206 174,210 176,218 C172,226 166,232 164,236 C160,226 158,216 162,208 Z" fill="#F2B632"/>`
        + `<circle cx="194" cy="204" r="13" fill="#F2B632" stroke="${K}" stroke-width="4"/><circle cx="195" cy="204" r="7" fill="${K}"/><circle cx="192" cy="201" r="2.5" fill="${W}"/>`;
      return edge('M250,14 A236,236 0 1 1 249.9,14 Z', N, 12) + `<circle cx="250" cy="250" r="176" fill="${C}" stroke="${K}" stroke-width="5"/>` + sadu
        + `<circle cx="250" cy="250" r="152" fill="${N}" stroke="${K}" stroke-width="5"/>`
        + star8(250, 252, 142, 'none', S, 6) + star8(250, 252, 124, DN) + head
        + arc('صقور دبي', 196, 48, S, { font: ARAB, ls: 0, cy: 254 }) + arc('DUBAI FALCONS', 210, 32, S, { bottom: true, font: SANS_F, ls: 6, cy: 246 })
        + star8(36, 250, 13, S) + star8(464, 250, 13, S); } };

  out['spporo_fighters_1966.png'] = { colors: ['#0071BC', '#EE9C21'], about: 'In April 1966 Sapporo won the 1972 Winter Olympics, the first ever held in Asia. The Fighters\' new mark is in the bold sans-serif Japanese clubs took up in the 1960s, beside the five-pointed star of the Kaitakushi, the colonial office that founded the city in 1869, which still shines on the Clock Tower and on Sapporo\'s beer. Mount Moiwa stands behind it under falling snow, with the city\'s name in kanji (札幌).',
    svg: () => { const B = '#0071BC', O = '#EE9C21', DB = '#004C82', LB = '#5FA8DC';
      const TILE = 'M66,52 H434 Q458,52 458,76 V424 Q458,448 434,448 H66 Q42,448 42,424 V76 Q42,52 66,52 Z';
      const snow = [[80, 90], [118, 70], [270, 84], [300, 120], [90, 180], [66, 250], [282, 210], [210, 70], [170, 102], [262, 268], [104, 296], [240, 304]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 4 : 6}" fill="${W}" opacity="0.85"/>`).join('');
      const moiwa = `<path d="M42,300 L110,232 L150,252 L210,186 L250,214 L300,170 L330,196 V320 H42 Z" fill="${LB}"/><path d="M210,186 L232,202 L222,210 L210,200 L196,212 Z M300,170 L316,184 L306,190 Z" fill="${W}"/>`;
      const big = star(176, 208, 108, O).replace(/fill="[^"]*"/, `fill="${O}" stroke="${K}" stroke-width="8" stroke-linejoin="round"`);
      const inner = star(176, 208, 62, 'none').replace(/fill="none"/, `fill="none" stroke="${W}" stroke-width="7" stroke-linejoin="round"`);
      return edge(TILE, B, 12) + clip('sp66', TILE, moiwa + snow) + big + inner
        + `<path d="M334,78 V318" stroke="${W}" stroke-width="4" opacity="0.6"/>`
        + `<text x="398" y="186" font-family="${JA}" font-weight="bold" font-size="104" fill="${W}" text-anchor="middle">札</text><text x="398" y="300" font-family="${JA}" font-weight="bold" font-size="104" fill="${W}" text-anchor="middle">幌</text>`
        + `<rect x="42" y="330" width="416" height="84" fill="${W}"/><path d="M42,330 H458 M42,414 H458" stroke="${K}" stroke-width="6"/><rect x="42" y="342" width="416" height="6" fill="${O}"/><rect x="42" y="396" width="416" height="6" fill="${O}"/>`
        + tx('FIGHTERS', 250, 393, 58, B, { font: SANS_F, len: 380 })
        + tx('SAPPORO · 1871', 250, 438, 20, W, { font: SANS_F, ls: 6 }); } };

  out['osaka_buffaloes_1966.png'] = { colors: ['#203468', '#A1A9AD'], about: 'Osaka\'s emblem since 1894 is the miotsukushi, the post that marked the safe channel into its harbor, and the city had just won Expo \'70. The 1966 mark is the buffalo alone, charging out of Osaka Bay past the channel marker, in the flat, fast lines of Japanese graphic design of the day, with a red seal for the city (大阪) and the name in script along the water.',
    svg: () => { const N = '#203468', G = '#A1A9AD', DN = '#121E40', R = '#C8202F', C = '#F4F2EC', LB = '#C9D3DF';
      const DISC = 'M250,52 A196,196 0 1 1 249.9,52 Z';
      const waves = [330, 362, 394, 426].map((y, i) => `<path d="M40,${y} ${Array.from({ length: 9 }, (_, k) => `q24,-${16 - i * 2} 48,0`).join(' ')}" fill="none" stroke="${i % 2 ? N : '#4D6796'}" stroke-width="7"/>`).join('');
      const mio = `<g stroke="${N}" stroke-width="14" stroke-linecap="round"><path d="M352,330 V178"/><path d="M318,140 L386,206 M386,140 L318,206"/></g><path d="M340,330 H364" stroke="${N}" stroke-width="8"/>`;
      const sun = `<circle cx="250" cy="250" r="170" fill="${C}"/><circle cx="250" cy="250" r="170" fill="none" stroke="${LB}" stroke-width="18"/>`;
      const BISON = 'M70,286 C62,266 70,246 86,236 C88,210 104,188 130,176 C158,138 210,112 266,118 C326,124 370,156 392,192 C412,204 424,222 428,246 C432,264 428,282 420,296 L432,340 L448,360 L426,364 L404,326 C388,318 372,314 356,316 L346,356 L334,374 L314,372 L326,338 L318,316 C292,320 262,320 238,316 L208,352 L186,376 L168,368 L192,328 L176,312 L130,340 L98,346 L96,360 L82,350 L88,334 L132,310 C118,312 104,312 94,306 C82,302 74,296 70,286 Z';
      const mane = `<path d="M126,180 C156,140 210,114 266,118 C256,138 258,160 246,176 C254,196 240,210 248,228 C236,244 246,262 232,276 C220,296 204,304 186,312 C160,318 132,312 112,300 Z" fill="${G}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`
        + `<path d="M160,164 C172,180 176,196 172,214 M196,138 C208,158 212,180 206,200 M228,126 C236,150 236,170 230,188 M190,240 C204,256 206,274 200,290 M150,250 C160,268 162,286 156,300" fill="none" stroke="#6E777C" stroke-width="5" stroke-linecap="round"/>`
        + `<path d="M276,150 C316,154 352,172 380,200" fill="none" stroke="#3D5590" stroke-width="6" stroke-linecap="round"/>`;
      const horn = `<path d="M114,214 C96,196 94,170 110,150 C112,174 122,194 138,210 Z" fill="${C}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
      const face = `<path d="M140,206 C124,194 98,194 84,210 C68,228 60,256 60,282 C60,298 72,306 86,304 C102,302 114,292 122,278 C136,258 146,232 140,206 Z" fill="${N}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`
        + `<path d="M92,300 C96,330 112,348 134,350 C126,332 124,312 126,294 Z" fill="${G}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`
        + `<circle cx="104" cy="238" r="8" fill="${C}"/><circle cx="102" cy="239" r="4" fill="${R}"/><path d="M88,226 L116,232" stroke="${K}" stroke-width="4" stroke-linecap="round"/><ellipse cx="72" cy="284" rx="5" ry="3.5" fill="${K}"/>`;
      const dust = `<path d="M446,262 H468 M450,284 H474 M444,306 H462" stroke="${G}" stroke-width="7" stroke-linecap="round"/>`;
      const seal = `<rect x="60" y="64" width="86" height="86" rx="8" fill="${R}" stroke="${K}" stroke-width="5" transform="rotate(-6 103 107)"/><text x="103" y="100" font-family="${JA}" font-weight="bold" font-size="36" fill="${C}" text-anchor="middle" transform="rotate(-6 103 107)">大</text><text x="103" y="138" font-family="${JA}" font-weight="bold" font-size="36" fill="${C}" text-anchor="middle" transform="rotate(-6 103 107)">阪</text>`;
      return `<rect data-edge="" x="30" y="40" width="450" height="444" fill="none"/>` + edge(DISC, LB, 12) + sun + clip('os66', 'M250,80 A170,170 0 1 1 249.9,80 Z', waves) + mio
        + edge(BISON, N, 10) + mane + horn + face + dust + seal
        + tx('Buffaloes', 256, 446, 96, W, { font: SCRIPT, weight: 'normal', line: N, w: 16, len: 300 }); } };

  // ---------- 1967 ----------
  out['vancouver_canadians_1967.png'] = { colors: ['#D50032', '#FFFFFF'], about: 'For Canada\'s centennial in 1967 the Canadians took the shape of a copper, the shield-shaped plaque of beaten copper that the peoples of the Northwest Coast gave away at potlatches as the greatest of gifts. On its face is the club\'s orca in formline, the art of the Haida and their neighbours, and below the T-shaped ridge is the maple leaf of Canada\'s new flag, raised in 1965.',
    svg: () => { const R = '#D50032', DR = '#8E0022', C = '#FFF8F2', CU = '#C9784A';
      const COPPER = 'M86,46 C176,26 324,26 414,46 L382,250 L362,262 L378,456 L122,456 L138,262 L118,250 Z';
      const FACE = 'M108,62 C186,46 314,46 392,62 L366,232 L134,232 Z';
      const orca = `<path d="M128,196 C150,130 220,96 292,108 C330,114 360,132 376,156 C352,150 330,152 310,160 L342,206 L300,176 C272,190 240,200 206,200 C178,200 150,200 128,196 Z" fill="${K}"/>`
        + `<path d="M246,112 C246,86 238,70 226,58 C254,66 272,88 280,108 Z" fill="${K}"/>`
        + `<path d="M150,190 C176,180 210,178 236,184 C212,196 178,200 150,190 Z" fill="${C}"/>`
        + `<path d="M236,140 C260,128 290,128 306,140 C292,156 262,160 236,152 Z" fill="${C}" stroke="${K}" stroke-width="3"/><ellipse cx="272" cy="144" rx="18" ry="8" fill="${R}"/>`
        + `<path d="M170,150 C178,134 198,130 210,140 C204,156 184,160 170,150 Z" fill="${R}"/><ellipse cx="190" cy="146" rx="9" ry="6" fill="${K}"/><circle cx="190" cy="146" r="3" fill="${C}"/>`
        + `<path d="M228,196 C238,214 246,226 262,232 C246,232 228,222 216,200 Z" fill="${R}" stroke="${K}" stroke-width="3"/>`
        + `<path d="M134,184 C140,178 148,176 156,178" fill="none" stroke="${R}" stroke-width="4" stroke-linecap="round"/>`
        + `<path d="M310,160 L342,206 L300,176 Z" fill="${K}"/><path d="M318,168 L330,190 L310,176 Z" fill="${R}"/>`;
      const leaf = `<path d="M250,318 L262,346 L282,336 L276,374 L300,352 L306,368 L330,362 L322,388 L334,394 L298,422 L304,436 L254,430 L256,460 L244,460 L246,430 L196,436 L202,422 L166,394 L178,388 L170,362 L194,368 L200,352 L224,374 L218,336 L238,346 Z" fill="${C}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`;
      return edge(COPPER, R, 12) + `<path d="${FACE}" fill="${C}" stroke="${K}" stroke-width="5"/>` + clip('va67', FACE, orca)
        + `<path d="M118,250 L138,262 H362 L382,250 Z" fill="${DR}"/><rect x="96" y="232" width="308" height="62" fill="${K}"/>`
        + tx('CANADIANS', 250, 280, 50, C, { font: SANS_F, len: 288 })
        + clip('va67b', 'M138,294 H362 L378,456 H122 Z', `<path d="M250,294 V456" stroke="${DR}" stroke-width="10"/>` + `<g transform="translate(250 404) scale(0.74) translate(-250 -392)">${leaf}</g>`)
        + tx('VANCOUVER', 250, 330, 24, C, { font: SANS_F, ls: 6 }); } };

  out['omaha_storm_chasers_1967.png'] = { colors: ['#002D72', '#85714D'], about: 'Omaha\'s storm chasers of the 1960s had a new tool: weather radar, which showed a supercell\'s hook echo, the curl of rain wrapped around a tornado, minutes before it touched down. The 1967 crest is a radar console of the day, the hook coming in from the southwest on its green scope, with the club\'s name in script across the panel.',
    svg: () => { const N = '#002D72', G = '#85714D', DN = '#001A44', SC = '#0B2A1A', GR = '#3FD36B', C = '#F6EEDC';
      const CON = 'M92,16 H408 Q440,16 444,48 L466,420 Q468,456 432,456 H68 Q32,456 34,420 L56,48 Q60,16 92,16 Z';
      const rings = [40, 80, 120].map(r => `<circle cx="250" cy="200" r="${r}" fill="none" stroke="${GR}" stroke-width="2.5" opacity="0.6"/>`).join('') + `<path d="M250,44 V356 M94,200 H406" stroke="${GR}" stroke-width="2" opacity="0.5"/>`;
      const ticks = Array.from({ length: 36 }, (_, i) => { const a = i * Math.PI / 18, r1 = 150, r2 = i % 3 ? 144 : 136; return `<path d="M${250 + r1 * Math.sin(a)},${200 - r1 * Math.cos(a)} L${250 + r2 * Math.sin(a)},${200 - r2 * Math.cos(a)}" stroke="${G}" stroke-width="3"/>`; }).join('');
      const sweep = `<path d="M250,200 L${250 + 156 * Math.sin(2.2)},${200 - 156 * Math.cos(2.2)} A156,156 0 0 0 ${250 + 156 * Math.sin(1.4)},${200 - 156 * Math.cos(1.4)} Z" fill="${GR}" opacity="0.22"/><path d="M250,200 L${250 + 156 * Math.sin(2.2)},${200 - 156 * Math.cos(2.2)}" stroke="#A6FFB9" stroke-width="4"/>`;
      const hook = `<path d="M150,250 C170,190 230,150 300,150 C350,152 372,184 360,214 C350,240 318,250 300,236 C318,232 330,218 326,204 C320,184 290,180 266,194 C236,212 210,246 196,282 C180,300 152,286 150,250 Z" fill="#2FAE4E"/>`
        + `<path d="M184,240 C204,206 240,180 288,174 C320,172 338,190 332,206 C320,194 296,192 274,204 C246,220 224,246 212,270 C200,276 184,262 184,240 Z" fill="#F2D84B"/>`
        + `<path d="M222,222 C240,202 266,190 292,188 C276,198 262,210 250,224 C240,236 226,236 222,222 Z" fill="#E2412E"/><circle cx="312" cy="216" r="7" fill="#C2185B"/>`;
      const knobs = [70, 430].map(x => `<circle cx="${x}" cy="432" r="13" fill="${G}" stroke="${K}" stroke-width="5"/><path d="M${x},432 L${x + 7},422" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`).join('');
      return edge(CON, N, 12) + `<path d="M78,36 H422 L438,330 H62 Z" fill="${DN}" stroke="${G}" stroke-width="5" stroke-linejoin="round"/>`
        + `<circle cx="250" cy="200" r="160" fill="#2B2B2B" stroke="${K}" stroke-width="6"/>` + ticks
        + clip('om67', 'M250,56 A144,144 0 1 1 249.9,56 Z', `<rect width="500" height="500" fill="${SC}"/>` + rings + hook + sweep) + `<circle cx="250" cy="200" r="144" fill="none" stroke="${K}" stroke-width="4"/>`
        + `<circle cx="250" cy="200" r="5" fill="${C}"/>`
        + tx('Storm Chasers', 250, 404, 104, C, { font: SCRIPT, weight: 'normal', line: K, w: 12, len: 360 })
        + `<path d="M120,420 C200,432 300,432 380,420" fill="none" stroke="${G}" stroke-width="6" stroke-linecap="round"/>` + knobs
        + tx('OMAHA · 1871', 250, 446, 20, G, { font: SANS_F, ls: 5 }); } };

  return out;
};
