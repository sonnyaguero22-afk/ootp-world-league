// 2011: new marks for Rome (the Gladiators), Surabaya and Culiacán, and the All-Star Game in Surabaya.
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

  // ---------- Rome: the griffin helmet of the thraex ----------
  out['rome_gladiators_2011.png'] = { colors: ['#791730', '#A1A9AD', '#FFFFFF'],
    about: "Gladiators came in types, and the crowd knew each one by his kit. The thraex, the Thracian, had a small shield, a short curved sword and the best hat in the arena: a wide-brimmed helmet with a barred visor, and a tall crest that ended in the head of a griffin. The griffin was the companion of Nemesis, the goddess who settled accounts. The 2011 crest is his helmet from the side, on an oval, one of the old shapes of Italian football badges, with the club's maroon and silver in stripes behind it. The city is ROMA and the year, 1871, is in Roman numerals.",
    svg: () => { const M = '#791730', ML = '#A83250', MH = '#D9738A', K = '#1C0409', MD = '#4C0A1C', S = '#A1A9AD', SL = '#CFD6D9', SH = '#F6F9FA', SD = '#6D767B', W = '#FFFFFF', FN = 'Perpetua Titling MT, Felix Titling, serif';
      const oval = (rx, ry, f, w = 0, s = 'none') => `<ellipse cx="250" cy="334" rx="${rx}" ry="${ry}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
      const DOME = 'M116,290 C96,196 138,130 232,120 C322,112 380,160 388,246 C370,264 310,278 250,286 C196,294 136,304 116,290 Z';
      const BRIM = 'M42,322 C40,300 130,268 244,248 C360,230 462,220 472,240 C478,260 392,290 272,308 C154,326 48,340 42,322 Z', UND = 'M42,320 C40,300 130,268 244,248 C360,230 460,218 472,238 L474,252 C480,274 394,306 274,324 C156,342 50,356 44,336 Z';
      const FACE = 'M136,300 L396,262 C420,310 422,376 396,422 C378,450 350,462 320,460 C294,458 274,444 260,426 C232,430 206,428 184,440 C160,452 138,472 108,476 C92,478 86,464 96,454 C124,422 138,370 136,300 Z';
      const VIS = 'M280,290 L392,268 C412,316 412,372 388,412 C372,434 348,446 324,442 C298,438 284,418 278,388 C272,356 274,322 280,290 Z';
      // the crest: a blade along the top of the helmet that rises into the griffin's neck
      const R = tube([[100, 262], [100, 190], [138, 122], [206, 92], [276, 92], [330, 116]], [20, 26, 30, 32, 32, 30]);
      const plume = Array.from({ length: 13 }, (_, i) => { const t = .02 + i * .068, L = 4.4 + 2.8 * Math.sin(Math.PI * Math.min(1, (i + 1.5) / 14)), q = (s, o) => P(R.at(Math.max(0, Math.min(1, t + s)), -o)); return { d: `M${q(0, .9)} L${q(-.012, L * .9)} Q${q(.0, L * 1.12)} ${q(.034, L * 1.1)} Q${q(.07, L * 1.08)} ${q(.07, L * .92)} L${q(.07, .9)} Z`, v: `M${q(.035, 1.6)} L${q(.03, L * .84)}` }; });
      const HEAD = 'M-6,116 C-14,70 -6,34 20,14 C40,-2 68,-2 86,12 C108,12 130,28 132,56 C132,72 122,78 117,68 C112,58 104,55 92,56 L86,58 C98,62 104,70 102,82 C90,88 74,84 66,76 C62,92 70,106 80,120 Z', BEAK = 'M86,12 C108,12 130,28 132,56 C132,72 122,78 117,68 C112,58 104,55 92,56 L70,58 C78,44 80,28 86,12 Z M86,58 C98,62 104,70 102,82 C90,88 74,84 66,76 C68,68 74,60 86,58 Z';
      const EAR = 'M12,34 C0,10 0,-16 12,-42 C34,-26 52,-4 56,14 Z', SPK = 'M-4,60 L-18,74 L-8,96 L-14,116 L20,112 Z';
      const hd = z => g('translate(288 -4) scale(1.02)', z);
      const inn = (c, w) => '<g transform="translate(0 -22)">' + [DOME, UND, FACE, R.d, ...plume.map(q => q.d)].map(d => p(d, c, w, c)).join('') + hd([HEAD, EAR].map(d => p(d, c, w, c)).join('')) + '</g>';
      const sil = (c, w) => oval(206, 252, c, w, c) + inn(c, w);
      const two = d => ln(d, K, 11) + ln(d, SL, 5);
      const bars = range(5, i => two(`M${298 + i * 23},260 C${302 + i * 25},330 ${300 + i * 22},390 ${302 + i * 14},460`)) + range(6, i => two(`M262,${334 + i * 22} C310,${336 + i * 22} 370,${324 + i * 20} 424,${304 + i * 19}`));
      const roma = (f, e = '', dy = 0) => text(250, 528 + dy, 84, f, FN, 'ROMA', ' font-weight="700"' + fit(228) + e);
      return `<defs>${lin('rgs', [[0, SH], [.4, SL], [.75, S], [1, SD]])}${lin('rgb', [[0, SH], [.5, SL], [1, SD]])}${lin('rgt', [[0, W], [.55, SH], [1, SL]])}<clipPath id="rgo"><ellipse cx="250" cy="334" rx="180" ry="226"/></clipPath></defs>` + box(-2, -96, 520, 710)
        + sil(K, 54) + sil(W, 36) + sil(K, 16)
        + oval(206, 252, S, 10, K) + oval(196, 242, 'none', 5, SH) + oval(182, 228, M, 8, K)
        + `<g clip-path="url(#rgo)">` + range(5, i => p(`M${93 + i * 70},90 h34 V560 h-34 Z`, SL) + p(`M${119 + i * 70},90 h8 V560 h-8 Z`, S) + p(`M${127 + i * 70},90 h7 V560 h-7 Z`, MD)) + p('M50,460 Q250,446 450,460 V580 H60 Z', M, 9, K) + ln('M50,472 Q250,458 450,472', ML, 5) + '</g>'
        + roma(K, halo(K, 14), 4) + roma('url(#rgt)') + text(250, 549, 17, SL, FN, 'MDCCCLXXI', ' font-weight="700"' + fit(100))
        // the helmet, clear of the stripes
        + inn(K, 34) + inn(W, 20) + inn(K, 14)
        + '<g transform="translate(0 -22)">' + plume.map((q, i) => p(q.d, i % 2 ? ML : M, 6, K) + ln(q.v, i % 2 ? MH : ML, 5)).join('')
        + p(R.d, S, 8, K) + clip('rgr', R.d, ln(R.side(-.5), SH, 7) + ln(R.side(.8), SD, 9))
        + p(FACE, 'url(#rgs)', 9, K) + clip('rgf', FACE, ln('M158,320 C156,376 142,424 114,462', SH, 10) + ln('M262,430 C244,398 238,350 244,300', SD, 14) + p('M60,280 H440 V292 C300,330 200,346 60,366 Z', K, 0, 'none', ' opacity=".28"'))
        + p(VIS, K, 9, K) + clip('rgv', VIS, bars) + p(VIS, 'none', 10, K) + ln('M290,322 C286,356 290,392 304,414', SH, 4)
        + [[216, 344], [210, 382], [190, 412]].map(([x, y]) => dot(x, y + 8, 7, M, 4, K) + dot(x - 2, y + 6, 2, MH)).join('')
        + p(UND, SD, 9, K) + p(BRIM, 'url(#rgb)', 7, K) + p('M112,300 C150,278 220,262 262,256 C320,248 372,244 392,250 C396,262 330,284 262,294 C190,304 124,312 112,300 Z', SD, 0, 'none', ' opacity=".6"') + ln('M62,322 C60,304 130,270 236,250 C340,230 430,228 452,238', W, 6)
                + p(DOME, 'url(#rgs)', 9, K) + clip('rgd', DOME, ln('M126,250 C124,184 166,138 224,130', SH, 14) + p('M300,90 C352,130 352,190 330,280 H400 V90 Z', SD, 0, 'none', ' opacity=".55"') + ln('M196,262 C186,214 206,170 246,150 C288,168 306,206 300,258', K, 7) + ln('M196,262 C186,214 206,170 246,150 C288,168 306,206 300,258', M, 3))
        + p('M248,182 C262,200 262,216 249,246 C234,216 234,200 248,182 Z M222,216 C234,222 242,234 246,252 C230,250 220,236 222,216 Z M276,214 C264,220 254,234 251,252 C266,248 276,234 276,214 Z', M, 5, K)
        // the griffin
        + hd(p(SPK, ML, 8, K) + p(EAR, S, 8, K) + p('M16,-18 C26,-8 36,2 40,12 L22,22 C14,8 14,-6 16,-18 Z', M) + p(HEAD, 'url(#rgs)', 9, K) + clip('rgh', HEAD, ln('M4,96 C-2,66 8,38 28,24', SH, 10) + ln('M24,118 C38,108 44,96 44,80 M46,122 C56,112 58,102 56,90', SD, 7)) + p(BEAK, SL, 7, K) + ln('M98,24 C110,28 119,38 121,50', W, 6) + p('M70,60 L92,57 L84,62 Z', ML, 4, K) + p('M34,30 L70,42 C64,54 48,54 40,46 Z', ML, 4, K) + ln('M26,24 L76,42', K, 9)) + '</g>'; } };

  // ---------- Surabaya: the whale shark, star back and all, circling the name ----------
  out['surabaya_sharks_2011.png'] = { colors: ['#0B6E6E', '#A7B1B7'],
    about: "Every earlier mark of this club showed a shark that bites. This one is the biggest fish in the sea, and it eats plankton. Whale sharks come close in to the coast at Probolinggo, a couple of hours down the road from Surabaya, in the first months of the year, and people there have a Javanese name for them, geger lintang, which means star back. The 2011 mark looks down on one from the boat as it swims round the name, with its rows of pale spots between pale bars, in the club's teal and silver.",
    svg: () => { const T = '#0B6E6E', TL = '#2B9A97', TH = '#8ADAD2', TD = '#064748', K = '#02211F', S = '#A7B1B7', SL = '#DCE3E6', W = '#FFFFFF', FN = 'Franklin Gothic Heavy, Arial Black';
      const c = (a, r = 188) => at(250, 250, r, a);
      const B = tube([c(82, 196), c(106), c(140), c(176), c(212), c(248), c(284), c(314), c(338, 194)], [20, 44, 72, 96, 116, 130, 142, 150, 138]);
      // the blunt end of the head, square as a shovel
      const e1 = B.at(1, 1), e2 = B.at(1, -1), a0 = B.at(.97, 0), b0 = B.at(1, 0), l0 = Math.hypot(b0[0] - a0[0], b0[1] - a0[1]), ux = (b0[0] - a0[0]) / l0, uy = (b0[1] - a0[1]) / l0;
      const mid = (k, t) => [e1[0] + (e2[0] - e1[0]) * t + ux * k, e1[1] + (e2[1] - e1[1]) * t + uy * k];
      const body = B.d.replace(/ A[\d.]+,[\d.]+ 0 0 0 [-\d.]+,[-\d.]+/, ` C${P(mid(34, 0))} ${P(mid(52, .1))} ${P(mid(54, .32))} L${P(mid(54, .68))} C${P(mid(52, .9))} ${P(mid(34, 1))} ${P(e2)}`);
      const fin = (t, s, l, b, w) => `M${P(B.at(t, s * .8))} Q${P(B.at(t - b * .35, s * (1 + (l - 1) * .72)))} ${P(B.at(t - b, s * l))} Q${P(B.at(t - w * 1.15, s * (1 + (l - 1) * .42)))} ${P(B.at(t - w, s * .8))} Z`;
      const FO = fin(.76, 1, 2.25, .3, .13), FI = fin(.76, -1, 1.95, .22, .13);
      const [tx, ty] = B.at(0, 0), TAIL = 'M-16,-4 C10,-30 22,-66 60,-86 C56,-60 52,-40 44,-26 C40,-10 44,6 60,40 C34,36 6,26 -16,10 Z', tt = `translate(${n1(tx)} ${n1(ty)}) rotate(-6) scale(1.02)`;
      const wd = (fl, e = '', dx = 0, dy = 0) => text(330 + dx, 372 + dy, 124, fl, FN, 'SHARKS', fit(392) + e), sm = (fl, e = '', dy = 0) => text(276, 268 + dy, 42, fl, FN, 'SURABAYA', fit(196) + e);
      const sil = (cc, w) => [body, FO, FI].map(d => p(d, cc, w, cc)).join('') + g(tt, p(TAIL, cc, w, cc)) + wd(cc, halo(cc, w + 8)) + dot(254, 256, 138, cc, w, cc) + `<ellipse cx="300" cy="408" rx="76" ry="26" fill="${cc}" stroke="${cc}" stroke-width="${w}"/>`;
      const row = [-.74, -.44, -.15, .15, .44, .74];
      const spots = range(23, i => { const t = .1 + i * .038; if (t > .93) return ''; const s = .35 + .65 * Math.min(1, t * 1.7); return i % 2 ? row.map(o => { const [x, y] = B.at(t, o); return dot(x, y, (Math.abs(o) > .7 ? 5 : 7) * s, TH); }).join('') : ln(B.rib(t, -.86, .86, .012), TH, 4.6 * s, ' opacity=".85"'); });
      const eye = o => { const [x, y] = B.at(.965, o); return dot(x, y, 11, W, 6, K) + dot(x + ux * 2, y + uy * 2, 4.5, K); };
      const finSpots = ln(`M${P(B.at(.52, -2.2))} L${P(B.at(.46, -1.6))}`, S, 20) + range(5, i => { const [x, y] = B.at(.7 - i * .045, 1.12 + i * .17), [u, v] = B.at(.7 - i * .04, -1.1 - i * .14); return dot(x, y, 5, TH) + dot(u, v, 4.5, TH); });
      return `<defs>${lin('sbw', [[0, W], [.5, W], [.52, SL], [1, S]])}</defs>` + box(-4, -28, 560, 520) + sil(K, 52) + sil(W, 34) + sil(K, 14)
        // the water inside the circle
        + dot(254, 256, 144, TD) + [[196, 206, 70], [268, 196, 84], [222, 306, 60], [330, 300, 70]].map(([x, y, w]) => ln(`M${x - w / 2},${y} q${w / 4},-12 ${w / 2},0 t${w / 2},0`, T, 7)).join('')
        + p(FO, T, 9, K) + p(FI, T, 9, K) + clip('sbf', FO + ' ' + FI, finSpots) + g(tt, p(TAIL, T, 9, K), ln('M2,-6 C20,-24 30,-48 48,-66', TL, 7), ln('M2,8 C18,18 32,24 44,28', TD, 7))
        + p(body, T, 10, K) + clip('sbb', body, ln(B.side(.98), S, 24) + ln(B.side(.84), SL, 5) + ln(B.side(-.98), TD, 26) + p(`M${P(mid(-6, -.1))} L${P(mid(-6, 1.1))} L${P(mid(80, 1.1))} L${P(mid(80, -.1))} Z`, TL, 0, 'none', ' opacity=".5"') + ln(B.side(.3, 0, .9), TD, 4) + ln(B.side(-.3, 0, .9), TD, 4) + ln(B.side(0, 0, .8), TL, 9) + spots + range(16, i => { const [x, y] = mid(12 + (i % 2) * 14, .16 + i * .0453); return dot(x, y, 3.6, TH); }) + ln(`M${P(mid(38, .1))} Q${P(mid(46, .5))} ${P(mid(38, .9))}`, K, 7))
        + p(`M${P(B.at(.5, .16))} Q${P(B.at(.43, .62))} ${P(B.at(.35, .2))} Q${P(B.at(.42, -.12))} ${P(B.at(.5, .16))} Z`, S, 6, K) + eye(.9) + eye(-.9)
        + sm(K, halo(K, 16), 3) + sm(S) + wd(K, halo(K, 26), 0, 6) + wd(K, halo(K, 24)) + wd(T, halo(T, 9), 0, 4) + wd('url(#sbw)'); } };

  // ---------- Culiacán: a script across a ripe tomato, with a truss for the tail ----------
  out['culiacan_tomateros_2011.png'] = { colors: ['#C8231C', '#2E7D32', '#FFFFFF'],
    about: "One tomato, ripe, and a name written across it in the grower's own hand. The first mark cut the tomato open and put it in a tuba. In 2011 it is whole again, ribbed and still wet, and the stroke under the name is the vine it came off, with the next few hanging from the end and CULIACÁN along the stem. Sinaloa grows about a third of Mexico's tomatoes, for the table, for the cannery and for export. The people who grow them are tomateros.",
    svg: () => { const R = '#C8231C', RL = '#EC4F3B', RH = '#FFA58F', RD = '#8E110F', G = '#2E7D32', GL = '#59B04E', GH = '#A9DD84', GD = '#17501F', K = '#1D0605', W = '#FFFFFF', C = '#FFF3E2', FN = 'Forte, Brush Script MT, cursive', FC = 'Franklin Gothic Demi Cond, Arial Narrow, sans-serif';
      const TOM = 'M250,58 C286,30 342,34 380,62 C432,86 466,142 464,204 C462,284 408,356 330,374 C300,382 274,374 250,378 C226,374 200,382 170,374 C92,356 38,284 36,204 C34,142 68,86 120,62 C158,34 214,30 250,58 Z';
      const LF = 'M0,0 C-8,-26 -34,-42 -62,-40 C-54,-54 -56,-72 -72,-86 C-40,-84 -22,-72 -12,-54 C-14,-76 -4,-98 16,-112 C22,-84 22,-62 12,-46 C32,-58 56,-60 78,-48 C54,-38 34,-20 22,0 Z';
      const sep = (a, l, w, b) => { const q = at(0, 0, l, a), n = [-Math.sin(rad(a)), Math.cos(rad(a))], m = at(0, 0, l * .5, a), k = (o, s) => P([o[0] + n[0] * s, o[1] + n[1] * s]); return { d: `M${k([0, 0], -9)} Q${k(m, b - w)} ${P(q)} Q${k(m, b + w)} ${k([0, 0], 9)} Z`, v: `M0,0 Q${k(m, b)} ${P(at(0, 0, l * .82, a))}` }; };
      const CAL = [[8, 128, 26, -16], [52, 118, 26, 10], [96, 104, 24, -12], [140, 122, 26, 12], [176, 132, 26, 14], [222, 84, 18, -6], [318, 84, 18, 6]].map(q => sep(...q));
      const cal = (t, w = 7) => g(t, CAL.map(q => p(q.d, G, w, K)).join(''), CAL.map(q => ln(q.v, GL, w * .8)).join(''));
      const small = (x, y, s, r) => g(`translate(${x} ${y}) rotate(${r}) scale(${s})`, p('M0,-34 C30,-46 58,-22 56,12 C54,44 30,62 0,60 C-30,62 -54,44 -56,12 C-58,-22 -30,-46 0,-34 Z', R, 9, K), ln('M-38,2 C-38,-14 -28,-24 -16,-26', RH, 9), ln('M42,6 C42,28 28,44 8,48', RD, 10), cal('translate(0 -32) scale(.42)', 16));
      const V = tube([[540, 262], [566, 318], [520, 362], [420, 384], [300, 392], [170, 398], [60, 398], [-14, 372]], [10, 24, 50, 64, 66, 62, 44, 14]);
      const CURL = 'M-14,372 C-46,356 -70,326 -52,304 C-38,288 -14,300 -20,318 C-24,330 -40,328 -40,318';
      const STM = 'M40,404 C24,424 20,440 22,452 M66,402 C78,424 84,436 86,446 M24,396 C-10,404 -26,416 -34,430';
      const FRUIT = [[-36, 462, .72, 12], [90, 480, .78, -8], [26, 500, .92, 3]];
      const wd = (f, e = '', dy = 0) => `<g transform="translate(250 ${300 + dy})"><text font-family="${FN}" font-size="182" fill="${f}" text-anchor="middle"${fit(600)}${e}>Tomateros</text></g>`;
      const leaf = (t, w = 8) => g(t, p(LF, G, w, K), ln('M8,-6 C6,-34 8,-66 14,-90 M4,-22 C-14,-44 -34,-58 -56,-70 M12,-22 C28,-36 44,-42 60,-44', GH, 5));
      const L1 = 'translate(470 386) rotate(128) scale(.92)', STEM = 'M250,76 C246,44 256,16 282,-8';
      const sil = (c, w) => [TOM, V.d].map(d => p(d, c, w, c)).join('') + ln(CURL, c, 12 + w) + ln(STM, c, 10 + w) + wd(c, halo(c, w + 6)) + FRUIT.map(([x, y, s]) => dot(x, y + 10 * s, 56 * s, c, w, c)).join('') + g('translate(250 74)', CAL.map(q => p(q.d, c, w, c)).join('')) + ln(STEM, c, 30 + w) + g(L1, p(LF, c, w / .92, c));
      const drop = (x, y, r) => p(`M${x},${y - r * 2} C${x + r * 1.4},${y - r * .2} ${x + r},${y + r} ${x},${y + r} C${x - r},${y + r} ${x - r * 1.4},${y - r * .2} ${x},${y - r * 2} Z`, '#FFD3C6', 3.5, RD);
      return `<defs><radialGradient id="cut" cx=".34" cy=".26" r=".85"><stop offset="0" stop-color="${RL}"/><stop offset=".5" stop-color="${R}"/><stop offset="1" stop-color="${RD}"/></radialGradient><path id="cuw" d="M100,412 C200,414 330,406 440,392 C470,388 490,382 510,374"/></defs>` + box(-94, -40, 700, 616) + sil(K, 52) + sil(W, 34) + sil(K, 14)
        + p(TOM, 'url(#cut)', 10, K) + clip('cuc', TOM, p('M250,58 C200,120 190,280 250,380 L300,380 C230,280 230,130 250,58 Z', RD, 0, 'none', ' opacity=".55"') + p('M130,56 C60,140 70,280 160,372 L190,376 C100,280 96,150 130,56 Z', RD, 0, 'none', ' opacity=".5"') + p('M372,56 C440,140 430,280 344,372 L374,372 C450,280 452,150 372,56 Z', RD, 0, 'none', ' opacity=".6"') + ln('M68,196 C68,150 92,112 124,94', RH, 16) + ln('M70,232 V236', RH, 14) + ln('M176,130 C164,164 160,190 162,214', RL, 14) + ln('M318,120 C334,150 340,180 338,212', RL, 14))
        + ln(STEM, K, 30) + ln(STEM, G, 16) + ln('M247,60 C247,38 258,16 278,-4', GH, 5) + cal('translate(250 74)') + dot(250, 74, 13, GL, 6, K)
        + drop(104, 160, 8) + drop(410, 150, 9) + drop(430, 186, 6)
        + ln(STM, K, 20) + ln(STM, GL, 9) + ln(CURL, K, 21) + ln(CURL, GL, 9)
        + leaf(L1) + p(V.d, G, 10, K) + clip('cuq', V.d, ln(V.side(.7), GD, 12) + ln(V.side(-.8), GL, 9)) + FRUIT.map(q => small(...q)).join('')
        + onPath('cuw', 46, C, FC, 'CULIACÁN', 300, ' font-weight="700"' + halo(GD, 9))
        + wd(K, halo(K, 30), 7) + wd(K, halo(K, 26)) + wd(RD, halo(RD, 6), 7) + wd(W, halo(W, 5)); } };

  // ---------- The 2011 All-Star Game, Surabaya: the submarine in the middle of town ----------
  out['allstar_2011.png'] = { colors: ['#4F6B3A', '#C5242B', '#1E7FB8', '#F4B82E'],
    about: "Surabaya hosts the 2011 All-Star Game, and there is a submarine parked in the middle of the city. The Pasopati, number 410, was one of twelve boats of its class that the Indonesian navy got from the Soviet Union, and it joined the fleet in December 1962, the year of the campaign for West Irian. It was struck off in 1990, cut into 16 sections, brought into town and put back together on the bank of the Kalimas, where it opened as a museum in 1998. The logo puts it back in the water, with the stars on the hull and Indonesia's red and white flying behind the tower.",
    svg: () => { const G = '#4F6B3A', GL = '#7F9E5C', GH = '#C3D89A', GD = '#2E4322', K = '#0D1710', R = '#C5242B', RL = '#EE5F57', B = '#1E7FB8', BL = '#5DB9E3', BH = '#D3F0FA', BD = '#0F4B78', Y = '#F4B82E', YL = '#FFE694', YD = '#B2720F', W = '#FFFFFF', FN = 'Stencil, Impact, serif', FS = 'Stencil, Impact, serif';
      const HULL = 'M-104,282 C-60,258 10,242 90,236 H420 C516,238 586,268 602,326 C612,378 580,430 530,446 H40 C-20,432 -66,374 -84,338 L-150,320 C-156,306 -136,290 -104,282 Z';
      const SAIL = 'M146,254 L154,176 C156,164 166,158 180,158 H194 L202,96 C204,84 212,78 224,78 H318 C332,78 340,86 343,98 L352,158 H362 C374,160 380,168 382,178 L396,254 Z';
      const PER = 'M250,82 V-16 H242 C234,-16 230,-22 230,-30 V-46 C230,-54 236,-58 244,-58 H270 C280,-58 284,-52 284,-44 V-30 V82 Z', MAST = 'M306,82 V8 H320 V82 Z', POLE = 'M196,160 V-20';
      const FLAG = 'M196,-22 C170,-36 146,-6 112,-22 C96,-30 82,-26 72,-20 V62 C82,56 96,52 112,60 C146,76 170,46 196,60 Z';
      const SCR = 'M-122,322 C-150,330 -166,348 -160,366 C-140,366 -118,352 -110,336 Z';
      const SEA0 = 'M-176,392 C-150,366 -118,366 -96,386 C-78,402 -52,402 -34,386 C-14,368 18,368 38,386 C56,402 82,402 100,386 C120,368 152,368 172,386 C190,402 216,402 234,386 C254,368 286,368 306,386 C324,402 350,402 368,386 C388,368 420,368 440,386 C458,402 484,402 502,386 C522,368 556,362 582,378 C600,350 640,348 650,376 C654,392 642,402 630,396 C640,420 634,440 612,460', SEA = SEA0 + ' L560,568 H-90 L-154,460 C-172,436 -184,410 -176,392 Z';
      const sil = (c, w) => [HULL, SAIL, PER, MAST, FLAG, ].map(d => p(d, c, w, c)).join('') + g(SD, p(SEA, c, w, c)) + ln(POLE, c, 10 + w);
      const arch = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">` + text(80, 376, 122, f, FN, 'ALL', fit(168) + e) + text(398, 376, 122, f, FN, 'STAR', fit(278) + e) + '</g>';
      const ST = star5(212, 334, 46, .46), SD = 'translate(0 26)';
      const nm = (f, e = '', dy = 0) => text(236, 512 + dy, 112, f, FN, 'SURABAYA', fit(600) + e), gm = (f, e = '', dy = 0) => text(236, 562 + dy, 46, f, FN, 'GAME 2011', fit(250) + e);
      const riv = (n, a, b, y) => range(n, i => dot(a + (b - a) * i / (n - 1), y, 3.6, GD));
      return `<defs>${lin('asg', [[0, GH], [.22, GL], [.55, G], [1, GD]])}${lin('ast', [[0, GH], [.3, GL], [1, G]])}${lin('asb', [[0, BL], [.3, B], [1, BD]])}${lin('asy', [[0, YL], [.5, Y], [1, YD]])}</defs>` + box(-206, -88, 892, 714) + sil(K, 56) + sil(W, 38) + sil(K, 16)
        // the flag, the mast and the periscope
        + ln(POLE, K, 16) + ln(POLE, GH, 6) + p(FLAG, W, 9, K) + clip('asf', FLAG, p('M60,-60 H200 V20 C170,6 146,36 112,20 C96,12 82,16 60,24 Z', R) + ln('M184,-10 C166,-18 146,8 112,-6', RL, 7) + ln('M184,48 C166,38 146,62 112,48', '#D9DEDC', 7)) + p(FLAG, 'none', 9, K)
        + p(MAST, G, 8, K) + ln('M312,16 V80', GH, 5) + p(PER, G, 9, K) + ln('M259,-14 V78', GH, 6) + p('M230,-52 H254 V-22 H230 Z', BD, 7, K) + ln('M238,-44 V-32', BH, 6) + ln('M268,-46 H274', GH, 6)
        // the tower
        + p(SAIL, 'url(#ast)', 10, K) + clip('ass', SAIL, p('M318,70 L356,260 H410 V70 Z', GD, 0, 'none', ' opacity=".5"') + ln('M196,158 H350', GD, 7) + ln('M214,96 L206,150 M168,176 L162,246', GH, 7) + riv(9, 176, 366, 244)) + [232, 264, 296].map(x => p(`M${x - 10},94 h20 v18 h-20 Z`, BD, 5, K) + ln(`M${x - 4},99 v7`, BH, 4)).join('')
        + text(272, 228, 72, K, FS, '410', fit(150) + halo(K, 14)) + text(272, 226, 72, W, FS, '410', fit(150))
        // the hull
        + p(SCR, Y, 8, K) + p(HULL, 'url(#asg)', 11, K) + clip('ash', HULL, p('M-160,398 H620 V460 H-160 Z', R) + ln('M-160,398 H620', K, 8) + ln('M-96,292 C-40,266 30,254 100,250 H420 C486,250 544,270 566,298', W, 7, ' opacity=".7"') + riv(9, 40, 500, 262))
        + [[562, 318], [570, 354]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="13" ry="14" fill="${GD}" stroke="${K}" stroke-width="6"/>` + ln(`M${x - 6},${y - 5} q5,-5 11,-2`, GH, 4)).join('')
        + arch(K, halo(K, 20), 4) + arch(K, halo(K, 18)) + arch(YD, '', 4) + arch('url(#asy)') + p(ST, W, 10, K) + clip('ask', ST, range(5, i => p(`M212,334 L${P(at(212, 334, 66, -90 + i * 72))} L${P(at(212, 334, 34, -54 + i * 72))} Z`, R)))
        // the sea
        + g(SD, p(SEA, 'url(#asb)', 11, K) + clip('asw', SEA, ln(SEA0, BH, 24) + [[-104, 500], [540, 504]].map(([x, y]) => ln(`M${x - 34},${y} q17,-16 34,0 t34,0`, BL, 7)).join('')) + p(SEA, 'none', 10, K))
        + nm(K, halo(K, 22), 4) + nm(K, halo(K, 20)) + nm(W) + gm(BD, halo(BD, 10)) + gm(YL); } };
  return out;
};
