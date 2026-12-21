// First logos of the expansion clubs of 1962 and 1963 (Porto Alegre, Léopoldville, Boise, Abidjan), and Léopoldville's redraw
// as Kinshasa in 1966. Each in its region's style, built on its own city's craft and history (CLAUDE.md, Variety);
// `data-edge` marks the outline the renderer trims to.
module.exports = ({ star, baseball, SERIF, SANS }) => {
  const K = '#111', W = '#fff', out = {};
  const SERIF_F = 'DejaVu Serif, Georgia, serif', SANS_F = 'DejaVu Sans, Arial, sans-serif', COND = 'DejaVu Sans Condensed, Arial Narrow, DejaVu Sans, sans-serif';
  const SCRIPT = 'Brush Script MT, Segoe Script, DejaVu Serif, serif';
  const tx = (s, x, y, size, fill, o = {}) => `<text x="${x}" y="${y}" font-family="${o.font || SERIF_F}" font-weight="${o.weight || 'bold'}"${o.italic ? ' font-style="italic"' : ''} font-size="${size}" fill="${fill}" text-anchor="middle"${o.ls ? ` letter-spacing="${o.ls}"` : ''}${o.len ? ` textLength="${o.len}" lengthAdjust="spacingAndGlyphs"` : ''}${o.line ? ` stroke="${o.line}" stroke-width="${o.w || 8}" paint-order="stroke" stroke-linejoin="round"` : ''}>${s}</text>`;
  let arcN = 0;
  // Text along a circle: top arcs read left to right over the top; bottom ones along the bottom, upright.
  const arc = (s, r, size, fill, o = {}) => { const id = 'c62a' + arcN++, cx = o.cx || 250, cy = o.cy || 250;
    const d = o.bottom ? `M${cx - r},${cy} A${r},${r} 0 0 0 ${cx + r},${cy}` : `M${cx - r},${cy} A${r},${r} 0 0 1 ${cx + r},${cy}`;
    return `<defs><path id="${id}" d="${d}"/></defs><text font-family="${o.font || SANS_F}" font-weight="${o.weight || 'bold'}" font-size="${size}" fill="${fill}" text-anchor="middle" letter-spacing="${o.ls ?? 4}"${o.line ? ` stroke="${o.line}" stroke-width="${o.w || 6}" paint-order="stroke" stroke-linejoin="round"` : ''}><textPath href="#${id}" startOffset="50%">${s}</textPath></text>`; };
  const starPath = (cx, cy, R, r, n = 5, rot = -90) => 'M' + Array.from({ length: n * 2 }, (_, i) => { const a = (rot + i * 180 / n) * Math.PI / 180, q = i % 2 ? r : R; return `${(cx + q * Math.cos(a)).toFixed(1)},${(cy + q * Math.sin(a)).toFixed(1)}`; }).join(' L') + ' Z';
  const circ = (cx, cy, r) => `M${cx - r},${cy} A${r},${r} 0 1 0 ${cx + r},${cy} A${r},${r} 0 1 0 ${cx - r},${cy} Z`;

  // ---------- 1962: Porto Alegre ----------
  out['porto_alegre_farrapos.png'] = { colors: ['#1D5C3A', '#C8102E'], about: 'Porto Alegre was the capital of the gaúcho rebels of the Riograndense Republic, the Farrapos or ragamuffins, who fought the Empire of Brazil from 1835 to 1845 with lancers on horseback; the green, red and yellow of their flag is still the flag of Rio Grande do Sul. The badge is the rowel of a gaúcho\'s silver spur, and inside it the rebel tricolor, two lances with red pennons crossed under a wide-brimmed gaúcho hat tied with its chin strap.',
    svg: () => { const G = '#1D5C3A', R = '#C8102E', D = '#A10D0D', Y = '#F2C230', S = '#D5DAE0', SD = '#8E969F', WD = '#6B4A2B', C = '#FFF6E0';
      const rowel = starPath(250, 250, 232, 196, 18, -90);
      const lance = (x1, y1, x2, y2, flip) => { const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, px = -uy, py = ux;
        const tip = [x2 + ux * 34, y2 + uy * 34], b1 = [x2 + px * 9, y2 + py * 9], b2 = [x2 - px * 9, y2 - py * 9];
        const f = flip ? -1 : 1, p0 = [x2 - ux * 10, y2 - uy * 10], p1 = [x2 - ux * 48, y2 - uy * 48], pt = [x2 - ux * 16 + px * 52 * f, y2 - uy * 16 + py * 52 * f];
        return `<path d="M${x1},${y1} L${x2},${y2}" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M${x1},${y1} L${x2},${y2}" stroke="${WD}" stroke-width="8" stroke-linecap="round"/>`
          + `<path d="M${p0[0]},${p0[1]} L${pt[0]},${pt[1]} L${p1[0]},${p1[1]} Z" fill="${R}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`
          + `<path d="M${b1[0]},${b1[1]} L${tip[0]},${tip[1]} L${b2[0]},${b2[1]} Z" fill="${S}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`; };
      const disc = circ(250, 250, 128);
      return `<path data-edge="" d="${rowel}" fill="${S}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>`
        + `<path d="${circ(250, 250, 200)}" fill="none" stroke="${SD}" stroke-width="4"/>`
        + `<path d="${circ(250, 250, 188)}" fill="${G}" stroke="${K}" stroke-width="8"/>`
        + `<path d="${circ(250, 250, 180)}" fill="none" stroke="${Y}" stroke-width="3"/>`
        + arc('FARRAPOS', 144, 44, C, { font: SERIF_F, ls: 7 })
        + arc('PORTO ALEGRE · 1962', 160, 24, Y, { bottom: 1, ls: 4 })
        + [-1, 1].map(s => `<path d="${starPath(250 + s * 158, 250, 11, 5)}" fill="${Y}" stroke="${K}" stroke-width="2"/>`).join('')
        + `<clipPath id="poa62"><path d="${disc}"/></clipPath><g clip-path="url(#poa62)"><rect x="100" y="100" width="300" height="300" fill="${G}"/>`
        + `<path d="M0,440 L440,0 H600 L0,600 Z" fill="${R}"/><path d="M560,0 V560 H0 Z" fill="${Y}"/><path d="M0,440 L440,0 M560,0 L0,560" stroke="${K}" stroke-width="3"/></g>`
        + `<path d="${disc}" fill="none" stroke="${K}" stroke-width="8"/><path d="${circ(250, 250, 120)}" fill="none" stroke="${C}" stroke-width="3"/>`
        + lance(184, 336, 300, 186, 0) + lance(316, 336, 200, 186, 1)
        // the gaúcho hat: flat crown, wide brim, red band, chin strap
        + `<path d="M216,270 C226,300 274,300 284,270" fill="none" stroke="${K}" stroke-width="5"/><circle cx="250" cy="296" r="6" fill="${D}" stroke="${K}" stroke-width="3"/>`
        + `<path d="M150,262 C170,246 330,246 350,262 C330,278 170,278 150,262 Z" fill="#2A2420" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`
        + `<path d="M202,256 L210,206 C212,198 288,198 290,206 L298,256 C270,262 230,262 202,256 Z" fill="#2A2420" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`
        + `<path d="M206,240 C236,246 264,246 294,240 L296,254 C266,260 234,260 204,254 Z" fill="${R}" stroke="${K}" stroke-width="4"/>`
        + `<path d="M214,214 C240,208 262,208 286,214" stroke="#4A403A" stroke-width="4" fill="none"/>`; } };

  // ---------- 1962: Léopoldville ----------
  const LG = '#007A5E', LGD = '#00513E', LY = '#F7D618', LO = '#EE9C21', LOC = '#C9852B', LC = '#FFF4D6', LBR = '#3A1E10';
  const rosette = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-7,-3 C-6,-8 0,-9 3,-7 M6,-2 C8,3 5,7 1,7 M-4,6 C-8,5 -9,1 -8,-1" fill="none" stroke="${K}" stroke-width="3.2" stroke-linecap="round"/></g>`;
  out['leopoldville_leopards.png'] = { colors: ['#007A5E', '#F7D618'], about: 'Léopoldville became the capital of the independent Congo on June 30, 1960, and the club joined in 1962, in the middle of the Congo Crisis. The mark is a panel of Kuba raffia cloth, the cut-pile weaving of the Kasai, with a leopard, the old sign of Congolese chiefs, in front of the great yellow star of the 1960 flag, three of its six provincial stars on each side, over the Congo River where it widens into Pool Malebo.',
    svg: () => { const G = LG, GD = LGD, Y = LY, O = LO, OC = LOC, BL = '#2A64B0', C = LC, BR = LBR;
      const outer = 'M70,24 H430 L470,64 V436 L430,476 H70 L30,436 V64 Z', inner = 'M100,62 H400 L432,94 V406 L400,438 H100 L68,406 V94 Z';
      const pat = `<pattern id="kuba62" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="${OC}"/><path d="M20,2 L38,20 L20,38 L2,20 Z" fill="${BR}"/><path d="M20,11 L29,20 L20,29 L11,20 Z" fill="${OC}"/><path d="M20,16 L24,20 L20,24 L16,20 Z" fill="${BR}"/><path d="M0,0 L6,0 L0,6 Z M40,0 L34,0 L40,6 Z M0,40 L6,40 L0,34 Z M40,40 L34,40 L40,34 Z" fill="${BR}"/></pattern>`;
      const head = `<path d="M196,170 C184,150 206,136 222,152 Z M304,170 C316,150 294,136 278,152 Z" fill="${O}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M200,164 C196,154 206,148 214,156 Z M300,164 C304,154 294,148 286,156 Z" fill="${BR}"/>`
        + `<path d="M250,150 C302,150 330,180 330,226 C330,272 300,306 250,312 C200,306 170,272 170,226 C170,180 198,150 250,150 Z" fill="${O}" stroke="${K}" stroke-width="7"/>`
        + `<path d="M250,240 C282,240 296,262 292,284 C286,304 266,310 250,310 C234,310 214,304 208,284 C204,262 218,240 250,240 Z" fill="${C}" stroke="${K}" stroke-width="4"/>`
        + `<path d="M234,256 H266 L250,274 Z" fill="${BR}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M250,274 V286 M250,286 C242,296 230,294 226,286 M250,286 C258,296 270,294 274,286" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`
        + [-1, 1].map(s => `<path d="M${250 + s * 16},${218} C${250 + s * 24},${206} ${250 + s * 46},${204} ${250 + s * 54},${214} C${250 + s * 46},${226} ${250 + s * 26},${228} ${250 + s * 16},${218} Z" fill="#E7E25A" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><ellipse cx="${250 + s * 34}" cy="216" rx="3.5" ry="8" fill="${K}"/><path d="M${250 + s * 14},${224} C${250 + s * 12},${238} ${250 + s * 10},${248} ${250 + s * 14},${256}" fill="none" stroke="${K}" stroke-width="3"/>`).join('')
        + [[250, 176, 1], [226, 186, .9], [274, 186, .9], [204, 196, 1], [296, 196, 1], [190, 236, 1.1], [310, 236, 1.1], [196, 268, 1], [304, 268, 1], [238, 198, .7], [262, 198, .7]].map(([x, y, s]) => rosette(x, y, s)).join('')
        + [[232, 268], [224, 278], [234, 286], [268, 268], [276, 278], [266, 286]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="${K}"/>`).join('');
      const river = `<path d="M68,396 H432 V440 H68 Z" fill="${BL}"/>` + [404, 418].map((y, j) => `<path d="M${60 + j * 18},${y} ${Array.from({ length: 10 }, () => 'q18,-8 36,0').join(' ')}" fill="none" stroke="${C}" stroke-width="3"/>`).join('');
      const ray = i => { const a1 = (i * 30 + 15) * Math.PI / 180, a2 = (i * 30 + 25) * Math.PI / 180; return `<path d="M250,232 L${(250 + 300 * Math.cos(a1)).toFixed(1)},${(232 + 300 * Math.sin(a1)).toFixed(1)} L${(250 + 300 * Math.cos(a2)).toFixed(1)},${(232 + 300 * Math.sin(a2)).toFixed(1)} Z" fill="${GD}"/>`; };
      return `<rect data-edge="" x="20" y="20" width="460" height="460" fill="none"/><defs>${pat}</defs>`
        + `<path d="${outer} ${inner}" fill="url(#kuba62)" fill-rule="evenodd"/><path d="${outer}" fill="none" stroke="${K}" stroke-width="10" stroke-linejoin="round"/>`
        + `<clipPath id="leo62"><path d="${inner}"/></clipPath><g clip-path="url(#leo62)"><rect x="60" y="60" width="380" height="380" fill="${G}"/>`
        + Array.from({ length: 12 }, (_, i) => ray(i)).join('')
        + river + `</g><path d="${inner}" fill="none" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`
        + `<path d="${starPath(250, 232, 132, 54)}" fill="${Y}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`
        + [-1, 1].map(s => [150, 200, 250].map(y => `<path d="${starPath(250 + s * 148, y, 15, 6.5)}" fill="${Y}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`).join('')).join('')
        + head
        + tx('LÉOPOLDVILLE', 250, 104, 28, C, { font: COND, ls: 3, len: 270 })
        // the ribbon
        + `<path d="M40,330 L84,322 L84,388 L40,396 L58,362 Z M460,330 L416,322 L416,388 L460,396 L442,362 Z" fill="${GD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`
        + `<path d="M84,322 C180,340 320,340 416,322 V388 C320,406 180,406 84,388 Z" fill="${Y}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`
        + tx('LEOPARDS', 250, 381, 46, BR, { font: SERIF_F, ls: 4, len: 296 })
        + tx('1962', 250, 432, 20, C, { font: SANS_F, ls: 6 }); } };

  // ---------- 1966: Léopoldville becomes Kinshasa ----------
  out['leopoldville_leopards_1966.png'] = { colors: ['#007A5E', '#F7D618'], about: 'On July 1, 1966, Mobutu\'s government, in power since the coup of November 1965, gave the Congo\'s cities African names: Léopoldville, named for King Leopold II of Belgium, became Kinshasa, after a fishing village that had stood on the river bank. The club redrew its mark for the new name: a wicker war shield of the Congo basin painted with the flag of 1963, its sky-blue field, red diagonal edged in yellow and the star at the hoist, with the leopard leaping across it.',
    svg: () => { const SKY = '#3AA0DC', R = '#CE1021', Y = LY, O = LO, OC = LOC, BR = LBR, G = LG, GD = LGD, C = LC;
      const P = 'M250,22 C352,66 404,150 404,226 C404,300 352,360 250,404 C148,360 96,300 96,226 C96,150 148,66 250,22 Z';
      const band = (lo, hi, fill) => `<path d="M0,${lo} L${lo},0 H${hi} L0,${hi} Z" fill="${fill}"/>`;
      const leopard = `<g transform="translate(250 226) rotate(-32) scale(.86)">`
        + `<path d="M-88,-12 C-124,-28 -146,-60 -134,-92 C-130,-100 -120,-100 -120,-92" fill="none" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M-88,-12 C-124,-28 -146,-60 -134,-92 C-130,-100 -120,-100 -120,-92" fill="none" stroke="${O}" stroke-width="10" stroke-linecap="round"/>`
        + `<path d="M-80,-2 C-108,-2 -136,-6 -164,-14 C-172,-16 -176,-6 -168,-2 C-136,10 -104,14 -76,14 Z M-70,6 C-100,14 -130,22 -160,22 C-168,22 -170,32 -162,34 C-128,38 -96,32 -60,24 Z" fill="${O}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`
        + `<path d="M80,0 C110,4 140,6 170,0 C176,-2 182,4 178,10 C150,22 110,22 74,18 Z M70,12 C100,24 128,34 156,36 C164,36 166,46 158,48 C124,50 92,40 62,28 Z" fill="${O}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`
        + `<path d="M-90,-6 C-86,-36 -40,-44 10,-40 C50,-38 76,-44 96,-36 C112,-28 112,0 98,14 C70,32 20,30 -20,26 C-60,24 -90,20 -90,-6 Z" fill="${O}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`
        + `<path d="M-70,18 C-30,28 40,28 92,10" fill="none" stroke="${C}" stroke-width="7" stroke-linecap="round"/>`
        + `<path d="M104,-58 L102,-78 L122,-64 Z" fill="${O}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M92,-40 C96,-66 136,-72 152,-52 C160,-44 166,-36 164,-28 C160,-20 150,-18 140,-18 C124,-14 104,-18 96,-26 Z" fill="${O}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`
        + `<path d="M138,-34 C150,-40 162,-36 164,-28 C158,-20 146,-20 136,-24 Z" fill="${C}"/><circle cx="162" cy="-33" r="4" fill="${BR}"/><path d="M120,-50 C126,-56 136,-54 138,-48 C132,-44 124,-44 120,-50 Z" fill="#E7E25A" stroke="${K}" stroke-width="2.5"/><circle cx="130" cy="-49" r="2.5" fill="${K}"/>`
        + [[-66, -14], [-40, -24], [-12, -28], [16, -26], [44, -26], [70, -26], [-52, 6], [-24, 2], [4, 2], [32, 0], [60, -6], [112, -56], [104, -36]].map(([x, y]) => rosette(x, y, .9)).join('')
        + `</g>`;
      return `<rect data-edge="" x="20" y="16" width="460" height="468" fill="none"/>`
        + `<clipPath id="kin66"><path d="${P}"/></clipPath><g clip-path="url(#kin66)"><rect x="90" y="16" width="320" height="400" fill="${SKY}"/>`
        + band(414, 538, Y) + band(430, 522, R) + `<path d="${starPath(176, 146, 34, 14)}" fill="${Y}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/></g>`
        // the wicker rim
        + `<path d="${P}" fill="none" stroke="${K}" stroke-width="30" stroke-linejoin="round"/><path d="${P}" fill="none" stroke="${OC}" stroke-width="20" stroke-linejoin="round"/><path d="${P}" fill="none" stroke="${BR}" stroke-width="20" stroke-dasharray="4 8"/><path d="${P}" fill="none" stroke="${K}" stroke-width="2"/>`
        + leopard
        + `<path d="M40,340 L86,330 L86,392 L40,402 L60,370 Z M460,340 L414,330 L414,392 L460,402 L440,370 Z" fill="${GD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`
        + `<path d="M86,330 C190,348 310,348 414,330 V392 C310,410 190,410 86,392 Z" fill="${G}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`
        + tx('LEOPARDS', 250, 387, 44, Y, { font: COND, ls: 6, len: 290, line: K, w: 5 })
        + tx('KINSHASA', 250, 460, 46, BR, { font: SANS_F, ls: 10, len: 300 }); } };

  // ---------- 1963: Boise ----------
  out['boise_spuds.png'] = { colors: ['#6B4226', '#F2C14E'], about: 'French-Canadian trappers are said to have named the river valley for its cottonwoods, les bois, after days on the sagebrush plain, and Boise grew into the capital of Idaho, the potato state. The crest is a russet Idaho potato, and through it the city: the domed sandstone Capitol finished in 1920 with its eagle, the cottonwoods on the Boise River and the foothills behind, under a script wordmark.',
    svg: () => { const B = '#6B4226', BD = '#4E2F1A', Y = '#F2C14E', C = '#FFF2D0', SS = '#E6D3A8', TH = '#B8875A', TD = '#8C6239', TG = '#3E6B35', TL = '#5C8E45', RV = '#4A7DB5';
      const P = 'M250,24 C352,20 444,72 456,170 C466,246 440,296 450,356 C460,432 378,480 258,478 C146,476 48,448 44,360 C40,300 64,262 50,192 C36,102 140,28 250,24 Z';
      const win = 'M250,92 C340,92 408,140 408,214 C408,290 340,338 250,338 C160,338 92,290 92,214 C92,140 160,92 250,92 Z';
      const eyes = [[78, 150], [430, 160], [70, 310], [432, 330], [120, 446], [384, 446], [330, 50], [170, 52]].map(([x, y]) => `<path d="M${x - 8},${y} C${x - 4},${y - 6} ${x + 4},${y - 6} ${x + 8},${y}" fill="none" stroke="${BD}" stroke-width="4" stroke-linecap="round"/><circle cx="${x}" cy="${y + 3}" r="2.5" fill="${BD}"/>`).join('');
      const cols = (x1, x2, y1, y2, n) => Array.from({ length: n }, (_, i) => { const x = x1 + (x2 - x1) * (i + .5) / n; return `<path d="M${x},${y1} V${y2}" stroke="#A88E5E" stroke-width="3.5"/>`; }).join('');
      const capitol = `<path d="M140,268 H360 V306 H140 Z" fill="${SS}" stroke="${K}" stroke-width="4"/>${cols(146, 204, 274, 304, 6)}${cols(296, 354, 274, 304, 6)}`
        + `<path d="M204,256 H296 V306 H204 Z" fill="${SS}" stroke="${K}" stroke-width="4"/>${cols(208, 292, 262, 304, 6)}<path d="M198,258 L250,234 L302,258 Z" fill="${SS}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`
        + `<path d="M216,206 H284 V236 H216 Z" fill="${SS}" stroke="${K}" stroke-width="4"/>${cols(218, 282, 210, 234, 8)}<path d="M210,206 H290" stroke="${K}" stroke-width="5"/>`
        + `<path d="M218,204 C218,156 282,156 282,204 Z" fill="${SS}" stroke="${K}" stroke-width="5"/><path d="M234,202 C234,170 240,162 250,160 M266,202 C266,170 260,162 250,160" fill="none" stroke="#A88E5E" stroke-width="3"/>`
        + `<path d="M242,160 V146 H258 V160 Z" fill="${SS}" stroke="${K}" stroke-width="3.5"/><path d="M240,146 C240,136 260,136 260,146 Z" fill="${SS}" stroke="${K}" stroke-width="3"/>`
        + `<path d="M250,136 V128 M238,124 C244,118 248,122 250,126 C252,122 256,118 262,124 C256,124 252,128 250,130 C248,128 244,124 238,124 Z" stroke="#7A9A86" stroke-width="3" fill="#7A9A86"/>`;
      const tree = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0,0 V26" stroke="${BD}" stroke-width="5"/><path d="M-26,4 C-40,-6 -30,-28 -14,-26 C-12,-44 14,-46 18,-30 C36,-34 40,-8 26,2 C20,12 -18,12 -26,4 Z" fill="${TG}" stroke="${K}" stroke-width="3.5"/><path d="M-12,-14 C-4,-22 8,-22 14,-14" fill="none" stroke="${TL}" stroke-width="4"/></g>`;
      return `<path data-edge="" d="${P}" fill="${B}" stroke="${K}" stroke-width="14" stroke-linejoin="round"/><path d="M250,40 C344,36 430,84 440,172 C450,246 424,296 434,354 C444,420 370,462 258,462 C152,460 64,436 60,358 C56,300 80,262 66,194 C54,110 150,44 250,40 Z" fill="none" stroke="${Y}" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>`
        + eyes
        + `<clipPath id="boi63"><path d="${win}"/></clipPath><g clip-path="url(#boi63)"><rect x="80" y="80" width="340" height="270" fill="${Y}"/><path d="M80,160 H420" stroke="#F6D27E" stroke-width="30"/>`
        + `<circle cx="330" cy="176" r="30" fill="#F8E2A2"/>`
        + `<path d="M80,236 C120,200 150,196 186,214 C222,186 262,178 300,202 C336,186 376,192 420,222 V350 H80 Z" fill="${TH}" stroke="${K}" stroke-width="3"/><path d="M80,262 C130,240 170,246 210,258 C260,240 320,240 420,256 V350 H80 Z" fill="${TD}"/>`
        + capitol
        + `<path d="M80,306 H420 V350 H80 Z" fill="${TG}"/><path d="M80,318 C160,312 340,312 420,318 V340 C340,334 160,334 80,340 Z" fill="${RV}"/><path d="M110,326 H170 M210,328 H290 M330,326 H390" stroke="${C}" stroke-width="3"/>`
        + [[110, 300, 1.1], [150, 306, .9], [350, 306, .9], [392, 300, 1.1], [184, 312, .7], [316, 312, .7]].map(([x, y, s]) => tree(x, y, s)).join('')
        + `</g><path d="${win}" fill="none" stroke="${K}" stroke-width="8"/>`
        + tx('BOISE', 250, 80, 34, C, { font: SERIF_F, ls: 12 })
        + `<path d="M108,436 C190,452 330,452 410,420 C340,470 180,476 108,436 Z" fill="${Y}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`
        + tx('Spuds', 252, 418, 128, Y, { font: SCRIPT, weight: 'normal', line: K, w: 12, len: 300 })
        + tx('IDAHO · 1963', 250, 470, 17, C, { font: SANS_F, ls: 5 }); } };

  // ---------- 1963: Abidjan ----------
  out['abidjan_lagunaires.png'] = { colors: ['#F77F00', '#009E60'], about: 'Abidjan grew up on the Ébrié Lagoon, opened to the sea by the Vridi canal in 1950, and became the capital of an independent Ivory Coast in 1960; the Houphouët-Boigny bridge of 1957 joins the Plateau, the new city of offices, to Treichville across the water. The ring is a calabash bowl, its rim scorched with the triangles and dots West African carvers burn into gourds, around the lagoon at sunset: the bridge, the Plateau and a pirogue poled across, in the orange, white and green of the new flag.',
    svg: () => { const O = '#F77F00', G = '#009E60', GD = '#006B40', Y = '#FFEA01', CA = '#DDA85C', CD = '#5A3415', C = '#FFF3DC', SK = '#FFD9A6';
      const N = 40, p = (r, a) => `${(250 + r * Math.cos(a)).toFixed(1)},${(250 + r * Math.sin(a)).toFixed(1)}`;
      const tri = Array.from({ length: N }, (_, i) => { const a1 = i / N * 2 * Math.PI, a2 = (i + 1) / N * 2 * Math.PI, am = (a1 + a2) / 2;
        return i % 2 ? `<path d="M${p(220, a1)} L${p(220, a2)} L${p(207, am)} Z" fill="${CD}"/>` : `<path d="M${p(207, a1)} L${p(207, a2)} L${p(220, am)} Z" fill="${CD}"/>`; }).join('');
      const dots = Array.from({ length: 56 }, (_, i) => { const a = i / 56 * 2 * Math.PI; return `<circle cx="${(250 + 170 * Math.cos(a)).toFixed(1)}" cy="${(250 + 170 * Math.sin(a)).toFixed(1)}" r="2.6" fill="${CD}"/>`; }).join('');
      const disc = circ(250, 250, 162);
      const towers = [[140, 238, 22], [166, 214, 18], [188, 226, 26], [218, 196, 20], [244, 220, 16], [266, 206, 22], [294, 230, 18], [318, 218, 24], [346, 240, 20]].map(([x, y, w]) => `<path d="M${x},272 V${y} H${x + w} V272 Z" fill="${GD}"/>` + Array.from({ length: Math.floor((272 - y) / 10) - 1 }, (_, k) => `<path d="M${x + 4},${y + 8 + k * 10} H${x + w - 4}" stroke="#F9B467" stroke-width="2"/>`).join('')).join('');
      const bridge = `<path d="M60,272 H440 V280 H60 Z" fill="#3A2A20"/>` + Array.from({ length: 13 }, (_, i) => `<path d="M${84 + i * 28},280 V292" stroke="#3A2A20" stroke-width="5"/>`).join('');
      const water = `<path d="M60,286 H440 V420 H60 Z" fill="${G}"/>` + [300, 316].map((y, j) => `<path d="M${60 + j * 14},${y} ${Array.from({ length: 12 }, () => 'q16,-6 32,0').join(' ')}" fill="none" stroke="${C}" stroke-width="2.5" opacity=".8"/>`).join('') + `<path d="M200,292 H300 M214,302 H286 M228,312 H272" stroke="${O}" stroke-width="4" opacity=".9"/>`;
      const pirogue = `<path d="M150,318 C210,332 300,332 360,312 L352,326 C300,344 212,344 160,332 Z" fill="${CD}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M162,326 C220,336 300,336 350,320" fill="none" stroke="${O}" stroke-width="3"/>`
        + `<path d="M282,246 L338,340" stroke="${K}" stroke-width="5" stroke-linecap="round"/><circle cx="292" cy="268" r="9" fill="${K}"/><path d="M286,278 C280,290 282,302 286,322 M296,280 C300,296 300,306 298,322 M286,282 L306,296 M286,284 L300,276" stroke="${K}" stroke-width="7" stroke-linecap="round" fill="none"/>`;
      return `<path data-edge="" d="M24,250 A226,226 0 1 0 476,250 A226,226 0 1 0 24,250 Z" fill="${CA}" stroke="${K}" stroke-width="10"/>`
        + tri + dots + `<path d="${circ(250, 250, 204)}" fill="none" stroke="${CD}" stroke-width="2.5"/>`
        + arc('ABIDJAN', 178, 36, CD, { font: SERIF_F, ls: 10 })
        + tx('· 1963 ·', 250, 452, 20, CD, { font: SANS_F, ls: 4 })
        + `<clipPath id="abj63"><path d="${disc}"/></clipPath><g clip-path="url(#abj63)"><rect x="80" y="80" width="340" height="340" fill="${SK}"/><path d="M80,150 H420" stroke="#FFE7C4" stroke-width="40"/>`
        + `<circle cx="250" cy="236" r="62" fill="${O}"/><circle cx="250" cy="236" r="74" fill="none" stroke="${O}" stroke-width="4" opacity=".5"/>`
        + towers + bridge + water + pirogue + `</g><path d="${disc}" fill="none" stroke="${K}" stroke-width="8"/>`
        // the ribbon, in the flag's green
        + `<path d="M34,352 L80,344 L80,404 L34,412 L52,380 Z M466,352 L420,344 L420,404 L466,412 L448,380 Z" fill="${GD}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`
        + `<path d="M80,344 C190,362 310,362 420,344 V404 C310,422 190,422 80,404 Z" fill="${G}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M90,352 C190,368 310,368 410,352 M90,396 C190,412 310,412 410,396" fill="none" stroke="${Y}" stroke-width="2.5"/>`
        + tx('LAGUNAIRES', 250, 396, 38, W, { font: COND, ls: 3, len: 300 }); } };

  return out;
};
