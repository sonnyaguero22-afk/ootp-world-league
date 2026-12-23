// 2003: Berlin (the bear walks out through the ring), Santiago (a huaso behind the brim of his chupalla), Sydney (a waratah
// burning out of a charred log) and Knoxville (a firefly that writes the name in light). `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const oval = (x, y, a, b, fill, w = 0, stroke = 'none', extra = '') => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(a)}" ry="${n1(b)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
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
  const circ = (x, y, r) => `M${x - r},${y} A${r},${r} 0 1 1 ${x + r},${y} A${r},${r} 0 1 1 ${x - r},${y} Z`;
  const rad = a => a * Math.PI / 180;
  // a tapered tongue along the curve a, b, c: w is its greatest half width, k where along it that comes; lo and hi keep one side only
  const tongue = ([ax, ay, bx, by, cx, cy], w, k = .3, lo = -1, hi = 1) => { const L = [], R = []; for (let i = 0; i <= 12; i++) { const t = i / 12, u = 1 - t, x = u * u * ax + 2 * u * t * bx + t * t * cx, y = u * u * ay + 2 * u * t * by + t * t * cy; const dx = 2 * u * (bx - ax) + 2 * t * (cx - bx), dy = 2 * u * (by - ay) + 2 * t * (cy - by), l = Math.hypot(dx, dy) || 1, h = w * (t < k ? .62 + .38 * Math.sin(t / k * Math.PI / 2) : Math.max(0, Math.cos((t - k) / (1 - k) * Math.PI / 2)) ** .85); L.push([x - dy / l * h * hi, y + dx / l * h * hi]); R.push([x - dy / l * h * lo, y + dx / l * h * lo]); } return 'M' + [...L, ...R.reverse()].map(P).join(' L') + ' Z'; };

  // ---------- Berlin: the bear walks out through the ring ----------
  out['berlin_bears_2003.png'] = { colors: ['#7DC3D9', '#091F40'],
    about: "The bear walks out through the ring. Berlin's S-Bahn has a circle line of about 37 kilometers, and when the Wall went up in August 1961 it cut the circle in two. The last gap was closed in June 2002, more than twelve years after the Wall was opened, and trains could go all the way round again. So the club's new crest is a football club's round badge with a railway track for its rim. The bear has the red tongue and red claws of the city's arms, which West Berlin drew in 1954 and which have belonged to the whole city since 1990. He replaces the Freedom Bell, which the club had worn since 1967, when it hung in half a city.",
    svg: () => { const B = '#7DC3D9', BL = '#BFE4EF', BH = '#E8F6FA', BD = '#4A9BB8', N = '#091F40', N2 = '#16386A', N3 = '#2B5B96', K = '#050F20', W = '#FFFFFF', R = '#D8232A', RD = '#8F1219', FN = 'Franklin Gothic Heavy, Arial Black, sans-serif';
      const BODY = 'M60,300 C62,240 104,190 160,176 C200,166 226,174 256,162 C286,148 306,142 340,128 C372,120 388,124 402,122 L400,180 L420,268 C418,300 408,318 404,340 C402,372 424,394 452,402 C474,408 482,430 474,452 L372,456 C350,440 334,404 324,366 C308,346 280,342 246,352 C240,376 242,410 250,430 L252,470 H60 Z';
      const HEAD = 'M330,112 C344,96 362,92 374,94 C370,70 384,50 404,50 C424,50 434,66 430,84 C450,90 466,104 474,122 C492,126 512,134 526,146 C540,156 542,174 530,184 C520,192 500,194 482,196 L470,210 C482,222 500,228 514,228 C516,244 500,258 476,258 C452,258 432,250 418,240 C404,262 380,282 352,284 C320,250 316,160 330,112 Z';
      const PAWS = 'M366,430 C368,406 400,392 440,398 C476,402 496,424 490,452 C484,470 380,474 370,456 Z';
      const CL = [[386, 452], [412, 456], [440, 454], [466, 444]];
      const claws = CL.map(([x, y]) => p(`M${x - 8},${y + 4} L${x + 14},${y + 2} C${x + 22},${y + 16} ${x + 24},${y + 32} ${x + 18},${y + 46} C${x + 8},${y + 36} ${x - 6},${y + 24} ${x - 8},${y + 4} Z`, R, 6, K) + ln(`M${x + 8},${y + 16} Q${x + 14},${y + 24} ${x + 15},${y + 32}`, '#FF7A72', 4)).join('');
      const sil = (c, w) => dot(250, 262, 226, c, w, c) + p(HEAD, c, w, c) + p(PAWS, c, w, c) + CL.map(([x, y]) => ln(`M${x + 4},${y} l13,42`, c, w + 6)).join('');
      const ties = range(72, i => { const a = rad(i * 5), c = Math.cos(a), s = Math.sin(a); return ln(`M${n1(250 + c * 205)},${n1(262 + s * 205)} L${n1(250 + c * 223)},${n1(262 + s * 223)}`, BL, 5); });
      // a lock of fur: smooth along the curve on one side, combed into points on the other
      const lock = ([ax, ay, bx, by, cx, cy], n, a, l, c) => { const at = t => [(1 - t) ** 2 * ax + 2 * t * (1 - t) * bx + t * t * cx, (1 - t) ** 2 * ay + 2 * t * (1 - t) * by + t * t * cy]; let d = 'M' + P(at(0)) + range(12, i => ' L' + P(at((i + 1) / 12))); for (let i = n - 1; i >= 0; i--) { const e = at((i + .5) / n), k = l * (.62 + .38 * Math.sin((i + .7) / n * Math.PI)) * (i % 2 ? .78 : 1), f = at(i / n); d += ` L${n1(e[0] + Math.cos(rad(a)) * k)},${n1(e[1] + Math.sin(rad(a)) * k)} L${P([f[0] + Math.cos(rad(a)) * k * .36, f[1] + Math.sin(rad(a)) * k * .36])}`; } return p(d + ' Z', c); };
      const OUT = circ(250, 262, 136) + ' M306,60 H600 V520 H362 L326,456 L304,392 L300,300 Z';
      return box(4, 14, 556, 510) + sil(K, 40) + sil(W, 27) + sil(K, 11)
        // the rim: rails and ties, then the lettered ring
        + dot(250, 262, 228, N) + ties + `<circle cx="250" cy="262" r="219" fill="none" stroke="${W}" stroke-width="4"/><circle cx="250" cy="262" r="209" fill="none" stroke="${W}" stroke-width="4"/>`
        + dot(250, 262, 199, B, 6, K) + `<circle cx="250" cy="262" r="192" fill="none" stroke="${BL}" stroke-width="5"/>` + dot(250, 262, 139, BH, 7, K)
        + clip('beri', circ(250, 262, 136), range(6, i => p(`M${120 + i * 50},100 h25 v330 h-25 Z`, B)) + p('M100,400 C150,370 350,370 400,400 V440 H100 Z', BD))
        + `<path id="bera" d="M106,306 A150.6,150.6 0 0 1 290,117" fill="none"/>` + onPath('bera', 53, N, FN, 'BERLIN', 228)
        + `<path id="berb" d="M72,330 A190,190 0 0 0 326,436" fill="none"/>` + onPath('berb', 45, N, FN, 'BÄREN', 200)
        // the bear: his back half inside the ring, his front half through it
        + clip('berc', OUT, p(BODY, K, 26, K) + p(BODY, W, 15, W) + clip('berd', BODY,
          p(BODY, N) + p('M60,300 C62,226 104,170 166,150 C196,140 224,146 246,134 C276,112 316,100 350,112 L340,150 C300,136 270,150 244,166 C200,176 140,180 110,250 C98,280 96,320 100,340 Z', N2)
          + p('M330,366 C324,330 328,290 346,262 C376,290 398,300 416,296 C404,320 400,350 404,372 C390,400 380,420 376,460 C350,440 336,404 330,366 Z', N2)
          + lock([112, 226, 170, 172, 262, 176], 9, 118, 46, N3) + lock([250, 182, 300, 152, 350, 146], 6, 112, 62, N3) + lock([112, 296, 180, 236, 256, 250], 8, 112, 44, N3) + lock([262, 262, 300, 226, 340, 226], 5, 104, 58, N3) + lock([140, 356, 180, 316, 232, 322], 5, 104, 38, N3)
          + lock([344, 294, 372, 306, 404, 316], 4, 96, 60, N3) + lock([350, 366, 372, 368, 396, 362], 3, 84, 40, N3)
          + ln('M324,366 C318,330 322,292 338,266', K, 7)))
        // the paw on the ring
        + p(PAWS, W, 16, W) + claws + p(PAWS, N, 10, K) + p('M378,428 C384,410 420,402 450,408 C470,412 480,426 480,440 C466,424 440,418 414,420 C398,420 386,424 378,428 Z', N3) + ln('M402,436 C400,446 402,456 406,462 M430,434 C430,446 432,456 436,462 M458,432 C460,442 462,450 466,456', K, 6)
        // head
        + p(HEAD, 'none', 15, W) + `<clipPath id="berh"><path d="M250,136 H416 V250 C412,282 382,308 344,308 H300 Z"/></clipPath>` + p(BODY, N, 0, 'none', ' clip-path="url(#berh)"')
        + p(HEAD, N, 0) + ln('M352,284 C380,282 404,262 418,240 C432,250 452,258 476,258 C500,258 516,244 514,228 C500,228 482,222 470,210 L482,196 C500,194 520,192 530,184 C542,174 540,156 526,146 C512,134 492,126 474,122 C466,104 450,90 430,84 C434,66 424,50 404,50 C384,50 370,70 374,94', K, 10)
        + p('M432,196 C452,190 470,192 484,196 L470,212 C482,222 500,228 514,228 C512,244 498,252 480,252 C452,250 434,226 432,196 Z', RD, 7, K)
        + p('M452,216 C466,214 478,222 492,228 C506,232 522,232 530,246 C520,256 496,252 480,244 C466,238 454,230 452,216 Z', R, 6, K) + ln('M468,226 C484,234 498,240 514,242', '#FF7A72', 4)
        + p('M518,188 L510,212 L500,192 Z M476,196 L470,212 L462,196 Z', W, 5, K)
        + p('M434,198 C460,186 506,196 528,184 C540,176 540,160 528,150 C512,140 492,134 472,136 C452,146 438,170 434,198 Z', B, 0) + p('M448,184 C470,176 508,184 530,176 C526,190 500,192 482,196 C464,196 448,196 434,200 Z', BD) + p('M476,140 C492,140 508,146 518,152 C504,156 488,154 476,150 Z', BL)
        + ln('M434,200 C452,192 470,196 482,196 C500,194 520,192 530,184 C542,174 540,156 526,146 C512,134 492,126 474,122', K, 9)
        + p('M508,136 C524,136 542,148 540,162 C530,168 516,162 510,152 Z', K, 5, K) + ln('M518,143 Q528,146 532,152', '#6F86A8', 4)
        + ln('M476,166 h1 M490,172 h1 M476,178 h1 M462,172 h1', N, 5)
        // eye, brow, ear, cheek
        + p('M434,126 C446,118 460,122 466,134 C456,140 442,138 434,126 Z', W, 6, K) + dot(454, 130, 6, K) + ln('M424,116 C440,106 460,112 474,128', K, 9) + ln('M424,106 C440,98 456,102 466,112', N3, 6)
        + p('M386,92 C382,74 392,62 404,62 C416,62 422,72 420,84 C410,82 396,84 386,92 Z', BD, 6, K)
        + lock([420, 108, 398, 118, 372, 112], 4, 112, 44, N3) + lock([430, 138, 404, 152, 354, 150], 6, 108, 52, N3) + lock([426, 188, 396, 206, 348, 198], 6, 104, 54, N3) + lock([426, 128, 414, 138, 396, 136], 3, 110, 28, B) + lock([426, 180, 412, 192, 392, 192], 3, 106, 30, B); } };

  // ---------- Santiago: a huaso behind the brim of his chupalla ----------
  out['santiago_huasos_2003.png'] = { colors: ['#A51E2D', '#1F3A5F', '#FFFFFF'],
    about: "The huaso bows, and there is mostly hat. The chupalla is the straw hat of the Chilean horseman, worn with the chamanto, the striped woven mantle on his shoulders. Plaiting wheat straw is a living craft in O'Higgins and Ñuble, regions south of Santiago: the straw is cut, dried, dyed and plaited by hand into a braid, and the braid is made up into hats. Ninhue, in Ñuble, is known for it. In the 2003 crest the braid makes the rings of the badge, the brim carries the club's name and the ribbon the city's. All that is left of the man is his moustache, his smile and the hand on the brim.",
    svg: () => { const R = '#A51E2D', RL = '#D2434F', RD = '#6E0F1B', N = '#1F3A5F', ND = '#12243E', K = '#0D1626', W = '#FFFFFF', S = '#E9BF6A', SL = '#F8DE9C', SH = '#FFF1C8', SD = '#BE8838', SX = '#7E5220', F = '#C98A5B', FL = '#E5AE7E', FD = '#95572F', H = '#2A1A14', FN = 'Rockwell Extra Bold, Rockwell, serif';
      const BRIM = `M6,214 A244,200 0 1 1 494,214 A244,200 0 1 1 6,214 Z`;
      const SHO = 'M150,470 C104,482 60,500 40,540 C34,560 34,584 38,600 C100,640 180,652 250,652 C320,652 400,640 462,600 C466,584 466,560 460,540 C440,500 396,482 350,470 Z';
      const FACE = 'M158,360 C156,430 170,482 200,512 C226,534 274,534 300,512 C330,482 344,430 342,360 Z';
      const CROWN = 'M150,134 A100,62 0 0 1 350,134 L362,236 A112,74 0 0 1 138,236 Z';
      const fing = [[490, 140, 432, 128], [500, 170, 428, 162], [498, 201, 430, 197], [486, 229, 436, 230]];
      const ARM = 'M438,566 C484,520 518,410 536,262 L482,240 C476,340 444,440 396,490 Z';
      const hand = 'M480,126 C506,122 530,142 538,176 C544,214 538,248 518,262 C498,268 480,252 474,234 Z';
      const sil = (c, w) => p(BRIM, c, w, c) + p(SHO, c, w, c) + p(ARM, c, w, c) + p(hand, c, w, c);
      const plait = (cx, cy, rx, ry, w, i) => { const L = Math.PI * (rx + ry), n = Math.round(L / 15); return oval(cx, cy, rx, ry, 'none', w, i % 2 ? S : '#F0CD80') + oval(cx, cy, rx, ry, 'none', w - 2, i % 2 ? '#D9A64C' : S, ` stroke-dasharray="${(L / n * .56).toFixed(2)} ${(L / n * .44).toFixed(2)}" stroke-dashoffset="${i * 5}"`) + oval(cx, cy - .5, rx + w / 2, ry + w / 2, 'none', 2.4, SX); };
      const stripes = () => { const cols = [R, W, N, S, N, W, R, RD, R, RL, R, W, N, S]; let x = 0; return cols.map((c, i) => { const w = [30, 7, 16, 6, 16, 7, 22, 6, 12, 8, 20, 7, 18, 6][i], a = x; x += w; const t = q => 268 + q * 1.06, b = q => 262 + q * 1.42; return p(`M${n1(t(a))},470 L${n1(t(a + w))},470 L${n1(b(a + w))},660 L${n1(b(a))},660 Z`, c); }).join(''); };
      const motif = (x, y, s, c) => g(`translate(${x} ${y}) scale(${s})`, p('M0,-12 L9,0 L0,12 L-9,0 Z', c) + p('M0,-5 L4,0 L0,5 L-4,0 Z', RD));
      return box(-8, 0, 562, 666) + sil(K, 40) + sil(W, 27) + sil(K, 12)
        // the chamanto and shirt
        + p(SHO, R, 10, K) + clip('sgs', SHO, both(stripes() + range(6, i => motif(384 + i * 7, 500 + i * 26, 1, SL)) + range(6, i => motif(300 + i * 2, 506 + i * 26, .8, W)) + p('M250,640 C330,642 410,626 470,590 V670 H250 Z', ND) + range(12, i => ln(`M${256 + i * 19},${n1(650 - i * i * .36)} v26`, SL, 6))) + p('M250,470 L206,452 L196,520 L250,640 L304,520 L294,452 Z', W, 8, K) + ln('M250,560 V640', '#B9C6D6', 4) + dot(250, 588, 5, N) + dot(250, 612, 5, N))
        + p(SHO, 'none', 9, K)
        + p(ARM, W, 9, K) + ln('M516,300 C504,390 480,470 444,526', '#B9C6D6', 9) + p('M470,252 L542,272 L538,304 L466,284 Z', R, 8, K)
        // face under the brim
        + p(FACE, F, 10, K) + clip('sgf', FACE, p('M158,340 H342 V424 C300,446 200,446 158,424 Z', FD) + p('M160,430 C164,480 190,512 214,524 C190,480 184,450 184,430 Z', FD) + p('M284,452 C304,452 320,446 330,438 C326,470 314,494 296,508 C300,490 296,470 284,452 Z', FL) + p('M232,510 C240,502 260,502 268,510 C262,520 238,520 232,510 Z', FL))
        + p('M224,420 C220,436 226,446 238,446 C246,450 254,450 262,446 C274,446 280,436 276,420 Z', FL, 6, K)
        + p('M206,478 C228,488 272,488 294,478 C290,504 270,512 250,512 C230,512 210,504 206,478 Z', RD, 7, K) + p('M216,484 C236,491 264,491 284,484 C282,494 262,498 250,498 C238,498 218,494 216,484 Z', W)
        + both(p('M250,454 C268,440 298,446 314,462 C324,472 338,474 350,464 C348,488 326,498 304,492 C284,488 266,482 250,474 Z', H, 7, K) + ln('M262,460 C278,454 294,460 306,472 C314,480 324,484 334,482', '#6B4636', 5))
        // the hat
        + p(BRIM, S, 12, K) + clip('sgb', BRIM, range(14, i => plait(250, 214 + (13 - i) * .6, 118 + i * 9.8, 78 + i * 9.4, 9.6, i)) + oval(250, 262, 128, 80, SX, 0, 'none', ' opacity=".5"'))
        + p(BRIM, 'none', 9, K) + `<path d="M13,232 A238,194 0 0 0 487,232" fill="none" stroke="${SD}" stroke-width="7"/>`
        + p(CROWN, S, 10, K) + clip('sgc', CROWN, range(9, i => { const y = 134 + i * 13, r = 100 + i * 1.5, d = `M${250 - r - 4},${y} A${r},${62 + i} 0 0 0 ${250 + r + 4},${y}`; return ln(d, SX, 11) + ln(d, i % 2 ? '#D9A64C' : S, 9) + ln(d, SL, 7, ' stroke-dasharray="1 14"'); }) + p('M330,120 L380,120 V320 H300 C330,290 340,200 330,120 Z', SD, 0, 'none', ' opacity=".5"')
          + p('M130,190 A106,68 0 0 0 370,190 L376,240 A114,76 0 0 1 124,240 Z', N, 8, K) + ln('M128,200 A106,68 0 0 0 372,200', RL, 6) + ln('M126,234 A112,75 0 0 0 374,234', RL, 6))
        + p(CROWN, 'none', 9, K)
        + oval(250, 134, 100, 62, SL, 8, K) + range(8, i => plait(250, 134, 8 + i * 12, 4 + i * 7.6, 8, i + 1)) + oval(250, 134, 100, 62, 'none', 7, K) + ln('M168,112 A92,54 0 0 1 300,88', SH, 6)
        + `<path id="sga" d="M144,232 A108,70 0 0 0 356,232" fill="none"/>` + onPath('sga', 30, W, FN, 'SANTIAGO', 196)
        + `<path id="sgn" d="M36,268 A226,178 0 0 0 464,268" fill="none"/>` + onPath('sgn', 88, K, FN, 'HUASOS', 420, halo(K, 15)) + onPath('sgn', 88, R, FN, 'HUASOS', 420, halo(SH, 5))
        // the hand on the brim
        + p(hand, F, 9, K) + fing.map(([a, b, c, d]) => ln(`M${a},${b} L${c},${d}`, K, 38) + ln(`M${a},${b} L${c},${d}`, F, 24) + ln(`M${a - 4},${b - 6} L${c + 4},${d - 6}`, FL, 7) + p(`M${c - 9},${d - 7} h12 v14 h-12 Z`, '#F6D2B4', 0)).join('') + p('M492,134 C514,134 526,150 530,182 C534,214 528,240 514,253 C500,240 492,170 492,134 Z', F) + ln('M518,150 C526,172 528,200 524,226', FL, 6); } };

  // ---------- Sydney: a waratah burning out of a charred log ----------
  out['sydney_waratahs_2003.png'] = { colors: ['#B3122F', '#0F4F46'],
    about: "A waratah that burns. From Christmas Eve 2001 bushfires burned around Sydney and across New South Wales into January, took more than a hundred homes, and killed no one. Waratahs are made for this. Under the plant sits a woody swelling full of sleeping buds, the lignotuber, and when a fire has taken the stems, new ones come up from there. After one fire near Sydney botanists waited about nineteen months for the first flowers, so the bush that burned that Christmas could be expected to bloom again late in the club's 2003 season. In the crest the red bracts have become flames, the club's name glows in the charred wood, and the green shoots are already up.",
    svg: () => { const R = '#B3122F', RL = '#E2384A', RH = '#FF7F6E', RD = '#7A0A20', O = '#F2762E', Y = '#FFC94A', YH = '#FFEFA8', G = '#0F4F46', GL = '#2F8F6E', GH = '#7CCB8E', K = '#0A1614', C1 = '#1B2624', C2 = '#33413D', C3 = '#5A6B65', W = '#FFFFFF', FN = 'Bernard MT Condensed, Impact, serif';
      // a flame-shaped bract from the heart of the flower, bending upwards
      const cx = 250, cy = 268, T = ([a, L, up, w]) => { const c = Math.cos(rad(a)), s = Math.sin(rad(a)); return [[cx + c * 40, cy + s * 34, cx + c * L * .82, cy + s * L * .62, cx + c * L * .86 - Math.sign(n1(c)) * 6, cy + s * L * .72 - up], w]; };
      const back = [[-90, 250, 60, 40], [-68, 240, 66, 36], [-112, 240, 66, 36], [-46, 236, 80, 36], [-134, 236, 80, 36], [-25, 244, 104, 34], [-155, 244, 104, 34], [-4, 246, 110, 32], [-176, 246, 110, 32]];
      const front = [[34, 176, 62, 28], [146, 176, 62, 28], [10, 206, 78, 30], [170, 206, 78, 30], [-14, 218, 82, 32], [-166, 218, 82, 32], [-35, 212, 74, 32], [-145, 212, 74, 32], [-57, 190, 58, 30], [-123, 190, 58, 30]];
      const LOG = 'M36,362 C62,340 96,352 120,338 C160,346 200,334 250,340 C300,334 344,348 384,338 C410,350 446,342 466,364 C480,392 476,440 462,470 C434,486 396,474 356,486 C316,478 286,490 250,484 C206,492 172,478 140,486 C104,476 66,486 38,470 C22,440 22,390 36,362 Z';
      const leaves = [[[62, 356, 34, 330, 22, 286], 13], [[70, 352, 64, 318, 78, 282], 13], [[54, 360, 14, 350, -8, 322], 12]];
      const GAP = 'M84,352 L98,262 L150,290 L250,300 V352 Z';
      const DOME = 'M154,292 C140,214 176,120 250,104 C324,120 360,214 346,292 C326,330 174,330 154,292 Z';
      const sil = (c, w) => [...back, ...front].map(q => { const [t, h] = T(q); return p(tongue(t, h), c, w, c); }).join('') + p(LOG, c, w, c) + both(leaves.map(([t, h]) => p(tongue(t, h), c, w, c)).join('')) + p(DOME, c, w, c) + both(p(GAP, c, w, c)) + text(250, 524, 40, c, FN, 'SYDNEY', fit(150) + halo(c, w + 12));
      const flame = q => { const [t, h] = T(q); return p(tongue(t, h), O, 9, K) + p(tongue([t[0], t[1], t[2], t[3], t[4] + (t[0] - t[4]) * .08, t[5] + 14], h * .62), Y) + p(tongue([t[0], t[1], t[2], t[3], (t[4] + t[2]) / 2, (t[5] + t[3]) / 2], h * .28), YH); };
      const red = q => { const [t, h] = T(q), s = Math.sign(t[4] - 250) || 1; return p(tongue(t, h), R, 9, K) + p(tongue(t, h * .9, .3, s > 0 ? -1 : 0, s > 0 ? 0 : 1), RL) + p(tongue([(t[0] + t[2]) / 2, (t[1] + t[3]) / 2, t[2], t[3], t[4], t[5] + 4], h * .4, .4), O) + ln(`M${P(t.slice(0, 2))} Q${P(t.slice(2, 4))} ${n1(t[4] + (t[2] - t[4]) * .4)},${n1(t[5] + (t[3] - t[5]) * .4)}`, RD, 4); };
      // florets: hooked fingers with a gold knob, in rows from the top of the dome down
      const rows = [[126, 1, 0], [146, 3, 30], [170, 4, 50], [196, 5, 66], [224, 6, 78], [252, 6, 82], [280, 7, 88], [306, 6, 78]];
      const floret = (x, y, k, r) => p(tongue([x, y + 20, x + k * 13, y - 2, x + k * 7, y - 22 + r], 13, .55), r > 3 ? RL : R, 6, K) + ln(`M${n1(x - 3 + k * 2)},${n1(y + 10)} Q${n1(x + k * 10 - 3)},${n1(y - 2)} ${n1(x + k * 6)},${n1(y - 12)}`, RH, 4) + dot(x + k * 7, y - 16, 5.4, Y, 4, K);
      const cracks = 'M60,372 L92,364 L124,370 L152,360 M206,362 L236,354 L262,362 L296,354 M348,362 L380,368 L410,360 L442,372 M56,462 L74,466 L104,460 M396,462 L424,468 L446,460';
      const name = (c, e = '') => text(250, 456, 98, c, FN, 'WARATAHS', fit(388) + e);
      return box(-14, 6, 528, 548) + sil(K, 38) + sil(W, 26) + sil(K, 11)
        + both(p(GAP, K)) + back.map(flame).join('') + front.map(red).join('')
        + p(DOME, RD, 9, K) + rows.map(([y, n, w], r) => Array.from({ length: n }, (_, i) => n === 1 ? 0 : -1 + 2 * i / (n - 1)).sort((a, b) => Math.abs(b) - Math.abs(a)).map(u => floret(250 + u * w, y - u * u * 8, u * 1.1, r)).join('')).join('')
        // the log
        + both(leaves.map(([t, h]) => p(tongue(t, h), GL, 8, K) + p(tongue(t, h * .8, .3, 0, 1), GH) + ln(`M${P(t.slice(0, 2))} Q${P(t.slice(2, 4))} ${P([t[4], t[5] + 8])}`, G, 4)).join(''))
        + p(LOG, C1, 11, K) + clip('sylg', LOG, p('M20,330 H480 V372 C400,356 340,376 250,364 C160,376 100,356 20,372 Z', C2) + range(26, i => { const x = 28 + i * 18, y = 350 + (i * 37 % 19); return p(`M${x},${y} l12,-3 l3,18 l-13,5 Z M${x + 4},${y + 98} l11,-2 l2,16 l-13,3 Z`, i % 3 ? C2 : C3, 0); }) + ln(cracks, O, 8) + ln(cracks, Y, 3)) + p(LOG, 'none', 8, K)
        + name(K, halo(K, 20)) + name(O, halo(R, 9))
        + clip('syw', 'M20,300 H480 V424 C420,414 380,432 330,420 C280,410 230,432 180,420 C130,410 80,430 20,420 Z', name(Y)) + clip('syw2', 'M20,300 H480 V396 C420,404 380,392 330,400 C280,406 230,392 180,400 C130,406 80,394 20,402 Z', name(YH))
        + text(250, 524, 40, K, FN, 'SYDNEY', fit(150) + halo(K, 14)) + text(250, 524, 40, GH, FN, 'SYDNEY', fit(150)); } };

  // ---------- Knoxville: a firefly writes the name in light ----------
  out['knoxville_smokies_2003.png'] = { colors: ['#2F5D7C', '#E58A2B'],
    about: "A firefly writes the club's name in light. For about two weeks around the start of June, the males of Photinus carolinus flash together in the woods of the Great Smoky Mountains: a burst of four to eight flashes, then all of them dark at once. Scientists doubted that any firefly in the Western Hemisphere did this until 1993, when Lynn Faust of Knoxville told one of them about the light show she had watched every summer outside her family's cabin at Elkmont, and he came with a colleague to measure it. It is the club's first new mark since 1970. The bear has gone home; the blue ridges and the orange light have stayed.",
    svg: () => { const B = '#2F5D7C', BL = '#5B8FB0', BH = '#9CC4DA', BD = '#1D3F59', BX = '#122A3E', K = '#081520', W = '#FFFFFF', O = '#E58A2B', OD = '#A9551A', OL = '#FFB84D', Y = '#FFE27A', YH = '#FFF8D6', FN = 'Rockwell Extra Bold, Rockwell, serif';
      const SS = 'M170,276 C160,238 92,232 86,280 C82,326 166,318 164,366 C162,414 84,416 62,386 C52,428 130,452 330,440 C440,434 540,432 628,450';
      const MO = 'M196,352 Q206,334 214,350 L214,402 L214,374 C218,342 254,332 254,364 L254,402 L254,374 C258,342 294,332 294,364 L294,388 C296,404 308,402 316,390 M348,336 C326,336 314,352 314,370 C314,390 328,402 346,402 C366,402 378,388 378,368 C378,350 366,336 348,336 C362,350 388,352 402,336 C418,312 430,254 416,246 C402,242 404,280 404,300 L404,402 L404,374 C414,342 446,334 446,354 C446,370 422,376 406,376 C424,376 434,402 452,402 C466,402 476,380 480,340 L480,386 C482,404 498,404 510,390 C530,384 554,370 552,352 C550,332 518,332 516,364 C514,404 552,408 574,384 C590,366 596,346 600,328 C602,350 630,370 624,390 C620,406 598,406 586,396';
      const TR = 'M624,390 C650,372 672,340 662,300 C656,276 642,262 622,252';
      const LAND = 'M-6,372 C24,352 34,318 64,290 C84,262 108,236 146,226 C178,218 196,236 224,250 C250,232 280,214 316,214 C352,214 378,238 404,236 C440,206 500,190 548,214 C600,228 640,250 672,286 C704,316 716,350 734,372 C738,420 712,470 668,492 C560,526 176,526 66,492 C18,470 -10,420 -6,372 Z';
      const R1 = 'M-10,372 C34,352 44,300 100,262 C130,240 164,252 196,276 C230,300 262,262 316,246 C360,238 392,280 430,282 C480,262 520,250 560,264 C620,280 690,330 740,372 V540 H-10 Z';
      const R2 = 'M-10,400 C60,390 90,340 140,322 C190,310 220,350 270,336 C330,310 380,300 430,326 C480,346 540,300 600,318 C660,336 690,380 740,396 V540 H-10 Z';
      const lit = (d, k = 1) => ln(d, K, 40 * k) + ln(d, OD, 28 * k) + ln(d, O, 24 * k);
      const lit2 = (d, k = 1) => ln(d, OL, 16 * k) + ln(d, Y, 10 * k) + ln(d, YH, 5 * k);
      // the firefly is drawn head up around 0,0 and then turned
      const EL = 'M-4,-34 C-40,-52 -104,-46 -150,-8 C-160,4 -152,18 -136,18 C-92,20 -40,10 -4,-14 Z';
      const WG = 'M-6,-16 C-50,-10 -110,16 -132,60 C-136,74 -124,82 -110,78 C-66,66 -24,30 -4,4 Z';
      const AB = 'M-34,-20 C-40,20 -36,62 -24,92 C-16,112 16,112 24,92 C36,62 40,20 34,-20 Z';
      const PR = 'M0,-104 C30,-104 48,-80 48,-54 C48,-36 28,-26 0,-26 C-28,-26 -48,-36 -48,-54 C-48,-80 -30,-104 0,-104 Z';
      const m2 = s => s + g('scale(-1 1)', s);
      const FLY = 'translate(566 150) rotate(-30)';
      const ANT = 'M-10,-116 C-20,-142 -44,-156 -70,-154';
      const fly = (c, w) => g(FLY, m2(p(EL, c, w, c) + p(WG, c, w, c) + ln(ANT, c, w + 6)) + p(AB, c, w, c) + p(PR, c, w, c) + oval(0, -106, 26, 20, c, w, c) + dot(0, 78, 88, c, w - 8, c));
      const rays = range(9, i => { const a = rad(20 + i * 17.5), c = Math.cos(a), s = Math.sin(a), r2 = i % 2 ? 78 : 92; return p(`M${n1(c * 52 - s * 6)},${n1(78 + s * 52 + c * 6)} L${n1(c * r2)},${n1(78 + s * r2)} L${n1(c * 52 + s * 6)},${n1(78 + s * 52 - c * 6)} Z`, Y, 0); });
      const sil = (c, w) => p(LAND, c, w, c) + fly(c, w) + ln(TR, c, w + 34);
      return box(-32, -20, 792, 556) + sil(K, 46) + sil(W, 31) + sil(K, 13)
        // ridges with haze between them
        + clip('knl', LAND, p(LAND, BH) + p(R1, BL) + p('M-10,400 C60,380 200,330 340,340 C520,352 640,340 740,400 V420 H-10 Z', BH, 0, 'none', ' opacity=".5"') + p(R2, B) + p('M-10,440 C100,400 220,380 370,384 C520,380 640,400 740,440 V540 H-10 Z', BD) + p('M-10,470 C100,446 260,452 370,452 C480,452 640,446 740,470 V540 H-10 Z', BX)
          + range(34, i => { const x = 6 + i * 21.6, y = 398 + Math.sin(i * 1.7) * 8 - 26 * Math.sin(i / 33 * Math.PI), h = 22 + (i * 7 % 12); return p(`M${n1(x)},${n1(y - h)} l11,${h + 14} h-22 Z`, BD); })
          + ln('M96,276 C120,254 150,262 176,286 M300,264 C340,250 360,266 390,292', BH, 6))
        + p(LAND, 'none', 9, K)
        // the name
        + lit(TR, .8) + lit(SS) + lit(MO) + dot(484, 304, 19, K) + dot(484, 304, 13, O) + lit2(TR, .8) + lit2(SS) + lit2(MO) + dot(484, 304, 8, Y) + dot(484, 304, 4, YH)
        + text(364, 496, 42, K, FN, 'KNOXVILLE', fit(330) + halo(K, 12)) + text(364, 496, 42, W, FN, 'KNOXVILLE', fit(330))
        // the firefly
        + g(FLY, dot(0, 78, 62, O, 0) + rays + dot(0, 78, 50, OL) + m2(p(WG, '#CFE4EE', 8, K) + p('M-20,2 C-60,16 -96,38 -118,66 C-80,58 -44,32 -20,2 Z', W) + ln('M-14,-4 C-56,10 -96,38 -120,68 M-52,12 C-70,34 -84,54 -92,70 M-34,8 C-40,22 -46,34 -56,46', BL, 4))
          + m2(ln('M-26,-40 L-58,-74 L-52,-98 M-34,20 L-60,52 L-54,74', K, 9))
          + p(AB, B, 9, K) + clip('kna', AB, p('M-50,-30 H50 V34 H-50 Z', BD) + ln('M-44,-2 C-20,8 20,8 44,-2 M-44,16 C-20,26 20,26 44,16', BL, 5) + p('M-50,34 C-20,44 20,44 50,34 V120 H-50 Z', Y) + p('M-50,34 C-20,44 20,44 50,34 V56 C20,64 -20,64 -50,56 Z', OL) + oval(0, 82, 18, 16, YH) + ln('M-44,60 C-20,70 20,70 44,60', O, 5)) + p(AB, 'none', 8, K)
          + m2(p(EL, BD, 9, K) + p('M-14,-32 C-50,-42 -104,-38 -142,-4 C-104,-22 -50,-24 -12,-20 Z', BL) + ln('M-10,-14 C-50,6 -96,14 -138,10', OL, 7) + p(EL, 'none', 7, K))
          + m2(ln(ANT, K, 12) + ln(ANT, BL, 4, ' stroke-dasharray="7 5"'))
          + oval(0, -108, 26, 18, BX, 8, K) + m2(dot(-20, -114, 12, OL, 6, K) + dot(-23, -117, 4, YH))
          + p(PR, OL, 9, K) + p('M0,-96 C24,-96 38,-78 38,-58 C38,-44 22,-36 0,-36 C-22,-36 -38,-44 -38,-58 C-38,-78 -24,-96 0,-96 Z', O) + p('M0,-90 C14,-90 18,-74 16,-56 C12,-44 -12,-44 -16,-56 C-18,-74 -14,-90 0,-90 Z', BX) + ln('M-34,-78 C-28,-90 -20,-96 -10,-98', YH, 5)); } };
  return out;
};
