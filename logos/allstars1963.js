// All-Star Game logos for 1963 to 1968, one per game, drawn for the host city (the rules are in CLAUDE.md). Each frame is new
// to the All-Star series, and each symbol differs from the host club's own logo. make.js passes in its drawing helpers.
module.exports = ({ star, baseball, SERIF, SANS }) => {
  const K = '#111', W = '#fff';
  const t = (s, x, y, size, fill, len, o = {}) => `<text x="${x}" y="${y}" ${o.font || (o.sans ? SANS : SERIF)}${o.it ? ' font-style="italic"' : ''} font-size="${size}" fill="${fill}" text-anchor="middle"${o.ls ? ` letter-spacing="${o.ls}"` : ''}${len ? ` textLength="${len}" lengthAdjust="spacingAndGlyphs"` : ''}${o.line ? ` stroke="${o.line}" stroke-width="${o.w || 8}" paint-order="stroke" stroke-linejoin="round"` : ''}>${s}</text>`;
  const clip = (id, P, inside) => `<defs><clipPath id="${id}"><path d="${P}"/></clipPath></defs><g clip-path="url(#${id})">${inside}</g>`;
  const solid = (d, fill, w = 12) => `<path data-edge="" d="${d}" fill="${fill}" stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const burst = (x, y, n, r1, r2, fill, edge = '') => `<path${edge} d="M${Array.from({ length: n * 2 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / n, r = i % 2 ? r2 : r1; return `${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)}`; }).join(' L')} Z" fill="${fill}"/>`;
  // A seam along a quadratic curve, with its stitches drawn across it.
  const seam = (x0, y0, cx, cy, x1, y1, color, n = 9, len = 9) => {
    const pt = u => [(1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * cx + u * u * x1, (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * cy + u * u * y1];
    const ticks = Array.from({ length: n }, (_, i) => { const u = (i + 0.5) / n, [x, y] = pt(u), dx = 2 * (1 - u) * (cx - x0) + 2 * u * (x1 - cx), dy = 2 * (1 - u) * (cy - y0) + 2 * u * (y1 - cy), m = Math.hypot(dx, dy), nx = -dy / m, ny = dx / m;
      return `M${(x - nx * len + dx / m * 3).toFixed(1)},${(y - ny * len + dy / m * 3).toFixed(1)} L${(x + nx * len - dx / m * 3).toFixed(1)},${(y + ny * len - dy / m * 3).toFixed(1)}`; }).join(' ');
    return `<path d="M${x0},${y0} Q${cx},${cy} ${x1},${y1}" fill="none" stroke="${color}" stroke-width="4"/><path d="${ticks}" fill="none" stroke="${color}" stroke-width="4" stroke-linecap="round"/>`;
  };
  const JA = `font-family="WenQuanYi Zen Hei, Yu Gothic, Meiryo, sans-serif" font-weight="bold"`;
  const out = {};

  out['allstar_1963.png'] = { colors: ['#6E1E3A', '#8E6CC0'], about: 'Brisbane hosts the 1963 All-Star Game. The crest is the Story Bridge, the great steel cantilever over the Brisbane River at Kangaroo Point, built through the Depression by local men and opened in 1940; its two peaks and the dip between them are the outline of the logo. The Southern Cross, the stars of the Australian flag, hangs in the gap, and the truss is lit jacaranda purple, the color the city turns every October and November.',
    svg: () => { const M = '#6E1E3A', J = '#B9A0E0', S = '#2A3550', R = '#1F5C8C', L = '#7FB3DA', Y = '#F2C14E';
      const top = x => x <= 140 ? 262 - (x - 14) * (188 / 126) : x <= 250 ? 74 + (x - 140) * (122 / 110) : x <= 360 ? 196 - (x - 250) * (122 / 110) : 74 + (x - 360) * (188 / 126);
      const T = 'M14,262 L140,74 L250,196 L360,74 L486,262 Z';
      const xs = Array.from({ length: 17 }, (_, i) => 14 + i * 29.5);
      const verts = xs.map(x => `M${x.toFixed(1)},262 V${top(x).toFixed(1)}`).join(' ');
      const diags = xs.slice(1).map((x, i) => { const a = xs[i]; return i % 2 ? `M${a.toFixed(1)},262 L${x.toFixed(1)},${top(x).toFixed(1)}` : `M${a.toFixed(1)},${top(a).toFixed(1)} L${x.toFixed(1)},262`; }).join(' ');
      const inner = 'M40,236 L140,104 L250,222 L360,104 L460,236';
      const lattice = `<rect x="0" y="0" width="500" height="270" fill="${J}"/><path d="${verts} ${diags}" stroke="${S}" stroke-width="7"/><path d="${inner}" fill="none" stroke="${S}" stroke-width="9" stroke-linejoin="round"/>`;
      const cross = [[250, 34, 19], [203, 92, 16], [296, 78, 16], [250, 150, 21]].map(([x, y, r]) => burst(x, y, 7, r, r * 0.45, W, ' data-edge="" stroke="' + K + '" stroke-width="3"')).join('') + burst(276, 116, 5, 10, 4.5, W);
      return cross + clip('sb63', T, lattice) + `<path data-edge="" d="${T}" fill="none" stroke="${K}" stroke-width="13" stroke-linejoin="round"/>`
        + `<path d="M140,262 V300 M360,262 V300" stroke="${K}" stroke-width="10"/>`
        + solid('M14,262 H486 V440 Q486,486 440,486 H60 Q14,486 14,440 Z', R, 13)
        + solid('M14,262 H486 V320 H14 Z', M, 13) + t('ALL-STAR GAME', 250, 306, 40, W, 400, { sans: true })
        + t('BRISBANE', 250, 388, 66, W, 390, { line: K, w: 10 })
        + `<path d="M40,410 q15,-9 30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0" fill="none" stroke="${L}" stroke-width="5" stroke-linecap="round"/>`
        + t('1963', 250, 468, 44, Y, 130, { sans: true, line: K, w: 8 }); } };

  out['allstar_1964.png'] = { colors: ['#6E5A48', '#C8102E'], about: 'Valencia hosts the 1964 All-Star Game, the year Raúl Leoni took office as Venezuela\'s president, the first time one elected president handed power to another. Long before the city, people around Lake Valencia pecked pictures into the granite of the hills to the north, and the boulders of Piedra Pintada near Guacara are covered with their spirals and figures. The crest is one of those stones, with a figure holding up a ball. The game is in Spanish, Juego de Estrellas.',
    svg: () => { const S = '#6E5A48', D = '#4E3E31', G = '#EED7A8', R = '#C8102E', B = '#0B3A82', Y = '#F7C631';
      const P = 'M58,250 C36,160 92,58 194,38 C262,24 334,34 392,70 C462,112 484,200 452,282 C432,334 382,350 250,352 C138,354 74,318 58,250 Z';
      const specks = [[110, 120], [160, 70], [330, 60], [410, 130], [430, 230], [96, 270], [180, 320], [320, 330], [380, 300], [140, 220], [370, 190], [300, 250], [210, 280], [400, 90], [90, 190]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${3 + i % 3 * 2}" fill="${i % 2 ? D : '#8A7560'}"/>`).join('');
      const g = (d, w = 10) => `<path d="${d}" fill="none" stroke="${G}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
      const spiral = g('M' + Array.from({ length: 61 }, (_, i) => { const a = i * Math.PI / 12, r = 3 + a * 3.4; return `${(126 + r * Math.cos(a)).toFixed(1)},${(196 + r * Math.sin(a)).toFixed(1)}`; }).join(' L'), 9);
      const figure = `<circle cx="250" cy="112" r="24" fill="none" stroke="${G}" stroke-width="10"/><circle cx="242" cy="108" r="4" fill="${G}"/><circle cx="258" cy="108" r="4" fill="${G}"/>`
        + g('M230,90 L218,68 M250,86 V62 M270,90 L282,68') + g('M250,136 V236 M250,162 L204,140 L196,102 M250,162 L298,142 L316,112 M250,236 L222,266 L214,300 M250,236 L278,266 L286,300 M206,300 H222 M278,300 H294')
        + `<circle cx="328" cy="88" r="24" fill="none" stroke="${G}" stroke-width="9"/>` + g('M316,70 Q326,88 316,106 M340,70 Q330,88 340,106', 5);
      const lake = g('M350,246 l14,-14 l14,14 l14,-14 l14,14 l14,-14 M350,272 l14,-14 l14,14 l14,-14 l14,14 l14,-14', 7) + `<circle cx="140" cy="290" r="7" fill="${G}"/><circle cx="164" cy="300" r="7" fill="${G}"/><circle cx="116" cy="300" r="7" fill="${G}"/>`;
      return solid(P, S, 13) + clip('pp64', P, specks + `<path d="M70,240 C110,330 300,350 440,280 L440,360 H60 Z" fill="${D}" opacity=".45"/>`) + spiral + figure + lake
        + solid('M40,366 H460 V486 H40 Z', B, 12) + `<path d="M56,380 H444 M56,472 H444" stroke="${Y}" stroke-width="4"/>`
        + t('VALENCIA', 250, 438, 60, Y, 360, { line: K, w: 9 }) + t('1964', 250, 468, 26, W, 76, { sans: true })
        + solid('M14,300 H486 L462,330 L486,360 H14 L38,330 Z', R, 11) + t('JUEGO DE ESTRELLAS', 250, 343, 34, W, 380, { sans: true }); } };

  out['allstar_1965.png'] = { colors: ['#D4A62A', '#203468'], about: 'Vienna hosts the 1965 All-Star Game. The crest is the Secession building, put up in 1898 by the young artists who broke away from the city\'s academy, with its motto over the door: to every age its art, to art its freedom. The dome is an openwork sphere of some three thousand gilded laurel leaves that the Viennese call the golden cabbage; here it is stitched like a baseball. The game is in German, Allstar-Spiel.',
    svg: () => { const G = '#D9AE34', H = '#F3D36B', O = '#9C7418', N = '#203468', C = '#F6F1E3', E = '#C9C2AE', R = '#C8102E';
      const leaves = []; for (let r = 0; r < 14; r++) for (let c = 0; c < 13; c++) { const x = 126 + c * 21 + (r % 2) * 10.5, y = 52 + r * 17; leaves.push(`<ellipse cx="${x}" cy="${y}" rx="10" ry="5" transform="rotate(${(r + c) % 2 ? 35 : -35} ${x} ${y})" fill="${(r * 3 + c) % 4 ? H : O}"/>`); }
      const dome = `<circle data-edge="" cx="250" cy="160" r="112" fill="${G}" stroke="${K}" stroke-width="12"/>` + clip('kr65', 'M138,160 a112,112 0 1 0 224,0 a112,112 0 1 0 -224,0 Z', leaves.join('') + `<circle cx="250" cy="160" r="112" fill="none" stroke="${O}" stroke-width="14" opacity=".6"/>`)
        + seam(176, 72, 226, 160, 176, 248, R, 8, 10) + seam(324, 72, 274, 160, 324, 248, R, 8, 10);
      const pylon = x => solid(`M${x},300 V170 H${x - 8} V150 H${x + 58} V170 H${x + 50} V300 Z`, C, 10) + `<path d="M${x + 12},186 V290 M${x + 38},186 V290" stroke="${E}" stroke-width="5"/>`;
      const tree = x => `<path d="M${x},358 V456" stroke="${G}" stroke-width="6"/>` + [364, 392, 420].map(y => `<circle cx="${x - 9}" cy="${y}" r="7" fill="${G}"/><circle cx="${x + 9}" cy="${y + 15}" r="7" fill="${G}"/>`).join('');
      return dome + pylon(110) + pylon(332)
        + solid('M28,284 H472 V470 H28 Z', C, 12) + solid('M14,470 H486 V490 H14 Z', N, 8)
        + `<path d="M28,346 H472" stroke="${K}" stroke-width="6"/>` + `<path d="M28,290 H472 V340 H28 Z" fill="${N}"/>`
        + t('ALLSTAR-SPIEL', 250, 330, 36, H, 380, { sans: true })
        + tree(62) + tree(438)
        + `<path d="M190,470 V390 Q190,370 210,370 H290 Q310,370 310,390 V470" fill="${N}" stroke="${K}" stroke-width="6"/>`
        + t('WIEN', 250, 422, 46, H, 100, { sans: true }) + t('1965', 250, 456, 28, C, 86, { sans: true })
        + [130, 370].map(x => `<rect x="${x - 34}" y="372" width="68" height="70" fill="none" stroke="${G}" stroke-width="5"/><circle cx="${x}" cy="407" r="18" fill="none" stroke="${G}" stroke-width="5"/><circle cx="${x}" cy="407" r="6" fill="${G}"/>`).join(''); } };

  out['allstar_1966.png'] = { colors: ['#1E1E22', '#E8B33A'], about: 'Rochester hosts the 1966 All-Star Game. George Eastman built his camera company here, and in 1900 it put out the Brownie, a cardboard box camera that sold for a dollar and put photography in everybody\'s hands. The crest is a box camera of that kind with the ball in its lens and a strip of film run through it. Rochester has made the world\'s film ever since; in 1966 its newest cameras loaded from a cartridge.',
    svg: () => { const B = '#1E1E22', L = '#34343A', C = '#CDD3DC', D = '#8C95A3', Y = '#E8B33A', U = '#1F4E9A', F = '#5A3A22', P = '#F6EBCB';
      const dots = []; for (let y = 140; y < 470; y += 12) for (let x = 120; x < 384; x += 12) dots.push(`M${x + (y / 12 % 2) * 6},${y} h2`);
      const finder = x => `<rect x="${x}" y="74" width="46" height="40" rx="5" fill="${C}" stroke="${K}" stroke-width="6"/><rect x="${x + 8}" y="82" width="30" height="24" fill="#2B3E5C"/><path d="M${x + 12},86 l10,0" stroke="#9FC2E8" stroke-width="4"/>`;
      const frames = [['ALL', 41], ['STAR', 186], ['GAME', 331]].map(([w, x]) => `<rect x="${x}" y="318" width="128" height="56" fill="${P}"/>` + t(w, x + 64, 361, 40, B, w.length > 3 ? 106 : 84, { sans: true })).join('');
      const holes = Array.from({ length: 22 }, (_, i) => `<rect x="${30 + i * 20.5}" y="304" width="10" height="8" rx="2" fill="${P}"/><rect x="${30 + i * 20.5}" y="380" width="10" height="8" rx="2" fill="${P}"/>`).join('');
      return `<path data-edge="" d="M196,62 Q250,8 304,62" fill="none" stroke="${K}" stroke-width="24" stroke-linecap="round"/><path d="M196,62 Q250,8 304,62" fill="none" stroke="${F}" stroke-width="10" stroke-linecap="round"/>`
        + solid('M128,56 H372 Q392,56 392,76 V454 Q392,474 372,474 H128 Q108,474 108,454 V76 Q108,56 128,56 Z', B, 13)
        + `<path d="${dots.join(' ')}" stroke="${L}" stroke-width="4" stroke-linecap="round"/>`
        + finder(126) + finder(328) + `<rect x="184" y="76" width="132" height="36" rx="4" fill="${Y}" stroke="${K}" stroke-width="5"/>` + t('1966', 250, 106, 32, B, 96, { sans: true })
        + `<circle cx="250" cy="208" r="84" fill="${C}" stroke="${K}" stroke-width="9"/><circle cx="250" cy="208" r="84" fill="none" stroke="${D}" stroke-width="6" stroke-dasharray="4 8"/><circle cx="250" cy="208" r="64" fill="#0F1B2E" stroke="${K}" stroke-width="6"/>`
        + baseball(250, 208, 50) + `<path d="M214,186 A44,44 0 0 1 244,162" fill="none" stroke="#9FC2E8" stroke-width="7" stroke-linecap="round" opacity=".9"/><circle cx="250" cy="208" r="50" fill="#5A8FD0" opacity=".18"/>`
        + solid('M14,296 H486 L476,343 L486,396 H14 L24,343 Z', '#2A2320', 9) + holes + frames
        + solid('M134,410 H366 V460 H134 Z', U, 8) + t('ROCHESTER', 250, 448, 36, W, 214, { sans: true }); } };

  out['allstar_1967.png'] = { colors: ['#2B3F8C', '#7DB342'], about: 'Shizuoka hosts the 1967 All-Star Game. The city is the capital of Japan\'s plastic models: the woodworkers who once made furniture and boxes here turned to plastic kits after the war, and its makers sent tanks, ships and trains all over the world. The crest is a kit still on its sprue, its parts a baseball, the city\'s name (静岡), the year and a bullet train of the Tōkaidō Shinkansen, which has run through Shizuoka since 1964. The game is in Japanese (オールスターゲーム).',
    svg: () => { const N = '#2B3F8C', G = '#7DB342', D = '#4E7A22', C = '#E8EBF0', U = '#1F5FB0', Y = '#F2C14E';
      const runner = (d, w = 12) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w + 10}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${N}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
      const gate = (x1, y1, x2, y2) => `<path d="M${x1},${y1} L${x2},${y2}" stroke="${K}" stroke-width="9"/><path d="M${x1},${y1} L${x2},${y2}" stroke="${N}" stroke-width="4"/>`;
      const tag = (x, y, s) => `<rect x="${x - 17}" y="${y - 13}" width="34" height="24" rx="4" fill="${N}" stroke="${K}" stroke-width="4"/>` + t(s, x, y + 6, 15, W, 0, { sans: true });
      const train = `<path d="M60,276 H360 C410,276 444,288 452,300 C444,316 410,322 360,322 H60 Z" fill="${C}" stroke="${K}" stroke-width="6"/><path d="M60,304 H374 C410,304 432,302 446,306 L436,313 C420,318 400,320 360,320 H60 Z" fill="${U}"/>`
        + `<path d="M386,280 C410,280 430,288 440,296 L404,296 Z" fill="#2B3E5C"/>` + Array.from({ length: 9 }, (_, i) => `<rect x="${76 + i * 32}" y="286" width="18" height="12" rx="2" fill="#2B3E5C"/>`).join('');
      return `<rect data-edge="" x="20" y="34" width="460" height="436" rx="26" fill="none" stroke="${K}" stroke-width="28"/><rect x="20" y="34" width="460" height="436" rx="26" fill="none" stroke="${N}" stroke-width="16"/>`
        + `<rect x="34" y="48" width="432" height="408" rx="14" fill="#F4F1E8"/>`
        + runner('M250,48 V258 M34,258 H466') + runner('M40,400 H460', 8)
        + gate(94, 150, 50, 150) + gate(206, 150, 250, 150) + baseball(150, 150, 54) + tag(150, 230, 'A1')
        + gate(250, 100, 270, 100) + gate(314, 48, 314, 66) + gate(456, 180, 466, 180) + gate(412, 222, 412, 258) + gate(360, 120, 380, 150)
        + t('静', 314, 140, 92, G, 0, { font: JA, line: K, w: 9 }) + t('岡', 412, 216, 92, G, 0, { font: JA, line: K, w: 9 })
        + train + gate(110, 276, 110, 258) + gate(300, 276, 300, 258)
        + t('オールスターゲーム', 250, 370, 40, N, 400, { font: JA })
        + ['1', '9', '6', '7'].map((d, i) => { const x = 160 + i * 60; return gate(x, 400, x, 410) + t(d, x, 450, 48, Y, 0, { sans: true, line: K, w: 8 }); }).join(''); } };

  out['allstar_1968.png'] = { colors: ['#008253', '#C79A5A'], about: 'Hermosillo hosts the 1968 All-Star Game, the year Mexico hosts the Olympics. West of the city, on the coast of the Gulf of California, live the Seri, the Comcaac, who coil great baskets of torote stems sewn so tight they hold water, and who in the early 1960s began carving the desert\'s ironwood into animals, sold in Hermosillo and Bahía de Kino. The crest is one of those baskets, with an ironwood sea turtle, the animal the Seri hold sacred, on its side. The game is in Spanish, Juego de Estrellas.',
    svg: () => { const T = '#D9B77E', L = '#C49A5E', Br = '#4A2A16', Rr = '#A4432A', I = '#5B3A22', I2 = '#7E5534', Gn = '#008253', O = '#F58A1F';
      const P = 'M180,62 H320 V96 C384,116 474,176 474,290 C474,392 412,462 340,484 H160 C88,462 26,392 26,290 C26,176 116,116 180,96 Z';
      const coils = Array.from({ length: 44 }, (_, i) => `M0,${70 + i * 9.6} H500`).join(' ');
      const zig = (y, h, n, x0, x1, c) => { const w = (x1 - x0) / n; return `<path d="M${x0},${y + h} ${Array.from({ length: n }, (_, i) => `L${(x0 + i * w + w / 2).toFixed(1)},${y} L${(x0 + (i + 1) * w).toFixed(1)},${y + h}`).join(' ')} Z" fill="${c}"/>`; };
      const steps = Array.from({ length: 9 }, (_, i) => { const x = 34 + i * 48; return `<path d="M${x},160 h16 v-12 h16 v-12 h16 v24 h-16 v12 Z" fill="${i % 2 ? Rr : Br}"/>`; }).join('');
      const turtle = `<g transform="translate(250 226)">`
        + `<path d="M-60,-30 C-110,-70 -150,-60 -160,-40 C-130,-36 -100,-20 -70,0 Z M60,-30 C110,-70 150,-60 160,-40 C130,-36 100,-20 70,0 Z" fill="${I}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`
        + `<path d="M-46,40 C-76,56 -90,74 -86,84 C-66,78 -48,64 -36,52 Z M46,40 C76,56 90,74 86,84 C66,78 48,64 36,52 Z" fill="${I}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`
        + `<ellipse cx="0" cy="-84" rx="24" ry="28" fill="${I}" stroke="${K}" stroke-width="6"/><circle cx="-9" cy="-92" r="3.5" fill="${K}"/><circle cx="9" cy="-92" r="3.5" fill="${K}"/>`
        + `<ellipse cx="0" cy="4" rx="76" ry="70" fill="${I}" stroke="${K}" stroke-width="7"/>`
        + [[60, 56], [44, 40], [28, 25], [13, 11]].map(([rx, ry], i) => `<ellipse cx="${12 + i * 3}" cy="${12 + i * 2}" rx="${rx}" ry="${ry}" transform="rotate(-20 12 12)" fill="none" stroke="${I2}" stroke-width="${i === 3 ? 7 : 5}"/>`).join('') + `<path d="M-70,-10 C-60,-30 -50,-44 -30,-56 M68,30 C60,46 46,58 24,66" fill="none" stroke="${I2}" stroke-width="5"/>`
        + `<path d="M-36,-40 C-20,-56 10,-58 26,-50" fill="none" stroke="#B88A5C" stroke-width="7" stroke-linecap="round"/></g>`;
      return solid(P, T, 13) + clip('sr68', P, `<path d="${coils}" stroke="${L}" stroke-width="2.5"/>` + `<rect x="0" y="62" width="500" height="36" fill="${Br}"/>` + steps + zig(440, 44, 12, 0, 500, Br) + zig(452, 32, 12, 0, 500, Rr))
        + `<path data-edge="" d="${P}" fill="none" stroke="${K}" stroke-width="13" stroke-linejoin="round"/>`
        + t('1968', 250, 92, 28, T, 100, { sans: true }) + turtle
        + solid('M10,320 H490 L466,350 L490,380 H10 L34,350 Z', Gn, 11) + t('JUEGO DE ESTRELLAS', 250, 363, 34, W, 390, { sans: true })
        + t('HERMOSILLO', 250, 430, 52, O, 330, { line: K, w: 9 }); } };

  return out;
};
