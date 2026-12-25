// The World Baseball Classic of 2016 in Montreal. `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const mir = d => `<g transform="translate(500 0) scale(-1 1)">${d}</g>`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const text = (x, y, size, fill, fam, t, w, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle" textLength="${w}" lengthAdjust="spacingAndGlyphs"${extra}>${t}</text>`;
  const words = (y, size, fam, t, w, fill, K, o, drop) => (drop ? text(250, y + drop, size, K, fam, t, w, halo(K, o)) : '') + text(250, y, size, K, fam, t, w, halo(K, o)) + text(250, y, size, fill, fam, t, w);

  // ---------- Montreal: the outdoor staircase ----------
  out['classic_2016.png'] = { colors: ['#B8322A', '#1F5F8B', '#FFC83D', '#12202E'],
    about: "Montreal holds the Classic in March 2016 for the second time, 48 years after the first. The vote of 2010 was over in one round, and not honestly. The mark is a row house of the Plateau with the thing visitors photograph most, the staircase on the outside. When the city was filling up around 1900, builders of its two and three-story flats hung the stairs on the front to save the room inside, and bent them to fit between the door and the sidewalk. The city forbade new ones in the 1940s, but the ban did not last, and tens of thousands are still climbed every day, in March with a shovel. Here two of them come down around the name, with snow on every step. The turned spindles of the balcony are baseball bats, and the name in French runs along the cornice.",
    svg: () => {
      const K = '#12202E', W = '#FFFFFF', SN = '#EAF4FB', SD = '#B4CEE0', R = '#B8322A', RL = '#D2503F', RD = '#7F1D1C', B = '#1F5F8B', BL = '#4F93BE', BD = '#123E60', Y = '#FFC83D', YL = '#FFE79A', YD = '#E8960F', ST = '#EBDDC2', SM = '#C9B48F', T = '#0F8C86', TL = '#37B9AF', I = '#26384A', IL = '#5C7690', FN = 'Britannic Bold, Britannic, Rockwell Extra Bold';
      const HOUSE = 'M66,96 H434 V556 H66 Z';
      // slate false mansard with a raised round gable in the middle
      const ROOF = 'M58,92 L84,14 H172 C176,-34 210,-62 250,-62 C290,-62 324,-34 328,14 H416 L442,92 Z';
      const BANK = 'M-62,560 C-40,534 0,540 30,546 C90,528 140,548 190,540 C230,532 270,532 310,540 C360,548 410,528 470,546 C500,540 540,534 562,560 V584 Q562,600 546,600 H-46 Q-62,600 -62,584 Z';
      // the left stair: horizontal treads along a curve, wider toward the street
      const N = 15, at = t => { const u = 1 - t, q = (a, b, c, d) => u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d; return { x: q(152, 40, -8, 4), y: q(262, 268, 380, 548), w: 25 + 19 * t }; };
      const steps = Array.from({ length: N }, (_, i) => at((i + .4) / (N - .4)));
      const edge = (s, up) => 'M' + Array.from({ length: 25 }, (_, i) => { const a = at(i / 24); return `${n1(a.x + s * a.w)},${n1(a.y - up * (.8 + .35 * i / 24))}`; }).join(' L');
      const body = edge(-1, 50) + ' ' + (() => { const r = Array.from({ length: 25 }, (_, i) => at(1 - i / 24)); return 'L' + r.map(a => `${n1(a.x + a.w)},${n1(a.y + 6)}`).join(' L'); })() + ' Z';
      const foot = (() => { const a = at(1); return `M${n1(a.x - a.w)},${n1(a.y - 60)} H${n1(a.x + a.w)} V560 H${n1(a.x - a.w)} Z`; })();
      const shape = (k, w) => [HOUSE, ROOF, BANK].map(d => p(d, k, w, k)).join('') + [body, foot].map(d => p(d, k, w, k) + mir(p(d, k, w, k))).join('') + ln('M250,-62 V-92', k, w + 14);
      const stair = steps.map((a, i) => { const nx = steps[i + 1] || at(1), h = Math.max(nx.y - a.y, 9);
        return p(`M${n1(a.x - a.w)},${n1(a.y)} H${n1(a.x + a.w)} V${n1(a.y + h + 3)} H${n1(a.x - a.w)} Z`, I, 3, K) + p(`M${n1(a.x - a.w + 5)},${n1(a.y + 10)} H${n1(a.x + a.w - 5)}`, 'none', 2.5, IL); }).join('')
        + steps.map(a => ln(`M${n1(a.x - a.w)},${n1(a.y + 1)} H${n1(a.x + a.w)}`, K, 11) + ln(`M${n1(a.x - a.w)},${n1(a.y)} H${n1(a.x + a.w)}`, W, 6.5) + ln(`M${n1(a.x - a.w + 2)},${n1(a.y + 2.4)} H${n1(a.x + a.w - 2)}`, SD, 1.8)).join('');
      const rail = s => steps.map((a, i) => { const t = (i + .4) / (N - .4), u = 50 * (.8 + .35 * t); return ln(`M${n1(a.x + s * a.w)},${n1(a.y)} v${n1(-u)}`, K, 7) + ln(`M${n1(a.x + s * a.w)},${n1(a.y)} v${n1(-u)}`, TL, 2.6); }).join('') + ln(edge(s, 50), K, 13) + ln(edge(s, 50), T, 7) + ln(edge(s, 51.5), TL, 2.2);
      const post = s => { const a = at(1), x = a.x + s * a.w; return ln(`M${n1(x)},556 V${n1(a.y - 62)}`, K, 15) + ln(`M${n1(x)},556 V${n1(a.y - 62)}`, T, 8) + `<circle cx="${n1(x)}" cy="${n1(a.y - 66)}" r="9" fill="${Y}" stroke="${K}" stroke-width="4"/>`; };
      const bricks = range(48, r => ln(`M66,${98 + r * 10} H434`, RD, 1.3) + range(20, c => ln(`M${66 + c * 20 + (r % 2 ? 10 : 0)},${98 + r * 10} v10`, RD, 1.3)) + (r * 7 % 5 < 2 ? p(`M${86 + (r * 73) % 320 - ((86 + (r * 73) % 320 - 66) % 20) + (r % 2 ? 10 : 0)},${99 + r * 10} h18 v8 h-18 Z`, RL) : ''));
      const slates = range(8, r => range(24, c => p(`M${48 + c * 18 + (r % 2 ? 9 : 0)},${12 + r * 11} h18 v7 q-9,9 -18,0 Z`, (r + c * 2) % 5 === 0 ? BL : (r + c) % 3 ? B : '#1A537B', 1.4, BD)));
      const window_ = x => p(`M${x - 30},150 H${x + 30} V236 H${x - 30} Z`, ST, 4, K) + p(`M${x - 22},158 H${x + 22} V230 H${x - 22} Z`, YL, 3, K) + ln(`M${x},158 V230 M${x - 22},184 H${x + 22}`, K, 4) + p(`M${x - 22},158 H${x - 2} V182 H${x - 22} Z M${x + 2},158 H${x + 22} V182 H${x + 2} Z`, T) + p(`M${x - 36},142 H${x + 36} V154 H${x - 36} Z`, ST, 4, K) + ln(`M${x - 33},141 H${x + 33}`, W, 5);
      const door = x => p(`M${x - 26},150 H${x + 26} V262 H${x - 26} Z`, T, 4, K) + p(`M${x - 16},160 H${x + 16} V206 H${x - 16} Z`, YL, 3, K) + ln(`M${x - 16},206 Q${x},150 ${x + 16},206`, YD, 3) + p(`M${x - 16},216 H${x + 16} V246 H${x - 16} Z`, TL, 2.5, K);
      // spindles turned as bats, handle down
      const bat = x => p(`M${x - 2},284 L${x - 2.4},268 C${x - 9},256 ${x - 9.5},248 ${x - 8.5},238 Q${x},230 ${x + 8.5},238 C${x + 9.5},248 ${x + 9},256 ${x + 2.4},268 L${x + 2},284 Z`, '#F0B765', 2.6, K);
      const gable = `<circle cx="250" cy="2" r="34" fill="${ST}" stroke="${K}" stroke-width="5"/>` + clip('mt16r', 'M224,2 a26,26 0 1 0 52,0 a26,26 0 1 0 -52,0 Z', p('M220,-30 H280 V34 H220 Z', Y) + p('M250,2 L250,-28 L276,-28 L276,2 Z M250,2 L250,32 L224,32 L224,2 Z', TL)) + `<circle cx="250" cy="2" r="26" fill="none" stroke="${K}" stroke-width="4"/>` + ln('M250,-24 V28 M224,2 H276', K, 4);
      const lis = p('M250,-124 C262,-112 264,-100 256,-88 C268,-104 284,-98 280,-84 C277,-76 268,-78 268,-84 C264,-78 260,-76 258,-74 V-62 H242 V-74 C240,-76 236,-78 232,-84 C232,-78 223,-76 220,-84 C216,-98 232,-104 244,-88 C236,-100 238,-112 250,-124 Z', Y, 5, K);
      const lisHalo = (k, w) => p('M250,-124 C262,-112 264,-100 268,-98 C284,-98 284,-84 268,-78 L258,-62 H242 L232,-78 C216,-84 216,-98 232,-98 C236,-100 238,-112 250,-124 Z', k, w, k);
      return `<defs>${lin('mt16b', [[0, '#C43A30'], [1, '#8E2320']])}${lin('mt16y', [[0, YL], [.5, Y], [1, YD]])}${lin('mt16s', [[0, W], [1, SD]])}${lin('mt16d', [[0, RD], [1, '#5A1216']])}</defs>`
        + box(-90, -152, 680, 780) + [[K, 52], [W, 34], [K, 14]].map(([k, w]) => shape(k, w) + lisHalo(k, w)).join('')
        + p(HOUSE, 'url(#mt16b)') + clip('mt16h', HOUSE, `<g opacity=".75">${bricks}</g>` + p('M66,290 H434 V556 H66 Z', 'url(#mt16d)', 0, 'none', ' opacity=".82"')) + p(HOUSE, 'none', 7, K)
        + clip('mt16f', ROOF, p(ROOF, B) + slates + p('M172,14 C176,-34 210,-62 250,-62 C290,-62 324,-34 328,14 V34 H172 Z', BD)) + p(ROOF, 'none', 7, K)
        + ln('M172,14 C176,-34 210,-62 250,-62 C290,-62 324,-34 328,14', K, 17) + ln('M172,14 C176,-34 210,-62 250,-62 C290,-62 324,-34 328,14', ST, 9) + ln('M184,-22 C196,-46 220,-62 250,-62 C280,-62 304,-46 316,-22', W, 7)
        + ln('M86,12 H168 M332,12 H414', K, 14) + ln('M86,10 H168 M332,10 H414', W, 8) + gable + lis
        + p('M50,86 H450 V126 H50 Z', ST, 6, K) + p('M50,118 H450 V126 H50 Z', SM) + range(16, i => p(`M${62 + i * 24.4},126 h10 v9 h-10 Z`, ST, 2.5, K)) + ln('M52,85 H448', K, 11) + ln('M52,83 H448', W, 7)
        + text(250, 113, 25, K, FN, 'CLASSIQUE MONDIALE DE BASEBALL', 372)
        + window_(118) + window_(382) + door(218) + door(282)
        + p('M134,262 H366 V280 H134 Z', ST, 5, K) + ln('M137,263 H363', W, 6)
        + ln('M150,256 H350', K, 6) + range(8, i => `<g transform="translate(0 -26)">${bat(166 + i * 24)}</g>`) + ln('M140,206 H360', K, 13) + ln('M140,206 H360', T, 7) + ln('M140,204.5 H360', TL, 2.2)
        + p('M160,280 h16 l-14,20 Z M340,280 h-16 l14,20 Z', T, 4, K)
        + [0, 1].map(m => { const s = p(foot, K, 4, K) + rail(-1) + stair + rail(1); return m ? mir(s) : s; }).join('')
        + p(BANK, 'url(#mt16s)', 7, K) + [0, 1].map(m => { const s = post(-1) + post(1); return m ? mir(s) : s; }).join('')
        + words(350, 46, FN, 'WORLD BASEBALL', 262, W, K, 13, 3) + words(452, 118, FN, 'CLASSIC', 322, 'url(#mt16y)', K, 17, 5) + words(516, 46, FN, 'MONTRÉAL 2016', 296, W, K, 13, 3);
    } };

  return out;
};
