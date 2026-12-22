// 1988 and 1989: the World Baseball Classic in Busan, the All-Star Game in Kaohsiung, and the alternate marks of Melbourne,
// Belo Horizonte, Columbus and Matsuyama. `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const el = (x, y, rx, ry, fill, w = 0, stroke = 'none') => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const at = (x, y, a, s, inner) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${s})">${inner}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
  const fit = w => ` textLength="${w}" lengthAdjust="spacingAndGlyphs"`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const flipX = s => s + `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const outline = (ds, layers) => layers.map(([c, w]) => ds.map(d => p(d, c, w, c)).join('')).join('');
  const SLAB = 'Rockwell, DejaVu Serif, serif', EXTRA = 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif';

  // ---------- Melbourne: the iron helmet ----------
  out['melbourne_aces_alt_1989.png'] = { colors: ['#111111', '#E6E6E6'],
    about: 'The most famous piece of iron in Australia. Ned Kelly and his gang of bushrangers beat suits of armour out of plough parts in 1879, about six millimetres thick, and wore them in their last fight with the police at Glenrowan in June 1880. The helmet had no top, only a slit to see through, and came out of the shooting with five bullet marks, the same number as here. Kelly, who had killed policemen and whom many poor farmers took for a hero, was hanged at the Melbourne Gaol that November, and Australians have argued about him ever since. His armour is kept in the State Library in the middle of the city. The one thing on this helmet that is not on the real one is the ace of spades.',
    svg: () => { const K = '#111111', S = '#E6E6E6', W = '#FFFFFF', A = '#C3C5CB', B = '#9A9DA6', C = '#6D7079', D = '#474A52', E = '#2B2D33';
      const HELM = 'M108,72 C160,30 340,30 392,72 L408,368 C340,424 160,424 92,368 Z', PLATE = 'M20,500 C22,420 52,372 118,350 H382 C448,372 478,420 480,500 C380,528 120,528 20,500 Z';
      const SLIT = 'M122,140 C180,178 320,178 378,140 L380,180 C320,220 180,220 120,180 Z', RIM = 'M108,72 C160,30 340,30 392,72 C340,116 160,116 108,72 Z';
      const bolt = (x, y, r = 11) => dot(x + 2, y + 3, r + 2, K) + dot(x, y, r, B, 4, K) + dot(x - r * .25, y - r * .3, n1(r * .42), W);
      const dent = (x, y, r) => dot(x, y, r, E, 4, D) + ln(`M${x - r},${n1(y + r * .7)} A${n1(r * 1.25)},${n1(r * 1.25)} 0 0 0 ${x + r},${n1(y + r * .6)}`, S, 4);
      const spade = 'M250,226 C262,250 306,272 306,306 C306,332 274,340 258,322 C260,340 268,352 278,360 H222 C232,352 240,340 242,322 C226,340 194,332 194,306 C194,272 238,250 250,226 Z';
      return box(-4, 16, 508, 520) + outline([HELM, PLATE], [[K, 44], [W, 30], [K, 16]])
        // the collar of the breastplate
        + p(PLATE, C, 7, K) + clip('mel89p', PLATE, p('M0,520 C10,420 50,374 130,352 L150,380 C90,400 60,440 56,530 Z', A) + p('M500,520 C490,420 450,374 370,352 L352,384 C410,404 444,440 448,530 Z', D) + p('M80,470 C180,500 320,500 420,470 V540 H80 Z', D))
        + ln('M54,498 C58,440 84,404 128,390 M446,498 C442,440 416,404 372,390', K, 6) + ln('M250,424 V516', K, 5) + ln('M256,426 V514', B, 3)  + ln('M300,446 l14,8 M340,470 l-8,12 M130,476 l12,-6', D, 4) + bolt(276, 446, 8) + bolt(276, 490, 8) + bolt(48, 456, 10) + bolt(452, 456, 10) + bolt(86, 398, 10) + bolt(414, 398, 10)
        // the helmet, beaten out of plough iron
        + p(HELM, B, 8, K) + clip('mel89h', HELM, p('M80,40 H150 C138,150 134,300 138,440 H60 Z', C) + p('M150,40 H196 C184,150 180,300 184,440 H138 C134,300 138,150 150,40 Z', S) + p('M196,40 H214 C204,150 200,300 204,440 H184 C180,300 184,150 196,40 Z', A)
          + p('M312,40 H356 C366,150 370,300 368,440 H318 C322,300 320,150 312,40 Z', C) + p('M356,40 H420 V440 H368 C370,300 366,150 356,40 Z', D) + p('M392,60 L412,60 V420 H396 Z', C)
          + ln('M214,112 l10,18 M284,118 l-8,14 M160,330 l10,-14 M330,240 l12,16 M226,384 l16,6 M286,378 l12,8 M122,226 l8,18', C, 4) + ln('M330,300 l12,-8 M348,216 l8,10', D, 4))
        + ln('M97,346 C160,398 340,398 403,346', K, 6) + ln('M108,363 C164,403 336,403 392,363', D, 9)
        + p(RIM, K, 8, K) + p('M126,72 C172,44 328,44 374,72 C328,86 172,86 126,72 Z', E) + ln('M112,78 C162,118 338,118 388,78', W, 7) + ln('M118,92 C168,128 332,128 382,92', C, 4)
        // the slit
        + p(SLIT, S, 20, K) + ln('M118,186 C178,228 322,228 382,186', W, 6) + p(SLIT, K, 5, K) + p('M126,146 C180,180 320,180 374,146 L375,156 C320,192 180,192 125,156 Z', E)
        // the seams at the sides, with their bolts
        + ln('M136,232 C133,280 132,320 134,366 M364,232 C367,280 368,320 366,366', K, 6) + [250, 296, 342].map(y => bolt(115, y, 10) + bolt(385, y, 10)).join('')
        + dent(326, 262, 9) + dent(172, 352, 8) + dent(290, 118, 7) + dent(160, 266, 8) + dent(338, 348, 8)
        // the club's ace, punched in the front
        + p(spade, S, 17, K) + p(spade, K, 4, S) + ln('M206,304 C208,286 226,272 240,256', C, 6); } };

  // ---------- Belo Horizonte: the maned wolf ----------
  out['belo_horizonte_mineiros_alt_1989.png'] = { colors: ['#C8102E', '#000000', '#FFFFFF'],
    about: 'A maned wolf, lobo-guará, in the club\'s red and black. It is the largest wild dog in South America, neither a wolf nor a fox, and it walks through the tall grass of the cerrado, the savanna of Minas Gerais, on legs that look borrowed from something bigger. At Caraça, an old monastery and school in the mountains east of Belo Horizonte, the priests have put out food for the wolves since 1982, and they come up the church steps in the evening to eat it.',
    svg: () => { const K = '#0B0709', K1 = '#1B1418', K2 = '#3A2F34', K3 = '#5F5057', W = '#FFFFFF', S = '#DCD3D1', R = '#C8102E', RL = '#EA4A4F', RD = '#8B0A20', RX = '#5C0716', G = '#F0B23C';
      const BODY = 'M322,126 C312,156 286,172 244,174 C200,176 160,162 132,180 C108,196 102,232 110,260 C120,284 150,282 172,268 C208,258 244,272 280,292 C312,306 348,292 360,254 C368,226 378,204 388,184 Z';
      const HEAD = 'M330,118 C330,90 350,72 376,72 C398,72 412,84 424,98 L484,110 C498,114 500,130 487,136 L434,152 C418,172 396,188 366,186 C342,178 328,150 330,118 Z';
      const EAR = 'M338,92 L316,8 C350,20 376,48 382,82 Z', EAR2 = 'M384,76 L402,6 C424,30 428,62 418,94 Z';
      const TAIL = 'M126,172 C92,170 66,194 56,232 C48,262 40,284 20,306 C44,312 70,304 86,284 C104,262 108,234 122,214 Z';
      const F1 = 'M306,226 C302,262 312,296 318,326 L320,398 L314,444 C312,458 318,466 330,466 H360 C366,456 358,446 344,442 L340,398 L346,326 C356,298 364,262 356,226 Z';
      const F2 = 'M334,240 C346,276 366,300 380,330 L394,390 L402,436 C404,450 410,458 422,456 L448,450 C450,440 442,432 428,430 L416,388 L408,324 C402,296 384,262 370,230 Z';
      const H1 = 'M112,214 C98,254 116,290 110,318 L86,362 L100,420 L94,444 C92,458 98,466 110,466 H140 C146,456 138,446 122,442 L113,366 L144,326 C164,300 184,268 182,226 Z';
      const H2 = 'M150,240 C164,282 188,298 198,326 L188,366 L212,422 L208,446 C208,460 214,466 226,466 H254 C260,456 252,446 236,442 L214,368 L228,322 C226,286 216,262 200,240 Z';
      const MANE = 'M346,76 L322,66 L320,86 L296,82 L300,104 L274,106 L282,126 L254,130 L264,148 L232,152 L246,166 L214,170 C246,184 288,182 316,162 C338,146 350,112 346,76 Z';
      const all = [BODY, HEAD, EAR, EAR2, TAIL, F1, F2, H1, H2, MANE];
      const leg = (id, d, y, far) => p(d, far ? RD : R, 9, K) + clip(id, d, p(`M60,${y} L84,${y + 16} L104,${y - 6} L126,${y + 18} L148,${y - 4} L172,${y + 18} L196,${y - 6} L220,${y + 16} L244,${y - 4} L268,${y + 16} L292,${y - 6} L316,${y + 18} L338,${y - 6} L360,${y + 18} L382,${y - 6} L404,${y + 16} L430,${y - 6} L480,${y + 16} V480 H60 Z`, far ? K : K1)) + ln(d, K, 6);
      return box(-6, -18, 512, 512) + outline(all, [[K, 46], [W, 32], [K, 18]])
        + leg('bhz89d', H2, 300, 1) + leg('bhz89b', F2, 304, 1)
        + p(TAIL, W, 9, K) + clip('bhz89t', TAIL, p('M130,150 L60,190 L70,226 L82,214 L88,240 L100,222 L108,246 L130,220 Z', R) + p('M20,310 C60,304 84,270 100,240 L110,250 L90,310 L30,330 Z', S)) + ln('M52,288 C66,274 74,256 78,238', S, 5) + ln(TAIL, K, 6)
        + p(EAR2, RD, 9, K) + p('M392,72 L404,30 C414,48 416,66 412,84 Z', W)
        + p(BODY, R, 9, K) + clip('bhz89o', BODY, p('M120,176 C160,152 200,170 240,168 L300,186 C250,196 180,186 128,214 Z', RL) + p('M96,250 C140,276 200,254 260,268 C310,282 350,276 380,232 V330 H96 Z', RD) + p('M110,272 C150,290 210,268 262,282 C300,294 340,302 372,270 V340 H110 Z', RX)
          + ln('M170,214 l18,10 M206,206 l20,10 M244,214 l20,10 M186,238 l18,8 M226,238 l20,8 M150,200 l16,8 M268,238 l18,10 M146,232 l14,10', RL, 5) + ln('M292,214 l14,16 M320,200 l10,18 M306,250 l12,14 M338,234 l6,16', RX, 5))
        + leg('bhz89c', H1, 316) + leg('bhz89a', F1, 314) + p('M110,216 C104,252 120,280 116,312 L130,316 C146,290 172,268 174,228 C152,214 128,206 110,216 Z', R) + p('M320,232 C314,266 318,292 322,316 L336,320 C350,296 362,262 358,226 Z', R) + ln('M120,226 C116,252 128,276 126,296 M330,240 C326,262 330,282 332,300', RL, 6)
        + ln('M100,372 L110,420 M331,346 L331,420 M200,370 L222,424 M396,334 L408,392', K3, 5) + ln('M112,452 V462 M126,452 V462 M332,452 V462 M346,452 V462 M226,452 V462 M240,452 V462 M418,440 L421,451 M432,437 L435,448', K3, 4)
        // throat, head, mane
        + p(HEAD, R, 9, K) + clip('bhz89h', HEAD, p('M336,60 H430 L460,108 C430,112 408,100 384,106 C362,112 350,138 346,164 L320,150 Z', RL) + p('M500,126 L440,136 C424,136 414,144 402,150 L388,146 L384,160 L368,154 L366,170 L350,166 V200 H500 Z', W) + p('M440,96 L510,104 V142 L456,140 C444,132 438,114 440,96 Z', K1) + p('M396,184 C416,172 430,156 480,140 V200 H390 Z', S))
        + ln('M486,136 L436,144 C426,146 418,142 412,134', K, 6) + p('M474,106 L490,110 C500,114 500,126 488,128 C478,126 472,118 474,106 Z', K, 4, K) + ln('M480,112 l8,3', K3, 4)
        + p('M392,108 L420,114 C416,127 400,127 392,108 Z', G, 6, K) + dot(408, 117, 4.4, K) + ln('M384,99 L422,110', K, 8) + ln(HEAD, K, 6)
        + p(MANE, K1, 8, K) + ln('M330,84 L334,104 M306,98 L318,116 M286,120 L302,132 M262,144 L282,150', K3, 6) + ln('M336,124 C330,142 316,152 300,160', K2, 6)
        + p(EAR, R, 9, K) + p('M344,84 L330,32 C348,44 362,62 366,82 Z', W) + p('M344,84 L338,58 C348,66 354,74 356,84 Z', S) + ln('M326,24 L340,78', RL, 5); } };

  // ---------- Columbus: the ship in a bottle ----------
  out['columbus_clippers_alt_1989.png'] = { colors: ['#14523B', '#F4B92F', '#FFFFFF'],
    about: 'This is how a clipper gets to Columbus: in a bottle. Sailors made models like it on long voyages, with whatever wood, cloth and thread was on board. The ship is the one from the club\'s first mark, under full sail as far from the sea as ever, on a stand with the city\'s name. The glass is local too. The Federal Glass Company made tumblers, bottles and jars in Columbus from 1900 until it closed in 1979.',
    svg: () => { const G = '#14523B', GD = '#0B2E22', GL = '#2E7D5B', GG = '#74B795', AQ = '#D5EEE1', AQ2 = '#B4DCC8', Y = '#F4B92F', YL = '#FFDE82', W = '#FFFFFF', B = '#8A5A2B', BL = '#B98348', CK = '#D9A566';
      const BOT = 'M66,44 H300 C356,44 374,96 404,128 C414,138 424,140 436,140 H448 V226 H436 C424,226 414,228 404,238 C374,270 356,322 300,322 H66 C30,322 16,300 16,268 V98 C16,66 30,44 66,44 Z';
      const LIP = 'M446,128 H470 V238 H446 Z', CORK = 'M470,146 L506,152 V214 L470,220 Z', STAND = 'M44,318 H96 L104,338 H282 L290,318 H342 L364,420 H22 Z', NAME = 'M0,366 H386 V446 H0 Z';
      const sail = (x, y, w, h, b = 14) => p(`M${x},${y} H${x + w} C${n1(x + w + b)},${n1(y + h * .35)} ${n1(x + w + b)},${n1(y + h * .7)} ${x + w + 3},${y + h} C${n1(x + w * .6)},${y + h - 7} ${n1(x + w * .3)},${y + h - 7} ${x - 3},${y + h} C${n1(x + b * .6)},${n1(y + h * .7)} ${n1(x + b * .6)},${n1(y + h * .35)} ${x},${y} Z`, W, 4.5, GD)
        + p(`M${x + 5},${n1(y + h * .62)} C${n1(x + w * .4)},${n1(y + h * .5)} ${n1(x + w * .7)},${n1(y + h * .6)} ${n1(x + w + b * .5)},${n1(y + h * .5)} L${x + w + 1},${y + h - 4} C${n1(x + w * .6)},${y + h - 10} ${n1(x + w * .3)},${y + h - 10} ${x + 2},${y + h - 4} Z`, YL);
      const mast = (x, t) => ln(`M${x},${t} V262`, GD, 8) + ln(`M${x},${t + 2} V262`, BL, 3.5);
      const set = (x, ys, ws) => ys.map((y, i) => sail(x - ws[i] / 2 - 2, y, ws[i], (ys[i + 1] || ys[i] + (ys[i] - ys[i - 1]) + 2) - y - 4, 9)).join('');
      const HULL = 'M56,238 C96,250 220,252 318,232 L346,224 C338,250 322,272 300,282 H94 C76,276 62,260 56,238 Z', SEA = 'M0,270 C20,256 40,258 60,268 C80,278 98,276 116,266 C134,256 152,258 170,268 C188,278 206,276 224,266 C242,256 260,258 278,268 C296,278 314,272 330,262 C350,252 370,262 400,250 V340 H0 Z';
      return box(-22, 22, 550, 446) + outline([BOT, LIP, CORK, STAND, NAME], [[GD, 44], [W, 30], [GD, 16]])
        // the stand
        + p(STAND, B, 8, GD) + p('M50,324 H92 L98,342 H46 Z M294,324 H336 L340,342 H288 Z', BL)
        // the bottle and what is in it
        + p(BOT, AQ, 8, GD) + clip('clb89b', BOT, p('M0,30 H450 V96 C300,70 120,72 0,110 Z', AQ2) + p('M0,254 H420 V340 H0 Z', GL) + ln('M66,238 L112,66 L190,54 L262,70 L356,214 M190,54 L150,240 M112,66 L84,240 M262,70 L222,240', GD, 2.6)
          + mast(112, 66) + mast(188, 54) + mast(262, 70) + p('M286,96 L352,212 C326,214 306,214 290,204 Z', W, 4.5, GD) + p('M300,140 L340,206 C322,208 308,206 298,200 Z', YL) + p('M68,232 L104,150 L106,226 Z', W, 4.5, GD)
          + set(112, [84, 122, 164], [40, 54, 66]) + set(188, [72, 112, 158], [44, 62, 76]) + set(262, [88, 124, 164], [38, 52, 64])
          + p('M112,66 l-26,5 l26,9 Z M188,54 l-28,5 l28,9 Z M262,70 l-26,5 l26,9 Z', Y, 3, GD)
          + p(HULL, G, 7, GD) + p('M62,246 C100,258 220,260 322,238 L338,232 L334,242 C230,268 100,266 66,254 Z', Y) + ln('M344,226 L386,206', GD, 9) + ln('M344,226 L385,206.5', Y, 4)
          + p(SEA, G, 6, GD) + ln('M10,292 q18,-12 36,0 t36,0 M116,290 q18,-12 36,0 t36,0 M222,290 q18,-12 36,0 t36,0 M330,286 q14,-10 28,0', GG, 6) + ln('M4,268 C22,258 40,260 58,270 C78,282 98,280 118,268 C136,258 152,260 168,270 C188,282 206,280 226,268 C244,258 260,260 276,270 C296,280 314,276 332,264 C350,254 366,262 386,254', W, 6)
          // light on the glass
          + p('M60,322 C40,320 28,306 26,286 C40,304 60,308 80,308 H296 C330,306 352,280 372,250 L392,250 C360,300 340,322 300,324 Z', GD, 0, 'none', ' opacity=".55"') + p('M40,84 C46,62 62,54 84,54 H284 C312,55 330,70 344,92 C324,74 306,68 280,67 H92 C68,67 52,70 40,84 Z', W) + p('M404,152 H446 V164 H404 C396,164 390,160 386,154 Z', W) + ln('M34,118 V168', W, 9) + ln('M34,190 V200', W, 9))
        + ln(BOT, GD, 8) + p(CORK, CK, 8, GD) + p('M474,198 L502,196 V210 L474,216 Z', B) + ln('M484,164 l6,2 M494,178 l5,2 M482,186 l5,-2', B, 4) + p(LIP, AQ2, 8, GD) + ln('M458,142 V190', W, 7) + ln('M458,206 V226', GG, 7)
        // the name board
        + p(NAME, G, 8, GD) + p('M10,376 H376 V388 H10 Z', GL) + `<rect x="13" y="379" width="360" height="54" fill="none" stroke="${Y}" stroke-width="4"/>` + [[24, 390], [362, 390], [24, 422], [362, 422]].map(([x, y]) => dot(x, y, 4, YL)).join('')
        + text(193, 422, 44, Y, EXTRA, 'COLUMBUS', ' font-weight="800"' + fit(300) + halo(GD, 7)); } };

  // ---------- Matsuyama: the Botchan train ----------
  out['matsuyama_mandarins_alt_1989.png'] = { colors: ['#F08300', '#1E6B3A', '#FFFFFF'],
    about: 'The Botchan train. The Iyo Railway opened in Matsuyama in 1888, the first on Shikoku, with little steam engines built by Krauss in Munich for a track only 762 millimetres wide. Natsume Sōseki put it in his novel Botchan in 1906, where the hero says it looks like a matchbox, and the city has called it by the name of the book ever since. The first engine is kept at Baishinji, by the sea. This one wears the club\'s green and orange, with the city\'s name, 松山, on its tank.',
    svg: () => { const G = '#1E6B3A', GD = '#0C2F1B', GL = '#3E9659', GG = '#8CCB98', O = '#F08300', OL = '#FFB74F', OD = '#B35500', W = '#FFFFFF', S = '#DCE8DF', K = '#0C2F1B', K2 = '#24503A', C = '#FFF3D9', JP = 'Yu Gothic, Meiryo, sans-serif';
      const CHIM = 'M378,214 L384,96 H372 V74 L384,62 H436 L448,74 V96 H436 L442,214 Z', BOIL = 'M170,206 H428 C450,206 462,224 462,262 C462,300 450,318 428,318 H170 Z', CAB = 'M54,164 H188 V366 H54 Z', ROOF = 'M30,166 C34,142 70,132 121,132 C172,132 208,142 212,166 L206,176 H36 Z', FRAME = 'M36,340 H478 V384 H36 Z', TANK = 'M182,254 H372 V352 H182 Z';
      const PUFF = [[404, 34, 28], [366, 22, 34], [318, 34, 40], [262, 22, 46], [196, 34, 50], [128, 44, 46], [70, 70, 38], [232, 66, 40], [300, 66, 28], [164, 78, 36], [106, 88, 30]];
      const sm = (c, d) => PUFF.map(([x, y, r]) => dot(x, y, r + d, c)).join('');
      const WX = [158, 330], WY = 390, whe = x => dot(x, WY, 57, K) + dot(x, WY, 50, G) + dot(x, WY, 37, K) + range(10, i => at(x, WY, i * 36, 1, `<rect x="-3.5" y="-40" width="7" height="34" fill="${O}"/>`)) + `<circle cx="${x}" cy="${WY}" r="43" fill="none" stroke="${GL}" stroke-width="6"/>` + ln(`M${x - 24},${WY - 35} A43,43 0 0 1 ${x + 14},${WY - 41}`, GG, 5) + dot(x, WY, 13, O, 5, K);
      const shapes = [CHIM, BOIL, CAB, ROOF, FRAME, 'M22,438 H478 V462 H22 Z', 'M476,330 H496 V396 H476 Z', 'M230,206 V170 H282 V206 Z'];
      const sil = (c, w) => sm(c, w / 2) + outline(shapes, [[c, w]]) + WX.map(x => dot(x, WY, 57 + w / 2, c)).join('');
      const dome = p('M232,212 V186 C232,164 284,164 284,186 V212 Z', O, 7, K) + p('M240,208 V186 C242,176 250,174 256,174 V208 Z', OL) + p('M224,204 H292 V216 H224 Z', OD, 6, K) + dot(258, 163, 7, O, 5, K);
      return box(-8, -46, 526, 530) + sil(K, 44) + sil(W, 30) + sil(K, 16)
        // steam
        + sm(K, 7) + sm(W, 0) + PUFF.map(([x, y, r]) => p(`M${n1(x - r * .75)},${n1(y + r * .5)} A${n1(r * .9)},${n1(r * .9)} 0 0 0 ${n1(x + r * .8)},${n1(y + r * .35)} A${n1(r * 1.1)},${n1(r * 1.1)} 0 0 1 ${n1(x - r * .75)},${n1(y + r * .5)} Z`, S, 3, S)).join('')
        // frame, boiler, tank
        + p(FRAME, K, 6, K) + p('M40,346 H474 V356 H40 Z', O) + p('M476,330 H496 V396 H476 Z', O, 7, K) + ln('M484,338 V376', OL, 5) + p('M462,352 H478 V372 H462 Z', G, 6, K)
        + p(BOIL, G, 8, K) + clip('mat89b', BOIL, p('M160,212 H470 V232 H160 Z', GL) + ln('M176,221 H452', GG, 6) + p('M160,292 H470 V330 H160 Z', K2) + p('M408,200 H470 V330 H408 Z', K2) + p('M414,206 H444 V236 H414 Z', GL)) + ln('M406,208 V316', K, 6) + ln('M396,210 V316 M306,210 V250 M206,210 V250', O, 6) + ln(BOIL, K, 7) + [234, 264, 294].map(y => dot(434, y, 5, O)).join('')
        + dome + p(CHIM, K2, 8, K) + p('M388,100 L382,210 H398 L400,100 Z', GL) + p('M372,74 L384,62 H436 L448,74 V96 H372 Z', O, 7, K) + p('M380,76 L388,68 H410 V90 H380 Z', OL) + p('M372,204 H448 V218 H372 Z', O, 6, K)
        + p(TANK, G, 8, K) + p('M188,260 H366 V272 H188 Z', GL) + `<rect x="196" y="268" width="162" height="70" rx="6" fill="none" stroke="${O}" stroke-width="5"/>`
        + `<text x="277" y="321" lang="ja" font-family="${JP}" font-weight="bold" font-size="52" fill="${W}" text-anchor="middle"${fit(118)}${halo(GD, 8)}>&#26494;&#23665;</text>`
        // cab
        + p(CAB, G, 8, K) + p('M60,176 H78 V356 H60 Z', GL) + p('M94,190 H172 V262 H94 Z', C, 7, K) + p('M98,194 H132 L108,258 H98 Z', W) + ln('M133,190 V262', K, 6) + `<rect x="92" y="282" width="80" height="58" rx="5" fill="none" stroke="${O}" stroke-width="5"/>` + p(ROOF, K2, 8, K) + p('M46,158 C60,146 90,142 121,142 C140,142 156,144 168,147 C140,150 90,150 46,158 Z', GG)
        // lamp
        + p('M448,186 H476 V216 H448 Z', O, 7, K) + dot(478, 201, 13, OL, 6, K) + dot(476, 198, 5, W)
        // wheels, rods, rail
        + p('M22,438 H478 V462 H22 Z', K2, 7, K) + p('M28,440 H472 V448 H28 Z', GG) + WX.map(whe).join('') + p('M390,362 H452 V402 H390 Z', G, 7, K) + p('M396,366 H446 V376 H396 Z', GL) + p('M440,358 H454 V406 H440 Z', O, 6, K)
        + ln(`M${WX[0] + 8},${WY + 20} H${WX[1] + 8}`, K, 17) + ln(`M${WX[0] + 8},${WY + 20} H${WX[1] + 8}`, OL, 8) + ln(`M${WX[1] + 8},${WY + 20} L394,384`, K, 15) + ln(`M${WX[1] + 8},${WY + 20} L394,384`, W, 6) + WX.map(x => dot(x + 8, WY + 20, 9, O, 5, K)).join(''); } };

  // ---------- Kaohsiung: the paper umbrella ----------
  out['allstar_1989.png'] = { colors: ['#C8312B', '#1F4380', '#E9B44C', '#FFF4DC'],
    about: 'Kaohsiung hosts the 1989 All-Star Game under a paper umbrella. They are made at Meinong, a Hakka town in the hills northeast of the city: cotton paper on bamboo ribs, painted by hand and brushed with tung oil to keep the rain off. The craft came from Guangdong. The character for umbrella, 傘, has five small figures for people under one roof, so a Hakka bride was given umbrellas with a wish for a big family. In the early 1960s about twenty workshops made some 20,000 a year; cheap factory umbrellas put most of them out of business, and visitors brought the rest back in the 1980s. The words on the paper are 全明星賽, All-Star Game. It is the first in Taiwan since martial law ended in July 1987, after thirty-eight years.',
    svg: () => { const R = '#C8312B', RL = '#E65A43', RD = '#92191F', RX = '#5E0E16', N = '#1F4380', ND = '#111F40', NL = '#3E6BB4', Y = '#E9B44C', YL = '#FFDF95', YD = '#A66E1C', C = '#FFF4DC', PK = '#F6A6A0', L = '#3F7F4C', ZH = 'Microsoft JhengHei, PMingLiU, sans-serif';
      const A = [250, 44], E = t => [250 + 240 * Math.cos(t), 226 + 56 * Math.sin(t)], rad = d => d * Math.PI / 180, q = v => v.map(n1).join(',');
      const ctl = e => [250 + (e[0] - 250) * .66, 44 + (e[1] - 44) * .26], pt = (e, t) => { const c = ctl(e); return [0, 1].map(i => (1 - t) ** 2 * A[i] + 2 * t * (1 - t) * c[i] + t * t * e[i]); };
      const T = Array.from({ length: 9 }, (_, i) => E(rad(180 - i * 22.5)));
      const hem = (a, b) => `Q${q([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 7])} ${q(b)}`;
      const CAN = `M${q(A)} Q${q(ctl(T[0]))} ${q(T[0])} ${T.slice(1).map((b, i) => hem(T[i], b)).join(' ')} Q${q(ctl(T[8]))} ${q(A)} Z`;
      const gore = i => `M${q(A)} Q${q(ctl(T[i]))} ${q(T[i])} ${hem(T[i], T[i + 1])} Q${q(ctl(T[i + 1]))} ${q(A)} Z`;
      const band = (a, b, c) => p('M' + T.map(e => q(pt(e, a))).join(' L') + ' L' + [...T].reverse().map(e => q(pt(e, b))).join(' L') + ' Z', c);
      const ring = (t, c, w) => ln('M' + T.map(e => q(pt(e, t))).join(' L'), c, w);
      const SIGN = 'M52,316 H448 V446 H52 Z', POLE = 'M239,280 H261 V506 H239 Z', TIP = 'M238,20 H262 V52 H238 Z';
      const bam = y => p(`M34,${y} H466 V${y + 22} H34 Z`, Y, 7, ND) + p(`M38,${y + 3} H462 V${y + 9} H38 Z`, YL) + p(`M38,${y + 15} H462 V${y + 20} H38 Z`, YD) + [112, 204, 296, 388].map(x => ln(`M${x},${y - 1} V${y + 23}`, ND, 9) + ln(`M${x},${y + 1} V${y + 21}`, YL, 4)).join('');
      const flower = (x, y, s, r = 0) => at(x, y, r, s, range(5, i => at(0, 0, i * 72, 1, p('M0,-3 C-15,-10 -17,-29 0,-29 C17,-29 15,-10 0,-3 Z', C, 3.5, RX) + p('M0,-5 C-7,-9 -8,-16 0,-18 C8,-16 7,-9 0,-5 Z', PK))) + dot(0, 0, 5.5, Y, 2.5, RX));
      const leaf = (x, y, a, s) => at(x, y, a, s, p('M0,0 C10,-13 26,-13 38,0 C26,11 10,11 0,0 Z', L, 3.5, RX) + ln('M6,0 H28', '#9CC98B', 2.6));
      const CH = [['&#20840;', 117, 212, -13], ['&#26143;', 205, 228, -4], ['&#26126;', 295, 228, 4], ['&#36093;', 383, 212, 13]];
      const g = (s, x, y, r, c, w, f) => `<text transform="translate(${x} ${y}) rotate(${r})" lang="zh-Hant" font-family="${ZH}" font-weight="bold" font-size="76" fill="${f}" text-anchor="middle"${halo(c, w)}>${s}</text>`;
      return box(-12, 0, 524, 526) + outline([CAN, SIGN, POLE, TIP, 'M34,308 H466 V330 H34 Z M34,434 H466 V456 H34 Z'], [[ND, 46], [C, 32], [ND, 18]])
        // the pole, and the board under the umbrella
        + p(POLE, Y, 7, ND) + p('M242,284 H248 V504 H242 Z', YL) + p('M255,284 H259 V504 H255 Z', YD) + ln('M239,482 H261', ND, 7)
        + p(SIGN, N, 7, ND) + p('M60,330 H440 V346 H60 Z', NL) + bam(308) + bam(434)
        + text(250, 385, 46, C, EXTRA, 'ALL-STAR GAME', ' font-weight="800"' + fit(362) + halo(ND, 8)) + text(250, 422, 28, Y, SLAB, 'KAOHSIUNG 1989', ' font-weight="800"' + fit(292) + halo(ND, 6))
        // oiled paper over bamboo
        + p(CAN, R, 9, ND) + range(8, i => p(gore(i), [RL, R, R, RL, R, R, RD, RD][i])) + clip('kao89', CAN, [1, 2, 3, 4, 5, 6].map(i => { const b = pt(T[i], 1), c = pt(T[i + 1], 1), k = ctl(T[i]); return p(`M${q(A)} Q${q(k)} ${q(b)} L${q([b[0] + (c[0] - b[0]) * .2, b[1]])} Q${q([k[0] + 6, k[1] + 4])} ${q(A)} Z`, RD); }).join('')
          + band(.93, 1.04, RD) + band(0, .23, N) + ring(.23, Y, 7) + ring(.915, Y, 5) + ring(.42, RD, 3))
        + T.slice(1, 8).map(e => ln(`M${q(A)} Q${q(ctl(e))} ${q(e)}`, RX, 5)).join('') + ln(CAN, ND, 7) + T.map(e => dot(e[0], e[1], 6.5, Y, 4, ND)).join('')
        + leaf(168, 126, 160, .8) + leaf(176, 124, -25, .8) + flower(171, 127, .86, 20) + leaf(332, 126, 20, .8) + leaf(324, 124, 205, .8) + flower(329, 127, .86, -20)
        + CH.map(([s, x, y, r]) => g(s, x, y + 3, r, RX, 13, RX) + g(s, x, y, r, C, 2.5, C)).join('')
        + p('M232,40 H268 L276,60 H224 Z', Y, 7, ND) + p('M239,16 H261 V42 H239 Z', YD, 7, ND) + ln('M245,22 V36', YL, 5) + ln('M236,48 H258', YL, 5); } };

  // ---------- Busan: Malttugi ----------
  out['classic_1988.png'] = { colors: ['#C23A22', '#1D3E8A', '#C9CDD4', '#F6C445'],
    about: 'Busan held the Classic in March 1988, and the face of it is Malttugi. He is the servant in the Dongnae Yaryu, the masked play of the old town of Dongnae, now part of the city, performed since about 1870 on the night of the first full moon of the year, which is the moon behind him. His masters are noblemen, the yangban, and he makes fools of them to their faces. The mask is a gourd painted red and covered with pockmarks, with silver round the eyes and on the teeth to catch the firelight. In the 1970s and 1980s students built a protest theater on mask plays like this one. In June 1987 crowds all over the country, some 300,000 people in Busan on one day, forced the military government to promise a free vote for president. It was held that December, and the new constitution took effect on February 25, 1988, days before the tournament.',
    svg: () => { const R = '#C23A22', RL = '#E4683F', RH = '#F59A68', RD = '#8A2017', RX = '#4E100F', K = '#15101A', W = '#FFFFFF', S = '#C9CDD4', SL = '#F3F5F8', SD = '#7F8794', LIP = '#DE1F2D', LIPD = '#9A0F1E', N = '#1D3E8A', ND = '#10224F', NL = '#3C66BD', Y = '#F6C445', MY = '#FFE9A8', KO = 'Malgun Gothic, WenQuanYi Zen Hei, sans-serif';
      const FACE = 'M250,14 C330,14 392,58 402,130 C410,170 424,214 416,262 C404,340 336,392 250,392 C164,392 96,340 84,262 C76,214 90,170 98,130 C108,58 170,14 250,14 Z';
      const EARL = 'M102,128 C76,62 26,50 8,92 C-6,130 4,214 30,240 C54,258 88,232 98,196 Z', EARR = 'M398,128 C424,62 474,50 492,92 C506,130 496,214 470,240 C446,258 412,232 402,196 Z';
            const MOUTH = 'M98,232 C140,290 190,304 250,304 C310,304 360,290 402,232 C398,318 336,374 250,374 C164,374 102,318 98,232 Z', TEETH = 'M116,266 C156,306 200,318 250,318 C300,318 344,306 384,266 C366,316 316,346 250,346 C184,346 134,316 116,266 Z';
      const EYE = 'M120,150 C122,108 158,88 190,100 C216,110 224,140 222,180 C196,202 158,206 138,192 C124,180 118,168 120,150 Z';
      const NOSE = 'M232,44 C226,110 222,160 208,196 C186,202 176,226 190,242 C204,256 226,250 236,258 C246,266 254,266 264,258 C274,250 296,256 310,242 C324,226 314,202 292,196 C278,160 274,110 268,44 C256,36 244,36 232,44 Z';
      const wart = (x, y, r = 8) => dot(x, y, r + 3, RX) + dot(x, y, r, K) + dot(x - r * .3, y - r * .35, n1(r * .35), RH);
      const half = p(EYE, K, 20, K) + p(EYE, S, 4, K) + clip('bus88e', EYE, p('M110,90 H200 C170,110 150,140 150,210 H110 Z', SL) + p('M150,206 C190,206 214,186 230,150 V220 H140 Z', SD)) + ln(EYE, K, 6) + dot(180, 150, 22, K) + dot(173, 142, 7, W) + ln('M120,176 C104,186 98,172 106,164', K, 7)
        + p('M112,104 C122,62 168,40 218,62 C220,72 214,80 206,80 C174,68 146,78 126,108 Z', K, 6, K) + ln('M136,76 C152,64 172,60 190,62', '#55495C', 5);
      const ear = p(EARL, R, 9, K) + clip('bus88r', EARL, p('M0,60 C30,50 60,70 80,110 L60,120 C44,90 24,84 14,110 Z', RL) + p('M20,250 C60,250 90,210 104,150 L84,150 C74,190 52,220 14,214 Z', RD)) + ln('M76,136 C62,96 36,84 28,108 C20,140 26,186 40,204 C52,210 60,196 56,180 C46,164 46,146 60,136', K, 8);
      const MOON = 'M250,-26 A226,226 0 1 1 249,-26 Z', SIGN = 'M-6,366 C80,392 420,392 506,366 L498,500 C410,526 90,526 2,500 Z';
      return box(-22, -40, 544, 572) + outline([MOON, SIGN], [[K, 44], [W, 30], [K, 16]])
        // the first full moon of the year
        + p(MOON, N, 8, K) + dot(250, 200, 206, Y, 5, ND) + dot(250, 200, 192, MY) + [[104, 78, 20], [140, 44, 11], [396, 70, 16], [420, 330, 18], [92, 330, 14], [372, 34, 9]].map(([x, y, q]) => dot(x, y, q, '#F2CB5E')).join('')
        + '<g transform="translate(250 196) scale(.8) translate(-250 -203)">' + outline([FACE, EARL, EARR], [[K, 16]]) + ln('M250,14 C226,-24 274,-24 250,14', LIPD, 9) + flipX(ear)
        // the gourd face
        + p(FACE, R, 9, K) + clip('bus88f', FACE, p('M60,0 H260 C160,20 118,90 120,170 C116,230 120,300 170,370 L90,340 V0 Z', RL) + p('M440,40 C410,60 390,120 390,190 C392,260 370,330 290,392 L440,400 Z', RD) + p('M140,60 C160,36 200,26 240,28 C206,34 172,48 152,74 Z', RH) + ln('M196,30 C222,42 280,42 306,30', RD, 6))
        + p(MOUTH, LIP, 9, K) + clip('bus88m', MOUTH, p('M90,300 C150,372 350,372 410,300 V400 H90 Z', LIPD) + ln('M128,318 C160,352 200,362 240,364', '#F7686C', 7)) + p(TEETH, K, 9, K) + clip('bus88t', TEETH, [128, 158, 190, 224, 258, 292, 324, 354].map((x, i) => { const y = [262, 284, 300, 306, 306, 302, 288, 264][i], h = [22, 26, 30, 20, 32, 24, 28, 22][i]; return `<rect x="${x}" y="${y}" width="26" height="${h}" rx="6" fill="${S}"/><rect x="${x}" y="${y}" width="10" height="${h}" rx="5" fill="${SL}"/>`; }).join(''))
        + ln('M92,214 C96,236 104,250 116,264 M408,214 C404,236 396,250 384,264 M84,240 C88,222 96,212 108,208 M416,240 C412,222 404,212 392,208', K, 7)
        + flipX(half)
        + p(NOSE, R, 9, K) + clip('bus88n', NOSE, p('M230,40 H248 C246,120 240,180 232,214 C214,206 196,214 186,236 L176,200 L206,190 Z', RL) + p('M262,40 H280 L300,196 L330,220 L300,262 L262,262 C276,240 272,120 262,40 Z', RD) + p('M190,250 C210,236 290,236 312,250 V270 H190 Z', RX)) + el(216, 238, 11, 7, K) + el(284, 238, 11, 7, K) + ln('M240,212 C238,224 244,230 252,230', RH, 7)
        + [[250, 78, 7], [292, 60, 7], [256, 134, 8], [212, 52, 6], [140, 232, 9], [366, 226, 9], [120, 208, 6], [346, 250, 6], [246, 188, 6], [388, 190, 7], [164, 256, 6]].map(a => wart(...a)).join('') + '</g>'
        // the board
        + p(SIGN, N, 8, K) + p('M4,378 C90,402 410,402 496,378 L495,390 C410,414 90,414 5,390 Z', NL) + ln('M10,492 C100,514 400,514 490,492', Y, 6)
        + text(250, 436, 40, W, EXTRA, 'WORLD BASEBALL', ' font-weight="800"' + fit(420) + halo(ND, 9)) + text(140, 480, 40, Y, EXTRA, 'CLASSIC', ' font-weight="800"' + fit(212) + halo(ND, 9))
        + `<text x="370" y="477" lang="ko" font-family="${KO}" font-weight="bold" font-size="26" fill="${W}" text-anchor="middle"${fit(206)}${halo(ND, 6)}>&#48512;&#49328; BUSAN 1988</text>`; } };
  return out;
};
