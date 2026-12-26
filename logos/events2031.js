// Event logos drawn ahead for 2028 to 2031: the World Baseball Classic of 2028 in Charlotte and the All-Star Game of
// 2031 in Bangalore (the World Series of 2031 is in series.js). `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none', extra = '') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const g = (t, ...s) => `<g transform="${t}">${s.join('')}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const rg = (id, stops, at = 'cx=".38" cy=".28" r=".85"') => `<radialGradient id="${id}" ${at}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</radialGradient>`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const fit = w => ` textLength="${w}" lengthAdjust="spacingAndGlyphs"`;
  const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${n1(x)}" y="${n1(y)}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
  const onPath = (id, size, fill, fam, t, w, extra = '') => `<text font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}><textPath href="#${id}" startOffset="50%"${fit(w)}>${t}</textPath></text>`;
  const sil = (f, k, q = [50, 34, 14]) => f(k, q[0]) + f('#FFFFFF', q[1]) + f(k, q[2]);
  // points and outward normals along cubic curves: [[x0,y0], [c1, c2, end], ...]
  const along = (start, segs, k = 40) => { const o = []; let a = start; segs.forEach(([b, c, d]) => { for (let i = 0; i < k; i++) { const t = i / k, u = 1 - t;
    const q = [0, 1].map(m => u * u * u * a[m] + 3 * u * u * t * b[m] + 3 * u * t * t * c[m] + t * t * t * d[m]), v = [0, 1].map(m => u * u * (b[m] - a[m]) + 2 * u * t * (c[m] - b[m]) + t * t * (d[m] - c[m])), l = Math.hypot(...v) || 1; o.push([q[0], q[1], v[1] / l, -v[0] / l]); } a = d; });
    let s = 0; return o.map((q, i) => { if (i) s += Math.hypot(q[0] - o[i - 1][0], q[1] - o[i - 1][1]); return [...q, s]; }); };

  // ---------- Charlotte: the Venus flytrap ----------
  out['classic_2028.png'] = { colors: ['#6DB33F', '#C2185B', '#FFD24A', '#16301A'],
    about: "Charlotte holds the Classic in 2028, the third host in the United States after Los Angeles in 1932 and Baltimore in 1984. It won the vote of 2022 in three rounds, by 50 to 37 over Johannesburg at the end. The mark is the best glove in the state. The Venus flytrap grows wild in one place on earth, the wet, sandy savannas of the Carolina coast within about 75 miles of Wilmington, and since 2005 it has been North Carolina's official carnivorous plant. Charlotte is up-country, too far inland for wild ones, but the university's botanical gardens keep a courtyard full of them. The inside of a trap has a few trigger hairs. One light touch usually does nothing. A second one soon after, and the leaf shuts in about a tenth of a second, which is quick enough for a line drive.",
    svg: () => { const K = '#10240F', GR = '#5FA834', GL = '#A9DB5A', GH = '#E4F7A8', GD = '#2C6420', M = '#C2185B', ML = '#F0528A', MD = '#7A0A38', Y = '#FFD24A', YH = '#FFF4B8', YD = '#E08E14', C = '#FFFBEF', W = '#FFFFFF', R = '#D22B2B', FN = 'Showcard Gothic';
      const S0 = [262, 420], SEG = [[[256, 300], [278, 170], [330, 84]], [[366, 22], [448, 8], [506, 62]], [[566, 122], [560, 250], [492, 326]], [[430, 394], [350, 418], [262, 420]]];
      const LOBE = `M${S0} ` + SEG.map(s => `C${s.join(' ')}`).join(' ') + ' Z';
      const IN = 'M284,392 C282,296 304,186 350,106 C380,56 446,46 490,88 C536,136 530,240 470,304 C420,360 352,390 284,392 Z';
      const A = along(S0, SEG), from = A[42][4], to = A[121][4];
      // the teeth, along the outer rim, each bent back over the mouth
      const TEETH = Array.from({ length: 11 }, (_, i) => { const s = from + (to - from) * i / 10, q = A.find(a => a[4] >= s), [x, y, nx, ny] = q, L = 66 - Math.abs(i - 5) * 2.4, tx = ny, ty = -nx, b = 12, up = -.22;
        const e = [x + nx * L + tx * L * up, y + ny * L + ty * L * up - 8], m = [x + nx * L * .55, y + ny * L * .55];
        const j = [-nx * 12, -ny * 12];
        return `M${n1(x + tx * b + j[0])},${n1(y + ty * b + j[1])} Q${n1(m[0] + tx * 9)},${n1(m[1] + ty * 9)} ${n1(e[0])},${n1(e[1])} Q${n1(m[0] - tx * 9)},${n1(m[1] - ty * 9)} ${n1(x - tx * b + j[0])},${n1(y - ty * b + j[1])} Z`; });
      const mir = s => g('translate(500 0) scale(-1 1)', s), both = s => mir(s) + s;
      const LEAF = 'M250,404 C330,398 470,412 500,452 C520,500 420,590 330,628 C296,642 268,652 250,672 C232,652 204,642 170,628 C80,590 -20,500 0,452 C30,412 170,398 250,404 Z';
      const BX = 250, BY = 112, BR = 98;
      const GAP = 'M250,150 L330,120 V400 H170 V120 Z', all = (c, w) => p(GAP, c, w, c) + both(TEETH.map(d => p(d, c, w, c)).join('') + p(LOBE, c, w, c)) + p(LEAF, c, w, c) + dot(BX, BY, BR, c, w, c);
      const veins = range(9, i => { const a = -1.5 + i * .19; return ln(`M292,384 Q${n1(292 + 150 * Math.cos(a) - 16)},${n1(384 + 170 * Math.sin(a))} ${n1(292 + 330 * Math.cos(a))},${n1(384 + 360 * Math.sin(a))}`, MD, 4, ' opacity=".55"'); });
      const pores = [[372, 120], [414, 92], [456, 108], [492, 150], [500, 200], [430, 140], [392, 170], [462, 168], [352, 170], [474, 226]].map(([x, y]) => dot(x, y, 6, '#FF9DBE', 0, 'none', ' opacity=".85"')).join('');
      const hair = [[402, 214, 424, 176], [440, 236, 470, 204], [370, 200, 376, 152]].map(([x, y, a, b]) => ln(`M${x},${y} L${a},${b}`, K, 12) + ln(`M${x},${y} L${a},${b}`, YH, 5)).join('');
      const lobe = TEETH.map(d => p(d, 'url(#cl28t)', 7, K)).join('') + p(LOBE, 'url(#cl28g)', 9, K) + ln('M344,86 C378,36 446,24 494,70 C520,96 532,130 532,168', GH, 7) + p(IN, 'url(#cl28m)', 6, GD) + clip('cl28i', IN, veins + pores);
      const seam = s => { const cx = BX + s * 128, r = 86, pt = (a, q) => [cx - s * q * Math.cos(a), BY + q * Math.sin(a)]; return ln(`M${pt(-1.05, r).map(n1)} A${r},${r} 0 0 ${s > 0 ? 0 : 1} ${pt(1.05, r).map(n1)}`, R, 4.5) + range(9, i => { const a = -.84 + i * .2, q = pt(a, r); return [-1, 1].map(z => ln(`M${q.map(n1)} L${pt(a - .11, r + z * 13).map(n1)}`, R, 5.5)).join(''); }); };
      const wb = (f, e = '', dy = 0) => g(`translate(0 ${dy})`, onPath('cl28a', 47, f, FN, 'WORLD BASEBALL', 380, e));
      const cc = (f, e = '', dy = 0) => g(`translate(0 ${dy})`, onPath('cl28b', 118, f, FN, 'CLASSIC', 484, e));
      return `<defs>${lin('cl28t', [[0, GH], [.5, GL], [1, GR]])}${lin('cl28g', [[0, GL], [.45, GR], [1, GD]])}${rg('cl28m', [[0, '#FF86AC'], [.35, ML], [.7, M], [1, MD]], 'cx=".55" cy=".3" r=".8"')}${lin('cl28l', [[0, GR], [.5, '#3F8428'], [1, '#235419']])}${lin('cl28y', [[0, YH], [.45, Y], [1, YD]])}${rg('cl28b0', [[0, W], [.6, C], [1, '#D9C9AE']])}<clipPath id="cl28c"><circle cx="${BX}" cy="${BY}" r="${BR}"/></clipPath><path id="cl28a" d="M20,272 Q250,306 480,272"/><path id="cl28b" d="M-20,372 Q250,414 520,372"/></defs>`
        + sil(all, K) + p(LEAF, 'url(#cl28l)', 9, K) + clip('cl28k', LEAF, range(5, i => ln(`M250,${440 + i * 44} Q${370},${430 + i * 40} ${520},${370 + i * 46} M250,${440 + i * 44} Q130,${430 + i * 40} -20,${370 + i * 46}`, GD, 5, ' opacity=".6"')) + ln('M250,400 V680', GD, 7, ' opacity=".6"')) + ln('M18,462 C20,500 100,570 176,606', GL, 6)
        + p(GAP, 'url(#cl28l)', 6, K) + both(lobe) + dot(BX, BY, BR, 'url(#cl28b0)', 9, K) + `<g clip-path="url(#cl28c)">${seam(-1)}${seam(1)}</g>` + ln('M182,72 C192,54 206,42 224,36', W, 9) + both(hair)
        + wb(K, halo(K, 19), 3) + wb(C)
        + cc(K, halo(K, 26), 6) + cc(K, halo(K, 20)) + cc('url(#cl28y)')
        + text(250, 502, 66, K, FN, 'CHARLOTTE', fit(364) + halo(K, 14)) + text(250, 502, 66, C, FN, 'CHARLOTTE', fit(364)) + text(250, 576, 72, K, FN, '2028', fit(168) + halo(K, 14)) + text(250, 576, 72, 'url(#cl28y)', FN, '2028', fit(168))
        + box(-90, -74, 680, 774); } };

  // ---------- Bangalore: the lacquered rocking horse ----------
  out['allstar_2031.png'] = { colors: ['#D7261E', '#F7B71D', '#1E8A4C', '#1F4FA3'],
    about: "Bangalore hosts the 2031 All-Star Game for the first time, and the invitation rocks. About 60 kilometers down the road to Mysore is Channapatna, which calls itself Gombegala Ooru, the town of toys. The workshops there turn soft pale wood on a lathe, press a stick of colored lacquer against it while it spins so that the friction melts the color on, and polish it with a leaf until it shines. The story credits Tipu Sultan, who ruled Mysore in the late 1700s, with bringing craftsmen from Persia to teach the work, though some say he only found the town its Persian customers. Rocking horses are among the things it makes. This one has its bands of lacquer, a mane and tail of turned beads, a star on its shoulder and the city's name in Kannada, ಬೆಂಗಳೂರು, on its side.",
    svg: () => { const K = '#2A1210', RD = '#8E1210', R = '#D7261E', RL = '#FF6A4D', Y = '#F7B71D', YH = '#FFF0A8', YD = '#C9780E', G = '#1E8A4C', GL = '#5CC97F', GD = '#0D4F2A', B = '#1F4FA3', BL = '#6A9CF0', BD = '#122E66', C = '#FFF7E3', W = '#FFFFFF', WD = '#F0CE94', FN = '&quot;Bauhaus 93&quot;';
      const HEAD = 'M226,214 C232,120 214,26 176,-26 L160,-78 L130,-34 C94,-24 66,2 42,36 L-4,86 C-22,110 -8,146 24,144 C52,142 72,124 100,122 C98,160 88,188 72,206 C92,236 118,214 136,236 C154,254 178,222 196,238 C214,246 226,232 226,214 Z';
      const BODY = 'M70,170 C70,146 88,140 110,140 H400 C436,140 462,166 462,212 C462,258 436,284 400,284 H110 C88,284 70,278 70,254 Z';
      const ROCK = 'M-44,372 C-62,366 -78,388 -66,410 C40,560 460,560 566,410 C578,388 562,366 544,372 C400,452 100,452 -44,372 Z';
      const PLANK = 'M84,322 H416 V392 H84 Z';
      const LEG = 'M-26,-10 H26 L24,40 H30 V58 H22 L17,150 H-17 L-22,58 H-30 V40 H-24 Z', L1 = 'translate(118 276) rotate(13)', L2 = 'translate(386 276) rotate(-13)';
      const mane = [[186, -34, 23], [208, 0, 25], [224, 38, 26], [235, 78, 27], [241, 120, 27]], tail = [[474, 186, 25], [508, 208, 25], [530, 242, 23], [538, 280, 21], [532, 314, 18]];
      const star = (x, y, r, k = .46) => 'M' + Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * k : r; return `${n1(x + q * Math.cos(a))},${n1(y + q * Math.sin(a))}`; }).join(' L') + ' Z';
      const all = (c, w) => [HEAD, BODY, ROCK, PLANK].map(d => p(d, c, w, c)).join('') + g(L1, p(LEG, c, w, c)) + g(L2, p(LEG, c, w, c)) + [...mane, ...tail].map(q => dot(...q, c, w, c)).join('');
      const bead = ([x, y, r], i) => dot(x, y, r, `url(#as31${'rygb'[i % 4]}o)`, 8, K) + ln(`M${n1(x - r * .5)},${n1(y - r * .15)} Q${n1(x - r * .4)},${n1(y - r * .5)} ${n1(x)},${n1(y - r * .55)}`, W, 5);
      const bands = [[56, 46, R], [102, 12, Y], [114, 20, G], [134, 10, Y], [366, 10, Y], [376, 20, G], [396, 12, Y], [408, 70, B]].map(([x, w, c]) => `<rect x="${x}" y="130" width="${w}" height="164" fill="${c}"/>`).join('') + ln('M102,136 V290 M114,136 V290 M134,136 V290 M144,136 V290 M366,136 V290 M376,136 V290 M396,136 V290 M408,136 V290', K, 4);
      const leg = t => g(t, p(LEG, 'url(#as31l)', 9, K), p('M-30,40 H30 V58 H-30 Z', Y, 5, K), ln('M-21,80 H21 M-20,96 H20', K, 4), p('M-21,82 H21 L20,95 H-20 Z', G), ln('M-10,-2 V34 M-9,64 V76', RL, 7));
      const word = (f, e = '', dy = 0) => g(`translate(0 ${dy})`, onPath('as31p', 76, f, FN, 'ALL-STAR GAME', 480, e));
      const ob = (id, a, b, c) => rg(id, [[0, a], [.5, b], [1, c]]);
      return `<defs>${ob('as31ro', RL, R, RD)}${ob('as31yo', YH, Y, YD)}${ob('as31go', GL, G, GD)}${ob('as31bo', BL, B, BD)}${lin('as31l', [[0, RD], [.35, R], [1, RD]], 'x1="0" y1="0" x2="1" y2="0"')}${lin('as31h', [[0, '#FFFFFF'], [.35, C], [1, WD]], 'x1="0" y1="0" x2=".7" y2="1"')}${lin('as31k', [[0, YH], [.4, Y], [1, YD]])}${lin('as31s', [[0, RL], [.5, R], [1, RD]])}${lin('as31n', [[0, GL], [.4, G], [1, GD]])}<linearGradient id="as31v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF" stop-opacity=".35"/><stop offset=".3" stop-color="#FFF" stop-opacity="0"/><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#200" stop-opacity=".5"/></linearGradient><path id="as31p" d="M-40,436 Q250,556 540,436"/></defs>` + sil(all, K) + p('M126,294 H374 V312 H126 Z M110,402 H390 V416 Q250,430 110,416 Z', W)
        + tail.slice().reverse().map((q, i) => bead(q, i)).join('')
        + p(PLANK, 'url(#as31n)', 9, K) + leg(L1) + leg(L2)
        + p(BODY, R, 0) + clip('as31c', BODY, bands + `<rect x="50" y="130" width="430" height="164" fill="url(#as31v)"/>` + ln('M250,160 H352 M414,160 H428', W, 9, ' opacity=".85"')) + p(BODY, 'none', 10, K)
        + mane.map(bead).join('') + p(HEAD, 'url(#as31h)', 10, K)
        + p('M4,78 L40,40 C56,66 58,98 46,132 C40,138 30,143 20,142 C-6,142 -18,110 4,78 Z', 'url(#as31bo)', 6, K) + ln('M44,40 C62,68 62,102 50,136', Y, 8) + dot(16, 98, 6, K) + ln('M-2,124 Q14,126 28,116', K, 5)
        + p('M134,-26 C100,-14 82,2 66,26 M0,0', 'none') + ln('M52,60 C84,74 120,74 214,58', K, 20) + ln('M54,60 C84,74 120,74 212,58', R, 10)
        + dot(104, 26, 15, W, 6, K) + dot(101, 27, 8, K) + ln('M84,4 Q104,-8 124,6', K, 6) + p('M158,-58 L166,-24 L146,-24 Z', RL, 4, K)
        + p(star(154, 150, 56), 'url(#as31k)', 9, K) + p('M154,94 L154,150 L167,132 Z M207,133 L154,150 L175,157 Z M187,195 L154,150 L154,176 Z M121,195 L154,150 L133,157 Z M101,133 L154,150 L141,132 Z', YD, 0, 'none', ' opacity=".55"')
        + `<text x="300" y="248" font-family="Nirmala UI" font-weight="700" font-size="50" fill="${YH}" text-anchor="middle"${fit(114)}${halo(K, 9)}>ಬೆಂಗಳೂರು</text>`
        + text(250, 374, 48, C, FN, 'BANGALORE 203<tspan dx="-7">1</tspan>', fit(228) + halo(K, 8))
        + p(ROCK, 'url(#as31k)', 10, K) + ln('M-46,388 C96,468 404,468 546,388', R, 6) + ln('M-50,412 C70,536 430,536 550,412', R, 6)
        + word(K, halo(K, 17), 4) + word(C)
        + box(-86, -98, 672, 640); } };

  return out;
};
