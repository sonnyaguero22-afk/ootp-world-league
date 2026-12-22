// The 1978 primary marks of Athens, Rome (the Gladiators), Bordeaux, Yokohama and Calcutta. Same rules as
// logos/sixties.js: a different idea each, built on the city's own craft and history. `data-edge` marks the outline.
module.exports = ({ SERIF, SANS }) => {
  const W = '#fff', out = {};
  const flip = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const p = (d, fill, w, stroke) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const f = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
  const ln = (d, c, w, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
  const edge = d => `<path data-edge="" d="${d}" fill="none"/>`;
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const n1 = v => v.toFixed(1);
  const pol = (cx, cy, r, a) => `${n1(cx + r * Math.cos(a))},${n1(cy + r * Math.sin(a))}`;
  const at = (x, y, a, s, inner) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${inner}</g>`;
  const starD = (cx, cy, r, k = 0.4) => 'M' + Array.from({ length: 10 }, (_, i) => pol(cx, cy, i % 2 ? r * k : r, -Math.PI / 2 + i * Math.PI / 5)).join(' L') + ' Z';
  // A limb through joints [x, y, radius], each stretch tapering to the next
  const limb = (js, fill, grow = 0) => js.map(([x, y, r], i) => {
    const c = dot(x, y, r + grow, fill), n = js[i + 1];
    if (!n) return c;
    const a = Math.atan2(n[1] - y, n[0] - x) + Math.PI / 2, q = n[2] + grow, r0 = r + grow;
    return c + f(`M${pol(x, y, r0, a)} L${pol(n[0], n[1], q, a)} L${pol(n[0], n[1], q, a + Math.PI)} L${pol(x, y, r0, a + Math.PI)} Z`, fill);
  }).join('');

  // ---------- Athens: the torch race on a Dipylon shield ----------
  out['athens_olympians_1978.png'] = { colors: ['#CC202A', '#203468', '#FFFFFF'], about: 'The army officers who seized Greece on April 21, 1967 put a phoenix on its coins with a soldier standing guard in front, and jailed, exiled and tortured those who spoke against them. In November 1973 a tank broke down the gate of the Athens Polytechnic, where students had shut themselves in. The regime fell in July 1974, democracy came back, and that December Greeks voted to be a republic with no king. The club had worn its old badge, the torch in its wreath, all the way through. The 1978 crest takes the torch off the wall and has somebody run with it. In the torch race of ancient Athens, teams passed the fire from hand to hand from the altar of Prometheus in the Academy to the city, in through the quarter of the potters, and a team whose flame died had lost. The runner is drawn as those potters painted athletes, a dark figure with its lines scratched in, and the crest is the waisted shield seen on the great funeral vases from the cemetery by the Dipylon, the gate on that road.',
    svg: () => { const R = '#CC202A', N = '#203468', K = '#0F1936', C = '#FFF6E3';
      const D = 'M250,12 C345,12 446,38 466,112 C478,158 446,186 406,204 C376,218 364,232 364,250 C364,268 376,282 406,296 C446,314 478,342 466,388 C446,462 345,488 250,488 C155,488 54,462 34,388 C22,342 54,314 94,296 C124,282 136,268 136,250 C136,232 124,218 94,204 C54,186 22,158 34,112 C54,38 155,12 250,12 Z';
      const band = (c, w, dash = '') => `<path d="${D}" fill="none" stroke="${c}" stroke-width="${w}"${dash}/>`;
      const flame = p('M0,8 C-26,2 -30,-20 -16,-36 C-16,-26 -10,-22 -6,-24 C-12,-44 2,-58 -4,-72 C20,-60 24,-42 18,-30 C24,-32 26,-38 25,-44 C38,-26 34,2 0,8 Z', R, 6, K) + f('M0,2 C-12,-2 -13,-14 -4,-26 C-2,-16 4,-20 6,-32 C16,-18 14,0 0,2 Z', '#F9C23C');
      const torch = p('M-7,4 L7,4 L5,66 L-5,66 Z', N, 5, K) + p('M-17,-6 H17 L11,10 H-11 Z', R, 5, K) + ln('M-6,24 H6 M-6,34 H6', C, 3);
      const back = [[226, 156, 15], [176, 196, 11], [132, 160, 7], [122, 148, 8]];
      const front = [[262, 152, 15], [304, 180, 11], [350, 146, 7], [358, 140, 9]];
      const legB = [[232, 270, 25], [192, 338, 17], [118, 334, 9], [100, 334, 8]], legF = [[262, 270, 26], [340, 318, 18], [312, 374, 9], [310, 382, 9]];
      const tunic = 'M216,134 C230,126 258,126 274,136 C284,170 282,202 280,222 C296,244 306,262 312,284 C286,298 262,296 246,286 C226,300 202,300 186,286 C196,262 208,242 214,222 C208,192 206,160 216,134 Z';
      const head = p('M-8,-34 C14,-38 28,-26 29,-12 L38,5 L30,9 L33,16 L28,20 L30,28 C28,36 16,37 6,35 L6,52 H-24 L-24,24 C-40,12 -40,-28 -8,-34 Z', N, 0, 'none')
        + dot(-28, 22, 8, N) + dot(-34, 10, 8, N) + dot(-37, -4, 8, N)
        + ln('M-36,-8 C-20,-14 6,-20 28,-14', R, 8) + ln('M-37,-8 C-52,-10 -58,2 -72,-6 M-37,-5 C-50,2 -56,12 -68,12', R, 5)
        + p('M6,-2 C12,-9 22,-8 27,-2 C20,3 12,3 6,-2 Z', C, 0, 'none') + dot(18, -3, 3.6, K) + ln('M6,-9 C12,-14 20,-13 27,-9', C, 2.5) + ln('M22,20 L28,20', C, 3) + ln('M-8,2 C-16,0 -16,14 -8,14', C, 3) + ln('M6,34 C0,32 -6,26 -8,18', C, 2.5);
      const foot = (x, y, a) => at(x, y, a, 1, p('M-10,-8 C-14,4 -10,12 -4,12 H34 C38,8 34,2 26,0 L8,-8 Z', N, 0, 'none') + ln('M-9,-4 H8 M-4,12 H34', R, 4));
      return edge(D) + p(D, K, 12, K) + clip('ath78', D, f('M0,0 H500 V500 H0 Z', C) + f('M0,396 H500 V500 H0 Z', N) + ln('M40,397 H460', R, 7)
        + band(N, 74) + band(C, 62, ' stroke-dasharray="11 9"') + band(R, 38) + band(K, 12))
        + limb(back, N) + limb(legB, N) + foot(103, 330, 96) + limb(legF, N) + foot(310, 380, 0)
        + ln('M196,330 C180,336 160,338 140,336 M334,306 C326,300 316,300 308,304 M330,330 L316,366', C, 3)
        + p(tunic, R, 5, C) + ln('M232,232 L212,290 M246,234 V284 M262,234 L284,290 M228,140 C226,168 230,194 232,218 M250,138 V218 M266,142 C270,170 268,196 266,218', C, 3) + ln('M213,224 C236,232 260,232 281,224', C, 11) + ln('M213,224 C236,232 260,232 281,224', N, 6)
        + at(362, 146, 8, 1, torch) + limb(front, N) + ln('M352,134 l12,4 M350,142 l12,4', C, 2.5) + at(363, 138, 8, .92, flame)
        + at(246, 92, 4, 1, head)
        + `<text x="250" y="437" ${SANS} font-size="38" fill="${C}" text-anchor="middle" textLength="184" lengthAdjust="spacing">ΑΘΗΝΑ</text>`; } };

  // ---------- Rome: the film-poster gladiator ----------
  out['rome_gladiators_1978.png'] = { colors: ['#791730', '#A1A9AD', '#FFFFFF'], about: 'Rome went back to making gladiators in the 1950s. Between about 1958 and 1965 the studios at Cinecittà, on the edge of the city, and their rivals turned out sword-and-sandal films as fast as the plywood temples could be repainted, until the spaghetti westerns took over the lots. They were sold with painted posters: rays of light, a jaw, a raised sword and a title that seemed cut from a quarry. The 1978 crest is one of those posters. The film runs down both sides, sprocket holes and all, the title is ROMA in blocks of stone, and the founding year, MDCCCLXXI, is in Roman numerals, like the date at the end of the credits.',
    svg: () => { const M = '#791730', Md = '#4A0B1C', G = '#A1A9AD', Gl = '#DDE2E4', Gd = '#6A7378', K = '#1C070D', C = '#FFF4E2', S = '#D99A68', Sd = '#B06E42', H = '#3B1D16';
      const D = 'M26,70 H474 V352 C474,424 366,462 250,492 C134,462 26,424 26,352 Z';
      const IN = 'M76,84 H424 V500 H76 Z';
      const holes = range(9, i => `<rect x="42" y="${88 + i * 34}" width="20" height="21" rx="5" fill="${C}"/>`);
      const rays = range(15, i => { const a = -Math.PI + (i - .5) * Math.PI / 14; return f(`M250,300 L${pol(250, 300, 420, a - .056)} L${pol(250, 300, 420, a + .056)} Z`, '#A3324C'); });
      const armR = [[352, 262, 36], [412, 188, 25], [386, 128, 17], [380, 106, 15]];
      const sword = at(380, 98, -171, 1, p('M26,-15 H236 L276,0 L236,15 H26 Z', Gl, 8, K) + f('M28,2 H238 L268,0 L238,12 H28 Z', G) + ln('M34,0 H226', Gd, 4) + p('M14,-28 H28 V28 H14 Z', G, 7, K) + p('M-28,-9 H14 V9 H-28 Z', H, 6, K) + dot(-38, 0, 15, G, 7, K));
      const hair = [[190, 150, 20], [196, 122, 21], [218, 102, 21], [246, 94, 22], [276, 100, 21], [299, 119, 21], [308, 148, 20]];
      const face = 'M196,142 C194,176 196,208 206,226 C218,246 236,256 250,256 C264,256 282,246 294,226 C304,208 306,176 304,142 C290,122 210,122 196,142 Z';
      const beard = 'M194,172 C200,186 204,196 210,204 C222,194 238,192 250,198 C262,192 278,194 290,204 C296,196 300,186 306,172 C308,206 302,232 288,248 C276,262 262,268 250,268 C238,268 224,262 212,248 C198,232 192,206 194,172 Z';
      const torso = 'M212,250 H288 C296,264 330,262 362,238 C392,252 398,290 382,322 L372,420 H128 L118,322 C102,290 108,252 138,238 C170,262 204,264 212,250 Z';
      const T = (x, y, s, c, extra) => `<text x="${x}" y="${y}" ${SERIF} font-size="${s}" text-anchor="middle" fill="${c}"${extra}</text>`;
      const wide = ' textLength="318" lengthAdjust="spacingAndGlyphs">ROMA';
      const title = T(250, 418, 100, K, ` stroke="${K}" stroke-width="30" stroke-linejoin="round"${wide}`) + T(250, 408, 100, K, ` stroke="${K}" stroke-width="30" stroke-linejoin="round"${wide}`) + range(11, i => T(250, 418 - i, 100, Gd, wide)) + T(250, 406, 100, Gl, wide);
      return edge(D) + `<rect data-edge="" x="100" y="28" width="300" height="40" fill="none"/>` + p(D, K, 24, K) + clip('rg78', D, f('M0,0 H500 V500 H0 Z', K) + flip(holes) + clip('rg78i', IN, f('M0,0 H500 V500 H0 Z', M) + rays + dot(250, 190, 128, '#C8576A') + dot(250, 190, 104, C)))
        + ln('M76,72 V432 M424,72 V432', G, 5)
        + clip('rg78t', D, p(torso, S, 9, K) + f('M212,262 C230,280 270,280 288,262 L284,252 H216 Z', Sd) + ln('M250,296 V350 M176,318 C200,334 232,332 248,318 M324,318 C300,334 268,332 252,318', Sd, 6)
          + p('M128,266 L156,246 L350,360 L330,392 Z', H, 7, K) + range(5, i => dot(170 + i * 38, 275 + i * 22.6, 6, Gl, 3, K)))
        + p('M88,330 C76,280 96,234 138,226 C172,222 192,238 196,262 C172,282 150,310 146,346 Z', G, 9, K) + ln('M104,318 C98,280 114,254 146,248 M126,326 C126,296 142,274 170,264', K, 5) + ln('M98,268 C108,250 122,242 138,240', Gl, 6) + dot(148, 256, 5, C, 3, K)
        + limb(armR, K, 5) + limb(armR, S) + dot(338, 280, 33, S) + dot(330, 262, 26, S) + ln('M334,236 C322,246 316,262 318,280 M384,296 C378,306 370,312 360,314', Sd, 6) + ln('M424,206 C420,220 408,234 394,246 M372,136 C376,150 384,162 392,170', Sd, 6) + limb([[396, 152, 21], [404, 170, 24]], K, 5) + limb([[396, 152, 21], [404, 170, 24]], H) + ln('M376,158 L416,144 M382,176 L426,160', G, 6)
        + sword + p('M356,82 C352,74 362,68 372,72 L398,78 C408,82 408,92 404,98 C406,108 398,118 388,116 L366,112 C354,110 352,102 354,96 C350,92 352,86 356,82 Z', S, 6, K) + ln('M372,74 L368,110 M384,77 L380,113 M396,80 L392,114', K, 4)
        + dot(191, 184, 11, S, 7, K) + dot(309, 184, 11, S, 7, K)
        + p(face, S, 9, K) + f('M250,132 C290,132 300,150 300,180 C300,220 280,250 250,252 C262,220 266,180 250,132 Z', Sd, ' opacity=".55"')
        + p(beard, H, 6, K)
        + hair.map(([x, y, r]) => dot(x, y, r, H, 7, K)).join('') + dot(246, 116, 22, H) + dot(222, 118, 18, H) + dot(274, 120, 18, H) + dot(204, 136, 13, H) + dot(296, 136, 13, H) + hair.map(([x, y]) => ln(`M${x - 8},${y + 2} a8,8 0 1 1 9,7`, '#7A4430', 4)).join('') + ln('M236,122 a8,8 0 1 1 9,7 M262,124 a7,7 0 1 1 8,6 M212,130 a6,6 0 1 1 7,6', '#7A4430', 4)
        + ln('M210,158 L240,166 M290,158 L260,166', K, 9) + p('M214,170 C222,164 234,166 240,174 C232,180 220,180 214,170 Z', W, 3, K) + p('M286,170 C278,164 266,166 260,174 C268,180 280,180 286,170 Z', W, 3, K) + dot(229, 173, 4.6, K) + dot(271, 173, 4.6, K)
        + ln('M247,170 C244,184 240,192 238,196 C244,202 256,202 262,196', K, 5) + p('M230,216 C242,210 258,210 270,216 C266,232 234,232 230,216 Z', W, 5, K) + ln('M232,219 H268', K, 2.5)
        + title + T(250, 451, 26, C, ' letter-spacing="4">MDCCCLXXI'); } };

  // ---------- Bordeaux: the stone face of Bacchus ----------
  out['bordeaux_vignerons_1978.png'] = { colors: ['#8A1538', '#C5A253', '#FFFFFF', '#000000'], about: 'More than 3,000 stone faces look down on the streets of Bordeaux. They are called mascarons, and most were carved in the 1700s, when the city grew rich on wine and on the Atlantic trade, slaves and the sugar they were forced to grow included, and rebuilt itself in blond limestone. Many sit on the keystone over a door or a window: gods, old men of the sea, lions, neighbors pulling faces. The 1978 crest is a keystone of its own, and the face on it is Bacchus, god of wine, with vine leaves in his hair, grapes at his ears and a beard cut in curls. It replaces the plain bunch of grapes the club had worn since it joined in 1921.',
    svg: () => { const B = '#8A1538', Bd = '#560A20', Au = '#C5A253', K = '#1B070C', C = '#FFF1D2', S = '#F1DCAA', Sd = '#D9BC80', Sk = '#8A6630', V = '#B52B53';
      const D = 'M20,64 C160,-4 340,-4 480,64 L416,430 C330,500 170,500 84,430 Z', I = 'M50,84 C170,28 330,28 450,84 L392,416 C316,472 184,472 108,416 Z';
      const spiral = 'M' + Array.from({ length: 22 }, (_, i) => pol(0, 0, 15 - i * .62, Math.PI * .9 + i * .42)).join(' L');
      const curl = (x, y, r, s = 1) => dot(x, y, r, S, 6, K) + `<g transform="translate(${x} ${y}) scale(${s * r / 22} ${r / 22})">${ln(spiral, Sk, 4.5)}</g>`;
      const leaf = (x, y, a, s, c = Au) => at(x, y, a, s, p('M0,34 C-10,30 -16,24 -18,16 C-30,20 -38,12 -42,2 L-30,-4 C-36,-14 -34,-24 -28,-32 L-16,-26 C-14,-38 -8,-46 0,-52 C8,-46 14,-38 16,-26 L28,-32 C34,-24 36,-14 30,-4 L42,2 C38,12 30,20 18,16 C16,24 10,30 0,34 Z', c, 6, K) + ln('M0,28 V-36 M0,12 L-26,4 M0,12 L26,4 M0,-6 L-18,-20 M0,-6 L18,-20', Bd, 4));
      const grapes = (x, y) => [[-26, 0], [0, -6], [26, 0], [-30, 24], [-6, 20], [18, 24], [-18, 46], [8, 46], [-8, 68], [2, 88]].map(([a, b]) => dot(x + a, y + b, 15.5, V, 6, K) + ln(`M${x + a - 6},${y + b - 2} a7,7 0 0 1 6,-6`, '#F3A9BC', 4)).join('');
      const face = 'M166,196 C160,250 168,300 190,330 C210,356 290,356 310,330 C332,300 340,250 334,196 C320,160 180,160 166,196 Z';
      const beard = [[172, 300, 22, 1], [182, 338, 23, 1], [206, 372, 23, 1], [328, 300, 22, -1], [318, 338, 23, -1], [294, 372, 23, -1], [230, 402, 21, 1], [270, 402, 21, -1], [250, 368, 25, 1]].map(a => curl(...a)).join('');
      const joints = ln('M50,150 L120,160 M46,236 L112,240 M70,320 L128,318 M92,390 L150,372', Bd, 6);
      return edge(D) + p(D, K, 12, K) + p(D, Au, 0, 'none') + p(I, B, 8, K)
        + clip('bx78i', I, range(13, i => { const a = -Math.PI + i * Math.PI / 12; return ln(`M250,240 L${pol(250, 240, 330, a)}`, '#9C2147', 9); }) + flip(joints))
        + `<path id="bx78a" d="M66,122 C170,66 330,66 434,122" fill="none"/><text ${SERIF} font-size="50" fill="${C}" text-anchor="middle" stroke="${K}" stroke-width="8" paint-order="stroke" stroke-linejoin="round"><textPath href="#bx78a" startOffset="50%" textLength="330" lengthAdjust="spacingAndGlyphs">BORDEAUX</textPath></text>`
        + grapes(136, 236) + grapes(364, 236) + beard
        + p(face, S, 9, K) + clip('bx78f', face, f('M300,160 C318,230 306,300 280,350 H350 V160 Z', Sd) + f('M150,170 H350 V206 C300,184 200,184 150,206 Z', Sd))
        // brow, eyes with drilled pupils, nose, cheeks
        + p('M178,226 C188,204 220,204 240,226 C222,220 200,220 184,234 Z', S, 5, K) + p('M322,226 C312,204 280,204 260,226 C278,220 300,220 316,234 Z', S, 5, K)
        + p('M188,246 C198,230 222,230 234,248 C222,260 198,260 188,246 Z', C, 5, K) + p('M312,246 C302,230 278,230 266,248 C278,260 302,260 312,246 Z', C, 5, K) + dot(214, 245, 7, K) + dot(286, 245, 7, K)
        + ln('M192,262 C204,270 220,270 230,262 M308,262 C296,270 280,270 270,262', Sk, 4) + ln('M240,214 V206 M260,214 V206', K, 5)
        + p('M240,226 C240,250 236,264 226,272 C216,282 224,296 238,292 C244,298 256,298 262,292 C276,296 284,282 274,272 C264,264 260,250 260,226 Z', S, 5, K) + ln('M246,232 V262', W, 6)
        + ln('M184,282 C190,274 202,274 208,284 M316,282 C310,274 298,274 292,284', Sk, 5)
        + p('M212,316 C230,308 270,308 288,316 C286,346 268,356 250,356 C232,356 214,346 212,316 Z', Bd, 6, K) + f('M222,320 C240,314 260,314 278,320 L276,328 H224 Z', C) + f('M232,346 C240,336 260,336 268,346 C260,352 240,352 232,346 Z', V)
        + flip(p('M250,304 C232,294 212,302 200,314 C188,324 172,320 170,304 C158,322 168,342 190,342 C214,342 232,326 250,318 Z', S, 6, K) + ln('M238,307 C220,306 210,318 194,328', Sk, 4))
        + leaf(150, 204, -62, .86) + leaf(350, 204, 62, .86) + leaf(188, 168, -32, .95) + leaf(312, 168, 32, .95) + leaf(250, 160, 0, 1.05)
        + `<text x="138" y="418" ${SERIF} font-size="36" fill="${C}" text-anchor="middle">19</text><text x="362" y="418" ${SERIF} font-size="36" fill="${C}" text-anchor="middle">21</text>`; } };

  // ---------- Yokohama: the silk scarf ----------
  out['yokohama_baystars_1978.png'] = { colors: ['#560F73', '#FFC001', '#FFFFFF'], about: 'Yokohama was built on silk. Raw silk from the farms inland went out through its port to the world, and the city learned to print on it as well: Yokohama scarves, screened by hand one color after another, were known far beyond Japan after the war. The 1978 mark is one of them, a square of silk laid on its point, with the name running round the border the way scarf makers do it. In the middle the star comes up over the bay in stripes, behind the Marine Tower, which opened in 1961 and carried a lighthouse lamp at the top. The kanji in the corners, 横 and 浜, are the name of the city.',
    svg: () => { const P = '#560F73', Pd = '#2E0642', Pl = '#8A3FA8', Y = '#FFC001', K = '#1C0329', C = '#FFF8E4';
      const D = 'M250,8 C262,8 268,16 276,26 C326,84 416,172 474,224 C484,232 492,240 492,250 C492,260 484,268 474,276 C416,328 326,416 276,474 C268,484 262,492 250,492 C238,492 232,484 224,474 C174,416 84,328 26,276 C16,268 8,260 8,250 C8,240 16,232 26,224 C84,172 174,84 224,26 C232,16 238,8 250,8 Z';
      const I = 'M250,84 L416,250 L250,416 L84,250 Z';
      const stars = [[232, Pl], [204, P], [178, Y], [150, C], [126, '#E8902A'], [102, Y]].map(([r, c]) => p(starD(250, 236, r, .46), c, 0, 'none')).join('');
      const wave = (x, y) => dot(x, y, 30, C, 4, Pd) + dot(x, y, 21, P) + dot(x, y, 13, Y) + dot(x, y, 6, P);
      const sea = range(5, j => range(9, i => wave(10 + i * 60 + (j % 2) * 30, 330 + j * 20)));
      const tower = p('M238,196 L226,322 H274 L262,196 Z', C, 6, K) + ln('M236,218 L264,240 M264,218 L234,240 M234,246 L267,270 M266,246 L231,270 M231,276 L270,302 M269,276 L228,302', P, 4.5) + p('M222,166 H278 L272,198 H228 Z', C, 6, K) + ln('M230,176 H270 M231,186 H269', P, 5) + p('M238,146 H262 V166 H238 Z', Y, 6, K) + ln('M250,144 V112', K, 9) + ln('M250,142 V114', C, 4);
      const ship = at(322, 288, 0, .85, p('M-46,-4 H42 L32,20 H-36 Z', Pd, 5, C) + p('M-26,-18 H22 V-4 H-26 Z', C, 0, 'none') + p('M-8,-34 H6 V-18 H-8 Z', Y, 0, 'none'));
      const word = (id, d, t, len, c) => `<path id="${id}" d="${d}" fill="none"/><text ${SANS} font-size="39" fill="${c}" text-anchor="middle"><textPath href="#${id}" startOffset="50%" textLength="${len}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text>`;
      const knot = (x, y, a) => at(x, y, a, 1, ln('M-22,0 C-12,-14 12,14 22,0 M-22,0 C-12,14 12,-14 22,0', Y, 6));
      const kan = (x, y, t) => `<text x="${x}" y="${y}" font-family="Yu Gothic, Meiryo, WenQuanYi Zen Hei, sans-serif" font-weight="bold" font-size="38" fill="${Y}" text-anchor="middle">${t}</text>`;
      return edge(D) + p(D, K, 12, K) + p(D, C, 0, 'none') + at(11, 11, 0, .956, p(D, P, 5, K))
        + clip('yk78', I, f('M0,0 H500 V500 H0 Z', Pd) + stars + ship + tower + sea)
        + p(I, 'none', 14, K) + p(I, 'none', 7, Y)
        + word('yk78a', 'M66,252 L252,66', 'YOKOHAMA', 206, C) + word('yk78b', 'M248,66 L434,252', 'BAYSTARS', 206, C)
        + [0, 1, 2, 3].map(i => knot(100 + i * 31, 314 + i * 31, 45) + knot(400 - i * 31, 314 + i * 31, -45)).join('')
        + kan(49, 264, '横') + kan(451, 264, '浜') + f(starD(250, 52, 21), Y) + f(starD(250, 449, 21), Y); } };

  // ---------- Calcutta: the Kalighat tiger ----------
  out['calcutta_royal_bengals_1978.png'] = { colors: ['#E8792A', '#0F4D3A', '#FFFFFF', '#171775'], about: 'In the 1800s painters called patuas set up by the Kalighat temple in Calcutta and sold pictures to pilgrims, done fast on mill-made paper with a loaded brush: long black lines, a swell of color inside them, no background. Besides the gods they painted the city\'s sayings and scandals, and a favorite was the holy cat, with a devout man\'s mark on its forehead and a stolen fish in its mouth. The 1978 crest has a royal Bengal tiger sit for the same portrait. He looks just as pious, and what he has stolen is the baseball. The roof over him is the temple\'s own, the curved Bengal roof with a smaller one on top, shaped after the bent bamboo and thatch of village huts. Below is the city\'s name in Bengali, কলকাতা.',
    svg: () => { const O = '#E8792A', Od = '#B8450F', Ol = '#FFB464', G = '#0F4D3A', Gl = '#2C8566', B = '#171775', K = '#120D16', C = '#FFF3DA', Y = '#F6C445', R = '#C22B2B';
      const TOP = 'M126,104 C156,96 176,66 186,40 C224,22 276,22 314,40 C324,66 344,96 374,104 C300,84 200,84 126,104 Z';
      const ROOF = 'M14,222 C56,204 92,160 108,112 C196,82 304,82 392,112 C408,160 444,204 486,222 C340,168 160,168 14,222 Z';
      const BODY = 'M52,196 C180,160 320,160 448,196 V476 C448,484 442,490 434,490 H66 C58,490 52,484 52,476 Z';
      const PAN = 'M70,214 C180,176 320,176 430,214 V398 H70 Z';
      const ribs = (x0, x1, y0, y1, n, c) => range(n, i => { const t = i / (n - 1) * 2 - 1; return ln(`M${n1(250 + t * x0)},${y0} Q${n1(250 + t * (x0 + 6))},${(y0 + y1) / 2} ${n1(250 + t * x1)},${y1}`, c, 5); });
      const fin = (x, y, s) => at(x, y, 0, s, p('M-8,0 C-16,-10 -10,-20 0,-22 C10,-20 16,-10 8,0 Z', Y, 6, K) + ln('M0,-22 V-34', K, 11) + ln('M0,-22 V-33', Y, 4));
      const tail = 'M392,330 C436,322 424,262 388,264 C366,266 366,240 386,230';
      const body = 'M150,268 C200,226 300,228 362,250 C410,268 416,322 402,392 H346 C352,372 350,354 340,344 C308,350 270,350 242,342 L236,392 H128 C122,350 126,300 150,268 Z';
      const stripes = 'M232,240 C226,262 230,286 244,300 C240,276 242,258 250,240 Z M268,238 C264,262 270,288 286,304 C280,278 280,258 286,240 Z M304,240 C304,262 312,286 330,300 C322,276 320,258 324,243 Z M344,248 C348,268 360,284 378,294 C368,276 362,262 360,252 Z M404,316 C388,310 368,312 352,322 C370,322 388,328 404,336 Z M404,350 C390,344 372,346 358,354 C374,354 388,360 402,368 Z M238,350 C224,344 212,346 202,352 C214,354 226,360 236,366 Z';
      const head = 'M92,238 C78,214 98,194 120,208 C142,194 190,194 212,208 C234,194 254,214 240,238 C258,268 252,316 222,340 C198,358 134,358 110,340 C80,316 74,268 92,238 Z';
      const eye = s => at(166 + s * 36, 266, 0, 1, `<g transform="scale(${s} 1)">` + p('M-22,8 C-14,-14 12,-18 38,-8 C28,10 -2,20 -22,8 Z', W, 6, K) + dot(4, -2, 9.5, K) + dot(1, -5, 3, W) + ln('M-24,-10 C-10,-28 16,-32 40,-20', K, 7) + '</g>');
      const paw = (x, y) => p(`M${x - 34},${y} C${x - 38},${y - 24} ${x + 38},${y - 24} ${x + 34},${y} Z`, Ol, 7, K) + ln(`M${x - 11},${y - 4} V${y - 14} M${x + 11},${y - 4} V${y - 14}`, K, 5);
      const seam = ln('M-20,-28 C-6,-14 -6,14 -20,28 M20,-28 C6,-14 6,14 20,28', R, 4) + ln('M-20,-20 l10,-4 M-14,-8 l11,-2 M-14,6 l11,2 M-20,18 l10,5 M20,-20 l-10,-4 M14,-8 l-11,-2 M14,6 l-11,2 M20,18 l-10,5', R, 3);
      const bord = range(19, i => p(`M${60 + i * 20},404 l10,14 l10,-14 Z`, i % 2 ? Y : O, 0, 'none'));
      return edge(TOP) + edge(ROOF) + edge(BODY) + `<rect data-edge="" x="240" y="6" width="20" height="20" fill="none"/>` + [TOP, ROOF, BODY].map(d => p(d, K, 22, K)).join('') + [186, 250, 314].map(x => fin(x, x === 250 ? 34 : 42, x === 250 ? 1 : .8)).join('')
        + '<defs><linearGradient id="cc78g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9500F"/><stop offset=".35" stop-color="#F08A35"/><stop offset=".75" stop-color="#FFC27C"/><stop offset="1" stop-color="#E8792A"/></linearGradient><radialGradient id="cc78h" cx=".5" cy=".55" r=".6"><stop offset="0" stop-color="#FFC27C"/><stop offset=".6" stop-color="#EE8230"/><stop offset="1" stop-color="#C24C10"/></radialGradient></defs>'
        + f(BODY, G) + p(PAN, C, 7, K)
        + clip('cc78p', PAN, ln(tail, K, 27) + ln(tail, O, 15) + ln(tail, K, 15, ' stroke-dasharray="7 19" style="stroke-linecap:butt"')
          + p(body, 'url(#cc78g)', 9, K) + f(stripes, K) + ln('M242,342 C250,330 256,318 258,306 M340,344 C344,330 352,320 364,316', K, 7) + paw(152, 394) + paw(208, 394) + paw(374, 394))
        + p(ROOF, G, 0, 'none') + clip('cc78r', ROOF, ribs(120, 210, 90, 240, 13, Gl) + ln('M14,222 C160,168 340,168 486,222', B, 34) + ln('M0,205 C160,148 340,148 500,205', Y, 5)) + ln('M36,206 C168,160 332,160 464,206', C, 6, ' stroke-dasharray="1 14"') + ln(ROOF, K, 7)
        + p(TOP, O, 0, 'none') + clip('cc78q', TOP, ribs(50, 100, 30, 110, 9, Od) + ln('M126,104 C200,84 300,84 374,104', B, 20)) + ln(TOP, K, 7)
        + p(head, 'url(#cc78h)', 9, K) + p('M100,232 C92,218 106,208 118,218 Z', '#F5A9A0', 4, K) + p('M232,232 C240,218 226,208 214,218 Z', '#F5A9A0', 4, K)
        + f('M116,316 c0,-22 24,-28 50,-24 c26,-4 50,2 50,24 c0,22 -24,34 -50,34 s-50,-12 -50,-34 Z', C)
        + f('M130,208 L146,234 L148,206 Z M202,208 L186,234 L184,206 Z M88,262 L112,272 L86,280 Z M244,262 L220,272 L246,280 Z M88,296 L112,298 L94,312 Z M244,296 L220,298 L238,312 Z', K)
        + ln('M158,214 V238 C158,250 174,250 174,238 V214', W, 7) + ln('M166,218 V238', R, 6)
        + eye(-1) + eye(1)
        + ln('M156,276 C152,288 150,292 148,298 M176,276 C180,288 182,292 184,298', Od, 5) + p('M146,298 C156,292 176,292 186,298 C184,310 174,316 166,316 C158,316 148,310 146,298 Z', R, 6, K)
        + p('M122,322 C138,330 154,328 166,318 C178,328 194,330 210,322 C208,350 190,366 166,366 C142,366 124,350 122,322 Z', '#6A1016', 6, K)
        + at(166, 350, -14, 1, dot(0, 0, 32, W, 7, K) + seam) + p('M136,326 l7,17 l8,-15 Z M196,326 l-7,17 l-8,-15 Z', W, 4, K)
        + ln('M112,308 C94,304 76,306 62,312 M112,318 C96,320 82,328 72,338 M220,308 C238,304 256,306 270,312 M220,318 C236,320 250,328 260,338', K, 3.5)
        + `<text x="250" y="468" font-family="Nirmala UI, FreeSans, DejaVu Sans, sans-serif" font-weight="bold" font-size="58" fill="${Y}" text-anchor="middle">কলকাতা</text>` + bord; } };

  return out;
};
