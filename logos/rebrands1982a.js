// The 1982 primary marks of Charlotte, Monterrey, Puebla and Adelaide: one bold idea each, few flat colors, thick
// shapes, readable on a cap. `data-edge` marks the outline.
module.exports = () => {
  const out = {};
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const p = (d, fill, w = 0, stroke = 'none') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const ln = (d, c, w) => p(d, 'none', w, c);
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const word = (x, y, size, fill, fam, t, w, sc, sw) => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" font-weight="bold" fill="${fill}" stroke="${sc}" stroke-width="${sw}" paint-order="stroke" stroke-linejoin="round" text-anchor="middle" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</text>`;

  // ---------- Charlotte: the warhorse and the C ----------
  out['charlotte_knights_1982.png'] = { colors: ['#00AFDB', '#C4CDE4'], about: 'The horse of the first logos comes back dressed for battle, in a steel face plate, charging out of a big block C. Charlotte has been marked with a C before: the federal government ran a branch mint in the city that opened in 1837, after gold was found nearby, and every coin struck there carried the letter.',
    svg: () => { const B = '#00AFDB', S = '#C4CDE4', K = '#0B2240', W = '#FFFFFF';
      const C = 'M150,20 H330 L400,90 V160 H300 V108 H164 L118,152 V348 L164,392 H300 V350 H400 V410 L330,480 H150 L40,370 V130 Z';
      const HEAD = 'M166,204 L164,92 L208,150 L226,84 L262,168 C316,196 372,222 424,246 C456,262 476,288 476,316 C474,340 458,350 440,348 L392,334 L420,362 C414,384 390,390 366,380 L318,362 C296,366 296,374 300,392 H164 L144,373 V262 C144,236 152,218 166,204 Z';
      const PL = 'M214,184 C230,176 248,176 262,184 C316,208 372,234 420,256 L404,288 C372,280 346,276 318,282 C290,288 268,276 250,256 C232,238 216,214 214,184 Z';
      const all = (c, w) => p(C, c, w, c) + p(HEAD, c, w, c);
      return box(16, 4, 484, 492) + all(K, 34) + all(W, 16) + p('M118,152 L164,108 H300 V392 H164 L118,348 Z', K) + p(C, B) + p(HEAD, K, 24, K) + p(HEAD, W)
        + clip('cl82', HEAD, p('M130,250 L206,214 L262,300 L300,420 H130 Z', S) + ln('M136,300 L232,262 M136,352 L262,312', K, 11) + ln('M206,206 L262,300 L300,392', K, 11))
        + p(PL, B, 11, K) + p('M262,214 L316,232 C304,248 276,242 262,214 Z', W, 0) + dot(296, 233, 7, K) + p('M436,292 L458,300 L446,312 Z', K, 4, K) + ln('M392,334 L356,322', K, 11); } };

  // ---------- Monterrey: the mountain M ----------
  out['monterrey_sultanes_1982.png'] = { colors: ['#155918', '#FFC001'], about: 'The Cerro de la Silla, the saddle mountain over Monterrey, has two high shoulders and a dip between them, and seen from the city it is most of the way to being an M. The 1982 mark finishes the letter and rests the Sultanes\' gold crescent in the saddle.',
    svg: () => { const V = '#155918', G = '#FFC001', K = '#0A2E0D', W = '#FFFFFF', Vl = '#3E9A3F';
      const M = 'M14,450 L138,176 L160,196 L246,316 L336,166 L362,118 L384,158 L402,176 L486,450 H372 L338,336 L250,450 L166,342 L124,450 Z';
      const MOON = 'M184,116 A76,76 0 1 0 300,116 A60,60 0 1 1 184,116 Z';
      const all = (c, w) => p(M, c, w, c) + p(MOON, c, w, c);
      const facets = clip('mt82', M, p('M138,176 L14,450 H72 L150,262 Z M362,118 L336,166 L246,316 L250,372 L322,274 L368,190 Z', Vl));
      return box(-6, 60, 512, 410) + all(K, 40) + all(W, 20) + p('M170,220 L246,330 L320,210 Z', W) + p(M, V) + facets + p(MOON, W, 20, W) + p(MOON, G); } };

  // ---------- Puebla: the perico and the tile ----------
  out['puebla_pericos_1982.png'] = { colors: ['#0B7A3B', '#F4C20D'], about: 'The perico, the parrot, leans out of a blue and white Talavera tile, the painted pottery that covers Puebla\'s house fronts. The first logo stood him inside a tile. This one turns the tile on its corner, moves in close on his head and lets the beak do the talking.',
    svg: () => { const V = '#0B7A3B', G = '#F4C20D', B = '#1F4FA8', K = '#0A2A1C', W = '#FFFFFF';
      const T = 'M250,-34 L484,200 L250,434 L16,200 Z';
      const HD = 'M316,96 C280,44 196,36 142,82 C96,124 88,200 96,312 L136,286 L152,338 L194,300 L226,342 L256,296 C298,290 326,266 332,232 Z';
      const UP = 'M304,96 C382,78 444,132 442,208 C440,246 424,274 404,292 C406,252 388,226 344,218 C314,212 298,196 294,166 Z';
      const LO = 'M312,216 C344,224 370,236 372,258 C356,284 322,280 306,258 Z';
      const F = 'Cooper Black, DejaVu Serif, serif';
      const wm = (c, sc, w) => word(250, 452, 118, c, F, 'Pericos', 440, sc, w);
      const sc = i => `<g transform="translate(46 34) scale(.8)">${i}</g>`;
      const all = (c, w) => p(T, c, w, c) + wm(c, c, w);
      return box(-2, -54, 504, 540) + all(K, 34) + all(W, 16) + p(T, B, 8, B) + p('M250,0 L450,200 L250,400 L50,200 Z', 'none', 11, W)
        + sc([HD, UP, LO].map(d => p(d, W, 44, W)).join('') + [HD, UP, LO].map(d => p(d, K, 22, K)).join('') + p(HD, V) + clip('pu82', HD, p('M330,60 L300,160 C262,132 214,120 160,66 L240,20 Z', G))
        + p(LO, G, 9, K) + p(UP, G, 11, K) + p('M292,150 C262,128 218,142 214,178 C214,216 256,232 300,212 Z', W, 9, K) + dot(258, 176, 15, K))
        + wm(W, K, 34) + wm(K, K, 16) + wm(G, K, 0); } };

  // ---------- Adelaide: the caroling magpie ----------
  out['adelaide_magpies_1982.png'] = { colors: ['#111111', '#1FA6A0'], about: 'A magpie carols with its head tipped back, its chest out and its wings pushed behind it, to tell the others whose ground this is. The bird on South Australia\'s state badge is a white-backed magpie, and the club\'s new shield carries one in full voice, in black and white on the club\'s opal teal.',
    svg: () => { const T = '#1FA6A0', K = '#111111', W = '#FFFFFF';
      const SH = 'M58,20 H442 L474,62 V262 C474,376 376,448 250,490 C124,448 26,376 26,262 V62 Z';
      const BD = 'M252,232 C254,190 284,166 324,172 L356,196 L358,236 C356,262 384,300 362,350 C342,396 286,420 236,404 L168,436 L134,402 L184,364 C172,316 226,284 252,232 Z';
      const UP = 'M318,174 C350,166 382,152 412,126 C416,160 396,190 350,216 Z', LO = 'M346,218 C380,208 412,196 444,192 C430,218 392,240 352,244 Z';
      const WG = 'M304,302 C276,262 214,258 170,256 C126,252 92,232 64,196 C62,236 78,262 102,276 L82,278 C96,304 122,320 150,322 L134,336 C196,362 286,362 304,302 Z';
      const bird = (c, w) => [BD, UP, LO, WG].map(d => p(d, c, w, c)).join('');
      const F = 'Arial Black, DejaVu Sans, sans-serif';
      return box(10, 4, 480, 502) + p(SH, K, 34, K) + p(SH, W, 14, W) + p(SH, T) + clip('ad82', SH, p('M0,0 H500 V108 H0 Z', K) + p('M0,108 H500 V120 H0 Z', W))
        + word(250, 88, 62, W, F, 'ADELAIDE', 366, W, 0)
        + '<g transform="translate(16 18) scale(.92)">' + bird(W, 20) + p(BD, K) + clip('ad82b', BD, p('M240,236 C290,226 304,262 268,290 C230,314 214,340 210,380 L170,380 L160,300 Z', W))
        + p(LO, W, 9, K) + p(UP, W, 9, K) + p(WG, K, 9, W) + p('M286,300 C262,276 216,274 184,276 C204,300 244,316 286,300 Z', W) + dot(310, 202, 8, W) + '</g>'; } };

  return out;
};
