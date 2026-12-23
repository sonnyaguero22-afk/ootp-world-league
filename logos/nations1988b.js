// Four more national crests for the 1988 World Baseball Classic (CLASSIC.md, data/classic-crests.json): Switzerland, Singapore,
// Kenya and Ghana, each the crest of a baseball team built on its country's own emblem. `data-edge` marks the outline the renderer trims to.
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
  // A ribbon along a cubic, w0 wide at the start, w1 in the middle, pointed (or w2) at the end.
  const lock = (c, w0, w1, w2 = 0, m = 24) => { const L = [], R = []; for (let i = 0; i <= m; i++) { const t = i / m, q = cubic(c, t), w = (1 - t) * (1 - t) * w0 + 2 * t * (1 - t) * w1 * 1.5 + t * t * w2; L.push(off(q, 0, w)); R.push(off(q, 0, -w)); } return 'M' + L.join(' L') + ' L' + R.reverse().join(' L') + ' Z'; };
  const half = (c, w0, w1, a, b, m = 24) => { const L = [], R = []; for (let i = 0; i <= m; i++) { const t = i / m, q = cubic(c, t), w = (1 - t) * (1 - t) * w0 + 2 * t * (1 - t) * w1 * 1.5; L.push(off(q, 0, w * a)); R.push(off(q, 0, w * b)); } return 'M' + L.join(' L') + ' L' + R.reverse().join(' L') + ' Z'; };
  const both = g => `${g}<g transform="translate(500 0) scale(-1 1)">${g}</g>`;
  const text = (x, y, size, fam, t, w, c, sw, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" font-weight="bold" fill="${c}" stroke="${c}" stroke-width="${sw}" stroke-linejoin="round" text-anchor="middle" textLength="${w}" lengthAdjust="spacingAndGlyphs"${extra}>${t}</text>`;

  // ---------- Switzerland: the St. Bernard ----------
  out['wbc_sui_1988.png'] = { colors: ['#DA291C', '#FFFFFF'],
    about: 'The dogs of the hospice on the Great St. Bernard Pass became famous for finding travelers lost in the snow, and the best known of them, Barry, is credited with more than forty rescues. When the Swiss stud book opened in 1884, the first dog in it was a St. Bernard named Léon. This one has fetched a baseball. It carries no brandy barrel, since it is doubtful the dogs ever did. The collar says Helvetia, the Latin name Switzerland puts on its stamps and coins so as not to choose between German, French, Italian and Romansh, and the cross of the flag hangs from it.',
    svg: () => { const R = '#DA291C', Rl = '#F2604F', Rd = '#9C140F', W = '#FFFFFF', S = '#D9DFE8', Sd = '#A9B3C4', B = '#B2501F', Bl = '#DB7D38', Bd = '#7A2F12', D = '#4B2015', K = '#1C0D0B', G = '#F2B632';
      const EAR = 'M176,42 C146,18 104,26 84,58 C68,86 62,126 72,164 C78,188 98,196 114,184 C134,168 146,150 156,120 Z';
      const HEAD = 'M250,14 C196,14 158,34 142,72 C130,102 134,130 128,156 L112,182 L122,186 L104,216 L118,218 L102,250 L118,252 L110,282 C122,312 176,324 206,314 H294 C324,324 378,312 390,282 L382,252 L398,250 L382,218 L396,216 L378,186 L388,182 L372,156 C366,130 370,102 358,72 C342,34 304,14 250,14 Z';
      const BLAZE = 'M250,12 C238,12 224,20 220,30 C232,70 234,110 222,146 C196,160 168,190 160,226 C152,262 160,296 178,312 L250,330 L322,312 C340,296 348,262 340,226 C332,190 304,160 278,146 C266,110 268,70 278,34 C274,20 262,12 250,12 Z';
      const FLEW = 'M250,216 C240,240 222,246 204,238 C178,228 158,240 154,266 C150,296 162,322 184,328 C202,332 214,318 212,298 C212,274 230,262 250,262 Z';
      const COL = 'M46,292 Q250,384 454,292 L470,386 Q250,484 30,386 Z', RUFF = 'M132,236 L92,250 L98,268 L62,276 L72,296 L40,306 Q250,398 460,306 L428,296 L438,276 L402,268 L408,250 L368,236 Z';
      const TAG = 'M194,434 H306 V526 Q306,544 288,544 H212 Q194,544 194,526 Z', F = 'Arial Black, DejaVu Sans, Arial, sans-serif';
      const nm = (c, w, dy = 0) => `<text font-family="${F}" font-size="63" font-weight="900" fill="${c}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" text-anchor="middle"><textPath href="#sui88t" startOffset="50%" textLength="376" lengthAdjust="spacingAndGlyphs">HELVETIA</textPath></text>`;
      const sil = (c, w) => both(p(EAR, c, w, c)) + [HEAD, COL, RUFF, TAG].map(d => p(d, c, w, c)).join('');
      return `<defs><path id="sui88t" d="M36,363 Q250,460 464,363"/></defs>` + box(4, -10, 492, 578) + sil(K, 46) + sil(W, 32) + sil(K, 16)
        // tag
        + p('M232,428 H268 V446 H232 Z', G, 7, K) + p(TAG, R, 9, K) + clip('sui88g', TAG, p('M190,430 H310 V550 H190 Z', Rl) + p('M190,560 L320,430 V560 Z', R)) + p('M238,456 H262 V480 H286 V504 H262 V528 H238 V504 H214 V480 H238 Z', W)
        // ruff and collar
        + p(RUFF, W, 9, K) + clip('sui88r', RUFF, both(p('M130,230 L170,320 L250,350 V400 H150 L100,300 Z', S)))
        + p(COL, R, 9, K) + clip('sui88c', COL, p('M40,292 Q250,384 460,292 L464,312 Q250,404 36,312 Z', Rl) + p('M26,366 Q250,464 474,366 V400 L250,490 L26,400 Z', Rd)) + ln('M58,314 Q250,398 442,314 M46,378 Q250,470 454,378', '#FFC9BF', 3.4).replace('/>', ' stroke-dasharray="9 8"/>') + p(COL, 'none', 9, K)
        + nm(K, 15) + nm(W, 0)
        // ears
        + both(p(EAR, D, 9, K) + p('M168,46 C140,28 108,36 92,64 C80,90 76,118 80,146 C96,106 122,82 162,76 Z', Bd) + ln('M96,176 C108,160 116,146 122,128', Bd, 6))
        // head
        + p(HEAD, B, 10, K) + clip('sui88h', HEAD, both(p('M222,20 C180,24 156,48 146,82 C160,70 180,70 200,82 C214,74 222,60 222,34 Z', Bl) + p('M96,150 C146,170 160,206 148,236 C142,270 152,300 176,326 H90 Z', Bd) + ln('M136,190 L122,212 M144,214 L126,240 M142,244 L128,270 M146,270 L138,292', D, 5) + ln('M150,96 L142,120 M168,60 L156,78 M186,44 L176,56', '#F0A060', 5))
          + p(BLAZE, W, 7, K) + p('M250,22 C262,22 274,26 278,34 C268,70 266,110 278,146 C304,160 332,190 340,226 C348,262 340,296 322,312 C326,260 318,214 288,186 C262,162 252,120 258,70 Z', S))
        + ln('M242,60 C246,80 246,96 242,112 M258,60 C254,80 254,96 258,112', Sd, 4.5)
        // eyes
        + both(p('M146,150 C156,116 192,104 216,126 C226,138 224,158 212,168 C192,182 158,178 146,150 Z', D) + p('M162,146 C174,130 200,130 212,150 C200,166 174,166 162,146 Z', W, 5, K) + dot(190, 147, 13.5, '#8A4A1E', 4, K) + dot(190, 146, 7, K) + dot(186, 141, 3.6, W) + p('M168,154 C180,166 198,166 209,154 C202,172 178,174 168,154 Z', '#C4473B', 3, K) + ln('M155,138 C172,122 204,126 220,154', K, 8) + ln('M156,104 C172,92 200,98 220,122', '#F0A060', 8))
        // the ball
        + p('M196,300 C200,344 226,356 250,356 C274,356 300,344 304,300 Z', D, 9, K) + dot(250, 292, 49, W, 8, K) + `<clipPath id="sui88b"><circle cx="250" cy="292" r="45"/></clipPath><g clip-path="url(#sui88b)">` + p('M200,316 Q250,350 300,316 V350 H200 Z', S) + p('M196,250 H304 V268 Q250,250 196,272 Z', Sd) + '</g>'
        + both(ln('M222,256 C236,280 236,308 222,330', R, 3.6) + ln(range(6, i => { const y = 266 + i * 11, x = 232 - Math.pow((y - 293) / 28, 2) * 9, s = (293 - y) * .1; return `M${n1(x - 7)},${n1(y - s - 4)} L${n1(x)},${n1(y)} L${n1(x + 7)},${n1(y + s - 4)} `; }), R, 3.6))
        // lips, nose
        + both(p(FLEW, W, 8, K)) + clip('sui88f', FLEW, p('M150,290 C168,310 190,306 204,280 L216,330 H150 Z', S)) + `<g transform="translate(500 0) scale(-1 1)">` + clip('sui88e', FLEW, p('M150,262 C176,300 190,300 206,270 L216,330 H150 Z', S)) + '</g>'
        + both(dot(180, 270, 3.4, K) + dot(192, 282, 3.4, K) + dot(176, 288, 3.4, K)) + ln('M250,214 V262', K, 7)
        + p('M250,170 C228,170 208,176 206,190 C204,206 226,222 250,226 C274,222 296,206 294,190 C292,176 272,170 250,170 Z', K, 5, K) + p('M218,186 C228,178 252,176 272,180 C260,186 236,186 220,194 Z', '#6E6A78') + both(p('M222,198 C230,196 238,200 240,208 C232,208 224,206 222,198 Z', '#5A3530')); } };

  // ---------- Singapore: the lion in the crescent ----------
  out['wbc_sin_1988.png'] = { colors: ['#ED2939', '#FFFFFF'],
    about: 'Singapura is usually read as Lion City, and the crest uses the name in Malay, the national language, as it is in the anthem. The crest of 1959 was the flag\'s crescent and five stars. In 1988 the crescent, sewn with the red stitches of a baseball, curls around a lion in a mane of the flag\'s red, who roars toward the five stars. On the flag they stand for democracy, peace, progress, justice and equality, and the crescent for a young nation on the rise. A lion also holds up one side of the country\'s arms, across from a tiger.',
    svg: () => { const R = '#ED2939', Rl = '#FF6A6C', Rd = '#A80E24', W = '#FFFFFF', S = '#F3D3D2', G = '#F2AE2B', Gl = '#FFD86B', Gd = '#CC7F14', K = '#23060C', cx = 250, cy = 205, r = 212;
      const DISC = `M${cx - r},${cy} a${r},${r} 0 1 0 ${2 * r},0 a${r},${r} 0 1 0 ${-2 * r},0 Z`;
      const [ax, ay] = polar(cx, cy, r, -72), [bx, by] = polar(cx, cy, r, 72);
      const MOON = `M${n1(ax)},${n1(ay)} A${r},${r} 0 1 0 ${n1(bx)},${n1(by)} C250,398 150,340 142,205 C150,70 250,12 ${n1(ax)},${n1(ay)} Z`;
      // mane tufts around the back of the head: [angle, reach]
      const tuft = (a, r0, r1, hw, bend) => { const c = [262, 200], P = (r, d) => { const [x, y] = polar(...c, r, d); return n1(x) + ',' + n1(y); }; return `M${P(r0, a - hw)} Q${P((r0 + r1) / 2 + 8, a - hw * .9 + bend * .2)} ${P(r1, a + bend)} Q${P((r0 + r1) / 2, a + hw * .9 + bend * .4)} ${P(r0, a + hw)} Z`; };
      const ring = (n, a0, a1, r0, reach, hw, b) => Array.from({ length: n }, (_, i) => { const a = a0 + (a1 - a0) * i / (n - 1); return tuft(a, r0, reach(i / (n - 1)), hw, b * (i < n / 2 ? -1 : 1)); });
      const BACK = ring(11, -66, -290, 90, u => 132 + 30 * Math.sin(Math.PI * Math.pow(u, .8)), 15, 9), MID = ring(10, -72, -282, 74, u => 106 + 20 * Math.sin(Math.PI * u), 15, 9), FRONT = ring(8, -82, -268, 50, u => 82 + 8 * Math.sin(Math.PI * u), 17, 9);
      const FACE = 'M216,112 C236,80 268,78 292,100 C312,110 342,114 364,128 C378,138 382,156 372,168 C364,180 344,182 328,182 L300,214 L320,240 C334,238 346,238 354,246 C362,258 354,276 338,284 C318,294 296,294 280,286 C264,304 246,310 228,308 L238,288 L210,282 L226,264 L198,250 L220,236 L194,216 L218,204 L198,180 L222,172 L208,144 L228,138 L216,112 Z';
      const MOUTH = 'M366,172 C350,182 338,182 326,180 C300,180 278,190 268,206 C264,230 276,254 298,262 C316,266 340,258 352,246 C340,240 330,240 320,242 C330,222 344,196 366,172 Z', MO2 = 'M366,172 C350,182 338,182 326,180 C300,180 278,190 268,206 C264,230 276,254 298,262 C316,266 340,258 352,246 C358,222 362,196 366,172 Z';
      const EAR = 'M176,120 C160,96 160,66 178,50 C204,52 222,72 224,98 Z';
      const F = 'Berlin Sans FB Demi, DejaVu Sans, sans-serif', nm = (c, w, dy = 0) => text(250, 466 + dy, 116, F, 'SINGAPURA', 500, c, w);
      const sil = (c, w) => p(DISC, c, w, c) + nm(c, w + 14);
      const seam = [[214, 14], [40, 40], [40, 370], [214, 396]];
      return box(-28, -34, 556, 536) + sil(K, 46) + sil(W, 32) + sil(K, 16)
        + p(DISC, R, 9, K) + clip('sin88d', DISC, range(9, i => { const a = -76 + i * 19, [x, y] = polar(cx - 60, cy, 420, a - 4), [u, v] = polar(cx - 60, cy, 420, a + 4); return p(`M${cx - 60},${cy} L${n1(x)},${n1(y)} L${n1(u)},${n1(v)} Z`, Rl); }))
        + p(MOON, W, 9, K) + clip('sin88m', MOON, p(`M${cx - r},${cy} C60,330 170,420 310,412 L300,430 H0 V205 Z`, S))
        + ln(`M${seam[0]} C${seam[1]} ${seam[2]} ${seam[3]}`, R, 4.5) + ln(range(15, i => { const q = cubic(seam, .05 + i * .064); return `M${off(q, -7, -13)} L${off(q, 3, 0)} L${off(q, -7, 13)} `; }), R, 5)
        + BACK.map(d => p(d, Rd, 9, K)).join('') + MID.map(d => p(d, R, 8, K)).join('') + p(EAR, G, 8, K) + p('M184,112 C172,94 172,76 182,62 C196,68 206,80 208,96 Z', K) + FRONT.map(d => p(d, Rl, 8, K)).join('') + dot(250, 200, 66, Rl)
        + p(FACE, G, 10, K) + clip('sin88f', FACE, p('M216,116 C236,84 268,82 292,104 C312,114 342,118 366,134 C320,140 300,120 270,112 C246,108 232,120 224,140 Z', Gl) + p('M190,200 C220,262 240,292 290,268 L356,250 L340,300 L220,330 Z', Gd) + p('M300,150 C320,156 350,158 380,150 V184 H300 C296,172 294,160 300,150 Z', '#FFF3D6') + p('M280,268 C300,276 334,272 360,244 L350,300 H280 Z', '#FFF3D6'))
        // jaws
        + p(MO2, '#4A0712', 8, K) + clip('sin88j', MO2, p('M276,262 C276,232 300,214 326,226 C336,232 330,246 318,270 Z', Rl) + ln('M286,252 C292,240 302,234 314,236', Rd, 4))
        + p('M334,180 L352,178 L346,214 Z', W, 5, K) + p('M304,182 L316,181 L312,196 Z', W, 4, K) + p('M330,246 L346,244 L334,212 Z', W, 5, K) + p('M304,262 L314,262 L308,248 Z', W, 4, K)
        // nose, eye, brow
        + p('M344,116 C362,122 382,136 380,152 C366,156 352,148 344,138 Z', K, 5, K) + ln('M356,128 C362,130 368,134 371,139', '#8A5560', 4) + ln('M350,144 C348,156 340,166 328,172', K, 6) + dot(316, 160, 3, K) + dot(328, 158, 3, K) + dot(320, 170, 3, K)
        + p('M258,138 C268,126 284,126 298,138 C288,150 268,152 258,138 Z', W, 6, K) + dot(281, 137, 6.5, K) + p('M236,120 C258,106 284,108 308,134 C290,126 262,124 246,136 Z', K, 3, K) + ln('M302,144 C310,138 318,128 320,118', Gd, 6) + ln('M252,154 C262,164 276,166 288,162', Gd, 6)
        + [-44, -22, 0, 22, 44].map(a => { const [x, y] = polar(cx, cy, 172, a); return `<g transform="rotate(${a * .5} ${n1(x)} ${n1(y)})">` + star(x, y, 27, K).replace('/>', ` stroke="${K}" stroke-width="10" stroke-linejoin="round"/>`) + star(x, y, 27, W) + '</g>'; }).join('')
        + nm(K, 26) + nm(W, 13) + nm(R, 1) + clip('sin88n', 'M-30,430 Q250,416 530,430 V500 H-30 Z', nm('#C4152E', 1)); } };

  // ---------- Kenya: the cock of the arms ----------
  out['wbc_ken_1988.png'] = { colors: ['#BB0000', '#006600', '#111111'],
    about: 'A cock stands on the shield of Kenya\'s coat of arms, announcing a new dawn, with an axe in its claw. In Swahili it is the jogoo. The ballclub has given it a bat to hold instead. The cock of the arms is white; this one wears the flag, a black breast, a red neck and a green tail, edged in white as the bands of the flag are. The bird was first the badge of KANU, the party that led the country to independence in 1963 and in 1988 the only one the law allowed.',
    svg: () => { const R = '#BB0000', Rl = '#F0403A', Rd = '#760008', G = '#007A2E', Gl = '#35B44E', Gd = '#00401A', B = '#1D1D22', Bl = '#565B70', W = '#FFFFFF', Y = '#F2B233', Yd = '#B87514', T = '#D9A25C', Tl = '#F5CF92', Td = '#A46A2C', K = '#0C0808';
      const BODY = 'M150,150 C200,196 250,196 300,180 C344,166 380,170 398,196 C392,262 340,318 264,316 C190,314 140,262 138,200 Z';
      const NECK = 'M126,92 C124,132 112,170 106,214 L128,200 L134,238 L156,212 L170,250 L190,214 L210,244 L222,206 L250,220 L244,186 C214,162 196,124 192,84 C182,54 134,54 126,92 Z';
      const COMB = 'M118,74 C108,60 104,40 110,24 C122,28 130,36 134,46 C134,28 142,12 154,4 C164,16 166,30 164,44 C174,30 188,22 200,22 C202,38 196,52 186,62 C198,58 210,60 218,66 C212,80 200,90 186,92 Z';
      const BEAK = 'M130,82 C112,78 92,84 78,102 C92,102 104,106 112,112 L128,116 Z', BEAK2 = 'M128,110 C116,110 104,114 96,122 C108,128 122,126 132,120 Z';
      const TAIL = [[[[372, 214], [410, 160], [480, 190], [476, 290]], 22, 20, B], [[[368, 206], [420, 120], [510, 140], [506, 236]], 22, 20, G], [[[362, 200], [404, 80], [510, 70], [520, 168]], 22, 21, R], [[[352, 196], [360, 60], [470, 4], [510, 92]], 22, 22, G], [[[338, 196], [312, 70], [392, -26], [452, 28]], 20, 21, B]];
      const BAT = 'M-9,150 C-9,120 -10,100 -15,70 C-23,30 -25,-10 -24,-50 C-24,-76 24,-76 24,-50 C25,-10 23,30 15,70 C10,100 9,120 9,150 C20,152 20,166 9,168 H-9 C-20,166 -20,152 -9,150 Z';
      const LEG = 'M262,300 L268,372', F = 'Franklin Gothic Heavy, Arial Black, DejaVu Sans, sans-serif';
      const batAt = g => `<g transform="translate(38 152) rotate(-13)">${g}</g>`;
      const nm = (c, w, dy = 0) => text(262, 492 + dy, 142, F, 'KENYA', 448, c, w);
      const feather = ([c, a, b, f]) => { const [l, d] = f === R ? [Rl, Rd] : f === G ? [Gl, Gd] : [Bl, '#000']; return p(lock(c, a, b), W, 15, K) + p(lock(c, a, b), W, 5, W) + p(lock(c, a * .8, b * .8), f) + p(half(c, a * .8, b * .8, -1, -.3), l) + p(half(c, a * .8, b * .8, 1, .45), d); };
      const sil = (c, w) => [BODY, NECK, COMB, BEAK, ...TAIL.map(t => lock(t[0], t[1], t[2]))].map(d => p(d, c, w, c)).join('') + batAt(p(BAT, c, w, c)) + nm(c, w + 14) + p('M70,404 C120,346 400,346 450,404 Z', c, w, c);
      return box(-30, -34, 582, 570) + sil(K, 46) + sil(W, 32) + sil(K, 16)
        + p('M70,404 C120,346 400,346 450,404 Z', G, 9, K) + clip('ken88h', 'M70,404 C120,346 400,346 450,404 Z', p('M60,376 C140,340 380,340 460,376 L450,384 C380,358 140,358 70,384 Z', Gl) + range(9, i => p(`M${250 + (i - 4) * 22 - 5},340 L${250 + (i - 4) * 60 - 14},420 H${250 + (i - 4) * 60 + 14} L${250 + (i - 4) * 22 + 5},340 Z`, Gd)))
        + TAIL.map(feather).join('')
        + ln('M196,296 L120,262 L70,246', K, 24) + ln('M196,296 L120,262 L70,246', Yd, 11)
        + ln('M262,300 L267,370 M267,370 L226,376 M267,370 L312,376', K, 26) + ln('M262,300 L267,370 M267,370 L226,376 M267,370 L312,376', Y, 13)
        + p(BODY, B, 10, K) + clip('ken88b', BODY, p('M130,220 C150,290 210,312 270,308 C220,330 140,310 120,230 Z', Bl) + range(5, i => ln(`M${176 + i * 24},${276 + (i % 2) * 10} q12,14 24,0`, Bl, 5)) + range(4, i => ln(`M${196 + i * 24},${294 - (i % 2) * 4} q12,12 24,0`, Bl, 4)))
        // thighs
        + p('M236,290 C240,320 252,338 262,346 C276,340 296,318 304,292 Z', B, 9, K) + ln('M256,318 L262,332 M274,316 L268,332', Bl, 5) + p('M224,284 C206,310 180,304 164,284 C176,262 200,256 224,262 Z', B, 9, K) + ln('M184,284 L200,288 M190,272 L206,274', Bl, 5)
        // wing
        + p('M224,196 C262,176 330,170 384,200 L396,214 L372,216 L388,234 L358,232 L370,252 L336,246 L342,266 L306,256 C262,254 228,232 224,196 Z', G, 9, K) + clip('ken88w', 'M224,196 C262,176 330,170 384,200 L396,214 L372,216 L388,234 L358,232 L370,252 L336,246 L342,266 L306,256 C262,254 228,232 224,196 Z', p('M210,230 C230,176 330,160 400,206 L376,206 C330,186 290,190 262,206 Z', Gl) + ln('M300,212 C330,206 352,208 376,216 M296,228 C320,224 342,226 362,234 M288,242 C306,240 324,242 340,250', Gd, 6)) + p('M224,196 C246,184 274,178 300,178 C306,196 296,214 280,222 L266,216 L262,232 L246,222 L240,234 C230,224 224,210 224,196 Z', R, 8, K) + ln('M240,204 q8,10 16,0 q8,10 16,0 q8,8 14,-2', Rl, 5)
        + batAt(p(BAT, T, 10, K) + p('M-24,-50 C-24,-76 4,-72 0,-50 C-2,0 -6,60 -4,150 H-9 C-9,120 -10,100 -15,70 C-23,30 -25,-10 -24,-50 Z', Tl))
        + p('M112,250 L92,226 M112,250', 'none') + p(NECK, R, 9, K) + clip('ken88n', NECK, p('M196,70 C200,130 224,170 260,196 V240 H214 C190,190 172,130 172,80 Z', Rd) + ln('M140,120 C140,150 132,176 122,196 M156,126 C156,160 150,190 142,216 M174,130 C176,164 176,200 172,226 M190,140 C198,170 206,190 212,218 M204,156 C214,178 228,192 240,204', Rl, 5.5)) + p(COMB, R, 9, K) + clip('ken88c', COMB, p('M112,20 C114,50 124,66 140,76 L118,80 Z M142,10 C144,36 150,56 160,72 H146 C140,50 136,30 142,10 Z M184,20 C180,46 176,60 172,74 L186,62 L204,20 Z', Rl)) + p('M124,72 C136,60 164,58 178,74 C184,92 172,108 152,110 C138,110 124,100 124,72 Z', '#E8383A', 7, K) + dot(152, 84, 11, W, 5, K) + dot(149, 84, 5.5, K) + ln('M134,72 C146,66 160,68 170,76', K, 6) + p('M126,112 C112,122 110,146 122,156 C136,158 144,138 140,114 Z', '#E8383A', 7, K) + ln('M124,126 C120,136 121,142 125,146', '#FF9A90', 4) + p(BEAK2, Yd, 7, K) + p(BEAK, Y, 8, K)
        // the claw on the bat
        + ln('M46,236 L78,232 M50,254 L82,250', K, 18) + ln('M46,236 L78,232 M50,254 L82,250', Y, 9)
        + nm(K, 30) + nm(R, 12, 6) + nm(K, 10) + nm(W, 0); } };

  // ---------- Ghana: the black star and the state swords ----------
  out['wbc_gha_1988.png'] = { colors: ['#CE1126', '#FCD116', '#006B3F', '#111111'],
    about: 'The black star of Ghana\'s flag, which stands for the freedom of Africa, with two state swords crossed behind it. The Akan call such a sword akofena. It has a broad iron blade and a grip between two round knobs, often covered in gold leaf, and it was once a weapon and is now carried in ceremony. Crossed, the swords are an adinkra sign of courage and rightful authority, and the country\'s arms cross one with the staff of a chief\'s spokesman. Here the golden knobs are stitched like baseballs. Theodosia Okoh\'s flag of 1957 is still flown in 1988: it gave way to one with a white band in 1964 and came back in 1966.',
    svg: () => { const K = '#0E0B0A', W = '#FFFFFF', R = '#CE1126', Rl = '#F2463F', Rd = '#8C0A1C', G = '#0A7A48', Gl = '#2FAE6A', Gd = '#00452A', Y = '#FCC21B', Yl = '#FFE680', Yd = '#C97E0E', Yb = '#7D4306', I = '#8F9BA6', Il = '#D5DCE2', Id = '#5D6873', cx = 250, cy = 212;
      const pt = (r, a) => polar(cx, cy, r, a - 90), xy = q => q.map(n1).join(',');
      const starD = (r, k = .43) => 'M' + range(10, i => (i ? ' L' : '') + xy(pt(i % 2 ? r * k : r, i * 36))) + ' Z';
      const PENT = 'M' + range(5, i => (i ? ' L' : '') + xy(pt(176, i * 72))) + ' Z';
      // one sword, drawn hilt up along its axis; the crossing point is the origin
      const BLADE = 'M-17,60 L17,60 C24,130 26,180 14,226 C6,262 -10,292 -30,322 C-62,318 -92,296 -108,262 C-78,244 -52,216 -38,180 C-26,146 -20,110 -17,60 Z';
      const HOLES = ['M-10.9,180.7 L-16.3,158.8 L3.5,163.4 Z', 'M-25.3,219.6 L-26.1,193.7 L-5.0,203.5 Z', 'M-49.2,254.6 L-44.0,225.6 L-22.9,241.6 Z', 'M-80.9,287.0 L-69.5,256.1 L-49.3,277.8 Z'];
      const GRIP = 'M-19,-192 H19 L13,-181 L19,-170 L13,-159 L19,-148 H-19 L-13,-159 L-19,-170 L-13,-181 Z', NECK = 'M-20,-100 H20 L15,-70 V40 H-15 V-70 Z';
      const ball = (y, r, id) => dot(0, y, r, Y, 9, K) + `<clipPath id="${id}"><circle cx="0" cy="${y}" r="${r - 3}"/></clipPath><g clip-path="url(#${id})">` + dot(-7, y - 9, r * .84, Yl) + dot(-2, y - 3, r * .8, Y) + p(`M${-r},${y + r * .3} Q0,${y + r * .95} ${r},${y - r * .1} V${y + r} H${-r} Z`, Yd) + '</g>'
        + [-1, 1].map(s => ln(`M${s * r * .72},${y - r * .7} Q${s * r * .12},${y} ${s * r * .72},${y + r * .7}`, Rd, 3.6) + ln(range(5, i => { const t = (i - 2) / 2, yy = y + t * r * .58, x = s * r * (.42 + .28 * t * t); return `M${n1(x - s * 7)},${n1(yy - 3)} L${n1(x)},${n1(yy + 1)} L${n1(x + s * 7)},${n1(yy - 4)} `; }), Rd, 3.2)).join('');
      const sword = (a, k) => `<g transform="translate(250 166) rotate(${a})${k < 0 ? ' scale(-1 1)' : ''}">` + SW(k < 0 ? 'l' : 'r') + '</g>';
      const SW = id => p(BLADE, I, 10, K) + clip('gha88b' + id, BLADE, p('M-60,60 H-6 C-6,130 -14,176 -34,206 C-52,234 -80,256 -100,276 L-130,250 Z', Il) + p('M8,60 H60 V340 H-46 C-22,296 -4,256 4,220 C14,170 10,120 8,60 Z', Id)) + HOLES.map(d => p(d, K, 5, K)).join('') + ln('M9,120 C15,176 6,232 -36,303', K, 4) + p(NECK, Y, 9, K) + ball(-122, 31, 'gha88x' + id) + p(GRIP, Y, 9, K) + ln('M-14,-181 H14 M-14,-159 H14', K, 5) + ln('M-12,-187 H2 M-12,-170 H2 M-12,-153 H2', Yl, 4) + ball(-220, 33, 'gha88y' + id);
      const swSil = (c, w) => [45, -45].map((a, i) => `<g transform="translate(250 166) rotate(${a})${i ? ' scale(-1 1)' : ''}">` + p(BLADE, c, w, c) + dot(0, -122, 31, c, w, c) + dot(0, -220, 33, c, w, c) + p(GRIP, c, w, c) + '</g>').join('');
      // letters cut with flared stems and a lozenge in each A: 84 wide, 100 high
      const L = { G: 'M17,0 H67 L83,15 V37 H54 L49,27 H35 L29,34 V66 L35,73 H49 L54,67 V63 H41 V44 H84 V86 L69,100 H17 L0,84 V16 Z', H: 'M0,0 H33 L29,36 H55 L51,0 H84 L80,50 L84,100 H51 L55,64 H29 L33,100 H0 L4,50 Z', A: 'M22,0 H62 L84,100 H52 L49,81 H35 L32,100 H0 Z M42,26 L32,45 L42,62 L52,45 Z', N: 'M0,0 H32 L56,48 L52,0 H84 L80,50 L84,100 H53 L28,52 L32,100 H0 L4,50 Z' };
      const SET = [['G', -2, 104], ['H', 100, 114], ['A', 202, 130], ['N', 304, 114], ['A', 406, 104]], base = 492;
      const word = (c, w, dy = 0, inner = '') => SET.map(([l, x, h]) => `<g transform="translate(${x} ${base - h + dy}) scale(${n1(96 / 84 * 100) / 100} ${h / 100})"><path d="${L[l]}" fill="${c}" fill-rule="evenodd" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/></g>`).join('');
      const sil = (c, w) => p(PENT, c, w, c) + p(starD(158), c, w + 40, c) + swSil(c, w) + word(c, w, 0) + word(c, w, 16);
      const facet = range(5, i => { const o = pt(150, i * 72), a = pt(64, i * 72 - 36), b = pt(64, i * 72 + 36); return p(`M${cx},${cy} L${xy(a)} L${xy(o)} Z`, i > 1 && i < 4 ? '#2B2A2E' : '#4A4A52') + p(`M${cx},${cy} L${xy(b)} L${xy(o)} Z`, '#17151A'); });
      return box(-22, -28, 544, 556) + sil(K, 44) + sil(W, 30) + sil(K, 15)
        + p(PENT, G, 9, K) + clip('gha88p', PENT, p('M0,0 H500 V160 H0 Z', R) + p('M0,160 H500 V262 H0 Z', Y) + [[52, Rd], [74, Rd], [96, Rd], [118, Rd], [140, Rd], [186, Yd], [208, Yd], [230, Yd], [290, Gd], [312, Gd], [334, Gd], [356, Gd]].map(([y, c]) => ln('M58,' + y + range(24, j => ` l16,${j % 2 ? 11 : -11}`), c, 6)).join(''))
        + sword(45, 1) + sword(-45, -1)
        + p(starD(158), K, 40, K) + p(starD(158), Y, 23, Y) + p(starD(158), K, 7, K) + facet
        + word(K, 26, 14) + word(G, 8, 15) + word(R, 8, 7) + word(K, 9, 1) + word(Y, 0) + clip('gha88v', `M-20,300 H520 V${base - 82} H-20 Z`, word(Yl, 0)) + clip('gha88w', `M-20,${base - 34} H520 V520 H-20 Z`, word('#F09A12', 0)); } };
  return out;
};
