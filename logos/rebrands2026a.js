// 2026: new marks for Houston, Rio de Janeiro, Willemstad and Sydney, and the All-Star Game in Asunción.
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

  // lettering on a path: a drop shadow, a dark edge, the face
  const words = (id, s, fam, t, w, f, k, q = 15, dy = 5) => (dy ? g(`translate(0 ${dy})`, onPath(id, s, k, fam, t, w, halo(k, q + 3))) : '') + onPath(id, s, k, fam, t, w, halo(k, q)) + onPath(id, s, f, fam, t, w);

  // ---------- Houston: the shuttle on the jumbo ----------
  out['houston_astros_2026.png'] = { colors: ['#002D62', '#EB6E1F', '#FFFFFF'],
    about: "Houston has tried a rocket and a lunar module. This time it is the plane that gave the shuttle a lift. When an orbiter landed in California it had to get back to Florida, so NASA bolted it to the roof of a Boeing 747 and flew it home. One of the two jumbos, NASA 905, made 70 of the 87 ferry flights of the program's working years. It has retired to Space Center Houston, where a full-size shuttle replica stands on its back, the only carrier plane shown that way. The colors are the club's, not NASA's, and the Lone Star is on the tail.",
    svg: () => { const N = '#002D62', NL = '#1D5BA6', NH = '#6FA4DE', ND = '#001A3D', K = '#030D1C', O = '#EB6E1F', OL = '#FF9A4D', OD = '#A84309', W = '#FFFFFF', S = '#D3DBE6', SD = '#93A2B8', SX = '#5D6C84', FN = 'Rockwell Extra Bold, Rockwell';
      const BODY = 'M-26,262 C20,252 70,248 140,248 H470 C500,222 536,210 572,212 C628,216 676,254 704,304 C720,336 710,362 676,372 C630,386 560,390 500,390 H220 C130,388 40,336 -26,286 Z';
      const FIN = 'M4,262 L-50,92 C-52,82 -46,78 -38,78 H26 C34,78 40,82 44,90 L136,256 Z';
      const STAB = 'M66,300 L-66,276 C-76,274 -76,262 -66,262 H-14 L126,290 Z', PLATE = 'M-84,214 C-84,206 -78,202 -70,202 H-46 C-38,202 -34,206 -32,214 L-24,300 C-24,308 -28,312 -36,312 H-66 C-74,312 -80,308 -80,300 Z';
      const WING = 'M250,378 H468 C452,398 420,410 388,424 L210,520 C200,526 168,526 172,514 Z';
      const pod = (x, y) => `M${x - 52},${y - 20} C${x - 30},${y - 34} ${x + 20},${y - 36} ${x + 46},${y - 30} C${x + 56},${y - 10} ${x + 56},${y + 12} ${x + 46},${y + 30} C${x + 16},${y + 36} ${x - 30},${y + 30} ${x - 52},${y + 14} Z`;
      const PODS = [[306, 462], [214, 510]];
      const ORB = 'M150,204 V112 C166,94 236,90 262,104 H424 C452,104 468,112 484,128 L500,146 C528,154 556,172 556,190 C556,206 530,216 490,216 H176 C160,216 150,212 150,204 Z';
      const TAIL = 'M160,110 L128,8 C126,2 130,-2 136,-2 H184 C190,-2 194,0 198,6 L264,106 Z';
      const OW = 'M158,226 V204 C230,204 300,178 344,176 C372,184 404,206 420,226 Z';
      const BELL = 'M156,118 L112,104 V150 L156,142 Z M156,162 L108,152 V204 L156,192 Z';
      const STR = 'M206,214 L190,256 H214 L232,214 Z M446,206 L440,244 H466 L468,206 Z';
      const T = s => g('rotate(-9 310 250)', s);
      const all = (c, w) => T([BODY, FIN, STAB, PLATE, WING, ORB, TAIL, OW, BELL, STR, ...PODS.map(q => pod(...q))].map(d => p(d, c, w, c)).join(''));
      const flag = (x, y) => p(`M${x},${y} h44 v26 h-44 Z`, W, 4, K) + range(3, i => ln(`M${x + 18},${y + 5 + i * 8} h24`, O, 4)) + p(`M${x + 2},${y + 2} h15 v13 h-15 Z`, N);
      return `<defs>${lin('ho26n', [[0, NL], [.42, N], [1, ND]])}${lin('ho26w', [[0, W], [.55, '#F1F4F8'], [1, S]])}${lin('ho26o', [[0, OL], [.45, O], [1, OD]])}${lin('ho26s', [[0, W], [.4, S], [1, SX]])}<path id="ho26a" d="M96,357 H640"/><path id="ho26b" d="M222,166 H470"/></defs>`
        + sil(all, K)
        + T(p(FIN, 'url(#ho26o)', 10, K) + clip('ho26f', FIN, p('M-70,60 H-14 L74,270 H-20 Z', OL, 0, 'none', ' opacity=".55"') + p('M-70,226 H160 V270 H-70 Z', N) + ln('M-70,220 H160', W, 7)) + p(star5(16, 156, 38, .42), W, 7, K) + p(FIN, 'none', 10, K)
          + p(BELL, 'url(#ho26s)', 8, K) + ln('M126,110 V146 M122,158 V198', SX, 5)
          + p(STR, SD, 8, K)
          + p(TAIL, 'url(#ho26w)', 9, K) + clip('ho26t', TAIL, p('M120,-10 H152 L186,112 H150 Z', N) + ln('M212,40 L250,104', K, 5) + ln('M186,8 L252,106', S, 9))
          + p(ORB, 'url(#ho26w)', 10, K)
          + clip('ho26r', ORB, p('M140,196 H400 C450,196 490,186 520,160 L570,150 V230 H140 Z', N) + ln('M140,196 H400 C450,196 490,186 520,162', NL, 6)
            + p('M140,90 H210 C214,116 206,132 186,136 H140 Z', S) + ln('M208,96 C214,116 206,134 186,138 H150', K, 5)
            + ln('M262,100 V118 M318,100 V116 M374,100 V116 M428,104 V192', SD, 5) + ln('M264,112 H424', W, 6))
          + p('M446,120 L464,116 L486,138 L462,142 Z', K, 5, K) + p('M452,124 L462,122 L474,134 L464,136 Z', NH) + dot(516, 174, 6, K) + dot(500, 166, 5, K)
          + p(ORB, 'none', 10, K)
          + `<text font-family="${FN}" font-size="42" fill="${N}" text-anchor="middle"><textPath href="#ho26b" startOffset="50%"${fit(200)}>HOUSTON</textPath></text>`
          + p(OW, 'url(#ho26n)', 9, K) + ln('M184,214 C250,212 310,192 344,188', NH, 5)
          // the jumbo
          + p(BODY, 'url(#ho26n)', 11, K)
          + clip('ho26b2', BODY, p('M-40,236 H480 C510,214 540,208 572,206 C640,210 690,250 720,320 L700,312 C660,266 620,262 560,262 H-40 Z', W) + p('M-40,262 H560 C620,262 664,268 700,314', 'none', 9, O) + p('M-60,376 H400 L560,374 L720,352 V400 H-60 Z', S) + ln('M40,372 H560 L720,350', K, 5))
          + range(10, i => dot(470 + i * 0, -900, 1, W)) + p('M640,246 L660,240 L684,272 L660,276 Z M612,238 L630,238 L648,274 L624,274 Z', K, 4, K) + p('M645,250 L656,247 L668,263 L658,266 Z M618,243 L627,243 L637,262 L628,264 Z', NH)
          + range(4, i => dot(520 + i * 24, 240, 7, NH, 5, K))
          + p(BODY, 'none', 11, K)
          + p(STAB, 'url(#ho26s)', 9, K) + p(PLATE, 'url(#ho26o)', 9, K) + ln('M-66,216 L-60,298', OL, 6)
          + words('ho26a', 116, FN, 'ASTROS', 510, 'url(#ho26w)', K, 17, 6)
          + p(WING, 'url(#ho26s)', 10, K) + ln('M272,392 H440 M262,406 L196,500', W, 6)
          + PODS.map((q, i) => p(pod(...q), 'url(#ho26o)', 9, K) + clip('ho26p' + i, pod(...q), p(`M${q[0] + 22},${q[1] - 40} h50 v80 h-50 Z`, S) + ln(`M${q[0] + 20},${q[1] - 40} v80`, K, 6) + ln(`M${q[0] - 40},${q[1] - 16} H${q[0] + 12}`, OL, 7)) + p(pod(...q), 'none', 9, K)).join(''))
        + box(-104, -43, 838, 660); } };

  // ---------- Rio de Janeiro: the malandro ----------
  out['rio_de_janeiro_cariocas_2026.png'] = { colors: ['#00508F', '#F2B705', '#FFFFFF'],
    about: "A Carioca is anyone from the city of Rio, and this is the one the sambas keep singing about: the malandro, the smooth talker with his hat tipped, a scarf at his neck and no visible job. He once started an argument. In 1933 Sílvio Caldas recorded Wilson Batista's samba Lenço no Pescoço, the scarf around the neck, a portrait of a malandro proud of it. Noel Rosa answered with Rapaz Folgado, which told him to drop the act, and the two composers went on trading songs for about three years. The club has taken no side, but it has kept the scarf, in its own yellow. The mountain and the cable car of the older marks have the day off.",
    svg: () => { const B = '#00508F', BL = '#2F8BD0', BH = '#9FD3F5', BD = '#003260', K = '#04111F', Y = '#F2B705', YL = '#FFD64A', YH = '#FFF0B0', YD = '#B57F00', W = '#FFFFFF', C = '#FFF6DF', CD = '#E3CD9C', CX = '#B99B62', S = '#9C5F3A', SL = '#C98A5C', SD = '#6B3B20', SX = '#43210F', FN = 'Forte, Brush Script MT, cursive', FS = 'Franklin Gothic Heavy, Arial Black';
      const H = (...s) => g('translate(244 138) rotate(-13)', ...s);
      const CR = 'M-118,0 C-126,-74 -112,-134 -74,-146 C-44,-154 -26,-132 0,-130 C28,-130 48,-158 82,-146 C116,-132 124,-70 118,0 C70,30 -70,30 -118,0 Z';
      const BR = 'M-218,4 C-196,-30 -150,-34 -118,-14 C-70,16 70,16 118,-14 C150,-34 196,-30 218,4 C196,56 94,76 0,76 C-94,76 -196,56 -218,4 Z';
      const FACE = 'M146,190 C142,250 152,304 184,336 C214,364 286,364 316,336 C348,304 358,250 354,166 Z', EAR = 'M356,222 C382,206 394,226 386,252 C380,274 364,282 350,274 Z';
      const NECK = 'M192,320 H308 L322,392 H178 Z';
      const BODY = 'M16,520 C22,430 74,398 176,372 C214,408 286,408 324,372 C426,398 478,430 484,520 Z';
      const KER = 'M164,356 C198,392 302,392 336,356 L350,384 C318,420 288,430 262,428 L250,440 L238,428 C212,430 182,420 150,384 Z', KN = 'M250,410 C274,412 296,440 300,474 L264,462 L250,430 L236,462 L200,474 C204,440 226,412 250,410 Z';
      const WM = s => g('rotate(-7 250 520)', s);
      const TAIL = 'M40,590 C170,566 330,566 482,578 C498,592 490,640 468,646 C330,636 190,638 78,656 C52,652 30,614 40,590 Z';
      const wd = (c, w) => onPath('rj26a', 178, c, FN, 'Cariocas', 500, halo(c, w));
      const all = (c, w) => H(p(CR, c, w, c) + p(BR, c, w, c)) + [FACE, EAR, NECK, BODY, KER].map(d => p(d, c, w, c)).join('') + WM(p(TAIL, c, w, c) + wd(c, w + 16));
      return `<defs>${lin('rj26s', [[0, S], [.6, S], [1, SD]])}${lin('rj26c', [[0, W], [.5, C], [1, CD]])}${lin('rj26b', [[0, BL], [.5, B], [1, BD]])}${lin('rj26y', [[0, YH], [.4, YL], [.75, Y], [1, YD]])}<path id="rj26a" d="M0,556 H500"/><path id="rj26e" d="M74,639 Q270,616 460,630"/></defs>`
        + sil(all, K)
        // striped shirt
        + p(BODY, W, 11, K) + clip('rj26x', BODY, range(5, i => ln(`M-10,${470 + i * 40} C60,${396 + i * 40} 140,${386 + i * 40} 180,${380 + i * 40} C220,${428 + i * 38} 280,${428 + i * 38} 320,${380 + i * 40} C360,${386 + i * 40} 440,${396 + i * 40} 510,${470 + i * 40}`, i % 1 ? BL : B, 21)) + p('M-10,560 C10,440 60,410 120,392 L60,560 Z', K, 0, 'none', ' opacity=".16"')) + p(BODY, 'none', 11, K)
        + p(NECK, SD, 10, K)
        + p(EAR, 'url(#rj26s)', 9, K) + ln('M364,232 C376,228 378,246 366,258', SX, 6)
        + p(FACE, 'url(#rj26s)', 11, K)
        + clip('rj26f', FACE, p('M330,160 C336,240 330,300 290,350 L370,350 V160 Z', SL, 0, 'none', ' opacity=".75"') + p('M130,130 V226 C220,226 300,206 372,170 V130 H130 Z', SX, 0, 'none', ' opacity=".45"') + p('M140,250 C146,300 160,330 196,356 L140,350 Z', SD))
        // eyes under the brim, one eyebrow up, a thin moustache and half a smile
        + p('M172,246 C184,232 208,230 220,240 C212,254 186,258 172,246 Z', W, 5, K) + dot(200, 242, 7.5, K) + dot(203, 239, 2.4, W)
        + p('M278,232 C290,216 316,212 330,220 C324,238 294,244 278,232 Z', W, 5, K) + dot(306, 226, 7.5, K) + dot(309, 223, 2.4, W)
        + ln('M274,212 C290,194 318,188 338,198', K, 10) + ln('M170,230 C184,218 206,218 220,226', K, 7)
        + ln('M256,232 C260,250 268,264 272,274 C266,284 250,286 240,280', SX, 6) + ln('M266,262 C268,268 270,272 268,276', SL, 5)
        + ln('M204,302 C222,290 240,290 252,296 C266,286 290,282 306,288', K, 9) + ln('M210,322 C240,334 282,328 318,302', SX, 7) + ln('M316,292 C324,298 324,306 320,312', SX, 6) + ln('M238,344 C252,348 268,346 280,340', SD, 6)
        + p(KER, 'url(#rj26y)', 10, K) + ln('M176,378 C210,404 290,404 324,378', YH, 6) + p(KN, 'url(#rj26y)', 9, K) + ln('M232,434 L220,456 M268,434 L280,456', YD, 6)
        // the hat
        + H(p(BR, 'url(#rj26c)', 11, K) + clip('rj26h', BR, range(5, i => ln(`M-226,${10 + i * 14} C-150,${32 + i * 14} 150,${32 + i * 14} 226,${10 + i * 14}`, i % 2 ? CX : CD, 3.5)) + range(24, i => ln(`M${-212 + i * 18.4},-34 l${(i - 11.5) * 1.6},110`, CD, 3)))
          + p('M-218,4 C-196,56 -94,76 0,76 C94,76 196,56 218,4 C190,42 94,58 0,58 C-94,58 -190,42 -218,4 Z', CX, 0, 'none', ' opacity=".85"') + p(BR, 'none', 11, K)
          + p(CR, 'url(#rj26c)', 11, K)
          + clip('rj26k', CR, range(9, i => ln(`M-130,${-150 + i * 15} C-60,${-132 + i * 15} 60,${-132 + i * 15} 130,${-150 + i * 15}`, CD, 3.5)) + range(15, i => ln(`M${-112 + i * 16},-160 l${(7 - i) * -1.2},150`, CD, 3))
            + p('M-74,-150 C-40,-156 -26,-128 0,-126 C-14,-92 -30,-76 -52,-72 C-72,-92 -84,-120 -74,-150 Z', CX, 0, 'none', ' opacity=".55"') + p('M86,-150 C60,-154 30,-134 6,-128 C24,-96 44,-80 62,-78 C84,-98 96,-120 86,-150 Z', CX, 0, 'none', ' opacity=".35"')
            + p('M-130,-50 C-60,-22 60,-22 130,-50 V20 C60,40 -60,40 -130,20 Z', 'url(#rj26b)', 8, K) + ln('M-124,-34 C-60,-8 60,-8 124,-34', BH, 6) + ln('M-122,-10 C-60,14 60,14 122,-10', Y, 9))
          + p(CR, 'none', 11, K) + ln('M-98,-64 C-100,-98 -92,-122 -78,-130', W, 8))
        + WM(p(TAIL, 'url(#rj26b)', 10, K) + `<text font-family="${FS}" font-size="38" fill="${W}" text-anchor="middle"><textPath href="#rj26e" startOffset="50%"${fit(340)}>RIO DE JANEIRO</textPath></text>`
          + words('rj26a', 178, FN, 'Cariocas', 500, 'url(#rj26y)', K, 22, 7))
        + box(-30, -66, 560, 762); } };

  // ---------- Willemstad: the flamingo gable ----------
  out['willemstad_flamingos_2026.png'] = { colors: ['#EE6C8A', '#0B7A8C', '#FFFFFF'],
    about: "The old merchants' houses of Willemstad finish in curves. The gables came over with the Dutch and grew more swagger in the sun, as on the Penha building of 1708 at the head of the waterfront. The 2026 mark builds one out of flamingos: two birds stand back to back, and their necks are the scrollwork, up to the finial. Under them is an attic window with its shutters open for the trade wind. The club's first badge had a flamingo standing in front of a gable, and its second sent the bird out over the sea. Here bird and house are finally the same thing. The old town and harbor have been a World Heritage Site since 1997.",
    svg: () => { const PK = '#EE6C8A', PL = '#FF9DB2', PH = '#FFD3DC', PD = '#B83A5C', PX = '#7A1D38', T = '#0B7A8C', TL = '#2FB0C0', TH = '#A8E8EE', TD = '#06505E', TX = '#03323C', K = '#04181D', W = '#FFFFFF', S = '#DCEBEE', FN = 'Cooper Black', FS = 'Franklin Gothic Heavy, Arial Black';
      const NK = tube([[120, 372], [82, 306], [98, 240], [158, 196], [206, 142], [214, 76], [180, 30], [138, 34]], [86, 78, 62, 52, 46, 42, 40, 42]);
      const HEAD = 'M176,30 C172,4 146,-10 120,-4 C98,2 88,20 90,40 C92,62 112,72 134,70 C160,68 178,54 176,30 Z';
      const BILL = 'M106,6 C76,2 56,20 54,48 C52,76 56,98 70,116 C84,106 96,88 104,68 C114,58 116,24 106,6 Z', TIP = 'M53,56 C52,78 58,100 70,116 C84,106 94,90 101,74 C84,74 66,70 53,56 Z';
      const fe = [[178, 112, 34], [196, 126, 36], [214, 130, 36], [232, 116, 34]].map(([a, l, w]) => { const s = [92, 356], q = at(...s, l, a), m = at(...s, l * .55, a - 7); return tube([s, m, q], [w * .8, w, w * .4]); });
      const WALL = 'M92,350 C70,280 120,232 172,204 C196,180 204,150 250,150 C296,150 304,180 328,204 C380,232 430,280 408,350 V470 H92 Z';
      const PLT = 'M-22,352 H522 L510,462 H-10 Z', BASE = 'M66,456 H434 V524 H452 V552 H48 V524 H66 Z', FIN = 'M250,22 C266,44 270,66 260,82 H272 V100 H264 L268,156 H232 L236,100 H228 V82 H240 C230,66 234,44 250,22 Z';
      const all = (c, w) => p(WALL, c, w, c) + both(fe.map(f => p(f.d, c, w, c)).join('') + p(NK.d, c, w, c) + p(HEAD, c, w, c) + p(BILL, c, w, c)) + p(FIN, c, w, c) + p(PLT, c, w, c) + p(BASE, c, w, c);
      const bird = fe.map((f, i) => p(f.d, i % 2 ? 'url(#wi26d)' : 'url(#wi26p)', 8, K) + ln(f.side(0, .25, .85), i % 2 ? PL : PH, 4)).join('')
        + p(NK.d, 'url(#wi26p)', 10, K) + ln(NK.side(.5, .1, .92), PH, 8) + ln(NK.side(-.62, .06, .9), PD, 7) + range(7, i => ln(NK.rib(.1 + i * .075, -.5, .2, .025), PD, 4.5))
        + p(HEAD, 'url(#wi26p)', 9, K) + p(BILL, W, 8, K) + p('M102,12 C80,10 64,24 60,46 C76,58 94,58 106,54 C110,40 108,24 102,12 Z', PH) + p(TIP, K) + ln('M62,60 C66,82 70,94 74,104', '#4A6A72', 4) + dot(132, 26, 11, W, 6, K) + dot(130, 26, 4.5, K) + ln('M122,8 C140,2 156,8 162,18', PH, 6);
      return `<defs>${lin('wi26p', [[0, PL], [.5, PK], [1, PD]])}${lin('wi26d', [[0, PK], [1, PX]])}${lin('wi26t', [[0, TL], [.5, T], [1, TD]])}${lin('wi26w', [[0, W], [.55, W], [1, PH]])}<path id="wi26a" d="M-10,438 H510"/><path id="wi26b" d="M60,510 H440"/></defs>`
        + sil(all, K)
        + p(WALL, 'url(#wi26t)', 10, K) + clip('wi26x', WALL, ln('M250,166 C212,166 206,196 182,216 C140,240 106,280 120,350', W, 10) + ln('M250,166 C288,166 294,196 318,216 C360,240 394,280 380,350', W, 10) + ln('M250,184 C224,184 214,210 192,232 C150,258 126,290 138,350 M250,184 C276,184 286,210 308,232 C350,258 374,290 362,350', TD, 6))
        // attic window with its shutters open
        + p('M222,344 V262 C222,222 278,222 278,262 V344 Z', K, 22, K) + p('M222,344 V262 C222,222 278,222 278,262 V344 Z', TX, 12, W) + ln('M250,236 V344 M222,270 H278 M222,306 H278', W, 6)
        + both(p('M206,266 L166,258 V340 L206,346 Z', 'url(#wi26p)', 7, K) + range(5, i => ln(`M175,${276 + i * 13} L198,${281 + i * 13}`, PX, 4)))
        + p(FIN, W, 8, K) + ln('M238,90 H262 M250,108 V150', S, 6)
        + both(bird)
        + p(BASE, 'url(#wi26t)', 10, K) + ln('M80,474 H420', TL, 0) + ln('M56,538 H444', W, 7)
        + p(PLT, 'url(#wi26t)', 11, K) + p('M-6,366 H506 L497,448 H3 Z', 'none', 5, TH)
        + words('wi26a', 100, FN, 'FLAMINGOS', 470, 'url(#wi26w)', K, 17, 6)
        + `<text font-family="${FS}" font-size="46" fill="${W}" text-anchor="middle"><textPath href="#wi26b" startOffset="50%"${fit(290)}>WILLEMSTAD</textPath></text>`
        + box(-48, -14, 596, 572); } };

  // ---------- Sydney: a sock that is an S ----------
  out['sydney_blue_sox_2026.png'] = { colors: ['#233F94', '#D8C18D', '#FFFFFF'],
    about: "After an octopus and a cockatoo that both wore the socks, the club has gone back to the sock itself, and it turns out to be an S. The cuff is at the top, the heel is in the bend and the toe is at the end, with the Southern Cross on the leg and the city's name along the foot. Sydney knows about knitting them. In the First World War its Soldiers' Sock Fund gave talks on making a pair that fitted and in 1915 published a pattern book, The Grey Sock. Australians sent more than 1.3 million pairs overseas, many with a note inside from whoever had knitted them. These are blue.",
    svg: () => { const B = '#233F94', BL = '#4A6BD0', BH = '#93AEF2', BD = '#14265F', K = '#060D24', S = '#D8C18D', SL = '#F2E2BC', SD = '#A38A52', W = '#FFFFFF', FN = 'Franklin Gothic Heavy, Arial Black';
      const w = [128, 124, 120, 122, 126, 126, 126, 130, 142, 146, 140, 134, 128];
      const L = tube([[430, 176], [402, 92], [300, 48], [180, 60], [104, 136], [138, 228], [256, 280], [372, 336], [420, 436], [350, 536], [220, 558], [110, 530], [64, 482]], w);
      const seg = (a, b, x = -1, y = 1) => { const n = 26, q = []; for (let i = 0; i <= n; i++) q.push(L.at(a + (b - a) * i / n, y)); for (let i = n; i >= 0; i--) q.push(L.at(a + (b - a) * i / n, x)); return poly(q); };
      const CUFF = seg(0, .085, -1.16, 1.16), N = 118;
      const vee = (t, o, c) => `<path d="M${P(L.at(t + .006, o - .11))} L${P(L.at(t - .002, o))} L${P(L.at(t + .006, o + .11))}" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
      const all = (c, q) => p(L.d, c, q, c) + p(CUFF, c, q, c);
      const HEEL = 'M' + range2(25, i => P(L.at(.6 + i * .16 / 24, -1.1))).join(' L') + ` C${P(L.at(.745, .1))} ${P(L.at(.725, .42))} ${P(L.at(.68, .36))} C${P(L.at(.645, .3))} ${P(L.at(.615, 0))} ${P(L.at(.6, -1.1))} Z`;
      const mid = L.at(.475, 0), ax = Math.atan2(L.at(.52)[1] - L.at(.43)[1], L.at(.52)[0] - L.at(.43)[0]) * 180 / Math.PI;
      const star7 = (x, y, r) => 'M' + range(14, i => (i ? ' L' : '') + P(at(x, y, i % 2 ? r * .5 : r, -90 - ax + i * 360 / 14))) + ' Z';
      const cross = [[-98, 2, 28], [92, -2, 30], [-14, -32, 26], [4, 34, 27], [44, 12, 14]];
      const back = range2(50, i => .938 - i * .2 / 49).map(t => L.at(t, -.44));
      return `<defs><linearGradient id="sy26b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${BL}"/><stop offset=".5" stop-color="${B}"/><stop offset="1" stop-color="#1B327C"/></linearGradient>${lin('sy26s', [[0, SL], [.5, S], [1, SD]])}<path id="sy26a" d="M${back.map(P).join(' L')}"/></defs>`
        + sil(all, K)
        + p(L.d, 'url(#sy26b)', 12, K)
        + clip('sy26x', L.d, p(seg(0, 1, -1.05, -.62), BD, 0, 'none', ' opacity=".6"')
          + range(N, i => { const t = .1 + i * .885 / N; return range(7, j => vee(t, -.86 + j * .287, j % 2 ? '#3F5FC2' : '#3652B0')); })
          + p(HEEL, 'url(#sy26s)', 10, K) + clip('sy26h', HEEL, range(4, i => ln('M' + range2(17, k => P(L.at(.6 + k * .01, -.72 + i * .27))).join(' L'), '#BFA268', 5)) + p(HEEL, 'none', 10, K)))
        + clip('sy26y', L.d, p(seg(.915, 1.0, -1.2, 1.2) , 'url(#sy26s)', 10, K) + dot(64, 482, 59, S) + range(5, i => ln('M' + range2(13, k => P(L.at(.93 + k * .07 / 12, -.72 + i * .36))).join(' L'), '#BFA268', 5)))
        + p(L.d, 'none', 12, K)
        // stripes under the cuff
        + [[.105, .13], [.15, .175]].map(([a, b]) => p(seg(a, b), 'url(#sy26s)', 8, K)).join('')
        + p(CUFF, 'url(#sy26b)', 11, K) + range(9, i => ln(`M${P(L.at(.008, -.96 + i * .24))} L${P(L.at(.078, -.96 + i * .24))}`, i % 2 ? BH : BD, 7))
        + g(`translate(${P(mid)}) rotate(${n1(ax)})`, cross.map(([x, y, r]) => p(star7(x, y, r), K, 10, K) + p(star7(x, y, r), W)).join(''))
        + words('sy26a', 74, FN, 'SYDNEY', 246, SL, K, 13, 4)
        + box(-14, -28, 526, 672); } };

  // ---------- the All-Star Game in Asunción: the bottle dance ----------
  out['allstar_2026.png'] = { colors: ['#D52B1E', '#0038A8', '#FFFFFF', '#F2B632'],
    about: "Asunción hosts the All-Star Game for the first time in 2026, and nobody had better bump into the dancer. The danza de la botella is Paraguay's bottle dance: a woman in a long, wide skirt dances with a bottle balanced on her head, and then another on top of that. The bottles may be made to lock into one another, but nothing holds them to her. The best manage ten. Nobody is sure where it started, though one theory has it growing out of the galopa, whose dancers carry jugs. This one has three, banded in the red, white and blue of the flag, and has put the star on top. She holds her skirt out so that the name of the game can be read.",
    svg: () => { const R = '#D52B1E', RL = '#F4604F', RD = '#971510', B = '#0038A8', BL = '#3F74DC', BD = '#00205F', K = '#120B1A', W = '#FFFFFF', C = '#FFF6E4', CD = '#DCCBB4', Y = '#F2B632', YL = '#FFDC7A', YH = '#FFF3C8', YD = '#B27A0E', G = '#1F8A5B', GL = '#5CCB98', GH = '#D2F7E4', GD = '#0E5236', S = '#C98A5E', SL = '#E8B48C', SD = '#935B36', H = '#2A1712', HL = '#5A372B', FN = 'Bernard MT Condensed, Rockwell', FS = 'Franklin Gothic Heavy, Arial Black';
      // the skirt held out wide: five scallops along the hem
      const hem = r => { const q = range2(8, i => at(250, 300, r, 176 - i * 172 / 7)); return q; };
      const fan = (r, k = 10) => { const q = hem(r); return `M250,300 L${P(q[0])} ` + q.slice(1).map((e, i) => { const m = at(250, 300, r + k * 2, 176 - (i + .5) * 172 / 7); return `Q${P(m)} ${P(e)}`; }).join(' ') + ' Z'; };
      const SK = fan(300, 14);
      const ARM = 'M206,268 C160,262 92,268 28,306 L-26,304 C-44,304 -48,326 -30,334 L18,340 C48,340 120,304 204,312 Z';
      const TOR = 'M196,262 C206,244 226,238 250,238 C274,238 294,244 304,262 L292,336 H208 Z';
      const SLV = 'M204,254 C170,244 136,252 122,266 C116,284 122,304 134,312 C160,304 186,304 208,314 Z';
      const HD = 'M206,176 C206,140 226,124 250,124 C274,124 294,140 294,176 C294,212 272,240 250,240 C228,240 206,212 206,176 Z';
      const HAIR = 'M198,206 C188,150 210,112 250,112 C290,112 312,150 302,206 C296,196 294,176 290,164 C268,166 240,158 230,146 C222,164 206,176 204,196 Z';
      const PLA = tube([[296, 190], [316, 216], [312, 246], [318, 272]], [22, 30, 26, 14]);
      const bot = y => `M214,${y} V${y - 42} C214,${y - 56} 234,${y - 54} 234,${y - 66} V${y - 80} H266 V${y - 66} C266,${y - 54} 286,${y - 56} 286,${y - 42} V${y} Z`;
      const BY = [124, 50, -24], ST = star5(250, -144, 58, .46);
      const PLT = 'M82,560 Q250,600 418,560 L434,624 Q250,668 66,624 Z';
      const all = (c, w) => [SK, TOR, HD, HAIR, PLA.d, ST, PLT, ...BY.map(bot)].map(d => p(d, c, w, c)).join('') + both(p(ARM, c, w, c) + p(SLV, c, w, c));
      const lace = (r, k) => range(29, i => { const a = 172 - i * 164 / 28; return dot(...at(250, 300, r, a), k, W, 4, K); });
      return `<defs>${lin('as26r', [[0, RL], [.45, R], [1, RD]])}${lin('as26b', [[0, BL], [.5, B], [1, BD]])}${lin('as26y', [[0, YH], [.4, YL], [.7, Y], [1, YD]])}${lin('as26g', [[0, GL], [.35, G], [1, GD]], 'x1="0" y1="0" x2="1" y2="0"')}${lin('as26w', [[0, W], [.6, C], [1, YL]])}<path id="as26a" d="M110,404 Q250,440 390,404"/><path id="as26e" d="M12,488 Q250,566 488,488"/><path id="as26c" d="M80,610 Q250,652 420,610"/></defs>`
        + sil(all, K)
        // skirt in flounces: blue hem, lace, red
        + p(SK, 'url(#as26b)', 11, K) + clip('as26s', SK, range(8, i => { const a = 176 - i * 172 / 7; return ln(`M250,300 L${P(at(250, 300, 330, a))}`, BD, 7); }) + ln('M' + range2(40, i => P(at(250, 300, 286, 176 - i * 172 / 39))).join(' L'), BL, 7))
        + lace(258, 13) + p(fan(244, 10), W, 9, K) + p(fan(226, 9), 'url(#as26r)', 8, K)
        + clip('as26t', fan(226, 9), range(8, i => { const a = 176 - i * 172 / 7; return ln(`M250,300 L${P(at(250, 300, 250, a))}`, RD, 7) + ln(`M250,300 L${P(at(250, 300, 250, a - 5))}`, RL, 5); }))
        + p(PLA.d, H, 8, K)
        + both(p(ARM, S, 9, K) + ln('M30,316 C90,280 140,276 180,280', SL, 7) + ln('M-26,318 H-4', SD, 5))
        + p(TOR, C, 9, K) + p('M206,318 H294 L292,340 H208 Z', 'url(#as26b)', 8, K)
        + both(p(SLV, C, 9, K) + ln('M136,274 C132,284 134,294 140,302 M156,268 V300 M178,266 V300', CD, 5))
        + p('M222,240 C226,266 240,276 250,276 C260,276 274,266 278,240 Z', S, 7, K) + ln('M214,250 C220,280 238,290 250,290 C262,290 280,280 286,250', R, 8) + ln('M226,300 L236,312 L250,300 L264,312 L274,300', R, 5)
        + p(HAIR, H, 9, K) + p(HD, S, 9, K) + clip('as26h', HD, p('M270,120 C288,160 284,210 256,244 L300,240 V120 Z', SL, 0, 'none', ' opacity=".55"')) + p(HAIR, H, 8, K) + ln('M214,156 C220,136 234,124 250,122', HL, 7)
        + both(ln('M216,182 C222,176 232,176 238,182', K, 6) + dot(228, 188, 5.5, K)) + ln('M246,198 C248,204 254,204 256,200', SD, 5) + p('M230,212 C242,216 258,216 270,212 C266,228 234,228 230,212 Z', W, 6, RD) + both(dot(216, 206, 7, R, 0, 'none', ' opacity=".5"'))
        + range(4, i => ln(PLA.rib(.18 + i * .2, -.8, .8, .04), HL, 5)) + p('M302,256 l26,-4 l2,14 l-26,4 Z', R, 6, K)
        + range(5, i => dot(...at(294, 158, 13, i * 72 - 90), 9.5, '#F58FB4', 5, K)) + dot(294, 158, 7, Y, 4, K)
        // the bottles, one on another, in the colors of the flag
        + BY.map((y, i) => p(bot(y), 'url(#as26g)', 9, K) + clip('as26o' + i, bot(y), p(`M210,${y - 40} H290 V${y - 8} H210 Z`, W) + ln(`M210,${y - 36} H290`, R, 9) + ln(`M210,${y - 12} H290`, B, 9) + ln(`M241,${y - 74} V${y - 64} M223,${y - 46} V${y - 2}`, GH, 5)) + p(bot(y), 'none', 9, K)).join('')
        + p(ST, 'url(#as26y)', 10, K) + ln('M250,-188 L238,-160 L210,-156', W, 6)
        + words('as26a', 58, FN, 'JUEGO DE', 214, 'url(#as26w)', K, 14, 5) + words('as26e', 112, FN, 'ESTRELLAS', 448, 'url(#as26w)', K, 18, 6)
        + p(PLT, 'url(#as26y)', 10, K) + `<text font-family="${FS}" font-size="42" fill="${K}" text-anchor="middle"><textPath href="#as26c" startOffset="50%"${fit(306)}>ASUNCIÓN 2026</textPath></text>`
        + box(-74, -206, 648, 870); } };

  return out;
};
