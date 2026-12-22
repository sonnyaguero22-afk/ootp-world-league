// The 1983 primary marks of Vancouver, Hermosillo, Mumbai and Taipei, and Kuala Lumpur's All-Star Game: one bold idea
// each, drawn richly in two or three tones per color. `data-edge` marks the outline.
module.exports = () => {
  const out = {};
  const n1 = v => v.toFixed(1);
  const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const p = (d, fill, w = 0, stroke = 'none') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const ln = (d, c, w) => p(d, 'none', w, c);
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const at = (x, y, a, s, i) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${s})">${i}</g>`;
  const mir = i => i + `<g transform="translate(500 0) scale(-1 1)">${i}</g>`;
  const word = (x, y, size, fill, fam, t, w, sc = 'none', sw = 0, wt = 'bold') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" font-weight="${wt}" fill="${fill}" stroke="${sc}" stroke-width="${sw}" paint-order="stroke" stroke-linejoin="round" text-anchor="middle" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</text>`;

  // ---------- Vancouver: the orca and the V ----------
  out['vancouver_canadians_1983.png'] = { colors: ['#D50032', '#FFFFFF'], about: 'An orca comes straight up out of the water and through a big red V for Vancouver. The gray patch behind the fin is called the saddle, and in the 1970s researchers in British Columbia learned to tell one whale from another by its saddle and its fin. The whale has been the club\'s animal since 1871, and this is the first of its main badges built on a letter.',
    svg: () => { const R = '#D50032', RL = '#E9193F', RD = '#9C0026', K = '#0E1519', W = '#FFFFFF', B1 = '#16212A', B2 = '#2E4351', B3 = '#7F9BAB', SH = '#C6D5DD', S1 = '#17465A', S2 = '#2B7189', S3 = '#0F3140';
      const V = 'M-14,96 H140 L252,350 L378,96 H514 L344,480 H156 Z';
      const BD = 'M250,460 C190,370 160,262 172,172 C182,92 232,34 300,20 C334,14 362,26 366,46 C368,62 352,74 328,80 C320,120 334,170 326,232 C318,304 300,392 280,460 Z';
      const DF = 'M178,150 C140,148 102,174 84,220 C120,214 154,226 188,268 Z';
      const PF = 'M322,186 C368,196 402,232 404,288 C366,282 332,268 308,242 Z';
      const SEA = 'M14,404 C40,404 52,380 84,376 C108,374 116,392 140,390 C166,388 172,360 204,356 C232,354 236,376 258,376 C284,376 290,354 318,358 C346,362 344,390 372,390 C394,390 402,370 428,376 C456,382 462,404 486,404 L474,496 C400,516 100,516 26,496 Z';
      const orca = (c, w) => [DF, PF, BD].map(d => p(d, c, w, c)).join('');
      const F = 'Franklin Gothic Heavy, DejaVu Sans, sans-serif';
      const wm = (x, c, sc, w) => word(250 + x, 484 + x, 78, c, F, 'CANADIANS', 416, sc, w, 'normal');
      const all = (c, w) => p(V, c, w, c) + orca(c, w) + p(SEA, c, w, c);
      return box(-32, 0, 564, 528) + all(K, 36) + all(W, 16) + p(V, R)
        + clip('va83v', V, p('M-14,96 L63,122 L250,470 L156,480 Z', RL) + p('M140,96 L63,122 L250,470 L252,350 Z', RD) + p('M-14,96 H140 L63,122 Z', '#FF7389') + p('M378,96 L446,122 L250,470 L252,350 Z', RL) + p('M514,96 L446,122 L250,470 L344,480 Z', RD) + p('M378,96 H514 L446,122 Z', '#FF7389')) + ln(V, K, 7)
        + orca(W, 26) + orca(K, 8)
        + p(DF, B1) + clip('va83d', DF, p('M190,150 C150,166 120,186 84,222 L70,190 L150,130 Z', B2)) + ln('M172,162 C142,164 118,182 104,204', B3, 6)
        + p(BD, B1) + clip('va83', BD, p('M172,180 C184,96 240,42 306,30 L300,0 L120,60 L130,300 L250,470 C200,370 176,270 172,180 Z', B2)
          + p('M380,42 C340,68 300,68 284,98 C262,140 274,190 270,236 C268,262 250,276 226,280 C236,300 256,304 262,326 C268,360 256,410 250,470 L400,470 L400,40 Z', W)
          + p('M352,66 C322,74 304,86 302,112 C300,160 312,200 304,262 C298,330 286,400 270,470 L400,470 L400,60 Z', SH)
          + p('M176,254 C196,238 222,244 228,258 C212,268 204,290 206,318 C190,300 180,280 176,254 Z', '#8FA6B3') + ln('M190,262 C198,256 206,254 214,256', SH, 4)
          + ln('M190,168 C198,110 238,64 292,46', B3, 8) + ln('M190,192 L190,206', B3, 8) + ln('M206,328 C214,354 226,384 238,410', B3, 5))
        + p('M222,112 C228,82 256,64 284,66 C282,92 252,114 222,112 Z', W, 5, K) + dot(300, 66, 6.5, K) + dot(302, 64, 2.2, W) + ln('M362,52 C340,62 322,64 308,76', K, 5)
        + p(PF, B1, 8, K) + clip('va83p', PF, p('M318,182 C364,194 398,232 402,284 L420,200 Z', B2)) + ln('M334,202 C360,212 378,232 386,254', B3, 6)
        + p(SEA, S1, 8, K) + clip('va83s', SEA, p('M0,416 C70,396 90,404 140,412 C190,420 220,386 258,398 C300,410 330,384 372,412 C420,430 450,410 500,420 V340 H0 Z', S2) + p('M0,494 C120,512 380,512 500,494 V540 H0 Z', S3)
          + ln('M14,408 C40,404 52,384 84,380 C108,378 116,396 140,394 C166,392 172,364 204,360 C232,358 236,380 258,380 C284,380 290,358 318,362 C346,366 344,394 372,394 C394,394 402,374 428,380 C456,386 462,404 486,408', W, 13)) + ln(SEA, K, 7)
        + wm(4, K, K, 16) + wm(0, W, K, 14) + wm(0, W); } };

  // ---------- Hermosillo: the orange with seams ----------
  out['hermosillo_naranjeros_1983.png'] = { colors: ['#008253', '#F58A1F'], about: 'The orange is the ball. It keeps its leaves, its blossom and its dimpled peel, and gets a baseball\'s seams, with the club\'s name across it in script. Orange trees grow in Hermosillo\'s Plaza Zaragoza, and naranjero means orange grower.',
    svg: () => { const V = '#008253', VL = '#3DAF74', VD = '#00573A', O = '#F58A1F', OL = '#FFB44A', OH = '#FFDB9A', OD = '#D9640F', K = '#08281B', W = '#FFFDF4', CR = '#FFE9C4';
      const L1 = 'M250,64 C258,2 330,-34 418,-20 C400,48 332,92 250,64 Z', L2 = 'M250,64 C226,16 172,-6 110,12 C132,66 192,94 250,64 Z';
      const F = 'Brush Script MT, DejaVu Serif, cursive', cy = 236, r = 194;
      const TAIL = 'M84,378 C200,352 340,350 474,362 C460,380 440,394 414,402 C330,394 230,400 116,430 C122,410 108,390 84,378 Z';
      const nm = (x, y, c, sc, w) => word(250 + x, 322 + y, 178, c, F, 'Naranjeros', 524, sc, w, 'normal');
      const wm = (c, w) => nm(0, 0, c, c, w) + p(TAIL, c, w, c);
      const all = (c, w) => dot(250, cy, r, c, w, c) + p(L1, c, w, c) + p(L2, c, w, c);
      const seam = (c, w, o) => ln(`M${98 + o},56 C${188 + o},166 ${188 + o},312 ${98 + o},422`, c, w) + ln([[116, 84], [141, 124], [157, 168], [163, 214], [116, 396]].map(([x, y]) => `M${x - 26 + o},${y + 6} L${x + o},${y} L${x + 20 + o},${y - 22}`).join(' '), c, w);
      const PITS = [[214, 108], [250, 128], [288, 104], [226, 160], [268, 172], [300, 146], [204, 204], [240, 214], [284, 212], [318, 190], [250, 88], [196, 132], [334, 128], [116, 246], [96, 196], [396, 190], [408, 240], [102, 150], [392, 146], [206, 412], [252, 418], [300, 412], [340, 400]];
      const leaf = (id, d, mid, veins, lo) => p(d, V, 9, K) + clip(id, d, p(lo, VD) + ln(veins, VL, 5) + ln(mid, '#BFE6B4', 6)) + ln(d, K, 7);
      const petal = range(5, i => at(250, 62, i * 72, 1, p('M0,0 C-20,-10 -18,-36 0,-42 C18,-36 20,-10 0,0 Z', W, 6, K) + ln('M0,-14 V-26', '#F3C98A', 4)));
      return box(-32, -42, 564, 492) + all(K, 36) + wm(K, 50) + all(W, 16) + dot(250, cy, r, O)
        + `<clipPath id="he83"><circle cx="250" cy="${cy}" r="${r}"/></clipPath><g clip-path="url(#he83)">` + `<path d="M0,0 H500 V460 H0 Z M226,214 m-196,0 a196,196 0 1 0 392,0 a196,196 0 1 0 -392,0 Z" fill="${OD}" fill-rule="evenodd"/>`
        + p('M84,190 C92,118 150,66 226,60 C180,86 132,132 118,210 Z', OL) + PITS.map(([x, y]) => dot(x, y, 4.2, OD) + dot(x - 2, y - 2.5, 1.8, OL)).join('') + p('M196,86 C212,76 236,72 252,74 C240,84 214,92 196,86 Z', OH)
        + seam(OD, 15, 4) + seam(W, 9, 0) + `<g transform="translate(500 0) scale(-1 1)">${seam(OD, 15, 4)}${seam(W, 9, 0)}</g></g>` + dot(250, cy, r, 'none', 7, K)
        + leaf('he83a', L1, 'M262,58 C310,38 360,10 400,-12', 'M296,42 L300,8 M330,26 L340,-8 M364,8 L374,-12 M304,40 L340,52 M336,22 L372,26', 'M250,64 L418,-20 L420,100 H250 Z')
        + leaf('he83b', L2, 'M238,60 C200,46 160,28 126,16', 'M206,48 L200,16 M170,32 L166,6 M204,48 L172,60 M168,32 L140,38', 'M250,64 L110,12 L100,110 H250 Z')
        + petal + dot(250, 62, 9, '#F7B52C', 5, K)
        + wm(K, 50) + wm(W, 28) + nm(5, 6, VD, VD, 5) + p(TAIL, V) + clip('he83t', TAIL, p('M84,378 C200,352 340,350 474,362 L470,370 C340,358 210,362 98,388 Z', VL)) + nm(0, 0, V, V, 3)
        + `<path id="hepath" d="M130,416 C230,390 330,384 424,391" fill="none"/><text font-family="Franklin Gothic Heavy, DejaVu Sans, sans-serif" font-size="27" fill="${W}" letter-spacing="7" text-anchor="middle"><textPath href="#hepath" startOffset="50%">HERMOSILLO</textPath></text>`; } };

  // ---------- Mumbai: the letter and the lightning ----------
  out['mumbai_monsoon_1983.png'] = { colors: ['#008253', '#E3B23C'], about: 'A letter in Devanagari: म, the first letter of मुंबई, Mumbai. Its upright is a bolt of lightning, dropping from the bar along the top like a strike from a cloud, and the monsoon rain slants across the rest.',
    svg: () => { const V = '#008253', VL = '#3FB07F', VH = '#A9E0C0', VD = '#005738', VX = '#003B27', G = '#E3B23C', GL = '#F9DF8E', GD = '#B57F1C', K = '#06281B', W = '#FFFDF2';
      const CL = 'M8,24 H492 V112 H8 Z';
      const L = 'M110,110 H192 V232 H340 V306 H192 V362 C192,392 172,404 146,390 C94,362 58,316 52,260 V232 H110 Z';
      const B = 'M322,100 H436 L410,204 H474 L296,430 L334,276 H276 Z';
      const PL = 'M22,424 H478 L500,462 L478,502 H22 L0,462 Z';
      const F = 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif';
      const all = (c, w) => [CL, L, B, PL].map(d => p(d, c, w, c)).join('') + `<g transform="translate(10 10)">${[CL, L, B].map(d => p(d, c, w, c)).join('')}</g>`;
      const ex = (d, c) => [10, 5].map(o => `<g transform="translate(${o} ${o})">${p(d, c, 7, K)}</g>`).join('');
      return box(-20, 4, 550, 518) + all(K, 38) + all(W, 18)
        + ex(L, VX) + p(L, V, 8, K) + clip('mu83', L, p('M192,232 V420 H40 V360 C100,372 150,340 160,280 L166,110 H192 Z', VD) + p('M192,276 H340 V310 H192 Z', VD)
          + ln([[70, 250], [98, 262], [84, 316], [120, 300], [140, 330], [128, 372], [130, 200], [156, 180], [128, 154], [166, 236], [212, 246], [244, 252], [272, 246], [168, 380]].map(([x, y]) => `M${x},${y} l-9,24`).join(' '), VL, 6))
        + ln('M60,240 H118 V140', VH, 5) + ln('M198,240 H282', VH, 5) + ln(L, K, 7)
        + ex(CL, VX) + ex(B, '#7A5310') + p(B, W, 22, W) + p(B, G, 9, K) + clip('mu83b', B, p('M436,100 L410,204 H474 L296,430 L352,252 H330 L392,100 Z', GD) + p('M322,100 L276,276 H300 L350,100 Z', GL)) + ln(B, K, 7)
        + p(CL, V, 9, K) + clip('mu83c', CL, p('M0,78 H500 V116 H0 Z', VD) + p('M0,20 H500 V38 H0 Z', VL) + ln([[60, 48], [104, 62], [150, 46], [196, 64], [240, 48], [288, 62], [330, 46], [376, 64], [420, 48], [458, 62]].map(([x, y]) => `M${x},${y} l-9,24`).join(' '), VL, 6)) + ln('M26,46 V32 H120', VH, 5) + ln(CL, K, 7)
        + p(PL, V, 9, K) + clip('mu83p', PL, p('M0,478 H500 V510 H0 Z', VD) + p('M0,420 H500 V430 H0 Z', VL)) + p('M31,434 H469 L484,462 L469,492 H31 L16,462 Z', 'none', 4, G) + ln(PL, K, 7)
        + word(253, 486, 58, VX, F, 'MONSOON', 384, VX, 6) + word(250, 483, 58, W, F, 'MONSOON', 384); } };

  // ---------- Taipei: two blue magpies ----------
  out['taipei_brothers_1983.png'] = { colors: ['#1A347E', '#32939C'], about: 'Two Taiwan blue magpies, back to back, for the Brothers, with the dark hood, red bill, yellow eye and white-tipped feathers of the real bird. It lives in the forested hills around Taipei, on Yangmingshan, and in nowhere but Taiwan. It suits the name: young magpies stay with the flock and help their parents raise the next brood. 台北 is Taipei.',
    svg: () => { const N = '#1A347E', NL = '#3E62C0', ND = '#0F2058', T = '#32939C', TL = '#6CC4C6', TD = '#1F6A74', R = '#E0342B', RL = '#FF7A62', RD = '#A31A1C', Y = '#FFD23F', K = '#0A1330', W = '#FFFFFF', SH = '#CFE3EC';
      const HD = 'M250,190 C262,106 306,54 374,48 C420,46 446,74 448,106 C446,150 424,172 420,206 C416,226 404,240 384,250 C340,272 290,270 250,240 Z';
      const BODY = 'M250,200 L420,196 C440,250 436,330 404,420 H250 Z';
      const BL = 'M438,64 C484,72 534,94 572,136 C526,138 482,148 434,144 Z';
      const EDGE = 'M240,250 C290,292 366,276 424,190';
      const feather = (x, y, a, l, w, c, lo) => at(x, y, a, 1, p(`M${-w},0 C${n1(-w * 1.15)},${n1(l * .5)} ${-w},${n1(l * .85)} 0,${l} C${w},${n1(l * .85)} ${n1(w * 1.15)},${n1(l * .5)} ${w},0 Z`, c, 8, K)
        + p(`M0,0 C${n1(w * .2)},${n1(l * .5)} 0,${n1(l * .8)} 0,${l - 5} C${w - 3},${n1(l * .84)} ${n1(w * 1.1)},${n1(l * .5)} ${w - 4},0 Z`, lo) + p(`M${n1(-w * .86)},${n1(l * .76)} C${n1(-w * .7)},${n1(l * .88)} ${n1(-w * .4)},${n1(l * .95)} 0,${l - 4} C${n1(w * .4)},${n1(l * .95)} ${n1(w * .7)},${n1(l * .88)} ${n1(w * .86)},${n1(l * .76)} C${n1(w * .3)},${n1(l * .84)} ${n1(-w * .3)},${n1(l * .84)} ${n1(-w * .86)},${n1(l * .76)} Z`, W) + ln(`M0,8 V${n1(l * .72)}`, K, 3));
      const WG = [[420, 232, -66, 166, 25], [418, 252, -52, 184, 26], [410, 270, -38, 192, 26], [400, 286, -24, 180, 26]];
      const wsil = (c, w) => WG.map(([x, y, a, l, h]) => at(x, y, a, 1, p(`M${-h},0 C${-h * 1.15},${l * .5} ${-h},${l * .85} 0,${l} C${h},${l * .85} ${h * 1.15},${l * .5} ${h},0 Z`, c, w, c))).join('');
      const SHD = 'M392,214 C440,214 462,244 456,284 C440,316 408,324 378,306 Z';
      const F = 'Arial Black, DejaVu Sans, sans-serif', CJ = 'Microsoft JhengHei, WenQuanYi Zen Hei, sans-serif';
      const wm = (o, c, sc, w) => word(250 + o, 470 + o, 108, c, F, 'BROTHERS', 590, sc, w);
      const TAB = 'M176,464 H324 V532 C324,544 316,550 304,550 H196 C184,550 176,544 176,532 Z';
      const sil = (c, w) => mir(p(HD, c, w, c) + p(BODY, c, w, c) + p(BL, c, w, c) + wsil(c, w)) + wm(0, c, c, w) + p(TAB, c, w, c);
      const scal = (x, y, s, c, lo) => p(`M${x - 21 * s},${y} C${x - 21 * s},${y + 24 * s} ${x - 8 * s},${y + 30 * s} ${x},${y + 32 * s} C${x + 8 * s},${y + 30 * s} ${x + 21 * s},${y + 24 * s} ${x + 21 * s},${y} Z`, c, 4, TD) + ln(`M${x},${y + 6} V${y + 20 * s}`, lo, 3);
      let breast = ''; for (let r = 5; r >= 0; r--) for (let i = 0; i < 6; i++) breast += scal(232 + i * 40 + (r % 2 ? 20 : 0), 232 + r * 27, 1, r > 3 ? T : r > 1 ? '#45A7AE' : TL, r > 1 ? TL : W);
      return box(-97, 28, 694, 542) + sil(K, 38) + sil(W, 18)
        + mir(WG.map(([x, y, a, l, h], i) => feather(x, y, a, l, h, i % 2 ? '#2C4DA6' : NL, N)).join('')
          + p(BODY, T, 8, K) + clip('tp83b', BODY, breast) + p(SHD, NL, 8, K) + clip('tp83s', SHD, p('M380,300 C420,300 446,270 452,230 L470,330 H380 Z', N) + ln('M406,234 C424,234 436,244 440,258', '#9DB6F0', 6))
          + p(HD, N, 8, K) + clip('tp83', HD, p('M250,300 V186 C270,232 340,240 420,170 V300 Z', ND) + p('M262,180 C272,116 312,70 372,62 C400,60 420,68 432,80 L450,40 L300,30 L240,150 Z', NL) + ln('M274,214 L286,228 M300,232 L314,242 M336,240 L352,242 M300,196 L312,208 M336,206 L352,210', NL, 6)) + ln('M250,190 C262,106 306,54 374,48 C420,46 446,74 448,106', K, 7)
          + p(BL, R, 8, K) + clip('tp83c', BL, p('M430,110 C480,112 530,124 574,136 L520,160 L430,160 Z', RD) + p('M438,72 C478,78 516,94 544,116 C508,100 474,92 436,92 Z', RL)) + ln('M440,110 C478,112 522,122 564,134', K, 6) + ln('M452,92 L464,95', K, 5) + ln(BL, K, 7)
          + dot(384, 106, 29, K) + dot(384, 106, 23, Y) + p('M363,116 A23,23 0 0 0 405,116 C392,122 376,122 363,116 Z', '#E79A1B') + dot(390, 108, 12, K) + dot(394, 103, 4, W) + p('M340,58 L430,90 L420,104 L344,80 Z', ND) + ln('M346,80 L420,103', K, 6))
        + ln('M250,196 V400', K, 7)
        + p(TAB, T, 8, K) + p('M176,464 H324 V494 H176 Z', TD) + word(250, 538, 42, W, CJ, '台北', 96)
        + wm(0, K, K, 38) + wm(0, NL, NL, 20) + wm(5, K, K, 8) + wm(0, K, K, 8) + wm(0, W)
        + `<clipPath id="tp83w">${wm(0, K)}</clipPath><g clip-path="url(#tp83w)">${p('M-60,436 C100,424 400,424 560,436 V490 H-60 Z', '#A9DADB')}</g>`; } };

  // ---------- The 1983 All-Star Game, Kuala Lumpur: the clock tower and the Federal Star ----------
  out['allstar_1983.png'] = { colors: ['#B8582A', '#F6C426', '#15307A'], about: 'Kuala Lumpur hosts the 1983 All-Star Game under its clock tower. The Sultan Abdul Samad Building was finished in 1897 with three towers, each under an onion dome sheathed in copper, and the clock in the tallest first struck that June, for Queen Victoria\'s jubilee. Around the clock face is the fourteen-pointed Federal Star of the Malaysian flag.',
    svg: () => { const C = '#B8582A', CL = '#E08A4C', CH = '#FFC896', CD = '#7E3418', G = '#F6C426', GL = '#FFE88A', GD = '#D08A12', N = '#15307A', NL = '#2F55B5', ND = '#0C1D52', K = '#0B1230', W = '#FFFDF4', R = '#D3202E', RD = '#8E1220', BR = '#C9553F', BD = '#8F3428', CR = '#F8E6C6';
      const D = 'M250,-150 C258,-104 296,-88 332,-58 C380,-16 376,36 336,66 H164 C124,36 120,-16 168,-58 C204,-88 242,-104 250,-150 Z';
      const TW = 'M160,66 H340 V372 H160 Z';
      let S = ''; const P = []; for (let i = 0; i < 28; i++) { const a = i * Math.PI / 14 - Math.PI / 2, r = i % 2 ? 110 : 150; P.push([n1(250 + r * Math.cos(a)), n1(258 + r * Math.sin(a))]); } S = 'M' + P.map(q => q.join(',')).join(' L') + ' Z';
      const PL = 'M4,366 H496 V480 H444 L430,526 H70 L56,480 H4 Z';
      const F = 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif', F2 = 'Franklin Gothic Heavy, DejaVu Sans, sans-serif';
      const arch = (x, y, w, h) => p(`M${x - w},${y + h} V${y} C${x - w * 1.25},${y - w * 1.1} ${x - w * .3},${y - w * 1.3} ${x},${y - w * 1.9} C${x + w * .3},${y - w * 1.3} ${x + w * 1.25},${y - w * 1.1} ${x + w},${y} V${y + h} Z`, ND, 5, W);
      const dome = id => p(D, C, 10, K) + clip(id, D, p('M250,-150 C262,-60 330,-40 322,66 H400 V-160 Z', CD) + p('M250,-150 C200,-80 150,-50 150,20 C150,40 160,56 170,66 H214 C186,10 200,-60 250,-150 Z', CL)
        + ln('M130,34 C200,52 300,52 370,34 M130,-2 C200,16 300,16 370,-2 M140,-38 C200,-20 300,-20 360,-38 M180,-72 C220,-60 280,-60 320,-72', '#6A2A12', 4)
        + ln('M250,-60 V-24 M206,-66 L198,-30 M294,-66 L302,-30 M224,-24 L220,12 M276,-24 L280,12 M174,-26 L166,8 M326,-26 L334,8 M250,14 V48 M198,10 L198,46 M302,10 L302,46 M150,8 L156,40 M350,8 L344,40 M222,48 V70 M278,48 V70', '#6A2A12', 3.5)
        + ln('M160,6 C158,-22 172,-38 190,-52', CH, 8)) + ln(D, K, 7);
      const side = (id, c, w) => `<g transform="translate(${id === 'L' ? -67 : 317} 252) scale(.5)">${c ? p(D, c, w / .5, c) + p('M176,60 H324 V260 H176 Z', c, w / .5, c) : p('M176,60 H324 V260 H176 Z', BR, 14, K) + p('M270,66 H318 V250 H270 Z', BD) + arch(250, 140, 30, 70) + p('M160,62 H340 V92 H160 Z', CR, 12, K) + dome('kd' + id)}</g>`;
      const all = (c, w) => [D, TW, S, PL].map(d => p(d, c, w, c)).join('') + side('L', c, w) + side('R', c, w);
      const tick = (n, a, b) => range(n, i => { const t = i * 2 * Math.PI / n; return `M${n1(250 + a * Math.cos(t))},${n1(258 + a * Math.sin(t))} L${n1(250 + b * Math.cos(t))},${n1(258 + b * Math.sin(t))} `; });
      return box(-15, -170, 530, 716) + all(K, 38) + all(W, 18) + side('L') + side('R')
        + p(TW, BR, 10, K) + clip('kl83t', TW, p('M290,60 H340 V380 H290 Z', BD) + ln('M160,130 H340 M160,152 H340 M160,350 H340', CR, 9)) + ln(TW, K, 7) + [196, 250, 304].map(x => arch(x, 104, 13, 14)).join('')
        + p('M146,54 H354 V80 H146 Z', CR, 8, K) + p('M150,68 H350 V76 H150 Z', '#D9B98A') + dome('kl83d')
        + p(S, W, 24, W) + p(S, K, 10, K) + p(S, G) + range(14, i => { const a = P[i * 2], l = P[(i * 2 + 27) % 28], r = P[i * 2 + 1]; return p(`M250,258 L${l} L${a} Z`, GL) + p(`M250,258 L${a} L${r} Z`, GD); }) + ln(S, K, 7)
        + dot(250, 258, 96, N, 7, K) + dot(250, 258, 80, W, 5, G) + p('M250,178 A80,80 0 0 1 250,338 A88,88 0 0 0 250,178 Z', '#E4D9C2') + ln(tick(60, 70, 73), K, 2.5) + ln(tick(12, 58, 73), K, 7)
        + ln('M250,258 L212,236 M250,258 L286,208', K, 12) + dot(250, 258, 11, R, 5, K)
        + p(PL, W, 20, W) + p(PL, N, 9, K) + clip('kl83p', PL, p('M0,366 H500 V378 H0 Z', NL) + p('M0,446 H500 V486 H0 Z', ND) + p('M0,474 H500 V530 H0 Z', R) + p('M0,512 H500 V530 H0 Z', RD) + ln('M0,474 H500', G, 7)) + ln(PL, K, 7)
        + word(254, 456, 88, K, F, 'ALL-STAR', 456, K, 12) + word(250, 451, 88, W, F, 'ALL-STAR', 456, K, 10) + `<clipPath id="kl83w">${word(250, 451, 88, W, F, 'ALL-STAR', 456)}</clipPath><g clip-path="url(#kl83w)">${p('M0,424 H500 V470 H0 Z', GL)}</g>`
        + word(250, 513, 33, W, F2, 'KUALA LUMPUR 1983', 330, 'none', 0, 'normal'); } };

  return out;
};
