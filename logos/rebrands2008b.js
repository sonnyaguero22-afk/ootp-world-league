// 2008 rebrands: Mumbai, Dubai, Calcutta and Kinshasa. `data-edge` marks what the renderer trims to.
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
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const fit = w => ` textLength="${w}" lengthAdjust="spacingAndGlyphs"`;
  const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${n1(x)}" y="${n1(y)}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
  const onPath = (id, size, fill, fam, t, w, extra = '') => `<text font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}><textPath href="#${id}" startOffset="50%"${fit(w)}>${t}</textPath></text>`;
  const rad = a => a * Math.PI / 180;
  const P = q => q.map(n1).join(',');
  const mir = s => s + `<g transform="matrix(-1 0 0 1 500 0)">${s}</g>`;
  // a limb: a smooth line through [x, y, width] points, with a round end
  const line = pts => { const r = [], N = 12; for (let i = 0; i < pts.length - 1; i++) { const [a, b, c, d] = [pts[i - 1] || pts[i], pts[i], pts[i + 1], pts[i + 2] || pts[i + 1]]; for (let k = 0; k < N; k++) { const t = k / N; r.push([0, 1, 2].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t))); } } r.push(pts[pts.length - 1]);
    return r.map((q, i) => { const a = r[Math.max(0, i - 1)], b = r[Math.min(r.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return { x: q[0], y: q[1], w: q[2] / 2, nx: -(b[1] - a[1]) / l, ny: (b[0] - a[0]) / l }; }); };
  const side = (q, k) => P([q.x + q.nx * q.w * k, q.y + q.ny * q.w * k]);
  const tube = pts => { const L = line(pts), e = L[L.length - 1]; return 'M' + L.map(q => side(q, 1)).join(' L') + ` A${n1(e.w)},${n1(e.w)} 0 0 0 ${side(e, -1)} L` + L.slice().reverse().map(q => side(q, -1)).join(' L') + ' Z'; };
  const strip = (pts, a, b) => { const L = line(pts); return 'M' + L.map(q => side(q, a)).join(' L') + ' L' + L.slice().reverse().map(q => side(q, b)).join(' L') + ' Z'; };

  // ---------- Mumbai: the elephant who brings the rain, his trunk the S of the name ----------
  out['mumbai_monsoon_2008.png'] = { colors: ['#008253', '#E3B23C', '#FFFFFF'],
    about: "The trunk is the S. In Hindu myth the rain god Indra rides a white elephant, Airavata, who puts his trunk down into the water under the world, drinks, and sprays it up to the clouds to fall as rain. The Vishnu Purana gives him four tusks, and so does this badge, with storm clouds for ears. Mumbai has an elephant of its own as well: Elephanta, the island of cave temples in the harbor, got its name from the Portuguese, who found a great stone elephant near its shore. The stone elephant broke when the British tried to ship it away in the 1800s, was put back together in 1914, and stands outside the city's oldest museum. The gold cloth on his forehead says Mumbai in Marathi, मुंबई. The Indian Premier League opened in April 2008, and its bright new badges changed how a team in India was expected to look. That November gunmen attacked the railway terminus, hotels, a hospital and a Jewish center in the south of the city, and 166 people were killed.",
    svg: () => { const G = '#008253', GL = '#1FA874', GH = '#7FD8B0', GD = '#00583A', GX = '#003826', Y = '#E3B23C', YL = '#F6D47C', YH = '#FFF1BF', YD = '#A67414', K = '#06201A', W = '#FFFFFF', S1 = '#DCEBE4', S2 = '#A9C8BB', S3 = '#6E9788', FN = 'Britannic Bold, Arial Black';
      const HEAD = 'M250,-12 C222,-32 168,-24 142,16 C118,50 116,106 128,150 C136,184 160,206 178,236 C190,256 204,272 220,284 H280 C296,272 310,256 322,236 C340,206 364,184 372,150 C384,106 382,50 358,16 C332,-24 278,-32 250,-12 Z';
      const CL = [[96, 4, 62], [22, 0, 66], [-52, 44, 62], [-84, 116, 58], [-62, 188, 58], [4, 220, 60], [74, 226, 58], [120, 180, 60], [120, 90, 60], [30, 120, 96]];
      const cloud = (f, w, s) => CL.map(([x, y, r]) => dot(x, y, r, f, w, s)).join('');
      const T = [[250, 190, 118], [262, 262, 100], [256, 322, 82], [206, 366, 66], [204, 412, 60], [250, 440, 58], [296, 472, 56], [286, 526, 50], [236, 542, 42], [186, 520, 32]];
      const TR = tube(T);
      const TP1 = [[176, 232, 44], [122, 268, 40], [66, 262, 32], [22, 218, 20], [6, 170, 5]], TP2 = [[160, 200, 34], [122, 214, 30], [86, 200, 23], [62, 166, 14], [54, 134, 4]];
      const T1 = tube(TP1), T2 = tube(TP2);
      const nm = (f, e = '', dy = 0) => g(`translate(0 ${dy})`, text(34, 520, 232, f, FN, 'MON', fit(268) + e), text(468, 520, 232, f, FN, 'OON', fit(256) + e));
      const TAB = 'M118,548 H382 L364,622 H136 Z';
      const sil = (c, w) => mir(cloud(c, w, c) + p(T1, c, w, c)) + p(HEAD, c, w, c) + p(TR, c, w, c) + nm(c, halo(c, w)) + p(TAB, c, w, c);
      const swirl = (x, y, r, a) => { const d = 'M-34,14 C-40,-20 -8,-42 18,-28 C42,-14 34,20 10,20 C-10,20 -14,-4 2,-8 C10,-10 14,-2 10,4'; return g(`translate(${x} ${y}) rotate(${a}) scale(${r / 40})`, ln(d, GX, 15) + ln(d, GH, 6)); };
      const ear = cloud(K, 18, K) + CL.map(([x, y, r], i) => dot(x, y, r, i > 3 && i < 7 ? GD : i < 2 ? '#0A9462' : G)).join('') + CL.slice(0, 7).map(([x, y, r], i) => ln(`M${P([x + (r - 9) * Math.cos(rad(195 - i * 22)), y + (r - 9) * Math.sin(rad(195 - i * 22))])} A${r - 9},${r - 9} 0 0 1 ${P([x + (r - 9) * Math.cos(rad(290 - i * 26)), y + (r - 9) * Math.sin(rad(290 - i * 26))])}`, i > 3 ? G : GL, 9)).join('')
        + swirl(66, 60, 38, 0) + swirl(-34, 62, 34, -40) + swirl(-52, 138, 30, -80) + [[-98, 176], [-72, 206], [-40, 176], [-34, 222], [2, 206], [22, 240], [46, 218], [82, 240], [-6, 250]].map(([x, y]) => ln(`M${x + 7},${y - 15} L${x - 7},${y + 15}`, GH, 6)).join('');
      const tusk = (d, pts, id) => p(d, YH, 9, K) + clip(id, d, p(strip(pts, .1, 1.1), Y, 0, 'none', ' opacity=".55"') + p(strip(pts, -.55, -.25), W)) + p(d, 'none', 9, K);
      const eye = p('M150,150 C162,130 192,132 206,156 C196,172 166,172 150,150 Z', K, 6, K) + clip('mue', 'M154,151 C164,136 190,138 202,156 C192,168 168,166 154,151 Z', dot(182, 152, 17, Y) + dot(182, 152, 9, K)) + dot(178, 147, 4, W) + p('M138,130 C158,112 196,122 212,150 C192,136 164,132 144,142 Z', S3, 6, K);
      const CLOTH = 'M250,-12 C226,-28 192,-26 166,-10 C160,24 166,52 178,74 C190,80 196,86 200,98 C212,104 220,108 224,120 C236,128 244,136 250,152 C256,136 264,128 276,120 C280,108 288,104 300,98 C304,86 310,80 322,74 C334,52 340,24 334,-10 C308,-26 274,-28 250,-12 Z';
      return `<defs>${lin('muy', [[0, YH], [.42, YL], [.5, Y], [1, YD]])}</defs>` + box(-172, -96, 844, 744)
        + sil(K, 58) + sil(W, 42) + sil(K, 20)
        + mir(ear)
        // the name, cut from gold like the league badges of the day
        + nm(K, halo(K, 20), 7) + nm(GX, halo(GX, 9), 3) + nm('url(#muy)', halo(YH, 5))
        + p(TAB, G, 9, K) + ln('M132,558 H368', GL, 5) + text(250, 611, 60, W, FN, 'MUMBAI', fit(198))
        // head
        + p(HEAD, W, 10, K) + clip('muh', HEAD, mir(p('M110,20 C128,120 150,190 200,330 H120 V20 Z', S2) + p('M150,166 C176,196 206,196 216,170 C214,230 206,270 214,330 L180,300 L160,210 Z', S1) + ln('M152,186 C168,196 188,198 204,190', S3, 5)) + p('M340,-20 C372,60 350,170 300,320 H400 V-20 Z', S3, 0, 'none', ' opacity=".28"')) + p(HEAD, 'none', 10, K)
        + mir(tusk(T2, TP2, 'mu2') + tusk(T1, TP1, 'mu1') + p('M196,196 C176,196 160,212 160,232 C162,250 178,262 196,260 Z', Y, 7, K) + ln('M188,206 C176,210 170,220 170,232', YH, 5))
        + mir(eye)
        + p(CLOTH, Y, 9, K) + clip('muc', CLOTH, p('M250,160 H350 V-30 H250 Z', YD, 0, 'none', ' opacity=".35"') + ln(CLOTH, GD, 24) + dot(250, 108, 9, GD) + dot(250, 108, 4, YH)) + p(CLOTH, 'none', 9, K)
        + text(250, 68, 58, K, 'Nirmala UI', 'मुंबई', ' font-weight="700"' + halo(K, 2))
        // trunk
        + p(TR, W, 10, K) + clip('mut', TR, p(strip(T, -.1, 1.1), S1) + p(strip(T, .45, 1.1), S2) + line(T).filter((q, i) => i > 13 && i % 5 === 0).map(q => ln(`M${side(q, 1)} L${side(q, .1)}`, S3, 5)).join('') + p(strip(T, -.78, -.5), W)) + p(TR, 'none', 10, K)
        + p('M200,170 C214,196 286,196 300,170 C298,214 292,226 288,240 H212 C208,226 202,214 200,170 Z', W) + ln('M210,214 C232,226 268,226 290,214 M212,242 C234,254 270,254 294,242', S2, 5); } };

  // ---------- Dubai: the skyline is the falcon's wing ----------
  out['dubai_falcons_2008.png'] = { colors: ['#233F94', '#D8C18D', '#FFFFFF'],
    about: "The feathers are towers. In April 2008 the Burj Dubai, still unfinished, passed a television mast in North Dakota to become the tallest structure in the world, and it was one tower in a city full of cranes. The Falcons' new badge puts a whole skyline on one raised wing: spires, slanted roofs and a sail, none of them a real building. The name on the body is English; the big word below is Arabic, دبي, Dubai. The boom did not last. By the end of 2009 house prices in parts of the city had fallen by nearly half, and that November the state company Dubai World asked for time to pay its debts. Abu Dhabi stepped in with ten billion dollars, and when the tall tower opened in January 2010 it was named after Abu Dhabi's ruler, the Burj Khalifa.",
    svg: () => { const B = '#233F94', BL = '#4A6BC8', BH = '#A9BDF0', BD = '#152861', BX = '#0C1840', S = '#D8C18D', SL = '#EFE0B8', SH = '#FFF7E0', SD = '#A58A4E', K = '#080F2A', W = '#FFFFFF', FN = 'Eras ITC, Arial Black" font-weight="800';
      const BODY = 'M22,330 C24,268 80,228 150,238 C204,246 268,262 340,270 C430,280 500,284 566,276 L716,226 C736,262 742,306 736,346 L624,362 C560,394 420,436 300,440 C200,444 110,430 66,398 C40,380 22,360 22,330 Z';
      // tower feathers, back to front: [foot x, foot y, angle, length, width, top]
      const F = [[73, 262, 60, 'slant'], [61, 306, 62, 'step'], [49, 344, 66, 'sail'], [37, 384, 68, 'twin'], [25, 420, 68, 'slant'], [13, 452, 68, 'crown'], [1, 520, 74, 'spire'], [-12, 370, 66, 'step']].map(([a, l, w, t]) => [302, 322, a, l, w, t]);
      const top = { slant: (w, l) => `L${-w},${-l + 46} L${w},${-l}`, step: (w, l) => `L${-w},${-l + 62} H${-w * .62} V${-l + 34} H${-w * .26} V${-l} H${w * .26} V${-l + 34} H${w * .62} V${-l + 62} H${w}`, sail: (w, l) => `L${-w},${-l + 6} C${-w * .1},${-l + 14} ${w},${-l + 60} ${w},${-l + 120}`, twin: (w, l) => `L${-w},${-l + 26} L${-w * .55},${-l - 14} L${-w * .12},${-l + 38} H${w * .12} L${w * .55},${-l - 14} L${w},${-l + 26}`,
        spire: (w, l) => `L${-w},${-l + 210} H${-w * .72} V${-l + 140} H${-w * .42} V${-l + 78} H${-w * .16} L0,${-l - 24} L${w * .16},${-l + 78} V${-l + 110} H${w * .5} V${-l + 172} H${w * .78} V${-l + 236} H${w}`, crown: (w, l) => `L${-w},${-l + 40} C${-w},${-l + 10} ${-w * .3},${-l + 12} 0,${-l - 20} C${w * .3},${-l + 12} ${w},${-l + 10} ${w},${-l + 40}` };
      const D = ([, , , l, w, t]) => `M${-w / 4},-70 L${-w / 2},-170 ${top[t](w / 2, l)} V-170 L${w / 4},-70 Z`;
      const at = f => `translate(${f[0]} ${f[1]}) rotate(${f[2]})`;
      const wing = (c, w) => F.map(f => g(at(f), p(D(f), c, w, c))).join('');
      const ar = (f, e = '', dy = 0) => text(536, 556 + dy, 214, f, 'Dubai', 'دبي', ' font-weight="700" direction="rtl"' + e);
      const db = (f, e = '', dy = 0) => text(204, 566 + dy, 118, f, FN, 'DUBAI', fit(320) + e);
      const sil = (c, w) => wing(c, w) + p(BODY, c, w, c) + ar(c, halo(c, w + 8)) + db(c, halo(c, w));
      const tower = (f, i) => { const [, , , l, w] = f, d = D(f), h = w / 2, light = i % 2; return g(at(f), p(d, light ? B : BD, 9, K) + clip('dt' + i, d, p(`M${-h},60 V${-l - 40} H${-h * .18} V60 Z`, light ? BL : B) + range(Math.ceil(l / 17), k => ln(`M${-h},${-k * 17 - 6} H${h}`, light ? BD : BX, 3.4)) + ln(`M${-h * .18},60 V${-l - 30}`, light ? BH : BL, 4) + ln(d, S, 14)) + p(d, 'none', 7, K)); };
      const cov = (x, y, a, r, c, h) => g(`translate(${n1(x)} ${n1(y)}) rotate(${a})`, p(`M${-r},26 V${-r * .7} C${-r},${-r * 2} ${r},${-r * 2} ${r},${-r * .7} V26 Z`, c, 7, K) + ln(`M${-r * .5},10 V${-r * .7} C${-r * .5},${-r * 1.3} 0,${-r * 1.45} ${r * .15},${-r * 1.4}`, h, 5));
      const HD = 'M22,330 C24,268 80,228 150,238 C176,242 196,252 202,268 C190,300 196,350 176,400 C150,430 100,420 66,398 C40,380 22,360 22,330 Z';
      return `<defs><path id="dbn" d="M200,412 C330,424 470,404 640,350"/>${lin('dbs', [[0, SH], [.5, SL], [1, S]])}${lin('dbb', [[0, BL], [.5, B], [1, BD]])}</defs>` + box(-48, -248, 806, 922)
        + sil(K, 50) + sil(W, 35) + sil(K, 15)
        + F.map(tower).join('')
        + [[152, 26, 20], [112, 22, 16]].map(([q, rr], j) => F.map((f, i) => { const a = rad(f[2]); return cov(f[0] + q * Math.sin(a), f[1] - q * Math.cos(a), f[2], rr, (i + j) % 2 ? S : SL, SH); }).join('')).join('')
        // body
        + p(BODY, 'url(#dbb)', 10, K) + clip('dbo', BODY, p('M60,470 V400 C200,452 420,440 640,352 L720,372 V470 Z', BX) + ln('M612,250 Q628,304 618,370 M646,240 Q662,300 652,368 M680,228 Q696,296 688,362', S, 13) + ln('M722,214 Q748,280 742,360', S, 26) + ln('M560,292 L730,262 M566,330 L740,318', BX, 5)
          + ln('M150,250 C230,262 320,284 440,290 C520,294 570,288 610,276', BH, 6)) + p(BODY, 'none', 10, K)
        // head
        + clip('dbh', HD, p('M60,250 L130,300 C150,330 190,300 210,270 V440 H40 Z', W) + p('M176,440 C190,360 180,310 210,262 L160,290 C150,340 160,380 130,420 Z', S) + p('M14,220 H220 V276 C190,300 166,304 150,300 C124,296 112,304 100,316 C108,344 112,372 96,404 C78,392 72,360 74,326 L14,330 Z', B) + p('M74,326 C72,360 78,392 96,404 C108,372 108,344 100,316 Z', BD) + ln('M52,276 C84,246 130,244 178,256', BL, 9)) + p(HD, 'none', 10, K)
        + p('M24,322 C-2,322 -26,340 -28,372 C-30,390 -22,402 -14,408 C-10,388 6,380 26,382 C44,384 58,376 66,362 C72,346 64,326 48,322 Z', BD, 9, K) + p('M26,330 C6,332 -14,346 -18,370 C0,350 20,348 40,350 Z', BH) + p('M24,322 C36,318 60,322 68,336 C74,350 66,362 58,368 C50,354 38,338 24,322 Z', S, 7, K) + dot(47, 338, 4, K) + ln('M4,372 C24,364 44,368 60,372', K, 6)
        + dot(104, 306, 23, S, 7, K) + dot(102, 306, 14, K) + dot(96, 300, 5, W) + p('M70,286 C92,270 122,272 140,288 L138,300 C120,290 96,290 78,298 Z', BD, 7, K)
        + g('translate(0 6)', onPath('dbn', 122, K, FN, 'FALCONS', 392, halo(K, 14))) + onPath('dbn', 122, W, FN, 'FALCONS', 392)
        + ar(K, halo(K, 26), 7) + ar(BX, halo(BX, 12), 3) + ar('url(#dbs)', halo(SD, 4))
        + db(K, halo(K, 14), 5) + db(W); } };

  // ---------- Calcutta: the city's name in the tiger's stripes ----------
  out['calcutta_royal_bengals_2008.png'] = { colors: ['#E8792A', '#0F4D3A', '#FFFFFF'],
    about: "Read the stripes. In Bengali writing the letters hang down from a line along the top, as a tiger's stripes hang from his back, and on this tiger they spell কলকাতা, the city's own name for itself. It says Kolkata, not Calcutta: the Bengali on the club's crests of 1934 and 1978 is the same word. The city officially became Kolkata in English too from January 1, 2001, to match the way Bengalis say it. The club kept its old English name, as the University of Calcutta and the Calcutta High Court did. The first season of the Indian Premier League, in the spring of 2008, filled the country with new sports badges, and this is the Royal Bengals' answer: the whole animal, on the move.",
    svg: () => { const O = '#E8792A', OL = '#F7A052', OH = '#FFCF93', OD = '#B8501A', OX = '#7E300F', G = '#0F4D3A', GL = '#2C8265', GD = '#08301F', K = '#0A1B14', W = '#FFFFFF', C = '#FFF3DF', FN = 'Rockwell, Rockwell Extra Bold" font-weight="800';
      const BODY = 'M44,150 C52,104 96,88 150,92 C230,98 300,96 372,84 C436,74 494,96 508,150 C520,200 506,256 470,282 C420,300 380,290 330,284 C270,278 220,280 170,290 C110,306 60,280 46,230 C40,204 40,176 44,150 Z';
      const LG = { ff: [[440, 220, 104], [476, 300, 70], [500, 356, 54], [516, 402, 52]], hf: [[130, 220, 110], [160, 296, 72], [152, 350, 50], [168, 402, 50]], fn: [[404, 210, 120], [380, 296, 80], [348, 352, 60], [330, 404, 58]], hn: [[92, 210, 128], [66, 288, 86], [30, 344, 56], [30, 404, 54]] };
      const TL = [[70, 136, 40], [16, 118, 38], [-34, 78, 36], [-52, 20, 34], [-20, -28, 32], [28, -32, 28], [44, -4, 18]];
      const paw = (x, y) => `M${x - 34},${y + 22} C${x - 40},${y - 12} ${x + 16},${y - 26} ${x + 44},${y - 6} C${x + 66},${y + 4} ${x + 66},${y + 30} ${x + 50},${y + 30} H${x - 24} C${x - 32},${y + 30} ${x - 34},${y + 28} ${x - 34},${y + 22} Z`;
      const leg = (k, far) => { const L = LG[k], e = L[3], d = tube(L), pw = paw(e[0], e[1]); return p(d, far ? OD : O, 9, K) + clip('cl' + k, d, p(strip(L, .25, 1.1), far ? OX : OD, 0, 'none', ' opacity=".8"') + (far ? '' : p(strip(L, -1, -.45), OL)) + line(L).filter((q, i) => i > 13 && i % 7 === 1).map(q => { const a = [q.x + q.nx * q.w * 1.1, q.y + q.ny * q.w * 1.1]; return p(`M${P([a[0], a[1] - 9])} Q${P([q.x, q.y - 5])} ${P([q.x - q.nx * q.w * .45, q.y + 2])} Q${P([q.x, q.y + 8])} ${P([a[0], a[1] + 9])} Z`, K); }).join('')) + p(d, 'none', 9, K) + p(pw, far ? OL : C, 9, K) + ln(`M${e[0] + 16},${e[1] + 28} V${e[1] + 12} M${e[0] + 36},${e[1] + 28} V${e[1] + 14}`, K, 6); };
      const legSil = (c, w) => Object.values(LG).map(L => p(tube(L), c, w, c) + p(paw(L[3][0], L[3][1]), c, w, c)).join('');
      // head, facing us, drawn round 0,0
      const HD = 'M0,-92 C40,-94 74,-78 90,-46 C104,-30 112,-4 104,14 C112,34 100,58 80,68 C62,96 34,110 0,112 C-34,110 -62,96 -80,68 C-100,58 -112,34 -104,14 C-112,-4 -104,-30 -90,-46 C-74,-78 -40,-94 0,-92 Z';
      const EAR = 'M36,-78 C38,-116 74,-128 98,-108 C116,-90 110,-58 88,-38 Z';
      const m0 = s => s + `<g transform="matrix(-1 0 0 1 0 0)">${s}</g>`;
      const HT = 'translate(518 146) rotate(5) scale(1.12)';
      const headSil = (c, w) => g(HT, m0(p(EAR, c, w, c)) + p(HD, c, w, c));
      const head = g(HT, m0(p(EAR, O, 9, K) + p('M52,-80 C54,-102 76,-108 88,-96 C98,-84 94,-66 82,-54 Z', K) + p('M62,-78 C64,-92 78,-94 84,-86 C88,-78 84,-68 78,-62 Z', C)) + p(HD, O, 9, K)
        + clip('chd', HD, m0(p('M112,14 C90,8 74,22 66,40 C56,66 40,70 26,74 L0,112 H112 Z', C) + p('M18,-62 C40,-66 66,-54 74,-34 C58,-40 40,-36 24,-24 Z', C) + p('M0,-92 C14,-92 22,-84 26,-74 L6,-22 H0 Z', OL)
          + p('M106,-34 C88,-28 78,-22 66,-10 C82,-14 96,-14 112,-10 Z M112,4 C94,2 82,6 70,14 C86,14 98,18 112,24 Z M104,44 C90,34 80,34 70,38 C82,44 90,52 96,64 Z', K)
          + p('M46,-96 C44,-82 36,-72 22,-66 C36,-64 52,-68 64,-80 Z', K) + p('M0,-84 L14,-78 C12,-66 8,-60 0,-54 Z M0,-48 L10,-46 C8,-34 5,-28 0,-20 Z', K)))
        + p('M-20,-20 C-16,10 -28,28 -30,42 C-20,60 20,60 30,42 C28,28 16,10 20,-20 C10,-28 -10,-28 -20,-20 Z', OL) + p('M20,-20 C16,10 28,28 30,42 C20,50 10,50 0,50 V-26 C8,-26 14,-24 20,-20 Z', O)
        + p('M0,46 C-20,42 -50,46 -54,66 C-56,88 -26,96 0,84 C26,96 56,88 54,66 C50,46 20,42 0,46 Z', W, 6, K) + p('M-24,88 C-14,104 14,104 24,88 C14,92 6,90 0,84 C-6,90 -14,92 -24,88 Z', OX, 6, K)
        + p('M-24,34 C-14,28 14,28 24,34 C24,50 8,60 0,62 C-8,60 -24,50 -24,34 Z', '#D9727A', 6, K) + ln('M0,62 V82', K, 7) + m0(dot(24, 66, 3, K) + dot(36, 62, 3, K) + dot(34, 74, 3, K)
          + p('M18,-2 C26,-22 50,-28 66,-20 C64,-2 44,10 26,8 Z', K, 5, K) + p('M25,-2 C31,-15 47,-20 60,-16 C56,-3 42,4 29,3 Z', '#F9D65C') + dot(43, -8, 7.5, K) + dot(40, -11, 2.6, W) + p('M12,-8 C22,-32 50,-40 74,-28 C54,-28 32,-20 22,-2 Z', K)) + p(HD, 'none', 9, K));
      const ST = (f, e = '') => text(230, 226, 184, f, 'Nirmala UI', 'কলকাতা', ' font-weight="700"' + fit(304) + e);
      const nm = (f, e = '', dy = 0) => g(`translate(0 ${dy})`, onPath('can', 104, f, FN, 'ROYAL BENGALS', 640, e));
      const tail = tube(TL);
      const sil = (c, w) => p(tail, c, w, c) + p(BODY, c, w, c) + legSil(c, w) + headSil(c, w) + nm(c, halo(c, w)) + p('M40,300 H500 V440 H40 Z', c, w, c);
      return `<defs>${lin('cab', [[0, OL], [.35, O], [.8, O], [1, OD]])}<path id="can" d="M-70,524 Q270,500 610,524"/></defs>` + box(-108, -88, 780, 662)
        + sil(K, 50) + sil(W, 35) + sil(K, 15)
        + p('M40,300 H500 V440 H40 Z', GD) + [78, 100, 206, 228, 250, 272, 296, 420, 442, 464].map((x, i) => p(`M${x - 9},440 L${x - 4},${352 + (i * 37 % 41)} Q${x},${340 + (i * 37 % 41)} ${x + 4},${352 + (i * 37 % 41)} L${x + 9},440 Z`, i % 2 ? G : GL)).join('')
        + leg('ff', 1) + leg('hf', 1)
        + p(tail, O, 9, K) + clip('cat', tail, p(strip(TL, -1.1, -.2), OD) + line(TL).filter((q, i) => i > 6 && i % 9 === 0 && i < 60).map(q => ln(`M${side(q, 1.1)} L${side(q, -1.1)}`, K, 13)).join('') + dot(40, -12, 32, K)) + p(tail, 'none', 9, K)
        + p(BODY, 'url(#cab)', 10, K) + clip('cbo', BODY, p('M60,300 C150,250 330,262 470,300 V320 H40 Z', C) + ln('M70,118 C160,98 300,112 410,92', OH, 6))
        + leg('hn', 0) + leg('fn', 0)
        // the haunch and shoulder run into the legs
        + clip('cbj', BODY, p('M30,150 C40,108 90,96 156,102 C166,170 150,226 120,262 L40,270 Z', O) + p('M352,96 C420,76 500,92 510,160 L470,270 L350,262 C336,200 336,140 352,96 Z', O) + ln('M60,140 C70,116 90,108 110,106', OH, 6))
        + p('M46,142 C70,104 110,90 160,91 C230,96 300,96 372,83 C400,78 430,78 456,84 C436,100 412,110 392,114 H92 C74,116 58,126 46,142 Z', K)
        + ST(K, halo(K, 7))
        + p('M40,176 C54,196 70,206 86,208 C76,190 62,172 46,160 Z M44,214 C56,234 72,244 90,246 C78,228 64,212 50,200 Z', K)
        + head
        + nm(K, halo(K, 20), 7) + nm(G, halo(G, 11), 3) + nm(W); } };

  // ---------- Kinshasa: the chief's necklace of leopard's teeth ----------
  out['leopoldville_leopards_2008.png'] = { colors: ['#007A5E', '#F7D618'],
    about: "The K is cut from the skin, and the teeth hang round it. A necklace of leopard's teeth was not for everyone in the Congo: museum records from the Kasai say that only chiefs and their families could wear one, and the Kuba king wears his in full royal dress. Here it hangs in beads and teeth under the city's name, and makes the shape of the crest. The country had taken a new flag in 2006 and voted that year in its first free multiparty elections in more than forty years. But the war in the east had not ended. In the autumn of 2008 about 250,000 people fled the fighting in North Kivu, and on November 4 and 5 an estimated 150 were killed in the town of Kiwanja, most of them put to death by the rebels of Laurent Nkunda.",
    svg: () => { const G = '#007A5E', GL = '#23A382', GH = '#86D6BF', GD = '#00503E', GX = '#00332A', Y = '#F7D618', YL = '#FFE96B', YH = '#FFF8C4', YD = '#C79A0A', YX = '#8A6206', I1 = '#FFFBEA', I2 = '#EFE0B4', I3 = '#C9AD6C', K = '#071A15', BR = '#4A2A08', W = '#FFFFFF', FN = 'Gill Sans Ultra Bold, Arial Black';
      const PAN = 'M44,60 H456 C462,190 440,300 380,360 C340,396 290,412 250,416 C210,412 160,396 120,360 C60,300 38,190 44,60 Z';
      // the strand: a point on it and its outward direction, a from -1 to 1
      const pt = (a, o = 0) => { const t = rad(90 - a * 97), rx = 236, ry = 262, cx = 250, cy = 176; const x = cx + rx * Math.cos(t), y = cy + ry * Math.sin(t), nx = Math.cos(t) / rx, ny = Math.sin(t) / ry, l = Math.hypot(nx, ny); return [x + nx / l * o, y + ny / l * o, Math.atan2(ny, nx) * 180 / Math.PI - 90]; };
      const arc = o => `M${n1(18 - o)},56 L` + Array.from({ length: 61 }, (_, i) => P(pt(-1 + i / 30, o).slice(0, 2))).join(' L') + ` L${n1(482 + o)},56`;
      const NT = 17, TT = Array.from({ length: NT }, (_, i) => { const a = -.94 + i * 1.88 / (NT - 1); return { a, l: 74 + 74 * Math.pow(Math.cos(a * 1.45), 2), q: pt(a, 24) }; });
      const td = ({ a, l }) => { const w = 25, b = -a * 22; return `M${-w},-8 C${-w - 3},${l * .4} ${-w * .5 + b * .3},${l * .8} ${b},${l} C${w * .6 + b * .3},${l * .8} ${w + 3},${l * .4} ${w},-8 Z`; };
      const tat = t => `translate(${n1(t.q[0])} ${n1(t.q[1])}) rotate(${n1(t.q[2])})`;
      const teeth = (c, w) => TT.map(t => g(tat(t), p(td(t), c, w, c))).join('');
      const BAR = 'M-34,-44 H534 L552,66 Q250,98 -52,66 Z';
      const KP = 'M120,110 H236 V204 L300,110 H436 L334,232 L446,372 L318,398 L236,284 V384 L120,352 Z';
      const nm = (f, e = '', dy = 0) => g(`translate(0 ${dy})`, text(250, 52, 100, f, FN, 'KINSHASA', fit(520) + e));
      const lp = (f, e = '') => onPath('kis', 47, f, FN, 'LEOPARDS', 372, e);
      const sil = (c, w) => p(PAN, c, w, c) + teeth(c, w) + ln(arc(0), c, 62 + w) + p(BAR, c, w, c);
      // rosettes on the skin
      let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
      const ros = (x, y, r) => { const a0 = rnd() * 360, n = 3 + Math.floor(rnd() * 2); return dot(x, y, r * .8, '#D98E14') + range(n, i => { const a = rad(a0 + i * 360 / n), b = a + rad(360 / n - 34 - rnd() * 14); return ln(`M${P([x + r * Math.cos(a), y + r * .92 * Math.sin(a)])} A${n1(r)},${n1(r * .92)} 0 0 1 ${P([x + r * Math.cos(b), y + r * .92 * Math.sin(b)])}`, BR, r * .62); }); };
      const skin = range(9, j => range(10, i => ros(112 + i * 38 + (j % 2) * 19 + (rnd() - .5) * 8, 118 + j * 34 + (rnd() - .5) * 8, 10.5 + rnd() * 2.5)));
      const bead = (a, o, r, f) => { const [x, y] = pt(a, o); return dot(x, y, r, f, 4, K) + dot(x - r * .3, y - r * .35, r * .32, W); };
      return `<defs>${lin('kiy', [[0, YH], [.4, YL], [1, Y]])}${lin('kii', [[0, I2], [.35, I1], [1, I2]])}<path id="kis" d="${arc(17)}"/><radialGradient id="kig" gradientUnits="userSpaceOnUse" cx="250" cy="200" r="230"><stop offset="0" stop-color="${G}"/><stop offset="1" stop-color="${GX}"/></radialGradient></defs>` + box(-80, -72, 660, 732)
        + sil(K, 50) + sil(W, 35) + sil(K, 15)
        + p(PAN, 'url(#kig)', 9, K)
        + clip('kip', PAN, range(9, j => range(9, i => p(`M${26 + i * 56 + (j % 2) * 28},${60 + j * 40} l28,20 l-28,20 l-28,-20 Z M${26 + i * 56 + (j % 2) * 28},${70 + j * 40} l14,10 l-14,10 l-14,-10 Z`, GL, 0, 'none', ' opacity=".26" fill-rule="evenodd"'))))
        // teeth, the long ones in the middle
        + TT.map((t, i) => [t, i]).sort((a, b) => Math.abs(b[0].a) - Math.abs(a[0].a)).map(([t, i]) => g(tat(t), p(td(t), 'url(#kii)', 9, K) + clip('ko' + i, td(t), p(`M4,-10 C10,${t.l * .4} ${4 - t.a * 10},${t.l * .8} ${-t.a * 22},${t.l + 6} H60 V-10 Z`, I3, 0, 'none', ' opacity=".75"') + ln(`M-13,14 C-15,${t.l * .4} -9,${t.l * .6} ${-6 - t.a * 12},${t.l * .74}`, W, 6)) + p(td(t), 'none', 9, K))).join('')
        // the strand
        + ln(arc(0), K, 72, ' style="stroke-linecap:butt"') + ln(arc(0), GD, 54, ' style="stroke-linecap:butt"') + ln(arc(27), Y, 9) + ln(arc(-27), Y, 9)
        + range(5, i => [-1, 1].map(s => bead(s * (.985 - i * .083), 0, 13.5, i % 2 ? Y : W)).join(''))
        + lp(K, halo(K, 11)) + lp(W)
        // the K
        + g('translate(16 18) scale(.87)', p(KP, K, 40, K) + p(KP, YH, 22, K) + g('translate(7 9)', p(KP, YX, 9, K)) + p(KP, 'url(#kiy)', 8, K) + clip('kik', KP, skin + p('M120,352 L236,384 V360 L120,330 Z M318,398 L446,372 L430,352 L312,376 Z', YD, 0, 'none', ' opacity=".55"') + ln('M128,346 V118 H228 M304,118 H420', YH, 7)) + p(KP, 'none', 8, K))
        // the name
        + p(BAR, G, 10, K) + clip('kib', BAR, p('M-60,20 Q250,50 560,20 V110 H-60 Z', GD) + ln('M-28,-34 H528', GH, 6) + ln('M-46,58 Q250,90 546,58', Y, 8)) + p(BAR, 'none', 10, K)
        + nm(K, halo(K, 18), 6) + nm('url(#kiy)', halo(K, 6)); } };
  return out;
};
