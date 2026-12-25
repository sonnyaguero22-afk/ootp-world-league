// Three redesigns that slipped through: Albuquerque (2014), Las Vegas (2017) and El Paso (2018).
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

  // ---------- Albuquerque: the roadrunner's track, a crossroads with claws ----------
  out['albuquerque_roadrunners_2014.png'] = { colors: ['#0F8C8C', '#C4341D', '#F4E3C3'],
    about: "A roadrunner has two toes in front and two behind, so its footprint is an X, the same from either end, and nobody can tell from it which way the bird went. In Pueblo tradition that is the use of it: evil spirits cannot follow. Here the toes are roads. Route 66 came through Albuquerque along Fourth Street in 1926 and was moved to Central Avenue in 1937, so downtown there is a corner where Route 66 meets Route 66. The club's name hangs over the middle like a street sign, which is no help either.",
    svg: () => { const T = '#0F8C8C', TL = '#3FBDB6', TH = '#A5E6DC', TD = '#075456', TX = '#04393C', R = '#C4341D', RL = '#E8604A', RD = '#8A1C0E', C = '#F4E3C3', CL = '#FFF7E4', CD = '#DDBD8A', CX = '#B98F58', K = '#0B1D20', FN = 'Britannic Bold, Britannic, Rockwell, serif', CX0 = 250, CY0 = 240;
      const W = [84, 108, 92, 108, 86, 100, 76, 82, 50];
      const TOES = [[[250, 250], [320, 172], [390, 82], [438, -34]], [[250, 250], [182, 176], [112, 92], [56, -16]], [[250, 230], [316, 306], [388, 382], [452, 480]], [[250, 230], [186, 308], [116, 392], [62, 498]]].map(q => tube(q, W));
      const claw = t => { const a = t.at(.965, 0), b = t.at(.86, 0), l = Math.hypot(a[0] - b[0], a[1] - b[1]), u = [(a[0] - b[0]) / l, (a[1] - b[1]) / l], s = a[0] > 250 ? 1 : -1, v = [-u[1], u[0]], sg = v[0] * s > 0 ? 1 : -1, q = (f, o) => P([a[0] + u[0] * f + v[0] * o * sg, a[1] + u[1] * f + v[1] * o * sg]);
        return { d: `M${q(-14, -27)} C${q(28, -34)} ${q(74, -22)} ${q(98, 34)} C${q(62, 18)} ${q(28, 24)} ${q(-14, 27)} Z`, h: `M${q(16, -14)} C${q(38, -16)} ${q(58, -6)} ${q(72, 8)}` }; };
      const CL4 = TOES.map(claw), Q = 206;
      const PL = 'M-22,176 H522 Q544,176 544,198 V300 Q544,322 522,322 H-22 Q-44,322 -44,300 V198 Q-44,176 -22,176 Z';
      const all = (c, w) => dot(CX0, CY0, Q, c, w, c) + TOES.map((t, i) => p(t.d, c, w, c) + p(CL4[i].d, c, w, c)).join('') + p(PL, c, w, c);
      const nm = (f, e = '', dy = 0) => text(250, 262 + dy, 96, f, FN, 'ROADRUNNERS', fit(530) + e);
      const toe = (t, i) => p(t.d, 'url(#abq14t)', 10, K) + clip('abq14c' + i, t.d, ln(t.side(.98), TD, 26) + ln(t.side(-.94, .1, .97), TL, 9)
          + [.36, .55, .74].map(q => ln(t.rib(q, -1.1, 1.1, .03), TX, 8) + ln(t.rib(q + .022, -.8, .4, .03), TH, 4)).join('')
          + [[.26, .33], [.41, .51], [.6, .7], [.79, .88]].map(([a, b]) => ln(t.side(0, a, b), K, 21) + ln(t.side(0, a, b), CL, 12)).join('')) + p(t.d, 'none', 10, K);
      return `<defs>${lin('abq14t', [[0, '#1BA39F'], [.5, T], [1, '#0A7374']])}${lin('abq14r', [[0, RL], [.3, R], [1, RD]])}${lin('abq14k', [[0, '#E9C58E'], [1, '#B98F58']])}${lin('abq14s', [[0, CL], [.5, C], [1, CD]])}</defs>` + box(-72, -150, 644, 760) + sil(all, K, CL)
        + dot(CX0, CY0, Q, 'url(#abq14s)', 10, K) + clip('abq14d', `M${CX0 - Q},${CY0} a${Q},${Q} 0 1 1 ${2 * Q},0 a${Q},${Q} 0 1 1 ${-2 * Q},0 Z`,
          // wind ripples in the sand, and the shade the track is pressed into
          range(17, j => { const y = 40 + j * 26; return ln(`M40,${y} C110,${y - 20} 170,${y + 16} 250,${y} S400,${y - 18} 470,${y + 6}`, CX, 5, ' opacity=".7"') + ln(`M40,${y + 7} C110,${y - 13} 170,${y + 23} 250,${y + 7} S400,${y - 11} 470,${y + 13}`, CL, 4); })
          + g('translate(8 12)', TOES.map(t => p(t.d, '#7A5426', 14, '#7A5426', ' opacity=".55"')).join('')))
        + dot(CX0, CY0, Q, 'none', 10, K)
        + CL4.map(c => p(c.d, 'url(#abq14k)', 10, K) + ln(c.h, CL, 6)).join('') + TOES.map(toe).join('')
        + p(PL, 'url(#abq14r)', 11, K) + p('M-18,190 H518 Q530,190 530,202 V296 Q530,308 518,308 H-18 Q-30,308 -30,296 V202 Q-30,190 -18,190 Z', 'none', 5, CL)
        + nm(RD, halo(K, 14), 5) + nm(K, halo(K, 12)) + nm(CL) + text(250, 299, 34, C, FN, 'ALBUQUERQUE', fit(270)); } };

  // ---------- Las Vegas: a hand of five cards over a chip ----------
  out['las_vegas_high_rollers_2017.png'] = { colors: ['#7A1E5C', '#F5B21A', '#1B1220'],
    about: "Five letters, five cards. The state of Nevada made open gambling legal on March 19, 1931, and the first licenses in Las Vegas were given out within weeks. The best hand in poker, a royal flush, turns up once in 649,740 deals. This is not one: only the A is a real card, and it is the one the club has printed in plum. All five are diamonds, that being the suit a baseball club would want. The chip underneath is the stake. In 1998 the club came in with a die; it has since taken a seat at another table.",
    svg: () => { const V = '#7A1E5C', VL = '#B23F8C', VH = '#E79ACB', VD = '#4A0E38', Y = '#F5B21A', YL = '#FFE28A', YD = '#B8740C', K = '#1B1220', W = '#FFF9EC', WD = '#E6D3BC', FN = 'Broadway, Rockwell, serif', PX = 250, PY = 566;
      const w = 172, h = 300, top = -528, card = `M${-w / 2 + 18},${top} H${w / 2 - 18} Q${w / 2},${top} ${w / 2},${top + 18} V${top + h - 18} Q${w / 2},${top + h} ${w / 2 - 18},${top + h} H${-w / 2 + 18} Q${-w / 2},${top + h} ${-w / 2},${top + h - 18} V${top + 18} Q${-w / 2},${top} ${-w / 2 + 18},${top} Z`;
      const AN = [-44, -22, 0, 22, 44], L = 'VEGAS'.split('');
      const at0 = (a, s) => g(`translate(${PX} ${PY}) rotate(${a})`, s);
      const dia = (x, y, r, f, sw = 0, s = 'none') => p(`M${x},${y - r} Q${x + r * .28},${y - r * .3} ${x + r * .78},${y} Q${x + r * .28},${y + r * .3} ${x},${y + r} Q${x - r * .28},${y + r * .3} ${x - r * .78},${y} Q${x - r * .28},${y - r * .3} ${x},${y - r} Z`, f, sw, s);
      const one = (a, i) => { const ace = i === 3, ink = ace ? 'url(#lv17y)' : 'url(#lv17v)', big = (f, e = '', dy = 0, dx = 0) => text((i === 4 ? 0 : -9) + dx, top + 190 + dy, 186, f, FN, L[i], fit({ V: 112, E: 94, G: 112, A: 118, S: 96 }[L[i]]) + e);
        return at0(a, p(card, ace ? 'url(#lv17v)' : 'url(#lv17w)', 9, K) + clip('lv17c' + i, card, p(`M${w / 2 - 16},${top} h30 v300 h-30 Z`, ace ? VD : WD, 0, 'none', ' opacity=".6"'))
          + p(`M${-w / 2 + 20},${top + 11} H${w / 2 - 20} Q${w / 2 - 11},${top + 11} ${w / 2 - 11},${top + 20} V${top + h} H${-w / 2 + 11} V${top + 20} Q${-w / 2 + 11},${top + 11} ${-w / 2 + 20},${top + 11} Z`, 'none', 3.5, ace ? Y : V)
          + dia(-w / 2 + 32, top + 38, 18, ace ? Y : V) + dia(w / 2 - 32, top + 38, 18, ace ? Y : V)
          + big(ace ? K : Y, halo(ace ? K : Y, 5), 4, 4) + (ace ? '' : big(W, halo(W, 3))) + big(ink, ace ? halo(K, 9) : '')
          + p(card, 'none', 9, K)); };
      const HX = 250, HY = 410, HR = 150;
      const word = (f, e = '', dy = 0) => onPath('lv17a', 116, f, FN, 'HIGH ROLLERS', 650, ' word-spacing="22"' + e + (dy ? ` transform="translate(0 ${dy})"` : ''));
      const all = (c, q) => AN.map(a => at0(a, p(card, c, q, c))).join('') + dot(HX, HY, HR, c, q, c) + word(c, halo(c, q + 26));
      const chip = dot(HX, HY, HR, 'url(#lv17v)', 9, K) + clip('lv17h', `M${HX - HR},${HY} a${HR},${HR} 0 1 1 ${2 * HR},0 a${HR},${HR} 0 1 1 ${-2 * HR},0 Z`, range(8, i => { const a = i * 45 + 22.5; return p(`M${P(at(HX, HY, 104, a - 9))} L${P(at(HX, HY, 152, a - 9))} L${P(at(HX, HY, 152, a + 9))} L${P(at(HX, HY, 104, a + 9))} Z`, W, 6, K); }))
        + dot(HX, HY, HR, 'none', 9, K) + dot(HX, HY, 104, 'url(#lv17y)', 7, K) + dot(HX, HY, 86, V, 5, K) + range(24, i => { const [x, y] = at(HX, HY, 96, i * 15); return dot(x, y, 2.6, K); }) + text(HX, HY - 32, 46, 'url(#lv17y)', FN, '1998', fit(112) + halo(K, 7));
      return `<defs><path id="lv17a" d="M-96,524 Q250,460 596,524"/>${lin('lv17v', [[0, VL], [.5, V], [1, VD]])}${lin('lv17y', [[0, YL], [.5, Y], [1, YD]])}${lin('lv17w', [[0, '#FFFFFF'], [.6, W], [1, WD]])}</defs>` + box(-206, 2, 912, 612) + sil(all, K)
        + AN.map(one).join('') + chip
        + word(K, halo(K, 30), 7) + word(K, halo(K, 26)) + word('url(#lv17y)', halo(VD, 0)); } };

  // ---------- El Paso: the dog in the boot ----------
  out['el_paso_chihuahuas_2018.png'] = { colors: ['#C2512F', '#2B4A57', '#FFFFFF'],
    about: "El Paso calls itself the boot capital of the world. Tony Lama, who had been a cobbler to the soldiers at Fort Bliss, set up on his own there in 1911, and the city has been making cowboy boots by the thousand ever since. This one is cut from rust-colored leather with a slate-blue collar and toe, and the city's name is set into the shaft. The Chihuahua inside is the same dog as before, now heard as well as seen. It has the boot to itself and is telling everybody so. Nobody has asked for it back.",
    svg: () => { const R = '#C2512F', RL = '#E58255', RH = '#F6B78E', RD = '#84301A', RX = '#571C0E', B = '#2B4A57', BL = '#4F7888', BH = '#8DB3C0', BD = '#172C36', K = '#0C171D', W = '#FFFFFF', WD = '#D5DEE1', C = '#F3E3CF', FN = 'Rockwell Extra Bold, Rockwell, serif';
      const HEAD = 'M112,330 C104,250 112,170 140,122 C164,74 232,54 274,92 C288,106 292,120 304,130 C326,134 348,138 364,142 C386,146 390,172 370,180 C346,188 318,190 290,190 L286,206 C300,222 320,230 338,234 C352,240 344,262 328,264 C304,268 282,266 266,264 C262,284 266,300 270,330 Z';
      const E1 = 'M136,150 C84,104 38,20 44,-70 C120,-54 196,6 214,84 C200,122 170,148 136,150 Z', E1I = 'M142,126 C106,90 72,26 70,-34 C122,-14 168,32 184,84 C178,104 164,120 142,126 Z';
      const E2 = 'M216,92 C204,20 226,-50 270,-92 C308,-40 314,40 282,108 Z', E2I = 'M240,74 C234,20 246,-24 268,-54 C288,-14 290,40 272,88 Z';
      const BOOT = 'M84,262 C110,272 150,300 184,320 C218,300 258,272 290,262 C288,340 284,386 296,420 C312,452 372,456 432,476 C500,498 548,526 562,552 L320,560 C276,560 250,528 216,524 H96 C106,460 98,370 84,262 Z';
      const SOLE = 'M88,518 H220 C254,520 282,552 322,552 H560 C576,554 574,576 556,578 H318 C268,578 246,552 222,546 L198,620 H112 Z';
      const all = (c, w) => [HEAD, E1, E2, BOOT, SOLE].map(d => p(d, c, w, c)).join('') + nm(c, halo(c, w + 22));
      const nm = (f, e = '', dy = 0) => onPath('elp18a', 100, f, FN, 'CHIHUAHUAS', 560, e + (dy ? ` transform="translate(0 ${dy})"` : ''));
      const paw = x => p(`M${x - 26},${262} C${x - 30},${300} ${x - 32},${326} ${x - 22},${336} C${x - 8},${346} ${x + 14},${346} ${x + 24},${334} C${x + 32},${322} ${x + 28},${296} ${x + 24},${262} Z`, 'url(#elp18w)', 9, K) + ln(`M${x - 8},${322} v14 M${x + 8},${322} v14`, K, 5);
      const st = (d, c = W) => ln(d, c, 4, ' stroke-dasharray="9 8"');
      return `<defs><path id="elp18a" d="M0,728 Q290,688 580,728"/>${lin('elp18r', [[0, RL], [.45, R], [1, RD]])}${lin('elp18b', [[0, BL], [.5, B], [1, BD]])}${lin('elp18w', [[0, W], [.6, W], [1, WD]])}${lin('elp18e', [[0, RH], [1, R]])}</defs>` + box(-26, -122, 632, 896) + sil(all, K)
        + p(E2, 'url(#elp18b)', 10, K) + p(E2I, 'url(#elp18e)', 6, K)
        + p(HEAD, 'url(#elp18b)', 10, K)
        + clip('elp18h', HEAD, p('M210,340 C206,290 214,256 236,228 C256,212 276,204 292,200 L380,200 V340 Z', 'url(#elp18w)') + p('M298,126 C286,150 280,172 288,206 L400,206 V120 Z', 'url(#elp18w)') + p('M268,196 C250,186 226,190 216,210 C222,232 246,236 262,226 C278,220 284,208 268,196 Z', RL) + p('M236,72 C256,74 276,92 290,122 L306,132 L300,160 C280,130 262,98 236,72 Z', W) + ln('M128,200 C120,240 118,280 122,320', BL, 9))
        // the bark
        + p('M280,190 C312,190 344,186 368,180 C364,202 354,222 342,236 C318,232 296,222 284,207 Z', RX, 7, K) + p('M298,215 C308,202 332,206 344,226 L340,234 C324,232 308,225 298,215 Z', '#EE8A7C') + p('M342,186 L351,206 L360,182 Z M318,190 L325,203 L332,188 Z M330,231 L337,214 L343,234 Z', W, 3, K)
        + p(HEAD, 'none', 10, K)
        + p('M352,138 C372,134 392,146 388,164 C380,174 362,172 354,160 C350,152 348,144 352,138 Z', K, 4, K) + ln('M362,146 C370,145 376,148 379,153', '#8DA0A8', 5)
        // eye and brow
        + dot(250, 144, 25, C, 8, K) + dot(256, 146, 16, K) + dot(262, 139, 5.5, W) + dot(251, 153, 3, W) + p('M218,126 C234,108 262,110 282,140 C262,132 238,128 218,126 Z', K, 4, K) + p('M222,98 C236,88 256,94 266,112 C250,110 234,108 222,98 Z', RL, 5, K)
        + p(E1, 'url(#elp18b)', 10, K) + ln('M62,-46 C66,20 96,84 134,124', BH, 7) + p(E1I, 'url(#elp18e)', 7, K) + ln('M92,8 C106,50 126,84 150,106 M112,14 C128,46 146,70 164,88', RD, 5)
        // the boot
        + p(SOLE, BD, 10, K) + ln('M104,554 H210 M109,576 H203 M114,598 H196', BL, 5) + ln('M326,565 H554', BH, 5)
        + p(BOOT, 'url(#elp18r)', 10, K)
        + clip('elp18t', BOOT, p('M60,250 V300 C110,304 150,334 184,356 C218,334 262,304 320,300 V240 Z', 'url(#elp18b)', 8, K) + p('M400,440 C392,480 410,500 398,520 C392,536 396,552 400,570 H580 V440 Z', 'url(#elp18b)', 8, K) + p('M80,470 C130,466 170,490 176,560 H80 Z', 'url(#elp18b)', 8, K)
          + ln('M96,330 C108,400 112,440 112,462', RH, 8) + st('M66,288 C112,292 152,322 184,342 C216,322 258,292 306,288') + st('M388,462 C380,490 398,502 386,524 C382,536 384,548 388,560') + st('M92,456 C142,450 186,478 190,548')
          + ln('M204,496 C236,462 300,462 366,510 C304,534 244,534 204,496 Z', W, 5) + p('M232,497 C254,482 290,482 328,506 C290,516 256,516 232,497 Z', RH, 5, RD) + ln('M428,492 C462,500 498,518 522,538', BH, 7))
        + p(BOOT, 'none', 10, K)
        + p('M112,358 C150,366 162,372 188,384 C214,372 228,366 264,358 C262,400 264,430 258,446 C230,462 208,466 188,474 C168,466 146,460 126,450 C124,420 116,390 112,358 Z', 'url(#elp18b)', 9, K)
        + text(189, 421, 36, W, FN, 'EL', fit(48)) + text(190, 452, 34, W, FN, 'PASO', fit(116))
        + paw(140) + paw(232)
        + nm(K, halo(K, 28), 7) + nm(K, halo(K, 24)) + nm('url(#elp18r)', halo(W, 9)) + nm('url(#elp18r)'); } };

  return out;
};
