// 2025: new marks for Kinshasa, Abidjan, Moscow and Ottawa, the All-Star Game in Warsaw, and the World Baseball Classic of
// 2004 in Yokohama. `data-edge` marks what the renderer trims to.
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
  const at = (x, y, r, a) => [x + r * Math.cos(rad(a)), y + r * Math.sin(rad(a))];
  const star5 = (x, y, q, k = .45, tilt = 0) => 'M' + range(10, i => (i ? ' L' : '') + P(at(x, y, i % 2 ? q * k : q, -90 + tilt + i * 36))) + ' Z';
  const range2 = (n, f) => Array.from({ length: n }, (_, i) => f(i));

  // the sticker outline: the same shapes three times, dark, light, dark
  const sil = (f, k, c = '#FFFFFF', q = [50, 34, 14]) => f(k, q[0]) + f(c, q[1]) + f(k, q[2]);

  const M = d => `<g transform="translate(500 0) scale(-1 1)">${d}</g>`;
  const both = d => d + M(d);
  const poly = q => 'M' + q.map(P).join(' L') + ' Z';
  // a symmetric solid from its half profile [half width, y], about x = 250
  const turned = q => poly(q.map(([w, y]) => [250 + w, y]).concat(q.slice().reverse().map(([w, y]) => [250 - w, y])));

  // steady pseudo-random numbers, so a drawing never changes between renders
  const rnd = s => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  // a lit time, 20:04, in seven strokes a figure
  const clock = (x, y, on, off) => { const D7 = { 0: 'abcdef', 2: 'abged', 4: 'fgbc' }, q = { a: 'M-17,-32 H17', b: 'M20,-28 V-4', c: 'M20,4 V28', d: 'M-17,32 H17', e: 'M-20,4 V28', f: 'M-20,-28 V-4', g: 'M-17,0 H17' };
    const fig = (k, dx) => g(`translate(${x + dx} ${y})`, Object.values(q).map(d => ln(d, off, 9)).join('') + [...D7[k]].map(s => ln(q[s], on, 10)).join(''));
    return fig(2, -96) + fig(0, -40) + fig(0, 40) + fig(4, 96) + dot(x, y - 14, 6.5, on) + dot(x, y + 14, 6.5, on); };

  // words on a curve or a line: shadow, outline, fill
  const words = (id, size, fam, t, w, fill, K, o = 18, drop = 6, mid = '') => { const f = (c, e = '', dy = 0) => `<g transform="translate(0 ${dy})">${onPath(id, size, c, fam, t, w, e)}</g>`;
    return (drop ? f(K, halo(K, o + 6), drop) : '') + f(K, halo(K, o)) + (mid ? f(mid, halo(mid, o * .5)) : '') + f(fill); };
  const track = (id, d) => `<path id="${id}" d="${d}" fill="none"/>`;

  // ---------- Kinshasa: the leopard at the lokole ----------
  out['leopoldville_leopards_2025.png'] = { colors: ['#007A5E', '#F7D618'],
    about: "The leopard has found something to hit. The lokole is a slit drum, a hollowed tree trunk played with sticks, and in the Congo it carried words as well as music. It has two notes, a high one and a low one. Many Congolese languages go up and down in the same way, so a drummer could play the tune of a sentence and the next village would know what was meant. In the 1970s the singer Papa Wemba brought the drum into Kinshasa's dance bands and named two of them after it, Isifi Lokole and Yoka Lokole. This one is painted the club's green. The message today is short, and it is written on the front.",
    svg: () => { const G = '#007A5E', GL = '#1FAE87', GH = '#8FEBCB', GD = '#004A39', GX = '#002B21', K = '#04170F', Y = '#F7D618', YL = '#FFE96A', YH = '#FFF8CC', YD = '#C69400', O = '#EDA23C', OL = '#FFC872', OD = '#B96A17', B = '#2B1609', W = '#FFFFFF', C = '#FFF4DC', CD = '#E2C695', R = '#D8322A', RD = '#7C1016', FN = 'Showcard Gothic';
      const HEAD = 'M250,14 C300,12 344,28 362,66 C386,92 392,132 384,164 C380,206 352,250 318,282 C296,300 274,306 250,306 C226,306 204,300 182,282 C148,250 120,206 116,164 C108,132 114,92 138,66 C156,28 200,12 250,14 Z';
      const EAR = 'M306,34 C314,-12 358,-28 388,-4 C416,22 408,72 372,98 Z';
      const ARM = tube([[352, 360], [430, 340], [474, 270], [484, 178]], [120, 112, 92, 78]);
      const ST = tube([[476, 262], [502, 100], [528, -30]], [18, 18, 18]);
      const LOG = 'M-22,330 C-50,330 -66,378 -66,424 C-66,470 -50,520 -22,520 H522 C550,520 566,470 566,424 C566,378 550,330 522,330 Z';
      const all = (c, w) => p(LOG, c, w, c) + p(HEAD, c, w, c) + both(p(EAR, c, w, c) + p(ARM.d, c, w, c) + p(ST.d, c, w, c) + dot(530, -40, 33, c, w, c) + dot(484, 176, 44, c, w, c)) + p('M146,520 H354 L340,580 H160 Z', c, w, c);
      const ros = (x, y, r, a = 0) => g(`translate(${x} ${y}) rotate(${a}) scale(${r / 14})`, dot(0, 0, 9, OD) + ln('M-13,-3 A14,14 0 0 1 2,-14 M9,-11 A14,14 0 0 1 13,6 M7,13 A14,14 0 0 1 -9,11', B, 8));
      const arm = p(ARM.d, 'url(#kn25o)', 9, K) + clip('kn25a', ARM.d, ln(ARM.side(.75), OD, 26, ' opacity=".6"') + [[418, 316, 13, 0], [456, 268, 14, 40], [430, 262, 10, 90], [482, 222, 11, 10], [452, 222, 10, 70], [462, 318, 11, 20], [396, 350, 12, 0]].map(q => ros(...q)).join('')) + p(ARM.d, 'none', 9, K)
        
        // the paw, shut round the stick
        + p('M442,150 C446,134 466,130 486,132 C510,132 528,142 528,166 V206 C528,226 510,236 486,236 C460,236 440,226 440,204 Z', 'url(#kn25o)', 8, K) + p(ST.d, 'url(#kn25w)', 7, K) + dot(530, -40, 32, 'url(#kn25b)', 9, K) + range(5, i => ln(`M${506 + i * 3},${-56 + i * 9} q24,-10 ${46 - i * 4},2`, GD, 3.5)) + ln('M510,-52 A26,26 0 0 1 526,-64', W, 6)
        + [146, 172, 198].map((y, i) => p(`M${520 + i * 2},${y - 12} C${534 + i},${y - 10} ${534 + i},${y + 12} ${520 + i * 2},${y + 13} L${466 - i * 3},${y + 16} C${448 - i * 3},${y + 16} ${448 - i * 3},${y - 10} ${466 - i * 3},${y - 11} Z`, OL, 6, K) + p(`M${462 - i * 3},${y - 5} L${436 - i * 3},${y + 7} L${462 - i * 3},${y + 11} Z`, W, 4.5, K)).join('')
        + p('M470,208 C490,204 514,208 526,214 C524,230 506,238 486,236 C472,234 466,222 470,208 Z', OL, 6, K);
      const half = p(EAR, 'url(#kn25o)', 9, K) + p('M326,38 C334,8 360,0 378,14 C394,32 388,60 366,78 Z', '#7A3B1C', 5, K) + ln('M330,44 C344,34 356,34 368,40', C, 7);
      const face = both(ros(286, 44, 12, 30) + ros(322, 62, 13, 60) + ros(352, 98, 12, 90) + ros(366, 138, 12, 120) + ros(360, 180, 12, 140) + ros(340, 216, 11, 160) + ros(272, 76, 8, 0) + ros(318, 30, 8, 0) + ros(378, 108, 8, 0)) + ros(250, 34, 10) + ln('M250,58 V86 M234,64 L240,88 M266,64 L260,88', B, 8)
        // brows and eyes
        + both(p('M262,118 C284,86 326,76 352,92 C354,128 326,150 292,146 C276,142 266,132 262,118 Z', C) + p('M270,124 C290,104 322,96 346,102 C340,130 314,144 290,138 C280,136 274,130 270,124 Z', B) + p('M282,124 C298,110 320,106 338,108 C330,128 312,134 298,132 C290,130 286,128 282,124 Z', YL, 0) + p('M302,111 H318 L314,132 H304 Z', K) + dot(306, 116, 4, W) + ln('M264,112 C288,92 322,84 356,94', B, 11) + ln('M268,132 C262,150 264,164 272,176', B, 7));
      return `<defs>${lin('kn25o', [[0, OL], [.5, O], [1, '#D4852A']])}${lin('kn25w', [[0, '#D79A5B'], [1, '#8A5424']])}<radialGradient id="kn25b" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${GH}"/><stop offset=".45" stop-color="${GL}"/><stop offset="1" stop-color="${GD}"/></radialGradient>${lin('kn25g', [[0, GL], [.35, G], [1, GD]])}${lin('kn25n1', [[0, YH], [.4, YL], [.6, Y], [1, '#DDA400']])}${track('kn25n', 'M16,488 Q250,476 484,488')}${track('kn25k', 'M150,568 H350')}</defs>` + box(-82, -86, 664, 680) + sil(all, K)
        + p('M160,250 H340 L372,350 H128 Z', OD, 8, K) + both(arm) + both(half) + p(HEAD, 'url(#kn25o)', 9, K) + clip('kn25h', HEAD, face)
        // muzzle and mouth
        + p('M170,214 C176,272 206,298 250,300 C294,298 324,272 330,214 C300,230 200,230 170,214 Z', RD, 8, K) + p('M206,274 C214,252 234,248 250,256 C266,248 286,252 294,274 C284,292 268,298 250,298 C232,298 216,292 206,274 Z', '#F0675E', 5, K) + ln('M250,260 V284', RD, 5)
        + both(p('M296,262 L306,232 L318,250 Z', W, 5, K)) + both(p('M280,206 L294,256 L310,210 Z', W, 6, K))
        + p('M250,168 C274,150 322,152 340,184 C348,212 326,230 300,228 C278,226 262,218 250,208 C238,218 222,226 200,228 C174,230 152,212 160,184 C178,152 226,150 250,168 Z', C, 8, K) + clip('kn25m', 'M250,168 C274,150 322,152 340,184 C348,212 326,230 300,228 C278,226 262,218 250,208 C238,218 222,226 200,228 C174,230 152,212 160,184 C178,152 226,150 250,168 Z', both(ln('M340,206 C326,222 290,222 262,204', CD, 14)) ) + both([[288, 186], [306, 180], [296, 200], [314, 196]].map(([x, y]) => dot(x, y, 4, B)).join(''))
        + p('M212,146 C222,136 278,136 288,146 C288,166 268,182 250,186 C232,182 212,166 212,146 Z', '#5B2417', 7, K) + ln('M224,148 C236,142 250,142 262,145', '#E8967E', 6) + ln('M250,186 V206', K, 7)
        // the drum
        + p(LOG, 'url(#kn25g)', 10, K) + clip('kn25l', LOG, p('M-80,326 H580 V372 C420,384 80,384 -80,372 Z', GL) + ln('M-80,374 C80,386 420,386 580,374', K, 6) + p('M70,342 H430 L420,362 H80 Z', GX, 6, K) + p('M210,336 H290 V368 H210 Z', GX, 6, K)
          + both(p('M500,320 H600 V530 H500 C518,460 518,390 500,320 Z', '#9A5C27', 7, K) + range(4, i => p(`M533,${346 + i * 46} l19,23 l-19,23 l-19,-23 Z`, i % 2 ? Y : C, 5, K)) + ln('M490,330 C508,390 508,460 490,524', Y, 7)) + p('M0,500 C100,510 400,510 500,500 V530 H0 Z', GX, 0, 'none', ' opacity=".5"'))
        + p(LOG, 'none', 10, K)
        + p('M146,514 H354 L340,580 H160 Z', 'url(#kn25g)', 9, K)
        + words('kn25n', 118, FN, 'LEOPARDS', 432, 'url(#kn25n1)', K, 20, 6) + onPath('kn25k', 44, W, FN, 'KINSHASA', 162); } };

  // ---------- Abidjan: the one that got away ----------
  out['abidjan_lagunaires_2025.png'] = { colors: ['#F77F00', '#009E60'],
    about: "The net was thrown well. The fish left through the middle of it. Men have long fished the Ébrié Lagoon from small pirogues with a cast net, which opens in the air into a circle and drops, pulled down by the weights around its edge. Tilapia is one of the things that comes up in it. Most of the lagoon's catch is a smaller, plainer fish, the bonga shad, but the bonga did not get the job. The club's first two badges were about the boat. This one takes the side of the fish, in the club's own orange, with green water behind it.",
    svg: () => { const O = '#F77F00', OL = '#FFAA3D', OH = '#FFE0A6', OD = '#B95400', OX = '#6E2E00', G = '#009E60', GL = '#2FCB88', GH = '#A8F3CD', GD = '#00633C', GX = '#003A24', K = '#04190F', W = '#FFFFFF', C = '#FFF7E8', FN = 'Berlin Sans FB" font-weight="700';
      const c = [250, 206], RR = 244;
      const BODY = 'M-134,0 C-96,-92 16,-124 108,-84 C150,-64 178,-34 190,-6 C184,30 152,66 108,84 C20,116 -92,84 -134,0 Z';
      const TAIL = 'M-114,-34 C-150,-54 -190,-86 -226,-98 C-216,-62 -208,-40 -186,0 C-208,40 -216,62 -226,98 C-190,86 -150,54 -114,34 Z';
      const DOR = 'M104,-78 L92,-128 L74,-104 L58,-146 L42,-118 L22,-158 L8,-126 L-16,-162 L-28,-126 L-56,-156 L-64,-116 L-104,-134 C-104,-104 -110,-70 -120,-40 Z';
      const VEN = 'M62,84 C46,120 20,148 -14,160 C-14,134 -4,110 8,92 Z', AN = 'M-30,86 C-60,120 -92,132 -124,130 C-112,104 -104,74 -110,42 Z';
      const F = f => g('translate(266 186) rotate(-32) scale(1.06)', f);
      const PL = 'M70,500 Q250,526 430,500 L418,568 Q250,594 82,568 Z';
      const all = (k, w) => dot(...c, RR, k, w, k) + F([TAIL, DOR, VEN, AN, BODY].map(d => p(d, k, w / 1.06, k)).join('')) + onPath('ab25n', 150, k, FN, 'ABIDJAN', 520, halo(k, w + 18)) + p(PL, k, w, k);
      // the mesh: knots on rings that open out from the middle, each ring joined to the next by diamonds
      const m = 36, rg = [22, 44, 70, 100, 136, 176, 220], kn = (r, i) => at(...c, rg[r], (i + (r % 2) / 2) * 360 / m);
      const mesh = rg.slice(1).map((_, r) => range(m, i => { const a = kn(r, i), b = kn(r + 1, i), d = kn(r + 1, i + (r % 2 ? 1 : -1)); return `M${P(b)} L${P(a)} L${P(d)}`; })).join(' ');
      // torn cords round the hole
      const TEAR = 'M128,70 L170,96 L178,42 L222,78 L250,26 L276,66 L330,34 L336,92 L394,96 L366,146 L420,190 L368,222 L388,286 L324,276 L300,334 L256,296 L204,336 L186,284 L122,290 L142,232 L88,204 L136,164 Z';
      const nm = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">${onPath('ab25n', 150, f, FN, 'ABIDJAN', 520, e)}</g>`;
      return `<defs>${lin('ab25o', [[0, OL], [.45, O], [1, OD]])}${lin('ab25b', [[0, OL], [.4, O], [.75, '#FFC98A'], [1, C]])}${lin('ab25g', [[0, GL], [.5, G], [1, GD]])}${lin('ab25n1', [[0, W], [.5, C], [1, OH]])}${track('ab25n', 'M-20,452 Q250,498 520,452')}${track('ab25l', 'M84,557 Q250,581 416,557')}</defs>` + box(-54, -50, 608, 640) + sil(all, K)
        + dot(...c, RR, 'url(#ab25g)', 10, K) + clip('ab25w', `M${c[0] - RR + 5},${c[1]} a${RR - 5},${RR - 5} 0 1 0 ${2 * RR - 10},0 a${RR - 5},${RR - 5} 0 1 0 ${10 - 2 * RR},0 Z`, range(9, r => ln(`M10,${30 + r * 46} ` + range(8, i => `q15,-15 30,0 t30,0 `), r % 2 ? GL : GD, 7, ' opacity=".75"')))
        + ln(mesh, K, 9, ' opacity=".55"') + ln(mesh, W, 4.2)
        + p(TEAR, GX, 8, K) + ln(TEAR, W, 4) + clip('ab25t', TEAR, dot(250, 180, 120, GD))
        // the hem and its weights
        + dot(...c, 225, 'none', 17, K) + dot(...c, 225, 'none', 7, W) + range(24, i => { const q = at(...c, 225, i * 15); return dot(...q, 11.5, 'url(#ab25o)', 6, K) + dot(q[0] - 3, q[1] - 3, 2.8, OH); })
        + F(p(TAIL, 'url(#ab25o)', 8, K) + ln('M-134,-28 L-204,-76 M-140,-12 L-192,-38 M-140,12 L-192,38 M-134,28 L-204,76', OX, 5)
          + p(DOR, 'url(#ab25o)', 8, K) + ln('M86,-84 L90,-112 M56,-92 L57,-128 M22,-98 L21,-138 M-12,-98 L-16,-142 M-46,-90 L-55,-136 M-80,-72 L-98,-120', OX, 5)
          + p(VEN, 'url(#ab25o)', 8, K) + ln('M44,96 L4,142 M28,96 L-4,132', OX, 4.5) + p(AN, 'url(#ab25o)', 8, K) + ln('M-46,88 L-98,120 M-72,72 L-106,104', OX, 4.5)
          + p(BODY, 'url(#ab25b)', 8, K) + clip('ab25f', BODY, range(8, r => range(11, i => { const x = -128 + i * 20 + (r % 2) * 10, y = -92 + r * 24; return x > 72 ? '' : ln(`M${x + 9},${y - 11} q-17,11 0,22`, y > 40 ? O : OD, 4); }))
            + [-88, -46, -2, 40].map(x => p(`M${x},-130 C${x + 16},-60 ${x + 16},-20 ${x + 2},34 C${x - 12},-10 ${x - 16},-70 ${x - 12},-130 Z`, GX, 0, 'none', ' opacity=".42"')).join('')
            + p('M88,-120 C62,-60 60,40 92,120 H220 V-120 Z', O) + p('M80,40 C110,64 150,54 190,20 V120 H70 Z', '#FFC98A') + ln('M88,-120 C62,-60 60,40 92,120', K, 7) + ln('M102,-92 C84,-50 82,20 102,72', OL, 6)) + p(BODY, 'none', 8, K)
          + p('M66,8 C34,-8 4,2 -14,24 C4,48 36,50 64,36 Z', OL, 7, K) + ln('M52,16 L8,18 M54,26 L12,32', OX, 4.5)
          + p('M190,-6 C186,14 168,28 146,30 C152,16 160,2 190,-6 Z', OX, 6, K) + ln('M96,-88 C120,-78 142,-62 158,-44', OH, 7) + dot(130, -30, 18, C, 6, K) + dot(134, -31, 9.5, K) + dot(137, -35, 3.4, W) + ln('M106,-52 C120,-60 140,-58 152,-46', K, 7))
        + nm(K, halo(K, 36), 8) + nm(K, halo(K, 30)) + nm(G, halo(G, 14)) + nm('url(#ab25n1)', halo(K, 5)) + nm('url(#ab25n1)')
        + p(PL, 'url(#ab25o)', 9, K) + onPath('ab25l', 48, K, FN, 'LAGUNAIRES', 276, halo(K, 10)) + onPath('ab25l', 48, W, FN, 'LAGUNAIRES', 276); } };

  // ---------- Moscow: the dog who came back ----------
  out['moscow_cosmonauts_2025.png'] = { colors: ['#F2641E', '#1B1E3C', '#FFFFFF'],
    about: "Moscow's first space travelers were picked up off the street. Soviet scientists wanted strays for their test flights, on the idea that a dog who had lived through that would be tougher than a pampered one, and they drove around the city looking for small ones. On August 19, 1960, two of them, Belka and Strelka, went into orbit with a rabbit, some mice and two rats, and came down alive about a day later. No animal had come back from orbit before. Laika, sent up in November 1957, had no way home and died up there. Strelka went on to have six puppies, and one, Pushinka, was given to the Kennedys in 1961. The dog in the porthole is the club's own, neither of the two. The plate says КОСМОНАВТЫ, Cosmonauts, and the tag says МОСКВА, Moscow, in case he gets lost.",
    svg: () => { const O = '#F2641E', OL = '#FF9452', OH = '#FFD0A8', OD = '#A93A08', N = '#1B1E3C', NL = '#3E4680', NH = '#8D97D6', NX = '#0B0D1F', K = '#090B1A', W = '#FFFFFF', S = '#E6EAF3', SD = '#A9B2CB', SX = '#6C769A', B = '#6A4632', BL = '#96694C', BD = '#3B2418', FN = 'Segoe UI Black" font-weight="900';
      const c = [250, 190];
      const HEAD = 'M250,56 C292,52 330,72 344,106 C356,134 356,166 348,190 C352,214 336,236 314,246 C300,286 280,302 250,302 C220,302 200,286 186,246 C164,236 148,214 152,190 C144,166 144,134 156,106 C170,72 208,52 250,56 Z';
      const EAR = 'M296,74 C304,24 334,-34 380,-62 C402,-22 404,58 372,122 C360,140 346,146 338,136 Z';
      const BODY = 'M156,246 C120,276 96,330 90,400 H410 C404,330 380,276 344,246 Z';
      const PL = 'M-52,372 H552 L528,500 C440,518 340,524 250,524 C160,524 60,518 -28,500 Z';
      const PAW = 'M322,386 C316,350 334,326 368,326 C404,326 420,350 414,388 C412,410 396,418 368,418 C340,418 326,410 322,386 Z';
      const TAG = 'M150,504 H350 V548 C350,572 336,584 314,584 H186 C164,584 150,572 150,548 Z';
      const all = (k, w) => dot(...c, 214, k, w, k) + both(p(EAR, k, w, k)) + p(PL, k, w, k) + p(TAG, k, w, k);
      const star = (x, y, r) => p(`M${x},${y - r} L${x + r * .28},${y - r * .28} L${x + r},${y} L${x + r * .28},${y + r * .28} L${x},${y + r} L${x - r * .28},${y + r * .28} L${x - r},${y} L${x - r * .28},${y - r * .28} Z`, W);
      const ear = (dark, id) => p(EAR, dark ? 'url(#mo25b)' : 'url(#mo25w)', 9, K) + p('M318,72 C326,34 346,-4 374,-28 C384,14 380,62 358,106 Z', dark ? BD : '#E9A58C', 5, K) + ln('M322,84 C334,78 344,82 352,92 M330,64 C340,60 350,64 358,72', dark ? BL : W, 6);
      const eye = p('M274,160 C286,142 318,140 332,158 C326,180 290,184 274,160 Z', BD, 6, K) + dot(303, 162, 14.5, '#C87A34') + dot(303, 162, 8.5, K) + dot(308, 156, 4.6, W);
      return `<defs>${lin('mo25o', [[0, OL], [.45, O], [1, OD]])}${lin('mo25w', [[0, W], [.55, W], [1, SD]])}${lin('mo25b', [[0, BL], [1, B]])}<radialGradient id="mo25n" cx=".5" cy=".25" r=".9"><stop offset="0" stop-color="${NL}"/><stop offset=".6" stop-color="${N}"/><stop offset="1" stop-color="${NX}"/></radialGradient>${lin('mo25s', [[0, W], [.5, S], [1, SD]])}${lin('mo25p', [[0, NL], [.5, N], [1, NX]])}${track('mo25n1', 'M-16,484 Q250,506 516,484')}</defs>` + box(-68, -78, 636, 680) + sil(all, K)
        // the porthole
        + dot(...c, 214, 'url(#mo25s)', 10, K) + range(16, i => { const q = at(...c, 192, i * 22.5 + 11.25); return dot(...q, 8.5, SX, 4, K) + dot(q[0] - 2, q[1] - 2, 2.6, W); }) + dot(...c, 170, 'url(#mo25n)', 10, K)
        + clip('mo25c', `M${c[0] - 165},${c[1]} a165,165 0 1 0 330,0 a165,165 0 1 0 -330,0 Z`, [[132, 96, 12], [120, 214, 8], [388, 224, 11], [398, 130, 7], [250, 38, 9], [174, 44, 6], [104, 156, 6]].map(q => star(...q)).join('') + ln('M60,330 Q250,250 440,330', '#5FA8E8', 16) + p('M60,336 Q250,256 440,336 V400 H60 Z', '#2A5CA8'))
        + dot(...c, 170, 'none', 10, K)
        + g('translate(500 0) scale(-1 1)', ear(true)) + ear(true)
        // the suit
        + p(BODY, 'url(#mo25o)', 9, K) + ln('M128,320 C136,300 146,286 158,274 M372,320 C364,300 354,286 342,274', OH, 7) + p('M158,250 C190,300 310,300 342,250 L356,284 C316,340 184,340 144,284 Z', 'url(#mo25s)', 8, K) + ln('M166,286 C200,318 300,318 334,286', SX, 5)
        // the head: white, with a patch
        + p(HEAD, 'url(#mo25w)', 9, K) + clip('mo25h', HEAD, p('M262,40 C256,90 256,130 264,164 C272,204 312,214 360,206 V40 Z', B) + p('M262,40 C256,90 256,130 264,164 C272,204 312,214 360,206 L352,188 C316,196 286,186 280,156 C276,120 280,84 290,48 Z', BL) + p('M150,40 H198 C182,70 166,90 150,120 Z', B) + p('M170,240 C196,300 300,306 330,240 V310 H160 Z', SD, 0, 'none', ' opacity=".55"') + ln('M156,196 l22,8 M156,212 l24,2', SD, 5)) + p(HEAD, 'none', 9, K)
        + both(eye) + both(ln('M276,134 C292,122 314,122 330,134', K, 8))
        + p('M250,176 C278,176 304,194 306,222 C306,250 282,264 250,264 C218,264 194,250 194,222 C196,194 222,176 250,176 Z', W, 0) + ln('M206,204 C214,190 228,182 240,180', SD, 5)
        + p('M214,206 C220,190 280,190 286,206 C286,224 268,238 250,240 C232,238 214,224 214,206 Z', K, 3, K) + ln('M228,206 C238,200 254,200 264,204', NH, 6)
        + ln('M250,238 V252 C240,268 214,270 198,254 M250,252 C260,268 286,270 302,254', K, 8) + p('M234,266 C240,262 260,262 266,266 V284 C264,298 236,298 234,284 Z', '#F27C74', 6, K) + ln('M250,268 V282', '#A93A3A', 4)
        // the name, and two paws on it
        + p(TAG, 'url(#mo25o)', 9, K) + p(PL, 'url(#mo25p)', 10, K) + ln('M-34,388 H534', NH, 5)
        + both(p(PAW, 'url(#mo25w)', 9, K) + ln('M352,392 V414 M384,392 V414', K, 7) + ln('M340,348 C348,340 360,338 370,338', W, 5) + p('M330,340 C344,322 392,322 406,340 L412,316 C392,300 344,300 324,316 Z', 'url(#mo25o)', 8, K))
        + g('translate(0 -1)', words('mo25n1', 84, FN, 'КОСМОНАВТЫ', 520, 'url(#mo25s)', K, 16, 5)) + text(250, 566, 42, W, FN, 'МОСКВА', fit(162)); } };

  // ---------- Ottawa: the lynx and the snowshoes ----------
  out['ottawa_lynx_2025.png'] = { colors: ['#58A08A', '#4A3B32', '#FFFFFF'],
    about: "The lynx has come down off the roof, and it is looking at you. Behind it are two snowshoes, crossed. A lynx does not need them, because its own feet are so broad and furry that they do the same job. People do. The first peoples of the north worked out the wooden frame and the web of hide long before anyone else came, and in the 19th century the settlers' towns made a sport of it. The Ottawa Snow Shoe Club was formed in 1881. The green of the webbing and the letters is still the old copper of Parliament's roofs, from the club's first logo in 1991. The name is still spelled the same in both of the city's languages.",
    svg: () => { const T = '#58A08A', TL = '#8CCBB6', TH = '#D9F3EA', TD = '#2F6657', TX = '#173A31', B = '#4A3B32', BM = '#7C6656', BL = '#A8917F', BH = '#D3C1B0', BX = '#251B15', K = '#15100D', W = '#FFFFFF', C = '#F6F1EA', FN = 'Rockwell" font-weight="900';
      // a snowshoe, toe up, about its own middle
      const SH = 'M0,-300 C54,-300 84,-250 86,-190 C90,-110 62,-10 22,90 L15,176 C12,190 -12,190 -15,176 L-22,90 C-62,-10 -90,-110 -86,-190 C-84,-250 -54,-300 0,-300 Z';
      const IN = 'M0,-274 C38,-274 60,-236 62,-188 C64,-116 40,-20 0,78 C-40,-20 -64,-116 -62,-188 C-60,-236 -38,-274 0,-274 Z';
      const shoe = (a, f) => g(`translate(250 268) rotate(${a}) scale(1.14)`, f);
      const draw = id => p(SH, 'url(#ot25b)', 9, K) + p(IN, TX, 8, K) + clip(id, IN, range(18, i => ln(`M-120,${-330 + i * 29} l240,130 M120,${-330 + i * 29} l-240,130`, TH, 5)) + range(2, i => ln(`M-90,${[-232, -96][i]} H90`, K, 26) + ln(`M-90,${[-232, -96][i]} H90`, BL, 15))) + p(IN, 'none', 8, K) + ln('M-74,-190 C-72,-240 -48,-286 0,-287', BH, 6) + ln('M-14,96 L-8,168', BH, 5);
      const HEAD = 'M250,50 C292,48 326,62 344,88 C370,110 386,142 388,172 C410,196 424,226 426,258 L400,252 L408,298 L378,284 L376,330 L344,308 C318,336 284,346 250,346 C216,346 182,336 156,308 L124,330 L122,284 L92,298 L100,252 L74,258 C76,226 90,196 112,172 C114,142 130,110 156,88 C174,62 208,48 250,50 Z';
      const EAR = 'M296,66 C314,24 348,-22 388,-52 L418,-116 L416,-46 C426,16 414,80 378,132 Z', TUFT = 'M384,-46 L420,-122 L418,-40 C420,-22 418,-8 416,4 C408,-20 398,-36 384,-46 Z';
      const PLT = 'M126,494 H374 L360,552 H140 Z';
      const all = (c, w) => shoe(-60, p(SH, c, w, c)) + shoe(60, p(SH, c, w, c)) + p(HEAD, c, w, c) + both(p(EAR, c, w, c) + p(TUFT, c, w, c)) + p('M50,320 H450 V480 H50 Z', c, w, c) + onPath('ot25n', 210, c, FN, 'LYNX', 480, halo(c, w + 16)) + p(PLT, c, w, c);
      const eye = p('M280,176 C296,152 330,142 354,150 C352,176 326,196 298,192 C288,190 282,184 280,176 Z', K, 5, K) + p('M291,176 C304,162 326,154 343,157 C338,174 320,185 302,183 C296,182 293,180 291,176 Z', 'url(#ot25e)') + dot(320, 169, 8.5, K) + dot(324, 165, 3.4, W) + ln('M276,166 C294,144 326,132 358,138', K, 9);
      const nm = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">${onPath('ot25n', 210, f, FN, 'LYNX', 480, e)}</g>`;
      return `<defs>${lin('ot25b', [[0, BL], [.5, BM], [1, B]])}${lin('ot25f', [[0, BL], [.5, BM], [1, B]])}${lin('ot25g', [[0, BH], [.55, BL], [1, BM]])}${lin('ot25e', [[0, TH], [.5, TL], [1, T]])}${lin('ot25p', [[0, TL], [.45, T], [1, TD]])}${lin('ot25n1', [[0, W], [.5, TH], [1, TL]])}${track('ot25n', 'M10,494 Q250,470 490,494')}</defs>` + box(-86, -138, 672, 706) + sil(all, K)
        + shoe(-60, draw('ot25i')) + shoe(60, draw('ot25j'))
        + both(p(EAR, 'url(#ot25f)', 9, K) + p('M322,74 C336,40 362,4 392,-16 C400,28 390,72 364,108 Z', C, 5, K) + ln('M340,80 L358,50 M354,92 L380,42 M334,66 L344,42', BL, 6) + p(TUFT, K, 6, K) + ln('M400,-50 L414,-92', BM, 4))
        + p(HEAD, 'url(#ot25g)', 9, K) + clip('ot25h', HEAD,
          both(p('M290,300 C340,290 370,240 372,190 L440,190 V350 H290 Z', C) + ln('M372,176 C376,214 366,252 340,286', K, 9) + ln('M390,206 C392,232 386,256 374,274', BM, 8) + p('M262,60 C270,90 270,112 262,140 L278,144 C294,116 300,88 296,60 Z', B, 0, 'none', ' opacity=".75"') + p('M316,70 C318,92 314,110 306,126 L318,130 C334,112 340,96 340,82 Z', B, 0, 'none', ' opacity=".75"')
            + [[352, 118], [366, 142], [336, 214], [354, 204], [346, 232], [326, 230], [358, 164]].map(([x, y]) => dot(x, y, 6, B)).join(''))
          + p('M250,56 L240,128 L250,150 L260,128 Z', B, 0, 'none', ' opacity=".75"'))
        + p(HEAD, 'none', 9, K)
        + both(p('M270,184 C286,208 320,210 348,190 C344,214 316,226 290,220 Z', C)) + both(eye)
        // nose, muzzle, chin
        + p('M224,170 C234,162 266,162 276,170 L288,224 H212 Z', BH) + ln('M222,176 L212,222 M278,176 L288,222', BM, 6)
        + p('M250,236 C276,222 318,232 322,262 C322,288 296,300 272,294 L250,284 L228,294 C204,300 178,288 178,262 C182,232 224,222 250,236 Z', C, 7, K) + p('M206,288 C222,298 240,292 250,284 C260,292 278,298 294,288 C290,318 272,332 250,332 C228,332 210,318 206,288 Z', BH, 7, K) + ln('M232,316 C244,322 256,322 268,316', C, 6) + both([[284, 258], [300, 252], [292, 272], [306, 268]].map(([x, y]) => dot(x, y, 4, B)).join('') + ln('M326,252 L372,240 M326,264 L374,264', W, 5))
        + p('M212,218 C224,208 276,208 288,218 C288,238 268,252 250,256 C232,252 212,238 212,218 Z', '#C97B6C', 7, K) + ln('M224,220 C236,214 252,214 262,217', '#F6C6BA', 6) + ln('M250,256 V280', K, 7)
        + p('M50,356 Q250,336 450,356 V490 H50 Z', K, 10, K) + nm(K, halo(K, 34), 9) + nm(K, halo(K, 28)) + nm(T, halo(T, 12)) + nm('url(#ot25n1)', halo(K, 5)) + nm('url(#ot25n1)')
        + p(PLT, 'url(#ot25p)', 9, K) + text(250, 541, 44, W, FN, 'OTTAWA', halo(K, 9) + fit(176)) + text(250, 541, 44, W, FN, 'OTTAWA', fit(176)); } };

  // ---------- the 2025 All-Star Game, Warsaw: the basilisk ----------
  out['allstar_2025.png'] = { colors: ['#1F8A5B', '#D3222A', '#F2B632', '#3B2A63'],
    about: "Warsaw hosted the All-Star Game for the first time in 2025, and nobody should look the mascot in the eye. The basilisk, bazyliszek in Polish, is part rooster and part serpent. The story says it lived in a cellar on Krzywe Koło, a crooked little street in the Old Town, guarding treasure and killing with a look. In the version told to children, a young journeyman goes down with a mirror and lets it look at itself. An old account puts the affair in 1587, though it is not much to go on. The hitters at the Mecz Gwiazd, the Match of Stars, had to face something similar from the mound, and they were not allowed a mirror.",
    svg: () => { const G = '#1F8A5B', GL = '#4FC98A', GH = '#C4F7D6', GD = '#0F4F38', GX = '#062A1E', R = '#D3222A', RL = '#FF6A5C', RD = '#8A0E1B', Y = '#F2B632', YL = '#FFDD7A', YH = '#FFF6D2', YD = '#B97A12', V = '#3B2A63', VL = '#6C52A8', VH = '#B39BE8', VD = '#231741', K = '#0E0A1C', W = '#FFFFFF', FN = 'Bernard MT Condensed';
      const NK = tube([[262, 60], [292, 112], [296, 176], [256, 236], [232, 300], [262, 380]], [92, 104, 124, 150, 168, 168]);
      const TL = tube([[356, 400], [480, 374], [548, 306], [532, 226], [512, 170], [540, 110]], [86, 72, 54, 42, 32, 20]);
      const WG = 'M196,300 C160,210 108,120 24,20 C20,52 4,72 -22,84 C4,104 6,130 -40,160 C-6,170 2,200 -34,244 C0,240 20,262 8,316 C60,296 110,310 150,350 Z';
      const WR = 'M330,240 C356,170 392,104 446,34 C450,60 464,76 486,84 C470,100 468,120 500,146 C476,152 470,170 480,196 C440,210 400,250 372,300 Z';
      const HEAD = 'M214,-22 C254,-40 300,-20 316,22 C330,60 318,98 282,108 C250,116 214,106 198,82 C188,64 190,40 196,24 Z';
      const BU = 'M206,16 C166,4 120,16 78,56 C116,54 160,58 206,66 Z', BL = 'M204,76 C168,78 134,88 108,108 C142,118 184,114 214,98 Z';
      const COMB = 'M206,-10 C186,-26 176,-54 186,-82 C202,-74 212,-62 216,-48 C216,-80 226,-108 250,-126 C262,-104 264,-82 260,-60 C276,-84 298,-98 324,-100 C326,-74 314,-52 298,-38 C318,-46 340,-44 356,-32 C346,-8 324,4 304,8 Z';
      const WAT = 'M212,92 C196,112 190,140 204,160 C222,166 238,146 238,112 Z';
      const PL = 'M-46,352 Q250,398 546,352 L526,486 Q250,532 -26,486 Z', P2 = 'M104,494 Q250,516 396,494 L384,562 Q250,584 116,562 Z';
      const all = (c, w) => [WG, WR, NK.d, TL.d, HEAD, BU, BL, COMB, WAT, PL, P2].map(d => p(d, c, w, c)).join('') + p('M552,26 L588,122 L546,102 L500,112 Z', c, w, c);
      const talon = x => [[-26, 8], [0, 0], [26, 8]].map(([d, e]) => p(`M${x + d * .5 - 11},${344 + e} C${x + d - 12},${356 + e} ${x + d - 14},${378 + e} ${x + d - 9},${390 + e} L${x + d},${412 + e} L${x + d + 9},${390 + e} C${x + d + 14},${378 + e} ${x + d + 12},${356 + e} ${x + d * .5 + 11},${344 + e} Z`, 'url(#wa25y)', 6, K) + p(`M${x + d - 8},${391 + e} L${x + d},${416 + e} L${x + d + 8},${391 + e} Z`, K, 2, K)).join('');
      const nm = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">${onPath('wa25n', 108, f, FN, 'MECZ GWIAZD', 500, e)}</g>`;
      return `<defs>${lin('wa25g', [[0, GL], [.5, G], [1, GD]])}${lin('wa25r', [[0, RL], [.5, R], [1, RD]])}${lin('wa25y', [[0, YH], [.35, YL], [.65, Y], [1, YD]])}${lin('wa25v', [[0, VL], [.5, V], [1, VD]])}${lin('wa25n1', [[0, W], [.45, YH], [1, YL]])}${track('wa25n', 'M-14,474 Q250,520 514,474')}${track('wa25p', 'M112,550 Q250,572 388,550')}</defs>` + box(-62, -142, 664, 734) + sil(all, K)
        // wings: skin between long fingers
        + p(WG, 'url(#wa25v)', 9, K) + clip('wa25w', WG, [[-22, 84], [-40, 160], [-34, 244], [8, 316]].map(([x, y]) => ln(`M190,300 Q${(190 + x) / 2 + 8},${(300 + y) / 2 - 34} ${x},${y}`, VD, 16) + ln(`M190,300 Q${(190 + x) / 2 + 8},${(300 + y) / 2 - 38} ${x},${y}`, VH, 6)).join('')) + ln('M196,300 C160,210 108,120 24,20', K, 22) + ln('M196,300 C160,210 108,120 24,20', GL, 10)
        + p(WR, 'url(#wa25v)', 9, K) + clip('wa25x', WR, [[486, 84], [500, 146], [480, 196]].map(([x, y]) => ln(`M345,260 Q${(345 + x) / 2 - 6},${(260 + y) / 2 - 30} ${x},${y}`, VD, 14) + ln(`M345,260 Q${(345 + x) / 2 - 6},${(260 + y) / 2 - 34} ${x},${y}`, VH, 6)).join('')) + ln('M330,240 C356,170 392,104 446,34', K, 22) + ln('M330,240 C356,170 392,104 446,34', GL, 10)
        // tail
        + p(TL.d, 'url(#wa25g)', 9, K) + clip('wa25t', TL.d, ln(TL.side(-.75, 0, .9), YL, 16) + range(16, i => ln(TL.rib(.04 + i * .056, -1, .1), GX, 4))) + p(TL.d, 'none', 9, K) + p('M552,26 L588,122 L546,102 L500,112 Z', 'url(#wa25r)', 8, K) + ln('M548,56 L524,98', RL, 6)
        // body: scales, a belly of plates
        + p(NK.d, 'url(#wa25g)', 9, K) + clip('wa25b', NK.d, range(15, r => range(12, i => { const x = 150 + i * 21 + (r % 2) * 10.5, y = 86 + r * 19; return ln(`M${x - 10},${y} q10,16 20,0`, r % 2 ? GX : GL, 4); }))
          + p('M' + range2(20, i => P(NK.at(i / 19, 1.1))).join(' L') + ' L' + range2(20, i => P(NK.at(1 - i / 19, .3))).join(' L') + ' Z', 'url(#wa25y)', 6, K) + range(12, i => ln(NK.rib(.16 + i * .07, .3, 1.1, .03), YD, 5.5)))
        + p(NK.d, 'none', 9, K)
        // hackles
        + [[322, 60], [334, 96], [338, 134]].map(([x, y]) => p(`M${x - 46},${y - 30} C${x - 10},${y - 26} ${x + 26},${y - 6} ${x + 44},${y + 28} C${x + 12},${y + 16} ${x - 20},${y + 22} ${x - 50},${y + 18} Z`, 'url(#wa25r)', 7, K)).reverse().join('')
        + p(WAT, 'url(#wa25r)', 8, K) + ln('M214,112 C208,126 206,140 210,150', RL, 6)
        + p(COMB, 'url(#wa25r)', 9, K) + ln('M196,-60 C196,-44 204,-30 214,-22 M246,-98 C238,-80 236,-56 240,-38 M308,-82 C292,-72 278,-54 272,-36', '#FFB2A4', 6)
        + p('M196,70 L132,80 L112,66 M132,80 L108,94', 'none', 14, K) + p('M196,70 L132,80 L112,66 M132,80 L108,94', 'none', 5, RL)
        + p(BL, YD, 8, K) + p(BU, 'url(#wa25y)', 8, K) + ln('M112,40 C136,26 162,22 188,26', W, 5) + p('M168,34 l16,2 l-12,7 Z', K, 2, K)
        + p(HEAD, 'url(#wa25g)', 9, K) + clip('wa25h', HEAD, range(7, r => range(9, i => ln(`M${250 + i * 15 + (r % 2) * 7},${-20 + r * 18} q7,11 14,0`, GX, 3.5))) + p('M196,20 C222,2 262,4 278,26 C284,54 262,76 232,78 C214,78 198,66 194,50 Z', R, 6, K)) + p(HEAD, 'none', 9, K)
        + p('M204,30 C220,14 254,14 268,34 C260,56 222,62 204,30 Z', YH, 6, K) + dot(234, 36, 12.5, Y) + p('M234,20 C241,30 241,44 234,54 C227,44 227,30 234,20 Z', K) + dot(238, 30, 3.6, W) + ln('M196,16 C220,4 256,4 280,28', K, 10)
        // the name in his feet
        + p(PL, 'url(#wa25v)', 10, K) + ln('M-32,368 Q250,412 532,368 M-16,474 Q250,518 516,474', Y, 5) + p(P2, 'url(#wa25r)', 9, K) + p(PL, 'none', 10, K)
        + nm(K, halo(K, 20), 5) + nm(K, halo(K, 16)) + nm('url(#wa25n1)') + g('translate(0 -20)', talon(196) + talon(306))
        + onPath('wa25p', 44, W, FN, 'WARSZAWA 2025', 232); } };

  // ---------- the 2004 Classic, Yokohama: the wheel that tells the time ----------
  out['classic_2004.png'] = { colors: ['#12265C', '#1BB6D9', '#E6337A', '#F7C531'],
    about: "Yokohama held the Classic in March 2004. It had won the vote of 1998 by 40 to 36 over Naples. The emblem is the wheel on its waterfront, Cosmo Clock 21, which has a clock in the middle. It was built for the city's exposition of 1989 and was the tallest Ferris wheel in the world until 1992. Then it was taken down, moved and put on a higher base, and it opened again in March 1999, 112.5 meters tall. The real one has 60 cabins and takes 15 minutes to go around. This one has 16, and stitches on its rim. The clock says four minutes past eight in the evening, a good time for a ball game, and also the year. The kanji are 横浜, Yokohama.",
    svg: () => { const N = '#12265C', NL = '#2F55B0', NX = '#081233', B = '#1BB6D9', BL = '#8DEBFB', BD = '#0A6E93', M1 = '#E6337A', ML = '#FF86B4', MD = '#9A1450', Y = '#F7C531', YL = '#FFE98F', K = '#050B22', W = '#FFFFFF', S = '#E4ECF7', SD = '#9FB2D3', FN = 'Eras ITC" font-weight="900';
      const c = [250, 190], RR = 214, n = 16, col = [[M1, ML, MD], [Y, YL, '#C48A0A'], [B, BL, BD], [W, W, SD]];
      const pod = i => at(...c, RR + 26, i * 360 / n + 360 / n / 2);
      const PL = 'M-52,404 H552 L536,566 C440,590 60,590 -36,566 Z';
      const LEG = 'M232,190 L118,420 H176 L250,254 L324,420 H382 L268,190 Z';
      const all = (k, w) => dot(...c, RR + 6, k, w, k) + range(n, i => dot(...pod(i), 33, k, w, k)) + p(PL, k, w, k) + p('M96,566 H404 L390,626 H110 Z', k, w, k);
      const wd = (id, s, t, w, f, y) => words(id, s, FN, t, w, f, K, 15, 5);
      return `<defs><radialGradient id="yk04n" cx=".5" cy=".5" r=".55"><stop offset="0" stop-color="${NL}"/><stop offset=".55" stop-color="${N}"/><stop offset="1" stop-color="${NX}"/></radialGradient>${lin('yk04p', [[0, NL], [.4, N], [1, NX]])}${lin('yk04s', [[0, W], [.5, S], [1, SD]])}${lin('yk04y', [[0, YL], [1, Y]])}${lin('yk04l', [[0, S], [1, SD]])}${col.map(([a, b, d], i) => lin('yk04c' + i, [[0, b], [.5, a], [1, d]])).join('')}${lin('yk04m', [[0, M1], [1, MD]])}${track('yk04a', 'M-20,482 H520')}${track('yk04b', 'M-20,554 H520')}</defs>` + box(-68, -92, 636, 736) + sil(all, K)
        + dot(...c, RR, 'url(#yk04n)', 12, K)
        // spokes, lit in turn
        + range(32, i => { const a = i * 11.25, q = at(...c, 60, a), r = at(...c, 178, a); return ln(`M${P(q)} L${P(r)}`, col[i >> 1 & 3][0], i % 2 ? 3 : 7); }) + range(32, i => dot(...at(...c, 130, i * 11.25), 5, col[i >> 1 & 3][1]))
        // the rim, sewn like a ball
        + dot(...c, 194, 'none', 38, K) + dot(...c, 194, 'none', 26, S) + range(48, i => { const a = i * 7.5; return ln(`M${P(at(...c, 185, a - 1.6))} L${P(at(...c, 194, a + 1.2))} L${P(at(...c, 203, a - 1.6))}`, M1, 4.6); })
        + p(LEG, 'url(#yk04l)', 9, K) + ln('M236,214 L140,410 M264,214 L360,410', W, 5)
        // cabins
        + range(n, i => { const [x, y] = pod(i), k = i % 4; return dot(x, y, 32, `url(#yk04c${k})`, 9, K) + p(`M${n1(x - 20)},${n1(y - 5)} A21,21 0 0 1 ${n1(x + 20)},${n1(y - 5)} L${n1(x + 19)},${n1(y + 5)} H${n1(x - 19)} Z`, NX, 5, K) + ln(`M${n1(x - 12)},${n1(y - 7)} A14,14 0 0 1 ${n1(x - 2)},${n1(y - 15)}`, W, 4.5); })
        // the clock
        + p('M116,128 H384 C396,128 402,134 402,146 V234 C402,246 396,252 384,252 H116 C104,252 98,246 98,234 V146 C98,134 104,128 116,128 Z', 'url(#yk04s)', 10, K) + p('M116,144 H384 V236 H116 Z', NX, 6, K) + clock(250, 190, YL, '#24345F')
        + p(PL, 'url(#yk04p)', 10, K) + ln('M-34,420 H534', B, 6)
        + words('yk04a', 66, FN, 'WORLD BASEBALL', 512, 'url(#yk04s)', K, 14, 4) + words('yk04b', 76, FN, 'CLASSIC', 300, 'url(#yk04y)', K, 14, 4)
        + p('M96,566 H404 L390,626 H110 Z', 'url(#yk04m)', 9, K) + text(172, 611, 44, W, 'Yu Gothic" font-weight="700', '横浜', halo(W, 1.5)) + text(300, 609, 38, W, FN, 'YOKOHAMA', fit(156)); } };

  return out;
};
