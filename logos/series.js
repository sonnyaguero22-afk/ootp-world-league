// The World Series logos (CLAUDE.md, World Series logos). The first came in 1978, and a design is kept for years at a
// time: KEEP says through which season each one serves, so no file is needed for the years between. A logo that carries
// a year in its art gets no entry here and shows for its own season only.
//   1978-1984  the straw boater with the double-V W (below)
//   1985-1991  the hat seen from above, a ball for its crown (ws_1985.png)
//   1992-1997  one design with only the year changing, a file a season
//   1998, 1999 one design for the two, a championship ring with no year on it (ws_1998.png); from 2000 a new logo every year,
//   each with its year in the art and so no entry in KEEP: 2000 the year counter rolling over (ws_2000.png)
const KEEP = { 1978: 1984, 1985: 1991, 1998: 1999 };

// The logo file for a season's series, or '' if none is drawn: its own, or the design still in use from an earlier year.
// The page has the same rule in wsLogoFile (site/index.html), with KEEP as D.wsKeep.
const wsFile = (y, drawn) => { const from = drawn(`ws_${y}.png`) ? y : Object.keys(KEEP).find(k => k <= y && y <= KEEP[k]); return from && drawn(`ws_${from}.png`) ? `ws_${from}.png` : ''; };

module.exports = ({ SANS }) => {
  const N = '#14213D', R = '#C8102E', G = '#0E5A3C', S = '#F0D48A', SD = '#D9B45C', C = '#FFFDF6', out = {};
  const vee = (x, c) => { const d = `M${x - 72},104 L${x},214 L${x + 72},104`, l = (s, w) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linejoin="miter" stroke-miterlimit="6"/>`; return l(N, 45) + l(C, 35) + l(c, 27) + l(C, 11) + l(c, 5); };
  const crown = 'M56,312 L72,92 C73,72 84,62 104,62 H396 C416,62 427,72 428,92 L444,312 Z';
  out['ws_1978.png'] = { colors: [N, R, G, S],
    about: 'The league gave its World Series a logo of its own for the first time in 1978, and kept it plain: the straw boater the league is named for, seen from the side, in the flat color and parallel lines of the decade. The W on the crown is two V\'s crossing, red for the Americas and green for the World, because the series is where the two sub-leagues meet. It carries no year and no club, so the same mark could go on the programs, the bunting and the broadcast every autumn, whoever got there.',
    svg: () => `<rect data-edge="" x="14" y="56" width="472" height="352" fill="none"/><path d="${crown}" fill="${S}" stroke="${N}" stroke-width="12" stroke-linejoin="round"/>`
      + `<clipPath id="wsc"><path d="${crown}"/></clipPath><g clip-path="url(#wsc)"><path d="${Array.from({ length: 9 }, (_, i) => `M50,${80 + i * 19} H450`).join(' ')}" stroke="${SD}" stroke-width="3.5"/>`
      + `<path d="M40,238 H460 V310 H40 Z" fill="${N}"/><path d="M40,246 H460" stroke="${R}" stroke-width="8"/><path d="M40,284 H460" stroke="${G}" stroke-width="8"/></g><path d="${crown}" fill="none" stroke="${N}" stroke-width="12" stroke-linejoin="round"/>`
      + vee(198, R) + vee(302, G)
      + `<text x="250" y="273" ${SANS} font-size="23" fill="${C}" text-anchor="middle" textLength="344" lengthAdjust="spacingAndGlyphs">STRAWHAT BASEBALL LEAGUE</text>`
      + `<rect x="20" y="292" width="460" height="110" rx="30" fill="${N}" stroke="${N}" stroke-width="12"/><rect x="28" y="300" width="444" height="94" rx="23" fill="none" stroke="${S}" stroke-width="5"/>`
      + `<text x="250" y="368" ${SANS} font-size="57" fill="${C}" text-anchor="middle" textLength="398" lengthAdjust="spacingAndGlyphs">WORLD SERIES</text>` };

  // 1985: the straw hat from above, with a baseball for the crown
  out['ws_1985.png'] = { colors: [N, R, G, S],
    about: 'The second World Series logo, used from 1985 through 1991 with no year on it, so that it could stay the same every autumn. It is the league\'s straw hat again, this time seen from straight above, so the brim is a ring of braided straw and the crown is a baseball. One seam is red for the Americas and the other green for the World: two sides of one ball, which is what the series is. The name leans forward in the heavy italic lettering of the 1980s.',
    svg: () => { const cx = 250, cy = 190, n = v => v.toFixed(1), SL = '#FFEDBE', SS = '#B98C38', SX = '#7E5A1C', K = '#0A1226', RD = '#8A0A1E', GD = '#07382A', FN = 'Franklin Gothic Heavy, Arial Black, DejaVu Sans, sans-serif';
      const ci = (r, f, w = 0, s = 'none') => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`, pt = (r, a) => { const t = a * Math.PI / 180; return n(cx + r * Math.cos(t)) + ',' + n(cy + r * Math.sin(t)); };
      // one round of the braid: plaits leaning one way, lit from the upper left
      const braid = (r0, r1, k, lean) => Array.from({ length: k }, (_, i) => { const a = i * 360 / k, d = 360 / k, m = (r0 + r1) / 2, lit = Math.cos((a + 125) * Math.PI / 180); return `<path d="M${pt(r0, a)} Q${pt(m, a + lean * .9)} ${pt(r1, a + lean)} L${pt(r1, a + lean + d)} Q${pt(m, a + lean * .9 + d)} ${pt(r0, a + d)} Z" fill="${lit > .35 ? SL : lit > -.5 ? S : SD}" stroke="${SX}" stroke-width="3" stroke-linejoin="round"/>`; }).join('');
      const half = (r, w, c, side) => `<path d="M${cx},${cy - r} A${r},${r} 0 0 ${side} ${cx},${cy + r}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
      const seam = (x, c, dir) => { const at = t => { const y = cy - 108 + 216 * t, q = (y - cy) / 108; return [x + dir * (1 - q * q) * 46, y, q]; }; const pts = Array.from({ length: 21 }, (_, i) => at(i / 20)); return `<path d="M${pts.map(q => n(q[0]) + ',' + n(q[1])).join(' L')}" fill="none" stroke="${c}" stroke-width="6"/>` + Array.from({ length: 10 }, (_, i) => { const [px, py, q] = at((i + .6) / 10); return `<path d="M${n(px - 15)},${n(py - 10 + 4 * dir * q)} L${n(px)},${n(py + 3)} L${n(px + 15)},${n(py - 10 - 4 * dir * q)}" fill="none" stroke="${c}" stroke-width="6.5" stroke-linejoin="round" stroke-linecap="round"/>`; }).join(''); };
      const word = (t, x, y, w, size) => { const l = (dx, dy, f, s, k) => `<text x="${x + dx}" y="${y + dy}" font-family="${FN}" font-size="${size}" font-style="italic" fill="${f}" text-anchor="middle" textLength="${w}" lengthAdjust="spacingAndGlyphs"${k ? ` stroke="${s}" stroke-width="${k}" stroke-linejoin="round"` : ''}>${t}</text>`; return l; };
      const A = word('WORLD', 242, 358, 388, 118), B = word('SERIES', 250, 458, 428, 114), two = (...a) => A(...a) + B(...a);
      const g = (id, a, b, c) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset=".34" stop-color="${a}"/><stop offset=".62" stop-color="${a}"/><stop offset=".62" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
      return `<rect data-edge="" x="-2" y="-26" width="504" height="522" fill="none"/>` + ci(206, N, 14, N) + two(0, 0, N, N, 40) + two(8, 8, N, N, 32)
        + ci(206, C) + ci(198, N) + braid(162, 192, 40, 11) + braid(133, 162, 34, -12) + ci(192, 'none', 6, N) + ci(162, 'none', 4, SX)
        // the ribbon: red for the Americas, green for the World
        + ci(121, N, 28, N) + half(121, 18, R, 0) + half(121, 18, G, 1) + half(115, 5, RD, 0) + half(115, 5, GD, 1)
        // the ball
        + ci(104, C, 9, N) + `<clipPath id="ws85b"><circle cx="${cx}" cy="${cy}" r="100"/></clipPath><g clip-path="url(#ws85b)"><path d="M${cx + 60},${cy - 90} C${cx + 96},${cy + 10} ${cx + 20},${cy + 90} ${cx - 80},${cy + 70} V${cy + 120} H${cx + 120} V${cy - 90} Z" fill="#DCD9CF"/>` + seam(178, R, 1) + seam(322, G, -1) + '</g>'
        // the name
        + g('ws85w', '#FFFFFF', S, SD) + two(0, 0, C, C, 27) + `<path d="M70,344 H410 V400 H70 Z" fill="${N}"/>` + two(6, 7, N, N, 17) + two(0, 0, N, N, 15) + two(0, 0, 'url(#ws85w)'); } };

  // 1992-1997: the hat on a trophy, one design with only the year changing
  const NOTES = {
    1992: 'It is the league\'s first World Series logo with the year in it, and the design stays the same through 1997 while the year changes.',
    1993: 'The design is the one of 1992, with the new year on the base.', 1994: 'The third year of the design that came in with 1992.', 1995: 'The fourth year of the design that came in with 1992.',
    1996: 'The fifth year of the design that came in with 1992.', 1997: 'The sixth and last year of the design that came in with 1992.' };
  for (const y of Object.keys(NOTES)) out[`ws_${y}.png`] = { colors: [N, R, G, S],
    about: `The straw boater of the league, cast in gold on top of a trophy. ${NOTES[y]} One ribbon is red for the Americas and the other green for the World, and they meet at the cup. Behind it is the diamond. No club or city appears on it.`,
    svg: () => { const YH = '#FFF6D2', YL = '#F7D774', Y = '#DDA32E', YD = '#9C6411', YX = '#57340A', K = '#0A1226', NL = '#2F4576', NM = '#1E2F57', RL = '#EE4A5C', RD = '#84091C', GL = '#2E8E63', GD = '#06311F', FN = 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif';
      const p = (d, f, w = 0, s = 'none', e = '') => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${e}/>`, ln = (d, c, w) => p(d, 'none', w, c);
      const el = (cx, cy, rx, ry, f, w = 0, s = 'none') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
      const clip = (id, d, x) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${x}</g>`;
      const DIA = 'M210,54 H290 L486,246 L250,478 L14,246 Z';
      const CROWN = 'M164,112 L172,40 C172,18 328,18 328,40 L336,112 C336,136 164,136 164,112 Z';
      const CUP = 'M168,136 C172,206 196,246 226,262 L226,300 L274,300 L274,262 C304,246 328,206 332,136 Z';
      const STEM = 'M226,262 H274 L282,356 C284,384 308,398 322,412 H178 C192,398 216,384 218,356 Z';
      const RIB = 'M250,262 C190,250 110,250 30,276 L-22,262 L-4,312 L-30,366 L30,362 C110,334 190,334 250,346 Z', RIB2 = 'M250,262 C310,250 390,250 470,276 L522,262 L504,312 L530,366 L470,362 C390,334 310,334 250,346 Z';
      const BASE = 'M92,404 H408 L430,532 H70 Z';
      const sil = (c, w) => [DIA, CROWN, CUP, STEM, RIB, RIB2, BASE].map(d => p(d, c, w, c)).join('') + el(250, 112, 158, 38, c, w, c);
      const at = (id, x) => (f, e = '') => `<text font-family="${FN}" font-size="62" fill="${f}" text-anchor="middle"${e}><textPath href="#${id}" startOffset="50%" textLength="${x[1]}" lengthAdjust="spacingAndGlyphs">${x[0]}</textPath></text>`;
      const st = (c, w) => ` stroke="${c}" stroke-width="${w}" stroke-linejoin="round" paint-order="stroke"`;
      const A = at('wsnA' + y, ['WORLD', 172]), B = at('wsnB' + y, ['SERIES', 172]);
      const yr = (dy, f, e = '') => `<text x="250" y="${512 + dy}" font-family="${FN}" font-size="112" fill="${f}" text-anchor="middle" textLength="292" lengthAdjust="spacingAndGlyphs"${e}>${y}</text>`;
      return `<defs><path id="wsnA${y}" d="M24,340 C100,316 170,312 232,320"/><path id="wsnB${y}" d="M268,320 C330,312 400,316 476,340"/><linearGradient id="wsng${y}" x1="0" y1="0" x2="0" y2="1"><stop offset=".22" stop-color="${YH}"/><stop offset=".56" stop-color="${YL}"/><stop offset=".56" stop-color="${Y}"/><stop offset=".9" stop-color="${YL}"/></linearGradient></defs>`
        + '<rect data-edge="" x="-52" y="-2" width="604" height="562" fill="none"/>' + sil(K, 46) + sil(C, 28) + sil(K, 12)
        // the diamond, beveled in gold, with its four bases
        + p(DIA, Y, 8, K) + p('M210,54 H290 L486,246 H14 Z', YL) + p('M210,54 L14,246 L42,246 L238,54 Z', YH) + p(DIA, 'none', 8, K) + p('M250,46 L454,246 L250,446 L46,246 Z', N, 7, K)
        + clip('wsnd' + y, 'M250,50 L450,246 L250,442 L50,246 Z', Array.from({ length: 9 }, (_, i) => p(`M250,150 L${-190 + i * 110},-40 h52 Z`, NL, 0, 'none', ' opacity=".55"')).join('') + Array.from({ length: 5 }, (_, i) => p(`M250,190 L${-60} ,${120 + i * 60} v26 Z M250,190 L560,${120 + i * 60} v26 Z`, NM)).join(''))
        // the cup
        + p(STEM, Y, 9, K) + clip('wsns' + y, STEM, p('M178,250 H236 V420 H178 Z', YL) + p('M262,250 H330 V420 H262 Z', YD) + ln('M232,300 C234,350 230,380 206,406', YH, 6)) + p(STEM, 'none', 8, K)
        + p(CUP, Y, 9, K) + clip('wsnc' + y, CUP, p('M160,130 H214 C212,200 226,240 240,300 H200 Z', YL) + p('M184,130 H200 C200,190 212,230 228,262 C200,240 186,200 184,130 Z', YH) + p('M288,130 H340 V300 H262 C282,240 290,200 288,130 Z', YD) + p('M160,130 H340 V166 C300,184 200,184 160,166 Z', YX, 0, 'none', ' opacity=".55"')) + p(CUP, 'none', 8, K)
        // the hat
        + el(250, 124, 158, 38, YD, 10, K) + el(250, 112, 158, 38, YL, 9, K) + el(250, 112, 140, 30, Y, 4, YD) + el(250, 110, 122, 25, YL, 4, YD) + ln('M104,104 C122,88 150,82 176,78', YH, 7)
        + p(CROWN, YL, 9, K) + clip('wsnh' + y, CROWN, p('M292,10 H350 V150 H284 Z', Y) + p('M318,10 H350 V150 H312 Z', YD) + Array.from({ length: 4 }, (_, i) => ln(`M150,${50 + i * 13} C200,${64 + i * 13} 300,${64 + i * 13} 350,${50 + i * 13}`, i === 3 ? YD : Y, 4)).join('')
          + p('M150,72 C200,90 300,90 350,72 V116 C300,138 200,138 150,116 Z', K) + p('M150,80 C185,92 220,94 250,94 V126 C214,126 184,122 150,108 Z', R) + p('M350,80 C315,92 280,94 250,94 V126 C286,126 316,122 350,108 Z', G) + ln('M172,92 C196,100 222,102 240,102', RL, 5) + ln('M260,102 C280,102 300,100 320,94', GL, 5))
        + p(CROWN, 'none', 9, K) + el(250, 40, 78, 16, YH, 7, K) + el(250, 40, 56, 9, 'none', 4, Y)
        // the two ribbons
        + p(RIB, R, 9, K) + p(RIB2, G, 9, K) + clip('wsnr' + y, RIB, p('M-40,240 H34 V380 H-40 Z', RD) + ln('M34,284 C110,260 190,260 250,272', RL, 7) + ln('M34,354 C110,328 190,328 250,338', RD, 8)) + clip('wsnq' + y, RIB2, p('M466,240 H540 V380 H466 Z', GD) + ln('M466,284 C390,260 310,260 250,272', GL, 7) + ln('M466,354 C390,328 310,328 250,338', GD, 8))
        + p(RIB, 'none', 9, K) + p(RIB2, 'none', 9, K) + ln('M34,276 V360 M466,276 V360 M250,264 V344', K, 7)
        + A(K, st(K, 15)) + A(C) + B(K, st(K, 15)) + B(C)
        // the base with the year
        + p(BASE, N, 9, K) + p('M92,404 H408 L411,420 H89 Z', YL) + p('M73,516 H427 L430,532 H70 Z', Y) + p('M92,420 H250 L190,516 H76 Z', NM) + ln('M89,421 H411 M74,515 H426', K, 5) + p(BASE, 'none', 9, K)
        + yr(5, K, st(K, 26)) + yr(0, K, st(K, 26)) + yr(5, YD, st(YD, 4)) + yr(0, `url(#wsng${y})`, st(YH, 2)); } };

  // 1998 and 1999: the championship ring, no year in the art
  out['ws_1998.png'] = { colors: [N, R, G, S],
    about: 'What the two clubs are playing for: a championship ring, seen from above with the name of the series around the setting. The stone in the middle is cut like an infield, red on one side for the Americas and green on the other for the World, with a white stone at each base. The band is braided like the straw hat of the older logos, and that is all that is left of the hat. The league used it in 1998 and 1999, which is why it has no year on it. No club or city appears on it.',
    svg: () => { const n = v => (+v).toFixed(1), K = '#0A1226', NL = '#2F4576', NM = '#1E2F57', YH = '#FFF6D2', YL = '#F7D774', Y = '#DDA32E', YD = '#9C6411', YX = '#57340A', RL = '#F0566A', RH = '#FFB3BC', RD = '#84091C', RX = '#56030F', GL = '#2FA271', GH = '#A8E8C8', GD = '#06402A', GX = '#04261A', W = '#FFFFFF', FN = 'Rockwell, DejaVu Serif, serif';
      const cx = 250, cy = 210, p = (d, f, w = 0, s = 'none', e = '') => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${e}/>`, ln = (d, c, w, e = '') => p(d, 'none', w, c, e);
      const el = (rx, ry, f, w = 0, s = 'none', dy = 0) => `<ellipse cx="${cx}" cy="${cy + dy}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
      const E = (rx, ry, a) => { const t = a * Math.PI / 180; return n(cx + rx * Math.cos(t)) + ',' + n(cy + ry * Math.sin(t)); };
      const rng = (k, g) => Array.from({ length: k }, (_, i) => g(i)).join('');
      const BAND = 'M44,250 C44,440 134,588 250,588 C366,588 456,440 456,250 Z', HOLE = 'M94,350 C116,470 186,532 250,532 C314,532 384,470 406,350 Z';
      const sil = (c, w) => p(BAND, c, w, c) + el(238, 206, c, w, c);
      // plaits of the band, leaning in from both sides to the bottom
      const plait = rng(26, i => { const a = 4 + i * 6.9, t = a * Math.PI / 180, q = (r, b) => { const u = b * Math.PI / 180; return n(250 + (148 + r * 62) * Math.cos(u)) + ',' + n(312 + (214 + r * 68) * Math.sin(u)); }, s = a < 90 ? 1 : -1; const lit = Math.cos((a - 130) * Math.PI / 180); return p(`M${q(0, a + 5 * s)} Q${q(.5, a + 4 * s)} ${q(1, a - 4 * s)} L${q(1, a - 4 * s + 6.9)} Q${q(.5, a + 4 * s + 6.9)} ${q(0, a + 5 * s + 6.9)} Z`, lit > .8 ? YL : lit > .1 ? Y : YD, 4, YX) + ln(`M${q(.3, a + 4.4 * s + 2.4)} L${q(.72, a + .5 * s + 2.4)}`, lit > .1 ? YH : Y, 4); });
      const D = 128, DY = 100, stone = (() => { const T = [cx, cy - DY], B = [cx, cy + DY], L = [cx - D, cy], Rr = [cx + D, cy], k = .5, ins = q => [cx + (q[0] - cx) * k, cy + (q[1] - cy) * k], s = q => q.map(n).join(','), f = (c, ...q) => p('M' + q.map(s).join(' L') + ' Z', c);
        const half = (X, c) => { const mT = [(T[0] + X[0]) / 2, (T[1] + X[1]) / 2], mB = [(B[0] + X[0]) / 2, (B[1] + X[1]) / 2], t = ins(T), b = ins(B), x = ins(X); return f(c[2], T, t, mT) + f(c[1], t, mT, x) + f(c[3], mT, X, x) + f(c[4], X, x, mB) + f(c[5], x, mB, b) + f(c[4], mB, B, b) + f(c[2], t, x, [cx, cy]) + f(c[4], x, b, [cx, cy]) + ln(`M${s(t)} L${s(x)} L${s(b)} M${s(t)} L${s(mT)} L${s(x)} L${s(mB)} L${s(b)}`, c[0], 2, ' opacity=".55"'); };
        return half(L, [RH, RL, R, RL, RD, RX]) + half(Rr, [GH, GL, G, GL, GD, GX]); })();
      const DIA = `M${cx},${cy - DY} L${cx + D},${cy} L${cx},${cy + DY} L${cx - D},${cy} Z`;
      const base = (x, y) => p(`M${x},${y - 21} L${x + 23},${y} L${x},${y + 21} L${x - 23},${y} Z`, W, 8, K) + p(`M${x},${y - 21} L${x + 23},${y} L${x},${y + 21} Z`, '#BFD0E8') + p(`M${x},${y - 10} L${x + 11},${y} L${x},${y + 10} L${x - 11},${y} Z`, W, 2.5, '#7D93B8');
      const word = (id, t, w) => (dy, c, e = '') => `<text transform="translate(0 ${dy})" font-family="${FN}" font-size="62" font-weight="800" fill="${c}" text-anchor="middle"${e}><textPath href="#${id}" startOffset="50%" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text>`, A = word('ws98a', 'WORLD', 330), B = word('ws98b', 'SERIES', 340), h = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
      return `<defs><path id="ws98a" d="M${cx - 172},${cy} A172,127 0 0 1 ${cx + 172},${cy}"/><path id="ws98b" d="M${cx - 202},${cy} A202,170 0 0 0 ${cx + 202},${cy}"/><linearGradient id="ws98g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${YH}"/><stop offset=".3" stop-color="${YL}"/><stop offset=".55" stop-color="${Y}"/><stop offset=".78" stop-color="${YL}"/><stop offset="1" stop-color="${YD}"/></linearGradient></defs>`
        + '<rect data-edge="" x="-10" y="-16" width="520" height="628" fill="none"/>' + sil(K, 44) + sil(C, 30) + sil(K, 13)
        // the band
        + p(BAND, YD, 9, K) + `<clipPath id="ws98c"><path d="${BAND}"/></clipPath><g clip-path="url(#ws98c)">${plait}</g>` + p(BAND, 'none', 9, K) + p(HOLE, YX, 9, K) + `<clipPath id="ws98h"><path d="${HOLE}"/></clipPath><g clip-path="url(#ws98h)">` + p('M80,350 C110,480 188,544 250,544 C312,544 390,480 420,350 V330 H372 C360,440 306,500 250,500 C194,500 140,440 128,330 H80 Z', YD) + p('M128,350 C150,450 202,496 250,496 C298,496 350,450 372,350 Z', K, 7, K) + ln('M146,378 C166,440 206,476 250,480', NM, 7) + ln('M334,488 C360,466 378,434 388,398', YL, 6) + '</g>' + p(HOLE, 'none', 7, K)
        // the setting: rim, channel with the name, beaded inner rim, the infield
        + el(238, 206, YX, 9, K, 16) + el(238, 206, 'url(#ws98g)', 9, K) + rng(72, i => { const a = i * 5, lit = Math.cos((a + 125) * Math.PI / 180); return `<circle cx="${E(227, 195, a).split(',')[0]}" cy="${E(227, 195, a).split(',')[1]}" r="6" fill="${lit > -.2 ? YH : YL}" stroke="${YX}" stroke-width="3"/>`; }) + el(214, 182, N, 6, K) + rng(48, i => p(`M${cx},${cy} L${E(210, 178, i * 7.5)} L${E(210, 178, i * 7.5 + 3.75)} Z`, NM))
        + A(4, YX, h(K, 6)) + A(0, 'url(#ws98g)', h(K, 5)) + A(0, YL) + B(4, YX, h(K, 6)) + B(0, YL, h(K, 5))
        + p(DIA, K, 34, K) + p(DIA, 'url(#ws98g)', 22, YL) + p(DIA, K, 8, K) + stone + p(DIA, 'none', 5, K) + ln(`M${cx},${cy - DY} V${cy + DY}`, YL, 6) + base(cx, cy - DY) + base(cx + D, cy) + base(cx, cy + DY) + base(cx - D, cy); } };
  // 2000: a new logo every year from here on. The year wheel rolls over from 1999, all four numbers at once
  out['ws_2000.png'] = { colors: [N, R, G, S],
    about: 'All four numbers of the year change at once, which had not happened since the year 1000. The league, which had kept each World Series logo for years at a time, starts this fall to draw a new one every season, and the first is a counter caught as 1999 rolls away over the top. Two wheels are red for the Americas and two green for the World. They turn in a case of baseball leather, stitched like the ball, and behind it is home plate. Some people will tell you that the new millennium does not begin until 2001. They are right, and nobody waited. No club or city appears on it.',
    svg: () => { const n = v => (+v).toFixed(1), K = '#0A1226', W = '#FFFFFF', PS = '#D5DCE8', PD = '#A9B4C8', YH = '#FFF6D2', YL = '#F7D774', Y = '#DDA32E', YD = '#9C6411', YX = '#57340A', RL = '#EE4A5C', RD = '#84091C', RX = '#4E0410', GL = '#2E9A69', GD = '#06402A', GX = '#032417', FN = 'Eras Bold ITC, Franklin Gothic Heavy, DejaVu Sans, sans-serif', FD = 'Franklin Gothic Heavy, Arial Black, DejaVu Sans, sans-serif';
      const p = (d, f, w = 0, s = 'none', e = '') => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${e}/>`, ln = (d, c, w, e = '') => p(d, 'none', w, c, e);
      const rng = (k, f) => Array.from({ length: k }, (_, i) => f(i)).join(''), clip = (id, d, x) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${x}</g>`;
      const h = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`, tx = (x, y, s, f, t, w, fam, e = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${s}" fill="${f}" text-anchor="middle" textLength="${w}" lengthAdjust="spacingAndGlyphs"${e}>${t}</text>`;
      const PL = 'M58,-4 H442 V402 L250,586 L58,402 Z', T = 124, H = 216, HOUS = `M-20,${T - 38} H520 Q564,${T - 38} 564,${T + 6} V${T + H - 6} Q564,${T + H + 38} 520,${T + H + 38} H-20 Q-64,${T + H + 38} -64,${T + H - 6} V${T + 6} Q-64,${T - 38} -20,${T - 38} Z`;
      const sil = (c, w) => p(PL, c, w, c) + p(HOUS, c, w, c);
      const mid = T + H / 2, wheel = i => { const x = -20 + i * 136, w = 132, d = `M${x},${T} h${w} v${H} h${-w} Z`, c = i < 2 ? [R, RL, RD, RX] : [G, GL, GD, GX], cx = x + w / 2;
        // a number on the wheel: k = -1 above, 0 facing us, 1 below, squeezed as it turns away
        const num = (t, y, sy, f, e = '') => `<g transform="translate(${cx} ${y}) scale(1 ${sy})">${tx(0, 0, 178, f, t, 106, FD, e)}</g>`;
        return clip('ws00w' + i, d, p(d, c[0]) + p(`M${x},${T + 34} h${w} v58 h${-w} Z`, c[1], 0, 'none', ' opacity=".8"') + p(`M${x},${T + 50} h${w} v18 h${-w} Z`, W, 0, 'none', ' opacity=".28"') + p(`M${x},${T + H - 62} h${w} v70 h${-w} Z`, c[2]) + p(`M${x},${T} h${w} v18 h${-w} Z M${x},${T + H - 22} h${w} v30 h${-w} Z`, c[3])
          + rng(9, k => { const a = -80 + k * 20, y = mid + (H / 2) * Math.sin(a * Math.PI / 180); return p(`M${x},${n(y - 5)} h12 v${n(10 * Math.cos(a * Math.PI / 180) + 2)} h-12 Z M${x + w},${n(y - 5)} h-12 v${n(10 * Math.cos(a * Math.PI / 180) + 2)} h12 Z`, c[3]); })
          + num('1999'[i], T + 29, .42, YL) + num('3111'[i], T + H + 16, .3, Y, ' opacity=".55"')
          + num('2000'[i], mid + 67, 1, K, h(K, 15)) + num('2000'[i], mid + 63, 1, W) + `<clipPath id="ws00h${i}"><path d="M${x},${mid + 8} h${w} v90 h${-w} Z"/></clipPath><g clip-path="url(#ws00h${i})">${num('2000'[i], mid + 63, 1, S)}</g>`) + p(d, 'none', 8, K); };
      return `<defs><linearGradient id="ws00g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${YH}"/><stop offset=".3" stop-color="${YL}"/><stop offset=".55" stop-color="${Y}"/><stop offset=".8" stop-color="${YL}"/><stop offset="1" stop-color="${YD}"/></linearGradient></defs>`
        + '<rect data-edge="" x="-90" y="-26" width="680" height="636" fill="none"/>' + sil(K, 44) + sil(C, 30) + sil(K, 12)
        // home plate
        + p(PL, N, 10, K) + p('M78,16 H422 V394 L250,558 L78,394 Z', W, 6, K) + clip('ws00p', 'M78,16 H422 V394 L250,558 L78,394 Z', p('M250,558 L78,394 V376 L250,540 L422,376 V394 Z', PD) + p('M422,16 H404 V386 H422 Z', PS) + p('M78,366 H422 V388 H78 Z', PD, 0, 'none', ' opacity=".7"')) + p('M78,16 H422 V394 L250,558 L78,394 Z', 'none', 6, K)
        // the housing: baseball leather, stitched above and below the wheels
        + p(HOUS, C, 9, K) + clip('ws00c', HOUS, p(`M-70,${T + H + 16} H570 V${T + H + 50} H-70 Z M540,60 H570 V400 H540 Z`, '#D9D3C2')) + p(HOUS, 'none', 8, K)
        + [T - 23, T + H + 23].map((y, i) => ln(`M-26,${y} H526`, RD, 4) + rng(19, k => ln(`M${-22 + k * 30.5},${y - 9} l9,9 l-9,9`, R, 6))).join('')
        + p(`M-34,${T - 10} H534 V${T + H + 10} H-34 Z`, 'url(#ws00g)', 6, K)
        + rng(4, wheel)
        + tx(250, 72, 72, N, 'WORLD', 290, FN) + tx(250, 440, 70, N, 'SERIES', 230, FN)
        + p('M250,460 L292,500 L250,540 L208,500 Z', 'url(#ws00g)', 7, K) + p('M250,476 L225,500 L250,524 Z', R) + p('M250,476 L275,500 L250,524 Z', G) + p('M250,476 L225,500 H250 Z', RL) + p('M250,476 L275,500 H250 Z', GL); } };
  // 2001: a ball whose two pieces of leather are the two sub-leagues
  out['ws_2001.png'] = { colors: [N, R, G, S],
    about: 'A baseball\'s cover is two pieces of leather of the same shape, like a wide figure eight, and neither one is a ball until it is sewn to the other. That is the league in October. One piece is dyed red for the Americas, the other green for the World, and the thread that holds them together is gold. The chrome band around the ball belongs to its year, when it seemed that every company with something to sell had put a ring around its name. No club or city appears on it.',
    svg: () => { const SEAM = [90, 80, 24], n = v => (+v).toFixed(1), K = '#0A1226', W = '#FFFFFF', YH = '#FFF6D2', YL = '#F7D774', Y = '#DDA32E', YD = '#9C6411', NM = '#24407A', SM = '#A9B8CC', SD = '#5C6E8A', FN = 'Franklin Gothic Heavy, Arial Black, DejaVu Sans, sans-serif';
      const p = (d, f, w = 0, s = 'none', e = '') => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${e}/>`, ln = (d, c, w, e = '') => p(d, 'none', w, c, e);
      const cx = 250, cy = 222, BR = 206, rad = Math.PI / 180;
      // the seam of a baseball, turned to face us, and its two sides
      const a = .72, b = .28, c = 2 * Math.sqrt(a * b), rot = ([x, y, z]) => { const [A, B, D] = SEAM.map(v => v * rad); let t = [x * Math.cos(A) - y * Math.sin(A), x * Math.sin(A) + y * Math.cos(A), z]; t = [t[0], t[1] * Math.cos(B) - t[2] * Math.sin(B), t[1] * Math.sin(B) + t[2] * Math.cos(B)]; return [t[0] * Math.cos(D) - t[1] * Math.sin(D), t[0] * Math.sin(D) + t[1] * Math.cos(D), t[2]]; };
      const NP = 1440, pts = Array.from({ length: NP }, (_, i) => { const t = i / NP * 2 * Math.PI; return rot([a * Math.cos(t) + b * Math.cos(3 * t), a * Math.sin(t) - b * Math.sin(3 * t), c * Math.sin(2 * t)]); });
      const at = q => [cx + BR * q[0], cy + BR * q[1]], s0 = pts.findIndex((q, i) => q[2] >= 0 && pts[(i + NP - 1) % NP][2] < 0), arcs = [];
      for (let k = 0, on = false; k < NP; k++) { const q = pts[(s0 + k) % NP]; if (q[2] >= 0) { if (!on) arcs.push([]); on = true; arcs[arcs.length - 1].push(q); } else on = false; }
      const lim = q => Math.atan2(q[1], q[0]), edge = (q, r) => { const u = lim(q); let v = lim(r); while (v - u > Math.PI) v -= 2 * Math.PI; while (u - v > Math.PI) v += 2 * Math.PI; return Array.from({ length: 21 }, (_, i) => { const t = u + (v - u) * i / 20; return [cx + BR * Math.cos(t), cy + BR * Math.sin(t)]; }); };
      const last = q => q[q.length - 1], path = q => q.map(v => v.map(n).join(',')).join(' L');
      const PAN = 'M' + path(arcs.flatMap((r, i) => [...r.map(at), ...edge(last(r), arcs[(i + 1) % arcs.length][0])])) + ' Z', SEAMS = arcs.map(r => 'M' + path(r.map(at))).join(' ');
      // stitches: a V across the seam every few degrees, foreshortened with the ball
      let st = '', run = 0;
      for (let i = 0; i < NP; i++) { const q = pts[i], r = pts[(i + 1) % NP]; run += Math.hypot(q[0] - r[0], q[1] - r[1], q[2] - r[2]); if (run < .098) continue; run = 0; if (q[2] < .06) continue;
        let T = [0, 1, 2].map(j => r[j] - q[j]); const m = Math.hypot(...T); T = T.map(v => v / m);
        const X = [q[1] * T[2] - q[2] * T[1], q[2] * T[0] - q[0] * T[2], q[0] * T[1] - q[1] * T[0]], off = (u, v) => at([0, 1, 2].map(j => q[j] + X[j] * u + T[j] * v)).map(n).join(',');
        st += `M${off(-.082, -.042)} L${off(0, .022)} L${off(.082, -.042)} `; }
      const BALL = `M${cx - BR},${cy} a${BR},${BR} 0 1 0 ${2 * BR},0 a${BR},${BR} 0 1 0 ${-2 * BR},0 Z`;
      // the band, a hoop seen from a little above
      const RX = 304, RY = 74, HH = 48, by = 258, E = (t, dy) => [cx + RX * Math.sin(t * rad), by + RY * Math.cos(t * rad) + dy], arc = (f, t, dy) => Array.from({ length: 61 }, (_, i) => E(f + (t - f) * i / 60, dy));
      const strip = (u, v) => 'M' + path([...arc(-90, 90, u), ...arc(90, -90, v)]) + ' Z', back = h => 'M' + path([...arc(90, 270, -h), ...arc(270, 90, h)]) + ' Z', FRONT = strip(-HH, HH), BACK = back(HH);
      const wd = { W: 1.36, I: .52, ' ': .5, O: 1.06, R: 1.02, L: .84, D: 1.02, S: .95, E: .86 }, str = 'WORLD SERIES', tot = [...str].reduce((s, q) => s + wd[q], 0), SP = 134;
      const word = (dx, dy, f, e = '') => { let u = 0; return [...str].map(q => { const w = wd[q] / tot * SP, t = -SP / 2 + u + w / 2; u += w; if (q === ' ') return ''; const [x, y] = E(t, 0), pw = w * rad * RX * .93; return `<g transform="translate(${n(x + dx)} ${n(y + dy)}) matrix(${Math.cos(t * rad).toFixed(3)} ${(-RY / RX * Math.sin(t * rad)).toFixed(3)} 0 1 0 0)"><text x="0" y="25" font-family="${FN}" font-size="74" fill="${f}" text-anchor="middle" textLength="${n(pw)}" lengthAdjust="spacingAndGlyphs"${e}>${q}</text></g>`; }).join(''); };
      const yr = (dx, dy, f, e = '') => `<text x="${250 + dx}" y="${512 + dy}" font-family="${FN}" font-size="158" fill="${f}" text-anchor="middle" textLength="330" lengthAdjust="spacingAndGlyphs"${e}>2001</text>`, h = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
      const tilt = x => `<g transform="rotate(-9 ${cx} ${by})">${x}</g>`, sil = (c, w) => p(BALL, c, w, c) + tilt(p(FRONT, c, w, c) + p(BACK, c, w, c)) + yr(0, 0, c, h(c, w + 12)) + yr(6, 9, c, h(c, w + 12));
      const lg = (id, y2, s) => `<linearGradient id="${id}" x1="0" y1="0" x2="${y2 ? 0 : 1}" y2="${y2}">${s.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
      return `<defs><radialGradient id="ws01l" cx=".34" cy=".26" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".3" stop-color="#fff" stop-opacity=".08"/><stop offset=".62" stop-color="${K}" stop-opacity="0"/><stop offset="1" stop-color="${K}" stop-opacity=".62"/></radialGradient>${lg('ws01c', 0, [[0, SD], [.22, W], [.45, SM], [.62, W], [1, SD]])}${lg('ws01n', 0, [[0, K], [.35, NM], [.6, N], [1, K]])}${lg('ws01y', 1, [[0, W], [.46, SM], [.5, SD], [.56, SM], [.9, W]])}</defs>`
        + '<rect data-edge="" x="-86" y="-14" width="672" height="570" fill="none"/>' + sil(K, 46) + sil(C, 31) + sil(K, 13)
        + tilt(p(BACK, SD, 8, K) + p(back(HH - 11), K))
        + p(BALL, R, 12, K) + `<clipPath id="ws01b"><path d="${BALL}"/></clipPath><g clip-path="url(#ws01b)">` + p(PAN, G) + ln(SEAMS, K, 13) + ln(SEAMS, YD, 4) + p(BALL, 'url(#ws01l)') + ln(st, K, 13) + ln(st, Y, 7.5) + ln(st, YH, 2.4) + '<ellipse cx="170" cy="88" rx="58" ry="30" transform="rotate(-36 170 88)" fill="#fff" opacity=".28"/></g>' + p(BALL, 'none', 8, K)
        + `<g clip-path="url(#ws01b)">${tilt(p(strip(HH, HH + 18), K, 0, 'none', ' opacity=".45"'))}</g>` + tilt(p(FRONT, 'url(#ws01c)', 9, K) + p(strip(-HH + 12, HH - 12), 'url(#ws01n)', 4, K) + word(3, 5, K, h(K, 7)) + word(0, 0, W))
        + yr(6, 9, K, h(K, 22)) + yr(0, 0, K, h(K, 22)) + yr(0, 0, YL, h(YL, 9)) + yr(0, 0, 'url(#ws01y)', h(N, 3)); } };
  // 2002: an October leaf, half turned
  out['ws_2002.png'] = { colors: [N, R, G, S],
    about: "October, as a leaf. It has the diamond shape and the twice-toothed edge of a birch leaf, though a birch turns yellow and this one has turned red on one side, for the Americas, and is still green on the other, for the World. The year is on either side of the stem, and it reads the same from both ends, which had last happened in 1991 and will not happen again until 2112. In the league's cities south of the equator it is spring when the series is played, and the leaf is for everybody else. No club or city appears on it.",
    svg: () => { const n = v => (+v).toFixed(1), K = '#0A1226', W = '#FFFFFF', YH = '#FFF6D2', YL = '#F7D774', Y = '#DDA32E', YD = '#9C6411', RL = '#E8475B', RH = '#FF8E96', RD = '#8A0B20', RX = '#560414', GL = '#2C9A68', GH = '#74CFA2', GD = '#08402B', GX = '#04261A', FN = 'Rockwell Extra Bold, Rockwell, serif';
      const p = (d, f, w = 0, s = 'none', e = '') => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${e}/>`, ln = (d, c, w, e = '') => p(d, 'none', w, c, e), rng = (k, f) => Array.from({ length: k }, (_, i) => f(i)).join('');
      const h = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`, clip = (id, d, x) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${x}</g>`;
      // the margin of a birch leaf, twice toothed: one side as a curve, then the teeth, every fourth one big
      const bz = (a, b, c, d, t) => [0, 1].map(i => (1 - t) ** 3 * a[i] + 3 * (1 - t) ** 2 * t * b[i] + 3 * (1 - t) * t * t * c[i] + t ** 3 * d[i]);
      const side = [...Array.from({ length: 21 }, (_, i) => bz([250, -112], [276, 10], [500, 50], [556, 200], i / 20)), ...Array.from({ length: 13 }, (_, i) => bz([556, 200], [590, 320], [440, 430], [250, 456], (i + 1) / 13))];
      let H = 'M250,-112';
      for (let i = 1; i < side.length; i++) { const [x0, y0] = side[i - 1], [x, y] = side[i], m = Math.hypot(x - x0, y - y0), nx = (y - y0) / m, ny = -(x - x0) / m, big = i % 4 === 0 ? 25 : 9; H += i > 32 ? ` L${n(x)},${n(y)}` : ` Q${n((x0 + x) / 2 + nx * big * .75)},${n((y0 + y) / 2 + ny * big * .75)} ${n(x + nx * big - (x - x0) * .1)},${n(y + ny * big - (y - y0) * .1)} L${n(x)},${n(y)}`; }
      H += ' Z';
      const mir = s => `<g transform="translate(500 0) scale(-1 1)">${s}</g>`, LEAF = (c, w) => p(H, c, w, c) + mir(p(H, c, w, c));
      const STEM = 'M241,430 C243,480 240,520 228,564 L262,572 C268,530 266,480 259,430 Z';
      const yr = (x, t, dx, dy, f, e = '') => `<text x="${x + dx}" y="${552 + dy}" font-family="${FN}" font-size="128" fill="${f}" text-anchor="middle" textLength="186" lengthAdjust="spacingAndGlyphs"${e}>${t}</text>`, Y2 = (dx, dy, f, e) => yr(138, '20', dx, dy, f, e) + yr(368, '02', dx, dy, f, e);
      const sil = (c, w) => LEAF(c, w) + p(STEM, c, w, c) + Y2(0, 0, c, h(c, w + 8)) + Y2(5, 9, c, h(c, w + 8));
      const vein = y => `M250,${y} C330,${y - 44} 430,${y - 96} 600,${y - 196}`;
      // one half of the leaf: the blade folds up from the middle, so each strip between two veins catches the light on its lower side
      const half = (id, c) => p(H, c[0], 11, K) + clip(id, H, [462, 376, 156, 78, 8].map((y, i) => p(`${vein(y)} V${y - 196 - [60, 170, 60, 56, 60][i]} C430,${y - 96 - [34, 40, 34, 32, 34][i]} 330,${y - 44 - [34, 40, 34, 32, 34][i]} 250,${y - [34, 40, 34, 32, 34][i]} Z`, i % 2 ? c[1] : c[1], 0, 'none', ' opacity=".55"')).join('')
        + p('M250,-100 H292 C276,100 276,300 290,480 H250 Z', c[3], 0, 'none', ' opacity=".55"') + p('M600,120 V470 H250 C400,420 520,310 560,190 Z', c[3], 0, 'none', ' opacity=".4"')
        + [424, 368, 300, 150, 74, 6].map(y => ln(vein(y), c[4], 13) + ln(vein(y), Y, 6) + ln(vein(y - 1.5), YL, 2.5)).join('')) + p(H, 'none', 10, K);
      const word = (t, x, k, y, w) => { const T = (dx, dy, f, e = '') => `<text x="${dx}" y="${dy}" font-family="${FN}" font-size="122" fill="${f}" text-anchor="middle" textLength="${w}" lengthAdjust="spacingAndGlyphs"${e}>${t}</text>`; return `<g transform="matrix(1 ${k} 0 1 ${x} ${y})">${T(4, 9, K, h(K, 20))}${T(0, 0, K, h(K, 20))}${T(0, 5, YL)}${T(0, 0, W)}</g>`; };
      return `<defs><linearGradient id="ws02g" x1="0" y1="0" x2="0" y2="1"><stop offset=".1" stop-color="${YH}"/><stop offset=".42" stop-color="${YL}"/><stop offset=".55" stop-color="${Y}"/><stop offset=".85" stop-color="${YL}"/></linearGradient></defs>`
        + '<rect data-edge="" x="-106" y="-140" width="712" height="742" fill="none"/>' + sil(K, 46) + sil(C, 31) + sil(K, 13)
        + mir(half('ws02a', [R, RL, RH, RX, RX])) + half('ws02b', [G, GL, GH, GX, GX])
        + ln('M250,-70 V440', K, 22) + p(STEM, Y, 10, K) + ln('M250,-66 V436', Y, 12) + ln('M247,-64 V436 C249,480 247,520 239,556', YH, 4)
        + word('WORLD', 118, .4, 306, 226) + word('SERIES', 382, -.4, 306, 226)
        + Y2(5, 9, K, h(K, 22)) + Y2(0, 0, K, h(K, 22)) + Y2(0, 5, YD, h(YD, 3)) + Y2(0, 0, 'url(#ws02g)'); } };
  // 2003: a pleated fan of bunting on the rail
  out['ws_2003.png'] = { colors: [N, R, G, S],
    about: "Bunting goes up on the rails of a ballpark a few times a year, for opening day and then, if there is still baseball, for October. The 2003 logo is one fan of it, tied at the top and let fall. Ballparks in the United States hang it in red, white and blue. The league dyes its own, red on one side for the Americas and green on the other for the World, with the name of the series sewn round the white. No club or city appears on it.",
    svg: () => { const n = v => (+v).toFixed(1), K = '#0A1226', NL = '#2B4178', NH = '#4A65A8', CD = '#D9D0BC', YH = '#FFF6D2', YL = '#F7D774', Y = '#DDA32E', YD = '#9C6411', RL = '#EE4A5C', RD = '#8A0B20', GL = '#2C9A68', GD = '#08402B', FN = 'Rockwell Extra Bold, Rockwell, serif', FY = 'Franklin Gothic Heavy, Arial Black, sans-serif';
      const p = (d, f, w = 0, s = 'none', e = '') => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${e}/>`, ln = (d, c, w, e = '') => p(d, 'none', w, c, e), h = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
      const cx = 250, cy = 96, M = 18, at = (a, r) => { const t = (180 - a) * Math.PI / 180; return [cx + r * Math.cos(t), cy + r * Math.sin(t)]; }, q = (a, r) => at(a, r).map(n).join(',');
      // each pleat: a lit face and a shaded one, ending in a scallop; every ring of color steps in and out with the folds
      const R0 = 336, step = 180 / M, ring = (r, i) => r + (i % 2) * 9;
      const face = (i, r1, r2, f) => { const a = i * step / 2, b = a + step / 2; return p(`M${q(a, r1 ? ring(r1, i) : 0)} L${q(a, ring(r2, i))} L${q(b, ring(r2, i + 1))} L${q(b, r1 ? ring(r1, i + 1) : 0)} Z`, f, 1.2, f); };
      const faces = f => Array.from({ length: M * 2 }, (_, i) => f(i)).join('');
      const HEM = 'M' + q(0, R0) + Array.from({ length: M }, (_, i) => ` Q${q((i + .5) * step, R0 + 34)} ${q((i + 1) * step, R0)}`).join('') + ' Z';
      const RAIL = 'M-100,44 H600 V100 H-100 Z', POST = x => `M${x - 24},22 H${x + 24} V124 H${x - 24} Z`, BALLS = [-108, 608];
      const yr = (dx, dy, f, e = '') => `<text x="${250 + dx}" y="${226 + dy}" font-family="${FY}" font-size="132" fill="${f}" text-anchor="middle" textLength="282" lengthAdjust="spacingAndGlyphs"${e}>2003</text>`;
      const sil = (c, w) => p(HEM, c, w, c) + p(RAIL, c, w, c) + BALLS.map(x => p(POST(x), c, w, c) + `<circle cx="${x}" cy="4" r="24" fill="${c}" stroke="${c}" stroke-width="${w}"/>`).join('');
      const word = 'WORLD SERIES', wd = { W: 1.4, I: .56, ' ': .5, O: 1.08, R: 1.06, L: .92, D: 1.06, S: .9, E: .96 }, tot = [...word].reduce((s, c) => s + wd[c], 0), SP = 146, RB = 268;
      const arc = (dr, f, e = '') => { let a = 90 - SP / 2; return [...word].map(c => { const w = wd[c] / tot * SP, m = a + w / 2; a += w; if (c === ' ') return ''; const [x, y] = at(m, RB + dr); return `<text transform="translate(${n(x)} ${n(y)}) rotate(${n(90 - m)})" x="0" y="0" font-family="${FN}" font-size="76" fill="${f}" text-anchor="middle" textLength="${n(w * Math.PI / 180 * 240 * .93)}" lengthAdjust="spacingAndGlyphs"${e}>${c}</text>`; }).join(''); };
      const rim = r => 'M' + Array.from({ length: M * 2 + 1 }, (_, i) => q(i * step / 2, ring(r, i))).join(' L');
      return `<defs><linearGradient id="ws03g" x1="0" y1="0" x2="0" y2="1"><stop offset=".12" stop-color="${YH}"/><stop offset=".45" stop-color="${YL}"/><stop offset=".56" stop-color="${Y}"/><stop offset=".9" stop-color="${YL}"/></linearGradient></defs>`
        + '<rect data-edge="" x="-156" y="-42" width="812" height="516" fill="none"/>' + sil(K, 46) + sil(C, 31) + sil(K, 13)
        + `<clipPath id="ws03h"><path d="${HEM}"/></clipPath><g clip-path="url(#ws03h)">`
        + faces(i => face(i, 288, 380, i < M ? (i % 2 ? RD : R) : (i % 2 ? GD : G))) + faces(i => i % 2 ? '' : p(`M${q(i * step / 2 + .6, 300)} L${q(i * step / 2 + .6, 380)} L${q(i * step / 2 + 2, 380)} L${q(i * step / 2 + 1.6, 300)} Z`, i < M ? RL : GL))
        + faces(i => face(i, 192, 288, i % 2 ? CD : C)) + faces(i => face(i, 0, 192, i % 2 ? K : N)) + faces(i => i % 2 ? '' : ln(`M${q(i * step / 2 + .8, 60)} L${q(i * step / 2 + .8, 188)}`, NL, 3))
        + [192, 288].map(r => ln(rim(r), K, 13) + ln(rim(r), Y, 5.5)).join('')
        + p('M-100,90 H600 V120 H-100 Z', K, 0, 'none', ' opacity=".45"') + '</g>' + p(HEM, 'none', 10, K)
        + arc(0, N, h(N, 4))
        // the rail
        + p(RAIL, N, 11, K) + p('M-100,50 H600 V64 H-100 Z', NH) + p('M-100,82 H600 V95 H-100 Z', K) + p('M196,38 H304 L296,106 H204 Z', Y, 10, K) + p('M206,44 H294 L292,58 H208 Z', YH) + ln('M226,50 L230,100 M250,50 V100 M274,50 L270,100', YD, 6)
        + BALLS.map(x => p(POST(x), Y, 11, K) + p(`M${x - 17},30 H${x - 5} V117 H${x - 17} Z`, YH) + `<circle cx="${x}" cy="4" r="23" fill="${Y}" stroke="${K}" stroke-width="11"/><circle cx="${x - 7}" cy="-4" r="7" fill="${YH}"/>`).join('')
        + yr(5, 9, K, h(K, 22)) + yr(0, 0, K, h(K, 22)) + yr(0, 5, YD, h(YD, 3)) + yr(0, 0, 'url(#ws03g)'); } };
  // 2004: the moon in eclipse for the O of WORLD
  out['ws_2004.png'] = { colors: [N, R, G, S],
    about: "The O is the moon, and it is in trouble. On the night of October 27, 2004 the full moon passes through the shadow of the earth and turns the color of copper for about 80 minutes. All of North and South America can see the whole of it, and so can most of Europe and Africa, late in the night or before dawn. It falls right in the baseball season's last weeks, so the league put it on the logo. This moon has seams. The World is in green and the Series in the red of the Americas, as always. Seoul, Tokyo and Sydney will have to take everybody's word for it. No club or city appears on it.",
    svg: () => { const n = v => (+v).toFixed(1), K = '#0A1226', NL = '#2B4178', YH = '#FFF6D2', YL = '#F7D774', Y = '#DDA32E', YD = '#9C6411', RL = '#F0566A', RD = '#8A0B20', GL = '#35A873', GD = '#083D29', MC = '#FBF3DC', MS = '#E2D3AC', MD = '#C3AE80', FN = 'Elephant, Rockwell Extra Bold, serif';
      const p = (d, f, w = 0, s = 'none', e = '') => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${e}/>`, ln = (d, c, w, e = '') => p(d, 'none', w, c, e), h = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
      const ci = (x, y, r, f, w = 0, s = 'none', e = '') => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"${e}/>`;
      const X = 196, Y0 = 170, RR = 158;
      // everything but the moon leans uphill
      const L = [['W', -98, 262, 226, 214], ['RLD', 516, 262, 356, 214], ['SERIES', 246, 452, 846, 222]], YR = [500, 74, 250, 104];
      const T = ([t, x, y, w, s], f, dx = 0, dy = 0, e = '') => `<text x="${x + dx}" y="${y + dy}" font-family="${FN}" font-size="${s}" fill="${f}" text-anchor="middle" textLength="${w}" lengthAdjust="spacingAndGlyphs"${e}>${t}</text>`;
      const lean = s => `<g transform="matrix(1 -.1 0 1 0 25)">${s}</g>`, all = [...L, ['2004', ...YR]];
      const sil = (c, w) => lean(all.map(t => T(t, c, 0, 0, h(c, w)) + T(t, c, 7, 12, h(c, w))).join('')) + ci(X, Y0, RR, c, w, c);
      const word = (t, id, d, hi) => T(t, K, 7, 12, h(K, 20)) + T(t, K, 0, 0, h(K, 20)) + T(t, d, 5, 9, h(d, 5)) + T(t, d, 2.5, 4.5, h(d, 5)) + T(t, hi, 0, 0, h(hi, 8)) + T(t, `url(#${id})`);
      // seams: two arcs with their stitches
      const seam = (cx, a0, a1, r, lean2) => { let d = ''; for (let a = a0; a <= a1; a += 7.5) { const t = a * Math.PI / 180, x = cx + r * Math.cos(t), y = Y0 + r * Math.sin(t), u = [Math.cos(t), Math.sin(t)], v = [-u[1], u[0]]; for (const k of [-1, 1]) d += `M${n(x)},${n(y)} L${n(x + u[0] * 11 * k + v[0] * 7 * lean2)},${n(y + u[1] * 11 * k + v[1] * 7 * lean2)} `; } return d; };
      const SC = `M${X - 104},${Y0 - 134} Q${X - 22},${Y0} ${X - 104},${Y0 + 134} M${X + 104},${Y0 - 134} Q${X + 22},${Y0} ${X + 104},${Y0 + 134}`;
      const st = seam(X - 196, -44, 44, 133, 1) + seam(X + 196, 136, 224, 133, -1);
      const MARE = [[-70, -70, 40, 30], [-10, -96, 46, 26], [-96, 10, 30, 44], [20, -20, 34, 28], [66, -58, 28, 34], [-30, 62, 44, 30], [58, 58, 24, 18]];
      const cr = [[-46, 108, 13], [96, 6, 11], [20, 116, 9], [-122, -44, 9], [118, 62, 8], [40, -122, 9]];
      const seas = (f, e) => MARE.map(([x, y, a, b]) => `<ellipse cx="${X + x}" cy="${Y0 + y}" rx="${a}" ry="${b}" fill="${f}"${e}/>`).join('');
      const seamsIn = (c, w) => `<path d="${st}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>` + ln(`M${n(X - 196 + 133 * Math.cos(.77))},${n(Y0 - 133 * Math.sin(.77))} A133,133 0 0 1 ${n(X - 196 + 133 * Math.cos(.77))},${n(Y0 + 133 * Math.sin(.77))} M${n(X + 196 - 133 * Math.cos(.77))},${n(Y0 - 133 * Math.sin(.77))} A133,133 0 0 0 ${n(X + 196 - 133 * Math.cos(.77))},${n(Y0 + 133 * Math.sin(.77))}`, c, w * .7);
      return `<defs><linearGradient id="ws04g" x1="0" y1="0" x2="0" y2="1"><stop offset=".3" stop-color="${GL}"/><stop offset=".56" stop-color="${G}"/><stop offset=".85" stop-color="${GD}"/></linearGradient><linearGradient id="ws04r" x1="0" y1="0" x2="0" y2="1"><stop offset=".3" stop-color="${RL}"/><stop offset=".56" stop-color="${R}"/><stop offset=".85" stop-color="${RD}"/></linearGradient><linearGradient id="ws04y" x1="0" y1="0" x2="0" y2="1"><stop offset=".3" stop-color="${YH}"/><stop offset=".55" stop-color="${YL}"/><stop offset=".62" stop-color="${Y}"/><stop offset=".85" stop-color="${YL}"/></linearGradient>`
        + `<radialGradient id="ws04m" gradientUnits="userSpaceOnUse" cx="${X + 150}" cy="${Y0 - 40}" r="330"><stop offset="0" stop-color="#5A1A12"/><stop offset=".45" stop-color="#A33A1C"/><stop offset=".8" stop-color="#E07B38"/><stop offset="1" stop-color="#F6B062"/></radialGradient><clipPath id="ws04c"><circle cx="${X}" cy="${Y0}" r="${RR}"/></clipPath><clipPath id="ws04s"><circle cx="${X + 116}" cy="${Y0 - 34}" r="214"/></clipPath></defs>`
        + `<rect data-edge="" x="-228" y="-48" width="950" height="560" fill="none"/>` + sil(K, 50) + sil(C, 34) + sil(K, 16)
        + lean(word(L[0], 'ws04g', GD, C) + word(L[1], 'ws04g', GD, C) + word(['2004', ...YR], 'ws04y', YD, YH))
        + ci(X, Y0, RR, MC, 24, K) + `<g clip-path="url(#ws04c)">` + ci(X, Y0, RR, MC) + seas(MS, '') + cr.map(([x, y, r]) => ci(X + x, Y0 + y, r, MS, 3, MD)).join('') + seamsIn(MD, 5)
        + `<g clip-path="url(#ws04s)">` + ci(X, Y0, RR, 'url(#ws04m)') + seas('#5A1A12', ' opacity=".28"') + cr.map(([x, y, r]) => ci(X + x, Y0 + y, r, '#5A1A12', 3, '#F6B062', ' opacity=".35"')).join('') + seamsIn('#FFD9A0', 6) + '</g>'
        + ci(X + 116, Y0 - 34, 214, 'none', 5, '#FFE2AE') + ci(X, Y0, RR - 5, 'none', 5, '#FFFFFF', ' opacity=".35"') + '</g>'
        + lean(word(L[2], 'ws04r', RD, C)); } };
  // 2005: two pennants, one for each side of the league
  out['ws_2005.png'] = { colors: [N, R, G, S],
    about: "In baseball you don't win a league, you win its pennant. There are two of them, and in October they fly at each other: the World's in green, the Americas' in red, the colors these logos have long given them. Both are felt, with letters cut from cream felt and stitched down, like the ones people brought home from the ballpark to pin above the bed. By the end of the series one of the two clubs has something better to hang up. The other still has its pennant, which is more than any of the rest got. No club or city appears on it.",
    svg: () => { const n = v => (+v).toFixed(1), K = '#0A1226', GL = '#2B8F63', GH = '#6CC79B', GD = '#083D29', RL = '#E23A52', RH = '#F78E98', RD = '#8A0B20', C = '#FFF8E6', CS = '#C9B98F', Y = '#E0A93A', YL = '#F9DB86', YH = '#FFF4CC', YD = '#93600F';
      const p = (d, f, w = 0, s = 'none', e = '') => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${e}/>`, ln = (d, c, w, e = '') => p(d, 'none', w, c, e), h = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
      const ci = (x, y, r, f, w = 0, s = 'none') => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
      // the outlines of eight letters, so that they can be bent with the cloth: [width, [contours of x y on-curve]]
      const LET = { W: [1040, ['454 493 1,439 527 1,426 557 0,407 567 1,372 585 0,372 614 1,372 676 0,559 676 1,653 676 0,702 661 1,718 656 0,738 632 0,738 618 1,738 606 0,729 593 0,708 575 1,696 564 0,696 553 1,696 536 0,714 497 1,742 437 1,761 396 0,777 375 0,788 375 1,799 375 0,815 400 0,828 437 1,851 505 1,861 535 0,861 549 1,861 569 0,840 575 1,799 588 0,799 622 1,799 651 0,863 677 0,936 677 1,983 677 0,1009 666 1,1046 651 0,1046 619 1,1046 605 0,1033 584 0,1013 567 1,1000 556 0,985 531 0,971 491 1,885 264 1,821 105 0,795 45 0,781 21 1,770 3 0,744 -11 0,722 -11 1,692 -11 0,657 15 0,645 44 1,548 273 1,540 292 0,532 302 0,525 302 1,515 302 0,500 278 0,480 227 1,414 62 1,395 17 0,361 -12 0,327 -12 1,296 -12 0,261 18 0,246 55 1,66 514 1,55 542 0,47 553 0,25 564 1,0 577 0,0 607 1,0 676 0,171 676 1,258 676 0,297 664 1,335 652 0,335 616 1,335 604 0,331 594 0,319 577 1,313 567 0,313 554 1,313 529 0,346 452 1,366 405 1,378 376 0,387 364 0,395 364 1,414 364 0,434 418 1,454 474 1,456 479 0,456 483 1,456 487 0']], O: [778, ['395 680 1,520 680 0,614 608 1,677 559 0,717 480 1,755 402 0,755 324 1,755 209 0,679 118 1,615 41 0,511 7 1,447 -13 0,382 -13 1,298 -13 0,221 22 1,127 64 0,75 150 1,23 233 0,23 333 1,23 450 0,89 539 1,148 618 0,247 655 1,313 680 0', '348 540 1,307 540 0,283 503 1,265 476 0,265 438 1,265 383 0,310 238 0,344 182 1,359 158 0,403 130 0,426 130 1,463 130 0,509 186 0,509 231 1,509 290 0,471 427 0,440 475 1,422 505 0,373 539 0']], R: [776, ['339 280 1,320 280 0,310 258 0,310 217 1,310 155 0,318 120 1,320 110 0,330 100 0,344 92 1,373 76 0,373 49 1,373 17 0,292 -10 0,194 -10 1,14 -10 0,14 59 1,14 70 0,24 84 0,43 97 1,65 111 0,80 150 0,83 197 1,85 232 0,85 446 1,85 514 0,72 563 0,49 574 1,28 584 0,13 601 0,13 615 1,13 633 0,41 660 0,66 666 1,87 671 0,124 671 1,140 671 0,204 667 1,216 666 0,243 666 1,287 666 0,360 671 1,406 675 0,425 675 1,529 675 0,598 625 1,659 579 0,659 499 1,659 454 0,616 380 0,579 361 1,563 354 0,563 343 1,563 329 0,587 320 1,638 301 0,686 226 0,696 148 1,701 116 0,717 97 0,748 88 1,757 85 0,770 66 0,770 55 1,770 40 0,746 9 0,728 0 1,687 -19 0,615 -19 1,520 -19 0,479 31 1,460 54 0,435 122 0,417 194 1,406 241 0,371 279 0', '311 529 1,305 416 1,305 414 0,305 411 1,305 394 0,315 382 0,331 382 1,374 382 0,413 426 0,413 475 1,413 569 0,346 569 1,327 569 0,312 552 0']], L: [633, ['333 453 1,333 229 1,333 153 0,347 131 1,363 105 0,415 105 1,470 105 0,535 154 0,547 206 1,555 238 0,581 238 1,606 238 0,639 191 0,639 154 1,639 94 0,594 25 1,580 3 0,559 -13 0,543 -13 1,435 0 1,94 0 1,60 0 0,46 8 1,26 19 0,26 42 1,26 55 0,40 68 0,65 81 1,93 94 0,101 118 1,107 138 0,107 234 1,107 279 0,104 364 1,102 445 0,102 486 1,102 525 0,89 554 0,70 560 1,38 571 0,29 578 1,13 590 0,13 606 1,13 642 0,72 660 1,123 676 0,207 676 1,302 676 0,349 667 1,409 653 0,409 614 1,409 598 0,393 582 0,362 569 1,343 561 0,333 521 0']], D: [802, ['224 0 1,189 0 1,158 0 0,120 -3 1,96 -5 0,87 -5 1,54 -5 0,13 25 0,13 50 1,13 67 0,31 86 0,52 92 1,71 97 0,85 119 0,89 150 1,93 187 0,99 399 0,99 503 1,99 544 0,86 572 0,63 580 1,29 593 0,29 624 1,29 647 0,76 674 0,117 674 1,131 674 0,149 674 1,190 672 0,209 672 1,279 672 0,367 677 1,385 678 0,413 678 1,525 678 0,590 652 1,687 614 0,735 524 1,779 445 0,779 336 1,779 281 0,747 170 0,719 129 1,663 47 0,563 14 1,504 -5 0,438 -5 1,379 -3 1,328 -2 1,269 0 0', '327 529 1,327 151 1,327 121 0,353 95 0,384 95 1,526 95 0,526 312 1,526 431 0,493 497 1,457 570 0,369 570 1,346 570 0,327 551 0']], S: [645, ['314 680 1,365 680 0,446 655 1,456 652 0,462 652 1,467 652 0,491 661 1,499 664 0,508 664 1,541 664 0,613 561 0,613 514 1,613 486 0,581 449 0,557 449 1,538 449 0,513 464 0,472 503 1,413 558 0,356 558 1,329 558 0,296 531 0,296 510 1,296 467 0,371 446 1,472 416 0,500 402 1,625 342 0,625 224 1,625 120 0,540 54 1,453 -13 0,313 -13 1,250 -13 0,112 17 0,81 37 1,58 52 0,20 157 0,20 207 1,20 231 0,30 243 1,42 259 0,61 259 1,79 259 0,96 240 1,106 229 0,145 171 1,163 144 0,241 107 0,283 107 1,319 107 0,364 134 0,364 155 1,364 175 0,329 203 0,290 215 1,220 237 0,146 274 0,115 302 1,38 370 0,38 457 1,38 500 0,78 582 0,114 611 1,196 680 0']], E: [691, ['121 667 1,372 667 1,448 667 0,518 673 0,551 683 1,561 686 0,567 686 1,592 686 0,612 658 1,644 614 0,644 551 1,644 519 0,617 482 0,594 482 1,578 482 0,560 496 0,544 519 1,523 551 0,457 573 0,382 573 1,326 573 0,313 553 1,307 542 0,305 506 0,305 432 1,305 403 0,324 389 0,366 389 1,386 389 0,405 406 0,407 428 1,411 456 0,418 477 0,428 485 1,438 494 0,452 494 1,472 494 0,486 475 1,496 460 0,510 389 0,510 350 1,510 272 0,486 223 1,473 196 0,446 196 1,430 196 0,417 213 0,414 240 1,406 295 0,349 295 1,327 295 0,311 268 0,311 230 1,311 207 0,317 134 0,321 123 1,325 108 0,365 97 0,413 97 1,486 97 0,560 134 0,583 184 1,597 212 0,619 231 0,637 231 1,657 231 0,684 196 0,684 169 1,684 140 0,654 52 0,632 18 1,621 1 0,606 -10 0,595 -10 1,585 -10 0,568 -7 1,537 -1 0,484 0 1,70 0 1,45 0 0,18 22 0,18 42 1,18 56 0,30 69 0,51 79 1,65 85 0,80 104 0,83 122 1,100 195 0,100 320 1,100 509 0,76 558 1,71 568 0,60 576 0,41 581 1,13 589 0,13 618 1,13 634 0,32 658 0,47 662 1,66 667 0']], I: [414, ['229 677 1,284 677 0,333 667 1,400 654 0,400 611 1,400 597 0,387 583 0,360 569 1,337 558 0,323 481 0,323 371 1,323 185 0,333 140 1,336 126 0,350 111 0,368 102 1,400 87 0,400 60 1,400 21 0,340 6 1,276 -10 0,183 -10 1,23 -10 0,23 51 1,23 73 0,55 92 1,79 106 0,83 132 1,92 188 0,92 368 1,92 493 0,80 528 1,73 548 0,47 564 1,27 578 0,13 595 0,13 609 1,13 630 0,54 655 0,105 665 1,166 677 0']] };
      // a pennant: u runs 0 to 1 from the pole to the point, v -1 to 1 from top to bottom; the cloth ripples as it goes
      const L = 830, H = 150, mk = (x0, y0, dir) => (u, v) => { const q = (x0 + dir * u * L + 150) / 840; return [x0 + dir * u * L, y0 + H * (1 - u) * v + 17 * Math.sin(q * 7.6) * Math.min(1, q * 3, (1 - q) * 3)]; };
      const A = mk(-150, 120, 1), B = mk(690, 290, -1), join = q => 'M' + q.map(z => z.map(n).join(',')).join(' L') + ' Z';
      const poly = (F, u0, u1, v0, v1, m = 40) => join([...Array.from({ length: m + 1 }, (_, i) => F(u0 + (u1 - u0) * i / m, v0)), ...Array.from({ length: m + 1 }, (_, i) => F(u1 - (u1 - u0) * i / m, v1))]);
      const hem = F => { const u = i => .05 + .8 * i / 50, k = i => 1 - .1 / (1 - u(i)); return join([...Array.from({ length: 51 }, (_, i) => F(u(i), -k(i))), ...Array.from({ length: 51 }, (_, i) => F(u(50 - i), k(50 - i)))]); };
      // a word from u0 to u1, every letter as tall as the cloth allows it to be there
      const word = (F, t, u0, u1, k) => { const tot = [...t].reduce((a, c) => a + LET[c][0], 0), pos = f => 1 - (1 - u0) * ((1 - u1) / (1 - u0)) ** f, res = []; let x = 0;
        for (const c of t) { for (const cs of LET[c][1]) { const q = cs.split(',').map(z => z.split(' ').map(Number)), full = q.flatMap((a, i) => { const b = q[(i + 1) % q.length]; return !a[2] && !b[2] ? [a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 1]] : [a]; }), s = full.findIndex(a => a[2]), r = [...full.slice(s), ...full.slice(0, s + 1)], pt = [r[0]];
          for (let i = 1; i < r.length; i++) { const a = r[i - 1], m = r[i][2] ? [(a[0] + r[i][0]) / 2, (a[1] + r[i][1]) / 2] : r[i], b = r[i][2] ? r[i] : r[++i]; for (let j = 1; j <= 6; j++) { const z = j / 6; pt.push([0, 1].map(d => (1 - z) ** 2 * a[d] + 2 * (1 - z) * z * m[d] + z * z * b[d])); } }
          res.push(join(pt.map(([X, V]) => F(pos((x + X) / tot), -(V - 338) / 345 * k)))); } x += LET[c][0]; } return res.join(' '); };
      const W1 = word(A, 'WORLD', .07, .72, .66), W2 = word(B, 'SERIES', .72, .06, .66);
      const yr = (f, e = '', dx = 0, dy = 0) => `<text x="${40 + dx}" y="${460 + dy}" font-family="Cooper Black, serif" font-size="132" fill="${f}" text-anchor="middle" textLength="310" lengthAdjust="spacingAndGlyphs"${e}>2005</text>`;
      const PA = poly(A, 0, 1, -1, 1), PB = poly(B, 0, 1, -1, 1), PO = [[-160, -58, 292], [700, 112, 462]];
      const GAP = join([...Array.from({ length: 41 }, (_, i) => A(i / 40, 1)), ...Array.from({ length: 41 }, (_, i) => B(i / 40, -1))]);
      const sil = (c, w) => p(GAP, c, w, c) + p(PA, c, w, c) + p(PB, c, w, c) + PO.map(([x, a, b]) => ln(`M${x},${a} V${b}`, c, w + 22) + ci(x, a - 8, 20, c, w, c)).join('') + yr(c, h(c, w + 8));
      const cloth = (id, d, F, m, l, hi, dk) => p(d, m, 10, K) + `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">`
        // folds: light on each rise, dark in each fall
        + [[.07, .2, dk], [.3, .46, l], [.6, .74, dk], [.84, .96, l]].map(([a, b, c]) => p(poly(F, a, b, -1.1, 1.1), c, 0, 'none', ' opacity=".55"')).join('')
        // the nap of the felt
        + Array.from({ length: 130 }, (_, i) => { const u = (i * .6180339) % 1, v = ((i * .7548776) % 1) * 2 - 1; return ln(`M${F(u, v).map(n)} L${F(u + .008, v + .05).map(n)}`, i % 2 ? hi : dk, 2.2, ' opacity=".5"'); }).join('') + '</g>'
        + ln(hem(F), hi, 5, ' stroke-dasharray="15 11"') + p(poly(F, 0, .035, -1, 1), Y, 8, K) + p(poly(F, .005, .014, -.96, .96), YH) + ln(d, K, 9);
      const lett = d => p(d, K, 17, K, ' transform="translate(3 6)"') + p(d, K, 17, K) + p(d, CS, 0, 'none', ' transform="translate(2.5 4)"') + p(d, C);
      return `<defs><linearGradient id="ws05y" x1="0" y1="0" x2="0" y2="1"><stop offset=".25" stop-color="${YH}"/><stop offset=".55" stop-color="${YL}"/><stop offset=".66" stop-color="${Y}"/><stop offset=".9" stop-color="${YL}"/></linearGradient></defs>`
        + `<rect data-edge="" x="-206" y="-112" width="952" height="624" fill="none"/>` + sil(K, 50) + sil(C, 34) + sil(K, 16)
        + PO.map(([x, a, b]) => ln(`M${x},${a} V${b}`, K, 28) + ln(`M${x},${a} V${b}`, Y, 14) + ln(`M${x - 3},${a} V${b}`, YH, 4) + ci(x, a - 8, 18, YL, 8, K) + ci(x - 5, a - 13, 5, YH)).join('')
        + cloth('ws05a', PA, A, G, GL, GH, GD) + cloth('ws05b', PB, B, R, RL, RH, RD) + lett(W1) + lett(W2)
        + yr(K, h(K, 26), 5, 8) + yr(K, h(K, 26)) + yr(YD, h(YD, 4), 3, 5) + yr('url(#ws05y)'); } };
  // 2006: a fielder's glove, half in each color, laced together
  out['ws_2006.png'] = { colors: [N, R, G, S],
    about: "In October it all comes down to who catches the ball. The 2006 logo is a fielder's glove, open and waiting, with the name of the series stamped in the pocket where a glove maker puts his. The red half is for the Americas and the green half for the World, and one gold lace holds them together. The first players caught barehanded, and the early gloves were not much more than padding. The big change came in 1920, when a glove suggested by the pitcher Bill Doak went on sale with a web laced between the thumb and the first finger, and a real pocket. There is no ball in this one yet. No club or city appears on it.",
    svg: () => { const n = v => (+v).toFixed(1), K = '#0A1226', RL = '#EB4D62', RH = '#F9A3AC', RD = '#8A0B20', GL = '#2F9468', GH = '#83CFA8', GD = '#083D29', C = '#FFF8E6', Y = '#E0A93A', YL = '#F9DB86', YH = '#FFF4CC', YD = '#93600F', NL = '#2B4178', FN = 'Magneto, Brush Script MT, cursive';
      const p = (d, f, w = 0, s = 'none', e = '') => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${e}/>`, ln = (d, c, w, e = '') => p(d, 'none', w, c, e), h = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
      // fingers: center lines, drawn as fat rounded strokes [path, width, color set, dx toward the light]
      const RS = [R, RL, RH, RD], GS = [G, GL, GH, GD];
      const F = [['M116,446 C70,384 24,300 8,190', 104, RS], ['M482,420 C492,320 492,250 488,176', 96, GS], ['M190,380 C184,260 180,160 178,74', 102, RS], ['M396,380 C400,260 398,160 392,70', 100, GS], ['M290,380 C290,240 288,130 286,34', 104, GS]];
      const PALM = 'M62,410 C60,350 100,316 150,300 H440 C500,310 524,356 516,430 C506,520 450,590 376,604 H168 C104,590 64,510 62,410 Z';
      const WEB = 'M-10,166 C20,96 90,52 160,44 L190,250 C170,290 120,330 78,344 Z';
      const STRAP = 'M122,546 Q272,584 424,546 L416,640 Q272,678 134,640 Z';
      const sil = (c, w) => F.map(([d, k]) => ln(d, c, k + w)).join('') + [PALM, WEB, STRAP].map(d => p(d, c, w, c)).join('');
      const fing = ([d, k, [m, l, hi, dk]]) => ln(d, K, k + 9) + ln(d, dk, k - 9) + `<g transform="translate(-4 -4)">${ln(d, m, k - 19)}</g><g transform="translate(-9 -7)">${ln(d, l, k - 44)}${ln(d, m, k - 56)}</g>` + `<g transform="translate(${k / 2 - 15} 6)">${ln(d, hi, 3.2, ' stroke-dasharray="9 8" opacity=".8"')}</g><g transform="translate(${15 - k / 2} 6)">${ln(d, hi, 3.2, ' stroke-dasharray="9 8" opacity=".8"')}</g>`;
      const lace = (d, w = 11) => ln(d, K, w + 9) + ln(d, Y, w) + ln(d, YL, w * .4);
      const word = (t, id, w, s) => { const T = (f, e = '', dx = 0, dy = 0) => `<g transform="translate(${dx} ${dy})"><text font-family="${FN}" font-weight="700" font-size="${s}" fill="${f}" text-anchor="middle"${e}><textPath href="#${id}" startOffset="50%" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text></g>`; return T(K, h(K, 24), 4, 7) + T(K, h(K, 24)) + T(YD, h(YD, 4), 3, 5) + T(C, h(C, 3)); };
      const yr = (f, e = '', dx = 0, dy = 0) => `<text x="${274 + dx}" y="${641 + dy}" font-family="Bernard MT Condensed, serif" font-size="84" fill="${f}" text-anchor="middle" textLength="196" lengthAdjust="spacingAndGlyphs"${e}>2006</text>`;
            return `<defs><path id="ws06a" d="M44,432 Q284,372 520,414"/><path id="ws06b" d="M66,528 Q286,484 510,516"/><radialGradient id="ws06p" gradientUnits="userSpaceOnUse" cx="250" cy="400" r="230"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><linearGradient id="ws06f" x1="0" y1="0" x2="0" y2="1"><stop offset=".12" stop-color="#000"/><stop offset=".4" stop-color="#fff"/></linearGradient><clipPath id="ws06c"><path d="${PALM}"/></clipPath><clipPath id="ws06w"><path d="${WEB}"/></clipPath></defs>`
        + `<rect data-edge="" x="-70" y="-44" width="634" height="732" fill="none"/>` + sil(K, 54) + sil(C, 38) + sil(K, 20)
        // the web: crossbars and uprights of leather, laced
        + p(WEB, K, 9, K) + `<g clip-path="url(#ws06w)">` + [0, 1, 2].map(i => { const d = `M${22 + i * 44},${86 - i * 22} C${40 + i * 38},170 ${66 + i * 32},260 ${92 + i * 28},350`; return ln(d, RD, 30) + ln(d, R, 22) + ln(d, RL, 7); }).join('') + [[-20, 176, 176, 104], [-6, 246, 190, 170]].map(([a, b, c, d]) => lace(`M${a},${b} Q${(a + c) / 2},${(b + d) / 2 - 26} ${c},${d}`, 10)).join('') + ln('M-14,176 C20,108 86,62 170,54', K, 52) + ln('M-14,172 C20,104 86,58 170,50', RD, 40) + ln('M-14,166 C20,98 86,52 170,44', R, 28) + ln('M-12,158 C22,92 86,46 170,38', RH, 5) + '</g>' + p(WEB, 'none', 9, K)
        + F.map(fing).join('')
        // the lace through the fingertips
        + [[233, 118], [340, 124], [442, 196]].flatMap(([x, y]) => [0, 19, 58, 77].map(d => lace(`M${x - 25},${y + d + 5} L${x + 25},${y + d - 5}`, 8))).join('')
        // the palm grows out of the fingers: it fades in over them, with no edge along the top
        + `<mask id="ws06m"><rect x="0" y="280" width="600" height="340" fill="url(#ws06f)"/></mask>` + p('M62,410 C64,500 104,590 168,604 H376 C450,590 506,520 516,430', 'none', 18, K) + `<g mask="url(#ws06m)"><g clip-path="url(#ws06c)">` + p('M40,260 H240 C226,360 230,480 250,620 H40 Z', R) + p('M240,260 H540 V620 H250 C230,480 226,360 240,260 Z', G) + p('M62,410 C60,350 100,316 150,300 L170,306 C110,330 90,370 92,430 C96,500 124,560 170,604 H120 L50,520 Z', RL, 0, 'none', ' opacity=".45"') + p('M440,290 C500,310 524,356 516,430 C506,520 450,590 376,604 L340,604 C420,580 466,500 474,430 C480,370 460,330 420,310 Z', GD, 0, 'none', ' opacity=".6"')
        + `<rect x="40" y="260" width="490" height="360" fill="url(#ws06p)"/>` + ln('M88,424 C92,500 122,560 164,588', RH, 3.5, ' stroke-dasharray="10 9"') + ln('M490,424 C482,500 440,566 386,588', GH, 3.5, ' stroke-dasharray="10 9"') + '</g></g>'
        + ln('M238,240 C240,280 238,310 232,346 M342,240 C340,280 344,310 350,342 M444,300 C445,312 448,326 456,344 M84,330 C96,360 100,372 118,392', K, 7)
        + word('World', 'ws06a', 372, 118) + word('Series', 'ws06b', 386, 118)
        + p(STRAP, N, 10, K) + ln('M136,562 Q272,596 410,562 M146,628 Q272,664 404,628', NL, 6)
        + yr(K, h(K, 20), 3, 5) + yr(K, h(K, 20)) + yr(YD, '', 3, 4) + yr('url(#ws06y)').replace('url(#ws06y)', YL); } };
  // 2007: a ballpark from straight above, one half of the outfield in each color
  out['ws_2007.png'] = { colors: [N, R, G, S],
    about: "The 2007 logo looks down on the ballpark from straight above on a full night: every seat taken, the lights on, and the name of the series mown across the outfield. The line up the middle, from home plate over second base to the deepest part of center field, is where the two leagues meet, with the Americas' red on one side and the World's green on the other. The infield is the same in every ballpark, 90 feet from base to base. The outfield never was, and each park bends its fence to suit itself, so this one belongs to no city in particular. No club appears on it.",
    svg: () => { const n = v => (+v).toFixed(1), K = '#0A1226', RL = '#E04358', RD = '#970D24', RH = '#F9A3AC', GL = '#1F7D53', GD = '#07402A', GH = '#83CFA8', C = '#FFF8E6', Y = '#E0A93A', YL = '#F9DB86', YH = '#FFF4CC', YD = '#93600F', NL = '#33497A', NH = '#8FA3CC', D = '#C98A4B', DL = '#E3AE72', DD = '#8E5626', FN = 'Franklin Gothic Heavy, Impact, sans-serif';
      const p = (d, f, w = 0, s = 'none', e = '') => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${e}/>`, ln = (d, c, w, e = '') => p(d, 'none', w, c, e), h = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
      const HX = 250, HY = 540, at = (deg, r) => [HX + r * Math.sin(deg * Math.PI / 180), HY - r * Math.cos(deg * Math.PI / 180)], q = a => a.map(n).join(',');
      const fence = a => 408 + 92 * Math.pow(Math.cos(a * Math.PI / 90), 1);
      const pts = Array.from({ length: 37 }, (_, i) => -45 + i * 2.5);
      const FAN = `M${HX},${HY} L` + pts.map(a => q(at(a, fence(a)))).join(' L') + ' Z', SKIRT = `M${HX},${HY + 14} L` + pts.map(a => q(at(a, fence(a)))).join(' L') + ' Z';
      // a row of seats o units outside the wall: along the outfield, down both lines and round behind the plate
      const row = o => { const c = o * Math.SQRT1_2, a = at(-45, 408), b = at(45, 408); return 'M' + pts.map(d => q(at(d, fence(d) + o))).join(' L') + ` M${n(a[0] - c)},${n(a[1] + c)} L${n(HX - c)},${n(HY + 14 + c)} A${o},${o} 0 0 0 ${n(HX + c)},${n(HY + 14 + c)} L${n(b[0] + c)},${n(b[1] + c)}`; };
      const rows = [[53, C], [39, RH], [25, C]];
      const tower = (a, r) => { const [x, y] = at(a, r); return [x, y, a]; }, TW = [tower(-24, 594), tower(24, 594), tower(-51, 488), tower(51, 488)];
      const lamp = ([x, y, a]) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${a})">`, BANK = 'M-54,-28 H54 V22 H-54 Z';
      const sil = (c, w) => ln(SKIRT, c, 128 + w) + TW.map(t => lamp(t) + p(BANK, c, w, c) + '</g>').join('');
      const arc = (r, a = 45) => `M${q(at(-a, r))} A${r},${r} 0 0 1 ${q(at(a, r))}`;
      const half = (id, x, m, l, k) => `<g clip-path="url(#${id})">` + p(`M${x},-60 h400 V640 h-400 Z`, m) + [0, 1, 2, 3, 4, 5, 6, 7].map(i => ln(arc(276 + i * 34, 60), i % 2 ? l : m, 34)).join('') + '</g>';
      const word = (t, id, w, s, c) => { const T = (f, e = '', dx = 0, dy = 0) => `<g transform="translate(${dx} ${dy})"><text font-family="${FN}" font-size="${s}" fill="${f}" text-anchor="middle"${e}><textPath href="#${id}" startOffset="50%" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text></g>`; return T(K, h(K, 20), 0, 7) + T(K, h(K, 20)) + T(C); };
      const yr = (f, e = '', dx = 0, dy = 0) => `<text x="${250 + dx}" y="${452 + dy}" font-family="${FN}" font-size="112" fill="${f}" text-anchor="middle" textLength="212" lengthAdjust="spacingAndGlyphs"${e}>2007</text>`;
      const base = (x, y) => p(`M${x},${y - 15} l15,15 l-15,15 l-15,-15 Z`, C, 6, K);
      return `<defs><clipPath id="ws07f"><path d="${FAN}"/></clipPath><clipPath id="ws07l"><path d="M-200,-60 H250 V640 H-200 Z"/></clipPath><clipPath id="ws07r"><path d="M250,-60 H700 V640 H250 Z"/></clipPath><path id="ws07a" d="${arc(372, 50)}"/><path id="ws07b" d="${arc(263, 60)}"/><linearGradient id="ws07y" x1="0" y1="0" x2="0" y2="1"><stop offset=".2" stop-color="${YH}"/><stop offset=".6" stop-color="${YL}"/><stop offset=".95" stop-color="${Y}"/></linearGradient></defs>`
        + `<rect data-edge="" x="-204" y="-94" width="908" height="746" fill="none"/>` + sil(K, 48) + sil(C, 32) + sil(K, 14)
        // the lights
        + TW.map(t => lamp(t) + p(BANK, N, 8, K) + [0, 1].map(j => [0, 1, 2, 3].map(i => `<circle cx="${-37 + i * 24.6}" cy="${-13 + j * 21}" r="9" fill="${YH}" stroke="${Y}" stroke-width="3.5"/>`).join('')).join('') + '</g>').join('')
        // the stands, packed: rings of seats
        + ln(SKIRT, N, 128) + [[118, NL], [98, N], [88, NL], [70, N], [60, NL], [42, N], [32, NL]].map(([w, c]) => ln(SKIRT, c, w)).join('') + rows.map(([o, c]) => ln(row(o), c, 10, ' stroke-dasharray=".1 15.5"')).join('')
        // the field
        + p(FAN, G, 14, K) + `<g clip-path="url(#ws07f)">` + half('ws07l', -150, R, RL, RD) + half('ws07r', 250, G, GL, GD) + ln(FAN, D, 34) + ln(FAN, DL, 6)
        + ln('M250,540 V0', C, 5) + p(`M${HX},${HY} L${q(at(-50, 236))} A236,236 0 0 1 ${q(at(50, 236))} Z`, D, 7, K) + ln(arc(226), DL, 5) + '</g>'
        + p('M250,516 L142,408 L250,300 V516 Z', R, 6, K) + p('M250,516 L358,408 L250,300 V516 Z', G, 6, K) + ln(`M${HX},${HY} L${q(at(-45, 392))} M${HX},${HY} L${q(at(45, 392))}`, C, 6)
        + word('WORLD', 'ws07a', 470, 108) + word('SERIES', 'ws07b', 372, 92)
        + base(124, 412) + base(376, 412)
        + yr(K, h(K, 26), 3, 6) + yr(K, h(K, 26)) + yr(YD, '', 3, 5) + yr('url(#ws07y)')
        + p('M233,524 H267 V541 L250,558 L233,541 Z', C, 7, K); } };
  // 2008: a catcher's mask, with the name of the series worked into the bars of the cage
  out['ws_2008.png'] = { colors: [N, R, G, S],
    about: "Read it through the bars. The 2008 logo is a catcher's mask, padded in the Americas' red on one side and the World's green on the other, and the lower bars of the cage are the name of the series. The mask is an old idea in a game of old ideas. Fred Thayer of the Harvard club had one made, James Tyng wore it behind the plate in April 1877, and Thayer took out the patent in February 1878. The catcher is the one player in the field who faces the other way and sees the whole series coming. No club appears on it.",
    svg: () => { const n = v => (+v).toFixed(1), K = '#0A1226', RL = '#E04358', RD = '#8E0C22', RH = '#F9A3AC', GL = '#1F7D53', GD = '#063A25', GH = '#83CFA8', C = '#FFF8E6', Y = '#E0A93A', YL = '#F9DB86', YH = '#FFF4CC', YD = '#8A5A0E', NL = '#33497A', FN = 'Gill Sans Ultra Bold, Arial Black, sans-serif';
      const p = (d, f, w = 0, s = 'none', e = '') => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${e}/>`, ln = (d, c, w, e = '') => p(d, 'none', w, c, e), h = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
      const mir = s => s + `<g transform="matrix(-1 0 0 1 500 0)">${s}</g>`;
      // the pads, the hole in them, and the guard that hangs under the chin
      const PAD = 'M250,-20 C340,-20 424,2 452,62 C474,112 478,196 462,268 C446,346 402,414 344,432 Q250,452 156,432 C98,414 54,346 38,268 C22,196 26,112 48,62 C76,2 160,-20 250,-20 Z';
      const HOLE = 'M250,86 C320,86 380,92 396,112 C414,150 416,210 404,262 C394,326 368,376 328,390 Q250,404 172,390 C132,376 106,326 96,262 C84,210 86,150 104,112 C120,92 180,86 250,86 Z';
      const THR = 'M150,470 H350 L340,560 Q250,590 160,560 Z', EAR = 'M60,84 L2,62 Q-12,58 -14,72 L-20,128 Q-20,142 -8,146 L50,166 Z';
      const sil = (c, w) => p(PAD, c, w, c) + p(THR, c, w, c) + mir(p(EAR, c, w, c)) + ln('M178,440 V480 M322,440 V480', c, 22 + w);
      const bar = (d, w = 15) => ln(d, K, w + 9) + ln(d, YD, w) + `<g transform="translate(0 -1.5)">${ln(d, Y, w - 4)}</g><g transform="translate(0 -3)">${ln(d, YH, w * .28)}</g>`;
      const word = (y, s, w, t) => { const T = (f, e = '', dy = 0) => `<text x="250" y="${y + dy}" font-family="${FN}" font-size="${s}" fill="${f}" text-anchor="middle" textLength="${w}" lengthAdjust="spacingAndGlyphs"${e}>${t}</text>`; return T(K, h(K, 13), 4) + T(YD, h(YD, 2), 4) + T(C); };
      const half = (x, m, l, d, hi) => `<g clip-path="url(#ws08${x ? 'r' : 'l'})">` + p(PAD, m) + ln('M250,-6 C160,-6 90,14 66,66 C46,112 42,190 56,262 C70,330 108,398 160,416 Q250,434 250,434 C392,398 430,330 444,262 C458,190 454,112 434,66 C410,14 340,-6 250,-6', l, 22) + ln(HOLE, d, 40) + '</g>';
      return `<defs><clipPath id="ws08l"><path d="M-60,-60 H250 V640 H-60 Z"/></clipPath><clipPath id="ws08r"><path d="M250,-60 H560 V640 H250 Z"/></clipPath><clipPath id="ws08p"><path d="${PAD}"/></clipPath><radialGradient id="ws08h" gradientUnits="userSpaceOnUse" cx="250" cy="150" r="260"><stop offset="0" stop-color="${NL}"/><stop offset=".6" stop-color="${N}"/><stop offset="1" stop-color="${K}"/></radialGradient></defs>`
        + `<rect data-edge="" x="-40" y="-48" width="580" height="656" fill="none"/>` + sil(K, 52) + sil(C, 36) + sil(K, 16)
        // strap tabs and the hanging guard
        + p(EAR, RD, 8, K) + ln('M6,84 L0,124', S, 8) + `<g transform="matrix(-1 0 0 1 500 0)">` + p(EAR, GD, 8, K) + ln('M6,84 L0,124', S, 8) + '</g>'
        + bar('M178,436 V484') + bar('M322,436 V484')
        + p(THR, N, 9, K) + ln('M164,484 H336 M172,548 Q250,572 328,548', NL, 6)
        // the pads: stuffed leather, stitched into channels
        + half(0, R, RL, RD) + half(1, G, GL, GD) + `<g clip-path="url(#ws08p)">` + ln('M250,-30 V110 M250,360 V460', K, 8) + mir(ln('M176,-30 L188,96 M106,-8 L134,98 M74,360 L136,324 M160,440 L186,368', K, 6)) + ln('M66,130 C62,120 74,72 88,54 M130,18 C140,10 150,8 160,6 M196,2 H236 M54,196 V236 M70,300 C76,318 84,334 92,346', RH, 6) + ln('M264,2 H304 M340,6 C352,9 362,13 370,18', GH, 6) + ln('M446,196 V236 M430,300 C424,318 416,334 408,346 M434,130 C438,120 426,72 412,54', GL, 6) + '</g>' + p(PAD, 'none', 9, K)
        // the dark behind the cage
        + p(HOLE, 'url(#ws08h)', 10, K)
        // the cage
        + mir(bar('M196,18 V92 M206,396 V424', 13)) + bar('M46,178 C90,196 160,198 250,198 S410,196 454,178') + bar('M60,284 C100,298 170,298 250,298 S400,298 440,284') + mir([[46, 178], [60, 284], [196, 18], [206, 424]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="${Y}" stroke="${K}" stroke-width="5"/><circle cx="${x - 2}" cy="${y - 3}" r="4" fill="${YH}"/>`).join('')) + bar(HOLE, 18)
        + word(282, 92, 280, 'WORLD') + word(379, 80, 224, 'SERIES')
        + `<g>` + ['k', 'g'].map(q => `<text x="250" y="${q === 'k' ? 546 : 543}" font-family="${FN}" font-size="66" fill="${q === 'k' ? YD : YL}" text-anchor="middle" textLength="156" lengthAdjust="spacingAndGlyphs"${q === 'k' ? h(K, 10) : ''}>2008</text>`).join('') + '</g>'; } };
  // 2009: a radio announcer's microphone, hung on springs in a ring that carries the name
  out['ws_2009.png'] = { colors: [N, R, G, S],
    about: "Before the pictures there was a voice. The 2009 logo is a radio announcer's microphone of the 1920s and 1930s, the kind that hung on springs in the middle of a ring, so that a knock on the stand never reached the listeners. The ring carries the name of the series, half of it in the Americas' red and half in the World's green, and the springs pull on the year from both sides. There is no club on it. Nobody listening on the first night knows how it ends.",
    svg: () => { const n = v => (+v).toFixed(1), K = '#0A1226', RL = '#E04358', RD = '#8E0C22', GL = '#1F7D53', GD = '#063A25', C = '#FFF8E6', Y = '#E0A93A', YL = '#F9DB86', YH = '#FFF4CC', YD = '#8A5A0E', NL = '#33497A', FN = 'Broadway, Impact, sans-serif', FY = 'Rockwell, Georgia, serif';
      const p = (d, f, w = 0, s = 'none', e = '') => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${e}/>`, ln = (d, c, w, e = '') => p(d, 'none', w, c, e), h = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
      const X = 250, Z = 230, at = (a, r) => [X + r * Math.cos(a * Math.PI / 180), Z + r * Math.sin(a * Math.PI / 180)], q = a => a.map(n).join(','), ci = (r, f, w = 0, s = 'none', e = '') => `<circle cx="${X}" cy="${Z}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"${e}/>`;
      const arc = (r, a, b, sw = 1) => `M${q(at(a, r))} A${r},${r} 0 0 ${sw} ${q(at(b, r))}`;
      const RO = 262, RI = 160, RM = (RO + RI) / 2, BW = RO - RI, EIGHT = [22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5];
      const FOOT = 'M208,486 H292 L300,520 H350 C366,520 374,532 376,546 L382,580 H118 L124,546 C126,532 134,520 150,520 H200 Z';
      const sil = (c, w) => ci(RO, c, w, c) + p(FOOT, c, w, c);
      // a coil spring from the ring in to the microphone
      const spring = a => { let d = ''; for (let i = 0; i <= 9; i++) { const r = 164 - i * 5.6, o = i % 2 ? 3.6 : -3.6; d += (i ? ' L' : 'M') + q(at(a + o * 160 / r, r)); } return ln(d, K, 13) + ln(d, YD, 7) + ln(d, YL, 3.6); };
      const word = (t, id, w, s) => { const T = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})"><text font-family="${FN}" font-size="${s}" fill="${f}" text-anchor="middle"${e}><textPath href="#${id}" startOffset="50%" textLength="${w}" lengthAdjust="spacing">${t}</textPath></text></g>`; return T(K, h(K, 13), 4) + T(K, h(K, 11)) + T(C); };
      const yr = (f, e = '', dy = 0) => `<text x="250" y="${255 + dy}" font-family="${FY}" font-weight="800" font-size="78" fill="${f}" text-anchor="middle" textLength="176" lengthAdjust="spacingAndGlyphs"${e}>2009</text>`;
      return `<defs><path id="ws09a" d="${arc(184, -180, 0)}"/><path id="ws09b" d="${arc(238, 180, 0, 0)}"/><clipPath id="ws09c"><circle cx="${X}" cy="${Z}" r="98"/></clipPath><radialGradient id="ws09g" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="${YH}"/><stop offset=".45" stop-color="${YL}"/><stop offset="1" stop-color="${Y}"/></radialGradient><radialGradient id="ws09h" gradientUnits="userSpaceOnUse" cx="250" cy="200" r="190"><stop offset="0" stop-color="${NL}"/><stop offset=".7" stop-color="${N}"/><stop offset="1" stop-color="${K}"/></radialGradient></defs>`
        + `<rect data-edge="" x="-38" y="-58" width="576" height="666" fill="none"/>` + sil(K, 52) + sil(C, 36) + sil(K, 16)
        // the stand
        + p(FOOT, Y, 9, K) + ln('M216,500 H284', YH, 7) + ln('M140,540 C142,534 148,532 154,532 H338', YH, 7) + ln('M126,568 H374', YD, 10)
        // the ring, half and half
        + ci(RO, Y, 9, K) + ln(arc(RO - 5, -160, -70), YH, 4)
        + ln(arc(RM, -180, 0), R, BW - 24) + ln(arc(RM, 0, 180), G, BW - 24) + ln(arc(RO - 19, -174, -6), RL, 9) + ln(arc(RI + 18, -174, -6), RD, 9) + ln(arc(RO - 19, 6, 174), GD, 9) + ln(arc(RI + 18, 6, 174), GL, 9)
        + ci(RO - 13, 'none', 5, K) + ci(RI + 13, 'none', 5, K) + ci(RI, 'url(#ws09h)', 9, K)
        + [0, 180].map(a => { const [x, y] = at(a, RM); return p(`M${n(x - 38)},${n(y)} L${n(x)},${n(y - 30)} L${n(x + 38)},${n(y)} L${n(x)},${n(y + 30)} Z`, Y, 7, K) + p(`M${n(x - 24)},${n(y - 1)} L${n(x)},${n(y - 19)} L${n(x + 24)},${n(y - 1)} Z`, YH); }).join('')
        + word('WORLD', 'ws09a', 410, 74) + word('SERIES', 'ws09b', 470, 72)
        // the springs and the microphone
        + EIGHT.map(spring).join('') + EIGHT.map(a => { const [x, y] = at(a, 160); return `<circle cx="${n(x)}" cy="${n(y)}" r="8" fill="${YL}" stroke="${K}" stroke-width="5"/>`; }).join('')
        + ci(112, YD, 9, K) + ci(107, Y) + ci(98, 'url(#ws09g)', 6, K)
        + `<g clip-path="url(#ws09c)">` + Array.from({ length: 19 }, (_, j) => Array.from({ length: 19 }, (_, i) => `<circle cx="${n(142 + i * 12 + (j % 2) * 6)}" cy="${n(134 + j * 10.6)}" r="3.6" fill="${YD}"/>`).join('')).join('') + '</g>'
        + p('M136,192 H364 L352,230 L364,268 H136 L148,230 Z', N, 9, K) + ln('M152,202 H348 M152,258 H348', NL, 5) + yr(K, h(K, 9), 4) + yr(YL); } };
  // 2010: a bag of ballpark peanuts, with the first shell cracked open
  out['ws_2010.png'] = { colors: [N, R, G, S],
    about: "Somebody in the next section holds up two fingers, and the vendor throws. The 2010 logo is a bag of ballpark peanuts, striped in the Americas' red on one side and the World's green on the other, and the shell on top has been cracked open to show the two nuts inside, one of each color. The peanut has company in the songbook. Jack Norworth's words for Take Me Out to the Ball Game asked for some in 1908, together with Cracker Jack, and fans have sung for them ever since. No club appears on it.",
    svg: () => { const n = v => (+v).toFixed(1), K = '#0A1226', RL = '#E04358', RD = '#8E0C22', GL = '#1F7D53', GD = '#063A25', C = '#FFF8E6', CD = '#E2CFA0', Y = '#E0A93A', YL = '#F9DB86', YD = '#8A5A0E', T = '#D79C55', TL = '#F0C684', TH = '#FFE7B8', TD = '#A2652A', TX = '#6E3F16', FN = 'Cooper Black, Georgia, serif';
      const p = (d, f, w = 0, s = 'none', e = '') => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${e}/>`, ln = (d, c, w, e = '') => p(d, 'none', w, c, e), h = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
      const BAG = 'M96,196 L122,180 L148,200 L174,182 L200,202 L226,184 L250,203 L274,184 L300,202 L326,182 L352,200 L378,180 L404,196 L398,330 L410,560 Q412,584 388,586 Q250,598 112,586 Q88,584 90,560 L102,330 Z';
      // a peanut in its shell, lying along x
      const NUT = 'M-82,2 C-86,-30 -62,-46 -34,-42 C-14,-40 -6,-32 8,-32 C22,-34 32,-44 52,-42 C80,-38 92,-14 86,10 C80,36 54,46 32,40 C18,36 8,30 -6,32 C-22,36 -34,44 -52,38 C-70,32 -80,20 -82,2 Z';
      const PN = [[132, 156, .96, 58], [368, 156, .96, 122], [196, 176, .9, 20], [306, 176, .9, -24], [178, 96, .98, -38], [322, 96, .98, 218]];
      const FL = [[60, 566, .8, -24], [440, 566, .8, 204]];
      const at = ([x, y, s, r], ...z) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${z.join('')}</g>`;
      const nut = (q, i) => at(q, p(NUT, T, 9.5, K), `<clipPath id="ws10n${i}"><path d="${NUT}"/></clipPath><g clip-path="url(#ws10n${i})">` + ln('M-78,-8 C-70,-34 -40,-38 -6,-22 C20,-34 60,-40 82,-10', TL, 13) + ln('M-74,20 C-50,40 -20,28 0,24 C30,34 66,36 86,12', TD, 13) + [-22, -6, 10].map(o => ln(`M-76,${o + 2} C-50,${o - 12} -28,${o - 6} 0,${o * .7} C28,${o - 8} 56,${o - 10} 84,${o}`, TD, 4.5, ' stroke-dasharray="11 9"')).join('') + ln('M-58,-28 V26 M-32,-30 V28 M30,-28 V26 M56,-28 V26', TD, 4, ' stroke-dasharray="7 10"') + '</g>' + ln('M-60,-28 C-48,-34 -36,-32 -28,-30', TH, 7) + p(NUT, 'none', 7, K));
      // the open one, upright, its near half gone
      const OPEN = 'M250,-86 C294,-90 322,-60 318,-20 C316,6 304,18 304,36 C304,54 318,66 320,94 C322,134 292,160 250,160 C208,160 178,134 180,94 C182,66 196,54 196,36 C196,18 184,6 182,-20 C178,-60 206,-90 250,-86 Z';
      const INN = 'M250,-68 C284,-70 302,-48 300,-18 C298,4 286,16 286,36 C286,56 300,68 302,94 C304,124 282,142 250,142 C218,142 196,124 198,94 C200,68 214,56 214,36 C214,16 202,4 200,-18 C198,-48 216,-70 250,-68 Z';
      const TILT = 'rotate(-76 250 40) translate(0 0)', KT = z => `<g transform="translate(0 6) ${TILT}">${z}</g>`;
      const kern = (y, m, l, d, hi) => `<ellipse cx="250" cy="${y}" rx="36" ry="45" fill="${m}" stroke="${K}" stroke-width="8"/>` + ln(`M221,${y + 14} C228,${y + 34} 268,${y + 38} 280,${y + 8}`, d, 9) + ln(`M224,${y - 6} C226,${y - 24} 238,${y - 31} 252,${y - 30}`, hi, 8) + ln(`M250,${y - 14} C257,${y} 257,${y + 12} 251,${y + 24}`, d, 5) + ln(`M264,${y - 20} C272,${y - 12} 274,${y - 4} 274,${y + 2}`, l, 6);
      const sil = (c, w) => p(BAG, c, w, c) + KT(p(OPEN, c, w, c)) + [...PN, ...FL].map(q => at(q, p(NUT, c, w / q[2], c))).join('') + words(c, h(c, w + 4)) + words(c, h(c, w), 8);
      const arc = (t, id, w, s, f, e = '', dy = 0) => `<g transform="translate(0 ${dy})"><text font-family="${FN}" font-size="${s}" fill="${f}" text-anchor="middle"${e}><textPath href="#${id}" startOffset="50%" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text></g>`;
      const words = (f, e = '', dy = 0, g = f) => arc('WORLD', 'ws10a', 430, 128, f, e, dy) + arc('SERIES', 'ws10b', 430, 122, g, e, dy);
      const yr = (f, e = '', dy = 0) => `<text x="250" y="${572 + dy}" font-family="${FN}" font-size="82" fill="${f}" text-anchor="middle" textLength="196" lengthAdjust="spacingAndGlyphs"${e}>2010</text>`;
      const stripe = i => { const x = 90 + i * 32, m = x + 16 < 250; return i % 2 ? '' : p(`M${x},160 H${x + 32} V600 H${x} Z`, m ? R : G) + ln(`M${x + 5},160 V600`, m ? RL : GL, 6) + ln(`M${x + 28},160 V600`, m ? RD : GD, 6); };
      return `<defs><path id="ws10a" d="M10,352 Q250,292 490,352"/><path id="ws10b" d="M10,440 Q250,496 490,440"/><clipPath id="ws10c"><path d="${BAG}"/></clipPath><linearGradient id="ws10y" x1="0" y1="0" x2="0" y2="1"><stop offset=".2" stop-color="#FFF4CC"/><stop offset=".6" stop-color="${YL}"/><stop offset="1" stop-color="${Y}"/></linearGradient></defs>`
        + `<rect data-edge="" x="-52" y="-92" width="604" height="724" fill="none"/>` + sil(K, 50) + sil(C, 34) + sil(K, 14)
        + PN.slice(4).concat([[250, 158, 1, 4]]).map((q, i) => nut(q, i + 20)).join('') + KT(p(OPEN, T, 9, K) + ln('M206,-52 C190,-34 190,-8 200,12 M204,62 C190,82 186,106 196,126', TH, 7) + ln('M296,-54 C312,-34 310,-8 300,12 M298,62 C312,84 314,108 304,126', TD, 7) + p(INN, TX, 6, K) + ln('M214,-44 C204,-24 212,4 222,20 M218,56 C206,76 206,104 214,118', TD, 6) + kern(-20, R, RL, RD, '#F9A3AC') + kern(88, G, GL, GD, '#83CFA8'))
        + PN.slice(0, 4).map((q, i) => nut(q, i + 2)).join('')
        // the bag: striped paper, pinked along the top, creased where the hands have been
        + p(BAG, C, 9, K) + `<g clip-path="url(#ws10c)">` + Array.from({ length: 11 }, (_, i) => stripe(i)).join('') + p('M90,170 H410 V222 L404,226 Q250,240 96,226 Z', K, 0, 'none', ' opacity=".16"') + ln('M112,250 L134,300 M388,250 L364,310 M104,520 L130,480 M396,520 L372,470', K, 5, ' opacity=".35"') + p('M380,170 H420 V600 H392 C400,450 384,330 380,170 Z', K, 0, 'none', ' opacity=".22"') + '</g>' + p(BAG, 'none', 8, K)
        + FL.map((q, i) => nut(q, i + 6)).join('')
        + words(K, h(K, 26), 8) + words(K, h(K, 24)) + arc('WORLD', 'ws10a', 430, 128, RD, h(RD, 3), 5) + arc('SERIES', 'ws10b', 430, 122, GD, h(GD, 3), 5) + words(C)
        + yr(K, h(K, 26), 5) + yr(K, h(K, 24)) + yr(YD, '', 4) + yr('url(#ws10y)'); } };
  // 2011: a ball cap, half and half, with the name in raised embroidery
  out['ws_2011.png'] = { colors: ['#14213D', '#C8102E', '#0E5A3C', '#F0D48A'],
    about: "The winners are handed one before they have got their breath back. The 2011 logo is a ball cap, one side in the Americas' red and the other in the World's green, sewn together up the middle, with the name of the series in raised embroidery and the year on the bill. It is the grandchild of the straw hat on the first of these logos. In New York in 1849 the Knickerbockers chose straw hats for the first baseball uniform, and by 1860 the Excelsior club of Brooklyn was wearing a snug cap with a long bill and a button on top, which is close to what everyone has worn since. No club appears on it.",
    svg: () => {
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
      const onPath = (id, size, fill, fam, t, w, extra = '') => `<text font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}><textPath href="#${id}" startOffset="50%"${fit(w)}>${t}</textPath></text>`;
      const N = '#14213D', R = '#C8102E', G = '#0E5A3C', K = '#0A1226', RL = '#E04358', RD = '#8E0C22', RH = '#F9A3AC', GL = '#1F7D53', GD = '#063A25', GH = '#83CFA8', C = '#FFF8E6', CD = '#D8C79C', Y = '#E0A93A', YL = '#F9DB86', YH = '#FFF4CC', YD = '#8A5A0E', NL = '#33497A', FN = 'Rockwell Extra Bold, Rockwell, serif';
      const CR = 'M40,388 C22,290 34,176 92,104 C132,54 190,30 250,30 C310,30 368,54 408,104 C466,176 478,290 460,388 C400,350 330,338 250,338 S100,350 40,388 Z';
      const BILL = 'M40,384 C104,346 176,334 250,334 S396,346 460,384 C508,412 546,456 556,506 C560,528 544,540 524,532 C440,500 348,488 250,488 S60,500 -24,532 C-44,540 -60,528 -56,506 C-46,456 -8,412 40,384 Z';
      const LIP = 'M-56,506 C-60,528 -44,540 -24,532 C60,500 152,488 250,488 S440,500 524,532 C544,540 560,528 556,506 C560,540 552,560 528,554 C440,522 348,512 250,512 S60,522 -28,554 C-52,560 -60,540 -56,506 Z';
      const row = k => { const q = (a, b) => n1(a + (b - a) * k); return `M${q(40, -44)},${q(388, 520)} C${q(104, 60)},${q(350, 484)} ${q(176, 152)},${q(338, 474)} 250,${q(338, 474)} S${q(396, 440)},${q(350, 484)} ${q(460, 544)},${q(388, 520)}`; };
      const words = (f, e = '', dy = 0) => g(`translate(0 ${dy})`, onPath('ws11a', 108, f, FN, 'WORLD', 356, e), onPath('ws11b', 108, f, FN, 'SERIES', 404, e));
      const yr = (f, e = '', dy = 0) => g(`translate(0 ${dy})`, onPath('ws11c', 100, f, FN, '2011', 250, e));
      const btn = (f, s, w) => `<ellipse cx="250" cy="28" rx="26" ry="15" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
      const sil = (c, w) => [CR, BILL, LIP].map(d => p(d, c, w, c)).join('') + btn(c, c, w) + words(c, halo(c, w + 6));
      const S1 = 'M250,30 C196,70 130,170 118,360', S2 = 'M250,30 C304,70 370,170 382,360';
      const dbl = (d, c, o) => ln(d, c, 4, ` stroke-dasharray="10 7" transform="translate(${o} 0)"`);
      const twill = c => range(60, i => ln(`M${-60 + i * 11},400 l130,-400`, c, 3.4, ' opacity=".5"'));
      return `<defs><path id="ws11a" d="M28,222 Q250,146 472,222"/><path id="ws11b" d="M-4,326 Q250,248 504,326"/><path id="ws11c" d="M100,458 Q250,440 400,458"/>${lin('ws11y', [[.2, YH], [.6, YL], [1, Y]])}${lin('ws11n', [[0, K], [.3, N], [.8, NL], [1, N]])}<pattern id="ws11h" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><path d="M0,2 H7" stroke="${CD}" stroke-width="2.4" opacity=".75"/></pattern></defs>`
        + box(-86, -20, 672, 606) + sil(K, 52) + sil(C, 36) + sil(K, 16)
        // the bill, stitched in rows and piped in gold
        + p(LIP, YD, 9, K) + p(BILL, 'url(#ws11n)', 10, K) + clip('ws11d', BILL, range(7, i => ln(row(.16 + i * .125), i % 2 ? NL : '#5870A8', 3.6, ' stroke-dasharray="11 7"')) + p('M20,390 C100,340 180,330 250,330 S400,340 480,390 L470,410 C400,366 330,356 250,356 S100,366 30,410 Z', K, 0, 'none', ' opacity=".6"')) + ln('M-46,524 C60,486 152,478 250,478 S440,486 546,524', K, 14) + ln('M-46,524 C60,486 152,478 250,478 S440,486 546,524', YL, 6)
        // the crown: twill, panels and seams
        + p(CR, R, 10, K) + clip('ws11k', CR, clip('ws11l', 'M0,0 H250 V400 H0 Z', twill(RL) + p('M30,390 C10,250 40,120 110,80 C76,170 70,290 84,390 Z', RD, 0, 'none', ' opacity=".75"') + ln('M150,96 C176,72 204,58 232,52', RH, 10)) + clip('ws11r', 'M250,0 H500 V400 H250 Z', p('M250,0 H500 V400 H250 Z', G) + twill(GL) + p('M470,390 C490,250 460,120 390,80 C424,170 430,290 416,390 Z', GD, 0, 'none', ' opacity=".8"') + ln('M272,52 C296,56 320,66 340,82', GH, 10))
          + ln(S1, RD, 7) + dbl(S1, RH, -10) + dbl(S1, RH, 10) + ln(S2, GD, 7) + dbl(S2, GH, -10) + dbl(S2, GH, 10) + ln('M250,30 V400', K, 9) + dbl('M250,46 V400', RH, -12) + dbl('M250,46 V400', GH, 12))
        + p(CR, 'none', 10, K) + [[168, 116, RD], [332, 116, GD]].map(([x, y, a]) => dot(x, y, 13, a, 6, K) + dot(x, y, 5, K)).join('')
        + btn(Y, K, 9) + ln('M236,24 C242,20 252,19 260,20', YH, 6)
        + words(K, halo(K, 28), 8) + words(K, halo(K, 26)) + words(CD, halo(CD, 4), 6) + words(C) + words('url(#ws11h)')
        + yr(K, halo(K, 18), 4) + yr(YD, '', 4) + yr('url(#ws11y)'); } };
  // 2012: the cover of a ball before it is sewn, one piece of leather for each side of the league
  out['ws_2012.png'] = { colors: ['#14213D', '#C8102E', '#0E5A3C', '#F0D48A'],
    about: "Cut a baseball open along the stitches and the cover comes off in two pieces, both the same, each shaped like a figure eight. Neither is any use alone. Sew them to each other, 108 double stitches by hand, and they make a ball. The 2012 logo is the cover on the workbench, one piece in the Americas' red and the other in the World's green, laid one across the other with the thread already through the holes. Who thought of the cut is still argued: some say Ellis Drake, a shoemaker's son from Massachusetts, others a Colonel William Cutler. No club appears on it.",
    svg: () => { const K = '#0A1226', NV = '#14213D', RR = '#C8102E', RL = '#E8485F', RD = '#8A0A1E', GR = '#0E5A3C', GL = '#2F8C63', GD = '#073A26', GO = '#F0D48A', GH = '#FFF3CF', GS = '#C4943A', CR = '#FFFDF6', FN = 'Rockwell Extra Bold, Rockwell';
      const p = (d, f, w = 0, s = 'none', e = '') => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${e}/>`;
      // a piece of the cover: two round lobes and a waist, lying on its side
      const piece = (D, R, w) => `M0,${-w} C60,${-w} ${D - 70},${-R} ${D},${-R} A${R},${R} 0 0 1 ${D},${R} C${D - 70},${R} 60,${w} 0,${w} C-60,${w} ${70 - D},${R} ${-D},${R} A${R},${R} 0 0 1 ${-D},${-R} C${70 - D},${-R} -60,${-w} 0,${-w} Z`;
      const H = piece(156, 122, 92), V = piece(172, 118, 84), at = z => `<g transform="translate(250 250)">${z}</g>`, up = z => at(`<g transform="rotate(90)">${z}</g>`);
      const word = (t, y, w, f, e = '', dy = 0) => `<text x="250" y="${y + dy}" font-family="${FN}" font-size="106" fill="${f}" text-anchor="middle" textLength="${w}" lengthAdjust="spacingAndGlyphs"${e}>${t}</text>`;
      const h = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
      const words = (f, e = '', dy = 0) => word('WORLD', 240, 424, f, e, dy) + word('SERIES', 336, 424, f, e, dy);
      const sil = (c, w) => at(p(H, c, w, c)) + up(p(V, c, w, c)) + words(c, h(c, w));
      const leather = (id, D, R, w, m, l, d) => { const o = piece(D, R, w), a = piece(D, R - 22, w - 22); let grain = ''; for (let i = 0; i < 150; i++) { const x = (i * 97) % 580 - 290, y = (i * 61) % 250 - 125; grain += `<path d="M${x},${y} q4,-3 8,0" fill="none" stroke="${i % 3 ? d : l}" stroke-width="2.5" opacity=".6"/>`; }
        return p(o, m, 10, K) + `<clipPath id="${id}"><path d="${o}"/></clipPath><g clip-path="url(#${id})">${grain}${p(o, 'none', 16, l)}${p(o, 'none', 9, K)}</g>` + p(a, 'none', 4, d) + `<path d="${a}" fill="none" stroke="${K}" stroke-width="19" stroke-dasharray="9 13"/><path d="${a}" fill="none" stroke="${GO}" stroke-width="14" stroke-dasharray="4.5 17.5" stroke-dashoffset="-2.2"/>`; };
      return `<rect data-edge="" x="-68" y="-68" width="636" height="636" fill="none"/>` + sil(K, 52) + sil(CR, 34) + sil(K, 14)
        + up(leather('w12v', 172, 118, 84, RR, RL, RD)) + at(p(H, K, 26, K)) + at(leather('w12h', 156, 122, 92, GR, GL, GD))
        + words(K, h(K, 26), 7) + words(GS, h(GS, 8), 4) + words(CR, h(CR, 3))
        // the year, half on each lobe of the red piece
        + ['20', '12'].map((q, i) => { const y = [114, 458][i], z = (f, e = '', d = 0) => `<text x="250" y="${y + d}" font-family="${FN}" font-size="104" fill="${f}" text-anchor="middle" textLength="128" lengthAdjust="spacingAndGlyphs"${e}>${q}</text>`; return z(K, h(K, 18), 5) + z(GO); }).join(''); } };
  // 2013: a foam finger, half and half
  out['ws_2013.png'] = { colors: ['#14213D', '#C8102E', '#0E5A3C', '#F0D48A'],
    about: "Both sides say they are number one, and by the end of the series one of them is right. The 2013 logo is a foam finger, half in the Americas' red and half in the World's green. The first one had no foam in it. Steve Chmelar, a high school student in Ottumwa, Iowa, made a giant hand out of wire mesh and papier-mâché for the state basketball tournament of 1971. By 1978 a Texas teacher named Geral Fauss was selling them in foam. No club appears on it.",
    svg: () => {
      const n1 = v => (+v).toFixed(1);
      const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
      const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
      const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
      const dot = (x, y, r, fill, w = 0, stroke = 'none', extra = '') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
      const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
      const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
      const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
      const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
      const fit = w => ` textLength="${w}" lengthAdjust="spacingAndGlyphs"`;
      const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${n1(x)}" y="${n1(y)}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
      const N = '#14213D', NL = '#33497A', R = '#C8102E', RL = '#E8485F', RH = '#F9A3AC', RD = '#8A0A1E', GR = '#0E5A3C', GH = '#83CFA8', GD = '#073A26', K = '#0A1226', C = '#FFF8E6', CD = '#D8C79C', Y = '#E0A93A', YL = '#F9DB86', YH = '#FFF4CC', FN = 'Gill Sans Ultra Bold, Arial Black';
      const H = 'M186,-60 C186,-104 212,-128 250,-128 C288,-128 314,-104 314,-60 V150 C318,122 344,112 366,124 C382,132 388,146 388,160 C400,142 428,142 442,160 C450,170 452,182 450,194 C468,190 486,204 488,226 C496,300 488,372 454,424 C440,446 424,462 404,474 H120 C96,454 78,424 62,392 C44,356 22,322 -8,300 C-34,282 -38,252 -18,236 C4,220 36,226 62,244 C80,256 94,268 108,276 C112,240 140,206 186,192 Z';
      const CUFF = 'M96,464 H428 C440,464 446,472 446,482 V560 C446,572 438,578 428,578 H96 C86,578 78,572 78,560 V482 C78,472 84,464 96,464 Z';
      const word = (t, y, f, e, dy) => text(262, y + dy, 104, f, FN, t, fit(390) + e);
      const words = (f, e = '', dy = 0) => word('WORLD', 312, f, e, dy) + word('SERIES', 418, f, e, dy);
      const yr = (f, e = '') => text(262, 554, 88, f, FN, '2013', fit(240) + e);
      const sil = (c, w) => p(H, c, w, c) + p(CUFF, c, w, c) + words(c, halo(c, w + 4));
      const pores = (c, x0, x1, s) => range(150, i => dot(x0 + (i * 71 + s) % (x1 - x0), -120 + (i * 113 + s * 3) % 590, 2 + i % 3, c, 0, 'none', ' opacity=".55"'));
      return `<defs>${lin('ws13y', [[.2, YH], [.6, YL], [1, Y]])}</defs>` + box(-66, -166, 588, 784) + sil(K, 52) + sil(C, 35) + sil(K, 15)
        + p(H, R, 10, K) + clip('ws13h', H, p('M250,-140 H500 V500 H250 Z', GR) + pores(RD, -40, 250, 7) + pores(GD, 250, 500, 31)
          + ln('M200,-50 C200,-94 220,-114 248,-114', RL, 13) + ln('M203,-44 V176', RL, 11) + ln('M206,-52 C208,-80 218,-94 232,-100', RH, 6) + ln('M-22,252 C0,238 30,244 58,260 C82,274 100,288 122,290', RL, 11)
          + ln('M300,-56 V140', GD, 15) + ln('M324,150 C332,134 350,130 364,138 M398,174 C408,160 424,160 434,172 M462,212 C470,212 476,220 477,230', GH, 7) + p('M478,220 C486,320 470,410 400,480 H440 L510,400 V220 Z', GD) + ln('M20,316 C50,350 70,400 104,446', RD, 14)
          + ln('M250,-128 V480', K, 9))
        + ln('M314,150 V214 C314,232 330,240 346,238 M388,160 V208 C388,226 402,232 416,230 M450,194 V236', K, 9) + ln('M186,192 C170,198 150,212 140,226', K, 9) + p(H, 'none', 10, K)
        + p(CUFF, N, 10, K) + ln('M92,480 H432', NL, 7)
        + words(K, halo(K, 26), 8) + words(K, halo(K, 24)) + words(CD, halo(CD, 4), 6) + words(C)
        + yr(K, halo(K, 14)) + yr('url(#ws13y)'); } };
  // 2014: the ballpark organ, one keyboard for each league
  out['ws_2014.png'] = { colors: ['#14213D', '#C8102E', '#0E5A3C', '#F0D48A'],
    about: "Two keyboards, one tune. The 2014 logo is the ballpark organ, with one row of keys in the Americas' red and the other in the World's green. The first one in a major league park was played at Chicago's Wrigley Field on April 26, 1941, by Ray Nelson, and it was gone again within weeks. Brooklyn hired Gladys Gooding to play at Ebbets Field the next year, and she stayed until 1957. No club appears on it.",
    svg: () => {
      const n1 = v => (+v).toFixed(1);
      const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
      const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
      const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
      const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
      const bar = (x, y, w, h, fill, e = '') => `<rect x="${n1(x)}" y="${y}" width="${n1(w)}" height="${h}" fill="${fill}"${e}/>`;
      const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
      const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
      const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
      const fit = w => ` textLength="${w}" lengthAdjust="spacingAndGlyphs"`;
      const N = '#14213D', NL = '#33497A', R = '#C8102E', RL = '#F07A8A', GR = '#0E5A3C', GL = '#4DB585', K = '#0A1226', C = '#FFF8E6', CD = '#D8C79C', Y = '#E0A93A', YL = '#F9DB86', FN = 'Broadway, Rockwell Extra Bold';
      const TOP = 'M-10,250 C-26,90 90,-50 250,-50 C410,-50 526,90 510,250 Z';
      const IN = 'M44,250 C36,120 130,18 250,18 C370,18 464,120 456,250 Z';
      const KB = 'M-46,250 H546 C560,250 566,258 566,270 V398 C566,410 560,418 546,418 H-46 C-60,418 -66,410 -66,398 V270 C-66,258 -60,250 -46,250 Z';
      const BASE = 'M16,418 H484 L464,520 H494 V552 H6 V520 H36 Z';
      const all = (c, w) => [TOP, KB, BASE].map(d => p(d, c, w, c)).join('');
      const arc = (t, id, w, f, e) => `<text font-family="${FN}" font-size="112" fill="${f}" text-anchor="middle"${e}><textPath href="#${id}" startOffset="50%"${fit(w)}>${t}</textPath></text>`;
      const words = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">${arc('WORLD', 'ws14a', 288, f, e)}${arc('SERIES', 'ws14b', 372, f, e)}</g>`;
      // the stop tabs round the horseshoe
      const stops = range(19, i => { const a = Math.PI + Math.PI * (i + .5) / 19, x = 250 + 236 * Math.cos(a), y = 224 + 241 * Math.sin(a); return `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(a * 180 / Math.PI + 90)})"><rect x="-13" y="-19" width="26" height="38" rx="8" fill="${[R, C, GR, YL][i % 4]}" stroke="${K}" stroke-width="5"/><path d="M-6,-10 H6" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/></g>`; });
      const manual = (y, c, l) => { const X0 = -44, n = 21, w = 588 / n; return bar(X0, y, 588, 62, C, ` stroke="${K}" stroke-width="7"`) + bar(X0, y + 48, 588, 12, CD) + range(n - 1, i => ln(`M${n1(X0 + (i + 1) * w)},${y} V${y + 62}`, K, 4))
        + range(n - 1, i => { const x = X0 + (i + 1) * w; return [0, 1, 3, 4, 5].includes(i % 7) ? bar(x - 9, y, 18, 37, c, ` rx="3" stroke="${K}" stroke-width="4"`) + ln(`M${n1(x - 3)},${y + 6} V${y + 27}`, l, 4) : ''; }); };
      return `<defs>${lin('ws14w', [[0, '#C98A48'], [.5, '#A0622C'], [1, '#6E3D18']])}${lin('ws14y', [[0, '#FFF4CC'], [.5, YL], [1, Y]])}<path id="ws14a" d="M62,150 C120,84 380,84 438,150"/><path id="ws14b" d="M40,236 C140,204 360,204 460,236"/></defs>` + box(-98, -82, 696, 666) + all(K, 52) + all(C, 35) + all(K, 15)
        + p(BASE, 'url(#ws14w)', 10, K) + p('M62,436 H438 L424,512 H76 Z', N, 8, K) + ln('M74,446 H426', NL, 6) + ln('M22,535 H478', YL, 8)
        + p(TOP, 'url(#ws14w)', 10, K) + p(IN, N, 8, K) + clip('ws14c', IN, ln('M58,240 C54,130 140,34 250,34 C360,34 446,130 442,240', NL, 9)) + stops
        + p(KB, 'url(#ws14w)', 10, K) + bar(-52, 258, 604, 12, R) + manual(268, R, RL) + bar(-52, 334, 604, 12, GR) + manual(346, GR, GL)
        + words(K, halo(K, 24), 7) + words(K, halo(K, 22)) + words(Y, halo(Y, 4), 4) + words(C)
        + `<text x="250" y="503" font-family="${FN}" font-size="78" fill="url(#ws14y)" text-anchor="middle"${fit(210)}${halo(K, 10)}>2014</text>`; } };
  // 2015: the announcer's megaphone, the lettering growing with the cone
  out['ws_2015.png'] = { colors: ['#14213D', '#C8102E', '#0E5A3C', '#F0D48A'],
    about: "Now batting, and speak up. Before loudspeakers, a ballpark's announcer had a megaphone and strong legs: Pat Pieper of the Chicago Cubs remembered running up and down the foul lines with one that weighed 14 pounds. The Polo Grounds in New York was the first major league park with a built-in public address system, on July 5, 1929. The 2015 logo brings the megaphone back, half in the Americas' red and half in the World's green, with the name getting louder as it goes. No club appears on it.",
    svg: () => {
      const n1 = v => (+v).toFixed(1);
      const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
      const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
      const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
      const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
      const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
      const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
      const N = '#14213D', NL = '#33497A', R = '#C8102E', RD = '#8E0A20', RL = '#F07A8A', GR = '#0E5A3C', GD = '#083A26', GL = '#4DB585', K = '#0A1226', C = '#FFF8E6', CD = '#D8C79C', Y = '#E0A93A', YL = '#F9DB86', FN = 'Cooper Black';
      // the cone lies along y = 0, from the mouthpiece at x = 0 to the bell at x = 520; h(x) is half its height
      const h = x => 40 + x * .305, X1 = 520, H1 = h(X1);
      const CONE = `M0,${-h(0)} L${X1},${n1(-H1)} C${X1 + 74},${n1(-H1)} ${X1 + 74},${n1(H1)} ${X1},${n1(H1)} L0,${h(0)} C-14,${h(0)} -14,${-h(0)} 0,${-h(0)} Z`;
      const RIM = `M${X1 - 6},${n1(-H1 - 12)} C${X1 + 104},${n1(-H1 - 12)} ${X1 + 104},${n1(H1 + 12)} ${X1 - 6},${n1(H1 + 12)} L${X1 - 22},${n1(H1 - 2)} C${X1 + 60},${n1(H1 - 20)} ${X1 + 60},${n1(-H1 + 20)} ${X1 - 22},${n1(-H1 + 2)} Z`;
      const MP = 'M4,-46 L-36,-62 C-52,-62 -52,62 -36,62 L4,46 C-8,30 -8,-30 4,-46 Z';
      const TILT = 'translate(-30 330) rotate(-14)';
      const YR = 'translate(196 486) rotate(0)';
      const yr = (f, e = '', dy = 0) => `<g transform="${YR}"><text x="0" y="${dy}" font-family="${FN}" font-size="132" fill="${f}" text-anchor="middle" textLength="300" lengthAdjust="spacingAndGlyphs"${e}>2015</text></g>`;
      const all = (c, w) => `<g transform="${TILT}">${[CONE, RIM, MP].map(d => p(d, c, w, c)).join('')}</g>` + yr(c, halo(c, w));
      const put = (t, up, f, e = '', dy = 0) => [...t].map((ch, i) => { const [x0, x1] = SP[t][i], x = (x0 + x1) / 2, H = h(x), top = up ? -H * .86 : H * .1, bot = up ? -H * .1 : H * .86, k = (bot - top) / 74; return `<g transform="translate(${n1(x)} ${n1(bot + dy)}) skewY(${up ? -8 : 8})"><text font-family="${FN}" font-size="${n1(k * 100)}" fill="${f}" text-anchor="middle" textLength="${n1(x1 - x0)}" lengthAdjust="spacingAndGlyphs"${e}>${ch}</text></g>`; }).join('');
      const SP = { WORLD: [[14, 118], [120, 208], [212, 312], [318, 404], [410, 524]], SERIES: [[18, 82], [88, 158], [164, 250], [256, 304], [310, 402], [410, 516]] };
      const words = ['WORLD', 'SERIES'].map((t, i) => put(t, !i, K, halo(K, 16), 5) + put(t, !i, K, halo(K, 14)) + put(t, !i, C)).join('');
      return `<defs>${lin('ws15r', [[0, RL], [.45, R], [1, RD]])}${lin('ws15g', [[0, GR], [.6, GR], [1, GD]])}${lin('ws15y', [[0, '#FFF4CC'], [.5, YL], [1, Y]])}</defs>` + box(-112, -78, 712, 600) + all(K, 50) + all(C, 34) + all(K, 14)
        + `<g transform="${TILT}">` + p(CONE, R, 10, K) + clip('ws15c', CONE, p(`M-30,0 H640 V-260 H-30 Z`, 'url(#ws15r)') + p(`M-30,0 H640 V260 H-30 Z`, 'url(#ws15g)') + ln(`M10,${-h(10) + 14} L${X1},${n1(-H1 + 20)}`, RL, 9) + ln(`M10,${h(10) - 14} L${X1},${n1(H1 - 20)}`, GL, 7) + ln('M-20,0 H600', K, 9))
        + p(CONE, 'none', 10, K) + p(MP, 'url(#ws15y)', 9, K) + p(RIM, 'url(#ws15y)', 9, K) + words + '</g>'
        + yr(K, halo(K, 20), 8) + yr(K, halo(K, 16)) + yr('url(#ws15y)'); } };
  // 2016: a strip of three tickets, folded like a fan
  out['ws_2016.png'] = { colors: ['#14213D', '#C8102E', '#0E5A3C', '#F0D48A'],
    about: "The hardest thing to get in October. The 2016 logo is a strip of three tickets still folded like a fan: one in the Americas' red, one in the World's green and the last in cream for the year, with a row of perforations at each fold. Around 1889 Abner Powell, who ran the New Orleans club, gave baseball tickets a stub to tear off and keep as a rain check, good for another day if the weather won. No club appears on it.",
    svg: () => {
      const n1 = v => (+v).toFixed(1);
      const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
      const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
      const lin = (id, stops) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
      const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
      const R = '#C8102E', RD = '#8E0A20', RL = '#E9596B', GR = '#0E5A3C', GD = '#083A26', GL = '#2F8F66', K = '#0A1226', C = '#FFF8E6', CD = '#D9C595', Y = '#E0A93A', YL = '#F9DB86', FN = 'Elephant, Rockwell Extra Bold';
      // each ticket is a w by h rectangle with bitten corners, leaned one way and then the other
      const w = 540, h = 168, lean = 46, q = 20;
      // and a row of little bites down each end, where it was torn off the next one
      const bites = s => Array.from({ length: 8 }, () => `v${s * 6} a5,5 0 0 0 0,${s * 10}`).join(' ');
      const T = `M${q},0 H${w - q} A${q},${q} 0 0 0 ${w},${q} ${bites(1)} V${h - q} A${q},${q} 0 0 0 ${w - q},${h} H${q} A${q},${q} 0 0 0 0,${h - q} ${bites(-1)} V${q} A${q},${q} 0 0 0 ${q},0 Z`;
      const M = i => `matrix(1 0 ${n1((i % 2 ? 1 : -1) * lean / h)} 1 ${i % 2 ? -20 : 26} ${i * h - 10})`;
      const all = (c, sw) => [0, 1, 2].map(i => `<g transform="${M(i)}">${p(T, c, sw, c)}</g>`).join('');
      // engraver's waves behind the word
      const waves = (c, o) => { let s = ''; for (let j = 0; j < 9; j++) { let d = `M74,${32 + j * 13}`; for (let i = 0; i < 14; i++) d += ` q14,${i % 2 ? 12 : -12} 28,0`; s += ln(d, c, 2.5, ` opacity="${o}"`); } return s; };
      const word = (t, f, x, e = '', dy = 0) => `<text x="${w / 2}" y="${126 + dy}" font-family="${FN}" font-size="116" fill="${f}" text-anchor="middle" textLength="${x}" lengthAdjust="spacingAndGlyphs"${e}>${t}</text>`;
      const side = (x, a, c, t) => `<text transform="translate(${x} ${h / 2}) rotate(${a})" y="7" font-family="Rockwell Extra Bold" font-size="23" fill="${c}" text-anchor="middle" textLength="112" lengthAdjust="spacingAndGlyphs">${t}</text>`;
      const tk = (i, bg, line, t, f, x, shade, hw) => `<g transform="${M(i)}">` + p(T, `url(#${bg})`, 10, K) + waves(line, .4) + p(`M68,18 H${w - 68} V${h - 18} H68 Z`, 'none', 4, line) + side(41, -90, i == 2 ? '#8A6420' : C, 'ADMIT ONE') + side(w - 41, 90, i == 2 ? '#8A6420' : C, 'ADMIT ONE')
        + word(t, K, x, halo(K, hw), 6) + word(t, K, x, halo(K, hw)) + word(t, f, x) + '</g>';
      const perf = i => { const y = i * h - 10, s = i % 2 ? -20 : 26, x0 = s + 2; return ln(`M${x0 + 22},${y} h${w - 48}`, K, 12) + ln(`M${x0 + 30},${y} h${w - 60}`, C, 6, ' stroke-dasharray="1 15"'); };
      return `<defs>${lin('ws16r', [[0, RL], [.35, R], [1, RD]])}${lin('ws16g', [[0, GD], [.6, GR], [1, GL]])}${lin('ws16c', [[0, '#FFFDF4'], [.5, C], [1, CD]])}${lin('ws16y', [[0, '#FFF4CC'], [.5, YL], [1, Y]])}</defs><rect data-edge="" x="-46" y="-36" width="${w + 100}" height="${h * 3 + 52}" fill="none"/>` + all(K, 50) + all(C, 34) + all(K, 14)
        + tk(0, 'ws16r', '#F7A9B2', 'WORLD', C, 376, 0, 18) + tk(1, 'ws16g', '#8CCDB0', 'SERIES', C, 380, 0, 18) + tk(2, 'ws16c', '#B08A3C', '2016', 'url(#ws16y)', 290, 0, 20)
        + perf(1) + perf(2); } };
  // 2017: the base itself, a canvas bag
  out['ws_2017.png'] = { colors: ['#14213D', '#C8102E', '#0E5A3C', '#F0D48A'],
    about: "Everything in the game comes down to getting one more man onto this. The 2017 logo is a base, lettered in the Americas' red and the World's green. Players still call it a bag, because it was one: the early rules asked for canvas bags, painted white and filled with sand or sawdust, and the National League's rules of 1887 made them fifteen inches square. The belts around it are the kind that fastened a base to a spike in the ground. No club appears on it.",
    svg: () => {
      const n1 = v => (+v).toFixed(1);
      const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
      const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
      const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
      const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
      const R = '#C8102E', RD = '#8E0A20', RL = '#F0566A', GR = '#0E5A3C', GD = '#083A26', GL = '#2F9A6C', K = '#0A1226', N = '#14213D', C = '#FFFBEF', CD = '#E3D3A8', CX = '#B79C62', Y = '#E0A93A', YL = '#F9DB86';
      // the top is a square of side Z seen from the front left: u runs along the front edge, v from back to front; T is how thick it is
      const Z = 420, T = 86, U = [.95, -.27], VV = [.36, .64], S = (u, v, z = 0) => [u * U[0] + v * VV[0], u * U[1] + v * VV[1] + z];
      const q = a => a.map(n1).join(',');
      // a padded square, its sides bowed out a little
      const bag = (k = 0, bow = 13) => { const o = [], a = k, b = Z - k, r = 62 - k * .6; const arc = (x, y, t0) => { for (let i = 0; i <= 8; i++) { const t = t0 + i * Math.PI / 16; o.push([x + r * Math.cos(t), y + r * Math.sin(t)]); } }; const side = f => { for (let i = 1; i < 12; i++) o.push(f(i / 12, bow * Math.sin(i / 12 * Math.PI))); }; const l = b - a - 2 * r;
        arc(a + r, a + r, Math.PI); side((t, h) => [a + r + l * t, a - h]); arc(b - r, a + r, -Math.PI / 2); side((t, h) => [b + h, a + r + l * t]); arc(b - r, b - r, 0); side((t, h) => [b - r - l * t, b + h]); arc(a + r, b - r, Math.PI / 2); side((t, h) => [a - h, b - r - l * t]); return o; };
      const line = (pts, close = true) => 'M' + pts.map(q).join(' L') + (close ? ' Z' : '');
      const hull = pts => { pts = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]); const half = L => { const h = []; for (const x of L) { while (h.length > 1 && (h[h.length - 1][0] - h[h.length - 2][0]) * (x[1] - h[h.length - 2][1]) - (h[h.length - 1][1] - h[h.length - 2][1]) * (x[0] - h[h.length - 2][0]) <= 0) h.pop(); h.push(x); } h.pop(); return h; }; return half(pts).concat(half(pts.reverse())); };
      const top = bag().map(([u, v]) => S(u, v)), TOP = line(top), DIRT = line(bag(-46, 16).map(([u, v], i) => S(u + 9 * Math.sin(i * .85), v + 9 * Math.cos(i * .7), T + 4))), ALL = line(hull(top.concat(top.map(([x, y]) => [x, y + T]))));
      const M = `matrix(${U[0]} ${U[1]} ${VV[0]} ${VV[1]} 0 0)`, D = S(0, Z), F = `matrix(${U[0]} ${U[1]} 0 1 ${q(D).replace(',', ' ')})`, L = `matrix(${VV[0]} ${VV[1]} 0 1 0 0)`;
      const word = (t, y, f, e = '', dx = 0, dy = 0) => `<g transform="translate(${dx} ${dy}) ${M}"><text x="${Z / 2}" y="${y}" font-family="Rockwell" font-weight="900" font-size="192" fill="${f}" text-anchor="middle" textLength="${Z - 54}" lengthAdjust="spacingAndGlyphs"${e}>${t}</text></g>`;
      const yr = (f, e = '', dy = 0) => `<g transform="${F}"><text x="${Z / 2 + 6}" y="${74 + dy}" font-family="Rockwell" font-weight="900" font-size="90" fill="${f}" text-anchor="middle" textLength="262" lengthAdjust="spacingAndGlyphs"${e}>2017</text></g>`;
      const big = (t, y, g, d) => word(t, y, K, halo(K, 20), 0, 9) + word(t, y, K, halo(K, 18)) + word(t, y, `url(#${g})`);
      // two leather straps down the near side
      const strap = v => `<g transform="${L}">` + p(`M${v},-2 h84 V${T + 6} h-84 Z`, 'url(#ws17l)', 7, K) + ln(`M${v + 14},4 V${T}`, YL, 4, ' stroke-dasharray="8 7"') + ln(`M${v + 70},4 V${T}`, YL, 4, ' stroke-dasharray="8 7"') + '</g>';
      return `<defs>${lin('ws17r', [[0, RL], [.4, R], [1, RD]])}${lin('ws17g', [[0, GL], [.4, GR], [1, GD]])}${lin('ws17t', [[0, '#FFFFFF'], [.6, C], [1, '#F1E4C2']], 'x1="0" y1="0" x2=".3" y2="1"')}${lin('ws17f', [[0, '#F1E3BC'], [1, '#C9AF74']])}${lin('ws17m', [[0, '#C87C48'], [1, '#97522A']])}${lin('ws17l', [[0, '#A8642C'], [1, '#6B3914']])}${lin('ws17y', [[0, '#33497A'], [1, N]])}<clipPath id="ws17c"><path d="${ALL}"/></clipPath><clipPath id="ws17d"><path d="${TOP}"/></clipPath></defs>`
        + [[K, 50], [C, 34], [K, 14]].map(([c, w]) => p(ALL, c, w, c) + p(DIRT, c, w, c)).join('') + p(DIRT, 'url(#ws17m)', 9, K) + [[-22, 120], [-30, 210], [-24, 330], [40, 444], [130, 452], [230, 446], [330, 452], [446, 380], [450, 260], [444, 150], [452, 60]].map(([u, v]) => { const [x, y] = S(u, v, T + 4); return `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="9" ry="5" fill="#E0A06A"/><ellipse cx="${n1(x + 18)}" cy="${n1(y + 3)}" rx="5" ry="3" fill="#7A3D1C"/>`; }).join('')
        + p(ALL, 'url(#ws17f)', 10, K) + `<g clip-path="url(#ws17c)">` + p(line([[-40, -20], S(12, Z - 12), [...S(12, Z - 12)].map((v, i) => i ? v + T + 40 : v), [-40, 400]]), '#8A6C36', 0, 'none', ' opacity=".42"') + strap(78) + strap(250)
        + ln(line(bag().map(([u, v]) => S(u, v, T - 14)), true), CX, 4, ' stroke-dasharray="11 8"') + '</g>'
        + p(TOP, 'url(#ws17t)', 9, K) + `<g clip-path="url(#ws17d)">` + ln(line(bag(16).map(([u, v]) => S(u, v))), N, 5) + ln(line(bag(28).map(([u, v]) => S(u, v))), Y, 4, ' stroke-dasharray="12 9"') + '</g>'
        + big('WORLD', 196, 'ws17r') + big('SERIES', 366, 'ws17g')
        + yr(K, halo(K, 20), 5) + yr(K, halo(K, 17)) + yr(YL)
        + `<rect data-edge="" x="-52" y="-166" width="${n1(S(Z, Z)[0] + 104)}" height="${n1(D[1] + T + 236)}" fill="none"/>`; } };

  // 2018: a wooden grandstand seat, one slat for each league
  out['ws_2018.png'] = { colors: ['#14213D', '#C8102E', '#0E5A3C', '#F0D48A'],
    about: "The 2018 logo saves you a seat. It is the kind the old ballparks had, wooden slats bolted to an iron frame, and like the ones in the parks it has a number on a plate, which is the year. The top slat is red for the Americas and the one under it green for the World, both lettered with a stencil. No club appears on it.",
    svg: () => {
      const n1 = v => (+v).toFixed(1);
      const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
      const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
      const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
      const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
      const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
      const clip = (id, d, s) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${s}</g>`;
      const mir = s0 => { const s = `<g transform="translate(46 0)">${s0}</g>`; return s + `<g transform="translate(500 0) scale(-1 1)">${s}</g>`; };
      const R = '#C8102E', RD = '#8E0A20', RL = '#EE4A5E', GR = '#0E5A3C', GD = '#083A26', GL = '#2A8F63', K = '#0A1226', N = '#14213D', NL = '#33497A', NH = '#7389BF', C = '#FFFBEF', Y = '#E0A93A', YL = '#F9DB86', YD = '#9A6A1A';
      // the back: two broad slats, bowed; the seat: narrower ones running toward us
      const S1 = 'M78,-22 Q250,-92 422,-22 V102 Q250,60 78,102 Z', S2 = 'M78,126 Q250,84 422,126 V246 Q250,206 78,246 Z';
      const seat = [[282, 306], [312, 340], [346, 380]], X = y => 84 - (y - 282) * .42;
      const SL = seat.map(([a, b]) => `M${n1(X(a))},${a} H${n1(500 - X(a))} L${n1(500 - X(b))},${b} H${n1(X(b))} Z`);
      const FR = 'M40,384 H460 V422 Q460,440 440,440 H60 Q40,440 40,422 Z';
      // one iron side: the post beside the back, the arm with its scroll, the leg and foot
      const POST = 'M-14,-32 C-14,-54 28,-54 28,-32 V236 L20,300 H-20 Z', ARM = 'M-64,214 C-64,192 -40,186 -18,192 L34,202 V228 L-20,230 C-30,250 -64,244 -64,214 Z';
      const LEG = 'M-30,232 L4,236 C2,290 -10,330 -16,380 C-20,430 -8,470 22,502 H48 V526 H-72 V502 C-44,480 -40,440 -42,390 C-46,330 -40,280 -30,232 Z';
      const grain = (d, id, c, y0, n, bow) => clip(id, d, Array.from({ length: n }, (_, i) => ln(`M-10,${y0 + i * 13} Q${180 + i * 17},${y0 + i * 13 - bow + (i % 3) * 5} 510,${y0 + i * 13 + (i % 2) * 5}`, c, 2.6, ' opacity=".55"')).join(''));
      const tx = (id, t, s, w, f, e = '', dy = 0) => `<g transform="translate(0 ${dy})"><text font-family="Stencil" font-size="${s}" fill="${f}" text-anchor="middle"${e}><textPath href="#${id}" startOffset="50%" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text></g>`;
      const word = (id, t, s, w, sh) => tx(id, t, s, w, K, halo(K, 14), 5) + tx(id, t, s, w, K, halo(K, 10)) + tx(id, t, s, w, 'url(#ws18c)');
      const yr = (f, e = '', dy = 0) => `<text x="250" y="${444 + dy}" font-family="Stencil" font-size="92" fill="${f}" text-anchor="middle" textLength="236" lengthAdjust="spacingAndGlyphs"${e}>2018</text>`;
      const PL = 'M250,350 C360,350 424,374 424,412 C424,450 360,474 250,474 C140,474 76,450 76,412 C76,374 140,350 250,350 Z';
      const all = (c, w) => p(S1, c, w, c) + p(S2, c, w, c) + SL.map(d => p(d, c, w, c)).join('') + p(FR, c, w, c) + p(PL, c, w, c) + mir(p(POST, c, w, c) + p(ARM, c, w, c) + p(LEG, c, w, c)) + p('M70,10 H430 V400 H70 Z', c, w, c);
      const bolt = (x, y) => dot(x, y, 8, 'url(#ws18y)', 4, K);
      return `<defs>${lin('ws18r', [[0, RL], [.35, R], [1, RD]])}${lin('ws18g', [[0, GL], [.35, GR], [1, GD]])}${lin('ws18c', [[0, '#FFFFFF'], [.6, C], [1, '#F3DDA0']])}${lin('ws18y', [[0, YL], [.5, Y], [1, YD]])}${lin('ws18n', [[0, NL], [1, N]])}${lin('ws18w', [[0, '#F6D68E'], [1, '#CF9540']])}<path id="ws18a" d="M78,70 Q250,24 422,70"/><path id="ws18b" d="M78,214 Q250,170 422,214"/></defs>`
        + [[K, 50], [C, 34], [K, 14]].map(([c, w]) => all(c, w)).join('')
        + p('M70,10 H430 V400 H70 Z', K)
        + mir(p(LEG, 'url(#ws18n)', 9, K) + ln('M-22,262 C-24,320 -30,360 -28,410 C-26,450 -36,480 -52,506', NH, 6) + ln('M-50,514 H34', NH, 5))
        + p(S1, 'url(#ws18r)', 9, K) + grain(S1, 'ws18s1', RD, -56, 14, 60) + ln('M90,-14 Q250,-78 410,-14', RL, 6) + p(S2, 'url(#ws18g)', 9, K) + grain(S2, 'ws18s2', GD, 96, 13, 44) + ln('M90,136 Q250,98 410,136', GL, 6)
        + word('ws18a', 'WORLD', 112, 306) + word('ws18b', 'SERIES', 108, 312)
        + SL.map((d, i) => p(d, 'url(#ws18w)', 8, K) + grain(d, 'ws18q' + i, '#A9702A', seat[i][0] + 9, 3, 0)).join('') + p(FR, 'url(#ws18w)', 9, K) + grain(FR, 'ws18fr', '#A9702A', 396, 3, 0)
        + mir(p(POST, 'url(#ws18n)', 9, K) + ln('M-4,-28 C-2,-36 8,-38 14,-32 M-4,-12 V228', NH, 6) + bolt(14, 14) + bolt(14, 76) + bolt(14, 146) + p(ARM, 'url(#ws18y)', 9, K) + ln('M-50,212 C-50,200 -34,200 -16,204 L22,210', C, 5) + dot(-46, 220, 6, YD))
        + p(PL, 'url(#ws18y)', 9, K) + p('M250,362 C350,362 410,382 410,412 C410,442 350,462 250,462 C150,462 90,442 90,412 C90,382 150,362 250,362 Z', 'url(#ws18n)', 5, K) + yr(K, halo(K, 14), 4) + yr('url(#ws18c)')
        + `<rect data-edge="" x="-40" y="-84" width="580" height="620" fill="none"/>`; } };

  // 2019: the goggles that players put on when the champagne comes out
  out['ws_2019.png'] = { colors: ['#14213D', '#C8102E', '#0E5A3C', '#F0D48A'],
    about: "Protective equipment for the last night of the season. The 2019 logo is a pair of goggles, one lens in the Americas' red and the other in the World's green, with champagne behind them. Clubs have been spraying the stuff at one another for generations, and it stings. The goggles are new. In 2015 a newspaper went looking for the oldest photograph of them at a baseball celebration, and found one from 2002. Only one of the two clubs will need a pair. No club appears on it.",
    svg: () => {
      const n1 = v => (+v).toFixed(1);
      const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
      const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
      const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
      const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
      const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
      const clip = (id, d, s) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${s}</g>`;
      const mir = s => s + `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
      const R = '#C8102E', RD = '#7E0820', RL = '#EE4A5E', GR = '#0E5A3C', GD = '#06301F', GL = '#2A8F63', K = '#0A1226', N = '#14213D', NL = '#33497A', NH = '#7389BF', C = '#FFFBEF', Y = '#E0A93A', YL = '#F9DB86', YD = '#9A6A1A', FD = '#F3DDA0';
      // the frame dips for the nose; the lens follows it
      const FR = 'M60,172 C130,152 370,152 440,172 C500,190 524,236 520,296 C516,372 486,432 412,438 C352,442 322,424 298,392 C282,370 268,360 250,360 C232,360 218,370 202,392 C178,424 148,442 88,438 C14,432 -16,372 -20,296 C-24,236 0,190 60,172 Z';
      const LN = 'M72,202 C140,186 360,186 428,202 C472,214 490,248 487,296 C484,360 460,402 408,406 C362,408 340,396 320,368 C300,340 278,328 250,328 C222,328 200,340 180,368 C160,396 138,408 92,406 C40,402 16,360 13,296 C10,248 28,214 72,202 Z';
      const ST = 'M-14,262 C-40,40 84,-104 250,-104 C416,-104 540,40 514,262 L450,220 C458,70 372,-34 250,-34 C128,-34 42,70 50,220 Z';
      const yr = (f, e = '', dy = 0) => `<text x="250" y="${136 + dy}" font-family="Franklin Gothic Heavy" font-size="168" fill="${f}" text-anchor="middle" textLength="312" lengthAdjust="spacingAndGlyphs"${e}>2019</text>`;
      const tx = (x, t, w, f, e = '', dy = 0) => `<text x="${x}" y="${336 + dy}" font-family="Impact" font-size="124" fill="${f}" text-anchor="middle" textLength="${w}" lengthAdjust="spacingAndGlyphs"${e}>${t}</text>`;
      const word = (x, t, w) => tx(x, t, w, K, halo(K, 14), 5) + tx(x, t, w, K, halo(K, 11)) + tx(x, t, w, 'url(#ws19c)');
      // what comes out of the bottle, seen through the strap
      const IN = 'M40,230 C40,60 130,-40 250,-40 C370,-40 460,60 460,230 Z';
      const BUB = [[92, 150, 13], [70, 120, 7], [112, 96, 9], [420, 146, 12], [398, 104, 8], [438, 116, 6], [150, 30, 10], [178, 0, 6], [344, 24, 9], [318, -8, 7], [250, -14, 9], [214, -6, 5], [128, 52, 6], [376, 56, 6], [286, 0, 5]];
      const all = (c, w) => p(FR, c, w, c) + p(ST, c, w, c) + p('M40,220 C40,60 130,-40 250,-40 C370,-40 460,60 460,220 Z', c, w, c);
      const stitch = 'M4,206 C2,40 106,-70 250,-70 C394,-70 498,40 496,206';
      const fizz = [[60, 372, 7], [84, 388, 4], [140, 214, 5], [226, 226, 8], [246, 246, 5], [252, 292, 7], [246, 316, 4], [440, 374, 8], [414, 390, 5], [330, 212, 5], [462, 340, 5], [38, 342, 5]];
      return `<defs>${lin('ws19r', [[0, RL], [.4, R], [1, RD]])}${lin('ws19g', [[0, GL], [.4, GR], [1, GD]])}${lin('ws19c', [[0, '#FFFFFF'], [.6, C], [1, FD]])}${lin('ws19y', [[0, YL], [.5, Y], [1, YD]])}${lin('ws19n', [[0, NL], [.5, N], [1, K]])}${lin('ws19f', [[0, '#FFE9A8'], [1, Y]])}</defs>`
        + [[K, 50], [C, 34], [K, 14]].map(([c, w]) => all(c, w)).join('')
        + p(IN, 'url(#ws19f)') + BUB.map(([x, y, r]) => dot(x, y, r, '#FFF7DC', 3.5, YD) + dot(x - r * .3, y - r * .3, n1(r * .28), '#fff')).join('')
        + clip('ws19s', ST, p('M-60,-120 H560 V280 H-60 Z', 'url(#ws19n)') + ln(stitch, Y, 20) + ln(stitch, N, 10) + ln(stitch, YL, 4, ' stroke-dasharray="11 12"')) + p(ST, 'none', 10, K)
        + p('M222,-112 H278 V-26 H222 Z', 'url(#ws19y)', 8, K) + p('M236,-94 H264 V-44 H236 Z', N, 5, K)
        + p(FR, 'url(#ws19n)', 10, K) + ln('M-2,300 C2,366 28,416 90,420 M502,300 C498,366 472,416 410,420', NH, 6)
        + clip('ws19l', LN, p('M0,170 H250 V420 H0 Z', 'url(#ws19r)') + p('M250,170 H500 V420 H250 Z', 'url(#ws19g)') + p('M60,180 L130,180 L30,420 L-40,420 Z M154,180 L172,180 L72,420 L54,420 Z', '#fff', 0, 'none', ' opacity=".18"') + p('M330,180 L400,180 L300,420 L230,420 Z M424,180 L442,180 L342,420 L324,420 Z', '#fff', 0, 'none', ' opacity=".16"') + ln('M250,170 V420', K, 8)) + p(LN, 'none', 9, K)
        + word(132, 'WORLD', 208) + word(368, 'SERIES', 208)
        + fizz.map(([x, y, r]) => dot(x, y, r, YL, 3, K)).join('')
        + yr(K, halo(K, 26), 7) + yr(K, halo(K, 20)) + yr('url(#ws19c)') 
        + `<rect data-edge="" x="-48" y="-124" width="596" height="582" fill="none"/>`; } };

  // 2021: the bullpen telephone, with the year on its buttons
  out['ws_2021.png'] = { colors: ['#14213D', '#C8102E', '#0E5A3C', '#F0D48A'],
    about: "It rings when somebody is in trouble. The 2021 logo is the telephone between the dugout and the bullpen, with the Americas' red on top, the World's green under it and the year on the buttons. Nobody is sure when the first one was put in. The historians who went looking could not find a date, though one club is said to have had something like it by 1908 or 1909. In a long series the call matters more every night, and by the last game any pitcher on the staff may be asked to get up. No club appears on it.",
    svg: () => {
      const WORDS = {
        WORLD: '207 1009,109 1009,21 239,0 239,0 0,161 0,161 239,138 239,174 670,221 239,198 239,198 0,333 0,333 239,310 239,357 670,394 239,372 239,372 0,497 0,497 239,475 239,387 1009,291 1009,249 623/663 497,663 664q,673 723,682 781q,703 781,723 781q,733 725,743 667q,743 497,743 333q,733 273,724 214q,703 214,683 214q,673 271,663 328q/528 497,528 372q,547 255,566 139q,605 59,619 31q,649 -2q,684 -20q,703 -20,786 -20q,832 137,855 215q,878 396q,878 497,878 707q,831 861,783 1016q,703 1016,625 1016q,576 871,528 726q/1070 219,1070 410,1084 410,1110 410q,1119 405,1129 400q,1136 376,1143 354q,1143 315,1143 276q,1136 253,1129 229q,1119 224,1108 219q,1081 219/1094 1000,925 1000,925 761,950 761,950 239,925 239,925 0,1094 0,1116 0q,1155 5q,1183 14q,1194 22,1227 45q,1247 119,1268 196q,1268 299,1268 377q,1255 440,1243 503q,1223 532,1265 761,1288 761,1288 1000,1176 1000,1108 592,1070 592,1070 761,1094 761/1611 1000,1316 1000,1316 761,1344 761,1344 239,1316 239,1316 0,1493 0,1493 239,1464 239,1464 761,1537 761,1537 600,1611 600/1791 239,1791 761,1802 761,1845 761q,1857 688,1870 615q,1870 505,1870 439q,1864 375,1859 310q,1845 275,1831 239q,1795 239/1791 1000,1646 1000,1646 761,1671 761,1671 239,1646 239,1646 0,1795 0,1846 0q,1878 20,1910 40q,1939 103,1967 166q,1983 274,1992 326q,2000 444q,2000 508,2000 638q,1983 746,1966 852q,1940 909,1914 965q,1884 983,1854 1000q',
        SERIES: '79 1000,3 1000,3 679,79 679,92 810q,130 810,157 810q,157 746,157 712q,147 689,137 665q,104 622,63 566q,44 526,26 490q,13 425,0 361q,0 283,0 144q,31 65,61 -13q,105 -13,150 -13q,180 62,180 0,257 0,257 285,181 285,167 167q,132 167,108 167q,108 229,108 260q,115 275,121 290q,158 344,208 418q,225 451,233 468q,251 528q,257 559,270 630q,270 712,270 838q,239 925,207 1013q,159 1013,115 1013q,79 935/639 1000,318 1000,318 761,344 761,344 239,317 239,317 0,639 0,639 320,551 320,551 239,474 239,474 393,541 393,541 597,474 597,474 761,551 761,551 680,639 680/852 219,852 410,866 410,895 410q,905 405,916 400q,923 376,931 354q,931 315,931 276q,923 253,916 229q,904 224,893 219q,864 219/877 1000,694 1000,694 761,721 761,721 239,694 239,694 0,877 0,902 0q,944 5q,974 14q,987 22,1022 45q,1044 119,1066 196q,1066 299,1066 377q,1053 440,1039 503q,1017 532,1064 761,1088 761,1088 1000,967 1000,893 592,852 592,852 761,877 761/1310 1000,1118 1000,1118 761,1149 761,1149 239,1118 239,1118 0,1310 0,1310 239,1280 239,1280 761,1310 761/1677 1000,1355 1000,1355 761,1382 761,1382 239,1355 239,1355 0,1677 0,1677 320,1589 320,1589 239,1512 239,1512 393,1579 393,1579 597,1512 597,1512 761,1589 761,1589 680,1677 680/1808 1000,1732 1000,1732 679,1808 679,1822 810q,1859 810,1887 810q,1887 746,1887 712q,1877 689,1867 665q,1834 622,1793 566q,1774 526,1756 490q,1743 425,1730 361q,1730 283,1730 144q,1760 65,1791 -13q,1835 -13,1879 -13q,1910 62,1910 0,1986 0,1986 285,1911 285,1897 167q,1862 167,1837 167q,1837 229,1837 260q,1844 275,1851 290q,1888 344,1938 418q,1955 451,1963 468q,1981 528q,1987 559,2000 630q,2000 712,2000 838q,1969 925,1937 1013q,1889 1013,1844 1013q,1808 935',
        N2: '1486 687,2000 687,1979 1000,4 1000,0 970q,0 969,0 830q,150 719,227 662q,498 550q,692 493,1021 395q,1115 352,1210 308q,1210 262,1210 219q,1145 191,1081 162q,953 162,678 162q,678 303,39 295,59 123q,323 51,589 -20q,994 -20,1436 -20q,1711 62,1986 145q,1986 277,1986 363q,1847 436,1704 508q,1302 591,978 657q,867 691,755 726q,696 771,1477 771',
        N0: '757 495,757 682q,822 740,887 798q,1003 798,1119 798q,1181 737,1243 677q,1243 495,1243 305q,1178 248,1111 192q,999 192,889 192q,824 248,757 305q/0 495,0 249q,296 115,591 -20q,999 -20,1424 -20q,1713 119,2000 259q,2000 495,2000 743q,1703 876,1405 1009q,999 1009,576 1009q,287 870,0 731q',
        N1: '2000 1000,0 1000,0 770,476 770,476 318,346 328q,120 328,48 328q,0 326,0 104,29 105q,60 105,375 105q,644 68,918 31q,1036 -20,1538 -20,1538 770,2000 770',
      };
      const n1 = v => (+v).toFixed(1), P = q => q.map(n1).join(',');
      const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
      const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
      const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
      const lin = (id, stops) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
      const clip = (id, d, s) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${s}</g>`;
      const mir = s => s + `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
      const word = (w, f) => WORDS[w].split('/').map(c => { const q = c.split(',').map(s => { const [x, y] = s.split(' '); return [x / 2000, parseFloat(y) / 1000, !y.endsWith('q')]; }), r = [];
        q.forEach((a, i) => { const b = q[(i + 1) % q.length]; r.push(a); if (!a[2] && !b[2]) r.push([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, true]); });
        while (!r[0][2]) r.push(r.shift());
        const o = []; for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length], d = r[(i + 2) % r.length]; if (!a[2]) continue; const n = b[2] ? Math.max(1, Math.ceil(Math.hypot((b[0] - a[0]) * 6, b[1] - a[1]) * 8)) : 6;
          for (let j = 0; j < n; j++) { const t = j / n; o.push(b[2] ? f(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t) : f(...[0, 1].map(k => (1 - t) * (1 - t) * a[k] + 2 * t * (1 - t) * b[k] + t * t * d[k]))); } }
        return 'M' + o.map(P).join(' L') + ' Z'; }).join(' ');
      const env = (x0, x1, top, bot) => (u, v) => { const x = x0(v) + (x1(v) - x0(v)) * u, a = top(x), b = bot(x); return [x, a + (b - a) * v]; };
      const RD = '#7E0820', R = '#C8102E', RL = '#EE4A5E', GR = '#0E5A3C', GD = '#06301F', GL = '#2A8F63', K = '#0A1226', N = '#14213D', NL = '#3B5488', NH = '#8FA5D4', C = '#FFFBEF', Y = '#E0A93A', YL = '#F9DB86', YD = '#9A6A1A', FD = '#F3DDA0';
      const HS = 'M-32,72 C-34,-6 90,-58 250,-58 C410,-58 534,-6 532,72 C532,106 512,120 470,120 H420 C388,120 378,104 376,80 C374,52 330,40 250,40 C170,40 126,52 124,80 C122,104 112,120 80,120 H30 C-12,120 -32,106 -32,72 Z';
      const BODY = 'M156,84 H344 C372,84 386,104 400,146 C420,206 462,330 484,424 C492,470 474,492 432,492 H68 C26,492 8,470 16,424 C38,330 80,206 100,146 C114,104 128,84 156,84 Z';
      const CR = 'M136,104 V56 C136,42 172,42 172,56 V104 Z', FT = 'M56,480 H132 V508 Q132,516 124,516 H64 Q56,516 56,508 Z';
      const all = (c, w) => p(HS, c, w, c) + p(BODY, c, w, c) + mir(p(FT, c, w, c)) + p('M150,30 H350 V110 H150 Z', c, w, c);
      const a = word('WORLD', env(v => 128 - 18 * v, v => 372 + 18 * v, () => 150, () => 220)), b = word('SERIES', env(v => 100 - 18 * v, v => 400 + 18 * v, () => 271, () => 341));
      const wd = d => p(d, K, 13, K) + `<g transform="translate(0 4)">${p(d, K, 10, K)}</g>` + p(d, 'url(#ws21c)');
      const key = (i, t) => { const x = 86 + i * 84; return `<rect x="${x}" y="384" width="76" height="82" rx="13" fill="${YD}" stroke="${K}" stroke-width="8"/><rect x="${x + 4}" y="386" width="68" height="66" rx="10" fill="url(#ws21y)"/>` + ln(`M${x + 14},393 H${x + 58}`, C, 5) + p(NUM(t, x), K); };
      const NUM = (t, x) => word('N' + t, env(() => x + (t === '1' ? 22 : 15), () => x + (t === '1' ? 54 : 61), () => 401, () => 443));
      const holes = x => [[0, 0], [-15, 0], [15, 0], [-8, -12], [8, -12], [-8, 12], [8, 12]].map(([i, j]) => dot(x + i, 78 + j, 3.6, K)).join('');
      return `<defs>${lin('ws21r', [[0, RL], [.45, R], [1, RD]])}${lin('ws21g', [[0, GL], [.45, GR], [1, GD]])}${lin('ws21n', [[0, NL], [.45, N], [1, K]])}${lin('ws21c', [[0, '#FFFFFF'], [.6, C], [1, FD]])}${lin('ws21y', [[0, YL], [.6, '#F0C75E'], [1, Y]])}</defs>`
        + [[K, 50], [C, 34], [K, 14]].map(([c, w]) => all(c, w)).join('') + p('M150,30 H350 V110 H150 Z', K)
        + mir(p(FT, 'url(#ws21n)', 9, K))
        + p(BODY, 'url(#ws21r)', 10, K) + clip('ws21b', BODY, p('M0,246 H500 V372 H0 Z', 'url(#ws21g)') + p('M0,366 H500 V500 H0 Z', 'url(#ws21n)') + ln('M0,246 H500 M0,366 H500', K, 18) + ln('M0,246 H500 M0,366 H500', Y, 7) + ln('M126,120 C116,140 106,170 100,190', RL, 7) + ln('M66,276 C58,300 52,326 48,344', GL, 7) + ln('M36,396 C30,420 28,440 34,460', NH, 7)) + p(BODY, 'none', 10, K)
        + wd(a) + wd(b) + [...'2021'].map((t, i) => key(i, t)).join('')
        + mir(p(CR, 'url(#ws21y)', 8, K))
        + p(HS, 'url(#ws21n)', 11, K) + ln('M-10,54 C4,0 110,-36 250,-36 C390,-36 496,0 510,54', NH, 8) + ln('M150,22 C200,12 300,12 350,22', K, 6) + mir(p('M-31,80 C-26,106 -8,118 30,118 H80 C108,118 122,106 124,84 Z', 'url(#ws21y)', 8, K) + ln('M2,68 H92', NH, 0)) 
        + `<rect data-edge="" x="-52" y="-78" width="604" height="616" fill="none"/>`; } };

  // 2022: a tower of floodlights with the year in the lamps that are lit, an arm of lettered steel for each sub-league (ws_2022.png)
  out['ws_2022.png'] = { colors: ['#14213D', '#C8102E', '#0E5A3C', '#F0D48A'],
    about: 'Somebody has thrown the switch. The 2022 logo is a tower of floodlights with the year spelled out in the lamps that are on, a red girder over them for the Americas and a green one under them for the World. The big leagues first played at night on May 24, 1935, in Cincinnati, under 632 lamps. Their World Series waited until October 13, 1971, in Pittsburgh. This series is played in October and November, when it gets dark early and can be cold by the seventh inning, and anyone still in the park by then has earned the extra innings. No club appears on it.',
    svg: () => {
      const WORDS = {
        WORLD: '560 0,479 1000,316 1000,266 448,219 1000,78 1000,0 0,124 0,159 462,207 0,363 0,400 462,447 0/607 829,607 185,607 -9q,765 -9,922 -9q,922 184,922 828,922 915q,835 1009q,765 1009,607 1009q/787 840,787 158,787 128q,765 128,741 128q,741 158,741 840,741 870q,765 870,787 870q/1323 1001,1185 1001,1163 959q,1163 760,1163 759,1163 699,1165 574q,1165 571,1165 520q,1122 520,1122 1000,984 1000,984 0,1154 0,1213 0q,1299 85q,1299 177,1299 297,1299 414q,1214 455,1300 487q,1300 620,1297 729,1297 969q/1165 346,1165 181,1165 129q,1122 129,1122 399,1165 399q/1634 1000,1374 1000,1374 0,1512 0,1512 872,1634 872/1684 1000,1684 0,1856 0,1912 0q,2000 97q,2000 197,2000 803,2000 896q,1918 1000q,1857 1000/1861 819,1861 181,1861 129q,1822 129,1822 872,1861 872q',
        SERIES: '0 600,131 600,131 829,131 863q,158 863,184 863q,184 829,184 711,184 656q,136 583,45 447q,0 354q,0 298,0 185,0 -9q,166 -9,315 -9q,315 168,315 341,184 341,184 157,184 127q,163 127,137 127q,137 185,140 250,140 305q,189 379,278 511q,327 616q,327 682,327 810,327 1009q,161 1009,0 1009q,0 828/672 1000,390 1000,390 0,670 0,670 129,534 129,534 399,656 399,656 520,534 520,534 872,672 872/1082 1001,939 1001,915 959q,915 760,915 759,916 699,918 574q,918 571,918 520q,873 520,873 1000,729 1000,729 0,907 0,967 0q,1057 85q,1057 177,1057 297,1057 414q,968 455,1058 487q,1058 620,1055 729,1055 969q/918 346,918 181,918 129q,873 129,873 399,918 399q/1275 1000,1131 1000,1131 0,1275 0/1617 1000,1336 1000,1336 0,1616 0,1616 129,1480 129,1480 399,1602 399,1602 520,1480 520,1480 872,1617 872/1673 600,1804 600,1804 829,1804 863q,1831 863,1857 863q,1857 829,1857 711,1857 656q,1809 583,1717 447q,1673 354q,1673 298,1673 185,1673 -9q,1839 -9,1988 -9q,1988 168,1988 341,1857 341,1857 157,1857 127q,1835 127,1810 127q,1810 185,1813 250,1813 305q,1861 379,1951 511q,2000 616q,2000 682,2000 810,2000 1009q,1833 1009,1673 1009q,1673 828',
      };
      const n1 = v => (+v).toFixed(1);
      const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
      const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
      const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
      const dot = (x, y, r, fill, w = 0, stroke = 'none', extra = '') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
      const g = (t, ...s) => `<g transform="${t}">${s.join('')}</g>`;
      const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
      const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
      const P = q => q.map(n1).join(',');
      const range2 = (n, f) => Array.from({ length: n }, (_, i) => f(i));
      const word = (w, f) => WORDS[w].split('/').map(c => { const q = c.split(',').map(s => { const [x, y] = s.split(' '); return [x / 2000, parseFloat(y) / 1000, !y.endsWith('q')]; }), r = [];
        q.forEach((a, i) => { const b = q[(i + 1) % q.length]; r.push(a); if (!a[2] && !b[2]) r.push([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, true]); });
        while (!r[0][2]) r.push(r.shift());
        const o = []; for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length], d = r[(i + 2) % r.length]; if (!a[2]) continue; const n = b[2] ? Math.max(1, Math.ceil(Math.hypot((b[0] - a[0]) * 6, b[1] - a[1]) * 8)) : 6;
          for (let j = 0; j < n; j++) { const t = j / n; o.push(b[2] ? f(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t) : f(...[0, 1].map(k => (1 - t) * (1 - t) * a[k] + 2 * t * (1 - t) * b[k] + t * t * d[k]))); } }
        return 'M' + o.map(P).join(' L') + ' Z'; }).join(' ');
      const sil = (f, k, c = '#FFFFFF', q = [50, 34, 14]) => f(k, q[0]) + f(c, q[1]) + f(k, q[2]);
      const RD = '#7E0820', R = '#C8102E', RL = '#EE4A5E', GR = '#0E5A3C', GD = '#06301F', GL = '#2A8F63', K = '#0A1226', N = '#14213D', NL = '#3B5488', NH = '#8FA5D4', C = '#FFFBEF', Y = '#F2B632', YL = '#FFE58A', ST = '#9FB0CC', STL = '#E3EAF6', STD = '#5B6D90';
      // everything on the tower bows upward a little, as it does from the seats
      const bow = (x, y) => [x, y - 20 * (1 - ((x - 250) / 270) ** 2)];
      const pan = (x0, x1, y0, y1, e = 0) => 'M' + range2(17, i => P(bow(x0 + (x1 - x0) * i / 16, y0))).join(' L') + ' L' + range2(17, i => P(bow(x1 + e - (x1 - x0 + 2 * e) * i / 16, y1))).join(' L') + ' Z';
      const TOP = pan(38, 462, 26, 118, 10), BANK = pan(-14, 514, 122, 322), BOT = pan(48, 452, 326, 418, -10);
      const MAST = 'M168,400 H332 L372,530 H128 Z', FOOT = 'M104,516 H396 V546 H104 Z';
      const all = (c, w) => [TOP, BANK, BOT, MAST, FOOT].map(d => p(d, c, w, c)).join('');
      const DIG = { 2: ['111', '001', '111', '100', '111'], 0: ['111', '101', '101', '101', '111'] };
      const lit = (i, j) => { if (j < 1 || j > 5 || i < 1 || i > 15) return false; const n = Math.floor((i - 1) / 4), k = (i - 1) % 4; return k < 3 && DIG['2022'[n]][j - 1][k] === '1'; };
      const lamp = (i, j) => { const [x, y] = bow(250 + (i - 8) * 30.4, 222 + (j - 3) * 27.2), on = lit(i, j);
        return on ? dot(x, y, 20, YL, 0, 'none', ' opacity=".34"') : dot(x, y, 10.5, '#22335C', 3, K) + ln(`M${n1(x - 5)},${n1(y - 3)} a6,6 0 0 1 5,-4`, NL, 3); };
      const glow = (i, j) => { if (!lit(i, j)) return ''; const [x, y] = bow(250 + (i - 8) * 30.4, 222 + (j - 3) * 27.2); return dot(x, y, 13.2, Y, 3, '#7A4A08') + dot(x, y, 10, YL) + dot(x, y, 5.5, '#FFFFFF'); };
      const grid = f => range(17, i => range(7, j => f(i, j)));
      const wd = (w, x0, x1, y0, y1) => word(w, (u, v) => bow(x0 + (x1 - x0) * u, y0 + (y1 - y0) * v));
      const a = wd('WORLD', 82, 418, 41, 105), b = wd('SERIES', 82, 418, 340, 404);
      const plate = (d, f, l, dk, y, x0, x1) => p(d, f, 11, K) + ln('M' + range2(17, i => P(bow(x0 + (x1 - x0) * i / 16, y))).join(' L'), l, 5);
      const bolts = (x, y0, y1) => [x, 500 - x].map(v => [y0, y1].map(y => { const q = bow(v, y); return dot(q[0], q[1], 5.5, ST, 3.5, K); }).join('')).join('');
      const word3 = d => p(d, K, 13, K) + g('translate(0 4)', p(d, K, 10, K)) + p(d, 'url(#ws22c)');
      const brace = 'M176,400 L346,460 M324,400 L154,460 M156,460 L370,524 M344,460 L130,524 M154,460 H346';
      return `<defs>${lin('ws22r', [[0, RL], [.45, R], [1, RD]])}${lin('ws22g', [[0, GL], [.45, GR], [1, GD]])}${lin('ws22n', [[0, '#24386A'], [1, K]])}${lin('ws22c', [[0, '#FFFFFF'], [.6, C], [1, '#F3DDA0']])}${lin('ws22s', [[0, STL], [.5, ST], [1, STD]], 'x1="0" y1="0" x2="1" y2="0"')}</defs>` + sil(all, K, C)
        + p(MAST, N, 10, K) + ln(brace, K, 19) + ln(brace, ST, 9) + ln('M168,400 L128,524 M332,400 L372,524', K, 26) + ln('M168,400 L128,524 M332,400 L372,524', ST, 15) + ln('M164,400 L124,524 M328,400 L368,524', STL, 5)
        + p(FOOT, 'url(#ws22s)', 10, K) + ln('M116,525 H384', '#FFFFFF', 4)
        + p(BANK, 'url(#ws22n)', 12, K) + clip('ws22b', BANK, grid(lamp) + grid(glow)) + p(BANK, 'none', 12, K) + p(pan(-6, 506, 130, 314), 'none', 3.5, NH)
        + plate(TOP, 'url(#ws22r)', RL, RD, 34, 50, 450) + plate(BOT, 'url(#ws22g)', GL, GD, 334, 60, 440) + bolts(58, 48, 100) + bolts(64, 348, 398)
        + word3(a) + word3(b)
        + `<rect data-edge="" x="-46" y="-30" width="592" height="608" fill="none"/>`; } };

  // 2023: a hot dog in its paper tray, the year in mustard (ws_2023.png)
  out['ws_2023.png'] = { colors: ['#14213D', '#C8102E', '#0E5A3C', '#F0D48A'],
    about: 'The 2023 logo is lunch. It is a hot dog in a paper tray, red on the Americas\' side and green on the World\'s, with the year written in mustard. The story goes that hot dogs got their name at a ballpark, the Polo Grounds in New York in about 1901, when a cartoonist could not spell dachshund. Nobody has ever found the cartoon, and students at Yale were already using the words in 1895. The ballpark kept the hot dog anyway. No club appears on it, and the league takes no position on ketchup.',
    svg: () => {
      const n1 = v => (+v).toFixed(1);
      const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
      const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
      const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
      const dot = (x, y, r, fill, w = 0, stroke = 'none', extra = '') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
      const g = (t, ...s) => `<g transform="${t}">${s.join('')}</g>`;
      const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
      const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
      const W = '#FFFFFF';
      const sil = (f, k, c = '#FFFFFF', q = [50, 34, 14]) => f(k, q[0]) + f(c, q[1]) + f(k, q[2]);
      const RD = '#7E0820', R = '#C8102E', RL = '#EE4A5E', GR = '#0E5A3C', GD = '#06301F', GL = '#2A8F63', K = '#0A1226', N = '#14213D', C = '#FFFBEF', Y = '#FFC61A', YL = '#FFE98A', YD = '#B97400', BU = '#E3A04E', BUL = '#F8CF8C', BUH = '#FFEBC4', BUD = '#A7621E', S = '#B5432A', SL = '#E58460', SD = '#6E1D12', FN = 'Rockwell" font-weight="900';
      // everything lies along a shallow curve, smiling
      const y0 = x => 26 * (1 - ((x - 250) / 270) ** 2);
      const roll = (x0, x1, t, b, n = 40) => 'M' + [t, b].map((yy, k) => Array.from({ length: n + 1 }, (_, i) => { const v = (1 - Math.cos(Math.PI * i / n)) / 2, u = k ? 1 - v : v, x = x0 + (x1 - x0) * u, m = (t + b) / 2, h = Math.pow(Math.max(0, 1 - Math.pow(Math.abs(2 * u - 1), 5)), .5); return `${n1(x)},${n1(m + (yy - m) * h + y0(x))}`; }).join(' L')).join(' L') + ' Z';
      const BACK = roll(22, 478, 60, 196), DOG = roll(-34, 534, 102, 206), FRONT = roll(18, 482, 182, 280);
      const TRAY = 'M2,236 Q250,282 498,236 L450,428 Q250,470 50,428 Z', LEFT = 'M2,236 Q126,259 250,259 V449 Q150,449 50,428 Z', RIGHT = 'M250,259 Q374,259 498,236 L450,428 Q350,449 250,449 Z';
      const PAPER = 'M14,250 L30,196 L66,236 L106,200 L146,244 H354 L394,200 L434,236 L470,196 L486,250 Z';
      const TWO = 'M-22,-16 C-20,-38 18,-40 20,-16 C22,4 -14,14 -22,32 C-8,26 6,36 24,28', ZERO = 'M0,-34 C-30,-34 -30,32 0,32 C30,32 30,-34 0,-34 Z', THREE = 'M-20,-26 C-6,-40 22,-36 18,-16 C16,-4 4,-2 -6,-2 C14,-4 26,8 20,22 C14,36 -12,36 -22,22';
      const yr = (c, w, dy = 0) => [[TWO, 142, -3], [ZERO, 214, -1], [TWO, 286, 1], [THREE, 358, 3]].map(([d, x, a]) => g(`translate(${x} ${n1(153 + y0(x) + dy)}) rotate(${a}) scale(1.06)`, ln(d, c, w))).join('');
      const all = (c, w) => [BACK, DOG, FRONT, TRAY, PAPER].map(d => p(d, c, w, c)).join('');
      const word = (id, s, t, w, f, e = '', dy = 0) => `<g transform="translate(0 ${dy})"><text font-family="${FN}" font-size="${s}" fill="${f}" text-anchor="middle"${e}><textPath href="#${id}" startOffset="50%" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text></g>`;
      const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
      const lab = (id, s, t, w) => word(id, s, t, w, K, halo(K, 16), 5) + word(id, s, t, w, K, halo(K, 13)) + word(id, s, t, w, 'url(#ws23c)');
      const seeds = [[60, 96], [92, 84], [128, 92], [166, 80], [206, 88], [246, 78], [288, 88], [326, 80], [366, 92], [404, 84], [438, 98]];
      return `<defs>${lin('ws23r', [[0, RL], [.35, R], [1, RD]])}${lin('ws23g', [[0, GL], [.35, GR], [1, GD]])}${lin('ws23b', [[0, BUH], [.3, BUL], [.65, BU], [1, BUD]])}${lin('ws23k', [[0, BUD], [.5, BU], [1, BUL]])}${lin('ws23s', [[0, SL], [.35, S], [1, SD]])}${lin('ws23c', [[0, '#FFFFFF'], [.6, C], [1, '#F3DDA0']])}<path id="ws23a" d="M20,346 Q250,390 480,346"/><path id="ws23d" d="M50,420 Q250,462 450,420"/></defs>` + g('rotate(-5 250 250)', sil(all, K, C)
        + p(PAPER, C, 9, K) + clip('ws23p', PAPER, range(13, i => range(4, j => (i + j) % 2 ? '' : p(`M${i * 40},${190 + j * 18} h40 v18 h-40 Z`, i < 6 ? R : GR, 0))))
        + p(BACK, 'url(#ws23k)', 11, K) + seeds.map(([x, y], i) => g(`translate(${x} ${n1(y + y0(x) - 2)}) rotate(${i % 2 ? 24 : -18})`, p('M-7,0 C-3,-6 4,-5 8,0 C4,5 -3,6 -7,0 Z', BUH, 2.5, BUD))).join('')
        + p(DOG, 'url(#ws23s)', 11, K) + ln('M-14,' + n1(132 + y0(-14)) + ' ' + range(27, i => { const x = -8 + i * 19.8; return `L${n1(x)},${n1(117 + y0(x))} `; }), '#FFC3A4', 6) + ln('M-8,158 C-2,150 6,150 12,156 M488,156 C494,150 502,150 508,158', SD, 5)
        + p(FRONT, 'url(#ws23b)', 11, K) + ln('M44,' + n1(208 + y0(44)) + ' ' + range(21, i => { const x = 50 + i * 20; return `L${x},${n1(200 + y0(x))} `; }), W, 6)
        + yr(K, 31, 3) + yr(K, 29) + yr(YD, 19, 2) + yr(Y, 17) + g('translate(-3 -4)', yr(YL, 5))
        + p(LEFT, 'url(#ws23r)', 0) + p(RIGHT, 'url(#ws23g)', 0) + clip('ws23t', TRAY, range(2, j => range(26, i => (i + j) % 2 ? '' : p(`M${i * 20 - 6},${n1(212 + j * 17 + y0(i * 20 - 6) * 1.7)} L${i * 20 + 14},${n1(212 + j * 17 + y0(i * 20 + 14) * 1.7)} v17 L${i * 20 - 6},${n1(229 + j * 17 + y0(i * 20 - 6) * 1.7)} Z`, C, 0)))) + p('M250,293 V449', 'none', 7, K) + p(TRAY, 'none', 12, K)  + p('M50,428 L30,346 L74,432 Z M450,428 L470,346 L426,432 Z', K, 0, 'none', ' opacity=".28"')
        + lab('ws23a', 78, 'WORLD', 376) + lab('ws23d', 78, 'SERIES', 350))
        + `<rect data-edge="" x="-68" y="22" width="636" height="462" fill="none"/>`; } };

  // 2024: the dugout's drinks cooler, tipped, with the ice on its way out (ws_2024.png)
  out['ws_2024.png'] = { colors: ['#14213D', '#C8102E', '#0E5A3C', '#F0D48A'],
    about: 'The 2024 logo is the drinks cooler from the end of the dugout, a moment after somebody has picked it up. It is red for the Americas and green for the World, and the ice is already on its way out. Tipping one over a winner came from football. The New York Giants made a habit of it in the middle of the 1980s. The story usually told has their nose tackle Jim Burt emptying a cooler over his coach, Bill Parcells, in October 1984, after a hard week of practice, though some Chicago Bears say they got there first. By the last game of a World Series the nights are cold, and whoever is standing under it does not seem to mind. No club appears on it.',
    svg: () => {
      const n1 = v => (+v).toFixed(1);
      const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
      const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
      const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
      const dot = (x, y, r, fill, w = 0, stroke = 'none', extra = '') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
      const g = (t, ...s) => `<g transform="${t}">${s.join('')}</g>`;
      const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
      const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
      const W = '#FFFFFF';
      const sil = (f, k, c = '#FFFFFF', q = [50, 34, 14]) => f(k, q[0]) + f(c, q[1]) + f(k, q[2]);
      const RD = '#7E0820', R = '#C8102E', RL = '#EE4A5E', GR = '#0E5A3C', GD = '#06301F', GL = '#2A8F63', K = '#0A1226', N = '#14213D', C = '#FFFBEF', Y = '#F4B92E', YL = '#FFE58A', YH = '#FFF6D0', O = '#EE7A12', OL = '#FFB23E', OD = '#C9540A', YD = '#C07E0C', I = '#D8EEFA', IL = '#FFFFFF', ID = '#8DB9D6', FN = 'Rockwell" font-weight="900';
      const JUG = 'M92,150 Q250,196 408,150 L386,452 Q250,496 114,452 Z', RIM = 'M80,122 C80,86 420,86 420,122 V152 C420,196 80,196 80,152 Z', FOOT = 'M104,440 Q250,488 396,440 L392,486 Q250,534 108,486 Z';
      const EAR = 'M400,226 H432 C444,226 448,232 446,244 L440,288 C438,298 432,302 422,302 H394 Z', EARL = 'M100,226 H68 C56,226 52,232 54,244 L60,288 C62,298 68,302 78,302 H106 Z';
      // the wave leaving the open top
      const SPL = 'M108,130 C98,92 108,50 84,14 C114,18 134,32 144,52 C150,14 172,-20 212,-42 C210,-20 214,-6 224,2 C258,-36 310,-48 360,-30 C348,-20 344,-10 346,0 C404,-6 462,20 488,70 C508,110 508,152 498,206 C492,226 472,224 472,204 C472,186 468,172 458,162 C456,186 456,208 448,232 C440,248 422,242 424,226 C428,196 418,160 396,130 C340,152 160,152 108,130 Z';
      const DROP = [[140, -26, 14], [270, -66, 14], [426, -32, 15]];
      const drop = ([x, y, r], c, w, s) => p(`M${x},${y - r * 1.7} C${x + r * .5},${y - r * .8} ${x + r},${y - r * .3} ${x + r},${y + r * .2} A${r},${r} 0 0 1 ${x - r},${y + r * .2} C${x - r},${y - r * .3} ${x - r * .5},${y - r * .8} ${x},${y - r * 1.7} Z`, c, w, s);
      const cube = (x, y, a, s, f = null, w = 0) => g(`translate(${x} ${y}) rotate(${a}) scale(${s})`, f ? p('M0,-32 L30,-16 V18 L0,34 L-30,18 V-16 Z', f, w / s, f) : p('M0,-32 L30,-16 V18 L0,34 L-30,18 V-16 Z', I, 9 / s, K) + p('M0,-32 L30,-16 L0,0 L-30,-16 Z', IL, 0) + p('M0,0 L30,-16 V18 L0,34 Z', ID, 0) + ln('M-20,-4 V8', IL, 6));
      const ICE = [[196, 74, 16, 1.05], [286, 40, -14, 1.25], [374, 80, 22, 1.1], [438, 128, -12, .8]];
      const all = (c, w) => ['M212,462 H288 V500 L282,530 H218 L212,500 Z', JUG, RIM, FOOT, EAR, EARL, SPL].map(d => p(d, c, w, c)).join('') + DROP.map(d => drop(d, c, w, c)).join('');
      const word = (id, s, t, w, f, e = '', dy = 0) => `<g transform="translate(0 ${dy})"><text font-family="${FN}" font-size="${s}" fill="${f}" text-anchor="middle"${e}><textPath href="#${id}" startOffset="50%" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text></g>`;
      const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
      const lab = (id, s, t, w, f = 'url(#ws24c)') => word(id, s, t, w, K, halo(K, 17), 5) + word(id, s, t, w, K, halo(K, 14)) + word(id, s, t, w, f);
      const side = (a, b, c) => lin(a, [[0, c], [.14, b[0]], [.5, b[1]], [1, b[2]]], 'x1="0" y1="0" x2="1" y2="0"');
      return `<defs>${side('ws24r', [RL, R, RD], RD)}${side('ws24g', [GL, GR, GD], GD)}${side('ws24k', ['#3A5488', N, K], N)}${lin('ws24y', [[0, YH], [.4, YL], [1, Y]])}${lin('ws24o', [[0, '#FFD27A'], [.3, OL], [.75, O], [1, OD]])}${lin('ws24e', [[0, YL], [1, YD]])}${lin('ws24c', [[0, '#FFFFFF'], [.6, C], [1, '#F3DDA0']])}<path id="ws24a" d="M92,268 Q250,314 408,268"/><path id="ws24b" d="M96,392 Q250,438 404,392"/><path id="ws24d" d="M100,478 Q250,524 400,478"/></defs>` + g('rotate(16 250 220)', sil(all, K, C)
        + DROP.map(d => drop(d, 'url(#ws24o)', 7, K)).join('')
        + p(EAR, 'url(#ws24e)', 10, K) + p(EARL, 'url(#ws24e)', 10, K) + ln('M66,240 H92 M68,256 H92 M70,272 H92', YH, 5) + ln('M410,256 H436 M408,272 H434', '#8A5A08', 5)
        + p(RIM, 'url(#ws24k)', 11, K) + p('M98,122 C98,100 402,100 402,122 C402,150 98,150 98,122 Z', K, 0)
        + p(SPL, 'url(#ws24o)', 10, K) + ln('M112,40 C122,62 124,86 124,108 M166,56 C168,30 180,6 198,-12 M240,20 C262,-8 296,-22 326,-22 M380,18 C426,22 460,44 474,84 C482,108 484,136 484,160', '#FFFFFF', 7) + ICE.map(q => cube(...q)).join('')
        + p(JUG, 'url(#ws24r)', 0) + clip('ws24j', JUG, p('M60,300 Q250,350 440,300 V520 H60 Z', 'url(#ws24g)', 0) + ln('M80,304 Q250,350 420,304', K, 24) + ln('M80,304 Q250,350 420,304', Y, 11) + ln('M124,200 L134,430', '#FFFFFF', 9, ' opacity=".35"')) + p(JUG, 'none', 11, K)
        + p('M80,126 C92,168 408,168 420,126 V152 C420,196 80,196 80,152 Z', 'url(#ws24k)', 11, K) + ln('M94,152 C130,176 200,180 250,180', '#8FA6D6', 5)
        + p(FOOT, 'url(#ws24k)', 11, K)
        + lab('ws24a', 84, 'WORLD', 268) + lab('ws24b', 84, 'SERIES', 262) + word('ws24d', 50, '20\u2003\u200324', 226, 'url(#ws24y)')
        + p('M226,474 H274 V500 L282,530 H218 L226,500 Z', 'url(#ws24e)', 9, K) + p('M212,462 H288 V484 H212 Z', 'url(#ws24y)', 9, K) + ln('M236,496 L232,518', YH, 5))
        + `<rect data-edge="" x="-6" y="-96" width="546" height="656" fill="none"/>`; } };

  // 2025: the clubs' equipment trunk, packed (ws_2025.png)
  out['ws_2025.png'] = { colors: ['#14213D', '#C8102E', '#0E5A3C', '#F0D48A'],
    about: 'Everything goes in the trunk. The 2025 logo is the one the clubs live out of in October, with the Americas\' red on the lid, the World\'s green on the box and the year on the luggage tag. A World Series is played in two ballparks, and somebody has to pack. The big leagues first tried two games in one city, three in the other and two back in the first in 1924, and that has been the custom ever since, apart from two wartime years when travel was restricted. Nobody knows on the first night how many times the trunk will be opened. It should have room for a trophy, but only one of the two clubs will need it. No club appears on it.',
    svg: () => {
      const n1 = v => (+v).toFixed(1);
      const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
      const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
      const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
      const dot = (x, y, r, fill, w = 0, stroke = 'none', extra = '') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
      const g = (t, ...s) => `<g transform="${t}">${s.join('')}</g>`;
      const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
      const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
      const W = '#FFFFFF';
      const sil = (f, k, c = '#FFFFFF', q = [50, 34, 14]) => f(k, q[0]) + f(c, q[1]) + f(k, q[2]);
      const RD = '#7E0820', R = '#C8102E', RL = '#EE4A5E', GR = '#0E5A3C', GD = '#06301F', GL = '#2A8F63', K = '#0A1226', N = '#14213D', C = '#FFFBEF', Y = '#F0D48A', YL = '#FFE9A8', YH = '#FFF9E2', YD = '#B98A2C', YX = '#7A5714', B = '#8A5A2E', BL = '#BF8650', BD = '#54331A', FN = 'Rockwell" font-weight="900';
      const LID = 'M-30,236 V128 C-30,60 10,24 84,18 Q250,6 416,18 C490,24 530,60 530,128 V236 Z', BOX = 'M-30,226 H530 V448 H-30 Z', FT = 'M-40,430 H540 V478 H-40 Z';
      const TAG = 'M352,470 L386,444 H510 C520,444 526,450 526,460 V540 C526,550 520,556 510,556 H386 L352,530 Z';
      const HD = 'M160,20 C160,-26 190,-44 250,-44 C310,-44 340,-26 340,20 H300 C300,2 286,-6 250,-6 C214,-6 200,2 200,20 Z';
      const T = s => g('rotate(9 360 440)', s);
      const all = (c, w) => [HD, LID, BOX, FT].map(d => p(d, c, w, c)).join('') + [[10, 478], [430, 478]].map(([x, y]) => p(`M${x},${y} h60 v22 h-60 Z`, c, w, c)).join('') + T(p(TAG, c, w, c));
      const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
      const word = (id, s, t, w, f, e = '', dy = 0) => `<g transform="translate(0 ${dy})"><text font-family="${FN}" font-size="${s}" fill="${f}" text-anchor="middle"${e}><textPath href="#${id}" startOffset="50%" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text></g>`;
      const lab = (id, s, t, w, f = 'url(#ws25c)') => word(id, s, t, w, K, halo(K, 20), 5) + word(id, s, t, w, K, halo(K, 17)) + word(id, s, t, w, f);
      const nail = (x, y) => dot(x, y, 5, YL, 3.5, K);
      const strap = (x, y0, y1) => p(`M${x},${y0} h30 V${y1} h-30 Z`, 'url(#ws25w)', 7, K) + ln(`M${x + 8},${y0 + 8} V${y1 - 8}`, BL, 4);
      const corner = (x, y, sx, sy) => g(`translate(${x} ${y}) scale(${sx} ${sy})`, p('M0,0 H66 C66,40 40,66 0,66 Z', 'url(#ws25y)', 8, K) + nail(18, 18) + nail(46, 16) + nail(16, 46));
      const latch = x => p(`M${x - 25},194 h50 v36 h-50 Z`, 'url(#ws25y)', 8, K) + p(`M${x - 18},222 h36 v44 c0,14 -36,14 -36,0 Z`, 'url(#ws25y)', 8, K) + dot(x, 246, 7, K) + p(`M${x - 3},246 h6 v14 h-6 Z`, K) + ln(`M${x - 14},204 h28`, YH, 5);
      return `<defs>${lin('ws25r', [[0, RL], [.4, R], [1, RD]])}${lin('ws25g', [[0, GL], [.4, GR], [1, GD]])}${lin('ws25y', [[0, YH], [.35, Y], [1, YD]])}${lin('ws25w', [[0, B], [1, BD]])}${lin('ws25c', [[0, W], [.55, C], [1, YL]])}<path id="ws25a" d="M60,176 Q250,164 440,176"/><path id="ws25b" d="M60,398 H440"/></defs>` + sil(all, K)
        + p(HD, 'url(#ws25w)', 10, K) + ln('M182,8 C184,-18 206,-26 250,-26 C294,-26 316,-18 318,8', BL, 6, ' stroke-dasharray="11 9"')
        + [[10, 474], [430, 474]].map(([x, y]) => p(`M${x},${y} h60 v26 h-60 Z`, '#2A3558', 9, K)).join('')
        + p(BOX, 'url(#ws25g)', 11, K) + p(LID, 'url(#ws25r)', 11, K)
        + clip('ws25l', LID, ln('M-20,120 C-18,72 20,42 84,36 Q250,24 416,36', '#FF9AA6', 8, ' opacity=".8"') + p('M-40,206 H540 V240 H-40 Z', RD))
        + clip('ws25x', BOX, p('M-40,226 H540 V262 H-40 Z', GD, 0, 'none', ' opacity=".8"') + ln('M36,300 V420', '#FFFFFF', 0))
        + strap(4, 58, 226) + strap(466, 58, 226) + strap(4, 236, 446) + strap(466, 236, 446)
        + p('M-40,214 H540 V240 H-40 Z', 'url(#ws25y)', 9, K) + range(15, i => i == 3 || i == 11 ? '' : nail(-18 + i * 38.3, 227))
        + p(FT, 'url(#ws25w)', 10, K) + ln('M-28,444 H528', BL, 5) + corner(-36, 478, 1, -1) + corner(536, 478, -1, -1)
        + p(LID, 'none', 11, K) + latch(100) + latch(400)
        + lab('ws25a', 118, 'WORLD', 390) + lab('ws25b', 118, 'SERIES', 390)
        + ln('M340,-10 C400,40 470,300 380,490', K, 0)
        + T(p(TAG, 'url(#ws25y)', 10, K) + p('M364,474 L390,456 H508 C512,456 514,458 514,462 V538 C514,542 512,544 508,544 H390 L364,526 Z', 'none', 4, YX) + dot(376, 500, 9, K) + `<text x="450" y="522" font-family="${FN}" font-size="58" fill="${N}" text-anchor="middle" textLength="112" lengthAdjust="spacingAndGlyphs">2025</text>`)
        + ln('M376,498 C352,498 340,480 346,452', K, 13) + ln('M376,498 C352,498 340,480 346,452', BL, 6)
        + `<rect data-edge="" x="-58" y="-62" width="616" height="650" fill="none"/>`; } };

  // 2026: an umbrella, for the weeks the last games are played in (ws_2026.png)
  out['ws_2026.png'] = { colors: ['#14213D', '#C8102E', '#0E5A3C', '#F0D48A'],
    about: 'The World Series is played late enough in the year to need an umbrella. The 2026 logo is one, with panels in turn for the Americas and the World, red and green, and the year on a plate at the handle. Rain has had its say in the big leagues\' series many times. In 1975 the sixth game waited three days for it to stop. In 2008, for the first time, a World Series game was suspended in the middle, tied in the sixth inning, and finished two nights later. Everybody came back, and most of them probably brought one of these. No club appears on it.',
    svg: () => {
      const n1 = v => (+v).toFixed(1);
      const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
      const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
      const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
      const dot = (x, y, r, fill, w = 0, stroke = 'none', extra = '') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
      const g = (t, ...s) => `<g transform="${t}">${s.join('')}</g>`;
      const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
      const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
      const W = '#FFFFFF';
      const sil = (f, k, c = '#FFFFFF', q = [50, 34, 14]) => f(k, q[0]) + f(c, q[1]) + f(k, q[2]);
      const RD = '#7E0820', R = '#C8102E', RL = '#EE4A5E', GR = '#0E5A3C', GD = '#06301F', GL = '#2A8F63', K = '#0A1226', N = '#14213D', C = '#FFFBEF', Y = '#F0D48A', YL = '#FFE9A8', YH = '#FFF9E2', YD = '#B98A2C', B = '#8A5A2E', BL = '#BF8650', BD = '#54331A', FN = 'Bernard MT Condensed, Rockwell';
      // four panels: seams from the tip, a scallop between each pair of ribs
      const X = [-50, 92, 250, 408, 550], Yh = [312, 330, 336, 330, 312], q = [[-50, 60], [150, 78], [350, 78], [550, 60]];
      const DOME = 'M250,-6 C70,-6 -44,120 -50,312 Q24,262 92,330 Q170,278 250,336 Q330,278 408,330 Q476,262 550,312 C544,120 430,-6 250,-6 Z';
      const seam = ['M250,-6 C160,40 104,170 92,330', 'M250,-6 V336', 'M250,-6 C340,40 396,170 408,330'];
      const PN = ['M250,-6 C70,-6 -44,120 -50,312 Q24,262 92,330 C104,170 160,40 250,-6 Z', 'M250,-6 C160,40 104,170 92,330 Q170,278 250,336 Z', 'M250,-6 C340,40 396,170 408,330 Q330,278 250,336 Z', 'M250,-6 C430,-6 544,120 550,312 Q476,262 408,330 C396,170 340,40 250,-6 Z'];
      const TIP = 'M240,-2 L244,-44 C244,-54 256,-54 256,-44 L260,-2 Z';
      const HK = 'M250,440 V560 C250,612 176,612 176,560', SH = 'M250,300 V470', TAG = 'M126,392 H374 C386,392 392,398 392,410 V474 C392,486 386,492 374,492 H126 C114,492 108,486 108,474 V410 C108,398 114,392 126,392 Z';
      const T = s => g('rotate(6 250 270)', s);
      const beads = X.map((x, i) => [x, Yh[i] + 4]);
      const all = (c, w) => T(p(DOME, c, w, c) + p(TIP, c, w, c) + ln(SH, c, w + 14) + ln(HK, c, w + 34) + p(TAG, c, w, c) + beads.map(([x, y]) => dot(x, y, 9, c, w, c)).join(''));
      const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
      const word = (id, s, t, w, f, e = '', dy = 0) => `<g transform="translate(0 ${dy})"><text font-family="${FN}" font-size="${s}" fill="${f}" text-anchor="middle"${e}><textPath href="#${id}" startOffset="50%" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text></g>`;
      const lab = (id, s, t, w, f = 'url(#ws26c)') => word(id, s, t, w, K, halo(K, 21), 6) + word(id, s, t, w, K, halo(K, 18)) + word(id, s, t, w, f);
      return `<defs>${lin('ws26r', [[0, RL], [.45, R], [1, RD]])}${lin('ws26g', [[0, GL], [.45, GR], [1, GD]])}${lin('ws26y', [[0, YH], [.35, Y], [1, YD]])}${lin('ws26w', [[0, BL], [.5, B], [1, BD]], 'x1="0" y1="0" x2="1" y2="0"')}${lin('ws26n', [[0, '#33477A'], [.5, N], [1, K]])}${lin('ws26c', [[0, W], [.55, C], [1, YL]])}<path id="ws26a" d="M62,156 Q250,76 438,156"/><path id="ws26b" d="M-10,272 Q250,190 510,272"/></defs>` + sil(all, K)
        + T(ln(SH, K, 26) + ln(SH, Y, 11) + ln('M247,300 V470', YH, 4)
          + ln(HK, K, 46) + ln(HK, 'url(#ws26w)', 27) + ln('M244,470 V560 C244,600 182,600 182,562', BL, 6) + ln('M237,506 H263', K, 34) + ln('M238,506 H262', Y, 20)
          // the ribs underneath
          + p('M-46,312 Q250,250 546,312 L408,330 L250,336 L92,330 Z', K)
          + PN.map((d, i) => p(d, i % 2 ? 'url(#ws26g)' : 'url(#ws26r)', 9, K)).join('')
          + clip('ws26x', DOME, ln('M-22,268 C-6,130 70,40 190,14', '#FF9AA6', 9, ' opacity=".8"') + ln('M112,300 C122,190 158,90 220,36', '#7FD0A8', 6, ' opacity=".6"') + ln('M268,300 V60', '#FF9AA6', 5, ' opacity=".5"') + ln('M426,300 C416,190 376,90 312,40', '#7FD0A8', 6, ' opacity=".5"') + ln('M-50,302 Q24,252 92,320 Q170,268 250,326 Q330,268 408,320 Q476,252 550,302', Y, 6))
          + p(DOME, 'none', 11, K) + p(TIP, 'url(#ws26y)', 8, K) + p('M226,2 Q250,-16 274,2 L268,12 Q250,2 232,12 Z', 'url(#ws26y)', 7, K)
          + beads.map(([x, y]) => dot(x, y, 9, Y, 7, K)).join('')
          + lab('ws26a', 104, 'WORLD', 326) + lab('ws26b', 118, 'SERIES', 452)
          + p(TAG, 'url(#ws26n)', 10, K) + p('M130,406 H370 C376,406 378,408 378,414 V470 C378,476 376,478 370,478 H130 C124,478 122,476 122,470 V414 C122,408 124,406 130,406 Z', 'none', 4, Y)
          + `<text x="250" y="472" font-family="${FN}" font-size="84" fill="url(#ws26y)" text-anchor="middle" textLength="216" lengthAdjust="spacingAndGlyphs"${halo(K, 8)}>2026</text>`)
        + `<rect data-edge="" x="-94" y="-86" width="680" height="724" fill="none"/>`; } };

  // 2027: a television set (ws_2027.png)
  out['ws_2027.png'] = { colors: ['#14213D', '#C8102E', '#0E5A3C', '#F0D48A'],
    about: 'The 2027 logo is a television set, for everyone who is not at the ballpark. The top of the screen is red for the Americas, the bottom is green for the World, and the year is where the channel would be. The big leagues first put their World Series on television in 1947. About 3.9 million people saw some of it, by one estimate at the time, and most of them were in bars, because hardly anybody had a set at home. The picture was not very good. A set like this one gets better if somebody stands beside it and holds the antenna, and that person never sees the game. No club appears on the screen.',
    svg: () => {
      const n1 = v => (+v).toFixed(1);
      const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
      const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
      const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
      const dot = (x, y, r, fill, w = 0, stroke = 'none', extra = '') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
      const g = (t, ...s) => `<g transform="${t}">${s.join('')}</g>`;
      const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
      const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
      const W = '#FFFFFF';
      const sil = (f, k, c = '#FFFFFF', q = [50, 34, 14]) => f(k, q[0]) + f(c, q[1]) + f(k, q[2]);
      const RD = '#7E0820', R = '#C8102E', RL = '#EE4A5E', GR = '#0E5A3C', GD = '#06301F', GL = '#2A8F63', K = '#0A1226', N = '#14213D', NL = '#3B5088', C = '#FFFBEF', Y = '#F0D48A', YL = '#FFE9A8', YH = '#FFF9E2', YD = '#B98A2C', FN = 'Bodoni MT Black';
      const CAB = 'M-34,44 C-34,14 -16,0 14,0 H486 C516,0 534,14 534,44 V424 C534,452 516,466 486,466 H14 C-16,466 -34,452 -34,424 Z';
      const SCR = 'M22,54 C100,38 400,38 478,54 C492,120 492,262 478,328 C400,344 100,344 22,328 C8,262 8,120 22,54 Z';
      const LEG = 'M44,460 H98 L62,548 H34 Z', LEG2 = 'M456,460 H402 L438,548 H466 Z', BAS = 'M196,2 C200,-26 226,-38 250,-38 C274,-38 300,-26 304,2 Z';
      const E1 = 'M236,-26 L112,-164', E2 = 'M264,-26 L402,-150';
      const all = (c, w) => [CAB, LEG, LEG2, BAS].map(d => p(d, c, w, c)).join('') + ln(E1, c, w + 10) + ln(E2, c, w + 10) + dot(112, -164, 14, c, w, c) + dot(402, -150, 14, c, w, c);
      const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
      const word = (id, s, t, w, f, e = '', dy = 0) => `<g transform="translate(0 ${dy})"><text font-family="${FN}" font-size="${s}" fill="${f}" text-anchor="middle"${e}><textPath href="#${id}" startOffset="50%" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text></g>`;
      const lab = (id, s, t, w, f = 'url(#ws27c)') => word(id, s, t, w, K, halo(K, 22), 5) + word(id, s, t, w, K, halo(K, 18)) + word(id, s, t, w, f);
      const knob = (x, a) => dot(x, 404, 33, 'url(#ws27y)', 8, K) + range(12, i => ln(`M${n1(x + 25 * Math.cos(i * .5236))},${n1(404 + 25 * Math.sin(i * .5236))} L${n1(x + 29 * Math.cos(i * .5236))},${n1(404 + 29 * Math.sin(i * .5236))}`, YD, 4)) + dot(x, 404, 17, YL, 5, K) + g(`rotate(${a} ${x} 404)`, ln(`M${x},404 V390`, K, 6));
      return `<defs>${lin('ws27r', [[0, RL], [.5, R], [1, RD]])}${lin('ws27g', [[0, GL], [.5, GR], [1, GD]])}${lin('ws27y', [[0, YH], [.35, Y], [1, YD]])}${lin('ws27n', [[0, NL], [.3, '#22335F'], [1, K]])}${lin('ws27c', [[0, W], [.55, C], [1, YL]])}<path id="ws27a" d="M50,172 Q250,152 450,172"/><path id="ws27b" d="M50,296 Q250,316 450,296"/></defs>` + sil(all, K)
        + p(LEG, 'url(#ws27y)', 9, K) + p(LEG2, 'url(#ws27y)', 9, K)
        + [[E1, 112, -164], [E2, 402, -150]].map(([d, x, y]) => ln(d, K, 24) + ln(d, Y, 9) + dot(x, y, 14, 'url(#ws27y)', 7, K) + dot(x - 4, y - 5, 3.5, W)).join('')
        + p(BAS, 'url(#ws27y)', 9, K) + ln('M214,-10 C222,-22 236,-26 250,-26', YH, 5)
        + p(CAB, 'url(#ws27n)', 11, K) + ln('M-16,60 V46 C-16,28 -4,18 16,18 H200', '#8EA3D8', 6)
        + p('M12,42 C100,24 400,24 488,42 C504,116 504,266 488,340 C400,358 100,358 12,340 C-4,266 -4,116 12,42 Z', 'url(#ws27y)', 8, K)
        + clip('ws27s', SCR, p('M0,30 H500 V191 H0 Z', 'url(#ws27r)') + p('M0,191 H500 V350 H0 Z', 'url(#ws27g)') + range(21, i => ln(`M0,${44 + i * 15} H500`, '#000000', 3, ' opacity=".16"')) + p('M22,54 C60,44 120,42 170,42 L70,340 H0 V54 Z', W, 0, 'none', ' opacity=".13"') + p('M196,40 H226 L126,344 H96 Z', W, 0, 'none', ' opacity=".11"') + ln('M0,191 H500', K, 8))
        + p(SCR, 'none', 10, K)
        + lab('ws27a', 116, 'WORLD', 392) + lab('ws27b', 116, 'SERIES', 392)
        + knob(38, -40) + knob(462, 35)
        + p('M96,374 H404 C412,374 416,378 416,386 V422 C416,430 412,434 404,434 H96 C88,434 84,430 84,422 V386 C84,378 88,374 96,374 Z', K, 7, Y)
        + range(4, i => ln(`M100,${388 + i * 11} H168 M332,${388 + i * 11} H400`, NL, 5))
        + `<text x="250" y="428" font-family="${FN}" font-size="66" fill="url(#ws27y)" text-anchor="middle" textLength="148" lengthAdjust="spacingAndGlyphs">2027</text>`
        + `<rect data-edge="" x="-60" y="-204" width="620" height="780" fill="none"/>`; } };

  // 2028: the bullpen cart (ws_2028.png)
  out['ws_2028.png'] = { colors: ['#14213D', '#C8102E', '#0E5A3C', '#F0D48A'],
    about: 'The 2028 logo is the cart that brings the new pitcher in from the bullpen. It has a cap for a roof in the red of the Americas, a body in the green of the World, bats to hold the one above the other and the year on its number plate. The first in the big leagues was a little red auto in Cleveland in 1950, where the ballpark was very big. The White Sox had one the next year, and the Yankees, it is said, once sent their pitchers in by hearse. The carts were gone after 1995 and came back in 2018, though plenty of pitchers still run. In the last game of a World Series the ride takes a few seconds and feels longer. No club appears on it.',
    svg: () => {
      const n1 = v => (+v).toFixed(1);
      const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
      const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
      const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
      const dot = (x, y, r, fill, w = 0, stroke = 'none', extra = '') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
      const g = (t, ...s) => `<g transform="${t}">${s.join('')}</g>`;
      const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
      const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
      const W = '#FFFFFF';
      const sil = (f, k, c = '#FFFFFF', q = [50, 34, 14]) => f(k, q[0]) + f(c, q[1]) + f(k, q[2]);
      const RD = '#7E0820', R = '#C8102E', RL = '#EE4A5E', GR = '#0E5A3C', GD = '#06301F', GL = '#2A8F63', K = '#0A1226', N = '#14213D', NL = '#3B5088', C = '#FFFBEF', Y = '#F0D48A', YL = '#FFE9A8', YH = '#FFF9E2', YD = '#B98A2C', T = '#C98B4A', TL = '#F0C084', TD = '#8A5522', FN = 'Bodoni MT Black';
      const CAP = 'M-26,186 C-40,50 60,-66 196,-66 C328,-66 414,30 408,166 C270,142 110,150 -26,186 Z', BILL = 'M404,102 C486,104 568,140 600,200 C608,218 598,226 580,220 C520,200 464,180 402,168 Z';
      const BODY = 'M-40,346 C-40,326 -28,316 -8,316 H356 C376,316 386,322 398,338 C470,342 546,356 560,412 L566,470 C566,480 560,486 550,486 H-28 C-36,486 -40,480 -40,472 Z';
      const bat = (x, y, a) => g(`translate(${x} ${y}) rotate(${a})`, p('M-9,6 C-8,-40 -17,-90 -17,-130 C-17,-176 17,-176 17,-130 C17,-90 8,-40 9,6 Z', 'url(#ws28t)', 8, K), ln('M-7,-126 V-60', TL, 5), ln('M-7,-20 H7 M-7,-8 H7', K, 4));
      const batS = (x, y, a, c, w) => g(`translate(${x} ${y}) rotate(${a})`, p('M-9,6 C-8,-40 -17,-90 -17,-130 C-17,-176 17,-176 17,-130 C17,-90 8,-40 9,6 Z', c, w, c));
      const SEAT = 'M96,330 V250 C96,226 112,214 134,216 C156,218 164,232 162,254 L158,330 Z', wh = [[76, 494], [450, 494]], PL = 'M172,474 H354 C362,474 366,478 366,486 V556 C366,564 362,568 354,568 H172 C164,568 160,564 160,556 V486 C160,478 164,474 172,474 Z';
      const all = (c, w) => [CAP, BILL, BODY, SEAT, PL].map(d => p(d, c, w, c)).join('') + dot(194, -70, 15, c, w, c) + wh.map(q => dot(...q, 72, c, w, c)).join('') + batS(8, 330, -2, c, w) + batS(368, 330, 2, c, w) + ln('M318,250 L292,320', c, w + 8);
      const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
      const word = (id, s, t, w, f, e = '', dy = 0) => `<g transform="translate(0 ${dy})"><text font-family="${FN}" font-size="${s}" fill="${f}" text-anchor="middle"${e}><textPath href="#${id}" startOffset="50%" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text></g>`;
      const lab = (id, s, t, w, f = 'url(#ws28c)') => word(id, s, t, w, K, halo(K, 22), 5) + word(id, s, t, w, K, halo(K, 18)) + word(id, s, t, w, f);
      const seam = s => range(9, i => { const a = (-62 + i * 15.5) * Math.PI / 180, x = -s * 62 + s * 44 * Math.cos(a), y = 44 * Math.sin(a); return ln(`M${n1(x - s * 6)},${n1(y - 5)} L${n1(x + s * 8)},${n1(y)} L${n1(x - s * 6)},${n1(y + 5)}`, R, 4); });
      const wheel = ([x, y]) => dot(x, y, 72, 'url(#ws28n)', 9, K) + `<path d="M${x - 58},${y - 22} A62,62 0 0 1 ${x + 2},${y - 62}" fill="none" stroke="${NL}" stroke-width="7" stroke-linecap="round"/>` + dot(x, y, 49, C, 7, K) + clip('ws28w' + x, `M${x - 46},${y} a46,46 0 1 0 92,0 a46,46 0 1 0 -92,0 Z`, g(`translate(${x} ${y}) rotate(18)`, seam(1), seam(-1))) + dot(x, y, 12, 'url(#ws28y)', 6, K);
      return `<defs>${lin('ws28r', [[0, RL], [.5, R], [1, RD]])}${lin('ws28g', [[0, GL], [.5, GR], [1, GD]])}${lin('ws28y', [[0, YH], [.35, Y], [1, YD]])}${lin('ws28n', [[0, NL], [.4, N], [1, K]])}${lin('ws28c', [[0, W], [.55, C], [1, YL]])}${lin('ws28t', [[0, TL], [.5, T], [1, TD]], 'x1="0" y1="0" x2="1" y2="0"')}<path id="ws28a" d="M10,130 Q194,92 378,126"/><path id="ws28b" d="M-10,412 H396"/></defs>` + sil(all, K)
        + p(SEAT, 'url(#ws28n)', 9, K) + ln('M114,322 V256 C114,240 122,234 134,234', NL, 6) + ln('M318,250 L292,320', K, 20) + ln('M318,250 L292,320', Y, 6) + ln('M294,226 L346,262', K, 24) + ln('M294,226 L346,262', NL, 9)
        + bat(8, 330, -2) + bat(368, 330, 2)
        + p(BILL, 'url(#ws28r)', 10, K) + range(3, i => ln(`M${422 + i * 2},${120 + i * 15} C${480 - i * 4},${126 + i * 15} ${536 - i * 12},${152 + i * 11} ${566 - i * 16},${190 + i * 6}`, i ? RD : RL, 4, i ? ' stroke-dasharray="10 9"' : ''))
        + dot(194, -70, 15, 'url(#ws28y)', 8, K) + p(CAP, 'url(#ws28r)', 11, K) + clip('ws28k', CAP, ln('M194,-66 V160', RD, 6) + ln('M194,-66 C90,-40 40,50 44,180', RD, 6) + ln('M194,-66 C298,-40 346,50 340,170', RD, 6) + ln('M-26,170 C110,136 270,128 410,150', K, 0) + [[118, 0], [270, 0]].map(([x, y]) => dot(x, y, 8, K, 4, Y)).join('')) + ln('M0,96 C12,34 52,-14 104,-36', '#FF9AA6', 9)
        + p(BODY, 'url(#ws28g)', 11, K) + ln('M-22,350 C-22,338 -14,334 -4,334 H350 C366,334 372,342 384,354 C440,356 500,366 528,386', '#8AD3AE', 6) + ln('M-30,464 H556', Y, 7)
        + p('M506,392 C530,384 552,392 552,414 C552,436 530,444 506,436 Z', 'url(#ws28y)', 8, K) + dot(528, 408, 6, W)
        + lab('ws28a', 116, 'WORLD', 318) + lab('ws28b', 86, 'SERIES', 340)
        + wh.map(wheel).join('')
        + p(PL, 'url(#ws28n)', 9, K) + p('M176,484 H350 Q356,484 356,490 V552 Q356,558 350,558 H176 Q170,558 170,552 V490 Q170,484 176,484 Z', 'none', 4, Y)
        + `<text x="263" y="547" font-family="${FN}" font-size="68" fill="url(#ws28y)" text-anchor="middle" textLength="156" lengthAdjust="spacingAndGlyphs"${halo(K, 6)}>2028</text>`
        + `<rect data-edge="" x="-66" y="-112" width="696" height="706" fill="none"/>`; } };

  // 2029: a pair of binoculars (ws_2029.png)
  out['ws_2029.png'] = { colors: ['#14213D', '#C8102E', '#0E5A3C', '#F0D48A'],
    about: 'The 2029 logo is for the cheap seats. It is a pair of binoculars with one barrel in the red of the Americas and the other in the green of the World, the year on the bridge between them and a ballpark in each lens. They are made for watching a World Series from the last row, and that is not always what they are used for. In 1948 the Cleveland club is said to have read the other catcher\'s signs from inside its own scoreboard, through a telescope that the pitcher Bob Feller had brought home from the Navy. Cleveland won the World Series that fall. Nobody has shown that the telescope was in on it by then. No club appears on this pair, and they should be pointed at the game.',
    svg: () => {
      const n1 = v => (+v).toFixed(1);
      const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
      const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
      const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
      const ell = (x, y, a, b, fill, w = 0, stroke = 'none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
      const g = (t, ...s) => `<g transform="${t}">${s.join('')}</g>`;
      const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
      const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
      const W = '#FFFFFF';
      const sil = (f, k, c = '#FFFFFF', q = [50, 34, 14]) => f(k, q[0]) + f(c, q[1]) + f(k, q[2]);
      const RD = '#7E0820', R = '#C8102E', RL = '#EE4A5E', GR = '#0E5A3C', GD = '#06301F', GL = '#2A8F63', K = '#0A1226', N = '#14213D', NL = '#3B5088', C = '#FFFBEF', Y = '#F0D48A', YL = '#FFE9A8', YH = '#FFF9E2', YD = '#B98A2C', FN = 'Bodoni MT Black';
      const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
      const Mx = d => g('translate(500 0) scale(-1 1)', d), both = d => d + Mx(d);
      const BAR = 'M62,150 C66,122 86,110 116,108 H176 C206,110 222,124 226,152 L240,396 H-16 Z', EYE = 'M98,30 H190 L196,112 H92 Z', CUP = 'M88,-4 C88,-14 94,-18 104,-18 H184 C194,-18 200,-14 200,-4 V34 H88 Z';
      const STR = 'M66,140 C-60,90 -30,-120 250,-120 C530,-120 560,90 434,140', BRG = 'M210,60 H290 V360 H210 Z', PL = 'M176,96 H324 C334,96 338,100 338,110 V160 C338,170 334,174 324,174 H176 C166,174 162,170 162,160 V110 C162,100 166,96 176,96 Z';
      const word = (x, t, f, e = '', dy = 0) => `<text x="${x}" y="${318 + dy}" font-family="${FN}" font-size="104" fill="${f}" text-anchor="middle" textLength="${x < 250 ? 254 : 254}" lengthAdjust="spacingAndGlyphs"${e}>${t}</text>`;
      const lab = (x, t) => word(x, t, K, halo(K, 24), 6) + word(x, t, K, halo(K, 20)) + word(x, t, 'url(#ws29c)');
      const all = (c, w) => both([BAR, EYE, CUP].map(d => p(d, c, w, c)).join('') + ell(112, 400, 132, 74, c, w, c)) + p(BRG, c, w, c) + ln(STR, c, w + 26) + word(104, 'WORLD', c, halo(c, w + 14)) + word(396, 'SERIES', c, halo(c, w + 14));
      const LENS = 'M10,402 a102,50 0 1 0 204,0 a102,50 0 1 0 -204,0 Z';
      const side = (id, hi) => p(EYE, 'url(#ws29y)', 9, K) + ln('M96,58 H192 M95,84 H194', YD, 5) + p(CUP, 'url(#ws29n)', 9, K) + ln('M104,-4 H150', NL, 7) + range(7, i => ln(`M${104 + i * 13.4},10 V26`, NL, 4))
        + p(BAR, `url(#ws29${id})`, 11, K) + ln('M80,154 C84,136 96,128 118,126 H160', hi, 8) + ln('M74,196 L64,236 M52,336 L46,372', hi, 8)
        + ell(112, 402, 132, 74, K) + ell(112, 400, 124, 66, 'url(#ws29y)', 0) + ell(112, 402, 106, 53, K);
      const glass = (id) => clip(id, LENS, p('M0,340 H230 V470 H0 Z', 'url(#ws29b)') + p('M-20,420 Q112,376 244,420 V470 H-20 Z', '#2E8B57') + p('M112,398 L160,424 L112,450 L64,424 Z', '#C98B4A', 4, C) + p('M112,410 L140,424 L112,438 L84,424 Z', '#3FA56B') + p('M40,346 H92 L58,460 H6 Z', W, 0, 'none', ' opacity=".35"') + p('M104,346 H118 L84,460 H70 Z', W, 0, 'none', ' opacity=".3"'));
      return `<defs>${lin('ws29r', [[0, RL], [.35, R], [1, RD]])}${lin('ws29g', [[0, GL], [.4, GR], [1, GD]])}${lin('ws29y', [[0, YH], [.35, Y], [1, YD]])}${lin('ws29n', [[0, NL], [.4, N], [1, K]])}${lin('ws29c', [[0, W], [.55, C], [1, YL]])}${lin('ws29b', [[0, '#1C3F86'], [1, '#8FC6EE']])}</defs>` + sil(all, K)
        + ln(STR, K, 42) + ln(STR, N, 28) + ln(STR, NL, 22) + ln(STR, N, 14) + ln(STR, Y, 4, ' stroke-dasharray="14 11"')
        + p(BRG, 'url(#ws29n)', 10, K) + range(9, i => ln(`M222,${190 + i * 18} H278`, NL, 5))
        + side('r', '#FF9AA6') + glass('ws29l') + Mx(side('g', '#8AD3AE')) + g('translate(276 0)', glass('ws29m'))
        + lab(104, 'WORLD') + lab(396, 'SERIES')
        + p(PL, 'url(#ws29n)', 10, K) + p('M182,105 H318 Q328,105 328,115 V155 Q328,165 318,165 H182 Q172,165 172,155 V115 Q172,105 182,105 Z', 'none', 4, Y)
        + `<text x="250" y="156" font-family="${FN}" font-size="62" fill="url(#ws29y)" text-anchor="middle" textLength="132" lengthAdjust="spacingAndGlyphs"${halo(K, 6)}>2029</text>`
        + `<rect data-edge="" x="-64" y="-160" width="628" height="662" fill="none"/>`; } };

  // 2030: the bottle (ws_2030.png)
  out['ws_2030.png'] = { colors: ['#14213D', '#C8102E', '#0E5A3C', '#F0D48A'],
    about: 'The 2030 logo has been kept on ice, because nobody is allowed to open it early. The glass is green for the World, the foil and the label are red for the Americas, and it takes both of them to make a bottle. Clubs used to drink champagne when they won. The Pittsburgh Pirates of 1960 are the usual answer to who started throwing it, though beer and champagne had been going over players\' heads for years before that. The clubhouse attendants hang plastic sheets over the lockers in the late innings, and if the other side ties the game they have to take them down again. No club appears on it.',
    svg: () => {
      const n1 = v => (+v).toFixed(1);
      const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
      const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
      const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
      const dot = (x, y, r, fill, w = 0, stroke = 'none', extra = '') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
      const g = (t, ...s) => `<g transform="${t}">${s.join('')}</g>`;
      const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
      const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
      const W = '#FFFFFF';
      const sil = (f, k, c = '#FFFFFF', q = [50, 34, 14]) => f(k, q[0]) + f(c, q[1]) + f(k, q[2]);
      const K = '#0A1226', N = '#14213D', NL = '#3B5088', R = '#C8102E', RL = '#EE4A5E', RD = '#7E0820', G = '#0E5A3C', GL = '#2F9B6C', GH = '#9BE0BE', GD = '#06301F', Y = '#F0D48A', YL = '#FFE9A8', YH = '#FFF9E2', YD = '#B98A2C', C = '#FFFBEF', A = '#CFE3F2', AD = '#8FB3D1', FN = 'Bodoni MT Black';
      const TILT = 'translate(250 330) rotate(16)';
      const BT = 'M-46,-250 H46 V-190 C46,-120 142,-96 146,-6 V236 C146,258 134,268 112,268 H-112 C-134,268 -146,258 -146,236 V-6 C-142,-96 -46,-120 -46,-190 Z';
      const FO = 'M-50,-262 H50 V-190 C52,-150 78,-122 100,-100 L74,-84 L50,-104 L25,-80 L0,-102 L-25,-80 L-50,-104 L-74,-84 L-100,-100 C-78,-122 -52,-150 -50,-190 Z', LIP = 'M-58,-290 H58 C66,-290 66,-258 58,-258 H-58 C-66,-258 -66,-290 -58,-290 Z';
      const LB = 'M-172,-22 Q0,18 172,-22 V170 Q0,210 -172,170 Z';
      // the foam: a crown of it out of the neck, and what runs down
      const FM = [[0, -330, 50], [-52, -322, 40], [50, -326, 42], [-30, -376, 40], [34, -384, 44], [-88, -352, 30], [92, -360, 34], [-70, -398, 32], [78, -418, 36], [4, -428, 42], [-34, -452, 28], [44, -466, 32], [-66, -286, 26], [68, -284, 28], [74, -246, 20], [-72, -250, 18]];
      const DR = [[-140, -330, 13], [-122, -420, 16], [-86, -470, 12], [138, -400, 15], [136, -334, 11], [118, -476, 14], [6, -506, 14]];
      const CORK = 'M-34,44 L-26,2 C-56,-4 -58,-52 -30,-60 C-12,-68 12,-68 30,-60 C58,-52 56,-4 26,2 L34,44 Q0,56 -34,44 Z', CT = 'translate(196 -92) rotate(-38) scale(1.15)';
      const TAG = 'M-84,206 H84 C96,206 100,214 100,222 V272 C100,286 92,294 80,294 H-80 C-92,294 -100,286 -100,272 V222 C-100,214 -96,206 -84,206 Z';
      const all = (c, w) => g(TILT, ...[BT, FO, LIP, LB, TAG].map(d => p(d, c, w, c)), ...FM.map(q => dot(...q, c, w, c)), ...DR.map(q => dot(...q, c, w, c))) + g(CT, p(CORK, c, w, c));
      const word = (id, s, t, w, f, e = '', dy = 0) => `<g transform="translate(0 ${dy})"><text font-family="${FN}" font-size="${s}" fill="${f}" text-anchor="middle"${e}><textPath href="#${id}" startOffset="50%" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text></g>`;
      const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
      const lab = (id, s, t, w) => word(id, s, t, w, K, halo(K, 14), 4) + word(id, s, t, w, K, halo(K, 11)) + word(id, s, t, w, 'url(#ws30c)');
      return `<defs>${lin('ws30g', [[0, GD], [.18, GL], [.42, G], [1, GD]], 'x1="0" y1="0" x2="1" y2="0"')}${lin('ws30r', [[0, RL], [.45, R], [1, RD]], 'x1="0" y1="0" x2="1" y2=".25"')}${lin('ws30f', [[0, RD], [.25, RL], [.55, R], [1, RD]], 'x1="0" y1="0" x2="1" y2="0"')}${lin('ws30c', [[0, W], [.55, C], [1, YL]])}${lin('ws30y', [[0, YH], [.4, Y], [1, YD]])}${lin('ws30n', [[0, NL], [.5, N], [1, K]])}${lin('ws30t', [[0, '#F3CF9C'], [.5, '#D9A566'], [1, '#9A6430']], 'x1="0" y1="0" x2="1" y2="0"')}<path id="ws30a" d="M-172,66 Q0,106 172,66"/><path id="ws30b" d="M-172,143 Q0,183 172,143"/></defs>` + sil(all, K)
        + g(TILT, p(BT, 'url(#ws30g)', 11, K), ln('M-120,-20 C-116,-70 -70,-104 -52,-130', GH, 9), ln('M-124,206 V232 C-124,242 -118,248 -108,248', GH, 7),
          p(FO, 'url(#ws30f)', 9, K), ln('M-30,-250 V-190 C-30,-160 -44,-140 -56,-126', '#FF9AA6', 7), ln('M-48,-214 Q0,-200 48,-214 M-48,-200 Q0,-186 48,-200', Y, 5),
          ...FM.map(q => dot(...q, W, 16, K)), ...DR.map(([x, y, r]) => dot(x, y, r, 'url(#ws30y)', 7, K)), ...FM.map(q => dot(...q, W)), ...FM.map(([x, y, r], i) => i < 12 ? `<path d="M${n1(x + r * .62)},${n1(y - r * .2)} A${n1(r * .66)},${n1(r * .66)} 0 0 1 ${n1(x - r * .3)},${n1(y + r * .58)}" fill="none" stroke="${i % 2 ? AD : A}" stroke-width="7" stroke-linecap="round"/>` : ''),
          p(LIP, 'url(#ws30y)', 8, K), ln('M-48,-280 H10', W, 5),
          p(LB, 'url(#ws30r)', 10, K), ln('M-160,-8 Q0,30 160,-8 M-160,160 Q0,198 160,160', Y, 5), lab('ws30a', 92, 'WORLD', 296), lab('ws30b', 78, 'SERIES', 296),
          p(TAG, 'url(#ws30n)', 9, K), `<text x="0" y="273" font-family="${FN}" font-size="66" fill="url(#ws30y)" text-anchor="middle" textLength="162" lengthAdjust="spacingAndGlyphs">2030</text>`)
        + g(CT, p(CORK, 'url(#ws30t)', 9, K), ln('M-26,2 Q0,10 26,2', K, 6), ln('M-34,-40 C-30,-48 -20,-52 -8,-53', W, 6), ln('M-14,20 l4,8 M8,24 l5,7 M14,-30 l7,4 M-6,-24 l6,5', '#7E4E22', 5))
        + `<rect data-edge="" x="-20" y="-260" width="540" height="920" fill="none"/>`; } };

  // 2031: the alarm clock
  out['ws_2031.png'] = { colors: ['#14213D', '#C8102E', '#0E5A3C', '#F0D48A'],
    about: 'The 2031 logo is for everyone who has to be up in the morning. It is an alarm clock with one bell in the red of the Americas and the other in the green of the World, bats for hands and the year on the stand. It says five minutes to two, which a World Series can manage. In 2018 the third game of the big leagues\' series went 18 innings and seven hours and 20 minutes, the longest ever played. It ended half an hour after midnight in Los Angeles and at 3:30 in the morning for the people watching in Boston. Baseball was always proud of being the game without a clock. It got one in 2023, but that only times the pitcher. No club appears on it.',
    svg: () => {
      const n1 = v => (+v).toFixed(1);
      const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
      const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
      const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
      const dot = (x, y, r, fill, w = 0, stroke = 'none', extra = '') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
      const g = (t, ...s) => `<g transform="${t}">${s.join('')}</g>`;
      const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
      const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
      const text = (x, y, s, f, fam, t, w, e = '') => `<text x="${n1(x)}" y="${n1(y)}" font-family="${fam}" font-size="${s}" fill="${f}" text-anchor="middle"${w ? ` textLength="${w}" lengthAdjust="spacingAndGlyphs"` : ''}${e}>${t}</text>`;
      const W = '#FFFFFF', K = '#0A1226', N = '#14213D', NL = '#3B5088', R = '#C8102E', RL = '#EE4A5E', RH = '#FFB0B8', RD = '#7E0820', G = '#0E5A3C', GL = '#2F9B6C', GH = '#9BE0BE', GD = '#06301F', Y = '#F0D48A', YL = '#FFE9A8', YH = '#FFF9E2', YD = '#B98A2C', C = '#FFFBEF', FN = 'Elephant';
      const X = 250, Q = 260, RO = 206, RI = 164, HY = 232;
      const BELL = 'M-92,8 C-92,-62 -50,-96 0,-96 C50,-96 92,-62 92,8 Q0,34 -92,8 Z', T1 = 'translate(112 46) rotate(-36)', T2 = 'translate(388 46) rotate(36)';
      const FOOT = 'M-22,-30 H22 L30,64 C30,80 -30,80 -30,64 Z', F1 = 'translate(122 448) rotate(30)', F2 = 'translate(378 448) rotate(-30)';
      const HAM = 'M212,-30 C212,-44 222,-52 236,-52 H264 C278,-52 288,-44 288,-30 V2 C288,16 278,24 264,24 H236 C222,24 212,16 212,2 Z', STEM = 'M240,10 H260 V70 H240 Z';
      const TAG = 'M150,440 H350 C362,440 368,448 368,458 V520 C368,534 360,542 346,542 H154 C140,542 132,534 132,520 V458 C132,448 138,440 150,440 Z';
      const all = (c, w) => dot(X, Q, RO, c, w, c) + g(T1, p(BELL, c, w, c), dot(0, -104, 13, c, w, c)) + g(T2, p(BELL, c, w, c), dot(0, -104, 13, c, w, c)) + g(F1, p(FOOT, c, w, c)) + g(F2, p(FOOT, c, w, c)) + p(HAM, c, w, c) + p(STEM, c, w, c) + p(TAG, c, w, c)
        + text(X, 340, 92, c, FN, 'WORLD', 372, halo(c, w)) + text(X, 428, 92, c, FN, 'SERIES', 372, halo(c, w));
      const half = (s, f) => p(`M${X},${Q - RO} A${RO},${RO} 0 0 ${s} ${X},${Q + RO} Z`, f);
      const at = (a, r) => [X + r * Math.sin(a), Q - r * Math.cos(a)];
      const ticks = range(60, i => { const a = i * Math.PI / 30, b = i % 5 ? 9 : 0; return b ? ln(`M${at(a, 156).map(n1)} L${at(a, 156 - b).map(n1)}`, N, 3) : ''; });
      const nums = [10, 12, 1, 2].map(n => { const [x, y] = at(n * Math.PI / 6, 128); return text(x, y + 13, 38, N, FN, n, 0); }).join('');
      // a bat for a hand, knob at the center, length L
      const hand = (a, L, w) => g(`translate(${X} ${HY}) rotate(${a})`, p(`M${-w * .28},6 L${-w * .3},${-L * .35} C${-w * .4},${-L * .55} ${-w},${-L * .62} ${-w},${-L + w} C${-w},${-L - w * .1} ${w},${-L - w * .1} ${w},${-L + w} C${w},${-L * .62} ${w * .4},${-L * .55} ${w * .3},${-L * .35} L${w * .28},6 Z`, 'url(#ws31w)', 7, K), ln(`M${-w * .42},${-L * .66} V${-L + w}`, '#FFE7BE', 4.5));
      const bell = (t, f, h, ...z) => g(t, dot(0, -104, 13, 'url(#ws31y)', 8, K), p(BELL, f, 10, K), ln('M-68,-14 C-64,-50 -42,-72 -16,-78', h, 9), ln('M-86,-8 Q0,18 86,-8', Y, 6));
      const word = (y, t) => text(X, y + 5, 92, K, FN, t, 372, halo(K, 24)) + text(X, y, 92, K, FN, t, 372, halo(K, 20)) + text(X, y, 92, 'url(#ws31c)', FN, t, 372);
      const ring = s => ln(`M${X + s * 238},-92 q${s * 34},16 ${s * 44},52`, K, 18) + ln(`M${X + s * 238},-92 q${s * 34},16 ${s * 44},52`, 'url(#ws31y)', 8);
      return `<defs>${lin('ws31r', [[0, RL], [.45, R], [1, RD]])}${lin('ws31g', [[0, GL], [.45, G], [1, GD]])}${lin('ws31y', [[0, YH], [.4, Y], [1, YD]])}${lin('ws31n', [[0, NL], [.5, N], [1, K]])}${lin('ws31c', [[0, W], [.55, C], [1, YL]])}${lin('ws31w', [[0, '#D9A566'], [.5, '#C98A45'], [1, '#8A5426']], 'x1="0" y1="0" x2="1" y2="0"')}<radialGradient id="ws31f" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="${W}"/><stop offset=".6" stop-color="${C}"/><stop offset="1" stop-color="#E3CFA0"/></radialGradient></defs>`
        + [[K, 50], [W, 34], [K, 14]].map(([c, w]) => all(c, w)).join('')
        + g(F1, p(FOOT, 'url(#ws31y)', 9, K)) + g(F2, p(FOOT, 'url(#ws31y)', 9, K)) + p(STEM, 'url(#ws31y)', 7, K)
        + bell(T1, 'url(#ws31r)', RH) + bell(T2, 'url(#ws31g)', GH) + p(HAM, 'url(#ws31y)', 9, K) + ln('M226,-38 H262', W, 6)
        + half(0, 'url(#ws31r)') + half(1, 'url(#ws31g)') + dot(X, Q, RO, 'none', 11, K) + ln(`M${at(-1.35, 188).map(n1)} A188,188 0 0 1 ${at(-.35, 188).map(n1)}`, RH, 7) + ln(`M${at(.35, 188).map(n1)} A188,188 0 0 1 ${at(1.0, 188).map(n1)}`, GH, 7)
        + dot(X, Q, RI + 6, Y, 8, K) + dot(X, Q, RI - 2, 'url(#ws31f)', 4, YD) + ticks + nums
        + hand(57, 92, 15) + hand(-30, 132, 13) + dot(X, HY, 17, 'url(#ws31y)', 7, K)
        + word(340, 'WORLD') + word(428, 'SERIES')
        + p(TAG, 'url(#ws31n)', 9, K) + p('M154,452 H346 C352,452 356,456 356,462 V516 C356,526 352,530 342,530 H158 C148,530 144,526 144,516 V462 C144,456 148,452 154,452 Z', 'none', 4, Y) + text(X, 518, 74, 'url(#ws31y)', FN, '2031', 164)
        + `<rect data-edge="" x="-40" y="-100" width="580" height="668" fill="none"/>`; } };

  // 2032: two ropes in a square knot (ws_2032.png)
  out['ws_2032.png'] = { colors: ['#14213D', '#C8102E', '#0E5A3C', '#F0D48A'],
    about: 'The 2032 logo is two ropes, red for the Americas and green for the World, tied to each other, with the year in the middle. The knot is the square knot, also called the reef knot. The Greeks called it the knot of Hercules, and Pliny the Elder passed on the belief that a wound bandaged with it would heal faster. It works because neither side has an advantage. Each rope goes around the other in the same way, and when both of them pull, it gets tighter. Sailors do not trust it with anything important, since a good jerk on one end can undo the whole thing, which is also how most World Series are lost. No club appears on it.',
    svg: () => {
      const n1 = v => (+v).toFixed(1);
      const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
      const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
      const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
      const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
      const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
      const W = '#FFFFFF', K = '#0A1226', N = '#14213D', NL = '#33487E', R = '#C8102E', RL = '#F2596B', RD = '#7E0820', G = '#0E5A3C', GL = '#3BAA78', GD = '#06301F', Y = '#F0D48A', YL = '#FFE9A8', YH = '#FFF9E2', YD = '#B98A2C', C = '#FFFBEF', FN = 'Stencil';
      const CY = 260, RW = 66;
      // the red rope comes in from the left, goes round and out again; the green one is its mirror image
      const pts = (() => { const seg = [[[-92, -80], [-40, -80], [-20, -40], [50, -40]], [[50, -40], [210, -40], [220, -132], [350, -132]], [[350, -132], [520, -132], [520, 132], [350, 132]], [[350, 132], [220, 132], [210, 40], [50, 40]], [[50, 40], [-20, 40], [-40, 80], [-92, 80]]];
        const o = []; seg.forEach(s => { for (let i = 0; i < 60; i++) { const t = i / 60, u = 1 - t, k = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t]; o.push([0, 1].map(m => k.reduce((a, q, j) => a + q * s[j][m], 0))); } }); o.push([-92, 80]); return o; })();
      const D = 'M' + pts.map(q => `${n1(q[0])},${n1(q[1] + CY)}`).join(' L');
      const lay = (() => { let s = 0, next = 14; const o = []; for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); s += l; if (s >= next) { next += 25; const tx = (b[0] - a[0]) / l, ty = (b[1] - a[1]) / l, at = (n, t) => `${n1(b[0] - ty * n + tx * t)},${n1(b[1] + CY + tx * n + ty * t)}`; o.push([`M${at(-29, -15)} C${at(-16, -13)} ${at(14, 11)} ${at(29, 15)}`, `M${at(-20, -1)} C${at(-10, 2)} ${at(-2, 7)} ${at(8, 13)}`]); } } return o; })();
      const rope = (c, l, d) => p(D, 'none', RW + 20, K, ' style="stroke-linecap:butt"') + p(D, 'none', RW, d, ' style="stroke-linecap:butt"') + p(D, 'none', RW - 16, c, ' style="stroke-linecap:butt"') + lay.map(q => ln(q[0], d, 6) + ln(q[1], l, 6)).join('');
      // the outline of a piece of rope, to lift it over the other one
      const over = s => { const e = k => s.map((q, i) => { const a = s[Math.max(i - 1, 0)], b = s[Math.min(i + 1, s.length - 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return `${n1(q[0] - (b[1] - a[1]) / l * k)},${n1(q[1] + CY + (b[0] - a[0]) / l * k)}`; }); return 'M' + [...e(43), ...e(-43).reverse()].join(' L') + ' Z'; };
      const cap = [-80, 80].map(y => p(`M-116,${y + CY - 38} H-72 V${y + CY + 38} H-116 Z`, 'url(#ws32y)', 9, K) + ln(`M-104,${y + CY - 30} V${y + CY + 30} M-90,${y + CY - 30} V${y + CY + 30}`, YD, 4)).join('');
      const red = rope(R, RL, RD) + cap, mir = s => `<g transform="translate(500 0) scale(-1 1)">${s}</g>`, green = mir(rope(G, GL, GD) + cap);
      const T = (t, y, z, w, f, e = '') => `<text x="250" y="${y}" font-family="${FN}" font-size="${z}" fill="${f}" text-anchor="middle" textLength="${w}" lengthAdjust="spacingAndGlyphs"${e}>${t}</text>`;
      const two = (f, e = '', d = 0) => T('WORLD', 82 + d, 134, 456, f, e) + T('SERIES', 532 + d, 134, 480, f, e);
      const EYE = `M60,${CY - 60} H440 V${CY + 60} H60 Z`;
      const all = (c, w) => ln(D, c, RW + 6 + w) + mir(ln(D, c, RW + 6 + w)) + [-80, 80].map(y => p(`M-116,${y + CY - 38} H-72 V${y + CY + 38} H-116 Z`, c, w, c) + mir(p(`M-116,${y + CY - 38} H-72 V${y + CY + 38} H-116 Z`, c, w, c))).join('') + p(`M70,60 H430 V460 H70 Z`, c, w, c) + two(c, halo(c, w + 16));
      return `<defs>${lin('ws32y', [[0, YH], [.45, Y], [1, YD]])}${lin('ws32n', [[0, N], [.5, NL], [1, N]])}${lin('ws32w', [[0, W], [.55, C], [1, YL]])}</defs>`
        + [[K, 50], [W, 34], [K, 14]].map(([c, w]) => all(c, w)).join('') + p(EYE, 'url(#ws32n)')
        + red + green + [[...pts].filter(q => q[1] < 0 && q[0] > 150 && q[0] < 362), [...pts].filter(q => q[1] > 0 && q[0] > 150 && q[0] < 362)].map((s, i) => { return `<clipPath id="ws32c${i}"><path d="${over(s)}"/></clipPath><g clip-path="url(#ws32c${i})">${rope(R, RL, RD)}</g>`; }).join('')
        + T('2032', CY + 22, 64, 168, K, halo(K, 12)) + T('2032', CY + 22, 64, 168, 'url(#ws32y)')
        + two(K, halo(K, 26), 6) + two(K, halo(K, 20)) + two('url(#ws32w)')
        + `<rect data-edge="" x="-138" y="-48" width="776" height="622" fill="none"/>`; } };

  // 2033: the catcher's chest protector (ws_2033.png)
  out['ws_2033.png'] = { colors: ['#14213D', '#C8102E', '#0E5A3C', '#F0D48A'],
    about: 'The 2033 logo is a catcher\'s chest protector, red over the heart for the Americas and green over the stomach for the World, with the year on the flap that every catcher is most grateful for. It is 150 years old. Charlie Bennett of Detroit is credited with the first one, in 1883. It was a vest of cork strips sewn between layers of bed ticking, he wore it under his uniform, and he always said that it was his wife\'s idea. The inflatable kind that William Gray invented after it had to be blown up before the game. This one is padded and stitched, and buckled up for a long October. No club appears on it.',
    svg: () => {
      const n1 = v => (+v).toFixed(1);
      const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
      const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
      const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
      const g = (t, ...s) => `<g transform="${t}">${s.join('')}</g>`;
      const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
      const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
      const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
      const W = '#FFFFFF', K = '#0A1226', N = '#14213D', NL = '#3B5088', R = '#C8102E', RL = '#F2596B', RD = '#7E0820', G = '#0E5A3C', GL = '#3BAA78', GD = '#06301F', Y = '#F0D48A', YL = '#FFE9A8', YH = '#FFF9E2', YD = '#B98A2C', C = '#FFFBEF', FN = 'Cooper Black';
      const BODY = 'M150,-30 C158,28 200,58 250,58 C300,58 342,28 350,-30 C392,-44 440,-36 470,-10 C492,60 500,150 486,240 C474,330 420,410 340,446 H160 C80,410 26,330 14,240 C0,150 8,60 30,-10 C60,-36 108,-44 150,-30 Z';
      const SH = 'M34,-22 C-30,-14 -76,40 -84,120 C-60,146 -14,150 22,128 C12,80 14,20 34,-22 Z';
      const FLAP = 'M160,436 H340 C356,436 362,446 360,460 L346,540 C340,570 300,590 250,590 C200,590 160,570 154,540 L140,460 C138,446 144,436 160,436 Z';
      const mir = s => g('translate(500 0) scale(-1 1)', s), both = s => s + mir(s);
      const STRAP = 'M108,-26 C120,-120 190,-138 250,-138 C310,-138 380,-120 392,-26';
      const SIDE = 'M22,300 C-20,296 -52,306 -78,326', TAB = 'M-116,306 H-66 V354 H-116 Z';
      const all = (c, w) => [BODY, FLAP].map(d => p(d, c, w, c)).join('') + both(p(SH, c, w, c) + ln(SIDE, c, 40 + w) + p(TAB, c, w, c)) + ln(STRAP, c, 40 + w);
      const strap = d => ln(d, K, 44) + ln(d, N, 28) + ln(d, NL, 18) + ln(d, Y, 3.5, ' stroke-dasharray="10 9"');
      // the padding: rolls that sag toward the middle, lit from above
      const rolls = Array.from({ length: 10 }, (_, i) => { const y = -44 + i * 50, top = i < 5, d = `M-20,${y} Q250,${y + 46} 520,${y} V${y + 50} Q250,${y + 96} -20,${y + 50} Z`; return p(d, `url(#ws33${top ? 'r' : 'g'})`, 7, K) + ln(`M-20,${y + 14} Q250,${y + 60} 520,${y + 14}`, top ? RL : GL, 6, ' opacity=".9"') + ln(`M-20,${y + 42} Q250,${y + 88} 520,${y + 42}`, top ? RD : GD, 4, ' stroke-dasharray="11 9"'); }).join('');
      const buckle = (x, y, a) => g(`translate(${x} ${y}) rotate(${a})`, p('M-27,-20 H27 V20 H-27 Z', 'url(#ws33y)', 8, K), p('M-13,-8 H13 V8 H-13 Z', N, 5, K));
      const word = (id, z, t, w) => { const q = (f, e = '', dy = 0) => g(`translate(0 ${dy})`, `<text font-family="${FN}" font-size="${z}" fill="${f}" text-anchor="middle"${e}><textPath href="#${id}" startOffset="50%" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text>`); return q(K, halo(K, 26), 6) + q(K, halo(K, 20)) + q('url(#ws33w)'); };
      const yr = (f, e = '') => `<text x="250" y="540" font-family="${FN}" font-size="70" fill="${f}" text-anchor="middle" textLength="134" lengthAdjust="spacingAndGlyphs"${e}>2033</text>`;
      return `<defs>${lin('ws33r', [[0, RL], [.35, R], [1, RD]])}${lin('ws33g', [[0, GL], [.35, G], [1, GD]])}${lin('ws33y', [[0, YH], [.45, Y], [1, YD]])}${lin('ws33n', [[0, NL], [.5, N], [1, K]])}${lin('ws33w', [[0, W], [.55, C], [1, YL]])}<path id="ws33a" d="M-20,158 Q250,204 520,158"/><path id="ws33b" d="M-20,300 Q250,346 520,300"/></defs>`
        + [[K, 50], [W, 34], [K, 14]].map(([c, w]) => all(c, w)).join('')
        + strap(STRAP) + both(strap(SIDE) + p(TAB, 'url(#ws33y)', 9, K) + ln('M-100,316 V344 M-84,316 V344', YD, 5))
        + both(p(SH, 'url(#ws33r)', 10, K) + clip('ws33s', SH, ln('M40,24 C-10,30 -50,60 -84,92 M30,70 C-6,76 -40,96 -70,126', K, 7) + ln('M20,-4 C-24,8 -56,42 -68,78', RL, 7)) + p(SH, 'none', 10, K))
        + p(FLAP, 'url(#ws33n)', 10, K) + ln('M160,458 L172,534 C182,560 218,570 250,570 C282,570 318,560 328,534 L340,458', Y, 4.5, ' stroke-dasharray="11 9"')
        + clip('ws33c', BODY, rolls) + p(BODY, 'none', 24, K) + p(BODY, 'none', 11, Y) 
        + both(buckle(112, -44, -80)) + word('ws33a', 126, 'WORLD', 400) + word('ws33b', 122, 'SERIES', 410) + yr(K, halo(K, 12)) + yr('url(#ws33y)')
        + `<rect data-edge="" x="-138" y="-178" width="776" height="790" fill="none"/>`; } };

  // 2034: a pinball machine (ws_2034.png)
  out['ws_2034.png'] = { colors: ['#14213D', '#C8102E', '#0E5A3C', '#F0D48A'],
    about: 'The 2034 logo is a pinball machine with a ballfield on the table. The bumpers are the bases, the flippers are bats, and the score is the year. New York City banned pinball in January 1942 as a game of chance, and the police went after the machines. In 1976 a young magazine writer named Roger Sharpe set out to show the city council that it took skill. He told them which lane the ball would go down, pulled back the plunger and put it there, and the ban was lifted. People have compared it ever since to Babe Ruth calling his shot in the big leagues\' World Series of 1932, with the difference that everybody agrees on what Sharpe was pointing at. The red is for the Americas and the green for the World. No club appears on it.',
    svg: () => {
      const n1 = v => (+v).toFixed(1);
      const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
      const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
      const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
      const el = (x, y, rx, ry, fill, w = 0, stroke = 'none') => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(rx)}" ry="${n1(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
      const g = (t, ...s) => `<g transform="${t}">${s.join('')}</g>`;
      const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
      const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
      const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
      const text = (x, y, s, f, fam, t, w, e = '') => `<text x="${n1(x)}" y="${n1(y)}" font-family="${fam}" font-size="${s}" fill="${f}" text-anchor="middle"${w ? ` textLength="${w}" lengthAdjust="spacingAndGlyphs"` : ''}${e}>${t}</text>`;
      const W = '#FFFFFF', K = '#0A1226', N = '#14213D', NL = '#3B5088', R = '#C8102E', RL = '#F2596B', RD = '#7E0820', G = '#0E5A3C', GM = '#1F8A5B', GL = '#3BAA78', GD = '#06301F', Y = '#F0D48A', YL = '#FFE9A8', YH = '#FFF9E2', YD = '#B98A2C', C = '#FFFBEF', D = '#D79A5C', FN = 'Showcard Gothic';
      const BACK = 'M44,-60 C44,-76 52,-84 66,-86 Q250,-150 434,-86 C448,-84 456,-76 456,-60 V146 H44 Z';
      const TABLE = 'M70,140 H430 L540,440 H-40 Z', FIELD = 'M96,158 H404 L496,424 H4 Z';
      const FRONT = 'M-52,434 H552 V556 C552,570 544,578 530,578 H-30 C-44,578 -52,570 -52,556 Z';
      const LEG = 'M-34,574 H26 L14,650 H-22 Z';
      const mir = s => g('translate(500 0) scale(-1 1)', s), both = s => s + mir(s);
      const all = (c, w) => [BACK, TABLE, FRONT].map(d => p(d, c, w, c)).join('') + both(p(LEG, c, w, c));
      const bump = (x, y, s, f, h) => g(`translate(${x} ${y}) scale(${s})`, el(0, 22, 46, 24, K), el(0, 16, 40, 19, W, 7, K), p('M-26,-8 V16 Q0,30 26,16 V-8 Z', Y, 6, K), el(0, -12, 42, 23, f, 8, K), ln('M-22,-18 Q-8,-28 10,-26', h, 6));
      const BAT = 'M-6,-9 C30,-10 60,-19 96,-20 C116,-20 116,20 96,20 C60,19 30,10 -6,9 Z';
      const bat = g('translate(112 366) rotate(17)', p(BAT, 'url(#ws34d)', 8, K), ln('M34,-5 C60,-10 80,-11 94,-11', '#FFE7BE', 5), `<circle cx="-4" cy="0" r="15" fill="url(#ws34y)" stroke="${K}" stroke-width="7"/>`);
      const lamps = range(9, i => { const x = 76 + i * 43.5, y = -72 - 32 * (1 - Math.pow((x - 250) / 184, 2)) + 18; return `<circle cx="${n1(x)}" cy="${n1(y)}" r="9" fill="${i % 2 ? YL : W}" stroke="${K}" stroke-width="4"/>`; });
      const reels = range(4, i => { const x = 134 + i * 60; return p(`M${x},74 h52 v50 h-52 Z`, 'url(#ws34q)', 6, K) + text(x + 26, 116, 46, N, FN, '2034'[i], 36); });
      const word = (y, z, t, w) => text(250, y + 6, z, K, FN, t, w, halo(K, 24)) + text(250, y, z, K, FN, t, w, halo(K, 18)) + text(250, y, z, 'url(#ws34w)', FN, t, w);
      return `<defs>${lin('ws34r', [[0, RL], [.45, R], [1, RD]])}${lin('ws34g', [[0, GL], [.4, G], [1, GD]])}${lin('ws34f', [[0, GM], [1, '#2FA56F']])}${lin('ws34y', [[0, YH], [.45, Y], [1, YD]])}${lin('ws34n', [[0, NL], [.5, N], [1, K]])}${lin('ws34q', [[0, '#C9BFA6'], [.35, W], [.7, W], [1, '#C9BFA6']])}${lin('ws34w', [[0, W], [.55, C], [1, YL]])}${lin('ws34d', [[0, '#E3B071'], [.5, '#C98A45'], [1, '#8A5426']])}<radialGradient id="ws34b" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${W}"/><stop offset=".4" stop-color="#C6CEDC"/><stop offset="1" stop-color="#4C5670"/></radialGradient></defs>`
        + [[K, 50], [W, 34], [K, 14]].map(([c, w]) => all(c, w)).join('')
        + both(p(LEG, 'url(#ws34y)', 9, K))
        + p(BACK, 'url(#ws34n)', 10, K) + p('M66,-36 Q250,-92 434,-36 V136 H66 Z', 'url(#ws34r)', 7, K) + lamps + word(52, 108, 'WORLD', 336) + p('M124,66 H376 V132 H124 Z', N, 7, Y) + reels
        + p(TABLE, 'url(#ws34y)', 10, K) + p(FIELD, 'url(#ws34f)', 8, K)
        + clip('ws34c', FIELD, range(6, i => p(`M${250 + (i * 2 - 6) * 30},150 L${250 + (i * 2 - 5) * 30},150 L${250 + (i * 2 - 5) * 62},430 L${250 + (i * 2 - 6) * 62},430 Z`, '#157048', 0, 'none', ' opacity=".55"')) + p('M250,186 L392,272 L250,400 L108,272 Z', D, 7, K) + p('M250,226 L318,272 L250,334 L182,272 Z', GM, 6, K) + ln('M250,404 L40,214 M250,404 L460,214', W, 6))
        + bump(250, 196, .86, 'url(#ws34r)', RL) + bump(116, 268, 1, 'url(#ws34r)', RL) + bump(384, 268, 1, 'url(#ws34r)', RL)
        + both(bat) + `<circle cx="250" cy="328" r="27" fill="url(#ws34b)" stroke="${K}" stroke-width="8"/>`
        + p(FRONT, 'url(#ws34g)', 10, K) + ln('M-36,450 H536', GL, 6) + ln('M-36,565 H536', Y, 5) + word(541, 112, 'SERIES', 480)
        + `<rect data-edge="" x="-76" y="-138" width="652" height="812" fill="none"/>`; } };

  // 2035: the club jacket (ws_2035.png)
  out['ws_2035.png'] = { colors: ['#14213D', '#C8102E', '#0E5A3C', '#F0D48A'],
    about: 'The 2035 logo is a wool jacket with leather sleeves, seen from behind, which is how you see it when somebody who has been there walks past. One side of the back is the red of the Americas and the other the green of the World, and the name of the series is sewn across the seam in chenille letters on felt. The custom goes back to a baseball team. Harvard is usually given as the first, in 1865, with a big H on the front of the shirt, and only the men who had played in the important games were allowed to keep theirs. Michigan says that it was a year earlier. The sweater became a jacket later on. No club appears on it.',
    svg: () => {
      const n1 = v => (+v).toFixed(1);
      const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
      const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
      const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
      const g = (t, ...s) => `<g transform="${t}">${s.join('')}</g>`;
      const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
      const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
      const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
      const mir = s => g('translate(500 0) scale(-1 1)', s), both = s => s + mir(s);
      const W = '#FFFFFF', K = '#0A1226', N = '#14213D', NL = '#3B5088', R = '#C8102E', RL = '#F2596B', RD = '#7E0820', G = '#0E5A3C', GL = '#3BAA78', GD = '#06301F', Y = '#F0D48A', YL = '#FFE9A8', YH = '#FFF9E2', YD = '#B98A2C', C = '#FFFBEF';
      const L = '#F1DDB6', LL = '#FFF6DF', LD = '#B48F58', FN = 'Rockwell" font-weight="900';
      const BODY = 'M168,-18 C120,-6 78,8 44,30 L52,440 H448 L456,30 C422,8 380,-6 332,-18 Q250,14 168,-18 Z';
      const SLV = 'M50,26 C-4,46 -40,96 -58,170 C-76,250 -92,330 -100,408 L-24,424 C4,360 32,300 56,232 Z';
      const CUFF = 'M-104,402 L-20,418 L-32,474 C-54,480 -92,472 -114,460 Z';
      const HEM = 'M46,430 H454 L446,496 C446,504 440,508 432,508 H68 C60,508 54,504 54,496 Z';
      const COL = 'M160,-14 C156,-50 170,-76 196,-82 Q250,-92 304,-82 C330,-76 344,-50 340,-14 Q250,26 160,-14 Z';
      const HOOK = 'M250,-84 V-116 C250,-134 284,-134 284,-160 C284,-196 226,-200 222,-162';
      const all = (c, w) => [BODY, HEM, COL].map(d => p(d, c, w, c)).join('') + both(p(SLV, c, w, c) + p(CUFF, c, w, c)) + ln(HOOK, c, 20 + w);
      const rib = (id, d, a, x0, n, st) => clip(id, d, range(n, i => ln(`M${x0 + i * st},${a[0]} l${a[2]},${a[1] - a[0]}`, K, 3, ' opacity=".55"')));
      const word = (id, z, t, w) => { const q = (f, e = '', dy = 0) => g(`translate(0 ${dy})`, `<text font-family="${FN}" font-size="${z}" fill="${f}" text-anchor="middle"${e}><textPath href="#${id}" startOffset="50%" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text>`); return q(K, halo(K, 30), 5) + q(K, halo(K, 28)) + q(N, halo(N, 17)) + q('url(#ws35w)', halo('#E3D3A6', 2)) + q('url(#ws35t)'); };
      const yr = (f, e = '') => `<text x="250" y="406" font-family="${FN}" font-size="82" fill="${f}" text-anchor="middle" textLength="220" lengthAdjust="spacingAndGlyphs"${e}>2035</text>`;
      return `<defs>${lin('ws35r', [[0, RL], [.3, R], [1, RD]])}${lin('ws35g', [[0, GL], [.3, G], [1, GD]])}${lin('ws35w', [[0, W], [.6, C], [1, YL]])}${lin('ws35l', [[0, LL], [.45, L], [1, LD]])}${lin('ws35y', [[0, YH], [.45, Y], [1, YD]])}<pattern id="ws35t" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0,3.5 H7" stroke="#CDB67C" stroke-width="1.6" opacity=".6"/></pattern><path id="ws35a" d="M40,172 Q250,64 460,172"/><path id="ws35b" d="M40,296 Q250,234 460,296"/></defs>`
        + [[K, 50], [W, 34], [K, 14]].map(([c, w]) => all(c, w)).join('')
        + ln(HOOK, K, 24) + ln(HOOK, '#C6CEDC', 10)
        + both(p(SLV, 'url(#ws35l)', 10, K) + ln('M30,58 C-14,90 -30,140 -42,196 M-52,240 C-60,290 -68,330 -74,376', LL, 9) + ln('M34,236 C14,290 -6,340 -28,390 M-20,210 q20,10 36,4 M-40,300 q18,12 30,8', LD, 6) + p(CUFF, 'url(#ws35n)', 9, K) + ln('M-104,420 L-26,436 M-108,444 L-30,460', Y, 8))
        + clip('ws35c', BODY, p('M0,-60 H250 V460 H0 Z', 'url(#ws35r)') + p('M250,-60 H500 V460 H250 Z', 'url(#ws35g)') + ln('M70,60 C76,180 78,300 78,420', RL, 8, ' opacity=".8"') + ln('M430,60 C424,180 422,300 422,420', GL, 8, ' opacity=".8"') + ln('M250,-20 V440', K, 7) + ln('M100,430 q10,-60 -4,-110 M400,430 q-10,-60 4,-110', K, 6, ' opacity=".35"')) + p(BODY, 'none', 10, K) + ln('M60,44 V424 M440,44 V424', Y, 3.5, ' stroke-dasharray="10 8"')
        + p(HEM, 'url(#ws35n)', 9, K) + ln('M54,452 H446 M58,484 H442', Y, 9) + rib('ws35h', HEM, [430, 510, 0], 66, 27, 14)
        + p(COL, 'url(#ws35n)', 9, K) + ln('M168,-34 Q250,2 332,-34 M174,-56 Q250,-28 326,-56', Y, 8) 
        + `<defs>${lin('ws35n', [[0, NL], [.5, N], [1, K]])}</defs>`
        + word('ws35a', 112, 'WORLD', 344) + word('ws35b', 108, 'SERIES', 352) + yr(K, halo(K, 22)) + yr(N, halo(N, 12)) + yr('url(#ws35y)')
        + `<rect data-edge="" x="-142" y="-216" width="784" height="752" fill="none"/>`; } };

  // 2036: the bobblehead (ws_2036.png)
  out['ws_2036.png'] = { colors: ['#14213D', '#C8102E', '#0E5A3C', '#F0D48A'],
    about: 'The 2036 logo agrees with everything you say. It is a bobblehead, a ballplayer whose head is on a spring, in a shirt that is red for the Americas on one side and green for the World on the other. The big leagues sold them in 1960, one for each club, in papier-mâché, and every club had the same face. They came back on May 9, 1999, when the San Francisco Giants gave one of Willie Mays to the fans who came early, and people have been lining up outside ballparks for them ever since. This one is nobody in particular. He has the mustache of the league\'s first season, 1871, and in October everybody in the ballpark nods like that. No club appears on it.',
    svg: () => {
      const n1 = v => (+v).toFixed(1);
      const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
      const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
      const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
      const g = (t, ...s) => `<g transform="${t}">${s.join('')}</g>`;
      const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
      const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
      const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
      const mir = s => g('translate(500 0) scale(-1 1)', s), both = s => s + mir(s);
      const W = '#FFFFFF', K = '#0A1226', N = '#14213D', NL = '#3B5088', R = '#C8102E', RL = '#F2596B', RD = '#7E0820', G = '#0E5A3C', GL = '#3BAA78', GD = '#06301F', Y = '#F0D48A', YL = '#FFE9A8', YH = '#FFF9E2', YD = '#B98A2C', C = '#FFFBEF';
      const SK = '#D08A5A', SKL = '#F7C291', SKD = '#96522B', H = '#4A2A1C', HL = '#8A5638', FN = 'Cooper Black';
      const HEAD = 'M96,96 C92,200 150,292 250,292 C350,292 408,200 404,96 C404,60 96,60 96,96 Z';
      const CAP = 'M74,74 C62,-60 140,-146 250,-146 C360,-146 438,-60 426,74 Q250,30 74,74 Z';
      const BRIM = 'M66,72 Q250,8 434,72 C452,82 450,104 430,104 Q250,62 70,104 C50,104 48,82 66,72 Z';
      const EAR = 'M100,118 C66,100 46,124 56,156 C64,186 92,196 110,182 Z';
      const TORSO = 'M176,326 C130,334 112,352 104,384 L126,452 H374 L396,384 C388,352 370,334 324,326 Z';
      const ARM = 'M130,352 C88,368 70,400 78,424 C86,434 112,436 138,424';
      const BASE = 'M46,452 H454 C468,452 476,460 480,472 L506,566 C510,580 500,590 486,590 H14 C0,590 -10,580 -6,566 L20,472 C24,460 32,452 46,452 Z';
      const TASH = 'M250,196 C226,176 190,178 170,200 C152,220 128,222 112,202 C112,246 150,268 190,256 C216,248 236,236 250,222 Z';
      const T = 'translate(0 -34) rotate(6 250 300)';
      const hd = (c, w) => g(T, [HEAD, CAP, BRIM].map(d => p(d, c, w, c)).join('') + both(p(EAR, c, w, c)));
      const all = (c, w) => hd(c, w) + p(TORSO, c, w, c) + p(BASE, c, w, c) + both(ln(ARM, c, 44 + w)) + p('M206,240 H294 V340 H206 Z', c, w, c);
      const text = (x, y, z, t, w, f, e = '') => `<text x="${x}" y="${y}" font-family="${FN}" font-size="${z}" fill="${f}" text-anchor="middle" textLength="${w}" lengthAdjust="spacingAndGlyphs"${e}>${t}</text>`;
      const word = (x, y, z, t, w) => text(x, y + 6, z, t, w, K, halo(K, 22)) + text(x, y, z, t, w, K, halo(K, 18)) + text(x, y, z, t, w, 'url(#ws36w)');
      const spring = [262, 281, 300, 319].map(y => ln(`M212,${y} Q250,${y + 18} 288,${y - 4}`, K, 17) + ln(`M212,${y} Q250,${y + 18} 288,${y - 4}`, '#D5DCE8', 7)).join('');
      return `<defs>${lin('ws36r', [[0, RL], [.4, R], [1, RD]])}${lin('ws36g', [[0, GL], [.4, G], [1, GD]])}${lin('ws36n', [[0, NL], [.5, N], [1, K]])}${lin('ws36w', [[0, W], [.55, C], [1, YL]])}${lin('ws36y', [[0, YH], [.45, Y], [1, YD]])}<radialGradient id="ws36s" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="${SKL}"/><stop offset=".6" stop-color="${SK}"/><stop offset="1" stop-color="${SKD}"/></radialGradient><radialGradient id="ws36c" cx=".35" cy=".2" r=".95"><stop offset="0" stop-color="${NL}"/><stop offset=".55" stop-color="${N}"/><stop offset="1" stop-color="${K}"/></radialGradient></defs>`
        + [[K, 50], [W, 34], [K, 14]].map(([c, w]) => all(c, w)).join('')
        + spring
        + clip('ws36t', TORSO, p('M60,300 H250 V470 H60 Z', 'url(#ws36r)') + p('M250,300 H440 V470 H250 Z', 'url(#ws36g)') + ln('M250,326 V460', K, 7) + p('M196,316 L250,362 L304,316 Z', 'url(#ws36s)', 8, K) + ln('M182,322 L250,378 L318,322', Y, 7)) + p(TORSO, 'none', 10, K)
        + ln(ARM, K, 46) + ln(ARM, R, 27) + ln('M126,346 C90,362 72,392 74,414', RL, 7) + mir(ln(ARM, K, 46) + ln(ARM, G, 27) + ln('M126,346 C90,362 72,392 74,414', GL, 7)) + both(`<circle cx="140" cy="420" r="20" fill="url(#ws36s)" stroke="${K}" stroke-width="8"/>`)
        + text(250, 440, 66, '2036', 170, K, halo(K, 14)) + text(250, 440, 66, '2036', 170, 'url(#ws36y)')
        + p(BASE, 'url(#ws36n)', 10, K) + ln('M42,470 H458', NL, 6) + ln('M12,574 H488', Y, 6) + word(250, 558, 104, 'SERIES', 424)
        + g(T, both(p(EAR, 'url(#ws36s)', 9, K) + ln('M92,132 Q72,130 76,152', SKD, 7)) + p(HEAD, 'url(#ws36s)', 10, K) + both(p('M100,100 L132,96 C130,124 126,144 116,164 L104,150 Z', H, 6, K))
          + both(`<ellipse cx="190" cy="134" rx="25" ry="28" fill="${W}" stroke="${K}" stroke-width="8"/><circle cx="196" cy="138" r="13" fill="${K}"/><circle cx="191" cy="131" r="5" fill="${W}"/>` + ln('M154,100 Q184,86 218,102', H, 12)) + p('M222,166 C222,144 238,140 250,140 C262,140 278,144 278,166 C286,192 214,192 222,166 Z', 'url(#ws36s)', 7, K) + ln('M236,156 Q242,150 250,150', SKL, 6)
          + p('M206,232 Q250,276 294,232 Z', '#6A1420', 7, K) + p('M216,236 H284 L276,247 H224 Z', W) + both(p(TASH, H, 8, K) + ln('M136,226 Q168,238 200,214 Q222,200 240,206', HL, 6)) 
          + p(CAP, 'url(#ws36c)', 10, K) + ln('M250,-140 V-96 M158,-112 C124,-76 106,-30 104,20 M342,-112 C376,-76 394,-30 396,20', Y, 4, ' stroke-dasharray="9 8"') + ln('M112,-30 C124,-70 150,-100 184,-116', NL, 9) + p('M226,-146 Q250,-168 274,-146 Z', R, 8, K)
          + p(BRIM, 'url(#ws36r)', 10, K) + ln('M92,82 Q250,32 408,82', RL, 7) + word(250, 6, 104, 'WORLD', 290))
        + `<rect data-edge="" x="-40" y="-226" width="580" height="850" fill="none"/>`; } };

  // 2037: the gumball machine (ws_2037.png)
  out['ws_2037.png'] = { colors: ['#C8102E', '#0E5A3C', '#14213D', '#F0D48A'],
    about: 'The 2037 logo takes pennies. It is a gumball machine with a lid in the red of the Americas, a stand in the green of the World and the year on the slot. Gum has been sold by machine since 1888, when Thomas Adams put his on the train platforms of New York, and the round kind came along in about 1907. It has been in the ballpark nearly as long. In 1975 the big leagues held a championship for blowing bubbles, and the final was shown on television before the third game of the World Series. Kurt Bevacqua of Milwaukee won it with one 18 and a quarter inches across, measured with calipers. One of the balls in the globe is not gum, and that is the one both clubs are after. No club appears on it.',
    svg: () => {
      const n1 = v => (+v).toFixed(1);
      const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
      const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
      const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
      const dot = (x, y, r, fill, w = 0, stroke = 'none', extra = '') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
      const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
      const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
      const rg = (id, stops) => `<radialGradient id="${id}" cx=".36" cy=".3" r=".78">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</radialGradient>`;
      const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
      const W = '#FFFFFF', K = '#0A1226', N = '#14213D', NL = '#3B5088', R = '#C8102E', RL = '#F2596B', RD = '#7E0820', G = '#0E5A3C', GL = '#3BAA78', GD = '#06301F', Y = '#F0D48A', YL = '#FFE9A8', YH = '#FFF9E2', YD = '#B98A2C', C = '#FFFBEF', FN = "'Bauhaus 93'";
      const LID = 'M136,-46 C140,-104 190,-126 250,-126 C310,-126 360,-104 364,-46 Z', KNOB = [250, -138, 24];
      const RING = 'M112,-50 H388 C396,-50 400,-44 400,-36 V-20 C400,-12 396,-8 388,-8 H112 C104,-8 100,-12 100,-20 V-36 C100,-44 104,-50 112,-50 Z';
      const NECK = 'M126,318 H374 C382,318 388,324 388,332 V348 H112 V332 C112,324 118,318 126,318 Z';
      const BODY = 'M112,346 H388 C394,420 412,480 440,536 H60 C88,480 106,420 112,346 Z', FOOT = 'M40,530 H460 C474,530 482,540 484,552 L488,580 C488,590 482,596 472,596 H28 C18,596 12,590 12,580 L16,552 C18,540 26,530 40,530 Z';
      const cx = 250, cy = 154, r = 196;
      const all = (c, w) => dot(cx, cy, r, c, w, c) + dot(...KNOB, c, w, c) + [LID, RING, NECK, BODY, FOOT].map(d => p(d, c, w, c)).join('');
      // the gumballs, packed in rows, back rows first
      const pick = 'rygncrgyrcgnryrgcyngrcygrnyrgcrygnrcgyrgncyrgyrcgrnygcryrgycnrgyrcngyrcg', col = { r: 'ws37r', g: 'ws37g', y: 'ws37y', c: 'ws37c', n: 'ws37n' };
      let k = 0, balls = '';
      for (let row = 0; row < 7; row++) for (let i = 0; i < 9; i++) { const x = 250 + (i - 4) * 50 + (row % 2) * 25, y = 26 + row * 47 + ((i * 7 + row * 3) % 5) * 2 - 4; const ch = pick[k++ % pick.length]; if (Math.hypot(x - cx, y - cy) > r + 26) continue; const bb = row === 4 && i === 4;
        balls += dot(x, y, 28, `url(#${bb ? 'ws37c' : col[ch]})`, 6, K) + (bb ? '' : ln(`M${n1(x - 15)},${n1(y - 6)} Q${n1(x - 12)},${n1(y - 17)} ${n1(x - 2)},${n1(y - 18)}`, W, 5, ' opacity=".75"')) + (bb ? ln(`M${x - 15},${y - 22} Q${x + 1},${y} ${x - 15},${y + 22} M${x + 15},${y - 22} Q${x - 1},${y} ${x + 15},${y + 22}`, R, 3.5) + ln(range(4, q => `M${x - 15 + (q === 0 || q === 3 ? 0 : 3)},${y - 14 + q * 9} l7,-3 M${x + 15 - (q === 0 || q === 3 ? 0 : 3)},${y - 14 + q * 9} l-7,-3 `), R, 2.5) : ''); }
      const GLB = `M${cx - r},${cy} A${r},${r} 0 1 1 ${cx + r},${cy} A${r},${r} 0 1 1 ${cx - r},${cy} Z`;
      const arc = (id, z, t, w, sw) => { const q = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})"><text font-family="${FN}" font-size="${z}" fill="${f}" text-anchor="middle"${e}><textPath href="#${id}" startOffset="50%" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text></g>`; return q(K, halo(K, sw), 6) + q(K, halo(K, sw)) + q('url(#ws37w)', halo(C, 5)); };
      const yr = (f, e = '') => `<text x="250" y="516" font-family="${FN}" font-size="60" fill="${f}" text-anchor="middle" textLength="130" lengthAdjust="spacingAndGlyphs"${e}>2037</text>`;
      return `<defs>${rg('ws37r', [[0, RL], [.5, R], [1, RD]])}${rg('ws37g', [[0, '#5CC795'], [.5, '#17794F'], [1, GD]])}${rg('ws37y', [[0, YH], [.5, Y], [1, YD]])}${rg('ws37c', [[0, W], [.6, C], [1, '#CDBF9C']])}${rg('ws37n', [[0, '#7F95CF'], [.5, '#2C4176'], [1, K]])}${lin('ws37a', [[0, RL], [.45, R], [1, RD]])}${lin('ws37b', [[0, GD], [.25, GL], [.5, G], [1, GD]], 'x1="0" y1="0" x2="1" y2="0"')}${lin('ws37d', [[0, YD], [.25, YH], [.6, Y], [1, YD]], 'x1="0" y1="0" x2="1" y2="0"')}${lin('ws37w', [[0, W], [1, YH]])}${lin('ws37e', [[0, '#3E5B96'], [1, N]])}<path id="ws37p" d="M56,208 Q250,150 444,208"/><path id="ws37q" d="M92,434 Q250,454 408,434"/></defs>`
        + [[K, 50], [W, 34], [K, 14]].map(([c, w]) => all(c, w)).join('')
        + dot(...KNOB, 'url(#ws37d)', 9, K)
        + dot(cx, cy, r, 'url(#ws37e)', 11, K) + clip('ws37k', GLB, balls + dot(cx, cy, r - 6, 'none', 12, '#BFD6F2', ' opacity=".5"')) + dot(cx, cy, r, 'none', 11, K)
        + ln('M84,96 C92,66 108,40 130,20', W, 13, ' opacity=".9"') + ln('M77,134 v4', W, 13, ' opacity=".9"') 
        + p(LID, 'url(#ws37a)', 10, K) + ln('M160,-66 C166,-88 186,-102 214,-108', '#FFB3BC', 9)
        + p(RING, 'url(#ws37a)', 10, K) + ln('M120,-36 H380', RL, 7)
        + p(BODY, 'url(#ws37b)', 11, K) + p(NECK, 'url(#ws37a)', 10, K) + ln('M130,331 H370', RL, 6)
        + p(FOOT, 'url(#ws37b)', 10, K) + ln('M36,550 H464', GL, 6)
        + p('M178,464 H322 C330,464 334,468 334,476 V522 C334,530 330,534 322,534 H178 C170,534 166,530 166,522 V476 C166,468 170,464 178,464 Z', 'url(#ws37d)', 9, K) + yr(N, halo(YH, 5))
        + arc('ws37p', 132, 'WORLD', 372, 32) + arc('ws37q', 104, 'SERIES', 304, 26)
        + `<rect data-edge="" x="12" y="-182" width="476" height="798" fill="none"/>`; } };

  // 2038: the broom (ws_2038.png)
  out['ws_2038.png'] = { colors: ['#E9BE62', '#C8102E', '#0E5A3C', '#14213D'],
    about: 'The 2038 logo is a broom, and one of the two clubs would rather not see it. Winning a series without losing a game is a sweep, and people bring brooms to the ballpark to watch the last of it being done. This one is bound with cord in the red of the Americas and the green of the World, so that either side can pick it up, and the year is on the band. It does not come out often. The Boston Braves of 1914 were the first to win the big leagues\' World Series in four straight, against a Philadelphia club that everybody expected to beat them. There were 19 sweeps like that through 2012, and then years without any. No club appears on it.',
    svg: () => {
      const n1 = v => (+v).toFixed(1);
      const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
      const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
      const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
      const g = (t, ...s) => `<g transform="${t}">${s.join('')}</g>`;
      const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
      const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
      const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
      const W = '#FFFFFF', K = '#0A1226', N = '#14213D', NL = '#3B5088', R = '#C8102E', RL = '#F2596B', RD = '#7E0820', G = '#0E5A3C', GL = '#3BAA78', GD = '#06301F', S = '#E9BE62', SL = '#FFE7A3', SD = '#B67C2A', SX = '#7E4F18', C = '#FFFBEF', FN = 'Forte';
      // the straw: two edges and the tips between them; t runs across, from the left edge to the right
      const at = (t, u) => { const a = [168 - 8 * u - 172 * Math.pow(u, 1.15), 10 + 340 * u], b = [332 + 8 * u + 128 * Math.pow(u, .95), 10 + 320 * u], q = 24 * Math.sin(Math.PI * t) * u; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + q]; };
      const J = [0, 22, 4, 28, 10, 34, 8, 24, 0, 30, 12, 36, 6, 26, 14, 32, 4, 28, 8, 34, 10, 22, 2, 26, 0], tips = J.map((j, i) => { const [x, y] = at(i / 24, 1); return `${n1(x - j * .5)},${n1(y + j)}`; });
      const side = t => Array.from({ length: 13 }, (_, i) => at(t, i / 12).map(n1).join(','));
      const STRAW = 'M' + side(0).join(' L') + ' L' + tips.join(' L') + ' L' + side(1).reverse().join(' L') + ' Z';
      const BIND = 'M172,-62 C174,-86 206,-96 250,-96 C294,-96 326,-86 328,-62 L338,22 C300,36 200,36 162,22 Z';
      const POLE = 'M232,-90 V-196 C232,-220 268,-220 268,-196 V-90 Z';
      const HOOK = 'M250,-210 C226,-256 274,-256 250,-210';
      const T = 'rotate(14 250 120)';
      const all = (c, w) => g(T, [STRAW, BIND, POLE].map(d => p(d, c, w, c)).join('') + ln(HOOK, c, 6 + w));
      const stalks = range(47, i => { const t = (i + .5) / 47, q = Array.from({ length: 9 }, (_, j) => at(t, j / 8 * 1.1).map(n1).join(',')); return ln('M' + q.join(' L'), [SL, SD, '#F6D27E', SX][(i * 7) % 4], [5, 4, 6, 3][(i * 5) % 4], ' opacity=".85"'); });
      const band = (u0, c, d) => { const q = Array.from({ length: 15 }, (_, i) => at(i / 14, u0)); const m = 'M' + q.map(v => v.map(n1).join(',')).join(' L'); return ln(m, K, 21) + ln(m, c, 11) + ln(m, d, 11, ' stroke-dasharray="3 13"'); };
      const word = (id, z, t, w, f, d) => { const q = (c, e = '', dy = 0) => g(`translate(0 ${dy})`, `<text font-family="${FN}" font-size="${z}" fill="${c}" text-anchor="middle"${e}><textPath href="#${id}" startOffset="50%" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text>`); return q(K, halo(K, 38), 5) + q(K, halo(K, 36)) + q(C, halo(C, 22)) + q(d, halo(d, 5), 4) + q(f, halo(f, 3)); };
      const yr = (c, e = '') => `<text x="250" y="-8" font-family="${FN}" font-size="62" fill="${c}" text-anchor="middle" textLength="118" lengthAdjust="spacingAndGlyphs"${e}>2038</text>`;
      return `<defs>${lin('ws38s', [[0, S], [.5, '#F4CE7A'], [1, SD]])}${lin('ws38r', [[0, RL], [.45, R], [1, '#A00C24']])}${lin('ws38g', [[0, '#2F9C6B'], [.5, '#12704A'], [1, G]])}${lin('ws38p', [[0, RD], [.3, RL], [.55, R], [1, RD]], 'x1="0" y1="0" x2="1" y2="0"')}${lin('ws38n', [[0, NL], [.5, N], [1, K]])}<path id="ws38a" d="M30,206 Q250,236 456,196"/><path id="ws38b" d="M-16,322 Q232,356 470,308"/></defs>`
        + [[K, 50], [W, 34], [K, 14]].map(([c, w]) => all(c, w)).join('')
        + g(T, ln(HOOK, K, 17) + ln(HOOK, C, 6), p(POLE, 'url(#ws38p)', 10, K), ln('M232,-124 H268 M232,-178 H268', K, 6),
          p(STRAW, 'url(#ws38s)', 10, K), clip('ws38c', STRAW, stalks + p('M330,0 L480,330 V400 H380 C400,260 370,120 300,0 Z', SX, 0, 'none', ' opacity=".3"')), p(STRAW, 'none', 10, K),
          band(.14, R, RL), band(.24, G, GL),
          p(BIND, 'url(#ws38n)', 10, K), ln('M178,-68 C200,-80 300,-80 322,-68', RL, 8), ln('M168,14 C210,26 290,26 332,14', GL, 8), yr(K, halo(K, 10)), yr('#F0D48A'),
          word('ws38a', 150, 'World', 318, 'url(#ws38r)', RD), word('ws38b', 150, 'Series', 384, 'url(#ws38g)', GD))
        + `<rect data-edge="" x="-138" y="-254" width="640" height="736" fill="none"/>`; } };

  // 2039: the bass drum (ws_2039.png)
  out['ws_2039.png'] = { colors: ['#FFFBEF', '#C8102E', '#0E5A3C', '#F0D48A'],
    about: 'The 2039 logo can be heard from the other side of the ballpark. It is a bass drum, with half the hoop in the red of the Americas and half in the green of the World, a beater for each and the year in the middle of the skin. The best-known one in baseball was bought at a garage sale for 25 dollars. John Adams carried it into the bleachers in Cleveland on August 24, 1973, after asking the club, who said it was all right as long as he did not annoy anybody. He sat at the back and drummed for his team for more than 3,000 games. When he started, that club had not won a World Series since 1948, and nobody could say afterward that it was for want of noise. No club appears on it.',
    svg: () => {
      const n1 = v => (+v).toFixed(1);
      const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
      const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
      const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
      const dot = (x, y, r, fill, w = 0, stroke = 'none', extra = '') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
      const g = (t, ...s) => `<g transform="${t}">${s.join('')}</g>`;
      const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
      const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
      const W = '#FFFFFF', K = '#0A1226', N = '#14213D', NL = '#3B5088', R = '#C8102E', RL = '#F2596B', RD = '#7E0820', G = '#0E5A3C', GL = '#3BAA78', GD = '#06301F', Y = '#F0D48A', YL = '#FFE9A8', YH = '#FFF9E2', YD = '#B98A2C', C = '#FFFBEF', CD = '#DCCBA0', T = '#C98B4A', TL = '#F0C084', TD = '#8A5522', FN = 'Wide Latin', F2 = 'Bodoni MT Black';
      const cx = 226, cy = 250, r = 214, DX = 92, DY = -30, PH = Math.atan2(DY, DX) * 180 / Math.PI, pol = (a, q) => [cx + q * Math.cos(a * Math.PI / 180), cy + q * Math.sin(a * Math.PI / 180)].map(n1).join(',');
      const half = (q, w, c, s) => ln(`M${cx},${cy - q} A${q},${q} 0 0 ${s} ${cx},${cy + q}`, c, w, ' style="stroke-linecap:butt"');
      const BT = [[-42, 1], [42, -1]];
      const beat = (c, w, f) => BT.map(([a], i) => g(`translate(270 236) rotate(${a})`, f(i, c, w))).join('');
      const FELT = 'M-44,-330 C-48,-372 -26,-392 0,-392 C26,-392 48,-372 44,-330 C40,-304 22,-294 0,-294 C-22,-294 -40,-304 -44,-330 Z';
      const bs = (i, c, w) => ln('M0,-300 V318', c, 16 + w) + p(FELT, c, w, c) + dot(0, 322, 15, c, w, c);
      const bf = i => ln('M0,-300 V318', K, 30) + ln('M0,-300 V318', T, 14) + ln('M-3,-300 V314', TL, 5) + dot(0, 322, 15, 'url(#ws39y)', 9, K) + p(FELT, 'url(#ws39f)', 10, K) + ln('M-24,-362 q8,-12 20,-13 M10,-340 q12,2 16,-10 M-16,-326 q8,8 18,4', '#C2B28A', 5) + p('M-15,-302 H15 L12,-268 H-12 Z', i ? 'url(#ws39g)' : 'url(#ws39r)', 8, K);
      const sh = (a, q, u) => [cx + DX * u + q * Math.cos(a * Math.PI / 180), cy + DY * u + q * Math.sin(a * Math.PI / 180)].map(n1).join(',');
      const SHELL = `M${sh(PH - 90, r, 0)} L${sh(PH - 90, r, 1)} A${r},${r} 0 0 1 ${sh(PH + 90, r, 1)} L${sh(PH + 90, r, 0)} Z`;
      const HOOP = u => `M${sh(PH - 74, r - 2, u)} A${r - 2},${r - 2} 0 0 1 ${sh(PH + 74, r - 2, u)}`;
      const RA = Array.from({ length: 10 }, (_, i) => PH - 74 + i * 148 / 9), ROPE = 'M' + RA.flatMap((a, i) => [sh(a, r, .1), ...(i < 9 ? [sh((a + RA[i + 1]) / 2, r, .84)] : [])]).join(' L');
      const all = (c, w) => beat(c, w, bs) + dot(cx, cy, r, c, w, c) + p(SHELL, c, w, c);
      const arc = (id, z, t, w) => { const q = (f, e = '', dy = 0) => g(`translate(0 ${dy})`, `<text font-family="${FN}" font-size="${z}" fill="${f}" text-anchor="middle"${e}><textPath href="#${id}" startOffset="50%" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text>`); return [id === 'ws39a' ? RD : GD, id === 'ws39a' ? 'url(#ws39r)' : 'url(#ws39h)'].map((c, i) => i ? q(c) : q(K, halo(K, 9), 3) + q(K, halo(K, 7))).join(''); };
      const yr = (f, e = '', dy = 0) => `<text x="226" y="${286 + dy}" font-family="${F2}" font-size="104" fill="${f}" text-anchor="middle" textLength="216" lengthAdjust="spacingAndGlyphs"${e}>2039</text>`;
      const orn = s => g(`translate(250 250) scale(${s} 1)`, p('M136,0 L152,-14 L168,0 L152,14 Z', 'url(#ws39y)', 5, K));
      return `<defs>${lin('ws39r', [[0, RL], [.45, R], [1, RD]])}${lin('ws39g', [[0, GL], [.45, G], [1, GD]])}${lin('ws39h', [[0, GL], [.5, '#17794F'], [1, G]])}${lin('ws39y', [[0, YH], [.45, Y], [1, YD]])}${lin('ws39n', [[0, NL], [.5, N], [1, K]])}<radialGradient id="ws39f" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="${W}"/><stop offset=".6" stop-color="${C}"/><stop offset="1" stop-color="${CD}"/></radialGradient><path id="ws39a" d="M${cx - 118},${cy} A118,118 0 0 1 ${cx + 118},${cy}"/><path id="ws39b" d="M${cx - 164},${cy} A164,164 0 0 0 ${cx + 164},${cy}"/></defs>`
        + [[K, 50], [W, 34], [K, 14]].map(([c, w]) => all(c, w)).join('')
        + beat(0, 0, bf)
        + p(SHELL, 'url(#ws39n)', 12, K) + ln(HOOP(.93), K, 30) + ln(HOOP(.93), 'url(#ws39g)', 17) + ln(HOOP(.9), GL, 4) + ln(ROPE, K, 15) + ln(ROPE, C, 7) + p(SHELL, 'none', 12, K)
        + dot(cx, cy, r, 'url(#ws39f)', 12, K)
        + half(r - 13, 26, R, 0) + half(r - 13, 26, G, 1) + half(r - 8, 6, RL, 0) + half(r - 8, 6, GL, 1) + half(r - 22, 6, RD, 0) + half(r - 22, 6, GD, 1) + dot(cx, cy, r, 'none', 12, K) + dot(cx, cy, r - 28, 'none', 8, K)
        + arc('ws39a', 62, 'WORLD', 304) + arc('ws39b', 62, 'SERIES', 366)
        + yr(K, halo(K, 14), 5) + yr(K, halo(K, 12)) + yr('url(#ws39y)')
        + `<rect data-edge="" x="-44" y="-102" width="630" height="644" fill="none"/>`; } };

  // 2040: a can of corn (ws_2040.png)
  out['ws_2040.png'] = { colors: ['#C8102E', '#0E5A3C', '#FFC93C', '#FFFBEF'],
    about: 'The 2040 logo is the one thing nobody gets in October. A can of corn is an easy fly ball, the kind an outfielder hardly has to move for. The phrase is old, and the first use anyone has found is given as 1896. The usual story is about a grocer who kept his cans on a high shelf, tipped one off with a pole and caught it in his apron. Nobody has proved it, and people have argued about it ever since. This one has a label in the red of the Americas and the green of the World with the year on the band between them, and it has been opened early. No club appears on it.',
    svg: () => {
      const n1 = v => (+v).toFixed(1);
      const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
      const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
      const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
      const g = (t, ...s) => `<g transform="${t}">${s.join('')}</g>`;
      const ell = (x, y, rx, ry, fill, w = 0, stroke = 'none', extra = '') => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(rx)}" ry="${n1(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
      const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
      const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
      const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
      const W = '#FFFFFF', K = '#0A1226', R = '#C8102E', RL = '#F2596B', RD = '#7E0820', G = '#0E5A3C', GL = '#3BAA78', GD = '#06301F', Y = '#FFC93C', YH = '#FFF3B8', YD = '#D07E10', C = '#FFFBEF', M = '#C4CCD8', MD = '#6C788C', FN = 'Bernard MT Condensed';
      // the can: x 40 to 460, its rims as ellipses 210 by 46
      const band = (y0, y1) => `M44,${y0} A206,44 0 0 0 456,${y0} V${y1} A206,44 0 0 1 44,${y1} Z`;
      const CAN = 'M40,72 V500 A210,46 0 0 0 460,500 V72 A210,46 0 0 0 40,72 Z';
      const TAB = 'M-24,-6 C-24,-34 24,-34 24,-6 L18,44 C16,58 -16,58 -18,44 Z';
      const LT = 'translate(292 -96) rotate(14)';
      const lidS = (c, w) => g(LT, ell(0, 0, 176, 118, c, w, c));
      const KN = []; [[30, 172, 46, 9], [6, 150, 40, 8], [-20, 118, 34, 6], [-46, 74, 22, 4]].forEach(([dy, hw, , n], r) => { for (let i = 0; i < n; i++) KN.push([236 + (i / (n - 1) - .5) * 2 * hw, 62 + dy - 22 * Math.cos((i / (n - 1) - .5) * 2.6) + 8, ((i * 47 + r * 31) % 50) - 25]); });
      KN.sort((a, b) => a[1] - b[1]);
      const KP = 'M-19,-20 C-10,-29 10,-29 19,-20 C27,-8 22,14 9,25 C4,29 -4,29 -9,25 C-22,14 -27,-8 -19,-20 Z';
      const kern = ([x, y, a]) => g(`translate(${n1(x)} ${n1(y)}) rotate(${a}) scale(1.12)`, p(KP, 'url(#ws40k)', 6, K), p('M-6,24 C-7,14 7,14 6,24 Z', C, 2.5, YD), ln('M-11,-13 q7,-7 15,-6', W, 5));
      const all = (c, w) => p(CAN, c, w, c) + lidS(c, w) + KN.map(([x, y]) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="27" fill="${c}" stroke="${c}" stroke-width="${w}"/>`).join('');
      const wd = (id, z, t, w, f, d) => { const q = (c, e = '', dy = 0) => g(`translate(0 ${dy})`, `<text font-family="${FN}" font-size="${z}" fill="${c}" text-anchor="middle"${e}><textPath href="#${id}" startOffset="50%" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text>`); return q(K, halo(K, 22), 7) + q(K, halo(K, 20)) + q(d, halo(d, 7)) + q(f, halo(f, 2)); };
      const arc = (id, y, x0 = 44, ry = 44) => `<path id="${id}" d="M${x0},${y} A${250 - x0},${ry} 0 0 0 ${500 - x0},${y}"/>`;
      const rib = (y, c, w) => ln(`M42,${y} A208,45 0 0 0 458,${y}`, c, w);
      return `<defs>${lin('ws40m', [[0, MD], [.14, W], [.32, M], [.7, '#A4AEBE'], [.88, W], [1, MD]], 'x1="0" y1="0" x2="1" y2="0"')}${lin('ws40r', [[0, RD], [.2, RL], [.42, R], [.75, '#B00C28'], [1, RD]], 'x1="0" y1="0" x2="1" y2="0"')}${lin('ws40g', [[0, GD], [.2, GL], [.42, '#157A50'], [.75, G], [1, GD]], 'x1="0" y1="0" x2="1" y2="0"')}${lin('ws40y', [[0, YD], [.2, YH], [.45, Y], [.75, '#F2B224'], [1, YD]], 'x1="0" y1="0" x2="1" y2="0"')}${lin('ws40k', [[0, '#FFF0A0'], [.45, Y], [1, '#EE9A16']])}${lin('ws40l', [[0, W], [.35, M], [.6, '#EEF2F7'], [1, MD]], 'x1="0" y1="0" x2="1" y2="1"')}${lin('ws40w', [[0, W], [1, YH]])}${arc('ws40a', 204)}${arc('ws40b', 420)}${arc('ws40c', 288)}</defs>`
        + [[K, 50], [W, 34], [K, 14]].map(([c, w]) => all(c, w)).join('')
        + g(LT, ell(0, 0, 176, 118, 'url(#ws40l)', 11, K), ell(0, 0, 150, 98, 'none', 6, MD), ell(0, 0, 142, 91, 'none', 4, W), ell(0, 0, 112, 70, 'none', 5, MD), ln('M-120,-62 C-96,-86 -60,-98 -26,-102', W, 9), g('translate(-20 -14) rotate(-10)', p(TAB, 'url(#ws40m)', 8, K), ell(0, 24, 9, 12, K), ell(0, -8, 6, 6, K)))
        + ell(250, 72, 210, 46, '#3A2208', 11, K) + p(CAN, 'url(#ws40m)', 11, K)
        + ell(250, 72, 196, 38, '#5A3408', 8, K)
        + clip('ws40v', 'M-40,-200 H540 V72 H446 A196,38 0 0 1 54,72 H-40 Z', KN.map(kern).join('')) + ln('M54,72 A196,38 0 0 0 446,72', K, 9) + ln('M48,78 A203,42 0 0 0 452,78', W, 6)
        + rib(92, MD, 5) + rib(500, W, 5) + rib(490, MD, 5)
        + p(band(106, 284), 'url(#ws40r)', 9, K) + p(band(284, 476), 'url(#ws40g)', 9, K)
        + rib(118, YH, 5) + rib(464, YH, 5)
        + p(band(238, 300), 'url(#ws40y)', 9, K)
        + wd('ws40a', 132, 'WORLD', 350, 'url(#ws40w)', RD) + wd('ws40b', 132, 'SERIES', 350, 'url(#ws40w)', GD)
        + `<text font-family="${FN}" font-size="58" fill="${K}" text-anchor="middle"><textPath href="#ws40c" startOffset="50%" textLength="150" lengthAdjust="spacingAndGlyphs">2040</textPath></text>`
        + p(CAN, 'none', 11, K)
        + `<rect data-edge="" x="34" y="-226" width="432" height="778" fill="none"/>`; } };

  // What the three drawings below share.
  const kit = () => {
    const n1 = v => (+v).toFixed(1);
    const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
    const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
    const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
    const g = (t, ...s) => `<g transform="${t}">${s.join('')}</g>`;
    const ell = (x, y, rx, ry, fill, w = 0, stroke = 'none', extra = '') => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(rx)}" ry="${n1(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
    const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
    const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
    const across = 'x1="0" y1="0" x2="1" y2="0"';
    const rg = (id, stops, at = 'cx=".38" cy=".28" r=".85"') => `<radialGradient id="${id}" ${at}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</radialGradient>`;
    const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
    const word = (x, y, z, w, fam, t, f, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${z}" fill="${f}" text-anchor="middle" textLength="${w}" lengthAdjust="spacingAndGlyphs"${extra}>${t}</text>`;
    const sil = f => f('#0A1226', 50) + f('#FFFFFF', 34) + f('#0A1226', 14);
    const edge = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
    return { n1, range, p, ln, g, ell, clip, lin, across, rg, halo, word, sil, edge, W: '#FFFFFF', K: '#0A1226', N: '#14213D', NL: '#3B5088', R: '#C8102E', RL: '#F2596B', RD: '#7E0820', G: '#0E5A3C', GM: '#157A50', GL: '#3BAA78', GD: '#06301F', Y: '#F0D48A', YH: '#FFF9E2', YD: '#B98A2C', C: '#FFFBEF', CD: '#DCCBA0' };
  };

  // 2041: a pair of stirrup socks (ws_2041.png)
  out['ws_2041.png'] = { colors: ['#C8102E', '#0E5A3C', '#FFFBEF', '#F0D48A'],
    about: 'The 2041 logo does not match, and it is not supposed to. One sock is the red of the Americas and the other the green of the World, and each has half of the year at the top. They are stirrup socks, the kind with no toe and no heel, and the white part underneath is another sock. The big leagues have worn them since the early 1900s. The dye in colored wool was not fast, and people believed that it could get into a cut from somebody\'s spikes and poison the blood. Nap Lajoie of Cleveland was spiked in 1905 and the wound went bad enough that there was talk of losing the leg. So the players put a clean white sock on first, called it a sanitary, and cut away the colored one until both would fit in a shoe. No club appears on it.',
    svg: () => {
      const { n1, range, p, ln, g, clip, lin, across, halo, word, sil, edge, W, K, R, RL, RD, G, GM, GL, GD, Y, YH, YD, C, CD } = kit(), FN = 'Rockwell" font-weight="800';
      // one sock, its toe to the left; the other is its mirror with the lettering set the right way round
      const LEG = 'M20,-150 C70,-164 170,-164 220,-150 L216,250 C218,330 236,372 236,424 C236,476 206,500 158,502 L-32,506 C-92,506 -112,470 -92,440 C-72,412 -6,400 14,356 C28,322 24,290 24,250 Z';
      const STR = 'M22,190 L216,190 C216,270 210,306 196,332 C184,360 178,430 190,512 H92 C104,440 84,380 56,344 C34,316 24,290 24,250 Z';
      const CUFF = 'M20,-150 C70,-164 170,-164 220,-150 L219,-62 C170,-74 70,-74 21,-62 Z';
      const knit = (id, c) => `<pattern id="${id}" width="14" height="12" patternUnits="userSpaceOnUse"><path d="M1,2 L7,9 L13,2" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" opacity=".5"/></pattern>`;
      const body = (id, l, m, d, letters, yr, flip) => {
        const TUBE = 'M20,-150 C70,-164 170,-164 220,-150 L216,250 H24 Z';
        const all = p(LEG, 'url(#ws41w)', 12, K) + clip(id + 'a', LEG, range(18, i => ln(`M${-110 + i * 9},380 L${-96 + i * 9},520`, CD, 2.4)) + p('M-120,474 C-40,494 80,484 250,470 V530 H-120 Z', CD, 0, 'none', ' opacity=".7"') + p('M206,300 C214,380 226,420 204,504 H260 V300 Z', CD, 0, 'none', ' opacity=".7"')) + ln('M-70,452 C-50,432 -20,424 6,404', W, 9)
          + p(STR, `url(#${id}g)`, 11, K) + p(TUBE, `url(#${id}g)`) + clip(id + 'b', STR + ' ' + TUBE, p('M0,-170 H240 V520 H0 Z', `url(#${id}k)`) + [[-34, 14], [-12, 7]].map(([y, w]) => ln(`M16,${y} C70,${y - 13} 170,${y - 13} 224,${y}`, C, w)).join('') + p('M186,-170 H240 V520 H176 C190,300 190,60 186,-170 Z', d, 0, 'none', ' opacity=".45"'))
          + ln('M20,-150 L24,250 C24,290 34,316 56,344 C84,380 104,440 92,506 M220,-150 L216,250 C216,270 210,306 196,332 C184,360 178,430 190,506', K, 11) + ln('M44,-40 V230', l, 8, ' opacity=".7"')
          + p(CUFF, `url(#${id}g)`, 11, K) + clip(id + 'c', CUFF, range(16, i => ln(`M${18 + i * 14},-170 V-50`, d, 4, ' opacity=".7"')));
        const lt = (y, z, w, t, f) => word(120, y + 5, z, w, FN, t, K, halo(K, 18)) + word(120, y, z, w, FN, t, K, halo(K, 18)) + word(120, y, z, w, FN, t, f);
        const step = 372 / letters.length, z = letters.length > 5 ? 82 : 94;
        const txt = [...letters].map((c, i) => lt(n1(-8 + step * (i + 1) - (letters.length > 5 ? 2 : 4)), z, c === 'I' ? 48 : c === 'W' ? 118 : 88, c, 'url(#ws41c)')).join('') + lt(-80, 76, 104, yr, 'url(#ws41y)');
        return [all, txt];
      };
      const L = body('ws41r', RL, R, RD, 'WORLD', '20'), S2 = body('ws41s', GL, GM, GD, 'SERIES', '41');
      const LT = 'translate(6 0) rotate(3 120 -150)', RT = 'translate(474 0) scale(-1 1) rotate(3 120 -150)', RX = 'translate(234 0) rotate(-3 120 -150)';
      const sh = (c, w) => g(LT, p(LEG, c, w, c)) + g(RT, p(LEG, c, w, c));
      return `<defs>${lin('ws41w', [[0, W], [.7, C], [1, CD]])}${lin('ws41c', [[0, W], [1, '#FFEFC4']])}${lin('ws41y', [[0, YH], [.5, Y], [1, YD]])}${lin('ws41rg', [[0, RD], [.22, RL], [.45, R], [.8, '#B00C28'], [1, RD]], across)}${lin('ws41sg', [[0, GD], [.22, GL], [.45, GM], [.8, G], [1, GD]], across)}${knit('ws41rk', RD)}${knit('ws41sk', GD)}</defs>`
        + sil(sh) + g(LT, L[0]) + g(RT, S2[0]) + g(LT, L[1]) + g(RX, S2[1])
        + edge(-136, -182, 748, 726); } };

  // 2042: the hot stove (ws_2042.png)
  out['ws_2042.png'] = { colors: ['#C8102E', '#0E5A3C', '#FFB02E', '#C4CCD8'],
    about: 'The 2042 logo is for the day after. When the last out has been made there is no baseball until spring, so people talk about it instead, and that is called the hot stove league. The name comes from the stove in the general store, where a small town would sit in winter and go over the season again. It was in print by 1908. This is a potbelly stove, and the top is enameled in the red of the Americas and the bottom in the green of the World. The year is cut into the door with the fire showing through it. Every trade ever proposed around one of these was a good one. No club appears on it.',
    svg: () => {
      const { range, p, ln, g, ell, clip, lin, across, rg, halo, word, sil, edge, W, K, R, RL, RD, G, GM, GL, GD, C } = kit(), FN = 'Playbill', M = '#C4CCD8', MD = '#5F6B80', I = '#2A3142', IL = '#7C879C', ID = '#10141F';
      const mir = s => g('translate(500 0) scale(-1 1)', s), both = s => s + mir(s);
      const TOP = 'M150,8 H350 C356,70 470,116 482,226 H18 C30,116 144,70 150,8 Z';
      const LOW = 'M18,340 H482 C470,430 392,474 372,520 H128 C108,474 30,430 18,340 Z', MID = 'M8,220 H492 V346 H8 Z';
      const LID = 'M118,-22 H382 C396,-22 396,12 382,12 H118 C104,12 104,-22 118,-22 Z', BASE = 'M96,514 H404 L432,556 H68 Z', LEG = 'M98,552 H170 C166,584 140,592 126,634 H60 C64,600 92,590 98,552 Z';
      const PIPE = 'M204,-20 V-130 C204,-176 232,-200 276,-200 H362 V-108 H300 C296,-108 296,-106 296,-100 V-20 Z', RING = 'M356,-212 H384 V-96 H356 Z', RING2 = 'M194,-84 H306 V-58 H194 Z';
      const KNOB = c => p('M306,-46 H332', 'none', 9, c);
      const all = (c, w) => [TOP, LOW, MID, LID, BASE, PIPE, RING, RING2].map(d => p(d, c, w, c)).join('') + both(p(LEG, c, w, c));
      const DOOR = 'M92,228 H408 C416,228 420,232 420,240 V326 C420,334 416,338 408,338 H92 C84,338 80,334 80,326 V240 C80,232 84,228 92,228 Z';
      const wd = (y, z, w, t, d) => { const q = (c, k = '', dy = 0) => word(250, y + dy, z, w, FN, t, c, k); return q(K, halo(K, 24), 7) + q(K, halo(K, 24)) + q(d, halo(d, 8)) + q('url(#ws42w)'); };
      const yr = (c, k = '') => word(250, 321, 100, 286, 'Stencil', '2042', c, k);
      const flame = (x, y, s) => g(`translate(${x} ${y}) scale(${s})`, p('M0,0 C-26,-8 -30,-36 -12,-58 C-10,-44 -4,-42 0,-50 C6,-64 0,-76 -4,-86 C22,-72 34,-40 26,-18 C22,-6 12,0 0,0 Z', '#FF7A18') + p('M2,0 C-12,-6 -12,-22 -2,-36 C4,-26 16,-22 12,-8 C10,-2 6,0 2,0 Z', '#FFE27A'));
      return `<defs>${lin('ws42r', [[0, RD], [.2, RL], [.42, R], [.75, '#B00C28'], [1, RD]], across)}${lin('ws42g', [[0, GD], [.2, GL], [.42, GM], [.75, G], [1, GD]], across)}${lin('ws42i', [[0, ID], [.24, IL], [.5, I], [1, ID]], across)}${lin('ws42m', [[0, MD], [.16, W], [.4, M], [.72, '#96A2B4'], [.88, W], [1, MD]], across)}${lin('ws42w', [[0, W], [1, '#FFEFC4']])}${rg('ws42f', [[0, '#FFF6B0'], [.45, '#FFC02E'], [1, '#F0500E']], 'cx=".5" cy=".7" r=".7"')}${lin('ws42h', [[0, '#8892A4'], [.4, I], [1, ID]])}</defs>` + sil(all)
        + p(PIPE, 'url(#ws42i)', 11, K) + ln('M226,-40 V-126 C226,-160 246,-178 282,-178 H346', '#A9B3C5', 8, ' opacity=".8"') + ln('M212,-160 L262,-122 M240,-190 L278,-134', K, 6) + p(RING, 'url(#ws42h)', 10, K) + p(RING2, 'url(#ws42m)', 10, K)
        + both(p(LEG, 'url(#ws42m)', 11, K) + ln('M112,566 C112,592 88,604 80,622', W, 6))
        + p(TOP, 'url(#ws42r)', 11, K) + ln('M176,26 C166,82 74,122 52,196', W, 12, ' opacity=".6"') + ln('M160,32 H340', RD, 7)
        + p(LOW, 'url(#ws42g)', 11, K) + ln('M50,362 C64,414 108,444 134,482', W, 11, ' opacity=".5"') + ln('M132,502 H368', GD, 7)
        + p(LID, 'url(#ws42m)', 10, K) + p(BASE, 'url(#ws42m)', 11, K) + ln('M92,540 H408', MD, 5)
        + p(MID, 'url(#ws42i)', 11, K) + both(ell(44, 250, 9, 9, M, 5, K) + ell(44, 316, 9, 9, M, 5, K))
        + p(DOOR, 'url(#ws42h)', 9, K) + clip('ws42d', 'M96,240 H404 V328 H96 Z', p('M90,236 H410 V332 H90 Z', '#3A0A06') + range(9, i => flame(110 + i * 36, 332, .9 + (i * 5 % 4) * .1)))
        + p('M96,240 H404 V328 H96 Z', 'none', 7, K) + yr(K, halo(K, 20)) + yr('url(#ws42f)') + yr('none', ' stroke="#FFF3B0" stroke-width="2.5"')
        + wd(186, 150, 320, 'WORLD', RD) + wd(454, 144, 326, 'SERIES', GD)
        + edge(-2, -218, 504, 862); } };

  // 2043: a duck decoy (ws_2043.png)
  out['ws_2043.png'] = { colors: ['#0E5A3C', '#C8102E', '#F0B93C', '#14213D'],
    about: 'The 2043 logo is a duck, and it is made of wood. Ducks on the pond are runners on base. Arch McDonald, who called the games of the Washington Senators on the radio from 1934, was fond of saying it, and he is one of the first people known to have done so. He was born in Arkansas, where they take ducks seriously. This is a decoy, a carved and painted one, and it is there to make other ducks come down and join it. The wing is the green of the World and the side is the red of the Americas, and the year is on the water. A series is usually lost by the club that leaves the most of them out there. No club appears on it.',
    svg: () => {
      const { range, p, ln, g, ell, clip, lin, rg, halo, word, sil, edge, W, K, N, NL, R, RL, RD, G, GM, GL, GD, Y, YH, YD, C, CD } = kit(), FN = 'Britannic" font-weight="700', B = '#F0B93C', BL = '#FFE08A', BD = '#B8740E', H = '#6B3A1E';
      const BODY = 'M-150,150 C-128,150 -96,168 -66,150 C0,92 120,74 230,96 C300,110 330,96 372,92 C450,92 520,150 520,256 C520,370 430,440 270,442 H90 C-20,440 -96,366 -120,268 C-128,230 -150,200 -172,176 C-184,162 -172,150 -150,150 Z';
      const HEAD = 'M346,136 C356,96 340,70 330,30 C314,-50 370,-108 446,-104 C510,-100 546,-54 542,2 C540,50 506,72 500,120 C498,140 506,156 512,170 C470,206 380,196 346,136 Z';
      const BILL = 'M520,-46 C560,-34 590,-6 640,0 C668,4 670,32 644,38 C600,48 552,44 524,34 C536,8 534,-20 520,-46 Z';
      const WING = 'M-96,214 C-40,140 80,112 200,128 C290,140 352,176 366,222 C370,250 330,262 280,266 C170,276 60,268 -96,214 Z';
      const POND = 'M-150,402 C-110,382 -70,382 -30,402 C10,422 50,422 90,402 C130,382 170,382 210,402 C250,422 290,422 330,402 C370,382 410,382 450,402 C490,422 530,422 570,402 L592,418 C600,470 560,530 480,538 H-60 C-140,530 -180,470 -172,418 Z';
      const all = (c, w) => [BODY, HEAD, BILL, POND].map(d => p(d, c, w, c)).join('');
      const arc = (id, d) => `<path id="${id}" d="${d}"/>`;
      const wd = (id, z, w, t, d) => { const q = (c, k = '', dy = 0) => g(`translate(0 ${dy})`, `<text font-family="${FN}" font-size="${z}" fill="${c}" text-anchor="middle"${k}><textPath href="#${id}" startOffset="50%" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text>`); return q(K, halo(K, 22), 6) + q(K, halo(K, 22)) + q(d, halo(d, 7)) + q('url(#ws43w)'); };
      const yr = (c, k = '', dy = 0) => word(210, 508 + dy, 84, 230, FN, '2043', c, k);
      return `<defs>${rg('ws43r', [[0, RL], [.5, R], [1, RD]], 'cx=".4" cy=".45" r=".7"')}${lin('ws43g', [[0, GL], [.5, GM], [1, G]])}${rg('ws43h', [[0, '#62D19A'], [.35, GM], [.75, G], [1, GD]], 'cx=".45" cy=".25" r=".75"')}${lin('ws43b', [[0, BL], [.5, B], [1, BD]])}${lin('ws43w', [[0, W], [1, '#FFEFC4']])}${lin('ws43n', [[0, NL], [.45, '#22386E'], [1, N]])}${lin('ws43y', [[0, YH], [.5, Y], [1, YD]])}${arc('ws43a', 'M-60,256 C40,216 230,216 350,248')}${arc('ws43c', 'M-46,360 C60,374 260,376 400,358')}</defs>` + sil(all)
        + p(BODY, 'url(#ws43r)', 12, K)
        + clip('ws43e', BODY, p('M-190,140 C-120,150 -80,170 -76,200 C-80,240 -100,270 -124,290 H-200 Z', 'url(#ws43n)', 9, K) + ln('M-160,168 C-130,176 -110,190 -100,214', C, 7)
          + p('M388,80 C440,150 452,280 392,420 H560 V80 Z', H, 9, K) + range(6, i => ln(`M${430 + i * 3},${206 + i * 32} q36,12 70,-10`, '#A8683C', 6)) + [[-96, 296, 60], [-78, 326, 44], [-60, 392, 90], [60, 408, 120], [240, 404, 110], [-20, 142, 90], [130, 104, 110], [250, 118, 90], [404, 176, 30]].map(([x, y, l]) => ln(`M${x},${y} q${l / 2},9 ${l},1`, RD, 5, ' opacity=".75"')).join(''))
        + ln('M-52,160 C20,104 130,92 222,112', W, 9, ' opacity=".55"')
        + p(WING, 'url(#ws43g)', 10, K) + clip('ws43f', WING, range(6, i => ln(`M${-90 + i * 14},${222 - i * 15} C${20 + i * 20},${250 - i * 22} ${200 + i * 14},${262 - i * 22} 370,${246 - i * 20}`, i % 2 ? GD : GL, 4, ' opacity=".55"')))
        + p(HEAD, 'url(#ws43h)', 12, K) + clip('ws43i', HEAD, p('M330,110 C384,156 464,158 520,112 L540,230 H320 Z', H, 6, K) + p('M500,-90 C560,-40 550,40 500,90 C520,30 528,-30 500,-90 Z', GD, 0, 'none', ' opacity=".6"') + p('M330,84 C380,128 460,132 524,86 L524,116 C464,160 384,158 330,114 Z', C, 7, K) + range(5, i => ln(`M${352 + i * 9},${46 + i * 6} q30,20 62,16`, GD, 4, ' opacity=".6"')))
        + p(HEAD, 'none', 12, K) + ln('M354,-6 C354,-48 384,-76 424,-80', W, 11, ' opacity=".75"')
        + p(BILL, 'url(#ws43b)', 11, K) + ln('M536,10 C572,22 610,24 652,20', BD, 6) + ln('M556,-14 C576,-4 592,4 612,8', W, 6, ' opacity=".8"') + ell(572, 2, 7, 3.5, K)
        + ell(470, -30, 22, 23, B, 8, K) + ell(472, -30, 11, 12, K) + ell(466, -36, 5, 5, W)
        + wd('ws43a', 104, 300, 'WORLD', GD) + wd('ws43c', 98, 350, 'SERIES', RD)
        + p(POND, 'url(#ws43n)', 12, K) + ln('M-146,422 C-108,404 -70,404 -32,422 C10,442 50,442 92,422 C130,404 170,404 210,422 C250,442 290,442 330,422 C370,404 410,404 450,422 C490,442 528,442 566,424', '#9FC6F2', 7) + ln('M-120,474 q40,-14 80,0 M460,474 q40,14 82,-2 M-60,506 q30,8 60,0 M420,508 q30,-8 60,0', '#6C93D0', 6)
        + yr(K, halo(K, 16), 5) + yr(K, halo(K, 16)) + yr('url(#ws43y)')
        + edge(-186, -118, 858, 664); } };

  // 2044: a bunch of rhubarb (ws_2044.png)
  out['ws_2044.png'] = { colors: ['#0E5A3C', '#C8102E', '#F0D48A', '#FFFBEF'],
    about: 'The 2044 logo is a bunch of rhubarb, and in baseball that is an argument. A rhubarb is the kind with a manager in it, and an umpire, and some dirt kicked over something. Red Barber made the word popular on the radio from Brooklyn in the late 1930s and the 1940s. He said he had it from the newspapermen, and one of them had heard it in a bar. Nobody has ever settled why it should be rhubarb. The plant comes in the right colors without any help: the leaves are the green of the World and the stalks are the red of the Americas, with a letter on each, and the year is on the band that holds them together. The leaves are poisonous. The stalks are only sour. No club appears on it.',
    svg: () => {
      const { n1, range, p, ln, g, clip, lin, across, rg, halo, word, sil, edge, W, K, R, RL, RD, G, GM, GL, GD, Y, YH, YD, C } = kit(), FN = 'Cooper Black';
      const mir = s => g('translate(500 0) scale(-1 1)', s);
      const HALF = [[250, 236], [304, 268], [378, 276], [446, 254], [492, 204], [496, 140], [462, 78], [416, 24], [362, -28], [306, -70], [250, -104]];
      const PTS = [...HALF, ...HALF.slice(1, -1).reverse().map(([x, y]) => [500 - x, y])];
      const LEAF = 'M' + PTS[0] + ' ' + PTS.map((a, i) => { const b = PTS[(i + 1) % PTS.length], r = n1(Math.hypot(b[0] - a[0], b[1] - a[1]) * .6); return 'A' + r + ',' + r + ' 0 0 0 ' + b; }).join(' ') + ' Z';
      const SIDE = 'translate(196 262) rotate(-84) scale(.7) translate(-250 -236)';
      const X = [-2.5, -1.5, -.5, .5, 1.5, 2.5];
      const stalk = i => { const k = X[i]; const t = 250 + k * 61, m = 250 + k * 55, b = 250 + k * 70, L = [32, 28, 35]; return 'M' + (t - L[0]) + ',206 C' + (t - L[0]) + ',330 ' + (m - L[1]) + ',380 ' + (m - L[1]) + ',450 C' + (m - L[1]) + ',500 ' + (b - L[2]) + ',530 ' + (b - L[2] - 2) + ',574 Q' + b + ',' + (592 + (i * 7) % 12) + ' ' + (b + L[2] + 2) + ',574 C' + (b + L[2]) + ',530 ' + (m + L[1]) + ',500 ' + (m + L[1]) + ',450 C' + (m + L[1]) + ',380 ' + (t + L[0]) + ',330 ' + (t + L[0]) + ',206 Z'; };
      const BAND = 'M82,440 C190,456 310,456 418,440 C426,466 426,500 418,524 C310,540 190,540 82,524 C74,500 74,466 82,440 Z';
      const all = (c, w) => g(SIDE, p(LEAF, c, w / .7, c)) + mir(g(SIDE, p(LEAF, c, w / .7, c))) + X.map((_, i) => p(stalk(i), c, w, c)).join('') + p(LEAF, c, w, c) + p(BAND, c, w, c);
      const veins = 'M250,250 C250,140 250,20 250,-70 M250,214 C310,206 390,210 450,190 M250,70 C290,40 330,10 352,-14 M250,214 C190,206 110,210 50,190 M250,70 C210,40 170,10 148,-14';
      const leaf = (id, f) => p(LEAF, f, 12, K) + clip(id, LEAF, PTS.map(([x, y], i) => ln('M' + x + ',' + y + ' Q' + n1(x * .86 + 35 + (i % 2) * 12) + ',' + n1(y * .86 + 14) + ' ' + n1(x * .74 + 65) + ',' + n1(y * .74 + 25), GD, 7, ' opacity=".55"') + ln('M' + n1(x * .97 + 12) + ',' + n1(y * .97 - 6) + ' Q' + n1(x * .84 + 48) + ',' + n1(y * .84 + 8) + ' ' + n1(x * .76 + 68) + ',' + n1(y * .76 + 14), GL, 5, ' opacity=".6"')).join('') + ln(veins, GD, 17, ' opacity=".6"') + ln(veins, '#E8506A', 8) + ln(veins, '#FFB3BC', 2.6));
      const wd = (y, z, w, t, d, f) => { const q = (c, k = '', dy = 0) => word(250, y + dy, z, w, FN, t, c, k); return q(K, halo(K, 26), 7) + q(K, halo(K, 26)) + q(d, halo(d, 9)) + q(f); };
      const lt = (i, c) => { const x = n1(250 + X[i] * 58.5), q = (f, k = '', dy = 0) => word(x, 388 + dy, 96, c === 'I' ? 32 : 50, FN, c, f, k); return q(K, halo(K, 15), 4) + q(K, halo(K, 15)) + q('url(#ws44w)'); };
      const yr = (c, k = '', dy = 0) => word(250, 512 + dy, 80, 236, FN, '2044', c, k);
      return '<defs>' + lin('ws44s', [[0, RD], [.22, RL], [.48, R], [.8, '#A60B26'], [1, RD]], across) + rg('ws44l', [[0, '#4FC48C'], [.45, GM], [.8, G], [1, GD]], 'cx=".45" cy=".35" r=".7"') + lin('ws44d', [[0, GM], [1, GD]]) + lin('ws44w', [[0, W], [1, '#FFEFC4']]) + lin('ws44y', [[0, YH], [.5, Y], [1, YD]]) + '</defs>' + sil(all)
        + g(SIDE, leaf('ws44a', 'url(#ws44d)')) + mir(g(SIDE, leaf('ws44b', 'url(#ws44d)')))
        + [0, 5, 1, 4, 2, 3].map(i => p(stalk(i), 'url(#ws44s)', 10, K) + clip('ws44c' + i, stalk(i), range(3, j => ln('M' + (250 + X[i] * 61 - 12 + j * 14) + ',200 C' + (250 + X[i] * 61 - 12 + j * 14) + ',340 ' + (250 + X[i] * 55 - 10 + j * 12) + ',380 ' + (250 + X[i] * 55 - 10 + j * 12) + ',450 C' + (250 + X[i] * 55 - 10 + j * 12) + ',510 ' + (250 + X[i] * 70 - 14 + j * 15) + ',530 ' + (250 + X[i] * 70 - 14 + j * 15) + ',600', j ? RD : '#FFB3BC', j ? 4 : 6, ' opacity=".7"')) + p('M0,566 H500 V620 H0 Z', '#F6D9B8') + p('M0,562 H500 V570 H0 Z', K))).join('')
        + X.map((_, i) => p(stalk(i), 'none', 10, K)).join('')
        + leaf('ws44e', 'url(#ws44l)')
        + wd(176, 138, 372, 'WORLD', GD, 'url(#ws44w)') + [...'SERIES'].map((c, i) => lt(i, c)).join('')
        + p(BAND, 'url(#ws44y)', 12, K) + ln('M92,456 C196,470 304,470 408,456 M92,510 C196,524 304,524 408,510', YD, 5)
        + yr(K, halo(K, 14), 4) + yr(K, halo(K, 14)) + yr('url(#ws44w)')
        + edge(-60, -140, 620, 740); } };

  // 2045: a steel tape measure (ws_2045.png)
  out['ws_2045.png'] = { colors: ['#C8102E', '#0E5A3C', '#FFC93C', '#C4CCD8'],
    about: 'The 2045 logo is for finding out how far it went. On April 17, 1953 Mickey Mantle hit a ball out of Griffith Stadium in Washington, and Red Patterson, who did the publicity for the Yankees, went looking for it and came back with a distance, 565 feet. That is where the tape-measure home run is said to begin. Patterson did not have a tape measure. He took the distance to the wall, which was known, and walked off the rest. People have been arguing about the number ever since, and this one would have settled it. The case is the red of the Americas on top and the green of the World below, and it has been pulled out as far as the year. No club appears on it.',
    svg: () => {
      const { range, p, ln, g, ell, clip, lin, rg, halo, word, sil, edge, W, K, R, RL, RD, G, GM, GL, GD } = kit(), FN = 'Rockwell" font-weight="900', Y = '#FFC93C', YH = '#FFEFA0', YD = '#E08A00', S = '#C4CCD8', SD = '#6C778C';
      const CASE = 'M58,60 H270 C364,60 424,118 432,212 L440,372 C442,400 428,414 402,414 H48 C16,414 -2,396 -2,364 V120 C-2,82 20,60 58,60 Z';
      const LOCK = 'M286,58 L300,26 C304,18 312,14 322,18 L384,52 C394,58 396,66 390,76 L374,104 C352,80 322,64 286,58 Z';
      const TAPE = 'M410,282 H690 V400 H410 Z', HOOK = 'M668,272 H700 C712,272 716,278 716,288 V446 C716,458 710,462 702,462 H692 C684,462 680,458 680,450 V410 H668 Z', PANEL = 'M66,84 H262 C346,84 396,132 404,214 L412,352 C413,376 404,386 382,386 H56 C32,386 22,374 22,352 V126 C22,98 36,84 66,84 Z';
      const all = (c, w) => [CASE, LOCK, TAPE, HOOK].map(d => p(d, c, w, c)).join('');
      const wd = (x, y, z, w, t, d) => { const q = (c, k = '', dy = 0) => word(x, y + dy, z, w, FN, t, c, k); return q(K, halo(K, 24), 6) + q(K, halo(K, 24)) + q(d, halo(d, 8)) + q('url(#ws45w)'); };
      const screw = (x, y, a) => ell(x, y, 12, 12, 'url(#ws45s)', 5, K) + g('translate(' + x + ' ' + y + ') rotate(' + a + ')', ln('M-6,0 H6 M0,-6 V6', K, 4));
      return '<defs>' + rg('ws45r', [[0, RL], [.45, R], [1, RD]], 'cx=".3" cy=".2" r=".9"') + lin('ws45g', [[0, GL], [.4, GM], [1, GD]]) + lin('ws45y', [[0, YH], [.35, Y], [.8, Y], [1, YD]]) + lin('ws45k', [[0, '#5A6684'], [.3, '#2A3148'], [1, '#141A2C']]) + lin('ws45s', [[0, W], [.5, S], [1, SD]]) + lin('ws45w', [[0, W], [1, '#FFEFC4']]) + '</defs>' + sil(all)
        + p(TAPE, 'url(#ws45y)', 11, K)
        + clip('ws45t', TAPE, range(26, i => ln('M' + (452 + i * 10) + ',282 V' + (i % 10 === 5 ? 318 : i % 5 === 0 ? 312 : 300), K, 3.6)) + p('M410,282 H462 V400 H410 Z', K, 0, 'none', ' opacity=".28"') + ln('M452,393 H680', '#B96A00', 5, ' opacity=".6"')) + p(TAPE, 'none', 11, K)
        + word(566, 384, 78, 188, FN, '2045', K)
        + p(HOOK, 'url(#ws45s)', 10, K) + ell(692, 314, 5, 5, K) + ell(692, 368, 5, 5, K) + ln('M705,288 V444', W, 5, ' opacity=".9"')
        + p(LOCK, 'url(#ws45y)', 11, K) + range(4, i => ln('M' + (312 + i * 17) + ',' + (32 + i * 9) + ' l-10,20', K, 6))
        + p(CASE, 'url(#ws45k)', 13, K) + clip('ws45b', CASE, range(7, i => ln('M-10,' + (150 + i * 30) + ' H26', K, 8) + ln('M-10,' + (156 + i * 30) + ' H22', '#8793AD', 3)) + range(9, i => ln('M' + (70 + i * 32) + ',430 V382', K, 8) + ln('M' + (76 + i * 32) + ',430 V386', '#5E6A85', 3))) + ln('M14,122 C14,92 32,74 62,74 H270 C350,74 402,120 416,190', '#8793AD', 6) + p(PANEL, 'url(#ws45r)', 9, K)
        + clip('ws45c', PANEL, p('M-10,244 C120,228 300,228 450,252 V430 H-10 Z', 'url(#ws45g)', 10, K) + ln('M-10,256 C120,240 300,240 450,264', GL, 6, ' opacity=".9"'))
        + p(PANEL, 'none', 9, K) + ln('M42,156 V130 C42,112 52,104 70,104 H250', W, 11, ' opacity=".75"') + ln('M318,112 C350,124 372,150 380,184', RL, 8, ' opacity=".8"')
        + p('M416,266 H450 V414 H424 C414,414 410,408 410,400 V274 Z', '#2A3148', 10, K) + ln('M427,284 V396', '#7B879F', 6)
        + screw(52, 360, 20) + screw(376, 360, 60)
        + wd(212, 210, 104, 312, 'WORLD', RD) + wd(214, 338, 90, 284, 'SERIES', GD)
        + edge(-28, -12, 770, 500); } };

  return out;
};
Object.assign(module.exports, { KEEP, wsFile });
