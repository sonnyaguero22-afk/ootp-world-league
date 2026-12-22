// 1979: the two clubs that join, Jacksonville and a second one in Paris, and the All-Star Game in Copenhagen. Each has
// an outline of its own; `data-edge` marks what the renderer trims to.
module.exports = ({ SERIF, SANS }) => {
  const W = '#fff', out = {};
  const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const f1 = n => n.toFixed(1);
  const t = (s, x, y, size, fill, len, o = {}) => `<text x="${x}" y="${y}" ${o.font || (o.sans ? SANS : SERIF)} font-size="${size}" fill="${fill}" text-anchor="middle"${len ? ` textLength="${len}" lengthAdjust="spacingAndGlyphs"` : ''}${o.line ? ` stroke="${o.line}" stroke-width="${o.w || 6}" paint-order="stroke" stroke-linejoin="round"` : ''}>${s}</text>`;
  const p = (d, fill, w, s) => `<path d="${d}" fill="${fill}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const fl = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
  const line = (d, s, w) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const edge = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const mir = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const pt = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)].map(f1).join(',');
  // Text along an arc; the path is given in the direction the text reads.
  const arcText = (id, d, s, size, fill, len, font) => `<defs><path id="${id}" d="${d}"/></defs><text ${font} font-size="${size}" fill="${fill}" text-anchor="middle" textLength="${len}" lengthAdjust="spacingAndGlyphs"><textPath href="#${id}" startOffset="50%" textLength="${len}" lengthAdjust="spacingAndGlyphs">${s}</textPath></text>`;

  // ---------- Jacksonville: the bridge goes up and the sun comes through behind a tug ----------
  out['jacksonville_suns.png'] = { colors: ['#F7A81B', '#0A5C73', '#FFFFFF'],
    about: 'When a ship comes up the St. Johns to downtown Jacksonville, the middle of the Main Street Bridge goes up between its two towers. It opened in 1941 and people call it the Blue Bridge. On this logo the span is raised, and what is coming through is the sun, with a harbor tug out in front to bring it in. The tug stands for the working side of the river: the shipyards, the docks and the boats that serve them. The four letters are built from stripes of sunset colors, in the fashion of the 1970s, and stand in the water. The club joined in 1979.',
    svg: () => { const G = '#F7A81B', T = '#0A5C73', TL = '#2E8DA3', TD = '#07404F', K = '#04232C', C = '#EF6A32', R = '#C9412B', Y = '#FFD66B', I = '#FFF8E6';
      const id = 'jaxs', cx = 250, cy = 232;
      const rays = range(24, i => { const a = i * 15; return fl('M' + cx + ',' + cy + ' L' + pt(cx, cy, 300, a - 3.6) + ' L' + pt(cx, cy, 300, a + 3.6) + ' Z', C); });
      // a tower: two legs, braces, sheaves on top
      const tower = p('M44,400 V52 H104 V400 Z', TD, 11, K) + line('M54,392 V62 M94,392 V62', TL, 9)
        + line(range(4, i => 'M58,' + (112 + i * 62) + ' L90,' + (166 + i * 62) + ' M90,' + (112 + i * 62) + ' L58,' + (166 + i * 62) + ' M56,' + (108 + i * 62) + ' H92 '), TL, 6)
        + p('M34,60 V36 H114 V60 Z', T, 9, K) + '<circle cx="58" cy="26" r="13" fill="' + G + '" stroke="' + K + '" stroke-width="7"/><circle cx="90" cy="26" r="13" fill="' + G + '" stroke="' + K + '" stroke-width="7"/>';
      const span = p('M106,122 V84 L146,50 H354 L394,84 V122 Z', TD, 10, K)
        + line('M116,84 L150,58 H350 L384,84', TL, 7) + line(range(6, i => 'M' + (133 + i * 39) + ',84 L' + (152.5 + i * 39) + ',60 L' + (172 + i * 39) + ',84 '), TL, 5)
        + p('M100,84 H400 V130 H100 Z', T, 9, K) + line('M108,91 H392', TL, 3.5) + t('JACKSONVILLE', 250, 121, 34, I, 270, { sans: 1 });
      const S = 'M68,0 H25 a24.5,24.5 0 0 0 0,49 H43 a24.5,24.5 0 0 1 0,49 H0', U = 'M0,0 V64 a34,34 0 0 0 68,0 V0', N = 'M0,98 V0 L68,98 V0';
      const word = (c, w) => [S, U, N, S].map((d, i) => '<g transform="translate(' + (57 + i * 106) + ' 362)">' + line(d, c, w) + '</g>').join('');
      return edge(17, 8, 466, 482)
        + '<defs><clipPath id="' + id + '"><path d="M96,100 H404 V420 H96 Z"/></clipPath><linearGradient id="jaxg" gradientUnits="userSpaceOnUse" x1="0" y1="-14" x2="0" y2="112"><stop offset=".34" stop-color="' + Y + '"/><stop offset=".34" stop-color="' + G + '"/><stop offset=".68" stop-color="' + G + '"/><stop offset=".68" stop-color="' + C + '"/></linearGradient></defs>'
        + p('M74,110 H426 V400 H74 Z', K, 12, K)
        + '<g clip-path="url(#' + id + ')">' + fl('M90,100 H410 V430 H90 Z', R) + rays
        + [[122, K], [114, C], [101, G], [84, Y]].map(([r, c]) => '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + c + '"/>').join('')
        // the river, striped with the sun
        + fl('M90,300 H410 V430 H90 Z', T) + line('M90,300 H410', K, 8) + line('M104,316 H160 M340,316 H396 M118,332 H152 M348,332 H384', Y, 6) + '</g>'
        + mir(tower) + span
        // the tug, bow on
        + line('M250,196 V152', K, 13) + line('M250,196 V154', I, 5) + p('M252,154 L282,162 L252,172 Z', R, 5, K)
        + p('M212,254 V192 H288 V254 Z', I, 8, K) + p('M202,196 V182 H298 V196 Z', T, 7, K) + p('M221,206 H243 V226 H221 Z M257,206 H279 V226 H257 Z', TD, 4, K) + line('M226,222 L236,210 M262,222 L272,210', TL, 4)
        + p('M176,246 C198,262 302,262 324,246 C322,290 306,326 286,344 H214 C194,326 178,290 176,246 Z', TD, 10, K)
        + line('M186,262 C206,276 294,276 314,262', G, 7) + line('M250,276 V340', TL, 5) + fl('M181,253 C186,300 202,326 220,340 H232 C206,318 196,290 194,264 Z', TL)
        + p('M222,252 a28,27 0 0 0 56,0 Z', K, 3, K) + line('M231,258 a19,16 0 0 0 38,0', TL, 4) + '<circle cx="214" cy="290" r="6" fill="' + K + '"/><circle cx="286" cy="290" r="6" fill="' + K + '"/>'
        + line('M166,340 C182,326 196,346 212,334 C224,326 234,344 250,332 C266,344 276,326 288,334 C304,346 318,326 334,340', I, 8)
        // the word, in stripes
        + fl('M39,374 H461 V404 H438 V452 H62 V404 H39 Z', K) + word(K, 56) + word('url(#jaxg)', 35) + word(K, 13) + word(I, 5); } };

  // ---------- Paris: the chimera on the parapet, over a rose window ----------
  out['paris_gargoyles.png'] = { colors: ['#4B5563', '#6FA58B', '#FFFFFF'],
    about: 'Paris\'s second club is named for the most famous gargoyle in the world, which is not a gargoyle. A gargoyle is a rainspout, and Notre-Dame has had those since the Middle Ages. The horned creature that leans on the parapet of the towers, head in his hands and tongue out, carries no water at all. He is a chimera, put there only to be looked at, and he is no older than the 19th century: Eugène Viollet-le-Duc designed him and some fifty companions when he restored the cathedral from the 1840s to the 1860s. Charles Méryon etched him in 1853 as Le Stryge, the vampire, and the picture made him famous. He leans here over half a rose window, glazed in the green of old copper. The musketeers across town have the swords; he has the view. The club joined in 1979.',
    svg: () => { const S = '#8D98A6', SL = '#C3CBD3', SD = '#5C6775', D = '#4B5563', K = '#1A2029', V = '#6FA58B', VL = '#B4D6C5', VD = '#2F6551', I = '#FBFAF4', R = '#B5473C';
      const cx = 250, cy = 292;
      // half a rose window: twelve lights to the full circle, seen from the parapet down
      const petal = a => { const A = a - 13.4, B = a + 13.4; return p('M' + pt(cx, cy, 70, a - 8) + ' L' + pt(cx, cy, 118, A) + ' A29,29 0 0 1 ' + pt(cx, cy, 118, B) + ' L' + pt(cx, cy, 70, a + 8) + ' Z', V, 6, K)
        + fl('M' + pt(cx, cy, 78, a - 4) + ' L' + pt(cx, cy, 104, a - 5.5) + ' L' + pt(cx, cy, 112, a) + ' L' + pt(cx, cy, 104, a + 5.5) + ' L' + pt(cx, cy, 78, a + 4) + ' Z', VL) + '<circle cx="' + pt(cx, cy, 129, a).split(',')[0] + '" cy="' + pt(cx, cy, 129, a).split(',')[1] + '" r="9" fill="' + I + '" stroke="' + K + '" stroke-width="4"/>'; };
      const rose = p('M50,' + cy + ' A200,200 0 0 0 450,' + cy + ' Z', D, 12, K) + p('M94,' + cy + ' A156,156 0 0 0 406,' + cy + ' Z', SL, 7, K)
        + range(6, i => petal(15 + i * 30)) + range(5, i => { const [x, y] = pt(cx, cy, 145, 30 + i * 30).split(','); return '<circle cx="' + x + '" cy="' + y + '" r="5" fill="' + VD + '" stroke="' + K + '" stroke-width="3.5"/>'; })
        + p('M182,' + cy + ' a68,68 0 0 0 136,0 Z', VD, 7, K);
      const wing = p('M190,262 C120,262 62,226 40,164 C28,128 30,84 48,28 C58,54 66,66 82,78 C84,62 88,54 96,44 C100,72 108,86 122,98 C126,86 130,80 138,74 C140,104 150,130 176,150 Z', D, 10, K)
        + fl('M50,54 C40,96 40,136 56,168 C74,204 118,236 176,246 C120,220 84,176 72,130 C64,100 60,80 50,54 Z', SD)
        + line('M50,46 C48,110 80,190 160,236 M83,84 C84,140 118,190 170,216 M122,104 C124,140 142,170 172,190', K, 6) + line('M62,96 C68,140 92,184 138,214 M98,114 C104,150 126,178 158,198', S, 4);
      const ear = p('M172,122 C150,96 126,86 104,88 C112,124 134,156 172,172 Z', S, 9, K) + fl('M164,130 C148,114 134,106 120,102 C128,126 144,144 166,156 Z', SD);
      const horn = p('M178,92 C160,72 156,44 170,14 C180,40 196,54 222,62 Z', SL, 9, K) + line('M166,58 C174,56 180,52 184,48 M172,76 C182,72 192,66 198,60', SD, 5);
      const hand = p('M96,292 C100,262 122,236 146,214 L196,238 C186,262 178,278 178,292 Z', S, 9, K) + line('M116,282 C120,264 132,248 148,234', SL, 7)
        + [[-2, 0, 132], [18, 6, 142], [38, 14, 154]].map(([dx, dy, top]) => p('M' + (146 + dx) + ',' + (226 + dy) + ' C' + (138 + dx) + ',' + (200 + dy) + ' ' + (140 + dx) + ',' + (top + 26) + ' ' + (150 + dx) + ',' + top + ' C' + (164 + dx) + ',' + (top + 20) + ' ' + (168 + dx) + ',' + (196 + dy) + ' ' + (170 + dx) + ',' + (228 + dy) + ' Z', S, 7, K) + fl('M' + (150 + dx) + ',' + (top + 3) + ' L' + (145 + dx) + ',' + (top + 24) + ' C' + (150 + dx) + ',' + (top + 28) + ' ' + (156 + dx) + ',' + (top + 26) + ' ' + (160 + dx) + ',' + (top + 22) + ' Z', K)).join('')
        + fl('M151,226 C164,218 188,232 196,246 L184,268 C166,260 152,246 148,232 Z', S);
      const face = 'M250,52 C304,50 338,80 338,126 C340,172 324,206 300,230 C284,248 268,256 250,256 C232,256 216,248 200,230 C176,206 160,172 162,126 C162,80 196,50 250,52 Z';
      return edge(24, 8, 452, 490) + rose
        + arcText('pagt', 'M' + pt(cx, cy, 187, 178) + ' A187,187 0 0 0 ' + pt(cx, cy, 187, 2), 'LES GARGOUILLES DE PARIS', 28, I, 488, SERIF)
        + mir(wing) + p('M110,292 C120,236 168,196 250,196 C332,196 380,236 390,292 Z', SD, 9, K) + mir(ear) + mir(horn)
        + p(face, S, 10, K) + fl('M286,62 C322,76 334,100 333,130 C333,172 318,202 296,224 C284,238 270,248 254,251 C292,214 306,150 286,62 Z', SD) + fl('M182,84 C196,68 216,60 236,59 C216,72 200,84 190,106 C184,104 180,96 182,84 Z', SL)
        // brows, eyes, cheeks
        + mir(fl('M180,132 C196,118 224,130 238,154 C232,172 192,172 180,132 Z', K)) + mir('<ellipse cx="213" cy="149" rx="12" ry="10" fill="' + VL + '"/><circle cx="216" cy="149" r="5" fill="' + K + '"/>')
        + mir(p('M170,126 C184,100 224,108 244,142 L240,154 C222,132 196,124 172,136 Z', SL, 6, K)) + mir(line('M196,176 C204,182 212,184 220,184', K, 5))
        + line('M232,92 C240,98 260,98 268,92 M224,78 C240,86 260,86 276,78', SD, 5)
        // mouth and tongue
        + p('M198,204 C222,216 278,216 302,204 C296,230 276,240 250,240 C224,240 204,230 198,204 Z', K, 5, K) + fl('M208,212 L217,226 L226,216 Z M292,212 L283,226 L274,216 Z', I)
        + p('M230,222 C240,216 260,216 270,222 V252 C270,280 230,280 230,252 Z', R, 6, K) + line('M250,228 V258', '#7E2A22', 5)
        // nose
        + p('M238,140 C234,160 222,180 220,194 C220,210 236,206 250,214 C264,206 280,210 280,194 C278,180 266,160 262,140 Z', S, 6, K) + fl('M241,146 C238,166 230,182 228,196 C236,196 240,194 244,190 C246,176 248,160 248,146 Z', SL) + line('M231,200 C235,196 239,198 240,202 M269,200 C265,196 261,198 260,202', K, 4)
        + mir(hand)
        // the parapet, carved with trefoils
        + p('M30,318 V286 H470 V318 Z', SL, 11, K) + line('M40,294 H460', I, 5)
        + range(11, i => { const x = 60 + i * 38; return [[0, 301], [-5.5, 309], [5.5, 309]].map(([a, y]) => '<circle cx="' + (x + a) + '" cy="' + y + '" r="4.6" fill="' + D + '"/>').join(''); })
        + t('1979', 250, 344, 24, I, 68, {}); } };

  // ---------- Copenhagen: the peacock curtain of the Pantomime Theatre ----------
  out['allstar_1979.png'] = { colors: ['#0C3F73', '#C8102E', '#2E9C8A'],
    about: 'Copenhagen hosts the 1979 All-Star Game, and the curtain is a bird. In the Tivoli Gardens stands a little open-air theatre in the Chinese style, built in 1874 to the design of Vilhelm Dahlerup. A peacock stands at the front of its stage with his tail spread across the whole opening. When the show begins the tail folds away and the stage appears; it takes five men below to work it. What follows is pantomime, with Harlequin, Columbine and Pierrot, played without words, as it has been in Tivoli since the gardens\' first summer, in 1843. Here the tail is still up, a moment before the game. The eyes in the feathers are lit like the lamps of the gardens, the front of the stage has the turned-up corners of the theatre\'s Chinese roof, and the name of the game is in Danish, All-Star-kampen.',
    svg: () => { const B = '#0C3F73', BL = '#2C7FC0', BD = '#072544', K = '#051628', T = '#2E9C8A', TD = '#15665F', TL = '#8AD3B4', G = '#F0B93A', GL = '#FFE7A0', R = '#C8102E', RD = '#8E0B20', I = '#FFFBEF';
      const cx = 250, cy = 292;
      const feather = (a, r, w, c, b) => '<g transform="translate(' + cx + ' ' + cy + ') rotate(' + f1(a) + ')">' + p('M0,0 L' + -w + ',' + -r + ' C' + -w * 1.1 + ',' + -(r + w * 1.45) + ' ' + w * 1.1 + ',' + -(r + w * 1.45) + ' ' + w + ',' + -r + ' Z', c, 7, K)
        + line(range(4, i => { const y = r - w * 1.25 - i * 13, x = w * (0.72 - i * 0.05); return 'M' + f1(-x) + ',' + f1(-y - 9) + ' L0,' + f1(-y) + ' L' + f1(x) + ',' + f1(-y - 9) + ' '; }), b, 3.5)
        + '<ellipse cy="' + -r + '" rx="' + w * 0.72 + '" ry="' + w * 0.8 + '" fill="' + G + '"/><ellipse cy="' + -(r - 1) + '" rx="' + w * 0.52 + '" ry="' + w * 0.6 + '" fill="' + BL + '"/><ellipse cy="' + -(r - 3) + '" rx="' + w * 0.34 + '" ry="' + w * 0.4 + '" fill="' + BD + '"/><circle cy="' + -(r - 2) + '" r="' + w * 0.17 + '" fill="' + I + '"/></g>';
      const fan = range(13, i => feather(-102 + i * 17, 203, 29, T, TL)) + range(12, i => feather(-93.5 + i * 17, 168, 21, B, BL));
      const ring = (r, a, b) => 'M' + pt(cx, cy, r, a) + ' A' + r + ',' + r + ' 0 0 1 ' + pt(cx, cy, r, b);
      const FONT = 'font-family="Britannic Bold, DejaVu Sans, sans-serif" font-weight="bold"';
      const bulbs = range(15, i => '<circle cx="' + (54 + i * 28) + '" cy="381" r="7" fill="' + GL + '" stroke="' + K + '" stroke-width="4"/>');
      return edge(12, 54, 476, 436) + p('M40,300 H460 V370 H40 Z', TD, 7, K) + fan
        // the red band with the name, parted by the neck
        + p('M' + pt(cx, cy, 146, 170) + ' A146,146 0 1 1 ' + pt(cx, cy, 146, 10) + ' V360 H106 Z', G, 8, K) + p('M' + pt(cx, cy, 138, 172) + ' A138,138 0 1 1 ' + pt(cx, cy, 138, 8) + ' V360 H113 Z', R, 4, K)
        + '<circle cx="250" cy="292" r="94" fill="' + TD + '" stroke="' + K + '" stroke-width="7"/>'
        + range(3, j => range(9 - j, i => { const a = 186 + (i + 0.5) * 168 / (9 - j), [x, y] = pt(cx, cy, 80 - j * 22, a).split(','); return '<circle cx="' + x + '" cy="' + y + '" r="' + (12 - j) + '" fill="' + (j % 2 ? T : TL) + '" stroke="' + K + '" stroke-width="4"/><circle cx="' + x + '" cy="' + y + '" r="4" fill="' + B + '"/>'; }))
        + arcText('cphl', ring(105, 174, 250), 'ALL-STAR-', 31, I, 126, FONT) + arcText('cphr', ring(105, 306, 366), 'KAMPEN', 31, I, 94, FONT)
        // the peacock
        + p('M204,360 C184,318 200,284 224,262 C240,246 238,222 230,200 C222,176 232,150 256,148 C276,147 288,160 288,176 L318,186 L286,192 C278,206 276,222 284,244 C292,266 318,290 314,326 C312,346 304,356 298,362 Z', BL, 10, K)
        + fl('M208,352 C194,318 208,290 230,268 C246,252 246,222 238,200 C232,180 236,162 250,156 C246,176 252,196 254,220 C256,252 234,276 230,306 C228,326 232,342 240,356 Z', '#6DB4E0')
        + fl('M296,356 C308,340 308,306 288,276 C276,260 270,240 272,222 C262,250 272,272 280,292 C290,318 284,340 274,358 Z', B)
        + line(range(3, j => range(3 - (j % 2), i => 'M' + (240 + i * 16 + (j % 2) * 8) + ',' + (292 + j * 16) + ' q8,10 16,0 ')), K, 4)
        + p('M284,170 L320,186 L286,194 Z', G, 6, K) + fl('M246,176 C254,162 274,162 282,176 C274,190 254,190 246,176 Z', I) + '<circle cx="267" cy="175" r="7" fill="' + K + '"/><circle cx="269" cy="172" r="2.4" fill="' + W + '"/>'
        + [[-26, 104], [-8, 98], [10, 98], [28, 104]].map(([dx, y]) => line('M250,150 L' + (250 + dx) + ',' + (y + 10), K, 8) + line('M250,148 L' + (250 + dx) + ',' + (y + 12), G, 3) + '<circle cx="' + (250 + dx) + '" cy="' + (y + 6) + '" r="8" fill="' + TL + '" stroke="' + K + '" stroke-width="5"/>').join('')
        // the stage: eaves with turned-up corners, footlights, the city and the year
        + p('M18,326 C50,352 90,354 130,354 H370 C410,354 450,352 482,326 C480,364 466,386 448,396 H52 C34,386 20,364 18,326 Z', TD, 10, K) + line('M36,352 C60,364 96,366 130,366 H370 C404,366 440,364 464,352', TL, 5) + bulbs
        + p('M44,394 H456 V484 H44 Z', R, 11, K) + p('M58,406 H442 V472 H58 Z', RD, 4, G)
        + t('KØBENHAVN', 188, 455, 45, I, 230, { font: FONT }) + t('1979', 376, 455, 45, GL, 104, { font: FONT }); } };
  return out;
};
