// 1997: new marks for Tehran, Mazatlán and Boise, and that year's All-Star Game in Bordeaux. `data-edge` marks what the renderer
// trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none', extra = '') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
  const onPath = (id, size, fill, fam, t, w, extra = '') => `<text font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}><textPath href="#${id}" startOffset="50%" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text>`;
  const fit = w => ` textLength="${w}" lengthAdjust="spacingAndGlyphs"`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const mirror = s => `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const both = s => s + mirror(s);
  const at = (cx, cy, r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
  const P = q => q.map(n1).join(',');

  // ---------- Tehran: the senmurv of the old silks, in its ring of pearls ----------
  out['tehran_simurghs_1997.png'] = { colors: ['#6A2C70', '#F2A541', '#FFFFFF', '#C8283C'],
    about: 'Iran has an older picture of a creature like the simurgh than the bird in the painted books. On silks and silver of the late Sasanian age and after, from about the 6th century to the 9th, a beast with the head of a dog, a lion\'s paws, a bird\'s wing and the tail of a peacock sits inside a ring of pearls. Scholars have long called it the senmurv, the older Persian name of the simurgh, though some now doubt that the weavers meant the same animal. Pieces of the silk are in museums in London and Paris. The 1997 crest takes the ring and the beast, and lets the beast out of the ring a little. The word below is the club\'s name in Persian, سیمرغ, simurgh, the first time it has been written that way on the crest.',
    svg: () => { const P0 = '#6A2C70', PL = '#96529C', PD = '#451848', K = '#1E0722', O = '#F2A541', OL = '#FFD084', OH = '#FFF0CC', OD = '#B8641C', R = '#C8283C', RL = '#EE6A66', RD = '#8C1428', W = '#FFFFFF', FA = 'Dubai, Noto Naskh Arabic, DejaVu Sans, sans-serif';
      const BODY = 'M292,150 C276,168 256,190 234,214 C206,250 186,280 176,300 C150,320 132,350 140,388 C196,402 262,392 306,356 C336,330 350,290 344,244 C342,224 346,212 352,202 Z';
      const TAIL = 'M196,372 C120,384 62,336 48,258 C36,184 52,96 104,50 C122,34 146,40 156,62 C176,108 170,166 162,214 C156,256 168,290 214,300 Z';
      const WING = 'M300,300 C262,330 214,320 200,276 C186,226 196,140 210,96 C218,66 244,48 268,56 C292,64 296,94 278,106 C268,112 258,106 258,98 C246,116 252,142 268,168 C292,206 324,254 300,300 Z';
      const HEAD = 'M276,206 C258,176 262,134 286,112 L282,58 L318,88 L336,52 L352,98 C372,104 388,114 402,124 C420,126 440,134 448,146 C452,158 444,168 432,168 L392,170 C384,172 380,178 384,184 L416,190 C424,200 418,212 404,214 C384,218 366,214 352,206 C350,222 344,236 334,246 C306,250 286,232 276,206 Z';
      const L1 = 'M306,282 C340,262 372,254 404,264 C414,252 440,248 456,258 C470,268 468,286 452,290 L420,296 C388,298 366,306 344,322 Z';
      const L2 = 'M270,330 C304,326 340,338 372,356 C388,348 414,350 424,364 C432,378 422,390 408,390 L372,392 C338,392 308,386 280,384 Z';
      const N = (c, e = '') => `<text x="250" y="476" direction="rtl" lang="fa" font-family="${FA}" font-weight="bold" font-size="124" fill="${c}" text-anchor="middle"${e}>سیمـرغ</text>`;
      const sil = (c, w) => dot(250, 256, 232, c, w, c) + p(BODY, c, w, c) + p(HEAD, c, w, c) + p(TAIL, c, w, c) + p(L1, c, w, c) + N(c, halo(c, w + 22));
      // a feather of the tail: an eye in three rings
      const eye = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">` + p('M0,-22 C16,-12 18,8 0,24 C-18,8 -16,-12 0,-22 Z', R, 5, K) + dot(0, 3, 8.5, OH) + dot(0, 4, 4.5, P0) + '</g>';
      return box(-4, 2, 508, 540)
        + sil(K, 38) + sil(W, 25) + sil(K, 11)
        // the ring of pearls
        + dot(250, 256, 232, O) + p('M250,24 A232,232 0 0 1 250,488 Z', OD, 0, 'none', ' opacity=".4"') + dot(250, 256, 226, 'none', 5, OL) + dot(250, 256, 207, K) + range(30, i => { const [x, y] = at(250, 256, 207, i * 12 - 90); return dot(x, y, 15.5, W, 4, K) + dot(x + 3, y + 4, 8, '#E3CFE6') + dot(x - 4, y - 5, 4.5, W); })
        + dot(250, 256, 184, P0, 7, O) + `<clipPath id="thf"><circle cx="250" cy="256" r="181"/></clipPath><g clip-path="url(#thf)">` + dot(290, 310, 190, PD, 0, 'none', ' opacity=".55"') + '</g>'
        // the peacock's tail
        + p(TAIL, O, 9, K) + clip('tht', TAIL, p('M40,240 C60,340 120,380 220,380 L220,330 C150,330 100,300 84,220 C76,160 84,100 120,50 L60,60 Z', OD) + p('M120,44 C146,60 160,110 148,190 C142,240 146,276 180,300 L214,300 L170,40 Z', OL)
          + range(9, i => ln(`M${n1(66 + i * 3)},${n1(330 - i * 34)} C${n1(96 + i * 3)},${n1(306 - i * 34)} ${n1(130 + i * 3)},${n1(300 - i * 34)} ${n1(176 + i * 3)},${n1(318 - i * 34)}`, OD, 5)))
        + eye(121, 84, .95) + eye(88, 134, .95) + eye(134, 146, .95) + eye(78, 200, .95) + eye(126, 212, .95) + eye(94, 266, .95) + eye(140, 278, .9) + eye(128, 328, .85) + eye(172, 336, .75) + p(TAIL, 'none', 7, K)
        // body and legs
        + p(L2, OD, 9, K) + ln('M392,368 L394,386 M408,366 L410,386', K, 5) + p(BODY, O, 9, K) + clip('thb', BODY, p('M130,400 C230,400 330,360 352,230 L320,240 C312,310 250,366 130,366 Z', OD) + range(4, j => range(6 - j, i => ln(`M${238 + i * 22 + j * 9},${334 + j * 17 - i * 9} q9,13 20,-3`, OD, 4.5))))
        + p(L1, O) + ln('M306,282 C340,262 372,254 404,264 C414,252 440,248 456,258 C470,268 468,286 452,290 L420,296 C388,298 366,306 344,322', K, 9) + clip('thl', L1, p('M306,320 C360,290 410,290 470,284 V330 H306 Z', OD)) + ln('M430,262 L434,284 M446,260 L450,280', K, 5) + ln('M352,270 C370,264 384,264 396,268', OH, 6)
        // wing
        + p(WING, W, 9, K) + clip('thw', WING, p('M190,250 C230,262 280,240 330,214 V340 H190 Z', OL) + range(5, i => ln(`M${206 + i * 4},${250 - i * 28} C${232 + i * 5},${240 - i * 28} ${262 + i * 3},${226 - i * 26} ${290 - i * 2},${206 - i * 24}`, i % 2 ? R : P0, 12))
          + ln('M186,262 C230,274 284,250 326,216', K, 24) + ln('M186,262 C230,274 284,250 326,216', R, 15) + range(6, i => dot(204 + i * 20, 266 - i * i * 1.6, 5, OH)) + range(3, i => ln(`M${220 + i * 22},${284 - i * 4} q6,18 22,12`, OD, 5))) + ln('M258,98 C250,84 262,74 272,82', K, 7) + p(WING, 'none', 7, K)
        // head: a dog's, with a lion's ruff
        + p('M352,206 C366,196 376,186 384,178 L392,170 L432,168 L416,190 L384,184 Z', RD, 6, K) + p(HEAD, O, 9, K) + p('M384,184 L416,190 L398,196 C392,196 386,190 384,184 Z', R) + clip('thh', HEAD, p('M270,190 C280,232 310,250 340,246 L352,206 C330,206 312,196 306,170 C300,150 306,130 318,116 L280,110 C250,150 260,180 270,190 Z', R) + range(4, i => ln(`M${278 + i * 13},${150 + i * 24} l${20 - i * 1},${-6 - i * 2}`, RL, 6)) + p('M352,206 C372,216 396,216 420,206 V230 H340 Z', OD) + p('M288,70 L312,92 L298,108 Z M334,66 L344,96 L326,94 Z', R) + p('M362,104 C384,112 408,126 436,134 L430,144 C404,138 378,126 356,118 Z', OL))
        + p('M396,170 l5,14 l7,-14 Z M418,169 l5,13 l6,-14 Z', W, 3, K) + p('M428,132 C442,134 450,144 448,154 C438,154 430,146 428,132 Z', K) + p('M344,126 C356,120 372,126 378,138 C366,144 350,142 344,126 Z', W, 5, K) + dot(364, 134, 6, K) + ln('M334,116 C348,108 366,110 380,122', K, 7) + ln('M384,156 C396,152 408,152 420,156', OD, 5)
        // the name
        + N(K, halo(K, 32)) + N(W, halo(P0, 9)) + N(W); } };

  // ---------- Mazatlán: the sea lion with the lamp ----------
  out['mazatlan_faroleros_1997.png'] = { colors: ['#0B3C5D', '#F2A900', '#FFFFFF'],
    about: 'The first new crest since the club joined in 1957 leaves the lighthouse on its hill and gives the job to a sea lion. The boats that take visitors around the islands in the bay go looking for them. This one holds up the lamp room by itself, with the beam going out over both foul lines. The real light on Cerro del Crestón burned oil when it was first lit in 1879, runs on electricity behind a Fresnel lens now, and is listed as visible for 33 nautical miles. It has never needed feeding.',
    svg: () => { const B = '#0B3C5D', BM = '#2A6C98', BL = '#5FA3CC', BH = '#C2E2F4', BD = '#07283F', K = '#04182A', Y = '#F2A900', YL = '#FFD257', YH = '#FFF3BF', YD = '#B86F00', W = '#FFFFFF', R = '#D8432B', FN = 'Snap ITC, Rockwell Extra Bold, DejaVu Sans, sans-serif';
      const BODY = 'M234,152 H268 C286,157 299,175 299,196 C299,209 292,220 284,232 C306,256 342,290 346,342 C350,384 362,414 372,448 H112 V410 C118,360 146,330 144,290 C140,268 130,252 136,238 C146,207 172,191 195,186 C206,175 214,157 234,152 Z';
      const FR = 'M310,330 C352,340 404,362 450,410 C460,424 452,436 436,434 C400,430 360,428 330,420 Z';
      const FL = 'M176,316 C132,334 82,360 44,410 C36,426 46,436 62,434 C100,430 140,428 176,424 Z';
      const TL = 'M120,410 C84,392 62,360 60,322 C40,312 24,290 26,262 C46,262 60,272 68,288 C76,270 92,258 114,258 C116,286 104,308 88,322 C92,350 114,366 146,372 Z';
      const LAMP = 'M250,-8 C258,-8 262,-2 262,6 C292,12 312,30 316,54 H324 V72 H308 L304,122 H324 V142 H290 L280,156 H220 L210,142 H176 V122 H196 L192,72 H176 V54 H184 C188,30 208,12 238,6 C238,-2 242,-8 250,-8 Z';
      const BEAM = 'M200,70 L-6,18 L-6,176 L200,120 Z', BEAMS = c => p(BEAM, c) + mirror(p(BEAM, c));
      const ARC = 'M16,474 C130,436 370,436 484,474';
      const NM = (c, e = '') => `<path id="mzarc" d="${ARC}" fill="none"/>` + onPath('mzarc', 74, c, FN, 'FAROLEROS', 474, e);
      const PL = 'M126,478 C200,468 300,468 374,478 L362,520 C300,512 200,512 138,520 Z';
      const sil = (c, w) => p(BODY, c, w, c) + p(FR, c, w, c) + p(FL, c, w, c) + p(TL, c, w, c) + p(LAMP, c, w, c) + p(BEAM, c, w, c) + mirror(p(BEAM, c, w, c)) + NM(c, halo(c, w + 14)) + p(PL, c, w, c);
      return box(-28, -30, 556, 572)
        + sil(K, 38) + sil(W, 25) + sil(K, 11)
        // the beams
        + both(p(BEAM, Y, 7, K) + clip('mzb', BEAM, p('M200,88 L-6,64 V132 L200,104 Z', YL) + p('M200,92 L-6,84 V112 L200,100 Z', YH) + p('M200,120 L-6,176 V160 L200,114 Z', YD)))
        // tail and far side
        + p(TL, B, 9, K) + clip('mzt', TL, p('M26,262 C50,262 66,284 72,320 C76,356 100,380 150,392 L150,372 C110,360 92,340 94,316 L114,258 L68,250 Z', BM)) + p(TL, 'none', 7, K)
        + p(FL, B, 9, K) + clip('mzl', FL, p('M44,412 C90,366 130,344 176,326 V350 C130,366 90,390 60,424 Z', BM)) + ln('M66,424 L92,404 M92,426 L116,404', K, 5)
        // body
        + p(BODY, BM, 9, K) + clip('mzo', BODY, p('M100,460 V400 C118,360 146,330 144,290 C140,268 126,252 136,238 C146,207 172,191 195,186 L220,158 C206,196 168,206 164,240 C166,262 176,270 176,296 C178,336 152,372 152,410 V460 Z', B) + p('M272,238 C304,262 324,300 322,344 C322,380 340,414 350,460 H270 C290,410 270,370 262,336 C252,296 250,262 272,238 Z', BL) + p('M290,250 C314,280 326,316 320,352 C320,372 328,394 336,416 C312,390 300,364 294,332 C288,302 280,274 290,250 Z', BH)
          + ln('M200,330 C190,360 184,384 184,410 M224,346 C216,372 214,392 214,414', BD, 6))
        + p(FR, BM, 9, K) + '<g>' + ln('M288,184 L316,176 M292,197 L322,197 M290,209 L316,217', K, 5) + '</g>' + clip('mzr', FR, p('M310,330 C352,340 404,362 450,410 L436,416 C400,376 350,356 310,350 Z', BL)) + ln('M432,424 L408,404 M406,424 L382,402', K, 5)
        // face, looking up
        + '<g transform="translate(250 152) scale(1.3) translate(-250 -152)">' + p('M246,158 C268,160 286,174 284,192 C280,206 262,210 250,202 C238,192 236,170 246,158 Z', BL) + ln('M286,184 C274,206 250,222 224,216', K, 7) + dot(262, 176, 3, K) + dot(270, 186, 3, K) + dot(256, 188, 3, K)
        + dot(215, 199, 13, K) + dot(211, 194, 5, W) + dot(219, 204, 2.6, W) + ln('M196,190 C202,180 214,178 224,182', BD, 6) + p('M174,232 C164,238 160,252 166,262 C178,258 184,244 174,232 Z', BD, 5, K)
        + p('M234,152 C240,142 262,142 268,152 C268,166 256,170 250,170 C244,170 234,166 234,152 Z', K) + ln('M244,152 H254', BL, 4) + '</g>'
        // the lamp room of the light
        + p(LAMP, K, 9, K) + p('M200,74 H300 L296,122 H204 Z', YH) + dot(250, 98, 34, YL, 0) + dot(250, 98, 24, Y, 5, YD) + dot(250, 98, 13, W) + ln('M222,74 L224,122 M278,74 L276,122', K, 6)
        + p('M192,54 C196,32 218,16 250,16 C282,16 304,32 308,54 Z', R) + p('M192,54 C196,32 218,16 250,16 C222,24 212,38 212,54 Z', '#F28468') + dot(250, 5, 8, Y) + p('M182,56 H318 V69 H182 Z', Y) + p('M182,125 H318 V138 H182 Z', Y) + p('M182,64 H318 V69 H182 Z M182,133 H318 V138 H182 Z', YD) + p('M216,142 H284 L278,152 H222 Z', YD)
        // the name
        + NM(K, halo(K, 30)) + '<linearGradient id="mzg" gradientUnits="userSpaceOnUse" x1="0" y1="390" x2="0" y2="470"><stop offset=".52" stop-color="' + YH + '"/><stop offset=".52" stop-color="' + YL + '"/><stop offset=".78" stop-color="' + YL + '"/><stop offset=".78" stop-color="' + Y + '"/></linearGradient>' + NM('url(#mzg)') + p(PL, R, 8, K) + text(250, 508, 34, W, 'Berlin Sans FB, DejaVu Sans, sans-serif', 'MAZATLÁN', fit(196) + ' font-weight="bold"'); } };

  // ---------- Boise: the spud on the spud ----------
  out['boise_spuds_1997.png'] = { colors: ['#6B4226', '#F2C14E', '#FFFFFF'],
    about: 'A spud on a spud. The word meant a short knife in the 1400s, and by the 1600s a sharp tool on a handle for cutting roots and digging. The potato only got the name in the 1840s, and one explanation is that it was called after the thing that dug it up. So the 1997 crest is a digging spade, with an Idaho russet across the blade, and the leaves and white flowers of the plant it came from on either side.',
    svg: () => { const B = '#6B4226', BM = '#8E5C36', BL = '#B98352', BH = '#E2B682', BD = '#472814', K = '#1F0F06', Y = '#F2C14E', YL = '#FFE08F', YH = '#FFF6D2', YD = '#BD8420', W = '#FFFFFF', G = '#3E7A35', GL = '#79B254', GD = '#22501F', FN = 'Showcard Gothic, Rockwell Extra Bold, DejaVu Sans, sans-serif';
      const BLADE = 'M96,128 H206 L214,112 H286 L294,128 H404 C418,128 424,138 422,152 C424,250 426,330 392,400 C362,460 306,500 250,532 C194,500 138,460 108,400 C74,330 76,250 78,152 C76,138 82,128 96,128 Z';
      const SH = 'M226,40 H274 V150 H226 Z', GRIP = 'M160,-40 H340 C356,-40 362,-26 356,-12 L330,38 C322,52 308,58 290,58 H210 C192,58 178,52 170,38 L144,-12 C138,-26 144,-40 160,-40 Z', HOLE = 'M190,-4 H310 L296,24 C292,30 286,32 280,32 H220 C214,32 208,30 204,24 Z';
      const POT = 'M34,296 C20,232 66,186 140,184 C196,182 236,170 292,166 C376,158 458,186 472,254 C484,330 430,388 356,394 C300,400 262,410 200,412 C118,416 44,378 34,296 Z';
      const leaf = (x, y, a, s, c) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">` + (c ? p('M0,0 C-40,-20 -46,-76 0,-112 C46,-76 40,-20 0,0 Z', c[0], c[1], c[0]) : p('M0,0 C-40,-20 -46,-76 0,-112 C46,-76 40,-20 0,0 Z', G, 9, K) + p('M0,-6 C36,-24 38,-72 0,-104 Z', GL) + ln('M0,0 V-96 M0,-30 L-20,-48 M0,-30 L20,-48 M0,-56 L-17,-72 M0,-56 L17,-72', GD, 5)) + '</g>';
      const LV = [[112, 226, -58, 1.05], [128, 214, -22, 1.12], [388, 214, 58, 1.05], [372, 204, 22, 1.12]];
      const flower = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">` + range(5, i => `<g transform="rotate(${i * 72})">` + p('M0,-4 C-22,-14 -22,-36 0,-46 C22,-36 22,-14 0,-4 Z', W, 7, K) + ln('M0,-14 V-30', '#D9C9E8', 5) + '</g>') + dot(0, 0, 13, Y, 6, K) + dot(-3, -3, 4, YH) + '</g>';
      const N = (c, e = '') => `<g transform="rotate(-3 250 280)">` + text(252, 330, 134, c, FN, 'SPUDS', fit(384) + e) + '</g>';
      const sil = (c, w) => p(BLADE, c, w, c) + p(SH, c, w, c) + p(GRIP, c, w, c) + p(POT, c, w, c) + LV.map(q => leaf(...q, [c, w])).join('');
      const eyes = [[92, 238, 20], [150, 212, -6], [330, 190, -8], [424, 226, 24], [440, 296, -30], [100, 352, 20], [226, 386, 0], [360, 368, -8]];
      return box(-4, -58, 508, 610)
        + sil(K, 38) + sil(W, 25) + sil(K, 11)
        // handle
        + p(GRIP, BM, 9, K) + clip('bog', GRIP, p('M140,-44 H360 V-26 H140 Z', BL) + p('M160,40 H340 V60 H160 Z', BD) + ln('M170,-16 C220,-22 280,-10 330,-18 M200,46 C230,42 270,48 300,44', B, 5)) + `<g>` + p(HOLE, W, 8, K) + '</g>' + p(SH, BM, 9, K) + p('M232,62 H246 V120 H232 Z', BL) + p('M260,62 H270 V120 H260 Z', B)
        // blade
        + p(BLADE, Y, 10, K) + clip('bob', BLADE, p('M250,110 H430 V400 L250,540 Z', YD, 0, 'none', ' opacity=".55"') + p('M76,126 H210 V142 H76 Z M290,126 H424 V142 H290 Z', YH) + p('M92,150 C88,250 92,330 120,392 C148,446 200,480 250,510 L250,494 C204,466 160,436 136,386 C112,330 108,250 110,150 Z', YH) + p('M236,112 H264 V420 L250,452 L236,420 Z', YL, 6, YD)) + p(BLADE, 'none', 8, K)
        + LV.map(q => leaf(...q)).join('') + flower(92, 148, .78) + flower(410, 142, .78)
        // the potato
        + p(POT, BM, 10, K) + clip('bop', POT, p('M20,306 C60,384 200,390 300,372 C400,358 470,330 480,256 V430 H20 Z', B) + p('M60,240 C80,200 150,196 210,192 C280,184 340,172 410,190 C340,188 290,206 220,212 C150,216 90,216 60,262 Z', BL) + p('M150,199 C200,196 260,186 320,182 C270,196 210,204 150,206 Z', BH)
          + range(80, i => { const x = 40 + (i * 83) % 430, y = 180 + (i * 47) % 226; return ln(`M${x},${y} l${4 + i % 6},${i % 3 - 1}`, i % 3 ? BD : BL, 3.5); })) + eyes.map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})">` + ln('M-15,0 C-8,-10 8,-10 15,0', BD, 6) + ln('M-8,4 C-4,8 4,8 8,4', K, 5) + '</g>').join('') + p(POT, 'none', 8, K)
        // lettering
        + N(K, halo(K, 28)) + `<g transform="translate(0 7)">${N(YD, halo(YD, 7))}</g>` + N(YH, halo(YH, 5)) + text(250, 456, 44, K, 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif', 'BOISE', fit(160) + ' font-weight="bold"'); } };

  // ---------- the 1997 All-Star Game, in Bordeaux ----------
  out['allstar_1997.png'] = { colors: ['#8A1538', '#C5A253', '#4C9A86'],
    about: 'Bordeaux hosts the 1997 All-Star Game, the Match des étoiles, and the logo is a horse out of the fountains of the Monument aux Girondins, put up between 1894 and 1902 on the Place des Quinconces. The bronze horses there have webbed feet and the tails of sea creatures, and water comes out of their noses. In the summer of 1943, during the German occupation, they were taken down to be melted for their metal and sent to a foundry in Angers. The founder kept them instead. They came home in July 1945 and then sat in storage for almost forty years, until people in Bordeaux had campaigned long enough to get them put back, in 1983. The green is what weather does to bronze. The gold mane is ours.',
    svg: () => { const G = '#4C9A86', GL = '#83C9B2', GH = '#D4F3E4', GM = '#347565', GD = '#1F5148', K = '#0A211E', BZ = '#C5A253', BL = '#EBCF86', BH = '#FFF1C6', BD = '#8A6A26', C = '#8A1538', CL = '#B93A5C', CD = '#5A0A22', W = '#FFFFFF', A = '#BFE6F2', AD = '#6CB3CE', FN = 'Perpetua Titling MT, Castellar, DejaVu Serif, serif';
      const NECK = 'M262,58 C292,52 316,72 336,98 C356,120 382,142 406,164 C420,180 422,206 410,218 C400,230 384,230 372,222 C358,214 346,210 334,212 C342,222 356,228 370,238 C380,250 372,268 354,268 C332,268 312,256 298,240 C290,242 282,242 274,240 C282,270 312,296 318,336 C322,372 308,400 296,424 V460 H120 V424 C112,360 112,290 128,226 C146,154 190,72 262,58 Z';
      const EAR = 'M266,66 C256,40 262,16 280,-2 C294,20 298,46 288,72 Z', EAR2 = 'M292,66 C292,44 302,26 320,16 C326,38 320,60 308,78 Z';
      const MANE = 'M286,60 C262,40 226,44 200,64 C182,58 158,64 146,82 C158,82 166,86 170,92 C146,96 122,112 114,138 C128,132 140,134 146,140 C122,152 104,176 104,204 C116,194 130,194 136,200 C114,218 100,246 106,276 C116,262 128,260 136,264 C118,290 110,318 120,350 C140,330 160,300 172,262 C184,218 200,170 232,138 C248,122 262,112 268,100 C284,108 296,118 306,134 C314,106 306,76 286,60 Z';
      const L1 = 'M262,322 C300,298 346,292 392,300 C410,304 416,318 410,332 L396,372 L424,412 C414,418 404,416 396,410 C392,420 380,424 370,418 C362,424 348,422 342,412 L366,374 L368,342 C336,344 306,358 276,378 Z';
      const L2 = 'M290,292 C324,262 374,240 422,240 C440,242 448,254 446,268 L442,304 L482,336 C474,344 464,346 454,342 C454,352 444,360 432,356 C426,364 412,364 402,356 L412,312 L408,284 C372,290 338,306 312,326 Z';
      const TAIL = 'M150,424 C96,418 58,386 52,340 C48,308 62,286 60,262 C34,262 10,244 2,212 C28,206 48,212 62,226 C64,202 80,184 108,178 C116,208 106,236 86,254 C98,288 90,310 102,332 C114,352 136,358 160,356 Z';
      const RIM = 'M22,412 H478 C490,412 496,420 496,430 C496,442 490,450 478,450 H22 C10,450 4,442 4,430 C4,420 10,412 22,412 Z', BOWL = 'M34,450 H466 C462,510 416,556 330,572 L346,596 H154 L170,572 C84,556 38,510 34,450 Z';
      const WAT = 'M24,414 C30,392 54,386 70,398 C80,378 108,376 120,392 C134,372 164,372 176,390 C192,374 220,376 230,392 C246,374 276,376 286,394 C300,380 326,380 336,396 C350,382 376,384 384,398 C400,384 424,386 432,400 C450,390 472,398 476,414 Z';
      const JET = 'M404,196 C430,182 456,186 474,206 C486,220 488,238 482,252 C478,236 468,224 452,218 C462,232 462,244 456,254 C448,232 428,214 400,208 Z';
      const DN = s => '<g transform="translate(0 24)">' + s + '</g>';
      const T = (y, z, t, w, c, e = '') => text(250, y, z, c, FN, t, fit(w) + ' font-weight="bold"' + e);
      const sil = (c, w) => [NECK, EAR, EAR2, MANE, L1, L2, TAIL, JET].map(d => p(d, c, w, c)).join('') + DN([RIM, BOWL, WAT].map(d => p(d, c, w, c)).join(''));
      return box(-20, -24, 540, 666)
        + sil(K, 38) + sil(W, 25) + sil(K, 11)
        // tail
        + p(TAIL, G, 9, K) + clip('bxt', TAIL, p('M150,430 C96,424 50,386 48,340 C46,308 60,286 60,262 L76,262 C74,300 72,340 90,366 C110,388 134,392 160,392 V430 Z', GM) + range(9, i => { const q = [[128, 392], [104, 376], [86, 352], [78, 326], [80, 300], [78, 276]][i % 6]; return i < 6 ? ln(`M${q[0] - 14},${q[1] + 4} q14,-20 28,2`, GD, 5) : ''; }) + p('M14,216 C36,216 52,224 62,240 L66,232 C70,210 84,196 102,190 C104,212 92,238 74,252 C50,254 26,240 14,216 Z', GL) + ln('M24,222 L62,248 M44,218 L66,246 M98,198 L74,246 M80,204 L70,244', GM, 5)) + p(TAIL, 'none', 7, K)
        // far leg
        + p(L2, GM, 9, K) + clip('bxf', L2, p('M290,292 C324,262 374,240 422,240 L446,252 C390,254 340,276 300,308 Z', G) + p('M410,310 L442,304 L482,336 L402,360 Z', BD) + ln('M428,316 L432,354 M438,312 L456,342', K, 5)) + p(L2, 'none', 7, K)
        // neck and head
        + p(EAR2, GM, 8, K) + p('M332,210 L374,222 L364,238 Z', CD, 7, K) + p(NECK, G, 9, K) + clip('bxn', NECK, p('M274,236 C282,270 312,296 318,336 C322,372 308,400 296,424 H232 C262,380 270,330 250,290 C240,262 244,240 258,222 C264,232 270,236 274,236 Z', GL) + p('M292,250 C304,280 312,300 312,336 C314,366 300,392 288,410 C300,360 296,320 280,286 C274,270 280,258 292,250 Z', GH) + p('M120,424 C112,360 112,290 128,226 L190,150 C172,240 172,330 196,424 Z', GM)
          + p('M290,64 C320,76 340,106 364,130 C384,148 408,164 414,182 L396,186 C360,158 330,130 306,104 Z', GL) + p('M300,74 C324,92 340,114 360,138 C342,126 320,106 300,86 Z', GH) + p('M258,170 C256,206 270,232 296,226 C320,214 316,196 306,184 C290,204 268,200 258,170 Z', GM) + p('M300,238 C322,256 346,264 370,256 V274 H296 Z', GM) + p('M384,226 C402,232 414,222 418,206 V240 H384 Z', GM)
          + ln('M196,372 C214,340 222,306 220,270 M172,380 C186,350 194,320 194,290', GD, 6))
        + p(EAR, G, 8, K) + p('M278,16 C286,32 288,50 282,64 C272,54 270,34 278,16 Z', GD)
        + p('M296,120 C308,110 326,116 332,130 C320,138 304,136 296,120 Z', W, 5, K) + dot(318, 126, 6, K) + ln('M288,112 C302,98 324,102 338,118', K, 7) + p('M386,178 C396,172 408,182 408,194 C396,198 384,190 386,178 Z', K) + ln('M378,170 C388,164 402,168 410,178', GD, 5) + ln('M362,206 C374,214 388,218 400,212', GD, 5) + p('M348,212 l3,11 l8,-7 l3,11 l8,-6 Z', W, 3, K)
        // mane
        + p(MANE, BZ, 9, K) + clip('bxm', MANE, ln('M282,70 C240,60 204,84 184,116 M214,92 C184,116 168,146 160,176 M186,144 C160,172 148,204 144,236 M168,196 C148,224 138,254 134,290 M158,250 C146,276 136,300 130,326', BD, 6) + ln('M270,60 C236,54 212,68 194,84 M190,80 C176,74 166,76 158,80 M160,106 C142,110 130,120 124,130 M136,160 C122,172 114,184 112,192 M126,218 C114,234 110,248 110,262', BH, 6) + p('M288,64 C304,82 308,106 304,126 C298,104 288,88 272,80 Z', BL)) + p(MANE, 'none', 7, K)
        // near leg
        + p(L1, G) + ln(L1.replace('M262,322', 'M276,313').replace(/C336,344.*$/, 'C340,344 324,350 306,360'), K, 9) + clip('bxl', L1, p('M262,322 C300,298 346,292 392,300 L412,312 C360,306 312,318 272,344 Z', GL) + p('M300,306 C330,298 356,298 380,302 C350,304 324,310 300,320 Z', GH) + p('M364,376 L398,370 L430,416 L336,430 Z', BL) + ln('M376,380 L370,418 M386,378 L398,410', K, 5)) 
        // water
        + DN( p(WAT, A, 8, K) + ln('M40,408 C46,398 56,398 64,406 M92,404 C98,392 108,390 114,398 M146,402 C152,388 164,386 170,396 M202,402 C208,388 220,388 224,398 M256,404 C262,390 274,388 280,400 M310,404 C316,392 326,392 330,402 M358,406 C364,394 374,394 380,404 M406,406 C412,396 422,396 428,404', W, 6)
        // the basin
        + p(BOWL, C, 9, K) + clip('bxb', BOWL, p('M34,450 H90 C96,500 130,548 190,572 L154,600 H80 Z', CL) + p('M466,450 H410 C404,500 370,548 310,572 L346,600 H480 Z', CD) + p('M30,448 H470 V462 H30 Z', CD) + p('M150,572 H350 V600 H150 Z', BZ) + p('M150,590 H350 V600 H150 Z', BD)) + p(BOWL, 'none', 7, K) + p(RIM, BZ, 9, K) + clip('bxr', RIM, p('M0,412 H500 V422 H0 Z', BH) + p('M0,438 H500 V452 H0 Z', BD)) + p(RIM, 'none', 7, K)
        + T(442, 27, 'MATCH DES', 170, K) + T(520, 62, 'ÉTOILES', 330, K, halo(K, 12)) + T(520, 62, 'ÉTOILES', 330, BH) + T(557, 26, 'BORDEAUX 1997', 216, BL)) + p(JET, A, 7, K) + ln('M416,200 C436,196 456,204 468,220', W, 5); } };

  // Accents and Persian as numeric references, so a page with no declared encoding cannot garble them.
  for (const l of Object.values(out)) { const draw = l.svg; l.svg = () => draw().replace(/[^\x00-\x7f]/g, c => `&#${c.codePointAt(0)};`); }
  return out;
};
