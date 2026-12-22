// The 1981 primary marks of Doha, Tokyo and Rio de Janeiro, and the 1981 All-Star Game in Tehran. Same rules as
// logos/sixties.js: a different idea each, built on the city's own craft and history. `data-edge` marks the outline.
module.exports = () => {
  const out = {};
  const mir = 'translate(500 0) scale(-1 1)';
  const flip = s => `${s}<g transform="${mir}">${s}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const n1 = v => (+v).toFixed(1);
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const el = (x, y, rx, ry, fill, w = 0, stroke = 'none') => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const at = (x, y, a, s, inner) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${s})">${inner}</g>`;
  const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
  const fit = w => ` textLength="${w}" lengthAdjust="spacingAndGlyphs"`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  // A limb: a thick line with an outline
  const limb = (d, c, w, k, o = 12) => ln(d, k, w + o) + ln(d, c, w);

  // ---------- Doha: the diver in the oyster ----------
  out['doha_pearls_1981.png'] = { colors: ['#1E1E9E', '#FFFFFF'], about: 'The diver of the old pearl banks swims back into the badge, inside the oyster he went down for. For the descent he tied a weight to one foot and shut his nose with a clip, al fitam, here in the tan of its wood or bone. He carried the net basket at his neck that was the whole of the 1941 crest, and a man in the boat above held his rope and hauled him up when he tugged on it. Cultured pearls and then oil had ended the trade, and by 1981 Qatar had been an independent country for ten years, but men who had dived as boys were still alive to tell of it. The city\'s name is in Arabic, الدوحة, large on the shell, and the club\'s is in English under it.',
    svg: () => { const B = '#1E1E9E', Bd = '#12125E', Bm = '#3A4FC8', Bl = '#8FA6F0', K = '#0B0B33', W = '#FFFFFF', C = '#F6F1E6', T = '#C99A55', Td = '#8F6428', S = '#9A6038', Sl = '#C38A5A', H = '#17110F', N = '#C9D3F7';
      // Scalloped edges, a lobe for each rib of the shell
      const lobes = (n, a0, a1, cx, cy, rx, ry, k) => range(n, i => { const g = t => [cx + rx * Math.cos(t), cy + ry * Math.sin(t)], t0 = a0 + (a1 - a0) * i / n, t1 = a0 + (a1 - a0) * (i + 1) / n, m = (t0 + t1) / 2, [x, y] = g(t1), [u, v] = [cx + rx * k * Math.cos(m), cy + ry * k * Math.sin(m)]; return ' Q' + n1(u) + ',' + n1(v) + ' ' + n1(x) + ',' + n1(y); });
      const TOP = 'M56,292' + lobes(13, Math.PI * 1.13, Math.PI * 1.87, 250, 236, 228, 224, 1.13).replace(/^/, ' L' + n1(250 + 228 * Math.cos(Math.PI * 1.13)) + ',' + n1(236 + 224 * Math.sin(Math.PI * 1.13))) + ' L444,292 Z';
      const IN = 'M78,290 C44,254 36,198 56,150 C84,84 160,42 250,42 C340,42 416,84 444,150 C464,198 456,254 422,290 Z';
      const LOW = 'M18,290 C70,322 150,336 250,336 C350,336 430,322 482,290' + lobes(11, 0.02, Math.PI - 0.02, 250, 296, 232, 172, 1.14) + ' Z';
      const HO = 'M22,292 C70,262 150,250 250,250 C350,250 430,262 478,292 C430,322 350,336 250,336 C150,336 70,322 22,292 Z';
      const rays = range(13, i => { const a = Math.PI * (1.13 + 0.74 * (i + 0.5) / 13 - 1); return ln(`M${n1(250 - 60 * Math.cos(a))},${n1(236 - 40 * Math.sin(a))} L${n1(250 - 300 * Math.cos(a))},${n1(236 - 300 * Math.sin(a))}`, i % 2 ? Bl : W, 10); });
      const sea = p(IN, B) + p('M0,0 H500 V96 C420,120 340,84 250,104 C160,124 80,86 0,108 Z', Bm) + p('M0,0 H500 V66 C420,86 340,58 250,74 C160,88 80,58 0,76 Z', Bl)
        + [[150, 40, 90, 300], [260, 40, 235, 300], [360, 40, 390, 300]].map(([a, b, c, d]) => p(`M${a - 12},${b} H${a + 12} L${c + 30},${d} H${c - 30} Z`, W, 0, 'none', ' opacity=".13"')).join('');
      const fish = (x, y, s, c) => at(x, y, 0, s, p('M-26,0 C-14,-14 10,-14 22,0 C10,14 -14,14 -26,0 Z M20,0 L38,-12 L34,0 L38,12 Z', c, 5, K) + dot(-15, -2, 2.6, K));
      const legF = 'M322,116 C350,96 372,98 392,112 L424,132', legN = 'M318,130 C348,134 366,152 386,168 L412,186';
      const armF = 'M196,166 C172,186 160,206 172,226 L196,252', armN = 'M218,170 C232,196 240,212 238,226 L246,254';
      const TOR = 'M186,158 C200,136 232,126 262,122 C290,116 312,104 332,108 C346,114 344,136 330,146 C300,160 262,170 234,186 C214,196 196,192 188,180 Z';
      const basket = p('M250,190 C276,182 304,186 318,196 C320,224 308,246 286,250 C262,250 248,220 250,190 Z', Td, 7, K) + clip('do81b', 'M250,190 C276,182 304,186 318,196 C320,224 308,246 286,250 C262,250 248,220 250,190 Z', range(9, i => ln(`M${232 + i * 13},180 l34,76 M${340 - i * 13},180 l-34,76`, T, 3.4)))
        + ln('M248,191 C270,181 304,184 320,197', K, 11) + ln('M248,191 C270,181 304,184 320,197', T, 5) + el(268, 186, 14, 9, N, 5, K) + el(294, 186, 14, 9, C, 5, K);
      const foot = (x, y, a) => at(x, y, a, 1, p('M-8,-9 C6,-12 26,-10 36,-3 C38,4 30,8 18,8 L-8,9 Z', S, 6, K));
      const diver = foot(424, 132, 32) + limb(legF, S, 20, K) + limb(armF, S, 15, K)
        + ln('M206,178 C224,204 246,202 256,192 M214,150 C250,150 290,168 312,194', K, 9) + ln('M206,178 C224,204 246,202 256,192 M214,150 C250,150 290,168 312,194', T, 4) + basket
        + foot(412, 186, 34) + limb(legN, S, 22, K) + p(TOR, S, 7, K) + ln('M214,150 C238,140 262,136 282,132', Sl, 6)
        + p('M280,117 C300,110 318,98 338,100 C362,98 386,102 404,112 L396,142 C384,134 374,132 366,134 L388,158 L366,184 C340,166 318,156 296,158 C284,148 278,132 280,117 Z', W, 7, K) + ln('M296,122 C304,134 306,144 304,152 M340,110 C340,122 344,130 354,136 M322,140 C338,142 354,154 366,168 M362,112 C374,114 384,118 392,124', Bl, 4)
        + limb(armN, S, 16, K) + ln('M222,178 C234,196 241,212 240,226', Sl, 4)
        // the head, looking down at the pearl
        + at(166, 178, -28, 1, p('M-32,-6 C-34,-32 -12,-44 10,-40 C32,-36 40,-18 36,0 C34,18 22,30 4,32 C-10,34 -22,30 -26,22 L-30,14 L-40,8 L-32,-2 Z', S, 7, K) + p('M-31,-12 C-32,-34 -10,-46 12,-41 C36,-36 42,-14 36,4 C30,10 24,8 20,2 C22,-8 16,-14 8,-14 C-4,-20 -18,-20 -31,-12 Z', H, 4, K)
          + p('M-6,18 C2,22 16,18 24,4 L34,8 C30,22 18,32 4,33 C-8,34 -18,32 -22,26 C-18,20 -12,18 -6,18 Z', H) + el(20, 2, 5, 7, S, 3.5, K) + ln('M-26,-7 C-20,-12 -14,-11 -9,-8', K, 4) + dot(-18, -1, 4, K) + p('M-41,2 L-30,-1 L-28,9 L-38,12 Z', T, 3.5, K) + ln('M-24,20 h9', K, 4))
        + dot(246, 256, 10, S, 6, K) + dot(198, 254, 10, S, 6, K);
      const PR = dot(224, 290, 41, C, 8, K) + clip('do81p', 'M183,290 a41,41 0 1 0 82,0 a41,41 0 1 0 -82,0 Z', dot(224, 290, 40, N) + dot(216, 280, 34, C) + dot(212, 274, 22, W)) + ln('M200,284 C202,274 208,268 216,266', W, 6) + ln('M200,300 C208,316 230,322 246,308', Bl, 5);
      const low = p(LOW, K, 12, K) + clip('do81l', LOW, p(LOW, B) + [0.9, 0.76, 0.6, 0.42].map((q, j) => ln('M' + n1(250 + 232 * q) + ',296' + lobes(11, 0.02, Math.PI - 0.02, 250, 300, 232 * q, 172 * q, 1.12), j % 2 ? Bm : Bd, 7)).join('') + ln('M10,312 C70,342 150,356 250,356 C350,356 430,342 490,312', K, 6) + ln('M10,302 C70,334 150,346 250,346 C350,346 430,334 490,302', W, 11));
      return box(4, 6, 492, 492) + p(TOP, K, 12, K) + clip('do81t', TOP, p(TOP, Bm) + rays + ln(TOP, B, 12)) + p(IN, K, 9, K) + clip('do81i', IN, sea + fish(98, 158, 0.9, W) + fish(74, 200, 0.66, Bl) + fish(420, 240, 0.8, Bl)) + ln(IN, N, 4)
        + clip('do81h', 'M0,0 H500 V292 H478 C430,322 350,336 250,336 C150,336 70,322 22,292 H0 Z', p(HO, K, 9, K) + p(HO, C) + clip('do81ho', HO, p('M40,300 C110,266 180,262 250,262 C320,262 390,266 460,300 C390,330 110,330 40,300 Z', N) + p('M80,304 C140,278 200,274 250,274 C300,274 360,278 420,304 C360,326 140,326 80,304 Z', Bl)))
        + clip('do81d', IN + ' M60,240 H440 V300 H60 Z', ln('M306,110 C318,84 316,62 312,20', K, 13) + ln('M306,110 C318,84 316,62 312,20', T, 5) + at(28, 28, 0, 0.88, diver)) + PR + low
        + `<text x="250" y="406" direction="rtl" lang="ar" font-family="Dubai, Noto Naskh Arabic, DejaVu Sans, sans-serif" font-weight="bold" font-size="76" fill="${W}" text-anchor="middle"${halo(K, 12)}>الدوحة</text>`
        + text(250, 446, 35, W, 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif', 'PEARLS', fit(180) + halo(K, 10)); } };

  // ---------- Tokyo: the swallow on the express ----------
  out['tokyo_swallos_1981.png'] = { colors: ['#CC202A', '#203468'], about: 'Tsubame, swallow, was the name of a train before it was the name of this club\'s bird. The express of that name first left Tokyo in October 1930. It stopped in the war, came back in 1950, lost its Tokyo run to the bullet train in 1964 and disappeared in 1975, when the new line reached Hakata. The mark is the front of a national railways express in the club\'s red and navy, with the name on the board where such trains carry theirs. In October 1978 the boards of the electric expresses, until then only lettering, began to carry pictures, three years too late for the Tsubame. The club paints it the one it missed, and the swallow is too big to stay on the board. The letters under it are TOKYO and つばめ, tsubame.',
    svg: () => { const R = '#CC202A', Rd = '#8E121B', N = '#203468', Nd = '#13213F', Nl = '#5B79BF', K = '#0D1730', C = '#FFF6E4', Cd = '#DDCDAE', W = '#FFFFFF', G = '#B9C3CF', SK = '#CFE3F5', Y = '#FFE9A8';
      const JP = 'Yu Gothic, Meiryo, WenQuanYi Zen Hei, sans-serif', BO = 'DejaVu Sans, sans-serif';
      const BODY = 'M44,428 V150 C44,70 108,18 250,18 C392,18 456,70 456,150 V428 Z', SKIRT = 'M66,420 H434 L416,484 C414,490 408,492 402,492 H98 C92,492 86,490 84,484 Z';
      const PAN = 'M92,184 H408 C420,184 426,190 425,202 L416,372 C415,384 408,390 398,390 H102 C92,390 85,384 84,372 L75,202 C74,190 80,184 92,184 Z';
      const win = (x0, x1, x2, x3) => `M${x0},86 H${x1} L${x3},158 H${x2} Z`;
      const lamp = (x, y, r) => dot(x, y, r + 6, G, 6, K) + dot(x, y, r, Y, 4, K) + ln(`M${x - r * 0.5},${y - 1} a${r * 0.5},${r * 0.5} 0 0 1 ${r * 0.5},${-r * 0.5}`, W, 4);
      const WU = 'M176,232 C176,170 226,104 330,50 C300,104 286,160 280,226 C250,246 206,250 176,232 Z';
      const WL = 'M186,246 C196,296 256,330 372,334 C322,306 296,280 284,244 C250,232 214,232 186,246 Z';
      const BD = 'M92,236 C112,222 118,204 148,202 C200,200 262,206 316,222 C360,222 410,206 466,170 C436,214 398,238 352,248 C396,256 440,272 474,304 C420,296 362,284 318,264 C262,280 190,282 150,268 C126,260 122,246 92,236 Z';
      const all = (c, w) => [WU, WL, BD].map(d => p(d, c, w, c)).join('');
      const bird = all(K, 24) + all(W, 13)
        + p(WU, N, 5, K) + clip('tk81u', WU, p('M330,50 C300,104 286,160 280,226 L250,238 C254,170 280,104 330,50 Z', Nl) + ln('M206,232 C214,180 250,120 318,62 M232,238 C238,186 264,130 318,66', Nd, 5))
        + p(BD, N, 5, K) + clip('tk81b', BD, p('M100,238 C140,240 150,256 190,254 C250,256 300,252 330,254 L318,300 H130 Z', W) + p('M84,236 C112,228 134,232 150,246 C160,258 158,270 148,280 L120,268 Z', R) + ln('M356,226 C396,220 430,200 458,176 M356,252 C400,260 436,276 464,298', Nl, 4))
        + p(WL, N, 5, K) + clip('tk81l', WL, p('M372,334 C322,306 296,280 284,244 L258,238 C268,284 306,318 372,334 Z', Nl) + ln('M208,248 C222,288 278,318 352,330 M232,244 C246,282 290,312 352,328', Nd, 5))
        + ln('M150,206 C200,203 256,210 310,224', Nl, 5) + dot(136, 222, 7, W, 3, K) + dot(135, 222, 3.6, K) + ln('M92,236 L116,234', K, 4);
      return box(26, 4, 464, 492) + p(SKIRT, K, 14, K) + p(SKIRT, N) + p('M66,420 H434 L430,434 H70 Z', Nd)
        + p(BODY, K, 14, K) + p(BODY, C) + clip('tk81', BODY, p('M40,166 H460 V430 H40 Z', R) + p('M40,0 H460 V60 C380,38 120,38 40,60 Z', G) + ln('M40,62 C120,40 380,40 460,62', K, 5) + p('M424,60 H470 V170 H430 Z', Cd) + ln('M40,168 H460', K, 6) + p('M40,404 H460 V432 H40 Z', C) + ln('M40,404 H460', K, 6))
        // the cab and its lamps
        + p('M80,90 C80,82 86,78 94,78 H406 C414,78 420,82 420,90 L426,150 C427,158 422,162 414,162 H86 C78,162 73,158 74,150 Z', K) + p('M92,90 H236 V150 H86 Z M264,90 H408 L414,150 H264 Z', Nl) + p('M92,90 H150 L118,150 H86 Z M264,90 H300 L268,150 H264 Z', SK)
        + lamp(206, 40, 11) + lamp(294, 40, 11)
        // the picture board
        + p(PAN, K, 14, K) + p(PAN, G, 0) + at(12.5, 14.4, 0, 0.95, p(PAN, W, 5, K)) + clip('tk81p', 'M98,196 H402 C408,196 411,199 411,205 L404,366 C404,374 400,377 394,377 H106 C100,377 96,374 96,366 L89,205 C89,199 92,196 98,196 Z', p('M60,180 H440 V400 H60 Z', SK) + dot(372, 246, 52, R) + dot(120, 214, 0, W) + ln('M106,284 H190 M120,270 H160', W, 6) + p('M60,300 H440 V400 H60 Z', W) + ln('M60,300 H440', K, 5))
        + at(0, -10, 0, 1, bird)
        + text(248, 373, 39, N, BO, 'SWALLOWS', ' font-weight="bold"' + fit(282) + halo(W, 7))
        + text(250, 471, 39, W, `${BO.replace(', sans-serif', '')}, ${JP}`, 'TOKYO つばめ', ' font-weight="bold"' + fit(250)) + lamp(106, 456, 10) + lamp(394, 456, 10); } };

  // ---------- Rio de Janeiro: the passenger in the cable car ----------
  out['rio_de_janeiro_cariocas_1981.png'] = { colors: ['#00508F', '#F2B705'], about: 'Sugarloaf seen the way visitors see it, from the bondinho, the cable car. The first line opened on October 27, 1912, from Praia Vermelha up to the Morro da Urca. These rounded cars, with windows on every side and room for 75, replaced the old ones on October 29, 1972. The passenger is a golden lion tamarin, a mico-leão-dourado, a small monkey in the club\'s own gold. It lives wild nowhere in the world but the state of Rio de Janeiro, and it had nearly stopped living there: with its forest cut down, there were thought to be only a few hundred left in the early 1970s. A reserve was made for it at Poço das Antas in 1974, and another group was being bred inside the city, in the Tijuca forest.',
    svg: () => { const B = '#00508F', Bd = '#03305A', Bl = '#4FA0D8', SK = '#BFE3F7', G = '#F2B705', Gl = '#FFDF6B', Gd = '#B97400', O = '#E07A12', K = '#07203A', W = '#FFFFFF', C = '#FFF6DE', F = '#C98F6B', Fd = '#8F5A3E', V = '#155918', Vl = '#3F9A48', RK = '#7E6A5A', RKl = '#A8917C', RKd = '#5A483C';
      const CAB = 'M96,104 H404 C440,104 462,128 466,170 L474,320 C474,408 416,484 330,484 H170 C84,484 26,408 26,320 L34,170 C38,128 60,104 96,104 Z';
      const WIN = 'M106,134 H394 C420,134 434,150 437,178 L443,330 H57 L63,178 C66,150 80,134 106,134 Z';
      const HANG = 'M222,112 L236,52 H264 L278,112 Z', CABLE = 'M10,58 L490,20';
      const all = (c, w) => p(CAB, c, w, c) + p(HANG, c, w, c) + ln(CABLE, c, 12 + w) + p('M190,26 L306,17 L309,50 L193,59 Z', c, w, c);
      const loaf = 'M262,300 C274,262 282,196 318,164 C346,140 378,146 396,182 C412,216 420,262 442,300 Z';
      const scene = p('M0,100 H500 V340 H0 Z', SK) + p('M0,100 H500 V172 H0 Z', '#8CCBEE') + dot(108, 196, 34, Gl) + dot(108, 196, 25, G)
        + p('M20,300 C60,262 96,262 130,286 C170,250 220,252 270,300 Z', Vl) + p('M20,300 C50,284 80,282 110,300 Z', V)
        + p(loaf, RK, 6, K) + clip('rj81s', loaf, p('M300,320 C318,260 322,200 352,146 L300,150 L250,310 Z', RKl) + p('M392,150 C388,200 402,260 408,310 H450 V160 Z', RKd) + ln('M336,176 C326,216 324,250 316,292 M366,168 C364,210 372,250 370,292', RKd, 5) + p('M250,310 C280,268 310,284 330,276 C356,284 380,268 402,280 C424,274 440,290 450,310 Z', V))
        + p('M0,294 H500 V344 H0 Z', B) + ln('M40,308 q14,-8 28,0 t28,0 M330,308 q14,-8 28,0 t28,0 t28,0 t28,0', W, 4);
      // the golden lion tamarin
      const lock = (a, r0, len, w, c, hi) => { const q = a > 180 ? 360 - a : a, bend = (a > 180 ? 1 : -1) * -Math.sin(q * Math.PI / 180) * 20; return `<g transform="rotate(${n1(a)})">` + p(`M${-w},${-r0} C${-w * 1.3},${-r0 - len * 0.5} ${bend * 0.2 - w * 0.5},${-r0 - len * 0.8} ${bend},${-r0 - len} C${bend * 0.4 + w},${-r0 - len * 0.7} ${w * 1.4},${-r0 - len * 0.4} ${w},${-r0} Z`, c, 6, K) + ln(`M0,${-r0 - 4} C${-w * 0.2},${-r0 - len * 0.4} ${bend * 0.3},${-r0 - len * 0.6} ${bend * 0.7},${-r0 - len * 0.78}`, hi, 4) + '</g>'; };
      const ring = (n, off, ...z) => range(n, i => lock(off + i * 360 / n, ...z));
      const half = s => s + `<g transform="scale(-1 1)">${s}</g>`;
      const FACE = 'M0,-40 C14,-60 52,-52 54,-18 C56,6 44,20 36,34 C30,54 16,64 0,64 C-16,64 -30,54 -36,34 C-44,20 -56,6 -54,-18 C-52,-52 -14,-60 0,-40 Z';
      const mico = dot(0, 0, 70, G) + ring(15, 12, 52, 58, 15, G, Gl) + ring(13, 0, 44, 46, 13, Gl, G) + range(0, i => { const a = (i * 360 / 26 + 7 - 90) * Math.PI / 180; return ln(`M${n1(62 * Math.cos(a))},${n1(62 * Math.sin(a))} L${n1(82 * Math.cos(a))},${n1(82 * Math.sin(a))}`, i % 2 ? Gd : Gl, 5); })
        + p('M-30,-44 C-22,-74 -8,-84 0,-86 C8,-84 22,-74 30,-44 L0,-30 Z', O, 0) + ln('M-12,-50 L-6,-72 M12,-50 L6,-72 M0,-46 V-76', Gl, 4)
        + p(FACE, F, 6, K) + half(p('M8,-14 C14,-32 40,-32 46,-14 C42,2 18,4 8,-14 Z', Fd) + dot(28, -13, 14, '#C9822F', 4.5, K) + dot(27, -12, 8.5, K) + dot(31, -17, 4, W) + ln('M12,-34 C22,-44 38,-42 46,-34', K, 6))
        + p('M-11,14 C-6,8 6,8 11,14 C9,22 4,24 0,24 C-4,24 -9,22 -11,14 Z', K) + p('M-22,34 C-8,40 8,40 22,34 C18,52 8,56 0,56 C-8,56 -18,52 -22,34 Z', '#6E1F1A', 5, K) + p('M-15,38 C-6,41 6,41 15,38 L13,43 C6,45 -6,45 -13,43 Z', W);
      const hand = (x, y, a) => at(x, y, a, 1, [-18, -6, 6, 18].map(d => ln(`M${d},-4 V22`, K, 16)).join('') + p('M-26,-14 C-26,-26 26,-26 26,-14 L24,4 H-24 Z', F, 5, K) + [-18, -6, 6, 18].map(d => ln(`M${d},-4 V21`, F, 8)).join('') + [-18, -6, 6, 18].map(d => ln(`M${d},19 V23`, Fd, 6)).join(''));
      const TB = '\'Bauhaus 93\', Berlin Sans FB Demi, DejaVu Sans, sans-serif';
      return box(6, 6, 488, 486) + all(K, 30) + all(W, 17) + all(K, 6)
        + ln(CABLE, K, 14) + ln(CABLE, '#AEB9C2', 7) + ln('M14,57.7 L486,20.3', W, 2.5, ' stroke-dasharray="7 9"') + p(HANG, G, 6, K) + ln('M246,60 L238,106', Gl, 4) + p('M190,26 L306,17 L309,50 L193,59 Z', B, 7, K) + dot(212, 41, 10, G, 5, K) + dot(249, 38, 10, G, 5, K) + dot(286, 35, 10, G, 5, K)
        + p(CAB, B, 8, K) + clip('rj81c', CAB, p('M0,100 H500 V122 H0 Z', G) + ln('M0,122 H500', K, 5) + p('M0,350 H500 V500 H0 Z', G) + ln('M0,350 H500', K, 6) + p('M0,440 C120,462 380,462 500,440 V500 H0 Z', B) + ln('M0,440 C120,462 380,462 500,440', K, 6))
        + p(WIN, K, 12, K) + clip('rj81w', WIN, scene + p('M66,130 L30,330 H70 L112,130 Z M126,130 L84,330 H96 L140,130 Z', W, 0, 'none', ' opacity=".35"')) + ln('M352,134 L356,330', K, 0.01)
        + clip('rj81m', 'M0,0 H500 V342 H0 Z', p('M110,344 C112,300 140,280 190,280 C240,280 268,300 270,344 Z', O, 7, K) + range(7, i => ln(`M${130 + i * 20},${312 + (i % 2) * 6} v18`, G, 5)) + at(190, 226, -4, 0.96, mico))
        + p('M40,328 H460 L461,352 H39 Z', W, 7, K) + hand(118, 336, 6) + hand(262, 336, -6)
        + text(250, 431, 78, W, TB, 'Cariocas', fit(356) + halo(K, 15)) + text(250, 431, 78, W, TB, 'Cariocas', fit(356) + halo(B, 6))
        + text(250, 474, 22, W, 'DejaVu Sans, sans-serif', 'RIO DE JANEIRO', ' font-weight="bold"' + fit(196)); } };

  // ---------- Tehran: the clubs of the house of strength ----------
  out['allstar_1981.png'] = { colors: ['#1C8E9A', '#1D2F6F', '#A65B2A', '#E9A23B'], about: 'Tehran hosts the 1981 All-Star Game, and a strong man of the zurkhaneh meets it. The zurkhaneh, the house of strength, is Iran\'s old gymnasium. Men train there in a sunken pit, often eight-sided, to the beat of a goblet drum and the chanting of verses, and they are meant to come out humble and good-tempered as well as strong. Their wooden clubs, called mil, swung over the shoulders, are the nearest thing Iran had to a baseball bat. The logo is cut like the pit, with a row of eight-pointed star tiles along its edge for the stars of the game. The name is in Persian, بازی ستارگان, the game of the stars, and the two years are the same one: 1360 in the Iranian calendar began in March 1981. The game was played in a country at war. Iraq had invaded on September 22, 1980, and its planes bombed Tehran\'s airport that first day. The war went on until 1988.',
    svg: () => { const T = '#1C8E9A', Td = '#0F5A66', Tl = '#7FD0D0', N = '#1D2F6F', K = '#14121F', C = '#FFF4DC', Y = '#E9A23B', Yl = '#FFD88A', WD = '#A65B2A', WDl = '#D18A4C', WDd = '#6F3414', S = '#C98A5E', Sd = '#9C6038', Sl = '#E4AE82', R = '#B3282D', H = '#1B1413';
      const FA = 'Dubai, Noto Naskh Arabic, DejaVu Sans, sans-serif', SL = 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif';
      const club = 'M-13,64 C-16,40 -40,10 -46,-40 L-50,-196 C-50,-226 50,-226 50,-196 L46,-40 C40,10 16,40 13,64 Z';
      const CL = inner => at(118, 268, -13, 1, inner), both = i => flip(CL(i));
      const MAN = 'M250,58 C296,58 306,92 304,122 C302,150 296,166 286,178 L288,200 C330,212 384,222 398,262 C408,290 404,330 398,352 H102 C96,330 92,290 102,262 C116,222 170,212 212,200 L214,178 C204,166 198,150 196,122 C194,92 204,58 250,58 Z';
      const PIT = 'M10,318 L110,342 H390 L490,318 V452 L390,510 H110 L10,452 Z';
      const all = (c, w) => both(p(club, c, w, c)) + p(MAN, c, w, c) + p(PIT, c, w, c);
      const star8 = (x, y, s, c, c2) => at(x, y, 0, s, `<g stroke="${K}" stroke-width="3" stroke-linejoin="round" fill="${c}"><path d="${range(16, i => { const a = i * Math.PI / 8 - Math.PI / 2, r = i % 2 ? 12.5 : 17; return `${i ? 'L' : 'M'}${n1(r * Math.cos(a))},${n1(r * Math.sin(a))} `; })}Z"/></g>` + dot(0, 0, 5.5, c2, 2, K));
      const clubArt = p(club, WD, 8, K) + clip('ir81c', club, p('M-60,-230 H-22 L-18,-40 L-4,64 H-60 Z', WDl) + p('M26,-230 H60 V64 H8 C24,30 26,-10 26,-40 Z', WDd) + ln('M-2,-190 C4,-130 -6,-90 2,-30 M12,-180 C8,-140 16,-100 12,-60', WDd, 4)
          + p('M-60,-182 H60 V-138 H-60 Z', T) + ln('M-60,-182 H60 M-60,-138 H60', K, 6) + p('M-60,-60 L60,-60 V-44 H-60 Z', Y) + ln('M-60,-60 H60 M-60,-44 H60', K, 5)) + [-30, 0, 30].map(x => star8(x, -160, 0.94, x ? C : Yl, R)).join('') + ln(club, K, 7) + el(0, -206, 36, 9, WDl, 5, K);
      const fist = p('M92,270 C88,250 100,238 118,240 L150,244 C166,248 170,262 166,276 C168,292 160,304 144,304 L112,302 C96,300 90,286 92,270 Z', S, 7, K) + ln('M118,256 L162,262 M114,272 L164,278 M116,288 L158,292', K, 5) + ln('M104,250 C98,262 98,280 104,292', Sl, 5);
      const face = p('M250,58 C296,58 306,92 304,122 C302,154 284,190 250,190 C216,190 198,154 196,122 C194,92 204,58 250,58 Z', S, 7, K)
        + p('M194,116 C186,80 200,48 250,46 C300,48 314,80 306,116 L298,118 C298,98 290,88 280,84 C262,90 226,90 216,84 C208,90 202,100 202,118 Z', H, 5, K) + ln('M224,60 C236,54 252,53 264,56', '#54433D', 5)
        + flip(p('M306,112 C318,108 320,136 304,142 Z', S, 6, K) + p('M264,120 C272,110 288,112 292,120 C284,128 272,128 264,120 Z', C, 4, K) + dot(277, 119, 5, K) + ln('M260,106 C270,96 286,98 296,106', H, 8))
        + ln('M246,116 C246,130 236,140 242,146 C246,150 254,150 258,146 C264,140 256,130 254,118', Sd, 5)
        + flip(p('M250,152 C262,146 278,148 296,162 C304,166 310,162 312,156 C312,172 296,180 280,174 C268,170 258,164 250,164 Z', H, 4, K)) + ln('M238,174 C246,178 254,178 262,174', K, 5);
      const chest = p(MAN, S, 7, K) + clip('ir81m', MAN, p('M200,168 H300 L292,206 C270,220 230,220 208,206 Z', Sd) + flip(ln('M258,234 C300,226 340,236 360,252', Sl, 7) + ln('M256,322 C296,330 332,318 346,290', Sd, 7)) + ln('M250,236 V330', Sd, 6)
          // the long cloth over one shoulder
          + p('M286,190 C330,206 372,214 398,244 L300,350 H200 C250,310 288,250 286,190 Z', R, 7, K) + clip('ir81l', 'M286,190 C330,206 372,214 398,244 L300,350 H200 C250,310 288,250 286,190 Z', [0, 1, 2, 3, 4].map(i => ln(`M${300 + i * 22},${190 + i * 8} C${298 + i * 22},260 ${264 + i * 22},320 ${216 + i * 22},360`, C, 3.5)).join('') + range(9, i => ln(`M${196 + i * 8},${352 - i * 21} l130,56`, C, 3.5))));
      const tile = i => { const x = 128 + i * 27.1; return star8(x, 358, 0.78, i % 2 ? Y : C, i % 2 ? N : R); };
      const side = p('M10,318 L110,342 V510 L10,452 Z', T, 7, K) + ln('M10,342 L110,370 M10,434 L110,488', K, 5) + p('M13,322 L107,345 V366 L13,340 Z', N) + [[30, 337], [60, 345], [90, 353]].map(([x, y]) => star8(x, y, 0.6, C, R)).join('') + p('M13,437 L107,489 V504 L13,449 Z', Y);
      return box(-6, 14, 512, 510) + all(K, 34) + all(C, 20) + all(K, 7)
        + both(clubArt) + chest + flip(ln('M116,344 C96,322 100,296 122,280', K, 52) + ln('M116,350 C96,322 100,296 122,280', S, 38) + ln('M102,330 C96,312 100,300 108,290', Sl, 5)) + face + flip(fist)
        + flip(side) + p('M110,342 H390 V510 H110 Z', N, 7, K) + p('M110,342 H390 V374 H110 Z', Td, 5, K) + range(10, tile) + p('M110,496 H390 V510 H110 Z', Y, 5, K)
        + `<text x="250" y="418" direction="rtl" lang="fa" font-family="${FA}" font-weight="bold" font-size="50" fill="${Yl}" text-anchor="middle">بازی ستارگان</text>`
        + text(250, 454, 25, C, SL, 'ALL-STAR GAME', ' font-weight="bold"' + fit(256)) + text(250, 484, 23, Tl, SL, 'TEHRAN', ' font-weight="bold"' + fit(138)) + ln('M126,476 H168 M332,476 H374', Y, 5)
        + `<g transform="matrix(1 .34 0 1 60 408)">${text(0, 10, 36, C, SL, '1981', ' font-weight="bold"' + fit(80) + halo(K, 7))}</g><g transform="matrix(1 -.34 0 1 440 408)">${text(0, 11, 42, C, FA, '۱۳۶۰', ' font-weight="bold"' + halo(K, 7))}</g>`; } };

  return out;
};
