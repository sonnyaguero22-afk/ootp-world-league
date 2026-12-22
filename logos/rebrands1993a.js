// 1993: Vancouver, Houston, Brisbane and Monterrey redrawn, four different ideas: a Canada goose flying on a maple leaf,
// the lunar module standing on the club's name, a kookaburra in its own mask and a bandit's kerchief, and a black bear
// with the sultan's crescent on its chest. `data-edge` marks what the renderer trims to.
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
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const mirror = s => `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const both = s => s + mirror(s);
  const path = (id, d) => `<path id="${id}" d="${d}" fill="none"/>`;
  const on = (id, size, fill, fam, t, len, extra = '') => `<text font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}><textPath href="#${id}" startOffset="50%" textLength="${len}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text>`;
  const text = (x, y, size, fill, fam, t, len, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle" textLength="${len}" lengthAdjust="spacingAndGlyphs"${extra}>${t}</text>`;
  const ell = (cx, cy, rx, ry) => `M${cx - rx},${cy} A${rx},${ry} 0 1 1 ${cx + rx},${cy} A${rx},${ry} 0 1 1 ${cx - rx},${cy} Z`;

  // ---------- Vancouver: a Canada goose with a maple leaf for a wing ----------
  out['vancouver_canadians_1993.png'] = { colors: ['#D50032', '#FFFFFF'],
    about: 'A Canada goose with a maple leaf for a wing. The bird is everywhere in Vancouver, on the beaches, the seawall and the ball fields. The city says its geese come from birds brought in during the 1960s and 1970s so that people could watch them and hunt them, and by the early 1990s the park board was treating their eggs to slow them down. The orca, on the club\'s main badge since 1871 in every version, gets a rest.',
    svg: () => { const R = '#D50032', RD = '#A80028', RL = '#FF4A67', K = '#14171C', W = '#FFFFFF', G = '#8C939C', GD = '#5B626B', GL = '#C9CFD6', N = '#262C35', NL = '#56616F', FN = "'Tw Cen MT Condensed', sans-serif", XB = ' font-weight="800"';
      const H = [[0, -150], [24, -100], [54, -116], [42, -42], [82, -86], [92, -60], [138, -68], [122, -18], [142, -6], [76, 50], [84, 76], [7, 64], [10, 120]];
      const leafPts = H.concat(H.slice(1).reverse().map(([x, y]) => [-x, y])), LEAF = 'M' + leafPts.map(q => q.join(',')).join(' L') + ' Z', HALF = 'M0,-160 L' + H.map(q => q.join(',')).join(' L') + ' L0,120 Z';
      const L = f => at(182, 176, -20, 1.24, f);
      const BODY = 'M332,226 C384,226 432,262 428,312 C424,366 352,392 270,384 C200,378 150,352 108,342 L34,350 L20,326 L56,318 L30,300 L52,284 C120,282 190,240 332,226 Z';
      const NECK = 'M322,250 C356,226 360,196 350,160 C338,112 360,70 408,64 C430,62 448,72 456,90 L508,94 C504,110 484,118 456,120 L500,140 C486,154 458,154 438,146 C420,150 410,166 414,192 C420,224 440,246 436,286 C404,302 350,290 322,250 Z';
      const all = (c, w) => L(p(LEAF, c, w / 1.24, c)) + p(BODY, c, w, c) + p(NECK, c, w, c) + p('M262,252 L300,190 L346,128 L368,170 L360,252 Z', c, w, c) + `<g>${path('va93x', 'M20,468 Q250,414 480,468')}${on('va93x', 128, c, FN, 'CANADIANS', 452, XB + halo(c, w + 14))}</g>`;
      return box(-34, -30, 568, 526) + all(K, 38) + all(W, 24) + all(K, 9)
        // body in rows of barred feathers
        + p(BODY, G, 9, K) + clip('va93b', BODY, p('M20,330 C140,330 210,366 330,366 C380,366 420,350 440,320 V400 H20 Z', GD) + p('M340,236 C390,240 424,268 420,316 C414,346 380,366 340,372 C360,330 362,280 340,236 Z', W)
          + p('M10,270 H92 C80,300 92,330 120,360 H10 Z', K) + p('M88,278 C76,304 90,334 124,352 L150,356 C122,330 114,300 130,270 Z', W)) + ln(BODY, K, 9)
        // the wing, a maple leaf held to the back by the shoulder feathers
        + L(p(LEAF, R, 7, K) + clip('va93l', LEAF, p(HALF, RD) + p('M0,-160 L-26,-100 L-56,-120 L-48,-70 L-20,-60 L0,-20 Z M-150,-6 L-122,-26 L-60,-2 L-10,46 L-80,20 Z M-140,-72 L-92,-64 L-60,-40 L-84,-40 Z', RL) + p('M20,-96 L54,-116 L48,-80 Z M82,-86 L92,-60 L138,-68 L128,-44 L84,-44 Z', R)
          + ln('M0,100 V-112 M0,56 L-92,-34 M0,56 L92,-34 M0,58 L-66,56 M0,58 L66,56', K, 7) + ln('M0,-20 L-24,-52 M0,-20 L24,-52 M0,-58 L-17,-82 M0,-58 L17,-82 M-44,13 L-90,4 M44,13 L90,4 M-64,-6 L-62,-42 M64,-6 L62,-42 M-34,22 L-34,-6 M34,22 L34,-6', K, 5)) + ln(LEAF, K, 7))
        + [[208, 318, .95, GD, G, 4], [186, 294, 1.1, G, GL, 5], [196, 262, 1.2, G, GL, 5]].map(([x0, y0, k, c, l, n]) => range(n, i => at(x0 + i * 36 * k, y0 - i * 5, -6, k, p('M24,-20 C-4,-24 -30,-8 -34,14 C-14,26 14,20 26,2 Z', c, 6, K) + ln('M-22,9 C-8,14 6,11 15,2', l, 5)))).join('')
        // neck and head
        + p(NECK, N, 9, K) + clip('va93n', NECK, p('M390,150 C396,200 424,240 420,300 H450 V150 Z', K) + ln('M352,132 C350,104 372,80 402,78', NL, 7) + ln('M364,176 C370,204 362,226 350,240', NL, 6)
          + p('M452,84 C444,96 446,110 452,122 L440,132 L444,152 L520,160 V80 Z', '#3B434E') + p('M458,98 H504', 'none', 6, NL)
          + p('M452,117 L492,112 L486,138 L452,128 Z', '#7D0A20') + p('M456,120 L484,128 L474,133 L456,128 Z', RL)
          + p('M394,92 C410,104 418,124 434,140 C424,156 398,158 384,138 C376,122 380,100 394,92 Z', W, 5, K)) + ln(NECK, K, 9) + ln('M456,120 L440,117', K, 7)
        + p('M398,84 C410,72 432,74 440,92 C426,102 408,98 398,84 Z', W, 4, K) + dot(423, 88, 6.5, K) + ln('M392,72 L444,88', K, 10)
        // the name
        + path('va93m', 'M20,468 Q250,414 480,468') + on('va93m', 128, K, FN, 'CANADIANS', 452, XB + halo(K, 23)) + on('va93m', 128, W, FN, 'CANADIANS', 452, XB + halo(W, 10)) + on('va93m', 128, R, FN, 'CANADIANS', 452, XB); } };

  // ---------- Houston: the lunar module ----------
  out['houston_astros_1993.png'] = { colors: ['#002D62', '#EB6E1F', '#FFFFFF'],
    about: 'The most famous call in spaceflight opens with the name of the town: "Houston, Tranquility Base here. The Eagle has landed." The 1993 badge is the machine Neil Armstrong was talking about, the lunar module, with its two three-cornered windows, its foil and its long legs. Houston has one of its own. LTA-8 was sealed in a vacuum chamber there in 1968 with crews inside, to prove the design before it flew, and it hangs today in Space Center Houston, the visitor center that opened in October 1992.',
    svg: () => { const N = '#002D62', ND = '#001A3D', NL = '#2F66AE', O = '#EB6E1F', OD = '#B0460A', OL = '#FF9E55', OLL = '#FFD2A1', K = '#000F26', W = '#FFFFFF', S = '#C3CEDC', SD = '#8494AA', SL = '#EDF2F8', FN = "'Agency FB', sans-serif";
      const HULL = 'M206,42 H294 L338,72 L366,118 L360,176 L322,212 H178 L140,176 L134,118 L162,72 Z';
      const DESC = 'M150,208 H350 L396,232 V292 L364,322 H136 L104,292 V232 Z';
      const POD = 'M138,88 C104,88 86,110 86,138 C86,168 106,188 142,186 Z';
      const LEG = 'M104,226 L132,226 L70,376 L36,376 Z', PAD = 'M2,370 H102 L88,392 H16 Z';
      const TOP = 'M220,20 H280 V44 H220 Z';
      const MOON = 'M-4,398 C70,378 160,370 250,370 C340,370 430,378 504,398 L516,430 L488,486 C410,504 330,510 250,510 C170,510 90,504 12,486 L-16,430 Z';
      const QUAD = p('M52,96 H78 V126 H52 Z', S, 7, K) + p('M58,96 L52,78 H78 L72,96 Z M58,126 L52,144 H78 L72,126 Z', SD, 6, K) + p('M52,104 L34,98 V124 L52,118 Z', SD, 6, K);
      const all = (c, w) => [HULL, DESC, TOP, MOON].map(d => p(d, c, w, c)).join('') + both(p(POD, c, w, c) + p(LEG, c, w, c) + p(PAD, c, w, c) + p('M34,78 H78 V144 H34 Z', c, w, c)) + p('M250,14 V-6 M226,-16 H274', 'none', w + 12, c) + p('M112,232 L52,396 H448 L388,232 Z', c, w, c);
      const foil = [['M104,232 L150,208 L170,250 Z', OL], ['M150,208 H214 L170,250 Z', OLL], ['M104,232 L170,250 L132,280 Z', O], ['M104,232 L132,280 L104,292 Z', OD], ['M104,292 L132,280 L136,322 Z', O], ['M132,280 L170,250 L186,290 Z', OL], ['M132,280 L186,290 L136,322 Z', OD], ['M136,322 L186,290 L206,322 Z', O], ['M170,250 L214,208 V262 Z', O], ['M170,250 L214,262 L186,290 Z', OD], ['M186,290 L214,262 V322 H206 Z', OL],
        ['M286,208 H350 L328,246 Z', OL], ['M286,208 L328,246 L286,268 Z', O], ['M350,208 L396,232 L328,246 Z', O], ['M328,246 L396,232 L372,278 Z', OL], ['M396,232 V292 L372,278 Z', OD], ['M286,268 L328,246 L320,296 Z', OL], ['M328,246 L372,278 L320,296 Z', OD], ['M286,268 L320,296 L292,322 H286 Z', OD], ['M320,296 L372,278 L364,322 Z', O], ['M320,296 L364,322 H292 Z', OD], ['M372,278 L396,292 L364,322 Z', OD]];
      return box(-26, -34, 552, 552) + all(K, 38) + all(W, 24) + all(K, 9)
        // sky seen between the legs
        + p('M112,250 L52,396 H448 L388,250 Z', ND)
        // moon
        + p(MOON, S, 10, K) + clip('ho93m', MOON, p('M-20,380 C120,350 380,350 520,380 V404 C380,376 120,376 -20,404 Z', SL) + p('M-20,470 C100,500 400,500 520,470 V520 H-20 Z', SD)
          + [[250, 384, 32, 6], [118, 402, 26, 6], [398, 400, 22, 5], [22, 440, 24, 9], [484, 446, 22, 8], [176, 500, 22, 5], [330, 498, 26, 5]].map(([x, y, a, b]) => p(ell(x, y, a, b), SD) + ln(`M${x - a},${y + 1} A${a},${b} 0 0 0 ${x + a},${y + 1}`, W, 3.5)).join('')) + ln(MOON, K, 10)
        // legs: main strut, braces, footpads
        + both(ln('M196,318 L66,366', K, 17) + ln('M196,318 L66,366', SD, 7) + ln('M128,300 L74,340', K, 15) + ln('M128,300 L74,340', S, 6) + p(LEG, O, 8, K) + p('M110,232 L48,370 H40 Z', OLL) + p('M84,280 L108,284 L102,300 L77,296 Z M64,328 L88,332 L82,348 L57,344 Z', N) + p(PAD, OL, 8, K) + p('M10,383 H94 L88,392 H16 Z', OD) + ln(PAD, K, 8))
        // engine bell
        + p('M222,322 H278 L294,356 H206 Z', N, 8, K) + p('M228,326 H244 L232,352 H212 Z', NL) + ln('M212,350 H288', SD, 5)
        // descent stage in crinkled foil
        + p(DESC, O, 9, K) + foil.map(([d, c]) => p(d, c, 2.5, K)).join('') + ln(DESC, K, 9)
        // hull
        + both(p(POD, S, 8, K) + p('M92,150 C96,176 114,184 140,182 V160 C120,166 104,162 92,150 Z', SD) + ln('M98,124 C102,108 114,98 130,98', W, 6) + ln('M82,111 H96', K, 9) + QUAD)
        + p(TOP, SD, 8, K) + p('M224,24 H246 V44 H224 Z', SL) + ln('M250,18 V-2', K, 14) + ln('M250,18 V-2', S, 5) + p('M218,-26 C226,-4 274,-4 282,-26 Z', O, 7, K) + ln('M230,-20 H262', OLL, 4)
        + p(HULL, S, 9, K) + clip('ho93h', HULL, p('M206,42 H294 L338,72 H162 Z', SL) + p('M134,118 L162,72 H200 L176,130 L188,212 H178 L140,176 Z', SL) + p('M366,118 L338,72 H300 L324,130 L312,212 H322 L360,176 Z', SD)) + ln('M162,72 H338', K, 6)
        // the two windows, close to eyes
        + both(p('M170,86 L240,100 L222,150 L182,132 Z', N, 8, K) + p('M176,94 L228,104 L190,118 Z', NL) + ln('M184,100 L206,104', W, 5))
        // hatch, porch and ladder
        + p('M214,160 H286 V214 H214 Z', N, 8, K) + p('M222,168 H278 V178 H222 Z', NL) + dot(270, 192, 5, OLL)
        + dot(152, 146, 4.5, K) + dot(348, 146, 4.5, K) + dot(166, 180, 4.5, K) + dot(334, 180, 4.5, K) + ln(HULL, K, 9)
        + p('M200,210 H300 L308,226 H192 Z', SL, 7, K) + ln('M228,228 L224,330 M272,228 L276,330', K, 13) + ln('M228,248 H272 M227,268 H273 M226,288 H274 M226,308 H274', K, 11) + ln('M228,228 L224,330 M272,228 L276,330 M228,248 H272 M227,268 H273 M226,288 H274 M226,308 H274', SL, 4.5)
        // name
        + `<g transform="translate(250 0)">${text(0, 487, 104, K, FN, 'ASTROS', 404, ' font-weight="bold"' + halo(K, 24))}<linearGradient id="ho93g" x1="0" y1="0" x2="0" y2="1"><stop offset=".5" stop-color="${OL}"/><stop offset=".5" stop-color="${O}"/></linearGradient>${text(0, 487, 104, 'url(#ho93g)', FN, 'ASTROS', 404, ' font-weight="bold"' + halo('url(#ho93g)', 4))}</g>`; } };

  // ---------- Brisbane: a kookaburra, masked from birth ----------
  out['brisbane_bandits_1993.png'] = { colors: ['#D8C18D', '#CC202A'],
    about: 'The Bandits have found a recruit who came with the mask on. A laughing kookaburra has a dark brown stripe running through each eye, and it hunts like a bushranger, sitting still on a branch until something worth having comes along underneath and then dropping on it. Lizards and snakes too big to swallow are beaten against the branch first. The bushranger\'s red kerchief, first worn on the club\'s badge in 1871, is round its neck.',
    svg: () => { const T = '#D8C18D', TL = '#F6EBCB', TD = '#A88C55', R = '#CC202A', RD = '#8E0F18', RL = '#F0585C', K = '#1A0F0A', W = '#FFFFFF', B = '#5E3A22', BD = '#3A2113', BL = '#8A5A36', BU = '#5FA9D6', BUL = '#A9DBF2', RU = '#B9602C', FN = "'Wide Latin', serif";
      const HEAD = 'M168,72 C196,40 246,24 292,34 L334,20 L324,44 L372,44 L350,66 L394,80 L364,96 C376,118 380,140 374,164 C368,196 348,222 318,230 L206,222 C170,210 150,186 146,160 L146,112 C148,96 156,84 168,72 Z';
      const UP = 'M172,84 C118,78 62,98 14,140 C8,147 10,155 18,157 L176,170 L200,122 Z', LO = 'M22,161 L176,162 L196,200 C146,226 72,206 22,161 Z';
      const BODY = 'M204,208 C176,240 160,280 166,330 L176,392 H372 C420,352 438,300 424,262 C408,222 372,200 340,196 Z';
      const TAIL = 'M368,330 L478,206 L512,214 L520,246 L420,392 H340 Z';
      const WING = 'M330,226 C388,232 424,268 428,318 C430,352 416,378 396,398 H300 C282,350 284,280 330,226 Z';
      const LOG = 'M-14,384 L6,366 H494 L514,384 V478 L494,496 H6 L-14,478 Z';
      const TIE = 'M352,196 C388,176 414,176 446,160 C452,184 440,204 418,214 L444,240 C412,252 380,240 352,222 Z';
      const KER = 'M176,196 C216,226 304,232 364,186 L374,216 C356,246 320,258 290,262 L232,318 L182,250 C172,234 170,214 176,196 Z';
      const all = (c, w) => [HEAD, UP, LO, BODY, TAIL, WING, LOG, TIE].map(d => p(d, c, w, c)).join('');
      return box(-26, 0, 558, 508) + all(K, 38) + all(W, 24) + all(K, 9)
        // barred tail
        + p(TAIL, RU, 9, K) + clip('br93t', TAIL, range(5, i => ln(`M${464 - i * 28},${190 + i * 32} l70,56`, K, 11)) + ln('M486,206 L522,240', TL, 16) + ln('M500,226 L400,366', BD, 4)) + ln(TAIL, K, 9)
        // breast
        + p(BODY, TL, 9, K) + clip('br93b', BODY, p('M150,330 C200,372 260,372 310,330 V420 H150 Z', T) + p('M260,230 C290,260 290,350 270,400 H400 V220 Z', T) + range(3, r => range(4, i => ln(`M${190 + i * 30 + (r % 2) * 15},${292 + r * 28} q9,11 18,0`, TD, 5)))) + ln(BODY, K, 9)
        // wing
        + p(WING, B, 9, K) + clip('br93w', WING, p('M300,220 H440 V262 C390,240 340,250 296,300 Z', BL) + range(4, r => range(5, i => { const x = 312 + i * 26 + (r % 2) * 13, y = 268 + r * 24 + i * 4; return p(`M${x},${y} q-4,22 8,26 q14,-4 12,-26 Z`, r < 2 ? B : BD, 4, K) + (r < 2 ? p(`M${x + 5},${y + 9} q1,10 5,11 q6,-2 5,-11 Z`, i % 2 ? BU : BUL) : ''); })) + ln('M300,366 C340,380 380,376 424,344', BL, 7)) + ln(WING, K, 9)
        // kerchief
        + p(TIE, R, 8, K) + p('M366,206 C396,206 420,196 444,170 C446,186 438,202 418,212 Z', RD) + ln('M368,212 C388,222 408,232 430,236', RL, 5) + ln(TIE, K, 8)
        // bill
        + p(LO, T, 9, K) + clip('br93l', LO, p('M10,176 C70,204 140,206 200,186 V230 H0 Z', TD)) + ln(LO, K, 9)
        + p(UP, BD, 9, K) + clip('br93u', UP, p('M6,146 C60,104 120,88 176,90 L176,108 C116,104 60,118 16,152 Z', '#9A7B62') + p('M10,148 L190,156 V174 H0 Z', K)) + ln(UP, K, 9) + ln('M112,126 L134,121', K, 6)
        // head
        + p(HEAD, TL, 9, K) + clip('br93h', HEAD, p('M146,190 C200,212 300,214 380,150 V240 H140 Z', T)
          + p('M168,72 C230,50 310,62 366,104 L410,80 L380,10 L180,10 Z', B) + p('M196,58 L262,44 L244,58 L306,52 L286,66 L342,72 L318,82 C280,64 236,54 196,58 Z', BL)
          + p('M140,112 C180,94 250,90 300,104 C340,116 366,138 384,160 L372,196 C344,170 304,160 262,160 C220,160 180,164 140,160 Z', B, 7, K) + p('M150,150 C190,144 280,142 330,162 C350,170 362,180 372,194 C340,172 300,162 262,160 C220,160 180,164 150,160 Z', BD)
          + ln('M320,122 C336,130 346,138 354,148 M296,116 C308,120 314,124 322,130', BL, 5) + ln('M196,184 q8,8 16,0 M228,188 q8,8 16,0 M262,186 q8,8 16,0 M296,182 q8,8 16,-2', TD, 5)) + ln(HEAD, K, 9)
        + dot(222, 128, 22, K) + dot(222, 129, 16.5, '#E9A23B') + dot(220, 130, 9.5, K) + dot(215, 124, 4.5, W) + p('M178,92 L252,112 L250,126 C228,116 204,110 184,110 Z', K, 5, K)
        // kerchief front
        + p(KER, R, 9, K) + clip('br93k', KER, p('M176,196 C216,226 304,232 364,186 L368,204 C310,246 220,242 174,214 Z', RD) + p('M300,240 L232,318 L212,292 C246,280 280,262 300,240 Z', RD) + range(4, r => range(6, i => dot(192 + i * 27 + (r % 2) * 13, 240 + r * 20, 4.6, TL))) + ln('M190,246 C196,262 208,276 218,288', RL, 5)) + ln(KER, K, 9)
        + p('M346,192 C360,186 374,192 376,206 C378,220 366,230 352,226 Z', R, 8, K) + ln('M356,200 L364,214', RL, 5)
        // the timber rail with the name
        + p(LOG, R, 10, K) + clip('br93r', LOG, p('M-20,360 H520 V384 H-20 Z', RL) + p('M-20,480 H520 V500 H-20 Z', RD) + ln('M-6,396 H506 M-6,470 H506', RD, 4)) + ln(LOG, K, 10)
        // toes over the rail
        + [206, 270].map(x => [-19, 0, 19].map(d => p(`M${x + d - 9},364 h18 v22 l-6,16 h-6 l-6,-16 Z`, TD, 5, K) + ln(`M${x + d - 3},370 v12`, T, 4)).join('')).join('')
        + text(250, 464, 74, K, FN, 'BANDITS', 474, halo(K, 14)) + text(250, 464, 74, TL, FN, 'BANDITS', 474); } };

  // ---------- Monterrey: the black bear with the crescent ----------
  out['monterrey_sultanes_1993.png'] = { colors: ['#155918', '#FFC001'],
    about: 'Black bears live in the mountains right above Monterrey, and the ones at Chipinque come down often enough to be seen by hikers and in people\'s gardens. Some black bears are born with a pale patch on the chest. This one\'s is gold and has the shape of the crescent the Sultanes first wore in 1890, which settles whose bear it is.',
    svg: () => { const G = '#155918', GD = '#0B3510', GL = '#3E9A45', GLL = '#8FD08A', Y = '#FFC001', YD = '#C78600', YL = '#FFE480', K = '#06170A', W = '#FFFFFF', F = '#15301B', FD = '#0C2011', FL = '#2F5C39', FLL = '#5E8E66', M = '#C98F4E', MD = '#8E5C2B', ML = '#E9BD83', R = '#C62F36', RD = '#7A1218', FN = "'Matura MT Script Capitals', cursive";
      const q = d => d.replace(/(-?[\d.]+),(-?[\d.]+)/g, (m, x, y) => `${n1(+x > 256 ? 256 + (x - 256) * .82 : +x)},${y}`);
      const EAR = 'M112,122 C92,92 98,44 138,36 C172,30 194,54 192,86 C170,88 152,102 146,126 Z';
      const HEADTOP = q('M124,110 C140,84 164,70 192,64 C214,52 246,50 268,62 C286,74 300,90 324,94 C352,96 384,98 402,106 C420,114 420,136 406,146 C396,156 384,160 372,162 L352,172 L340,236 L366,232 C378,250 368,272 344,276 C318,282 292,282 272,276');
      const BEAR = HEADTOP + ' L298,300 L290,306 L330,328 L322,336 L360,366 L352,374 L388,410 L396,450 H92 C54,440 26,424 0,430 C10,416 14,402 16,390 L-4,384 C16,372 28,350 32,330 L18,322 C42,306 56,286 62,256 L48,248 C70,234 82,214 86,186 L74,178 C92,168 106,150 112,122 Z';
      const MUZ = q('M266,96 C300,96 352,92 402,106 C418,114 418,134 406,146 C390,160 366,164 346,170 C318,180 290,192 262,190 C244,170 246,120 266,96 Z'), JAW = q('M250,232 C286,232 326,238 356,226 L368,234 C376,250 366,272 344,276 C310,282 274,280 250,262 Z');
      const CHEEK = 'M222,124 C250,150 262,172 260,192 L280,200 L262,210 L282,230 L260,232 L276,256 L252,252 L260,280 L236,270 L230,298 L210,276 L194,290 L186,262 C174,210 184,150 222,124 Z';
      const CRES = 'M196,320 C180,372 208,424 262,428 C316,430 348,388 342,338 C330,374 302,394 268,390 C230,386 204,360 196,320 Z';
      const NAME = (c, w) => `<g transform="translate(250 508) rotate(-4)"><text font-family="${FN}" font-size="118" text-anchor="middle" textLength="508" lengthAdjust="spacingAndGlyphs" fill="${c}"${w ? halo(c, w) : ''}>Sultanes</text></g>`;
      const all = (c, w) => p(BEAR, c, w, c) + p(EAR, c, w, c) + NAME(c, w + 14);
      const tuft = (x, y, a = 0, k = 1) => at(x, y, a, k, p('M-7,-16 C-9,0 -6,12 2,20 C5,8 5,-4 7,-16 C2,-10 -3,-10 -7,-16 Z', FL));
      return box(-24, 16, 548, 552) + all(K, 38) + all(W, 24) + all(K, 9)
        + p(EAR, F, 9, K) + p('M126,108 C112,78 122,56 144,54 C162,54 170,68 168,82 C152,88 142,100 138,114 Z', MD, 6, K) + ln('M130,88 C128,74 136,66 146,66', M, 6)
        + p(BEAR, F, 9, K) + clip('mo93b', BEAR, p('M-20,460 C-10,340 40,220 110,130 L144,180 C92,260 62,350 76,460 Z', FL) + p('M240,250 C300,280 360,340 380,460 H300 C320,380 290,300 240,250 Z', FD)
          + ln('M136,120 C152,96 176,82 204,78 C224,70 244,70 258,76', FLL, 8) + tuft(150, 250, 16) + tuft(116, 300, 16, 1.1) + tuft(162, 316, 10, 1.1) + tuft(104, 366, 14, 1.2) + tuft(156, 384, 6, 1.2) + tuft(156, 182, 20) + tuft(120, 420, 10, 1.2)) + ln(BEAR, K, 9)
        // mouth
        + p(q('M250,176 L366,158 L346,240 L262,236 Z'), RD, 7, K) + p(q('M268,220 C296,192 330,206 350,234 L336,246 L268,242 Z'), R, 6, K) + ln(q('M290,214 C306,208 320,214 332,226'), '#E8767A', 5)
        // muzzle, upper and lower
        + p(MUZ, M, 8, K) + clip('mo93m', MUZ, p(q('M250,152 C300,162 360,148 420,130 V200 H250 Z'), MD) + ln(q('M290,110 C316,106 340,106 356,108'), ML, 8)) + ln(q('M306,144 L318,128 M328,141 L340,124'), MD, 6)
        + p(q('M362,99 C390,96 420,104 420,124 C420,142 400,148 386,140 C372,132 360,112 362,99 Z'), K) + ln(q('M378,107 C390,106 402,109 407,115'), FLL, 5)
        + p(JAW, M, 8, K) + clip('mo93j', JAW, p(q('M240,256 C300,268 340,262 380,244 V290 H240 Z'), MD)) + ln(JAW, K, 8)
        // teeth
        + p(q('M350,168 L340,208 L324,175 Z') + q('M276,190 L282,206 L292,187 Z') + q('M298,185 L304,200 L313,180 Z'), W, 5, K) + p(q('M348,231 L344,198 L326,236 Z') + q('M288,236 L292,221 L302,237 Z') + q('M308,238 L313,223 L321,237 Z'), W, 5, K)
        // ruff behind the jaw
        + p(CHEEK, F, 7, K) + clip('mo93k', CHEEK, p('M222,124 C180,170 180,240 200,300 L220,290 C202,230 206,180 236,140 Z', FL)) + ln('M232,190 C234,206 238,216 244,226 M214,222 C216,238 220,248 228,258', K, 6)
        // brow and eye
        + p('M222,122 C240,116 258,122 268,136 C250,146 230,142 222,122 Z', Y, 6, K) + dot(251, 131, 5.5, K) + p('M188,96 C222,84 254,94 280,122 L272,132 C250,116 218,114 188,96 Z', FL, 6, K)
        // the crescent
        + p(CRES, Y, 9, K) + clip('mo93c', CRES, p('M196,320 C186,380 220,412 266,414 C220,404 204,370 204,336 Z', YL) + p('M232,402 C300,416 330,380 342,338 L352,380 L300,440 L232,430 Z', YD)) + ln(CRES, K, 9)
        // the name
        + NAME(K, 24) + NAME(G, 11) + NAME(Y, 0); } };

  return out;
};
