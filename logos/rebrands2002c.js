// 2002: Belo Horizonte (a river figurehead with the club's name on its teeth) and Suva (the iguana threaded through the city's
// letters), with the 1992 World Baseball Classic in Hamburg (the Chilehaus). `data-edge` marks what the renderer trims to.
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
  const fit = w => ` textLength="${n1(w)}" lengthAdjust="spacingAndGlyphs"`;
  const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${n1(x)}" y="${n1(y)}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
  const onPath = (id, size, fill, fam, t, w, extra = '') => `<text font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}><textPath href="#${id}" startOffset="50%" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text>`;
  const g = (tr, s) => `<g transform="${tr}">${s}</g>`;
  const mirror = s => g('translate(500 0) scale(-1 1)', s);
  const both = s => s + mirror(s);
  const P = q => q.map(n1).join(',');
  const poly = q => 'M' + q.map(P).join(' L') + ' Z';
  // Catmull-Rom through the points: [x, y, normal x, normal y]
  const spline = (pts, n = 14) => { const r = [], at = i => pts[Math.max(0, Math.min(pts.length - 1, i))];
    for (let i = 0; i < pts.length - 1; i++) for (let j = 0; j < n + (i === pts.length - 2 ? 1 : 0); j++) { const t = j / n, [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
      const f = k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3);
      const v = k => .5 * ((c[k] - a[k]) + 2 * (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t + 3 * (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t), dx = v(0), dy = v(1), l = Math.hypot(dx, dy) || 1;
      r.push([f(0), f(1), -dy / l, dx / l]); }
    return r; };

  // ---------- Belo Horizonte: a carranca with the name on its teeth ----------
  out['belo_horizonte_mineiros_2002.png'] = { colors: ['#C8102E', '#FFFFFF'],
    about: "A carranca bares its teeth, and there are eight of them, one for each letter. Carrancas are the carved wooden heads that rode on the bows of the cargo boats of the São Francisco, the great river that rises in the hills of Minas Gerais. They had the look of a lion, a horse's or a man's features and a heavy mane, and red and black are still among the commonest colors for them, which are the club's. The first books to mention them came out in 1888. They began as a way to tell one trader's boat from another, and then people came to trust them to scare off evil spirits, and to groan three times when the boat was about to sink. Pirapora, on the river north of Belo Horizonte, is one of the towns that still carves them.",
    svg: () => { const R = '#C8102E', RL = '#EC4A55', RH = '#FF8C8A', RD = '#8C0A20', RX = '#5C0615', K = '#120C0E', K2 = '#2E2427', K3 = '#5B4C50', W = '#FFFFFF', T2 = '#D9CFC6', FN = 'Rockwell Extra Bold, Rockwell, serif', FT = 'Impact, Arial Black, sans-serif';
      const MANE = 'M250,14 C276,-4 322,2 336,30 C366,14 408,34 412,70 C446,72 470,106 462,142 C492,160 504,204 484,236 C508,264 508,312 480,336 C492,370 474,408 440,416 C432,446 404,466 372,460 C350,482 300,492 250,492 Z';
      const EAR = 'M352,112 C372,70 414,38 462,30 C466,78 446,126 404,156 Z';
      const FACE = 'M250,92 C318,88 372,112 388,166 C402,196 398,226 412,256 C436,274 440,318 428,352 C412,410 346,444 250,446 Z';
      const MOUTH = 'M92,304 C150,276 350,276 408,304 C426,322 424,360 404,382 C360,416 140,416 96,382 C76,360 74,322 92,304 Z';
      const sil = (c, w) => both(p(MANE, c, w, c) + p(EAR, c, w, c));
      const lock = ([a, b, c, d, e, f], w) => { const q = [e - a, f - b], l = Math.hypot(...q), nx = -q[1] / l * w, ny = q[0] / l * w; return p(`M${a},${b} Q${n1(c + nx)},${n1(d + ny)} ${e},${f} Q${n1(c - nx)},${n1(d - ny)} ${a},${b} Z`, K2, 5, K2) + ln(`M${a},${b} Q${n1(c + nx * .5)},${n1(d + ny * .5)} ${e},${f}`, '#8A787C', 4); };
      // the eight teeth: along a shallow arch
      const N = 8, x0 = 117, x1 = 383, ty = x => 288 + ((x - 250) / 158) ** 2 * 14;
      const tooth = i => { const a = x0 + (x1 - x0) / N * i, b = a + (x1 - x0) / N, h = 84 - Math.abs(i - 3.5) * 4; return [a, b, h]; };
      const teeth = range(N, i => { const [a, b, h] = tooth(i), t = (a + b) / 2; return p(`M${n1(a + 1)},${n1(ty(a) - 8)} L${n1(b - 1)},${n1(ty(b) - 8)} L${n1(b - 1)},${n1(ty(b) + h - 12)} Q${n1(b - 2)},${n1(ty(b) + h)} ${n1(b - 13)},${n1(ty(b) + h)} L${n1(a + 13)},${n1(ty(a) + h)} Q${n1(a + 2)},${n1(ty(a) + h)} ${n1(a + 1)},${n1(ty(a) + h - 12)} Z`, W, 5, K) + ln(`M${n1(a + 8)},${n1(ty(t) + h - 7)} H${n1(b - 8)}`, T2, 5); });
      const name = range(N, i => { const [a, b, h] = tooth(i), t = (a + b) / 2, L = 'MINEIROS'[i], w = L === 'I' ? 11 : L === 'M' ? 25 : 21; return text(t, ty(t) + h - 15, 64, K, FT, L, fit(w)); });
      const low = range(9, i => { const a = 122 + i * 28.5, y = 400 - ((a + 14 - 250) / 150) ** 2 * 20; return p(`M${n1(a)},${n1(y + 12)} L${n1(a + 2)},${n1(y - 4)} Q${n1(a + 14)},${n1(y - 14)} ${n1(a + 26)},${n1(y - 4)} L${n1(a + 28)},${n1(y + 12)} Z`, W, 5, K); });
      const fang = p('M394,398 C420,392 430,352 414,300 C402,326 390,340 380,346 C376,368 380,388 394,398 Z', W, 6, K) + ln('M404,384 C416,368 418,346 413,326', T2, 5);
      return box(-14, -20, 528, 532) + sil(K, 40) + sil(W, 27) + sil(K, 12)
        + both(p(MANE, K)
          + [[264, 26, 290, 50, 282, 84], [300, 24, 330, 54, 316, 90], [366, 36, 352, 62, 346, 98], [442, 98, 436, 132, 402, 160], [460, 146, 440, 172, 410, 176], [474, 188, 450, 206, 412, 198], [476, 238, 446, 236, 416, 222], [496, 276, 462, 268, 432, 244], [474, 330, 462, 300, 440, 270], [476, 372, 452, 340, 446, 300], [430, 404, 450, 370, 442, 334], [410, 440, 436, 420, 436, 384], [372, 446, 404, 436, 418, 408]].map(d => lock(d, 13)).join('')
          + p(EAR, R, 9, K) + p('M384,114 C402,86 424,66 446,56 C444,86 430,112 402,134 Z', RX) + ln('M368,106 C388,74 414,56 440,46', RL, 7))
        + both(p(FACE, R, 0)) + both(ln('M250,92 C318,88 372,112 388,166 C402,196 398,226 412,256 C436,274 440,318 428,352 C412,410 346,444 250,446', K, 11))
        + both(
          // carved planes: light on the brow and cheeks, shade under them, gouge marks
          p('M250,99 C308,96 354,114 372,150 C340,128 296,122 250,128 Z', RL) + p('M400,262 C424,284 430,316 420,346 C412,326 402,306 384,290 Z', RL) + p('M412,362 C390,410 330,434 250,438 V416 C330,414 384,394 412,362 Z', RD)
          + p('M384,190 C392,214 394,240 404,258 C390,268 372,272 356,268 C378,248 386,220 384,190 Z', RD)
         
          + [[340, 424, 362, 414], [296, 432, 320, 429], [376, 407, 392, 394]].map(([a, b, c, d]) => ln(`M${a},${b} L${c},${d}`, RX, 5)).join('')
          // white paint, as on the boats: strokes on the forehead and whiskers on the cheek
          + ln('M264,112 L272,140 M288,112 L294,136 M312,116 L314,136', W, 7) + ln('M404,236 L388,240 M410,252 L390,254', W, 6)
          // eyes
          + p('M284,190 C296,160 344,150 376,178 C382,206 360,234 324,234 C298,232 284,216 284,190 Z', RX, 0) + p('M290,192 C302,164 344,158 370,182 C374,204 354,226 324,226 C302,224 290,212 290,192 Z', W, 8, K) + dot(326, 194, 19, R, 6, K) + dot(326, 194, 8, K) + dot(333, 187, 4.5, W)
          // brow
          + p('M256,186 C270,150 306,130 346,134 C372,136 394,150 402,172 C376,160 344,158 318,166 C296,172 284,184 276,202 Z', K, 7, K) + ln('M284,168 C302,152 330,146 358,150', K3, 6)
          // cheek fold
          + ln('M296,248 C330,246 372,254 400,280', K, 9) + ln('M302,257 C332,256 366,263 390,284', RD, 6))
        // nose
        + p('M224,176 C232,190 230,214 218,226 C194,230 186,252 200,266 C222,276 278,276 300,266 C314,252 306,230 282,226 C270,214 268,190 276,176 Z', R, 9, K) + p('M240,182 C246,200 244,222 238,236 H262 C256,222 254,200 260,182 Z', RL) + ln('M250,190 V226', RH, 6)
        + both(p('M268,254 C272,240 294,240 296,254 C290,264 274,264 268,254 Z', K) + ln('M278,234 C290,234 298,240 300,248', RL, 5))
        // mouth
        + p(MOUTH, RX, 12, K) + clip('bhm', MOUTH, p('M130,420 C170,360 330,360 370,420 Z', RL) + low + teeth) + name + both(g('translate(7 0)', fang)) + p(MOUTH, 'none', 0)
        + ln('M92,304 C150,276 350,276 408,304', K, 13) + ln('M108,290 C164,268 336,268 392,290', RL, 6)
        // the city, cut in the neck
        + `<path id="bhc" d="M96,440 C170,486 330,486 404,440" fill="none"/>` + `<text font-family="${FN}" font-size="26" fill="${W}" text-anchor="middle" letter-spacing="2.5"><textPath href="#bhc" startOffset="50%">BELO HORIZONTE</textPath></text>`; } };

  // ---------- Suva: the iguana threaded through the letters ----------
  out['suva_iguanas_2002.png'] = { colors: ['#2E9E44', '#68BFE5'],
    about: "The iguana of 1980 lay round its leaf. In 2002 it climbs through the name of the city, behind the S, over the U, up through the V, and looks out over the A. The new colors on its flanks are real: on Viti Levu, the big island that Suva stands on, the male banded iguana is bright green with light blue bands, while the females have few or none. When another male comes near he bobs his head in quick bursts, opens the fan of skin at his throat and lifts the crest on his back. The letters carry rows of triangles, for the patterns on masi, the bark cloth in the club's first badge.",
    svg: () => { const G = '#2E9E44', GL = '#72C94F', GH = '#B9E77F', GD = '#1A7034', GX = '#0E4722', K = '#0C2230', W = '#FFFFFF', S = '#68BFE5', SL = '#B5E4F7', SD = '#2C86B4', SX = '#175878', O = '#F2A32C', FN = 'Franklin Gothic Heavy, Arial Black, sans-serif', FS = 'Showcard Gothic, Cooper Black, serif';
      // the letters, as solid shapes of their own
      const tall = d => d.replace(/([MLC ])(-?\d+),(\d+)/g, (_, c, x, y) => c + x + ',' + n1(184 + (y - 184) * 1.24)).replace(/V(\d+)/g, (_, y) => 'V' + n1(184 + (y - 184) * 1.24));
      const LS = 'M128,196 L122,240 C104,228 78,228 76,242 C74,262 140,254 138,326 C136,392 62,408 14,376 L22,324 C44,344 78,346 78,330 C78,308 12,318 14,250 C16,182 88,172 128,196 Z';
      const LU = 'M152,188 H214 V318 C214,346 242,346 242,318 V184 H304 V320 C304,418 152,418 152,322 Z'.replace(/304/g, '300').replace(/242/g, '240');
      const LV = 'M306,184 H370 L388,302 L406,184 H468 L424,396 H352 Z'.replace('M306', 'M308');
      const LA = 'M480,184 H548 L594,396 H530 L526,366 H500 L496,396 H432 Z M513,262 L505,322 H521 Z';
      const LET = [LS, LU, LV, LA].map(tall);
      const pts = [[-22, 372], [-26, 400], [-54, 402], [-66, 366], [-42, 326], [0, 314], [50, 326], [110, 322], [170, 306], [226, 304], [282, 310], [334, 290], [372, 240], [388, 176], [394, 126], [420, 92]];
      const Q = spline(pts, 12), m = Q.length - 1, wd = i => { const u = i / m; return u < .5 ? 5 + 27 * (u / .5) ** .9 : u < .74 ? 32 + 11 * Math.sin((u - .5) / .24 * Math.PI / 2) : 43 - (u - .74) / .26 * 5; };
      const off = (i, k) => { const q = Q[Math.max(0, Math.min(m, i))], w = wd(i); return [q[0] + q[2] * w * k, q[1] + q[3] * w * k]; };
      const all = Array.from({ length: m + 1 }, (_, i) => i), BODY = poly([...all.map(i => off(i, -1)), ...all.slice().reverse().map(i => off(i, 1))]);
      const strip = (a, b, k1, k2) => { const r = all.slice(a, b); return poly([...r.map(i => off(i, k1)), ...r.reverse().map(i => off(i, k2))]); };
      const spines = range(26, j => { const i = 74 + j * 4; if (i > m - 4) return ''; const h = 12 + 16 * Math.min(1, j / 14), q = Q[i], a = off(i - 2, -.85), b = off(i + 3, -.85), w = wd(i) + h; return p(poly([a, [q[0] - q[2] * w - (Q[i + 1][0] - q[0]) * 1.5, q[1] - q[3] * w - (Q[i + 1][1] - q[1]) * 1.5], b]), GH, 6, K); });
      const band = i => { const d = 'M' + [-1.05, -.5, 0, .5, 1.05].map((k, j) => P(off(i + [0, 2, 3, 2, 0][j], k))).join(' L'), w = wd(i) * .34; return ln(d, GX, w + 7) + ln(d, S, w) + ln(d, SL, w * .35); };
      const HEAD = 'M372,120 C366,72 396,34 444,30 C492,24 548,48 580,82 C592,96 590,114 574,122 C540,136 500,140 470,148 C446,176 388,170 372,120 Z';
      const DEW = 'M392,140 C384,176 404,206 440,206 C462,196 474,172 478,142 Z';
      const HC = [[396, 52, 380, 14, 416, 38], [418, 40, 410, 0, 440, 31], [376, 78, 346, 46, 392, 56], [370, 108, 332, 88, 374, 82]].map(([a, b, c, d, e, f]) => `M${a},${b} L${c},${d} L${e},${f} Z`);
      const TOP = 'M-20,414 H520 V468 H-20 Z';
      const word = (c, w) => text(272, 520, 74, c, FN, 'IGUANAS', fit(400) + (w ? halo(c, w) : ''));
      const leg = (d, tx, ty, r) => { const toes = [-46, -16, 14, 46].map((a, i) => { const l = i % 3 ? 40 : 32, z = (a + r) * Math.PI / 180; return `M${tx},${ty} L${n1(tx + l * Math.cos(z))},${n1(ty + l * Math.sin(z))}`; }).join(' '); return [w => ln(d, w[0], w[1]) + ln(toes, w[0], w[2]), () => ln(d, K, 36) + ln(toes, K, 21) + ln(d, G, 23) + ln(toes, G, 10) + ln(d, GL, 7, ' transform="translate(-3 -5)"')]; };
      const F1 = leg('M402,150 C430,160 446,176 452,196', 456, 204, 80), F2 = leg('M238,276 C264,250 280,232 270,208', 266, 194, -75);
      const sil = (c, w) => LET.map(d => p(d, c, w, c)).join('') + g('translate(9 11)', LET.map(d => p(d, c, w, c)).join('')) + p(BODY, c, w, c) + p(HEAD, c, w, c) + p(DEW, c, w, c) + HC.map(d => p(d, c, w, c)).join('') + range(20, j => { const i = 98 + j * 4, q = Q[Math.min(m, i)], r = wd(Math.min(m, i)) + 14; return dot(q[0] - q[2] * r, q[1] - q[3] * r, w / 2 + 3, c); }) + word(c, w);
      // printed like masi: rows of triangles and diamonds
      const masi = range(5, r => range(22, i => { const x = -10 + i * 29, y = 200 + r * 54; return p(`M${x - 13},${y + 22} L${x},${y} L${x + 13},${y + 22} Z M${x - 13},${y + 28} H${x + 13} L${x},${y + 50} Z`, r % 2 ? SD : '#8FD3EF', 0, 'none', ' opacity=".75"'); }));
      const letter = (d, i) => g('translate(8 10)', p(d, SX, 12, K)) + p(d, S, 12, K) + clip('suvl' + i, d, p('M0,160 H620 V470 H0 Z', S) + p('M-20,316 H620 V470 H-20 Z', '#4BA9D4') + masi + p('M-20,178 H620 V192 H-20 Z', SL)) + p(d, 'none', 6, K, ' fill-rule="evenodd"') + (i === 3 ? p(tall('M513,262 L505,322 H521 Z'), SX, 6, K) : '');
      return box(-98, -22, 716, 580) + sil(K, 42) + sil(W, 29) + sil(K, 13)
        + letter(LET[1], 1)
        + spines + p(BODY, G, 12, K) + clip('suvy', BODY, p(BODY, G) + p(strip(0, m, .35, 1.2), GH) + p(strip(0, m, -1.2, -.55), GD) + range(60, j => { const q = off(70 + j * 2, ((j * 5) % 7) / 7 - .6); return dot(q[0], q[1], 2.8, GX); }) + [22, 34, 46, 58, 70, 82, 95, 108, 122, 137, 151, 164].map(band).join('')) + p(BODY, 'none', 6, K)
        + letter(LET[0], 0) + letter(LET[2], 2) + letter(LET[3], 3)
        + F2[1]()
        // throat fan, head
        + p(DEW, GH, 9, K) + ln('M410,160 C410,180 420,192 436,196 M428,160 C428,174 434,182 444,186 M446,158 C446,166 450,172 456,174', GD, 5)
        + F1[1]() + HC.map(d => p(d, GH, 7, K)).join('') + p(HEAD, G, 11, K)
        + clip('suvh', HEAD, p('M360,112 C420,130 520,118 590,100 V180 H360 Z', GH) + p('M366,40 C420,10 520,24 586,84 C540,58 470,48 420,62 C396,70 384,92 380,116 Z', GL) + [[404, 82], [420, 74], [414, 98], [398, 104], [500, 66], [518, 72], [536, 80], [486, 60]].map(([x, y]) => dot(x, y, 4, GD)).join(''))
        + ln('M580,104 C540,114 494,112 456,122 C446,126 440,134 442,142', K, 7) + dot(408, 122, 13, GL, 6, K) + dot(408, 122, 4, GX)
        + dot(462, 80, 21, GX, 0) + dot(462, 80, 16, O, 6, K) + p('M462,68 C467,76 467,84 462,92 C457,84 457,76 462,68 Z', K) + dot(468, 74, 4, W) + ln('M436,64 C452,50 476,50 492,66', K, 8) + p('M560,78 l12,4 l-4,7 l-11,-3 Z', K, 3, K)
        + word(K, 14) + word(W, 0); } };

  // ---------- The 1992 World Baseball Classic: the Chilehaus puts to sea ----------
  out['classic_1992.png'] = { colors: ['#8E3B2C', '#12263F', '#C1121F'],
    about: "Hamburg holds the Classic in March 1992, on the vote of 1986, and one of its office buildings has put to sea. The Chilehaus was built between 1922 and 1924 to a design by Fritz Höger, with about 4.8 million dark bricks, for Henry B. Sloman, who had made his fortune shipping saltpeter from Chile. Its two long fronts meet in a corner so sharp, under white decks that stick out like a ship's, that it is often compared to a bow. Here it is seen from the water it seems to be cutting, with the tournament's name along its two sides, and the wave it throws up has the red stitches of a baseball. It is the first Classic in Germany since Berlin in 1936, and the first since the country was made one again on October 3, 1990.",
    svg: () => { const B = '#9C4330', BL = '#C46A4C', BH = '#E79A74', BD = '#6B2A20', BX = '#41160F', K = '#0E1826', W = '#FFFFFF', N = '#12304F', NL = '#2E6C9C', NH = '#8CC4E0', GR = '#B9D3E2', GO = '#F2B632', R = '#C1121F', FN = 'Franklin Gothic Heavy, Arial Black, sans-serif';
      // one front of the building: u runs from the prow (0) to the far end (1), v from the roof (0) to the water (1)
      const F = (s, u, v) => { const x = 250 + s * (232 * u + 0), a = 104 + 108 * u ** .68, b = 416 - 40 * u; return [x, a + (b - a) * v]; };
      const quad = (s, u0, u1, v0, v1) => poly([F(s, u0, v0), F(s, u1, v0), F(s, u1, v1), F(s, u0, v1)]);
      const strip = (s, v0, v1, n = 10) => { const u = Array.from({ length: n + 1 }, (_, i) => i / n); return poly([...u.map(k => F(s, k, v0)), ...u.reverse().map(k => F(s, k, v1))]); };
      const T10 = Array.from({ length: 11 }, (_, i) => i / 10), slab = (w, a, b, rise, k = .68) => s => poly([...T10.map(u => [250 + s * w * u, a + rise * u ** k]), ...T10.slice().reverse().map(u => [250 + s * w * u, b + (rise - (b - a) * .12) * u ** k])]);
      const TOP = slab(206, 10, 130, 112);
      const FRONT = s => strip(s, 0, 1);
      const ROOF = slab(226, -26, 8, 130), DECK = slab(248, 76, 114, 122);
      const WAVE = 'M250,372 C214,404 150,404 96,380 C56,362 18,372 -4,404 C20,402 34,410 38,424 L56,474 C110,536 390,536 444,474 L462,424 C466,410 480,402 504,404 C482,372 444,362 404,380 C350,404 286,404 250,372 Z';
      const sil = (c, w) => [-1, 1].map(s => [TOP(s), FRONT(s), ROOF(s), DECK(s)].map(d => p(d, c, w, c)).join('')).join('') + p(WAVE, c, w, c);
      const win = (s, u0, u1, v0, v1) => p(quad(s, u0, u1, v0, v1), s < 0 ? '#F6D98A' : GR, 3, K);
      const tw = (s, u0, u1, y0, h, k) => { const f = (u, t) => [250 + s * 206 * u, 10 + 112 * u ** .68 + (100 - 26 * u) * t]; return p(poly([f(u0, y0), f(u1, y0), f(u1, h), f(u0, h)]), k, 3, K); };
      // lettering laid on the wall, letter by letter, each with the wall's own slope and height
      const WT = { W: 1.35, M: 1.3, I: .55, L: .85, E: .85, S: .95, 1: .75 };
      const sign = (s, t, u0, u1, v0, v1, fill) => { const ws = [...t].map(c => WT[c] || 1), tot = ws.reduce((a, b) => a + b, 0); let k = 0; return [...t].map((c, i) => { const a = k / tot; k += ws[i]; const b = k / tot, U = q => s < 0 ? u1 + (u0 - u1) * q : u0 + (u1 - u0) * q, ua = U(a + .006), ub = U(b - .006), A = F(s, ua, v0), Bq = F(s, ub, v0), C = F(s, ua, v1), D = F(s, ub, v1), cx = (C[0] + D[0]) / 2, cy = (C[1] + D[1]) / 2, w = D[0] - C[0], h = ((C[1] - A[1]) + (D[1] - Bq[1])) / 2, sl = ((D[1] - C[1]) + (Bq[1] - A[1])) / 2 / w;
        return `<g transform="matrix(1 ${sl.toFixed(3)} 0 1 ${n1(cx)} ${n1(cy)})">${text(0, 0, n1(h / .715), fill, FN, c, fit(w - 3) + halo(K, 9))}</g>`; }).join('') + ''; };
      const front = s => { const id = s < 0 ? 'l' : 'r', base = s < 0 ? BL : B, dk = s < 0 ? B : BD, hi = s < 0 ? BH : BL;
        return p(TOP(s), dk, 8, K) + range(7, i => tw(s, .1 + i * .125, .18 + i * .125, .24, .62, s < 0 ? '#F6D98A' : GR))
          + p(ROOF(s), s < 0 ? '#DDE7EE' : '#A9BECC', 8, K) + ln('M' + T10.slice(0, 10).map(u => P([250 + s * 226 * u, -13 + 130 * u ** .68])).join(' L'), s < 0 ? W : GR, 5)
          + p(FRONT(s), base, 9, K) + clip('ch' + id, FRONT(s), range(34, i => ln('M' + Array.from({ length: 9 }, (_, j) => P(F(s, j / 8, i / 34))).join(' L'), dk, 2)) + range(17, i => { const u = i / 16; return p(quad(s, u - .008, u + .012, 0, 1), hi, 0) + p(quad(s, u + .012, u + .022, 0, 1), BX, 0); })
            + [0, 1].map(r => range(16, i => win(s, i / 16 + .018, i / 16 + .048, .13 + r * .145, .235 + r * .145))).join('')
            + p(strip(s, .42, .455), hi, 3, K) + p(strip(s, .455, .93), s < 0 ? BD : BX))
          + p(FRONT(s), 'none', 7, K) + p(DECK(s), s < 0 ? W : '#C3D3DE', 8, K) + range(12, i => { const u = (i + .8) / 12.4; return ln(`M${n1(250 + s * 248 * u)},${n1(84 + 122 * u ** .68)} v${n1(24 - 6 * u)}`, s < 0 ? '#9FB4C4' : '#6F8799', 4); }); };
      return box(-26, -62, 552, 596) + sil(K, 40) + sil(W, 27) + sil(K, 12)
        + front(1) + front(-1)
        + sign(-1, 'WORLD', .06, .97, .49, .67, W) + sign(-1, 'BASEBALL', .06, .97, .72, .88, GO) + sign(1, 'CLASSIC', .06, .97, .49, .67, W) + sign(1, '1992', .06, .97, .72, .88, GO)
        // the edge itself
        + p('M242,96 H258 V400 H242 Z', BH, 6, K) + range(17, i => ln(`M243,${112 + i * 17} L250,${118 + i * 17} L257,${112 + i * 17}`, BD, 4)) + p('M250,-38 L264,-12 V22 L250,8 L236,22 V-12 Z', W, 7, K) + p('M250,60 L266,88 V126 L250,112 L234,126 V88 Z', W, 7, K)
        // bow wave, stitched
        + p(WAVE, W, 10, K) + clip('chw', WAVE, p('M-10,436 C60,416 120,440 250,424 C380,440 440,416 510,436 V530 H-10 Z', N) + ln('M-10,436 C60,416 120,440 250,424 C380,440 440,416 510,436', NL, 9) + range(5, i => ln(`M${70 + i * 84},${462 + (i % 2) * 8} q14,-10 28,0`, NL, 6)) + both(p('M250,398 C300,424 380,420 440,396 C400,428 310,440 250,420 Z', NH)))
        + both(ln('M262,398 C300,418 366,410 412,392 C444,380 470,382 488,396', R, 5) + [[282, 407], [308, 412], [334, 412], [360, 408], [385, 401], [409, 393], [432, 386], [455, 384]].map(([x, y], i) => ln(`M${x - 6},${y - 10} L${x + 3},${y} L${x - 5},${y + 9}`, R, 4.5)).join(''))
        + text(250, 496, 60, W, FN, 'HAMBURG', fit(300) + halo(K, 8)); } };

  return out;
};
