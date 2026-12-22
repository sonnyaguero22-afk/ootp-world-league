// Four more national crests for the 1984 World Baseball Classic, whose field changed after the 1983 season (Hong Kong, Colombia,
// Nigeria and New Zealand), and Egypt's from 1985 (CLASSIC.md, data/classic-crests.json), each the crest of a baseball team built on its country's
// own emblem. `data-edge` marks the outline the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const ln = (d, c, w) => p(d, 'none', w, c);
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const el = (x, y, rx, ry, fill, w = 0, stroke = 'none') => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const at = (x, y, a, s, inner) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${s})">${inner}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const polar = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)];
  const word = (x, y, size, fill, fam, t, w, sc = 'none', sw = 0) => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" font-weight="bold" fill="${fill}" stroke="${sc}" stroke-width="${sw}" paint-order="stroke" stroke-linejoin="round" text-anchor="middle"${w ? ` textLength="${w}" lengthAdjust="spacingAndGlyphs"` : ''}>${t}</text>`;
  const both = s => s + `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  // A cubic curve: the point at t and its direction; `off` steps along and across it.
  const cubic = ([a, b, c, d], t) => { const u = 1 - t, f = i => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i], g = i => 3 * u * u * (b[i] - a[i]) + 6 * u * t * (c[i] - b[i]) + 3 * t * t * (d[i] - c[i]), l = Math.hypot(g(0), g(1)); return [f(0), f(1), g(0) / l, g(1) / l]; };
  const off = ([x, y, tx, ty], a, c) => `${n1(x + tx * a - ty * c)},${n1(y + ty * a + tx * c)}`;
  const seam = (c, n, col, w, len, back = 7) => ln(`M${c[0]} C${c[1]} ${c[2]} ${c[3]}`, col, w * .7) + ln(range(n, i => { const q = cubic(c, (i + .5) / n); return `M${off(q, -back, len)} L${off(q, back * .5, 0)} L${off(q, -back, -len)} `; }), col, w);

  // ---------- Hong Kong: the lion and the pearl ----------
  out['wbc_hkg_1976.png'] = { colors: ['#C8202F', '#F2B632', '#12275C'],
    about: 'The arms Britain granted its colony of Hong Kong on January 21, 1959, and put on its flag that July, are topped by a lion holding a pearl, for the Pearl of the Orient. Here he has it in his teeth, and it is a baseball. He is half British and half Chinese: he wears the gold naval crown of ships\' sterns and sails from the shield, and his mane is set in the tight curls of the stone guardian lions that sit at Chinese doors, some of them with a pearl rolling loose in their jaws. The red wall with battlements is on the shield too, for the defense of the city against Japan in December 1941. The Chinese name is 香港, usually read as fragrant harbor.',
    svg: () => { const R = '#C8202F', Rd = '#850E1C', Rl = '#EE5A55', Y = '#F2B632', Yl = '#FFE08A', Yx = '#FFF3CC', Yd = '#C67A12', Yk = '#8A4A0A', B = '#12275C', W = '#FFFFFF', S = '#D9DEEA', K = '#0A1230', cx = 250, cy = 214;
      const WALL = 'M8,392 H52 V368 H96 V392 H140 V368 H184 V392 H316 V368 H360 V392 H404 V368 H448 V392 H492 L480,512 H20 Z';
      const FACE = 'M250,112 C300,108 342,130 350,170 C362,190 366,214 358,240 C370,290 352,352 310,372 Q250,392 190,372 C148,352 130,290 142,240 C134,214 138,190 150,170 C158,130 200,108 250,112 Z';
      const MOUTH = 'M168,262 C190,250 222,258 250,250 C278,258 310,250 332,262 C344,306 330,346 298,360 Q250,374 202,360 C170,346 156,306 168,262 Z';
      const CR = 'M168,94 L152,34 L196,40 L204,58 L214,58 Q226,32 216,-2 L244,-6 V-22 H256 V-6 L284,-2 Q274,32 286,58 L296,58 L304,40 L348,34 L332,94 Q250,116 168,94 Z';
      const outer = Array.from({ length: 13 }, (_, i) => polar(cx, cy, 138, 126 + i * 24));
      const curl = ([x, y], r) => { const f = x < cx ? 1 : -1, sp = range(26, j => (j ? 'L' : 'M') + polar(0, 0, r * .78 - j * r * .028, 60 + j * 26).map(n1) + ' ');
        return `<g transform="translate(${n1(x)} ${n1(y)}) scale(${f} 1)">` + dot(0, 0, r, Y, 8, K) + p(`M${-r + 4},0 A${r - 4},${r - 4} 0 0 1 ${r - 4},0 A${n1(r * 1.2)},${n1(r * 1.2)} 0 0 0 ${-r + 4},0 Z`, Yl) + p(`M${-r + 4},0 A${r - 4},${r - 4} 0 0 0 ${r - 4},0 A${n1(r * 1.3)},${n1(r * 1.3)} 0 0 1 ${-r + 4},0 Z`, Yd) + ln(sp, Yk, 6.5) + '</g>'; };
      const sil = (c, w) => outer.map(([x, y]) => dot(x, y, 40, c, w, c)).join('') + p(CR, c, w, c) + p(WALL, c, w, c) + p(FACE, c, w, c);
      const F = 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif', br = 57, by = 308;
      const s1 = [[212, 254], [236, 282], [236, 334], [212, 364]], s2 = [[288, 364], [264, 334], [264, 282], [288, 254]];
      return box(-14, -42, 528, 577) + sil(K, 46) + sil(W, 32) + sil(K, 16)
        + outer.map(q => curl(q, 40)).join('') + range(9, i => curl(polar(cx, cy - 12, 98, 162 + i * 27), 27))
        // the face
        + both(p('M160,150 C132,128 112,140 116,164 C120,184 142,190 158,182 Z', Y, 8, K) + p('M150,158 C136,146 126,152 128,164 C132,174 144,176 152,172 Z', Rd))
        + p(FACE, Y, 10, K) + clip('hk76f', FACE, p('M250,100 C214,120 216,190 226,240 H274 C284,190 286,120 250,100 Z', Yl) + both(p('M130,240 C150,300 160,350 210,380 H120 Z', Yd) + p('M140,180 C160,216 190,226 214,222 L214,200 L150,160 Z', Yd)))
        // mouth and the pearl
        + p(MOUTH, Rd, 9, K) + clip('hk76m', MOUTH, p('M160,250 H340 V280 Q250,262 160,284 Z', K) + p('M170,372 C176,330 210,316 250,316 C290,316 324,330 330,372 Z', Rl))
        + dot(cx, by, br, W, 8, K) + `<clipPath id="hk76b"><circle cx="${cx}" cy="${by}" r="${br - 4}"/></clipPath><g clip-path="url(#hk76b)">` + p('M190,308 A60,60 0 0 0 310,308 A74,66 0 0 1 190,308 Z', S) + seam(s1, 7, R, 5.5, 9, 7) + seam(s2, 7, R, 5.5, 9, 7) + '</g>'
        + both(p('M176,258 L188,300 L206,260 Z', W, 6, K) + p('M184,352 L194,322 L210,360 Z', W, 6, K))
        // muzzle, nose, eyes, brows
        + p('M250,236 C228,226 192,232 170,250 C176,268 204,268 224,264 C236,262 244,258 250,250 C256,258 264,262 276,264 C296,268 324,268 330,250 C308,232 272,226 250,236 Z', Yl, 8, K) + both(range(3, i => dot(192 + i * 13, 252 - i * 3, 2.6, Yk)))
        + p('M206,222 C204,204 226,198 234,192 H266 C274,198 296,204 294,222 C288,238 264,236 250,244 C236,236 212,238 206,222 Z', R, 8, K) + p('M218,212 C228,202 240,200 262,200 C250,208 232,210 218,212 Z', Rl) + both(el(226, 226, 7, 5, K))
        + both(el(196, 186, 25, 20, W, 8, K) + dot(202, 188, 11, B) + dot(202, 188, 5.5, K) + dot(198, 183, 3.5, W)
          + p('M236,176 C226,156 198,150 176,160 C160,168 150,160 156,146 C166,126 214,128 236,150 Z', R, 8, K) + ln('M172,146 C190,138 212,142 226,154', Rl, 5))
        // the naval crown
        + p(CR, Y, 9, K) + p('M216,2 Q250,-10 284,2 Q272,32 288,64 Q250,54 212,64 Q228,32 216,2 Z', W, 7, K) + p('M262,-3 Q274,-1 284,2 Q272,32 288,64 Q274,58 262,58 Q266,30 262,-3 Z', S) + ln('M228,24 Q250,17 272,24 M227,42 Q250,35 274,42', R, 5) + ln('M250,-20 V-6', K, 6) + dot(250, -18, 6, R, 4.5, K)
        + both(p('M158,42 L192,46 L202,70 L170,82 Z', R, 6, K) + ln('M166,56 L192,59', Yl, 5) + dot(176, 68, 3.5, Yl) + dot(187, 68, 3.5, Yl)) + p('M168,74 Q250,98 332,74 L328,98 Q250,122 172,98 Z', Y, 8, K) + p('M174,80 Q250,103 326,80 L325,86 Q250,109 175,86 Z', Yx) + both(el(206, 97, 7, 5, R, 3.5, K)) + el(250, 102, 8, 6, B, 3.5, K)
        // the wall
        + p(WALL, R, 10, K) + clip('hk76w', WALL, p('M0,360 H500 V378 H440 V402 H60 V378 H0 Z', Rl) + p('M0,488 H500 V520 H0 Z', Rd)) + p(WALL, 'none', 7, K)
        + [[K, 15], [W, 0]].map(([c, w]) => word(172, 474, 60, c, F, 'HONG KONG', 286, c, w)).join('') + word(404, 480, 73, Yl, 'Microsoft JhengHei, WenQuanYi Zen Hei, sans-serif', '香港', 138, K, 14); } };

  // ---------- Colombia: the gold condor ----------
  out['wbc_col_1976.png'] = { colors: ['#F4C20D', '#003087', '#CE1126'],
    about: 'The condor spreads its wings over the arms of Colombia. Here it is made the way the Tairona of the Sierra Nevada de Santa Marta made birds between about 900 and 1600: a gold pendant with spread wings, spirals beside the head and small gold beads. Pieces like it are in the Museo del Oro in Bogotá, and no single one was copied. The yellow, blue and red run from top to bottom in the order of the flag, and the white ruff around the condor\'s neck is a strip of a baseball with its red seam.',
    svg: () => { const Y = '#F4C20D', Yl = '#FFE27A', Yx = '#FFF6CF', Yd = '#C98A06', Yk = '#8A5600', B = '#003087', Bl = '#3767C4', R = '#CE1126', Rd = '#860818', Rl = '#F2555A', W = '#FFFFFF', S = '#DDD8CC', K = '#160D02', E = '#0E9A5B', El = '#7CE8B2';
      const TAIL = 'M206,240 H294 C300,292 336,326 398,338 L476,350 C494,404 480,448 452,482 Q250,522 48,482 C20,448 6,404 24,350 L102,338 C164,326 200,292 206,240 Z';
      const PAN = 'M46,370 C160,354 340,354 454,370 C464,402 456,428 440,448 Q250,482 60,448 C44,428 36,402 46,370 Z';
      const HEAD = 'M206,120 C204,78 222,54 250,54 C278,54 296,78 294,120 C294,146 282,162 250,166 C218,162 206,146 206,120 Z';
      const COMB = 'M236,70 C222,44 226,14 250,-8 C274,14 278,44 264,70 Z';
      const RUFF = 'M178,166 C196,140 304,140 322,166 C334,196 306,224 250,226 C194,224 166,196 178,166 Z';
      const sp = range(34, j => (j ? 'L' : 'M') + polar(176, 66, 34 * (1 - j * .026), -10 + j * 19).map(n1) + ' ');
      // left wing: a gold arm, and feathers with blue enamel splayed from it like a condor's fingers, [x, y, angle, length]
      const FE = [[118, 84, 236, 92], [112, 90, 215, 112], [112, 98, 196, 116], [120, 108, 180, 118], [134, 122, 166, 118], [150, 140, 155, 118], [168, 160, 146, 118], [188, 184, 139, 112]];
      const fd = L => `M-14,-13 L${L - 20},-20 C${L - 4},-20 ${L + 3},-10 ${L + 3},0 C${L + 3},10 ${L - 4},20 ${L - 20},20 L-14,13 Z`;
      const ARM = 'M236,214 C214,168 184,120 138,72 C122,56 98,60 94,80 C92,96 104,106 116,116 C150,146 184,186 204,236 Z', arm = [[214, 206], [192, 158], [162, 118], [118, 84]];
      const sil = (c, w) => both(FE.map(([x, y, a, L]) => at(x, y, a, 1, p(fd(L), c, w, c))).join('') + p(ARM, c, w, c) + dot(176, 66, 34, c, w, c)) + [TAIL, COMB, HEAD].map(d => p(d, c, w, c)).join('');
      const bead = ([x, y]) => dot(x, y, 6.5, Y, 4.5, K) + dot(x - 2, y - 2.3, 2.5, Yx);
      const F = 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif', ru = [[182, 176], [204, 216], [296, 216], [318, 176]];
      return '<path id="co76w" d="M62,440 Q250,472 438,440" fill="none"/>' + box(-24, -30, 548, 550) + sil(K, 46) + sil(W, 32) + sil(K, 16)
        // wings
        + both(FE.slice().reverse().map(([x, y, a, L], i) => at(x, y, a, 1, p(fd(L), Y, 7, K) + p(`M-6,9 L${L - 20},16 C${L - 6},16 ${L - 1},8 ${L - 1},0 L${L - 8},0 L${L - 20},9 L-6,5 Z`, Yl) + p(`M10,-4 L${L - 24},-7.5 C${L - 16},-7.5 ${L - 12},-4 ${L - 12},0 C${L - 12},4 ${L - 16},7.5 ${L - 24},7.5 L10,4 Z`, i % 2 ? Bl : B, 4, K) + p(`M16,1 L${L - 24},4.5 C${L - 20},5 ${L - 17},3 ${L - 15},1 Z`, i % 2 ? '#86A9EE' : Bl))).join('')
          + p(ARM, Y, 10, K) + clip('co76g', ARM, p('M204,236 C184,186 150,146 116,116 L94,90 L88,110 L190,250 Z', Yd)) + ln(`M${arm[0]} C${arm[1]} ${arm[2]} ${arm[3]}`, K, 22) + ln(`M${arm[0]} C${arm[1]} ${arm[2]} ${arm[3]}`, R, 13) + `<g transform="translate(-2 -3)">${ln(`M${arm[0]} C${arm[1]} ${arm[2]} ${arm[3]}`, Rl, 3.5)}</g>`
          // the spiral
          + ln(sp, K, 22) + dot(176, 66, 9, K) + ln(sp, Y, 11) + `<g transform="translate(-1.5 -2)">${ln(sp, Yx, 3)}</g>`)
        // tail
        + p(TAIL, Y, 10, K) + clip('co76t', TAIL, p('M206,240 H232 C228,310 190,346 110,354 L30,364 L24,350 L102,338 C164,326 200,292 206,240 Z', Yl) + p('M40,470 Q250,512 460,470 L456,500 H44 Z', Yd) + ln('M232,250 C230,300 214,326 188,344 M250,250 V346 M268,250 C270,300 286,326 312,344', Yk, 6)) + p(TAIL, 'none', 7, K)
        + p(PAN, B, 8, K) + clip('co76p', PAN, p('M30,360 C160,344 340,344 470,360 V384 C340,368 160,368 30,384 Z', Bl) + p('M30,440 Q250,474 470,440 V490 H30 Z', R) + p('M30,452 Q250,486 470,452 V490 H30 Z', Rd)) + ln('M56,443 Q250,476 444,443', K, 5)
        + range(17, i => bead(cubic([[66, 466], [180, 498], [320, 498], [434, 466]], i / 16)))
        + [[K, 16], [Y, 0]].map(([c, w]) => `<text font-family="${F}" font-weight="bold" font-size="66" fill="${c}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" text-anchor="middle" transform="translate(0 -12)"><textPath href="#co76w" startOffset="50%" textLength="368" lengthAdjust="spacingAndGlyphs">COLOMBIA</textPath></text>`).join('')
        // ruff
        + p(RUFF, W, 10, K) + clip('co76r', RUFF, p('M170,196 C200,232 300,232 330,196 V240 H170 Z', S)) + seam(ru, 13, R, 6, 10, 7) + p(RUFF, 'none', 7, K)
        // head: comb, eyes, hooked beak
        + p(COMB, R, 9, K) + p('M240,60 C230,40 234,20 249,6 C244,26 246,44 250,62 Z', Rl) + p(HEAD, Y, 10, K) + clip('co76h', HEAD, p('M200,50 H232 C216,80 216,130 236,168 H200 Z', Yl) + p('M300,50 H276 C288,90 286,130 262,168 H300 Z', Yd))
        + both(dot(219, 104, 18, Y, 7, K) + dot(219, 104, 9, E, 4, K) + dot(216, 101, 3, El)) + p('M250,76 C268,84 274,104 272,124 C272,150 262,170 250,190 C238,170 228,150 228,124 C226,104 232,84 250,76 Z', Yl, 8, K) + p('M252,82 C268,96 270,120 266,140 C262,158 256,170 251,180 C256,150 258,116 252,82 Z', Yd) + both(el(241, 112, 3.5, 6, K)); } };

  // ---------- Nigeria: two horses, two rivers ----------
  out['wbc_nga_1960.png'] = { colors: ['#008751', '#FFFFFF', '#17191B'],
    about: 'Nigeria became independent of Britain on October 1, 1960, under a flag of green, white and green designed by a student, Taiwo Akinkunmi. Its arms, granted that May, have a black shield for the good soil, a wavy white Y where the rivers Niger and Benue meet, and two white horses for dignity. On this crest the rivers are baseball leather, with red stitches running down the middle to where they join, as they do at Lokoja. The horses turn outward to face whoever comes, in bridles of green and red. The red eagle that stands on top of the real arms is left out.',
    svg: () => { const G = '#008751', Gd = '#00502F', Gl = '#3CBF85', W = '#FFFFFF', S = '#D3DEE0', Sd = '#9DB0B4', R = '#D3222E', Rd = '#8C0D1A', Y = '#F3BE2E', Yl = '#FFE48C', BK = '#17191B', B2 = '#3B4145', K = '#071410';
      const SH = 'M158,72 Q250,48 342,72 V244 C342,318 300,360 250,392 C200,360 158,318 158,244 Z';
      const HD = 'M170,62 C146,54 124,66 110,88 C94,116 62,150 32,180 C14,196 12,220 26,232 C40,246 62,242 78,230 C96,220 114,216 128,208 C120,240 74,288 66,352 V410 H232 V100 C214,78 192,68 170,62 Z';
      const EAR = 'M136,76 C128,48 132,24 146,4 C166,22 176,46 172,74 Z', EAR2 = 'M166,74 C168,50 176,34 190,20 C200,40 200,62 192,84 Z';
      const PL = 'M12,384 C90,404 170,372 250,384 C330,396 410,404 488,384 L496,476 C410,498 330,488 250,476 C170,464 90,498 4,476 Z';
      // a wavy river: left bank, right bank, middle
      const river = (a, b, w, o) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), tx = (b[0] - a[0]) / d, ty = (b[1] - a[1]) / d, q = [[], [], []]; for (let i = 0; i <= 24; i++) { const t = i / 24, s = Math.sin(t * d / 21 + o) * 6, x = a[0] + (b[0] - a[0]) * t - ty * s, y = a[1] + (b[1] - a[1]) * t + tx * s; q[0].push([x - ty * w, y + tx * w]); q[1].push([x + ty * w, y - tx * w]); q[2].push([x, y]); } return q; };
      const J = [250, 216], arms = [river([140, 60], J, 25, 0), river([360, 60], J, 25, Math.PI), river(J, [250, 410], 25, 0)];
      const poly = q => 'M' + q.map(v => v.map(n1)).join(' L'), band = a => poly([...a[0], ...[...a[1]].reverse()]) + ' Z';
      const st = a => { const c = a[2].slice(3, -2); return ln(poly(c), R, 4) + ln(range(c.length, i => { if (i % 2) return ''; const q = c[i], r = c[Math.min(i + 1, c.length - 1)], s = c[Math.max(i - 1, 0)], l = Math.hypot(r[0] - s[0], r[1] - s[1]), t = [q[0], q[1], (r[0] - s[0]) / l, (r[1] - s[1]) / l]; return `M${off(t, -8, 13)} L${off(t, 2, 0)} L${off(t, -8, -13)} `; }), R, 6); };
      const sil = (c, w) => both([HD, EAR, EAR2].map(d => p(d, c, w, c)).join('')) + SG(p(SH, c, w, c)) + p(PL, c, w, c);
      const SG = s => `<g transform="translate(250 404) scale(.83 .85) translate(-250 -392)">${s}</g>`;
      const strap = (d, c, w = 10) => ln(d, K, w + 9) + ln(d, c, w);
      const tas = (x, y, s) => at(x, y, 0, s, p('M-7,0 H7 L12,32 H-12 Z', R, 6, K) + ln('M-3,12 L-4,28 M4,12 L5,28', Rd, 3) + dot(0, 0, 8, Y, 5, K));
      const horse = t => p(EAR2, S, 9, K) + p(HD, W, 10, K) + clip('ng60h' + t, HD, p('M128,208 C120,240 74,288 66,352 V410 H120 C116,320 176,260 170,200 Z', S) + p('M26,232 C40,246 62,242 78,230 C96,220 114,216 134,206 L130,194 C104,200 80,208 60,220 C44,226 34,226 22,222 Z', S) + p('M170,200 C176,240 140,290 130,340 L160,340 C164,290 196,240 190,190 Z', Sd))
        + p(EAR, W, 9, K) + p('M146,22 C140,40 140,56 146,72 L158,70 C162,50 156,34 146,22 Z', '#E9A9A4')
        // cheek, mouth, nostril, eye
        + ln('M134,206 C160,204 172,186 170,160', K, 7) + ln('M24,214 C36,218 50,214 58,206', K, 6) + el(38, 194, 6, 9, K) + p('M104,122 C112,108 130,106 142,116 C134,130 116,132 104,122 Z', K) + dot(122, 116, 4, W) + ln('M100,108 C112,96 132,94 146,104', K, 6)
        // the bridle and the collar
        + strap('M62,146 C78,168 88,190 88,220', G) + strap('M84,180 C110,168 140,130 156,70', G) + strap('M112,88 C126,82 142,82 156,90', R)
        + dot(83, 180, 12, Y, 6, K) + dot(80, 177, 4, Yl) + dot(154, 88, 11, Y, 6, K)
        + strap('M72,316 C100,348 130,360 168,364', Y, 13) + ln('M74,314 C102,344 132,356 168,360', Yl, 4) + tas(92, 336, .9) + tas(124, 354, .9)
        // the forelock
        + p('M140,60 C150,46 176,46 188,60 C178,76 158,84 134,96 C130,80 132,70 140,60 Z', G, 7, K) + p('M144,62 C154,54 170,54 178,60 C164,66 150,72 140,80 Z', Gl);
      const F = 'Gill Sans Ultra Bold, Arial Black, DejaVu Sans, sans-serif', nm = (c, w) => `<text font-family="${F}" font-size="78" fill="${c}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" text-anchor="middle"><textPath href="#ng60w" startOffset="50%" textLength="420" lengthAdjust="spacingAndGlyphs">NIGERIA</textPath></text>`;
      return '<path id="ng60w" d="M22,460 C90,478 170,446 250,458 C330,470 410,478 478,460" fill="none"/>' + box(-18, -20, 536, 534) + sil(K, 46) + sil(W, 32) + sil(K, 16)
        + horse('l') + `<g transform="translate(500 0) scale(-1 1)">${horse('r')}</g>`
        // the shield
        + SG(p(SH, Y, 26, K) + p(SH, Y, 11, Y) + clip('ng60s', SH, p(SH, BK) + p('M150,60 H176 V250 C176,320 220,360 250,392 H150 Z', B2) + p('M196,56 H304 L292,80 Q250,68 208,80 Z', B2) + arms.map(a => p(band(a), K, 20, K)).join('') + arms.map(a => p(band(a), W)).join('') + dot(J[0], J[1], 26, W)
          + arms.map((a, i) => { const e = a[i ? 1 : 0]; return p(poly([...e, ...a[2].map((v, k) => [(v[0] + e[k][0] * 2) / 3, (v[1] + e[k][1] * 2) / 3]).reverse()]) + ' Z', S); }).join('') + arms.map(st).join('')) + p(SH, 'none', 6, K))
        // the ribbon
        + p(PL, G, 10, K) + clip('ng60p', PL, p('M0,376 C90,396 170,364 250,376 C330,388 410,396 500,376 V392 C410,412 330,404 250,392 C170,380 90,412 0,392 Z', Gl) + p('M0,470 C90,492 170,458 250,470 C330,482 410,492 500,470 V510 H0 Z', Gd)) + nm(K, 17) + nm(W, 0); } };

  // ---------- New Zealand: the koru ----------
  out['wbc_nzl_1984.png'] = { colors: ['#0D0E10', '#C9D0D6'],
    about: 'New Zealand has played in black since the Natives, a mostly Māori rugby team that toured Britain in 1888 with a silver fern as its badge. The fern on this crest has not opened yet. A new frond comes up as a tight coil, which Māori call a koru, the loop that runs through their carving and stands for new life and growth. The stalk is white leather with a red baseball seam, and the bud it winds around is the ball. The leaflets are silver, as the undersides of the real fronds are. Under the name is Aotearoa, the Māori name of the country.',
    svg: () => { const K = '#0D0E10', W = '#FFFFFF', S = '#C9D0D6', Sd = '#8B959E', Sk = '#5B646D', R = '#D21F2E', cx = 250, cy = 182;
      // the coil winds out from the bud, then the stalk runs down to the name
      const N = 150, T0 = -1.15 * Math.PI, T1 = 2.14 * Math.PI, rr = t => 54 + 26 * (t - T0) / 2.05, pt = t => [cx + rr(t) * Math.cos(t), cy + rr(t) * Math.sin(t)];
      const P = Array.from({ length: N + 1 }, (_, i) => { const u = i / N, t = T0 + (T1 - T0) * u, [x, y] = pt(t), [a, b] = pt(t + .01), l = Math.hypot(a - x, b - y); return { x, y, tx: (a - x) / l, ty: (b - y) / l, u, w: 9 + 13 * u }; });
      for (let i = 1, q = P[N]; i <= 14; i++) P.push({ ...q, x: q.x + q.tx * 8 * i, y: q.y + q.ty * 8 * i });
      const side = s => P.map(q => [q.x - q.ty * q.w * s, q.y + q.tx * q.w * s].map(n1).join(',')), STEM = 'M' + side(1).join(' L') + ' L' + side(-1).reverse().join(' L') + ' Z';
      // leaflets on the outside of the coil, leaning toward the tip
      const LF = 'M-12,4 C-24,-16 -22,-52 -2,-84 C16,-58 22,-22 14,4 Z';
      const leaves = g => { let s = '', i = 4; while (i < N + 6) { const q = P[i], a = Math.atan2(q.ty, q.tx) * 180 / Math.PI; s += g(q.x + q.ty * q.w * .7, q.y - q.tx * q.w * .7, a - 34, .22 + .74 * q.u); i += Math.round(4 + 1.2 * (1 - q.u)); } return s; };
      const F = 'Arial Black, DejaVu Sans, sans-serif', nm = (dy, c, w) => `<text x="0" y="0" transform="translate(250 ${438 + dy}) skewX(-10)" font-family="${F}" font-size="78" fill="${c}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" text-anchor="middle" textLength="486" lengthAdjust="spacingAndGlyphs">NEW ZEALAND</text>`;
      const SUB = 'M112,446 H398 L384,496 H98 Z';
      const sil = (c, w) => leaves((x, y, a, k) => at(x, y, a, k, p(LF, c, w / k, c))) + dot(cx, cy, 150, c, w, c) + p(STEM, c, w, c) + nm(0, c, w + 22) + p(SUB, c, w, c);
      const seamS = ln('M' + P.slice(6).map(q => `${n1(q.x)},${n1(q.y)}`).join(' L'), R, 3.5) + ln(range(38, i => { const q = P[8 + i * 4], t = [q.x, q.y, q.tx, q.ty], k = q.w * .62; return `M${off(t, k * .7, k)} L${off(t, -k * .2, 0)} L${off(t, k * .7, -k)} `; }), R, 4.5);
      return box(-30, -72, 560, 600) + sil(K, 48) + sil(S, 32) + sil(K, 18)
        + leaves((x, y, a, k) => at(x, y, a, k, p(LF, S, 7 / k, K) + p('M-6,-2 C-17,-20 -15,-48 -2,-72 C-3,-46 -2,-22 0,-2 Z', W) + p('M8,-2 C15,-20 12,-46 0,-68 C3,-44 4,-22 3,-2 Z', Sd)))
        + p(STEM, W, 13, K) + p(STEM, W) + ln('M' + P.map(q => `${n1(q.x - q.ty * q.w * .7)},${n1(q.y + q.tx * q.w * .7)}`).join(' L'), S, 5) + seamS
        // the bud
        + dot(cx, cy, 45, W, 8, K) + `<clipPath id="nz84b"><circle cx="${cx}" cy="${cy}" r="41"/></clipPath><g clip-path="url(#nz84b)">` + p('M200,182 A50,50 0 0 0 300,182 A60,52 0 0 1 200,182 Z', S) + seam([[222, 138], [240, 166], [240, 198], [222, 226]], 6, R, 4.5, 7, 6) + seam([[278, 226], [260, 198], [260, 166], [278, 138]], 6, R, 4.5, 7, 6) + '</g>'
        // the name
        + nm(0, K, 34) + p(SUB, K, 12, K) + nm(8, Sk, 6) + nm(0, K, 12) + nm(0, S, 0) + clip('nz84n', 'M-20,370 H520 V409 H-20 Z', nm(0, W, 0)) + `<text x="243" y="485" font-family="${F}" font-size="30" fill="${S}" text-anchor="middle" textLength="236" lengthAdjust="spacing" font-weight="bold">AOTEAROA</text>`; } };

  // ---------- Egypt: the eagle of Saladin ----------
  out['wbc_egy_1985.png'] = { colors: ['#CE1126', '#E0B02E', '#17171A'],
    about: 'The eagle of Saladin came in with the revolution of 1952 and went out in 1972, when Egypt joined Libya and Syria in a federation whose emblem was a hawk. It returned to the arms and the flag on October 4, 1984, too late for that March\'s Classic, where Egypt still had the hawk, so this crest dates from 1985. Tradition ties it to the eagle carved on the west wall of the Cairo Citadel, which Saladin built, though that one has lost its head and some see a vulture. The shield on its breast is red, white and black, and the white is the leather of a baseball between its two seams. In its talons is the name مصر, Misr, which is Egypt in Arabic.',
    svg: () => { const R = '#CE1126', Rd = '#860818', Rl = '#F0525A', Y = '#E0B02E', Yl = '#FFE08A', Yx = '#FFF5D0', Yd = '#A8740F', Yk = '#6E4506', W = '#FFFFFF', K = '#120C04', K2 = '#3C3428';
      const PLATE = 'M52,384 H448 C452,400 464,408 482,410 C474,424 474,440 482,454 C464,456 452,466 448,486 H52 C48,466 36,456 18,454 C26,440 26,424 18,410 C36,408 48,400 52,384 Z';
      const HEAD = 'M206,150 C214,122 204,104 206,84 C210,48 246,30 276,44 C302,56 308,86 302,112 C298,132 300,144 306,160 L298,190 H200 Z';
      const BEAK = 'M218,72 C196,64 168,72 158,94 C152,108 154,122 160,132 C168,120 178,114 194,114 C206,116 216,112 222,104 Z';
      const BODY = 'M200,150 H300 C326,190 330,280 306,330 L290,372 H210 L194,330 C170,280 174,190 200,150 Z';
      const SH = 'M196,184 Q250,170 304,184 V262 C304,300 280,322 250,338 C220,322 196,300 196,262 Z';
      const blade = (L, w) => `M-14,${n1(-w * .7)} C${n1(L * .3)},${n1(-w * 1.05)} ${n1(L * .8)},${n1(-w)} ${L},${n1(w * .1)} C${n1(L * .8)},${n1(w * .95)} ${n1(L * .3)},${n1(w)} -14,${n1(w * .7)} Z`;
      const fe = ([x, y, a, L, w], c, hi, lo) => at(x, y, a, 1, p(blade(L, w), c, 7.5, K) + p(`M-8,${n1(w * .55)} C${n1(L * .3)},${n1(w * .82)} ${n1(L * .75)},${n1(w * .78)} ${n1(L * .92)},${n1(w * .15)} L-8,${n1(w * .1)} Z`, hi) + p(`M-8,${n1(-w * .5)} C${n1(L * .3)},${n1(-w * .85)} ${n1(L * .75)},${n1(-w * .8)} ${n1(L * .92)},0 L-8,${n1(-w * .2)} Z`, lo));
      // left wing: long feathers from the wrist round to the body, then two shorter rows
      const w1 = [[78, 96, 141, 88, 17], [72, 116, 127, 124, 18], [80, 136, 116, 150, 19], [98, 152, 107, 166, 19], [120, 164, 100, 176, 19], [144, 176, 95, 176, 19], [168, 188, 91, 168, 18]];
      const w2 = [[84, 90, 126, 82, 16], [98, 106, 114, 92, 16], [118, 120, 105, 98, 16], [140, 132, 98, 100, 16], [162, 144, 93, 100, 16], [184, 156, 90, 98, 16]];
      const w3 = [[96, 78, 116, 48, 15], [116, 90, 106, 52, 15], [138, 100, 99, 54, 15], [160, 110, 94, 56, 15], [182, 122, 90, 58, 15]];
      const TOP = 'M214,146 C186,96 150,66 104,42 C82,30 56,34 50,58 C46,80 58,100 80,102 C98,84 130,96 160,116 C184,132 200,146 210,164 Z';
      const wsil = (c, w) => w1.map(([x, y, a, L, q]) => at(x, y, a, 1, p(blade(L, q), c, w, c))).join('') + p(TOP, c, w, c);
      const sil = (c, w) => both(wsil(c, w)) + [HEAD, BEAK, BODY, PLATE].map(d => p(d, c, w, c)).join('');
      const talon = x => `<g transform="translate(${x} 0)">` + p('M-34,322 C-38,350 -28,372 -24,384 H24 C30,366 36,346 30,322 Z', Y, 8, K) + p('M-30,334 C-32,352 -26,368 -20,378 L-8,378 C-18,364 -20,348 -18,334 Z', Yl) + ln('M-12,344 Q-6,352 0,344 Q6,352 12,344 M-6,360 Q0,368 6,360 Q12,368 18,360', Yk, 4.5) + [-26, 0, 26].map(d => p(`M${n1(d * .55 - 9)},378 C${d - 13},384 ${d - 14},402 ${d - 8},412 C${d - 4},424 ${d + 2},430 ${d + 4},434 C${d + 12},422 ${d + 14},396 ${n1(d * .55 + 9)},378 Z`, Yl, 6.5, K) + p(`M${d - 8},412 C${d - 4},424 ${d + 2},430 ${d + 4},434 C${d + 9},426 ${d + 11},416 ${d + 11},408 Z`, K)).join('') + '</g>';
      const s1 = [[233, 178], [240, 230], [240, 280], [236, 334]], s2 = [[264, 334], [260, 280], [260, 230], [267, 178]];
      const FA = 'Tahoma, Arial, DejaVu Sans, sans-serif', F = 'Arial Black, DejaVu Sans, sans-serif';
      return box(-14, 4, 528, 510) + sil(K, 46) + sil(W, 32) + sil(K, 16)
        + both(w1.map(f => fe(f, Y, Yl, Yd)).join('') + w2.map(f => fe(f, R, Rl, Rd)).join('') + w3.map(f => fe(f, Y, Yl, Yd)).join('') + p(TOP, Y, 9, K) + p('M200,132 C176,96 144,74 102,52 C82,42 64,46 60,62 C80,54 110,66 140,84 C166,98 186,116 200,132 Z', Yx))
        + p(BODY, Y, 9, K) + p(HEAD, Y, 10, K) + clip('eg84h', HEAD, p('M200,84 C206,40 260,30 286,56 C250,52 226,66 220,100 C218,130 214,160 206,190 H196 Z', Yl) + p('M300,60 C312,100 286,140 300,190 H270 C262,140 292,110 288,60 Z', Yd))
        + [[206, 146, 118], [298, 150, 62], [224, 150, 104], [280, 152, 76], [240, 150, 96], [264, 150, 84]].map(([x, y, a]) => fe([x, y, a, 50, 13], Y, Yl, Yd)).join('') + p('M206,118 C212,136 236,146 254,146 C274,146 294,138 301,122 L303,140 C300,156 280,164 254,164 C228,164 206,154 204,140 Z', Y) + ln('M216,142 L226,152 L236,143 L246,154 L256,144 L266,154 L276,143 L288,150', Yk, 5)
        + p(BEAK, K2, 9, K) + p('M214,78 C194,72 174,78 166,94 C178,88 198,88 214,92 Z', '#9A8B70') + ln('M190,102 C202,104 214,100 222,94', K, 6)
        + p('M224,78 C234,70 250,72 256,84 C246,92 232,92 224,78 Z', W, 6, K) + dot(240, 82, 6, K) + p('M210,70 C226,56 248,60 268,76 L262,82 C246,70 228,70 214,78 Z', K)
        // the shield
        + p(SH, Y, 22, K) + p(SH, Y, 9, Y) + clip('eg84s', SH, p('M190,170 H228 V345 H190 Z', R) + p('M190,170 H208 V345 H190 Z', Rl) + p('M228,170 H272 V345 H228 Z', W) + p('M272,170 H310 V345 H272 Z', '#1B1B1D') + p('M290,170 H310 V345 H290 Z', '#4A4A4E') + ln('M226,170 V345 M274,170 V345', K, 5) + seam(s1, 9, R, 4.5, 6, 5) + seam(s2, 9, R, 4.5, 6, 5)) + p(SH, 'none', 6, K)
        // the name
        + p(PLATE, K, 10, K) + p(PLATE, '#17171A', 6, Y) + `<g transform="translate(250 435) scale(.945 .86) translate(-250 -435)">${p(PLATE, 'none', 3, Yd)}</g>` + talon(210) + talon(290)
        + `<text x="116" y="448" font-family="${FA}" font-size="62" font-weight="bold" fill="${Yl}" text-anchor="middle" direction="rtl">مصر</text>` + word(386, 450, 40, W, F, 'EGYPT', 112); } };
  return out;
};
