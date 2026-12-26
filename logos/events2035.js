// Drawn ahead: the 2035 and 2036 All-Star Games (Perth and Culiacán) and the 2032 World Baseball Classic in Liverpool. The World
// Series of those years are in series.js. `data-edge` marks what the renderer trims to.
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
  const rg = (id, stops, at = 'cx=".38" cy=".28" r=".85"') => `<radialGradient id="${id}" ${at}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</radialGradient>`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const fit = w => ` textLength="${w}" lengthAdjust="spacingAndGlyphs"`;
  const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${n1(x)}" y="${n1(y)}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
  const sil = (f, k, q = [50, 34, 14]) => f(k, q[0]) + f('#FFFFFF', q[1]) + f(k, q[2]);
  // ---------- Perth: the quokka in the photograph ----------
  out['allstar_2035.png'] = { colors: ['#1B9CC9', '#A66A36', '#F26A21', '#FFFBEF'],
    about: "Perth hosts the 2035 All-Star Game for the first time, and somebody has got into the picture. The quokka is a small wallaby about the size of a cat, and there are more of them on Rottnest Island, a ferry ride from the city, than anywhere else. Willem de Vlamingh saw them there in 1696, took them for giant rats and named the island Rats' Nest. The Noongar name is Wadjemup. The animal is not really smiling, its face is just made that way, but in the 2010s people began to lie down on the ground to be photographed next to it. The rules are to let it come to you, and no touching and no feeding.",
    svg: () => { const K = '#1C1420', B = '#A66A36', BL = '#D39A5C', BH = '#F0C68C', BD = '#6B3D1D', F = '#F6DBAE', S = '#1B9CC9', SL = '#8FE3F2', SD = '#0C5F8C', O = '#F26A21', OL = '#FFB04A', OD = '#B53A0C', C = '#FFFBEF', CD = '#E6DCC4', PK = '#F08C92', FN = 'Berlin Sans FB" font-weight="700', F2 = 'Forte';
      const FRAME = 'M40,8 H460 C472,8 480,16 480,28 V532 C480,544 472,552 460,552 H40 C28,552 20,544 20,532 V28 C20,16 28,8 40,8 Z', WIN = 'M50,40 H450 V384 H50 Z';
      const HEAD = 'M250,-32 C318,-34 372,-2 392,56 C404,92 414,122 424,158 C438,214 396,268 330,284 C304,292 276,296 250,296 C224,296 196,292 170,284 C104,268 62,214 76,158 C86,122 96,92 108,56 C128,-2 182,-34 250,-32 Z';
      const EAR = 'M122,62 C78,44 52,4 62,-38 C72,-74 118,-82 152,-58 C176,-40 188,-20 192,2 Z', EARI = 'M130,34 C100,20 80,-4 84,-32 C92,-54 120,-54 140,-38 C156,-26 164,-12 168,2 Z';
      const BODY = 'M120,250 C80,300 62,350 56,420 H444 C438,350 420,300 380,250 Z';
      const PAW = 'M-34,-70 C-40,-30 -46,-6 -46,14 C-46,40 -28,50 0,50 C28,50 46,40 46,14 C46,-6 40,-30 34,-70 Z';
      const PW = [[132, 366, 7], [368, 366, -7]];
      const mir = s => g('translate(500 0) scale(-1 1)', s), both = s => s + mir(s);
      const all = (c, w) => p(FRAME, c, w, c) + p(HEAD, c, w, c) + both(p(EAR, c, w, c));
      const cap = (y, z, w, t, fam, f, k) => { const q = (c, e = '', dy = 0) => text(250, y + dy, z, c, fam, t, fit(w) + e); return k ? q(K, halo(K, k), 3) + q(K, halo(K, k)) + q(f) : q(f); };
      return `<defs>${rg('as35b', [[0, BL], [.55, B], [1, BD]], 'cx=".5" cy=".22" r=".85"')}${lin('as35s', [[0, S], [.55, SL], [.56, '#0E86B4'], [1, '#3FD0C9']])}${lin('as35o', [[0, OL], [.5, O], [1, OD]])}${rg('as35f', [[0, '#FFF3D6'], [.6, F], [1, BH]], 'cx=".5" cy=".3" r=".8"')}${lin('as35c', [[0, '#FFFFFF'], [1, C]])}</defs>` + g('rotate(-4 250 280)', sil(all, K),
        p(FRAME, 'url(#as35c)', 10, K) + ln('M34,536 H466', CD, 8) + p(WIN, 'url(#as35s)', 8, K)
        + clip('as35w', WIN, dot(88, 84, 22, '#FFF6C8') + ln('M54,250 q18,-9 36,0 t36,0 M380,262 q18,-9 36,0 t36,0 M52,282 q16,-8 32,0', '#FFFFFF', 5) + p('M40,330 Q250,300 460,330 V400 H40 Z', '#F7E3AE', 0)
          + p(BODY, 'url(#as35b)', 9, K) + p('M190,280 C170,320 166,360 166,400 H334 C334,360 330,320 310,280 Z', 'url(#as35f)') + ln('M96,330 l-10,26 M118,318 l-8,24 M404,330 l10,26 M382,318 l8,24', BD, 6)) + p(WIN, 'none', 8, K)
        + both(p(EAR, 'url(#as35b)', 10, K) + p(EARI, PK, 0) + p('M130,34 C114,14 108,-12 114,-47 C126,-46 136,-41 144,-34 C156,-26 164,-12 168,2 Z', '#C95F6C'))
        + p(HEAD, 'url(#as35b)', 10, K) + clip('as35h', HEAD, p('M250,96 C286,96 300,126 330,150 C372,166 396,196 384,232 C366,280 306,300 250,300 C194,300 134,280 116,232 C104,196 128,166 170,150 C200,126 214,96 250,96 Z', 'url(#as35f)')
          + ln('M250,-20 V30 M226,-16 V20 M274,-16 V20 M200,-6 L204,22 M300,-6 L296,22', BD, 6) + both(ln('M92,140 L112,146 M86,166 L106,168 M88,192 L106,188 ', BD, 6) + ln('M140,20 Q170,-8 208,-14', BH, 8)))
        + both(`<ellipse cx="158" cy="106" rx="31" ry="35" fill="${K}"/>` + dot(148, 93, 11, '#FFFFFF') + dot(168, 120, 5, BL) + ln('M118,82 Q138,52 178,60', BD, 7))
        + p('M212,140 C214,118 234,112 250,112 C266,112 286,118 288,140 C288,160 266,174 250,176 C234,174 212,160 212,140 Z', K) + ln('M228,130 Q238,122 252,122', '#8C7C88', 6)
        + p('M166,196 Q208,216 250,198 Q292,216 334,196 C330,246 292,268 250,268 C208,268 170,246 166,196 Z', '#7A1E2B', 8, K) + clip('as35m', 'M166,196 Q208,216 250,198 Q292,216 334,196 C330,246 292,268 250,268 C208,268 170,246 166,196 Z', `<ellipse cx="250" cy="262" rx="48" ry="26" fill="${PK}"/>` + p('M226,196 H249 V226 H230 Z M251,196 H274 L270,226 H251 Z', '#FFFFFF', 4, K)) + ln('M250,174 V198 M152,190 Q160,200 170,197 M348,190 Q340,200 330,197', K, 8)
        + both(ln('M178,186 L116,176 M176,196 L112,200', K, 3.5) + dot(196, 184, 3.5, BD) + dot(206, 174, 3.5, BD))
        + PW.map(([x, y, a]) => g(`translate(${x} ${y}) rotate(${a})`, p(PAW, 'url(#as35b)', 9, K), ln('M-16,24 V46 M0,26 V48 M16,24 V46', K, 6), ln('M-24,-40 Q-30,-14 -32,6', BL, 7))).join('')
        + cap(470, 56, 416, 'ALL-STAR GAME', FN, 'url(#as35o)', 13) + cap(530, 56, 260, 'Perth 2035', F2, SD, 0))
        + box(-12, -100, 524, 682); } };

  // ---------- Culiacán: the hill that bows its head ----------
  out['allstar_2036.png'] = { colors: ['#2F8F4E', '#C2452D', '#F2B632', '#17A2A8'],
    about: "Culiacán hosts the 2036 All-Star Game for the first time, and the city's name is a picture. It comes from the Nahuatl Colhuacan. What that meant is still argued over, and one of the readings is the hill that bends. In the old painted books a town was often written as a hill, and the hill of this one leans over. The city's arms tell it another way, with a man's bowed head on the hill, for Coltzin, the crooked god that the Colhua people are said to be named after. Here the hill and the head are one, in the flat colors and heavy black line of the codices, and he looks down at the water because the Humaya and the Tamazula meet in the middle of the city and make the Culiacán River.",
    svg: () => { const K = '#1A0F12', G = '#2F8F4E', GL = '#7CCB62', GD = '#155433', R = '#C2452D', RL = '#EE8052', RD = '#7C2016', Y = '#F2B632', YH = '#FFEFB0', YD = '#B8741A', T = '#17A2A8', TL = '#7FE3DC', TD = '#0A5A66', C = '#FFF8E3', FN = 'Showcard Gothic', SK = '#B9653A', SKL = '#E39A62', SKD = '#83391F';
      const HILL = 'M22,452 C-22,452 -30,400 6,392 C10,282 30,160 100,70 C156,-2 246,-62 346,-62 C424,-62 482,-26 498,34 C502,56 480,70 462,58 C440,120 418,150 400,190 C430,250 478,330 494,392 C530,400 522,452 478,452 Z';
      const FACE = 'M-84,-66 C-50,-92 10,-100 44,-84 C62,-74 68,-52 70,-28 L110,30 C116,44 104,52 86,50 C100,58 102,72 84,76 C98,82 96,100 78,102 C84,124 68,140 42,138 C0,136 -40,124 -66,98 C-92,70 -100,-20 -84,-66 Z';
      const RIV = 'M-14,436 C10,420 34,420 58,436 C82,452 106,452 130,436 C154,420 178,420 202,436 C218,446 234,448 250,448 C266,448 282,446 298,436 C322,420 346,420 370,436 C394,452 418,452 442,436 C466,420 490,420 514,436 L528,540 C520,552 506,556 494,556 H6 C-6,556 -20,552 -28,540 Z';
      const FT = 'translate(388 78) rotate(24) scale(1.12)';
      const all = (c, w) => p(HILL, c, w, c) + g(FT, p(FACE, c, w / 1.12, c)) + p(RIV, c, w, c);
      const net = range(13, i => ln(`M${-160 + i * 62},470 L${180 + i * 62},-90 M${-160 + i * 62},-90 L${180 + i * 62},470`, GD, 6)) + range(10, r => range(12, i => { const x = -88 + i * 62 + (r % 2) * 31, y = -39 + r * 51; return p(`M${x},${y - 13} l9,13 l-9,13 l-9,-13 Z`, GL); }));
      const w1 = (y, z, w, t, x) => { const q = (f, e = '', dy = 0) => text(x, y + dy, z, f, FN, t, fit(w) + e); return q(K, halo(K, 28), 6) + q(K, halo(K, 22)) + q('url(#as36y)'); };
      return `<defs>${lin('as36g', [[0, GL], [.3, G], [1, GD]])}${lin('as36y', [[0, '#FFFFFF'], [.4, YH], [1, Y]])}${lin('as36s', [[0, SKL], [.6, SK], [1, SKD]])}${lin('as36t', [[0, TL], [.35, T], [1, TD]])}${lin('as36r', [[0, RL], [.5, R], [1, RD]])}</defs>` + sil(all, K)
        + p(HILL, 'url(#as36g)', 12, K) + clip('as36h', HILL, net + p('M-40,392 H540 V470 H-40 Z', 'url(#as36r)', 9, K) + p('M-40,386 H540 V404 H-40 Z', Y, 7, K)) + p(HILL, 'none', 12, K)
        + g(FT, p(FACE, 'url(#as36s)', 11, K), clip('as36f', FACE, p('M-110,-110 H90 L74,-44 Q0,-66 -92,-30 Z', 'url(#as36r)', 8, K) + p('M-110,-56 Q0,-92 80,-62 L74,-40 Q0,-66 -98,-28 Z', Y, 7, K) + p('M66,60 H120 V96 H72 C58,88 56,70 66,60 Z', 'url(#as36r)') + ln('M58,77 H96', K, 8) + p('M-10,100 L60,86 V150 H-30 Z', SKD, 0, 'none', ' opacity=".35"')), p(FACE, 'none', 11, K),
          p('M0,-2 Q28,-30 58,-10 Q34,18 0,-2 Z', C, 7, K) + dot(36, -7, 9, K) + ln('M-12,-28 Q24,-52 60,-32', K, 9) + ln('M80,38 Q70,30 74,20', K, 7)
          + dot(-46, 40, 37, 'url(#as36t)', 9, K) + dot(-46, 40, 20, Y, 6, K) + dot(-46, 40, 7, R))
        + ln('M118,92 C170,20 250,-32 330,-38', '#D5F2A0', 9)
        + w1(272, 70, 218, 'JUEGO DE', 222) + w1(366, 96, 384, 'ESTRELLAS', 250)
        + p(RIV, 'url(#as36t)', 11, K) + clip('as36r2', RIV, ln('M-14,452 C10,436 34,436 58,452 C82,468 106,468 130,452 C154,436 178,436 202,452 C234,466 266,466 298,452 C322,436 346,436 370,452 C394,468 418,468 442,452 C466,436 490,436 514,452', C, 7)) 
        + text(250, 532, 62, K, FN, 'CULIACÁN 2036', fit(470) + halo(K, 14)) + text(250, 532, 62, C, FN, 'CULIACÁN 2036', fit(470))
        + box(-66, -96, 632, 686); } };

  // ---------- Liverpool: the Rocket ----------
  out['classic_2032.png'] = { colors: ['#F7C22E', '#C4202F', '#1B2A4A', '#FFFDF4'],
    about: "Liverpool holds the Classic in 2032. It won the vote of 2026 in three rounds, by a single vote at the end, 45 to 44 over Barcelona. The mark is an older winner. In October 1829 the directors of the Liverpool and Manchester Railway, who had to choose an engine for it, held a competition at Rainhill, east of the city. The Rocket, built by Robert Stephenson in Newcastle, was the only one that finished. The line opened on September 15, 1830, and is often called the first railway between two cities. On the engine a rod runs down from the cylinder to the big front wheel and makes it turn. Here the rod is a bat.",
    svg: () => { const K = '#131A2E', Y = '#F7C22E', YL = '#FFE67A', YH = '#FFF8D0', YD = '#C27C0E', R = '#C4202F', RL = '#F0616A', RD = '#7D0D1C', N = '#1B2A4A', NL = '#5A74AE', C = '#FFFDF4', CS = '#C9D6E8', B = '#D9995A', BL = '#FFDCA6', BD = '#8F5524', M = '#AEBBCB', MD = '#5B6A80', ST = '#C96F4A', STL = '#EDA077', STD = '#8A3F27', FN = 'Rockwell" font-weight="900', F2 = 'Rockwell" font-weight="900';
      const PUFF = [[438, -64, 56], [372, -118, 78], [270, -146, 88], [160, -140, 88], [52, -112, 84], [-34, -52, 74], [-22, 18, 60], [66, 30, 62], [170, 30, 62], [272, 26, 62], [370, 0, 62]];
      const puffs = (c, w, k = c) => PUFF.map(([x, y, r]) => dot(x, y, r, c, w, k)).join('') + p('M-20,-110 H400 V40 H-20 Z', c);
      const BOIL = 'M104,136 H466 V262 H104 Z', FIRE = 'M50,118 H132 V330 H50 Z', CH = 'M462,264 V240 L476,214 V-6 H524 V214 L538,240 V268 H462 Z', CROWN = 'M462,-2 L456,-52 L478,-32 L500,-58 L522,-32 L544,-52 L538,-2 Z';
      const W1 = [416, 326, 112], W2 = [100, 382, 56];
      const BED = 'M-44,440 H556 C566,440 572,446 572,456 L584,548 C584,560 576,566 566,566 H-54 C-64,566 -72,560 -72,548 L-60,456 C-60,446 -54,440 -44,440 Z';
      const all = (c, w) => puffs(c, w) + [BOIL, FIRE, CH, CROWN, BED].map(d => p(d, c, w, c)).join('') + dot(...W1, c, w, c) + dot(...W2, c, w, c) + p('M500,300 H566 V344 H440 Z', c, w, c);
      const wheel = ([x, y, r], n) => dot(x, y, r, 'none', 26, K) + range(n, i => { const a = i * 2 * Math.PI / n + .13, q = [x + (r - 8) * Math.cos(a), y + (r - 8) * Math.sin(a)]; return ln(`M${x},${y} L${n1(q[0])},${n1(q[1])}`, K, 19) + ln(`M${x},${y} L${n1(q[0])},${n1(q[1])}`, Y, 8); }) + dot(x, y, r - 4, 'none', 22, K) + dot(x, y, r - 4, 'none', 11, Y) + dot(x, y, r + 7, 'none', 7, MD);
      const BAT = 'M-6,-11 C40,-13 90,-29 176,-32 C208,-32 208,32 176,32 C90,29 40,13 -6,11 Z';
      const ang = Math.atan2(W1[1] - 168, W1[0] - 120) * 180 / Math.PI;
      const w1 = (y, z, w, t, f, x = 200) => { const q = (c, e = '', dy = 0) => text(x, y + dy, z, c, FN, t, fit(w) + e); return q(K, halo(K, 20), 5) + q(K, halo(K, 16)) + q(f); };
      return `<defs>${lin('wc32y', [[0, YL], [.4, Y], [1, YD]])}${lin('wc32r', [[0, RL], [.45, R], [1, RD]])}${lin('wc32c', [[0, '#FFFFFF'], [.6, C], [1, CS]])}${lin('wc32n', [[0, NL], [.5, N], [1, K]])}${lin('wc32s', [[0, STL], [.5, ST], [1, STD]])}${lin('wc32b', [[0, BL], [.45, B], [1, BD]])}${lin('wc32h', [[0, CS], [.3, '#FFFFFF'], [.6, C], [1, '#8FA3C0']], 'x1="0" y1="0" x2="1" y2="0"')}${lin('wc32g', [[0, YD], [.35, YH], [.7, Y], [1, YD]], 'x1="0" y1="0" x2="1" y2="0"')}</defs>` + sil(all, K)
        + p(BED, 'url(#wc32s)', 10, K) + clip('wc32d', BED, ln('M-80,474 H590 M-80,540 H590', STD, 5) + ln('M40,440 V474 M150,440 V474 M260,440 V474 M370,440 V474 M480,440 V474', STD, 5)) + ln('M-50,440 H562', K, 20) + ln('M-46,438 H558', M, 7)
        + p('M130,268 H560 V300 H130 Z', 'url(#wc32n)', 8, K) + p('M546,258 H574 V312 H546 Z', 'url(#wc32r)', 8, K)
        + p(BOIL, 'url(#wc32y)', 10, K) + ln('M118,156 H452', YH, 9) + ln('M210,140 V258 M300,140 V258 M390,140 V258', K, 15) + ln('M210,144 V254 M300,144 V254 M390,144 V254', 'url(#wc32g)', 6) + ln('M210,144 V254 M300,144 V254 M390,144 V254', YH, 5)
        + p('M250,136 C250,102 300,102 300,136 Z', 'url(#wc32g)', 8, K)
        + p(CH, 'url(#wc32h)', 10, K) + ln('M476,60 H524 M476,140 H524', K, 6) + wheel(W2, 8) + dot(W2[0], W2[1], 15, Y, 8, K)
        + p(FIRE, 'url(#wc32n)', 10, K) + ln('M66,136 V312', NL, 8) + [[88, 150], [116, 150], [88, 232], [116, 232], [88, 312], [116, 312]].map(([x, y]) => dot(x, y, 5, YL)).join('')
        + wheel(W1, 12)
        + g(`translate(${W1[0]} ${W1[1]}) rotate(${n1(ang + 180)})`, ln('M196,0 H250', K, 24) + ln('M196,0 H250', M, 11), p(BAT, 'url(#wc32b)', 9, K), ln('M60,-9 C100,-19 140,-21 174,-20', BL, 6), p('M232,-36 H344 V36 H232 Z', 'url(#wc32r)', 10, K), ln('M250,-22 V22 M326,-22 V22', YL, 7))
        + dot(W1[0], W1[1], 22, 'url(#wc32y)', 9, K) + dot(W1[0], W1[1], 7, K)
        + puffs(C, 10, K) + puffs(C, 0) + clip('wc32p', 'M-120,-250 H480 V100 H-120 Z', PUFF.slice(6).map(([x, y, r]) => ln(`M${n1(x - r * .7)},${n1(y + r * .45)} A${r * .84},${r * .84} 0 0 0 ${n1(x + r * .7)},${n1(y + r * .45)}`, CS, 11)).join(''))
        + p(CROWN, 'url(#wc32g)', 10, K) + p('M456,-8 H544 V18 H456 Z', 'url(#wc32g)', 9, K)
        + w1(-114, 60, 396, 'WORLD BASEBALL', 'url(#wc32w)', 190) + w1(8, 124, 440, 'CLASSIC', 'url(#wc32r)', 190)
        + `<defs>${lin('wc32w', [[0, '#FFFFFF'], [1, YL]])}</defs>`
        + text(256, 530, 62, K, F2, 'LIVERPOOL 2032', fit(560) + halo(K, 16)) + text(256, 530, 62, YH, F2, 'LIVERPOOL 2032', fit(560))
        + box(-134, -260, 742, 850); } };

  return out;
};
