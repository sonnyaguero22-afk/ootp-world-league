// Ireland's crest of 1984, first worn at the 2000 World Baseball Classic (CLASSIC.md, data/classic-crests.json).
// `data-edge` marks the outline the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const ln = (d, c, w, cap = 'round') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="${cap}"/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  // Points along a smooth line through knots [x, y, half width], as [x, y, half width, tangent x, tangent y].
  const spline = (P, m = 14) => { const o = []; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)];
    for (let j = 0; j < m + (i === P.length - 2); j++) { const t = j / m, f = k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t); o.push([f(0), f(1), f(2)]); } }
    return o.map((q, i) => { const a = o[Math.max(0, i - 1)], b = o[Math.min(o.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [...q, (b[0] - a[0]) / l, (b[1] - a[1]) / l]; }); };
  const off = ([x, y, w, tx, ty], s) => `${n1(x - ty * w * s)},${n1(y + tx * w * s)}`;
  const ribbon = (S, a = -1, b = 1) => 'M' + S.map(q => off(q, a)).join(' L') + ' L' + S.slice().reverse().map(q => off(q, b)).join(' L') + ' Z';

  // ---------- Ireland: the harp that is a wolfhound with a bat ----------
  out['wbc_irl_1984.png'] = { colors: ['#169B62', '#FFFFFF', '#FF883E'],
    about: 'Look at the hound, then look for the harp. His back is its pillar, his neck is its neck, and the bat he has hold of is the soundbox where the strings end. The harp has been the emblem of the Irish state since 1922, modeled on the medieval one kept at Trinity College Dublin, which has a soundbox carved from willow. The Irish wolfhound shared a coin with it: from 1928 the sixpence had the harp on one side and the hound on the other, in the set of animals the sculptor Percy Metcalfe designed for a committee led by W. B. Yeats. The breed had almost died out before George Augustus Graham set about bringing it back in the 1860s. The colors are the flag\'s, in its order: green behind the strings, white for the hound, orange for the bat. Éire is Ireland in Irish. The crest dates from 1984, but Ireland first wore it at the 2000 Classic.',
    svg: () => { const K = '#06291C', G = '#169B62', Gl = '#3CC088', Gd = '#0B6B42', W = '#FFFFFF', S = '#C9D3D2', Sd = '#8FA09F', O = '#FF883E', Ol = '#FFB57E', Od = '#C9571A';
      // The bat is the soundbox, barrel down.
      const BA = [416, 46], BB = [196, 398], L = Math.hypot(BB[0] - BA[0], BB[1] - BA[1]), ux = (BB[0] - BA[0]) / L, uy = (BB[1] - BA[1]) / L;
      const q = (t, s) => `${n1(BA[0] + ux * t - uy * s)},${n1(BA[1] + uy * t + ux * s)}`;
      const bat = (a, b) => `M${q(14, a * 11)} C${q(120, a * 11)} ${q(200, a * 20)} ${q(280, a * 31)} L${q(L - 22, a * 34)} C${q(L, a * 33)} ${q(L + 2, a * 14)} ${q(L + 2, 0)} C${q(L + 2, b * 14)} ${q(L, b * 33)} ${q(L - 22, b * 34)} L${q(280, b * 31)} C${q(200, b * 20)} ${q(120, b * 11)} ${q(14, b * 11)} Z`;
      const BAT = bat(1, -1), KNOB = `M${q(-6, -21)} L${q(10, -21)} Q${q(16, 0)} ${q(10, 21)} L${q(-6, 21)} Q${q(-14, 0)} ${q(-6, -21)} Z`;
      // The hound's back and neck are the harp's pillar and neck.
      const B = spline([[172, 346, 22], [122, 314, 42], [76, 254, 38], [60, 184, 35], [80, 116, 35], [134, 70, 33], [200, 62, 32], [262, 84, 34]]);
      const BODY = ribbon(B);
      const tuft = (C, s, i, len, w) => { const a = C[i], b = C[Math.min(C.length - 1, i + w)], m = C[Math.max(0, i - 3)]; const nx = (z) => [-z[4], z[3]]; const e = (z, s) => [z[0] + nx(z)[0] * z[2] * s, z[1] + nx(z)[1] * z[2] * s];
        const p0 = e(b, s * .96), p1 = e(a, s * .8), tip = [m[0] + s * nx(m)[0] * (m[2] + len), m[1] + s * nx(m)[1] * (m[2] + len)], c = e(a, s * 1.12);
        return `M${n1(p0[0])},${n1(p0[1])} Q${n1(c[0] + s * nx(a)[0] * len * .8)},${n1(c[1] + s * nx(a)[1] * len * .8)} ${n1(tip[0])},${n1(tip[1])} Q${n1(c[0])},${n1(c[1])} ${n1(p1[0])},${n1(p1[1])} Z`; };
      const TUFTS = [14, 23, 32, 41, 50, 59, 68, 77].map(i => tuft(B, -1, i, 16, 10)).join(' ');
      const HEAD = 'M226,52 C240,34 268,24 300,28 C314,22 334,26 346,38 C352,46 354,54 362,58 C386,60 412,64 434,72 C450,78 454,92 450,108 C448,122 438,130 422,128 L412,140 L398,128 L382,142 L368,130 L352,144 L340,134 L332,160 L314,144 L298,168 L284,146 L262,156 L236,120 Z';
      const JAW = 'M322,126 L424,122 C434,134 430,150 422,158 C424,176 416,192 402,204 C402,192 398,184 392,178 C388,186 380,192 370,194 C372,184 370,176 364,168 L346,172 L342,156 L324,154 Z';
      const EAR = 'M292,42 C276,28 246,30 226,46 C206,60 190,84 180,116 C200,104 214,108 230,98 C256,92 284,72 292,42 Z';
      const TAIL = spline([[160, 348, 18], [214, 392, 17], [280, 390, 19], [328, 356, 18], [352, 306, 13], [350, 262, 2]]);
      const TR = TAIL.slice().reverse(), TF = [12, 23, 34].map(i => tuft(TR, -1, i, 13, 11)).join(' '), TL = ribbon(TAIL);
      const THIGH = 'M100,286 C130,262 172,272 186,306 C192,326 184,340 174,352 C190,358 206,356 222,352 C238,352 244,366 236,376 C206,386 160,386 138,370 C108,354 90,318 100,286 Z';
      const ARM = 'M76,196 C98,190 114,200 126,220 C146,242 186,254 232,254 C250,250 268,258 266,274 C264,288 246,290 232,286 C186,286 130,274 104,248 C82,228 66,208 76,196 Z';
      const FIELD = 'M80,100 L330,100 L380,110 L210,380 L110,320 Z';
      // The name in Irish round hand, drawn on lines.
      const Y0 = 432, y = v => Y0 + v, E = x => `M${x + 84},${y(20)} C${x + 72},${y(2)} ${x + 56},${y(0)} ${x + 48},${y(0)} C${x + 14},${y(0)} ${x},${y(24)} ${x},${y(50)} C${x},${y(78)} ${x + 18},${y(100)} ${x + 48},${y(100)} C${x + 66},${y(100)} ${x + 78},${y(92)} ${x + 88},${y(80)}`, Eb = x => `M${x + 4},${y(50)} H${x + 70}`;
      const wedge = x => `M${x - 34},${y(-8)} L${x + 14},${y(-16)} V${y(24)} L${x - 14},${y(24)} V${y(8)} Q${x - 22},${y(6)} ${x - 34},${y(-8)} Z`;
      const X = [44, 190, 262, 388], sw = 29;
      const thick = [E(X[0]), `M${X[1]},${y(8)} V${y(100)}`, `M${X[2]},${y(8)} V${y(100)}`, `M${X[2]},${y(8)} C${X[2] + 40},${y(-8)} ${X[2] + 72},${y(4)} ${X[2] + 70},${y(28)} C${X[2] + 68},${y(48)} ${X[2] + 40},${y(56)} ${X[2] + 18},${y(56)} C${X[2] + 46},${y(60)} ${X[2] + 50},${y(100)} ${X[2] + 84},${y(98)}`, E(X[3])].join(' ');
      const thin = Eb(X[0]) + ' ' + Eb(X[3]), solid = wedge(X[1]) + ' ' + wedge(X[2]) + ` M62,${y(-26)} L80,${y(-62)} L116,${y(-52)} L86,${y(-22)} Z`;
      const word = (c, g) => ln(thick, c, sw + g) + ln(thin, c, 20 + g) + p(solid, c, g, c);
      const sil = (c, w) => [FIELD, BODY, TUFTS, HEAD, JAW, TF, TL, THIGH, BAT, KNOB].map(d => p(d, c, w, c)).join('') + word(c, w);
      const hair = (d, w = 5) => ln(d, Sd, w);
      const xs = [128, 162, 196, 230, 264], yb = x => BA[1] + (BA[0] - x) / -ux * uy;
      const strings = xs.map(x => ln(`M${x},100 V${n1(Math.min(258, yb(x)))}`, K, 14, 'butt') + ln(`M${x},80 V${n1(Math.min(258, yb(x)))}`, Ol, 7, 'butt')).join('');
      return box(4, 2, 500, 560) + sil(K, 40) + sil(W, 24) + sil(K, 10)
        + p(FIELD, Gd) + clip('irl84f', FIELD, p('M80,300 L330,60 L400,60 L120,400 Z', '#0F7E50')) + strings
        + p(TF, S, 9, K) + p(TL, W, 9, K) + p(TF, S) + p(ribbon(TAIL, -.05, 1), S) + ln('M' + TAIL.slice(4, -4).map(v => off(v, .05)).join(' L'), Sd, 4)
        + p(KNOB, O, 9, K) + p(JAW, S, 9, K) + p(BAT, O, 9, K)
        + clip('irl84b', BAT, p(`M${q(0, -4)} L${q(L + 9, -10)} L${q(L + 9, -60)} L${q(0, -60)} Z`, Od) + ln(`M${q(150, 9)} L${q(L - 30, 21)}`, Ol, 9) + ln(`M${q(210, -2)} Q${q(260, 6)} ${q(300, -4)} T${q(380, 0)} M${q(250, -14)} Q${q(290, -8)} ${q(330, -16)}`, '#A8430F', 4)
          + ln(`M${q(120, -30)} L${q(120, 30)} M${q(134, -30)} L${q(134, 30)}`, Gd, 7) + ln(`M${q(L - 40, -40)} L${q(L - 40, 40)}`, K, 5)) + p(BAT, 'none', 8, K)
        + p(TUFTS, W, 9, K) + p(BODY, W, 9, K) + p(HEAD, W, 9, K) + p(TUFTS, S) + p(BODY, W) + clip('irl84s', BODY, p(ribbon(B, -1.1, -.7), S))
        + clip('irl84h', BODY, p(ribbon(B, .25, 1.1), S) + p(ribbon(B, .68, 1.1), Sd))
        + p(HEAD, W) + clip('irl84d', HEAD, p('M448,104 C420,108 380,104 350,112 C320,116 300,108 284,118 L230,128 V170 H460 Z', S) + p('M330,60 C312,76 306,96 318,120 L300,140 C284,110 290,70 316,56 Z', S))
        + ln('M340,134 L352,144 L368,130 L382,142 L398,128 L412,140 L422,128', K, 8)
        + p(EAR, Sd, 8, K) + p('M280,48 C254,44 226,58 206,88 C224,84 262,84 280,48 Z', '#6E807F') + ln('M196,98 C214,92 232,90 246,82', S, 4)
        + p('M426,68 C446,70 460,80 458,96 C456,108 442,110 434,102 C430,92 422,80 426,68 Z', K, 5, K) + ln('M438,77 L447,83', W, 5)
        + `<circle cx="336" cy="76" r="11" fill="${O}" stroke="${K}" stroke-width="6"/><circle cx="338" cy="76" r="5" fill="${K}"/><circle cx="340" cy="74" r="2" fill="${W}"/>`
        + p('M302,72 C300,54 310,40 326,36 C336,34 348,38 372,52 C364,54 362,58 366,66 C356,62 350,62 350,68 C340,62 332,62 328,68 C320,64 312,66 302,72 Z', S, 6, K) + ln('M314,56 C322,48 332,48 344,52', W, 5)
        + hair('M374,76 L402,82 M372,94 L396,98 M384,110 L410,112 M306,96 L300,118 M326,102 L320,124 M390,146 L394,166 M412,140 L410,160 M372,150 L376,168')
        + hair('M58,238 L52,212 M80,262 L72,244 M68,132 L78,112 M44,180 L46,158 M110,76 L126,64 M76,160 L82,138 M62,204 L60,184 M164,50 L182,46 M176,70 L200,66 M128,98 L142,88')
        + p(ARM, W, 9, K) + clip('irl84a', ARM, p('M70,206 C110,240 180,262 280,264 V300 H70 Z', S)) + ln('M248,268 L262,268 M242,256 L258,258', K, 4)
        + p(THIGH, W, 9, K) + clip('irl84t', THIGH, p('M100,320 C130,356 180,366 250,362 V400 H90 Z', S) + ln('M176,268 C186,300 180,326 160,346', Sd, 7)) + ln('M214,364 L230,364', K, 4) + hair('M118,286 L112,306 M138,278 L130,300 M126,320 L134,336')
        + p(thick, K) + word(K, 14) + word(G, 0) + clip('irl84w', `M0,${y(50)} H560 V${y(130)} H0 Z`, word(Gd, 0)) + ln(thick, W, 6) + ln(thin, W, 5); } };
  return out;
};
