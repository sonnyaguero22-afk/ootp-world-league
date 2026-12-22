// 1986: Barranquilla, Lisbon and Nagoya redrawn, and the All-Star Game in Seattle. Each has an outline of its own;
// `data-edge` marks what the renderer trims to.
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
  // A closed outline from its right half: a start point on the axis, then cubic segments down to the axis again
  const sym = H => { const f = m => ([x, y]) => `${m ? 500 - x : x},${y}`; let d = 'M' + f(0)(H[0]); for (const s of H.slice(1)) d += ' C' + s.map(f(0)).join(' '); for (let i = H.length - 1; i >= 1; i--) d += ' C' + [H[i][1], H[i][0], i > 1 ? H[i - 1][2] : H[0]].map(f(1)).join(' '); return d + ' Z'; };

  // ---------- Barranquilla: the caiman from above, coming out from under its own name ----------
  out['barranquilla_caimanes_1986.png'] = { colors: ['#008253', '#FFFFFF', '#F2B632'],
    about: 'The caiman of the Magdalena as you would see it from a bridge, and would rather not: from straight above, coming out from under the club\'s name with its claws spread and its teeth showing over the lip. It is in the streets at Carnival too. The Danza del Caimán comes from Ciénaga, along the coast. Fishermen with harpoons hunt a caiman in it, and it is one of the traditional dances of Barranquilla\'s Carnival.',
    svg: () => { const G = '#008253', GD = '#00492F', GM = '#1FA36B', GL = '#7BD3A0', K = '#06231A', W = '#FFFFFF', S = '#E3E9DC', Y = '#F2B632', YL = '#FFE08A', YD = '#B9770F', FN = 'Showcard Gothic, Impact, sans-serif';
      const HEAD = sym([[250, 120], [[320, 118], [392, 140], [396, 196]], [[398, 236], [366, 262], [350, 296]], [[340, 318], [350, 336], [342, 360]], [[334, 380], [326, 388], [328, 410]], [[330, 428], [344, 440], [340, 468]], [[334, 506], [296, 528], [250, 528]]]);
      const TEETH = [[372, 262, -30, 1], [354, 292, -26, 1.15], [348, 322, -8, .9], [345, 350, -10, 1.15], [333, 382, -20, 1], [331, 410, 0, .9], [341, 438, -22, 1.35], [343, 466, 4, 1.05], [328, 496, 26, 1.1], [300, 516, 48, 1], [270, 526, 70, .9]];
      const TOOTH = 'M-10,-13 C6,-12 18,-6 27,6 C14,10 2,12 -10,13 Z';
      const tooth = ([x, y, a, s]) => at(x, y, a, s, p(TOOTH, W, 6 / s, K) + p('M-8,3 C4,5 14,6 24,6 C12,10 2,12 -8,12 Z', S));
      // foreleg, right side: out from the shoulder, down to five claws
      const LEG = 'M372,132 C420,140 470,172 480,232 C484,262 472,286 452,300 C430,308 408,300 404,280 C404,262 416,252 418,238 C416,214 396,196 366,190 Z';
      const TOES = [[410, 286, 118], [424, 298, 104], [442, 302, 90], [460, 296, 74], [472, 282, 58]], CLAW = 'M24,-9 C40,-8 50,-2 58,8 C46,10 34,10 24,9 Z', FING = 'M-14,-11 C6,-13 22,-14 32,-7 C36,-2 36,4 32,8 C22,13 6,12 -14,11 Z';
      const toe = (c, w, claw) => TOES.map(([x, y, a]) => at(x, y, a, 1, p(CLAW, claw || c, w, claw ? K : c) + p(FING, c, w, claw ? K : c) + (claw ? ln('M-4,-5 C8,-7 18,-7 25,-4', GL, 4) : ''))).join('');
      const BAND = 'M-26,92 C60,-2 160,-40 250,-40 C340,-40 440,-2 526,92 L494,196 C420,126 340,100 250,100 C160,100 80,126 6,196 Z';
      const sil = (c, w) => p(HEAD, c, w, c) + both(p(LEG, c, w, c) + toe(c, w) + TEETH.map(([x, y, a, s]) => at(x, y, a, s, p(TOOTH, c, w / s, c))).join('')) + p(BAND, c, w, c);
      // horny plates down the back of the skull and the snout
      const plate = (x, y, w, h, c = G, hi = GL, lo = GD) => p(`M${x - w},${y - h * .5} L${x},${y - h} L${x + w},${y - h * .5} L${x + w * .8},${y + h * .6} L${x},${y + h} L${x - w * .8},${y + h * .6} Z`, c, 5, K) + p(`M${x - w * .7},${y - h * .4} L${x},${y - h * .75} V${y + h * .6} Z`, hi) + p(`M${x + w * .7},${y - h * .35} L${x + w * .55},${y + h * .45} L${x},${y + h * .75} V${y} Z`, lo);
      const EYE = 'M284,226 C292,200 322,190 346,204 C356,216 352,238 336,250 C316,258 292,248 284,226 Z';
      const legIn = clip('bar86l', LEG, p('M404,280 C404,262 416,252 418,238 C416,214 396,196 366,190 V240 L390,310 H440 C420,300 420,280 436,262 C450,236 436,196 390,172 L366,190 Z', GD) + p('M372,132 C420,140 470,172 480,232 C484,256 478,276 464,290 C470,240 440,176 372,160 Z', GM)
        + [[408, 164], [430, 182], [446, 206], [454, 232], [452, 260]].map(([x, y]) => p(`M${x},${y - 11} L${x + 9},${y} L${x},${y + 11} L${x - 9},${y} Z`, GL, 3, K)).join(''));
      return box(-48, -62, 596, 640) + sil(K, 42) + sil(W, 28) + sil(K, 12)
        + both(p(LEG, G, 9, K) + legIn + toe(G, 6, Y)) + both(TEETH.map(tooth).join(''))
        + p(HEAD, G, 10, K) + clip('bar86h', HEAD, p('M100,100 H250 V540 H100 Z', GM) + p('M250,100 H400 V540 H250 Z', G)
          + both(p('M392,150 C402,236 372,262 352,300 C342,322 352,336 344,362 C334,384 328,392 330,412 C332,430 346,440 340,470 C334,506 296,530 250,530 V508 C290,506 312,492 316,466 C318,446 306,436 304,414 C304,392 314,380 318,360 C322,338 312,322 322,298 C336,264 364,244 366,196 Z', GD))
          + both([[374, 178], [380, 206], [368, 232], [352, 262], [338, 288]].map(([x, y]) => dot(x, y, 8, G, 4, K)).join('')))
        + p(HEAD, 'none', 8, K)
        // the snout: plates down the middle, ridges to the side
        + [[250, 286, 27, 22], [250, 326, 25, 20], [250, 363, 23, 18], [250, 397, 21, 16]].map(a => plate(...a, GM)).join('')
        + both([[298, 292, 15, 15], [300, 324, 14, 15], [299, 356, 13, 14], [292, 388, 12, 13], [290, 416, 11, 11]].map(a => plate(...a)).join(''))
        // nose
        + p('M190,474 C184,452 200,434 222,436 C234,428 266,428 278,436 C300,434 316,452 310,474 C302,494 276,498 250,492 C224,498 198,494 190,474 Z', GM, 7, K) + p('M198,462 C202,446 214,442 226,444 C238,438 262,438 274,444 C286,442 296,448 300,458 C280,450 264,456 250,456 C234,456 216,450 198,462 Z', GL)
        + both(p('M270,482 C270,466 284,456 302,462 C296,466 292,476 284,484 C278,488 272,486 270,482 Z', K))
        // skull table, and the bony ridge between the eyes
        + p('M190,120 H310 L300,214 C284,226 270,230 250,230 C230,230 216,226 200,214 Z', G, 7, K) + both(p('M250,120 H306 L298,206 C284,218 268,222 250,222 Z', GD)) + [[250, 150, 20, 18], [250, 192, 19, 18], [216, 170, 13, 15], [284, 170, 13, 15], [222, 204, 10, 9], [278, 204, 10, 9]].map(a => plate(...a, GM)).join('')
        + p('M200,250 C220,234 236,248 250,248 C264,248 280,234 300,250 C286,268 270,266 250,264 C230,266 214,268 200,250 Z', GL, 6, K)
        // eyes
        + both(p(EYE, GM, 8, K) + p('M296,230 C304,212 324,206 340,216 C342,232 330,244 316,244 C306,242 298,238 296,230 Z', Y, 5, K) + p('M300,228 C306,216 322,210 336,217 C324,216 310,220 300,228 Z', YL) + p('M317,208 C326,218 326,234 317,246 C311,234 311,220 317,208 Z', K) + p('M276,230 C290,216 316,196 350,194 L354,206 C324,206 302,220 284,240 Z', K, 3, K) + p('M296,214 C310,204 330,198 344,199 C328,203 312,209 300,217 Z', GL))
        // the name
        + p(BAND, GD, 10, K) + clip('bar86b', BAND, p('M-40,120 C60,8 160,-26 250,-26 C340,-26 440,8 540,120 V-60 H-40 Z', G) + ln('M-20,112 C66,18 160,-22 250,-22 C340,-22 434,18 520,112', Y, 6) + ln('M0,182 C78,112 160,84 250,84 C340,84 422,112 500,182', Y, 6)) + p(BAND, 'none', 8, K)
        + path('bar86t', 'M-4,162 C78,84 164,62 250,62 C336,62 422,84 504,162')
        + on('bar86t', 96, K, FN, 'CAIMANES', 460, halo(K, 18)) + `<g transform="translate(0 6)">${on('bar86t', 96, YD, FN, 'CAIMANES', 460)}</g>` + on('bar86t', 96, W, FN, 'CAIMANES', 460); } };

  // ---------- Lisbon: the ship of the city's arms, its sail full, a raven at each end of the yard ----------
  out['lisbon_caravels_1986.png'] = { colors: ['#00613A', '#D21034', '#F2C230'],
    about: 'The ship and the two ravens are on Lisbon\'s own arms. In 1173, the story goes, King Afonso Henriques had the body of Saint Vincent brought by ship to the city from the cape that bears his name, and the ravens that had guarded it came along. Ravens were kept at Lisbon\'s cathedral for centuries, into the 1970s. In 1986 the club made its crest out of that ship: the full sail is the shield, green with the red cross of the Order of Christ, over a red hull with the city\'s own name. On January 1, 1986, Portugal joined the European Community. It had signed the treaty on June 12, 1985, in the cloister of the Jerónimos Monastery at Belém, the riverside quarter the great voyages sailed from.',
    svg: () => { const G = '#00613A', GD = '#003D25', GM = '#0F7F4E', GL = '#58B388', R = '#D21034', RD = '#8C0A22', RL = '#F0566E', K = '#0C1712', W = '#FFFFFF', Y = '#F2C230', YL = '#FFE792', YD = '#B27A12', FN = 'Felix Titling, Castellar, DejaVu Serif, serif', B = '#1B2220', BM = '#38463F', BL = '#7E948A';
      const SAIL = 'M56,100 C160,122 340,122 444,100 C418,180 428,264 486,340 C410,326 330,326 250,326 C170,326 90,326 14,340 C72,264 82,180 56,100 Z';
      const HULL = 'M30,322 C60,352 100,376 150,384 C210,392 290,392 350,384 C400,376 440,352 470,322 C478,390 456,446 406,476 H94 C44,446 22,390 30,322 Z';
      const SEA = 'M64,470 C90,452 116,452 140,466 C164,480 190,480 214,466 C238,452 262,452 286,466 C310,480 336,480 360,466 C384,452 410,452 436,470 C410,520 330,556 250,580 C170,556 90,520 64,470 Z';
      const YARD = 'M44,86 C160,104 340,104 456,86 C466,88 466,106 456,110 C340,128 160,128 44,110 C34,106 34,88 44,86 Z';
      const TOP = 'M204,44 H296 L284,98 H216 Z', MAST = 'M240,-76 H260 V60 H240 Z', PEN = 'M258,-74 C278,-86 298,-62 328,-74 C318,-64 318,-54 328,-42 C298,-32 278,-54 258,-42 Z', MASTB = 'M234,280 H266 V430 H234 Z', ROPE = 'M18,336 L52,372', low = s => at(0, 26, 0, 1, s);
      // a raven, facing right, its feet at 0,0
      const RB = 'M96,-86 C82,-98 64,-104 48,-106 C28,-120 -4,-112 -10,-86 C-14,-70 -26,-62 -38,-46 C-52,-26 -64,2 -82,34 C-66,36 -50,32 -38,24 L-34,36 C-18,24 -8,10 4,-2 C30,-6 44,-28 42,-54 C44,-62 48,-68 54,-72 C68,-74 84,-78 96,-86 Z', FEET = 'M-4,-8 V10 M14,-10 V10 M-14,12 H28';
      const raven = ln(FEET, K, 11) + p(RB, B, 8, K) + clip('lis86r', RB, p('M-90,40 C-60,-20 -40,-50 -10,-74 C10,-60 14,-30 -8,-6 C-28,14 -50,34 -60,44 Z', BM) + p('M42,-54 C44,-28 30,-6 4,-2 C-2,4 -10,14 -20,24 L-34,40 C-12,20 26,-10 24,-60 Z', '#0B100E')
          + ln('M-14,-58 C2,-46 2,-32 -6,-22 M-28,-42 C-12,-34 -12,-20 -20,-8 M-42,-22 C-28,-16 -28,-4 -36,6 M-56,4 C-44,6 -44,16 -50,24', BL, 5) + p('M2,-100 C16,-112 36,-108 46,-100 C32,-102 14,-98 6,-86 Z', BL))
        + p('M96,-86 C82,-98 64,-104 48,-106 C52,-98 52,-92 48,-86 C64,-84 82,-84 96,-86 Z', BM, 5, K) + ln('M50,-88 C66,-85 82,-85 94,-86', K, 4) + dot(32, -92, 6.5, Y, 3, K) + dot(33, -92, 2.4, K)
        + ln('M20,-66 L26,-56 M32,-68 L35,-58 M12,-58 L18,-48', BM, 5);
      const birds = s => both(at(98, 74, 0, .98, s));
      const sil = (c, w) => [SAIL, YARD, TOP, MAST, PEN, MASTB].map(d => p(d, c, w, c)).join('') + low(p(HULL, c, w, c) + p(SEA, c, w, c)) + both(ln(ROPE, c, w + 6)) + birds(p(RB, c, w, c) + ln(FEET, c, w));
      // the cross of the Order of Christ, red with a thin white cross inside
      const ARM = 'M-24,-18 L-50,-104 H50 L24,-18 Z';
      const cross = (c, w) => [0, 90, 180, 270].map(t => at(250, 216, t, .84, p(ARM, c, w / .84, c))).join('');
      const wave = y => ln(`M40,${y} C70,${y - 14} 96,${y - 14} 120,${y} S176,${y + 14} 206,${y} S262,${y - 14} 292,${y} S348,${y + 14} 378,${y} S434,${y - 14} 464,${y}`, W, 13);
      return box(-22, -100, 544, 734) + sil(K, 40) + sil(W, 27) + p('M30,335 H470 V390 L250,420 L30,390 Z', W) + sil(K, 12)
        + p(MAST, YD, 7, K) + ln('M246,-66 V40', Y, 5) + p(MASTB, YD, 7, K) + ln('M243,290 V420', Y, 6) + both(ln(ROPE, K, 12) + ln(ROPE, Y, 4)) + p(PEN, R, 7, K) + p('M263,-68 C280,-76 298,-58 316,-64 C313,-60 312,-56 312,-53 C298,-50 280,-66 263,-58 Z', RL)
        + low(p(SEA, G, 9, K) + clip('lis86w', SEA, wave(492) + wave(520) + wave(548) + p('M250,440 H480 V600 H250 Z', K, 0, 'none', ' opacity=".14"')) + p(SEA, 'none', 8, K))
        + p(SAIL, G, 9, K) + clip('lis86s', SAIL, p('M40,90 H140 C160,190 150,260 96,350 H0 Z', GM) + p('M460,90 H362 C342,190 352,260 404,350 H500 Z', GD) + p('M72,112 C96,190 86,262 44,318 L62,312 C104,256 112,190 90,116 Z', GL)
          + ln('M160,118 C170,180 164,250 142,320 M340,118 C330,180 336,250 358,320', GD, 4, ' opacity=".7"') + p('M40,96 C160,122 340,122 460,96 V124 C340,146 160,146 40,124 Z', GD, 0, 'none', ' opacity=".55"') + p('M0,322 C90,308 170,308 250,308 C330,308 410,308 500,322 V350 H0 Z', GD, 0, 'none', ' opacity=".6"'))
        + p(SAIL, 'none', 8, K)
        + cross(K, 24) + cross(W, 12) + cross(R, 0) + at(250, 216, 0, .84, p('M-26,-26 H26 V26 H-26 Z', R)
        + [0, 90, 180, 270].map(t => at(0, 0, t, 1, p('M8,-26 L30,-104 H50 L24,-18 Z', RD, 0, 'none', ' opacity=".6"'))).join('') + p('M-8,-80 H8 V-8 H80 V8 H8 V80 H-8 V8 H-80 V-8 H-8 Z', W))
        // the yard, lashed, and the top above it
        + p(YARD, Y, 8, K) + p('M46,102 C160,120 340,120 454,102 C456,108 452,108 448,109 C340,124 160,124 52,109 Z', YD) + ln('M52,92 C160,108 340,108 440,93', YL, 4) + [120, 160, 200, 300, 340, 380].map(x => ln(`M${x},${n1(97 + 7 * (1 - ((x - 250) / 200) ** 2))} l-3,20`, K, 6)).join('')
        + p(TOP, Y, 8, K) + p('M216,52 H238 L240,90 H222 Z', YL) + p('M268,52 H288 L278,90 H264 Z', YD) + p('M196,34 H304 V52 H196 Z', Y, 7, K) + ln('M204,41 H290', YL, 4)
        + birds(raven)
        // the hull
        + low(p(HULL, R, 9, K) + clip('lis86h', HULL, p('M20,300 C60,372 160,400 250,400 C340,400 440,372 480,300 V346 C440,404 340,420 250,420 C160,420 60,404 20,346 Z', Y) + ln('M26,338 C70,396 160,412 250,412 C340,412 430,396 474,338', YD, 9) + ln('M22,352 C66,410 160,426 250,426 C340,426 434,410 478,352', K, 7) + p('M60,456 H440 V480 H60 Z', RD) + p('M480,340 C480,410 450,450 400,480 H480 Z', RD) + ln('M44,392 C50,420 64,440 84,456', RL, 7))
        + p(HULL, 'none', 8, K)
        + path('lis86t', 'M46,450 C160,482 340,482 454,450') + on('lis86t', 58, K, FN, 'LISBOA', 270, ' font-weight="bold"' + halo(K, 15)) + on('lis86t', 58, W, FN, 'LISBOA', 270, ' font-weight="bold"' + halo(W, 2))); } };

  // ---------- Nagoya: the pair of golden shachi, chasing each other round like the two halves of a family crest ----------
  out['nagoya_shachi_1986.png'] = { colors: ['#1F6F5C', '#D9A520', '#FFFFFF'],
    about: 'There are always two. The golden shachi on the roof of Nagoya Castle are a pair, the male on the north end of the ridge and the female on the south, and although he is the heavier, she has more scales. The club had drawn them on their roof and then sent one out alone. In 1986 it put them together, chasing each other in a circle the way two commas do in the tomoe of old Japanese family crests, and wrote its name between them in a script made for a shirt front. The kanji are the city\'s name, 名古屋.',
    svg: () => { const G = '#1F6F5C', GD = '#0E4438', GM = '#2F8F78', K = '#0A241D', W = '#FFFFFF', Y = '#D9A520', YL = '#FFE27A', YM = '#F0C23C', YD = '#9A6A0C', FN = 'Brush Script MT, Script MT Bold, cursive';
      const RR = 178, A0 = 186, A1 = 299;
      const half = t => 14 + 40 * Math.sin(Math.min(1, t / .8) * Math.PI / 2) ** 1.2;
      const pt = (t, u) => polar(250, 250, RR + u * half(t), A0 + (A1 - A0) * t);
      const line = u => Array.from({ length: 41 }, (_, i) => pt(i / 40, u).map(n1).join(','));
      const BODY = 'M' + line(1).concat(line(-1).reverse()).join(' L') + ' Z';
      const [tx, ty] = pt(.02, 0), TAIL = 'M14,20 C-6,14 -24,24 -48,18 C-42,8 -42,2 -46,-6 C-62,-8 -74,-18 -86,-36 C-68,-34 -58,-38 -50,-46 C-60,-62 -62,-80 -54,-102 C-42,-86 -32,-80 -20,-80 C-20,-94 -12,-108 4,-118 C4,-98 10,-86 14,-70 C20,-50 20,-34 14,-14 Z';
      const tail = s => at(tx, ty, A0 + 94, 1, s);
      // back fin: spines along the outside
      const spine = (c, w, hi) => range(7, i => { const t = .16 + i * .115, a = pt(t, .84), b = pt(t + .1, .84), q = pt(t - .02, 1 + 30 / half(t)); return p(`M${a.map(n1)} L${q.map(n1)} L${b.map(n1)} Z`, c, w, hi ? K : c) + (hi ? ln(`M${pt(t + .045, .95).map(n1)} L${pt(t + .005, 1 + 16 / half(t)).map(n1)}`, YL, 4) : ''); });
      const [hx, hy] = pt(1, 0), head = s => at(hx, hy, A1 + 90, .98, s);
      // the tiger's head in profile, facing right, the outside of the circle up
      const FACE = 'M-34,-58 C-14,-78 10,-80 26,-70 C40,-62 50,-50 60,-44 C76,-44 92,-40 100,-28 C106,-16 102,-4 94,2 C80,2 66,2 54,10 L34,22 C44,34 60,38 78,32 C88,36 88,48 78,56 C58,70 30,70 8,60 L-34,54 Z';
      const MOUTH = 'M96,0 C80,2 66,2 54,10 L26,22 L38,36 C52,44 66,42 80,34 Z';
      const PECT = 'M-30,22 C-46,34 -56,56 -84,66 C-78,72 -72,76 -66,78 C-74,84 -78,90 -82,98 C-60,98 -44,92 -34,86 C-32,94 -32,98 -34,106 C-10,94 4,70 2,42 Z';
      const HORN = 'M-14,-64 C-22,-84 -40,-96 -66,-98 C-54,-88 -50,-78 -50,-66 C-62,-70 -72,-68 -84,-60 C-64,-54 -52,-44 -44,-30 Z', WHISK = 'M88,-34 C104,-52 100,-74 84,-78';
      const fsil = (c, w) => p(BODY, c, w, c) + tail(p(TAIL, c, w, c)) + spine(c, w) + head([FACE, MOUTH, HORN, PECT].map(d => p(d, c, w, c)).join('') + ln(WHISK, c, w + 7));
      const pair = s => s + `<g transform="rotate(180 250 250)">${s}</g>`;
      const rows = 13, SC = range(rows, k => { const t = (rows - 1 - k) / (rows - 1) * .98 + .02, r = half(t) * .44, us = k % 2 ? [-.8, -.27, .27, .8] : [-1, -.52, 0, .52, 1]; return us.map(u => at(...pt(t, u), A0 + (A1 - A0) * t - 90, 1, p(`M-22,${n1(-r * .72)} C0,${n1(-r * .78)} 16,${n1(-r * .5)} 17,0 C16,${n1(r * .5)} 0,${n1(r * .78)} -22,${n1(r * .72)} Z`, u > .4 ? YM : u < -.4 ? YD : Y, 4, K) + (u > -.4 ? ln(`M2,${n1(-r * .42)} C9,${n1(-r * .24)} 10,0 8,${n1(r * .2)}`, YL, 4) : ''))).join(''); });
      const fish = spine(YM, 6, true) + tail(p(TAIL, Y, 8, K) + p('M8,12 C-6,4 -20,14 -38,12 C-34,6 -34,0 -40,-10 C-52,-14 -62,-20 -70,-28 C-56,-26 -46,-32 -38,-42 C-48,-58 -52,-72 -50,-86 C-40,-74 -30,-70 -14,-70 C-14,-82 -8,-94 -1,-102 C-2,-80 6,-60 6,-40 Z', YM) + ln('M4,0 C-10,-4 -24,2 -38,8 M2,-10 C-20,-14 -44,-20 -66,-28 M4,-22 C-14,-38 -34,-58 -48,-84 M8,-34 C2,-56 -4,-76 -2,-98', YD, 5))
        + p(BODY, Y, 8, K) + clip('nag86b', BODY, SC) + p(BODY, 'none', 7, K)
        + head(p(PECT, YM, 7, K) + ln('M-20,40 C-34,56 -46,66 -66,72 M-14,50 C-26,68 -44,82 -66,92 M-6,54 C-10,74 -18,86 -26,94', YD, 5)
          + p(HORN, YM, 7, K) + ln('M-26,-60 C-32,-74 -40,-82 -50,-88 M-36,-48 C-46,-56 -56,-60 -68,-60', YD, 5)
          + p(MOUTH, '#5C1210', 6, K) + p('M34,34 C46,24 60,26 72,34 C62,42 46,44 34,34 Z', '#E8776A')
          + p(FACE, Y, 8, K) + clip('nag86f', FACE, p('M-40,-90 H40 L64,-44 C84,-44 98,-36 108,-22 L60,-20 C30,-24 10,-40 -40,-34 Z', YL) + p('M-40,34 C0,42 40,66 90,42 V80 H-40 Z', YD) + ln('M-20,-20 C-8,-12 -4,0 -8,12 M-36,-14 C-24,-4 -20,8 -26,22', YD, 6))
          + p('M88,2 L84,20 L74,3 Z', W, 3.5, K) + p('M66,5 L62,20 L54,10 Z', W, 3, K) + p('M66,37 L72,18 L80,34 Z', W, 3.5, K) + p('M48,38 L52,25 L60,37 Z', W, 3, K)
          + p('M80,-42 C94,-42 104,-32 102,-20 C94,-20 84,-28 80,-42 Z', G, 4, K)
          + p('M14,-34 C28,-46 46,-40 54,-26 C42,-18 24,-18 14,-34 Z', W, 5, K) + dot(38, -30, 7, G, 3, K) + ln('M4,-46 C22,-60 44,-52 60,-32', K, 11) + ln('M-2,-58 C12,-66 26,-62 38,-54', W, 4)
          + ln(WHISK, K, 13) + ln(WHISK, YL, 5));
      const DISC = 'M250,64 A186,186 0 1 1 249.9,64 Z';
      const wave = range(9, r => range(12, i => { const x = 60 + i * 38 + (r % 2) * 19, y = 96 + r * 38; return [17, 9].map(q => `<path d="M${x - q},${y} a${q},${q} 0 0 1 ${q * 2},0" fill="none" stroke="${GM}" stroke-width="3"/>`).join(''); }));
      const word = (c, extra = '') => `<g transform="translate(250 270) rotate(-7)"><text font-family="${FN}" font-size="150" fill="${c}" text-anchor="middle" textLength="300" lengthAdjust="spacingAndGlyphs"${extra}>Shachi</text></g>`;
      const SW = 'M118,318 C190,296 290,280 388,274 C376,284 366,294 360,306 C300,300 220,308 150,328 C140,328 128,324 118,318 Z';
      return box(-44, -44, 588, 588) + p(DISC, K, 40, K) + pair(fsil(K, 40)) + p(DISC, W, 26, W) + pair(fsil(W, 26)) + pair(fsil(K, 10))
        + p(DISC, G, 9, K) + clip('nag86d', DISC, dot(250, 250, 190, GD) + wave)
        + pair(fsil(K, 14)) + pair(fish)
        + word(K, halo(K, 30)) + p(SW, K, 24, K) + word(W, halo(W, 15)) + p(SW, W, 10, W) + word(G) + p(SW, G)
        + text(256, 366, 44, YL, 'Yu Gothic, MS Gothic, sans-serif', '名古屋', ' font-weight="bold"' + fit(138) + halo(K, 12)); } };

  // ---------- Seattle: a walrus head off the Arctic Building ----------
  out['allstar_1986.png'] = { colors: ['#C8713A', '#1F4E8C', '#F6EBD3', '#F2B632'],
    about: 'Seattle hosts the 1986 All-Star Game. The walrus is from the Arctic Building at Third and Cherry, first the home of the Arctic Club. Twenty-seven walrus heads of molded terra cotta look down from its walls, which are cream with blue and orange-brown, the colors used here. The first tusks were terra cotta as well. In 1982 the walruses were given new ones of molded plastic, made from old photographs because there were no originals left to copy. The frame is a round terra cotta medallion of the kind builders set into a wall in those years, edged with egg and dart, and the two stars on it are the North Star.',
    svg: () => { const O = '#C8713A', OD = '#873F1C', OM = '#E0935A', OL = '#F7C596', OK = '#5A260F', B = '#1F4E8C', BD = '#12315E', BL = '#6E9BD0', C1 = '#F6EBD3', CS = '#DCC9A2', CD = '#A98F63', K = '#1B1420', W = '#FFFFFF', Y = '#F2B632', YL = '#FFE08A', YD = '#B9770F', FN = 'Britannic Bold, DejaVu Sans, sans-serif';
      const HEAD = sym([[250, 74], [[306, 74], [336, 104], [344, 150]], [[350, 180], [366, 196], [376, 226]], [[392, 262], [384, 306], [350, 322]], [[320, 334], [286, 330], [250, 318]]]);
      const TUSK = 'M282,300 C318,296 346,304 352,318 C352,384 338,446 304,508 C296,512 292,506 294,498 C300,440 298,380 282,322 Z';
      const NECK = 'M344,140 C388,152 420,190 424,244 C426,290 410,334 374,366 L250,372 V120 Z';
      const CHIN = 'M206,312 H294 C296,350 280,380 250,382 C220,380 204,350 206,312 Z';
      const N = 36, SCAL = `M${polar(250, 250, 236, -95).map(n1)} ` + range(N, i => `A21.5,21.5 0 0 1 ${polar(250, 250, 236, i * 10 - 85).map(n1)} `) + 'Z';
      const WAL = s => `<g transform="translate(41.25 45) scale(.835)">${s}</g>`;
      const sil = (c, w) => p(SCAL, c, w, c) + WAL(both(p(TUSK, c, w / .835, c)));
      const ray = (L, a, f) => [0, 90, 180, 270].map(b => at(0, 0, a + b, 1, f(L))).join('');
      const pole = (x, y) => at(x, y, 0, 1, [[14, 45], [26, 0]].map(([L, a]) => ray(L, a, l => p(`M0,${-l} L5.5,-5.5 L0,0 L-5.5,-5.5 Z`, Y, 8, K))).join('') + [[14, 45], [26, 0]].map(([L, a]) => ray(L, a, l => p(`M0,${-l} L5.5,-5.5 L0,0 Z`, YD) + p(`M0,${-l} L-5.5,-5.5 L0,0 Z`, YL))).join(''));
      const quill = both([[330, 236, 18], [346, 254, 22], [352, 276, 26], [346, 298, 34], [322, 248, 14], [334, 268, 20], [336, 290, 30], [314, 266, 18], [320, 286, 30], [310, 302, 44], [330, 308, 44]].map(([x, y, a]) => { const e = polar(x, y, 26, a + 7), m = polar(x, y, 13, a - 8); return ln(`M${x},${y} Q${m.map(n1)} ${e.map(n1)}`, C1, 4) + dot(x, y, 4.2, OK); }).join(''));
      const tusk = m => { const s = clip('sea86t' + m, TUSK, p('M326,290 H370 V520 H290 C322,440 334,370 326,290 Z', m ? W : CS) + p('M270,290 H296 C314,360 312,440 298,520 H280 Z', m ? CS : W) + p('M270,290 H370 V338 C340,326 310,324 270,336 Z', CD) + ln('M318,350 C318,390 314,420 308,450', CD, 4)) + p(TUSK, 'none', 8, K); return m ? mirror(s) : s; };
      return box(-22, -22, 544, 566) + sil(K, 40) + sil(W, 27) + sil(K, 11)
        // egg and dart round the rim
        + p(SCAL, C1, 8, K) + range(N, i => at(...polar(250, 250, 233, i * 10 - 90), i * 10, 1, `<ellipse cx="0" cy="0" rx="12" ry="15" fill="${OM}" stroke="${K}" stroke-width="4"/>` + ln('M-5,-6 C-6,-9 -3,-11 0,-11', OL, 4)))
        + dot(250, 250, 217, B, 8, K) + `<circle cx="250" cy="250" r="209" fill="none" stroke="${BL}" stroke-width="4"/>` + dot(250, 250, 148, C1, 8, K) + dot(250, 250, 137, BD, 5, K) + clip('sea86n', 'M250,115 A135,135 0 1 1 249.9,115 Z', range(12, i => p(`M250,250 L${polar(250, 250, 150, i * 30 - 6).map(n1)} L${polar(250, 250, 150, i * 30 + 9).map(n1)} Z`, B)))
        + path('sea86a', 'M91,250 A159,159 0 0 1 409,250')
        + on('sea86a', 60, K, FN, 'ALL-STAR GAME', 440, halo(K, 12)) + on('sea86a', 60, C1, FN, 'ALL-STAR GAME', 440)
        + ['M63,318 A199,199 0 0 0 195,441', 'M305,441 A199,199 0 0 0 437,318'].map((d, i) => path('sea86d' + i, d) + on('sea86d' + i, 42, K, FN, i ? '1986' : 'SEATTLE', i ? 94 : 130, halo(K, 10)) + on('sea86d' + i, 42, Y, FN, i ? '1986' : 'SEATTLE', i ? 94 : 130)).join('')
        + pole(68, 256) + pole(432, 256)
        // the walrus
        + WAL(both(p(NECK, OD, 9, K) + ln('M380,190 C396,220 398,260 384,300 M404,206 C414,240 410,290 392,326', OK, 6) + ln('M388,180 C404,206 410,230 409,250', OM, 6))
        + p(CHIN, OD, 8, K) + p('M222,330 C236,344 264,344 278,330 C276,356 266,368 250,369 C234,368 224,356 222,330 Z', O)
        + both(p(TUSK, C1, 9, K)) + tusk(0) + tusk(1)
        + p(HEAD, O, 10, K) + clip('sea86h', HEAD, p('M120,60 H214 C190,120 176,180 150,230 L110,330 Z', OM) + p('M380,60 H296 C318,120 330,170 352,214 L400,330 V60 Z', OD) + p('M186,96 C204,78 226,76 246,80 C216,90 196,116 184,152 C176,132 178,112 186,96 Z', OL)
          + ln('M206,112 C230,100 270,100 294,112 M212,130 C234,119 266,119 288,130 M222,147 C240,138 260,138 278,147', OD, 6))
        + p(HEAD, 'none', 8, K)
        // whisker pads
        + both(p('M250,212 C278,196 330,200 356,226 C378,252 374,298 344,314 C312,328 270,320 250,296 Z', O, 7, K)) + p('M250,214 C222,198 172,202 148,228 C132,248 130,276 140,294 C150,250 190,224 250,228 Z', OM) + p('M252,216 C280,200 320,204 346,224 C318,218 284,220 252,232 Z', OM) + p('M252,292 C272,316 312,324 342,310 C362,298 370,274 364,250 C352,288 312,304 252,276 Z', OD) + p('M248,292 C228,316 188,324 158,310 C150,304 144,296 140,288 C170,304 212,298 248,276 Z', OD, 0, 'none', ' opacity=".7"')
        + quill + ln('M250,222 V300', K, 7)
        // nose and eyes
        + p('M206,214 C206,186 226,172 250,172 C274,172 294,186 294,214 C284,232 266,238 250,238 C234,238 216,232 206,214 Z', OD, 7, K) + p('M218,198 C224,184 238,180 250,180 C262,180 274,184 282,196 C262,190 238,190 218,198 Z', OM) + both(p('M258,210 C264,198 280,198 284,210 C280,222 264,224 258,210 Z', K))
        + both(p('M286,166 C294,148 318,146 332,162 C324,178 300,180 286,166 Z', C1, 6, K) + dot(309, 163, 9.5, K) + dot(306, 159, 3.2, W) + ln('M280,158 C294,136 322,134 338,154', K, 11) + ln('M292,132 C304,124 318,126 328,134', OL, 5) + ln('M292,184 C306,190 322,186 332,178', OK, 5))); } };
  return out;
};
