// 1977: the two clubs that join, Tulsa and Matsuyama. Each has an outline of its own; `data-edge` marks what the
// renderer trims to.
module.exports = ({ SERIF, SANS }) => {
  const K = '#111', W = '#fff', out = {};
  const DECO = 'font-family="Broadway, Bernard MT Condensed, DejaVu Sans, sans-serif"';
  const SCRIPT = 'font-family="Brush Script MT, DejaVu Serif, cursive" font-style="italic"';
  const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const f1 = n => n.toFixed(1);
  const t = (s, x, y, size, fill, len, o = {}) => `<text x="${x}" y="${y}" ${o.font || (o.sans ? SANS : SERIF)} font-size="${size}" fill="${fill}" text-anchor="middle"${len ? ` textLength="${len}" lengthAdjust="spacingAndGlyphs"` : ''}${o.line ? ` stroke="${o.line}" stroke-width="${o.w || 6}" paint-order="stroke" stroke-linejoin="round"` : ''}>${s}</text>`;
  const p = (d, fill, w = 5, s = K) => `<path d="${d}" fill="${fill}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const fl = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
  const line = (d, s, w) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const edge = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const mir = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;

  // ---------- Tulsa: a terracotta driller with a gusher for wings ----------
  out['tulsa_drillers.png'] = { colors: ['#0F4C4A', '#C8733A', '#FFFFFF'],
    about: 'Oil money built downtown Tulsa in the 1920s, and much of it went up in Art Deco, dressed in terracotta. On the front of the Public Market of 1929 is a terracotta medallion of a god in a winged helmet, holding an oil derrick and a locomotive. This is his working cousin: a driller in a tin hat, cut in flat planes like a relief, and the wings on his hat are a gusher, falling in the stepped arcs of the frozen fountain that Deco designers put on everything. The panel climbs in setbacks like the towers of the time. The club joined in 1977, with the prices of oil and of a Tulsa office both on the way up.',
    svg: () => { const T = '#0F4C4A', TD = '#082F2E', TL = '#1C6B67', C = '#C8733A', CD = '#8F4A1F', CL = '#E9A56B', I = '#FFF6E6', KK = '#071F1E';
      const panel = 'M54,420 V178 H86 V126 H126 V76 H166 V22 H334 V76 H374 V126 H414 V178 H446 V420 Z';
      const rays = range(14, i => { const a = (-180 + i * 180 / 13 - 3.4) * Math.PI / 180, b = a + 6.8 * Math.PI / 180, q = r => [250 + 420 * Math.cos(r), 330 + 420 * Math.sin(r)].map(f1).join(','); return fl('M250,330 L' + q(a) + ' L' + q(b) + ' Z', TL); });
      // one jet of the fountain: up from the hat, over, and straight down to a drop of oil
      const jet = (x, top, y, c, g) => { const d = 'M286,154 C' + (x * 0.4 + 176) + ',' + top + ' ' + x + ',' + top + ' ' + x + ',' + y; return line(d, KK, 43) + line(d, c, 30) + line(d, g, 4)
        + p('M' + x + ',' + (y + 30) + ' c10,14 14,20 14,28 a14,14 0 0 1 -28,0 c0,-8 4,-14 14,-28 Z', c, 6, KK); };
      const face = 'M172,196 L160,220 L170,236 L118,294 L124,306 L148,312 L140,326 L152,338 L144,352 L158,364 L146,392 L160,412 H352 V206 Z';
      const id = 'tulp';
      const zig = (y, n, x0, dx, h) => 'M' + x0 + ',' + y + range(n, i => ' l' + dx / 2 + ',' + -h + ' l' + dx / 2 + ',' + h);
      return edge(18, 16, 466, 474) + p(panel, T, 12, KK)
        + '<defs><clipPath id="' + id + '"><path d="' + panel + '"/></clipPath></defs><g clip-path="url(#' + id + ')">' + rays + '</g>'
        + line('M66,410 V190 H98 V138 H138 V88 H178 V34 H322 V88 H362 V138 H402 V190 H434 V410', C, 5)
        + line('M82,400 V206', C, 4) + line('M418,400 V350', C, 4)
        // head
        + p(face, C, 8, KK)
        + fl('M176,202 L166,220 L176,236 L128,292 L150,300 L196,262 L200,232 L250,226 V202 Z', CL)
        + fl('M200,232 L196,262 L150,300 L160,312 L186,310 L214,290 L232,300 L214,346 L172,362 L160,390 L166,406 H226 L292,340 L300,206 H250 L250,226 Z', C)
        + fl('M292,340 L226,406 H346 V240 L318,250 Z', CD) + fl('M214,290 L232,300 L214,346 L196,352 L204,318 Z', CD) + fl('M124,299 L150,300 L162,314 L148,310 L126,304 Z', CD)
        + p('M148,314 L176,322 L186,330 L152,337 L141,326 Z', '#A9552A', 5, KK) + p('M152,338 L186,331 L176,346 L158,356 L146,350 Z', CL, 5, KK)
        // brow and eye
        + p('M166,224 L230,218 L238,230 L186,238 L172,238 Z', KK, 2, KK) + p('M182,244 L222,240 L212,258 L186,258 Z', I, 4, KK) + fl('M184,243 L202,242 L200,258 L186,258 Z', KK) + line('M194,270 L226,262', CD, 5)
        // stepped sideburn and ear
        + p('M268,206 V262 H280 V288 H294 V306 H308 V206 Z', KK, 2, KK) + line('M279,214 V252 M290,214 V276 M300,214 V292', C, 3)
        + p('M306,232 L338,224 L350,248 L340,284 L316,306 L304,288 Z', CL, 6, KK) + line('M318,244 L334,242 L332,268 L318,280', KK, 5)
        // neck cords and collar
        + line('M322,330 L278,398 M338,340 L312,398', KK, 4)
        // tin hat
        + p('M156,184 C158,122 206,92 256,92 C314,92 352,128 356,190 Z', I, 8, KK)
        + fl('M256,96 C312,96 348,130 352,184 H300 C300,140 284,108 256,96 Z', CL) + line('M250,94 C262,120 266,150 266,182 M206,106 C206,130 208,156 210,182', KK, 5)
        + p('M100,204 L118,182 H372 L390,196 L386,212 H112 Z', I, 8, KK) + fl('M112,203 H384 L383,208 H114 Z', C)
        + jet(460, 44, 208, I, CL) + jet(417, 86, 252, CL, C) + jet(374, 126, 296, I, CL)
        + '<circle cx="284" cy="154" r="27" fill="' + C + '" stroke="' + KK + '" stroke-width="7"/><circle cx="284" cy="154" r="15" fill="' + I + '" stroke="' + KK + '" stroke-width="5"/><circle cx="284" cy="154" r="5" fill="' + KK + '"/>'
        + t('TULSA', 250, 73, 40, I, 128, { font: DECO })
        // plinth
        + p('M26,484 V414 H42 V398 H458 V414 H474 V484 Z', C, 12, KK) + line(zig(411, 24, 58, 16, 7), KK, 3.5) + line('M40,475 H460', KK, 4)
        + t('DRILLERS', 250, 466, 60, I, 404, { font: DECO, line: KK, w: 9 }); } };

  // ---------- Matsuyama: a mandarin in the bath, writing a haiku ----------
  // A brush stroke: points [x, y, width], filled as one tapering shape.
  const brush = pts => { const side = s => pts.map(([x, y, w], i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [x - s * dy / l * w / 2, y + s * dx / l * w / 2]; });
    const all = [...side(1), ...side(-1).reverse()]; return 'M' + all.map(q => q.map(f1).join(',')).join(' L') + ' Z'; };
  const MATSU = [[[6, 36, 9], [14, 35, 7], [38, 30, 8], [47, 30, 5]], [[27, 5, 12], [28, 20, 9], [28, 80, 9], [25, 96, 4]], [[26, 38, 8], [18, 56, 7], [4, 74, 2]], [[31, 42, 4], [38, 52, 9], [45, 60, 6]],
    [[65, 13, 10], [60, 30, 8], [48, 48, 2]], [[74, 11, 5], [82, 28, 10], [99, 43, 5]], [[70, 48, 10], [62, 66, 7], [52, 86, 8], [70, 85, 6], [90, 80, 7]], [[79, 64, 4], [88, 78, 10], [97, 92, 7]]];
  const YAMA = [[[50, 8, 13], [50, 30, 10], [50, 82, 10]], [[15, 40, 12], [15, 60, 9], [17, 86, 10]], [[13, 85, 9], [50, 83, 7], [86, 81, 9]], [[86, 36, 13], [86, 60, 9], [84, 96, 8]]];
  const kanji = (g, x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}" stroke="${c}" stroke-width="2.5" stroke-linejoin="round">${g.map(q => `<path d="${brush(q)}"/>`).join('')}</g>`;
  out['matsuyama_mandarins.png'] = { colors: ['#F08300', '#1E6B3A', '#FFFFFF'],
    about: 'Matsuyama is a city of hot springs, haiku and mandarins, and this one is enjoying all three. He sits in a cypress tub in the steam of Dogo, one of the oldest hot springs in Japan, named in chronicles of the eighth century, and he is a mikan from the terraced hills of Ehime, which passed Shizuoka in 1968 as the country\'s biggest grower. In his hand is a tanzaku, the tall card a haiku is written on, brushed with the city\'s name, 松山. The poet Masaoka Shiki was born here in 1867; he remade the haiku, loved baseball and played catcher until tuberculosis stopped him. The folded towel on his head has the crosses of Iyo-gasuri, the cotton woven around the city, in the club\'s green instead of its usual indigo.',
    svg: () => { const O = '#F08300', OD = '#C85F00', OL = '#FFB347', G = '#1E6B3A', GD = '#0F4022', GL = '#5FA873', H = '#E7C48C', HD = '#B98B4E', HL = '#F6E0B6', C = '#FFFDF6', N = '#14231A', AQ = '#A8DDD3';
      const tub = 'M28,308 A222,36 0 0 0 472,308 L438,470 C436,480 428,484 418,484 H82 C72,484 64,480 62,470 Z';
      const cross = (x, y) => 'M' + (x - 7) + ',' + y + ' h14 M' + x + ',' + (y - 7) + ' v14';
      const puff = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + p('M-34,14 C-48,2 -38,-16 -22,-14 C-18,-34 12,-36 18,-18 C34,-22 46,-4 34,12 C28,22 12,20 6,14 C-2,24 -18,24 -34,14 Z', C, 8 / s, N) + line('M-16,0 C-14,-10 -2,-12 2,-4', '#A9CFC6', 5) + '</g>';
      return edge(10, 14, 482, 474)
        + '<ellipse cx="250" cy="308" rx="222" ry="36" fill="' + HD + '" stroke="' + N + '" stroke-width="11"/><ellipse cx="250" cy="312" rx="206" ry="28" fill="' + AQ + '" stroke="' + N + '" stroke-width="5"/>'
        // the writing brush, tip up, behind his left hand
        + '<g transform="rotate(-14 84 170)">' + p('M76,112 H92 V262 H76 Z', H, 7, N) + line('M80,122 V240', HL, 3) + p('M74,112 C62,88 74,66 86,44 C96,66 106,88 94,112 Z', C, 7, N) + fl('M86,46 C95,64 101,78 97,92 C90,84 80,88 71,90 C71,74 80,60 86,46 Z', N) + p('M73,108 H95 V122 H73 Z', G, 5, N) + '</g>'
        // the fruit
        + p('M224,82 C314,72 374,124 374,204 C374,280 318,330 224,330 C130,330 74,280 74,204 C74,124 134,72 224,82 Z', O, 11, N)
        + fl('M356,160 C376,232 340,322 224,324 C170,324 130,308 108,284 C230,320 340,270 356,160 Z', OD) + line('M100,176 C108,142 128,118 156,106', OL, 11) + line('M172,100 h.1', OL, 11)
        + [[118, 214], [132, 158], [150, 134], [330, 146], [342, 184], [316, 122], [108, 240], [340, 226]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="4" fill="' + OD + '"/>').join('')
        // leaves and the folded towel
        + p('M286,84 C296,46 338,26 378,40 C374,78 336,102 286,84 Z', G, 8, N) + line('M296,80 C318,70 340,58 362,48 M322,68 L326,50 M338,60 L346,72', GL, 4)
        + '<g transform="rotate(-5 220 70)">' + p('M140,54 C140,46 146,42 154,42 H292 C304,42 306,56 300,62 C308,68 306,82 294,82 C304,88 302,104 290,104 H152 C142,104 138,98 140,90 Z', G, 9, N) + line('M296,62 H152 M294,83 H150', N, 5) + '<path d="' + range(6, i => cross(164 + i * 24, 52) + ' ' + cross(164 + i * 24, 94) + ' ' + cross(176 + i * 21, 73)) + '" stroke="' + C + '" stroke-width="4.5" fill="none"/></g>'
        // face, looking at his card
        + p('M136,142 C150,126 180,126 196,142 L192,152 C176,142 158,142 142,152 Z', N, 3, N) + p('M242,138 C258,120 290,122 304,138 L299,148 C284,138 264,138 248,150 Z', N, 3, N)
        + '<ellipse cx="172" cy="186" rx="24" ry="29" fill="' + C + '" stroke="' + N + '" stroke-width="7"/><ellipse cx="268" cy="184" rx="26" ry="31" fill="' + C + '" stroke="' + N + '" stroke-width="7"/><ellipse cx="181" cy="188" rx="12" ry="17" fill="' + N + '"/><ellipse cx="279" cy="186" rx="12.5" ry="18" fill="' + N + '"/><circle cx="185" cy="180" r="5" fill="' + C + '"/><circle cx="283" cy="178" r="5" fill="' + C + '"/>'
        + '<ellipse cx="132" cy="230" rx="20" ry="12" fill="#F4543A" opacity=".75"/><ellipse cx="314" cy="228" rx="18" ry="12" fill="#F4543A" opacity=".75"/>'
        + p('M166,232 C200,246 246,246 284,228 C282,268 254,286 226,286 C196,286 172,266 166,232 Z', '#6E1A10', 7, N) + fl('M173,238 C204,250 246,249 279,234 L276,246 C246,259 206,260 176,250 Z', C) + fl('M200,274 C210,260 240,258 254,272 C240,284 214,284 200,274 Z', '#F4705A')
        // the card, and the hand that holds it
        + '<g transform="rotate(6 416 180)">' + p('M368,34 H464 V304 H368 Z', C, 9, N) + fl('M373,39 H459 V60 C446,50 438,68 422,60 C408,52 398,70 373,62 Z', O) + fl('M373,299 V262 C392,254 400,272 416,264 C432,256 446,272 459,262 V299 Z', G)
        + kanji(MATSU, 375, 72, 0.8, N) + kanji(YAMA, 379, 164, 0.74, N) + '</g>'
        + p('M330,300 C324,262 340,236 366,238 C390,236 394,252 380,258 C396,260 396,276 382,278 C394,282 390,296 378,296 L370,320 H332 Z', OL, 8, N) + line('M380,258 H362 M382,278 H364', N, 5)
        + p('M126,302 C130,268 118,242 96,238 C72,232 62,244 74,254 C58,256 58,270 72,274 C62,280 66,294 78,294 L90,320 H124 Z', OL, 8, N) + line('M74,254 H92 M72,274 H92', N, 5)
        // water, tub, steam and name
        + fl('M46,306 C80,298 420,298 454,306 C462,330 380,341 250,341 C120,341 38,330 46,306 Z', AQ) + line('M60,306 C76,300 92,306 108,302 M132,304 C160,312 290,312 322,304 M392,304 C410,300 426,306 440,303', C, 5) + line('M150,322 H214 M246,326 H318 M92,317 H120', C, 4)
        + p(tub, H, 11, N) + '<g>' + range(9, i => { const x = 74 + i * 44; return line('M' + x + ',344 L' + f1(250 + (x - 250) * 0.88) + ',478', HD, 4); }) + '</g>' + fl('M37,322 L66,466 C68,474 74,478 82,478 H96 C84,470 80,460 78,450 L56,328 Z', HL)
        + p('M61,452 H439 L435,474 H65 Z', G, 6, N) + line('M74,463 H426', GL, 3.5)
        + puff(52, 296, 0.95) + puff(446, 300, 0.95)
        + '<g transform="rotate(-4 250 410)">' + t('Mandarins', 250, 440, 112, O, 372, { font: SCRIPT, line: N, w: 20 }) + t('Mandarins', 250, 440, 112, O, 372, { font: SCRIPT, line: C, w: 9 }) + '</g>'; } };
  return out;
};
