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

  // A wooden bat standing on its knob at (x, y), turned by a degrees.
  const bat = (x, y, a, L) => `<g transform="translate(${x} ${y}) rotate(${a})"><path data-edge="" d="M-7,0 V${-L * 0.35} C-8,${-L * 0.55} -19,${-L * 0.62} -19,${-L * 0.8} V${-L + 14} Q0,${-L - 10} 19,${-L + 14} V${-L * 0.8} C19,${-L * 0.62} 8,${-L * 0.55} 7,${-L * 0.35} V0 Z" fill="#D29A5B" stroke="${K}" stroke-width="9" stroke-linejoin="round"/><ellipse data-edge="" cx="0" cy="2" rx="14" ry="8" fill="#D29A5B" stroke="${K}" stroke-width="8"/></g>`;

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

  // ---------- the crests: each the crest of a baseball team, by the clubs' rule taken to a whole country (Sonny, December
  // 2026): its own emblem, style and shape, with the game built into the idea ----------
  out['wbc_usa_1961.png'] = { colors: ['#22335F', '#B22234'],
    about: 'Hawaii\'s star made fifty on July 4, 1960, and the flag has not changed since. The crest is a shield for the space age: a baseball hangs in the night sky like a planet, and a single star rides a red orbit around it. Alan Shepard went into space in May 1961, and John Glenn went around the Earth in February 1962.',
    svg: () => { const B = '#22335F', Rd = '#B22234', P = 'M70,34 C130,58 190,54 250,26 C310,54 370,58 430,34 L456,96 C440,150 446,206 446,250 C446,362 350,434 250,478 C150,434 54,362 54,250 C54,206 60,150 44,96 Z';
      const ring = 'M96,372 C60,330 170,290 280,282 C390,274 440,296 410,330 C380,366 250,400 150,392 C124,390 106,384 96,372 Z';
      return clip('us61', P, R(0, 0, 500, 500, B) + [[96, 236], [404, 226], [120, 440], [140, 262], [372, 420], [366, 250]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="${W}"/>`).join(''), 26) + `<path d="${P}" fill="none" stroke="${W}" stroke-width="9"/>`
        + t('USA', 250, 192, 136, W, 316, { sans: true, line: Rd, w: 16 })
        + `<path d="${ring}" fill="none" stroke="${K}" stroke-width="25"/><path d="${ring}" fill="none" stroke="${Rd}" stroke-width="14"/>` + baseball(250, 335, 92, K)
        + `<path d="M96,372 C106,384 124,390 150,392 C250,400 380,366 410,330" fill="none" stroke="${K}" stroke-width="25" stroke-linecap="round"/><path d="M92,366 C106,384 124,390 150,392 C250,400 380,366 413,326" fill="none" stroke="${Rd}" stroke-width="14" stroke-linecap="round"/>` + star(352, 366, 37, K) + star(352, 366, 26, W); } };

  out['wbc_dom_1964.png'] = { colors: ['#002D62', '#CE1126'],
    about: 'Rafael Trujillo, who had ruled the country by terror for 31 years and renamed its capital after himself, was shot dead on May 30, 1961. Juan Bosch won a free election in December 1962, and the army threw him out seven months after he took office. The flag stayed the same, and the crest is that flag as a shield: a white cross quartering blue and red, with the open Bible and gold cross of the national arms at its center, a branch of laurel on one side and a palm frond on the other. The arms have spears behind the shield; the ballclub has bats, and a baseball where the branches meet.',
    svg: () => { const B = '#002D62', Rd = '#CE1126', C = '#FFFDF4', Y = '#E0AE3C', G = '#2F7A3A', D = '#1D5128', P = 'M112,92 H388 V262 C388,356 326,412 250,448 C174,412 112,356 112,262 Z';
      const leaf = (x, y, a, l) => `<path data-edge="" d="M0,0 C${l * 0.3},-15 ${l * 0.75},-13 ${l},0 C${l * 0.75},13 ${l * 0.3},15 0,0 Z" transform="translate(${x} ${y}) rotate(${a})" fill="${G}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`;
      const stem = `<path data-edge="" d="M236,474 C120,452 48,360 52,190" fill="none" stroke="${K}" stroke-width="15" stroke-linecap="round"/><path d="M236,474 C120,452 48,360 52,190" fill="none" stroke="${D}" stroke-width="7" stroke-linecap="round"/>`;
      const laurel = stem + [[52, 200, -96, 58], [54, 250, -140, 52], [54, 250, -52, 50], [64, 304, -152, 54], [64, 304, -46, 48], [88, 358, -166, 56], [88, 358, -56, 46], [126, 410, 174, 58], [170, 446, 164, 58]].map(a => leaf(...a)).join('');
      const palm = `<g transform="translate(500 0) scale(-1 1)">${stem}${Array.from({ length: 10 }, (_, i) => { const u = i / 9, x = 52 + 120 * u ** 2.2, y = 200 + 246 * u ** 0.85; return leaf(x, y, -112 - 78 * u, 56); }).join('')}</g>`;
      const book = `<path d="M250,226 C228,208 196,206 172,214 V300 C196,292 228,294 250,312 C272,294 304,292 328,300 V214 C304,206 272,208 250,226 Z" fill="${C}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/><path d="M250,226 V310 M188,234 C206,230 222,232 236,240 M188,254 C206,250 222,252 236,260 M188,274 C206,270 222,272 236,280 M312,234 C294,230 278,232 264,240 M312,254 C294,250 278,252 264,260 M312,274 C294,270 278,272 264,280" fill="none" stroke="${K}" stroke-width="4.5"/>`;
      return bat(96, 452, 38, 470) + bat(404, 452, -38, 470) + laurel + palm + clip('do64', P, R(100, 80, 300, 380, C) + R(100, 80, 112, 138, B) + R(288, 80, 112, 138, Rd) + R(100, 306, 112, 160, Rd) + R(288, 306, 112, 160, B), 13) + book
        + `<path d="M242,128 H258 V146 H276 V162 H258 V204 H242 V162 H224 V146 H242 Z" fill="${Y}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`
        + pc('M58,122 C180,74 320,74 442,122 L430,64 C320,20 180,20 70,64 Z', B, 12) + on('DOMINICANA', 'M74,105 C184,62 316,62 426,105', 'do64t', 40, W, 316)
        + `<circle data-edge="" cx="250" cy="446" r="46" fill="${K}"/>` + baseball(250, 446, 40, K); } };

  out['wbc_can_1965.png'] = { colors: ['#D52B1E', '#FFFFFF'],
    about: 'Canada raised a flag of its own at noon on February 15, 1965, after a long and bitter debate in Parliament: a red maple leaf with eleven points on white, between two red bars, in place of the Red Ensign and its Union Jack. The new flag and a baseball turn out to be the same picture, red on white, so the crest is both at once: the ball\'s two red seams stand where the flag has its bars, with the leaf between them.',
    svg: () => { const Rd = '#D52B1E';
      const h = [[0, -100], [-20, -63], [-46, -76], [-34, -14], [-66, -48], [-73, -29], [-108, -36], [-96, -2], [-110, 8], [-52, 56], [-60, 76], [-6, 66], [-8, 112]], pts = [...h, ...h.slice(1).reverse().map(([x, y]) => [-x, y])].map(([x, y]) => `${250 + x * 0.86},${222 + y * 1.0}`).join(' ');
      return `<circle data-edge="" cx="250" cy="234" r="222" fill="${Rd}" stroke="${K}" stroke-width="13"/>` + `<circle cx="250" cy="234" r="200" fill="${W}" stroke="${K}" stroke-width="9"/>` + [1, -1].map(m => `<g transform="translate(250 234) scale(${m} 1)"><path d="M-140,-138 C-104,-60 -104,60 -140,138" fill="none" stroke="${Rd}" stroke-width="9"/><path d="M-140,-138 C-104,-60 -104,60 -140,138" fill="none" stroke="${Rd}" stroke-width="38" stroke-dasharray="8 21" stroke-dashoffset="-10"/></g>`).join('') + `<polygon points="${pts}" fill="${Rd}"/>`
        + pc('M44,376 C170,430 330,430 456,376 L474,444 C340,504 160,504 26,444 Z', Rd, 13) + on('CANADA', 'M58,440 C176,488 324,488 442,440', 'ca65t', 52, W, 300, SANS); } };

  out['wbc_sin_1959.png'] = { colors: ['#ED2939', '#FFFFFF'],
    about: 'Singapore governed itself from June 1959 and raised its own flag that December; it left Malaysia and became independent in August 1965. The crest is the emblem of that flag gathered around a baseball: a crescent for a young nation on the rise, and five stars for democracy, peace, progress, justice and equality. Around it runs the national motto, Majulah Singapura, "Onward, Singapore", in Malay.',
    svg: () => { const Rd = '#ED2939', D = '#B3121F';
      return `<circle data-edge="" cx="250" cy="250" r="236" fill="${W}" stroke="${K}" stroke-width="13"/><circle cx="250" cy="250" r="218" fill="none" stroke="${Rd}" stroke-width="7"/><circle cx="250" cy="250" r="160" fill="${Rd}" stroke="${K}" stroke-width="9"/>`
        + `<path d="M232,128 A124,124 0 1 0 232,372 A134,134 0 0 1 232,128 Z" fill="${W}"/>` + [0, 1, 2, 3, 4].map(i => { const a = (-72 + i * 36) * Math.PI / 180; return star(272 + 104 * Math.cos(a), 250 + 104 * Math.sin(a), 22, W); }).join('') + baseball(268, 250, 68, K)
        + on('MAJULAH SINGAPURA', 'M74,250 A176,176 0 0 1 426,250', 'si59a', 37, D, 430, SANS) + on('SINGAPORE', 'M46,250 A204,204 0 0 0 454,250', 'si59b', 39, D, 270, SANS) + star(66, 292, 13, Rd) + star(434, 292, 13, Rd); } };

  out['wbc_bra_1961.png'] = { colors: ['#009C3B', '#FFDF00'],
    about: 'Brazil moved its capital from Rio de Janeiro to Brasília, a city built from nothing in under four years, on April 21, 1960. Rio became the state of Guanabara, and the flag went from 21 stars to 22 to count it. The crest finds a ballpark in that flag: the gold diamond has its four bases, and the blue night sky over Rio, with the Southern Cross in it, is stitched like a baseball. The band that says Ordem e Progresso on the flag carries the country\'s name.',
    svg: () => { const G = '#009C3B', Y = '#FFDF00', B = '#1B2C7A', P = 'M250,18 C300,44 372,52 440,44 C452,120 462,196 448,268 C430,364 344,440 250,486 C156,440 70,364 52,268 C38,196 48,120 60,44 C128,52 200,44 250,18 Z';
      return clip('br61', P, R(0, 0, 500, 500, G), 24) + `<path d="${P}" fill="none" stroke="${Y}" stroke-width="7"/><path d="M250,58 L430,240 L250,440 L70,240 Z" fill="${Y}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>`
        + `<clipPath id="br61g"><circle cx="250" cy="242" r="112"/></clipPath><circle cx="250" cy="242" r="112" fill="${B}"/><g clip-path="url(#br61g)"><path d="M176,130 C216,196 216,290 176,354 M324,130 C284,196 284,290 324,354" fill="none" stroke="${Y}" stroke-width="5"/><path d="M176,130 C216,196 216,290 176,354 M324,130 C284,196 284,290 324,354" fill="none" stroke="${Y}" stroke-width="20" stroke-dasharray="4 13"/><path d="M120,226 C210,176 310,196 384,284" fill="none" stroke="${W}" stroke-width="46"/></g><circle cx="250" cy="242" r="112" fill="none" stroke="${K}" stroke-width="9"/>`
        + on('BRASIL', 'M126,238 C206,190 302,206 366,276', 'br61t', 37, G, 180, SANS)
        + star(250, 266, 12, W) + star(250, 332, 14, W) + star(228, 296, 11, W) + star(272, 292, 11, W) + star(262, 312, 6, W)
        + [[250, 76], [412, 240], [250, 420], [88, 240]].map(([x, y]) => `<path d="M${x},${y - 22} l22,22 l-22,22 l-22,-22 Z" fill="${W}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`).join(''); } };

  out['wbc_cub_1960.png'] = { colors: ['#CF142B', '#002A8F'],
    about: 'Fidel Castro\'s rebels took Havana in January 1959. By 1961 Cuba was a one-party state, the United States had backed a failed invasion at the Bay of Pigs, and professional baseball had been abolished by decree; amateurs played on. The Lone Star flag of 1902 stayed. The crest is its red triangle, whose three sides stand for liberty, equality and fraternity, stood on its point with the white star inside and the flag\'s blue and white folded around it, over crossed bats, under the kind of script a winter-league club wore on its shirts.',
    svg: () => { const B = '#002A8F', Rd = '#CF142B';
      const tri = (o, f, w) => `<path d="M${24 + o * 1.73},${40 + o} H${476 - o * 1.73} L250,${482 - o * 2.23} Z" fill="${f}" stroke="${f}" stroke-width="${w}" stroke-linejoin="round"/>`;
      return bat(116, 476, 32, 480) + bat(384, 476, -32, 480) + `<g transform="translate(35 44) scale(.86)"><path data-edge="" d="M24,40 H476 L250,482 Z" fill="${K}" stroke="${K}" stroke-width="42" stroke-linejoin="round"/>` + tri(0, B, 18) + tri(17, W, 10) + tri(31, Rd, 8) + star(250, 268, 56, W) + '</g>'
        + `<text x="250" y="168" font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold" font-size="118" fill="${W}" text-anchor="middle" textLength="340" lengthAdjust="spacingAndGlyphs" stroke="${K}" stroke-width="30" paint-order="stroke" stroke-linejoin="round">Cuba</text><text x="250" y="168" font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold" font-size="118" fill="${W}" text-anchor="middle" textLength="340" lengthAdjust="spacingAndGlyphs" stroke="${B}" stroke-width="16" paint-order="stroke" stroke-linejoin="round">Cuba</text>`; } };

  out['wbc_aus_1964.png'] = { colors: ['#00573F', '#FFC72C'],
    about: 'Australian teams have worn green and gold, the colors of the wattle in flower, since the cricketers of the 1890s, long before the country made them official. The crest is a gold kangaroo on a green shield, bounding out to the plate with a bat, the way it bounded across the back of the penny, which was struck for the last time in 1964. The five stars of the Southern Cross stand above it.',
    svg: () => { const G = '#00573F', Y = '#FFC72C', D = '#8A5A00', P = 'M40,40 H460 V236 C460,356 360,440 250,484 C140,440 40,356 40,236 Z', c7 = (x, y, r) => `<polygon points="${Array.from({ length: 14 }, (_, k) => { const a = -Math.PI / 2 + k * Math.PI / 7, q = k % 2 ? r * 0.45 : r; return `${(x + q * Math.cos(a)).toFixed(1)},${(y + q * Math.sin(a)).toFixed(1)}`; }).join(' ')}" fill="${W}"/>`;
      const roo = 'M54,226 C92,250 132,246 168,214 C190,186 226,168 262,172 C290,170 312,156 328,136 C330,126 334,116 342,108 L334,76 L352,98 L356,70 L366,102 C384,106 400,118 410,134 C408,144 396,146 382,144 C370,148 364,158 362,172 C360,188 354,198 346,206 L376,226 L370,238 L334,224 C318,236 298,242 280,240 C276,256 262,266 244,270 L204,296 L250,318 L246,332 L176,308 C170,300 174,292 182,286 L210,256 C194,252 184,246 178,238 C140,268 92,268 54,226 Z';
      return clip('au64', P, R(0, 0, 500, 500, G) + R(0, 0, 500, 112, Y) + R(0, 108, 500, 9, K), 26) + `<path d="${P}" fill="none" stroke="${Y}" stroke-width="9"/>` + t('AUSTRALIA', 250, 95, 50, G, 372, { sans: true })
        + `<g transform="translate(48 150) scale(.86)">${bat(352, 250, 26, 236)}<path d="${roo}" fill="${Y}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M190,226 C214,196 250,190 276,206" fill="none" stroke="${D}" stroke-width="6" stroke-linecap="round"/><circle cx="376" cy="122" r="5" fill="${K}"/></g>`
        + c7(140, 162, 19) + c7(92, 218, 16) + c7(196, 206, 16) + c7(150, 268, 20) + star(180, 240, 9, W); } };

  return out;
};
