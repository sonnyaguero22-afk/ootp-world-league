// National crests due by the 2020 World Baseball Classic (CLASSIC.md, data/classic-crests.json): the United States, Nicaragua,
// Aruba, Spain, Germany, Kenya and Ghana, each the crest of a baseball team built on something of its own country.
// `data-edge` marks the outline the renderer trims to.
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

  // ---------- United States: the rattlesnake ----------
  out['wbc_usa_2020.png'] = { colors: ['#0A2A66', '#C8102E', '#FFFFFF'], about: "The rattlesnake stood for the American colonies before the eagle did. In December 1775 the Pennsylvania Journal printed a piece, thought to be by Benjamin Franklin, about a rattlesnake painted on a Marine drum with the words Don't tread on me. The writer thought it a good emblem for America, because it never attacks first and always gives fair warning. The Navy flew a rattlesnake on thirteen stripes from its ships from 2002 to 2019. This one is wrapped in the red and white stripes of the flag, with one of the fifty stars on its cheek and thirteen rattles on its tail for the first thirteen states.",
    svg: () => { const K = '#0A1430', W = '#FFFFFF', S = '#C3CFE2', R = '#D2122E', Rl = '#E93A4B', Rd = '#8C0A1E', B = '#17479E', Bl = '#4F86E0', Bd = '#0C2A66', T = '#E9C27A', Tl = '#FBE6B4', Td = '#B07E35';
      const tube = (d, len, off0) => ln(d, K, 86) + ln(d, W, 68) + '<path d="' + d + '" fill="none" stroke="' + R + '" stroke-width="68" stroke-dasharray="' + len + ' ' + len + '" stroke-dashoffset="' + off0 + '"/>';
      const shade = (d, dx, dy, c, w, o) => at(dx, dy, '<g opacity="' + o + '">' + ln(d, c, w) + '</g>');
      const ell = (y, rx, ry) => 'M' + (280 - rx) + ',' + y + ' a' + rx + ',' + ry + ' 0 1 0 ' + 2 * rx + ',0 a' + rx + ',' + ry + ' 0 1 0 ' + -2 * rx + ',0 Z';
      const R1 = ell(420, 204, 48), R2 = ell(364, 156, 38);
      const NECK = 'M150,352 C190,312 330,336 388,304 C452,266 424,216 366,214 C318,212 292,180 306,138';
      const TAIL = 'M476,420 C520,380 500,320 486,284';
      const snake = (d, l, o) => tube(d, l, o) + shade(d, 0, 20, K, 26, .22) + shade(d, 0, -20, W, 10, .55);
      const HEAD = 'M70,112 C72,84 104,70 142,64 C180,34 246,18 302,38 C356,56 384,100 368,142 C354,178 318,194 284,184 C250,170 222,156 194,152 C160,150 116,152 88,142 C74,136 68,126 70,112 Z';
      const JAW = 'M336,164 C318,212 282,244 240,262 C202,278 160,286 130,274 C114,264 118,250 134,246 C176,238 214,212 236,160 L300,140 Z';
      const MOUTH = 'M150,140 L300,150 L290,200 C250,240 190,254 146,254 C178,226 196,190 190,150 Z';
      const rat = Array.from({ length: 13 }, (_, i) => { const t = i / 12, q = cubic([[482, 250], [470, 200], [476, 140], [526, 84]], t); return { q, r: 27 - t * 13 }; });
      const seg = ({ q, r }) => 'M' + off(q, -12, -r) + ' Q' + off(q, 2, -r - 5) + ' ' + off(q, 14, -r + 3) + ' Q' + off(q, 22, 0) + ' ' + off(q, 14, r - 3) + ' Q' + off(q, 2, r + 5) + ' ' + off(q, -12, r) + ' Z';
      const F = "'Rockwell Extra Bold','Rockwell','DejaVu Serif',serif", nm = (c, w) => word('USA', 280, 560, 150, F, 380, c, w, 'font-weight="800"');
      const sil = (c, w) => [R1, R2, NECK].map(d => ln(d, c, 86 + w - 9)).join('') + [HEAD, JAW].map(d => p(d, c, w, c)).join('') + ln(TAIL, c, 60 + w) + rat.map(q => p(seg(q), c, w, c)).join('') + nm(c, w + 14);
      return box(16, -8, 556, 604) + rims(sil, K)
        + rat.slice().reverse().map((s, i) => p(seg(s), T, 6, K) + clip('usa20r' + i, seg(s), at(0, 0, ln('M' + off(s.q, -12, -s.r) + ' L' + off(s.q, 16, -s.r + 2), Tl, 14) + ln('M' + off(s.q, -12, s.r) + ' L' + off(s.q, 16, s.r - 2), Td, 14))) + p(seg(s), 'none', 6, K)).join('')
        + ln(TAIL, K, 70) + ln(TAIL, W, 52) + '<path d="' + TAIL + '" fill="none" stroke="' + R + '" stroke-width="52" stroke-dasharray="26 26"/>' + shade(TAIL, 15, 0, K, 20, .22) + shade(TAIL, -16, 0, W, 8, .55)
        + snake(R1, 41.3, 10) + snake(R2, 40, 0) + snake(NECK, 34, 12)
        + p(MOUTH, '#5A0716', 8, K) + ln('M226,216 C186,228 150,240 100,226 M102,226 C84,220 72,210 62,198 M102,226 C84,230 72,238 60,252', K, 17) + ln('M226,216 C186,228 150,240 100,226 M102,226 C84,220 72,210 62,198 M102,226 C84,230 72,238 60,252', Rl, 7)
        + p(JAW, B, 9, K) + clip('usa20j', JAW, p('M110,274 C210,276 290,240 336,160 V300 H110 Z', Bd) + ln('M132,254 C180,244 218,216 244,166', Bl, 9)) + p(JAW, 'none', 9, K) + p('M150,243 L156,220 L170,236 Z', W, 5, K)
        + p('M100,140 C98,172 106,196 118,212 C130,192 136,166 134,144 Z M148,146 C148,170 154,188 164,200 C174,184 178,164 176,148 Z', W, 7, K) + p('M118,212 C130,192 136,166 134,144 L122,144 C124,170 122,192 118,212 Z M164,200 C174,184 178,164 176,148 L166,148 C168,166 166,184 164,200 Z', S)
        + p(HEAD, B, 10, K) + clip('usa20h', HEAD, p('M70,120 C110,132 160,130 200,134 C250,140 280,170 320,170 C350,160 370,130 370,90 L400,220 H60 Z', Bd) + p('M84,96 C110,80 140,78 152,72 C190,44 246,32 296,50 C330,62 350,82 358,104 C326,70 270,62 226,72 C180,82 130,92 84,96 Z', Bl) + range(5, i => p(circ(222 + i * 24, 62 + (i % 2) * 14, 9), B)))
        + p(HEAD, 'none', 10, K) + p('M92,104 C98,98 108,98 112,104 C108,112 98,112 92,104 Z', K)
        + p('M150,108 C160,86 196,82 214,100 C208,122 168,128 150,108 Z', K, 6, K) + p('M158,107 C168,92 192,90 206,101 C198,116 172,120 158,107 Z', '#FFD23E') + p('M184,92 C190,100 190,110 184,117 C178,110 178,100 184,92 Z', K) + p('M136,92 C160,68 200,66 226,94 L216,102 C194,84 166,86 146,102 Z', Bl, 7, K)
        + p(starD(300, 116, 42), W, 8, K) + facets(300, 116, 42, S)
        + nm(K, 34) + nm(W, 14) + nm(R, 0) + lit('usa20n', nm(R, 0), 440, 498, 536, 600, Rl, Rd); } };

  // ---------- Nicaragua: the Güegüense ----------
  out['wbc_nca_2020.png'] = { colors: ['#0067C6', '#FFFFFF', '#E9B44C'], about: 'El Güegüense is the old trickster of a street play danced in Diriamba every January for San Sebastián. Called before the Spanish governor over his taxes, he plays deaf, agrees with everything and gives nothing away, and the dancers wear painted wooden masks with a Spaniard\'s pale face and blue eyes. UNESCO proclaimed it a masterpiece in 2005. The flowers on his hat are sacuanjoches, the national flower since 1971. He looks sideways for a reason. In 2018 the government of Daniel Ortega put down nationwide protests by force, and more than 300 people were killed; in 2020 it was still in power and passing laws to keep its opponents out of the next election.',
    svg: () => { const K = '#0B1C3C', W = '#FFFFFF', S = '#C9D8EA', B = '#0067C6', Bl = '#4FA3F0', Bd = '#064089', Q = '#19B5B0', Y = '#F3BF3F', Yl = '#FFE48F', Yd = '#C07F16', P = '#F8D3BD', Pl = '#FFEBDD', Pd = '#DE9E86', R = '#D8353F', G = '#2E8B57', H = '#D9A24A', Hl = '#F3CE84', Hd = '#9C6A22';
      const fe = Array.from({ length: 11 }, (_, i) => { const a = -170 + i * 16, L = 250 - Math.abs(i - 5) * 9; return { a, f: feather(...polar(280, 226, 60, a), ...polar(280, 226, L, a), 31, .5), e: polar(280, 226, L - 42, a), i }; }).sort((x, y) => Math.abs(y.i - 5) - Math.abs(x.i - 5));
      const BRIM = 'M280,172 C400,168 492,188 520,222 C530,244 500,256 470,252 C400,234 340,230 280,230 C220,230 160,234 90,252 C60,256 30,244 40,222 C68,188 160,168 280,172 Z';
      const CROWN = 'M170,196 C176,140 200,112 280,112 C360,112 384,140 390,196 Z';
      const FACE = 'M280,206 C360,206 408,222 412,280 C416,350 392,420 350,462 C326,484 304,492 280,492 C256,492 234,484 210,462 C168,420 144,350 148,280 C152,222 200,206 280,206 Z';
      const MU = 'M280,380 C300,364 336,364 360,384 C384,402 420,398 424,368 C426,350 408,344 402,356 C420,326 456,344 450,382 C442,430 384,444 344,424 C318,412 300,404 280,402 Z';
      const PL = 'M12,476 C180,512 380,512 548,476 L528,590 C380,620 180,620 32,590 Z';
      const fl = (x, y, r, rot) => at(x, y, range(5, i => '<g transform="rotate(' + i * 72 + ')">' + p('M0,0 C-20,-10 -22,-36 -4,-42 C16,-46 24,-22 0,0 Z', W, 5, K) + p('M0,-4 C10,-14 14,-28 6,-40 C20,-38 20,-16 0,0 Z', S) + '</g>') + range(5, i => '<g transform="rotate(' + i * 72 + ')">' + p('M0,0 C-7,-6 -8,-16 -1,-21 C7,-18 8,-8 0,0 Z', Y) + '</g>') + dot(0, 0, 4, Yd), rot, r);
      const F = "'Showcard Gothic','DejaVu Sans',sans-serif";
      const nm = (c, w) => '<text font-family="' + F + '" font-size="92" text-anchor="middle" fill="' + c + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linejoin="round"><textPath href="#nca20" startOffset="50%" textLength="446" lengthAdjust="spacingAndGlyphs">NICARAGUA</textPath></text>';
      const sil = (c, w) => fe.map(q => p(q.f.d, c, w, c)).join('') + [BRIM, FACE, PL].map(d => p(d, c, w, c)).join('') + both(p(MU, c, w, c));
      return '<path id="nca20" d="M0,556 C180,594 380,594 560,556" fill="none"/>' + box(-10, -46, 580, 676) + rims(sil, K)
        + fe.map(q => { const c = q.i % 2 ? W : B, d = q.i % 2 ? S : Bd; return p(q.f.d, c, 8, K) + p(q.f.side, d) + ln(q.f.rib, q.i % 2 ? Bl : Bl, 4) + dot(...q.e, 23, G, 6, K) + dot(...q.e, 15, Y) + dot(...q.e, 9, Bd); }).join('')
        + p(CROWN, H, 9, K) + clip('nca20c', CROWN, p('M300,100 C360,120 370,160 372,200 H400 V100 Z', Hd) + p('M176,190 C184,146 204,124 260,120 L250,132 C214,138 202,160 200,196 Z', Hl)) + p(CROWN, 'none', 9, K)
        + p(FACE, P, 10, K) + clip('nca20f', FACE, p('M290,200 H430 V500 H280 C350,470 384,400 384,300 C384,250 350,230 290,226 Z', Pd) + p('M140,240 C220,226 340,226 420,240 V268 C340,250 220,250 140,268 Z', Pd) + p('M162,280 C166,360 186,420 222,452 C196,400 184,340 186,280 Z', Pl)
          + both(dot(194, 364, 31, '#EE8F85') + dot(188, 358, 13, '#F8B3A8')))
        + p(FACE, 'none', 10, K)
        + both(p('M168,308 C186,280 236,280 256,310 C236,330 188,332 168,308 Z', W, 7, K) + p('M162,276 C184,246 232,246 262,274 C234,264 196,264 162,276 Z', Yd, 7, K))
        + [214, 340].map((x) => dot(x, 307, 17, Bl) + dot(x, 307, 9, K) + dot(x - 5, 301, 4, W)).join('') + both(ln('M168,306 C186,280 236,280 256,308', K, 9))
        + p('M262,292 C258,330 242,352 246,368 C254,382 268,380 280,382 C292,380 306,382 314,368 C318,352 302,330 298,292 Z', P, 0) + ln('M262,296 C258,330 242,350 246,368 C254,380 268,378 280,382 C292,378 306,380 314,368 C318,350 302,330 298,296', K, 7) + p('M274,300 C270,330 262,346 264,358 L278,358 C278,340 280,320 282,300 Z', Pl)
        + p('M236,420 C262,434 304,432 336,412 C328,444 300,454 278,452 C258,450 242,438 236,420 Z', R, 7, K) + ln('M240,424 C268,440 304,436 332,418', '#7A0F20', 6)
        + both(p(MU, Y, 9, K) + clip('nca20m', MU, p('M280,410 C320,404 340,430 380,432 C420,430 440,410 450,380 L460,450 H280 Z', Yd) + ln('M288,384 C316,372 340,380 362,396 C386,410 424,408 436,376', Yl, 7))) + both(p(MU, 'none', 9, K))
        + p('M258,466 C266,458 294,458 302,466 C300,486 292,500 280,508 C268,500 260,486 258,466 Z', Y, 7, K) + ln('M274,468 V488', Yl, 5)
        + p(BRIM, H, 10, K) + clip('nca20b', BRIM, p('M30,236 C120,214 200,212 280,212 C360,212 440,214 530,236 V270 H30 Z', Hd) + p('M52,218 C120,184 200,180 280,182 C360,180 440,184 508,218 C420,196 340,192 280,192 C220,192 140,196 52,218 Z', Hl)) + p(BRIM, 'none', 10, K)
        + [[118, 214, .86, 10], [442, 214, .86, -10], [198, 196, 1.02, 40], [362, 196, 1.02, -40], [280, 186, 1.32, 0]].map(([x, y, s, r]) => fl(x, y, s, r)).join('')
        + p(PL, B, 10, K) + clip('nca20p', PL, p('M0,476 C180,512 380,512 560,476 V496 C380,532 180,532 0,496 Z', W) + p('M0,570 C180,606 380,606 560,570 V640 H0 Z', W) + p('M0,540 C180,576 380,576 560,540 V570 C380,606 180,606 0,570 Z', Bd)) + p(PL, 'none', 10, K)
        + nm(K, 20) + nm(W, 0); } };

  // ---------- Aruba: the shoco ----------
  out['wbc_aru_2020.png'] = { colors: ['#418FDE', '#FFD100', '#EF3340', '#FFFFFF'], about: 'The shoco is Aruba\'s own burrowing owl, a kind found only on the island. It lives in a hole in the ground, hunts on foot as well as on the wing, and has the long legs for it. It has been one of the national symbols since 2012, partly to save it: there may be no more than 200 pairs left. On the crest it stands on one leg with the other one up, which in an owl is resting and in a pitcher is a windup. Below it are the light blue, the two yellow stripes and the red of the flag of 1976.',
    svg: () => { const K = '#0C2340', W = '#FFFFFF', S = '#D5DEE8', C = '#FFF3DA', N = '#A9703C', Nl = '#CF9A5C', Nd = '#6F4422', Y = '#FFD100', Yl = '#FFEC8A', Yd = '#D99A00', B = '#418FDE', Bl = '#8CC3F7', Bd = '#1F5FA8', R = '#E32636', Rl = '#F4525C', Rd = '#A80F22';
      const BODY = 'M280,170 C372,170 400,230 396,300 C392,360 350,400 280,404 C210,400 168,360 164,300 C160,230 188,170 280,170 Z';
      const WING = 'M178,196 C130,220 110,290 130,360 C140,396 156,420 176,436 C200,400 214,350 212,290 C210,240 200,210 178,196 Z';
      const HEAD = 'M280,18 C344,14 404,34 420,84 C432,128 410,172 372,192 C340,208 310,212 280,212 C250,212 220,208 188,192 C150,172 128,128 140,84 C156,34 216,14 280,18 Z';
      const MASK = 'M280,86 C300,54 372,44 396,92 C408,132 376,176 330,180 C304,182 292,176 280,168 C268,176 256,182 230,180 C184,176 152,132 164,92 C188,44 260,54 280,86 Z';
      const LEG = 'M224,380 L262,384 L256,470 H222 Z';
      const KICK = 'M306,376 C340,372 372,372 400,356 L424,330 L444,350 L424,382 C390,410 350,416 316,412 Z';
      const PL = 'M24,494 C190,462 370,462 536,494 L516,622 C370,592 190,592 44,622 Z';
      const F = "'Berlin Sans FB','DejaVu Sans',sans-serif";
      const nm = (c, w) => '<text font-family="' + F + '" font-weight="bold" font-size="128" text-anchor="middle" fill="' + c + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linejoin="round"><textPath href="#aru20" startOffset="50%" textLength="400" lengthAdjust="spacingAndGlyphs">ARUBA</textPath></text>';
      const sil = (c, w) => both(p(WING, c, w, c)) + [BODY, HEAD, LEG, KICK, circ(470, 304, 50), PL].map(d => p(d, c, w, c)).join('');
      const sp = (x, y, r) => '<ellipse cx="' + x + '" cy="' + y + '" rx="' + r + '" ry="' + r * .72 + '" fill="' + C + '"/>';
      const toe = (x, y, r, l) => at(x, y, p('M-9,0 C-12,-' + l + ' 12,-' + l + ' 9,0 Z', Yl, 6, K) + p('M-6,-' + l * .66 + ' L0,-' + (l + 12) + ' L7,-' + l * .66 + ' Z', K), r);
      return '<path id="aru20" d="M0,602 C190,564 370,564 560,602" fill="none"/>' + box(-8, -12, 576, 650) + rims(sil, K)
        + p(LEG, Yl, 9, K) + p('M244,384 L262,384 L256,470 H242 Z', Yd) + p('M200,376 C230,360 270,366 276,384 C274,410 262,426 246,430 C224,426 206,404 200,376 Z', C, 8, K) + ln('M224,396 L230,410 M244,398 L248,414', Nl, 5)
        + p(PL, B, 10, K) + clip('aru20p', PL, p('M0,494 C190,460 370,460 560,494 V512 C370,478 190,478 0,512 Z', Bl) + [0, 20].map(d => ln('M20,' + (598 + d) + ' C190,' + (566 + d) + ' 370,' + (566 + d) + ' 540,' + (598 + d), Y, 9)).join('')) + p(PL, 'none', 10, K)
        + p('M190,482 C196,462 214,462 220,470 C226,456 244,456 248,470 C256,460 276,464 280,484 C264,476 256,480 250,488 C242,478 228,478 222,488 C214,478 204,478 190,482 Z', Yl, 7, K)
        + both(p(WING, N, 9, K) + clip('aru20w', WING, p('M176,196 C210,240 220,330 176,440 H230 V190 Z', Nd) + ln('M170,206 C136,236 122,290 136,350', Nl, 12) + [[154, 250, 10], [180, 236, 9], [146, 288, 10], [174, 278, 10], [150, 328, 10], [180, 322, 9], [160, 364, 9], [172, 398, 8]].map(q => sp(...q)).join('')) + p(WING, 'none', 9, K))
        + p(BODY, C, 9, K) + clip('aru20b', BODY, p('M280,170 C380,170 400,230 400,310 C396,380 340,410 280,410 C340,380 366,320 356,250 C346,220 320,210 280,210 Z', '#E6CFA6') + p('M150,160 H410 V236 C360,262 330,268 280,268 C230,268 200,262 150,236 Z', N) + [[214, 236], [250, 246], [288, 248], [326, 244], [352, 232]].map(([x, y]) => sp(x, y, 10)).join('')
          + range(4, r => range(6, i => { const x = 196 + i * 34 + (r % 2) * 17, y = 292 + r * 27; return p('M' + (x - 13) + ',' + y + ' Q' + x + ',' + (y + 17) + ' ' + (x + 13) + ',' + y + ' Q' + x + ',' + (y + 7) + ' ' + (x - 13) + ',' + y + ' Z', r % 2 ? Nl : N, 0); }))) + p(BODY, 'none', 9, K)
        + p(KICK, Yl, 9, K) + clip('aru20k', KICK, p('M306,404 C360,404 400,390 440,344 V430 H300 Z', Yd)) + p(KICK, 'none', 9, K) + p('M286,352 C320,336 372,344 388,362 C384,392 356,418 326,420 C300,414 284,388 286,352 Z', C, 8, K) + ln('M318,372 L326,388 M342,370 L348,386 M322,396 L330,408', Nl, 5)
        + ball('aru20q', 470, 304, 46, K, 9, 24) + toe(438, 340, 6, 38) + toe(456, 352, 34, 36) + toe(432, 326, -30, 32)
        + p(HEAD, N, 10, K) + clip('aru20h', HEAD, p('M150,70 C180,28 240,20 300,26 C240,40 190,60 168,110 Z', Nl) + p('M280,212 C350,210 420,180 424,100 L440,220 H280 Z', Nd) + [[210, 48, 9], [246, 38, 9], [284, 34, 9], [322, 40, 9], [356, 52, 9], [228, 64, 7], [266, 56, 7], [304, 56, 7], [338, 66, 7]].map(q => sp(...q)).join(''))
        + p(HEAD, 'none', 10, K)
        + p(MASK, C, 7, K) + clip('aru20m', MASK, p('M280,120 C300,190 380,190 410,100 V200 H270 Z', '#E6CFA6'))
        + both(dot(224, 122, 40, Y, 8, K) + clip('aru20e', circ(224, 122, 36), p('M184,120 C200,160 250,160 264,116 V170 H180 Z', Yd)) + dot(228, 122, 21, K) + dot(220, 113, 7.5, W))
        + both(p('M274,104 C252,72 206,58 150,76 C140,84 146,94 156,94 C200,84 236,92 264,120 Z', W, 8, K))
        + p('M280,116 C296,124 304,144 298,164 C294,178 288,186 280,194 C272,186 266,178 262,164 C256,144 264,124 280,116 Z', R, 8, K) + p('M280,122 C290,130 296,146 292,162 C290,172 286,180 280,186 Z', Rd) + p('M272,134 C268,146 268,154 272,164 Z', Rl)
        + nm(K, 26) + nm(W, 12) + nm(R, 0) + lit('aru20n', nm(R, 0), 480, 536, 574, 640, Rl, Rd); } };

  // ---------- Spain: the giant of La Mancha ----------
  out['wbc_esp_2020.png'] = { colors: ['#AA151B', '#F1BF00', '#FFFFFF'], about: 'In the eighth chapter of Don Quixote, printed in 1605, the knight sees thirty or forty windmills on the plain and tells Sancho Panza they are giants with long arms. Sancho says they are windmills. The crest takes the knight\'s side. It is a white mill of La Mancha with a dark cone for a hat, like the ones still standing at Consuegra and Campo de Criptana, and it has angry eyes, a door for a mouth and a bat in every arm. The sails are in the red and gold of the flag.',
    svg: () => { const K = '#2A0A0E', W = '#FFFDF5', S = '#E2D6C4', Sd = '#BCA88F', R = '#C4161F', Rl = '#EE4C4C', Rd = '#7E0C14', Y = '#F1BF00', Yl = '#FFE680', Yd = '#C48A00', T = '#C98A4B', Tl = '#EDBE84', Td = '#8C5626', D = '#4A3A3C', Dl = '#7B686A';
      const cx = 280, cy = 214, AN = [45, 135, 225, 315];
      const TOWER = 'M176,190 H384 L412,520 H148 Z';
      const CAP = 'M156,196 C170,130 214,72 280,34 C346,72 390,130 404,196 C330,214 230,214 156,196 Z';
      const SAIL = 'M8,-66 L78,-74 L92,-250 L8,-244 Z';
      const PL = 'M12,470 C100,452 160,478 280,478 C400,478 460,452 548,470 L530,604 C450,588 400,606 280,606 C160,606 110,588 30,604 Z';
      const bt = batD(284, 17);
      const F = "'Bernard MT Condensed','DejaVu Serif',serif", nm = (c, w) => word('ESPAÑA', 280, 584, 112, F, 420, c, w);
      const turn = (a, i, g) => '<g transform="translate(' + cx + ' ' + cy + ') rotate(' + a + ')' + (i === 0 || i === 1 ? ' scale(-1 1)' : '') + '">' + g + '</g>';
      const arm = (a, i) => turn(a, i, p(SAIL, i % 2 ? Y : R, 9, K) + clip('esp20s' + i, SAIL, p('M52,-60 H100 V-260 H60 Z', i % 2 ? Yd : Rd) + p('M8,-260 H26 V-60 H8 Z', i % 2 ? Yl : Rl) + ln(range(5, j => 'M0,' + (-96 - j * 30) + ' L100,' + (-102 - j * 30) + ' ') + 'M44,-60 L52,-260', K, 6)) + p(SAIL, 'none', 9, K) + at(0, 0, p(bt, T, 9, K) + clip('esp20b' + i, bt, p('M3,10 H30 V-280 H6 Z', Td) + p('M-20,-270 H-9 L-6,-100 L-4,0 H-20 Z', Tl) + ln('M-20,-214 H20 M-20,-206 H20', K, 3)) + p(bt, 'none', 8, K)));
      const sil = (c, w) => [TOWER, CAP, PL].map(d => p(d, c, w, c)).join('') + AN.map((a, i) => turn(a, i, p(SAIL, c, w, c) + p(bt, c, w, c))).join('');
      return box(-2, -64, 564, 688) + rims(sil, K)
        + p(TOWER, W, 10, K) + clip('esp20t', TOWER, p('M330,180 H420 V530 H350 Z', S) + p('M372,180 H420 V530 H392 Z', Sd) + ln('M190,430 H216 M216,400 H240 M350,420 H372 M196,330 H212 M352,330 H376', Sd, 5) + p('M150,214 H410 V232 H150 Z', Sd))
        + p(TOWER, 'none', 10, K)
        + p('M220,520 V432 C220,384 340,384 340,432 V520 Z', '#3A0A10', 8, K) + p('M228,434 C228,392 332,392 332,434 Z', D, 5, K) + ln('M254,404 V432 M280,398 V432 M306,404 V432', Dl, 5) 
        + p(CAP, D, 10, K) + clip('esp20c', CAP, p('M280,30 C340,80 372,130 380,200 H420 V30 Z', K) + ln('M280,40 C236,80 200,130 190,200 M280,40 C264,90 250,140 244,204 M280,40 C300,90 312,140 318,204', Dl, 6) + ln('M166,166 C240,184 320,184 394,166 M190,122 C250,138 310,138 370,122', K, 5)) + p(CAP, 'none', 10, K)
        + both(p('M214,306 L268,328 C268,350 256,360 242,358 C226,354 216,336 214,306 Z', K, 7, K) + p('M226,324 L260,337 C258,348 250,351 243,349 C234,346 228,338 226,324 Z', Y) + dot(250, 341, 5, K))
        + AN.map((a, i) => arm(a, i)).join('') + dot(cx, cy, 40, Td, 9, K) + ball('esp20h', cx, cy, 30, K, 7, 28)
        + p(PL, R, 10, K) + clip('esp20p', PL, p('M0,470 C100,452 160,478 280,478 C400,478 460,452 560,470 V486 C460,468 400,494 280,494 C160,494 100,468 0,486 Z', Rl) + p('M0,604 V584 C110,570 160,590 280,590 C400,590 450,570 560,584 V640 H0 Z', Rd)) + p(PL, 'none', 10, K)
        + nm(K, 20) + nm(Y, 0) + lit('esp20n', nm(Y, 0), 480, 536, 566, 610, Yl, Yd); } };

  // ---------- Germany: the stag beetle ----------
  out['wbc_ger_2020.png'] = { colors: ['#1A1A1A', '#DD0000', '#FFCC00'], about: 'The Hirschkäfer, the stag beetle, is one of the biggest beetles in Europe, and only the males carry the antlers, which are really jaws. Albrecht Dürer of Nuremberg painted a famous one in 1505. Its young feed for years on the dead wood of old oaks, and as the old oak woods went, so did the beetle: Germany, Austria and Switzerland made it the insect of the year for 2012 because it had become rare. The crest of 1949 was an oak leaf, and this is what lives under the tree. It is black, red and gold like the flag, and it has caught the ball.',
    svg: () => { const K = '#0B0B0E', W = '#FFFFFF', N = '#2C2C34', Nl = '#5E606E', Nh = '#9CA0B0', Nd = '#17171C', R = '#C8101C', Rl = '#F2504A', Rd = '#7C0812', Y = '#FFCC00', Yl = '#FFEC8E', Yd = '#D08A00';
      const JAW = 'M250,212 C214,206 176,176 160,130 C146,84 170,34 214,2 C222,-4 232,4 228,14 C222,30 222,40 230,50 C238,44 250,44 254,52 C256,62 242,72 226,72 C206,72 200,96 206,122 L244,112 C256,110 260,124 250,130 L220,146 C232,166 252,176 272,182 Z';
      const HEAD = 'M280,172 C320,168 366,176 380,194 C392,212 380,236 366,246 H194 C180,236 168,212 180,194 C194,176 240,168 280,172 Z';
      const NECK = 'M280,238 C330,234 376,238 392,254 C400,276 392,300 376,312 C340,322 220,322 184,312 C168,300 160,276 168,254 C184,238 230,234 280,238 Z';
      const ELY = 'M280,308 C230,306 190,308 176,322 C160,370 172,440 214,492 C236,514 262,524 280,526 Z';
      const PL = 'M14,470 H546 V576 H470 L452,606 H108 L90,576 H14 Z';
      const L1 = 'M190,284 L110,244 L78,180 L60,150', L2 = 'M182,346 L96,346 L42,300 L22,278', L3 = 'M186,400 L104,424 L48,404 L26,410';
      const spur = 'M110,244 L92,250 M78,180 L62,188 M96,346 L86,362 M42,300 L30,314 M104,424 L104,440';
      const ANT = 'M190,196 L136,186 L112,140';
      const F = "'Bahnschrift','DejaVu Sans',sans-serif", nm = (c, w) => word('DEUTSCHLAND', 280, 558, 94, F, 490, c, w, 'font-weight="700"');
      const legs = (c, w) => [L1, L2, L3].map(d => ln(d, c, w)).join('') + ln(spur, c, w * .6) + ln(ANT, c, w * .8) + ln('M112,140 L98,114 M112,140 L126,112', c, w);
      const sil = (c, w) => both(legs(c, w + 22) + p(JAW, c, w, c) + p(ELY, c, w, c)) + [HEAD, NECK, PL, 'M190,60 H370 V200 H190 Z'].map(d => p(d, c, w, c)).join('');
      const B = circ(280, 84, 54);
      const bc = [[250, 40], [264, 66], [264, 102], [250, 128]], bm = bc.map(([x, y]) => [560 - x, y]);
      return box(-6, -20, 572, 646) + rims(sil, K)
        + p('M226,70 H334 V190 H226 Z', K) + both(legs(K, 28) + legs(Nl, 12))
        + p(B, Y, 9, K) + clip('ger20q', B, p('M340,30 C350,100 310,140 240,130 L280,160 H350 V30 Z', Yd) + p('M236,84 C238,60 254,42 276,38 C262,52 254,66 250,84 Z', Yl) + [bc, bm].map(c => ln(curve(c), R, 5) + stitches(c, 6, 4, 10, R, 5, .08, .92)).join('')) + p(B, 'none', 9, K)
        + both(p(JAW, R, 9, K) + clip('ger20j', JAW, p('M250,220 C190,200 150,150 160,90 L140,100 V230 H260 Z', Rd) + ln('M216,10 C184,40 170,80 178,120 C188,156 214,184 250,196', Rl, 11)) + p(JAW, 'none', 9, K))
        + both(p(ELY, N, 9, K) + clip('ger20e', ELY, p('M280,300 V530 H200 C262,470 262,380 250,300 Z', Nd) + p('M190,328 C176,372 186,432 216,470 C206,424 206,372 216,326 Z', Nl) + p('M196,334 C188,366 192,400 204,428 C200,396 200,362 206,332 Z', Nh) + ln('M234,312 C228,380 240,450 266,510', Nl, 4)) + p(ELY, 'none', 9, K))
        + p(NECK, N, 9, K) + clip('ger20n', NECK, p('M160,290 C220,302 340,302 400,290 V330 H160 Z', Nd) + p('M184,260 C220,246 340,246 376,260 C340,258 220,258 184,260 Z', Nh) + ln('M280,250 V310', Nl, 4) + range(9, i => dot(196 + i * 21, 278 + (i % 2) * 7, 3.4, Nl))) + p(NECK, 'none', 9, K)
        + p('M262,312 H298 L280,344 Z', N, 7, K)
        + p(HEAD, N, 9, K) + clip('ger20h', HEAD, p('M160,226 C240,236 320,236 400,226 V260 H160 Z', Nd) + p('M196,196 C236,180 324,180 364,196 C330,194 230,194 196,196 Z', Nh) + ln('M224,206 C240,226 320,226 336,206', Nl, 6)) + p(HEAD, 'none', 9, K) + both(p('M184,196 C196,190 212,198 212,212 C206,224 188,222 182,212 Z', Y, 7, K))
        + p(PL, Nd, 10, K) + clip('ger20p', PL, p('M0,470 H560 V480 H0 Z', Nl) + p('M0,576 H560 V592 H0 Z', R) + p('M0,592 H560 V620 H0 Z', Y)) + p(PL, 'none', 10, K) + ln('M92,576 H468', K, 6)
        + nm(Y, 0) + lit('ger20t', nm(Y, 0), 470, 524, 546, 570, Yl, Yd); } };

  // ---------- Kenya: Grevy's zebra ----------
  out['wbc_ken_2020.png'] = { colors: ['#141414', '#FFFFFF', '#BB0A1E', '#006B3F'], about: 'More than nine in ten of the world\'s wild Grevy\'s zebras live in Kenya, in the dry country of the north. It is the biggest of the zebras, with large round ears and stripes so narrow that ballplayers would call them pinstripes. No two animals are striped alike, so every two years since 2016 volunteers have driven out with cameras, and a computer tells the zebras apart by their stripes. The count of 2018 came to 2,812. The red, green, black and white are the colors of the flag of 1963.',
    svg: () => { const K = '#111114', W = '#FFFFFF', S = '#CDD3DC', R = '#C4101F', Rl = '#F04A50', Rd = '#7D0712', G = '#0B7A48', Gl = '#35B878', Gd = '#064A2C', M = '#4A4249', Ml = '#7C7079', T = '#C9A58A';
      const EAR = 'M196,150 C150,150 96,122 78,74 C68,40 92,10 128,14 C176,20 218,64 228,118 Z';
      const EARI = 'M190,132 C156,130 116,108 102,72 C96,50 108,36 128,38 C162,44 194,78 204,114 Z';
      const HEAD = 'M280,92 C330,92 366,104 378,150 C388,200 372,250 358,300 C350,340 354,370 348,404 C340,448 314,470 280,470 C246,470 220,448 212,404 C206,370 210,340 202,300 C188,250 172,200 182,150 C194,104 230,92 280,92 Z';
      const NOSE = 'M280,356 C318,350 346,362 354,392 C360,436 330,480 280,482 C230,480 200,436 206,392 C214,362 242,350 280,356 Z';
      const NECK = 'M190,190 C150,250 120,340 96,480 H464 C440,340 410,250 370,190 Z';
      const mane = Array.from({ length: 9 }, (_, i) => { const a = -132 + i * 10.5, t = 1 - Math.abs(i - 4) / 7; return { i, d: feather(...polar(280, 190, 70, a), ...polar(280, 190, 142 + 62 * t, a), 20, .3) }; }).sort((x, y) => Math.abs(y.i - 4) - Math.abs(x.i - 4));
      const PL = 'M10,464 C120,488 440,488 550,464 L532,590 C440,614 120,614 28,590 Z';
      const F = "'Franklin Gothic Heavy','DejaVu Sans',sans-serif";
      const nm = (c, w) => '<text font-family="' + F + '" font-size="90" text-anchor="middle" fill="' + c + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linejoin="round"><textPath href="#ken20" startOffset="50%" textLength="410" lengthAdjust="spacingAndGlyphs">KENYA</textPath></text>';
      const sil = (c, w) => both(p(EAR, c, w, c)) + mane.map(q => p(q.d.d, c, w, c)).join('') + [NECK, HEAD, NOSE, PL].map(d => p(d, c, w, c)).join('');
      // stripes of one side of the face: nested on the brow, then across the cheek
      const brow = range(4, i => ln('M' + (272 - i * 17) + ',' + (100 + i * 4) + ' C' + (262 - i * 17) + ',' + 150 + ' ' + (266 - i * 11) + ',' + 200 + ' ' + (276 - i * 4) + ',' + (258 - i * 10), K, 7.5));
      const cheek = range(8, i => ln('M' + (170 + (i > 4 ? (i - 4) * 6 : 0)) + ',' + (214 + i * 19) + ' C' + 210 + ',' + (232 + i * 19) + ' ' + 236 + ',' + (246 + i * 18) + ' ' + (262 + i * 1.4) + ',' + (272 + i * 13), K, 8.5));
      const neck = range(9, i => ln('M' + (200 - i * 3) + ',' + (224 + i * 34) + ' C' + 170 + ',' + (232 + i * 32) + ' ' + 130 + ',' + (226 + i * 30) + ' ' + 80 + ',' + (208 + i * 30), K, 13));
      return '<path id="ken20" d="M0,560 C120,588 440,588 560,560" fill="none"/>' + box(-10, -34, 580, 654) + rims(sil, K)
        + mane.map(q => p(q.d.d, q.i % 2 ? W : N2(q.i), 8, K) + p(q.d.side, q.i % 2 ? S : Rd)).join('')
        + p(NECK, W, 9, K) + clip('ken20n', NECK, p('M280,180 H480 V490 H380 C420,400 400,290 350,220 Z', S) + both(neck)) + p(NECK, 'none', 9, K)
        + both(p(EAR, W, 9, K) + clip('ken20e', EAR, p('M60,60 C76,120 140,156 210,160 V190 H50 Z', S) + ln('M84,30 L108,56 M70,66 L104,84 M96,112 L126,104 M136,140 L150,122', K, 13)) + p(EAR, 'none', 9, K) + p(EARI, M, 7, K) + p('M190,132 C156,130 116,108 102,72 C130,96 160,112 200,112 Z', K) + ln('M118,54 C140,62 164,84 180,108', Ml, 6))
        + p(HEAD, W, 10, K) + clip('ken20h', HEAD, p('M300,90 H400 V480 H300 C340,420 340,330 346,280 C364,200 366,130 300,100 Z', S) + both(brow + cheek)) + p(HEAD, 'none', 10, K)
        + p(NOSE, M, 9, K) + clip('ken20m', NOSE, p('M200,430 C240,452 320,452 360,430 V490 H200 Z', '#2A2329') + p('M220,380 C240,362 320,362 340,380 C320,374 240,374 220,380 Z', T) + p('M230,392 C250,380 310,380 330,392 C310,392 250,392 230,392 Z', Ml)) + p(NOSE, 'none', 9, K)
        + both(p('M228,398 C240,390 258,398 260,414 C254,426 236,424 230,414 Z', K) + ln('M226,394 C238,382 258,388 264,404', Ml, 5)) + ln('M236,452 C256,444 270,446 280,450 C290,446 304,444 324,452', K, 6)
        + both(p('M186,214 C194,184 236,180 250,212 C240,236 200,240 186,214 Z', K, 6, K) + p('M198,212 C206,196 230,196 240,212 C230,224 208,226 198,212 Z', '#7A3E1D') + dot(220, 210, 8, K) + dot(214, 205, 4.5, W) + p('M178,206 C190,170 236,166 258,206 L248,210 C230,184 202,186 188,214 Z', K))
        + p(PL, R, 10, K) + clip('ken20p', PL, p('M0,464 C120,488 440,488 560,464 V480 C440,504 120,504 0,480 Z', K) + p('M0,482 C120,506 440,506 560,482 V488 C440,512 120,512 0,488 Z', W) + p('M0,576 C120,600 440,600 560,576 V640 H0 Z', G) + p('M0,570 C120,594 440,594 560,570 V576 C440,600 120,600 0,576 Z', W)) + p(PL, 'none', 10, K)
        + nm(K, 20) + nm(W, 0); function N2() { return R; } } };

  // ---------- Ghana: two crocodiles, one stomach ----------
  out['wbc_gha_2020.png'] = { colors: ['#CE1126', '#FCD116', '#006B3F', '#111111'], about: 'Funtunfunefu denkyemfunefu is the adinkra sign of two crocodiles that share one stomach. They fight over every mouthful, though it all ends up in the same place, and the sign stands for unity and for democracy, many mouths and one country. The stomach here is a baseball. The crocodiles are gold, as the Gold Coast was, and they lie on a cloth of red and green with the gold and black of the flag below. Laid on its corner, the cloth is an infield.',
    svg: () => { const K = '#16100C', W = '#FFFFFF', Y = '#F2B91D', Yl = '#FFE68A', Yd = '#BC7A0C', Yx = '#7E4C08', R = '#CE1126', Rl = '#F2545C', Rd = '#8A0A18', G = '#0B7A48', Gl = '#36B47C', Gd = '#05482B';
      const cx = 280, cy = 236;
      const CROC = 'M0,-268 C14,-270 24,-260 25,-246 C25,-226 28,-206 38,-190 C48,-186 50,-170 44,-158 C42,-142 40,-130 44,-112 C58,-80 62,-30 60,20 C58,66 48,96 38,120 C32,160 24,206 -4,258 C-12,214 -30,160 -38,120 C-48,96 -58,66 -60,20 C-62,-30 -58,-80 -44,-112 C-40,-130 -42,-142 -44,-158 C-50,-170 -48,-186 -38,-190 C-28,-206 -25,-226 -25,-246 C-24,-260 -14,-270 0,-268 Z';
      const LEGF = 'M44,-104 C66,-110 84,-120 92,-136 L88,-160 L100,-150 L106,-166 L112,-150 L126,-156 L118,-138 C112,-108 88,-84 56,-76 Z';
      const LEGH = 'M50,64 C76,66 92,78 98,96 L92,118 L106,112 L110,128 L118,112 L132,118 L124,98 C118,64 90,44 58,38 Z';
      const mx = g => '<g transform="scale(-1 1)">' + g + '</g>';
      const all = [LEGF, LEGH];
      const croc = (id, m) => { const l = all.map(d => ((d === LEGH) !== !!m ? mx : g => g)(p(d, Y, 9, K) + clip(id + (d === LEGF ? 'f' : 'h'), d, ln(d === LEGF ? 'M50,-76 C90,-88 112,-110 118,-140' : 'M58,40 C92,48 116,70 122,100', Yd, 14)))).join('');
        return l + p(CROC, Y, 10, K) + clip(id + 'c', CROC, p('M20,-280 C10,-200 30,-160 26,-110 C44,-40 40,60 20,120 C10,180 0,220 -4,262 H80 V-280 Z', Yd) + p('M-22,-250 C-20,-220 -26,-200 -36,-184 L-38,-140 C-52,-90 -58,-20 -50,50 C-42,-20 -40,-80 -22,-130 C-22,-190 -10,-220 -10,-256 Z', Yl)
          + range(13, r => range(3, c => { const y = -118 + r * 27, k = r < 8 ? 1 : 1 - (r - 7) * .15; return p('M' + n1((c - 1) * 27 * k - 9 * k) + ',' + y + ' h' + n1(18 * k) + ' l' + n1(-9 * k) + ',' + 16 + ' Z', Yx); })))
          + p(CROC, 'none', 10, K) + ln('M-14,-244 L-20,-200 M14,-244 L20,-200', Yx, 5) + dot(-8, -254, 4, K) + dot(8, -254, 4, K)
          + [-1, 1].map(s => dot(s * 30, -174, 14, Y, 7, K) + dot(s * 30, -174, 7, R)).join('') + range(5, i => p('M' + (-24 + i * 10) + ',-140 l5,-10 l5,10 Z', Yx)); };
      const A = 42, DI = 'M280,-18 L538,236 L280,490 L22,236 Z';
      const PL = 'M40,452 H520 L540,580 H20 Z';
      const F = "'Britannic','DejaVu Sans',sans-serif", nm = (c, w) => word('GHANA', 280, 557, 116, F, 420, c, w, 'font-weight="700"');
      const sil = (c, w) => p(DI, c, w, c) + [-A, A].map(a => at(cx, cy, p(CROC, c, w, c) + all.map(d => ((d === LEGH) !== (a < 0) ? mx : g => g)(p(d, c, w, c))).join(''), a)).join('') + p(PL, c, w, c);
      // the cloth: strips of kente laid in a diamond
      const strip = (r, i, c, d) => { const o = 'M280,' + (236 - r) + ' L' + (280 + r) + ',236 L280,' + (236 + r) + ' L' + (280 - r) + ',236 Z'; return p(o, c) + '<path d="' + o + '" fill="none" stroke="' + d + '" stroke-width="7" stroke-dasharray="14 14"/>'; };
      const kente = clip('gha20k', DI, strip(262, 0, R, Rd) + strip(222, 1, G, Gd) + strip(182, 2, R, Rd) + strip(142, 3, G, Gd));
      const b1 = [[-32, -52], [-12, -24], [-12, 24], [-32, 52]], b2 = b1.map(([x, y]) => [-x, y]);
      return box(-10, -40, 580, 640) + rims(sil, K) + p(DI, R, 10, K) + kente + p(DI, 'none', 10, K)
        + at(cx, cy, croc('gha20a', 1), -A) + at(cx, cy, croc('gha20b', 0), A)
        + dot(cx, cy, 76, Yd, 10, K) + at(cx, cy, p(circ(0, 0, 60), W, 8, K) + clip('gha20q', circ(0, 0, 60), p('M70,-60 C60,20 10,54 -50,44 L0,80 H80 Z', '#D6CDBB') + [b1, b2].map(c => ln(curve(c), R, 6) + stitches(c, 6, 4, 11, R, 5.5, .08, .92)).join('')) + p(circ(0, 0, 60), 'none', 8, K))
        + p(PL, K, 10, K) + clip('gha20p', PL, p('M0,452 H560 V464 H0 Z', R) + p('M0,464 H560 V470 H0 Z', Y) + p('M0,568 H560 V590 H0 Z', G)) 
        + nm(Y, 0) + lit('gha20n', nm(Y, 0), 440, 500, 536, 570, Yl, Yd); } };
  return out;
};
