// 2007: Pyongyang (a state medal), Ho Chi Minh City (a rower seen from straight above), Halifax (the blue nose itself)
// and Colombo (a snake kite). `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none', extra = '') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
  const el = (x, y, rx, ry, fill, w = 0, stroke = 'none', extra = '') => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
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
  const at = (x, y, r, a) => [x + r * Math.cos(rad(a)), y + r * Math.sin(rad(a))];
  const P = q => q.map(n1).join(',');
  const mir = s => s + `<g transform="matrix(-1 0 0 1 500 0)">${s}</g>`;
  const circ = (x, y, r) => `M${x - r},${y} A${r},${r} 0 1 1 ${x + r},${y} A${r},${r} 0 1 1 ${x - r},${y} Z`;

  // ---------- Pyongyang: a medal from the state ----------
  out['pyongyang_supreme_leaders_2007.png'] = { colors: ['#560F73', '#FFEA01'],
    about: 'A medal, because the state would have liked one. North Korea set up its first order in October 1948, six weeks after the state itself, and has gone on adding to them since. This one is made up. The winged horse is the Chollima, the club\'s mark from the start, which since 1961 has stood 46 meters high on Mansu Hill in Pyongyang as the monument to a campaign for harder and faster work. The city\'s name is on the ribbon in Hangul (평양). It is propaganda, as anything a club in Pyongyang wore would have been. By 2007 Kim Jong Il ruled as his father had, over a one-party state that let nobody oppose it. It had announced its first nuclear test on October 9, 2006, and the United Nations Security Council had put it under sanctions five days later. That August it filled a Pyongyang stadium with 100,090 performers and was given a world record for it. It was also holding people in camps for political prisoners, six of them by estimates for the start of that year, often with their families. The crest is kept as a record of that, with no portrait and no baseball.',
    svg: () => { const V = '#560F73', VL = '#7E35A3', VH = '#A867C8', VD = '#36074C', Y = '#FFEA01', YH = '#FFF9B8', YM = '#F2B90C', YD = '#B8780A', R = '#D3222A', RL = '#EE4B47', RD = '#8E1018', K = '#1A0426', C = [250, 330];
      const RIB = 'M96,-86 H404 V84 L250,186 L96,84 Z';
      const pt = (r, a) => at(...C, r, a);
      const star = (R, k) => 'M' + Array.from({ length: 10 }, (_, i) => P(pt(i % 2 ? R * k : R, -90 + i * 36))).join(' L') + ' Z';
      const S = star(252, .5);
      // the bundles of gilt rays between the star's points
      const bundle = a => [-20, -10, 0, 10, 20].map(d => { const L = 206 - Math.abs(d) * 1.7; return `M${P(pt(90, a + d - 7))} L${P(pt(L, a + d - 4.6))} L${P(pt(L + 13, a + d))} L${P(pt(L, a + d + 4.6))} L${P(pt(90, a + d + 7))} Z`; });
      const rays = [-54, 18, 90, 162, 234].flatMap(bundle);
      const sil = (c, w) => [RIB, S, ...rays].map(d => p(d, c, w, c)).join('') + dot(...C, 150, c, w, c);
      const facets = range(5, i => { const a = -90 + i * 72, T = pt(252, a), l = pt(126, a - 36), r = pt(126, a + 36); return p(`M${P(C)} L${P(l)} L${P(T)} Z`, VL) + p(`M${P(C)} L${P(T)} L${P(r)} Z`, VD) + ln(`M${P(C)} L${P(T)}`, VH, 3); });
      const HEAD = 'M96,38 C118,42 136,58 148,82 L180,126 C190,140 188,154 178,160 C170,165 162,164 156,160 C152,170 138,172 128,160 C116,160 104,154 98,142 C92,164 104,200 140,250 L-10,262 C-22,190 -8,100 56,50 C66,42 82,36 96,38 Z';
      const MANE = 'M88,34 C60,10 26,14 6,34 C20,32 28,36 32,42 C2,40 -24,58 -34,84 C-18,76 -8,78 -2,84 C-20,90 -34,108 -38,132 C-24,122 -14,122 -8,126 C-24,148 -30,176 -26,204 L10,240 C4,180 14,110 70,62 Z';
      const feather = (a, L, w) => g(`translate(232 424) rotate(${a})`, p(`M0,0 C${-w},${-L * .3} ${-w * .9},${-L * .8} 0,${-L} C${w * .7},${-L * .8} ${w * .5},${-L * .3} 0,0 Z`, '#EFE2F6', 6, K), ln(`M${-w * .1},${-L * .3} L0,${-L * .84}`, '#B78CD0', 4));
      const wing = clip('pyw', circ(...C, 103), [[-26, 104, 19], [-41, 116, 20], [-56, 118, 21], [-71, 112, 21], [-87, 96, 20]].map(q => feather(...q)).join(''));
      const horse = g('translate(226 256) scale(.74)', p(MANE, V, 9, K) + clip('pym', MANE, ln('M80,40 C54,26 34,26 16,32 M50,58 C20,56 -6,66 -24,78 M24,90 C-10,98 -34,120 -34,130 M4,136 C-14,152 -24,176 -22,204', VH, 7) + ln('M70,54 C46,46 34,44 20,42 M34,76 C16,80 4,84 -6,90 ', VD, 6)) + p(MANE, 'none', 9, K)
        + p('M100,42 C96,22 102,6 118,-8 C128,10 130,30 120,52 Z', YM, 8, K) + p('M108,36 C106,22 110,12 117,5 C122,18 122,30 117,42 Z', YD)
        + p(HEAD, Y, 9, K)
        + clip('pyh', HEAD, p('M98,142 C84,150 70,140 66,122 C64,150 72,200 104,262 H160 L140,250 C104,200 92,164 98,142 Z', YM) + p('M-22,262 C-24,180 -6,104 62,52 C24,110 18,190 34,262 Z', YM) + p('M100,40 C122,46 138,62 150,84 L184,130 L170,130 C150,104 136,78 96,56 Z', YH)
          + p('M190,150 C172,150 160,142 150,142 C140,150 128,156 116,154 L130,178 H190 Z', YM) + ln('M30,130 C24,170 30,214 44,256', YH, 7))
        + ln('M98,142 C86,140 76,130 74,114', K, 7) + ln('M182,146 C172,150 160,150 150,146', K, 6) + p('M166,126 C172,124 178,130 178,136 C172,138 166,134 166,126 Z', K)
        + p('M106,82 C114,72 128,74 136,86 C126,94 112,94 106,82 Z', K) + dot(122, 82, 4.5, YH) + ln('M100,72 C112,62 126,64 138,78', K, 7) + p(HEAD, 'none', 9, K));
      const ringT = (id, r, sweep) => `<path id="${id}" d="M${P([C[0] - r, C[1]])} A${r},${r} 0 0 ${sweep} ${P([C[0] + r, C[1]])}"/>`;
      return `<defs>${lin('pyg', [[0, YH], [.35, Y], [.7, YM], [1, YD]])}${lin('pyr', [[0, RL], [1, RD]])}${ringT('pya', 117, 1)}${ringT('pyb', 135, 0)}</defs>` + box(-10, -106, 519, 674)
        + sil(K, 44) + sil(Y, 28) + sil(K, 14)
        // ribbon
        + clip('pyk', RIB, rect(90, -90, 320, 290, V) + rect(96, -90, 20, 290, Y) + rect(384, -90, 20, 290, Y) + rect(122, -90, 9, 290, R) + rect(369, -90, 9, 290, R) + rect(131, -90, 22, 290, VL) + rect(347, -90, 22, 290, VL) + p('M96,84 L250,186 L404,84 V120 H96 Z', K, 0, 'none', ' opacity=".28"') + rect(96, -90, 308, 14, '#fff', ' opacity=".25"')
          + range(36, i => ln(`M92,${-84 + i * 8} H408`, K, 1.4, ' opacity=".18"'))) + p(RIB, 'none', 9, K)
        + text(250, 58, 142, Y, 'Malgun Gothic', '평양', ' font-weight="700"' + fit(206) + ` stroke="${K}" stroke-width="20" paint-order="stroke" stroke-linejoin="round"`) + text(250, 58, 142, Y, 'Malgun Gothic', '평양', ` font-weight="700"` + fit(206))
        // rays, star
        + rays.map((d, i) => p(d, i % 2 ? YM : 'url(#pyg)', 5, K)).join('')
        + clip('pys', S, facets) + p(S, 'none', 15, K) + p(star(247, .5), 'none', 6, Y)
        // medallion
        + dot(...C, 148, K) + dot(...C, 141, 'url(#pyg)') + dot(...C, 110, K) + dot(...C, 103, 'url(#pyr)')
        + clip('pyc', circ(...C, 103), range(16, i => p(`M${P(C)} L${P(pt(120, i * 22.5))} L${P(pt(120, i * 22.5 + 11))} Z`, RL, 0, 'none', ' opacity=".55"')))
        + clip('pyo', `M100,150 H400 V${C[1]} H${C[0] + 104} A104,104 0 0 1 ${C[0] - 104},${C[1]} H100 Z`, horse) + wing
        + `<g font-weight="700">` + onPath('pya', 27, K, 'Arial Black', 'PYONGYANG', 226) + onPath('pyb', 25, K, 'Arial Black', 'SUPREME LEADERS', 296) + '</g>'; } };

  // ---------- Ho Chi Minh City: straight down on a rower ----------
  out['saigon_rivermen_2007.png'] = { colors: ['#9C2230', '#58B5A0'],
    about: 'The club\'s first crest looked its boatman in the face. This one looks straight down on him, as if from a bridge, so all there is of him is his hat, his two fists and his oars. The hat is the nón lá, palm leaf sewn over rings of split bamboo, and the names run around it. The boat still has the painted eyes of 1938, looking where it is going. TP. Hồ Chí Minh is short for Ho Chi Minh City, the official name since 1976, though many people there still call it Sài Gòn. It was the biggest city in Vietnam, with about seven million people counting those who had come for work, and on January 11, 2007 the country joined the World Trade Organization as its 150th member. The Communist Party was still the only one allowed.',
    svg: () => { const R = '#9C2230', RL = '#C53A47', RH = '#E2707A', RD = '#6A101C', T = '#58B5A0', TL = '#8AD3C2', TD = '#2C7C6C', S = '#F2D59A', SL = '#FFF1CC', SM = '#DDB46A', SD = '#A97B36', K = '#1E0A0E', W = '#FFF8E6', C = [250, 254], FN = 'Rockwell';
      const BOAT = 'M250,-100 C322,-34 396,100 396,250 C396,408 336,536 250,612 C164,536 104,408 104,250 C104,100 178,-34 250,-100 Z';
      const IN = 'M250,34 C300,34 330,44 342,70 C362,124 370,184 370,250 C370,370 336,470 290,520 C276,534 224,534 210,520 C164,470 130,370 130,250 C130,184 138,124 158,70 C170,44 200,34 250,34 Z';
      const oar = `M177,2 L190,-5 L436,424 L452,452 C484,476 506,528 500,572 C462,552 426,510 422,468 L424,432 Z`;
      const HAT = 178;
      const sil = (c, w) => p(BOAT, c, w, c) + mir(p(oar, c, w, c)) + dot(...C, HAT, c, w, c);
      const seg = 40;
      const leaves = range(seg, i => { const a = i * 360 / seg, m = a + 180 / seg, lit = Math.cos(rad(m + 130)); const f = lit > .45 ? SL : lit > -.35 ? S : SM; return p(`M${P(C)} L${P(at(...C, HAT, a))} L${P(at(...C, HAT, a + 360 / seg))} Z`, f) + ln(`M${P(at(...C, 14, a))} L${P(at(...C, HAT, a))}`, SD, 2.2, ' opacity=".75"'); });
      const arc = (id, r, s) => `<path id="${id}" d="M${P([C[0] - r, C[1]])} A${r},${r} 0 0 ${s} ${P([C[0] + r, C[1]])}"/>`;
      const eye = p('M196,12 C202,-18 222,-34 240,-36 C244,-12 232,12 208,24 Z', W, 7, K) + dot(221, -5, 10.5, K) + dot(218, -9, 3.6, W);
      const blade = clip('hcb', oar, p('M440,424 L460,440 L520,580 L470,560 Z', T) + p('M424,430 L444,440 C470,480 490,530 500,572 L400,560 Z', TL) + ln('M446,458 L488,550', TD, 6) + ln('M419,452 L462,428', K, 7));
      return `<defs>${arc('hca', 113, 1)}${arc('hcc', 144, 0)}${lin('hcg', [[0, RD], [.3, RL], [.5, R], [1, RD]], 'x1="0" y1="0" x2="1" y2="0"')}</defs>` + box(-137, -82, 597, 752) + '<g transform="rotate(27 250 254)">'
        + sil(K, 44) + sil(TL, 28) + sil(K, 14)
        + p(BOAT, 'url(#hcg)', 9, K) + clip('hcp', BOAT, ln('M250,-86 C314,-26 384,104 384,250 C384,404 328,528 250,598 M250,-86 C186,-26 116,104 116,250 C116,404 172,528 250,598', RH, 6))
        + p(IN, '#5A3318', 8, K) + clip('hci', IN, range(9, i => rect(118 + i * 30, 30, 28, 500, i % 2 ? '#B98348' : '#A06E38')) + rect(118, 30, 264, 44, K, ' opacity=".3"') + [452, 494].map(y => rect(118, y, 264, 20, S) + rect(118, y + 14, 264, 8, SD) + ln(`M118,${y - 2} H382`, K, 5) + ln(`M118,${y + 22} H382`, K, 5)).join(''))
        + p('M250,618 V560', 'none', 0) + ln('M250,540 V592', RH, 6)
        + g('translate(0 -20)', mir(eye))
        // oars, then the arms that hold them
        + mir(p(oar, S, 9, K) + ln('M188,4 L434,434', SL, 4) + p(oar, 'none', 9, K) + blade + p(oar, 'none', 9, K))
        + mir(p('M186,118 L178,66 L208,52 L236,108 Z', T, 8, K) + ln('M190,72 L200,110', TL, 7) + p('M172,62 C166,40 178,24 196,24 C216,24 222,42 216,58 C206,70 182,74 172,62 Z', '#C98A55', 8, K) + ln('M184,36 l4,12 M197,33 l4,12', K, 5))
        // hat
        + dot(C[0] + 5, C[1] + 9, HAT, K, 0, 'none', ' opacity=".45"') + dot(...C, HAT, S)
        + clip('hch', circ(...C, HAT), leaves + [167, 72, 58, 44, 30, 16].map(r => dot(...C, r, 'none', 3, SD)).join(''))
        + dot(...C, 156, K) + dot(...C, 149, R) + dot(...C, 146, 'none', 5, RL) + dot(...C, 93, K) + `<clipPath id="hcx"><path d="${circ(...C, 86)}"/></clipPath><g clip-path="url(#hcx)">` + dot(...C, 90, S) + leaves + [72, 57, 42, 27].map(r => dot(...C, r, 'none', 3, SD)).join('') + '</g>'
        + dot(...C, 14, SM, 6, K) + dot(247, 250, 4.5, SL)
        + dot(...C, HAT, 'none', 10, K)
        + '</g>' + onPath('hca', 47, W, FN, 'RIVERMEN', 282, ' font-weight="800"' + halo(K, 9)) + onPath('hcc', 35, W, 'Rockwell', 'TP. HỒ CHÍ MINH', 330, ' font-weight="700"' + halo(K, 7))
        + dot(...at(...C, 122, 180), 7, T, 5, K) + dot(...at(...C, 122, 0), 7, T, 5, K); } };

  // ---------- Halifax: the nose ----------
  out['halifax_bluenoses_2007.png'] = { colors: ['#0E6377', '#F3DDA3', '#FFFFFF'],
    about: 'Here is the nose. People have called Nova Scotians Bluenoses since at least 1785, when it was an insult, and nobody is sure why. One story is a potato with a bluish tip that used to grow in the province. Another is what the North Atlantic wind does to a fisherman\'s face, and that is the one the club went with. He wears an oilskin sou\'wester, and his beard comes down in curls like breaking waves. The first crest, in 1984, was a fishing schooner in the same blue-green, sand and white.',
    svg: () => { const T = '#0E6377', TL = '#2C93AB', TH = '#7CCBDA', TX = '#D6F2F6', TD = '#083E4C', K = '#041E27', S = '#F3DDA3', SL = '#FFF3D0', SM = '#DDB96B', SD = '#B0873B', W = '#FFFFFF', WS = '#D3E6EC', WD = '#9CC0CC', F = '#EDB78F', FD = '#C98660', FL = '#F9D3B4', FN = 'Rockwell', B = '#EBC57C', BL = '#FBE6B4', BD = '#C48F3E', BX = '#8F5F22', EX = ' font-weight="800"';
      const CROWN = 'M124,206 C112,110 168,44 250,44 C332,44 388,110 376,206 Z';
      const BRIM = 'M-6,330 C10,214 116,148 250,148 C384,148 490,214 506,330 C510,366 478,384 452,362 C400,268 326,240 250,240 C174,240 100,268 48,362 C22,384 -10,366 -6,330 Z';
      const FACE = 'M96,300 C130,240 190,226 250,226 C310,226 370,240 404,300 L396,420 H104 Z';
      // half of the beard, its locks curling over like breakers
      const BE = 'M250,356 C200,344 130,336 88,300 C70,330 66,350 70,372 C46,368 24,384 24,410 C24,420 30,428 38,428 C20,440 8,462 14,488 C18,506 36,512 48,502 C44,530 58,556 86,558 C100,558 108,548 108,538 C116,572 142,596 174,592 C186,590 192,582 192,574 C204,606 226,626 250,640 ';
      const BEARD = BE + 'C274,626 296,606 308,574 C308,582 314,590 326,592 C358,596 384,572 392,538 C392,548 400,558 414,558 C442,556 456,530 452,502 C464,512 482,506 486,488 C492,462 480,440 462,428 C470,428 476,420 476,410 C476,384 454,368 430,372 C434,350 430,330 412,300 C370,336 300,344 250,356 Z';
      const MO = 'M252,356 C220,336 178,340 148,364 C124,384 96,386 82,366 C80,402 108,428 146,424 C190,420 224,404 252,378 Z';
      const NOSE = 'M250,238 C272,238 278,262 284,280 C306,284 318,304 312,326 C306,346 286,350 274,346 C262,360 238,360 226,346 C214,350 194,346 188,326 C182,304 194,284 216,280 C222,262 228,238 250,238 Z';
      const sil = (c, w) => [CROWN, BRIM, BEARD].map(d => p(d, c, w, c)).join('');
      return `<defs><path id="hxa" d="M40,300 C110,216 180,194 250,194 C320,194 390,216 460,300" transform="translate(0 20)"/><path id="hxb" d="M14,500 Q250,536 486,500"/>${lin('hxg', [[0, SL], [.5, S], [1, SM]])}${lin('hxn', [[0, '#49B4CC'], [.55, TL], [1, T]])}${lin('hxh', [[0, TL], [.7, T], [1, TD]])}</defs>` + box(-27, 24, 553, 635)
        + sil(K, 44) + sil(W, 28) + sil(K, 14)
        + p(CROWN, T, 9, K) + clip('hxc', CROWN, p('M300,30 C356,90 360,140 350,214 H410 V20 Z', TD) + p('M156,214 C150,140 178,82 232,48 C150,50 104,120 108,214 Z', TL) + ln('M250,40 V170 M250,46 C190,76 168,130 172,200 M250,46 C310,76 332,130 328,200', K, 6) + ln('M242,54 V160 M182,190 C180,136 198,94 236,64 M318,180 C320,140 312,110 290,84', TH, 4)) + p(CROWN, 'none', 9, K) + el(250, 46, 22, 11, TL, 8, K)
        + p(FACE, F, 9, K) + clip('hxf', FACE, p('M80,330 C130,262 180,244 250,244 C320,244 370,262 420,330 V200 H80 Z', FD) + el(160, 326, 34, 20, '#E58F78') + el(340, 326, 34, 20, '#E58F78') + mir(ln('M118,322 l-22,10 M120,310 l-22,-2', FD, 6)))
        // eyes
        + mir(p('M150,300 C164,280 194,280 208,300 C194,314 164,314 150,300 Z', W, 7, K) + dot(184, 299, 10, K) + dot(181, 295, 3.4, W) + p('M134,290 C146,262 184,254 214,284 L210,294 C184,276 160,278 140,298 Z', B, 7, K))
        // beard
        + p(BEARD, B, 9, K) + clip('hxd', BEARD, mir(p('M88,300 C70,340 74,370 96,392 C60,376 34,392 30,416 C46,400 74,402 92,422 C50,420 16,450 14,488 L48,502 C52,474 78,456 106,464 L88,558 L108,538 C108,560 140,596 174,592 L192,574 L250,640 V660 H-10 V300 Z', '#D9AA5C')
          + ln('M70,372 C90,374 102,384 108,398 M38,428 C62,424 84,434 94,450 M48,502 C54,478 74,464 98,470', BX, 6) + ln('M108,538 C108,546 116,566 136,574 M192,574 C196,584 206,602 222,612 M148,580 C146,566 150,556 158,550 M232,612 C222,590 224,574 232,562', BX, 7)
          + p('M14,488 C10,506 34,522 48,502 C40,504 26,502 14,488 Z M86,558 C70,560 50,544 48,520 C40,560 92,580 108,538 C104,552 96,558 86,558 Z', BL)))
        + p(BEARD, 'none', 9, K)
        + p('M214,386 C230,398 270,398 286,386 C282,412 266,424 250,424 C234,424 218,412 214,386 Z', K) + p('M228,408 C240,402 260,402 272,408 C264,418 236,418 228,408 Z', '#C24A44')
        + mir(p(MO, BL, 9, K) + clip('hxm', MO, p('M82,366 C100,392 128,388 150,374 C180,352 220,350 252,366 V400 C200,430 90,440 82,366 Z', B) + ln('M106,404 C140,410 180,398 214,378', BX, 6)) + p(MO, 'none', 9, K))
        // the nose
        + p(NOSE, 'url(#hxn)', 10, K) + clip('hxo', NOSE, p('M188,326 C200,344 220,330 228,322 C240,340 262,340 272,322 C282,332 300,342 312,320 V370 H188 Z', T) + el(238, 284, 13, 22, TX, 0, 'none', ' transform="rotate(14 238 284)"') + el(236, 276, 6, 11, W, 0, 'none', ' transform="rotate(14 236 276)"') + ln('M202,304 C202,296 208,292 214,292', TH, 6) + p('M206,338 C212,328 224,330 230,342 Z M294,338 C288,328 276,330 270,342 Z', K)) + p(NOSE, 'none', 10, K)
        // brim and names
        + p(BRIM, 'url(#hxh)', 9, K) + clip('hxr', BRIM, ln('M6,330 C22,222 124,161 250,161 C376,161 478,222 494,330', TH, 7) + ln('M44,350 C100,254 178,229 250,229 C322,229 400,254 456,350', TD, 13) + ln('M22,350 C70,250 170,215 250,215 C330,215 430,250 478,350', SL, 3, ' stroke-dasharray="9 8" opacity=".0"')) + p(BRIM, 'none', 9, K)
        + onPath('hxa', 60, S, FN, 'HALIFAX', 318, EX + halo(K, 12))
        + g('translate(0 5)', onPath('hxb', 82, K, FN, 'BLUENOSES', 452, EX + halo(K, 18))) + onPath('hxb', 82, W, FN, 'BLUENOSES', 452, EX + halo(K, 16)) + onPath('hxb', 82, W, FN, 'BLUENOSES', 452, EX); } };

  // ---------- Colombo: a snake on a string ----------
  out['colombo_cobras_2007.png'] = { colors: ['#5E7A1F', '#F2B632', '#FFFFFF'],
    about: 'The cobra of 2007 is made of paper. The snake is one of the best-loved kites in Sri Lanka, with a hood for a head and a long tail that keeps it from tipping over. Kite sellers work along Galle Face Green, the open lawn by the sea in the middle of Colombo, and the season is from about July to early September. This one has bamboo across its hood and the club\'s name on its tail. The city\'s name is written in Sinhala, English and Tamil, as it was on the first crest. The civil war was in its last years, and it reached Colombo. In March 2007 the Tamil Tigers bombed the air force base beside the city\'s airport from light aircraft. On June 7 the police put 376 Tamils out of their lodgings in the city and sent them away on buses, and the next day the Supreme Court ordered a stop to it. The war ended in 2009.',
    svg: () => { const G = '#5E7A1F', GL = '#86A83A', GH = '#BAD270', GD = '#3B5010', Y = '#F2B632', YL = '#FFD978', YD = '#B97A12', K = '#141C06', W = '#FFFFFF', WS = '#E4E8CF', R = '#D8392B', FN = 'Showcard Gothic';
      const HOOD = 'M250,-60 C300,-60 330,-34 344,2 C420,18 470,84 456,160 C444,228 360,262 312,330 L300,470 H200 L188,330 C140,262 56,228 44,160 C30,84 80,18 156,2 C170,-34 200,-60 250,-60 Z';
      const T1 = 'translate(-6 0) rotate(-13 250 180)';
      // the tail: a fold down the left, the lettered sweep, and the end flying up on the right
      const SW = 'M-20,414 C120,498 330,506 520,398 L556,494 C350,612 120,604 -46,520 Z';
      const FOLD = 'M320,450 C220,392 60,372 -20,414 L-46,520 C-92,474 -84,402 -36,366 C40,312 220,330 330,400 Z';
      const TIP = 'M520,398 C566,366 584,310 562,262 C552,240 546,214 566,176 C540,190 506,222 508,262 C510,300 526,330 496,366 Z';
      const PL = 'M36,556 C190,612 360,606 500,532 L514,572 C360,656 190,660 28,606 Z';
      const TAS = 'M566,176 L548,112 L570,128 L584,92 L594,130 L618,120 Z';
      const sil = (c, w) => g(T1, p(HOOD, c, w, c)) + [SW, FOLD, TIP, PL, TAS].map(d => p(d, c, w, c)).join('');
      const spec = dot(142, 134, 50, K) + dot(142, 134, 42, W) + dot(142, 134, 29, R, 7, K) + dot(142, 134, 13, K) + p('M184,160 C200,196 226,210 250,210 L250,190 C232,190 210,176 192,146 Z', W, 7, K);
      const HEADF = 'M250,-42 C288,-42 312,-22 316,14 C318,44 300,66 290,92 C282,112 268,122 250,122 C232,122 218,112 210,92 C200,66 182,44 184,14 C188,-22 212,-42 250,-42 Z';
      const word = (f, e, dy = 0) => g(`translate(0 ${dy})`, onPath('cma', 96, f, FN, 'COBRAS', 488, e));
      return `<defs><path id="cma" d="M-34,494 C120,580 340,588 540,474"/><path id="cmb" d="M36,594 C190,642 356,636 508,562"/>${lin('cmg', [[0, YL], [.55, Y], [1, YD]])}${lin('cmh', [[0, GL], [1, G]])}</defs>` + box(-98, -79, 736, 741)
        + sil(K, 46) + sil(W, 30) + sil(K, 14)
        + p(TAS, Y, 8, K) + p(TIP, G, 9, K) + clip('cmt', TIP, range(9, i => p(`M480,${180 + i * 26} L600,${168 + i * 26} v11 L480,${191 + i * 26} Z`, Y)) + p('M540,170 L600,170 V400 H556 C580,330 552,290 546,250 Z', K, 0, 'none', ' opacity=".2"')) + p(TIP, 'none', 9, K)
        + p(FOLD, GD, 9, K) + clip('cmf', FOLD, range(12, i => p(`M${-84 + i * 36},560 L${-104 + i * 36},300 h13 L${-70 + i * 36},560 Z`, YD))) + p(FOLD, 'none', 9, K)
        // hood: paper panels on bamboo
        + g(T1, p(HOOD, 'url(#cmh)', 9, K) + clip('cmc', HOOD,
            p('M250,180 L-20,-40 V200 Z M250,180 L520,-40 V200 Z', G) + p('M250,180 L-20,200 L120,420 H250 Z', GL) + p('M250,180 L520,200 L380,420 H250 Z', G)
            + mir(p('M40,160 C50,220 130,254 178,310 L196,330 L160,340 L20,220 Z', Y) + range(6, i => ln(`M${52 + i * 25},${214 + i * 22} l24,-26`, K, 5)))
            + p('M204,120 H296 V490 H204 Z', 'url(#cmg)', 7, K) + range(11, i => ln(`M204,${222 + i * 24} Q250,${236 + i * 24} 296,${222 + i * 24}`, K, 5)) + rect(209, 130, 9, 360, YL)
            + ln('M156,12 C96,28 58,80 60,140', GH, 8)) + p(HOOD, 'none', 9, K)
          + ln('M52,176 Q250,262 448,176', K, 13) + ln('M52,175 Q250,261 448,175', YL, 6)
          + mir(spec)
          + p('M242,112 V160 L226,184 M258,112 V160 L274,184 M250,112 V166', 'none', 0) + ln('M250,118 V158 M250,158 L232,184 M250,158 L268,184', K, 15) + ln('M250,118 V158 M250,158 L232,184 M250,158 L268,184', R, 7)
          + p(HEADF, 'url(#cmh)', 9, K) + clip('cmd', HEADF, p('M250,-50 V130 H330 V-50 Z', G) + p('M250,-42 L268,-10 L250,26 L232,-10 Z', Y, 5, K) + ln('M200,0 C206,-16 218,-26 230,-30', GH, 7)) + p(HEADF, 'none', 9, K)
          + mir(p('M192,16 C212,16 232,28 240,46 C222,56 200,46 192,16 Z', YL, 7, K) + el(219, 36, 4.5, 11, K) + p('M182,6 C208,4 232,18 246,40 L240,48 C222,30 204,22 184,22 Z', Y, 6, K) + dot(238, 74, 4.5, K))
          + p('M210,88 C234,98 266,98 290,88 C282,112 268,122 250,122 C232,122 218,112 210,88 Z', K) + p('M220,93 L227,115 L236,96 Z M280,93 L273,115 L264,96 Z', W)
          + mir(p('M46,176 L6,186 L18,200 L2,216 L30,216 L34,238 L56,206 Z', Y, 7, K)))
        // the sweep of the tail
        + p(PL, K, 9, K) + p(SW, G, 9, K) + clip('cmw', SW, range(26, i => p(`M${-70 + i * 26},380 l13,0 l-12,240 l-13,0 Z`, GD)) + ln('M-20,422 C120,506 330,514 524,406', GH, 7) + ln('M-46,512 C120,596 350,604 552,488', GD, 9)) + p(SW, 'none', 9, K)
        + word(K, halo(K, 22), 5) + word('url(#cmg)', halo(K, 15)) + word('url(#cmg)', '')
        + onPath('cmb', 34, W, 'Nirmala UI', 'කොළඹ  ·  COLOMBO  ·  கொழும்பு', 420, ' font-weight="700"'); } };
  return out;
};
