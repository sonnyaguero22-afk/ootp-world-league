// 2017: new marks for Hollywood and Jacksonville, and the All-Star Game in Tel Aviv.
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

  // ---------- Hollywood: a strip of film folded into a star ----------
  out['hollywood_stars_2017.png'] = { colors: ['#B01E3A', '#E0B23A'],
    about: "Take one strip of film, fold it five times and there is the star. The 2017 mark is a length of 35 millimetre picture film woven over and under itself, with the sprocket holes down both edges and gold in every frame. The gauge goes back to William Dickson's work for Thomas Edison around 1890, and the studios of Hollywood shot on it for a century: four holes to a frame, sixteen frames to a foot. The script across the front, tail and all, is the kind American ball clubs have always worn.",
    svg: () => { const R = '#B01E3A', RL = '#E2566C', RD = '#6E0F22', Y = '#E0B23A', YL = '#FBE49A', YD = '#9C6E14', K = '#1C0A10', F = '#3A1520', C = '#FFF6E2', FN = 'Magneto', cx = 300, cy = 276, Q = 262, w = 78;
      const V = i => at(cx, cy, Q, -90 + 72 * i), L = Math.hypot(V(2)[0] - V(0)[0], V(2)[1] - V(0)[1]), m = (w / 2) / Math.tan(rad(18));
      // chord i runs from point i to point i + 2, drawn along the x axis from 0 to L, mitred at both ends
      const M = i => { const a = V(i), b = V(i + 2), t = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; return `translate(${P(a)}) rotate(${n1(t)})`; };
      const S0 = -m, S1 = L + m;
      const strip = `M${n1(S0)},${-w / 2} L${n1(m)},${w / 2} H${n1(L - m)} L${n1(S1)},${-w / 2} Z`;
      const half = (i, h) => { const id = `hw17${i}${h}`, x0 = h ? S0 - 5 : L / 2 - 1, x1 = h ? L / 2 + 1 : S1 + 5, pitch = 58;
        const fr = range(11, j => { const x = L / 2 + (j - 5) * pitch; return `<rect x="${n1(x - 24)}" y="-21" width="48" height="42" rx="5" fill="url(#hw17f)"/>` + p(`M${n1(x - 21)},14 L${n1(x + 4)},-18 H${n1(x + 14)} L${n1(x - 11)},14 Z`, '#FFFFFF', 0, 'none', ' opacity=".35"'); });
        const ho = range(52, j => { const x = L / 2 + (j - 25.5) * 14.5; return `<rect x="${n1(x - 4)}" y="-34.5" width="8" height="8.5" rx="2" fill="${C}"/><rect x="${n1(x - 4)}" y="26" width="8" height="8.5" rx="2" fill="${C}"/>`; });
        return `<clipPath id="${id}"><rect x="${n1(x0)}" y="-60" width="${n1(x1 - x0)}" height="120"/></clipPath><g transform="${M(i)}"><g clip-path="url(#${id})">` + p(strip, 'url(#hw17s)', 0) + `<g clip-path="url(#hw17c)">` + fr + ho
          // shadow where it goes under
          + (h ? '' : `<rect x="${n1(L * .618 - 62)}" y="-60" width="20" height="120" fill="${K}" opacity=".45"/><rect x="${n1(L * .618 + 42)}" y="-60" width="20" height="120" fill="${K}" opacity=".45"/>`)
          + p(h ? `M${n1(S0)},${-w / 2} L${n1(m)},${w / 2} L${n1(m + 26)},${w / 2} L${n1(S0 + 90)},${-w / 2} Z` : `M${n1(S1)},${-w / 2} L${n1(L - m)},${w / 2} L${n1(L - m - 20)},${w / 2} L${n1(S1 - 74)},${-w / 2} Z`, h ? '#FFFFFF' : K, 0, 'none', ` opacity="${h ? .16 : .4}"`) + '</g>' + p(strip, 'none', 11, K) + '</g></g>'; };
      const starO = 'M' + range(10, i => (i ? ' L' : '') + P(at(cx, cy, .81 * (Q + w / 2 / Math.sin(rad(18))) * (i % 2 ? .382 : 1), -90 + i * 36))) + ' Z';
      const TAIL = 'M92,404 C200,436 380,434 560,378 C574,374 582,384 572,394 C470,482 240,500 118,462 C92,454 74,424 92,404 Z';
      const nm = (f, e = '', dy = 0) => g(`translate(300 ${360 + dy}) rotate(-7)`, `<text x="0" y="0" font-family="${FN}" font-weight="bold" font-size="190" fill="${f}" text-anchor="middle"${fit(560)}${e}>Stars</text>`);
      const all = (c, sw) => p(starO, c, sw, c) + p(TAIL, c, sw, c) + nm(c, halo(c, sw + 14));
      return `<defs>${lin('hw17s', [[0, '#6B2436'], [.5, F], [1, '#260C14']])}${lin('hw17f', [[0, YL], [.5, Y], [1, '#C08A22']])}${lin('hw17n', [[0, RL], [.45, R], [1, RD]])}${lin('hw17t', [[0, YL], [.6, Y], [1, YD]])}<clipPath id="hw17c"><path d="${strip}"/></clipPath><path id="hw17p" d="M110,440 C220,470 400,466 548,408"/></defs>` + box(-12, -66, 624, 612) + sil(all, K, C)
        + p(starO, R) + g(`translate(${cx} ${cy}) scale(.81) translate(${-cx} ${-cy})`, range(5, i => half(i, 0)) + range(5, i => half(i, 1)))
        + p(TAIL, 'url(#hw17t)', 9, K) + onPath('hw17p', 36, K, 'Gill Sans MT', 'HOLLYWOOD', 380, ' font-weight="900"')
        + nm(K, halo(K, 28), 7) + nm(K, halo(K, 26)) + nm(C, halo(C, 11)) + nm('url(#hw17n)'); } };

  // ---------- Jacksonville: the sun is a sea turtle ----------
  out['jacksonville_suns_2017.png'] = { colors: ['#F7A81B', '#0A5C73', '#FFFFFF'],
    about: "The sun comes up out of the Atlantic at Jacksonville's beaches, and from May to October so do the loggerheads. They crawl up the sand at night to lay their eggs, in 80 to 100 nests on the county's beaches in a usual year, and local volunteers look after them. The 2017 mark makes the two one animal: a sea turtle seen from above, in the club's teal, with the sun for a shell.",
    svg: () => { const Y = '#F7A81B', YL = '#FFD766', YH = '#FFF0B8', O = '#E8741C', OD = '#A8440E', T = '#0A5C73', TL = '#2C93A8', TH = '#7CCBD3', TD = '#063A4A', K = '#052833', W = '#FFFFFF', FN = 'Cooper Black', X = 294, Yc = 226;
      const TR = `translate(${X} ${Yc}) rotate(16)`, mir = d => g('scale(-1 1)', d), both = d => d + mir(d);
      const FF = 'M-78,-118 C-120,-214 -232,-214 -292,-92 C-306,-62 -312,-20 -296,-10 C-282,-2 -270,-26 -252,-48 C-214,-92 -168,-84 -104,-40 Z';
      const HD = 'M-34,-140 C-38,-172 -52,-186 -50,-218 C-48,-254 -24,-276 0,-280 C24,-276 48,-254 50,-218 C52,-186 38,-172 34,-140 Z';
      const TLP = 'M-14,150 L0,204 L14,150 Z';
      const sun = (a, b) => 'M' + range(18, i => { const q = i * 20 - 90; return `${i ? 'L' : ''}${P(at(0, 0, b, q - 10))} L${P(at(0, 0, a, q))} `; }) + 'Z';
      const all = (c, w) => g(TR, both(p(FF, c, w, c)), p(HD, c, w, c), p(TLP, c, w, c), p(sun(192, 152), c, w, c)) + nm(c, halo(c, w + 28), 2) + ct(c, halo(c, w + 12));
      const nm = (f, e = '', dy = 0) => ['S', 'U', 'N', 'S'].map((ch, i) => { const s = [1.1, 1, 1, 1.1][i], x = [96, 230, 372, 506][i], wd = [118, 140, 146, 118][i]; return g(`translate(${x} ${436 + dy}) scale(1 ${s})`, `<text font-family="${FN}" font-size="196" fill="${f}" text-anchor="middle"${fit(wd)}${e}>${ch}</text>`); }).join('');
      const ct = (f, e = '') => text(300, 506, 56, f, FN, 'JACKSONVILLE', fit(450) + e);
      // skin: rounded plates
      const plates = a => a.map(([x, y, rx, ry, r]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${r} ${x} ${y})" fill="${TH}" opacity=".85"/>`).join('');
      // shell plates: a column of five down the middle, five more down each side, out to the rim
      const D = 132, ys = [-132, -84, -28, 28, 84, 132], hw = [18, 40, 44, 44, 40, 18];
      const plate = (d, id) => p(d, 'url(#jx17s)', 9, OD);
      const vert = range(5, i => { const a = ys[i], b = ys[i + 1], my = (a + b) / 2, h = 18; return plate(`M${-h},${a} H${h} L${hw[i] + 4 > 42 ? 46 : 40},${my} L${h},${b} H${-h} L${-(hw[i] + 4 > 42 ? 46 : 40)},${my} Z`); });
      const rim = (y, q) => { const r = rad(q); return [D * Math.cos(r), D * Math.sin(r)]; };
      const mids = [0, 1, 2, 3, 4].map(i => [hw[i] + 4 > 42 ? 46 : 40, (ys[i] + ys[i + 1]) / 2]), ang = [-62, -28, 0, 28, 62];
      const cost = range(4, i => { const a = mids[i], b = mids[i + 1]; return plate(`M${P(a)} L${P(rim(0, ang[i]))} A${D},${D} 0 0 1 ${P(rim(0, ang[i + 1]))} L${P(b)} L18,${ys[i + 1]} Z`); });
      const eye = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="10" ry="14" fill="${W}" stroke="${K}" stroke-width="5" transform="rotate(${x < 0 ? 18 : -18} ${x} ${y})"/>` + dot(x + (x < 0 ? -2 : 2), y - 3, 5.5, K);
      return `<defs>${lin('jx17t', [[0, TL], [.6, T], [1, TD]])}${lin('jx17r', [[0, YL], [1, O]])}<radialGradient id="jx17s" gradientUnits="userSpaceOnUse" cx="-20" cy="-40" r="170"><stop offset="0" stop-color="${YH}"/><stop offset=".4" stop-color="${YL}"/><stop offset=".8" stop-color="${Y}"/><stop offset="1" stop-color="${O}"/></radialGradient>${lin('jx17n', [[0, W], [.55, W], [1, '#CFE9EC']])}</defs>` + box(-20, -66, 640, 602) + sil(all, K, W)
        + g(TR, both(p(FF, 'url(#jx17t)', 9, K) + ln('M-94,-128 C-140,-196 -226,-190 -278,-84', TL, 9) + plates([[-122, -122, 20, 13, 30], [-162, -146, 20, 13, 8], [-206, -140, 19, 12, -26], [-240, -108, 17, 11, -48], [-264, -72, 13, 9, -62], [-150, -110, 14, 9, 10], [-190, -110, 13, 8, -10], [-222, -84, 10, 7, -40]])),
          p(TLP, T, 8, K), p(HD, 'url(#jx17t)', 9, K), plates([[0, -240, 14, 16, 0], [-19, -212, 10, 11, 0], [19, -212, 10, 11, 0], [0, -200, 9, 10, 0], [-13, -262, 6, 8, 40], [13, -262, 6, 8, -40]]), eye(-38, -230), eye(38, -230),
          p(sun(192, 152), 'url(#jx17r)', 9, K), p(sun(172, 146), YL, 0), dot(0, 0, D + 11, O, 8, K), dot(0, 0, D, OD), clip('jx17c', `M${-D},0 A${D},${D} 0 0 1 ${D},0 A${D},${D} 0 0 1 ${-D},0 Z`, vert + cost + mir(cost) + `<path d="M-92,-50 A104,104 0 0 1 -30,-100" fill="none" stroke="${W}" stroke-width="13" stroke-linecap="round" opacity=".8"/>`), dot(0, 0, D, 'none', 7, K))
        + p('M206,322 H254 V424 H206 Z', K) + nm(K, halo(K, 40), 4) + ct(K, halo(K, 20)) + nm(K, halo(K, 22)) + nm('url(#jx17n)') + ct(Y); } };

  // ---------- All-Star Game, Tel Aviv: the surfboard ----------
  out['allstar_2017.png'] = { colors: ['#0FA3B1', '#F2545B', '#FFC83D', '#E9BE84'],
    about: "Tel Aviv hosts the 2017 All-Star Game, and the invitation is written on a surfboard. In 1956 Dorian Paskowitz, a doctor from Texas who would rather have been surfing, brought the first board to the city's beach. Shamai Kanzapolski, a lifeguard everyone called Topsi, took it up, and the two were soon giving lessons. This is a long board of that time, built of balsa wood. Above the line it says משחק הכוכבים, the All-Star Game, and in Hebrew the board is ridden from the nose to the tail.",
    svg: () => { const A = '#0FA3B1', AL = '#5FD3D6', AH = '#C9F3EE', AD = '#08616F', R = '#F2545B', RD = '#B52A38', Y = '#FFC83D', YL = '#FFE693', B = '#E9BE84', BL = '#F8DEB0', BD = '#B9803F', K = '#0B2436', W = '#FFFFFF', X = 300;
      // the board lies along the x axis, nose to the right
      const BR = 'M-292,0 C-292,-62 -262,-92 -190,-102 C-60,-120 130,-112 220,-70 C270,-46 300,-18 306,0 C300,18 270,46 220,70 C130,112 -60,120 -190,102 C-262,92 -292,62 -292,0 Z';
      const TR = 'translate(306 226) rotate(-9)';
      const WV = 'M14,486 C-14,340 6,140 110,48 C180,-14 300,-46 396,-20 C462,-2 498,44 486,104 C462,72 420,66 380,84 C320,112 300,160 330,300 C420,360 520,340 590,300 C604,360 604,430 586,486 C400,512 200,512 14,486 Z';
      const he = (f, e = '', dy = 0) => text(-10, -22 + dy, 88, f, 'Arial Black, Arial', 'משחק הכוכבים', ` font-weight="900" direction="rtl"${fit(440)}` + e);
      const en = (f, e = '', dy = 0) => text(-10, 72 + dy, 78, f, 'Showcard Gothic', 'ALL-STAR GAME', fit(440) + e);
      const ct = (f, e = '', dy = 0) => text(X, 458 + dy, 92, f, 'Showcard Gothic', 'TEL AVIV 2017', fit(500) + e);
      const all = (c, w) => p(WV, c, w, c) + g(TR, p(BR, c, w, c)) + ct(c, halo(c, w));
      return `<defs>${lin('tv17b', [[0, BL], [.5, B], [1, '#D19A57']])}${lin('tv17w', [[0, AL], [.45, A], [1, AD]])}${lin('tv17y', [[0, YL], [1, Y]])}</defs>` + box(-6, -46, 634, 562) + sil(all, K, W)
        + p(WV, 'url(#tv17w)', 10, K) + clip('tv17c', WV, ln('M40,500 C18,350 40,170 132,82 C200,20 310,-10 396,14', AH, 13) + ln('M76,500 C54,360 76,200 156,114 C214,54 300,24 380,40', AL, 11) + ln('M112,500 C94,380 112,230 180,146 C226,90 290,58 356,62', AD, 9, ' opacity=".7"')
          + ln('M330,330 C420,384 520,366 600,326', AH, 11) + ln('M300,356 C410,412 520,396 610,356', AL, 9) + ln('M20,476 C160,500 440,500 590,476', AD, 26, ' opacity=".6"'))
        // foam on the lip
        + [[486, 112, 20], [470, 82, 27], [438, 62, 29], [404, 74, 23], [378, 92, 16]].map(([x, y, r]) => dot(x, y, r, W, 7, K)).join('') + [[486, 112, 18], [470, 82, 25], [438, 62, 27], [404, 74, 21], [378, 92, 14]].map(([x, y, r]) => dot(x, y, r, W)).join('') + dot(448, 74, 10, AH) + dot(478, 102, 8, AH) + dot(414, 82, 6, AH)
        + g(TR, p(BR, K, 8, K, ' transform="translate(0 12)"') + p(BR, 'url(#tv17b)', 10, K) + clip('tv17d', BR, range(9, i => ln(`M-300,${-88 + i * 22 + (i % 2) * 5} C-120,${-96 + i * 22} 60,${-80 + i * 22} 310,${-90 + i * 23}`, BD, 2.5, ' opacity=".55"'))
            + p('M-300,-130 H-262 V130 H-300 Z', R) + p('M-262,-130 H-250 V130 H-262 Z', W) + p('M244,-130 H258 V130 H244 Z', W) + p('M258,-130 H320 V130 H258 Z', R) + p('M-300,-4.5 H310 V4.5 H-300 Z', K) + ln('M-270,-74 C-240,-94 -80,-108 60,-100 C140,-96 200,-76 236,-54', W, 7, ' opacity=".75"')) + p(BR, 'none', 10, K)
          + he(K, halo(K, 18), 4) + he(K, halo(K, 15)) + he(W) + en(K, halo(K, 18), 4) + en(K, halo(K, 15)) + en('url(#tv17y)'))
        + ct(K, halo(K, 26), 7) + ct(K, halo(K, 22)) + ct(W); } };

  return out;
};
