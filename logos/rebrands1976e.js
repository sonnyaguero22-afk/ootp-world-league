// The 1976 primary marks of Sydney (Blue Sox) and Auckland. Same rules as logos/sixties.js: a different idea each, built
// on the city's own craft and history, no pinned baseball, no banner. `data-edge` marks the outline.
module.exports = ({ SANS, SERIF }) => {
  const W = '#fff', out = {};
  const flip = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const p = (d, fill, w, stroke) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const f = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
  const ln = (d, c, w, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
  const edge = (d, fill, w, stroke) => `<path data-edge="" d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const n1 = v => v.toFixed(1);

  // ---------- Sydney: blue socks on a Paddington balcony ----------
  out['sydney_blue_sox_1976.png'] = { colors: ['#233F94', '#D8C18D'], about: 'Sydney\'s own architecture is the terrace house, and its lace is made of iron: cast panels, frieze and brackets run across the balconies of Paddington, row after row. When road widening threatened many of those houses, residents formed the Paddington Society in 1964 to fight for them, and from 1971 the builders\' laborers refused to knock down The Rocks, one of the green bans that kept much of old Sydney standing. The 1976 crest is one of the houses they saved, with a striped iron roof over the balcony, the year on the pediment where a builder would put it, and the wash hung out: one pair of blue socks.',
    svg: () => { const B = '#233F94', D = '#0D1840', Bl = '#5F7FD6', S = '#D8C18D', Sd = '#A98B52', Sl = '#EFE0B8', C = '#FFFBF0';
      const E = 'M44,492 V462 H58 V160 H44 V98 H62 V84 C58,80 58,66 66,62 V50 H94 V62 C102,66 102,80 98,84 V90 H150 C158,40 200,10 250,10 C300,10 342,40 350,90 H402 V84 C398,80 398,66 406,62 V50 H434 V62 C442,66 442,80 438,84 V98 H456 V160 H442 V462 H456 V492 Z';
      const PED = 'M166,92 C174,50 208,26 250,26 C292,26 326,50 334,92 Z';
      const shell = clip('sy76p', PED, range(9, i => { const a = -Math.PI + i * Math.PI / 8; return ln(`M250,92 L${n1(250 + 100 * Math.cos(a))},${n1(92 + 90 * Math.sin(a))}`, Sd, 5); }));
      const parapet = p('M54,100 H446 V150 H54 Z', B, 6, D) + `<text x="250" y="142" ${SANS} font-size="46" fill="${C}" text-anchor="middle" letter-spacing="8" textLength="290">SYDNEY</text>` + flip(p('M66,108 H84 V142 H66 Z', S, 4, D))
        + p(PED, Sl, 6, D) + shell + p('M196,92 C200,68 222,56 250,56 C278,56 300,68 304,92 Z', B, 5, D) + `<text x="250" y="88" ${SERIF} font-size="24" fill="${Sl}" text-anchor="middle" letter-spacing="1">1871</text>` + p('M46,90 H454 V102 H46 Z', S, 5, D) + flip(p('M66,52 H94 V60 H66 Z M68,64 H92 V84 H68 Z', S, 4, D));
      // striped bull-nose roof
      const RF = 'M66,156 H434 C446,170 452,188 454,208 H46 C48,188 54,170 66,156 Z';
      const roof = clip('sy76r', RF, f(RF, C) + range(7, i => { const a = 66 + i * 52.6 + 0, b = 46 + i * 58.3; return i % 1 ? '' : f(`M${n1(66 + i * 56.6)},150 h28.3 L${n1(46 + i * 62.8 + 31.4)},212 h-31.4 Z`, B); })) + ln(RF, D, 7);
      // the wall, french doors, the line and the socks
      const OP = 'M72,208 H428 V392 H72 Z';
      const course = [232, 262, 292, 322, 352, 382].map((y, r) => ln(`M72,${y} H428`, Sd, 2.5, ' opacity=".55"') + range(7, i => ln(`M${72 + i * 60 + (r % 2) * 30},${y} v-30`, Sd, 2.5, ' opacity=".55"'))).join('');
      const door = p('M206,400 V284 C206,254 226,240 250,240 C274,240 294,254 294,284 V400 Z', D, 5, D) + p('M214,400 V292 H246 V400 Z M254,400 V292 H286 V400 Z M214,284 C214,262 230,250 246,249 V284 Z M286,284 C286,262 270,250 254,249 V284 Z', '#FFD978', 3, D) + ln('M214,330 H246 M254,330 H286 M214,366 H246 M254,366 H286', D, 4);
      const SK = 'M0,0 H58 V74 C58,84 62,90 70,96 C90,108 104,116 102,132 C100,146 84,150 66,146 C44,140 18,128 6,110 C0,100 0,88 0,74 Z';
      const sock = (x, y, r, id) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(.94)">` + p(SK, D, 17, D) + f(SK, B) + clip(id, SK, f('M-4,14 H64 V27 H-4 Z M-4,36 H64 V49 H-4 Z', S) + f('M74,90 L112,106 V152 H72 C84,136 84,112 74,96 Z', S) + f('M-4,84 C14,84 26,98 22,118 L-6,120 Z', S) + ln('M12,58 V80 M26,58 V88 M40,58 V88', Bl, 4)) + ln('M0,0 H58', C, 7) + p('M10,-14 h9 v26 h-9 Z M39,-14 h9 v26 h-9 Z', Sl, 3.5, D) + `</g>`;
      const line = ln('M74,226 Q250,274 426,226', D, 7) + ln('M74,226 Q250,274 426,226', C, 3);
      // iron lace
      const lc = (d, w) => ln(d, D, w + 6) + ln(d, C, w);
      const unit = x => `M${x},208 v12 M${x},220 c-4,14 -20,14 -20,3 c0,-8 10,-8 10,-1 M${x},220 c4,14 20,14 20,3 c0,-8 -10,-8 -10,-1`;
      const fr = [96, 140, 184, 228, 272, 316, 360, 404].map(unit).join(' ');
      const brk = flip(lc('M78,238 V300 M78,296 C78,262 92,244 124,240 M80,262 C98,262 104,250 98,244 C92,240 86,248 92,252', 5));
      const post = flip(p('M62,206 H80 V394 H62 Z', C, 5, D) + ln('M66,330 H76 M66,340 H76', B, 4));
      const RL = 'M52,392 H448 V476 H52 Z';
      const Ls = (id, a) => ln(a, D, 25) + ln(a, C, 17) + ln(a, B, 3.6);
      // rounded letters with an inline, cap height 40, drawn from their middle lines
      const let1 = { B: ['M0,0 V40 M0,0 H15 C29,0 29,19 15,19 H0 M15,19 C33,19 33,40 15,40 H0', 28], L: ['M0,0 V40 H20', 20], U: ['M0,0 V26 C0,45 28,45 28,26 V0', 28], E: ['M22,0 H0 V40 H22 M0,20 H18', 22], S: ['M26,5 C18,-4 0,-2 0,10 C0,22 27,17 27,30 C27,43 7,43 0,35', 27], O: ['M15,0 C-5,0 -5,40 15,40 C35,40 35,0 15,0 Z', 30], X: ['M0,0 L27,40 M27,0 L0,40', 27] };
      const word = [...'BLUE SOX']; let x = 0; const pos = []; for (const c of word) { if (c === ' ') { x += 18; continue; } pos.push([c, x]); x += let1[c][1] + 19; } const tw = x - 19, sc = 1.1;
      const text = `<g transform="translate(${n1(250 - tw * sc / 2)} 411) scale(${sc} 1.12)">` + [['#0D1840', 24], [C, 15.5], [B, 3]].map(([c, w]) => pos.map(([l, a]) => `<g transform="translate(${a} 0)">` + ln(let1[l][0], c, w) + '</g>').join('')).join('') + '</g>';
      const rail = p(RL, B, 7, D) + clip('sy76l', RL, range(17, i => { const a = 58 + i * 24; return ln(`M${a},392 q12,22 24,0 M${a},476 q12,-22 24,0`, Bl, 3.5) + dot(a + 12, 434, 3, Bl); })) + text + p('M46,386 H454 V398 H46 Z', S, 5, D);
      return edge(E, S, 14, D) + p('M58,150 H442 V486 H58 Z', S, 3, D) + f(OP, Sl) + clip('sy76o', OP, course) + door + line + brk + sock(108, 247, 4, 'sy76a') + sock(304, 250, -3, 'sy76b') + lc(fr, 5) + post + roof + rail + parapet + p('M50,476 H450 V488 H50 Z', Sl, 4, D);
    } };

  // ---------- Auckland: up the terraces ----------
  out['auckland_tuatara_1976.png'] = { colors: ['#FFC001', '#171775'], about: 'Auckland is built among volcanoes, and Māori cut the slopes of many of their cones into terraces to live and work on, with storage pits and strong places above: Maungawhau, Mount Eden, the highest of them on the isthmus, still shows its steps. The 1976 crest is such a cone, and the tuatara, the club\'s emblem since 1871, climbs it, seen from above for the first time. The rows of notched triangles along the steps are niho taniwha, the teeth of the taniwha, a pattern of Māori weaving found on cloak borders, mats and wall panels. The spines down the tuatara\'s back, the peaks it is named for, are drawn the same way.',
    svg: () => { const Y = '#FFC001', Yd = '#C98A00', N = '#171775', D = '#0A0A38', Nl = '#3A3AB0', G = '#7F9A3C', Gd = '#4C6420', Gl = '#B5CB6B', C = '#FFF8E4';
      const tiers = [[142, 206, 184, 172], [206, 280, 142, 130], [280, 362, 94, 80], [362, 490, 28, 12]];
      const E = 'M' + tiers.map(([a, b, l, m]) => `${l},${a} L${m},${b}`).join(' L') + ' L' + tiers.slice().reverse().map(([a, b, l, m]) => `${500 - m},${b} L${500 - l},${a}`).join(' L') + ' Z';
      const niho = (y, h, x0, x1, n, c) => { const w = (x1 - x0) / n; return range(n, i => f(`M${n1(x0 + i * w)},${y + h} L${n1(x0 + (i + 0.5) * w)},${y} L${n1(x0 + (i + 1) * w)},${y + h} Z`, i % 2 ? c[1] : c[0])); };
      const band = tiers.map(([a, b, l, m], i) => { const q = `M${l},${a} H${500 - l} L${500 - m},${b} H${m} Z`; if (i === 3) return p(q, N, 7, D) + ln(`M${l + 6},${a + 8} H${494 - l}`, Nl, 5);
        const hh = (b - a) / 2 - 7, n = [8, 11, 15][i]; return p(q, N, 7, D) + clip('ak76t' + i, q, niho(a + 10, hh, l + 2, 498 - l, n, [Y, Y]) + niho(a + 11 + hh, hh, l - 6, 506 - l, n, [C, C]) ) + ln(q, D, 7); }).join('');
      // the tuatara, from above: a middle line and a half width at each point
      const P = [[262, 20, 11], [259, 38, 26], [254, 62, 37], [248, 88, 33], [240, 112, 28], [235, 138, 36], [238, 172, 45], [248, 206, 45], [258, 238, 36], [260, 264, 27], [250, 292, 22], [226, 316, 19], [190, 330, 16], [150, 330, 13], [118, 312, 10], [108, 284, 7], [120, 264, 4], [136, 262, 1.5]];
      const cr = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
      const M = []; for (let i = 0; i < P.length - 1; i++) for (let k = 0; k < 8; k++) M.push([0, 1, 2].map(j => cr(P[Math.max(0, i - 1)][j], P[i][j], P[i + 1][j], P[Math.min(P.length - 1, i + 2)][j], k / 8))); M.push(P[P.length - 1]);
      const nor = i => { const a = M[Math.max(0, i - 1)], b = M[Math.min(M.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; };
      const off = (i, s) => { const [nx, ny] = nor(i); return [M[i][0] + nx * s, M[i][1] + ny * s]; };
      const pt = v => v.map(n1).join(',');
      const BODY = 'M' + M.map((m, i) => pt(off(i, m[2]))).join(' L') + ' L' + M.map((m, i) => pt(off(i, -m[2]))).reverse().join(' L') + ' Z';
      let acc = 0, last = null, sp = ''; for (let i = 25; i < M.length - 6; i++) { if (last && (acc += Math.hypot(M[i][0] - M[i - 1][0], M[i][1] - M[i - 1][1])) < Math.max(12, M[i][2] * 0.62 + 5)) continue; if (last != null) { const w = Math.max(4, M[i][2] * 0.4), [nx, ny] = nor(i), a = last; sp += p(`M${pt([M[i][0] + nx * w, M[i][1] + ny * w])} L${pt([M[a][0], M[a][1]])} L${pt([M[i][0] - nx * w, M[i][1] - ny * w])} Z`, i % 2 ? Y : Y, 4, D); } last = i; acc = 0; }
      const leg = (d, tx, ty, a) => { const toes = [-60, -30, 0, 30, 60].map(q => { const r = (a + q) * Math.PI / 180; return `M${tx},${ty} L${n1(tx + 27 * Math.cos(r))},${n1(ty + 27 * Math.sin(r))}`; }).join(' '); return [ln(d, D, 44) + ln(toes, D, 21), ln(d, G, 29) + ln(toes, G, 9) + ln(d, Gd, 4, ' stroke-dasharray="1 13"')]; };
      const L = [leg('M218,140 L166,150 L142,106', 142, 104, -100), leg('M256,140 L318,134 L346,92', 346, 90, -75), leg('M232,236 L170,232 L146,268', 146, 268, 115), leg('M282,240 L340,250 L350,304', 350, 304, 78)];
      const spots = [[212, 160], [270, 150], [208, 190], [282, 186], [222, 218], [290, 214], [262, 122], [214, 120], [232, 246], [284, 246], [274, 168], [214, 206]].map(([x, y], i) => dot(x, y, [6, 5, 4][i % 3], Gl)).join('');
      const eye = s => { const [x, y] = [256 + s * 25, 56 + s * 2]; return `<g transform="rotate(${s * 14 + 4} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="9" ry="13" fill="${Y}" stroke="${D}" stroke-width="5"/><path d="M${x},${y - 8} V${y + 8}" stroke="${D}" stroke-width="4.5" stroke-linecap="round"/></g>`; };
      const tua = `<path data-edge="" d="${BODY}" fill="${D}" stroke="${D}" stroke-width="19" stroke-linejoin="round"/>` + L.map(l => l[0]).join('') + L.map(l => l[1]).join('') + f(BODY, G) + clip('ak76b', BODY, ln('M' + M.map((m, i) => pt(off(i, m[2]))).join(' L'), Gd, 15) + spots) + dot(257, 26, 2.6, D) + dot(267, 27, 2.6, D) + eye(-1) + eye(1) + sp;
      // cut letters: the A is a triangle with a notch
      const A = 'M0,54 L23,0 H35 L58,54 H41 L38,46 H20 L17,54 Z M29,17 L35,34 H23 Z', T = 'M0,0 H54 V17 H36 V54 H18 V17 H0 Z', U = 'M0,0 H18 V37 H36 V0 H54 V40 L42,54 H12 L0,40 Z', R = 'M0,0 H42 L54,11 V27 L44,36 L56,54 H36 L27,38 H18 V54 H0 Z M18,14 V25 H36 V14 Z';
      let x = 0; const parts = [[T, 54], [U, 54], [A, 58], [T, 54], [A, 58], [R, 56], [A, 58]].map(([d, w], i) => { const s = [d, x]; x += w + [8, 4, -2, -2, 3, 1, 0][i]; return s; });
      const word = `<g transform="translate(${n1(250 - x / 2 * 1.0)} 382)">` + parts.map(([d, a]) => `<path transform="translate(${a} 4)" d="${d}" fill="${Yd}" fill-rule="evenodd"/><path transform="translate(${a} 0)" d="${d}" fill="${Y}" fill-rule="evenodd"/>`).join('') + '</g>';
      return edge(E, N, 17, D) + band + word + `<text x="250" y="476" ${SANS} font-size="29" fill="${C}" text-anchor="middle" textLength="330" letter-spacing="9">AUCKLAND</text>` + tua;
    } };

  return out;
};
