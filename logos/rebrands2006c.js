// 2006: the Paris Gargoyles' first redesign (a real gargoyle, spouting the club's name) and the All-Star Game in
// Cincinnati (a winged pig on a riverboat chimney). `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none', extra = '') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
  const rect = (x, y, w, h, fill, extra = '') => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" fill="${fill}"${extra}/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const g = (t, ...s) => `<g transform="${t}">${s.join('')}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const fit = w => ` textLength="${w}" lengthAdjust="spacingAndGlyphs"`;
  const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${n1(x)}" y="${n1(y)}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
  const onPath = (id, size, fill, fam, t, w, extra = '') => `<text font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}><textPath href="#${id}" startOffset="50%"${fit(w)}>${t}</textPath></text>`;
  const rad = a => a * Math.PI / 180;
  const P = q => q.map(n1).join(',');
  const mir = s => s + `<g transform="matrix(-1 0 0 1 500 0)">${s}</g>`;
  // ---------- Paris: the water comes out of the front ----------
  out['paris_gargoyles_2006.png'] = { colors: ['#4B5563', '#6FA58B', '#FFFFFF'],
    about: "The creature on the club's first crest was a chimera, a statue with no work to do. The 2006 crest has a real gargoyle on it, which is to say a drainpipe. Its neck is hollow, the gutter runs into the back of it, and the rain comes out of the mouth, well clear of the wall. The French word, gargouille, comes from the throat and the sound water makes in one, and gargle is a cousin. This one pours out the name of the club. Behind it the shield is cut along the top like the two square towers of Notre-Dame, with the tall paired openings of the belfries. The club joined in 1979.",
    svg: () => { const S = '#4B5563', SL = '#7C8796', SH = '#B4BDC8', SX = '#DDE2E8', SD = '#343C49', K = '#171C26', G = '#6FA58B', GL = '#A4CFB8', GH = '#DDF1E6', GD = '#2F6650', W = '#FFFFFF', FN = 'Copperplate Gothic Bold, Rockwell';
      const SHD = 'M42,-10 H206 V44 H294 V-10 H458 V420 C458,540 370,626 250,682 C130,626 42,540 42,420 Z';
      const WATER = 'M318,262 C400,240 512,246 534,336 C552,416 514,470 436,496 C318,534 142,532 14,484 C-4,494 -26,498 -50,488 C-30,482 -24,474 -28,464 C-44,470 -62,464 -76,446 C-56,450 -46,444 -46,434 C-60,428 -68,412 -66,394 C-50,412 -40,408 -34,398 C-10,392 10,402 26,412 C150,448 312,448 398,418 C440,402 452,366 438,338 C424,312 372,306 318,316 Z';
      const NECK = 'M42,420 V268 C70,226 116,200 170,192 L270,200 L330,300 L300,346 C262,362 236,392 226,440 L120,470 Z';
      const UP = 'M150,226 C160,186 204,164 250,170 C274,172 290,182 304,196 C330,202 350,204 372,194 C392,184 418,184 430,200 C440,214 436,232 424,242 C396,246 366,250 338,262 C320,270 306,282 292,296 L200,310 Z';
      const LOW = 'M282,292 C312,318 350,326 392,318 C404,316 414,318 416,328 C414,342 402,350 388,352 C392,366 388,380 376,394 C370,376 358,364 340,362 C304,360 264,350 236,320 Z';
      const HORN = 'M240,178 C214,142 170,126 122,124 C84,122 44,132 6,104 C22,150 62,172 108,176 C142,180 170,194 190,216 Z';
      const EAR = 'M204,232 C176,206 130,200 78,222 C104,230 112,240 116,254 C130,252 138,258 142,272 C160,268 186,272 208,268 Z';
      const WING = 'M120,300 C90,250 40,214 -34,206 C-14,226 -10,242 -14,262 C2,264 10,274 10,292 C26,294 34,304 34,324 C50,326 58,338 60,360 L130,380 Z';
      const DOWN = 'translate(0 66)';
      const sil = (c, w) => p(SHD, c, w, c) + g(DOWN, ...[WATER, UP, LOW, HORN, WING].map(d => p(d, c, w, c)));
      const lanc = (x, y, w, h) => `M${x},${y + h} V${y + w * .8} Q${x},${y + w * .2} ${x + w / 2},${y} Q${x + w},${y + w * .2} ${x + w},${y + w * .8} V${y + h} Z`;
      const tower = x => rect(x, -10, 164, 13, SX) + rect(x, 3, 164, 6, K) + [22, 88].map(d => p(lanc(x + d, 18, 54, 90), K, 7, SH) + rect(x + d + 24, 24, 6, 90, SL) + range(3, i => ln(`M${x + d + 6},${58 + i * 17} h42`, SL, 4))).join('');
      const stones = range(11, j => ln(`M42,${190 + j * 48} H458`, K, 2.6, ' opacity=".5"') + range(6, i => ln(`M${76 + i * 80 + (j % 2) * 40},${190 + j * 48} v48`, K, 2.6, ' opacity=".5"')));
      const nm = (f, e = '', dy = 0) => g(`translate(0 ${dy})`, onPath('pgn', 65, f, FN, 'GARGOUILLES', 420, ' font-weight="700"' + e));
      return `<defs>${lin('pgs', [[0, SL], [.5, S], [1, SD]])}${lin('pgw', [[0, GL], [.5, G], [1, '#4E8A70']])}<path id="pgn" d="M20,472 C150,508 330,508 470,454"/></defs>` + box(-118, -36, 700, 744)
        + sil(K, 46) + sil(W, 32) + sil(K, 14)
        + clip('pgc', SHD, rect(0, -20, 500, 730, 'url(#pgs)') + stones + tower(42) + tower(294) + rect(42, 98, 416, 78, K) + rect(42, 105, 416, 63, G) + rect(42, 105, 416, 8, GL) + p('M250,160 L458,160 V700 H250 Z', K, 0, 'none', ' opacity=".16"'))
        + ln(SHD, SH, 5) + p(SHD, 'none', 9, K)
        + text(250, 162, 74, W, FN, 'PARIS', ' font-weight="700"' + fit(330) + halo(K, 12))
        // folded wing
        + g(DOWN, p(WING, S, 9, K) + ln('M118,302 C92,262 40,226 -18,212 M120,318 C90,280 50,262 -6,262 M122,338 C96,310 60,296 16,294 M124,356 C104,336 74,326 40,328', SH, 5)
        + p(NECK, SL, 9, K) + clip('pgk', NECK, p('M42,420 V350 C120,350 210,340 260,280 L340,300 V480 H42 Z', S) + p('M42,470 V410 C130,410 200,390 262,320 L340,320 V480 Z', SD)
          + ln('M70,262 C104,290 110,350 96,420 M118,238 C156,270 164,340 150,420 M166,250 C206,286 212,340 196,420', K, 6) + ln('M76,254 C112,284 120,348 106,416 M124,232 C164,266 174,336 160,414', SH, 4))
        + p(HORN, SH, 9, K) + clip('pgh', HORN, p('M6,104 C50,152 130,146 200,212 L190,230 H20 Z', SL) + ln('M206,146 q-22,20 -28,56 M176,132 q-20,16 -26,50 M146,124 q-18,14 -22,54 M116,120 q-14,16 -16,56 M88,120 q-10,14 -12,50 M62,118 q-6,14 -8,40', K, 5)) + p(HORN, 'none', 9, K)
        // the mouth, then the water out of it
        + p('M270,286 C320,250 390,236 426,238 L412,326 C360,332 300,322 270,286 Z', K)
        + p(WATER, 'url(#pgw)', 10, K) + clip('pgf', WATER, ln('M330,278 C400,256 500,266 514,340 C522,382 510,414 488,438 M470,452 L440,468', GH, 9) + ln('M400,276 C440,274 474,290 486,318', W, 5) + ln('M336,296 C402,282 466,292 480,344 C490,392 466,430 420,448', GL, 6) + ln('M330,306 C400,296 444,306 458,350 C464,384 450,412 414,430', GD, 5)
          + p('M-44,470 C150,540 330,540 470,480 L470,540 H-44 Z', GD, 0, 'none', ' opacity=".55"') + ln('M-40,424 C-20,420 0,424 22,432 C140,462 250,464 330,452 M352,446 L392,434', GH, 5) + ln('M-52,456 C-30,452 -10,456 10,466 M-30,480 q20,2 34,-4', GH, 5)) + p(WATER, 'none', 9, K)
        + p(LOW, SL, 9, K) + clip('pgl', LOW, p('M230,322 C280,352 350,356 420,334 V400 H230 Z', S) + ln('M296,308 C330,328 366,328 402,324', SX, 5)) + p(LOW, 'none', 9, K)
        + p('M318,312 L326,282 L342,318 Z M358,322 L368,296 L380,322 Z', W, 6, K)
        + p(UP, SH, 9, K) + clip('pgu', UP, p('M150,250 C220,244 280,250 330,236 C370,226 410,232 440,214 V320 H150 Z', SL) + p('M150,290 C230,280 280,270 320,252 L300,320 H150 Z', S) + ln('M176,196 C200,180 230,178 254,182 M352,212 C378,206 402,194 420,204', SX, 7) + ln('M330,214 l-8,20 M348,212 l-6,18 M364,208 l-4,16', K, 5)) + p(UP, 'none', 9, K)
        + p('M398,242 L404,274 L418,240 Z M356,252 L364,278 L376,248 Z M326,266 L336,286 L344,260 Z', W, 6, K) + p('M408,206 C420,202 426,212 420,220 C410,222 404,214 408,206 Z', K)
        + p('M244,220 C262,202 296,206 312,224 C292,242 258,242 244,220 Z', K) + p('M256,221 C270,210 290,212 302,224 C288,234 268,234 256,221 Z', GH) + dot(286, 222, 7, K)
        + p('M226,214 C244,184 290,184 326,216 L316,226 C286,206 256,206 238,226 Z', SX, 7, K)
        + p(EAR, SL, 9, K) + p('M196,240 C172,222 140,214 108,222 C124,230 130,238 132,244 C146,244 154,252 158,260 C172,256 184,258 198,258 Z', SD)
        + nm(K, halo(K, 13), 4) + nm(W))
        + text(250, 646, 38, W, FN, '1979', ' font-weight="700"' + halo(K, 9) + fit(92)); } };
  // ---------- 2006 All-Star Game, Cincinnati: when pigs fly ----------
  out['allstar_2006.png'] = { colors: ['#F2A0AE', '#C8102E', '#14213D', '#FFFFFF'],
    about: "Cincinnati hosts the 2006 All-Star Game, and pigs fly. In the 19th century the city packed so much pork that it was called Porkopolis, and by the 20th it was not always glad to be reminded. For the city's 200th birthday in 1988 the sculptor Andrew Leicester put four pigs with wings on top of riverboat smokestacks at the gate of a new park on the Ohio. The mayor objected. People argued about it, and then they fell for it, and now a marathon is named for the flying pig. The one here has come down on the crown of a chimney of its own, and it has a star around one eye.",
    svg: () => { const PK = '#F2A0AE', PL = '#FAC8CF', PH = '#FFE9EA', PD = '#D36C82', PX = '#9C3A55', K = '#130F1E', N = '#14213D', NL = '#33497A', NH = '#7D95C4', R = '#C8102E', RL = '#EC4458', RD = '#850A1F', Y = '#E9B44C', YL = '#FBE09A', YD = '#A56C18', W = '#FFFFFF', WS = '#D5DEEE', WD = '#9DAECB', FN = 'Goudy Stout, Rockwell Extra Bold';
      // a feather from (x, y), leaning a degrees from straight up
      const fe = (x, y, a, L, w) => ({ t: `translate(${x} ${y}) rotate(${a})`, d: `M${-w * .32},0 C${-w * .62},${-L * .45} ${-w * .56},${-L * .86} ${w * .1},${-L} C${w * .62},${-L * .84} ${w * .6},${-L * .4} ${w * .32},0 Z`, L, w });
      const A = [[322, 262, 96, 178, 54], [324, 256, 84, 206, 56], [326, 250, 72, 234, 58], [328, 244, 60, 258, 60], [328, 238, 48, 274, 60], [326, 232, 36, 276, 58], [322, 230, 25, 262, 54]].map(q => fe(...q));
      const B = [[318, 264, 92, 118, 46], [320, 258, 77, 136, 48], [322, 252, 62, 152, 50], [322, 246, 47, 162, 50], [320, 240, 33, 164, 48]].map(q => fe(...q));
      const fA = f => g(f.t, p(f.d, W, 8, K), p(`M${f.w * .02},0 C${f.w * .1},${-f.L * .4} ${f.w * .16},${-f.L * .8} ${f.w * .1},${-f.L} C${f.w * .62},${-f.L * .84} ${f.w * .6},${-f.L * .4} ${f.w * .32},0 Z`, WS), p(`M${-f.w * .5},${-f.L * .76} C${-f.w * .4},${-f.L * .92} ${-f.w * .1},${-f.L * .98} ${f.w * .1},${-f.L} C${f.w * .4},${-f.L * .92} ${f.w * .56},${-f.L * .8} ${f.w * .58},${-f.L * .7} Q${f.w * .1},${-f.L * .84} ${-f.w * .5},${-f.L * .76} Z`, '#B9C6DE'), ln(`M0,${-f.L * .3} Q${f.w * .08},${-f.L * .6} ${f.w * .06},${-f.L * .86}`, WD, 4), p(f.d, 'none', 8, K));
      const fB = f => g(f.t, p(f.d, WS, 8, K), p(`M${-f.w * .3},0 C${-f.w * .55},${-f.L * .45} ${-f.w * .5},${-f.L * .84} ${f.w * .08},${-f.L * .96} C${f.w * .05},${-f.L * .5} 0,${-f.L * .3} 0,0 Z`, W));
      const SH = 'M296,300 C300,250 322,214 352,190 C376,172 402,182 398,210 C420,214 424,238 406,250 C416,268 400,286 382,282 C372,310 340,326 310,322 Z';
      const BODY = 'M250,130 C340,130 372,220 366,300 C362,360 330,396 250,396 C170,396 138,360 134,300 C128,220 160,130 250,130 Z';
      const HEAD = 'M250,104 C326,104 364,154 362,214 C360,282 316,322 250,322 C184,322 140,282 138,214 C136,154 174,104 250,104 Z';
      const EAR = 'M292,122 C300,80 330,52 376,48 C392,86 388,134 352,168 C340,148 318,130 292,122 Z';
      const LEG = 'M286,330 C318,318 348,334 350,366 L344,408 H284 Z', HOOF = 'M282,392 H346 L352,424 H318 L314,404 L308,424 H276 Z';
      // the chimney and its crown
      const pts = 11, CX = i => 14 + i * 472 / pts, CROWN = 'M44,516 C50,480 32,444 14,392 ' + range(pts, i => `Q${n1(CX(i) + 472 / pts / 2)},424 ${n1(CX(i + 1))},392 `) + 'C468,444 450,480 456,516 Z';
      const STACK = 'M86,516 H414 V660 H86 Z', FOOT = 'M58,660 H442 V694 H58 Z';
      const each = f => [...A, ...B].map(q => g(q.t, f(q.d))).join('');
      const sil = (c, w) => mir(each(d => p(d, c, w, c)) + p(EAR, c, w, c)) + [BODY, HEAD, CROWN, STACK, FOOT].map(d => p(d, c, w, c)).join('');
      const star = (x, y, r, k = .52, a0 = -90) => 'M' + Array.from({ length: 10 }, (_, i) => { const a = rad(a0 + i * 36), q = i % 2 ? r * k : r; return P([x + q * Math.cos(a), y + q * Math.sin(a)]); }).join(' L') + ' Z';
      const eye = (x, s) => `<ellipse cx="${x}" cy="196" rx="19" ry="22" fill="${W}" stroke="${K}" stroke-width="7"/>` + dot(x - 5 * s, 200, 11, K) + dot(x - 5 * s - 4, 195, 4, W);
      const top = (f, e, dy) => g(`translate(0 ${dy})`, onPath('cpa', 52, f, FN, 'ALL-STAR GAME', 382, e));
      return `<defs>${lin('cps', [[0, '#05070F'], [.16, NL], [.3, NH], [.42, N], [.75, N], [1, '#05070F']], 'x1="0" y1="0" x2="1" y2="0"')}${lin('cpc', [[0, YD], [.2, YL], [.34, '#FFF6D6'], [.5, Y], [.8, Y], [1, YD]], 'x1="0" y1="0" x2="1" y2="0"')}<path id="cpa" d="M30,492 Q250,508 470,492"/></defs>` + box(-78, -66, 656, 784)
        + sil(K, 46) + sil(W, 32) + sil(K, 14)
        + mir(A.map(fA).join('') + B.map(fB).join('') + p(SH, W, 8, K) + p('M306,312 C340,310 366,292 374,270 C392,272 400,262 392,248 C404,242 404,228 388,226 C410,216 424,240 406,250 C416,268 400,286 382,282 C372,310 340,326 310,322 Z', WS))
        + p(BODY, PD, 9, K)
        + p(EAR, PK, 9, K) + p('M314,118 C322,92 340,74 364,68 C370,96 364,124 348,144 C338,132 328,124 314,118 Z', PX) + g('matrix(-1 0 0 1 500 0)', p(EAR, PK, 9, K) + p('M314,118 C322,92 340,74 364,68 C370,96 364,124 348,144 C338,132 328,124 314,118 Z', PX))
        + p(HEAD, PK, 9, K) + clip('cph', HEAD, p('M138,120 H200 C164,160 160,240 210,290 C250,320 320,310 370,240 V340 H130 V240 Z', PD, 0, 'none', ' opacity=".45"') + `<ellipse cx="222" cy="136" rx="66" ry="22" fill="${PL}"/><ellipse cx="206" cy="130" rx="32" ry="10" fill="${PH}"/>`
          + p(star(304, 193, 74), RD, 0) + p(star(304, 189, 67), R) + p(star(304, 189, 67).replace(/ L.*$/, '') + ` L304,189 L${P([304 + 34.8 * Math.cos(rad(-54)), 189 + 34.8 * Math.sin(rad(-54))])} Z`, RL)) + p(HEAD, 'none', 9, K)
        + eye(200, -1) + eye(300, 1) + ln('M170,166 Q194,150 220,166 M280,166 Q306,150 330,166', K, 9)
        + ln('M196,286 Q250,322 304,286', K, 8) + ln('M190,280 q2,10 10,12 M310,280 q-2,10 -10,12', K, 7)
        + p('M224,112 C214,92 220,72 236,60 C236,72 242,78 248,80 C250,68 258,58 272,54 C268,66 276,74 284,76 C284,92 276,104 270,114 Z', PD, 8, K) + ln('M238,104 q-4,-12 0,-20 M256,106 q0,-14 4,-22', PL, 5) + ln('M222,204 q28,-12 56,0', PX, 5)
        + `<ellipse cx="250" cy="250" rx="58" ry="40" fill="${PL}" stroke="${K}" stroke-width="9"/><path d="M196,258 Q250,300 304,258 Q292,287 250,287 Q208,287 196,258 Z" fill="${PD}" opacity=".7"/><ellipse cx="236" cy="224" rx="28" ry="7" fill="${PH}"/><ellipse cx="230" cy="252" rx="10" ry="15" fill="${PX}" stroke="${K}" stroke-width="5"/><ellipse cx="270" cy="252" rx="10" ry="15" fill="${PX}" stroke="${K}" stroke-width="5"/>`
        // chimney
        + p(STACK, 'url(#cps)', 9, K) + p(FOOT, 'url(#cpc)', 9, K)
        + p(CROWN, 'url(#cpc)', 9, K) + clip('cpk', CROWN, range(pts - 1, i => ln(`M${n1(CX(i + 1))},398 C${n1(250 + (CX(i + 1) - 250) * .96)},430 ${n1(250 + (CX(i + 1) - 250) * .92)},440 ${n1(250 + (CX(i + 1) - 250) * .92)},452`, YD, 5)) + p('M0,436 Q250,454 500,436 V502 Q250,518 0,502 Z', R, 7, K) + ln('M0,443 Q250,461 500,443', RL, 5) + ln('M0,496 Q250,512 500,496', RD, 5)) + p(CROWN, 'none', 9, K)
        + mir(p(LEG, PK, 9, K) + ln('M300,344 C320,336 334,346 336,362', PL, 7) + p(HOOF, N, 8, K) + ln('M290,400 h14 M322,400 h16', NH, 5))
        + top(K, halo(K, 9), 3) + top(W, '', 0)
        + text(250, 564, 44, YL, FN, 'CINCINNATI', fit(290) + halo(K, 7))
        + text(254, 647, 84, RD, 'Bernard MT Condensed', '2006', fit(230) + halo(K, 14)) + text(250, 643, 84, W, 'Bernard MT Condensed', '2006', fit(230)); } };
  return out;
};
