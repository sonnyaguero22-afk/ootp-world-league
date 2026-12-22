// The 1976 alternate marks (cap insignia and sleeve patches) of Los Angeles, Barcelona, Berlin, Adelaide and London. Same rules
// as logos/sixties.js: a different idea each, built on the city's own craft and history, no pinned baseball, no banner.
// `data-edge` marks the outline.
module.exports = ({ SERIF }) => {
  const W = '#fff', out = {};
  const flip = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const p = (d, fill, w, stroke) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const f = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
  const ln = (d, c, w, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
  const edge = (d, fill, w, stroke) => `<path data-edge="" d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const n1 = v => v.toFixed(1);
  const pol = (cx, cy, r, a) => `${n1(cx + r * Math.cos(a))},${n1(cy + r * Math.sin(a))}`;
  const rnd = seed => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

  // ---------- Los Angeles: the towers one man built ----------
  out['los_angeles_dodgers_alt_1976.png'] = { colors: ['#005A9C', '#FFFFFF'], about: 'Simon Rodia, an Italian immigrant and tile setter, spent 33 years, 1921 to 1954, building towers in his yard on 107th Street in Watts out of steel bars, wire mesh and concrete, set with broken tile, bottle glass and seashells. The tallest stands 99 and a half feet. The city wanted them pulled down as unsafe, until a test in October 1959 put 10,000 pounds of pull on them and they held. In 1975 the committee that had saved them turned to the city as a partner in their care. The cap insignia is their skyline in the club\'s blue and white, on a wall of shards.',
    svg: () => { const B = '#005A9C', Bd = '#062F5B', Bl = '#8CC8EE', C = '#FFFDF5', cols = ['#2F86C6', '#F4C23C', '#E8694A', '#3E9E6E', '#FFFDF5', '#8CC8EE', '#D9A15B', '#FFFDF5', '#005A9C'];
      const base = 398;
      const half = (t, hw) => hw * (0.09 + 0.91 * Math.pow(t, 0.86));
      const shape = (cx, top, hw) => { const L = []; for (let i = 0; i <= 14; i++) { const t = i / 14; L.push([half(t, hw), top + (base - top) * t]); } return 'M' + L.map(([w, y]) => `${n1(cx - w)},${n1(y)}`).join(' L') + ' L' + L.reverse().map(([w, y]) => `${n1(cx + w)},${n1(y)}`).join(' L') + ' Z'; };
      const T = [[132, 150, 62, 7], [368, 112, 62, 8], [250, 62, 74, 10]];
      const fin = (cx, top) => [`M${cx},${top + 6} V${top - 34}`, [cx, top - 6, 11], [cx, top - 24, 7]];
      const under = T.map(([cx, top, hw]) => p(shape(cx, top, hw), Bd, 34, Bd) + ln(fin(cx, top)[0], Bd, 34)).join('');
      const tower = ([cx, top, hw, n]) => { const d = shape(cx, top, hw), id = 'la76' + cx, H = base - top; let r = '', x = '';
        const ys = Array.from({ length: n + 1 }, (_, i) => Math.pow(i / n, 1.18));
        ys.forEach((t, i) => { const w = half(t, hw), y = top + H * t; r += ln(`M${n1(cx - w)},${n1(y)} Q${cx},${n1(y + 5 + w * 0.32)} ${n1(cx + w)},${n1(y)}`, C, i % 2 ? 6 : 8);
          if (i) { const w0 = half(ys[i - 1], hw), y0 = top + H * ys[i - 1]; x += ln(`M${n1(cx - w0)},${n1(y0)} L${n1(cx)},${n1(y + 3 + w * 0.16)} L${n1(cx + w0)},${n1(y0)}`, Bl, 4); } });
        const [s, a, b] = fin(cx, top);
        return p(d, B, 3, Bd) + clip(id, d, x + r + [-0.34, 0.34].map(k => ln('M' + [0, 0.25, 0.5, 0.75, 1].map(t => `${n1(cx + k * half(t, hw))},${n1(top + H * t)}`).join(' L'), C, 4)).join('')) + ln(d, C, 7) + ln(s, C, 6) + dot(...a, '#F4C23C', 5, Bd) + dot(...b, '#E8694A', 5, Bd); };
      // the wall: a scalloped top, shards in white mortar
      const WALL = 'M28,480 V400 Q56,362 84,392 Q112,362 140,392 Q168,362 196,392 Q223,360 250,390 Q277,360 304,392 Q332,362 360,392 Q388,362 416,392 Q444,362 472,400 V480 Z';
      const R = rnd(4177), nx = 17, ny = 5, P = []; for (let j = 0; j <= ny; j++) { P.push([]); for (let i = 0; i <= nx; i++) P[j].push([22 + i * 456 / nx + (R() - 0.5) * 15, 364 + j * 120 / ny + (R() - 0.5) * 13]); }
      let sh = ''; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const q = [P[j][i], P[j][i + 1], P[j + 1][i + 1], P[j + 1][i]], tri = R() > 0.6, m = tri ? [[q[0], q[1], q[2]], [q[0], q[2], q[3]]] : [q];
        for (const g of m) { const cx = g.reduce((a, v) => a + v[0], 0) / g.length, cy = g.reduce((a, v) => a + v[1], 0) / g.length, k = tri ? 0.76 : 0.85; sh += f('M' + g.map(([x, y]) => `${n1(cx + (x - cx) * k)},${n1(cy + (y - cy) * k)}`).join(' L') + ' Z', cols[Math.floor(R() * cols.length)]); } }
      const plate = (x, y, r, c, c2) => dot(x, y, r, C, 5, Bd) + range(10, i => f(`M${pol(x, y, r * 0.42, i * 0.6283 - 0.24)} L${pol(x, y, r * 0.86, i * 0.6283)} L${pol(x, y, r * 0.42, i * 0.6283 + 0.24)} Z`, c)) + dot(x, y, r * 0.32, c2);
      return box(12, 12, 476, 476) + p(WALL, Bd, 24, Bd) + under + ln('M150,290 Q196,216 236,258 M264,232 Q312,176 352,236', Bd, 26) + ln('M150,290 Q196,216 236,258 M264,232 Q312,176 352,236', C, 8) + T.map(tower).join('') + p(WALL, Bd, 14, Bd) + f(WALL, '#D9E6EE') + clip('la76w', WALL, sh)
        + plate(112, 434, 25, B, '#E8694A') + plate(388, 434, 25, B, '#E8694A') + plate(250, 434, 32, '#E8694A', B) + ln(WALL, Bd, 5);
    } };

  // ---------- Barcelona: four fingers ----------
  out['barcelona_blaugrana_alt_1976.png'] = { colors: ['#F37A03', '#171775'], about: 'The old story of the Catalan flag is that a king dipped four fingers in the wounds of Wilfred the Hairy, count of Barcelona, and drew them down his plain gold shield. It is a legend, first printed in 1551. Franco died on 20 November 1975, and on 28 December, with the flag still banned, people smuggled hundreds of them into the city\'s football ground and waved them. The sleeve patch, for the year the flags came out into the open, catches the four bars as they are being drawn, by a hand in a blue and garnet cuff. The flower in the gold is the one on the city\'s sidewalk tiles.',
    svg: () => { const N = '#171775', D = '#0D0D42', G = '#F9B21B', Gd = '#E0930A', R = '#D3121F', Rd = '#9E0A16', S = '#E9A878', Sd = '#B96F45', C = '#FFF8E6', M = '#A50044', BB = '#0F55A5';
      const L = 'M250,8 C256,8 262,11 267,16 L484,233 C493,242 493,258 484,267 L267,484 C258,493 242,493 233,484 L16,267 C7,258 7,242 16,233 L233,16 C238,11 244,8 250,8 Z', IN = 'M250,40 L460,250 L250,460 L40,250 Z';
      const tips = [[166, 262], [222, 226], [278, 230], [334, 268]], kn = [[191, 356], [229, 340], [269, 340], [305, 358]];
      const bars = tips.map(([x, y], i) => f(`M${x - 17},20 H${x + 17} V${y - 8} C${x + 18},${y + 14} ${x - 18},${y + 14} ${x - 17},${y - 8} Z`, R) + ln(`M${x - 9},30 V${y - 24 - i * 6} M${x + 8},60 V${y - 40 + i * 5}`, Rd, 3.5, ' opacity=".7"')).join('');
      const flower = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">` + [0, 90, 180, 270].map(a => `<g transform="rotate(${a})">` + dot(0, -13, 10.5, Gd) + dot(0, -13, 4, G) + '</g>').join('') + dot(0, 0, 7, G) + dot(0, 0, 4.5, Gd) + '</g>';
      const fl = [[92, 250], [408, 250], [116, 196], [384, 196], [116, 304], [384, 304]].map(q => flower(...q, 0.95)).join('');
      const fing = (w, c) => tips.map(([x, y], i) => ln(`M${x},${y + 16} Q${n1((x + kn[i][0]) / 2 + (i < 2 ? -7 : 7))},${(y + kn[i][1]) / 2 + 8} ${kn[i][0]},${kn[i][1] + 14}`, c, w)).join('');
      const PALM = 'M172,352 C180,336 316,336 326,356 C328,384 312,410 300,436 H204 C196,412 176,390 172,352 Z', TH = 'M208,414 C176,398 154,376 136,342';
      const hand = fing(54, D) + ln(TH, D, 52) + p(PALM, D, 12, D) + ln(TH, S, 39) + fing(41, S) + f(PALM, S)
        + ln('M210,362 V346 M249,358 V340 M288,362 V346', Sd, 4) + kn.map(([x, y]) => ln(`M${x - 9},${y + 4} q9,-8 18,0`, Sd, 4)).join('') + ln('M204,376 L216,412 M238,372 L242,414 M272,372 L266,414', Sd, 3.5, ' opacity=".6"')
        + tips.map(([x, y], i) => { const a = Math.atan2(kn[i][0] - x, 120) * -57.3; return `<g transform="translate(${x} ${y + 16}) rotate(${n1(a)})">` + f('M-20.5,-3 A20.5,20.5 0 0 1 20.5,-3 C10,3 -10,-1 -20.5,-3 Z', R) + p('M-10,2 V-6 C-9,-15 9,-15 10,-6 V2 C6,8 -6,8 -10,2 Z', C, 3, Sd) + ln('M-12,42 q12,6 24,0', Sd, 3.5) + '</g>'; }).join('') + p('M127,342 C122,332 130,324 138,328 L146,344 C142,350 132,350 127,342 Z', C, 3, Sd);
      const CUFF = 'M186,428 C220,418 284,418 316,428 L326,540 H176 Z';
      const cuff = p(CUFF, C, 10, D) + clip('ba76c', CUFF, f('M170,440 H330 V540 H170 Z', M) + [196, 236, 276, 316].map(x => f(`M${x - 10},440 h20 V540 h-20 Z`, BB)).join('') + ln('M180,442 Q250,430 322,442', D, 6) + ln('M196,424 V436 M214,422 V434 M232,420 V432 M250,420 V432 M268,420 V432 M286,422 V434 M304,424 V436', '#D8C9A8', 3)) + ln(CUFF, D, 9);
      return edge(L, N, 8, D) + ln('M250,24 L476,250 L250,476 L24,250 Z', '#F37A03', 6) + f(IN, G) + clip('ba76i', IN, fl + `<g transform="translate(250 240) scale(.86) translate(-250 -262)">${bars + hand + cuff}</g>`) + ln(IN, D, 8);
    } };

  // ---------- Berlin: the same bear twice ----------
  out['berlin_bears_alt_1976.png'] = { colors: ['#7DC3D9', '#091F40'], about: 'When Berlin was divided, both halves kept the bear: West Berlin put it under a crown with leaves in 1954, and East Berlin went on using the city\'s 1935 arms. Skat, the national card game of Germans on both sides, came from Altenburg in what was now the East. So the cap insignia is a court card, the kind printed twice so that it is never the wrong way up. Each bear sees the other standing on its head, and the Wall, built in August 1961, runs between them.',
    svg: () => { const P = '#7DC3D9', N = '#091F40', Pl = '#D3EEF6', R = '#E0393B', C = '#FFFBF0', Y = '#F2B632', Yd = '#B97A12';
      const rr = (x, y, w, h, r) => `M${x + r},${y} H${x + w - r} A${r},${r} 0 0 1 ${x + w},${y + r} V${y + h - r} A${r},${r} 0 0 1 ${x + w - r},${y + h} H${x + r} A${r},${r} 0 0 1 ${x},${y + h - r} V${y + r} A${r},${r} 0 0 1 ${x + r},${y} Z`;
      const E = rr(68, 10, 364, 480, 40), I = rr(88, 30, 324, 440, 24), TOP = 'M80,20 H420 V190 L80,310 Z';
      const HEAD = 'M330,300 C356,240 352,176 322,142 C330,118 318,96 296,96 C282,96 272,104 268,116 C250,116 232,124 220,138 L168,152 C156,156 152,168 158,178 L166,186 L214,192 L176,204 C178,216 190,224 206,224 C222,226 232,232 236,244 L226,300 Z';
      const ARM = 'M250,240 C226,232 204,236 186,246 C168,240 150,244 142,254 C132,258 130,270 138,276 C140,288 154,292 166,286 C196,296 226,296 256,290 Z';
      const half = (id, bg, bear, line, ray, crown) => { const hi = line;
        const claws = [[142, 256, -10], [134, 270, -30], [142, 284, -58]].map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})">` + p('M4,-7 C-8,-10 -18,-4 -24,6 C-14,5 -4,8 6,6 Z', R, 3.5, line) + '</g>').join('');
        return f(TOP, bg) + clip(id, TOP, range(9, i => { const a = -Math.PI + 0.1 + i * 0.37; return f(`M270,200 L${pol(270, 200, 340, a - 0.07)} L${pol(270, 200, 340, a + 0.07)} Z`, ray); })
          + p(HEAD, bg, 22, bg) + `<g transform="translate(-8 -17)">${p(ARM, bg, 22, bg)}</g>` + p('M190,196 L224,190 L216,214 L188,207 Z', R, 3, line) + p(HEAD, bear, 6, bear) + p('M166,186 L178,199 L186,189 Z M196,206 L203,193 L210,207 Z', C, 2, bear)
          + p('M283,130 C280,114 292,106 302,112 C312,120 310,132 302,138 Z', hi, 0, 'none') + dot(236, 156, 9, C) + dot(234, 157, 4.5, bear) + ln('M222,146 L250,142', hi, 5) + p('M152,160 C154,150 166,150 176,151 C176,162 166,170 156,170 Z', bg, 3, hi)
          + ln('M270,186 l16,12 M284,170 l18,14 M300,208 l18,14 M282,222 l16,14 M318,180 l12,14 M322,238 l10,16', hi, 5) + ln('M196,164 h1 M206,172 h1 M210,160 h1', hi, 5)
          + '<g transform="translate(-8 -17)">' + claws + p(ARM, bear, 5, hi) + ln('M160,254 L178,258 M154,268 L176,270 M160,280 L178,280', hi, 5) + ln('M206,250 l14,8 M222,266 l14,8', hi, 5) + '</g>' + crown) ; };
      const tower = (x, y) => p(`M${x - 13},${y} V${y - 34} H${x - 6} V${y - 27} H${x + 6} V${y - 34} H${x + 13} V${y} Z`, Y, 5, N) + f(`M${x - 3},${y - 4} v-12 h6 v12 Z`, N);
      const seat = s => `<g transform="translate(246 116) rotate(-20) scale(1.08)">${s}</g>`;
      const band = p('M-48,0 H48 L44,-22 H-44 Z', Y, 5, N) + ln('M-46,-10 H46 M-28,-1 V-10 M4,-1 V-10 M34,-1 V-10 M-12,-11 V-21 M20,-11 V-21', Yd, 3.5);
      const leaf = (x, y, a, k) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">` + p('M0,4 L-6,-10 C-18,-12 -18,-26 -8,-26 C-10,-40 10,-40 8,-26 C18,-26 18,-12 6,-10 Z', Y, 5, N) + ln('M0,-4 V-24', Yd, 3.5) + '</g>';
      const west = seat([[-38, -22, -14, 0.8], [38, -22, 14, 0.8], [0, -24, 0, 1.05]].map(q => leaf(...q)).join('') + band), east = seat(tower(-32, -20) + tower(32, -20) + `<g transform="translate(0 -19) scale(1.2)">${tower(0, 0)}</g>` + band);
      const idx = (c, o) => `<text x="120" y="82" text-anchor="middle" ${SERIF} font-size="50" fill="${c}" stroke="${o}" stroke-width="7" paint-order="stroke">B</text>` + `<g transform="translate(120 110)">` + `<ellipse cx="0" cy="6" rx="12" ry="9" fill="${c}"/>` + [[-13, -4], [-5, -11], [5, -11], [13, -4]].map(([x, y]) => dot(x, y, 4, c)).join('') + '</g>';
      // the wall: concrete slabs under a pipe, seen square on
      const wall = `<g transform="translate(250 250) rotate(-19.44)">` + f('M-200,-19 H200 V19 H-200 Z', N) + f('M-200,-13 H200 V13 H-200 Z', '#C9CDCB') + range(9, i => ln(`M${-160 + i * 40},-13 V13`, '#7C8586', 4)) + ln('M-200,-10 H200', C, 4) + ln('M-200,10 H200', '#9AA3A3', 4) + '</g>';
      const inner = half('be76a', P, N, Pl, '#94D0E2', west) + idx(N, P) + `<g transform="rotate(180 250 250)">${half('be76b', N, P, N, '#12305C', east)}${idx(P, N)}</g>` + wall;
      return edge(E, C, 12, N) + clip('be76i', I, inner) + ln(I, N, 7);
    } };

  // ---------- Adelaide: the magpie from above ----------
  out['adelaide_magpies_alt_1976.png'] = { colors: ['#111111', '#1FA6A0'], about: 'Magpies in Adelaide are the white-backed kind, black at the head, wings and tail tip and white the whole way down the back, and the bird on the state badge of 1904 is one of them. Seen from above with its wings swept back, it spells the city\'s first letter: the wings are the legs of an A and the black band on the tail is the bar. In spring, nesting magpies swoop at anyone who walks by. The bird flies over an octagon of facets, for the Festival Centre by the Torrens, opened in June 1973 and planned throughout on octagons, in the colors of South Australian opal.',
    svg: () => { const K = '#111111', T = '#1FA6A0', C = '#FFFFFF', G = '#C6D2D6', cols = ['#1FA6A0', '#178A8A', '#2FBFB0', '#1D7F96', '#46C9A8', '#1B6F8A', '#25A3B8', '#6FD6B8'], acc = ['#F2C94C', '#E9785A', '#8E7CD8'];
      const oc = r => Array.from({ length: 8 }, (_, i) => { const a = Math.PI / 8 + i * Math.PI / 4; return [250 + r * Math.cos(a), 250 + r * Math.sin(a)]; });
      const pt = v => v.map(n1).join(','), poly = a => 'M' + a.map(pt).join(' L') + ' Z', mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      const E = poly(oc(252)), I = poly(oc(228)), rings = [228, 168, 104].map(oc); let fc = '', k = 0;
      const tri = (a, b, c, z) => { fc += p(poly([a, b, c]), z || cols[(k * 5 + (k >> 3)) % 8], 3, '#0E4F5A'); k++; };
      for (let j = 0; j < 2; j++) for (let i = 0; i < 8; i++) { const a = rings[j][i], b = rings[j][(i + 1) % 8], c = rings[j + 1][i], d = rings[j + 1][(i + 1) % 8], m = mid(a, b); const hot = j === 0 && i % 3 === 1 ? acc[(i / 3 | 0) % 3] : 0; tri(a, m, c); tri(m, c, d, hot); tri(m, b, d); }
      for (let i = 0; i < 8; i++) tri(rings[2][i], rings[2][(i + 1) % 8], [250, 250]);
      // the bird, left half drawn and mirrored
      const WING = 'M250,112 C222,112 204,128 194,156 C176,214 150,276 124,328 C112,354 98,382 82,408 L104,402 L98,424 L121,412 L118,434 L141,417 L141,436 L162,414 C184,384 204,346 214,316 L250,200 Z';
      const PATCH = 'M206,166 C194,206 172,262 150,304 C144,320 136,334 130,348 L152,352 C176,320 198,270 212,220 Z';
      const wing = p(WING, K, 6, K) + f(PATCH, C) + ln('M196,206 L210,212 M185,234 L201,241 M173,262 L190,270 M160,290 L178,299 M147,318 L164,328', K, 5) + ln('M112,392 L142,346 M126,400 L156,352 M144,402 L172,350 M160,394 L188,346', '#5B6B72', 4.5);
      const BACK = 'M250,112 C236,112 228,122 224,140 C216,190 208,256 196,318 L188,346 H312 L304,318 C292,256 284,190 276,140 C272,122 264,112 250,112 Z';
      const BAND = 'M190,336 L178,374 Q250,402 322,374 L310,336 Q250,356 190,336 Z';
      const HEAD = 'M250,64 C230,64 220,80 220,98 C220,118 232,132 250,144 C268,132 280,118 280,98 C280,80 270,64 250,64 Z', BILL = 'M250,20 C243,34 238,52 236,72 H264 C262,52 257,34 250,20 Z';
      const sil = [BACK, BAND, HEAD, BILL].map(d => p(d, C, 26, C)).join('');
      const bird = flip(p(WING, C, 26, C)) + sil + flip(wing) + p(BACK, C, 7, K) + ln('M250,158 V334 M232,214 L225,340 M268,214 L275,340', G, 5) + ln('M240,166 q10,8 20,0 M236,190 q14,9 28,0', G, 4) + p(BAND, K, 6, K) + ln('M224,356 L220,380 M250,360 V386 M276,356 L280,380', '#5B6B72', 4)
        + p(HEAD, K, 6, K) + p(BILL, '#B9CBD3', 6, K) + f('M250,20 C245,30 242,38 240,46 H260 C258,38 255,30 250,20 Z', K) + ln('M250,48 V68', K, 3.5) + flip(p('M222,88 C226,80 234,82 235,90 C233,97 225,97 222,88 Z', '#B5462A', 0, 'none') + dot(228, 89, 3, K));
      return edge(E, C, 12, K) + f(I, T) + fc + ln(I, K, 9) + `<g transform="translate(250 247) scale(.86) translate(-250 -236)">${bird}</g>`;
    } };

  // ---------- London: a pearly king ----------
  out['london_ravens_alt_1976.png'] = { colors: ['#111111', '#C8102E'], about: 'The market traders of London, the costermongers, used to sew lines of pearl buttons on their clothes. In the late 1870s Henry Croft, an orphan who swept the streets, covered a whole suit in them so that people would stop and give money to charity, and London has had pearly kings and queens ever since. Their association was formed again in 1975. The sleeve patch crowns a pearly king of the Ravens, whose park is at Mile End: a flat cap, a red neckerchief, and buttons sewn in wheels and rows.',
    svg: () => { const K = '#111111', R = '#C8102E', Rd = '#8E0A20', C = '#FFFBF0', G = '#B9BEC4', Gd = '#59616B', Bl = '#33405C';
      const btn = (x, y, r = 7) => dot(n1(x), n1(y), r, C, 2, G) + dot(n1(x - r * 0.28), n1(y), r * 0.17, Gd) + dot(n1(x + r * 0.28), n1(y), r * 0.17, Gd);
      const along = (P, step, r) => { let o = '', left = 0; for (let i = 1; i < P.length; i++) { const [a, b] = P[i - 1], [c, d] = P[i], l = Math.hypot(c - a, d - b); let s = left; for (; s <= l; s += step) o += btn(a + (c - a) * s / l, b + (d - b) * s / l, r); left = s - l; } return o; };
      const bez = (a, b, c, d) => Array.from({ length: 25 }, (_, i) => { const t = i / 24, u = 1 - t; return [0, 1].map(k => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k]); });
      const wheel = (x, y, r, n, b = 6) => range(n, i => btn(x + r * Math.cos(i * 6.2832 / n - 1.5708), y + r * Math.sin(i * 6.2832 / n - 1.5708), b)) + btn(x, y, b + 2);
      const HEAD = 'M368,166 C396,220 392,290 372,346 L352,392 H190 L200,356 L180,360 L192,328 L170,328 L186,300 C182,284 184,268 188,256 L176,150 Z';
      const UP = 'M212,176 C164,158 104,164 64,196 C44,212 32,232 28,256 C44,246 62,240 80,238 L200,244 Z', LO = 'M200,244 L84,240 C100,256 130,268 164,270 L200,268 Z';
      const CAP = 'M126,150 C120,128 136,112 160,106 C176,60 236,28 300,36 C364,44 410,92 408,150 C408,170 398,182 384,184 C330,164 250,160 190,170 C160,172 132,168 126,150 Z', PEAK = 'M196,168 C160,164 122,166 98,178 C84,170 88,152 104,144 C124,132 150,128 176,130 Z';
      const COAT = 'M190,372 C140,388 86,404 58,436 C46,450 42,468 40,486 H460 C460,462 452,436 432,420 C404,398 376,386 360,372 Z';
      const SC = 'M184,350 C230,378 320,378 374,346 L384,378 C330,412 230,414 176,386 Z', KN = 'M236,392 C222,404 222,424 240,430 L222,476 L262,456 L286,478 L282,430 C300,420 296,400 280,392 Z';
      const all = [HEAD, UP, LO, CAP, PEAK, COAT, SC];
      const bg = all.map(d => p(d, R, 46, R)).join(''), key = all.map(d => p(d, C, 20, C)).join('');
      const feathers = ln('M206,296 l14,18 M200,326 l18,14 M214,346 l16,8 M238,288 l12,18 M262,304 l10,18 M290,290 l8,20 M318,304 l4,20 M344,280 l2,22 M356,316 l-2,18 M322,262 l4,18 M348,236 l4,20 M280,262 l8,16 M236,322 l12,14 M300,334 l4,12 M268,340 l6,10', Bl, 7);
      const rows = along(bez([140, 146], [176, 66], [336, 6], [392, 150]), 19, 7) + wheel(284, 104, 27, 10, 6.5) + along([[176, 146], [236, 140]], 18, 6) + along([[332, 142], [376, 154]], 18, 6);
      const coatB = along(bez([62, 462], [80, 420], [140, 408], [186, 394]), 19, 7) + along(bez([438, 462], [428, 424], [400, 408], [372, 394]), 19, 7) + wheel(128, 454, 23, 9, 6) + wheel(376, 454, 23, 9, 6) + along([[190, 420], [212, 480]], 17, 6) + along([[328, 418], [306, 480]], 17, 6);
      return box(8, 10, 484, 480) + `<g transform="translate(12 7) scale(.945)">` + bg + key + p(COAT, K, 4, K) + coatB + p(HEAD, K, 4, K) + feathers
        + p(LO, '#2A303A', 7, K) + p(UP, '#59616B', 7, K) + ln('M80,206 C116,180 162,178 204,192', '#AEB6BF', 7) + ln('M54,226 C100,218 150,222 196,226', K, 4) + p('M212,176 C190,168 168,166 148,170 C160,186 176,204 196,212 Z', K, 3, K) + ln('M150,190 h14', K, 7)
        + dot(238, 210, 19, C) + dot(235, 211, 11.5, '#D98A1A') + dot(234, 212, 6.5, K) + dot(231, 208, 2.4, W) + ln('M212,196 C226,184 248,184 264,198', K, 9)
        + p(SC, R, 8, K) + clip('lo76s', SC, range(12, i => dot(196 + i * 16.4, 372 + (i % 2 ? 14 : -4) + 14 * Math.sin(i / 11 * 3.14), 4, C))) + p(KN, R, 8, K) + ln('M244,430 L250,410 M274,430 L268,412', Rd, 5) + dot(240, 456, 4, C) + dot(272, 456, 4, C) + dot(256, 442, 4, C)
        + p(CAP, K, 9, C) + rows + p(PEAK, '#262A33', 7, C) + along(bez([108, 166], [120, 152], [150, 150], [178, 150]), 17, 6) + dot(292, 38, 10, C, 4, K) + '</g>';
    } };

  return out;
};
