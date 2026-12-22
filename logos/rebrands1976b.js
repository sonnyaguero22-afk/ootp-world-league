// 1976: the alternate marks (cap insignia and sleeve patches) of Bogotá, Nagoya, Mérida and Kinshasa, and Havana's All-Star
// Game. Same rules as logos/sixties.js: a different idea each, built on the city's own craft and history, no pinned
// baseball, no banner. `data-edge` marks the outline.
module.exports = () => {
  const W = '#fff', out = {};
  const flip = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const p = (d, fill, w, stroke) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const f = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
  const ln = (d, c, w, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const n1 = v => v.toFixed(1);
  const pol = (cx, cy, r, a) => `${n1(cx + r * Math.cos(a))},${n1(cy + r * Math.sin(a))}`;
  const g = (tr, s) => `<g transform="${tr}">${s}</g>`;

  // ---------- Bogotá: the gold raft ----------
  out['bogota_libertadores_alt_1976.png'] = { colors: ['#E3A81E', '#22305E'], about: 'In 1969 a farmer found a gold raft less than 20 centimeters long in a cave near Pasca, south of Bogotá. The Muisca, whose country this was before the Spanish came, had cast it with a chief standing among his smaller attendants, and it is usually read as the ceremony behind the legend of El Dorado: a new ruler, covered in gold dust, goes out on a lake and gives it gold. It went to the Museo del Oro in the capital. The cap insignia sets it afloat again on a round lake, its people flat as shields with limbs of gold wire, as Muisca goldsmiths made them, and an emerald for the offering.',
    svg: () => { const Y = '#E3A81E', YL = '#FFDD7A', YD = '#A96F10', N = '#22305E', D = '#0E1738', B = '#3C549C', G = '#1FA06A';
      const spiral = (x, y, r, s = 1) => { let d = ''; for (let i = 0; i <= 22; i++) { const a = i * 0.52 * s, q = r * (1 - i / 25); d += (i ? 'L' : 'M') + pol(x, y, q, a - Math.PI / 2); } return d; };
      // a votive figure: a flat body, a five-sided head, wire for everything else
      const man = (x, y, s, back, staff) => { const a = back ? '#C98F17' : Y;
        return g(`translate(${x} ${y}) scale(${s})`, (staff ? ln(`M${staff * 40},10 V-128`, D, 15) + ln(`M${staff * 40},10 V-128`, YL, 6) + dot(staff * 40, -132, 9, YL, 5, D) : '')
          + ln('M-9,-14 V10 M9,-14 V10', D, 15) + ln('M-9,-14 V9 M9,-14 V9', a, 6)
          + p('M-14,-70 H14 C30,-70 36,-60 33,-46 C28,-24 20,-12 0,-10 C-20,-12 -28,-24 -33,-46 C-36,-60 -30,-70 -14,-70 Z', a, 7, D) + p('M-26,-106 H26 L18,-134 H-18 Z', YL, 6, D) + ln('M-9,-126 V-114 M0,-126 V-114 M9,-126 V-114', YD, 4) + p('M-25,-108 H25 C28,-88 18,-68 0,-66 C-18,-68 -28,-88 -25,-108 Z', a, 7, D)
          + ln('M-31,-62 C-46,-46 -34,-26 -10,-32 M31,-62 C46,-46 34,-26 10,-32', D, 12) + ln('M-31,-62 C-46,-46 -34,-26 -10,-32 M31,-62 C46,-46 34,-26 10,-32', YL, 5)
          + ln('M-16,-97 H-8 M8,-97 H16', D, 6) + p('M0,-94 L10,-79 H-10 Z', YL, 3.5, D)); };
      const crown = range(7, i => { const a = -Math.PI / 2 + (i - 3) * 0.31, q = pol(250, 140, 98, a).split(','); return ln(`M${pol(250, 148, 40, a)} L${q}`, D, 16) + ln(`M${pol(250, 148, 40, a)} L${q}`, YL, 7) + dot(...q, 13, Y, 6, D) + dot(...q, 4, D); });
      const chief = crown
        + ln('M232,300 V362 M268,300 V362', D, 32) + ln('M232,300 V360 M268,300 V360', Y, 14) + ln('M226,340 H238 M262,340 H274', D, 5)
        + p('M214,198 H286 C320,198 336,212 330,236 C322,280 298,316 250,322 C202,316 178,280 170,236 C164,212 180,198 214,198 Z', Y, 10, D) + ln('M206,290 C230,310 270,310 294,290', YD, 6)
        + p('M190,132 H310 L292,84 H208 Z', YL, 9, D) + range(6, i => ln(`M${215 + i * 14},${98} L${211 + i * 15.6},${118}`, YD, 6))
        + p('M190,130 H310 C318,172 292,206 250,208 C208,206 182,172 190,130 Z', Y, 10, D) + ln('M202,141 H298', YL, 6)
        + flip(`<ellipse cx="222" cy="159" rx="17" ry="9.5" fill="${YL}" stroke="${D}" stroke-width="5.5"/>` + ln('M210,159 H234', D, 5)) + ln('M250,150 V166', D, 8)
        + p('M250,164 L276,193 C262,199 238,199 224,193 Z', YL, 5.5, D) + dot(180, 170, 13, YL, 6, D) + dot(320, 170, 13, YL, 6, D)
        // pectoral with two spirals, and wire arms
        + ln(spiral(228, 252, 20), D, 6) + ln(spiral(272, 252, 20, -1), D, 6)
        + ln('M172,212 C132,240 158,296 216,286 M328,212 C368,240 342,296 284,286', D, 22) + ln('M172,212 C132,240 158,296 216,286 M328,212 C368,240 342,296 284,286', YL, 11);
      const top = 'M34,372 C34,330 130,308 250,308 C370,308 466,330 466,372 C466,414 370,438 250,438 C130,438 34,414 34,372 Z';
      const RIM = 'M30,372 C40,416 140,442 250,442 C360,442 460,416 470,372 C484,396 482,424 462,440 C420,470 340,484 250,484 C160,484 80,470 38,440 C18,424 16,396 30,372 Z';
      const lake = 'M44,236 a206,206 0 1 0 412,0 a206,206 0 1 0 -412,0 Z';
      return box(12, 18, 476, 474) + f(lake, D, ` stroke="${D}" stroke-width="32"`) + p(top + RIM, D, 26, D) + f(lake, N) + clip('bo76l', lake, [190, 164, 138].map(r => `<circle cx="250" cy="236" r="${r}" fill="none" stroke="${B}" stroke-width="7"/>`).join('') + f('M40,300 H460 V460 H40 Z', N)) + `<circle cx="250" cy="236" r="206" fill="none" stroke="${Y}" stroke-width="7"/>`
        + p(top, YD, 9, D) + clip('bo76t', top, range(12, i => ln(`M${20 + i * 42},300 V450`, D, 4)))
        + man(142, 338, 0.86, true, -1) + man(358, 338, 0.86, true, 1)
        + chief + man(88, 376, 1.0, false, -1) + man(412, 376, 1.0, false, 1) + man(156, 398, 0.92, false) + man(344, 398, 0.92, false)
        + p('M250,350 l22,14 v22 l-22,14 l-22,-14 v-22 Z', G, 7, D) + ln('M240,370 l10,-7 l10,7', '#A8F0CC', 4)
        + p(RIM, Y, 10, D)
        + range(17, i => { const u = (i - 8) / 8, x = 250 + u * 206, y = 463 - 42 * u * u; return ln(spiral(x, y, 13, i % 2 ? 1 : -1), D, 4.5); });
    } };

  // ---------- Nagoya: the thief on the kite ----------
  out['nagoya_shachi_alt_1976.png'] = { colors: ['#1F6F5C', '#D9A520'], about: 'The best story about Nagoya\'s golden shachi is about stealing. In 1712, it says, a man named Kakinoki Kinsuke rode a giant kite to the roof of the castle keep and made off with gold scales from the beasts\' backs. A real Kinsuke did break into the castle, but into a storehouse, leaving by boat, and he was put to death for it in 1763. Twenty years or so later the kabuki stage in Osaka gave him his play. The cap insignia is for base stealers: Kinsuke on his kite, a thief\'s towel knotted under his nose and a scale in each hand.',
    svg: () => { const G = '#1F6F5C', GL = '#3E9C83', D = '#0C2B25', Y = '#D9A520', YL = '#FFDC74', YD = '#9A6C0C', C = '#FFF8E6', S = '#EDBE8E', B = '#1D3F63', K = '#141414', R = '#C8352B';
      const H = 'M250,18 L440,104 V322 L250,410 L60,322 V104 Z', HI = 'M250,44 L416,119 V307 L250,384 L84,307 V119 Z';
      const scale = 'M-37,-26 C-14,-38 14,-38 37,-26 C44,12 22,38 0,42 C-22,38 -44,12 -37,-26 Z';
      const gold = (x, y, a) => g(`translate(${x} ${y}) rotate(${a}) scale(1.22)`, p(scale, Y, 7, D) + clip('na76s' + x, scale, f('M-30,-34 C-12,-40 12,-40 30,-34 C34,4 18,24 0,28 C-18,24 -34,4 -30,-34 Z', YL) + ln('M-30,-24 C-30,6 -16,24 0,28 C16,24 30,6 30,-24 M-19,-28 C-19,0 -10,12 0,15 C10,12 19,0 19,-28 M-8,-30 C-8,-8 -4,-1 0,1 C4,-1 8,-8 8,-30', YD, 4.5)) + ln(scale, D, 7)); const goldU = (x, y, a) => g(`translate(${x} ${y}) rotate(${a}) scale(1.22)`, p(scale, D, 28, D));
      // overlapping waves of the painted kite
      const waves = range(9, r => range(9, c => { const x = 60 + c * 48 + (r % 2) * 24, y = 70 + r * 44; return dot(x, y, 26, G, 4, GL) + dot(x, y, 15, 'none', 4, GL); }));
      const tail = (x, y, s) => { const d = `M${x},${y} C${x - 26 * s},${y + 34} ${x + 26 * s},${y + 58} ${x + 2 * s},${y + 100}`; return [ln(d, D, 34), ln(d, C, 15) + ln(d, R, 15, ' stroke-dasharray="17 22"').replace('stroke-linecap="round"', '')]; };
      const T = [tail(128, 372, 1), tail(250, 392, -1), tail(372, 372, -1)];
      const leg = 'M250,262 L214,262 C196,290 170,306 146,322 L166,352 C200,340 234,324 250,300 Z';
      const foot = 'M146,320 C132,318 114,326 104,340 C102,350 110,356 122,354 L166,354 C166,340 158,328 146,320 Z';
      const arm = 'M206,186 C178,184 156,170 138,154 L112,184 C134,214 172,238 212,238 Z';
      const hand = p('M112,150 C100,158 98,176 108,186 C118,196 134,192 142,180 C150,166 138,148 112,150 Z', S, 7, D);
      const body = 'M206,186 C224,176 276,176 294,186 L290,282 C270,292 230,292 210,282 Z';
      const man = flip(p(leg, B, 8, D) + p(foot, C, 7, D) + ln('M124,352 L128,340', D, 4) + ln('M166,318 L176,334 M184,304 L194,322', C, 5)) + flip(p(arm, B, 8, D) + ln('M136,166 L120,188', C, 6)) + p(body, B, 8, D)
        + clip('na76b', body, p('M226,176 L250,226 L274,176 Z', S, 6, D) + ln('M220,176 L256,240 M280,176 L250,226', C, 10) + f('M196,240 H304 V262 H196 Z', Y) + ln('M196,240 H304 M196,262 H304', D, 6)) + p('M238,238 h24 v26 h-24 Z', YL, 5, D);
      const FACE = 'M250,72 C212,72 194,100 194,132 C194,168 222,194 250,194 C278,194 306,168 306,132 C306,100 288,72 250,72 Z';
      const head = p(FACE, S, 9, D) + clip('na76h', FACE, f('M190,64 H310 V112 C290,100 210,100 190,112 Z', C) + f('M190,104 C200,120 206,140 218,150 C236,162 264,162 282,150 C294,140 300,120 310,104 V182 C290,172 270,166 250,166 C230,166 210,172 190,182 Z', C)
          + range(5, i => range(3, j => dot(202 + i * 24 + (j % 2) * 10, 82 + j * 11, 4, B))) + ln('M190,113 C210,101 290,101 310,113', D, 6) + ln('M194,112 C204,132 210,146 220,151 C238,162 262,162 280,151 C290,146 296,132 306,112', D, 6) + [[207, 146], [222, 164], [293, 146], [278, 164]].map(q => dot(...q, 4, B)).join(''))
        + p('M250,158 l-17,-9 v19 Z M250,158 l17,-9 v19 Z', C, 5, D)
        + flip(p('M214,130 C220,121 236,122 241,132 C234,138 220,138 214,130 Z', W, 4, D) + dot(230, 130, 4.6, K) + ln('M210,117 L238,122', K, 6)) + ln('M250,134 C246,142 243,146 248,149 H254', D, 4) + ln('M236,178 C246,187 262,186 270,174', D, 5) + ln(FACE, D, 9);
      return box(10, 8, 480, 496) + g('rotate(7 250 250)', p(H, D, 26, D) + T.map(q => q[0]).join('') + goldU(84, 146, -24) + goldU(416, 146, 24)
        + T.map(q => q[1]).join('') + f(H, Y) + p(HI, G, 7, D) + clip('na76k', HI, waves + dot(250, 196, 134, YL, 7, D) + `<circle cx="250" cy="196" r="118" fill="none" stroke="${Y}" stroke-width="5"/>` + ln('M250,30 V400 M70,214 H430', '#7A4A1C', 8)) + ln(HI, D, 7)
        + man + head + gold(84, 146, -24) + gold(416, 146, 24) + flip(ln('M118,156 l-22,2 M118,168 l-24,3 M120,180 l-20,4', D, 15) + ln('M118,156 l-22,2 M118,168 l-24,3 M120,180 l-20,4', S, 8)));
    } };

  // ---------- Mérida: a motmot in counted stitches ----------
  out['merida_henequeneros_alt_1976.png'] = { colors: ['#A8402E', '#E8D5A3'], about: 'A huipil from Yucatán is white cotton, and the color is all at the neck and the hem, much of it in cross-stitch that Maya women call xocbichuy, the counted stitch. The sleeve patch is counted out the same way, thread by thread, and shows a toh, the turquoise-browed motmot, among the flowers. It nests in holes in the walls of cenotes, so where there is a toh there is often water. Its two long tail feathers end in paddles, and it swings them from side to side while it sits, for which it is also called the pájaro reloj, the clock bird.',
    svg: () => { const N = 41, u = 11.4, o = (500 - N * u) / 2;
      const R = '#A8402E', RD = '#5E1F17', S = '#E8D5A3', C = '#FFFBF0', O = '#F37A03', T = '#1FA3A0', TD = '#0E6470', TL = '#7FDCCB', G = '#4E8A3C', K = '#231512', Y = '#F6B93B', RU = '#C9683B';
      const cells = new Map();
      const set = (x, y, c) => cells.set(Math.round(x) + ',' + Math.round(y), c);
      const m = 20, oct = (x, y) => Math.abs(x - m) + Math.abs(y - m);
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const q = oct(x, y), e = Math.max(Math.abs(x - m), Math.abs(y - m)); if (q > 29) continue; const k = Math.max(q - 29, (e - 20)); set(x, y, k === 0 || q === 28 ? RD : (k === -1 || q === 27 || q === 26) ? ((Math.abs(x - m) === 19 ? Math.abs(y - m) : Math.abs(x - m)) % 4 < 2 ? O : R) : (k === -2 || q === 25) ? RD : C); }
      const ell = (cx, cy, rx, ry, a, c, test = () => true) => { for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const X = x - cx, Yy = y - cy, i = X * Math.cos(a) + Yy * Math.sin(a), j = -X * Math.sin(a) + Yy * Math.cos(a); if (i * i / rx / rx + j * j / ry / ry <= 1 && test(x, y)) set(x, y, typeof c === 'function' ? c(i, j) : c); } };
      const rows = (x, y, art, key) => art.forEach((s, j) => [...s].forEach((ch, i) => { if (key[ch]) set(x + i, y + j, key[ch]); }));
      const line = (x1, y1, x2, y2, c) => { const n = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1)); for (let i = 0; i <= n; i++) set(x1 + (x2 - x1) * i / n, y1 + (y2 - y1) * i / n, c); };
      const flower = ['..oo..', '.oooo.', 'ooyyoo', 'ooyyoo', '.oooo.', '..oo..'], F = { o: O, y: Y }, F2 = { o: R, y: Y };
      // branch and flowers
      line(5, 27, 34, 23, '#7A4A2C'); line(5, 28, 34, 24, '#7A4A2C');
      const leaf = (x, y, s) => rows(x, y, s > 0 ? ['..gg', '.ggg', 'ggg.', 'g...'] : ['gg..', 'ggg.', '.ggg', '...g'], { g: G });
      leaf(5, 23, 1); leaf(13, 28, -1); leaf(31, 19, 1); leaf(18, 28, -1); leaf(26, 26, -1);
      rows(6, 29, flower, F2); rows(29, 9, flower, F); rows(31, 26, flower, F2); rows(5, 16, flower, F); rows(12, 33, ['.o.', 'oyo', '.o.'], F); rows(26, 5, ['.o.', 'oyo', '.o.'], F2); rows(33, 16, ['.o.', 'oyo', '.o.'], F2);
      // tail: two bare shafts and two paddles
      line(22, 26, 21, 32, TD); line(25, 26, 26, 32, TD);
      rows(19, 32, ['.ttt', 'tttt', 'tttt', 'kkkk', 'kkkk', '.kk.'], { t: T, k: K }); rows(25, 32, ['ttt.', 'tttt', 'tttt', 'kkkk', 'kkkk', '.kk.'], { t: T, k: K });
      // bird, facing left
      ell(21.5, 19, 8.6, 5.4, 1.15, i => RU);
      ell(24, 19.5, 8.2, 3.9, 1.2, (i, j) => (j < -1.6 ? T : TD));
      rows(22, 22, ['ttttt', 'ttttt', 'ttttt', '.tttt', '.ttt.'], { t: T });
      line(23, 15, 26, 23, TL);
      ell(18, 11, 5.4, 4.7, 0, G); ell(18, 10.4, 5.2, 4, 0, (i, j) => (j < -1.4 ? TL : j < 0.2 ? T : G));
      rows(12, 10, ['....kkkkkk.', '...kkkwkkkk', '.....kkkk..'], { k: K, w: W });
      rows(7, 10, ['...kkkkk', '.kkkkkkk', 'kkk.....'], { k: K });
      rows(15, 14, ['.kk.', '.kk.', '.kk.'], { k: K }); line(15, 13, 18, 13, TL);
      rows(18, 25, ['kk', 'k.'], { k: K }); rows(21, 25, ['kk', 'k.'], { k: K });
      const by = {}; for (const [k, c] of cells) (by[c] = by[c] || []).push(k.split(',').map(Number));
      const q = v => +(o + v * u).toFixed(1);
      const dark = { [C]: '#EFE3C6', [R]: '#8A3024', [RD]: '#431410', [O]: '#C85F00', [T]: '#127C7E', [TD]: '#084852', [TL]: '#4FB9AA', [G]: '#376A2A', [K]: '#0C0605', [Y]: '#CE9220', [RU]: '#A04C26', '#7A4A2C': '#5A331B', [W]: '#dddddd' };
      const sq = cs => cs.map(([x, y]) => `M${q(x)},${q(y)}h${u}v${u}h-${u}z`).join('');
      const under = f([...cells.keys()].map(k => { const [x, y] = k.split(',').map(Number); return `M${q(x)},${q(y)}h${u}v${u}h-${u}z`; }).join(''), K, ` data-edge="" stroke="${K}" stroke-width="15" stroke-linejoin="round"`);
      const a = 2.3, b = +(u - 2 * a).toFixed(1);
      return under + Object.entries(by).map(([c, cs]) => f(sq(cs), dark[c], ` stroke="${dark[c]}" stroke-width=".6"`) + ln(cs.map(([x, y]) => `M${+(q(x) + a).toFixed(1)},${+(q(y) + a).toFixed(1)}l${b},${b}m0,-${b}l-${b},${b}`).join(''), c, 4.4)).join('');
    } };

  // ---------- Kinshasa: the guitar with a leopard's face ----------
  out['leopoldville_leopards_alt_1976.png'] = { colors: ['#007A5E', '#F7D618'], about: 'Africa danced to Kinshasa. The city\'s bands had taken the Cuban rumba and handed it to the electric guitar, and one of the greatest was OK Jazz, founded there in 1956 and led by the guitarist Franco. When the Congo took the name Zaire in 1971, and its people were told to give up their Christian names for African ones, the music went on. In September 1974, in the weeks around Muhammad Ali\'s fight with George Foreman, the Stade du 20 Mai held three days of it. The cap insignia is a guitar of that city, whose two horns are a leopard\'s ears, with the diamonds of Kuba raffia cloth down its neck.',
    svg: () => { const G = '#007A5E', GL = '#2FA886', D = '#0B211B', Y = '#F7D618', O = '#EE9C21', OD = '#B8660E', C = '#FFF9E6', K = '#17120E', P = '#E58A7B';
      const BODY = 'M250,300 C226,300 212,296 196,284 C176,262 146,246 122,252 C102,260 100,290 112,320 C96,346 88,378 92,410 C98,456 130,490 172,508 C198,532 222,540 250,540 C278,540 302,532 328,508 C370,490 402,456 408,410 C412,378 404,346 388,320 C400,290 398,260 378,252 C354,246 324,262 304,284 C288,296 274,300 250,300 Z';
      const NECK = 'M226,56 H274 L279,352 H221 Z';
      const HEAD = 'M226,62 L212,22 C204,-4 214,-34 238,-44 L250,-30 L262,-44 C286,-34 296,-4 288,22 L274,62 Z';
      const pegs = flip([-18, 6, 30].map(y => p(`M214,${y} H194`, 'none', 9, D) + p(`M196,${y - 9} C180,${y - 12} 174,${y - 6} 174,${y} C174,${y + 6} 180,${y + 12} 196,${y + 9} Z`, Y, 6, D)).join(''));
      const ros = (x, y, r, a) => g(`translate(${x} ${y}) rotate(${a})`, dot(0, 0, r, OD) + range(3, k => ln(`M${pol(0, 0, r, k * 2.094)} A${r},${r} 0 0 1 ${pol(0, 0, r, k * 2.094 + 1.3)}`, K, r * 0.62)));
      const face = flip(p('M132,308 C120,288 122,272 134,270 C150,270 166,282 176,296 C160,300 146,304 132,308 Z', P, 7, K))
        + flip([[160, 338, 13, 0], [198, 322, 11, 40], [126, 364, 11, 70], [116, 402, 12, 20], [130, 440, 10, 100], [198, 356, 8, 0]].map(q => ros(...q)).join('') + dot(148, 370, 5, K) + dot(158, 468, 6, K) + dot(176, 484, 5, K))
        + flip(f('M250,414 C222,410 186,424 180,452 C176,484 206,512 250,528 Z', C))
        + flip(p('M150,398 C164,372 200,374 222,404 C202,418 168,418 150,398 Z', Y, 8, K) + `<ellipse cx="190" cy="396" rx="7" ry="13" fill="${K}"/>` + dot(195, 389, 3.4, W) + ln('M144,384 C162,362 196,364 218,388', K, 9) + ln('M222,408 C226,424 222,436 212,448', K, 7))
        + p('M250,474 C222,470 206,482 196,474 C200,502 224,518 250,518 C276,518 300,502 304,474 C294,482 278,470 250,474 Z', K, 5, K) + f('M226,512 C232,498 268,498 274,512 C260,520 240,520 226,512 Z', P) + flip(f('M205,481 L213,502 L222,480 Z', W)) + ln('M250,458 V474', K, 7)
        + p('M220,436 C228,426 272,426 280,436 C280,450 264,462 250,462 C236,462 220,450 220,436 Z', '#C2554A', 7, K)
        + flip(dot(210, 456, 3, K) + dot(198, 462, 3, K) + dot(208, 468, 3, K));
      const kuba = range(6, i => { const y = 92 + i * 42; return p(`M250,${y - 17} L268,${y} L250,${y + 17} L232,${y} Z`, i % 2 ? O : Y, 4, D) + p(`M250,${y - 7} L257,${y} L250,${y + 7} L243,${y} Z`, D, 1, D); });
      const pick = p('M214,346 H286 V370 H214 Z', K, 5, K) + [226, 238, 250, 262, 274].map(x => dot(x, 358, 3.6, Y)).join('');
      const strings = ln('M237,64 L233,428 M246,64 L244,428 M254,64 L256,428 M263,64 L267,428', C, 2.6);
      const knobs = dot(340, 474, 11, Y, 6, K) + ln('M340,474 L346,467', K, 4) + dot(362, 446, 11, Y, 6, K) + ln('M362,446 V437', K, 4);
      const all = p(BODY, D, 30, D) + p(NECK + HEAD, D, 30, D) + pegs.replace(/^/, flip([-18, 6, 30].map(y => ln(`M214,${y} H184`, D, 36)).join('')))
        + p(BODY, O, 8, K) + clip('ki76b', BODY, face) + ln(BODY, K, 8) + p(NECK, G, 8, D) + clip('ki76n', NECK, ln([71, 113, 155, 197, 239, 281, 323].map(y => `M224,${y} H276`).join(' '), GL, 4)) + kuba + p(HEAD, G, 8, D) + p('M250,-12 L268,14 L250,40 L232,14 Z', Y, 6, D) + p('M250,3 L258,14 L250,25 L242,14 Z', D, 1, D) + p('M222,56 H278 V68 H222 Z', C, 5, D)
        + pick + strings + p('M222,420 H278 V431 H222 Z', Y, 5, K) + knobs;
      return box(48, -14, 380, 506) + g('translate(250 250) rotate(24) scale(.86) translate(-250 -258)', all);
    } };

  // ---------- Havana: the nine o'clock gun ----------
  out['allstar_1976.png'] = { colors: ['#1F4FA3', '#E07A1F'], about: 'Havana hosts the 1976 All-Star Game, at the ballpark of the Almendares club, and the call to it is the cañonazo. Every night at nine a gun goes off at the fortress of La Cabaña, across the harbor from the old town. The custom dates from the walled city of the 1700s, when a shot told people that the gates were closing. The walls began to come down in 1863, but the gun went on, silent only during the Second World War, and people in Havana set their watches by it. Nine o\'clock is a good number for baseball: the wheel of the gun carriage is a clock that says so, the shot is a ball, and the smoke spells Juego de Estrellas. The little domed tower at the end of the wall is a garita, a sentry box of the kind that stands on the old forts, and across the water is the dome of the Capitolio.',
    svg: () => { const D = '#0D1830', B = '#1F4FA3', BL = '#5C8AD6', O = '#F08A24', OL = '#FFD25A', R = '#C8322B', S = '#E3C48E', SD = '#B08A52', SL = '#F6E3BC', C = '#FFFAEE', BR = '#4B6B5E', BRL = '#8FB3A0', BRD = '#2C443B', WD = '#8A4A22', WL = '#B9713A';
      const COOP = 'font-family="Cooper Black, Rockwell Extra Bold, DejaVu Serif, serif" font-weight="bold"';
      const tx = (s, x, y, z, fill, len, st, w = 9) => `<text x="${x}" y="${y}" ${COOP} font-size="${z}" fill="${fill}" text-anchor="middle" textLength="${len}" lengthAdjust="spacingAndGlyphs"${st ? ` stroke="${st}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"` : ''}>${s}</text>`;
      const CLOUD = 'M92,190 C52,196 20,166 30,130 C14,98 40,62 76,66 C88,32 136,18 166,38 C192,8 246,8 268,34 C300,8 356,12 374,44 C410,30 450,50 452,86 C486,102 488,150 456,166 C448,192 416,200 394,190 C376,208 344,212 322,200 C300,214 262,214 244,196 C220,212 180,212 164,196 C140,208 110,206 92,190 Z';
      const swirl = ln('M62,150 C50,134 60,118 76,122 M150,62 C160,46 184,46 190,60 M330,44 C346,34 364,44 362,60 M430,142 C444,136 446,120 434,112 M196,190 C208,196 222,192 228,184 M300,188 C314,194 330,190 334,180', BL, 6);
      const BAR = 'M-128,-34 C-140,-20 -140,20 -128,34 L150,24 V-24 Z';
      const barrel = dot(-152, 0, 15, BR, 9, D) + p('M-146,-12 H-128 V12 H-146 Z', BR, 7, D) + p(BAR, BR, 10, D) + clip('ha76b', BAR, f('M-140,-22 L150,-16 V-6 L-140,-8 Z', BRL) + f('M-140,14 L150,10 V40 H-140 Z', BRD)) + ln(BAR, D, 10)
        + [[-92, 37], [-30, 34], [70, 30]].map(([x, h]) => p(`M${x},${-h} h15 V${h} h-15 Z`, BRL, 7, D)).join('') + p('M140,-35 C152,-38 166,-36 172,-28 V28 C166,36 152,38 140,35 Z', BRL, 9, D) + ln('M12,-30 C16,-46 38,-46 42,-30', D, 9);
      const FL = 'M0,-24 L38,-66 L52,-30 L104,-54 L88,-12 L146,0 L88,16 L108,56 L54,34 L36,70 L0,24 Z', FI = 'M0,-14 L32,-34 L44,-14 L78,-24 L66,-2 L104,2 L64,12 L76,32 L44,18 L30,36 L0,14 Z';
      const gun = s => g('translate(178 296) rotate(-20) scale(.9)', s);
      const wheel = (x, y, r) => { const tick = range(12, i => { const a = i * Math.PI / 6; return ln(`M${pol(x, y, r - 13, a)} L${pol(x, y, r - (i % 3 ? 19 : 24), a)}`, i % 3 ? SD : D, i % 3 ? 5 : 7); });
        return dot(x, y, r, WD, 10, D) + dot(x, y, r - 9, C, 5, D) + tick + ln(`M${x},${y} V${y - r + 25}`, D, 7) + ln(`M${x},${y} H${x - r + 34}`, R, 9) + dot(x, y, 8, OL, 5, D); };
      const plain = (x, y, r) => dot(x, y, r, WD, 10, D) + dot(x, y, r - 11, WL, 4, D) + ln(`M${x - r + 14},${y} H${x + r - 14} M${x},${y - r + 14} V${y + r - 14}`, D, 6) + dot(x, y, 8, OL, 5, D);
      const CAR = 'M70,376 V326 H112 V304 H156 V284 H214 L246,312 L282,376 Z';
      const car = p(CAR, WD, 10, D) + clip('ha76c', CAR, ln('M76,350 H290 M118,328 H290', WL, 6)) + ln(CAR, D, 10);
      const GA = 'M388,396 V300 H468 V396 Z', DO = 'M380,300 C380,264 404,250 428,246 C452,250 476,264 476,300 Z';
      const garT = 'translate(438 396) scale(.8) translate(-428 -396)', gar = g(garT, p(GA, S, 10, D) + f('M446,304 H463 V396 H446 Z', SD) + p('M418,380 V340 A12,12 0 0 1 442,340 V380 Z', D, 3, D) + p(DO, S, 10, D) + ln('M396,290 C398,274 408,266 420,262', SL, 6) + ln('M452,266 C462,274 464,284 464,292', SD, 8) + ln('M374,300 H482', D, 24) + ln('M376,300 H480', S, 10) + dot(428, 236, 12, S, 8, D));
      const WALL = 'M18,378 H482 L490,486 H10 Z';
      const wall = p(WALL, S, 11, D) + clip('ha76w', WALL, f('M10,376 H490 V396 H10 Z', SL) + ln('M10,398 H490', SD, 6) + ln('M44,398 V414 M150,398 V412 M250,398 V410 M356,398 V412 M452,398 V414 M30,470 V490 M120,474 V490 M210,474 V490 M306,474 V490 M392,474 V490 M470,470 V490', SD, 5)) + ln(WALL, D, 11);
      const bx = 432, by = 220;
      const ball = g(`translate(${bx} ${by - 6}) rotate(24)`, dot(0, 0, 28, C, 8, D) + ln('M-14,-23 C-4,-10 -4,10 -14,23 M14,-23 C4,-10 4,10 14,23', R, 4) + ln('M-12,-12 l7,-4 M-9,0 h8 M-12,12 l7,4 M12,-12 l-7,-4 M9,0 h-8 M12,12 l-7,4', R, 3));
      const FULL = p(CLOUD, D, 26, D) + p(WALL + CAR, D, 26, D) + g(garT, p(GA + DO + 'M374,300 H482 M428,236 V250', D, 34, D)) + gun(p(BAR + 'M140,-35 H172 V35 H140 Z M-165,-12 H-128 V12 H-165 Z', D, 26, D) + g('translate(168 0) scale(.72)', p(FL, D, 34, D))) + dot(bx, by - 6, 42, D) + f('M92,180 H464 V390 H40 V300 Z', D);
      return box(4, 6, 492, 488) + FULL + f('M112,190 H450 V384 H60 V314 Z', B) + f('M284,384 V352 H312 V336 H328 C328,318 338,308 347,306 V296 H353 V306 C362,308 372,318 372,336 H388 V352 H420 V384 Z', '#173B7D') + ln('M328,336 H372 M312,352 H388 M322,362 V376 M336,362 V376 M350,362 V376 M364,362 V376 M378,362 V376', B, 4) + dot(296, 364, 3, OL) + dot(298, 340, 2.6, OL)
        + gun(g('translate(166 0) scale(.72)', p(FL, O, 12, D) + f(FI, OL))) + p(CLOUD, C, 9, D) + swirl + gun(barrel) + car + gar + wall.replace(/^/, '') + wheel(112, 352, 48) + plain(238, 360, 38) + ball
        + tx('JUEGO DE', 250, 98, 54, B, 262, D, 10) + tx('ESTRELLAS', 250, 162, 66, R, 366, D, 11) + tx('LA HABANA 1976', 250, 453, 46, B, 404, C, 9);
    } };

  return out;
};
