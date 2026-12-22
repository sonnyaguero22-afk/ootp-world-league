// The redesigns due in 1973: Havana's Industriales, Tampa Bay, Toronto, Glasgow, Portland and Peking. Same rules as
// logos/sixties.js: a different archetype each, built on the city's own craft and history, no pinned baseball, no
// shared banner. `data-edge` marks the outline.
module.exports = () => {
  const K = '#111', W = '#fff', out = {};
  const SLAB = 'Rockwell, Rockwell Extra Bold, DejaVu Serif, serif', ROUND = "'Bauhaus 93', DejaVu Sans, sans-serif";
  const SCRIPT = 'Brush Script MT, DejaVu Serif, serif', HAN = 'Microsoft YaHei, WenQuanYi Zen Hei, SimHei, sans-serif';
  const tx = (s, x, y, size, fill, o = {}) => `<text x="${x}" y="${y}" font-family="${o.font || SLAB}" font-weight="${o.weight || 'bold'}" font-size="${size}" fill="${fill}" text-anchor="middle"${o.len ? ` textLength="${o.len}" lengthAdjust="spacingAndGlyphs"` : ''}${o.line ? ` stroke="${o.line}" stroke-width="${o.w || 8}" paint-order="stroke" stroke-linejoin="round"` : ''}>${s}</text>`;
  const flip = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const box = (x0, y0, x1, y1) => `<path data-edge="" d="M${x0},${y0} H${x1} V${y1} H${x0} Z" fill="none" stroke="none"/>`;
  const p = (d, fill, w = 5, stroke = K) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const f = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
  const ln = (d, c, w, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const n1 = v => v.toFixed(1);
  const pol = (cx, cy, r, a) => `${n1(cx + r * Math.cos(a))},${n1(cy + r * Math.sin(a))}`;
  // A point on a cubic curve.
  const cubic = (a, b, c, d, t) => { const u = 1 - t; return [0, 1].map(i => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i]); };
  // Letters drawn as strokes: a font maps a letter to its width (in units) and a path in a box w by h.
  const strokes = (font, s, y, h, gap, unit) => { let at = 0, d = ''; for (const c of s) { if (c === ' ') { at += unit * 0.6; continue; } const [k, g] = font[c], w = k * unit, x = at; d += g(v => n1(x + v * w), v => n1(y + v * h), w, h) + ' '; at += w + gap; } return { d, end: at - gap }; };

  // ---------- Havana: a silkscreen poster ----------
  out['havana_industriales_1973.png'] = { colors: ['#000000', '#FFFFFF'], about: 'Cuba\'s film institute, founded in March 1959, gave its films silkscreened posters in flat, bright inks, and they became some of the best-known graphic art of the revolution. The 1973 crest is printed like one. Its top edge is the saw-toothed factory roof of the 1936 mark, the Morro lighthouse throws its beam in bands of color, and the workers the club is named for stand below, one ballplayer pulled three times in different inks.',
    svg: () => { const B = '#141414', C = '#FBF3E0', R = '#D8283A', O = '#F47A20', Y = '#F9B928', U = '#1B62B5', T = '#35A7A0', P = '#E8578A';
      const E = 'M46,486 V92 L116,148 V92 L186,148 H204 L213,74 H204 V58 H216 V34 Q250,2 284,34 V58 H296 V74 H287 L296,148 H314 L384,92 V148 L454,92 V486 Z';
      const cols = [Y, O, R, P, B, U, T];
      const beams = range(14, i => { const a = Math.PI * (i / 14), b = a + Math.PI / 14 + 0.004; return f(`M250,46 L${pol(250, 46, 620, a)} L${pol(250, 46, 620, b)} Z`, cols[i < 7 ? i : 13 - i]); });
      const dots = range(6, r => range(13 + r * 3, i => { const n = 13 + r * 3, a = Math.PI * (i + 0.5) / n; return `<circle cx="${n1(250 + (74 + r * 21) * Math.cos(a))}" cy="${n1(46 + (74 + r * 21) * Math.sin(a))}" r="${n1(6.6 - r)}" fill="${C}"/>`; }));
      const tower = p('M213,74 H287 L308,262 H192 Z', C, 7, B) + f('M262,74 H287 L308,262 H272 Z', B) + f('M208,122 H262 L265,152 H204 Z', U) + f('M199,196 H269 L272,228 H195 Z', R) + f('M226,96 h12 v14 h-12 Z M222,166 h12 v16 h-12 Z', B)
        + p('M216,34 Q250,2 284,34 V58 H216 Z', Y, 7, B) + ln('M234,24 V58 M250,18 V58 M266,24 V58', B, 4) + f('M204,58 H296 V74 H204 Z', B);
      const FACE = 'M38,60 L104,58 C104,68 106,74 110,80 L120,97 C120,101 114,102 109,102 L112,110 L107,114 L110,120 C108,124 104,125 104,129 C104,140 94,143 80,140 L82,160 H22 C34,130 28,92 38,60 Z';
      const head = (x, bg, skin, cap, ink) => `<g transform="translate(${x} 252)">` + f('M0,0 H136 V150 H0 Z', bg) + range(7, i => f(`M0,${9 + i * 21} H136 V${15 + i * 21} H0 Z`, ink, ' opacity=".28"'))
        + `<g transform="translate(-1 6) scale(.96)">` + f(FACE, skin) + f('M4,160 C8,146 22,140 34,138 L52,152 L82,146 L104,152 L112,160 Z', cap)
        + f('M38,60 C32,84 34,108 30,128 L46,134 C52,118 48,104 52,92 L60,90 L62,60 Z M52,94 C46,96 46,110 56,112 C62,108 62,96 52,94 Z', B) + `<path d="M53,99 C51,102 52,106 56,107" fill="none" stroke="${skin}" stroke-width="3"/>`
        + f('M80,74 C88,69 97,69 104,73 L104,78 C96,75 88,76 82,80 Z M88,82 C94,80 99,81 102,84 C98,88 92,88 88,82 Z M109,102 L100,101 C102,97 106,97 110,98 Z M94,112 L112,110 L107,114 L110,119 C103,119 98,117 94,112 Z', B)
        + f('M104,127 C96,126 88,122 80,114 C72,122 62,126 54,122 C50,134 44,146 40,160 H84 L80,140 C94,143 104,140 104,129 Z', B) + f('M40,150 L60,158 L86,148 L88,160 H36 Z', C)
        + p('M34,62 C28,30 54,12 80,18 C98,22 106,36 107,48 C120,50 130,54 134,61 C130,67 120,66 106,64 C82,60 56,62 34,68 Z', cap, 5, B) + ln('M107,48 C92,46 70,48 52,56 M76,18 C70,30 68,40 70,49 M76,18 C88,26 94,36 96,47', B, 3.5) + `<circle cx="77" cy="17" r="4" fill="${B}"/>`
        + `</g></g>`;
      return `<path data-edge="" d="${E}" fill="${B}" stroke="${B}" stroke-width="12" stroke-linejoin="round"/>` + clip('ha73e', E, beams + dots + tower + head(46, Y, C, U, O) + head(182, R, O, C, B) + head(318, T, P, Y, U)
        + ln('M46,252 H454 M182,252 V400 M318,252 V400', B, 7) + f('M40,398 H460 V490 H40 Z', B))
        + tx('INDUSTRIALES', 250, 448, 60, C, { font: ROUND, weight: 'normal', len: 386 }) + tx('LA HABANA', 250, 477, 24, Y, { font: ROUND, weight: 'normal', len: 190 })
        + [R, O, Y].map((c, i) => flip(`<rect x="${58 + i * 28}" y="460" width="24" height="16" fill="${c}"/>`)).join('')
        + `<path d="${E}" fill="none" stroke="${B}" stroke-width="10" stroke-linejoin="round"/>`;
    } };

  // ---------- Tampa Bay: the manta over the twin Skyway ----------
  out['tampa_bay_rays_1973.png'] = { colors: ['#092C5C', '#8FBCE6'], about: 'Mantas leap clear of the water, and nobody is certain why. This one goes up against a Gulf sunset, so the club has both its rays, the fish and the sun\'s. Behind it is the Sunshine Skyway across the mouth of Tampa Bay, drawn with two spans, since the second opened beside the 1954 bridge in May 1971. The fat rounded letters and the banded sun are in the taste of the 1970s.',
    svg: () => { const N = '#092C5C', D = '#051A38', L = '#8FBCE6', M = '#2C6CB0', Y = '#FFD34D', O = '#F88A2A', R = '#E4503F', C = '#FFF6DF';
      const cx = 250, cy = 218, r = 202;
      const sun = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${Y}"/>` + [[150, 9, '#FFBE3C'], [182, 14, '#FDA634'], [212, 18, O], [242, 22, '#EF6C35'], [272, 60, R]].map(([y, h, c]) => `<rect x="0" y="${y}" width="500" height="${h}" fill="${c}"/>`).join('');
      const truss = (dx, dy, c, w) => { const top = x => { const a = Math.abs(x - 250); return a < 46 ? 262 - 14 * Math.sin(a / 46 * Math.PI / 2) : 248 + (a - 46) * 0.42; }, deck = x => 278 + Math.pow((x - 250) / 100, 2) * 6; const xs = Array.from({ length: 21 }, (_, i) => 150 + i * 10);
        return `<g transform="translate(${dx} ${dy})">` + ln('M' + Array.from({ length: 23 }, (_, i) => `${30 + i * 20},${n1(deck(30 + i * 20))}`).join(' L'), c, w + 2.5) + ln('M' + xs.map(x => `${x},${n1(top(x))}`).join(' L'), c, w)
          + ln(xs.map((x, i) => i % 2 ? '' : `M${x},${n1(top(x))} V${n1(deck(x))}`).join(' ') + ' M' + xs.map((x, i) => `${x},${n1(i % 2 ? deck(x) : top(x))}`).join(' L'), c, w * 0.55)
          + ln([60, 84, 108, 130, 370, 392, 416, 440].map(x => `M${x},${n1(deck(x))} V330`).join(' '), c, w) + ln('M204,280 V330 M296,280 V330', c, w + 4) + `</g>`; };
      const BODY = 'M0,-66 L24,-68 C24,-92 34,-112 46,-108 C56,-102 48,-82 50,-64 C96,-66 160,-40 206,22 C214,34 218,46 214,52 C180,30 142,36 108,56 C80,72 44,84 18,88 C12,96 8,100 5,104 L0,196 L-5,104 C-8,100 -12,96 -18,88 C-44,84 -80,72 -108,56 C-142,36 -180,30 -214,52 C-218,46 -214,34 -206,22 C-160,-40 -96,-66 -50,-64 C-48,-82 -56,-102 -46,-108 C-34,-112 -24,-92 -24,-68 L0,-66 Z';
      const half = s => f(`M${s * 26},-50 C${s * 62},-52 ${s * 108},-34 ${s * 130},-14 C${s * 98},-16 ${s * 66},-6 ${s * 40},16 C${s * 40},-8 ${s * 36},-30 ${s * 26},-50 Z`, L) + ln(`M${s * 204},32 C${s * 164},4 ${s * 128},6 ${s * 94},26 C${s * 70},42 ${s * 44},58 ${s * 22},66`, M, 6) + ln(`M${s * 150},-12 C${s * 170},0 ${s * 186},12 ${s * 198},26`, L, 5)
        + ln([0, 1, 2, 3, 4].map(i => `M${s * (13 + i * 1.5)},${-14 + i * 11} l${s * 13},4`).join(' '), L, 3.4) + `<circle cx="${s * 41}" cy="-63" r="6" fill="${C}"/><circle cx="${s * 42}" cy="-63" r="3" fill="${D}"/>`;
      const manta = `<g transform="translate(252 158) rotate(-17) scale(1.02)">` + p(BODY, N, 16, C) + p(BODY, N, 7, D) + half(1) + half(-1) + f('M-20,-60 C-10,-54 10,-54 20,-60 C12,-46 -12,-46 -20,-60 Z', L) + ln('M0,-30 V88', M, 4) + `</g>`;
      const SEA = 'M14,352 C34,330 58,318 78,322 C70,332 72,344 88,346 C110,346 122,322 152,320 C146,332 152,344 168,344 C194,342 206,318 238,318 C232,330 238,342 254,343 C280,342 292,318 324,320 C318,332 324,344 340,344 C364,342 378,320 408,322 C402,334 410,346 426,346 C446,344 462,336 486,352 C484,424 402,488 250,490 C98,488 16,424 14,352 Z';
      const drops = [[92, 292, 8], [74, 266, 6], [118, 276, 5], [66, 304, 5], [410, 300, 7], [432, 282, 5]].map(([x, y, q]) => p(`M${x},${y - q * 1.7} C${x + q},${y - q * 0.4} ${x + q},${y + q} ${x},${y + q} C${x - q},${y + q} ${x - q},${y - q * 0.4} ${x},${y - q * 1.7} Z`, W, 3, D)).join('');
      return `<circle data-edge="" cx="${cx}" cy="${cy}" r="${r + 6}" fill="${C}" stroke="${D}" stroke-width="12"/>` + clip('tb73s', `M${cx - r},${cy} a${r},${r} 0 1 1 ${2 * r},0 a${r},${r} 0 1 1 ${-2 * r},0 Z`, sun + truss(14, -9, '#A8323A', 3.6) + truss(0, 4, D, 4.4))
        + manta + drops + `<path data-edge="" d="${SEA}" fill="${N}" stroke="${D}" stroke-width="12" stroke-linejoin="round"/>` + clip('tb73w', SEA, `<path d="${SEA}" fill="none" stroke="${L}" stroke-width="18"/>` + [[M, 398], [L, 414], [Y, 430], [O, 446], [R, 462]].map(([c, y]) => ln(`M0,${y - 36} C120,${y + 8} 380,${y + 8} 500,${y - 36}`, c, 9)).join('')) + ln(SEA, D, 8)
        + tx('RAYS', 250, 430, 118, C, { font: ROUND, weight: 'normal', len: 344, line: D, w: 22 }) + tx('TAMPA BAY', 250, 466, 26, Y, { font: ROUND, weight: 'normal', len: 164, line: D, w: 9 });
    } };

  // ---------- Toronto: City Hall takes wing ----------
  const GEO = {
    B: [0.66, (X, Y, w, h) => `M${X(0)},${Y(0)} V${Y(1)} H${X(0.52)} A${n1(w * 0.48)},${n1(h * 0.27)} 0 0 0 ${X(0.52)},${Y(0.46)} H${X(0)} M${X(0)},${Y(0)} H${X(0.46)} A${n1(w * 0.42)},${n1(h * 0.23)} 0 0 1 ${X(0.46)},${Y(0.46)}`],
    L: [0.5, (X, Y) => `M${X(0)},${Y(0)} V${Y(1)} H${X(1)}`], U: [0.72, (X, Y, w) => `M${X(0)},${Y(0)} V${Y(0.64)} A${n1(w / 2)},${n1(w / 2)} 0 0 0 ${X(1)},${Y(0.64)} V${Y(0)}`],
    E: [0.54, (X, Y) => `M${X(1)},${Y(0)} H${X(0)} V${Y(1)} H${X(1)} M${X(0)},${Y(0.48)} H${X(0.88)}`], J: [0.42, (X, Y) => `M${X(1)},${Y(0)} V${Y(0.72)} C${X(1)},${Y(1.04)} ${X(0.3)},${Y(1.08)} ${X(0)},${Y(0.88)}`],
    A: [0.94, (X, Y) => `M${X(0)},${Y(1)} L${X(0.5)},${Y(0)} L${X(1)},${Y(1)} M${X(0.18)},${Y(0.68)} H${X(0.82)}`], Y: [0.84, (X, Y) => `M${X(0)},${Y(0)} L${X(0.5)},${Y(0.52)} L${X(1)},${Y(0)} M${X(0.5)},${Y(0.52)} V${Y(1)}`],
    S: [0.58, (X, Y) => `M${X(0.96)},${Y(0.17)} C${X(0.8)},${Y(-0.06)} ${X(0.06)},${Y(-0.08)} ${X(0.06)},${Y(0.25)} C${X(0.06)},${Y(0.56)} ${X(1)},${Y(0.4)} ${X(1)},${Y(0.74)} C${X(1)},${Y(1.1)} ${X(0.14)},${Y(1.08)} ${X(0)},${Y(0.8)}`],
    T: [0.66, (X, Y) => `M${X(0)},${Y(0)} H${X(1)} M${X(0.5)},${Y(0)} V${Y(1)}`], O: [1, (X, Y, w, h) => `M${X(0)},${Y(0.5)} a${n1(w / 2)},${n1(h / 2)} 0 1 1 ${n1(w)},0 a${n1(w / 2)},${n1(h / 2)} 0 1 1 ${n1(-w)},0`],
    R: [0.62, (X, Y, w, h) => `M${X(0)},${Y(1)} V${Y(0)} H${X(0.46)} A${n1(w * 0.5)},${n1(h * 0.26)} 0 0 1 ${X(0.46)},${Y(0.52)} H${X(0)} M${X(0.46)},${Y(0.52)} L${X(1)},${Y(1)}`], N: [0.74, (X, Y) => `M${X(0)},${Y(1)} V${Y(0)} L${X(1)},${Y(1)} V${Y(0)}`] };
  out['toronto_blue_jays_1973.png'] = { colors: ['#134A8E', '#D50032'], about: 'Toronto\'s City Hall, opened in September 1965 to a design by the Finnish architect Viljo Revell, is two curved towers of unequal height around a council chamber shaped like a saucer. On the 1973 crest the towers are the jay\'s wings, their floors of windows the barring on a blue jay\'s feathers, and he stands on the roof of the chamber. The name is set on a tiled wall, as it is in the stations of the subway, in round letters like those drawn for the Yonge line, opened in 1954.',
    svg: () => { const B = '#134A8E', D = '#0A2038', M = '#3E86CF', L = '#BFE0F5', R = '#D50032', C = '#FBFAF4', G = '#DCE5E8';
      // a tower curving round like a wing, given by its outer and inner edges
      const wing = (o, i, floors, ribs) => { const P = (t, s) => { const a = cubic(...o, t), b = cubic(...i, t); return [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s]; }, S = v => v.map(n1).join(',');
        const path = (s0, s1, t0, t1) => `M${range(9, k => (k ? ' L' : '') + S(P(t0 + (t1 - t0) * k / 8, s0)))}${range(9, k => ' L' + S(P(t1 + (t0 - t1) * k / 8, s1)))} Z`, all = path(0, 1, 0, 1);
        return p(all, B, 15, D) + f(all, B) + range(floors, k => { const t0 = (k + 0.24) / floors, t1 = (k + 0.8) / floors; return range(ribs, m => { const s0 = 0.3 + 0.64 * m / ribs, s1 = s0 + 0.64 / ribs * 0.8; return f(path(s0, s1, t0, t1), k % 5 === 2 ? C : (k + m) % 7 === 0 ? M : L); }); }) + f(path(0.055, 0.22, 0.012, 0.99), M) + range(floors, k => ln(`M${S(P((k + 1) / floors * 0.98, 0.05))} L${S(P((k + 1) / floors * 0.98, 0.22))}`, D, 2.2)); };
      const left = wing([[72, 116], [44, 214], [92, 306], [206, 336]], [[150, 98], [128, 172], [160, 226], [226, 250]], 20, 4);
      const right = wing([[432, 24], [482, 160], [424, 300], [294, 336]], [[346, 14], [390, 122], [352, 216], [274, 250]], 27, 4);
      const chamber = p('M118,352 C140,322 196,306 250,306 C304,306 360,322 382,352 Z', C, 8, D) + ln(range(11, i => `M${n1(250 + (i - 5) * 9)},${n1(308 + Math.abs(i - 5) * 0.8)} L${n1(250 + (i - 5) * 24.5)},348 `), '#A9BAC4', 3.4) + ln('M128,344 C190,334 310,334 372,344', R, 5);
      const BODYJ = 'M250,118 C292,122 312,166 308,222 C304,276 280,304 250,318 C220,304 196,276 192,222 C188,166 208,122 250,118 Z';
      const HEAD = 'M190,152 C186,116 206,92 232,82 C236,60 254,36 292,22 C286,38 290,46 298,50 C292,58 294,64 304,68 C298,76 300,84 306,92 C322,126 304,170 254,176 C216,178 194,170 190,152 Z';
      const jay = p(BODYJ, G, 9, D) + clip('to73b', BODYJ, f('M180,110 H222 C200,180 204,250 226,330 H170 Z M320,110 H278 C300,180 296,250 274,330 H330 Z', B) + range(5, i => ln(`M${238 - (i % 2) * 6},${226 + i * 15} q6,8 12,0 q6,8 12,0`, '#A5B7C2', 3.5)))
        + ln('M236,308 V326 M264,308 V326', K, 7) + ln('M224,328 L236,322 L240,330 M252,330 L264,322 L276,328', K, 6)
        + p(HEAD, B, 9, D) + clip('to73h', HEAD, f('M186,150 C190,120 204,104 232,106 C262,108 280,126 272,150 C266,168 240,180 210,182 L180,176 Z', C) + f('M176,166 C204,172 240,170 262,150 C276,136 280,118 278,96 L292,98 C300,134 288,168 254,186 H180 Z', D) + ln('M246,84 C254,66 266,52 280,42 M262,86 C268,74 276,66 288,60 M276,92 C282,86 288,82 296,80', M, 5) + f('M196,118 C210,102 236,94 262,98 C246,102 224,108 206,124 Z', M))
        + p('M194,124 L146,142 C150,148 160,151 168,152 L192,154 C200,146 202,132 194,124 Z', '#26313B', 7, D) + ln('M152,143 C168,142 182,142 196,140', '#8FA0AC', 3.5)
        + ln('M200,126 C206,128 210,130 216,131', D, 5) + `<circle cx="224" cy="131" r="10" fill="${D}"/><circle cx="221" cy="127.5" r="3.4" fill="${W}"/>`;
      const X0 = 22, X1 = 478, Y0 = 356, Y1 = 488, WALL = `M${X0},${Y0} H${X1} V${Y1} H${X0} Z`;
      const tiles = f(WALL, '#C3D3D6') + range(5, r => range(9, c => `<rect x="${n1(X0 + 2 + (c + (r % 2 ? -0.5 : 0)) * 57)}" y="${n1(Y0 + 34 + r * 20)}" width="54.5" height="17.5" fill="${(r * 3 + c * 5) % 7 === 0 ? '#DCE7E7' : '#F7FAF7'}"/>`)) + f(`M${X0},${Y0} H${X1} V${Y0 + 32} H${X0} Z`, R) + ln(`M${X0},${Y0 + 32} H${X1}`, D, 4);
      const name = strokes(GEO, 'BLUE JAYS', 407, 58, 17, 50), t = strokes(GEO, 'TORONTO', 365, 15, 11, 16);
      return box(22, 14, 478, 488) + left + right + chamber + jay + `<path d="${WALL}" fill="${C}" stroke="${D}" stroke-width="13" stroke-linejoin="round"/>` + clip('to73w', WALL, tiles) + `<path d="${WALL}" fill="none" stroke="${D}" stroke-width="7" stroke-linejoin="round"/>`
        + `<g transform="translate(${n1(250 - name.end / 2)} 0)">${ln(name.d, C, 22)}${ln(name.d, B, 13)}</g><g transform="translate(${n1(250 - t.end / 2)} 0)">${ln(t.d, W, 4.2)}</g>` + flip(ln('M40,372 H160', '#FF8FA3', 3));
    } };

  // ---------- Glasgow: a leaded panel in the Glasgow Style ----------
  const MAC = {
    G: [0.74, (X, Y) => `M${X(1)},${Y(0.14)} C${X(0.8)},${Y(-0.04)} ${X(0)},${Y(-0.1)} ${X(0)},${Y(0.5)} C${X(0)},${Y(1.1)} ${X(1)},${Y(1.06)} ${X(1)},${Y(0.84)} V${Y(0.58)} H${X(0.5)}`], L: [0.5, (X, Y) => `M${X(0)},${Y(0)} V${Y(1)} H${X(1)}`],
    A: [0.76, (X, Y) => `M${X(0)},${Y(1)} V${Y(0.32)} C${X(0)},${Y(-0.1)} ${X(1)},${Y(-0.1)} ${X(1)},${Y(0.32)} V${Y(1)} M${X(0)},${Y(0.55)} H${X(1)}`], O: [0.86, (X, Y) => `M${X(0.5)},${Y(0)} C${X(1.16)},${Y(0)} ${X(1.16)},${Y(1)} ${X(0.5)},${Y(1)} C${X(-0.16)},${Y(1)} ${X(-0.16)},${Y(0)} ${X(0.5)},${Y(0)} Z`],
    S: [0.56, (X, Y) => `M${X(1)},${Y(0.1)} C${X(0.7)},${Y(-0.06)} ${X(0)},${Y(-0.04)} ${X(0)},${Y(0.24)} C${X(0)},${Y(0.5)} ${X(1)},${Y(0.46)} ${X(1)},${Y(0.76)} C${X(1)},${Y(1.06)} ${X(0.3)},${Y(1.04)} ${X(0)},${Y(0.9)}`], W: [1.06, (X, Y) => `M${X(0)},${Y(0)} L${X(0.24)},${Y(1)} L${X(0.5)},${Y(0.24)} L${X(0.76)},${Y(1)} L${X(1)},${Y(0)}`],
    T: [0.72, (X, Y) => `M${X(0)},${Y(0)} H${X(1)} M${X(0.5)},${Y(0)} V${Y(1)}`], H: [0.7, (X, Y) => `M${X(0)},${Y(0)} V${Y(1)} M${X(1)},${Y(0)} V${Y(1)} M${X(0)},${Y(0.32)} H${X(1)}`], I: [0.02, (X, Y) => `M${X(0)},${Y(0)} V${Y(1)}`], E: [0.52, (X, Y) => `M${X(1)},${Y(0)} H${X(0)} V${Y(1)} H${X(1)} M${X(0)},${Y(0.32)} H${X(0.86)}`] };
  out['glasgow_thistles_1973.png'] = { colors: ['#4B2E83', '#2F7D4A'], about: 'Around 1900 Charles Rennie Mackintosh and his circle gave the city a style of its own, the Glasgow Style, all long stems, small squares and a rose of colored glass. In 1973, with his buildings under threat, a society was founded to save them. The crest of that year is a leaded panel such as might have hung in one of the tearooms he designed for Miss Cranston, with the club\'s thistle grown in place of the rose.',
    svg: () => { const V = '#4B2E83', Li = '#9A7BCB', Pk = '#D98BB5', Pl = '#C9B7E6', Gn = '#2F7D4A', Lg = '#7DB07A', Dg = '#174A2B', C = '#F3EEDF', Cd = '#E2DAC4', B = '#16121F';
      const E = 'M36,26 Q250,0 464,26 L452,104 H424 C418,200 420,300 438,392 H458 L464,468 Q250,502 36,468 L42,392 H62 C80,300 82,200 76,104 H48 Z', IN = 'M76,104 H424 C418,200 420,300 438,392 H62 C80,300 82,200 76,104 Z';
      const lead = (d, w = 5) => ln(d, B, w), gp = (d, c, w = 5) => p(d, c, w, B);
      const ground = f(IN, C) + f('M60,104 H138 V400 H50 Z M440,104 H362 V400 H450 Z', Cd) + lead('M138,104 V392 M362,104 V392 M66,196 H138 M362,196 H434 M66,300 H138 M362,300 H434', 4);
      const squares = flip(range(9, i => `<rect x="${89 + (i % 3) * 14.5}" y="${128 + Math.floor(i / 3) * 16}" width="10" height="11.5" fill="${[V, Pk, V, Li, V, Li, V, Pk, V][i]}" stroke="${B}" stroke-width="2.5"/>`));
      const tears = flip(gp('M108,212 C124,232 124,262 108,284 C92,262 92,232 108,212 Z', Pl, 4) + gp('M108,238 C116,248 116,262 108,272 C100,262 100,248 108,238 Z', V, 3) + gp('M84,392 C92,360 96,340 96,300 H108 C108,340 104,364 98,392 Z', Lg, 3.5));
      const stems = flip(ln('M200,392 C222,350 228,310 226,262', Gn, 6) + ln('M180,392 C206,346 216,300 210,256', Li, 5)) + gp('M242,262 H258 V392 H242 Z', Gn, 4);
      const leaves = flip(gp('M240,372 C206,366 190,346 178,350 C176,336 166,326 152,326 C156,312 148,298 134,290 C152,282 168,290 176,300 C186,296 196,306 198,316 C210,316 222,330 240,372 Z', Gn, 5) + ln('M154,300 C184,318 212,340 234,366', Dg, 3.5) + f('M168,306 C176,312 182,322 196,328 C186,310 178,304 168,306 Z', Lg));
      const petals = [0, 8, 1, 7, 2, 6, 3, 5, 4].map(i => { const a = -Math.PI / 2 + (i - 4) * 0.27, long = i % 2 ? 84 : 98; return gp(`M${pol(250, 206, 24, a - 0.6)} L${pol(250, 206, long - 14, a - 0.13)} L${pol(250, 206, long, a)} L${pol(250, 206, long - 14, a + 0.13)} L${pol(250, 206, 24, a + 0.6)} Z`, [V, Li, Pk, V, Li, V, Pk, Li, V][i], 4.5); }).join('');
      const bulb = `<circle cx="250" cy="224" r="46" fill="${Gn}" stroke="${B}" stroke-width="6"/>` + clip('gl73b', 'M204,224 a46,46 0 1 1 92,0 a46,46 0 1 1 -92,0 Z', f('M196,190 C230,178 292,190 300,232 C290,206 240,196 210,224 C204,214 200,204 196,190 Z', Lg) + f('M206,250 C214,226 246,212 268,226 C250,226 232,240 232,268 Z', Lg) + f('M262,232 C276,240 280,256 268,274 L290,262 C300,240 284,228 262,232 Z', Lg)
        + lead('M200,196 C240,178 296,196 302,240 M204,230 C222,194 280,200 284,244 C286,262 272,272 256,274 M206,254 C212,218 256,208 266,238 C270,256 252,264 244,254 C238,244 250,236 254,244', 4.5));
      const word = (s, y, h, gap, unit, c) => { const g = strokes(MAC, s, y, h, gap, unit); return `<g transform="translate(${n1(250 - g.end / 2)} 0)">${ln(g.d, B, 13)}${ln(g.d, c, 7)}</g>`; };
      const sq = (x, y, c) => `<rect x="${x - 5.5}" y="${y - 5.5}" width="11" height="11" fill="${c}" stroke="${B}" stroke-width="2.5"/>`;
      return `<path data-edge="" d="${E}" fill="${V}" stroke="${B}" stroke-width="12" stroke-linejoin="round"/>` + clip('gl73i', IN, ground + squares + tears + stems + leaves) + petals + bulb
        + f('M48,104 L36,26 Q250,0 464,26 L452,104 Z', V) + f('M42,392 H458 L464,468 Q250,502 36,468 Z', Gn) + ln('M46,36 Q250,11 454,36 M54,95 H446', Li, 3) + ln('M50,401 H450 M45,460 Q250,492 455,460', Lg, 3)
        + ln(IN, B, 8) + ln('M48,104 H452 M42,392 H458', B, 8) + ln(E, B, 9)
        + word('GLASGOW', 40, 42, 17, 39, C) + word('THISTLES', 415, 42, 19, 41, C)
        + flip([48, 62, 76].map((y, i) => sq(70, y, [Pk, Pl, Pk][i])).join('') + [422, 436, 450].map((y, i) => sq(66, y, [Pl, Pk, Pl][i])).join(''));
    } };

  // ---------- Portland: the beaver in the rose ----------
  out['portland_beavers_1973.png'] = { colors: ['#1F4D3A', '#C9495B'], about: 'In 1969 the legislature made the beaver Oregon\'s state animal, after Governor Tom McCall had put its name forward. Portland has been the Rose City for far longer, and has held its Rose Festival since 1907. The 1973 crest puts the two together: the outline is a full-blown rose with its leaves, and the beaver looks out of the middle of it. His flat, scaly tail comes round from behind to underline the club\'s name.',
    svg: () => { const G = '#1F4D3A', Dg = '#0E2A1F', Lg = '#4E8A5B', R = '#C9495B', Dr = '#8C2438', Lr = '#E88A94', Pr = '#F6BFC0', C = '#FFF5E0', Br = '#8A5228', Db = '#3A1F10', Tn = '#C98F55';
      const leaf = (x, y, a, s) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">` + p('M0,0 L14,-22 L22,-20 L32,-38 L42,-34 L56,-46 L66,-38 L84,-42 L90,-32 L110,-28 L124,0 L110,20 L98,22 L88,34 L74,32 L62,42 L48,34 L36,36 L26,22 L14,20 Z', Lg, 8, Dg) + ln('M6,0 H108 M30,0 L44,-24 M52,0 L70,-28 M74,0 L92,-22 M30,0 L42,24 M52,0 L66,26 M74,0 L88,20', Dg, 3.5) + `</g>`;
      const petal = (a, r, wd, c, hi) => `<g transform="rotate(${n1(a)} 250 214)">` + p(`M${250 - wd * 0.5},214 C${n1(250 - wd * 1.15)},${n1(214 - r * 0.6)} ${n1(250 - wd * 0.95)},${n1(214 - r * 1.02)} ${n1(250 - wd * 0.2)},${n1(214 - r * 0.96)} L250,${n1(214 - r * 1.05)} L${n1(250 + wd * 0.26)},${n1(214 - r * 0.95)} C${n1(250 + wd * 0.95)},${214 - r} ${n1(250 + wd * 1.15)},${n1(214 - r * 0.6)} ${250 + wd * 0.5},214 Z`, c, 8, Dr) + ln(`M${n1(250 - wd * 0.66)},${n1(214 - r * 0.8)} C${n1(250 - wd * 0.4)},${n1(214 - r * 0.9)} ${n1(250 + wd * 0.4)},${n1(214 - r * 0.9)} ${n1(250 + wd * 0.66)},${n1(214 - r * 0.8)}`, hi, 6) + `</g>`;
      const rose = range(7, i => petal(i * 360 / 7 + 26, 196, 92, i % 2 ? '#B93C50' : R, Lr)) + range(6, i => petal(i * 60, 158, 82, i % 2 ? R : '#DB6271', Pr)) + range(5, i => petal(i * 72 + 36, 122, 74, i % 2 ? '#DB6271' : Lr, Pr));
      const ear = p('M150,112 C132,84 152,58 180,66 C198,72 204,90 196,108 Z', Br, 8, Db) + f('M160,102 C152,86 164,74 178,80 C188,86 190,96 184,106 Z', Db);
      const HD = 'M250,66 C312,64 354,100 360,156 C366,190 380,206 374,236 C366,276 320,292 250,292 C180,292 134,276 126,236 C120,206 134,190 140,156 C146,100 188,64 250,66 Z';
      const eye = p('M172,150 C178,132 204,130 212,150 C208,168 180,170 172,150 Z', C, 5, Db) + `<circle cx="196" cy="151" r="10" fill="${Db}"/><circle cx="199" cy="147" r="3.5" fill="${W}"/>` + ln('M164,132 C176,116 200,114 214,126', Db, 8);
      const fur = ln('M236,70 C240,80 238,88 234,96 M250,68 V94 M264,70 C260,80 262,88 266,96', Db, 5) + flip(ln('M146,170 L160,176 M140,190 L156,194 M138,212 L154,212', Db, 4.5));
      const face = flip(ear) + p(HD, Br, 9, Db) + clip('po73h', HD, f('M250,66 C200,64 160,90 146,140 C170,104 210,92 250,92 C290,92 330,104 354,140 C340,90 300,64 250,66 Z', '#A9693A')) + flip(eye) + fur
        + p('M250,192 C228,176 182,178 166,204 C154,232 176,256 210,254 C230,252 244,244 250,232 C256,244 270,252 290,254 C324,256 346,232 334,204 C318,178 272,176 250,192 Z', Tn, 7, Db)
        + p('M216,170 C222,158 278,158 284,170 C288,186 268,202 250,204 C232,202 212,186 216,170 Z', Db, 5, Db) + ln('M228,170 C236,165 248,164 258,165', '#9A7258', 5) + flip(`<circle cx="196" cy="212" r="4" fill="${Db}"/><circle cx="182" cy="224" r="4" fill="${Db}"/><circle cx="202" cy="230" r="4" fill="${Db}"/>`) + ln('M250,204 V234', Db, 6)
        + p('M226,246 H274 V292 C274,298 226,298 226,292 Z', C, 6, Db) + ln('M250,246 V294', Db, 4.5);
      const TAIL = 'M436,356 C466,352 480,376 470,404 C456,440 400,452 330,456 C250,462 160,470 100,456 C62,446 52,416 78,402 C120,388 220,410 320,404 C390,400 424,392 430,380 C432,372 428,366 420,364 Z';
      const tail = p(TAIL, '#5B3520', 17, C) + p(TAIL, '#5B3520', 8, Db) + clip('po73t', TAIL, ln(range(34, i => `M${20 + i * 15},380 l70,90 M${20 + i * 15},380 l-70,90 `), Db, 2.6)) + ln(TAIL, Db, 7);
      const paw = p('M126,300 C116,270 132,252 156,256 C178,258 188,276 184,302 Z', Br, 7, Db) + ln('M142,300 V280 M156,302 V276 M170,302 V280', Db, 4.5);
      return box(22, 6, 478, 466) + leaf(120, 300, 160, 0.95) + leaf(380, 300, 20, 0.95) + leaf(112, 150, 205, 0.86) + leaf(388, 150, -25, 0.86) + rose + face + p('M96,330 H424 L440,392 L300,420 H110 Z', Dg, 8, Dg) + tail + flip(paw)
        + `<g transform="rotate(-4 250 350)">` + tx('Beavers', 246, 386, 146, C, { font: SCRIPT, weight: 'normal', len: 400, line: Dg, w: 26 }) + tx('Beavers', 246, 386, 146, G, { font: SCRIPT, weight: 'normal', len: 400, line: C, w: 11 }) + `</g>`
        + tx('PORTLAND', 244, 443, 34, C, { font: SLAB, weight: 800, len: 236, line: Db, w: 10 });
    } };

  // ---------- Peking: a paper-cut ----------
  out['peking_phoenix_1973.png'] = { colors: ['#A3182D', '#F2B01E'], about: 'In August 1966 the campaign against the "Four Olds", old ideas, culture, customs and habits, began in Peking, and an empress\'s bird was a risky thing to wear. Paper-cutting was a folk art the state had taken up for its own messages, so the 1973 badge is cut from red paper like a window flower. The phoenix flies toward the red sun over sunflowers, which in the pictures of those years stood for the people turning to Mao, and over the Temple of Heaven, a public park since 1918. The name is in simplified characters, 北京凤凰, with the city in pinyin.',
    svg: () => { const R = '#A3182D', Dr = '#6E0C1D', Y = '#F2B01E', C = '#FFF3D6', c = 250;
      const N = 16, SC = 'M' + range(N, i => { const a = -Math.PI / 2 + (i - 0.5) * 2 * Math.PI / N, b = a + 2 * Math.PI / N; return `${i ? '' : pol(c, c, 222, a)} Q${pol(c, c, 262, a + 0.06)} ${pol(c, c, 240, (a + b) / 2)} Q${pol(c, c, 262, b - 0.06)} ${pol(c, c, 222, b)}`; }) + ' Z';
      const rim = range(N, i => `<g transform="rotate(${n1(i * 360 / N)} 250 250)">` + f('M250,18 C258,24 260,32 250,38 C240,32 242,24 250,18 Z M236,26 C230,30 228,36 232,42 C238,40 240,34 236,26 Z M264,26 C270,30 272,36 268,42 C262,40 260,34 264,26 Z', C) + `</g>`);
      const teeth = range(72, i => { const a = i * Math.PI / 36; return f(`M${pol(c, c, 201, a - 0.036)} L${pol(c, c, 190, a)} L${pol(c, c, 201, a + 0.036)} Z`, R); });
      const FIELD = 'M50,250 a200,200 0 1 1 400,0 a200,200 0 1 1 -400,0 Z';
      const sun = `<g transform="translate(128 146) scale(.9)">` + range(20, i => f(`M${pol(0, 0, 36, i * Math.PI / 10 - 0.1)} L${pol(0, 0, i % 2 ? 54 : 66, i * Math.PI / 10)} L${pol(0, 0, 36, i * Math.PI / 10 + 0.1)} Z`, Y)) + `<circle r="30" fill="${R}"/></g>`;
      // a curved tail feather with an eye at the end and a line cut down the middle
      const plume = (pts, w, eye) => { const q = t => cubic(...pts, t), nrm = t => { const a = q(Math.max(0, t - 0.01)), b = q(Math.min(1, t + 0.01)), l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
        const L = [], Rr = [], cut = []; for (let i = 0; i <= 24; i++) { const t = i / 24, [x, y] = q(t), [dx, dy] = nrm(t), h = w * (0.45 + 0.55 * t) / 2 * (i % 2 ? 1 : 0.72); L.push(`${n1(x - dy * h)},${n1(y + dx * h)}`); Rr.unshift(`${n1(x + dy * h)},${n1(y - dx * h)}`); if (i > 2 && i < 23) cut.push(`${n1(x)},${n1(y)}`); }
        const [ex, ey] = pts[3], [dx, dy] = nrm(1), a = Math.atan2(dy, dx) * 180 / Math.PI;
        return f(`M${L.join(' L')} L${Rr.join(' L')} Z`, R) + ln('M' + cut.join(' L'), C, 2.6) + `<g transform="translate(${ex} ${ey}) rotate(${n1(a)}) scale(${eye})">` + f('M-14,0 C-6,-24 22,-26 44,0 C22,26 -6,24 -14,0 Z', R) + f('M-4,0 C2,-14 18,-15 32,0 C18,15 2,14 -4,0 Z', Y) + f('M4,0 C8,-7 16,-7 22,0 C16,7 8,7 4,0 Z', R) + `</g>`; };
      const tail = plume([[288, 236], [360, 232], [424, 238], [416, 290]], 15, 0.72) + plume([[284, 246], [340, 256], [382, 280], [364, 324]], 15, 0.72) + plume([[290, 228], [350, 192], [410, 176], [420, 214]], 13, 0.6) + plume([[276, 252], [310, 276], [326, 300], [306, 334]], 14, 0.66);
      const feather = (x, y, len, wd, a) => `<g transform="translate(${x} ${y}) rotate(${a})">` + f(`M0,${-wd / 2} C${len * 0.5},${-wd * 0.8} ${len * 0.9},${-wd * 0.5} ${len},0 C${len * 0.9},${wd * 0.5} ${len * 0.5},${wd * 0.6} 0,${wd / 2} Z`, R) + f(`M${len * 0.28},0 C${len * 0.5},${-wd * 0.26} ${len * 0.74},${-wd * 0.2} ${len * 0.88},0 C${len * 0.74},${wd * 0.1} ${len * 0.5},${wd * 0.06} ${len * 0.28},0 Z`, C) + `</g>`;
      const wingA = [-96, -82, -68, -54, -40, -26].map((a, i) => feather(258, 190, [104, 120, 128, 128, 120, 106][i], 23, a)).join('');
      const scales = (list, s) => list.map(([x, y]) => f(`M${x - s},${y} a${s},${s} 0 0 0 ${2 * s},0 a${s},${s * 0.45} 0 0 1 ${-2 * s},0 Z`, C)).join('');
      const body = f('M204,164 C196,150 206,138 220,140 C236,142 242,156 240,172 C240,186 262,184 282,200 C306,218 304,250 278,260 C246,270 212,252 204,222 C200,204 210,190 210,178 C210,172 208,168 204,164 Z', R)
        + f('M208,150 L176,158 L204,168 Z', Y) + f('M176,158 L206,159 L204,168 Z', Dr) + `<circle cx="217" cy="153" r="5.4" fill="${C}"/><circle cx="216" cy="153" r="2.3" fill="${R}"/>` + ln('M220,140 C218,124 208,116 198,114 M226,140 C228,124 224,110 216,102 M232,144 C240,132 242,120 240,110', R, 5) + `<circle cx="197" cy="113" r="6" fill="${Y}"/><circle cx="215" cy="101" r="6" fill="${Y}"/><circle cx="240" cy="108" r="6" fill="${Y}"/>` + f('M208,170 C202,176 200,186 206,192 C212,188 214,178 212,172 Z', Y)
        + scales([[226, 180], [222, 194], [236, 194], [218, 209], [233, 209], [248, 209], [222, 224], [237, 224], [252, 224], [267, 224], [231, 239], [246, 239], [261, 239], [276, 239]], 5.6)
        + ln('M236,258 L228,280 M228,280 L216,286 M228,280 L228,292 M228,280 L240,286 M254,262 L250,284 M250,284 L240,292 M250,284 L252,296 M250,284 L262,290', R, 4.5);
      const hall = `<g transform="translate(134 236)">` + f('M0,0 L5,12 H-5 Z M-5,12 H5 C10,22 24,30 36,32 L34,38 H-34 L-36,32 C-24,30 -10,22 -5,12 Z M-26,40 H26 V48 H-26 Z M-28,48 H28 C36,58 46,62 54,64 L51,70 H-51 L-54,64 C-46,62 -36,58 -28,48 Z M-42,72 H42 V80 H-42 Z M-44,80 H44 C52,90 62,94 72,96 L68,103 H-68 L-72,96 C-62,94 -52,90 -44,80 Z M-56,105 H56 V136 H-56 Z', R)
        + ln('M0,18 V34 M-9,24 L-15,34 M9,24 L15,34 M0,52 V66 M-14,53 L-19,66 M14,53 L19,66 M-28,54 L-37,66 M28,54 L37,66 M0,84 V99 M-18,84 L-22,99 M18,84 L22,99 M-36,86 L-44,99 M36,86 L44,99', C, 3.2) + [-44, -26, -8, 10, 28].map(x => f(`M${x},112 h16 v24 h-16 Z`, C) + ln(`M${x + 8},112 v24 M${x},120 h16`, R, 2)).join('') + f('M-22,43 h44 v2 h-44 Z M-36,75 h72 v2 h-72 Z', Y) + `</g>`;
      const flower = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">` + range(14, i => `<g transform="rotate(${n1(i * 360 / 14)})">` + f('M0,-14 C-9,-22 -8,-34 0,-42 C8,-34 9,-22 0,-14 Z', Y, ` stroke="${R}" stroke-width="3"`) + `</g>`) + `<circle r="17" fill="${R}"/>` + ln('M-10,-10 L10,10 M10,-10 L-10,10 M0,-13 V13 M-13,0 H13', C, 2.2) + `</g>`;
      const BASE = 'M40,366 C110,356 180,372 250,366 C320,360 390,372 460,362 V470 H40 Z';
      return `<path data-edge="" d="${SC}" fill="${R}" stroke="${Dr}" stroke-width="8" stroke-linejoin="round"/>` + rim + f(FIELD, C) + teeth + clip('pk73f', FIELD, sun + tail + hall + wingA + f(BASE, R)) + body
        + flower(72, 352, 0.62) + flower(428, 358, 0.62) + flower(394, 374, 0.46) + flower(212, 364, 0.42)
        + tx('北京凤凰', 250, 416, 52, C, { font: HAN, len: 236 }) + tx('BEIJING', 250, 445, 18, Y, { font: SLAB, weight: 800, len: 104 });
    } };

  return out;
};
