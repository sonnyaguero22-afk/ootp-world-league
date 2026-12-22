// The 1983 alternate marks (cap insignia and sleeve patches) of St. Louis, Philadelphia, Nairobi, Edmonton, Tel Aviv and Delhi.
// Plain sports marks: one bold idea each, two to four flat colors, thick shapes that read at 32px.
// `data-edge` marks the outline.
module.exports = () => {
  const out = {};
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w) => p(d, 'none', w, c);
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const flip = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;

  // ---------- St. Louis: the cardinal, wings up ----------
  out['st_louis_cardinals_alt_1983.png'] = { colors: ['#BE0A14', '#001541'], about: 'A sleeve patch: a cardinal with its wings up, on nothing but its own outline. The red bird stays in Missouri all year, winter included.',
    svg: () => { const R = '#BE0A14', K = '#001541', W = '#FFFFFF', Y = '#F2B632';
      const WING = 'M232,196 C196,118 122,66 22,50 C20,98 32,128 54,154 L26,160 C38,204 62,230 94,244 L72,256 C98,300 146,322 226,316 Z';
      const TAIL = 'M218,320 L186,452 L250,484 L314,452 L282,320 Z', BODY = 'M250,150 C312,170 322,256 292,336 L250,378 L208,336 C178,256 188,170 250,150 Z';
      const HEAD = 'M306,214 C318,160 312,90 336,14 C282,30 222,56 200,104 C188,132 190,170 206,196 C230,226 280,230 306,214 Z', BEAK = 'M204,108 L134,152 L206,188 Z';
      const sil = (c, w) => flip(p(WING, c, w, c)) + [TAIL, BODY, HEAD, BEAK].map(d => p(d, c, w, c)).join('');
      return box(-12, -20, 524, 538) + sil(K, 68) + sil(W, 40) + p(TAIL, R, 12, K) + ln('M232,390 L224,462 M268,390 L276,462', K, 11) + flip(p(WING, R, 12, K) + ln('M54,154 C92,182 130,196 172,200 M94,244 C124,256 150,260 184,256', K, 12))
        + p(BODY, R, 12, K) + p(HEAD, R, 12, K) + p('M204,104 C226,96 248,112 250,136 C250,166 232,190 208,196 C196,170 194,130 204,104 Z', K) + p(BEAK, Y, 12, K) + dot(254, 122, 13, W, 9, K); } };

  // ---------- Philadelphia: keystone and bolt ----------
  out['philadelphia_phillies_alt_1983.png'] = { colors: ['#E81828', '#003278'], about: 'A cap badge: a bolt of lightning across a red keystone. The keystone stands for Pennsylvania, the Keystone State, and the bolt for Benjamin Franklin\'s kite experiment in Philadelphia in 1752.',
    svg: () => { const R = '#E81828', B = '#003278', W = '#FFFFFF';
      const KEY = 'M84,40 H416 L454,176 L420,188 L384,460 H116 L80,188 L46,176 Z', BOLT = 'M312,76 L156,276 H236 L194,430 L348,222 H266 Z';
      return box(12, 6, 476, 488) + p(KEY, B, 68, B) + p(KEY, W, 40, W) + p(KEY, R, 14, B) + p(BOLT, B, 40, B) + p(BOLT, W, 4, W); } };

  // ---------- Nairobi: the cheetah ----------
  out['nairobi_runners_alt_1983.png'] = { colors: ['#F37A03', '#111111', '#FFFFFF'], about: 'A cheetah, the fastest runner on land, for a club called the Runners. Nairobi National Park, on the edge of the city, has had cheetahs of its own. The black lines from the eyes to the mouth are the way to tell one from a leopard.',
    svg: () => { const O = '#F37A03', K = '#111111', W = '#FFFFFF';
      const HEAD = 'M250,62 C300,62 340,76 372,112 C408,156 416,214 404,268 C394,322 366,354 344,394 C322,436 290,458 250,458 C210,458 178,436 156,394 C134,354 106,322 96,268 C84,214 92,156 128,112 C160,76 200,62 250,62 Z';
      const sil = (c, w) => p(HEAD, c, w, c) + flip(dot(386, 104, 48, c, w, c));
      return box(22, 6, 456, 508) + sil(K, 68) + sil(W, 40) + flip(dot(386, 104, 48, O, 12, K) + dot(390, 100, 22, K)) + p(HEAD, O, 12, K)
        + p('M250,296 C300,290 344,316 338,362 C330,412 294,440 250,440 C206,440 170,412 162,362 C156,316 200,290 250,296 Z', W)
        + flip(ln('M286,234 C278,282 322,300 334,366', K, 24) + p('M276,240 C292,204 336,184 384,190 C376,232 332,262 276,240 Z', W, 14, K) + dot(330, 216, 17, K)
          + dot(284, 108, 13, K) + dot(330, 136, 13, K) + dot(282, 156, 13, K) + dot(376, 288, 12, K))
        + p('M204,296 H296 C296,322 272,342 250,350 C228,342 204,322 204,296 Z', K) + ln('M250,346 V374 M250,374 C240,396 216,400 200,390 M250,374 C260,396 284,400 300,390', K, 12); } };

  // ---------- Edmonton: E on a nugget ----------
  out['edmonton_klondikers_alt_1983.png'] = { colors: ['#E0A526', '#3B4A54', '#FFFFFF'], about: 'A cap letter: E on a gold nugget, the thing every Klondiker who set out from Edmonton in 1898 was hoping to find.',
    svg: () => { const Y = '#E0A526', S = '#3B4A54', K = '#12191D', W = '#FFFFFF', L = '#F4CD6B';
      const NUG = 'M150,44 L318,30 L420,92 L474,214 L446,352 L346,452 L196,470 L78,404 L26,272 L58,130 Z';
      const E = 'M140,124 H366 V218 H314 V190 H238 V222 H296 V278 H238 V310 H314 V282 H366 V376 H140 V310 H166 V190 H140 Z';
      return box(-8, -4, 516, 508) + p(NUG, K, 68, K) + p(NUG, W, 40, W) + p(NUG, Y, 12, K) + p('M150,44 L318,30 L420,92 L300,110 L130,116 L58,130 Z', L) + p('M58,130 L130,116 L104,264 L26,272 Z', L)
        + p(NUG, 'none', 12, K) + p(E, K, 58, K) + p(E, W, 32, W) + p(E, S, 8, K); } };

  // ---------- Tel Aviv: tav and the sabra ----------
  out['tel_aviv_sabras_alt_1983.png'] = { colors: ['#1F5FA8', '#E8743B', '#FFFFFF'], about: 'A cap letter: ת (tav), the first letter of Tel Aviv in Hebrew (תל אביב), with a sabra under its arch. The sabra is the fruit of the prickly pear, and the word for anyone born in the country.',
    svg: () => { const B = '#1F5FA8', O = '#E8743B', K = '#0B2444', W = '#FFFFFF';
      const T = 'M76,56 H308 C416,56 466,112 466,212 V444 H374 V218 C374,166 354,144 304,144 H200 V336 C200,410 166,444 96,444 H40 V356 H72 C100,356 108,346 108,318 V144 H76 Z';
      const F = 'M236,250 L226,206 L258,222 L287,190 L316,222 L348,206 L338,250 C356,276 358,312 350,346 C338,396 316,426 287,426 C258,426 236,396 224,346 C216,312 218,276 236,250 Z';
      const sil = (c, w) => p(T, c, w, c) + p('M108,144 H374 V426 H200 Z', c, w, c);
      return box(6, 22, 494, 456) + sil(K, 68) + sil(W, 40) + p(T, B, 12, K) + p(F, O, 12, K)
        + ln('M242,254 C268,266 306,266 332,254', K, 10) + [[264, 300], [310, 300], [287, 340], [264, 376], [310, 376]].map(([x, y]) => ln(`M${x - 9},${y - 7} L${x},${y + 6} L${x + 9},${y - 7}`, W, 8)).join(''); } };

  // ---------- Delhi: the raja's turban ----------
  out['delhi_rajas_alt_1983.png'] = { colors: ['#5B2A86', '#E8A33D', '#FFFFFF'], about: 'A raja\'s turban, in the club\'s purple and marigold, with a sarpech on the front: the jewel and plume that Indian princes pinned to their turbans.',
    svg: () => { const P = '#5B2A86', Y = '#E8A33D', K = '#22093A', W = '#FFFFFF';
      const T = 'M52,300 C28,186 120,112 250,112 C380,112 472,186 448,300 C444,356 432,408 408,452 C372,402 312,376 250,376 C188,376 128,402 92,452 C68,408 56,356 52,300 Z';
      const PL = 'M250,206 C206,160 200,84 262,14 C318,64 316,150 250,206 Z';
      const sil = (c, w) => p(T, c, w, c) + p(PL, c, w, c);
      return box(8, -20, 484, 508) + sil(K, 68) + sil(W, 40) + p(T, P, 12, K)
        + flip(ln('M92,188 C156,200 212,236 250,284 M56,262 C130,262 206,286 250,330', K, 12))
        + p('M52,300 C120,318 190,322 250,322 C310,322 380,318 448,300 C444,356 432,408 408,452 C372,402 312,376 250,376 C188,376 128,402 92,452 C68,408 56,356 52,300 Z', Y, 12, K)
        + p(PL, W, 12, K) + ln('M252,170 C250,130 252,96 260,66', K, 11)
        + p('M250,196 C286,232 304,262 304,292 C304,324 280,346 250,346 C220,346 196,324 196,292 C196,262 214,232 250,196 Z', Y, 12, K) + dot(250, 290, 24, W, 11, K); } };

  return out;
};
