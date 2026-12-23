// 2012: new marks for Charlotte, Memphis, Charleston, Oakland and Savannah.
// `data-edge` marks what the renderer trims to.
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
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  // points along a smooth curve through the given ones
  const curve = (pts, k = 14) => { const o = [], q = i => pts[Math.max(0, Math.min(pts.length - 1, i))]; for (let i = 0; i < pts.length - 1; i++) { const [a, b, c, d] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; for (let j = 0; j < k; j++) { const t = j / k; o.push([0, 1].map(m => .5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t * t + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t * t * t))); } } return o.concat([pts[pts.length - 1]]); };
  // a trunk, arm, branch or horn: a tube of changing width along a curve; at(t, off) is a point on or beside its middle
  const tube = (pts, w) => { const c = curve(pts), N = c.length - 1, W = t => { const x = t * (w.length - 1), i = Math.min(w.length - 2, Math.floor(x)); return w[i] + (w[i + 1] - w[i]) * (x - i); };
    const nor = i => { const a = c[Math.max(0, i - 1)], b = c[Math.min(N, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; };
    const at = (t, off = 0) => { const i = Math.round(t * N), n = nor(i), r = W(i / N) / 2; return [c[i][0] + n[0] * off * r, c[i][1] + n[1] * off * r]; };
    const T = c.map((_, i) => i / N), r = w[w.length - 1] / 2;
    const d = 'M' + T.map(t => P(at(t, 1))).join(' L') + ` A${n1(r)},${n1(r)} 0 0 0 ${P(at(1, -1))} L` + T.slice().reverse().map(t => P(at(t, -1))).join(' L') + ' Z';
    const side = (off, a = 0, b = 1) => 'M' + T.filter(t => t >= a && t <= b).map(t => P(at(t, off))).join(' L');
    const rib = (t, a, b, bow = .02) => `M${P(at(t, a))} Q${P(at(Math.min(1, t + bow), (a + b) / 2))} ${P(at(t, b))}`;
    return { d, at, side, rib }; };
  const mirror = s => `<g transform="matrix(-1 0 0 1 500 0)">${s}</g>`;
  const ring = (n, f) => range(n, i => f(i, i * 360 / n));
  const at = (x, y, r, a) => [x + r * Math.cos(rad(a)), y + r * Math.sin(rad(a))];
  const star5 = (x, y, q, k = .45, tilt = 0) => 'M' + range(10, i => (i ? ' L' : '') + P(at(x, y, i % 2 ? q * k : q, -90 + tilt + i * 36))) + ' Z';

  // ---------- Charlotte: the sword with the city's crown for a pommel ----------
  out['charlotte_knights_2012.png'] = { colors: ['#00AFDB', '#C4CDE4'],
    about: "Charlotte puts a crown on everything. It has been the Queen City since the 1880s at least, after Queen Charlotte, the wife of George III, and a crown fills most of the city flag the council adopted in 1929. The 2012 knight has it on his sword: the crown is the pommel, the weight at the end of the grip that balances the blade. It is a closed crown with pearls along the arches. The sword is up, and the name is written across it in letters shaped like pen strokes.",
    svg: () => { const B = '#00AFDB', BL = '#6FDCF5', BH = '#CDF4FD', BD = '#0077A3', S = '#C4CDE4', SL = '#E6EBF6', SD = '#8793B8', N = '#0B2D5B', K = '#06162F', W = '#FFFFFF', FN = 'Matura MT Script Capitals, cursive', FC = 'Rockwell, serif';
      const BLADE = 'M-262,-46 L300,-38 C350,-34 396,-16 430,0 C396,16 350,34 300,38 L-262,46 Z';
      const GRIP = 'M-268,-19 C-300,-26 -340,-26 -378,-18 V18 C-340,26 -300,26 -268,19 Z';
      const GUARD = 'M-286,-30 C-284,-66 -272,-104 -240,-138 C-256,-164 -216,-184 -200,-156 C-190,-136 -206,-122 -218,-112 C-238,-88 -242,-60 -236,-30 L-228,0 L-236,30 C-242,60 -238,88 -218,112 C-206,122 -190,136 -200,156 C-216,184 -256,164 -240,138 C-272,104 -284,66 -286,30 Z';
      // the crown, opening away from the blade
      const CROWN = 'M-364,-60 V60 L-406,64 C-446,104 -512,84 -500,0 C-512,-84 -446,-104 -406,-64 Z', PEARL = [[-522, 0, 24]];
      const T = 'translate(262 262) rotate(-47)';
      const sw = (c, w) => g(T, [BLADE, GRIP, GUARD, CROWN].map(d => p(d, c, w, c)).join('') + PEARL.map(([x, y, r]) => dot(x, y, r, c, w, c)).join(''));
      const nm = (f, e = '', dy = 0) => text(262, 332 + dy, 236, f, FN, 'Knights', fit(740) + e);
      const ct = (f, e = '', dy = 0) => text(434, 446 + dy, 56, f, FC, 'CHARLOTTE', fit(372) + ' font-weight="800"' + e);
      const sil = (c, w) => sw(c, w) + nm(c, halo(c, w + 8)) + ct(c, halo(c, w + 2));
      return `<defs>${lin('chn', [[0, W], [.5, W], [.52, BH], [1, BL]])}${lin('chb', [[0, SL], [.48, S], [.5, SD], [1, SD]])}${lin('chg', [[0, BL], [.5, B], [1, BD]], 'x1="0" y1="0" x2="1" y2="0"')}</defs>` + box(-160, -80, 813, 775) + sil(K, 52) + sil(W, 34) + sil(K, 14)
        + g(T, p(BLADE, S, 10, K), clip('chc', BLADE, p('M-262,0 H430 V60 H-262 Z', SD) + p('M-262,-46 L300,-38 C350,-34 396,-16 430,0 L330,-14 L-262,-20 Z', SL) + ln('M-262,0 H150', N, 13) + ln('M-262,4 H146', B, 4)),
          p(GRIP, N, 9, K), clip('chr', GRIP, range(7, i => ln(`M${-384 + i * 18},-30 L${-366 + i * 18},30`, i % 2 ? B : BD, 7))),
          p(GUARD, 'url(#chg)', 9, K), ln('M-268,-34 C-266,-68 -254,-100 -230,-128 M-268,34 C-266,68 -254,100 -230,128', BH, 7), dot(-222, -154, 9, BH), dot(-222, 154, 9, BH), p('M-280,0 L-257,-24 L-234,0 L-257,24 Z', W, 6, K), p('M-257,24 L-234,0 L-257,0 Z', BL),
          p(CROWN, 'url(#chg)', 9, K), p('M-398,-48 C-430,-78 -478,-66 -480,-16 L-404,-14 Z M-398,48 C-430,78 -478,66 -480,16 L-404,14 Z', N, 6, K), p('M-364,-60 V60 L-406,64 V-64 Z', B, 8, K), [[-436, -76], [-474, -64], [-436, 76], [-474, 64], [-440, 0], [-468, 0]].map(([x, y]) => dot(x, y, 8, W, 4, K)).join(''), [-36, 0, 36].map(y => dot(-385, y, 10, W, 5, K)).join(''), PEARL.map(([x, y, r]) => dot(x, y, r, W, 8, K)).join(''))
        + nm(K, halo(K, 32), 8) + nm(K, halo(K, 28)) + nm(B, halo(B, 15), 7) + nm(N, halo(N, 7)) + nm('url(#chn)')
        + ct(K, halo(K, 20), 4) + ct(K, halo(K, 18)) + ct(BL); } };

  // ---------- Memphis: a chick with a six-hole harmonica ----------
  out['memphis_chicks_2012.png'] = { colors: ['#14295C', '#F7C52B'],
    about: "The first records ever made in Memphis were by a jug band. On February 24, 1927, a man from Victor recorded four songs by the Memphis Jug Band, whom he had found on Beale Street, with their leader, Will Shade, on harmonica. The 2012 chick has taken up the instrument, along with a bluesman's hat. His harmonica has six holes, one for each letter of the name. The name itself is older than the bird: Memphis ballplayers were first called Chicks as short for Chickasaws, the nation whose land this was, and this club has only ever drawn it as a chicken.",
    svg: () => { const N = '#14295C', NL = '#2F55AE', NH = '#86A6EC', K = '#070F28', Y = '#F7C52B', YL = '#FFE27C', YH = '#FFF5CC', YD = '#D8921A', O = '#EE7A22', OL = '#FFAE5C', OD = '#B14F0E', W = '#FFFFFF', S = '#D5DDEC', SD = '#8F9DBD', FN = 'Rockwell, serif', FC = 'Rockwell, serif';
      const HEAD = 'M250,-6 C352,-6 430,66 440,176 C462,192 470,204 474,220 C462,220 454,218 446,214 C460,300 470,380 424,452 C388,502 322,520 250,520 C178,520 112,502 76,452 C30,380 40,300 54,214 C46,218 38,220 26,220 C30,204 38,192 60,176 C70,66 148,-6 250,-6 Z';
      const CROWN = 'M124,56 C124,-10 130,-78 158,-98 C184,-116 220,-92 250,-90 C280,-92 316,-116 342,-98 C370,-78 376,-10 376,56 C330,76 170,76 124,56 Z';
      const BRIM = 'M36,40 C18,24 30,4 56,10 C110,34 170,46 250,46 C330,46 390,34 444,10 C470,4 482,24 464,40 C410,88 330,100 250,100 C170,100 90,88 36,40 Z';
      const H = { x: -66, y: 300, w: 632, h: 176 }, HARP = `M${H.x + 24},${H.y} H${H.x + H.w - 24} Q${H.x + H.w},${H.y} ${H.x + H.w},${H.y + 26} V${H.y + H.h - 26} Q${H.x + H.w},${H.y + H.h} ${H.x + H.w - 24},${H.y + H.h} H${H.x + 24} Q${H.x},${H.y + H.h} ${H.x},${H.y + H.h - 26} V${H.y + 26} Q${H.x},${H.y} ${H.x + 24},${H.y} Z`;
      const WING = 'M54,248 C6,232 -62,244 -96,292 C-122,330 -118,372 -100,400 C-96,424 -76,436 -58,428 C-48,446 -24,446 -14,430 C6,438 24,424 22,404 C8,398 0,388 2,376 C12,340 40,310 72,300 Z';
      const FOOT = 'M150,508 L142,544 C120,540 92,548 82,566 C98,574 112,570 124,566 C126,580 138,590 152,590 C164,586 170,576 172,566 C186,572 204,570 214,560 C206,546 190,540 176,542 L186,508 Z';
      const sil = (c, w) => [HEAD, CROWN, BRIM, HARP, WING, FOOT].map(d => p(d, c, w, c)).join('') + mir(p(WING, c, w, c) + p(FOOT, c, w, c));
      const cell = i => { const w = 77, x = 250 + (i - 2.5) * 81 - w / 2; return `<rect x="${x}" y="350" width="${w}" height="104" rx="9" fill="${K}"/><rect x="${x + 5}" y="357" width="${w - 10}" height="92" rx="6" fill="${N}"/>` + text(x + w / 2, 444, 108, K, FN, 'CHICKS'[i], ' font-weight="800"' + halo(K, 12)) + text(x + w / 2, 440, 108, 'url(#mmy)', FN, 'CHICKS'[i], ' font-weight="800"'); };
      const eye = p('M126,170 C132,128 160,106 188,110 C216,116 226,150 222,192 C196,206 150,204 126,170 Z', W, 8, K) + dot(188, 164, 25, K) + dot(196, 153, 9, W) + p('M112,134 C132,104 176,88 226,112 L222,132 C186,116 150,124 128,152 Z', K);
      return `<defs>${lin('mmb', [[0, YL], [.35, Y], [1, YD]])}${lin('mmy', [[0, YH], [.5, Y], [1, YD]])}${lin('mms', [[0, W], [.3, S], [.55, SD], [.62, S], [1, SD]])}${lin('mmh', [[0, NL], [1, N]])}</defs>` + box(-122, -112, 744, 716) + sil(K, 52) + sil(W, 34) + sil(K, 14)
        + mir(p(FOOT, O, 9, K) + ln('M124,562 L130,552 M170,562 L164,552', OD, 6))
        + p(HEAD, 'url(#mmb)', 10, K) + clip('mmc', HEAD, mir(p('M54,120 C40,260 40,420 120,520 H20 V120 Z', YD, 0, 'none', ' opacity=".55"')) + mir(range(4, i => ln(`M${78 + i * 9},${230 + i * 20} q10,16 24,14`, YD, 7))) + range(5, i => ln(`M${170 + i * 40},488 q10,14 22,0`, YD, 6)))
        + mir(eye) + mir(`<ellipse cx="104" cy="236" rx="25" ry="15" fill="${OL}" opacity=".85"/>`)
        // the beak, open in a grin
        + p('M186,216 C206,292 294,292 314,216 Z', '#8E1F22', 9, K) + p('M216,262 C232,244 268,244 284,262 C266,282 234,282 216,262 Z', '#EF6A63') + p('M172,214 C200,206 224,176 250,170 C276,176 300,206 328,214 C306,234 278,226 250,240 C222,226 194,234 172,214 Z', O, 9, K) + ln('M208,206 C226,200 236,188 250,184', OL, 8)
        // the hat
        + p(CROWN, 'url(#mmh)', 10, K) + clip('mmk', CROWN, p('M110,0 C190,26 310,26 390,0 V60 H110 Z', Y, 8, K) + ln('M120,18 C190,40 310,40 380,18', YL, 5) + ln('M150,-66 C146,-46 142,-30 140,-12', NH, 9) + ln('M250,-88 C246,-60 236,-40 222,-26', K, 6)) + p(BRIM, 'url(#mmh)', 10, K) + ln('M56,28 C120,58 190,66 250,66 C310,66 360,60 400,46', NH, 7)
        // the harmonica
        + p(HARP, 'url(#mms)', 10, K) + `<rect x="-36" y="342" width="572" height="120" rx="12" fill="${Y}" stroke="${K}" stroke-width="7"/>` + range(6, cell)
        + text(250, 336, 38, N, FC, 'MEMPHIS', ' font-weight="800" letter-spacing="14"') + mir(p(WING, 'url(#mmb)', 10, K) + ln('M-58,424 C-66,408 -66,396 -60,384 M-14,426 C-24,410 -24,398 -18,384', K, 8) + ln('M-84,318 C-70,286 -40,268 0,266', YH, 10) + ln('M-96,352 C-98,368 -94,380 -88,390', YD, 7)); } };

  // ---------- Charleston: a rose folded from palmetto leaf ----------
  out['charleston_palmettos_2012.png'] = { colors: ['#243B78', '#F08FA0'],
    about: "Walk around downtown Charleston and somebody, usually a youngster, will offer you a rose that was a palmetto leaf a few minutes ago. The strips are folded and rolled by hand. The city has had a program since 2007 that trains and licenses the young sellers and gives them the fronds. People tell a story about sweethearts giving these roses to soldiers in the Civil War, but nobody seems to have the proof. The real ones are green and dry to tan. The club's is in its own pink, still ribbed like the leaf it came from, with a green palmetto fan behind it. After three logos with a whole tree, the 2012 mark needs only the leaf.",
    svg: () => { const N = '#243B78', NL = '#4663B4', ND = '#16264F', K = '#0A1330', P0 = '#F08FA0', PL = '#F9BDC7', PH = '#FFE6EA', PD = '#CF5F77', PX = '#9C3A54', G = '#2C8A5B', GL = '#62C08A', GD = '#16573A', C = '#FFF6E9', W = '#FFFFFF', FN = 'Rockwell, serif';
      const X = 250, Y = 250;
      // one folded strip: a petal with a turned-over lip and the leaf's ribs
      const pet = (id, r, hw, len) => { const d = `M${-hw * .62},0 C${-hw * 1.12},${-len * .42} ${-hw * .96},${-len * .86} ${-hw * .1},${-len} C${hw * .8},${-len * .98} ${hw * 1.16},${-len * .5} ${hw * .62},0 Z`;
        return (a, k) => `<g transform="translate(${X} ${Y}) rotate(${n1(a)}) translate(0 ${-r})">` + p(d, k ? 'url(#cpa)' : 'url(#cpb)', 8, K) + clip(id + k + Math.round(a), d, [-.66, -.33, 0, .33, .66].map(q => ln(`M${q * hw * .7},4 Q${q * hw * 1.3},${-len * .5} ${q * hw * .9},${-len * .98}`, PD, 3.5)).join('') + ln(`M${-hw * .9},${-len * .55} C${-hw * .8},${-len * .84} ${-hw * .3},${-len * .93} ${hw * .1},${-len * .93} C${hw * .6},${-len * .9} ${hw * .84},${-len * .7} ${hw * .9},${-len * .46}`, PH, 10)) + p(d, 'none', 8, K) + '</g>'; };
      const lay = (id, n, r, hw, len, a0) => { const f = pet(id, r, hw, len); return range(n, i => f(a0 + i * 360 / n, i % 2)); };
      // the furled heart
      const sp = Array.from({ length: 60 }, (_, i) => at(X, Y, 3 + i * .68, i * 11.5 - 60));
      const blade = (a, l, w) => `M${P(at(X, Y, 90, a - w))} L${P(at(X, Y, l * .84, a - w * .86))} L${P(at(X, Y, l, a))} L${P(at(X, Y, l * .84, a + w * .86))} L${P(at(X, Y, 90, a + w))} Z`;
      const FAN = Array.from({ length: 24 }, (_, i) => [i * 15 + 7.5, i % 2 ? 234 : 222]);
      const cir = (r, f, w = 0, s = 'none') => dot(X, Y, r, f, w, s);
      const nm = (f, e = '') => onPath('cpt', 86, f, FN, 'PALMETTOS', 700, ' font-weight="800"' + e), ct = (f, e = '') => onPath('cpu', 58, f, FN, 'CHARLESTON', 470, ' font-weight="800"' + e);
      return `<defs>${lin('cpa', [[0, PL], [.6, P0], [1, PX]])}${lin('cpb', [[0, PL], [.45, P0], [1, PD]])}<radialGradient id="cpr" gradientUnits="userSpaceOnUse" cx="250" cy="250" r="240"><stop offset="0" stop-color="${GD}"/><stop offset=".6" stop-color="${G}"/><stop offset="1" stop-color="${GL}"/></radialGradient>${lin('cpn', [[0, NL], [.3, N], [1, ND]])}<path id="cpt" d="M${P(at(X, Y, 262, 176))} A262,262 0 1 1 ${P(at(X, Y, 262, 4))}"/><path id="cpu" d="M${P(at(X, Y, 304, 150))} A304,304 0 0 0 ${P(at(X, Y, 304, 30))}"/></defs>` + box(X - 366, Y - 366, 732, 732)
        + cir(366, K) + cir(356, W) + cir(344, K) + cir(336, P0) + cir(326, 'url(#cpn)', 7, K) + cir(240, C, 7, K) + cir(232, PH)
        + FAN.map(([a, l]) => p(blade(a, l, 7.4), 'url(#cpr)', 6, K) + ln(`M${P(at(X, Y, 120, a))} L${P(at(X, Y, l - 18, a))}`, GL, 3)).join('')
        + `<g transform="translate(30 30) scale(.88)">` + lay('o', 6, 74, 92, 116, 4) + lay('m', 5, 48, 80, 92, 36) + lay('i', 4, 22, 62, 72, 12)
        + cir(46, PX, 8, K) + ln('M' + sp.map(P).join(' L'), K, 21) + ln('M' + sp.map(P).join(' L'), PL, 12) + ln('M' + sp.map(P).join(' L'), PH, 4) + '</g>'
        + nm(K, halo(K, 14)) + nm(C) + ct(K, halo(K, 10)) + ct(PL) + mir(p('M-48,326 A33,33 0 1 0 16,326 A44,44 0 0 1 -48,326 Z', P0, 6, K)); } };

  // ---------- Oakland: a fox squirrel under its own tail ----------
  out['oakland_acorns_2012.png'] = { colors: ['#5E3B1F', '#9DBF3B'],
    about: "The squirrel you see in the East Bay is most likely a fox squirrel, a big rusty one from the eastern half of the country that was brought to California and was on the university campus in Berkeley by about 1926. It buries acorns one by one for later, and can hide thousands of nuts in a year. Scientists at Berkeley follow squirrels around to learn how they find them again. The 2012 mark has one in full flight with a green acorn, and the name rides on its tail.",
    svg: () => { const B = '#5E3B1F', BL = '#A8703C', BH = '#DDAA70', BD = '#3A2210', K = '#1C0F06', G = '#9DBF3B', GL = '#CBE36F', GH = '#F0F9C4', GD = '#62801C', R = '#B86A2C', RL = '#D98E4A', C = '#FFF3DC', CS = '#E9CFA3', W = '#FFFFFF', FN = 'Cooper Black, serif';
      const T = tube([[300, 440], [190, 462], [76, 420], [12, 310], [40, 176], [150, 76], [300, 44], [450, 66], [566, 120]], [54, 120, 178, 206, 212, 208, 196, 168, 70]);
      const n = 34, q = i => .06 + i * .94 / n;
      const TAIL = 'M' + P(T.at(0, 1)) + ' L' + P(T.at(0, -1)) + range(n, i => ` L${P(T.at(q(i), -1))} L${P(T.at(Math.min(1, q(i) + .045), -1.16 - (i % 2) * .05))}`) + ` L616,150 L578,152 L590,186 L546,164` + range(20, i => ` L${P(T.at(1 - i * .045, .92))} L${P(T.at(Math.max(0, 1 - i * .045 - .004), 1.12))}`) + ' Z';
      const BODY = 'M238,470 C228,404 268,352 336,340 C400,328 440,330 482,306 L560,360 C556,410 520,446 462,462 C414,476 390,484 360,512 C320,546 250,530 238,470 Z';
      const HIND = 'M344,400 C300,384 246,402 236,456 C230,496 250,522 236,548 C220,566 186,560 164,574 C150,590 160,608 184,608 C226,610 262,606 288,584 C312,562 316,540 340,526 C392,496 394,424 344,400 Z';
      const HIND2 = 'M300,500 C300,540 312,560 296,584 C284,600 262,604 258,618 C262,634 300,632 322,622 C352,606 360,570 372,530 Z';
      const ARM = 'M470,392 C500,384 532,398 546,424 C562,450 590,456 616,452 C638,448 660,460 656,476 C650,490 628,490 606,494 C566,500 524,488 504,462 C492,446 470,430 470,392 Z';
      const ARM2 = 'M520,380 C556,384 580,402 600,414 C622,424 648,414 664,424 C674,438 660,450 640,452 C602,458 560,446 536,424 Z';
      const HEAD = 'M470,330 C452,292 462,250 494,230 C488,206 490,178 506,158 C522,170 534,186 540,206 C546,196 556,186 568,182 C574,198 574,212 570,224 C606,232 632,252 648,280 C662,290 666,304 656,316 C640,338 610,346 590,348 C566,378 494,378 470,330 Z';
      const NUT = 'M650,262 C690,262 716,290 716,326 C716,362 690,386 660,410 C634,388 604,364 602,328 C600,290 622,262 650,262 Z', NG = 'translate(46 12) rotate(-4 650 320)', CAP = 'M586,304 C582,262 616,238 654,238 C694,238 728,262 726,304 C684,322 628,322 586,304 Z', STEM = 'M650,240 C650,226 654,216 664,206';
      const sil = (c, w) => [TAIL, BODY, HIND, HIND2, ARM, ARM2, HEAD].map(d => p(d, c, w, c)).join('') + g(NG, p(NUT, c, w, c) + p(CAP, c, w, c) + ln(STEM, c, 14 + w));
      const nm = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">` + onPath('oat', 150, f, FN, 'ACORNS', 640, e) + '</g>', ct = (f, e = '') => onPath('oau', 50, f, FN, 'OAKLAND', 290, e);
      const arc = (off, a, b) => T.side(off, a, b);
      return `<defs>${lin('oab', [[0, RL], [.45, R], [1, B]])}${lin('oag', [[0, GH], [.35, GL], [1, G]], 'x1="0" y1="0" x2="1" y2="1"')}${lin('oan', [[0, GL], [.5, G], [1, GD]])}<path id="oat" d="${arc(.3, .2, .99)}"/><path id="oau" d="${arc(.8, .36, .92)}"/></defs>` + box(-116, -84, 922, 734) + sil(K, 52) + sil(W, 34) + sil(K, 14)
        + p(HIND2, BD, 9, K) + p(ARM2, B, 9, K)
        + p(TAIL, B, 10, K) + clip('oac', TAIL, ln(arc(.1, .1, .93), BD, 96, ' opacity=".6"') + range(26, i => ln(`M${P(T.at(.08 + i * .035, -.8))} L${P(T.at(.105 + i * .035, -1.06))}`, BL, 8)) + range(22, i => ln(`M${P(T.at(.08 + i * .04, .98))} L${P(T.at(.1 + i * .04, .84))}`, BL, 6)))
        + p(BODY, 'url(#oab)', 10, K) + clip('oad', BODY, p('M560,350 C540,410 480,440 420,454 C380,464 350,500 330,530 L560,530 Z', C) + ln('M300,372 C350,354 400,352 440,342', BH, 9))
        + p(HIND, 'url(#oab)', 10, K) + ln('M262,452 C268,424 296,410 326,414', BH, 9) + ln('M178,590 L196,584 M200,600 L216,590', K, 5) + range(3, i => ln(`M${300 + i * 22},${470 + i * 6} l14,12`, B, 7))
        + p(ARM, 'url(#oab)', 10, K) + ln('M500,406 C522,412 530,432 546,446', BH, 8) + ln('M626,468 L642,470 M622,480 L636,482', K, 5)
        + g(NG, ln(STEM, K, 24) + ln(STEM, BL, 10) + p(NUT, 'url(#oan)', 10, K) + ln('M628,334 C632,354 642,368 652,380', GH, 9) + p(CAP, B, 10, K) + clip('oae', CAP, range(4, r => range(8, i => ln(`M${578 + i * 22 + (r % 2) * 11},${250 + r * 18} q11,16 22,0`, BL, 5)))))
        + p(HEAD, 'url(#oab)', 10, K) + clip('oaf', HEAD, p('M656,300 C620,300 590,310 574,330 C550,344 520,340 506,380 H620 Z', C) + ln('M486,262 C496,246 510,240 526,238', BH, 9))
        + p('M506,216 C504,200 506,188 512,180 C520,190 526,202 526,214 Z', C) + p('M566,262 C578,250 604,254 610,272 C606,290 580,294 568,282 Z', K, 7, CS) + dot(594, 266, 5.5, W) + p('M640,284 C652,280 662,288 660,300 C650,304 642,298 640,284 Z', K) + ln('M640,318 C624,328 608,326 596,320', K, 6)
        + nm(K, halo(K, 24), 5) + nm(K, halo(K, 20)) + nm('url(#oag)') + ct(K, halo(K, 12)) + ct(C); } };

  // ---------- Savannah: a privateer under full sail, bow on ----------
  out['savannah_privateers_2012.png'] = { colors: ['#5A1F1B', '#8CC7C4', '#FFFFFF'],
    about: "A privateer was a private ship with a government paper, the letter of marque, that let her take enemy merchantmen for profit. Without the paper she was a pirate. In the War of 1812 Savannah was one of the ports whose shipwrights built them, and the license of one, the Rapid, still sits in the old papers of the city's federal court, now in the National Archives. After the captain and the cannon, the 2012 mark shows the ship, from the last angle a merchant wanted: head on, with every sail full. The sails are in haint blue and carry the name.",
    svg: () => { const R = '#5A1F1B', RL = '#8E3A33', RH = '#C97469', RD = '#3A100E', K = '#1A0605', T = '#8CC7C4', TL = '#BFE4E1', TH = '#EAF8F6', TD = '#4F918F', TX = '#2C6462', W = '#FFFFFF', FN = 'Rockwell, serif', FC = 'Copperplate Gothic Bold, serif';
      // a square sail, wider at the foot: yard at y0, corners at y1, the foot curving up
      const sail = (y0, y1, a, b, lift) => `M${250 - a},${y0} C${250 - a / 2},${y0 + 12} ${250 + a / 2},${y0 + 12} ${250 + a},${y0} C${250 + a + 10},${y0 + (y1 - y0) * .4} ${250 + b + 16},${y0 + (y1 - y0) * .6} ${250 + b},${y1} C${250 + b * .5},${y1 - lift} ${250 - b * .5},${y1 - lift} ${250 - b},${y1} C${250 - b - 16},${y0 + (y1 - y0) * .6} ${250 - a - 10},${y0 + (y1 - y0) * .4} ${250 - a},${y0} Z`;
      const S1 = sail(-104, -8, 112, 154, 18), S2 = sail(14, 146, 172, 226, 22), S3 = sail(170, 356, 246, 318, 34);
      const yard = (y, a) => `M${250 - a},${y - 6} Q250,${y + 2} ${250 + a},${y - 6} V${y + 8} Q250,${y + 18} ${250 - a},${y + 8} Z`;
      const HULL = 'M250,400 C196,384 120,372 40,372 C44,420 62,470 104,520 L128,600 H372 L396,520 C438,470 456,420 460,372 C380,372 304,384 250,400 Z';
      const MAST = 'M242,-170 H258 V400 H242 Z', PEN = 'M256,-196 C300,-214 326,-180 372,-194 L350,-168 L376,-146 C330,-134 300,-164 256,-148 Z';
      const GUN = 'M70,420 L-8,410 C-20,408 -26,416 -26,428 C-26,442 -18,448 -6,448 L84,460 Z';
      const SEA0 = 'M-52,556 C-30,528 6,526 30,548 C52,566 74,562 92,544 C112,520 146,520 166,544 C184,562 208,560 222,540 L250,506 L278,540 C292,560 316,562 334,544 C354,520 388,520 408,544 C426,562 448,566 470,548 C494,526 530,528 552,556';
      const SEA = SEA0 + ' C540,604 470,640 250,640 C30,640 -40,604 -52,556 Z';
      const sil = (c, w) => [S1, S2, S3, HULL, MAST, PEN, SEA, yard(-104, 134), yard(14, 194), yard(170, 268)].map(d => p(d, c, w, c)).join('') + mir(p(GUN, c, w, c));
      const cloth = (id, d, y0, y1, b) => p(d, 'url(#svs)', 9, K) + clip(id, d, [-.6, -.2, .2, .6].map(k => ln(`M${250 + k * b * .76},${y0} Q${250 + k * b * 1.06},${(y0 + y1) / 2} ${250 + k * b},${y1}`, TL, 4)).join('') + mir(p(`M${250 - b - 30},${y0} L${250 - b * .78},${y0} C${250 - b * .98},${y0 + (y1 - y0) * .5} ${250 - b * .92},${y1 - 20} ${250 - b * .8},${y1 + 8} L${250 - b - 30},${y1 + 8} Z`, TD, 0, 'none', ' opacity=".6"')) + ln(`M${250 - b},${y0 + 20} Q250,${y0 + 36} ${250 + b},${y0 + 20}`, TH, 7));
      const wd = (id, sz, t, w, f, e = '') => onPath(id, sz, f, FN, t, w, ' font-weight="800"' + e);
      const plank = i => mir(ln(`M${46 + i * 14},${408 + i * 34} C${120 + i * 6},${404 + i * 36} 200,${424 + i * 38} 250,${440 + i * 40}`, i % 2 ? RD : RL, 7));
      return `<defs>${lin('svs', [[0, TH], [.4, TL], [1, T]])}${lin('svh', [[0, RL], [.5, R], [1, RD]])}${lin('svw', [[0, TL], [.35, T], [1, TX]])}<path id="sv1" d="M30,122 Q250,100 470,122"/><path id="sv2" d="M-60,310 Q250,276 560,310"/></defs>` + box(-82, -210, 664, 862) + sil(K, 52) + sil(W, 34) + sil(K, 14)
        + p(MAST, R, 8, K) + p(PEN, R, 9, K) + clip('svp', PEN, ln('M250,-172 C300,-190 330,-158 380,-172', T, 13)) + dot(250, -174, 12, T, 7, K)
        + cloth('sva', S1, -104, -8, 154) + cloth('svb', S2, 14, 146, 226) + cloth('svc', S3, 170, 356, 318)
        + [[-104, 134], [14, 194], [170, 268]].map(([y, a]) => p(yard(y, a), RL, 8, K)).join('')
        + p(star5(250, -44, 40, .46), R, 7, K)
        + mir(p(GUN, TX, 9, K) + ln('M-10,420 L64,430', TL, 6) + `<ellipse cx="-20" cy="429" rx="9" ry="14" fill="${K}"/>`)
        + p(HULL, 'url(#svh)', 10, K) + clip('svd', HULL, range(4, plank) + mir(p('M30,366 C120,368 196,380 250,396 V420 C196,404 120,392 30,392 Z', T, 6, K)) + p('M250,390 L236,410 L240,600 H260 L264,410 Z', RH, 6, K))
        + mir(p('M128,436 h34 v30 l-30,-4 Z', K, 5, T))
        // the bowsprit, seen end on
        + dot(250, 392, 33, R, 9, K) + dot(250, 392, 19, T, 6, K) + dot(250, 392, 7, K)
        + p(SEA, 'url(#svw)', 10, K) + clip('sve', SEA, ln(SEA0, W, 26) + ln('M-20,596 q26,-22 52,0 t52,0 t52,0 M364,596 q26,-22 52,0 t52,0 t52,0', TL, 8)) + p(SEA, 'none', 10, K)
        + wd('sv1', 78, 'SAVANNAH', 380, R) + wd('sv2', 120, 'PRIVATEERS', 536, W, halo(W, 14)) + wd('sv2', 120, 'PRIVATEERS', 536, 'url(#svh)'); } };
  return out;
};
