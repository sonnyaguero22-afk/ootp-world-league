// Greece's crest for the 1996 World Baseball Classic (CLASSIC.md, data/classic-crests.json: worn from 1978), the crest of a baseball
// team built on the country's own emblem. `data-edge` marks the outline the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const ln = (d, c, w) => p(d, 'none', w, c);
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const both = g => `${g}<g transform="translate(500 0) scale(-1 1)">${g}</g>`;

  // ---------- Greece: the helmet that wears the flag ----------
  out['wbc_gre_1978.png'] = { colors: ['#0D5EAF', '#FFFFFF'],
    about: 'An ancient helmet that wears the flag. The nosepiece and brow are its white cross on blue, and the crest has its nine stripes, five blue and four white. Greece voted out its king in December 1974, so there is no crown, and a law of December 22, 1978 made this the national flag, on land and at sea. The branches are laurel, as on the state emblem of June 1975, where two of them go round a blue shield with the white cross. The helmet is the Corinthian kind, which left little open but the eyes and a slit down the face. Many that survive have small holes along the edges where a lining was sewn in, so the stitches of a baseball run across the brow. The name is Ellas, Greece in Greek, with letters cut wider at their ends, as on old marble.',
    svg: () => {
      const K = '#071F45', B = '#0D5EAF', Bd = '#094485', Bl = '#3F8FDC', W = '#FFFFFF', S = '#C9DCF0', G = '#3E8E41', Gd = '#256B33', Gl = '#7DBB5B', R = '#D22630';
      // The crest of nine stripes, a fan of horsehair round the crown.
      const cx = 250, cy = 214, A0 = -194, SPAN = 208, step = SPAN / 9;
      const pt = (r, deg) => `${n1(cx + r * Math.cos(deg * Math.PI / 180))},${n1(cy + r * 1.02 * Math.sin(deg * Math.PI / 180))}`;
      const sector = (a, b, r0, r1) => `M${pt(r0, a)} L${pt(r1, a)} A${r1},${n1(r1 * 1.02)} 0 ${b - a > 180 ? 1 : 0} 1 ${pt(r1, b)} L${pt(r0, b)} A${r0},${n1(r0 * 1.02)} 0 ${b - a > 180 ? 1 : 0} 0 ${pt(r0, a)} Z`;
      // Each stripe is a lock of hair: its tip is cut in three.
      const lock = i => { const a = A0 + i * step, t = f => a + step * f; return `M${pt(100, a)} L${pt(196, a)} L${pt(206, t(.17))} L${pt(200, t(.34))} L${pt(209, t(.5))} L${pt(200, t(.66))} L${pt(206, t(.83))} L${pt(196, t(1))} L${pt(100, t(1))} Z`; };
           const hair = i => { const a = A0 + i * step, blue = i % 2 === 0; return p(lock(i), blue ? B : W, 6, K) + clip('gre78l' + i, lock(i), p(sector(a + step * .62, a + step, 90, 220), blue ? Bd : S) + (blue ? p(sector(a + step * .1, a + step * .26, 150, 199), Bl) : '')) + ln(`M${pt(152, a + step * .36)} L${pt(190, a + step * .36)} M${pt(144, a + step * .64)} L${pt(182, a + step * .64)}`, blue ? K : '#8FB2D6', 3.5) + p(lock(i), 'none', 6, K); };
      // Half of the helmet, with the eye cut out; the other half is its mirror.
      const HALF = 'M250,96 C322,96 362,150 362,218 C362,258 348,284 354,316 C354,350 324,384 282,404 C272,372 270,330 278,284 C304,292 334,280 344,254 C324,234 294,236 270,256 L250,256 Z';
      const DOME = 'M250,96 C322,96 362,150 362,218 C362,258 348,284 354,316 C354,350 324,384 282,404 L250,372 L218,404 C176,384 146,350 146,316 C152,284 138,258 138,218 C138,150 178,96 250,96 Z';
      const CROSS = 'M226,80 H274 L273,190 C306,186 340,196 372,220 V262 C342,234 306,226 271,234 C268,262 272,290 270,318 L250,342 L230,318 C228,290 232,262 229,234 C194,226 158,234 128,262 V220 C160,196 194,186 227,190 Z';
      // Laurel, as round the state's arms.
      const leaf = (x, y, deg, L) => `<g transform="translate(${x} ${y}) rotate(${deg})">${p(`M0,0 C${L * .2},${-L * .34} ${L * .66},${-L * .32} ${L},0 C${L * .66},${L * .32} ${L * .2},${L * .34} 0,0 Z`, G, 6, K)}${p(`M3,0 C${L * .24},${L * .25} ${L * .64},${L * .24} ${L - 5},1 Z`, Gd)}${ln(`M8,-4 Q${L * .4},${-L * .19} ${L * .72},${-L * .1}`, Gl, 4)}${ln(`M4,0 H${n1(L * .8)}`, K, 2.5)}</g>`;
      const STEM = 'M262,416 C330,410 392,366 408,272';
      const LV = [[300, 408, 25, 50], [304, 404, -50, 48], [340, 388, 10, 54], [338, 388, -78, 46], [372, 358, -12, 54], [368, 358, -104, 46], [394, 322, -32, 52], [390, 322, -124, 44], [406, 282, -76, 54]];
      const LSIL = c => LV.map(([x, y, a, L]) => `<g transform="translate(${x} ${y}) rotate(${a})">${p(`M0,0 C${L * .2},${-L * .34} ${L * .66},${-L * .32} ${L},0 C${L * .66},${L * .32} ${L * .2},${L * .34} 0,0 Z`, c, 1)}</g>`).join('');
      // ΕΛΛΑΣ, cut like letters in marble: strokes that widen to their ends. Drawn on a 0 to 100 height.
      const EP = 'M4,0 H66 L62,27 L56,21 H32 V39 H50 L54,34 V64 L50,59 H32 V79 H58 L65,72 L69,100 H4 L9,88 V12 Z';
      const LA = 'M30,0 H56 L84,88 L92,100 H54 L59,88 L42,32 L26,88 L31,100 H-6 L2,88 Z';
      const AL = 'M30,0 H56 L84,88 L92,100 H54 L59,88 L56,78 H30 L26,88 L31,100 H-6 L2,88 Z M43,36 L36,59 H50 Z';
      const SI = 'M4,0 H68 L65,28 L58,21 H37 L54,49 L35,79 H60 L68,71 L72,100 H2 V86 L25,50 L4,15 Z';
      const X = [[EP, 0], [LA, 78], [LA, 172], [AL, 266], [SI, 362]], sx = 1.0, x0 = 250 - 434 * sx / 2;
      const word = f => `<g transform="translate(${n1(x0)} 420) scale(${sx} .92)">${X.map(([d, x], i) => `<g transform="translate(${x} 0)">${f(d, i)}</g>`).join('')}</g>`;
      const sil = (c, w) => p(sector(A0, A0 + SPAN, 100, 203), c, w, c) + p(DOME, c, w, c) + both(`<g stroke="${c}" stroke-width="${w}" stroke-linejoin="round">${LV.map(([x, y, a, L]) => `<path transform="translate(${x} ${y}) rotate(${a})" d="M0,0 C${L * .2},${-L * .34} ${L * .66},${-L * .32} ${L},0 C${L * .66},${L * .32} ${L * .2},${L * .34} 0,0 Z" fill="${c}"/>`).join('')}</g>`) + word(d => p(d, c, w + 8, c)) + p('M40,426 H460 V511 H40 Z', c, w - 8, c) + p('M84,240 H416 L398,340 L384,436 H116 L102,340 Z', c);
      const seam = (t, s) => { const x = 250 + s * (40 + t * 57), y = 211 + t * t * 18, sl = s * t * 36 / 72; const a = Math.atan2(sl * s * s, 1), c = Math.cos(a), q = Math.sin(a), r = (dx, dy) => `${n1(x + dx * c - dy * q)},${n1(y + dx * q + dy * c)}`; return `M${r(-s * 5, -11)} L${r(s * 4, 0)} L${r(-s * 5, 11)} `; };
      return `<rect data-edge="" x="14" y="-18" width="472" height="552" fill="none"/>`
        + sil(K, 40) + sil(W, 26) + sil(K, 12)
        + range(9, hair) + ln(`M${pt(138, A0)} A138,140.8 0 1 1 ${pt(138, A0 + SPAN)}`, K, 8)
        + both(ln(STEM, K, 12) + ln(STEM, Gd, 5)) + both(LV.map(v => leaf(...v)).join(''))
        + p(DOME, K, 14, K)
        + both(p(HALF, B))
        + clip('gre78h', HALF, p('M330,90 C346,150 336,196 330,240 C330,290 338,330 280,410 H380 V90 Z', Bd))
        + `<g transform="translate(500 0) scale(-1 1)">${clip('gre78i', HALF, p('M300,90 C340,120 352,170 352,214 L340,206 C336,160 320,128 288,112 Z M346,300 C344,340 322,366 288,384 L286,372 C316,356 334,332 336,300 Z', Bl))}</g>`
        + clip('gre78d', 'M250,96 C322,96 362,150 362,218 C362,258 362,264 354,290 L270,345 H230 L146,290 C138,264 138,258 138,218 C138,150 178,96 250,96 Z', p(CROSS, W, 8, K) + clip('gre78c', CROSS, p('M260,80 H290 V350 H250 V270 Q260,240 260,190 Z M262,224 C300,214 340,226 372,252 V270 H262 Z M238,224 C200,214 160,226 128,252 V270 H238 Z', S)) + p(CROSS, 'none', 8, K))
        + ln(range(4, i => seam(i / 3, 1)) + range(4, i => seam(i / 3, -1)), R, 6)
        + p('M230,318 L250,342 L270,318', 'none', 8, K)
        + both(p(HALF, 'none', 0)) + ln('M338,322 C334,346 314,366 292,378 M162,322 C166,346 186,366 208,378', K, 4)
        + word(d => p(d, K, 14, K)) + word(d => `<path d="${d}" fill="${W}" fill-rule="evenodd"/>`) + word((d, i) => clip('gre78t' + i, d, `<g>${p('M-10,56 H100 V104 H-10 Z', S)}</g>`)) + word(d => /Z M/.test(d) ? p(d.split('Z ')[1], K) : '');
    } };
  return out;
};
