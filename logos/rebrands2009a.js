// 2009 rebrands: Raleigh, Rochester, Paris's Musketeers and Moscow. `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none', extra = '') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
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
  const mir = s => s + `<g transform="matrix(-1 0 0 1 500 0)">${s}</g>`;
  // a limb: a smooth line through [x, y, width] points, with a round end
  const line = pts => { const r = [], N = 12; for (let i = 0; i < pts.length - 1; i++) { const [a, b, c, d] = [pts[i - 1] || pts[i], pts[i], pts[i + 1], pts[i + 2] || pts[i + 1]]; for (let k = 0; k < N; k++) { const t = k / N; r.push([0, 1, 2].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t))); } } r.push(pts[pts.length - 1]);
    return r.map((q, i) => { const a = r[Math.max(0, i - 1)], b = r[Math.min(r.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return { x: q[0], y: q[1], w: q[2] / 2, nx: -(b[1] - a[1]) / l, ny: (b[0] - a[0]) / l }; }); };
  const side = (q, k) => P([q.x + q.nx * q.w * k, q.y + q.ny * q.w * k]);
  const tube = pts => { const L = line(pts), e = L[L.length - 1]; return 'M' + L.map(q => side(q, 1)).join(' L') + ` A${n1(e.w)},${n1(e.w)} 0 0 0 ${side(e, -1)} L` + L.slice().reverse().map(q => side(q, -1)).join(' L') + ' Z'; };
  const strip = (pts, a, b) => { const L = line(pts); return 'M' + L.map(q => side(q, a)).join(' L') + ' L' + L.slice().reverse().map(q => side(q, b)).join(' L') + ' Z'; };
  const sub = (L, a, b, k) => 'M' + L.slice(Math.floor(a * (L.length - 1)), Math.ceil(b * (L.length - 1)) + 1).map(q => side(q, k)).join(' L');
  const rnd = s => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };

  // ---------- Raleigh: the initial that took root ----------
  out['raleigh_oaks_2009.png'] = { colors: ['#1F4D2B', '#C9A227', '#FFFFFF'],
    about: "The R has grown. Raleigh was planned in 1792 on a thousand acres of woodland bought from Joel Lane, and the surveyor William Christmas, who drew the streets, wrote of groves of young oak on the ground. So the initial of the City of Oaks is a tree: a trunk for the upright, one great limb bent round for the bowl, another for the leg, and a crown of leaves with the rounded lobes of the white oak. An acorn hangs in the middle of the letter, and the roots have hold of the name.",
    svg: () => { const G = '#1F4D2B', GL = '#3B7C4B', GH = '#8FCB93', GD = '#12331C', Y = '#C9A227', YL = '#E6C655', YH = '#FBEBA8', YD = '#8C6A12', YX = '#4A3608', K = '#0B1A10', W = '#FFFFFF', FN = 'Rockwell, Rockwell Extra Bold" font-weight="800';
      const ST = [[172, 34, 58], [170, 96, 92], [166, 210, 94], [162, 330, 100], [156, 392, 116], [150, 440, 142]];
      const BO = [[150, 92, 84], [250, 74, 84], [352, 98, 88], [396, 172, 88], [352, 246, 84], [262, 268, 78], [168, 268, 74]];
      const LE = [[232, 256, 60], [292, 312, 90], [342, 372, 96], [382, 412, 112], [416, 448, 138]];
      const LV = 'M0,4 C3,-6 6,-14 8,-20 C22,-14 30,-24 22,-34 C18,-38 12,-38 12,-42 C30,-36 44,-46 36,-60 C31,-67 18,-62 14,-67 C31,-66 40,-79 30,-89 C24,-95 15,-89 12,-94 C15,-106 7,-114 0,-114';
      const LF = LV + ' ' + 'C-7,-114 -15,-106 -12,-94 C-15,-89 -24,-95 -30,-89 C-40,-79 -31,-66 -14,-67 C-18,-62 -31,-67 -36,-60 C-44,-46 -30,-36 -12,-42 C-12,-38 -18,-38 -22,-34 C-30,-24 -22,-14 -8,-20 C-6,-14 -3,-6 0,4 Z';
      // leaves: [x, y, angle, size, tone]
      const BK = [[116, 110, -72, 1.42, 1], [122, 60, -36, 1.46, 0], [178, 40, -8, 1.48, 1], [244, 44, 12, 1.44, 0], [306, 50, 30, 1.46, 1], [368, 78, 50, 1.44, 0], [414, 126, 72, 1.46, 1], [426, 184, 94, 1.42, 0], [404, 244, 118, 1.36, 1]];
      const FT = [[150, 84, -50, 1.05, 2], [392, 128, 58, 1.02, 2], [300, 66, 6, .92, 2]];
      const at = ([x, y, a, s]) => `translate(${x} ${y}) rotate(${a}) scale(${s})`;
      const leaf = (l, i) => { const t = l[4], c = [G, '#2D6539', GL][t], h = [GL, '#5BA068', GH][t]; return g(at(l), p(LF, c, 9, K) + clip('rl' + t + i, LF, p('M0,10 V-120 H-60 V10 Z', h, 0, 'none', ' opacity=".55"') + ln('M0,0 V-104 M0,-22 L20,-32 M0,-46 L32,-58 M0,-70 L28,-84 M0,-22 L-20,-32 M0,-46 L-32,-58 M0,-70 L-28,-84', t === 2 ? '#E9F7DC' : GH, 4)) + p(LF, 'none', 9, K)); };
      const T = [ST, BO, LE], D = T.map(tube), wood = (c, w) => D.map(d => p(d, c, w, c)).join('');
      const r = rnd(71);
      const bark = (pts, id, z = 1) => { const L = line(pts), d = tube(pts); return clip(id, d, p(d, Y) + p(strip(pts, -1.1 * z, -.5 * z), YL) + p(strip(pts, .35 * z, 1.1 * z), YD)
        + [-.78, -.5, -.22, .06, .34, .62, .84].map((k, i) => range(5, j => { const a = Math.max(0, j / 5 + r() * .07), b = Math.min(1, a + .11 + r() * .1); return ln(sub(L, a, b, z * (k + (r() - .5) * .12)), i > 4 ? YX : i < 2 ? YD : YX, i % 2 ? 6 : 8) + (i < 4 ? ln(sub(L, Math.min(.94, b + .01), Math.min(1, b + .07), z * (k + .06)), YH, 5) : ''); })).join('')); };
      const roots = [[[104, 380, 40], [92, 440, 44], [52, 484, 32], [8, 500, 20], [-18, 530, 5]], [[204, 380, 40], [210, 440, 44], [250, 490, 30], [264, 512, 18], [282, 534, 5]], [[138, 380, 40], [130, 440, 46], [112, 496, 32], [112, 524, 18], [104, 548, 5]], [[170, 380, 40], [172, 440, 46], [180, 500, 32], [176, 526, 18], [184, 546, 5]],
        [[330, 390, 40], [350, 440, 46], [340, 494, 32], [342, 520, 18], [334, 542, 5]], [[420, 390, 40], [470, 436, 46], [520, 474, 32], [560, 486, 20], [584, 518, 5]], [[352, 380, 40], [390, 440, 48], [404, 500, 32], [400, 526, 18], [410, 550, 5]], [[384, 380, 40], [432, 440, 48], [464, 500, 32], [462, 536, 18], [478, 562, 5]]];
      const rootArt = roots.map((q, i) => { const d = tube(q), L = line(q); return p(d, Y, 8, K) + clip('rr' + i, d, p(strip(q, .15, 1.1), i % 4 === 1 || i % 4 === 3 ? YD : YL) + p(strip(q, -1.1, -.3), i % 4 === 1 || i % 4 === 3 ? YL : YD) + ln(sub(L, .2, .55, -.1), YX, 6) + ln(sub(L, .42, .8, .3), YX, 5)); }).join('');
      const nm = (f, e = '', dy = 0) => text(280, 636 + dy, 200, f, FN, 'OAKS', fit(560) + e);
      const sil = (c, w) => wood(c, w) + BK.concat(FT).map(l => g(at(l), p(LF, c, w / l[3], c))).join('') + roots.map(q => p(tube(q), c, w, c)).join('') + nm(c, halo(c, w)) + p('M172,130 H360 V230 H172 Z', c);
      return `<defs>${lin('rog', [[0, GL], [.45, G], [1, GD]])}<linearGradient id="rjg" gradientUnits="userSpaceOnUse" x1="0" y1="372" x2="0" y2="446"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient></defs>` + box(-50, -150, 656, 816)
        + sil(K, 52) + sil(W, 36) + sil(K, 14)
        + BK.map(leaf).join('')
        + wood(K, 20) + T.map((q, i) => i === 1 ? bark(q, 'rb1', 1) : '').join('')
        // the counter of the R stays open and dark, with the acorn in it
        + p('M212,136 C262,118 330,130 344,172 C330,214 270,226 214,226 Z', GD, 9, K)
        + ln('M268,120 C272,136 270,142 270,150', YX, 8) + p('M270,216 C246,206 238,190 240,172 H300 C302,190 294,206 270,216 Z', Y, 6, K) + p('M250,176 C250,190 254,198 262,204 L266,176 Z', YH) + p('M230,176 C230,154 246,146 270,146 C294,146 310,154 310,176 C290,182 250,182 230,176 Z', GL, 6, K) + ln('M244,168 Q250,160 258,168 T276,168 T294,168', GH, 4)
        + nm(K, halo(K, 22), 6) + nm(G, halo(G, 15)) + nm(K, '', 5) + nm(W)
        + roots.map(q => p(tube(q), K, 22, K)).join('') + rootArt
        + `<mask id="rjm" maskUnits="userSpaceOnUse" x="0" y="-50" width="600" height="700"><rect x="0" y="-50" width="600" height="700" fill="url(#rjg)"/></mask><g mask="url(#rjm)">${bark(ST.concat([[146, 520, 170]]), 'rk0', 1) + bark(LE.concat([[470, 510, 170]]), 'rk1', -1)}</g>`
        + FT.map(leaf).join(''); } };

  // ---------- Rochester: a lilac leaf for a crest ----------
  out['rochester_lilacs_2009.png'] = { colors: ['#6B3FA0', '#2F7D4A', '#FFFFFF'],
    about: "The crest is a leaf. A lilac's leaves are shaped like hearts, which saves a designer some trouble, and this one has a full panicle of blossom standing in it, with the name in the kind of script that ballclubs wore on their shirts when the club was young. The horticulturist John Dunbar began Highland Park's collection in 1892 with twenty varieties, went on to bring out more than thirty of his own, and was called Johnny Lilacseed. The city still goes up to the park every May to see them in bloom. Every flower has four petals, as in the first crest of 1909.",
    svg: () => { const V = '#6B3FA0', VL = '#9A72CB', VH = '#CDB2EC', VW = '#F0E4FC', VD = '#472671', VX = '#2A1547', G = '#2F7D4A', GL = '#57AB6F', GH = '#A5DDB0', GD = '#1C5631', K = '#170B29', W = '#FFFFFF', FN = 'Brush Script MT, Script MT Bold" font-style="italic';
      const H = 'M250,96 C226,44 168,18 108,26 C36,38 -8,104 0,184 C10,300 118,398 188,476 C216,508 236,546 250,590 C264,546 284,508 312,476 C382,398 490,300 500,184 C508,104 464,38 392,26 C332,18 274,44 250,96 Z';
      const PT = 'M0,0 C-13,-6 -17,-20 -9,-29 C-4,-33 -1,-30 0,-28 C1,-30 4,-33 9,-29 C17,-20 13,-6 0,0 Z';
      const flo = (x, y, s, a, t) => { const [c, h, o] = [[VD, V, VX], [V, VL, VX], [VL, VH, VD], [VH, VW, V]][t]; return g(`translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${n1(s * 10) / 10})`, [0, 90, 180, 270].map(q => `<g transform="rotate(${q})">${p(PT, c, 4.5, o) + p('M-3,-6 C-9,-12 -9,-22 -5,-26 C-1,-22 -1,-12 -3,-6 Z', h)}</g>`).join('') + dot(0, 0, 4, '#F6D778', 2, o)); };
      const r = rnd(19), F = [];
      // the panicle, a cone of flowers, back rows first
      const top = -112, bot = 330;
      for (let y = top; y <= bot; y += 29) { const t = (y - top) / (bot - top), w = t === 0 ? 0 : 14 + 120 * Math.pow(Math.sin(Math.min(1, t * 1.1) * Math.PI / 2), 1.1), n = Math.max(1, Math.round(w / 16) + (t > 0 && t < .2 ? 1 : 0)); for (let i = 0; i < n; i++) { const u = n === 1 ? 0 : -1 + 2 * i / (n - 1); F.push([250 + u * w + (r() - .5) * 9, y + (r() - .5) * 12 + Math.abs(u) * 16, (.78 + .34 * t) * (1 - .12 * Math.abs(u)), r() * 90, u < -.5 ? (r() < .5 ? 2 : 3) : u < .25 ? (r() < .55 ? 2 : r() < .5 ? 3 : 1) : u < .7 ? 1 : 0, r()]); } }
      const B = F.slice().sort((a, b) => a[4] - b[4] || a[5] - b[5]);
      const psil = (c, w) => F.map(f => dot(f[0], f[1], 27 * f[2], c, w, c)).join('');
      const nm = (f, e = '', dy = 0) => text(252, 396 + dy, 300, f, FN, 'Lilacs', fit(560) + e);
      const TL = 'M44,424 C70,418 90,424 110,430 C250,462 400,452 520,404 C546,392 572,392 590,376 C584,410 560,440 520,456 C390,512 210,512 96,470 C74,462 52,446 44,424 Z';
      const HT = 'translate(-45 -48) scale(1.18)';
      const sil = (c, w) => g(HT, p(H, c, w / 1.18, c)) + psil(c, w) + nm(c, halo(c, w)) + p(TL, c, w, c);
      const veins = [[120, -1], [196, -1], [276, -1], [350, -1], [420, -1]].map(([y], i) => { const l = [236, 246, 206, 140, 84][i], d = [92, 74, 60, 44, 34][i]; return `M250,${y + 40} C${250 - l * .4},${y + 34} ${250 - l * .8},${y - d * .3} ${250 - l},${y - d} M250,${y + 40} C${250 + l * .4},${y + 34} ${250 + l * .8},${y - d * .3} ${250 + l},${y - d}`; }).join(' ');
      return `<defs>${lin('rcg', [[0, GL], [.5, G], [1, GD]])}<path id="rcp" d="M112,466 C250,502 390,496 518,442"/></defs>` + box(-74, -164, 692, 838)
        + sil(K, 54) + sil(W, 38) + sil(K, 16)
        + g(HT, p(H, 'url(#rcg)', 10, K) + clip('rch', H, p('M250,60 V620 H520 V0 H330 Z', GD, 0, 'none', ' opacity=".55"') + ln(veins, GD, 15) + ln(veins, GH, 6) + ln('M250,90 V590', GH, 11) + ln(H, GH, 22) + ln(H, GD, 11)) + p(H, 'none', 10, K))
        + psil(VX, 12) + B.map(f => flo(f[0], f[1], f[2] * 1.02, f[3], f[4])).join('')
        + g('translate(0 7)', nm(K, halo(K, 26)) + p(TL, K, 26, K)) + nm(V, halo(V, 13)) + p(TL, V, 13, V) + nm(W) + p(TL, W)
        + onPath('rcp', 42, VD, 'Rockwell" font-weight="800', 'ROCHESTER', 330); } };

  // ---------- Paris: four swords make an M ----------
  out['paris_musketeers_2009.png'] = { colors: ['#13285E', '#C8102E', '#FFFFFF'],
    about: "The M takes four swords, because the three musketeers were four. Alexandre Dumas named his novel of 1844 for Athos, Porthos and Aramis and gave it to the fourth man, d'Artagnan. He had borrowed all of them from life: Armand d'Athos, Isaac de Portau, Henri d'Aramitz and Charles de Batz de Castelmore, called d'Artagnan, wore the uniform in the 1600s, though nobody knows that they were friends. The blades are raised and crossed on a football crest in the club's blue and red, with the gold lily of the kings they guarded between them, and MOUSQUETAIRES underneath.",
    svg: () => { const B = '#13285E', BL = '#2F4F9E', BH = '#7F9BDC', BD = '#0B1839', R = '#C8102E', RL = '#EA4358', RD = '#8A0A20', Y = '#E3B341', YL = '#F8DC86', YH = '#FFF4CC', YD = '#9C6E16', S = '#C9D2E2', SL = '#FFFFFF', SD = '#8593B0', SX = '#53607F', K = '#070E22', W = '#FFFFFF', FN = 'Tw Cen MT Condensed Extra Bold, Impact';
      const SH = 'M2,64 C30,62 56,50 78,22 C130,54 190,66 250,66 C310,66 370,54 422,22 C444,50 470,62 498,64 V462 C498,552 420,622 250,684 C80,622 2,552 2,462 Z';
      const IN = 'M22,82 C46,78 66,66 82,48 C134,76 192,86 250,86 C308,86 366,76 418,48 C434,66 454,78 478,82 V462 C478,540 404,606 250,662 C96,606 22,540 22,462 Z';
      // a rapier, point up from the guard at 0,0
      const BLD = l => `M-21,0 L-17,${-l + 56} L0,${-l} L17,${-l + 56} L21,0 Z`;
      const HIL = 'M-46,-6 C-34,-16 34,-16 46,-6 C40,12 24,22 8,24 V66 H-8 V24 C-24,22 -40,12 -46,-6 Z';
      const sw = (x, y, a, l, id) => g(`translate(${x} ${y}) rotate(${a})`, p(BLD(l), S, 10, K) + clip('ps' + id, BLD(l), p(`M-26,10 V${-l - 9} H0 V10 Z`, SL) + p(`M8,10 V${-l} H26 V10 Z`, SD) + ln(`M0,0 V${-l + 70}`, SX, 5)) + p(BLD(l), 'none', 10, K)
        + p('M-9,16 H9 V62 H-9 Z', R, 8, K) + ln('M-7,28 L7,34 M-7,40 L7,46 M-7,52 L7,58', YL, 4)
        + ln('M-34,2 C-52,30 -40,60 -8,70', K, 18) + ln('M-34,2 C-52,30 -40,60 -8,70', Y, 8)
        + p('M-52,-8 C-34,-18 34,-18 52,-8 C44,14 24,24 0,24 C-24,24 -44,14 -52,-8 Z', Y, 9, K) + p('M-42,-6 C-26,-12 10,-13 26,-11 C10,-4 -20,0 -34,6 Z', YH) + p('M44,-4 C36,12 20,18 0,19 C16,12 26,6 32,-6 Z', YD) + dot(-54, -8, 9, YL, 7, K) + dot(54, -8, 9, Y, 7, K)
        + dot(0, 72, 13, Y, 8, K) + dot(-4, 68, 4, YH));
      const LYS = 'M0,-66 C20,-42 26,-20 14,6 C22,-22 56,-34 64,-6 C68,12 54,24 40,20 C48,10 40,0 30,4 C22,8 18,14 16,20 H24 V34 H14 C14,46 8,56 0,66 C-8,56 -14,46 -14,34 H-24 V20 H-16 C-18,14 -22,8 -30,4 C-40,0 -48,10 -40,20 C-54,24 -68,12 -64,-6 C-56,-34 -22,-22 -14,6 C-26,-20 -20,-42 0,-66 Z';
      const SW = [[294, 398, -29.4, 412], [206, 398, 29.4, 412], [424, 400, 0, 398], [76, 400, 0, 398]];
      const sil = (c, w) => p(SH, c, w, c) + SW.map(([x, y, a, l]) => g(`translate(${x} ${y}) rotate(${a})`, p(BLD(l), c, w, c))).join('');
      return `<defs>${lin('pab', [[0, BL], [.6, B], [1, BD]])}${lin('pay', [[0, YH], [.4, Y], [.75, YD], [1, YL]], 'x1="0" y1="0" x2="1" y2="1"')}${lin('par', [[0, RL], [.25, R], [1, RD]])}</defs>` + box(-28, -28, 556, 742)
        + sil(K, 52) + sil(W, 36) + sil(K, 14)
        + p(SH, 'url(#pay)', 7, K) + p(IN, 'url(#pab)', 7, K)
        + clip('pai', IN, range(8, i => p(`M${22 + i * 62},0 h28 V700 h-28 Z`, BL, 0, 'none', ' opacity=".38"'))
          + p('M0,486 H500 V700 H0 Z', 'url(#par)') + ln('M0,486 H500', W, 9) + ln('M0,494 H500', K, 6)
          + p('M250,86 C190,86 130,76 82,48 L22,82 V130 C120,124 260,150 478,110 V82 L418,48 C366,76 308,86 250,86 Z', W, 0, 'none', ' opacity=".10"')) + p(IN, 'none', 7, K)
        + g('translate(250 146) scale(.92)', p(LYS, Y, 9, K) + clip('pal', LYS, p('M0,-80 V80 H80 V-80 Z', YD, 0, 'none', ' opacity=".6"') + ln('M-4,-48 C-14,-30 -14,-10 -6,8 M-54,-8 C-50,-20 -40,-22 -32,-16', YH, 6)) + p('M-26,18 H26 V34 H-26 Z', YL, 6, K))
        + SW.map(([x, y, a, l], i) => sw(x, y, a, l, i)).join('')
        + text(250, 562, 74, W, FN, 'MOUSQUETAIRES', fit(394) + halo(K, 10))
        + text(250, 624, 62, YL, FN, 'PARIS', fit(164) + halo(K, 9)); } };

  // ---------- Moscow: the way home ----------
  out['moscow_cosmonauts_2009.png'] = { colors: ['#F2641E', '#1B1E3C', '#FFFFFF'],
    about: "The object of baseball is to come home, and this is how a cosmonaut does it. The main parachute of a Soyuz spreads about a thousand square meters of orange and white, which happen to be the club's own colors, and brings the capsule down on the Kazakh steppe at a little over seven meters a second. About a meter from the ground six small rockets fire under it to soften the landing. The parachute says КОСМОНАВТЫ, Cosmonauts, and the capsule, scorched from the fall, says МОСКВА, Moscow. The club's first two badges showed the man; this one shows his ride.",
    svg: () => { const O = '#F2641E', OL = '#FF9248', OH = '#FFC48C', OD = '#B8400C', N = '#1B1E3C', NL = '#3A4080', NH = '#8890D0', ND = '#10122A', K = '#080A1A', W = '#FFFFFF', S1 = '#DFE3F0', S2 = '#A9B0CC', S3 = '#6B7296', FN = 'Bahnschrift, Arial Black" font-weight="700';
      const cx = 300, cy = 268, RX = 300, RY = 262, KK = 62;
      const at = (la, lo) => { const c = Math.cos(rad(la)), s = Math.sin(rad(la)); return [cx + RX * Math.pow(c, .82) * Math.sin(rad(lo)), cy - RY * s - KK * c * Math.cos(rad(lo))]; };
      const NG = 11, E = Array.from({ length: NG + 1 }, (_, i) => -90 + 180 * i / NG);
      const mer = lo => Array.from({ length: 19 }, (_, i) => P(at(i * 5, lo)));
      const hem = (a, b) => { const p1 = at(0, b), m = at(0, (a + b) / 2); return `Q${P([m[0], m[1] - 16])} ${P(p1)}`; };
      const GO = E.slice(0, -1).map((a, i) => `M${P(at(0, a))} ${hem(a, E[i + 1])} L${mer(E[i + 1]).slice(1).join(' L')} L${mer(a).slice(1).reverse().join(' L')} Z`);
      const DOME = `M${P(at(0, -90))} ${E.slice(1).map((b, i) => hem(E[i], b)).join(' ')} L${mer(90).slice(1).join(' L')} L${mer(-90).slice(1).reverse().join(' L')} Z`;
      const INS = `M${P(at(0, -90))} ${E.slice(1).map((b, i) => hem(E[i], b)).join(' ')} C${cx + RX - 10},${cy + 26} ${cx + 160},${cy + 52} ${cx},${cy + 52} C${cx - 160},${cy + 52} ${cx - RX + 10},${cy + 26} ${P(at(0, -90))} Z`;
      const lat = (la, a = -90, b = 90) => Array.from({ length: 41 }, (_, i) => P(at(la, a + (b - a) * i / 40)));
      const BAND = `M${lat(11).join(' L')} L${lat(41).reverse().join(' L')} Z`;
      const SKY = `M${cx - RX},${cy} C${cx - 180},${cy + 60} ${cx + 180},${cy + 60} ${cx + RX},${cy} L${cx + 46},520 H${cx - 46} Z`;
      const CAP = 'M300,486 C338,486 362,500 372,528 C390,574 416,626 424,668 C426,690 414,700 398,704 H202 C186,700 174,690 176,668 C184,626 210,574 228,528 C238,500 262,486 300,486 Z';
      const DUST = [[150, 736, 40], [206, 752, 44], [270, 744, 46], [336, 748, 46], [398, 750, 44], [452, 734, 38], [104, 752, 28], [496, 752, 27]];
      const sil = (c, w) => p(DOME, c, w, c) + p(INS, c, w, c) + p(SKY, c, w, c) + p(CAP, c, w, c) + DUST.map(([x, y, r]) => dot(x, y, r, c, w, c)).join('');
      const tx = (f, e = '') => onPath('moc', 102, f, FN, 'КОСМОНАВТЫ', 484, e);
      return `<defs><path id="moc" d="M${lat(14.5, -84, 84).join(' L')}"/>${lin('mos', [[0, N], [1, NL]])}${lin('mob', [[0, S1], [.4, W], [.62, S1], [1, S2]], 'x1="0" y1="0" x2="1" y2="0"')}</defs>` + box(-28, -24, 656, 850)
        + sil(K, 56) + sil(W, 39) + sil(K, 16)
        + p(SKY, 'url(#mos)', 0) + [[214, 356, 5], [398, 372, 4], [246, 400, 3], [352, 412, 5], [300, 364, 4]].map(([x, y, r]) => dot(x, y, r, W)).join('')
        + p(INS, OD, 9, K) + clip('moi', INS, range(11, i => i % 2 ? p(`M${cx - 330 + i * 60},400 L${cx - 200 + i * 36},180 h38 L${cx - 270 + i * 60},400 Z`, S3) : '') + p(INS, ND, 0, 'none', ' opacity=".45"')) + p(INS, 'none', 9, K)
        + E.map((a, i) => { const q = at(0, a), e = [cx - 34 + 68 * i / NG, 494]; return ln(`M${P(q)} L${P(e)}`, K, 9) + ln(`M${P(q)} L${P(e)}`, i % 2 ? OH : W, 4); }).join('')
        + GO.map((d, i) => p(d, i % 2 ? W : O, 7, K) + clip('mg' + i, d, p(d, i % 2 ? S2 : OD, 0, 'none', ` opacity="${i > 7 ? .75 : i > 5 ? .3 : 0}"`) + (i < 5 ? ln('M' + mer(E[i] + 5).join(' L'), i % 2 ? W : OH, 7) : ''))).join('')
        + [58, 74].map(l => ln('M' + lat(l).join(' L'), K, 4, ' opacity=".55"')).join('') + `<ellipse cx="${cx}" cy="${cy - RY - 2}" rx="26" ry="10" fill="${N}" stroke="${K}" stroke-width="7"/>`
        + clip('mod', DOME, p(BAND, N, 9, K) + ln('M' + lat(38).join(' L'), O, 6) + ln('M' + lat(14).join(' L'), O, 0)) + p(DOME, 'none', 11, K)
        + tx(K, halo(K, 12)) + tx(W)
        // the capsule, landing engines alight
        + DUST.map(([x, y, r]) => dot(x, y, r, S1, 10, K)).join('') + DUST.map(([x, y, r]) => dot(x, y, r - 4, S1)).join('') + DUST.map(([x, y, r]) => dot(x - 5, y - 7, r * .66, W)).join('')
        + [[232, -8], [300, 0], [368, 8]].map(([x, a]) => g(`translate(${x} 700) rotate(${-a})`, p('M-24,-8 H24 C26,26 14,40 0,66 C-14,40 -26,26 -24,-8 Z', O, 8, K) + p('M-13,-8 H13 C14,16 8,26 0,42 C-8,26 -14,16 -13,-8 Z', '#FFD77A'))).join('')
        + p(CAP, 'url(#mob)', 11, K) + clip('moh', CAP, p('M150,640 C200,618 236,664 280,634 C320,612 350,660 392,632 C410,622 430,630 440,640 V720 H150 Z', S3) + p('M150,672 C200,650 246,690 296,664 C340,646 380,690 440,664 V720 H150 Z', N) + p('M362,480 C384,560 420,600 430,710 H396 C392,620 368,560 340,480 Z', S3, 0, 'none', ' opacity=".55"') + ln('M196,560 V480 M236,540 C222,580 208,606 200,640', W, 7))
        + p(CAP, 'none', 11, K) + ln('M184,690 H416', O, 9)
        + p('M250,494 H350 L342,478 H258 Z', O, 8, K)
        + dot(300, 536, 24, K) + dot(300, 536, 18, NL) + p('M288,540 A14,14 0 0 1 306,524', 'none', 5, W) + dot(300, 536, 22, 'none', 5, O)
        + text(300, 626, 56, N, FN, 'МОСКВА', fit(186) + halo(W, 7)); } };
  return out;
};
