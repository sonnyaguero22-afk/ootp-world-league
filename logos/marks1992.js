// 1992: Belgrade and Moscow after Yugoslavia and the Soviet Union, and the 1992 All-Star Game in Mazatlán. Each has an
// outline of its own; `data-edge` marks what the renderer trims to.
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
  const g = (t, s) => `<g transform="${t}">${s}</g>`;
  const circ = (x, y, r) => `M${x - r},${y} a${r},${r} 0 1 0 ${2 * r},0 a${r},${r} 0 1 0 ${-2 * r},0 Z`;

  // ---------- Belgrade: the wolf at the white wall ----------
  out['belgrade_wolves_1992.png'] = { colors: ['#56616E', '#C6363C'],
    about: 'The red star came off the wolf\'s badge in 1992, forty-six years after it went up. Slovenia and Croatia had declared their independence in June 1991 and socialist Yugoslavia broke up, with wars that went on for years. On 27 April 1992 Serbia and Montenegro formed a new Federal Republic of Yugoslavia, with the old blue, white and red flag and no star on it. The city had already done the same: in 1991 Belgrade went back to its coat of arms of 1931, the painter Đorđe Andrejević-Kun\'s design, which had carried a red star on top since 1946. The new crest is built from those arms: white walls, because the name Beograd means white city, standing on red ground over two silver waves, which are the Sava and the Danube. The top of the shield is the battlement. In front is the club\'s wolf, who has stopped howling. The lettering is all Cyrillic now: БЕОГРАД.',
    svg: () => { const S = '#56616E', SL = '#8390A0', SH = '#B9C3CE', SD = '#363E49', K = '#171C23', R = '#C6363C', RL = '#E0605F', RD = '#8F2229', W = '#FFFFFF', M = '#DCE1E6', MD = '#AEB8C2', FN = 'Constantia, Palatino Linotype, DejaVu Serif, serif';
      const u = 420 / 7, X = i => 40 + i * u;
      const SHD = `M40,40 H${X(1)} V80 H${X(2)} V40 H${X(3)} V80 H${X(4)} V40 H${X(5)} V80 H${X(6)} V40 H460 V330 C460,440 372,506 250,560 C128,506 40,440 40,330 Z`;
      const HEAD = 'M96,372 L112,334 L82,326 L114,288 L88,270 L128,238 L112,214 L146,190 C140,150 146,104 166,46 C196,64 222,92 234,122 C242,98 254,78 272,60 C286,82 294,108 294,134 C314,146 326,160 334,178 C362,184 392,190 420,200 C430,206 432,220 424,232 L404,250 C398,266 382,276 356,280 L318,290 L330,318 L304,320 L312,372 Z';
      const wave = y => `M20,${y} ${Array.from({ length: 6 }, () => 'q20,-22 40,0 t40,0').join(' ')}`;
      return box(14, 14, 472, 574) + p(SHD, K, 52, K) + p(HEAD, K, 0) + p(SHD, W, 34, W) + p(SHD, K, 12, K)
        + clip('bgds', SHD, p('M0,0 H500 V600 H0 Z', M)
          // masonry
          + range(9, r => { const y = 40 + r * 34; return ln(`M30,${y} H470`, MD, 5) + range(9, i => { const x = 40 + i * u - (r % 2 ? u / 2 : 0); return ln(`M${x},${y} V${y + 34}`, MD, 5) + ((i * 5 + r * 3) % 7 < 2 ? p(`M${x + 6},${y + 6} H${x + u - 6} V${y + 28} H${x + 6} Z`, W) : (i * 3 + r * 5) % 11 === 1 ? p(`M${x + 6},${y + 6} H${x + u - 6} V${y + 28} H${x + 6} Z`, '#C6CED6') : ''); }); })
          + [0, 2, 4, 6].map(i => p(`M${X(i)},40 H${X(i + 1)} V54 H${X(i)} Z`, W)).join('') + [1, 3, 5].map(i => p(`M${X(i)},80 H${X(i + 1)} V93 H${X(i)} Z`, W)).join('')
          + p('M440,30 H470 V340 H440 Z', MD, 0, 'none', ' opacity=".7"'))
        // the wolf
        + p(HEAD, K, 26, K) + p(HEAD, S, 9, K)
        + clip('bgdh', HEAD, p('M60,40 L170,40 C176,120 180,180 200,214 C176,240 172,290 190,380 H60 Z', SD)
          + p('M334,176 C300,170 270,182 246,206 C224,216 208,240 214,262 L196,280 L222,290 L206,316 L236,318 L228,350 L256,340 L262,380 H340 V290 L430,250 V214 C400,214 366,206 334,196 Z', SL)
          + p('M430,222 C398,232 364,234 334,226 C308,222 290,230 278,250 L286,270 L262,282 L284,298 L270,322 L294,330 L296,380 H350 L350,290 L440,256 Z', M)
          + p('M302,374 L292,340 L306,318 L290,300 L318,288 L356,280 L404,252 L420,236 L440,260 L350,400 Z', SH)
          + p('M146,190 L168,176 L160,204 L186,204 L164,232 L190,238 L160,266 L184,276 L150,304 L176,316 L140,346 L160,360 L120,380 H60 L80,200 Z', K, 0, 'none', ' opacity=".55"')
          + p('M294,134 C314,146 326,160 334,178 L420,200 L404,206 C372,204 344,198 320,190 C306,170 290,152 262,148 Z', SH))
        // ears
        + p('M166,46 C196,64 222,92 234,122 L214,150 L166,166 C156,126 158,86 166,46 Z', S, 8, K) + p('M174,72 C194,88 208,106 214,126 L196,142 L176,148 C168,122 168,96 174,72 Z', K) + p('M178,96 C188,106 196,116 200,128 L182,140 C177,124 176,110 178,96 Z', R)
        // brow, eye, nose and mouth
        + p('M250,172 L292,172 L324,194 L306,200 L282,198 Z', K) + p('M282,184 L306,192 L294,196 L284,194 Z', '#F2C14E') + ln('M252,166 C272,160 296,164 318,178', SH, 5)
        + p('M396,190 C412,192 426,198 430,206 C432,220 426,228 416,228 C404,224 396,210 396,190 Z', K) + ln('M406,199 q10,1 14,6', SL, 4)
        + ln('M414,230 C396,244 372,250 344,252 C330,254 318,258 308,266', K, 7) + ln('M344,214 l9,2 M362,220 l9,2 M352,230 l9,1', S, 5)
        + ln('M236,250 L250,266 M226,290 L244,304 M250,232 L262,244', S, 6) + p(HEAD, 'none', 9, K)
        // red ground and the two rivers
        + clip('bgdr', SHD, p('M20,350 H480 V600 H20 Z', R) + p('M20,350 H480 V364 H20 Z', RL) + ln('M20,350 H480', K, 9)
          + p('M20,440 H480 V600 H20 Z', RD) + [470, 506].map(y => ln(wave(y), K, 27) + ln(wave(y), M, 16) + ln(wave(y - 3), W, 6)).join(''))
        + p(SHD, 'none', 11, K)
        + text(253, 428, 72, K, FN, 'БЕОГРАД', fit(336) + ' font-weight="700"' + halo(K, 10)) + text(250, 424, 72, W, FN, 'БЕОГРАД', fit(336) + ' font-weight="700"' + halo(W, 1.5)); } };

  // ---------- Moscow: the spacewalker ----------
  out['moscow_cosmonauts_1992.png'] = { colors: ['#F2641E', '#1B1E3C', '#FFFFFF'],
    about: 'The star is gone and the cosmonaut has gone outside. The club had joined in 1990 with a red star in its visor. On 25 December 1991 the Soviet flag came down over the Kremlin and the white, blue and red of Russia went up, and the new badge has those three colors where a cosmonaut would wear them, in a patch on the sleeve. The rest is the club\'s own orange, white and navy. Stepping outside was a Soviet first: Alexei Leonov left Voskhod 2 on 18 March 1965 for twelve minutes on a line about five meters long, and here the line runs right around the badge and frames it. When the flags changed there was a man up there. Sergei Krikalev had launched to the Mir station in May 1991, a Soviet citizen, and he landed on 25 March 1992 in a different country, Kazakhstan, as a citizen of a third, Russia. The lettering is МОСКВА, Moscow, and КОСМОНАВТЫ, Cosmonauts.',
    svg: () => { const O = '#F2641E', OL = '#FF9A52', OH = '#FFC492', OD = '#B8420C', N = '#1B1E3C', NL = '#363B73', NH = '#5C66B4', K = '#0B0D20', W = '#FFFFFF', G = '#D5D9E8', GD = '#9097B5', FN = 'Segoe UI Black, Arial Black, DejaVu Sans, sans-serif';
      const cx = 250, cy = 222, R = 196;
      const limb = (d, w) => ln(d, K, w + 16) , fill = (d, w, dx, dy) => ln(d, O, w) + g(`translate(${dx} ${dy})`, ln(d, OL, w * .34));
      const LA = 'M-46,-34 L-104,-52 L-138,-112', RA = 'M46,-34 L112,-22 L158,-66', LL = 'M-26,62 L-58,128 L-124,140', RL = 'M26,62 L50,128 L40,166';
      const band = (x, y, a, w = 50) => g(`translate(${x} ${y}) rotate(${a})`, p(`M${-w / 2},-7 H${w / 2} V7 H${-w / 2} Z`, G, 5, K));
      const glove = (x, y, a, f = 1) => g(`translate(${x} ${y}) rotate(${a}) scale(${f} 1)`, p('M-19,8 C-26,-10 -24,-36 -8,-42 C-2,-46 4,-44 6,-40 C14,-42 22,-34 22,-22 L22,8 Z M22,-4 C32,-14 38,-12 38,-4 C38,6 28,14 20,14 Z', W, 8, K) + ln('M-6,-38 V-20 M7,-38 V-20', GD, 5));
      const boot = (x, y, a, f = 1) => g(`translate(${x} ${y}) rotate(${a}) scale(${f} 1)`, p('M-24,-14 H24 V14 C42,18 52,28 50,42 H-26 Z', W, 8, K) + p('M-26,34 H50 V44 H-26 Z', GD, 5, K));
      const man = p('M-74,-66 Q-74,-84 -56,-84 H56 Q74,-84 74,-66 V44 Q74,58 60,58 H-60 Q-74,58 -74,44 Z', G, 9, K) + p('M52,-80 H56 Q70,-80 70,-66 V44 Q70,54 60,54 H52 Z', GD)
        + limb(LA, 46) + limb(RA, 46) + limb(LL, 52) + limb(RL, 52)
        + boot(-134, 142, 82, -1) + glove(-146, -124, -26) + glove(168, -78, 44, -1)
        + p('M-56,-58 Q0,-78 56,-58 L50,70 Q0,92 -50,70 Z', O, 10, K)
        + fill(LL, 52, -7, -8) + fill(RL, 52, -10, 0) + fill(LA, 46, -4, -9) + fill(RA, 46, -4, -9)
        + p('M-50,-52 Q0,-70 50,-52 L46,66 Q0,84 -46,66 Z', O) + p('M16,-62 L50,-52 L46,66 Q32,74 14,76 Q30,10 16,-62 Z', OD) + p('M-46,-48 L-28,-54 L-30,68 L-42,64 Z', OL)
        + band(-128, -96, -30) + band(142, -52, 46) + band(-104, 137, 82, 56)
        + ln('M-72,102 L-46,112 M-116,-46 L-94,-60 M104,-8 L116,-38 M34,132 L66,128', OD, 6)
        // the flag on the sleeve
        + g('translate(82 -27) rotate(10)', p('M-24,-17 H24 V17 H-24 Z', K, 10, K) + p('M-22,-15 H22 V-5 H-22 Z', W) + p('M-22,-5 H22 V5 H-22 Z', '#1D4FB8') + p('M-22,5 H22 V15 H-22 Z', '#D5232E'))
        // chest pack
        + p('M-30,-8 H30 V40 H-30 Z', G, 7, K) + p('M-22,0 H4 V16 H-22 Z', N) + ln('M-18,11 l6,-6 l5,4 l6,-6', OL, 3.5) + dot(17, 8, 7, O, 4, K) + ln('M-20,28 H20', GD, 7) + ln('M-30,54 Q0,64 30,54', K, 6)
        // helmet
        + p('M-46,-62 Q0,-38 46,-62 L50,-48 Q0,-22 -50,-48 Z', GD, 7, K)
        + dot(0, -108, 68, W, 10, K) + clip('msch', circ(0, -108, 63), p('M20,-180 C60,-130 50,-70 4,-44 H90 V-180 Z', G))
        + p('M-74,-126 h14 v34 h-14 Z M60,-126 h14 v34 h-14 Z', O, 7, K)
        + p('M-50,-112 C-50,-146 -30,-152 0,-152 C30,-152 50,-146 50,-112 C50,-78 26,-66 0,-66 C-26,-66 -50,-78 -50,-112 Z', N, 8, K)
        + clip('mscv', 'M-46,-112 C-46,-142 -28,-148 0,-148 C28,-148 46,-142 46,-112 C46,-81 24,-70 0,-70 C-24,-70 -46,-81 -46,-112 Z', p('M-60,-76 Q0,-116 60,-84 V-60 H-60 Z', NH) + ln('M-60,-78 Q0,-118 60,-86', OL, 7) + p('M-44,-150 H-18 L-44,-96 Z M-8,-150 H2 L-32,-84 L-40,-92 Z', W, 0, 'none', ' opacity=".55"'));
      const T = 'rotate(14) scale(.98)', M = g(`translate(246 218) ${T}`, man);
      const cord = c => ln(circ(cx, cy, R), c === 'k' ? K : W, c === 'k' ? 34 : 18);
      const A = 'M12,452 Q250,398 488,452';
      const word = (f, e = '') => onPath('mscw', 82, f, FN, 'КОСМОНАВТЫ', 462, e);
      const PL = 'M150,456 H350 L334,506 H166 Z';
      const sil = (c, w) => ln(circ(cx, cy, R), c, 18 + w) + dot(cx, cy, R, c) + `<g transform="translate(246 218) ${T}">${ln(LA + ' L-146,-150', c, 50 + w) + ln(RA + ' L186,-98', c, 50 + w) + ln(LL + ' L-160,146', c, 60 + w)}</g>` + word(c, halo(c, w + 12)) + p(PL, c, w, c);
      return `<defs><path id="mscw" d="${A}"/></defs>` + box(-32, -12, 564, 550) + sil(K, 44) + sil(W, 30) + sil(K, 13)
        + clip('mscd', circ(cx, cy, R), p('M0,0 H500 V460 H0 Z', N) + p('M40,30 C190,30 330,120 350,300 L30,330 Z', '#262A54')
          + p('M20,330 Q250,226 480,330 V460 H20 Z', NL) + p('M20,356 Q250,258 480,356 V460 H20 Z', NH) + ln('M20,328 Q250,224 480,328', OL, 8)
          + p('M110,322 q50,-30 96,-18 q-18,16 -44,18 q-10,18 -36,16 Z M300,300 q40,2 66,22 l-30,8 q-30,-6 -36,-30 Z', NL)
          + [[96, 176, 5], [130, 118, 4], [398, 214, 5], [352, 84, 4], [150, 76, 3], [410, 262, 3], [86, 238, 3.5], [250, 52, 3]].map(q => dot(q[0], q[1], q[2], W)).join(''))
        // the line, right around
        + cord('k') + cord() + range(44, i => { const a = i * 360 / 44 * Math.PI / 180, b = a + .085; return ln(`M${n1(cx + (R - 7) * Math.cos(a))},${n1(cy + (R - 7) * Math.sin(a))} L${n1(cx + (R + 7) * Math.cos(b))},${n1(cy + (R + 7) * Math.sin(b))}`, O, 7); })
        + [[20, K], [10, W]].map(q => ln('M62,280 C100,300 110,236 150,250 C180,262 190,280 216,268', q[1], q[0])).join('') + p('M46,262 h26 v34 h-26 Z', GD, 7, K)
        + M
        // the names
        + g('translate(0 8)', word(K, halo(K, 26))) + word(N, halo(K, 26)) + word(O, halo(N, 12)) + word(W, halo(O, 5))
        + p(PL, O, 8, K) + p('M150,456 H350 L347,466 H153 Z', OL) + text(250, 497, 36, W, FN, 'МОСКВА', fit(150) + halo(K, 7)); } };

  // ---------- 1992 All-Star Game, Mazatlán: shrimp and lime in the stone bowl ----------
  out['allstar_1992.png'] = { colors: ['#EF5A3C', '#8CC63F', '#4C4B55', '#FFF3D6'],
    about: 'Mazatlán hosts the 1992 All-Star Game, the Juego de Estrellas, and serves it in a bowl. The port calls itself the shrimp capital of the world: hundreds of trawlers have worked out of Sinaloa\'s harbors, and shrimp was a mainstay of the city\'s living through the 20th century. What Sinaloa does with it is aguachile, chile water, raw shrimp in lime juice and hot chile. The dish began in the state with boiled water and the tiny wild chiltepín, and most accounts say it took its present form, with shrimp, in the 1970s. This one comes in a molcajete, the three-legged mortar of volcanic stone in which chiles have been ground in Mexico since long before the Spanish came, and the name of the game goes on its side.',
    svg: () => { const R = '#EF5A3C', RL = '#FF8E68', RH = '#FFD3BB', RD = '#B42F22', RX = '#6E1512', L = '#8CC63F', LL = '#C3E66B', LH = '#EAF8B4', LD = '#4C8A1E', LX = '#28560F', B = '#4C4B55', BL = '#75747F', BH = '#A3A2AC', BD = '#302F38', K = '#17131A', C = '#FFF3D6', FN = 'Bernard MT Condensed, Rockwell Extra Bold, DejaVu Serif, serif';
      const cx = 250, cy = 232, q = (r, t) => [cx + r * Math.cos(t * Math.PI / 180), cy + r * Math.sin(t * Math.PI / 180)], Q = (r, t) => q(r, t).map(n1).join(',');
      // the shell: seven plates from the head (left) over the back to the tail (right), each lapping the next
      const A0 = -172, STEP = 25, ro = i => 196 - i * 5.5, ri = i => 92 + i * 5;
      const plate = i => { const a = A0 + i * STEP, b = a + STEP + 7, o = ro(i), n = ri(i); return 'M' + Q(n, a) + ' L' + Q(o, a) + ' Q' + Q(o + 12, (a + b) / 2) + ' ' + Q(o - 2, b) + ' Q' + Q((o + n) / 2, b + 6) + ' ' + Q(n - 8, b - 1) + ' Q' + Q(n - 5, (a + b) / 2) + ' ' + Q(n, a) + ' Z'; };
      const seg = i => { const a = A0 + i * STEP, b = a + STEP + 7, o = ro(i), n = ri(i), d = plate(i); return p(d, R, 9, K) + clip('mzp' + i, d, p('M' + Q(n - 14, a) + ' L' + Q(n + 26, a) + ' Q' + Q(n + 30, (a + b) / 2) + ' ' + Q(n + 24, b + 6) + ' L' + Q(n - 14, b + 6) + ' Z', RH) + p('M' + Q(n + 26, a) + ' L' + Q(n + 46, a) + ' Q' + Q(n + 50, (a + b) / 2) + ' ' + Q(n + 44, b + 6) + ' L' + Q(n + 24, b + 6) + ' Q' + Q(n + 30, (a + b) / 2) + ' ' + Q(n + 26, a) + ' Z', RL)
        + p('M' + Q(o + 14, b - 9) + ' Q' + Q((o + n) / 2, b - 2) + ' ' + Q(n - 14, b - 10) + ' L' + Q(n - 14, b + 9) + ' L' + Q(o + 14, b + 9) + ' Z', RD, 0, 'none', ' opacity=".8"') + ln('M' + Q(o - 13, a + 6) + ' Q' + Q(o - 5, (a + b) / 2) + ' ' + Q(o - 13, b - 10), RH, 6)) + p(d, 'none', 8, K); };
      const leg = (i) => { const a = A0 + 14 + i * STEP, n = ri(i); const d = 'M' + Q(n + 4, a - 7) + ' Q' + Q(n - 30, a - 4) + ' ' + Q(n - 34, a + 10) + ' Q' + Q(n - 14, a + 14) + ' ' + Q(n + 4, a + 8) + ' Z'; return p(d, RL, 7, K); };
      const HEAD = 'M' + Q(88, -166) + ' L' + Q(200, -167) + ' C40,196 32,236 44,278 L28,298 L50,300 L38,324 L62,322 L58,352 L104,372 C132,340 156,300 162,262 Z';
      const blade = (a, l, w) => g('translate(402 232) rotate(' + a + ')', p('M-14,-10 C' + l * .4 + ',' + -w + ' ' + l * .85 + ',' + -w * .9 + ' ' + l + ',-4 C' + l * .9 + ',' + w * .8 + ' ' + l * .4 + ',' + w * .9 + ' -14,10 Z', R, 9, K) + p('M' + l * .56 + ',' + -w * .72 + ' C' + l * .8 + ',' + -w * .7 + ' ' + l * .92 + ',-8 ' + (l - 7) + ',-3 C' + l * .86 + ',' + w * .55 + ' ' + l * .7 + ',' + w * .6 + ' ' + l * .56 + ',' + w * .66 + ' Q' + l * .66 + ',0 ' + l * .56 + ',' + -w * .72 + ' Z', RD) + ln('M4,0 H' + l * .72, RH, 5));
      const TAIL = [[-58, 104, 24], [58, 92, 24], [-30, 122, 25], [32, 112, 25], [0, 126, 20]];
      const BOWL = 'M6,332 C6,318 40,314 60,314 H440 C460,314 494,318 494,332 V352 C494,362 486,366 476,368 C472,430 446,476 410,500 L418,546 C400,556 372,556 356,546 L346,522 C300,532 200,532 154,522 L144,546 C128,556 100,556 82,546 L90,500 C54,476 28,430 24,368 C14,366 6,362 6,352 Z';
      const ANT = ['M56,316 C10,300 -26,220 6,120 C14,96 26,80 42,66', 'M60,300 C24,268 14,220 34,168'];
      const t1 = (f, e = '') => text(250, 402, 38, f, FN, 'JUEGO DE', fit(150) + e), t2 = (f, e = '') => text(250, 477, 80, f, FN, 'ESTRELLAS', fit(330) + e), t3 = (f, e = '') => text(250, 515, 33, f, FN, 'MAZATLÁN 1992', fit(214) + e);
      const sil = (c, w) => range(7, i => p(plate(i), c, w, c)) + p(HEAD, c, w, c) + ln(ANT[0], c, w + 9) + TAIL.map(([a, l, k]) => g('translate(402 232) rotate(' + a + ')', p('M-14,-10 C' + l * .4 + ',' + -k + ' ' + l * .85 + ',' + -k * .9 + ' ' + l + ',-4 C' + l * .9 + ',' + k * .8 + ' ' + l * .4 + ',' + k * .9 + ' -14,10 Z', c, w, c))).join('') + g('translate(0 30)', p(BOWL, c, w, c)) + dot(cx, cy + 20, 118, c);
      return box(-36, 4, 588, 604) + sil(K, 42) + sil(C, 26) + sil(K, 9)
        // the lime in the curl
        + dot(cx, cy + 34, 96, LD, 9, K) + dot(cx, cy + 34, 85, LH) + range(10, i => g('translate(' + cx + ' ' + (cy + 34) + ') rotate(' + (i * 36) + ')', p('M0,-9 C-10,-30 -24,-56 -20,-68 C-14,-78 14,-78 20,-68 C24,-56 10,-30 0,-9 Z', i % 2 ? L : LL, 4, LX) + ln('M-9,-62 L-3,-36 M6,-66 L3,-46', i % 2 ? LL : '#FFFFFF', 4)))
        // the shrimp
        + ln(ANT[1], K, 15) + ln(ANT[1], RL, 6) + ln(ANT[0], K, 17) + ln(ANT[0], R, 8)
        + range(6, i => leg(i + 1)) + TAIL.map(x => blade(...x)).join('') + range(7, i => seg(6 - i))
        + p(HEAD, R, 9, K) + clip('mzh', HEAD, p('M172,240 C156,250 120,270 104,380 L180,380 Z', RH) + p('M160,190 C132,240 108,280 88,372 L108,376 C120,320 144,280 172,250 Z', RL) + ln('M70,196 C52,226 50,256 60,288', RH, 7) + ln('M136,196 C112,232 112,256 124,284', RD, 7) + p('M58,352 L40,320 L66,326 L74,360 Z', RD)) + p(HEAD, 'none', 8, K)
        + dot(83, 296, 17, K) + dot(83, 296, 11, '#2B2030') + dot(78, 290, 5.5, '#FFFFFF')
        // the molcajete
        + g('translate(0 30)', p(BOWL, B, 10, K) + clip('mzb', BOWL, p('M0,300 H500 V338 H0 Z', BL) + p('M20,366 H150 C100,420 110,500 150,560 H60 Z', BL, 0, 'none', ' opacity=".55"') + p('M480,360 C450,440 430,480 350,560 H500 V360 Z', BD) + p('M20,366 H480 V380 H20 Z', BD)
          + [[60, 344, 6], [118, 352, 4], [186, 345, 5], [262, 352, 4], [330, 345, 6], [398, 353, 4], [452, 345, 5], [56, 398, 6], [84, 428, 4], [70, 456, 5], [106, 470, 6], [444, 400, 6], [424, 432, 4], [432, 462, 5], [398, 484, 5], [124, 402, 4], [148, 390, 5], [362, 392, 5], [386, 408, 4], [112, 526, 5], [388, 524, 5], [128, 502, 4], [370, 506, 4]].map(([x, y, r]) => dot(x, y, r, BD) + dot(x + 1.5, y + 2, r * .45, BH)).join('')
          + ln('M22,326 C60,321 440,321 478,326', BH, 6)) + ln('M24,368 C120,374 380,374 476,368', K, 7) + p(BOWL, 'none', 9, K)
        + t1(K, halo(K, 13)) + g('translate(0 4)', t2(K, halo(K, 17))) + t2(K, halo(K, 17)) + t3(K, halo(K, 12)) + t1(LL) + t2(C) + t3(RL)); } };

  // Non-Latin text as numeric references, so a page with no declared encoding cannot garble it.
  for (const l of Object.values(out)) { const draw = l.svg; l.svg = () => draw().replace(/[^\x00-\x7f]/g, c => `&#${c.codePointAt(0)};`); }
  return out;
};
