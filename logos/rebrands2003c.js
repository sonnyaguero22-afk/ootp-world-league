// 2003: Karachi (the kingfisher going into a crown of water), Asunción (the giant anteater with the name on its stripe) and the
// All-Star Game in Milan (a baseball shirt half made on a tailor's stand). `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const fit = w => ` textLength="${n1(w)}" lengthAdjust="spacingAndGlyphs"`;
  const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${n1(x)}" y="${n1(y)}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
  const onPath = (id, size, fill, fam, t, w, extra = '') => `<text font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}><textPath href="#${id}" startOffset="50%" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text>`;
  const g = (tr, s) => `<g transform="${tr}">${s}</g>`;
  const P = q => q.map(n1).join(',');
  const poly = q => 'M' + q.map(P).join(' L') + ' Z';

  // ---------- Karachi: a kingfisher dives, and the splash is a crown ----------
  out['karachi_kings_2003.png'] = { colors: ['#0E4C6D', '#E8B23A', '#FFFFFF'],
    about: "Another king altogether: the kingfisher. It wears the club's own blue and gold, and it fishes by going into the water head first. In 2003 it does so in the middle of the club's crown, which this time is the splash. That is hardly an exaggeration, since a splash caught at the right moment really does stand up in a ring of points, and photographers call it a coronet. The common kingfisher lives all year on Gharo Creek, in the next district down the coast. And Karachi was a fishing village before it was anything else, called Kolachi, after a fisherwoman, people say. The band has the city's name in Urdu, کراچی.",
    svg: () => { const B = '#0E4C6D', BL = '#1F7CA8', BH = '#63BEDD', BX = '#A9E2F1', BD = '#083650', K = '#04202F', Y = '#E8B23A', YL = '#FFD977', YD = '#B97A18', W = '#FFFFFF', FN = 'Britannic Bold, Arial Black, sans-serif', FU = "'Segoe UI','Tahoma','DejaVu Sans'";
      // the bird, drawn facing right and then turned to point down
      const BILL = 'M196,-34 C246,-30 306,-14 356,6 C306,18 250,24 196,26 Z';
      const HEAD = 'M112,-62 C140,-84 186,-78 210,-44 C224,-18 218,20 194,42 C168,58 134,58 108,48 C80,20 82,-34 112,-62 Z';
      const BODY = 'M134,-66 C74,-78 -20,-62 -104,-30 L-184,-26 L-206,-6 L-180,14 L-104,20 C-54,66 40,84 122,54 C150,30 156,-30 134,-66 Z';
      const NEAR = 'M104,-52 C64,-116 -24,-186 -178,-222 C-166,-204 -158,-196 -148,-188 C-168,-190 -184,-190 -198,-188 C-182,-172 -170,-164 -156,-158 C-174,-156 -188,-152 -200,-146 C-180,-134 -164,-130 -148,-128 C-160,-122 -170,-114 -178,-104 C-156,-98 -138,-98 -122,-102 C-128,-92 -134,-82 -136,-72 C-110,-70 -90,-72 -74,-80 C-40,-52 30,-22 84,-22 Z';
      const FAR = 'M80,40 C50,98 -24,160 -160,196 C-150,182 -144,174 -136,166 C-154,168 -168,166 -180,164 C-166,150 -154,142 -142,138 C-158,134 -168,128 -178,120 C-160,112 -146,108 -132,108 C-142,100 -148,92 -152,84 C-130,80 -114,82 -100,86 C-60,68 0,40 60,22 Z';
      const HT = 'translate(120 0) scale(1.42) translate(-120 0)';
      const WT = 'translate(120 0) scale(.9 1.2) translate(-120 0)';
      const quill = (l, c, w) => l.map(d => ln(d, c, w)).join('');
      const bird = g(WT, p(FAR, YD, 11, K) + clip('kk0', FAR, p('M90,60 C40,60 -40,74 -100,60 L-60,20 L80,10 Z', Y) + p('M60,70 C20,120 -60,170 -160,196 L-190,150 C-110,150 -20,110 20,60 Z', B)) + quill(['M-10,96 C-50,128 -96,152 -142,164', 'M-24,84 C-64,108 -104,126 -146,136', 'M-36,72 C-70,88 -104,100 -136,106'], K, 5) + p(FAR, 'none', 11, K)
        + p(BODY, Y, 12, K) + clip('kk1', BODY, p('M160,20 C100,40 0,50 -120,6 L-120,90 H180 Z', YD) + p('M160,8 C90,30 10,34 -90,8 C10,60 100,70 160,30 Z', Y) + p('M170,-90 C80,-92 -40,-70 -230,-44 L-230,20 L-150,14 C-90,-6 0,-24 90,-18 L150,-30 Z', B) + p('M130,-74 C60,-78 -60,-56 -196,-22 C-90,-34 20,-52 130,-52 Z', BH) + ln('M20,44 q10,10 22,8 M-10,34 q10,10 22,8 M52,50 q10,10 22,6 M30,24 q10,10 22,8 M62,28 q10,10 22,6', YL, 5)) + p(BODY, 'none', 12, K) + ln('M-190,-8 L-118,-4 M-186,6 L-120,10', K, 5)
        + p(NEAR, B, 12, K) + clip('kk2', NEAR, p('M120,-40 C60,-90 -20,-140 -178,-222 L-120,-240 L120,-110 Z', BL) + p('M96,-24 C40,-30 -30,-54 -80,-92 L-150,-60 L0,20 Z', BD)
          + [[66, -66], [40, -86], [12, -106], [-18, -126], [-50, -146], [42, -58], [14, -78], [-14, -98], [-46, -118], [16, -52], [-10, -70], [-40, -90]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="10" ry="6" transform="rotate(32 ${x} ${y})" fill="${BH}"/>`).join('')) + quill(['M-76,-150 C-104,-168 -128,-178 -150,-188', 'M-78,-128 C-104,-142 -132,-152 -158,-158', 'M-74,-108 C-98,-118 -124,-126 -150,-128', 'M-62,-90 C-84,-98 -104,-102 -124,-102'], K, 6) + ln('M92,-54 C50,-104 -20,-156 -136,-198', BX, 6) + p(NEAR, 'none', 12, K))
        + g(HT, p(BILL, '#1A2A33', 9, K) + ln('M212,-20 C256,-18 296,-8 330,3', '#6E8894', 6) + p('M206,8 C250,10 300,8 340,7 C300,17 250,20 206,20 Z', '#D9622B') + ln('M200,2 C250,4 306,6 350,6', K, 4)
        + p(HEAD, B, 9, K) + clip('kk3', HEAD, p('M100,-90 H230 V-30 C190,-52 140,-52 100,-40 Z', BL) + [[126, -60], [146, -66], [166, -64], [184, -54], [136, -44], [156, -48], [176, -42]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="4" fill="${BX}"/>`).join('')
          + p('M206,-10 C180,-30 140,-24 116,4 C134,24 170,24 206,14 Z', Y) + p('M112,-6 C96,-4 92,16 104,30 C122,26 130,12 130,0 Z', W) + p('M216,16 C190,30 150,36 110,34 L110,70 H220 Z', W) + p('M200,16 C176,24 150,26 134,20 L150,32 C172,34 190,30 204,24 Z', B)) + p(HEAD, 'none', 9, K)
        + dot(182, -20, 13, K) + dot(186, -25, 5, W));
      const BT = 'translate(258 6) rotate(87)', birdSil = (c, w) => g(BT, g(WT, [BODY, NEAR, FAR].map(d => p(d, c, w, c)).join('')) + g(HT, p(HEAD, c, w / 1.42, c) + p(BILL, c, w / 1.42, c)));
      // the crown of water: a ring of points, the far side behind the bird
      const tips = [[4, 312], [158, 338], [342, 338], [496, 312]], base = [[44, 470], [180, 494], [320, 494], [456, 470]], val = [[88, 420], [250, 446], [412, 420]];
      const fr = () => { let d = `M${base[0]} C30,420 22,370 ${tips[0][0] - 9},${tips[0][1] + 6} Q${tips[0][0] - 2},${tips[0][1] - 12} ${tips[0][0] + 11},${tips[0][1] + 2} `; for (let i = 0; i < 3; i++) { const v = val[i], a = tips[i], b = tips[i + 1]; d += `C${n1(a[0] + 22)},${a[1] + 60} ${v[0] - 26},${v[1]} ${v[0]},${v[1]} C${v[0] + 26},${v[1]} ${n1(b[0] - 22)},${b[1] + 60} ${b[0] - 11},${b[1] + 3} Q${b[0]},${b[1] - 13} ${b[0] + 11},${b[1] + 3} `; } return d + `C478,370 470,420 ${base[3]} Q250,524 ${base[0]} Z`; };
      const FRONT = fr(), BACK = 'M40,450 C54,400 66,350 74,302 Q83,288 92,302 C100,350 128,380 158,384 C196,386 226,350 240,300 Q250,286 260,300 C274,350 304,386 342,384 C372,380 400,350 408,302 Q417,288 426,302 C434,350 446,400 460,450 Z';
      const drops = [[0, 278, 15], [158, 304, 14], [342, 304, 14], [500, 278, 15]];
      const BAND = 'M36,462 Q250,518 462,462 L450,566 Q250,618 50,566 Z', LOW = 'M58,560 Q250,614 442,560 L426,646 Q250,698 74,646 Z';
      const sil = (c, w) => birdSil(c, w) + p(FRONT, c, w, c) + p(BACK, c, w, c) + p(BAND, c, w, c) + p(LOW, c, w, c) + drops.map(([x, y, r]) => dot(x, y, r, c, w, c)).join('');
      const word = (dy, c, w) => onPath('kkw', 112, c, FN, 'KINGS', 330, w ? halo(c, w) : '').replace('<text ', `<text transform="translate(0 ${dy})" `);
      return box(-34, -208, 568, 908) + sil(K, 42) + sil(W, 28) + sil(K, 12)
        + p(BACK, BL, 11, K) + clip('kk4', BACK, p('M0,390 H500 V460 H0 Z', BD) + ln('M83,320 C86,370 96,400 120,430 M417,320 C414,370 404,400 380,430', BH, 7)) + p(BACK, 'none', 11, K)
        + g(BT, bird)
        + p(FRONT, BH, 11, K) + clip('kk5', FRONT, p('M0,440 Q120,470 250,462 T500,440 V540 H0 Z', BL) + tips.map(([x, y], i) => { const b = base[i]; return p(`M${x - 2},${y + 8} C${x - 8},${y + 60} ${n1(b[0] - 34)},${b[1] - 40} ${n1(b[0] - 40)},${b[1] + 10} L${b[0] - 10},${b[1] + 10} C${b[0] - 8},${b[1] - 50} ${x + 2},${y + 60} ${x - 2},${y + 8} Z`, W, 0, 'none', ' opacity=".85"') + p(`M${x + 6},${y + 14} C${x + 14},${y + 70} ${b[0] + 34},${b[1] - 40} ${b[0] + 44},${b[1] + 10} L${b[0] + 26},${b[1] + 10} C${b[0] + 18},${b[1] - 40} ${x + 6},${y + 70} ${x + 6},${y + 14} Z`, BL, 0); }).join('')) + p(FRONT, 'none', 11, K)
        + drops.map(([x, y, r]) => dot(x, y, r, Y, 8, K) + dot(x - 3, y - 4, 4, YL)).join('')
        + p(LOW, Y, 11, K) + clip('kk6', LOW, p('M40,618 Q250,672 460,618 V700 H40 Z', YD) + [92, 124, 156, 344, 376, 408].map(x => { const y = 624 - ((x - 250) / 192) ** 2 * 25; return g(`translate(${x} ${n1(y)})`, [0, 45, 90, 135].map(a => ln(`M-9,0 H9`, B, 5, ` transform="rotate(${a})"`)).join('') + dot(0, 0, 4, W)); }).join('')) + p(LOW, 'none', 11, K)
        + text(250, 648, 50, K, FU, 'کراچی', ' font-weight="700" direction="rtl"')
        + p(BAND, B, 12, K) + clip('kk7', BAND, p('M20,540 Q250,592 480,540 V640 H20 Z', BD)) + ln('M46,476 Q250,530 454,476 M56,556 Q250,606 444,556', Y, 7) + p(BAND, 'none', 12, K)
        + '<path id="kkw" d="M50,548 Q250,602 450,548" fill="none"/>' + word(5, K, 14) + word(0, K, 14) + word(0, W); } };

  // ---------- Asunción: the giant anteater, with the name on its stripe ----------
  out['asuncion_guaranies_2003.png'] = { colors: ['#A63A1E', '#F2E6CF', '#FFFFFF'],
    about: "The giant anteater has a tail as big as a banner, and bandeira, banner, is what Portuguese adds to its name. It also comes with its own sash, a black band edged in white that runs from the throat up over the back, and in 2003 the club wrote its name there. In Guaraní the animal is the jurumí, which is usually explained as little mouth. It has no teeth, and a tongue that can be more than half a meter long. Its front claws are so long that it walks on its knuckles. It lives on both sides of the Paraguay River, with its best refuge in the Chaco, the hot plain that begins across the water from Asunción, and it has disappeared from parts of the east. The language is doing better. Guaraní has been an official language of the country beside Spanish since the constitution of 1992, and in the census of 2002 more Paraguayans used it every day than Spanish.",
    svg: () => { const R = '#A63A1E', RL = '#CF5E37', RH = '#EE9264', RD = '#74220F', RX = '#481006', K = '#220A05', K2 = '#3E1A10', C = '#F2E6CF', CL = '#FFF9EC', CD = '#D3BE98', W = '#FFFFFF', FN = 'Franklin Gothic Heavy, Arial Black, sans-serif', FS = 'Rockwell Extra Bold, Rockwell, serif';
      const BODY = 'M-96,500 C-104,484 -98,468 -84,458 C-48,412 -8,346 28,304 C48,280 74,262 104,254 C132,232 166,206 204,184 C252,152 316,130 384,126 C470,120 552,142 592,190 C630,240 622,330 580,380 C520,420 380,424 270,418 C210,418 166,412 140,394 C126,384 112,382 96,386 C58,398 18,430 -20,464 C-44,486 -58,502 -74,510 C-86,514 -92,510 -96,500 Z';
      const spline = (pts, n = 14) => { const r = [], at = i => pts[Math.max(0, Math.min(pts.length - 1, i))];
        for (let i = 0; i < pts.length - 1; i++) for (let j = 0; j < n + (i === pts.length - 2 ? 1 : 0); j++) { const t = j / n, [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
          const f = k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3);
          const v = k => .5 * ((c[k] - a[k]) + 2 * (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t + 3 * (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t), dx = v(0), dy = v(1), l = Math.hypot(dx, dy) || 1;
          r.push([f(0), f(1), -dy / l, dx / l]); }
        return r; };
      // the tail, carried up over the back: a spine with long hair hanging off it
      const Q = spline([[566, 236], [636, 190], [676, 112], [654, 24], [570, -30], [456, -44], [340, -24], [236, 30]], 12), m = Q.length - 1, wd2 = i => { const v = i / m; return v < .45 ? 40 + 48 * Math.sin(v / .45 * Math.PI / 2) : v < .8 ? 88 - (v - .45) * 30 : 77.5 * (1 - (v - .8) / .2) ** .7; };
      const off = (i, k, fw = 0) => { const q = Q[Math.max(0, Math.min(m, Math.round(i)))], w = wd2(Math.max(0, Math.min(m, Math.round(i)))); return [q[0] + q[2] * w * k + q[3] * fw, q[1] + q[3] * w * k - q[2] * fw]; };
      const EDGE = k => Array.from({ length: Math.floor(m / 6) }, (_, j) => [off(j * 6, k * .94), off(j * 6 + 5, k * 1.12, 16)]).flat();
      const TAIL = poly([...EDGE(1), off(m, 0, 26), ...EDGE(-1).reverse()]);
      const ARM = 'M172,340 C164,400 170,436 162,474 C154,496 146,508 146,524 H248 C256,498 252,462 252,436 C258,396 272,360 280,320 Z', ARM2 = 'M96,370 C92,420 90,446 80,474 C70,496 62,508 60,524 H152 C160,490 172,440 190,390 Z';
      const LEG = 'M500,262 C462,296 456,350 474,392 C484,420 478,450 470,478 C464,500 456,510 456,524 H566 C578,500 574,466 570,440 C584,410 612,360 608,280 Z', LEG2 = 'M380,390 C390,430 388,462 380,488 C374,504 368,512 366,524 H452 L486,400 Z';
      // the sash: upper and lower edges, wide at the throat
      const u = x => 276 - (x - 108) * .252, l = x => 378 - (x - 108) * .3, SASH = `M96,${n1(u(96))} L640,${n1(u(640))} V${n1(l(640))} L166,${n1(l(166))} C136,360 108,320 96,${n1(u(96))} Z`;
      const wide = `M60,${n1(u(60) - 19)} L640,${n1(u(640) - 15)} V${n1(l(640) + 17)} L172,${n1(l(172) + 20)} C140,390 110,372 92,340 Z`;
      const word = 'GUARANÍES', wd = { G: 1.08, U: 1.02, A: 1.08, R: 1.04, N: 1.06, 'Í': .6, E: .88, S: .96 }, tot = [...word].reduce((s, c) => s + wd[c], 0);
      const letters = (fill, dx, dy, ex = '') => { let x = 142; const SP = 444; return [...word].map((c, i) => { const w = wd[c] / tot * SP * (1.08 - i * .02), m = x + w / 2; x += w; const t = u(m) + 16, b = l(m) - 11, h = b - t, s = h / 100 / .665 * (c === 'Í' ? .92 : 1); return `<g transform="translate(${n1(m + dx)} ${n1(b + dy)}) matrix(1 -.277 0 1 0 0)"><text x="0" y="0" font-family="${FN}" font-size="100" fill="${fill}" text-anchor="middle" transform="scale(${(w * .96 / 100).toFixed(3)} ${s.toFixed(3)})" textLength="100" lengthAdjust="spacingAndGlyphs"${ex}>${c}</text></g>`; }).join(''); };
      const claws = (x, y, s = 1) => [2, 1, 0].map(i => p(`M${x + i * 30 * s},${y - 24 * s} C${x - 26 * s + i * 30 * s},${y - 18 * s} ${x - 34 * s + i * 30 * s},${y - 2} ${x - 22 * s + i * 30 * s},${y + 6} C${x - 12 * s + i * 30 * s},${y - 4} ${x + 4 * s + i * 30 * s},${y - 4} ${x + 20 * s + i * 30 * s},${y - 8} Z`, CL, 6, K)).join('');
      const tuft = (l, c, w) => l.map(([x, y, len, a]) => { const t = a * Math.PI / 180, X = x + len * Math.cos(t), Y = y + len * Math.sin(t); return ln(`M${x},${y} Q${n1((x + X) / 2 + len * .14 * Math.sin(t))},${n1((y + Y) / 2 - len * .14 * Math.cos(t))} ${n1(X)},${n1(Y)}`, c, w); }).join('');
      const BASE = 'M40,524 H640 L622,598 H58 Z';
      const TONGUE = 'M-86,498 C-104,514 -128,524 -128,546 C-128,566 -106,572 -98,556';
      const MANE = 'M196,190 L190,164 L222,172 L222,146 L256,156 L262,130 L294,144 L306,118 L336,132 L352,108 L380,126 L402,104 L426,122 L450,104 L472,124 L520,140 L380,180 L220,220 Z';
      const GAP = 'M150,400 H560 V524 H150 Z', sil = (c, w) => [GAP, BODY, MANE, TAIL, ARM, ARM2, LEG, LEG2, BASE].map(d => p(d, c, w, c)).join('') + ln(TONGUE, c, w + 10) + dot(120, 246, 20, c, w, c) + claws(168, 524).replace(/fill="[^"]*" stroke="[^"]*" stroke-width="[^"]*"/g, `fill="${c}" stroke="${c}" stroke-width="${w}"`) + claws(80, 524, .9).replace(/fill="[^"]*" stroke="[^"]*" stroke-width="[^"]*"/g, `fill="${c}" stroke="${c}" stroke-width="${w}"`);
      const weave = x => range(4, i => p(`M${x + i * 26},561 l13,-17 l13,17 l-13,17 Z`, i % 2 ? R : C) + dot(x + 13 + i * 26, 561, 4, i % 2 ? C : R));
      return box(-152, -146, 930, 770) + sil(K, 44) + sil(W, 29) + sil(K, 13)
        + p(TAIL, RD, 13, K) + clip('ag0', TAIL, range(11, j => { const k = -.85 + j * .17, a = [0, 5, 2, 7, 1, 6, 3, 0, 5, 2, 6][j]; return [0, 1, 2, 3, 4].map(t => { const i0 = a + t * 18, i1 = i0 + 13; if (i1 > m + 2) return ''; const r = Array.from({ length: 7 }, (_, e) => off(i0 + (i1 - i0) * e / 6, k * (1 + e * .02))); return ln('M' + r.map(P).join(' L'), [RL, R, RX, R, RH, R, RX, RL, R, RX, RL][(j + t) % 11], 8); }).join(''); }))
        + p(TAIL, 'none', 13, K)
        + p(GAP, K) + p(LEG2, RD, 12, K) + p(ARM2, CD, 12, K) + clip('ag1', ARM2, p('M50,462 L190,474 V496 L50,484 Z', K)) + claws(80, 522, .9)
        + p(MANE, RD, 13, K) + p(BODY, R, 13, K)
        + clip('ag2', BODY, p('M150,250 C300,90 520,90 640,220 L590,220 C490,160 330,160 200,262 Z', RL)
          + p('M230,430 C360,410 500,380 640,250 V460 H200 Z', RD)
          + tuft([[290, 380, 40, 20], [330, 366, 40, 18], [372, 352, 40, 16], [412, 340, 38, 16], [310, 404, 40, 10], [352, 392, 40, 10], [394, 378, 38, 12], [434, 364, 30, 14]], RX, 7)
          + tuft([[262, 176, 34, -2], [302, 160, 34, 0], [344, 150, 34, 4], [388, 144, 34, 6], [432, 144, 34, 10], [474, 150, 34, 16], [514, 164, 30, 24]], RH, 6)
          // the head: long, with light cheeks
          + p('M-120,520 C-60,470 10,400 84,366 L130,420 L-60,530 Z', CD) + p('M-110,470 C-50,400 0,320 40,284 L120,240 C80,300 10,370 -90,484 Z', RL) + tuft([[4, 372, 22, 122], [-18, 402, 22, 124], [-40, 430, 22, 126], [28, 344, 20, 120]], RD, 7))
        + p(BODY, 'none', 13, K) + clip('ag6', LEG, p(LEG, R) + p('M540,240 C556,330 540,400 536,430 V540 H640 V240 Z', RD) + p('M440,470 H600 V540 H440 Z', RX) + tuft([[486, 340, 30, 60], [512, 326, 30, 62], [498, 382, 30, 64], [526, 368, 30, 66], [496, 426, 28, 70], [522, 414, 28, 70]], RX, 7))
        + ln('M476,296 C458,326 460,362 474,392 C484,420 478,450 470,478 C464,500 456,510 456,524 H566 C578,500 574,466 570,440 C574,430 580,418 586,404', K, 13)
        + [482, 508, 534].map(x => ln(`M${x},524 v-16`, C, 10)).join('')
        + p(ARM, C) + clip('ag4', ARM, p('M232,320 C224,410 214,460 214,530 H290 V320 Z', CD) + p('M130,466 L270,472 V496 L130,490 Z', K) + tuft([[190, 392, 26, 84], [212, 410, 26, 84], [190, 430, 24, 86]], CD, 6)) + ln('M170,392 C168,420 168,450 162,474 C154,496 146,508 146,524 H248 C256,498 252,462 252,436 C254,424 257,412 260,402', K, 13) + claws(168, 522)
        + clip('ag5', BODY, p(wide, CL) + p(SASH, K) + p(`M96,${n1(u(96))} L640,${n1(u(640))} V${n1(u(640) + 8)} L102,${n1(u(102) + 9)} Z`, K2))
        + clip('ag7', `M-160,-200 H720 V${n1(l(720) + 24)} L175,${n1(l(175) + 24)} L128,392 V600 H-160 Z`, p(BODY, 'none', 13, K))
        + letters(RL, 0, 6) + letters(W, 0, 0)
        // eye, ear, nostril and tongue
        + dot(120, 246, 20, RL, 12, K) + dot(122, 248, 8, RX)
        + p('M22,356 C28,336 52,326 72,332 C68,352 46,368 22,356 Z', K) + dot(48, 344, 6, W) + ln('M12,340 C24,322 50,312 76,316', K, 8) + p('M-88,478 C-80,470 -70,472 -68,478 C-72,488 -82,488 -88,478 Z', K) + ln('M-84,502 C-56,490 -30,462 -6,440', K, 7)
        + ln(TONGUE, K, 20) + ln(TONGUE, '#E9736A', 10)
        + p(BASE, RX, 13, K) + p('M48,531 H632 L630,541 H50 Z', RD) + weave(76) + weave(500) + text(340, 583, 62, C, FS, 'ASUNCIÓN', fit(290)); } };

  // ---------- The 2003 All-Star Game in Milan: a shirt half made ----------
  out['allstar_2003.png'] = { colors: ['#1C2C50', '#F4EAD6', '#C8202F', '#F2C230'],
    about: "The All-Star shirt is still on the tailor's stand. One half of it is finished, in blue wool with a chalk stripe, and has its sleeve. The other is bare canvas held together with long red basting stitches, which come out once the cloth is sewn for good, and its star is only pinned on. Milan became one of the capitals of ready-to-wear in the 1970s, but it was in the trade long before that: the English word milliner comes from Milaner, someone who sold fine goods from Milan. The name of the game, Partita delle Stelle, is on the tape measure.",
    svg: () => { const N = '#1C2C50', NL = '#34508A', NH = '#6E8DC4', ND = '#101A33', K = '#0A1020', C = '#F4EAD6', CL = '#FFFBF0', CD = '#D8C6A2', R = '#C8202F', RD = '#7E0E1B', RL = '#EE5560', Y = '#F2C230', YD = '#B9830F', W = '#FFFFFF', WD = '#8A5227', WL = '#C08445', WX = '#4E2A12', FN = 'Magneto, Brush Script MT, cursive', FT = 'Tw Cen MT Condensed Extra Bold, Impact, sans-serif';
      const T = 'M176,62 C150,74 118,84 92,98 C98,160 116,230 124,290 C126,340 116,392 100,440 C170,470 330,470 400,440 C384,392 374,340 376,290 C384,230 402,160 408,98 C382,84 350,74 324,62 C300,92 200,92 176,62 Z';
      const LS = 'M92,98 C60,108 40,128 26,156 L-22,262 C6,286 48,300 86,304 L112,222 Z', NECK = 'M186,20 C190,46 188,58 176,66 C204,96 296,96 324,66 C312,58 310,46 314,20 Z', CAP = 'M182,18 C184,-4 216,-16 250,-16 C284,-16 316,-4 318,18 C300,32 200,32 182,18 Z';
      const HOLE = 'M408,98 C384,120 374,170 384,222 C396,228 404,226 408,214 C418,176 420,130 408,98 Z';
      const STAND = 'M226,440 H274 L268,500 C268,512 300,520 340,528 V546 H160 V528 C200,520 232,512 232,500 Z';
      const TAPE = 'M18,342 Q250,424 482,342 L488,410 Q250,496 12,410 Z', TE1 = 'M430,384 C470,392 502,420 498,470 L494,540 L448,536 C452,500 454,470 446,452 C440,440 428,436 414,440 Z';
      const word = (dy, f, s, w) => `<g transform="translate(250 ${238 + dy}) rotate(-7)"><text x="0" y="0" font-family="${FN}" font-size="128" fill="${f}" text-anchor="middle" textLength="392" lengthAdjust="spacingAndGlyphs"${w ? halo(s, w) : ''}>Milano</text></g>`;
      const sil = (c, w) => [T, LS, NECK, CAP, HOLE, STAND, TAPE, TE1].map(d => p(d, c, w, c)).join('') + word(0, c, c, w + 14);
      const st = (d, c = R, w = 6) => ln(d, c, w, ' stroke-dasharray="15 13"');
      const S5 = (x, y, r, k = .45) => Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * k : r; return [x + q * Math.cos(a), y + q * Math.sin(a)]; });
      const star = S5(332, 132, 36), pin = (x, y, a) => g(`translate(${x} ${y}) rotate(${a})`, ln('M0,0 H26', K, 7) + ln('M0,0 H26', W, 3) + dot(0, 0, 6.5, RL, 4, K));
      return box(-46, -44, 576, 618) + sil(K, 42) + sil(W, 28) + sil(K, 12)
        + p(STAND, WD, 11, K) + p('M236,452 H250 L246,500 C246,516 210,526 172,534 H160 V528 C200,520 232,512 232,500 Z', WL) + ln('M166,540 H334', WX, 7)
        + p(NECK, CD, 11, K) + p('M196,26 C200,50 196,62 190,68 C200,78 214,84 228,86 C216,66 214,44 214,28 Z', CL) + p(CAP, WD, 11, K) + p('M192,10 C200,-4 226,-9 250,-9 C236,0 214,6 200,18 Z', WL)
        + p(HOLE, C, 11, K) + p('M400,120 C392,150 392,186 398,212 C408,190 410,150 400,120 Z', CD)
        // the finished half
        + p(LS, N, 12, K) + clip('am0', LS, range(9, i => ln(`M${10 + i * 14},70 L${-60 + i * 14},330`, NH, 2.5)) + p('M112,222 L86,304 L50,300 L96,190 Z', ND, 0, 'none', ' opacity=".6"') + p('M-26,250 C4,274 50,290 92,292 L88,312 C40,308 0,296 -34,270 Z', R)) + ln('M-14,247 C14,268 52,280 92,283', W, 5) + p(LS, 'none', 12, K)
        + p(T, C, 12, K)
        + clip('am1', T, p('M60,40 H250 V480 H60 Z', N) + p('M84,90 C120,80 150,70 180,60 L196,84 C150,100 120,110 100,130 Z', NL) + range(12, i => ln(`M${92 + i * 14},50 C${98 + i * 13},200 ${104 + i * 12},320 ${92 + i * 14},470`, NH, 2.5)) + p('M92,110 C110,200 130,260 128,320 C126,380 112,420 96,450 L140,460 C156,400 160,320 150,260 C140,200 120,150 92,110 Z', ND, 0, 'none', ' opacity=".55"')
          // the canvas half: weave, shade, seams
          + range(24, i => ln(`M250,${60 + i * 17} H420`, CD, 1.6)) + range(11, i => ln(`M${262 + i * 15},50 V470`, CD, 1.6)) + p('M408,110 C390,200 372,260 374,320 C376,380 388,420 404,450 L360,460 C346,400 340,320 352,260 C362,200 380,150 408,110 Z', CD) + p('M262,84 L300,78 L280,470 H262 Z', CL)
          + st('M392,112 C372,170 366,230 364,290 C362,350 372,400 384,440') + st('M326,82 C318,150 306,220 306,290 C306,340 310,400 316,450') + st('M330,82 C350,92 374,102 398,108')
          + p('M238,70 H266 V470 H238 Z', C) + ln('M238,80 V470 M266,80 V470', K, 5) + ln('M233,88 V470', R, 5))
        + [150, 290, 336].map(y => dot(252, y, 10, y < 160 ? W : CL, 5, K) + dot(249, y, 2, K) + dot(255, y, 2, K)).join('')
        + p('M176,62 C200,92 300,92 324,62 L336,72 C312,112 270,112 252,130 C234,112 190,112 164,72 Z', R, 9, K) + ln('M176,76 C196,100 234,104 250,118', RL, 5) + p(T, 'none', 12, K)
        + p(poly(star), Y, 8, K) + star.map((q, i) => i % 2 ? '' : p(poly([[332, 132], q, star[(i + 1) % 10]]), YD)).join('') + p(poly(star), 'none', 7, K) + pin(296, 112, 24) + pin(376, 110, 154) + pin(352, 172, -122)
        // the script
        + word(8, K, K, 22) + word(0, K, K, 22) + word(0, W, W, 11) + word(4, RD) + word(0, R)
        // the tape
        + p(TE1, YD, 11, K) + p('M452,468 L494,472 L490,532 L452,529 Z', Y) + range(5, i => ln(`M${454},${478 + i * 13} h${i % 2 ? 14 : 24}`, K, 4)) + p('M449,530 L495,534 L493,550 L448,546 Z', '#D5DBE3', 7, K)
        + p(TAPE, Y, 12, K) + clip('am2', TAPE, p('M10,394 Q250,480 490,394 V430 Q250,510 10,430 Z', YD, 0, 'none', ' opacity=".55"') + range(39, i => { const x = 22 + i * 12, y = v => 342 + 41 * (1 - ((v - 250) / 232) ** 2); return ln(`M${x},${n1(y(x) - 6)} v${i % 5 === 2 ? 24 : 15}`, K, 3.5); })) + p(TAPE, 'none', 12, K)
        + '<path id="amt" d="M20,402 Q250,484 480,402" fill="none"/>' + onPath('amt', 47, K, FT, 'PARTITA DELLE STELLE 2003', 416); } };

  return out;
};
