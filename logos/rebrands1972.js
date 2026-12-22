// The redesigns due in 1972: Baltimore, London, Abu Dhabi, Riyadh, Chicago's Whales and Santiago. Same rules as
// logos/sixties.js: a different archetype each, built on the city's own craft and history, no pinned baseball, no
// shared banner. `data-edge` marks the outline.
module.exports = () => {
  const K = '#111', W = '#fff', out = {};
  const SERIF_F = 'DejaVu Serif, Georgia, serif', ARABIC = 'Dubai, DejaVu Sans, Tahoma, sans-serif';
  const SLAB = 'Rockwell, Rockwell Extra Bold, DejaVu Serif, serif', FAT = 'Cooper Black, DejaVu Serif, Georgia, serif', COND = 'Gill Sans Ultra Bold Condensed, Impact, DejaVu Sans, sans-serif';
  const tx = (s, x, y, size, fill, o = {}) => `<text x="${x}" y="${y}" font-family="${o.font || SERIF_F}" font-weight="${o.weight || 'bold'}" font-size="${size}" fill="${fill}" text-anchor="middle"${o.len ? ` textLength="${o.len}" lengthAdjust="spacingAndGlyphs"` : ''}${o.line ? ` stroke="${o.line}" stroke-width="${o.w || 8}" paint-order="stroke" stroke-linejoin="round"` : ''}>${s}</text>`;
  const flip = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const box = (x0, y0, x1, y1) => `<path data-edge="" d="M${x0},${y0} H${x1} V${y1} H${x0} Z" fill="none" stroke="none"/>`;
  const p = (d, fill, w = 5, stroke = K) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const ln = (d, c, w, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
  const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const n1 = v => v.toFixed(1);
  const pol = (cx, cy, r, a) => `${n1(cx + r * Math.cos(a))},${n1(cy + r * Math.sin(a))}`;

  // ---------- Baltimore: a block of an album quilt ----------
  out['baltimore_orioles_1972.png'] = { colors: ['#DF4601', '#111111'], about: 'In the 1840s and 1850s Baltimore was known for its album quilts: every block a different picture, wreaths, baskets and flowers cut from printed cotton and sewn down by hand, often signed in ink. The 1972 mark is a block of one, with a scalloped binding and the name pieced from squares of calico. The oriole sings inside a wreath of black-eyed Susans, the state flower of Maryland.',
    svg: () => { const O = '#DF4601', B = '#171412', C = '#FBF0D9', Y = '#F2B632', Gn = '#3F6B3A', Lg = '#7D9C4A', Dk = '#A93202', VG = '#25401F';
      const EDGE = `M30,30 ${'a31,31 0 0 1 55,0 '.repeat(8)}${'a31,31 0 0 1 0,55 '.repeat(8)}${'a31,31 0 0 1 -55,0 '.repeat(8)}${'a31,31 0 0 1 0,-55 '.repeat(8)}Z`;
      const pat = (id, bg, a, b) => `<pattern id="${id}" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="${bg}"/><circle cx="3" cy="3" r="1.5" fill="${a}"/><circle cx="9" cy="9" r="1.5" fill="${b}"/></pattern>`;
      const defs = `<defs>${pat('ba72a', O, '#FFC58A', Dk)}${pat('ba72b', B, '#8A6A4A', O)}${pat('ba72c', Y, '#FFF0B8', '#C97F08')}</defs>`;
      const st = (d, c, w) => ln(d, c, w, ' stroke-dasharray="5 5"');
      const patch = (x, y, w, h, k) => `<rect x="${n1(x)}" y="${y}" width="${n1(w)}" height="${h}" fill="url(#ba72${'abc'[k]})" stroke="${B}" stroke-width="3"/><rect x="${n1(x + 4.5)}" y="${y + 4.5}" width="${n1(w - 9)}" height="${h - 9}" fill="none" stroke="${k === 1 ? Y : C}" stroke-width="1.4" stroke-dasharray="4 3.5"/>`;
      const top = [...'BALTIMORE'].map((c, i) => patch(36 + i * 47.55, 36, 47.55, 52, i % 3) + tx(c, n1(59.8 + i * 47.55), 76, 36, [C, C, B][i % 3], { font: SLAB, weight: 800, line: [B, B, '#FFE7A6'][i % 3], w: 5 })).join('');
      const bot = [...'ORIOLES'].map((c, i) => { const k = [0, 1, 2, 1][i % 4]; return patch(36 + i * 61.14, 382, 61.14, 82, k) + tx(c, n1(66.6 + i * 61.14), 443, 56, [C, O, B][k], { font: SLAB, weight: 800, line: [B, C, '#FFE7A6'][k], w: 7 }); }).join('');
      const sides = flip(range(5, i => { const y = 92 + i * 57.2, cx = 60, cy = y + 28.6; return `<rect x="36" y="${n1(y)}" width="48" height="57.2" fill="${i % 2 ? O : B}" stroke="${B}" stroke-width="3"/><path d="M${range(16, k => `${k ? ' L' : ''}${pol(cx, cy, k % 2 ? 9 : 21, k * Math.PI / 8)}`)} Z" fill="${i % 2 ? C : Y}"/><circle cx="${cx}" cy="${n1(cy)}" r="5" fill="${i % 2 ? B : O}"/>`; }));
      const cx = 250, cy = 235;
      const quilting = clip('ba72q', 'M88,92 H412 V378 H88 Z', range(24, i => st(`M${-200 + i * 36},92 l300,300 M${700 - i * 36},92 l-300,300`, '#E5D2AC', 1.6)));
      const wreath = `<circle cx="${cx}" cy="${cy}" r="116" fill="none" stroke="${Gn}" stroke-width="7"/>` + range(32, i => `<g transform="translate(${pol(cx, cy, 116, i * Math.PI / 16)}) rotate(${n1(i * 11.25 + (i % 2 ? 128 : 52))})"><path d="M0,0 C5,-11 20,-12 30,-3 C21,8 8,9 0,0 Z" fill="${i % 3 ? Gn : Lg}" stroke="${VG}" stroke-width="2.4"/></g>`);
      const susan = (at, r) => `<g transform="translate(${at})">${range(12, i => `<ellipse cx="0" cy="${n1(-r * 0.66)}" rx="${n1(r * 0.2)}" ry="${n1(r * 0.4)}" fill="${Y}" stroke="${B}" stroke-width="2" transform="rotate(${i * 30})"/>`)}<circle r="${n1(r * 0.34)}" fill="#3A2110" stroke="${B}" stroke-width="2"/><circle cx="-3" cy="-3" r="3" fill="#7A4A22"/></g>`;
      const flowers = range(8, i => susan(pol(cx, cy, 116, i * Math.PI / 4 + Math.PI / 8), 29)) + range(8, i => `<g transform="translate(${pol(cx, cy, 116, i * Math.PI / 4)})"><circle r="8.5" fill="url(#ba72a)" stroke="${B}" stroke-width="2.4"/></g>`);
      const corner = [[106, 110], [394, 110], [106, 360], [394, 360]].map(([x, y]) => `<g transform="translate(${x} ${y}) rotate(${n1(Math.atan2(cy - y, cx - x) * 180 / Math.PI)})"><path d="M4,-4 C-4,-22 12,-30 20,-24 C16,-18 14,-12 12,-10 Z M4,4 C-4,22 12,30 20,24 C16,18 14,12 12,10 Z" fill="${Gn}" stroke="${VG}" stroke-width="2.4"/><path d="M0,0 C8,-16 24,-16 30,0 C24,16 8,16 0,0 Z" fill="url(#ba72a)" stroke="${B}" stroke-width="2.6"/></g>`).join('');
      const bird = ln('M168,300 C204,284 262,292 330,280', '#5B3A1E', 8) + p('M298,284 C306,268 320,264 330,268 C326,280 314,286 298,284 Z', Lg, 2.4, VG)
        + p('M214,262 C196,274 180,296 166,324 L182,332 L190,324 L200,332 C214,306 230,288 244,276 Z', 'url(#ba72b)', 4, B) + ln('M182,322 C194,300 208,284 222,272', O, 5)
        + ln('M238,282 v12 M256,282 v10', '#5B3A1E', 5)
        + p('M208,262 C204,226 226,198 258,186 C280,178 306,190 310,212 C314,246 288,282 250,286 C230,288 212,280 208,262 Z', 'url(#ba72a)', 4.5, B)
        + p('M244,204 C240,176 258,152 286,152 C300,152 310,160 314,170 L312,192 C312,212 304,226 290,230 C286,214 268,204 244,204 Z', B, 4.5, B)
        + p('M313,170 L346,158 C341,169 331,175 321,180 L342,191 C328,195 318,193 311,192 Z', '#B9BFC6', 3, B) + `<circle cx="294" cy="172" r="6" fill="${C}"/><circle cx="295.5" cy="172" r="2.8" fill="${B}"/>`
        + p('M262,238 C246,232 226,214 212,190 C200,170 178,160 158,164 C162,174 168,180 174,184 C164,184 158,186 154,190 C160,200 170,204 178,206 C170,208 164,212 162,218 C172,226 184,226 192,226 C188,230 184,236 184,242 C206,252 240,256 262,238 Z', 'url(#ba72b)', 4.5, B)
        + ln('M176,182 C190,188 202,202 214,214 M180,206 C194,208 206,216 220,224 M194,226 C206,228 218,232 232,234', C, 4) + p('M262,240 C250,236 236,224 226,208 C240,204 260,216 262,240 Z', O, 3.5, B)
        + st('M226,266 C238,276 256,276 272,266', '#FFD0A0', 2);
      return defs + `<path data-edge="" d="${EDGE}" fill="${B}" stroke="${B}" stroke-width="10"/><path d="${EDGE}" fill="${O}" stroke="${C}" stroke-width="3"/><rect x="33" y="33" width="434" height="434" fill="${B}"/><rect x="88" y="92" width="324" height="286" fill="${C}"/>` + quilting + corner + wreath + flowers + `<g transform="translate(28 34) scale(.86)">${bird}</g>` + sides + top + bot;
    } };

  // ---------- London: a Pearly King's waistcoat ----------
  out['london_monarchs_1972.png'] = { colors: ['#E41E2D', '#203468'], about: 'London has other monarchs besides the one in the palace. The costermongers, who sold from barrows in the street, trimmed their clothes with mother-of-pearl buttons, and in the 1870s Henry Croft, an orphan who swept the streets, covered a whole suit with them to collect for charity. London has had Pearly Kings and Queens ever since. The 1972 crest is a Pearly King\'s waistcoat, sewn with a heart for charity and a wheel for the circle of life, with the crown of the earlier marks at the collar.',
    svg: () => { const N = '#203468', Dn = '#101C3E', R = '#E41E2D', G = '#E9B949', P = '#FBFAF3';
      const VEST = 'M176,34 L108,22 C112,90 96,142 44,176 C50,260 40,350 34,436 L158,490 L250,424 L342,490 L466,436 C460,350 450,260 456,176 C404,142 388,90 392,22 L324,34 C312,96 286,144 250,176 C214,144 188,96 176,34 Z';
      const pearls = (d, s = 12, r = 9) => ln(d, Dn, r + 3, ` stroke-dasharray="0 ${s}"`) + ln(d, P, r, ` stroke-dasharray="0 ${s}"`) + ln(d, '#9AA6C4', n1(r * 0.28), ` stroke-dasharray="0 ${s}"`);
      const circ = (x, y, r) => `M${x - r},${y} a${r},${r} 0 1 1 ${2 * r},0 a${r},${r} 0 1 1 ${-2 * r},0`;
      const edges = flip(pearls('M121,36 C122,98 106,148 57,182 C62,262 53,350 48,428 L156,475 L238,416', 12.4, 9.5) + pearls('M166,44 C178,104 202,152 236,184', 12.4, 9.5) + pearls('M136,42 C138,104 120,158 73,190', 11, 6) + pearls('M151,43 C162,112 188,160 226,196', 11, 6));
      const heart = `<path d="M150,398 C118,372 108,352 116,336 C124,322 142,324 150,340 C158,324 176,322 184,336 C192,352 182,372 150,398 Z" fill="${R}"/>` + pearls('M150,404 C112,374 100,352 110,332 C120,314 142,318 150,332 C158,318 180,314 190,332 C200,352 188,374 150,404 Z', 11.6, 8.5) + pearls('M150,379 C132,364 128,354 132,346 C138,340 146,346 150,356 C154,346 162,340 168,346 C172,354 168,364 150,379 Z', 9.4, 6);
      const wheel = `<circle cx="350" cy="361" r="36" fill="${R}"/>` + pearls(circ(350, 361, 42), 11.5, 8.5) + pearls(range(8, i => `M${pol(350, 361, 14, i * Math.PI / 4)} L${pol(350, 361, 33, i * Math.PI / 4)} `), 9.4, 6) + `<circle cx="350" cy="361" r="8" fill="${P}" stroke="${Dn}" stroke-width="2.5"/>`;
      const sprig = (x, y) => pearls(`M${x - 20},${y} L${x},${y - 16} L${x + 20},${y} L${x},${y + 16} Z`, 12.8, 7.5) + `<circle cx="${x}" cy="${y}" r="5.5" fill="${G}"/>`;
      const btn = [208, 326, 358, 390].map(y => `<circle cx="250" cy="${y}" r="9.5" fill="${P}" stroke="${Dn}" stroke-width="3"/><path d="M247,${y - 2.5} h.1 M253,${y - 2.5} h.1 M247,${y + 2.5} h.1 M253,${y + 2.5} h.1" stroke="${N}" stroke-width="2.8" stroke-linecap="round"/>`).join('');
      const SC = 'M170,96 C196,112 304,112 330,96 C330,140 290,176 250,204 C210,176 170,140 170,96 Z';
      const scarf = p(SC, R, 7) + clip('lo72s', SC, range(28, i => `<circle cx="${186 + (i % 7) * 22 + (Math.floor(i / 7) % 2) * 11}" cy="${122 + Math.floor(i / 7) * 18}" r="4.2" fill="${P}"/>`));
      const crown = p('M192,80 C176,62 172,38 192,32 C216,28 238,42 250,56 C262,42 284,28 308,32 C328,38 324,62 308,80 Z', R, 7)
        + ln('M190,80 C172,58 172,36 196,33 C222,30 240,46 250,58 C260,46 278,30 304,33 C328,36 328,58 310,80 M250,58 V80', K, 13) + ln('M190,80 C172,58 172,36 196,33 C222,30 240,46 250,58 C260,46 278,30 304,33 C328,36 328,58 310,80 M250,58 V80', G, 8)
        + p('M184,78 H316 L312,106 C290,112 210,112 188,106 Z', G, 6) + [204, 227, 250, 273, 296].map((x, i) => i % 2 ? `<circle cx="${x}" cy="93" r="6.5" fill="${P}" stroke="${K}" stroke-width="2.5"/>` : `<path d="M${x},84 l8,9 l-8,9 l-8,-9 Z" fill="${i === 2 ? R : N}" stroke="${K}" stroke-width="2.5"/>`).join('')
        + p('M246,34 L243,10 H257 L254,34 Z M236,15 H264 V25 H236 Z', G, 5) + `<path d="M246,34 L243,10 H257 L254,34 Z M236,15 H264 V25 H236 Z" fill="${G}"/><circle cx="250" cy="44" r="12" fill="${G}" stroke="${K}" stroke-width="5"/>`;
      return box(34, 8, 466, 490) + `<path data-edge="" d="${VEST}" fill="${N}" stroke="${K}" stroke-width="13" stroke-linejoin="round"/>` + scarf + `<path d="${VEST}" fill="${N}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`
        + ln('M250,184 V424', Dn, 4) + edges + pearls('M66,226 H436', 11.9, 7) + pearls('M62,306 H440', 11.9, 7) + heart + wheel + sprig(88, 400) + sprig(412, 400) + btn
        + tx('MONARCHS', 250, 291, 64, P, { font: COND, weight: 'normal', len: 352, line: R, w: 9 })
        + tx('LON', 156, 446, 34, G, { font: COND, weight: 'normal', len: 62, line: Dn, w: 6 }) + tx('DON', 344, 446, 34, G, { font: COND, weight: 'normal', len: 62, line: Dn, w: 6 }) + crown;
    } };

  // ---------- Abu Dhabi: seven points for seven emirates ----------
  out['abu_dhabi_oryx_1972.png'] = { colors: ['#32939C', '#FFC001'], about: 'On 2 December 1971 six sheikhdoms of the Gulf coast declared themselves the United Arab Emirates. Ras al-Khaimah made it seven on 10 February 1972, weeks before Opening Day. The new crest has a point for each, bound in a woven border of the new flag\'s red, green, white and black. The oryx stands on the dunes with its long horns up. That October hunters took the last wild herd known, in Oman, and the Arabian oryx was gone from the desert until it was brought back in the 1980s.',
    svg: () => { const T = '#32939C', Dt = '#0E4148', Y = '#FFC001', S = '#F3D58B', Or = '#E29A2B', C = 250, Cy = 262, Bk = '#2A1C16';
      const star = (R, r) => 'M' + range(14, i => `${i ? ' L' : ''}${pol(C, Cy, i % 2 ? r : R, -Math.PI / 2 + i * Math.PI / 7)}`) + ' Z';
      const E = star(248, 206), I = star(208, 173), M = star(228, 189.5);
      const weave = ['#C8202E', '#12804A', W, K].map((c, i) => `<path d="${M}" fill="none" stroke="${c}" stroke-width="19" pathLength="1120" stroke-dasharray="10 30" stroke-dashoffset="${-i * 10}"/>`).join('') + `<path d="${M}" fill="none" stroke="${Y}" stroke-width="5" pathLength="1120" stroke-dasharray="5 5" stroke-dashoffset="-2.5"/>`;
      const sun = `<circle cx="318" cy="168" r="62" fill="${Y}"/><circle cx="318" cy="168" r="48" fill="#FFD75A"/>`;
      const rays = range(18, i => `<path d="M318,168 L${pol(318, 168, 400, i * Math.PI / 9)} L${pol(318, 168, 400, i * Math.PI / 9 + 0.17)} Z" fill="#48ACB4" opacity=".6"/>`);
      const dunes = `<path d="M30,300 C110,262 170,292 236,300 C310,308 370,266 480,290 V480 H30 Z" fill="${S}"/><path d="M30,300 C110,262 170,292 236,300 C190,306 150,322 100,350 L30,360 Z M340,292 C390,276 440,278 480,290 V350 C430,320 390,304 340,292 Z" fill="${Or}" opacity=".55"/>` + ln('M240,316 C270,308 290,318 320,314', Or, 3);
      const leg = d => p(d, Bk, 4);
      const oryx = leg('M212,232 L232,238 C230,262 226,272 224,284 L222,316 H208 L210,282 C206,264 206,248 212,232 Z') + leg('M322,232 L346,236 C346,258 336,266 338,282 L342,316 H328 L322,284 C318,268 314,252 322,232 Z')
        + ln('M362,212 C376,232 374,254 370,270', K, 9) + ln('M362,212 C376,232 374,254 370,270', W, 4) + p('M370,262 C360,276 362,294 370,304 C380,294 382,276 370,262 Z', Bk, 3)
        + p('M178,176 C190,186 206,190 226,190 C264,192 300,184 332,188 C352,192 364,208 364,230 C364,246 358,256 350,262 L346,250 C330,250 316,246 304,244 C276,254 244,254 222,246 C200,238 184,222 172,200 Z', W, 7) + `<path d="M222,244 C244,251 276,251 304,241 C316,243 330,247 346,247 C330,240 312,234 300,232 C272,240 244,240 216,230 Z" fill="#C9D3D2"/>`
        + leg('M188,214 L216,222 C216,250 208,262 206,280 L204,322 H188 L190,280 C184,258 182,236 188,214 Z') + leg('M334,226 L362,232 C364,254 352,264 354,282 L360,322 H344 L336,284 C328,264 326,246 334,226 Z') + `<path d="M191,275 H206 L205,292 H190 Z M338,278 H353 L355,294 H341 Z" fill="${W}"/>`
        + p('M166,128 C184,136 202,164 222,190 L218,224 C206,230 196,232 188,226 C172,210 158,188 152,168 Z', W, 7) + `<path d="M196,166 C206,180 214,186 228,194 L240,238 L214,236 C200,222 194,190 196,166 Z" fill="${W}"/><path d="M160,172 C168,192 178,208 190,220 L186,204 C178,194 172,182 168,170 Z" fill="#C9D3D2"/>`
        + p('M172,132 C188,122 202,126 208,136 C196,146 184,147 172,143 Z', W, 5) + p('M170,120 C152,116 140,128 132,144 L110,176 C106,186 112,194 122,192 C136,190 146,180 158,172 C172,164 180,150 178,134 Z', W, 7)
        + `<path d="M150,128 C146,142 140,156 142,174 L154,166 C156,152 160,140 160,126 Z M133,147 L116,171 C122,177 130,177 134,173 C136,162 138,154 140,144 Z" fill="${Bk}"/><circle cx="152" cy="143" r="3.2" fill="${W}"/><path d="M110,184 C113,186 116,186 120,184" stroke="${K}" stroke-width="3" fill="none"/>`
        + ['M164,122 C170,92 186,66 214,44', 'M172,124 C184,96 204,74 236,58'].map(d => ln(d, W, 15) + ln(d, Bk, 9) + ln(d, '#C9A46A', 4, ' stroke-dasharray="2 7" style="stroke-linecap:butt"')).join('');
      return `<path data-edge="" d="${E}" fill="${W}" stroke="${K}" stroke-width="10" stroke-linejoin="round"/>` + weave + `<path d="${I}" fill="${T}"/>` + clip('ad72i', I, rays + sun + dunes + `<path d="M30,336 C140,324 330,346 480,330 V500 H30 Z" fill="${Dt}" stroke="${Y}" stroke-width="5"/>`) + `<path d="${I}" fill="none" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><g transform="translate(31 38.6) scale(.88)">${oryx}</g>`
        + tx('ORYX', 250, 384, 52, Y, { font: SLAB, weight: 800, len: 210 }) + tx('أبوظبي', 250, 419, 37, W, { font: ARABIC });
    } };

  // ---------- Riyadh: the water tower ----------
  out['riyadh_stallions_1972.png'] = { colors: ['#111111', '#D8C18D'], about: 'The Riyadh Water Tower, finished in 1971 to a design by the Swedish architect Sune Lindström, opens like a cup on a single column. At 61 meters it was the tallest structure in the country. The 1972 crest is cut to its outline, with the stallion\'s neck for the column and his head filling the cup. His bridle is hung with woven tassels, and the city\'s name runs round the rim in English and Arabic.',
    svg: () => { const S = '#D8C18D', L = '#F6EBCB', Br = '#8A6A35', B = '#111111', R = '#A62B2B', Tq = '#2B8C8A';
      const T = 'M24,18 H476 L470,86 C450,190 368,262 348,344 C344,370 348,392 356,410 H462 L474,488 H26 L38,410 H144 C152,392 156,370 152,344 C132,262 50,190 30,86 Z';
      const cup = range(15, i => { const a = 24 + i * 30.13, b = a + 15.07, m = v => n1(250 + (v - 250) * 0.42), h = v => n1(250 + (v - 250) * 0.9); return `<path d="M${n1(a)},80 C${h(a)},190 ${m(a)},262 ${m(a)},350 V420 H${m(b)} V350 C${m(b)},262 ${h(b)},190 ${n1(b)},80 Z" fill="${S}"/>`; });
      const NECK = 'M234,216 C228,262 188,300 172,344 C168,372 168,396 160,412 H342 C330,352 354,300 346,234 C340,180 306,132 262,118 L250,96 L240,116 L226,98 L222,124 C202,136 190,154 178,178 L142,230 C132,246 138,262 152,264 C160,268 172,264 180,256 C190,246 198,240 212,238 C224,234 230,226 234,216 Z';
      const mane = ['M262,118 C312,104 356,120 398,112 C378,138 350,142 326,146 Z', 'M300,136 C346,140 376,162 412,158 C388,182 356,180 330,176 Z', 'M322,164 C356,180 372,208 400,212 C374,226 350,218 336,208 Z', 'M336,202 C356,222 356,250 376,264 C352,268 340,254 342,238 Z'];
      const horse = mane.map(d => p(d, B, 11, L)).join('') + p(NECK, B, 11, L) + mane.map(d => p(d, B, 1, B)).join('') + `<path d="M262,120 C306,134 340,184 344,236 C330,240 300,240 262,140 Z" fill="${B}"/>`
        + ln('M282,132 C320,126 344,132 368,126 M314,154 C344,160 364,170 384,168 M330,182 C348,194 360,208 376,214', S, 4.5)
        + `<path d="M196,168 C204,160 214,160 220,168 C212,174 204,174 196,168 Z" fill="${L}"/><circle cx="209" cy="167.5" r="4.2" fill="${B}"/>` + ln('M150,238 C154,234 158,236 158,241', L, 4.5) + ln('M146,254 C156,254 164,250 170,244', S, 3.5) + ln('M192,186 C182,200 172,210 164,218 M228,110 L230,122 M250,108 L250,122', S, 3.5)
        + ln('M262,214 C262,270 232,310 216,390 M300,230 C308,280 290,330 298,392', '#5A4D34', 4)
        + ln('M178,196 C190,212 200,226 206,240 M190,212 C216,204 244,170 252,130 M216,138 C228,144 240,144 252,140', R, 9) + ln('M178,196 C190,212 200,226 206,240 M190,212 C216,204 244,170 252,130 M216,138 C228,144 240,144 252,140', L, 3, ' stroke-dasharray="4 7"')
        + [[206, 240, 24], [192, 232, 34], [221, 230, 34]].map(([x, y, h]) => ln(`M${x},${y} v${h}`, Tq, 5) + p(`M${x - 5},${y + h} h10 l3,20 h-16 Z`, R, 2.5, L)).join('') + `<circle cx="191" cy="212" r="7" fill="${S}" stroke="${B}" stroke-width="3"/>`;
      const rim = `<path d="M20,14 H480 V84 H20 Z" fill="${B}"/><path d="M28,30 H472 M26,77 H474" stroke="${S}" stroke-width="4"/>`;
      const tri = range(30, i => `<path d="M${40 + i * 14},413 l7,10 l7,-10 Z" fill="${i % 2 ? R : S}"/>`);
      return `<path data-edge="" d="${T}" fill="${L}" stroke="${B}" stroke-width="14" stroke-linejoin="round"/>` + clip('ri72t', T, cup + `<path d="M24,84 C30,170 118,240 146,340 H130 C100,250 10,190 10,84 Z" fill="${Br}" opacity=".5"/>` + rim + horse + `<path d="M0,406 H500 V500 H0 Z" fill="${B}"/>` + tri + `<path d="M34,480 H466" stroke="${S}" stroke-width="4"/>`)
        + `<path d="${T}" fill="none" stroke="${B}" stroke-width="12" stroke-linejoin="round"/>`
        + tx('RIYADH', 150, 67, 36, S, { font: SLAB, weight: 800, len: 190 }) + tx('الرياض', 362, 66, 44, L, { font: ARABIC })
        + tx('STALLIONS', 250, 469, 48, L, { font: SLAB, weight: 800, len: 384 });
    } };

  // ---------- Chicago: the city on a whale's back ----------
  out['chicago_whales_1972.png'] = { colors: ['#12457A', '#C8102E'], about: 'In 1972 Chicago was building higher than ever. The whale comes up out of Lake Michigan with the city on its back: the crossed braces of the John Hancock Center, finished in 1969, the twin corncobs of Marina City, an elevated train, and the Sears Tower still going up under its crane. The four red stars of the city flag blow out of the spout, and its blue bars are the water.',
    svg: () => { const B = '#12457A', D = '#0A2647', M = '#2F74B5', Lb = '#8CC8E8', R = '#C8102E', C = '#FFF9EC';
      const WH = 'M70,250 C54,226 26,216 12,190 C34,176 62,182 78,200 C82,174 104,156 132,158 C134,188 118,214 104,236 C112,262 136,274 176,268 C240,244 330,226 396,244 C452,260 486,304 484,352 C482,404 430,436 350,440 H200 C120,436 76,370 74,300 C73,280 74,262 70,250 Z';
      const win = (x, y, w, h, nx, ny, c) => range(nx * ny, i => `<rect x="${n1(x + (i % nx) * w)}" y="${n1(y + Math.floor(i / nx) * h)}" width="${n1(w * 0.55)}" height="${n1(h * 0.55)}" fill="${c}"/>`);
      const hw = y => 25 + (y - 56) * 0.055;
      const hancock = p('M264,262 L274,56 H326 L336,262 Z', D, 7) + ln('M287,54 V14 M313,54 V14', D, 7) + ln('M287,40 V18 M313,40 V18', R, 3) + ln(range(4, i => { const a = 62 + i * 46, b = a + 46; return `M${n1(300 - hw(a))},${a} L${n1(300 + hw(b))},${b} M${n1(300 + hw(a))},${a} L${n1(300 - hw(b))},${b} M${n1(300 - hw(b))},${b} H${n1(300 + hw(b))} `; }), Lb, 4);
      const cob = x => p(`M${x - 8},106 H${x + 8} V120 H${x - 8} Z`, C, 5, D) + range(12, i => `<rect x="${x - 21}" y="${n1(119 + i * 12.4)}" width="42" height="13.5" rx="6" fill="${C}" stroke="${D}" stroke-width="4"/><path d="M${x - 14},${n1(127.5 + i * 12.4)} q4,4 8,0 M${x - 4},${n1(127.5 + i * 12.4)} q4,4 8,0 M${x + 6},${n1(127.5 + i * 12.4)} q4,4 8,0" fill="none" stroke="${B}" stroke-width="3"/>`);
      const sears = p('M346,250 V150 H364 V116 H386 V136 H402 V262 Z', M, 6, D) + win(352, 158, 9, 13, 5, 7, C) + ln('M372,116 V84 M356,90 H398 M372,82 L394,90 M372,82 L360,90 M394,90 V104', D, 4.5) + ln('M364,126 H386 M375,116 V136 M364,116 L386,136', D, 2.5);
      const old = p('M228,268 V160 L240,136 L252,160 V268 Z', R, 6, D) + win(232, 170, 10, 14, 2, 6, C) + ln('M240,136 V116', D, 5);
      const star6 = (x, y, r) => `<path d="M${range(12, k => `${k ? ' L' : ''}${pol(x, y, k % 2 ? r * 0.5 : r, -Math.PI / 2 + k * Math.PI / 6)}`)} Z" fill="${R}" stroke="${D}" stroke-width="4" stroke-linejoin="round"/>`;
      const SP = 'M432,256 C432,214 428,176 412,154 M432,256 C434,206 446,176 470,160 M432,256 C430,200 434,170 438,126';
      const spout = ln(SP, D, 14) + ln(SP, Lb, 7) + star6(400, 60, 20) + star6(446, 38, 22) + star6(436, 96, 22) + star6(474, 128, 20);
      const train = ln('M134,275 C230,236 330,216 424,248', D, 6) + `<g transform="rotate(-10 195 240)">` + [138, 191].map(x => p(`M${x},228 H${x + 49} V254 H${x} Z`, C, 5, D) + `<path d="M${x + 6},233 h9 v9 h-9 Z M${x + 20},233 h9 v9 h-9 Z M${x + 34},233 h9 v9 h-9 Z" fill="${B}"/><path d="M${x + 3},248 H${x + 46}" stroke="${R}" stroke-width="4"/>`).join('') + `</g>`;
      const belly = clip('ch72w', WH, `<path d="M500,346 C440,374 330,392 210,400 C150,400 110,384 90,360 V460 H500 Z" fill="${C}"/>` + range(4, i => ln(`M${480 - i * 6},${368 + i * 15} C420,${392 + i * 13} 330,${404 + i * 11} 220,${410 + i * 9}`, Lb, 4)) + ln('M96,196 C98,220 88,240 92,270 C98,300 112,320 126,332 M32,195 C50,197 66,206 76,222 M120,172 C116,190 108,204 98,216', M, 6));
      const face = ln('M484,344 C462,352 438,356 412,354 C406,350 404,344 404,340', D, 7) + `<ellipse cx="434" cy="310" rx="13" ry="15" fill="${C}" stroke="${D}" stroke-width="5"/><circle cx="438" cy="312" r="7" fill="${D}"/><circle cx="440" cy="309" r="2.5" fill="${W}"/>` + ln('M418,288 C426,281 438,281 447,288', D, 6);
      const SEA = 'M22,404 C48,384 70,384 94,402 C120,420 142,420 168,404 C194,388 216,388 242,404 C268,420 290,420 316,404 C342,388 364,388 390,404 C416,420 444,414 478,396 C474,440 452,470 420,490 H80 C48,470 26,440 22,404 Z';
      const sea = `<path d="${SEA}" fill="${C}"/>` + clip('ch72s', SEA, `<path d="M22,404 C48,384 70,384 94,402 C120,420 142,420 168,404 C194,388 216,388 242,404 C268,420 290,420 316,404 C342,388 364,388 390,404 C416,420 444,414 478,396" fill="none" stroke="${Lb}" stroke-width="36"/><path d="M0,475 H500 V500 H0 Z" fill="${Lb}"/>`) + ln(SEA, D, 9);
      return box(8, 8, 494, 494) + spout + cob(156) + cob(204) + old + sears + hancock + train + p(WH, B, 10, D) + belly + face
        + `<g transform="rotate(-6 250 330)">` + tx('Whales', 252, 354, 84, C, { font: FAT, weight: 'normal', len: 268, line: D, w: 14 }) + `</g>` + sea + tx('CHICAGO', 250, 466, 40, R, { font: SLAB, weight: 800, len: 270 });
    } };

  // ---------- Santiago: the rowel of a Chilean spur ----------
  out['santiago_huasos_1972.png'] = { colors: ['#A51E2D', '#1F3A5F'], about: 'The Chilean spur is known for its rowel, much larger than on others in Latin America: a great spiked wheel, often of twelve points, on iron inlaid with silver. Charles Darwin remarked on the size of them when he travelled through the country. The 1972 crest is that wheel, worked in silver diamonds, with the huaso and his horse riding past the Andes in the middle. He keeps the flat chupalla and the striped chamanto of the first crest.',
    svg: () => { const R = '#A51E2D', N = '#1F3A5F', Dn = '#101F36', S = '#DDE3E8', G = '#8E9BA8', Y = '#E8B548', C = '#FFF4DA', Ho = '#8C4A22', Hd = '#5C2C12', c = 250, U = Math.PI / 6;
      const TEETH = 'M' + range(12, i => { const a = -Math.PI / 2 + i * U; return `${i ? ' L' : ''}${pol(c, c, 206, a - 0.17)} Q${pol(c, c, 218, a - 0.07)} ${pol(c, c, 246, a)} Q${pol(c, c, 218, a + 0.07)} ${pol(c, c, 206, a + 0.17)} A206,206 0 0 1 ${pol(c, c, 206, a + U - 0.17)}`; }) + ' Z';
      const facets = range(12, i => { const a = -Math.PI / 2 + i * U; return `<path d="M${pol(c, c, 200, a)} L${pol(c, c, 206, a + 0.16)} Q${pol(c, c, 218, a + 0.07)} ${pol(c, c, 242, a)} Z" fill="${G}"/>`; });
      const inlay = range(48, i => { const a = i * Math.PI / 24; return `<path d="M${pol(c, c, 203, a)} L${pol(c, c, 196, a + 0.05)} L${pol(c, c, 189, a)} L${pol(c, c, 196, a - 0.05)} Z" fill="${i % 2 ? S : Y}"/>`; });
      const arc = (id, r, a0, a1, sw) => `<path id="${id}" d="M${pol(c, c, r, a0)} A${r},${r} 0 0 ${sw} ${pol(c, c, r, a1)}" fill="none"/>`;
      const onArc = (id, s, size, fill, len) => `<text font-family="${SLAB}" font-weight="800" font-size="${size}" fill="${fill}" text-anchor="middle" textLength="${len}" lengthAdjust="spacingAndGlyphs"><textPath href="#${id}" startOffset="50%">${s}</textPath></text>`;
      const IN = 'M116,250 a134,134 0 1 1 268,0 a134,134 0 1 1 -268,0 Z';
      const land = `<rect width="500" height="500" fill="#F3C98A"/><circle cx="172" cy="184" r="26" fill="${Y}"/><path d="M100,270 L142,212 L166,236 L206,170 L236,214 L270,160 L306,216 L336,186 L400,260 V300 H100 Z" fill="#5D7FA6"/><path d="M206,170 L220,190 L210,196 L204,188 L192,196 Z M336,186 L352,204 L340,204 L330,208 L322,202 Z M142,212 L152,222 L142,226 L134,222 Z" fill="${W}"/><path d="M90,286 C160,262 250,270 420,262 V420 H90 Z" fill="#6E8B3D"/><path d="M90,322 C170,300 250,310 420,300 V420 H90 Z" fill="#4F6E2E"/>`;
      const PON = 'M262,232 C300,222 340,232 362,262 C384,300 396,350 400,410 H236 C230,340 236,270 262,232 Z';
      const rider = p(PON, R, 6) + clip('sa72p', PON, [[282, N, 11], [293, Y, 4], [301, C, 4], [326, N, 11], [337, Y, 4], [345, C, 4]].map(([x, col, w]) => ln(`M${x},220 C${x + 14},280 ${x + 26},340 ${x + 30},420`, col, w)).join('')) + `<path d="${PON}" fill="none" stroke="${K}" stroke-width="6"/>`
        + p('M268,236 L272,216 H306 L312,236 C298,246 280,246 268,236 Z', C, 5)
        + p('M256,160 C250,180 246,190 240,198 C242,204 248,204 250,206 C250,216 252,226 262,228 C280,232 302,222 308,204 L312,160 Z', '#C98B57', 5.5) + `<path d="M297,168 h12 l-4,30 c-6,2 -9,-4 -9,-12 Z" fill="#2B1A12"/>` + ln('M250,207 C258,203 266,204 272,210', '#2B1A12', 7) + ln('M257,183 L264,182', K, 5) + ln('M254,175 L268,173', '#2B1A12', 4)
        + p('M252,160 L258,128 C274,122 298,122 312,128 L316,160 Z', Y, 5.5) + p('M254,154 L256,142 C274,136 298,136 313,142 L315,154 Z', N, 3.5) + p('M210,164 C236,151 330,151 358,162 C348,174 226,178 210,164 Z', Y, 5.5) + ln('M230,164 C262,159 312,159 340,163', '#B07F1E', 3);
      const HORSE = 'M228,226 L220,204 L210,222 C196,226 186,238 178,252 L142,304 C134,318 140,332 154,334 C166,338 176,332 184,322 C194,314 206,310 218,308 C214,340 196,366 176,410 H300 C312,350 304,280 268,246 C256,234 242,228 228,226 Z';
      const REIN = 'M176,260 C186,274 194,290 197,312 M187,290 C210,286 228,266 234,232';
      const horse = p(HORSE, Ho, 7) + clip('sa72h', HORSE, `<path d="M236,226 C280,240 316,300 306,420 H262 C290,340 276,270 226,236 Z" fill="${Hd}"/><path d="M192,238 L148,304 L158,310 L200,250 Z" fill="${C}"/><path d="M130,300 L158,318 L150,342 L126,330 Z" fill="${Hd}"/>`) + ln(HORSE, K, 7) + p('M224,226 C214,232 206,242 204,254 C216,250 228,246 236,236 Z', Hd, 4)
        + `<circle cx="201" cy="264" r="5.5" fill="${K}"/><circle cx="199.5" cy="262" r="1.7" fill="${W}"/>` + ln('M150,315 C152,311 156,312 157,316', K, 4)
        + ln(REIN, Dn, 9) + ln(REIN, S, 3.5, ' stroke-dasharray="1 8"') + `<circle cx="187" cy="290" r="8" fill="${S}" stroke="${K}" stroke-width="3.5"/>` + ln('M197,312 C222,346 256,352 292,340', Dn, 6);
      return `<path data-edge="" d="${TEETH}" fill="${S}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>` + facets + `<circle cx="250" cy="250" r="207" fill="${N}" stroke="${K}" stroke-width="7"/>` + inlay + `<circle cx="250" cy="250" r="185" fill="none" stroke="${S}" stroke-width="3"/>`
        + clip('sa72i', IN, land + rider + horse) + `<circle cx="250" cy="250" r="134" fill="none" stroke="${K}" stroke-width="13"/><circle cx="250" cy="250" r="135" fill="none" stroke="${S}" stroke-width="5"/>`
        + arc('sa72t', 147, -Math.PI + 0.1, -0.1, 1) + arc('sa72b', 174, Math.PI - 0.1, 0.1, 0) + onArc('sa72t', 'HUASOS', 38, C, 290) + onArc('sa72b', 'SANTIAGO DE CHILE', 28, Y, 370)
        + [89, 411].map(x => `<path d="M${x},235 l11,15 l-11,15 l-11,-15 Z" fill="${R}" stroke="${S}" stroke-width="3"/>`).join('');
    } };

  return out;
};
