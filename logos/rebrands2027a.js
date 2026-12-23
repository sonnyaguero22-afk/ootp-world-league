// 2027: new marks for Washington, Seattle, New Orleans and Sevilla, and the All-Star Game in Suva.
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

  // ---------- Washington: the seventeen-year cicada ----------
  out['washington_nationals_2027.png'] = { colors: ['#AB0003', '#11225B'],
    about: "It spends seventeen years underground and then turns up on schedule, which is more than can be said for most things in Washington. The 2027 mark is a periodical cicada, seen from above, with the three stars of the District's flag on its back. The big group around the city is called Brood X. It came up in the spring of 2021, in what a professor at George Washington University expected would be billions in the area, and it is due again in 2038, so in 2027 it is six years into the wait. The red eyes are real. The males are among the loudest insects there are, and none of them bite or sting. The blue is the club's.",
    svg: () => { const N = '#11225B', NL = '#33509E', NH = '#8FA8E6', ND = '#0A1538', K = '#070D22', R = '#AB0003', RL = '#E03A34', RH = '#FF9A8C', RD = '#6A0002', W = '#FFFFFF', I = '#E9EFFC', IL = '#BCCBEE', FN = 'Rockwell" font-weight="900';
      const FW = 'M300,150 C352,84 452,16 560,6 C602,4 620,28 612,66 C598,136 548,206 484,240 C428,268 352,262 306,214 Z';
      const HW = 'M304,206 C380,214 470,232 522,268 C548,290 540,326 508,342 C450,366 360,348 296,290 Z';
      const ABD = 'M182,206 H318 C334,262 330,330 306,392 C290,434 270,466 250,482 C230,466 210,434 194,392 C170,330 166,262 182,206 Z';
      const TH = 'M168,108 C200,90 300,90 332,108 C346,150 344,196 318,226 C290,246 210,246 182,226 C156,196 154,150 168,108 Z';
      const HD = 'M150,86 C164,34 206,14 250,14 C294,14 336,34 350,86 C346,112 318,122 250,122 C182,122 154,112 150,86 Z';
      const LEG = tube([[300, 44], [318, 22], [342, 8]], [12, 9, 6]);
      const BASE = 'M112,462 H388 L376,512 H124 Z';
      const word = (f, e = '', dy = 0) => g(`translate(0 ${dy})`, onPath('wa27n', 128, f, FN, 'NATIONALS', 560, e));
      const all = (c, w) => both(p(FW, c, w, c) + p(HW, c, w, c) + p(LEG.d, c, w, c) + dot(344, 72, 38, c, w, c)) + p(ABD, c, w, c) + p(TH, c, w, c) + p(HD, c, w, c) + p(BASE, c, w, c) + word(c, halo(c, w + 14));
      const fv = [['M304,168 C390,120 500,60 600,44', 6], ['M306,184 C400,160 500,120 584,120', 5], ['M308,200 C390,200 470,190 530,196', 5], ['M392,122 C410,150 416,180 410,206', 5], ['M456,84 C480,110 486,140 478,170', 5], ['M478,150 C500,170 506,196 500,222', 5], ['M524,54 C546,72 552,96 546,118', 5], ['M410,200 C420,222 420,240 412,256', 5]];
      const hv = [['M306,226 C390,240 460,262 530,300', 5], ['M306,250 C370,282 420,310 456,350', 5], ['M420,248 C426,272 418,292 404,304', 5]];
      const wing = p(HW, 'url(#wa27w)', 9, K) + clip('wa27h', HW, hv.map(([d, w]) => ln(d, NL, w)).join('') + ln('M304,206 C380,214 470,232 522,268', R, 15)) + p(HW, 'none', 9, K)
        + p(FW, 'url(#wa27w)', 9, K) + clip('wa27f', FW, p('M300,150 C352,84 452,16 560,6 L612,0 L560,30 C460,44 370,110 306,180 Z', R) + ln('M330,140 C390,90 470,48 556,32', RH, 4) + fv.map(([d, w]) => ln(d, NL, w)).join('') + p('M560,150 L620,60 V160 Z M500,230 L570,150 L560,240 Z', IL, 0, 'none', ' opacity=".55"')) + p(FW, 'none', 9, K);
      const eye = dot(344, 72, 38, 'url(#wa27e)', 9, K) + range(3, i => ln(`M${322 + i * 13},${50 - i * 4} q9,22 1,${46 + i * 4}`, RD, 3, ' opacity=".5"')) + p('M322,56 C328,44 342,40 352,44 C342,50 334,56 330,66 Z', W);
      return `<defs>${lin('wa27w', [[0, W], [.55, I], [1, IL]])}${lin('wa27b', [[0, NL], [.5, N], [1, ND]])}<radialGradient id="wa27e" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="${RH}"/><stop offset=".35" stop-color="${RL}"/><stop offset=".75" stop-color="${R}"/><stop offset="1" stop-color="${RD}"/></radialGradient>${lin('wa27t', [[0, W], [.5, W], [1, '#C9D5F2']])}<path id="wa27n" d="M-60,410 Q250,352 560,410"/></defs>` + sil(all, K)
        + both(wing) + both(p(LEG.d, 'url(#wa27b)', 8, K))
        + p(ABD, 'url(#wa27b)', 9, K) + clip('wa27a', ABD, range(9, i => ln(`M150,${244 + i * 28} Q250,${270 + i * 28} 350,${244 + i * 28}`, i % 2 ? K : R, i % 2 ? 6 : 10))) + p(ABD, 'none', 9, K)
        + p(TH, 'url(#wa27b)', 9, K) + ln('M180,122 C172,160 176,196 196,216', NL, 7) + both(ln('M306,132 C296,152 300,176 312,190', NH, 5))
        + p(star5(250, 146, 21), RL, 6, K) + p(star5(210, 192, 21), RL, 6, K) + p(star5(290, 192, 21), RL, 6, K)
        + p(HD, 'url(#wa27b)', 9, K) + ln('M180,50 C202,32 226,26 250,26', NH, 6) + p('M222,122 C222,86 236,60 250,54 C264,60 278,86 278,122 Z', NL, 6, K) + range(3, i => ln(`M${232 - i * 2},${84 + i * 12} H${268 + i * 2}`, NH, 4)) + dot(226, 52, 5, RL) + dot(274, 52, 5, RL)
        + eye + g('translate(500 0) scale(-1 1)', eye)
        + p(BASE, 'url(#wa27r)', 9, K) + text(250, 502, 36, W, FN, 'WASHINGTON', fit(226))
        + word(K, halo(K, 30), 7) + word(K, halo(K, 26)) + word(R, halo(R, 12)) + word('url(#wa27t)') + lin('wa27r', [[0, RL], [.5, R], [1, RD]])
        + box(-134, -34, 768, 572); } };

  // ---------- Seattle: the Space Needle for an anchor ----------
  out['seattle_mariners_2027.png'] = { colors: ['#0C2C56', '#005C5C'],
    about: "Seattle built the Space Needle for the World's Fair of 1962. Turn the bottom of it up at both ends and it is an anchor, with the saucer for the crossbar. It was halfway there already: the tower stands 605 feet tall, and most of its weight is at the other end, in a foundation thirty feet deep. The Needle was a small thing in the window on the club's first badge. In 2027 it gets the whole mark. There is a ring at the top, in case anybody wants to lift it.",
    svg: () => { const N = '#0C2C56', NL = '#2C5C96', NH = '#8DB6E4', ND = '#061831', K = '#04101F', T = '#005C5C', TL = '#1C9490', TH = '#8DE0D6', TD = '#033B3E', W = '#FFFFFF', I = '#E6F0F6', IL = '#A9C2D3', FN = 'Franklin Gothic Heavy';
      // the tower: two legs that pinch in at the waist
      const TW = 'M206,118 C228,170 232,214 230,262 C226,350 212,440 190,536 H310 C288,440 274,350 270,262 C268,214 272,170 294,118 Z';
      const ROOF = 'M118,62 C160,44 196,30 226,8 H274 C304,30 340,44 382,62 Z', RIM = 'M70,66 C70,56 92,52 120,52 H380 C408,52 430,56 430,66 C430,78 404,86 374,88 H126 C96,86 70,78 70,66 Z', CAB = 'M122,86 H378 C366,112 330,124 296,128 H204 C170,124 134,112 122,86 Z';
      const ARM = 'M250,668 C128,664 28,584 -2,468 L-46,488 L-14,352 L96,430 L56,442 C88,518 156,566 250,566 C344,566 412,518 444,442 L404,430 L514,352 L546,488 L502,468 C472,584 372,664 250,668 Z';
      const RING = [250, -66, 42], SP = 'M242,-24 H258 L264,14 H236 Z';
      const word = (f, e = '', dy = 0) => g(`translate(0 ${dy})`, text(250, 322, 138, f, FN, 'MARINERS', fit(580) + e));
      const all = (c, w) => p(TW, c, w, c) + p(ROOF, c, w, c) + p(RIM, c, w, c) + p(CAB, c, w, c) + p(ARM, c, w, c) + p(SP, c, w, c) + `<circle cx="${RING[0]}" cy="${RING[1]}" r="${RING[2]}" fill="none" stroke="${c}" stroke-width="${w + 18}"/>` + word(c, halo(c, w + 12));
      const rope = (d) => ln(d, K, 27) + ln(d, IL, 17) + ln(d, W, 17, ' stroke-dasharray="9 12" stroke-linecap="butt"').replace('stroke-linecap="round" stroke-dasharray', 'stroke-dasharray');
      const ringD = 'M250,-108 A42,42 0 1 1 249.9,-108 Z';
      return `<defs>${lin('se27w', [[0, W], [.5, I], [1, IL]], 'x1="0" y1="0" x2="1" y2="0"')}${lin('se27t', [[0, TL], [.5, T], [1, TD]])}${lin('se27n', [[0, NL], [.5, N], [1, ND]])}${lin('se27m', [[0, W], [.45, W], [.46, '#D6F3EF'], [1, TH]])}<path id="se27s" d="M74,538 Q250,722 426,538"/></defs>` + sil(all, K)
        + p(ARM, 'url(#se27t)', 10, K) + ln('M4,322 L20,392 C52,500 142,566 250,570', TL, 0) + ln('M66,456 C98,532 162,577 250,577 C338,577 402,532 434,456', TH, 6) + both(ln('M506,376 L525,462', TH, 6))
        + p(TW, 'url(#se27w)', 9, K) + p('M250,136 C238,190 246,260 244,300 C242,390 234,470 222,532 H278 C266,470 258,390 256,300 C254,260 262,190 250,136 Z', N, 6, K) + range(6, i => { const y = 380 + i * 26; return ln(`M${238 - i * 2},${y} H${262 + i * 2}`, NH, 4); }) + range(5, i => ln(`M240,${176 + i * 17} H260`, NH, 4)) + both(ln('M284,136 C268,180 262,220 264,262', IL, 5))
        + dot(250, -66, 32, W) + p(SP, 'url(#se27w)', 8, K) + ln(ringD, K, 27) + ln(ringD, TL, 11) + ln('M213,-76 A38,38 0 0 1 252,-104', TH, 5)
        + p(CAB, 'url(#se27n)', 9, K) + clip('se27c', CAB, range(13, i => p(`M${132 + i * 19},94 h12 v16 h-12 Z`, i % 4 == 1 ? '#FFE7A3' : NH)) + p('M120,114 H380 V130 H120 Z', IL))
        + p(CAB, 'none', 9, K) + p(ROOF, 'url(#se27t)', 9, K) + range(5, i => ln(`M${238 + i * 6},16 Q${214 + i * 18},38 ${166 + i * 42},54`, i < 2 ? TH : TL, 5))
        + p(RIM, 'url(#se27w)', 9, K) + range(15, i => ln(`M${100 + i * 21.4},62 V78`, N, 5)) 
        + word(K, halo(K, 34), 8) + word(K, halo(K, 28)) + word(N, halo(NL, 12)) + word('url(#se27m)')
        + onPath('se27s', 66, W, FN, 'SEATTLE', 330, halo(TD, 10))
        + box(-72, -138, 644, 832); } };

  // ---------- New Orleans: the pelican in her piety ----------
  out['new_orleans_pelicans_2027.png'] = { colors: ['#EF4923', '#203468'],
    about: "The pelican on Louisiana's flag and seal is tearing at her own breast to feed her young, which is what people in the Middle Ages believed pelicans did. Heralds call it a pelican in her piety. Since 2006 the law has said that the flag must show three drops of blood, because they had gone missing from it. The club counted, and there are three here. There are three chicks as well, as on the flag, and all of them are asking for more. In life a pelican feeds its young on fish. The bird has been the club's since 1871, but until 2027 it never had a family.",
    svg: () => { const O = '#EF4923', OL = '#FF7C4E', OH = '#FFC0A0', OD = '#A92A0E', N = '#203468', NL = '#4562A6', NH = '#9DB4E8', ND = '#111E42', K = '#0A1128', C = '#FFF6E6', CL = '#FFFFFF', CD = '#DCCBB0', Y = '#F6B73C', YL = '#FFDA84', YD = '#C07A14', FN = 'Britannic" font-weight="700';
      const S = [326, 246];
      const prim = [[-84, 236], [-72, 262], [-60, 280], [-48, 288], [-36, 284], [-24, 268], [-11, 240], [3, 204]].map(([a, l]) => tube([S, at(S[0], S[1], l * .5, a + 7), at(S[0], S[1], l, a)], [30, 50, 24]));
      const cov = [[-90, 128], [-74, 146], [-58, 158], [-42, 162], [-26, 158], [-10, 142], [6, 122]].map(([a, l]) => tube([S, at(S[0], S[1], l * .5, a + 5), at(S[0], S[1], l, a)], [40, 52, 30]));
      const BODY = 'M250,160 C322,166 366,214 364,286 C362,350 320,390 250,392 C180,390 138,350 136,286 C134,214 178,166 250,160 Z';
      const NK = tube([[232, 262], [166, 196], [150, 108], [196, 38], [262, 30], [296, 62]], [104, 78, 62, 58, 66, 62]);
      const BU = 'M276,42 C306,38 330,54 330,80 C328,142 306,204 268,262 C262,270 254,264 256,254 C268,196 264,146 252,108 C246,82 252,48 276,42 Z';
      const NEST = 'M28,362 C60,346 120,372 250,372 C380,372 440,346 472,362 C492,424 452,492 390,512 H110 C48,492 8,424 28,362 Z';
      const BS = 'M126,508 H374 L360,558 H140 Z';
      const word = (f, e = '', dy = 0) => g(`translate(0 ${dy})`, onPath('no27n', 112, f, FN, 'PELICANS', 474, e));
      const chick = (x, y, s, f) => g(`translate(${x} ${y}) scale(${s * f} ${s})`, p('M-34,74 C-44,40 -40,-2 -14,-22 C10,-36 36,-18 36,8 C36,34 40,54 44,74 Z', 'url(#no27c)', 8, K), p('M18,-24 L66,-74 C76,-82 84,-72 78,-62 L64,-8 Z', OD, 6, K), p('M10,-26 C18,-54 34,-78 58,-92 C68,-96 74,-88 68,-80 L30,-16 Z', 'url(#no27y)', 7, K), p('M26,-14 L80,-50 C90,-54 96,-44 90,-36 C78,-14 58,4 34,10 Z', 'url(#no27y)', 7, K), dot(2, -10, 8, K), dot(4.5, -12.5, 3, W2), ln('M-22,26 q7,9 14,0 M0,34 q7,9 14,0', CD, 4.5), ln('M-16,-22 C-22,-32 -30,-36 -38,-36', K, 6));
      const W2 = '#FFFFFF';
      const all = (c, w) => both(prim.map(t => p(t.d, c, w, c)).join('')) + p(BODY, c, w, c) + p(NK.d, c, w, c) + p(BU, c, w, c) + p(NEST, c, w, c) + p(BS, c, w, c) + word(c, halo(c, w + 6));
      const wing = prim.map((t, i) => p(t.d, 'url(#no27w)', 8, K) + ln(t.side(-.25, .55, .9), NL, 6)).join('') + cov.map(t => p(t.d, 'url(#no27o)', 8, K) + ln(t.side(-.25, .5, .9), OH, 5)).join('');
      const r = rnd(27);
      const twigs = range(46, i => { const x = 10 + r() * 480, y = 366 + r() * 146, l = 50 + r() * 60, a = (r() - .5) * 38; return g(`translate(${n1(x)} ${n1(y)}) rotate(${n1(a)})`, ln(`M${n1(-l / 2)},0 q${n1(l / 2)},${n1(-8 + r() * 16)} ${n1(l)},0`, [OD, '#7C2A14', OL, '#C9552F'][i % 4], 7)); });
      return `<defs>${lin('no27w', [[0, ND], [.5, N], [1, NL]])}${lin('no27o', [[0, OL], [.55, O], [1, OD]])}${lin('no27c', [[0, CL], [.6, C], [1, CD]])}${lin('no27y', [[0, YL], [.5, Y], [1, YD]], 'x1="0" y1="0" x2="1" y2="0"')}${lin('no27s', [[0, '#8A3018'], [1, '#4A150A']])}${lin('no27b', [[0, NL], [.5, N], [1, ND]])}${lin('no27t', [[0, CL], [.55, C], [1, YL]])}<path id="no27n" d="M4,452 Q250,492 496,452"/></defs>` + sil(all, K)
        + both(wing)
        + p(BODY, 'url(#no27c)', 9, K) + clip('no27d', BODY, range(5, q => range(9, i => ln(`M${146 + i * 26 + (q % 2) * 13},${250 + q * 22} q9,14 18,0`, CD, 4.5))))
        + p('M160,120 L200,50 L262,46 L300,120 L268,250 L186,214 Z', K) + p(NK.d, 'url(#no27c)', 9, K) + ln(NK.side(.55, .12, .85), CD, 7) + p('M190,214 C206,250 250,266 292,240 C296,300 210,320 176,252 Z', C)
        + ln('M212,8 C196,-8 176,-12 160,-8 M196,22 C178,12 160,14 146,22', K, 15) + ln('M212,8 C196,-8 176,-12 160,-8 M196,22 C178,12 160,14 146,22', C, 6)
        + p(BU, 'url(#no27y)', 9, K) + p('M272,96 C286,146 282,204 262,254 C300,200 318,140 322,92 C310,82 286,82 272,96 Z', O, 6, K) + ln('M306,104 C302,146 292,182 280,212', OH, 5) + ln('M264,60 C278,50 300,52 314,64', YL, 6)
        + dot(262, 52, 15, W2, 6, K) + dot(265, 54, 6.5, K) + dot(263, 51, 2.2, W2)
        + range(3, i => p(`M${[254, 282, 266][i]},${[280, 286, 312][i]} c8,10 10,14 10,18 a10,10 0 0 1 -20,0 c0,-4 2,-8 10,-18 Z`, '#C3170F', 5, K))
        + chick(148, 344, .7, 1) + chick(74, 326, 1.02, 1) + chick(424, 326, 1.02, -1)
        + p(NEST, 'url(#no27s)', 10, K) + clip('no27z', NEST, twigs) + p(NEST, 'none', 10, K)
        + p(BS, 'url(#no27b)', 9, K) + text(250, 546, 35, C, FN, 'NEW ORLEANS', fit(196))
        + word(K, halo(K, 27), 7) + word(K, halo(K, 23)) + word('url(#no27t)')
        + box(-96, -64, 692, 652); } };

  // ---------- Sevilla: the orange as a Feria lantern ----------
  out['sevilla_naranjas_2027.png'] = { colors: ['#F28C00', '#1E6B3A'],
    about: "During the April fair the fairground in Seville is lit by thousands of bulbs inside paper lanterns, the farolillos. The 2027 crest hangs one in the door of a caseta, one of the tents where people eat and dance until morning. This lantern is an orange, with two leaves and the dimples of the peel. More than forty thousand bitter-orange trees grow in the city, and nobody eats the fruit off the branch. It goes into marmalade. The club was founded in 1871, when the fair was already twenty-four years old.",
    svg: () => { const O = '#F28C00', OL = '#FFB53A', OH = '#FFE7A6', OD = '#B85300', G = '#1E6B3A', GL = '#3E9C5D', GH = '#9BDCAE', GD = '#0E4022', K = '#08210F', C = '#FFF8E6', CD = '#E4D7B4', W = '#FFFFFF', FN = 'Elephant';
      const SH = 'M20,8 Q250,-28 480,8 V300 C480,430 388,518 250,570 C112,518 20,430 20,300 Z';
      const cx = 250, cy = 318, r = 142;
      const st = range(9, i => { const a = 20 + i * 460 / 9, b = a + 460 / 9; return i % 2 ? '' : p(`M${n1(250 + (a - 250) * .82)},60 L${n1(250 + (b - 250) * .82)},60 L${n1(250 + (b - 250) * 1.12)},600 L${n1(250 + (a - 250) * 1.12)},600 Z`, 'url(#sv27g)'); });
      const PEL = 'M0,-40 H500 V108 ' + range(8, i => `Q${n1(500 - i * 62.5 - 31.25)},156 ${n1(500 - (i + 1) * 62.5)},108 `) + 'Z';
      // a paper concertina: each fold a lens between two latitudes
      const lat = range2(12, i => -78 + i * 156 / 11), pt = a => [r * Math.cos(rad(a)), cy + r * .97 * Math.sin(rad(a))];
      const folds = range2(11, i => { const [w1, y1] = pt(lat[i]), [w2, y2] = pt(lat[i + 1]), m = (y1 + y2) / 2, wm = Math.max(w1, w2) + 5, b1 = w1 * .13, b2 = w2 * .13; return `M${n1(cx - w1)},${n1(y1)} Q${cx},${n1(y1 + b1 * 2)} ${n1(cx + w1)},${n1(y1)} Q${n1(cx + wm + 3)},${n1(m)} ${n1(cx + w2)},${n1(y2)} Q${cx},${n1(y2 + b2 * 2)} ${n1(cx - w2)},${n1(y2)} Q${n1(cx - wm - 3)},${n1(m)} ${n1(cx - w1)},${n1(y1)} Z`; });
      const LAN = folds.map((d, i) => p(d, 'url(#sv27o)', 6, OD) + range(i < 1 || i > 9 ? 0 : 7, k => { const y = (pt(lat[i])[1] + pt(lat[i + 1])[1]) / 2, w = pt(lat[i])[0] * .8, u = (k - 3 + (i % 2) * .5) / 3.5; return dot(cx + w * Math.sin(u * 1.35), y + w * .2 * (1 - u * u), 2.8, OD, 0, 'none', ' opacity=".6"'); })).join('');
      const leaf = (a, s) => g(`translate(250 176) rotate(${a}) scale(${s})`, p('M0,0 C26,-40 88,-52 134,-22 C104,18 44,28 0,0 Z', 'url(#sv27l)', 8, K), ln('M10,-2 C44,-16 84,-24 116,-20', GH, 4.5), ln('M46,-14 l10,-16 M46,-14 l14,12 M78,-20 l10,-12 M78,-20 l12,10', GH, 3.5));
      const word = (f, e = '', dy = 0) => g(`translate(0 ${dy})`, onPath('sv27n', 76, f, FN, 'SEVILLA', 384, e));
      const bulb = (x, y) => ln(`M${x},${y - 14} v8`, K, 9) + dot(x, y + 6, 11, OH, 5.5, K) + dot(x - 3, y + 3, 3, W);
      const all = (c, w) => p(SH, c, w, c);
      return `<defs>${lin('sv27g', [[0, GL], [.5, G], [1, GD]])}${lin('sv27p', [[0, GL], [.45, G], [1, GD]])}${lin('sv27l', [[0, GL], [1, GD]])}<radialGradient id="sv27o" gradientUnits="userSpaceOnUse" cx="222" cy="290" r="176"><stop offset="0" stop-color="${OH}"/><stop offset=".3" stop-color="${OL}"/><stop offset=".68" stop-color="${O}"/><stop offset="1" stop-color="${OD}"/></radialGradient><radialGradient id="sv27h" cx=".5" cy=".5" r=".5"><stop offset=".7" stop-color="${OH}" stop-opacity=".95"/><stop offset="1" stop-color="${OH}" stop-opacity="0"/></radialGradient><path id="sv27n" d="M46,76 Q250,44 454,76"/></defs>` + sil(all, K)
        + clip('sv27s', SH, p('M0,-40 H500 V600 H0 Z', C) + st + range(9, i => { const a = 20 + (i + 1) * 460 / 9; return ln(`M${n1(250 + (a - 250) * .82)},60 L${n1(250 + (a - 250) * 1.12)},600`, i % 2 ? CD : K, i % 2 ? 0 : 3); }) + dot(cx, cy, 196, 'url(#sv27h)')
          + ln('M14,150 Q120,250 250,146 Q380,250 486,150', K, 0)
          + p(PEL, GD, 9, K, ' transform="translate(0 9)"') + p(PEL, 'url(#sv27p)', 9, K) + ln('M500,96 ' + range(8, i => `Q${n1(500 - i * 62.5 - 31.25)},142 ${n1(500 - (i + 1) * 62.5)},96 `), OL, 6))
        + ln('M250,140 V186', K, 16) + ln('M250,140 V186', OL, 6)
        + LAN + p(`M${cx - 142},${cy} A142,138 0 1 0 ${cx + 142},${cy} A142,138 0 1 0 ${cx - 142},${cy} Z`, 'none', 0) 
        + leaf(-14, .98) + g('translate(500 0) scale(-1 1)', leaf(-14, .98))
        + p('M214,172 H286 L294,192 C270,202 230,202 206,192 Z', 'url(#sv27p)', 8, K) + p('M208,446 C232,456 268,456 292,446 L284,470 H216 Z', 'url(#sv27p)', 8, K)
        + ln('M228,472 V500 M250,474 V512 M272,472 V500', K, 13) + ln('M228,472 V500 M250,474 V512 M272,472 V500', OL, 5)
        + p(SH, 'none', 13, K) + p(SH, 'none', 5, OL)
        + word(K, halo(K, 22), 5) + word(K, halo(K, 18)) + word('url(#sv27t)') + lin('sv27t', [[0, W], [.5, C], [1, OH]])
        + text(140, 476, 50, C, FN, '18', halo(K, 15)) + text(360, 476, 50, C, FN, '71', halo(K, 15))
        + box(-6, -40, 512, 636); } };

  // ---------- the 2027 All-Star Game, Suva: a tabua ----------
  out['allstar_2027.png'] = { colors: ['#F3C873', '#7A3B1A', '#A3203A', '#FFFFFF'],
    about: "In Fiji a serious request comes with a tabua, the polished tooth of a sperm whale on a cord of braided coconut fiber. One is presented to ask, to apologize, to make peace or to honor a guest, and it still happens at weddings and funerals. They are not sold, and very few may leave the country. There is one on the twenty-cent coin. Suva hosted the All-Star Game for the first time in 2027, and this is how it asked everyone to come. The triangles around the name are in the manner of masi, the stenciled bark cloth. The tooth is only a drawing, so it can travel.",
    svg: () => { const A = '#EFBE62', AL = '#FFE3A0', AH = '#FFF8E2', AD = '#B9782A', AX = '#6E3F12', B = '#8A4A22', BL = '#D59A5C', BD = '#4A220C', R = '#A3203A', RL = '#D64A5E', RD = '#5F0D20', K = '#1E0B08', C = '#FFF9EA', W = '#FFFFFF', FN = 'Berlin Sans FB" font-weight="700';
      const TT = tube([[-6, 208], [22, 330], [120, 424], [262, 452], [404, 398], [492, 276], [506, 176]], [122, 158, 172, 172, 150, 96, 30]);
      const cordP = [[0, 236], [4, 120], [70, 6], [186, -56], [310, -56], [426, 4], [494, 110], [500, 226]];
      const CD = tube(cordP, [34, 34, 34, 34]);
      const IN = 'M0,236 C-6,40 120,-58 250,-58 C380,-58 510,40 500,226 C470,330 380,384 260,384 C130,384 30,330 0,236 Z';
      const tail = (x, y, s) => g(`translate(${x} ${y}) scale(${s} 1)`, range2(3, i => { const t = tube([[0, 0], [-16 + i * 16, 40], [-26 + i * 24, 84 - (i % 2) * -10]], [13, 12, 9]); return p(t.d, i % 2 ? BL : B, 6, K); }).join(''));
      const word = (id, s, t, w, f, e = '', dy = 0) => g(`translate(0 ${dy})`, onPath(id, s, f, FN, t, w, e));
      const all = (c, w) => p(TT.d, c, w, c) + p(CD.d, c, w, c) + p(IN, c, w, c);
      const N1 = 60, braid = range(N1, i => { const t = (i + .5) / N1; return ln(CD.rib(t, i % 2 ? -.95 : .95, i % 2 ? .3 : -.3, .022), i % 2 ? BL : '#F0C48C', 7); });
      const tri = range(30, i => { const a = 176 + i * 188 / 29; const q = (rr, d) => [250 + 218 * rr * Math.cos(rad(a + d)), 172 + 196 * rr * Math.sin(rad(a + d))]; return p(`M${P(q(1, -3))} L${P(q(1, 3))} L${P(q(.86, 0))} Z`, i % 2 ? C : AL); });
      return `<defs>${lin('su27r', [[0, RL], [.45, R], [1, RD]])}<linearGradient id="su27a" gradientUnits="userSpaceOnUse" x1="180" y1="300" x2="230" y2="540"><stop offset="0" stop-color="${AH}"/><stop offset=".35" stop-color="${AL}"/><stop offset=".68" stop-color="${A}"/><stop offset="1" stop-color="${AD}"/></linearGradient>${lin('su27c', [[0, W], [.55, C], [1, AL]])}<path id="su27n" d="M22,352 C70,462 180,494 274,480 C370,466 440,408 474,322"/></defs>` + sil(all, K)
        + p(IN, 'url(#su27r)', 9, K) + clip('su27i', IN, range(24, i => p(`M250,220 L${P(at(250, 220, 420, i * 15))} L${P(at(250, 220, 420, i * 15 + 6))} Z`, RL, 0, 'none', ' opacity=".35"'))) + tri
        + p(CD.d, BD, 9, K) + braid + p(CD.d, 'none', 9, K)
        + p(TT.d, 'url(#su27a)', 11, K) + clip('su27t', TT.d, range(5, i => ln(TT.side(-.86 + i * .1, .03, .97 - i * .08), i % 2 ? AX : AD, 4, ' opacity=".45"')) + ln(TT.side(.72, .06, .9), W, 9, ' opacity=".9"') + ln(TT.rib(.035, -1, 1), AX, 6) + ln(TT.rib(.06, -1, 1), AD, 5))
        + p(TT.d, 'none', 11, K) + dot(4, 246, 13, K) + dot(501, 224, 8, K)
        + text(250, 212, 150, K, FN, 'SUVA', fit(330) + halo(K, 24)) + text(250, 206, 150, 'url(#su27c)', FN, 'SUVA', fit(330))
        + text(250, 284, 70, AL, FN, '2027', fit(176) + halo(K, 14))
        + word('su27n', 84, 'ALL-STAR GAME', 552, W, halo(W, 12)) + word('su27n', 84, 'ALL-STAR GAME', 552, RD)
        + box(-92, -100, 664, 660); } };

  return out;
};
