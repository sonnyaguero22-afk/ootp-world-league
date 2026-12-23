// 2024: new marks for San Juan, Newark and Surabaya, and the All-Star Game in Halifax.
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

  // the sticker outline: the same shapes three times, dark, light, dark
  const sil = (f, k, c = '#FFFFFF', q = [50, 34, 14]) => f(k, q[0]) + f(c, q[1]) + f(k, q[2]);

  const M = d => `<g transform="translate(500 0) scale(-1 1)">${d}</g>`;
  const both = d => d + M(d);
  const poly = q => 'M' + q.map(P).join(' L') + ' Z';
  // a symmetric solid from its half profile [half width, y], about x = 250
  const turned = q => poly(q.map(([w, y]) => [250 + w, y]).concat(q.slice().reverse().map(([w, y]) => [250 - w, y])));

  // steady pseudo-random numbers, so a drawing never changes between renders
  const rnd = s => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };


  // ---------- San Juan: the cat on the wall ----------
  out['san_juan_senadores_2024.png'] = { colors: ['#1E1E9E', '#C0C0C0'],
    about: "The cats of Old San Juan live on the walls and have never asked anyone's permission. A couple of hundred of them keep to the Paseo del Morro, the walk along the foot of the old Spanish fortifications, and a volunteer group called Save a Gato feeds them. The National Park Service, which runs the site, decided to have them removed. It was taken to court in March 2024, and that fall it agreed to leave the cats alone until a judge had ruled. The 2024 mark took their side. This one sits on top of the wall with his tail up in the shape of an S, silver on blue like every Senador before him, and he looks as if he is waiting for you to finish speaking.",
    svg: () => { const B = '#1E1E9E', BL = '#3D44C8', BH = '#8890F0', BD = '#13136C', K = '#0A0A3C', S = '#C0C0C8', SL = '#DEE0E8', SH = '#FFFFFF', SD = '#8488A0', SX = '#555A7C', W = '#FFFFFF', FN = 'Bodoni MT Black';
      const HEAD = ['M250,44 C268,42 284,46 298,54 L342,2 C360,34 368,72 364,110 C378,138 370,166 350,186 L364,200 L338,204 C320,226 288,238 250,238 C212,238 180,226 162,204 L136,200 L150,186 C130,166 122,138 136,110 C132,72 140,34 158,2 L202,54 C216,46 232,42 250,44 Z'];
      const BODY = 'M186,190 C160,232 150,280 144,322 C138,352 140,372 146,384 H354 C360,372 362,352 356,322 C350,280 340,232 314,190 Z';
      const TAIL = tube([[330, 366], [392, 362], [432, 322], [416, 266], [374, 226], [372, 172], [412, 142], [452, 158]], [44, 46, 46, 44, 42, 40, 36, 28]);
      const WALL = 'M20,352 H92 V376 H408 V352 H480 V470 Q250,512 20,470 Z', PLATE = 'M146,474 H354 L338,532 H162 Z';
      const nm = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">${onPath('sj24a', 74, f, FN, 'SENADORES', 424, e)}</g>`;
      const all = (c, w) => p(TAIL.d, c, w, c) + HEAD.map(d => p(d, c, w, c)).join('') + p(BODY, c, w, c) + p(WALL, c, w, c) + p(PLATE, c, w, c);
      // stripes on one half of the face
      const face = p('M250,44 L262,45 L258,84 L250,94 Z', SX, 0) + p('M272,48 L288,52 C286,72 280,88 270,98 C270,80 270,64 272,48 Z', SX, 0)
        + p('M366,120 C350,122 336,128 326,138 C342,136 356,136 368,140 Z M362,158 C346,154 334,156 322,162 C336,164 346,168 354,178 Z', SX, 0)
        + p('M316,58 L338,28 C348,52 350,76 346,96 C340,80 330,68 316,58 Z', BL, 0) + p('M326,62 L338,28 C348,52 350,76 346,96 Z', B, 0)
        // muzzle
        + p('M250,150 C276,150 306,168 304,192 C300,214 276,222 250,222 Z', SH, 0) + p('M250,214 C270,214 290,208 302,196 C296,216 274,224 250,226 Z', S, 0)
        // eye, under a heavy lid
        + p('M270,142 C282,116 312,106 338,112 C336,138 312,152 286,150 Z', K, 0) + p('M279,140 C289,124 310,116 329,119 C326,134 308,143 290,143 Z', 'url(#sj24e)', 0) + p('M302,119 C309,125 309,136 301,143 C295,136 295,126 302,119 Z', K, 0) + dot(313, 125, 3.6, W) + ln('M264,134 C282,114 312,104 344,108', K, 10)
        + ln('M250,178 V196 C262,196 276,198 286,206', K, 6) + ln('M300,188 C326,182 352,184 376,192 M300,200 C324,200 346,206 364,216', K, 4)
        + [[278, 184], [290, 181], [282, 192]].map(q => dot(...q, 2.4, SX)).join('');
      const chest = p('M250,226 C286,226 306,252 304,290 L290,284 L286,312 L272,302 L264,330 L250,318 Z', SH, 0)
        + p('M330,236 C318,240 310,248 306,260 C320,256 334,256 342,262 Z M346,280 C330,280 320,288 314,300 C330,298 344,300 352,308 Z M356,322 C340,320 328,326 322,338 C336,338 348,342 358,350 Z', SX, 0);
      const paw = p('M264,300 C262,330 258,350 256,366 C254,388 268,394 290,394 C314,394 324,388 320,370 C312,350 314,326 318,304', 'url(#sj24f)', 7, K) + ln('M276,378 V392 M296,378 V392', K, 5) + p('M270,318 C284,314 300,316 312,322 L312,332 C300,326 284,326 268,330 Z M268,340 C282,336 300,338 313,344 L314,354 C300,348 282,348 266,352 Z', SX, 0);
      const stone = (y, h, xs) => xs.slice(0, -1).map((x, i) => p(`M${x + 4},${y + 4} H${xs[i + 1] - 4} V${y + h - 4} H${x + 4} Z`, (i + y) % 3 ? '#4A52DA' : '#3036B4', 0) + ln(`M${x + 9},${y + 8} H${xs[i + 1] - 10}`, BH, 3, ' opacity=".7"')).join('');
      return `<defs>${lin('sj24f', [[0, SL], [.6, S], [1, SD]])}${lin('sj24h', [[0, SL], [.55, S], [1, '#9A9EB4']])}${lin('sj24e', [[0, W], [.5, '#A8E0FF'], [1, '#4B9AEC']])}${lin('sj24w', [[0, BL], [1, BD]])}${lin('sj24n', [[0, W], [.55, '#EDEEF6'], [1, '#B4B8D0']])}<path id="sj24a" d="M30,444 Q250,488 470,444"/></defs>` + box(-10, -34, 520, 602) + sil(all, K)
        + p(TAIL.d, 'url(#sj24h)', 10, K) + clip('sj24t', TAIL.d, ln(TAIL.side(-.6, .02, .98), W, 6) + [.3, .4, .5, .6, .7, .8].map(t => ln(TAIL.rib(t, 1.1, -.25, .03), SX, 11)).join('') + p(poly([TAIL.at(.9, -1.4), TAIL.at(.9, 1.4), [480, 190], [480, 130]]), SX, 0)) + p(TAIL.d, 'none', 10, K)
        + p(BODY, 'url(#sj24f)', 10, K) + clip('sj24b', BODY, both(chest))
        + p(WALL, 'url(#sj24w)', 11, K) + clip('sj24c', WALL, stone(354, 24, [18, 56, 94]) + stone(354, 24, [406, 444, 482]) + stone(378, 30, [-10, 62, 138, 214, 290, 366, 440, 512]) + p('M0,408 H500 V520 H0 Z', BD, 0, 'none', ' opacity=".55"')) + p(WALL, 'none', 11, K)
        + both(paw)
        + HEAD.map(d => p(d, 'url(#sj24h)', 11, K)).join('') + clip('sj24d', HEAD.join(' '), p('M160,40 H340 V236 H160 Z', S, 0, 'none', ' opacity="0"') + both(ln('M250,50 C270,48 286,52 300,62', W, 6) + face)) + p('M236,168 H264 L250,184 Z', B, 5, K) + p(HEAD[0], 'none', 11, K)
        + p(PLATE, 'url(#sj24n)', 10, K) + nm(K, halo(K, 20), 5) + nm(K, halo(K, 17)) + nm('url(#sj24n)', ' stroke="#F4F5FA" stroke-width="1.5"')
        + text(250, 519, 34, B, FN, 'SAN JUAN', fit(150) + ''); } };

  // ---------- Newark: the skillet ----------
  out['newark_peppers_2024.png'] = { colors: ['#C9202B', '#2E7A3C'],
    about: "Newark's sandwich, the Italian hot dog, starts in a frying pan. The family that sold the first ones in 1932, at 14th Avenue and 9th Street, says they were invented at home a little earlier, when Mary Racioppi would heat up the skillet in the kitchen. Peppers go in with onions and potatoes, and all of it ends up on top of the hot dogs in a round of pizza bread. The 2024 mark is the pan, seen from above, with red and green peppers on the way to done and the city's name cast into the handle. Earlier crests showed one pepper with a temper. This is the same family.",
    svg: () => { const R = '#C9202B', RL = '#EE5148', RH = '#FFB09A', RD = '#8A0E1C', G = '#2E7A3C', GL = '#5CB04E', GH = '#C4EE96', GD = '#17502A', K = '#120D0E', I = '#3A3536', IL = '#6C6566', IH = '#A79F9E', ID = '#221E1F', C = '#FFF6DE', CD = '#F1D79A', FN = 'Cooper Black';
      const cx = 226, cy = 262, A = -40;
      const HAN = 'M150,-34 L206,-30 L372,-37 C404,-38 418,-20 418,0 C418,20 404,38 372,37 L206,30 L150,34 Z';
      const at0 = f => g(`translate(${cx} ${cy}) rotate(${A})`, f);
      const LIP = at(0, 0, 196, 200).concat(at(0, 0, 196, 160));
      const PEP = 'M-10,-28 C6,-40 30,-34 40,-16 C52,6 50,44 34,80 C24,104 8,124 -8,136 C-14,140 -18,134 -15,126 C-10,112 -12,96 -20,74 C-34,40 -42,2 -34,-16 C-28,-28 -18,-32 -10,-28 Z';
      const pep = (x, y, a, s, red, i) => { const [m, l, h, d] = red ? [R, RL, RH, RD] : [G, GL, GH, GD]; return g(`translate(${x} ${y}) rotate(${a}) scale(${s})`,
        p(PEP, m, 9, K) + clip('nk24p' + i, PEP, p('M40,-30 C60,20 40,90 -14,140 L60,140 L70,-30 Z', d, 0, 'none', ' transform="translate(-14 0)"') + p('M-34,-24 C-20,-30 -14,-10 -12,16 C-10,50 0,84 -2,110 L-24,70 L-44,0 Z', l, 0) + ln('M-22,-6 C-20,18 -14,40 -8,58', h, 8) + dot(-3, 78, 4, h) + p('M12,6 C20,2 28,8 26,18 C24,28 12,26 10,18 Z M4,52 C12,48 20,54 16,64 C12,72 2,66 4,52 Z', K, 0, 'none', ' opacity=".55"'))
        + p(PEP, 'none', 9, K) + p('M-6,-26 C-10,-44 -4,-58 10,-68 L24,-58 C14,-50 12,-40 14,-28 C26,-28 38,-20 40,-10 C28,-14 20,-10 14,-2 C6,-12 -2,-12 -10,-4 C-14,-14 -24,-16 -36,-12 C-32,-24 -20,-30 -6,-26 Z', red ? G : GL, 7, K)); };
      const nm = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">${onPath('nk24a', 124, f, FN, 'Peppers', 440, e)}</g>`;
      const all = (c, w) => dot(cx, cy, 200, c, w, c) + at0(p(HAN, c, w, c)) + nm(c, halo(c, w + 24));
      return `<defs>${lin('nk24r', [[0, IH], [.35, IL], [1, ID]])}${lin('nk24h', [[0, IL], [.4, I], [1, ID]])}<radialGradient id="nk24i" cx=".42" cy=".36" r=".75"><stop offset="0" stop-color="#5A5253"/><stop offset=".6" stop-color="#2E292A"/><stop offset="1" stop-color="#1A1617"/></radialGradient>${lin('nk24n', [[0, '#FFFFFF'], [.55, C], [1, CD]])}<path id="nk24a" d="M0,400 Q226,344 452,400"/></defs>` + box(-34, -44, 612, 538) + sil(all, K, C)
        + at0(p(HAN, 'url(#nk24h)', 10, K) + ln('M212,-20 L370,-26 C390,-27 402,-16 406,-4', IH, 5) + dot(386, 2, 13, C, 7, K))
        + dot(cx, cy, 198, 'url(#nk24r)', 11, K) + dot(cx, cy, 172, 'url(#nk24i)', 9, K) + `<path d="M${P(at(cx, cy, 185, 190))} A185,185 0 0 1 ${P(at(cx, cy, 185, 285))}" fill="none" stroke="#D8D0CE" stroke-width="7" stroke-linecap="round"/>`
        + [[160, 150], [290, 134], [282, 190], [160, 246], [300, 424], [170, 420], [226, 430]].map(([x, y], i) => dot(x, y, [7, 5, 7, 6, 8, 5, 5][i], CD, 0, 'none', ' opacity=".85"')).join('')
        + pep(112, 200, 6, 1.12, false, 0) + pep(338, 192, 4, 1.12, false, 2) + pep(222, 152, 0, 1.5, true, 1)
        + at0(`<text x="284" y="17" font-family="Rockwell" font-weight="900" font-size="46" fill="${C}" text-anchor="middle"${fit(158)}${halo(K, 9)}>NEWARK</text>`)
        + nm(K, halo(K, 28), 7) + nm(K, halo(K, 24)) + nm(R, halo(R, 9)) + nm('url(#nk24n)'); } };

  // ---------- Surabaya: the hammerhead as a keris ----------
  out['surabaya_sharks_2024.png'] = { colors: ['#0B6E6E', '#A7B1B7'],
    about: "A hammerhead shark, and also a dagger. The keris of Java has a hilt, a broad piece across the top of the blade, and then a blade that in many of them runs down in waves. The waves are called luk and are always an odd number. This shark has five. The lines down its back are drawn after pamor, the pattern a smith gets by folding two metals together. UNESCO proclaimed the Indonesian keris a masterpiece of the world's heritage in 2005. Scalloped hammerheads are caught off East Java and are critically endangered. The city's name is told as a shark, sura, and a crocodile, baya, so the 2024 mark has written one half of it on each fin.",
    svg: () => { const T = '#0B6E6E', TL = '#1FA09A', TH = '#7FE0D4', TD = '#074A4C', K = '#032A2D', S = '#A7B1B7'; const W = '#FFFFFF', FN = 'Franklin Gothic Heavy';
      const HM = 'M250,-6 C270,-6 276,2 296,0 C330,-4 344,8 372,10 C404,12 430,26 462,40 C486,50 494,72 490,96 C486,118 470,126 450,120 C410,108 364,112 330,132 C308,146 306,160 300,176 H200 C194,160 192,146 170,132 C136,112 90,108 50,120 C30,126 14,118 10,96 C6,72 14,50 38,40 C70,26 96,12 128,10 C156,8 170,-4 204,0 C224,2 230,-6 250,-6 Z';
      // the body runs down in waves like the blade of a keris; bx(y, k) is k half-widths from its middle
      const bx = (y, k = 0) => { const t = (y - 120) / 476; return 250 - (8 + 26 * Math.min(1, t * 2.6)) * (1 - t * .4) * Math.sin(Math.max(0, y - 150) / 446 * Math.PI * 5) + k * (88 - 72 * t); };
      const bs = (k, a = 120, b = 596) => range2(Math.round((b - a) / 4) + 1, i => [bx(a + i * 4, k), a + i * 4]);
      const area = (j, k) => poly(bs(j).concat(bs(k).reverse())), BO = area(-1, 1), run = (k, a, b) => 'M' + bs(k, a, b).map(P).join(' L');
      const FIN = 'M296,176 C370,168 466,212 520,304 C524,316 518,322 506,320 C430,312 350,316 284,290 Z', PEL = 'M262,404 C308,406 346,428 366,470 C330,472 288,466 262,452 Z', PEL2 = 'M238,404 C192,406 154,428 134,470 C170,472 212,466 238,452 Z';
      const TAIL = 'M250,556 C304,560 362,590 396,658 C346,628 296,618 258,636 C236,622 204,622 164,640 C178,594 212,562 250,556 Z';
      const nm = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">${onPath('sb24a', 88, f, FN, 'SHARKS', 372, e)}</g>`;
      const all = (c, w) => p(HM, c, w, c) + p(BO, c, w, c) + both(p(FIN, c, w, c)) + [PEL, PEL2, TAIL].map(d => p(d, c, w, c)).join('');
      const fin = (s, t) => g(`translate(${250 + s * 162} 262) rotate(${s * 27})`, text(0, 17, 56, W, FN, t, fit(126) + halo(K, 9)));
      return `<defs>${lin('sb24l', [[0, '#F2F5F6'], [1, S]])}${lin('sb24r', [[0, S], [1, '#7C8990']])}${lin('sb24h', [[0, TL], [.55, T], [1, TD]])}${lin('sb24f', [[0, TL], [1, TD]])}${lin('sb24n', [[0, W], [.5, '#EEF3F4'], [1, S]])}<path id="sb24a" d="M58,102 Q250,54 442,102"/></defs>` + box(-24, -28, 548, 702) + sil(all, K)
        + p(TAIL, 'url(#sb24f)', 10, K) + ln('M278,578 C312,588 340,606 360,626', TH, 6) + [PEL, PEL2].map(d => p(d, 'url(#sb24f)', 9, K)).join('')
        + both(p(FIN, 'url(#sb24f)', 10, K) + ln('M328,190 C394,194 450,226 488,276', TH, 6))
        + p(BO, S, 10, K) + p(area(-1, 0), 'url(#sb24l)', 0) + p(area(0, 1), 'url(#sb24r)', 0) + ln(run(-.86, 200, 560), W, 6) + ln(run(0, 330, 590), K, 7)
          + [-.45, .45].map(k => ln(run(k, 210, 540), k < 0 ? TL : T, 11)).join('') + p(BO, 'none', 10, K)
        // dorsal fin from above
        + p('M248,182 C278,208 288,254 274,300 C268,318 258,330 246,340 C222,300 220,220 248,182 Z', 'url(#sb24f)', 8, K) + ln('M247,208 C236,236 234,270 240,304', TH, 5)
        + p(HM, 'url(#sb24h)', 11, K) + clip('sb24d', HM, ln('M22,70 C30,54 50,50 74,40 C104,26 124,22 150,20 C178,16 184,12 208,12 C226,14 236,8 250,8 C264,8 274,14 292,12 C316,12 322,16 350,20 C376,22 396,26 426,40 C450,50 470,54 478,70', TH, 7))
        + p(HM, 'none', 11, K) + both(dot(472, 92, 15, W, 7, K) + dot(475, 92, 6, K))
        + nm(K, halo(K, 24), 6) + nm(K, halo(K, 20)) + nm('url(#sb24n)')
        + fin(-1, 'SURA') + fin(1, 'BAYA'); } };

  // ---------- the 2024 All-Star Game, Halifax: the lobster ----------
  out['allstar_2024.png'] = { colors: ['#D8321F', '#143A66', '#FFFFFF', '#F6B63C'],
    about: "The 2024 All-Star Game went to Halifax for the first time, and Halifax sent a lobster. The big season on this shore opens on the last Monday of November, which everyone calls Dumping Day, when the boats go out stacked with traps and put them all in the water at once. The fishing area that begins in the city's own waters, at Cow Bay, runs down the coast to Shelburne County. A live lobster is sold with a band around each claw, to protect the other lobsters and the cook. This one wears the year on his. The home club, the Bluenoses, has worn a schooner and a fisherman.",
    svg: () => { const R = '#D8321F', RL = '#F4694A', RH = '#FFC2A0', RD = '#9A1711', RX = '#6B0C0C', K = '#0C1F3A', N = '#143A66', NL = '#2F6DB0', NH = '#8FC4F4', Y = '#F6B63C', W = '#FFFFFF', FN = 'Rockwell" font-weight="900';
      const CL = 'M330,196 C318,164 316,120 330,80 C342,42 372,4 416,-22 C424,-26 430,-20 428,-10 C422,20 414,42 408,62 L424,46 C440,26 456,6 480,-6 C490,-10 496,-4 496,6 C506,60 490,124 450,168 C434,186 414,200 396,210 Z';
      const ARM = tube([[356, 200], [372, 238], [350, 268], [296, 268]], [50, 44, 42, 40]);
      const HEAD = 'M250,132 C262,150 280,160 292,182 C314,214 318,262 310,312 H190 C182,262 186,214 208,182 C220,160 238,150 250,132 Z';
      const ANT = 'M266,160 C290,110 300,54 280,0';
      const seg = i => { const y = 372 + i * 33, w = 86 - i * 7; return `M${250 - w},${y} Q250,${y - 16} ${250 + w},${y} C${250 + w + 14},${y + 12} ${250 + w + 12},${y + 30} ${250 + w + 2},${y + 42} Q250,${y + 28} ${250 - w - 2},${y + 42} C${250 - w - 12},${y + 30} ${250 - w - 14},${y + 12} ${250 - w},${y} Z`; };
      const FAN = ['M250,478 C230,500 226,546 250,566 C274,546 270,500 250,478 Z'], F1 = 'M262,478 C284,488 322,512 326,552 C300,566 276,556 262,540 Z', F2 = 'M276,470 C314,466 362,480 384,520 C366,546 338,546 318,532 Z';
      const LEG = [[[306, 300], [372, 300], [430, 330], [462, 384]], [[306, 336], [360, 352], [404, 400], [416, 456]]].map(q => tube(q, [24, 22, 16, 6]));
      const nm = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">${onPath('hx24a', 74, f, FN, 'ALL-STAR GAME', 536, e)}</g>`;
      const nm3 = (f, e = '', dy = 0) => text(250, 612 + dy, 64, f, FN, 'HALIFAX', fit(290) + e);
      const all = (c, w) => both([ANT, CL, ARM.d, F1, F2, LEG[0].d, LEG[1].d].map(d => p(d, d === ANT ? 'none' : c, d === ANT ? w * .9 : w, c)).join('')) + p(HEAD, c, w, c) + [0, 1, 2].map(i => p(seg(i), c, w, c)).join('') + p(FAN[0], c, w, c) + nm(c, halo(c, w + 22)) + nm3(c, halo(c, w + 16));
      const claw = p(CL, 'url(#hx24r)', 11, K) + clip('hx24c', CL, p('M396,210 C440,190 500,120 496,0 L520,0 V220 H396 Z', RD, 0, 'none', ' transform="translate(6 10)"') + ln('M338,150 C332,104 352,56 392,20', RH, 9) + ln('M408,62 C400,84 396,96 388,108', K, 9) + range(4, i => dot(404 - i * 3, 74 + i * 15 - 34, 5, RH, 0)) + [[366, 176], [384, 188], [352, 158], [440, 152], [456, 128]].map(q => dot(...q, 4.5, RD)).join('')) + p(CL, 'none', 11, K);
      // the elastic band round a claw; the year is set the right way round on each side
      const BAND = 'M322,92 Q404,140 492,92 L484,148 Q404,194 320,148 Z';
      const band = p(BAND, 'url(#hx24b)', 10, K) + ln('M332,108 Q404,150 482,108', NH, 5);
      const yr = (x, t) => text(x, 162, 56, W, FN, t, fit(82) + halo(K, 9));
      return `<defs>${lin('hx24r', [[0, RL], [.5, R], [1, RD]])}${lin('hx24h', [[0, RL], [.45, R], [1, RD]])}${lin('hx24b', [[0, NL], [.6, N], [1, '#0C2748']])}${lin('hx24n', [[0, W], [.6, '#FFF8E8'], [1, '#FFDDA0']])}${lin('hx24y', [[0, '#FFE08A'], [1, Y]])}<path id="hx24a" d="M-20,362 Q250,296 520,362"/></defs>` + box(-44, -46, 588, 690) + sil(all, K)
        + both(ln(ANT, K, 13) + ln(ANT, RL, 5) + LEG.map(l => p(l.d, 'url(#hx24h)', 9, K) + ln(l.side(-.3, .1, .8), RL, 4)).join('') + p(ARM.d, 'url(#hx24h)', 10, K) + ln(ARM.side(.4, .1, .8), RL, 6) + claw + band)
        + yr(94, '20') + yr(406, '24')
        + both(p(F2, 'url(#hx24h)', 9, K) + p(F1, 'url(#hx24h)', 9, K)) + p(FAN[0], 'url(#hx24h)', 9, K)
        + [2, 1, 0].map(i => p(seg(i), 'url(#hx24h)', 9, K)).join('')
        + both(ln('M272,176 C280,158 286,152 292,148', K, 14) + dot(294, 146, 14, K) + dot(297, 142, 4.5, W))
        + p(HEAD, 'url(#hx24h)', 11, K) + clip('hx24d', HEAD, both(p('M282,176 C324,220 316,290 306,320 H340 V170 Z', RD, 0) + ln('M250,204 C272,210 288,226 296,250', RX, 6)) + ln('M250,206 V320', RX, 6) + ln('M228,170 C210,196 204,226 204,262', RH, 9) + [[232, 226], [268, 232], [276, 262], [226, 258], [262, 186], [240, 184]].map(q => dot(...q, 4, RX)).join('')) + p(HEAD, 'none', 11, K)
        + nm3(K, halo(K, 20), 4) + nm3(K, halo(K, 17)) + nm3('url(#hx24y)')
        + nm(K, halo(K, 28), 6) + nm(K, halo(K, 24)) + nm('url(#hx24n)'); } };

  return out;
};
