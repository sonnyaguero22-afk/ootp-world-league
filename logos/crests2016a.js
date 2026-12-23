// National crests due by the 2016 World Baseball Classic (CLASSIC.md, data/classic-crests.json): Ireland, Canada, Cuba, Egypt,
// Indonesia and Switzerland, each the crest of a baseball team built on something of its own country. `data-edge` marks the
// outline the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const ln = (d, c, w) => p(d, 'none', w, c);
  const cut = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const circ = (x, y, r) => `M${x - r},${y} a${r},${r} 0 1 1 ${2 * r},0 a${r},${r} 0 1 1 ${-2 * r},0 Z`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const at = (x, y, g, r = 0, s = 1) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(r)}) scale(${s})">${g}</g>`;
  // Everything drawn about x = 280 is mirrored about it.
  const mir = g => `<g transform="translate(560 0) scale(-1 1)">${g}</g>`;
  const both = g => g + mir(g);
  const polar = (x, y, r, a) => [x + r * Math.cos(a * Math.PI / 180), y + r * Math.sin(a * Math.PI / 180)];
  const cubic = ([a, b, c, d], t) => { const u = 1 - t, f = i => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i], g = i => 3 * u * u * (b[i] - a[i]) + 6 * u * t * (c[i] - b[i]) + 3 * t * t * (d[i] - c[i]), l = Math.hypot(g(0), g(1)) || 1; return [f(0), f(1), g(0) / l, g(1) / l]; };
  const off = ([x, y, tx, ty], a, c) => `${n1(x + tx * a - ty * c)},${n1(y + ty * a + tx * c)}`;
  // Baseball stitches along a cubic: n little v's, `a` long and `w` wide.
  const stitches = (c, n, a, w, col, sw, t0 = .05, t1 = .95) => ln(range(n, i => { const q = cubic(c, t0 + (t1 - t0) * i / (n - 1)); return `M${off(q, -a, -w)} L${off(q, a, 0)} L${off(q, -a, w)} `; }), col, sw);
  const curve = c => `M${c[0]} C${c[1]} ${c[2]} ${c[3]}`;
  const starD = (x, y, r, rot = 0) => 'M' + Array.from({ length: 10 }, (_, i) => polar(x, y, i % 2 ? r * .42 : r, -90 + rot + i * 36).map(n1).join(',')).join(' L') + ' Z';
  const facets = (x, y, r, c, rot = 0) => p(range(5, i => `M${x},${y} L${polar(x, y, r, -90 + rot + i * 72).map(n1)} L${polar(x, y, r * .42, -54 + rot + i * 72).map(n1)} Z `), c);
  // A feather from one point to another, half width h, round for the last part r.
  const feather = (x0, y0, x1, y1, h, r = .3) => { const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, P = (t, s) => `${n1(x0 + ux * L * t - uy * h * s)},${n1(y0 + uy * L * t + ux * h * s)}`; return { d: `M${P(0, -.6)} L${P(1 - r, -1)} Q${P(.98, -.9)} ${P(1, 0)} Q${P(.98, .9)} ${P(1 - r, 1)} L${P(0, .6)} Z`, side: `M${P(0, 0)} L${P(1, 0)} Q${P(.98, .9)} ${P(1 - r, 1)} L${P(0, .6)} Z`, rib: `M${P(.3, 0)} L${P(.9, 0)}` }; };
  // A curved spike standing on a point of a curve, `l` long and `w` half wide, leaning back.
  const word = (s, x, y, size, fam, len, c, w = 0, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" text-anchor="middle" ${len ? `textLength="${len}" lengthAdjust="spacingAndGlyphs"` : ''} fill="${c}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" ${extra}>${s}</text>`;
  // Lettering lit from above: the word in one color with a lighter top and a darker foot.
  const lit = (id, g, y0, y1, y2, y3, light, dark) => `<clipPath id="${id}">${g}</clipPath><g clip-path="url(#${id})">${p(`M-200,${y0} H900 V${y1} H-200 Z`, light)}${p(`M-200,${y2} H900 V${y3} H-200 Z`, dark)}</g>`;
  // A baseball with two seams.
  const ball = (id, x, y, r, K, w = 7, rot = 0) => { const R = '#D3202E', c = [[-.62, -.8], [-.2, -.35], [-.2, .35], [-.62, .8]].map(q => q.map(v => v * r)), m = c.map(([a, b]) => [-a, b]);
    return at(x, y, p(circ(0, 0, r), '#FFFFFF') + clip(id, circ(0, 0, r), p(`M${r * 1.2},${-r} C${r * .9},${r * .5} ${r * .2},${r * .9} ${-r * .8},${r * .8} L0,${r * 1.4} H${r * 1.4} V${-r} Z`, '#CBD5E2') + [c, m].map(s => ln(curve(s), R, r * .08) + stitches(s, 6, r * .06, r * .15, R, r * .075, .16, .84)).join('')) + p(circ(0, 0, r), 'none', w, K), rot); };
  // Dark, white, dark: the three outlines every crest here shares.
  const rims = (sil, K, W = '#FFFFFF') => sil(K, 42) + sil(W, 28) + sil(K, 14);
  // A bat standing on its knob at 0,0: L long, r the barrel's half width.
  const batD = (L, r) => `M${-r * .52},0 C${-r * .56},-14 ${-r * .3},-16 ${-r * .34},-24 C${-r * .34},${-L * .35} ${-r * .62},${-L * .5} ${-r},${-L * .74} L${-r},${-L + r * .7} C${-r},${-L - r * .1} ${r},${-L - r * .1} ${r},${-L + r * .7} L${r},${-L * .74} C${r * .62},${-L * .5} ${r * .34},${-L * .35} ${r * .34},-24 C${r * .3},-16 ${r * .56},-14 ${r * .52},0 Z`;

  // ---------- Ireland: the giant deer, with a glove for an antler ----------
  out['wbc_irl_2016.png'] = { colors: ['#169B62', '#FFFFFF', '#FF883E'], about: 'The Irish elk was neither only Irish nor an elk. It was a giant deer that lived across Europe and into Asia, but so many of its bones have come up from under the peat bogs of Ireland that the name stuck. Skeletons of it have long stood just inside the door of the Natural History Museum in Dublin. The antlers could be twelve feet across, grown new every year and shed again, and they spread out flat in the middle like a hand. Biologists call that part the palm. Here it has been laced up as a glove, and it has made the catch. Green, white and orange are the colors of the flag.',
    svg: () => { const K = '#062B1D', W = '#FFFFFF', S = '#CFE6DA', G = '#169B62', Gl = '#4CC98D', Gd = '#0C6B43', Gx = '#084A2F', O = '#FF883E', Ol = '#FFB57D', Od = '#D75F16', Ox = '#8F3A08';
      const ANT = 'M318,232 C300,204 262,204 226,212 C180,226 110,242 36,236 C78,218 98,202 106,184 C60,186 6,166 -34,124 C26,136 70,132 92,120 C62,92 38,46 32,-18 C62,30 98,58 132,62 C124,20 134,-34 164,-80 C166,-28 184,12 212,38 C220,0 248,-34 290,-56 C272,-14 270,24 282,56 C304,92 316,120 330,152 L362,214 Z';
      const FAR = 'M352,208 C346,164 368,126 398,96 C398,54 392,12 372,-34 C414,-10 434,20 446,52 C458,20 482,-10 522,-34 C508,8 506,40 504,64 C536,54 568,52 606,62 C566,78 538,98 514,126 C474,156 416,164 392,216 Z';
      const HEAD = 'M314,218 C340,188 392,190 424,216 C454,242 504,262 548,288 C574,304 580,336 560,356 C538,372 500,368 470,362 C444,376 420,384 398,384 C392,420 404,446 424,480 H120 C126,400 180,340 236,300 C272,272 296,244 314,218 Z';
      const EAR = 'M320,236 C280,226 228,238 196,272 C236,292 290,290 326,262 Z';
      const F = "'Bernard MT Condensed','DejaVu Serif',serif";
      const nm = (c, w) => word('IRELAND', 286, 566, 128, F, 520, c, w);
      const sil = (c, w) => [ANT, FAR, HEAD, EAR].map(d => p(d, c, w, c)).join('') + nm(c, w + 6);
      const mane = (x, y, l) => `M${x},${y} C${x - 6},${y + l * .4} ${x - 22},${y + l * .8} ${x - 40},${y + l} `;
      return box(-58, -102, 690, 700) + rims(sil, K)
        + p(FAR, Od, 9, K) + clip('irl16f', FAR, p('M352,208 C360,170 390,140 420,110 C416,60 400,10 372,-34 L392,-20 C424,20 436,70 440,104 C470,70 490,20 522,-34 L530,-20 C516,20 512,60 506,84 C540,70 570,60 606,62 V72 C560,80 530,96 500,120 C460,140 400,150 376,212 Z', O) + ln('M380,190 C400,150 440,120 480,104', Ox, 6)) + p(FAR, 'none', 9, K)
        + p(HEAD, G, 9, K) + clip('irl16h', HEAD, p('M314,218 C340,188 392,190 424,216 C454,242 504,262 548,288 L560,300 C500,286 450,268 412,238 C380,214 340,214 300,250 C250,300 170,350 150,480 H110 V300 Z', Gl)
          + p('M600,330 C540,352 500,344 460,338 C430,346 400,352 372,338 C350,360 350,420 372,480 H460 L440,380 L580,390 Z', Gd) + p('M366,336 C330,350 300,400 290,480 H440 C410,440 396,410 400,380 Z', W) + p('M392,360 C366,400 366,440 384,480 H440 C410,440 396,410 400,372 Z', S)
          + ln(mane(300, 300, 90) + mane(270, 350, 90) + mane(232, 330, 80) + mane(330, 380, 80) + mane(220, 400, 70) + mane(270, 430, 60), Gx, 7)) + p(HEAD, 'none', 9, K)
        + p('M560,300 C578,312 578,332 562,338 C546,334 536,316 538,300 Z', K) + ln('M558,350 C530,340 506,336 484,338', K, 7) + p('M398,262 C414,246 440,250 452,268 C436,278 412,280 398,262 Z', K, 5, K) + dot(426, 262, 5.5, W) + ln('M388,250 C406,232 436,234 456,252', Gx, 8)
        + p(EAR, Gl, 9, K) + p('M306,248 C274,244 244,250 222,268 C250,278 284,276 306,262 Z', Gx)
        + p(ANT, O, 10, K) + clip('irl16a', ANT, p('M36,236 C120,236 190,214 240,196 C290,180 330,196 366,214 L330,240 H30 Z M-34,124 C40,160 90,150 116,150 L106,190 C60,186 0,170 -34,134 Z M32,-18 C70,50 110,76 150,86 L120,110 C70,90 40,40 32,-18 Z M164,-80 C160,-20 180,30 200,60 L160,70 C130,40 130,-20 160,-80 Z M290,-56 C256,-14 246,30 254,70 L214,60 C210,10 250,-40 290,-60 Z', Od)
          + p('M290,-56 C272,-14 270,24 282,56 C304,92 316,120 330,152 L362,214 L340,214 C320,170 290,120 262,80 C254,30 262,-20 290,-56 Z M164,-80 C166,-28 184,12 206,34 L196,44 C172,16 160,-30 164,-80 Z M32,-18 C62,30 98,58 132,62 L126,76 C84,60 50,30 32,-18 Z M-34,124 C26,136 70,132 92,120 L96,134 C60,146 10,146 -34,124 Z', Ol)
          + ln('M118,186 C140,206 190,206 226,196', Ox, 6)) + p(ANT, 'none', 10, K)
        // the pocket, the ball and the lacing across the fingers
        + dot(188, 128, 68, Ox) + ball('irl16b', 184, 122, 56, K, 9, -24)
        + p('M116,146 C130,190 180,210 226,190 C250,178 262,150 256,124 C270,160 262,204 222,216 C170,230 116,204 116,146 Z', O, 8, K)
        + ln('M112,120 L134,72 M134,66 L212,48 M214,46 L274,68', K, 17) + ln('M112,120 L134,72 M134,66 L212,48 M214,46 L274,68', W, 8)
        + ln('M136,190 l10,14 M160,200 l7,16 M186,204 l3,16 M212,200 l-2,16 M236,186 l-10,14', W, 7)
        + p('M36,476 H536 V560 H36 Z', K) + nm(K, 22) + nm(W, 0) + lit('irl16n', nm(W, 0), 440, 441, 536, 600, W, O) + lit('irl16g', nm(W, 0), 440, 494, 700, 701, G, W); } };

  // ---------- Canada: the loon on the dollar ----------
  out['wbc_can_2016.png'] = { colors: ['#D52B1E', '#FFFFFF', '#17181C'], about: 'Canada is a country whose dollar is named after a bird. The one-dollar coin was meant to show a voyageur in his canoe, but the dies went missing on their way to the Mint in Winnipeg in November 1986, and it came out on June 30, 1987 with Robert-Ralph Carmichael\'s common loon instead. People called it the loonie, and before long that was the word for the dollar. The coin has eleven sides, and so does the crest. A loon in summer plumage is black and white with a red eye, a checkered back and a striped collar. On this one the stripes of the collar are the stitches of a baseball.',
    svg: () => { const K = '#17181C', W = '#FFFFFF', S = '#CBD3DD', B = '#2A2D35', Bl = '#565D6C', R = '#D52B1E', Rl = '#F4604E', Rd = '#9E1710';
      const gon = r => 'M' + Array.from({ length: 11 }, (_, i) => polar(290, 268, r, -90 + i * 360 / 11).map(n1).join(',')).join(' L') + ' Z';
      const HEAD = 'M150,112 C176,56 262,48 300,104 C326,146 314,196 308,238 C306,286 340,306 380,326 L200,420 C150,380 170,310 186,252 C188,228 164,212 148,192 C134,170 136,136 150,112 Z';
      const BILL = 'M156,120 C106,128 44,150 -28,190 C40,204 106,204 158,190 Z';
      const BODY = 'M178,296 C120,322 78,372 92,440 L110,490 H470 C530,450 584,392 606,322 C574,340 550,330 520,318 C460,292 380,288 320,306 C270,330 214,326 178,296 Z';
      const PL = 'M40,450 C80,428 110,470 150,450 C190,428 220,470 260,450 C300,428 330,470 370,450 C410,428 440,470 480,450 C510,434 530,452 548,456 L528,592 C390,618 190,618 62,592 Z';
      const F = "'Franklin Gothic Heavy','DejaVu Sans',sans-serif";
      const tp = '<path id="can16" d="M20,576 C190,600 390,600 570,576" fill="none"/>';
      const nm = (c, w) => `<text font-family="${F}" font-size="106" text-anchor="middle" fill="${c}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"><textPath href="#can16" startOffset="50%" textLength="414" lengthAdjust="spacingAndGlyphs">CANADA</textPath></text>`;
      const sil = (c, w) => [gon(262), BILL, HEAD, BODY, PL].map(d => p(d, c, w, c)).join('');
      const N = [[178, 246], [214, 268], [270, 266], [318, 240]];
      // the checkered back: rows of white squares that shrink toward the tail
      const chk = range(5, r => range(10, i => { const t = i / 9, x = 300 + t * 270 - r * 14, y = 322 + r * 30 + Math.sin(t * 3) * -12 + t * 6, s = (13 - r * .6) * (1 - t * .45); return `<rect x="${n1(x - s)}" y="${n1(y - s * .8)}" width="${n1(2 * s)}" height="${n1(1.6 * s)}" rx="3" fill="${r > 2 ? S : W}" transform="rotate(${n1(-8 + t * 4)} ${n1(x)} ${n1(y)})"/>`; }));
      return tp + box(-46, -12, 672, 640) + rims(sil, K)
        + p(gon(262), R, 10, K) + clip('can16g', gon(262), range(11, i => { const a = -90 + i * 360 / 11, q = polar(290, 268, 270, a), r = polar(290, 268, 270, a + 360 / 11); return i % 2 ? '' : p(`M290,268 L${q.map(n1)} L${r.map(n1)} Z`, Rl).replace('/>', ' opacity=".55"/>'); })) + p(gon(236), 'none', 16, K) + p(gon(236), 'none', 7, W)
        + p(BODY, B, 10, K) + clip('can16b', BODY, p('M178,296 C120,322 78,372 92,440 L110,490 H250 C220,420 250,360 300,316 Z', W) + p('M110,490 C96,440 110,400 140,370 C140,420 160,460 180,490 Z', S) + p('M600,330 C560,400 480,450 300,460 V500 H620 Z', K) + chk) + p(BODY, 'none', 10, K)
        + p(HEAD, B, 10, K) + clip('can16h', HEAD, p('M150,112 C176,56 262,48 300,104 C310,124 314,140 314,160 C290,110 250,86 206,92 C176,96 160,120 150,140 Z', Bl) + p('M330,100 C310,160 290,200 290,240 L330,240 Z', K)
          + p('M150,300 C180,330 240,330 300,300 L400,330 L330,440 H150 Z', W) + p('M306,300 C290,350 260,400 210,430 H400 V320 Z', S)
          + ln(curve(N), K, 70) + ln(curve(N), W, 52) + stitches(N, 9, 7, 19, R, 8, .06, .94)) + p(HEAD, 'none', 10, K)
        // the breast runs on below the neck without an outline
        + clip('can16w', BODY, ln('M' + range(13, i => cubic([[200, 420], [150, 380], [170, 310], [186, 252]], i * .055).slice(0, 2).map(n1).join(',') + (i < 12 ? ' L' : '')), W, 14) + ln('M200,420 L222,408', W, 15))
        + ln('M178,296 C166,301 152,309 140,318', K, 10) + p(BILL, B, 10, K) + clip('can16i', BILL, p('M156,120 C106,128 44,150 -28,190 C40,166 110,152 158,150 Z', Bl)) + ln('M-20,190 C50,176 110,172 160,176', K, 7) + ln('M112,144 L90,150', K, 6)
        + dot(206, 138, 23, R, 8, K) + dot(204, 138, 10, K) + dot(199, 131, 5, W)
        + p(PL, R, 10, K) + clip('can16p', PL, ln('M40,462 C80,440 110,482 150,462 C190,440 220,482 260,462 C300,440 330,482 370,462 C410,440 440,482 480,462 C510,446 530,464 560,468', W, 9) + p('M40,560 C200,590 390,590 560,560 V640 H40 Z', Rd)) + p(PL, 'none', 10, K) + nm(K, 18) + nm(W, 0) + lit('can16n', nm(W, 0), 440, 441, 560, 640, W, S); } };

  // ---------- Cuba: the tocororo ----------
  out['wbc_cub_2016.png'] = { colors: ['#002A8F', '#FFFFFF', '#CB1515'], about: 'The tocororo, a trogon that lives only in Cuba, is the national bird because it wears the flag: blue crown, white breast, red belly. Its name is its call. On this one the white meets the red along the seam of a baseball. The tail is the odd part, long and stiff with feathers that spread at the ends and white notches down the sides. In 2016 Cuba was still a one-party state, and many of its best ballplayers had left it to play for pay. It had restored relations with the United States the year before, and on March 22, 2016 Barack Obama and Raúl Castro sat together in Havana to watch the Tampa Bay Rays beat the national team, 4 to 1.',
    svg: () => { const K = '#061640', W = '#FFFFFF', S = '#CCD8EC', B = '#1746C2', Bl = '#4F86F0', Bd = '#002A8F', R = '#CB1515', Rl = '#F2544A', Rd = '#8C0B12', G = '#1D8A6B', Gl = '#4CC49A', Gd = '#0E5A4B';
      const BODY = 'M222,80 C246,14 344,2 384,60 C396,80 398,102 396,122 C420,170 428,240 402,300 C380,350 340,390 290,410 L210,420 C160,360 150,270 176,196 C190,150 206,120 222,80 Z';
      const BILL = 'M384,62 C420,62 452,82 458,118 C450,124 440,122 432,118 C420,130 404,132 388,126 Z';
      const WING = 'M196,176 C150,196 116,260 112,330 C110,380 124,420 150,452 C210,430 262,380 280,310 C290,250 262,180 196,176 Z';
      // tail feathers: a shaft that flares into a notched tip
      const tf = (x, y, l, h, f) => `M${x - h},${y} L${x - h},${y + l - 40} L${x - h - f},${y + l} L${x},${y + l - 18} L${x + h + f},${y + l} L${x + h},${y + l - 40} L${x + h},${y} Z`;
      const T = [[-84, 152, -13], [84, 152, 13], [-50, 194, -7], [50, 194, 7], [0, 234, 0]];
      const feat = (c, w) => T.map(([dx, l, r]) => at(262 + dx * .55, 372, p(tf(0, 0, l, 22, 13), c, w, c), -r)).join('');
      const F = "'Forte','DejaVu Serif',serif";
      const nm = (c, w) => `<g transform="rotate(-6 280 430)">${word('Cuba', 286, 474, 226, F, 470, c, w)}</g>`;
      const sil = (c, w) => [BODY, BILL, WING].map(d => p(d, c, w, c)).join('') + feat(c, w) + nm(c, w + 10);
      const SE = [[232, 262], [290, 300], [364, 276], [420, 200]];
      return box(-10, -30, 584, 672) + rims(sil, K)
        + T.map(([dx, l, r], i) => at(262 + dx * .55, 372, p(tf(0, 0, l, 22, 13), i > 3 ? G : B, 8, K) + (i > 3 ? p(`M4,0 V${l - 26} L30,${l - 4} L20,${l - 42} V0 Z`, Gd) + ln(`M0,40 V${l - 30}`, K, 5) : range(6, j => p(`M${dx < 0 ? -20 : 20},${l - 24 - j * 24} h${dx < 0 ? 18 : -18} v-10 h${dx < 0 ? -18 : 18} Z`, W))), -r)).join('')
        + p(BODY, W, 10, K) + clip('cub16b', BODY, p(`${curve(SE)} L460,460 H140 V240 Z`, R) + p('M420,250 C400,330 340,390 280,420 H440 Z', Rd) + p('M404,130 C420,190 410,230 396,250 C380,220 384,170 380,130 Z', S)
          + p('M160,200 C196,130 210,20 300,0 H420 V70 C392,96 340,112 296,116 C262,150 250,200 250,250 L160,260 Z', B) + p('M300,24 C340,16 372,34 388,62 C350,46 300,44 262,72 C268,48 282,32 300,24 Z', Bl) + p('M310,72 C350,60 400,60 410,80 V128 C370,146 326,134 306,112 C300,98 302,84 310,72 Z', K)
          + p('M150,260 C190,220 200,170 230,140 C250,130 270,130 286,128 C258,160 250,210 254,270 Z', G)
          + ln(curve(SE), K, 6) + stitches(SE, 8, 7, 14, R, 7, .12, .92).replace(/<path/g, '<path transform="translate(-2 -15)"') + range(2, r => range(6, i => ln(`M${270 + i * 24 + r * 10},${326 + r * 30 - i * 4} q8,9 16,0`, Rl, 5)))) + p(BODY, 'none', 10, K)
        + p(BILL, R, 9, K) + clip('cub16i', BILL, p('M380,60 C420,60 452,82 460,118 C440,96 410,90 380,92 Z', Rd)) + ln('M388,98 C410,96 426,102 436,116', K, 6)
        + dot(346, 90, 20, W) + dot(346, 90, 14, R) + dot(348, 90, 8, K) + dot(343, 85, 4, W)
        + p(WING, G, 10, K) + clip('cub16w', WING, p('M196,176 C150,196 116,260 112,330 L150,330 C156,270 180,220 230,190 Z', Gl) + [0, 1, 2, 3, 4].map(i => { const q = feather(250 - i * 14, 250 + i * 10, 176 - i * 16, 470 - i * 28, 21, .4); return p(q.d, i % 2 ? Bd : B, 7, K) + ln(q.rib, W, 5) + p(q.side, Bd); }).join('') + p('M130,250 C160,280 230,290 290,250 L280,170 H150 Z', Gl, 8, K) + range(2, r => range(5, i => ln(`M${156 + i * 25 - r * 8},${212 + r * 28} q12,14 24,0`, Gd, 6)))) + p(WING, 'none', 10, K)
        + nm(K, 26) + nm(W, 4) + `<g transform="rotate(-6 280 430)">${lit('cub16n', word('Cuba', 286, 474, 226, F, 470, W, 0), 200, 201, 440, 560, W, S)}</g>`; } };

  // ---------- Egypt: Sekhmet ----------
  out['wbc_egy_2016.png'] = { colors: ['#CE1126', '#FFFFFF', '#17130F', '#D9A32B'], about: 'Sekhmet, the lioness goddess, wears the sun on her head, and here it has the stitches of a baseball. King Amenhotep III had hundreds of statues of her carved in black stone, perhaps two for every day of the year, and museums all over the world have one. In the old story the sun god sends her to punish people and then cannot get her to stop. The gods save what is left of them by flooding the ground with beer dyed red. She takes it for blood, drinks it all and forgets what she came for. The name on her collar is مصر, Misr, Egypt in Arabic. The crest came in hard years. The uprising of 2011 had forced out Hosni Mubarak, the army removed the elected president, Mohamed Morsi, in July 2013, and that August security forces killed at least 817 people in one day at Rabaa in Cairo, by the count of Human Rights Watch. The general who led the takeover, Abdel Fattah el-Sisi, was president in 2016.',
    svg: () => { const K = '#17130F', W = '#FFFFFF', S = '#D8D2C6', N = '#3A3836', Nl = '#6E6A66', Nh = '#A7A19A', Nd = '#25221F', Y = '#D9A32B', Yl = '#FFDC7A', Yd = '#96650F', R = '#CE1126', Rl = '#F45A5A', Rd = '#8E0819';
      const cl = r => `M${280 - 232 * r},384 C${280 - 232 * r},${384 + 160 * r} ${280 - 130 * r},${384 + 250 * r} 280,${384 + 250 * r} C${280 + 130 * r},${384 + 250 * r} ${280 + 232 * r},${384 + 160 * r} ${280 + 232 * r},384 Z`;
      const DISC = circ(280, 74, 104);
      const LAP = 'M280,150 C190,150 128,190 116,260 C110,320 112,380 104,436 C130,450 170,450 196,440 L230,300 L280,290 Z';
      const EAR = 'M222,206 C186,206 158,184 158,150 C160,122 190,110 218,122 C240,134 250,160 252,180 Z';
      const FACE = 'M280,164 C330,164 366,186 374,224 C380,262 366,292 346,316 C336,350 314,380 280,382 C246,380 224,350 214,316 C194,292 180,262 186,224 C194,186 230,164 280,164 Z';
      const RUFF = Array.from({ length: 13 }, (_, i) => { const a = -20 + i * 220 / 12; return feather(...polar(280, 262, 70, a), ...polar(280, 262, 134 + (i % 2) * 6, a), 21, .45); });
      const A = "'Dubai','DejaVu Sans',sans-serif", F = "'Copperplate Gothic Bold','DejaVu Serif',serif";
      const ar = (c, w) => `<text x="280" y="524" direction="rtl" lang="ar" font-family="${A}" font-weight="700" font-size="112" text-anchor="middle" fill="${c}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round">مصر</text>`;
      const sil = (c, w) => [DISC, cl(1)].map(d => p(d, c, w, c)).join('') + both(p(LAP, c, w, c) + p(EAR, c, w, c));
      const seam = [[206, -2], [252, 40], [252, 108], [206, 150]];
      // beads hung on an arc of the collar
      const beads = (r, n, f) => range(n, i => { const a = 180 - (i + .5) * 180 / n, t = a * Math.PI / 180; return at(280 + 232 * r * Math.cos(t), 384 + 250 * r * Math.pow(Math.sin(t), .92), f(i), n1(a - 90)); });
      return box(24, -56, 512, 716) + rims(sil, K)
        + p(DISC, R, 10, K) + clip('egy16d', DISC, p('M200,-20 C120,60 170,170 250,190 H170 V-40 Z', Rl) + p('M330,-40 C400,60 360,150 260,190 H400 V-40 Z', Rd) + both(ln(curve(seam), W, 7) + stitches(seam, 8, 6, 13, W, 7, .06, .94))) + p(DISC, 'none', 10, K)
        + p(cl(1), Y, 10, K) + clip('egy16c', cl(1), p('M280,384 H540 V660 H280 Z', Yd).replace('/>', ' opacity=".35"/>') + beads(.915, 25, i => p('M-13,-14 H13 L9,10 Q0,20 -9,10 Z', [R, W, K][i % 3], 4, K)) + p(cl(.82), K) + p(cl(.8), 'none', 6, Yl) + p(cl(.29), 'none', 7, Y) + p(cl(.22), 'none', 7, R))
        + ar(Yl, 0) + lit('egy16n', ar(Yl, 0), 420, 421, 508, 640, Yl, Y) + word('EGYPT', 280, 566, 30, F, 116, W, 1.5)
        + p(cl(1), 'none', 10, K)
        + both(p(LAP, N, 10, K) + clip('egy16l', LAP, range(12, i => p(`M90,${200 + i * 24} C130,${184 + i * 24} 190,${188 + i * 24} 260,${210 + i * 24} v10 C190,${198 + i * 24} 130,${194 + i * 24} 90,${210 + i * 24} Z`, i % 2 ? Nl : Nd)) + p('M90,412 C130,428 170,428 210,416 V460 H90 Z', Y, 7, K)) + p(LAP, 'none', 10, K)).replace(/id="egy16l"/, 'id="egy16l"')
        + RUFF.map(q => p(q.d, Nl, 8, K) + p(q.side, N)).join('')
        + both(p(EAR, N, 10, K) + p('M228,190 C198,190 178,176 178,152 C180,138 198,132 212,140 C228,150 234,168 236,182 Z', Nd) + ln('M196,150 C202,166 214,176 226,182', Nh, 6))
        + p(FACE, N, 10, K) + clip('egy16f', FACE, p('M186,224 C194,186 230,164 280,164 V210 C250,200 226,210 214,236 C206,262 214,290 226,320 C200,300 180,262 186,224 Z', Nl) + p('M374,224 C380,262 366,292 346,316 C336,350 314,380 280,384 L300,350 C340,330 350,270 346,230 Z', Nd) + p('M262,190 C256,230 254,262 246,292 H314 C306,262 304,230 298,190 Z', Nl) + p('M264,196 C262,230 262,262 256,290 H274 V196 Z', Nh)
          + p('M280,302 C250,300 224,312 222,332 C224,356 252,362 280,350 C308,362 336,356 338,332 C336,312 310,300 280,302 Z', Nl) + p('M280,302 C250,300 224,312 222,332 C240,318 262,316 280,320 Z', Nh)) + p(FACE, 'none', 10, K)
        + both(p('M204,246 C218,226 246,228 258,252 C244,264 218,264 204,246 Z', Yl, 7, K) + p('M232,234 C242,240 242,254 234,260 C224,256 222,240 232,234 Z', K) + ln('M198,232 C214,212 244,212 262,234', K, 8) + ln('M204,248 C198,258 196,272 200,286', K, 7) + ln('M280,346 C270,360 248,364 232,352', K, 7) + dot(246, 332, 3.6, K) + dot(256, 340, 3.6, K) + dot(240, 342, 3.6, K))
        + p('M252,292 C268,284 292,284 308,292 C306,308 292,318 280,322 C268,318 254,308 252,292 Z', R, 7, K) + ln('M262,296 C272,292 282,292 290,294', Rl, 5) + ln('M280,322 V346', K, 7)
        + p('M196,196 C230,166 330,166 364,196 L360,212 C326,186 234,186 200,212 Z', Y, 8, K)
        // the cobra at her brow
        + p('M280,212 C262,204 252,186 256,164 C260,146 270,138 280,134 C290,138 300,146 304,164 C308,186 298,204 280,212 Z', Y, 8, K) + p('M280,150 C274,166 274,186 280,202 C286,186 286,166 280,150 Z', R, 4, K) + dot(280, 134, 13, Yl, 7, K) + dot(275, 133, 3, K) + dot(285, 133, 3, K); } };

  // ---------- Indonesia: the Barong ----------
  out['wbc_idn_2016.png'] = { colors: ['#CE1126', '#FFFFFF', '#E2AC2E', '#1A1412'], about: 'The Barong guards the villages of Bali. It takes two dancers to bring him out, one for the front legs and one for the back, and the one in front works the jaw, so that the wooden teeth clack at whoever is watching. He dances against Rangda, the queen of the witches, and in the ritual neither of them ever wins for good. The mask is carved from the wood of the pule tree, with a crown of gilded leather. The bulging eyes have the seams of a baseball. Black and white checks like those beside the name are the pattern of poleng, the cloth the Balinese wrap around things that need guarding. In 2015 UNESCO put the dances of Bali on its list of the world\'s living heritage. Most Indonesians are Muslim and most Balinese are Hindu, and the country\'s motto is Bhinneka Tunggal Ika: many, yet one.',
    svg: () => { const K = '#1A1412', W = '#FFFFFF', S = '#D9D5D2', R = '#CE1126', Rl = '#F2504F', Rd = '#8E0819', Y = '#E2AC2E', Yl = '#FFE08A', Yd = '#A06A10', N = '#2E2724', Nl = '#5E524C';
      const cx = 280, cy = 236;
      const CR = Array.from({ length: 11 }, (_, i) => { const a = -165 + i * 15, L = 246 + (i % 2 ? -26 : 0) + (i === 5 ? 34 : 0); return feather(...polar(cx, cy, 96, a), ...polar(cx, cy, L, a), i % 2 ? 24 : 31, .55); });
      const EARF = 'M150,236 C110,190 60,176 10,190 C30,210 34,226 24,250 C46,254 52,270 44,294 C80,300 120,300 158,284 Z';
      const FUR = Array.from({ length: 9 }, (_, i) => feather(190 - i * 6, 280 + i * 12, 40 + i * 14, 340 + i * 17, 20, .75));
      const FACE = 'M280,128 C340,122 400,146 418,196 C436,246 422,300 402,340 C380,372 330,386 280,386 C230,386 180,372 158,340 C138,300 124,246 142,196 C160,146 220,122 280,128 Z';
      const JAW = 'M170,346 C176,410 220,446 280,446 C340,446 384,410 390,346 Z';
      const PL = 'M10,456 C180,436 380,436 550,456 L540,572 C380,592 180,592 20,572 Z';
      const F = "'Showcard Gothic','DejaVu Sans',sans-serif";
      const tp = '<path id="idn16" d="M0,556 C180,574 380,574 560,556" fill="none"/>';
      const nm = (c, w) => `<text font-family="${F}" font-size="108" text-anchor="middle" fill="${c}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"><textPath href="#idn16" startOffset="50%" textLength="420" lengthAdjust="spacingAndGlyphs">INDONESIA</textPath></text>`;
      const sil = (c, w) => CR.map(q => p(q.d, c, w, c)).join('') + both(p(EARF, c, w, c) + FUR.map(q => p(q.d, c, w, c)).join('')) + p(PL, c, w, c);
      const eye = (x, id) => { const s = [[-26, -30], [-10, -14], [-10, 14], [-26, 30]], m = s.map(([a, b]) => [-a, b]); return at(x, 226, dot(0, 0, 48, Y, 9, K) + dot(0, 0, 38, W, 6, K) + clip(id, circ(0, 0, 36), p('M-40,20 C-10,40 30,30 40,-10 V40 H-40 Z', S) + [s, m].map(c => ln(curve(c), R, 4) + stitches(c, 5, 3, 8, R, 4.5, .1, .9)).join('')) + dot(0, 0, 13, K) + dot(-5, -5, 4.5, W)); };
      const teeth = range(6, i => `<rect x="${n1(208 + i * 24.2)}" y="350" width="22" height="34" rx="5" fill="${W}" stroke="${K}" stroke-width="5"/>`);
      return tp + box(-14, -62, 588, 670) + rims(sil, K)
        + [1, 3, 5, 7, 9, 0, 2, 4, 6, 8, 10].map(i => { const q = CR[i], a = -165 + i * 15, L = i % 2 ? 186 : 200; return p(q.d, Y, 9, K) + p(q.side, Yd) + (i % 2 ? ln(q.rib, Yl, 6) : dot(...polar(cx, cy, L, a), 13, R, 6, K) + dot(...polar(cx, cy, L - 32, a), 7, Yl)); }).join('')
        + both(FUR.map((q, i) => p(q.d, i % 2 ? W : N, 8, K) + p(q.side, i % 2 ? S : K)).join('') + p(EARF, Y, 10, K) + p('M146,246 C110,214 76,200 44,204 C54,220 56,234 50,246 C70,254 74,264 70,280 C100,284 124,282 148,270 Z', R, 6, K) + ln('M136,252 C112,234 92,226 72,222 M136,264 C114,258 100,256 84,260', Yl, 6))
        + p('M140,320 H420 V470 H140 Z', K) + p(JAW, R, 10, K) + clip('idn16j', JAW, p('M170,410 C230,470 340,470 400,400 V470 H170 Z', Rd) + p('M196,340 H364 C362,390 330,416 280,416 C230,416 198,390 196,340 Z', K) + p('M236,416 C244,380 316,380 324,416 Z', Rl)) + range(5, i => `<rect x="${n1(222 + i * 24)}" y="396" width="20" height="20" rx="4" fill="${W}" stroke="${K}" stroke-width="5"/>`)
        + p(FACE, R, 10, K) + clip('idn16f', FACE, p('M280,128 C220,122 160,146 142,196 C134,220 132,250 138,280 C160,200 210,160 280,160 Z', Rl) + p('M418,196 C436,246 422,300 402,340 C380,372 330,386 280,386 C340,366 390,310 396,200 Z', Rd) + both(ln('M154,300 C166,322 184,334 206,338 M148,280 C152,290 156,296 164,306', Rd, 7))) + p(FACE, 'none', 10, K)
        + teeth + p('M176,338 C200,320 240,326 280,336 C320,326 360,320 384,338 C374,358 330,356 280,362 C230,356 186,358 176,338 Z', Rl, 9, K) + ln('M196,340 C230,334 250,340 280,346 C310,340 330,334 364,340', R, 7)
        + both(p('M196,350 C190,376 176,392 154,398 C158,376 164,360 172,342 Z', W, 8, K))
        + eye(204, 'idn16l') + eye(356, 'idn16r')
        + both(p('M146,196 C160,152 220,144 262,190 C268,202 262,212 252,206 C222,178 186,178 160,208 C148,214 142,206 146,196 Z', K) + ln('M164,186 C186,164 220,164 246,188', Yl, 6))
        + p('M280,226 C262,240 262,262 240,272 C214,280 212,316 240,320 C256,322 266,316 280,322 C294,316 304,322 320,320 C348,316 346,280 320,272 C298,262 298,240 280,226 Z', R, 9, K) + ln('M276,244 C270,262 262,274 248,282', Rl, 8) + both(p('M236,298 C246,290 260,296 262,308 C252,312 240,310 236,298 Z', K))
        + p('M160,166 C200,116 360,116 400,166 L392,186 C350,146 210,146 168,186 Z', Y, 9, K) + range(7, i => dot(190 + i * 30, 158 - Math.sin((i + .5) / 7 * Math.PI) * 22, 8, i % 2 ? W : R, 4, K))
        + p('M280,96 C300,112 306,130 300,152 C290,166 270,166 260,152 C254,130 260,112 280,96 Z', R, 9, K) + p('M280,110 C290,122 292,134 288,148 H276 Z', Rl)
        + p(PL, K, 10, K) + clip('idn16p', PL, both(range(2, c => range(6, r => (c + r) % 2 ? '' : p(`M${6 + c * 24},${440 + r * 24} h24 v24 h-24 Z`, W))) + ln('M62,440 V600', Y, 8))) + p(PL, 'none', 10, K) + nm(R, 0) + nm(W, 0) + lit('idn16n', nm(W, 0), 440, 441, 700, 701, W, W) + lit('idn16m', nm(W, 0), 0, 1, 517, 620, W, Rl); } };

  // ---------- Switzerland: the crossbow, with a bat for a stock ----------
  out['wbc_sui_2016.png'] = { colors: ['#DA291C', '#FFFFFF', '#A9B4BF'], about: 'William Tell\'s crossbow, with the apple still on the end of it. In the story the bailiff Gessler makes him shoot one off his own son\'s head. There is no evidence that either man lived, and it has not mattered much: Friedrich Schiller\'s play about him opened in 1804, and in the 20th century a crossbow became the label on goods made in Switzerland. The stock of this one is a bat, and the apple has the stitches of a baseball. The country\'s name is on the shield in all four of its languages, German, French, Italian and Romansh. The shield is red with a white cross, as the flag is; the cross here is on the barrel.',
    svg: () => { const K = '#2A0A0C', W = '#FFFFFF', S = '#CBD5DF', A = '#A9B4BF', Ad = '#6C7885', R = '#DA291C', Rl = '#F7685A', Rd = '#9C140F', T = '#D99A55', Tl = '#F6CB90', Td = '#9C5F28', G = '#3E9B3C', Gl = '#83CF62', Gd = '#1F6427';
      const SH = 'M34,200 C110,156 200,140 280,140 C360,140 450,156 526,200 C536,330 512,494 280,612 C48,494 24,330 34,200 Z';
      const PROD = 'M-40,268 C-14,180 110,112 280,112 C450,112 574,180 600,268 L576,276 C540,214 440,170 280,170 C120,170 20,214 -16,276 Z';
      const TIPS = 'M-44,262 C-62,276 -60,300 -40,304 C-20,304 -10,290 -12,270 Z';
      const APPLE = 'M280,-74 C300,-92 352,-90 360,-40 C364,4 330,48 300,46 C290,46 286,42 280,42 C274,42 270,46 260,46 C230,48 196,4 200,-40 C208,-90 260,-92 280,-74 Z', AP = g => `<g transform="translate(-42 52) scale(1.15)">${g}</g>`;
      const LEAF = 'M284,-84 C290,-122 330,-140 366,-128 C362,-96 326,-76 284,-84 Z';
      const F = "'Gill Sans Ultra Bold','DejaVu Sans',sans-serif";
      const BATP = g => at(280, 650, g);
      const bat = batD(530, 48);
      const sil = (c, w) => [SH, PROD, TIPS].map(d => p(d, c, w, c)).join('') + AP(p(APPLE, c, w / 1.15, c) + p(LEAF, c, w / 1.15, c)) + mir(p(TIPS, c, w, c)) + BATP(p(bat, c, w, c));
      const nm = (s, x, y, l) => word(s, x, y, 33, "'Franklin Gothic Heavy','DejaVu Sans',sans-serif", l, W);
      const se = [[222, -62], [248, -36], [248, 8], [232, 34]];
      return box(-78, -114, 716, 786) + rims(sil, K)
        + p(SH, R, 10, K) + clip('sui16s', SH, p('M280,180 H540 V640 H280 Z', Rd).replace('/>', ' opacity=".45"/>') + p('M34,200 C24,330 48,494 280,612 L280,588 C76,484 50,340 58,196 Z', Rl)) + p(SH, 'none', 10, K)
        + nm('SCHWEIZ', 153, 394, 146) + nm('SVIZZERA', 163, 438, 140) + nm('SUISSE', 407, 394, 146) + nm('SVIZRA', 397, 438, 140)
        + both(ln('M-30,276 L262,352', K, 19) + ln('M-30,276 L262,352', W, 8) + range(12, i => ln(`M${n1(-14 + i * 24)},${n1(276 + i * 6.25)} l8,9`, Ad, 4)))
        + p(PROD, A, 10, K) + clip('sui16p', PROD, p('M-40,268 C-14,180 110,112 280,112 C450,112 574,180 600,268 L590,270 C550,186 440,136 280,136 C120,136 10,186 -30,272 Z', W) + p('M-20,280 C20,206 120,158 280,158 C440,158 540,206 580,280 L570,290 C520,214 440,180 280,180 C120,180 40,214 -10,290 Z', Ad)) + p(PROD, 'none', 10, K) + both(p(TIPS, W, 9, K))
        + BATP(p(bat, T, 10, K) + clip('sui16b', bat, p('M-60,10 V-600 H-22 C-22,-400 -8,-200 -8,10 Z', Tl) + p('M60,10 V-600 H26 C26,-400 10,-200 10,10 Z', Td) + ln('M-8,-60 C-10,-140 -14,-190 -16,-230 M8,-90 C8,-150 12,-190 14,-220', Td, 4) + range(7, i => p(`M-40,${-34 - i * 19} L40,${-48 - i * 19} v9 L-40,${-25 - i * 19} Z`, K)) ) + p(bat, 'none', 10, K))
        // the lashing that ties bow to stock, the nut and the bolt
        + both(ln('M286,108 L222,176 M286,132 L236,184', K, 17) + ln('M286,108 L222,176 M286,132 L236,184', S, 8))
        + p('M257,394 H303 V440 H257 Z', R, 7, K) + p('M274,400 H286 V411 H297 V423 H286 V434 H274 V423 H263 V411 H274 Z', W)
        + dot(280, 352, 25, S, 9, K) + dot(280, 352, 9, K)
        + p('M272,340 V40 H288 V340 Z', Tl, 7, K) + both(p('M273,336 V262 C252,276 248,300 252,326 Z', W, 7, K))
        + AP(p(APPLE, R, 9, K) + clip('sui16a', APPLE, p('M280,-74 C260,-92 208,-90 200,-40 C196,4 230,48 260,46 C226,0 224,-50 262,-76 Z', Rl) + p('M360,-40 C364,4 330,48 280,46 C330,20 344,-30 336,-84 H370 Z', Rd) + both(ln(curve(se), W, 5) + stitches(se, 6, 5, 11, W, 6, .06, .94))) + p(APPLE, 'none', 10, K) + ln('M256,-66 C268,-56 292,-56 304,-66', K, 8) + ln('M280,-62 C278,-84 284,-98 296,-108', K, 15)
        + p(LEAF, G, 9, K) + clip('sui16l', LEAF, p('M284,-84 C290,-122 330,-140 366,-128 Z', Gl)) + ln('M296,-90 L346,-118', Gd, 5)); } };

  return out;
};
