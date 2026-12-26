// The first crest of a country new to the World Baseball Classic in 2028: Norway (CLASSIC.md, data/classic-crests.json).
// `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none', extra = '') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const g = (t, ...s) => `<g transform="${t}">${s.join('')}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const sil = (f, k, q = [50, 34, 14]) => f(k, q[0]) + f('#FFFFFF', q[1]) + f(k, q[2]);
  // ---------- Norway: Saint Olav's axe ----------
  out['wbc_nor_2028.png'] = { colors: ['#BA0C2F', '#00205B', '#FFFFFF', '#E9B93A'],
    about: "The lion of Norway has carried an axe since about 1280. It has a silver blade and belongs to Saint Olav, the king who was killed at Stiklestad in 1030, and the lion wears a gold crown. For some three hundred years artists kept making the handle longer, until a royal order of 1844 gave the lion a short one again. This one is a bat. The crown sits on the end of the barrel, and the lion is on the blade, in gold, up on his hind legs as he is in the arms. The name of the country is cut in straight strokes, as runes were in wood. Its red, white and blue come in the order of the flag that Fredrik Meltzer drew in 1821.",
    svg: () => { const K = '#0B1024', R = '#BA0C2F', RL = '#EE4A62', RD = '#780419', N = '#00205B', NL = '#3E66B8', S = '#C3CEDC', SL = '#FFFFFF', SD = '#6C7C95', Y = '#E9B93A', YL = '#FFE58A', YH = '#FFF8D8', YD = '#A8700F', B = '#D7975A', BL = '#FFDDAA', BD = '#8B5123', W = '#FFFFFF';
      const X = 372;
      const BAT = `M${X - 46},-96 C${X - 46},-122 ${X + 46},-122 ${X + 46},-96 V120 C${X + 44},200 ${X + 21},290 ${X + 19},400 V552 C${X + 22},562 ${X + 38},562 ${X + 38},574 C${X + 38},590 ${X - 38},590 ${X - 38},574 C${X - 38},562 ${X - 22},562 ${X - 19},552 V400 C${X - 21},290 ${X - 44},200 ${X - 46},120 Z`;
      const AXE = `M${X + 66},-34 L${X + 82},-20 V86 L${X + 66},100 H${X - 54} C${X - 110},108 ${X - 156},142 ${X - 186},196 C${X - 206},232 ${X - 232},262 ${X - 262},288 C${X - 352},182 ${X - 380},14 ${X - 316},-134 C${X - 262},-92 ${X - 170},-46 ${X - 54},-34 Z`;
      const EDGE = `M${X - 262},288 C${X - 352},182 ${X - 380},14 ${X - 316},-134 L${X - 288},-114 C${X - 338},16 ${X - 318},162 ${X - 238},264 Z`;
      const HEX = `M${X - 50},10 L${X},-20 L${X + 50},10 V56 L${X},86 L${X - 50},56 Z`;
      const CR = `M${X - 54},-92 L${X - 74},-178 L${X - 38},-146 L${X},-200 L${X + 38},-146 L${X + 74},-178 L${X + 54},-92 Q${X},-74 ${X - 54},-92 Z`;
      // NORGE in straight strokes: each letter as its centre lines, 78 wide and 120 high
      const L = { N: 'M10,120 V0 M68,120 V0 M20,14 L58,106', O: 'M39,0 L74,36 V84 L39,120 L4,84 V36 Z', R: 'M10,120 V0 H40 L68,30 L40,62 H10 M36,62 L70,120', G: 'M70,26 L42,0 L8,34 V86 L40,120 L70,96 V64 H42', E: 'M66,0 H10 V120 H66 M10,60 H54' };
      const word = (c, w, dy = 0) => [...'NORGE'].map((l, i) => `<path d="${L[l]}" transform="translate(${-14 + i * 109} ${362 + dy})" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="${w > 60 ? 'round' : 'miter'}" stroke-miterlimit="${5}" stroke-linecap="${w > 60 ? 'round' : 'square'}"/>`).join('');
      const all = (c, w) => p(BAT, c, w, c) + p(AXE, c, w, c) + p(CR, c, w, c) + p('M-14,362 H500 V482 H-14 Z', c, 54 + w, c) + word(c, 62 + w);
      // the lion of the arms, on his hind legs, drawn twice: black and wider, then gold
      const LEGS = [['M104,92 C82,92 66,84 48,66', 20], ['M108,122 C84,134 66,136 42,128', 20], ['M136,176 C104,180 88,196 96,222 L72,232', 22], ['M150,176 C178,194 162,218 170,244 L144,250', 22], ['M158,172 C206,182 214,142 190,122 C172,104 180,78 202,64', 12]];
      const BODY = 'M96,56 C140,44 152,76 158,104 C164,128 184,146 180,172 C174,200 138,206 122,184 C112,160 100,150 92,128 C82,100 80,72 96,56 Z';
      const MANE = 'M84,0 L104,-16 L112,2 L134,-2 L134,18 L154,24 L144,42 L158,58 L142,68 L146,88 L126,88 L118,104 L104,90 L88,98 L84,80 C70,60 66,20 84,0 Z';
      const FACE = 'M104,2 C84,-6 64,2 56,16 L28,24 C22,30 24,38 32,42 L58,46 L38,54 C36,66 48,74 64,72 C88,70 106,56 110,36 C112,22 110,10 104,2 Z';
      const TUFT = 'M190,72 C186,46 200,26 222,16 C220,32 232,42 228,58 C224,78 202,88 190,72 Z';
      const claw = [[46, 62], [38, 128], [70, 232], [142, 250]];
      const paws = (c, r) => claw.map(([x, y]) => [[-9, -7], [-12, 5], [-3, 11]].map(([i, j]) => `<circle cx="${x + i}" cy="${y + j}" r="${r}" fill="${c}"/>`).join('')).join('');
      const lion = c => LEGS.map(([d, w]) => ln(d, c || K, w + (c ? 0 : 13))).join('') + [BODY, MANE, TUFT].map(d => p(d, c || K, c ? 0 : 13, K)).join('') + paws(c || K, c ? 7 : 13.5);
      const beast = g('translate(-2 -28) scale(1.03)', lion(), lion(Y), p(MANE, YD, 6, K), p(FACE, YL, 7, K), ln('M60,46 L84,42', K, 7) + ln('M60,18 Q74,10 86,18', K, 6) + p('M66,22 h14 v7 h-10 Z', K) + dot(33, 30, 6, K) + ln('M130,112 C140,130 152,140 158,160 M112,128 C118,144 126,154 132,166', YD, 6));
      return `<defs>${lin('nor28s', [[0, SL], [.4, S], [1, SD]])}${lin('nor28y', [[0, YL], [.5, Y], [1, YD]])}${lin('nor28b', [[0, BD], [.3, BL], [.6, B], [1, BD]], 'x1="0" y1="0" x2="1" y2="0"')}</defs>` + sil(all, K, [46, 32, 14])
        + p(BAT, 'url(#nor28b)', 10, K) + ln(`M${X - 8},150 C${X - 6},210 ${X - 10},260 ${X - 4},320 M${X + 16},140 C${X + 18},180 ${X + 10},220 ${X + 8},260`, BD, 5) + range(4, i => ln(`M${X - 16},${512 + i * 12} L${X + 16},${504 + i * 12}`, BD, 5))
        + p(AXE, 'url(#nor28s)', 11, K) + p(EDGE, SL, 0) + ln(`M${X - 288},-114 C${X - 338},16 ${X - 318},162 ${X - 238},264`, SD, 6) + ln(`M${X - 54},-30 V96 M${X + 54},-30 V96`, K, 7) + p(HEX, R, 7, K) + clip('nor28f', HEX, ln(`M${X - 60},33 H${X + 60} M${X - 14},-30 V96`, W, 24) + ln(`M${X - 60},33 H${X + 60} M${X - 14},-30 V96`, N, 12)) + p(HEX, 'none', 8, K)
        + p(AXE, 'none', 11, K) + beast 
        + p(CR, 'url(#nor28y)', 10, K) + ln(`M${X - 46},-112 Q${X},-96 ${X + 46},-112`, YD, 6) + [[-74, -182], [0, -204], [74, -182]].map(([x, y]) => dot(X + x, y, 12, 'url(#nor28y)', 7, K)).join('') + dot(X, -130, 9, R, 5, K)
        + word(K, 74, 5) + word(K, 68) + word(N, 54) + word(W, 40) + word(R, 27)
        + box(-70, -240, 626, 854); } };

  return out;
};
