// 2005: the first logos of La Paz (a llama over a woven stairway) and Phnom Penh (the naga as a railing), and the
// All-Star Game in Oslo (a silver brooch). `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none', extra = '') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
  const rect = (x, y, w, h, fill, extra = '') => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" fill="${fill}"${extra}/>`;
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
  // a body of changing width along a smooth curve through [x, y, width] points; at(t, s) is the point t of the way along, s from -1 (one edge) to 1
  const tube = pts => {
    const m = pts.length - 1, cr = (a, b, c, d, u) => .5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u ** 3);
    const c = t => { const q = Math.min(m - 1e-6, Math.max(0, t * m)), i = Math.floor(q), k = j => pts[Math.min(m, Math.max(0, j))]; return [0, 1, 2].map(z => cr(k(i - 1)[z], k(i)[z], k(i + 1)[z], k(i + 2)[z], q - i)); };
    const at = (t, s) => { const [x, y, w] = c(t), a = c(t - .004), b = c(t + .004), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [x - (b[1] - a[1]) / l * s * w / 2, y + (b[0] - a[0]) / l * s * w / 2]; };
    const line = (s, a = 0, b = 1, n = 90) => 'M' + Array.from({ length: n + 1 }, (_, i) => P(at(a + (b - a) * i / n, s))).join(' L');
    const band = (s1, s2, a = 0, b = 1, n = 90) => line(s1, a, b, n) + ' L' + Array.from({ length: n + 1 }, (_, i) => P(at(b - (b - a) * i / n, s2))).join(' L') + ' Z';
    return { at, line, band, d: band(-1, 1) };
  };

  // ---------- La Paz: the stairs, and somebody who is used to them ----------
  out['la_paz_alturas.png'] = { colors: ['#B5176E', '#1C3D5A', '#FFFFFF'],
    about: "The name goes uphill, and so does everything else in La Paz. The city climbs the sides of a canyon at about 3,600 meters above the sea, and visiting teams have long complained of the air. The llama has no complaint. It wears a wool tassel at its ear, as herders in the Andes give their animals, so that everyone knows whose they are. The stairs are cut from an aguayo, the striped cloth in which women of the highlands carry babies and shopping on their backs, and the letters are built up in steps, the way a weaver has to build them. The club joins the league in 2005 with the highest ballpark in it.",
    svg: () => { const M = '#B5176E', ML = '#DE4C9A', MH = '#F7A8CF', MD = '#7E0B49', N = '#1C3D5A', NL = '#3E6C92', NH = '#8FB3CF', K = '#0B1C2C', W = '#FFFFFF', S = '#DDE6EE', SD = '#AFC1D0', FN = 'Rockwell Extra Bold, Rockwell';
      const X0 = -24, CW = 79, B = 512, top = i => 352 - 27 * i, X1 = X0 + 7 * CW;
      const STAIR = `M${X0},${B + 62} V${top(0)} ` + range(7, i => `V${top(i)} H${X0 + (i + 1) * CW} `) + `V${B + 62} Z`;
      const G = { A: '..XX..,.XXXX.,XX..XX,XX..XX,XXXXXX,XX..XX,XX..XX,XX..XX', L: 'XX....,XX....,XX....,XX....,XX....,XX....,XXXXXX,XXXXXX', T: 'XXXXXX,XXXXXX,..XX..,..XX..,..XX..,..XX..,..XX..,..XX..', U: 'XX..XX,XX..XX,XX..XX,XX..XX,XX..XX,XX..XX,XXXXXX,.XXXX.', R: 'XXXXX.,XXXXXX,XX..XX,XXXXXX,XXXXX.,XX.XX.,XX..XX,XX..XX', S: '.XXXXX,XXXXXX,XX....,XXXXX.,.XXXXX,....XX,XXXXXX,XXXXX.' };
      const cells = (ch, x, y) => G[ch].split(',').flatMap((r, j) => [...r].map((c, i) => c === 'X' ? `M${n1(x + i * 10)},${n1(y + j * 14)} h10 v14 h-10 Z` : '')).join(' ');
      const word = (f, w, s, dx = 0, dy = 0) => [...'ALTURAS'].map((c, i) => p(cells(c, X0 + i * CW + 9.5 + dx, top(i) + 20 + dy), f, w, s)).join('');
      // the cloth: stripes laid from the bottom up, so they run level through all the steps
      const dia = (y, h, f, c) => range(24, i => { const x = X0 + (i + .5) * CW / 3, a = CW / 6 * .9, q = y + h / 2; return p([[a, 5], [a * .66, h * .3], [a * .33, h / 2]].map(([u, v]) => `M${n1(x - u)},${n1(q - v)} H${n1(x + u)} V${n1(q + v)} H${n1(x - u)} Z`).join(' '), f) + rect(x - 3.5, q - 4, 7, 8, c); });
      const zig = (y, h, f) => ln(`M${X0},${y + h - 7} ` + range(42, i => `h${n1(CW / 6)} v${i % 2 ? h - 14 : -(h - 14)} `), f, 5);
      const cloth = rect(X0, 100, 7 * CW, 500, M) + [[496, 16, N], [490, 6, W], [452, 38, MD], [446, 6, W], [430, 16, NL], [396, 34, N], [390, 6, W], [380, 10, ML], [346, 34, MD], [340, 6, W], [326, 14, NL], [312, 14, N]].map(([y, h, c]) => rect(X0, y, 7 * CW, h, c)).join('')
        + dia(454, 34, MH, MD) + dia(398, 30, NH, N) + zig(346, 34, MH);
      const face = range(7, i => { const x = X0 + i * CW, y = top(i); return rect(x, y, CW, 146, i % 2 ? '#A21262' : M) + rect(x, y, CW, 11, ML) + rect(x, y + 137, CW, 9, N) + rect(x, y + 11, 7, 126, i % 2 ? M : '#C92580'); });
      const rib = range(34, i => ln(`M${n1(X0 + 8 + i * CW * 7 / 34)},150 V${B}`, K, 1.6, ' opacity=".16"'));
      // the llama
      const woolly = (pts, r) => pts.slice(1).map(q => `A${r},${r} 0 0 1 ${q}`).join(' ');
      const NL1 = [[-10, 370], [-4, 318], [6, 270], [14, 224], [20, 178], [28, 134], [42, 92], [62, 58]], NR = [[204, 172], [214, 212], [222, 250], [228, 290], [234, 334], [236, 380]];
      const NECK = 'M-10,470 L-10,370 ' + woolly(NL1, 27) + ' L204,172 ' + woolly(NR, 26) + ' V470 Z';
      const HEAD = 'M62,70 C56,18 92,-22 142,-22 C186,-22 226,8 276,18 C314,24 348,26 356,54 C360,74 352,88 336,92 C344,106 332,126 306,130 C268,138 236,150 206,186 C176,216 104,206 80,160 C68,136 64,106 62,70 Z';
      const EAR = (k = 0) => k ? 'M144,4 C148,-30 162,-62 160,-94 C159,-114 154,-128 144,-140 C182,-136 210,-104 212,-64 C214,-32 202,-8 186,8 Z' : 'M82,16 C58,-8 44,-44 50,-84 C56,-122 82,-148 118,-154 C106,-138 102,-122 104,-102 C106,-68 124,-34 126,6 Z';
      const TOP = 'M84,26 A26,26 0 0 1 92,-18 A27,27 0 0 1 128,-40 A25,25 0 0 1 166,-30 A22,22 0 0 1 184,-2 A20,20 0 0 1 170,26 A20,20 0 0 1 138,30 A22,22 0 0 1 108,34 A18,18 0 0 1 84,26 Z';
      const TS = 'M-14,-6 H14 L30,60 L28,80 H-26 L-28,60 Z', TT = 'translate(74 -2) rotate(16) scale(1.15)';
      const sil = (c, w) => p(STAIR, c, w, c) + p(NECK, c, w, c) + p(HEAD, c, w, c) + p(TOP, c, w, c) + p(EAR(), c, w, c) + p(EAR(62), c, w, c) + g(TT, p(TS, c, w, c));
      const tuft = (x, y) => ln(`M${x},${y} q4,18 18,20 q12,-2 14,-16`, SD, 6);
      return box(-54, -184, 613, 788)
        + sil(K, 46) + sil(W, 32) + sil(K, 14)
        + p(EAR(62), S, 9, K) + p('M160,0 C164,-34 180,-66 178,-104 C200,-74 200,-30 176,0 Z', MH)
        + p(NECK, W, 9, K) + clip('lpk', NECK, p('M236,150 C200,220 176,250 180,480 H270 V150 Z', S) + p('M214,180 C214,240 214,300 216,480 H270 V150 Z', SD, 0, 'none', ' opacity=".8"')
          + [[40, 128], [92, 196], [36, 206], [150, 226]].map(q => tuft(...q)).join('')
          // the woven collar
          + p('M-40,236 C50,296 170,296 270,236 V288 C170,346 50,346 -40,288 Z', M, 8, K) + ln('M-40,249 C50,309 170,309 270,249 M-40,275 C50,334 170,334 270,275', W, 5) + range(9, i => { const x = 8 + i * 28, y = 306 - ((x - 115) / 155) ** 2 * 44; return p(`M${x - 9},${n1(y)} l9,-8 l9,8 l-9,8 Z`, i % 2 ? NH : W); })) + p(NECK, 'none', 9, K)
        + p(HEAD, W, 9, K) + clip('lph', HEAD, p('M360,60 C330,104 262,112 214,150 C180,184 130,196 80,160 L110,240 H380 Z', S) + p('M206,190 C230,150 268,138 306,130 L330,150 L220,230 Z', SD, 0, 'none', ' opacity=".7"') + p('M286,10 C274,50 280,96 296,140 L380,140 V10 Z', N) + p('M300,16 C330,22 348,34 352,50 C330,40 308,38 292,42 Z', NL)) + p(HEAD, 'none', 9, K)
        // nose and the split lip
        + p('M330,42 C344,42 350,52 348,62 C336,64 326,54 330,42 Z', K) + ln('M356,72 C344,74 338,80 336,92 C318,98 300,94 288,98', K, 8) + ln('M304,112 C314,114 322,110 328,104', NH, 5)
        // halter
        + p('M246,8 L270,14 C260,54 264,98 280,138 L256,146 C238,104 236,52 246,8 Z', M, 8, K) + ln('M257,24 C250,60 254,100 264,130', W, 5, ' stroke-dasharray="1 14"')
        + p('M244,84 L246,106 C200,120 150,126 84,116 L74,94 C140,104 200,98 244,84 Z', M, 8, K) + ln('M232,99 C190,110 150,114 96,107', W, 5, ' stroke-dasharray="1 14"') + dot(256, 95, 14, W, 7, K)
        // eye: lids half down
        + p('M148,44 C162,12 206,10 226,48 C212,78 166,80 148,44 Z', K) + p('M164,52 C176,68 200,68 212,52 L206,42 H168 Z', NL) + dot(180, 47, 6, W) + p('M142,46 C156,2 214,0 232,50 C208,34 174,32 142,46 Z', W, 7, K) + ln('M228,48 l15,3 M220,60 l12,9', K, 7)
        + p(EAR(), W, 9, K) + p('M90,2 C62,-30 58,-84 86,-120 C84,-76 108,-40 110,0 Z', MH) + p('M86,-120 C84,-76 108,-40 110,0 L98,0 C96,-40 72,-76 86,-120 Z', ML)
        + p(TOP, W, 8, K) + ln('M104,2 q4,14 18,12 M132,-18 q2,14 18,12 M140,8 q10,8 20,0', SD, 6)
        + g(TT, p('M-13,8 C-26,34 -30,58 -26,78 L-14,72 L-8,84 L2,74 L12,84 L16,70 L28,74 C30,52 24,30 13,8 Z', M, 7, K) + ln('M-8,20 C-14,38 -17,52 -17,64 M0,20 V64 M8,20 C14,36 18,50 18,62', MH, 4) + p('M-14,-6 H14 V12 H-14 Z', W, 7, K) + rect(-10, 0, 20, 5, N))
        // the stairs
        + clip('lps', STAIR, cloth + rib + face + rect(X0, B, 7 * CW, 70, N) + rect(X0, B, 7 * CW, 6, NL))
        + ln(range(6, i => `M${X0 + (i + 1) * CW},${top(i)} V${top(i) + 146} `), K, 4) + p(STAIR, 'none', 10, K) + ln(`M${X0},${B} H${X1}`, K, 7)
        + word(K, 11, K, 3, 5) + word(K, 11, K) + word(W, .8, W)
        + text(X0 + 3.5 * CW, B + 47, 48, W, FN, 'LA PAZ', ' font-weight="800"' + fit(250)); } };

  // ---------- Phnom Penh: the railing looks back at you ----------
  out['phnom_penh_nagas.png'] = { colors: ['#233A7C', '#E3A72F', '#FFFFFF'],
    about: "You go up to a Khmer temple between two serpents. The naga's body is the railing and its head rears up at the end of it, a form called a Khmer invention, and nagas like that line the great stairs of Wat Phnom, the hill that Phnom Penh is named after. In the legend the country tells of its beginnings, a prince from abroad, Preah Thong, married Neang Neak, daughter of the king of the nagas. So the club took the family name. Here the railing has come loose from the stairs, with its crest gone up in gold flames, and the name is on the part you would put your hand on. The Khmer lettering in the bend says Phnom Penh. The club joins the league in 2005.",
    svg: () => { const B = '#233A7C', BL = '#4567B8', BH = '#94B2EC', BD = '#16265A', K = '#0A1230', Y = '#E3A72F', YL = '#F8CF6A', YH = '#FFF0BE', W = '#FFFFFF', FN = 'Snap ITC, Ravie', KH = 'Leelawadee UI, Khmer UI';
      const T = tube([[262, 176, 104], [196, 196, 112], [108, 238, 116], [44, 330, 124], [92, 436, 132], [250, 472, 134], [410, 454, 130], [512, 396, 96], [536, 322, 60], [518, 274, 30]]);
      // a flame: broad at the foot, bending over to a point
      const fl = (x, y, a, L, w, b = 1) => { const u = [Math.cos(rad(a)), Math.sin(rad(a))], v = [-u[1] * b, u[0] * b], q = (l, s) => P([x + u[0] * l * L + v[0] * s * w, y + u[1] * l * L + v[1] * s * w]); return { d: `M${q(0, -.5)} C${q(.3, -1.05)} ${q(.62, -.75)} ${q(.72, -.1)} C${q(.8, .12)} ${q(.9, .1)} ${q(1, -.18)} C${q(1.02, .4)} ${q(.8, .75)} ${q(.56, .7)} C${q(.34, .72)} ${q(.12, .7)} ${q(0, .5)} Z`, i: `M${q(.04, -.22)} C${q(.3, -.62)} ${q(.52, -.45)} ${q(.62, .06)} C${q(.66, .3)} ${q(.74, .36)} ${q(.82, .3)} C${q(.7, .56)} ${q(.4, .5)} ${q(.04, .22)} Z` }; };
      const flame = f => p(f.d, Y, 9, K) + p(f.i, YL);
      const crest = [[212, 190, 158, 84, 30], [206, 168, 172, 124, 36], [208, 142, 186, 164, 40], [220, 116, 200, 200, 42], [242, 96, 215, 214, 42], [268, 86, 231, 190, 40], [296, 82, 248, 140, 34]].map(q => fl(...q, 1));
            const tail = [fl(520, 292, 212, 66, 28, 1), fl(520, 290, 318, 66, 28, -1), fl(520, 292, 262, 104, 38, 1)];
      const UP = 'M196,176 C186,116 214,76 262,68 C296,62 322,76 344,94 C366,108 390,106 408,88 C410,64 432,48 454,58 C474,68 472,94 452,96 C462,112 464,132 454,148 C440,160 424,154 408,158 C372,164 344,162 322,178 C308,190 298,196 286,202 L220,226 Z';
      const LOW = 'M276,192 C308,208 350,216 394,204 C412,198 424,186 438,188 C446,204 434,226 412,236 C370,256 316,260 266,246 L214,222 Z';
      const MOUTH = 'M286,190 C320,168 372,160 420,152 L432,196 C400,214 330,216 286,204 Z';
      const PLT = 'M118,546 H382 L366,606 H134 Z', IN = T.line(0, .2, .96) + ' L470,236 L200,226 Z';
      const all = [...crest, ...tail];
      const sil = (c, w) => p(T.d, c, w, c) + all.map(f => p(f.d, c, w, c)).join('') + [UP, LOW, MOUTH, IN, PLT].map(d => p(d, c, w, c)).join('');
      const scale = (t, s, dt, ds, f, hi) => { const a = T.at(t - dt, s - ds), b = T.at(t - dt, s + ds), c = T.at(t + dt, s), m1 = T.at(t + dt * .7, s - ds * .95), m2 = T.at(t + dt * .7, s + ds * .95); return p(`M${P(a)} C${P(m1)} ${P(m1)} ${P(c)} C${P(m2)} ${P(m2)} ${P(b)} Z`, f, 3.5, BD) + (hi ? ln(`M${P(T.at(t - dt * .2, s - ds * .45))} L${P(T.at(t + dt * .35, s - ds * .2))}`, BH, 3) : ''); };
      const rows = range(60, k => { const i = 59 - k, t = .02 + i * .0165; return [-.72, -.36, 0, .36].map((s, j) => scale(t + (j % 2 ? .008 : 0), s, .013, .2, j === 0 ? BL : j === 3 ? BD : B, j < 2 && t < .92)).join(''); });
      const belly = range(56, i => { const t = i / 56; return p(`M${P(T.at(t, .52))} L${P(T.at(t + .0145, .52))} L${P(T.at(t + .0145, 1.05))} L${P(T.at(t, 1.05))} Z`, i % 2 ? Y : YL, 3.5, K); });
      const nm = (f, e, dy = 0) => g(`translate(0 ${dy})`, onPath('ppn', 126, f, FN, 'NAGAS', 344, e));
      const kh = (f, e, dy = 0) => text(322, 364 + dy, 84, f, KH, 'ភ្នំពេញ', ' font-weight="700"' + e);
      return `<defs>${lin('ppg', [[.25, YH], [.55, YL], [.95, Y]])}<path id="ppn" d="M70,496 C170,528 330,528 450,486"/></defs>` + box(-34, -126, 640, 748)
        + sil(K, 46) + sil(W, 32) + sil(K, 14) + p(IN, BD)
        + kh(K, halo(K, 10), 5) + kh('url(#ppg)', '')
        + tail.map(flame).join('') + crest.map(flame).join('')
        + p(T.d, B, 10, K) + clip('ppb', T.d, rows + belly + ln(T.line(.5), K, 6)) + p(T.d, 'none', 9, K)
        + p(MOUTH, K) + p('M300,200 C340,186 390,186 420,196 C436,190 452,196 470,182 C466,206 446,214 424,210 C390,214 340,214 300,210 Z', YL, 7, K)
        + p(LOW, B, 9, K) + clip('ppl', LOW, p('M200,226 C290,262 390,246 446,196 L440,280 H200 Z', Y) + ln('M214,222 C290,252 380,240 440,206', K, 6)) + p(LOW, 'none', 9, K)
        + p('M396,204 L404,176 L414,198 Z M364,212 L370,190 L382,210 Z', W, 6, K)
        + p(UP, B, 9, K) + clip('ppu', UP, p('M196,120 C214,76 262,58 300,72 C330,84 350,112 390,112 L440,96 L470,60 L440,30 H180 Z', BL) + p('M286,214 C310,176 360,150 470,140 L470,170 L300,220 Z', Y) + ln('M286,206 C312,176 350,152 466,134', K, 6) + ln('M226,96 C244,82 268,78 290,84', BH, 7)) + p(UP, 'none', 9, K)
        + p('M344,162 L352,188 L366,160 Z M392,158 L406,194 L420,154 Z M434,154 L440,174 L450,150 Z', W, 6, K)
        + ln('M452,78 C444,72 432,76 432,88 C432,98 442,104 450,98', YL, 7) + ln('M420,122 C430,116 442,118 446,126', K, 8)
        // eye and its brow of fire
        + p('M272,136 C286,108 322,106 346,130 C324,150 292,154 272,136 Z', W, 8, K) + dot(314, 129, 13, K) + dot(310, 124, 4, W) + p('M262,142 C268,104 312,84 356,122 C368,126 380,120 386,110 C388,132 368,146 348,138 C324,112 288,116 262,142 Z', Y, 7, K) + ln('M284,114 C304,104 326,110 344,126', YH, 5)
        // cheek fin
        + p('M262,160 C240,150 214,152 188,132 C196,164 206,170 176,176 C196,190 214,190 200,214 C228,214 256,200 270,180 Z', Y, 8, K) + p('M252,168 C238,162 224,162 212,156 C218,170 218,176 206,180 C218,186 224,190 220,200 C236,196 248,186 252,168 Z', YL)
        + p(PLT, B, 9, K) + p('M126,551 H374 L372,558 H128 Z', BL)
        + nm(K, halo(K, 26), 6) + nm(K, halo(K, 26)) + nm(W, halo(W, 9)) + nm('url(#ppg)', '')
        + text(250, 595, 41, W, 'Bernard MT Condensed, serif', 'PHNOM PENH', fit(212)); } };

  // ---------- 2005 All-Star Game, Oslo: silver keeps the trolls off ----------
  out['allstar_2005.png'] = { colors: ['#B9C4CE', '#E0B04A', '#A3182D', '#FFFFFF'],
    about: "Oslo hosts the 2005 All-Star Game, and visitors are advised to wear silver. A sølje is the brooch that goes with a bunad, the Norwegian folk costume, and its little dishes tinkle at every step. Silver was thought to guard against evil powers, and people tell of a brooch pinned to a baby's clothes so that the trolls couldn't take the child and leave one of their own. The home club in Oslo is the Trolls. They have been very understanding about it. The star in the middle has eight points, like the ones knitted into Norwegian mittens. Stjernekampen means the star game.",
    svg: () => { const K = '#1B1420', S = '#C3CDD6', SL = '#E9EEF3', SD = '#8593A2', SX = '#55616F', Y = '#E0B04A', YL = '#F9DA8C', YH = '#FFF5D2', YD = '#9A6A17', R = '#A3182D', RL = '#CF3F50', RD = '#6E0B1C', W = '#FFFFFF', FN = 'Gill Sans Ultra Bold, Arial Black';
      const C = 250, at = (r, a) => [C + r * Math.cos(rad(a)), C + r * Math.sin(rad(a))];
      // the hanging dishes, larger toward the bottom
      const DS = [-14, 10, 34, 62, 90, 118, 146, 170, 194].map((a, i) => [a, 1 - Math.abs(i - 4) * .075]);
      const dish = 'M0,-20 C16,-14 42,8 42,42 A42,42 0 0 1 -42,42 C-42,8 -16,-14 0,-20 Z';
      const KN = [-34, -56, -76, -104, -124, -146];
      const place = (a, k, s) => { const [x, y] = at(228, a); return `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${a - 90}) scale(${k})">${s}</g>`; };
      const TOPK = 'M250,-30 C272,-30 288,-14 288,8 C288,26 276,38 262,42 H238 C224,38 212,26 212,8 C212,-14 228,-30 250,-30 Z';
      const sil = (c, w) => dot(C, C, 212, c, w, c) + DS.map(([a, k]) => place(a, k, p(dish, c, w / k, c))).join('') + KN.map(a => dot(...at(222, a), 28, c, w, c)).join('') + p(TOPK, c, w, c);
      const rope = (r, n, w) => dot(C, C, r, 'none', w + 7, K) + dot(C, C, r, 'none', w, SD) + range(n, i => { const a = i * 360 / n; return ln(`M${P(at(r - w * .42, a))} L${P(at(r + w * .42, a + 300 / n))}`, W, n1(w * .34)); });
      const ros = (x, y, r) => dot(x, y, r, S, 7, K) + range(8, i => { const a = rad(i * 45); return dot(x + Math.cos(a) * r * .66, y + Math.sin(a) * r * .66, r * .2, W); }) + dot(x, y, r * .42, Y, 4, YD) + dot(x - r * .12, y - r * .12, r * .15, YH);
      // the eight petals: each in two facets, light and dark
      const petal = (a, r, w) => { const A = [C, C], T = at(r, a), L = at(w, a - 22.5), Q = at(w, a + 22.5), lit = Math.cos(rad(a - 22.5 + 135)) > 0; return p(`M${P(A)} L${P(L)} L${P(T)} L${P(Q)} Z`, Y, 9, K) + p(`M${P(A)} L${P(L)} L${P(T)} Z`, lit ? YH : YL) + p(`M${P(A)} L${P(Q)} L${P(T)} Z`, lit ? Y : YD) + ln(`M${P(at(24, a))} L${P(at(r - 8, a))}`, K, 3); };
      const FC = 'M0,22 C-2,6 -16,2 -18,-10 A9,9 0 1 1 -4,-8 M0,22 C2,6 16,2 18,-10 A9,9 0 1 0 4,-8';
      const curl = (x, y, a) => g(`translate(${n1(x)} ${n1(y)}) rotate(${n1(a)})`, ln(FC, K, 7) + ln(FC, W, 3.4));
      return `<defs><radialGradient id="os5d" cx=".36" cy=".34" r=".8"><stop offset="0" stop-color="${YD}"/><stop offset=".5" stop-color="${Y}"/><stop offset=".85" stop-color="${YL}"/><stop offset="1" stop-color="${YH}"/></radialGradient><radialGradient id="os5s" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="${W}"/><stop offset=".55" stop-color="${S}"/><stop offset="1" stop-color="${SD}"/></radialGradient>`
        + `<path id="os5a" d="M${P(at(155, 178))} A155,155 0 0 1 ${P(at(155, 2))}"/><path id="os5b" d="M${P(at(184, 150))} A184,184 0 0 0 ${P(at(184, 30))}"/></defs>`
        + box(-60, -52, 620, 640) + sil(K, 44) + sil(W, 30) + sil(K, 13)
        + DS.map(([a, k]) => place(a, k, p(dish, 'url(#os5s)', 7, K) + dot(0, 41, 28, 'url(#os5d)', 5, K) + `<ellipse cx="10" cy="52" rx="10" ry="6" fill="${YH}" transform="rotate(-38 10 52)"/>` + dot(0, -2, 8, W, 5, K))).join('')
        + p(TOPK, 'url(#os5s)', 9, K) + ros(250, 5, 34)
        + dot(C, C, 212, 'url(#os5s)', 10, K) + KN.map(a => ros(...at(222, a), 26)).join('')
        + dot(C, C, 197, R, 7, K) + range(48, i => ln(`M${P(at(150, i * 7.5))} L${P(at(184, i * 7.5))}`, RD, 2.4)) + dot(C, C, 188, 'none', 4, RL)
        + rope(203, 84, 12)
        + dot(C, C, 143, SX, 8, K) + range(8, i => curl(...at(104, i * 45 + 22.5), i * 45 + 112.5)) + range(8, i => dot(...at(126, i * 45 + 11), 5, W) + dot(...at(126, i * 45 + 34), 5, W))
        + rope(141, 60, 11)
        + range(8, i => petal(i * 45, 126, 66)) + ros(C, C, 25)
        + onPath('os5a', 39, K, FN, 'STJERNEKAMPEN', 398, halo(K, 10)) + onPath('os5a', 39, W, FN, 'STJERNEKAMPEN', 398)
        + onPath('os5b', 40, K, FN, 'OSLO 2005', 232, halo(K, 10)) + onPath('os5b', 40, YL, FN, 'OSLO 2005', 232); } };
  return out;
};
