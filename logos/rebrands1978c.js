// The 1978 alternate marks (cap insignia, sleeve patches, mascot heads) of the White Sox, Marseille, Manila, Vienna, Louisville,
// Amarillo and Calgary. Same rules as logos/sixties.js: a different idea each, built on the city's own craft and history, no pinned
// baseball, no banner. `data-edge` marks the outline.
module.exports = ({ SANS }) => {
  const out = {};
  const flip = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const p = (d, fill, w, stroke) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const f = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
  const ln = (d, c, w, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const el = (x, y, rx, ry, fill, w = 0, stroke = 'none') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const n1 = v => v.toFixed(1);
  const at = (x, y, a, k, s) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${k})">${s}</g>`;

  // ---------- Chicago: the Y, knitted ----------
  out['chicago_white_sox_alt_1978.png'] = { colors: ['#0C2340', '#FFFFFF'], about: 'The Y in a circle is Chicago\'s own mark, there on old public buildings for anyone who looks. It is the river: the north and south branches meeting the main one downtown. It was drawn for a newspaper contest in 1892, before the World\'s Fair, and in 1917 the city made it official and let everybody use it. The sleeve patch knits it in stocking stitch, the stitch of a sock, with a striped cuff around the edge and the red six-pointed stars of the city flag.',
    svg: () => { const N = '#0C2340', Nl = '#1C3A62', W = '#FFFFFF', Ws = '#C3CEDA', B = '#41B6E6', Bs = '#1E86B4', R = '#C8102E', Rs = '#8E0A20', K = '#071529';
      const CW = 17, CH = 14, R0 = 192;
      const seg = (px, py, ax, ay, bx, by) => { const t = Math.max(0, Math.min(1, ((px - ax) * (bx - ax) + (py - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2))); return Math.hypot(px - ax - t * (bx - ax), py - ay - t * (by - ay)); };
      const STAR = ['...#...', '..###..', '#######', '.#####.', '#######', '..###..', '...#...'], stars = [[-7, 3], [7, 3], [0, -9]];
      let st = '';
      for (let j = -15; j <= 15; j++) for (let i = -12; i <= 12; i++) { const x = 250 + i * CW, y = 250 + j * CH; if (Math.hypot(x - 250, y - 250) > R0 + 14) continue;
        const d = Math.min(seg(x, y, 250, 262, 250, 500), seg(x, y, 250, 262, 66, 78), seg(x, y, 250, 262, 434, 78));
        let c = d < 12 ? [B, Bs] : d < 37 ? [W, Ws] : [N, Nl];
        for (const [sx, sy] of stars) { const r = STAR[j - sy + 3], q = r && r[i - sx + 3]; if (q === '#') c = [R, Rs]; }
        st += at(x, y, 0, 0.74, `<path d="M0,11 C-11,6 -13,-7 -9.5,-11 C-3,-9 0,0 0,11 C0,0 3,-9 9.5,-11 C13,-7 11,6 0,11 Z" fill="${c[0]}" stroke="${c[1]}" stroke-width="2.4"/>`); }
      // the cuff: ribs running out from the middle, with the stripes of a stocking top
      const rib = range(72, i => at(250, 250, i * 5, 1, [[196, 209, W, Ws], [209, 221, N, Nl], [221, 234, W, Ws]].map(([a, b, c, s]) => `<path d="M-${n1(a * 0.0425)},${-a} L-${n1(b * 0.0425)},${-b} Q0,${-b - 4} ${n1(b * 0.0425)},${-b} L${n1(a * 0.0425)},${-a} Q0,${-a - 4} -${n1(a * 0.0425)},${-a} Z" fill="${c}" stroke="${s}" stroke-width="2"/>`).join('')));
      return `<circle data-edge="" cx="250" cy="250" r="242" fill="${K}" stroke="${K}" stroke-width="10"/>` + `<clipPath id="ch78"><circle cx="250" cy="250" r="${R0}"/></clipPath><circle cx="250" cy="250" r="${R0}" fill="${K}"/><g clip-path="url(#ch78)">${st}</g>` + rib + dot(250, 250, R0 + 1, 'none', 8, K);
    } };

  // ---------- Marseille: the sardine that blocked the port ----------
  out['marseille_corsairs_alt_1978.png'] = { colors: ['#005087', '#ED2024'], about: 'Ask in Marseille for a tall story and you will get the sardine that blocked the port. There is a real ship under it. In May 1780 a French vessel called the Sartine, after the navy minister of the day, ran aground in the narrow mouth of the Old Port and shut it for a time. Change one letter and Sartine is a sardine, and the city has told it that way ever since. On the sleeve patch the fish is stuck fast between the two forts that guard the entrance, Saint-Jean and Saint-Nicolas, in a corsair\'s bandana and with nobody to blame but itself.',
    svg: () => { const B = '#005087', Bd = '#0A2C4A', Bl = '#4F9CCB', R = '#ED2024', Rd = '#A81016', W = '#FFFFFF', S = '#DCE6EC', Sm = '#A9BDCA', K = '#081C30', T = '#E8CF9F', Td = '#B8935A', Tl = '#F6E7C6', G = '#F5B82E';
      const TL = 'M34,148 V124 H56 V138 H76 V124 H98 V138 H118 V124 H140 V166 H130 V420 H26 V166 H34 Z', TR = 'M360,166 V132 H380 V146 H398 V130 H418 V146 H436 V132 H468 V166 L460,178 L476,420 H362 L370,178 Z';
      const FB = 'M250,30 C196,30 158,72 144,140 C130,214 132,330 150,430 H350 C368,330 370,214 356,140 C342,72 304,30 250,30 Z';
      const BND = 'M250,28 C194,28 156,62 144,124 C178,104 212,98 250,98 C288,98 322,104 356,124 C344,62 306,28 250,28 Z', KN1 = 'M348,104 C372,84 404,78 424,86 C414,98 406,104 414,118 C392,122 370,122 350,118 Z', KN2 = 'M346,112 C370,120 390,138 396,164 C380,160 372,162 362,172 C352,152 346,132 340,118 Z';
      const FIN = 'M150,262 C122,226 92,212 58,218 C40,222 34,236 46,242 C30,248 32,264 48,266 C36,276 44,290 60,288 C54,300 68,310 80,304 C104,306 130,304 152,300 Z';
      const TAIL = 'M376,440 C388,410 392,388 388,366 C372,356 352,336 346,312 C372,314 392,326 404,344 C412,324 432,308 462,304 C458,332 440,354 418,366 C416,392 420,414 432,440 Z';
      const SEA = 'M14,396 C40,382 62,382 84,396 C106,410 128,410 150,396 C172,382 194,382 216,396 C238,410 262,410 284,396 C306,382 328,382 350,396 C372,410 394,410 416,396 C438,382 460,382 486,396 C484,438 466,466 430,474 C320,492 180,492 70,474 C34,466 16,438 14,396 Z';
      const sil = (c, w) => [TL, TR, FB, KN1, KN2, TAIL, SEA].map(d => p(d, c, w, c)).join('');
      const stone = (id, d, x0) => p(d, T, 8, K) + clip(id, d, range(12, j => range(4, i => { const x = x0 + i * 38 - (j % 2) * 18, y = 184 + j * 22; return ln(`M${x},${y} h30`, (i * 3 + j) % 4 ? Td : Tl, 3.2); })) + f(`M${x0 + 82},100 h60 v330 h-60 Z`, Td, ' opacity=".4"')) + ln(d, K, 8);
      const slit = (x, y) => p(`M${x - 6},${y + 20} V${y} Q${x},${y - 12} ${x + 6},${y} V${y + 20} Z`, K, 2, K);
      const towers = stone('ma78l', TL, 28) + ln('M30,166 H136', K, 6) + slit(82, 182) + stone('ma78r', TR, 362) + ln('M364,172 H466', K, 6) + slit(418, 188);
      const scales = range(9, j => range(10, i => { const x = 148 + i * 24 + (j % 2) * 12, y = 236 + j * 21; return `<path d="M${x - 12},${y} a12,14 0 0 0 24,0" fill="${(i + j) % 3 ? S : W}" stroke="${Sm}" stroke-width="3.5"/>`; }));
      const spots = [[166, 262, 9], [161, 300, 10], [163, 340, 10], [170, 380, 9]].map(([x, y, r]) => dot(x, y, r, Bd)).join('');
      const half = f('M250,30 C190,30 130,80 130,430 H186 C166,330 168,240 190,190 C200,150 214,120 250,110 Z', B) + f('M186,430 C166,330 168,240 190,190 L202,196 C182,244 180,330 200,430 Z', Bl) + spots;
      const face = flip(ln('M168,216 C186,252 214,266 250,266', Bd, 7) + ln('M176,204 C194,236 218,248 250,248', Bl, 5) + el(205, 160, 35, 38, W, 7, K) + dot(211, 170, 19, G) + dot(214, 172, 13, K) + dot(208, 165, 5, W) + f('M168,150 C172,126 188,116 206,116 C224,116 236,126 240,138 C216,134 190,140 168,150 Z', B) + ln('M168,150 C190,140 216,134 240,139', K, 7))
        + p('M212,228 C226,206 274,206 288,228 C278,236 266,230 250,230 C234,230 222,236 212,228 Z', K, 6, K) + ln('M236,222 q14,-6 28,0', R, 6) + ln('M206,234 q2,-10 8,-12 M294,234 q-2,-10 -8,-12', K, 6);
      const fin = p(FIN, B, 8, K) + ln('M140,266 L62,232 M140,276 L58,256 M142,286 L66,280 M146,294 L88,296', Bl, 5);
      const pat = [[178, 74], [222, 48], [218, 82], [262, 70], [286, 42], [304, 82], [330, 92], [250, 40]].map(([x, y]) => dot(x, y, 6.5, W)).join('');
      return box(4, 6, 492, 486) + sil(Bd, 42) + sil(W, 22) + towers + p(FB, S, 8, K) + clip('ma78f', FB, scales + flip(half)) + ln(FB, K, 8) + face + flip(fin)
        + p(KN2, R, 7, K) + p(KN1, R, 7, K) + ln('M360,106 L396,96 M356,126 L372,144', Rd, 5) + p(BND, R, 8, K) + clip('ma78b', BND, f('M320,20 C350,60 350,100 356,130 L300,110 C320,80 316,50 300,20 Z', Rd) + pat) + ln(BND, K, 8)
        + p('M144,176 a15,17 0 1 0 6,30', 'none', 11, K) + p('M144,176 a15,17 0 1 0 6,30', 'none', 5, G)
        + p(TAIL, B, 8, K) + ln('M396,356 C384,344 370,334 362,324 M410,356 C420,342 434,328 446,318 M403,366 V392', Bl, 5) + p(SEA, B, 8, K) + clip('ma78s', SEA, range(3, j => ln('M-10,' + (424 + j * 22) + range(8, () => ` q22,${j % 2 ? 12 : -12} 44,0 t44,0`), j % 2 ? W : Bl, 6))) + ln('M14,396 C40,382 62,382 84,396 C106,410 128,410 150,396 C172,382 194,382 216,396 C238,410 262,410 284,396 C306,382 328,382 350,396 C372,410 394,410 416,396 C438,382 460,382 486,396', W, 7) + ln(SEA, K, 8);
    } };

  // ---------- Manila: the jeepney ----------
  out['manila_typhoons_alt_1978.png'] = { colors: ['#32939C', '#1E1E9E'], about: 'The jeepney is how Manila gets about. The first were army jeeps the Americans left behind after the war, stretched to carry passengers, and drivers have painted and chromed them ever since until no two match, horses on the hood included. This one has a typhoon on its nose and its horns up. Horns meant something that year. Ferdinand Marcos had ruled by martial law since September 1972, shutting newspapers and jailing his opponents without trial. On the night of 6 April 1978, before the first national election he had allowed since, people all over Manila leaned on their car horns and made all the noise they could in protest. The next day\'s count gave the opposition none of the capital\'s 21 seats, and some of its leaders were arrested when they marched. Martial law was lifted on paper in 1981. Marcos was driven out in February 1986.',
    svg: () => { const T = '#32939C', Tl = '#7FD0D2', I = '#1E1E9E', K = '#0B0B36', W = '#FFFFFF', S = '#E3E9EE', Sm = '#A8B6C2', Sd = '#66788A', Y = '#FFC72C', R = '#E03A2F';
      const ROOF = 'M92,96 C92,72 108,62 130,60 H370 C392,62 408,72 408,96 L414,128 H86 Z', CAB = 'M96,124 H404 L418,266 H82 Z', HOOD = 'M126,256 C130,226 160,214 196,210 H304 C340,214 370,226 374,256 L380,392 H120 Z', FEN = 'M130,270 C86,262 44,282 34,330 L30,392 H130 Z', BUM = 'M24,384 H476 C484,384 488,392 486,402 L482,420 C480,428 474,430 466,430 H34 C26,430 20,428 18,420 L14,402 C12,392 16,384 24,384 Z', WH = 'M44,424 H118 V462 C118,474 112,480 102,480 H60 C50,480 44,474 44,462 Z', SGN = 'M150,20 H350 V70 H150 Z';
      const HRN = 'M-60,-6 H-10 C10,-8 30,-20 44,-34 C56,-14 56,14 44,34 C30,20 10,8 -10,6 H-60 Z';
      const horn = s => flip(at(122, 40, 196, 0.98, s));
      const sil = (c, w) => [ROOF, CAB, HOOD, BUM, SGN].map(d => p(d, c, w, c)).join('') + flip(p(FEN, c, w, c) + p(WH, c, w, c)) + horn(p(HRN, c, w, c));
      const horse = p('M12,-56 C-6,-62 -14,-40 -6,-22 C0,-32 4,-42 14,-44 Z', S, 6, K) + p('M8,0 L16,-26 C6,-34 4,-52 16,-62 C26,-72 38,-72 46,-82 C50,-92 56,-102 68,-106 L72,-116 L80,-106 C90,-102 98,-92 102,-84 L95,-75 L82,-79 C80,-70 78,-62 74,-54 L94,-62 L100,-48 L91,-45 L87,-51 L70,-40 C62,-34 54,-32 48,-30 C46,-20 52,-12 48,0 H36 C36,-12 30,-18 29,-24 L22,0 Z', S, 6, K) + ln('M50,-78 C54,-90 60,-96 68,-100', Sd, 5) + dot(82, -93, 3.4, K);
      const lamp = (x, y, r) => dot(x, y, r, S, 7, K) + dot(x, y, r - 8, '#FFF3C4', 4, Sd) + ln(`M${x - r * 0.4},${y - r * 0.3} q${r * 0.3},-${r * 0.3} ${r * 0.6},-${r * 0.2}`, W, 5);
      const front = p(CAB, T, 8, K)
        // windscreen, two panes, a fringe along the top
        + p('M112,136 H243 V204 H106 Z', '#1A2750', 7, K) + p('M257,136 H388 L394,204 H257 Z', '#1A2750', 7, K) + f('M150,204 L190,136 H214 L174,204 Z M300,204 L340,136 H352 L312,204 Z', '#3E5690') + range(12, i => i === 5 || i === 6 ? '' : p(`M${113 + i * 23.2},139 h20 l-10,19 Z`, i % 3 === 0 ? R : i % 3 === 1 ? Y : Tl, 2.5, K));
      const sign = p(SGN, I, 8, K) + p('M160,30 H340 V60 H160 Z', 'none', 3, Y) + `<text x="250" y="56" ${SANS} font-size="28" fill="${W}" text-anchor="middle" textLength="160" lengthAdjust="spacingAndGlyphs">MAYNILA</text>`;
      const roof = p(ROOF, I, 8, K) + clip('mn78r', ROOF, range(9, i => f(`M${72 + i * 40},128 l20,-34 l20,34 Z`, [Y, Tl, R][i % 3])) + ln('M80,92 H420', S, 6)) + ln(ROOF, K, 8);
      const fender = p(WH, '#24242C', 7, K) + ln('M50,440 H112 M50,456 H112', '#5A5A66', 5) + p(FEN, T, 8, K) + clip('mn78f', FEN, f('M30,300 C60,262 110,262 140,276 L140,292 C100,280 66,290 48,392 H24 Z', Tl) + range(4, i => at(50 + i * 21, 380, 0, 1, f('M0,8 C-9,0 -8,-16 0,-24 C8,-16 9,0 0,8 Z', i % 2 ? Y : R)))) + ln(FEN, K, 8) + lamp(84, 322, 31);
      const typh = at(250, 290, 0, 0.86, `<g transform="scale(-1 1)">` + range(2, i => at(0, 0, i * 180, 1, p('M10,-54 C-34,-58 -60,-26 -56,8 C-84,-14 -88,-52 -64,-80 C-112,-54 -114,14 -72,46 C-50,62 -30,62 -10,56 Z', Tl, 8, K))) + dot(0, 0, 54, T, 8, K) + ln('M-37,-10 C-32,-34 -8,-42 14,-36 M37,10 C32,34 8,42 -14,36 M-20,-4 C-16,-18 0,-24 12,-18 M20,4 C16,18 0,24 -12,18', W, 7) + dot(0, 0, 9, K) + '</g>');
      const hood = p(HOOD, I, 8, K) + clip('mn78h', HOOD, f('M120,256 C130,232 160,222 196,218 H304 C340,222 370,232 380,256 V244 L340,205 H160 Z', '#4A4AD0') + ln('M134,392 L138,262 M366,392 L362,262', Y, 6)) + ln(HOOD, K, 8)
        + p('M158,358 H342 L336,384 H164 Z', S, 6, K) + range(11, i => ln(`M${176 + i * 14.8},364 V380`, Sd, 5)) + typh;
      const star = (x, y, r) => `M${Array.from({ length: 10 }, (_, i) => `${n1(x + (i % 2 ? r * 0.42 : r) * Math.sin(i * Math.PI / 5))},${n1(y - (i % 2 ? r * 0.42 : r) * Math.cos(i * Math.PI / 5))}`).join(' L')} Z`;
      const bump = p(BUM, S, 8, K) + ln('M30,394 H470', W, 6) + ln('M30,420 H470', Sm, 6) + p('M200,388 H300 V426 H200 Z', Y, 5, K) + `<text x="250" y="416" ${SANS} font-size="25" fill="${K}" text-anchor="middle" textLength="82" lengthAdjust="spacingAndGlyphs">BAGYO</text>` + [70, 130, 370, 430].map(x => p(star(x, 407, 13), R, 3.5, K)).join('');
      return box(-4, -22, 508, 526) + sil(K, 48) + sil(Tl, 34) + sil(W, 20) + horn(p(HRN, Y, 7, K) + el(46, 0, 8, 34, '#C98A00', 6, K) + ln('M-50,-1 H-6', W, 4)) + front + roof + sign + flip(fender) + hood + flip(at(212, 222, 0, 0.74, `<g transform="scale(-1 1)">${horse}</g>`)) + bump;
    } };

  // ---------- Vienna: two chairs on a café table ----------
  out['vienna_emperors_alt_1978.png'] = { colors: ['#FFE300', '#203468'], about: 'Michael Thonet\'s No. 14, a chair of steam-bent beech with a caned seat, came out in 1859 and has been the chair of the Viennese coffeehouse since. When the café closes the waiter turns the chairs up on the tables to sweep the floor. Two of them, side by side with their backs hanging down, make a W, for Wien and for the Waltz. The squares around the edge are a habit of Vienna\'s designers of the early 1900s, above all Josef Hoffmann, whose nickname was Quadratl, Little Square.',
    svg: () => { const Y = '#FFE300', Yd = '#C99A00', N = '#203468', Nd = '#12204A', Nl = '#34508F', W = '#FFFFFF', M = '#E3E8F0', Md = '#A9B4C8';
      const q = 23, sq = range(20, i => range(20, j => (i < 2 || i > 17 || j < 2 || j > 17) ? `<rect x="${20 + i * q}" y="${20 + j * q}" width="${q + 0.4}" height="${q + 0.4}" fill="${(i + j) % 2 ? N : W}"/>` : ''));
      // bent beech: a dark edge, then the wood
      const wood = (d, w, c = Y) => ln(d, Nd, w + 12) + ln(d, c, w);
      const G = '#E3B100', chair = (x, id) => { const seat = `M${x - 78},196 a78,29 0 0 1 156,0 a78,29 0 0 1 -156,0 Z`, hoop = `M${x - 50},134 a50,13 0 0 1 100,0 a50,13 0 0 1 -100,0`;
        return wood(`M${x - 40},186 C${x - 42},150 ${x - 46},124 ${x - 52},92 M${x + 40},186 C${x + 42},150 ${x + 46},124 ${x + 52},92`, 8, Yd)
          + ln(hoop, Nd, 17) + ln(hoop, Yd, 7)
          + p(seat, Nd, 28, Nd) + p(seat, '#FFF3C2', 15, G) + clip(id, seat, range(20, i => ln(`M${x - 110 + i * 11},162 l48,68 M${x - 62 + i * 11},162 l-48,68`, Yd, 2.8))) + ln(seat, Nd, 3)
          + wood(`M${x - 34},222 C${x - 34},262 ${x - 32},290 ${x - 24},318 C${x - 14},348 ${x + 14},348 ${x + 24},318 C${x + 32},290 ${x + 34},262 ${x + 34},222`, 8, G)
          + wood(`M${x - 80},86 C${x - 74},130 ${x - 70},170 ${x - 68},212 C${x - 66},270 ${x - 58},318 ${x - 42},362 C${x - 26},408 ${x + 26},408 ${x + 42},362 C${x + 58},318 ${x + 66},270 ${x + 68},212 C${x + 70},170 ${x + 74},130 ${x + 80},86`, 19)
          + ln(`M${x - 71},226 C${x - 68},278 ${x - 60},322 ${x - 45},364 C${x - 40},376 ${x - 34},382 ${x - 26},386`, '#FFF9C4', 5); };
      const TOP = 'M80,226 a170,44 0 0 1 340,0 v20 a170,44 0 0 1 -340,0 Z';
      return `<rect data-edge="" x="20" y="20" width="460" height="460" rx="6" fill="${N}" stroke="${Nd}" stroke-width="20"/>` + sq + `<rect x="66" y="66" width="368" height="368" fill="${N}" stroke="${Nd}" stroke-width="8"/>` + `<rect x="74" y="74" width="352" height="352" fill="none" stroke="${Y}" stroke-width="3"/>`
        + clip('vi78t', 'M78,78 H422 V422 H78 Z', f('M236,250 H264 V380 C264,400 300,410 330,424 H170 C200,410 236,400 236,380 Z', Nl) + p(TOP, Md, 6, Nd) + el(250, 226, 167, 41, W) + ln('M120,246 q30,-10 60,2 t70,0 M280,254 q30,-12 60,-2 t40,-12 M236,224 l14,14 l16,-8', Md, 3.5))
        + `<g transform="translate(250 256) scale(.93) translate(-250 -242)">${chair(166, 'vi78a') + chair(334, 'vi78b')}</g>`;
    } };

  // ---------- Louisville: the stoneware jug ----------
  out['louisville_sluggers_alt_1978.png'] = { colors: ['#4A2412', '#E3B565', '#1A347E'], about: 'Louisville has made stoneware since Jacob Lewis opened a pottery there in 1815, and jugs were what the whiskey trade wanted. American potters painted theirs in cobalt, a blue that comes through the salt glaze of the kiln, with quick flowers and birds. This jug has an L for the city, with a cardinal, the bird of Kentucky, sitting on its foot. The stopper is a bat.',
    svg: () => { const D = '#4A2412', Dm = '#7A4322', G = '#E3B565', Gl = '#F5DCA4', Gd = '#B98639', B = '#1A347E', Bl = '#4A67B8', C = '#FFF6E2', K = '#24100A';
      const BODY = 'M214,122 C212,146 196,156 168,168 C104,196 72,250 74,318 C76,378 98,428 122,470 C126,480 134,484 146,484 H354 C366,484 374,480 378,470 C402,428 424,378 426,318 C428,250 396,196 332,168 C304,156 288,146 286,122 Z', LIP = 'M206,92 H294 C304,92 306,122 294,124 H206 C194,122 196,92 206,92 Z', HO = 'M292,132 C330,84 404,96 408,156 C410,190 398,214 384,236';
      const BAT = 'M222,96 C228,70 234,40 236,-2 H264 C266,40 272,70 278,96 Z', KNOB = 'M222,-24 H278 C290,-24 290,-2 278,-2 H222 C210,-2 210,-24 222,-24 Z';
      const bt = s => at(250, 96, 7, 1, `<g transform="translate(-250 -96)">${s}</g>`);
      const sil = (c, w) => p(BODY, c, w, c) + p(LIP, c, w, c) + ln(HO, c, w + 26) + bt(p(BAT, c, w, c) + p(KNOB, c, w, c));
      const peel = (() => { let s = 7, o = ''; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 190; i++) o += dot(n1(80 + r() * 340), n1(170 + r() * 310), n1(1.4 + r() * 1.6), r() > 0.5 ? Gd : Gl); return o; })();
      // cobalt: fat strokes that swell and thin as the brush is pressed and lifted
      const leaf = (x, y, a, k) => at(x, y, a, k, f('M0,0 C-15,-12 -17,-38 0,-60 C15,-38 13,-12 0,0 Z', B) + ln('M0,-8 C-3,-22 -2,-34 0,-46', Bl, 3.5));
      const L = 'M196,226 C176,220 158,232 160,250 C161,262 178,264 182,252 C188,262 186,300 178,350 C174,378 168,396 150,410 C142,418 148,432 162,430 C196,424 220,414 254,424 C290,436 330,434 348,404 C354,392 346,384 338,392 C314,414 280,396 244,392 C226,390 214,394 206,398 C218,358 222,300 226,262 C230,236 220,220 196,226 Z';
      const BIRD = 'M262,384 C246,374 238,352 244,330 C248,312 262,300 274,292 C272,276 274,264 284,252 L290,226 C304,234 314,246 318,260 L336,272 L318,280 C318,296 312,306 310,318 C312,340 304,362 288,376 C282,382 272,386 262,384 Z';
      const TAIL = 'M250,350 C234,366 226,378 228,398 L244,392 L254,404 C258,388 266,376 272,366 Z';
      const bird = p(TAIL, B, 5, G) + p(BIRD, B, 6, G) + p('M254,350 C252,326 268,308 292,314 C300,336 286,358 262,368 Z', Bl, 0, 'none') + ln('M262,346 C268,334 276,328 286,326 M266,356 C274,346 282,340 290,338', B, 4.5) + dot(301, 262, 5, G) + ln('M318,262 L314,276', G, 4) + ln('M276,382 v16 M288,376 v20', B, 6);
      return box(38, -52, 424, 564) + sil(K, 46) + sil(C, 30) + sil(K, 12)
        + bt(p(BAT, G, 8, K) + f('M240,2 H250 C248,40 244,70 240,92 H228 C236,60 240,30 240,2 Z', Gl) + ln('M260,14 C262,44 266,68 270,88', Gd, 4) + p(KNOB, G, 8, K) + ln('M224,-16 H262', Gl, 6))
        + ln(HO, K, 42) + ln(HO, Dm, 27) + ln('M306,122 C340,94 388,102 394,150', Gd, 7)
        + p(BODY, G, 9, K) + clip('lv78b', BODY, peel + f('M60,100 H440 V196 C400,176 380,214 350,196 C320,180 300,214 268,200 C236,186 214,216 184,200 C152,184 130,218 60,206 Z', D) + f('M96,206 C110,186 150,168 190,158 L196,170 C160,182 126,196 112,216 Z', Dm) + f('M352,200 C420,260 410,400 352,490 H440 V180 Z', Gd, ' opacity=".55"') + ln('M90,300 C88,350 96,384 106,408', Gl, 10) + ln('M110,462 H390 M104,450 H396', Gd, 4)) + ln(BODY, K, 9)
        + p(LIP, D, 8, K) + ln('M212,102 H270', Dm, 6)
        + ln('M212,246 C240,238 256,232 268,226 M330,412 C350,392 364,372 368,344 M172,300 C150,296 134,306 124,320', B, 7) + leaf(262, 232, 64, 0.62) + leaf(244, 238, 20, 0.55) + leaf(367, 354, 12, 0.85) + leaf(362, 366, 58, 0.7) + leaf(358, 372, -34, 0.75) + leaf(134, 310, -128, 0.75) + leaf(144, 300, -50, 0.75) + leaf(152, 300, 186, 0.62)
        + p(L, B, 0, 'none') + ln('M198,246 C202,280 196,330 186,372', Bl, 6) + ln('M226,406 C260,404 290,420 320,414', Bl, 5) + bird;
    } };

  // ---------- Amarillo: Armadillo Ranch ----------
  out['amarillo_armadillos_alt_1978.png'] = { colors: ['#F2C230', '#6B3A1E'], about: 'In June 1974 a group of artists called Ant Farm took ten old Cadillacs out to Stanley Marsh 3\'s wheat field near Amarillo and buried them nose down in a row, tailfins to the sky. They called it Cadillac Ranch. An armadillo does the same thing for nothing: it lives by its nose, digging in the dirt for grubs. The sleeve patch plants three of them in the wheat, all leaning the same way.',
    svg: () => { const Y = '#F2C230', Yl = '#FFE58A', O = '#E8862A', B = '#6B3A1E', Bm = '#96603A', Bl = '#C99566', P = '#E3A98A', C = '#FFF6DF', K = '#22100A';
      const SH = 'M-46,4 C-60,-50 -60,-128 -38,-170 C-22,-198 22,-198 38,-170 C60,-128 60,-50 46,4 Z', TA = 'M-15,-184 C-16,-222 -10,-252 6,-284 C12,-296 24,-292 21,-280 C14,-250 14,-218 15,-184 Z';
      const HL = 'M40,-150 C58,-158 72,-150 76,-134 L84,-160 C82,-172 88,-184 96,-180 C108,-184 114,-174 108,-164 L96,-118 C90,-100 70,-98 52,-108 Z';
      const A = [[108, 372], [246, 378], [384, 372]], AN = 13;
      const each = g => A.map(([x, y], i) => at(x, y, AN, 1, g(i))).join('');
      const band = range(9, j => { const y = -44 - j * 10.5; return p(`M-70,${y + 8} Q0,${y - 8} 70,${y + 8} V${y - 3} Q0,${y - 19} -70,${y - 3} Z`, j % 2 ? B : Bm, 2.6, K); });
      const scute = (y0, n) => range(n, j => range(9, i => el(-64 + i * 16 + (j % 2) * 8, y0 - j * 11.5, 6, 4.4, Bl)));
      const leg = p(HL, P, 7, K) + ln('M87,-170 V-184 M97,-172 V-188 M106,-168 L112,-180', K, 5) + ln('M58,-138 q10,2 12,14', B, 4);
      const dillo = i => leg + `<g transform="scale(-1 1)">${leg}</g>` + p(TA, Bm, 7, K) + clip('am78t' + i, TA, range(9, j => ln(`M-40,${-196 - j * 10} q40,-8 80,0`, K, 3.4))) + ln(TA, K, 7)
        + p(SH, B, 8, K) + clip('am78s' + i, SH, scute(-146, 5) + scute(-2, 4) + band + f('M30,20 C44,-50 46,-130 20,-200 H70 V20 Z', K, ' opacity=".28"') + ln('M-38,-10 C-48,-60 -46,-126 -30,-160', Bl, 6)) + ln(SH, K, 8);
      const SUN = 'M44,356 C44,238 134,150 250,150 C366,150 456,238 456,356 Z', GR = 'M20,352 C90,336 170,346 250,342 C330,346 410,336 480,352 C488,360 488,372 484,384 L462,440 C456,454 446,460 432,462 C310,474 190,474 68,462 C54,460 44,454 38,440 L16,384 C12,372 12,360 20,352 Z';
      const sil = (c, w) => p(SUN, c, w, c) + p(GR, c, w, c) + each(() => [[SH, TA, HL].map(d => p(d, c, w, c)).join('') + `<g transform="scale(-1 1)">${p(HL, c, w, c)}</g>`].join(''));
      const mound = (x, y) => p(`M${x - 74},${y + 16} C${x - 62},${y - 8} ${x - 44},${y - 4} ${x - 36},${y - 14} C${x - 20},${y - 24} ${x - 8},${y - 10} ${x + 8},${y - 16} C${x + 28},${y - 24} ${x + 40},${y - 4} ${x + 54},${y - 6} C${x + 66},${y - 4} ${x + 74},${y + 4} ${x + 80},${y + 16} Z`, B, 7, K) + dot(x - 30, y + 2, 5, Bm) + dot(x + 6, y - 2, 6, Bm) + dot(x + 40, y + 6, 5, Bm);
      return box(-14, 50, 562, 438) + sil(B, 42) + sil(C, 22) + p(SUN, Y, 8, K) + clip('am78u', SUN, f('M20,300 H480 V360 H20 Z', O) + f('M20,262 H480 V280 H20 Z', O, ' opacity=".75"') + f('M20,232 H480 V242 H20 Z', O, ' opacity=".6"') + f('M20,204 H480 V209 H20 Z', O, ' opacity=".5"')) + ln(SUN, K, 8)
        + p(GR, Y, 8, K) + clip('am78g', GR, range(15, i => f(`M${250 + (i - 7) * 26 - 4},336 L${250 + (i - 7) * 52 - 13},480 h26 L${250 + (i - 7) * 26 + 4},336 Z`, O)) + range(2, j => range(15, i => ln(`M${250 + (i - 7) * (38 + j * 6)},${424 + j * 24} l-7,-11 m7,11 l7,-11 m-7,11 v-15`, Yl, 4)))) + ln(GR, K, 8) + each(dillo) + A.map(([x, y]) => mound(x, y)).join('');
    } };

  // ---------- Calgary: the bronc in the white hat ----------
  out['calgary_broncs_alt_1978.png'] = { colors: ['#A6192E', '#C69C6D'], about: 'Calgary gives its guests a white cowboy hat. Smithbilt Hats made the first ones for the Stampede in 1946, football fans wore 250 of them to the Grey Cup in Toronto in 1948, and Mayor Don Mackay began handing them to visitors soon after. This one was a rider\'s. The horse on the 1977 badge has got rid of him, and in the cap insignia it has kept the hat.',
    svg: () => { const R = '#A6192E', Rd = '#6E0D1C', T = '#C69C6D', H = '#7A4526', Hd = '#4E2612', Hl = '#A8683C', K = '#210C0C', W = '#FFFFFF', S = '#E6E0D6', Sd = '#B9AE9F', C = '#FFF6E6', M = '#2E1410', Ml = '#5C2A1C';
      const HEAD = 'M262,150 C234,170 214,204 192,246 C170,286 126,310 98,340 C70,370 70,408 94,422 C114,432 138,424 156,410 C170,400 184,396 198,392 C216,414 246,428 280,424 C306,420 324,408 336,392 C338,424 326,452 300,480 C350,492 404,488 446,470 C470,390 452,270 402,196 C372,152 312,130 262,150 Z';
      const JAW = 'M206,376 C176,404 150,424 126,440 C112,452 120,476 142,478 C182,478 224,456 262,424 Z';
      const MAN = 'M352,136 C392,132 432,140 474,120 C470,146 458,162 440,170 C466,174 484,172 500,162 C496,194 478,214 456,220 C474,230 490,230 504,224 C500,256 484,276 462,282 C478,292 490,294 502,290 C496,322 482,338 464,344 C476,354 486,356 496,354 C490,388 474,408 450,416 L446,472 C424,478 410,480 396,480 C424,390 410,280 372,220 C356,194 346,166 352,136 Z';
      const EAR = 'M330,120 C324,82 340,52 366,30 C384,54 390,92 372,130 Z';
      const CR = 'M-96,34 C-104,-24 -92,-92 -64,-116 C-40,-134 -18,-108 4,-108 C28,-108 44,-132 68,-114 C94,-94 102,-24 98,34 Z', BR = 'M-190,-26 C-160,8 -96,26 0,26 C96,26 164,4 192,-34 C204,4 172,54 108,66 C40,78 -46,78 -110,64 C-172,50 -206,10 -190,-26 Z', HT = s => at(272, 124, -9, 0.98, s);
      const sil = (c, w) => [HEAD, JAW, MAN, EAR].map(d => p(d, c, w, c)).join('') + HT(p(CR, c, w, c) + p(BR, c, w, c));
      const hat = p(CR, W, 8, K) + clip('cg78c', CR, f('M30,-140 C60,-60 50,0 40,40 H110 V-140 Z', S) + ln('M-30,-104 C-26,-80 -14,-64 4,-60 C22,-64 34,-80 40,-104', Sd, 7) + f('M-110,-6 C-40,14 40,14 110,-8 V40 H-110 Z', R) + ln('M-110,-6 C-40,14 40,14 110,-8', K, 6)) + ln(CR, K, 8)
        + p(BR, W, 8, K) + clip('cg78h', BR, f('M-200,20 C-120,58 120,58 200,10 V90 H-200 Z', S)) + ln('M-176,0 C-120,38 120,38 178,-6', Sd, 5) + ln(BR, K, 8);
      const strands = ln('M372,152 C410,156 436,154 456,142 M392,196 C424,204 452,202 476,190 M412,246 C440,254 462,254 484,246 M424,306 C446,316 462,316 480,312 M428,368 C446,376 460,378 474,374 M420,430 C430,436 436,438 442,438', Ml, 8);
      const face = p(JAW, H, 8, K) + p('M200,384 C178,404 158,418 140,430 L150,444 C186,440 220,424 244,408 Z', '#C2475A', 5, K) + p('M126,440 C130,430 142,424 152,422 L158,436 C150,444 140,452 128,454 Z', C, 4.5, K) + ln('M142,428 L146,446', K, 3.5)
        + p(HEAD, H, 8, K) + clip('cg78f', HEAD, f('M400,190 C440,280 440,390 396,490 H480 V190 Z', Hd) + f('M336,392 C300,440 240,436 196,392 C230,404 290,404 322,340 C340,360 344,380 336,392 Z', Hd) + f('M240,164 C216,196 196,238 178,262 C152,292 120,310 96,342 L112,350 C140,326 170,306 194,276 C218,244 232,206 258,176 Z', Hl) + f('M64,372 C76,344 110,346 138,362 C160,376 164,400 150,430 H60 Z', T) + ln('M286,250 C326,268 344,310 330,356', Hd, 7) + ln('M350,420 C370,370 372,320 356,280', Hd, 7)) + ln(HEAD, K, 8)
        + p('M96,372 C98,354 118,350 126,360 C130,372 114,386 96,372 Z', K, 3, K) + ln('M198,392 C204,384 206,376 204,366', K, 7) + p('M112,424 L118,408 L132,406 L134,422 Z M134,420 L136,404 L150,400 L154,410 Z', C, 4.5, K)
        + p('M206,240 C222,216 252,212 270,232 C258,254 226,260 206,240 Z', W, 7, K) + dot(234, 236, 12.5, K) + dot(230, 232, 4, W) + ln('M202,222 C222,200 256,196 280,216', K, 10) + ln('M212,268 C228,274 246,272 258,264', Hd, 6);
      const FL = 'M262,176 C250,190 246,204 230,212 C238,190 228,184 212,190 C222,174 236,160 252,154 L320,150 C318,176 304,190 288,206 C290,188 278,176 262,176 Z';
      return box(18, -38, 524, 556) + sil(Rd, 46) + sil(C, 26) + p(MAN, M, 8, K) + strands + face + p(EAR, H, 8, K) + f('M344,116 C342,88 350,66 364,52 C374,72 376,94 364,118 Z', Hd) + p(FL, M, 7, K) + HT(hat);
    } };

  return out;
};
