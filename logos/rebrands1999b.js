// 1999: Jakarta, Riyadh and Surabaya redrawn (a Komodo dragon whose tongue is the flame of the National Monument, a stallion bent
// into a ring around his city's name, an S that is a shark at one end and a crocodile at the other), and the All-Star Game in
// Ho Chi Minh City. `data-edge` marks what the renderer trims to.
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
  const onPath = (id, size, fill, fam, t, w, extra = '') => `<text font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}><textPath href="#${id}" startOffset="50%" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text>`;
  const at = (cx, cy, r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
  const P = q => q.map(n1).join(',');
  const poly = q => 'M' + q.map(P).join(' L') + ' Z';
  const both = s => s + `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  // Points along a chain of cubic curves, each with its unit normal and how far along it is.
  const walk = (c, n = 24) => { const o = [], m = (c.length - 1) / 3; for (let s = 0; s < m; s++) { const [a, b, d, e] = c.slice(s * 3, s * 3 + 4); for (let i = s ? 1 : 0; i <= n; i++) { const t = i / n, u = 1 - t, f = k => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * d[k] + t * t * t * e[k], g = k => 3 * u * u * (b[k] - a[k]) + 6 * u * t * (d[k] - b[k]) + 3 * t * t * (e[k] - d[k]); let gx = g(0), gy = g(1); const l = Math.hypot(gx, gy) || 1; o.push({ x: f(0), y: f(1), nx: -gy / l, ny: gx / l, t: (s + t) / m }); } } return o; };
  // The strip of a curve between two offsets from it.
  const strip = (q, a, b) => poly([...q.map(v => [v.x + v.nx * a, v.y + v.ny * a]), ...[...q].reverse().map(v => [v.x + v.nx * b, v.y + v.ny * b])]);

  // ---------- Jakarta: the dragon with the monument's flame for a tongue ----------
  out['jakarta_komodos_1999.png'] = { colors: ['#1D556C', '#FFC001'],
    about: 'The Indonesian for a flame is lidah api, a tongue of fire, and the most famous one in the country burns on top of the National Monument in Jakarta: bronze, covered in gold leaf, more of it added in 1995 for fifty years of independence. In 1999 the dragon has it for a tongue. The badge before this one was from Sukarno\'s time and lasted all through Suharto\'s, thirty-two years of rule from this city. In May 1998 there were deadly riots in its streets, students occupied the parliament, and on the 21st he resigned. The election of June 7, 1999 is the first free one since 1955.',
    svg: () => { const T = '#1D556C', TL = '#35809C', TH = '#7FBACD', TD = '#113C4E', K = '#071C26', W = '#FFFFFF', Y = '#FFC001', YL = '#FFE07A', YH = '#FFF6D2', YD = '#D98A00', R = '#C8323A', RD = '#7C1826', C = '#F3E7C6', CD = '#D2BE8E', FN = 'Showcard Gothic, Rockwell Extra Bold, DejaVu Serif, serif';
      const UP = 'M-10,250 C10,170 70,112 150,98 C172,74 212,70 232,92 C286,98 330,104 366,122 C398,140 398,172 374,184 C326,190 268,206 206,246 L150,300 Z';
      const LOW = 'M206,246 C250,266 300,284 338,292 C362,300 360,326 334,332 C270,340 214,338 176,356 C150,380 140,410 132,460 L6,430 C-28,380 -30,310 -10,250 L150,200 Z';
      const MOUTH = 'M196,238 L376,176 L346,298 L200,262 Z';
      const FL = 'M214,236 C284,246 340,250 370,232 C398,216 396,192 384,166 C372,138 376,96 410,60 C410,92 424,108 444,122 C452,98 450,76 440,48 C488,84 512,134 502,184 C516,176 524,164 528,148 C548,206 526,270 470,300 C400,336 300,290 214,236 Z';
      const F2 = 'M262,252 C330,276 392,270 414,240 C430,214 416,186 408,160 C404,142 404,124 408,110 C414,130 436,144 452,164 C460,152 464,138 464,122 C484,152 486,186 474,216 C488,214 498,208 506,200 C504,240 482,268 452,282 C396,308 326,284 262,252 Z';
      const F3 = 'M300,276 C368,292 420,280 440,250 C450,230 446,210 440,196 C462,206 466,226 462,240 C472,240 478,238 484,232 C476,256 456,270 432,280 C390,294 340,292 300,276 Z';
      const Wd = (dy, c, e = '') => `<g transform="translate(0 ${dy})">${onPath('jkw', 118, c, FN, 'KOMODOS', 470, e)}</g>`, Jk = (dy, c, e = '') => `<g transform="translate(0 ${dy})">${onPath('jkj', 44, c, FN, 'JAKARTA', 226, e)}</g>`;
      const sil = (c, w) => [UP, LOW, FL].map(d => p(d, c, w, c)).join('') + Wd(0, c, halo(c, w + 6)) + Jk(0, c, halo(c, w - 2));
      const tooth = (x, y, a, s = 1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">` + p('M-7,-3 C-6,8 -2,15 3,20 C6,12 8,4 7,-3 Z', W, 4, K) + '</g>';
      const bead = range(270, i => { const c = i % 18, r = Math.floor(i / 18), x = -40 + c * 24 + (r % 2) * 12, y = 100 + r * 23; return x > 150 && y < 260 ? '' : p(`M${x - 11},${y} C${x - 9},${y + 13} ${x + 9},${y + 13} ${x + 11},${y} Z`, (c * 7 + r * 11) % 13 === 0 ? Y : (c + r * 3) % 4 ? TL : T, 0, 'none', (c * 7 + r * 11) % 13 === 0 ? '' : ' opacity=".6"') + ln(`M${x - 11},${y} C${x - 9},${y + 13} ${x + 9},${y + 13} ${x + 11},${y}`, TD, 3); });
      return `<defs><path id="jkw" d="M6,462 C150,432 350,432 494,462"/><path id="jkj" d="M120,512 C200,500 300,500 380,512"/></defs>` + box(-58, 18, 616, 526)
        + sil(K, 42) + sil(W, 28) + sil(K, 11)
        + p(MOUTH, RD, 6, K) + clip('jkm', MOUTH, p('M200,256 C250,250 310,262 350,290 V320 H200 Z', R))
        // the flame
        + p(FL, Y, 9, K) + clip('jkf', FL, p('M214,240 C284,268 338,276 372,268 C400,276 470,290 540,200 V340 H222 Z', YD) + p(F2, YL) + p(F3, YH) + ln('M392,164 C384,130 392,100 404,82', YL, 7) + ln('M508,196 C520,188 528,178 530,170', YL, 6)) + p(FL, 'none', 7, K)
        // lower jaw and neck
        + p(LOW, T, 8, K) + clip('jkl', LOW, bead + p('M210,300 C260,320 310,322 350,306 V350 H200 C176,362 160,392 150,470 H70 C86,380 140,316 210,300 Z', C) + p('M214,322 C260,334 310,334 350,322 V350 H200 C170,370 160,410 150,470 H120 C130,396 156,340 214,322 Z', CD) + [[96, 408, 152, 420], [106, 372, 164, 388], [126, 344, 180, 362]].map(q => ln(`M${q[0]},${q[1]} Q${(q[0] + q[2]) / 2},${q[3] + 6} ${q[2]},${q[3]}`, T, 5)).join('') + ln('M206,250 C250,270 300,288 338,296', TL, 9) + ln('M-6,430 C-8,360 4,320 30,286 M36,440 C36,380 50,340 78,306', TD, 8))
        + ln('M206,246 C250,266 300,284 338,292 C362,300 360,326 334,332 C270,340 214,338 176,356 C150,380 140,410 132,460', K, 8)
        + [[236, 258, 200], [264, 270, 197], [292, 280, 196], [320, 289, 192]].map(t => tooth(...t, .9)).join('')
        // upper jaw
        + p(UP, T) + clip('jku', UP, bead + p('M150,98 C172,74 212,70 232,92 C286,98 330,104 366,122 L372,142 C320,122 270,118 226,118 C190,120 150,130 110,160 Z', TL) + ln('M160,102 C180,84 208,82 224,98 C282,106 330,112 362,130', TH, 7) + p('M206,246 C268,206 326,190 374,184 L396,160 C330,166 262,186 196,226 L120,290 Z', TD) + range(6, i => `<ellipse cx="${n1(236 + i * 23)}" cy="${n1(207 - i * 6.5)}" rx="9" ry="5" fill="${TL}" transform="rotate(-20 ${n1(236 + i * 23)} ${n1(207 - i * 6.5)})"/>`))
        + ln('M-10,250 C10,170 70,112 150,98 C172,74 212,70 232,92 C286,98 330,104 366,122 C398,140 398,172 374,184 C326,190 268,206 206,246', K, 8)
        + [[352, 184, 12], [326, 190, 8], [300, 198, 4], [274, 208, 0], [250, 220, -6]].map((t, i) => tooth(...t, i ? .95 : 1.15)).join('')
        // eye, nostril, ear
        + p('M166,136 C184,112 216,112 234,136 C214,152 186,154 166,136 Z', Y, 6, K) + `<ellipse cx="203" cy="133" rx="6.5" ry="14" fill="${K}"/>` + dot(208, 126, 3, W) + ln('M156,132 C176,104 216,100 244,128', K, 9) + ln('M352,142 C362,138 370,142 372,150', K, 8) + `<ellipse cx="104" cy="204" rx="13" ry="20" fill="${K}" transform="rotate(20 104 204)"/>` + ln('M88,214 C84,196 92,180 104,176', TH, 5)
        // the name
        + Wd(7, K, halo(K, 22)) + Wd(0, K, halo(K, 22)) + Wd(6, YD, halo(YD, 4)) + Wd(0, Y) + `<clipPath id="jkh"><path d="M-20,330 H520 V404 C350,382 150,382 -20,410 Z"/></clipPath><g clip-path="url(#jkh)">${Wd(0, YL)}</g>` + Jk(0, W); } };

  // ---------- Riyadh: the stallion is the ring ----------
  out['riyadh_stallions_1999.png'] = { colors: ['#111111', '#D8C18D'],
    about: 'The stallion used to stand inside the badge. In 1999 he is the badge: his neck bends right round until it closes the ring, with his mane for the rim. In the middle is the name of the city, الرياض, drawn in the square-cornered manner of Kufic, the old angular Arabic script. The club\'s colors have not moved since 1871, black and sand. The year is a big one in Riyadh. It marks a century, by the Islamic calendar, since Abdulaziz Ibn Saud took the city in January 1902, and a new historical center named for him opened for it in January 1999.',
    svg: () => { const K = '#111111', G = '#34333A', GL = '#6C6A74', S = '#D8C18D', SL = '#F0E0B6', SH = '#FFF8E4', SD = '#A98C50', SK = '#8E7440', W = '#FFFFFF', R = '#A3262E';
      const c = 250, q = (r, a) => at(c, c, r, a), L = (a, b, t) => a + (b - a) * t;
      const ws = [[-128, 100], [-70, 98], [0, 88], [60, 84], [96, 80], [118, 50], [138, 2]], w = a => { let i = 0; while (i < ws.length - 2 && a > ws[i + 1][0]) i++; const [a0, w0] = ws[i], [a1, w1] = ws[i + 1], t = Math.min(1, Math.max(0, (a - a0) / (a1 - a0))); return L(w0, w1, t); };
      const as = Array.from({ length: 68 }, (_, i) => -130 + i * 4), O = 212;
      const NECK = poly([...as.map(a => q(O, a)), ...[...as].reverse().map(a => q(O - w(a), a))]);
      const HEAD = 'M196,54 C160,60 128,84 112,116 C92,146 92,186 84,222 C76,252 54,284 46,312 C40,338 56,356 78,358 C94,366 114,360 116,344 C122,322 136,304 156,290 C186,284 212,256 214,222 C216,196 232,170 262,152 Z';
      const EAR = 'M150,82 C132,50 134,18 150,-14 C176,8 190,40 188,72 Z', EAR2 = 'M196,60 C192,34 200,8 222,-12 C234,16 234,44 224,64 Z';
      const lock = (a, len, wd, r0 = O - 14) => { const t = q(r0 + wd, a + len), m = q(r0 + wd * .95, a + len * .45), b1 = q(r0, a - 6), b2 = q(r0, a + 14), m2 = q(r0 + wd * .3, a + len * .72); return `M${P(b1)} Q${P(m)} ${P(t)} Q${P(m2)} ${P(b2)} Z`; };
      const locks = Array.from({ length: 17 }, (_, i) => lock(-92 + i * 12.5, 34 - i * .4, 62 - i * 1.3));
      const FORE = 'M176,44 C140,54 116,84 104,124 C116,118 124,112 132,102 C128,126 130,146 142,166 C146,136 160,112 184,96 Z';
      const sil = (col, wd) => [NECK, HEAD, EAR, EAR2, FORE, ...locks].map(d => p(d, col, wd, col)).join('') + dot(c, c, 196, col, wd, col);
      // الرياض, drawn as a square Kufic: alif, lam into ra, ya into alif, dad.
      const ar = ['M366,212 V320', 'M328,212 V320 H296 C296,340 284,354 260,356', 'M252,282 V320 H212 V212', 'M128,320 H182 V266 H158 L128,304 M128,284 V332 Q128,360 100,360 H92 Q66,360 66,334 V314'], dots = [[238, 352], [208, 352], [156, 216]];
      const dm = (x, y, r) => `M${x},${y - r} L${x + r},${y} L${x},${y + r} L${x - r},${y} Z`;
      const word = (col, wd, r) => ar.map(d => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${wd}" stroke-linejoin="miter" stroke-linecap="butt"/>`).join('') + dots.map(([x, y]) => p(dm(x, y, r), col)).join('');
      return `<defs><path id="ryb" d="M${P(q(189, 114))} A189,189 0 0 0 ${P(q(189, 26))}"/></defs>` + box(-14, -30, 528, 542)
        + sil(K, 38) + sil(W, 24) + sil(K, 9)
        + dot(c, c, 194, SL) + range(24, i => p(poly([[c, c], q(193, i * 15), q(193, i * 15 + 7.5)]), SH))
        // mane
        + [...locks].reverse().map(d => p(d, S, 7, K)).join('') + locks.map((d, i) => { const a = -92 + i * 12.5, len = 34 - i * .4, wd = 62 - i * 1.3; return ln(`M${P(q(O - 2, a + 3))} Q${P(q(O - 14 + wd * .72, a + len * .45))} ${P(q(O - 14 + wd * .84, a + len * .82))}`, SH, 4) + ln(`M${P(q(O, a + 10))} Q${P(q(O - 14 + wd * .4, a + len * .55))} ${P(q(O - 14 + wd * .62, a + len * .8))}`, SD, 4); }).join('')
        // neck
        + p(NECK, K, 8, K) + clip('ryn', NECK, p(poly([...as.map(a => q(O - w(a) * .1, a)), ...[...as].reverse().map(a => q(O - w(a) * .45, a))]), G) + ln('M' + as.slice(4, 44).map(a => P(q(O - w(a) * .16, a))).join(' L'), GL, 6) + ln('M' + as.map(a => P(q(O - w(a) + 1, a))).join(' L'), S, 7))
        // head
        + p(EAR2, K, 7, K) + p(EAR2, G) + p(HEAD, K, 8, K) + clip('ryh', HEAD, p('M130,100 C112,140 112,190 102,232 C94,264 74,292 68,318 C96,300 118,262 124,226 C130,186 140,140 176,110 Z', G) + p('M204,190 C206,226 186,262 154,274 C176,240 186,214 204,190 Z', G) + ln('M112,128 C100,160 98,196 92,226 C84,254 64,286 56,312', GL, 6)) + ln('M116,344 C122,322 136,304 156,290 C186,284 212,256 214,222 C216,196 232,170 262,152', S, 5)
        + p(EAR, K, 7, K) + p('M154,70 C144,46 146,24 154,8 C168,26 176,46 176,66 Z', S) + p('M160,68 C154,48 156,34 160,24 C168,38 174,52 176,66 Z', SD)
        + p(FORE, S, 7, K) + ln('M168,58 C142,70 126,92 116,112', SH, 5) + ln('M174,82 C156,98 146,116 142,136', SD, 5)
        // eye, nostril, mouth
        + p('M140,186 C152,172 172,174 180,190 C168,200 150,200 140,186 Z', S, 5, K) + dot(162, 187, 7, K) + dot(165, 184, 2.4, W) + ln('M134,184 C148,164 174,164 188,186', GL, 5) + p('M60,318 C64,306 78,306 82,318 C76,326 66,326 60,318 Z', S) + ln('M60,344 C74,346 90,340 102,328', S, 5)
        // bridle
        + ln('M92,262 C110,276 132,290 152,292', K, 21) + ln('M92,262 C110,276 132,290 152,292', S, 13) + ln('M96,264 C112,277 132,288 150,291', R, 5, ' stroke-dasharray="1 11"') + ln('M118,280 C150,260 180,220 214,150', K, 18) + ln('M118,280 C150,260 180,220 214,150', S, 11) + ln('M122,277 C152,256 182,216 212,154', R, 4.5, ' stroke-dasharray="1 11"') + dot(120, 280, 13, S, 5, K) + dot(120, 280, 5, R)
        // the city
        + `<g transform="translate(129 104) scale(.61)"><g transform="translate(0 8)">${word(SK, 24, 17)}</g>${word(K, 24, 17)}</g>`
        + onPath('ryb', 46, SL, 'Rockwell, DejaVu Serif, serif', 'RIYADH', 212, ' font-weight="800"'); } };

  // ---------- Surabaya: a shark at one end, a crocodile at the other ----------
  out['surabaya_sharks_1999.png'] = { colors: ['#0B6E6E', '#A7B1B7'],
    about: 'The story told in Surabaya is that a shark, sura, fought a crocodile, baya, and that the city is named for the pair of them. Scholars doubt it, and one other reading of the name is a Javanese phrase about facing danger bravely, but the two animals have been on the city\'s seal since Dutch times. The 1999 mark stops trying to separate them. They are one S, shark at the top and crocodile at the bottom, joined in the middle by a row of tumpal, the triangles found at the head of a Javanese batik sarong. The club is still the Sharks, so he gets the top.',
    svg: () => { const T = '#0B6E6E', TL = '#1F9A93', TH = '#7AD0C4', TD = '#064A4C', K = '#04262A', A = '#A7B1B7', AL = '#CBD3D7', AH = '#EDF2F4', AD = '#73818A', W = '#FFFFFF', C = '#F6F0DA', CD = '#CFC6A2', RD = '#8E1D2B', Y = '#F2B632', FN = 'Impact, DejaVu Sans, sans-serif';
      const SP = walk([[270, 74], [150, 56], [60, 90], [66, 176], [74, 262], [170, 266], [250, 292], [340, 320], [434, 340], [430, 424], [424, 512], [310, 524], [226, 510]], 24), H = 54;
      const BODY = strip(SP, H, -H), mid = SP.length >> 1, up = SP.slice(0, mid + 1), dn = SP.slice(mid);
      const g = (tr, s) => `<g transform="${tr}">${s}</g>`, ST = 'translate(262 74) rotate(9) scale(1.12)', CT = 'translate(236 511) rotate(-4) scale(-1.08 1.08)';
      const SU = 'M0,-49 C70,-62 130,-44 186,-8 C196,2 190,14 176,14 C146,12 112,16 76,36 L0,40 Z', SL = 'M0,49 C50,66 104,72 142,62 C152,56 150,48 140,46 C116,46 94,42 76,36 L0,0 Z', SM = 'M70,34 L180,10 L146,52 Z';
      const CU = 'M0,-50 C26,-54 34,-76 58,-76 C80,-76 84,-52 104,-44 C140,-34 170,-36 192,-46 C212,-52 226,-38 222,-22 C176,-14 120,-8 66,10 L0,30 Z', CL = 'M0,50 C60,64 130,66 196,56 C210,50 206,38 194,36 C150,34 106,26 66,10 L0,0 Z', CM = 'M60,10 L216,-20 L196,42 Z';
      const FIN = 'M236,34 C206,0 176,-34 122,-56 C132,-22 130,14 104,60 Z';
      const PEC = 'M160,76 C146,122 112,166 58,204 C56,150 76,96 120,62 Z';
      const LEG = 'M392,312 C420,296 446,292 466,300 C474,284 488,276 500,278 C498,288 496,294 492,300 C506,296 518,300 526,310 C514,314 508,316 500,316 C510,322 516,332 514,344 C502,340 494,334 486,330 C478,346 462,360 444,372 Z';
      const word = (t, x, y, w, c, e = '') => `<g transform="translate(${x} ${y}) skewX(-9)">${text(0, 0, 80, c, FN, t, fit(w) + e)}</g>`;
      const side = SP[10].nx < 0 ? 1 : -1, off = (v, o) => [v.x + v.nx * side * o, v.y + v.ny * side * o]; // `side`: the sign of the normal that points to the back
      const WS = (c, e) => word('SURA', 402, 250, 176, c, e), WB = (c, e) => word('BAYA', 92, 404, 176, c, e);
      const heads = (c, w) => g(ST, p(SU, c, w, c) + p(SL, c, w, c)) + g(CT, p(CU, c, w, c) + p(CL, c, w, c));
      const SC = [31, 34, 37, 40, 43, 46], sil = (c, w) => p(BODY, c, w, c) + SC.map(i => dot(...off(dn[i], H + 8), 6, c, w, c)).join('') + heads(c, w * .92) + p(FIN, c, w, c) + p(LEG, c, w, c) + WS(c, halo(c, w + 2)) + WB(c, halo(c, w + 2));
      const tooth = (x, y, a, s = 1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">` + p('M-7,-3 L0,17 L7,-3 Z', W, 3.6, K) + '</g>';
      const scute = i => { const v = dn[i], [x, y] = off(v, H - 6), a = Math.atan2(v.ny * side, v.nx * side) * 180 / Math.PI + 90; return `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(a)})">` + p('M-14,8 L3,-26 L14,8 Z', TL, 6, K) + '</g>'; };
      // the join: a row of tumpal triangles
      const m0 = dn[0], tx = m0.ny, ty = -m0.nx, J = (o, k) => [m0.x + m0.nx * o + tx * k, m0.y + m0.ny * o + ty * k];
      const zig = Array.from({ length: 11 }, (_, i) => J(-H - 6 + i * (2 * H + 12) / 10, i % 2 ? 26 : -26));
      return box(-34, -78, 580, 676)
        + sil(K, 38) + sil(W, 25) + sil(K, 10)
        // fin and leg behind the body
        + p(FIN, A, 7, K) + clip('sbf', FIN, p('M118,-56 C160,-30 176,0 176,40 H100 Z', AD) + ln('M136,-44 C176,-24 202,2 222,28', AH, 7))
        + p(LEG, T, 7, K) + clip('sbg', LEG, ln('M400,316 C430,302 450,300 470,306', TH, 6) + p('M430,380 C450,350 470,336 490,326 L520,350 L460,390 Z', TD))
        + SC.map(scute).join('')
        // body
        + p(BODY, A) + clip('sbb', BODY, p(strip(up, side * H, side * (H - 16)), AL) + ln('M' + up.map(v => P(off(v, H - 10))).join(' L'), AH, 5.5) + p(strip(up, -side * 2, -side * 16), AD) + p(strip(up, -side * 14, -side * H), W) + p(strip(up, -side * 36, -side * H), AL)
          + `<clipPath id="sbz"><path d="${poly([...zig, J(H + 6, 50), J(-H - 6, 50)])}"/><path d="${strip(dn.slice(4), H + 8, -H - 8)}"/></clipPath><g clip-path="url(#sbz)">` + (p(strip(SP, H, -H), T) + p(strip(dn, side * H, side * (H - 14)), TL) + p(strip(dn, -side * 20, -side * H), C) + p(strip(dn, -side * 40, -side * H), CD)
            + dn.map((v, i) => i % 4 === 2 ? ln(`M${P(off(v, -20))} L${P(off(v, -H))}`, T, 4) : '').join('')
            + dn.map((v, i) => i % 4 === 0 ? [26, 6, -10].map((o, k) => dot(...off(dn[Math.min(dn.length - 1, i + (k % 2) * 2)], o), 8 - k, k % 2 ? TL : TD)).join('') : '').join('')) + '</g>'
          + ln('M' + zig.map(P).join(' L'), K, 7) + p(PEC, AD, 7, K) + ln('M140,84 C118,96 96,122 82,156', AH, 6))
        + [H, -H].map(o => ln('M' + SP.map(v => P(off(v, o))).join(' L'), K, 7)).join('')
        // shark
        + g(ST, p(SM, RD, 6, K) + p(SL, A) + clip('sbl', SL, p('M-10,20 C50,44 100,56 160,50 V80 H-10 Z', W) + p('M-10,33 C50,54 100,60 160,56 V80 H-10 Z', AL)) + ln('M76,36 C94,42 116,46 140,46 C150,48 152,56 142,62 C104,72 50,66 0,49', K, 6.5)
          + tooth(92, 42, 186, .8) + tooth(108, 46, 184, .9) + tooth(125, 47, 182, .9) + tooth(140, 48, 182, .8)
          + p(SU, A) + clip('sbu', SU, p('M0,-49 C70,-62 130,-44 186,-8 L170,0 C120,-30 60,-42 0,-34 Z', AL) + ln('M-6,-40 C80,-52 130,-36 172,-8', AH, 5) + p('M-4,2 C30,6 60,8 96,12 L-4,16 Z', AD) + p('M-4,12.5 C60,16 120,4 190,4 V20 L76,40 L-4,46 Z', W) + p('M-4,32 C30,34 54,36 76,36 L70,52 H-4 Z', AL)) + ln('M0,-49 C70,-62 130,-44 186,-8 C196,2 190,14 176,14 C146,12 112,16 76,36 L62,38', K, 6.5)
          + tooth(168, 15, 4, 1) + tooth(152, 14, 6, 1.05) + tooth(136, 16, 10, 1.05) + tooth(120, 19, 14, 1) + tooth(104, 24, 20, .9)
          + p('M92,-20 L122,-14 C120,0 100,2 92,-20 Z', Y, 5, K) + dot(110, -10, 4, K) + ln('M84,-28 L126,-15', K, 7) + dot(160, -10, 3.5, K) + [16, 30, 44].map(x => ln(`M${x},-18 C${x - 10},-2 ${x - 10},14 ${x - 2},28`, K, 5.5)).join(''))
        // crocodile
        + g(CT, p(CM, RD, 6, K) + p(CL, T) + clip('sbc', CL, p('M-10,20 C60,42 130,50 210,46 V80 H-10 Z', C) + p('M-10,37 C60,56 130,60 210,54 V80 H-10 Z', CD)) + ln('M66,10 C106,26 150,34 194,36 C206,38 210,50 196,56 C130,66 60,64 0,50', K, 6.5)
          + [[92, 22], [112, 28], [132, 32], [152, 35], [172, 37], [190, 37]].map(([x, y], i) => tooth(x, y, 184, i % 2 ? .95 : .72)).join('')
          + p(CU, T) + clip('sbv', CU, p('M0,-50 C26,-54 34,-76 58,-76 C80,-76 84,-52 104,-44 C140,-34 170,-36 192,-46 L222,-40 L214,-32 C170,-20 120,-22 90,-34 C60,-44 30,-40 0,-32 Z', TL) + ln('M36,-60 C50,-72 70,-70 78,-56 M106,-38 C140,-28 170,-30 194,-40', TH, 5) + [[20, -14], [40, -6], [22, 8], [112, -20], [134, -20], [156, -22], [178, -24]].map(([x, y]) => dot(x, y, 5, TD)).join('')) + ln('M10,-52 C28,-56 36,-76 58,-76 C80,-76 84,-52 104,-44 C140,-34 170,-36 192,-46 C212,-52 226,-38 222,-22 C176,-14 120,-8 66,10 L48,16', K, 6.5)
          + [[88, 4], [108, -2], [128, -7], [148, -11], [168, -14], [188, -17], [208, -20]].map(([x, y], i) => tooth(x, y, 10, i % 2 ? .75 : 1.02)).join('')
          + p('M44,-48 C54,-62 72,-60 80,-46 C68,-38 54,-38 44,-48 Z', Y, 5, K) + `<ellipse cx="62" cy="-49" rx="3.6" ry="8" fill="${K}"/>` + dot(202, -38, 4, K))
        + g('translate(0 5)', WS(TD, halo(K, 16)) + WB(TD, halo(K, 16))) + WS(AH, halo(K, 14)) + WB(TH, halo(K, 14)); } };

  // ---------- All-Star Game 1999: a lion from Chợ Lớn ----------
  out['allstar_1999.png'] = { colors: ['#F2A91C', '#C8202F', '#1D8F7A', '#F06A9B'],
    about: 'Ho Chi Minh City hosts the 1999 All-Star Game, and a lion delivers the invitation. The drums and lions belong above all to Chợ Lớn, the old Chinese quarter, whose troupes dance at Tết, at the Mid-Autumn Festival and whenever a new shop opens its doors. The heads are made of bamboo and papier-mâché, with eyes that blink and a mouth that opens, and the mirror on the forehead is there to frighten evil spirits with a look at themselves. On this one the mirror sits in a gold star. The scroll in his mouth says Trận đấu các ngôi sao, the game of the stars.',
    svg: () => { const Y = '#F7B52A', YL = '#FFD868', YH = '#FFF0B8', YD = '#D17A0C', K = '#2A0B12', R = '#C8202F', RL = '#EA5146', RD = '#851322', G = '#1D8F7A', GL = '#5CC7AE', GD = '#0F5E52', M = '#F06A9B', ML = '#FFB2CC', MD = '#B93A6C', W = '#FFFFFF', F = '#FFF8EA', FS = '#E6D3BC', FN = 'Segoe UI Black, Segoe UI, DejaVu Sans, sans-serif';
      const HEAD = 'M250,34 C330,30 398,72 416,142 C428,176 440,210 436,248 C430,290 396,312 350,316 H150 C104,312 70,290 64,248 C60,210 72,176 84,142 C102,72 170,30 250,34 Z';
      const EAR = 'M92,150 C60,120 22,112 -14,126 C-6,166 26,196 74,206 Z';
      const HORN = 'M224,44 C226,14 236,-12 256,-34 C272,-10 278,16 276,44 Z';
      const JAW = 'M96,292 C110,356 150,396 250,398 C350,396 390,356 404,292 Z';
      const SCR = 'M132,300 H368 V592 H132 Z', ROD = 'M108,588 H392 V618 H108 Z';
      // tufts of fur, each [x, y, angle]
      const fur = (pts, len, c, sh, w = 6) => pts.map(([x, y, a]) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(a)})">` + p(`M-15,-6 C-17,${n1(len * .4)} -9,${n1(len * .8)} 0,${len} C9,${n1(len * .8)} 17,${n1(len * .4)} 15,-6 Z`, c, w, K) + ln(`M5,4 C8,${n1(len * .4)} 6,${n1(len * .6)} 2,${n1(len * .8)}`, sh, 4) + '</g>').join('');
      const pom = (x, y, r, c, l, d) => dot(x, y, r, d, 7, K) + range(12, i => { const [a, b] = at(x, y, r * .72, i * 30); return dot(a, b, r * .28, i > 5 ? c : d); }) + dot(x, y, r * .74, c) + dot(x - r * .25, y - r * .28, r * .34, l);
      const beard = [-1, 1].flatMap(s => [[140, 350, 4], [78, 300, 26], [98, 316, 20], [118, 334, 13]].map(([x, y, a]) => s < 0 ? [x, y, a] : [500 - x, y, -a]));
      const sil = (c, w) => [HEAD, HORN, JAW, SCR, ROD].map(d => p(d, c, w, c)).join('') + both(p(EAR, c, w, c)) + beard.map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})">${p('M-15,-6 C-17,30 -9,60 0,76 C9,60 17,30 15,-6 Z', c, w, c)}</g>`).join('') + [150, 350].map(x => dot(x, 2, 27, c, w, c)).join('') + [108, 392].map(x => dot(x, 603, 15, c, w, c)).join('');
      const star = (x, y, r) => 'M' + Array.from({ length: 10 }, (_, i) => P(at(x, y, i % 2 ? r * .42 : r, -90 + i * 36))).join(' L') + ' Z';
      const T1 = (y, s, w, t, c, e = '') => text(250, y, s, c, FN, t, fit(w) + e);
      return box(-36, -56, 572, 692)
        + sil(K, 40) + sil(W, 26) + sil(K, 10)
        // pompoms on springs, horn, ears
        + both(ln('M160,20 C166,36 172,46 180,60', K, 14) + ln('M160,20 C166,36 172,46 180,60', YL, 6)) + pom(150, 2, 27, M, ML, MD) + pom(350, 2, 27, M, ML, MD)
        + both(p(EAR, G, 8, K) + p('M80,158 C54,138 28,132 4,138 C14,164 38,182 72,190 Z', M) + p('M76,170 C56,156 40,150 20,150 C32,166 48,176 72,184 Z', MD))
        + p(HORN, G, 8, K) + clip('sgn', HORN, p('M254,-40 C250,-10 250,20 252,50 H290 V-40 Z', GD) + [30, 12, -6].map(y => ln(`M220,${y} C240,${y + 8} 262,${y + 8} 284,${y}`, YL, 6)).join(''))
        // jaw
        + p(JAW, RD, 8, K) + clip('sgj', JAW, p('M130,300 H370 V360 H130 Z', '#4A0A16'))
        + fur(beard, 76, F, FS)
        // head
        + p(HEAD, Y, 9, K) + clip('sgh', HEAD, p('M40,220 C120,250 380,250 460,220 V330 H40 Z', YD) + p('M250,30 C330,30 398,72 416,142 C360,110 300,96 250,96 C200,96 140,110 84,142 C102,72 170,30 250,34 Z', YL)
          + both(p('M250,96 C200,96 140,110 84,142 L72,184 C120,140 186,122 250,124 Z', R) + ln('M84,162 C130,130 190,114 250,114', YH, 5, ' stroke-dasharray="1 13"') + [[120, 88], [152, 66], [190, 52]].map(([x, y]) => dot(x, y, 9, G) + dot(x, y, 4, YH)).join('')))
        // mirror on the forehead
        + p(star(250, 84, 52), YL, 9, K) + range(5, i => p(`M250,84 L${P(at(250, 84, 52, -90 + i * 72))} L${P(at(250, 84, 21.8, -54 + i * 72))} Z`, YD)) + dot(250, 84, 17, '#BFE6EE', 5, K) + p('M240,92 L258,72 L263,77 L246,97 Z', W)
        // eyes
        + both(`<ellipse cx="160" cy="190" rx="56" ry="46" fill="${G}" stroke="${K}" stroke-width="8"/>` + `<ellipse cx="160" cy="190" rx="47" ry="37" fill="${GL}"/>` + `<ellipse cx="163" cy="194" rx="38" ry="31" fill="${W}" stroke="${K}" stroke-width="6"/>` + dot(174, 198, 20, K) + dot(174, 198, 13, R) + dot(174, 198, 7, K) + dot(180, 190, 5, W)
          + fur([[106, 172, 128], [120, 150, 142], [142, 138, 160], [168, 136, 178], [194, 144, 196]], 30, F, FS, 5) + p('M100,196 C104,150 150,132 206,158 C216,164 220,172 220,180 C180,160 134,164 100,196 Z', G, 6, K) + ln('M118,170 C140,152 172,150 202,164', GL, 5))
        // nose and cheeks
        + both(p('M250,196 C224,196 212,216 214,236 C196,236 188,252 196,264 C206,276 232,274 250,274 Z', R, 8, K) + p('M206,250 C212,242 226,246 226,256 C222,264 208,262 206,250 Z', K) + dot(112, 262, 22, M, 6, K) + ln('M112,262 m-10,2 a10,10 0 1 1 10,10', MD, 5)) + p('M242,201 H258 V269 H242 Z', R) + p('M236,206 C240,200 260,200 264,206 L260,222 H240 Z', RL)
        // the scroll
        + p(SCR, R, 9, K) + p('M132,300 H368 V334 H132 Z', RD) + p('M144,300 V584 H356 V300', 'none', 4, YL) + p('M132,576 H368 V592 H132 Z', RD)
        // upper lip, teeth and its fringe
        + both(range(3, i => p(`M${142 + i * 38},300 h30 v20 q-15,12 -30,0 Z`, W, 5, K)))
        + p('M76,276 C130,300 200,284 250,284 C300,284 370,300 424,276 C424,304 390,320 350,316 C310,308 280,306 250,306 C220,306 190,308 150,316 C110,320 76,304 76,276 Z', G, 7, K) + ln('M92,292 C140,306 200,294 250,294 C300,294 360,306 408,292', YL, 5, ' stroke-dasharray="1 13"')
        + p(ROD, Y, 8, K) + p('M110,592 H390 V599 H110 Z', YH) + [108, 392].map(x => dot(x, 603, 15, G, 7, K) + dot(x - 4, 599, 5, GL)).join('')
        // the lettering
        + T1(357, 25, 184, 'TRẬN ĐẤU CÁC', YH) + T1(442, 80, 184, 'NGÔI', YL, halo(K, 9)) + T1(512, 76, 178, 'SAO', YL, halo(K, 9)) + T1(540, 22, 186, 'TP. HỒ CHÍ MINH', W) + T1(570, 30, 100, '1999', YL); } };

  return out;
};
