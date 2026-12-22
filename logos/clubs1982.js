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
    about: 'A mud hen is the American coot, a dark marsh bird with a white bill that runs up its forehead and a red eye. Toledo\'s ball club of 1896 played at Bay View Park, next to a marsh full of them, and the name has stayed with the city\'s baseball for most of the years since. The mark is the bird\'s head over the name in block letters. The pale green is for glass: Edward Drummond Libbey brought the New England Glass Company to Toledo from Massachusetts in 1888, and it has been the Glass City since. The club joined in 1982.',
    svg: () => { const D = '#31424F', A = '#7FD1C4', W = '#FFFFFF', R = '#D6323A';
      const HEAD = 'M286,62 C248,14 152,16 116,78 C96,112 106,146 84,176 L22,184 L74,212 L28,240 L84,252 L58,290 H318 C304,264 300,238 306,206 Z';
      const BILL = 'M258,44 C308,40 344,72 352,110 C390,120 420,146 434,180 C404,212 350,224 298,208 C284,164 292,98 258,44 Z';
      const WORD = block('MUD HENS', 24, 476, 296, 112, 9);
      const sil = (c, w) => [HEAD, BILL, WORD].map(d => p(d, c, w, c)).join('') + p('M150,412 H350 V452 H150 Z', c, w, c);
      return box(-1, 4, 502, 474) + sil(D, 48) + sil(W, 34) + sil(D, 21) + p('M34,300 H466 V404 H34 Z', D)
        + p('M136,100 C152,58 206,40 250,62 C206,62 170,84 158,122 C150,150 142,176 122,196 C134,160 124,136 136,100 Z', A) + p('M118,236 C164,226 196,196 210,164 C218,206 190,250 140,276 L150,254 Z', A) + p('M206,276 C238,250 252,224 254,196 C270,226 262,256 244,282 Z', A)
        + p(BILL, W, 9, D) + ln('M308,164 C346,158 386,164 420,180', D, 9)
        + p('M190,98 L268,124 C264,152 214,152 190,98 Z', W, 9, D) + dot(242, 127, 13, R) + p('M182,82 L276,112 L272,128 L190,102 Z', D)
        + p(WORD, A, 0, 'none', even)
        + text(250, 448, 39, W, 'DejaVu Sans, sans-serif', 'TOLEDO', ' font-weight="bold"' + fit(196)); } };

  // ---------- Daegu: the drum ----------
  out['daegu_thunder.png'] = { colors: ['#2C2F6B', '#D9E021', '#FFFFFF'],
    about: 'Thunder in Daegu is a drum. Bisan-dong, in the west of the city, is the home of Nalmoe Bukchum, a dance that grew out of its village rites and is danced to a dozen drums at once. The mark is a drum seen from the front over two crossed sticks, with three bolts of lightning chasing each other around the rim and the city\'s name, 대구, on the skin. The name leans forward in block letters under it. The club joined in 1982.',
    svg: () => { const N = '#2C2F6B', Y = '#D9E021', W = '#FFFFFF', KO = 'WenQuanYi Zen Hei, Malgun Gothic, sans-serif', cx = 250, cy = 190;
      const WORD = block('THUNDER', 6, 470, 352, 106, 9, 24), STICKS = 'M84,44 L416,336 M416,44 L84,336';
      // one bolt, bent around the rim: [degrees, radius]
      const B = [[0, 128], [54, 165], [50, 144], [113, 152], [58, 117], [63, 139], [0, 128]];
      const bolt = o => 'M' + B.slice(1).flatMap((b, i) => Array.from({ length: 8 }, (_, k) => polar(cx, cy, B[i][1] + (b[1] - B[i][1]) * k / 8, o + B[i][0] + (b[0] - B[i][0]) * k / 8).map(n1).join(','))).join(' L') + ' Z';
      const sil = (c, w) => dot(cx, cy, 168, c, w, c) + ln(STICKS, c, 26 + w) + p(WORD, c, w, c);
      return box(-10, 0, 520, 484) + sil(N, 42) + sil(W, 28) + sil(N, 14)
        + ln(STICKS, Y, 24) + dot(cx, cy, 174, N) + [-90, 30, 150].map(a => p(bolt(a), Y, 5, Y)).join('') + dot(cx, cy, 108, W)
        + `<text x="250" y="229" lang="ko" font-family="${KO}" font-weight="bold" font-size="108" fill="${N}" text-anchor="middle"${fit(186)}${halo(N, 5)}>대구</text>`
        + p(WORD, Y, 0, 'none', even); } };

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
