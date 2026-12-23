// 2008: Adelaide's new mark and that year's All-Star Game in Guatemala City. `data-edge` marks what the renderer trims to.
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

  // ---------- Adelaide: the swoop, seen from the ground ----------
  out['adelaide_magpies_2008.png'] = { colors: ['#111111', '#1FA6A0'],
    about: "The view from under a magpie in spring. For a few weeks while there are eggs or chicks in the nest, some of the males fly at people who come too close, and in Adelaide the city council puts out advice about it. The new mark is one of them coming straight in, wings up, beak first, with the club's name in his feet. He is a white-backed magpie, like the bird on South Australia's badge, so there is white on his shoulders, and the club's opal green shows as a sheen on the black feathers. The club's main crests before it showed him from the side.",
    svg: () => { const T = '#1FA6A0', TL = '#5CCBBE', TH = '#B5EBDD', TD = '#12716F', TX = '#0C4447', K = '#111111', N = '#26343A', GY = '#4E626B', W = '#FFFFFF', WS = '#CFDCE0', B = '#A9B8C4', BL = '#DDE6EC', BD = '#66778A', E = '#C4541F', FN = 'Tw Cen MT Condensed Extra Bold, Impact, sans-serif';
      // one wing: feathers hang from the arm, long at the wrist and shorter toward the body
      const wrist = [58, 22], elbow = [128, 92], sh = [206, 156];
      const arm = t => t < .5 ? mix(wrist, elbow, t * 2) : mix(elbow, sh, t * 2 - 1);
      const F = [[0, 128, 186], [.03, 118, 222], [.08, 108, 246], [.15, 98, 256], [.24, 90, 250], [.36, 84, 236], [.48, 79, 216], [.6, 75, 194], [.72, 71, 170]].map(([t, a, L]) => [arm(t), a, L]);
      const fd = (L, w) => `M0,${-w * .7} C${n1(L * .4)},${n1(-w * 1.15)} ${n1(L * .86)},${n1(-w * 1.05)} ${L},0 C${n1(L * .9)},${n1(w * .9)} ${n1(L * .4)},${n1(w * 1.1)} 0,${n1(w * .7)} Z`;
      const fe = ([[x, y], a, L], f) => g(`translate(${P([x, y])}) rotate(${a})`, f(L));
      const ARM = 'M36,44 C30,16 44,-6 72,0 C104,10 126,50 156,78 C184,102 214,112 236,134 L226,226 C196,214 164,186 136,156 C104,122 60,92 36,44 Z';
      const HEAD = 'M250,84 C300,84 336,116 340,164 C343,200 328,232 300,254 L250,300 L200,254 C172,232 157,200 160,164 C164,116 200,84 250,84 Z';
      const BEAK = 'M250,196 C278,196 296,214 294,240 C290,286 270,330 250,366 C230,330 210,286 206,240 C204,214 222,196 250,196 Z';
      const BODY = 'M250,120 C330,120 366,160 362,226 C358,290 320,330 250,352 C180,330 142,290 138,226 C134,160 170,120 250,120 Z';
      const TOE = 'M0,0 C-14,14 -20,40 -12,62 C-8,72 4,72 8,62 C14,42 12,16 0,0 Z';
      const feet = f => [[150, 26], [172, 6], [196, -14]].map(([x, a]) => g(`translate(${x - 4} 326) rotate(${a}) scale(.92)`, f)).join('');
      const wing = (c, w) => F.map(q => fe(q, L => p(fd(L, 24), c, w, c))).join('') + p(ARM, c, w, c);
      const bird = (c, w) => mir(wing(c, w) + ln('M190,300 L176,344', c, 22 + w) + feet(p(TOE, c, w, c))) + [HEAD, BODY].map(d => p(d, c, w, c)).join('') + p(BEAK, c, w, c);
      const nm = (f, e = '', dy = 0) => g(`translate(0 ${dy})`, onPath('adn', 172, f, FN, 'MAGPIES', 520, e));
      const TAG = 'M112,546 Q250,572 388,546 L376,598 Q250,620 124,598 Z';
      const left = F.map((q, i) => fe(q, L => p(fd(L, 24), i % 2 ? '#1B2529' : K, 7, K) + ln(`M${L * .42},-9 C${L * .6},-14 ${L * .8},-12 ${L * .92},-3`, i < 5 ? T : TD, 7) + ln(`M${L * .5},-13 C${L * .66},-17 ${L * .8},-14 ${L * .88},-8`, i < 5 ? TL : T, 2.5) + ln(`M${L * .3},4 L${L * .9},3`, GY, 2.5))).join('')
        // the short white feathers under the wing, then the black leading edge
        + [[.08, 104, 112], [.2, 94, 116], [.32, 88, 112], [.44, 82, 106], [.56, 78, 98], [.68, 72, 88], [.8, 66, 74]].map(([t, a, L]) => fe([arm(t), a, L], L => p(fd(L, 17), W, 5.5, K) + ln(`M${L * .35},6 L${L * .82},5`, WS, 5))).join('')
        + p(ARM, K, 6, K) + clip('ada', ARM, ln('M50,44 C62,84 104,114 138,148 C166,176 196,200 226,216', TD, 16) + ln('M44,16 C52,2 70,4 86,22 C108,48 130,74 158,94 C184,110 210,118 230,138', GY, 7) + ln('M66,48 C84,82 118,104 146,134', TL, 4));
      return `<defs><path id="adn" d="M-24,492 Q250,560 524,492"/>${lin('adl', [[0, W], [.5, W], [.52, TH], [1, TL]])}${lin('adk', [[0, BL], [.55, B], [1, BD]])}</defs>` + box(-88, -30, 676, 666)
        + bird(K, 44) + nm(K, halo(K, 50)) + p(TAG, K, 44, K) + bird(W, 26) + nm(W, halo(W, 32)) + p(TAG, W, 26, W)
        + p(TAG, TD, 10, K) + text(250, 594, 46, W, FN, 'ADELAIDE', fit(196) + halo(K, 5))
        + bird(K, 10) + mir(left)
        // body: black breast, white shoulders
        + p(BODY, K, 6, K) + clip('adb', BODY, mir(p('M250,110 C190,110 130,150 130,220 L150,262 L166,232 L178,276 L196,240 L212,290 L250,240 Z', W) + ln('M146,206 L156,240 M172,214 L182,250 M194,228 L202,262', WS, 6) + ln('M196,300 q10,10 20,2 M216,322 q10,10 18,2', GY, 5)))
        + nm(K, halo(K, 24), 6) + nm(K, halo(K, 18)) + nm(TX, '', 5) + nm('url(#adl)')
        // feet over the letters
        + mir(ln('M192,300 L176,340', K, 24) + ln('M192,300 L176,340', GY, 11) + feet(p(TOE, GY, 7, K) + ln('M-6,18 C-11,30 -12,42 -9,52', B, 4) + p('M-10,50 C-10,64 -4,76 2,84 C8,76 10,64 8,50 Z', K)))
        // head
        + p(HEAD, K, 14, W) + p(HEAD, K, 6, K) + clip('adh', HEAD, mir(p('M250,84 C200,84 164,116 160,164 C158,190 166,214 180,232 C174,186 190,130 250,112 Z', N) + ln('M178,164 C182,132 206,108 236,102', TL, 5) + ln('M196,166 C200,144 214,128 234,120', TD, 5)))
        + p(BEAK, 'url(#adk)', 8, K) + clip('adq', BEAK, p('M250,190 C270,200 268,300 250,372 L310,372 V190 Z', BD, 0, 'none', ' opacity=".7"') + p('M250,196 C240,220 238,280 250,350 C262,280 260,220 250,196 Z', W) + p('M200,302 L250,322 L300,302 V380 H200 Z', K) + ln('M250,328 L246,344', GY, 5)) + mir(ln('M226,232 C222,240 224,250 228,256', K, 7))
        + mir(p('M174,170 C190,162 214,174 228,198 C210,214 184,206 174,170 Z', E, 7, K) + dot(205, 191, 8, K) + dot(202, 187, 3, W) + p('M160,150 C190,148 222,166 238,200 C216,182 190,168 162,166 Z', K, 4, K) + ln('M170,154 C196,154 216,166 230,182', TL, 4)); } };

  // ---------- the 2008 All-Star Game, Guatemala City: a sawdust carpet ----------
  out['allstar_2008.png'] = { colors: ['#5B2A86', '#E0247F', '#F7B81C', '#1C9DB0'],
    about: "Guatemala City hosts the 2008 All-Star Game with a carpet nobody is supposed to keep. In Holy Week families and neighbors lay alfombras along the streets where the processions will pass. They dye sawdust, sift it through cardboard stencils one color at a time, and set out flowers and pine needles, and hours of work last until the procession walks over them. This one is laid for the players, with a star of eight points in the middle and stencil letters, a border of fresh pine and flowers from the market. After the first pitch it can be swept up.",
    svg: () => { const V = '#5B2A86', VL = '#8A4FBF', VD = '#371455', M = '#E0247F', ML = '#FF7DB4', MD = '#9A0F52', Y = '#F7B81C', YL = '#FFE07A', YD = '#C47A08', O = '#F0702A', B = '#1C9DB0', BL = '#7FDCE4', BD = '#0D5D6C', GR = '#2F8A3C', GL = '#7CC75A', GD = '#154A22', K = '#1A0A24', W = '#FFFFFF', C = '#FFF6DE', FN = 'Stencil, Impact, serif';
      let s = 20080715; const r = () => (s = (s * 48271) % 2147483647) / 2147483647;
      const X0 = 8, X1 = 492, Y0 = -50, Y1 = 592, CX = 250, CY = 224;
      const st = 34, RC = (i) => { const a = X0 + i, b = X1 - i, c = Y0 + i, d = Y1 - i, q = st; return `M${a + q},${c} H${b - q} V${c + q} H${b} V${d - q} H${b - q} V${d} H${a + q} V${d - q} H${a} V${c + q} H${a + q} Z`; };
      const grain = (n, c, w, x, y, W0, H0, op) => ln(range(n, () => `M${n1(x + r() * W0)},${n1(y + r() * H0)}h.1`), c, w, ` opacity="${op}"`);
      // pine needles, laid thick around the edge
      const per = []; for (let x = X0; x <= X1; x += 11) per.push([x, Y0, -90], [x, Y1, 90]); for (let y = Y0; y <= Y1; y += 11) per.push([X0, y, 180], [X1, y, 0]);
      const corner = ([x, y, a]) => { const L = x < X0 + st, R = x > X1 - st, U = y < Y0 + st, D = y > Y1 - st; return (L || R) && (U || D) ? [L ? Math.max(x, X0 + st * .5) : Math.min(x, X1 - st * .5), U ? Math.max(y, Y0 + st * .5) : Math.min(y, Y1 - st * .5), Math.atan2(U ? -1 : 1, L ? -1 : 1) * 180 / Math.PI] : [x, y, a]; };
      const need = [0, 1, 2].map(k => per.map(corner).map(([x, y, a]) => { const b = rad(a + (r() - .5) * 90), L = 15 + r() * 12; return `M${P([x - 6 * Math.cos(b), y - 6 * Math.sin(b)])} L${P([x + L * Math.cos(b), y + L * Math.sin(b)])}`; }).join(' '));
      const spt = (R, a) => [CX + R * Math.cos(rad(a)), CY + R * Math.sin(rad(a))];
      const starD = (n, R, q, a0 = -90) => 'M' + range(n * 2, i => (i ? ' L' : '') + P(spt(i % 2 ? q : R, a0 + i * 180 / n))) + ' Z';
      // a star of folded points: each point has a lit and a shaded side
      const fold = (n, R, q, l, d, a0 = -90) => range(n, i => { const a = a0 + i * 360 / n; return p(`M${CX},${CY} L${P(spt(q, a - 180 / n))} L${P(spt(R, a))} Z`, l) + p(`M${CX},${CY} L${P(spt(q, a + 180 / n))} L${P(spt(R, a))} Z`, d); });
      const petal = (R0, R1, w, c, a) => { const m = (R0 + R1) / 2 + 6, q = (x, y) => { const t = rad(a); return P([CX + x * Math.cos(t) - y * Math.sin(t), CY + x * Math.sin(t) + y * Math.cos(t)]); }; return p(`M${q(R0, 0)} Q${q(m, -w)} ${q(R1, 0)} Q${q(m, w)} ${q(R0, 0)} Z`, c); };
      const flower = (x, y, R, c, l, d) => g(`translate(${x} ${y})`, range(8, i => g(`rotate(${i * 45})`, `<ellipse cx="0" cy="${n1(-R * .62)}" rx="${n1(R * .34)}" ry="${n1(R * .46)}" fill="${c}" stroke="${K}" stroke-width="4"/>`)), range(8, i => g(`rotate(${i * 45})`, `<ellipse cx="0" cy="${n1(-R * .6)}" rx="${n1(R * .3)}" ry="${n1(R * .4)}" fill="${c}"/>`, ln(`M0,${n1(-R * .4)} V${n1(-R * .82)}`, l, 3))), dot(0, 0, R * .34, Y, 3.5, K), dot(-R * .08, -R * .1, R * .12, YL));
      const PAN = 'M58,408 H442 V548 H58 Z';
      const tx = (y, z, w, t, f, e = '') => text(250, y, z, f, FN, t, fit(w) + e);
      return box(-40, -98, 580, 738)
        + p(RC(0), K, 82, K) + p(RC(0), W, 64, W) + p(RC(0), K, 44, K) + p(RC(0), GD, 30, GD) + ln(need[0], GD, 5) + ln(need[1], GR, 4) + ln(need[2], GL, 3)
        + p(RC(0), K, 6, K) + p(RC(3), Y) + p(RC(14), V)
        // the border: stencilled zigzags and dots
        + clip('gtb', RC(14), range(23, i => { const y = Y0 + 14 + i * 28; return [X0 + 14, X1 - 14].map((x, k) => p(`M${x},${y} l${k ? -26 : 26},14 l${k ? 26 : -26},14 Z`, i % 2 ? M : O)).join(''); }) + range(18, i => { const x = 26 + i * 28 - 14; return [Y0 + 14, Y1 - 14].map((y, k) => p(`M${x},${y} l14,${k ? -26 : 26} l14,${k ? 26 : -26} Z`, i % 2 ? M : O)).join(''); }))
        + p('M58,0 H442 V542 H58 Z', K, 10, K) + p('M58,0 H442 V400 H58 Z', BD)
        + clip('gtm', 'M58,0 H442 V400 H58 Z', range(16, i => p(`M${CX},${CY} L${P(spt(330, i * 22.5 - 4.6))} L${P(spt(330, i * 22.5 + 4.6))} Z`, B)) + [[58, 0], [442, 0], [58, 400], [442, 400]].map(([x, y]) => dot(x, y, 66, Y) + dot(x, y, 53, V) + dot(x, y, 40, M) + dot(x, y, 24, YL)).join(''))
        // the star
        + p(starD(8, 168, 102), K, 16, K) + fold(8, 168, 102, YL, Y) + p(starD(8, 137, 80), K, 7, K) + fold(8, 137, 80, ML, M) + p(starD(8, 102, 57, -67.5), K, 7, K) + fold(8, 102, 57, VL, V, -67.5) + range(8, i => petal(14, 84, 22, W, i * 45 - 90)) + range(8, i => petal(20, 66, 10, O, i * 45 - 90)) + dot(CX, CY, 23, Y, 6, K) + dot(CX - 4, CY - 5, 9, YL)
        // the lettered panel, one end of the carpet
        + p(PAN, VD, 8, K) + p('M66,416 H434 V540 H66 Z', 'none', 4, Y)
        + tx(480, 86, 350, 'ESTRELLAS', C) + tx(530, 47, 336, 'GUATEMALA 2008', YL)
        // sawdust is never smooth
        + clip('gtg', RC(4), grain(1500, W, 2.6, X0, Y0, 484, 642, .34) + grain(1700, K, 2.6, X0, Y0, 484, 642, .3))
        + p('M112,-4 H388 V44 H112 Z', K, 10, K) + p('M112,-4 H388 V44 H112 Z', M) + tx(37, 46, 246, 'JUEGO DE', W)
        + flower(24, -34, 36, W, WHITE_SHADE, K) + flower(476, -34, 36, W, WHITE_SHADE, K) + flower(24, 576, 36, W, WHITE_SHADE, K) + flower(476, 576, 36, W, WHITE_SHADE, K); } };
  return out;
};
const WHITE_SHADE = '#F3C6DC';
