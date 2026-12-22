// 1978: new marks for Seattle, Detroit, Rochester, Oakland and Chihuahua, and Charleston's All-Star Game. Same rules
// as logos/sixties.js: a different idea each, built on the city's own craft and history, no pinned baseball, no banner.
// `data-edge` marks the outline.
module.exports = () => {
  const out = {};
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
  const XB = fam => fam.startsWith('Rockwell') ? ' font-weight="800"' : '';
  const text = (s, x, y, z, fam, fill, len, st, w = 9, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${z}"${XB(fam)} fill="${fill}" text-anchor="middle"${fit(len)}${halo(st, w)} ${extra}>${s}</text>`;
  const arc = (id, d, s, z, fam, fill, len, st, w = 9, extra = '') => `<path id="${id}" d="${d}" fill="none"/><text font-family="${fam}" font-size="${z}"${XB(fam)} fill="${fill}" text-anchor="middle"${halo(st, w)} ${extra}><textPath href="#${id}" startOffset="50%"${fit(len)}>${s}</textPath></text>`;
  const RB = 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif', CO = 'Cooper Black, DejaVu Serif, serif';
  // a tapering limb along a smooth line through the points
  const limb = (pts, w0, w1) => {
    const S = [], P = [pts[0], ...pts, pts[pts.length - 1]], L = [], R = [], M = [];
    for (let i = 1; i < P.length - 2; i++) for (let k = 0; k < 14; k++) { const t = k / 14, [a, b, c, d] = [P[i - 1], P[i], P[i + 1], P[i + 2]]; S.push([0, 1].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3))); }
    S.push(pts[pts.length - 1]);
    S.forEach((q, i) => { const a = S[Math.max(0, i - 1)], b = S[Math.min(S.length - 1, i + 1)], h = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / h, ny = (b[0] - a[0]) / h, w = w0 + (w1 - w0) * (i / (S.length - 1)) ** .9;
      L.push([q[0] + nx * w, q[1] + ny * w]); R.push([q[0] - nx * w, q[1] - ny * w]); M.push([q[0], q[1], nx, ny, w]); });
    const s = a => a.map(q => n1(q[0]) + ',' + n1(q[1])).join(' L');
    return { d: `M${s(L)} L${s(R.reverse())} Z`, m: M };
  };

  // ---------- Seattle: the octopus at the wheel ----------
  out['seattle_mariners_1978.png'] = { colors: ['#0C2C56', '#005C5C'], about: 'The largest kind of octopus in the world lives in the dark water of Puget Sound, right under the ferries. On May 20, 1977, the city opened the Seattle Aquarium on Pier 59, and people could come in off the waterfront and look into the Sound itself. The new mark gives the old harbor a new captain: a giant Pacific octopus at the ship\'s wheel, with plenty of arms for the spokes and one left over for a bat.',
    svg: () => { const N = '#0C2C56', NL = '#2B5C94', D = '#06162E', T = '#005C5C', O = '#1F9C97', OL = '#6FD3C8', OD = '#0B6F70', B = '#D9A441', BL = '#F6D78A', C = '#FFF9E8';
      const cx = 250, cy = 272;
      const hand = i => g(`rotate(${22.5 + i * 45} ${cx} ${cy})`, p(`M${cx - 13},${cy - 170} L${cx - 9},${cy - 184} C${cx - 20},${cy - 196} ${cx - 20},${cy - 212} ${cx - 10},${cy - 222} H${cx + 10} C${cx + 20},${cy - 212} ${cx + 20},${cy - 196} ${cx + 9},${cy - 184} L${cx + 13},${cy - 170} Z`, B, 8, D) + ln(`M${cx - 6},${cy - 214} C${cx - 11},${cy - 206} ${cx - 10},${cy - 198} ${cx - 4},${cy - 192}`, BL, 5));
      const spoke = i => g(`rotate(${22.5 + i * 45} ${cx} ${cy})`, p(`M${cx - 9},${cy - 20} V${cy - 126} H${cx + 9} V${cy - 20} Z`, B, 6, D));
      const wheel = range(8, hand) + dot(cx, cy, 178, N, 9, D) + dot(cx, cy, 170, 'none', 4, B) + dot(cx, cy, 124, D) + dot(cx, cy, 128, 'none', 4, B) + dot(cx, cy, 121, T)
        + [[180, 336, 7], [198, 352, 4], [330, 342, 6], [312, 362, 4], [250, 374, 5]].map(q => dot(...q, 'none', 3.5, OL)).join('') + range(8, spoke);
      const arm = (pts, w0, w1, side) => { const a = limb(pts, w0, w1); return p(a.d, O, 8, D)
        + a.m.filter((q, i) => i % 6 === 3 && i > 8 && i < a.m.length - 3).map(([x, y, nx, ny, w]) => dot(n1(x + nx * w * .42 * side), n1(y + ny * w * .42 * side), n1(Math.max(2, w * .34)), C, n1(Math.max(1.4, w * .13)), OD)).join('')
        + ln(`M${a.m.map(([x, y, nx, ny, w]) => n1(x - nx * w * .62 * side) + ',' + n1(y - ny * w * .62 * side)).join(' L')}`, OL, 4); };
      const A1 = [[222, 262], [170, 262], [128, 226], [92, 196], [56, 186], [32, 158], [44, 128], [72, 128], [78, 150], [62, 156]];
      const A2 = [[214, 276], [166, 292], [118, 288], [76, 300], [36, 330], [20, 364], [40, 390], [66, 378], [62, 358], [48, 362]];
      const A3 = [[228, 284], [204, 322], [164, 336], [150, 362], [168, 384], [192, 374], [188, 354], [176, 360]];
      const A4 = [[222, 270], [176, 272], [136, 256], [100, 250], [70, 256], [48, 246], [46, 226], [62, 220], [70, 232], [62, 238]];
      const m = q => q.map(([x, y]) => [500 - x, y]);
      const bat = g('rotate(24 436 150)', p('M427,190 L425,146 C420,112 416,70 420,38 C424,18 448,18 452,38 C456,70 452,112 447,146 L445,190 C450,194 450,202 436,202 C422,202 422,194 427,190 Z', B, 8, D) + ln('M428,44 C426,76 429,104 432,134', BL, 6));
      const B1 = [[278, 262], [330, 262], [372, 226], [404, 196], [440, 184], [462, 160], [446, 138], [418, 146], [416, 168], [434, 172]];
      const head = p('M250,56 C322,56 352,110 344,168 C340,204 318,222 316,248 C318,276 292,302 250,302 C208,302 182,276 184,248 C182,222 160,204 156,168 C148,110 178,56 250,56 Z', O, 9, D)
        + f('M176,150 C172,182 190,204 198,224 C200,206 186,184 190,150 Z', OL) + [[316, 160, 9], [326, 184, 6], [304, 184, 5], [222, 168, 6], [282, 160, 5], [246, 176, 7]].map(([x, y, r]) => dot(x, y, r, OD)).join('')
        + flip(p('M192,228 C196,200 238,200 243,234 C241,262 196,262 192,228 Z', C, 7, D) + f('M204,232 H238 C236,246 208,246 204,232 Z', D) + f('M190,198 H246 V232 L194,222 Z', OD) + ln('M190,220 L242,232', D, 7)) + ln('M224,274 C240,286 262,286 278,272', D, 7);
      const cap = p('M154,122 C126,96 142,42 250,34 C358,42 374,96 346,122 C320,102 180,102 154,122 Z', C, 9, D) + ln('M170,72 C190,58 214,52 238,50', '#fff', 7)
        + p('M154,120 C184,98 316,98 346,120 L342,158 C312,138 188,138 158,158 Z', N, 8, D) + p('M160,158 C190,138 310,138 340,158 C330,184 292,176 250,176 C208,176 170,184 160,158 Z', D, 7, D) + ln('M180,160 C214,148 286,148 320,160', NL, 5)
        + arc('se78c', 'M160,146 C196,125 304,125 340,146', 'SEATTLE', 30, RB, BL, 142, '', 0);
      return box(10, 28, 484, 470) + wheel + arm(m(A4), 17, 5, 1) + arm(A4, 17, 5, -1) + arm(m(A3), 18, 5, 1) + arm(A3, 18, 5, -1) + arm(m(A2), 22, 5, 1) + arm(A2, 22, 5, -1) + bat + arm(B1, 23, 5, 1) + arm(A1, 23, 5, -1) + head + cap
        + arc('se78m', `M${cx - 164},${cy} A164,164 0 0 0 ${cx + 164},${cy}`, 'MARINERS', 41, RB, C, 226, D, 8);
    } };

  // ---------- Detroit: the tiger on the grille ----------
  out['detroit_tigers_1978.png'] = { colors: ['#FA4616', '#0C2340'], about: 'The Tigers change badges about as often as their city changes its trade. After sixty-three years the radiator shield of 1915 is traded in for the front of a 1970s Detroit automobile: enamel above, an upright chrome grille below, and the name spelled out in the slanted chrome script that carmakers pin to a fender. The tiger is still the hood ornament. He has a full ruff now, and he has stopped staying inside the lines.',
    svg: () => { const O = '#FA4616', OD = '#C22F08', OL = '#FF8A52', N = '#0C2340', NL = '#27497A', D = '#050E1E', S = '#C9D1DB', SL = '#F4F7FA', SD = '#7E8B9C', C = '#FFF8EC', Y = '#FFD23F';
      const SH = 'M250,14 C320,14 384,24 446,44 C458,130 456,226 432,312 C406,402 344,464 250,502 C156,464 94,402 68,312 C44,226 42,130 54,44 C116,24 180,14 250,14 Z';
      const IN = 'M250,42 C312,42 370,50 420,66 C430,140 426,224 406,300 C382,374 328,426 250,458 C172,426 118,374 94,300 C74,224 70,140 80,66 C130,50 188,42 250,42 Z';
      const grille = f('M60,268 H440 V470 H60 Z', D) + range(15, i => { const x = 82 + i * 24; return f(`M${x - 5},266 H${x + 5} V470 H${x - 5} Z`, SD) + f(`M${x - 5},266 H${x - 1} V470 H${x - 5} Z`, S); }) + f('M60,256 H440 V274 H60 Z', S) + ln('M60,258 H440', SL, 5) + ln('M60,275 H440', D, 5);
      const ear = p('M304,132 C304,98 340,82 364,100 C388,120 384,158 356,176 Z', O, 11, D) + p('M322,136 C326,116 344,110 356,120 C368,132 364,150 350,160 Z', N, 4, D) + ln('M334,150 L346,128 M344,156 L354,138', C, 5);
      const face = 'M250,112 C284,110 314,120 336,140 C356,160 366,184 366,208 L396,226 L374,238 L400,268 L374,274 L388,304 L358,304 L362,332 L330,326 C312,352 282,366 250,368 C218,366 188,352 170,326 L138,332 L142,304 L112,304 L126,274 L100,268 L126,238 L104,226 L134,208 C134,184 144,160 164,140 C186,120 216,110 250,112 Z';
      const st = d => f(d, D);
      const side = f('M398,268 L374,274 L388,304 L358,304 L362,332 L330,326 C320,340 308,350 296,356 C300,330 306,310 320,292 C336,272 340,250 342,232 L374,238 Z', C)
        + st('M362,186 C346,188 330,196 322,208 C336,204 354,204 366,208 Z') + st('M378,236 C360,230 342,232 330,240 C346,242 362,250 372,262 Z') + st('M374,280 C358,268 342,268 330,276 C344,280 354,290 360,304 Z') + st('M334,326 C334,312 326,304 314,304 C320,314 320,326 318,338 Z')
        + st('M350,158 C336,160 322,168 316,178 C330,176 344,174 356,176 Z') + st('M256,150 C268,158 284,158 298,148 C290,168 270,172 256,164 Z') + st('M256,178 C266,184 278,184 290,176 C284,192 268,196 256,190 Z') + st('M262,116 C274,130 294,134 314,124 L306,120 C290,116 276,114 262,116 Z')
        + f('M266,214 C284,196 312,192 330,200 C328,206 322,212 318,216 C300,206 282,210 270,222 Z', C)
        + p('M264,230 C278,212 304,208 322,214 C316,234 292,246 268,242 Z', Y, 7, D) + dot(292, 226, 8.5, D) + dot(295, 223, 2.6, C) + ln('M260,222 C276,206 300,202 326,210', D, 9);
      const muz = p('M250,258 C286,252 316,268 316,298 C316,324 286,342 250,342 C214,342 184,324 184,298 C184,268 214,252 250,258 Z', C, 5, D) + f('M232,196 C228,222 224,240 220,258 H280 C276,240 272,222 268,196 Z', O) + f('M240,204 L236,250 H242 Z', OL)
        + p('M220,254 C230,244 270,244 280,254 C282,268 264,282 250,284 C236,282 218,268 220,254 Z', N, 7, D) + ln('M232,256 C240,252 252,252 262,254', NL, 5)
        + ln('M250,284 V300 M250,300 C240,318 214,318 206,300 M250,300 C260,318 286,318 294,300', D, 7) + flip([[276, 286], [294, 284], [284, 300]].map(q => dot(...q, 3.4, D)).join('')) + p('M232,318 C240,332 260,332 268,318 C262,314 256,310 250,306 C244,310 238,314 232,318 Z', OD, 5, D);
      const head = flip(ear) + p(face, O, 11, D) + flip(side) + muz;
      const F = 'Magneto, Brush Script MT, DejaVu Serif, serif';
      const sc = (fill, st2, w, dy = 0) => `<text x="250" y="${436 + dy}" font-family="${F}" font-size="104" font-weight="bold" fill="${fill}" text-anchor="middle" textLength="376" lengthAdjust="spacingAndGlyphs"${halo(st2, w)}>Tigers</text>`;
      const tail = 'M92,470 C190,452 320,452 424,464 C330,466 230,470 150,488 C132,484 112,478 92,470 Z';
      return box(38, 8, 424, 500) + p(SH, D, 12, D) + `<linearGradient id="de78g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${SL}"/><stop offset=".45" stop-color="${S}"/><stop offset=".55" stop-color="${SD}"/><stop offset="1" stop-color="${SL}"/></linearGradient>` + f(SH, 'url(#de78g)')
        + p(IN, N, 7, D) + clip('de78i', IN, f('M60,30 H440 V270 H60 Z', N) + range(9, i => ln(`M${90 + i * 40},30 V260`, '#14325A', 10)) + grille) + p(IN, 'none', 7, D)
        + arc('de78t', 'M88,118 C140,84 360,84 412,118', 'DETROIT', 46, RB, C, 276, D, 9) + g('translate(-2.5 26) scale(1.01)', head)
        + sc(D, D, 26) + g('translate(0 -10)', p(tail, D, 18, D)) + sc(SD, SD, 5, 4) + g('translate(0 -10)', f(tail, S)) + sc(SL, '', 0);
    } };

  // ---------- Rochester: a packet of lilacs ----------
  out['rochester_lilacs_1978.png'] = { colors: ['#6B3FA0', '#2F7D4A'], about: 'Rochester was the Flour City, for the mills at the falls of the Genesee, before it was the Flower City, for its nurseries and seed houses. James Vick, a printer who took up gardening, mailed out hundreds of thousands of his flower catalogs a year from here, and gardens all over America came out of Rochester envelopes. The new mark is one of those packets, printed in the fancy lettering of the time with the High Falls on the front. Somebody has torn it open, and the lilacs could not wait.',
    svg: () => { const P = '#6B3FA0', PL = '#A883D6', PP = '#D9C5F2', PD = '#43216F', D = '#1E0E36', G = '#2F7D4A', GL = '#69B57C', GD = '#174D2B', BU = '#1E1E9E', BL = '#8FA6F0', C = '#FFF8E6', M = '#E7D9B4', Y = '#F2B632';
      const fl = (x, y, r, a, c1, c2) => g(`translate(${n1(x)} ${n1(y)}) rotate(${n1(a)})`, range(4, k => `<ellipse cx="0" cy="${n1(-r * .62)}" rx="${n1(r * .42)}" ry="${n1(r * .6)}" transform="rotate(${k * 90})" fill="${c1}" stroke="${D}" stroke-width="3"/>`) + dot(0, 0, n1(r * .2), c2));
      const panicle = (h, w, seed, pal) => { const bg = `M0,${-h - 8} C${w * .5},${-h * .92} ${w * 1.15},${-h * .5} ${w * 1.12},${-h * .12} C${w},${h * .12} ${-w},${h * .12} ${-w * 1.12},${-h * .12} C${-w * 1.15},${-h * .5} ${-w * .5},${-h * .92} 0,${-h - 8} Z`; let s = '';
        const rows = Math.round(h / 24);
        for (let i = 0; i <= rows; i++) { const y = -h + 8 + i * (h / rows), u = i / rows, hw = w * Math.sin(Math.min(1, u * 1.25 + .12) * Math.PI / 2) * (u > .92 ? .85 : 1), n = Math.max(1, Math.round(hw * 2 / 31 + .8));
          for (let k = 0; k < n; k++) { const x = n === 1 ? 0 : -hw + 2 * hw * k / (n - 1), c = (i * 7 + k * 5 + seed) % 5; s += fl(x, y + ((k + i) % 2) * 5, 21, (i * 37 + k * 53 + seed * 11) % 90, pal[c], c === 3 ? Y : PD); } }
        return p(bg, PD, 30, D) + p(bg, PD, 14, PD) + s; };
      const leaf = (x, y, a, s) => g(`translate(${x} ${y}) rotate(${a}) scale(${s})`, p('M0,0 C-20,-14 -58,-18 -56,-58 C-54,-92 -18,-112 0,-146 C18,-112 54,-92 56,-58 C58,-18 20,-14 0,0 Z', G, 9, D) + f('M0,-8 C-16,-20 -46,-26 -45,-58 C-42,-88 -14,-106 0,-134 Z', GL) + ln('M0,0 V-122 M0,-34 L-28,-56 M0,-34 L28,-56 M0,-66 L-24,-86 M0,-66 L24,-86', GD, 5));
      const PK = 'M92,236 L112,222 L130,238 L152,220 L172,238 L196,222 L218,240 L242,222 L264,240 L288,222 L310,238 L332,221 L352,238 L372,223 L390,238 L408,226 V478 C408,486 402,492 394,492 H106 C98,492 92,486 92,478 Z';
      const falls = `<clipPath id="ro78v"><ellipse cx="250" cy="421" rx="112" ry="50"/></clipPath><g clip-path="url(#ro78v)">` + f('M130,366 H370 V474 H130 Z', '#F6D9A8') + f('M130,398 H206 V474 H130 Z M294,398 H370 V474 H294 Z', '#6E4B7E') + ln('M144,414 H204 M144,430 H204 M296,414 H356 M296,430 H356', '#4C2E60', 5)
        + p('M168,399 V381 H200 V399 Z M298,399 V379 H336 V399 Z', '#A63D2F', 4, D) + ln('M178,391 h1 M190,391 h1 M307,390 h1 M317,390 h1 M327,390 h1', C, 5) + f('M206,400 H294 V456 H206 Z', BL) + ln('M214,402 V450 M226,404 V452 M238,402 V450 M250,404 V452 M262,402 V450 M274,404 V452 M286,402 V450', '#fff', 6)
        + f('M130,454 C160,444 176,456 196,448 C216,440 232,454 250,446 C270,440 286,454 306,448 C326,444 342,454 370,448 V476 H130 Z', BU) + ln('M196,460 h30 M244,464 h26 M290,460 h24', BL, 4) + '</g>';
      const bee = g('translate(408 214) rotate(-14)', p('M-6,-16 C-30,-46 4,-58 10,-20 Z M8,-16 C10,-54 42,-44 24,-12 Z', '#fff', 5, D) + p('M-34,0 C-34,-22 -10,-26 8,-24 C30,-22 38,-10 38,2 C38,16 24,24 4,24 C-18,24 -34,16 -34,0 Z', Y, 6, D) + ln('M-12,-20 C-6,-6 -6,8 -12,20 M8,-20 C14,-6 14,8 8,20', D, 9) + dot(27, -4, 3.6, D) + ln('M34,-14 C38,-22 44,-24 48,-22', D, 4));
      const lil = 'font-family="Algerian, DejaVu Serif, serif" font-size="74" text-anchor="middle"';
      return box(28, 8, 444, 490)
        + leaf(140, 236, -76, .95) + leaf(360, 236, 76, .95) + leaf(206, 200, -24, 1.12) + leaf(294, 200, 24, 1.12)
        + g('translate(172 250) rotate(-42)', panicle(182, 36, 1, [PP, '#EDE1FB', PP, PL, '#EDE1FB'])) + g('translate(328 250) rotate(42)', panicle(182, 36, 3, [PP, '#EDE1FB', PP, PL, '#EDE1FB'])) + g('translate(250 246)', panicle(222, 48, 2, [PL, '#8B5FC4', PL, '#8B5FC4', PP])) + bee
        + p(PK, C, 11, D) + ln('M106,262 V478 H394 V262', G, 6) + ln('M116,270 V468 H384 V270', PL, 3) + ln('M104,250 L112,242 L130,256 L152,239 L172,256 L196,241 L218,258 L242,241 L264,258 L288,241 L310,256 L332,240 L352,256 L372,242 L396,252', M, 5)
        + arc('ro78a', 'M116,330 C170,300 330,300 384,330', 'LILACS', 74, 'Algerian, DejaVu Serif, serif', PL, 246, D, 12) + `<text ${lil} fill="${P}" transform="translate(-3 -4)"><textPath href="#ro78a" startOffset="50%" textLength="246" lengthAdjust="spacingAndGlyphs">LILACS</textPath></text>`
        + text('ROCHESTER, N.Y.', 250, 358, 29, RB, GD, 226) + `<ellipse cx="250" cy="421" rx="116" ry="54" fill="${G}" stroke="${D}" stroke-width="5"/>` + falls + `<ellipse cx="250" cy="421" rx="112" ry="50" fill="none" stroke="${C}" stroke-width="3"/>`
        + flip(p('M124,392 c10,-8 20,0 14,10 c-6,8 -16,2 -14,-10 Z M126,458 c10,8 20,0 14,-10 c-6,-8 -16,-2 -14,10 Z', PL, 3, PD));
    } };

  // ---------- Oakland: the woodpecker's pantry ----------
  out['oakland_acorns_1978.png'] = { colors: ['#5E3B1F', '#9DBF3B'], about: 'In the oak woods of the East Bay hills lives a bird that takes acorns even more seriously than the club does. The acorn woodpecker, with its red cap and its clown\'s face, drills a tree full of little holes and hammers one acorn into each. A family shares the pantry, sometimes thousands of acorns in one trunk, and hands it down for generations. The new mark is one big acorn with the keeper of the stores at work inside.',
    svg: () => { const B = '#5E3B1F', BL = '#94643A', BD = '#3A2210', D = '#1D1007', L = '#9DBF3B', LL = '#CFE37A', LD = '#5F7F1C', R = '#B52F14', C = '#FFF7E2', K = '#20202A', KL = '#4A4C60', T = '#C98A4B', TL = '#EDBE82';
      const NUT = 'M74,176 C66,262 92,350 150,410 C186,446 226,456 250,492 C274,456 314,446 350,410 C408,350 434,262 426,176 Z';
      const CUP = 'M42,184 C34,98 122,42 226,38 C228,26 224,16 216,8 L262,4 C266,16 268,26 272,38 C378,42 466,98 458,184 C452,206 430,210 412,204 C330,178 170,178 88,204 C70,210 48,206 42,184 Z';
      const scales = range(6, r => range(15, c => { const x = 24 + c * 34 + (r % 2) * 17, y = 40 + r * 26; return p(`M${x - 17},${y - 10} C${x - 17},${y + 12} ${x - 4},${y + 18} ${x},${y + 22} C${x + 4},${y + 18} ${x + 17},${y + 12} ${x + 17},${y - 10} Z`, (r + c) % 3 ? BL : '#A8774A', 4.5, BD); }));
      const acorn = (x, y, a, s = 1) => g(`translate(${x} ${y}) rotate(${a}) scale(${s})`, p('M-12,-2 C-12,14 -5,22 0,26 C5,22 12,14 12,-2 Z', T, 4.5, D) + ln('M-5,4 C-5,11 -3,15 -1,18', TL, 4) + p('M-15,-1 C-15,-14 15,-14 15,-1 C8,3 -8,3 -15,-1 Z', B, 4.5, D));
      const hole = (x, y, full) => `<ellipse cx="${x}" cy="${y}" rx="17" ry="16" fill="${D}"/>` + (full ? g(`translate(${x} ${y})`, dot(0, 0, 12, T) + f('M-9,-7 C-3,-13 6,-11 9,-6 C4,-8 -3,-8 -9,-7 Z', TL) + dot(0, 1, 3, B)) : '');
      const trunk = p('M292,150 C300,230 296,330 286,500 H470 V150 Z', BL, 9, D) + ln('M322,170 C326,230 318,260 322,300 M318,330 C322,370 314,400 314,440 M366,170 C362,200 368,226 364,246 M362,300 C366,330 358,350 360,380 M404,180 V240 M402,286 V340', B, 6)
        + [[326, 218, 0], [366, 208, 1], [400, 232, 1], [344, 258, 0], [384, 270, 1], [330, 302, 1], [368, 314, 1], [400, 312, 1], [332, 348, 0], [366, 358, 1], [318, 392, 1], [346, 398, 1]].map(q => hole(...q)).join('');
      const sky = f('M60,150 H450 V500 H60 Z', LL) + f('M60,300 C110,262 160,284 200,262 C240,244 280,270 310,262 V500 H60 Z', L) + f('M60,356 C120,322 170,344 220,322 C256,310 280,324 310,318 V500 H60 Z', LD) + range(5, i => { const x = 104 + i * 34, y = [326, 344, 322, 366, 392][i]; return dot(x, y, 13, '#44600F') + dot(x + 12, y + 4, 11, '#44600F'); });
      const tailf = p('M196,356 C190,392 196,424 214,452 L232,444 L244,456 C250,420 250,390 242,352 Z', K, 7, D) + ln('M210,370 C208,394 214,416 222,436 M230,366 C230,390 234,414 240,434', KL, 5);
      const body = p('M176,236 C152,262 146,310 160,344 C172,376 214,386 246,366 C280,342 288,296 276,256 L262,226 Z', C, 8, D) + p('M176,232 C146,262 134,312 146,352 C152,376 172,392 190,404 C206,382 214,352 210,322 C206,296 206,268 214,246 Z', K, 8, D) + ln('M168,268 C156,298 156,330 168,358 M186,274 C178,302 180,334 188,364', KL, 6) + p('M186,316 C178,336 180,352 190,366 L206,346 C210,336 210,326 208,316 Z', C, 4, D)
        + p('M214,244 C228,266 256,270 276,254 L272,236 L216,232 Z', K, 6, D) + ln('M236,282 v14 M254,278 v16 M228,306 v14 M246,306 v16 M264,300 v14 M238,332 v14 M258,328 v12', K, 6);
      const head = p('M168,226 C160,184 184,160 222,160 C250,160 268,178 270,200 L322,214 L270,232 C262,250 236,258 212,254 C190,252 172,244 168,226 Z', K, 8, D)
        + f('M262,186 C246,184 238,196 244,206 C228,226 206,226 194,218 C200,240 226,246 244,234 C256,226 264,212 268,202 Z', C) + p('M168,210 C160,178 184,154 220,156 C240,156 254,166 260,178 C244,174 232,184 226,194 C206,186 184,194 168,210 Z', R, 6, D) + ln('M184,184 C194,172 208,168 224,168', '#E8674A', 6)
        + p('M266,196 L318,212 L266,226 C260,216 260,206 266,196 Z', '#5A5A66', 6, D) + dot(236, 206, 11.5, C, 4.5, D) + dot(238, 206, 5.2, D);
      const FT = 'M262,336 C280,326 296,326 306,334 M268,346 C284,340 298,344 304,352';
      const bird = tailf + body + ln(FT, D, 13) + ln(FT, '#9A9AA8', 6) + head + acorn(330, 206, -78, 1.05);
      return box(36, 0, 428, 498) + p(NUT, T, 14, D) + clip('oa78n', NUT, sky + trunk + g('translate(0 18)', bird) + f('M60,160 H440 V214 C340,186 160,186 60,214 Z', D, ' opacity=".35"')) + p(NUT, 'none', 7, TL)
        + p(CUP, B, 12, D) + clip('oa78c', CUP, scales + ln('M214,8 V40', BD, 6)) + f('M46,186 C40,148 58,118 90,96 C180,62 320,62 410,96 C442,118 460,148 454,186 C446,202 428,204 412,198 C330,172 170,172 88,198 C72,204 54,202 46,186 Z', BD) + p(CUP, 'none', 9, D)
        + arc('oa78o', 'M116,110 C180,84 320,84 384,110', 'OAKLAND', 27, RB, LL, 176, '', 0) + arc('oa78a', 'M66,186 C146,140 354,140 434,186', 'ACORNS', 73, CO, C, 318, D, 9);
    } };

  // ---------- Chihuahua: the Centaur of the North ----------
  out['chihuahua_revolucionarios_1978.png'] = { colors: ['#4F5A2A', '#B3261E'], about: 'Pancho Villa\'s cavalry rode out of Chihuahua, and he seemed so much at home in the saddle that people called him El Centauro del Norte, the Centaur of the North. The new mark takes them at their word and gallops him through a loaded cartridge belt, with a bat where his carbine would be. The black shapes with their gouged white lines are drawn like the linocuts that Mexico\'s printmakers made of the heroes of the Revolution.',
    svg: () => { const O = '#4F5A2A', OL = '#7E8C49', OD = '#333B18', R = '#B3261E', Y = '#FFEA01', YB = '#E9B82A', YL = '#FFE98A', K = '#17120D', C = '#FFF6DF', S = '#C98757', H = '#D9A860';
      const cx = 250, cy = 250;
      const cart = a => g(`rotate(${a} ${cx} ${cy})`, p(`M${cx - 8.5},${cy - 184} V${cy - 216} C${cx - 7},${cy - 228} ${cx - 3},${cy - 234} ${cx},${cy - 236} C${cx + 3},${cy - 234} ${cx + 7},${cy - 228} ${cx + 8.5},${cy - 216} V${cy - 184} Z`, YB, 4.5, K) + ln(`M${cx - 3},${cy - 190} V${cy - 214}`, YL, 3.5) + f(`M${cx - 6},${cy - 216} H${cx + 6} C${cx + 5},${cy - 226} ${cx + 2},${cy - 231} ${cx},${cy - 233} C${cx - 2},${cy - 231} ${cx - 5},${cy - 226} ${cx - 6},${cy - 216} Z`, '#B9793B'));
      const ring = dot(cx, cy, 240, K) + dot(cx, cy, 233, OD) + range(7, i => cart(57 + i * 7.6) + cart(-57 - i * 7.6)) + dot(cx, cy, 201, 'none', 9, '#6B4420');
      const seg = (a0, a1) => { const r = v => (v - 90) * Math.PI / 180, big = a1 - a0 > 180 ? 1 : 0; return `M${pol(cx, cy, 234, r(a0))} A234,234 0 ${big} 1 ${pol(cx, cy, 234, r(a1))} L${pol(cx, cy, 177, r(a1))} A177,177 0 ${big} 0 ${pol(cx, cy, 177, r(a0))} Z`; };
      const plates = p(seg(-50, 50), O, 6, K) + p(seg(110, 250), O, 6, K);
      const sun = range(24, i => f(`M${cx},${cy - 10} L${pol(cx, cy - 10, 230, i * Math.PI / 12 - .075)} L${pol(cx, cy - 10, 230, i * Math.PI / 12 + .075)} Z`, Y));
      const field = f('M60,60 H440 V440 H60 Z', R) + sun + dot(cx, cy - 10, 104, Y) + f('M60,360 L104,322 L132,340 L168,306 L206,338 L250,318 L296,342 L340,304 L372,334 L402,318 L440,350 V440 H60 Z', OD) + ln('M104,322 l10,22 M168,306 l-10,24 M168,306 l14,22 M340,304 l-12,26 M340,304 l12,18', OL, 4) + f('M60,376 C140,364 350,364 440,376 V440 H60 Z', K);
      const cut = (d, w = 4) => ln(d, C, w);
      const TAIL = 'M150,262 C112,240 78,252 58,284 C46,298 36,306 20,308 C34,320 52,322 66,316 C60,326 52,332 40,336 C70,344 98,332 110,312 C116,300 128,294 150,296 Z';
      const HL1 = 'M150,288 C132,312 132,330 148,346 C152,358 142,372 132,384 L126,398 H160 L162,388 C172,374 180,358 178,342 C190,336 206,326 212,308 Z';
      const HL2 = 'M196,300 C206,322 222,332 240,336 C244,350 236,368 226,382 L222,398 H254 L256,384 C266,368 274,350 270,328 C262,308 246,296 230,290 Z';
      const FL1 = 'M292,226 C322,230 348,226 366,212 C384,218 392,236 394,254 L404,264 L388,284 L372,270 L376,258 C374,248 368,242 360,240 C340,254 312,264 290,262 Z';
      const FL2 = 'M296,240 C326,252 350,258 374,254 L392,274 C396,290 386,306 376,316 L374,332 L350,328 L354,310 C362,302 366,294 364,284 C340,290 308,286 288,270 Z';
      const BODY = 'M146,286 C140,258 158,238 188,232 C222,228 240,216 254,196 L318,194 C326,214 324,238 312,256 C296,282 268,296 236,304 C200,314 154,322 146,286 Z';
      const TORSO = 'M250,212 C246,184 246,158 256,142 C272,130 306,130 320,142 C328,160 326,188 322,214 C300,224 272,224 250,212 Z';
      const ARM = 'M314,144 C338,142 354,152 366,164 L388,150 L400,166 L372,190 C358,194 338,184 322,178 Z';
      const belts = p('M262,136 L326,196 L322,214 L250,150 Z', YB, 5, K) + p('M316,136 L250,194 L250,214 L326,152 Z', YB, 5, K) + ln('M268,146 l-7,9 M280,157 l-7,9 M304,179 l-7,9 M316,190 l-7,9 M308,148 l7,9 M296,158 l7,9 M272,179 l7,9 M260,189 l7,9', K, 4);
      const bat = g('rotate(-62 392 156)', p('M352,150 L396,149 C430,142 462,138 492,142 C508,146 508,166 492,170 C462,174 430,170 396,163 L352,162 C346,166 342,162 342,156 C342,150 346,146 352,150 Z', H, 7, K) + ln('M430,149 C452,146 472,146 488,149', C, 4));
      const FACE = 'M262,104 C260,130 270,148 290,150 C310,148 320,130 318,104 Z';
      const HAT = 'M202,98 C214,120 246,112 266,106 C284,102 298,102 316,106 C338,112 368,116 378,92 C366,96 346,92 330,86 C326,58 314,44 304,40 C296,48 286,48 278,40 C266,44 254,60 252,88 C234,96 214,100 202,98 Z';
      const face = p(FACE, S, 6, K) + f('M262,102 H318 V116 C300,110 280,110 262,116 Z', K) + ln('M274,121 h9 M298,121 h9', K, 6) + p('M290,131 C280,124 266,130 260,142 C272,144 282,142 290,137 C298,142 308,144 320,142 C314,130 300,124 290,131 Z', K, 3, K);
      const hat = p(HAT, H, 7, K) + ln('M252,88 C276,78 306,78 330,86', R, 8) + ln('M214,104 C236,106 254,98 268,95 M368,101 C350,102 332,96 316,95', C, 4) + ln('M268,62 C264,70 262,74 262,78', C, 4);
      const H6 = [TAIL, HL1, HL2, FL1, FL2, BODY];
      const horse = [...H6, TORSO, ARM].map(d => p(d, K, 15, C)).join('') + H6.map(d => f(d, K)).join('')
        + cut('M132,268 C104,262 84,276 72,298 M136,280 C112,280 98,294 90,314') + cut('M168,252 C156,262 154,278 160,292 M182,250 C170,262 170,280 176,296 M198,246 C190,258 190,270 194,282', 4.5) + cut('M214,244 C228,242 244,236 254,226 M212,258 C232,256 252,248 264,236 M214,272 C238,270 260,260 276,246') + cut('M154,318 C150,326 154,334 162,340 M240,310 C250,318 256,326 256,336 M320,246 C336,242 350,236 360,226 M316,264 C334,272 352,274 368,268')
        + cut('M130,394 h28 M226,394 h26 M388,272 l8,-8 M356,324 l16,4');
      const torso = p(TORSO, O, 6, K) + ln('M262,204 V176 M310,204 V178', OL, 5) + belts + p('M250,206 C272,218 300,218 322,208 L322,222 C300,232 272,232 250,220 Z', R, 5, K);
      const lead = p('M262,150 C240,156 226,172 222,192 C230,204 246,204 254,196 C254,186 262,178 270,176 Z', O, 6, K) + dot(238, 200, 11, S, 5, K);
      const arm = p(ARM, O, 6, K) + ln('M326,158 C342,158 352,166 366,176', OL, 5);
      return box(10, 10, 480, 480) + ring + dot(cx, cy, 181, K) + `<clipPath id="ch78f"><circle cx="${cx}" cy="${cy}" r="174"/></clipPath><g clip-path="url(#ch78f)">${field}</g>` + plates
        + arc('ch78t', `M${cx - 191},${cy} A191,191 0 0 1 ${cx + 191},${cy}`, 'CHIHUAHUA', 43, RB, Y, 276, K, 7) + arc('ch78b', `M${cx - 220},${cy} A220,220 0 0 0 ${cx + 220},${cy}`, 'REVOLUCIONARIOS', 43, RB, C, 436, K, 7)
        + g('translate(28 44) scale(.875)', horse + torso + lead + bat + arm + dot(394, 160, 13, S, 5, K) + face + hat);
    } };

  // ---------- All-Star Game 1978: the Pineapple Gates ----------
  out['allstar_1978.png'] = { colors: ['#243B78', '#F08FA0'], about: 'Charleston hosts the 1978 All-Star Game and leaves the gate open. The frame is a gatepost with a pineapple on top, the old sign of welcome. The best known pair stands at 14 Legare Street, put up in the early 1800s for the merchant George Edwards, and everybody calls them the Pineapple Gates, though the finials are said to be Italian pine cones. The two iron stars on the wall are Charleston\'s own as well: after the earthquake of August 31, 1886, builders ran long iron rods through cracked houses and held the walls with plates on the ends, and some of the plates are stars. Yellow jessamine, the flower of South Carolina, climbs the brick.',
    svg: () => { const N = '#243B78', NL = '#5673B8', D = '#0E1836', P = '#F08FA0', PL = '#FFC2CB', PD = '#C45F74', G = '#008253', GL = '#4DBB8C', GD = '#00533A', Y = '#F4B93A', YL = '#FFE08A', YD = '#B57718', B = '#A9492F', BL = '#C96A4A', C = '#FFF8E8', M = '#DCD0B8', K = '#2A2C36';
      const FR = 'M250,96 C306,96 336,140 334,188 C332,232 304,262 250,264 C196,262 168,232 166,188 C164,140 194,96 250,96 Z';
      const dia = range(9, r => range(9, c => { const x = 250 + (c - 4) * 40 + (r % 2) * 20, y = 92 + r * 22; return p(`M${x},${y - 22} L${x + 20},${y} L${x},${y + 22} L${x - 20},${y} Z`, (r + c) % 3 ? Y : '#E7A42B', 5, YD) + ln(`M${x - 8},${y - 2} L${x},${y - 11}`, YL, 4) + ln(`M${x},${y - 1} L${x},${y + 8}`, G, 5); }));
      const lf = (a, h, w, c) => g(`translate(250 108) rotate(${a})`, p(`M${-w},0 C${-w * 1.3},${-h * .5} ${-w * .4},${-h * .8} 0,${-h} C${w * .4},${-h * .8} ${w * 1.3},${-h * .5} ${w},0 Z`, c, 7, D) + ln(`M0,-14 V${-h * .7}`, GL, 4));
      const crown = [-72, 72, -50, 50].map(a => lf(a, 86, 14, GD)).join('') + [-34, 34, -17, 17].map(a => lf(a, 100, 15, G)).join('') + lf(0, 106, 17, G) + [-26, 26].map(a => lf(a, 58, 13, GL)).join('') + lf(0, 58, 13, '#7FD6AE');
      const WALL = 'M20,492 V338 H36 C96,336 132,326 146,300 H354 C368,326 404,336 464,338 H480 V492 Z', PIER = 'M150,306 H350 V420 H150 Z';
      const brick = range(7, r => range(8, c => `<rect x="${134 + c * 32 - (r % 2) * 16}" y="${312 + r * 16}" width="29" height="13" fill="${(r * 3 + c) % 4 ? B : BL}"/>`));
      const cap = p('M176,264 H324 L334,282 H166 Z', C, 7, D) + p('M138,282 H362 V304 H138 Z', C, 8, D) + ln('M146,299 H354', M, 5) + p('M150,304 H350 V314 H150 Z', M, 5, D);
      const iron = (x, y) => p(Array.from({ length: 10 }, (_, i) => (i ? 'L' : 'M') + pol(x, y, i % 2 ? 15 : 35, -Math.PI / 2 + i * Math.PI / 5)).join('') + 'Z', K, 7, D) + range(5, i => ln(`M${x},${y} L${pol(x, y, 25, -Math.PI / 2 + i * Math.PI * .4)}`, '#7C819A', 4)) + dot(x, y, 9.5, '#5B5F74', 4.5, D) + ln(`M${x - 4},${y} h8`, C, 3);
      const fl = (x, y, s, a) => g(`translate(${x} ${y}) rotate(${a}) scale(${s})`, range(5, i => `<ellipse cx="0" cy="-11" rx="8" ry="10" transform="rotate(${i * 72})" fill="${Y}" stroke="${D}" stroke-width="4"/>`) + dot(0, 0, 6, YL) + dot(0, 0, 3, YD));
      const lv = (x, y, a) => g(`translate(${x} ${y}) rotate(${a})`, p('M0,0 C-10,-8 -9,-24 0,-34 C9,-24 10,-8 0,0 Z', G, 4.5, D) + ln('M0,-6 V-22', GL, 3));
      const V = 'M166,428 C130,408 186,378 152,352 C130,332 150,312 158,296 C162,284 146,276 142,266';
      const vine = ln(V, D, 11) + ln(V, GD, 5) + lv(150, 404, -70) + lv(170, 384, 70) + lv(140, 338, -80) + lv(158, 322, 70) + lv(144, 268, -40) + lv(150, 280, 60) + lv(160, 418, 80) + fl(146, 372, 1, 0) + fl(168, 350, .9, 30) + fl(138, 306, 1, 20) + fl(156, 412, .85, 12) + fl(132, 262, .85, 0);
      return box(14, 0, 472, 498) + p('M190,262 H310 V270 H190 Z', C, 6, D) + p(WALL, P, 13, D) + clip('al78w', WALL, f('M0,280 H500 V500 H0 Z', P) + ln('M22,352 C96,350 138,344 156,312', PL, 8) + ln('M478,352 C404,350 362,344 344,312', PL, 8) + ln('M60,408 h26 M400,408 h30 M36,372 h14 M452,372 h12', PD, 4)) + p(PIER, '#E9C9B0', 7, D) + clip('al78p', PIER, brick)
        + iron(84, 384) + iron(416, 384) + crown + p(FR, Y, 9, D) + clip('al78f', FR, dia + f('M306,90 C340,150 336,230 262,268 H350 V90 Z', YD, ' opacity=".28"')) + p(FR, 'none', 8, D) + [-14, 14].map(a => lf(a, 44, 11, G)).join('') + cap + flip(vine)
        + p('M186,326 H314 V410 H186 Z', N, 7, D) + ln('M193,333 H307 V403 H193 Z', P, 2.5) + text('ALL-STAR', 250, 363, 27, RB, C, 104) + text('GAME', 250, 393, 27, RB, YL, 82)
        + p('M14,424 H486 V492 H14 Z', N, 9, D) + ln('M24,433 H476', NL, 4) + text('CHARLESTON', 176, 474, 42, CO, C, 286) + text('1978', 402, 474, 42, CO, P, 118);
    } };
  return out;
};
