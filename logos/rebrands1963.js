// Club redesigns due in 1963 and 1964 (data/rebrands.json has the dates; logos/styles.json tags each mark's archetype).
// Each takes a different archetype and leans on its own place, as in logos/sixties.js. `data-edge` marks the outline
// the renderer trims to.
module.exports = ({ star }) => {
  const K = '#111', W = '#fff', out = {};
  const SERIF_F = 'DejaVu Serif, Georgia, serif', SANS_F = 'DejaVu Sans, Arial, sans-serif';
  const SCRIPT = 'Brush Script MT, Segoe Script, DejaVu Serif, serif', ARAB = 'DejaVu Sans, Segoe UI, sans-serif';
  const tx = (s, x, y, size, fill, o = {}) => `<text x="${x}" y="${y}" font-family="${o.font || SERIF_F}" font-weight="${o.weight || 'bold'}"${o.italic ? ' font-style="italic"' : ''} font-size="${size}" fill="${fill}" text-anchor="${o.anchor || 'middle'}"${o.ls ? ` letter-spacing="${o.ls}"` : ''}${o.len ? ` textLength="${o.len}" lengthAdjust="spacingAndGlyphs"` : ''}${o.line ? ` stroke="${o.line}" stroke-width="${o.w || 8}" paint-order="stroke" stroke-linejoin="round"` : ''}>${s}</text>`;
  const edge = (d, fill, w = 12, stroke = K) => `<path data-edge="" d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const flip = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  let arcN = 0;
  const arc = (s, r, size, fill, o = {}) => { const id = 'r63x' + arcN++, cx = o.cx || 250, cy = o.cy || 250;
    const d = o.bottom ? `M${cx - r},${cy} A${r},${r} 0 0 0 ${cx + r},${cy}` : `M${cx - r},${cy} A${r},${r} 0 0 1 ${cx + r},${cy}`;
    return `<defs><path id="${id}" d="${d}"/></defs><text font-family="${o.font || SERIF_F}" font-weight="bold" font-size="${size}" fill="${fill}"${o.ls === 0 ? '' : ` letter-spacing="${o.ls || 4}"`} text-anchor="middle"><textPath href="#${id}" startOffset="50%">${s}</textPath></text>`; };
  const along = (s, d, size, fill, o = {}) => { const id = 'r63p' + arcN++;
    return `<defs><path id="${id}" d="${d}"/></defs><text font-family="${o.font || SERIF_F}" font-weight="bold" font-size="${size}" fill="${fill}" letter-spacing="${o.ls || 2}" text-anchor="middle"><textPath href="#${id}" startOffset="50%">${s}</textPath></text>`; };
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const pt = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)].map(v => v.toFixed(1)).join(',');

  // ---------- 1963 ----------
  out['são_paulo_jaguares_1963.png'] = { colors: ['#B50514', '#000000'], about: 'In 1952 a group of São Paulo painters, the Grupo Ruptura, launched Brazilian concrete art: pictures made only of flat color, straight lines and arcs, and the city\'s posters and record sleeves soon looked the same. The 1963 mark builds the jaguar that way, a head of hard angles with its rosettes broken into quarter-circles, and needs no more than the club\'s name under it. It was the last mark of a free Brazil for twenty years: the army took power in April 1964.',
    svg: () => { const R = '#B50514', D = '#6E0009', Y = '#F2B630', C = '#FFF6EA';
      const HEAD = 'M250,64 L316,86 L356,28 L392,122 L436,206 L420,300 L352,366 L250,396 L148,366 L80,300 L64,206 L108,122 L144,28 L184,86 Z';
      const ros = (x, y, r) => [0, 1, 2, 3].map(k => { const a1 = k * 90 + 12, a2 = k * 90 + 78; return `<path d="M${pt(x, y, r, a1)} A${r},${r} 0 0 1 ${pt(x, y, r, a2)}" fill="none" stroke="${K}" stroke-width="${(r * 0.42).toFixed(1)}"/>`; }).join('') + `<circle cx="${x}" cy="${y}" r="${(r * 0.36).toFixed(1)}" fill="${D}"/>`;
      const half = `<path d="M146,56 L126,118 L174,96 Z" fill="${K}"/><path d="M146,56 L138,92" stroke="${C}" stroke-width="4"/>`
        + ros(206, 128, 15) + ros(168, 164, 13) + ros(124, 214, 15) + ros(104, 262, 12) + ros(140, 298, 14) + ros(178, 336, 11)
        + `<path d="M130,184 L236,206 L232,218 L134,198 Z" fill="${K}"/>`
        + `<path d="M146,212 L232,230 L210,256 Z" fill="${Y}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M196,222 L204,224 L200,246 L194,242 Z" fill="${K}"/>`
        + `<path d="M210,258 L200,300" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`
        + [[214, 318], [200, 330], [222, 336], [206, 348]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="${K}"/>`).join('')
        + `<path d="M196,326 L120,312 M198,342 L126,348" stroke="${C}" stroke-width="3"/>`;
      const MUZ = 'M250,236 L302,300 L292,352 L250,376 L208,352 L198,300 Z';
      return edge(HEAD, R, 12) + clip('sp63', HEAD, `<path d="M250,0 H500 V500 H250 Z" fill="#A00411"/><path d="M250,40 V240" stroke="${D}" stroke-width="5"/>`)
        + flip(half) + `<path d="${MUZ}" fill="${C}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>` + flip([[226, 318], [214, 330], [232, 338]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="${K}"/>`).join(''))
        + `<path d="M220,280 H280 L250,316 Z" fill="${K}"/><path d="M250,316 V334 M250,334 L226,348 M250,334 L274,348" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M232,368 L250,388 L268,368" fill="${K}"/>`
        + ros(250, 110, 13)
        + edge('M62,412 H438 L424,490 H76 Z', K, 10) + `<path d="M74,420 H426" stroke="${R}" stroke-width="5"/>`
        + tx('JAGUARES', 250, 460, 44, C, { font: SANS_F, len: 318, ls: 2 }) + tx('SÃO PAULO · 1871', 250, 482, 17, Y, { font: SANS_F, ls: 5 }); } };

  out['manchester_bees_1963.png'] = { colors: ['#FCB713', '#000000'], about: 'Manchester\'s arms were granted in 1842: a ship in full sail for the trade of the city and the Ship Canal, the three gold bends of the old lords of the manor, and for a crest a globe strewn with bees, the industry of Manchester going out to the world. In 1963, as English clubs began to wear their cities\' arms on the shirt, the Bees took the whole achievement in black and gold, with two of their own bees holding up the shield.',
    svg: () => { const Y = '#FCB713', D = '#9A6A00', C = '#FFF8E2', L = '#E8EEF2';
      const SH = 'M110,138 H390 V284 C390,356 332,398 250,414 C168,398 110,356 110,284 Z';
      const ship = `<path d="M166,210 H334 L316,228 H184 Z" fill="${K}"/>` + [[202, 158, 30], [250, 146, 40], [298, 158, 30]].map(([x, top, w]) => `<path d="M${x},208 V${top - 8}" stroke="${K}" stroke-width="4"/><path d="M${x - w / 2},${top} C${x - w / 2 + 6},${top + 12} ${x - w / 2 + 6},${top + 18} ${x - w / 2},${top + 24} H${x + w / 2} C${x + w / 2 + 6},${top + 18} ${x + w / 2 + 6},${top + 12} ${x + w / 2},${top} Z M${x - w / 2 + 2},${top + 28} C${x - w / 2 + 8},${top + 38} ${x - w / 2 + 8},${top + 42} ${x - w / 2 + 2},${top + 48} H${x + w / 2 - 2} C${x + w / 2 + 6},${top + 42} ${x + w / 2 + 6},${top + 38} ${x + w / 2 - 2},${top + 28} Z" fill="${C}" stroke="${K}" stroke-width="3"/>`).join('')
        + `<path d="M250,138 L254,148 H246 Z" fill="${K}"/><path d="M160,234 q15,-8 30,0 t30,0 t30,0 t30,0 t30,0 t30,0" fill="none" stroke="${K}" stroke-width="4"/>`;
      const bends = [-1, 0, 1].map(k => `<path d="M60,${190 + k * 62} L440,${460 + k * 62}" stroke="${Y}" stroke-width="24"/>`).join('');
      const inside = `<rect width="500" height="500" fill="${K}"/>${bends}<path d="M0,138 H500 V246 H0 Z" fill="${Y}"/><path d="M0,246 H500" stroke="${K}" stroke-width="8"/>${ship}`;
      const bee = `<g><ellipse cx="74" cy="206" rx="38" ry="22" fill="${L}" stroke="${K}" stroke-width="5" transform="rotate(-38 74 206)"/><ellipse cx="62" cy="244" rx="30" ry="16" fill="${L}" stroke="${K}" stroke-width="5" transform="rotate(-12 62 244)"/>`
        + `<path data-edge="" d="M92,236 C120,238 128,270 122,312 C116,350 98,378 84,392 C72,372 62,340 64,304 C66,266 72,236 92,236 Z" fill="${Y}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`
        + `<clipPath id="mc63b"><path d="M92,236 C120,238 128,270 122,312 C116,350 98,378 84,392 C72,372 62,340 64,304 C66,266 72,236 92,236 Z"/></clipPath><g clip-path="url(#mc63b)">${[278, 312, 346].map(y => `<path d="M40,${y} L150,${y - 14}" stroke="${K}" stroke-width="14"/>`).join('')}</g>`
        + `<circle cx="98" cy="222" r="22" fill="${K}"/><circle cx="108" cy="216" r="5" fill="${C}"/><path d="M92,202 C88,180 76,168 64,164 M104,202 C110,180 122,170 132,170" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/><circle cx="64" cy="164" r="5" fill="${K}"/><circle cx="132" cy="170" r="5" fill="${K}"/>`
        + `<path d="M116,262 L148,254 M120,300 L148,300" stroke="${K}" stroke-width="7" stroke-linecap="round"/></g>`;
      const globe = `<circle data-edge="" cx="250" cy="74" r="44" fill="${Y}" stroke="${K}" stroke-width="7"/><path d="M206,74 H294 M250,30 V118 M214,50 H286 M214,98 H286" stroke="${D}" stroke-width="3" fill="none"/><ellipse cx="250" cy="74" rx="22" ry="44" fill="none" stroke="${D}" stroke-width="3"/>`
        + [[226, 58], [270, 56], [250, 88], [228, 96], [274, 92]].map(([x, y]) => `<ellipse cx="${x - 4}" cy="${y - 5}" rx="5" ry="3.5" fill="${C}" stroke="${K}" stroke-width="1.5"/><ellipse cx="${x + 4}" cy="${y - 5}" rx="5" ry="3.5" fill="${C}" stroke="${K}" stroke-width="1.5"/><ellipse cx="${x}" cy="${y}" rx="4.5" ry="7" fill="${K}"/><path d="M${x - 4},${y + 1} H${x + 4}" stroke="${Y}" stroke-width="2"/>`).join('');
      const torse = edge('M176,120 H324 V136 H176 Z', K, 6) + [0, 1, 2, 3, 4, 5].map(i => `<path d="M${182 + i * 24},134 L${194 + i * 24},122 H${206 + i * 24} L${194 + i * 24},134 Z" fill="${Y}"/>`).join('');
      const RIB = 'M70,404 C170,438 330,438 430,404 L420,460 C330,490 170,490 80,460 Z';
      return flip(`<g transform="translate(-26 6)">${bee}</g>`) + globe + torse + `<path data-edge="" d="${SH}" fill="none" stroke="${K}" stroke-width="26" stroke-linejoin="round"/>` + clip('mc63', SH, inside) + `<path d="${SH}" fill="none" stroke="${Y}" stroke-width="8" stroke-linejoin="round"/>`
        + flip(edge('M40,398 L84,392 L78,428 L96,452 L48,456 L58,428 Z', D, 7)) + edge(RIB, Y, 9)
        + along('MANCHESTER BEES', 'M84,438 C170,468 330,468 416,438', 25, K, { ls: 3 }); } };

  out['porto_dragões_1963.png'] = { colors: ['#32939C', '#000000'], about: 'The Ponte da Arrábida opened over the mouth of the Douro in June 1963, a single arch of concrete 270 meters across, the longest of its kind in the world. The 1963 roundel puts it at the heart of the badge, with Porto\'s dragon riding the crown of the arch and a rabelo, the flat-bottomed boat that carried port wine down the river, passing underneath. The ring gives the club\'s name and the city\'s old title, Invicta, the unconquered.',
    svg: () => { const T = '#32939C', D = '#1D5F66', C = '#F4F7F4', Sk = '#BFE2E4', Br = '#7A4A26', Y = '#E9C46A';
      const tile = Array.from({ length: 24 }, (_, i) => { const a = i * 15; return `<path d="M${pt(250, 250, 226, a - 4)} L${pt(250, 250, 214, a)} L${pt(250, 250, 226, a + 4)} L${pt(250, 250, 238, a)} Z" fill="${C}"/>`; }).join('');
      const pillars = [-120, -96, -72, -48, -24, 0, 24, 48, 72, 96, 120].map(dx => { const x = 250 + dx, y = 340 - 72 * (1 - (dx / 150) ** 2); return `<path d="M${x},268 V${y.toFixed(1)}" stroke="${D}" stroke-width="${Math.abs(dx) > 100 ? 7 : 5}"/>`; }).join('');
      const bridge = `<path d="M100,340 Q250,196 400,340" fill="none" stroke="${K}" stroke-width="20"/><path d="M100,340 Q250,196 400,340" fill="none" stroke="${C}" stroke-width="13"/>${pillars}<path d="M80,256 H420 V270 H80 Z" fill="${C}" stroke="${K}" stroke-width="4"/>`;
      const river = `<path d="M60,322 H440 V460 H60 Z" fill="${T}"/>` + [344, 366, 388].map((y, i) => `<path d="M${80 + i * 14},${y} q16,-8 32,0 t32,0 t32,0 t32,0 t32,0 t32,0 t32,0 t32,0 t32,0 t32,0" fill="none" stroke="${C}" stroke-width="3.5"/>`).join('')
        + `<path d="M60,300 C80,300 100,320 112,346 H60 Z M440,300 C420,300 400,320 388,346 H440 Z" fill="#5C7A55" stroke="${K}" stroke-width="3"/>`;
      const rabelo = `<path d="M168,378 C196,392 290,394 336,374 L344,362 C300,376 200,374 160,366 Z" fill="${Br}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M250,372 V300" stroke="${K}" stroke-width="4"/><path d="M216,306 H284 V350 H216 Z" fill="${C}" stroke="${K}" stroke-width="3"/><path d="M216,322 H284" stroke="${D}" stroke-width="2"/>` + [190, 214, 286, 310].map(x => `<ellipse cx="${x}" cy="370" rx="10" ry="6" fill="${Y}" stroke="${K}" stroke-width="2"/>`).join('') + `<path d="M336,370 L376,350" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`;
      const lw = 'M240,204 L170,112 L184,146 L156,140 L176,170 L150,172 L180,196 L160,212 L218,222 Z', rw = 'M266,204 L338,108 L326,146 L354,140 L334,170 L360,174 L330,196 L350,214 L290,222 Z';
      const ribs = (x0, y0, ps) => ps.map(([x, y]) => `<path d="M${x0},${y0} L${x},${y}" stroke="${T}" stroke-width="3"/>`).join('');
      const dragon = edge(lw, D, 6) + ribs(240, 204, [[170, 112], [156, 140], [150, 172], [160, 212]]) + edge(rw, D, 6) + ribs(266, 204, [[338, 108], [354, 140], [360, 174], [350, 214]])
        + `<path d="M228,266 C222,236 222,212 232,194 C240,180 238,166 226,156 L198,158 L192,150 L204,146 L190,138 L218,132 C226,120 244,118 256,128 L268,110 L266,134 C272,150 272,172 274,196 C280,222 280,246 276,266 Z" fill="${K}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`
        + `<path d="M252,126 L246,108 L258,122" fill="${K}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><circle cx="232" cy="138" r="4" fill="${Y}"/><path d="M190,142 L170,140 M174,134 L170,140 L174,146" fill="none" stroke="#C8202F" stroke-width="3" stroke-linecap="round"/>`
        + `<path d="M238,214 C224,216 210,214 200,206 M200,206 L192,200 M200,206 L190,208 M200,206 L196,214" fill="none" stroke="${K}" stroke-width="8" stroke-linecap="round"/>`
        + [[248, 200], [254, 216], [252, 232], [256, 248]].map(([x, y]) => `<path d="M${x - 12},${y} H${x + 14}" stroke="${T}" stroke-width="3"/>`).join('');
      const inner = `<rect width="500" height="500" fill="${Sk}"/>${river}${dragon}${bridge}${rabelo}`;
      return `<circle data-edge="" cx="250" cy="250" r="238" fill="${K}"/><circle cx="250" cy="250" r="228" fill="${T}"/><circle cx="250" cy="250" r="226" fill="none" stroke="${C}" stroke-width="3"/>${tile}`
        + `<circle cx="250" cy="250" r="162" fill="${K}"/>` + clip('po63', 'M250,96 A154,154 0 1 1 249.9,96 Z', inner) + `<circle cx="250" cy="250" r="154" fill="none" stroke="${C}" stroke-width="5"/>`
        + arc('DRAGÕES DO PORTO', 180, 32, C, { ls: 5 }) + arc('INVICTA · 1871', 202, 30, C, { bottom: true, ls: 6 })
        + [[60, 250], [440, 250]].map(([x, y]) => `<path d="M${x},${y - 12} L${x + 10},${y} L${x},${y + 12} L${x - 10},${y} Z" fill="${C}" stroke="${K}" stroke-width="3"/>`).join(''); } };

  out['cairo_pharohs_1963.png'] = { colors: ['#F37A03', '#FFFFFF'], about: 'The Cairo Tower opened on Gezira island in 1961, 187 meters of concrete latticework shaped like a lotus stalk, crowned with an open lotus flower, the old symbol of Upper Egypt. It is the heart of the 1963 badge, an eight-pointed star in the Arab tradition with the name in Arabic over the top and English along the bottom, the Nile at the tower\'s foot, and the two green stars of the United Arab Republic\'s flag, which Egypt kept until 1972, in the sky beside it.',
    svg: () => { const O = '#F37A03', D = '#B14E00', N = '#1F3A7A', C = '#FFF6E8', G = '#007A3D', Rd = '#CE1126', Nl = '#2E7FB8';
      const STAR = Array.from({ length: 16 }, (_, i) => pt(250, 250, i % 2 ? 182 : 238, -90 + i * 22.5)).join(' L');
      const lattice = Array.from({ length: 30 }, (_, i) => { const x = -40 + i * 20; return `<path d="M${x},0 L${x + 500},500 M${x + 500},0 L${x},500" stroke="${D}" stroke-width="3"/>`; }).join('');
      const tower = (() => { const rows = Array.from({ length: 11 }, (_, i) => { const y = 352 - i * 18; return `<path d="M241,${y} L259,${y - 18} M259,${y} L241,${y - 18}" stroke="${O}" stroke-width="2.5"/>`; }).join('');
        return `<path d="M236,364 L240,170 H260 L264,364 Z" fill="${N}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>${rows}`
          + `<path d="M232,172 H268 L272,160 H228 Z" fill="${C}" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/>`
          + `<path d="M226,160 C222,146 230,132 236,128 C238,140 244,150 250,154 C256,150 262,140 264,128 C270,132 278,146 274,160 Z" fill="${O}" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/><path d="M250,154 C242,144 242,128 250,118 C258,128 258,144 250,154 Z" fill="${C}" stroke="${K}" stroke-width="3"/>`
          + `<path d="M250,118 V100" stroke="${K}" stroke-width="3.5"/><circle cx="250" cy="99" r="3" fill="${Rd}"/>`; })();
      const pyr = `<path d="M124,330 L160,288 L196,330 Z M300,330 L330,296 L360,330 Z M168,330 L190,308 L212,330 Z" fill="#E8C78A" stroke="${D}" stroke-width="2.5" stroke-linejoin="round"/>`;
      const nile = `<path d="M90,330 H410 V420 H90 Z" fill="${Nl}"/>` + [346, 366].map(y => `<path d="M100,${y} q14,-7 28,0 t28,0 t28,0 t28,0 t28,0 t28,0 t28,0 t28,0 t28,0 t28,0 t28,0" fill="none" stroke="${C}" stroke-width="3"/>`).join('')
        + `<path d="M200,332 C220,322 280,322 300,332 V348 H200 Z" fill="#4E8B3A"/>` + [214, 286].map(x => `<path d="M${x},334 V316" stroke="#4E8B3A" stroke-width="3"/><path d="M${x - 8},318 L${x},312 L${x + 8},318" fill="none" stroke="#4E8B3A" stroke-width="3"/>`).join('')
        + `<path d="M132,384 C150,392 176,392 190,384 L186,394 C170,400 148,400 136,394 Z" fill="${C}" stroke="${K}" stroke-width="2.5"/><path d="M160,388 V344 L186,384 Z" fill="${C}" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/>`;
      const inner = `<rect width="500" height="500" fill="${C}"/><path d="M0,0 H500 V200 H0 Z" fill="#FBE3C4"/>${pyr}${nile}${star(166, 210, 20, G)}${star(334, 210, 20, G)}<g transform="translate(250 364) scale(0.88) translate(-250 -364)">${tower}</g>`;
      return `<path data-edge="" d="M${STAR} Z" fill="${O}" stroke="${K}" stroke-width="12" stroke-linejoin="round"/>` + clip('ca63s', `M${STAR} Z`, lattice)
        + `<path d="M${Array.from({ length: 16 }, (_, i) => pt(250, 250, i % 2 ? 168 : 220, -90 + i * 22.5)).join(' L')} Z" fill="none" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>`
        + `<circle cx="250" cy="250" r="172" fill="${N}" stroke="${K}" stroke-width="6"/><circle cx="250" cy="250" r="166" fill="none" stroke="${O}" stroke-width="3"/>`
        + `<circle cx="250" cy="250" r="124" fill="${C}" stroke="${K}" stroke-width="6"/>` + clip('ca63', 'M250,129 A121,121 0 1 1 249.9,129 Z', inner)
        
        + arc('فراعنة القاهرة', 140, 36, C, { font: ARAB, ls: 0 }) + arc('CAIRO PHARAOHS', 158, 24, C, { bottom: true, font: SANS_F, ls: 4 })
        + [[96, 250], [404, 250]].map(([x, y]) => `<rect x="${x - 8}" y="${y - 8}" width="16" height="16" fill="${O}" stroke="${C}" stroke-width="3" transform="rotate(45 ${x} ${y})"/>`).join('')
        + tx('1871', 250, 458, 20, C, { font: SANS_F, ls: 2, line: K, w: 5 }); } };

  // ---------- 1964 ----------
  out['barranquilla_caimanes_1964.png'] = { colors: ['#008253', '#FFFFFF'], about: 'Barranquilla\'s Carnival has gone through the streets before Lent since the nineteenth century, and its slogan says only those who live it can enjoy it. The 1964 mark is a carnival one: the club\'s name in a flowing script with a caiman of the Magdalena for its underline, under the serpentine streamers and confetti of the parade, on a green oval over the Caribbean.',
    svg: () => { const G = '#008253', D = '#00512F', C = '#FFFDF4', Y = '#F7C823', Rd = '#E0262B', Bl = '#1F6FC5', Sea = '#0C6E8A', Cm = '#4F7F3A', Cl = '#2F5E2A';
      const OV = 'M250,72 C384,72 478,150 478,260 C478,370 384,446 250,446 C116,446 22,370 22,260 C22,150 116,72 250,72 Z';
      const confetti = [[170, 168, Rd], [330, 168, Y], [250, 150, Rd], [136, 186, Bl], [364, 186, Bl], [90, 246, Y], [410, 246, Rd], [70, 280, Rd], [430, 280, Bl], [216, 150, Y], [284, 150, Bl], [60, 186, Bl]].map(([x, y, f], i) => i % 3 ? `<circle cx="${x}" cy="${y}" r="6" fill="${f}"/>` : `<rect x="${x - 5}" y="${y - 5}" width="10" height="10" fill="${f}" transform="rotate(30 ${x} ${y})"/>`).join('');
      const streamers = `<path d="M58,214 C78,196 92,232 112,212 C130,194 142,222 150,206" fill="none" stroke="${Y}" stroke-width="5" stroke-linecap="round"/><path d="M442,214 C422,196 408,232 388,212 C370,194 358,222 350,206" fill="none" stroke="${Rd}" stroke-width="5" stroke-linecap="round"/><path d="M200,170 C214,186 236,160 250,178 C264,160 286,186 300,170" fill="none" stroke="${Bl}" stroke-width="4" stroke-linecap="round"/>`;
      const sea = `<path d="M0,372 H500 V500 H0 Z" fill="${Sea}"/>` + [392, 414].map(y => `<path d="M30,${y} q18,-9 36,0 t36,0 t36,0 t36,0 t36,0 t36,0 t36,0 t36,0 t36,0 t36,0 t36,0 t36,0 t36,0" fill="none" stroke="${C}" stroke-width="3.5"/>`).join('');
      const scutes = Array.from({ length: 13 }, (_, i) => { const x = 102 + i * 22, y = 336 - i * 0.6; return `<path d="M${x},${y} l7,-11 l7,11 Z" fill="${Cl}" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/>`; }).join('');
      const caiman = [[196, 358], [234, 358], [330, 354], [366, 352]].map(([x, y]) => `<path d="M${x - 6},${y - 6} L${x - 12},${y + 14} L${x - 2},${y + 14} L${x + 8},${y - 6} Z" fill="${Cm}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`).join('') + `<path d="M44,322 C80,334 120,342 170,342 L380,334 C400,328 420,326 446,330 L468,336 C466,346 454,350 438,350 L380,354 C300,362 200,364 150,360 C110,356 72,344 44,322 Z" fill="${Cm}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`
        + scutes + `<path d="M386,334 C410,318 432,316 462,322 L470,330 C450,330 430,330 410,336 Z" fill="${Cm}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`
        + [440, 450, 460].map(x => `<path d="M${x},${336} l3,-6 l3,6 Z" fill="${C}"/>`).join('') + `<circle cx="396" cy="326" r="6" fill="${Y}" stroke="${K}" stroke-width="3"/><circle cx="397" cy="326" r="2" fill="${K}"/>`;
      return edge(OV, G, 12) + clip('bq64', OV, `<path d="M0,0 H500 V500 H0 Z" fill="${G}"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => `<path d="M${-60 + i * 56},60 L${-120 + i * 56},460" stroke="${D}" stroke-width="16" opacity="0.5"/>`).join('')}${sea}`)
        + `<path d="M250,88 C372,88 460,160 460,260 C460,360 372,430 250,430 C128,430 40,360 40,260 C40,160 128,88 250,88 Z" fill="none" stroke="${C}" stroke-width="4"/>`
        + streamers + confetti + arc('BARRANQUILLA', 150, 30, Y, { cy: 268, font: SERIF_F, ls: 4 })
        + `<g transform="matrix(0.94 0 0 1 15 0)">${caiman}</g>` + tx('Caimanes', 246, 306, 128, C, { font: SCRIPT, weight: 'normal', line: K, w: 12, len: 360 })
        + tx('1871', 250, 404, 22, Y, { font: SANS_F, ls: 6, line: K, w: 5 }); } };

  out['sydney_blue_sox_1964.png'] = { colors: ['#233F94', '#D8C18D'], about: 'The big Manly ferries, double-ended so they never had to turn, have crossed Sydney Harbour from Circular Quay since 1855, and in 1964 they passed the shells of the Opera House as they rose, unfinished, on Bennelong Point. The 1964 mark is that crossing under the Southern Cross, in a square emblem over a bold wordmark in the clean sans of the new decade.',
    svg: () => { const B = '#233F94', Nv = '#14275E', S = '#D8C18D', C = '#FFF8EC', Fg = '#2E6B3E', Fc = '#F1E3B8', Wt = '#2F5FB0';
      const EM = 'M126,24 H374 C392,24 404,36 404,54 V272 C404,290 392,302 374,302 H126 C108,302 96,290 96,272 V54 C96,36 108,24 126,24 Z';
      const cross = [[250, 64, 15], [250, 138, 17], [212, 100, 14], [292, 94, 13], [272, 118, 8]].map(([x, y, r]) => star(x, y, r, C)).join('');
      const shells = `<g opacity="0.95"><path d="M120,214 C136,182 160,172 182,168 C176,186 172,202 172,214 Z M160,214 C176,188 196,180 214,178 C208,192 206,204 206,214 Z" fill="${S}" stroke="${Nv}" stroke-width="2.5"/><path d="M150,214 V150 M150,152 H204 M196,152 V168" stroke="${S}" stroke-width="3"/><path d="M116,214 H218 V222 H116 Z" fill="${S}"/></g>`;
      const ferry = `<path d="M196,246 L404,246 L392,268 H208 Z" fill="${Fg}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M212,246 V226 H388 V246 Z" fill="${Fc}" stroke="${K}" stroke-width="3.5"/><path d="M230,226 V212 H370 V226 Z" fill="${Fc}" stroke="${K}" stroke-width="3.5"/>`
        + Array.from({ length: 14 }, (_, i) => `<rect x="${218 + i * 12}" y="232" width="7" height="8" fill="${Nv}"/>`).join('') + [232, 356].map(x => `<rect x="${x}" y="200" width="14" height="12" fill="${Fc}" stroke="${K}" stroke-width="3"/>`).join('')
        + `<path d="M292,212 V186 H310 V212 Z" fill="${Fc}" stroke="${K}" stroke-width="3.5"/><path d="M292,186 H310 V194 H292 Z" fill="${K}"/><path d="M300,180 C306,168 300,160 310,150" fill="none" stroke="${C}" stroke-width="5" stroke-linecap="round" opacity="0.8"/>`;
      const water = `<path d="M96,254 H404 V310 H96 Z" fill="${Wt}"/>` + [266, 282].map(y => `<path d="M100,${y} q12,-6 24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0" fill="none" stroke="${C}" stroke-width="3"/>`).join('');
      const inner = `<rect width="500" height="500" fill="${B}"/><path d="M0,170 H500 V260 H0 Z" fill="#30519F"/>${cross}${shells}${water}${ferry}`;
      return edge(EM, B, 12) + clip('sy64', EM, inner) + `<path d="M130,40 H370 C380,40 388,48 388,58 V268 C388,278 380,286 370,286 H130 C120,286 112,278 112,268 V58 C112,48 120,40 130,40 Z" fill="none" stroke="${S}" stroke-width="4"/>`
        + `<rect data-edge="" x="34" y="316" width="432" height="168" fill="none"/>`
        + tx('BLUE SOX', 250, 410, 96, B, { font: SANS_F, len: 420, line: K, w: 14 }) + tx('BLUE SOX', 250, 410, 96, B, { font: SANS_F, len: 420, line: S, w: 5 })
        + `<path d="M40,436 H140 M360,436 H460" stroke="${S}" stroke-width="5" stroke-linecap="round"/>` + tx('SYDNEY', 250, 450, 34, B, { font: SANS_F, ls: 12, len: 200, line: S, w: 3 })
        + tx('1871', 250, 480, 20, S, { font: SANS_F, ls: 6, line: K, w: 4 }); } };

  out['vienna_emperors_1964.png'] = { colors: ['#FFE300', '#203468'], about: 'The Donauturm opened in April 1964 for the international garden show on the Danube, at 252 meters the tallest building in Austria, with a turning café at the top. The 1964 crest of the Waltz is striped in navy and gold like an Austrian football badge and stands the new tower in a white medallion over the five lines of a stave, flowing like the river of Johann Strauss\'s Blue Danube, with Vienna\'s white cross on red above.',
    svg: () => { const Y = '#FFE300', N = '#203468', C = '#FFFCEB', Rd = '#ED2939', Rv = '#4C7FC8', D = '#B89B00';
      const SH = 'M84,72 C160,46 340,46 416,72 V296 C416,384 340,440 250,470 C160,440 84,384 84,296 Z';
      const stripes = Array.from({ length: 9 }, (_, i) => `<rect x="${84 + i * 37.1}" y="0" width="37.1" height="500" fill="${i % 2 ? Y : N}"/>`).join('');
      const tower = `<path d="M244,352 L246,180 H254 L256,352 Z" fill="${N}"/><path d="M238,352 H262 L258,336 H242 Z" fill="${N}"/>`
        + `<path d="M228,196 H272 L266,184 H234 Z" fill="${N}"/><path d="M224,184 H276 L270,170 H230 Z" fill="${N}"/><path d="M230,177 H270" stroke="${Y}" stroke-width="3"/><path d="M226,191 H274" stroke="${Y}" stroke-width="2"/>`
        + `<path d="M240,170 V160 H260 V170 Z" fill="${N}"/><path d="M250,160 V122" stroke="${N}" stroke-width="4"/><circle cx="250" cy="121" r="3" fill="${Rd}"/>`;
      const stave = [0, 1, 2, 3, 4].map(i => `<path d="M154,${330 + i * 9} C190,${318 + i * 9} 220,${346 + i * 9} 250,${334 + i * 9} C280,${322 + i * 9} 310,${348 + i * 9} 346,${334 + i * 9}" fill="none" stroke="${Rv}" stroke-width="3"/>`).join('');
      const notes = [[184, 342, 0], [212, 350, 1], [292, 336, 0], [318, 346, 1]].map(([x, y, up]) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="5" fill="${N}" transform="rotate(-20 ${x} ${y})"/><path d="M${x + 6},${y - 2} V${y - 30}" stroke="${N}" stroke-width="2.5"/>${up ? `<path d="M${x + 6},${y - 30} C${x + 16},${y - 24} ${x + 18},${y - 16} ${x + 12},${y - 8}" fill="none" stroke="${N}" stroke-width="2.5"/>` : ''}`).join('');
      const MED = 'M250,128 C318,128 360,180 360,248 C360,316 318,388 250,388 C182,388 140,316 140,248 C140,180 182,128 250,128 Z';
      const arms = edge('M222,62 H278 V92 C278,110 266,120 250,126 C234,120 222,110 222,92 Z', Rd, 6) + `<path d="M250,66 V120 M226,86 H274" stroke="${W}" stroke-width="9"/>`;
      return `<path data-edge="" d="${SH}" fill="none" stroke="${K}" stroke-width="26" stroke-linejoin="round"/>` + clip('vi64', SH, `${stripes}<path d="M0,0 H500 V118 H0 Z" fill="${N}"/><path d="M0,118 H500" stroke="${Y}" stroke-width="6"/><path d="M0,400 H500 V500 H0 Z" fill="${N}"/><path d="M0,400 H500" stroke="${Y}" stroke-width="6"/>`)
        + `<path d="${SH}" fill="none" stroke="${Y}" stroke-width="8" stroke-linejoin="round"/>`
        + `<path d="${MED}" fill="${C}" stroke="${K}" stroke-width="7"/>` + clip('vi64m', MED, `<path d="M0,128 H500 V310 H0 Z" fill="#E3EEF9"/><path d="M140,312 C190,290 310,290 360,312 V330 H140 Z" fill="#6FA35A"/>${[[176, 300, 14], [204, 294, 11], [300, 294, 12], [326, 300, 15], [158, 308, 10], [344, 306, 10]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#3F7A3A"/>`).join('')}${tower}<path d="M140,320 H360 V400 H140 Z" fill="${C}"/>${stave}${notes}`) + `<path d="${MED}" fill="none" stroke="${Y}" stroke-width="4"/>`
        + tx('WIEN', 150, 106, 34, Y, { ls: 6 }) + tx('1871', 350, 106, 30, Y, { ls: 4 }) + arms
        + tx('WALTZ', 250, 446, 50, Y, { len: 200, ls: 6, line: K, w: 6 }); } };

  return out;
};
