// The 1898 and 1899 primary rebrands (data/rebrands.json), drawn late: Vancouver, Santo Domingo, Melbourne and Sydney
// (1898); Panama City, Raleigh and Taipei (1899). Marks of the 1890s, before the crest era: the same colors and city
// symbol as each club's first mark, with a new frame, art and lettering. make.js passes in its drawing helpers.
module.exports = ({ SERIF, SANS }) => {
  const K = '#111', W = '#fff';
  const t = (s, x, y, size, fill, len, o = {}) => `<text x="${x}" y="${y}" ${o.font || (o.sans ? SANS : SERIF)}${o.it ? ' font-style="italic"' : ''} font-size="${size}" fill="${fill}" text-anchor="middle"${o.sp ? ` letter-spacing="${o.sp}"` : ''}${len ? ` textLength="${len}" lengthAdjust="spacingAndGlyphs"` : ''}${o.line ? ` stroke="${o.line}" stroke-width="${o.w || 8}" stroke-linejoin="round" paint-order="stroke"` : ''}${o.rot ? ` transform="rotate(${o.rot} ${x} ${y})"` : ''}>${s}</text>`;
  // Text along a circle of radius r around (cx, cy): over the top, or along the bottom reading left to right.
  const arc = (id, s, r, size, fill, o = {}) => { const cx = o.cx ?? 250, cy = o.cy ?? 250;
    const d = o.bottom ? `M${cx - r},${cy} A${r},${r} 0 0 0 ${cx + r},${cy}` : `M${cx - r},${cy} A${r},${r} 0 0 1 ${cx + r},${cy}`;
    return `<defs><path id="${id}" d="${d}"/></defs><text ${o.sans ? SANS : SERIF} font-size="${size}" fill="${fill}" text-anchor="middle" letter-spacing="${o.sp ?? 5}"${o.bottom ? ' dominant-baseline="hanging"' : ''}${o.line ? ` stroke="${o.line}" stroke-width="${o.w || 8}" stroke-linejoin="round" paint-order="stroke"` : ''}><textPath href="#${id}" startOffset="50%">${s}</textPath></text>`; };
  // A star of n points (the Commonwealth Star's seven, or five).
  const starN = (cx, cy, r, fill, n = 7, inner = 0.45) => `<polygon points="${Array.from({ length: n * 2 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / n, rr = i % 2 ? r * inner : r; return `${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`; }).join(' ')}" fill="${fill}"/>`;
  // The Southern Cross as on Australia's flag: four seven-pointed stars and the small five-pointed Epsilon.
  const cross = (x, y, s, fill) => starN(x, y - 70 * s, 13 * s, fill) + starN(x - 46 * s, y - 14 * s, 13 * s, fill) + starN(x + 40 * s, y - 30 * s, 11 * s, fill) + starN(x, y + 54 * s, 15 * s, fill) + starN(x + 22 * s, y + 10 * s, 7 * s, fill, 5);
  const circ = (r, fill, o = {}) => `<circle cx="${o.cx ?? 250}" cy="${o.cy ?? 250}" r="${r}" fill="${fill}"${o.line ? ` stroke="${o.line}" stroke-width="${o.w || 6}"` : ''}${o.edge ? ' data-edge=""' : ''}/>`;
  const out = {};

  // ---- Vancouver: the orca and the North Shore mountains, now on a round patch with an arched name and a script tail.
  out['vancouver_canadians_1898.png'] = { colors: ['#D50032', '#FFFFFF'],
    about: 'In 1898 Vancouver was the outfitting port of the Klondike gold rush, twelve years after the railway reached the sea. The new mark is a round patch with the name arched over it: an orca breaches below the Lions, the twin peaks over the North Shore, and Canadians runs across in script with a long tail.',
    svg: () => { const R = '#D50032', D = '#7A0019', S = '#F6E7CC', M = '#5B7083', B = '#2D6CB5';
      const orca = `<g transform="translate(262 262) rotate(-24)"><path d="M-88,12 L-128,-14 L-114,12 L-130,38 Z" fill="${K}" stroke="${W}" stroke-width="4" stroke-linejoin="round"/><path d="M-4,-30 L8,-84 L34,-28 Z" fill="${K}" stroke="${W}" stroke-width="4" stroke-linejoin="round"/><path d="M-92,10 C-60,-32 40,-42 92,-6 C104,4 98,16 82,20 C40,32 -40,32 -92,10 Z" fill="${K}" stroke="${W}" stroke-width="4"/><path d="M64,14 C30,26 -20,28 -52,18 C-20,16 20,10 64,14 Z" fill="${W}"/><ellipse cx="52" cy="-8" rx="13" ry="5" fill="${W}" transform="rotate(-8 52 -8)"/><path d="M18,22 L2,52 L36,26 Z" fill="${K}"/></g>`;
      const art = `<defs><clipPath id="van98"><circle cx="250" cy="240" r="140"/></clipPath></defs><g clip-path="url(#van98)"><rect x="100" y="90" width="300" height="300" fill="${S}"/>
        <path d="M90,262 L150,214 L186,196 L216,156 L238,184 L262,176 L286,132 L314,180 L352,206 L410,262 Z" fill="${M}"/><path d="M216,156 L200,178 L214,176 L224,184 L232,176 Z M286,132 L270,160 L284,156 L294,166 L302,158 Z" fill="${W}"/>
        <rect x="90" y="262" width="320" height="140" fill="${B}"/>${[290, 316, 342].map(y => `<path d="M100,${y} q25,-8 50,0 t50,0 t50,0 t50,0 t50,0 t50,0" fill="none" stroke="#8DB8E8" stroke-width="4"/>`).join('')}
        ${orca}<path d="M176,282 q10,-22 26,-6 M330,248 q14,-20 24,2" fill="none" stroke="${W}" stroke-width="6" stroke-linecap="round"/></g>`;
      return circ(202, R, { cy: 240, line: W, w: 8, edge: 1 }) + circ(186, 'none', { cy: 240, line: W, w: 3 }) + circ(142, 'none', { cy: 240, line: W, w: 8 }) + art
        + arc('van98a', 'VANCOUVER', 158, 38, W, { cy: 240, sp: 6 }) + t('18', 76, 252, 26, W, 0, { sans: 1 }) + t('71', 424, 252, 26, W, 0, { sans: 1 })
        + `<path d="M108,402 C190,424 330,420 432,382" fill="none" stroke="${D}" stroke-width="22" stroke-linecap="round"/><path d="M108,402 C190,424 330,420 432,382" fill="none" stroke="${W}" stroke-width="9" stroke-linecap="round"/>`
        + t('Canadians', 254, 382, 94, W, 340, { it: 1, line: D, w: 16 }); } };

  // ---- Santo Domingo: the tiger before the Puerta del Conde, on a gold winter-league roundel with a slanted name.
  out['santo_domingo_tigres_1898.png'] = { colors: ['#111111', '#FFC001'],
    about: 'The Puerta del Conde, the old city gate of Santo Domingo, is where the Dominican flag was first raised in February 1844. On the 1898 roundel the tiger stands before its brick tower with that flag flying over it, and the club\'s name crosses the badge on a slanted banner, as Dominican clubs letter theirs.',
    svg: () => { const Y = '#FFC001', O = '#F08A1C', BR = '#B5652E', BD = '#7E3F1A', BL = '#002D62', RD = '#CE1126';
      const bricks = Array.from({ length: 9 }, (_, r) => `<path d="M120,${180 + r * 18} H380" stroke="${BD}" stroke-width="2.5"/>` + Array.from({ length: 10 }, (_, c) => `<path d="M${120 + c * 28 + (r % 2) * 14},${180 + r * 18} v18" stroke="${BD}" stroke-width="2.5"/>`).join('')).join('');
      const gate = `<rect x="120" y="180" width="260" height="170" fill="${BR}"/>${bricks}<path d="M112,172 H388 V184 H112 Z" fill="#D8B07A" stroke="${K}" stroke-width="4"/>
        <rect x="212" y="132" width="76" height="42" fill="${BR}" stroke="${K}" stroke-width="4"/><path d="M234,174 V150 a16,16 0 0 1 32,0 V174 Z" fill="${K}"/><path d="M204,124 H296 V134 H204 Z" fill="#D8B07A" stroke="${K}" stroke-width="4"/>
        <path d="M250,122 V100" stroke="${K}" stroke-width="4"/><g transform="translate(252 102) scale(0.8)"><rect width="40" height="26" fill="${W}"/><rect width="17" height="10" fill="${BL}"/><rect x="23" width="17" height="10" fill="${RD}"/><rect y="16" width="17" height="10" fill="${RD}"/><rect x="23" y="16" width="17" height="10" fill="${BL}"/><rect width="40" height="26" fill="none" stroke="${K}" stroke-width="2"/></g>`;
      const tiger = `<g transform="translate(250 262)"><path d="M-64,-40 L-70,-92 L-28,-66 Z M64,-40 L70,-92 L28,-66 Z" fill="${O}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M-58,-52 L-60,-78 L-40,-64 Z M58,-52 L60,-78 L40,-64 Z" fill="${K}"/>
        <ellipse cx="0" cy="0" rx="78" ry="72" fill="${O}" stroke="${K}" stroke-width="6"/><path d="M0,-72 L-8,-52 L0,-38 L8,-52 Z M-76,-6 L-46,-2 L-72,10 Z M76,-6 L46,-2 L72,10 Z M-70,-34 L-44,-24 L-62,-18 Z M70,-34 L44,-24 L62,-18 Z" fill="${K}"/>
        <path d="M-50,-16 L-14,-6 L-22,10 L-46,4 Z M50,-16 L14,-6 L22,10 L46,4 Z" fill="#FFE14D" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><circle cx="-26" cy="0" r="5" fill="${K}"/><circle cx="26" cy="0" r="5" fill="${K}"/>
        <path d="M-12,18 H12 L0,30 Z" fill="${K}"/><path d="M-34,34 C-20,30 -8,34 0,30 C8,34 20,30 34,34 C30,62 -30,62 -34,34 Z" fill="#8E1B12" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-26,35 L-20,50 L-14,35 Z M26,35 L20,50 L14,35 Z" fill="${W}"/>
        <ellipse cx="0" cy="38" rx="66" ry="40" fill="none"/></g>`;
      return circ(204, Y, { line: K, w: 10, edge: 1 }) + circ(154, K) + `<defs><clipPath id="sdo98"><circle cx="250" cy="250" r="148"/></clipPath></defs><g clip-path="url(#sdo98)">${gate}</g>` + circ(150, 'none', { line: Y, w: 5 }) + tiger
        + arc('sdo98a', 'SANTO DOMINGO', 168, 34, K, { sp: 3 })
        + `<g transform="rotate(-6 250 362)"><path data-edge="" d="M28,336 L70,340 L58,362 L70,386 L28,388 Z M472,336 L430,340 L442,362 L430,386 L472,388 Z" fill="#B88A00" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M62,326 H438 V396 H62 Z" fill="${K}" stroke="${Y}" stroke-width="6"/></g>`
        + t('TIGRES', 250, 384, 56, Y, 300, { rot: -6 }) + t('1871', 250, 432, 24, K, 0, { sans: 1, sp: 3 }); } };

  // ---- Melbourne: the ace of spades with the Southern Cross inside it, on a silver roundel like a card's back.
  out['melbourne_aces_1898.png'] = { colors: ['#111111', '#E6E6E6'],
    about: 'Marvellous Melbourne was the biggest city in Australia in 1898, and in June that year Victoria voted for Federation, which would make it the first seat of the new Commonwealth. The new roundel lays the Southern Cross inside the ace\'s spade, with the card\'s own corner marks on either side, under a silver ring like the edge of a gambler\'s chip.',
    svg: () => { const S = '#E6E6E6', G = '#9AA0A8';
      const spade = 'M250,112 C292,170 360,204 360,262 C360,306 318,326 284,302 C290,330 302,352 322,366 H178 C198,352 210,330 216,302 C182,326 140,306 140,262 C140,204 208,170 250,112 Z';
      const notch = [66, 78, 90, 102, 114, 246, 258, 270, 282, 294].map(a => `<rect x="245" y="42" width="10" height="24" fill="${K}" transform="rotate(${a} 250 250)"/>`).join('');
      return circ(210, S, { line: K, w: 6, edge: 1 }) + notch + circ(160, K, { line: G, w: 6 }) + circ(146, 'none', { line: S, w: 2 })
        + `<g transform="translate(250 252) scale(0.84) translate(-250 -244)"><path d="${spade}" fill="${S}" stroke="${G}" stroke-width="5" stroke-linejoin="round"/>${cross(250, 236, 1.15, K)}</g>`
        + `<g transform="translate(-26 -6)">` + t('A', 162, 192, 34, S) + `<path d="M162,202 c6,8 16,12 16,20 c0,8 -10,10 -14,4 c1,6 3,10 6,12 h-16 c3,-2 5,-6 6,-12 c-4,6 -14,4 -14,-4 c0,-8 10,-12 16,-20 Z" fill="${S}"/></g>`
        + `<g transform="rotate(180 250 250) translate(-26 -6)">${t('A', 162, 192, 34, S)}<path d="M162,202 c6,8 16,12 16,20 c0,8 -10,10 -14,4 c1,6 3,10 6,12 h-16 c3,-2 5,-6 6,-12 c-4,6 -14,4 -14,-4 c0,-8 10,-12 16,-20 Z" fill="${S}"/></g>`
        + arc('mel98a', 'MELBOURNE', 170, 34, K, { sp: 6 }) + arc('mel98b', 'ACES · 1871', 168, 28, K, { bottom: 1, sp: 6 }); } };

  // ---- Sydney: the white sails of an eighteen-footer racing on the harbor, in a rope-bound oval under the Southern Cross.
  out['sydney_blue_sox_1898.png'] = { colors: ['#233F94', '#D8C18D'],
    about: 'Sydney\'s eighteen-footers, open boats carrying huge clouds of sail, began racing on the harbor in the 1890s, with ferries full of punters following them down the course. The 1898 mark is one of them heeling under the Southern Cross, inside a rope-bound oval, with the club\'s name on a ribbon across the water.',
    svg: () => { const B = '#233F94', N = '#152A66', C = '#D8C18D', CD = '#9C8452', SEA = '#2F66B8';
      const O = 'M250,72 C376,72 462,150 462,250 C462,350 376,428 250,428 C124,428 38,350 38,250 C38,150 124,72 250,72 Z';
      const boat = `<g transform="translate(286 316) scale(0.84) translate(-280 -310) rotate(8 270 300)"><path d="M268,96 V300" stroke="#5A3A1E" stroke-width="7"/><path d="M276,104 C340,170 372,240 384,292 L276,296 Z" fill="${W}" stroke="${N}" stroke-width="5" stroke-linejoin="round"/><path d="M260,112 C224,170 196,230 186,290 L260,294 Z" fill="#F4EEDD" stroke="${N}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M296,150 L340,190 M300,200 L358,236 M302,248 L372,270" stroke="#C9D3E8" stroke-width="3"/><path d="M168,298 H396 C388,316 366,326 340,326 H200 C184,326 172,312 168,298 Z" fill="#7A4B27" stroke="${N}" stroke-width="5" stroke-linejoin="round"/></g>`;
      return `<path data-edge="" d="${O}" fill="${C}"/><path d="${O}" fill="none" stroke="${CD}" stroke-width="22" stroke-dasharray="10 8"/><path d="${O}" fill="none" stroke="${N}" stroke-width="5"/>`
        + `<defs><clipPath id="syd98"><ellipse cx="250" cy="250" rx="196" ry="162"/></clipPath></defs><g clip-path="url(#syd98)"><rect x="40" y="80" width="420" height="340" fill="${B}"/>${cross(124, 196, 0.62, W)}
          <path d="M40,300 C120,288 170,298 250,292 C330,286 400,296 460,300 V420 H40 Z" fill="${SEA}"/>${[332, 356].map(y => `<path d="M50,${y} q24,-8 48,0 t48,0 t48,0 t48,0 t48,0 t48,0 t48,0 t48,0" fill="none" stroke="#7FA6DD" stroke-width="4"/>`).join('')}${boat}</g>`
        + `<ellipse cx="250" cy="250" rx="196" ry="162" fill="none" stroke="${N}" stroke-width="5"/>`
        + t('SYDNEY', 126, 276, 24, C, 0, { sans: 1, sp: 3 }) + t('1871', 384, 168, 20, C, 0, { sans: 1, sp: 2 })
        + `<path d="M40,352 L84,356 L72,378 L84,402 L40,404 Z M460,352 L416,356 L428,378 L416,402 L460,404 Z" fill="${CD}" stroke="${N}" stroke-width="5" stroke-linejoin="round"/><path d="M76,342 Q250,362 424,342 V400 Q250,420 76,400 Z" fill="${C}" stroke="${N}" stroke-width="5" stroke-linejoin="round"/>`
        + t('BLUE SOX', 250, 392, 44, B, 280) ; } };

  // ---- Panama City: the Panama Railroad's locomotive crossing the isthmus between two seas, in a diamond badge.
  out['panama_city_canaleros_1899.png'] = { colors: ['#008253', '#FFFFFF'],
    about: 'In 1899 Panama was still a province of Colombia, the French canal had failed and been taken up again by a smaller company, and civil war broke out that October. Until a canal was dug, the way from sea to sea was the Panama Railroad, opened in 1855, so the new badge sends its locomotive across the isthmus between the Atlantic and the Pacific.',
    svg: () => { const G = '#008253', GD = '#00552F', Y = '#F7C600', SEA = '#2F7BC4', SKY = '#DDEFF6';
      const D = 'M250,30 Q262,30 270,38 L462,230 Q470,240 470,250 Q470,260 462,270 L270,462 Q262,470 250,470 Q238,470 230,462 L38,270 Q30,260 30,250 Q30,240 38,230 L230,38 Q238,30 250,30 Z';
      const loco = `<g transform="translate(0 4)"><path d="M178,206 L170,178 H204 L196,206 Z" fill="${K}"/><rect x="164" y="170" width="46" height="10" rx="3" fill="${K}"/>
        <rect x="160" y="206" width="110" height="38" rx="14" fill="${GD}" stroke="${K}" stroke-width="4"/><rect x="226" y="196" width="18" height="12" rx="4" fill="${Y}" stroke="${K}" stroke-width="3"/>
        <path d="M270,184 H330 V250 H270 Z" fill="#A12A1E" stroke="${K}" stroke-width="4"/><path d="M262,178 H338 V188 H262 Z" fill="${K}"/><rect x="284" y="196" width="32" height="24" fill="${SKY}" stroke="${K}" stroke-width="3"/>
        <path d="M160,244 H124 L148,228 H160 Z" fill="${K}"/><path d="M152,200 h10 v-14 h-10 Z" fill="${Y}" stroke="${K}" stroke-width="3"/>
        <path d="M170,250 H336" stroke="${K}" stroke-width="6"/>${[[184, 14], [218, 14], [270, 22], [314, 22]].map(([x, r]) => `<circle cx="${x}" cy="${266 - r}" r="${r}" fill="#C23B22" stroke="${K}" stroke-width="4"/><circle cx="${x}" cy="${266 - r}" r="3" fill="${K}"/>`).join('')}
        <path d="M196,128 c-14,-10 0,-24 14,-18 c8,-16 30,-12 32,2 c16,-4 26,12 14,20 Z" fill="${W}" opacity="0.95"/><path d="M186,164 c-10,-8 0,-20 12,-14 c4,-10 20,-8 20,2 Z" fill="${W}" opacity="0.95"/></g>`;
      const art = `<defs><clipPath id="pan98"><path d="${D}" transform="translate(250 250) scale(0.9) translate(-250 -250)"/></clipPath></defs><g clip-path="url(#pan98)"><rect x="30" y="30" width="440" height="440" fill="${SKY}"/>
        <path d="M30,236 H170 V470 H30 Z M330,236 H470 V470 H330 Z" fill="${SEA}"/><path d="M140,272 C160,196 190,190 226,214 C262,170 320,172 352,222 C366,214 362,238 368,272 Z" fill="#3E9B5E"/><path d="M150,270 C180,226 220,238 250,250 C290,232 320,232 352,270 V300 H150 Z" fill="${G}"/>
        <rect x="100" y="268" width="300" height="12" fill="#6B4A2B"/><path d="M100,272 H400" stroke="#9AA0A8" stroke-width="3"/>${Array.from({ length: 13 }, (_, i) => `<path d="M${108 + i * 24},268 v12" stroke="#3B2614" stroke-width="5"/>`).join('')}
        ${[60, 96].map(x => `<path d="M${x - 20},254 q15,-6 30,0 t30,0" fill="none" stroke="#9CC7EE" stroke-width="4"/><path d="M${x + 310},254 q15,-6 30,0 t30,0" fill="none" stroke="#9CC7EE" stroke-width="4"/>`).join('')}${loco}<rect x="30" y="280" width="440" height="200" fill="${G}"/></g>`;
      return `<path data-edge="" d="${D}" fill="${G}"/><path d="${D}" fill="none" stroke="${K}" stroke-width="6" transform="translate(250 250) scale(0.97) translate(-250 -250)"/>` + art
        + `<path d="${D}" fill="none" stroke="${Y}" stroke-width="6" transform="translate(250 250) scale(0.9) translate(-250 -250)"/>`
        + t('PANAMÁ', 250, 128, 30, G, 132, { sp: 2 })
        + `<path d="M48,292 L86,296 L76,316 L86,338 L48,340 Z M452,292 L414,296 L424,316 L414,338 L452,340 Z" fill="#B88A00" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><rect x="78" y="282" width="344" height="66" rx="8" fill="${Y}" stroke="${K}" stroke-width="6"/>`
        + t('CANALEROS', 250, 332, 44, G, 300) + t('1871', 250, 396, 26, W, 0, { sans: 1, sp: 3 }); } };

  // ---- Raleigh: a spreading oak in a round patch under an arched name, the script Oaks with a tail across it.
  out['raleigh_oaks_1899.png'] = { colors: ['#1F4D2B', '#C9A227'],
    about: 'Raleigh was laid out in 1792 in a grove of oaks, and it has been the City of Oaks ever since. The 1899 mark is a whole spreading oak, acorns and all, in a round patch, with the city\'s name arched over the top and the script Oaks swept across the trunk on a long tail, as American clubs lettered their names in the 1890s.',
    svg: () => { const G = '#1F4D2B', GL = '#3C7A44', Y = '#C9A227', C = '#F5EDD6', BR = '#6B4423';
      const crown = [[250, 150, 62], [190, 176, 50], [310, 176, 50], [150, 218, 40], [350, 218, 40], [214, 212, 54], [286, 212, 54], [250, 200, 56]];
      const tree = `<path d="M232,330 C236,290 234,262 222,240 L236,236 L250,254 L262,232 L278,238 C266,262 264,292 270,330 Z" fill="${BR}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
        ${crown.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${G}"/>`).join('')}${crown.map(([x, y, r]) => `<circle cx="${x - r * 0.2}" cy="${y - r * 0.25}" r="${r * 0.62}" fill="${GL}"/>`).join('')}
        ${[[176, 186], [236, 140], [300, 160], [330, 214], [204, 226], [268, 200], [152, 230]].map(([x, y]) => `<g><ellipse cx="${x}" cy="${y + 7}" rx="7" ry="9" fill="${Y}" stroke="${K}" stroke-width="2.5"/><path d="M${x - 8},${y + 1} a8,6 0 0 1 16,0 Z" fill="${BR}" stroke="${K}" stroke-width="2.5"/></g>`).join('')}`;
      return circ(170, G, { cy: 262 }) + circ(158, Y, { cy: 262 }) + circ(150, C, { cy: 262 })
        + `<defs><clipPath id="ral99"><circle cx="250" cy="262" r="150"/></clipPath></defs><g clip-path="url(#ral99)"><path d="M90,330 C170,314 330,314 410,330 V420 H90 Z" fill="#8DB36B"/>${tree}</g>`
        + arc('ral99a', 'RALEIGH', 194, 50, G, { cy: 262, sp: 8, line: Y, w: 10 })
        + `<path d="M96,384 C150,420 330,426 420,368 C430,362 440,370 432,378 C360,430 170,436 96,384 Z" fill="${Y}" stroke="${G}" stroke-width="6" stroke-linejoin="round"/>`
        + t('Oaks', 252, 362, 120, Y, 250, { it: 1, line: G, w: 18 }) + t('1871', 250, 462, 22, G, 0, { sans: 1, sp: 4 }); } };

  // ---- Taipei: the North Gate of the Qing walls between the two bats, in an octagon with a bold wordmark.
  out['taipei_brothers_1899.png'] = { colors: ['#1A347E', '#32939C'],
    about: 'Taipei\'s walls went up in 1884, the last city walls the Qing built, and Japan took Taiwan from China in 1895. In 1899 the walls still stood; the Japanese pulled them down from 1900 and kept only the gates. The new mark sets the North Gate, Chengen Men, between the club\'s two crossed bats in an octagon, with the city\'s name in the old form of its characters, 臺北.',
    svg: () => { const N = '#1A347E', TL = '#32939C', TD = '#24707A', ST = '#B9B2A2', SD = '#8E8676', RF = '#3D3A36', Y = '#E8B84A';
      const oct = r => Array.from({ length: 8 }, (_, i) => { const a = Math.PI / 8 + i * Math.PI / 4; return `${(250 + r * Math.cos(a)).toFixed(1)},${(232 + r * Math.sin(a)).toFixed(1)}`; }).join(' ');
      const bat = a => `<g transform="rotate(${a} 250 150)"><path d="M243,20 H257 L262,330 C262,340 238,340 238,330 Z" fill="#D9A55B" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><rect x="239" y="322" width="22" height="16" rx="4" fill="${N}" stroke="${K}" stroke-width="4"/></g>`;
      const blocks = Array.from({ length: 5 }, (_, r) => Array.from({ length: 6 }, (_, c) => `<rect x="${170 + c * 27 + (r % 2 ? 13 : 0)}" y="${214 + r * 18}" width="27" height="18" fill="none" stroke="${SD}" stroke-width="2"/>`).join('')).join('');
      const gate = `<defs><clipPath id="tpe99g"><path d="M170,214 H330 L338,304 H162 Z"/></clipPath></defs><path d="M170,214 H330 L338,304 H162 Z" fill="${ST}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><g clip-path="url(#tpe99g)">${blocks}</g>
        <path d="M226,304 V262 a24,24 0 0 1 48,0 V304 Z" fill="#2A2622" stroke="${K}" stroke-width="4"/><rect x="236" y="222" width="28" height="12" fill="${N}" stroke="${K}" stroke-width="2"/>
        <rect x="186" y="150" width="128" height="66" fill="#C9B79A" stroke="${K}" stroke-width="5"/>${[204, 236, 264, 296].map(x => `<rect x="${x - 9}" y="170" width="18" height="22" fill="#2A2622" stroke="${K}" stroke-width="3"/>`).join('')}<path d="M186,200 H314" stroke="#A3916F" stroke-width="3"/>
        <path d="M142,138 C160,150 180,140 196,120 H304 C320,140 340,150 358,138 C350,160 150,160 142,138 Z" fill="${RF}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M196,120 Q250,112 304,120 L296,110 H204 Z" fill="${RF}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`;
      return `<polygon data-edge="" points="${oct(214)}" fill="${N}"/><polygon points="${oct(198)}" fill="${TL}" stroke="${W}" stroke-width="5"/>`
        + `<defs><clipPath id="tpe99"><polygon points="${oct(196)}"/></clipPath></defs><g clip-path="url(#tpe99)">${Array.from({ length: 12 }, (_, i) => `<path d="M250,232 L${250 + 400 * Math.cos(i * Math.PI / 6)},${232 + 400 * Math.sin(i * Math.PI / 6)}" stroke="${TD}" stroke-width="18"/>`).join('')}
          <path d="M40,304 H460 V460 H40 Z" fill="${TD}"/>${bat(-32)}${bat(32)}${gate}</g>`
        + `<path d="M58,316 H442 L428,346 L442,376 H58 L72,346 Z" fill="${N}" stroke="${W}" stroke-width="6" stroke-linejoin="round"/>` + t('BROTHERS', 250, 366, 50, W, 320, { line: K, w: 4 })
        + `<rect x="168" y="388" width="164" height="40" rx="6" fill="${W}" stroke="${N}" stroke-width="4"/>` + t('臺北 · 1871', 250, 418, 26, N, 0, { font: 'font-family="WenQuanYi Zen Hei, Microsoft JhengHei, sans-serif" font-weight="bold"' }); } };

  return out;
};
