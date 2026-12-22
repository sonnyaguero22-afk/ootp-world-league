// 1982: the two clubs that join, Toledo and Daegu, and the All-Star Game in Torreón. Each has an outline of its own;
// `data-edge` marks what the renderer trims to.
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
  const polar = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)];
  const flipX = s => s + `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;

  // ---------- Toledo: the coot at the blowpipe ----------
  out['toledo_mud_hens.png'] = { colors: ['#31424F', '#7FD1C4', '#FFFFFF'],
    about: 'A mud hen is the American coot, a stout gray bird of the marshes with a white bill. Toledo\'s ball club of 1896 played at Bay View Park, next to a marsh full of them, and the name has stayed with the city\'s baseball for most of the years since. The other thing Toledo is known for is glass. Edward Drummond Libbey brought the New England Glass Company here from Massachusetts in 1888, and in 1903 a company opened to put the automatic bottle machine of one of his men, Michael Owens, to work. So the bird has taken a job in the Glass City: cheeks full, one lobed foot on the blowpipe, it blows a bubble of aqua glass with the club\'s name in it, still orange where it meets the hot iron. The cattails are from the marsh. The club joined in 1982.',
    svg: () => { const D = '#31424F', DD = '#1F2C36', DL = '#5C7485', A = '#7FD1C4', AL = '#C4EFE7', AD = '#3F9E95', W = '#FFFFFF', K = '#111A21', O = '#F58A2B', Y = '#FFD257', F = '#A9B84A', FD = '#6F7F27', R = '#C8202F', B = '#8A5A34', BL = '#B98352', I = '#D5DCE0';
      const CO = 'Cooper Black, Rockwell Extra Bold, DejaVu Serif, serif';
      const GL = 'M20,384 C14,322 92,276 214,270 C286,266 346,274 388,290 C398,288 404,276 414,262 L440,286 C430,298 428,308 436,318 C462,336 480,358 480,386 C480,452 380,492 246,492 C112,492 26,452 20,384 Z';
      const BODY = 'M34,214 C52,208 74,204 96,206 C126,186 152,172 172,140 C184,96 220,76 262,92 C300,110 300,150 292,186 C312,214 326,250 324,300 C250,330 130,330 82,290 C72,262 56,240 34,214 Z';
      const TAIL = 'M112,214 L30,176 L34,206 L14,216 L38,232 L34,254 L104,276 Z';
      const HEAD = 'M-54,4 C-54,-34 -30,-54 2,-54 C28,-54 46,-40 52,-20 C60,-2 56,40 24,50 C-14,60 -54,44 -54,4 Z';
      const BILL = 'M14,-54 C32,-68 54,-56 62,-36 C92,-32 118,-12 124,8 C112,26 84,36 46,34 C36,16 36,-2 34,-16 C32,-34 24,-46 14,-54 Z';
      const PIPE = 'M306,174 L428,276';
      const reed = (d, x, y, a) => [d, at(x, y, a, 1, `<rect x="-13" y="-38" width="26" height="76" rx="13" fill="${B}" stroke="${K}" stroke-width="7"/>` + ln('M-4,-24 V22', BL, 5)), at(x, y, a, 1, `<rect x="-13" y="-38" width="26" height="76" rx="13"/>`), a];
      const R1 = reed('M456,330 C460,250 456,170 446,80', 447, 104, -4), R2 = reed('M416,300 C412,240 408,190 398,130', 402, 152, -7);
      const BLADE = 'M464,340 C468,280 474,226 496,172 C498,230 494,290 482,350 Z';
      const sil = (c, w) => [GL, BODY, TAIL, BLADE].map(d => p(d, c, w, c)).join('') + at(214, 108, 33, 1, p(HEAD, c, w, c) + p(BILL, c, w, c)) + ln(PIPE, c, 16 + w) + [R1, R2].map(r => ln(r[0], c, 10 + w) + `<g fill="${c}" stroke="${c}" stroke-width="${w}">${r[2]}</g>`).join('') + ln('M446,70 L443,44 M398,118 L393,92', c, 6 + w);
      const toe = (d, lobes) => ln(d, K, 18) + lobes.map(([x, y, r]) => dot(x, y, r, F, 5, K)).join('') + ln(d, F, 9) + lobes.map(([x, y, r]) => dot(x, y, r - 2.4, F)).join('');
      return box(0, 26, 500, 484) + sil(K, 38) + sil(W, 24) + sil(K, 9)
        // the marsh
        + p(BLADE, AD, 6, K) + [R2, R1].map(r => ln(r[0], K, 13) + ln(r[0], FD, 6)).join('') + ln('M446,70 L443,44 M398,118 L393,92', K, 11) + ln('M446,70 L443,46 M398,118 L393,94', BL, 4) + R2[1] + R1[1]
        // the bird
        + p(TAIL, W, 7, K) + p('M112,214 L30,176 L36,206 L72,226 Z', DD, 5, K) + p(BODY, D, 8, K)
        + clip('tol82b', BODY, p('M330,150 C288,190 270,250 280,330 H340 Z', DL) + ln('M170,150 C160,172 146,186 128,198', DL, 7) + ln('M196,166 C188,178 180,186 172,192 M218,176 C212,190 204,200 194,208 M242,178 C240,194 234,206 226,216', DL, 5))
        + p('M58,222 C96,196 150,196 196,222 C220,238 230,262 226,292 C168,300 96,290 58,222 Z', DD, 7, K) + ln('M84,228 C120,214 160,222 196,248 M100,250 C132,240 164,248 194,272 M122,272 C146,266 166,270 184,284', DL, 7) + ln('M66,226 C98,250 122,276 150,292', W, 5)
        // the blowpipe, cool to hot
        + ln(PIPE, K, 26) + ln(PIPE, '#7F95A3', 14) + ln('M392,243 L424,272', O, 12) + ln('M410,260 L424,272', Y, 9) + ln('M318,180 L384,238', '#DCE6EB', 4)
        + at(214, 108, 33, 1, p(HEAD, DD, 8, K) + p('M-40,-14 C-34,-36 -14,-44 6,-42 C-8,-34 -22,-24 -28,-8 Z', DL) + p('M44,20 C46,46 20,60 -6,48 C-22,38 -16,14 4,10 C20,6 36,10 44,20 Z', D, 6, K) + ln('M-2,26 C2,20 10,17 18,18', DL, 6)
          + p(BILL, W, 7, K) + p('M42,4 C70,2 96,4 121,9 C108,24 82,33 48,31 C44,22 42,14 42,4 Z', I) + ln('M42,4 C70,1 94,3 116,8', K, 5) + p('M94,-20 L106,-11 C101,2 101,10 103,21 L90,27 C86,10 88,-6 94,-20 Z', '#7A2B2B') + el(42, -46, 9, 6, '#9A2F28')
          + dot(8, -18, 16, R, 6, W) + dot(8, -18, 19, 'none', 4, K) + dot(12, -17, 7.5, K) + dot(15, -21, 3.6, W))
        // one foot on the pipe, with the lobes that coots have instead of webs
        + ln('M268,268 C304,272 336,266 360,242', K, 24) + ln('M268,268 C304,272 336,266 360,242', F, 13) + ln('M296,265 v10 M314,264 l3,10 M332,258 l5,9', FD, 4)
        + toe('M356,244 C346,222 350,200 364,188', [[349, 218, 12], [363, 190, 11]]) + toe('M356,244 C372,216 392,206 414,208', [[378, 216, 13], [408, 207, 12]]) + toe('M356,244 C378,240 398,246 410,262', [[381, 242, 13], [406, 258, 11]]) + dot(357, 243, 11, F)
        + ln('M364,188 l3,-12 M414,208 l11,3 M410,262 l3,10', K, 6)
        // the bubble
        + p(GL, A, 9, K) + clip('tol82g', GL, p('M0,400 C60,480 420,490 500,380 V520 H0 Z', AD) + p('M352,250 H470 V330 C440,346 392,330 352,284 Z', O) + p('M392,250 H460 V306 C430,318 408,304 392,284 Z', Y) + ln('M376,288 C396,322 426,334 462,336', AL, 7)
          + p('M36,372 C40,326 104,292 200,286 C120,304 72,330 60,378 C56,392 36,390 36,372 Z', W) + ln('M222,285 H262', W, 9) + p('M96,470 C190,494 330,492 410,456 C340,474 190,482 96,470 Z', AL) + dot(452, 400, 9, AL) + dot(444, 424, 5, AL) + dot(48, 414, 6, AL)) + ln(GL, K, 7)
        + text(251, 408, 104, W, CO, 'Mud Hens', fit(368) + halo(K, 20)) + text(251, 408, 104, W, CO, 'Mud Hens', fit(368) + halo(D, 9))
        + text(250, 455, 34, W, CO, 'TOLEDO', fit(168) + halo(K, 11)); } };

  // ---------- Daegu: the cloud that came with music ----------
  out['daegu_thunder.png'] = { colors: ['#2C2F6B', '#D9E021', '#FFFFFF'],
    about: 'Bisan-dong, a neighborhood in the west of Daegu, has a story about its name. A woman washing clothes at the stream heard music in the western sky, looked up and saw a cloud in the shape of a mountain flying toward her. She cried out, and it came down and became a hill. They called it Nalmoe, the mountain that flew, and Bisan is the same name in Chinese characters. The neighborhood is also the home of Nalmoe Bukchum, a dance that grew out of its village rites and is danced to drums, a dozen of them, by dancers in white with white bands around their heads; the city listed it as part of its heritage in 1984. The club\'s thunder is that cloud, with its three peaks, a dancer\'s headband and white sleeves, and a drum. The yellow cords zigzag around the drum like lightning, and the skin has the city\'s name, 대구. The club joined in 1982.',
    svg: () => { const N = '#2C2F6B', ND = '#1A1C47', NL = '#5A5FB4', NLL = '#9EA3DE', Y = '#D9E021', YD = '#A3AA0C', W = '#FFFFFF', C = '#FBFAEE', K = '#0E0F2A', G = '#C9CDE8', WD = '#B5622F', R = '#D8343A';
      const KO = 'WenQuanYi Zen Hei, Malgun Gothic, sans-serif', EN = 'Impact, DejaVu Sans, sans-serif';
      const cx = 250, cy = 432;
      const CL = 'M84,304 C44,300 32,258 58,238 C44,212 62,184 88,186 C88,150 128,138 146,164 C140,134 150,112 164,106 C158,72 184,52 206,58 C212,14 288,14 294,58 C316,52 342,72 336,106 C350,112 360,134 354,164 C372,138 412,150 412,186 C438,184 456,212 442,238 C468,258 456,300 416,304 C400,350 100,350 84,304 Z';
      const SPIKE = [150, 178, 226, 182, 220, 178, 214, 184, 214, 178, 220, 182, 226, 178];
      const BURST = 'M' + SPIKE.map((r, i) => polar(cx, cy, r, -90 + i * 360 / 14).map(n1).join(',') + ' L' + polar(cx, cy, 146, -90 + (i + .5) * 360 / 14).map(n1).join(',')).join(' L') + ' Z';
      const ARM = 'M96,268 C56,276 22,262 20,226 C19,204 24,190 32,176', STK = 'M34,166 L96,56';
      const SL = 'M112,262 C84,268 62,250 62,218 L60,186 L4,178 C-12,240 6,308 62,322 C88,328 112,322 128,312 Z';
      const sil = (c, w) => p(CL, c, w, c) + p(BURST, c, w, c) + flipX(p(SL, c, w, c) + ln(STK, c, 15 + w) + dot(34, 166, 27, c, w, c) + dot(98, 52, 10, c, w, c));
      const stick = ln(STK, K, 22) + ln(STK, WD, 11) + ln('M40,150 L92,58', '#E09A5E', 3.5) + dot(98, 52, 12, WD, 6, K);
      const fist = p('M8,158 C10,142 24,138 36,142 L54,150 C64,156 62,170 58,178 C56,190 46,196 34,194 L16,190 C4,184 4,170 8,158 Z', NL, 7, K) + ln('M30,156 L58,166 M26,168 L56,178', K, 5);
      const sleeve = p(SL, W, 7, K) + ln('M18,208 C14,250 28,288 64,300 M40,206 C38,242 48,268 78,282', G, 6) + p('M4,178 L60,186 L61,202 L2,194 Z', Y, 5, K);
      const lace = (r0, r1, n) => 'M' + Array.from({ length: n * 2 + 1 }, (_, i) => polar(cx, cy, i % 2 ? r1 : r0, -90 + i * 180 / n).map(n1).join(',')).join(' L');
      return box(-26, 4, 552, 660) + sil(K, 40) + sil(W, 25) + sil(K, 9)
        + flipX(stick) + p(CL, '#7E83CF', 8, K)
        + clip('dae82', CL, p('M0,360 V270 C60,300 100,250 130,262 C160,230 200,256 250,250 C300,256 340,230 370,262 C400,250 440,300 500,270 V360 Z', NL) + p('M0,370 V312 C80,320 120,290 160,300 H340 C380,290 420,320 500,312 V370 Z', N)
          + p('M172,104 C162,78 186,60 212,68 C216,28 280,22 288,60 C262,44 236,56 232,84 C208,76 190,84 172,104 Z', W) + p('M94,200 C94,160 126,150 142,174 C120,168 110,182 108,206 C84,196 66,212 72,240 C54,216 68,194 94,200 Z', W) + p('M366,178 C378,152 404,160 406,190 C392,176 378,174 366,178 Z M416,194 C436,194 444,214 434,234 C434,212 428,200 416,194 Z', W))
        // the headband
        + p('M346,114 C366,92 392,98 408,78 C416,104 398,124 372,130 C390,132 408,142 412,160 C386,166 358,152 346,134 Z', W, 7, K) + ln('M362,118 C376,110 390,108 400,96 M364,134 C378,142 388,148 398,152', G, 4)
        + p('M158,112 C206,90 294,90 342,112 L350,142 C296,118 204,118 150,142 Z', W, 7, K) + ln('M166,128 C210,109 290,109 334,128', G, 4) + dot(348, 126, 14, W, 6, K)
        // the face
        + flipX(p('M168,170 C176,146 222,148 230,178 C228,200 178,204 168,170 Z', W, 7, K) + dot(206, 177, 14, K) + dot(210, 172, 5, W) + ln('M154,152 C176,136 208,142 232,166', K, 13) + p('M118,216 C122,206 146,206 150,216 C146,226 122,226 118,216 Z', '#D98BC0'))
        + p('M200,206 C222,216 278,216 300,206 C302,250 280,274 250,274 C220,274 198,250 200,206 Z', K, 7, K) + p('M210,215 C232,222 268,222 290,215 L288,228 C266,234 234,234 212,228 Z', W) + p('M222,258 C230,242 270,242 278,258 C264,272 236,272 222,258 Z', R)
        // the sound, and the drum
        + p(BURST, Y, 8, K) + dot(cx, cy, 144, K) + dot(cx, cy, 136, N) + ln(lace(131, 108, 16), K, 11) + ln(lace(131, 108, 16), Y, 5.5) + dot(cx, cy, 107, W, 8, K) + dot(cx, cy, 100, C) + `<circle cx="${cx}" cy="${cy}" r="94" fill="none" stroke="${G}" stroke-width="4"/>`
        + `<text x="250" y="452" lang="ko" font-family="${KO}" font-weight="bold" font-size="100" fill="${N}" text-anchor="middle"${fit(168)}${halo(N, 5)}>대구</text>` + text(250, 494, 32, K, EN, 'THUNDER', fit(126))
        + flipX(sleeve + fist); } };

  // ---------- Torreón: the noa ----------
  out['allstar_1982.png'] = { colors: ['#2F7043', '#C9285F', '#FFC63A', '#E9D3A6'],
    about: 'Torreón hosts the 1982 All-Star Game, the Juego de Estrellas, and its star is a plant. The noa is what people in the Laguna country call Agave victoriae-reginae, a small agave of northern Mexico with stiff leaves edged in white, as if somebody had drawn them with a ruler. It is generally said to have given its name to the Cerro de las Noas, the hill over the city. Seen from above, the leaves open point by point, and here the five youngest at the heart have caught the evening sun. It grows on limestone, so the name of the game is cut in limestone. Collectors prize the noa, and Mexico now lists it as endangered.',
    svg: () => { const G = '#2F7043', GD = '#1A4A2E', GL = '#5FA25A', W = '#FFFDF2', K = '#14211A', O = '#F0672B', M = '#C9285F', Y = '#FFC63A', YL = '#FFD95E', YD = '#EE9A1C', S = '#E9D3A6', SL = '#FFF3D2', SD = '#B98F5A', B = '#4A2616';
      const FN = 'Berlin Sans FB, DejaVu Sans, sans-serif', cx = 250, cy = 212;
      // A leaf pointing up from the heart, r long and w half wide
      const L = (r, w) => `M${-w * .62},-14 C${-w * 1.02},${n1(-r * .42)} ${-w * 1.05},${n1(-r * .62)} ${n1(-w * .74)},${n1(-r * .78)} L-5,${n1(-r + 7)} L0,${-r - 9} L5,${n1(-r + 7)} L${n1(w * .74)},${n1(-r * .78)} C${w * 1.05},${n1(-r * .62)} ${w * 1.02},${n1(-r * .42)} ${w * .62},-14 Z`;
      const leaf = (a, r, w, c, hi, lo) => at(cx, cy, a, 1, p(L(r, w), c, 8, K) + p(`M0,-14 L0,${-r + 6} L${n1(w * .7)},${n1(-r * .77)} C${w},${n1(-r * .62)} ${n1(w * .95)},${n1(-r * .42)} ${n1(w * .56)},-14 Z`, lo)
        + ln(`M${n1(-w * .8)},${n1(-r * .5)} C${n1(-w * .84)},${n1(-r * .64)} ${n1(-w * .7)},${n1(-r * .72)} ${n1(-w * .56)},${n1(-r * .78)} L0,${n1(-r + 10)} L${n1(w * .56)},${n1(-r * .78)} C${n1(w * .7)},${n1(-r * .72)} ${n1(w * .84)},${n1(-r * .64)} ${n1(w * .8)},${n1(-r * .5)}`, hi, 4.6)
        + ln(`M0,${n1(-r + 14)} L${n1(-w * .3)},${n1(-r * .66)} L0,${n1(-r * .5)}`, hi, 3.4) + p(`M-5,${n1(-r + 5)} L0,${-r - 10} L5,${n1(-r + 5)} Z`, K, 3, K));
      const ringOf = (n, off, r, w, c, lo) => range(n, i => leaf(off + i * 360 / n, r, w, c, W, lo));
      const ROCK = 'M22,356 L70,330 L128,338 L176,322 L252,334 L318,320 L372,336 L430,326 L480,358 L472,414 L484,452 L452,494 L392,488 L330,500 L250,492 L176,502 L104,490 L48,496 L18,452 L30,408 Z';
      const TIPS = range(13, i => at(cx, cy, i * 360 / 13, 1, p(L(200, 44), 'CC')));
      const sil = (c, w) => `<g stroke="${c}" stroke-width="${w}" stroke-linejoin="round">${TIPS.replace(/fill="CC" stroke="none" stroke-width="0"/g, `fill="${c}"`)}</g>` + dot(cx, cy, 176, c, w, c) + p(ROCK, c, w, c);
      return box(-6, -20, 512, 542) + sil(K, 36) + sil(W, 22) + sil(K, 8)
        + dot(cx, cy, 178, M, 7, K) + dot(cx, cy, 160, O)
        + ringOf(13, 0, 200, 44, G, GD) + ringOf(13, 180 / 13, 158, 37, GL, G) + ringOf(8, 0, 118, 38, G, GD)
        + range(5, i => leaf(36 + i * 72, 60, 22, GL, W, G)) + range(5, i => at(cx, cy, i * 72, 1, p('M0,-94 L6,-82 L27,-46 C31,-34 24,-18 0,0 C-24,-18 -31,-34 -27,-46 L-6,-82 Z', YL, 8, K) + p('M0,-84 L23,-45 C27,-34 20,-18 0,-2 Z', YD) + ln('M-23,-34 L-22,-44 L0,-79 L22,-44 L23,-34', W, 3.4) + ln('M0,-64 V-10', '#A8620C', 3) + p('M-6,-81 L0,-98 L6,-81 Z', K, 3, K)))
        // the ledge
        + p(ROCK, S, 9, K) + clip('tor82', ROCK, p('M0,300 H500 V352 L430,344 L372,354 L318,340 L252,354 L176,342 L128,358 L70,350 L0,376 Z', SL) + p('M0,470 L48,474 L104,466 L176,480 L250,470 L330,478 L392,466 L452,472 L500,440 V520 H0 Z', SD)
          + ln('M20,408 L54,414 L62,430 M480,412 L450,418 L444,404 M70,330 L82,352 L74,366 M430,326 L422,350 L432,362 M176,502 L184,484 M330,500 L322,482', SD, 5)) + ln(ROCK, K, 6)
        + text(250, 384, 30, B, FN, 'JUEGO DE', ' font-weight="bold"' + fit(178)) + text(250, 434, 54, M, FN, 'ESTRELLAS', ' font-weight="bold"' + fit(384) + halo(K, 11)) + text(250, 434, 54, W, FN, 'ESTRELLAS', ' font-weight="bold"' + fit(384))
        + text(250, 466, 25, B, FN, 'TORREÓN 1982', ' font-weight="bold"' + fit(256)); } };
  return out;
};
