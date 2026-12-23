// 1995: Sydney, Porto, the London Ravens and Hagåtña redrawn (a blue-ringed octopus in eight socks, a dragon wrapped in
// its wings, a raven off with the crown, a coconut crab on a slingstone), and alternate marks for Raleigh, Madrid and
// Casablanca: the copper acorn, a sugared violet and a fibula from the Atlas. `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const el = (x, y, rx, ry, fill, w = 0, stroke = 'none', a = 0) => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(rx)}" ry="${n1(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${a ? ` transform="rotate(${n1(a)} ${n1(x)} ${n1(y)})"` : ''}/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const at = (x, y, a, s, inner) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${s})">${inner}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const mirror = s => `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const both = s => s + mirror(s);
  const text = (x, y, size, fill, fam, t, len, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle" textLength="${len}" lengthAdjust="spacingAndGlyphs"${extra}>${t}</text>`;
  const path = (id, d) => `<path id="${id}" d="${d}" fill="none"/>`;
  const on = (id, size, fill, fam, t, len, extra = '') => `<text font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}><textPath href="#${id}" startOffset="50%" textLength="${len}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text>`;
  const polar = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)];
  // A smooth curve through points, sampled, and a tapered limb along it
  const curve = (pts, k = 10) => { const q = [pts[0], ...pts, pts[pts.length - 1]], r = [];
    for (let i = 1; i < q.length - 2; i++) for (let j = 0; j < k; j++) { const t = j / k, [a, b, c, d] = [q[i - 1], q[i], q[i + 1], q[i + 2]];
      r.push([0, 1].map(m => .5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t * t + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t ** 3))); }
    return r.concat([pts[pts.length - 1]]); };
  const edges = (pts, w0, w1) => { const c = curve(pts), L = [], R = [];
    c.forEach(([x, y], i) => { const a = c[Math.max(0, i - 1)], b = c[Math.min(c.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, w = (w0 + (w1 - w0) * i / (c.length - 1)) / 2;
      L.push([x - dy / l * w, y + dx / l * w]); R.push([x + dy / l * w, y - dx / l * w]); });
    return [c, L, R]; };
  const poly = q => 'M' + q.map(v => v.map(n1).join(',')).join(' L');
  const limb = (pts, w0, w1) => { const [, L, R] = edges(pts, w0, w1); return poly(L.concat(R.reverse())) + ' Z'; };

  // ---------- Sydney: eight blue socks ----------
  out['sydney_blue_sox_1995.png'] = { colors: ['#233F94', '#D8C18D'],
    about: 'Eight blue socks, all of them needed. A blue-ringed octopus is about the most dangerous thing in a Sydney rock pool, and about the smallest: it would fit in the palm of a hand, which is the last place to put it, because its bite is venomous and there is no antivenom. Left alone it is a dull brown that hardly shows. Only when it is upset do the bright blue marks come up on its skin, and in 1995 they have. The kind most often met around Sydney wears more lines than rings; the club has given it rings all over.',
    svg: () => { const B = '#233F94', BD = '#152760', BL = '#5F7FD6', BLL = '#A9BFF5', S = '#D8C18D', SD = '#A98B52', SL = '#EFE0B8', SDD = '#6F5830', K = '#0A1230', W = '#FFFBF0', FN = "'Snap ITC', sans-serif";
      const HEAD = 'M250,-34 C326,-34 374,22 370,94 C368,136 346,160 340,190 C338,232 312,262 250,262 C188,262 162,232 160,190 C154,160 132,136 130,94 C126,22 174,-34 250,-34 Z';
      // the arms on the right, from the top one down; the left ones mirror them
      const ARMS = [[[300, 214], [360, 200], [400, 158], [408, 104], [422, 66]], [[306, 230], [366, 246], [416, 232], [446, 200]], [[300, 246], [348, 292], [400, 308], [436, 302]], [[276, 250], [296, 306], [336, 350], [386, 366]]];
      const FEET = [[424, 62, 200], [450, 196, 228], [442, 301, 262], [392, 367, 278]];
      const SOCK = 'M-25,-14 H25 L24,34 C26,44 36,48 52,52 C74,58 76,90 48,92 H0 C-22,92 -30,76 -27,58 Z';
      const arm = (i, c, w) => p(limb(ARMS[i], 54, 32), c, w, c);
      const foot = (i, g) => at(FEET[i][0], FEET[i][1], FEET[i][2], 1, g);
      const NAME = (c, w) => text(250, 482, 106, c, FN, 'BLUE SOX', 476, w ? halo(c, w) : '');
      const sil = (c, w) => p(HEAD, c, w, c) + both([0, 1, 2, 3].map(i => arm(i, c, w) + foot(i, p(SOCK, c, w, c))).join('')) + p('M130,250 H370 V470 H130 Z', c, w, c) + NAME(c, w + 14);
      const ring = (x, y, r) => at(x, y, 0, 1, dot(0, 0, r + 4, SD) + dot(0, 0, r, K) + dot(0, 0, r - 2, BL) + ln(`M${n1(-r * .62)},${n1(-r * .3)} A${n1(r * .7)},${n1(r * .7)} 0 0 1 ${n1(r * .2)},${n1(-r * .66)}`, BLL, Math.max(2.4, r * .2)) + dot(0, 0, r * .52, K) + dot(0, 0, r * .42, S));
      const armArt = i => { const [c, L, R] = edges(ARMS[i], 54, 32), d = limb(ARMS[i], 54, 32), n = c.length;
        return p(d, S, 9, K) + clip('sy95a' + i, d, ln(poly(L), SD, 20) + ln(poly(R), SL, 9)
          + [.36, .58, .8].map(t => { const j = Math.round(t * (n - 1)); return ring(c[j][0], c[j][1], 11 - t * 3); }).join('')) + ln(d, K, 7); };
      const sock = i => foot(i, p(SOCK, B, 9, K) + clip('sy95s' + i, SOCK, p('M-34,-20 H-8 L-10,50 C-10,72 6,82 60,84 V100 H-34 Z', BD) + ln('M14,-14 L14,36 C18,50 34,56 50,60', BL, 6) + p('M-30,-2 H30 V8 H-30 Z M-30,16 H30 V26 H-30 Z', S) + p('M42,46 C34,62 36,80 44,96 H84 V46 Z', S) + p('M-32,54 C-14,54 -4,66 -6,96 H-34 Z', S) + p('M44,80 H80 V96 H44 Z', SD)) + ln(SOCK, K, 8));
      return box(-52, -58, 604, 568) + sil(K, 38) + sil(W, 24) + sil(K, 9)
        + p('M150,240 H350 V420 H290 V484 H210 V420 H150 Z', K)
        + both([3, 2, 1, 0].map(i => armArt(i) + sock(i)).join(''))
        + p(HEAD, S, 10, K) + clip('sy95h', HEAD, p('M130,60 C130,150 180,150 180,200 C190,240 240,250 330,236 L300,280 H140 L110,60 Z', SD) + p('M250,-34 C326,-34 380,30 366,100 C362,40 320,-10 236,-22 Z', SL) + p('M196,214 C226,232 274,232 304,214 L300,270 H200 Z', SD)
          + [[250, 40, 25], [190, 34, 19], [310, 34, 19], [218, -8, 13], [282, -8, 13], [154, 78, 14], [346, 78, 14], [218, 88, 14], [282, 88, 14], [250, 118, 11], [178, 112, 10], [322, 112, 10]].map(q => ring(...q)).join('')) + ln(HEAD, K, 9)
        // the look on its face
        + both(p('M162,136 C184,130 224,148 242,178 C236,212 184,218 166,190 C158,172 156,152 162,136 Z', W, 9, K) + clip('sy95e', 'M162,136 C184,130 224,148 242,178 C236,212 184,218 166,190 C158,172 156,152 162,136 Z', dot(204, 176, 25, BL, 6, K) + dot(204, 176, 16, BLL) + p('M184,170 H224 C230,170 230,184 224,184 H184 C178,184 178,170 184,170 Z', K) + dot(194, 162, 6, W))
          + p('M146,112 C186,110 226,134 250,172 L242,190 C218,160 188,146 150,146 C142,136 142,122 146,112 Z', S, 8, K) + ln('M158,122 C188,122 214,138 232,158', SL, 7))
        + NAME(K, 34) + NAME(SL, 19) + NAME(B, 0); } };

  // ---------- Porto: the dragon in his cape ----------
  out['porto_dragões_1995.png'] = { colors: ['#32939C', '#000000'],
    about: 'The dragon has wrapped himself in his wings, and the wings make the shield. The students of Porto dress much the same way: a black suit under a long black cape. In the first days of May, at the Queima das Fitas, the Burning of the Ribbons, they parade through the city in it, with ribbons in the colors of their courses. The dragon keeps his own green cape and ties it shut with a black ribbon. He has been on the club\'s badge since the beginning, always in profile; now he faces you.',
    svg: () => { const T = '#32939C', TD = '#1D5F66', TDD = '#0F3A40', TL = '#6CC3C8', TLL = '#BFE2E4', K = '#081416', W = '#F4F7F4', SD = '#8CA6A8', Y = '#E9C46A', FN = "'Copperplate Gothic', 'DejaVu Serif', serif";
      // the folded wings: the right one under, the left one over
      const WL = 'M66,132 C74,152 100,170 142,170 H250 L306,250 C312,340 300,440 250,540 C140,484 60,400 44,280 C38,226 44,176 66,132 Z';
      const HD = 'M250,20 C280,20 306,34 322,58 C352,62 372,80 380,104 C360,106 346,112 338,122 C338,150 326,172 310,190 C302,222 282,246 250,250 C218,246 198,222 190,190 C174,172 162,150 162,122 C154,112 140,106 120,104 C128,80 148,62 178,58 C194,34 220,20 250,20 Z';
      const HORN = 'M206,52 C186,30 172,2 176,-38 C196,-12 220,8 244,28 Z';
      const RB = 'M22,322 C160,374 340,374 478,322 L484,404 C340,456 160,456 16,404 Z';
      const sil = (c, w) => [HD, RB].map(d => p(d, c, w, c)).join('') + both(p(WL, c, w, c) + p(HORN, c, w, c));
      const FING = 'M66,136 C92,250 118,380 176,520 M66,136 C134,220 190,340 222,540 M74,146 C160,190 236,250 282,400';
      const wing = (id, c, cd, cl, f) => p(WL, c, 10, K) + clip(id, WL, p('M250,170 C210,300 220,440 250,540 L330,540 V170 Z', cd)
        // the fingers of the wing run down from the wrist
        + p('M66,132 C96,240 120,380 180,520 L120,520 L40,300 Z', cl) + p('M66,132 C140,220 190,340 216,540 L262,540 C262,380 230,230 142,160 Z', cl)
        + ln(FING, K, 15) + ln(FING, f, 6)) + ln(WL, K, 10);
      return box(-4, -58, 508, 624) + sil(K, 38) + sil(W, 24) + sil(K, 9)
        + mirror(wing('po95r', TD, TDD, '#27777F', T)) + wing('po95l', T, TD, '#45A8B0', TLL)
        // the claw on each wrist
        + both(p('M50,164 C40,136 44,104 72,84 C70,104 78,118 98,130 C90,150 72,164 50,164 Z', W, 9, K) + p('M50,160 C62,150 72,140 78,122 C84,126 92,130 98,130 C90,150 72,164 50,164 Z', SD) + p('M78,150 C110,172 150,180 196,178 L196,196 C146,200 100,190 70,170 Z', TL, 8, K))
        // the head
        + both(p(HORN, W, 9, K) + clip('po95h', HORN, p('M206,52 C194,30 184,4 180,-38 L150,-20 V60 Z', SD) + ln('M182,14 L204,0 M192,34 L216,16', SD, 6)))
        + p(HD, T, 10, K) + clip('po95d', HD, both(p('M120,104 C150,110 160,130 170,170 C190,220 220,250 250,252 L190,260 L110,160 Z', TD) + p('M150,78 C166,72 180,76 190,88 C176,92 164,98 158,106 C150,100 142,98 134,98 Z', TDD))
          + p('M250,20 C240,60 236,110 232,150 H268 C264,110 260,60 250,20 Z', TL) + range(4, i => p(`M${236 - i},${52 + i * 24} L250,${38 + i * 24} L${264 + i},${52 + i * 24} L250,${62 + i * 24} Z`, TLL, 4, TD)))
        + ln(HD, K, 10)
        // the snout
        + p('M250,140 C276,140 296,152 304,172 C310,192 300,206 284,210 C262,216 238,216 216,210 C200,206 190,192 196,172 C204,152 224,140 250,140 Z', TL, 8, K) + p('M200,190 C222,204 278,204 300,190 C300,202 292,208 284,210 C262,216 238,216 216,210 C208,208 200,202 200,190 Z', T) + both(p('M212,176 C216,166 230,166 236,176 C230,184 218,184 212,176 Z', K)) + ln('M222,152 C238,146 262,146 278,152', TLL, 6)
        + both(p('M204,208 L212,232 L222,212 Z M228,214 L234,230 L242,215 Z', W, 5, K))
        + both(p('M176,108 C196,102 220,116 232,136 C214,146 190,140 176,108 Z', Y, 8, K) + p('M206,114 L212,138 L200,132 Z', K, 2, K) + p('M164,92 C194,86 222,102 238,128 L232,138 C212,114 192,108 166,110 Z', TDD, 6, K))
        // the ribbon
        + p(RB, K, 10, K) + clip('po95b', RB, ln('M14,336 C160,388 340,388 486,336', T, 7) + ln('M10,392 C160,444 340,444 490,392', T, 7)) + path('po95w', 'M20,384 C160,434 340,434 480,384') + on('po95w', 55, W, FN, 'DRAGOES', 384, ' font-weight="800"' + halo(W, 2.5))
        // its tilde, drawn clear of the O
        + at(317, 369, -9, 1, ln('M-15,4 C-9,-6 -4,-4 0,0 C4,4 9,6 15,-4', K, 18) + ln('M-15,4 C-9,-6 -4,-4 0,0 C4,4 9,6 15,-4', W, 7))
        + text(250, 482, 34, W, FN, 'PORTO', 124, ' font-weight="800"' + halo(K, 10)); } };

  // ---------- The London Ravens: off with the crown ----------
  out['london_ravens_1995.png'] = { colors: ['#111111', '#C8102E', '#FFFFFF'],
    about: 'If the ravens leave the Tower of London the kingdom will fall, says a legend that historians now date to Victorian times or later. This one has thought it through and is taking the crown along. The Crown Jewels are kept at the Tower too, and nobody in London needs telling which other ball club goes about calling itself the Monarchs. The crown is the club\'s own drawing, not one of the real ones. The shield is an English football club\'s, red with a black edge.',
    svg: () => { const D = '#111111', D1 = '#2B2F37', D2 = '#4A515C', D3 = '#7C8694', D4 = '#B4BDC8', R = '#C8102E', RD = '#8A0A1F', W = '#FFFFFF', S = '#D9DCE2', Y = '#F0B23A', YD = '#B4761A', YL = '#FFE2A0', K = '#0A0A0C', FN = "'Gill Sans MT', 'DejaVu Sans', sans-serif";
      const SH = 'M96,8 C150,28 200,22 250,0 C300,22 350,28 404,8 L470,56 C462,96 464,130 472,166 C484,330 400,452 250,532 C100,452 16,330 28,166 C36,130 38,96 30,56 Z';
      const BD = 'M196,118 C214,76 262,54 312,62 C368,72 398,116 406,176 C414,238 420,300 460,350 L420,400 H146 C150,372 160,352 176,336 L150,330 L182,306 L156,292 L190,272 L166,254 L200,238 C184,226 176,212 176,196 Z';
      const BK = 'M206,100 C160,92 112,108 74,146 C54,166 46,190 48,214 C64,200 78,194 94,192 L186,206 C204,200 214,180 214,150 Z';
      const LB = 'M92,204 C120,226 160,236 196,226 L206,196 L110,190 Z';
      const CB = 'M-84,30 C-40,44 40,44 84,30 L88,74 C40,92 -40,92 -88,74 Z', CC = 'M-82,34 C-104,-18 -76,-62 -34,-56 C-18,-54 -6,-46 0,-34 C6,-46 18,-54 34,-56 C76,-62 104,-18 82,34 C40,46 -40,46 -82,34 Z', CO = 'M-9,-98 H9 V-86 H22 V-68 H9 V-50 H-9 V-68 H-22 V-86 H-9 Z';
      const crown = g => at(92, 284, -14, .98, g);
      const NM = 'M20,384 H480 L466,472 H34 Z';
      const sil = (c, w) => [SH, BD, BK, LB, NM].map(d => p(d, c, w, c)).join('') + crown([CB, CC, CO].map(d => p(d, c, w, c)).join('') + dot(0, -40, 14, c, w, c));
      const hack = (x, y, a, l, w, c, hi) => at(x, y, a, 1, p(`M0,${-w} C${l * .5},${-w} ${l * .8},${-w * .5} ${l},0 C${l * .7},${w * .7} ${l * .4},${w} 0,${w} Z`, c, 4, K) + ln(`M${l * .2},${-w * .45} C${l * .5},${-w * .5} ${l * .7},${-w * .3} ${l * .86},0`, hi, 4));
      const inner = (s, d, c, more = '') => at(250, 266, 0, s, at(-250, -266, 0, 1, p(d, c) + more));
      return box(-26, -20, 552, 574) + sil(K, 38) + sil(W, 24) + sil(K, 9)
        + p(SH, D, 10, K) + inner(.925, SH, W) + inner(.895, SH, R, clip('ln95t', SH, p('M250,-20 H500 V560 H250 Z', RD)))
        // the bird, with a white edge so that it stands off the red
        + p(BD, W, 22, W) + p(BK, W, 22, W) + p(LB, W, 22, W)
        + p(BD, D, 8, K) + clip('ln95b', BD, p('M150,60 H440 V420 H140 Z', D)
          // hackles, hanging from the throat, the lower rows first
          + range(8, j => range(9, i => { const x = 172 + i * 33 + (j % 2 ? 16 : 0), y = 372 - j * 27, t = (x - 172) / 270; return hack(x, y, 112 - t * 52, 58, 17, t < .34 ? D2 : t < .66 ? D1 : D, t < .34 ? D4 : t < .66 ? D3 : D2); }))
          + p('M180,200 C186,120 220,50 312,56 C380,64 412,110 412,196 C380,170 330,180 290,196 C250,214 210,226 180,200 Z', D) + p('M196,118 C214,76 262,54 312,62 C350,68 380,90 398,120 C360,96 300,92 262,112 C236,126 214,132 196,150 Z', D1) + ln('M232,92 C266,72 312,72 350,94', D3, 7) + ln('M214,186 C240,190 266,182 288,168 M300,176 C320,160 344,156 366,160', D2, 6)) + ln(BD, K, 7)
        // the crown: velvet, then the arches, then the band with its fur
        + crown(p(CO, Y, 8, K) + dot(0, -44, 13, Y, 8, K) + p(CC, R, 9, K) + clip('ln95c', CC, p('M-90,40 C-90,0 -60,-30 -40,-60 H-110 V40 Z', RD) + p('M30,-60 C70,-40 80,0 60,44 H110 V-60 Z', RD) + ln('M0,-34 V50', K, 34) + ln('M0,-34 V50', Y, 22) + ln('M-6,-30 V48', YL, 5) + range(4, i => dot(0, -18 + i * 17, 5.5, W, 2.5, YD)))
          + ln(CC, K, 26) + ln(CC, Y, 15) + range(5, i => dot(-88 + [0, 2, 14, 34, 56][i], [10, -14, -36, -50, -54][i], 5, W, 2.5, YD) + dot(88 - [0, 2, 14, 34, 56][i], [10, -14, -36, -50, -54][i], 5, W, 2.5, YD))
          + p(CB, Y, 9, K) + clip('ln95d', CB, p('M-100,62 C-40,80 40,80 100,62 V100 H-100 Z', W) + p('M-90,26 C-40,42 40,42 90,26 V36 C40,52 -40,52 -90,36 Z', YL)
            + [-60, -30, 0, 30, 60].map((x, i) => i % 2 ? dot(x, 56 - Math.abs(x) * .06, 7, R, 3, YD) : p(`M${x},${46 - Math.abs(x) * .1} l9,10 l-9,10 l-9,-10 Z`, D, 3, YD)).join('') + [-68, -44, -20, 4, 28, 52, 76].map(x => p(`M${x},${76 - Math.abs(x) * .08} l5,10 h-10 Z`, D)).join('')) + ln('M-86,60 C-40,76 40,76 86,60', K, 5) + ln(CB, K, 8))
        // the beak, closed on the cross
        + p(LB, D2, 8, K) + p('M100,204 C130,222 164,228 194,220 L198,208 Z', D1)
        + p(BK, D2, 9, K) + clip('ln95k', BK, p('M44,220 C60,196 90,186 214,196 V214 H40 Z', D1) + p('M200,104 C158,98 116,112 84,144 C104,134 160,122 210,132 Z', D4) + ln('M88,166 C120,150 160,146 206,152', D3, 7)) + ln(BK, K, 9) + ln('M126,150 C136,144 146,142 156,142', K, 7)
        + p('M180,96 C200,92 216,96 230,106 C222,122 208,132 188,132 C176,124 174,108 180,96 Z', D1, 5, K) + ln('M190,106 L212,110 M190,118 L206,120', D2, 4)
        + dot(256, 128, 17, Y, 8, K) + dot(254, 128, 8, K) + dot(249, 122, 4, W) + p('M228,108 C246,98 270,102 286,116 L280,124 C264,114 246,114 232,120 Z', K, 3, K)
        // the name
        + p(NM, W, 10, K) + clip('ln95n', NM, p('M0,456 H500 V480 H0 Z', S)) + text(250, 450, 66, K, FN, 'RAVENS', 400, ' font-weight="800"' + halo(K, 5)) + p('M150,472 H350 L332,520 H168 Z', D, 0) + text(250, 504, 29, W, FN, 'LONDON', 140, ' font-weight="800"'); } };

  // ---------- Hagåtña: the crab on the slingstone ----------
  out['hagatna_coconut_crabs_1995.png'] = { colors: ['#E8622A', '#34307E', '#FFFFFF'],
    about: 'The ayuyu, the coconut crab, seen from above. It holds on to an åcho\' atupat, a slingstone: the CHamoru people of the Marianas shaped them from limestone, basalt, coral or clay, pointed at both ends, and threw them from slings woven of pandanus or coconut fiber with an aim that the Spanish called deadly. The shape is on the flag and the seal of Guam, so the island has a throwing arm for its emblem already. The woven band across the front is the sling, and it carries the city\'s CHamoru name.',
    svg: () => { const N = '#34307E', ND = '#1D1A52', NL = '#6A63C4', NLL = '#A7A1EE', O = '#E8622A', OD = '#A93C14', OL = '#FFA25E', OLL = '#FFD0A3', C = '#F6EBCF', CD = '#D3C197', CDD = '#A8936A', K = '#110F2E', W = '#FFFFFF', FN = "'Bernard MT Condensed', 'DejaVu Serif', serif";
      const ST = 'M250,-40 C330,20 402,130 402,260 C402,400 340,526 250,606 C160,526 98,400 98,260 C98,130 170,20 250,-40 Z';
      const BND = 'M4,392 C160,420 340,420 496,392 L500,478 C340,506 160,506 0,478 Z';
      // the legs on the right, joint by joint: [points, width at the body, width at the tip]
      const LEG = [[[[304, 190], [398, 144], [452, 196], [478, 262]], 34, 7], [[[308, 224], [404, 214], [440, 282], [452, 344]], 34, 7], [[[304, 256], [376, 284], [398, 340], [394, 384]], 28, 7]];
      const seg = (a, b, w0, w1) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), nx = -dy / l, ny = dx / l, m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], q = (P, w) => [n1(P[0] + nx * w), n1(P[1] + ny * w)].join(',');
        return `M${q(a, w0 / 2)} Q${q(m, (w0 + w1) / 3.2)} ${q(b, w1 / 2)} L${q(b, -w1 / 2)} Q${q(m, -(w0 + w1) / 3.2)} ${q(a, -w0 / 2)} Z`; };
      const legs = (c, w) => LEG.map(([j, a, b]) => p(seg(j[0], j[1], a, a * .9), c, w, c) + p(seg(j[1], j[2], a * .9, a * .7), c, w, c) + p(seg(j[2], j[3], a * .7, b), c, w, c)).join('');
      const CLAW = 'M20,64 C-26,58 -58,18 -54,-34 C-52,-78 -28,-112 14,-128 C-2,-100 0,-78 10,-62 C18,-84 34,-102 58,-110 C74,-76 78,-34 66,4 C58,36 44,58 20,64 Z';
      const ARM = [[300, 150], [352, 120], [384, 92]];
      const cl = (s, g) => at(398, 52, 22, s * .9, g);
      const FRONT = 'M250,62 C262,74 272,88 278,102 C304,112 320,140 322,176 C324,210 312,236 290,248 H210 C188,236 176,210 178,176 C180,140 196,112 222,102 C228,88 238,74 250,62 Z';
      const AB = 'M206,238 C176,262 160,304 170,346 C180,390 212,414 250,414 C288,414 320,390 330,346 C340,304 324,262 294,238 Z';
      const sil = (c, w) => [ST, BND, FRONT].map(d => p(d, c, w, c)).join('') + both(legs(c, w) + ln(poly(ARM), c, 44 + w)) + cl(1, p(CLAW, c, w, c)) + mirror(cl(1.16, p(CLAW, c, w, c)));
      const legArt = LEG.map(([j, a, b], i) => { const s1 = seg(j[0], j[1], a, a * .9), s2 = seg(j[1], j[2], a * .9, a * .7), s3 = seg(j[2], j[3], a * .7, b), id = 'ha95l' + i;
        return p(s3, O, 8, K) + p(s2, N, 8, K) + clip(id + 'b', s2, ln(`M${j[1]} L${j[2]}`, NL, 9) + ln(`M${j[1]} L${j[2]}`, NLL, 3)) + ln(s2, K, 7) + p(s1, N, 8, K) + clip(id + 'a', s1, ln(`M${j[0][0]},${j[0][1] - 5} L${j[1][0]},${j[1][1] - 5}`, NL, 10)) + ln(s1, K, 7) + dot(j[1][0], j[1][1], a * .4, OL, 6, K) + dot(j[2][0], j[2][1], a * .33, OL, 6, K); }).join('');
      const claw = id => p(CLAW, O, 9, K) + clip(id, CLAW, p('M70,-110 C62,-60 60,-10 20,30 C0,46 -30,40 -44,20 L0,80 H90 V-110 Z', OD) + p('M-46,-20 C-46,-64 -28,-94 2,-116 L-10,-130 L-70,-60 V0 Z', OL) + dot(-24, 6, 7, OLL) + dot(-6, 24, 6, OL) + dot(-32, -20, 5, OLL) + dot(12, 4, 5, OL) + dot(-10, -8, 4, OLL)) + p('M4,-94 l12,8 l-10,8 Z M12,-62 L18,-46 L24,-70 Z M34,-84 l-6,-10 l12,-2 Z', C, 3, K) + ln(CLAW, K, 9);
      return box(-16, -94, 532, 720) + sil(K, 38) + sil(W, 24) + sil(K, 9)
        // the stone
        + p(ST, C, 10, K) + clip('ha95s', ST, p('M250,-40 C300,60 330,160 330,260 C330,400 300,520 250,606 H420 V-40 Z', CD) + p('M330,60 C380,160 390,360 320,500 L420,500 V40 Z', CDD) + ln('M196,60 C150,130 128,200 128,280', W, 12) + ln('M150,356 L176,374 L170,400 M352,110 L336,136 L346,160 M176,120 l-16,22 M300,16 l-8,26', CDD, 5) + [[222, 24], [270, 40], [120, 320], [366, 356], [140, 230], [250, 4]].map(([x, y]) => dot(x, y, 5, CDD)).join('')) + ln(ST, K, 9)
        + both(ln(poly(ARM), K, 48)) + both(ln(poly(ARM), N, 32) + ln('M306,140 L350,112 L372,84', NL, 9))
        + both(legArt)
        + mirror(cl(1.16, claw('ha95c'))) + cl(1, claw('ha95d'))
        // the abdomen, plate over plate, then the shell
        + p(AB, N, 10, K) + clip('ha95a', AB, [0, 1, 2, 3].map(i => p(`M150,${372 - i * 40} C200,${412 - i * 40} 300,${412 - i * 40} 350,${372 - i * 40} V${330 - i * 40} H150 Z`, i % 2 ? N : NL, 0) + ln(`M150,${372 - i * 40} C200,${412 - i * 40} 300,${412 - i * 40} 350,${372 - i * 40}`, K, 8) + ln(`M192,${376 - i * 40} C220,${386 - i * 40} 260,${388 - i * 40} 290,${382 - i * 40}`, OL, 6)).join('') + p('M300,230 C330,280 330,360 280,414 H360 V230 Z', ND, 0, 'none', ' opacity=".55"')) + ln(AB, K, 10)
        + p(FRONT, N, 10, K) + clip('ha95f', FRONT, p('M190,120 C180,160 184,200 200,230 C214,190 214,150 230,104 Z', NL) + p('M300,120 C330,170 320,230 280,250 H330 V110 Z', ND) + p('M178,196 C210,170 290,170 322,196 C312,236 290,250 290,250 H210 C196,244 184,228 178,196 Z', ND) + p('M182,204 C212,182 288,182 318,204 C310,234 292,244 286,246 H214 C196,238 186,222 182,204 Z', N) + ln('M250,186 V250', K, 6) + ln('M198,208 C206,226 214,236 226,240', NLL, 6) + ln('M250,84 V150', NLL, 6) + [[232, 126], [268, 126], [226, 150], [274, 150], [214, 172], [286, 172]].map(([x, y]) => dot(x, y, 5, OL)).join('')) + ln(FRONT, K, 10)
        // eyes on their stalks, and the feelers
        + both(ln('M262,92 C276,50 300,20 326,14', K, 12) + ln('M262,92 C276,50 300,20 326,14', O, 5) + ln('M268,96 L284,70', K, 22) + ln('M268,96 L284,70', OL, 10) + dot(286, 64, 13, O, 7, K) + dot(289, 60, 4.5, W))
        // the sling, woven
        + text(250, 536, 35, N, FN, 'COCONUT', 122) + text(250, 566, 31, N, FN, 'CRABS', 66)
        + p(BND, N, 10, K) + clip('ha95w', BND, [0, 1].map(r => range(26, i => p(`M${i * 20 - 10},${(r ? 477 : 387) + 26 * (1 - ((i - 12.5) / 12.5) ** 2)} l10,-9 l10,9 l-10,9 Z`, i % 2 ? OL : C))).join('')) + ln('M4,408 C160,436 340,436 496,408 M0,462 C160,490 340,490 500,462', K, 5)
        + path('ha95p', 'M2,462 C160,490 340,490 498,462') + on('ha95p', 54, C, FN, 'HAGÅTÑA', 330); } };

  // ---------- Raleigh: the copper acorn ----------
  out['raleigh_oaks_alt_1995.png'] = { colors: ['#1F4D2B', '#C9A227', '#FFFFFF'],
    about: 'New York lowers a ball on New Year\'s Eve; the City of Oaks lowers an acorn. It is about ten feet tall, weighs around half a ton, was made of copper by the local artist David Benson, and was let down by crane for the first time on the last night of 1991. The sleeve patch has it on the hook, all plates and rivets, with the fireworks going off behind it in the club\'s green and gold.',
    svg: () => { const G = '#1F4D2B', GD = '#143620', Y = '#C9A227', YL = '#EBCB5E', YLL = '#FFF0B8', YD = '#8E6A14', B = '#7A3E16', BL = '#B86A2E', BLL = '#E9A468', BD = '#4A2209', K = '#170A02', W = '#FFFFFF', S = '#DCD6C6', cx = 250, cy = 250;
      const N = 20, BURST = 'M' + Array.from({ length: N * 2 }, (_, i) => polar(cx, cy, i % 2 ? 200 : i % 4 ? 228 : 250, i * 180 / N - 90).map(n1).join(',')).join(' L') + ' Z';
      const NUT = 'M118,226 H382 C386,300 366,372 312,424 C290,444 272,458 262,484 H238 C228,458 210,444 188,424 C134,372 114,300 118,226 Z';
      const CUP = 'M92,232 C86,150 150,84 250,82 C350,84 414,150 408,232 C408,246 398,252 384,252 H116 C102,252 92,246 92,232 Z';
      const HOOK = 'M250,-74 V-22 C292,-22 296,36 252,38 C232,38 220,26 222,10';
      const sil = (c, w) => p(BURST, c, w, c) + p(NUT, c, w, c) + ln(HOOK, c, 24 + w) + p('M228,30 H272 V90 H228 Z', c, w, c);
      const rivet = (x, y, r = 5) => dot(x, y, r, YLL, 2.6, BD);
      // the cup: rows of copper shingles
      const row = (y, r, n, c, hi) => range(n, i => { const w = r * 2 / (n - 1) * .56, x = cx - r + i * 2 * r / (n - 1); return p(`M${n1(x - w)},${y - 30} V${y} C${n1(x - w)},${y + 22} ${n1(x + w)},${y + 22} ${n1(x + w)},${y} V${y - 30} Z`, c, 5, K) + ln(`M${n1(x - w * .6)},${y - 14} V${y}`, hi, 5) + rivet(x, y + 5, 4); });
      return box(-22, -92, 544, 616) + sil(K, 38) + sil(W, 24) + sil(K, 9)
        + p(BURST, G, 9, K) + clip('ra95b', BURST, range(N, i => { const a = i * 360 / N - 90, q = (r, o) => polar(cx, cy, r, a + o).map(n1).join(','); return p(`M${q(60, -9)} L${q(200, -9)} L${q(260, 0)} L${q(200, 9)} L${q(60, 9)} Z`, i % 2 ? '#3E8250' : GD) + (i % 2 ? at(...polar(cx, cy, 200, a), a + 90, 1, p('M0,-15 L4,-4 L15,0 L4,4 L0,15 L-4,4 L-15,0 L-4,-4 Z', YLL)) : ln(`M${q(150, 0)} L${q(190, 0)}`, Y, 8) + dot(...polar(cx, cy, 214, a), 7, YL)); }))
        // hook and eye
        + ln('M250,96 V52', K, 40) + ln('M250,92 V56', BL, 24) + ln('M243,90 V58', BLL, 6) + dot(250, 40, 24, 'none', 24, K) + dot(250, 40, 24, 'none', 10, BL)
        + ln(HOOK, K, 32) + ln(HOOK, S, 17) + ln('M244,-74 V-20', W, 5) + p('M224,-70 H276 V-44 H224 Z', Y, 8, K) + ln('M236,-62 H262', YLL, 5)
        // the nut: polished plates, seams and rivets
        + p(NUT, Y, 10, K) + clip('ra95n', NUT, p('M100,220 H176 C170,320 200,400 246,470 L230,500 L100,400 Z', YL) + p('M330,220 H400 V400 L262,500 C310,420 340,330 330,220 Z', YD) + ln('M142,262 C146,318 164,360 196,396', YLL, 13)
          + ln('M196,226 C196,320 214,410 246,474 M304,226 C304,320 286,410 254,474', BD, 6) + ln('M112,336 C200,362 300,362 388,336', BD, 6)
          + [278, 312, 372, 404].map((y, i) => { const h = [2, 4, 14, 22][i]; return rivet(184 + h, y) + rivet(316 - h, y) + rivet(208 + h * .7, y) + rivet(292 - h * .7, y); }).join('') + [138, 160, 236, 264, 340, 362].map(x => rivet(x, 328 + 16 * (1 - ((x - 250) / 130) ** 2))).join('') + p('M100,226 H400 V268 C300,286 200,286 100,268 Z', BD, 0, 'none', ' opacity=".55"')) + ln(NUT, K, 10)
        + p(CUP, B, 10, K) + clip('ra95c', CUP, p('M80,80 H420 V260 H80 Z', B) + row(224, 160, 9, B, BL) + row(196, 140, 8, BL, BLL) + row(166, 118, 7, B, BL) + row(136, 90, 6, BL, BLL) + row(108, 50, 4, B, BL) + p('M330,84 C400,120 420,200 400,260 H440 V80 Z', K, 0, 'none', ' opacity=".35"')) + ln(CUP, K, 10); } };

  // ---------- Madrid Blancos: the sugared violet ----------
  out['madrid_blancos_alt_1995.png'] = { colors: ['#FFFFFF', '#3D1F7A'],
    about: 'A violet in sugar. Violets are Madrid\'s sweet: La Violeta, a shop on the Plaza de Canalejas, has sold them since 1915, as hard candies flavored with the flower and as real petals crusted with sugar. It is also as near as a flower can come to being one of the Blancos, whose colors have been white and violet since the first badge. This one is fresh out of the sugar and sits on a paper doily, as sweets do. It is a cap insignia: no name, no crown.',
    svg: () => { const V = '#3D1F7A', VD = '#241049', VL = '#5B3C9A', VLL = '#8D6FCB', VX = '#C9B8EE', Y = '#D9A93A', YL = '#FFE08A', W = '#FFFFFF', C = '#F4F0FB', S = '#D3CAE6', SD = '#A99CC8', G = '#2F7A3A', GD = '#1C4E26', GL = '#6FAE62', K = '#150830', cx = 250, cy = 250, N = 16;
      const DOI = 'M' + Array.from({ length: N }, (_, i) => { const a = polar(cx, cy, 222, i * 360 / N - 101.25), b = polar(cx, cy, 222, (i + 1) * 360 / N - 101.25); return (i ? '' : a.map(n1).join(',')) + ` A46,46 0 0 1 ${b.map(n1).join(',')}`; }).join(' ') + ' Z';
      const sil = (c, w) => p(DOI, c, w, c);
      // the petals, each drawn pointing up from the heart
      const UP = 'M0,6 C-30,-12 -66,-52 -72,-100 C-76,-142 -44,-166 -8,-160 C34,-164 62,-136 56,-94 C50,-50 28,-14 0,6 Z', SIDE = 'M0,8 C-30,-14 -62,-48 -66,-92 C-68,-130 -38,-150 0,-150 C38,-150 68,-130 66,-92 C62,-48 30,-14 0,8 Z', LOW = 'M0,8 C-30,-8 -78,-40 -86,-92 C-92,-134 -58,-160 -30,-158 C-14,-158 -4,-150 0,-142 C4,-150 14,-158 30,-158 C58,-160 92,-134 86,-92 C78,-40 30,-8 0,8 Z';
      const crystal = (x, y, s, a) => at(x, y, a, s, p('M-8,-5 L0,-10 L8,-5 L8,5 L0,10 L-8,5 Z', W, 2.4, VL) + p('M-8,-5 L0,0 L0,10 L-8,5 Z', VX));
      // the sugar lies thick along the rim
      const petal = (id, d, a, s, seed, veins) => { let r = seed; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647; const q = d.match(/-?[\d.]+/g).map(Number), rim = []; let [x0, y0] = q;
        for (let i = 2; i < q.length; i += 6) { const c = q.slice(i, i + 6); for (let t = .04; t < 1; t += .085) { const u = 1 - t, X = u ** 3 * x0 + 3 * u * u * t * c[0] + 3 * u * t * t * c[2] + t ** 3 * c[4], Y0 = u ** 3 * y0 + 3 * u * u * t * c[1] + 3 * u * t * t * c[3] + t ** 3 * c[5]; if (Y0 < -52) for (const m of [.95, .84]) if (m > .9 || rnd() > .45) rim.push([X * (m - rnd() * .04), -78 + (Y0 + 78) * (m - rnd() * .04), (.5 + rnd() * .55).toFixed(2), rnd() * 90]); } [x0, y0] = c.slice(4); }
        return at(cx, cy + 2, a, `${n1(s * 1.0)} ${(s * 1.16).toFixed(2)}`, p(d, VL, 9, K) + clip(id, d, p('M0,10 C-40,-30 -60,-80 -50,-130 L-100,-130 V20 Z', VLL) + p('M0,10 C-26,-30 -40,-70 0,-100 C40,-70 26,-30 0,10 Z', V) + (veins ? ln('M0,0 V-84 M-6,-6 C-16,-30 -24,-50 -30,-74 M6,-6 C16,-30 24,-50 30,-74', VD, 5) : ln('M0,-8 V-70 M-4,-10 C-10,-28 -16,-44 -22,-56 M4,-10 C10,-28 16,-44 22,-56', VD, 4.5)) + ln(d, VX, 26) + rim.map(q => crystal(...q)).join('')) + ln(d, K, 8)); };
      const LEAF = 'M0,10 C-20,-10 -76,-20 -84,-76 C-88,-116 -52,-138 -22,-132 C-10,-150 10,-150 22,-132 C52,-138 88,-116 84,-76 C76,-20 20,-10 0,10 Z';
      return box(-26, -26, 552, 552) + sil(K, 36) + sil(W, 24) + sil(K, 9)
        // the doily: scallops, then rings of cut holes
        + p(DOI, W, 8, K) + dot(cx, cy, 204, C) + range(N, i => { const a = i * 360 / N - 90; return dot(...polar(cx, cy, 236, a), 11, VLL) + [-1, 1].map(s => dot(...polar(cx, cy, 217, a + s * 7), 5.5, SD)).join('') + at(...polar(cx, cy, 198, a + 360 / N / 2), a + 90 + 360 / N / 2, 1, p('M0,-20 C9,-8 9,4 0,14 C-9,4 -9,-8 0,-20 Z', VLL)) + at(...polar(cx, cy, 190, a), a + 90, 1, p('M0,-11 L8,0 L0,11 L-8,0 Z', SD)); }) + dot(cx, cy, 168, S)
        // the leaves behind
        + [-128, 128].map((a, i) => at(cx, cy + 4, a, 1.12, p(LEAF, G, 9, K) + clip('ma95l' + i, LEAF, p('M0,20 V-160 H100 V20 Z', GD) + ln('M0,6 V-126 M0,-30 L-34,-62 M0,-30 L34,-62 M0,-66 L-28,-96 M0,-66 L28,-96', GL, 5)) + ln(LEAF, K, 8))).join('')
        + petal('ma95a', UP, -29, 1.06, 11, 0) + mirror(petal('ma95b', UP, -29, 1.06, 77, 0)) + petal('ma95e', LOW, 180, 1.04, 991, 1) + petal('ma95c', SIDE, -98, .98, 313, 1) + petal('ma95d', SIDE, 98, .98, 5511, 1)
        // the heart: brushes of white and a yellow throat
        + [-98, 98, 180].map(a => at(cx, cy + 2, a, 1, p('M0,-14 L-20,-52 L-11,-46 L-8,-62 L0,-50 L8,-62 L11,-46 L20,-52 Z', W, 5, K))).join('')
        + p('M250,220 C270,220 282,234 280,248 C276,266 262,278 250,284 C238,278 224,266 220,248 C218,234 230,220 250,220 Z', Y, 8, K) + p('M250,226 C234,226 226,238 228,248 C236,238 246,234 262,232 C260,228 256,226 250,226 Z', YL) + p('M241,252 C246,248 254,248 259,252 L250,274 Z', '#D9711E'); } };

  // ---------- Casablanca: a fibula from the Atlas ----------
  out['casablanca_atlas_alt_1995.png'] = { colors: ['#C1272D', '#006233', '#F7EBD0', '#E0A33A'],
    about: 'The lion has two badges already; this one is for the mountains. The tizerzai, the fibula, is the big triangular brooch that Berber women of Morocco pin at the shoulder to hold up their dress: a long pin through an open ring, and below it a silver triangle standing on its point, worked with enamel and with red glass or coral. Real ones come in pairs, joined by a chain. The club\'s is a single one for a cap, and it is gold instead of silver, to go with the red and the green.',
    svg: () => { const R = '#C1272D', RD = '#83141C', RLL = '#FFB9A8', G = '#006233', GD = '#003F22', GL = '#2E9A5F', GLL = '#8FD3A6', Y = '#E0A33A', YL = '#F8CF7C', YD = '#A8691B', C = '#F7EBD0', CD = '#D9C193', K = '#1C100C', W = '#FFFFFF';
      // half of the stepped triangle, and its mirror
      const H = [[250, 154], [452, 154], [476, 178], [452, 202], [452, 226], [414, 226], [414, 264], [378, 264], [378, 306], [342, 306], [342, 350], [308, 350], [308, 392], [276, 392], [276, 420], [250, 420]];
      const TRI = poly(H.concat(H.slice(1, -1).reverse().map(([x, y]) => [500 - x, y]))) + ' Z';
      const IN = 'M96,186 H404 L250,386 Z';
      const RG = `M${polar(250, 82, 74, 62).map(n1)} A74,74 0 1 0 ${polar(250, 82, 74, 118).map(n1)}`;
      const DROP = 'M250,424 C286,448 288,494 250,520 C212,494 214,448 250,424 Z', PIN = 'M239,150 L243,-30 L250,-74 L257,-30 L261,150 Z';
      const knob = (x, y, r = 17, c = R) => dot(x, y, r, Y, 8, K) + dot(x, y, r * .62, c, 3, YD) + dot(x - r * .2, y - r * .24, r * .18, W);
      const sil = (c, w) => p(TRI, c, w, c) + ln(RG, c, 30 + w) + p(DROP, c, w, c) + p(PIN, c, w, c) + [116, 178, 322, 384].map(x => dot(x, 140, 17, c, w, c)).join('') + both(dot(324, 86, 20, c, w, c));
      const star = (r, c, w = 0, s = 'none') => [0, 45].map(a => `<rect x="${-r}" y="${-r}" width="${2 * r}" height="${2 * r}" transform="rotate(${a})" fill="${c}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round"/>`).join('');
      // the enamel lies in cells, each with its gold wire
      const cell = (d, c, l) => p(d, c, 6, Y) + (l || '');
      return box(4, -92, 492, 632) + sil(K, 38) + sil(W, 24) + sil(K, 9)
        // ring and pin
        + ln(RG, K, 38) + ln(RG, Y, 24) + ln(RG, YL, 8) + range(17, i => ln(poly([polar(250, 82, 63, 128 + i * 17.8), polar(250, 82, 85, 132 + i * 17.8)]), YD, 4))
        + p(PIN, C, 8, K) + p('M250,-66 L256,-30 L260,146 H250 Z', CD)
        + p('M232,20 H268 V46 H232 Z', Y, 8, K) + ln('M238,30 H262', YL, 5)
        + [116, 178, 322, 384].map((x, i) => knob(x, 140, 16, i % 3 ? G : R)).join('') + both(knob(324, 88, 20, R))
        // the plate
        + p(TRI, Y, 10, K) + clip('ca95t', TRI, p('M250,140 H490 V440 H250 Z', YD, 0, 'none', ' opacity=".45"') + ln(TRI, YL, 24) + ln(TRI, YD, 8))
        + both([[433, 190], [396, 238], [360, 280], [325, 324], [291, 367]].map(([x, y]) => dot(x, y, 8, C, 4, K)).join(''))
        + p(IN, GD, 9, K) + clip('ca95i', IN, both(cell('M92,182 H176 L146,252 Z', G, ln('M112,194 H158', GLL, 5)) + cell('M176,182 H204 L176,236 L160,222 Z', C) + cell('M150,256 L186,232 L206,306 L198,324 Z', R, ln('M162,260 L180,248', RLL, 5)) + cell('M204,182 H250 V200 L212,214 L194,214 Z', GL)) + cell('M206,310 L250,290 L294,310 L250,392 Z', G, ln('M222,314 L250,302', GLL, 5)) + cell('M236,344 H264 L250,376 Z', C))
        + ln(IN, K, 16) + ln(IN, YL, 7)
        // the star, with its glass
        + at(250, 246, 0, 1, star(46, Y, 9, K) + star(45, Y) + star(34, R, 4, YD) + p('M-34,34 L34,-34 V34 Z', RD, 0, 'none', ' opacity=".6"') + dot(0, 0, 25, Y, 6, K) + dot(0, 0, 18, R, 4, RD) + el(-5, -6, 8, 5, RLL, 0, 'none', -35))
        + p(DROP, R, 9, K) + clip('ca95d', DROP, p('M250,420 C300,450 300,500 250,524 Z', RD) + ln('M236,452 C226,468 228,484 236,496', RLL, 7)) + ln(DROP, K, 9) + p('M228,410 H272 V432 H228 Z', Y, 8, K) + ln('M236,419 H264', YL, 5); } };
  return out;
};
