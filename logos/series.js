// The World Series logos (CLAUDE.md, World Series logos). The first came in 1978, and a design is kept for years at a
// time: KEEP says through which season each one serves, so no file is needed for the years between. A logo that carries
// a year in its art gets no entry here and shows for its own season only.
//   1978-1984  the straw boater with the double-V W (below)
//   1985-1991  the hat seen from above, a ball for its crown (ws_1985.png)
//   1992-1997  one design with only the year changing, a file a season
//   1998, 1999 one new design for the two; from 2000 a new logo every year
const KEEP = { 1978: 1984, 1985: 1991 };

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
  return out;
};
Object.assign(module.exports, { KEEP, wsFile });
