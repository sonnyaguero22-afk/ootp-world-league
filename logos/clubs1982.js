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

  // Block letters with cut corners, 100 high: outer edge, then any hole
  const GLYPH = { M: [66, '0,0 18,0 33,40 48,0 66,0 66,100 49,100 49,46 33,82 17,46 17,100 0,100'], U: [55, '0,0 17,0 17,78 22,83 33,83 38,78 38,0 55,0 55,87 42,100 13,100 0,87'],
    D: [55, '0,0 42,0 55,13 55,87 42,100 0,100', '17,17 33,17 38,22 38,78 33,83 17,83'], H: [55, '0,0 17,0 17,41 38,41 38,0 55,0 55,100 38,100 38,58 17,58 17,100 0,100'],
    E: [48, '0,0 48,0 48,17 17,17 17,41 42,41 42,58 17,58 17,83 48,83 48,100 0,100'], N: [57, '0,0 17,0 40,52 40,0 57,0 57,100 40,100 17,48 17,100 0,100'],
    S: [55, '13,0 42,0 55,13 55,31 38,31 38,22 33,17 22,17 17,22 17,36 22,41 42,41 55,54 55,87 42,100 13,100 0,87 0,69 17,69 17,78 22,83 33,83 38,78 38,63 33,58 13,58 0,45 0,13'],
    T: [52, '0,0 52,0 52,17 34.5,17 34.5,100 17.5,100 17.5,17 0,17'], R: [55, '0,0 42,0 55,13 55,47 45,58 55,100 37,100 28,60 17,60 17,100 0,100', '17,17 33,17 38,22 38,38 33,43 17,43'] };
  // The word as one path, x0 to x1, from y down h, leaning by `lean` across its height
  const block = (word, x0, x1, y, h, gap = 9, lean = 0) => { const tot = [...word].reduce((n, c) => n + (c === ' ' ? 20 : GLYPH[c][0]) + gap, -gap), k = (x1 - x0) / tot; let x = 0;
    return [...word].map(c => { if (c === ' ') { x += 20 + gap; return ''; } const [w, ...q] = GLYPH[c], d = q.map(r => 'M' + r.split(' ').map(a => { const [u, v] = a.split(',').map(Number); return n1(x0 + (x + u) * k + lean * (1 - v / 100)) + ',' + n1(y + v * h / 100); }).join(' L') + ' Z').join(' '); x += w + gap; return d; }).join(' '); };
  const even = ' fill-rule="evenodd"';

  // ---------- Toledo: the head of the coot ----------
  out['toledo_mud_hens.png'] = { colors: ['#31424F', '#7FD1C4', '#FFFFFF'],
    about: 'A mud hen is the American coot, a dark marsh bird with a white bill that runs up its forehead and a red eye. Toledo\'s ball club of 1896 played at Bay View Park, next to a marsh full of them, and the name has stayed with the city\'s baseball for most of the years since. The mark is the bird\'s head, feather by feather, over the name. The letters are cut like glass, in the pale green of a bottle: Edward Drummond Libbey brought the New England Glass Company to Toledo from Massachusetts in 1888, and it has been the Glass City since. The club joined in 1982.',
    svg: () => { const D = '#31424F', DD = '#1B262F', DM = '#40566A', DL = '#5F7A8C', A = '#7FD1C4', AL = '#C9F2EB', AD = '#3F9E95', W = '#FFFFFF', S = '#C6D3D9', SD = '#8FA3AE', R = '#D6323A', RD = '#8E1B26';
      const HEAD = 'M286,62 C248,14 152,16 116,78 C96,112 106,146 84,176 L22,184 L74,212 L28,240 L84,252 L58,290 H318 C304,264 300,238 306,206 Z';
      const BILL = 'M258,44 C308,40 344,72 352,110 C390,120 420,146 434,180 C404,212 350,224 298,208 C284,164 292,98 258,44 Z';
      const WORD = block('MUD HENS', 24, 476, 296, 112, 9), PLATE = 'M140,408 H360 L346,460 H154 Z';
      const sil = (c, w) => [HEAD, BILL, WORD, PLATE].map(d => p(d, c, w, c)).join('');
      // feathers lie back from the bill in rows, the outer row first
      const px = 292, py = 150, feather = (r, a, len, w, c, hi) => at(...polar(px, py, r, a), a, 1, p(`M-14,${-w * .6} C${n1(len * .3)},${-w} ${n1(len * .7)},${n1(-w * .7)} ${len},0 C${n1(len * .7)},${n1(w * .7)} ${n1(len * .3)},${w} -14,${n1(w * .6)} Z`, c, 4.5, DD) + p(`M-10,${n1(w * .2)} C${n1(len * .3)},${n1(w * .55)} ${n1(len * .6)},${n1(w * .5)} ${n1(len * .9)},${n1(w * .06)} L-10,0 Z`, hi));
      const row = (r, n, len, w, off, c, hi) => range(n, i => feather(r, 88 + off + i * 180 / (n - 1), len, w, c, hi));
      const PL = row(236, 19, 64, 21, 0, D, DM) + row(198, 17, 60, 21, 5, DM, DL) + row(160, 15, 58, 20, 0, D, DM) + row(126, 13, 54, 19, 7, A, AL) + row(94, 11, 52, 18, 0, D, DM) + row(64, 8, 48, 17, 10, D, DM);
      return box(-1, 4, 502, 480) + sil(DD, 48) + sil(W, 34) + sil(DD, 21) + p('M34,300 H466 V404 H34 Z', DD)
        + clip('tol82h', HEAD, p(HEAD, DD) + PL) + ln(HEAD, DD, 5)
        // the mask round the eye
        + p('M262,60 C226,62 190,76 176,104 C186,146 222,166 292,172 C286,130 284,92 262,60 Z', DD) + ln('M186,104 C196,82 222,72 252,72', DL, 5)
        + p('M190,98 L274,124 C268,156 212,156 190,98 Z', W, 5, D) + dot(243, 127, 16, R, 4, RD) + dot(246, 127, 7.5, DD) + dot(250, 122, 3.6, W) + p('M178,80 L282,112 L278,131 L188,103 Z', DD) + ln('M192,90 L270,114', DL, 4)
        // the bill
        + p(BILL, W, 8, DD) + clip('tol82b', BILL, p('M298,166 C346,160 392,166 440,184 V230 H284 Z', S) + p('M296,192 C340,206 392,202 424,184 L430,226 H290 Z', SD) + p('M250,36 C286,70 296,120 298,164 L286,164 C284,120 276,80 250,50 Z', S) + p('M300,62 C326,78 336,100 338,124 L352,124 V60 Z', S)
          + p('M398,112 L438,150 V196 L400,212 C412,178 410,144 398,112 Z', SD, 0) + p('M410,120 L444,150 V190 L420,204 C424,176 422,146 410,120 Z', S)) + ln('M302,166 C346,158 390,164 428,182', DD, 8) + ln('M314,118 C338,118 362,126 380,138', W, 6) + el(342, 134, 11, 4.5, DD)
        + el(286, 62, 13, 8, RD) + ln(BILL, DD, 6)
        // cut glass
        + p(WORD, A, 0, 'none', even) + `<clipPath id="tol82w"><path d="${WORD}" clip-rule="evenodd"/></clipPath><g clip-path="url(#tol82w)">` + p('M0,290 H500 V326 H0 Z', AL) + p('M0,366 H500 V420 H0 Z', AD) + range(15, i => p(`M${i * 36 - 14},366 l18,-22 l18,22 Z`, AD) + p(`M${i * 36 - 14},326 l18,20 l18,-20 Z`, AL)) + ln('M0,302 H500', W, 5) + '</g>'
        + p('M150,420 H350 L340,452 H160 Z', D) + text(250, 449, 36, W, 'Rockwell, DejaVu Serif, serif', 'TOLEDO', ' font-weight="800"' + fit(166)); } };

  // ---------- Daegu: the drum ----------
  out['daegu_thunder.png'] = { colors: ['#2C2F6B', '#D9E021', '#FFFFFF'],
    about: 'Thunder in Daegu is a drum. Bisan-dong, in the west of the city, is the home of Nalmoe Bukchum, a dance that grew out of its village rites and is danced to a dozen drums at once. The mark is a drum seen from the front over its two sticks, lacquered in the club\'s indigo, with the skin pulled tight by a row of pegs. Three bolts of lightning chase each other around the rim, and the city\'s name, 대구, is on the skin. The club joined in 1982.',
    svg: () => { const N = '#2C2F6B', ND = '#15173F', NM = '#434896', NL = '#7D83CC', Y = '#D9E021', YL = '#F4F79A', YD = '#98A10D', W = '#FFFFFF', C = '#FBF7E6', CD = '#E3DCC0', KO = 'WenQuanYi Zen Hei, Malgun Gothic, sans-serif', cx = 250, cy = 190;
      const WORD = block('THUNDER', 6, 470, 352, 106, 9, 24), LOW = block('THUNDER', 6, 470, 361, 106, 9, 24), STICKS = 'M84,44 L416,336 M416,44 L84,336';
      // one bolt, bent around the rim: [degrees, radius]
      const B = [[0, 130], [54, 166], [50, 146], [113, 153], [58, 119], [63, 140], [0, 130]];
      const run = (o, pts) => pts.slice(1).flatMap((b, i) => Array.from({ length: 8 }, (_, k) => polar(cx, cy, pts[i][1] + (b[1] - pts[i][1]) * k / 8, o + pts[i][0] + (b[0] - pts[i][0]) * k / 8).map(n1).join(',')));
      const bolt = (o, pts) => 'M' + run(o, pts).join(' L') + ' Z';
      const LIT = [[4, 133], [52, 162], [50, 154], [4, 133]], LIT2 = [[52, 148], [108, 152], [62, 141], [52, 148]];
      const arc = (r, a, b) => `M${polar(cx, cy, r, a).map(n1)} A${r},${r} 0 0 1 ${polar(cx, cy, r, b).map(n1)}`;
      const sil = (c, w) => dot(cx, cy, 170, c, w, c) + ln(STICKS, c, 28 + w) + p(WORD, c, w, c) + p(LOW, c, w, c);
      const stick = a => at(cx, cy, a, 1, `<rect x="-236" y="-14" width="472" height="28" rx="14" fill="${Y}"/><path d="M-224,3 H224 V14 H-224 Z" fill="${YD}"/>` + ln('M-222,-7 H-176 M222,-7 H176', YL, 5) + ln('M-196,-14 V14 M196,-14 V14', ND, 6));
      return box(-12, -2, 524, 496) + sil(ND, 44) + sil(W, 30) + sil(ND, 16)
        + stick(41.3) + stick(-41.3)
        // lacquered rim, lit from the upper left
        + dot(cx, cy, 178, ND) + dot(cx, cy, 171, N) + ln(arc(163, 185, 280), NM, 14) + ln(arc(166, 196, 258), NL, 5) + dot(cx, cy, 122, ND)
        + [-90, 30, 150].map(a => p(bolt(a, B), ND, 13, ND) + p(bolt(a, B), Y, 3, Y) + p(bolt(a, LIT), YL) + p(bolt(a, LIT2), YL)).join('')
        // the skin and its pegs
        + dot(cx, cy, 115, NM, 5, ND) + range(24, i => { const [x, y] = polar(cx, cy, 107, i * 15); return dot(x, y, 5.6, Y, 2.5, ND); }) + dot(cx, cy, 98, CD, 5, ND) + dot(cx - 3, cy - 4, 90, C) + `<circle cx="${cx}" cy="${cy}" r="83" fill="none" stroke="${CD}" stroke-width="4"/>` + ln(arc(72, 200, 262), W, 7)
        + `<text x="253" y="227" lang="ko" font-family="${KO}" font-weight="bold" font-size="98" fill="${CD}" text-anchor="middle"${fit(158)}${halo(CD, 6)}>대구</text><text x="249" y="223" lang="ko" font-family="${KO}" font-weight="bold" font-size="98" fill="${N}" text-anchor="middle"${fit(158)}${halo(N, 6)}>대구</text>`
        // the name, standing off its own shadow
        + p(LOW, NL, 0, 'none', even) + p(WORD, ND, 9, ND) + p(WORD, Y, 0, 'none', even) + `<clipPath id="dae82w"><path d="${WORD}" clip-rule="evenodd"/></clipPath><g clip-path="url(#dae82w)">` + p('M0,345 H500 V374 L0,386 Z', YL) + p('M0,430 L500,414 V470 H0 Z', YD) + '</g>'; } };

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
