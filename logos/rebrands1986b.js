// The 1986 alternate marks (cap insignia and sleeve patches) of Seattle, Indianapolis, Omaha, Caracas and San Antonio.
// One idea each that reads at 32px, drawn richly: two or three tones per color, light from the upper left, texture in the main shape.
// `data-edge` marks the outline.
module.exports = () => {
  const out = {};
  const p = (d, fill, w = 0, stroke = 'none') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const ln = (d, c, w) => p(d, 'none', w, c);
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const mirror = s => `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const flip = s => s + mirror(s);
  const at = (x, y, a, s, k = 1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${s}</g>`;
  const clip = (id, d, s) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${s}</g>`;
  const pts = a => a.map(q => q.map(v => +v.toFixed(1)).join(',')).join(' L');
  const poly = a => 'M' + pts(a) + ' Z';
  const bez = (a, t) => { const u = 1 - t; return [0, 1].map(i => u * u * u * a[0][i] + 3 * u * u * t * a[1][i] + 3 * u * t * t * a[2][i] + t * t * t * a[3][i]); };
  const lerp = (stops, t) => { for (let i = 1; i < stops.length; i++) if (t <= stops[i][0]) { const [a, x] = stops[i - 1], [b, y] = stops[i], k = (t - a) / (b - a), s = k * k * (3 - 2 * k); return x + (y - x) * s; } return stops[stops.length - 1][1]; };
  const rim = (sil, K, W, C = K) => sil(C, 52) + sil(W, 32) + sil(K, 14);

  // ---------- Seattle: the salmon S ----------
  out['seattle_mariners_alt_1986.png'] = { colors: ['#0C2C56', '#005C5C', '#FFFFFF'], about: 'A cap insignia: a salmon bent into an S. Salmon come in from the Pacific every year and pass right through Seattle, up the fish ladder beside the Ballard Locks, on their way to Lake Washington and the streams where they were hatched. The ladder was rebuilt in 1976, and people can stand at windows below the water and watch them go by.',
    svg: () => { const N = '#0C2C56', NL = '#2B5C93', NLL = '#6F9CC8', T = '#005C5C', TL = '#1E9490', TLL = '#7FD3C8', K = '#07172E', W = '#FFFFFF', S = '#EAF3F2', SD = '#B4CDD2', G = '#F2B632';
      const seg = [[[402, 172], [396, 48], [126, 26], [126, 160]], [[126, 262], [376, 236], [376, 344]], [[376, 468], [196, 474], [112, 392]]];
      const A = [seg[0], [seg[0][3], ...seg[1]], [seg[1][2], ...seg[2]]];
      const C = u => { const i = Math.min(2, Math.floor(u * 3)); return bez(A[i], u * 3 - i); };
      const nrm = u => { const a = C(Math.max(0, u - .004)), b = C(Math.min(1, u + .004)), l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; };
      const hw = u => lerp([[0, 20], [.025, 36], [.08, 48], [.2, 55], [.5, 58], [.7, 47], [.9, 24], [1, 23]], u);
      // k from -1 (the back) to 1 (the belly)
      const at2 = (u, k) => { const c = C(u), n = nrm(u), w = hw(u) * k; return [c[0] - n[0] * w, c[1] - n[1] * w]; };
      const run = (k, a = 0, b = 1) => Array.from({ length: 61 }, (_, i) => at2(a + (b - a) * i / 60, k));
      const strip = (k1, k2, a = 0, b = 1) => poly([...run(k1, a, b), ...run(k2, a, b).reverse()]);
      const BODY = strip(-1, 1);
      const TAIL = 'M130,418 C104,416 74,436 42,474 C30,436 34,404 52,376 C40,346 48,312 76,284 C92,326 116,352 146,366 Z';
      const fin = (u, k, len, back, wd) => { const a = at2(u, k * .9), b = at2(u + wd, k * .9), n = nrm(u + wd), s = -k; const tip = [b[0] + n[0] * len * s, b[1] + n[1] * len * s], c = C(u + wd + .02), d = C(u + wd), l = Math.hypot(c[0] - d[0], c[1] - d[1]); tip[0] += (c[0] - d[0]) / l * back; tip[1] += (c[1] - d[1]) / l * back; return `M${pts([a])} Q${pts([[(a[0] + tip[0]) / 2 + n[0] * s * 12, (a[1] + tip[1]) / 2 + n[1] * s * 12]])} ${pts([tip])} Q${pts([[(b[0] + tip[0]) / 2, (b[1] + tip[1]) / 2]])} ${pts([b])} Z`; };
      const D = fin(.4, -1, 50, 22, .1), V = fin(.55, 1, 40, 26, .06), AN = fin(.74, 1, 36, 24, .07);
      const sil = (c, w) => [BODY, TAIL, D, V, AN].map(d => p(d, c, w, c)).join('');
      const scales = []; for (let i = 0; i < 34; i++) for (let j = 0; j < 4; j++) { const u = .235 + i * .0195 + (j % 2) * .00975, k = -.42 + j * .27; if (u > .9) continue; const a = at2(u, k - .15), m = at2(u + .013, k), b = at2(u, k + .15); scales.push(`M${pts([a])} Q${pts([m])} ${pts([b])}`); }
      const spots = [[.25, -.72], [.3, -.55], [.35, -.76], [.4, -.6], [.46, -.74], [.52, -.58], [.58, -.75], [.64, -.6], [.7, -.72], [.76, -.6], [.17, -.7]].map(([u, k]) => { const q = at2(u, k); return dot(q[0], q[1], 5, K); }).join('');
      const e = at2(.085, -.3), g0 = at2(.185, -.8), g1 = at2(.215, .1), g2 = at2(.165, .92), m0 = at2(0, .1), m1 = at2(.1, .3), pf = at2(.215, .42);
      return box(10, -4, 474, 540) + rim(sil, K, W, N)
        + p(D, N, 8, K) + [V, AN].map(d => p(d, TL, 8, K)).join('')
        + p(TAIL, N, 9, K) + clip('se86t', TAIL, p('M150,390 L52,376 L76,284 L40,320 L30,390 Z', NL) + ln('M130,384 L66,316 M126,388 L52,348 M126,398 L50,410 M130,406 L52,446', NLL, 5)) + ln(TAIL, K, 9)
        + p(BODY, S, 9, K) + clip('se86b', BODY, p(strip(.62, 1.1), SD) + p(strip(-1.1, .3), TL) + p(strip(-1.1, -.12), T) + p(strip(-1.1, -.36), N) + p(strip(-.98, -.82, .12, .5), NL) + ln('M' + pts(run(.3, .2, .93)), TLL, 6)
          + scales.map(d => ln(d, TLL, 3)).join('') + spots
          + p(poly([...run(-1.1, 0, .205), ...run(1.1, 0, .175).reverse()]), S) + p(poly([...run(-1.1, 0, .205), ...run(-.1, 0, .215).reverse()]), N) + p(poly([...run(-.98, .02, .15), ...run(-.72, .02, .15).reverse()]), NL) + p(poly([...run(-.1, 0, .215), ...run(.16, 0, .205).reverse()]), TL)
          + ln(`M${pts([g0])} Q${pts([g1])} ${pts([g2])}`, K, 8) + ln(`M${pts([m0])} Q${pts([at2(.045, .02)])} ${pts([m1])}`, K, 8))
        + ln(BODY, K, 9)
        + p(`M${pts([pf])} L${pts([at2(.33, .5)])} L${pts([at2(.3, .95)])} Z`, TL, 7, K)
        + dot(e[0], e[1], 12, G, 6, K) + dot(e[0], e[1], 5, K) + dot(e[0] - 3, e[1] - 4, 2.6, W); } };

  // ---------- Indianapolis: the driver's helmet ----------
  out['indianapolis_racers_alt_1986.png'] = { colors: ['#FF6600', '#111111', '#FFFFFF'], about: 'A driver\'s helmet, visor down, with the checkered flag running back over the crown. For most of the Indianapolis 500\'s history the drivers\' faces were out in the wind behind goggles. In 1968 Dan Gurney wore a helmet there that closed over the chin, the first full-face helmet in the 500, and within a few years the rest of the field had followed.',
    svg: () => { const O = '#FF6600', OL = '#FF9A4A', OLL = '#FFD0A0', OD = '#C24400', K = '#111111', K2 = '#2E3036', K3 = '#5A5F6A', W = '#FFFFFF', S = '#D5D9DF', B = '#8FA3B5';
      const H = 'M236,52 C346,48 424,112 446,206 L454,300 C470,322 480,350 476,378 C472,410 452,430 420,436 C350,448 280,446 214,440 C168,436 130,430 104,416 C70,376 46,312 48,240 C52,130 128,56 236,52 Z';
      const VIS = 'M288,186 C340,176 404,180 446,200 C458,232 464,268 460,304 C400,322 340,320 286,304 C264,292 258,272 258,244 C258,214 268,192 288,186 Z';
      const TRIM = 'M96,404 C180,432 340,440 460,412 C456,432 440,446 420,450 C300,466 180,458 110,434 C100,426 96,414 96,404 Z';
      const sil = (c, w) => p(H, c, w, c) + p(TRIM, c, w, c);
      // the checkered band: squares between two curves over the crown
      const a1 = [[420, 128], [330, 66], [190, 70], [56, 214]], a2 = [[436, 182], [330, 128], [196, 150], [64, 340]];
      const q = (t, k) => { const x = bez(a1, t), y = bez(a2, t); return [x[0] + (y[0] - x[0]) * k, x[1] + (y[1] - x[1]) * k]; };
      const NC = 12, NR = 3; let ch = ''; const line = (k) => Array.from({ length: 31 }, (_, i) => q(-.06 + 1.14 * i / 30, k));
      for (let i = 0; i < NC; i++) for (let j = 0; j < NR; j++) { const t0 = -.04 + 1.1 * i / NC, t1 = -.04 + 1.1 * (i + 1) / NC; ch += p(poly([q(t0, j / NR), q((t0 + t1) / 2, j / NR), q(t1, j / NR), q(t1, (j + 1) / NR), q((t0 + t1) / 2, (j + 1) / NR), q(t0, (j + 1) / NR)]), (i + j) % 2 ? (j === 2 ? S : W) : K); }
      const bandD = poly([...line(0), ...line(1).reverse()]);
      return box(20, 24, 484, 462) + rim(sil, K, W, O)
        + p(H, O, 9, K) + clip('in86', H, p('M40,230 C60,120 140,60 240,56 C330,50 400,90 430,150 L400,140 C330,90 200,80 130,150 C90,190 80,250 84,310 L50,330 Z', OL) + p('M60,330 C120,380 200,396 270,392 C350,392 430,390 490,360 V460 H90 Z', OD)
          + p('M100,208 C124,150 170,112 230,98 C180,130 150,170 138,214 Z', OLL)
          + ln('M' + pts(line(0)), K, 10) + ln('M' + pts(line(1)), K, 10) + ch + ln('M' + pts(line(-.13)), W, 7)
          + ln(VIS, K, 40) + ln(VIS, K2, 26)
          // the chin bar's vents
          + [0, 1, 2].map(i => at(356 + i * 32, 366 - i * 3, -4, `<rect x="-10" y="-17" width="20" height="34" rx="7" fill="${K}"/><rect x="-6" y="-13" width="6" height="26" rx="3" fill="${K3}"/>`)).join('')
          + ln('M96,372 C180,402 250,408 316,404', OL, 6))
        + ln(H, K, 9)
        + p(VIS, K2, 11, K) + clip('in86v', VIS, p('M250,170 H470 V240 C400,216 330,216 250,236 Z', K3) + p('M250,170 H470 V204 C400,188 330,190 250,206 Z', B) + p('M340,170 H384 L352,330 H308 Z M402,170 H416 L384,330 H370 Z', W).replace('/>', ' opacity=".55"/>') + p('M250,286 C330,310 410,308 470,290 V330 H250 Z', K)) + ln(VIS, K, 10)
        + dot(262, 246, 25, OD, 9, K) + dot(262, 246, 15, S, 4, K) + dot(258, 241, 5, W) + ln('M254,254 L270,238', K, 4)
        + p(TRIM, K2, 9, K) + ln('M112,420 C190,444 330,450 446,428', K3, 6); } };

  // ---------- Omaha: the siren ----------
  out['omaha_storm_chasers_alt_1986.png'] = { colors: ['#85714D', '#002D72', '#FFFFFF'], about: 'The sound every town on the Great Plains listens for in spring. On May 6, 1975, a tornado warning went out for Omaha and fifteen minutes later the sirens sounded. The storm tore through the western side of the city, along 72nd Street, and hurt more than a hundred people, but three died where it could have been many more. The mark is the horn of a warning siren with a bolt of lightning coming out of it.',
    svg: () => { const T = '#85714D', TL = '#B8A174', TLL = '#E2D2A8', TD = '#5A4A2E', N = '#002D72', NL = '#2A62B4', NLL = '#7BA6E0', ND = '#001A45', K = '#07122A', W = '#FFFFFF', Y = '#FFC72C', YL = '#FFEB9A', YD = '#E0901A';
      const el = (rx, ry, dx = 0) => { const a = -14 * Math.PI / 180, cx = 168 + dx, cy = 198; return poly(Array.from({ length: 60 }, (_, i) => { const t = i * Math.PI / 30, sq = v => Math.sign(v) * Math.pow(Math.abs(v), .82), x = rx * sq(Math.cos(t)), y = ry * sq(Math.sin(t)); return [cx + x * Math.cos(a) - y * Math.sin(a), cy + x * Math.sin(a) + y * Math.cos(a)]; })); };
      const HORN = 'M122,32 C190,40 230,150 366,176 L436,160 L450,262 L388,268 C310,284 262,320 212,366 Z';
      const BOXY = 'M390,138 C420,126 462,122 480,132 C496,170 502,232 494,276 C474,290 430,296 404,290 C392,240 386,186 390,138 Z';
      const POST = 'M356,266 H424 L432,356 L440,480 H342 L350,356 Z';
      const BASE = 'M316,470 H466 V506 H316 Z';
      const BOLT = 'M168,150 L30,330 L108,326 L34,512 L236,276 L150,284 L222,166 Z';
      const sil = (c, w) => [el(84, 172), HORN, BOXY, POST, BASE, BOLT].map(d => p(d, c, w, c)).join('');
      const ribs = 'M214,92 C262,150 278,250 252,330 M280,140 C308,184 314,246 298,296 M340,164 C356,194 360,240 350,280';
      return box(4, -10, 520, 550) + rim(sil, K, W, N)
        + p(POST, N, 9, K) + p('M356,266 H384 L372,480 H342 L350,356 Z', NL) + ln('M352,400 H436 M354,340 H430', K, 7) + ln(POST, K, 9) + p(BASE, N, 9, K) + p('M322,476 H460 V486 H322 Z', NL)
        + p(HORN, T, 9, K) + clip('om86h', HORN, p('M120,20 C190,40 230,150 366,176 L440,150 V196 L360,212 C280,204 230,150 180,110 Z', TL) + p('M120,20 C190,40 230,150 366,176 L440,162 V178 L362,194 C260,180 210,100 170,60 Z', TLL) + p('M190,390 C250,310 320,254 390,242 L460,236 V300 L330,300 L220,390 Z', TD) + ln(ribs, K, 6)) + ln(HORN, K, 9)
        + p(BOXY, T, 9, K) + clip('om86x', BOXY, p('M380,120 H500 V176 C460,166 420,170 388,182 Z', TL) + p('M380,120 H500 V146 C460,138 420,142 388,152 Z', TLL) + p('M390,250 C430,262 470,258 510,244 V300 H390 Z', TD) + ln('M416,196 L482,186 M418,216 L484,206 M420,236 L486,226', K, 7)) + ln(BOXY, K, 9)
        // the mouth: a tan lip and the dark throat
        + p(el(84, 172), TL, 9, K) + clip('om86m', el(84, 172), p('M40,0 H200 L110,120 L90,300 L20,300 Z', TLL)) + p(el(62, 148), N, 8, K) + clip('om86n', el(62, 148), p(el(62, 148), ND) + p(el(60, 146, 12), N) + p(el(46, 114, 14), NL) + p(el(41, 106, 18), N) + p(el(29, 74, 22), NL) + p(el(24, 66, 26), ND)) + ln(el(62, 148), K, 8)
        + p(BOLT, W, 26, W) + p(BOLT, Y, 13, K) + p('M168,150 L30,330 L58,328 L194,158 Z', YL) + p('M236,276 L150,284 L166,300 L34,512 Z', YD) + ln(BOLT, K, 9); } };

  // ---------- Caracas: the lion's paw and the shell ----------
  out['caracas_leones_alt_1986.png'] = { colors: ['#1A347E', '#C8102E', '#FFFFFF'], about: 'Only the paw of the lion this time, holding up his shell. The city was founded as Santiago de León de Caracas, and the arms that Philip II granted it in 1591 spell the name out: a lion standing up with the scallop of Saint James, Santiago, between his paws, and on the scallop the saint\'s red cross. The shell is gold in the arms and wears the club\'s blue here.',
    svg: () => { const G = '#E3A034', GL = '#F8C766', GLL = '#FFE6A8', GD = '#B06E18', GDD = '#7A4510', B = '#1A347E', BL = '#3E63C0', BLL = '#8FB0F0', BD = '#0E1D4C', K = '#0A1230', W = '#FFFFFF', S = '#CFDAF2', R = '#C8102E', RD = '#8A0A20';
      const cx = 250, cy = 336, n = 9;
      const ray = (i, r) => { const a = (-90 + (i - n / 2) * 21.5) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * .98 * Math.sin(a)]; };
      const R0 = i => 262 + 16 * Math.cos((i - n / 2) * .5);
      let sh = `M${pts([[cx - 46, cy]])} L${pts([ray(0, R0(0) - 14)])}`; for (let i = 0; i < n; i++) sh += ` Q${pts([ray(i + .5, R0(i + .5) + 34)])} ${pts([ray(i + 1, R0(i + 1) - 14)])}`; sh += ` L${pts([[cx + 46, cy]])} Z`;
      const ARM = 'M150,330 C140,372 156,404 168,430 C172,458 164,486 150,516 L186,500 L196,540 L228,506 L250,552 L272,506 L304,540 L314,500 L350,516 C336,486 328,458 332,430 C344,404 360,372 350,330 Z';
      const toe = (x, y, a, k = 1) => ({ x, y, a, k });
      const TOES = [toe(136, 376, -20, .9), toe(210, 356, -7, .95), toe(290, 356, 7, .95), toe(364, 376, 20, .9)];
      const TOE = 'M0,-58 C32,-58 48,-34 48,-2 C48,38 30,68 0,68 C-30,68 -48,38 -48,-2 C-48,-34 -32,-58 0,-58 Z';
      const CLAW = 'M-17,-40 C-16,-74 -8,-100 8,-118 C18,-94 20,-66 17,-40 C8,-32 -8,-32 -17,-40 Z';
      const each = f => TOES.map(t => at(t.x, t.y, t.a, f(t), t.k)).join('');
      const sil = (c, w) => p(sh, c, w, c) + at(0, 52, 0, p(ARM, c, w, c)) + each(() => p(TOE, c, w, c));
      const cross = (c, w = 0) => { const d = 'M250,92 C262,102 266,116 258,128 L257,150 C270,142 284,140 294,148 C306,140 318,150 312,162 C318,174 306,184 294,176 C284,184 270,182 258,174 L262,196 L250,262 L238,196 L242,174 C230,182 216,184 206,176 C194,184 182,174 188,162 C182,150 194,140 206,148 C216,140 230,142 243,150 L242,128 C234,116 238,102 250,92 Z'; return p(d, c, w, c); };
      let rays = ''; for (let i = 0; i < n; i++) { const a = ray(i, 330), m = ray(i + .5, 330), b = ray(i + 1, 330), o = ray(i + .3, 330), o2 = ray(i + .55, 330); rays += p(poly([[cx, cy], a, m]), BL) + p(poly([[cx, cy], m, b]), B) + p(poly([[cx, cy], o, o2]), i < 5 ? BLL : BL); }
      const seams = Array.from({ length: n - 1 }, (_, i) => `M${cx},${cy} L${pts([ray(i + 1, 300)])}`).join(' ');
      const arc = r => 'M' + pts(Array.from({ length: 40 }, (_, i) => ray(n * i / 39, r)));
      return box(-52, 2, 604, 650) + rim(sil, K, W, B)
        + p(sh, B, 10, K) + clip('cc86', sh, rays + ln(arc(236), BD, 5) + ln(arc(196), BD, 5) + ln(seams, K, 6)) + ln(sh, K, 10)
        + at(20, -2, 0, cross(W, 18) + cross(R) + p('M250,92 C262,102 266,116 258,128 L257,150 C270,142 284,140 294,148 C306,140 318,150 312,162 C318,174 306,184 294,176 C284,184 270,182 258,174 L262,196 L250,262 Z', RD), .92)
        + at(0, 52, 0, p(ARM, G, 10, K) + clip('cc86a', ARM, p('M140,330 H206 C196,380 200,420 206,460 C204,490 196,516 186,540 L140,530 Z', GL) + p('M360,330 H292 C308,380 300,420 296,460 C298,490 304,516 314,550 L360,530 Z', GD)
          + ln('M180,420 C186,444 186,466 180,486 M214,430 C218,456 218,476 212,500 M250,440 V520 M286,430 C282,456 282,476 288,500 M320,420 C314,444 314,466 320,486', GDD, 6)) + ln(ARM, K, 10))
        + each(t => p(CLAW, W, 8, K) + p('M8,-118 C18,-94 20,-66 17,-40 L4,-36 C10,-60 12,-90 8,-118 Z', S))
        + each(t => p(TOE, G, 9, K) + clip('cc86t' + t.x, TOE, p('M-60,-70 H4 C-20,-40 -26,0 -16,70 H-60 Z', GL) + p('M60,-60 H26 C38,-10 30,40 4,72 H60 Z', GD) + p('M-30,-30 C-24,-46 -10,-52 4,-50 C-8,-40 -18,-26 -22,-8 C-30,-12 -32,-22 -30,-30 Z', GLL)) + ln(TOE, K, 9) + ln('M-12,30 C-4,36 6,36 14,30', GDD, 6)); } };

  // ---------- San Antonio: the longhorn ----------
  out['san_antonio_missions_alt_1986.png'] = { colors: ['#002E5F', '#D5B079', '#FFFFFF'], about: 'The missions of San Antonio were cattle ranchers. Their herds grazed on open land far outside the walls, and the mission Indians who rode after them were the first vaqueros, the cowboys before there were cowboys. Mission Espada\'s ranch, Rancho de las Cabras, counted 1,262 head of cattle in 1762. Texas longhorns come down from the cattle the Spanish brought, and this is one of them, looking straight at you.',
    svg: () => { const N = '#002E5F', NL = '#2A5E99', ND = '#001A38', T = '#D5B079', TL = '#EBD0A0', TLL = '#FBEBCB', TD = '#A77C42', TDD = '#6E4B22', C = '#FFF6E4', CD = '#DCC9A6', K = '#0A1526', W = '#FFFFFF', P = '#C98C78', E = '#F2B632';
      const HEAD = 'M250,142 C290,132 330,146 340,182 C348,222 338,262 324,298 C314,326 310,350 316,376 C330,398 332,430 312,452 C294,470 270,474 250,474 C230,474 206,470 188,452 C168,430 170,398 184,376 C190,350 186,326 176,298 C162,262 152,222 160,182 C170,146 210,132 250,142 Z';
      const HORN = 'M302,150 C352,168 404,160 436,122 C460,92 464,48 446,2 C500,38 526,100 500,154 C470,212 392,232 322,212 Z';
      const EAR = 'M326,216 C366,206 420,222 452,262 C414,290 360,284 322,252 Z';
      const MUZ = 'M184,376 C204,356 296,356 316,376 C330,398 332,430 312,452 C294,470 270,474 250,474 C230,474 206,470 188,452 C168,430 170,398 184,376 Z';
      const TUFT = 'M190,146 C206,118 232,112 250,118 C268,112 294,118 310,146 C314,166 308,184 296,200 L286,184 C282,202 274,218 262,232 L254,206 L240,226 C232,214 226,200 224,186 L208,202 C194,186 186,166 190,146 Z';
      const sil = (c, w) => p(HEAD, c, w, c) + p(TUFT, c, w, c) + flip(p(HORN, c, w, c) + p(EAR, c, w, c));
      const horn = (id, l) => p(HORN, C, 9, K) + clip('sa86' + id, HORN, (l ? p('M302,150 C352,168 404,160 436,122 L460,140 C420,190 360,200 310,184 Z', W) : '') + p('M310,196 C390,206 460,180 486,110 L540,120 L480,250 H320 Z', CD) + p('M440,-10 L440,70 C470,76 500,72 530,60 V-10 Z', N) + p('M440,-10 L446,72 L462,72 C466,46 462,20 450,0 Z', NL) + ln('M346,160 C352,180 350,200 342,220 M372,162 C380,182 380,202 374,222', TD, 5)) + ln(HORN, K, 9);
      const ear = l => p(EAR, l ? T : TD, 9, K) + p('M340,232 C372,224 408,236 432,260 C402,270 366,266 340,250 Z', P) + ln('M344,238 C372,234 396,244 412,256', TDD, 5);
      return box(-44, -26, 588, 528) + rim(sil, K, W, N)
        + ear(false) + mirror(ear(true)) + horn('r', false) + mirror(horn('l', true))
        + p(HEAD, T, 9, K) + clip('sa86h', HEAD, p('M140,130 H240 C214,220 210,300 204,400 H150 Z', TL) + p('M360,130 H284 C300,230 296,310 298,400 H360 Z', TD) + p('M150,180 C164,150 184,150 190,170 C182,200 180,224 184,250 L172,270 Z', TLL)
          + p('M250,150 C284,190 290,240 276,300 C272,330 276,350 284,380 H216 C224,350 228,330 224,300 C210,240 216,190 250,150 Z', C) + p('M250,150 C284,190 290,240 276,300 C272,330 276,350 284,380 H254 C264,330 262,230 250,150 Z', CD)
          + flip(ln('M318,306 C304,322 300,342 302,362', TDD, 6)))
        + ln(HEAD, K, 9)
        + p(MUZ, N, 8, K) + clip('sa86m', MUZ, p('M176,384 C196,360 250,360 280,366 C240,374 206,386 188,412 Z', NL) + p('M170,440 C210,462 290,462 330,440 V480 H170 Z', ND)) + ln(MUZ, K, 8)
        + flip(p('M274,406 C276,388 298,384 308,396 C312,408 304,422 292,424 C286,414 280,410 274,406 Z', K)) + ln('M202,446 C232,436 268,436 298,446', K, 7) + ln('M250,410 V438', K, 6)
        + flip(p('M286,250 C290,226 312,216 334,222 C332,246 314,262 286,250 Z', K, 7, K) + p('M296,246 C300,232 314,226 326,228 C322,244 310,252 296,246 Z', E) + dot(312, 238, 7, K) + ln('M278,232 C292,212 316,204 340,212', K, 10)) + dot(309, 234, 3, W) + dot(185, 234, 3, W)
        + p(TUFT, N, 9, K) + clip('sa86u', TUFT, p('M186,150 C204,118 232,112 250,118 C230,130 220,150 224,186 L208,202 Z', NL) + ln('M250,124 C246,150 248,180 254,204 M284,128 C290,146 290,166 286,184', K, 6) + ln('M264,128 C270,150 270,176 264,206', NL, 6)) + ln(TUFT, K, 9); } };

  return out;
};
