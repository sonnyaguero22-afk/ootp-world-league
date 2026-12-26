// Malaysia's first World Baseball Classic crest (first worn in 2036), the 2040 Classic in Perth and the 2044 All-Star Game
// in San José. The World Series of 2044 is in series.js. `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none', extra = '') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
  const ell = (x, y, rx, ry, fill, w = 0, stroke = 'none', extra = '') => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(rx)}" ry="${n1(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const g = (t, ...s) => `<g transform="${t}">${s.join('')}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const rg = (id, stops, at = 'cx=".38" cy=".28" r=".85"') => `<radialGradient id="${id}" ${at}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</radialGradient>`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const fit = w => ` textLength="${w}" lengthAdjust="spacingAndGlyphs"`;
  const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${n1(x)}" y="${n1(y)}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
  const sil = (f, k, q = [50, 34, 14]) => f(k, q[0]) + f('#FFFFFF', q[1]) + f(k, q[2]);
  const mir = s => g('translate(500 0) scale(-1 1)', s), both = s => s + mir(s);
  const curve = (id, z, w, t, fam) => (c, k = '', dy = 0) => g(`translate(0 ${dy})`, `<text font-family="${fam}" font-size="${z}" fill="${c}" text-anchor="middle"${k}><textPath href="#${id}" startOffset="50%"${fit(w)}>${t}</textPath></text>`);

  // ---------- Malaysia: the bunga raya in the crescent ----------
  out['wbc_mas_2036.png'] = { colors: ['#D8101E', '#0A2F8F', '#FFD100', '#FFF6D8'],
    about: "Malaysia plays in the Classic for the first time in 2036, and this is its first crest. The flower is the bunga raya, a red hibiscus. Tunku Abdul Rahman, the first prime minister, declared it the national flower on July 28, 1960, and it has been on the country's arms since 1965, in the place where Singapore's part of the shield used to be. A hibiscus has a long column growing out of the middle with the pollen on it. On this one it is a baseball bat, with the grip wound in blue. The flower sits in the crescent from the flag, where a star with fourteen points would normally be. The yellow is the color of the Malay rulers, and there are nine of those.",
    svg: () => { const K = '#0C1233', R = '#D8101E', RL = '#FF5A4E', RD = '#8A0416', RX = '#5A0212', B = '#0A2F8F', BL = '#3F74E0', BD = '#061A54', Y = '#FFD100', YH = '#FFF5B0', YD = '#E08E00', YX = '#9A5600', C = '#FFF9EA';
      const cx = 250, cy = 108;
      // the flag's crescent, lying on its back: two circles, the inner one higher
      const CRES = 'M56,-9 A285,285 0 1 0 444,-9 A225,225 0 1 1 56,-9 Z';
      const PET = 'M0,8 C-26,-18 -52,-48 -76,-84 C-98,-112 -104,-150 -84,-176 C-74,-194 -58,-190 -48,-202 C-34,-216 -18,-204 0,-212 C18,-204 34,-216 48,-202 C58,-190 74,-194 84,-176 C104,-150 98,-112 76,-84 C52,-48 26,-18 0,8 Z';
      const at = (i, s) => g(`translate(${cx} ${cy}) rotate(${i * 72}) scale(.96)`, s), five = f => [2, 3, 1, 4, 0].map(i => at(i, f(i))).join('');
      const BAT = 'M-9,0 L-10,-96 C-12,-136 -27,-168 -28,-214 V-268 C-28,-296 28,-296 28,-268 V-214 C27,-168 12,-136 10,-96 L9,0 Z', BT = 'translate(250 108) rotate(36)';
      const ST = [[-1, -150, 30], [1, -150, 30], [-1, -178, 34], [1, -178, 34], [-1, -206, 34], [1, -206, 34], [-1, -234, 34], [1, -234, 34]];
      const TIP = [-52, -26, 0, 26, 52];
      const stam = f => ST.map(([s, y, l]) => f(s, y, l)).join(''), tip = f => TIP.map(a => g(`translate(0 -262) rotate(${a})`, f())).join('');
      const all = (c, w) => p(CRES, c, w, c) + dot(cx, 105, 225, c, w, c) + five(() => p(PET, c, w, c)) + g(BT, p(BAT, c, w, c) + p('M-62,-160 L-60,-262 L-46,-316 L0,-332 L46,-316 L60,-262 L62,-160 L0,-120 Z', c, w, c) + stam((s, y, l) => dot(s * (24 + l), y - 16, 9, c, w, c)) + tip(() => dot(0, -62, 12, c, w, c)));
      const vein = range(7, i => { const a = (i - 3) * 9.5; return g(`rotate(${a})`, ln(`M0,-52 C${(i - 3) * 2},-100 ${(i - 3) * -1},-140 0,${-184 + Math.abs(i - 3) * 9}`, i % 2 ? RL : RD, 5, ' opacity=".6"')); });
      const petal = i => p(PET, 'url(#ms36p)', 10, K) + clip('ms36c' + i, PET, p('M0,8 C26,-18 52,-48 76,-84 C98,-112 104,-150 84,-176 L60,-190 C74,-130 40,-60 0,8 Z', RX, 0, 'none', ' opacity=".34"') + vein + p('M0,10 L-34,-62 L-14,-54 L0,-86 L14,-54 L34,-62 Z', RX)) + ln('M-80,-122 C-88,-146 -78,-168 -62,-176', '#FFFFFF', 8, ' opacity=".75"');
      const wd = curve('ms36a', 108, 404, 'MALAYSIA', 'Britannic" font-weight="700');
      return `<defs><radialGradient id="ms36p" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="215"><stop offset="0" stop-color="${RX}"/><stop offset=".3" stop-color="#B00818"/><stop offset=".68" stop-color="${R}"/><stop offset="1" stop-color="${RL}"/></radialGradient>`
        + lin('ms36y', [[0, YH], [.35, '#FFDF3C'], [.75, Y], [1, YD]]) + lin('ms36b', [[0, '#8E4A12'], [.28, '#FFE2A0'], [.55, '#EDB45A'], [1, '#8E4A12']], 'x1="0" y1="0" x2="1" y2="0"') + rg('ms36d', [[0, BL], [.6, B], [1, BD]], 'cx=".5" cy=".5" r=".55"')
        + `<path id="ms36a" d="M-60,130 A310,310 0 0 0 560,130"/></defs>` + sil(all, K, [46, 32, 14])
        + dot(cx, 105, 225, 'url(#ms36d)', 10, K) + clip('ms36e', 'M25,105 A225,225 0 0 1 475,105 A225,225 0 0 1 25,105 Z', range(28, i => g(`translate(250 105) rotate(${i * 360 / 28})`, p('M-9,-250 L0,-120 L9,-250 Z', BL, 0, 'none', ' opacity=".6"'))))
        + p(CRES, 'url(#ms36y)', 12, K) + ln('M14,76 C-10,150 -8,236 26,310', '#FFFFFF', 10, ' opacity=".9"') + ln('M500,120 C516,190 508,256 478,318', YD, 9, ' opacity=".8"')
        + five(petal)
        + g(BT, stam((s, y, l) => ln(`M${s * 14},${y + 10} Q${s * 30},${y + 4} ${s * (24 + l)},${y - 16}`, K, 15)) + tip(() => ln('M0,-8 V-62', K, 17)) + stam((s, y, l) => ln(`M${s * 14},${y + 10} Q${s * 30},${y + 4} ${s * (24 + l)},${y - 16}`, YH, 6) + dot(s * (24 + l), y - 16, 10, Y, 5, K)) + tip(() => ln('M0,-8 V-62', '#FF8A7A', 7) + dot(0, -62, 12, R, 6, K) + dot(-3, -66, 3.5, '#FFFFFF')),
          p(BAT, 'url(#ms36b)', 9, K), ln('M-12,-200 V-256', '#FFFFFF', 7, ' opacity=".8"'), ln('M8,-150 C16,-180 18,-210 18,-250', '#B06A1E', 4), range(4, i => ln(`M-9,${-34 - i * 15} L9,${-42 - i * 15}`, B, 6)))
        + wd(K, halo(K, 17), 5) + wd(K, halo(K, 17)) + wd(C)
        + box(-42, -204, 584, 698); } };

  // ---------- Perth: the red-tailed black cockatoo ----------
  out['classic_2040.png'] = { colors: ['#E4231F', '#20263C', '#FFC94A', '#FFF9EA'],
    about: "Perth holds the Classic in 2040, the fourth one in Australia after Sydney in 1924, Melbourne in 1956 and Brisbane in 2000. It won the vote in 2034 in three rounds, 57 to 33 over Guadalajara in the last. The bird is a forest red-tailed black cockatoo, which lives in the southwest corner of Western Australia and nowhere else. The Noongar people call it the karrak, which is roughly what it says, and the suburb of Karrakatta is said to be named for its hill. Its favorite food is the seed of the marri tree, which comes inside a hard round nut, and it has the beak for the job. It has lately been turning up in the suburbs in greater numbers, though it is still a threatened bird. Only the males have solid red panels in the tail. This one has found something the size of a very good nut, and it has 108 stitches.",
    svg: () => { const K = '#0B0D18', B = '#262D47', BL = '#54628F', BH = '#A9B8E0', BD = '#141828', R = '#E4231F', RL = '#FF6B45', RD = '#970D16', Y = '#FFC94A', YH = '#FFF0B8', C = '#FFF9EA', GR = '#8A90A2', FN = 'Berlin Sans FB" font-weight="700';
      const FX = 250, FY = 110, N = 11, W = 12.6, rad = a => a * Math.PI / 180, pt = (r, a) => `${n1(FX + r * Math.sin(rad(a)))},${n1(FY + r * Math.cos(rad(a)))}`;
      const fth = a => `M${pt(60, a - W / 2)} L${pt(366, a - W / 2)} A43,43 0 0 0 ${pt(366, a + W / 2)} L${pt(60, a + W / 2)} Z`;
      const seg = (a, r0, r1) => `M${pt(r0, a - W / 2)} L${pt(r1, a - W / 2)} A${r1},${r1} 0 0 0 ${pt(r1, a + W / 2)} L${pt(r0, a + W / 2)} A${r0},${r0} 0 0 1 ${pt(r0, a - W / 2)} Z`;
      const AS = Array.from({ length: N }, (_, i) => (i - (N - 1) / 2) * W);
      const BODY = 'M250,-84 C336,-84 388,-10 388,84 C388,170 338,232 250,250 C162,232 112,170 112,84 C112,-10 164,-84 250,-84 Z';
      const HEAD = 'M184,-164 C216,-204 300,-204 334,-150 C360,-104 352,-46 330,-14 C290,20 214,16 188,-30 C172,-70 168,-130 184,-164 Z';
      const UP = 'M206,-168 C150,-182 98,-148 94,-98 C92,-68 104,-48 114,-30 C126,-44 134,-60 152,-66 C176,-72 200,-76 214,-92 Z', LOW = 'M144,-60 C146,-34 170,-20 198,-30 L212,-80 C188,-74 162,-70 144,-60 Z';
      const CR = [[-30, 112], [-12, 140], [6, 158], [24, 164], [42, 156], [60, 138], [78, 112]];
      const cf = l => `M-22,8 C-34,${-l * .5} -26,${-l * .9} -8,${-l} C22,${-l * .94} 34,${-l * .5} 22,8 Z`, crest = f => CR.map(([a, l], i) => g(`translate(${240 + i * 9} ${-146 + i * 4}) rotate(${a})`, f(cf(l), l))).join('');
      const WING = 'M354,-40 C404,-10 428,70 418,150 C412,196 392,232 366,262 C356,226 336,200 330,150 C322,80 326,0 354,-40 Z';
      const BX = 96, BY = 26, BR = 60;
      const all = (c, w) => AS.map(a => p(fth(a), c, w, c)).join('') + [BODY, HEAD, UP, LOW, WING].map(d => p(d, c, w, c)).join('') + mir(p(WING, c, w, c)) + crest(d => p(d, c, w, c)) + dot(BX, BY, BR, c, w, c);
      const wing = p(WING, 'url(#cl40w)', 10, K) + clip('cl40g', WING, range(5, i => ln(`M${336 + i * 4},${10 + i * 44} q26,34 86,8`, BL, 6)) + range(4, i => ln(`M${352 + i * 17},150 L${352 + i * 9},270`, K, 5))) + ln('M362,-18 C394,16 408,60 406,110', BH, 7, ' opacity=".8"');
      const st = s => range(7, i => { const a = (-54 + i * 18) * Math.PI / 180, x = BX + s * (86 - 58 * Math.cos(a)), y = BY + 58 * Math.sin(a); return ln(`M${n1(x)},${n1(y)} l${n1(-s * 9)},-6 M${n1(x)},${n1(y)} l${n1(s * 9)},-6`, R, 4); }) + ln(`M${BX + s * 48},${BY - 44} Q${BX + s * 8},${BY} ${BX + s * 48},${BY + 44}`, R, 3.6);
      const arc = (id, r) => `<path id="${id}" d="M${FX - r},${FY} A${r},${r} 0 0 0 ${FX + r},${FY}"/>`;
      const TOES = ['M150,76 C140,52 118,36 88,36', 'M156,84 C136,78 112,76 84,82'];
      const toe = TOES.map(d => ln(d, K, 33)).join('') + ln('M168,150 C176,122 170,100 152,82', K, 44) + ln('M168,150 C176,122 170,100 152,82', GR, 27) + TOES.map(d => ln(d, GR, 17)).join('') + ln('M146,66 C136,50 118,40 96,34', '#D5DAE6', 5) + p('M96,24 C78,20 62,28 56,44 C68,42 82,48 92,48 Z M92,70 C74,68 58,80 54,96 C68,92 82,96 90,94 Z', '#2B2F3E', 7, K) + range(3, i => ln(`M${158 + i * 3},${104 + i * 14} q10,4 20,0`, '#5B6175', 4));
      const t1 = curve('cl40a', 50, 420, 'WORLD BASEBALL', FN), t2 = curve('cl40b', 134, 540, 'CLASSIC', FN), t3 = curve('cl40c', 58, 520, 'PERTH 2040', FN);
      return '<defs>' + lin('cl40w', [[0, BL], [.4, B], [1, BD]]) + rg('cl40b1', [[0, BL], [.5, B], [1, BD]], 'cx=".45" cy=".3" r=".75"') + lin('cl40k', [[0, '#C6CCDA'], [.4, '#767D92'], [1, '#343A4C']]) + rg('cl40z', [[0, '#FFFFFF'], [.6, C], [1, '#C9BEA6']]) + lin('cl40y', [[0, '#FFFFFF'], [.5, '#FFF3C4'], [1, Y]])
        + `<radialGradient id="cl40r" gradientUnits="userSpaceOnUse" cx="${FX}" cy="${FY}" r="322"><stop offset=".56" stop-color="${RD}"/><stop offset=".72" stop-color="${R}"/><stop offset="1" stop-color="${RL}"/></radialGradient>` + arc('cl40a', 200) + arc('cl40b', 306) + arc('cl40c', 372) + '</defs>' + sil(all, K)
        + AS.map((a, i) => p(fth(a), i % 2 ? B : '#1C2238', 8, K) + (i === (N - 1) / 2 ? '' : '') + p(seg(a, 206, 322), 'url(#cl40r)', 6, K) + ln(`M${pt(212, a)} L${pt(316, a)}`, RD, 4, ' opacity=".7"') + ln(`M${pt(332, a - 4)} L${pt(380, a - 3)}`, BL, 4, ' opacity=".7"')).join('')
        + crest(d => p(d, 'url(#cl40w)', 9, K)) + crest((d, l) => ln(`M-6,${-l * .3} C-10,${-l * .55} -4,${-l * .76} 4,${-l * .86}`, BH, 5, ' opacity=".75"'))
        + p(BODY, 'url(#cl40b1)', 10, K) + clip('cl40h', BODY, range(5, r => range(7, i => ln(`M${130 + i * 40 + (r % 2) * 20},${30 + r * 38} q18,24 36,0`, BL, 5, ' opacity=".85"'))))
        + wing + mir(wing.replace(/cl40g/g, 'cl40m'))
        + p(HEAD, 'url(#cl40b1)', 10, K) + clip('cl40i', HEAD, range(4, r => range(5, i => ln(`M${236 + i * 26 + (r % 2) * 13},${-66 + r * 22} q11,15 22,0`, BL, 4, ' opacity=".8"'))))
        + p('M198,-186 C230,-206 300,-200 326,-160 C290,-172 236,-170 204,-150 Z', B) + ln('M214,-180 C246,-196 290,-190 314,-168', BH, 6, ' opacity=".6"')
        + dot(BX, BY, BR, 'url(#cl40z)') + clip('cl40j', `M${BX - BR},${BY} A${BR},${BR} 0 0 1 ${BX + BR},${BY} A${BR},${BR} 0 0 1 ${BX - BR},${BY} Z`, st(1) + st(-1)) + dot(BX, BY, BR, 'none', 10, K)
        + p(LOW, '#4A5064', 8, K) + p(UP, 'url(#cl40k)', 10, K) + ln('M118,-112 C126,-140 154,-156 184,-152', '#FFFFFF', 8, ' opacity=".75"') + dot(190, -140, 5, K)
        + dot(236, -112, 27, '#6B7288', 7, K) + dot(236, -112, 16, '#3A1C12', 4, K) + dot(230, -118, 6, '#FFFFFF')
        + toe
        + t1(K, halo(K, 13)) + t1('url(#cl40y)'.replace('url(#cl40y)', YH))
        + t2(K, halo(K, 21), 5) + t2(K, halo(K, 21)) + t2(C)
        + t3(K, halo(K, 12)) + t3(Y)
        + box(-114, -314, 728, 838); } };

  // ---------- San José: the jade bird ----------
  out['allstar_2044.png'] = { colors: ['#2F9E74', '#0E4A3A', '#A8E6C4', '#FFF6DC'],
    about: "San José hosts the 2044 All-Star Game for the first time. The bird is made of jade, and there are a great many more like it in the Museo del Jade, which has been called the largest collection of American jade in the world. The museum began in 1977 on the eleventh floor of the national insurance office, and has had its own building on the Plaza de la Democracia since 2014. Pieces like this were made in Costa Rica from about the first century to the fifth. The carver started with a stone ax and turned the top of it into a bird, with a crest and a long beak, and left the blade as it was. They were worn as pendants. Nobody has found any jade in the ground in Costa Rica, and the nearest known source is in Guatemala, so somebody carried it a long way. This one is the logo's own and copies no piece in the museum. Juego de Estrellas is All-Star Game.",
    svg: () => { const K = '#06201C', J = '#2F9E74', JL = '#6FD3A4', JH = '#D6FBE4', JD = '#12634A', JX = '#0A3D30', C = '#FFF9E4', FN = 'Franklin Gothic Heavy';
      const BLADE = 'M70,168 H430 C436,290 452,390 480,486 C400,548 340,566 250,566 C160,566 100,548 20,486 C48,390 64,290 70,168 Z';
      const TORSO = 'M116,40 H384 C424,46 446,74 446,112 V152 C446,170 436,178 420,178 H80 C64,178 54,170 54,152 V112 C54,74 76,46 116,40 Z';
      const EAR = 'M44,-84 H122 V34 H44 C32,34 24,26 24,14 V-64 C24,-76 32,-84 44,-84 Z';
      const HEAD = 'M112,-104 C112,-124 124,-134 144,-134 H356 C376,-134 388,-124 388,-104 V24 C388,48 372,58 350,58 H150 C128,58 112,48 112,24 Z';
      const CREST = 'M126,-122 C92,-140 88,-196 126,-212 C150,-222 172,-212 182,-196 C184,-240 214,-262 250,-262 C286,-262 316,-240 318,-196 C328,-212 350,-222 374,-212 C412,-196 408,-140 374,-122 Z';
      const PARTS = [CREST, BLADE, TORSO, EAR, HEAD];
      // the necklace: beads along a loop, and the cloth it lies on
      const Q = [[58, 118], [-112, 30], [-70, -340], [250, -340]], bz = t => [0, 1].map(k => (1 - t) ** 3 * Q[0][k] + 3 * (1 - t) ** 2 * t * Q[1][k] + 3 * (1 - t) * t * t * Q[2][k] + t ** 3 * Q[3][k]);
      const LOOP = 'M58,118 C-112,30 -70,-340 250,-340 C570,-340 612,30 442,118 Z', NB = 13, BEADS = Array.from({ length: NB }, (_, i) => { const t = (i + .35) / (NB - .65), a = bz(t), b = bz(Math.min(1, t + .01)), c = bz(t - .01); return [a[0], a[1], Math.atan2(b[1] - c[1], b[0] - c[0]) * 180 / Math.PI, i % 2]; });
      const bead = ([x, y, a, k]) => g(`translate(${n1(x)} ${n1(y)}) rotate(${n1(a)})`, k ? p('M-22,-13 H22 V13 H-22 Z', 'url(#as44j)', 7, K) + ln('M-14,-6 H14', '#FFFFFF', 4, ' opacity=".8"') : dot(0, 0, 18, 'url(#as44n)', 7, K) + dot(-5, -6, 4.5, '#FFFFFF'));
      const all = (c, w) => p(LOOP, c, w + 38, c) + PARTS.map(d => p(d, c, w, c)).join('') + mir(p(EAR, c, w, c));
      const cut = (d, w = 9) => ln(d, JX, w) + g('translate(2.5 4)', ln(d, JH, 3, ' opacity=".75"'));
      const hole = (x, y, r) => dot(x, y, r + 5, JH, 0, 'none', ' opacity=".6"') + dot(x, y, r, K) + p(`M${x - r + 3},${y + 3} A${r - 3},${r - 3} 0 0 0 ${x + r - 3},${y + 3} A${r},${r * .8} 0 0 1 ${x - r + 3},${y + 3} Z`, JD);
      const cloud = (id, d, list) => clip(id, d, list.map(([x, y, a, b, r, c, o]) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" transform="rotate(${r} ${x} ${y})" fill="${c}" opacity="${o}" filter="url(#as44f)"/>`).join(''));
      const wd = (y, z, w, t, o, f = C) => { const q = (c, k = '', dy = 0, dx = 0) => text(250 + dx, y + dy, z, c, FN, t, fit(w) + k); return q(JH, halo(JH, o + 5), 3) + q(JX, halo(JX, o)) + q(f); };
      const eye = both(dot(178, -48, 45, 'url(#as44e)', 9, JX) + dot(178, -48, 28, JL, 7, JX) + hole(178, -48, 12) + ln('M146,-66 C152,-80 166,-86 178,-86', '#FFFFFF', 6, ' opacity=".8"'));
      const wing = both(range(4, i => cut(`M${84 + i * 26},${166 - i * 3} C${78 + i * 26},${128 - i * 6} ${96 + i * 26},${92 - i * 4} ${136 + i * 22},${78}`, 8)));
      return '<defs>' + lin('as44j', [[0, JL], [.4, J], [1, JD]]) + rg('as44b', [[0, '#7FDDB0'], [.45, J], [1, JD]], 'cx=".35" cy=".25" r=".95"') + rg('as44e', [[0, JH], [.6, JL], [1, J]]) + lin('as44l', [[0, JH], [1, JL]]) + lin('as44r', [[0, J], [1, JX]])
        + rg('as44n', [[0, '#FFE3A0'], [.5, '#E0A33C'], [1, '#8A4E12']]) + rg('as44t', [[0, '#C2502A'], [.55, '#8A2C18'], [1, '#4A120E']], 'cx=".5" cy=".5" r=".55"') + '<filter id="as44f" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter></defs>' + sil(all, K)
        + p(LOOP, 'url(#as44t)') + ln(LOOP, K, 12) + both(BEADS.map(bead).join(''))
        + p(CREST, 'url(#as44j)', 11, K) + cloud('as44c', CREST, [[250, -240, 40, 12, 0, JH, .8], [300, -170, 60, 16, -30, JX, .4]]) + cut('M182,-196 C184,-170 192,-150 206,-138 M318,-196 C316,-170 308,-150 294,-138') + hole(250, -202, 13) + both(ln('M118,-176 C118,-190 128,-198 142,-198', '#FFFFFF', 7, ' opacity=".85"')) + ln('M212,-222 C220,-236 236,-242 250,-242', '#FFFFFF', 7, ' opacity=".85"')
        + both(p(EAR, 'url(#as44j)', 11, K) + dot(72, -24, 29, 'url(#as44e)', 7, JX) + hole(72, -24, 11) + ln('M42,-66 H100', '#FFFFFF', 6, ' opacity=".7"'))
        + p(BLADE, 'url(#as44b)', 11, K) + cloud('as44d', BLADE, [[120, 250, 120, 18, -24, JH, .55], [420, 330, 120, 24, -40, JX, .5], [330, 220, 90, 12, -24, '#CFF7DC', .4], [90, 470, 110, 22, 18, JX, .4], [300, 520, 170, 14, 0, JH, .5]])
        + p('M20,486 C48,478 60,480 78,484 C170,512 330,512 422,484 C440,480 452,478 480,486 C400,548 340,566 250,566 C160,566 100,548 20,486 Z', 'url(#as44l)', 0, 'none', ' opacity=".75"') + ln('M30,484 C60,478 70,482 78,484 C170,512 330,512 422,484 C430,482 440,478 470,484', JX, 4, ' opacity=".6"') + p(BLADE, 'none', 11, K) + ln('M96,206 C90,280 72,350 46,410', '#FFFFFF', 10, ' opacity=".7"')
        + p(TORSO, 'url(#as44j)', 11, K) + cloud('as44g', TORSO, [[130, 70, 80, 12, -10, JH, .5], [380, 150, 80, 16, -10, JX, .5]]) + wing
        + p(HEAD, 'url(#as44b)', 11, K) + cloud('as44h', HEAD, [[180, -112, 80, 8, 0, JH, .7], [350, 20, 60, 20, -30, JX, .5]]) + cut('M130,-104 H370', 7)
        + eye
        + p('M212,-92 H288 L276,20 L250,128 L224,20 Z', 'url(#as44j)', 10, JX) + p('M212,-92 H250 V128 L224,20 Z', 'url(#as44l)') + p('M250,-92 H288 L276,20 L250,128 Z', 'url(#as44r)') + p('M212,-92 H288 L276,20 L250,128 L224,20 Z', 'none', 9, K) + ln('M250,-88 V108', JH, 4) + both(dot(233, -62, 5, JX))
        + wd(256, 66, 250, 'JUEGO DE', 15) + wd(364, 108, 346, 'ESTRELLAS', 19) + wd(454, 64, 376, 'SAN JOSÉ 2044', 14, '#FFE9A6')
        + box(-60, -364, 620, 936); } };

  return out;
};
