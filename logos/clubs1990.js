// 1990 and 1991: the four clubs that join, Willemstad and Moscow, then Ottawa and Budapest, and the All-Star Game in
// Knoxville, drawn for 1990 and now planned for 2002. Each has an outline of its own; `data-edge` marks what the renderer trims to.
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

  // ---------- Willemstad: the flamingo at the gable ----------
  out['willemstad_flamingos.png'] = { colors: ['#EE6C8A', '#0B7A8C', '#FFFFFF'],
    about: 'A flamingo in front of a gable. Chogogo is its name in Papiamentu, the language of Curaçao, and flocks feed on the shallow salt flats near Sint Willibrordus, in the west of the island. The Dutch brought the gables: the merchants\' houses of Willemstad stand along the harbor like the canal houses of Amsterdam, but in the colors of the Caribbean. The story told in the city is that a governor in 1817 forbade white walls because the glare gave him headaches; it may be no more than a story. The dark feathers are true to the bird, whose flight feathers are black under all the pink. In 1990 Willemstad was the capital of the Netherlands Antilles, a country within the Kingdom of the Netherlands that was dissolved in 2010.',
    svg: () => { const F = '#EE6C8A', FL = '#F893A8', FH = '#FFC4CE', FD = '#C7436A', FX = '#93264B', T = '#0B7A8C', TL = '#2BA3B0', TD = '#075865', K = '#062B36', KL = '#1F5563', W = '#FFFFFF', FN = 'Cooper Black, Goudy Stout, DejaVu Serif, serif';
      // a curling gable: a rounded head, two scrolls, straight sides
      const G = 'M250,-6 C300,-6 322,22 318,54 C346,48 366,68 360,98 C356,118 366,132 388,132 C420,132 440,154 436,186 C432,208 442,222 456,228 V470 H44 V228 C58,222 68,208 64,186 C60,154 80,132 112,132 C134,132 144,118 140,98 C134,68 154,48 182,54 C178,22 200,-6 250,-6 Z';
      const PL = 'M8,432 C90,420 410,420 492,432 V522 C492,536 480,544 466,544 H34 C20,544 8,536 8,522 Z';
      const NECK = 'M236,330 C176,352 122,322 132,268 C142,216 222,204 226,146 C228,106 200,82 166,92';
      const HEAD = 'M206,96 C196,66 158,58 134,76 C116,88 104,104 90,116 C76,130 74,150 84,170 C90,182 102,184 106,174 C110,160 116,150 130,142 C152,136 186,142 206,124 Z';
      const BILL = 'M112,98 C92,108 74,128 76,150 C77,168 92,190 103,182 C110,176 106,162 114,154 C120,146 126,144 132,142 C124,130 116,116 112,98 Z';
      const BODY = 'M196,330 C200,280 250,250 312,262 C352,270 384,300 412,338 C388,352 372,372 340,386 C290,408 206,392 196,330 Z';
      const fe = a => `<g transform="translate(272 306) rotate(${n1(a)})">`, fd = (r, w) => `M0,${n1(-w * .5)} C${n1(r * .5)},${-w} ${n1(r * .85)},${n1(-w * .9)} ${r},0 C${n1(r * .85)},${n1(w * .8)} ${n1(r * .5)},${n1(w * .9)} 0,${n1(w * .5)} Z`;
      const L1 = Array.from({ length: 9 }, (_, i) => [-84 + i * 10.6, 232 - i * 7 - (i ? 0 : 14), 19]), L2 = Array.from({ length: 8 }, (_, i) => [-86 + i * 12.4, 168 - i * 5, 18]), L3 = Array.from({ length: 7 }, (_, i) => [-88 + i * 15, 110 - i * 2, 17]);
      const rows = (L, c, hi, mid) => L.slice().reverse().map(([a, r, w]) => fe(a) + p(fd(r, w), c, 7, K) + ln(`M${n1(r * .55)},${n1(-w * .28)} L${n1(r * .88)},${n1(-w * .1)}`, hi, 5) + (mid ? ln(`M${n1(r * .4)},${n1(w * .42)} C${n1(r * .6)},${n1(w * .55)} ${n1(r * .8)},${n1(w * .45)} ${n1(r * .9)},${n1(w * .2)}`, mid, 5) : '') + '</g>').join('');
      const sil = (c, w) => [G, PL, HEAD, BILL].map(d => p(d, c, w, c)).join('') + ln(NECK, c, 40 + w) + L1.map(([a, r, u]) => fe(a) + p(fd(r, u), c, w, c) + '</g>').join('');
      return box(-6, -20, 512, 578)
        + sil(K, 40) + sil(W, 27) + sil(K, 12)
        // the house front
        + p(G, W, 8, K) + `<g transform="translate(250 240) scale(.89 .90) translate(-250 -232)">${p(G, T, 7, K)}${clip('wlmg', G, p('M250,-10 H30 V480 H170 Z', TL, 0, 'none', ' opacity=".5"'))}${p(G, 'none', 7, K)}</g>`
        // legs
        + ln('M272,380 V450 M318,380 V450', K, 25) + ln('M272,380 V450 M318,380 V450', FD, 12)
        // neck
        + p(BODY, F, 9, K) + ln(NECK, K, 53) + ln('M236,330 C176,352 122,322 132,268 C142,216 222,204 226,146 C228,106 200,82 170,92', F, 37) + ln('M224,338 C176,350 138,322 146,272 C156,226 236,212 240,148', FD, 9) + ln('M176,330 C130,316 112,286 124,252 C138,214 206,200 212,146 C214,118 196,100 172,104', FL, 9)
        + p(HEAD, F, 8, K) + p('M200,84 C186,68 156,66 138,82 C158,80 180,84 194,98 Z', FL) + p(BILL, W, 7, K) + p('M80,136 C74,150 76,170 90,182 C98,188 108,182 106,170 C106,162 110,156 116,152 C104,148 92,142 80,136 Z', K) + ln('M84,150 C86,162 90,170 96,174', KL, 4)
        + dot(156, 100, 11, W, 5, K) + dot(154, 100, 4.6, K)
        // body, over the root of the neck
        + clip('wlmb', BODY, p(BODY, F) + p('M190,350 C240,392 330,384 412,330 V410 H190 Z', FD) + range(3, r => range(8 - r, i => ln(`M${206 + i * 27 + r * 14},${336 + r * 17} q13,20 27,0`, r ? FX : FD, 5)))) + ln('M196,330 C206,392 290,408 340,386 C372,372 388,352 412,338', K, 9) + ln('M210,312 C222,288 246,274 272,268', FL, 9)
        // the wing
        + rows(L1, K, KL) + rows(L2, F, FL, FD) + rows(L3, FL, FH, F) + p('M236,312 C234,284 262,268 290,276 C312,284 316,308 298,322 C276,338 242,334 236,312 Z', FL, 7, K) + ln('M250,304 C254,290 268,284 282,288', FH, 6)
        // the name
        + p(PL, W, 9, K) + p('M20,444 C100,433 400,433 480,444 V520 C480,528 474,532 466,532 H34 C26,532 20,528 20,520 Z', TD, 5, K)
        + text(250, 493, 58, FD, FN, 'FLAMINGOS', fit(424) + halo(K, 10)) + text(250, 490, 58, W, FN, 'FLAMINGOS', fit(424)) + text(250, 521, 25, FH, 'Rockwell, DejaVu Serif, serif', 'WILLEMSTAD', fit(230) + ' font-weight="800"'); } };

  // ---------- Moscow: the star in the visor ----------
  out['moscow_cosmonauts.png'] = { colors: ['#F2641E', '#1B1E3C', '#FFFFFF'],
    about: 'A cosmonaut in the orange suit and white helmet of the first flights, with a red star shining in the visor. Yuri Gagarin\'s helmet, in 1961, had the letters СССР, the Soviet Union, in red across the brow; this one has МОСКВА, Moscow, and the plate reads КОСМОНАВТЫ, Cosmonauts. The club\'s ballpark stands by the monument to the conquerors of space, a rocket on a titanium trail 107 meters high, opened in 1964. The star was the emblem of the Soviet state, and it is here because Moscow was still its capital when the club joined in 1990. It had been a one-party state for some seventy years. That February a crowd put at anything from 100,000 to half a million marched through Moscow for democracy, and in March the article that gave the Communist Party its monopoly on power was struck from the constitution. The Soviet Union ended in December 1991.',
    svg: () => { const O = '#F2641E', OL = '#FF8B45', OH = '#FFB67A', OD = '#B8430F', N = '#1B1E3C', NL = '#343A6B', NH = '#5A64A3', K = '#0D0F22', W = '#FFFFFF', S1 = '#E3E7F0', S2 = '#B9C0D4', S3 = '#868FAC', R = '#D8232A', RL = '#F4555A', RD = '#8F1118', FN = 'Bahnschrift, DejaVu Sans, sans-serif', FI = 'Impact, DejaVu Sans, sans-serif';
      const HEL = 'M250,10 C360,10 432,92 432,200 C432,292 380,352 330,372 H170 C120,352 68,292 68,200 C68,92 140,10 250,10 Z';
      const VIS = 'M250,112 C334,112 384,136 384,204 C384,278 330,334 250,334 C170,334 116,278 116,204 C116,136 166,112 250,112 Z';
      const VIN = 'M250,128 C326,128 368,148 368,204 C368,268 320,318 250,318 C180,318 132,268 132,204 C132,148 174,128 250,128 Z';
      const SUIT = 'M150,346 C100,362 50,382 26,430 L18,480 H482 L474,430 C450,382 400,362 350,346 Z';
      const PL = 'M-2,424 H502 L486,520 C480,532 470,536 458,536 H42 C30,536 20,532 14,520 Z';
      const EAR = 'M66,168 C40,168 30,186 30,212 C30,240 40,258 70,258 Z';
      const sil = (c, w) => [HEL, SUIT, PL].map(d => p(d, c, w, c)).join('') + both(p(EAR, c, w, c));
      return `<path id="mosA" d="M112,142 C150,64 350,64 388,142" fill="none"/>` + box(-16, -4, 532, 554)
        + sil(K, 40) + sil(W, 27) + sil(K, 12)
        // the orange suit
        + p(SUIT, O, 9, K) + clip('mosS', SUIT, p('M250,340 H500 V490 H330 C380,460 400,420 380,350 Z', OD, 0, 'none', ' opacity=".6"') + both(ln('M112,372 C84,392 66,414 60,440 M146,372 C126,390 112,410 108,440', OD, 8)) + ln('M96,376 C66,390 48,408 40,430 M130,370 C108,388 92,406 88,430', OH, 6))
        // helmet
        + both(p(EAR, S2, 9, K) + p('M58,184 C46,186 44,198 44,212 C44,228 46,240 58,242 Z', O, 5, K))
        + p(HEL, W, 10, K) + clip('mosH', HEL, p('M250,0 H440 V380 H300 C400,320 420,120 250,20 Z', S1) + p('M360,20 C440,120 430,300 330,380 H450 V0 Z', S2) + p('M60,240 C80,330 130,370 180,376 H330 C390,350 420,300 432,240 V400 H60 Z', S2) + ln('M92,150 C108,92 148,50 200,34', W, 12))
        + p(VIS, S3, 9, K) + ln('M126,190 C130,146 172,122 250,121', S1, 7)
        + p(VIN, N, 7, K) + clip('mosV', VIN, p('M120,330 C180,240 320,220 390,250 V340 H120 Z', NL) + p('M120,340 C190,282 310,266 390,292 V340 H120 Z', NH) + ln('M120,330 C180,240 320,220 390,250', OL, 6)
            + p(star(250, 222, 92, .42), R, 13, K) + facets(250, 222, 88, .42, RL, RD)
            + p('M146,120 L196,120 L128,262 V180 Z', W, 0, 'none', ' opacity=".22"') + p('M212,120 L226,120 L150,284 L142,272 Z', W, 0, 'none', ' opacity=".22"')) + p(VIN, 'none', 6, K)
        + both(dot(100, 268, 8, S3, 5, K)) + p(HEL, 'none', 7, K)
        + onPath('mosA', 48, R, FN, 'МОСКВА', 208, ' font-weight="bold"')
        // neck ring
        + p('M140,344 C190,372 310,372 360,344 L372,376 C310,408 190,408 128,376 Z', S2, 8, K) + ln('M146,358 C196,382 304,382 354,358', W, 6) + range(5, i => dot(170 + i * 40, [380, 389, 392, 389, 380][i], 4.5, N))
        // the name on an enamel plate
        + p(PL, N, 9, K) + p('M14,438 H486 L475,510 C472,518 466,521 458,521 H42 C34,521 28,518 25,510 Z', O, 5, K) + p('M16,442 H484 L481,462 H19 Z', OL)
        + text(250, 508, 66, K, FI, 'КОСМОНАВТЫ', fit(414) + halo(K, 11)) + text(250, 505, 66, W, FI, 'КОСМОНАВТЫ', fit(414)); } };

  // ---------- Ottawa: the lynx on the copper roof ----------
  out['ottawa_lynx.png'] = { colors: ['#58A08A', '#4A3B32', '#FFFFFF'],
    about: 'A Canada lynx on a roof of old copper. The roofs of Parliament Hill are the color of the city: copper starts out bright, turns brown, and takes twenty years or more in the weather to go green. The Library of Parliament had a slate roof until a tornado in 1888; copper replaced it. The lynx is built for the snow, with broad feet that grow a thick coat of hair in winter and carry it over the drifts after the snowshoe hare, which is most of what it eats. Its tail ends in black, as if dipped in ink. The club, which joined in 1991, plays in a capital with two languages, and its name is spelled the same in both.',
    svg: () => { const G = '#58A08A', GL = '#83C2AC', GH = '#B9E2D2', GD = '#377362', GX = '#1F4A3E', B = '#4A3B32', BM = '#7C6554', BL = '#A78D78', BH = '#CDB7A2', CR = '#F3EAE0', K = '#1C1411', W = '#FFFFFF', FN = 'Rockwell, DejaVu Serif, serif';
      const BODY = 'M196,150 C214,112 252,92 288,100 C330,108 356,116 392,106 C430,98 462,124 464,168 C466,206 452,238 430,258 C398,262 372,244 346,240 C312,240 286,254 258,266 C220,262 186,206 196,150 Z';
      const TAIL = 'M436,122 C446,96 458,74 484,66 C502,62 512,78 506,96 C498,120 480,140 456,152 Z';
      const paw = (x, y, s) => `M${n1(x - 46 * s)},${y} C${n1(x - 58 * s)},${n1(y - 30 * s)} ${n1(x - 34 * s)},${n1(y - 46 * s)} ${n1(x - 4 * s)},${n1(y - 44 * s)} C${n1(x + 34 * s)},${n1(y - 44 * s)} ${n1(x + 50 * s)},${n1(y - 24 * s)} ${n1(x + 44 * s)},${y} Z`;
      const FL1 = 'M226,196 C206,240 196,276 192,322 H262 C268,284 286,256 304,226 Z', FL2 = 'M190,214 C150,244 108,270 74,300 L112,344 C160,322 210,294 250,262 Z';
      const HL1 = 'M372,170 C366,216 392,240 410,262 C402,290 386,308 376,330 H440 C446,308 462,286 474,262 C482,224 474,180 462,156 Z', HL2 = 'M330,214 C338,250 344,270 334,298 C328,316 322,326 316,336 H362 C378,312 392,284 392,256 Z';
      const RUFF = 'M0,-74 C40,-76 66,-62 82,-36 L104,-6 L92,2 L112,30 L94,32 L104,60 L80,54 L78,84 L54,70 L40,92 L20,80 L0,94 L-20,80 L-40,92 L-54,70 L-78,84 L-80,54 L-104,60 L-94,32 L-112,30 L-92,2 L-104,-6 L-82,-36 C-66,-62 -40,-76 0,-74 Z';
      const EAR = 'M-76,-30 C-84,-66 -84,-96 -74,-120 C-78,-136 -80,-150 -78,-166 C-66,-152 -58,-138 -54,-122 C-34,-104 -20,-84 -16,-62 Z';
      const two = s => s + `<g transform="scale(-1 1)">${s}</g>`;
      const head = s => `<g transform="translate(136 168) rotate(-4)">${s}</g>`;
      const ROOF = 'M34,346 H466 L508,500 C508,512 500,518 490,518 H10 C0,518 -8,512 -8,500 Z';
      const PAWS = [paw(218, 348, 1), paw(72, 348, 1.08), paw(400, 348, .98), paw(330, 348, .8)];
      const sil = (c, w) => [BODY, TAIL, FL1, FL2, HL1, HL2, ROOF, ...PAWS].map(d => p(d, c, w, c)).join('') + head(p(RUFF, c, w, c) + two(p(EAR, c, w, c)));
      const toes = (x, y, s, c) => ln(`M${n1(x - 22 * s)},${y - 4} v${n1(-18 * s)} M${n1(x + 2 * s)},${y - 4} v${n1(-22 * s)} M${n1(x + 24 * s)},${y - 4} v${n1(-17 * s)}`, K, 5) + ln(`M${n1(x - 36 * s)},${n1(y - 26 * s)} C${n1(x - 24 * s)},${n1(y - 38 * s)} ${x},${n1(y - 40 * s)} ${n1(x + 16 * s)},${n1(y - 36 * s)}`, c, 6);
      const spots = [[250, 128], [284, 120], [318, 134], [352, 128], [388, 124], [420, 132], [446, 160], [268, 160], [304, 164], [340, 166], [376, 158], [410, 168], [288, 200], [326, 202], [434, 200], [396, 204], [420, 236], [250, 210]];
      return box(-22, -14, 544, 546)
        + sil(K, 40) + sil(W, 27) + sil(K, 12)
        // far legs, tail
        + p(HL2, BM, 8, K) + p(PAWS[3], BL, 8, K) + toes(330, 348, .8, BH)
        + p(TAIL, BL, 8, K) + p('M468,72 C490,58 514,72 508,96 C504,110 496,120 488,128 C478,112 470,94 468,72 Z', K)
        + p(FL2, BL, 8, K) + ln('M200,226 C164,250 124,272 92,300', BH, 9) + ln('M236,266 C196,292 156,314 122,330', BM, 9) + p(PAWS[1], BH, 8, K) + toes(72, 348, 1.08, CR)
        // body
        + p(BODY, BL, 9, K) + clip('ottb', BODY, p('M190,210 C260,250 330,190 470,220 V280 H190 Z', BH) + p('M200,250 C270,254 330,226 420,250 V280 H200 Z', CR) + p('M196,150 C214,108 252,88 288,96 C330,106 356,114 392,102 C430,94 470,120 466,172 C440,132 400,140 360,144 C310,146 240,120 196,150 Z', BM)
            + spots.map(([x, y], i) => p(`M${x - 8},${y + 3} C${x - 3},${y - 8} ${x + 8},${y - 7} ${x + 11},${y - 1} C${x + 5},${y + 6} ${x - 3},${y + 8} ${x - 8},${y + 3} Z`, B)).join('')) + p(BODY, 'none', 6, K)
        + p(HL1, BL, 8, K) + clip('otth', HL1, p('M366,160 H420 C392,200 420,240 424,262 C416,290 404,310 400,334 H360 Z', BH) + p('M446,150 H490 V270 L446,334 H424 C440,290 452,280 450,240 Z', BM) + [[424, 184], [446, 206], [430, 226], [408, 200], [436, 256], [418, 288]].map(([x, y]) => dot(x, y, 6, B)).join('')) + p(HL1, 'none', 6, K) + p('M380,160 C400,148 440,146 458,160 L454,176 C430,166 402,168 384,180 Z', BL)
        + p(PAWS[2], BH, 8, K) + toes(400, 348, .98, CR)
        + p(FL1, BL, 8, K) + clip('ottf', FL1, p('M190,190 H240 C222,240 220,280 214,330 H180 Z', BH) + p('M290,220 L310,220 C290,260 272,290 266,330 H246 C252,290 270,250 290,220 Z', BM) + [[250, 226], [240, 256], [262, 250], [236, 288]].map(([x, y]) => dot(x, y, 6, B)).join('')) + p(FL1, 'none', 6, K) + p(PAWS[0], BH, 8, K) + toes(218, 348, 1, CR)
        // head
        + head(two(p(EAR, BM, 9, K) + p('M-64,-52 C-70,-76 -70,-94 -66,-108 C-50,-94 -40,-80 -34,-64 Z', CR) + p('M-78,-166 C-66,-152 -58,-138 -54,-122 C-62,-118 -70,-114 -75,-108 C-80,-128 -82,-148 -78,-166 Z', K))
            + p(RUFF, CR, 9, K) + two(p('M-82,-36 L-104,-6 L-92,2 L-112,30 L-94,32 L-104,60 L-80,54 L-78,84 L-66,77 C-70,50 -64,20 -54,2 C-60,-14 -64,-28 -66,-46 Z', BL) + p('M-94,32 L-104,60 L-80,54 L-78,84 L-54,70 L-46,82 C-62,62 -72,44 -78,22 Z', B))
            + p('M0,-72 C36,-74 62,-60 76,-36 C80,-14 66,8 54,22 C40,34 20,26 0,26 C-20,26 -40,34 -54,22 C-66,8 -80,-14 -76,-36 C-62,-60 -36,-74 0,-72 Z', BL)
            + p('M0,-72 C14,-72 24,-71 34,-68 L22,-30 L14,24 H-14 L-22,-30 L-34,-68 C-24,-71 -14,-72 0,-72 Z', BH) + ln('M0,-68 V-46 M-15,-66 L-11,-44 M15,-66 L11,-44', B, 6) + two(ln('M-34,-62 L-28,-46 M-52,-54 L-44,-40', B, 6))
            + two(p('M-14,-6 L-24,-14 C-36,-32 -56,-34 -70,-28 C-64,-8 -44,8 -22,4 Z', CR) + p('M-15,-4 C-22,-24 -44,-32 -66,-26 C-58,-8 -38,4 -15,-4 Z', GL, 6, K) + p('M-15,-4 C-22,-24 -44,-32 -66,-26 C-46,-22 -30,-16 -15,-4 Z', GD) + dot(-37, -12, 7, K) + dot(-34, -15, 2.6, W) + p('M-10,-8 C-22,-30 -46,-38 -72,-32 L-70,-24 C-46,-28 -28,-18 -14,0 Z', K))
            + p('M0,20 C20,18 40,26 44,42 C44,60 22,66 0,66 C-22,66 -44,60 -44,42 C-40,26 -20,18 0,20 Z', W) + p('M-19,16 C-10,10 10,10 19,16 C18,28 8,36 0,38 C-8,36 -18,28 -19,16 Z', '#C98B7C', 6, K) + ln('M0,40 V50 M0,50 C-10,56 -22,56 -32,55 M0,50 C10,56 22,56 32,55', K, 6) + two(dot(-24, 40, 2.6, K) + dot(-34, 38, 2.6, K) + dot(-29, 47, 2.4, K)) + p(RUFF, 'none', 6, K))
        // the roof: standing seams of old copper
        + p(ROOF, G, 9, K) + clip('ottr', ROOF, range(13, i => { const a = 34 + i * 36, b = -8 + i * 43; return p(`M${a},340 H${a + 13} L${b + 15},520 H${b} Z`, i % 3 ? GL : GH) + ln(`M${a},340 L${b},520`, GD, 5); }) + p('M-10,482 H510 V520 H-10 Z', GX)) + p('M22,344 H478 V362 H22 Z', GD, 7, K) + ln('M32,350 H466', GL, 5) + p(ROOF, 'none', 6, K)
        + text(250, 470, 104, K, FN, 'LYNX', fit(338) + halo(K, 26) + ' font-weight="800"') + text(250, 464, 104, W, FN, 'LYNX', fit(338) + ' font-weight="800"') + `<clipPath id="ottu"><path d="M0,428 H500 V480 H0 Z"/></clipPath><g clip-path="url(#ottu)">${text(250, 464, 104, GH, FN, 'LYNX', fit(338) + ' font-weight="800"')}</g>`
        + text(250, 511, 27, W, FN, 'OTTAWA', fit(170) + ' font-weight="800"'); } };

  // ---------- Budapest: the shako ----------
  out['budapest_hussars.png'] = { colors: ['#2C6E49', '#E3B23C', '#FFFFFF'],
    about: 'A hussar\'s shako, seen from the front, in the club\'s green and gold. Hussars were Hungarian light horsemen before the armies of Europe copied them, and both the word hussar and the word shako came into English from Hungarian, huszár and csákó. The hat is trimmed with lace and cords, and its plume is held by a rose. The rose has the national colors read from the middle outward, red, white and green, as on the flag from the top down. HUSZÁROK means Hussars. The club joined in 1991, just after the change of regime. Hungary had been a communist state for four decades, and Soviet tanks had crushed its revolution in 1956. It held free elections in 1990, and the last Soviet troops left in June 1991.',
    svg: () => { const G = '#2C6E49', GL = '#4A9468', GH = '#7DBB93', GD = '#184730', K = '#0B2015', Y = '#E3B23C', YL = '#FFDC82', YD = '#A87716', W = '#FFFFFF', S = '#DCE6E0', S2 = '#A9BDB2', R = '#CE2939', BK = '#1A2420', BH = '#5C6F66', FN = 'Rockwell, DejaVu Serif, serif';
      const CAP = 'M60,170 C120,132 380,132 440,170 L408,436 C340,462 160,462 92,436 Z';
      const VISOR = 'M80,420 C160,450 340,450 420,420 C446,440 462,470 466,500 C400,548 100,548 34,500 C38,470 54,440 80,420 Z';
      const PLM = [[-46, .80], [46, .80], [-31, .93], [31, .93], [-15, 1.03], [15, 1.03], [0, 1.08]];
      const PF = 'M-9,0 C-24,-60 -40,-130 -26,-186 C-22,-206 -8,-222 14,-232 C10,-222 12,-216 20,-212 C34,-196 36,-170 30,-140 C24,-96 16,-50 9,0 Z';
      const plume = (c, w, k, inner) => PLM.map(([a, z]) => `<g transform="translate(250 176) rotate(${a}) scale(${a < 0 ? -z : z} ${z})">${p(PF, c, w / z, k)}${inner || ''}</g>`).join('');
      const TAS = 'M424,190 C462,220 470,262 462,300 L484,384 H424 L440,300 C444,262 436,230 414,210 Z';
      const sil = (c, w) => [CAP, VISOR, TAS].map(d => p(d, c, w, c)).join('') + plume(c, w, c);
      const braid = d => ln(d, K, 17) + ln(d, Y, 10) + ln(d, YL, 3.5);
      const cord = d => ln(d, K, 21) + ln(d, W, 13) + ln(d, S2, 13, ' stroke-dasharray="3 12" style="stroke-linecap:butt"');
      return `<path id="budn" d="M84,405 C170,434 330,434 416,405" fill="none"/><path id="budc" d="M66,491 C160,523 340,523 434,491" fill="none"/>` + box(14, -84, 484, 632)
        + sil(K, 40) + sil(W, 27) + sil(K, 12)
        // plume
        + plume(W, 8, K, p('M9,0 C16,-50 24,-96 30,-140 C36,-170 34,-196 20,-212 C22,-150 14,-70 2,0 Z', S) + ln('M0,-20 C-8,-80 -10,-140 2,-196', S2, 5) + ln('M-3,-70 L-20,-104 M-6,-104 L-24,-140 M-5,-140 L-20,-174 M-1,-66 L14,-96 M-3,-100 L17,-134 M-3,-136 L20,-168', S2, 4))
        // cap
        + p(CAP, G, 10, K) + clip('budk', CAP, p('M50,130 H150 L130,460 H50 Z', GL) + p('M52,130 H92 L100,460 H60 Z', GH, 0, 'none', ' opacity=".6"') + p('M360,130 H460 V460 H350 Z', GD)
            + braid('M100,262 L250,330 L400,262') + braid('M106,296 L250,362 L394,296')
            // the lace round the top
            + p('M50,158 C120,122 380,122 450,158 V206 C380,168 120,168 50,206 Z', Y, 7, K) + p('M50,158 C120,122 380,122 450,158 V172 C380,136 120,136 50,172 Z', YL) + range(17, i => { const x = 66 + i * 23, y = 192 - 33 * Math.sin(Math.PI * (x - 50) / 400); return p(`M${x - 9},${n1(y - 1)} l9,-11 l9,11 l-9,11 Z`, G, 3, K); }))
        + p(CAP, 'none', 7, K)
        // cords and tassel
        + cord('M74,214 C140,268 200,276 250,246 C300,276 360,268 426,206') + cord('M424,206 C458,232 458,270 452,306') + p('M438,304 H468 L484,384 H422 Z', Y, 7, K) + ln('M440,320 L434,378 M453,320 V378 M466,320 L472,378', YD, 5) + p('M434,294 H472 V316 H434 Z', YL, 6, K)
        // the rose
        + dot(250, 196, 50, Y, 9, K) + range(20, i => p(`M250,196 L${P(at(250, 196, 47, i * 18 - 4))} L${P(at(250, 196, 47, i * 18 + 5))} Z`, YL)) + dot(250, 196, 36, G, 6, K) + dot(250, 196, 25, W) + dot(250, 196, 13, R) + ln('M222,180 C228,170 238,165 248,164', GH, 5)
        // band and name
        + p('M80,342 C170,376 330,376 420,342 L408,438 C340,464 160,464 92,438 Z', W, 8, K) + ln('M87,353 C170,386 330,386 413,353', Y, 6)
        + onPath('budn', 55, G, FN, 'HUSZÁROK', 306, ' font-weight="800"')
        // peak
        + p(VISOR, BK, 9, K) + clip('budv', VISOR, p('M60,440 C160,474 340,474 440,440 L446,454 C340,488 160,488 54,454 Z', BH) + ln('M36,494 C110,540 390,540 464,494', Y, 9)) + p(VISOR, 'none', 6, K) + onPath('budc', 34, YL, FN, 'BUDAPEST', 236, ' font-weight="800"'); } };

  // ---------- 2002 All-Star Game: the radio ----------
  out['allstar_2002.png'] = { colors: ['#8A4B22', '#F6B73C', '#FFF3D6'],
    about: 'Knoxville hosts the 2002 All-Star Game, and the logo is a wooden table radio of the 1930s, the kind called a cathedral for its pointed arch, with a star sawn into the front of the loudspeaker and the year on the dial. From 1936 the city\'s station WNOX put on the Mid-Day Merry-Go-Round, a country music show played at noon, six days a week, before an audience on Gay Street, with Lowell Blanchard as host. Roy Acuff, Kitty Wells, Chet Atkins and Don Gibson were all on it on their way up, and so was Mother Maybelle Carter with her daughters. It ran until 1961.',
    svg: () => { const B = '#8A4B22', BL = '#B56C34', BH = '#DB9A58', BD = '#5A2C12', BX = '#38190A', K = '#1C0C05', A = '#F6B73C', AL = '#FFE08A', AD = '#C27C15', C = '#FFF3D6', CL = '#8E2F22', CLL = '#B74A35', CLD = '#5F1912', W = '#FFFFFF', FN = 'Rockwell, DejaVu Serif, serif';
      const arch = (x0, x1, base, top) => { const m = (x0 + x1) / 2, h = base - top, u = m - x0; return `M${x0},${base} V${n1(top + h * .62)} C${x0},${n1(top + h * .3)} ${n1(x0 + u * .5)},${n1(top + h * .1)} ${m},${top} C${n1(x1 - u * .5)},${n1(top + h * .1)} ${x1},${n1(top + h * .3)} ${x1},${n1(top + h * .62)} V${base} Z`; };
      const OUTER = arch(58, 442, 440, -20), IN = arch(88, 412, 440, 18), GR = arch(112, 388, 262, 48);
      const BASE = 'M28,412 H472 V436 L492,452 V524 C492,534 486,538 478,538 H22 C14,538 8,534 8,524 V452 L28,436 Z';
      const DIAL = 'M170,384 C172,330 204,298 250,298 C296,298 328,330 330,384 Z';
      const sil = (c, w) => [OUTER, BASE].map(d => p(d, c, w, c)).join('');
      const SY = 176;
      const fret = (w, c) => ln(range(5, i => { const a = -90 + i * 72; return `M${P(at(250, SY, 60, a))} L${P(at(250, SY, 200, a))} `; }) + range(5, i => { const q = -54 + i * 72; return `M${P(at(250, SY, 72, q - 36))} Q${P(at(250, SY, 100, q - 12))} ${P(at(250, SY, 124, q))} Q${P(at(250, SY, 100, q + 12))} ${P(at(250, SY, 72, q + 36))} M${P(at(250, SY, 124, q))} L${P(at(250, SY, 210, q))} `; }), c, w);
      return box(-6, -34, 512, 586)
        + sil(K, 40) + sil(W, 27) + sil(K, 12)
        // case
        + p(OUTER, BL, 10, K) + clip('knxo', OUTER, p('M250,-30 H460 V450 H250 Z', B) + ln('M70,430 V266 C70,120 150,40 250,-2', BH, 7) + ln('M430,430 V266 C430,120 350,40 250,-2', BD, 7))
        + p(IN, B, 8, K) + clip('knxi', IN, range(15, i => ln(`M${92 + i * 23},440 C${86 + i * 23},${380 - i % 3 * 20} ${104 + i * 22},${330 + i % 4 * 12} ${94 + i * 23},260 C${88 + i * 23},180 ${100 + i * 22},90 ${96 + i * 23},10`, i % 3 ? BL : BD, i % 2 ? 4 : 6)))
        // speaker: cloth behind a sawn fret
        + p(GR, CL, 9, K) + clip('knxg', GR, range(26, i => ln(`M${100 + i * 12},40 V270`, i % 2 ? CLL : CLD, 4)) + range(20, i => ln(`M100,${46 + i * 12} H400`, CLD, 3, ' opacity=".7"')) + dot(250, SY, 104, A, 0, 'none', ' opacity=".28"')
            + fret(27, K) + fret(16, BL) + fret(4, BH)) + p(GR, 'none', 11, K)
        + p(star(250, SY, 78, .46), K, 14, K) + facets(250, SY, 76, .46, AL, AD) + p(star(250, SY, 76, .46), 'none', 5, K)
        // dial and knobs
        + p('M156,392 C156,322 196,284 250,284 C304,284 344,322 344,392 Z', AD, 10, K) + p(DIAL, AL, 6, K) + clip('knxd', DIAL, dot(250, 392, 64, C) + range(13, i => ln(`M${P(at(250, 388, 73, -172 + i * 13.7))} L${P(at(250, 388, i % 3 ? 80 : 85, -172 + i * 13.7))}`, BX, i % 3 ? 3.5 : 6)))
        + text(250, 376, 40, BX, FN, '2002', fit(104) + ' font-weight="800"')
        + both(dot(122, 352, 25, BX, 8, K) + range(12, i => ln(`M${P(at(122, 352, 18, i * 30))} L${P(at(122, 352, 23, i * 30))}`, BL, 4)) + dot(122, 352, 14, BL, 4, K)) + ln('M114,348 C116,342 122,340 127,342 M370,348 C372,342 378,340 383,342', BH, 4)
        // plinth with the name
        + p(BASE, B, 10, K) + clip('knxb', BASE, p('M0,412 H500 V428 H0 Z', BH) + p('M0,428 H500 V452 H0 Z', BD) + p('M0,524 H500 V540 H0 Z', BD)) + p(BASE, 'none', 6, K)
        + p('M24,448 H476 V527 H24 Z', BX, 6, K)
        + text(250, 496, 54, K, FN, 'ALL-STAR GAME', fit(424) + halo(K, 10) + ' font-weight="800"') + text(250, 493, 54, A, FN, 'ALL-STAR GAME', fit(424) + ' font-weight="800"') + `<clipPath id="knxu"><path d="M0,440 H500 V474 H0 Z"/></clipPath><g clip-path="url(#knxu)">${text(250, 493, 54, AL, FN, 'ALL-STAR GAME', fit(424) + ' font-weight="800"')}</g>`
        + text(250, 520, 22, C, FN, 'KNOXVILLE, TENNESSEE', fit(334) + ' word-spacing="9"' + ' font-weight="800"'); } };

  // Accents and Cyrillic as numeric references, so a page with no declared encoding cannot garble them.
  for (const l of Object.values(out)) { const draw = l.svg; l.svg = () => draw().replace(/[^\x00-\x7f]/g, c => `&#${c.codePointAt(0)};`); }
  return out;
};
