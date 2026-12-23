// National crests due by the 2012 World Baseball Classic (CLASSIC.md, data/classic-crests.json): Curaçao from 2011, and France,
// Greece, the Philippines, China, Chinese Taipei, New Zealand, Turkey and Singapore from 2012, each the crest of a baseball
// team built on something of its own country. `data-edge` marks the outline the renderer trims to.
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
  const spike = (q, l, w, lean = .5) => [`M${off(q, -w, 0)} C${off(q, -w * 1.1 - l * lean * .2, -l * .5)} ${off(q, -l * lean * .6, -l * .8)} ${off(q, -l * lean, -l)} C${off(q, w * .4, -l * .75)} ${off(q, w, -l * .4)} ${off(q, w, 0)} Z`, `M${off(q, w * .1, 0)} C${off(q, 0, -l * .5)} ${off(q, -l * lean * .5, -l * .8)} ${off(q, -l * lean, -l)} C${off(q, w * .4, -l * .75)} ${off(q, w, -l * .4)} ${off(q, w, 0)} Z`];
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

  // ---------- Curaçao: the yuana ----------
  out['wbc_cur_2011.png'] = { colors: ['#002B7F', '#F9E814', '#2E9A4E'], about: 'On October 10, 2010 the Netherlands Antilles came to an end and Curaçao became a country of its own within the Kingdom of the Netherlands. Its flag stayed the one of 1984, blue with a yellow stripe and two stars. Mix that blue and that yellow and you get green, and the crest is a green iguana, the yuana in Papiamentu, which suns itself all over the island. A big iguana has one large round scale low on each cheek. On this one it is a baseball. Kòrsou, below, is the island\'s name in Papiamentu.',
    svg: () => { const K = '#04163F', W = '#FFFFFF', G = '#3FA94E', Gl = '#86D35F', Gd = '#1F7A4A', Gx = '#125240', Y = '#F9E814', Yl = '#FFF8A0', Yd = '#DBA400', B = '#0B3FA8', Bl = '#3F7BE0';
      const BACK = [[318, 74], [170, 52], [66, 190], [34, 420]];
      const NECK = 'M330,70 C170,44 66,180 30,430 L30,470 H330 L360,330 Z';
      const HEAD = 'M214,116 C240,76 300,56 352,74 C372,80 384,92 396,106 C440,122 486,150 518,186 C538,208 540,232 526,246 C500,260 460,268 424,282 L330,350 C260,370 200,330 190,260 C184,200 190,150 214,116 Z';
      const JAW = 'M530,244 C528,268 508,288 480,298 C440,312 420,330 400,352 L300,372 L330,290 C400,262 470,262 530,244 Z';
      const DEW = 'M470,300 C486,330 484,352 470,366 L476,384 L456,390 L458,410 L436,412 L436,434 L412,432 L408,456 L384,450 L340,480 H180 C220,420 260,390 290,350 C350,330 420,316 470,300 Z';
      const sp = Array.from({ length: 10 }, (_, i) => { const t = .02 + i * .098; return spike(cubic(BACK, t), [40, 62, 80, 92, 98, 98, 92, 84, 74, 62][i] * -1, 19, .55); });
      const PL = 'M10,440 C180,410 380,410 550,440 L536,560 C380,590 180,590 24,560 Z';
      const F = "'Cooper Black','DejaVu Serif',serif", KF = "'Franklin Gothic Heavy','DejaVu Sans',sans-serif";
      const tp = '<path id="cur11" d="M0,530 C180,502 380,502 560,530" fill="none"/><path id="cur11k" d="M0,554 C180,580 380,580 560,554" fill="none"/>';
      const nm = (c, w) => `<text font-family="${F}" font-size="104" text-anchor="middle" fill="${c}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"><textPath href="#cur11" startOffset="50%" textLength="480" lengthAdjust="spacingAndGlyphs">CURAÇAO</textPath></text>`;
      const sil = (c, w) => sp.map(s => p(s[0], c, w, c)).join('') + [NECK, HEAD, JAW, DEW, PL].map(d => p(d, c, w, c)).join('');
      const scale = (x, y, r, f) => p(`M${x - r},${y} a${r},${r * .8} 0 0 0 ${2 * r},0`, 'none', 4, f);
      return tp + box(-40, -34, 624, 640) + rims(sil, K)
        + sp.map(s => p(s[0], Y, 8, K) + p(s[1], Yd)).join('')
        + p(NECK, G, 9, K) + clip('cur11n', NECK, p('M300,60 C200,120 150,260 150,480 H360 V60 Z', Gd) + p('M330,70 C170,44 66,180 30,430 L44,430 C84,200 180,80 330,92 Z', Gl) + range(7, r => range(8, i => scale(60 + i * 34 + (r % 2) * 17, 170 + r * 36, 16, Gx))) + p('M96,180 C120,250 110,340 70,420 L110,430 C150,340 160,250 128,150 Z M190,100 C214,140 200,170 180,200 L200,250 C240,180 250,130 226,90 Z', Gx)) + p(NECK, 'none', 9, K)
        + p(DEW, Yl, 9, K) + clip('cur11d', DEW, p('M160,500 C260,460 300,400 330,350 L480,290 L300,320 L160,420 Z', Gd) + p('M200,500 C300,470 420,420 480,330 L500,480 H200 Z', Y) + p('M280,500 C360,480 440,440 470,380 L500,480 Z', Yd) + ln('M470,304 C440,370 390,420 330,460 M440,312 C410,366 360,410 290,448 M408,324 C380,360 330,400 260,430', Gd, 5)) + p(DEW, 'none', 9, K)
        + p(JAW, Gl, 9, K) + clip('cur11j', JAW, p('M300,372 C400,350 470,300 540,250 V380 H300 Z', G) + range(5, i => scale(440 - i * 26, 296 + i * 9, 13, Gd))) + p(JAW, 'none', 9, K)
        + p(HEAD, G, 9, K) + clip('cur11h', HEAD, p('M200,150 C230,90 290,70 350,84 C390,100 440,130 500,180 L520,170 L400,60 H200 Z', Gl) + p('M190,240 C230,330 320,330 420,270 L540,236 V380 H180 Z', Gd) + range(3, r => range(5, i => scale(404 + i * 24 + (r % 2) * 12, 172 + r * 22, 11, Gd))) + range(4, i => scale(226 + (i % 2) * 14, 150 + i * 30, 14, Gd))) + p(HEAD, 'none', 9, K)
        + ln('M530,244 C480,262 400,262 344,290', K, 9) + p('M498,196 C504,184 518,190 516,202 C512,212 498,208 498,196 Z', K)
        + p('M300,176 C320,136 376,134 398,166 C382,200 326,208 300,176 Z', K, 6, K) + p('M314,174 C330,150 368,148 386,167 C370,190 334,194 314,174 Z', Y) + p('M348,150 C358,160 358,180 350,190 C340,180 340,162 348,150 Z', K) + dot(340, 164, 5, W) + p('M284,162 C312,116 372,112 410,150 L402,162 C368,134 322,136 296,172 Z', Gx, 6, K)
        + dot(268, 288, 58, Gx, 8, K) + ball('cur11b', 268, 288, 46, K, 7, -20)
        + p(PL, B, 10, K) + clip('cur11p', PL, ln('M10,449 C180,419 380,419 550,449', Bl, 9) + p('M0,527 C180,553 380,553 560,527 V600 H0 Z', '#06256E')) + p(PL, 'none', 10, K) + nm(K, 16) + nm(Y, 0)
        + `<text font-family="${KF}" font-size="31" text-anchor="middle" letter-spacing="7" fill="${W}"><textPath href="#cur11k" startOffset="50%">KÒRSOU</textPath></text>`; } };

  // ---------- France: the Sower, with a pitcher's arm ----------
  out['wbc_fra_2012.png'] = { colors: ['#0055A4', '#FFFFFF', '#EF4135'], about: 'The Sower, la Semeuse, walks barefoot into the wind in a cap of liberty, throwing seed from the sack at her side. The engraver Oscar Roty drew her in 1887 and she went onto the French 50 centimes in 1897, then onto stamps, the new francs of 1960 and the 10, 20 and 50 cent coins of the euro. She has had the arm for this game all along. On the crest she has reached back to throw, and what she carries in the sack is baseballs.',
    svg: () => { const K = '#071B3F', W = '#FFFFFF', S = '#CFDBEC', Sd = '#96ABCB', B = '#0055A4', Bl = '#2F83D6', Bd = '#003A78', R = '#EF4135', Rl = '#FF8073', Rd = '#B3201C';
      const DISC = circ(280, 262, 236);
      const SKIRT = 'M238,262 C226,310 186,360 132,412 C126,424 134,436 150,440 C190,434 214,450 246,446 C280,440 300,462 344,462 C390,462 426,450 462,424 C468,414 460,404 446,398 C404,380 360,330 330,258 Z';
      const TORSO = 'M250,160 C232,176 226,220 236,266 H334 C342,230 344,196 332,170 C310,152 274,148 250,160 Z';
      const HEAD = 'M262,164 L258,144 C242,146 230,142 230,130 L228,118 L218,110 C222,104 228,98 230,88 C232,60 262,46 288,54 C316,64 318,100 306,124 C300,138 300,150 306,162 Z';
      const CAP = 'M226,90 C226,78 222,70 212,66 C194,70 174,60 172,40 C174,22 194,10 218,8 C284,-4 338,40 330,92 C328,112 318,128 306,132 C302,116 296,106 284,102 C270,86 248,82 226,88 Z';
      const HAIR = 'M300,112 C330,104 350,122 384,110 C376,128 358,134 344,134 C360,142 378,140 392,136 C376,156 344,158 318,146 C308,142 300,130 300,112 Z';
      const ARM = 'M310,166 C330,158 350,168 368,184 L390,192 C398,176 402,150 408,128 L440,134 C440,170 434,204 420,226 C410,238 392,238 376,232 C350,226 324,216 312,206 Z';
      const HAND = 'M404,134 C396,120 400,100 412,92 L424,100 L440,90 L452,100 C458,116 450,132 440,138 Z';
      const NEAR = 'M256,168 C240,170 232,186 226,206 C216,228 206,248 200,268 L186,284 C184,298 196,304 208,298 L226,284 C244,262 262,232 270,206 Z';
      const SACK = 'M150,262 C130,284 116,330 132,364 C146,390 196,394 226,376 C250,356 248,304 232,268 C208,252 176,250 150,262 Z';
      const FOOTA = 'M136,424 C130,444 116,454 92,460 C78,464 80,476 92,476 L150,476 C162,474 166,452 170,436 Z', FOOTB = 'M420,434 C430,452 436,462 430,472 C424,482 404,480 396,476 L384,476 C380,466 392,458 394,440 Z';
      const PL = 'M52,470 C190,500 370,500 508,470 L496,578 C370,604 190,604 64,578 Z';
      const F = "'Britannic','Britannic Bold','DejaVu Sans',sans-serif";
      const tp = '<path id="fra12" d="M20,556 C190,584 370,584 540,556" fill="none"/>';
      const nm = (c, w) => `<text font-family="${F}" font-weight="bold" font-size="90" text-anchor="middle" fill="${c}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"><textPath href="#fra12" startOffset="50%" textLength="392" lengthAdjust="spacingAndGlyphs">FRANCE</textPath></text>`;
      const sil = (c, w) => [DISC, CAP, HAND, circ(430, 64, 38), PL].map(d => p(d, c, w, c)).join('');
      const sx = 96, sy = 420;
      return tp + box(16, -28, 528, 654) + rims(sil, K)
        + p(DISC, B, 10, K) + clip('fra12d', DISC, p(range(13, i => { const a = -96 + i * 15; return `M${sx},${sy} L${polar(sx, sy, 640, a).map(n1)} L${polar(sx, sy, 640, a + 7.5).map(n1)} Z `; }), Bl) + dot(sx, sy, 104, R, 9, K) + p(`M${sx - 96},${sy} A96,96 0 0 1 ${sx + 60},${sy - 76} A110,110 0 0 0 ${sx - 70},${sy} Z`, Rl)
          + p('M0,440 C160,410 400,410 560,440 V560 H0 Z', Bd, 9, K) + ln('M280,430 L240,520 M330,428 L340,520 M400,430 L440,520 M190,432 L130,520', Bl, 6)) + p(DISC, 'none', 10, K)
        + p(HAIR, Bl, 8, K) + ln('M314,122 C334,122 350,128 366,122 M320,136 C340,146 358,146 374,142', Bd, 4)
        + p(ARM, S, 9, K) + p('M316,172 C340,170 360,192 384,206 C402,208 412,180 418,140 L436,140 C434,176 428,204 414,220 C392,234 346,222 316,200 Z', Sd) + ln('M322,176 C344,176 362,192 386,200', W, 8)
        + ball('fra12a', 430, 64, 34, K, 7, 20) + p(HAND, W, 8, K) + ln('M412,96 V116 M426,100 V118 M440,94 V116', K, 5)
        + p(FOOTB, S, 8, K) + p(FOOTA, W, 8, K) + p('M120,470 C140,466 156,456 160,440 L168,440 C166,460 160,472 150,474 Z', Sd)
        + p(SKIRT, W, 9, K) + clip('fra12s', SKIRT, p('M330,256 C340,340 400,400 470,420 L460,470 H330 C360,430 330,340 290,262 Z', S) + p('M322,262 C340,330 390,390 448,410 L440,450 C390,410 340,340 312,262 Z M262,262 C276,330 262,400 226,450 L256,450 C300,390 300,320 280,262 Z', Sd) + p('M246,262 C234,320 200,380 152,440 L176,440 C222,390 252,320 258,262 Z', S) + ln('M296,270 C318,340 320,410 300,460 M322,270 C344,350 372,410 400,460', K, 5)) + p(SKIRT, 'none', 9, K)
        + p(TORSO, W, 9, K) + clip('fra12t', TORSO, p('M300,150 C312,190 300,230 306,270 H350 V150 Z', S) + p('M254,196 C270,214 300,214 320,196 L320,206 C300,226 270,226 252,208 Z M246,236 C270,250 300,250 330,236 V248 C300,262 270,262 246,250 Z', Sd)) + p('M234,254 C262,268 306,268 336,252 L338,270 C306,286 262,286 234,274 Z', R, 7, K)
        + ln('M308,164 C286,210 250,240 216,262', K, 20) + ln('M308,164 C286,210 250,240 216,262', R, 8)
        + ball('fra12b', 160, 254, 25, K, 6, 30) + ball('fra12c', 214, 256, 25, K, 6, -30) + ball('fra12e', 187, 246, 27, K, 6)
        + p(SACK, Bl, 9, K) + clip('fra12k', SACK, p('M200,250 C222,300 210,360 150,390 H260 V250 Z', B) + ln('M156,276 C142,300 138,330 144,350', '#8CC0F2', 10) + ln('M190,274 C196,310 192,340 180,370 M216,276 C226,306 224,336 214,362', K, 4)) + p('M144,258 C170,276 214,276 238,262 L242,280 C214,294 170,294 140,278 Z', '#8CC0F2', 7, K)
        + p(NEAR, W, 9, K) + p('M262,206 C250,236 236,260 216,284 L226,284 C244,262 262,232 270,206 Z', Sd) + ln('M190,284 L202,276 M196,294 L210,284', K, 5)
        + p(HEAD, W, 8, K) + clip('fra12h', HEAD, p('M310,60 C300,110 280,130 262,144 L266,170 H330 V60 Z', S)) + p('M238,102 L256,98 C254,110 244,112 238,102 Z', K) + ln('M234,94 L258,90', K, 5) + ln('M231,128 L244,127', R, 5)
        + p(CAP, R, 9, K) + clip('fra12c1', CAP, p('M340,40 C330,90 300,100 284,92 L306,140 H350 V40 Z', Rd) + ln('M190,32 C214,16 274,14 302,42', Rl, 11) + ln('M206,62 C224,62 236,54 240,42', Rd, 7))
        + p(PL, W, 10, K) + clip('fra12p', PL, p('M40,460 C190,492 370,492 520,460 V478 C370,510 190,510 40,478 Z', B) + p('M40,574 C190,602 370,602 520,574 V620 H40 Z', R)) + p(PL, 'none', 10, K) + nm(B, 0) + lit('fra12n', nm(B, 0), 490, 520, 552, 620, Bl, Bd); } };

  // ---------- Greece: the trireme ----------
  out['wbc_gre_2012.png'] = { colors: ['#0D5EAF', '#FFFFFF', '#C98A2B'], about: 'A trireme, the warship of the Greek cities. It drove a bronze ram into other ships, and it watched where it was going: large painted eyes of marble were fixed to the bow, to ward off evil. The real ship had 170 oars in three banks. This one has nine, a full side, and they are bats. The sail is the white cross on blue of the flag. The Greek navy has a trireme on its list today, the Olympias, a full-size reconstruction completed in 1987. ΕΛΛΑΣ is Ellas, Greece in Greek.',
    svg: () => { const K = '#06203F', W = '#FFFFFF', S = '#CFE0F2', Sd = '#9DB9D8', B = '#0D5EAF', Bl = '#4594E0', Bd = '#083F7A', Z = '#C98A2B', Zl = '#F2C364', Zd = '#8A5714', T = '#E0A866', Tl = '#F6D09A', Td = '#AD6F32', R = '#D3202E';
      const HULL = 'M92,150 C46,154 22,200 30,262 C40,344 96,396 176,404 H470 C500,396 516,372 514,344 C512,300 566,256 566,202 C566,164 508,158 496,190 C490,212 504,228 520,220 C508,208 522,194 534,206 C540,230 492,264 462,282 H168 C122,274 96,246 100,212 C102,194 112,186 128,188 C130,166 114,150 92,150 Z';
      const RAM = 'M498,328 C530,332 580,340 616,344 C608,352 608,358 616,366 C606,374 606,382 612,392 C570,400 520,408 470,408 L456,380 Z';
      const SAIL = 'M116,44 C220,64 330,64 438,44 C466,110 466,180 446,254 C340,232 220,232 112,254 C138,184 138,110 116,44 Z';
      const SEA = 'M4,430 H556 C560,500 500,560 280,612 C60,572 0,510 4,430 Z';
      const F = "'Goudy Stout','DejaVu Serif',serif";
      const nm = (c, w) => word('ΕΛΛΑΣ', 280, 552, 86, "Constantia,'DejaVu Serif',serif", 372, c, w, 'font-weight="bold"');
      const sil = (c, w) => [HULL, RAM, SAIL, SEA, 'M262,20 H298 V300 H262 Z'].map(d => p(d, c, w, c)).join('');
      const oar = i => at(136 + i * 33, 312, p(batD(160, 14), T, 7, K) + p('M-9,-8 L-3,-26 L-10,-140 L-6,-160 L0,-160 L-1,-20 Z', Tl) + p('M9,-120 V-156 L3,-162 V-110 Z', Td), 205);
      const wave = range(12, i => { const x = 4 + i * 47; return `M${x - 6},456 C${x + 6},420 ${x + 44},424 ${x + 40},446 C${x + 36},460 ${x + 20},456 ${x + 22},446 `; });
      return box(-20, 0, 658, 636) + rims(sil, K)
        + p('M268,20 C268,8 292,8 292,20 V300 H268 Z', Td, 8, K) + p(SAIL, B, 10, K) + clip('gre12s', SAIL, p('M400,40 C424,110 424,190 400,260 H480 V40 Z', Bd) + p('M116,44 C138,110 138,184 112,254 L130,250 C158,184 158,110 136,48 Z', Bl) + p('M248,40 C254,110 254,180 248,260 H316 C322,180 322,110 316,40 Z', W, 7, K) + p('M100,116 C220,134 340,134 480,116 V178 C340,192 220,192 100,178 Z', W, 7, K) + p('M252,120 H314 V188 H250 Z', W) + p('M300,40 C306,110 306,180 300,260 H316 C322,180 322,110 316,40 Z M100,166 C220,180 340,180 480,166 V178 C340,192 220,192 100,178 Z', S) + p('M254,122 H313 V174 H254 Z', W)) + p(SAIL, 'none', 10, K) + p('M96,34 C220,52 340,52 460,34 L462,50 C340,70 220,70 96,50 Z', T, 8, K)
        + p(RAM, Z, 9, K) + clip('gre12r', RAM, p('M480,322 L620,340 V348 L490,340 Z', Zl) + p('M470,410 L620,386 V400 L480,420 Z', Zd) + ln('M500,350 L620,356 M500,376 L616,378', K, 6)) + p(RAM, 'none', 9, K)
        + p(HULL, B, 10, K) + clip('gre12h', HULL, p('M20,150 H60 C40,200 40,300 100,350 C140,384 400,384 520,376 V420 H100 C20,380 10,250 20,150 Z', Bd) + p('M168,282 H462 C476,262 490,226 524,204 L560,190 V210 L530,240 C508,260 494,290 484,304 H160 C120,300 80,270 84,220 L100,212 C96,246 122,274 168,282 Z', W) + ln('M80,220 C78,276 120,308 162,308 H484 C500,286 516,256 548,222', K, 6) + ln('M44,240 C48,310 100,352 170,360 H520', W, 9)) + p(HULL, 'none', 10, K)
        + ln('M112,168 C104,166 100,166 94,170 M516,186 C526,176 542,180 548,194', Z, 7)
        + p('M404,330 C424,296 478,292 502,326 C480,360 426,364 404,330 Z', W, 8, K) + dot(454, 328, 21, Bl, 7, K) + dot(454, 328, 8, K) + dot(448, 321, 5, W) + ln('M396,310 C420,278 480,274 506,300', K, 7)
        + p(SEA, B, 10, K) + clip('gre12w', SEA, p('M-10,466 H580 V482 H-10 Z', W) + p('M0,540 C200,590 360,590 560,540 V620 H0 Z', Bd) + ln(wave, W, 9))
        + range(9, i => oar(8 - i)) + clip('gre12x', SEA, '') + p(SEA, 'none', 10, K) + nm(K, 20) + nm(W, 0) + lit('gre12n', nm(W, 0), 440, 441, 520, 560, W, S); } };

  // ---------- Philippines: the eagle whose crest is the sun ----------
  out['wbc_phi_2012.png'] = { colors: ['#0038A8', '#CE1126', '#FCD116', '#FFFFFF'], about: 'The Philippine eagle lives nowhere else, and President Fidel Ramos made it the national bird on July 4, 1995, in place of the small maya. When it is roused the long feathers on its head stand up in a ragged crown. Here the crown is the sun of the flag, whose eight rays are for the first provinces to rise against Spain. The three stars, for Luzon, the Visayas and Mindanao, are under the name, and the shoulders are the flag\'s blue and red.',
    svg: () => { const K = '#1B1230', W = '#FFFFFF', C = '#F7E8C8', Cd = '#D9B988', N = '#7A4A25', Nd = '#4C2A17', Nl = '#A86E3A', Y = '#FCD116', Yl = '#FFEF9A', Yd = '#DB9500', B = '#0038A8', Bl = '#3C72DC', Bd = '#00246E', R = '#CE1126', Rl = '#F0525A', Rd = '#8E0A1A', G = '#8FA6BE', Gl = '#D2DFEA', Gd = '#56708C';
      const cx = 280, cy = 262, ray = i => -196 + i * 30.3;
      const big = Array.from({ length: 8 }, (_, i) => { const a = ray(i), L = 262; return feather(...polar(cx, cy, 80, a), ...polar(cx, cy, L, a), 27, .62); });
      const thin = Array.from({ length: 16 }, (_, i) => { const a = ray(i >> 1) + (i % 2 ? 11 : -11); return feather(...polar(cx, cy, 80, a), ...polar(cx, cy, 216, a), 14, .6); });
      const FACE = 'M280,118 C346,116 398,154 406,222 C412,276 392,330 350,372 L280,430 L210,372 C168,330 148,276 154,222 C162,154 214,116 280,118 Z';
      const BEAK = 'M280,196 C306,196 322,214 330,244 C340,284 330,322 312,346 C304,372 294,392 280,406 C266,392 256,372 248,346 C230,322 220,284 230,244 C238,214 254,196 280,196 Z';
      const SH = 'M280,330 C220,330 160,350 104,342 C62,372 40,420 34,486 H280 Z';
      const PL = 'M30,436 H530 V544 H400 L376,592 H184 L160,544 H30 Z';
      const F = "Impact,'DejaVu Sans',sans-serif";
      const nm = (c, w) => word('PILIPINAS', 280, 527, 98, F, 470, c, w);
      const sil = (c, w) => big.concat(thin).map(q => p(q.d, c, w, c)).join('') + p(FACE, c, w, c) + both(p(SH, c, w, c)) + p(PL, c, w, c);
      const wing = (c, l, d, id) => p(SH, c, 9, K) + clip(id, SH, [0, 1, 2].map(r => range(7, i => { const q = feather(250 - i * 38 + (r % 2) * 18, 330 + r * 38, 236 - i * 38 + (r % 2) * 18, 398 + r * 38, 20, .5); return p(q.d, r % 2 ? l : c, 5, K) + p(q.side, d); })).reverse().join('')) + p(SH, 'none', 9, K);
      return box(-2, -14, 564, 624) + rims(sil, K)
        + thin.map(q => p(q.d, Nl, 7, K) + p(q.side, N)).join('') + big.map(q => p(q.d, Y, 8, K) + p(q.side, Yd) + ln(q.rib, Nd, 5)).join('')
        + wing(B, Bl, Bd, 'phi12l') + mir(wing(R, Rl, Rd, 'phi12r'))
        + p(FACE, C, 10, K) + clip('phi12f', FACE, p('M280,100 C360,100 420,150 420,240 C420,320 370,380 280,440 C340,370 372,320 372,250 C372,190 330,150 280,140 Z', Cd)
          + range(9, i => { const a = -170 + i * 20, q = feather(...polar(280, 230, 126, a), ...polar(280, 230, 74, a), 9, .7); return p(q.d, i % 2 ? N : Nl); }) + both(p('M160,300 L200,306 L172,322 Z M176,334 L214,332 L190,352 Z M204,366 L232,356 L220,382 Z', N)))
        + p(FACE, 'none', 10, K)
        + both(p('M262,236 C236,204 200,196 164,206 C170,250 196,276 236,280 Z', Nd) + p('M178,232 C196,212 226,216 240,240 C226,260 192,260 178,232 Z', '#BFE2F5', 6, K) + dot(212, 237, 10.5, K) + dot(208, 233, 3.6, W) + p('M148,192 C190,184 240,200 270,244 L254,252 C226,224 190,214 154,216 Z', C, 7, K))
        + p(BEAK, G, 9, K) + clip('phi12b', BEAK, p('M280,190 H350 V410 H280 C300,330 300,260 280,190 Z', Gd) + p('M262,206 C246,240 246,290 262,330 C270,290 270,240 274,204 Z', Gl) + p('M220,330 C240,326 256,336 262,356 L280,410 L298,356 C304,336 320,326 340,330 L330,410 H230 Z', '#34475C')) + p(BEAK, 'none', 9, K) + both(ln('M252,262 C256,270 256,278 252,284', K, 7) + ln('M238,306 C224,304 210,312 202,328', K, 8))
        + p(PL, K) + nm(K, 22) + nm(W, 0) + lit('phi12n', nm(W, 0), 440, 441, 508, 560, W, '#D8DCEC')
        + [-54, 0, 54].map(x => p(starD(280 + x, 566, 20), Y) + facets(280 + x, 566, 20, Yd)).join(''); } };

  // ---------- China: the knot ----------
  out['wbc_chn_2012.png'] = { colors: ['#DE2910', '#FFDE00', '#FFFFFF'], about: 'A baseball is held together with red thread, and so is this. The panchang is the best known of the Chinese decorative knots, tied in cord that is usually red, for luck. It is also one of the eight symbols of Buddhism, an endless line for the cycle of life, and it was in fashion by the Song dynasty. Stood on its point it makes a baseball diamond, with a loop at home and at every base. The gold star is the large one of the flag. 中国 is China in Chinese.',
    svg: () => { const K = '#3B0408', W = '#FFFFFF', S = '#F1DCD3', R = '#DE2910', Rl = '#FF7A5C', Rd = '#A3140A', Y = '#FFDE00', Yl = '#FFF6A6', Yd = '#E09A00';
      const s = 52, L = 158, c = i => (i - 2.5) * s, CX = 280, CY = 238;
      const h = i => `M${-L},${c(i)} H${L}`, v = i => `M${c(i)},${-L} V${L}`;
      const arcs = [1, 3].flatMap(i => [`M${L},${c(i)} C${L + 40},${c(i)} ${L + 40},${c(i + 1)} ${L},${c(i + 1)}`, `M${-L},${c(i)} C${-L - 40},${c(i)} ${-L - 40},${c(i + 1)} ${-L},${c(i + 1)}`, `M${c(i)},${L} C${c(i)},${L + 40} ${c(i + 1)},${L + 40} ${c(i + 1)},${L}`, `M${c(i)},${-L} C${c(i)},${-L - 40} ${c(i + 1)},${-L - 40} ${c(i + 1)},${-L}`]);
      const e = c(5), corner = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => `M${a * L},${b * e} C${a * (L + 96)},${b * e} ${a * (L + 96)},${b * (L + 70)} ${a * (L + 34)},${b * (L + 34)} C${a * (L + 34)},${b * (L + 34)} ${a * (L + 70)},${b * (L + 96)} ${a * e},${b * L}`.replace(/C\S+ \S+ \S+ C\S+ \S+ \S+$/, `C${a * (L + 150)},${b * e} ${a * e},${b * (L + 150)} ${a * e},${b * L}`));
      const all = [0, 1, 2, 3, 4, 5].flatMap(i => [h(i), v(i)]).concat(arcs, corner);
      const cord = (d, o = '') => cut(d, K, 42) + cut(d, R, 28) + `<path d="${d}" fill="none" stroke="${Rd}" stroke-width="28" stroke-dasharray="4 13"/>` + `<g transform="${o}">${cut(d, Rl, 6)}</g>`;
      const T = q => `<g transform="translate(${CX} ${CY}) rotate(45)">${q}</g>`;
      const over = range(6, i => range(6, j => (i + j) % 2 ? '' : cord(`M${c(i)},${c(j) - 24} V${c(j) + 24}`, 'translate(-7 0)')));
      const PL = 'M150,470 H410 C426,470 434,480 432,494 L424,574 C422,590 412,598 398,598 H162 C148,598 138,590 136,574 L128,494 C126,480 134,470 150,470 Z';
      const TAS = x => `M${x - 24},470 H${x + 24} L${x + 32},640 H${x - 32} Z`;
      const zh = (c, w) => word('中国', 280, 572, 116, "'Microsoft YaHei','SimSun',sans-serif", 0, c, w, 'font-weight="bold"');
      const tas = x => p(`M${x - 26},500 H${x + 26} L${x + 34},640 L${x + 17},630 L${x},642 L${x - 17},630 L${x - 34},640 Z`, R, 9, K) + ln(range(5, i => `M${x - 18 + i * 9},520 L${x - 24 + i * 12},622 `), Rd, 5) + ln(`M${x - 20},520 L${x - 26},616`, Rl, 5) + p(`M${x - 30},488 H${x + 30} V524 H${x - 30} Z`, Y, 8, K) + p(`M${x - 26},510 H${x + 26} V520 H${x - 26} Z`, Yd);
      const sil = (c, w) => T(all.map(d => ln(d, c, 42 + w)).join('') + p(`M${-L},${-L} H${L} V${L} H${-L} Z`, c, w, c)) + at(0, 44, p(PL, c, w, c) + p('M70,500 H490 V524 H70 Z', c, w, c) + [82, 478].map(x => p(`M${x - 30},484 H${x + 30} L${x + 36},642 H${x - 36} Z`, c, w, c)).join(''));
      return box(-60, -92, 680, 802) + rims(sil, K)
        + T(p(`M${-L},${-L} H${L} V${L} H${-L} Z`, S) + p(`M${-L},${-L} H${L} L${-L},${L} Z`, W) + corner.concat(arcs).map(d => cord(d)).join('') + [0, 1, 2, 3, 4, 5].map(i => cord(v(i), 'translate(-7 0)')).join('') + [0, 1, 2, 3, 4, 5].map(i => cord(h(i), 'translate(0 -7)')).join('') + over)
        + p(starD(CX, CY + 6, 122), K, 30, K) + p(starD(CX, CY + 6, 122), Y, 12, Y) + facets(CX, CY + 6, 122, Yd) + p(range(5, i => `M${CX},${CY + 6} L${polar(CX, CY + 6, 122, -90 + i * 72).map(n1)} L${polar(CX, CY + 6, 51, -126 + i * 72).map(n1)} Z `), Y) + ln(`M${CX - 8},${CY - 84} L${CX - 30},${CY - 34} L${CX - 86},${CY - 28}`, Yl, 8)
        + at(0, 44, p('M70,500 H490 V524 H70 Z', Yd, 9, K) + tas(82) + tas(478))
        + at(0, 44, p(PL, R, 10, K) + clip('chn12p', PL, p('M120,470 H440 V486 H120 Z', Rl) + p('M120,582 H440 V600 H120 Z', Rd)) + p(PL, 'none', 10, K) + zh(K, 14) + zh(Y, 0)); } };

  // ---------- Chinese Taipei: the bear with the V ----------
  out['wbc_tpe_2012.png'] = { colors: ['#00247D', '#D3202E', '#FFFFFF'], about: 'The Formosan black bear lives in the mountains of Taiwan and nowhere else, and has a white V across its chest. In 2001 a poll chose it as the island\'s most representative wild animal. Only a few hundred are thought to be left. When it stands up the V shows, and the ballclub has sewn it in white leather with red stitches. The team still plays under the name agreed with the Olympic movement in 1981, Chinese Taipei, in Chinese 中華台北, with no national flag. Blue, white and red are the colors that edge the plum blossom flag it was given then.',
    svg: () => { const K = '#070D22', W = '#FFFFFF', S = '#CBD6EA', N = '#1E2A52', Nl = '#41578F', Nd = '#121A38', T = '#D9B48A', Tl = '#F2DCBC', Td = '#A97E55', R = '#D3202E', Rl = '#F2585C', Rd = '#8F0F1E', B = '#0B3FA8', Bl = '#3F7BE0', Bd = '#00247D';
      const ARM = 'M176,470 C120,420 84,350 70,262 C58,230 24,214 20,170 C16,122 50,92 92,96 C136,100 160,134 152,176 C148,206 150,226 162,252 C180,280 214,290 250,296 L270,470 Z';
      const TRUNK = 'M280,270 C200,270 150,300 140,360 C132,410 140,450 130,490 H430 C420,450 428,410 420,360 C410,300 360,270 280,270 Z';
      const HEAD = 'M280,58 C312,58 342,66 362,82 C384,66 420,72 428,102 C434,128 418,146 402,150 C410,180 414,206 432,232 L408,234 L414,262 L388,258 L386,284 L360,276 C340,304 312,316 280,316 C248,316 220,304 200,276 L174,284 L172,258 L146,262 L152,234 L128,232 C146,206 150,180 158,150 C142,146 126,128 132,102 C140,72 176,66 198,82 C218,66 248,58 280,58 Z';
      const V = 'M132,318 C150,306 178,300 204,304 C216,346 244,382 280,404 C316,382 344,346 356,304 C382,300 410,306 428,318 C412,392 352,450 280,474 C208,450 148,392 132,318 Z';
      const PL = 'M10,466 H550 L540,572 H420 L404,626 H156 L140,572 H20 Z';
      const F = "'Tw Cen MT Condensed','DejaVu Sans',sans-serif";
      const nm = (c, w) => word('CHINESE TAIPEI', 280, 550, 92, F, 488, c, w, 'font-weight="800"');
      const zh = c => word('中華台北', 280, 613, 44, "'Microsoft JhengHei','WenQuanYi Zen Hei',sans-serif", 0, c, 0, 'font-weight="bold" letter-spacing="8"');
      const claws = [[24, 112, -38], [50, 84, -20], [84, 74, 0], [118, 82, 18], [146, 108, 38]].map(([x, y, r]) => at(x, y, p('M-12,14 C-14,-8 -6,-28 2,-38 C10,-24 14,-6 12,14 Z', W, 7, K) + p('M2,-30 C10,-20 12,-4 10,12 H2 Z', S), r)).join('');
      const paw = claws + p(ARM, N, 9, K) + clip('tpe12a', ARM, p('M150,170 C146,230 170,300 260,320 V480 H170 C200,400 120,330 128,190 Z', Nd) + p('M20,170 C24,214 60,230 72,262 C86,350 120,420 176,470 H150 C90,420 60,330 54,262 L10,200 Z', Nl) + ln('M96,300 L112,322 L108,296 M118,356 L138,374 L132,348', Nl, 6))
        + p(ARM, 'none', 9, K) + p('M52,176 C54,152 74,142 92,146 C114,148 126,164 122,184 C112,200 96,196 86,198 C70,200 54,194 52,176 Z', T, 6, K) + [[46, 142, 11], [72, 124, 12], [102, 124, 12], [128, 144, 11]].map(q => dot(...q, T, 6, K)).join('') + p('M60,172 C64,156 78,150 92,152 C78,158 70,166 66,180 Z', Tl);
      const sil = (c, w) => both(p(ARM, c, w, c) + p('M10,120 L14,86 L40,60 L84,34 L124,48 L166,74 L156,130 Z', c, w, c)) + [TRUNK, HEAD, PL].map(d => p(d, c, w, c)).join('');
      const s1 = [[158, 326], [172, 372], [220, 424], [278, 444]], s2 = [[402, 326], [388, 372], [340, 424], [282, 444]];
      return box(-14, 14, 588, 632) + rims(sil, K)
        + p(TRUNK, N, 9, K) + both(paw)
        + p(V, W, 10, K) + clip('tpe12v', V, p('M280,404 C316,382 344,346 356,304 L440,300 V480 H280 Z', S) + p('M132,318 C148,392 208,450 280,474 C352,450 412,392 428,318 L440,480 H120 Z', S) + p('M140,318 C156,392 214,442 280,462 V404 C244,382 216,346 204,304 Z', W)) + p(V, 'none', 10, K)
        + ln(curve(s1), R, 5) + ln(curve(s2), R, 5) + stitches(s1, 9, 5, 13, R, 5.5, .04, .92) + stitches(s2, 9, 5, 13, R, 5.5, .04, .92)
        + p(HEAD, N, 10, K) + clip('tpe12h', HEAD, both(p('M130,232 C160,220 164,180 160,150 L190,96 C214,72 250,66 280,66 V84 C230,84 200,110 190,150 C184,200 176,240 150,262 Z', Nl) + p('M150,106 C156,92 176,90 186,98 L166,130 C152,128 146,118 150,106 Z', T, 6, K)) + p('M280,316 C340,316 370,300 390,260 L420,230 V320 H280 Z', Nd))
        + p(HEAD, 'none', 10, K)
        + both(p('M196,166 C214,150 244,156 254,178 C240,194 208,192 196,166 Z', K, 7, K) + p('M206,168 C218,160 238,164 246,176 C234,184 216,182 206,168 Z', '#F2B233') + dot(229, 172, 6.5, K) + p('M184,150 C212,132 244,144 264,170 L254,180 C234,158 210,152 188,164 Z', Nl, 6, K))
        + p('M280,176 C312,176 340,200 344,236 C348,276 322,304 280,304 C238,304 212,276 216,236 C220,200 248,176 280,176 Z', T, 8, K) + p('M280,176 C250,178 226,200 222,234 C240,210 260,204 280,206 Z', Tl) + p('M330,206 C340,220 346,250 336,274 C330,250 326,230 316,214 Z', Td)
        + p('M234,240 C250,250 268,246 280,238 C292,246 310,250 326,240 C330,276 312,294 280,294 C248,294 230,276 234,240 Z', '#5A0A18', 7, K) + p('M252,280 C262,264 298,264 308,280 C300,290 260,290 252,280 Z', Rl) + both(p('M242,244 L262,248 L252,270 Z', W, 4, K) + p('M254,290 L266,288 L258,272 Z', W, 4, K))
        + p('M248,194 C262,184 298,184 312,194 C312,212 298,224 280,226 C262,224 248,212 248,194 Z', K) + p('M260,196 C270,190 286,190 294,194 C284,200 268,202 260,196 Z', '#7C89AE') + ln('M280,224 V238', K, 7)
        + p(PL, Bd, 10, K) + clip('tpe12p', PL, p('M0,466 H560 V478 H0 Z', R) + p('M0,478 H560 V484 H0 Z', W) + p('M0,560 H560 V640 H0 Z', R) + p('M0,560 H560 V566 H0 Z', W)) + p(PL, 'none', 10, K) + nm(K, 14) + nm(W, 0) + zh(W); } };

  // ---------- New Zealand: the tūī ----------
  out['wbc_nzl_2012.png'] = { colors: ['#0B0C0E', '#C7CCD1', '#FFFFFF'], about: 'New Zealand plays in black and white, and so, seen from across a garden, does the tūī. It wears two curled tufts of white at the throat, called poi, and settlers named it the parson bird because they looked like a minister\'s collar. On the crest the tuft is a baseball. Close up the feathers shine green and blue. The tūī is a famous singer and mimic, and a Māori proverb praises a good voice as me he korokoro tūī, like the throat of a tūī. Aotearoa is the Māori name of the country.',
    svg: () => { const K = '#0B0C0E', W = '#FFFFFF', S = '#C7CCD1', Sd = '#878F98', N = '#22282E', Nl = '#4B5660', T = '#1D5560', Tl = '#3E98A3', V = '#39406E', R = '#C8202E';
      const BODY = 'M232,46 C288,44 326,78 338,126 C398,164 452,222 484,300 L420,420 H238 C176,384 146,316 160,232 C148,204 146,160 158,120 C168,76 194,50 232,46 Z';
      const BEAK = 'M170,112 C122,100 60,118 26,204 C64,164 112,148 162,152 Z', LOW = 'M160,158 C120,160 84,178 58,214 C96,196 132,190 164,190 Z';
      const TAILS = [[600, 442, 24], [584, 474, 24], [556, 498, 24]].map(([x, y, h]) => feather(430, 320, x, y, h, .15));
      const WB = [[312, 176], [330, 230], [352, 300], [392, 356]];
      const prim = Array.from({ length: 8 }, (_, i) => { const t = i / 7, a = cubic([[330, 200], [350, 250], [350, 300], [350, 330]], t); return feather(a[0], a[1], 556 - i * 26, 352 + i * 13, 21, .3); });
      const sec = Array.from({ length: 6 }, (_, i) => feather(312 + i * 4, 186 + i * 28, 440 - i * 12, 270 + i * 24, 20, .4));
      const ARM = 'M296,150 C340,150 366,180 372,214 C378,256 370,310 352,344 C318,320 292,280 284,236 C278,200 280,170 296,150 Z';
      const PL = 'M6,420 H554 V540 H430 L414,590 H146 L130,540 H6 Z';
      const F = "'Tw Cen MT Condensed','DejaVu Sans',sans-serif";
      const nm = (c, w) => word('NEW ZEALAND', 280, 524, 104, F, 500, c, w, 'font-weight="800"');
      const sil = (c, w) => [BODY, BEAK, LOW, circ(170, 272, 46), PL].map(d => p(d, c, w, c)).join('') + TAILS.concat(prim).map(q => p(q.d, c, w, c)).join('');
      const fil = Array.from({ length: 11 }, (_, i) => { const x = 306 - i * 7.5, y = 112 + i * 12; return `M${x},${y} C${x + 12},${y + 22} ${x + 10},${y + 40} ${x - 4},${y + 58} `; }).join('');
      const foot = x => [-26, 0, 26].map(d => p(`M${x + d - 11},420 C${x + d - 11},406 ${x + d + 11},406 ${x + d + 11},420 V428 C${x + d + 9},436 ${x + d + 2},442 ${x + d - 5},446 C${x + d - 8},440 ${x + d - 11},436 ${x + d - 11},428 Z`, S, 6, K)).join('');
      return box(-14, 24, 648, 586) + rims(sil, K)
        + TAILS.slice().reverse().map(q => p(q.d, N, 8, K) + p(q.side, T) + ln(q.rib, Tl, 4)).join('')
        + p(LOW, Sd, 8, K) + p(BEAK, N, 8, K) + p('M164,118 C120,112 70,130 44,176 C82,140 124,130 162,134 Z', Nl)
        + p(BODY, N, 9, K) + clip('nzl12b', BODY, p('M160,120 C180,70 230,50 280,70 C320,90 330,120 332,140 C300,90 240,90 206,120 C180,150 176,200 172,240 L150,240 Z', Nl) + p('M160,240 C170,330 220,390 300,420 H420 L340,300 C260,330 200,300 180,230 Z', T) + [0, 1, 2, 3, 4].map(r => range(6, i => { const x = 186 + i * 34 + (r % 2) * 17, y = 250 + r * 34; return p(`M${x - 17},${y - 12} C${x - 17},${y + 12} ${x - 6},${y + 20} ${x},${y + 24} C${x + 6},${y + 20} ${x + 17},${y + 12} ${x + 17},${y - 12}`, r % 2 ? T : N, 4, Tl); })).join(''))
        + p(BODY, 'none', 9, K)
        + ln(fil, W, 5)
        + prim.slice().reverse().map((q, i) => p(q.d, i % 2 ? N : V, 7, K) + p(q.side, K) + ln(q.rib, Tl, 4)).join('') + sec.slice().reverse().map(q => p(q.d, T, 7, K) + p(q.side, '#123B44') + ln(q.rib, Tl, 4)).join('')
        + p(ARM, N, 8, K) + p('M300,162 C334,164 352,190 356,220 C340,196 320,186 296,186 Z', Tl) + p('M312,216 L352,236 L354,262 L322,244 Z', W, 5, K) + p('M330,262 L356,280 L354,300 L338,288 Z', W, 5, K)
        + dot(212, 118, 21, S, 7, K) + dot(210, 118, 12, K) + dot(205, 112, 4.5, W) + ln('M176,102 C190,86 220,82 240,96', K, 8)
        + dot(226, 290, 32, S, 8, K) + ln('M218,272 C234,270 246,280 246,296', Sd, 5) + ball('nzl12p', 172, 272, 46, K, 8, 24)
        + p(PL, K, 10, K) + clip('nzl12c', PL, ln('M6,428 H554', Sd, 6)) + foot(236) + foot(344) + nm(K, 14) + nm(W, 0) + lit('nzl12n', nm(W, 0), 400, 401, 492, 540, W, S)
        + word('AOTEAROA', 280, 574, 40, F, 226, S, 0, 'font-weight="800"'); } };

  // ---------- Turkey: the İznik tulip ----------
  out['wbc_tur_2012.png'] = { colors: ['#E30A17', '#FFFFFF', '#1B4F9C', '#1FA3A8'], about: 'The potters of İznik covered the mosques and palaces of the Ottoman sultans in tiles, and one of their favorite patterns was a red tulip with pointed petals among long leaves of blue and turquoise. Dutch growers made the flower famous, but tulips were loved at the Ottoman court first, and the years around 1720 are remembered in Turkey as Lale Devri, the Tulip Age. This one has the crescent and star of the flag in its heart, and the ribs of its two leaves are sewn like the seams of a baseball. Türkiye is the country\'s name in Turkish.',
    svg: () => { const K = '#0E1E45', W = '#FFFFFF', S = '#D5E2EE', R = '#E30A17', Rl = '#FF5C55', Rd = '#A8060F', Rx = '#7C0610', B = '#1B4F9C', Bl = '#4C8AD8', Bd = '#0F2F66', T = '#1FA3A8', Tl = '#6FD6D2', Td = '#0F6E78';
      const MID = 'M280,-6 C322,62 366,130 366,214 C366,300 330,362 280,392 C230,362 194,300 194,214 C194,130 238,62 280,-6 Z';
      const SIDE = 'M280,404 C196,404 132,340 134,246 C134,176 122,110 78,46 C150,66 210,112 240,190 C262,250 280,320 280,404 Z';
      const BACK = 'M280,300 C240,220 200,140 196,30 C230,56 262,100 280,160 Z';
      const LC = [[270, 446], [90, 450], [-30, 300], [26, 128]];
      const leafPts = sgn => Array.from({ length: 9 }, (_, i) => { const t = i / 8, q = cubic(LC, t), w = 58 * Math.sin(Math.PI * Math.pow(t, .8)) + 4; return [q, w * sgn]; });
      const edge = sgn => { const P = leafPts(sgn); let d = ''; for (let i = 1; i < 9; i++) { const [q, w] = P[i], [q0, w0] = P[i - 1]; d += ` Q${off(q, 2, i < 8 ? w * 1.12 : 0)} ${off(q, 6, i < 8 ? w * 1.02 : 0)}` + (i < 8 ? ` L${off(q, -2, w * .72)}` : ''); } return d; };
      const back = sgn => { const P = leafPts(sgn); let d = ''; for (let i = 7; i >= 0; i--) { const [q, w] = P[i]; d += i ? ` L${off(q, 6, w * 1.05)} L${off(q, -2, w * .72)}` : ` L${off(q, 0, w)}`; } return d; };
      const LEAF = `M${off(cubic(LC, 0), 0, 4)}${edge(1)}${back(-1)} Z`, HALF = `M${off(cubic(LC, 0), 0, 0)}${edge(1)} C${LC[2]} ${LC[1]} ${LC[0]} Z`;
      const F = "'Bernard MT Condensed','Rockwell Extra Bold','DejaVu Serif',serif";
      const PL = 'M70,456 C40,456 30,476 8,508 C30,540 40,560 70,560 H490 C520,560 530,540 552,508 C530,476 520,456 490,456 Z';
      const nm = (c, w) => word('TÜRKİYE', 280, 544, 84, "'Franklin Gothic Heavy','DejaVu Sans',sans-serif", 400, c, w);
      const sil = (c, w) => p(MID, c, w, c) + both(p(SIDE, c, w, c) + p(BACK, c, w, c) + p(LEAF, c, w, c)) + p(PL, c, w, c);
      const CR = 'M306,176 A62,62 0 1 0 306,284 A50,50 0 1 1 306,176 Z';
      return box(-64, -30, 688, 612) + rims(sil, K)
        + both(p(LEAF, T, 9, K) + clip('tur12l', LEAF, p(HALF, B) + p(range(7, i => { const q = cubic(LC, .12 + i * .12); return `M${off(q, -10, 0)} L${off(q, 16, 40)} L${off(q, 2, 0)} Z M${off(q, -10, 0)} L${off(q, 16, -40)} L${off(q, 2, 0)} Z `; }), W)) + p(LEAF, 'none', 9, K) + ln(curve(LC), K, 22) + ln(curve(LC), W, 13) + stitches(LC, 17, 4, 7, R, 4, .12, .95))
        + both(p(BACK, Rx, 9, K) + p(SIDE, Rd, 9, K) + clip('tur12s', SIDE, ln('M280,404 C196,404 132,340 134,246 C134,176 122,110 78,46', Rl, 24) + p('M280,404 C196,380 160,320 160,240 C160,180 148,130 110,72 C150,120 176,170 184,240 C192,310 230,360 280,404 Z', R) + ln('M270,380 C220,330 206,260 200,200 C190,160 170,120 140,90', Rx, 5)) + p(SIDE, 'none', 9, K))
        + p(MID, W, 9, K) + `<g transform="translate(280 200) scale(.87 .9) translate(-280 -200)">${p(MID, R)}${clip('tur12m', MID, p('M280,-10 C300,120 340,260 280,400 H400 V-10 Z', Rd) + p('M280,-10 C240,60 200,130 200,214 C200,260 210,300 228,330 C216,220 236,110 280,20 Z', Rl))}</g>`
        + p(CR, K, 12, K) + p(CR, W) + p(starD(324, 230, 30, -18), K, 12, K) + p(starD(324, 230, 30, -18), W)
        + p(PL, B, 10, K) + clip('tur12p', PL, p('M0,450 H560 V470 H0 Z', Bl) + p('M0,548 H560 V570 H0 Z', Bd)) + p(PL, 'none', 10, K) + nm(K, 14) + nm(W, 0) + [40, 520].map(x => p(`M${x - 11},508 L${x},494 L${x + 11},508 L${x},522 Z`, Tl)).join(''); } };

  // ---------- Singapore: the todak ----------
  out['wbc_sin_2012.png'] = { colors: ['#EF3340', '#FFFFFF'], about: 'The Malay Annals tell of a time when swordfish, todak in Malay, came leaping out of the sea and killed the people on Singapore\'s shore. The raja lined up his men and the fish went through them. A boy said to put up a wall of banana stems instead, and the swords stuck fast in it. The place name Tanjong Pagar, the cape of stakes, is often traced to that wall. The crest is one of the fish, with a bat for a sword. It bends into the crescent of the flag, red over white, and its fin carries the five stars, for democracy, peace, progress, justice and equality.',
    svg: () => { const K = '#2B0610', W = '#FFFFFF', S = '#DDE1E8', Sd = '#ABB3C1', R = '#EF3340', Rl = '#FF7F80', Rd = '#B0121F', Rx = '#7A0A16', T = '#E0A866', Tl = '#F8D7A4', Td = '#A8692C';
      const C = [[404, 128], [90, 6], [-10, 420], [404, 432]];
      const wd = t => 12 + 58 * Math.pow(Math.sin(Math.PI * Math.min(1, .3 + t * .7)), 1.0), N = 24, P = Array.from({ length: N + 1 }, (_, i) => [cubic(C, i / N), wd(i / N)]);
      const side = (k, rev) => (rev ? P.slice().reverse() : P).map(([q, w]) => off(q, 0, w * k)).join(' L');
      const BODY = `M${side(-1)} L${side(1, 1)} Z`, BELLY = `M${side(-.12)} L${side(-1.1, 1)} Z`;
      const ts = [.12, .25, .38, .51, .64, .76];
      const fin = (h, k) => ts.slice(0, -1).map((t, i) => { const a = cubic(C, t), b = cubic(C, ts[i + 1]), H = h[i]; return `M${off(a, 0, wd(t) * k)} L${off(a, H * .25, wd(t) + H)} Q${off(cubic(C, (t + ts[i + 1]) / 2), 0, wd(t) + H * .72)} ${off(b, 0, wd(ts[i + 1]) + (h[i + 1] || H * .6) * .8)} L${off(b, 0, wd(ts[i + 1]) * k)} Z`; });
      const FIN = fin([84, 104, 110, 104, 96], .7);
      const TAIL = 'M392,418 C440,420 470,384 520,350 C512,392 496,420 474,436 C500,456 520,484 526,524 C478,494 440,452 392,446 Z';
      const HEAD = 'M330,62 C388,64 440,88 470,116 C476,128 474,140 464,146 C440,158 410,166 392,196 C360,196 320,176 304,152 C300,120 308,86 330,62 Z';
      const JAW = 'M392,166 C420,150 450,146 476,140 C484,152 474,164 452,172 C430,180 410,190 396,200 Z';
      const PEC = 'M250,170 C296,190 322,230 330,290 C284,284 244,254 226,214 Z';
      const BAT = at(640, 128, '', 0);
      const batt = (c, w) => at(424, 114, p(batD(236, 24), c, w, c), 84);
      const nm = (c, w) => word('SINGAPORE', 296, 586, 104, "Rockwell,'DejaVu Serif',serif", 560, c, w, 'font-weight="800"');
      const sil = (c, w) => [BODY, HEAD, TAIL, ...FIN].map(d => p(d, c, w, c)).join('') + batt(c, w) + nm(c, w + 8);
      const stars = ts.slice(0, -1).map((t, i) => { const q = cubic(C, (t + ts[i + 1]) / 2), [x, y] = off(q, 4, wd(t) + 38).split(',').map(Number); return p(starD(x, y, 25), W) + facets(x, y, 25, S); }).join('');
      return box(-56, -36, 736, 658) + rims(sil, K)
        + at(424, 114, p(batD(236, 24), T, 9, K) + clip('sin12b', batD(236, 24), p('M-30,0 V-250 H-10 C-10,-170 -2,-90 -2,0 Z', Tl) + p('M30,0 V-250 H12 C12,-170 4,-90 4,0 Z', Td)), 84)
        + FIN.map((d, i) => p(d, R, 9, K)).join('') + stars
        + p(TAIL, R, 9, K) + p('M396,436 C440,436 480,484 526,524 C478,494 440,452 392,446 Z', Rd) + ln('M430,424 C460,412 484,388 502,368', Rl, 6)
        + p(BODY, R, 9, K) + clip('sin12o', BODY, p(BELLY, W) + p(`M${side(-.7)} L${side(-1.1, 1)} Z`, S) + p(`M${side(1.1)} L${side(.62, 1)} Z`, Rd) + ln(`M${side(-.12)}`, K, 6) + ln(`M${side(.36)}`, Rl, 7) + p(range(9, i => { const t = .2 + i * .085, q = cubic(C, t), w = wd(t); return `M${off(q, -7, w * 1.1)} L${off(q, 0, w * .1)} L${off(q, 7, w * 1.1)} Z `; }), Rx))
        + p(BODY, 'none', 9, K)
        + p(JAW, S, 8, K) + p(HEAD, R, 9, K) + clip('sin12h', HEAD, p('M300,150 C350,150 420,150 480,136 V210 H300 Z', W) + ln('M300,150 C350,150 420,152 480,136', K, 7) + ln('M336,76 C388,80 430,98 456,120', Rl, 10)) + p(HEAD, 'none', 9, K) + ln('M330,76 C350,110 348,150 330,176', K, 7)
        + dot(394, 118, 19, '#FFD75A', 7, K) + dot(397, 118, 9, K) + dot(392, 113, 4, W) + ln('M368,98 C384,90 408,94 424,108', K, 8)
        + p(PEC, R, 9, K) + ln('M256,188 C286,210 304,240 314,270 M246,204 C270,226 288,246 300,268', Rx, 5)
        + nm(K, 22) + nm(W, 0) + lit('sin12n', nm(W, 0), 400, 401, 562, 600, W, S); } };

  return out;
};
