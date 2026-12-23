// National crests due by the 2004 World Baseball Classic (CLASSIC.md, data/classic-crests.json): Argentina from 1980, Nigeria from
// 1992, Costa Rica from 2000, and Colombia, the Netherlands and Thailand from 2004, each the crest of a baseball team built on its
// country's own emblem. `data-edge` marks the outline the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const ln = (d, c, w) => p(d, 'none', w, c);
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const at = (x, y, g, r = 0, s = 1) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(r)}) scale(${s})">${g}</g>`;
  const mir = g => `<g transform="translate(500 0) scale(-1 1)">${g}</g>`;
  const both = g => g + mir(g);
  const polar = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)];
  const cubic = ([a, b, c, d], t) => { const u = 1 - t, f = i => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i], g = i => 3 * u * u * (b[i] - a[i]) + 6 * u * t * (c[i] - b[i]) + 3 * t * t * (d[i] - c[i]), l = Math.hypot(g(0), g(1)) || 1; return [f(0), f(1), g(0) / l, g(1) / l]; };
  const off = ([x, y, tx, ty], a, c) => `${n1(x + tx * a - ty * c)},${n1(y + ty * a + tx * c)}`;
  // Baseball stitches along a cubic: n little v's, `a` long and `c` wide.
  const stitches = (c, n, a, w, col, sw, t0 = .05, t1 = .95) => ln(range(n, i => { const q = cubic(c, t0 + (t1 - t0) * i / (n - 1)); return `M${off(q, -a, -w)} L${off(q, a, 0)} L${off(q, -a, w)} `; }), col, sw);
  const starD = (x, y, r, rot = 0) => 'M' + Array.from({ length: 10 }, (_, i) => polar(x, y, i % 2 ? r * .42 : r, -90 + rot + i * 36).map(n1).join(',')).join(' L') + ' Z';
  // A feather from one point to another, half width h, round for the last part r.
  const feather = (x0, y0, x1, y1, h, r = .3) => { const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, P = (t, s) => `${n1(x0 + ux * L * t - uy * h * s)},${n1(y0 + uy * L * t + ux * h * s)}`; return { d: `M${P(0, -.6)} L${P(1 - r, -1)} Q${P(.98, -.9)} ${P(1, 0)} Q${P(.98, .9)} ${P(1 - r, 1)} L${P(0, .6)} Z`, side: `M${P(0, 0)} L${P(1, 0)} Q${P(.98, .9)} ${P(1 - r, 1)} L${P(0, .6)} Z`, rib: `M${P(.3, 0)} L${P(.9, 0)}` }; };
  // Feathers from points along one curve to points along another, the first `f` of the way.
  const plumes = (B, E, n, f, w, r = .25) => Array.from({ length: n }, (_, i) => { const t = i / (n - 1), a = cubic(B, t), b = cubic(E, t); return feather(a[0], a[1], a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, w, r); });
  const row = (r, c, side, rib, K, w = 7) => r.map(q => p(q.d, c, w, K) + p(q.side, side) + ln(q.rib, rib, 3.5)).join('');
  const word = (x, y, size, fam, t, w, c, sw = 0, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${c}" stroke="${c}" stroke-width="${sw}" stroke-linejoin="round" text-anchor="middle" textLength="${w}" lengthAdjust="spacingAndGlyphs"${extra}>${t}</text>`;
  // A bat standing on its knob at 0,0: L long, r the barrel's half width.
  const batD = (L, r) => `M${-r * .52},0 C${-r * .56},-14 ${-r * .3},-16 ${-r * .34},-24 C${-r * .34},${-L * .35} ${-r * .62},${-L * .5} ${-r},${-L * .74} L${-r},${-L + r * .7} C${-r},${-L - r * .1} ${r},${-L - r * .1} ${r},${-L + r * .7} L${r},${-L * .74} C${r * .62},${-L * .5} ${r * .34},${-L * .35} ${r * .34},-24 C${r * .3},-16 ${r * .56},-14 ${r * .52},0 Z`;

  // ---------- Argentina: the two hands of the arms, on a bat ----------
  out['wbc_arg_1980.png'] = { colors: ['#75AADB', '#FFFFFF', '#F6B40E'],
    about: 'On Argentina\'s arms, which began as the seal of the Assembly of 1813, two hands clasp a pike with a red cap of liberty on its point. They stand for the union of the country\'s peoples. On the ballclub\'s crest the pike is a bat, and the hands hold it one above the other, the way a batter does. The rest is from the arms too: the oval of sky blue over white, the rising sun and the laurel. The crest dates from 1980, under the military government that seized power in March 1976. Thousands of people were kidnapped, killed and made to disappear in those years. Elections brought democracy back in 1983.',
    svg: () => { const K = '#10233F', W = '#FFFFFF', S = '#D5E0EC', B = '#75AADB', Bl = '#A9CEF0', Bd = '#4A82B8', Y = '#F6B40E', Yl = '#FFE07A', Yd = '#C07A08', R = '#D3202F', Rl = '#F05A5E', Rd = '#8F0F1E', T = '#D9A05A', Tl = '#F3CB8E', Td = '#A56A2C', G = '#2F8A4C', Gl = '#62B878', Gd = '#1B5A30';
      const OV = 'M250,72 C356,72 430,170 430,290 C430,410 356,508 250,508 C144,508 70,410 70,290 C70,170 144,72 250,72 Z';
      const sx = 250, sy = 82, rays = Array.from({ length: 13 }, (_, i) => { const a = -180 + i * 15, P = (r, s) => polar(sx, sy, r, a).map((v, k) => n1(v + s * (k ? Math.cos(a * Math.PI / 180) : -Math.sin(a * Math.PI / 180)))).join(','); return i % 2 ? `M${P(70, -12)} C${P(92, -24)} ${P(108, 6)} ${P(136, -4)} C${P(120, 16)} ${P(96, -2)} ${P(70, 12)} Z` : `M${P(70, -13)} L${P(146, 0)} L${P(70, 13)} Z`; });
      const SUN = `M${sx - 82},${sy} A82,82 0 0 1 ${sx + 82},${sy} V130 H${sx - 82} Z`;
      const leafs = Array.from({ length: 10 }, (_, i) => { const a = 118 + i * 11.5, x = 250 + 188 * Math.cos(a * Math.PI / 180), y = 290 + 224 * Math.sin(a * Math.PI / 180), dir = Math.atan2(224 * Math.cos(a * Math.PI / 180), -188 * Math.sin(a * Math.PI / 180)) * 180 / Math.PI; return [x, y, dir]; });
      const LF = 'M0,0 C16,-24 48,-28 74,-10 C54,10 22,14 0,0 Z', LH = 'M0,0 C24,-8 48,-12 74,-10 C54,10 22,14 0,0 Z';
      const leaf = (x, y, d) => [[-34], [22]].map(([o]) => at(x, y, p(LF, G, 7, K) + p(LH, o < 0 ? Gl : Gd) + ln('M8,-2 C28,-9 46,-11 60,-10', K, 3), d + o, o < 0 ? .98 : .8)).join('');
      const BAT = batD(316, 40), bx = 250, by = 482;
      const CAP = 'M196,222 C190,176 206,126 250,112 C296,98 340,116 344,146 C346,168 322,176 308,164 C300,170 304,196 306,222 C274,236 228,236 196,222 Z';
      const hand = (sk, skl, skd) => p('M-190,-34 C-130,-34 -96,-32 -66,-42 C-46,-50 -20,-48 0,-40 V42 C-24,50 -52,50 -74,40 C-104,34 -140,36 -190,36 Z', sk, 9, K) + p('M-190,14 C-130,12 -90,22 -20,22 V40 C-50,46 -70,38 -80,36 C-110,30 -150,32 -190,32 Z', skd);
      const fingers = (sk, skl, skd) => range(4, i => { const y = -40 + i * 21, e = [44, 50, 48, 40][i]; return p(`M-22,${y} H${e - 10} C${e + 6},${y} ${e + 6},${y + 21} ${e - 10},${y + 21} H-22 C-36,${y + 20} -36,${y + 1} -22,${y} Z`, sk, 7, K) + ln(`M-16,${y + 6.5} H${e - 12}`, skl, 5) + ln(`M-14,${y + 16.5} H${e - 12}`, skd, 4); })
        + p('M-92,-34 C-70,-58 -40,-66 -12,-62 C10,-60 26,-54 24,-42 C22,-32 6,-34 -10,-34 C-26,-32 -34,-22 -42,-8 C-54,0 -80,-4 -92,-34 Z', sk, 7, K) + ln('M-66,-42 C-46,-54 -20,-54 6,-50', skl, 6);
      const cuff = p('M-212,-46 H-140 C-134,-20 -134,20 -140,46 H-212 Z', W, 9, K) + p('M-212,-46 H-196 V46 H-212 Z M-180,-46 H-162 C-160,-20 -160,20 -162,46 H-180 Z', B) + p('M-212,24 H-137 L-140,46 H-212 Z', '#10233F22');
      const s1 = ['#E2A778', '#F8D2AE', '#B97A4C'], s2 = ['#B4744A', '#D99C70', '#84502F'];
      const H1 = [250, 316], H2 = [250, 402];
      const PL = 'M14,440 C90,470 170,482 250,482 C330,482 410,470 486,440 L500,524 C420,556 330,568 250,568 C170,568 80,556 0,524 Z';
      const nm = (c, w) => `<path id="arg80t" d="M20,512 Q250,584 480,512" fill="none"/><text font-family="Rockwell, 'DejaVu Serif', serif" font-weight="800" font-size="66" text-anchor="middle" fill="${c}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"><textPath href="#arg80t" startOffset="50%">ARGENTINA</textPath></text>`;
      const sil = (c, w) => rays.map(d => p(d, c, w, c)).join('') + p(SUN, c, w, c) + p(OV, c, w, c) + both(leafs.map(([x, y, d]) => [-34, 22].map(o => at(x, y, p(LF, c, w, c), d + o, o < 0 ? .98 : .8)).join('')).join('')) + p(PL, c, w, c);
      return box(-28, -84, 556, 674) + sil(K, 42) + sil(W, 28) + sil(K, 14)
        + rays.map((d, i) => p(d, i % 2 ? Yd : Y, 7, K)).join('') + p(SUN, Y, 9, K) + p('M178,82 A72,72 0 0 1 250,10 C216,22 200,52 198,88 Z', Yl)
        + both(ln('M194,46 C206,34 226,34 238,44', K, 6) + dot(218, 56, 6.5, K))
        + p(OV, W, 11, K) + clip('arg80o', OV, p('M60,60 H440 V290 H60 Z', B) + p('M60,60 H440 V100 C300,84 130,130 104,290 H60 Z', Bl) + p('M440,120 C410,180 410,240 408,290 H440 Z', Bd) + p('M440,290 H400 C396,400 330,470 220,500 H440 Z', S) + ln('M60,290 H440', K, 7)) + p(OV, 'none', 11, K)
        + both(leafs.map(q => leaf(...q)).join(''))
        + at(...H1, hand(...s1) + cuff) + mir(at(...H2, hand(...s2) + cuff))
        + at(bx, by, p(BAT, T, 9, K) + clip('arg80b', BAT, p('M-44,0 V-330 H-22 C-20,-220 -6,-130 -6,0 Z', Tl) + p('M46,0 V-330 H22 C22,-220 6,-110 6,0 Z', Td) + ln('M0,-268 C8,-246 -4,-226 2,-206 M11,-262 C15,-242 8,-226 11,-212', Td, 4)))
        + `<g transform="translate(250 212) scale(.86) translate(-250 -254)">` + p(CAP, R, 10, K) + clip('arg80c', CAP, p('M190,240 C196,170 214,130 262,112 L250,100 H180 V240 Z', Rl) + p('M270,240 C266,196 276,166 308,158 L350,150 V180 H320 V240 Z', Rd)) + ln('M308,164 C296,152 280,150 266,156', K, 6) + p('M190,208 C230,224 272,224 312,208 L314,232 C272,250 228,250 188,232 Z', Rl, 9, K) + '</g>'
        + at(...H1, fingers(...s1)) + mir(at(...H2, fingers(...s2)))
        + p(PL, B, 11, K) + clip('arg80p', PL, p('M0,430 C90,470 170,480 250,480 C330,480 410,470 500,430 V452 C410,484 330,494 250,494 C170,494 90,484 0,452 Z', Bl) + p('M-10,516 C90,550 170,556 250,556 C330,556 410,550 510,516 V580 H-10 Z', Bd)) + p(PL, 'none', 11, K)
        + nm(K, 14) + nm(W, 1); } };

  // ---------- Nigeria: the red eagle of the arms ----------
  out['wbc_nga_1992.png'] = { colors: ['#008751', '#FFFFFF', '#D21F2B'],
    about: 'The crest of 1960 left out the red eagle that stands on top of Nigeria\'s arms, where it means strength. This one is all eagle. On the arms it stands on a wreath of twisted green and white cloth. Here the cloth is wound round a baseball bat, and the eagle has the bat in its claws. The shield behind is the flag that Taiwo Akinkunmi, a student, designed in 1959, green, white and green, flown from independence on October 1, 1960. The crest dates from 1992. The army had ruled the country since the last day of 1983.',
    svg: () => { const K = '#071A12', W = '#FFFFFF', S = '#CFDCD4', G = '#008751', Gl = '#35B87E', Gd = '#005432', R = '#D21F2B', Rl = '#F2574F', Rd = '#8E0D1C', Rx = '#5E0714', Y = '#F6B72C', Yl = '#FFE08A', Yd = '#BB7A0C';
      const SH = 'M92,120 C150,132 206,120 250,92 C294,120 350,132 408,120 V300 C408,364 350,398 250,424 C150,398 92,364 92,300 Z';
      const B0 = [[216, 262], [150, 268], [92, 214], [66, 112]], E0 = [[116, 372], [-10, 372], [-104, 190], [-14, -62]];
      const r1 = plumes(B0, E0, 10, 1, 21, .3), r2 = plumes(B0, E0, 9, .66, 21, .3), r3 = plumes(B0, E0, 8, .36, 20, .4);
      const ARM = 'M236,214 C190,226 142,196 112,150 C98,128 84,98 62,92 C44,90 38,110 46,132 C66,200 120,276 206,290 Z';
      const wing = row(r1, Rd, Rx, R, K) + row(r2, R, Rd, Rl, K) + row(r3, Rl, R, '#FF9A8A', K, 6) + p(ARM, R, 9, K) + p('M216,222 C176,222 136,196 108,156 C94,132 80,104 62,102 C54,104 54,116 60,128 C90,176 150,230 216,240 Z', Rl);
      const tail = [-2, 2, -1, 1, 0].map(i => feather(250 + i * 12, 330, 250 + i * 34, 416 - Math.abs(i) * 10, 21, .25));
      const BODY = 'M250,150 C304,160 330,210 322,268 C316,322 286,356 250,366 C214,356 184,322 178,268 C170,210 196,160 250,150 Z';
      const HEAD = 'M200,204 C196,176 204,150 204,122 C206,70 246,40 292,46 C326,50 346,72 346,98 L330,128 C318,132 310,142 312,162 L326,196 L300,190 L292,214 L268,198 L250,222 L232,200 L212,214 Z';
      const BEAK = 'M326,72 C360,66 394,82 398,116 C400,134 392,148 382,156 C378,136 366,130 346,132 C330,132 318,130 310,122 C308,100 312,84 326,72 Z';
      const LEG = 'M196,318 C188,346 190,366 200,388 L236,388 C246,366 246,344 240,318 Z';
      const claw = range(3, i => p(`M${184 + i * 22},384 C${184 + i * 22},372 ${204 + i * 22},372 ${204 + i * 22},384 V412 C${204 + i * 22},422 ${198 + i * 22},432 ${192 + i * 22},440 C${186 + i * 22},430 ${184 + i * 22},420 ${184 + i * 22},412 Z`, Y, 6, K) + p(`M${185 + i * 22},414 H${203 + i * 22} C${202 + i * 22},424 ${198 + i * 22},432 ${192 + i * 22},440 C${187 + i * 22},432 ${185 + i * 22},424 ${185 + i * 22},414 Z`, '#6B7C73') + ln(`M${190 + i * 22},384 V402`, Yl, 4));
      const BAT = batD(480, 25);
      const batt = at(492, 408, p(BAT, W, 9, K) + clip('nga92b', BAT, range(14, i => p(`M-40,${-30 - i * 40} L40,${-62 - i * 40} V${-42 - i * 40} L-40,${-10 - i * 40} Z`, G)) + p('M-40,20 V-500 H-9 V20 Z', '#00000026')) + p(BAT, 'none', 9, K), -90);
      const F = "'Arial Black', 'DejaVu Sans', sans-serif", nm = (c, w, dy = 0) => word(250, 532 + dy, 104, F, 'NIGERIA', 452, c, w, ' font-weight="900"');
      const sil = (c, w) => p(SH, c, w, c) + both(r1.map(q => p(q.d, c, w, c)).join('') + p(ARM, c, w, c)) + p(HEAD, c, w, c) + p(BEAK, c, w, c) + at(492, 408, p(BAT, c, w, c), -90) + nm(c, w + 8);
      return box(-42, -84, 584, 648) + sil(K, 42) + sil(W, 28) + sil(K, 14) + p('M30,400 H470 V520 H30 Z', K)
        + p(SH, W, 10, K) + clip('nga92s', SH, p('M80,80 H188 V450 H80 Z', G) + p('M312,80 H420 V450 H312 Z', Gd) + ln('M188,80 V450 M312,80 V450', K, 7)) + p(SH, 'none', 10, K)
        + tail.map(q => p(q.d, Rd, 8, K) + p(q.side, Rx) + ln(q.rib, R, 4)).join('') + both(wing)
        + p(BODY, R, 9, K) + clip('nga92c', BODY, [0, 1, 2, 3, 4].map(r => range(6, i => { const x = 140 + i * 44 + (r % 2 ? 22 : 0), y = 206 + r * 32; return p(`M${x - 22},${y - 14} C${x - 22},${y + 14} ${x - 8},${y + 24} ${x},${y + 28} C${x + 8},${y + 24} ${x + 22},${y + 14} ${x + 22},${y - 14}`, r % 2 ? Rl : R, 5, Rx) + p(`M${x + 2},${y - 14} L${x},${y + 22} C${x + 8},${y + 18} ${x + 18},${y + 10} ${x + 19},${y - 14} Z`, Rd); })).reverse().join('')) + p(BODY, 'none', 9, K)
        + batt + both(p(LEG, Rl, 8, K) + p('M220,322 H242 C244,344 244,364 234,384 H216 Z', R) + claw)
        + p(HEAD, Rl, 9, K) + clip('nga92h', HEAD, p('M200,40 H350 V60 C290,46 226,66 222,130 C222,160 214,190 216,220 H190 Z', '#FF9A8A') + p('M312,120 C290,140 286,170 292,220 H340 V120 Z', R) + ln('M236,150 L230,184 M262,156 L256,194 M284,150 L282,182', Rd, 6)) + p(HEAD, 'none', 9, K)
        + p(BEAK, Y, 9, K) + clip('nga92k', BEAK, p('M320,60 H400 V100 C372,82 342,84 316,98 Z', Yl) + p('M310,112 C340,122 376,116 392,140 L380,160 L300,136 Z', Yd)) + ln('M314,114 C330,120 346,118 358,114', K, 6) + dot(344, 92, 4.5, K)
        + p('M256,84 L318,100 C312,120 284,124 268,110 Z', Yl, 5, K) + dot(296, 104, 8, K) + p('M240,68 C270,70 300,78 326,94 L318,106 C292,94 268,88 246,86 Z', K, 3, K)
        + nm(K, 20, 0) + nm(W, 6) + nm(G, 0) + `<clipPath id="nga92n">${nm(G, 0)}</clipPath><g clip-path="url(#nga92n)">${p('M0,444 H500 V478 H0 Z', Gl)}${p('M0,511 H500 V544 H0 Z', Gd)}</g>`; } };

  // ---------- Costa Rica: the three smoking volcanoes over the flag ----------
  out['wbc_crc_2000.png'] = { colors: ['#002B7F', '#FFFFFF', '#CE1126'],
    about: 'Three volcanoes stand on Costa Rica\'s arms, for the country\'s three mountain ranges. On the arms before 1998 no smoke came from them. A decree of May 5 that year put it in. They rise here out of the flag, whose stripes of blue, white, red, white and blue are the sea at their feet, with the white ones sewn like a baseball. The seven stars are on the arms as well, one for each province. The flag\'s colors date from 1848.',
    svg: () => { const K = '#071433', W = '#FFFFFF', S = '#D3DCEA', Sd = '#A5B3CB', B = '#0A3A9A', Bl = '#3C74DA', Bd = '#04225F', R = '#CE1126', Rl = '#EF4A50', Rd = '#8F0818', G = '#1F8A4C', Gl = '#5CC27A', Gd = '#0F5630', Gx = '#0A3D22', Y = '#FBC02D', O = '#F2682A';
      const SEA = 'M-14,306 H514 V400 C514,496 400,560 250,594 C100,560 -14,496 -14,400 Z';
      // A cone with its crater at 0,0 and its foot H lower, W half wide.
      const cone = (id, H, w) => { const C = `M-40,0 C-58,${H * .4} ${-w * .7},${H * .8} ${-w},${H} H${w} C${w * .7},${H * .8} 58,${H * .4} 40,0 C20,14 -20,14 -40,0 Z`;
        return p(C, G, 9, K) + clip(id, C, p(`M-8,0 C-26,${H * .3} 6,${H * .5} -20,${H} H${w + 10} V-20 H0 Z`, Gd) + p(`M-44,-4 C-60,${H * .4} ${-w * .7},${H * .8} ${-w - 8},${H} H${-w * .55} C${-w * .4},${H * .7} -36,${H * .4} -22,0 Z`, Gl) + p(`M22,0 C34,${H * .4} ${w * .4},${H * .7} ${w * .5},${H} H${w * .2} C${w * .2},${H * .7} 16,${H * .4} 22,0 Z`, Gx) + ln(`M-6,30 C-16,${H * .4} -4,${H * .6} -34,${H * .9} M34,${H * .34} C46,${H * .6} ${w * .6},${H * .8} ${w * .7},${H}`, K, 4)
          + p(`M-40,0 C-20,14 20,14 40,0 L44,20 L30,${H * .24} L18,30 L4,${H * .34} L-8,30 L-24,${H * .22} L-46,24 Z`, O) + p(`M-24,8 C-10,14 10,14 24,8 L18,24 L4,${H * .24} L-8,22 L-20,28 Z`, Y)) + p(C, 'none', 9, K) + `<ellipse cx="0" cy="0" rx="40" ry="12" fill="${Rd}" stroke="${K}" stroke-width="8"/><ellipse cx="0" cy="3" rx="24" ry="5" fill="${Y}"/>`; };
      // Smoke in round puffs, each [x, y, r].
      const puff = (c, w, m, dx = 0, dy = 0, k = 1) => m.map(([x, y, r]) => dot(x + dx, y + dy, r * k, c, w, c)).join('');
      const PM = [[0, -22, 24], [18, -52, 32], [-8, -86, 40], [36, -104, 42], [78, -112, 34], [6, -134, 38], [56, -146, 34]], PS = [[0, -16, 18], [14, -40, 25], [-8, -62, 28], [30, -76, 30], [58, -80, 22]];
      const smoke = m => puff(K, 9, m) + puff(Sd, 0, m) + puff(S, 0, m, -5, -5, .9) + puff(W, 0, m, -8, -9, .7) + ln(m.slice(2, 6).map(([x, y, r]) => `M${n1(x + r * .1)},${n1(y + r * .62)} A${n1(r * .62)},${n1(r * .62)} 0 0 0 ${n1(x + r * .62)},${n1(y)}`).join(' '), K, 4.5);
      const V = [[108, 178, 146, 126, PS, 'a'], [392, 178, 146, 126, PS, 'c'], [250, 110, 214, 172, PM, 'b']];
      const all = (c, w) => V.map(([x, y, H, u, m]) => at(x, y, p(`M-40,0 L${-u},${H} H${u} L40,0 Z`, c, w, c) + puff(c, w, m))).join('');
      const wave = (y, d = 14) => `M-30,${y} C40,${y - d} 90,${y + d} 160,${y} C220,${y - d} 280,${y + d} 340,${y} C400,${y - d} 460,${y + d} 530,${y}`;
      const strip = (y0, y1, c) => p(`${wave(y0)} V${y1 + 20} H-30 Z`, c);
      const F = "Rockwell, 'DejaVu Serif', serif", nm = (c, w, dy = 0) => word(250, 458 + dy, 82, F, 'COSTA RICA', 462, c, w, ' font-weight="800"');
      const st = y => range(17, i => { const x = 6 + i * 30.5; return `M${x - 7},${y - 8} L${x + 4},${y} L${x - 7},${y + 8} `; });
      const sil = (c, w) => all(c, w) + p(SEA, c, w, c);
      return box(-42, -88, 584, 710) + sil(K, 42) + sil(W, 28) + sil(K, 14)
        + V.map(([x, y, H, u, m, id]) => at(x, y, smoke(m) + cone('crc00' + id, H, u))).join('')
        + p(SEA, B, 11, K) + clip('crc00s', SEA, p('M-30,290 H530 V330 H-30 Z', B) + ln(wave(322, 10), Bl, 8) + strip(342, 560, K) + strip(349, 560, W) + p('M-30,384 H530 V600 H-30 Z', K) + p('M-30,391 H530 V474 H-30 Z', R) + p('M-30,391 H530 V404 H-30 Z', Rl) + p('M-30,462 H530 V474 H-30 Z', Rd) + p('M-30,481 H530 V506 H-30 Z', W) + p('M-30,513 H530 V600 H-30 Z', B) + range(7, i => { const x = 118 + i * 44, y = 540 - Math.abs(i - 3) * 2; return p(starD(x, y, 17), W); }) + ln(st(368), R, 5.5) + ln(st(493.5), R, 5)) + p(SEA, 'none', 11, K)
        + nm(K, 14, 3) + nm(W, 1); } };

  // ---------- Colombia: the condor with the shield as home plate ----------
  out['wbc_col_2004.png'] = { colors: ['#FCD116', '#003893', '#CE1126'],
    about: 'The Andean condor stands with spread wings on top of Colombia\'s shield, for freedom. The crest of 1976 made it a gold ornament. This one is the living bird, black, with a bald head, a comb, a white ruff and broad white patches on its wings. The shield in its claws is home plate, in the yellow, blue and red of the flag, with yellow filling half of it as on the flag itself. The country\'s arms and flag were set out in detail in 1924.',
    svg: () => { const K = '#0B0D18', W = '#FFFFFF', S = '#D2D8E4', Sd = '#98A2B8', D = '#262B3D', Dl = '#525B78', Dx = '#151827', Y = '#FCD116', Yl = '#FFEB85', Yd = '#D59A08', B = '#003893', Bl = '#2F69CF', Bd = '#002058', R = '#CE1126', Rl = '#EE4650', Rd = '#8C0818', H = '#D9776A', Hl = '#F2A899', Hd = '#A44A44', C = '#F4E6C6';
      const PL = 'M96,250 H404 V392 L250,512 L96,392 Z';
      const B0 = [[214, 196], [150, 96], [46, 60], [-34, 116]], E0 = [[150, 330], [84, 420], [-40, 470], [-142, 372]];
      const r1 = plumes(B0, E0, 12, 1, 20, .25), r2 = plumes(B0, E0, 10, .68, 20, .3), r3 = plumes(B0, E0, 9, .36, 19, .4);
      const ARM = 'M232,178 C196,120 128,62 58,56 C16,54 -22,74 -44,108 C-54,126 -40,140 -24,134 C30,104 130,130 204,230 Z';
      const wing = row(r1, D, Dx, Dl, K) + row(r2, W, S, Sd, K) + row(r3, D, Dx, Dl, K, 6) + p(ARM, D, 9, K) + p('M214,170 C176,118 118,76 58,72 C20,72 -8,86 -28,108 C30,78 130,96 206,190 Z', Dl);
      const sq = g => `<g transform="matrix(.8 0 0 1.1 50 -14)">${g}</g>`;
      const BODY = 'M186,150 H314 C336,196 332,250 312,290 H188 C168,250 164,196 186,150 Z';
      const RUFF = 'M172,150 C164,176 170,196 182,206 L196,196 L206,222 L224,206 L238,232 L254,210 L270,230 L284,206 L300,220 L308,196 L324,202 C336,186 336,166 326,146 C300,126 200,126 172,150 Z';
      const HEAD = 'M204,164 C196,140 200,118 196,96 C192,60 214,30 252,28 C292,26 318,54 316,92 C314,120 306,140 310,164 C280,182 232,182 204,164 Z';
      const BEAK = 'M206,62 C176,56 142,66 130,90 C122,106 126,122 136,134 C140,120 152,114 168,114 C184,116 198,116 208,110 C218,96 218,76 206,62 Z';
      const COMB = 'M176,62 C178,34 196,6 232,2 C254,0 268,10 268,24 C250,30 236,42 228,62 C212,70 190,72 176,62 Z';
      const claw = p('M176,214 C170,232 172,248 180,258 H222 C230,246 230,230 224,214 Z', D, 8, K) + range(3, i => { const x = 170 + i * 22; return p(`M${x},252 C${x},238 ${x + 21},238 ${x + 21},252 V276 C${x + 20},288 ${x + 14},296 ${x + 9},304 C${x + 3},294 ${x},286 ${x},276 Z`, Sd, 6, K) + p(`M${x + 1},278 H${x + 20} C${x + 19},288 ${x + 14},296 ${x + 9},304 C${x + 4},296 ${x + 1},288 ${x + 1},278 Z`, '#4A5168') + ln(`M${x + 6},252 V268`, W, 4); });
      const F = "Impact, 'DejaVu Sans', sans-serif", nm = (c, w, dy = 0) => word(250, 369 + dy, 78, F, 'COLOMBIA', 268, c, w);
      const sil = (c, w) => both(sq(r1.map(q => p(q.d, c, w, c)).join('') + p(ARM, c, w, c))) + [PL, HEAD, BEAK, COMB, RUFF].map(d => p(d, c, w, c)).join('');
      return box(-78, -22, 656, 558) + sil(K, 44) + sil(W, 30) + sil(K, 15) + both(sq(wing)) + p(BODY, D, 9, K) + ln('M210,240 V260 M290,240 V260 M250,236 V262', Dl, 6)
        + p(PL, Y, 11, K) + clip('col04p', PL, p('M90,240 H410 V268 H90 Z', Yl) + p('M90,381 H410 V430 H90 Z', B) + p('M90,381 H410 V392 H90 Z', Bl) + p('M90,430 H410 V520 H90 Z', R) + p('M250,430 H410 V520 H250 Z', Rd) + p('M340,392 H410 V430 H300 Z', Bd) + ln('M90,381 H410 M90,430 H410', K, 7)) + p(PL, 'none', 11, K)
        + both(claw) + nm(K, 12, 0) + nm(W, 0)
        + p(RUFF, W, 9, K) + clip('col04r', RUFF, p('M170,176 C220,196 290,196 334,170 V240 H170 Z', S) + ln('M196,170 L200,192 M222,176 L226,202 M252,178 L254,206 M280,176 L280,200 M304,168 L304,190', Sd, 5)) + p(RUFF, 'none', 9, K)
        + p(HEAD, H, 9, K) + clip('col04h', HEAD, p('M190,20 H330 V44 C280,30 230,50 222,110 V180 H190 Z', Hl) + p('M330,60 C296,80 284,120 288,180 H330 Z', Hd) + ln('M276,60 C288,66 296,76 298,90 M270,132 C282,140 290,138 298,130 M228,134 C240,142 252,142 262,134 M226,152 C244,160 262,160 280,152', Hd, 6)) + p(HEAD, 'none', 9, K)
        + p(BEAK, C, 9, K) + clip('col04b', BEAK, p('M120,96 C150,92 190,104 220,96 V140 H120 Z', '#C9A877') + p('M184,50 H220 V120 H196 C202,96 198,76 184,50 Z', Hd)) + p(BEAK, 'none', 9, K) + ln('M150,100 C170,96 190,102 212,100', K, 6)
        + p(COMB, Rd, 8, K) + p('M188,58 C190,36 206,16 234,12 C244,12 252,14 256,18 C232,24 218,40 212,58 C204,62 196,62 188,58 Z', R) + dot(176, 80, 4.5, K)
        + dot(244, 84, 15, R, 6, K) + dot(242, 84, 7, K) + dot(239, 80, 3, W) + ln('M222,66 C238,60 254,62 268,72', K, 8); } };

  // ---------- Netherlands: the lion's paw with seven bats for the seven arrows ----------
  out['wbc_ned_2004.png'] = { colors: ['#F36C21', '#AE1C28', '#FFFFFF', '#21468B'],
    about: 'The lion on the Dutch arms holds a sword in one paw and seven arrows in the other. The arrows are the seven provinces that joined to break away from Spain, stronger in a bundle than one by one. The earlier crests showed the whole lion. This one comes in close on the paw, orange for the royal House of Orange-Nassau, and the arrows are seven bats, fanned out in the red, white and blue of the flag. The name is written in the lower-case letters the team had worn since 1974.',
    svg: () => { const K = '#0E1A38', W = '#FFFFFF', S = '#D3DBE8', Sd = '#A7B4CB', R = '#AE1C28', Rl = '#DB4A50', Rd = '#74101A', B = '#21468B', Bl = '#4C7CCB', Bd = '#122C5E', O = '#F36C21', Ol = '#FF9F55', Od = '#BF4508', Ox = '#8C2F04', C = '#FFF1DC';
      const cx = 250, cy = 446, BAT = batD(470, 35), order = [-3, 3, -2, 2, -1, 1, 0], ang = i => i * 13.2;
      const col = i => i < -1 ? [R, Rl, Rd] : i > 1 ? [B, Bl, Bd] : [W, W, S];
      const one = i => { const [c, l, d] = col(i); return at(cx, cy, p(BAT, c, 9, K) + clip('ned04b' + (i + 3), BAT, p('M-40,0 V-480 H-20 C-18,-300 -6,-200 -5,0 Z', l) + p('M40,0 V-480 H16 C16,-300 5,-200 4,0 Z', d) + ln('M-60,-428 H60 M-60,-412 H60', i < -1 || i > 1 ? W : Sd, 5) + ln('M2,-370 C8,-344 -4,-324 2,-292', d === S ? Sd : d, 4)) + p(BAT, 'none', 9, K), ang(i)); };
      // The arm comes up from the right, its fur in tufts, and the toes close round the handles.
      const ARMP = 'M286,214 C330,206 372,222 398,250 C430,268 456,290 484,322 L470,330 L510,366 L484,370 L516,412 L486,412 L506,500 H318 L330,470 L304,460 L312,430 L286,410 L262,366 Z';
      const TOE = [[216, 0], [206, 1], [206, 2], [218, 3]].map(([x, i]) => { const y = 222 + i * 42; return [x, y]; });
      const toe = ([x, y], i) => p(`M${x + 90},${y - 4} H${x + 8} C${x - 26},${y - 4} ${x - 26},${y + 42} ${x + 8},${y + 42} H${x + 96} C${x + 116},${y + 34} ${x + 112},${y + 2} ${x + 90},${y - 4} Z`, O, 8, K) + p(`M${x + 6},${y + 3} H${x + 84} C${x + 92},${y + 6} ${x + 94},${y + 12} ${x + 94},${y + 16} H${x + 2} C${x - 8},${y + 12} ${x - 4},${y + 4} ${x + 6},${y + 3} Z`, Ol) + p(`M${x},${y + 32} H${x + 98} L${x + 92},${y + 39} H${x + 6} Z`, Od)
        + p(`M${x + 76},${y + 6} C${x + 100},${y + 2} ${x + 122},${y + 14} ${x + 130},${y + 34} C${x + 112},${y + 30} ${x + 90},${y + 36} ${x + 78},${y + 32} C${x + 70},${y + 24} ${x + 70},${y + 14} ${x + 76},${y + 6} Z`, C, 6, K) + ln(`M${x + 86},${y + 14} C${x + 98},${y + 12} ${x + 108},${y + 18} ${x + 114},${y + 24}`, W, 4);
      const F = "'Segoe UI Black', 'Arial Black', 'DejaVu Sans', sans-serif", nm = (c, w, dy = 0) => word(250, 568 + dy, 124, F, 'nederland', 560, c, w, ' font-weight="900"');
      const sil = (c, w) => order.map(i => at(cx, cy, p(BAT, c, w, c), ang(i))).join('') + p(ARMP, c, w, c) + TOE.map(([x, y]) => p(`M${x + 90},${y - 4} H${x + 8} C${x - 26},${y - 4} ${x - 26},${y + 42} ${x + 8},${y + 42} H${x + 96} Z`, c, w, c)).join('') + nm(c, w + 8);
      return box(-64, -50, 628, 654) + sil(K, 44) + sil(W, 30) + sil(K, 15) + p('M10,484 H490 V560 H10 Z', K)
        + order.map(one).join('')
        + p(ARMP, O, 10, K) + clip('ned04a', ARMP, p('M300,360 C360,370 400,400 426,510 H280 Z', Od) + p('M300,206 C360,206 420,250 500,330 L480,340 C420,280 360,240 300,240 Z', Ol) + ln('M392,284 C412,290 426,302 434,318 C420,316 410,318 402,322 M352,338 C374,342 390,354 400,372 C386,370 374,372 366,378 M424,366 C442,370 454,380 462,396 C450,394 440,396 432,402 M372,414 C392,416 406,426 414,440', Ox, 6))
        + TOE.map(toe).join('')
        + nm(K, 18, 0) + nm(O, 0) + `<clipPath id="ned04n">${nm(O, 0)}</clipPath><g clip-path="url(#ned04n)">${p('M-60,440 H560 V506 H-60 Z', Ol)}${p('M-60,546 H560 V600 H-60 Z', Od)}</g>`; } };

  // ---------- Thailand: the giant who guards the temple gates ----------
  out['wbc_tha_2004.png'] = { colors: ['#A51931', '#F4F5F8', '#2D2A4A'],
    about: 'A yak is a giant of Thai legend with bulging eyes and tusks. Six pairs of them stand guard at the entrances of Wat Phra Kaew, the royal temple in Bangkok, each with a great club. This one keeps the gate for the ballclub, and the club is a bat. His face is the blue of the flag, with its red and white around him, and he wears a gilded crown. The word is ไทย, Thai.',
    svg: () => { const K = '#14122B', W = '#FFFFFF', S = '#D5D8E6', N = '#34479E', Nl = '#6C84D8', Nd = '#212C69', R = '#A51931', Rl = '#DB4155', Rd = '#6B0B1D', Y = '#F2B233', Yl = '#FFE292', Yd = '#B2700F';
      const tier = (y, w, h) => `M${250 - w},${y} C${250 - w - 10},${y - h * .5} ${250 - w * .8},${y - h} ${250 - w * .74},${y - h} H${250 + w * .74} C${250 + w * .8},${y - h} ${250 + w + 10},${y - h * .5} ${250 + w},${y} Z`;
      const T = [[126, 132, 44], [84, 100, 36], [50, 74, 32], [20, 52, 28]], SPIRE = 'M210,-6 C214,-40 240,-60 250,-128 C260,-60 286,-40 290,-6 Z';
      const EAR = 'M112,196 C70,186 48,150 60,92 C74,112 84,118 92,116 C84,88 92,66 106,48 C108,84 124,108 134,140 V320 C104,316 84,292 88,262 C72,262 62,250 60,236 C80,238 100,226 112,196 Z';
      const FACE = 'M250,122 C330,122 388,160 392,232 C396,300 372,370 330,404 C306,422 194,422 170,404 C128,370 104,300 108,232 C112,160 170,122 250,122 Z';
      let en = 0;
      const eye = p('M140,214 C150,180 196,172 222,200 C232,216 226,250 204,258 C174,266 140,252 140,214 Z', Y, 8, K) + dot(184, 220, 29, W, 6, K) + dot(188, 222, 14, R) + dot(188, 222, 8, K) + dot(182, 217, 5, W) + clip('tha04e' + (++en), 'M140,214 C150,180 196,172 222,200 C232,216 226,250 204,258 C174,266 140,252 140,214 Z', p('M130,170 H240 V224 C214,214 178,202 130,200 Z', Nd) + ln('M130,200 C178,202 214,214 240,224', K, 7))
        + p('M104,176 C112,182 118,180 120,170 C132,150 168,152 198,170 C218,182 234,200 242,226 C218,208 196,198 174,196 C152,194 140,198 126,198 C112,198 104,190 104,176 Z', R, 7, K) + ln('M134,174 C152,166 184,176 210,192', Rl, 6);
      const NOSE = 'M250,206 C266,228 270,250 286,262 C304,270 302,292 284,294 C272,302 228,302 216,294 C198,292 196,270 214,262 C230,250 234,228 250,206 Z';
      const MOUTH = 'M146,366 C142,326 190,306 250,316 C310,306 358,326 354,366 C346,386 322,384 300,376 C268,368 232,368 200,376 C178,384 154,386 146,366 Z';
      const tusk = p('M164,366 C148,344 142,312 152,284 C164,310 182,328 200,346 Z', W, 7, K) + p('M174,352 C162,334 154,318 154,302 C164,322 180,336 194,346 Z', S);
      const BAT = batD(520, 38), bt = [434, 474, 9];
      const PLT = 'M58,418 C120,436 180,444 250,444 C320,444 380,436 442,418 L462,524 C400,552 330,566 250,590 C170,566 100,552 38,524 Z';
      const F = "'Leelawadee UI', Leelawadee, Tahoma, sans-serif", nm = (c, w, dy = 0) => `<text x="250" y="${540 + dy}" lang="th" font-family="${F}" font-weight="bold" font-size="108" text-anchor="middle" fill="${c}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round">ไทย</text>`;
      const sil = (c, w) => at(bt[0], bt[1], p(BAT, c, w, c), bt[2]) + p(SPIRE, c, w, c) + T.map(t => p(tier(...t), c, w, c)).join('') + both(p(EAR, c, w, c)) + p(FACE, c, w, c) + p(PLT, c, w, c);
      const gem = (x, y, r) => p(`M${x},${y - r * 1.3} L${x + r},${y} L${x},${y + r * 1.3} L${x - r},${y} Z`, R, 4, K) + p(`M${x},${y - r * .8} L${x},${y} L${x - r * .6},${y} Z`, Rl);
      return box(4, -152, 552, 768) + sil(K, 42) + sil(W, 28) + sil(K, 14)
        + at(bt[0], bt[1], p(BAT, Y, 9, K) + clip('tha04b', BAT, p('M-40,0 V-530 H-16 C-16,-300 -5,-200 -5,0 Z', Yl) + p('M40,0 V-530 H16 C16,-300 5,-200 5,0 Z', Yd) + range(3, i => p(`M-50,${-380 - i * 44} L0,${-404 - i * 44} L50,${-380 - i * 44} V${-362 - i * 44} L0,${-386 - i * 44} L-50,${-362 - i * 44} Z`, i % 2 ? '#F4F5F8' : R, 5, K))) + p(BAT, 'none', 9, K), bt[2])
        + p(SPIRE, Y, 8, K) + p('M250,-108 C258,-60 278,-40 282,-12 H254 Z', Yd) + ln('M226,-26 H274 M236,-48 H264', K, 5)
        + both(p(EAR, Y, 9, K) + p('M100,70 C96,100 116,124 122,148 V300 C108,290 100,276 104,250 C92,250 84,246 78,244 C100,238 116,220 122,190 C92,184 72,160 70,118 C82,128 94,130 104,126 C94,108 96,86 100,70 Z', Yl) + ln('M84,146 C94,166 108,176 122,178 M112,96 C114,112 122,126 126,140 M104,270 C110,280 116,286 124,290', Yd, 6))
        + p(FACE, N, 10, K) + clip('tha04f', FACE, p('M100,120 H250 C180,140 130,200 134,300 C138,350 160,390 190,420 H100 Z', Nl) + p('M400,150 C376,200 376,320 310,420 H400 Z', Nd)) + p(FACE, 'none', 10, K)
        + T.slice().reverse().map(([y, w, h], j) => p(tier(y, w, h), j % 2 ? R : Y, 8, K) + (j % 2 ? ln(`M${250 - w * .8},${y - h * .72} H${250 + w * .8}`, Rl, 6) : ln(`M${250 - w * .8},${y - h * .72} H${250 + w * .8}`, Yl, 7)) + ln(`M${250 - w * .92},${y - 7} H${250 + w * .92}`, j % 2 ? Rd : Yd, 6)).join('')
        + p('M104,142 C150,108 350,108 396,142 L388,172 C340,142 160,142 112,172 Z', Y, 8, K) + ln('M116,144 C160,118 340,118 384,144', Yl, 6) + [[-104, 16], [-54, 4], [0, 0], [54, 4], [104, 16]].map(([x, y]) => gem(250 + x, 132 + y, 11)).join('')
        + both(eye) + p(NOSE, Nl, 8, K) + p('M250,216 C262,236 264,254 280,266 C294,274 292,286 280,288 C268,294 256,294 250,294 Z', N) + both(p('M222,282 C228,272 240,274 242,284 Z', K))
        + p(MOUTH, R, 9, K) + p('M166,358 C170,338 206,328 250,334 C294,328 330,338 334,358 C326,366 312,360 296,356 C266,350 234,350 204,356 C188,360 174,366 166,358 Z', W, 5, K) + ln('M196,336 V356 M222,332 V352 M250,334 V351 M278,332 V352 M304,336 V356', K, 5) + ln('M186,322 C204,316 222,316 236,320', Rl, 6) + both(tusk)
        + p(PLT, R, 11, K) + clip('tha04p', PLT, p('M40,410 C120,436 180,446 250,446 C320,446 380,436 460,410 V432 C380,456 320,466 250,466 C180,466 120,456 40,432 Z', Rl) + p('M30,514 C100,542 170,556 250,578 C330,556 400,542 470,514 V600 H30 Z', Rd)) + p(PLT, 'none', 11, K)
        + nm(K, 16) + nm(W, 2); } };

  return out;
};
