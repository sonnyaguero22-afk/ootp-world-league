// Five national crests for the 1992 World Baseball Classic (CLASSIC.md, data/classic-crests.json): reunified Germany, the United
// States, Canada, Nicaragua and Czechoslovakia after its revolution, each the crest of a baseball team built on its country's own
// emblem. `data-edge` marks the outline the renderer trims to.
module.exports = ({ star }) => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const ln = (d, c, w) => p(d, 'none', w, c);
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const polar = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)];
  const cubic = ([a, b, c, d], t) => { const u = 1 - t, f = i => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i], g = i => 3 * u * u * (b[i] - a[i]) + 6 * u * t * (c[i] - b[i]) + 3 * t * t * (d[i] - c[i]), l = Math.hypot(g(0), g(1)) || 1; return [f(0), f(1), g(0) / l, g(1) / l]; };
  const off = ([x, y, tx, ty], a, c) => `${n1(x + tx * a - ty * c)},${n1(y + ty * a + tx * c)}`;
  // A band along a cubic whose half width at t is w(t); `a` and `b` pick a part of it (-1 to 1) for its light and dark sides.
  const band = (c, w, a = -1, b = 1, m = 26) => { const L = [], R = []; for (let i = 0; i <= m; i++) { const t = 1 - Math.pow(1 - i / m, 2), q = cubic(c, t); L.push(off(q, 0, w(t) * a)); R.push(off(q, 0, w(t) * b)); } return 'M' + L.join(' L') + ' L' + R.reverse().join(' L') + ' Z'; };
  const both = g => `${g}<g transform="translate(500 0) scale(-1 1)">${g}</g>`;
  const text = (x, y, size, fam, t, w, c, sw, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" font-weight="bold" fill="${c}" stroke="${c}" stroke-width="${sw}" stroke-linejoin="round" text-anchor="middle" textLength="${w}" lengthAdjust="spacingAndGlyphs"${extra}>${t}</text>`;
  // Baseball stitches along a cubic: n little v's, `a` long and `c` wide.
  const stitches = (c, n, a, w, col, sw, t0 = .05, t1 = .95) => ln(range(n, i => { const q = cubic(c, t0 + (t1 - t0) * i / (n - 1)); return `M${off(q, -a, -w)} L${off(q, a, 0)} L${off(q, -a, w)} `; }), col, sw);

  // ---------- Germany: the eagle whose wings close ----------
  out['wbc_ger_1990.png'] = { colors: ['#111111', '#DD0000', '#FFCC00'],
    about: 'The black eagle of the federal arms, with red beak and claws on gold, was the emblem of the Weimar Republic too. President Theodor Heuss brought it back in 1950 for the Federal Republic, the state in the west, almost in the words of 1919. The communist state in the east had arms of its own, a hammer and a compass. When the two became one country on October 3, 1990, the eagle, like the black, red and gold flag, became the emblem of all of it. On the crest its two wings close into a ring until their tips meet, around a golden ball with red stitches, for a remark Willy Brandt made as the Berlin Wall opened: now what belongs together is growing together.',
    svg: () => { const K = '#0D0C0E', B = '#1C1B20', Bl = '#4B4C5A', Bm = '#2E2E38', R = '#DD0000', Rl = '#FF5A3C', Rd = '#8E0008', Y = '#FFCC00', Yl = '#FFE77A', Yd = '#E09A00', W = '#FFFFFF', cx = 250, cy = 216;
      const P = (r, a) => polar(cx, cy, r, a).map(n1).join(',');
      // one blunt heraldic feather of the left wing: root angle a, from r0 to r1, swept toward the top
      const fea = (a, r0, r1, h, sw) => `M${P(r0, a - h)} Q${P((r0 + r1) / 2, a - h + sw * .25)} ${P(r1 - 12, a - h + sw)} Q${P(r1 + 3, a - h * .4 + sw * 1.12)} ${P(r1, a + h * .55 + sw * 1.1)} Q${P((r0 + r1) / 2 + 6, a + h + sw * .45)} ${P(r0, a + h)} Z`;
      const rib = (a, r0, r1, sw) => `M${P(r0, a)} Q${P((r0 + r1) / 2, a + sw * .35)} ${P(r1 - 16, a + sw * .98)}`;
      const LONG = Array.from({ length: 10 }, (_, i) => [118 + i * 14.8, 150, 224 + 10 * Math.sin(i / 9 * Math.PI) + (i > 7 ? 6 : 0), 8.6, i > 8 ? 9 : 17]);
      const SHORT = Array.from({ length: 10 }, (_, i) => [116 + i * 15.6, 150, 186, 8.8, 12]);
      const HEAD = 'M206,142 C212,110 244,94 278,102 C294,104 306,110 316,120 L296,122 C314,134 326,150 332,170 L312,164 C326,184 334,206 336,230 L316,220 C326,248 338,272 356,298 L334,292 C356,322 378,350 398,388 H112 C128,350 142,322 166,296 L176,308 C178,282 186,262 198,242 L208,254 C204,230 206,212 212,194 Z';
      const BEAK = 'M216,132 C190,120 158,128 140,156 C130,174 126,194 128,216 C137,198 148,187 164,185 C188,185 210,184 224,166 Z', LOW = 'M168,189 C168,199 174,205 185,207 C199,209 211,202 218,190 L212,178 Z';
      const PL = 'M22,366 H478 L460,492 H40 Z', F = 'Bahnschrift, DejaVu Sans, Arial, sans-serif';
      const nm = (c, w, dy = 0) => `<text x="250" y="${468 + dy}" font-family="${F}" font-size="92" font-weight="700" style="font-stretch:75%" fill="${c}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" text-anchor="middle" textLength="392" lengthAdjust="spacingAndGlyphs">DEUTSCHLAND</text>`;
      const sil = (c, w) => both(LONG.map(f => p(fea(...f), c, w, c)).join('')) + p(PL, c, w, c) + dot(cx, cy, 170, c, w, c);
      const seamL = [[160, 70], [138, 140], [138, 230], [120, 350]], seamR = [[340, 70], [372, 140], [372, 250], [390, 350]];
      // one red foot gripping the top of the plate
      const FOOT = 'M-34,-26 C-22,-40 22,-40 34,-26 L46,8 C50,26 44,40 36,46 C28,38 26,22 20,10 L14,18 C16,34 10,48 0,56 C-10,48 -16,34 -14,18 L-20,10 C-26,22 -28,38 -36,46 C-44,40 -50,26 -46,8 Z';
      const foot = `<g transform="translate(92 352) scale(.86)">` + p(FOOT, R, 9, K) + ln('M-26,-20 C-14,-28 8,-28 16,-26', Rl, 6) + ln('M-36,4 L-38,20 M-4,14 L-4,30 M30,4 L36,20', Rl, 6) + ln('M-12,-6 V6 M12,-6 V6', K, 6) + '</g>';
      return box(0, -38, 500, 556) + sil(K, 42) + sil(Y, 28) + sil(K, 14)
        + dot(cx, cy, 158, Y, 8, K) + clip('ger90d', `M${cx - 158},${cy} a158,158 0 1 0 316,0 a158,158 0 1 0 -316,0 Z`, p('M80,40 H420 V390 H80 Z', Yd) + dot(cx - 12, cy - 14, 150, Y) + dot(cx - 26, cy - 34, 118, Yl) + dot(cx - 14, cy - 18, 112, Y))
        + ln('M160,70 C138,140 138,230 120,350 M340,70 C372,140 372,250 390,350', R, 5) + stitches(seamL, 12, 6, 12, R, 5.5) + stitches(seamR, 12, 6, 12, R, 5.5)
        + both(LONG.map(f => p(fea(...f), B, 8, Y) + p(fea(...f), B, 3, K) + ln(rib(f[0] - 2, f[1], f[2], f[4]), Bl, 6)).join('') + SHORT.map(f => p(fea(...f), Bm, 6, K) + ln(rib(f[0] - 2, f[1] + 12, f[2] + 4, f[4]), '#6C6E80', 5)).join(''))
        + p(HEAD, B, 18, Y) + p(HEAD, B, 9, K) + clip('ger90h', HEAD, p('M200,146 C210,106 250,92 292,104 C262,108 238,120 230,142 Z', Bl) + p('M290,130 C318,190 316,290 350,390 H410 L370,180 L340,130 Z', K)
          + ln('M246,196 L260,222 L264,204 M276,178 L290,204 L292,186 M232,240 L246,266 L250,248 M270,232 L286,260 L288,240 M212,284 L226,310 L230,292 M252,280 L268,308 L270,288 M294,276 L310,304 L312,286 M178,330 L190,354 L196,336 M222,328 L238,354 L242,334 M268,328 L284,354 L288,334 M314,326 L330,352 L334,334', Bl, 6))
        + p(LOW, Rd, 8, K) + p(BEAK, R, 9, K) + clip('ger90b', BEAK, p('M214,130 C186,114 150,126 134,168 C152,140 180,134 220,148 Z', Rl) + p('M120,212 C142,176 180,176 226,158 V240 H120 Z', Rd)) + ln('M176,146 L188,149', K, 6)
        + p('M218,158 C228,144 248,142 262,152 C252,168 232,172 218,158 Z', Y, 6, K) + dot(239, 155, 6, K) + p('M200,140 C224,116 260,120 288,146 C260,138 238,141 220,156 Z', K, 3, K)
        + p(PL, K, 9, K) + p('M31,374 H469 L466,394 H34 Z', R) + p('M31,374 H469 L468,381 H32 Z', Rl) + p('M40,475 H460 L458,486 H42 Z', Y)
        + nm(K, 12) + nm(Y, 1) + clip('ger90n', 'M20,360 H480 V438 H20 Z', nm(Yl, 1)) + both(foot); } };

  // ---------- United States: the bald eagle in the flag's stripes ----------
  out['wbc_usa_1992.png'] = { colors: ['#B22234', '#FFFFFF', '#23306B'],
    about: 'The bald eagle has been the emblem of the United States since Congress adopted the Great Seal on June 20, 1782. There it holds an olive branch in one claw and thirteen arrows in the other, for the first thirteen states. Here it grips a bat and flies in the flag: red and white feathers for the stripes, and a blue shoulder with three of the stars. The flag of 1992 has fifty, one for each state, unchanged since Hawaii\'s was added on July 4, 1960. The space-age shield before it had served since then.',
    svg: () => { const K = '#0B1030', N = '#23306B', Nl = '#4A63B8', Nd = '#131B45', R = '#C1203A', Rl = '#EE4B5C', Rd = '#7E0F26', W = '#FFFFFF', S = '#C9D3E8', G = '#F7B52C', Gl = '#FFDC7A', Gd = '#C97B12', T = '#D9A25C', Tl = '#F5CF92', Td = '#A46A2C';
      // near wing: feathers from the arm, longest at the tip
      const NEAR = [[[250, 84], [190, 24], [110, -30], [34, -52]], [[238, 104], [170, 46], [84, 6], [-4, -6]], [[232, 126], [160, 76], [70, 46], [-20, 44]], [[232, 148], [160, 108], [74, 88], [-14, 96]], [[238, 172], [170, 144], [90, 132], [12, 146]], [[250, 194], [190, 178], [120, 174], [52, 190]], [[268, 214], [220, 208], [160, 210], [104, 226]]];
      const FAR = [[[330, 120], [320, 50], [300, -20], [262, -70]], [[344, 116], [348, 50], [338, -16], [312, -72]], [[356, 118], [372, 60], [372, 4], [358, -52]], [[366, 124], [392, 78], [402, 32], [400, -16]]];
      const fw = w => t => w * Math.pow(Math.min(1, (1 - t) * 8), .5) * (.72 + .28 * t);
      const feather = (c, w, f, l, d, id) => p(band(c, fw(w)), f, 8, K) + p(band(c, fw(w), -.86, -.3), l) + p(band(c, fw(w), .4, .86), d);
      const ARM = 'M298,232 C262,222 232,200 226,170 C216,138 226,96 252,66 C262,54 280,50 290,62 C300,74 296,88 300,102 C308,126 336,136 350,160 C356,200 332,240 298,232 Z';
      const BODY = 'M352,96 C326,108 300,140 272,176 C232,214 180,242 122,262 L150,274 L128,292 C188,300 268,300 326,270 C372,246 400,206 404,168 Z';
      const TAIL = [[[190, 252], [140, 254], [84, 252], [30, 238]], [[190, 262], [138, 272], [80, 278], [22, 274]], [[196, 272], [150, 290], [96, 304], [44, 310]]];
      const HEAD = 'M344,96 C356,64 396,46 432,60 C452,68 462,84 464,100 L446,132 C430,144 418,152 416,166 L426,188 L404,184 L402,212 L380,196 L366,222 L352,198 L330,214 L328,188 L304,194 L314,166 L296,160 L322,138 L314,122 Z';
      const BEAK = 'M448,76 C480,66 512,82 516,116 C518,134 512,148 504,156 C500,138 486,130 462,132 L444,126 C438,108 438,90 448,76 Z', LOW = 'M444,122 L492,136 C490,150 474,158 456,154 C440,152 430,144 428,134 Z';
      const BAT = 'M-168,-9 C-138,-9 -108,-10 -70,-15 C-20,-23 40,-26 104,-25 C132,-25 132,25 104,25 C40,26 -20,23 -70,15 C-108,10 -138,9 -168,9 C-170,20 -184,20 -186,9 V-9 C-184,-20 -170,-20 -168,-9 Z';
      const bat = g => `<g transform="translate(372 304) rotate(-9)">${g}</g>`;
      // block letters, leaning
      const U = 'M0,0 H62 V84 L70,94 H88 L96,84 V0 H158 V104 L132,136 H26 L0,104 Z', SS = 'M28,0 H132 L158,28 V52 H98 V44 L92,38 H68 L62,44 V48 L68,54 H132 L158,80 V108 L132,136 H26 L0,108 V84 H60 V92 L66,98 H92 L98,92 V88 L92,82 H26 L0,56 V28 Z', A = 'M48,0 H114 L166,136 H102 L96,116 H66 L60,136 H-4 Z M81,44 L72,80 H90 Z';
      const word = (c, w, dx = 0, dy = 0) => `<g transform="translate(${26 + dx} ${342 + dy}) skewX(-9)">` + [U, SS, A].map((d, i) => `<path transform="translate(${[0, 168, 334][i]} 0)" d="${d}" fill="${c}" fill-rule="evenodd" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`).join('') + '</g>';
      const sil = (c, w) => [...NEAR.map(q => band(q, fw(17))), ...FAR.map(q => band(q, fw(17))), ...TAIL.map(q => band(q, fw(15))), ARM, BODY, HEAD, BEAK].map(d => p(d, c, w, c)).join('') + bat(p(BAT, c, w, c)) + word(c, w + 8) + word(c, w + 8, -4, 12);
      const leg = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})">` + p('M-22,-44 L-16,-8 H16 L24,-46 Z', N, 8, K) + ln('M-10,-34 L-6,-16 M6,-34 L6,-16', Nl, 5) + p('M-30,-10 C-20,-22 20,-22 30,-10 C40,4 38,24 28,34 C20,28 20,14 14,8 C16,22 12,34 2,40 C-8,34 -10,20 -8,8 C-14,14 -14,28 -22,34 C-36,24 -40,4 -30,-10 Z', G, 8, K) + ln('M-22,-6 C-12,-12 8,-12 18,-8', Gl, 5) + '</g>';
      return box(-54, -108, 610, 644) + sil(K, 46) + sil(W, 32) + sil(K, 16)
        + FAR.map((c, i) => i % 2 ? feather(c, 17, S, W, '#9FAFD0') : feather(c, 17, Rd, R, '#5C0A1C')).join('')
        + TAIL.map(c => feather(c, 15, W, W, S)).join('')
        + p(BODY, N, 9, K) + clip('usa92b', BODY, p('M352,96 C320,130 270,190 200,236 C270,220 330,180 380,120 Z', Nl) + p('M120,300 C220,290 320,280 404,176 V320 H120 Z', Nd) + ln('M250,240 q10,14 24,4 M284,216 q10,14 24,4 M232,264 q10,12 24,2 M268,254 q10,14 24,4 M302,234 q10,14 24,4 M330,214 q10,14 24,4 M196,272 q10,12 24,2 M306,264 q10,10 22,0 M338,244 q10,12 22,2', Nl, 5))
        + NEAR.map((c, i) => i % 2 ? feather(c, 17, W, W, S) : feather(c, 17, R, Rl, Rd)).join('')
        + p(ARM, N, 9, K) + clip('usa92a', ARM, p('M226,170 C216,138 226,96 252,66 C262,54 280,50 290,62 C262,80 244,120 250,170 Z', Nl) + p('M300,240 C330,220 340,190 330,140 L380,160 L340,250 Z', Nd))
        + [[272, 92, 17], [266, 138, 20], [292, 186, 24]].map(([x, y, r]) => star(x, y, r, W)).join('')
        + bat(p(BAT, T, 9, K) + clip('usa92t', BAT, p('M-190,-20 C-60,-24 40,-30 130,-26 V-8 C40,-12 -60,-6 -190,-4 Z', Tl) + p('M-190,8 C-60,8 40,14 130,12 V30 H-190 Z', Td)) + ln('M-154,-8 L-148,8 M-140,-8 L-134,8 M-126,-9 L-120,9', K, 4))
        + leg(300, 298, 4) + leg(376, 286, -14)
        + p(HEAD, W, 9, K) + clip('usa92h', HEAD, p('M446,134 C420,140 400,150 392,176 L404,230 H290 L300,150 C340,160 380,150 400,124 Z', S) + ln('M352,132 L336,158 M376,142 L362,172 M398,142 L386,168 M344,108 L330,128', '#8C9BC0', 5))
        + p(LOW, Gd, 8, K) + p(BEAK, G, 9, K) + clip('usa92k', BEAK, p('M448,74 C480,62 514,80 518,118 C504,92 480,88 442,98 Z', Gl) + p('M440,122 C470,118 500,120 512,150 L520,170 H440 Z', Gd)) + ln('M470,96 L480,98', K, 6)
        + p('M404,94 C416,82 434,84 442,98 C432,108 414,108 404,94 Z', G, 6, K) + dot(426, 96, 6, K) + p('M388,84 C408,68 436,72 454,92 C434,84 414,84 398,98 Z', K, 3, K)
        + word(K, 26, -4, 12) + word(N, 10, -4, 11) + word(K, 12) + word(W, 0) + `<g transform="translate(26 342) skewX(-9)">` + [U, SS, A].map((d, i) => `<g transform="translate(${[0, 168, 334][i]} 0)"><clipPath id="usa92w${i}"><path d="${d}" clip-rule="evenodd"/></clipPath><g clip-path="url(#usa92w${i})">` + p('M-20,-10 H190 V150 H-20 Z', R) + p('M-20,-10 H190 V50 L-20,74 Z', Rl) + p('M-20,104 H190 V150 H-20 Z', Rd) + `<path d="${d}" fill="none" stroke="${W}" stroke-width="13" stroke-linejoin="miter"/></g></g>`).join('') + '</g>'; } };

  // ---------- Canada: the leaf sewn from a ballglove's leather ----------
  out['wbc_can_1992.png'] = { colors: ['#D5202E', '#FFFFFF'],
    about: 'The maple leaf of the flag first raised on Parliament Hill in Ottawa on February 15, 1965. Jacques Saint-Cyr drew that one with eleven points, after a leaf with thirteen proved to blur at a distance. This is a fuller, more natural leaf, and it still has eleven. It is sewn like a ballglove: red leather with a laced edge, and baseball stitches for its veins. The leaf was a Canadian sign long before the flag. The Société Saint-Jean-Baptiste took it as its emblem in 1834. The name is spelled the same in both of the country\'s languages.',
    svg: () => { const K = '#1E0709', R = '#D5202E', Rl = '#F4585A', Rm = '#B81525', Rd = '#8A0C1B', W = '#FFFFFF', C = '#FFEDE2', S = '#E3CFCB';
      const HALF = [[250, -8], [[262, 16], [272, 34], [288, 52]], [[300, 46], [312, 42], [328, 38]], [[320, 66], [316, 92], [314, 122]], [[328, 108], [344, 96], [360, 88]], [[362, 100], [366, 110], [374, 120]], [[404, 112], [434, 104], [470, 98]], [[456, 118], [446, 138], [440, 158]], [[452, 166], [466, 172], [484, 176]], [[454, 204], [416, 232], [384, 252]], [[388, 266], [396, 282], [408, 298]], [[364, 296], [312, 296], [268, 302]]];
      const fwd = HALF.slice(1).map(q => 'C' + q.map(a => a.join(',')).join(' ')).join(' ');
      const pts = HALF.slice(1), back = []; for (let i = pts.length - 1; i >= 0; i--) { const e = i ? pts[i - 1][2] : HALF[0]; back.push('C' + [pts[i][1], pts[i][0], e].map(a => (500 - a[0]) + ',' + a[1]).join(' ')); }
      const LEAF = 'M250,-8 ' + fwd + ' L232,302 ' + back.join(' ') + ' Z', STEM = 'M240,280 H260 C258,350 262,420 274,476 L248,484 C240,430 240,350 240,280 Z';
      const F = 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif', nm = (c, w, dy = 0) => text(250, 420 + dy, 104, F, 'CANADA', 470, c, w);
      const sil = (c, w) => p(LEAF, c, w, c) + p(STEM, c, w, c) + nm(c, w + 14) + nm(c, w + 14, 10);
      // the veins, each a seam: along them the leather is folded, one side in the light
      const V = [[[250, 296], [250, 210], [250, 110], [250, 26]], [[250, 268], [300, 220], [370, 164], [436, 118]], [[250, 268], [200, 220], [130, 164], [64, 118]], [[254, 286], [300, 262], [350, 262], [388, 282]], [[246, 286], [200, 262], [150, 262], [112, 282]]];
      const fold = 'M250,300 V-10 L340,20 L314,130 L250,268 Z', side = 'M250,268 C300,220 370,164 480,90 L500,190 L384,254 L250,286 Z', low = 'M250,300 C300,262 350,262 420,300 L268,320 Z';
      const lside = 'M250,268 C200,220 130,164 20,90 L190,110 L250,220 Z', llow = 'M250,286 C200,262 150,262 80,300 L0,180 L116,250 Z';
      return box(-8, -34, 516, 548) + sil(K, 46) + sil(W, 32) + sil(K, 16)
        + p(STEM, Rm, 9, K) + ln('M247,300 C247,360 248,420 254,470', Rl, 5)
        + p(LEAF, R, 9, K) + clip('can92l', LEAF, p(fold, Rm) + p(side, Rm) + p(low, Rd) + p(lside, Rl) + p(llow, Rl)
          + ln('M280,96 l10,-7 M276,128 l14,-9 M282,160 l10,-6 M338,146 l12,-2 M360,176 l12,-3 M330,206 l12,-2 M392,150 l12,-3 M402,190 l10,-3 M210,100 l-10,-6 M216,134 l-13,-8 M212,166 l-10,-5 M150,206 l-13,1 M170,232 l-13,1 M128,190 l-10,0 M100,176 l-10,1', Rd, 4)
          + ln(LEAF, K, 34) + ln(LEAF, Rl, 25) + '<path d="' + LEAF + '" fill="none" stroke="' + C + '" stroke-width="25" stroke-dasharray="5 13"/>')
        + p(LEAF, 'none', 9, K)
        + V.map((c, i) => ln('M' + c[0] + ' C' + c.slice(1).join(' '), K, 11) + ln('M' + c[0] + ' C' + c.slice(1).join(' '), Rd, 4) + stitches(c, i ? 8 : 11, 6, 11, K, 12, i > 2 ? .26 : .17, .93) + stitches(c, i ? 8 : 11, 6, 11, W, 6, i > 2 ? .26 : .17, .93)).join('')
        + nm(K, 24, 10) + nm(Rd, 8, 10) + nm(K, 14) + nm(W, 1) + clip('can92n', 'M-10,384 H510 V440 H-10 Z', nm(S, 1)); } };

  // ---------- Nicaragua: the guardabarranco ----------
  out['wbc_nca_1992.png'] = { colors: ['#0067C6', '#FFFFFF'],
    about: 'The guardabarranco, the turquoise-browed motmot, is the national bird of Nicaragua, and its name means ravine guard: it nests in tunnels dug into earth banks. Its two longest tail feathers are bare toward the end and finish in a blue and black paddle, much like a pair of bats, and it swings them from side to side like a pendulum. The crest of 1932 showed the bird too. This time it stands in front of the triangle of the national arms, in the flag\'s blue and white, with its five volcanoes, one of them hidden behind it, for the five countries of the old Central American federation. Three crests before it, those of 1904, 1908 and 1960, were built on that triangle.',
    svg: () => { const K = '#07152E', W = '#FFFFFF', S = '#CFE2F5', B = '#0067C6', Bl = '#3F9BEF', Bd = '#003C86', T = '#35D3DC', Tl = '#A5F4F0', Td = '#0F8FA8', G = '#3FA35B', Gl = '#7FD07A', Gd = '#1F6B45', O = '#E08A3C', Ol = '#F7B76A', Od = '#B0581E', Y = '#FFC933';
      const TRI = 'M250,-34 L494,392 H6 Z';
      const BODY = 'M226,78 C268,76 296,104 302,142 C334,172 352,222 344,280 C338,322 310,352 274,358 C232,352 198,316 188,264 C184,230 188,200 184,176 C168,160 162,136 172,114 C182,90 202,80 226,78 Z';
      const BILL = 'M182,108 C140,106 88,122 44,172 C96,160 146,160 190,160 Z', WING = 'M262,178 C306,178 344,214 354,266 C360,306 350,338 334,362 C304,340 270,304 258,258 C250,228 250,200 262,178 Z';
      const T1 = [[312, 330], [420, 396], [464, 290], [462, 72]], T2 = [[322, 340], [452, 424], [540, 330], [548, 150]];
      const tw = k => t => k * (t < .5 ? 17 - 24 * t : t < .74 ? 5 : 5 + 17 * Math.pow(Math.sin(Math.PI * Math.min(1, (t - .74) / .52)), .8) * Math.min(1, Math.sqrt((1 - t) * 14)));
      const tail = c => p(band(c, tw(1), -1, 1, 60), B, 17, K) + p(band(c, tw(1), -1, 1, 60), B, 3, B) + p(band(c, t => t > .5 ? 0 : tw(1)(t), -.8, -.1, 60), Bl) + p(band(c, t => t < .76 ? 0 : tw(1)(t), -.8, -.1, 60), Bl) + p(band(c, t => t < .9 ? 0 : tw(1)(t), -1, 1, 60), K) + p(band(c, t => t < .93 ? 0 : tw(1)(t), -.7, -.25, 60), '#4A6390');
      const F = 'Britannic Bold, DejaVu Sans, Arial, sans-serif', nm = (c, w, dy = 0) => text(252, 474 + dy, 118, F, 'NICARAGUA', 520, c, w);
      const cone = (x, top, w) => p('M' + (x - w) + ',400 C' + (x - w * .5) + ',360 ' + (x - 22) + ',' + (top + 40) + ' ' + (x - 13) + ',' + top + ' L' + (x - 4) + ',' + (top + 6) + ' L' + (x + 5) + ',' + (top - 2) + ' L' + (x + 13) + ',' + (top + 2) + ' C' + (x + 22) + ',' + (top + 40) + ' ' + (x + w * .5) + ',360 ' + (x + w) + ',400 Z', G, 7, K) + p('M' + (x + 3) + ',' + (top + 8) + ' L' + (x + 11) + ',' + (top + 6) + ' C' + (x + 20) + ',' + (top + 44) + ' ' + (x + w * .5) + ',364 ' + (x + w - 5) + ',398 H' + (x + 14) + ' L' + (x - 4) + ',' + (top + 60) + ' L' + (x + 8) + ',' + (top + 40) + ' Z', Gd) + ln('M' + (x - 15) + ',' + (top + 26) + ' C' + (x - 24) + ',' + (top + 56) + ' ' + (x - w * .4) + ',' + (top + 80) + ' ' + (x - w * .55) + ',' + (top + 96), Gl, 5);
      const sil = (c, w) => p(TRI, c, w + 26, c) + p(BILL, c, w, c) + p(BODY, c, w, c) + [T1, T2].map(q => p(band(q, tw(1), -1, 1, 60), c, w + 8, c)).join('') + nm(c, w + 14);
      return box(-22, -68, 604, 580) + sil(K, 46) + sil(W, 32) + sil(K, 16)
        + p(TRI, B, 26, B) + ln('M250,-28 L16,382', Bl, 6)
        + clip('nca92t', 'M250,2 L466,378 H34 Z', p('M0,0 H500 V400 H0 Z', S) + range(13, i => { const a = 180 + i * 14.4, [x, y] = polar(250, 300, 420, a), [u, v] = polar(250, 300, 420, a + 7.2); return p('M250,300 L' + n1(x) + ',' + n1(y) + ' L' + n1(u) + ',' + n1(v) + ' Z', W); }) + cone(152, 262, 74) + cone(348, 262, 74) + cone(92, 306, 56) + cone(408, 306, 56) + cone(250, 236, 80))
        + ln('M250,2 L466,378 M250,2 L34,378', K, 7)
        + tail(T2) + tail(T1)
        + p(BODY, O, 10, K) + clip('nca92b', BODY, p('M150,190 C180,280 220,340 290,356 L270,380 H160 Z', Ol) + p('M250,180 C290,240 300,320 276,370 H360 V160 Z', Od) + p('M180,60 H330 V240 L262,200 C240,184 210,176 184,182 L150,150 Z', G) + p('M196,176 C214,168 250,176 276,204 L262,250 C246,222 226,206 192,210 Z', Gl) + p('M170,110 C180,80 230,66 270,86 L300,130 L240,112 Z', Gl)
          + ln('M206,268 q8,12 20,8 M224,296 q8,12 20,8 M212,238 q8,12 20,8 M236,262 q8,12 18,8 M246,320 q8,10 18,6 M224,232 q8,8 16,6', Od, 5))
        + p('M188,164 C200,172 210,186 213,206 C216,228 212,248 206,258 C198,246 190,224 188,200 Z', K, 12, T) + p('M188,164 C200,172 210,186 213,206 C216,228 212,248 206,258 C198,246 190,224 188,200 Z', K)
        + p(BILL, '#26324A', 9, K) + clip('nca92k', BILL, p('M40,180 C90,118 140,108 190,114 V126 C140,120 96,134 40,180 Z', '#7C8DAE')) + ln('M60,164 C104,144 146,140 184,142', K, 6) + ln(range(6, i => 'M' + (92 + i * 14) + ',' + (152 - i * 2) + ' v-8 '), K, 4)
        + p('M178,124 C200,108 238,108 270,130 L300,154 L262,154 C234,166 202,166 182,156 Z', K, 5, K) + p('M182,112 C204,84 254,84 292,130 C262,110 214,102 188,122 Z', T, 7, K) + ln('M202,104 C222,94 246,98 262,108', Tl, 5) + ln('M206,160 C230,164 250,160 268,152', T, 5)
        + dot(222, 134, 14, '#B5381F', 5, '#E9E2D0') + dot(222, 134, 7.5, K) + dot(218, 129, 4, W)
        + p(WING, B, 9, K) + clip('nca92w', WING, p('M250,170 C300,170 340,206 352,260 C310,222 280,214 252,232 Z', G) + p('M256,176 C296,176 330,200 344,232 C316,206 284,196 256,204 Z', Gl) + p('M250,232 C280,214 314,222 356,266 L352,292 C318,250 286,238 254,254 Z', T) + p('M320,250 C346,290 344,330 330,364 H370 V230 Z', Bd)
          + ln('M262,262 C290,282 316,316 330,356 M286,250 C312,272 332,304 340,334 M310,246 C330,262 344,282 352,304', K, 6) + ln('M272,254 C298,274 322,306 334,340 M298,248 C320,266 338,292 346,316', Bl, 5) + ln('M250,232 C280,214 314,222 356,266', K, 5))
        + p('M236,346 C228,356 224,372 230,386 M248,344 C246,360 248,374 252,388 M262,346 C268,358 272,372 270,386', 'none')
        + nm(K, 26, 6) + nm(Bd, 10, 7) + nm(K, 14) + nm(W, 1) + clip('nca92n', 'M-20,434 H520 V500 H-20 Z', nm('#BFD9F2', 1))
        // the feet on the letters
        + [226, 276].map(x => '<g transform="translate(' + x + ' 378)">' + ln('M0,-26 V-6 M0,-6 L-15,14 M0,-6 L0,18 M0,-6 L15,14', K, 20) + ln('M0,-26 V-6 M0,-6 L-15,14 M0,-6 L0,18 M0,-6 L15,14', '#8C93A8', 8) + '</g>').join(''); } };

  // ---------- Czechoslovakia: the lion with the double cross ----------
  out['wbc_cze_1990.png'] = { colors: ['#D7141A', '#FFFFFF', '#11457E'],
    about: 'The Velvet Revolution of November 1989 ended forty-one years of Communist rule, and on December 29 the parliament elected Václav Havel, a playwright the old government had jailed, as president. The red star came off the arms and the lion got his crown back. On April 20, 1990 the country became the Czech and Slovak Federative Republic, and it got new arms. Those of 1920 had shown the lion with a small Slovak shield on his chest; these gave each side an even share, two quarters for the Bohemian lion with his two tails, two for the Slovak double cross on three blue hills. The crest makes one picture of them. The lion rises behind the hills with the cross in his paws, and the hills are sewn like baseballs. The letters are cut in facets, like the Cubist buildings Prague put up before the First World War. The name on it is Czech: Slovak politicians had asked for a hyphen in the country\'s name that winter, and the quarrel became known as the Hyphen War.',
    svg: () => { const K = '#0C1226', W = '#FFFFFF', S = '#CBD4E4', Sd = '#93A2BE', R = '#D7141A', Rl = '#F0484A', Rd = '#980A14', B = '#11457E', Bl = '#3E7FC4', Bd = '#0A2A55', G = '#F5B82E', Gl = '#FFE08A', Gd = '#C47D12';
      const SH = 'M22,24 L130,-8 L250,14 L370,-8 L478,24 L462,120 L476,226 L440,400 H60 L24,226 L38,120 Z';
      const PL = 'M-14,384 L34,372 H466 L514,384 L502,424 L514,470 L250,500 L-14,470 L-2,424 Z';
      const HILLS = 'M20,392 C24,338 66,316 104,316 C132,316 152,326 164,342 C178,304 210,284 250,284 C290,284 322,304 336,342 C348,326 368,316 396,316 C434,316 476,338 480,392 Z';
      const tuft = (a, r0, r1, hw, bend) => { const c = [306, 146], P = (r, d) => polar(...c, r, d).map(n1).join(','); return 'M' + P(r0, a - hw) + ' L' + P(r0 + (r1 - r0) * .55, a - hw * .8 + bend * .4) + ' L' + P(r1, a + bend) + ' L' + P(r0 + (r1 - r0) * .4, a + hw * .9 + bend * .3) + ' L' + P(r0, a + hw) + ' Z'; };
      const ring = (n, a0, a1, r0, r1, hw, b) => Array.from({ length: n }, (_, i) => tuft(a0 + (a1 - a0) * i / (n - 1), r0, r1 + 10 * Math.sin(i / (n - 1) * Math.PI), hw, b));
      const M1 = ring(7, -66, 128, 84, 152, 18, 20), M2 = ring(6, -58, 128, 56, 118, 21, 20), M3 = ring(5, -46, 124, 34, 82, 25, 20);
      const FACE = 'M326,88 C306,66 270,66 248,88 L206,102 C190,104 180,110 178,122 L176,146 C190,158 212,160 228,162 L246,182 L232,200 C218,196 206,198 198,206 L204,232 L212,264 L230,246 L240,276 L258,250 C268,251 276,248 282,243 L300,268 L306,234 L332,246 L328,208 L358,212 L342,178 L370,166 L346,142 L362,112 Z';
      const MOUTH = 'M186,148 C198,156 214,158 230,158 C250,157 264,168 268,182 C270,198 260,214 244,219 C226,221 208,213 200,203 C210,197 222,197 233,199 C236,190 238,184 240,180 C226,166 206,160 186,148 Z';
      const CROWN = 'M252,82 L236,28 L264,48 L282,8 L304,46 L334,20 L334,92 C310,72 280,68 252,82 Z';
      const BODY = 'M262,214 L232,262 L222,392 H392 C404,320 396,250 366,196 Z';
      const A1 = [[300, 312], [236, 326], [176, 296], [124, 238]], A2 = [[290, 340], [230, 352], [176, 340], [132, 306]];
      const TL = [[[350, 372], [448, 380], [486, 260], [474, 150]], [[350, 388], [470, 404], [526, 350], [492, 288]]];
      const tl = t => 11 - 2 * t;
      const TUFT = 'M0,16 C-20,4 -26,-18 -18,-38 L-10,-28 C-12,-48 -4,-66 10,-80 C10,-66 16,-58 24,-48 L26,-60 C38,-36 32,-4 12,14 Z';
      const TU = [[474, 156, -4], [493, 292, 14]];
      const CROSS = 'M-9,-114 L-13,-134 H13 L9,-114 V-92 L34,-94 L38,-97 V-65 L34,-68 L9,-70 V-38 L54,-40 L60,-44 V-8 L54,-12 L9,-14 V166 H-9 V-14 L-54,-12 L-60,-8 V-44 L-54,-40 L-9,-38 V-70 L-34,-68 L-38,-65 V-97 L-34,-94 L-9,-92 Z';
      const cr = g => '<g transform="translate(98 158) rotate(-6)">' + g + '</g>';
      const paw = (x, y) => '<g transform="translate(' + x + ' ' + y + ') rotate(-6)">' + p('M34,-22 C18,-32 -8,-32 -20,-22 C-30,-14 -28,-6 -22,-2 C-30,4 -28,12 -20,14 C-24,24 -14,30 -4,28 C12,32 26,28 36,18 Z', W, 8, K) + p('M34,2 C20,8 0,10 -18,12 C-20,24 -10,28 -2,26 C12,30 26,26 34,17 Z', S) + ln('M-20,-2 H4 M-18,14 H4', K, 5) + p('M-20,-20 L-36,-16 L-24,-8 Z M-22,0 L-38,5 L-24,10 Z M-16,18 L-30,26 L-10,28 Z', G, 5, K) + '</g>';
      const GL = { C: ['M30,0 H10 L0,12 V48 L10,60 H30 L24,46 H16 L13,42 V18 L16,14 H24 Z', 30], E: ['M0,0 H30 L24,14 H13 V23 H24 L20,36 H13 V46 H24 L30,60 H0 Z', 29], S: ['M30,0 H8 L0,9 V28 L7,37 H18 V46 H6 L0,60 H22 L30,51 V31 L23,23 H12 V14 H24 Z', 30], K: ['M0,0 H13 V21 L20,0 H34 L23,29 L34,60 H20 L13,38 V60 H0 Z', 33], O: ['M9,0 H23 L32,12 V48 L23,60 H9 L0,48 V12 Z M15,14 L13,18 V42 L15,46 H17 L19,42 V18 L17,14 Z', 32], L: ['M0,0 H13 V46 H22 L28,60 H0 Z', 27], V: ['M0,0 H13 L17,36 L21,0 H34 L24,60 H10 Z', 33], N: ['M0,0 H12 L21,28 V0 H33 V60 H21 L12,32 V60 H0 Z', 33] };
      const LG = '<g transform="translate(30 39.2) scale(.9)">';
      const HAC = 'M4,-19 L15,-12 L26,-19 V-11 L15,-3 L4,-11 Z';
      let x0 = 0; const SET = [...'CESKOSLOVENSKO'].map(l => { const o = [l, x0]; x0 += GL[l][1] + 5.2; return o; });
      const word = (c, w, dy = 0) => '<g transform="translate(' + n1(250 - (x0 - 5) / 2 * .97) + ' ' + (414 + dy) + ') scale(.97 1)">' + SET.map(([l, x]) => '<path transform="translate(' + n1(x) + ' 0)" d="' + GL[l][0] + '" fill="' + c + '" fill-rule="evenodd" stroke="' + c + '" stroke-width="' + w + '" stroke-linejoin="round"/>').join('') + p(HAC, c, w, c) + '</g>';
      const sil = (c, w) => [SH, PL, ...TL.map(q => band(q, tl))].map(d => p(d, c, w, c)).join('') + LG + [CROWN, ...M1].map(d => p(d, c, w / .9, c)).join('') + '</g>' + cr(p(CROSS, c, w, c)) + TU.map(([x, y, a]) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ')">' + p(TUFT, c, w, c) + '</g>').join('');
      const hill = (cx, top, h) => { const c = [[cx - h, top + 78], [cx - h * .42, top + 44], [cx - h * .36, top + 26], [cx - h * .3, top + 4]], d = c.map(([x, y]) => [2 * cx - x, y]); return [c, d].map(q => ln('M' + q[0] + ' C' + q.slice(1).join(' '), W, 3.5) + stitches(q, 5, 4, 8, W, 4.5, .2, .92)).join(''); };
      return box(-40, -38, 584, 566) + sil(K, 46) + sil(W, 32) + sil(K, 16)
        + p(SH, R, 10, K) + clip('cze90s', SH, p('M22,24 L130,-8 L170,190 L38,120 Z M130,-8 L250,14 L250,240 L170,190 Z', Rl) + p('M478,24 L370,-8 L330,190 L462,120 Z M476,226 L462,120 L330,190 L440,400 Z M24,226 L38,120 L170,190 L60,400 Z', Rd) + p('M24,226 L38,120 L170,190 Z', R))
        + TL.map(q => p(band(q, tl), W, 17, K) + p(band(q, tl), W) + p(band(q, tl, .1, .95), S)).join('')
        + TU.map(([x, y, a]) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ')">' + p(TUFT, W, 9, K) + p('M2,12 C10,-10 14,-30 12,-58 C16,-52 20,-46 25,-42 C32,-24 26,0 10,12 Z', S) + ln('M-6,-2 C-8,-14 -6,-26 0,-38', Sd, 5) + '</g>').join('')
        + LG + M1.map(d => p(d, S, 8, K)).join('')
        + p(BODY, W, 9, K) + clip('cze90b', BODY, p('M330,190 L300,300 L330,400 H420 V190 Z', S))
        + M2.map(d => p(d, W, 8, K)).join('') + M3.map(d => p(d, S, 7, K)).join('')
        + p('M300,104 C296,84 308,68 326,66 C344,74 350,94 344,112 Z', W, 8, K) + p('M312,102 C310,90 316,80 326,78 C334,84 336,96 332,106 Z', Rd)
        + p(FACE, W, 9, K) + clip('cze90f', FACE, p('M280,60 L306,116 L282,150 L300,190 L276,280 H380 V60 Z', S) + p('M200,240 L250,230 L290,200 L300,280 H200 Z', S) + p('M196,118 L236,130 L230,160 L186,146 Z', S))
        + p(MOUTH, '#5A0610', 7, K) + p('M264,206 C246,194 228,188 210,192 C196,194 184,188 176,178 C178,200 196,212 220,210 C236,210 250,216 262,214 Z', G, 6, K) + p('M192,152 L208,157 L198,172 Z M222,159 L232,159 L226,168 Z', W, 4, K)
        + p('M206,102 C190,102 178,108 176,124 C188,130 202,122 212,108 Z', K, 4, K) + dot(214, 142, 3, K) + dot(226, 146, 3, K) + dot(216, 151, 2.6, K)
        + p('M236,122 C246,110 264,110 276,122 C266,134 248,134 236,122 Z', G, 6, K) + dot(255, 121, 5.5, K) + p('M220,110 C240,90 268,92 290,118 C270,108 246,108 230,120 Z', K, 3, K)
        + p(CROWN, G, 9, K) + clip('cze90c', CROWN, p('M236,28 L264,48 L262,80 L250,86 Z M282,8 L292,40 L286,74 H266 L264,48 Z', Gl) + p('M334,20 L340,96 L312,78 L304,46 Z', Gd)) + ln('M250,74 C278,58 310,62 336,80', K, 5) + [[236, 26], [282, 6], [335, 18]].map(([x, y]) => dot(x, y, 9, Gl, 6, K)).join('') + dot(286, 52, 5, R, 3, K) + '</g>'
        + cr(p(CROSS, W, 11, K) + p('M2,-134 H13 L9,-114 V-92 L34,-94 L38,-97 V-65 L34,-68 L9,-70 V-38 L54,-40 L60,-44 V-8 L54,-12 L9,-14 V166 H2 Z', S) + p('M-38,-74 L-34,-76 H34 L38,-73 V-65 L34,-68 L9,-70 V-68 H-9 V-70 L-34,-68 L-38,-65 Z', Sd) + p('M-60,-18 L-54,-21 H54 L60,-18 V-8 L54,-12 L9,-14 H-9 L-54,-12 L-60,-8 Z', Sd))
        + [A2, A1].map(c => p(band(c, t => 27 - 11 * t), W, 17, K) + p(band(c, t => 27 - 11 * t), W) + p(band(c, t => 27 - 11 * t, -.95, -.15), S)).join('') + ln('M222,300 L210,316 M196,288 L184,302', Sd, 6)
        + paw(110, 228) + paw(118, 298)
        + p(HILLS, B, 10, K) + clip('cze90h', HILLS, p('M20,392 C24,338 66,316 104,316 C112,316 120,317 126,318 C84,330 56,356 52,392 Z M164,342 C178,304 210,284 250,284 L268,285 C226,296 196,326 190,392 H150 Z M336,342 C348,326 368,316 396,316 L412,317 C384,326 362,350 358,392 H330 Z', Bl) + p('M300,292 C330,330 326,370 310,400 H350 L340,330 Z M440,320 C462,350 462,380 456,400 H490 V340 Z M140,322 C160,340 166,370 160,400 H176 V346 Z', Bd)) + hill(250, 284, 60) + hill(104, 316, 52) + hill(396, 316, 52) + ln('M164,342 C156,356 152,374 152,392 M336,342 C344,356 348,374 348,392', K, 9)
        + p(PL, B, 10, K) + clip('cze90p', PL, p('M-14,384 L34,372 H466 L514,384 L502,400 L250,392 L-2,400 Z', Bl) + p('M514,470 L250,500 L-14,470 L-4,456 L250,484 L504,456 Z', Bd))
        + word(K, 14, 3) + word(W, 0) + '<g transform="translate(' + n1(250 - (x0 - 5) / 2 * .97) + ' 414) scale(.97 1)">' + SET.map(([l, x], i) => '<clipPath id="cze90w' + i + '"><path transform="translate(' + n1(x) + ' 0)" d="' + GL[l][0] + '" clip-rule="evenodd"/></clipPath><g clip-path="url(#cze90w' + i + ')">' + p('M' + n1(x) + ',60 L' + n1(x + 36) + ',22 V62 Z', S) + '</g>').join('') + '</g>'; } };
  return out;
};
