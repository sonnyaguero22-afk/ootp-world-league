// 1991: Indianapolis, Munich, Prague and Lagos redrawn, four different ideas: a racing car seen from above whose wings
// are the frame, a robe that makes the shield, a head cut in Prague's cubist facets and a mane tied from cloth. Each has
// an outline of its own; `data-edge` marks what the renderer trims to.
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
  const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
  const fit = w => ` textLength="${w}" lengthAdjust="spacingAndGlyphs"`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const polar = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)];
  const pt = (cx, cy, r, deg) => polar(cx, cy, r, deg).map(n1).join(',');
  const mirror = s => `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const both = s => s + mirror(s);
  const path = (id, d) => `<path id="${id}" d="${d}" fill="none"/>`;
  const on = (id, size, fill, fam, t, len, extra = '') => `<text font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}><textPath href="#${id}" startOffset="50%" textLength="${len}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text>`;

  const B9 = ' font-weight="900"';
  const poly = (pts, fill, w = 0, s = 'none') => p('M' + pts.map(q => q.join(',')).join(' L') + ' Z', fill, w, s);

  // ---------- Indianapolis: the car from above ----------
  out['indianapolis_racers_1991.png'] = { colors: ['#FF6600', '#111111'],
    about: 'An Indy car from straight above, and its own wings make the badge: the rear one carries the club\'s name, the way a sponsor would. It is crossing the Yard of Bricks. The Speedway paved over the last of its brick straightaway in 1961 and kept one strip, 36 inches wide, at the start and finish line. In May 1991 the 500 was run for the 75th time. Rick Mears won it for the fourth time, which only A. J. Foyt and Al Unser had done, and Willy T. Ribbs became the first African American driver to qualify. The 71 on the car is the club\'s, for 1871.',
    svg: () => { const O = '#FF6600', OD = '#C24400', OL = '#FFA04A', K = '#111111', K2 = '#2B2B2E', G = '#55565C', GL = '#A9ACB4', W = '#FFFFFF', BR = '#A8452F', BD = '#7C2C1E', BL = '#CB6A4C', FN = "'Eras Bold ITC', 'Franklin Gothic Heavy', sans-serif";
      const BODY = 'M250,8 C264,8 272,26 276,58 L290,150 C302,160 308,176 310,196 L352,212 C366,218 372,232 372,248 V330 C372,352 356,366 334,372 L326,410 H174 L166,372 C144,366 128,352 128,330 V248 C128,232 134,218 148,212 L190,196 C192,176 198,160 210,150 L224,58 C228,26 236,8 250,8 Z';
      const RW = 'M44,384 H456 L468,396 V486 L456,498 H44 L32,486 V396 Z', FW = 'M250,34 L398,52 V22 H426 V108 H398 V88 L250,76 L102,88 V108 H74 V22 H102 V52 Z';
      const tyre = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="15" fill="${K}" stroke="${K}" stroke-width="8"/><rect x="${x + 3}" y="${y + 4}" width="${w * .3}" height="${h - 8}" rx="9" fill="${G}"/><rect x="${x + w * .34}" y="${y + 2}" width="${w * .4}" height="${h - 4}" fill="${K2}"/>` + ln(`M${x + 9},${y + 16} V${y + h * .5}`, GL, 5) + ln(`M${x + w * .5},${y + 4} V${y + h - 4}`, K, 4);
      const tr = (x, y, w, h, c, s) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="15" fill="${c}" stroke="${c}" stroke-width="${s}"/>`;
      const all = (c, w) => p(BODY, c, w, c) + p(RW, c, w, c) + p(FW, c, w, c) + tr(78, 122, 66, 98, c, w) + tr(356, 122, 66, 98, c, w) + tr(34, 264, 88, 112, c, w) + tr(378, 264, 88, 112, c, w) + p('M14,190 H486 V270 H14 Z', c, w, c);
      const arm = d => ln(d, K, 13) + ln(d, GL, 5);
      const HEL = 'M250,172 C284,172 302,196 302,230 C302,266 282,288 250,288 C218,288 198,266 198,230 C198,196 216,172 250,172 Z';
      return box(-4, -10, 508, 526) + all(K, 38) + all(W, 24) + all(K, 8)
        // the yard of bricks
        + p('M14,190 H486 V270 H14 Z', BD, 9, K) + clip('in91b', 'M14,190 H486 V270 H14 Z', range(4, r => range(13, i => { const x = 14 + i * 40 - (r % 2) * 20, y = 192 + r * 20; return `<rect x="${x + 2}" y="${y + 1}" width="36" height="16" rx="2" fill="${(i * 7 + r * 5) % 4 ? BR : '#BC563B'}"/>` + ln(`M${x + 5},${y + 4} H${x + 34}`, BL, 3); })))
        + ln('M14,190 H486 V270 H14 Z', K, 9)
        // suspension, then the wheels
        + both(arm('M224,132 L140,146') + arm('M214,160 L140,192') + arm('M224,140 L140,180') + arm('M150,300 L112,296') + arm('M160,350 L112,340'))
        + tyre(78, 122, 66, 98) + tyre(356, 122, 66, 98) + tyre(34, 264, 88, 112) + tyre(378, 264, 88, 112)
        // front wing
        + p(FW, K2, 9, K) + both(p('M108,56 L236,40 V56 L108,70 Z', O) + p('M108,74 L236,60 V68 L108,82 Z', OD) + p('M78,26 H98 V104 H78 Z', O) + ln('M84,32 V98', OL, 5))
        // body
        + p(BODY, O, 9, K) + clip('in91', BODY, p('M250,0 H400 V420 H250 Z', '#EC5800') + p('M286,150 C300,166 306,180 308,200 L380,220 V400 H336 C346,320 340,250 306,214 Z', OD)
          + p('M250,60 L262,150 H238 Z', OL) + ln('M236,30 L226,118', OL, 6) + ln('M144,232 V330', OL, 7) + p('M190,196 L206,150 H294 L310,196 L318,300 L296,410 H204 L182,300 Z', K) + p('M206,168 H294 L300,200 H200 Z', K2)
          + both(p('M150,246 h22 l6,62 h-24 Z', K) + ln('M156,258 h14 M157,272 h15 M158,286 h16', G, 4)))
        + ln(BODY, K, 9)
        // engine cover behind the driver
        + p('M226,276 H274 L288,392 H212 Z', O, 7, K) + p('M250,280 H273 L285,388 H250 Z', OD) + ln('M232,292 L222,380', OL, 5) + p('M232,296 H268 L264,316 H236 Z', K)
        + text(250, 374, 44, W, FN, '71', halo(K, 6))
        // helmet
        + p(HEL, W, 8, K) + clip('in91h', HEL, range(7, r => range(8, i => (i + r) % 2 ? '' : i > 1 && i < 6 ? `<rect x="${204.4 + i * 11.4}" y="${212 + r * 11.4}" width="11.4" height="11.4" fill="${K}"/>` : '')) + p('M190,170 H227 V290 H190 Z M273,170 H310 V290 H273 Z', O) + p('M290,170 H310 V290 H290 Z', OD) + ln('M210,228 C209,244 212,256 219,266', OL, 6) + p('M190,166 H310 V214 Q250,192 190,214 Z', '#27405E', 6, K) + ln('M218,194 Q236,184 256,184', '#9CC4E8', 7)) + ln(HEL, K, 8)
        + both(ln('M200,186 L176,178', K, 8) + `<rect x="152" y="166" width="28" height="18" rx="6" fill="${O}" stroke="${K}" stroke-width="6"/>`)
        // rear wing with the name
        + p(RW, O, 9, K) + clip('in91r', RW, p('M30,380 H470 V398 H30 Z', OL) + p('M30,462 H470 V500 H30 Z', K) + p('M30,452 H470 V462 H30 Z', OD)) + ln(RW, K, 9) + both(p('M32,392 H52 V490 H32 Z', K2, 6, K) + ln('M40,400 V480', G, 5))
        + `<g transform="translate(250 451) skewX(-10)">${text(0, 0, 70, K, FN, 'RACERS', fit(366) + halo(K, 15))}${text(0, 0, 70, W, FN, 'RACERS', fit(366) + halo(K, 6))}</g>`
        + text(250, 487, 25, W, FN, 'INDIANAPOLIS', fit(270)); } };

  // ---------- Munich: the robe is the shield ----------
  out['munich_monks_1991.png'] = { colors: ['#111111', '#FFEA01'],
    about: 'The monk on Munich\'s arms has been growing younger for centuries. Artists turned him into a child, the Münchner Kindl, and by the 1920s the child was usually a girl. Since 1938 the city\'s festival association has regularly chosen a young woman to be the Kindl, and she rides at the head of the Oktoberfest parade in black and yellow. The 1991 crest gives her the badge. She holds the stein and the radishes that many pictures give the Kindl, where the official arms have a red book and a raised hand, and her sleeves and her robe are the shield. The name, in old German letters, is München.',
    svg: () => { const Y = '#FFEA01', YD = '#D9A900', YL = '#FFF9A8', K = '#111111', K2 = '#2C2B2A', K3 = '#4A4846', W = '#FFFFFF', SK = '#F6C6A0', SD = '#DB9A72', BL = '#F2C14A', BLD = '#C08A1E', R = '#D42A3C', RD = '#97142A', RL = '#FF7F8C', G = '#2F8B3A', GL = '#6CC24A', BE = '#F0A81C', FN = "'Old English Text MT', serif";
      const ROBE = 'M250,196 C206,212 160,216 122,176 L44,206 C28,262 24,310 34,352 C50,424 150,462 250,506 C350,462 450,424 466,352 C476,310 472,262 456,206 L378,176 C340,216 294,212 250,196 Z';
      const HOOD = 'M250,6 C268,36 330,62 336,140 C340,196 306,238 250,240 C194,238 160,196 164,140 C170,62 232,36 250,6 Z', IN = 'M250,66 C290,68 308,100 308,142 C308,186 284,214 250,214 C216,214 192,186 192,142 C192,100 210,68 250,66 Z';
      const MUG = 'M44,58 H122 V146 Q122,156 112,156 H54 Q44,156 44,146 Z', HAN = 'M44,76 C8,70 8,140 44,134', FOAM = 'M38,62 C24,52 32,30 50,34 C54,18 78,16 84,28 C98,18 122,24 122,38 C138,42 136,62 124,64 C112,72 104,62 98,66 C90,84 80,78 78,66 C66,72 50,72 38,62 Z';
      const RAD = [[382, 242, 24, 14], [444, 240, 24, -14], [413, 258, 26, 0]];
      const LEAF = 'M404,158 C392,138 362,136 352,106 C350,86 366,76 380,84 C376,58 390,28 414,14 C438,28 452,56 448,84 C464,76 480,88 476,108 C466,136 436,138 424,158 Z';
      const all = (c, w) => p(ROBE, c, w, c) + p(HOOD, c, w, c) + p(MUG, c, w, c) + p(FOAM, c, w, c) + ln(HAN, c, 16 + w) + RAD.map(([x, y, r]) => dot(x, y, r + w / 2, c)).join('') + dot(84, 172, 26 + w / 2, c) + dot(415, 172, 26 + w / 2, c) + p(LEAF, c, w, c);
      const hand = x => p(`M${x - 28},158 C${x - 30},146 ${x + 28},146 ${x + 28},158 V196 C${x + 20},214 ${x - 20},214 ${x - 28},196 Z`, SK, 7, K);
      const rad = ([x, y, r, a]) => at(x, y, a, r / 26, ln('M0,34 Q-2,48 3,56', K, 9) + ln('M0,34 Q-2,48 3,54', W, 3.5) + p('M0,38 C-12,30 -27,18 -27,-2 C-27,-20 -14,-28 0,-28 C14,-28 27,-20 27,-2 C27,18 12,30 0,38 Z', R, 7, K) + clip('mu91r' + x, 'M0,38 C-12,30 -27,18 -27,-2 C-27,-20 -14,-28 0,-28 C14,-28 27,-20 27,-2 C27,18 12,30 0,38 Z', p('M4,-30 C24,-10 16,20 0,40 H40 V-40 Z', RD) + p('M-20,24 Q0,14 20,24 L0,44 Z', W) + ln('M-16,-4 C-15,-14 -9,-19 -2,-20', RL, 6)));
      return box(-2, -4, 504, 520) + all(K, 38) + all(W, 24) + all(K, 8)
        // stein
        + ln(HAN, K, 25) + ln(HAN, '#DCE9EE', 11) + p(MUG, BE, 8, K) + clip('mu91m', MUG, p('M88,50 H130 V160 H88 Z', '#D88A10') + [[58, 88], [84, 88], [109, 88], [58, 116], [84, 116], [109, 116]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="9.5" ry="11.5" fill="${x < 90 ? '#FFD35A' : BE}" stroke="${K}" stroke-width="3.5"/>`).join('')) + ln(MUG, K, 8) + p(FOAM, W, 7, K) + ln('M48,50 C52,44 58,44 62,46 M80,42 C88,36 96,38 100,42', '#CBD8DC', 5)
        // the robe, sleeves lined in gold
        + p(ROBE, K, 8, K) + clip('mu91', ROBE, p('M250,180 H480 V510 H250 Z', '#0A0A0A') + both(p('M122,176 L44,206 C30,258 26,300 32,344 C58,330 100,268 142,206 Z', Y, 7, K) + p('M48,214 C38,260 34,296 38,324 C60,300 92,250 120,200 Z', YD) + ln('M162,216 C150,250 120,300 78,330 M190,222 C184,262 160,308 132,332', K3, 6))
          + p('M222,220 H278 V350 H222 Z', Y, 7, K) + p('M252,220 H275 V350 H252 Z', YD)
          + p('M0,338 H500 V426 H0 Z', Y, 8, K) + p('M0,414 H500 V424 H0 Z', YD) + ln('M20,350 H480', YL, 6)
          + range(13, i => p(`M${10 + i * 40},428 h20 V520 h-20 Z`, Y)) + p('M0,340 H18 V420 H0 Z', Y)) + ln(ROBE, K, 9)
        + both(ln('M122,176 L44,206', K, 9)) // the radishes hang from the fist by their leaves
        + p(LEAF, G, 7, K) + ln('M414,150 V40 M414,120 L396,94 M414,120 L434,94 M414,90 L400,66 M414,90 L430,66 M408,154 C400,136 380,126 366,104 M420,154 C430,136 450,126 462,104', GL, 5) + ln('M380,84 C382,100 392,118 402,128 M448,84 C446,100 436,118 426,128', K, 5)
        + ln('M408,196 L384,224 M420,196 L442,222 M414,196 V240', K, 16) + ln('M408,196 L384,224 M420,196 L442,222 M414,196 V240', GL, 7) + RAD.map(rad).join('')
        + hand(84) + ln('M60,170 H92 M60,184 H90', SD, 5) + hand(414) + ln('M402,170 H436 M404,184 H436', SD, 5)
        // hood and face
        + p(HOOD, K, 8, K) + clip('mu91h', HOOD, p(HOOD, K2) + p('M250,0 C290,60 330,100 320,240 H360 V0 Z', K) + ln('M184,120 C190,82 220,60 238,40', K3, 9)) + ln(HOOD, K, 8) + p(IN, K, 16, Y) + ln('M196,170 C190,140 194,100 218,82', YL, 5)
        + p('M250,82 C284,82 296,108 296,140 C296,180 274,206 250,206 C226,206 204,180 204,140 C204,108 216,82 250,82 Z', SK, 6, K) + p('M262,84 C290,90 296,112 296,140 C296,178 276,204 252,205 C276,180 282,130 262,84 Z', SD)
        + p('M250,80 C216,80 202,106 202,150 C214,140 228,122 250,96 C272,122 286,140 298,150 C298,106 284,80 250,80 Z', BL, 6, K) + ln('M212,130 C218,110 230,98 242,92 M288,130 C282,110 272,100 262,94', BLD, 4)
        + both(p('M214,152 Q227,140 240,153 Q227,162 214,152 Z', W, 4, K) + dot(228, 151, 5.5, K) + ln('M212,143 Q227,133 241,143', K, 5) + ln('M213,137 Q226,128 239,134', BLD, 5) + dot(217, 172, 8, '#F09A86'))
        + ln('M250,154 L246,170 L253,171', SD, 5) + p('M232,180 Q250,186 268,180 Q264,198 250,198 Q236,198 232,180 Z', W, 5, R)
        // braids
        + both(range(4, i => at(204 - i * 3, 226 + i * 21, i % 2 ? -14 : 14, 1, `<ellipse rx="15" ry="13" fill="${BL}" stroke="${K}" stroke-width="6"/>` + ln('M-6,-3 Q0,-7 7,-3', '#FFE08A', 4))) + p('M184,302 h20 l-4,20 h-14 Z', BL, 6, K) + ln('M182,302 H206', R, 9))
        + text(253, 408, 84, K, FN, 'M&#252;nchen', fit(322) + halo(K, 4))
        + p('M196,436 H304 V466 L250,490 L196,466 Z', K) + text(250, 465, 27, Y, 'Rockwell, serif', '1871', B9); } };

  // ---------- Prague: the golem in cubist facets ----------
  out['prague_golems_1991.png'] = { colors: ['#20D0C6', '#0E4F4B'],
    about: 'The golem has his word back. The badge of 1955 put a red star on the roof and kept him small in the clock, without the emet, truth (אמת), that brings him to life in the legend. The Communists gave up power in the Velvet Revolution of 1989, and in 1991 Prague\'s clubs went back to their roots: that January the football club that had been TJ Sparta ČKD became AC Sparta again. So the star came off, and the golem fills the crest as he did in 1928. He is cut in planes like a crystal, after the Cubist buildings that Prague\'s architects put up from about 1911, among them Josef Gočár\'s House of the Black Madonna in the Old Town. The letters of Praha are cut the same way.',
    svg: () => { const T = '#20D0C6', TD = '#0E4F4B', TM = '#168F88', TL = '#9FF3EC', K = '#0A2422', W = '#FFFFFF', C = ['#F0BE93', '#D99A6C', '#BE7A4E', '#9C5C38', '#7A4328', '#5A2E1B', '#3C1D11'];
      const m = q => q.map(([x, y]) => [500 - x, y]);
      const f = (pts, l, r) => poly(pts, C[l], 3, C[l]) + poly(m(pts), C[r], 3, C[r]);
      const HEAD = [[250, 14], [150, 36], [108, 108], [96, 176], [72, 192], [80, 262], [114, 330], [168, 378], [250, 394]];
      const HO = [...HEAD, ...m(HEAD).reverse()], BASE = [[250, 300], [110, 296], [26, 330], [34, 418], [128, 470], [250, 508]], BO = [...BASE, ...m(BASE).reverse()];
      const H = s => `<g transform="translate(0 14) scale(1 .945) translate(0 -14)">${s}</g>`;
      const all = (c, w) => H(poly(HO, c, w, c)) + poly(BO, c, w, c);
      const edge = d => H(ln(d, K, 5));
      // PRAHA cut as facets: each letter in a 60 by 58 box
      const GL = { P: ['M0,58 V0 H40 L56,14 V28 L42,40 H20 V58 Z M20,14 V26 H32 L37,20 L32,14 Z'], R: ['M0,58 V0 H40 L56,14 V26 L46,37 L58,58 H36 L24,39 H20 V58 Z M20,14 V26 H32 L37,20 L32,14 Z'], A: ['M0,58 L18,0 H42 L60,58 H40 L37,46 H23 L20,58 Z M26,33 H34 L30,18 Z'], H: ['M0,0 H20 V21 L30,17 L40,21 V0 H60 V58 H40 V38 L30,34 L20,38 V58 H0 Z'] };
      const word = (fill, w, s) => [...'PRAHA'].map((c, i) => `<path transform="translate(${91 + i * 65},394) scale(.98 1)" d="${GL[c][0]}" fill="${fill}" fill-rule="evenodd" stroke="${s}" stroke-width="${w}" stroke-linejoin="round"/>`).join('');
      return box(8, -4, 484, 532) + all(K, 38) + all(W, 24) + all(K, 9)
        // the shield he rises from
        + poly(BO, TD, 9, K) + poly([[26, 330], [110, 296], [140, 384], [34, 384]], T) + poly([[474, 330], [390, 296], [360, 384], [466, 384]], TM) + poly([[110, 296], [200, 300], [250, 384], [140, 384]], TM) + poly([[390, 296], [300, 300], [250, 384], [360, 384]], '#127069')
        + poly([[26, 330], [110, 296], [70, 384], [30, 384]], TL) + poly([[34, 460], [128, 460], [250, 508], [250, 460]], TD) + poly([[250, 462], [396, 462], [372, 470], [250, 508]], '#0A3A37') + poly([[214, 466], [286, 466], [250, 494]], T, 4, K) + poly([[250, 466], [286, 466], [250, 494]], TM)
        + ln('M' + BO.map(q => q.join(',')).join(' L') + ' Z', K, 9)
        // the head
        + H(poly(HO, C[3], 10, K)
          + f([[250, 14], [150, 36], [184, 66], [250, 54]], 0, 1) + f([[150, 36], [184, 66], [174, 142], [108, 108]], 1, 3) + f([[108, 108], [174, 142], [96, 176]], 2, 4)
          + f([[96, 176], [72, 192], [80, 262], [118, 214]], 3, 5) + f([[80, 262], [118, 214], [142, 254], [114, 330]], 1, 3) + f([[142, 254], [224, 252], [212, 302], [160, 332]], 0, 2) + f([[142, 254], [160, 332], [114, 330]], 2, 4)
          + f([[114, 330], [160, 332], [176, 346], [168, 378]], 3, 5) + f([[160, 332], [212, 302], [250, 326], [250, 338], [176, 346]], 1, 3) + f([[176, 346], [190, 366], [168, 378]], 4, 6) + f([[190, 366], [250, 360], [250, 394], [168, 378]], 1, 3)
          + f([[118, 214], [204, 198], [236, 214], [224, 252], [142, 254]], 6, 6)
          // brow
          + f([[96, 176], [174, 142], [250, 152], [250, 178], [170, 172]], 0, 1) + f([[96, 176], [170, 172], [250, 178], [236, 216], [204, 200], [112, 214]], 3, 4)
          // nose
          + f([[250, 176], [234, 214], [210, 304], [250, 306]], 0, 3) + f([[210, 304], [250, 306], [250, 328]], 4, 5)
          // the word on his forehead
          + poly([[184, 64], [250, 52], [316, 64], [328, 140], [250, 150], [172, 140]], '#FFF1DC', 6, K) + poly([[250, 52], [316, 64], [328, 140], [250, 150]], '#F1D5B2') + ln('M184,64 L250,52 L316,64 L328,140 L250,150 L172,140 Z', K, 6)
          // eyes
          + both(poly([[126, 230], [172, 206], [222, 230], [176, 248]], T, 6, K)) + [[1, TL, T], [0, T, TM]].map(([l, a, b]) => { const g = l ? q => q : m; return poly(g([[126, 230], [172, 206], [174, 230]]), a) + poly(g([[172, 206], [222, 230], [174, 230]]), l ? W : TL) + poly(g([[126, 230], [174, 230], [176, 248]]), b) + poly(g([[174, 230], [222, 230], [176, 248]]), TM); }).join('') + both(ln('M126,230 L172,206 L222,230 L176,248 Z', K, 6))
          // mouth
          + poly([[176, 346], [250, 338], [324, 346], [310, 366], [250, 360], [190, 366]], C[6], 5, K))
        + H(text(250, 128, 66, K, "'Times New Roman', serif", '&#1488;&#1502;&#1514;', ' font-weight="bold" direction="rtl"' + halo(K, 2)))
        + edge('M150,36 L184,64 M108,108 L172,142 M350,36 L316,64 M392,108 L328,142 M96,176 L170,172 L250,178 L330,172 L404,176 M80,262 L118,214 M420,262 L382,214 M142,254 L160,332 L114,330 M358,254 L340,332 L386,330 M160,332 L212,303 M340,332 L288,303 M210,304 L250,328 L290,304 M234,216 L210,304 M266,216 L290,304') + H(ln('M' + HO.map(q => q.join(',')).join(' L') + ' Z', K, 10))
        + word(K, 15, K) + word(W, 0, 'none') + `<clipPath id="pr91w"><path d="M0,424 L500,424 V470 H0 Z"/></clipPath><g clip-path="url(#pr91w)">${word(TL, 0, 'none')}</g>`; } };

  // ---------- Lagos: a mane of aso-oke ----------
  out['lagos_lions_1991.png'] = { colors: ['#233F94', '#D8C18D'],
    about: 'A lion whose mane is tied from cloth. It is aso-oke, the strip-woven cloth the Yoruba keep for weddings and great occasions, folded into a fan the way a gèlè is, the headtie Yoruba women wear to a party, and Lagos is a city of parties. The coral beads at his throat are for the same sort of day. The club had put aso-oke round the rim of its badge in 1893. In 1991 the lion got to wear it. That December the government moved to Abuja and Lagos stopped being the capital of Nigeria. It is still the biggest city.',
    svg: () => { const N = '#233F94', ND = '#152763', NL = '#5577D6', S = '#D8C18D', SD = '#AD8B4A', SL = '#F3E6C4', K = '#0C1433', W = '#FFFFFF', F = '#E0B565', FD = '#B9823A', FL = '#F6D897', CR = '#FFF4DC', R = '#E2553A', RD = '#A9331F', RL = '#FF9C80', FN = "'Gill Sans Ultra Bold', Impact, sans-serif", X = 250, C = 226;
      // one pleat of cloth: a wedge with a rounded end
      const wedge = (cx, cy, a, b, r) => { const h = (a + b) / 2; return `M${pt(cx, cy, 60, h)} L${pt(cx, cy, r - 14, a)} Q${pt(cx, cy, r + 4, a + 1)} ${pt(cx, cy, r + 8, h)} Q${pt(cx, cy, r + 4, b - 1)} ${pt(cx, cy, r - 14, b)} Z`; };
      const LAY = [[256, 228, 152, 388, 13, i => 190 + 32 * Math.sin((i + 1) / 14 * Math.PI) + (i > 7 ? 6 : 0)], [246, 230, 160, 372, 10, i => 146 + 14 * Math.sin((i + 1.5) / 11 * Math.PI)]];
      const W1 = LAY.map(([cx, cy, a, b, n, r]) => Array.from({ length: n }, (_, i) => { const s = (b - a) / n; return [cx, cy, a + i * s, a + (i + 1) * s, r(i)]; }));
      const cloth = (l, o) => { const L = W1[l].map((q, i) => [q, i]), mid = l ? 4 : 6; L.sort((u, v) => Math.abs(v[1] - mid) - Math.abs(u[1] - mid)); return L.map(([q, i]) => { const [cx, cy, a, b, r] = q, d = wedge(...q), h = (a + b) / 2, id = `la91${l}_${i}`, blue = (i + o) % 2, c = blue ? N : S, dk = blue ? ND : SD, lt = blue ? NL : SL;
        const arc = (rr, col, w) => ln(`M${pt(cx, cy, rr, a)} Q${pt(cx, cy, rr + 4, h)} ${pt(cx, cy, rr, b)}`, col, w);
        return p(d, c, 8, K) + clip(id, d, p(`M${pt(cx, cy, 40, h)} L${pt(cx, cy, r + 30, h + 1)} L${pt(cx, cy, r + 30, b + 2)} Z`, dk) + arc(r - 16, blue ? S : N, 7) + arc(r - 27, blue ? SL : ND, 3.5) + (l ? '' : at(...polar(cx, cy, r - 42, h), h, 1, p('M-9,0 L0,-7 L9,0 L0,7 Z', blue ? S : N, 0))) + ln(`M${pt(cx, cy, 60, a + 3)} L${pt(cx, cy, r - 34, a + 3)}`, lt, 5)) + ln(d, K, 6); }).join(''); };
      const FACE = 'M250,118 C314,116 352,146 358,198 C362,232 350,256 336,280 C328,322 300,352 250,354 C200,352 172,322 164,280 C150,256 138,232 142,198 C148,146 186,116 250,118 Z';
      const TAG = 'M36,372 C110,352 180,346 250,346 C320,346 390,352 464,372 L476,452 C400,486 330,500 250,500 C170,500 100,486 24,452 Z';
      const all = (c, w) => W1.flat().map(q => p(wedge(...q), c, w, c)).join('') + p(TAG, c, w, c);
      const bead = (x, y, r) => dot(x, y, r, R, 4.5, K) + dot(x - r * .3, y - r * .35, r * .3, RL);
      return box(2, -14, 496, 530) + all(K, 38) + all(W, 24) + all(K, 8)
        + cloth(0, 1) + cloth(1, 0)
        // ears push through the folds
        + at(250, 126, 0, .92, at(-250, -118, 0, 1, both(p('M176,152 C146,132 122,142 122,168 C122,196 146,212 170,206 Z', F, 8, K) + p('M164,162 C148,150 136,156 136,170 C136,184 148,194 160,192 Z', FD))
        + p(FACE, F, 9, K) + clip('la91f', FACE, p('M300,110 C340,170 330,260 290,360 H380 V110 Z', FD) + p('M226,118 H274 L284,250 L250,270 L216,250 Z', FL) + both(p('M140,216 C166,226 176,262 172,300 L130,260 Z', FD)) + both(p('M196,122 C204,140 206,152 204,166 L214,150 L212,122 Z', FD)) + p('M250,122 L258,160 L250,184 L242,160 Z', FD))
        // brow band of the cloth, crossed over the forehead
        + p('M138,186 C146,132 200,108 262,112 C316,116 352,142 362,186 C334,152 300,140 256,138 C206,138 164,152 138,186 Z', N, 8, K) + p('M206,116 C250,104 320,118 346,150 C310,134 260,130 224,140 Z', S, 7, K) + ln('M226,122 C260,116 296,122 320,134', SL, 5) + ln('M152,166 C164,146 184,134 204,128', NL, 6)
        // eyes
        + both(p('M166,196 C184,184 212,190 236,216 L228,222 C206,206 184,204 168,212 Z', K) + p('M176,212 C192,202 214,206 228,226 C212,236 188,234 176,212 Z', '#FFD23E', 6, K) + dot(204, 218, 7.5, K) + dot(201, 215, 2.6, W) + ln('M184,240 C196,248 210,248 220,244', FD, 5))
        // muzzle
        + p('M250,246 C222,246 190,262 188,290 C188,316 214,326 236,318 L250,308 L264,318 C286,326 312,316 312,290 C310,262 278,246 250,246 Z', CR, 7, K) + p('M236,318 L250,308 L264,318 C268,336 262,346 250,346 C238,346 232,336 236,318 Z', RD, 6, K) + p('M240,320 L246,332 L250,312 L254,332 L260,320 L250,310 Z', W, 2.5, K)
        + p('M216,250 C228,242 272,242 284,250 C284,266 264,276 250,282 C236,276 216,266 216,250 Z', K) + ln('M228,253 C236,249 246,248 254,249', '#6A78A8', 5) + ln('M250,280 V308', K, 6)
        + both(dot(206, 290, 3.4, K) + dot(218, 300, 3.4, K) + dot(204, 303, 3.4, K)) + ln('M218,266 C206,268 198,276 196,286', W, 4)))
        // the name on the cloth at his throat, strung with coral beads
        + p(TAG, N, 9, K) + clip('la91t', TAG, p('M0,440 C100,480 180,486 250,486 C320,486 400,480 500,440 V510 H0 Z', ND) + ln('M40,384 C110,366 180,360 250,360 C320,360 390,366 460,384', S, 6)) + ln(TAG, K, 9)
        + range(23, i => { const t = i / 22, x = 42 + t * 416; return bead(x, 344 + 26 * Math.pow(Math.abs(t - .5) * 2, 1.7), i === 11 ? 13 : i % 2 ? 9 : 10.5); })
        + path('la91n', 'M40,450 Q250,466 460,450') + on('la91n', 82, K, FN, 'LAGOS', 384, halo(K, 13)) + on('la91n', 82, SL, FN, 'LAGOS', 384)
        + path('la91m', 'M150,484 Q250,492 350,484') + on('la91m', 23, S, FN, 'LIONS', 110); } };

  return out;
};
