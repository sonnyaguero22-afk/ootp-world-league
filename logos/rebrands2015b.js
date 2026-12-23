// 2015: new marks for Tel Aviv, Copenhagen and Matsuyama, and the All-Star Game in Hiroshima.
// `data-edge` marks what the renderer trims to.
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
  // points along a smooth curve through the given ones
  const curve = (pts, k = 14) => { const o = [], q = i => pts[Math.max(0, Math.min(pts.length - 1, i))]; for (let i = 0; i < pts.length - 1; i++) { const [a, b, c, d] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; for (let j = 0; j < k; j++) { const t = j / k; o.push([0, 1].map(m => .5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t * t + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t * t * t))); } } return o.concat([pts[pts.length - 1]]); };
  // a trunk, arm, branch or horn: a tube of changing width along a curve; at(t, off) is a point on or beside its middle
  const tube = (pts, w) => { const c = curve(pts), N = c.length - 1, W = t => { const x = t * (w.length - 1), i = Math.min(w.length - 2, Math.floor(x)); return w[i] + (w[i + 1] - w[i]) * (x - i); };
    const nor = i => { const a = c[Math.max(0, i - 1)], b = c[Math.min(N, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; };
    const at = (t, off = 0) => { const i = Math.round(t * N), n = nor(i), r = W(i / N) / 2; return [c[i][0] + n[0] * off * r, c[i][1] + n[1] * off * r]; };
    const T = c.map((_, i) => i / N), r = w[w.length - 1] / 2;
    const d = 'M' + T.map(t => P(at(t, 1))).join(' L') + ` A${n1(r)},${n1(r)} 0 0 0 ${P(at(1, -1))} L` + T.slice().reverse().map(t => P(at(t, -1))).join(' L') + ' Z';
    const side = (off, a = 0, b = 1) => 'M' + T.filter(t => t >= a && t <= b).map(t => P(at(t, off))).join(' L');
    const rib = (t, a, b, bow = .02) => `M${P(at(t, a))} Q${P(at(Math.min(1, t + bow), (a + b) / 2))} ${P(at(t, b))}`;
    return { d, at, side, rib }; };
  const at = (x, y, r, a) => [x + r * Math.cos(rad(a)), y + r * Math.sin(rad(a))];
  const star5 = (x, y, q, k = .45, tilt = 0) => 'M' + range(10, i => (i ? ' L' : '') + P(at(x, y, i % 2 ? q * k : q, -90 + tilt + i * 36))) + ' Z';
  const range2 = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  const onPathY = (id, size, fill, fam, t, w, extra, dy) => g(`translate(0 ${dy})`, onPath(id, size, fill, fam, t, w, extra));

  // the sticker outline: the same shapes three times, dark, light, dark
  const sil = (f, k, c = '#FFFFFF', q = [50, 34, 14]) => f(k, q[0]) + f(c, q[1]) + f(k, q[2]);

  // ---------- Tel Aviv: the sabra cut open ----------
  out['tel_aviv_sabras_2015.png'] = { colors: ['#1F5FA8', '#E8743B', '#FFFFFF', '#FFEA01'],
    about: "Thorny outside, sweet inside: that is what a sabra is, both the prickly pear and the person born in the country, and in 2015 the club finally cut one open to show the second half. The fruit ripens through the summer and is full of small hard seeds. Two pads of the cactus stand behind the slice with more fruit on top. Across it is the club's name in Hebrew, צברים, Sabras, read from right to left. 1953 is the club's first year.",
    svg: () => { const B = '#1F5FA8', BD = '#174A86', BL = '#4C8BD0', K = '#0B2447', O = '#E8743B', OD = '#B9501F', OL = '#F79A63', W = '#FFFFFF', Y = '#FFEA01', FH = 'Arial Black, Arial', FL = 'Rockwell Extra Bold, Rockwell';
      const oval = (rx, ry, y = 262) => `M250,${y - ry} C${250 + rx * .62},${y - ry} ${250 + rx},${y - ry * .5} ${250 + rx},${y + ry * .04} C${250 + rx},${y + ry * .62} ${250 + rx * .56},${y + ry} 250,${y + ry} C${250 - rx * .56},${y + ry} ${250 - rx},${y + ry * .62} ${250 - rx},${y + ry * .04} C${250 - rx},${y - ry * .5} ${250 - rx * .62},${y - ry} 250,${y - ry} Z`;
      const OUT = oval(200, 244), IN = oval(144, 188);
      const PADL = 'M0,130 C-60,128 -116,54 -112,-34 C-108,-112 -52,-150 4,-148 C66,-146 112,-104 110,-26 C108,60 58,130 0,130 Z', PT = s => `translate(${250 + s * 186} 322) rotate(${s * 27})`, pad = (c, w) => [1, -1].map(s => g(PT(s), p(PADL, c, w, c), [-46, 44].map(x => p(bud(x), c, w, c) + p(`M${x - 18},-204 L${x - 20},-218 H${x + 20} L${x + 18},-204 Z`, c, w, c)).join(''))).join('');
      const bud = x => `M${x - 20},-124 C${x - 40},-160 ${x - 30},-196 ${x - 18},-204 H${x + 18} C${x + 30},-196 ${x + 40},-160 ${x + 20},-124 Z`;
      // the scar at the top where the flower fell, with its rim of little buds
      const crown = [-52, -26, 0, 26, 52].map(d => `M${250 + d - 15},36 C${250 + d * 1.25 - 16},14 ${250 + d * 1.3 - 6},-2 ${250 + d * 1.4},-14 C${250 + d * 1.3 + 8},-2 ${250 + d * 1.25 + 16},14 ${250 + d + 15},36 Z`);
      const all = (c, w) => [OUT, ...crown].map(d => p(d, c, w, c)).join('') + pad(c, w) + nm(c, halo(c, w + 4));
      const nm = (f, e = '', dy = 0) => text(250, 326 + dy, 172, f, FH, 'צברים', fit(452) + ' font-weight="900" direction="rtl"' + e);
      const spine = (x, y, a, c, k = 1) => g(`translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${k})`, ln('M0,0 V-17 M0,0 L-9,-13 M0,0 L9,-13', c, 5));
      const seed = (x, y, a, k = 1) => g(`translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${k})`, p('M0,-15 C9,-8 11,6 0,13 C-11,6 -9,-8 0,-15 Z', K), ln('M-3,-5 C-5,0 -4,4 -2,7', BL, 3));
      const ring = (n, rx, ry, k, o = 0) => range(n, i => { const a = rad(360 / n * (i + o)), x = 250 + rx * Math.cos(a), y = 262 + ry * Math.sin(a); return seed(x, y, a * 180 / Math.PI + 90, k); });
      const padArt = s => g(PT(s), [-46, 44].map(x => p(bud(x), O, 8, K) + ln(`M${x - 14},-190 C${x - 24},-176 ${x - 24},-160 ${x - 18},-146`, OL, 6) + ln(`M${x + 8},-178 v12 M${x + 14},-150 v12`, K, 5) + p(`M${x - 18},-204 L${x - 22},-222 L${x - 8},-213 L${x},-226 L${x + 8},-213 L${x + 22},-222 L${x + 18},-204 Z`, Y, 6, K)).join(''), p(PADL, B, 9, K), clip('tlvp' + (s > 0 ? 'r' : 'l'), PADL, p('M-120,140 C10,120 80,40 104,-60 L130,-60 V150 H-120 Z', BD) + ln('M-94,10 C-104,-70 -58,-128 4,-130', BL, 12)), [[-62, -72], [0, -92], [62, -70], [-80, -8], [-28, -30], [30, -30], [82, -4], [-56, 44], [0, 28], [56, 46]].map(([x, y]) => spine(x, y, 0, Y, .85)).join(''));
      return `<defs><radialGradient id="tlvf"><stop offset="0" stop-color="#FFE9A8"/><stop offset=".45" stop-color="#FFC05A"/><stop offset="1" stop-color="#F58A3C"/></radialGradient>${lin('tlvo', [[0, OL], [.5, O], [1, OD]])}<path id="tlva" d="M86,250 C86,20 414,20 414,250"/><path id="tlvb" d="M112,372 C160,508 340,508 388,372"/></defs>` + box(-114, -36, 728, 568) + sil(all, K)
        + padArt(1) + padArt(-1)
        + crown.map((d, i) => p(d, i % 2 ? O : OL, 8, K)).join('')
        + p(OUT, 'url(#tlvo)', 10, K) + clip('tlvc', OUT, ln(oval(188, 232), OL, 8) + [[62, 240], [62, 330], [438, 240], [438, 330]].map(([x, y]) => spine(x + (x < 250 ? 10 : -10), y, x < 250 ? -80 : 80, K, .8)).join(''))
        + p(IN, '#FFF3D2', 8, K) + p(oval(130, 174), 'url(#tlvf)')
        + clip('tlvi', oval(130, 174), range(40, i => { const a = rad(i * 9); return ln(`M${n1(250 + 40 * Math.cos(a))},${n1(262 + 52 * Math.sin(a))} L${n1(250 + 126 * Math.cos(a))},${n1(262 + 170 * Math.sin(a))}`, i % 2 ? '#FFD98C' : '#F07B30', 3, ' opacity=".6"'); })) + ring(16, 100, 142, 1) + ring(11, 66, 98, .9, .5)
        + onPath('tlva', 62, W, FL, 'TEL AVIV', 330, halo(K, 13)) + onPath('tlvb', 46, W, FL, '1953', 120, halo(K, 12))
        + nm(K, halo(K, 30), 9) + nm(K, halo(K, 28)) + nm(W, halo(W, 14)) + nm(B) + clip('tlvn', 'M-40,170 H540 V250 H-40 Z', nm(BL)) ; } };

  // ---------- Copenhagen: the hammer ----------
  out['copenhagen_vikings_2015.png'] = { colors: ['#B5121B', '#1B2A49', '#FFFFFF'],
    about: "Short handle, heavy head, no argument. In the spring of 2014 a man with a metal detector found a small bronze pendant at Købelev on the island of Lolland, made in the tenth century. More than a thousand like it are known, and scholars had long taken them for Thor's hammer, though not everyone was sure. This one had runes on it, read as “hmar x is”: this is a hammer. A year later the club from the Danish capital hung up a hammer of its own, on a pendant's ring, with a laced grip, a head in the red and white of the flag, and the city's name in Danish.",
    svg: () => { const R = '#B5121B', RD = '#7E0B12', RL = '#DE4850', N = '#1B2A49', NL = '#3E5688', NH = '#8398C4', K = '#0C1428', W = '#FFFFFF', S = '#E3E8F0', SD = '#A8B3C6', FN = 'Franklin Gothic Heavy, Arial Black';
      const HEAD = 'M4,250 L170,238 H330 L496,250 L526,410 L340,458 L250,500 L160,458 L-26,410 Z';
      const INN = 'M32,276 L190,264 H310 L468,276 L491,386 L328,430 L250,466 L172,430 L9,386 Z';
      const SH = 'M172,250 L186,70 H314 L328,250 Z';
      const CAP = 'M188,40 H312 C330,40 336,52 336,66 V96 H164 V66 C164,52 170,40 188,40 Z', COL = 'M146,220 H354 L366,264 H134 Z';
      const loop = 'M250,-44 a48,48 0 1 1 -.1,0 Z', hole = 'M250,-18 a21,21 0 1 1 -.1,0 Z';
      const all = (c, w) => [HEAD, SH, CAP, COL, loop].map(d => p(d, c, w, c)).join('');
      // a leather grip, laced crosswise down the shaft
      const lace = (c, w) => range(3, i => { const y = 98 + i * 44, a = 62 + i * 4; return ln(`M${250 - a},${y} L${250 + a + 3},${y + 44}`, c, w); }) + range(3, i => { const y = 98 + i * 44, a = 62 + i * 4; return ln(`M${250 + a},${y} L${250 - a - 3},${y + 44}`, c, w); });
      const nm = (f, e = '', dy = 0) => text(250, 372 + dy, 104, f, FN, 'VIKINGS', fit(410) + e);
      return `<defs>${lin('cphs', [[0, W], [.5, S], [1, SD]])}${lin('cphr', [[0, RL], [.35, R], [1, RD]])}</defs>` + box(-54, -72, 608, 600) + sil(all, K)
        + p(loop, 'url(#cphs)', 9, K) + p(hole, W, 8, K) + ln('M216,2 C220,-16 232,-26 250,-29', W, 7)
        + p(SH, N, 9, K) + clip('cphp', SH, p('M180,250 L194,70 H214 L202,250 Z', NL) + lace(K, 19) + lace(S, 9)) + p(SH, 'none', 9, K)
        + p(CAP, 'url(#cphs)', 9, K) + ln('M184,71 H322', N, 11, ' stroke-dasharray="1 20"')
        + p(HEAD, 'url(#cphs)', 10, K) + ln('M16,263 L180,251 H320 L484,263', W, 7) + p(INN, 'url(#cphr)', 8, K)
        + clip('cphi', INN, ln('M42,289 L192,277 H308 L458,289', RL, 7))
        + p(COL, 'url(#cphs)', 9, K) + ln('M164,243 H342', N, 11, ' stroke-dasharray="1 20"')
        + nm(K, halo(K, 20), 7) + nm(K, halo(K, 16)) + nm(W) + text(250, 418, 42, W, FN, 'KØBENHAVN', fit(196) + halo(K, 9)); } };

  // ---------- Matsuyama: the white-eye and the mikan ----------
  out['matsuyama_mandarins_2015.png'] = { colors: ['#F08300', '#1E6B3A', '#FFFFFF'],
    about: "The mejiro is a small green bird named for the white ring around its eye: me is eye, jiro is white. It has a sweet tooth, and people in Japan put out a mikan in winter to bring one to the garden. In Ehime it has come to the right place. The prefecture was second in the country for mikan in 2013, behind only Wakayama. Here it leans over half a fruit, drawn a good deal bigger than life, and has already decided to stay. The script is the kind a Japanese baseball shirt wears, and under it is the city's name, 松山, Matsuyama.",
    svg: () => { const O = '#F08300', OD = '#C25A00', OL = '#FFAE45', OH = '#FFD08A', G = '#1E6B3A', GL = '#5DA63C', GH = '#A9D466', K = '#0B2E19', W = '#FFFFFF', C = '#FFF6E2', Y = '#F6DC55', FN = 'Brush Script MT', FJ = 'Yu Gothic, Meiryo, sans-serif';
      const CX = 220, CY = 300, RR = 208, DISC = r => `M${CX - r},${CY} a${r},${r} 0 1 1 ${2 * r},0 a${r},${r} 0 1 1 ${-2 * r},0 Z`;
      const BODY = 'M212,128 C206,84 236,46 284,42 C330,38 352,62 392,66 C440,70 474,58 498,36 C500,92 470,150 408,172 C352,192 290,190 252,178 C230,170 216,152 212,128 Z';
      const TAIL = 'M440,92 C486,62 532,20 566,-28 L598,2 L584,18 L600,36 C560,84 508,122 448,142 Z';
      const BEAK = 'M218,116 C196,130 176,150 162,178 C192,172 216,162 234,146 Z';
      const LEAF = 'M66,146 C26,140 -18,104 -28,44 C34,34 88,62 104,116 Z';
      const nm = (f, e = '', dy = 0) => g(`translate(0 ${dy})`, text(250, 424, 190, f, FN, 'Mandarins', fit(560) + e));
      const SW = 'M40,470 C180,440 350,440 510,456 C556,460 580,450 596,428 C602,480 564,512 506,508 C340,496 180,502 40,470 Z';
      const all = (c, w) => [DISC(RR), BODY, TAIL, BEAK, LEAF].map(d => p(d, c, w, c)).join('') + nm(c, halo(c, w + 4)) + p(SW, c, w, c);
      const n = 10, seg = i => { const a = 360 / n * i - 90, r1 = 26, r2 = 164, q = (r, d) => P(at(CX, CY, r, a + d)); return `M${q(r1, -4)} L${q(r2 - 18, -14.5)} Q${q(r2 + 2, -14)} ${q(r2, -8)} Q${q(r2 + 5, 0)} ${q(r2, 8)} Q${q(r2 + 2, 14)} ${q(r2 - 18, 14.5)} L${q(r1, 4)} Z`; };
      const pulp = range(n, i => range(9, j => { const a = 360 / n * i - 90 + (j % 3 - 1) * 7.5, r = 62 + j * 10; const [x, y] = at(CX, CY, r, a), [u, v] = at(CX, CY, r + 17, a); return ln(`M${n1(x)},${n1(y)} L${n1(u)},${n1(v)}`, j % 2 ? OH : OD, 5, ' opacity=".75"'); }));
      const wing = 'M300,86 C350,78 420,92 482,82 C462,128 414,158 356,156 C316,154 292,122 300,86 Z';
      return `<defs>${lin('matb', [[0, GH], [.45, GL], [1, G]])}<radialGradient id="mato"><stop offset=".3" stop-color="${OL}"/><stop offset="1" stop-color="${O}"/></radialGradient></defs>` + box(-66, -62, 700, 592) + sil(all, K)
        + p(LEAF, G, 8, K) + ln('M-14,56 C24,72 60,100 84,132', GH, 6)
        + p(DISC(RR), O, 10, K) + ln(`M${P(at(CX, CY, 193, 150))} A193,193 0 0 1 ${P(at(CX, CY, 193, 262))}`, OH, 8) + range(26, i => { const [x, y] = at(CX, CY, 196, i * 13.8 + 4); return dot(x, y, 3.5, OD); })
        + p(DISC(180), C, 6, OD) + range(n, i => p(seg(i), 'url(#mato)', 5, OD)) + pulp + dot(CX, CY, 14, C, 5, OD)
        + ln('M372,166 C366,180 352,184 340,182 M372,166 C374,182 366,192 358,196 M420,156 C418,176 408,184 396,186 M420,156 C424,172 420,186 412,194', K, 9)
        + p(TAIL, G, 9, K) + ln('M462,108 C510,82 552,40 580,4 M464,124 C512,98 556,60 588,22', GL, 6)
        + p(BODY, 'url(#matb)', 10, K) + clip('matc', BODY, p('M206,128 C240,140 262,160 282,200 L220,210 Z', Y) + p('M282,200 C330,170 390,180 440,150 L420,200 H280 Z', C) + ln('M232,74 C256,52 290,48 320,56', '#D6F09A', 8))
        + p(wing, G, 8, K) + ln('M326,104 C370,102 420,106 456,98 M334,124 C370,126 404,124 430,118', GH, 7)
        + p(BEAK, K, 6, K) + ln('M212,128 C198,138 184,152 176,166', '#8FA398', 4)
        + dot(262, 104, 27, W, 6, K) + dot(258, 106, 15, K) + dot(263, 100, 5, W)
        + nm(K, halo(K, 26), 7) + nm(K, halo(K, 24)) + p(SW, K, 22, K) + nm(W, halo(W, 5)) + p(SW, W) + p('M40,470 C180,492 340,486 506,498 C552,500 584,480 596,440 C602,486 564,512 506,508 C340,496 180,502 40,470 Z', '#C9DDBE')
        + text(210, 489, 36, G, FJ, '松山', ' font-weight="700"' + halo(G, 1.5)) + text(362, 487, 31, G, 'Franklin Gothic Heavy, Arial Black', 'MATSUYAMA', fit(196)); } };

  // ---------- 2015 All-Star Game: Hiroshima, two shamoji clacked together ----------
  out['allstar_2015.png'] = { colors: ['#D7352B', '#E7BE82', '#12324F', '#FFFFFF'],
    about: "Hiroshima cheers with kitchenware. The shamoji, the flat wooden scoop for serving rice, was made famous by the island of Miyajima, where a monk named Seishin taught people to carve them at the end of the eighteenth century. Meshitoru can mean to scoop up rice or to capture an opponent, and two scoops struck together sound like kachi kachi, which is also “win, win”. Fans of Hiroshima Commercial High School are said to have brought them to baseball around 1920, and the city's fans have clacked them ever since. The two here, one plain and one lacquered red, carry 球宴, the short Japanese name for an All-Star game: 球 is ball, 宴 is feast.",
    svg: () => { const R = '#D7352B', RD = '#A11D1A', RL = '#F0746A', T = '#E7BE82', TD = '#B98545', TL = '#F8DDAF', N = '#12324F', NL = '#2F6389', K = '#0B1F33', W = '#FFFFFF', Y = '#FFC93C', FN = 'Rockwell Extra Bold, Rockwell', FJ = 'Yu Mincho Demibold, Yu Mincho, serif';
      const PD = 'M0,-142 C78,-142 120,-84 116,-8 C112,64 58,92 36,140 C30,170 32,260 36,356 C36,380 -36,380 -36,356 C-32,260 -30,170 -36,140 C-58,92 -112,64 -116,-8 C-120,-84 -78,-142 0,-142 Z';
      const L = 'translate(130 140) rotate(18)', RT = 'translate(370 140) rotate(-18)';
      const BAND = 'M-26,296 C160,272 340,272 526,296 L518,394 C340,372 160,372 -18,394 Z', PL = 'M98,378 C200,370 300,370 402,378 L392,452 C300,444 200,444 108,452 Z';
      const burst = 'M' + range2(18, i => P(at(250, 52, i % 2 ? 62 : 118, -90 + i * 20))).join(' L') + ' Z';
      const all = (c, w) => p(burst, c, w, c) + g(L, p(PD, c, w, c)) + g(RT, p(PD, c, w, c)) + p(BAND, c, w, c) + p(PL, c, w, c);
      const grain = (c, o) => ln('M-84,-70 C-96,-20 -70,44 -30,86 M-58,-100 C-78,-30 -52,40 -14,110 V340 M-20,-124 C-40,-40 -28,40 0,120 V320 M24,-124 C44,-40 30,40 12,110 V340 M62,-98 C82,-30 56,40 20,96 M90,-62 C98,-20 76,36 40,76', c, 5, ` opacity="${o}"`);
      const pad2 = (t, id, f, c, h, ch, tx, hl) => g(t, p(PD, f, 10, K), clip(id, PD, grain(c, .55) + ln('M-98,-40 C-92,-96 -54,-126 0,-128', h, 11)), text(0, 50, 168, tx, FJ, ch, ' font-weight="900"' + halo(tx, 5)));
      const tx = (f, e = '', dy = 0) => g(`translate(0 ${dy - 34})`, onPath('as15a', 74, f, FN, 'ALL-STAR GAME', 500, e));
      return `<defs>${lin('as15b', [[0, NL], [.4, N], [1, N]])}<path id="as15a" d="M-10,398 C160,376 340,376 510,398"/><path id="as15c" d="M100,430 C200,422 300,422 400,430"/></defs>` + box(-54, -78, 608, 602) + sil(all, K)
        + p(burst, Y, 9, K) + pad2(L, 'as15l', T, TD, TL, '球', K) + pad2(RT, 'as15r', R, RD, RL, '宴', W)
        + p(PL, R, 9, K) + p(BAND, 'url(#as15b)', 10, K) + ln('M-8,310 C160,288 340,288 508,310', '#6FA3C4', 5)
        + tx(K, halo(K, 14), 4) + tx(W) + onPath('as15c', 42, W, FN, 'HIROSHIMA 2015', 262, halo(K, 9)); } };

  return out;
};
