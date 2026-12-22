// The redesigns due in 1974 for Pyongyang, Edinburgh, Sydney's Waratahs and Liverpool, and the 1974 alternate marks of
// Mumbai and Winnipeg. Same rules as logos/sixties.js: a different archetype each, built on the city's own craft and
// history, no pinned baseball, no shared banner. `data-edge` marks the outline.
module.exports = () => {
  const K = '#111', W = '#fff', out = {};
  const tx = (s, x, y, size, fill, o = {}) => `<text x="${x}" y="${y}" font-family="${o.font}" font-weight="${o.weight || 'normal'}" font-size="${size}" fill="${fill}" text-anchor="middle"${o.len ? ` textLength="${o.len}" lengthAdjust="spacingAndGlyphs"` : ''}${o.line ? ` stroke="${o.line}" stroke-width="${o.w || 8}" paint-order="stroke" stroke-linejoin="round"` : ''}>${s}</text>`;
  const flip = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const p = (d, fill, w = 5, stroke = K) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const f = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
  const ln = (d, c, w, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
  const edge = (d, fill, w, stroke) => `<path data-edge="" d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const n1 = v => v.toFixed(1);
  const pol = (cx, cy, r, a) => `${n1(cx + r * Math.cos(a))},${n1(cy + r * Math.sin(a))}`;

  // ---------- Pyongyang: a picture made of cards ----------
  out['pyongyang_supreme_leaders_1974.png'] = { colors: ['#560F73', '#FFEA01'], about: 'By 1974 the cult around Kim Il Sung ran through all of life in North Korea. A gilded statue of him had gone up in Pyongyang for his sixtieth birthday in 1972, and in April 1974 his son and chosen heir, Kim Jong Il, issued ten principles that demanded absolute loyalty to him. The country\'s mass games turn a grandstand of schoolchildren into one huge picture, each child holding up a colored card on command. The 1974 crest is such a picture, with every card in place: the club\'s winged horse, the Chollima, which the state had made the emblem of its drive for ever faster production, charges at a red star whose rays fill the stand, over the city\'s name in Hangul (평양). It is propaganda, as anything a club in Pyongyang wore would have been. The same state held its opponents, and their families, in prison camps. The crest is kept as a record of that time, with no portrait and no baseball.',
    svg: () => { const D = '#1D0529', C = '#FFF7D6';
      const inside = (pts, x, y) => { let r = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [a, b] = pts[i], [c, d] = pts[j]; if (b > y !== d > y && x < (c - a) * (y - b) / (d - b) + a) r = !r; } return r; };
      const P = s => s.split(' ').map(q => q.split(',').map(Number));
      const GO = '#D99A12', YE = '#FFEA01', SH = '#F3C20A', LI = '#E9DDF0', MI = '#B48CC8';
      const horse = [[P('130,116 96,100 54,108 16,140 6,168 44,146 82,140 118,146'), GO], [P('286,160 320,196 352,204 346,240 330,240 334,218 300,214 250,186'), GO], [P('142,160 128,200 98,216 80,252 98,256 116,230 154,212 190,172'), GO],
        [P('114,120 88,168 58,188 30,226 46,236 78,206 122,190 160,170'), SH], [P('290,130 326,164 362,152 402,170 398,186 360,172 318,192 280,184'), SH],
        [P('262,110 316,46 336,34 350,76 326,124 304,160 286,182 230,186 168,180 122,172 110,142 122,112 156,104 208,112'), YE],
        [P('326,44 334,14 350,34 368,46 404,88 400,104 380,106 356,88 336,90'), YE], [P('330,30 306,40 268,84 250,110 278,108 312,66 330,52'), GO],
        [P('272,128 284,86 262,40 214,8 104,0 128,16 74,20 116,38 70,46 116,60 84,72 136,82 116,98 180,106 222,130'), LI]];
      const barbs = [P('260,96 232,40 150,8 226,48 246,96'), P('240,100 206,54 104,28 200,64 228,104'), P('220,106 184,72 100,54 178,82 208,110'), P('200,106 164,90 118,78 160,98 196,110')];
      const HAN = { 0: ['#######...#', '.#...#.####', '.#...#....#', '.#...#.####', '#######...#', '..........#', '...........', '...#####...', '..#.....#..', '..#.....#..', '...#####...'], 1: ['..###...#..', '.#...#..###', '.#...#..#..', '.#...#..###', '..###...#..', '........#..', '...........', '...#####...', '..#.....#..', '..#.....#..', '...#####...'] };
      const NC = 46, NR = 41, S = 9.6, X0 = 250 - NC * S / 2, bow = x => -26 * Math.pow((x - 250) / 220, 2), Y0 = 42;
      const at = (c, r) => { // colour of the card in seat c, row r
        const x = (c - 1.5) * 10 + 5, y = (r - 1.5) * 10 + 5; let col = null;
        for (const [pts, k] of horse) { let hit = 0; for (const a of [-3, 0, 3]) for (const b of [-3, 0, 3]) hit += inside(pts, x + a, y + b); if (hit >= 5) col = k; }
        if (col === LI) for (const b of barbs) if (inside(b, x, y) || inside(b, x + 3, y) || inside(b, x - 3, y)) col = MI;
        if (c === 37 && r === 7) col = D;
        if (c >= 39 && r >= 1 && r < 8 && STAR[r - 1][c - 39] === '#') return '#E8112D';
        const hr = r - 28, h0 = c - 9, h1 = c - 26;
        if (hr >= 0 && hr < 11) { if (h0 >= 0 && h0 < 11 && HAN[0][hr][h0] === '#') return C; if (h1 >= 0 && h1 < 11 && HAN[1][hr][h1] === '#') return C; }
        if (col) return col;
        if (r === 26 || r === 40) return YE; if (r > 26) return ['#8A1B4F', '#941F55', '#7F1748'][(c * 7 + r * 5) % 3];
        // the star's rays, light and dark, across the whole stand
        const ray = Math.floor((Math.atan2(r - 4, c - 42) + Math.PI) / (Math.PI / 14)) % 2;
        return (ray ? ['#8433A8', '#7D2CA1', '#8B3AAF'] : ['#4C0B67', '#520D6E', '#470A61'])[(c * 13 + r * 7) % 3]; };
      const STAR = ['...#...', '...#...', '#######', '.#####.', '..###..', '.##.##.', '.#...#.'];
      const by = {}; for (let r = 0; r < NR; r++) for (let c = 0; c < NC; c++) { const k = at(c, r), x = X0 + c * S, y = Y0 + r * S + bow(x + S / 2); (by[k] = by[k] || []).push(`M${n1(x + 0.6)},${n1(y + 0.6)}h${n1(S - 1.2)}v${n1(S - 1.2)}h${n1(1.2 - S)}Z`); }
      const X1 = 500 - X0;
      const E = `M${X0 - 12},${Y0 - 40} Q250,${Y0 + 14} ${X1 + 12},${Y0 - 40} V${Y0 + NR * S - 22} L${X1 - 8},488 Q250,512 ${X0 + 8},488 L${X0 - 12},${Y0 + NR * S - 22} Z`;
      return edge(E, D, 10, D) + Object.entries(by).map(([k, v]) => f(v.join(''), k)).join('')
        + tx('PYONGYANG LEADERS', 250, 480, 42, '#FFEA01', { font: 'Impact, DejaVu Sans, sans-serif', len: 384 });
    } };

  // ---------- Edinburgh: the unicorn under a crow-stepped gable ----------
  out['edinburgh_unicorns_1974.png'] = { colors: ['#5B1A3A', '#B9C0C8'], about: 'Scottish houses climb to the ridge in steps of stone, called crow steps, or corbie steps in Scots, and the Old Town of Edinburgh is full of them. The 1974 crest takes that gable for the top of its shield. Inside, the unicorn rears over a castle wall on the cross of St Andrew, wearing what it wears in Scotland\'s royal arms: a gold crown for a collar, with a chain. Nobody knows for certain why it was first chained, though the usual reading is that only a king could hold such a beast. The flat colors and heavy lettering are those of a football club putting its badge in order in the 1970s.',
    svg: () => { const V = '#5B1A3A', Vl = '#7A2C52', D = '#1E0813', S = '#B9C0C8', Sd = '#8A94A0', O = '#F37A03', G = '#F2B632', C = '#FFF8EC';
      const E = 'M42,152 V118 H86 V86 H128 V54 H170 V20 H330 V54 H372 V86 H414 V118 H458 V330 C458,424 376,472 250,496 C124,472 42,424 42,330 Z';
      const IN = 'M58,160 V134 H102 V102 H144 V70 H186 V36 H314 V70 H356 V102 H398 V134 H442 V330 C442,412 366,456 250,479 C134,456 58,412 58,330 Z';
      const saltire = f('M30,86 L64,52 L470,390 L436,424 Z M470,86 L436,52 L30,390 L64,424 Z', Vl);
      const BODY = 'M236,120 C224,130 208,146 198,164 L170,190 C157,200 156,218 168,225 C180,232 196,227 206,218 C218,216 230,216 240,224 C240,246 216,266 208,296 C200,330 208,358 214,390 H366 C366,326 354,244 326,194 C308,160 284,132 258,120 L268,86 L240,108 Z';
      const mane = 'M262,98 C286,96 304,110 306,126 C326,122 346,138 342,158 C362,160 378,180 368,200 C388,208 396,232 382,250 C398,264 398,290 378,302 C384,320 372,340 352,338 C356,290 344,236 322,194 C304,160 282,134 256,122 Z';
      const hoof = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})">` + p('M-15,0 H15 L20,24 H-20 Z', O, 6, D) + ln('M0,6 V24', D, 5) + `</g>`;
      const leg1 = p('M226,268 C194,256 160,242 130,238 C108,236 100,254 106,270 L92,312 L118,320 L136,280 C160,290 190,312 216,328 Z', C, 8, D) + hoof(105, 315, 17);
      const leg2 = p('M216,308 C190,304 168,302 150,306 C132,310 128,326 132,338 L130,358 H156 L160,338 C178,344 196,352 216,362 Z', S, 8, D) + hoof(143, 356, 0);
      const horn = p('M222,136 L212,42 L244,122 Z', G, 7, D) + ln('M219,112 L238,104 M217,92 L232,86 M214.5,72 L225,67', D, 4);
      const face = f('M240,224 C240,246 216,266 208,296 C202,326 208,358 214,390 H240 C230,350 232,310 250,280 C262,258 262,238 252,222 C248,220 244,220 240,224 Z', S) + ln('M240,224 C252,218 262,206 264,190', D, 6)
        + p('M206,166 C212,156 226,154 232,162 C228,172 214,176 206,166 Z', D, 2, D) + `<circle cx="217" cy="163" r="3.4" fill="${W}"/>` + ln('M200,154 C210,144 226,142 236,150', D, 5) + `<ellipse cx="172" cy="206" rx="5" ry="4" fill="${D}"/>` + ln('M170,221 C182,220 190,216 196,210', D, 4.5) + f('M250,112 L261,98 L256,118 Z', O);
      const locks = ln('M276,112 C294,122 304,140 308,156 M306,128 C322,144 330,164 332,182 M342,160 C348,180 350,200 348,218 M368,202 C368,222 364,242 358,256 M382,252 C378,272 370,288 362,298', Sd, 6);
      const collar = `<g transform="translate(277 262) rotate(9)">` + p('M-54,14 L-60,-22 L-40,-8 L-28,-30 L-13,-10 L2,-34 L17,-10 L32,-30 L44,-8 L66,-22 L58,14 C24,26 -20,26 -54,14 Z', G, 7, D) + ln('M-54,4 C-20,15 24,15 60,4', O, 5) + [[-60, -23], [-28, -31], [2, -35], [32, -31], [66, -23]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="${C}" stroke="${D}" stroke-width="4"/>`).join('') + `</g>`;
      const chain = [[312, 292, 50], [328, 310, 48], [345, 326, 38], [364, 338, 26], [385, 347, 40], [396, 364, 70], [400, 384, 88]].map(([x, y, a], i) => `<g transform="translate(${x} ${y}) rotate(${a})"><ellipse rx="14" ry="${i % 2 ? 5 : 9}" fill="none" stroke="${D}" stroke-width="12"/><ellipse rx="14" ry="${i % 2 ? 5 : 9}" fill="none" stroke="${G}" stroke-width="5.5"/></g>`).join('');
      const WALL = 'M40,378 H66 V364 H92 V378 H118 V380 H168 V364 H196 V378 H222 V364 H278 V378 H304 V364 H332 V378 H358 V364 H386 V378 H412 V364 H460 V500 H40 Z';
      return edge(E, S, 11, D) + f(IN, V) + clip('ed74i', IN, saltire + p(mane, S, 8, D) + locks) + horn + clip('ed74j', IN, leg2 + p(BODY, C, 9, D) + clip('ed74b', BODY, face)
        + p('M236,118 C214,124 212,142 224,152 C228,140 240,134 254,130 C264,122 254,112 236,118 Z', S, 6, D) + leg1 + f('M214,275 C222,272 232,272 238,276 C240,296 236,316 226,332 L211,320 Z', C) + collar + chain + p(WALL, D, 6, D))
        + ln(IN, D, 7) + tx('UNICORNS', 250, 421, 50, C, { font: 'Britannic Bold, Britannic, Tw Cen MT Condensed Extra Bold, DejaVu Sans, sans-serif', len: 296 }) + tx('EDINBURGH', 250, 448, 25, O, { font: 'Britannic Bold, Britannic, Tw Cen MT Condensed Extra Bold, DejaVu Sans, sans-serif', len: 178 }) + tx('1913', 250, 469, 18, S, { font: 'Britannic Bold, Britannic, Tw Cen MT Condensed Extra Bold, DejaVu Sans, sans-serif', len: 50 });
    } };

  // ---------- Sydney: the waratah behind the sails ----------
  out['sydney_waratahs_1974.png'] = { colors: ['#B3122F', '#0F4F46'], about: 'The waratah was proclaimed the floral emblem of New South Wales in October 1962. When Queen Elizabeth II opened the Sydney Opera House on October 20, 1973, ten years late and at fourteen times the first budget, the opening was joined to the city\'s Waratah Festival, and the 1974 crest puts the two in one flower. The Opera House\'s white shells stand in the ring of red bracts and become part of it, and the green harbor below carries the name in the fat, soft letters of the 1970s.',
    svg: () => { const R = '#B3122F', Rl = '#E2415A', Rp = '#F58A92', Dr = '#5C0718', G = '#0F4F46', Gl = '#2E8A78', D = '#071F1B', C = '#FFF6E2', T = '#D9CDB2', Y = '#FFCB5C';
      const bract = (a, r, w, c, v) => { const t = a * Math.PI / 180; return `<g transform="translate(250 236) rotate(${a})">` + p(`M0,${-w * 0.4} C${r * 0.36},${-w} ${r * 0.72},${-w * 0.8} ${r},0 C${r * 0.72},${w * 0.8} ${r * 0.36},${w} 0,${w * 0.4} Z`, c, 9, D) + ln(`M${r * 0.4},0 H${r * 0.86} M${r * 0.5},0 L${r * 0.66},${-w * 0.36} M${r * 0.5},0 L${r * 0.66},${w * 0.36}`, v, 4) + `</g>`; };
      const back = [-168, -148, -128, -109, -90, -71, -52, -32, -12].map(a => bract(a, 226 - (a === -90 ? 4 : 0), 42, R, Dr)).join(''), mid = [-158, -138, -118, -99, -81, -62, -42, -22].map(a => bract(a, 184, 38, Rl, R)).join('');
      // the dome of florets, each a small tube with its tip curled over
      const fl = (r, a, s, c) => `<g transform="translate(${pol(250, 196, r, a)}) rotate(${n1(a * 180 / Math.PI + 90)}) scale(${s})">` + p('M-11,16 C-16,-4 -10,-24 6,-25 C20,-25 22,-8 11,-5 C8,-4 5,-8 7,-12 C1,-12 2,4 9,16 Z', c, 4.5, Dr) + `<circle cx="9" cy="-9" r="4.6" fill="${Y}"/></g>`;
      const dome = `<circle cx="250" cy="196" r="100" fill="${Dr}" stroke="${D}" stroke-width="8"/>` + [[90, 21, 1.15], [68, 16, 1.1], [45, 11, 1.02], [22, 6, 0.95]].map(([r, n, s], k) => range(n, i => fl(r, (i + (k % 2) / 2) * 2 * Math.PI / n, s, [R, Rl, '#CB2440'][(i + k) % 3]))).join('') + fl(0, 0, 0.9, Rp);
      const shell = (b, x, y, m, id) => { const d = `M${b},346 C${b + 2},${y + 78} ${x - 62},${y + 22} ${x},${y} C${x - 20},${y + 46} ${m - 8},300 ${m},346 Z`;
        return p(`M${x},${y} C${x - 20},${y + 46} ${m - 8},300 ${m},346 H${m + 15} C${m + 10},312 ${x + 4},${y + 40} ${x},${y} Z`, '#3A2A22', 6, D) + p(d, C, 8, D) + clip(id, d, range(6, i => { const t = (i + 1) / 7; return ln(`M${n1(b + (m - b) * t)},346 C${n1(b + 6 + (m - b) * t)},${n1(y + 90)} ${n1(x - 52 + 30 * t)},${n1(y + 34)} ${x},${y}`, T, 3.4); }) + range(5, i => ln(`M${b - 10},${330 - i * 26} Q${n1((b + m) / 2)},${312 - i * 26} ${m + 30},${332 - i * 26}`, T, 2.2))) + ln(d, D, 6); };
      const side = shell(394, 474, 270, 440, 'sy74c') + shell(330, 424, 228, 388, 'sy74b') + shell(250, 352, 186, 324, 'sy74a');
      const SEA = 'M20,340 H480 C482,430 400,490 250,494 C100,490 18,430 20,340 Z';
      const waves = [[442, Gl], [456, '#59B39C'], [470, Gl], [484, '#59B39C']].map(([y, c]) => ln(`M-10,${y} ` + range(15, k => `q18,${k % 2 ? 10 : -10} 36,0 `), c, 5)).join('');
      return `<rect data-edge="" x="20" y="10" width="460" height="482" fill="none"/>` + `<circle cx="250" cy="250" r="120" fill="${D}"/>` + back + mid + dome + flip(side)
        + p(SEA, G, 11, D) + clip('sy74s', SEA, f('M0,336 H500 V353 H0 Z', '#B98A62') + ln('M0,354 H500', D, 5) + waves) + ln(SEA, D, 9)
        + tx('WARATAHS', 250, 422, 68, C, { font: 'Cooper Black, DejaVu Serif, serif', len: 384, line: D, w: 13 }) + tx('SYDNEY', 250, 460, 32, Y, { font: 'Cooper Black, DejaVu Serif, serif', len: 140, line: G, w: 14 });
    } };

  // ---------- Liverpool: two birds before the cathedral ----------
  out['liverpool_liverbirds_1974.png'] = { colors: ['#B3122A', '#5BA897'], about: 'The two copper birds of the Royal Liver Building stand back to back: people say that one watches the sea and the other the city, and that Liverpool would cease to exist if they flew away. The 1974 crest brings both down, each with a sprig of laver, the seaweed the bird holds in the city\'s arms. Behind them is a newer landmark, the Metropolitan Cathedral, finished in 1967, with its sloping buttresses, its lantern of colored glass and its crown of steel pinnacles, and it gives the crest its outline. In April 1974 the city left Lancashire for the new county of Merseyside, so the river runs along the foot of the badge.',
    svg: () => { const R = '#B3122A', T = '#5BA897', Tl = '#A9DCCB', Td = '#2C6E60', D = '#10201E', C = '#F6EFDF', Cd = '#CFC6B1', G = '#FFC001', U = '#1F4E9C';
      const LANT = 'M172,96 H328 L344,214 H156 Z', ROOF = 'M156,210 H344 L478,398 H22 Z', BASE = 'M22,394 H478 V466 q-19,20 -38,0 t-38,0 t-38,0 t-38,0 t-38,0 t-38,0 t-38,0 t-38,0 t-38,0 t-38,0 t-38,0 t-38,0 Z';
      const pins = [[176, 46], [195, 24], [214, 40], [232, 14], [250, 30], [268, 14], [286, 40], [305, 24], [324, 46]];
      const spikes = c => (w => ln(pins.map(([x, y]) => `M${x},98 L${n1(250 + (x - 250) * 0.97)},${y}`).join(' ') + ' M176,74 L195,56 L214,74 L232,52 L250,70 L268,52 L286,74 L305,56 L324,74', c, w));
      const cols = [G, '#F58A1F', '#DE3A2A', R, '#7A2A8C', '#4338A0', U, '#2F86C8'];
      const glass = range(8, i => { const a = i / 8, b = (i + 1) / 8, X = (s, y) => { const t = (y - 96) / 118, l = 172 - 16 * t, w = 156 + 32 * t; return n1(l + w * s); };
        return range(7, k => { const y0 = 104 + k * 15, y1 = y0 + 12.5, on = (i * 3 + k * 5) % 4; return f(`M${X(a + 0.012, y0)},${y0} L${X(b - 0.012, y0)},${y0} L${X(b - 0.012, y1)},${y1} L${X(a + 0.012, y1)},${y1} Z`, on === 0 ? cols[(i + 1) % 8] : on === 1 ? '#FFE79A' : cols[i], on === 3 ? ' opacity=".8"' : ''); }); });
      const ribs = [-1, -0.62, -0.24, 0.24, 0.62, 1];
      const roof = range(12, i => ln(`M0,${216 + i * 16} H500`, Cd, 3)) + ribs.map(s => p(`M${n1(250 + s * 84 - 5)},206 L${n1(250 + s * 84 + 5)},206 L${n1(250 + s * 216 + 11)},400 L${n1(250 + s * 216 - 11)},400 Z`, W, 5, D)).join('');
      // one bird looking left, its wing thrown up behind it
      const BODY = 'M112,258 C122,240 150,240 158,260 C164,278 152,296 154,312 C160,326 186,332 206,346 C220,356 234,370 240,388 C214,392 200,384 190,382 C164,394 124,384 112,354 C104,332 122,312 122,292 C120,284 114,278 110,274 L70,276 C66,268 72,262 80,262 Z';
      const quill = (deg, len, c) => `<g transform="translate(182 344) rotate(${deg})">` + p(`M0,-13 C${n1(len * 0.4)},-20 ${n1(len * 0.86)},-15 ${len},0 C${n1(len * 0.86)},13 ${n1(len * 0.4)},16 0,13 Z`, c, 7, D) + ln(`M36,0 H${len - 18}`, Td, 4) + `</g>`;
      const wing = [[-34, 66, T], [-49, 90, Tl], [-63, 122, T], [-76, 142, Tl], [-89, 146, T], [-102, 134, Tl]].map(q => quill(...q)).join('')
        + p('M152,340 C148,316 160,298 180,294 C202,296 218,312 222,334 C214,362 164,368 152,340 Z', T, 8, D) + ln('M164,326 q8,10 16,0 q8,10 16,0 M168,342 q8,10 16,0 q8,10 16,0', Td, 5);
      const FR = 'M76,268 C60,266 48,272 48,284 C48,296 58,300 54,314 C52,322 46,326 42,330 M76,270 C68,280 66,290 70,300 C74,312 66,320 68,334 M74,268 C60,258 46,254 36,262 C30,268 32,276 26,282';
      const laver = ln(FR, D, 19) + ln(FR, '#8A1E3C', 9) + ln(FR, '#D9718A', 2.5);
      const bird = ln('M150,376 V396 M174,380 V396', D, 14) + ln('M150,376 V396 M174,380 V396', G, 6) + laver + p(BODY, T, 10, D) + clip('li74b', BODY, f('M110,280 C130,300 104,330 116,356 C126,380 160,386 190,378 L180,400 H90 V280 Z', Td) + [[128, 318], [144, 318], [126, 336], [142, 336], [132, 354], [148, 354]].map(([x, y]) => ln(`M${x - 6},${y} q6,8 12,0`, Tl, 4)).join('') + ln('M196,352 L226,378 M190,364 L212,382', Td, 5))
        + p('M112,258 L80,262 C72,262 66,268 70,276 L110,274 Z', G, 7, D) + ln('M74,269 L104,267', D, 4) + `<circle cx="134" cy="260" r="8" fill="${C}" stroke="${D}" stroke-width="4"/><circle cx="132" cy="260" r="3" fill="${D}"/>` + wing;
      return `<rect data-edge="" x="16" y="8" width="468" height="474" fill="none"/>` + spikes(D)(15) + p(LANT, D, 16, D) + p(ROOF, C, 16, D) + spikes(W)(5.5) + glass + ln('M170,96 H330', D, 8) + clip('li74r', ROOF, roof) + p('M150,204 H350 V216 H150 Z', C, 6, D) + ln(ROOF, D, 8)
        + flip(bird) + p(BASE, R, 13, D) + clip('li74m', BASE, f('M0,452 q19,-18 38,0 t38,0 t38,0 t38,0 t38,0 t38,0 t38,0 t38,0 t38,0 t38,0 t38,0 t38,0 t38,0 V500 H0 Z', T) + ln('M0,452 q19,-18 38,0 t38,0 t38,0 t38,0 t38,0 t38,0 t38,0 t38,0 t38,0 t38,0 t38,0 t38,0 t38,0', C, 5)) + ln(BASE, D, 8)
        + tx('LIVERPOOL', 250, 442, 45, C, { font: 'Gill Sans Ultra Bold Condensed, Impact, DejaVu Sans, sans-serif', len: 330, line: D, w: 8 });
    } };

  // ---------- Mumbai's alternate: a Warli batter in the rain ----------
  out['mumbai_monsoon_alt_1974.png'] = { colors: ['#008253', '#FFFFFF'], about: 'A cap insignia in the shape of a raindrop, painted in the manner of the Warli, a people of the hills and coast north of Mumbai. Their women painted the red mud walls of the house in white rice paste for weddings, with people built of two triangles. In the early 1970s Jivya Soma Mashe, a Warli man, began to paint every day and brought the art to galleries. Around the batter the dancers link hands in a ring, as they do in the tarpa dance, and the monsoon comes down on all of them.',
    svg: () => { const G = '#008253', Dg = '#00402A', M = '#9E3D22', Md = '#87301A', C = '#FFF9EC';
      const drop = (r, tip, cy = 306) => { const a = 0.62; return `M250,${tip} C${n1(250 + r * 0.24)},${n1(tip + (cy - tip) * 0.36)} ${n1(250 + r)},${n1(cy - r * 0.62)} ${250 + r},${cy} A${r},${r} 0 1 1 ${250 - r},${cy} C${250 - r},${n1(cy - r * 0.62)} ${n1(250 - r * 0.24)},${n1(tip + (cy - tip) * 0.36)} 250,${tip} Z`; };
      const E = drop(186, 10), IN = drop(162, 58);
      const N = 18, dancers = range(N, i => { const a = -Math.PI / 2 + (i + 0.5) * 2 * Math.PI / N; return `<g transform="translate(${pol(250, 306, 127, a)}) rotate(${n1(a * 180 / Math.PI + 90)}) scale(1.16)">` + `<circle cx="0" cy="-19" r="4.6" fill="${C}"/>` + f('M-8,-12 H8 L0,1 Z M0,-1 L7,10 H-7 Z', C) + ln('M-4,10 L-6,20 L-9,20 M4,10 L7,20 L4,20 M-8,-11 L-19,-4 M8,-11 L19,-4', C, 2.8) + `</g>`; });
      const batter = `<g transform="translate(248 309) scale(.96)">` + `<circle cx="-4" cy="-66" r="13" fill="${C}"/>` + ln('M-14,-68 H-26', C, 6) + f('M-31,-46 H31 L0,2 Z M0,-6 L27,40 H-27 Z', C) + ln('M-20,38 L-38,58 L-32,82 H-46 M20,38 L34,60 L40,82 H26', C, 7.5) + ln('M-29,-44 L-6,-24 L22,-52 M29,-44 L38,-62 L26,-58', C, 6.5) + ln('M22,-52 L52,-88', C, 6) + ln('M36,-68 L58,-95', C, 13) + `</g>`;
      const rain = [[250, 90, 24], [236, 116, 18], [264, 116, 18], [250, 126, 18], [222, 134, 13], [278, 134, 13]].map(([x, y, l]) => ln(`M${x},${y} v${l}`, C, 5)).join('');
      const grain = range(26, i => ln(`M${(i * 97) % 460 + 20},${(i * 61) % 380 + 90} q16,-5 30,1`, Md, 4));
      const teeth = range(46, i => { const a = -0.2 * Math.PI + i * 1.4 * Math.PI / 45; return f(`M${pol(250, 306, 166, a - 0.04)} L${pol(250, 306, 178, a)} L${pol(250, 306, 166, a + 0.04)} Z`, C); });
      return edge(E, G, 13, Dg) + teeth + f(IN, M) + clip('mu74i', IN, grain + rain) + dancers + batter + ln(IN, Dg, 7);
    } };

  // ---------- Winnipeg's alternate: a W crowned with wheat ----------
  out['winnipeg_grain_kings_alt_1974.png'] = { colors: ['#1B3F8B', '#E0A526'], about: 'A cap insignia: a W that is also a king\'s crown, its three points ears of wheat. The yellow flower in the band is a new crop. In 1974 Baldur Stefansson, a plant scientist at the University of Manitoba in Winnipeg, registered Tower, the first of the improved rapeseeds that were soon sold as canola, and their flowers would turn much of the prairie yellow every summer.',
    svg: () => { const B = '#1B3F8B', Bl = '#4F7CCB', D = '#0B1B40', G = '#E0A526', Gl = '#F9D877', Go = '#A8700F', R = '#9B0101', C = '#FFF6DC', Y = '#FFE23A';
      const LET = 'M52,196 H164 V228 H150 L172,316 L214,196 H286 L328,316 L350,228 H336 V196 H448 V228 H426 L378,384 H298 L250,262 L202,384 H122 L74,228 H52 Z';
      const kern = (x, y, a, s) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">` + p('M0,0 C-13,-8 -12,-26 0,-37 C12,-26 13,-8 0,0 Z', Gl, 4.5, Go) + ln('M0,-8 V-24', G, 3.5) + `</g>`;
      const ear = (x, y, a, n) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(1.12)">` + ln('M0,10 V' + (-n * 19), Go, 7) + range(n, i => ln(`M-9,${-20 - i * 19} L${-30 + i * 2},${-66 - i * 19} M9,${-20 - i * 19} L${30 - i * 2},${-66 - i * 19}`, G, 3)) + range(n, i => kern(-5, -4 - i * 19, -34, 1) + kern(5, -4 - i * 19, 34, 1)) + kern(0, -n * 19 + 4, 0, 1.05) + `</g>`;
      const back = (x, y, a, n) => ear(x, y, a, n).replace(/stroke="[^"]+" stroke-width="[\d.]+"/g, `stroke="${D}" stroke-width="17"`).replace(/fill="#[^"]+"/g, `fill="${D}"`);
      const ears = [[108, 190, -13, 5], [250, 190, 0, 5], [392, 190, 13, 5]];
      const BAND = 'M96,392 Q250,424 404,392 L396,464 Q250,496 104,464 Z';
      const petal = a => `<g transform="rotate(${a})">` + p('M0,-3 C-20,-14 -21,-40 -7,-44 C-3,-45 -1,-43 0,-41 C1,-43 3,-45 7,-44 C21,-40 20,-14 0,-3 Z', Y, 4.5, Go) + ln('M0,-12 V-28 M-4,-14 L-9,-28 M4,-14 L9,-28', G, 2.5) + `</g>`;
      const flower = `<g transform="translate(250 440)"><circle r="49" fill="${B}" stroke="${D}" stroke-width="8"/>` + [45, 135, 225, 315].map(petal).join('') + range(6, i => `<circle cx="${n1(9 * Math.cos(i * Math.PI / 3))}" cy="${n1(9 * Math.sin(i * Math.PI / 3))}" r="3.6" fill="#7BA33A" stroke="${Go}" stroke-width="1.5"/>`) + `<circle r="4.5" fill="#4E7A28"/></g>`;
      const gem = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})">` + p('M0,-17 L20,0 L0,17 L-20,0 Z', R, 5, D) + ln('M-9,-2 L0,-10', '#F08A8A', 4) + `</g>`, pearl = (x, y) => `<circle cx="${x}" cy="${y}" r="7" fill="${C}" stroke="${D}" stroke-width="4"/>`;
      return `<rect data-edge="" x="34" y="14" width="432" height="478" fill="none"/>` + ears.map(e => back(...e)).join('') + p(LET, D, 34, D) + p(BAND, D, 24, D) + p('M130,370 H370 V410 H130 Z', D, 10, D)
        + p(LET, G, 17, G) + p(LET, B, 5, D) + ln('M66,206 H154 M226,206 H274 M346,206 H434 M90,232 L132,372 M226,214 L186,328 M274,214 L314,328', Bl, 5) + ears.map(e => ear(...e)).join('')
        + p(BAND, G, 6, D) + ln('M106,404 Q250,434 394,404 M112,453 Q250,482 388,453', Gl, 5) + flip(gem(150, 433, 8) + pearl(120, 428) + pearl(184, 440)) + flower;
    } };

  return out;
};
