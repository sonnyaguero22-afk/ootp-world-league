// Drawn ahead: the 2037 to 2039 All-Star Games (Matsuyama, Ottawa and Moscow). The World Series of those years are in series.js.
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
  const rg = (id, stops, at = 'cx=".38" cy=".28" r=".85"') => `<radialGradient id="${id}" ${at}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</radialGradient>`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const fit = w => ` textLength="${w}" lengthAdjust="spacingAndGlyphs"`;
  const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${n1(x)}" y="${n1(y)}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
  const sil = (f, k, q = [50, 34, 14]) => f(k, q[0]) + f('#FFFFFF', q[1]) + f(k, q[2]);
  const ell = (x, y, rx, ry, fill, w = 0, stroke = 'none', extra = '') => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(rx)}" ry="${n1(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
  const mir = s => g('translate(500 0) scale(-1 1)', s), both = s => s + mir(s);

  // ---------- Matsuyama: the princess daruma ----------
  out['allstar_2037.png'] = { colors: ['#D0202E', '#F2C14E', '#5B2A86', '#FFFBEF'],
    about: "Matsuyama hosts the 2037 All-Star Game for the first time, and a princess is keeping it company. She is a himedaruma, 姫だるま, a princess daruma, the city's own version of the round red doll that will not stay knocked over. Most darumas are a scowling monk with a beard. This one goes back to a legend of the hot springs at Dogo, where the Empress Jingū is said to have stopped before the birth of her son and offered a doll at the shrine, with a prayer that the child would be born safely and grow up well. In Matsuyama she is given for weddings and for the birth of a girl, and there is a prince in blue to go with her. The red is painted here with the pine, bamboo and plum that stand for good luck, and オールスターゲーム is All-Star Game.",
    svg: () => { const K = '#1E0A12', R = '#D0202E', RL = '#F4604F', RD = '#8A0E22', Y = '#F2C14E', YH = '#FFF1B8', YD = '#B87A1C', V = '#5B2A86', VL = '#9A62C9', VD = '#331552', C = '#FFFBEF', S = '#FFF3E6', SD = '#F2CDB8', H = '#1B1626', HL = '#5A5478', JP = 'Yu Gothic" font-weight="700', FN = 'Berlin Sans FB" font-weight="700';
      const BODY = 'M250,-92 C338,-92 384,-30 418,70 C452,160 482,220 474,300 C464,386 380,436 250,436 C120,436 36,386 26,300 C18,220 48,160 82,70 C116,-30 162,-92 250,-92 Z';
      const CUSH = 'M-22,404 C60,384 440,384 522,404 C548,432 548,512 522,542 C440,562 60,562 -22,542 C-48,512 -48,432 -22,404 Z';
      const WIN = 'M250,-54 C318,-54 354,-2 354,62 C354,128 312,166 250,166 C188,166 146,128 146,62 C146,-2 182,-54 250,-54 Z';
      const TAS = [[-26, 408, 130], [526, 408, -130], [-26, 540, 50], [526, 540, -50]];
      const tas = (c, w) => TAS.map(([x, y, a]) => g(`translate(${x} ${y}) rotate(${a})`, p('M-7,0 H7 L17,44 H-17 Z', c, w, c))).join('');
      const all = (c, w) => p(BODY, c, w, c) + p(CUSH, c, w, c) + tas(c, w);
      const plum = (x, y, s, a = 0) => g(`translate(${x} ${y}) rotate(${a}) scale(${s})`, range(5, i => g(`rotate(${i * 72})`, dot(0, -17, 14, 'url(#as37y)', 4, RD))), dot(0, 0, 9, R), range(5, i => g(`rotate(${i * 72 + 36})`, ln('M0,-4 V-17', RD, 3), dot(0, -19, 3, RD))), dot(0, 0, 4, YH));
      const pine = (x, y, s, a = 0) => g(`translate(${x} ${y}) rotate(${a}) scale(${s})`, p('M-40,14 C-52,-4 -36,-20 -24,-16 C-20,-38 20,-38 24,-16 C36,-20 52,-4 40,14 Z', 'url(#as37y)', 4, RD), ln('M0,10 V-24 M0,10 L-14,-22 M0,10 L14,-22 M-22,10 L-34,-8 M-22,10 L-22,-10 M22,10 L34,-8 M22,10 L22,-10', RD, 3.5));
      const leaf = (x, y, s, a) => g(`translate(${x} ${y}) rotate(${a}) scale(${s})`, [-38, 0, 38].map(q => g(`rotate(${q})`, p('M0,0 C-12,-18 -9,-40 0,-58 C9,-40 12,-18 0,0 Z', 'url(#as37y)', 4, RD))).join(''));
      const jp = (y, z, w, t) => { const q = (c, e = '', dy = 0) => text(250, y + dy, z, c, JP, t, fit(w) + e); return q(K, halo(K, 24), 5) + q(K, halo(K, 21)) + q('#FFFBEF', halo(C, 5)); };
      const nm = (f, e = '') => text(250, 526, 66, f, FN, 'MATSUYAMA 2037', fit(456) + e);
      return `<defs>${rg('as37r', [[0, RL], [.45, R], [1, RD]], 'cx=".36" cy=".3" r=".8"')}${lin('as37y', [[0, YH], [.5, Y], [1, YD]])}${lin('as37v', [[0, VL], [.4, V], [1, VD]])}${rg('as37s', [[0, '#FFFFFF'], [.65, S], [1, SD]], 'cx=".45" cy=".4" r=".7"')}${lin('as37w', [[0, '#FFFFFF'], [1, C]])}</defs>` + sil(all, K)
        + TAS.map(([x, y, a]) => g(`translate(${x} ${y}) rotate(${a})`, p('M-7,0 H7 L17,44 H-17 Z', 'url(#as37y)', 8, K), ln('M-6,18 L-8,40 M0,16 V40 M6,18 L8,40', YD, 3.5))).join('')
        + p(CUSH, 'url(#as37v)', 10, K) + clip('as37c', CUSH, range(16, i => ln(`M${-50 + i * 40},560 q20,-22 40,0 M${-50 + i * 40},400 q20,22 40,0`, VL, 5, ' opacity=".55"'))) + ln('M-22,470 q-8,-34 4,-52 M522,470 q8,-34 -4,-52', VL, 7)
        + ell(250, 420, 190, 20, VD, 0, 'none', ' opacity=".7"')
        + p(BODY, 'url(#as37r)', 11, K)
        + clip('as37b', BODY, pine(94, 196, 1.12, -14) + pine(404, 196, 1.12, 14) + plum(134, 96, .7) + plum(366, 96, .7, 20) + plum(58, 268, .95, 12) + plum(444, 268, .95, 30)
          + ln('M20,412 Q250,466 480,412', Y, 6) + leaf(76, 394, .92, -24) + leaf(424, 394, .92, 24)
          + p('M416,40 C452,160 480,220 474,300 C464,386 380,436 250,436 C360,410 420,360 430,290 C438,210 430,120 416,40 Z', K, 0, 'none', ' opacity=".2"') + ln('M118,10 C132,-32 158,-62 196,-74', '#FFB59C', 11))
        + p(BODY, 'none', 11, K)
        + p(WIN, 'none', 30, K) + p(WIN, 'url(#as37s)', 15, 'url(#as37y)')
        + clip('as37f', WIN, p('M130,190 V-70 H370 V190 H322 C336,120 330,60 316,30 C292,34 266,22 250,-6 C234,22 208,34 184,30 C170,60 164,120 178,190 Z', H) + ln('M250,-54 V-8', HL, 4) + ln('M236,-34 C222,-8 200,8 176,12 M264,-34 C278,-8 300,8 324,12', HL, 5) + ln('M164,50 C158,90 160,120 168,146 M336,50 C342,90 340,120 332,146', HL, 5)
          + both(ell(207, 106, 17, 10, '#F59C94', 0, 'none', ' opacity=".75"') + ell(218, 36, 11, 6, '#8C8098')))
        + both(p('M194,76 Q214,58 236,76 Q214,86 194,76 Z', '#FFFFFF') + dot(216, 74, 8, K) + dot(213, 71, 2.6, '#FFFFFF') + ln('M190,78 Q214,55 238,75', K, 6.5))
        + ln('M250,86 Q244,100 252,103', '#D08F78', 5) + p('M234,126 Q242,117 250,121 Q258,117 266,126 Q250,143 234,126 Z', R, 3, RD)
        + jp(262, 72, 336, 'オールスター') + jp(364, 98, 270, 'ゲーム')
        + nm(K, halo(K, 14)) + nm('url(#as37y)')
        + box(-84, -106, 668, 702); } };

  // ---------- Ottawa: a skate from the canal ----------
  out['allstar_2038.png'] = { colors: ['#F6ECD8', '#C8202F', '#1D5E8C', '#BFE6F5'],
    about: "Ottawa hosts the 2038 All-Star Game for the first time, in July, when nobody needs one of these. The Rideau Canal runs through the middle of the city, and in winter it is a street. In January 1971 the head of the National Capital Commission, Doug Fullerton, sent men out with shovels and brooms to clear a strip of the ice by the National Arts Centre, and by the end of that first winter hundreds of thousands of people had been on it. The Skateway is now 7.8 kilometers long, and in 2005 Guinness listed it as the largest naturally frozen rink in the world. It depends on the weather, and in 2023 it never opened at all. The skate is an old leather one with a buffalo check lining. It says All-Star Game in English and Match des étoiles in French, since Ottawa does most things twice.",
    svg: () => { const K = '#14141E', L = '#F9F0DE', LH = '#FFFFFF', LD = '#D3BB94', LX = '#A98A60', R = '#C8202F', RL = '#EE5A5C', RD = '#7F0F1E', B = '#1D5E8C', BD = '#0F3352', I = '#BFE6F5', IH = '#F2FCFF', ID = '#6DB4D6', M = '#C6D0DC', MD = '#6E7C90', FN = 'Rockwell" font-weight="900', F2 = FN;
      const BOOT = 'M62,-44 C130,-28 250,-30 332,-56 C334,20 338,66 366,104 C404,150 520,160 548,232 C558,262 556,286 548,304 H60 C44,276 48,232 58,190 C70,130 66,40 62,-44 Z';
      const CUFF = 'M40,-128 C130,-104 262,-108 352,-140 C366,-112 366,-70 350,-36 C260,-8 140,-4 46,-28 C34,-60 32,-98 40,-128 Z';
      const SOLE = 'M48,300 H554 C560,316 554,330 540,332 H232 L214,352 H62 C48,340 44,320 48,300 Z';
      const BLADE = 'M22,410 H560 C600,410 618,386 612,354 C608,334 580,334 578,354 C577,366 570,374 552,374 H22 C10,384 10,400 22,410 Z';
      const POST = ['M90,346 H186 L168,380 H110 Z', 'M396,326 H506 L486,380 H420 Z'];
      const ICE = 'M-34,404 H606 L628,436 L616,530 L584,548 H-10 L-46,528 L-58,440 Z';
      const LOOP = 'M352,40 C410,-26 470,-22 462,16 C456,44 398,50 352,40 C396,66 432,96 414,122';
      const all = (c, w) => [BOOT, CUFF, SOLE, BLADE, ICE, ...POST].map(d => p(d, c, w, c)).join('') + ln(LOOP, c, 14 + w);
      const eye = [[318, -8], [322, 34], [334, 76], [360, 112], [400, 138]], frt = [[352, -20], [354, 22], [366, 58], [394, 90], [434, 114]];
      const wd = (x, y, z, w, t, f, e2) => { const q = (c, e = '', dy = 0) => text(x, y + dy, z, c, FN, t, fit(w) + e); return q('#FFFFFF', halo('#FFFFFF', 13)) + q(e2, halo(e2, 6), 3) + q(e2, halo(e2, 4)) + q(f); };
      const ot = (f, e = '') => text(284, 512, 74, f, F2, 'OTTAWA 2038', fit(560) + e);
      const TONG = 'M322,-60 C344,-66 362,-58 366,-36 C368,20 384,62 414,86 C446,106 470,118 480,140 L420,150 C370,140 336,100 326,40 Z';
      return `<defs>${lin('as38l', [[0, LH], [.45, L], [1, LD]], 'x1=".2" y1="0" x2=".7" y2="1"')}${lin('as38r', [[0, '#F0484E'], [.5, R], [1, '#A81522']])}${lin('as38b', [[0, '#3E92CC'], [.5, '#1F6CA6'], [1, '#164C78']])}${lin('as38i', [[0, IH], [.35, I], [1, ID]])}${lin('as38m', [[0, '#FFFFFF'], [.5, M], [1, MD]])}<pattern id="as38p" width="52" height="52" patternUnits="userSpaceOnUse" patternTransform="rotate(-4)"><rect width="52" height="52" fill="${R}"/><path d="M0,0 H26 V52 H0 Z" fill="${K}" opacity=".55"/><path d="M0,0 H52 V26 H0 Z" fill="${K}" opacity=".55"/></pattern></defs>` + sil(all, K)
        + p(TONG, 'url(#as38p)', 9, K)
        + p(BOOT, 'url(#as38l)', 11, K) + clip('as38c', BOOT, p('M548,304 C556,240 500,196 430,176 C410,220 414,270 430,310 Z', LD, 0, 'none', ' opacity=".55"') + ln('M430,172 C408,214 410,262 426,306', LX, 5) + ln('M442,176 C420,216 422,262 438,306', LX, 3.5, ' stroke-dasharray="8 7"') + p('M40,304 C60,250 60,210 62,180 C108,190 132,240 128,310 Z', LD, 0, 'none', ' opacity=".55"') + ln('M64,184 C108,196 128,244 124,306', LX, 5) + ln('M300,-60 C302,30 312,84 350,126 C372,150 400,162 430,170', LX, 5) + ln('M84,-20 C90,60 88,100 80,150', LH, 10) + ln('M478,200 Q520,214 530,250', LH, 10)) + p(BOOT, 'none', 11, K)
        + eye.map(([x, y], i) => ln(`M${x},${y} L${frt[i][0]},${frt[i][1]}`, K, 20) + ln(`M${x},${y} L${frt[i][0]},${frt[i][1]}`, RL, 9)).join('') + eye.map(([x, y]) => dot(x, y, 9, 'url(#as38m)', 5, K)).join('')
        + ln(LOOP, K, 21) + ln(LOOP, RL, 9) + dot(352, 40, 13, 'url(#as38r)', 7, K)
        + p(CUFF, 'url(#as38p)', 11, K) + clip('as38u', CUFF, ln('M40,-116 C130,-92 262,-96 352,-128', RL, 7, ' opacity=".8"') + p('M40,-44 C140,-20 260,-24 352,-52 V0 H40 Z', K, 0, 'none', ' opacity=".28"')) + p(CUFF, 'none', 11, K)
        + POST.map(d => p(d, 'url(#as38m)', 9, K)).join('') + p(SOLE, 'url(#as38b)', 10, K) + ln('M66,314 H536', '#7DBCE2', 6)
        + p(ICE, 'url(#as38i)', 11, K) + clip('as38e', ICE, p('M-60,404 H620 L628,436 H-60 Z', '#FFFFFF', 0, 'none', ' opacity=".8"') + ln('M-58,438 H628', ID, 5) + ln('M-20,452 l-20,60 M596,452 l-14,44 l12,40 M10,540 l30,-14', '#FFFFFF', 6)) + p(ICE, 'none', 11, K)
        + p(BLADE, 'url(#as38m)', 10, K) + ln('M34,384 H548', '#FFFFFF', 6)
        + wd(190, 52, 72, 214, 'ALL-STAR', 'url(#as38r)', RD) + wd(190, 122, 84, 208, 'GAME', 'url(#as38r)', RD) + wd(216, 192, 60, 256, 'MATCH DES', 'url(#as38b)', BD) + wd(302, 283, 86, 448, 'ÉTOILES', 'url(#as38b)', BD)
        + ot(K, halo(K, 14)) + ot('url(#as38w)') + `<defs>${lin('as38w', [[0, '#FFFFFF'], [1, '#E3F4FB']])}</defs>`
        + box(-74, -156, 718, 720); } };

  // ---------- Moscow: the twisted dome ----------
  out['allstar_2039.png'] = { colors: ['#1E8A4C', '#F5C22F', '#B5322A', '#FFF8E6'],
    about: "Moscow hosts the 2039 All-Star Game for the first time, under one of the domes at the end of Red Square. St. Basil's was built from 1555 to 1561. It is not one church but nine small ones on the same base, and later a tenth, and no two of its big domes are alike: one has zigzags, one has studs like a pineapple, and some are twisted like a turban. The domes were not always so loud. The colors came on in stages from the 1680s, and the ones people know were finished in 1848. It has been a museum since the 1920s. Below the dome are kokoshniki, the pointed gables named after a woman's headdress, and the letters are cut after vyaz, the tall, tight lettering of old Russian books and walls. МАТЧ ВСЕХ ЗВЁЗД is All-Star Game, word for word the match of all the stars.",
    svg: () => { const K = '#160F1C', G = '#1E8A4C', GL = '#6CCB72', GD = '#0B4A2B', Y = '#F5C22F', YH = '#FFF0A6', YD = '#B9760F', R = '#B5322A', RL = '#E26A4C', RD = '#6E1518', C = '#FFF8E6', CD = '#DCC9A2', T = '#1C7FA6';
      // the outline of the dome, half its width at each height, and the ribs wound round it
      const PR = [[-186, 0], [-160, 10], [-130, 26], [-100, 52], [-70, 90], [-40, 134], [-10, 174], [20, 202], [50, 216], [80, 216], [110, 202], [138, 176], [160, 146]];
      const rad = y => { for (let i = 1; i < PR.length; i++) if (y <= PR[i][0]) { const [a, b] = [PR[i - 1], PR[i]], t = (y - a[0]) / (b[0] - a[0]); return b[1] * t + a[1] * (1 - t); } return 146; };
      const YS = Array.from({ length: 45 }, (_, i) => -186 + i * 346 / 44), D2R = Math.PI / 180;
      const pt = (y, th) => { const a = Math.max(-90, Math.min(90, th)) * D2R; return `${n1(250 + rad(y) * Math.sin(a))},${n1(y + 16 * Math.cos(a) * Math.max(0, (y + 60) / 220))}`; };
      const tw = y => (y + 186) / 346 * 110;
      const N = 14, ST = 360 / N;
      const rib = i => { const a0 = -270 + i * ST, d = (o) => YS.map(y => pt(y, a0 + tw(y) + o)); const vis = YS.some(y => { const q = a0 + tw(y); return q > -90 - ST && q < 90; }); if (!vis) return '';
        const one = i % 2; return p('M' + d(0).join(' L') + ' L' + d(ST).reverse().join(' L') + ' Z', one ? 'url(#as39y)' : 'url(#as39g)', 6, K) + ln('M' + YS.slice(9, 39).map(y => pt(y, a0 + tw(y) + ST * .3)).join(' L'), one ? YH : GL, 6, ' opacity=".9"'); };
      const DOME = 'M' + YS.map(y => pt(y, -90)).join(' L') + ' L' + Array.from({ length: 19 }, (_, i) => pt(160, -90 + i * 10)).join(' L') + ' L' + YS.slice().reverse().map(y => pt(y, 90)).join(' L') + ' Z';
      const CROSS = 'M250,-196 V-300 M222,-268 H278 M236,-288 H264 M234,-232 L266,-218';
      const NECK = 'M84,160 H416 L430,196 H70 Z', PAN = 'M-28,250 H528 V466 H-28 Z', BASE = 'M-46,460 H546 L564,480 V572 H-64 V480 Z';
      const KOK = x => `M${x - 70},276 V240 C${x - 70},200 ${x - 24},200 ${x},162 C${x + 24},200 ${x + 70},200 ${x + 70},240 V276 Z`;
      const KX = [40, 180, 320, 460];
      const all = (c, w) => p(DOME, c, w, c) + ln(CROSS, c, 9 + w) + dot(250, -192, 15, c, w, c) + [NECK, PAN, BASE, ...KX.map(KOK)].map(d => p(d, c, w, c)).join('');
      const GLY = { М: 'M0,20 V0 L5,9 L10,0 V20', А: 'M0,20 V5 L5,0 L10,5 V20 M0,13 H10', Т: 'M5,0 V20 M0,4 V0 H10 V4', Ч: 'M0,0 V8 L3,11 H10 M10,0 V20', В: 'M0,0 V20 H7 L10,17 V12 L7,9 H0 M0,0 H6 L9,3 V6 L6.5,9', С: 'M10,5 V3 L7,0 H3 L0,3 V17 L3,20 H7 L10,17 V15', Е: 'M10,0 H0 V20 H10 M0,10 H7.5', Х: 'M0,0 L10,20 M10,0 L0,20', З: 'M0,4 V3 L3,0 H7 L10,3 V7 L7,10 H4 M7,10 L10,13 V17 L7,20 H3 L0,17 V16', Ё: 'M10,0 H0 V20 H10 M0,10 H7.5 M2,-4.4 V-3.6 M8,-4.4 V-3.6', Д: 'M-1,21.6 V16 H11 V21.6 M1.4,16 L3,0 H9 V16', О: 'M3,0 H7 L10,3 V17 L7,20 H3 L0,17 V3 Z', К: 'M0,0 V20 M10,0 V3 L3,10 L10,17 V20 M0,10 H3', 2: 'M0,4 V3 L3,0 H7 L10,3 V8 L0,17 V20 H10', 0: 'M3,0 H7 L10,3 V17 L7,20 H3 L0,17 V3 Z', 3: 'M0,4 V3 L3,0 H7 L10,3 V7 L7,10 H4 M7,10 L10,13 V17 L7,20 H3 L0,17 V16', 9: 'M10,10 L8,12 H3 L0,9 V3 L3,0 H7 L10,3 V17 L7,20 H3 L0,17 V16' };
      const word = (t, x0, y0, sx, sy, gap, w, f, out2) => { let x = 0; const ds = [...t].map(ch => { if (ch === ' ') { x += 8; return ''; } const d = GLY[ch]; const s = d.replace(/([MLHV])([-\d.]+)(?:,([-\d.]+))?/g, (_, c, a, b) => c === 'H' ? `H${n1(x0 + (x + +a) * sx)}` : c === 'V' ? `V${n1(y0 + a * sy)}` : `${c}${n1(x0 + (x + +a) * sx)},${n1(y0 + b * sy)}`); x += 10 + gap; return s; }).join(' '); const q = (c, k, dy = 0) => g(`translate(0 ${dy})`, `<path d="${ds}" fill="none" stroke="${c}" stroke-width="${k}" stroke-linejoin="${c === K ? 'round' : 'miter'}" stroke-miterlimit="2" stroke-linecap="${c === K ? 'round' : 'square'}"/>`); return q(K, w + out2, 4) + q(K, w + out2) + q(f, w); };
      const wid = (t, sx, gap) => ([...t].reduce((s, c) => s + (c === ' ' ? 8 : 10 + gap), 0) - gap) * sx;
      const mid = (t, y, sx, sy, gap, w, f, o) => word(t, 250 - wid(t, sx, gap) / 2, y, sx, sy, gap, w, f, o);
      const brick = range(12, r => ln(`M-40,${232 + r * 22} H540`, RD, 3) + range(16, i => ln(`M${(r % 2) * 20 - 44 + i * 40},${232 + r * 22} v22`, RD, 3)));
      return `<defs>${lin('as39g', [[0, GL], [.45, G], [1, GD]])}${lin('as39y', [[0, YH], [.45, Y], [1, YD]])}${lin('as39r', [[0, RL], [.45, R], [1, RD]])}${lin('as39c', [[0, '#FFFFFF'], [.6, C], [1, CD]])}${lin('as39t', [[0, '#5FC0DD'], [1, '#0E4F74']])}${lin('as39h', [[0, K], [.0, '#FFFFFF'], [.3, '#FFFFFF'], [.62, K], [1, K]], 'x1="0" y1="0" x2="1" y2="0"')}<linearGradient id="as39d" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${K}" stop-opacity=".25"/><stop offset=".25" stop-color="${K}" stop-opacity="0"/><stop offset=".6" stop-color="${K}" stop-opacity="0"/><stop offset="1" stop-color="${K}" stop-opacity=".5"/></linearGradient><linearGradient id="as39l" gradientUnits="userSpaceOnUse" x1="0" y1="312" x2="0" y2="444"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".5" stop-color="${C}"/><stop offset="1" stop-color="${YH}"/></linearGradient><linearGradient id="as39m" gradientUnits="userSpaceOnUse" x1="0" y1="494" x2="0" y2="560"><stop offset="0" stop-color="${YH}"/><stop offset="1" stop-color="${Y}"/></linearGradient></defs>` + sil(all, K)
        + ln(CROSS, K, 20) + ln(CROSS, Y, 9)
        + p(NECK, 'url(#as39c)', 9, K)
        + clip('as39a', DOME, p(DOME, G) + range(30, rib) + p(DOME, 'url(#as39d)')) + p(DOME, 'none', 11, K)
        + dot(250, -192, 15, 'url(#as39y)', 8, K)
        + p(PAN, 'url(#as39r)', 10, K) + clip('as39p', PAN, brick) + p(PAN, 'none', 10, K)
        + KX.map((x, i) => p(KOK(x), 'url(#as39c)', 9, K) + g(`translate(${x} 262) scale(.66) translate(${-x} -262)`, p(KOK(x), i % 3 ? 'url(#as39t)' : 'url(#as39g)', 9, K)) + dot(x, 236, 12, 'url(#as39y)', 6, K)).join('')
        + mid('МАТЧ ВСЕХ ЗВЁЗД', 318, 2.78, 6, 3.3, 11.5, 'url(#as39l)', 15)
        + p(BASE, 'url(#as39c)', 10, K) + p('M-46,482 H546 V558 H-46 Z', 'url(#as39g)', 8, K) 
        + mid('МОСКВА 2039', 497, 3.5, 2.3, 4, 9.5, 'url(#as39m)', 9)
        + box(-80, -318, 660, 906); } };

  return out;
};
