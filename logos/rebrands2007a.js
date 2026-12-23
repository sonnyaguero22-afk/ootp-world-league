// 2007: Omaha (a coyote whose body is a twister, the club's name on its bands, with a bolt of lightning in its teeth), Mexico City
// (a horned sugar skull with the name on its forehead) and Toledo (the coot running across the water over its own name in cut
// glass). `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const el = (x, y, rx, ry, fill, w = 0, stroke = 'none') => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(rx)}" ry="${n1(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const clip = (id, d, inner, ex = '') => `<clipPath id="${id}"><path d="${d}"${ex}/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const fit = w => ` textLength="${w}" lengthAdjust="spacingAndGlyphs"`;
  const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
  const onPath = (id, size, fill, fam, t, w, extra = '') => `<text font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}><textPath href="#${id}" startOffset="50%" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text>`;
  const def = (id, d) => `<path id="${id}" d="${d}" fill="none"/>`;
  const g = (tr, s) => `<g transform="${tr}">${s}</g>`;
  const at = (x, y, a, s, inner) => g(`translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${s})`, inner);
  const polar = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)];

  // ---------- Omaha: the coyote that caught one ----------
  out['omaha_storm_chasers_2007.png'] = { colors: ['#85714D', '#002D72', '#FFFFFF'],
    about: "Coyotes live all over Nebraska and can run at up to 40 miles an hour. This one goes after storms the way a farm dog goes after cars, and it has caught one: there is a bolt of lightning in its teeth. It has run so hard that the rest of it has turned into the twister, with the club's name going round on the winds, a funnel again for the first time since the crest of 1904. Omaha does not take twisters lightly. The one that crossed the city on Easter Sunday, March 23, 1913, killed about a hundred people, and it is still the deadliest in the history of the state.",
    svg: () => { const N = '#002D72', NL = '#2B5DAE', NH = '#7FA6DE', ND = '#001B47', K = '#000F2B', T = '#85714D', TL = '#B19A6D', TH = '#D9C79C', TD = '#5A4A2E', C = '#F6EDD6', W = '#FFFFFF', G = '#FFC72C', GL = '#FFE68A', GD = '#D98E0B';
      // the winds: [center x, top y, half width, height, sag]
      const band = ([x, y, a, h, s], l = 26, r = 26) => `M${x - a},${y} Q${x},${y + 2 * s} ${x + a},${y} C${x + a + r},${y - 4} ${x + a + r + 8},${y + h * .5} ${x + a - 8},${y + h} Q${x},${y + h + 2 * s} ${x - a + 8},${y + h} C${x - a - l - 8},${y + h * .5} ${x - a - l},${y - 4} ${x - a},${y} Z`;
      const B = [[246, 226, 206, 82, 20], [262, 316, 158, 64, 17], [252, 388, 96, 42, 13], [270, 436, 56, 28, 9], [262, 470, 28, 20, 6]], BD = B.map(b => band(b, b[2] * .1, b[2] * .1));
      const TIP = 'M244,494 C256,502 268,500 278,494 C276,512 262,524 236,532 C246,520 250,508 244,494 Z';
      const HEAD = 'M432,96 C400,84 366,80 338,76 C326,58 312,48 296,42 C294,14 282,-14 262,-34 C240,-16 228,8 226,34 C214,38 204,44 194,52 C176,40 154,34 130,36 C136,58 148,76 164,88 C146,106 130,126 116,146 L76,160 L104,176 L62,204 L104,212 L78,246 L130,240 L128,272 L176,258 L196,286 L226,262 L262,282 L280,250 L312,256 L312,220 L336,206 L326,184 C344,190 366,190 386,184 C402,178 410,166 406,152 L436,128 C442,116 442,104 432,96 Z';
      const BOLT = 'M358,130 L418,116 L430,166 L468,158 L500,304 L430,210 L388,220 Z';
      const all = [...BD, TIP, HEAD, BOLT], sil = (c, w) => all.map(d => p(d, c, w, c)).join('');
      const wind = (b, i) => { const [x, y, a, h, s] = b, d = BD[i], tan = i % 2, m = tan ? T : N, l = tan ? TL : NL, dk = tan ? TD : ND;
        return p(d, m, 9, K) + clip('om7b' + i, d, p(`M${x - a - 40},${y + h * .72} Q${x},${y + h * .72 + 2 * s} ${x + a + 40},${y + h * .72} V${y + h + 60} H${x - a - 40} Z`, dk) + ln(`M${x - a - 6},${y + 9} Q${x},${y + 9 + 2 * s} ${x + a + 6},${y + 9}`, l, h * .13) + (i > 2 ? ln(`M${x - a * .7},${y + h * .5 + s * .6} Q${x},${y + h * .5 + 2 * s} ${x + a * .4},${y + h * .5 + s}`, tan ? TH : NH, 4) : '')); };
      const FF = 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif';
      const word = (i, t, size, w, base, col) => { const [x, y, a, h, s] = B[i], yy = y + base, id = 'om7t' + i; return def(id, `M${x - a},${yy} Q${x},${yy + 2 * s} ${x + a},${yy}`) + g('translate(3 4)', onPath(id, size, K, FF, t, w, ' font-weight="800"' + halo(K, 9))) + onPath(id, size, col, FF, t, w, ' font-weight="800"' + halo(K, 7)); };
      const tuft = (x, y, a, s, c) => at(x, y, a, s, p('M-20,-7 C0,-12 20,-8 40,2 C20,4 0,8 -20,7 Z', c));
      return box(-4, -58, 526, 614) + sil(K, 46) + sil(W, 32) + sil(K, 18)
        + p(TIP, T, 8, K) + [4, 3, 2, 1, 0].map(i => wind(B[i], i)).join('')
        // head and ruff
        + p('M226,34 C214,38 204,44 194,52 C176,40 154,34 130,36 C136,58 148,76 164,88 L230,80 Z', T, 10, K) + p('M146,44 C164,46 180,54 192,66 L178,82 C164,72 152,60 146,44 Z', TD)
        + p(HEAD, T, 10, K) + clip('om7h', HEAD,
          p('M330,150 L300,150 C280,120 250,120 230,150 L196,170 L160,300 H340 V190 Z', TH) + p('M336,206 L312,190 L296,216 L276,200 L262,232 L236,210 L222,244 L196,218 L184,250 L160,236 L150,300 H340 Z', C)
          + p('M60,140 L176,96 C160,130 158,150 160,170 L132,176 L142,200 L112,206 L124,230 L70,260 Z', TD) + p('M194,52 C230,36 262,34 296,42 L338,76 C312,66 270,66 236,84 C200,100 176,124 160,150 L116,150 Z', TL)
          + [[190, 140, 130], [208, 176, 118], [176, 184, 128], [238, 176, 112], [160, 214, 140], [220, 134, 126], [188, 110, 136]].map(([x, y, a], i) => tuft(x, y, a, .8, i % 3 ? TD : TL)).join('')
          + p('M330,128 C360,132 400,130 440,118 V160 L330,172 Z', C) + p('M338,78 C370,80 402,86 434,96 L430,104 C400,96 366,92 336,96 Z', TL))
        + p('M164,88 C176,74 192,64 208,60', 'none', 0) + p(HEAD, 'none', 10, K)
        // the near ear
        + p('M232,58 C228,20 240,-12 262,-34 C284,-12 296,16 296,44 C286,62 254,72 232,58 Z', T, 9, K) + p('M246,48 C246,22 252,2 262,-12 C274,6 280,26 280,44 C270,52 256,54 246,48 Z', K) + p('M256,50 C256,34 259,20 264,10 C272,22 276,34 275,46 C269,51 262,52 256,50 Z', TH)
        // jaws on the bolt
        + p('M312,146 L436,126 L440,190 L440,232 L300,262 L296,190 Z', K, 8, K) + p('M306,170 C330,190 366,200 412,196 C416,214 398,226 376,226 C346,226 318,216 298,196 Z', T, 6, K) + p('M306,170 C330,190 366,200 412,196 L412,206 C366,210 330,202 302,182 Z', C) + p('M330,184 l7,-20 l11,25 Z', W, 4, K)
        + p(BOLT, G, 10, K) + clip('om7z', BOLT, p('M350,132 L380,126 L402,200 L440,192 L500,304 L424,222 L380,234 Z', GL) + p('M424,112 L408,118 L420,178 L456,170 L488,270 L502,312 L530,200 L470,146 Z', GD, 0, 'none', ' opacity=".6"')) + p(BOLT, 'none', 10, K)
        + p('M320,150 C350,146 392,144 432,130 L436,116 C400,130 360,130 322,132 Z', C) + ln('M318,150 C350,146 392,144 434,128', K, 8) + p('M334,150 l9,17 l9,-18 Z M362,148 l8,17 l9,-18 Z M408,138 l10,26 l9,-32 Z', W, 4, K)
        // nose and eye
        + p('M406,88 C424,84 444,94 446,108 C446,120 434,126 424,124 C414,114 408,102 406,88 Z', K, 5, K) + ln('M420,96 q10,1 15,8', NH, 5)
        + p('M286,102 C304,88 328,88 346,102 C330,116 304,118 286,102 Z', K, 9, K) + p('M296,102 C308,94 326,94 337,102 C326,110 308,111 296,102 Z', G) + dot(321, 101, 6, K) + p('M272,86 C300,72 332,78 354,98 L344,102 C322,88 298,86 276,98 Z', K, 4, K) + ln('M282,106 C272,116 262,122 250,126', K, 8)
        + word(0, 'STORM', 72, 356, 70, W) + word(1, 'CHASERS', 52, 288, 53, W) + word(2, 'OMAHA', 30, 146, 33, G); } };

  // ---------- Mexico City: the sugar skull ----------
  out['mexico_city_diablos_rojos_2007.png'] = { colors: ['#9B0101', '#111111', '#FFFFFF'],
    about: "In the last days of October the markets of Mexico City fill up with skulls made of sugar, piped with colored icing, for the altars of the Day of the Dead. Many have a name across the forehead. It can be somebody the family has lost, or a friend who is very much alive and gets it as a present. This one has the club's name on it, and horns. After more than a hundred years of red devils, this one is white as sugar and keeps its red for the icing and the horns.",
    svg: () => { const R = '#9B0101', RL = '#D62020', RH = '#FF7466', RD = '#5E0000', K = '#111111', W = '#FFFFFF', S = '#F4EEE4', SD = '#D9CDBD', SX = '#B8A995', G = '#F2B632', GL = '#FFDF85', GD = '#C27F10';
      const m = s => s + g('translate(500 0) scale(-1 1)', s);
      const SK = 'M250,62 C150,62 78,122 76,214 C75,250 86,276 100,298 C106,312 104,326 112,338 C124,354 146,358 162,366 L170,430 C176,458 206,474 250,474 C294,474 324,458 330,430 L338,366 C354,358 376,354 388,338 C396,326 394,312 400,298 C414,276 425,250 424,214 C422,122 350,62 250,62 Z';
      const HORN = 'M96,168 C48,156 14,116 14,60 C14,34 24,12 40,-8 C42,40 74,72 152,86 C130,106 108,134 96,168 Z';
      const HR = 'M404,168 C452,156 486,116 486,60 C486,34 476,12 460,-8 C458,40 426,72 348,86 C370,106 392,134 404,168 Z';
      const BEARD = 'M214,446 C226,456 274,456 286,446 C288,484 272,512 250,540 C228,512 212,484 214,446 Z';
      const sil = (c, w) => [SK, HORN, HR, BEARD].map(d => p(d, c, w, c)).join('');
      const pipe = (d, c, w) => ln(d, K, w + 5) + ln(d, c, w);
      // an icing flower round the eye
      const petals = (cx, cy, r, n, pr, c, w) => range(n, i => dot(...polar(cx, cy, r, i * 360 / n + 8), pr, c, w, K));
      const eye = petals(170, 262, 48, 12, 16, RL, 5) + range(12, i => { const [x, y] = polar(170, 262, 53, i * 30 + 8); return dot(x - 2, y - 3, 4.6, RH); }) + dot(170, 262, 47, G, 5, K) + range(16, i => dot(...polar(170, 262, 41.5, i * 22.5), 3.1, W)) + dot(170, 262, 35, K)
        + p('M146,254 C160,258 178,266 200,276 C190,290 160,288 150,274 Z', RL) + p('M160,262 C172,266 184,270 194,276 C186,284 168,283 162,274 Z', G) + dot(177, 274, 5, K) + ln('M122,212 C148,214 188,230 216,256', K, 15);
      const swirl = d => pipe(d, RL, 7);
      const side = swirl('M116,318 C132,330 152,326 152,312 C152,300 136,300 137,312')
        + [[96, 226], [97, 246], [104, 265]].map(([x, y], i) => dot(x, y, 6.5 - i, G, 4, K)).join('');
      const teeth = 'M176,376 C200,392 300,392 324,376 L320,424 C296,440 204,440 180,424 Z';
      const NAME = 'M84,146 Q250,86 416,146 L426,214 Q250,152 74,214 Z';
      const FF = 'Cooper Black, DejaVu Serif, serif';
      const word = (c, w, dx = 0, dy = 0, h = K) => g(`translate(${dx} ${dy})`, onPath('mx7n', 60, c, FF, 'DIABLOS', 286, w ? halo(h, w) : ''));
      const horn = (d, id) => p(d, R, 11, K) + clip(id, d, p('M60,-20 C52,50 90,84 160,92 L160,60 Z', RL) + p('M10,40 C18,110 60,148 100,172 L60,180 L-10,120 Z', RD) + [['M8,64 C26,66 40,56 52,38', 0], ['M18,104 C42,102 62,86 72,60', 0], ['M44,142 C68,132 90,112 100,72', 0]].map(([q]) => ln(q, K, 13) + ln(q, G, 6)).join('') + ln('M46,20 C54,44 74,62 104,72', RH, 5));
      return box(-14, -36, 528, 604) + sil(K, 46) + sil(W, 32) + sil(K, 18)
        + horn(HORN, 'mx7h') + g('translate(500 0) scale(-1 1)', horn(HORN, 'mx7i'))
        + p(BEARD, K, 6, K) + ln('M236,470 C238,490 243,504 250,518 M262,470 C262,484 259,496 255,506', RL, 5)
        + p(SK, S, 11, K) + clip('mx7s', SK, p('M250,62 C150,62 78,122 76,214 C75,300 110,340 164,366 L172,474 H76 V62 Z', SD, 0, 'none', ' opacity=".0"') + p('M424,214 C426,140 372,80 300,66 C360,110 396,170 390,240 C386,290 366,330 330,350 L322,474 H440 V214 Z', SD) + p('M100,300 C126,330 150,336 172,340 L176,372 C140,362 110,350 100,300 Z', SD) + p('M400,300 C374,330 350,336 328,340 L324,372 C360,362 390,350 400,300 Z', SX) + ln('M112,130 C140,96 180,80 222,76', W, 12)
          // sugar grains
          + [[210, 238], [290, 240], [226, 330], [276, 336], [196, 340], [306, 344], [250, 90], [214, 92], [290, 94], [188, 444], [310, 446], [230, 458], [272, 460], [92, 286], [408, 280], [250, 226]].map(([x, y]) => dot(x, y, 2.6, SX)).join(''))
        + p(SK, 'none', 11, K)
        // icing on the crown
        + clip('mx7c', SK, range(9, i => { const [x, y] = [98 + i * 38, 0]; const yy = 100 - 34 * Math.sin((i + .5) / 9 * Math.PI); return dot(x, yy + 14, 0, G); }))
        + m(pipe('M250,84 C232,70 204,74 206,92 C208,104 222,102 221,94', RL, 6)) + dot(250, 88, 8, G, 4, K)
        // the foil strip with the name
        + clip('mx7f', SK, p(NAME, R, 9, K) + p('M74,196 Q250,136 426,196 L430,230 Q250,166 70,230 Z', RD) + ln('M78,157 Q250,97 422,157', G, 5) + ln('M70,207 Q250,145 430,207', G, 5)) + p(SK, 'none', 11, K)
        + def('mx7n', 'M96,201 Q250,143 404,201') + word(K, 12, 2, 4) + word(W, 9)
        + m(eye) + m(side)
        // nose
        + p('M250,296 C240,304 226,326 228,340 C232,350 246,346 250,338 C254,346 268,350 272,340 C274,326 260,304 250,296 Z', K, 5, K) + ln('M239,326 q2,-9 8,-15', RL, 4)
        // teeth
        + p(teeth, W, 9, K) + clip('mx7t', teeth, p('M170,408 C204,424 296,424 330,408 V450 H170 Z', SD) + ln('M201,370 V440 M225,370 V446 M250,370 V446 M275,370 V446 M299,370 V440', K, 6) + ln('M170,404 C204,418 296,418 330,404', K, 6)) + p(teeth, 'none', 9, K)
        // a piped mustache
        + m(p('M250,362 C236,346 206,350 190,364 C176,376 156,374 154,358 C144,374 150,396 174,398 C206,400 238,388 250,372 Z', R, 6, K) + ln('M238,364 C222,358 206,364 194,374 C184,382 172,384 164,380', RH, 4)); } };

  // ---------- Toledo: the coot at a run ----------
  // Block letters with cut corners, 100 high: outer edge, then any hole
  const GLYPH = { M: [66, '0,0 18,0 33,40 48,0 66,0 66,100 49,100 49,46 33,82 17,46 17,100 0,100'], U: [55, '0,0 17,0 17,78 22,83 33,83 38,78 38,0 55,0 55,87 42,100 13,100 0,87'],
    D: [55, '0,0 42,0 55,13 55,87 42,100 0,100', '17,17 33,17 38,22 38,78 33,83 17,83'], H: [55, '0,0 17,0 17,41 38,41 38,0 55,0 55,100 38,100 38,58 17,58 17,100 0,100'],
    E: [48, '0,0 48,0 48,17 17,17 17,41 42,41 42,58 17,58 17,83 48,83 48,100 0,100'], N: [57, '0,0 17,0 40,52 40,0 57,0 57,100 40,100 17,48 17,100 0,100'],
    S: [55, '13,0 42,0 55,13 55,31 38,31 38,22 33,17 22,17 17,22 17,36 22,41 42,41 55,54 55,87 42,100 13,100 0,87 0,69 17,69 17,78 22,83 33,83 38,78 38,63 33,58 13,58 0,45 0,13'] };
  const block = (word, x0, x1, y, h, gap, lean) => { const tot = [...word].reduce((n, c) => n + (c === ' ' ? 22 : GLYPH[c][0]) + gap, -gap), k = (x1 - x0) / tot; let x = 0;
    return [...word].map(c => { if (c === ' ') { x += 22 + gap; return ''; } const [w, ...q] = GLYPH[c], d = q.map(r => 'M' + r.split(' ').map(a => { const [u, v] = a.split(',').map(Number); return n1(x0 + (x + u) * k + lean * (1 - v / 100)) + ',' + n1(y + v * h / 100); }).join(' L') + ' Z').join(' '); x += w + gap; return d; }).join(' '); };
  out['toledo_mud_hens_2007.png'] = { colors: ['#31424F', '#7FD1C4', '#FFFFFF'],
    about: "The mark of 1982 showed only the coot's head. For its first redesign the club kept the bird and let the rest of it out. A coot cannot just lift off. It has to run across the top of the water, wings beating, until it is going fast enough to fly, and it runs on some of the oddest feet a bird has: long toes with broad lobes of skin that push the water and fold back out of the way on land. The water is the name, in the same pale cut glass as before. Toledo is the Glass City, and in 2006 its art museum opened the Glass Pavilion, a building with curved walls of clear glass, for its glass collection.",
    svg: () => { const D = '#31424F', DD = '#1B262F', DM = '#40566A', DL = '#6F8CA0', A = '#7FD1C4', AL = '#C9F2EB', AD = '#3F9E95', AX = '#25736C', W = '#FFFFFF', S = '#C6D3D9', SD = '#8FA3AE', R = '#D6323A', RD = '#8E1B26';
      const BODY = 'M360,30 C318,18 276,42 270,86 C266,118 246,138 212,148 C172,160 136,172 104,170 L52,144 L66,180 L34,186 L70,210 C92,254 146,284 210,284 C276,284 326,250 342,198 C350,170 374,152 386,124 C398,92 392,44 360,30 Z';
      const BILL = 'M344,24 C380,18 406,40 412,68 C440,74 462,94 472,118 C450,142 408,150 370,138 C360,108 372,62 344,24 Z';
      const LEAN = 26, WORD = block('MUD HENS', 2, 474, 366, 104, 9, LEAN), LOW = block('MUD HENS', 0, 472, 375, 104, 9, LEAN), even = ' fill-rule="evenodd"';
      const FX = 214, FY = 196, SH = (r, a, len, w, c, hi, tip) => { const [x, y] = polar(FX, FY, r, a), d = `M-16,${-w * .7} C${n1(len * .3)},${-w} ${n1(len * .8)},${n1(-w * .8)} ${len},0 C${n1(len * .8)},${n1(w * .8)} ${n1(len * .3)},${w} -16,${n1(w * .7)} Z`;
        return at(x, y, a, 1, p(d, c, 5, DD) + p(`M-12,${n1(w * .15)} C${n1(len * .3)},${n1(w * .6)} ${n1(len * .7)},${n1(w * .55)} ${n1(len * .92)},${n1(w * .05)} Z`, hi) + (tip ? p(`M${n1(len * .72)},${n1(-w * .72)} C${n1(len * .86)},${n1(-w * .55)} ${n1(len * .96)},${n1(-w * .25)} ${len},0 C${n1(len * .96)},${n1(w * .25)} ${n1(len * .86)},${n1(w * .55)} ${n1(len * .72)},${n1(w * .72)} C${n1(len * .8)},0 ${n1(len * .8)},0 ${n1(len * .72)},${n1(-w * .72)} Z`, tip) : '') + ln(`M0,0 H${n1(len * .66)}`, DD, 2.5)); };
      const fan = (r, n, a0, a1, len, w, c, hi, tip) => range(n, i => SH(r, a0 + (a1 - a0) * i / (n - 1), typeof len === 'function' ? len(i / (n - 1)) : len, w, c, hi, tip));
      const WL = t => 96 + 34 * Math.sin(t * Math.PI * .8 + .4), wing = fan(92, 9, 192, 272, WL, 21, D, DM, W) + fan(58, 8, 188, 278, 62, 16, A, AL) + fan(30, 6, 186, 284, 50, 16, D, DM) + fan(4, 5, 180, 290, 44, 17, DM, DL);
      const WS = range(9, i => 'M' + [FX, FY] + ' L' + polar(FX, FY, 74 + WL(i / 8), 192 + 10 * i).map(n1));
      // a toe with its lobes, then the foot
      const toe = (x, y, a, s) => at(x, y, a, s, [[74, 0, 17, 10], [48, 0, 21, 14], [20, 0, 22, 14]].map(q => el(...q, AD, 5, DD)).join('') + [[74, 0, 14, 7], [48, 0, 17, 10], [20, 0, 18, 10]].map(q => el(...q, A)).join('') + [[73, -3, 9, 2.5], [48, -5, 12, 3.4], [20, -5, 12, 3.4]].map(q => el(...q, AL)).join('') + ln('M0,1 H84', AX, 4) + p('M86,-5 L108,3 L87,7 Z', W, 5, DD));
      const leg = d => ln(d, DD, 25) + ln(d, AD, 15) + g('translate(-2 -2)', ln(d, A, 7));
      const L1 = 'M262,268 L298,294 L318,326', L2 = 'M170,268 L116,276 L86,304';
      const T1 = [[24, 1.05], [-28, 1.05], [-2, 1.2]], T2 = [[204, .95], [140, .85], [172, 1.05]], foot = (x, y, T) => T.map(([a, k]) => toe(x, y, a, k)).join(''), F1 = foot(318, 326, T1), F2 = foot(86, 304, T2);
      const FS = [[318, 326, T1], [86, 304, T2]].flatMap(([x, y, T]) => T.map(([a, k]) => 'M' + [x, y] + ' L' + polar(x, y, 92 * k, a).map(n1))).join(' ');
      const PLATE = 'M118,482 H386 C376,496 370,512 366,526 C290,516 214,516 134,526 C130,512 126,496 118,482 Z';
      const drop = (x, y, a, s) => at(x, y, a, s, p('M0,-20 C10,-6 13,2 13,9 A13,13 0 0 1 -13,9 C-13,2 -10,-6 0,-20 Z', A, 6, DD) + p('M-6,8 C-6,2 -4,-3 0,-8', 'none', 4, W));
      const DR = [[470, 300, 52, .95], [440, 250, 30, .7], [28, 354, 220, .8]];
      const sil = (c, w) => ln(WS, c, 26 + w) + ln(FS, c, 22 + w) + [BODY, BILL, WORD, LOW, PLATE].map(d => p(d, c, w, c)).join('') + ln(L1 + L2, c, 25 + w) + DR.map(([x, y, , s]) => dot(x, y, 16 * s, c, w, c)).join('');
      return box(-50, -48, 590, 602) + sil(DD, 46) + sil(W, 32) + sil(DD, 18)
        + ln(WS, DD, 30) + leg(L2) + F2
        + p(BODY, D, 10, DD) + clip('tol7b', BODY, p(BODY, D) + p('M60,214 C120,262 250,262 330,176 L360,300 H40 Z', DD, 0, 'none', ' opacity=".45"')
          + [[330, 160], [306, 178], [322, 196], [290, 206], [304, 226], [270, 234], [282, 254], [246, 252], [222, 266], [196, 256], [168, 264], [146, 246], [120, 244], [286, 160], [306, 136], [330, 130], [288, 122]].map(([x, y], i) => at(x, y, 128 + (i % 3) * 6 + (x < 230 ? 34 : 0), .52, p('M-26,-14 C4,-24 30,-14 46,0 C30,14 4,24 -26,14 Z', i % 4 === 1 ? A : DM, 6, DD) + p('M-20,2 C6,16 26,10 40,1 Z', i % 4 === 1 ? AL : DL))).join('')
          + [[256, 176], [274, 206], [252, 208], [240, 232], [214, 246], [186, 238], [160, 228], [130, 222], [104, 212], [266, 162], [318, 214], [296, 246], [350, 140]].map(([x, y], i) => at(x, y, 132 + (x < 230 ? 34 : 0), .52, p('M-26,-14 C4,-24 30,-14 46,0 C30,14 4,24 -26,14 Z', DM, 6, DD) + p('M-20,2 C6,16 26,10 40,1 Z', DL))).join('')
          + ln('M292,62 C300,48 318,38 338,36', DL, 7)) + p(BODY, 'none', 10, DD)
        + wing
        // the mask, the eye and the bill
        + p('M356,34 C318,38 294,56 290,84 C300,112 336,128 374,130 C364,98 370,62 356,34 Z', DD) + p('M302,76 L358,92 C354,116 314,114 302,76 Z', W, 4, D) + dot(337, 96, 11.5, R, 4, RD) + dot(339, 96, 5.2, DD) + dot(342, 92, 2.8, W) + p('M290,62 L366,84 L364,98 L296,78 Z', DD) + ln('M300,69 L356,86', DL, 4)
        + p(BILL, W, 9, DD) + clip('tol7k', BILL, p('M372,100 C410,98 440,104 476,120 V160 H362 Z', S) + p('M368,122 C400,134 440,130 470,114 L474,160 H362 Z', SD) + p('M440,70 L476,104 V136 L444,146 C450,120 450,94 440,70 Z', S) + p('M338,16 C362,40 372,72 374,104 L364,104 C360,72 352,44 336,24 Z', S)) + ln('M374,104 C410,98 440,104 468,119', DD, 7) + ln('M388,64 C404,66 424,74 438,86', W, 6) + el(404, 82, 8, 3.6, DD) + el(366, 32, 10, 6.5, RD) + p(BILL, 'none', 7, DD)
        // the name
        + p(LOW, AX, 7, DD, even) + p(WORD, A, 7, DD, even) + clip('tol7w', WORD, p('M0,360 H520 V396 H0 Z', AL) + p('M0,432 H520 V480 H0 Z', AD) + range(17, i => p(`M${i * 34 - 20},432 l22,-24 l12,24 Z`, AD) + p(`M${i * 34 - 6},396 l12,22 l22,-22 Z`, AL)) + ln('M0,372 H520', W, 6), ' clip-rule="evenodd"')
        + p(PLATE, D, 7, DD) + ln('M136,492 H368', DL, 4) + def('tol7t', 'M120,517 Q250,511 380,517') + onPath('tol7t', 30, W, 'Rockwell, DejaVu Serif, serif', 'TOLEDO', 176, ' font-weight="800"')
        + leg(L1) + F1 + DR.map(q => drop(...q)).join(''); } };

  return out;
};
