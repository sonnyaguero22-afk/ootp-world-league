// The 1977 primary marks of Ho Chi Minh City, São Paulo, Melbourne, Munich and Dubai. Same rules as logos/sixties.js:
// a different idea each, built on the city's own craft and history. `data-edge` marks the outline.
module.exports = ({ SANS }) => {
  const W = '#fff', out = {};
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
  const at = (x, y, a, s, inner) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${inner}</g>`;
  const starD = (cx, cy, r) => 'M' + Array.from({ length: 10 }, (_, i) => pol(cx, cy, i % 2 ? r * 0.4 : r, -Math.PI / 2 + i * Math.PI / 5)).join(' L') + ' Z';

  // ---------- Ho Chi Minh City: the house of dragons, afloat ----------
  out['saigon_rivermen_1977.png'] = { colors: ['#9C2230', '#58B5A0'], about: 'Saigon fell to the armies of the communist North on April 30, 1975, and the South Vietnam it was the capital of ceased to exist. On July 2, 1976 the country was reunified as the Socialist Republic of Vietnam, and the city was officially renamed for Ho Chi Minh, the North\'s leader, who had died in 1969. The club carries the new name from 1977: TP. is short for thành phố, city, though many people there went on saying Sài Gòn. The roof is the Dragon House, the shipping office a French line put up on the wharf in the 1860s, with two dragons on its ridge facing the moon. Ho Chi Minh sailed from that wharf as a ship\'s hand in 1911. In the crest the yellow star of the new state sits where the moon was, and the house is afloat, rowed by a crew in the checked scarf of the southern rivers, the khăn rằn. Those years were hard ones: hundreds of thousands of people who had served the old government were held in re-education camps, and many thousands more left by sea in small boats.',
    svg: () => { const R = '#9C2230', Rd = '#6B1220', T = '#58B5A0', Td = '#1F6A5E', K = '#1A0D10', C = '#FFF3D9', Y = '#F6BE2C', O = '#E2702E', S = '#C98A58';
      const ROOF = 'M16,150 C24,184 50,206 84,214 H416 C450,206 476,184 484,150 C458,170 420,164 392,108 H108 C80,164 42,170 16,150 Z';
      const HALL = 'M72,205 H428 V385 H72 Z';
      const HULL = 'M10,326 C44,350 90,360 140,362 H360 C410,360 456,350 490,326 C486,408 420,484 250,486 C80,484 14,408 10,326 Z';
      const body = 'M126,110 C96,96 92,66 116,60 C138,56 140,84 160,86 C176,86 178,70 188,58';
      const dragon = ln('M126,110 C110,112 92,102 82,86', K, 20) + ln(body, K, 28) + ln('M126,110 C112,110 98,102 88,90', Td, 8) + p('M90,94 L62,82 L80,78 L70,60 L92,76 Z', Y, 5, K) + ln(body, T, 16) + ln(body, Td, 5, ' stroke-dasharray="1 10"')
        + p('M176,68 C170,46 182,30 200,32 L226,44 C228,52 222,56 212,55 L224,64 C216,74 200,74 192,70 Z', T, 6, K) + ln('M186,36 C180,24 170,20 160,22 M196,32 C194,20 186,12 178,10', K, 11) + ln('M186,36 C180,24 170,20 160,22 M196,32 C194,20 186,12 178,10', Y, 5) + dot(200, 45, 5, Y, 3, K)
        + ln('M130,100 L122,120 M160,92 L160,118', K, 14) + ln('M130,100 L123,117 M160,92 L160,117', T, 6);
      const tiles = [122, 144, 166, 188].map((y, j) => range(24, i => { const x = 20 + i * 20 + (j % 2) * 10; return `<path d="M${x},${y} a10,15 0 0 0 20,0" fill="${j % 2 ? '#B5303D' : R}" stroke="${Rd}" stroke-width="4"/>`; })).join('');
      const eave = 'M16,150 C24,184 50,206 84,214 H416 C450,206 476,184 484,150 C472,176 446,192 412,196 H88 C54,192 28,176 16,150 Z';
      // one oarsman, facing left, leaning into the stroke
      const chk = 'M-31,-8 C-31,-32 -14,-44 6,-42 C26,-40 34,-26 32,-8 C20,-18 -10,-20 -31,-8 Z';
      const man = ln('M-54,34 L6,132', K, 15) + ln('M-54,34 L6,132', Y, 7)
        + p('M4,26 C-14,30 -22,48 -20,76 L-24,150 H52 L50,72 C48,40 30,24 4,26 Z', T, 7, K) + ln('M30,56 C36,80 34,110 34,140', Td, 6)
        + p('M-26,-10 C-30,2 -36,10 -36,14 L-27,16 C-28,28 -18,34 -6,30 L-4,38 L20,36 L22,4 L24,-14 Z', S, 7, K)
        + p('M22,-14 C38,-4 50,14 48,40 L36,34 L28,44 C28,20 20,4 12,-8 Z', W, 6, K) + ln('M27,2 L42,10 M31,18 L46,24', R, 4.5) + ln('M22,-4 C32,8 38,22 38,36', R, 4)
        + p(chk, W, 7, K) + clip('sg77c', chk, ln('M-34,-24 C-10,-38 14,-38 40,-24 M-34,-12 C-10,-26 14,-26 40,-12', R, 5) + ln('M-20,-46 V0 M-6,-46 V0 M8,-46 V0 M22,-46 V0', R, 4.5)) + ln(chk, K, 6)
        + p('M-23,3 C-18,-3 -12,-3 -8,2 C-13,6 -18,6 -23,3 Z', W, 3, K) + dot(-17, 2, 3.4, K) + ln('M-22,-6 L-9,-8', K, 4) + ln('M-26,20 L-16,19', K, 4)
        + ln('M10,50 C-4,72 -22,76 -38,64', K, 27) + ln('M10,50 C-4,72 -20,76 -32,66', T, 15) + dot(-40, 60, 11, S, 6, K);
      const crew = [166, 266, 366].map(x => at(x, 266, 0, 1, man)).join('');
      const HI = 'M30,352 C70,372 110,378 146,379 H354 C390,378 430,372 470,352 C452,420 384,468 250,470 C116,468 48,420 30,352 Z';
      return box(6, 6, 488, 488) + [ROOF, HALL, HULL].map(d => p(d, K, 24, K)).join('') + ln('M108,108 H392', K, 30)
        + f(HALL, C) + clip('sg77h', HALL, range(15, i => { const a = -Math.PI + (i + .5) * Math.PI / 15; return f(`M250,400 L${pol(250, 400, 330, a - .055)} L${pol(250, 400, 330, a + .055)} Z`, '#FFD98B'); }) + dot(250, 400, 150, O) + crew + f('M66,205 H88 V390 H66 Z M412,205 H434 V390 H412 Z', R) + ln('M90,205 V390 M410,205 V390', K, 6))
        + flip(dragon) + p('M96,118 L108,100 H392 L404,118 Z', Y, 7, K) + p(ROOF, R, 0, 'none') + clip('sg77r', ROOF, tiles) + ln(ROOF, K, 8) + p('M96,120 L108,102 H392 L404,120 Z', Y, 7, K) + p(eave, T, 7, K) + ln('M92,205 H408', C, 6, ' stroke-dasharray="1 15"')
        + dot(250, 66, 40, R, 9, K) + dot(250, 66, 33, 'none', 3, Y) + f(starD(250, 68, 27), Y)
        + p(HULL, R, 8, K) + ln('M24,346 C70,370 110,376 146,377 H354 C390,376 430,370 476,346', Y, 6) + clip('sg77u', HULL, f('M0,456 C60,440 80,470 125,456 S190,440 250,456 S330,470 375,456 S440,440 500,456 V500 H0 Z', T) + ln('M60,474 q30,-12 60,0 t60,0 t60,0 t60,0 t60,0 t60,0', C, 4)) + ln(HULL, K, 8)
        + `<text x="250" y="417" ${SANS} font-size="35" fill="${C}" text-anchor="middle" textLength="368" lengthAdjust="spacingAndGlyphs">TP. HỒ CHÍ MINH</text>`
        + `<text x="250" y="444" ${SANS} font-size="20" fill="${Y}" text-anchor="middle" letter-spacing="8">RIVERMEN</text>`;
    } };

  // ---------- São Paulo: the black jaguar on the pavement ----------
  out['são_paulo_jaguares_1977.png'] = { colors: ['#B50514', '#000000'], about: 'Some jaguars are born black, and from close by the rosettes still show in the coat. The 1977 mark brings one down the sidewalk straight at you, shoulders up and one paw out. The sidewalk is São Paulo\'s own: in the 1960s Mirthes Bernardes, who worked for the city, drew the map of São Paulo state with three square tiles, one white, one black and one cut corner to corner, and it was laid along the avenues until people knew the city by its pavement. The name is set into the stones below in the fat rounded letters of the decade. The country was still under the military government that took power in 1964. In 1977 students marched through the center of São Paulo against it, the first big street protests there in years.',
    svg: () => { const R = '#B50514', Rd = '#7A0410', K = '#0C0A0B', J = '#1D191C', Jl = '#3A3238', Y = '#F6B32A', C = '#FFF6E8';
      const DISC = 'M250,14 A212,212 0 0 1 452,290 L484,380 V486 H16 V380 L48,290 A212,212 0 0 1 250,14 Z';
      const poly = pts => 'M' + pts.join(' L') + ' Z';
      // B black, . white, 1 to 4 cut corner to corner with the black half at that corner (clockwise from top left)
      const TL = ['.3BB4.', '3BBB1.', '.2BB4.', '..2BB4', '.3BB4.', '3BBB1.'], N5 = TL.length;
      const floor = TL.map((row, j) => range(23, i => { const c = row[(i + 1) % 6], w = 22, h = 22, u = 8 + i * w, v = 268 + j * h, q4 = [[u, v], [u + w, v], [u + w, v + h], [u, v + h]]; return c === '.' ? '' : p(poly(c === 'B' ? q4 : q4.filter((_, k) => k !== (+c + 1) % 4)), K, .8, K); })).join('');
      const ros = (x, y, r, a = 0) => at(x, y, a, r / 10, ln('M-9,-3 C-7,-10 0,-11 4,-9 M9,-4 C11,2 8,8 4,9 M-3,10 C-9,8 -11,4 -10,1', '#C22A33', 4.4) + dot(0, 0, 2, '#C22A33'));
      const tail = 'M356,196 C430,176 428,92 388,76 C370,70 356,82 362,96';
      const shoulder = 'M250,96 C214,72 164,78 146,122 C128,160 122,214 134,262 L128,330 C126,352 146,362 172,360 C196,360 204,348 200,330 L210,276 H290 L300,336 C296,376 316,398 346,396 C378,398 394,382 388,356 L372,262 C378,206 372,160 354,122 C336,78 286,72 250,96 Z';
      const head = 'M250,128 C228,126 206,130 192,140 C186,122 166,114 152,124 C140,134 144,156 162,166 C152,184 150,204 158,222 C166,242 184,250 194,262 C204,292 226,306 250,306 C274,306 296,292 306,262 C316,250 334,242 342,222 C350,204 348,184 338,166 C356,156 360,134 348,124 C334,114 314,122 308,140 C294,130 272,126 250,128 Z';
      const claw = (x, y, s) => at(x, y, 0, s, ln('M-13,-14 V0 M13,-14 V0', '#000', 5) + p('M-28,2 l6,15 l6,-15 Z M-6,5 l6,16 l6,-16 Z M16,2 l6,15 l6,-15 Z', C, 3, K));
      const face = p('M160,146 C152,134 166,126 178,134 C184,138 184,146 178,152 Z', R, 0, 'none') + p('M340,146 C348,134 334,126 322,134 C316,138 316,146 322,152 Z', R, 0, 'none')
        + f('M250,138 C240,160 240,190 226,214 C214,234 200,240 200,252 C212,262 232,250 250,250 C268,250 288,262 300,252 C300,240 286,234 274,214 C260,190 260,160 250,138 Z', Jl)
        + p('M176,184 C194,176 214,184 224,204 C206,212 186,206 176,184 Z', Y, 6, '#000') + p('M324,184 C306,176 286,184 276,204 C294,212 314,206 324,184 Z', Y, 6, '#000') + f('M203,183 q8,10 2,24 q-9,-10 -2,-24 Z M297,183 q-8,10 -2,24 q9,-10 2,-24 Z', '#000')
        + ln('M168,170 C190,162 214,172 230,194 M332,170 C310,162 286,172 270,194', '#000', 8) + ln('M166,164 C188,154 212,162 230,182 M334,164 C312,154 288,162 270,182', '#C22A33', 4)
        + p('M204,250 C196,262 204,276 220,274 L228,262 H272 L280,274 C296,276 304,262 296,250 C284,240 266,244 250,246 C234,244 216,240 204,250 Z', C, 5, '#000')
        + p('M216,266 C222,284 234,298 250,298 C266,298 278,284 284,266 C270,258 262,262 250,262 C238,262 230,258 216,266 Z', Rd, 6, '#000') + f('M232,290 C236,278 264,278 268,290 C258,300 242,300 232,290 Z', '#EC6A6A')
        + p('M221,264 L229,286 L237,265 Z M279,264 L271,286 L263,265 Z', W, 3, '#000') + f('M241,266 h18 v5 h-18 Z', W)
        + p('M230,232 C238,226 262,226 270,232 C268,244 258,252 250,252 C242,252 232,244 230,232 Z', R, 6, '#000') + dot(212, 256, 2.5, K) + dot(222, 253, 2.5, K) + dot(288, 256, 2.5, K) + dot(278, 253, 2.5, K)
        + ln('M202,254 C184,254 168,260 154,270 M204,262 C190,268 178,276 168,288 M298,254 C316,254 332,260 346,270 M296,262 C310,268 322,276 332,288', C, 3.5)
        + [[212, 150, 7, 0], [288, 150, 7, 90], [234, 160, 5, 40], [266, 160, 5, 0], [172, 218, 6, 0], [328, 218, 6, 80], [186, 236, 5, 30], [314, 236, 5, 0]].map(a => ros(...a)).join('');
      const spots = [[176, 108, 12, 0], [208, 100, 9, 60], [324, 108, 12, 90], [292, 100, 9, 0], [146, 180, 9, 0], [150, 260, 12, 40], [182, 284, 10, 0], [160, 306, 10, 90], [178, 326, 8, 0], [356, 176, 9, 30], [350, 254, 12, 0], [318, 286, 10, 70], [350, 300, 12, 20], [324, 326, 10, 0], [362, 334, 10, 90]].map(a => ros(...a)).join('');
      // J A G U A R E S, one fat width, each in a 44 x 52 cell
      const L = { J: 'M36,2 V34 C36,56 4,56 4,36', A: 'M3,50 V22 C3,-4 41,-4 41,22 V50 M3,32 H41', G: 'M40,13 C36,-4 3,-4 3,26 C3,56 41,54 41,30 H26', U: 'M3,2 V30 C3,56 41,56 41,30 V2', R: 'M4,50 V2 H22 C46,2 46,30 22,30 H8 M24,30 L41,50', E: 'M39,2 H4 V50 H39 M4,26 H33', S: 'M39,10 C32,-3 4,-2 5,13 C6,28 40,22 40,38 C40,54 8,54 3,41' };
      const word = [...'JAGUARES'].map((c, i) => `<path transform="translate(${n1(38.5 + i * 54.5)} 411)" d="${L[c]}" fill="none" stroke="#C" stroke-width="#W" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
      const wd = (c, w) => word.replace(/#C/g, c).replace(/#W/g, w);
      const IN = 'M250,26 A200,200 0 0 1 440,288 L472,382 V396 H28 V382 L60,288 A200,200 0 0 1 250,26 Z';
      return box(6, 4, 488, 492) + p(DISC, K, 20, K) + p(DISC, C, 5, C) + f(IN, R)
        + clip('sp77', IN, range(9, i => f(`M250,250 L${pol(250, 250, 330, -Math.PI + (i + .5) * Math.PI / 9 - .07)} L${pol(250, 250, 330, -Math.PI + (i + .5) * Math.PI / 9 + .07)} Z`, '#CE1F2B')) + f('M0,268 H500 V400 H0 Z', C) + floor + ln('M0,268 H500', K, 7))
        + f('M24,396 H476 V478 H24 Z', K) + wd(C, 13)
        + ln(tail, C, 38) + ln(tail, K, 30) + p(shoulder, C, 14, C) + ln(tail, J, 18) + ln(tail, '#C22A33', 7, ' stroke-dasharray="9 16"')
        + p(shoulder, J, 8, K) + spots + claw(164, 350, .95) + claw(346, 386, 1.2) + at(250, 212, 0, 1.2, `<g transform="translate(-250 -212)">${p(head, '#C22A33', 12, '#C22A33') + p(head, J, 6, K) + face}</g>`);
    } };

  // ---------- Melbourne: the hooded racehorse ----------
  out['melbourne_aces_1977.png'] = { colors: ['#E6E6E6', '#000000'], about: 'The Melbourne Cup has been run at Flemington since 1861, on the first Tuesday of November since the 1870s, and the city takes the day off for it: the race that stops a nation. In 1974 and 1975 the same horse, Think Big, won it twice running for the trainer Bart Cummings. The Aces, a club with a playing card for a badge, were always going to end up at the races. The 1977 crest is a grey in a racing hood, the ace of spades sewn on the cheek, coming up through a horseshoe hung with its ends up, the way that keeps the luck in. The gold behind it is the Cup.',
    svg: () => { const K = '#0D0D10', S = '#E6E6E6', Sd = '#A6ACB4', Sm = '#C7CCD2', D = '#4A4F58', Y = '#EDB72E', Yl = '#FAD66A', P = '#E79AA0';
      const SHOE = 'M66,112 C20,180 12,262 40,338 C74,428 156,486 250,486 C344,486 426,428 460,338 C488,262 480,180 434,112 L362,142 C396,196 404,254 384,310 C362,364 310,398 250,398 C190,398 138,364 116,310 C96,254 104,196 138,142 Z';
      const HOL = 'M138,142 C104,196 96,254 116,310 C138,364 190,398 250,398 C310,398 362,364 384,310 C404,254 396,196 362,142 C330,120 170,120 138,142 Z';
      const HORSE = 'M206,60 C202,40 206,22 218,8 C232,20 238,38 238,56 C268,66 300,92 326,122 C352,150 384,176 410,196 C430,212 434,236 422,250 C414,262 398,268 384,264 C376,276 360,276 350,266 C330,254 316,256 300,262 C288,268 280,280 282,298 C290,340 316,370 350,400 V440 H60 V320 C84,260 100,200 130,140 C148,104 174,74 206,60 Z';
      const HOOD = 'M206,60 C202,40 206,22 218,8 C232,20 238,38 238,56 C268,66 300,92 326,122 C330,146 330,166 320,186 C322,214 316,240 300,262 C288,268 280,280 282,298 C230,300 170,280 116,240 C116,204 124,160 136,128 C152,98 176,74 206,60 Z';
      const spade = (x, y, s, c) => at(x, y, 0, s, f('M0,-50 C14,-26 46,-10 46,18 C46,42 18,48 6,30 C8,44 14,52 24,58 H-24 C-14,52 -8,44 -6,30 C-18,48 -46,42 -46,18 C-46,-10 -14,-26 0,-50 Z', c));
      const lock = (d, c) => p(d, c, 7, K);
      const mane = lock('M190,62 C150,52 112,58 84,84 C108,80 120,86 126,96 C96,92 60,104 40,136 C66,124 84,128 94,138 C66,144 44,166 36,200 C58,180 78,178 92,186 C74,200 62,224 64,254 C80,230 98,220 114,226 L150,130 Z', D) + ln('M176,72 C146,70 124,74 108,82 M140,102 C112,104 88,114 72,124 M124,148 C100,154 82,164 68,176 M112,196 C98,204 88,214 82,224', Sd, 6);
      const nails = [[-1, 62, 176], [-1, 58, 226], [-1, 64, 276], [1, 438, 176], [1, 442, 226], [1, 436, 276]].map(([, x, y]) => `<rect x="${x - 8}" y="${y - 11}" width="16" height="22" rx="4" fill="${K}"/><rect x="${x - 3}" y="${y - 7}" width="6" height="9" rx="2" fill="${S}"/>`).join('');
      const groove = 'M88,130 C52,186 46,254 70,322 M412,130 C448,186 454,254 430,322';
      const above = 'M0,0 H500 V300 H388 C364,360 310,392 250,392 C190,392 136,360 112,300 H0 Z';
      return box(8, 52, 484, 442) + [SHOE, HOL].map(d => p(d, K, 24, K)).join('') + clip('ml77o', above, `<g transform="translate(44 58) scale(.82)">${p(HORSE, K, 40, K) + p('M190,62 C150,52 112,58 84,84 L40,136 L36,200 L64,254 L150,230 Z', K, 30, K)}</g>`)
        + f(HOL, Y) + clip('ml77h', HOL, range(11, i => { const a = -Math.PI + (i + .5) * Math.PI / 11 * 1.0; return f(`M250,300 L${pol(250, 300, 260, a - .07)} L${pol(250, 300, 260, a + .07)} Z`, Yl); }))
        + p(SHOE, S, 9, K) + clip('ml77s', SHOE, ln('M66,112 C20,180 12,262 40,338 C74,428 156,486 250,486 C344,486 426,428 460,338 C488,262 480,180 434,112', Sd, 22) + ln('M80,116 C36,184 30,262 56,332 C86,416 160,470 250,470 C340,470 414,416 444,332 C470,262 464,184 420,116', W, 6)) + ln(SHOE, K, 9) + ln(groove, K, 20) + ln(groove, D, 12) + nails
        + clip('ml77a', above, `<g transform="translate(44 58) scale(.82)">` + mane + p(HORSE, Sm, 9, K) + clip('ml77b', HORSE, f('M118,238 C170,284 230,304 284,300 C292,340 316,370 350,400 V440 H60 Z', Sm) + f('M282,296 C250,330 240,370 250,420 H360 L350,390 C316,370 290,340 282,296 Z', Sd) + ln('M150,290 C146,320 150,350 164,380 M190,306 C186,330 190,356 200,390', Sd, 8) + f('M384,264 C398,268 414,262 422,250 C434,236 430,212 410,196 C400,206 392,214 388,226 C376,238 374,254 384,264 Z', P) + f('M318,190 C340,214 356,232 350,270 L296,268 C312,250 322,220 318,190 Z', Sd))
          + p('M400,214 C410,208 420,216 418,226 C410,232 400,226 400,214 Z', K, 1, K) + ln('M424,246 C408,250 396,248 386,240', K, 6) + ln('M344,150 C360,168 378,184 394,196', W, 8)
          + p(HOOD, K, 7, K) + ln('M214,54 C212,40 214,30 219,22 C226,32 228,44 228,54', D, 7) + ln('M127,232 C176,268 228,288 274,288 C274,272 282,258 294,252 C306,236 312,214 310,190', S, 7) + ln('M318,126 C290,96 262,76 236,68', S, 5)
          + p('M276,106 C296,108 312,122 316,142 C304,156 282,154 270,142 C264,128 266,114 276,106 Z', S, 0, 'none') + p('M282,118 C294,116 306,126 308,138 C300,146 286,144 278,136 C276,128 278,122 282,118 Z', '#5B3418', 4, K) + dot(296, 128, 4, W)
          + spade(214, 184, 1.16, W)
          + ln('M306,226 C332,226 352,236 372,250', K, 13) + ln('M306,226 C332,226 352,236 372,250', Y, 6) + dot(372, 250, 11, Y, 6, K) + '</g>')
        + ln('M112,300 C136,360 190,398 250,398 C310,398 364,360 388,300', K, 9)
        + `<path id="ml77t" d="M54,322 C86,410 160,458 250,458 C340,458 414,410 446,322" fill="none"/><text ${SANS} font-size="45" fill="${K}" text-anchor="middle"><textPath href="#ml77t" startOffset="50%" textLength="452" lengthAdjust="spacingAndGlyphs">MELBOURNE ACES</textPath></text>`;
    } };

  // ---------- Munich: the cowl that is a tent ----------
  out['munich_monks_1977.png'] = { colors: ['#000000', '#FFEA01'], about: 'For the 1972 Olympics Munich hung a roof of steel cable and clear acrylic over its new park, held up by tall masts like a circus tent. The architects were Günter Behnisch and his partners, with Frei Otto, who had been designing tents for twenty years. In the 1977 crest the roof is a monk\'s habit. His cowl is the highest peak, the cables run down over his shoulders, and he holds up two fingers in blessing and a red book in the other hand, as the Münchner Kindl does on the city\'s coat of arms. The lozenges at the foot are Bavaria\'s, turned from white and blue to the club\'s black and gold. The Games the roof was built for are remembered above all for the attack of September 1972, when Palestinian gunmen took members of the Israeli team hostage and eleven of them were killed, along with a German policeman.',
    svg: () => { const K = '#0B0B0B', Y = '#FFEA01', Yd = '#E5B800', Yl = '#FFF68F', S = '#F4C7A1', Sd = '#DE9C74', R = '#C8202F', C = '#FFFDF0', H = '#1C1A18';
      const SH = 'M250,12 C262,64 296,100 336,106 C366,106 386,84 398,54 C410,92 434,116 470,124 V292 C470,392 380,448 250,490 C120,448 30,392 30,292 V124 C66,116 90,92 102,54 C114,84 134,106 164,106 C204,100 238,64 250,12 Z';
      const IN = 'M250,58 C268,96 300,120 338,124 C364,122 384,108 397,88 C410,114 430,132 454,138 V292 C454,380 370,434 250,473 C130,434 46,380 46,292 V138 C70,132 90,114 103,88 C116,108 136,122 162,124 C200,120 232,96 250,58 Z';
      const HAB = 'M250,40 C262,96 296,130 352,146 C360,196 392,240 460,262 V352 H40 V262 C108,240 140,196 148,146 C204,130 238,96 250,40 Z';
      const TENT = 'M40,80 H190 L160,146 C146,200 104,244 40,262 Z';
      const net = range(8, i => { const d = 16 + i * 21, k = 1 - i * .085; return ln(`M40,${n1(140 + d)} C70,${n1(140 + d - 6 * k)} 90,${n1(140 + d - 24 * k)} 103,${n1(140 + d - 52 * k)} C116,${n1(140 + d - 30 * k)} 136,${n1(140 + d - 18 * k)} 190,${n1(140 + d - 14 * k)}`, K, 3.5); })
        + range(9, i => { const u = (i - 4) / 4; return ln(`M${n1(103 + u * 26)},80 C${n1(103 + u * 40)},140 ${n1(103 + u * 72)},180 ${n1(103 + u * 90)},280`, K, 3.5); });
      const cab = range(11, i => { const u = (i - 5) / 5; return ln(`M${n1(250 + u * 5)},40 C${n1(250 + u * 14)},110 ${n1(250 + u * 86)},140 ${n1(250 + u * 112)},190 C${n1(250 + u * 130)},240 ${n1(250 + u * 170)},262 ${n1(250 + u * 235)},${n1(352 - Math.abs(u) * 66)}`, Yd, 3.5); });
      const COWL = 'M250,112 C206,126 186,168 190,210 C194,252 220,276 250,276 C280,276 306,252 310,210 C314,168 294,126 250,112 Z';
      const FACE = 'M250,140 C220,142 206,172 208,204 C210,238 228,262 250,262 C272,262 290,238 292,204 C294,172 280,142 250,140 Z';
      const face = p(COWL, K, 6, Y) + p(FACE, S, 6, K) + clip('mn77f', FACE, f('M200,136 H300 V166 C280,152 220,152 200,166 Z', '#6A3B1C') + dot(216, 218, 11, '#F0977A') + dot(284, 218, 11, '#F0977A'))
        + ln('M222,186 q10,-9 20,0 M258,186 q10,-9 20,0', '#6A3B1C', 5) + ln('M225,200 q8,-8 16,0 M259,200 q8,-8 16,0', K, 5.5) + ln('M250,202 C245,214 244,220 252,221', Sd, 5) + p('M229,230 Q250,240 271,230 C268,250 232,250 229,230 Z', W, 5, K);
      const hand = p('M130,304 C116,288 112,272 114,256 L101,238 C97,229 108,223 115,231 L128,244 L128,198 C128,188 142,188 143,198 C144,188 158,189 158,199 L158,244 C172,244 176,258 172,274 L166,304 Z', S, 6, K) + ln('M143,200 V240', K, 4) + ln('M143,252 q12,-7 26,-2 M143,265 q12,-6 27,-1 M143,278 q10,-5 23,-1', Sd, 4) + p('M104,352 L124,292 C140,286 160,288 174,298 L190,352 Z', H, 6, Y);
      const book = p('M312,352 L330,298 C346,290 366,290 382,300 L398,352 Z', H, 6, Y) + at(352, 252, 9, 1, p('M-34,-44 H30 V40 H-34 Z', R, 7, K) + f('M-24,-40 V36', K) + ln('M-22,-38 V34', '#7E101B', 5) + p('M-30,40 H30 V50 H-30 Z', C, 5, K) + ln('M4,-24 V16 M-10,-10 H18', Y, 6)) + p('M322,284 C314,274 324,262 340,268 C352,264 364,270 368,282 C368,298 354,306 342,304 C330,304 324,296 322,284 Z', S, 6, K) + ln('M340,270 L346,282 M352,270 L356,284', Sd, 4);
      const loz = range(5, j => range(13, i => { const w = 36, h = 26, x = 250 + (i - 6) * w + (j % 2 ? w / 2 : 0), y = 414 + j * h / 1; return f(`M${x},${y - h} L${x + w / 2},${y} L${x},${y + h} L${x - w / 2},${y} Z`, j % 2 ? 'none' : Y); }));
      return box(20, 2, 460, 498) + p(SH, K, 20, K) + p(SH, Y, 4, Y) + p('M250,34 C266,84 298,112 338,116 C366,114 384,98 397,72 C410,104 432,124 462,131 V292 C462,386 375,441 250,481.500 C125,441 38,386 38,292 V131 C68,124 90,104 103,72 C116,98 134,114 162,116 C202,112 234,84 250,34 Z', K, 0, 'none')
        + clip('mn77', IN, f('M0,0 H500 V500 H0 Z', Y) + flip(clip('mn77t', TENT, f(TENT, Yl) + f('M40,262 L103,88 L190,80 L160,146 C146,200 104,244 40,262 Z', Y) + net) + ln('M160,146 C146,200 104,244 40,262', K, 7)) + f('M0,398 H500 V500 H0 Z', K) + loz)
        + clip('mn77i', IN + ' M230,0 H270 V120 H230 Z', p(HAB, H, 8, K) + clip('mn77g', HAB, cab)) + face + hand + book
        + clip('mn77w', IN, f('M30,340 H470 V404 H30 Z', K) + f('M30,344 H470 V400 H30 Z', Y) + f('M30,404 H470 V408 H30 Z', K))
        + `<text x="250" y="389" ${SANS} font-size="46" fill="${K}" text-anchor="middle" textLength="318" lengthAdjust="spacingAndGlyphs">MÜNCHEN</text>`;
    } };

  // ---------- Dubai: the stoop ----------
  out['dubai_falcons_1977.png'] = { colors: ['#D8C18D', '#233F94'], about: 'A peregrine, the shaheen of the Gulf\'s falconers, does its work in the stoop: it climbs, folds its wings and drops on its quarry faster than any other animal moves. The Falcons had shown the bird sitting, staring and landing for a hundred years. In 1977 it finally dives, over the dunes outside the town. The bands across its wings are talli, the braid that Emirati women weave by hand on a cushion from cotton and shining metal thread and sew to the cuffs and necks of their best dresses. The name is in Arabic (دبي) and English. Dubai had joined the new United Arab Emirates in December 1971, and Port Rashid, the deep-water harbor that brought it the world\'s cargo, opened the next year.',
    svg: () => { const N = '#233F94', Nd = '#14265E', Nl = '#4C6CC8', S = '#D8C18D', Sl = '#F1E3BC', Sd = '#B08F4C', K = '#0B1330', O = '#E8792B', Y = '#F6B92C';
      const FAR = 'M84,-34 C60,-104 -40,-168 -262,-172 C-236,-160 -222,-150 -212,-140 C-230,-140 -240,-138 -250,-134 C-222,-126 -204,-116 -192,-106 C-208,-106 -218,-104 -228,-100 C-198,-92 -176,-82 -160,-72 C-172,-72 -182,-70 -190,-66 C-140,-56 -90,-40 -40,-20 Z';
      const NEAR = 'M96,10 C84,76 0,132 -270,120 C-244,110 -230,102 -220,92 C-238,94 -250,92 -260,88 C-230,82 -212,74 -200,64 C-216,66 -228,64 -238,60 C-204,54 -184,46 -170,36 C-130,20 -60,-10 0,-30 Z';
      const TAIL = 'M-130,-30 L-300,-62 L-286,-34 L-312,-22 L-290,-4 L-308,14 L-120,28 Z';
      const BODY = 'M150,-46 C100,-66 20,-62 -60,-48 C-110,-38 -140,-26 -160,-8 C-140,14 -90,34 -20,42 C60,50 120,46 152,34 Z';
      const HEAD = 'M120,-52 C160,-66 206,-52 220,-22 C236,-20 252,-2 246,26 C240,20 230,20 220,22 C206,42 160,52 120,40 C104,10 104,-24 120,-52 Z';
      const talli = (d, w) => ln(d, K, w + 8, ' style="stroke-linecap:butt"') + ln(d, Sl, w, ' style="stroke-linecap:butt"') + ln(d, N, w - 6, ' stroke-dasharray="1 15" style="stroke-linecap:round"');
      const bird = [FAR, NEAR, TAIL, BODY, HEAD].map(d => p(d, K, 40, K)).join('') + [FAR, NEAR, TAIL, BODY, HEAD].map(d => p(d, Sl, 20, Sl)).join('')
        + p(TAIL, S, 7, K) + clip('db77t', TAIL, ln('M-190,-60 V40 M-226,-60 V40 M-262,-70 V40', N, 13)) + ln('M-130,-12 L-290,-34 M-130,2 L-292,-4', K, 4) + ln(TAIL, K, 7)
        + p(FAR, Nd, 7, K) + clip('db77f', FAR, ln('M40,-60 C-40,-116 -130,-130 -212,-140 M30,-44 C-40,-90 -110,-102 -192,-106 M20,-34 C-40,-66 -100,-70 -160,-72', Nl, 5) + talli('M34,-120 C10,-92 -4,-62 -8,-20', 17) + talli('M-54,-170 C-72,-140 -84,-100 -86,-50', 14)) + ln(FAR, K, 7)
        + p(BODY, Sl, 7, K) + clip('db77b', BODY, f('M160,-70 C100,-40 0,-30 -170,-6 L-170,-70 Z', N) + range(6, i => ln(`M${100 - i * 34},${20 - i * 2} l-10,9 l-12,-7 M${84 - i * 34},${36 - i * 3} l-10,7 l-12,-7`, N, 6))) + ln(BODY, K, 7)
        + p(NEAR, N, 7, K) + clip('db77n', NEAR, ln('M40,40 C-40,84 -130,92 -220,92 M20,20 C-50,54 -120,62 -200,64 M10,0 C-50,26 -110,34 -170,36', Nl, 5) + talli('M62,100 C44,66 28,30 26,-30', 19) + talli('M-34,130 C-50,96 -60,50 -62,-10', 15)) + ln(NEAR, K, 7)
        + p(HEAD, N, 7, K) + clip('db77k', HEAD, f('M112,44 C140,30 150,10 172,8 C190,8 206,20 222,24 L190,60 H110 Z', Sl) + f('M168,-2 C182,2 188,18 180,38 C170,30 160,16 168,-2 Z', Nd)) + ln(HEAD, K, 7)
        + p('M216,-24 C236,-22 254,-2 246,28 C240,18 228,18 216,22 C208,8 208,-10 216,-24 Z', S, 6, K) + p('M204,-26 C214,-30 224,-26 226,-16 C222,-4 214,2 206,2 Z', Y, 5, K) + ln('M214,8 C222,6 230,8 238,14', K, 4)
        + dot(183, -18, 14, Y, 6, K) + dot(186, -17, 7, K) + dot(189, -20, 2.500, W) + ln('M160,-34 C176,-42 194,-38 204,-28', K, 9);
      const DUNE = 'M18,350 C70,306 130,300 190,326 C260,356 330,398 484,372 V452 C484,474 470,486 450,486 H50 C30,486 18,474 18,452 Z';
      const DARK = 'M18,350 C70,306 130,300 190,326 C160,346 150,362 178,386 C210,412 330,420 484,400 V500 H18 Z';
      return box(8, 2, 484, 492) + p(DUNE, K, 22, K) + p(DUNE, K, 14, K) + f(DUNE, Sl)
        + clip('db77d', DUNE, f(DARK, S) + ln('M200,350 C270,382 360,402 484,388', Sd, 4) + f('M0,424 H500 V500 H0 Z', N) + ln('M0,424 H500', K, 7)) + ln(DUNE, K, 7)
        + `<text x="122" y="394" ${SANS} font-size="84" fill="${Nd}" text-anchor="middle" direction="rtl">دبي</text>`
        + `<text x="251" y="471" ${SANS} font-size="42" fill="${Sl}" text-anchor="middle" textLength="410" lengthAdjust="spacingAndGlyphs">DUBAI FALCONS</text>`
        + at(286, 232, 36, .75, bird);
    } };

  return out;
};
