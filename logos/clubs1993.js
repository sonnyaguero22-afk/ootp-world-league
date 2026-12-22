// 1993: the first logos of the two clubs that join, Orlando and Honolulu, and that year's All-Star Game in Abidjan. Each has an
// outline of its own; `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none', extra = '') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
  const onPath = (id, size, fill, fam, t, w, extra = '') => `<text font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}><textPath href="#${id}" startOffset="50%" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text>`;
  const fit = w => ` textLength="${w}" lengthAdjust="spacingAndGlyphs"`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const mirror = s => `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const both = s => s + mirror(s);
  const at = (cx, cy, r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
  const P = q => q.map(n1).join(',');
  const star = (cx, cy, r, q) => 'M' + Array.from({ length: 10 }, (_, i) => P(at(cx, cy, i % 2 ? r * q : r, -90 + i * 36))).join(' L') + ' Z';
  const facets = (cx, cy, r, q, a, b) => range(10, i => p(`M${cx},${cy} L${P(at(cx, cy, i % 2 ? r * q : r, -90 + i * 36))} L${P(at(cx, cy, i % 2 ? r : r * q, -54 + i * 36))} Z`, i % 2 ? a : b));

  // ---------- Orlando: the manatee and the orange ----------
  out['orlando_manatees.png'] = { colors: ['#5E8FA6', '#F28C28', '#FFFFFF'],
    about: 'A manatee curled around an orange, over the name in a painted script. In winter, when the St. Johns River turns cold, the manatees that live in it move into Blue Spring at Orange City, north of Orlando, where the water stays at about 72 degrees Fahrenheit all year. The people who count them there tell them apart mostly by the scars left by boats, and this one has its own: two pale nicks on the back and a notch in the tail. The orange is what the country around the city used to grow. The freezes of the 1980s killed groves across the middle of Florida, and most of the growing moved south. The Manatees joined in 1993, with a ballpark named for the orange blossom.',
    svg: () => { const B = '#5E8FA6', BL = '#86B3C6', BH = '#B9D7E2', BD = '#3F6B82', BX = '#28495C', K = '#10222E', W = '#FFFFFF', O = '#F28C28', OL = '#FFB25C', OH = '#FFD9A3', OD = '#C9630F', G = '#4E8B3A', GL = '#7DB85A', GD = '#2C5A24', FN = 'Forte, DejaVu Serif, serif';
      // back, tail stock and belly in one curl; the paddle and the muzzle are drawn on their own
      const BODY = 'M398,112 C372,58 306,22 232,24 C122,28 44,104 40,212 C39,232 40,250 44,266 L104,262 C106,216 134,178 182,162 C236,146 288,164 316,206 C334,238 356,262 392,266 C440,268 462,236 456,200 C448,166 420,146 398,112 Z';
      const PAD = 'M44,240 C34,272 -2,300 0,344 C2,384 40,404 82,398 C122,392 142,360 134,322 C128,296 108,276 104,240 Z';
      const MUZ = 'M402,166 C424,144 462,152 478,178 C494,204 496,238 480,262 C464,284 430,288 406,276 C382,264 370,238 376,212 C380,192 388,178 402,166 Z';
      const FLIP = 'M330,190 C366,206 366,246 344,282 C326,314 292,340 262,338 C240,336 234,318 246,302 C262,284 276,262 284,236 C290,210 306,184 330,190 Z';
      const LEAF = 'M168,196 C142,176 118,186 104,214 C126,232 156,226 168,196 Z';
      const NAME = `<g transform="translate(250 418) rotate(-4)">`, T = ex => NAME + text(0, 0, 148, ex[0], FN, 'Manatees', fit(478) + (ex[1] || '')) + '</g>';
      const TAIL = 'M70,456 C200,424 350,408 474,410 C492,412 496,428 482,442 C462,460 420,468 388,468 C400,462 406,458 408,454 C300,452 190,464 92,490 C70,494 56,466 70,456 Z';
      const sil = (c, w) => [BODY, PAD, MUZ, TAIL].map(d => p(d, c, w, c)).join('') + dot(226, 254, 92, c, w, c) + T([c, halo(c, w + 16)]);
      return `<path id="orlt" d="M96,481 C200,456 310,444 414,443" fill="none"/>` + box(-24, 2, 548, 512)
        + sil(K, 42) + sil(W, 28) + sil(K, 13)
        + p('M100,250 C110,180 200,130 300,190 L330,300 V380 H110 Z', K)
        // the orange
        + dot(226, 254, 92, O, 9, K) + clip('orlo', 'M226,166 a88,88 0 1 0 .1,0 Z', p('M130,330 C190,350 290,320 318,200 V360 H130 Z', OD, 0, 'none', ' opacity=".75"') + p('M150,220 C160,186 196,166 232,170 C204,190 176,214 168,262 C150,258 146,240 150,220 Z', OL) + range(34, i => { const a = i * 137.5, r = 14 * Math.sqrt(i); return dot(226 + r * Math.cos(a * Math.PI / 180), 254 + r * Math.sin(a * Math.PI / 180), 2.6, i % 3 ? OD : OH); })) + ln('M158,240 C160,222 170,206 182,198', OH, 8)
        // stem, leaves and a blossom
        + ln('M172,186 C164,180 158,172 156,164', K, 13) + ln('M172,186 C164,180 158,172 156,164', GD, 6) + p(LEAF, G, 7, K) + p('M168,196 C142,178 120,188 106,212 C122,204 146,196 168,196 Z', GL) + p('M176,190 C168,226 184,250 214,254 C220,226 204,200 176,190 Z', G, 7, K) + p('M176,190 C196,200 210,222 213,250 C200,226 190,208 176,190 Z', GL)
        + range(5, i => `<g transform="translate(176 194) rotate(${i * 72 + 10})">${p('M0,2 C-13,-6 -13,-24 0,-31 C13,-24 13,-6 0,2 Z', W, 5, K)}</g>`) + dot(176, 194, 8, OL, 4, K)
        // body
        + [PAD, BODY].map(d => p(d, K, 9, K)).join('') + p(PAD, B) + clip('orlp', PAD, p('M84,236 H150 V410 H60 C112,386 112,320 84,236 Z', BD) + p('M36,280 C14,306 6,330 12,356 C24,330 34,306 50,286 Z', BH) + ln('M66,300 C58,330 58,356 64,384 M88,300 C92,326 94,350 90,378 M44,312 C34,336 32,352 36,372', BX, 5)) + p('M-6,352 L24,346 L4,370 Z', K)
        + p(BODY, B) + clip('orlb', BODY, p('M36,270 C30,120 120,20 240,20 C310,20 370,56 400,112 C360,70 300,52 240,54 C150,58 76,130 72,270 Z', BL) + p('M100,270 C102,212 130,172 182,158 C240,142 292,160 320,204 L300,230 H100 Z M100,270 C84,200 130,140 200,130 C270,122 326,152 346,216 L316,206 C288,164 236,146 182,162 C134,178 106,216 104,262 Z', BD)
            + ln('M58,196 C64,142 104,84 168,58', BH, 11) + ln('M188,48 C196,46 204,45 212,44', BH, 11)
            + ln('M54,226 C70,220 88,222 104,232 M62,186 C80,182 100,188 118,200 M82,146 C100,146 118,156 134,172 M314,44 C306,62 304,78 308,94 M344,66 C332,84 328,102 332,122', BX, 5) + ln('M48,262 C66,254 86,254 104,260', BX, 5) + ln('M236,40 C246,56 250,74 248,92 M260,42 C270,58 274,74 272,88', BH, 7))
        + ln('M312,204 C334,238 356,262 392,266', K, 9)
        // head
        + p(MUZ, BL) + ln('M446,154 C462,158 472,168 478,178 C494,204 496,238 480,262 C464,284 430,288 406,276 C388,267 376,250 375,228', K, 9) + clip('orlm', MUZ, p('M370,232 C400,262 450,270 490,232 V296 H370 Z', B) + p('M396,180 C414,160 446,158 462,172 C440,170 420,178 408,196 Z', BH) + ln('M432,226 C436,246 430,266 416,280', BX, 6) + [[402, 220], [416, 214], [400, 236], [414, 232], [408, 250], [450, 226], [464, 220], [478, 216], [452, 242], [466, 238], [480, 234], [452, 258], [468, 254]].map(([x, y]) => dot(x, y, 3.4, K)).join('')) + ln('M380,204 C386,186 398,172 412,164', BX, 5)
        + p('M434,176 C440,170 448,172 450,180 C444,186 438,184 434,176 Z M460,178 C466,174 472,178 472,186 C466,190 460,186 460,178 Z', K, 3, K)
        + dot(374, 154, 14, K) + dot(376, 153, 8.5, OL) + dot(378, 153, 5, K) + dot(374, 150, 2.6, W) + ln('M350,134 C364,130 380,134 394,146', K, 9) + ln('M352,170 C360,178 370,180 380,176', BX, 5)
        // flipper over the orange
        + p(FLIP, B, 9, K) + clip('orlf', FLIP, p('M330,186 C376,206 370,250 344,290 C320,320 290,344 250,342 C300,320 340,260 326,190 Z', BD) + ln('M304,212 C298,248 282,280 262,306', BH, 8)) + p(FLIP, 'none', 6, K) + p('M246,318 l12,-9 l7,11 l-12,9 Z M263,331 l10,-12 l9,9 l-9,11 Z', BH, 4, K)
        // the script, with its tail
        + p(TAIL, O, 8, K) + p('M84,464 C200,434 350,418 470,420 C420,420 200,442 78,476 Z', OL) + onPath('orlt', 29, K, 'Rockwell, DejaVu Serif, serif', 'ORLANDO', 250, ' font-weight="800"')
        + T([K, halo(K, 20)]) + T([W]) + `<clipPath id="orlu"><path d="M-30,404 L540,362 V480 H-30 Z"/></clipPath><g clip-path="url(#orlu)">${T([BH])}</g>`; } };

  // ---------- Honolulu: the ʻiwa ----------
  out['honolulu_islanders.png'] = { colors: ['#C8375F', '#0F5C5A', '#FFFFFF'],
    about: 'An ʻiwa, the great frigatebird, on wings patterned like kapa, the bark cloth of Hawaiʻi. The rows of triangles are of the kind printed on kapa with ʻohe kāpala, stamps of carved bamboo. The male blows up a red pouch at his throat to draw a mate. ʻIwa also means thief in Hawaiian, because the bird chases others until they drop their catch, and the word is used for a handsome person too, one who draws every eye the way the bird does hanging in the wind. ʻIwa roost on islets off Oʻahu. The Islanders joined in 1993, more than 2,000 miles from the nearest club on the American mainland.',
    svg: () => { const R = '#C8375F', RL = '#E8638A', RH = '#FFB3C6', RD = '#8F1F41', T = '#0F5C5A', TL = '#2C8B86', TH = '#8CCBC3', TD = '#0A3F40', K = '#051F22', W = '#FFFFFF', C = '#F4EDE0', FN = 'Britannic Bold, Britannic, DejaVu Sans, sans-serif';
      const ROOT = [[424, 34], [420, 46], [412, 60], [400, 74], [386, 90], [371, 106], [355, 122], [338, 140], [320, 158], [302, 176]];
      const END = [[574, 236], [546, 256], [516, 260], [480, 262], [446, 262], [414, 262], [384, 262], [356, 264], [330, 268], [306, 274]];
      const feather = (i) => { const [x0, y0] = ROOT[i], [x1, y1] = END[i], L = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI, w = i < 2 ? 21 : 19; return [`translate(${x0} ${y0}) rotate(${n1(a)})`, `M0,${-w * .8} C${n1(L * .5)},${n1(-w * 1.25)} ${n1(L * .84)},${n1(-w)} ${n1(L)},${n1(w * .35)} C${n1(L * .84)},${n1(w * .9)} ${n1(L * .5)},${w} 0,${w * .8} Z`, L, w]; };
      const COV = 'M262,200 C284,136 336,66 392,24 C410,8 442,12 452,38 C462,66 456,100 434,120 C402,142 360,174 334,212 C320,232 280,240 262,200 Z';
      const NECK = 'M206,60 C206,26 232,6 262,8 C288,10 302,26 304,44 L300,120 L330,230 V320 H170 V230 C192,180 208,120 206,60 Z';
      const BILL = 'M284,26 C316,34 352,46 380,60 C395,69 396,88 384,99 C382,87 376,81 364,76 C338,67 308,60 284,56 Z';
      const POUCH = 'M250,70 C276,56 306,66 312,96 C320,136 300,186 252,216 C206,190 184,146 190,108 C196,72 226,60 250,70 Z';
      const TAILF = 'M190,300 L158,482 C196,460 230,434 250,400 C270,434 304,460 342,482 L310,300 Z';
      const F = [...ROOT.keys()];
      const wingSil = (c, w) => p(COV, c, w, c) + F.map(i => { const [t, d] = feather(i); return `<g transform="${t}">${p(d, c, w, c)}</g>`; }).join('');
      const N = (c, e = '') => text(250, 366, 122, c, FN, 'ISLANDERS', fit(540) + e);
      const sil = (c, w) => both(wingSil(c, w)) + [NECK, BILL, TAILF].map(d => p(d, c, w, c)).join('') + N(c, halo(c, w + 18));
      // kapa: rows of stamped triangles that run along the bone of the wing
      const tri = (y, h, n, x0, s, c) => range(n, i => p(`M${x0 + i * s},${y} h${s} l${-s / 2},${-h} Z`, c));
      const kapa = `<g transform="translate(262 196) rotate(-50)">` + p('M-60,-80 H280 V120 H-60 Z', C) + p('M-60,-80 H280 V-30 H-60 Z', T) + p('M-60,-30 H280 V-23 H-60 Z', R) + tri(2, 22, 14, -40, 22, T) + ln('M-60,8 H280', T, 5) + p('M-60,16 H280 V46 H-60 Z', R) + tri(46, 26, 14, -51, 22, C) + ln('M-60,52 H280', T, 6) + p('M-60,60 H280 V120 H-60 Z', TL) + tri(84, 20, 14, -40, 22, C) + '</g>';
      const wing = F.slice().reverse().map(i => { const [t, d, L, w] = feather(i); return `<g transform="${t}">${p(d, i % 2 ? T : TD, 8, K)}${ln(`M${n1(L * .45)},${n1(-w * .55)} C${n1(L * .7)},${n1(-w * .7)} ${n1(L * .86)},${n1(-w * .4)} ${n1(L * .93)},${n1(w * .05)}`, i % 2 ? TH : TL, 5)}</g>`; }).join('') + p(COV, C, 9, K) + clip('hnlk', COV, kapa) + p(COV, 'none', 8, K);
      return box(-86, -14, 672, 512)
        + sil(K, 40) + sil(W, 27) + sil(K, 12)
        // forked tail
        + p(TAILF, TD, 9, K) + clip('hnlt', TAILF, p('M190,300 L158,482 L208,446 L232,300 Z', T) + p('M310,300 L342,482 L292,446 L268,300 Z', T) + ln('M196,436 L186,462 M304,436 L314,462', TL, 6)) + p(TAILF, 'none', 6, K)
        + both(wing)
        // body, head, pouch
        + p(NECK, TD, 9, K) + clip('hnln', NECK, p('M212,60 C212,34 236,14 262,16 C240,40 226,70 218,120 L186,250 H160 Z', T) + range(5, r => range(8, i => ln(`M${176 + i * 22 + r % 2 * 11},${212 + r * 16} q9,14 18,0`, T, 5)))) + ln('M216,54 C222,34 238,20 256,19', TL, 7)
        + p(BILL, C, 8, K) + p('M362,50 C384,60 396,78 384,99 C382,87 376,81 360,75 Z', '#9DB3B0') + ln('M290,43 C314,49 338,57 360,66', K, 5) + p(BILL, 'none', 6, K)
        + p(POUCH, R, 9, K) + clip('hnlp', POUCH, p('M312,80 C326,140 300,200 250,220 L236,206 C284,180 300,130 290,70 Z', RD) + p('M204,120 C200,94 218,78 238,82 C222,98 216,120 222,146 C210,142 206,132 204,120 Z', RL) + ln('M252,92 C262,126 262,168 252,200 M280,96 C286,120 282,150 270,176', RD, 4)) + ln('M211,116 C211,102 218,94 227,91', W, 8) + p(POUCH, 'none', 6, K)
        + dot(262, 36, 12, K) + dot(263, 35, 8, W) + dot(265, 35, 5, K) + ln('M246,22 C256,18 268,20 278,27', K, 7)
        // the name
        + N(K, halo(K, 22)) + N(R) + `<clipPath id="hnlu"><path d="M-20,240 H520 V322 H-20 Z"/></clipPath><g clip-path="url(#hnlu)">${N(RL)}</g>` + N('none', ' stroke="#FFFFFF" stroke-width="4"')
        + p('M126,390 H374 L356,434 H144 Z', W, 9, K) + text(250, 424, 35, T, FN, 'HONOLULU', fit(190)); } };

  // ---------- 1993 All-Star Game: the weaver's pulley ----------
  out['allstar_1993.png'] = { colors: ['#8C4A22', '#23407F', '#F2B33D'],
    about: 'Abidjan hosts the 1993 All-Star Game, and the logo is a loom pulley: a small wooden stirrup with a spool in it that hangs above a weaver and carries the cord of the heddles, the frames that part the threads. The Baule and the Guro of Côte d\'Ivoire have long carved a head on the top, of a person, a bird or, as here, an elephant, though a plain one would work as well. The weaver works outdoors where everybody passes, and scholars have suggested that a fine pulley was the carver\'s best advertisement. The elephant is on the country\'s coat of arms. The name of the game, Match des étoiles, is on a band of blue and white cloth, woven in narrow strips.',
    svg: () => { const B = '#8C4A22', BL = '#B96A34', BH = '#E2A163', BD = '#5C2B10', BX = '#381706', K = '#1B0B04', I = '#23407F', IL = '#4A6DB5', ID = '#152850', W = '#FFFFFF', C = '#FFF4DC', Y = '#F2B33D', YL = '#FFDA85', IV = '#FBEFD3', IS = '#D3B98A', FN = 'Bernard MT Condensed, DejaVu Serif, serif';
      const EAR = 'M196,66 C160,26 96,14 56,44 C22,70 22,124 44,162 C62,196 92,222 126,226 C152,226 176,206 190,176 Z';
      const HEAD = 'M250,-8 C292,-8 326,20 334,62 C340,98 330,134 316,164 C306,190 296,206 290,226 H210 C204,206 194,190 184,164 C170,134 160,98 166,62 C174,20 208,-8 250,-8 Z';
      const TRUNK = 'M206,150 C214,196 218,232 218,272 C218,316 226,346 256,350 C290,354 314,330 308,302 C304,284 284,280 276,292 C272,300 278,306 274,310 C266,314 262,300 264,280 C268,236 284,196 294,150 Z';
      const TUSK = 'M196,176 C186,210 178,240 150,262 C142,268 144,280 156,278 C192,270 214,238 222,196 Z';
      const ARCH = 'M250,186 C340,186 392,244 392,330 V420 H336 V336 C336,280 304,246 250,246 C196,246 164,280 164,336 V420 H108 V330 C108,244 160,186 250,186 Z';
      const CL = 'M-14,408 C80,424 170,396 250,408 C330,420 420,396 514,408 V524 C420,512 330,536 250,524 C170,512 80,540 -14,524 Z';
      const fr = s => range(8, i => `M${s < 0 ? -14 : 514},${417 + i * 14} l${s * 26},${i % 2 ? 5 : -3} `);
      const sil = (c, w) => both(p(EAR, c, w, c)) + [HEAD, ARCH, CL].map(d => p(d, c, w, c)).join('') + p('M110,330 H390 V410 H110 Z', c, w, c) + ln(fr(-1) + fr(1), c, 10 + w);
      const wave = 'M-14,466 C80,482 170,454 250,466 C330,478 420,454 514,466';
      const adze = (list, c, w) => ln(list.map(([x, y, dx, dy]) => `M${x},${y} q${dx * .5 + 3},${dy * .5} ${dx},${dy}`).join(' '), c, w);
      return `<path id="abjm" d="M20,477 C100,488 170,464 250,476 C330,488 400,464 480,475" fill="none"/><path id="abjn" d="M20,504 C100,515 170,491 250,503 C330,515 400,491 480,502" fill="none"/>` + box(-60, -26, 620, 572)
        + sil(K, 40) + sil(W, 27) + sil(K, 12)
        // the inside of the stirrup, with the spool and its cord
        + p('M136,330 C136,270 180,226 250,226 C320,226 364,270 364,330 V420 H136 Z', BX)
        + ln('M214,250 V420 M286,250 V420', K, 14) + ln('M214,250 V420 M286,250 V420', YL, 7)
        + p('M150,338 H350 V404 H150 Z', BL, 8, K) + p('M154,342 H346 V354 H154 Z', BH) + p('M154,390 H346 V400 H154 Z', BD) + both(p('M144,328 H176 V412 H144 Z', B, 8, K) + p('M149,333 H158 V408 H149 Z', BH))
        + p(ARCH, B, 9, K) + clip('abja', ARCH, p('M250,186 C160,186 108,244 108,330 V420 H124 V332 C124,254 170,204 250,204 Z', BH) + p('M250,246 C304,246 336,280 336,336 V420 H352 V332 C352,270 310,230 250,230 Z M392,330 V420 H376 V330 C376,250 330,206 250,204 V186 C340,186 392,244 392,330 Z', BD)
            + both(range(5, i => p(`M116,${318 + i * 20} l20,-9 l20,9 l-20,9 Z`, BD, 0) + ln(`M116,${318 + i * 20} l20,-9 l20,9`, BH, 3)))) + p(ARCH, 'none', 6, K)
        // ears, fluted with the adze
        + both(p(EAR, B, 10, K) + clip('abje', EAR, p('M196,66 C160,26 96,14 56,44 C22,70 22,124 44,162 L70,150 C54,110 60,80 84,62 C116,44 160,56 190,90 Z', BL) + range(7, i => { const a = 158 - i * 21 + 40; const [x, y] = at(182, 118, 150, a); return ln(`M182,118 Q${P(at(182, 118, 80, a + 9))} ${n1(x)},${n1(y)}`, i % 2 ? BD : BX, 6) + ln(`M${P(at(182, 118, 50, a + 11))} Q${P(at(182, 118, 85, a + 13))} ${P(at(182, 118, 120, a + 7))}`, BH, 4); })) + p(EAR, 'none', 7, K))
        // head
        + both(p(TUSK, IV, 8, K) + ln('M208,206 C200,236 182,258 160,270', IS, 6))
        + p(HEAD, BL, 9, K) + clip('abjh', HEAD, p('M250,-10 H340 V230 H262 C300,170 310,80 250,-10 Z', B) + p('M312,20 C334,80 326,150 290,230 H350 V0 Z', BD) + ln('M184,70 C190,36 212,14 238,8', BH, 10)
            // the plaited crest, the brow
            + p('M226,-10 H274 L266,84 C260,96 240,96 234,84 Z', BD, 6, K) + range(6, i => ln(`M${231 + i},${6 + i * 14} L250,${15 + i * 14} L${269 - i},${6 + i * 14}`, i % 2 ? BH : Y, 5))
            + both(ln('M180,86 C194,68 214,68 230,84', K, 8) + p('M182,112 C194,94 216,96 228,114 C216,126 194,126 182,112 Z', IV, 7, K) + p('M182,110 C194,92 216,94 228,112 C214,106 196,106 182,110 Z', BD, 5, K) + dot(206, 115, 5.5, K) + [[178, 136], [190, 142], [178, 150], [190, 156]].map(([x, y]) => p(`M${x - 5},${y} h10`, 'none', 5, BX)).join(''))) + p(HEAD, 'none', 7, K)
        + p(TRUNK, BL) + ln('M208,166 C214,200 218,236 218,272 C218,316 226,346 256,350 C290,354 314,330 308,302 C304,284 284,280 276,292 C272,300 278,306 274,310 C266,314 262,300 264,280 C268,236 282,200 292,166', K, 9) + clip('abjt', TRUNK, p('M250,140 H300 C286,200 270,240 266,290 C266,310 270,316 280,316 H330 V370 H230 C250,330 236,220 250,140 Z', B) + ln('M222,170 C230,210 232,250 232,290 C232,316 238,330 250,336', BH, 8) + range(9, i => ln(`M${[208, 212, 214, 216, 217, 217, 217, 218, 222][i]},${170 + i * 18} q${[38, 34, 30, 27, 25, 24, 22, 22, 24][i]},14 ${[78, 70, 63, 57, 52, 48, 47, 48, 52][i]},0`, BX, 5))) 
        // the woven band
        + ln(fr(-1) + fr(1), K, 13) + ln(fr(-1) + fr(1), C, 6)
        + p(CL, I, 9, K) + clip('abjc', CL, range(9, i => p(`M${-14 + i * 60},400 h30 V540 h-30 Z`, ID, 0, 'none', ' opacity=".45"')) + ln('M-14,420 C80,436 170,408 250,420 C330,432 420,408 514,420 M-14,512 C80,528 170,500 250,512 C330,524 420,500 514,512', C, 5) + ln('M-14,427 C80,443 170,415 250,427 C330,439 420,415 514,427', Y, 4) + ln(range(27, i => `${i ? 'L' : 'M'}${-10 + i * 20},${n1((i % 2 ? 409 : 415) + 6 * Math.sin(i / 27 * Math.PI * 4))} `), IL, 4)) + p(CL, 'none', 6, K)
        + onPath('abjm', 54, K, FN, 'MATCH DES ÉTOILES', 444, halo(K, 12)) + onPath('abjm', 54, C, FN, 'MATCH DES ÉTOILES', 444) + onPath('abjn', 21, YL, FN, 'ABIDJAN', 116)
        + text(250, 390, 50, K, FN, '1993', fit(108) + halo(K, 10)) + text(250, 390, 50, YL, FN, '1993', fit(108)); } };


  // Accents and Cyrillic as numeric references, so a page with no declared encoding cannot garble them.
  for (const l of Object.values(out)) { const draw = l.svg; l.svg = () => draw().replace(/[^\x00-\x7f]/g, c => `&#${c.codePointAt(0)};`); }
  return out;
};
