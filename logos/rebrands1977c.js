// 1977: new marks for the Rome Eagles, Bogotá, Edmonton and Calgary, and Cologne's All-Star Game. Same rules as
// logos/sixties.js: a different idea each, built on the city's own craft and history, no pinned baseball, no banner.
// `data-edge` marks the outline.
module.exports = () => {
  const W = '#fff', out = {};
  const flip = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const p = (d, fill, w, stroke) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const f = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
  const ln = (d, c, w, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const n1 = v => v.toFixed(1);
  const pol = (cx, cy, r, a) => `${n1(cx + r * Math.cos(a))},${n1(cy + r * Math.sin(a))}`;
  const g = (tr, s) => `<g transform="${tr}">${s}</g>`;
  const halo = (st, w) => st ? ` stroke="${st}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"` : '';
  const fit = len => len ? ` textLength="${len}" lengthAdjust="spacingAndGlyphs"` : '';
  const text = (s, x, y, z, fam, fill, len, st, w = 9, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${z}" fill="${fill}" text-anchor="middle"${fit(len)}${halo(st, w)} ${extra}>${s}</text>`;
  const arc = (id, d, s, z, fam, fill, len, st, w = 9, extra = '') => `<path id="${id}" d="${d}" fill="none"/><text font-family="${fam}" font-size="${z}" fill="${fill}" text-anchor="middle"${halo(st, w)} ${extra}><textPath href="#${id}" startOffset="50%"${fit(len)}>${s}</textPath></text>`;
  const cubic = (a, b, c, d, t) => [0, 1].map(k => (1 - t) ** 3 * a[k] + 3 * (1 - t) ** 2 * t * b[k] + 3 * (1 - t) * t * t * c[k] + t ** 3 * d[k]);
  const BOLD = 'font-weight="bold"', DJ = 'DejaVu Serif, serif', RB = 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif', XB = 'font-weight="800"';

  // ---------- Rome: the eagle in the marble floor ----------
  out['rome_eagles_1977.png'] = { colors: ['#3B2A6E', '#D4AF37'], about: 'In the 1100s and 1200s Rome\'s marble workers, the Cosmati and their rivals, laid church floors out of the ancient city. They sawed old columns of purple porphyry into round slices, like a sausage, and set them in bands of tiny triangles cut from colored stone. The new crest is a floor of theirs stood on end, with a slice of porphyry behind the eagle and a border counted out in triangles. The eagle keeps hold of a thunderbolt, as Jupiter\'s did. The four discs along the top spell S.P.Q.R., the Senate and People of Rome, which the city still puts on its drain covers.',
    svg: () => { const P = '#3B2A6E', PL = '#5A469A', D = '#1B1238', Y = '#D4AF37', Y2 = '#E2C255', YL = '#F7DE8B', YD = '#94701A', C = '#FFFAEC', M = '#D8CBAE';
      const BODY = 'M42,72 V300 C42,400 130,456 250,492 C370,456 458,400 458,300 V72 Z', X = [94, 198, 302, 406];
      const discs = r => X.map(x => `M${x - r},66 a${r},${r} 0 1 0 ${2 * r},0 a${r},${r} 0 1 0 ${-2 * r},0 Z`).join('');
      // border of triangles, walked down the left side and mirrored
      const pts = []; for (let i = 0; i < 8; i++) pts.push([62, 128 + i * 21.5, 0, 1]);
      { const a = [62, 300], b = [62, 386], c = [142, 438], d = [250, 471]; let last = a; pts.push([62, 300, 0, 1]);
        for (let i = 1; i <= 400; i++) { const q = cubic(a, b, c, d, i / 400), h = Math.hypot(q[0] - last[0], q[1] - last[1]); if (h >= 21.3) { pts.push([...q, (q[0] - last[0]) / h, (q[1] - last[1]) / h]); last = q; } } }
      const tri = pts.map(([x, y, tx, ty], i) => { const nx = -ty, ny = tx, s = 9.6, h = 12; const at = (u, v) => `${n1(x + tx * u + nx * v)},${n1(y + ty * u + ny * v)}`; return f(`M${at(-s, h)} L${at(s, h)} L${at(0, -h)} Z`, i % 2 ? P : YD); }).join('');
      const IN = 'M80,118 V300 C80,378 152,424 250,452 C348,424 420,378 420,300 V118 Z';
      const field = range(13, r => range(14, c => { const x = 68 + c * 28 + (r % 2) * 14, y = 204 + r * 20; return f(`M${x},${y - 8} L${x + 11},${y} L${x},${y + 8} L${x - 11},${y} Z`, (c + (r >> 1)) % 3 ? PL : YD); }));
      const cx = 250, cy = 316;
      const speck = range(60, i => dot(n1(cx + Math.cos(i * 2.4) * Math.sqrt(i) * 11.4), n1(cy + Math.sin(i * 2.4) * Math.sqrt(i) * 11.4), 1.7 + (i % 3) * 0.5, '#8E7BC8'));
      const ring = dot(cx, cy, 124, C, 7, D) + range(23, i => { const a = Math.PI * 0.84 + i * (Math.PI * 1.32) / 22; return f(`M${pol(cx, cy, 118, a - .08)} L${pol(cx, cy, 118, a + .08)} L${pol(cx, cy, 100, a)} Z`, i % 2 ? YD : P); }) + dot(cx, cy, 95, P, 6, D) + speck;
      const fe = (x, y, len, w, a, fill) => g(`translate(${n1(x)} ${n1(y)}) rotate(${n1(a)})`, p(`M0,${-w * .32} C${len * .4},${-w * .6} ${len * .8},${-w * .55} ${len},0 C${len * .8},${w * .55} ${len * .4},${w * .6} 0,${w * .32} Z`, fill, 6, D) + ln(`M${n1(len * .3)},0 H${n1(len * .78)}`, YD, 3));
      const wing = range(8, i => { const u = i / 7, x = 366 - 76 * u, y = 214 + 40 * u * u; return fe(x, y, 62 + 44 * Math.sin(Math.PI * (0.25 + u * .7)), 27, -8 + u * 104, i % 2 ? Y : Y2); })
        + range(6, i => { const u = i / 5, x = 360 - 72 * u, y = 216 + 34 * u * u; return fe(x, y, 44, 25, 4 + u * 92, YL); })
        + p('M268,268 C284,236 318,202 356,196 C376,194 388,206 382,220 C374,234 350,230 330,240 C308,252 298,276 286,292 Z', Y, 7, D) + ln('M296,252 C314,230 336,216 362,212', YL, 6);
      const tail = [-34, 34, -18, 18, 0].map(a => fe(250, 344, 66, 28, 90 + a, a % 34 ? Y2 : Y)).join('');
      const leg = p('M262,330 C286,326 298,346 290,366 L278,382 H262 Z', Y, 6, D) + ln('M272,350 l8,6 M268,362 l8,5', YD, 4);
      const claw = p('M258,380 C258,372 290,372 292,380 L294,398 C288,404 284,398 283,392 C282,402 274,404 272,394 C270,402 262,402 260,394 Z', YL, 5, D);
      const bolt = p('M250,376 C224,370 204,376 186,382 L190,370 L160,384 L190,402 L186,390 C206,394 228,396 250,392 C272,396 294,394 314,390 L310,402 L340,384 L310,370 L314,382 C296,376 276,370 250,376 Z', C, 6, D);
      const body = p('M250,236 C278,236 290,262 288,296 C286,332 268,352 250,362 C232,352 214,332 212,296 C210,262 222,236 250,236 Z', Y, 7, D) + range(4, r => { const n = r > 2 ? 2 : 3; return range(n, c => { const x = 250 + (c - (n - 1) / 2) * 22, y = 276 + r * 17; return ln(`M${x - 9},${y} Q${x},${y + 13} ${x + 9},${y}`, YD, 4); }); });
      const head = p('M232,262 C222,244 224,232 230,222 C216,226 200,226 192,238 C190,222 196,206 212,200 C222,188 244,184 260,192 C280,202 284,226 276,262 C268,254 264,262 258,266 C252,258 244,260 240,266 Z', C, 7, D) + p('M212,200 C196,204 186,218 188,244 C198,232 214,232 228,222 C230,212 224,202 212,200 Z', YL, 6, D) + dot(236, 212, 5.5, D) + ln('M222,202 L246,203', D, 5) + ln('M262,214 C268,226 268,236 264,246', M, 5);
      return box(27, -1, 446, 508) + p(BODY + discs(52), D, 30, D) + f(BODY, C) + clip('ro77b', BODY, flip(tri)) + p('M42,72 V300 C42,400 130,456 250,492 C370,456 458,400 458,300 V72', 'none', 6, D)
        + p(IN, D, 6, D) + clip('ro77i', IN, field + f('M70,112 H430 V184 H70 Z', P) + ln('M70,186 H430', Y, 6)) + ring
        + X.map((x, i) => dot(x, 66, 50, C, 6, D) + range(16, k => f(`M${pol(x, 66, 46, k * Math.PI / 8 - .17)} L${pol(x, 66, 46, k * Math.PI / 8 + .17)} L${pol(x, 66, 35, k * Math.PI / 8)} Z`, k % 2 ? YD : P)) + dot(x, 66, 33, P, 5, D) + text('SPQR'[i], x, 83, 46, DJ, YL, 0, '', 0, BOLD)).join('')
        + text('EAGLES', 250, 173, 56, 'Castellar, Trajan Pro, DejaVu Serif, serif', YL, 300, D, 8, BOLD)
        + arc('ro77t', `M${cx - 118},${cy} A118,118 0 0 0 ${cx + 118},${cy}`, 'ROMA 1924', 25, DJ, P, 146, '', 0, BOLD)
        + tail + flip(wing) + body + flip(leg) + bolt + flip(claw) + head;
    } };

  // ---------- Bogotá: La Pola, the seamstress ----------
  out['bogota_libertadores_1977.png'] = { colors: ['#E3A81E', '#22305E'], about: 'One of the liberators of Colombia was a seamstress. Policarpa Salavarrieta, La Pola, took in sewing in the houses of Bogotá\'s royalists during the Spanish reconquest, listened while she worked, and passed what she heard to the patriot guerrillas. The Spanish shot her in the city on November 14, 1817, and in 1967 the date became the Day of the Colombian Woman. In the 1970s her portrait is on the two-peso note, so the new mark sets her before the engraved rosette of a banknote. She is embroidering the club\'s name, and holds the needle up like a sword.',
    svg: () => { const Y = '#E3A81E', YL = '#FFDB78', YD = '#B57A0C', N = '#22305E', NL = '#4A609F', D = '#0D1530', R = '#A60003', RL = '#D8322C', C = '#FFF9EA', M = '#E6D8B8', S = '#D99B6C', SD = '#AE6B43', H = '#1C1214';
      const cx = 250, cy = 198;
      const ros = (R0, amp, n, ph = 0) => { let d = ''; for (let i = 0; i <= 360; i++) { const a = i * Math.PI / 180; d += (i ? 'L' : 'M') + pol(cx, cy, R0 + amp * Math.cos(n * a + ph), a); } return d + 'Z'; };
      const EDGE = ros(184, 7, 24);
      const lathe = range(8, i => ln(ros(152, 20, 24, i * Math.PI / 4), i % 2 ? YD : NL, 2.2)) + range(6, i => ln(ros(104, 24, 16, i * Math.PI / 3), i % 2 ? YD : NL, 2));
      const CLOTH = 'M26,346 C70,326 116,330 160,340 C220,354 290,352 344,336 C392,322 436,326 474,342 C466,380 468,420 482,462 C452,476 420,470 392,478 C352,490 312,476 268,482 C226,488 186,476 146,484 C108,490 60,480 18,466 C32,424 34,384 26,346 Z';
      const HAT = 'M130,112 C132,96 168,92 196,96 C198,52 216,26 250,26 C284,26 302,52 304,96 C332,92 368,96 370,112 C364,132 304,136 250,136 C196,136 136,132 130,112 Z';
      const FACE = 'M200,128 C196,170 200,204 222,228 C236,242 264,242 278,228 C300,204 304,170 300,128 C280,112 220,112 200,128 Z';
      const HAIR = 'M196,118 C178,150 178,204 192,240 C200,262 214,270 226,262 L274,262 C286,270 300,262 308,240 C322,204 322,150 304,118 Z';
      const DRESS = 'M98,372 C102,318 130,288 172,274 L214,258 H286 L328,274 C370,288 398,318 402,372 Z';
      const braid = range(6, i => { const y = 238 + i * 21, x = 192 - Math.sin(i * .5) * 12; return p(`M${x - 17},${y - 6} C${x - 14},${y - 16} ${x + 12},${y - 16} ${x + 16},${y - 4} C${x + 12},${y + 14} ${x},${y + 20} ${x - 4},${y + 18} C${x - 14},${y + 12} ${x - 18},${y + 4} ${x - 17},${y - 6} Z`, H, 5, D) + ln(`M${x - 8},${y - 4} C${x},${y - 2} ${x + 4},${y + 4} ${x + 2},${y + 10}`, '#6A4A4A', 3.5); });
      const figure = p(HAIR, H, 8, D) + p(DRESS, N, 9, D) + clip('bo77d', DRESS, ln('M140,300 C130,330 128,350 130,376 M360,300 C370,330 372,350 370,376', NL, 6))
        + p('M214,250 H286 L306,272 C300,306 276,326 250,334 C224,326 200,306 194,272 Z', S, 7, D) + f('M218,250 H282 C278,272 264,284 250,284 C236,284 222,272 218,250 Z', SD)
        + p('M194,268 C188,302 214,332 250,346 C286,332 312,302 306,268 L292,276 C290,298 274,314 250,322 C226,314 210,298 208,276 Z', C, 6, D) + ln('M203,292 l10,-5 M216,312 l8,-9 M236,326 l4,-10 M264,326 l-4,-10 M284,312 l-8,-9 M297,292 l-10,-5', M, 4)
        + ln('M216,262 C224,282 238,292 250,294 C262,292 276,282 284,262', D, 9) + ln('M216,262 C224,282 238,292 250,294 C262,292 276,282 284,262', Y, 5) + p('M250,288 l9,11 l-9,13 l-9,-13 Z', RL, 4.5, D)
        + p(FACE, S, 8, D) + clip('bo77f', FACE, f('M276,120 C290,160 284,206 256,242 H310 V110 Z', SD, ' opacity=".45"') + f('M190,110 H310 V132 C290,132 266,138 250,150 C234,138 210,132 190,132 Z', H))
        + flip(ln('M209,162 C217,152 230,152 239,158', H, 7) + p('M211,175 C218,166 232,166 239,175 C232,182 218,182 211,175 Z', W, 4, D) + dot(226, 174, 5.4, H) + ln('M209,175 C217,164 233,164 240,174', H, 5))
        + ln('M250,172 C248,186 243,194 243,199 C247,203 254,203 258,200', D, 4) + p('M232,216 C240,210 246,212 250,214 C254,212 260,210 268,216 C262,226 238,226 232,216 Z', R, 4, D) + ln('M234,216 H266', D, 3)
        + flip(p('M196,192 a6,6 0 1 1 1,0 l5,14 h-12 Z', YL, 4, D))
        + p(HAT, N, 9, D) + clip('bo77h', HAT, f('M190,82 C220,98 280,98 310,82 V104 C280,118 220,118 190,104 Z', R) + ln('M190,82 C220,98 280,98 310,82 M190,105 C220,119 280,119 310,105', Y, 5) + ln('M222,48 C216,58 212,66 211,74', NL, 7)) + ln(HAT, D, 9)
        + braid;
      // the raised hand and the needle
      const SLV = 'M352,352 C372,318 372,286 376,262 L424,268 C432,310 426,340 414,362 Z';
      const hand = p(SLV, N, 9, D) + ln('M392,296 C390,316 386,330 378,344', NL, 6) + p('M370,252 L430,260 L427,280 L368,272 Z', C, 6, D) + p('M376,254 C368,236 366,214 376,202 C384,194 392,194 396,200 L418,206 C430,212 432,232 426,258 Z', S, 7, D) + ln('M396,214 H414 M394,226 H418 M394,238 H418', SD, 5);
      const NT = 'translate(392 208) rotate(12)';
      const needle = g(NT, p('M-5,30 L-9,-128 C-10,-160 10,-160 9,-128 L5,30 Z', '#F4F1E6', 7, D) + ln('M0,-112 V-138', D, 8));
      const thumb = p('M378,232 C366,222 368,206 380,204 L404,210 C412,214 410,226 402,226 Z', S, 6, D);
      const thread = 'M418,86 C462,70 480,130 462,190 C446,244 448,270 462,300 C474,328 464,340 452,354 C436,372 440,384 438,402';
      return box(4, -4, 492, 508) + p(EDGE, D, 26, D) + p(CLOTH, D, 26, D) + p(HAT, D, 26, D) + g(NT, ln('M0,0 V-140', D, 44)) + ln(thread, D, 28) + p(SLV, D, 24, D)
        + p(EDGE, Y, 5, YL) + clip('bo77e', EDGE, dot(cx, cy, 134, YL) + lathe) + figure + needle + hand + thumb
        + p(CLOTH, C, 9, D) + clip('bo77c', CLOTH, ln('M160,340 C156,356 158,366 164,376 M344,336 C350,352 348,362 342,372 M84,332 C80,344 82,352 86,362', M, 7) + ln('M10,452 C60,468 108,476 146,470 C186,462 226,474 268,468 C312,462 352,476 392,464 C420,456 452,462 490,448', R, 10)) + ln(CLOTH, D, 9)
        + ln(thread, D, 9) + ln(thread, Y, 5)
        + text('Libertadores', 248, 416, 82, 'Brush Script MT, DejaVu Serif, cursive', N, 392, '', 0, `stroke="${N}" stroke-width="2.5"`)
        + text('BOGOTÁ', 250, 452, 27, DJ, R, 160, C, 6, BOLD);
    } };

  // ---------- Edmonton: the man on the trail ----------
  out['edmonton_klondikers_1977.png'] = { colors: ['#E0A526', '#3B4A54'], about: 'The shovel gives way to the man who carried it, some months out of Edmonton on the overland road to the Klondike, with no gold yet and the trail frozen into his beard. The town\'s merchants had told him it was the short way. When the Mounted Police sent Inspector J. D. Moodie to look the route over in 1897, he needed almost a year only to reach the Liard River. In his snow goggles are the spruces, the northern lights and all the gold he still expects to find.',
    svg: () => { const Y = '#E0A526', YL = '#FFDC7A', G = '#3B4A54', GL = '#6D808C', GD = '#26323A', D = '#11191E', C = '#FFFFFF', I = '#CFE3EC', ID = '#93B4C3', S = '#E9A77F', SD = '#C9764F';
      const HAT = 'M84,176 C66,150 70,124 86,112 C78,84 100,64 122,64 C130,38 162,26 184,36 C202,12 240,8 256,24 C284,6 318,16 328,38 C356,28 382,42 384,68 C410,70 426,94 416,116 C432,132 432,156 416,176 C360,150 140,150 84,176 Z';
      const FLAP = 'M100,150 C70,160 58,186 66,206 C48,222 46,246 58,262 C44,280 50,306 68,314 C70,334 92,342 108,334 C122,342 140,330 140,314 L150,196 Z';
      const BEARD = 'M110,290 C96,310 90,336 92,362 L100,412 L116,390 L130,446 L150,408 L168,470 L190,424 L212,488 L234,438 L250,500 L266,438 L288,488 L310,424 L332,470 L350,408 L370,446 L384,390 L400,412 L408,362 C410,336 404,310 390,290 C350,250 150,250 110,290 Z';
      const tuft = (x, y, a, c = GL) => g(`translate(${x} ${y}) rotate(${a})`, ln('M-9,-8 C-4,0 -2,6 -1,12 M2,-10 C4,-2 4,4 3,10 M12,-6 C10,0 8,4 6,8', c, 5));
      const LENS = 'M126,216 C126,184 150,174 184,174 C218,174 236,188 236,214 C236,248 216,264 182,264 C146,264 126,250 126,216 Z';
      const spruce = (x, y, h) => f(`M${x},${y - h} L${x + h * .16},${y - h * .62} H${x + h * .08} L${x + h * .25},${y - h * .3} H${x + h * .13} L${x + h * .34},${y} H${x - h * .34} L${x - h * .13},${y - h * .3} H${x - h * .25} L${x - h * .08},${y - h * .62} H${x - h * .16} Z`, D);
      const lens = clip('ed77l', LENS, f('M120,170 H240 V270 H120 Z', G) + f('M120,198 C146,170 170,206 196,184 C214,168 228,180 244,172 V206 C226,214 214,202 196,218 C172,238 146,206 120,232 Z', Y) + f('M120,208 C146,182 170,216 196,196 C214,180 228,192 244,184 V192 C226,200 214,188 196,204 C172,224 146,192 120,216 Z', YL) + f('M120,248 C150,236 210,236 244,248 V270 H120 Z', C) + spruce(146, 258, 40) + spruce(170, 262, 52) + spruce(196, 260, 36) + spruce(216, 262, 46));
      const goggles = ln('M60,214 H440', D, 34) + ln('M62,214 H438', '#7A4A22', 20) + ln('M70,214 H430', '#A96E38', 5, ' stroke-dasharray="9 12"')
        + flip(p(LENS, Y, 24, D) + p(LENS, Y, 12, Y) + p(LENS, GD, 5, D) + lens + ln('M144,206 C148,192 158,186 172,185', C, 6) + ln(LENS, D, 5)) + ln('M236,208 C244,200 256,200 264,208', D, 20) + ln('M236,208 C244,200 256,200 264,208', Y, 9);
      const nose = p('M250,226 C230,236 214,262 222,280 C230,294 270,294 278,280 C286,262 270,236 250,226 Z', S, 7, D) + f('M228,270 C234,284 266,284 272,270 C274,280 268,288 250,288 C232,288 226,280 228,270 Z', SD) + ln('M240,250 C236,256 234,260 233,266', '#FFD3B5', 6);
      const MUS = 'M250,284 C222,268 176,276 150,300 C136,314 122,316 110,312 C118,340 150,350 184,342 C212,336 236,322 250,308 Z';
      const ice = flip(ln('M150,404 V390 M190,420 V404 M234,434 V424', ID, 6) + [[130, 430], [168, 452], [212, 470]].map(([x, y]) => ln(`M${x},${y - 20} V${y}`, I, 7)).join(''));
      const BAND = 'M84,176 C66,150 70,124 86,112 C150,82 350,82 414,112 C434,126 434,156 416,176 C360,150 140,150 84,176 Z';
      return box(33, -4, 434, 522) + p(HAT, D, 28, D) + flip(p(FLAP, D, 28, D)) + p(BEARD, D, 28, D) + f('M110,150 H390 V320 H110 Z', D)
        + f('M118,150 H382 V300 H118 Z', S) + flip(f('M118,262 C150,250 180,262 200,290 L118,310 Z', SD))
        + flip(p(FLAP, G, 9, D) + tuft(78, 238, 20) + tuft(98, 262, 0) + tuft(76, 290, 25) + tuft(102, 312, 0) + tuft(92, 184, 10) + ln('M66,206 C74,208 78,214 80,220 M58,262 C66,262 72,266 74,272', D, 5))
        + p(BEARD, C, 9, D) + clip('ed77b', BEARD, flip(f('M80,280 C106,300 100,340 104,420 L80,440 Z', I)) + ice)
        + ln(BEARD, D, 9)
        + p(HAT, GD, 9, D) + clip('ed77h', HAT, [[128, 84, -10], [170, 62, 0], [214, 46, 10], [262, 48, 0], [304, 58, -10], [350, 74, 10], [386, 88, 20], [234, 74, -8], [286, 82, 5], [194, 82, 5]].map(q => tuft(...q)).join('')) + p(BAND, G, 9, D)
        + arc('ed77t', 'M74,162 C150,122 350,122 426,162', 'EDMONTON', 50, RB, YL, 290, D, 9, XB)
        + goggles + flip(p(MUS, C, 8, D) + ln('M232,300 C206,298 180,306 160,322 M222,316 C204,324 186,328 170,330', ID, 5)) + nose
        + arc('ed77k', 'M92,392 C180,408 320,408 408,392', 'KLONDIKERS', 58, RB, Y, 262, D, 10, XB);
    } };

  // ---------- Calgary: the bronc under the chinook arch ----------
  out['calgary_broncs_1977.png'] = { colors: ['#A6192E', '#C69C6D'], about: 'Calgary knows warm weather is coming by an arch in the western sky. It is the front edge of the cloud over the Rockies, with a strip of clear sky under it, and the wind that comes down off the mountains beneath it is the chinook, which can take a winter day from deep frost to melting in hours. The new mark throws the saddle off. Its bronc bucks loose under the chinook arch, with the wind in his mane and tail, and the peaks of the Rockies in the bright gap behind him.',
    svg: () => { const R = '#A6192E', RD = '#6E0D1C', T = '#C69C6D', TL = '#EBCFA4', C = '#FFF9EE', D = '#22100E', B = '#4A2318', BL = '#7D4429', O = '#F2B567';
      const DOME = 'M30,372 V250 C30,110 130,22 250,22 C370,22 470,110 470,250 V372 Z';
      const WORD = 'M16,366 H484 V452 C420,480 340,490 250,490 C160,490 80,480 16,452 Z';
      // the arch: a deep band of cloud with a ragged lower edge, clear sky under it
      let edge = ''; for (let i = 0; i <= 90; i++) { const a = Math.PI + i * Math.PI / 90, k = Math.abs(Math.sin(i * Math.PI / 10)); edge += (i ? 'L' : 'M') + n1(250 + (158 - 9 * k) * Math.cos(a)) + ',' + n1(262 + (150 - 9 * k) * Math.sin(a)); }
      const sky = f(DOME, C) + ln('M56,380 V252 C56,126 142,48 250,48 C358,48 444,126 444,252 V380', TL, 7) + f(edge + ' V400 H92 Z', O, ` stroke="${T}" stroke-width="12" stroke-linejoin="round"`) + f('M124,400 V280 C124,202 178,150 250,150 C322,150 376,202 376,280 V400 Z', TL);
      const peaks = p('M70,340 L122,270 L142,292 L180,232 L206,268 L236,216 L272,272 L302,238 L338,290 L368,258 L430,340 V384 H70 Z', T, 6, D)
        + f('M180,237 L201,266 L190,276 L182,263 L170,280 L163,264 Z M236,222 L263,264 L250,276 L238,257 L226,272 L216,252 Z M302,244 L326,279 L311,284 L301,270 L289,278 L283,265 Z M122,276 L136,293 L125,301 L113,288 Z M368,264 L389,292 L376,299 L366,286 L354,292 L348,285 Z', C) + p('M20,356 C120,326 190,350 250,342 C320,332 390,350 480,336 V400 H20 Z', RD, 6, D);
      // the horse: back humped, head tucked, heels in the air
      const BODY = 'M112,232 C132,196 162,176 190,168 C220,140 264,126 306,128 C344,126 384,138 396,166 C402,190 388,212 366,224 C348,234 332,230 318,224 C296,244 256,270 214,274 C192,276 176,270 164,262 C156,270 152,282 152,292 C150,308 140,318 134,330 C128,344 118,350 106,347 C94,344 88,334 90,320 C92,296 94,258 112,232 Z';
      const F1 = 'M168,246 C164,280 150,300 150,326 C150,342 158,356 162,374 L184,370 C182,352 178,340 180,326 C186,306 206,292 222,264 Z';
      const F2 = 'M210,258 C216,288 212,304 220,322 C226,340 236,352 242,368 L262,360 C256,342 246,328 246,314 C248,298 258,284 266,256 Z';
      const H1 = 'M346,152 C372,140 396,150 408,164 C424,170 432,168 440,158 C448,140 452,122 456,104 L478,110 C476,134 472,160 462,180 C450,202 424,212 400,212 C384,218 364,226 340,228 Z';
      const H2 = 'M340,140 C370,126 394,130 404,138 C414,132 418,118 420,104 C422,88 424,76 428,62 L449,68 C448,92 446,116 438,136 C430,152 414,164 396,172 Z';
      const HF = ['M159,370 L187,366 L194,391 L154,395 Z', 'M239,364 L264,355 L276,378 L245,389 Z', 'M425,66 L453,72 L466,47 L431,38 Z', 'M453,108 L482,114 L494,89 L459,81 Z'];
      const TAIL = 'M384,152 C376,122 352,110 322,112 C334,102 348,98 360,100 C342,86 318,84 296,92 C322,62 374,66 392,106 C400,124 400,140 398,158 Z';
      const MANE = 'M112,240 C92,232 84,214 88,196 C98,206 108,208 116,204 C104,192 102,176 108,160 C118,174 130,178 140,174 C132,160 134,146 144,134 C150,152 170,160 200,160 C176,178 150,190 134,210 C124,224 118,236 118,250 Z';
      const LOCK = 'M112,238 C98,242 80,240 66,228 C70,246 80,254 92,256 C86,264 76,268 66,268 C84,278 104,272 114,258 Z';
      const EAR = 'M118,240 C116,226 122,212 134,204 C140,216 138,230 130,242 Z';
      const sil = [BODY, F1, F2, H1, H2, MANE, TAIL, LOCK, ...HF];
      const hoof = i => p(HF[i], C, 7, D);
      const horse = p(H2, B, 8, D) + hoof(2) + p(F2, B, 8, D) + hoof(1) + p(TAIL, C, 7, D) + ln('M388,130 C380,106 364,96 346,94', T, 5)
        + p(H1, BL, 8, D) + hoof(3) + p(F1, BL, 8, D) + hoof(0) + p(BODY, BL, 9, D)
        + clip('ca77b', BODY, f('M164,262 C190,242 230,246 262,228 C290,212 306,204 326,206 C350,208 380,204 404,176 V300 H150 Z', B) + f('M150,256 C140,262 134,280 132,300 C130,320 120,336 104,350 L160,340 Z', B) + f('M84,250 L104,246 C100,276 102,306 106,326 L84,330 Z', C) + ln('M214,162 C244,144 290,142 330,146', '#B07446', 7))
        + f('M348,158 C372,146 396,156 404,170 C400,192 382,206 352,216 Z', BL) + ln('M346,164 C332,180 330,202 340,218 M176,250 C190,262 206,264 222,258', D, 6) + ln(BODY, D, 9) + f('M392,150 L416,170 L404,204 L380,206 Z', BL)
        + p(MANE, C, 7, D) + ln('M106,226 C112,222 118,220 124,214 M124,190 C132,188 140,186 148,184', T, 5) + p(EAR, BL, 6, D) + p(LOCK, C, 7, D)
        + p('M106,282 C112,272 124,272 130,280 C124,290 114,290 106,282 Z', C, 5, D) + dot(118, 281, 5, D) + ln('M102,270 L128,266', D, 5) + dot(102, 328, 4.5, D) + ln('M108,342 C116,340 122,334 126,326', D, 5);
      const TR = 'translate(38 40) scale(.82)';
      const dust = [[166, 354, 15], [194, 358, 12], [262, 352, 14], [236, 358, 11]].map(q => dot(...q, TL, 6, D)).join('');
      return box(3, 9, 494, 494) + p(DOME, D, 28, D) + p(WORD, D, 28, D) + clip('ca77d', DOME, sky + peaks) + ln('M30,372 V250 C30,110 130,22 250,22 C370,22 470,110 470,250 V372', R, 9)
        + arc('ca77t', 'M62,262 C62,140 144,79 250,79 C356,79 438,140 438,262', 'CALGARY', 37, RB, R, 168, '', 0, XB)
        + dust + g(TR, sil.map(d => p(d, D, 24, D)).join('')) + g(TR, horse)
        + p(WORD, R, 8, D) + ln('M30,380 H470', TL, 5) + ln('M30,444 C96,466 170,476 250,476 C330,476 404,466 470,444', TL, 5)
        + text('BRONCS', 250, 453, 82, RB, C, 404, D, 12, XB);
    } };

  // ---------- Cologne: the bottle that was named after the city ----------
  out['allstar_1977.png'] = { colors: ['#2F6B4F', '#C8322B'], about: 'Cologne hosts the 1977 All-Star Game, at the Rheinstadion of the Heinzels, and it is one of few cities to have given its name to a smell. Johann Maria Farina came there from Italy, made a light scent of citrus and flowers, and called it after his new home, eau de Cologne. The family firm he joined was founded in 1709 and is still in business. The logo is a flacon with the name of the game on its label, All-Star-Spiel, among what goes into it: bergamots, lemons and orange blossom. An orange blossom has five white petals, so the stars come from the perfumer too.',
    svg: () => { const G = '#2F6B4F', GL = '#63A584', GD = '#1B4634', D = '#0F261D', R = '#C8322B', Y = '#F6CF3A', YL = '#FFEC9A', YD = '#C28F12', C = '#FFFBEC', M = '#E9DDBB', LF = '#4E9A4B', LD = '#2C6A33', GO = '#C99A2E';
      const OLD = 'Old English Text MT, DejaVu Serif, serif';
      const BOT = 'M206,112 H294 V146 C330,154 372,170 386,206 V440 C386,462 374,474 352,474 H148 C126,474 114,462 114,440 V206 C128,170 170,154 206,146 Z';
      const leaf = (x, y, a, s = 1) => g(`translate(${x} ${y}) rotate(${a}) scale(${s})`, p('M0,0 C14,-26 48,-32 78,-4 C52,22 18,22 0,0 Z', LF, 6, D) + f('M4,1 C24,4 48,4 74,-3 C50,18 20,18 4,1 Z', LD) + ln('M6,0 C26,-2 46,-4 66,-4', D, 3.5));
      const blossom = (x, y, s, a = 0) => g(`translate(${x} ${y}) rotate(${a}) scale(${s})`, range(5, i => g(`rotate(${i * 72})`, p('M0,-6 C-20,-18 -18,-44 0,-56 C18,-44 20,-18 0,-6 Z', W, 6, D) + ln('M0,-20 V-38', M, 4))) + range(10, i => dot(...pol(0, 0, 13, i * .628).split(','), 4, Y, 2, YD)) + dot(0, 0, 6, LF, 3, D));
      const lemon = (x, y, a, s = 1) => g(`translate(${x} ${y}) rotate(${a}) scale(${s})`, p('M-56,0 C-50,-8 -46,-14 -40,-20 C-20,-42 20,-42 40,-20 C46,-14 52,-10 60,-6 C64,0 62,6 56,8 C50,12 46,16 40,20 C20,42 -20,42 -40,20 C-46,14 -52,8 -56,0 Z', Y, 7, D) + ln('M-26,-20 C-12,-30 8,-30 20,-24', YL, 7) + ln('M-20,24 C0,32 22,28 34,16', YD, 6) + [[-10, -4], [8, 6], [22, -6], [-24, 6]].map(q => dot(...q, 2.4, YD)).join(''));
      const slice = (x, y, r) => dot(x, y, r, '#A9BF3F', 7, D) + dot(x, y, r - 8, C) + range(8, i => { const a = i * Math.PI / 4 + .2; return f(`M${pol(x, y, 6, a + .39)} L${pol(x, y, r - 12, a + .08)} A${r - 12},${r - 12} 0 0 1 ${pol(x, y, r - 12, a + .7)} Z`, '#EED95A', ` stroke="#EED95A" stroke-width="3" stroke-linejoin="round"`); });
      const left = leaf(112, 300, 205, 1.05) + leaf(100, 240, 238, .95) + leaf(92, 410, 172, .8) + leaf(106, 200, 262, .8) + lemon(74, 342, -58, .95) + slice(88, 432, 42) + blossom(76, 246, .82, 10);
      const right = leaf(388, 300, -25, 1.05) + leaf(400, 240, -58, .95) + leaf(408, 410, 8, .8) + leaf(394, 200, -82, .8) + slice(424, 330, 44) + lemon(412, 432, 32, .95) + blossom(424, 244, .82, -10);
      const LAB = 'M134,248 C134,228 144,220 160,216 C190,208 216,202 250,202 C284,202 310,208 340,216 C356,220 366,228 366,248 V398 C366,418 356,426 340,430 C310,438 284,442 250,442 C216,442 190,438 160,430 C144,426 134,418 134,398 Z';
      const LI = 'M146,252 C146,238 152,232 166,228 C192,220 218,215 250,215 C282,215 308,220 334,228 C348,232 354,238 354,252 V394 C354,408 348,414 334,418 C308,426 282,430 250,430 C218,430 192,426 166,418 C152,414 146,408 146,394 Z';
      const ST = 'M218,30 C218,18 230,12 250,12 C270,12 282,18 282,30 L274,70 H226 Z';
      const fat = s => s.replace(/stroke="#0F261D" stroke-width="[\d.]+"/g, `stroke="${D}" stroke-width="30"`);
      return box(4, -4, 492, 498) + fat(left + right) + p(BOT, D, 28, D) + p(ST + 'M196,70 H304 V114 H196 Z', D, 28, D)
        + p(ST, GL, 8, D) + ln('M236,28 L238,58', '#CBEBD8', 7) + ln('M264,24 L260,62', G, 7) + p('M200,70 H300 V112 H200 Z', GO, 8, D) + ln('M216,74 V108 M233,74 V108 M250,74 V108 M267,74 V108 M284,74 V108', '#8A6414', 5)
        + p(BOT, G, 9, D) + clip('co77b', BOT, f('M114,206 L160,190 V480 H100 Z', GL) + f('M386,206 L340,190 V480 H400 Z', GD) + f('M206,140 C170,154 140,170 124,204 L160,190 C172,170 190,160 214,154 Z', '#A9D8BE') + ln('M130,226 V440', '#CBEBD8', 7) + ln('M160,190 C210,176 290,176 340,190', D, 5)) + ln(BOT, D, 9)
        + p('M200,122 C230,134 270,134 300,122 L298,140 C270,150 230,150 202,140 Z', R, 6, D)
        + left + right
        + p(LAB, GO, 8, D) + p(LI, C, 5, D) + `<path d="${LI}" fill="none" stroke="${GO}" stroke-width="3" transform="translate(250 322) scale(.93) translate(-250 -322)"/>`
        + text('All-Star-', 250, 292, 62, OLD, R, 178, '', 0, `stroke="${R}" stroke-width="1.5"`) + text('Spiel', 250, 347, 64, OLD, R, 128, '', 0, `stroke="${R}" stroke-width="1.5"`)
        + ln('M172,366 H232 M268,366 H328', GO, 4) + f('M250,358 l9,8 l-9,8 l-9,-8 Z', G)
        + text('KÖLN 1977', 250, 402, 30, DJ, GD, 172, '', 0, BOLD);
    } };

  return out;
};
