// The crest era, 1905 to 1915 (Sonny, December 2026): clubs whose mark was a loose wordmark take a solid crest, so the
// stars sit on it, and each crest has a shape of its own city (a barrel, an acorn, a bell wall), never a shared template.
// The mark it replaces stays on as an alternate (`keeps` in data/rebrands.json). make.js passes in its drawing helpers.
module.exports = (LOGOS, { ring, star, baseball, SERIF, SANS }) => {
  const K = '#111', W = '#fff';
  const t = (s, x, y, size, fill, len, o = {}) => `<text x="${x}" y="${y}" ${o.sans ? SANS : SERIF}${o.it ? ' font-style="italic"' : ''} font-size="${size}" fill="${fill}" text-anchor="middle"${len ? ` textLength="${len}" lengthAdjust="spacingAndGlyphs"` : ''}${o.line ? ` stroke="${o.line}" stroke-width="${o.w || 8}" paint-order="stroke"` : ''}>${s}</text>`;
  const arc = (s, d, size, fill, o = {}) => `<defs><path id="${o.id || 'arc'}" d="${d}"/></defs><text ${o.sans ? SANS : SERIF} font-size="${size}" fill="${fill}" text-anchor="middle" letter-spacing="${o.sp ?? 4}"><textPath href="#${o.id || 'arc'}" startOffset="50%">${s}</textPath></text>`;
  // data-edge marks what the renderer trims to: clipped art would otherwise count at its full size.
  // Everything in `inside` is clipped to the crest's outline, then the outline is drawn over it: edge, then a thin line.
  const crest = (P, inside, edge, line, w = 22) => `<defs><clipPath id="crest"><path d="${P}"/></clipPath></defs><g clip-path="url(#crest)">${inside}</g><path data-edge="" d="${P}" fill="none" stroke="${edge}" stroke-width="${w}" stroke-linejoin="round"/><path d="${P}" fill="none" stroke="${line}" stroke-width="${w * 0.42}" stroke-linejoin="round"/>`;
  const bg = f => `<rect width="500" height="500" fill="${f}"/>`;
  const at = (x, y, s, cx, cy, art) => `<g transform="translate(${x} ${y}) scale(${s}) translate(${-cx} ${-cy})">${art}</g>`;
  // A piece of an earlier logo of the same club, from one marker up to another.
  const part = (f, a, b) => { const s = LOGOS[f].svg(), i = s.indexOf(a), j = b ? s.indexOf(b, i + 1) : s.length; if (i < 0 || j < 0) throw new Error(`crests.js: ${f} changed`); return s.slice(i, j); };
  const ribbon = (y, h, x0, x1, fill, edge) => `<path data-edge="" d="M${x0},${y} H${x1} L${x1 - 18},${y + h / 2} L${x1},${y + h} H${x0} L${x0 + 18},${y + h / 2} Z" fill="${fill}" stroke="${edge}" stroke-width="8" stroke-linejoin="round"/>`;
  const wheel = (r, spoke, rim) => `${Array.from({ length: 12 }, (_, i) => `<path d="M250,250 L${(250 + r * Math.cos(i * Math.PI / 6)).toFixed(1)},${(250 + r * Math.sin(i * Math.PI / 6)).toFixed(1)}" stroke="${spoke}" stroke-width="7"/>`).join('')}<circle cx="250" cy="250" r="${r}" fill="none" stroke="${rim}" stroke-width="10"/>${baseball(250, 250, r * 0.46, K)}`;
  const hops = () => part('milwaukee_brewers.png', '<g transform=""', '<text');
  const out = {};

  // ---------- 1905 ----------
  out['dallas_rangers_1905.png'] = { colors: ['#005933', '#D8C18D'], about: 'In 1905 the Rangers pinned on a full lawman\'s badge, silver-rimmed, with the star of the old mark at its heart and the script wordmark kept across the front.',
    svg: () => { const G = '#005933', T = '#D8C18D', S = '#C8CDD2', P = 'M250,36 C284,68 344,74 400,56 L444,128 C410,190 452,338 250,468 C48,338 90,190 56,128 L100,56 C156,74 216,68 250,36 Z';
      return `<path d="${P}" fill="${S}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>${at(250, 246, 0.9, 250, 246, `<path d="${P}" fill="${G}" stroke="#7C858C" stroke-width="6" stroke-linejoin="round"/>`)}
      ${arc('DALLAS', 'M112,142 Q250,108 388,142', 42, T, { sp: 10 })}${star(250, 240, 92, S).replace('/>', ` stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`)}${star(250, 240, 62, '#EEF0F2')}
      ${t('Rangers', 250, 366, 92, T, 372, { it: 1, line: G, w: 18 })}${t('1871', 250, 414, 20, T, 0, { sans: 1 })}`; } };
  out['atlanta_braves_1905.png'] = { colors: ['#002D59', '#D0043C'], about: 'The 1905 crest is shaped like a flame. The phoenix of Atlanta\'s seal rises inside it over the city\'s old motto, Resurgens, rising again.',
    svg: () => { const N = '#002D59', R = '#D0043C', G = '#FFD166', P = 'M250,24 C268,84 330,92 344,60 C372,96 440,130 440,226 C440,352 344,430 250,474 C156,430 60,352 60,226 C60,130 128,96 156,60 C170,92 232,84 250,24 Z';
      return crest(P, `${bg(N)}<circle cx="250" cy="214" r="150" fill="#0E4A86"/>${at(250, 214, 0.9, 250, 230, part('atlanta_braves.png', '<g transform=""', '<rect x="80"'))}<path d="M40,318 Q250,372 460,318 V388 Q250,442 40,388 Z" fill="${R}" stroke="${G}" stroke-width="6"/>`, N, G)
        + arc('ATLANTA', 'M60,368 Q250,420 440,368', 36, W, { sp: 5 }) + t('RESURGENS', 250, 434, 15, G, 104, { sans: 1 }); } };

  // ---------- 1906 ----------
  out['san_diego_padres_1906.png'] = { colors: ['#2F241D', '#FFC425'], about: 'The 1906 crest is the bell wall of Mission San Diego de Alcalá itself: the stepped campanario in outline, its bells hung in their arches, with the club\'s name cut into the plinth.',
    svg: () => { const B = '#2F241D', G = '#FFC425', C = '#F5EBDD', P = 'M74,456 V250 Q74,206 120,206 V176 Q120,134 164,134 V112 Q164,44 250,44 Q336,44 336,112 V134 Q380,134 380,176 V206 Q426,206 426,250 V456 Z';
      const bell = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-34,40 V-10 Q-34,-44 0,-44 Q34,-44 34,-10 V40 Z" fill="${B}"/><path d="M0,-34 C18,-34 14,0 24,18 H-24 C-14,0 -18,-34 0,-34 Z" fill="${G}" stroke="${K}" stroke-width="2.5"/><circle cy="24" r="6" fill="${G}" stroke="${K}" stroke-width="2"/></g>`;
      return crest(P, `${bg(C)}<rect y="330" width="500" height="170" fill="${B}"/><path d="M60,330 H440" stroke="${G}" stroke-width="8"/>`, B, G)
        + bell(250, 122, 1.1) + bell(172, 208, 0.9) + bell(250, 212, 0.9) + bell(328, 208, 0.9) + bell(126, 288, 0.75) + bell(208, 288, 0.75) + bell(292, 288, 0.75) + bell(374, 288, 0.75)
        + t('PADRES', 250, 392, 60, G, 306) + t('SAN DIEGO', 250, 430, 26, C, 224, { sans: 1 }); } };

  // ---------- 1907 ----------
  out['ger_royals_1907.png'] = { colors: ['#016960', '#FCB713'], about: 'Kansas City sits at the heart of the country and is called the City of Fountains, so the 1907 crest is a heart, with the fountain still playing out of the Royals\' crown.',
    svg: () => { const G = '#016960', D = '#01443E', Y = '#FCB713', P = 'M250,92 C226,36 60,26 56,172 C54,300 168,392 250,470 C332,392 446,300 444,172 C440,26 274,36 250,92 Z';
      return crest(P, `${bg(G)}<path d="M0,290 H500 V356 H0 Z" fill="${Y}"/><path d="M0,290 H500 M0,356 H500" stroke="${K}" stroke-width="5"/>${at(250, 196, 0.72, 250, 180, part('ger_royals_1900.png', '<path d="M250,200', '<text'))}`, D, Y)
        + t('ROYALS', 250, 340, 46, D, 214) + t('KANSAS', 250, 386, 22, W, 118, { sans: 1 }) + t('CITY', 250, 411, 20, W, 62, { sans: 1 }); } };

  // ---------- 1908 ----------
  out['houston_astros_1908.png'] = { colors: ['#002D62', '#EB6E1F'], about: 'The 1908 crest points upward like an arrowhead. A baseball planet hangs in a field of stars, and its orange ring swings out past the edge.',
    svg: () => { const N = '#002D62', O = '#EB6E1F', P = 'M250,22 C290,60 452,330 444,400 C440,462 60,462 56,400 C48,330 210,60 250,22 Z';
      const half = front => [[K, 26], [O, 16]].map(([c, w]) => `<path data-edge="" d="M60,240 A190,46 0 0 ${front ? 0 : 1} 440,240" fill="none" stroke="${c}" stroke-width="${w}" transform="rotate(-14 250 240)"/>`).join('');
      return crest(P, `${bg(N)}${[[250, 98, 18], [206, 160, 8], [300, 146, 9], [150, 322, 9], [352, 322, 11]].map(([x, y, r]) => star(x, y, r, '#F4C9A8')).join('')}<path d="M0,346 H500 V500 H0 Z" fill="${O}"/><path d="M0,346 H500" stroke="${W}" stroke-width="6"/>`, N, O)
        + half(false) + baseball(250, 238, 82, K) + half(true)
        + t('ASTROS', 250, 394, 50, W, 254, { line: N, w: 9 }) + t('HOUSTON', 250, 423, 21, N, 168, { sans: 1 }); } };

  // ---------- 1909 ----------
  out['raleigh_oaks_1909.png'] = { colors: ['#1F4D2B', '#C9A227'], about: 'Raleigh is the City of Oaks, so in 1909 the whole crest became an acorn: the city\'s name around the rim of the cap, an oak leaf and the club\'s name on the nut.',
    svg: () => { const G = '#1F4D2B', Y = '#C9A227', C = '#F3E7C4', P = 'M84,196 C84,346 180,410 250,476 C320,410 416,346 416,196 Z', cap = 'M50,206 C44,104 140,66 236,60 C234,46 226,36 214,28 L258,20 C268,34 270,48 268,60 C362,66 456,104 450,206 Q250,236 50,206 Z';
      let sc = ''; for (let r = 0; r < 4; r++) for (let c = 0; c < 13; c++) sc += `<path d="M${60 + c * 34 - (r % 2) * 17},${56 + r * 26} q17,26 34,0" fill="none" stroke="${Y}" stroke-width="4" opacity="0.7"/>`;
      return crest(P, bg(C), G, Y) + at(250, 318, 0.56, 250, 236, part('raleigh_oaks.png', '<g fill="#2F6B3C"', '<text'))
        + `<defs><clipPath id="cap"><path d="${cap}"/></clipPath></defs><path data-edge="" d="${cap}" fill="${G}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><g clip-path="url(#cap)">${sc}<path d="M40,156 Q250,194 460,156 V240 H40 Z" fill="${G}"/><path d="M40,156 Q250,194 460,156" fill="none" stroke="${Y}" stroke-width="6"/></g>`
        + arc('RALEIGH', 'M60,197 Q250,229 440,197', 33, Y, { sp: 12 }) + t('OAKS', 250, 348, 78, W, 250, { line: G, w: 18 }); } };

  // ---------- 1910 ----------
  out['cleveland_guardians_1910.png'] = { colors: ['#E31937', '#002B5C'], about: 'The 1910 crest steps up like a stone pylon, as the guardians carved on the city\'s bridge do. The harbor light stands in the middle and throws its beam both ways over Lake Erie.',
    svg: () => { const R = '#E31937', N = '#002B5C', C = '#F4F1EA', P = 'M196,34 H304 V70 H362 V106 H420 V330 Q420,400 250,470 Q80,400 80,330 V106 H138 V70 H196 Z';
      return crest(P, `${bg(N)}<path d="M250,128 L-20,50 V206 Z M250,128 L520,50 V206 Z" fill="#F6D365"/><rect y="256" width="500" height="60" fill="#4A90C8"/>${[274, 292].map(y => `<path d="M40,${y} q15,-10 30,0 ${'t30,0 '.repeat(14)}" fill="none" stroke="${W}" stroke-width="5"/>`).join('')}${at(250, 190, 1.08, 250, 186, part('cleveland_guardians_1897.png', '<path d="M232,290', '<path d="M150,290'))}<rect y="304" width="500" height="200" fill="${R}"/><path d="M0,304 H500" stroke="${C}" stroke-width="6"/>`, N, C)
        + t('CLEVELAND', 250, 350, 42, W, 290) + t('GUARDIANS', 250, 388, 25, C, 206, { sans: 1 }); } };
  out['miami_marlins_1910.png'] = { colors: ['#00A3E0', '#EF3340'], about: 'A seashell from Biscayne Bay gives the 1910 crest its outline, its ribs fanning out like a sunset, with the marlin leaping across.',
    svg: () => { const B = '#00A3E0', N = '#0A2A4A', n = 9, A = k => Math.PI * (1.04 + 0.92 * k / n), pt = (a, r) => [250 + r * Math.cos(a), 330 + r * Math.sin(a)].map(v => v.toFixed(1)).join(',');
      const R = k => 196 + 78 * Math.sin(Math.PI * k / n);
      let P = 'M176,462 L128,392 '; for (let k = 0; k <= n; k++) P += `${k ? 'A46,46 0 0 1 ' : 'L'}${pt(A(k), R(k))} `; P += 'L372,392 L324,462 Z';
      let rays = ''; for (let k = 0; k < n; k++) rays += `<path d="M250,400 L${pt(A(k), 420)} L${pt(A(k + 1), 420)} Z" fill="${['#FFD27A', '#FF9A5A', '#EF5B4C'][k % 3]}"/>`;
      return crest(P, `${bg('#EF5B4C')}${rays}<path d="M0,330 H500 V500 H0 Z" fill="${N}"/>`, N, B)
        + at(250, 206, 0.98, 270, 228, part('miami_marlins_1896.png', '<path d="M150,280', '<text')) + ribbon(322, 62, 64, 436, B, N) + t('MARLINS', 250, 370, 46, W, 272, { line: N, w: 8 }) + t('MIAMI', 250, 430, 34, W, 136, { sans: 1 }); } };

  // ---------- 1911 ----------
  out['indianapolis_racers_1911.png'] = { colors: ['#C8102E', '#111111'], about: 'The first 500-mile race was run at Indianapolis in 1911, and the club\'s crest that year was a racing car\'s radiator, cap and all, under a checkered flag, with a wire wheel in the grille.',
    svg: () => { const R = '#C8102E', S = '#D9DEE3', P = 'M216,66 V34 H284 V66 C352,68 420,84 420,150 V392 Q420,458 350,458 H150 Q80,458 80,392 V150 C80,84 148,68 216,66 Z';
      let ch = ''; for (let y = 0; y < 4; y++) for (let x = 0; x < 13; x++) if ((x + y) % 2) ch += `<rect x="${55 + x * 30}" y="${26 + y * 30}" width="30" height="30" fill="${K}"/>`;
      return crest(P, `${bg(W)}${ch}<rect y="146" width="500" height="360" fill="${K}"/>${Array.from({ length: 17 }, (_, i) => `<rect x="${79 + i * 21}" y="150" width="6" height="210" fill="#3A3F45"/>`).join('')}<rect y="352" width="500" height="150" fill="${R}"/><path d="M0,146 H500 M0,352 H500" stroke="${S}" stroke-width="7"/>`, K, S)
        + `<circle cx="250" cy="249" r="92" fill="${K}" stroke="${S}" stroke-width="6"/>${at(250, 249, 1, 250, 250, wheel(74, R, R))}`
        + t('RACERS', 250, 404, 52, W, 276, { it: 1, sans: 1 }) + t('INDIANAPOLIS', 250, 434, 22, W, 236, { sans: 1 }); } };
  out['pittsburgh_pirates_1911.png'] = { colors: ['#FDB827', '#000000'], about: 'The 1911 crest takes the castle top from Pittsburgh\'s coat of arms and its checkered band in black and gold. The ship\'s wheel and the meeting of the three rivers stay at the center.',
    svg: () => { const Y = '#FDB827', P = 'M80,40 H144 V78 H186 V40 H229 V78 H271 V40 H314 V78 H356 V40 H420 V270 C420,372 340,430 250,470 C160,430 80,372 80,270 Z';
      let ch = ''; for (let r = 0; r < 2; r++) for (let c = 0; c < 18; c++) if ((c + r) % 2) ch += `<rect x="${70 + c * 20}" y="${136 + r * 18}" width="20" height="18" fill="${K}"/>`;
      return crest(P, `${bg(K)}<rect y="136" width="500" height="36" fill="${Y}"/>${ch}`, K, Y) + t('PITTSBURGH', 250, 124, 32, Y, 290) + at(250, 268, 0.62, 250, 220, part('pittsburgh_pirates_1900.png', '<path d="M320', '<text')) + `<path data-edge="" d="M62,344 H438 V402 H62 Z" fill="${Y}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>` + t('PIRATES', 250, 392, 50, K, 312); } };

  // ---------- 1912 ----------
  out['charlotte_knights_1912.png'] = { colors: ['#00AFDB', '#14213D'], about: 'In 1912 Queen Charlotte\'s crown became the top of the shield itself. The chess knight of the first logo came back, in white, across the club\'s two blues.',
    svg: () => { const B = '#00AFDB', N = '#14213D', G = '#E3B23C', P = 'M78,78 Q126,132 164,120 Q214,100 250,36 Q286,100 336,120 Q374,132 422,78 V262 C422,366 346,430 250,470 C154,430 78,366 78,262 Z';
      return crest(P, `<rect width="250" height="500" fill="${B}"/><rect x="250" width="250" height="500" fill="${N}"/>`, N, G) + [[78, 72], [250, 34], [422, 72]].map(([x, y]) => `<circle data-edge="" cx="${x}" cy="${y}" r="13" fill="${G}" stroke="${N}" stroke-width="6"/>`).join('')
        + at(252, 244, 0.86, 254, 252, `<path d="M186,384 C186,334 214,306 226,282 C200,284 168,290 150,268 C138,252 146,232 164,226 L222,192 C232,160 250,140 278,132 L276,110 L300,128 C340,140 362,200 360,260 C358,320 340,356 320,384 Z" fill="${W}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/><path d="M292,142 C326,162 342,208 340,256 C338,310 324,346 304,378" fill="none" stroke="${B}" stroke-width="15" stroke-linecap="round"/><circle cx="246" cy="184" r="9" fill="${K}"/>`)
        + ribbon(330, 62, 44, 456, G, N) + t('KNIGHTS', 250, 378, 46, N, 300) + t('CHARLOTTE', 250, 421, 21, W, 156, { sans: 1, line: N, w: 5 }); } };
  out['milwaukee_brewers_1912.png'] = { colors: ['#0A2351', '#B6922E'], about: 'By 1912 the barrel was no longer on the crest: it was the crest. The names run around its hoops, and the hops and barley of the first logo sit on its side.',
    svg: () => { const N = '#0A2351', G = '#B6922E', L = '#E3C878', P = 'M122,56 Q250,28 378,56 Q446,250 378,444 Q250,472 122,444 Q54,250 122,56 Z', hoop = (y0, y1, b) => `<path d="M40,${y0} Q250,${y0 + b} 460,${y0} V${y1} Q250,${y1 + b} 40,${y1} Z" fill="${N}" stroke="${G}" stroke-width="7"/>`;
      return crest(P, `${bg('#8A5A34')}${[-3, -2, -1, 0, 1, 2, 3].map(i => `<path d="M${250 + i * 38},30 Q${250 + i * 54},250 ${250 + i * 38},470" fill="none" stroke="#5E3A1E" stroke-width="5"/>`).join('')}${hoop(98, 162, -32)}${hoop(344, 412, 32)}`, K, G, 14)
        + `<ellipse cx="250" cy="250" rx="112" ry="94" fill="${N}" stroke="${G}" stroke-width="8"/>` + at(250, 250, 0.84, 250, 203, hops()) + arc('MILWAUKEE', 'M70,150 Q250,118 430,150', 32, L, { sp: 1, id: 'm1' }) + arc('BREWERS', 'M70,398 Q250,430 430,398', 40, W, { sp: 3, id: 'm2' }); } };
  out['santo_domingo_tigres_1912.png'] = { colors: ['#111111', '#FFC001'], about: 'Santo Domingo\'s 1912 crest is an old Spanish shield, quartered by a white cross as the Dominican flag is, with the tiger in front.',
    svg: () => { const Y = '#FFC001', R = '#CE1126', B = '#1D3C8F', P = 'M72,44 H428 V286 Q428,458 250,462 Q72,458 72,286 Z';
      return crest(P, `${bg(W)}<rect width="222" height="224" fill="${B}"/><rect x="278" width="222" height="224" fill="${R}"/><rect y="272" width="222" height="230" fill="${R}"/><rect x="278" y="272" width="222" height="230" fill="${B}"/><rect width="500" height="98" fill="${K}"/><path d="M0,98 H500" stroke="${Y}" stroke-width="6"/>`, K, Y)
        + t('SANTO DOMINGO', 250, 85, 30, Y, 306) + at(250, 226, 0.86, 250, 200, part('santo_domingo_tigres.png', '<path d="M150,120', '<polygon points="64')) + `<path data-edge="" d="M50,346 Q250,378 450,346 V408 Q250,440 50,408 Z" fill="${Y}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>` + arc('TIGRES', 'M60,394 Q250,426 440,394', 48, K, { sp: 10 }); } };

  // ---------- 1913 ----------
  out['toronto_blue_jays_1913.png'] = { colors: ['#134A8E', '#D50032'], about: 'The 1913 crest opens at the top like two raised wings. The blue jay keeps his maple branch, under a red chief with the city\'s name.',
    svg: () => { const B = '#134A8E', R = '#D50032', P = 'M54,66 Q150,28 250,84 Q350,28 446,66 V262 Q440,404 250,470 Q60,404 54,262 Z';
      return crest(P, `${bg('#F4F7FB')}<path d="M0,0 H500 V136 Q250,170 0,136 Z" fill="${R}"/><path d="M0,136 Q250,170 500,136" fill="none" stroke="${B}" stroke-width="8"/><path d="M0,326 Q250,360 500,326 V500 H0 Z" fill="${B}"/>`, B, W)
        + arc('TORONTO', 'M66,118 Q250,158 434,118', 38, W, { sp: 8, id: 't1' }) + at(250, 246, 0.8, 258, 206, part('toronto_blue_jays.png', '<path d="M70,290', '<text')) + arc('BLUE JAYS', 'M70,379 Q250,415 430,379', 35, W, { sp: 2, id: 't2' }); } };

  // ---------- 1914 ----------
  out['washington_nationals_1914.png'] = { colors: ['#AB0003', '#11225B'], about: 'The 1914 crest is a federal shield, scalloped along the top. Behind the Washington Monument are stars and two red bars, from the coat of arms of George Washington\'s family.',
    svg: () => { const R = '#AB0003', N = '#11225B', C = '#F4F1EA', P = 'M66,46 Q110,74 158,50 Q206,74 250,44 Q294,74 342,50 Q390,74 434,46 Q410,110 426,168 C454,306 374,420 250,472 C126,420 46,306 74,168 Q90,110 66,46 Z';
      return crest(P, `${bg(C)}<rect y="212" width="500" height="34" fill="${R}"/><rect y="276" width="500" height="34" fill="${R}"/>${[140, 360].map(x => star(x, 172, 27, R)).join('')}<rect width="500" height="126" fill="${N}"/>`, N, C)
        + t('WASHINGTON', 250, 113, 37, W, 290) + `<path d="M250,132 L270,164 L280,346 H220 L230,164 Z" fill="${W}" stroke="${N}" stroke-width="8" stroke-linejoin="round"/><path d="M228,206 H272" stroke="#C9C2B0" stroke-width="5"/>` + `<path data-edge="" d="M50,338 H450 V400 H50 Z" fill="${N}" stroke="${C}" stroke-width="6"/>` + t('NATIONALS', 250, 385, 45, W, 344); } };
  out['san_antonio_missions_1914.png'] = { colors: ['#002E5F', '#D5B079'], about: 'The Rose Window of Mission San José fills the 1914 crest, set in a quatrefoil, the four-lobed frame of Spanish colonial stonework.',
    svg: () => { const N = '#002E5F', T = '#D5B079', P = 'M156,156 A98,98 0 1 1 344,156 A98,98 0 1 1 344,344 A98,98 0 1 1 156,344 A98,98 0 1 1 156,156 Z';
      return crest(P, bg(N), K, T) + at(250, 222, 0.98, 250, 210, part('san_antonio_missions_1888.png', '<circle cx="250" cy="210" r="96"', '<text')) + t('1871', 250, 106, 30, T, 84) + ribbon(318, 62, 22, 478, T, K) + t('MISSIONS', 250, 365, 46, N, 340) + t('SAN', 250, 409, 25, T, 62) + t('ANTONIO', 250, 434, 25, T, 124); } };
  out['brooklyn_bridegrooms_1914.png'] = { colors: ['#14295C', '#C8102E'], about: 'Brooklyn took a new name in 1914, the Robins, and a new crest to go with it: a robin perched on a baseball under a pointed Gothic arch of the Brooklyn Bridge, with the cables fanning out behind.',
    svg: () => { const N = '#14295C', R = '#C8102E', S = '#C9BFA8', P = 'M78,464 V236 C78,130 160,78 250,26 C340,78 422,130 422,236 V464 Z';
      return crest(P, `${bg('#BFD9EE')}${Array.from({ length: 13 }, (_, i) => `<path d="M250,50 L${-50 + i * 50},380" stroke="#7C92AB" stroke-width="4"/>`).join('')}`, N, S, 26)
        + baseball(250, 318, 62, N) + `<path d="M91,354 H409 V451 H91 Z" fill="${N}"/><path d="M91,354 H409" stroke="${S}" stroke-width="8"/>`
        + `<path d="M318,236 L404,274 L390,292 L312,266 Z" fill="#5A4636" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M158,176 C166,132 214,122 246,144 C296,158 330,196 336,240 C330,276 286,288 246,282 C196,276 160,236 158,176 Z" fill="#6B5442" stroke="${K}" stroke-width="6"/><path d="M162,188 C190,182 216,196 232,222 C246,246 262,268 270,281 C216,288 168,246 162,188 Z" fill="${R}" stroke="${K}" stroke-width="4"/><path d="M246,188 C286,186 318,210 330,242 C296,252 258,234 246,188 Z" fill="#4A3A2E" stroke="${K}" stroke-width="4"/><path d="M162,160 L122,168 L160,180 Z" fill="#F2B233" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><circle cx="188" cy="158" r="10" fill="${W}"/><circle cx="186" cy="158" r="6" fill="${K}"/>`
        + t('BROOKLYN', 250, 402, 40, W, 282) + t('ROBINS', 250, 440, 31, S, 176, { sans: 1 }); } };

  // ---------- 1915 ----------
  out['detroit_tigers_1915.png'] = { colors: ['#0C2C56', '#FF6600'], about: 'Detroit was already the Motor City by 1915, and that year the Tigers took a maker\'s badge of their own: a chrome-edged radiator shield, the tiger\'s head in front of the grille.',
    svg: () => { const N = '#0C2C56', O = '#FF6600', CD = '#8C96A0', P = 'M250,40 C330,40 396,54 440,78 C444,250 386,380 250,468 C114,380 56,250 60,78 C104,54 170,40 250,40 Z';
      return `<defs><clipPath id="dt"><path d="${P}"/></clipPath></defs><path d="${P}" fill="#D9DEE3" stroke="${CD}" stroke-width="8"/>${at(250, 246, 0.9, 250, 246, `<path d="${P}" fill="${N}" stroke="${CD}" stroke-width="4"/><g clip-path="url(#dt)">${Array.from({ length: 15 }, (_, i) => `<rect x="${70 + i * 25}" y="152" width="9" height="330" fill="#1E477D"/>`).join('')}</g>`)}`
        + arc('DETROIT', 'M92,130 Q250,90 408,130', 44, W, { sans: 1, sp: 10 }) + at(250, 246, 1.12, 250, 222, part('detroit_tigers.png', '<path d="M186,166', '<rect x="96"')) + `<path d="M116,352 H384 L356,408 H144 Z" fill="${O}" stroke="${W}" stroke-width="5" stroke-linejoin="round"/>` + t('TIGERS', 250, 396, 44, W, 186, { sans: 1, it: 1, line: N, w: 7 }); } };

  // ---------- new alternate marks, 1905 to 1914: one symbol, no lettering, for a cap or a sleeve ----------
  out['ger_royals_alt_1905.png'] = { colors: ['#016960', '#FCB713'], about: 'A cap insignia: the Royals\' crown with the fountain playing out of it, on its own.', svg: () => part('ger_royals_1900.png', '<path d="M250,200', '<text') };
  out['raleigh_oaks_alt_1906.png'] = { colors: ['#1F4D2B', '#C9A227'], about: 'A sleeve patch with a pair of acorns, three years before the acorn became the crest.',
    svg: () => { const a = x => `<g transform="translate(${x} 250) rotate(${x < 250 ? 14 : -14})"><path d="M-70,-20 C-70,70 -30,110 0,140 C30,110 70,70 70,-20 Z" fill="#C9A227" stroke="${K}" stroke-width="8"/><path d="M-84,-14 C-88,-76 -40,-96 -6,-98 L-12,-130 H12 L6,-98 C40,-96 88,-76 84,-14 Q0,10 -84,-14 Z" fill="#1F4D2B" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M-60,-50 q20,22 40,0 t40,0 t40,0" fill="none" stroke="#5E9A6A" stroke-width="6"/></g>`; return a(160) + a(340); } };
  out['miami_marlins_alt_1906.png'] = { colors: ['#00A3E0', '#EF3340'], about: 'A cap insignia: the marlin alone in front of the red sun.', svg: () => `<circle cx="270" cy="222" r="132" fill="#EF3340" stroke="${K}" stroke-width="6"/>${part('miami_marlins_1896.png', '<path d="M150,280', '<text')}` };
  out['indianapolis_racers_alt_1909.png'] = { colors: ['#C8102E', '#111111'], about: 'The Indianapolis Motor Speedway opened in 1909, and the club marked it with a winged wheel on the sleeve.',
    svg: () => { const w = `<g>${[0, 1, 2].map(i => `<path d="M190,${206 + i * 34} L${24 + i * 34},${188 + i * 38} L${48 + i * 34},${216 + i * 38} L190,${234 + i * 34} Z" fill="${W}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`).join('')}</g>`; return `${w}<g transform="translate(500 0) scale(-1 1)">${w}</g><circle cx="250" cy="250" r="104" fill="${K}"/>${wheel(82, W, '#C8102E')}`; } };
  out['milwaukee_brewers_alt_1914.png'] = { colors: ['#0A2351', '#B6922E'], about: 'A cap insignia: the hop cone between two ears of barley.', svg: () => hops() };
  return out;
};
