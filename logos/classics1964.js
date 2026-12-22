// World Baseball Classic logos and national crests for the 1964 and 1968 tournaments (CLASSIC.md, data/classic-crests.json).
// Each tournament logo is drawn for its host and its time, each crest from the country's flag of the day in a shape of its own.
// make.js passes in its drawing helpers; `data-edge` marks the outline the renderer trims to.
module.exports = ({ star, baseball, SERIF, SANS }) => {
  const K = '#111', W = '#fff', out = {};
  const t = (s, x, y, size, fill, len, o = {}) => `<text x="${x}" y="${y}" ${o.sans ? SANS : SERIF} font-size="${size}" fill="${fill}" text-anchor="middle"${len ? ` textLength="${len}" lengthAdjust="spacingAndGlyphs"` : ''}${o.line ? ` stroke="${o.line}" stroke-width="${o.w || 8}" paint-order="stroke" stroke-linejoin="round"` : ''}>${s}</text>`;
  const pc = (d, fill, w = 12) => `<path data-edge="" d="${d}" fill="${fill}" stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const clip = (id, P, inside, w = 13) => `<defs><clipPath id="${id}"><path d="${P}"/></clipPath></defs><g clip-path="url(#${id})">${inside}</g><path data-edge="" d="${P}" fill="none" stroke="${K}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const R = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
  const on = (s, d, id, size, fill, len, f = SERIF) => `<defs><path id="${id}" d="${d}"/></defs><text ${f} font-size="${size}" fill="${fill}" text-anchor="middle"${len ? ` textLength="${len}" lengthAdjust="spacingAndGlyphs"` : ''}><textPath href="#${id}" startOffset="50%">${s}</textPath></text>`;

  // ---------- the tournaments ----------
  out['classic_1964.png'] = { colors: ['#0B5D4E', '#F2B632'],
    about: 'Manila held the Classic in March 1964, the first in Southeast Asia. The emblem is a garland of sampaguita, the small white jasmine that has been the national flower since 1934: vendors string the buds each morning, and hosts hang them round the necks of their guests. This one has 32 flowers, one for each country. Inside it the sun goes down over Manila Bay as a baseball, with the eight rays of the Philippine flag.',
    svg: () => { const G = '#0B5D4E', L = '#2F8F6E', Y = '#F2B632', O = '#E8602C', C = '#FFFBEF', B = '#173B6C', S = '#F7D9A0', cx = 250, cy = 206;
      const flower = (x, y, a) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(1)}) scale(.62)">${[0, 60, 120, 180, 240, 300].map(r => `<ellipse cx="0" cy="-11" rx="6.5" ry="10.5" transform="rotate(${r})" fill="${C}" stroke="${K}" stroke-width="2.6"/>`).join('')}<circle r="4.5" fill="${Y}"/></g>`;
      const ring = Array.from({ length: 32 }, (_, i) => { const a = (-206 + i * 232 / 31) * Math.PI / 180; return flower(cx + 178 * Math.cos(a), cy + 178 * Math.sin(a), i * 11.25); }).join('');
      const rays = Array.from({ length: 8 }, (_, i) => `<path d="M${cx - 13},${cy - 74} L${cx - 7},${cy - 140} H${cx + 7} L${cx + 13},${cy - 74} Z M${cx - 27},${cy - 70} L${cx - 30},${cy - 116} L${cx - 20},${cy - 72} Z M${cx + 27},${cy - 70} L${cx + 30},${cy - 116} L${cx + 20},${cy - 72} Z" transform="rotate(${i * 45} ${cx} ${cy})" fill="${Y}"/>`).join('');
      return `<circle data-edge="" cx="${cx}" cy="${cy}" r="198" fill="${G}" stroke="${K}" stroke-width="12"/><circle cx="${cx}" cy="${cy}" r="158" fill="${O}" stroke="${K}" stroke-width="7"/>`
        + `<clipPath id="mn64"><circle cx="${cx}" cy="${cy}" r="154"/></clipPath><g clip-path="url(#mn64)">${R(90, 40, 320, 60, '#C93F2B')}${rays}${R(90, 252, 320, 120, B)}<path d="M110,270 h46 M186,268 h128 M344,270 h40 M206,284 h88" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M118,250 l10,-34 l26,30 Z M124,250 h40 l-8,10 h-24 Z" fill="${K}"/><path d="M372,250 l-8,-28 l-20,26 Z M336,250 h42 l-8,10 h-26 Z" fill="${K}"/></g>`
        + baseball(cx, cy, 62, K) + ring
        + pc('M214,470 C218,482 214,492 208,498 H292 C286,492 282,482 286,470 Z', L, 8)
        + pc('M10,292 H490 L472,336 L490,380 H10 L28,336 Z', G, 13) + `<path d="M34,305 H466 M34,367 H466" stroke="${Y}" stroke-width="4"/>` + t('MANILA', 250, 356, 58, C, 330)
        + pc('M52,380 H448 V426 H52 Z', C, 11) + t('WORLD BASEBALL CLASSIC', 250, 413, 28, G, 366)
        + pc('M178,426 H322 V474 H178 Z', Y, 11) + t('1964', 250, 464, 39, K, 104); } };

  out['classic_1968.png'] = { colors: ['#C8372D', '#1B3A5C'],
    about: 'Montreal held the Classic in March 1968, the spring after Expo 67 brought the world to its islands. The emblem is Habitat 67, the housing that Moshe Safdie designed as a student and saw built for the fair: 354 concrete boxes, stacked so that each home has a garden on the roof of the one below. A baseball sits in one of the gardens like a rising sun. The tournament\'s name is in the city\'s two languages.',
    svg: () => { const Rd = '#C8372D', N = '#1B3A5C', C = '#EFE6D6', D = '#B9AD98', M = '#D8CDB9', Wn = '#2A4A68', G = '#4E8F4A', Y = '#F0B83A', H = 44, Wd = 84;
      const box = (x, y, o = {}) => `<g transform="translate(${x} ${y})"><path data-edge="" d="M0,0 L22,-15 H${Wd + 22} V${H - 15} L${Wd},${H} H0 Z" fill="${D}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M0,0 L22,-15 H${Wd + 22} L${Wd},0 Z" fill="${o.g ? G : M}" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/><rect width="${Wd}" height="${H}" fill="${C}" stroke="${K}" stroke-width="3.5"/>${o.v ? `<rect x="12" y="10" width="20" height="25" fill="${Wn}"/><rect x="48" y="10" width="24" height="16" fill="${Wn}"/>` : `<rect x="12" y="11" width="60" height="19" fill="${Wn}"/><path d="M42,11 v19" stroke="${C}" stroke-width="4"/>`}</g>`;
      const rows = [[250, 34], [168, 78], [292, 78], [92, 122], [214, 122], [338, 122], [40, 166], [150, 166], [270, 166], [382, 166], [18, 210], [104, 210], [200, 210], [300, 210], [386, 210]];
      const st = rows.slice().reverse().map(([x, y], i) => box(x, y, { g: i % 3 === 1, v: i % 2 })).join('');
      return `<circle data-edge="" cx="150" cy="66" r="0" fill="none"/>` + baseball(122, 66, 50, K) + `<circle data-edge="" cx="122" cy="66" r="50" fill="none" stroke="${K}" stroke-width="8"/>` + st
        + pc('M6,254 H494 V344 H6 Z', Rd, 13) + t('MONTRÉAL', 250, 322, 68, W, 446, { sans: true })
        + pc('M6,344 H494 V430 H6 Z', N, 13) + t('CLASSIQUE MONDIALE DE BASEBALL', 250, 379, 24, W, 446, { sans: true }) + t('WORLD BASEBALL CLASSIC', 250, 414, 28, Y, 446, { sans: true })
        + pc('M170,430 H330 V484 H170 Z', C, 12) + t('1968', 250, 472, 42, N, 124, { sans: true }); } };

  // ---------- the crests ----------
  out['wbc_usa_1961.png'] = { colors: ['#22335F', '#B22234'],
    about: 'Hawaii\'s star made fifty on July 4, 1960, and the flag has not changed since. The crest is a Mercury capsule, the one-man spacecraft that carried Alan Shepard into space in May 1961 and John Glenn around the Earth in February 1962. One big star rides on its cone and the stripes run around its heat shield.',
    svg: () => { const B = '#22335F', Rd = '#B22234', S = '#C6CCD2', D = '#7C868F';
      const P = 'M206,104 H294 L416,372 H84 Z';
      const shield = 'M58,372 H442 C436,424 360,474 250,474 C140,474 64,424 58,372 Z';
      return pc('M226,20 H274 V46 H226 Z', S, 10) + pc('M196,46 H304 L298,104 H202 Z', S, 12) + `<path d="M222,58 V94 M250,58 V94 M278,58 V94" stroke="${D}" stroke-width="7"/>`
        + clip('us61', P, R(0, 90, 500, 300, B) + `<path d="M0,170 H500 M0,304 H500" stroke="${S}" stroke-width="4"/>`) + baseball(250, 138, 25, K) + star(250, 244, 62, W)
        + clip('us61b', shield, Array.from({ length: 13 }, (_, i) => R(58 + i * 29.6, 372, 30, 110, i % 2 ? W : Rd)).join('') + `<path d="M50,384 C120,436 380,436 450,384" fill="none" stroke="${K}" stroke-width="4" opacity="0"/>`)
        + pc('M8,310 H492 V386 H8 Z', W, 13) + `<path d="M22,323 H478 M22,373 H478" stroke="${Rd}" stroke-width="4"/>` + t('UNITED STATES', 250, 363, 43, B, 424); } };

  out['wbc_dom_1964.png'] = { colors: ['#002D62', '#CE1126'],
    about: 'Rafael Trujillo, who had ruled the country by terror for 31 years and renamed its capital after himself, was shot dead on May 30, 1961. Juan Bosch won a free election in December 1962, and the army threw him out seven months after he took office. The flag stayed the same: a white cross quartering blue and red, and at the center of its arms an open Bible. The crest is that book, open at the words "the truth shall make you free," with the cross of the flag across its pages.',
    svg: () => { const B = '#002D62', Rd = '#CE1126', C = '#FFFDF4', Y = '#D9A53A', D = '#7A4A22', G = '#2F7A3A';
      const L = 'M250,84 C206,48 116,40 34,62 V368 C116,346 206,354 250,390 Z', flip = s => `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
      const cover = pc('M14,78 C110,48 206,60 250,96 C294,60 390,48 486,78 V398 C390,372 294,380 250,414 C206,380 110,372 14,398 Z', D, 13);
      const lines = Array.from({ length: 5 }, (_, i) => `<path d="M62,${94 + i * 17} C112,${84 + i * 17} 150,${88 + i * 17} 184,${98 + i * 17}" fill="none" stroke="${W}" stroke-width="4" opacity=".55"/>`).join('');
      const half = (id, top, bot) => clip(id, L, R(20, 30, 240, 380, C) + `<path d="M20,30 H202 V206 C150,186 90,182 20,194 Z" fill="${top}"/><path d="M20,250 C90,238 150,242 202,262 V420 H20 Z" fill="${bot}"/>${lines}`, 8);
      return cover + half('do64a', B, Rd) + flip(half('do64b', Rd, B)) + `<path d="M250,88 V388" stroke="${K}" stroke-width="7"/>`
        + `<path d="M236,28 H264 V44 H280 V62 H264 V92 H236 V62 H220 V44 H236 Z" data-edge="" fill="${Y}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>` + baseball(250, 212, 60, K)
        + pc('M6,318 H494 V394 H6 Z', B, 13) + `<path d="M20,331 H480 M20,381 H480" stroke="${Y}" stroke-width="4"/>` + t('DOMINICANA', 250, 373, 48, W, 420)
        + pc('M232,394 H268 V474 L250,456 L232,474 Z', Rd, 9); } };

  out['wbc_can_1965.png'] = { colors: ['#D52B1E', '#FFFFFF'],
    about: 'Canada raised a flag of its own at noon on February 15, 1965, after a long and bitter debate in Parliament: a red maple leaf with eleven points on white, between two red bars, in place of the Red Ensign and its Union Jack. The crest is the flag as Canadians were quickest to wear it, on a hockey sweater, with lace at the neck and a baseball where the puck would be.',
    svg: () => { const Rd = '#D52B1E', D = '#A31E14', C = '#FFFDF8';
      const body = 'M176,40 C200,66 300,66 324,40 L392,62 C420,72 436,90 444,118 L488,290 L408,314 L384,226 V452 H116 V226 L92,314 L12,290 L56,118 C64,90 80,72 108,62 Z';
      const h = [[0, -100], [-20, -63], [-46, -76], [-34, -14], [-66, -48], [-73, -29], [-108, -36], [-96, -2], [-110, 8], [-52, 56], [-60, 76], [-6, 66], [-8, 112]], leaf = [...h, ...h.slice(1).reverse().map(([x, y]) => [-x, y])].map(([x, y]) => `${250 + x * 0.82},${196 + y * 0.88}`).join(' ');
      return clip('ca65', body, R(0, 0, 500, 500, Rd) + R(150, 0, 200, 500, C) + `<path d="M-10,232 L98,262 L92,286 L-16,256 Z M510,232 L402,262 L408,286 L516,256 Z" fill="${C}"/>` + R(100, 420, 300, 14, D))
        + `<path d="M116,226 V150 M384,226 V150" stroke="${K}" stroke-width="7" stroke-linecap="round"/>` + `<path d="M176,40 C200,66 300,66 324,40 L304,34 C284,48 216,48 196,34 Z" data-edge="" fill="${Rd}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/><path d="M238,66 L262,84 M262,66 L238,84" stroke="${D}" stroke-width="5" stroke-linecap="round"/>`
        + `<polygon points="${leaf}" fill="${Rd}"/>`
        + pc('M22,324 H478 V404 H22 Z', C, 13) + `<path d="M36,337 H464 M36,391 H464" stroke="${Rd}" stroke-width="4"/>` + t('CANADA', 250, 384, 57, Rd, 350) + baseball(250, 452, 34, K) + `<circle data-edge="" cx="250" cy="452" r="34" fill="none" stroke="${K}" stroke-width="7"/>`; } };

  out['wbc_sin_1959.png'] = { colors: ['#ED2939', '#FFFFFF'],
    about: 'Singapore governed itself from June 1959 and raised its own flag that December, red over white with a crescent and five stars; it left Malaysia and became independent in August 1965. The crest is the National Theatre, opened in 1963 and paid for in part by the public, a dollar at a time. Its front had five tall points for the five stars of the flag, with a round fountain below for the crescent. It was pulled down in 1986.',
    svg: () => { const Rd = '#ED2939', D = '#B3121F', C = '#FFFDF6', S = '#E3D9C8', T = '#2C8C8A';
      const pt = i => { const x = 34 + i * 86.4; return `M${x},140 L${x + 43.2},28 L${x + 86.4},140 V300 L${x + 43.2},372 L${x},300 Z`; };
      const bays = [0, 1, 2, 3, 4].map(i => { const x = 77.2 + i * 86.4; return pc(pt(i), C, 11) + `<path d="M${x},62 L${x + 28},142 V292 L${x},338 L${x - 28},292 V142 Z" fill="${Rd}"/><path d="M${x},62 V338" stroke="${D}" stroke-width="4"/>${star(x, 158, 23, W)}`; }).join('');
      return bays + pc('M18,338 H482 C474,424 380,482 250,482 C120,482 26,424 18,338 Z', W, 13)
        + `<path d="M176,392 A44,44 0 1 0 214,466 A37,37 0 1 1 176,392 Z" fill="${Rd}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>` + [0, 1, 2, 3, 4].map(i => { const a = -Math.PI / 2 + i * Math.PI * 0.4; return star(222 + 19 * Math.cos(a), 428 + 19 * Math.sin(a), 8.5, Rd); }).join('') + baseball(318, 430, 32, K)
        + pc('M6,238 H494 V318 H6 Z', Rd, 13) + `<path d="M20,251 H480 M20,305 H480" stroke="${W}" stroke-width="4"/>` + t('SINGAPORE', 250, 297, 52, W, 424); } };

  out['wbc_bra_1961.png'] = { colors: ['#009C3B', '#FFDF00'],
    about: 'Brazil moved its capital from Rio de Janeiro to Brasília, a city built from nothing in under four years, on April 21, 1960. Rio became the state of Guanabara, and the flag went from 21 stars to 22 to count it. The crest is Oscar Niemeyer\'s cathedral in the new capital, whose sixteen curved columns stood bare for ten years before it was finished in 1970. The globe of the flag, with its 22 stars, is held in them.',
    svg: () => { const G = '#009C3B', D = '#00682A', Y = '#FFDF00', B = '#1B2C7A', C = '#FFFEF4', L = '#9BD3E6', cx = 250;
      const P = 'M118,22 C196,150 196,214 40,440 H460 C304,214 304,150 382,22 C330,52 290,60 250,60 C210,60 170,52 118,22 Z';
      const rib = (x0, x1, x2) => `M${x0},14 C${x1},150 ${x1},214 ${x2},446`;
      const ribs = [[118, 196, 40], [156, 212, 104], [200, 231, 176], [300, 269, 324], [344, 288, 396], [382, 304, 460]].map(r => `<path data-edge="" d="${rib(...r)}" fill="none" stroke="${K}" stroke-width="27" stroke-linecap="round"/>`).join('') + [[118, 196, 40], [156, 212, 104], [200, 231, 176], [300, 269, 324], [344, 288, 396], [382, 304, 460]].map(r => `<path d="${rib(...r)}" fill="none" stroke="${C}" stroke-width="14" stroke-linecap="round"/>`).join('');
      const st = [[-52, -20], [-30, 14], [-44, 26], [-18, 30], [0, 22], [-8, 44], [12, 40], [28, 24], [44, 30], [34, 48], [20, 60], [-4, 64], [-28, 52], [52, 14], [-60, 8], [6, 78], [-16, 72], [40, 64], [-44, 44], [28, 38], [58, 38], [10, -46]].map(([x, y]) => star(cx + x, 168 + y * 0.93, 6, W)).join('');
      return pc('M80,16 C188,64 312,64 420,16 L382,120 L482,446 H18 L118,120 Z'.replace(/L382.*$/, 'C330,150 330,220 476,446 H24 C170,220 170,150 80,16 Z'), G, 13) + `<path d="${P}" fill="${L}"/>` + ribs
        + `<circle data-edge="" cx="${cx}" cy="168" r="100" fill="${Y}" stroke="${K}" stroke-width="10"/><circle cx="${cx}" cy="168" r="84" fill="${B}" stroke="${K}" stroke-width="5"/><path d="M170,150 C220,124 290,142 330,192" fill="none" stroke="${W}" stroke-width="17"/>${st}`
        + pc('M10,300 H490 V384 H10 Z', D, 13) + `<path d="M24,313 H476 M24,371 H476" stroke="${Y}" stroke-width="4"/>` + t('BRASIL', 250, 363, 60, Y, 330) + baseball(250, 436, 38, K) + `<circle data-edge="" cx="250" cy="436" r="38" fill="none" stroke="${K}" stroke-width="8"/>`; } };

  out['wbc_cub_1960.png'] = { colors: ['#002A8F', '#CF142B'],
    about: 'Fidel Castro\'s rebels took Havana in January 1959. By 1961 Cuba was a one-party state, the United States had backed a failed invasion at the Bay of Pigs, and professional baseball had been abolished by decree; amateurs played on. The Lone Star flag of 1902 stayed. The crest is a tumbadora, the tall drum of the rumba that grew up in the docks and yards of Havana and Matanzas, its staves painted in the blue and white stripes and the star on its red skin.',
    svg: () => { const B = '#002A8F', Rd = '#CF142B', S = '#C9D0D6', C = '#FFFDF6';
      const P = 'M118,96 C78,200 84,300 156,470 H344 C416,300 422,200 382,96 Z';
      const stave = Array.from({ length: 5 }, (_, i) => { const a = 118 + i * 52.8, b = 156 + i * 37.6, q = -44 + i * 22; return `<path d="M${a},90 C${a + q},200 ${a + q},300 ${b},474 H${b + 37.6} C${a + 52.8 + q + 22},300 ${a + 52.8 + q + 22},200 ${a + 52.8},90 Z" fill="${i % 2 ? C : B}" stroke="${K}" stroke-width="4"/>`; }).join('');
      const lug = x => `<path d="M${x},108 V176" stroke="${K}" stroke-width="15" stroke-linecap="round"/><path d="M${x},108 V176" stroke="${S}" stroke-width="7" stroke-linecap="round"/>`;
      return clip('cu60', P, R(0, 0, 500, 500, B) + stave + `<path d="M80,196 C160,218 340,218 420,196 M130,428 C200,442 300,442 370,428" fill="none" stroke="${K}" stroke-width="22"/><path d="M80,196 C160,218 340,218 420,196 M130,428 C200,442 300,442 370,428" fill="none" stroke="${S}" stroke-width="13"/>`)
        + [140, 204, 296, 360].map(lug).join('')
        + `<ellipse data-edge="" cx="250" cy="96" rx="158" ry="74" fill="${S}" stroke="${K}" stroke-width="12"/><ellipse cx="250" cy="94" rx="136" ry="58" fill="${Rd}" stroke="${K}" stroke-width="5"/><g transform="translate(250 97) scale(1 .56) translate(-250 -97)">${star(250, 97, 92, W)}</g>`
        + pc('M38,262 H462 L444,304 L462,346 H38 L56,304 Z', Rd, 13) + `<path d="M64,275 H436 M64,333 H436" stroke="${C}" stroke-width="4"/>` + t('CUBA', 250, 325, 60, W, 250) + baseball(250, 386, 34, K); } };

  out['wbc_aus_1964.png'] = { colors: ['#00247D', '#B87333'],
    about: 'The kangaroo bounded across the back of the Australian penny from the late 1930s until 1964, the last year pennies were struck; dollars and cents took over on February 14, 1966. The crest is that big copper penny with the flag\'s blue in the middle, the kangaroo leaping past the stars of the Southern Cross and the seven-pointed Commonwealth Star under its tail.',
    svg: () => { const B = '#00247D', Cu = '#B87333', Cl = '#E2A66B', D = '#7A4518', c7 = (x, y, r, f = W) => `<polygon points="${Array.from({ length: 14 }, (_, k) => { const a = -Math.PI / 2 + k * Math.PI / 7, q = k % 2 ? r * 0.45 : r; return `${(x + q * Math.cos(a)).toFixed(1)},${(y + q * Math.sin(a)).toFixed(1)}`; }).join(' ')}" fill="${f}"/>`;
      const roo = 'M54,226 C92,250 132,246 168,214 C190,186 226,168 262,172 C290,170 312,156 328,136 C330,126 334,116 342,108 L334,76 L352,98 L356,70 L366,102 C384,106 400,118 410,134 C408,144 396,146 382,144 C370,148 364,158 362,172 C360,188 354,198 346,206 L376,226 L370,238 L334,224 C318,236 298,242 280,240 C276,256 262,266 244,270 L204,296 L250,318 L246,332 L176,308 C170,300 174,292 182,286 L210,256 C194,252 184,246 178,238 C140,268 92,268 54,226 Z';
      const beads = Array.from({ length: 60 }, (_, i) => { const a = i * Math.PI / 30; return `<circle cx="${(250 + 217 * Math.cos(a)).toFixed(1)}" cy="${(250 + 217 * Math.sin(a)).toFixed(1)}" r="5" fill="${Cl}"/>`; }).join('');
      return `<circle data-edge="" cx="250" cy="250" r="236" fill="${Cu}" stroke="${K}" stroke-width="13"/>${beads}<circle cx="250" cy="250" r="203" fill="${B}" stroke="${D}" stroke-width="8"/>`
        + c7(108, 278, 30) + c7(212, 98, 17) + c7(136, 164, 15) + c7(292, 116, 13) + c7(408, 212, 15) + star(306, 284, 9, W)
        + `<path d="${roo}" fill="${Cl}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/><path d="M190,226 C214,196 250,190 276,206" fill="none" stroke="${D}" stroke-width="6" stroke-linecap="round"/><circle cx="376" cy="122" r="5" fill="${K}"/>`
        + pc('M6,326 H494 V404 H6 Z', W, 13) + `<path d="M20,339 H480 M20,391 H480" stroke="${B}" stroke-width="4"/>` + t('AUSTRALIA', 250, 383, 50, B, 414) + baseball(250, 438, 29, K); } };

  return out;
};
