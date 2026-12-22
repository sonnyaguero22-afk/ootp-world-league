// The 1985 primary marks of Washington, Oklahoma City, San Diego and Vienna: one bold idea each, drawn with tones,
// highlights and texture in its main shape, readable small. `data-edge` marks the outline.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const ln = (d, c, w) => p(d, 'none', w, c);
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const at = (x, y, a, s, inner) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${s})">${inner}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const polar = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)];
  const word = (x, y, size, fill, fam, t, w, sc = 'none', sw = 0, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" stroke="${sc}" stroke-width="${sw}" paint-order="stroke" stroke-linejoin="round" text-anchor="middle" textLength="${w}" lengthAdjust="spacingAndGlyphs"${extra}>${t}</text>`;
  const flip = s => `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const both = s => s + flip(s);
  const starPts = (cx, cy, R, r, rot = 0) => Array.from({ length: 10 }, (_, i) => polar(cx, cy, i % 2 ? r : R, -90 + rot + i * 36));
  const poly = pts => 'M' + pts.map(q => q.map(n1).join(',')).join(' L') + ' Z';

  // ---------- Washington: the eagle of the Great Seal, with the District's shield ----------
  out['washington_nationals_1985.png'] = { colors: ['#AB0003', '#11225B'],
    about: 'The bald eagle on the Great Seal of the United States, adopted in 1782, carries the nation\'s shield on its breast. The 1985 mark gives it the District\'s instead: the three red stars and two red bars of the city\'s flag, from the coat of arms of George Washington\'s family, which the club first wore as a sleeve patch in 1900.',
    svg: () => { const R = '#AB0003', Rl = '#D8303A', Rd = '#6E0008', N = '#11225B', Nl = '#2E4A9A', Nx = '#5F7FC8', Nd = '#0A1539', K = '#060C24', W = '#FFFFFF', S = '#D3DAEA', Sd = '#9AA8C8', G = '#F2B632', Gl = '#FFDC7C', Gd = '#B87812';
      const blade = (L, w) => `M0,${-w * .8} C${L * .35},${-w * 1.15} ${L * .7},${-w * 1.2} ${L * .9},${-w * .7} C${L * 1.02},${-w * .3} ${L * 1.02},${w * .1} ${L * .94},${w * .4} C${L * .8},${w} ${L * .4},${w * 1.1} 0,${w * .9} Z`;
      // left wing: [x, y, angle, length, half width]
      const prim = [[124, 128, -97, 124, 17], [116, 134, -113, 132, 18], [110, 144, -130, 136, 19], [108, 156, -147, 134, 19], [110, 170, -164, 126, 19], [116, 186, -181, 116, 19], [128, 204, -198, 108, 19], [144, 222, -214, 100, 19], [162, 238, -229, 94, 19]];
      const cov = [[134, 130, -103, 66, 15], [126, 142, -126, 68, 16], [126, 158, -149, 66, 16], [132, 176, -172, 62, 16], [144, 196, -194, 58, 16], [160, 214, -214, 56, 16], [178, 230, -230, 54, 15]];
      const ARM = 'M250,190 C226,178 204,160 184,138 C166,116 142,104 122,118 C108,132 114,156 128,174 C146,198 172,226 206,250 L250,262 Z';
      const f = (q, d) => at(q[0], q[1], q[2], 1, d);
      const HEAD = 'M206,176 C216,160 220,146 214,132 C196,132 180,130 172,136 C166,142 168,154 160,158 C146,146 142,122 156,104 C166,92 182,90 196,86 C214,58 258,46 290,66 C320,86 326,126 330,160 L346,196 L318,194 L316,216 L290,200 L276,222 L256,202 L234,218 L228,196 L202,204 Z';
      const TAIL = [-34, -17, 0, 17, 34];
      const PL = 'M24,392 H476 L498,412 V478 L476,498 H24 L2,478 V412 Z';
      const wingAll = (c, w) => prim.map(q => f(q, p(blade(q[3], q[4]), c, w, c))).join('') + p(ARM, c, w, c);
      const F = 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif';
      const SH = 'M178,214 C202,220 230,212 250,202 C270,212 298,220 322,214 V300 C322,350 288,380 250,398 C212,380 178,350 178,300 Z';
      const sil = (c, w) => both(wingAll(c, w)) + p(HEAD, c, w, c) + p(PL, c, w, c) + p('M150,250 H350 L380,400 H120 Z', c, w, c);
      const feather = (q, a, b) => f(q, p(blade(q[3], q[4]), a, 7, K) + p(`M8,${-q[4] * .5} C${q[3] * .4},${-q[4] * .85} ${q[3] * .7},${-q[4] * .8} ${q[3] * .9},${-q[4] * .15} L8,0 Z`, b));
      const wing = [...prim].reverse().map(q => feather(q, N, Nl)).join('') + [...cov].reverse().map(q => feather(q, Nl, Nx)).join('')
        + p(ARM, N, 7, K) + p('M236,190 C214,176 198,160 180,142 C164,124 144,112 128,124 C122,132 124,142 128,150 C136,136 152,136 168,150 C188,170 212,190 236,200 Z', Nx) + ln('M146,166 C166,190 186,208 206,224 M150,146 C174,172 196,190 216,206', Nl, 6);
      return box(-28, -30, 556, 550) + sil(K, 42) + sil(W, 26) + sil(K, 12)
        + both(wing)
        + p('M176,240 L140,398 H360 L324,240 Z', N, 7, K) + both([[160, 292], [174, 318], [152, 322], [166, 348], [146, 354], [160, 380], [138, 386]].map(([x, y]) => p(`M${x - 13},${y - 12} H${x + 13} C${x + 13},${y + 6} ${x + 6},${y + 14} ${x},${y + 16} C${x - 6},${y + 14} ${x - 13},${y + 6} ${x - 13},${y - 12} Z`, Nl, 3, Nd)).join(''))
        // shield
        + p(SH, W, 14, K) + p(SH, W, 5, G) + clip('wa85s', SH, p('M170,292 H330 V316 H170 Z M170,336 H330 V360 H170 Z', R) + p('M250,200 H330 V400 H250 Z', '#0A1539', 0).replace('fill=', 'opacity=".13" fill=')) + p(SH, 'none', 5, G)
        + [[208, 256, -4], [250, 252, 0], [292, 256, 4]].map(([x, y, r]) => p(poly(starPts(x, y, 20, 8.4, r)), R)).join('')
        // head
        + p(HEAD, W, 8, K) + clip('wa85h', HEAD, p('M290,66 C320,86 326,126 330,160 L346,196 L318,194 L316,216 L290,200 L276,222 L262,206 C286,180 296,120 268,58 Z', S) + p('M312,90 C330,120 330,170 346,196 L318,194 L316,216 L296,204 C312,170 318,130 312,90 Z', Sd) + ln('M232,150 L226,180 M256,146 L254,184 M280,132 L284,176', Sd, 5))
        + p('M214,132 C222,116 218,98 196,86 C176,88 160,94 152,108 C142,124 146,146 160,158 C168,154 166,142 172,137 C182,131 198,133 214,132 Z', G, 7, K) + p('M192,92 C176,94 164,100 158,112 C166,106 184,104 208,108 C206,100 200,96 192,92 Z', Gl) + p('M156,132 C156,144 158,150 160,152 C164,146 164,138 172,132 C184,126 200,128 212,127 L214,120 C196,120 170,116 156,132 Z', Gd) + ln('M176,110 l9,2', K, 5)
        + ln('M172,137 C186,130 204,134 224,146', K, 6)
        + p('M208,92 L262,108 L254,120 L238,126 L222,118 Z', K) + p('M226,109 L246,114 L238,120 Z', G) + p('M200,78 L266,100 L262,109 L206,93 Z', W, 5, K)
        + p(HEAD, 'none', 8, K)
        // name
        + p(PL, R, 8, K) + p('M28,398 H472 L484,410 H16 Z', Rl) + p('M6,462 V476 L26,494 H474 L494,476 V462 Z', Rd)
        + word(250, 468, 70, K, F, 'NATIONALS', 446, K, 13) + word(250, 465, 70, W, F, 'NATIONALS', 446); } };

  // ---------- Oklahoma City: Halley's star ----------
  out['oklahoma_city_comets_1985.png'] = { colors: ['#005DAA', '#89D1F4'],
    about: 'Halley\'s Comet last came by in 1910, three years after Oklahoma became a state. The next year the state took its first flag, a white star edged in blue on red. In 1985 the comet is on its way back, due round the sun in February 1986, and the club\'s comet has that star for a head: a white star edged in blue, with the tail streaming off behind it.',
    svg: () => { const B = '#005DAA', Bl = '#2F8FD6', L = '#89D1F4', Ll = '#D2F0FC', Bd = '#003A70', N = '#062244', K = '#03132A', W = '#FFFFFF', S = '#C6DCEB', Sd = '#8FB2CC';
      const cx = 158, cy = 222, RO = -27;
      // the tail, drawn along the x axis from the star and then turned: each layer a set of long tongues
      const tail = (h, tips) => { const n = tips.length, y = i => -h + i * 2 * h / n; return `M0,${-h} ` + tips.map(([x, dy, notch], i) => { const y0 = y(i), y1 = y(i + 1), m = (y0 + y1) / 2 + dy; return `C${x * .35},${y0 * 1.12} ${x * .7},${m - (y1 - y0) * .5} ${x},${m} C${x * .82},${m + 6} ${(x + notch) / 2 - 10},${y1 * 1.02} ${i === n - 1 ? 0 : notch},${y1} `; }).join('') + `A${h},${h} 0 0 1 0,${-h} Z`; };
      const T0 = tail(148, [[296, -8, 200], [364, -8, 222], [350, 0, 214], [288, 8, 0]]);
      const T1 = tail(112, [[262, -8, 180], [326, -8, 200], [308, 0, 182], [232, 8, 0]]);
      const T2 = tail(88, [[250, -10, 168], [300, -4, 172], [226, 6, 0]]);
      const T3 = tail(62, [[214, -6, 150], [238, 6, 0]]);
      const PL = 'M8,372 H492 V470 H452 V506 H48 V470 H8 Z';
      const ST = poly(starPts(cx, cy, 145, 64, RO + 12)), ST2 = poly(starPts(cx, cy, 117, 51, RO + 12));
      const pts = starPts(cx, cy, 117, 51, RO + 12);
      const facets = pts.map((q, i) => p(poly([[cx, cy], q, pts[(i + 1) % 10]]), [S, Sd, Sd, S, Sd, W, S, W, W, W][i])).join('');
      const turn = s => at(cx, cy, RO, 1, s);
      const F = 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif', F2 = 'Rockwell, DejaVu Serif, serif';
      const sil = (c, w) => turn(p(T0, c, w, c)) + p(ST, c, w, c) + p(PL, c, w, c);
      return box(-22, -44, 544, 572) + sil(K, 42) + sil(W, 26) + sil(K, 12)
        + turn(p(T0, Bd, 8, K) + p(T1, B) + p(T2, Bl) + p(T3, L)
          + clip('ok85t', T0, ln('M96,-62 C150,-72 200,-68 246,-58 M110,52 C160,56 196,52 232,42 M120,-20 C180,-22 220,-18 262,-10', L, 6) + ln('M90,-28 C130,-34 160,-32 190,-26 M96,18 C130,22 160,20 194,16', Ll, 7) + ln('M120,-104 C180,-112 230,-106 280,-92 M130,98 C180,98 220,90 250,78 M250,18 C270,18 286,17 300,15', Bl, 6)) + p(T0, 'none', 8, K))
        + p(ST, B, 9, K) + p(poly(starPts(cx, cy, 131, 57, RO + 12)), L) + facets + p(ST2, 'none', 5, K) + ln([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `M${cx},${cy} L${pts[i].map(n1)}`).join(' '), K, 2.5)
        + p(PL, B, 9, K) + p('M13,377 H487 V388 H13 Z', Bl) + p('M13,454 H487 V466 H13 Z', Bd) + p('M53,470 H447 V501 H53 Z', L) + p('M53,470 H447 V476 H53 Z', Ll)
        + word(250, 452, 88, K, F, 'COMETS', 452, K, 15) + word(250, 449, 88, W, F, 'COMETS', 452)
        + word(250, 496, 25, N, F2, 'OKLAHOMA CITY', 350, 'none', 0, ' font-weight="bold"'); } };

  // ---------- San Diego: the padre ----------
  out['san_diego_padres_1985.png'] = { colors: ['#2F241D', '#FFC425'],
    about: 'The club is named for the Spanish friars who founded the first of California\'s missions here in 1769, and until now its marks showed what they built and never one of them. The 1985 mark is a padre, face to face under his hood, in the club\'s brown (the first friars in California wore gray). The rope along the bottom is his belt, tied in three knots for his vows of poverty, chastity and obedience.',
    svg: () => { const D = '#2F241D', M = '#5A4232', Ml = '#80604A', Mx = '#A98468', K = '#160F0B', G = '#FFC425', Gl = '#FFE391', Gd = '#C98A12', W = '#FFFFFF', C = '#FFF6E2', F0 = '#E3A878', Fl = '#F6CBA0', Fd = '#A96A44', Fx = '#6B3E28';
      const HOOD = 'M250,4 C228,18 196,34 168,66 C128,112 108,176 112,250 C96,282 62,304 34,330 C14,352 6,384 4,420 H496 C494,384 486,352 466,330 C438,304 404,282 388,250 C392,176 372,112 332,66 C304,34 272,18 250,4 Z';
      const OPEN = 'M250,74 C204,96 164,150 160,226 C160,286 200,344 250,366 C300,344 340,286 340,226 C336,150 296,96 250,74 Z';
      const PL = 'M4,394 H496 V478 H4 Z';
      const sil = (c, w) => p(HOOD, c, w, c) + p('M4,390 H496 V492 H4 Z', c, w, c);
      const F = 'Old English Text MT, DejaVu Serif, serif';
      const half = p('M250,150 C226,146 200,152 184,172 C174,210 178,262 198,300 L250,330 Z', F0);
      const rope = range(22, i => { const x = 6 + i * 22; return p(`M${x},504 C${x - 2},494 ${x + 6},482 ${x + 18},480 H${x + 24} C${x + 28},488 ${x + 20},502 ${x + 8},506 Z`, G, 4, K) + ln(`M${x + 6},496 C${x + 8},490 ${x + 12},486 ${x + 18},485`, Gl, 4); });
      const knot = x => p(`M${x - 22},478 C${x - 10},470 ${x + 10},470 ${x + 22},478 C${x + 28},488 ${x + 28},498 ${x + 22},506 C${x + 10},514 ${x - 10},514 ${x - 22},506 C${x - 28},498 ${x - 28},488 ${x - 22},478 Z`, G, 6, K) + ln(`M${x - 12},476 C${x - 4},486 ${x - 4},498 ${x - 12},508 M${x + 4},474 C${x + 12},486 ${x + 12},498 ${x + 4},510`, Gd, 5);
      return box(-20, -20, 540, 556) + sil(K, 46) + sil(G, 28) + sil(K, 12)
        + p(HOOD, M, 9, K) + clip('sd85h', HOOD,
          p('M250,0 C228,18 196,34 168,66 C128,112 108,176 112,250 C96,282 62,304 34,330 L0,430 H70 C80,370 110,320 138,290 C130,190 170,90 250,40 Z', Ml)
          + p('M250,0 L168,66 C140,100 122,140 114,186 L128,190 C142,130 184,66 250,28 Z', Mx)
          + p('M250,40 C340,96 372,190 362,290 C390,320 420,370 430,430 H500 V320 L388,250 L332,66 L250,0 Z', D)
          + ln('M96,330 C80,356 72,384 70,420 M150,322 C128,350 116,380 112,420 M190,364 C178,384 172,402 170,420', D, 8) + ln('M404,330 C420,356 428,384 430,420 M350,322 C372,350 384,380 388,420 M310,364 C322,384 328,402 330,420', K, 8)
          + ln('M142,300 C160,344 200,376 250,392 C300,376 340,344 358,300', K, 9))
        + p(OPEN, K, 10, K)
        // face
        + clip('sd85f', OPEN, p('M150,120 H350 V370 H150 Z', F0) + p('M250,140 H350 V370 H250 L258,250 Z', Fd) + p('M186,222 C200,232 222,236 232,238 L226,262 L204,284 L186,262 Z', Fl)
          // shadow of the hood
          + p('M150,70 H350 V186 C326,168 290,164 250,168 C210,164 174,168 150,186 Z', Fx) + p('M150,70 H350 V158 C320,138 284,134 250,138 C216,134 180,138 150,158 Z', K)
          + p('M350,150 L312,186 L322,240 L300,300 L350,320 Z', Fx)
          // beard: down the jaw from the temples, and a moustache of its own
          + p('M150,206 L174,214 C176,254 190,280 212,288 L250,284 L288,288 C310,280 324,254 326,214 L350,206 V380 H150 Z', D)
          + p('M164,216 L174,214 C176,254 190,280 212,288 L206,316 L226,352 C196,336 172,296 164,216 Z', Ml) + ln('M192,288 L206,318 M218,304 L230,344 M282,304 L272,344 M308,288 L296,318', K, 5)
          + p('M250,262 C238,256 224,262 210,280 C204,288 196,292 188,292 C204,306 230,304 250,290 C270,304 296,306 312,292 C304,292 296,288 290,280 C276,262 262,256 250,262 Z', M, 5, K) + p('M246,266 C236,262 226,268 216,282 C212,288 206,292 202,294 C220,298 236,292 246,284 Z', Mx)
          + p('M232,300 C242,295 258,295 268,300 C262,310 238,310 232,300 Z', '#B06A4C', 4, K)
          // nose
          + p('M238,188 L230,244 L250,258 L270,244 L262,188 Z', F0) + p('M250,188 L250,258 L270,244 L262,188 Z', Fd) + p('M240,194 L234,240 L247,240 L248,194 Z', Fl) + ln('M230,243 L240,252 M270,243 L260,252', K, 5)
          // eyes
          + both(p('M178,212 C190,198 216,196 234,212 C222,226 194,226 178,212 Z', W, 5, K) + dot(208, 210, 9, K) + dot(205, 207, 3, W) + ln('M180,208 C192,197 216,195 234,210', K, 7) + ln('M190,230 C204,234 218,232 228,226', Fx, 4)
            + p('M170,192 C186,176 214,174 240,190 L238,200 C216,188 192,190 172,204 Z', D, 3, K)))
        + ln(OPEN, K, 10) + ln('M222,98 C190,124 168,170 167,222', Mx, 6)
        // name and rope belt
        + p('M4,386 H496 V480 H4 Z', D, 8, K) + p('M8,390 H492 V397 H8 Z', Ml)
        + word(250, 466, 100, K, F, 'Padres', 400, K, 14) + word(250, 463, 100, G, F, 'Padres', 400, G, 2)
        + p('M4,480 H496 V506 H4 Z', K, 8, K) + rope + knot(125) + knot(250) + knot(375); } };

  // ---------- Vienna: the levade ----------
  out['vienna_emperors_1985.png'] = { colors: ['#203468', '#FFE300'],
    about: 'The white Lipizzaner stallions of Vienna\'s Spanish Riding School perform to music in a hall built between 1729 and 1735, so the city has horses that dance. The 1985 crest of the Waltz puts away the instruments of its older marks and shows one in a levade, sitting back on bent hind legs with the forelegs tucked in, on a football shield under the city\'s own name, Wien.',
    svg: () => { const N = '#203468', Nl = '#35508F', Nd = '#122048', K = '#080F26', Y = '#FFE300', Yl = '#FFF48F', Yd = '#D9A800', W = '#FFFFFF', S = '#D5DEEF', Sd = '#9DAECF', Sx = '#6C80AB';
      const SH = 'M250,2 C330,2 410,10 476,28 C484,120 486,210 476,300 C462,410 360,482 250,532 C140,482 38,410 24,300 C14,210 16,120 24,28 C90,10 170,2 250,2 Z';
      const IN = 'M250,20 C325,20 396,28 459,44 C466,130 467,212 459,296 C446,396 350,462 250,511 C150,462 54,396 41,296 C33,212 34,130 41,44 C104,28 175,20 250,20 Z';
      const BODY = 'M196,170 C216,176 240,182 268,196 C300,206 330,214 358,234 C388,256 402,288 398,318 C396,338 392,350 404,366 L398,382 C384,390 376,396 368,406 L356,436 L318,438 L322,422 L342,410 L346,388 C350,376 354,368 350,360 C332,352 316,342 304,322 C290,318 262,312 236,298 C206,284 180,260 170,232 Z';
      const NECK = 'M178,102 C214,84 256,102 276,146 C288,172 300,190 318,212 L280,300 L176,262 C160,232 158,204 166,180 Z';
      const HD = 'M200,96 L198,66 L180,88 C160,92 148,106 142,124 C134,142 122,158 112,174 C106,188 112,200 124,202 C136,204 146,198 150,188 C162,184 178,178 188,166 L214,130 Z';
      const LEG1 = 'M178,228 C158,228 132,230 108,240 C96,246 94,260 104,268 L128,296 L122,310 L140,326 L160,308 L148,288 L134,268 C154,272 184,280 208,290 L230,262 Z';
      const LEG2 = 'M206,262 C190,268 168,282 154,296 C146,304 150,314 158,318 L188,336 L188,350 L208,358 L218,338 L202,322 L182,308 C196,306 220,306 240,306 Z';
      const HIND2 = 'M330,310 L352,350 C346,360 336,366 330,376 L322,396 L300,420 L296,436 H258 L264,420 L290,404 L302,378 C306,364 306,352 298,338 Z';
      const TAIL = 'M384,256 C416,248 440,270 440,304 C440,336 424,358 434,394 C408,390 392,368 396,340 C400,316 398,300 386,290 Z';
      const MANE = 'M196,92 C224,78 262,92 284,136 C296,162 308,180 324,200 C306,202 296,198 288,190 C290,200 290,206 286,214 C272,206 264,194 260,180 C260,192 258,200 252,206 C242,194 240,180 242,166 C236,174 230,180 224,182 C220,168 224,154 230,142 C222,146 214,150 206,150 C206,136 210,126 218,118 C208,118 200,116 194,112 Z';
      const F = 'Rockwell Extra Bold, DejaVu Serif, serif';
      const near = [BODY, NECK, HD, LEG1], all = [TAIL, HIND2, LEG2, MANE, ...near];
      const hoof = d => p(d, Yd, 5, K);
      const horse = all.map(d => p(d, K, 20, K)).join('')
        + p(TAIL, S, 5, K) + clip('vi85t', TAIL, p('M384,250 C420,256 424,290 414,320 C406,346 412,372 440,400 H386 V250 Z', W) + ln('M398,268 C420,282 420,306 410,330 C404,352 410,374 420,390 M412,262 C432,280 432,306 424,330', Sd, 5))
        + p(HIND2, Sd, 5, K) + p(LEG2, Sd, 5, K) + clip('vi85l', LEG2, p('M206,262 C190,268 168,282 154,296 L170,300 C190,290 210,284 240,284 V262 Z', S)) + clip('vi85k', HIND2, p('M330,310 L340,350 L318,376 L308,398 L286,416 L300,436 H340 L360,350 Z', Sx))
        + near.map(d => p(d, K, 9, K)).join('') + near.map(d => p(d, W)).join('')
        // tones of the coat
        + clip('vi85b', BODY, p('M170,240 C190,268 220,284 252,292 C286,300 306,300 316,304 C326,330 344,346 366,352 L352,376 L330,350 L300,330 L236,304 L170,260 Z', S) + p('M236,298 C262,310 290,318 304,322 C316,342 332,352 350,360 L346,350 C330,338 322,322 316,308 C290,306 262,304 236,290 Z', Sd) + p('M358,234 C388,256 402,288 398,318 C396,338 392,350 404,366 L398,382 L384,390 C380,366 376,350 380,322 C384,290 376,258 350,232 Z', S) + p('M352,362 L366,372 L352,404 L340,424 L318,430 L342,408 Z', S))
        + clip('vi85n', NECK, p('M166,170 C184,180 196,196 200,218 C204,236 214,250 230,260 L180,264 L156,220 Z', S) + p('M182,164 C196,172 208,184 212,204 L200,214 C196,194 184,180 168,176 Z', Sd))
        + clip('vi85g', LEG1, p('M96,250 C120,256 150,258 208,276 L208,300 L134,276 L160,310 L140,330 L126,300 Z', S))
        + ln('M178,228 C200,230 222,240 234,262 M300,226 C286,240 280,256 282,276 M330,262 C322,282 318,300 322,316', Sd, 6)
        + p(MANE, S, 6, K) + ln('M212,102 C240,98 262,116 276,144 C286,164 296,178 306,188 M222,126 C244,122 256,140 262,160', W, 7)
        // head, with its bridle
        + clip('vi85h', HD, p('M150,188 C146,198 136,204 124,202 L112,196 C130,194 142,180 150,166 C164,172 180,160 196,140 L214,130 L188,170 Z', S)) + p('M184,90 L196,76 L197,98 Z', Sd)
        + ln('M138,132 L166,150 L174,176 M126,158 L152,184 M166,150 L198,108', K, 9) + ln('M138,132 L166,150 L174,176 M126,158 L152,184 M166,150 L198,108', Yd, 5) + ln('M154,184 C172,196 190,204 214,196', K, 8) + ln('M154,184 C172,196 190,204 214,196', Yd, 4)
        + p('M160,114 L174,118 L166,127 L157,123 Z', K) + dot(121, 184, 4, K) + ln('M124,198 L134,192', K, 4)
        + hoof('M124,298 L160,308 L140,328 L120,312 Z') + hoof('M188,336 L218,340 L208,360 L186,350 Z') + hoof('M322,420 L360,424 L356,438 H314 Z') + hoof('M264,418 L300,422 L296,438 H254 Z');
      return box(6, -18, 488, 568) + p(SH, K, 32, K) + p(SH, Y, 10, K) + clip('vi85o', SH, p('M250,0 H0 V500 H40 C30,300 30,150 44,46 C120,26 190,20 250,20 Z', Yl) + p('M476,28 V300 C458,410 360,480 250,532 V512 C350,464 440,400 458,300 C468,200 466,120 460,24 Z', Yd))
        + p(IN, N, 7, K) + clip('vi85i', IN, range(5, i => p(`M${72 + i * 80},0 h40 v540 h-40 Z`, Nl))
          + p('M0,0 H500 V108 C420,97 330,91 250,91 C170,91 80,97 0,108 Z', Y, 7, K) + p('M0,416 C120,398 380,398 500,416 V540 H0 Z', Y, 7, K) + p('M0,425 C120,407 380,407 500,425 V433 C380,416 120,416 0,433 Z', Yl)) + p(IN, 'none', 7, K)
        + at(252, 256, 0, .83, at(-270, -240, 0, 1, horse))
        + word(250, 79, 52, N, F, 'WIEN', 190, N, 4) + word(250, 468, 38, N, F, 'WALTZ', 136, N, 3.5); } };

  return out;
};
