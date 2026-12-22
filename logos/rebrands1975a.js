// Due in 1975: Panama City, Barranquilla, Louisville, Montevideo and Havana's Almendares redrawn. Same rules as
// logos/sixties.js: a different archetype each, built on the city's own craft and history, no pinned baseball, no
// shared banner. `data-edge` marks the outline.
module.exports = () => {
  const K = '#111', W = '#fff', out = {};
  const SLAB = 'Rockwell, Rockwell Extra Bold, DejaVu Serif, serif', XSLAB = 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif';
  const CHROME = 'Magneto, Brush Script MT, DejaVu Serif, serif', SHOW = 'Showcard Gothic, Rockwell Extra Bold, DejaVu Serif, serif';
  const BRUSH = 'Brush Script MT, DejaVu Serif, serif', COOPER = 'Cooper Black, Rockwell Extra Bold, DejaVu Serif, serif';
  const HEAVY = 'Franklin Gothic Heavy, Arial Black, DejaVu Sans, sans-serif', COND = 'Tw Cen MT Condensed Extra Bold, Franklin Gothic Heavy, DejaVu Sans, sans-serif', SERIF_F = 'DejaVu Serif, Georgia, serif';
  const st = o => (o.line ? ` stroke="${o.line}" stroke-width="${o.w || 8}" paint-order="stroke" stroke-linejoin="round"` : '');
  const tx = (s, x, y, size, fill, o = {}) => `<text x="${x}" y="${y}" font-family="${o.font || SLAB}" font-weight="${o.weight || 'bold'}" font-size="${size}" fill="${fill}" text-anchor="middle"${o.len ? ` textLength="${o.len}" lengthAdjust="spacingAndGlyphs"` : ''}${st(o)}>${s}</text>`;
  const on = (id, s, d, size, fill, o = {}) => `<defs><path id="${id}" d="${d}"/></defs><text font-family="${o.font || SLAB}" font-weight="${o.weight || 'bold'}" font-size="${size}" fill="${fill}" text-anchor="middle" letter-spacing="${o.sp ?? 2}"${st(o)}><textPath href="#${id}" startOffset="50%">${s}</textPath></text>`;
  const flip = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const box = (x0, y0, x1, y1) => `<path data-edge="" d="M${x0},${y0} H${x1} V${y1} H${x0} Z" fill="none" stroke="none"/>`;
  const p = (d, fill, w = 5, stroke = K) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const f = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
  const ln = (d, c, w, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
  const miter = (d, fill, c, w) => `<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="miter"/>`;
  const c = (x, y, r, fill, w = 0, stroke = K) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"${w ? ` stroke="${stroke}" stroke-width="${w}"` : ''}/>`;
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const n1 = v => v.toFixed(1);
  const pol = (cx, cy, r, a) => `${n1(cx + r * Math.cos(a))},${n1(cy + r * Math.sin(a))}`;

  // ---------- Panama City: the back of a painted bus ----------
  out['panama_city_canaleros_1975.png'] = { colors: ['#008253', '#FFFFFF'], about: 'Panama City goes to work in secondhand American school buses, and their owners hire painters to cover them with portraits, landscapes and fancy lettering. People call them diablos rojos, red devils. The 1975 crest is the back of one, in the club\'s green. Its mural is the canal, where the lock gates of the first badge swing open again for a ship under the Panamanian flag. General Omar Torrijos, who came to power after the coup of 1968, had made winning back the canal the national cause, and in February 1974 the United States signed eight principles for a new treaty in Panama City.',
    svg: () => { const G = '#008253', Dg = '#00402B', Lg = '#4DB886', D = '#0B1F18', C = '#FFF9E8', Y = '#F7C331', R = '#D6262E', B = '#1F5FAE', S = '#CBD6DA', S2 = '#8FA0A8', O = '#F0862B', L = '#8CD0E8';
      const E = 'M66,446 V124 C66,58 112,26 250,26 C388,26 434,58 434,124 V446 Z', MU = 'M88,206 H412 V340 H88 Z';
      const pipe = x => p(`M${x - 13},452 V84 L${x + 13},70 V452 Z`, S, 8, D) + f(`M${x - 7},444 V98 h6 V444 Z`, W) + f(`M${x + 5},444 V84 h5 V444 Z`, S2) + [180, 270, 360].map(y => p(`M${x - 16},${y} h32 v10 h-32 Z`, Y, 4, D)).join('');
      const lamp = (x, y, r, col) => c(x, y, r, S, 5, D) + c(x, y, r - 5, col) + c(x - r * 0.25, y - r * 0.25, r * 0.2, W);
      const win = d => p(d, '#12302A', 6, D);
      const rays = range(24, i => i % 2 ? '' : f(`M250,292 L${pol(250, 292, 260, Math.PI + i * Math.PI / 24)} L${pol(250, 292, 260, Math.PI + (i + 1) * Math.PI / 24)} Z`, '#FCE08A'));
      const hills = flip(p('M80,298 C104,254 126,262 142,276 C160,244 186,250 212,298 Z', G, 4, D) + f('M80,298 C100,278 124,278 142,290 C160,272 184,276 208,298 Z', Dg));
      const water = f('M80,294 H420 V350 H80 Z', B) + flip(ln('M178,314 q8,-6 16,0 t16,0 M172,330 q8,-6 16,0 t16,0', L, 3.5));
      const gate = p('M86,254 L166,274 V344 H86 Z', S, 6, D) + ln('M90,278 L163,294 M90,304 L163,314 M90,329 H163', S2, 5) + ln('M112,262 V340 M140,269 V340', D, 3) + ln('M88,249 L167,269', Y, 6) + [[100, 269], [126, 275], [153, 281], [100, 292], [126, 298], [153, 303], [100, 317], [126, 321], [153, 322]].map(([x, y]) => c(x, y, 2.4, D)).join('');
      const ship = p('M210,262 V240 H226 V228 H274 V240 H290 V262 Z', C, 5, D) + range(4, i => f(`M${231 + i * 10.4},233 h7 v8 h-7 Z`, D)) + p('M202,264 H298 C296,302 280,328 250,342 C220,328 204,302 202,264 Z', Dg, 6, D) + f('M212,304 C220,320 232,330 250,338 C268,330 280,320 288,304 Z', R) + ln('M250,270 V334', Lg, 4) + p('M196,257 H304 V269 H196 Z', C, 4.5, D) + ln('M226,284 v9 M274,284 v9', Y, 6);
      const pflag = ln('M250,228 V166', D, 6) + p('M250,168 H304 V206 H250 Z', W, 4, D) + f('M277,170 H302 V187 H277 Z', R) + f('M252,187 H277 V204 H252 Z', B) + tx('★', 264, 184, 17, B, { font: SERIF_F }) + tx('★', 290, 203, 17, R, { font: SERIF_F });
      return box(24, 18, 476, 490)
        + flip(p('M94,440 H168 V476 C168,490 94,490 94,476 Z', '#22282B', 9, D) + ln('M110,466 V481 M124,466 V482 M138,466 V482 M152,466 V481', S2, 4))
        + pipe(45) + pipe(455)
        + `<path d="${E}" fill="${G}" stroke="${D}" stroke-width="15" stroke-linejoin="round"/>`
        + clip('pa75e', E, f('M66,20 H434 V104 H66 Z', C) + f('M66,398 H434 V446 H66 Z', R) + ln('M66,398 H434', Y, 6) + ln('M66,104 H434', D, 6) + ln('M66,111 H434', R, 8))
        + tx('PANAMÁ', 250, 95, 50, R, { font: SHOW, weight: 'normal', len: 262, line: D, w: 7 })
        + win('M88,126 H168 V190 H88 Z') + win('M332,126 H412 V190 H332 Z') + win('M186,126 H314 V206 H186 Z')
        + f('M98,184 L128,136 H144 L114,184 Z M342,184 L372,136 H388 L358,184 Z M198,184 L228,136 H240 L210,184 Z', '#3E6F66')
        + flip(ln(range(7, i => `M${93 + i * 11.6},131 v13`), Y, 4.5) + ln('M91,129 H165', R, 5)) + ln('M189,129 H311', R, 5) + ln(range(11, i => `M${192 + i * 11.6},131 v13`), Y, 4.5)
        + clip('pa75m', MU, f(MU, '#F9B84A') + rays + c(250, 282, 66, O) + hills + water + flip(gate) + ship) + p(MU, 'none', 13, D) + p(MU, 'none', 6, Y) + pflag
        + lamp(90, 418, 12, R) + lamp(410, 418, 12, R)
        + p('M50,436 H450 C458,436 458,464 450,464 H50 C42,464 42,436 50,436 Z', S, 8, D) + ln('M56,444 H444', W, 4)
        + p('M204,430 H296 V470 H204 Z', Y, 6, D) + tx('1871', 250, 461, 31, D, { font: SLAB, weight: 800 })
        + on('pa75t', 'Canaleros', 'M10,408 Q250,390 490,408', 76, D, { font: CHROME, weight: 'normal', sp: 0, line: D, w: 22 }) + on('pa75u', 'Canaleros', 'M10,408 Q250,390 490,408', 76, C, { font: CHROME, weight: 'normal', sp: 0, line: R, w: 9 });
    } };

  // ---------- Barranquilla: the jaws and the bridge ----------
  out['barranquilla_caimanes_1975.png'] = { colors: ['#008253', '#FFFFFF'], about: 'In April 1974 Colombia\'s president opened a concrete bridge about a mile long over the Magdalena at Barranquilla, drawn by the Italian engineer Riccardo Morandi. Its official name is Laureano Gómez, and everyone calls it the Pumarejo. The 1975 crest shows it at sunset from inside the jaws of the caiman, whose river it still is.',
    svg: () => { const G = '#008253', Dg = '#00452E', Lg = '#5DBB7F', D = '#071F17', C = '#FFF9E6', Y = '#F8C437', O = '#F28A2E', P = '#E8707C', B = '#1B6E9C', L = '#8FD0DC', T = '#C9D8A0';
      const UP = 'M22,262 C22,214 48,176 92,156 C92,112 120,74 164,72 C196,70 216,88 222,112 C280,96 340,66 392,38 C404,18 440,12 462,28 C484,44 486,82 466,104 C452,118 438,120 424,128 C350,170 262,222 186,292 C140,330 22,330 22,262 Z';
      const LO = 'M22,250 C60,300 130,290 186,292 C280,326 376,352 460,362 C484,366 490,392 478,410 C464,432 440,444 408,452 C330,474 226,492 140,484 C62,476 22,420 22,340 Z';
      const SC = 'M170,300 L440,116 C470,190 476,280 466,368 L360,356 Z';
      const pyl = (x, s) => { const h = 118 * s, w = 25 * s, y = 292, leg = `M${n1(x - w)},${y + 34} L${n1(x - 7 * s)},${n1(y - h)} H${n1(x + 7 * s)} L${n1(x + w)},${y + 34}`, stay = `M${n1(x)},${n1(y - h)} L${n1(x - 62 * s)},${y} M${n1(x)},${n1(y - h)} L${n1(x + 62 * s)},${y}`; return ln(leg, D, 15 * s) + ln(stay, D, 11 * s) + ln(stay, C, 5 * s) + ln(leg, C, 8 * s); };
      const scene = f('M160,90 H490 V380 H160 Z', Y) + [[118, '#F7AC35'], [92, O], [66, '#E8602C']].map(([r, col]) => c(372, 290, r, col)).join('') + c(372, 290, 42, '#FFF0B8') + f('M160,296 H490 V390 H160 Z', B) + f('M330,296 H414 L400,372 H344 Z', '#F7AC35', ' opacity=".55"') + ln('M262,312 q9,-6 18,0 t18,0 M430,316 q9,-6 18,0 t18,0 M372,326 q9,-6 18,0 t18,0', L, 4)
        + pyl(328, 0.52) + pyl(414, 0.98) + ln('M190,293 H480', D, 15) + ln('M190,293 H480', C, 8);
      const teeth = (x0, y0, x1, y1, n, dir, big) => range(n, i => { const t = (i + 0.5) / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t, len = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / len, uy = (y1 - y0) / len, w = len / n * 0.42, h = big[i % big.length]; return p(`M${n1(x - ux * w)},${n1(y - uy * w)} L${n1(x - uy * h * dir)},${n1(y + ux * h * dir)} L${n1(x + ux * w)},${n1(y + uy * w)} Z`, C, 5, D); });
      const scute = (x, y, a, s) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">` + p('M-18,8 L-4,-24 L18,8 Z', Lg, 6, D) + '</g>';
      const scales = [[60, 226], [88, 204], [58, 262], [92, 244], [124, 226], [90, 282], [126, 264], [58, 322], [92, 318], [54, 358], [84, 354], [68, 390], [94, 424]].map(([x, y]) => p(`M${x - 13},${y} L${x},${y - 11} L${x + 13},${y} L${x},${y + 11} Z`, Lg, 3.5, Dg)).join('');
      return box(0, 10, 494, 494) + scute(32, 188, -52, 1.15) + scute(66, 150, -38, 1.2) + scute(18, 234, -72, 0.95)
        + `<path d="${SC}" fill="${Y}" stroke="${D}" stroke-width="18" stroke-linejoin="round"/>` + clip('bq75s', SC, scene) + ln('M440,116 C470,190 476,280 466,368', D, 9)
        + teeth(214, 270, 452, 118, 8, 1, [18, 25, 20]) + teeth(240, 305, 468, 362, 7, -1, [18, 25, 20])
        + `<path d="${LO}" fill="${G}" stroke="${D}" stroke-width="14" stroke-linejoin="round"/>` + clip('bq75l', LO, f('M20,462 C120,490 330,474 490,412 V500 H20 Z', T) + f('M180,280 C280,312 376,340 490,352 V374 C376,366 276,342 180,309 Z', P))
        + `<path d="${UP}" fill="${G}" stroke="${D}" stroke-width="14" stroke-linejoin="round"/>` + clip('bq75u', UP, f('M190,302 C262,236 350,184 430,138 L480,110 L470,92 C440,110 420,114 400,124 C320,164 240,212 172,280 Z', P))
        + clip('bq75n', 'M14,190 H140 V480 H14 Z', f('M29,250 C60,300 120,306 160,300 V346 H29 Z', G)) + scales
        + ln('M134,304 C154,310 176,304 192,290', D, 13)
        + c(163, 122, 31, Lg, 8, D) + c(166, 124, 21, Y, 5, D) + `<ellipse cx="168" cy="124" rx="6" ry="18" fill="${D}"/>` + c(160, 115, 4.5, W) + p('M126,112 C140,84 180,78 204,104 C180,100 154,102 126,112 Z', Dg, 6, D)
        + p('M432,40 C440,30 454,32 460,42 C454,50 440,50 432,40 Z', D, 2, D)
        + on('bq75a', 'BARRANQUILLA', 'M196,196 C280,162 370,116 470,62', 29, C, { font: XSLAB, weight: 'normal', sp: 0, line: D, w: 8 })
        + on('bq75b', 'Caimanes', 'M92,448 C210,458 350,446 474,410', 78, C, { font: BRUSH, weight: 'normal', sp: 1, line: D, w: 16 });
    } };

  // ---------- Louisville: the slugger's fleur-de-lis ----------
  out['louisville_sluggers_1975.png'] = { colors: ['#4A2412', '#E3B565', '#1A347E'], about: 'Look at the slugger, then look again: his cap, his moustache and the bat under his chin make a fleur-de-lis, the emblem of a city named for King Louis XVI of France. He is a hitter of the 1880s, when the Hillerich woodshop in Louisville began turning bats. The favorite story is that young Bud Hillerich made the first one in 1884 for Pete Browning, the slumping star of the local club. Historians doubt it, but a Louisville newspaper did call Browning the Louisville Slugger in 1891, before that was a brand of bat.',
    svg: () => { const Br = '#4A2412', D = '#22100A', T = '#E3B565', Dt = '#B98238', N = '#1A347E', C = '#FFF9EC', F = '#F3C79B', F2 = '#DB9C6B', M2 = '#7A4425';
      const CAP = 'M176,160 C160,112 190,58 250,14 C310,58 340,112 324,160 Z';
      const MO = 'M250,246 C272,216 304,214 330,190 C352,164 384,136 422,146 C466,158 486,208 466,250 C450,284 404,292 384,264 C370,242 386,216 408,222 C392,232 398,250 414,248 C436,244 440,212 420,200 C394,186 374,214 360,242 C338,284 288,296 250,268 Z';
      const LEAF = 'M262,352 C284,372 306,392 348,398 C332,420 288,418 268,398 Z';
      const FACE = 'M182,150 H318 V232 C318,286 290,322 250,322 C210,322 182,286 182,232 Z';
      const BAT = 'M74,336 C70,322 84,318 92,326 L190,324 C260,314 330,304 398,304 C432,304 440,320 440,338 C440,356 432,372 398,372 C330,372 260,362 190,352 L92,350 C84,358 70,354 74,340 Z';
      const WORD = 'M44,412 Q250,388 456,412 L464,482 Q250,460 36,482 Z';
      const blob = (d, w, col) => `<path d="${d}" fill="${col}" stroke="${col}" stroke-width="${w}" stroke-linejoin="round"/>`;
      const halo = (w, w2, col) => flip(blob(MO, w, col) + blob(LEAF, w, col)) + [CAP, FACE, BAT].map(d => blob(d, w, col)).join('') + blob(WORD, w2, col) + blob('M206,370 H300 V430 H206 Z', 6, col);
      const eye = p('M196,198 C206,184 226,184 236,200 C224,208 206,208 196,198 Z', C, 4.5, D) + c(218, 197, 7.5, N) + c(218, 197, 3.6, D) + p('M188,184 C200,166 226,166 242,184 C226,180 206,180 188,184 Z', Br, 5, D) + ln('M200,214 C210,220 222,218 230,212', F2, 4);
      const stripe = i => ln(`M${184 + i * 22},164 C${176 + i * 22},110 ${214 + i * 12},54 250,14`, N, 8);
      return `${box(0, -10, 500, 504)}${halo(46, 42, D)}` + blob('M340,276 H384 V312 H340 Z', 6, D) + blob('M108,292 L146,262 L190,270 V310 H108 Z', 6, D) + blob('M184,262 H322 V320 H184 Z', 8, T) + halo(30, 26, T)
        + flip(p('M196,196 C176,186 166,206 176,224 C182,236 192,236 196,228 Z', F, 7, D))
        + p(FACE, F, 9, D) + clip('lo75f', FACE, f('M290,150 H330 V330 H262 C300,300 300,220 290,150 Z', F2, ' opacity=".6"') + f('M178,150 H198 C196,186 194,206 186,224 H178 Z M322,150 H302 C304,186 306,206 314,224 H322 Z', Br))
        + flip(eye) + p('M238,204 C236,220 222,232 226,244 C234,254 266,254 274,244 C278,232 264,220 262,204', F, 6, D)
        + ln('M238,300 C246,305 254,305 262,300', F2, 5)
        + flip(p(LEAF, Br, 9, D) + ln('M280,380 C294,392 310,399 328,403', M2, 5)) + p('M236,368 H264 L272,424 H228 Z', Br, 8, D)
        + flip(p(MO, Br, 10, D) + ln('M270,248 C296,238 326,228 348,198 C368,172 394,158 420,164 M272,262 C304,264 330,252 346,226 C362,198 384,176 412,180', M2, 5.5) + ln('M432,168 C452,180 458,212 448,236', T, 5))
        + ln('M250,244 V268', D, 7)
        + p(CAP, C, 9, D) + clip('lo75c', CAP, flip(range(3, stripe)) + ln('M250,14 V160', N, 8)) + ln(CAP, D, 9) + c(250, 18, 9, T, 5, D)
        + c(250, 104, 31, C, 7, D) + tx('L', 250, 121, 47, N, { font: XSLAB, weight: 'normal' })
        + p('M166,158 C200,144 300,144 334,158 C352,166 360,178 352,182 C310,164 190,164 148,182 C140,178 148,166 166,158 Z', N, 8, D) + ln('M172,162 C210,152 290,152 328,162', '#5876C8', 4)
        + p(BAT, T, 9, D) + clip('lo75b', BAT, ln('M250,325 C310,316 370,311 420,312 M250,358 C310,364 370,367 420,365 M414,322 C426,328 426,348 410,354', Dt, 3.5) + f('M94,320 H152 V358 H94 Z', Br) + ln(range(5, i => `M${100 + i * 11},358 l8,-38 `), T, 3)) + ln(BAT, D, 9)
        + tx('LOUISVILLE', 306, 348, 28, Br, { font: XSLAB, weight: 'normal', len: 200 })
        + p(WORD, N, 8, D) + ln('M54,420 Q250,397 446,420 M47,473 Q250,451 453,473', T, 3)
        + on('lo75w', 'SLUGGERS', 'M30,466 Q250,442 470,466', 58, C, { font: COOPER, weight: 'normal', sp: 4, line: D, w: 9 });
    } };

  // ---------- Montevideo: a constructive grid ----------
  out['montevideo_charruas_1975.png'] = { colors: ['#6CB4E4', '#0B2A5B', '#20D0C6'], about: 'The painter Joaquín Torres García came home to Montevideo in 1934 after more than forty years abroad, and taught the city\'s younger artists to build a picture as a wall of compartments with a sign in each. The 1975 crest is built that way. The Sun of May and the Cerro of the first badge have their own stones, beside a ship and a fish for the river, a candombe drum, a gourd of mate, and the boleadoras the Charrúa people threw. Parliament had been closed since June 1973, and the government, with the army behind it, was filling 1975 with suns and flags of its own: it named it the Year of Orientality, for the 150th anniversary of the rising against Brazil.',
    svg: () => { const N = '#0B2A5B', L = '#6CB4E4', T = '#20D0C6', C = '#FBF3DD', Y = '#F2BE3A', R = '#C9452F', Oc = '#D9A05B', W2 = '#EADFC2';
      const E = 'M30,482 V186 H92 V118 H150 V24 H352 V92 H408 V152 H470 V482 Z';
      const cells = [[150, 24, 202, 136, L], [92, 118, 58, 68, Y], [352, 92, 56, 60, T], [30, 186, 120, 96, T], [150, 160, 202, 122, C], [352, 152, 118, 72, Oc], [352, 224, 118, 58, L], [30, 282, 440, 82, N], [30, 364, 98, 76, Oc], [128, 364, 92, 76, C], [220, 364, 72, 76, L], [292, 364, 88, 76, Y], [380, 364, 90, 76, T], [30, 440, 440, 42, R]].map(([x, y, w, h, col]) => f(`M${x},${y} h${w} v${h} h${-w} Z`, col)).join('');
      const grid = 'M150,160 H352 M150,118 V282 M92,186 H150 M352,92 V282 M352,152 H408 M352,224 H470 M30,282 H470 M30,364 H470 M30,440 H470 M128,364 V440 M220,364 V440 M292,364 V440 M380,364 V440';
      const sun = range(16, i => { const a = -Math.PI / 2 + i * Math.PI / 8; return i % 2 ? ln(`M${pol(251, 92, 43, a)} L${pol(251, 92, 56, a)}`, N, 6) : p(`M${pol(251, 92, 38, a - 0.21)} L${pol(251, 92, 61, a)} L${pol(251, 92, 38, a + 0.21)} Z`, Y, 4, N); }) + c(251, 92, 37, Y, 6, N) + f('M251,58 A34,34 0 0 1 251,126 Z', '#D99A22') + ln('M233,82 H245 M257,82 H269 M251,82 V101 M241,111 H261', N, 5.5);
      const cerro = f('M153,163 H349 V282 H153 Z', '#CFE6F2') + p('M150,282 V270 L206,218 H296 L352,270 V282 Z', '#3E8B6B', 6, N) + ln('M196,244 H306 M176,262 H326', '#8CC7A2', 4) + p('M206,220 V198 H216 V204 H226 V198 H236 V204 H266 V198 H276 V204 H286 V198 H296 V220 Z', W2, 5, N) + p('M240,204 V182 H262 V204 Z', C, 5, N) + p('M236,182 L251,170 L266,182 Z', R, 4, N) + ln('M276,178 H304 M276,187 H294 M226,178 H198 M226,187 H208', Y, 5);
      const ship = p('M42,240 H138 L124,264 H56 Z', N, 5, N) + p('M62,240 V222 H116 V240 Z', C, 5, N) + p('M72,222 V202 H84 V222 Z M94,222 V202 H106 V222 Z', R, 5, N) + ln('M58,252 H122', T, 4) + ln('M71,231 H75 M87,231 H91 M103,231 H107', N, 5) + ln('M44,273 H136', C, 4);
      const fish = p('M366,253 L392,234 H424 L442,249 L460,236 V270 L442,257 L424,272 H392 Z', C, 5, N) + ln('M396,236 V270 M410,236 V270 M424,242 V264', N, 4) + c(382, 250, 4, N);
      const star = p('M121,131 V173 M100,152 H142 M107,138 L135,166 M135,138 L107,166', 'none', 6.5, N) + c(121, 152, 9, R, 4, N);
      const clock = c(380, 122, 19, C, 5, N) + ln('M380,110 V122 L389,128', N, 5);
      const house = p('M366,212 V176 L386,163 L406,176 V212 Z', C, 5, N) + p('M406,212 V184 H456 V212 Z', R, 5, N) + ln('M386,212 V192 M418,197 H424 M438,197 H444', N, 7);
      const bole = ln('M79,396 L52,380 M79,396 L106,380 M79,396 V420', N, 5) + c(52, 381, 11, C, 5, N) + c(106, 381, 11, C, 5, N) + c(79, 421, 12, R, 5, N) + c(79, 396, 5, N);
      const drum = p('M154,378 H194 C204,392 202,412 190,430 H158 C146,412 144,392 154,378 Z', R, 5, N) + ln('M151,391 H197 M149,405 H199 M154,419 H194', Y, 4.5) + p('M152,374 H196 V381 H152 Z', C, 4, N);
      const anchor = ln('M256,384 V428 M243,394 H269 M236,410 C238,424 246,430 256,430 C266,430 274,424 276,410', N, 7) + c(256, 378, 5.5, L, 5, N);
      const bat = ln('M306,430 L324,412', N, 13) + p('M319,421 L311,413 L342,378 C350,370 366,384 358,392 Z', C, 5, N) + c(357, 421, 10.5, C, 5, N) + ln('M350,415 C354,419 354,424 350,427 M364,415 C360,419 360,424 364,427', R, 2.6);
      const mate = p('M404,394 H446 C454,408 446,431 425,431 C404,431 396,408 404,394 Z', Oc, 5, N) + ln('M432,392 L446,373', N, 6) + ln('M402,393 H448', N, 7) + ln('M411,411 L418,418 L425,411 L432,418 L439,411', N, 4);
      const letters = [...'CHARRÚAS'].map((l, i) => { const x = 30 + i * 55, col = [L, Y, C, T, Oc, C, L, Y][i]; return f(`M${x + 3},288 h49 v70 h-49 Z`, col) + tx(l, x + 27.5, l === 'Ú' ? 351 : 348, l === 'Ú' ? 60 : 68, N, { font: HEAVY, weight: 'normal', len: 39 }); }).join('');
      return `${box(17, 11, 483, 495)}${miter(E, N, N, 26)}` + miter(E, N, C, 15)
        + clip('mv75e', E, cells + cerro) + ln(grid, N, 7) + miter(E, 'none', N, 8)
        + sun + ship + fish + star + clock + house + bole + drum + anchor + bat + mate + letters
        + tx('MONTEVIDEO', 250, 473, 34, C, { font: HEAVY, weight: 'normal', len: 400 });
    } };

  // ---------- Havana, Almendares: a scorpion in folded planes ----------
  out['havana_almendares_alacranes_1975.png'] = { colors: ['#1F4FA3', '#E9B93A', '#FFFFFF', '#155918'], about: 'The club left Vedado in 1974 for a new stadium on the wooded west bank of the Almendares, the river it is named for. After the revolution of 1959 Cuba\'s architects built boldly in thin concrete, as in the sports park on the Malecón, and the new ballpark has a folded roof of it. That zigzag is the top edge of the 1975 crest. The scorpion that used to climb a colored window is folded out of flat planes as well, tail over its head, between the trees and the river.',
    svg: () => { const B = '#1F4FA3', N = '#0C2350', Lb = '#5C8FDB', Y = '#E9B93A', Y2 = '#FBE08A', Y3 = '#B97F1C', G = '#155918', Lg = '#3F8F3A', C = '#FFFDF4', K2 = '#0A1833', R = '#D2342C', S = '#E6EBF0', S2 = '#A9B6C6';
      const E = 'M26,104 L82,36 L138,104 L194,36 L250,104 L306,36 L362,104 L418,36 L474,104 L462,440 L250,498 L38,440 Z';
      const roof = range(8, i => { const x = 26 + i * 56, x1 = x + 56, y0 = i % 2 ? 36 : 104, y1 = i % 2 ? 104 : 36; return p(`M${x},${y0} L${x1},${y1} V${y1 + 30} L${x},${y0 + 30} Z`, i % 2 ? S2 : S, 5, N); });
      const rays = range(9, i => f(`M250,330 L${-74 + i * 72},60 L${-38 + i * 72},60 Z`, i % 2 ? Lb : '#2F63BD'));
      const tree = (x, y, s) => ln(`M${x},${y - 8} V${y + 14}`, K2, 15 * s) + ln(`M${x},${y - 8} V${y + 14}`, Y3, 7 * s) + p(`M${n1(x - 34 * s)},${y} L${n1(x - 24 * s)},${n1(y - 38 * s)} L${x},${n1(y - 56 * s)} L${n1(x + 26 * s)},${n1(y - 36 * s)} L${n1(x + 34 * s)},${y} Z`, G, 4, K2) + f(`M${n1(x - 24 * s)},${n1(y - 38 * s)} L${x},${n1(y - 56 * s)} L${n1(x + 2 * s)},${n1(y - 22 * s)} L${n1(x - 30 * s)},${n1(y - 4 * s)} Z`, Lg);
      // a polygon shaded as a fan of planes round its own middle
      const fold = (pts, mid, tones, w = 6) => pts.map((q, i) => f(`M${mid} L${q} L${pts[(i + 1) % pts.length]} Z`, tones[i % tones.length], ` stroke="${tones[i % tones.length]}" stroke-width="1"`)).join('') + ln(`M${pts.join(' L')} Z`, K2, w);
      const tail = [[262, 246, 8, 1.22], [278, 212, 24, 1.1], [292, 181, 10, 1], [288, 150, -30, 0.94], [266, 131, -66, 0.88], [237, 127, -96, 0.82]].map(([x, y, a, s]) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">` + fold(['-20,12', '-26,-4', '-14,-20', '14,-20', '26,-4', '20,12'], '-4,-4', [Y3, Y, Y2, Y, Y3, Y3]) + '</g>').join('')
        + fold(['220,112', '202,113', '184,128', '178,158', '172,184', '196,164', '211,149', '222,141'], '203,131', [Y2, Y, R, R, '#8E1D1A', '#8E1D1A', Y3, Y3]);
      const claw = fold(['136,262', '104,252', '82,222', '76,186', '92,150', '104,194', '120,206', '126,184', '144,158', '156,196', '156,234'], '116,226', [Y3, Y3, Y, Y2, Y2, Y, Y3, Y2, Y, Y3, Y3]);
      const arm = fold(['128,258', '156,250', '168,284', '146,294'], '148,272', [Y2, Y, Y3, Y]) + fold(['146,282', '172,272', '216,284', '210,308', '168,306'], '178,290', [Y2, Y2, Y, Y3, Y3]);
      const leg = (a, b, d) => ln(`M${a} L${b} L${d}`, K2, 20) + ln(`M${a} L${b}`, Y, 9) + ln(`M${b} L${d}`, Y3, 9);
      const legs = leg('212,312', '154,320', '106,350') + leg('216,326', '168,346', '134,372') + leg('224,336', '198,362', '178,386');
      const body = fold(['206,268', '226,248', '274,248', '294,268', '302,304', '284,340', '250,356', '216,340', '198,304'], '250,296', [Y, Y2, Y, Y3, Y3, Y3, Y3, Y, Y2], 7)
        + ln('M226,248 L236,272 L250,280 L264,272 L274,248 M250,280 V296', K2, 4) + p('M216,286 L242,299 L222,310 Z M284,286 L258,299 L278,310 Z', K2, 2, K2) + c(228, 299, 4, R) + c(272, 299, 4, R)
        + p('M236,328 L226,352 L240,368 L249,346 Z M264,328 L274,352 L260,368 L251,346 Z', Y2, 5, K2);
      const wave = range(12, i => `M${20 + i * 40},388 l20,-9 l20,9 `);
      return `${box(14, 18, 486, 510)}${miter(E, N, N, 22)}` + miter(E, N, C, 9)
        + clip('al75e', E, f(E, B) + rays + [[124, 330, 1], [376, 330, 1], [64, 336, 1.35], [436, 336, 1.35]].map(a => tree(...a)).join('') + f('M20,346 H480 V500 H20 Z', G) + f('M20,346 H480 V354 H20 Z', Lg) + roof + f('M20,378 H480 V500 H20 Z', N) + ln(wave, Lb, 7))
        + tail + flip(legs) + flip(arm + claw) + body
        + tx('ALACRANES', 250, 440, 58, Y, { font: COND, weight: 'normal', len: 352 })
        + tx('ALMENDARES', 250, 470, 27, C, { font: COND, weight: 'normal', len: 138 }) + miter(E, 'none', N, 4);
    } };

  return out;
};
