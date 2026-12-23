// National crests due by the 2008 World Baseball Classic (CLASSIC.md, data/classic-crests.json): Venezuela from 2006, and Italy,
// Austria, India, North Korea, Australia and Argentina from 2008, each the crest of a baseball team built on something of its own
// country. `data-edge` marks the outline the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const ln = (d, c, w) => p(d, 'none', w, c);
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const at = (x, y, g, r = 0, s = 1) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(r)}) scale(${s})">${g}</g>`;
  const mir = g => `<g transform="translate(500 0) scale(-1 1)">${g}</g>`;
  const both = g => g + mir(g);
  const rad = d => d * Math.PI / 180;
  const polar = (cx, cy, r, deg) => [cx + r * Math.cos(rad(deg)), cy + r * Math.sin(rad(deg))];
  const cubic = ([a, b, c, d], t) => { const u = 1 - t, f = i => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i], g = i => 3 * u * u * (b[i] - a[i]) + 6 * u * t * (c[i] - b[i]) + 3 * t * t * (d[i] - c[i]), l = Math.hypot(g(0), g(1)) || 1; return [f(0), f(1), g(0) / l, g(1) / l]; };
  const off = ([x, y, tx, ty], a, c) => `${n1(x + tx * a - ty * c)},${n1(y + ty * a + tx * c)}`;
  // Baseball stitches along a cubic: n little v's, `a` long and `c` wide.
  const stitches = (c, n, a, w, col, sw, t0 = .05, t1 = .95) => ln(range(n, i => { const q = cubic(c, t0 + (t1 - t0) * i / (n - 1)); return `M${off(q, -a, -w)} L${off(q, a, 0)} L${off(q, -a, w)} `; }), col, sw);
  const curve = c => `M${c[0]} C${c[1]} ${c[2]} ${c[3]}`;
  const star = (x, y, r, rot = 0) => Array.from({ length: 10 }, (_, i) => polar(x, y, i % 2 ? r * .42 : r, -90 + rot + i * 36).map(n1).join(','));
  const starD = (...a) => 'M' + star(...a).join(' L') + ' Z';
  const facets = (x, y, r, c, rot = 0) => { const s = star(x, y, r, rot); return p(range(5, i => `M${x},${y} L${s[i * 2]} L${s[i * 2 + 1]} Z `), c); };
  const feather = (x0, y0, x1, y1, h, r = .3) => { const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, P = (t, s) => `${n1(x0 + ux * L * t - uy * h * s)},${n1(y0 + uy * L * t + ux * h * s)}`; return { d: `M${P(0, -.6)} L${P(1 - r, -1)} Q${P(.98, -.9)} ${P(1, 0)} Q${P(.98, .9)} ${P(1 - r, 1)} L${P(0, .6)} Z`, side: `M${P(0, 0)} L${P(1, 0)} Q${P(.98, .9)} ${P(1 - r, 1)} L${P(0, .6)} Z`, rib: `M${P(.3, 0)} L${P(.9, 0)}`, bars: [.42, .58, .74, .88].map(t => `M${P(t, -.9)} L${P(t, .9)}`).join(' ') }; };
  const plumes = (B, E, n, f, w, r = .25) => Array.from({ length: n }, (_, i) => { const t = i / (n - 1), a = cubic(B, t), b = cubic(E, t); return feather(a[0], a[1], a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, w, r); });
  // A tapering tube along a cubic: half width w0 at the start to w1 at the end.
  const tube = (c, w0, w1, n = 24) => { const q = Array.from({ length: n + 1 }, (_, i) => [cubic(c, i / n), w0 + (w1 - w0) * i / n]); return 'M' + q.map(([a, w]) => off(a, 0, -w)).join(' L') + ' L' + q.reverse().map(([a, w]) => off(a, 0, w)).join(' L') + ' Z'; };
  const word = (x, y, size, fam, t, w, c, sw = 0, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${c}" stroke="${c}" stroke-width="${sw}" stroke-linejoin="round" text-anchor="middle"${w ? ` textLength="${w}" lengthAdjust="spacingAndGlyphs"` : ''}${extra}>${t}</text>`;
  const rims = (sil, K, a = 42) => sil(K, a) + sil('#FFFFFF', a - 14) + sil(K, a - 28);

  // ---------- Venezuela: the turpial on the eighth star ----------
  out['wbc_ven_2006.png'] = { colors: ['#FFCC00', '#00247D', '#CF142B', '#FFFFFF'],
    about: 'On March 7, 2006 the National Assembly added an eighth star to Venezuela\'s flag, as President Hugo Chávez had asked, and the new flag was raised on March 12. The star is for the province of Guayana. Simón Bolívar had ordered it in a decree of November 1817, after his army took that province from Spain, and Chávez said he was carrying the order out. The same law turned the white horse on the arms to gallop to the left. Chávez had said that his young daughter asked why it looked backwards, and opponents called both changes his personal whim. The crest shows only the new star, with the turpial singing in front of it. The bird, yellow and black with blue skin around its eye, has been the national bird since May 23, 1958.',
    svg: () => { const K = '#0A1230', W = '#FFFFFF', S = '#D3DCEC', Sd = '#A3B1CC', Y = '#FFC400', Yl = '#FFE676', Yd = '#EE8E0A', Yx = '#C06405', B = '#00247D', Bl = '#2F63D0', Bs = '#5CB4F2', R = '#CF142B', D = '#1E2336', Dl = '#4B5678';
      const cx = 250, cy = 196, ST = starD(cx, cy, 266);
      const BODY = 'M262,66 C330,72 390,140 392,222 C394,304 340,366 268,366 C200,366 156,312 156,246 C156,180 200,120 230,90 Z';
      const HEAD = 'M292,86 C278,40 234,20 196,32 C164,42 148,70 150,102 C138,132 138,176 152,214 L170,194 L176,240 L198,208 L212,256 L230,212 L250,238 L256,196 L274,206 C290,172 300,124 292,86 Z';
      const BU = 'M172,46 C138,28 96,14 50,22 C88,40 126,62 154,90 Z', BD = 'M152,92 C122,84 88,86 62,104 C92,112 124,120 152,114 Z';
      const WING = 'M268,166 C304,118 370,138 396,200 C416,254 450,306 494,346 C436,356 366,346 318,312 C268,276 244,218 268,166 Z';
      const TL = [feather(352, 292, 494, 424, 21, .15), feather(334, 304, 452, 452, 21, .15)];
      const PL = 'M-20,392 C70,378 160,372 250,372 C340,372 430,378 520,392 L506,508 C420,524 336,530 250,530 C164,530 80,524 -6,508 Z';
      const claw = x => p(`M${x},346 L${x - 4},384`, 'none', 22, K) + p(`M${x},346 L${x - 4},384`, 'none', 10, Sd) + range(3, i => p(`M${x - 26 + i * 17},384 C${x - 26 + i * 17},374 ${x - 12 + i * 17},374 ${x - 12 + i * 17},384 V400 C${x - 14 + i * 17},408 ${x - 22 + i * 17},408 ${x - 26 + i * 17},400 Z`, Sd, 6, K));
      const F = "Rockwell,'DejaVu Serif',serif", nm = (c, w, dy = 0) => word(250, 484 + dy, 82, F, 'VENEZUELA', 468, c, w, ' font-weight="800"');
      const sil = (c, w) => p(ST, c, w, c) + [BU, BD, WING, PL].map(d => p(d, c, w, c)).join('') + TL.map(q => p(q.d, c, w, c)).join('');
      return box(-42, -92, 584, 646) + rims(sil, K, 44)
        + p(ST, B, 9, K) + p(starD(cx, cy, 216), W, 7, K) + facets(cx, cy, 212, S)
        + TL.map(q => p(q.d, D, 9, K) + ln(q.rib, Dl, 5)).join('')
        + p(BODY, Y, 10, K) + clip('ven06b', BODY, p('M400,60 V380 H200 C300,370 350,300 340,180 Z', Yd) + p('M150,250 C160,330 220,372 290,372 L280,380 H140 Z', Yd) + p('M250,60 C300,70 340,100 360,140 L330,130 C310,104 290,96 262,92 Z', Yl) + ln('M196,276 L204,298 M226,284 L232,308 M212,316 L222,336 M246,318 L254,340 M260,286 L264,304', Yx, 6)) + p(BODY, 'none', 10, K)
        + p(HEAD, D, 10, K) + clip('ven06h', HEAD, p('M160,96 C160,60 190,34 230,36 C204,48 186,72 182,104 C168,130 164,160 166,190 L150,200 Z', Dl) + ln('M196,150 L204,184 M222,146 L230,184 M248,142 L252,176', Dl, 6)) + p(HEAD, 'none', 10, K)
        + p(BU, S, 9, K) + p('M154,86 C126,60 98,42 66,28 C100,44 128,50 166,62 Z', Sd) + p(BD, Sd, 9, K) + p('M178,48 C164,56 156,72 154,90 L170,92 C172,74 178,62 188,54 Z', D)
        + p('M190,88 C192,58 226,48 250,60 C268,68 276,82 284,98 C262,98 250,112 226,112 C204,112 190,104 190,88 Z', Bs, 6, K) + dot(224, 84, 16, Y, 6, K) + dot(222, 84, 8, K) + dot(218, 80, 3.5, W)
        + p(WING, D, 10, K) + clip('ven06w', WING, p('M262,172 C300,120 366,136 392,196 C370,176 330,170 300,186 C280,196 268,200 258,214 Z', Y) + p('M264,196 C300,166 362,172 394,206 L400,226 C360,194 306,196 262,222 Z', K) + p('M272,232 C312,206 366,214 404,250 L420,284 C376,250 326,250 292,274 Z', W) + p('M280,254 C320,232 372,240 412,268 L420,284 C376,250 326,250 292,274 Z', S) + ln('M306,284 C360,280 420,310 470,346 M322,304 C366,304 408,324 440,348 M316,216 L330,256 M352,214 L364,258 M384,230 L394,262', Dl, 6)) + p(WING, 'none', 10, K)
        + p(PL, Y, 11, K) + clip('ven06p', PL, p('M-30,410 C70,396 160,390 250,390 C340,390 430,396 530,410 V540 H-30 Z', B, 6, K) + p('M-30,410 C70,396 160,390 250,390 C340,390 430,396 530,410 V424 C430,410 340,404 250,404 C160,404 70,410 -30,424 Z', Bl) + p('M-30,488 C80,506 160,510 250,510 C340,510 420,506 530,488 V560 H-30 Z', R, 6, K)) + p(PL, 'none', 11, K)
        + claw(252) + claw(312) + nm(K, 16) + nm(W, 1); } };

  // ---------- Italy: the strawberry tree in a glazed roundel ----------
  out['wbc_ita_2008.png'] = { colors: ['#0B5FB4', '#008C45', '#FFFFFF', '#CD212A'],
    about: 'In autumn the strawberry tree, il corbezzolo, carries green leaves, white flowers and red fruit all at once, which are the three colors of Italy\'s flag. Italians have taken it for a plant of the nation since the Risorgimento, and Giovanni Pascoli wrote an ode to it. The biggest fruit here is sewn like a baseball. It hangs in a roundel of white and blue glazed clay, the kind the Della Robbia family made in Florence in the 1400s. The blue is the azure that Italy\'s teams kept from the House of Savoy, and the name is in letters after Giambattista Bodoni, the printer of Parma.',
    svg: () => { const K = '#0B1B33', W = '#FFFFFF', C = '#F7F3E6', S = '#D9DCE0', Sd = '#AAB4C4', B = '#0B5FB4', Bl = '#3F97E8', Bd = '#073C7A', G = '#0A8F4A', Gl = '#52C27C', Gd = '#045A30', R = '#CD212A', Rl = '#F4625A', Rd = '#8E0F1B', T = '#8A5A34';
      const cx = 250, cy = 222;
      const leafD = 'M0,8 C-14,-20 -46,-60 -44,-116 C-42,-158 -20,-190 0,-214 C20,-190 42,-158 44,-116 C46,-60 14,-20 0,8 Z';
      const saw = range(9, i => { const t = i / 9, y = -28 - i * 19, x = 45 * Math.sin(Math.PI * (.2 + .68 * t)) ; return `M${n1(x - 13)},${y + 6} L${n1(x + 3)},${y - 6} `; });
      let ln0 = 0; const leaf = (x, y, r, s = 1) => { const id = 'ita08l' + (++ln0); return at(x, y, p(leafD, G, 9, K) + clip(id, leafD, p('M0,20 V-220 H60 V20 Z', Gd) + p('M-50,-60 C-44,-140 -20,-180 -4,-200 L-4,-150 C-22,-130 -30,-90 -30,-50 Z', Gl) + ln(range(6, i => `M0,${-20 - i * 28} L-34,${-50 - i * 28} M0,${-20 - i * 28} L34,${-50 - i * 28} `), K, 3.5) + ln(saw, G, 4) + ln('M0,0 V-200', Gl, 6)) + p(leafD, 'none', 9, K), r, s); };
      const LV = [[-78, 1.02], [78, 1.02], [-42, 1.08], [42, 1.08], [-118, .94], [118, .94], [0, 1.02]];
      const bell = (x, y, r, s = 1) => at(x, y, p('M-10,-30 C-34,-22 -40,16 -20,36 L-26,50 L-9,44 L0,54 L9,44 L26,50 L20,36 C40,16 34,-22 10,-30 Z', W, 8, K) + p('M4,-28 C20,-14 22,20 10,44 L26,50 L20,36 C40,16 34,-22 10,-30 Z', S) + ln('M-20,-2 C-22,10 -20,20 -14,28', '#F2C9C4', 5) + p('M-13,-26 C-10,-38 10,-38 13,-26 C6,-20 -6,-20 -13,-26 Z', G, 6, K), r, s);
      const berry = (id, x, y, r, seam) => { const c = `M${x - r},${y} A${r},${r} 0 1 1 ${x + r},${y} A${r},${r} 0 1 1 ${x - r},${y} Z`, q = seam ? 17 : 14; let b = ''; for (let j = -8; j <= 8; j++) for (let i = -8; i <= 8; i++) { const px = i * q + (j % 2 ? q / 2 : 0), py = j * q * .87, d = Math.hypot(px, py); if (d < r - 4) b += dot(x + px, y + py, q * .42, (px + py) > r * .55 ? R : (px + py) < -r * .35 ? '#FF8E80' : Rl); }
        const s1 = [[x - r * .74, y - r * .9], [x - r * .16, y - r * .42], [x - r * .16, y + r * .42], [x - r * .74, y + r * .9]], s2 = s1.map(([a, d]) => [2 * x - a, d]);
        return p(c, R, 10, K) + clip(id, c, p(`M${x + r},${y - r} C${x + r * .7},${y + r * .3} ${x},${y + r * .8} ${x - r},${y + r} H${x + r} Z`, Rd) + b + (seam ? [s1, s2].map(s => ln(curve(s), Rd, 24) + stitches(s, 9, 5, 14, W, 6.5, .06, .94)).join('') : '')) + p(c, 'none', 10, K) + at(x, y - r, p('M0,8 C-12,-2 -26,2 -34,12 C-22,18 -10,18 0,14 C10,18 22,18 34,12 C26,2 12,-2 0,8 Z', G, 6, K), 0, seam ? 1.1 : .8); };
      const PL = 'M-6,396 C70,420 160,430 250,430 C340,430 430,420 506,396 L522,504 C430,532 340,542 250,542 C160,542 70,532 -22,504 Z';
      const nm = (c, w) => `<path id="ita08t" d="M-40,492 Q250,548 540,492" fill="none"/><text font-family="'Bodoni MT Black','DejaVu Serif',serif" font-size="106" text-anchor="middle" fill="${c}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" textLength="410" lengthAdjust="spacingAndGlyphs"><textPath href="#ita08t" startOffset="50%" textLength="410" lengthAdjust="spacingAndGlyphs">ITALIA</textPath></text>`;
      const sil = (c, w) => dot(cx, cy, 250, c, w, c) + p(PL, c, w, c);
      return box(-44, -50, 588, 614) + rims(sil, K)
        + dot(cx, cy, 250, C, 10, K) + p(`M${cx + 177},${cy - 177} A250,250 0 0 1 ${cx - 177},${cy + 177} L${cx - 150},${cy + 150} A212,212 0 0 0 ${cx + 150},${cy - 150} Z`, Sd)
        + range(40, i => { const [x, y] = polar(cx, cy, 229, i * 9); return at(x, y, `<ellipse rx="11" ry="14" fill="${i > 34 || i < 15 ? S : W}" stroke="${B}" stroke-width="5"/>`, i * 9 + 90); })
        + dot(cx, cy, 206, B, 9, K) + p(`M${cx - 146},${cy - 140} A202,202 0 0 1 ${cx + 146},${cy - 140} A250,250 0 0 0 ${cx - 146},${cy - 140} Z`, Bl) + p(`M${cx + 190},${cy + 60} A200,200 0 0 1 ${cx - 190},${cy + 60} A240,240 0 0 0 ${cx + 190},${cy + 60} Z`, Bd)
        + LV.map(([a, s]) => leaf(cx, cy + 26, a, s)).join('')
        + both(ln('M240,112 C200,84 134,100 116,166 M214,98 C196,94 182,100 172,114', K, 13) + ln('M240,112 C200,84 134,100 116,166 M214,98 C196,94 182,100 172,114', Gl, 5) + bell(108, 196, 14, 1.04) + bell(156, 140, 34, .92))
        + ln('M250,60 C246,90 250,110 250,140', K, 20) + ln('M250,62 C246,90 250,110 250,140', T, 9)
        + both(berry('ita08s', 142, 332, 54)) + berry('ita08b', 250, 262, 112, true)
        + p(PL, B, 11, K) + clip('ita08p', PL, p('M-20,390 C70,420 160,430 250,430 C340,430 430,420 520,390 V414 C430,438 340,448 250,448 C160,448 70,438 -20,414 Z', Bl) + p('M-30,496 C70,518 160,526 250,526 C340,526 430,518 530,496 V560 H-30 Z', Bd)) + p(PL, 'none', 11, K)
        + nm(K, 15) + nm(W, 1); } };

  // ---------- Austria: the Krampus mask ----------
  out['wbc_aut_2008.png'] = { colors: ['#C8102E', '#FFFFFF', '#1B1418'],
    about: 'The Krampus goes about with Saint Nicholas, and on the eve of the saint\'s day, December 5, young men in fur and bells run through Austria\'s Alpine towns behind his face, cut from wood by hand and fitted with real horns. In the valley of Gastein alone about a hundred troupes go out. On the crest the mask wears the red, white and red of the flag, and its horns are stitched like a baseball. All the crests from 1918 had the eagle. This one, from 2008, leaves it to the state.',
    svg: () => { const K = '#1B1015', W = '#FFFFFF', C = '#FBF3E2', Cs = '#DECDAE', Cd = '#B49A72', S = '#D6D2D6', Sd = '#A29AA4', R = '#C8102E', Rl = '#F0444C', Ro = '#FF8272', Rd = '#8C081E', Rx = '#5C0413', Y = '#FFC83A';
      const H1 = [[178, 118], [70, 110], [-34, 30], [22, -58]], H2 = [[22, -58], [50, -104], [120, -98], [128, -50]];
      const h1 = tube(H1, 46, 30), h2 = tube(H2, 30, 5);
      const horn = p(h1, K, 20, K) + p(h2, K, 20, K) + p(h1, C) + p(h2, C) + clip('aut08a', h1, ln(curve(H1.map(([x, y]) => [x + 6, y + 24])), Cs, 30) + ln(curve(H1.map(([x, y]) => [x + 2, y + 40])), Cd, 16)) + clip('aut08c', h2, ln(curve(H2.map(([x, y]) => [x + 4, y + 16])), Cs, 14))
        + ln(curve(H1), R, 5) + ln(curve(H2), R, 5) + stitches(H1, 9, 6, 17, R, 7, .1, .96) + stitches(H2, 5, 5, 11, R, 6, .14, .68);
      const FUR = 'M250,58 L214,38 L200,70 L160,58 L156,94 L112,98 L124,134 L78,152 L100,184 L56,214 L88,238 L50,278 L88,292 L62,338 L104,342 L88,390 L130,384 L128,428 L250,440 L372,428 L370,384 L412,390 L396,342 L438,338 L412,292 L450,278 L412,238 L444,214 L400,184 L422,152 L376,134 L388,98 L344,94 L340,58 L300,70 L286,38 Z';
      const EAR = 'M128,206 C96,196 62,172 40,136 C36,190 58,240 116,262 Z';
      const FACE = 'M250,84 C300,84 352,104 372,150 C384,190 374,222 384,252 C388,290 356,316 340,344 C326,384 296,418 250,424 C204,418 174,384 160,344 C144,316 112,290 116,252 C126,222 116,190 128,150 C148,104 200,84 250,84 Z';
      const BROW = 'M232,212 C214,180 176,158 130,164 L108,146 L112,176 L92,184 L122,200 C160,196 196,208 224,232 Z';
      const EYE = 'M138,212 C162,204 196,214 218,238 C196,254 158,250 138,212 Z';
      const NOSE = 'M250,190 C266,196 270,224 278,246 C292,252 302,268 296,284 C284,294 270,288 262,296 C256,304 244,304 238,296 C230,288 216,294 204,284 C198,268 208,252 222,246 C230,224 234,196 250,190 Z';
      const MOUTH = 'M160,308 C190,326 220,322 250,318 C280,322 310,326 340,308 C336,356 306,388 250,390 C194,388 164,356 160,308 Z';
      const TNG = 'M208,356 C222,342 238,344 250,350 C262,344 278,342 292,356 C304,400 300,450 284,478 C274,502 262,516 250,524 C238,516 226,502 216,478 C200,450 196,400 208,356 Z';
      const PL = 'M-18,426 H518 L500,472 L518,532 H-18 L0,472 Z';
      const F = "'Gill Sans Ultra Bold Condensed','Impact','DejaVu Sans',sans-serif", nm = (c, w) => word(250, 512, 84, F, 'ÖSTERREICH', 456, c, w);
      const sil = (c, w) => both(p(h1, c, w + 18, c) + p(h2, c, w + 18, c) + p(EAR, c, w, c)) + p(FUR, c, w, c) + p(PL, c, w, c);
      return box(-54, -136, 608, 694) + rims(sil, K)
        + p(FUR, W, 10, K) + clip('aut08f', FUR, p('M250,440 V60 C400,70 420,240 400,440 Z', S) + ln(range(26, i => { const a = 130 + i * 11.2, [x, y] = polar(250, 246, 176, a), [u, v] = polar(250, 246, 128, a - 5); return `M${n1(u)},${n1(v)} L${n1(x)},${n1(y)} `; }), Sd, 7)) + p(FUR, 'none', 10, K)
        + both(p(EAR, R, 9, K) + p('M54,166 C64,200 86,226 118,240 L122,216 C94,206 72,190 54,166 Z', Rx) + horn)
        + p(FACE, R, 10, K) + clip('aut08g', FACE, p('M250,70 H400 V440 H250 C330,400 350,300 336,200 C330,140 290,110 250,104 Z', Rd) + p('M120,160 C140,112 196,92 240,94 C200,110 172,136 160,164 Z', Rl) + p('M122,250 C146,266 180,270 206,262 C186,290 166,300 150,322 C136,300 120,280 122,250 Z', Rl) + p('M378,250 C354,266 320,270 294,262 C314,290 334,300 350,322 C364,300 380,280 378,250 Z', R) + ln('M190,118 C184,136 186,150 194,166 M226,106 C220,128 222,150 230,172 M274,106 C280,128 278,150 270,172 M310,118 C316,136 314,150 306,166 M140,272 C150,282 160,286 172,286 M360,272 C350,282 340,286 328,286', Rx, 5)) + p(FACE, 'none', 10, K)
        + both(p(EYE, Y, 8, K) + p('M176,212 C186,212 196,218 200,226 C200,240 190,248 180,246 C170,236 170,222 176,212 Z', K) + dot(180, 224, 4, W) + p(BROW, W, 8, K) + ln('M120,178 C156,176 190,190 214,212', Sd, 5))
        + p(NOSE, Rl, 9, K) + p('M250,196 C262,206 264,232 272,250 C286,256 294,268 290,280 C278,286 266,282 258,292 L250,296 Z', R) + ln('M242,212 C240,226 236,240 230,250', Ro, 6) + both(p('M216,276 C222,264 236,266 240,280 Z', K))
        + p(MOUTH, Rx, 9, K) + both(range(4, i => p(`M${172 + i * 20},${316 + i * 3} L${183 + i * 20},${340 + i * 2} L${192 + i * 20},${320 + i * 2} Z`, C, 5, K)) + p('M168,316 C158,300 156,284 162,268 C172,288 186,302 196,322 Z', C, 7, K) + p('M174,312 C166,298 163,288 164,280 C172,296 182,306 190,318 Z', Cs) + ln('M150,300 C146,320 152,338 160,352', Rx, 6))
        + p(PL, R, 11, K) + p('M-9,433 H509 L503,448 H-3 Z', Rl) + p('M-10,526 L-6,512 H506 L510,526 Z', Rd)
        + nm(K, 16) + nm(W, 1)
        + clip('aut08t', 'M100,300 H400 V432 H100 Z', p(TNG, Rl, 9, K) + p('M250,356 C262,346 276,346 288,358 C300,400 296,450 280,478 L250,440 Z', R) + ln('M250,356 V440', Rx, 7)) + ln('M203,432 H297', K, 11); } };

  // ---------- India: the lion capital ----------
  out['wbc_ind_2008.png'] = { colors: ['#FF9933', '#FFFFFF', '#138808', '#000080'],
    about: 'Four lions sit back to back on top of the pillar that the emperor Ashoka set up at Sarnath, where the Buddha first taught, in the third century BC. India made them its state emblem on January 26, 1950, the day it became a republic. From any side only three can be seen, and the fourth is hidden behind. The team has drawn lions of its own from that idea, one for each color of the flag, saffron, white and green, with Ashoka\'s wheel of 24 spokes in front. The rim of the wheel is sewn with a baseball\'s stitches. The name is भारत, Bharat, India\'s own.',
    svg: () => { const K = '#0C1034', W = '#FFFFFF', S = '#DCDDE6', Sd = '#ABAEC4', O = '#FF9933', Ol = '#FFC67E', Od = '#D8650F', Ox = '#9A3F05', G = '#138808', Gl = '#54BD47', Gd = '#0B5A08', Gx = '#063C05', N = '#000080', Nl = '#2F3FBF';
      // A mane lock hanging from 0,0, curled at the tip.
      const LK = 'M-19,-6 C-26,22 -20,46 -2,56 C14,60 26,46 20,34 C16,26 6,28 6,36 C-2,28 8,8 19,-6 Z';
      const TUFT = 'M-24,-6 C-30,20 -26,44 -2,68 C22,48 32,20 24,-6 Z', CROWN = [[204, 40, 214], [170, 32, 194], [134, 38, 172]];
      const lock = (x, y, r, s, [m, l, d]) => at(x, y, p(LK, m, 7, K) + ln('M-9,2 C-13,20 -9,36 0,44', l, 5) + ln('M9,48 C15,46 16,42 15,39', d, 4), r, s);
      const MANE = 'M236,10 C196,-24 130,-20 96,16 C70,40 66,70 72,96 L96,210 C70,250 62,320 60,396 H250 V10 Z';
      const HEAD = 'M176,22 C138,8 104,26 84,56 C58,62 30,72 10,90 C-6,102 -10,120 0,134 C6,146 18,150 30,150 C44,152 58,152 68,158 C56,170 38,176 22,178 C16,196 26,214 46,222 C78,230 116,222 138,196 C168,164 190,120 188,76 Z';
      const side = (id, [m, l, d, x]) => { const c = [m, l, d];
        return p(MANE, m, 10, K) + clip(id + 'm', MANE, p('M150,0 H260 V400 H150 Z', d) + [[82, 362], [120, 362], [158, 362], [196, 362], [78, 316], [114, 316], [152, 316], [190, 316], [90, 270], [126, 268], [164, 266], [202, 264], [110, 224], [146, 218], [182, 212], [216, 206]].map(([a, b]) => lock(a, b, 8, 1, c)).join('')) + p(MANE, 'none', 10, K)
          + [[214, 34, -30], [226, 82, -14], [222, 128, 0], [204, 170, 14], [176, 200, 24]].map(([a, b, r]) => lock(a, b, r, 1, c)).join('') + CROWN.map(([a, b, r]) => at(a, b, p(TUFT, m, 8, K) + p('M2,-6 C12,20 10,44 -2,64 C20,46 29,20 22,-6 Z', d) + ln('M-12,8 C-14,24 -10,36 -4,46', l, 5), r)).join('')
          + p(HEAD, m, 10, K) + clip(id + 'h', HEAD, p('M84,56 C104,26 138,8 176,22 L170,44 C140,36 116,48 100,70 C70,76 40,84 16,104 L0,96 Z', l) + p('M190,90 C176,140 150,180 110,204 C80,214 50,210 24,196 L30,230 H160 Z', d) + ln('M70,96 C88,102 98,116 98,134 M54,102 C68,110 76,120 76,134', x, 5)) + p(HEAD, 'none', 10, K)
          + p('M30,150 C48,154 72,150 92,136 C90,160 78,180 56,190 C44,192 30,188 22,178 C38,176 56,170 68,158 Z', '#7D0F1C', 7, K) + p('M20,146 L28,170 L40,151 Z M34,180 L42,162 L52,186 Z', W, 5, K)
          + p('M-4,108 C-4,96 8,86 24,88 C28,100 18,112 2,114 Z', K, 3, K) + p('M86,82 C98,70 116,72 126,82 C114,94 98,94 86,82 Z', W, 6, K) + dot(104, 83, 7, K) + ln('M78,72 C96,56 118,56 136,70', K, 8)
          + p('M150,54 C160,30 186,28 196,46 C200,68 184,84 166,84 C156,78 150,68 150,54 Z', l, 8, K) + p('M166,58 C172,48 182,48 186,56 C186,66 178,72 170,72 Z', x); };
      const FH = 'M250,34 C300,30 338,54 344,98 C352,130 340,160 330,180 C322,218 292,246 250,246 C208,246 178,218 170,180 C160,160 148,130 156,98 C162,54 200,30 250,34 Z';
      const w3 = [W, '#FFFFFF', S], CH = 'M136,396 C130,320 140,230 170,190 H330 C360,230 370,320 364,396 Z';
      const RING = [90, 65, 115, 40, 140, 16, 164, -8, 188, -32, 212, -56, 236, -76, 256, -90];
      const flick = (a, w, c) => { const [x, y] = polar(250, 142, 92, a); return at(x, y, w ? p(TUFT, c, w, c) : p(TUFT, W, 8, K) + p('M2,-6 C12,20 10,44 -2,64 C20,46 29,20 22,-6 Z', S) + ln('M-12,8 C-14,24 -10,36 -4,46', Sd, 5), a - 90); };
      const front = p(CH, W, 10, K) + clip('ind08c', CH, [[150, 336], [190, 340], [310, 340], [350, 336], [146, 288], [184, 292], [316, 292], [354, 288]].map(([a, b]) => lock(a, b, a < 250 ? 8 : -8, 1.04, [W, S, Sd])).join('')) + p(CH, 'none', 10, K)
        + dot(250, 146, 126, W, 10, K) + dot(250, 146, 106, S) + RING.filter(a => a !== -90).map(a => flick(a, 0)).join('') + flick(-90, 0)
        + p(FH, W, 10, K) + clip('ind08f', FH, p('M290,30 H360 V260 H270 C320,200 330,120 290,30 Z', S) + ln('M250,48 V92 M226,54 C224,70 228,82 234,92 M274,54 C276,70 272,82 266,92', Sd, 6) + ln('M168,150 C184,160 196,164 206,162 M332,150 C316,160 304,164 294,162', Sd, 6)) + p(FH, 'none', 10, K)
        + both(p('M180,112 C194,98 220,102 232,122 C216,136 192,134 180,112 Z', O, 7, K) + dot(208, 118, 9, K) + dot(205, 115, 3, W) + ln('M170,98 C190,82 218,88 238,110', K, 10))
        + p('M214,146 C226,138 274,138 286,146 C284,164 266,174 250,178 C234,174 216,164 214,146 Z', K, 4, K) + ln('M228,150 C236,146 246,146 252,148', Sd, 5)
        + p('M190,184 C210,186 234,186 250,178 C266,186 290,186 310,184 C308,222 284,238 250,238 C216,238 192,222 190,184 Z', '#7D0F1C', 8, K) + p('M200,186 L210,208 L222,187 Z M300,186 L290,208 L278,187 Z M216,231 L224,214 L234,235 Z M284,231 L276,214 L266,235 Z', W, 5, K);
      const wh = (x, y, r) => dot(x, y, r + 17, W, 9, K) + dot(x, y, r - 10, 'none', 9, N) + ln(range(24, i => `M${polar(x, y, 10, i * 15).map(n1)} L${polar(x, y, r - 17, i * 15).map(n1)} `), N, 4) + dot(x, y, 12, N) + ln(range(20, i => { const a = i * 18, q = (rr, da) => polar(x, y, rr, a + da).map(n1); return `M${q(r - 1, -4)} L${q(r + 6, 3)} L${q(r + 13, -4)} `; }), '#D21F2B', 5);
      const PL = 'M-6,388 H506 C522,388 526,400 526,412 L508,530 C506,544 498,550 486,550 H14 C2,550 -6,544 -8,530 L-26,412 C-26,400 -22,388 -6,388 Z';
      const hi = (c, w) => word(250, 510, 118, "'Nirmala UI','DejaVu Sans',sans-serif", 'भारत', 0, c, w, ' font-weight="bold" lang="hi"');
      const sil = (c, w) => both(p(MANE, c, w, c) + p(HEAD, c, w, c) + CROWN.map(([a, b, r]) => at(a, b, p(TUFT, c, w, c), r)).join('')) + RING.map(a => flick(a, w, c)).join('') + p(PL, c, w, c);
      return box(-50, -56, 600, 632) + rims(sil, K)
        + side('ind08a', [O, Ol, Od, Ox]) + mir(side('ind08g', [G, Gl, Gd, Gx])) + front
        + p(PL, N, 11, K) + clip('ind08p', PL, p('M-40,380 H540 V418 H-40 Z', O, 7, K) + p('M-40,380 H540 V400 H-40 Z', Ol) + p('M-40,524 H540 V560 H-40 Z', G, 7, K) + p('M-40,418 L60,421 L0,524 H-40 Z M540,418 L440,421 L500,524 H540 Z', Nl)) + p(PL, 'none', 11, K)
        + wh(250, 326, 62)
        + hi(K, 16) + hi(W, 1); } };

  // ---------- North Korea: the goshawk ----------
  out['wbc_prk_2008.png'] = { colors: ['#024FA2', '#ED1C27', '#FFFFFF', '#5D6B80'],
    about: 'The northern goshawk, chammae in Korean, is North Korea\'s national bird. A booklet from the state\'s own publisher says it was named in 2008. It is slate gray above with a white brow and fine bars across a white breast. On the crest it comes down on a baseball, under the red star of the flag, whose blue, white and red are on the name. The name is 조선, Choson, which the North uses for Korea. The team plays for a one-party state. Kim Jong Il had ruled it since the death of his father, Kim Il Sung, in July 1994, and it allowed no opposition and no free press and held political prisoners in camps.',
    svg: () => { const K = '#0B1426', W = '#FFFFFF', S = '#DDE3EC', Sd = '#A9B4C6', D = '#5D6B80', Dl = '#8E9DB4', Dd = '#3C475A', Dx = '#28303F', B = '#024FA2', Bl = '#3B86DA', Bd = '#02306A', R = '#ED1C27', Rl = '#FF6A60', Rd = '#A80D1A', Y = '#FFB81C', Yl = '#FFE08A', Yd = '#C67A08';
      const B0 = [[206, 250], [170, 238], [120, 196], [92, 134]], E0 = [[70, 356], [-40, 300], [-88, 120], [26, -112]];
      const r1 = plumes(B0, E0, 9, 1, 24, .3), r2 = plumes(B0, E0, 8, .66, 23, .3), r3 = plumes(B0, E0, 7, .36, 21, .4);
      const ARM = 'M238,204 C196,206 160,176 136,130 C124,102 112,76 90,74 C70,76 68,100 76,124 C96,196 142,262 214,286 Z';
      const wing = r1.map(q => p(q.d, W, 8, K) + p(q.side, S) + ln(q.bars, Dd, 8) + p(q.d, 'none', 8, K)).join('') + r2.map(q => p(q.d, D, 8, K) + p(q.side, Dd) + ln(q.rib, Dl, 4)).join('') + r3.map(q => p(q.d, Dl, 7, K) + p(q.side, D)).join('') + p(ARM, D, 9, K) + p('M224,212 C184,212 150,182 128,136 C116,108 106,88 90,86 C80,90 82,106 88,122 C116,180 162,226 220,236 Z', Dl);
      const tail = [-2, 2, -1, 1, 0].map(i => feather(250 + i * 14, 330, 250 + i * 50, 446 - Math.abs(i) * 14, 24, .25));
      const BODY = 'M250,152 C308,162 332,210 326,268 C320,326 290,362 250,372 C210,362 180,326 174,268 C168,210 192,162 250,152 Z';
      const HEAD = 'M196,206 C190,178 196,150 194,126 C194,78 232,46 280,50 C318,54 342,82 338,118 C336,146 322,160 322,184 L334,208 L306,204 L298,228 L274,210 L254,232 L236,210 L214,226 Z';
      const BEAK = 'M206,82 C174,78 144,92 138,124 C136,142 142,156 152,164 C158,146 172,138 192,140 C206,140 216,136 222,128 C224,108 218,92 206,82 Z';
      const LEG = 'M192,322 C180,352 182,378 196,402 L234,398 C246,372 246,348 240,326 Z';
      const BX = 250, BY = 426, BR = 64;
      const s1 = [[206, 380], [236, 408], [236, 446], [206, 474]];
      const claw = [[-64, -26, 62], [-42, -52, 34], [-14, -64, 10]].map(([x, y, r]) => at(BX + x, BY + y, p('M-13,-26 C-13,-36 13,-36 13,-26 V12 C12,28 8,40 0,52 C-8,40 -12,28 -13,12 Z', Y, 7, K) + p('M-12,14 H12 C11,28 7,40 0,51 C-7,40 -11,28 -12,14 Z', Dx) + ln('M-6,-22 V6', Yl, 5), -r, .82)).join('');
      const PL = 'M-10,470 C80,492 166,500 250,500 C334,500 420,492 510,470 L494,584 C410,606 330,614 250,614 C170,614 90,606 6,584 Z';
      const ko = (c, w) => word(250, 598, 98, "'Malgun Gothic','DejaVu Sans',sans-serif", '조선', 220, c, w, ' font-weight="bold" lang="ko"');
      const ST = starD(250, -34, 84);
      const sil = (c, w) => both(r1.map(q => p(q.d, c, w, c)).join('') + p(ARM, c, w, c)) + p(ST, c, w, c) + p(HEAD, c, w, c) + p(BEAK, c, w, c) + tail.map(q => p(q.d, c, w, c)).join('') + p(PL, c, w, c);
      return box(-70, -140, 640, 778) + rims(sil, K, 44)
        + p(ST, R, 10, K) + facets(250, -34, 80, Rd) + ln(`M250,-108 L232,-60 L182,-58`, Rl, 5)
        + tail.map(q => p(q.d, D, 8, K) + p(q.side, Dd) + ln(q.bars, Dx, 7) + p(q.d, 'none', 8, K)).join('') + both(wing)
        + p(BODY, W, 10, K) + clip('prk08b', BODY, p('M280,140 H340 V380 H250 C310,330 320,240 280,140 Z', S) + range(9, i => ln(`M160,${204 + i * 20} q11,13 22,0 t22,0 t22,0 t22,0 t22,0 t22,0 t22,0 t22,0`, i % 2 ? Dd : D, 6))) + p(BODY, 'none', 10, K)
        + both(p(LEG, W, 9, K) + ln('M196,346 q10,10 20,0 t20,0 M194,368 q10,10 20,0 t20,0', D, 6))
        + p(HEAD, D, 10, K) + clip('prk08h', HEAD, p('M190,130 C196,80 230,54 284,54 C244,70 222,96 218,130 Z', Dl) + p('M196,150 C230,160 262,170 290,196 L280,240 H180 Z', W) + p('M340,100 C310,120 300,160 312,220 H350 Z', Dd) + ln('M214,176 L218,198 M238,182 L240,206 M262,190 L262,210', D, 6)) + p(HEAD, 'none', 10, K)
        + p('M204,98 C234,84 284,88 326,108 L318,120 C284,108 250,108 222,118 Z', W, 6, K)
        + p('M216,120 C234,108 264,110 276,122 C268,142 236,146 216,120 Z', R, 6, K) + dot(246, 124, 8, K) + dot(242, 121, 3, W) + ln('M206,110 C236,100 262,102 290,114', K, 8)
        + p(BEAK, Dd, 9, K) + clip('prk08k', BEAK, p('M200,70 H230 V140 H196 C204,118 206,96 196,78 Z', Y) + p('M150,104 C164,92 180,88 196,90 L190,104 C174,102 160,110 150,130 Z', Dl)) + p(BEAK, 'none', 9, K) + ln('M160,136 C176,128 196,130 214,126', K, 6)
        + p(PL, B, 11, K) + clip('prk08p', PL, '<g transform="translate(0 18)">' + p('M-20,464 C80,490 166,498 250,498 C334,498 420,490 520,464 V480 C420,506 334,514 250,514 C166,514 80,506 -20,480 Z', W) + p('M-20,478 C80,504 166,512 250,512 C334,512 420,504 520,478 V542 C420,570 334,578 250,578 C166,578 80,570 -20,542 Z', R) + p('M-20,478 C80,504 166,512 250,512 C334,512 420,504 520,478 V488 C420,514 334,522 250,522 C166,522 80,514 -20,488 Z', Rl) + p('M-20,540 C80,568 166,576 250,576 C334,576 420,568 520,540 V554 C420,582 334,590 250,590 C166,590 80,582 -20,554 Z', W) + '</g>') + p(PL, 'none', 11, K)
        + dot(BX, BY, BR, W, 10, K) + clip('prk08o', `M${BX - BR},${BY} a${BR},${BR} 0 1 1 ${2 * BR},0 a${BR},${BR} 0 1 1 ${-2 * BR},0 Z`, p('M320,390 C300,450 260,480 200,484 L320,490 Z', S) + both(ln(curve(s1), R, 5) + stitches(s1, 6, 4, 10, R, 5))) + dot(BX, BY, BR, 'none', 10, K)
        + both(claw) + ko(K, 18) + ko(W, 2); } };

  // ---------- Australia: the emu at a run ----------
  out['wbc_aus_2008.png'] = { colors: ['#00843D', '#FFCD00', '#FFFFFF'],
    about: 'A kangaroo and an emu hold up the shield on Australia\'s coat of arms, which King George V granted on September 19, 1912. The kangaroo had the crest of 1964 to itself, so this one is the emu\'s. It cannot fly, but it is the tallest bird in Australia and a very fast runner, and here it is flat out for first base. Its shaggy feathers are in green and gold, the national colors since April 19, 1984, and the band round its foot is sewn like a baseball. The gold balls at the corners of the name are golden wattle, proclaimed the national flower on August 19, 1988.',
    svg: () => { const K = '#04231A', W = '#FFFFFF', G = '#00843D', Gl = '#2FB566', Gd = '#00552A', Gx = '#013A1E', Y = '#FFCD00', Yl = '#FFEB8A', Yd = '#E09200', Yx = '#A86200', A = '#7FD0DC', Ad = '#3E9BAE';
      const BODY = 'M336,96 C384,130 386,206 344,244 C290,286 170,300 84,284 C20,270 -26,240 -28,186 C-26,110 60,48 170,40 C240,38 300,60 336,96 Z';
      const TF = 'M-20,-8 C-22,26 -16,52 -4,92 C14,66 24,28 20,-8 Z';
      const tuft = (x, y, r, s, [m, l, d]) => at(x, y, p(TF, m, 7, K) + p('M2,-8 C6,26 4,56 -4,88 C14,62 22,28 18,-8 Z', d) + ln('M-9,4 C-11,28 -8,46 -5,62', l, 5), r, s);
      const c1 = [Gd, Gl, Gx], c2 = [G, Gl, Gd], c3 = [Gl, Yl, G], c4 = [Y, Yl, Yd];
      const rowT = (y0, x0, x1, n, r0, r1, c, s) => range(n, i => { const t = i / (n - 1), x = x0 + (x1 - x0) * t; return tuft(x, y0 + 74 * ((x - 176) / 200) ** 2, r0 + (r1 - r0) * t, s, c); });
      const R1 = rowT(232, -14, 330, 11, 34, -4, c4, 1.02), R2 = rowT(196, -12, 344, 11, 40, 2, c1, 1), R3 = rowT(150, 4, 350, 10, 48, 6, c2, 1), R4 = rowT(104, 30, 336, 8, 58, 14, c1, 1), R5 = rowT(62, 84, 300, 6, 66, 26, c2, .95);
      const NK = [[306, 150], [408, 150], [352, 0], [432, -62]], nk = tube(NK, 50, 20), hi = g => `<g transform="translate(0 -46)">${g}</g>`, up = g => `<g transform="translate(10 -66)">${g}</g>`;
      const HEAD = 'M396,-10 C392,-42 418,-66 450,-62 C478,-58 494,-42 500,-24 C528,-18 552,-6 566,12 C540,16 510,16 488,12 C470,30 432,34 412,20 C402,12 398,2 396,-10 Z';
      const thigh = 'M176,250 C224,246 262,262 270,292 C262,316 226,322 200,316 C176,304 166,276 176,250 Z', thighB = 'M116,254 C160,250 190,266 186,300 C166,322 130,322 108,308 C96,290 100,268 116,254 Z';
      const leg = (pts, foot) => ln(pts, K, 38) + foot(K, 22) + ln(pts, Y, 21) + foot(Y, 5);
      const L1 = 'M244,236 L340,300 L402,392', L2 = 'M140,236 L64,300 L-2,384';
      const f1 = (c, w) => p('M394,378 C420,374 452,366 480,346 L486,358 C468,378 446,392 424,398 C446,402 468,402 488,396 L488,410 C456,424 416,420 392,406 Z', c, w, c), f2 = (c, w) => p('M8,372 C6,394 -8,420 -30,436 L-40,428 C-32,412 -28,398 -30,386 C-40,396 -52,402 -66,402 L-68,390 C-50,382 -34,366 -20,358 Z', c, w, c);
      const seg = 'M340,320 L358,307 M356,344 L374,331 M368,363 L386,350 M44,307 L60,320 M27,328 L43,341 M11,348 L27,361';
      const F = "'Franklin Gothic Heavy','DejaVu Sans',sans-serif", nm = (c, w, dy = 0) => `<g transform="translate(250 ${536 + dy}) skewX(-10)">${word(0, 0, 124, F, 'AUSTRALIA', 560, c, w)}</g>`;
      const wat = (c, w) => [[-60, 552, 21], [-88, 528, 17], [-90, 560, 14], [-68, 508, 13]].map(([x, y, r]) => dot(x, y, r, c, w, c)).join('') + [[552, 424, 21], [580, 444, 17], [584, 412, 14], [560, 394, 13]].map(([x, y, r]) => dot(x, y, r, c, w, c)).join('');
      const sil = (c, w) => hi(p(BODY, c, w + 10, c) + (R1 + R2 + R3 + R4).replace(/<path d="M(2|-9),[^>]*>/g, '').replace(/fill="[^"]*" stroke="[^"]*" stroke-width="[^"]*"/g, `fill="${c}" stroke="${c}" stroke-width="${w}"`) + p(nk, c, w + 10, c) + up(p(HEAD, c, w + 8, c))) + ln(L1, c, 38 + w - 8) + ln(L2, c, 38 + w - 8) + f1(c, w + 14) + f2(c, w + 14) + nm(c, w + 8) + wat(c, w + 4);
      return box(-124, -214, 744, 808) + rims(sil, K, 44)
        + p('M-30,462 H520 V530 H-40 Z', K) + leg(L2, f2) + leg(L1, f1) + ln(seg, Yx, 6) + hi(p(thighB, Gd, 9, K) + p(thigh, G, 9, K)
        + p(BODY, G, 10, K) + R1 + R2 + R3 + R4 + R5
        + p(nk, A, 10, K) + clip('aus08n', nk, ln(curve(NK.map(([x, y]) => [x + 16, y + 10])), Ad, 26)) + p(nk, 'none', 10, K)
        + [[296, 90, 50, c2, .95], [330, 104, 30, c1, .95], [366, 112, 8, c2, .9], [338, 66, 34, c2, .8], [376, 72, 10, c1, .74], [354, 40, 28, c1, .64], [382, 36, 12, c2, .58], [368, 10, 26, c2, .48], [392, 6, 14, c1, .46]].map(([x, y, r, c, s]) => tuft(x, y, r, s, c)).join('')
        + up(p('M404,-30 C388,-46 374,-52 358,-52 C372,-40 378,-28 390,-14 C374,-22 362,-22 348,-18 C366,-10 380,2 398,10 Z M416,-46 C408,-64 398,-74 384,-82 C410,-82 430,-74 440,-56 Z', Gd, 8, K)
        + p(HEAD, G, 9, K) + clip('aus08h', HEAD, p('M390,-20 C398,-50 430,-66 470,-56 L460,-40 C430,-46 410,-30 406,0 Z', Gl) + p('M480,-50 L500,-24 C528,-18 552,-6 580,14 L480,20 C474,6 474,-20 480,-50 Z', Y) + p('M480,4 L580,8 V26 H476 Z', Yd) + p('M400,10 C420,24 450,24 476,8 L480,40 H400 Z', Gd)) + p(HEAD, 'none', 9, K) + ln('M480,4 C504,8 530,10 556,11', K, 6) + ln('M502,-12 L514,-8', K, 6)
        + dot(448, -26, 15, Yl, 6, K) + dot(452, -26, 8, K) + dot(449, -30, 3, W) + ln('M426,-44 C442,-50 460,-46 472,-34', K, 8)))
        + wat(K, 12) + wat(Y, 0) + wat(Yl, 0).replace(/r="([\d.]+)"/g, (m, r) => `r="${n1(r * .45)}"`)
        + nm(K, 16) + nm(Y, 1) + `<clipPath id="aus08w">${word(0, 0, 124, F, 'AUSTRALIA', 560, Y).replace('<text ', '<text transform="translate(250 536) skewX(-10)" ')}</clipPath><g clip-path="url(#aus08w)">${p('M-80,430 H600 V476 H-80 Z', Yl)}${p('M-80,516 H600 V560 H-80 Z', Yd)}</g>`; } };

  // ---------- Argentina: the right whale's tail ----------
  out['wbc_arg_2008.png'] = { colors: ['#75AADB', '#FFFFFF', '#F6B40E', '#1D3557'],
    about: 'Every year from June to November southern right whales come to the gulfs of Península Valdés, in Patagonia, to breed. A law passed on September 28, 1984 made the whale a natural monument of the nation. On the crest one lifts its tail out of the flag: the sea is sky blue, white and sky blue, and the gold Sun of May comes up behind. A baseball\'s seams run up the tail.',
    svg: () => { const K = '#0C1A33', W = '#FFFFFF', S = '#D9E6F3', B = '#75AADB', Bl = '#B5D8F4', Bd = '#3F78B4', N = '#234A7C', Nl = '#4F86C2', Nd = '#142E54', Y = '#F6B40E', Yl = '#FFE07A', Yd = '#C97C08';
      const sx = 250, sy = 112, RA = Array.from({ length: 13 }, (_, i) => { const a = -174 + i * 14, P = (r, s) => polar(sx, sy, r, a).map((v, k) => n1(v + s * (k ? Math.cos(rad(a)) : -Math.sin(rad(a))))).join(','); return i % 2 ? `M${P(104, -14)} C${P(138, -28)} ${P(162, 10)} ${P(204, -4)} C${P(178, 22)} ${P(142, 2)} ${P(104, 14)} Z` : `M${P(104, -16)} L${P(224, 0)} L${P(104, 16)} Z`; });
      const TAIL = 'M250,104 C230,72 200,58 160,56 C96,54 30,44 -34,-6 C-40,60 -8,126 60,160 C118,188 176,196 202,236 C218,266 206,330 166,420 H334 C294,330 282,266 298,236 C324,196 382,188 440,160 C508,126 540,60 534,-6 C470,44 404,54 340,56 C300,58 270,72 250,96 Z';
      const SEA = 'M-36,372 C-6,340 40,336 66,366 C92,392 120,392 146,364 C170,340 206,340 226,366 C240,382 260,382 274,366 C294,340 330,340 354,364 C380,392 408,392 434,366 C460,336 506,340 536,372 C530,470 420,556 250,596 C80,556 -30,470 -36,372 Z';
      const seam = [[214, 408], [262, 320], [246, 240], [150, 150]];
      const F = "Impact,'DejaVu Sans',sans-serif", nm = (c, w) => word(250, 494, 92, F, 'ARGENTINA', 436, c, w);
      const crest = (dy, c, w) => ln(`M-46,${372 + dy} C-6,${340 + dy} 40,${336 + dy} 66,${366 + dy} C92,${392 + dy} 120,${392 + dy} 146,${364 + dy} C170,${340 + dy} 206,${340 + dy} 226,${366 + dy} C240,${382 + dy} 260,${382 + dy} 274,${366 + dy} C294,${340 + dy} 330,${340 + dy} 354,${364 + dy} C380,${392 + dy} 408,${392 + dy} 434,${366 + dy} C460,${336 + dy} 506,${340 + dy} 546,${372 + dy}`, c, w);
      const sil = (c, w) => RA.map(d => p(d, c, w, c)).join('') + dot(sx, sy, 110, c, w, c) + p(TAIL, c, w, c) + p(SEA, c, w, c);
      return box(-62, -134, 624, 754) + rims(sil, K)
        + RA.map((d, i) => p(d, i % 2 ? Yd : Y, 7, K)).join('') + dot(sx, sy, 110, Y, 9, K) + p(`M${sx - 100},${sy} A101,101 0 0 1 ${sx + 40},${sy - 92} A130,130 0 0 0 ${sx - 72},${sy} Z`, Yl)
        + p(TAIL, N, 11, K) + clip('arg08t', TAIL, p('M-40,-10 C30,50 100,60 160,62 C200,64 232,78 250,104 C268,78 300,64 340,62 C400,60 470,50 540,-10 V20 C470,76 400,84 344,84 C300,84 272,98 250,128 C228,98 200,84 156,84 C100,84 30,76 -40,20 Z', Nl) + p('M250,128 C262,220 262,330 300,430 H350 C300,330 290,270 304,236 C330,200 390,190 446,162 L560,60 C500,140 400,156 340,170 C280,190 262,170 250,128 Z', Nd) + ln('M40,78 C70,100 110,112 140,116 M20,60 C30,72 40,80 50,86 M460,78 C430,100 390,112 360,116', Nl, 7) + both(ln(curve(seam), W, 5) + stitches(seam, 11, 5, 12, W, 6, .04, .96))) + p(TAIL, 'none', 11, K)
        + p(SEA, B, 11, K) + clip('arg08s', SEA, crest(18, W, 14) + crest(40, Bl, 9) + p('M-50,414 H550 V506 H-50 Z', W, 8, K) + p('M-50,498 H550 V506 H-50 Z', S) + p('M-50,510 H550 V620 H-50 Z', B) + ln('M60,528 q22,-16 44,0 t44,0 t44,0 t44,0 t44,0 t44,0 t44,0 t44,0 t44,0 M130,554 q22,-16 44,0 t44,0 t44,0 t44,0 t44,0', Bl, 7) + p('M540,380 C520,470 420,540 250,582 L250,610 L560,560 Z', '#0C1A3333')) + p(SEA, 'none', 11, K)
        + nm(K, 15) + nm(B, 0) + `<clipPath id="arg08n">${nm(B, 0)}</clipPath><g clip-path="url(#arg08n)">${p('M0,400 H500 V452 H0 Z', Bl)}${p('M0,484 H500 V510 H0 Z', Bd)}</g>`; } };

  return out;
};
