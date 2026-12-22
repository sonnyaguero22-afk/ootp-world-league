// The 1980 primary marks of Buenos Aires, Pittsburgh, Winnipeg, Tehran and Denver. Same rules as logos/sixties.js: a different
// idea each, built on the city's own craft and history. `data-edge` marks the outline.
module.exports = () => {
  const out = {};
  const mir = 'translate(500 0) scale(-1 1)';
  const flip = s => `${s}<g transform="${mir}">${s}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
  const edge = d => `<path data-edge="" d="${d}" fill="none"/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const n1 = v => (+v).toFixed(1);
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const el = (x, y, rx, ry, fill, w = 0, stroke = 'none') => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const at = (x, y, a, s, inner) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${s})">${inner}</g>`;
  // An outline from its right half: a start on the center line, then cubic segments down to the center line again
  const sym = (s, segs) => {
    const m = ([x, y]) => [500 - x, y], pts = [s, ...segs.flat()], q = ([x, y]) => `${x},${y}`;
    let d = `M${q(s)}`;
    segs.forEach(g => { d += ` C${g.map(q).join(' ')}`; });
    for (let i = pts.length - 1; i > 0; i -= 3) d += ` C${q(m(pts[i - 1]))} ${q(m(pts[i - 2]))} ${q(m(pts[i - 3]))}`;
    return d + ' Z';
  };
  const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
  const SLAB = 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif', GOTH = 'Old English Text MT, UnifrakturCook, DejaVu Serif, serif';

  // ---------- Buenos Aires: the gaucho in the saddle, in fileteado ----------
  out['buenos_aires_gauchos_1980.png'] = { colors: ['#791730', '#FFE300', '#FFFFFF'], about: 'The gaucho sits his horse out on the pampas, in a flat-brimmed hat and a striped poncho, on a saddle padded with sheepskin. The painting around the horse is fileteado, the scrolls, flowers and black letter that sign painters of Buenos Aires put on carts, trucks and buses. A 1975 rule had taken it off the city\'s buses. In 1980 Argentina was in the fifth year of a military dictatorship that kidnapped, tortured and killed thousands of its own people and denied it. It lasted until December 1983.',
    svg: () => { const M = '#791730', Ml = '#B23A58', Y = '#FFE300', Yd = '#D99A00', K = '#1E0610', C = '#FFF4DC', T = '#2F8F83';
      const D = sym([250, 12], [[[284, 10], [296, 40], [330, 38]], [[366, 36], [392, 16], [424, 36]], [[456, 58], [440, 98], [462, 124]], [[490, 156], [490, 184], [474, 214]], [[462, 238], [490, 262], [490, 300]], [[490, 338], [462, 352], [456, 384]], [[448, 426], [412, 440], [370, 440]], [[326, 440], [306, 462], [288, 480]], [[276, 492], [262, 492], [250, 492]]]);
      const WIN = sym([250, 92], [[[340, 92], [410, 150], [410, 226]], [[410, 300], [350, 346], [250, 346]]]);
      const horse = 'M158,98 L148,72 L170,90 C192,98 212,124 230,156 C248,168 284,172 312,160 C338,154 358,168 360,194 C362,214 352,228 346,240 C344,256 351,266 349,282 L345,316 L354,333 H326 L330,312 L328,286 C320,270 310,258 304,242 C280,252 242,252 224,244 L221,284 L217,316 L224,333 H196 L201,312 L200,282 C198,264 192,250 185,236 C174,222 170,206 172,190 C168,172 162,160 150,154 C142,160 134,172 125,184 C118,194 104,195 98,187 C94,179 97,168 104,160 C112,142 120,122 132,108 C140,100 148,96 158,98 Z';
      const far = 'M196,226 L184,284 L176,316 L180,333 H154 L160,312 L168,276 L172,226 Z M352,216 C358,244 376,264 374,284 L372,316 L380,333 H354 L357,312 L352,286 L330,250 Z';
      const tail = 'M354,176 C384,182 388,220 382,250 C378,276 384,296 376,312 C362,296 356,262 358,232 Z';
      const H = '#F7DFB0', Hd = '#D9AE6C', B = '#3A1A12', Ag = '#E3E7EA';
      const hoof = (x, y) => p(`M${x},${y} l3,-11 h20 l5,11 Z`, B, 3, K);
      const saddle = p('M224,150 C246,166 288,168 316,152 C324,176 324,202 316,216 C290,224 252,224 228,216 C220,196 218,170 224,150 Z', M, 6, K) + ln('M231,206 C256,213 290,213 312,206', Y, 5) + ln('M233,195 l8,-8 l8,9 l8,-8 l8,9 l8,-8 l8,9 l8,-8 l8,8 l8,-8 l6,6', Y, 4)
        + p('M218,152 C214,136 226,128 236,136 C252,148 288,148 304,134 C316,126 328,138 322,152 C326,166 318,176 308,172 C302,184 288,184 282,176 C274,186 262,186 256,176 C248,184 234,182 232,170 C222,170 216,162 218,152 Z', C, 6, K) + ln('M232,150 q8,8 16,2 M258,158 q9,7 18,0 M286,152 q8,6 16,-2', '#C9B28A', 4)
        + ln('M264,184 V228', K, 9) + ln('M264,184 V228', '#C9CED2', 4) + dot(264, 239, 11, 'none', 9, K) + dot(264, 239, 11, 'none', 4, Ag);
      const STR = 'M150,99 L136,126 L148,153 M112,145 L132,167 M136,126 L112,145', REIN = 'M122,158 C140,196 184,172 208,128';
      const bridle = ln(STR, K, 9) + ln(STR, Ag, 4.5) + dot(136, 126, 5, Y, 2.5, K) + ln(REIN, K, 8) + ln(REIN, Y, 3.6) + dot(121, 157, 6, Ag, 3, K);
      const rider = p('M258,150 C240,158 222,176 220,196 C220,210 232,216 240,214 L238,240 H266 L268,210 C284,200 300,180 304,156 Z', '#EDEFF2', 7, K) + ln('M250,206 C262,200 274,190 280,178', '#AEB6BC', 4)
        + p('M239,212 H267 L268,246 C268,254 262,256 254,256 H222 C216,256 216,246 224,244 L238,240 Z', B, 7, K) + ln('M212,258 H268', Ag, 6)
        + p('M250,58 C232,72 214,100 204,124 C200,134 208,142 218,138 L230,134 C226,146 226,154 230,160 C258,172 292,170 318,158 C316,124 304,82 284,60 Z', M, 7, K)
        + ln('M236,82 C250,90 280,90 296,80', Y, 6) + ln('M221,106 C246,120 288,120 306,106', C, 6) + ln('M232,138 C258,150 292,148 314,138', Y, 6)
        + dot(207, 131, 9, '#D99A6A', 6, K)
        + p('M246,22 L244,34 L236,44 L244,48 L244,58 C250,64 262,64 270,62 L282,58 V22 Z', '#D99A6A', 7, K) + p('M262,24 H284 V46 C276,46 268,40 262,24 Z', B) + ln('M242,49 C250,45 256,46 260,50', B, 6) + dot(251, 33, 3.4, K)
        + p('M244,58 C256,68 276,68 288,56 L292,68 C276,80 254,80 242,70 Z', Y, 6, K)
        + p('M240,18 C240,-6 248,-12 266,-10 C284,-12 290,-4 290,18 Z', B, 7, K) + ln('M243,12 H287', Y, 6) + p('M212,20 C232,12 298,12 318,20 C312,30 220,30 212,20 Z', B, 7, K);
      const curl = c => p('M0,0 C-6,-34 18,-62 50,-58 C78,-54 86,-22 66,-8 C50,2 34,-10 40,-24 C44,-32 54,-30 54,-22 C62,-30 54,-44 40,-42 C22,-40 16,-18 24,4 C34,16 60,18 78,8 C70,34 24,36 0,0 Z', c, 6, K) + ln('M8,-8 C6,-32 24,-50 48,-49 C62,-47 70,-36 68,-26', C, 4) + ln('M20,14 C34,22 52,22 64,18', C, 3);
      const flower = (x, y, s, c = Ml) => at(x, y, 0, s, range(5, i => at(0, 0, i * 72, 1, p('M0,-4 C-20,-10 -18,-32 0,-32 C18,-32 20,-10 0,-4 Z', c, 5, K) + ln('M-7,-25 C-3,-28 3,-28 7,-25', C, 3))) + dot(0, 0, 10, Y, 4.5, K) + dot(-2, -2, 3, C));
      const leaf = (x, y, a, s) => at(x, y, a, s, p('M0,0 C14,-22 44,-24 62,-6 C44,10 16,14 0,0 Z', T, 5, K) + ln('M8,-1 C24,-8 38,-9 52,-6', C, 3));
      const orn = leaf(418, 112, -80, 0.75) + leaf(436, 268, 30, 0.62) + at(388, 116, -24, 0.82, curl(Y)) + at(420, 206, 84, 0.74, curl(Y)) + at(414, 366, -58, 0.92, curl(Y));
      const L = (c, w, dx, dy) => text(250 + dx, 414 + dy, 91, c, GOTH, 'Gauchos', ` stroke="${w ? c : 'none'}" stroke-width="${w}" stroke-linejoin="round"`);
      return edge(D) + p(D, K, 12, K) + clip('ba80', D, p(D, M) + ln(D, Y, 24) + ln(D, K, 12))
        + p(WIN, C, 14, K) + clip('ba80w', WIN, p('M0,0 H500 V500 H0 Z', '#F6C65B') + p('M0,190 C120,172 380,172 500,190 V500 H0 Z', '#FBE08C') + p('M0,238 H500 V262 H0 Z', C) + p('M0,258 C120,250 380,250 500,258 V500 H0 Z', '#9DA64A') + p('M0,318 C160,306 340,306 500,318 V500 H0 Z', '#6E7D34')
          + range(16, i => ln(`M${92 + i * 22},${330 + (i % 3) * 5} l-3,-10 m3,10 l4,-12`, '#46561F', 3))
          + at(90, 104, 0, 0.67, p(far, Hd, 7, K) + p(tail, B, 6, K) + p(horse, H, 8, K) + clip('ba80h', horse, p('M224,232 C262,246 300,242 340,214 L352,260 L300,270 L220,262 Z M176,190 C182,220 196,240 218,250 L190,262 Z M110,170 C124,170 136,160 150,150 L130,196 L96,196 Z', Hd))
            + p('M156,86 C186,90 214,118 231,152 L220,158 C202,130 184,112 154,102 Z', B, 5, K) + dot(140, 115, 5, K) + ln('M104,174 l5,4', K, 5) + ln('M112,186 l8,-6', K, 3)
            + hoof(196, 333) + hoof(326, 333) + saddle + bridle + rider))
        + ln(WIN, Y, 5) + flip(orn) + flower(250, 454, 0.62) + flower(212, 446, 0.4, Y) + flower(288, 446, 0.4, Y)
        + `<path id="ba80t" d="M96,176 C120,96 180,66 250,66 C320,66 380,96 404,176" fill="none"/><text font-family="${GOTH}" font-size="43" fill="${C}" text-anchor="middle" stroke="${K}" stroke-width="7" paint-order="stroke" stroke-linejoin="round"><textPath href="#ba80t" startOffset="50%">Buenos Aires</textPath></text>`
        + L(K, 22, 0, 3) + L(Yd, 0, 3, 4) + L(Y, 0, 0, 0); } };

  // ---------- Pittsburgh: the mill galleon ----------
  out['pittsburgh_pirates_1980.png'] = { colors: ['#FDB827', '#000000', '#FFFFFF', '#8D959B'], about: 'A pirate ship built the way Pittsburgh would build one. The hull is riveted steel plate, the masts are mill stacks with fire at the top, and the gunports glow like furnace doors. The city is a long way from the sea, but it has built real ships: in September 1942 the Dravo yard on Neville Island, in the Ohio River, launched LST-1, the first of the Navy\'s tank landing ships. The crest came out in a bad winter for steel. On November 27, 1979 U.S. Steel, whose head office was in Pittsburgh, said it would close a dozen or more plants and mills, and 13,000 people would lose their jobs. The bands of water stand for the Allegheny, the Monongahela and the Ohio.',
    svg: () => { const G = '#FDB827', Gd = '#C97F0A', K = '#0B0B0D', S = '#8D959B', Sl = '#C9CFD3', Sd = '#3A3F45', C = '#FFF7E0', F = '#F26A1B';
      const HULL = 'M36,238 L112,246 L122,284 H334 L346,254 L452,240 C440,320 414,392 372,424 H128 C78,392 50,322 36,238 Z';
      const mast = (x, y, b) => `M${x - 12},${y} H${x + 12} L${x + 17},${b} H${x - 17} Z`;
      const puff = (x, y, s) => [[0, -8, 21], [-24, -20, 23], [-54, -22, 19], [-78, -14, 12]].map(([a, b, r]) => [x + a * s, y + b * s, r * s]);
      const puffs = [puff(128, 80, 0.8), puff(238, 52, 1), puff(346, 86, 0.8)];
      const sail = (x, y, w, w2, h) => `M${x - w},${y} H${x + w} C${x + w + 26},${y + h * 0.35} ${x + w2 + 26},${y + h * 0.7} ${x + w2 + 4},${y + h} C${x + w2 * 0.4},${y + h - 13} ${x - w2 * 0.4},${y + h - 13} ${x - w2 + 2},${y + h} C${x - w2 + 20},${y + h * 0.7} ${x - w + 18},${y + h * 0.35} ${x - w},${y} Z`;
      const sails = [[126, 112, 30, 36, 54], [126, 170, 38, 42, 62], [236, 88, 36, 44, 72], [236, 164, 46, 52, 92], [345, 118, 30, 36, 54], [345, 176, 38, 42, 58]];
      const masts = [mast(128, 80, 260), mast(238, 52, 290), mast(346, 86, 262)];
      const sprit = 'M424,254 L484,182 L494,190 L446,262 Z', jib = 'M392,110 C420,150 448,176 474,196 C444,212 420,218 402,224 C410,186 408,146 392,110 Z';
      const SEA = 'M20,404 C52,388 78,388 104,402 C132,418 158,418 186,402 C214,388 240,388 268,402 C296,418 322,418 350,402 C378,388 404,388 432,402 C450,412 466,414 480,408 C470,444 420,484 250,484 C80,484 30,444 20,404 Z';
      const all = (c, w) => [HULL, ...masts, ...sails.map(s => sail(...s)), sprit, jib, SEA].map(d => p(d, c, w, c)).join('') + puffs.flat().map(([x, y, r]) => dot(x, y, r, c, w, c)).join('');
      const wave = (y, c) => p(`M0,${y} C20,${y - 6} 52,${y - 16} 78,${y - 8} C104,${y + 14} 160,${y + 14} 186,${y} C214,${y - 14} 240,${y - 14} 268,${y} C296,${y + 14} 322,${y + 14} 350,${y} C378,${y - 14} 404,${y - 14} 432,${y} C460,${y + 14} 480,${y + 8} 500,${y} V500 H0 Z`, c, 6, K);
      const fire = (x, y, s) => at(x, y, 0, s, p('M-13,2 C-20,-14 -8,-22 -10,-36 C2,-30 4,-24 6,-18 C10,-22 10,-26 10,-30 C22,-16 18,-4 13,2 Z', F, 5, K) + p('M-5,1 C-8,-8 0,-12 0,-20 C8,-10 8,-4 5,1 Z', C));
      const port = x => p(`M${x - 13},340 V322 A13,13 0 0 1 ${x + 13},322 V340 Z`, F, 6, K) + p(`M${x - 6},338 V325 A6,6 0 0 1 ${x + 6},325 V338 Z`, C) + ln(`M${x - 18},344 H${x + 18}`, Sl, 5);
      const riv = (x0, x1, y, dy = 0) => range(Math.floor((x1 - x0) / 13) + 1, i => dot(x0 + i * 13, y + dy * i, 2.4, C));
      const cloth = s => { const d = sail(...s), [x, y, w, w2, h] = s, seam = (a, b, c, k) => ln(`M${x + a},${y + 9} C${x + a + 13},${y + h * 0.4} ${x + b + 13},${y + h * 0.64} ${x + b + 2},${y + h - 14}`, c, k);
        return p(d, G, 7, K) + ln(`M${x - w - 6},${y} H${x + w + 6}`, K, 11) + ln(`M${x - w - 4},${y} H${x + w + 4}`, Sl, 4) + seam(12, 12, Gd, 4) + seam(-w * 0.45, -w2 * 0.45, Gd, 4) + seam(-w + 12, -w2 + 13, C, 4); };
      return box(-2, -16, 514, 520) + all(K, 34) + all(G, 20) + all(K, 8)
        + puffs.map(q => q.map(([x, y, r]) => dot(x, y, r, S, 7, K)).join('') + q.map(([x, y, r]) => dot(x, y, r - 1, S)).join('') + q.map(([x, y, r]) => ln(`M${n1(x - r * 0.55)},${n1(y - r * 0.25)} A${n1(r * 0.6)},${n1(r * 0.6)} 0 0 1 ${n1(x + r * 0.2)},${n1(y - r * 0.58)}`, Sl, 4)).join('')).join('')
        + fire(128, 82, 0.9) + fire(238, 54, 1.15) + fire(346, 88, 0.9)
        + masts.map(d => p(d, Sd, 6, K)).join('') + [[128, 80], [238, 52], [346, 86]].map(([x, y]) => p(`M${x - 17},${y - 4} h34 v11 h-34 Z`, Sl, 5, K) + ln(`M${x - 5},${y + 12} V${y + 34}`, S, 4)).join('')
        + p(jib, G, 7, K) + ln('M416,164 C416,184 414,200 410,216', Gd, 4) + sails.map(cloth).join('') + p(sprit, S, 6, K)
        + p(HULL, Sd, 8, K) + clip('pi80h', HULL, p('M30,236 L112,246 L122,284 H334 L346,254 L460,238 V262 L352,276 L340,306 H116 L106,268 L30,258 Z', G) + ln('M30,258 L106,268 L116,306 H340 L352,276 L460,262', K, 6)
          + p('M0,346 H500 V440 H0 Z', K) + ln('M0,346 H500', S, 4))
        + riv(52, 100, 252, 1.4) + riv(134, 326, 295) + riv(362, 436, 262, -1.7) + [146, 194, 242, 290, 338].map(port).join('') + p('M60,274 h34 v24 h-28 Z', F, 6, K) + ln('M77,276 V296', K, 4) + p('M376,290 h38 l-6,24 h-32 Z', F, 6, K) + ln('M394,292 V312', K, 4)
        + text(246, 381, 40, G, SLAB, 'PITTSBURGH', ' font-weight="bold" textLength="284" lengthAdjust="spacingAndGlyphs"')
        + clip('pi80s', SEA, wave(410, Sl) + wave(434, G) + wave(458, S)) + ln(SEA, K, 7); } };

  // ---------- Winnipeg: the king of the elevators ----------
  out['winnipeg_grain_kings_1980.png'] = { colors: ['#1B3F8B', '#E0A526', '#FFFFFF', '#B3282D'], about: 'The king gets a face, and he is made of grain. His crown is a row of prairie elevators, the wooden towers that stood beside the tracks in towns all over Manitoba, Saskatchewan and Alberta and loaded their wheat onto the trains. His beard is a sheaf tied with an embroidered band, after the didukh, the sheaf that Ukrainian families bring into the house on Christmas Eve. The word means grandfather spirit, and the sheaf stands for the family\'s ancestors. Ukrainian farmers began settling in Manitoba in the 1890s, and Winnipeg became a center of Ukrainian life in Canada.',
    svg: () => { const B = '#1B3F8B', Bd = '#0C1F4A', Bl = '#4C78CC', G = '#E0A526', G2 = '#F0BA3C', Gl = '#FFD873', Gd = '#99610E', K = '#091533', C = '#FFF6DF', R = '#B3282D', S = '#F0C08E', Sd = '#CF8F5C';
      const D = sym([250, 8], [[[266, 8], [292, 34], [298, 48]], [[306, 44], [320, 44], [332, 60]], [[346, 66], [354, 76], [358, 88]], [[380, 78], [404, 98], [412, 116]], [[424, 150], [424, 180], [420, 206]], [[444, 240], [452, 300], [440, 352]], [[424, 420], [350, 492], [250, 492]]]);
      const elev = (x, y, w, c, roof) => { const h = 178, q = w * 0.3, t = y + 38;
        return p(`M${x - w / 2},${h + 10} V${t + 16} L${x - q},${t} V${y + 17} L${x},${y} L${x + q},${y + 17} V${t} L${x + w / 2},${t + 16} V${h + 10} Z`, c, 6, K)
          + ln(`M${x - w / 2},${t + 16} L${x - q},${t} M${x + q},${t} L${x + w / 2},${t + 16} M${x - q},${y + 17} L${x},${y} L${x + q},${y + 17}`, roof, 7) + p(`M${x - 5},${y + 22} h10 v12 h-10 Z`, C, 3, K)
          + range(Math.max(0, Math.floor((h - t - 14) / 11)), i => ln(`M${x - w / 2 + 6},${t + 24 + i * 11} H${x + w / 2 - 6}`, c === B ? Bl : Gd, 2.2)); };
      const ear = (len, c = G) => ln(`M0,0 V${len}`, Gd, 6) + range(Math.round(len / 15), i => { const y = 10 + i * 15; return [-1, 1].map(s => p(`M${s},${y - 4} C${s * 17},${y - 8} ${s * 21},${y + 10} ${s * 7},${y + 20} C${s},${y + 14} 0,${y + 6} ${s},${y - 4} Z`, c, 4, K) + ln(`M${s * 9},${y + 1} C${s * 13},${y + 4} ${s * 12},${y + 9} ${s * 8},${y + 13}`, Gl, 3)).join(''); }) + p(`M0,${len - 6} C-10,${len + 4} -6,${len + 18} 0,${len + 24} C6,${len + 18} 10,${len + 4} 0,${len - 6} Z`, c, 4, K);
      const beard = [-74, 74, -56, 56, -38, 38, -19, 19, 0].map(a => { const r = a * Math.PI / 180; return at(250 - Math.sin(r) * 62, 366 + Math.cos(r) * 24, a, 1, ear(a ? 62 : 56, Math.abs(a) % 34 ? G2 : G)); }).join('');
      const face = 'M160,196 H340 C346,240 342,290 320,322 H180 C158,290 154,240 160,196 Z';
      const hair = [0, 1, 2].map(i => at(352 + i * 21, 200 + i * 6, -7 - i * 5, 0.92, ear(104 - i * 8, i % 2 ? G2 : G))).join('');
      const tash = p('M250,276 C268,262 296,262 318,280 C334,292 352,292 366,280 C364,312 330,328 298,318 C276,312 260,300 250,290 Z', G, 7, K) + ln('M264,280 C288,276 304,294 330,304 M262,287 C282,290 296,308 318,311 M284,274 C304,278 322,294 346,298', Gd, 4) + ln('M272,275 C288,270 300,274 312,284', Gl, 4);
      const eye = p('M274,238 C284,226 304,226 314,238 C304,248 284,248 274,238 Z', '#fff', 5, K) + dot(293, 237, 7.5, B, 3, K) + dot(295, 234, 2.4, '#fff') + p('M264,224 C280,204 308,204 328,222 C308,216 286,220 268,232 Z', G, 5.5, K) + ln('M280,250 C292,255 304,253 312,248', Sd, 4);
      const band = 'M164,356 C210,372 290,372 336,356 L332,392 C290,408 210,408 168,392 Z', STRAW = 'M158,256 C166,300 334,300 342,256 C356,296 346,338 326,368 C290,382 210,382 174,368 C154,338 144,296 158,256 Z';
      const cross = (x, y) => p(`M${x},${y - 13} l11,13 l-11,13 l-11,-13 Z`, R) + p(`M${x},${y - 5} l4.5,5 l-4.5,5 l-4.5,-5 Z`, C) + [-17, 17].map(d => p(`M${x + d},${y - 9} l5,5 l-5,5 l-5,-5 Z M${x + d},${y + 1} l5,5 l-5,5 l-5,-5 Z`, B)).join('');
      const CR = 'M106,160 C200,186 300,186 394,160 L388,212 C300,236 200,236 112,212 Z';
      return edge(D) + p(D, K, 12, K) + p(D, B) + clip('wg80', D, range(26, i => ln(`M250,250 L${n1(250 + 330 * Math.cos(i * Math.PI / 13))},${n1(250 + 330 * Math.sin(i * Math.PI / 13))}`, Bd, 5)) + ln(D, G, 20) + ln(D, K, 6))
        + flip(elev(376, 104, 44, G, C) + elev(319, 64, 58, B, G)) + elev(250, 26, 74, G, C)
        + flip(hair) + p(face, S, 8, K) + clip('wg80f', face, p('M150,190 H350 V226 C300,240 200,240 150,226 Z', Sd) + flip(el(312, 262, 20, 13, '#E58D6A')))
        + beard + p(STRAW, G, 8, K) + clip('wg80s', STRAW, range(15, i => ln(`M${n1(250 + (i - 7) * 14)},262 C${n1(250 + (i - 7) * 14.5)},310 ${n1(250 + (i - 7) * 12)},340 ${n1(250 + (i - 7) * 10)},380`, i % 2 ? Gl : Gd, 4))) + ln(STRAW, K, 7) + p(band, C, 7, K) + ln('M170,364 C214,379 286,379 330,364 M172,386 C214,401 286,401 328,386', R, 4) + [[198, 380], [250, 384], [302, 380]].map(([x, y]) => cross(x, y)).join('')
        + p('M226,304 C236,298 264,298 274,304 C268,320 232,320 226,304 Z', '#7E2A22', 5, K)
        + flip(tash) + flip(eye) + p('M238,232 C236,254 226,266 228,276 C236,288 264,288 272,276 C274,266 264,254 262,232 Z', S) + ln('M238,240 C236,256 226,266 228,276 C236,288 264,288 272,276 C274,266 264,256 262,240', K, 5)
        + p(CR, B, 8, K) + ln('M112,169 C200,193 300,193 388,169 M117,205 C200,227 300,227 383,205', Gl, 4.5)
        + `<path id="wg80t" d="M112,199 C200,222 300,222 388,199" fill="none"/><text font-family="${SLAB}" font-weight="bold" font-size="31" fill="${C}" text-anchor="middle"><textPath href="#wg80t" startOffset="50%" textLength="232" lengthAdjust="spacingAndGlyphs">WINNIPEG</textPath></text>`; } };

  // ---------- Tehran: the simurgh in the tulip ----------
  out['tehran_simurghs_1980.png'] = { colors: ['#6A2C70', '#F2A541', '#FFFFFF', '#C8283C'], about: 'The first crest after the revolution. In February 1979 the rising that had driven out the Shah, whose secret police, SAVAK, had jailed and tortured his opponents, brought Ayatollah Khomeini to power. That spring Iran became an Islamic Republic. Its courts were soon executing officials of the old government and then other opponents too, and women were pressed to cover their hair and later made to by law. The lion and sun, the old emblem of the country, came down. In 1980 the flag got a red emblem in the shape of a tulip, for the flowers said to grow from the blood of martyrs. That emblem is made from the name of God, so it is not copied here, but the crest is cut as a tulip with red tulips on it. The English lettering is gone and the city\'s name stands alone in Persian, تهران. The simurgh stays. It belongs to the Shahnameh, a thousand years old, and not to any government. It is painted in the manner of the tiles of the Golestan Palace, home of the Qajar kings, with their yellows, purples and rose pinks.',
    svg: () => { const P = '#6A2C70', Pd = '#3B1240', Pl = '#9A55A0', O = '#F2A541', Ol = '#FFD98A', Od = '#C8701C', K = '#220A26', C = '#FFF5E1', R = '#C8283C', Rl = '#F08A9A', T = '#2BA6A0', Td = '#14655F';
      const D = sym([250, 8], [[[284, 40], [312, 78], [324, 116]], [[352, 82], [398, 52], [452, 38]], [[484, 140], [494, 250], [462, 336]], [[428, 424], [344, 478], [250, 492]]]);
      const plume = (len, w, c, c2) => p(`M0,0 C${-w * 0.5},${len * 0.3} ${-w},${len * 0.62} ${-w},${len * 0.8} C${-w},${len * 1.04} ${w},${len * 1.04} ${w},${len * 0.8} C${w},${len * 0.62} ${w * 0.5},${len * 0.3} 0,0 Z`, c, 6, K) + ln(`M0,${len * 0.16} V${len * 0.62}`, C, 3.5) + dot(0, len * 0.8, w * 0.62, c2, 4, K) + dot(0, len * 0.8, w * 0.27, C);
      const tail = [[-68, R, O], [68, R, O], [-46, O, P], [46, O, P], [-23, T, O], [23, T, O], [0, O, R]].map(([a, c, c2]) => at(250, 254, a, 1, plume(118, 19, c, c2))).join('');
      const feather = (a, len, w, c, tip) => at(286, 236, a, 1, p(`M${-w * 0.5},0 L${-w},${-len * 0.8} C${-w},${-len * 1.03} ${w},${-len * 1.03} ${w},${-len * 0.8} L${w * 0.5},0 Z`, c, 6, K) + p(`M${-w * 0.55},${-len * 0.8} C${-w * 0.55},${-len * 0.95} ${w * 0.55},${-len * 0.95} ${w * 0.55},${-len * 0.8} Z`, tip) + ln(`M0,${-len * 0.3} V${-len * 0.72}`, C, 3));
      const wing = [[98, 118], [84, 142], [70, 166], [56, 190], [43, 206], [31, 200], [20, 168]].map(([a, l], i) => feather(a, l, 17, i % 2 ? O : Pl, i % 2 ? R : Ol)).join('')
        + [[92, 84], [76, 98], [60, 112], [45, 120], [30, 112]].map(([a, l], i) => feather(a, l, 15, i % 2 ? T : R, i % 2 ? C : Ol)).join('')
        + [[86, 54], [64, 64], [42, 68], [22, 60]].map(([a, l]) => feather(a, l, 15, O, C)).join('');
      const body = 'M250,150 C276,156 296,188 296,222 C296,258 274,284 250,290 C226,284 204,258 204,222 C204,188 224,156 250,150 Z';
      const scales = range(5, j => range(6, i => ln(`M${196 + i * 20 + (j % 2) * 10},${196 + j * 18} a10,11 0 0 0 20,0`, Od, 4)));
      const neck = 'M226,196 C236,176 238,158 232,142 C222,120 230,98 250,96 C272,94 284,112 276,134 C268,154 264,174 274,196 Z';
      const quill = (x, y, a, s, c, c2) => at(x, y, a, s, ln('M0,0 V-34', K, 9) + ln('M0,0 V-34', O, 4) + p('M0,-28 C-15,-38 -13,-60 0,-70 C13,-60 15,-38 0,-28 Z', c, 5.5, K) + dot(0, -46, 5, c2));
      const head = quill(262, 104, 34, 0.74, R, Ol) + quill(247, 104, -14, 0.74, R, Ol) + quill(255, 102, 10, 0.84, T, C)
        + p(neck, O, 7, K) + p('M236,108 C216,104 202,112 196,128 C196,136 200,142 204,145 C206,136 214,132 234,132 Z', Ol, 6, K) + ln('M203,126 C212,120 222,121 232,124', K, 3.5)
        + p('M236,112 C242,102 258,102 268,112 C262,122 244,122 236,112 Z', C, 4, K) + dot(249, 112, 5, K) + ln('M232,106 C242,96 262,96 274,108', K, 4.5) + ln('M240,170 C248,175 256,175 264,170', R, 5) + ln('M246,140 q6,5 12,0 M246,154 q6,5 12,0', Od, 4);
      const tulip = (x, y, a, s) => at(x, y, a, s, ln('M0,8 C2,30 -4,44 0,62', Td, 8) + p('M-2,46 C-20,36 -26,18 -22,6 C-10,14 -2,30 -2,46 Z', T, 4.5, K) + p('M-22,-30 C-12,-26 -8,-20 -6,-14 L0,-38 L6,-14 C8,-20 12,-26 22,-30 C28,-4 20,14 0,16 C-20,14 -28,-4 -22,-30 Z', R, 5, K) + ln('M-14,-14 C-16,0 -10,8 -4,10', Rl, 4));
      const rose = (x, y, s) => at(x, y, 0, s, range(6, i => at(0, 0, i * 60, 1, dot(0, -13, 9.5, Rl, 3.5, K))) + dot(0, 0, 9, O, 3.5, K));
      const grout = [100, 175, 250, 325, 400].map(x => ln(`M${x},0 V500`, K, 1.6, ' opacity=".5"')).join('') + [87, 162, 237, 312, 387, 462].map(y => ln(`M0,${y} H500`, K, 1.6, ' opacity=".5"')).join('');
      const PL = 'M108,364 C190,377 310,377 392,364 C388,410 340,442 250,463 C160,442 112,410 108,364 Z';
      return edge(D) + p(D, K, 12, K) + clip('th80', D, p(D, P) + ln(D, O, 46) + ln(D, K, 6)
          + at(11, 11.5, 0, 0.956, ln(D, C, 6, ' stroke-dasharray="1 15"')) + at(23, 24, 0, 0.908, ln(D, K, 6))
          + flip(rose(406, 108, 0.8) + rose(436, 282, 0.8) + tulip(388, 328, 24, 0.98)))
        + clip('th80b', D, tail + flip(wing) + head + p(body, O, 8, K) + clip('th80c', body, scales) + p('M226,182 C240,194 260,194 274,182 L280,196 C262,212 238,212 220,196 Z', R, 6, K) + dot(250, 198, 5, Ol)
          + p(PL, Pd, 9, K) + at(17, 28, 0, 0.932, ln(PL, O, 4)) + grout)
        + `<text x="250" y="430" direction="rtl" lang="fa" font-family="Dubai, Noto Naskh Arabic, DejaVu Sans, sans-serif" font-weight="bold" font-size="56" fill="${Ol}" text-anchor="middle">تهران</text>`
        + ln(D, K, 5); } };

  // ---------- Denver: the bear on the map ----------
  out['denver_grizzlies_1980.png'] = { colors: ['#23395B', '#C8963E', '#FFFFFF'], about: 'The bear is drawn as a mountain on a government map, each line one step higher than the last until the snow on its hump. The U.S. Geological Survey, which has a big map center just outside Denver, prints contour lines in brown and water in blue, close to the club\'s own two colors. The mark at the top of the hump is a triangle with a dot, a surveyor\'s control point. There was a bear to put on the map again. Colorado had counted its grizzlies gone since the early 1950s. On September 23, 1979 an old female attacked Ed Wiseman, a hunting guide, in the San Juan Mountains. He killed her with an arrow held in his hand, and lived. Her hide and skeleton are in the natural history museum in Denver. She is the last grizzly known in the state.',
    svg: () => { const N = '#23395B', K = '#101D33', T = '#C8963E', Td = '#8E6220', C = '#FFF8E8', B = '#6E93C4';
      const BEAR = 'M36,250 C44,238 66,232 88,224 C94,208 102,196 118,188 C118,166 140,154 156,166 C162,171 165,177 165,182 C184,154 204,112 242,108 C278,106 292,142 326,150 C362,142 408,140 438,172 C464,200 468,244 461,280 C456,306 453,326 457,348 C466,360 462,382 448,384 H374 C362,378 366,362 378,356 C386,340 382,324 366,310 C340,324 298,328 266,322 C266,338 260,348 258,356 C260,372 254,384 244,384 H170 C158,378 162,362 174,356 C184,344 180,328 170,314 C158,318 146,320 134,318 C112,314 84,306 64,298 C50,293 44,284 46,276 C34,272 30,260 36,250 Z';
      const FAR = 'M290,300 C316,306 344,312 364,306 C362,330 352,342 350,354 C352,368 346,378 336,378 H284 C274,372 278,358 288,352 C296,338 294,318 290,300 Z M120,296 L176,304 C168,330 148,344 144,354 C144,368 138,378 128,378 H72 C62,372 66,358 78,352 C98,342 110,322 120,296 Z';
      const BASE = 'M26,378 C40,366 60,372 78,370 H440 C458,372 470,366 478,380 C486,408 482,452 470,472 C462,484 440,486 420,484 H80 C60,486 38,484 30,472 C18,452 16,406 26,378 Z';
      const all = (c, w) => [BEAR, FAR, BASE].map(d => p(d, c, w, c)).join('');
      const bands = p(BEAR, C) + [[200, '#FFFFFF'], [160, '#F6E9CB'], [128, '#EED3A0'], [98, '#DDB066'], [70, T], [44, '#AE7C2E'], [20, Td]].map(([w, c]) => ln(BEAR, K, w + 5) + ln(BEAR, c, w)).join('');
      const claws = (x, n = 4) => range(n, i => p(`M${x + i * 15},370 c-9,1 -14,7 -14,15 c8,-1 14,-4 18,-8 Z`, C, 4, K));
      const D6 = (c, w, y) => text(250, y, 80, c, SLAB, 'DENVER', ` font-weight="bold" stroke="${w ? c : 'none'}" stroke-width="${w}" stroke-linejoin="round" textLength="396" lengthAdjust="spacingAndGlyphs"`);
      return box(10, 86, 480, 410) + all(K, 32) + all(T, 16) + all(K, 7)
        + clip('dn80f', FAR, p(FAR, '#7A5219') + [[84, '#8E6220'], [58, '#76501A'], [32, '#5C3D12']].map(([w, c]) => ln(FAR, K, w + 4) + ln(FAR, c, w)).join('')) + ln(FAR, K, 7) + claws(76, 3) + claws(288, 3)
        + p(BASE, N, 7, K) + clip('dn80b', BASE, [388, 398, 474, 484].map(y => ln(`M0,${y} C60,${y - 9} 100,${y + 7} 160,${y} S260,${y - 7} 330,${y} S440,${y + 6} 500,${y - 4}`, B, 2.6)).join(''))
        + clip('dn80', BEAR, bands) + p('M142,190 C132,190 128,180 134,174 C142,170 152,176 152,186 Z', K) + ln(BEAR, K, 7) + claws(172) + claws(376)
        + p('M34,252 C40,242 54,238 64,238 C68,248 62,262 50,266 C38,268 30,262 34,252 Z', K) + ln('M42,250 C46,246 50,245 54,245', B, 3) + ln('M48,277 C66,284 86,282 104,270', K, 6) + p('M62,281 l5,12 l7,-11 Z', C, 3, K)
        + p('M98,226 C106,220 118,222 124,230 C116,238 104,238 98,226 Z', C, 4, K) + dot(110, 229, 4.8, K) + ln('M92,217 C104,209 118,212 130,224', K, 7)
        + p('M250,158 l17,29 h-34 Z', C, 6, K) + dot(250, 177, 4, K)
        + D6(K, 12, 461) + D6(C, 0, 458); } };

  return out;
};
