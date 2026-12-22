// The 1982 primary marks of Charlotte, Monterrey, Puebla and Adelaide: one bold idea each, drawn with tones, highlights
// and texture in its main shape, readable small. `data-edge` marks the outline.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const p = (d, fill, w = 0, stroke = 'none') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const ln = (d, c, w) => p(d, 'none', w, c);
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const at = (x, y, a, s, inner) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${s})">${inner}</g>`;
  const word = (x, y, size, fill, fam, t, w, sc = 'none', sw = 0, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" stroke="${sc}" stroke-width="${sw}" paint-order="stroke" stroke-linejoin="round" text-anchor="middle" textLength="${w}" lengthAdjust="spacingAndGlyphs"${extra}>${t}</text>`;

  // ---------- Charlotte: the warhorse and the C ----------
  out['charlotte_knights_1982.png'] = { colors: ['#00AFDB', '#C4CDE4'], about: 'The horse of the first logos comes back dressed for battle, with a steel plate over his face, more steel down his neck and his mane loose behind it, charging out of a big block C. Charlotte has been marked with a C before: the federal government ran a branch mint in the city that opened in 1837, after gold was found nearby, and every coin struck there carried the letter.',
    svg: () => { const B = '#00AFDB', Bd = '#0078A8', Bl = '#7FDDF6', S = '#C4CDE4', Sl = '#EDF1FB', Sd = '#8793B8', N = '#12355F', K = '#081C38', W = '#FFFFFF';
      const C = 'M146,8 H336 L410,80 V164 H304 V112 H172 L132,150 V300 L172,338 H304 V320 H410 V372 L336,440 H146 L36,336 V112 Z';
      const HOLE = 'M132,150 L172,112 H304 V338 H172 L132,300 Z';
      const HEAD = 'M190,126 C206,108 236,106 258,122 C292,146 338,180 398,214 C432,232 460,252 470,278 C478,302 468,322 446,326 C430,328 414,320 398,312 C404,326 424,334 428,350 C424,368 398,370 374,360 C352,350 338,342 320,342 C302,362 268,364 242,346 C210,322 188,250 184,190 Z';
      const NECK = 'M206,116 C160,120 122,182 110,262 C104,310 102,360 104,424 H312 C306,392 296,366 276,344 L214,200 Z';
      const EARB = 'M186,140 C166,112 164,72 182,38 C204,60 214,96 210,128 Z', EARF = 'M214,130 C204,96 212,58 236,30 C252,58 254,100 240,134 Z';
      const PL = 'M202,146 C214,124 240,122 260,136 C296,162 344,192 400,222 C416,230 428,240 428,252 C424,264 410,268 396,264 C360,254 332,254 308,266 C286,270 264,258 244,240 C222,218 200,178 202,146 Z';
      const MANE = 'M200,112 C160,96 128,112 112,140 C94,146 80,166 80,188 C66,204 62,226 68,246 C56,268 56,292 66,312 C58,338 62,364 76,386 L82,424 H150 L170,260 L216,160 Z';
      const BAR = 'M34,396 H466 L490,420 V478 L466,502 H34 L10,478 V420 Z';
      const back = [[186, 116], [152, 150], [130, 196], [116, 246], [108, 298], [104, 352], [102, 424]], fr = [[204, 186], [214, 228], [232, 272], [254, 312], [280, 346], [298, 384], [312, 440]];
      const lame = seam => range(6, i => { const [a, b] = back[i], [c, d] = back[i + 1], [e, f] = fr[i], [g, h] = fr[i + 1], bow = 26; const top = `M${a - 14},${b} Q${(a + e) / 2 - 4},${(b + f) / 2 + bow - 30} ${e + 14},${f}`; const low = `L${g + 14},${h} Q${(c + g) / 2 - 4},${(d + h) / 2 + bow - 30} ${c - 14},${d} Z`;
        return !seam ? p(top + low, S) + p(`M${a - 14},${b} L${a + (e - a) * .42},${b + (f - b) * .42 - 6} L${c + (g - c) * .42},${d + (h - d) * .42 - 6} L${c - 14},${d} Z`, Sl) + p(`M${a + (e - a) * .74},${b + (f - b) * .74} L${e + 14},${f} L${g + 14},${h} L${c + (g - c) * .74},${d + (h - d) * .74} Z`, Sd) : ln(`M${g + 14},${h} Q${(c + g) / 2 - 4},${(d + h) / 2 + bow - 30} ${c - 14},${d}`, K, 8) + ln(`M${g + 14},${h - 9} Q${(c + g) / 2 - 4},${(d + h) / 2 + bow - 39} ${c - 14},${d - 9}`, W, 4) + dot(c + (g - c) * .3, d + (h - d) * .3 - 17, 4, K) + dot(c + (g - c) * .74, d + (h - d) * .74 - 17, 4, K); });
      const horse = (c, w) => [MANE, HEAD, NECK, EARB, EARF].map(d => p(d, c, w, c)).join('');
      const all = (c, w) => p(C, c, w, c) + horse(c, w) + p(BAR, c, w, c);
      const F = 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif';
      const strand = ['M196,116 C158,112 130,130 118,158', 'M176,132 C136,140 108,168 98,204', 'M150,164 C116,184 94,216 86,254', 'M132,208 C104,232 88,268 82,308', 'M120,262 C98,290 88,326 88,364', 'M114,320 C100,346 94,376 96,410'];
      return box(-8, -6, 516, 522) + all(K, 34) + all(W, 18) + p(HOLE, N) + p(C, K, 8, K) + p(C, B)
        + clip('cl82', C, p('M146,8 H336 L410,80 L384,92 L326,34 H156 L62,122 V326 L36,336 V112 Z', Bl) + p('M36,336 L62,326 L156,414 H326 L384,360 L410,372 L336,440 H146 Z', Bd) + p('M410,80 L384,92 V164 H410 Z M410,320 H384 V360 L410,372 Z', Bd)) + ln('M62,326 V122 L156,34 H326 L384,92 V164 M62,326 L156,414 H326 L384,360 V320', K, 3)
        + horse(K, 18)
        // mane, ears, neck
        + p(MANE, Bd, 7, K) + clip('cl82m', MANE, strand.map(d => ln(d, K, 19) + ln(d, B, 11) + ln(d, Bl, 3.5)).join(''))
        + p(EARB, S, 7, K) + p('M188,122 C178,100 176,78 184,58 C196,78 200,100 200,122 Z', N)
        + p(NECK, S, 8, K) + clip('cl82n', NECK, lame(0) + lame(1)) + ln(NECK, K, 7)
        // head
        + p(HEAD, W, 9, K) + clip('cl82h', HEAD, p('M190,200 C214,300 250,340 300,330 C330,310 360,322 380,338 C400,350 420,352 440,346 L430,380 H220 Z', S) + p('M250,268 C296,268 324,284 322,310 C318,338 288,350 250,346 L214,300 Z', Sl) + p('M250,346 C290,352 318,338 322,310 C330,340 300,372 262,366 Z', Sd) + p('M430,234 C462,250 484,284 466,326 L440,330 C452,310 452,276 420,254 Z', S) + p('M398,312 C410,306 428,312 446,324 L420,340 Z', N)) + ln('M322,292 C326,316 318,334 304,346', Sd, 6) + ln('M398,312 C386,304 372,302 360,304', K, 7) + ln('M428,268 C440,266 450,272 452,282', K, 5)
        + p('M438,280 C448,276 460,284 460,298 C450,300 440,294 438,280 Z', K)
        + p(HEAD, 'none', 9, K)
        // face plate
        + p(PL, B, 9, K) + clip('cl82p', PL, p('M196,120 L262,122 L436,226 L428,246 C370,218 312,184 262,154 C240,142 222,146 212,164 Z', Bl) + p('M202,176 C232,236 270,256 306,248 C336,234 380,240 430,256 V290 H200 Z', Bd)) + ln('M236,142 C290,172 350,208 412,238', W, 5) + ln(PL, K, 7)
        + [[218, 190], [246, 226], [320, 248], [352, 244], [384, 248], [410, 252]].map(([x, y]) => dot(x, y, 4.6, Sl, 3, K)).join('')
        + p('M250,186 C266,172 296,180 310,204 C290,216 262,208 250,186 Z', W, 6, K) + dot(288, 196, 9, K) + dot(291, 193, 3, W) + ln('M246,180 C266,162 298,172 314,200', K, 8)
        + p(EARF, W, 8, K) + p('M222,124 C216,98 222,74 234,54 C242,76 242,100 234,124 Z', N) + p('M206,134 C222,124 238,126 252,138 C262,152 270,160 286,166 C266,170 246,166 232,154 C224,150 214,146 206,134 Z', B, 6, K)
        // the base
        + p(BAR, N, 9, K) + clip('cl82b', BAR, p('M0,390 H500 V410 H0 Z', B) + p('M0,488 H500 V510 H0 Z', K) + ln('M0,412 H500', K, 5)) + ln(BAR, K, 7)
        + word(250, 480, 72, Sd, F, 'KNIGHTS', 416, K, 12) + word(250, 476, 72, W, F, 'KNIGHTS', 416); } };

  // ---------- Monterrey: the mountain M ----------
  out['monterrey_sultanes_1982.png'] = { colors: ['#155918', '#FFC001'], about: 'The Cerro de la Silla, the saddle mountain over Monterrey, has two high shoulders and a dip between them, and seen from the city it is most of the way to being an M. The 1982 mark finishes the letter in rock, with the morning sun on one side of every ridge, and rests the Sultanes\' gold crescent in the saddle.',
    svg: () => { const V = '#155918', Vd = '#0C3B12', Vl = '#3E8F3A', Vx = '#86C05A', G = '#FFC001', Gl = '#FFE58A', Gd = '#D98E00', K = '#06200A', W = '#FFFDF0';
      const M = 'M20,392 L46,318 L62,290 L84,222 L98,200 L122,132 L140,106 L156,126 L170,158 L192,182 L250,262 L300,190 L314,158 L336,118 L348,72 L364,46 L380,74 L392,86 L402,118 L420,150 L438,222 L452,252 L480,392 H378 L352,288 L338,262 L250,384 L166,274 L148,302 L122,392 Z';
      const MOON = 'M178,62 A80,80 0 1 0 304,62 A64,64 0 1 1 178,62 Z';
      const HILL = 'M4,372 L40,350 L74,364 L116,344 L160,362 L204,350 L250,366 L300,348 L342,362 L388,342 L430,362 L464,348 L496,372 V466 L470,500 H30 L4,466 Z';
      const all = (c, w) => [M, MOON, HILL].map(d => p(d, c, w, c)).join('');
      const F = 'Bernard MT Condensed, DejaVu Serif, serif';
      const rock = p('M140,106 L122,132 L98,200 L84,222 L62,290 L46,318 L20,392 H70 L92,330 L88,300 L112,262 L108,232 L132,196 L128,160 Z', Vx) + p('M128,160 L132,196 L108,232 L112,262 L88,300 L92,330 L70,392 H122 L148,302 L142,262 L156,236 L146,196 L152,160 L140,106 Z', Vl)
        + p('M156,126 L170,158 L192,182 L250,262 V384 L166,274 L176,238 L164,204 L168,176 Z', Vd) + p('M176,212 L196,232 L200,262 L224,280 L232,312 L250,330 V384 L166,274 Z', V)
        + p('M364,46 L348,72 L336,118 L314,158 L300,190 L250,262 V312 L270,300 L276,270 L304,252 L308,222 L332,196 L334,160 L352,128 Z', Vx) + p('M352,128 L334,160 L332,196 L308,222 L304,252 L276,270 L270,300 L250,312 V384 L338,262 L346,222 L362,196 L356,160 L370,120 L364,46 Z', Vl)
        + p('M364,46 L380,74 L392,86 L402,118 L420,150 L438,222 L452,252 L480,392 H440 L430,330 L412,300 L414,262 L394,226 L398,190 L378,150 L382,112 Z', Vd)
        + p('M98,200 L112,262 L88,300 L78,262 Z M46,318 L78,300 L70,350 L52,372 Z M300,190 L308,222 L276,270 L274,232 Z', '#A9D67C') + p('M132,196 L156,236 L142,262 L128,312 L112,262 L108,232 Z M334,160 L346,222 L318,250 L304,252 L308,222 L332,196 Z M270,300 L300,262 L292,322 L250,372 V312 Z', '#2C7530')
        + p('M176,238 L224,280 L214,330 L166,274 Z M380,74 L402,118 L398,190 L420,226 L414,262 L438,300 L452,392 H480 L452,252 L438,222 L420,150 L402,118 Z', '#08290D') + p('M382,112 L378,150 L398,190 L394,226 L374,214 L368,170 Z M394,226 L414,262 L412,300 L390,286 L378,250 Z', V) + ln('M136,124 L126,150 M112,184 L104,204 M358,68 L352,92 M340,132 L328,154 M298,206 L280,230', W, 5);
      return box(-10, -34, 520, 548) + all(K, 34) + all(W, 18) + p('M170,170 L320,170 L250,300 Z M122,400 L166,270 L250,384 L338,258 L380,400 Z', W)
        + p(M, V, 9, K) + clip('mt82', M, rock) + ln(M, K, 8)
        + p(MOON, W, 20, W) + p(MOON, G, 9, K) + clip('mt82m', MOON, p('M178,62 A80,80 0 0 0 214,182 L236,160 A72,72 0 0 1 178,62 Z', Gl) + p('M304,62 A80,80 0 0 1 206,190 C262,184 300,150 304,62 Z', Gd)) + ln(MOON, K, 7)
        // the foothills
        + p(HILL, V, 9, K) + clip('mt82h', HILL, p('M0,330 H500 V380 L464,362 L430,378 L388,356 L342,378 L300,362 L250,382 L204,364 L160,378 L116,358 L74,380 L40,364 L0,388 Z', Vl) + p('M0,478 H500 V510 H0 Z', Vd)) + ln(HILL, K, 7)
        + word(250, 456, 92, Gd, F, 'SULTANES', 430, K, 15) + word(250, 451, 92, G, F, 'SULTANES', 430) + clip('mt82w', 'M0,360 H500 V414 H0 Z', word(250, 451, 92, Gl, F, 'SULTANES', 430))
        + word(250, 489, 27, W, F, 'MONTERREY', 200); } };

  // ---------- Puebla: the perico and the tile ----------
  out['puebla_pericos_1982.png'] = { colors: ['#0B7A3B', '#F4C20D'], about: 'The perico, the parrot, leans out of a blue and white Talavera tile, the painted pottery that covers Puebla\'s house fronts. The first logo stood him inside a tile. This one turns the tile on its corner, with brushstroke leaves around its edge, and moves in close on his head.',
    svg: () => { const V = '#0B7A3B', Vd = '#07522A', Vl = '#3FA653', Vx = '#8CD07A', G = '#F4C20D', Gl = '#FFE67A', Gd = '#C98A08', B = '#1F4FA8', Bd = '#143675', Bl = '#7FA5E6', K = '#0A241C', W = '#FFFDF3', Ws = '#DDE6F2';
      const T = 'M250,-34 L484,200 L250,434 L16,200 Z', T2 = 'M250,24 L426,200 L250,376 L74,200 Z';
      const HD = 'M318,92 C282,36 194,26 136,74 C88,116 78,196 84,318 L122,292 L140,350 L180,310 L212,356 L246,308 C296,300 328,272 334,236 Z';
      const UP = 'M304,94 C388,74 452,130 450,210 C448,252 430,284 406,304 C410,258 390,228 346,220 C314,214 298,198 294,166 Z';
      const LO = 'M312,218 C346,226 374,238 376,262 C360,290 322,288 304,262 Z';
      const F = 'Cooper Black, DejaVu Serif, serif';
      const wm = (c, sc, w, y = 460) => word(250, y, 120, c, F, 'Pericos', 452, sc, w);
      const sc = i => `<g transform="translate(44 32) scale(.82)">${i}</g>`;
      const all = (c, w) => p(T, c, w, c) + wm(c, c, w);
      // the painted border: a leaf stroke each side of a gold bud, along each edge
      const lf = 'M0,0 C6,-15 22,-19 36,-9 C28,4 12,8 0,0 Z';
      const edge = range(4, q => at(250, 200, q * 90, 1, range(5, i => { const t = -94 + i * 47, x = (t + 145) * .7071, y = (t - 145) * .7071; return at(x, y + 2, 45, .74, p(lf, W) + `<g transform="scale(-1 1)">${p(lf, W)}</g>` + dot(0, 3, 6.5, G, 3, Bd)); }) + at(0, -203, 0, 1, p('M0,-16 L11,0 L0,16 L-11,0 Z', G, 3, Bd))));
      const feather = (x, y, a, s, c, hi) => at(x, y, a, s, p('M-19,-20 C-22,4 -12,20 0,28 C12,20 22,4 19,-20 Z', c, 5, K) + ln('M-11,-6 C-10,6 -6,13 0,18', hi, 4));
      const rows = [[300, 6, V, Vl], [262, 6, Vd, Vl], [224, 6, V, Vx], [186, 5, Vl, Vx], [150, 5, V, Vx]].map(([y, n, c, hi], r) => range(n, i => feather(94 + i * 40 + (r % 2) * 20, y + (i * 4) - 6, -6, 1.12, c, hi))).join('');
      return box(-4, -56, 508, 554) + all(K, 36) + all(W, 20) + p(T, B, 8, K) + clip('pu82t', T, p('M16,200 L250,434 L484,200 L484,440 H16 Z', Bd)) + p(T2, W, 7, K) + clip('pu82u', T2, p('M74,200 L250,376 L426,200 L400,200 L250,350 L100,200 Z', Ws)) + edge
        + sc([HD, UP, LO].map(d => p(d, W, 38, W)).join('') + [HD, UP, LO].map(d => p(d, K, 20, K)).join('') + p(HD, V) + clip('pu82', HD, rows
          + p('M330,60 L304,170 C280,196 238,214 196,190 C168,168 150,134 116,92 L190,20 Z', V, 6, K) + p('M330,60 L300,160 C262,130 214,122 150,64 L240,10 Z', G, 6, K) + p('M310,84 C270,48 210,44 160,72 L150,50 L250,10 Z', Gl) + ln('M214,82 C222,94 232,102 244,108 M258,92 C266,106 276,114 288,120 M178,82 C184,92 192,98 202,104', Gd, 6)
          + ln('M150,134 C160,154 172,170 186,180 M128,130 C134,150 140,162 150,172', Vx, 6))
        + p(LO, Gd, 9, K) + clip('pu82l', LO, p('M306,214 L376,238 L360,252 L312,240 Z', G))
        + p(UP, G, 11, K) + clip('pu82b', UP, p('M304,94 C388,74 452,130 450,210 C448,252 430,284 406,304 C420,220 390,160 300,150 Z', G) + p('M294,166 C298,198 314,214 346,220 C390,228 410,258 406,304 L380,300 L280,230 V160 C340,190 400,190 424,250 C420,200 360,180 294,150 Z', Gd) + ln('M322,110 C372,106 412,134 422,176', Gl, 13)) + ln(UP, K, 8) + p('M312,122 C320,116 330,118 332,126 C326,132 316,132 312,122 Z', K)
        + p('M296,148 C264,124 216,140 212,178 C212,220 258,236 302,214 Z', W, 8, K) + ln('M226,192 C234,208 252,218 276,216 M232,162 C240,150 254,144 270,146', Bl, 4) + dot(260, 178, 21, G, 5, K) + dot(262, 178, 12, K) + dot(256, 172, 4.5, W))
        + wm(K, K, 34) + wm(K, K, 16) + wm(Gd, K, 0, 465) + wm(G, K, 0) + clip('pu82w', 'M0,330 H500 V414 H0 Z', wm(Gl, K, 0)); } };

  // ---------- Adelaide: the caroling magpie ----------
  out['adelaide_magpies_1982.png'] = { colors: ['#111111', '#1FA6A0'], about: 'A magpie carols with its head tipped back, its chest out and its wings pushed behind it, to tell the others whose ground this is. The bird on South Australia\'s state badge is a white-backed magpie. The club\'s new crest puts one in full voice on a shield cut in facets like an opal, the stone of the state\'s desert fields, as the first crest was.',
    svg: () => { const T = '#1FA6A0', Td = '#12716F', Tx = '#0C5457', Tl = '#5CCBBE', Tp = '#B5EBDD', K = '#111111', N = '#26343A', Gy = '#4E626B', W = '#FFFFFF', Ws = '#CFDCE0', Bk = '#A9B8C4', Bkd = '#71828F', E = '#B5481F';
      const SH = 'M62,8 H438 L478,52 V256 C478,376 378,452 250,500 C122,452 22,376 22,256 V52 Z', INN = 'M22,124 H478 V256 C478,376 378,452 250,500 C122,452 22,376 22,256 Z';
      const BD = 'M246,218 C250,182 280,160 322,164 L352,186 L356,226 C358,254 388,296 366,350 C344,400 286,424 232,408 L176,364 C166,312 222,274 246,218 Z';
      const TAIL = 'M214,350 L254,398 L150,474 L128,462 L108,436 L104,416 Z';
      const UP = 'M312,166 C348,158 390,138 432,100 C430,146 404,184 350,212 Z', LO = 'M344,214 C384,206 424,190 456,172 C440,208 398,236 348,238 Z';
      const f = (a, L, w, c, hi) => at(312, 296, a, 1, p(`M0,${-w} C${L * .4},${n1(-w * 1.25)} ${L * .85},${n1(-w * .95)} ${L},0 C${L * .85},${n1(w * .8)} ${L * .4},${n1(w * 1.15)} 0,${w} Z`, c, 6, K) + ln(`M${L * .35},${n1(-w * .35)} C${L * .6},${n1(-w * .45)} ${L * .8},${n1(-w * .3)} ${L * .9},0`, hi, 4));
      const PR = [[211, 272, 20], [203, 278, 20], [195, 270, 20], [187, 252, 20], [179, 228, 20], [171, 200, 20]];
      const wingS = (c, w) => PR.map(([a, L, q]) => at(312, 296, a, 1, p(`M0,${-q} C${L * .4},${-q * 1.25} ${L * .85},${-q * .95} ${L},0 C${L * .85},${q * .8} ${L * .4},${q * 1.15} 0,${q} Z`, c, w, c))).join('');
      const bird = (c, w) => [BD, TAIL, UP, LO].map(d => p(d, c, w, c)).join('') + wingS(c, w);
      const F = 'Gill Sans Ultra Bold, Arial Black, DejaVu Sans, sans-serif';
      const pts = [[22, 124], [140, 124], [250, 124], [360, 124], [478, 124], [478, 256], [440, 372], [350, 452], [250, 500], [150, 452], [60, 372], [22, 256]], mid = [[120, 200], [196, 176], [304, 176], [380, 200], [404, 270], [376, 350], [306, 410], [194, 410], [124, 350], [96, 270]];
      const cols = [Tl, Tp, T, Tl, Td, T, Td, Tx, Tx, Td, T, Td];
      const c0 = [250, 290], near = q => mid.reduce((b, m, i) => Math.hypot(m[0] - q[0], m[1] - q[1]) < Math.hypot(mid[b][0] - q[0], mid[b][1] - q[1]) ? i : b, 0);
      const facets = pts.map((q, i) => { const r = pts[(i + 1) % 12], a = mid[near(q)], b = mid[near(r)]; return p(`M${q} L${r} L${b} L${a} Z`, cols[i]) + p(`M${(q[0] + r[0]) / 2},${(q[1] + r[1]) / 2} L${b} L${a} Z`, cols[(i + 1) % 12]); }).join('') + mid.map((m, i) => p(`M${m} L${mid[(i + 1) % 10]} L${c0} Z`, [Tl, T, Tl, T, Td, T, Td, T, Td, T][i])).join('');
      return box(4, -10, 492, 528) + p(SH, K, 36, K) + bird(K, 34) + p(SH, W, 18, W) + bird(W, 18) + p(SH, T, 7, K)
        + clip('ad82', INN, facets) + clip('ad82c', SH, p('M0,0 H500 V112 H0 Z', K) + p('M0,8 H500 V20 H0 Z', N) + p('M0,112 H500 V124 H0 Z', W) + ln('M0,126 H500', K, 5)) + ln(SH, K, 7)
        + word(250, 83, 56, Td, F, 'ADELAIDE', 372) + word(250, 79, 56, W, F, 'ADELAIDE', 372)
        + bird(K, 20) + bird(W, 10)
        // tail and body
        + p(TAIL, K, 5, K) + clip('ad82t', TAIL, p('M214,340 L270,398 L212,440 L160,384 Z', W) + ln('M190,398 L118,446 M214,412 L140,464', Gy, 5) + ln('M196,372 L176,388 M220,392 L200,408', Ws, 5))
        + p(BD, K, 5, K) + clip('ad82b', BD, p('M238,220 C280,206 304,238 276,274 C242,304 216,330 206,376 L160,370 L150,290 Z', W) + ln('M254,226 q12,2 18,12 M240,250 q14,2 20,14 M222,276 q14,2 20,14 M204,304 q12,4 16,16', Ws, 6) + p('M356,226 C358,254 388,296 366,350 C344,400 286,424 232,408 C300,404 346,366 350,310 C352,276 336,250 340,226 Z', N) + ln('M330,300 q10,10 20,2 M322,326 q10,10 20,2 M330,352 q10,10 20,2 M300,366 q10,10 20,2 M306,340 q10,8 18,2 M276,384 q10,10 20,2', Gy, 5) + ln('M264,196 C274,180 292,172 308,174', Gy, 6))
        // beak and eye
        + p(LO, Bkd, 6, K) + clip('ad82l', LO, p('M340,212 L456,166 L446,190 L350,228 Z', Bk) + p('M424,180 L470,160 L450,220 L410,216 Z', K)) + p(UP, Bk, 6, K) + clip('ad82u', UP, p('M312,166 C348,158 390,138 432,100 L424,120 C390,156 360,172 330,182 Z', W) + p('M350,212 C404,184 430,146 432,100 L418,130 C400,160 370,186 336,196 Z', Bkd) + p('M400,120 L440,90 L434,160 L412,160 Z', K)) + ln(UP, K, 5)
        + dot(308, 192, 10, E, 4, W) + dot(309, 191, 4.6, K)
        // the wing
        + wingS(W, 16) + PR.map(([a, L, w], i) => f(a, L, w, i % 2 ? N : K, Gy)).reverse().join('')
        + [[200, 128, 17], [189, 130, 17], [178, 122, 17], [167, 108, 17]].reverse().map(([a, L, w]) => f(a, L, w, W, Ws)).join('')
        + p('M244,262 C272,250 312,262 330,292 C326,322 292,336 262,322 C274,302 268,280 244,262 Z', K, 6, W) + ln('M270,272 C290,272 306,282 314,296 M280,314 C292,314 302,310 308,304', Gy, 5); } };

  return out;
};
