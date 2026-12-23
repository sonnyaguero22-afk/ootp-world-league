// 1995: the first logos of the two clubs that join, Guayaquil and Warsaw, that year's All-Star Game in Munich, and the cap
// insignias of Tampa Bay and Richmond. Each has an outline of its own; `data-edge` marks what the renderer trims to.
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
  // a point on a cubic, with its normal: [x, y, nx, ny]
  const bez = (a, b, c, d, t) => { const u = 1 - t, f = k => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k], g = k => 3 * u * u * (b[k] - a[k]) + 6 * u * t * (c[k] - b[k]) + 3 * t * t * (d[k] - c[k]); const dx = g(0), dy = g(1), l = Math.hypot(dx, dy); return [f(0), f(1), dy / l, -dx / l]; };

  // ---------- Guayaquil: the iguana with the caulker's mallet ----------
  out['guayaquil_astilleros.png'] = { colors: ['#1F9CC9', '#8A4B22', '#FFFFFF'],
    about: 'An iguana with a caulker\'s mallet, and a crest of wooden pegs down its back. Astilleros are shipyards. Guayaquil stood on a river with good timber behind it, above all the hard wood of the guachapelí tree, and the great royal galleons of Spain\'s Pacific fleet in the 16th and 17th centuries were built there. The first shipwrights came from Spain. Later most of the work was done by Black men, enslaved and free. A mallet like this one drove the caulking into the seams between the planks to keep the water out. The iguanas are still in town: more than two hundred of them live loose in Parque Seminario, in front of the cathedral. The Astilleros joined in 1995.',
    svg: () => { const B = '#1F9CC9', BL = '#5CC3E6', BH = '#B4E6F7', BD = '#13708F', BX = '#0B4A63', K = '#06222E', W = '#FFFFFF', T = '#8A4B22', TL = '#B97038', TH = '#E3A66B', TD = '#5E3013', Y = '#F6D9A8', FN = 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif';
      const HEAD = 'M404,104 C378,66 328,52 290,70 C276,64 258,72 252,88 C230,104 204,112 182,128 C156,146 142,172 148,194 C152,212 164,222 178,226 C186,246 214,256 250,262 C296,270 330,262 356,246 L420,230 Z';
      const NECK = 'M300,64 C352,42 402,70 438,122 C478,180 500,260 500,350 V400 H250 C262,350 276,310 280,262 Z';
      const DEW = 'M196,244 C190,262 198,274 192,288 C202,292 198,306 200,316 C212,318 210,334 216,342 C228,344 230,358 240,368 L330,380 L320,262 Z';
      const spine = c => range(13, i => { const [x, y, nx, ny] = i < 5 ? bez([300, 66], [352, 42], [402, 70], [438, 122], i / 5 + .04) : bez([438, 122], [478, 180], [500, 260], [500, 350], (i - 5) / 8), L = [26, 40, 54, 66, 74, 76, 74, 70, 66, 60, 54, 48, 42][i], w = 14, tx = -ny, ty = nx, lx = nx * L - tx * 10, ly = ny * L - ty * 10;
        const q = `M${n1(x - tx * w - nx * 12)},${n1(y - ty * w - ny * 12)} L${n1(x + lx - tx * 7)},${n1(y + ly - ty * 7)} L${n1(x + lx + tx * 7)},${n1(y + ly + ty * 7)} L${n1(x + tx * w - nx * 12)},${n1(y + ty * w - ny * 12)} Z`;
        return c ? p(q, c[0], c[1], c[0]) : p(q, T, 8, K) + p(`M${n1(x - tx * w * .75)},${n1(y - ty * w * .75)} L${n1(x + lx - tx * 5)},${n1(y + ly - ty * 5)} L${n1(x + lx)},${n1(y + ly)} L${n1(x)},${n1(y)} Z`, TH); });
      const MAL = '<g transform="translate(86 118) rotate(-10)">', MH = 'M-84,-36 H84 C92,-36 94,-28 94,0 C94,28 92,36 84,36 H-84 C-92,36 -94,28 -94,0 C-94,-28 -92,-36 -84,-36 Z', HAN = 'M-15,30 H15 L20,290 H-20 Z';
      const mal = (c, w) => MAL + p(MH, c, w, c) + p(HAN, c, w, c) + '</g>';
      const FIST = 'M150,392 C160,360 160,330 150,306 C146,286 128,276 108,280 C84,282 66,292 66,312 C62,322 64,334 72,340 C70,352 76,364 88,366 C92,378 104,384 116,380 L112,400 Z';
      const N = (c, e = '') => text(240, 440, 110, c, FN, 'ASTILLEROS', fit(560) + e);
      const PL = 'M92,462 H388 L376,508 H104 Z';
      const sil = (c, w) => p(HEAD, c, w, c) + p(NECK, c, w, c) + p(DEW, c, w, c) + p(FIST, c, w, c) + spine([c, w]) + mal(c, w) + N(c, halo(c, w + 16)) + p(PL, c, w, c);
      const scal = (x0, y0, nx, ny, dx, dy, c) => range(ny, r => range(nx, i => ln(`M${x0 + i * dx + (r % 2) * dx / 2},${y0 + r * dy} q${dx / 2},${dy * .8} ${dx},0`, c, 4)));
      return box(-54, 6, 632, 516)
        + sil(K, 40) + sil(W, 27) + sil(K, 12)
        + p('M60,370 H500 V440 H60 Z', K)
        // mallet
        + MAL + p(HAN, TL, 9, K) + p('M-12,40 H-2 L-4,288 H-16 Z', TH) + p(MH, T, 9, K) + clip('gym', MH, p('M-100,-40 H100 V-14 H-100 Z', TL) + p('M-100,16 H100 V40 H-100 Z', TD) + ln('M-60,-4 C-30,-10 20,2 60,-5 M-50,8 C-20,4 10,12 58,6', TD, 4) + p('M-74,-40 h22 V40 h-22 Z M52,-40 h22 V40 h-22 Z', '#9FB4BD', 6, K) + p('M-72,-34 h18 v16 h-18 Z M54,-34 h18 v16 h-18 Z', W) + ln('M-44,-25 H40', TH, 7)) + p(MH, 'none', 6, K) + '</g>'
        // back
        + spine()
        + p(NECK, B, 9, K) + clip('gyn', NECK, p('M300,64 C352,42 402,70 438,122 C478,180 500,260 500,350 V400 H470 C474,260 440,150 380,104 C350,84 320,80 296,90 Z', BL) + scal(280, 270, 9, 8, 30, 22, BD) + p('M260,250 H372 C392,236 404,220 408,200 C420,270 380,320 326,344 L300,410 H240 Z', BD, 0, 'none', ' opacity=".75"') + ln('M452,170 C470,210 480,250 484,300', BH, 8)) + p(NECK, 'none', 6, K)
        // dewlap
        + p('M196,244 C190,262 198,274 192,288 C202,292 198,306 200,316 C212,318 210,334 216,342 C228,344 230,358 240,368 L262,392 C286,366 316,310 330,250 Z', BL) + ln('M196,244 C190,262 198,274 192,288 C202,292 198,306 200,316 C212,318 210,334 216,342 C228,344 230,358 240,368 L262,392', K, 9) + ln('M330,256 C318,306 290,360 264,392', K, 7) + clip('gyd', 'M200,240 L330,250 C316,310 286,366 262,392 L240,366 L204,300 Z', p('M330,250 C290,290 262,330 250,390 H350 V250 Z', B) + ln('M236,268 C234,300 240,330 252,356 M268,272 C264,300 264,326 266,350 M300,270 C294,292 288,310 280,330', BD, 6) + ln('M212,264 C208,290 218,318 234,342', BH, 9))
        // head
        + p(HEAD, B) + clip('gyh', HEAD, p('M404,104 C378,66 328,52 290,70 C276,64 258,72 252,88 C230,104 204,112 182,128 C166,140 154,156 149,174 C180,150 220,136 262,128 C320,118 360,120 412,140 Z', BL) + p('M150,206 C200,226 270,228 330,206 L340,240 C330,262 290,272 250,268 L160,240 Z', BH) + p('M190,232 C240,256 310,258 352,236 L360,270 H190 Z', BL) + p('M318,196 C350,240 390,240 420,190 V250 H330 Z', BD, 0, 'none', ' opacity=".45"')
            + ln('M204,124 l10,12 M222,115 l10,13 M240,106 l9,14', BX, 5) + [[196, 158], [214, 150], [232, 148], [206, 176], [226, 170], [246, 172], [264, 180]].map(([x, y]) => ln(`M${x},${y} q8,9 17,-1`, BD, 5)).join(''))
        + ln('M380,80 C352,60 316,58 290,70 C276,64 258,72 252,88 C230,104 204,112 182,128 C156,146 142,172 148,194 C152,212 164,222 178,226 C186,246 214,256 250,262 C296,270 330,262 356,246', K, 9)
        + ln('M160,206 C200,226 262,226 312,200', K, 8) + ln('M312,200 C320,194 326,184 326,176', K, 6)
        + p('M172,166 C178,158 188,158 190,166 C186,174 176,174 172,166 Z', K, 3, K)
        // teeth, the brow, the eye
        + range(4, i => p(`M${184 + i * 22},${215 + [0, 3, 4, 3][i]} l7,14 l8,-13 Z`, W, 4, K))
        + dot(294, 128, 27, K) + dot(294, 129, 19, Y) + p('M292,111 C300,120 300,138 292,147 C286,138 286,120 292,111 Z', K) + dot(301, 121, 4.5, W) + p('M250,112 C270,86 310,82 336,106 C330,112 324,114 316,113 C296,104 276,108 258,126 Z', BD, 7, K) + ln('M264,108 C280,96 304,94 318,102', BH, 5)
        // the cheek plate and the ear
        + dot(352, 214, 34, B, 9, K) + clip('gyc', 'M352,180 a34,34 0 1 0 .1,0 Z', p('M318,214 C326,236 356,246 386,220 V250 H318 Z', BD) + ln('M330,206 C334,194 344,188 354,188', BH, 8)) + dot(366, 158, 11, BX, 6, K) + [[338, 160], [394, 184], [390, 150], [314, 240]].map(([x, y]) => dot(x, y, 7, BH, 5, K)).join('')
        // fist
        + p(FIST, B, 9, K) + clip('gyf', FIST, p('M66,300 C90,276 130,276 150,306 L146,320 C120,300 90,304 70,320 Z', BL) + p('M150,306 C164,340 156,380 146,400 H112 C140,380 144,340 130,310 Z', BD)) + ln('M72,340 C92,330 112,330 128,336 M88,366 C100,356 114,354 126,360', K, 7) + p('M70,304 L42,298 L66,318 Z M72,336 L44,338 L74,352 Z M90,364 L66,374 L96,378 Z', Y, 6, K)
        // the name, in sawn timber
        + N(K, halo(K, 21)) + N(TL) + `<clipPath id="gyt">${N('#000')}</clipPath><g clip-path="url(#gyt)">` + p('M-60,350 H560 V386 H-60 Z', TH) + p('M-60,420 H560 V450 H-60 Z', T) + range(9, i => ln(`M-50,${364 + i * 9} C60,${360 + i * 9 + i % 3 * 3} 180,${370 + i * 9} 300,${364 + i * 9} C400,${358 + i * 9} 480,${369 + i * 9} 550,${364 + i * 9}`, i < 3 ? TL : i < 6 ? T : TD, 2.6)) + '</g>' + N('none', ` stroke="${Y}" stroke-width="3"`)
        + p(PL, B, 9, K) + p('M100,468 H380 L378,478 H103 Z', BL) + text(240, 500, 37, W, FN, 'GUAYAQUIL', fit(236) + halo(K, 8)); } };

  // ---------- Warsaw: the Syrenka ----------
  out['warsaw_sirens.png'] = { colors: ['#9E1B4B', '#D9C27A', '#FFFFFF'],
    about: 'Warsaw\'s own mermaid, the Syrenka, with her sword up and her shield in front of her. She has guarded the city\'s seal for longer than she has been a mermaid: on the oldest one known, from 1390, she was a dragon with a man\'s head, and the head, the body and then the tail changed over the next two centuries until only the sword and the shield were left of him. The Communist government took the crown off the arms after 1945, and the city restored them in August 1990. Ludwika Nitschowa\'s statue of her was put up by the Vistula in 1939. The student who posed for it, Krystyna Krahelska, was a medic in the Warsaw Uprising of 1944 and was shot on its first day. The team is Syreny in Polish, and it joined in 1995.',
    svg: () => { const R = '#9E1B4B', RL = '#C8386C', RD = '#6E0F33', RX = '#4A0821', K = '#25030F', G = '#D9C27A', GL = '#EFDFA6', GH = '#FFF6D6', GD = '#A98C42', GX = '#6F5820', W = '#FFFFFF', S = '#F6CFB0', SD = '#D99C78', SH = '#FFE6D2', I = '#DCE3EA', ID = '#8E9BA8', FN = 'Perpetua Titling MT, DejaVu Serif, serif';
      const CR = 'M250,42 C206,42 178,70 136,70 C104,70 90,50 56,50 C34,50 28,72 34,96 C48,146 22,190 22,262 V356 C22,452 130,488 250,548 C370,488 478,452 478,356 V262 C478,190 452,146 466,96 C472,72 466,50 444,50 C410,50 396,70 364,70 C322,70 294,42 250,42 Z';
      const HAIR = 'M250,58 C196,54 168,96 172,146 C174,190 150,206 140,240 C132,272 150,300 182,306 C170,286 184,270 204,262 H300 C326,270 352,300 392,284 C372,276 366,262 372,244 C380,214 350,196 336,166 C326,134 330,70 250,58 Z';
      const TAIL = 'M186,340 C184,420 262,452 336,432 C420,408 452,332 436,262 C428,222 418,196 428,150 L404,146 C384,196 380,232 378,276 C374,326 350,352 306,340 Z';
      const FLUKE = 'M416,164 C380,150 346,112 352,58 C376,78 402,84 416,112 C428,76 456,58 490,56 C492,112 462,152 416,164 Z';
      const SW = '<g transform="translate(96 208) rotate(-7)">', BLADE = 'M-15,-34 L-12,-214 L0,-240 L12,-214 L15,-34 Z', GUARD = 'M-52,-44 C-36,-36 -20,-40 0,-40 C20,-40 36,-36 52,-44 L56,-26 C36,-18 20,-20 0,-20 C-20,-20 -36,-18 -56,-26 Z';
      const ARM = 'M206,250 C176,240 160,262 146,276 C140,250 130,232 122,214 L84,226 C88,262 100,300 116,322 C130,340 160,338 182,318 L214,296 Z';
      const TOR = 'M224,206 H272 C274,226 284,236 304,244 C328,254 330,290 326,330 L318,390 H190 L192,330 C184,296 180,262 200,246 C216,238 224,228 224,206 Z';
      const FACE = 'M250,84 C286,84 304,110 302,148 C300,184 276,216 252,218 C226,216 202,184 200,148 C198,110 214,84 250,84 Z';
      const sil = (c, w) => p(CR, c, w, c) + p(FLUKE, c, w, c) + SW + p(BLADE, c, w, c) + p(GUARD, c, w, c) + '</g>';
      const cl = t => t < .5 ? bez([246, 350], [250, 420], [340, 404], [386, 340], t * 2) : bez([386, 340], [430, 270], [396, 220], [416, 150], t * 2 - 1);
      return box(2, -54, 496, 622)
        + sil(K, 44) + sil(W, 32) + sil(K, 19)
        + p(CR, G) + p(CR, 'none', 7, GL) + '<g transform="translate(250 295) scale(.925 .94) translate(-250 -295)">' + p(CR, R, 9, K) + clip('wac', CR, p('M250,42 V548 H478 V40 Z', RD, 0, 'none', ' opacity=".55"') + range(5, r => ln(`M0,${270 + r * 34} ${range(9, () => 'q15,-20 30,0 q15,20 30,0 ')}`, r % 2 ? RL : RX, 7))) + '</g>'
        // tail and fluke
        + p(FLUKE, G, 9, K) + clip('waf', FLUKE, p('M416,164 C420,130 440,80 490,56 V170 Z', GD) + ln('M362,78 C372,108 390,136 412,154 M384,88 C394,112 404,132 416,150 M474,74 C464,106 444,136 420,152 M448,80 C440,108 430,130 420,146', GX, 5) + ln('M358,72 C362,98 372,118 386,132', GH, 6)) + p(FLUKE, 'none', 6, K)
        + p(TAIL, G, 9, K) + clip('wat', TAIL, p('M186,420 C262,470 420,430 440,300 V150 H412 C420,240 420,320 370,368 C320,404 250,400 190,376 Z', GD) + range(24, i => { const [x, y, nx, ny] = cl(i / 24), w = 52 - i * 1.5, tx = -ny, ty = nx; return range(5, j => { const o = (j - 2 + (i % 2) * .5) * w / 2.1, a = o - w / 4.2, b = o + w / 4.2; return ln(`M${n1(x + nx * a)},${n1(y + ny * a)} Q${n1(x + nx * o - tx * 13)},${n1(y + ny * o - ty * 13)} ${n1(x + nx * b)},${n1(y + ny * b)}`, GX, 3.6); }); }) + ln('M388,232 C382,280 380,320 350,342', GH, 7)) + p(TAIL, 'none', 6, K)
        // hair behind
        + p(HAIR, GL, 9, K) + clip('wah', HAIR, p('M300,70 C340,130 330,180 366,220 C380,250 376,280 400,290 H300 V200 Z', G) + ln('M186,150 C188,196 160,220 156,262 M176,300 C160,280 168,250 190,226 M324,170 C336,206 360,220 356,256 C354,270 360,278 372,282 M312,196 C320,226 340,246 334,276', GD, 6)) + p(HAIR, 'none', 6, K)
        // body, in a mail of scales
        + p(TOR, S, 9, K) + clip('wab', TOR, p('M224,214 C240,232 262,232 274,214 L276,240 C262,250 236,250 222,240 Z', SD) + p('M176,256 C200,250 224,250 250,260 C276,250 300,250 334,256 V400 H176 Z', R) + range(8, r => range(8, i => p(`M${172 + i * 24 + r % 2 * 12},${268 + r * 17} h24 q0,17 -12,20 q-12,-3 -12,-20 Z`, r % 2 ? RL : R, 3.5, RX))) + ln('M176,258 C200,251 224,251 250,261 C276,251 300,251 334,258', G, 11) + ln('M176,265 C200,258 224,258 250,268 C276,258 300,258 334,265', K, 4)) + p(TOR, 'none', 6, K)
        // sword
        + SW + p(BLADE, I, 9, K) + p('M0,-34 V-240 L12,-214 L15,-34 Z', ID) + ln('M-6,-54 L-4,-200', W, 5) + p('M-9,-20 H9 V40 H-9 Z', RD, 8, K) + dot(0, 48, 15, G, 8, K) + p(GUARD, G, 8, K) + ln('M-46,-34 C-30,-28 -14,-32 6,-32', GH, 5) + '</g>'
        // arm and hand
        + p(ARM, S, 9, K) + clip('waa', ARM, p('M116,322 C130,340 160,338 182,318 L214,296 V270 C180,300 150,320 126,296 C112,270 108,250 104,220 L80,226 C88,262 100,300 116,322 Z', SD)) + ln('M112,232 C118,250 124,262 130,276', SH, 7) + p('M79,232 L126,216 L132,234 L84,252 Z', G, 7, K)
        + p('M74,214 C68,196 74,182 90,178 C108,172 124,178 126,192 C130,206 124,218 112,222 C98,228 80,228 74,214 Z', S, 8, K) + ln('M82,196 C94,190 106,188 118,190 M84,210 C96,204 108,202 120,204', K, 5)
        // face
        + p(FACE, S, 8, K) + clip('waj', FACE, p('M266,84 C300,110 290,190 246,222 H310 V80 Z', SD, 0, 'none', ' opacity=".55"'))
        + p('M211,154 C216,138 236,136 243,152 C238,163 219,164 211,154 Z M291,154 C286,138 266,136 259,152 C264,163 283,164 291,154 Z', W, 3, K) + dot(229, 151, 9, GX) + dot(273, 151, 9, GX) + dot(229, 151, 5, K) + dot(273, 151, 5, K) + dot(226, 147, 3, W) + dot(270, 147, 3, W) + ln('M207,152 C214,137 234,134 243,150 M295,152 C288,137 268,134 259,150', K, 7) + ln('M210,132 C218,125 230,124 240,129 M262,129 C272,124 284,125 292,132', GX, 6) + ln('M247,176 C250,179 254,179 257,176', '#A5613F', 5) + p('M236,190 C243,185 248,187 251,189 C254,187 259,185 266,190 C260,201 242,201 236,190 Z', R, 0) + ln('M233,190 C243,193 259,193 269,190', RX, 4) + dot(214, 174, 8, '#EFA38C', 0, 'none', ' opacity=".6"') + dot(288, 174, 8, '#EFA38C', 0, 'none', ' opacity=".6"')
        + p('M194,176 C178,120 200,68 252,68 C304,68 324,120 308,176 C304,146 292,122 270,98 C262,118 226,122 210,134 C200,144 196,158 194,176 Z', GL, 8, K) + ln('M206,128 C222,112 246,112 262,92 M200,146 C196,116 212,92 238,84 M280,94 C296,110 304,128 306,146', GD, 5) + ln('M212,102 C220,88 236,79 252,78', GH, 6)
        // the round shield
        + dot(292, 336, 82, G, 10, K) + dot(292, 336, 74, 'none', 6, GH) + dot(292, 336, 62, R, 8, K) + clip('was', 'M292,274 a62,62 0 1 0 .1,0 Z', p('M292,274 a62,62 0 0 1 0,124 Z', RD) + range(8, i => p(`M292,336 L${P(at(292, 336, 70, i * 45 - 10))} L${P(at(292, 336, 70, i * 45 + 10))} Z`, i % 2 ? RL : G))) + dot(292, 336, 23, G, 8, K) + dot(286, 329, 8, GH) + range(12, i => dot(...at(292, 336, 72, i * 30 + 15), 5, GX))
        // the name
        + clip('wan', CR, p('M0,412 H500 V480 H0 Z', G, 9, K) + p('M0,417 H500 V427 H0 Z', GH) + p('M0,466 H500 V476 H0 Z', GD)) + ln('M30,414 V340 M470,414 V340', G, 1)
        + text(250, 465, 56, RD, FN, 'WARSZAWA', fit(326) + ' font-weight="bold"' + halo(RD, 4))
        + text(250, 507, 24, GH, FN, '1995', fit(66) + ' font-weight="bold"' + halo(K, 7)); } };

  // ---------- 1995 All-Star Game: the Wolpertinger ----------
  out['allstar_1995.png'] = { colors: ['#A8703A', '#4F7A35', '#2F78B8'],
    about: 'Munich hosts the 1995 All-Star Game, and the logo is a Wolpertinger, mounted on a board the way one hangs in an inn. The animal lives in the forests of the Alps and has a hare\'s head, the antlers of a deer, the wings of a pheasant and fangs, though accounts differ and no two are alike. Bavarian taxidermists put them together from spare parts in the 1800s and sold them to visitors as the local wildlife. The hunting museum in the middle of Munich keeps a permanent display of them. An all-star team is put together on much the same principle. The blue and white lozenges are Bavaria\'s, and All-Star-Spiel is the name of the game in German.',
    svg: () => { const F = '#B9804A', FL = '#DDAE76', FH = '#F8DDB4', FD = '#855228', FX = '#54300F', K = '#1D0F06', W = '#FFFFFF', C = '#FFF3DA', A = '#E9D6AE', AD = '#A98A5C', P1 = '#A63F1E', P2 = '#E08A35', P3 = '#F6C56B', G = '#4F7A35', GL = '#85AE55', GD = '#2C4D1F', O = '#6B3D1C', OL = '#96602F', OD = '#422209', B = '#2F78B8', PK = '#E79A92', FN = 'Showcard Gothic, Rockwell, DejaVu Serif, serif';
      const EAR = 'M196,132 C180,76 142,4 90,-34 C70,-46 58,-34 60,-10 C66,60 108,136 166,176 Z', EIN = 'M180,132 C162,84 128,28 90,-6 C92,48 122,108 164,148 Z';
      const ANT = 'M206,122 C202,86 190,62 186,30 C172,20 160,6 156,-20 C170,-14 182,-6 190,6 C190,-26 194,-54 206,-76 C214,-48 214,-18 212,8 C222,2 230,-6 236,-18 C240,8 230,30 212,40 C214,64 224,88 238,112 Z';
      const HEAD = 'M250,96 C300,96 332,124 338,166 C342,190 366,206 366,236 C366,276 316,306 250,318 C184,306 134,276 134,236 C134,206 158,190 162,166 C168,124 200,96 250,96 Z';
      const WR = [[-172, 196], [-160, 226], [-147, 246], [-134, 256]];
      const wingF = (a, l, c, w) => { const d = `M20,-20 C${l * .5},-36 ${l * .88},-34 ${l},0 C${l * .88},26 ${l * .5},30 20,18 Z`; return `<g transform="translate(202 262) rotate(${a})">` + (c ? p(d, c, w, c) : p(d, P2, 8, K) + range(4, i => { const x = l - 30 - i * 30; return ln(`M${x},${-19 - i} q8,19 0,${36 + i}`, P1, 9) + ln(`M${x - 9},${-21 - i} q8,20 0,${40 + i}`, K, 3); }) + ln(`M30,-2 H${l - 10}`, K, 4) + p(`M${l - 20},-13 C${l - 8},-10 ${l - 3},-6 ${l - 1},0 C${l - 4},6 ${l - 10},10 ${l - 20},13 Z`, P3)) + '</g>'; };
      const COVT = 'M210,300 C150,306 92,280 74,226 C70,206 84,196 100,204 C130,216 180,210 214,236 Z';
      const BOARD = 'M250,470 C214,470 206,452 174,452 H34 C12,452 6,436 10,416 C16,398 8,386 -2,372 C-12,350 2,326 30,326 H470 C498,326 512,350 502,372 C492,386 484,398 490,416 C494,436 488,452 466,452 H326 C294,452 286,470 250,470 Z';
      const DROP = 'M150,446 H350 L338,500 C310,520 280,524 250,540 C220,524 190,520 162,500 Z';
      const LF = 'M0,0 C-8,-10 -22,-6 -22,-20 C-34,-24 -32,-38 -22,-42 C-28,-54 -18,-64 -9,-62 C-6,-76 6,-76 9,-62 C18,-64 28,-54 22,-42 C32,-38 34,-24 22,-20 C22,-6 8,-10 0,0 Z';
      const LV = [[40, 336, -66, 1.05], [96, 334, -28, .95], [66, 344, -100, .8]];
      const leaf = (x, y, r, s, c, w) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">` + (c ? p(LF, c, w, c) : p(LF, G, 8, K) + p('M0,-2 C-8,-10 -20,-6 -20,-20 C-32,-24 -30,-38 -20,-42 C-26,-52 -17,-62 -8,-60 C-6,-70 0,-72 0,-70 Z', GL) + ln('M0,0 V-60 M0,-18 L13,-26 M0,-18 L-13,-26 M0,-36 L12,-44 M0,-36 L-12,-44', GD, 4)) + '</g>';
      const sil = (c, w) => both(p(EAR, c, w, c) + p(ANT, c, w, c) + WR.map(([a, l]) => wingF(a, l, c, w)).join('') + LV.map(q => leaf(...q, c, w)).join('')) + p(HEAD, c, w, c) + p(BOARD, c, w, c) + p(DROP, c, w, c);
      const T1 = (c, e = '') => text(250, 410, 66, c, FN, 'ALL-STAR-SPIEL', fit(430) + e);
      return box(-36, -90, 572, 654)
        + sil(K, 40) + sil(W, 27) + sil(K, 12)
        + p('M120,220 H380 L440,340 H60 Z', K)
        + both(WR.map(([a, l]) => wingF(a, l)).join('') + p(COVT, P1, 8, K) + clip('mucv', COVT, range(5, r => range(8, i => p(`M${64 + i * 22 + r % 2 * 11},${206 + r * 19} h22 q0,18 -11,22 q-11,-4 -11,-22 Z`, r % 2 ? P1 : P2, 4, K)))) + p(COVT, 'none', 6, K))
        // ears, then antlers
        + both(p(EAR, F, 9, K) + clip('mue', EAR, p('M90,-40 C66,-46 54,-34 60,-10 C66,60 108,136 166,176 L172,156 C124,118 86,48 82,-14 Z', FL)) + p(EIN, PK, 6, K) + ln('M106,30 C118,64 136,92 156,116', '#C46A64', 6) + p('M66,-42 C84,-44 102,-26 114,-10 C100,-12 80,-12 60,-4 C56,-22 58,-38 66,-42 Z', K)
          + p(ANT, A, 8, K) + clip('mua', ANT, p('M208,-80 C214,-30 210,10 202,40 C206,70 214,90 226,120 H262 V-70 Z', AD) + [[194, 62], [202, 76], [204, 92], [212, 84], [212, 102], [222, 98], [200, 44], [196, 22]].map(([x, y]) => dot(x, y, 3.6, FD)).join('')) + p(ANT, 'none', 5, K))
        // head
        + p(HEAD, F, 9, K) + clip('muh', HEAD, p('M250,90 C300,90 332,120 340,166 L300,190 C296,150 276,130 250,130 C224,130 204,150 200,190 L160,166 C168,120 200,90 250,90 Z', FL) + both(p('M134,236 C134,276 184,306 250,318 V290 C200,290 164,262 160,220 Z', FD) + p('M170,178 C190,150 230,150 238,182 C236,212 196,220 176,206 Z', FH)) + p('M250,176 C284,196 330,220 324,258 C310,284 280,284 250,280 C220,284 190,284 176,258 C170,220 216,196 250,176 Z', FH)
            + both(ln('M148,214 l14,6 M142,236 l16,0 M150,258 l14,-6', FX, 5))) + p(HEAD, 'none', 6, K)
        
        // eyes: one lid lower than the other
        + both(p('M174,186 C182,162 220,160 232,190 C220,206 186,208 174,186 Z', '#F2B032', 8, K) + dot(206, 187, 10, K) + dot(202, 182, 3.5, W)) + p('M164,166 C188,150 220,156 240,186 C216,176 190,174 172,184 Z', FD, 7, K) + p('M336,158 C312,146 280,152 260,180 C284,170 308,168 328,176 Z', FD, 7, K)
        // nose, mouth, fangs
        + p('M229,222 C238,212 262,212 271,222 C268,238 258,244 250,246 C242,244 232,238 229,222 Z', PK, 7, K) + ln('M238,222 C244,219 252,218 258,220', W, 5) + ln('M250,246 V258', K, 7) + p('M196,254 C214,270 236,268 250,258 C264,268 286,270 304,254 C300,284 278,300 250,300 C222,300 200,284 196,254 Z', '#5B1414', 7, K) + p('M226,290 C236,280 264,280 274,290 C262,300 238,300 226,290 Z', '#D9635B')
        + p('M238,264 H262 L260,284 H240 Z', W, 5, K) + ln('M250,266 V283', K, 4) + both(p('M206,264 L227,267 L213,296 Z', W, 5, K)) + both(range(6, i => dot(204 + i % 3 * 12, 232 + (i > 2 ? 13 : 0), 2.8, FX)) + ln('M190,236 C160,232 134,234 108,244 M190,248 C164,252 140,260 120,272', C, 4))
        // the board
        + p(DROP, W, 9, K) + clip('mud', DROP, '<g transform="translate(250 440)">' + range(5, r => range(17, i => p(`M${(i - 8) * 30},${r * 40 - 22} l15,20 l-15,20 l-15,-20 Z`, B))) + '</g>' + p('M140,440 H360 V478 H140 Z', K, 0, 'none', ' opacity=".22"')) + p(DROP, 'none', 6, K)
        + p(BOARD, O, 9, K) + clip('mub', BOARD, p('M-10,320 H510 V346 H-10 Z', OL) + range(8, i => ln(`M-10,${352 + i * 15} C80,${344 + i * 15} 160,${360 + i * 15} 250,${352 + i * 15} C340,${344 + i * 15} 420,${361 + i * 15} 510,${351 + i * 15}`, i % 2 ? OD : OL, 4)) + ln('M10,338 H490', P3, 4)) + p(BOARD, 'none', 6, K)
        + both(LV.slice().reverse().map(q => leaf(...q)).join('') + dot(70, 334, 14, OL, 7, K) + p('M54,330 C56,314 84,314 86,330 Z', OD, 6, K) + dot(66, 338, 4, FH))
        + T1(K, halo(K, 18)) + T1(C) + `<clipPath id="mutc"><path d="M0,386 H500 V430 H0 Z"/></clipPath><g clip-path="url(#mutc)">${T1(P3)}</g>`
        + text(250, 446, 30, C, FN, 'MÜNCHEN 1995', fit(196) + halo(K, 10)); } };

  // ---------- Tampa Bay's cap insignia: the ray from underneath ----------
  out['tampa_bay_rays_alt_1995.png'] = { colors: ['#092C5C', '#8FBCE6'],
    about: 'A cap insignia: a stingray from below, which is the friendly side. The eyes are on top of the fish. What look like eyes underneath are its nostrils, with the mouth below them and five gill slits on either side. From about April to October, when rays come into the warm shallows of the Gulf beaches, people wading there are told to do the stingray shuffle: slide your feet and never step, so that the ray feels you coming and leaves. The barb is on the tail for those who forget.',
    svg: () => { const N = '#092C5C', NL = '#2B5C9C', NX = '#051836', B = '#8FBCE6', BL = '#C3DEF5', BD = '#5B8EC4', W = '#FFFFFF', Y = '#F5A623', YL = '#FFD07A';
      const DISC = 'M250,28 C284,42 330,70 384,118 C432,160 486,196 508,226 C516,240 508,254 492,260 C420,286 372,340 326,392 C304,416 278,428 250,428 C222,428 196,416 174,392 C128,340 80,286 8,260 C-8,254 -16,240 -8,226 C14,196 68,160 116,118 C170,70 216,42 250,28 Z';
      const PEL = 'M206,392 C176,404 160,430 164,460 C186,462 214,452 234,428 Z';
      const tl = (c, w) => ln('M250,404 C250,452 280,482 326,474 C376,464 384,420 420,404 C448,392 470,404 494,390', c, w);
      const BARB = 'M366,436 L474,452 L440,458 L444,470 L416,464 L418,478 L386,470 Z';
      const sil = (c, w) => p(DISC, c, w, c) + both(p(PEL, c, w, c)) + tl(c, w + 20) + p(BARB, c, w, c);
      const M = 'M170,172 C196,196 304,196 330,172 C326,222 294,250 250,250 C206,250 174,222 170,172 Z';
      return '<g transform="rotate(-9 250 250)">' + box(-34, 0, 568, 512)
        + sil(NX, 40) + sil(W, 27) + sil(NX, 12)
        + tl(NX, 26) + tl(NL, 15) + tl(BD, 5) + p(BARB, Y, 7, NX) + p('M372,442 L452,453 L400,460 Z', YL)
        + both(p(PEL, BL, 8, NX) + ln('M182,442 C188,428 198,418 210,410 M200,442 C206,432 212,424 220,418', BD, 5))
        // the dark upper side shows as a rim
        + p(DISC, N, 9, NX) + clip('tbd', DISC, p('M250,28 C216,42 170,70 116,118 C68,160 14,196 -8,226 L20,232 C70,190 180,90 250,64 Z', NL)
          + '<g transform="translate(250 236) scale(.9 .88) translate(-250 -236)">' + p(DISC, W, 7, NX) + clip('tbe', DISC, both(p('M-20,200 C60,250 140,300 188,372 C206,398 230,408 250,408 V440 H100 L-20,300 Z', BL)) + p('M250,20 L520,200 V240 C430,190 340,86 250,20 Z', BL) + p('M504,250 C420,286 372,340 326,392 C304,412 278,420 250,420 C222,420 196,412 174,384 C128,328 80,274 -4,240 L-10,300 L170,440 H330 L510,300 Z', B)
            + both(ln('M20,238 C44,240 64,236 80,226 M112,146 C92,176 60,204 30,222 M134,164 C118,200 84,232 50,246 M150,196 C140,228 116,256 88,272 M160,236 C154,262 138,284 118,300 M172,274 C168,296 158,314 144,328', B, 7))) + '</g>') + p(DISC, 'none', 6, NX)
        // the face
        + '<g transform="translate(250 190) scale(1.3 1.22) translate(-250 -184)">' + both(p('M196,136 C196,116 226,112 238,130 C242,142 232,156 218,156 C204,156 196,148 196,136 Z', N, 6, NX) + p('M204,132 C208,122 222,122 228,130 C222,134 212,136 204,132 Z', BD) + dot(224, 142, 5, W))
        + p(M, N, 8, NX) + clip('tbm', M, p('M166,170 C196,198 304,198 334,170 V190 C304,216 196,216 166,190 Z', W) + range(11, i => ln(`M${182 + i * 13.6},176 V214`, NX, 4)) + ln('M170,192 C200,215 300,215 330,192', NX, 5) + p('M206,246 C222,226 278,226 294,246 V260 H206 Z', BD)) + p(M, 'none', 7, NX) + '</g>'
        + both(range(5, i => ln(`M${164 + i * 8},${294 + i * 18} q12,12 28,6`, N, 8)))
        + ln('M250,312 V376', B, 7) + '</g>'; } };

  // ---------- Richmond's cap insignia: the bird box ----------
  out['richmond_flying_squirrels_alt_1995.png'] = { colors: ['#D31245', '#BABCBE'],
    about: 'A cap insignia: the squirrel at home, in a house that was put up for bluebirds. Southern flying squirrels take over bird boxes in wooded places, and an old woodpecker hole will do as well. They sleep in them through the day, several to a box when it is cold, and come out after dark, which is what the eyes are for. The box is in the club\'s crimson, under a roof of gray shingles.',
    svg: () => { const R = '#D31245', RL = '#EE4C74', RD = '#960B2F', RX = '#5F051C', S = '#BABCBE', SL = '#E2E4E6', SD = '#85898E', N = '#14213D', NL = '#33456F', K = '#0A1122', W = '#FFFFFF', F = '#9A765C', FL = '#C7A486', FH = '#F3E0CB', FD = '#6B4C38', PK = '#E9A79B';
      const BOX = 'M74,196 L250,70 L426,196 V462 H74 Z', ROOF = 'M250,-6 L486,170 L452,226 L250,82 L48,226 L14,170 Z';
      const HEAD = 'M250,176 C318,174 362,216 366,274 C366,330 318,372 250,374 C182,372 134,330 134,274 C138,216 182,174 250,176 Z';
      const EAR = 'M150,262 C116,250 104,214 118,188 C126,172 150,172 168,184 C184,194 196,208 200,222 Z';
      const PAW = 'M150,402 C142,380 152,358 172,358 C180,348 196,350 202,360 C216,358 226,372 222,390 C220,408 204,416 186,416 C168,418 156,414 150,402 Z';
      const PERCH = 'M54,440 H446 V486 H54 Z';
      const sil = (c, w) => p(BOX, c, w, c) + p(ROOF, c, w, c) + p(PERCH, c, w, c);
      const shin = range(8, i => { const x = 250 + i * 29.5, y = -6 + i * 22, x2 = 250 + i * 25.3, y2 = 82 + i * 18; return p(`M${n1(x)},${n1(y)} L${n1(x + 29.5)},${n1(y + 22)} L${n1(x2 + 25.3)},${n1(y2 + 18)} L${n1(x2)},${n1(y2)} Z`, i % 2 ? S : SL, 5, K); });
      return box(-12, -34, 524, 548)
        + sil(K, 40) + sil(W, 27) + sil(K, 12)
        + p(BOX, R, 9, K) + clip('ricb', BOX, range(7, i => p(`M${74 + i * 51},60 h49 V470 h-49 Z`, i % 2 ? R : '#C20F3E') + ln(`M${74 + i * 51},60 V470`, RX, 5) + ln(`M${82 + i * 51},80 V440`, RL, 4)) + range(12, i => ln(`M${96 + i * 29},${[250, 410, 200, 160, 150, 140, 150, 170, 190, 410, 240, 380][i]} q5,14 0,28`, RD, 4)) + p('M40,220 L250,72 L460,220 V250 L250,104 L40,250 Z', K, 0, 'none', ' opacity=".35"')) + p(BOX, 'none', 6, K)
        // the door
        + dot(250, 292, 134, S, 9, K) + dot(250, 292, 126, 'none', 6, SL) + dot(250, 292, 114, N, 8, K) + clip('rich', 'M250,178 a114,114 0 1 0 .1,0 Z', ln('M160,226 C190,190 230,184 260,186', NL, 9)) + range(6, i => { const [x, y] = at(250, 292, 124, i * 60 + 30); return dot(x, y, 6, SD, 4, K); })
        // the tenant
        + both(p(EAR, F, 9, K) + p('M146,240 C128,230 122,210 130,198 C140,188 160,196 172,212 Z', PK, 5, K))
        + p(HEAD, F, 9, K) + clip('ricq', HEAD, p('M130,274 C134,210 182,170 250,172 C318,170 366,210 370,274 C340,214 300,200 250,200 C200,200 160,214 130,274 Z', FL) + both(p('M134,300 C150,350 200,376 250,376 V330 C200,340 160,330 150,280 Z', FH) + p('M150,262 C160,220 224,214 240,262 C244,306 220,330 190,328 C160,324 146,298 150,262 Z', FD)) + p('M250,248 C270,280 312,300 306,336 C296,364 270,376 250,376 C230,376 204,364 194,336 C188,300 230,280 250,248 Z', FH) + ln('M206,190 l10,9 M294,190 l-10,9 M228,184 l6,10 M272,184 l-6,10', FD, 5)) + p(HEAD, 'none', 6, K)
        + both(dot(186, 278, 46, K) + dot(186, 279, 38, N) + p('M155,290 C166,314 206,316 218,290 C210,328 164,330 155,290 Z', NL) + dot(170, 260, 13, W) + dot(204, 296, 6.5, W))
        + p('M232,314 C240,306 260,306 268,314 C266,326 256,332 250,333 C244,332 234,326 232,314 Z', PK, 6, K) + ln('M250,333 V342 M224,342 C234,352 244,350 250,342 C256,350 266,352 276,342', K, 6) + p('M237,347 H263 L260,368 H240 Z', W, 5, K) + ln('M250,349 V366', K, 4)
        + both(ln('M212,330 C184,330 150,338 118,352 M212,340 C190,346 166,358 146,372', W, 4))
        // perch, with the paws over it
        + p(PERCH, S, 9, K) + p('M60,446 H440 V457 H60 Z', SL) + p('M60,474 H440 V482 H60 Z', SD) + ln('M80,466 C140,461 200,470 260,465 M300,467 H410', SD, 4)
        + '<g transform="translate(0 50)">' + both(p(PAW, F, 8, K) + p('M158,376 C164,366 176,364 184,366 C196,362 208,366 214,374 C200,370 176,370 158,376 Z', FL) + ln('M176,412 V392 M196,413 V392', K, 6)) + '</g>'
        // roof
        + p(ROOF, S, 9, K) + clip('ricr', ROOF, both(shin)) + p(ROOF, 'none', 9, K); } };

  // Accents and Cyrillic as numeric references, so a page with no declared encoding cannot garble them.
  for (const l of Object.values(out)) { const draw = l.svg; l.svg = () => draw().replace(/[^\x00-\x7f]/g, c => `&#${c.codePointAt(0)};`); }
  return out;
};
