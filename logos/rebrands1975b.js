// The 1975 alternate marks (cap insignia and sleeve patches) of San Juan, São Paulo, Cleveland, Abu Dhabi, Charleston and
// Surabaya. Same rules as logos/sixties.js: a different idea each, built on the city's own craft and history, no pinned
// baseball, no banner. `data-edge` marks the outline.
module.exports = () => {
  const W = '#fff', out = {};
  const flip = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const p = (d, fill, w, stroke) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const f = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
  const ln = (d, c, w, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
  const edge = (d, fill, w, stroke) => `<path data-edge="" d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const n1 = v => v.toFixed(1);
  const pol = (cx, cy, r, a) => `${n1(cx + r * Math.cos(a))},${n1(cy + r * Math.sin(a))}`;

  // ---------- San Juan: a monogram on the blue cobbles ----------
  out['san_juan_senadores_alt_1975.png'] = { colors: ['#1E1E9E', '#C0C0C0'], about: 'The streets of Old San Juan are paved with blue. The adoquines are bricks cast from the slag of iron furnaces, and rain, salt air and wear have turned them every shade from violet to steel. Every guide in the city tells how they came over as ballast in the holds of ships. The cap insignia is a patch of that street, brick by brick, with the club\'s S and J linked together on it in silver.',
    svg: () => { const D = '#0B0B45', S = '#C9CCD6', BL = ['#1E1E9E', '#3A46B8', '#2B2F8C', '#4C63C4', '#27279F', '#5A5CB5', '#35509F'];
      const rows = [3, 4, 5, 4, 5, 4, 3], bw = 92, bh = 65, y0 = 22, B = [];
      rows.forEach((n, r) => { for (let i = 0; i < n; i++) B.push([250 - n * bw / 2 + i * bw, y0 + r * bh, r * 5 + i]); });
      const br = (x, y, g) => `<rect x="${x + g}" y="${y + g}" width="${bw - 2 * g}" height="${bh - 2 * g}" rx="15"`;
      const under = B.map(([x, y]) => br(x, y, 0) + ` fill="${D}" stroke="${D}" stroke-width="20"/>`).join('');
      const bricks = B.map(([x, y, k]) => br(x, y, 3.5) + ` fill="${BL[(k * 3 + (k >> 2)) % 7]}"/>` + ln(`M${x + 17},${y + 13} H${x + 50 + (k * 11) % 22}`, '#8FA0E6', 4, ' opacity=".75"') + ln(`M${x + 22 + (k * 7) % 20},${y + 50} h${16 + (k * 5) % 18}`, D, 3.5, ' opacity=".5"') + dot(x + 66 - (k * 13) % 30, y + 32, 3, D) ).join('');
      const Sp = 'M262,158 C246,100 98,98 100,182 C102,262 396,214 396,308 C396,392 176,400 108,338';
      const Jp = 'M288,84 H404 M334,84 V366 C334,452 222,460 190,424';
      const let1 = d => ln(d, D, 66) + ln(d, W, 46) + ln(d, S, 37) + ln(d, '#1E1E9E', 7);
      const over = [[196, 303, D, 66], [193, 306, W, 46], [190, 309, S, 37], [187, 312, '#1E1E9E', 7]].map(([a, b, c, w]) => `<path d="M334,${a} V${b}" stroke="${c}" stroke-width="${w}"/>`).join('');
      return box(10, 12, 480, 475) + under + bricks + let1(Jp) + let1(Sp) + over;
    } };

  // ---------- São Paulo: a jaguar bent like the Copan ----------
  out['são_paulo_jaguares_alt_1975.png'] = { colors: ['#B50514', '#000000'], about: 'The Edifício Copan, drawn by Oscar Niemeyer and finished in 1966, bends through the center of São Paulo like a letter S, with concrete sunshades running round the whole curve of its front. The cap insignia bends a jaguar the same way, head at one end and claws at the other, with the lines of the sunshades beneath the spots. In September 1974 the city had opened the first subway in Brazil, and in 1975 its trains reached Santana, north of the river: one more long animal moving in curves.',
    svg: () => { const R = '#B50514', Rd = '#7E0310', Rl = '#E2303B', K = '#0C0C0C', C = '#FFF4E2', Y = '#F5B82E';
      const S = 'M330,120 C250,58 112,84 116,176 C122,272 346,220 352,326 C354,420 220,440 150,396';
      const pts = [[262, 88], [194, 94], [138, 128], [122, 184], [158, 226], [226, 242], [288, 256], [332, 288], [348, 338], [318, 388], [262, 410], [206, 410]];
      const ros = pts.map(([x, y], i) => `<g transform="translate(${x} ${y}) rotate(${i * 47})">` + dot(0, 0, 15, Rd) + range(3, k => ln(`M${pol(0, 0, 14, k * 2.094)} A14,14 0 0 1 ${pol(0, 0, 14, k * 2.094 + 1.35)}`, K, 9)) + dot(0, 0, 4.5, K) + '</g>').join('');
      const spots = pts.slice(1).map(([x, y], i) => { const [a, b] = pts[i], l = Math.hypot(x - a, y - b), nx = (b - y) / l, ny = (x - a) / l, mx = (x + a) / 2, my = (y + b) / 2, t = n1(Math.atan2(y - b, x - a) * 180 / Math.PI); return [-34, 34].map(k => `<ellipse cx="${n1(mx + nx * k)}" cy="${n1(my + ny * k)}" rx="9" ry="6" transform="rotate(${t} ${n1(mx + nx * k)} ${n1(my + ny * k)})" fill="${K}"/>`).join(''); }).join('');
      const HEAD = 'M296,150 C284,110 300,62 344,50 C356,46 372,46 384,52 C402,60 412,74 432,80 C456,86 470,100 468,118 C466,128 456,132 444,132 L398,142 L444,158 C452,176 440,194 418,196 C372,200 318,190 296,150 Z';
      const ear = 'M314,74 C306,44 316,22 338,18 C358,24 366,44 360,62 Z';
      const head = p(ear, R, 11, K) + f('M326,62 C322,46 328,36 338,32 C346,38 350,48 348,58 Z', K) + p(HEAD, R, 11, K)
        + clip('sp75h', HEAD, f('M396,112 C412,96 440,92 474,106 V136 L398,142 L446,160 V200 H350 C376,186 386,160 384,140 C384,126 388,118 396,112 Z', C) + dot(318, 112, 8, K) + dot(330, 88, 7, K) + dot(316, 142, 8, K) + dot(344, 156, 7, K) + '')
        + p('M444,133 L392,141 L446,159 C448,150 446,140 444,133 Z', Rd, 6, K) + p('M428,134 L432,154 L416,138 Z M420,152 L424,140 L434,156 Z', W, 3, K)
        + p('M446,83 C462,85 472,96 468,108 C456,108 446,98 446,83 Z', K, 4, K) + p('M364,96 C376,82 396,84 404,98 C392,106 376,106 364,96 Z', Y, 6, K) + f('M384,88 h7 v14 h-7 Z', K) + ln('M356,84 L402,82', K, 8) + dot(418, 116, 3.5, K) + dot(430, 122, 3.5, K) + dot(408, 124, 3.5, K);
      const PAW = 'M186,350 C150,336 106,336 74,354 C46,356 32,374 38,392 C32,408 42,424 58,426 C64,442 84,448 98,440 C120,451 148,452 190,462 V357 Z';
      const claw = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})">` + p('M10,-9 C-6,-12 -20,-4 -26,10 C-14,4 0,8 10,9 Z', C, 5, K) + '</g>';
      const paw = claw(44, 368, 8) + claw(40, 402, -14) + claw(66, 434, -34) + f(PAW, R) + ln('M192,357 C150,338 106,336 74,354 C46,356 32,374 38,392 C32,408 42,424 58,426 C64,442 84,448 98,440 C120,451 148,452 178,461', K, 11) + ln('M42,391 H78 M60,425 L92,416', K, 7) + dot(118, 366, 8, K) + dot(146, 382, 7, K) + dot(122, 404, 8, K) + dot(152, 416, 7, K);
      const TAIL = 'M340,360 C392,396 436,374 432,330 C428,296 440,272 464,276';
      const off = (k, c, w) => ln(S, c, w);
      return box(12, 10, 472, 470) + ln(TAIL, K, 46) + ln(S, K, 118) + p(HEAD + ear, K, 24, K) + p(PAW, K, 24, K) + ln(TAIL, R, 24) + ln(TAIL, K, 25, ' stroke-dasharray="13 44" stroke-dashoffset="-62"').replace('stroke-linecap="round"', '') + ln('M443,286 C448,277 456,274 464,276', K, 25) + off(0, R, 96) + ln(S, Rd, 30) + ln(S, R, 22) + spots + ros + paw + head;
    } };

  // ---------- Cleveland: the tower in the C ----------
  out['cleveland_guardians_alt_1975.png'] = { colors: ['#E31937', '#002B5C'], about: 'When the Terminal Tower was finished it stood 708 feet over Public Square, and until 1964 nothing in North America outside New York was taller. The cap insignia stands it in the middle of a C made of riveted steel plate, the city\'s own product, and an ore boat noses out of the gap as it would from the bends of the Cuyahoga. The water is drawn blue on purpose: the river had caught fire in June 1969, and the shame of it helped bring the Clean Water Act of 1972.',
    svg: () => { const R = '#E31937', Rd = '#A80F27', Rl = '#FF6B78', N = '#002B5C', C = '#FFF8EA', G = '#B9C3CF', B = '#4C9BD6';
      const cx = 238, cy = 292, A = 0.60, ro = 190, ri = 112;
      const CC = `M${pol(cx, cy, ro, -A)} A${ro},${ro} 0 1 0 ${pol(cx, cy, ro, A)} L${pol(cx, cy, ri, A)} A${ri},${ri} 0 1 1 ${pol(cx, cy, ri, -A)} Z`;
      const arc = (r, a, b) => `M${pol(cx, cy, r, a)} A${r},${r} 0 1 0 ${pol(cx, cy, r, b)}`;
      const rivets = range(23, i => { const a = -A - 0.09 - i * (2 * Math.PI - 2 * A - 0.18) / 22; const q = r => pol(cx, cy, r, a).split(','); return dot(...q(ro - 17), 6, C, 3, N) + (i % 2 ? '' : dot(...q(ri + 17), 6, C, 3, N)); });
      const seams = [-1.0, -2.1, -4.2, -5.3].map(a => ln(`M${pol(cx, cy, ri + 3, a)} L${pol(cx, cy, ro - 3, a)}`, Rd, 6)).join('');
      const T = 'M174,398 V336 H190 V318 H204 V204 H212 V158 H220 V122 H224 L238,58 L252,122 H256 V158 H264 V204 H272 V318 H286 V336 H302 V398 Z';
      const tower = ln('M238,62 V24', N, 20) + p(T, N, 24, N) + p(T, C, 6, N) + clip('cl75t', T, f('M252,50 H320 V400 H252 Z', G) + ln('M224,122 H252 M212,158 H264 M204,204 H272 M190,318 H286 M174,336 H302', N, 6))
        + ln('M220,220 V304 M238,220 V304 M256,220 V304', N, 7) + ln('M224,172 V192 M238,172 V192 M252,172 V192', N, 5.5) + ln('M229,134 V148 M238,134 V148 M247,134 V148', N, 4.5) + ln('M238,64 V24', C, 6)
        + p('M218,398 V372 A20,20 0 0 1 258,372 V398 Z', N, 3, N) + ln('M190,352 V384 M204,352 V384 M272,352 V384 M286,352 V384', N, 6);
      const HULL = 'M296,336 H440 L474,322 C472,348 462,366 446,380 H300 Z';
      const boat = p(HULL + ' M412,336 V300 H452 V330 Z M304,336 V306 H330 V336 Z', N, 24, N) + p('M412,338 V300 H452 V334 Z', C, 6, N) + ln('M420,314 H446', N, 7) + p('M432,300 V286', C, 6, N) + p(HULL, R, 7, N) + clip('cl75b', HULL, f('M280,362 H480 V390 H280 Z', N) + ln('M300,350 H460', C, 5)) + p('M336,336 q12,-20 24,0 Z M362,336 q12,-20 24,0 Z M386,336 q11,-18 22,0 Z', Rd, 5, N);
      const wave = (y, x0, n, c, w) => ln(`M${x0},${y} ` + 'q9,-11 18,0 t18,0 '.repeat(n), c, w);
      const DISC = `M${cx - 118},${cy} a118,118 0 1 0 236,0 a118,118 0 1 0 -236,0 Z`;
      const WA = 'M286,378 H466 C470,394 462,408 446,410 H300 Z';
      return box(34, 14, 450, 482) + p(CC, N, 30, N) + f(DISC, N) + boat.replace(/^/, p(WA, N, 24, N)) + p(WA, B, 3, N) + wave(392, 300, 5, C, 5) + p(CC, R, 7, N) + ln(arc(ro - 5, -A - 0.06, A + 0.06), Rl, 5) + seams + rivets + clip('cl75d', DISC, f('M100,372 H380 V430 H100 Z', B) + wave(384, 120, 7, C, 5)) + tower;
    } };

  // ---------- Abu Dhabi: the gazelle at the window ----------
  out['abu_dhabi_oryx_alt_1975.png'] = { colors: ['#32939C', '#FFC001'], about: 'The oryx is the club, but the city belongs to the gazelle. Its name is built on the Arabic word for one, and the story told for it is that in 1761 hunters of the Bani Yas, out from Liwa, followed a gazelle to the island and found her at a spring of sweet water. The sleeve patch looks back at them from that spring, inside a pointed window of pierced white plaster like the vents that let the breeze into the old houses of the Gulf.',
    svg: () => { const T = '#32939C', Tl = '#7CC9CC', Td = '#0F4A52', D = '#0A2C32', Y = '#FFC001', Yd = '#D08A0A', S = '#E2A04A', Sd = '#A9652A', C = '#FFFBF0';
      const arch = (x, top, sh, bot) => `M${x},${bot} V${sh} C${x},${sh - 96} ${n1(x + (250 - x) * 0.5)},${top + 62} 250,${top} C${n1(500 - x - (250 - x) * 0.5)},${top + 62} ${500 - x},${sh - 96} ${500 - x},${sh} V${bot} Z`;
      const E = arch(44, 12, 226, 488), IN = arch(106, 88, 244, 430);
      // pierced plaster: eight-pointed stars and lozenges round the frame
      const star8 = (x, y, r) => `<g transform="translate(${x} ${y})">` + f(range(16, i => (i ? 'L' : 'M') + pol(0, 0, i % 2 ? r * 0.62 : r, i * Math.PI / 8 - Math.PI / 2)) + 'Z', Td) + dot(0, 0, r * 0.3, Y) + '</g>';
      const loz = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})">` + f('M0,-13 L8,0 L0,13 L-8,0 Z', T) + '</g>';
      const side = [[75, 460], [75, 396], [75, 332], [75, 268], [80, 206], [112, 152], [160, 107]], lz = [[75, 428, 0], [75, 364, 0], [75, 300, 0], [76, 237, 0], [94, 178, 32], [136, 128, 46], [186, 86, 50]];
      const frame = flip(side.map(q => star8(...q, 19)).join('') + lz.map(q => loz(...q)).join('')) + star8(250, 53, 21) + [130, 190, 250, 310, 370].map(x => star8(x, 460, 19)).join('') + [102, 160, 220, 280, 340, 398].map(x => loz(x, 460, 0)).join('');
      const horn = 'M222,232 C214,206 184,182 186,142 C188,124 200,112 212,110 C204,128 206,144 218,160 C232,180 242,204 242,232 Z';
      const half = p('M206,262 C176,232 144,222 118,226 C128,262 162,288 204,290 Z', S, 8, D) + f('M194,266 C174,248 154,240 136,238 C148,258 170,272 194,276 Z', '#F6D9B8');
      const HEAD = 'M250,222 C222,222 202,236 200,264 C200,286 212,302 218,326 C222,346 226,362 236,370 Q250,378 264,370 C274,362 278,346 282,326 C288,302 300,286 300,264 C298,236 278,222 250,222 Z';
      const NECK = 'M214,300 C204,340 190,372 172,396 H328 C310,372 296,340 286,300 Z';
      const hornH = p(horn, '#3A2A22', 8, D) + clip('ad75r', horn, range(8, i => ln(`M178,${132 + i * 13} L250,${120 + i * 15}`, Y, 3.5)));
      const face = p(NECK, S, 8, D) + f('M232,340 H268 L284,396 H216 Z', C) + flip(half) + flip(hornH) + p(HEAD, S, 8, D)
        + clip('ad75h', HEAD, flip(f('M224,240 C214,262 216,280 224,300 L238,350 L246,330 L232,280 Z', C) + ln('M222,284 C224,306 230,326 234,340', '#4A2A18', 8)) + f('M250,218 C238,240 238,262 243,290 L250,340 L257,290 C262,262 262,240 250,218 Z', Sd) + f('M230,346 H270 V380 H230 Z', C))
        + flip(p('M206,266 C214,258 226,262 228,274 C222,280 210,278 206,266 Z', D, 4, D) + dot(217, 268, 3, W)) + p('M239,346 H261 C261,356 255,360 250,360 C245,360 239,356 239,346 Z', D, 3, D) + ln('M250,360 V367', D, 4);
      const rays = range(9, i => { const a = -Math.PI / 2 + (i - 4) * 0.34; return f(`M250,262 L${pol(250, 262, 260, a - 0.075)} L${pol(250, 262, 260, a + 0.075)} Z`, '#3FA3AB'); });
      const water = f('M90,384 q16,-12 32,0 t32,0 t32,0 t32,0 t32,0 t32,0 t32,0 t32,0 t32,0 t32,0 V440 H90 Z', Td) + ln('M90,384 q16,-12 32,0 t32,0 t32,0 t32,0 t32,0 t32,0 t32,0 t32,0 t32,0 t32,0', D, 7) + ln('M196,402 q54,-14 108,0 M150,416 q100,-20 200,0', Tl, 5) + ln('M116,404 h36 M348,404 h36', Y, 5);
      return edge(E, C, 13, D) + frame + f(IN, T) + clip('ad75i', IN, rays + dot(250, 226, 92, Y) + face + water) + ln(IN, D, 10) + ln(IN, Y, 3.5);
    } };

  // ---------- Charleston: an egret in the ironwork ----------
  out['charleston_palmettos_alt_1975.png'] = { colors: ['#243B78', '#F08FA0'], about: 'Charleston\'s gardens are seen through iron. Many of the gates, balconies and window grilles are by Philip Simmons, a Black blacksmith who learned the trade as a boy from Peter Simmons and from 1938 on turned a wagon and horseshoe shop to ornament, hundreds of pieces of it. The basic line of such work is the C-scroll, a bar curled at both ends. Two of them face to face make this sleeve patch, a heart against pink stucco, with a C on each side for the city, and between them one of the white egrets that fish the Lowcountry marshes.',
    svg: () => { const N = '#243B78', D = '#101B3C', Nl = '#6C87CE', P = '#F08FA0', Pl = '#F9BBC5', G = '#008253', Gd = '#00492F', C = '#FFFDF5', Y = '#F2B632';
      const H = 'M250,486 C196,434 24,330 24,176 C24,82 84,22 152,22 C200,22 234,46 250,80 C266,46 300,22 348,22 C416,22 476,82 476,176 C476,330 304,434 250,486 Z';
      const iron = (d, w = 15) => ln(d, D, w + 9) + ln(d, N, w), shine = d => ln(d, Nl, 3.5);
      const big = 'M196,176 C190,150 150,146 142,176 C136,206 178,222 200,192 C222,152 196,78 146,78 C98,78 74,124 78,180 C84,274 160,352 232,414 C240,420 236,398 216,390';
      const small = 'M104,262 C144,238 186,262 172,292 C160,312 130,300 138,280';
      const collar = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})">` + `<rect x="-14" y="-8" width="28" height="16" rx="4" fill="${Y}" stroke="${D}" stroke-width="5"/></g>`;
      const stucco = range(34, i => ln(`M${(i * 83) % 440 + 30},${(i * 57) % 400 + 40} q9,-6 18,0`, Pl, 4));
      const reed = range(9, i => { const x = 194 + i * 14, h = [54, 78, 60, 40, 30, 38, 66, 84, 50][i]; return ln(`M${x},432 Q${x + (i - 4) * 1},${432 - h * 0.6} ${x + (i - 4) * 5},${432 - h}`, Gd, 11) + ln(`M${x},432 Q${x + (i - 4) * 1},${432 - h * 0.6} ${x + (i - 4) * 5},${432 - h}`, G, 5.5); });
      const NECK = 'M262,268 C232,252 222,222 246,200 C268,182 276,164 264,146';
      const BODY = 'M240,262 C256,238 292,244 306,268 C318,288 324,310 330,336 C314,330 306,330 296,326 C270,328 238,300 240,262 Z';
      const HEAD = 'M280,146 C280,128 262,118 246,124 C234,128 230,138 232,148 L236,156 C250,164 274,164 280,146 Z';
      const bill = 'M240,130 L170,152 L236,158 Z';
      const legs = 'M270,322 L266,372 L262,428 M288,324 L296,366 L282,428';
      const bird = ln(legs, D, 15) + ln(legs, '#3A3A3A', 6) + p(BODY, C, 20, D) + ln(NECK, D, 38) + p(bill, D, 14, D) + p(HEAD, D, 20, D) + p('M272,132 C290,134 300,146 304,160 C290,158 280,154 272,150 Z', C, 8, D)
        + p(BODY, C, 3, C) + ln(NECK, C, 21) + p(HEAD, C, 2, C) + p(bill, Y, 3, D) + ln('M180,152 L236,146', D, 3) + dot(247, 138, 5, D) + dot(246, 137, 1.6, W)
        + ln('M262,262 C286,270 300,294 310,318 M256,276 C274,288 286,302 296,318', '#B9C3DC', 5) + ln('M308,300 C318,316 326,328 334,346 M298,312 C310,324 316,332 322,348', D, 4);
      return edge(H, P, 14, D) + clip('ch75h', H, stucco) + ln(H, W, 4) + flip(iron(small, 10) + iron(big) + shine(big) + collar(79, 200, 90) + collar(150, 344, 42)) + reed + bird + collar(250, 98, 90).replace(/^/, iron('M196,98 H304', 12));
    } };

  // ---------- Surabaya: the tooth and the monument ----------
  out['surabaya_sharks_alt_1975.png'] = { colors: ['#0B6E6E', '#A7B1B7'], about: 'A shark\'s tooth, edge and all, and inside it the reason Surabaya is called Kota Pahlawan, the city of heroes. In November 1945, three months after Indonesia declared independence, its people fought British troops for the city street by street, many of them with sharpened bamboo. The Tugu Pahlawan, the white Heroes\' Monument that Sukarno opened on 10 November 1952, rises 41 meters where the fighting was and is often likened to a nail standing on its head. The shark of the city\'s legend goes round its foot on guard.',
    svg: () => { const T = '#0B6E6E', Tl = '#2C9A96', D = '#062C30', G = '#A7B1B7', Gl = '#E3E9EB', Gd = '#66747D', B = '#233F94', C = '#FFFBEE', Y = '#F2B632', R = '#D2342F';
      // serrated sides
      const q = (a, b, c, d, t) => { const u = 1 - t; return [0, 1].map(k => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k]); };
      const N = 21, L = []; for (let i = 0; i <= N; i++) { const t = i / N, [x, y] = q([250, 12], [204, 84], [96, 214], [40, 350], t), [x2, y2] = q([250, 12], [204, 84], [96, 214], [40, 350], Math.min(1, t + 0.5 / N)); L.push([x, y]); if (i > 1 && i < N) L.push([x2 + 7, y2 + 4.5]); }
      const RT = L.slice().reverse().map(([x, y]) => [500 - x, y]);
      const E = 'M' + L.map(v => v.map(n1).join(',')).join(' L') + ' C22,384 26,456 62,478 C110,502 168,486 194,462 C224,440 276,440 306,462 C332,486 390,502 438,478 C474,456 478,384 458,350 L' + RT.slice(1).map(v => v.map(n1).join(',')).join(' L') + ' Z';
      const IN = 'M250,74 C212,142 124,250 84,350 H416 C376,250 288,142 250,74 Z';
      const ROOT = 'M30,362 C140,398 360,398 470,362 V500 H30 Z';
      const rays = range(9, i => { const a = -Math.PI / 2 + (i - 4) * 0.36; return f(`M250,350 L${pol(250, 350, 330, a - 0.08)} L${pol(250, 350, 330, a + 0.08)} Z`, Tl); });
      const MON = 'M250,104 C254,104 256,108 257,116 L265,262 C267,296 274,312 284,322 H292 V340 H208 V322 H216 C226,312 233,296 235,262 L243,116 C244,108 246,104 250,104 Z';
      const spear = (() => { const d = 'M-9,170 V-92 L9,-122 V170 Z'; return `<g transform="translate(250 262) rotate(38)">` + p(d, Y, 7, D) + ln('M-9,-50 H9 M-9,0 H9 M-9,50 H9', D, 4.5) + ln('M-3,-84 V-58 M-3,-42 V-8 M-3,8 V42', C, 3) + '</g>'; })();
      const mon = `<g transform="translate(0 62) scale(1 .82)">${flip(spear)}</g>` + p(MON, C, 8, D) + clip('su75m', MON, f('M254,90 L258,262 C260,300 264,324 270,340 H330 V90 Z', G)) + ln('M250,126 V318 M243,240 C243,286 238,306 230,318 M257,240 C257,286 262,306 270,318 M210,323 H290', Gd, 4);
      const SH = 'M92,412 C110,384 160,360 226,360 C250,360 268,364 290,370 C334,380 366,388 392,386 C404,378 414,358 434,346 C436,366 428,384 420,396 C430,408 442,424 440,444 C420,436 404,420 392,410 C350,424 290,440 220,440 C176,440 138,434 116,424 C104,424 96,420 92,412 Z';
      const fin = 'M208,366 C216,336 236,314 264,306 C262,332 270,352 292,374 Z', pec = 'M206,424 C206,450 192,470 168,482 C164,462 164,440 176,422 Z';
      const shark = p(SH + fin + pec, D, 24, D) + p(fin, G, 7, D) + p(SH, G, 7, D) + clip('su75s', SH, f('M80,418 C160,398 260,424 396,398 L440,460 H80 Z', C) + ln('M130,392 C170,372 220,372 280,380', Gl, 5)) + ln(SH, D, 7) + p(pec, G, 7, D)
        + p('M108,420 C124,412 144,412 160,418 C148,428 128,430 116,425 Z', R, 5, D) + f('M116,418 l5,8 l5,-10 l5,10 l5,-11 l5,10 l5,-9 Z', W) + dot(142, 396, 7, D) + dot(140, 394, 2.4, W) + ln('M130,386 L152,386', D, 5) + ln('M182,392 q-9,12 0,26 M198,390 q-9,13 0,28 M214,390 q-9,13 0,28', D, 5);
      return edge(E, Gl, 13, D) + clip('su75e', E, f(ROOT, G) + ln('M30,362 C140,398 360,398 470,362', D, 6) + [60, 440, 330, 372].map((x, i) => ln(`M${x},${[420, 420, 466, 478][i]} q8,10 4,22`, Gd, 5)).join('')) + p(IN, T, 9, D) + clip('su75i', IN, rays + mon + f('M80,338 q14,-10 28,0 t28,0 t28,0 t28,0 t28,0 t28,0 t28,0 t28,0 t28,0 t28,0 t28,0 V360 H80 Z', B) + ln('M80,338 q14,-10 28,0 t28,0 t28,0 t28,0 t28,0 t28,0 t28,0 t28,0 t28,0 t28,0 t28,0', C, 4)) + ln(IN, D, 9) + shark;
    } };

  return out;
};
