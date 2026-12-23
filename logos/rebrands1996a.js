// 1996: Dallas, Dublin, Peking, Denver and Chengdu redrawn (a drag rider behind his bandana, a shamrock out of the Book of
// Kells, a swallow kite painted as a phoenix, a grizzly up on its hind legs, a panda halfway through a change of face).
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
  const HAN = "'WenQuanYi Zen Hei', 'Microsoft YaHei', sans-serif";
  const han = (x, y, size, fill, t, w = 0, stroke = 'none') => `<text x="${n1(x)}" y="${n1(y)}" lang="zh-Hans" font-family="${HAN}" font-weight="bold" font-size="${size}" fill="${fill}" text-anchor="middle"${w ? halo(stroke, w) : ''}>${t}</text>`;

  // ---------- Dallas: riding drag ----------
  out['dallas_rangers_1996.png'] = { colors: ['#005933', '#D8C18D'],
    about: 'Somebody had to ride drag. On a trail drive that was the place at the back of the herd, behind the slowest cattle and in everybody\'s dust, and it often went to the newest hands. A cowboy there tied his bandana over his nose and got on with it. The Shawnee Trail took Texas cattle north through Dallas, and in the 1990s the city put a herd of bronze longhorns and three riders downtown, at Pioneer Plaza, to remember it. The club\'s bandana comes to a point like a crest, and has the name printed across it. The star is off the badge for the first time on a primary mark.',
    svg: () => { const G = '#005933', GD = '#003D22', GDD = '#00291A', GL = '#2C8A5C', S = '#D8C18D', SD = '#B0935A', SDD = '#7C6233', SL = '#F0E2BC', K = '#0B1A12', W = '#FFFBF0', F = '#A96F43', FD = '#5E3820', FN = "'Playbill', 'Rockwell Condensed', serif";
      const CR = 'M146,158 C138,96 150,14 196,0 C220,-6 234,14 250,18 C266,14 280,-6 304,0 C350,14 362,96 354,158 Z';
      const BR = 'M-28,86 C10,128 84,140 146,136 C210,150 290,150 354,136 C416,140 490,128 528,86 C544,138 500,204 392,220 C300,232 200,232 108,220 C0,204 -44,138 -28,86 Z';
      const FACE = 'M112,196 H388 L384,300 H116 Z';
      const BA = 'M100,268 C146,288 204,276 250,250 C296,276 354,288 400,268 C410,304 436,330 480,346 C420,420 340,500 250,566 C160,500 80,420 20,346 C64,330 90,304 100,268 Z';
      const sil = (c, w) => [CR, BR, FACE, BA].map(d => p(d, c, w, c)).join('');
      const pais = (x, y, s) => at(x, y, 0, s, p('M0,28 C-20,28 -27,8 -15,-8 C-5,-20 10,-22 6,-42 C24,-28 28,4 19,18 C15,25 8,28 0,28 Z', SL) + p('M0,18 C-11,18 -14,6 -7,-3 C0,-12 9,-14 11,-22 C16,-8 16,6 11,12 C8,16 5,18 0,18 Z', G) + dot(1, 8, 4.5, SL));
      return box(-36, -8, 572, 580) + sil(K, 38) + sil(W, 24) + sil(K, 9)
        // the face in the shade of the brim
        + p(FACE, F, 9, K) + clip('da96f', FACE, p('M100,190 H400 V244 C340,232 300,240 250,236 C200,240 160,232 100,244 Z', FD) + p('M100,190 H146 L136,310 H100 Z M400,190 H354 L364,310 H400 Z', K) + p('M232,236 H268 L276,280 H224 Z', '#C98C5B') + p('M224,240 L234,236 L236,280 H220 Z', FD))
        + both(p('M158,246 C178,232 210,238 226,256 C206,270 176,268 158,246 Z', W, 7, K) + dot(198, 253, 11.5, G) + dot(198, 253, 5.5, K) + p('M148,236 C176,220 214,226 236,248 L230,256 C208,242 180,238 152,248 Z', K) + ln('M160,268 C168,274 178,277 190,277', FD, 5))
        // the hat
        + p(CR, S, 10, K) + clip('da96c', CR, p('M146,158 C138,96 150,14 196,0 L204,0 C176,30 176,100 186,170 H140 Z', SL) + p('M354,158 C362,96 350,14 304,0 C322,50 322,110 306,170 H360 Z', SD) + p('M196,0 C214,26 236,60 250,100 C264,60 286,26 304,0 C280,-6 266,14 250,18 C234,14 220,-6 196,0 Z', SD) + p('M218,8 C232,30 244,52 250,78 C256,52 268,30 282,8 C268,12 260,18 250,18 C240,18 232,12 218,8 Z', SDD))
        + ln(CR, K, 9)
        + p('M144,112 C210,130 290,130 356,112 L355,150 H145 Z', G, 8, K) + ln('M152,126 C212,141 288,141 348,126', GL, 5)
        + p(BR, S, 10, K) + clip('da96b', BR, p('M-40,120 C20,190 120,204 250,204 C380,204 480,190 540,120 V240 H-40 Z', SD) + ln('M-22,104 C30,148 100,152 146,149 C210,162 290,162 354,149 C400,152 470,148 522,104', SL, 9)) + ln('M-26,138 C24,194 130,208 250,208 C370,208 476,194 526,138', SDD, 4, ' stroke-dasharray="11 9"') + ln(BR, K, 10)
        // the bandana
        + p(BA, G, 10, K) + clip('da96n', BA, p('M400,268 C410,304 436,330 480,346 C420,420 340,500 250,566 C330,470 372,370 366,280 Z', GD)
          + p('M250,250 C240,290 200,320 120,322 C190,344 240,330 250,300 C260,330 310,344 380,322 C300,320 260,290 250,250 Z', GD)
          + ln('M52,352 C120,430 190,488 250,534 C310,488 380,430 448,352', SL, 6) + ln('M80,372 C140,436 200,482 250,518 C300,482 360,436 420,372', SL, 5, ' stroke-dasharray="1 13"'))
        + ln('M112,278 C160,294 210,284 250,260 C290,284 340,294 388,278', GL, 6) + ln(BA, K, 10)
        + pais(250, 496, .78) + dot(214, 484, 4, SL) + dot(286, 484, 4, SL)
        + path('da96t', 'M40,404 Q250,376 460,404') + on('da96t', 132, K, FN, 'RANGERS', 400, halo(K, 24)) + on('da96t', 132, SL, FN, 'RANGERS', 400, halo(SL, 3))
        + text(250, 458, 58, S, FN, 'DALLAS', 112, halo(S, 1.2)); } };

  // ---------- Dublin: the illuminated shamrock ----------
  out['dublin_shamrocks_1996.png'] = { colors: ['#008249', '#E6E6E6'],
    about: 'The Book of Kells was made by monks around the year 800 and has been in the library of Trinity College Dublin since the 1660s. Its pages are packed with spirals and knots, and visitors can still see two of them at a time. The 1996 crest gives the shamrock the same treatment: a pair of spirals in every leaf, and a triple one where the leaves meet. The city\'s name is written in rounded letters like a scribe\'s, drawn for the club, on a football crest in its green and silver, with a line of the orange that edged its first badge.',
    svg: () => { const G = '#008249', GD = '#00562F', GDD = '#003A20', GL = '#35B074', GLL = '#A9E0BF', S = '#E6E6E6', SD = '#BFC4C2', W = '#FFFFFF', O = '#FF883E', OD = '#C45A17', K = '#04190F';
      const SH = 'M40,-22 C116,2 190,-4 250,-34 C310,-4 384,2 460,-22 C486,36 490,80 484,140 C478,330 400,470 250,566 C100,470 22,330 16,140 C10,80 14,36 40,-22 Z';
      const LEAF = 'M0,4 C-34,-24 -106,-54 -104,-124 C-102,-184 -34,-200 0,-158 C34,-200 102,-184 104,-124 C106,-54 34,-24 0,4 Z';
      const ST = 'M236,330 C240,400 236,446 210,494 C224,512 246,518 262,510 C280,460 280,400 268,330 Z';
      const C = [250, 334], L = [0, 113, -113];
      const leaves = f => L.map((a, i) => at(C[0], C[1], a, 1.02, f(i))).join('');
      // an n-armed spiral of the scribes, wound into a disc
      const spiral = (x, y, r, dir, col, w, n = 3, turns = 1.15) => at(x, y, 0, 1, range(n, k => { const q = []; for (let t = 0; t <= 26; t++) { const u = t / 26, a = dir * (u * turns * 360) + k * 360 / n; q.push(polar(0, 0, r * (.16 + .84 * u), a)); } return ln(poly(q), col, w); }));
      const lobe = s => dot(s * 49, -122, 45, K) + dot(s * 49, -122, 40, GD) + spiral(s * 49, -122, 37, s, GLL, 6.5) + dot(s * 49, -122, 9, O, 4, K);
      const field = at(250, 262, 0, .925, at(-250, -262, 0, 1, p(SH, S)));
      const LET = [['M2,-14 C34,-10 54,10 54,36 C54,54 42,62 29,62 C14,62 4,52 4,38 C4,24 14,14 28,14 C40,14 50,20 53,30', 60], ['M6,12 V42 C6,56 14,62 26,62 C38,62 46,54 46,44 M46,12 V56 C46,61 50,63 54,62', 60], ['M8,-18 V42 C8,56 18,62 30,62 C44,62 54,52 54,38 C54,24 44,14 31,14 C20,14 12,20 8,28', 61], ['M8,-18 V46 C8,58 16,64 30,58', 34], ['M8,12 V62', 24], ['M8,12 V62 M8,28 C12,18 20,13 29,13 C41,13 47,21 47,33 V48 C47,60 54,64 62,58', 62]];
      const WG = ['', 'M-6,16 L6,4 L13,16 Z M34,16 L46,4 L53,16 Z', 'M-6,-10 L8,-24 L15,-10 Z', 'M-6,-10 L8,-24 L15,-10 Z', 'M-6,16 L8,4 L15,16 Z', 'M-6,16 L8,4 L15,16 Z'];
      const word = (c, w, g) => { let x = 0; const s = LET.map(([d, a], i) => { const r = `<g transform="translate(${x} 0)">${ln(d, c, w)}${WG[i] ? p(WG[i], c, g, c) : ''}</g>`; x += a + 13; return r; }).join(''); return `<g transform="translate(${n1(250 - (x - 13) * .5)} 34)">${s}</g>`; };
      return box(8, -40, 484, 612) + [[K, 38], [W, 24], [K, 9]].map(([c, w]) => p(SH, c, w, c) + leaves(() => p(LEAF, c, w, c))).join('')
        + p(SH, G, 9, K) + at(250, 262, 0, .955, at(-250, -262, 0, 1, p(SH, O))) + field
        + clip('du96s', SH, at(250, 262, 0, .925, at(-250, -262, 0, 1, clip('du96i', SH, p('M250,-60 H520 V600 H250 Z', '#D3D7D5')))))
        
        + word(K, 25, 9) + word(G, 14, 0)
        + p(ST, G, 20, K) + p(ST, G, 9, W) + p(ST, G) + p('M256,360 C262,420 256,466 238,508 C248,514 256,513 262,510 C280,460 280,400 268,340 Z', GD)
        + clip('du96e', SH, leaves(() => p(LEAF, K, 24, K)) + leaves(() => p(LEAF, W, 9, W)))
        + leaves(i => p(LEAF, G) + clip('du96l' + i, LEAF, p('M0,10 L-120,-40 V-90 C-60,-60 -20,-40 0,10 Z M0,10 L120,-40 V-90 C60,-60 20,-40 0,10 Z', GL)
            + ln('M0,-150 C-6,-110 -4,-60 0,0 M0,-150 C6,-110 4,-60 0,0', K, 7))
          + lobe(-1) + lobe(1)
          // the trumpet curves that run from the spirals to the middle
          + ln('M-88,-86 C-72,-58 -40,-46 -16,-22 M88,-86 C72,-58 40,-46 16,-22', GLL, 6) + ln('M-62,-72 C-44,-64 -22,-58 -12,-40 M62,-72 C44,-64 22,-58 12,-40', GD, 6)
          + p('M0,-84 C14,-70 14,-56 0,-42 C-14,-56 -14,-70 0,-84 Z', O, 4, K))
        + dot(C[0], C[1], 40, K) + dot(C[0], C[1], 34, O) + dot(C[0], C[1], 27, GDD) + spiral(C[0], C[1], 25, 1, W, 5.5, 3, .8) + dot(C[0], C[1], 6, W); } };

  // ---------- Peking: the kite ----------
  out['peking_phoenix_1996.png'] = { colors: ['#A3182D', '#F2B01E'],
    about: 'The shayan, or swallow, is the kite Peking is known for: a round head, two broad wings and a forked tail, built from split bamboo and paper or silk and painted all over. Kite makers credit its rules to Cao Xueqin, who wrote Dream of the Red Chamber in the 1700s, though how much of that is legend is argued over. The club has had one painted as its phoenix, with gold plumes on the wings and the eyes of the tail feathers at the ends of the fork. Down the breast is the city, 北京. The wings carry the two halves of the bird\'s name, 凤 and 凰, which began as a male and a female.',
    svg: () => { const R = '#A3182D', RD = '#6C0C1C', RL = '#D64452', Y = '#F2B01E', YD = '#C07A0E', YL = '#FFE08A', C = '#FFF4DC', CD = '#EBD3A4', K = '#22060A', W = '#FFFFFF';
      const WL = 'M262,112 C204,74 110,52 44,74 C2,90 -4,142 34,158 C110,166 190,186 262,224 Z';
      const TL = 'M264,316 C214,374 146,420 52,452 C74,488 82,524 74,566 C106,544 140,544 176,566 C202,500 246,440 290,372 Z';
      const BD = 'M250,112 C322,112 344,176 342,232 C338,306 304,356 250,378 C196,356 162,306 158,232 C156,176 178,112 250,112 Z';
      const HD = 'M250,8 C304,8 332,44 330,86 C328,130 296,156 250,156 C204,156 172,130 170,86 C168,44 196,8 250,8 Z';
      const CT = 'M232,22 C204,8 186,-22 192,-50 C210,-44 222,-32 230,-18 C230,-44 236,-62 250,-78 C264,-62 270,-44 270,-18 C278,-32 290,-44 308,-50 C314,-22 296,8 268,22 Z';
      const PL = [[2, 284], [-10, 280], [-22, 262], [-34, 234], [-46, 200], [-58, 164]], PD = l => `M0,-8 L${40 - l},-25 C${-l - 12},-28 ${-l - 12},28 ${40 - l},25 L0,8 Z`;
      const sil = (c, w) => both(p(WL, c, w, c) + p(TL, c, w, c) + PL.map(([a, l]) => at(236, 128, a, 1, p(PD(l), c, w, c))).join('')) + [BD, HD, CT].map(d => p(d, c, w, c)).join('');
      // long wing plumes fanned out from the shoulder
      const plume = ([a, l], i) => at(236, 128, a, 1, p(PD(l), i % 2 ? C : Y, 9, K) + clip('pk96p' + i, PD(l), p(`M0,0 H${-l - 20} V-40 H0 Z`, i % 2 ? CD : YD) + p(`M0,-8 L${40 - l},-25 C${-l - 12},-28 ${-l - 12},28 ${40 - l},25 L-60,4 Z`, i % 2 ? C : Y, 0, 'none', ' opacity=".82"')) + ln(`M-40,0 H${78 - l}`, i % 2 ? R : RD, 4) + el(46 - l, 0, 19, 14, R, 5, K) + el(42 - l, 0, 8, 6, i % 2 ? Y : C));
      const wing = PL.map((q, i) => plume(q, i)).reverse().join('') + p(WL, R, 10, K) + clip('pk96w', WL, p('M262,112 C204,74 110,52 44,74 L20,100 C90,84 190,106 262,150 Z', RL) + p('M20,150 C110,150 190,168 262,206 V230 H20 Z', RD) + ln('M262,122 C200,86 110,66 50,86 C16,100 14,136 40,146 C120,152 200,176 262,210', Y, 6)) + ln(WL, K, 10);
      const eye = (x, y, a) => at(x, y, a, 1, el(0, 0, 32, 27, Y, 6, K) + el(3, 0, 21, 17, R, 5, K) + el(6, 0, 10, 8, C));
      const tail = p(TL, R, 10, K) + clip('pk96t', TL, p('M264,316 C214,374 146,420 40,452 L60,484 C150,450 220,400 280,340 Z', RL) + range(4, i => at(222 - i * 18, 384 + i * 22, 131, 1, ln(`M-6,${-40 - i * 8} C16,-18 16,18 -6,${40 + i * 8}`, i % 2 ? C : Y, 8)))) + ln(TL, K, 10) + at(116, 504, -46, 1.24, eye(0, 0, 0));
      const med = x => dot(x, 116, 42, K) + dot(x, 116, 36, Y) + dot(x, 116, 30, C, 3, YD);
      return box(-74, -88, 648, 676) + sil(K, 38) + sil(W, 24) + sil(K, 9)
        + both(tail) + both(wing)
        + med(84) + med(416) + han(84, 133, 47, R, '凤') + han(416, 133, 47, R, '凰')
        + p(CT, Y, 9, K) + ln('M212,-22 C216,-6 224,6 236,14 M250,-52 V8 M288,-22 C284,-6 276,6 264,14', R, 7)
        + p(BD, R, 10, K) + clip('pk96b', BD, range(4, r => range(9, i => p(`M${142 + i * 27 - (r % 2) * 13},${290 + r * 20} a13.5,15 0 0 0 27,0 Z`, r % 2 ? Y : RL, 4, K)))) + ln(BD, K, 10)
        + p('M250,140 C300,140 312,180 310,218 C308,266 284,300 250,314 C216,300 192,266 190,218 C188,180 200,140 250,140 Z', C, 7, K) + han(250, 222, 64, R, '北') + han(250, 285, 64, R, '京')
        // the painted head
        + p(HD, R, 10, K) + clip('pk96h', HD, both(p('M168,60 C196,64 212,86 206,118 C200,146 180,150 160,140 Z', Y) + ln('M170,72 C192,78 200,98 194,130', YD, 5)) + p('M250,8 C262,30 266,48 262,70 H238 C234,48 238,30 250,8 Z', Y)) + ln(HD, K, 10)
        + both(p('M184,62 C206,52 234,64 244,92 C228,108 196,104 184,62 Z', C, 7, K) + dot(217, 83, 11.5, K) + dot(213, 79, 3.6, W) + p('M174,46 C204,36 236,48 250,78 L240,86 C226,66 204,58 180,62 Z', K) + dot(206, 124, 7, C))
        + p('M224,98 C236,90 264,90 276,98 C274,122 264,142 250,154 C236,142 226,122 224,98 Z', Y, 8, K) + ln('M230,108 C242,114 258,114 270,108', K, 6) + ln('M240,100 C246,97 254,97 260,100', YL, 4); } };

  // ---------- Denver: standing up for a look ----------
  out['denver_grizzlies_1996.png'] = { colors: ['#23395B', '#C8963E', '#FFFFFF'],
    about: 'A bear on its hind legs is usually not about to charge. It has got up to have a better look, or a better smell. This one is looking for company. In 1995 the writer David Petersen published Ghost Grizzlies, about the people still searching the San Juan Mountains for a grizzly alive in Colorado, sixteen years after the last known one was killed there. They had found signs worth arguing about and no bear. The club\'s is up at full height, nose to the wind, with the long claws and heavy shoulders of the real thing.',
    svg: () => { const N = '#23395B', ND = '#14233B', NL = '#4F6E9E', Y = '#C8963E', YD = '#93652A', YDD = '#5E3D18', YL = '#E8C179', YLL = '#F8E3B4', K = '#0B1220', W = '#FFFFFF', S = '#DCE3EC', FN = "'Britannic Bold', 'Franklin Gothic Heavy', sans-serif";
      const BODY = 'M206,34 C186,60 176,84 156,100 L142,96 L138,112 C108,124 86,146 78,180 L62,186 L72,206 C64,250 72,290 84,330 C80,420 74,470 92,520 H410 C428,470 426,420 414,330 C426,280 428,226 412,186 L424,172 L402,166 C384,142 350,130 330,122 C322,112 318,104 320,96 L290,40 Z';
      const HEAD = 'M196,96 C188,62 200,26 234,8 C258,-4 284,0 300,10 C318,22 338,28 362,26 C384,24 402,32 402,48 C402,62 394,70 380,74 L374,92 C360,112 332,118 306,124 L296,142 L282,132 L268,152 L252,136 L232,150 L222,128 Z';
      const EAR = 'M206,40 C188,28 186,0 206,-10 C226,-18 244,-4 244,14 C236,18 228,24 224,36 Z';
      const AL = 'M156,146 C104,156 70,204 60,262 C52,318 70,354 114,364 C154,374 190,358 190,326 C190,304 172,294 154,292 C146,262 158,230 184,208 Z', AR = 'M346,150 C396,160 430,208 440,262 C446,314 432,346 390,358 C350,368 314,354 314,322 C314,300 332,290 350,288 C358,260 346,230 320,208 Z', ALO = AL.slice(0, -2), ARO = AR.slice(0, -2);
      const FT = 'M60,520 C64,486 108,476 146,480 C190,484 216,500 216,526 C216,548 196,558 170,558 H92 C68,558 56,544 60,520 Z';
      const NAME = (c, w) => path('de96' + w, 'M-34,474 Q250,448 534,474') + on('de96' + w, 114, c, FN, 'GRIZZLIES', 520, w ? halo(c, w) : '');
      const claw = (x, y, a, s = 1) => at(x, y, a, s, p('M-10,-8 C-12,18 -8,42 8,60 C16,40 16,14 10,-8 Z', S, 6, K) + ln('M-3,4 C-3,18 -1,28 4,38', W, 5));
      const sil = (c, w) => [BODY, HEAD, EAR, AL, AR].map(d => p(d, c, w, c)).join('') + both(p(FT, c, w, c)) + NAME(c, w + 27);
      const tuft = (x, y, a, c, k = 1) => at(x, y, a, k, p('M-9,-18 C-10,0 -6,14 4,24 C8,10 8,-4 10,-18 C3,-11 -4,-11 -9,-18 Z', c));
      const paw = (x, y, cs) => cs.map((c, i) => claw(x + c[0], y + c[1], c[2], .95)).join('');
      const arm = (id, d, o, hi) => p(d, '#AE7B33') + clip(id, d, hi) + ln(o, K, 9);
      return box(-44, -32, 588, 598) + sil(K, 38) + sil(W, 24) + sil(K, 9)
        + p(BODY, Y, 9, K) + clip('de96b', BODY, p('M250,140 C330,170 372,260 366,540 H440 V120 Z', YD) + p('M190,150 C214,176 286,176 312,142 C330,200 320,330 290,420 H200 C170,330 168,230 190,150 Z', YL)
          + [[222, 214, 6], [270, 206, -6], [246, 256, 0], [216, 300, 6], [280, 298, -6], [250, 340, 0]].map(q => tuft(...q, Y, 1.1)).join(''))
        + ln(BODY, K, 9)
        + arm('de96al', AL, ALO, p('M156,146 C104,156 60,204 50,262 L50,370 H110 C80,340 74,300 82,262 C92,214 120,176 170,164 Z', Y) + p('M190,190 C130,236 124,282 146,304 L200,300 Z', YD) + p('M50,336 C110,346 160,344 200,316 V380 H50 Z', YDD) + tuft(118, 206, 14, YDD) + tuft(102, 262, 6, YDD) + tuft(136, 240, 14, YDD, .8) + tuft(122, 306, -4, YDD))
        + arm('de96ar', AR, ARO, p('M310,190 C370,236 376,282 354,304 L300,300 Z', YD) + p('M346,150 C396,160 440,208 450,262 V370 H380 C420,330 426,290 416,252 C404,210 380,180 330,166 Z', YD) + p('M300,316 C340,344 390,346 450,310 V380 H300 Z', YDD) + tuft(384, 214, -14, YDD) + tuft(400, 262, -6, YDD) + tuft(366, 238, -14, YDD, .8) + tuft(378, 306, 10, YDD))
        + paw(134, 352, [[-34, -4, 10], [-11, 6, 4], [13, 6, -2], [36, -6, -8]]) + paw(370, 346, [[-36, -4, 8], [-13, 6, 2], [11, 6, -4], [34, -2, -10]])
        // the head, nose up
        + p(EAR, Y, 9, K) + p('M212,22 C202,14 202,2 212,-1 C222,-2 230,6 231,14 C224,17 219,21 216,26 Z', YDD)
        + p(HEAD, Y, 9, K) + clip('de96h', HEAD, p('M190,110 C196,60 226,40 262,44 C300,50 320,60 400,54 V160 H190 Z', Y) + p('M222,128 C240,104 276,100 306,108 C340,108 364,100 384,70 L400,130 L230,170 Z', YD) + p('M204,40 C226,8 262,-4 300,10 C318,22 338,28 362,26 L360,36 C334,40 312,34 296,26 C262,14 230,24 210,52 Z', YLL) + p('M318,40 C344,42 372,38 392,60 L372,76 C350,74 326,66 318,40 Z', YL))
        + ln(HEAD, K, 9)
        + p('M364,24 C388,18 408,30 406,48 C404,62 386,62 376,50 C370,42 364,34 364,24 Z', K) + ln('M378,30 C386,29 394,33 397,39', NL, 5)
        + p('M384,70 C362,82 334,82 304,68 C304,92 326,106 352,104 C366,102 376,92 384,70 Z', '#7A1F22', 7, K) + p('M352,80 L359,98 L369,75 Z M322,77 L327,89 L335,80 Z', W, 4, K) + p('M340,104 L345,88 L353,103 Z', W, 4, K)
        + p('M266,38 C280,36 296,40 304,50 C292,58 274,54 266,38 Z', W, 6, K) + dot(291, 47, 5, K) + p('M252,24 C276,20 300,30 314,48 L304,52 C290,40 272,36 256,38 Z', YDD, 5, K)
        + tuft(222, 84, 24, YD, .9) + tuft(252, 100, 14, YDD, .8)
        // feet under the name
        + both(p(FT, '#AE7B33', 9, K) + clip('de96f', FT, p('M50,526 C100,512 180,516 220,510 V570 H50 Z', YDD)) + ln(FT, K, 9)) + both([84, 112, 140, 168].map(x => claw(x, 534, 0, .62)).join(''))
        + p('M40,400 H460 V462 H40 Z', K) + NAME(K, 36) + p('M60,392 H440 V458 H60 Z', Y) + NAME(Y, 25) + NAME(N, 14) + NAME(W, 0); } };

  // ---------- Chengdu: the change of face ----------
  out['chengdu_pandas_1996.png'] = { colors: ['#7DB942', '#1F2421', '#FFFFFF'],
    about: 'Bian lian, the changing of faces, is the great trick of Sichuan opera. A performer turns away, and in less than a second one painted face has become another, and then another. How it is done is kept close: one Chengdu performer says the Ministry of Culture listed it as a state secret in 1987. The club\'s panda has been caught halfway. One side is the bear everybody knows, the other is the face he puts on for a game, painted in the club\'s green. He wears a scalloped opera collar with his name on it, 成都熊猫, Chengdu Pandas.',
    svg: () => { const G = '#7DB942', GD = '#4C8222', GDD = '#24480F', GL = '#B4E37C', GLL = '#E3F7C9', D = '#1F2421', DL = '#4A544D', DLL = '#7F8B83', W = '#FFFFFF', S = '#DDE5DF', K = '#0C100D', P = '#E58A8A';
      const FACE = 'M250,40 C362,40 440,116 442,216 C444,316 366,386 250,386 C134,386 56,316 58,216 C60,116 138,40 250,40 Z';
      const HALF = 'M262,20 C226,76 282,120 250,172 C224,214 276,262 250,304 C236,334 258,364 246,410 H480 V20 Z';
      const EDGE = 'M262,20 C226,76 282,120 250,172 C224,214 276,262 250,304 C236,334 258,364 246,410';
      const EAR = 'M66,150 C26,116 22,48 70,20 C112,-4 158,16 168,58 C126,76 92,106 66,150 Z';
      // the cloud collar: a crescent with scallops along the bottom
      const A = [148, 124.8, 101.6, 78.4, 55.2, 32].map(a => a);
      const cc = [250, 196], R1 = 298;
      const edgeP = A.map(a => polar(cc[0], cc[1], R1, a));
      const COL = `M-8,226 C0,${n1(edgeP[0][1])} ` + `${n1(edgeP[0][0] - 24)},${n1(edgeP[0][1] - 8)} ${n1(edgeP[0][0])},${n1(edgeP[0][1])}` + edgeP.slice(1).map(q => ` A64,58 0 0 0 ${n1(q[0])},${n1(q[1])}`).join('') + ` C${n1(edgeP[5][0] + 24)},${n1(edgeP[5][1] - 8)} 500,${n1(edgeP[5][1])} 508,226 C480,330 380,400 250,400 C120,400 20,330 -8,226 Z`;
      const sil = (c, w) => p(COL, c, w, c) + p(FACE, c, w, c) + both(p(EAR, c, w, c));
      const chars = [['成', 124.5], ['都', 101.5], ['熊', 78.5], ['猫', 55.5]].map(([t, a]) => { const [x, y] = polar(cc[0], cc[1], 251, a); return at(x, y, a - 90, 1, han(0, 27, 80, K, t, 16, K) + han(0, 27, 80, W, t)); }).join('');
      return box(-46, 0, 592, 552) + sil(K, 38) + sil(W, 24) + sil(K, 9)
        + p(COL, GD, 10, K) + clip('ch96c', COL, dot(cc[0], cc[1], 292, G) + dot(cc[0], cc[1], 205, GDD) + `<circle cx="250" cy="196" r="288" fill="none" stroke="${GLL}" stroke-width="5" stroke-dasharray="2 12" stroke-linecap="round"/>`) + ln(COL, K, 10)
        + chars
        + p(EAR, D, 10, K) + ln('M52,92 C50,60 66,38 92,30', DLL, 8) + mirror(p(EAR, GD, 10, K) + p('M76,120 C48,92 48,56 80,40 C108,28 134,40 144,62 C114,74 92,94 76,120 Z', D, 6, K) + ln('M44,96 C40,64 54,42 76,30', GL, 7))
        + p(FACE, W, 10, K) + clip('ch96f', FACE, p('M58,216 C60,316 134,386 250,386 V350 C150,350 90,300 74,190 Z', S)
          // the painted side
          + `<g>${p(HALF, G)}` + p('M250,386 C366,386 444,316 442,216 L420,190 C414,290 350,348 246,356 Z', GD)
          + p('M262,20 C300,60 330,56 372,70 C340,84 306,96 268,150 C286,104 250,76 262,20 Z', GDD) + p('M276,60 C300,80 330,76 352,78 C320,88 296,98 278,120 C284,98 272,82 276,60 Z', GLL)
          // flames round the eye
          + p('M272,196 C280,160 316,136 352,132 C388,126 410,104 418,74 C436,110 436,140 424,166 C440,162 450,156 458,146 C456,200 430,226 398,232 C404,244 414,250 426,252 C384,276 330,262 306,240 C288,230 274,216 272,196 Z', GLL, 8, K)
          + p('M286,196 C296,170 324,152 356,148 C386,144 404,132 414,116 C418,150 400,174 384,182 C402,184 416,180 426,174 C416,206 388,214 372,216 C376,230 386,238 396,242 C364,246 330,240 312,224 C298,218 288,208 286,196 Z', D)
          // cheek scroll
          + ln('M412,284 C392,268 362,276 362,300 C362,322 392,326 396,308 C398,298 384,294 380,302', GDD, 9) + ln('M412,284 C392,268 362,276 362,300', GLL, 3)
          + '</g>')
        + clip('ch96g', FACE, ln(EDGE, K, 17) + ln(EDGE, GL, 6)) + ln(FACE, K, 10)
        // the plain side
        + p('M222,196 C206,152 158,138 122,172 C96,200 96,250 124,264 C156,276 206,250 222,196 Z', D, 4, K) + ln('M116,204 C120,186 134,172 152,168', DL, 7) + dot(168, 206, 25, W, 5, K) + dot(174, 208, 15, GD) + dot(174, 208, 8.5, K) + dot(168, 200, 5.5, W)
        // the fierce eye
        + p('M300,206 C316,176 352,174 376,190 C364,222 328,232 300,206 Z', W, 5, K) + dot(336, 200, 13, G, 3, K) + dot(336, 200, 6, K) + p('M288,202 C308,166 356,160 388,184 L380,194 C352,178 322,184 300,210 Z', GLL, 4, K)
        // nose and mouth
        + p('M212,262 C216,242 284,242 288,262 C290,284 264,298 250,298 C236,298 210,284 212,262 Z', D, 6, K) + ln('M226,260 C234,254 248,254 256,256', DLL, 6)
        + p('M250,298 V316 C236,334 208,336 192,320 C200,346 226,356 250,352 C290,356 326,340 340,302 C312,324 272,330 250,316 Z', K, 7, K) + p('M268,328 L278,350 L290,325 Z M304,321 L311,340 L324,312 Z', W) + p('M214,340 C224,332 238,332 246,342 C236,348 224,348 214,340 Z', P)
        + ln('M250,298 V314', K, 7); } };

  return out;
};
