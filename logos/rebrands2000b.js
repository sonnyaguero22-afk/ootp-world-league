// 2000: Milan (the serpent of Sant'Ambrogio down off its column and wound around the crest) and Shanghai (a dragon coming up out of
// the striped sea at the hem of a dragon robe) redrawn, and the All-Star Game in Bogotá. `data-edge` marks what the renderer trims to.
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
  const fit = w => ` textLength="${w}" lengthAdjust="spacingAndGlyphs"`;
  const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
  const onPath = (id, size, fill, fam, t, w, extra = '') => `<text font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}><textPath href="#${id}" startOffset="50%"${fit(w)}>${t}</textPath></text>`;
  const at = (cx, cy, r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
  const P = q => q.map(n1).join(',');
  const poly = q => 'M' + q.map(P).join(' L') + ' Z';
  const g = (tr, s) => `<g transform="${tr}">${s}</g>`;
  // Points along any curve f(t), each with its unit normal.
  const trace = (f, a, b, n) => Array.from({ length: n + 1 }, (_, i) => { const t = a + (b - a) * i / n, e = (b - a) * 1e-3, [x, y] = f(t), [x0, y0] = f(t - e), [x1, y1] = f(t + e), l = Math.hypot(x1 - x0, y1 - y0) || 1; return { x, y, t: i / n, nx: -(y1 - y0) / l, ny: (x1 - x0) / l }; });
  const bez = c => t => { const m = (c.length - 1) / 3, s = Math.max(0, Math.min(m - 1, Math.floor(t * m))), k = t * m - s, u = 1 - k, q = c.slice(s * 3, s * 3 + 4); return [0, 1].map(j => u * u * u * q[0][j] + 3 * u * u * k * q[1][j] + 3 * u * k * k * q[2][j] + k * k * k * q[3][j]); };
  const off = (v, o) => [v.x + v.nx * o, v.y + v.ny * o];
  // The strip of a curve between two offsets, each a share of the half width w(t).
  const strip = (q, w, a, b) => poly([...q.map(v => off(v, a * w(v.t))), ...[...q].reverse().map(v => off(v, b * w(v.t)))]);
  const edge = (q, w, a) => 'M' + q.map(v => P(off(v, a * w(v.t)))).join(' L');

  // A strip with rounded ends, for a coil that turns out of sight.
  const caps = (q, w) => { const c = (v, s, k) => Array.from({ length: 13 }, (_, i) => { const a = i * Math.PI / 12, h = w(v.t); return [v.x + v.nx * h * Math.cos(a) * s + v.ny * h * Math.sin(a) * k, v.y + v.ny * h * Math.cos(a) * s - v.nx * h * Math.sin(a) * k]; }); return poly([...q.map(v => off(v, w(v.t))), ...c(q[q.length - 1], 1, 1), ...[...q].reverse().map(v => off(v, -w(v.t))), ...c(q[0], -1, -1)]); };

  // ---------- Milan: the serpent has come down and wound itself around the crest ----------
  out['milan_vipers_2000.png'] = { colors: ['#000000', '#D8C18D'],
    about: 'In the nave of the Basilica of Sant’Ambrogio, a bronze serpent sits on top of a column. It came from Constantinople around the year 1000, brought by Archbishop Arnolfo, the usual story goes, and people used to say it was the very serpent that Moses raised in the desert. They also said that on the day of the Last Judgment it would come to life, hiss, and slide down. So for the year 2000, a thousand years after it arrived, it has: the viper is off its column and wrapped twice around the club’s crest. The crown is the Visconti serpent’s, and so is the shape of the shield. Italians call it a testa di cavallo, a horse’s head, and there are ducal arms carved in it at the Sforza Castle.',
    svg: () => { const K = '#0B0A0C', B = '#1A181C', BL = '#2E2A31', G = '#D8C18D', GL = '#EEDDB2', GH = '#FFF9E6', GD = '#AE9154', GX = '#6E5628', W = '#FFFFFF', R = '#C8102E', RD = '#7C0A1E', Y = '#F0B93A', YH = '#FFE79A', YD = '#B47A14', FN = 'Bodoni MT Black, Rockwell, DejaVu Serif, serif';
      const SH = 'M250,84 C292,84 318,76 342,54 C386,54 410,86 400,122 C392,142 372,148 370,170 C370,196 420,216 420,290 C420,396 336,478 250,548 C164,478 80,396 80,290 C80,216 130,196 130,170 C128,148 108,142 100,122 C90,86 114,54 158,54 C182,76 208,84 250,84 Z';
      const band = (...c) => trace(bez(c), 0, 1, 70), w1 = () => 35, w2 = () => 32;
      const F1 = band([76, 272], [130, 330], [330, 306], [424, 212]), F2 = band([82, 430], [140, 484], [330, 462], [420, 360]);
      const TAIL = band([250, 470], [330, 520], [400, 520], [432, 468], [446, 442], [436, 424], [420, 428]), wt = t => 26 * (1 - t) ** .8 + 1.5;
      const NECK = band([240, 170], [110, 170], [50, 96], [56, 14], [62, -62], [120, -92], [196, -76]), wn = t => 33 + 7 * t;
      const skin = (id, q, w, shape, k, o = 0) => clip(id, shape, p(strip(q, w, -1.1, 1.1), G) + p(strip(q, w, -1.1, -.62), GL) + p(edge(q, w, -.78), 'none', 5, GH)
        // small scales on the back, then the zigzag of a viper, then the belly plates
        + q.map((v, i) => i % 2 ? '' : [-.5, -.1, .3].map((a, j) => { const z = q[Math.min(q.length - 1, i + (j % 2))], h = w(v.t), [x, y] = off(z, a * h), t = Math.atan2(v.nx, v.ny) * -180 / Math.PI; return `<path transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(t)})" d="M-5,-5 Q3,0 -5,5" fill="none" stroke="${GD}" stroke-width="3"/>`; }).join('')).join('')
        + range(k, i => { const c = Math.round((i + .5 + o) * q.length / k), v = q[Math.min(q.length - 1, c)], l = q[Math.max(0, c - 3)], r = q[Math.min(q.length - 1, c + 3)], h = w(v.t); return p(poly([off(v, -.86 * h), off(r, -.18 * h), off(v, .46 * h), off(l, -.18 * h)]), K); })
        + p(strip(q, w, .5, 1.1), GH) + p(strip(q, w, .78, 1.1), GD) + ln(edge(q, w, .5), GX, 4) + q.map((v, i) => i % 3 ? '' : ln(`M${P(off(v, .5 * w(v.t)))} L${P(off(v, 1.05 * w(v.t)))}`, GX, 3.5)).join(''));
      const coil = (id, q, w, k, o, turn) => { const d = caps(q, w), a = q[0], z = q[q.length - 1]; return p(d, G, 13, K) + skin(id, q, w, d, k, o) + (turn ? clip(id + 't', d, `<g opacity=".5">${dot(a.x - 38, a.y - 12, 32, K) + dot(z.x + 38, z.y - 4, 32, K)}</g><g opacity=".35">${dot(a.x - 26, a.y - 8, 32, K) + dot(z.x + 26, z.y - 2, 32, K)}</g>`) : '') + p(d, 'none', 6, K); };
      const cN = caps(NECK, wn), cT = caps(TAIL, wt), c1 = caps(F1, w1), c2 = caps(F2, w2);
      const UP = 'M-26,-44 C10,-62 52,-84 98,-78 C142,-72 182,-52 218,-42 C242,-34 250,-12 238,4 C204,0 154,2 116,16 C104,22 96,30 88,42 L-20,30 Z', LOW = 'M88,42 C126,46 168,58 204,72 C216,80 210,94 194,95 C136,98 70,88 30,58 L-26,36 L-10,0 Z';
      const HT = 'translate(196 -62) rotate(4) scale(1.2)', CR = 'M-46,14 L-56,-44 L-30,-18 L-20,-58 L0,-22 L20,-58 L30,-18 L56,-44 L46,14 Q0,24 -46,14 Z';
      const TON = 'M120,46 C160,44 196,40 226,26 C240,18 254,20 268,30 M226,26 C240,22 250,12 256,-2';
      const head = (c, w) => g(HT, p(UP, c, w, c) + p(LOW, c, w, c) + ln(TON, c, w + 8) + g('translate(38 -92) rotate(-14)', p(CR, c, w, c)));
      const sil = (c, w) => [SH, cN, cT, c1, c2].map(d => p(d, c, w, c)).join('') + head(c, w * .9);
      const word = (id, s, t, w, y) => (dy, c, e = '') => g(`translate(0 ${dy})`, onPath(id, s, c, FN, t, w, e)), M = word('mlm', 66, 'MILAN', 212), V = word('mlv', 66, 'VIPERS', 262);
      const fang = (x, y, s) => g(`translate(${x} ${y}) scale(${s})`, p('M-9,-4 C-8,16 -4,32 6,44 C10,28 12,12 9,-4 Z', W, 4.5, K));
      return `<defs><path id="mlm" d="M132,182 C190,196 300,180 366,142"/><path id="mlv" d="M94,372 C190,402 320,380 412,322"/></defs>` + box(-26, -246, 512, 806)
        + sil(K, 44) + sil(W, 29) + sil(K, 12)
        + coil('mln', NECK, wn, 11, 0) + coil('mlt', TAIL, wt, 8, 0)
        // the crest, in the black and gold stripes of the shirt
        + p(SH, G, 12, K) + clip('mls', SH, p('M60,30 H250 V560 H60 Z', GL, 0, 'none', ' opacity=".6"')) + g('translate(22.5 24.5) scale(.91)', p(SH, B, 7, K) + clip('mls2', SH, range(5, i => p(`M${96 + i * 68},40 h34 V560 h-34 Z`, BL))))
        + clip('mls3', SH, p(edge(F1, w1, 1.3), 'none', 18, '#000000', ' opacity=".6"') + p(edge(F2, w2, 1.3), 'none', 18, '#000000', ' opacity=".6"'))
        + coil('ml2', F2, w2, 11, 0, 1) + coil('ml1', F1, w1, 11, 0, 1)
        + M(4, K, halo(K, 10)) + M(0, G, halo(K, 8)) + V(4, K, halo(K, 10)) + V(0, G, halo(K, 8))
        // the head
        + g(HT, p('M60,0 L236,0 L206,80 L70,60 Z', RD, 7, K) + p('M100,40 C140,30 190,40 214,62 L200,80 L90,60 Z', R)
          + ln(TON, K, 14) + ln(TON, R, 7)
          + p(LOW, G, 9, K) + clip('mlj', LOW, p('M-30,40 C40,70 120,84 214,82 V110 H-30 Z', GH) + p('M20,62 C80,92 140,98 200,94 V110 H20 Z', GD) + [60, 92, 124, 156].map(x => ln(`M${x},${66 + (x - 60) * .08} l-8,34`, GX, 3.5)).join('')) + p(LOW, 'none', 6, K)
          + fang(186, 66, -.55)
          + p(UP, G) + clip('mlu', UP, p('M-30,-60 C10,-66 52,-90 98,-82 C142,-76 190,-56 244,-40 L240,-24 C190,-40 140,-56 96,-60 C50,-62 10,-46 -30,-28 Z', GL) + ln('M20,-52 C50,-68 80,-72 104,-68 M150,-54 C176,-44 200,-36 222,-30', GH, 6)
            + p('M-30,34 L88,44 C104,22 160,2 240,6 V-12 C180,-14 120,-6 92,10 C60,22 10,14 -30,0 Z', GD) + p('M-34,-22 C0,-34 34,-30 66,-20 C84,-14 92,-12 100,-10 C80,6 60,8 40,4 C14,0 -10,0 -34,6 Z', K) + range(5, i => dot(134 + i * 20, 0 - i * 1.6, 4, GX)) + [[8, -44], [26, -48], [44, -52], [0, 20], [22, 24], [44, 26]].map(([x, y]) => ln(`M${x - 5},${y - 5} Q${x + 3},${y} ${x - 5},${y + 5}`, GD === 0 ? K : GX, 3)).join(''))
          + p('M-26,-44 C10,-62 52,-84 98,-78 C142,-72 182,-52 218,-42 C242,-34 250,-12 238,4 C204,0 154,2 116,16 C104,22 96,30 88,42', 'none', 7, K)
          + ln('M-26,-44 C-40,-12 -36,16 -20,36', K, 6)
          + fang(176, 6, 1.05) + fang(206, 4, .85) + `<ellipse cx="218" cy="-22" rx="6" ry="4" fill="${K}" transform="rotate(20 218 -22)"/>`
          + p('M100,-36 C116,-50 146,-48 164,-28 C146,-10 114,-12 100,-36 Z', Y, 5.5, K) + `<ellipse cx="134" cy="-29" rx="5.5" ry="14" fill="${K}"/>` + dot(144, -30, 3, W) + p('M92,-50 C112,-60 146,-56 172,-28 C150,-40 122,-46 100,-42 Z', K, 5, K)
          // the crown
          + g('translate(38 -92) rotate(-14)', p(CR, Y, 7, K) + clip('mlc', CR, p('M-60,-60 H-6 C-20,-20 -20,10 -10,30 H-60 Z', YH) + p('M22,-60 H60 V30 H30 Z', YD)) + p(CR, 'none', 6, K) + p('M-46,2 Q0,12 46,2 L46,14 Q0,24 -46,14 Z', YD, 5, K) + [[-56, -46], [-20, -60], [20, -60], [56, -46]].map(([x, y]) => dot(x, y, 8, R, 5, K)).join(''))); } };

  // ---------- Shanghai: the dragon comes up out of the sea ----------
  out['shanghai_dragons_2000.png'] = { colors: ['#008CC1', '#BE1E2D'],
    about: 'The year of the dragon began on February 5, 2000, and Shanghai’s arrives by water. The city’s name is written 上海, upon and sea, and usually read as upon the sea, so the dragon hauls himself up over the edge of one. It is the sea from the hem of a Qing court robe: rounds of still water, one inside the other, and under them the bands of colored stripes called lishui, the deep. On the robes the dragons flew above that hem. This one has his claws in it. He is red, as he was on the first badge of 1871.',
    svg: () => { const B = '#008CC1', BL = '#5CC3E6', BH = '#CDEFFB', BD = '#00587F', K = '#071B2C', N = '#0B2C47', R = '#BE1E2D', RL = '#E5484E', RH = '#FF9A92', RD = '#7E0F1F', W = '#FFFFFF', C = '#FFF1D2', CD = '#E3C48E', Y = '#F6B92E', YH = '#FFE48E', YD = '#B9770F', CJ = 'Microsoft YaHei, SimSun, sans-serif';
      const BOWL = 'M44,350 C40,410 14,470 -24,512 C60,560 160,578 250,578 C340,578 440,560 524,512 C486,470 460,410 456,350 Z', FIELD = 'M44,350 C41,392 30,428 10,464 C90,502 170,516 250,516 C330,516 410,502 490,464 C470,428 459,392 456,350 Z';
      const band = (...c) => trace(bez(c), 0, 1, 60);
      const NECK = band([310, 440], [416, 390], [458, 270], [418, 180], [398, 130], [350, 112], [300, 120]), wn = t => 60 - 6 * t;
      const flame = (x, y, a, s, f, l) => g(`translate(${x} ${y}) rotate(${a}) scale(${s})`, p('M0,16 C28,18 58,10 84,-22 C70,-20 58,-20 50,-16 C60,-28 64,-40 64,-54 C44,-34 20,-22 -4,-18 Z', f, 7 / s, K) + ln('M8,2 C30,2 48,-6 60,-14', l, 6));
      const FINS = NECK.filter((_, i) => i > 6 && i < 56 && i % 7 === 0);
      const fin = v => { const h = wn(v.t), a = Math.atan2(v.ny, v.nx) * 180 / Math.PI + 180; const [x, y] = off(v, -h + 6); return g(`translate(${n1(x)} ${n1(y)}) rotate(${n1(a)})`, p('M-4,-22 C16,-20 34,-8 46,16 C28,10 12,14 -4,20 Z', B, 7, K) + ln('M2,-8 C14,-6 24,0 32,6', BL, 5)); };
      const neck = caps(NECK, wn);
      // the head is drawn facing right and turned to face left
      const HT = 'translate(336 36) scale(-1.16 1.16)';
      const UP = 'M-10,40 C0,2 40,-18 82,-14 C104,-10 118,2 132,16 C150,24 170,18 184,4 C202,-14 236,-10 246,12 C256,34 244,56 222,62 C190,62 160,66 134,82 C118,92 106,100 96,112 L20,120 Z';
      const LOW = 'M96,112 C130,122 168,122 200,114 C218,110 228,122 220,138 C206,158 168,168 128,164 C84,160 40,146 6,116 L30,90 Z';
      const HORN = 'M40,-4 C34,-40 10,-66 -26,-84 C-18,-60 -14,-50 -6,-40 C-28,-44 -44,-42 -60,-34 C-34,-26 -8,-10 14,12 Z';
      const MANE = [[-4, 30, 196, 1.15], [-10, 62, 176, 1.2], [0, 96, 158, 1.15], [20, 126, 138, 1]];
      const BEARD = 'M130,158 C128,186 112,204 92,214 C96,200 94,190 90,180 C80,192 66,198 50,198 C66,184 76,168 80,148 Z';
      const WH1 = 'M226,40 C262,28 286,46 280,74 C276,92 256,92 256,76', WH2 = 'M196,58 C224,84 262,96 272,130 C278,156 254,164 250,146';
      // a forefoot over the edge: the wrist behind the waves, three toes and their talons in front
      const ARM = 'M-34,60 C-44,20 -40,-10 -20,-26 C-4,-38 22,-36 36,-20 C50,0 46,30 40,60 Z', TOES = [[-40, 6, 14], [0, -2, 0], [40, 6, -14]], TOE = 'M-20,-4 C-22,-26 22,-26 20,-4 L17,30 C14,42 -14,42 -17,30 Z', TAL = 'M-13,30 C-12,56 -6,70 4,84 C12,68 15,50 13,30 C6,24 -6,24 -13,30 Z';
      const PAWS = [[106, 314, -6], [326, 314, 4]], paw = (x, y, a, s) => g(`translate(${x} ${y}) rotate(${a})`, s);
      const toes = TOES.map(([x, y, a]) => g(`translate(${x} ${y}) rotate(${a})`, p(TAL, Y, 6, K) + p('M-13,30 C-12,56 -6,70 4,84 C0,66 -2,46 0,28 Z', YH) + p(TAL, 'none', 5, K) + p(TOE, R, 7, K) + p('M-14,-6 C-14,-18 8,-20 12,-12 C2,-12 -6,-6 -8,8 Z', RL) + ln('M-11,14 Q0,20 11,14', RD, 5))).join('');
      const headS = (c, w) => g(HT, [UP, LOW, HORN, BEARD].map(d => p(d, c, w, c)).join('') + ln(WH1 + WH2, c, w * .8) + MANE.map(([x, y, a, s]) => g(`translate(${x} ${y}) rotate(${a}) scale(${s})`, p('M0,16 C28,18 58,10 84,-22 C70,-20 58,-20 50,-16 C60,-28 64,-40 64,-54 C44,-34 20,-22 -4,-18 Z', c, w, c))).join(''));
      const SC = Array.from({ length: 7 }, (_, i) => 64 + i * 62), wave = (x, y, r) => dot(x, y, r, W, 7, K) + dot(x, y, r * .8, BL) + dot(x, y, r * .62, W) + dot(x, y, r * .45, B) + dot(x, y, r * .25, W);
      const sil = (c, w) => p(BOWL, c, w, c) + p(neck, c, w, c) + PAWS.map(([x, y, a]) => paw(x, y, a, p(ARM, c, w, c))).join('') + FINS.map(v => { const [x, y] = off(v, -wn(v.t) - 14); return dot(x, y, 16, c, w, c); }).join('') + SC.map(x => dot(x, 350, 38, c, w, c)).join('') + headS(c, w * .88);
      const scales = (q, w, a0, a1) => q.map((v, i) => i % 3 ? '' : [a0, (a0 + a1) / 2, a1].map((a, j) => { const z = q[Math.min(q.length - 1, i + (j % 2) * 1.5 | 0)], [x, y] = off(z, a * w(z.t)), t = Math.atan2(v.ny, v.nx) * 180 / Math.PI - 90; return `<path transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(t)})" d="M-7,-9 Q8,0 -7,9" fill="none" stroke="${RD}" stroke-width="4.5"/>`; }).join('')).join('');
      const body = (id, q, w, shape) => p(shape, R, 13, K) + clip(id, shape, p(strip(q, w, -1.1, -.6), RL) + scales(q, w, -.7, .1) + p(strip(q, w, .34, 1.1), C) + p(strip(q, w, .74, 1.1), CD) + ln(edge(q, w, .34), K, 5) + q.map((v, i) => i % 4 ? '' : ln(`M${P(off(v, .34 * w(v.t)))} L${P(off(v, 1.05 * w(v.t)))}`, YD, 4)).join('')) + p(shape, 'none', 6, K);
      return box(-40, -104, 580, 698) + sil(K, 42) + sil(W, 28) + sil(K, 11)
        + FINS.map(fin).join('') + body('shn', NECK, wn, neck)
        // the head
        + g(HT, MANE.map(([x, y, a, s]) => flame(x, y, a, s, B, BL)).join('') + p(HORN, Y, 7, K) + ln('M26,-8 C16,-36 2,-54 -10,-66', YH, 6) + ln('M22,2 C2,-16 -18,-26 -36,-32', YD, 5)
          + p(BEARD, B, 7, K) + ln('M112,164 C108,182 102,192 98,198', BL, 5)
          + p('M90,110 L236,56 L214,130 L110,130 Z', '#5A0815', 6, K) + p('M110,120 C140,96 176,92 204,112 L200,126 H110 Z', RL)
          + p(LOW, R, 8, K) + clip('shj', LOW, p('M0,130 C60,160 130,168 222,140 V180 H0 Z', C) + p('M20,146 C80,170 140,170 210,154 V180 H20 Z', CD)) + p(LOW, 'none', 6, K)
          + [[196, 112, .8], [170, 118, .6], [146, 119, .6]].map(([x, y, s]) => p(`M${x - 9 * s},${y + 2} L${x + 2},${y - 28 * s} L${x + 10 * s},${y + 2} Z`, W, 4.5, K)).join('')
          + p(UP, R) + clip('shu', UP, p('M-10,30 C10,-4 44,-20 82,-18 C108,-14 120,0 134,12 C152,20 170,14 184,0 C202,-18 240,-14 250,12 L240,24 C226,4 206,6 194,18 C176,34 150,38 128,30 C110,18 96,6 76,6 C44,6 20,24 6,50 Z', RL) + p('M20,124 L96,112 C110,92 150,64 222,62 L250,50 V40 C190,44 140,52 104,80 C76,100 40,104 10,100 Z', RD) + ln('M196,4 C210,-4 226,0 234,10', RH, 6) + [[30, 60], [52, 72], [30, 84], [74, 84], [52, 96]].map(([x, y]) => ln(`M${x - 8},${y - 6} Q${x},${y + 8} ${x + 8},${y - 6}`, RD, 4.5)).join(''))
          + p('M20,120 L-10,40 C0,2 40,-18 82,-14 C104,-10 118,2 132,16 C150,24 170,18 184,4 C202,-14 236,-10 246,12 C256,34 244,56 222,62 C190,62 160,66 134,82 C118,92 106,100 96,112', 'none', 7, K)
          + [[216, 60, 1.05], [190, 62, .8], [166, 67, .75], [144, 76, .7]].map(([x, y, s]) => p(`M${x - 9 * s},${y - 3} L${x + 3},${y + 30 * s} L${x + 9 * s},${y - 3} Z`, W, 4.5, K)).join('')
          + p('M206,34 C210,20 226,20 230,32 C226,42 212,44 206,34 Z', K) + ln('M196,40 C188,28 192,14 204,10', RD, 5)
          // eye under a flaming brow
          + p('M86,36 C104,24 130,30 144,48 C126,58 100,58 86,36 Z', YH, 6, K) + dot(121, 42, 8.5, K) + dot(124, 38, 3, W)
          + p('M146,30 C126,8 96,6 74,22 C66,14 52,14 40,22 C46,2 66,-10 88,-8 C84,-16 78,-22 70,-26 C104,-28 138,-4 146,30 Z', Y, 6, K) + ln('M80,4 C100,0 118,6 130,16', YH, 5)
          + ln(WH1, K, 15) + ln(WH2, K, 15) + ln(WH1, Y, 7) + ln(WH2, Y, 7))
        + PAWS.map(([x, y, a]) => paw(x, y, a, p(ARM, R, 8, K) + p('M-24,40 C-32,10 -28,-8 -12,-18 C-2,-24 10,-24 18,-18 C-2,-12 -12,10 -10,40 Z', RL))).join('')
        // the sea: still water in half rounds, the name, and the stripes from the hem of a dragon robe
        + p(BOWL, N, 9, K) + clip('shw', BOWL, p('M235,440 H265 V590 H235 Z', R) + range(40, i => { const x = 7.5 + i * 15, c = [B, W, BD, BL, W, R][i % 6], s = k => p(`M${250 + k * x},450 C${250 + k * (x + 26)},486 ${250 + k * (x - 6)},520 ${250 + k * (x + 34)},590 H${250 + k * (x + 49)} C${250 + k * (x + 9)},520 ${250 + k * (x + 41)},486 ${250 + k * (x + 15)},450 Z`, c); return s(1) + s(-1); }))
        + p(FIELD, B, 8, K) + clip('shf', FIELD, p('M0,430 C120,456 380,456 500,430 V560 H0 Z', BD) ) + SC.map(x => wave(x, 350, 38)).join('') + clip('shg', 'M44,300 H456 C459,392 470,428 490,464 H10 C30,428 41,392 44,350 Z', range(9, i => wave(2 + i * 62, 384, 38))) + ln('M44,372 C40,410 28,440 14,462 M456,372 C460,410 472,440 486,462', K, 8)
        + PAWS.map(([x, y, a]) => paw(x, y, a, toes)).join('')
        + text(250, 501, 116, BD, CJ, '上海', halo(K, 20) + ' font-weight="700"') + text(250, 495, 116, W, CJ, '上海', halo(K, 18) + ' font-weight="700"'); } };

  // ---------- All-Star Game 2000: a tejo target ----------
  out['allstar_2000.png'] = { colors: ['#E8336D', '#F6B92E', '#A9683A', '#22305E'],
    about: 'Bogotá hosts the 2000 All-Star Game, and the invitation is a game of tejo. Players throw a heavy metal puck, the tejo, at a box of clay. In the middle is a metal ring, the bocín, and around it are the mechas, folded triangles of paper with gunpowder inside. Hit one and it goes off, for three points. Land inside the ring and it is six. Do both with one throw and it is a moñona, nine, which is what this is: the tejo is home and the powder is burning. The game goes back to the Muisca, whose country this was, and is also called turmequé, after a town to the northeast. On September 4, 2000, Law 613 makes it the national sport of Colombia. Five mechas are set around the ring here, for the star.',
    svg: () => { const K = '#1B0F17', M = '#E8336D', ML = '#FF86A8', MH = '#FFD0DC', MD = '#A3134A', MX = '#6E0A33', Y = '#F9B92B', YH = '#FFF1B4', O = '#F0701E', OD = '#B53A12', C = '#B06C3C', CL = '#D2925C', CD = '#7D4522', CX = '#552C15', S = '#B9C3CE', SL = '#E6ECF1', SD = '#77848F', SX = '#48535E', N = '#22305E', W = '#FFFFFF', FN = 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif';
      const c = 250, q = (r, a) => at(c, c, r, a), A = [-90, -18, 54, 126, 198];
      const burst = (n, r0, r1, o, j = 0) => poly(Array.from({ length: n * 2 }, (_, i) => q(i % 2 ? r0 : r1 - (i % 4 ? j : 0), o + i * 180 / n)));
      const FIRE = burst(20, 196, 252, -90, 26), FIRE2 = burst(20, 182, 226, -90, 22);
      const clay = poly(Array.from({ length: 60 }, (_, i) => q(198 + 6 * Math.sin(i * 2.1) + 5 * Math.sin(i * 3.7), i * 6)));
      // one mecha: a folded triangle of paper, its corners tucked over
      const TRI = 'M0,-292 L82,-134 Q0,-104 -82,-134 Z';
      const mecha = a => `<g transform="translate(250 250) rotate(${a + 90})">` + p(TRI, M, 10, K) + clip('bgm' + (a + 90), TRI, `<ellipse cx="6" cy="-160" rx="44" ry="50" fill="${ML}"/><ellipse cx="12" cy="-152" rx="42" ry="48" fill="${M}"/>` + p('M0,-300 L90,-126 L60,-110 Q34,-190 -14,-262 Z', MD) + ln('M52,-120 Q32,-190 -14,-262', MX, 5) + p('M0,-300 L-90,-126 L-72,-120 L-4,-256 Z', ML) + p('M0,-296 L-24,-246 Q4,-232 24,-246 Z', MH) + p('M4,-296 L24,-246 Q14,-239 4,-238 Z', ML) + ln('M-24,-246 Q4,-232 24,-246', MX, 5) + ln('M-52,-150 L-30,-196 M-34,-138 L-20,-168', MH, 5) + ln('M46,-190 L62,-152', MX, 4)) + p(TRI, 'none', 8, K) + '</g>';
      const sil = (col, w) => p(FIRE, col, w, col) + A.map(a => `<g transform="translate(250 250) rotate(${a + 90})">${p(TRI, col, w, col)}</g>`).join('');
      const T = (id, t, s, w) => (dy, f, e = '') => g(`translate(0 ${dy})`, onPath(id, s, f, 'Rockwell, DejaVu Serif, serif', t, w, ' font-weight="800"' + e)), J = T('bga', 'JUEGO DE ESTRELLAS', 45, 400), B = T('bgb', 'BOGOTÁ', 43, 168);
      return `<defs><path id="bga" d="M${P(q(117, 172))} A117,117 0 1 1 ${P(q(117, 8))}"/><path id="bgb" d="M${P(q(145, 150))} A145,145 0 0 0 ${P(q(145, 30))}"/><linearGradient id="bgs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${W}"/><stop offset=".4" stop-color="${SL}"/><stop offset=".62" stop-color="${S}"/><stop offset="1" stop-color="${SD}"/></linearGradient></defs>` + box(-54, -58, 608, 566)
        + sil(K, 44) + sil(W, 30) + sil(K, 12)
        // the gunpowder goes off
        + p(FIRE, O, 9, K) + p(FIRE2, Y) + p(burst(20, 172, 206, -90, 14), YH)
        // the clay
        + p(clay, C, 0) + clip('bgc', clay, range(46, i => { const a = i * 137.5, r = 150 + (i * 29) % 48, [x, y] = q(r, a); return p(`M${n1(x - 12)},${n1(y)} q10,-9 24,-2 q-8,9 -24,2 Z`, i % 3 ? CD : CL); }))
        + A.map(mecha).join('')
        // the bocín, the ring they are laid on
        + dot(c, c + 5, 158, K) + dot(c, c, 156, SX, 9, K) + dot(c, c, 152, 'url(#bgs)') + dot(c, c, 146, 'none', 4, SD) + dot(c, c, 104, SX) + dot(c, c, 98, CX, 7, K)
        + clip('bgi', `M${c - 96},${c} a96,96 0 1 0 192,0 a96,96 0 1 0 -192,0 Z`, p('M140,250 a110,110 0 0 0 220,0 a104,100 0 0 1 -220,0 Z', C) + p('M150,290 C190,350 310,350 350,290 L340,360 H160 Z', CL))
        + J(0, N) + B(0, N)
        // the tejo, home
        + `<g transform="rotate(-10 250 250)">` + `<ellipse cx="250" cy="262" rx="82" ry="78" fill="${K}"/><ellipse cx="250" cy="250" rx="80" ry="76" fill="${SX}" stroke="${K}" stroke-width="7"/><ellipse cx="248" cy="243" rx="74" ry="66" fill="url(#bgs)"/><ellipse cx="248" cy="243" rx="60" ry="52" fill="none" stroke="${SD}" stroke-width="5"/>` + text(248, 264, 58, N, 'Rockwell, DejaVu Serif, serif', '2000', fit(112) + ' font-weight="800"') + '</g>'; } };

  return out;
};
