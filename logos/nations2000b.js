// Four national crests for the 2000 World Baseball Classic (CLASSIC.md, data/classic-crests.json): the Czech Republic, Panama,
// Puerto Rico and the United Arab Emirates, each the crest of a baseball team built on its country's own emblem.
// `data-edge` marks the outline the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const ln = (d, c, w) => p(d, 'none', w, c);
  const fade = (o, g) => `<g opacity="${o}">${g}</g>`;
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const at = (x, y, g, r = 0, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${g}</g>`;
  const flip = g => `<g transform="scale(-1 1)">${g}</g>`;
  const mir = g => `<g transform="translate(500 0) scale(-1 1)">${g}</g>`;
  const cubic = ([a, b, c, d], t) => { const u = 1 - t, f = i => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i], g = i => 3 * u * u * (b[i] - a[i]) + 6 * u * t * (c[i] - b[i]) + 3 * t * t * (d[i] - c[i]), l = Math.hypot(g(0), g(1)) || 1; return [f(0), f(1), g(0) / l, g(1) / l]; };
  const off = ([x, y, tx, ty], a, c) => `${n1(x + tx * a - ty * c)},${n1(y + ty * a + tx * c)}`;
  // A band along a cubic whose half width at t is w(t); `a` and `b` pick a part of it (-1 to 1) for its light and dark sides.
  const band = (c, w, a = -1, b = 1, m = 40) => { const L = [], R = []; for (let i = 0; i <= m; i++) { const t = i / m, q = cubic(c, t); L.push(off(q, 0, w(t) * a)); R.push(off(q, 0, w(t) * b)); } return 'M' + L.join(' L') + ' L' + R.reverse().join(' L') + ' Z'; };
  // Baseball stitches along a cubic: n little v's, `a` long and `c` wide.
  const stitches = (c, n, a, w, col, sw, t0 = .05, t1 = .95) => ln(range(n, i => { const q = cubic(c, t0 + (t1 - t0) * i / (n - 1)); return `M${off(q, -a, -w)} L${off(q, a, 0)} L${off(q, -a, w)} `; }), col, sw);
  const sPt = (x, y, r, rot, i, k = .4) => { const a = (-90 + rot + i * 36) * Math.PI / 180, q = i % 2 ? r * k : r; return `${n1(x + q * Math.cos(a))},${n1(y + q * Math.sin(a))}`; };
  const starD = (x, y, r, rot = 0) => 'M' + Array.from({ length: 10 }, (_, i) => sPt(x, y, r, rot, i)).join(' L') + ' Z';
  // The five shaded facets of a star, one side of each arm.
  const facets = (x, y, r, rot, c) => p(range(5, i => `M${x},${y} L${sPt(x, y, r, rot, i * 2)} L${sPt(x, y, r, rot, i * 2 + 1)} Z `), c);
  // A feather from one point to another, half width h, round for the last part r.
  const feather = (x0, y0, x1, y1, h, r = .3) => { const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, P = (t, s) => `${n1(x0 + ux * L * t - uy * h * s)},${n1(y0 + uy * L * t + ux * h * s)}`; return { d: `M${P(0, -.6)} L${P(1 - r, -1)} Q${P(.98, -.9)} ${P(1, 0)} Q${P(.98, .9)} ${P(1 - r, 1)} L${P(0, .6)} Z`, side: `M${P(0, 0)} L${P(1, 0)} Q${P(.98, .9)} ${P(1 - r, 1)} L${P(0, .6)} Z`, rib: `M${P(.3, 0)} L${P(.9, 0)}` }; };

  // ---------- Czech Republic: the lion round the blue wedge ----------
  out['wbc_cze_1993.png'] = { colors: ['#D7141A', '#FFFFFF', '#11457E'],
    about: 'On January 1, 1993 Czechoslovakia became two countries. The Federal Assembly had agreed that neither would go on using the old state\'s symbols, but the Czechs kept the flag all the same, white and red with a blue wedge at the staff. The wedge has come off it here as a pennant, the thing ballclubs play for, and the lion of the arms has all four paws round it. He is the old lion of Bohemia, silver on red, with a golden crown and two tails. The new arms were designed by the herald Jiří Louda. The name is Česko, one word for the Czech Republic. It was made the official short form in 1993, though it was rarely used at first, and plenty of people disliked it, President Václav Havel among them.',
    svg: () => { const K = '#0A1A36', W = '#FFFFFF', S = '#C3CEE0', Sd = '#93A3BF', R = '#D7141A', Rl = '#F0474A', Rd = '#9A0B14', B = '#11457E', Bl = '#2F74BC', Bd = '#0A2E5A', Y = '#F6B920', Yl = '#FFE07A', Yd = '#B97A08';
      const X0 = 118, TIP = 668, CY = 262, HH = 262, h = x => HH * (TIP - x) / (TIP - X0);
      const WEDGE = `M${X0},${CY - HH / 2} L${TIP},${CY} L${X0},${CY + HH / 2} Z`;
      // The name, drawn on a unit square and squeezed into the wedge.
      const GL = {
        C: [[[1, .3], [1, .14], [.86, 0], [.14, 0], [0, .14], [0, .86], [.14, 1], [.86, 1], [1, .86], [1, .7], [.66, .7], [.66, .78], [.36, .78], [.36, .22], [.66, .22], [.66, .3]]],
        v: [[[.12, -.33], [.36, -.33], [.5, -.21], [.64, -.33], [.88, -.33], [.62, -.07], [.38, -.07]]],
        E: [[[0, 0], [1, 0], [1, .23], [.4, .23], [.4, .385], [.86, .385], [.86, .605], [.4, .605], [.4, .77], [1, .77], [1, 1], [0, 1]]],
        S: [[[.14, 0], [.86, 0], [1, .13], [1, .32], [.64, .32], [.64, .22], [.36, .22], [.36, .37], [.86, .37], [1, .5], [1, .87], [.86, 1], [.14, 1], [0, .87], [0, .68], [.36, .68], [.36, .78], [.64, .78], [.64, .6], [.14, .6], [0, .47], [0, .13]]],
        K: [[[0, 0], [.38, 0], [.38, .36], [.62, 0], [1.03, 0], [.69, .47], [1.06, 1], [.64, 1], [.38, .6], [.38, 1], [0, 1]]],
        O: [[[.14, 0], [.86, 0], [1, .13], [1, .87], [.86, 1], [.14, 1], [0, .87], [0, .13]], [[.38, .22], [.38, .78], [.62, .78], [.62, .22]]] };
      const spots = [['C', 170, 256], ['v', 170, 256], ['E', 270, 340], ['S', 352, 420], ['K', 432, 495], ['O', 507, 560]];
      const pt = (x0, x1, u, v) => { const x = x0 + (x1 - x0) * u; return `${n1(x)},${n1(CY + h(x) * .035 + (v - .5) * h(x) * .56)}`; };
      const word = f => spots.map(([g, a, b], i) => f(GL[g].map(r => 'M' + r.map(([u, v]) => pt(a, b, u, v)).join(' L') + ' Z').join(' '), i)).join('');
      // The lion's body is a C, open to the right.
      const BODY = [[290, 52], [10, 40], [-10, 420], [190, 432]], bw = t => 56 - 22 * Math.sin(Math.PI * Math.min(1, t * 1.05)) + 6 * t;
      const body = band(BODY, bw);
      const T1 = [[120, 430], [150, 540], [290, 560], [372, 506]], T2 = [[120, 410], [220, 520], [350, 500], [436, 432]], tw = t => 11 + 3 * t;
      const TUFT = 'M-16,-12 C8,-34 34,-30 44,-50 C52,-28 78,-24 96,-34 C88,-14 96,2 84,16 C66,28 30,30 -16,12 Z';
      const tail = (c, r) => p(band(c, tw), W, 9, K) + p(band(c, tw, .1, .95), S) + at(c[3][0], c[3][1], p(TUFT, W, 9, K) + p('M-6,8 C24,22 60,20 80,10 C84,2 82,-8 84,-16 C62,2 30,8 -6,8 Z', S) + ln('M8,-4 C28,-8 40,-16 46,-26 M36,4 C54,2 66,-4 76,-12', K, 4), r, .8);
      const PAW = 'M-40,-24 C-10,-40 26,-38 42,-24 C56,-12 56,8 48,24 C44,32 34,32 30,24 L26,34 C20,42 8,40 6,30 L0,34 C-8,42 -20,38 -20,26 C-34,24 -44,16 -44,2 Z';
      const paw = (x, y, r, s = 1, m = W) => at(x, y, p('M42,16 L52,42 L28,28 Z M18,28 L22,52 L2,34 Z M-6,28 L-7,50 L-21,28 Z', Y, 7 / s, K) + p(PAW, m, 9 / s, K) + clip('cze93p' + x, PAW, p('M-50,8 C-20,18 20,14 60,0 V50 H-50 Z', m === W ? S : Sd)) + ln('M27,24 L23,8 M3,29 L1,12', K, 5), r, s);
      const ARM = [[110, 150], [170, 118], [240, 96], [316, 140]], ARM2 = [[230, 90], [290, 130], [340, 140], [420, 180]], LEG = [[184, 430], [262, 470], [276, 410], [318, 372]];
      const tuft = [.3, .43, .56, .69].map(t => `M${off(cubic(BODY, t - .06), 0, bw(t) - 8)} L${off(cubic(BODY, t + .05), 0, bw(t) + 26)} L${off(cubic(BODY, t + .045), 0, bw(t) - 8)} Z`).join(' ');
      // A leg and the round of its shoulder or haunch, in one outline.
      const limb = ([x, y, q], c, w) => dot(x, y, q, W, 9, K) + p(band(c, w), W, 9, K) + dot(x, y, q - 4, W) + p(band(c, w), W) + p(band(c, w, .35, 1), S) + p(`M${x - q + 6},${y + 6} A${q - 6},${q - 6} 0 0 0 ${x + q * .7},${y + q * .62} A${q * 1.2},${q * 1.2} 0 0 1 ${x - q + 6},${y + 6} Z`, S);
      const FACE = 'M-34,-44 C-10,-66 26,-64 48,-50 L88,-46 C112,-46 126,-30 124,-10 C124,6 112,16 98,15 C82,18 64,12 48,20 L58,48 L84,54 C96,60 94,78 80,84 L62,102 L54,86 C30,84 8,76 -8,58 C-34,36 -48,-14 -34,-44 Z';
      const lock = (a, L, w, r = 34) => { const t = a * Math.PI / 180, q = (d, s) => `${n1(d * Math.cos(t) - s * Math.sin(t))},${n1(d * Math.sin(t) + s * Math.cos(t))}`; return [`M${q(r, -w)} C${q(L * .6, -w * 1.3)} ${q(L * .85, -w * .3)} ${q(L, w * .9)} C${q(L * .7, w * 1.2)} ${q(L * .5, w)} ${q(r, w)} Z`, `M${q(r, w * .1)} C${q(L * .6, w * .1)} ${q(L * .85, w * .3)} ${q(L, w * .9)} C${q(L * .7, w * 1.2)} ${q(L * .5, w)} ${q(r, w)} Z`]; };
      const mane = [[84, 92, 16], [106, 100, 17], [128, 118, 19], [150, 158, 22], [172, 166, 22], [194, 152, 20], [216, 128, 18], [238, 112, 16]], mane2 = [[95, 74, 14], [120, 84, 15], [145, 98, 16], [170, 108, 16], [195, 102, 15], [220, 92, 14]];
      const CROWN = 'M-46,0 L-58,-56 L-30,-34 L-22,-74 L0,-40 L22,-74 L30,-34 L58,-56 L46,0 C20,8 -20,8 -46,0 Z';
      const HX = 330, HY = 26;
      const DISC = 'M250,24 A234,234 0 1 1 249.9,24 Z';
      const hair = (m, w) => m.map(v => { const q = lock(...v); return p(q[0], W, w, K) + p(q[1], S); }).join('');
      const head = () => hair(mane, 9) + hair(mane2, 7)
        + p(FACE, W, 9, K) + p('M46,16 C64,8 84,16 108,12 C108,30 100,48 90,56 L58,50 Z', Rd, 7, K)
        + p('M60,47 C62,32 78,28 92,34 C106,38 114,46 114,56 C104,50 98,50 88,54 Z', Rl, 5, K)
        + p('M84,14 L95,36 L104,12 Z M62,12 L68,25 L75,14 Z M66,51 L71,36 L79,53 Z', W, 4, K)
        + clip('cze93f', FACE, p('M-50,24 C-20,54 30,70 100,66 V110 H-50 Z M-50,-60 C-24,-30 -26,10 -4,44 L-50,50 Z', S))
        + p('M84,-48 C112,-50 130,-30 122,-12 C108,-8 92,-18 84,-48 Z', K) + ln('M100,-36 L110,-31', Sd, 5)
        + p('M28,-30 L66,-20 C58,-4 38,-6 28,-30 Z', Y, 5, K) + dot(51, -17, 5.5, K) + ln('M16,-42 L70,-26', K, 11) + ln('M108,-10 C104,-2 92,2 78,-4 M40,8 C34,16 32,26 36,36 M84,4 L85,4 M74,2 L75,2 M66,-6 L67,-6', K, 5)
        + p('M-24,-34 C-46,-58 -40,-80 -26,-84 C-6,-78 6,-62 4,-46 Z', W, 8, K) + p('M-20,-42 C-32,-56 -30,-68 -24,-72 C-12,-66 -6,-56 -6,-48 Z', R);
      const crown = () => p(CROWN, Y, 8, K) + clip('cze93c', CROWN, p('M10,-90 H70 V20 H10 Z', Yd) + p('M-60,-60 L-46,-54 L-34,10 H-60 Z M-24,-76 L-14,-60 L-20,0 H-28 Z', Yl)) + ln('M-46,-10 C-20,-3 20,-3 46,-10', K, 5) + p(CROWN, 'none', 8, K) + dot(-58, -58, 8, Yl, 5, K) + dot(-22, -78, 9, Yl, 5, K) + dot(22, -78, 9, Yl, 5, K) + dot(58, -58, 8, Yl, 5, K) + dot(0, -18, 7, R, 4, K);
      const sil = (c, w) => p(DISC, c, w, c) + p(WEDGE, c, w + 14, c) + p(body + tuft, c, w, c) + [T1, T2].map((q, i) => p(band(q, tw), c, w, c) + at(q[3][0], q[3][1], p(TUFT, c, w / .8, c), i ? -34 : -20, .8)).join('') + at(HX, HY, mane.map(v => p(lock(...v)[0], c, w, c)).join('') + p(FACE, c, w, c) + at(16, -62, p(CROWN, c, w, c), -6));
      return box(-38, -150, 762, 722) + sil(K, 46) + sil(W, 32) + sil(K, 16)
        + p(DISC, R) + clip('cze93d', DISC, p('M480,120 C480,330 380,470 200,500 H520 Z', Rd) + p('M250,40 C330,40 400,80 440,140 L452,128 C410,60 330,20 250,20 Z', Rl))
        + tail(T1, -20) + tail(T2, -34)
        + p(band(ARM2, t => 27 - 7 * t), S, 9, K)
        + p(tuft, W, 9, K) + p(body, W, 9, K) + p(tuft, W) + clip('cze93b', body, p(band(BODY, bw, -1, -.3), S) + ln([.38, .5, .62].map(t => `M${off(cubic(BODY, t - .03), 0, bw(t) * .55)} L${off(cubic(BODY, t + .02), 0, bw(t) * .72)} L${off(cubic(BODY, t + .02), 0, bw(t) * .4)}`).join(' '), Sd, 6))
        + p(WEDGE, W, 34, K) + p(WEDGE, W, 18, W) + p(WEDGE, B) + clip('cze93w', WEDGE, p(`M100,${CY + 6} L${TIP},${CY} V420 H100 Z`, Bd) + p(`M${X0},${CY - HH / 2} L${TIP},${CY} L${X0},${CY - HH / 2 + 24} Z`, Bl))
        + word(d => p(d, K, 13, K)) + word(d => `<path d="${d}" fill="${W}" fill-rule="evenodd"/>`) + word((d, i) => `<clipPath id="cze93t${i}"><path d="${d}" clip-rule="evenodd"/></clipPath><g clip-path="url(#cze93t${i})">${p(`M100,${CY + 16} L${TIP},${CY + 1} V420 H100 Z`, S)}</g>`)
        + paw(430, 182, 14, .74, S)
        + limb([112, 134, 44], ARM, t => 36 - 8 * t) + paw(322, 146, 12, .92)
        + limb([172, 420, 62], LEG, t => 46 - 20 * t) + paw(318, 366, -34, .92)
        + at(HX, HY, head() + at(16, -62, crown(), -6)); } };

  // ---------- Panama: the harpy eagle shuts the gates ----------
  out['wbc_pan_2000.png'] = { colors: ['#DA121A', '#FFFFFF', '#072357'],
    about: 'At noon on December 31, 1999 the United States handed over the Panama Canal, which had opened in 1914. The gates of its locks come in pairs, two steel leaves that swing shut to make a V, and this harpy eagle has shut its wings the same way, with a baseball\'s stitches where the two halves meet. The wings are the flag: white with a blue star and red above, blue and white with a red star below. The name bends in the middle with them. The harpy was on the crest of 1948 too, and a law of April 10, 2002 made it the national bird.',
    svg: () => { const K = '#04122E', W = '#FFFFFF', S = '#CBD5E6', R = '#DA121A', Rl = '#F4504F', Rd = '#9B0A14', B = '#0F3A8C', Bl = '#3468C8', G = '#B9C2D0', Gl = '#E4E9F1', Gd = '#7C899E', D = '#39435A', Dl = '#66728C', Y = '#F7B322';
      // One wing, the left: its outer edge, its feathered foot and the seam where it meets the other.
      const WING = 'M250,214 C200,190 130,152 88,150 C48,152 28,190 28,236 C28,290 40,330 52,362 L78,352 L92,388 L118,372 L134,408 L160,390 L176,426 L202,408 L222,444 L250,430 Z';
      const scal = (col, edge, dark) => range(9, q => { const r = 8 - q; return range(8, i => { const x = 274 - i * 38 - (r % 2 ? 19 : 0), y = 172 + r * 34 - (250 - x) * .26; const d = `M${n1(x)},${n1(y - 14)} L${n1(x)},${n1(y + 14)} C${n1(x - 2)},${n1(y + 36)} ${n1(x - 14)},${n1(y + 38)} ${n1(x - 22)},${n1(y + 40)} C${n1(x - 32)},${n1(y + 28)} ${n1(x - 38)},${n1(y + 16)} ${n1(x - 38)},${n1(y + 4)} L${n1(x - 38)},${n1(y - 24)} Z`; return p(d, col, 5, edge) + ln(`M${n1(x - 20)},${n1(y - 2)} L${n1(x - 21)},${n1(y + 24)}`, dark, 5); }); });
      const wing = (id, top, topE, topD, bot, botE, botD) => p(WING, top, 9, K) + clip(id, WING, scal(top, topE, topD) + `<g>${clip(id + 'b', 'M20,262 L250,322 V460 H0 V262 Z', p('M0,200 H250 V460 H0 Z', bot) + scal(bot, botE, botD))}</g>` + ln('M20,262 L250,322', K, 9)) + p(WING, 'none', 9, K);
      const seam = [[250, 224], [250, 290], [250, 360], [250, 424]];
      const CR = [[-168, 120, 15], [-12, 120, 15], [-152, 142, 17], [-28, 142, 17], [-108, 112, 15], [-72, 112, 15], [-90, 104, 14], [-134, 156, 19], [-46, 156, 19]];
      const crest = ([a, L, w]) => { const t = a * Math.PI / 180; return feather(250 + 30 * Math.cos(t), 92 + 30 * Math.sin(t), 250 + L * Math.cos(t), 92 + L * Math.sin(t), w, .45); };
      const HEAD = 'M250,36 C304,34 338,66 340,112 C342,148 330,176 306,196 L282,192 L266,210 L250,198 L234,210 L218,192 L194,196 C170,176 158,148 160,112 C162,66 196,34 250,36 Z';
      const RUFF = 'M170,150 C150,176 146,196 150,214 L176,206 L186,232 L212,220 L226,248 L250,232 L274,248 L288,220 L314,232 L324,206 L350,214 C354,196 350,176 330,150 Z';
      const BK = 'M250,104 C268,104 282,114 282,130 C282,146 272,152 266,166 C262,178 256,188 250,196 C244,188 238,178 234,166 C228,152 218,146 218,130 C218,114 232,104 250,104 Z';
      const half = (t, a, x) => `<text x="${x}" y="0" font-family="Rockwell, 'DejaVu Serif', serif" font-weight="900" font-size="104" text-anchor="middle" textLength="${a}" lengthAdjust="spacingAndGlyphs">${t}</text>`;
      // The name bends at the seam, as the gates do.
      const name = (c, w) => `<g fill="${c}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"><g transform="translate(250 534) skewY(15)">${half('PAN', 212, -112)}</g><g transform="translate(250 534) skewY(-15)">${half('AMÁ', 212, 112)}</g></g>`;
      const sil = (c, w) => p(WING, c, w, c) + mir(p(WING, c, w, c)) + p(HEAD, c, w, c) + CR.map(q => p(crest(q).d, c, w, c)).join('') + name(c, w + 8);
      return box(-8, -88, 516, 650) + sil(K, 42) + sil(W, 28) + sil(K, 14) + p('M40,380 L250,440 L460,380 L474,470 L250,536 L26,470 Z', K)
        + wing('pan00l', W, '#9FB0CC', S, B, '#06205A', Bl) + mir(wing('pan00r', R, '#8A0711', Rl, W, '#9FB0CC', S))
        + p('M48,190 C58,172 74,164 92,164 C140,172 190,196 236,216 L240,226 C190,208 140,186 96,178 C78,178 62,184 48,190 Z', S) + mir(p('M48,190 C58,172 74,164 92,164 C140,172 190,196 236,216 L240,226 C190,208 140,186 96,178 C78,178 62,184 48,190 Z', Rl))
        + p(starD(122, 230, 44, 14), B, 8, K) + facets(122, 230, 44, 14, Bl) + p(starD(376, 334, 44, -14), R, 8, K) + facets(376, 334, 44, -14, Rl)
        + ln('M250,214 V430', K, 26) + ln('M250,214 V430', W, 12) + stitches(seam, 8, 6, 15, K, 11, .1, .97) + stitches(seam, 8, 6, 15, R, 6, .1, .97)
        + CR.map(q => { const f = crest(q); return p(f.d, D, 8, K) + p(f.side, Dl) + ln(f.rib, K, 3.5); }).join('')
        + p(RUFF, D, 9, K) + ln('M182,190 L192,212 M212,200 L222,226 M318,190 L308,212 M288,200 L278,226', Dl, 6)
        + p(HEAD, G, 9, K) + clip('pan00h', HEAD, p('M150,30 H350 V74 C310,54 190,54 150,74 Z', Gl) + p('M330,60 C322,110 318,150 276,214 H360 V60 Z M170,60 C178,110 182,150 224,214 H140 V60 Z', Gd) + ln('M206,60 L212,80 M232,50 L235,72 M268,50 L265,72 M294,60 L288,80', Gd, 6))
        + dot(206, 116, 21, Y, 7, K) + dot(294, 116, 21, Y, 7, K) + dot(209, 117, 9, K) + dot(291, 117, 9, K) + dot(204, 111, 4, W) + dot(286, 111, 4, W)
        + p('M172,84 L238,110 L234,124 L176,102 Z M328,84 L262,110 L266,124 L324,102 Z', K, 5, K)
        + p(BK, D, 8, K) + p('M250,108 C238,108 226,116 226,130 C226,142 236,150 240,162 C238,140 240,122 250,108 Z', Dl) + ln('M222,146 C236,140 240,146 250,146 C260,146 264,140 278,146 M237,126 L240,130 M263,126 L260,130', K, 5)
        + name(K, 16) + name(W, 1) + clip('pan00n', 'M0,438 L250,505 L500,438 V580 H0 Z', name(S, 1)); } };

  // ---------- Puerto Rico: the lamb of the arms with the flag on a bat ----------
  out['wbc_pur_2000.png'] = { colors: ['#1450B4', '#FFFFFF', '#E0142C'],
    about: 'Spain gave the island its arms on November 8, 1511, and Puerto Rico readopted them by law on June 3, 1976. In the middle of them a white lamb with a banner lies on a red book. The lamb and the banner stand for Saint John the Baptist, for whom the island was first named San Juan, and the book, from the Revelation of Saint John, has seven seals. The ballclub\'s lamb has kept the book, bound with a baseball\'s stitches, but the banner has become the island\'s own flag, with its one white star and five stripes, and it flies from a bat. The seals are left off.',
    svg: () => { const K = '#081B42', W = '#FFFFFF', S = '#CFD9EA', R = '#E0142C', Rl = '#F6555F', Rd = '#9E0A1E', B = '#1450B4', Bl = '#3E80E6', Bd = '#0C3580', Y = '#F2B53A', T = '#D9964A', Tl = '#F2C382', Td = '#9C5F25', F = '#3A3F55';
      // The flag's top edge; every stripe is the same curve lower down.
      const wv = y => `C190,${y - 54} 250,${y - 22} 320,${y + 6} C380,${y + 30} 430,${y + 4} 482,${y - 30}`;
      const wb = y => `C430,${y + 4} 380,${y + 30} 320,${y + 6} C250,${y - 22} 190,${y - 54} 96,${y}`;
      const strip = (y, hh) => `M96,${y} ${wv(y)} L482,${y + hh - 30} ${wb(y + hh)} Z`;
      const T0 = 52, SH = 44, FLAG = strip(T0, SH * 5);
      const TRI = `M96,${T0} L296,${T0 + SH * 2.5 - 4} L96,${T0 + SH * 5} Z`;
      const BAT = 'M54,8 C54,-14 100,-14 100,8 C100,90 90,170 87,250 L87,400 H67 L67,250 C64,170 54,90 54,8 Z';
      // The fleece: curls round the edge of the body, and more inside it.
      const cl = [[118, 330, 34], [112, 290, 34], [132, 254, 34], [170, 236, 35], [212, 232, 35], [252, 236, 35], [292, 250, 36], [318, 284, 38], [336, 322, 36], [326, 356, 32], [280, 364, 34], [232, 366, 34], [184, 366, 34], [140, 360, 32]];
      const inner = [[160, 288, 27], [206, 280, 27], [252, 284, 27], [178, 326, 27], [226, 326, 27], [274, 322, 27]];
      const curl = (x, y, r, a) => { const q = (d, k) => { const t = (a + d) * Math.PI / 180; return `${n1(x + r * k * Math.cos(t))},${n1(y + r * k * Math.sin(t))}`; }; return ln(`M${q(-120, .78)} A${n1(r * .78)},${n1(r * .78)} 0 1 1 ${q(120, .78)} A${n1(r * .42)},${n1(r * .42)} 0 0 1 ${q(-30, .2)}`, K, 5); };
      const BODY = c => w => cl.map(([x, y, r]) => dot(x, y, r, c, w, c)).join('') + p('M118,290 L212,240 L300,260 L330,330 L280,370 H140 Z', c, w, c);
      const HX = 352, HY = 196;
      const FACE = 'M-44,-34 C-30,-52 30,-52 44,-34 C50,-4 40,30 30,52 C22,72 -22,72 -30,52 C-40,30 -50,-4 -44,-34 Z';
      const EAR = 'M-40,-24 C-70,-44 -104,-34 -116,-8 C-96,14 -62,12 -38,-2 Z';
      const top = [[-46, -38, 23], [-26, -62, 24], [4, -72, 25], [32, -60, 24], [48, -36, 22]], topS = c => w => top.map(([x, y, r]) => dot(x, y, r, c, w, c)).join('') + p('M-46,-38 L4,-72 L48,-36 L0,-20 Z', c, w, c);
      const ear = p(EAR, W, 8, K) + p('M-48,-16 C-70,-28 -92,-22 -102,-8 C-86,4 -66,4 -48,-6 Z', '#F2A7AE');
      const LEG = 'M286,352 C316,340 372,342 398,356 C414,366 414,392 398,396 H286 C268,388 268,362 286,352 Z';
      const BOOK = 'M44,390 H456 C470,390 476,398 472,408 C462,436 462,462 472,490 C476,500 470,508 456,508 H44 C18,500 10,474 10,449 C10,424 18,398 44,390 Z';
      const nm = (c, w) => `<text x="234" y="472" font-family="Georgia, 'DejaVu Serif', serif" font-weight="bold" font-size="62" text-anchor="middle" textLength="384" lengthAdjust="spacingAndGlyphs" fill="${c}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round">PUERTO RICO</text>`;
      const sil = (c, w) => p(FLAG, c, w, c) + p(BAT, c, w, c) + BODY(c)(w) + p(BOOK, c, w, c) + at(HX, HY, p(FACE, c, w, c) + topS(c)(w) + p(EAR, c, w, c) + flip(p(EAR, c, w, c)), 4) + p(LEG, c, w, c);
      return box(-16, -36, 526, 570) + sil(K, 44) + sil(W, 30) + sil(K, 15)
        + range(5, i => p(strip(T0 + i * SH, SH), i % 2 ? W : R)) + clip('pur00f', FLAG, fade(.16, p('M250,0 C284,90 270,200 250,330 H330 C340,200 340,100 320,0 Z', K)) + fade(.22, p('M396,0 V330 H436 V0 Z', W)) + range(4, i => ln(`M96,${T0 + (i + 1) * SH} ${wv(T0 + (i + 1) * SH)}`, K, 5))
          + p(TRI, B, 10, K) + clip('pur00t', TRI, p(`M96,${T0 + 118} L300,${T0 + 106} V300 H96 Z`, Bd) + p(`M96,${T0} L296,${T0 + 106} L270,${T0 + 106} L96,${T0 + 16} Z`, Bl)))
        + p(FLAG, 'none', 9, K) + p(starD(162, 156, 50), W, 8, K) + facets(162, 156, 50, 0, S)
        + p(BAT, T, 9, K) + clip('pur00b', BAT, p('M54,-20 H70 C70,90 74,170 74,400 H54 Z', Tl) + p('M92,-20 H104 V400 H82 C84,250 92,120 92,-20 Z', Td) + ln('M80,30 C78,60 82,84 80,110', Td, 4))
        + BODY(K)(9) + BODY(W)(0) + clip('pur00w', 'M60,300 C140,372 260,380 390,300 V420 H60 Z', BODY(S)(0)) + cl.map(([x, y, r]) => curl(x, y, r * .8, Math.atan2(y - 300, x - 226) * 180 / Math.PI)).join('') + inner.map(([x, y, r], i) => curl(x, y, r * .8, -100 + i * 23)).join('')
        + p(LEG, W, 9, K) + clip('pur00l', LEG, p('M270,376 C310,366 350,372 420,380 V400 H270 Z', S) + p('M362,336 C356,356 358,380 366,400 H420 V336 Z', F) + p('M366,346 C380,346 394,352 404,362 L400,368 C388,360 376,358 364,358 Z', '#6B7391')) + p(LEG, 'none', 9, K) + ln('M362,346 C357,362 358,380 364,394 M392,394 C386,386 384,380 386,374', K, 5)
        + p(BOOK, R, 9, K) + clip('pur00k', BOOK, p('M0,380 H500 V404 H30 Z', Rl) + p('M0,494 H500 V520 H0 Z', Rd) + p('M438,384 H490 V514 H438 Z', '#FFF4DC') + range(4, i => ln(`M440,${410 + i * 26} H480`, '#C9A66A', 5)) + p('M436,380 H490 V400 H436 Z M436,497 H490 V520 H436 Z', R) + ln('M438,400 V497 M438,400 H480 M438,497 H480', K, 6)) + p(BOOK, 'none', 9, K)
        + range(17, i => ln(`M${42 + i * 23},412 l8,-7 l8,7 M${42 + i * 23},487 l8,7 l8,-7`, W, 4))
        + nm(K, 11) + nm(W, 0)
        + at(HX, HY, topS(K)(14) + ear + flip(ear) + p(FACE, W, 9, K) + clip('pur00h', FACE, p('M20,-50 C30,0 22,50 -10,80 H60 V-50 Z', S))
          + topS(K)(9) + topS(W)(0) + top.map(([x, y, r], i) => curl(x, y, r * .82, -150 + i * 30)).join('')
          + p('M-36,-6 L-10,4 C-12,16 -30,16 -36,-6 Z M36,-6 L10,4 C12,16 30,16 36,-6 Z', Y, 5, K) + dot(-20, 6, 4.5, K) + dot(20, 6, 4.5, K) + ln('M-40,-14 L-8,0 M40,-14 L8,0', K, 8)
          + p('M-16,34 C-8,28 8,28 16,34 C14,46 6,50 0,50 C-6,50 -14,46 -16,34 Z', F, 5, K) + ln('M0,50 V56 M-14,62 C-6,54 6,54 14,62', K, 5), 4); } };

  // ---------- United Arab Emirates: the falcon of the state emblem, in the rows of the flag ----------
  out['wbc_uae_2000.png'] = { colors: ['#00732F', '#FFFFFF', '#000000', '#CE1126'],
    about: 'The country\'s emblem is a falcon with a round shield on its breast. In 2000 that shield was a red disc with a dhow inside a chain; the flag and seven stars took its place in 2008. Here the disc is ringed with a baseball\'s stitches and holds the name, Al-Imarat, the Emirates, in Arabic over the English. The wings are in the flag\'s colors, rows of green, white and black with the red between them. The tail has seven feathers, as on the emblem, one for each emirate. Hunting with falcons is an old Gulf tradition, and since 1995 a program begun by Sheikh Zayed, the country\'s first president, has returned falcons to the wild.',
    svg: () => { const K = '#0C0F12', W = '#FFFFFF', S = '#D3D9DE', G = '#00732F', Gl = '#2BA65A', Gd = '#004D20', D = '#2A3036', Dl = '#59626B', R = '#CE1126', Rl = '#EE4656', Rd = '#8E0819', N = '#6E5237', Nd = '#443020', Nl = '#A98459', C = '#F6EBD6', Y = '#F6B72C';
      // The feathers of a wing run from the arm to the trailing edge, in three rows.
      const Bc = [[278, 196], [300, 130], [360, 92], [424, 108]], Ec = [[318, 372], [390, 420], [470, 440], [520, 372]];
      const ft = (n, f, wd) => Array.from({ length: n }, (_, i) => { const t = i / (n - 1), a = cubic(Bc, t), b = cubic(Ec, t); return feather(a[0], a[1], a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, wd, .22); });
      const r1 = ft(9, 1, 16), r2 = ft(8, .66, 17), r3 = ft(7, .38, 18);
      const row = (r, c, s, rb) => r.map(q => p(q.d, c, 7, K) + p(q.side, s) + ln(q.rib, rb, 3.5)).join('');
      const LEAD = 'M262,206 C276,120 344,64 424,76 C452,84 470,110 484,150 C462,128 440,118 414,120 C360,116 318,140 296,214 Z';
      const wing = row(r1, D, K, Dl) + row(r2, W, S, '#9AA4AD') + row(r3, G, Gd, Gl) + p(LEAD, N, 8, K) + p('M284,186 C300,124 356,86 420,92 C440,98 452,108 462,120 C440,104 420,104 404,104 C350,102 308,130 292,190 Z', Nl) + ln('M320,122 L334,134 M352,102 L362,116 M388,92 L394,108', Nd, 5);
      const tail = [-3, 3, -2, 2, -1, 1, 0].map(i => { const t = (90 - i * 15) * Math.PI / 180, L = 214 - Math.abs(i) * 9; return [i, feather(250 + 40 * Math.cos(t), 290 + 40 * Math.sin(t), 250 + L * Math.cos(t), 290 + L * Math.sin(t), 22, .2)]; });
      const CX = 250, CY = 268, RR = 104;
      const HEAD = 'M202,170 C186,110 196,52 246,36 C290,26 322,46 330,74 C334,90 330,102 322,108 C306,112 300,124 304,140 L312,176 Z';
      const BEAK = 'M308,62 C336,54 362,68 364,94 C366,106 360,116 354,122 C350,106 338,102 316,104 C306,92 304,76 308,62 Z';
      const ar = (c, w) => `<text x="${CX}" y="${CY + 18}" direction="rtl" font-family="Dubai, 'DejaVu Sans'" font-weight="bold" font-size="58" text-anchor="middle" fill="${c}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round">الإمارات</text>`;
      const en = c => `<text x="${CX}" y="${CY + 56}" font-family="'DejaVu Sans', Arial" font-weight="bold" font-size="20" text-anchor="middle" textLength="112" lengthAdjust="spacingAndGlyphs" fill="${c}">EMIRATES</text>`;
      const sil = (c, w) => { const g = r1.map(q => p(q.d, c, w, c)).join('') + p(LEAD, c, w, c); return g + mir(g) + tail.map(q => p(q[1].d, c, w, c)).join('') + dot(CX, CY, RR + 6, c, w, c) + p(HEAD, c, w, c) + p(BEAK, c, w, c); };
      return box(-40, 6, 580, 520) + sil(K, 42) + sil(W, 28) + sil(K, 14)
        + p('M200,180 H300 V380 H200 Z', K) + wing + mir(wing)
        + tail.map(([i, f]) => p(f.d, C, 8, K) + p(f.side, '#DCC9A6') + clip('uae00t' + (i + 3), f.d, range(3, j => `<circle cx="250" cy="290" r="${206 - j * 34 - Math.abs(i) * 7}" fill="none" stroke="${Nd}" stroke-width="13"/>`)) + p(f.d, 'none', 8, K)).join('')
        + p(HEAD, C, 9, K) + clip('uae00h', HEAD, p('M180,20 H340 V66 C316,62 296,66 282,82 C262,92 250,110 246,190 H180 Z', N) + p('M180,20 H232 C206,60 204,120 216,190 H180 Z', Nd) + p('M282,86 C296,96 300,120 292,146 C282,136 272,112 274,90 Z', Nd) + ln('M240,52 C262,44 286,46 302,54', Nl, 7) + ln('M256,150 l6,10 M276,158 l6,10', N, 5)) + p(HEAD, 'none', 9, K)
        + p(BEAK, '#5E6B78', 8, K) + p('M308,62 C322,58 334,60 342,66 C332,74 328,88 330,103 L316,104 C306,92 304,76 308,62 Z', Y, 6, K) + ln('M344,72 C352,80 354,90 354,98', '#B7C2CC', 5)
        + dot(286, 76, 14, Y, 5, K) + dot(288, 77, 8, K) + dot(285, 73, 3, W) + ln('M266,64 L304,64', K, 7)
        + dot(CX, CY, RR + 4, W, 9, K) + dot(CX, CY, RR - 14, R, 6, K) + clip('uae00d', `M${CX - 87},${CY} a87,87 0 1 1 174,0 a87,87 0 1 1 -174,0 Z`, fade(.55, p(`M${CX - 90},${CY + 6} H${CX + 90} V${CY + 100} H${CX - 90} Z`, Rd)) + fade(.6, `<ellipse cx="${CX}" cy="${CY - 84}" rx="76" ry="30" fill="${Rl}"/>`))
        + ln(range(28, i => { const a = i * 360 / 28 * Math.PI / 180, q = (r, d) => `${n1(CX + r * Math.cos(a + d))},${n1(CY + r * Math.sin(a + d))}`; return `M${q(RR - 6, -.045)} L${q(RR - 1, .035)} L${q(RR + 5, -.045)} `; }), R, 4)
        + ar(K, 9) + ar(W, 0) + en(W); } };
  return out;
};
