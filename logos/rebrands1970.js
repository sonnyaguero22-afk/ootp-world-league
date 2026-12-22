// The 1970 logos: two new clubs (Knoxville, Dhaka) and the redesigns due that year (Richmond, Johannesburg, Nagoya,
// Surabaya). Same rules as logos/sixties.js: a different archetype each, built on the city's own craft and history, no
// pinned baseball, no shared banner. `data-edge` marks the outline.
module.exports = () => {
  const K = '#111', W = '#fff', out = {};
  const SERIF_F = 'DejaVu Serif, Georgia, serif', SANS_F = 'DejaVu Sans, Arial, sans-serif';
  const CJK = 'WenQuanYi Zen Hei, Yu Gothic, Microsoft YaHei, sans-serif', BENGALI = 'Nirmala UI, Vrinda, FreeSans, sans-serif';
  const tx = (s, x, y, size, fill, o = {}) => `<text x="${x}" y="${y}" font-family="${o.font || SERIF_F}" font-weight="bold"${o.italic ? ' font-style="italic"' : ''} font-size="${size}" fill="${fill}" text-anchor="middle"${o.ls ? ` letter-spacing="${o.ls}"` : ''}${o.len ? ` textLength="${o.len}" lengthAdjust="spacingAndGlyphs"` : ''}${o.line ? ` stroke="${o.line}" stroke-width="${o.w || 8}" paint-order="stroke" stroke-linejoin="round"` : ''}>${s}</text>`;
  const flip = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const box = (x0, y0, x1, y1) => `<path data-edge="" d="M${x0},${y0} H${x1} V${y1} H${x0} Z" fill="none" stroke="none"/>`;
  const p = (d, fill, w = 5, stroke = K) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const n1 = v => v.toFixed(1);

  // ---------- Knoxville: a black bear on the Smokies at sunrise ----------
  out['knoxville_smokies.png'] = { colors: ['#2F5D7C', '#E58A2B'], about: 'The Cherokee called the mountains above Knoxville Shaconage, the place of the blue smoke, for the haze that hangs between their ridges, and black bears roam the national park there. The club\'s first mark, for 1970, walks one along the crest at sunrise, with the ridges going back in blues below it. The name is in the fat, round lettering of the day, and the city stands on a block of the pink Tennessee marble that made Knoxville the Marble City.',
    svg: () => { const O = '#E58A2B', Cr = '#FFF3DC', N = '#122B3C', Pk = '#DDA79C';
      const RIDGE = 'M40,300 V262 C66,250 84,222 112,206 C140,192 156,164 186,154 C214,144 236,150 262,150 C292,150 318,146 344,162 C372,180 386,206 416,218 C440,228 460,246 460,262 V400 H40 Z';
      const layer = (d, f) => `<path d="${d} V420 H30 Z" fill="${f}"/>`;
      const smoke = (d, w) => `<path d="${d}" fill="none" stroke="${W}" stroke-width="${w}" stroke-linecap="round" opacity=".62"/>`;
      const land = `<rect width="500" height="500" fill="#A9C6D8"/>`
        + layer('M30,250 C80,214 120,236 160,200 C200,170 230,206 270,186 C320,164 350,206 390,214 C430,224 450,250 470,246', '#7FA8C2') + smoke('M96,232 C140,220 170,240 220,218 M300,206 C330,200 350,222 392,226', 8)
        + layer('M30,276 C80,262 110,226 150,238 C200,254 220,216 262,222 C310,230 340,250 380,240 C420,232 450,262 470,268', '#55829F') + smoke('M60,268 C100,256 130,262 160,256 M250,244 C290,248 310,262 350,258', 9)
        + layer('M30,290 C90,272 130,262 190,272 C250,282 300,254 350,268 C400,280 440,276 470,284', '#2F5D7C')
        + layer('M30,330 C70,300 110,312 150,296 C220,280 260,310 320,292 C380,280 430,306 470,300', '#1F4460');
      const fir = (x, y, h) => `<path d="M${x},${y - h} L${x + h * 0.2},${y - h * 0.62} H${x + h * 0.1} L${x + h * 0.28},${y - h * 0.3} H${x + h * 0.14} L${x + h * 0.36},${y} H${x - h * 0.36} L${x - h * 0.14},${y - h * 0.3} H${x - h * 0.28} L${x - h * 0.1},${y - h * 0.62} H${x - h * 0.2} Z" fill="#173449"/>`;
      const firs = [[62, 306, 34], [84, 300, 44], [108, 302, 32], [408, 292, 34], [428, 292, 48], [448, 298, 36], [386, 290, 24], [130, 296, 22]].map(a => fir(...a)).join('');
      const SUN = 'M250,34 A124,124 0 0 1 374,158 A124,124 0 0 1 126,158 A124,124 0 0 1 250,34 Z';
      const sun = `<path d="${SUN}" fill="#F7C35F"/>` + clip('kxsun', SUN, `<rect y="70" width="500" height="26" fill="#F2A541"/><rect y="96" width="500" height="26" fill="${O}"/><rect y="122" width="500" height="180" fill="#CF5F22"/>`);
      const bear = `<g transform="translate(166 58) scale(1.08)">
        ${p('M44,60 L58,84 L68,86 V92 H46 L32,66 Z M94,58 L88,82 L96,86 V92 H76 L78,60 Z', '#2A2320', 3)}
        ${p('M8,92 L12,60 C0,44 6,20 32,15 C50,11 64,18 78,11 C90,5 100,8 107,12 C107,1 119,0 121,10 C130,13 137,20 141,27 C152,29 158,34 156,41 C152,48 139,48 131,51 C126,58 118,62 114,64 L118,84 L127,87 V92 H104 L96,66 C82,71 62,71 50,66 L34,72 L28,84 L36,87 V92 Z', '#191412', 3)}
        <path d="M139,29 C150,30 156,34 154,40 C150,46 139,46 132,48 C132,40 134,34 139,29 Z" fill="#B98552"/><path d="M150,31 C157,32 159,36 155,39 C151,38 149,35 150,31 Z" fill="${K}"/>
        <circle cx="130" cy="25" r="2.6" fill="${Cr}"/><path d="M20,28 C34,20 50,24 62,22 M84,20 C92,14 98,16 104,20 M110,8 C113,5 116,6 117,11" fill="none" stroke="#6B5448" stroke-width="3" stroke-linecap="round"/></g>`;
      const letters = 'M128,270 C118,250 84,250 82,274 C80,300 130,298 128,326 C126,352 88,352 78,334 M160,348 V298 M160,320 C160,292 192,292 192,320 V348 M192,320 C192,292 224,292 224,320 V348 M258,322 C258,290 302,290 302,322 C302,354 258,354 258,322 Z M336,252 V348 M368,298 L338,324 M348,316 L370,348 M402,300 V348 M402,266 V267 M434,322 H474 C474,288 434,288 434,322 C434,354 466,356 474,340 M532,306 C524,290 502,292 502,306 C502,324 536,316 536,334 C534,354 506,352 500,340';
      const ls = (c, w, dx = 0, dy = 0) => `<path transform="translate(${dx} ${dy})" d="${letters}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
      const word = `<g transform="translate(250 336) scale(.8) translate(-307 -302)">${ls(K, 36, 5, 6)}${ls(K, 36)}${ls(O, 19, 5, 6)}${ls(Cr, 19)}</g>`;
      const base = p('M28,396 H472 V458 H28 Z', Pk, 12) + clip('kxm', 'M34,402 H466 V452 H34 Z', `<path d="M20,420 C80,400 110,440 170,416 C230,396 260,450 330,424 C390,404 420,436 480,414 M60,460 C100,430 140,450 180,440 M300,460 C340,436 400,456 470,436" fill="none" stroke="#C48F86" stroke-width="3"/><path d="M34,404 H466" stroke="#F3CFC6" stroke-width="5"/>`);
      return box(28, 34, 472, 458) + `<path d="${SUN}" fill="${K}" stroke="${K}" stroke-width="12"/><path d="${RIDGE}" fill="${K}" stroke="${K}" stroke-width="12" stroke-linejoin="round"/>`
        + sun + p(RIDGE, K, 8) + clip('kxr', RIDGE, land + firs) + bear + base + tx('KNOXVILLE', 250, 440, 36, N, { len: 330, line: '#F3CFC6', w: 3 }) + word;
    } };

  // ---------- Dhaka: the back of a painted cycle rickshaw ----------
  out['dhaka_rickshaws.png'] = { colors: ['#D81B60', '#FFC72C'], about: 'Cycle rickshaws reached Dhaka in the late 1930s, and by the 1950s their owners were hiring painters to cover the tin backboards with film stars, birds and flowers, until the streets became the city\'s own picture gallery. The club\'s first mark is the back of one: a folding hood sewn with appliqué, a pair of peacocks at a lotus on the backboard, and the city in Bengali (ঢাকা) on the hood, in the script students had died for here in the Language Movement of 1952. In 1970 the city was the capital of East Pakistan and English maps spelled it Dacca. That November a cyclone killed several hundred thousand people in the delta to the south, and by the end of 1971 Bangladesh had won its independence in a war. The number plate gives the year in Bengali numerals.',
    svg: () => { const P = '#D81B60', Y = '#FFC72C', B = '#1565A8', T = '#19A7A0', L = '#F48FB1', Cr = '#FFF6E0', Dk = '#8E0F41';
      const HOOD = 'M84,250 V176 C84,84 158,32 250,32 C342,32 416,84 416,176 V250 Z';
      const arc = r => { const y = n1(176 - 144 * r / 166), m = n1(176 - 92 * r / 166), q = 92 * r / 166; return `M${250 - r},250 V176 C${250 - r},${m} ${n1(250 - q)},${y} 250,${y} C${n1(250 + q)},${y} ${250 + r},${m} ${250 + r},176 V250 Z`; };
      const petal = (cx, cy, r, c, c2, n = 8) => range(n, i => `<ellipse cx="${cx}" cy="${n1(cy - r * 0.62)}" rx="${n1(r * 0.27)}" ry="${n1(r * 0.42)}" fill="${c}" stroke="${K}" stroke-width="1.5" transform="rotate(${i * 360 / n} ${cx} ${cy})"/>`) + `<circle cx="${cx}" cy="${cy}" r="${n1(r * 0.3)}" fill="${c2}" stroke="${K}" stroke-width="1.5"/>`;
      const flowers = range(11, i => { const a = Math.PI * (1 - i / 10); return petal(+n1(250 + 145 * Math.cos(a)), +n1(178 - 125 * Math.sin(a)), 15, i % 2 ? Y : W, i % 2 ? P : Y); });
      const hood = p(HOOD, B, 12) + `<path d="${arc(158)}" fill="none" stroke="${Y}" stroke-width="5" stroke-dasharray="9 5"/>`
        + flowers + petal(105, 214, 15, Y, P) + petal(395, 214, 15, Y, P)
        + p(arc(124), P, 6) + `<path d="${arc(114)}" fill="none" stroke="${Y}" stroke-width="4"/>` + petal(250, 98, 21, L, Y, 10)
        + flip(p('M176,130 C186,112 204,104 218,108 C212,124 196,136 176,130 Z', T, 3));
      const wheel = x => `<ellipse cx="${x}" cy="374" rx="17" ry="92" fill="${K}"/><ellipse cx="${x}" cy="374" rx="8" ry="78" fill="#C9CED3"/><path d="M${x},300 V448" stroke="${K}" stroke-width="3"/><rect x="${x - 20}" y="360" width="40" height="28" rx="6" fill="${Y}" stroke="${K}" stroke-width="5"/>`;
      const eyes = [[96, 294], [94, 315], [98, 337], [109, 277], [127, 270]];
      const pea = `<g stroke-linejoin="round" stroke-linecap="round">` + eyes.map(([x, y]) => `<path d="M172,342 Q${(172 + x) / 2 - 4},${(342 + y) / 2 - 14} ${x + 4},${y}" stroke="#0E6B3B" stroke-width="12" fill="none"/>`).join('')
        + eyes.map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="10" ry="8.5" fill="${Y}" stroke="${K}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="5" fill="${B}"/><circle cx="${x}" cy="${y}" r="2" fill="${K}"/>`).join('')
        + `<path d="M150,346 C154,326 172,326 178,308 C182,292 180,280 190,274 C200,270 208,276 206,284 C200,288 198,294 200,306 C204,332 194,352 172,354 C162,354 154,352 150,346 Z" fill="${B}" stroke="${K}" stroke-width="3.5"/><path d="M205,278 L217,284 L205,287 Z" fill="${Y}" stroke="${K}" stroke-width="2"/><circle cx="197" cy="280" r="3" fill="${W}"/><circle cx="198" cy="280" r="1.5" fill="${K}"/>
        <path d="M190,274 L186,266 M193,273 L193,264 M196,273 L200,266" stroke="${K}" stroke-width="2.5"/><path d="M160,340 C170,330 184,332 190,338 M164,347 C172,340 180,341 186,345" stroke="${T}" stroke-width="3" fill="none"/></g>`;
      const lotus = p('M250,346 C214,346 208,322 212,314 C226,316 238,326 250,346 Z M250,346 C286,346 292,322 288,314 C274,316 262,326 250,346 Z', L, 3) + p('M250,348 C226,334 224,308 230,298 C242,306 250,324 250,348 Z M250,348 C274,334 276,308 270,298 C258,306 250,324 250,348 Z', '#F06292', 3) + p('M250,348 C236,328 238,302 250,288 C262,302 264,328 250,348 Z', Cr, 3);
      const board = p('M70,250 H430 V416 H70 Z', Y, 12) + `<rect x="80" y="260" width="340" height="102" fill="#8ED6E8" stroke="${K}" stroke-width="4"/><circle cx="250" cy="300" r="34" fill="${Y}"/><circle cx="250" cy="300" r="26" fill="#FF8A3D"/><path d="M82,346 Q104,338 126,346 T170,346 T214,346 T258,346 T302,346 T346,346 T390,346 T418,344 V360 H82 Z" fill="${T}"/>` + flip(pea) + lotus
        + `<rect x="80" y="368" width="340" height="40" fill="${P}" stroke="${K}" stroke-width="4"/>` + tx('RICKSHAWS', 250, 400, 34, Cr, { len: 300, line: Dk, w: 6 });
      const tassel = range(11, i => { const x = 100 + i * 30; return `<path d="M${x - 9},424 H${x + 9} L${x + 6},444 L${x},452 L${x - 6},444 Z" fill="${[P, B, T][i % 3]}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`; });
      return box(38, 32, 462, 478) + wheel(56) + wheel(444) + `<path d="M56,374 H444" stroke="${K}" stroke-width="12"/>` + hood + tx('ঢাকা', 250, 184, 62, Y, { font: BENGALI, line: K, w: 8 }) + tx('DHAKA', 252, 234, 27, Cr, { ls: 6, line: Dk, w: 5 })
        + board + tassel + `<path d="M78,420 H422" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M80,419 H420" stroke="#C9CED3" stroke-width="4" stroke-linecap="round"/>`
        + `<rect x="200" y="430" width="100" height="44" rx="5" fill="${Cr}" stroke="${K}" stroke-width="7"/>` + tx('১৯৭০', 250, 463, 30, K, { font: BENGALI });
    } };

  // ---------- Richmond: an R built from Main Street Station ----------
  out['richmond_flying_squirrels_1970.png'] = { colors: ['#D31245', '#BABCBE'], about: 'Main Street Station has stood over Shockoe Bottom since 1901, a French Renaissance pile with a steep red roof and a clock tower, and trains reach it on trestles above the James. In the 1970 mark the tower is the upright of a big R, the moon shines through the bowl, and the club\'s flying squirrel, a night animal, glides across it. The trestle underneath carries the name. That January the city annexed 23 square miles of Chesterfield County, which the courts later found had been done to weaken the Black vote.',
    svg: () => { const R = '#D31245', Dr = '#97092F', S = '#BABCBE', N = '#14213D', Cr = '#FFF4D9';
      const LET = 'M96,150 H292 C376,150 424,190 424,254 C424,306 392,338 346,352 L438,424 H312 L236,356 H200 V424 H96 Z';
      const brick = range(17, r => range(6, c => `<rect x="${(r % 2 ? 0 : 10) + 86 + c * 20}" y="${152 + r * 16}" width="20" height="16" fill="none" stroke="${Dr}" stroke-width="1.6"/>`));
      const tower = clip('rvt', 'M96,150 H200 V424 H96 Z', `<rect x="90" y="150" width="120" height="280" fill="${R}"/>${brick}`)
        + p('M148,42 V22', 'none', 7) + p('M148,18 L172,26 L148,34 Z', R, 4) + p('M78,152 L130,42 H166 L218,152 Z', Dr, 9) + `<path d="M98,130 H198 M106,112 H190 M115,94 H181 M123,76 H173 M131,59 H165" stroke="${R}" stroke-width="5"/>`
        + `<path d="M86,152 H210" stroke="${S}" stroke-width="12"/><path d="M80,144 H216 M80,160 H216" stroke="${K}" stroke-width="4"/>`
        + `<circle cx="148" cy="196" r="28" fill="${Cr}" stroke="${N}" stroke-width="7"/>` + range(12, i => `<path d="M148,174 V${i % 3 ? 178 : 182}" stroke="${N}" stroke-width="3" transform="rotate(${i * 30} 148 196)"/>`) + `<path d="M148,196 V181 M148,196 L160,203" stroke="${R}" stroke-width="4.5" stroke-linecap="round"/>`;
      const sign = `<rect x="126" y="232" width="44" height="178" rx="6" fill="${N}" stroke="${S}" stroke-width="4"/>` + [...'RICHMOND'].map((c, i) => tx(c, 148, n1(253 + i * 21.2), 20, Cr, { font: SANS_F })).join('');
      const bowl = clip('rvb', LET, `<path d="M200,150 H440 V430 H200 Z" fill="${R}"/><path d="M204,164 H292 C366,164 408,196 408,254 C408,304 376,328 330,340 H204 M330,342 L444,431" fill="none" stroke="${S}" stroke-width="6"/><path d="M200,150 V430" stroke="${K}" stroke-width="8"/>`);
      const moon = `<path d="M222,188 H288 C340,188 378,206 378,252 C378,298 340,318 288,318 H222 Z" fill="${N}" stroke="${K}" stroke-width="7"/><circle cx="300" cy="253" r="56" fill="${Cr}"/><circle cx="282" cy="216" r="7" fill="#EBDDB8"/><circle cx="318" cy="294" r="7" fill="#EBDDB8"/>` + [[236, 206], [234, 302], [364, 226], [362, 284]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="${W}"/>`).join('');
      const fur = '#A8794F', lt = '#F0DDBD', dk = '#5C3B22';
      const sq = `<g transform="translate(316 256) rotate(14) scale(.88)">
        ${p('M-54,2 C-72,-12 -92,-16 -112,-8 C-120,-2 -118,8 -110,12 C-92,18 -72,16 -54,8 Z', dk, 6)}<path d="M-104,2 C-90,-2 -76,0 -60,4 M-96,-7 L-88,0 M-96,12 L-88,4 M-80,-8 L-74,0 M-80,13 L-74,5" stroke="${fur}" stroke-width="4" stroke-linecap="round" fill="none"/>
        ${p('M58,-8 C54,-30 62,-44 74,-54 C68,-64 56,-60 50,-50 C16,-34 -30,-36 -60,-52 C-72,-58 -78,-48 -70,-40 C-58,-28 -56,-14 -56,4 C-56,20 -62,34 -74,44 C-78,54 -66,60 -58,52 C-28,38 14,38 44,52 C52,62 64,62 68,52 C58,44 54,30 58,12 Z', fur, 6)}
        <path d="M46,-42 C14,-28 -28,-28 -58,-42 C-48,-26 -46,-12 -46,4 C-46,20 -50,32 -60,44 C-28,30 12,30 42,44 C34,20 34,-20 46,-42 Z" fill="${lt}"/>
        <path d="M50,-14 C20,-24 -30,-20 -54,2 C-30,24 20,26 50,14 Z" fill="${fur}"/><path d="M44,0 C10,-8 -20,-6 -48,3" stroke="${dk}" stroke-width="5" stroke-linecap="round" fill="none"/>
        ${p('M58,-20 C52,-34 60,-42 68,-34 L74,-24 Z M56,18 C48,30 56,40 66,32 L72,22 Z', fur, 5)}
        ${p('M50,0 C48,-20 66,-28 82,-22 C98,-16 110,-6 110,2 C110,10 96,18 82,22 C66,28 48,20 50,0 Z', fur, 6)}
        <path d="M84,8 C96,4 108,0 108,3 C107,9 94,17 82,20 C74,20 74,12 84,8 Z" fill="${lt}"/><circle cx="82" cy="-7" r="9" fill="${K}"/><circle cx="85" cy="-10" r="3" fill="${W}"/><circle cx="109" cy="1" r="4.5" fill="${K}"/><path d="M98,8 L112,18 M94,11 L104,24" stroke="${K}" stroke-width="2" stroke-linecap="round"/></g>`;
      const trestle = p('M44,414 H456 V462 H44 Z', N, 11) + `<path d="M51,421 H449 M51,455 H449" stroke="${S}" stroke-width="4"/>`
        + range(6, i => { const x = 62 + i * 75; return `<path d="M${x - 10},466 L${x - 14},490 M${x + 10},466 L${x + 14},490 M${x - 11},482 L${x + 12},468" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`; });
      return box(44, 20, 456, 490) + `<path d="${LET}" fill="${K}" stroke="${K}" stroke-width="16" stroke-linejoin="round"/>` + bowl + moon + tower + sign + trestle + tx('FLYING SQUIRRELS', 250, 448, 29, Cr, { font: SANS_F, len: 372 }) + sq;
    } };

  // ---------- Johannesburg: gumboots on a gold bar ----------
  out['johannesburg_goldminers_1970.png'] = { colors: ['#FFD700', '#9B0101'], about: 'The gumboot dance comes from Johannesburg\'s gold mines, where men from all over southern Africa worked flooded tunnels in rubber boots and learned to speak to each other by slapping and stamping them. The 1970 mark stamps a pair on a gold bar struck with the club\'s name like a refiner\'s. The rattles at the ankles are the dancers\' own, and the painted shafts keep the Ndebele house painting of the older crests. South Africa mined about 1,000 tonnes of gold in 1970, a record no country has matched, dug by Black miners whom apartheid paid a small fraction of a white miner\'s wage and housed in compounds away from their families.',
    svg: () => { const G = '#FFD700', Gd = '#C99700', R = '#9B0101', Bl = '#1F4E9E', Gn = '#1E8449', B = '#24211F', Hi = '#5A5450';
      const BOOT = 'M0,0 H104 C104,46 102,84 106,112 C116,130 160,134 174,160 C182,176 180,188 176,196 H-4 C-10,176 -4,150 0,128 C4,90 0,46 0,0 Z';
      const paint = `<rect x="-10" y="14" width="130" height="87" fill="${W}"/>`
        + range(4, i => `<path d="M${i * 28 - 4},58 L${i * 28 + 10},22 L${i * 28 + 24},58 Z" fill="${[R, G, Bl, Gn][i]}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`)
        + `<path d="M-10,62 H120" stroke="${K}" stroke-width="7"/><path d="M-10,102 H120" stroke="${K}" stroke-width="7"/>`
        + `<path d="M4,98 V84 H16 V70 H36 V84 H48 V98 Z" fill="${G}" stroke="${K}" stroke-width="4.5"/><path d="M56,98 V84 H68 V70 H88 V84 H100 V98 Z" fill="${R}" stroke="${K}" stroke-width="4.5"/>`;
      const bell = (x, y, c) => `<circle cx="${x}" cy="${y}" r="10" fill="${c}" stroke="${K}" stroke-width="4"/><path d="M${x - 5},${y + 2} H${x + 5}" stroke="${K}" stroke-width="3"/><circle cx="${x - 3}" cy="${y - 4}" r="2" fill="${W}"/>`;
      const boot = (id, tf) => `<g transform="${tf}">` + p(BOOT, B, 14) + clip(id, BOOT, paint + `<path d="M12,152 C10,164 8,176 8,186" stroke="${Hi}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M120,140 C142,146 156,154 164,170" stroke="${Hi}" stroke-width="8" fill="none" stroke-linecap="round"/>`)
        + `<path d="${BOOT}" fill="none" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><rect x="-9" y="-10" width="122" height="24" rx="7" fill="${R}" stroke="${K}" stroke-width="6"/>`
        + p('M-10,192 H182 V212 H72 L66,218 H-10 Z', R, 7) + range(7, i => `<path d="M${84 + i * 14},200 V212" stroke="${K}" stroke-width="4"/>`)
        + `<path d="M-4,122 C30,134 76,134 108,120" stroke="${K}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M-4,122 C30,134 76,134 108,120" stroke="${G}" stroke-width="5" fill="none" stroke-linecap="round"/>`
        + [[6, 136], [30, 142], [54, 143], [78, 141], [100, 134]].map(([x, y], i) => bell(x, y, i % 2 ? '#D9DDE0' : G)).join('') + `</g>`;
      const bar = p('M92,308 H408 L448,350 H52 Z', '#FFF0A0', 12) + p('M52,350 H448 L474,458 H26 Z', G, 12) + `<path d="M62,360 H438 L460,448 H40 Z" fill="none" stroke="${Gd}" stroke-width="5"/>`
        + tx('GOLDMINERS', 250, 412, 50, R, { font: SANS_F, len: 356, line: '#FFF0A0', w: 5 }) + tx('JOHANNESBURG · 1871', 250, 438, 20, K, { font: SANS_F, len: 300 });
      const stomp = p('M250,308 L228,272 L242,277 L244,244 L257,274 L274,256 L268,304 Z', G, 5);
      return box(26, 74, 474, 458) + bar + boot('jhb1', 'translate(74 136) scale(.89)') + stomp + boot('jhb2', 'translate(262 110) rotate(-13) scale(.89)');
    } };

  // ---------- Nagoya: the golden shachi ----------
  out['nagoya_shachi_1970.png'] = { colors: ['#1F6F5C', '#D9A520'], about: 'Nagoya raised its castle keep again in 1959, in concrete, and set a new pair of golden shachi on the ridge, a male to the north and a female to the south, covered in scales of 18-carat gold. The 1970 mark drops the roof of the first crest and lets one of them stand alone, tail in the air as it does on the tiles, with the city in kanji (名古屋) in the curl of its body and a plain, bold wordmark below, as Japanese companies and ball clubs were drawing them in the year of the Osaka Expo.',
    svg: () => { const G = '#D9A520', Lg = '#F6D365', Dg = '#9A6B0C', Gn = '#1F6F5C', Dk = '#0E3B31', R = '#C8322B';
      // The body: a tapered tube along a curve, with rows of scales
      const P = [[170, 316], [330, 392], [438, 262], [318, 128]];
      const at = t => { const u = 1 - t, c = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t], d = [3 * u * u, 6 * u * t, 3 * t * t];
        const pos = k => c.reduce((s, v, i) => s + v * P[i][k], 0), der = k => d.reduce((s, v, i) => s + v * (P[i + 1][k] - P[i][k]), 0), m = Math.hypot(der(0), der(1)); return { x: pos(0), y: pos(1), tx: der(0) / m, ty: der(1) / m }; };
      const hw = t => 58 - 36 * t;
      const off = (t, k) => { const a = at(t); return [a.x + a.ty * k * hw(t), a.y - a.tx * k * hw(t)]; }; // k 1 = inside of the curl, -1 = outside
      const pt = a => a.map(n1).join(','), S = 30;
      const side = k => Array.from({ length: S + 1 }, (_, i) => pt(off(i / S, k)));
      const strip = (a, b) => `M${side(a).join(' L')} L${side(b).reverse().join(' L')} Z`;
      const BODY = strip(1, -1);
      let scales = '';
      for (let r = 13; r >= 1; r--) for (let c = 0; c < 4; c++) { const t = r / 14, k = -0.86 + (c + (r % 2 ? 0.5 : 0)) * 0.42; if (k > 0.5) continue;
        const [x, y] = off(t, k), a = at(t), ang = Math.atan2(a.ty, a.tx) * 180 / Math.PI, s = hw(t) * 0.27;
        scales += `<path transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(ang)})" d="M${n1(-s * 0.9)},${n1(-s)} C${n1(s * 1.5)},${n1(-s)} ${n1(s * 1.5)},${n1(s)} ${n1(-s * 0.9)},${n1(s)}" fill="${(r + c) % 3 ? G : Lg}" stroke="${Dk}" stroke-width="3"/>`; }
      const plates = range(12, i => { const t = (i + 1) / 13; return `<path d="M${pt(off(t, 1))} L${pt(off(t, 0.55))}" stroke="${Dg}" stroke-width="3.5"/>`; });
      const spikes = range(8, i => { const t = 0.12 + i * 0.105; return `<path d="M${pt(off(t, -0.9))} L${pt(off(t + 0.1, -1.62 - 0.05 * i))} L${pt(off(t + 0.09, -0.9))} Z" fill="${Lg}" stroke="${Dk}" stroke-width="5" stroke-linejoin="round"/>`; });
      const tail = p('M300,140 C262,134 214,112 200,72 C226,84 244,84 256,80 C246,62 250,40 266,24 C274,44 290,54 302,58 C304,40 318,24 340,18 C338,40 346,54 356,62 C370,54 390,54 408,66 C384,78 376,94 370,110 C360,130 348,142 336,146 Z', G, 7, Dk)
        + `<path d="M306,134 C276,122 244,104 222,86 M312,130 C296,102 276,72 268,44 M320,130 C318,96 324,60 334,34 M328,134 C344,106 366,82 390,70" fill="none" stroke="${Dg}" stroke-width="4.5" stroke-linecap="round"/>`;
      const fin = p('M226,330 C262,330 288,352 294,392 C278,380 266,382 258,388 C254,374 244,370 234,372 C232,358 226,346 218,340 Z', Lg, 6, Dk) + `<path d="M234,342 C256,350 274,366 284,382 M230,350 C240,356 248,366 254,376" stroke="${Dg}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
      const head = p('M212,254 L238,236 L232,262 L258,258 L242,282 L264,290 L242,302 L256,322 L230,322 L232,346 L206,336 L160,330 L170,262 Z', Gn, 6, Dk)
        + p('M196,262 C176,240 140,240 120,256 C100,254 74,262 62,280 C54,292 58,304 70,308 L116,312 L86,330 C78,342 90,354 108,354 C146,360 192,358 214,336 C230,312 218,278 196,262 Z', G, 7, Dk)
        + p('M74,306 C94,300 120,304 142,298 C140,316 116,334 90,338 C86,330 100,318 116,312 Z', R, 5, Dk)
        + `<path d="M82,304 L88,320 L96,304 Z M104,304 L108,314 L114,304 Z M98,336 L104,320 L112,332 Z M124,326 L126,312 L134,318 Z" fill="${W}" stroke="${Dk}" stroke-width="3" stroke-linejoin="round"/>`
        + p('M118,270 C130,254 154,254 164,270 C152,284 130,284 118,270 Z', W, 5, Dk) + `<circle cx="136" cy="273" r="8" fill="${Dk}"/>` + p('M104,254 C126,244 156,246 178,268 C158,264 132,264 112,270 Z', Gn, 4, Dk)
        + `<path d="M70,284 C74,278 82,278 84,284" fill="none" stroke="${Dk}" stroke-width="5" stroke-linecap="round"/><path d="M172,288 C186,292 188,314 172,324 M190,280 C206,292 206,318 192,330" fill="none" stroke="${Dg}" stroke-width="5" stroke-linecap="round"/>`
        + [[Dk, 11], [Lg, 5]].map(([c, w]) => `<path d="M66,290 C48,286 40,272 46,256 M66,300 C50,306 38,300 32,288" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`).join('');
      const art = tail + spikes + p(BODY, G, 8, Dk) + clip('ngb', BODY, scales) + p(strip(1, 0.55), Lg, 4, Dk) + plates + fin + head;
      // The curl of the body, filled with a sea of seigaiha waves
      const SEA = 'M296,118 C190,112 104,166 98,264 L190,330 L330,310 L352,150 Z';
      const waves = range(9, r => range(9, c => [17, 11, 5].map(q => `<circle cx="${84 + c * 34 + (r % 2) * 17}" cy="${330 - (8 - r) * 24 + 8}" r="${q}" fill="${Gn}" stroke="#2F8A74" stroke-width="2.5"/>`).join('')));
      const kanji = p(SEA, Gn, 14, Dk) + clip('ngs', SEA, waves) + tx('名古屋', 226, 214, 56, Lg, { font: CJK, len: 166, line: Dk, w: 12 });
      const word = tx('SHACHI', 250, 458, 84, W, { font: SANS_F, italic: true, len: 396, line: Dk, w: 30 }) + tx('SHACHI', 250, 458, 84, Gn, { font: SANS_F, italic: true, len: 396, line: W, w: 12 });
      return box(26, 14, 474, 474) + kanji + art + word;
    } };

  // ---------- Surabaya: a Madura Strait sailing boat ----------
  out['surabaya_sharks_1970.png'] = { colors: ['#0B6E6E', '#A7B1B7'], about: 'The Madurese boats that crossed the strait to Surabaya\'s old harbor carried a triangular sail standing on its point between two spars, over a hull painted from end to end. The 1970 mark is one of them, and it holds both beasts of the city\'s legend: the shark (sura) leaps up the sail, and the crocodile (baya) is the hull that has to carry him. Surabaya was the navy\'s city and Indonesia\'s second port, a few years into Suharto\'s New Order, which had killed hundreds of thousands of people as it took power, East Java among the worst of it.',
    svg: () => { const T = '#0B6E6E', Dk = '#063F42', S = '#A7B1B7', Lt = '#E3E8EA', Cr = '#FFF4DC', O = '#F08A24', R = '#C4302B', Cg = '#5E8C3A', Cd = '#33551F';
      const SAIL = 'M172,392 L34,84 C130,128 320,120 468,38 C420,190 316,316 172,392 Z';
      const strips = range(9, i => `<path d="M172,392 L${20 + i * 56},20 L${48 + i * 56},20 Z" fill="${i % 2 ? '#0E8583' : '#15958F'}"/>`);
      const spar = 'M172,400 L28,72 M172,400 C318,322 424,192 474,28';
      const sail = p(SAIL, T, 12) + clip('sbs', SAIL, `<rect width="500" height="500" fill="${T}"/>${strips}<path d="M34,84 C130,128 320,120 468,38 L446,92 C320,162 150,170 56,132 Z" fill="${Cr}" stroke="${K}" stroke-width="5"/><path d="M62,146 C150,184 320,176 440,106" fill="none" stroke="${O}" stroke-width="7"/>`)
        + `<path id="sbt" d="M62,125 C150,155 320,149 446,83" fill="none"/><text font-family="${SANS_F}" font-weight="bold" font-size="32" fill="${Dk}" text-anchor="middle" textLength="300" lengthAdjust="spacingAndGlyphs"><textPath href="#sbt" startOffset="50%">SURABAYA</textPath></text>`
        + `<path d="${spar}" fill="none" stroke="${K}" stroke-width="17" stroke-linecap="round"/><path d="${spar}" fill="none" stroke="#D9A441" stroke-width="8" stroke-linecap="round" stroke-dasharray="26 5"/>`;
      const shark = `<g transform="translate(220 264) rotate(-40) scale(1.05)">
        ${p('M-98,0 C-116,-12 -134,-34 -138,-54 C-118,-48 -98,-32 -86,-12 L-86,10 C-96,20 -108,34 -124,38 C-122,24 -112,10 -98,0 Z', S, 7)}
        ${p('M-4,-42 C2,-68 14,-84 32,-92 C30,-74 40,-56 54,-42 Z', S, 7)}
        ${p('M14,40 C6,66 -10,84 -34,94 C-36,74 -30,52 -18,34 Z', S, 7)}
        ${p('M-92,-4 C-60,-34 -10,-52 50,-46 C92,-42 124,-24 140,0 C132,8 122,12 110,14 L84,22 L104,34 C82,48 48,50 14,46 C-28,42 -64,24 -92,6 Z', S, 7)}
        <path d="M-86,4 C-50,14 0,18 46,14 C64,20 76,24 84,24 L100,33 C80,45 48,47 14,43 C-26,39 -62,22 -86,4 Z" fill="${W}"/>
        ${p('M126,9 C108,12 82,12 62,8 C66,24 84,34 102,34 L86,22 Z', R, 5)}
        <path d="M74,11 L78,20 L84,12 Z M90,13 L94,20 L100,13 Z M106,13 L108,19 L114,11 Z M76,27 L82,19 L88,30 Z" fill="${W}" stroke="${K}" stroke-width="2" stroke-linejoin="round"/>
        <path d="M14,-22 C6,-8 6,6 12,16 M28,-24 C20,-10 20,6 26,17 M42,-24 C36,-10 36,4 40,14" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/>
        <circle cx="92" cy="-13" r="8" fill="${W}" stroke="${K}" stroke-width="4"/><circle cx="94" cy="-12" r="3.6" fill="${K}"/><path d="M80,-24 L104,-17" stroke="${K}" stroke-width="6" stroke-linecap="round"/><path d="M122,-8 L126,-5" stroke="${K}" stroke-width="5" stroke-linecap="round"/>
        <path d="M-60,-20 C-30,-36 0,-40 30,-38" fill="none" stroke="${Lt}" stroke-width="5" stroke-linecap="round"/></g>`;
      const HULL = 'M22,336 C34,372 66,390 108,394 H318 C330,378 352,372 370,382 C396,392 440,390 470,392 C486,398 484,412 472,414 L384,420 L462,430 C470,440 462,448 448,448 L372,452 C346,474 314,482 276,482 H142 C70,482 24,420 22,336 Z';
      const hull = range(9, i => p(`M${96 + i * 24},396 L${106 + i * 24},378 L${120 + i * 24},396 Z`, Cd, 5)) + p('M34,362 L46,340 L58,380 Z M62,384 L76,362 L88,392 Z', Cd, 5)
        + p(HULL, Cg, 12) + clip('sbh', HULL, `<path d="M0,466 H400 V500 H0 Z" fill="${R}"/><path d="M20,464 H372" stroke="${Cr}" stroke-width="5"/>` + range(8, i => `<path d="M${98 + i * 31},408 l9,-6 l9,6 l-9,6 Z" fill="${i % 2 ? Cr : O}" stroke="${K}" stroke-width="2"/>`))
        + p('M384,420 L474,413 L462,430 Z', R, 4) + `<path d="M396,419 L402,428 L408,418 Z M418,417 L424,427 L430,416 Z M440,415 L446,425 L452,414 Z" fill="${W}" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/>`
        + `<circle cx="350" cy="393" r="10" fill="${O}" stroke="${K}" stroke-width="5"/><path d="M350,386 V400" stroke="${K}" stroke-width="4"/><path d="M456,398 L462,399" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`;
      return box(18, 28, 482, 484) + sail + shark + hull + tx('SHARKS', 212, 455, 46, Cr, { len: 240, line: K, w: 9 });
    } };
  return out;
};
