// Three national crests for the 1988 World Baseball Classic (CLASSIC.md, data/classic-crests.json): Cuba, France and Venezuela,
// each the crest of a baseball team built on its country's own emblem. `data-edge` marks the outline the renderer trims to.
module.exports = ({ star }) => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const ln = (d, c, w) => p(d, 'none', w, c);
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const polar = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)];
  const cubic = ([a, b, c, d], t) => { const u = 1 - t, f = i => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i], g = i => 3 * u * u * (b[i] - a[i]) + 6 * u * t * (c[i] - b[i]) + 3 * t * t * (d[i] - c[i]), l = Math.hypot(g(0), g(1)) || 1; return [f(0), f(1), g(0) / l, g(1) / l]; };
  const off = ([x, y, tx, ty], a, c) => `${n1(x + tx * a - ty * c)},${n1(y + ty * a + tx * c)}`;
  // A ribbon along a cubic, w0 wide at the start, w1 in the middle, pointed (or w2) at the end.
  const lock = (c, w0, w1, w2 = 0, m = 24) => { const L = [], R = []; for (let i = 0; i <= m; i++) { const t = i / m, q = cubic(c, t), w = (1 - t) * (1 - t) * w0 + 2 * t * (1 - t) * w1 * 1.5 + t * t * w2; L.push(off(q, 0, w)); R.push(off(q, 0, -w)); } return 'M' + L.join(' L') + ' L' + R.reverse().join(' L') + ' Z'; };
  const text = (id, x, y, size, fam, t, w, c, sw, extra = '') => `<text ${id ? `id="${id}" ` : ''}x="${x}" y="${y}" font-family="${fam}" font-size="${size}" font-weight="bold" fill="${c}" stroke="${c}" stroke-width="${sw}" stroke-linejoin="round" text-anchor="middle" textLength="${w}" lengthAdjust="spacingAndGlyphs"${extra}>${t}</text>`;

  // ---------- Cuba: the royal palm ----------
  out['wbc_cub_1988.png'] = { colors: ['#002A8F', '#CF142B'],
    about: 'The palma real, the royal palm, is Cuba\'s national tree and stands on its coat of arms, below a sun rising out of the sea. Its smooth trunk swells out just below the green shaft that carries the fronds, much as a bat swells at the barrel, so here the trunk is a bat with its knob at the foot. The sun behind it is the red of the flag\'s triangle. The letters carry the flag\'s five stripes, three blue and two white, and the lone star is on the barrel where a bat maker would burn his mark.',
    svg: () => { const B = '#002A8F', Bl = '#2F5FD0', R = '#CF142B', Rl = '#EE4A4E', Rd = '#8E0A1C', G = '#1E8A4C', Gl = '#6CC64A', Gd = '#0B5131', T = '#D9A25C', Tl = '#F5CF92', Td = '#A46A2C', W = '#FFFFFF', K = '#0A1433', cx = 250, cy = 128;
      // fronds: [end control points relative to the crown], drawn back to front
      const FR = [[[-6, -70], [-20, -120], [-54, -138]], [[6, -70], [20, -120], [54, -138]], [[-40, -72], [-104, -118], [-156, -92]], [[40, -72], [104, -118], [156, -92]], [[-54, -48], [-150, -70], [-204, 6]], [[54, -48], [150, -70], [204, 6]], [[-48, -22], [-128, -10], [-168, 88]], [[48, -22], [128, -10], [168, 88]], [[-30, 4], [-76, 30], [-92, 118]], [[30, 4], [76, 30], [92, 118]]].map(f => [[0, 0], ...f].map(([x, y]) => [cx + x, cy + y]));
      const leaf = (c, s) => { const N = 11; let d = ''; for (let i = 0; i < N; i++) { const t = .13 + .85 * i / (N - 1), q = cubic(c, t), L = 16 + 34 * Math.pow(Math.sin(Math.PI * Math.min(.94, .14 + t * .72)), 1.1), a = L * .92, b = L * .6 * s; d += `M${off(q, -6, 0)} Q${off(q, a * .25, b * .8)} ${off(q, a, b)} Q${off(q, a * .7, b * .25)} ${off(q, 5, 0)} Z `; } return d; };
      const frond = c => { const flip = c[3][0] < cx ? 1 : -1, spine = `M${c[0]} C${c[1]} ${c[2]} ${c[3]}`; return p(leaf(c, 1) + leaf(c, -1), K, 13, K) + ln(spine, K, 16) + p(leaf(c, flip), Gl) + p(leaf(c, -flip), G) + ln(spine, Gd, 7) + ln(spine, '#C9EC8C', 2.6); };
      const fsil = (c, w) => FR.map(f => p(leaf(f, 1) + leaf(f, -1), c, w, c)).join('');
      const BAT = 'M230,206 C220,232 214,262 218,292 C222,330 236,360 238,400 V474 C238,484 222,484 222,494 C222,506 278,506 278,494 C278,484 262,484 262,474 V400 C264,360 278,330 282,292 C286,262 280,232 270,206 Z';
      const SHAFT = 'M238,126 H262 C264,150 276,176 274,210 Q250,220 226,210 C224,176 236,150 238,126 Z';
      const sr = 192, sy = 226, SUN = `M${cx - 130},${sy + 141} A${sr},${sr} 0 1 1 ${cx + 130},${sy + 141} Z`;
      const F = 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif', nm = (c, w, id) => text(id, 250, 452, 146, F, 'CUBA', 470, c, w), y0 = 350;
      const sil = (c, w) => p(SUN, c, w, c) + fsil(c, w) + nm(c, w + 14) + p(BAT, c, w, c);
      return box(-26, -58, 552, 592) + sil(K, 48) + sil(W, 34) + sil(K, 16)
        + p(SUN, R, 9, K) + clip('cu88s', SUN, range(18, i => { const a = -186 + i * 24, [x, y] = polar(cx, cy + 60, 420, a - 5.5), [u, v] = polar(cx, cy + 60, 420, a + 5.5); return p(`M${cx},${cy + 60} L${n1(x)},${n1(y)} L${n1(u)},${n1(v)} Z`, Rl); }) + p('M50,330 H450 V390 H50 Z', Rd)) + p(SUN, 'none', 8, K)
        // the bat
        + p(BAT, T, 10, K) + clip('cu88b', BAT, p('M210,200 H240 C230,240 226,280 232,310 C240,350 246,380 246,400 V510 H210 Z', Tl) + p('M290,200 H264 C274,240 274,290 264,330 C256,360 254,390 254,510 H290 Z', Td) + ln('M250,236 C246,260 247,290 251,330 M259,226 C262,250 262,268 259,280', Td, 3) + p('M200,200 H300 V222 Q250,236 200,222 Z', Td)) + star(250, 276, 22, W).replace(/<(polygon|path)/, `<$1 stroke="${K}" stroke-width="9" paint-order="stroke" stroke-linejoin="round"`)
        + p(SHAFT, G, 9, K) + clip('cu88g', SHAFT, p('M220,120 H248 C246,150 238,180 238,216 H220 Z', Gl) + p('M280,120 H258 C262,150 266,180 262,220 H280 Z', Gd))
        + FR.map(frond).join('')
        // the name, in the five stripes
        + nm(K, 24) + nm(W, 10) + nm(K, 4.5) + `<clipPath id="cu88c">${nm(B, 0)}</clipPath>` + nm(B, 0) + `<g clip-path="url(#cu88c)">` + `<rect x="0" y="${y0}" width="500" height="22" fill="${Bl}"/>` + [371, 412].map(y => `<rect x="0" y="${y}" width="500" height="19" fill="${W}"/>`).join('') + '</g>' + p('M222,484 H278 V500 H222 Z', 'none'); } };

  // ---------- France: Marianne ----------
  out['wbc_fra_1988.png'] = { colors: ['#002395', '#ED2939'],
    about: 'Marianne has stood for the French Republic since the Revolution, and her bust is in town halls all over the country, by custom and not by law. Here she is white like marble. She wears the red Phrygian cap of liberty, whose point falls forward, and her hair blows back in blue. The cockade pinned to the cap has the blue center, white ring and red rim of France since July 1789, and the white ring is baseball leather with its red stitches. She takes the place of the rooster of 1960.',
    svg: () => { const B = '#002395', Bl = '#3C66D8', Bx = '#8FB0F5', Bd = '#00125A', R = '#ED2939', Rl = '#FF7A78', Rd = '#A30F22', W = '#FFFFFF', S = '#D5DCEB', Sd = '#9FAECB', K = '#070D2B';
      const FACE = 'M170,160 C156,176 146,196 146,214 C146,224 142,232 136,242 L110,280 C106,288 110,294 120,295 L134,297 C134,303 132,307 127,312 C120,318 120,323 127,327 L136,330 L128,335 C122,341 124,348 132,352 C126,362 126,376 136,386 C152,398 178,396 204,386 C212,396 212,414 200,444 H330 C312,400 318,360 344,300 L330,190 Z';
      const CAP = 'M154,178 C146,150 152,128 166,112 C146,122 120,120 106,104 C94,88 100,66 122,56 C172,18 262,-4 326,34 C382,68 398,140 380,214 C376,244 362,262 340,272 C330,244 306,232 276,226 C232,218 186,206 154,178 Z';
      const BAND = 'M154,178 C186,206 232,218 276,226 C306,232 330,244 340,272 C352,268 362,260 368,250 C352,222 326,208 290,200 C240,190 196,180 158,150 C151,158 151,168 154,178 Z';
      // hair streaming back, back to front: [curve, widths, fill]
      const HL = [
        [[[318, 262], [400, 290], [420, 200], [492, 176]], 26, 25, Bd], [[[300, 270], [392, 330], [424, 224], [512, 236]], 26, 28, Bl], [[[290, 280], [372, 386], [424, 260], [506, 300]], 28, 30, B],
        [[[280, 290], [340, 430], [410, 312], [486, 362]], 28, 29, Bl], [[[272, 292], [296, 440], [372, 372], [440, 412]], 26, 27, B]];
      const FR = [[[[262, 224], [226, 240], [232, 280], [206, 302]], 12, 13, B], [[[290, 230], [246, 262], [268, 310], [236, 340]], 15, 17, Bl]];
      const hair = ([c, a, b, f]) => { const e = c.map(v => v.slice()); return p(lock(c, a, b), f, 9, K) + ln([.38, -.1].map(o => 'M' + Array.from({ length: 15 }, (_, i) => { const t = .1 + i * .052, u = 1 - t; return off(cubic(c, t), 0, o * (u * u * a + 3 * t * u * b) * -1.2); }).join(' L')).join(' '), f === Bl ? Bx : Bl, 5); };
      const cap = [292, 124], pet = range(16, i => { const a = i * 22.5, [x, y] = polar(...cap, 70, a - 11.25), [u, v] = polar(...cap, 70, a + 11.25), [m, n] = polar(...cap, 79, a); return `<path d="M${cap} L${n1(x)},${n1(y)} Q${n1(m)},${n1(n)} ${n1(u)},${n1(v)} Z" fill="${i % 2 ? R : Rd}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`; });
      const F = 'Bodoni MT Black, Bodoni MT, DejaVu Serif, serif', nm = (c, w, dy = 0) => text('', 250, 500 + dy, 112, F, 'FRANCE', 456, c, w);
      const sil = (c, w) => [FACE, CAP, ...HL.map(h => lock(h[0], h[1], h[2]))].map(d => p(d, c, w, c)).join('') + nm(c, w + 12);
      return box(-14, -14, 552, 554) + sil(K, 46) + sil(W, 32) + sil(K, 16)
        + HL.map(hair).join('')
        // face
        + p(FACE, W, 10, K) + clip('fr88f', FACE, p('M204,386 C240,372 270,340 284,300 L360,260 V450 H190 C210,420 212,400 204,386 Z', S) + p('M300,300 L360,260 V450 H262 C290,400 300,350 300,300 Z', Sd) + p('M136,386 C160,398 200,388 236,362 C216,380 176,380 150,366 Z', S) + p('M150,176 C190,214 250,226 300,232 L300,250 C240,244 190,232 146,206 Z', S) + p('M112,292 C122,284 138,284 146,290 L142,304 H112 Z', S))
        + p('M136,330 C144,327 154,327 162,331 C152,344 138,348 128,346 C122,342 126,336 136,330 Z', '#F6A9AE') + p('M127,312 C136,312 150,320 162,331 C150,331 142,329 134,330 C122,326 120,318 127,312 Z', '#D9606C') + ln('M124,328 C138,331 150,328 164,332', K, 5) + ln('M140,297 C149,293 151,285 146,278', K, 6)
        // eye and brow
        + p('M156,246 C166,232 188,232 204,248 C190,258 168,260 156,246 Z', W, 5, K) + `<clipPath id="fr88e"><path d="M156,246 C166,232 188,232 204,248 C190,258 168,260 156,246 Z"/></clipPath><g clip-path="url(#fr88e)">` + dot(172, 246, 11, B) + dot(170, 246, 5, K) + '</g>' + ln('M154,245 C164,230 188,229 210,250', K, 8) + ln('M150,222 C166,212 192,212 214,226', K, 9)
        + FR.map(hair).join('')
        // cap
        + p(CAP, R, 10, K) + clip('fr88c', CAP, p('M104,96 C104,70 160,30 230,18 C290,10 330,30 350,60 C300,36 240,40 190,64 C160,78 132,96 104,96 Z', Rl) + p('M166,112 C150,122 120,120 106,104 C130,108 158,96 182,88 C214,78 226,96 208,112 C184,132 170,150 166,176 L146,170 C146,140 154,124 166,112 Z', Rd) + p('M400,100 C392,160 372,214 330,240 L400,270 Z', Rd)) + ln('M166,112 C178,104 190,98 204,96', K, 7) + p(BAND, W, 8, K) + ln('M166,170 C200,196 246,204 286,212 C316,218 340,230 354,252', B, 6)
        // cockade
        + p('M282,186 L262,262 L286,250 L302,268 L306,190 Z', B, 7, K) + p('M302,190 L318,262 L334,242 L354,248 L328,180 Z', R, 7, K)
        + dot(...cap, 76, K) + pet.replace(/^/, '') + dot(...cap, 53, W, 7, K) + dot(cap[0], cap[1], 53, 'none') + ln(range(18, i => { const a = i * 20, q = (r, d) => polar(...cap, r, a + d).map(n1); return `M${q(48, -5)} L${q(39, 3)} L${q(30, -5)} `; }), R, 4.6) + `<circle cx="${cap[0]}" cy="${cap[1]}" r="39" fill="none" stroke="${R}" stroke-width="3"/>` + dot(...cap, 26, B, 7, K) + p(`M${cap[0] - 17},${cap[1] - 3} A18,18 0 0 1 ${cap[0] + 6},${cap[1] - 17} A24,24 0 0 0 ${cap[0] - 17},${cap[1] - 3} Z`, Bx)
        // name
        + nm(K, 28) + nm(R, 10, 5) + nm(K, 9) + nm(W, 0); } };

  // ---------- Venezuela: the white horse ----------
  out['wbc_ven_1988.png'] = { colors: ['#F4C20D', '#00247D', '#CF142B'],
    about: 'The wild white horse of independence runs across the blue field of Venezuela\'s arms, and many take it for Palomo, Simón Bolívar\'s own. Its mane here is the flag: yellow, blue and red, with the seven stars of 1988 in the blue, one for each province that declared independence in 1811. An eighth came in 2006. The coat is baseball leather, and the mane is sewn to it with red stitches. On the arms of these years the horse ran to the right with its head turned back; this one looks where it is going.',
    svg: () => { const Y = '#F4C20D', Yl = '#FFE680', Yd = '#C98A06', B = '#00247D', Bl = '#2C5BC8', R = '#CF142B', Rl = '#F0525A', Rd = '#8C0A1C', W = '#FFFFFF', S = '#D3DBE8', Sd = '#9CAAC4', K = '#0B1026';
      const BODY = 'M392,82 C412,82 432,92 442,108 L484,156 C498,172 496,196 480,202 C466,206 452,200 442,192 C424,194 404,190 390,176 C388,194 390,212 384,234 C378,262 360,282 332,286 C290,292 250,280 214,268 C196,292 146,290 124,256 C106,222 124,186 166,180 C206,174 246,194 290,182 C318,160 340,96 392,86 Z';
      // legs: joints as [x, y, half width]
      const limb = q => q.slice(1).map((b, i) => { const a = q[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]), x = -(b[1] - a[1]) / d, y = (b[0] - a[0]) / d; return `M${n1(a[0] + x * a[2])},${n1(a[1] + y * a[2])} L${n1(b[0] + x * b[2])},${n1(b[1] + y * b[2])} L${n1(b[0] - x * b[2])},${n1(b[1] - y * b[2])} L${n1(a[0] - x * a[2])},${n1(a[1] - y * a[2])} Z M${n1(b[0] - b[2])},${n1(b[1])} a${b[2]},${b[2]} 0 1 0 ${b[2] * 2},0 a${b[2]},${b[2]} 0 1 0 ${-b[2] * 2},0 Z`; }).join(' ');
      const hoof = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})">${p('M-11,-6 L11,-6 L17,18 H-17 Z', K, 6, K)}${p('M-8,-1 L2,-1 L1,12 H-10 Z', '#4B5678')}</g>`;
      const LG = { n1: [[346, 250, 30], [410, 252, 15], [452, 290, 9]], f1: [[352, 256, 26], [404, 296, 13], [366, 322, 8.5]], n2: [[158, 236, 40], [124, 292, 19], [72, 294, 12], [38, 326, 8.5]], f2: [[190, 250, 34], [172, 304, 16], [122, 318, 11], [96, 350, 8.5]] };
      const HF = { n1: [458, 297, -52], f1: [358, 327, 62], n2: [32, 334, 42], f2: [90, 358, 38] };
      const EAR = 'M384,96 C376,74 380,56 392,42 C406,56 410,76 404,96 Z', EAR2 = 'M402,94 C402,74 410,60 424,50 C430,66 426,86 416,102 Z';
      // the mane: three waves from the crest of the neck
      const M0 = [[396, 88], [352, 44], [300, 58], [246, 62], [186, 66], [130, 2], [54, 38]];
      const M1 = [[374, 92], [340, 92], [300, 106], [246, 106], [186, 106], [128, 56], [30, 88]];
      const M2 = [[350, 112], [326, 136], [296, 154], [246, 152], [186, 150], [128, 112], [16, 146]];
      const M3 = [[312, 166], [300, 184], [272, 186], [246, 182], [186, 176], [126, 158], [46, 196]];
      const band = (a, b, t) => `M${a[0]} C${a[1]} ${a[2]} ${a[3]} C${a[4]} ${a[5]} ${t} C${n1(t[0] + 60)},${n1(t[1] + 6)} ${n1((b[5][0]))},${n1(b[5][1])} ${b[3]} C${b[2]} ${b[1]} ${b[0]} Z`;
      const YB = band(M0, M1, [40, 44]), BB = band(M1, M2, [6, 104]), RB = band(M2, M3, [22, 172]);
      const TAIL = [[[134, 206], [92, 176], [70, 236], [14, 220]], [[130, 220], [94, 206], [72, 262], [8, 256]]];
      const F = 'Gill Sans Ultra Bold, Arial Black, DejaVu Sans, sans-serif';
      const nm = (c, w, dy = 0) => `<g transform="translate(0 ${dy})"><g transform="translate(250 450) skewX(-9) scale(1 1.22)">${text('', 0, 0, 84, F, 'VENEZUELA', 496, c, w)}</g></g>`;
      const FIELD = 'M150,262 H396 L372,330 L388,352 V400 H66 V344 L132,290 Z';
      const all = [YB, BB, RB, BODY, EAR, EAR2, ...Object.values(LG).map(limb), ...TAIL.map(c => lock(c, 14, 18))];
      const sil = (c, w) => all.map(d => p(d, c, w, c)).join('') + Object.values(HF).map(([x, y]) => dot(x, y, 15, c, w, c)).join('') + nm(c, w + 14) + p(FIELD, c, w, c);
      const mid = t => { const f = m => t < .5 ? cubic([m[3], m[2], m[1], m[0]], 1 - t * 2) : cubic([m[3], m[4], m[5], [6, 104]], t * 2 - 1); const a = f(M1), b = f(M2); return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
      const run = Array.from({ length: 201 }, (_, i) => mid(i / 200)), len = run.reduce((a, q, i) => [...a, i ? a[i - 1] + Math.hypot(q[0] - run[i - 1][0], q[1] - run[i - 1][1]) : 0], []);
      const STARS = Array.from({ length: 7 }, (_, i) => run[len.findIndex(l => l >= len[200] * (.17 + i * .108))]);
      const crest = [[390, 92], [350, 104], [326, 154], [300, 180]];
      return box(-26, 14, 552, 484) + sil(K, 46) + sil(W, 32) + sil(K, 16)
        + TAIL.map((c, i) => p(lock(c, 14, 18), i ? W : S, 8, K)).join('')
        + p(FIELD, B, 8, K) + clip('ve88f', FIELD, p('M0,318 C120,300 380,300 500,318 V420 H0 Z', Bl) + p('M0,342 C120,326 380,326 500,342 V420 H0 Z', B))
        // far legs
        + ['f1', 'f2'].map(k => p(limb(LG[k]), Sd, 16, K) + hoof(...HF[k]) + p(limb(LG[k]), Sd)).join('')
        + p(EAR2, S, 8, K)
        // near legs and body
        + ['n1', 'n2'].map(k => p(limb(LG[k]), W, 16, K) + hoof(...HF[k])).join('') + p(BODY, W, 16, K) + ['n1', 'n2'].map(k => p(limb(LG[k]), W)).join('') + p(BODY, W)
        + clip('ve88b', BODY, p('M110,250 C150,300 200,262 230,256 C280,270 330,266 384,226 L390,300 H110 Z', S) + p('M390,170 C380,190 366,214 344,226 C372,240 392,220 400,184 Z', S) + p('M232,190 C250,214 246,250 222,266 L250,276 C268,250 262,214 244,190 Z', S) + p('M340,192 C326,216 328,244 344,262 L330,276 C308,252 310,216 326,190 Z', S) + p('M392,176 C410,192 430,194 446,192 C456,200 472,204 486,198 L480,212 H400 Z', S) + p('M446,116 L480,156 C484,162 484,168 480,172 C466,156 450,138 438,120 Z', S))
        + ln('M212,262 C224,246 226,230 220,214 M352,238 C346,226 346,212 352,200', Sd, 6) + ln('M140,292 L80,300 L46,328 M372,264 L406,264 L442,298', S, 7)
        // head
        + p(EAR, W, 8, K) + p('M392,56 C386,68 386,80 390,92 L397,92 C400,78 399,66 392,56 Z', '#E9A9A4') + ln('M390,174 C408,176 420,164 420,148', K, 6) + ln('M478,200 C470,196 464,190 456,186', K, 5.5) + p('M470,166 C478,166 482,174 478,180 C472,180 468,174 470,166 Z', K) + p('M416,122 C424,112 438,114 444,126 C436,134 422,132 416,122 Z', K) + dot(434, 121, 3, W) + ln('M414,112 C422,104 434,104 442,112', K, 5.5)
        // the mane
        + p(RB, R, 9, K) + clip('ve88r', RB, p('M340,140 C300,172 260,170 246,164 C190,150 130,126 10,164 V130 H340 Z', Rl) + p('M330,176 C290,190 260,180 246,176 C190,170 130,150 40,196 L60,210 H320 Z', Rd))
        + p(BB, B, 9, K) + clip('ve88u', BB, p('M380,90 C340,100 300,118 246,118 C186,118 128,68 0,104 V60 H380 Z', Bl)) + p(BB, 'none', 7, K)
        + p(YB, Y, 9, K) + clip('ve88y', YB, p('M400,84 C352,56 300,74 246,76 C186,78 130,18 30,46 V0 H400 Z', Yl) + p('M380,92 C340,82 300,96 246,96 C186,96 128,44 30,60 L30,110 H380 Z', Yd)) + p(YB, 'none', 7, K)
        + STARS.map(([x, y]) => star(x, y, 15, W)).join('')
        // the stitches that hold it
        + ln(`M${crest[0]} C${crest[1]} ${crest[2]} ${crest[3]}`, K, 15) + ln(`M${crest[0]} C${crest[1]} ${crest[2]} ${crest[3]}`, W, 7) + ln(range(9, i => { const q = cubic(crest, .06 + i * .11); return `M${off(q, -5, -12)} L${off(q, 3, 0)} L${off(q, -5, 12)} `; }), R, 5.5)
        // the name
        + nm(K, 28) + nm(R, 12, 6) + nm(K, 10) + nm(Y, 0) + clip('ve88n', 'M-30,350 H530 V412 H-30 Z', nm(Yl, 0)); } };
  return out;
};
