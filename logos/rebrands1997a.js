// 1997: Philadelphia, Accra, Busan and Nagoya redrawn (Franklin in a fireman's helmet, a spider with a star for a back, a
// gull diving over its own name in Hangul, the castle's golden shachi face to face).
// `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const el = (x, y, rx, ry, fill, w = 0, stroke = 'none', a = 0) => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(rx)}" ry="${n1(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${a ? ` transform="rotate(${n1(a)} ${n1(x)} ${n1(y)})"` : ''}/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const at = (x, y, a, s, inner) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${s})">${inner}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const mirror = s => `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const both = s => s + mirror(s);
  const text = (x, y, size, fill, fam, t, len, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle" textLength="${len}" lengthAdjust="spacingAndGlyphs"${extra}>${t}</text>`;
  const path = (id, d) => `<path id="${id}" d="${d}" fill="none"/>`;
  const on = (id, size, fill, fam, t, len, extra = '') => `<text font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}><textPath href="#${id}" startOffset="50%" textLength="${len}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text>`;
  const polar = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)];
  // A smooth curve through points, sampled, and a tapered limb along it
  const curve = (pts, k = 10) => { const q = [pts[0], ...pts, pts[pts.length - 1]], r = [];
    for (let i = 1; i < q.length - 2; i++) for (let j = 0; j < k; j++) { const t = j / k, [a, b, c, d] = [q[i - 1], q[i], q[i + 1], q[i + 2]];
      r.push([0, 1].map(m => .5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t * t + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t ** 3))); }
    return r.concat([pts[pts.length - 1]]); };
  const edges = (pts, w0, w1) => { const c = curve(pts), L = [], R = [];
    c.forEach(([x, y], i) => { const a = c[Math.max(0, i - 1)], b = c[Math.min(c.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, w = (w0 + (w1 - w0) * i / (c.length - 1)) / 2;
      L.push([x - dy / l * w, y + dx / l * w]); R.push([x + dy / l * w, y - dx / l * w]); });
    return [c, L, R]; };
  const poly = q => 'M' + q.map(v => v.map(n1).join(',')).join(' L');
  const limb = (pts, w0, w1) => { const [, L, R] = edges(pts, w0, w1); return poly(L.concat(R.reverse())) + ' Z'; };
  out['philadelphia_phillies_1997.png'] = { colors: ['#BA0C2F', '#FFFFFF'],
    about: 'In December 1736 Benjamin Franklin and a group of fellow citizens formed the Union Fire Company, the first volunteer fire company in Philadelphia. About 1850 Charles Washington Wright painted him dressed for the job, in a fire helmet of a kind that was not invented until long after he died. The 1997 crest picks up from there: Franklin in his spectacles and a red helmet, a brass eagle holding the front shield and a 1 on it for the first company, with the club\'s name on a stitched belt.',
    svg: () => { const R = '#BA0C2F', RD = '#860620', RDD = '#56031A', RL = '#E2415C', RLL = '#F58A99', W = '#FFFFFF', WD = '#DCDDE3', H = '#C3C6CF', HD = '#8D92A0', HL = '#EEF0F4', K = '#1C0A10', F = '#EDB893', FD = '#C98560', FL = '#F9D5B8', B = '#E3AF45', BD = '#A8741E', BL = '#F8DC8E', FN = "'Franklin Gothic Heavy', 'Arial Black', sans-serif";
      const DOME = 'M112,214 C104,120 158,40 236,28 C300,26 340,76 352,204 C270,190 190,194 112,214 Z';
      const BRIM = 'M358,186 C300,174 220,176 160,190 C98,204 36,236 -6,290 C-14,304 -2,312 12,306 C62,282 118,256 184,244 C256,232 340,232 402,240 C424,240 426,222 410,210 C396,200 378,190 358,186 Z';
      const PLATE = 'M322,196 C316,150 306,104 292,64 C306,42 324,46 334,34 C350,42 372,34 388,50 C400,100 408,150 408,204 C382,216 346,212 322,196 Z';
      const HAIR = 'M146,238 C120,262 128,290 108,312 C88,334 100,352 82,372 C62,392 66,410 52,424 L60,446 H300 C312,424 296,402 304,382 C312,362 292,344 300,322 C306,300 292,270 280,232 Z';
      const FACE = 'M234,226 L396,232 C404,246 402,256 396,264 C406,282 428,300 440,318 C444,332 428,338 408,336 C416,342 418,350 412,356 C416,362 414,370 406,374 C416,388 414,408 390,416 C360,428 326,426 306,412 L300,452 H214 Z';
      const COAT = 'M96,470 C110,424 160,402 214,404 L300,410 C350,412 384,430 400,470 Z';
      const BELT = 'M10,434 C160,408 340,408 490,434 C498,436 500,442 500,450 V506 C500,516 494,520 484,518 C340,494 160,494 16,518 C6,520 0,516 0,506 V450 C0,440 2,436 10,434 Z';
      const EAGLE = 'M196,34 C206,16 222,8 238,8 C230,-4 232,-18 242,-28 C254,-10 272,-6 286,2 C286,-14 300,-26 318,-24 C330,-24 338,-18 342,-10 C358,-8 366,6 358,26 C352,16 344,12 334,14 C330,28 318,40 302,42 C268,48 226,46 196,34 Z';
      const all = [DOME, BRIM, PLATE, EAGLE, HAIR, FACE, COAT, BELT], sil = (c, w) => all.map(d => p(d, c, w, c)).join('');
      return box(-30, -46, 550, 588) + sil(K, 38) + sil(W, 24) + sil(K, 9)
        + p(COAT, R, 9, K)
        + p('M262,396 L310,404 C330,420 326,440 318,452 H236 Z', W, 7, K) + ln('M284,412 C290,424 288,436 284,446 M304,416 C308,426 306,438 302,446', H, 5)
        + p(FACE, F, 9, K) + clip('ph97f', FACE, p('M224,226 H290 C300,300 284,350 318,384 C346,408 380,398 402,380 V460 H200 Z', FD) + p('M340,222 H404 V244 C380,252 350,250 330,244 Z', FD) + p('M394,270 C406,288 422,302 432,318 L412,322 C402,306 394,292 388,276 Z', FL) + p('M318,318 C330,300 358,302 364,318 C360,334 330,338 318,318 Z', '#E79A7E'))
        + ln('M408,335 C394,336 386,326 392,314', K, 6) + ln('M411,356 C394,360 374,358 360,346 C355,340 355,333 360,328', K, 6.5) + ln('M402,378 C394,382 386,382 380,378', FD, 5) + ln('M322,398 C338,410 360,414 380,408', '#A9643F', 5)
        + p('M326,250 C346,234 378,236 396,252 L392,263 C372,251 350,252 330,263 Z', H, 6, K)
        + p(HAIR, H, 9, K) + clip('ph97h', HAIR, p('M146,238 C120,262 128,290 108,312 C88,334 100,352 82,372 C62,392 66,410 52,424 L60,450 H136 C120,420 156,404 146,376 C138,350 176,334 164,304 C158,280 184,262 178,236 Z', HD)
          + [[204, 22], [254, 20]].map(([x, w]) => p(`M${x},236 C${x + 14},262 ${x - 14},284 ${x - 4},306 C${x + 8},328 ${x - 24},346 ${x - 12},372 C${x},394 ${x - 26},412 ${x - 14},446 H${x + w - 14} C${x + w - 24},414 ${x + w + 2},394 ${x + w - 10},370 C${x + w - 20},346 ${x + w + 10},328 ${x + w - 2},306 C${x + w - 12},284 ${x + w + 14},262 ${x + w},236 Z`, HL)).join('')
          + [184, 236].map(x => ln(`M${x},238 C${x + 14},262 ${x - 16},284 ${x - 6},306 C${x + 8},328 ${x - 26},346 ${x - 14},372 C${x - 2},394 ${x - 28},412 ${x - 16},446`, K, 5)).join('') + ln('M146,290 C150,312 122,330 126,352 C130,372 104,392 108,416', K, 5)) + p(HAIR, 'none', 9, K)
        + ln('M262,280 L334,284', K, 11) + ln('M262,280 L334,284', B, 5)
        + el(360, 286, 23, 25, W, 12, K) + el(360, 286, 23, 25, '#F4F8FF', 5.5, B) + dot(367, 281, 8, K) + dot(370, 278, 2.6, W) + p('M341,274 C350,266 372,266 380,276 L379,267 C368,258 350,259 341,268 Z', K) + ln('M339,294 H381', BD, 4)
        + p(DOME, R, 9, K) + clip('ph97d', DOME, p('M112,214 C104,120 158,40 236,28 C180,70 160,140 172,220 H100 Z', RD) + p('M236,28 C262,30 280,40 290,58 C304,100 314,150 318,200 H292 C290,130 270,70 236,28 Z', RL)
          + ln('M236,28 C176,70 156,140 164,204 M236,28 C222,80 214,140 222,196 M236,28 C262,76 280,140 284,196', K, 15) + ln('M236,28 C176,70 156,140 164,204 M236,28 C222,80 214,140 222,196 M236,28 C262,76 280,140 284,196', RL, 6.5) + ln('M136,150 C144,112 162,80 186,58', RLL, 6)) + p(DOME, 'none', 9, K)
        + p(BRIM, R, 9, K) + clip('ph97b', BRIM, p('M-10,310 C60,266 130,236 200,226 C280,216 360,220 424,232 V250 H0 Z', RD) + ln('M8,284 C52,238 110,212 166,200 C226,186 300,184 354,196', RLL, 5)) + p(BRIM, 'none', 9, K)
        + p(PLATE, W, 9, K) + clip('ph97p', PLATE, p('M380,30 H420 V220 H396 C396,150 392,90 380,30 Z', WD)) + p(PLATE, 'none', 9, K) + ln('M334,190 C328,150 320,108 308,70 C318,58 328,60 336,50 C350,56 364,52 376,60 C386,104 392,148 394,192 C374,198 350,196 334,190 Z', R, 4.5)
        + `<g transform="translate(354 128) rotate(-8) skewY(3)">${p('M-20,-34 L4,-56 H18 V34 H30 V52 H-26 V34 H-12 V-24 L-20,-18 Z', R, 6, K)}${p('M10,-50 H15 V34 H27 V48 H18 V40 H10 Z', RD)}</g>`
        + p(EAGLE, B, 9, K) + clip('ph97e', EAGLE, p('M196,34 C230,38 270,34 300,20 C316,18 330,24 330,44 H196 Z', BD) + p('M242,-28 C254,-10 272,-6 286,2 C284,10 262,8 246,2 C238,-6 236,-18 242,-28 Z', BL) + p('M292,0 C296,-14 312,-22 330,-18 C318,-12 304,-8 298,8 Z', BL) + ln('M214,28 C230,16 248,14 266,18 M240,32 C254,24 268,22 284,24 M244,4 C258,10 272,10 286,4', K, 4.5)) + ln('M334,14 C330,4 334,-4 342,-10', K, 4.5) + dot(319, -4, 6, W, 3.5, K) + dot(321, -4, 3, K) + ln('M306,-14 L328,-8', K, 5)
        + p(BELT, R, 10, K) + clip('ph97t', BELT, p('M-4,500 C160,474 340,474 504,500 V530 H-4 Z', RD)) + ln('M14,447 C160,422 340,422 486,447', RLL, 4, ' stroke-dasharray="12 8"') + ln('M14,506 C160,482 340,482 486,506', RLL, 4, ' stroke-dasharray="12 8"') + p(BELT, 'none', 10, K)
        + path('ph97w', 'M10,496 C160,471 340,471 490,496') + `<g transform="translate(4 5)">${on('ph97w', 68, RDD, FN, 'PHILLIES', 420, halo(RDD, 12))}</g>` + on('ph97w', 68, W, FN, 'PHILLIES', 420, halo(K, 10)); } };

  out['accra_black_stars_1997.png'] = { colors: ['#000000', '#FFEA01'],
    about: 'In the old Akan stories the sky god Nyame owned every tale in the world, and Ananse the spider got them from him by catching a python, a leopard, a swarm of hornets and a dwarf. The tales are still called anansesem, spider stories. A legend at Bonwire says kente began there too, when two men copied a spider at its web. The 1997 crest makes the spider the club: its back is the black star, the web behind it is gold, and the name runs along a strip of cloth in the club\'s two colors.',
    svg: () => { const K = '#0B0A08', K2 = '#26231C', K3 = '#4A4536', K4 = '#8A8160', Y = '#FFEA01', YD = '#F2B900', YDD = '#C27E00', YL = '#FFF79A', W = '#FFFDF0', FN = "'Showcard Gothic', 'Arial Black', sans-serif";
      const C = [250, 226], N = 12, A = i => i * 30 - 90;
      const webAt = (r, sag) => { let d = ''; for (let i = 0; i <= N; i++) { const q = polar(C[0], C[1], r, A(i)); if (!i) d = `M${q.map(n1)}`; else { const m = polar(C[0], C[1], r * sag, A(i) - 15); d += ` Q${m.map(n1)} ${q.map(n1)}`; } } return d + ' Z'; };
      const WEB = webAt(246, .8);
      const star = (r, k, cy = 196, round = 12) => { const v = range(10, i => polar(250, cy, i % 2 ? r * k : r, -90 + i * 36).map(n1).join(',') + ' ').trim().split(' ').map(s => s.split(',').map(Number)); let d = ''; v.forEach((q, i) => { if (i % 2) d += ` L${q}`; else { const a = v[(i + 9) % 10], b = v[(i + 1) % 10], t = (o) => { const L = Math.hypot(o[0] - q[0], o[1] - q[1]); return [q[0] + (o[0] - q[0]) * round / L, q[1] + (o[1] - q[1]) * round / L].map(n1); }; d += `${i ? ' L' : 'M'}${t(a)} Q${q} ${t(b)}`; } }); return d + ' Z'; };
      const ST = star(134, .5), HEAD = 'M250,254 C290,254 306,282 302,312 C298,346 276,362 250,362 C224,362 202,346 198,312 C194,282 210,254 250,254 Z';
      const LEGS = [[[214, 280], [150, 214], [96, 96], [92, 22]], [[208, 296], [130, 262], [50, 200], [2, 120]], [[208, 316], [130, 306], [44, 316], [-8, 390]], [[218, 338], [168, 346], [116, 374], [100, 428]]];
      const seg = (a, b, w0, w1) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), nx = -dy / l, ny = dx / l, q = (o, w) => [o[0] + nx * w, o[1] + ny * w].map(n1), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], wm = Math.max(w0, w1) * 1.12; return `M${q(a, w0)} Q${q(m, wm)} ${q(b, w1)} L${q(b, -w1)} Q${q(m, -wm)} ${q(a, -w0)} Z`; };
      const WID = [[15, 11], [13, 9], [9, 2]];
      const legSil = (c, w) => both(LEGS.map(L => WID.map(([a, b], i) => p(seg(L[i], L[i + 1], a, b), c, w, c)).join('') + [1, 2].map(i => dot(L[i][0], L[i][1], 12 - i, c, w, c)).join('')).join(''));
      const legArt = LEGS.map(L => WID.map(([a, b], i) => { const P = L[i], Q = L[i + 1], u = t => [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t]; return p(seg(P, Q, a, b), i ? K2 : K, 5, K) + ln(poly([u(.24), u(.76)]), i === 2 ? K3 : K3, i === 2 ? 3 : 6) + (i < 2 ? p(seg(u(.8), u(.93), b * 1.05, b), Y) : ''); }).join('') + [1, 2].map(i => dot(L[i][0], L[i][1], 11 - i, K2, 5, K) + dot(L[i][0] - 2, L[i][1] - 3, 3, K4)).join('')).join('');
      const PL = 'M40,426 H460 L476,440 V520 L460,534 H40 L24,520 V440 Z';
      const sil = (c, w) => p(WEB, c, w, c) + legSil(c, w) + p(PL, c, w, c);
      const weave = range(14, i => { const x = 24 + i * 32.3; return `<rect x="${n1(x)}" y="426" width="32.3" height="108" fill="${i % 2 ? YD : K}"/>` + range(5, k => `<rect x="${n1(x + 5)}" y="${430 + k * 21}" width="22.3" height="9" fill="${i % 2 ? K : (k % 2 ? YD : Y)}"/>`); });
      return box(-36, -48, 572, 606) + sil(K, 38) + sil(W, 24) + sil(K, 9)
        + p(WEB, Y, 9, K) + clip('ac97w', WEB, dot(C[0], C[1], 250, YD) + p(webAt(196, .82), Y) + p(webAt(128, .84), YL))
        + range(N, i => ln(poly([C, polar(C[0], C[1], 246, A(i))]), YDD, 5)) + [214, 180, 146, 112].map(r => ln(webAt(r, .84), YDD, 4.5)).join('') + ln(WEB, K, 9)
        + legSil(Y, 13) + legSil(K, 5) + both(legArt)
        + p(ST, K, 22, Y) + p(ST, K, 9, K) + p(star(120, .5), K2) + p(star(100, .5, 194), K) 
        + clip('ac97s', star(120, .5), p('M250,60 L232,140 C180,150 150,152 122,158 L190,206 L120,150 L220,130 Z', K3) + ln('M146,166 L214,164 L236,102', K4, 7))
        + [[250, 122], [180, 176], [320, 176]].map(([x, y]) => { const a = Math.atan2(y - 196, x - 250) * 180 / Math.PI; return el(x, y, 13, 6.5, Y, 0, 'none', a); }).join('') + p(star(34, .5, 198, 4), Y) 
        + p(HEAD, K, 18, Y) + p(HEAD, K2, 6, K) + clip('ac97h', HEAD, p('M198,312 C194,282 210,254 250,254 C290,254 306,282 302,312 C290,290 270,282 250,282 C230,282 210,290 198,312 Z', K3))
        + both(p('M240,348 C246,368 240,392 222,402 C210,392 210,366 222,350 Z', K2, 6, K) + p('M236,378 C238,396 232,412 224,420 C216,410 214,396 218,384 Z', W, 5, K) + p('M200,302 C214,306 232,314 242,328 C232,340 212,336 204,324 C200,316 198,310 200,302 Z', Y, 6, K) + dot(224, 323, 5.5, K) + dot(212, 288, 6.5, Y, 3, K) + dot(236, 296, 7.5, Y, 3, K))
        + p(PL, K, 10, K) + clip('ac97p', PL, weave) + `<rect x="24" y="446" width="452" height="68" fill="${K}"/>` + ln('M24,447 H476 M24,513 H476', Y, 5) + p(PL, 'none', 10, K)
        + text(250, 500, 54, Y, FN, 'BLACK STARS', 418, halo(Y, 1)); } };

  out['busan_seagulls_1997.png'] = { colors: ['#FF6600', '#E6E6E6'],
    about: 'The 1997 crest writes the club\'s nickname the way its own fans say it: 갈매기, galmaegi, seagull, in square-cut Hangul, with the English cut down to the city\'s name. A pop song called Busan Galmaegi came out in 1982 and became the one a whole ballpark sings here. The gull sweeps in low over the letters with the sun behind it, orange like the club.',
    svg: () => { const O = '#FF6600', OD = '#C84300', ODD = '#7E2700', OL = '#FF9A4D', S = '#E6E6E6', SD = '#B4BAC2', W = '#FFFFFF', M = '#7E8995', MD = '#56606C', ML = '#A9B2BC', K = '#15191F', B = '#2A3038', FN = "'Arial Black', sans-serif";
      // near wing (left, up), far wing (right, up), body diving to the lower right
      const NEAR = 'M306,214 C262,196 232,158 206,104 C176,60 116,18 34,-16 C44,6 50,14 62,26 C46,24 32,20 18,14 C32,40 46,54 66,68 C52,70 40,68 28,64 C46,92 66,106 92,116 C80,122 70,122 60,122 C84,146 108,156 134,160 C126,168 120,170 112,174 C142,192 164,196 184,196 C182,204 178,208 174,214 C206,246 250,258 288,250 C320,244 340,226 344,204 C330,212 318,216 306,214 Z';
      const FAR = 'M300,208 C306,150 330,100 372,58 C404,26 446,2 500,-20 C494,0 488,12 480,22 C492,20 500,18 508,14 C500,36 490,50 476,64 C486,64 492,62 500,60 C488,84 472,98 454,108 C462,112 468,112 474,112 C456,134 438,144 420,150 C426,156 430,158 436,160 C414,180 394,188 372,196 L340,226 Z';
      const BODY = 'M92,274 C142,236 204,210 264,198 C318,190 350,196 380,206 C420,204 450,232 446,268 C442,294 416,304 390,298 C352,322 276,328 214,308 C180,298 150,298 124,306 Z';
      const TAIL = 'M150,250 C118,250 74,258 40,276 L64,284 L46,300 L78,302 L70,320 C110,316 150,308 180,300 Z';
      const BEAK = 'M430,226 C456,222 484,232 498,250 C504,262 502,276 494,286 C488,278 480,276 470,277 C454,279 440,277 430,272 Z';
      const SUN = 'M250,40 A150,150 0 1 1 249.9,40 Z';
      const sq = (d, c, w, e = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="miter" stroke-linecap="butt"${e}/>`;
      // 갈 매 기, drawn as square strokes
      const G = ['M0,8 H78 C78,28 70,44 50,58', 'M112,-8 V64 M112,28 H146', 'M14,80 H112 V109 H14 V138 H124',
        'M176,16 H234 V110 H176 Z', 'M268,-2 V142 M308,-8 V146 M268,64 H308',
        'M350,14 H420 C418,68 396,108 346,130', 'M458,-8 V146'].join(' ');
      const word = (c, w, dx = 0, dy = 0, j = 'miter') => `<g transform="translate(${24 + dx} ${362 + dy}) skewX(-7)"><path d="${G}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="${j}" stroke-linecap="${j === 'miter' ? 'butt' : 'round'}"/></g>`;
      const PQ = 'M36,336 H498 Q512,336 511,350 L494,504 Q492,520 476,520 H10 Q-4,520 -2,504 L18,352 Q20,336 36,336 Z';
      const TAB = 'M160,520 H344 L337,562 H153 Z';
      const sil = (c, w) => [SUN, NEAR, FAR, BODY, TAIL, BEAK, TAB].map(d => p(d, c, w, c)).join('') + p(PQ, c, w, c);
      return box(-20, -42, 550, 626) + sil(K, 38) + sil(W, 24) + sil(K, 9)
        + p(SUN, O, 9, K) + clip('bs97s', SUN, dot(250, 170, 122, OL) + dot(256, 182, 122, O) + range(4, i => `<rect x="90" y="${262 + i * 18}" width="320" height="${6 + i * 2.5}" fill="${OD}"/>`)) + p(SUN, 'none', 9, K)
        + p(FAR, W, 9, K) + clip('bs97f', FAR, p('M300,208 C306,150 330,100 372,58 C404,26 446,2 500,-20 L488,6 C440,30 408,60 388,96 C366,134 352,170 344,226 Z', MD) + p('M500,-20 C464,-6 434,10 410,28 L424,60 L470,140 L540,60 Z', B) + ln('M424,62 L478,22 M414,86 L474,64 M402,112 L452,108 M388,138 L418,150', K, 5) + ln('M420,74 L466,46', MD, 5)) + p(FAR, 'none', 9, K)
        + p(TAIL, W, 9, K) + clip('bs97t', TAIL, p('M30,300 L160,276 V330 H30 Z', SD) + ln('M64,284 L150,270 M78,302 L160,286', K, 5))
        + p(BODY, W, 9, K) + clip('bs97b', BODY, p('M80,290 C160,280 220,290 280,294 C340,298 380,284 420,276 L450,282 V350 H80 Z', S) + p('M120,318 C180,294 240,308 300,308 C350,306 386,292 440,282 V360 H100 Z', SD)) + p(BODY, 'none', 9, K)
                + p(NEAR, W, 9, K) + clip('bs97n', NEAR, p('M344,204 C330,212 318,216 306,214 C262,196 232,158 206,104 C176,60 116,18 34,-16 L60,30 C120,60 150,100 170,144 C200,196 240,240 300,252 L350,230 Z', M) + p('M306,214 C262,196 232,158 206,104 C176,60 116,18 34,-16 L46,4 C112,34 164,78 190,122 C222,176 262,214 306,230 Z', ML)
          + p('M34,-16 C84,4 126,28 158,54 C150,84 146,112 150,170 L0,200 V-20 Z', B) + p('M34,-16 C84,4 126,28 158,54 L154,72 C124,46 84,24 44,2 Z', MD)
          + ln('M62,26 L142,70 M66,68 L138,98 M92,116 L142,126', K, 6) + ln('M58,40 L128,82 M70,84 L130,110', MD, 5) + p('M18,14 L62,26 L54,34 Z M28,64 L66,68 L58,76 Z M60,122 L92,116 L86,126 Z', W)
          + ln('M150,160 C158,156 160,152 164,146 M184,196 C190,188 192,184 194,178 M174,214 C200,224 214,214 222,206', K, 5) + ln('M178,90 C186,104 194,110 206,112 M194,124 C204,138 214,144 228,144 M216,154 C228,168 240,172 254,172 M240,182 C252,194 264,198 280,198', MD, 6)) + p(NEAR, 'none', 9, K)
        + p(BEAK, O, 9, K) + clip('bs97k', BEAK, p('M430,254 C458,256 480,260 500,274 V310 H430 Z', OD) + p('M476,232 C492,242 504,252 504,270 L494,292 L482,282 C488,268 486,250 472,236 Z', K)) + ln('M432,257 C454,262 468,263 482,268', K, 6) + ln('M448,238 C462,238 472,240 480,244', '#FFC79C', 5)
        + p('M394,230 C408,224 424,230 430,242 C424,252 406,254 396,246 Z', O, 6, K) + dot(415, 240, 6, K) + dot(417, 238, 2, W) + ln('M386,222 C404,216 422,220 436,234', K, 8) + ln('M404,284 C414,284 424,280 430,274', SD, 6)
        + p(PQ, B, 9, K) + p('M36,336 H498 Q512,336 511,350 L509,366 C340,350 170,350 15,372 L18,352 Q20,336 36,336 Z', MD) + p(PQ, 'none', 9, K) + word(K, 32, 2, 3) + word(ODD, 22, 3, 5) + word(O, 22)
        + `<g transform="translate(24 362) skewX(-7)">${ln('M2,1 H84 M105,-4 V60 M16,73 H118 M16,131 H120 M170,9 H240 M169,12 V114 M261,2 V138 M301,-4 V142 M352,7 H426 M451,-4 V142', OL, 4)}</g>`
        + p(TAB, K, 8, K) + p('M165,525 H338 L332,557 H159 Z', S) + text(248, 553, 32, K, FN, 'BUSAN', 160); } };

  out['nagoya_shachi_1997.png'] = { colors: ['#1F6F5C', '#D9A520'],
    about: 'From the castle yard you see the golden shachi from the side. This is the one on the ridge from straight ahead, a tiger\'s face with its fins out and the tail of a fish standing up behind it. The word is written with one character, 鯱, made in Japan by putting the sign for fish next to the sign for tiger, and the beast is supposed to bring up water when the castle burns. Below it are the ridge of a roof and three round tiles with the city\'s name, 名古屋.',
    svg: () => { const G = '#1F6F5C', GD = '#124A3D', GDD = '#0A2E27', GL = '#4FA88F', GLL = '#A5DBC8', Y = '#D9A520', YD = '#A8740F', YDD = '#6E4707', YL = '#F3CC5A', YLL = '#FFEDB0', W = '#FFFDF2', R = '#8E1B1B', K = '#0A1C18', JP = "'Yu Gothic', 'WenQuanYi Zen Hei', sans-serif", FN = "'Britannic Bold', 'Arial Black', sans-serif";
      const TAIL = 'M250,96 C235,67 215,51 195,44 C205,26 203,10 195,-6 C175,8 153,10 128,3 C138,-17 138,-33 133,-49 C160,-42 183,-46 200,-64 C223,-60 238,-46 250,-22 C263,-46 278,-60 300,-64 C318,-46 340,-42 368,-49 C363,-33 363,-17 373,3 C348,10 325,8 305,-6 C298,10 295,26 305,44 C285,51 265,67 250,96 Z';
      const BODY = 'M176,176 C172,130 204,94 226,58 H274 C296,94 328,130 324,176 Z';
      const FIN = 'M150,196 C118,176 100,150 96,112 C80,122 70,134 66,148 C54,140 42,138 26,140 C36,154 40,166 40,178 C24,176 8,180 -6,190 C10,198 20,208 26,220 C10,222 -2,230 -12,244 C6,246 18,252 28,262 C16,270 8,282 4,298 C24,292 40,294 54,300 C48,312 46,326 48,340 C80,320 120,310 160,300 Z';
      const HEAD = 'M250,126 C292,126 336,136 364,162 C392,190 398,228 390,262 C398,290 390,322 366,342 C338,366 296,376 250,376 C204,376 162,366 134,342 C110,322 102,290 110,262 C102,228 108,190 136,162 C164,136 208,126 250,126 Z';
      const RIDGE = 'M8,366 H492 L506,380 V444 H-6 V380 Z', cs = [[84, 500], [250, 500], [416, 500]], TR = [49, 49, 49], PAN = 'M-6,436 H506 V546 L494,558 H6 L-6,546 Z';
      const discs = (c, w) => cs.map(([x, y], i) => dot(x, y, TR[i], c, w, c)).join('') + p(PAN, c, w, c);
      const sil = (c, w) => p(TAIL, c, w, c) + p(BODY, c, w, c) + both(p(FIN, c, w, c)) + p(HEAD, c, w, c) + p(RIDGE, c, w, c) + discs(c, w);
      const scales = range(6, r => range(9, k => { const y = 74 + r * 20, x = 250 + (k - 4) * 24 + (r % 2 ? 12 : 0); return p(`M${x - 13},${y - 12} C${x - 13},${y + 6} ${x - 5},${y + 12} ${x},${y + 14} C${x + 5},${y + 12} ${x + 13},${y + 6} ${x + 13},${y - 12} Z`, (r + k) % 2 ? Y : YL, 4.5, YDD); }));
      return box(-34, -84, 568, 664) + sil(K, 38) + sil(W, 24) + sil(K, 9)
        + p(TAIL, Y, 9, K) + clip('ng97t', TAIL, p('M250,96 C250,33 250,-1 250,-22 C270,-46 288,-64 300,-64 L388,-58 L388,55 L288,89 Z', YD) + both(ln('M248,82 C238,37 215,-3 195,-51 M243,67 C215,26 183,-8 143,-35 M238,60 C218,40 213,33 203,30', YDD, 6) + ln('M253,55 C243,21 233,-12 215,-49', YLL, 5))) + p(TAIL, 'none', 9, K)
        + p(BODY, Y, 9, K) + clip('ng97b', BODY, scales) + p(BODY, 'none', 9, K)
        + both(p(FIN, G, 9, K) + clip('ng97f', FIN, p('M160,300 C110,300 80,320 40,344 L-10,300 C40,270 100,260 160,262 Z', GD) + ln('M150,206 C124,190 104,164 92,128 M146,224 C110,210 70,180 40,152 M140,242 C100,234 50,214 6,194 M140,262 C100,258 40,250 0,244 M142,284 C110,280 60,284 20,292 M148,300 C110,300 80,312 56,328', GL, 6)) + p(FIN, 'none', 9, K))
        + p(HEAD, Y, 9, K) + clip('ng97h', HEAD, p('M100,250 C130,330 200,352 250,352 C300,352 370,330 400,250 V390 H100 Z', YD) + p('M150,168 C180,144 220,138 250,138 C280,138 320,144 350,168 C320,160 290,158 250,158 C210,158 180,160 150,168 Z', YLL)
          + both(p('M108,214 C126,214 138,222 146,234 C130,232 118,234 108,240 Z M106,258 C122,256 134,262 142,272 C128,272 116,276 108,284 Z', YDD) + p('M186,140 L200,170 L212,132 Z', YDD)) + p('M238,130 L250,176 L262,130 Z', YDD)) + p(HEAD, 'none', 9, K)
        // mouth
        + p('M250,284 C286,270 334,272 360,282 C364,318 340,352 306,360 C270,366 230,366 194,360 C160,352 136,318 140,282 C166,272 214,270 250,284 Z', R, 9, K) + p('M190,340 C214,318 238,318 250,328 C262,318 286,318 310,340 C290,360 210,360 190,340 Z', '#D8564A', 5, K)
        + both(p('M160,278 C164,300 172,316 184,326 C192,308 196,292 194,276 Z', W, 6, K) + p('M200,276 L208,296 L218,278 Z M224,280 L231,296 L240,284 Z', W, 5, K) + p('M176,352 C178,336 184,326 192,318 C200,330 204,344 204,358 Z M212,361 L218,344 L228,362 Z M234,363 L242,348 L249,364 Z', W, 5, K))
        // muzzle and nose
        + p('M250,214 C278,212 298,222 306,238 C334,234 362,250 366,274 C346,296 300,298 250,284 C200,298 154,296 134,274 C138,250 166,234 194,238 C202,222 222,212 250,214 Z', YL, 8, K) + both(p('M136,274 C156,280 200,284 246,272 L250,284 C200,298 154,296 134,274 Z', Y) + ln('M160,262 C176,256 192,256 204,262', YD, 5) + dot(172, 270, 3.5, K) + dot(190, 273, 3.5, K) + dot(207, 271, 3.5, K)) + ln('M134,274 C154,296 200,298 250,284 C300,298 346,296 366,274', K, 8)
        + p('M250,226 C270,222 292,230 298,244 C290,258 268,262 250,272 C232,262 210,258 202,244 C208,230 230,222 250,226 Z', G, 7, K) + both(el(226, 246, 8, 5, K, 0, 'none', 20) + ln('M214,236 C222,231 232,231 240,233', GLL, 4.5))
        // eyes and brows
        + both(p('M134,206 C156,186 204,192 228,222 C206,244 158,242 134,206 Z', W, 8, K) + dot(188, 216, 16, GL, 5, K) + dot(190, 215, 7, K) + dot(184, 209, 3.6, W)
          + p('M232,214 C218,188 190,176 160,178 C140,182 124,170 122,146 C112,154 106,164 106,176 C98,174 92,170 88,160 C84,186 100,208 130,210 C162,196 202,200 228,228 Z', G, 8, K) + ln('M214,200 C196,190 176,190 152,192 C134,192 118,186 110,178', GL, 6))
        + ln('M250,184 V206', YDD, 7)
        // whiskers
        + both(ln('M142,262 C110,250 84,262 66,250 C54,242 58,226 72,228', K, 15) + ln('M142,262 C110,250 84,262 66,250 C54,242 58,226 72,228', YL, 7))
        // roof ridge and eave tiles
        + p(PAN, GD, 9, K) + ln('M142,462 C152,486 182,486 192,462 M308,462 C318,486 348,486 358,462 M140,484 C152,510 182,510 194,484 M306,484 C318,510 348,510 360,484 M142,508 C152,532 182,532 192,508 M308,508 C318,532 348,532 358,508', GL, 6)
        + p(RIDGE, G, 10, K) + p('M8,366 H492 L502,376 H-2 Z', GLL) + `<rect x="-1" y="432" width="502" height="9" fill="${GDD}"/>` + p(RIDGE, 'none', 10, K)
        + text(250, 424, 58, K, FN, 'SHACHI', 380, halo(K, 15)) + text(250, 424, 58, YL, FN, 'SHACHI', 380, halo(YL, 1.5))
        + cs.map(([x, y], i) => { const r = TR[i]; return dot(x, y, r, G, 9, K) + dot(x, y, r - 4, 'none', 6, GL) + dot(x, y, r - 9, GDD) + `<text x="${x}" y="${y + 23}" lang="ja" font-family="${JP}" font-weight="bold" font-size="60" fill="${YL}" text-anchor="middle"${halo(K, 8)}>${'名古屋'[i]}</text>`; }).join(''); } };

  return out;
};
