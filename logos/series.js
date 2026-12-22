// The World Series logos (CLAUDE.md, World Series logos). The first came in 1978, and a design is kept for years at a
// time: KEEP says through which season each one serves, so no file is needed for the years between. A logo that carries
// a year in its art gets no entry here and shows for its own season only.
//   1978-1984  the straw boater with the double-V W (below)
//   1985       the next plain design is due (ws_1985.png), to serve through 1991
//   1992-1997  one design with only the year changing, a file a season
//   1998, 1999 one new design for the two; from 2000 a new logo every year
const KEEP = { 1978: 1984 };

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
  return out;
};
Object.assign(module.exports, { KEEP, wsFile });
