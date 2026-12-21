// The four World clubs that join in 1969: Addis Ababa, Kaohsiung, Algiers, Stockholm. Each in its own region's style
// (CLAUDE.md), with a solid outline of its own marked `data-edge` for the renderer to trim to.
module.exports = ({ star, baseball, SERIF, SANS }) => {
  const K = '#111', W = '#fff';
  const t = (s, x, y, size, fill, len, o = {}) => `<text x="${x}" y="${y}" ${o.font || (o.sans ? SANS : SERIF)}${o.it ? ' font-style="italic"' : ''} font-size="${size}" fill="${fill}" text-anchor="middle"${o.sp ? ` letter-spacing="${o.sp}"` : ''}${len ? ` textLength="${len}" lengthAdjust="spacingAndGlyphs"` : ''}${o.line ? ` stroke="${o.line}" stroke-width="${o.w || 8}" paint-order="stroke"` : ''}>${s}</text>`;
  const arc = (id, s, d, size, fill, o = {}) => `<defs><path id="${id}" d="${d}"/></defs><text ${o.font || (o.sans ? SANS : SERIF)} font-size="${size}" fill="${fill}" text-anchor="middle" letter-spacing="${o.sp ?? 4}"><textPath href="#${id}" startOffset="50%">${s}</textPath></text>`;
  const frame = (id, P, inside, edge, line, w = 20) => `<defs><clipPath id="${id}"><path d="${P}"/></clipPath></defs><g clip-path="url(#${id})">${inside}</g><path data-edge="" d="${P}" fill="none" stroke="${edge}" stroke-width="${w}" stroke-linejoin="round"/><path d="${P}" fill="none" stroke="${line}" stroke-width="${w * 0.36}" stroke-linejoin="round"/>`;
  const out = {};

  // ---------- Addis Ababa: a ring of tibeb, the woven border of Ethiopian cotton cloth ----------
  out['addis_ababa_walias.png'] = { colors: ['#078930', '#FCDD09', '#DA121A'],
    about: 'Addis Ababa, the "new flower" founded by Menelik II in 1886, sits 7,700 feet up under the Entoto hills, the highest city in the league. The ring is tibeb, the woven border of the white cotton shamma every Ethiopian wears to church, in the green, gold and red of the flag, with the city\'s name in Ge\'ez letters. Inside stands the walia ibex, a wild goat found nowhere on earth but the Simien Mountains, its great ridged horns swept back over the highlands.',
    svg: () => { const G = '#078930', D = '#05561F', Y = '#FCDD09', R = '#DA121A', C = '#FBF6E9', B = '#7A4A26', BD = '#4E2C12', P = 'M250,18 A232,232 0 1 1 249.9,18 Z';
      const ge = 'font-family="Ebrima, Nyala, Abyssinica SIL, sans-serif" font-weight="bold"';
      // tibeb band: alternating diamonds and crosses round the ring
      const tib = Array.from({ length: 36 }, (_, i) => { const a = i * 10, c = [G, Y, R][i % 3];
        return i % 2 ? `<g transform="rotate(${a} 250 250)"><path d="M250,66 V92 M237,79 H263" stroke="${c}" stroke-width="6" stroke-linecap="round"/></g>`
          : `<g transform="rotate(${a} 250 250)"><path d="M250,64 L262,79 L250,94 L238,79 Z" fill="${c}" stroke="${K}" stroke-width="2.5"/><circle cx="250" cy="79" r="3.5" fill="${C}"/></g>`; }).join('');
      const ridges = [[250, 182, 272, 188], [260, 156, 282, 168], [276, 134, 293, 150], [298, 118, 308, 138], [324, 110, 328, 133], [350, 112, 346, 136], [374, 124, 362, 145], [391, 144, 374, 160], [400, 170, 381, 180], [401, 198, 382, 203]].map(([a, b, c, d]) => `M${a},${b} L${c},${d}`).join(' ');
      const inside = `<rect width="500" height="500" fill="${D}"/>
        <circle cx="250" cy="250" r="190" fill="${C}"/>
        <circle cx="250" cy="250" r="190" fill="none" stroke="${K}" stroke-width="4"/>${tib}
        <circle cx="250" cy="250" r="158" fill="#F7E7A6" stroke="${K}" stroke-width="5"/>
        <g clip-path="url(#addisIn)"><defs><clipPath id="addisIn"><circle cx="250" cy="250" r="156"/></clipPath></defs>
          ${Array.from({ length: 12 }, (_, i) => `<path d="M250,250 L${250 + 220 * Math.cos((i * 30 - 90) * Math.PI / 180)},${250 + 220 * Math.sin((i * 30 - 90) * Math.PI / 180)} L${250 + 220 * Math.cos((i * 30 - 75) * Math.PI / 180)},${250 + 220 * Math.sin((i * 30 - 75) * Math.PI / 180)} Z" fill="${Y}" opacity="0.45"/>`).join('')}
          <path d="M90,300 L140,250 L170,272 L214,226 L250,256 L300,214 L350,262 L380,240 L420,290 V420 H90 Z" fill="#2E7D3B" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
          <path d="M90,330 C160,300 220,320 260,306 C320,290 370,310 420,300 V420 H90 Z" fill="${G}" stroke="${K}" stroke-width="4"/>
          <path d="M232,212 C236,150 290,96 352,116 C398,132 412,192 392,244 L374,236 C388,196 380,150 350,140 C304,126 266,170 262,216 Z" fill="#8C7A5E" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
          <path d="${ridges}" stroke="${K}" stroke-width="4" stroke-linecap="round"/>
          <path d="M232,318 C230,336 236,352 248,366 L330,366 C330,320 318,270 292,232 L262,238 Z" fill="${BD}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
          <path d="M232,206 C214,214 196,250 184,290 C180,302 186,312 198,314 C210,316 222,312 234,320 C258,322 284,300 296,270 C300,248 292,228 278,214 C264,204 246,202 232,206 Z" fill="${B}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
          <path d="M278,222 C296,210 320,210 334,218 C318,232 298,238 282,238 Z" fill="${B}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
          <path d="M290,224 C304,218 316,218 322,220" stroke="${C}" stroke-width="3" fill="none"/>
          <path d="M198,314 C192,330 198,348 212,356 C214,338 220,324 226,316 Z" fill="${BD}" stroke="${K}" stroke-width="4"/>
          <path d="M222,246 C228,240 238,240 242,246 C236,252 228,252 222,246 Z" fill="${K}"/><circle cx="234" cy="245" r="2" fill="${W}"/>
          <path d="M188,296 C194,294 198,298 196,302" stroke="${K}" stroke-width="3" fill="none"/>
          <path d="M214,224 C226,218 244,216 258,222" stroke="#C99B6A" stroke-width="5" fill="none" stroke-linecap="round"/>
        </g>
        ${arc('addisTop', 'አዲስ አበባ', 'M48,250 A202,202 0 0 1 452,250', 34, Y, { font: ge, sp: 6 })}
        ${arc('addisBot', 'ADDIS ABABA', 'M34,250 A216,216 0 0 0 466,250', 26, W, { sans: true, sp: 5 })}
        ${[[30, 250], [470, 250]].map(([x, y]) => `<path d="M${x},${y - 12} L${x + 9},${y} L${x},${y + 12} L${x - 9},${y} Z" fill="${R}" stroke="${Y}" stroke-width="2.5"/>`).join('')}
        <path d="M104,350 H396 L380,374 L396,398 H104 L120,374 Z" fill="${R}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M128,356 H372 M128,392 H372" stroke="${Y}" stroke-width="3"/>
        ${t('WALIAS', 250, 391, 42, W, 216, { line: K, w: 6, sp: 3 })}`;
      return frame('addisClip', P, inside, Y, K, 16); } };

  // ---------- Kaohsiung: a CPBL-style mark, the whale breaching in Taiwan's busiest harbor ----------
  out['kaohsiung_whales.png'] = { colors: ['#0057B8', '#00A3AD', '#FFFFFF'],
    about: 'By 1969 Kaohsiung was Taiwan\'s great port and factory town: the Export Processing Zone, the first in Asia, had opened on the harbor in 1966, and the cranes of the docks and shipyards line the water. A whale breaches past the white lighthouse on Qihou Hill at the harbor mouth, over a bold wordmark in the style of Taiwanese baseball, with the city\'s name, 高雄, in a red seal. The island had been under martial law since 1949, and the mark keeps to the harbor.',
    svg: () => { const B = '#0057B8', N = '#0B2E6B', T = '#00A3AD', S = '#CDEFF2', R = '#C8102E', P = 'M30,300 H73.4 A190,190 0 1 1 426.6,300 H470 V390 H352.5 A190,190 0 0 1 147.5,390 H30 Z';
      const cj = 'font-family="WenQuanYi Zen Hei, Microsoft JhengHei, Microsoft YaHei, sans-serif" font-weight="bold"';
      const pleats = [0, 1, 2, 3, 4].map(i => `<path d="M${186 + i * 9},${146 + i * 4} C${236 + i * 8},${176 + i * 4} ${266 + i * 6},${232 + i * 2} ${272 + i * 8},${296}" fill="none" stroke="${W}" stroke-width="2.5" opacity="0.85"/>`).join('');
      const inside = `<rect width="500" height="500" fill="${S}"/>
        <circle cx="250" cy="230" r="190" fill="${S}"/>
        <path d="M60,230 A190,190 0 0 1 440,230" fill="none" stroke="${W}" stroke-width="0"/>
        ${[0, 1, 2, 3].map(i => `<path d="M${330 + i * 26},236 V${190 - (i % 2) * 14} H${352 + i * 26} M${336 + i * 26},${190 - (i % 2) * 14} L${318 + i * 26},${206 - (i % 2) * 14} M${330 + i * 26},216 L${346 + i * 26},${200 - (i % 2) * 14}" fill="none" stroke="#5B7A99" stroke-width="4"/>`).join('')}
        <path d="M60,250 C80,206 112,178 146,176 C170,176 186,196 200,232 L210,250 Z" fill="#3E8E5A" stroke="${K}" stroke-width="4"/>
        <path d="M122,190 H142 L146,150 H118 Z" fill="${W}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M114,150 H150 L144,138 H120 Z" fill="${N}" stroke="${K}" stroke-width="3"/>
        <path d="M124,138 C124,124 140,124 140,138" fill="${R}" stroke="${K}" stroke-width="3"/>
        <path d="M132,124 V116" stroke="${K}" stroke-width="3"/>
        <path d="M104,124 L84,116 M104,132 L80,134 M160,124 L180,116 M160,132 L184,134" stroke="#F2B705" stroke-width="3" stroke-linecap="round"/>
        <rect x="127" y="160" width="10" height="12" fill="${N}"/>
        <path d="M40,236 H460 V420 H40 Z" fill="${B}"/>
        ${[252, 272].map((y, j) => `<path d="M${30 + j * 18},${y} ${Array.from({ length: 12 }, () => 'q18,-10 36,0').join(' ')}" fill="none" stroke="${S}" stroke-width="4"/>`).join('')}
        <path d="M374,296 C380,204 326,130 240,96 C206,84 170,96 166,122 C162,150 186,166 204,174 C248,200 266,250 268,296 Z" fill="${N}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M168,128 C176,154 196,168 204,174 C248,200 266,250 268,296 L314,296 C310,228 276,170 214,150 C192,144 176,138 168,128 Z" fill="${T}" stroke="${K}" stroke-width="3"/>${pleats}
        <path d="M260,184 C300,150 348,140 384,150 C360,170 312,192 272,204 Z" fill="#E8F4F8" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M276,186 C306,168 336,158 362,156" stroke="${N}" stroke-width="2.5" fill="none" opacity="0.8"/>
        ${[[186,104],[200,98],[214,96],[228,98]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#3E5F8F" stroke="${K}" stroke-width="1.5"/>`).join("")}<circle cx="202" cy="126" r="5" fill="${W}"/><circle cx="203" cy="126" r="2.5" fill="${K}"/>
        <path d="M176,136 C186,144 198,150 212,156" stroke="${W}" stroke-width="2.5" fill="none"/>
        <path d="M226,104 C226,94 222,86 214,80 M234,102 C242,92 252,88 264,88 M230,102 C232,92 236,84 242,76" stroke="${W}" stroke-width="5" stroke-linecap="round" fill="none"/>
        <circle cx="212" cy="76" r="4" fill="${W}"/><circle cx="244" cy="72" r="4" fill="${W}"/><circle cx="270" cy="86" r="4" fill="${W}"/>
        <path d="M262,300 C270,282 284,280 290,292 C300,276 318,274 326,288 C340,276 360,280 364,296 C376,290 392,294 394,304 H254 Z" fill="${W}" stroke="${K}" stroke-width="3"/>
        <circle cx="250" cy="230" r="172" fill="none" stroke="${N}" stroke-width="36"/>
        ${arc('kaoTop', 'KAOHSIUNG', 'M88,232 A162,162 0 0 1 412,232', 24, W, { sans: true, sp: 8 })}
        <path d="M30,300 H470 V390 H30 Z" fill="${N}"/><path d="M30,306 H470 M30,384 H470" stroke="${T}" stroke-width="4"/>
        <rect x="46" y="314" width="62" height="62" rx="6" fill="${R}" stroke="${W}" stroke-width="3"/>
        <text x="77" y="342" ${cj} font-size="28" fill="${W}" text-anchor="middle">高</text><text x="77" y="370" ${cj} font-size="28" fill="${W}" text-anchor="middle">雄</text>
        ${t('WHALES', 286, 372, 74, W, 318, { sans: true, line: B, w: 6 })}`;
      return frame('kaoClip', P, inside, T, K, 16); } };

  // ---------- Algiers: a horseshoe arch of the Casbah, zellige tiles, the fennec ----------
  out['algiers_fennecs.png'] = { colors: ['#006233', '#FFFFFF', '#D21034'],
    about: 'Algiers is El Bahdja, the white one: the Casbah\'s whitewashed houses step down the hill to the bay, and Algeria had been free of France for seven years when the club was founded, its independence day, 5 July 1962, the name of its ballpark. The crest is a horseshoe arch of the Casbah\'s old mosques, its spandrels in zellige tiles of the flag\'s green, white and red, with the fennec, the little desert fox the country takes as its own, peering over the white town. The name runs in Arabic and in French, the two languages of the city\'s streets.',
    svg: () => { const G = '#006233', R = '#D21034', C = '#FFF9EE', S = '#E2B878', SD = '#B9844A', BL = '#1E6FB8', P = 'M100,494 V444 H58 V378 H100 V310 A175,175 0 1 1 400,310 V378 H442 V444 H400 V494 Z';
      const zel = []; for (let y = 30; y < 380; y += 44) for (let x = 40 + ((y / 44) % 2) * 22; x < 480; x += 44) zel.push(`<g transform="translate(${x} ${y})"><path d="M0,-14 L4,-4 14,0 4,4 0,14 -4,4 -14,0 -4,-4 Z" fill="${(x + y) % 3 ? G : R}"/><path d="M-10,-10 L10,10 M10,-10 L-10,10" stroke="${C}" stroke-width="2"/></g>`);
      const earL = `<path d="M222,206 C186,170 164,130 158,90 C192,100 232,140 252,180 Z" fill="${S}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M220,190 C196,164 180,136 176,112 C198,124 226,152 238,176 Z" fill="#F4D6C6"/><path d="M190,140 L204,150 M184,126 L200,134 M200,160 L212,166" stroke="${SD}" stroke-width="2.5"/>`;
      const houses = [[96, 300, 54, 50], [140, 284, 46, 66], [176, 318, 50, 40], [300, 316, 52, 42], [340, 286, 48, 64], [378, 300, 50, 50], [70, 330, 60, 30], [370, 330, 64, 30], [214, 336, 72, 24]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${C}" stroke="${K}" stroke-width="3"/><rect x="${x + w / 2 - 5}" y="${y + 10}" width="10" height="13" rx="5" fill="${G}"/>`).join('');
      const inside = `<rect width="500" height="500" fill="${C}"/>${zel.join('')}
        <path d="M118,310 A160,160 0 1 1 382,310 V378 H118 Z" fill="#9BD1EE" stroke="${K}" stroke-width="5"/>
        <path d="M118,300 H382 V378 H118 Z" fill="${BL}"/>
        <path d="M120,308 C160,300 200,312 250,304 C300,296 340,310 380,302" stroke="${C}" stroke-width="3" fill="none"/>
        <path d="M130,290 V226 H144 V290 Z M126,226 H148 L137,208 Z" fill="${C}" stroke="${K}" stroke-width="3"/>
        ${houses}
        ${earL}<g transform="translate(500 0) scale(-1 1)">${earL}</g>
        <path d="M186,222 C186,188 214,170 250,170 C286,170 314,188 314,222 C314,262 284,296 250,314 C216,296 186,262 186,222 Z" fill="${S}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M186,236 C176,254 180,270 196,276 C200,266 204,256 206,248 Z M314,236 C324,254 320,270 304,276 C300,266 296,256 294,248 Z" fill="${C}" stroke="${K}" stroke-width="4"/>
        <path d="M216,252 C226,272 238,292 250,312 C262,292 274,272 284,252 C272,244 260,256 250,258 C240,256 228,244 216,252 Z" fill="${C}"/>
        <path d="M216,222 C224,212 238,212 244,224 C236,232 224,232 216,222 Z M284,222 C276,212 262,212 256,224 C264,232 276,232 284,222 Z" fill="${K}"/>
        <circle cx="232" cy="221" r="2.5" fill="${W}"/><circle cx="268" cy="221" r="2.5" fill="${W}"/>
        <path d="M212,214 L196,206 M288,214 L304,206" stroke="${K}" stroke-width="3"/>
        <path d="M240,296 C244,290 256,290 260,296 C256,304 244,304 240,296 Z" fill="${K}"/>
        <path d="M250,304 V310 M240,312 C246,316 254,316 260,312" stroke="${K}" stroke-width="3" fill="none"/>
        <path d="M234,192 C242,186 258,186 266,192" stroke="${SD}" stroke-width="3" fill="none"/>
        <path d="M118,310 A160,160 0 1 1 382,310" fill="none" stroke="${R}" stroke-width="10"/>
        <path d="M118,310 A160,160 0 1 1 382,310" fill="none" stroke="${K}" stroke-width="3"/>
        <path d="M40,378 H460 V444 H40 Z" fill="${G}"/><path d="M40,384 H460 M40,438 H460" stroke="${C}" stroke-width="3"/>
        ${t('FENNECS', 250, 432, 52, W, 300, { sans: true, line: K, w: 5, sp: 2 })}
        <path d="M80,444 H420 V500 H80 Z" fill="${R}"/>
        <text x="166" y="476" font-family="DejaVu Sans, sans-serif" font-weight="bold" font-size="26" fill="${W}" text-anchor="middle">الجزائر</text>
        <circle cx="246" cy="467" r="11" fill="${W}"/><circle cx="250" cy="467" r="9" fill="${R}"/>
        <path d="M258,460 L260,465 265,465 261,468 263,473 258,470 253,473 255,468 251,465 256,465 Z" fill="${W}"/>
        ${t('ALGER', 330, 476, 25, W, 0, { sans: true, sp: 3 })}`;
      return frame('algClip', P, inside, G, K, 16); } };

  // ---------- Stockholm: a Swedish football crest, the City Hall tower and its three crowns ----------
  out['stockholm_crowns.png'] = { colors: ['#006AA7', '#FECC00', '#FFFFFF'],
    about: 'Stockholm\'s club takes its name from the Tre Kronor, the three crowns of Sweden, which shine in gold on the top of the City Hall tower, finished in 1923 on Kungsholmen where Lake Mälaren meets the Baltic. The crest is cut like those of the city\'s football clubs, AIK and Djurgården, in the blue and gold of the Swedish flag, with the founding year beside the brick tower and the water below it. It reads Baseboll, the Swedish spelling, and in 1969 the game was as new to Sweden as the club.',
    svg: () => { const B = '#006AA7', N = '#0A3A66', Y = '#FECC00', BR = '#A8432A', BRD = '#6E2716', P = 'M52,44 Q250,92 448,44 V270 C448,380 360,440 250,480 C140,440 52,380 52,270 Z';
      const crown = (cx, cy, w) => { const h = w * 0.62, x0 = cx - w / 2, x1 = cx + w / 2;
        return `<path d="M${x0},${cy} L${x0 - 4},${cy - h * 0.8} L${x0 + w * 0.22},${cy - h * 0.45} L${cx},${cy - h} L${x1 - w * 0.22},${cy - h * 0.45} L${x1 + 4},${cy - h * 0.8} L${x1},${cy} Z" fill="${Y}" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/>
          <rect x="${x0 - 2}" y="${cy}" width="${w + 4}" height="${w * 0.2}" rx="3" fill="${Y}" stroke="${K}" stroke-width="3.5"/>
          ${[x0 - 4, cx, x1 + 4].map((x, i) => `<circle cx="${x}" cy="${cy - (i === 1 ? h : h * 0.8) - 4}" r="${w * 0.07}" fill="${Y}" stroke="${K}" stroke-width="3"/>`).join('')}
          ${[cx - w * 0.28, cx, cx + w * 0.28].map((x, i) => `<rect x="${x - 4}" y="${cy + w * 0.05}" width="8" height="${w * 0.1}" fill="${i === 1 ? '#C8102E' : B}"/>`).join('')}`; };
      const windows = [0, 1, 2, 3, 4].map(i => `<rect x="${236}" y="${256 + i * 14}" width="6" height="9" fill="${N}"/><rect x="${258}" y="${256 + i * 14}" width="6" height="9" fill="${N}"/>`).join('');
      const inside = `<rect width="500" height="500" fill="${B}"/>
        ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${70 + i * 66}" y="0" width="30" height="500" fill="${N}" opacity="0.28"/>`).join('')}
        <path d="M30,30 Q250,84 470,30 V128 Q250,176 30,128 Z" fill="${Y}"/>
        <path d="M30,128 Q250,176 470,128" stroke="${K}" stroke-width="5" fill="none"/>
        ${arc('stoTop', 'STOCKHOLM', 'M84,112 Q250,156 416,112', 38, N, { sp: 4 })}
        ${crown(204, 184, 54)}${crown(296, 184, 54)}${crown(250, 234, 48)}
        <path d="M244,236 L250,224 L256,236 Z" fill="${Y}"/>
        <path d="M232,244 H268 V246 L274,250 V340 H226 V250 L232,246 Z" fill="${BR}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M226,250 H274" stroke="${BRD}" stroke-width="3"/>${windows}
        <path d="M150,340 V306 H226 V340 Z M274,340 V300 H360 V340 Z" fill="${BR}" stroke="${K}" stroke-width="4"/>
        ${[160, 180, 200].map(x => `<path d="M${x},332 V318 A6,6 0 0 1 ${x + 12},318 V332 Z" fill="${N}"/>`).join('')}${[284, 304, 324, 344].map(x => `<path d="M${x},332 V312 A6,6 0 0 1 ${x + 12},312 V332 Z" fill="${N}"/>`).join('')}
        <path d="M150,306 H226 M274,300 H360" stroke="${Y}" stroke-width="3"/>
        ${t('19', 132, 270, 46, Y, 0, { line: K, w: 6 })}${t('69', 368, 270, 46, Y, 0, { line: K, w: 6 })}
        <path d="M30,340 H470 V384 H30 Z" fill="${N}"/>
        ${[354, 370].map((y, j) => `<path d="M${20 + j * 16},${y} ${Array.from({ length: 16 }, () => 'q16,-8 32,0').join(' ')}" fill="none" stroke="${W}" stroke-width="4"/>`).join('')}
        <path d="M30,382 H470 V500 H30 Z" fill="${Y}"/>
        <path d="M30,382 H470" stroke="${K}" stroke-width="5"/>
        ${t('CROWNS', 250, 420, 40, N, 200, { sp: 4 })}
        ${t('BASEBOLLKLUBB', 250, 441, 13, N, 112, { sans: true, sp: 3 })}`;
      return frame('stoClip', P, inside, Y, N, 18); } };

  return out;
};
