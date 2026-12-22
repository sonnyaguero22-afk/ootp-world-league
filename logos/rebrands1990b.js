// 1990: Bogotá, Delhi, Medellín, Stockholm and Savannah redrawn: a split fruit, a peacock's train, an axe behind
// its club's name, a king's head on a crest and the mouth of a gun. Each has an outline of its own; `data-edge` marks what the
// renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const at = (x, y, a, s, inner) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${s})">${inner}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
  const fit = w => ` textLength="${w}" lengthAdjust="spacingAndGlyphs"`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const polar = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)];
  const mirror = s => `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const both = s => s + mirror(s);
  const path = (id, d) => `<path id="${id}" d="${d}" fill="none"/>`;
  const on = (id, size, fill, fam, t, len, extra = '') => `<text font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}><textPath href="#${id}" startOffset="50%" textLength="${len}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text>`;

  // ---------- Bogotá: the pomegranate, split open ----------
  out['bogota_libertadores_1990.png'] = { colors: ['#E3A81E', '#22305E'],
    about: 'A pomegranate, granada in Spanish, stood for New Granada, the colony that Bogotá governed for Spain. The arms the king granted in 1548 have nine golden ones on their blue border, and Colombia kept the fruit when it drew its own arms in 1834, after the liberators had won. Here it is ripe and has split its skin, in the gold and blue of the border. The badge came in a terrible time. In August 1989 the presidential candidate Luis Carlos Galán was shot at a rally in Soacha, at the edge of the city; in November a bomb destroyed an airliner that had just left Bogotá, and in December another at the headquarters of the DAS, the security service, killed 63 people. The Medellín cartel is held responsible for all three. Two more candidates, Bernardo Jaramillo and Carlos Pizarro, were murdered in March and April 1990. That December the country elected an assembly to reform the constitution.',
    svg: () => { const G = '#E3A81E', GD = '#B0780F', GDD = '#74480A', GL = '#F8CF57', GH = '#FFEFAE', N = '#22305E', ND = '#141D3F', NL = '#4A5FA6', K = '#0B1128', W = '#FFFFFF', C = '#FFF1CF', R = '#B5162B', RD = '#74091B', RH = '#FFB3AE', FN = "'Bernard MT Condensed', Impact, serif", cx = 250;
      const FRUIT = 'M250,72 C308,66 398,112 400,206 C402,298 330,356 250,356 C170,356 98,298 100,206 C102,112 192,66 250,72 Z';
      const CAL = 'M206,92 C214,66 206,42 180,22 C202,22 216,28 224,38 C224,22 234,6 250,-8 C266,6 276,22 276,38 C284,28 298,22 320,22 C294,42 286,66 294,92 Z';
      const OPEN = 'M252,84 L268,116 L262,128 C310,140 352,166 366,204 L354,218 L358,238 C338,290 298,322 256,338 L250,324 L236,336 C196,316 158,284 142,240 L152,226 L138,206 C152,164 190,138 238,126 L232,112 Z';
      const CRES = 'M14,214 C6,188 12,160 34,132 C66,156 82,184 82,214 A168,160 0 0 0 418,214 C418,184 434,156 466,132 C488,160 494,188 486,214 A236,272 0 0 1 14,214 Z';
      const all = (c, w) => p(FRUIT, c, w, c) + p(CAL, c, w, c) + p(CRES, c, w, c);
      // the seeds, packed like a honeycomb
      const aril = (x, y, k) => at(x, y, (x - cx) * .16, 1, p('M0,-19 C10,-17 17,-7 16,4 C15,14 8,19 0,19 C-8,19 -15,14 -16,4 C-17,-7 -10,-17 0,-19 Z', k ? R : '#CB2438', 4.5, RD) + p('M-2,-13 C-11,-8 -13,2 -9,10 C-8,0 -5,-6 -2,-13 Z', RH) + p('M10,-4 C12,6 7,13 0,14 C6,8 8,2 10,-4 Z', k ? RD : R));
      const seeds = range(8, r => range(9, i => aril(cx - 136 + i * 33 + (r % 2 ? 16.5 : 0), 98 + r * 32, (i + r * 2) % 3)));
      const SKIN = 'M250,60 C246,130 240,170 250,208 C200,216 160,250 120,300 M250,208 C300,214 340,250 384,296';
      return box(-8, -26, 516, 532) + all(K, 40) + all(W, 26) + p(CRES, N, 9, K)
        + clip('bg90c', CRES, p('M34,132 C66,156 82,184 82,214 A168,160 0 0 0 418,214 C418,184 434,156 466,132 L472,150 C446,170 434,190 432,216 A182,172 0 0 1 68,216 C66,190 54,170 28,150 Z', ND) + ln('M27,160 C20,182 22,200 26,214 A224,260 0 0 0 150,440 M350,440 A224,260 0 0 0 474,214 C478,200 480,182 473,160', NL, 5))
        + p(CAL, G, 10, K) + clip('bg90k', CAL, p('M250,-10 C262,10 266,40 262,92 H300 V20 Z', GD) + p('M184,24 C206,32 216,60 214,92 H226 C226,60 216,34 184,24 Z', GH) + p('M248,-2 C236,14 232,40 236,90 H246 Z', GL)) + ln('M224,40 C228,56 230,70 228,84 M276,40 C272,56 270,70 272,84', K, 5)
        + p(FRUIT, G, 11, K) + clip('bg90f', FRUIT, p('M330,60 C392,140 380,270 270,370 H420 V60 Z', GD) + p('M380,120 C400,220 350,320 280,362 H420 V120 Z', GDD) + p('M112,216 C108,150 150,100 214,86 C164,112 134,154 130,214 C128,250 138,282 154,304 C126,280 114,250 112,216 Z', GH)
          + [[124, 262], [152, 312], [186, 332], [344, 112], [372, 150], [318, 332], [384, 238], [170, 118], [136, 170], [356, 290]].map(([x, y]) => dot(x, y, 4, GDD)).join(''))
        // the split
        + p(OPEN, C, 20, K) + p(OPEN, C, 9, GL) + clip('bg90o', OPEN, p('M100,60 H400 V360 H100 Z', RD) + seeds + ln(SKIN, '#8A5A2A', 17) + ln(SKIN, C, 10)
          + ln('M262,128 C310,140 352,166 366,204 M238,126 C190,138 152,164 138,206', RD, 14, ' opacity=".45"'))
        // the name, under the fruit
        + path('bg90a', 'M35,214 A215,216 0 0 0 465,214') + on('bg90a', 57, W, FN, 'LIBERTADORES', 506, halo(K, 10))
        + path('bg90d', 'M110,434 A215,150 0 0 0 390,434') + on('bg90d', 30, GL, FN, 'BOGOT&#193;', 112); } };

  // ---------- Delhi: a peacock for a throne ----------
  out['delhi_rajas_1990.png'] = { colors: ['#5B2A86', '#E8A33D', '#FFFFFF'],
    about: 'For about a hundred years the most famous seat in Delhi was the Peacock Throne, made for the Mughal emperor Shah Jahan, covered in gold and jewels, and kept in the Red Fort. In 1739 the Persian king Nadir Shah took the city and carried the throne away, and it was later broken up. The 1990 mark puts the bird back where the king would sit. Its train is spread like a throne\'s back, in the purple and marigold of the club, with a jewel in every eye. The peacock has been India\'s national bird since 1963. The Hindi word is Raja, king.',
    svg: () => { const P = '#5B2A86', PD = '#3A1560', PL = '#8A55BC', PH = '#C9A6E8', O = '#E8A33D', OL = '#FFCB6B', OH = '#FFEDBE', K = '#1B0832', W = '#FFFFFF', cx = 250, cy = 330, HI = "'Nirmala UI', sans-serif", RAJA = '&#2352;&#2366;&#2332;&#2366;';
      // the train is taller than it is wide
      const len = (a, r) => r * (1 - .25 * Math.sin(a * Math.PI / 180) ** 2);
      const blade = (r, w) => `M-7,0 L${-w * .62},${-r + w * 1.5} C${-w * 1.25},${-r + w * .7} ${-w * .75},${-r} 0,${-r - 8} C${w * .75},${-r} ${w * 1.25},${-r + w * .7} ${w * .62},${-r + w * 1.5} L7,0 Z`;
      const feather = (a, r, w, k) => at(cx, cy, a, 1, p(blade(r, w), k ? P : PL, 6, K)
        + range(5, i => ln(`M0,${-r + w * 1.9 + i * 13} L${-w * .5 + i},${-r + w * 1.45 + i * 13} M0,${-r + w * 1.9 + i * 13} L${w * .5 - i},${-r + w * 1.45 + i * 13}`, k ? PL : PH, 3)) + ln(`M0,${-r + w} V-20`, OL, 3.5)
        + p(`M0,${-r + 1} C${w * .72},${-r + w * .3} ${w * .72},${-r + w * 1.15} 0,${-r + w * 1.6} C${-w * .72},${-r + w * 1.15} ${-w * .72},${-r + w * .3} 0,${-r + 1} Z`, O, 4, K) + p(`M${-w * .08},${-r + 6} C${-w * .56},${-r + w * .36} ${-w * .52},${-r + w * .95} ${-w * .08},${-r + w * 1.4} Z`, OL)
        + dot(0, -r + w * .82, n1(w * .37), W, 3.5, K) + dot(0, -r + w * .86, n1(w * .22), PD) + dot(-w * .07, -r + w * .76, n1(w * .07), PH));
      const tier = (n, a0, r, w, k) => range(n, i => feather(-a0 + i * 2 * a0 / (n - 1), len(-a0 + i * 2 * a0 / (n - 1), r), w, (i + k) % 2));
      const TIP = (n, a0, r, w) => range(n, i => at(cx, cy, -a0 + i * 2 * a0 / (n - 1), 1, `<path d="${blade(len(-a0 + i * 2 * a0 / (n - 1), r), w)}"/>`));
      const BASE = 'M92,348 C130,330 370,330 408,348 C436,350 446,372 436,392 C444,416 430,438 408,440 C392,456 330,476 250,478 C170,476 108,456 92,440 C70,438 56,416 64,392 C54,372 64,350 92,348 Z';
      const FAN = 'M66,390 A215,221 0 1 1 434,390 Z';
      const all = (c, w) => `<g fill="${c}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round">${TIP(13, 97, 326, 35)}<path d="${BASE}"/><path d="${FAN}"/></g>`;
      const BODY = 'M250,372 C206,372 184,342 190,304 C196,270 222,254 226,222 C228,202 222,190 214,178 C200,158 206,126 236,118 C264,111 286,128 286,154 C286,180 276,196 278,222 C282,254 306,272 310,304 C316,342 294,372 250,372 Z';
      const crest = [-34, -17, 0, 17, 34].map((a, i) => at(248, 124, a + 2, .7, ln('M0,0 V-46', K, 9) + ln('M0,0 V-46', OL, 3.5) + p('M0,-72 C9,-62 9,-52 0,-44 C-9,-52 -9,-62 0,-72 Z', i % 2 ? OL : O, 4, K))).join('');
      return box(-16, -24, 532, 524) + all(K, 38) + all(W, 24)
        + p(FAN, K, 8, K) + tier(13, 97, 326, 35, 0) + tier(12, 90, 250, 32, 1) + tier(8, 80, 178, 27, 0) + '<g transform="translate(250 372) scale(1.05) translate(-250 -372)">'
        + crest + p(BODY, PL, 10, K) + clip('dl90b', BODY, p('M262,110 C268,190 250,220 262,262 C276,300 262,350 240,380 H330 V110 Z', P) + p('M232,124 C212,132 208,158 222,176 C236,198 238,222 232,244 C222,268 204,284 200,312 C214,286 238,270 244,240 C250,206 238,186 232,170 C226,152 226,136 232,124 Z', PH)
          + range(5, r => range(5, i => ln(`M${204 + i * 20 + (r % 2 ? 10 : 0)},${288 + r * 17} q10,13 20,0`, i < 2 ? PD : PH, 3.5))))
        + ln(BODY, K, 5) + p('M219,146 L180,164 C192,172 210,172 222,164 Z', O, 6, K) + ln('M190,164 L220,157', K, 3) + p('M214,140 C222,128 244,128 254,142 C246,162 226,164 214,140 Z', W, 4, K) + dot(234, 144, 7.5, K) + dot(231, 141, 2.4, W)
        // the collar
        + p('M224,216 C240,228 262,228 279,216 L282,234 C264,248 238,248 220,236 Z', O, 5, K) + dot(250, 236, 8, W, 4, K) + dot(231, 230, 3.5, OH) + dot(269, 230, 3.5, OH) + '</g>'
        // the seat, with the name
        + p(BASE, P, 10, K) + clip('dl90s', BASE, p('M60,440 C160,466 340,466 440,440 V490 H60 Z', PD) + ln('M80,360 C140,342 360,342 420,360', PL, 6)) + ln('M96,362 C140,346 360,346 404,362 C424,366 430,380 420,392 C430,410 420,424 402,426 C380,442 320,460 250,461 C180,460 120,442 98,426 C80,424 70,410 80,392 C70,380 76,366 96,362 Z', O, 4)
        + text(250, 429, 84, K, HI, RAJA, ' font-weight="bold"' + halo(K, 12)) + text(250, 429, 84, OL, HI, RAJA, ' font-weight="bold"')
        + both(at(112, 394, 0, 1, p('M0,-20 L11,0 L0,20 L-11,0 Z', O, 4, K) + p('M0,-14 L-7,0 L0,14 Z', OH))); } };

  // ---------- Medellín: the settler's axe ----------
  out['medellin_paisas_1990.png'] = { colors: ['#006633', '#FFD100'],
    about: 'An axe, the tool the Paisas cleared their mountains with, stands behind their name. The words of Antioquia\'s anthem, from a poem of 1868 by Epifanio Mejía, call it an inheritance from the elders, and the settler in Horizontes, the painting that Francisco Antonio Cano made in 1913 for a hundred years of Antioquia\'s independence, holds one while he looks at the land ahead. The green and the yellow stay, and the flowers of the first badge are gone. In 1990 Medellín was at war. Pablo Escobar\'s cartel was fighting the state and paying for the murder of policemen, and car bombs went off in the streets. It was not yet the worst: in 1991 the city counted 6,349 murders.',
    svg: () => { const G = '#006633', GD = '#00411F', GL = '#2C9A5C', GH = '#8AD3A0', Y = '#FFD100', YD = '#D99A00', YL = '#FFEB85', K = '#04200F', W = '#FFFFFF', S = '#DCE6E4', SD = '#8FA3A0', WD = '#9A5A24', WDD = '#6A3812', WL = '#D08C46', WH = '#F0BE7C', FN = "'Gill Sans Ultra Bold', Impact, sans-serif";
      const HAFT = 'M74,20 C92,10 118,10 134,20 C130,90 128,160 134,230 C140,300 142,350 156,402 C160,424 150,436 128,438 L74,438 C56,436 50,420 58,402 C70,350 74,300 74,230 C76,160 76,90 74,20 Z';
      const HEAD = 'M28,62 C50,56 150,58 182,58 C260,56 326,40 392,8 C446,66 456,196 408,272 C352,222 270,184 182,176 C150,176 50,178 28,172 C22,140 22,94 28,62 Z';
      const EDGE = 'M392,8 C446,66 456,196 408,272 C396,262 380,250 362,239 C392,176 390,86 350,28 C364,22 378,15 392,8 Z';
      const HOLLOW = 'M196,82 C256,80 306,66 344,48 C374,100 376,168 354,218 C304,190 250,168 196,156 C186,132 186,106 196,82 Z';
      const PLATE = 'M72,420 H428 L446,443 L428,466 H72 L54,443 Z';
      const word = (c, x = '', dy = 0) => text(250, 402 + dy, 140, c, FN, 'PAISAS', fit(452) + x);
      // the axe leans, so that the handle comes out under the middle of the name
      const lean = q => `<g transform="translate(124 212) rotate(-22) translate(-104 -118)">${q}</g>`;
      const all = (c, w) => lean(p(HAFT, c, w, c) + p(HEAD, c, w, c)) + p(PLATE, c, w, c) + word(c, halo(c, w + 4)) + p('M60,330 H440 V440 H60 Z', c);
      return box(-10, -20, 520, 552) + all(K, 36) + all(W, 23)
        + lean(p(HAFT, WD, 10, K) + clip('md90h', HAFT, p('M112,0 C108,150 112,280 134,450 H170 V0 Z', WDD) + p('M82,14 C86,150 84,280 72,440 H86 C98,300 98,150 96,14 Z', WL) + p('M84,190 C84,280 80,340 72,400 C84,350 92,280 91,190 Z', WH) + ln('M106,180 C106,260 108,320 116,430 M120,190 C122,280 128,340 142,410 M100,300 C98,350 98,390 100,436', K, 3))
        // the head
        + p(HEAD, G, 11, K) + clip('md90x', HEAD, p('M20,120 C120,124 250,130 440,280 L380,300 L20,190 Z', GD) + p('M20,66 C120,62 240,66 350,24 L356,34 C250,78 120,74 20,78 Z', GH) + p(HOLLOW, GD, 5, K) + p('M202,146 C256,158 304,178 350,204 C362,172 364,140 358,112 C310,130 256,136 194,134 Z', GL) + p('M202,90 C256,88 306,74 340,58 L344,66 C306,84 256,96 201,98 Z', '#022A14')
          + ln('M66,58 V178 M146,56 V178', K, 5) + p('M71,66 H140 V84 H71 Z', GL)
          + p(EDGE, S, 6, K) + p('M400,30 C440,90 444,190 408,258 L398,250 C424,190 422,100 388,24 Z', W) + p('M352,34 C392,96 392,176 366,238 L372,240 C400,180 402,96 362,30 Z', SD)) + ln(HEAD, K, 6)
        + dot(106, 118, 13, YD, 5, K) + dot(103, 115, 5, YL))
        + p('M50,312 H450 V422 H50 Z', K) + word(K, halo(K, 19), 6) + word(K, halo(K, 19)) + word(Y) + '<clipPath id="md90w"><rect x="0" y="250" width="500" height="98"/></clipPath><g clip-path="url(#md90w)">' + word(YL) + '</g>'
        + p(PLATE, G, 9, K) + p('M76,426 H424 L429,433 H71 Z', GL) + p('M67,453 H433 L426,461 H74 Z', GD) + text(250, 456, 34, W, "'Gill Sans MT', sans-serif", 'MEDELL&#205;N', ' font-weight="bold"' + fit(272)); } };

  // ---------- Stockholm: Saint Erik's head on a club crest ----------
  out['stockholm_crowns_1990.png'] = { colors: ['#006AA7', '#FECC00', '#FFFFFF'],
    about: 'The three crowns are Sweden\'s, but the head on Stockholm\'s own arms wears one too. It is Saint Erik, King Erik IX in the twelfth century, the patron saint of the city and of the country. The oldest known print of a city seal with him on it is from 1376. For 1990 the club cast him in gold on the city\'s blue, crown and curls and all, and put him on a football club\'s crest over blue and yellow stripes. The drawing is the club\'s own, not the city\'s.',
    svg: () => { const B = '#006AA7', BD = '#005688', BDD = '#004371', BL = '#3F9FD6', Y = '#FECC00', YD = '#D9990A', YDD = '#8F5B00', YL = '#FFE36B', YH = '#FFF6C4', K = '#031B33', W = '#FFFFFF', FN = "'Tw Cen MT', 'Gill Sans MT', sans-serif";
      const SH = 'M56,112 C120,120 180,112 250,92 C320,112 380,120 444,112 C452,190 452,270 436,336 C416,410 340,462 250,500 C160,462 84,410 64,336 C48,270 48,190 56,112 Z';
      const IN = 'M74,130 C132,136 188,130 250,112 C312,130 368,136 426,130 C432,200 432,268 418,330 C400,394 332,442 250,478 C168,442 100,394 82,330 C68,268 68,200 74,130 Z';
      const CROWN = 'M142,132 L124,48 C146,56 160,66 172,82 C180,60 184,44 184,28 C196,34 204,42 208,54 C222,40 236,22 250,0 C264,22 278,40 292,54 C296,42 304,34 316,28 C316,44 320,60 328,82 C340,66 354,56 376,48 L358,132 C324,120 290,116 250,116 C210,116 176,120 142,132 Z';
      const BAND = 'M142,130 C176,118 210,114 250,114 C290,114 324,118 358,130 L352,164 C320,152 286,148 250,148 C214,148 180,152 148,164 Z';
      const HAIR = 'M152,156 C128,190 120,222 128,252 C104,262 96,292 114,310 C130,326 156,322 164,304 C172,322 186,330 200,330 L300,330 C314,330 328,322 336,304 C344,322 370,326 386,310 C404,292 396,262 372,252 C380,222 372,190 348,156 Z';
      const FACE = 'M180,150 C176,190 176,224 184,250 C194,284 220,306 250,308 C280,306 306,284 316,250 C324,224 324,190 320,150 Z';
      const BEARD = 'M182,236 C192,248 206,252 220,248 C230,238 242,236 250,242 C258,236 270,238 280,248 C294,252 308,248 318,236 C322,284 300,318 282,338 C272,332 262,326 250,322 C238,326 228,332 218,338 C200,318 178,284 182,236 Z';
      const SCROLL = 'M34,348 C110,322 180,316 250,316 C320,316 390,322 466,348 L456,408 C390,384 320,378 250,378 C180,378 110,384 44,408 Z';
      const all = (c, w) => p(SH, c, w, c) + p(CROWN, c, w, c) + p(SCROLL, c, w, c);
      const lock = 'M160,166 C142,192 136,222 144,248 M172,170 C158,196 154,226 160,256 M132,262 C116,268 112,288 122,298 C134,308 150,302 150,288 C150,278 138,276 136,286 M166,262 C174,280 178,300 192,320';
      return box(8, -26, 484, 550) + all(K, 34) + all(W, 22) + p(SH, Y, 9, K) + p(IN, B, 6, K)
        + clip('st90', IN, range(24, i => { const a = polar(250, 220, 330, i * 15), b = polar(250, 220, 330, i * 15 + 7.5); return p(`M250,220 L${a.map(n1)} L${b.map(n1)} Z`, BD); }) + ln('M80,136 C134,142 190,136 250,118', BL, 6)
          + p('M60,350 H440 V500 H60 Z', B) + range(5, i => p(`M${76 + i * 80},340 h28 v170 h-28 Z`, Y) + p(`M${96 + i * 80},340 h8 v170 h-8 Z`, YD) + p(`M${104 + i * 80},340 h10 v170 h-10 Z`, BDD)))
        // hair, face and beard, one casting
        + p(HAIR, YD, 10, K) + clip('st90h', HAIR, both(p('M150,160 C128,196 126,226 136,252 L150,254 C142,222 150,194 166,168 Z', YL) + p('M116,268 C106,286 112,304 126,308 C116,296 118,280 130,268 Z', YL)) + p('M330,170 C350,200 350,240 334,300 L392,320 V170 Z', YDD, 0, 'none', ' opacity=".45"')) + both(ln(lock, K, 5))
        + p(FACE, Y, 7, K) + clip('st90f', FACE, p('M276,150 C282,220 280,270 262,310 H330 V150 Z', YD, 0, 'none', ' opacity=".6"') + p('M184,150 H316 V168 C290,158 210,158 184,168 Z', YDD) + p('M184,196 C188,224 196,238 210,242 C204,226 200,210 202,196 Z', YL))
        + p(BEARD, YD, 7, K) + clip('st90b', BEARD, p('M182,236 C192,252 208,256 222,252 C206,270 206,300 220,330 C196,310 182,280 182,236 Z', YL) + p('M318,236 C322,284 300,318 282,340 L262,326 C290,300 300,270 296,250 Z', YDD, 0, 'none', ' opacity=".6"')) + both(ln('M200,262 C200,286 208,308 218,322 M222,268 C218,288 224,306 232,318', K, 4.5))
        // brows, eyes, nose, mouth
        + both(p('M194,190 C204,178 224,178 238,190 L236,197 C222,189 208,189 197,197 Z', K) + p('M200,208 C208,197 226,197 234,208 C226,218 208,218 200,208 Z', YH, 4.5, K) + dot(218, 207, 6, K))
        + p('M242,192 C242,214 236,226 232,234 C238,244 262,244 268,234 C264,226 258,214 258,192 Z', Y) + p('M246,192 V232 L238,234 C242,222 246,210 246,192 Z', YH) + ln('M258,194 C258,214 264,226 268,234 C262,244 238,244 232,234', K, 4.5) + p('M232,258 C242,252 258,252 268,258 C260,268 240,268 232,258 Z', YDD, 4, K)
        // the crown
        + p(CROWN, Y, 10, K) + clip('st90c', CROWN, p('M250,-4 L292,60 L316,24 L328,84 L380,44 L362,136 H258 Z', YD, 0, 'none', ' opacity=".75"') + p('M130,54 L150,124 H162 L150,78 Z M190,36 C194,60 190,86 190,118 H202 C200,80 206,60 190,36 Z M250,6 C238,30 222,48 214,58 C226,60 234,80 234,114 H246 Z', YH)) + ln('M172,82 C176,96 178,108 178,122 M208,54 C214,74 216,96 214,116 M292,54 C286,74 284,96 286,116 M328,82 C324,96 322,108 322,122', K, 4.5)
        + p(BAND, Y, 8, K) + ln('M152,137 C184,125 216,121 250,121', YH, 4) + p('M250,120 L264,131 L250,142 L236,131 Z', B, 4, K) + both(p('M192,125 L204,134 L194,146 L182,137 Z', B, 4, K)) + p('M250,123 L242,130 L250,132 Z', W)
        // the name
        + p(SCROLL, W, 9, K) + p('M42,392 C110,370 180,364 250,364 C320,364 390,370 458,392 L456,403 C390,379 320,373 250,373 C180,373 110,379 44,403 Z', '#BFD6E4')
        + path('st90p', 'M46,393 C112,370 182,363.5 250,363.5 C318,363.5 388,370 454,393') + on('st90p', 53, B, FN, 'STOCKHOLM', 366, ' font-weight="bold"' + halo(B, 2)); } };

  // ---------- Savannah: down the barrel ----------
  out['savannah_privateers_1990.png'] = { colors: ['#5A1F1B', '#8CC7C4', '#FFFFFF'],
    about: 'This is what a merchant captain saw when he had left it too late to turn: the mouth of a ship\'s gun, run out on its carriage. The bronze has gone the pale blue-green that old bronze goes, close to the club\'s haint blue, and the name is cut in the beam between the wheels. Savannah knows old guns. A pair of bronze ones stands on Bay Street east of City Hall, one British and one French, given to the Chatham Artillery by George Washington after his visit in May 1791 and known as the Washington Guns. The captain with the moss beard has gone below.',
    svg: () => { const M = '#5A1F1B', MD = '#35100D', ML = '#8C3A31', MH = '#C06B58', T = '#8CC7C4', TD = '#4F8F8E', TDD = '#255455', TL = '#BFE6E2', TH = '#F0FFFC', K = '#1A0807', W = '#FFFFFF', FN = "'Copperplate Gothic Bold', 'Rockwell', serif", cx = 250, cy = 176;
      const CHEEK = 'M112,150 H176 V398 H70 V286 H88 V224 H112 Z', BEAM = 'M52,322 H448 L460,336 V398 L448,412 H52 L40,398 V336 Z';
      const WH = 'M18,350 C18,340 24,334 34,334 H76 C86,334 92,340 92,350 V470 C92,480 86,486 76,486 H34 C24,486 18,480 18,470 Z';
      const PLATE = 'M126,424 H374 L386,440 V462 L374,478 H126 L114,462 V440 Z';
      const TRUN = 'M62,176 H438 V226 H62 Z';
      const all = (c, w) => dot(cx, cy, 158 + w / 2, c) + both(p(CHEEK, c, w, c) + p(WH, c, w, c)) + p(BEAM, c, w, c) + p(PLATE, c, w, c) + p(TRUN, c, w, c) + p('M90,300 H410 V470 H90 Z', c);
      const ring = (r, f, w = 7) => dot(cx, cy, r, f, w, K);
      const arc = (r, a, b, c, w) => { const s = polar(cx, cy, r, a), e = polar(cx, cy, r, b); return ln(`M${s.map(n1)} A${r},${r} 0 0 1 ${e.map(n1)}`, c, w); };
      const petal = i => at(cx, cy, i * 22.5, 1, p('M-15,-92 C-24,-108 -16,-122 0,-131 C16,-122 24,-108 15,-92 Z', i > 3 && i < 11 ? TD : T, 5, K) + p('M-9,-95 C-15,-108 -10,-118 -2,-124 V-95 Z', i > 3 && i < 11 ? T : TH));
      return box(-6, 0, 512, 506) + all(K, 34) + all(W, 22)
        // the carriage
        + both(p(TRUN, T, 8, K) + p('M66,182 H110 V192 H66 Z', TH) + p('M66,212 H110 V222 H66 Z', TDD) + p(CHEEK, M, 9, K) + clip('sv90k', CHEEK, p('M112,150 H176 V162 H112 Z M88,224 H112 V236 H88 Z M70,286 H88 V298 H70 Z', MH) + ln('M128,170 C124,230 130,280 126,320 M146,170 C150,220 142,270 148,320 M98,240 C96,270 100,290 98,320 M82,300 V330', MD, 4)) + p('M94,168 H190 V186 H94 Z', TDD, 6, K) + dot(104, 177, 4.5, TL) + dot(134, 268, 11, TD, 5, K) + dot(131, 265, 4, TH))
        // the gun, from the base ring forward to the lip
        + ring(158, TD, 10) + arc(150, 190, 290, TL, 7) + arc(150, 10, 110, TDD, 8) + ring(140, T) + range(16, petal) + ring(91, T, 7) + arc(83, 180, 300, TH, 8) + arc(83, 0, 120, TD, 9) + ring(71, TDD, 7) + dot(cx, cy, 67, '#0C0303') + dot(cx + 3, cy + 3, 57, TDD) + dot(cx + 1, cy + 1, 56, '#160605') + dot(cx - 2, cy - 1, 44, '#080101') + arc(62, 30, 100, TD, 5)
        // the beam, the wheels and the plate
        + p(BEAM, M, 10, K) + clip('sv90m', BEAM, p('M40,322 H460 V332 H40 Z', MH) + p('M40,396 H460 V414 H40 Z', MD) + ln('M60,346 C160,338 200,352 300,344 S420,350 450,342 M60,388 C140,394 240,382 320,390 S430,384 450,388', MD, 3.5))
        + both(p(WH, ML, 10, K) + clip('sv90w', WH, p('M18,330 H36 V490 H18 Z', MH) + p('M74,330 H94 V490 H74 Z', MD) + ln('M46,340 V480 M60,340 V480', M, 5) + p('M14,356 H96 V376 H14 Z M14,444 H96 V464 H14 Z', TDD, 5, K) + ln('M20,362 H60 M20,450 H60', T, 4)))
        + text(250, 383, 54, K, FN, 'PRIVATEERS', fit(288) + halo(K, 11)) + text(250, 383, 54, W, FN, 'PRIVATEERS', fit(288) + halo(W, 1.5))
        + p(PLATE, T, 9, K) + p('M130,431 H370 L376,439 H124 Z', TH) + p('M122,464 H378 L370,472 H130 Z', TD) + text(250, 464, 34, M, FN, 'SAVANNAH', fit(208) + halo(M, 1.5)) + dot(130, 451, 5, M) + dot(370, 451, 5, M); } };

  return out;
};
