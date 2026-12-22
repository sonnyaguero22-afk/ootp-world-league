// National crests due before the 1972 World Baseball Classic (CLASSIC.md, data/classic-crests.json), drawn by the rule set
// with logos/classics1964.js: the crest of a baseball team, built on the country's own emblem in a shape of its own.
// make.js passes in its drawing helpers; `data-edge` marks the outline the renderer trims to.
module.exports = ({ star, baseball, SERIF, SANS }) => {
  const K = '#111', W = '#fff', out = {};
  const clip = (id, P, inside, w = 13) => `<defs><clipPath id="${id}"><path d="${P}"/></clipPath></defs><g clip-path="url(#${id})">${inside}</g><path data-edge="" d="${P}" fill="none" stroke="${K}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const on = (s, d, id, size, fill, len, f = SANS) => `<defs><path id="${id}" d="${d}"/></defs><text ${f} font-size="${size}" fill="${fill}" text-anchor="middle"${len ? ` textLength="${len}" lengthAdjust="spacingAndGlyphs"` : ''}><textPath href="#${id}" startOffset="50%">${s}</textPath></text>`;
  // The same line of text in ever thinner outlines: lines is [[color, stroke width], ...], widest first.
  const word = (s, x, y, size, len, fill, lines, f = SANS) => lines.concat([[fill, 0]]).map(([c, w]) => `<text x="${x}" y="${y}" ${f} font-size="${size}" fill="${c}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" text-anchor="middle" textLength="${len}" lengthAdjust="spacingAndGlyphs">${s}</text>`).join('');
  // One animal from many parts: limbs [d, width] are strokes, shapes [d] are filled; the black goes under all of them, so they join up.
  const body = (parts, fill, e = 13) => parts.map(([d, w]) => w ? `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w + e}" stroke-linecap="round" stroke-linejoin="round"/>` : `<path d="${d}" fill="${K}" stroke="${K}" stroke-width="${e}" stroke-linejoin="round"/>`).join('')
    + parts.map(([d, w]) => w ? `<path d="${d}" fill="none" stroke="${fill}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>` : `<path d="${d}" fill="${fill}"/>`).join('');
  const line = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const shape = (d, f, w = 7) => `<path d="${d}" fill="${f}" stroke="${K}" stroke-width="${w}" stroke-linejoin="round"/>`;
  // A bat on its knob at (x, y), turned by a degrees; edge marks it as part of the outline.
  const bat = (x, y, a, L, edge = true) => `<g transform="translate(${x} ${y}) rotate(${a})"><path ${edge ? 'data-edge=""' : ''} d="M-7,0 V${-L * 0.35} C-8,${-L * 0.55} -19,${-L * 0.62} -19,${-L * 0.8} V${-L + 14} Q0,${-L - 10} 19,${-L + 14} V${-L * 0.8} C19,${-L * 0.62} 8,${-L * 0.55} 7,${-L * 0.35} V0 Z" fill="#D29A5B" stroke="${K}" stroke-width="9" stroke-linejoin="round"/><ellipse cx="0" cy="2" rx="14" ry="8" fill="#D29A5B" stroke="${K}" stroke-width="8"/></g>`;

  out['wbc_mex_1969.png'] = { colors: ['#006847', '#CE1126'],
    about: 'Mexico settled on the eagle it still uses in September 1968, weeks before the Olympic Games opened in its capital. Francisco Eppens drew it: in profile, wings half raised, with the serpent in its beak, on the prickly pear of the story of Tenochtitlan. On the crest it has found a bat to perch on. The lines that run around it and around the name, in the green, white and red of the flag, are in the manner of the lettering of Mexico 68.',
    svg: () => { const G = '#006847', Rd = '#CE1126', Br = '#8A5427', D = '#5A3214', L = '#C48A4A', Y = '#F2B632', V = '#5FA85A';
      const sq = r => { const a = r, b = r * 0.93; return `M${250 - a},250 C${250 - a},${250 - b} ${250 - b},${250 - a} 250,${250 - a} C${250 + b},${250 - a} ${250 + a},${250 - b} ${250 + a},250 C${250 + a},${250 + b} ${250 + b},${250 + a} 250,${250 + a} C${250 - b},${250 + a} ${250 - a},${250 + b} ${250 - a},250 Z`; };
      const f = (x, y, a, l, w, c) => `<path d="M0,${-w * 0.35} C${l * 0.4},${-w * 0.7} ${l * 0.9},${-w * 0.6} ${l},0 C${l * 0.85},${w * 0.6} ${l * 0.4},${w * 0.6} 0,${w * 0.35} Z" transform="translate(${x} ${y}) rotate(${a})" fill="${c}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`;
      const pad = (x, y, a, s) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><circle cx="-16" cy="-82" r="10" fill="${Rd}" stroke="${K}" stroke-width="6"/><circle cx="14" cy="-84" r="10" fill="${Rd}" stroke="${K}" stroke-width="6"/><path d="M0,0 C-44,-14 -44,-80 0,-80 C44,-80 44,-14 0,0 Z" fill="${G}" stroke="${K}" stroke-width="7"/>${line('M-14,-54 v8 M12,-58 v8 M0,-34 v8', V, 5)}</g>`;
      const wing = [[8, 150, 34], [-10, 166, 34], [-28, 178, 34], [-46, 182, 34], [-64, 172, 33], [-80, 150, 31]].map(([a, l, w], i) => f(282, 212, a, l, w, i % 2 ? Br : '#77461F')).join('') + [[0, 88], [-20, 98], [-40, 104], [-60, 100], [-78, 88]].map(([a, l]) => f(280, 214, a, l, 32, L)).join('');
      const far = [[-128, 92], [-112, 112], [-96, 124]].map(([a, l]) => f(250, 190, a, l, 30, D)).join('');
      const tail = [[62, 104], [46, 112], [30, 106]].map(([a, l]) => f(296, 282, a, l, 32, D)).join('');
      return clip('mx69', sq(238), `<rect width="500" height="500" fill="${G}"/>` + [[214, W], [203, Rd], [188, W], [178, G], [168, '#FFFBEF']].map(([r, c]) => `<path d="${sq(r)}" fill="${c}"/>`).join(''))
        + pad(196, 398, -58, 1.12) + pad(304, 398, 58, 1.12) + pad(210, 408, -20, 1.2) + pad(292, 408, 20, 1.2) + pad(250, 410, 0, 1.15) + '<g transform="translate(48 22) scale(.79)">' + tail + far + wing
        + bat(120, 352, 84, 258, false)
        + body([['M214,150 C244,140 268,160 282,186 C312,216 322,262 300,300 C282,322 246,322 228,296 C206,262 214,220 216,196 C206,186 202,170 214,150 Z']], Br, 12)
        + body([['M238,300 L228,334', 22], ['M274,306 L278,332', 22]], Br, 11) + body([['M208,340 L226,332 L246,342', 10], ['M258,340 L278,330 L298,340', 10]], Y, 9)
        + line('M232,216 q12,10 24,0 M252,236 q12,10 24,0 M232,254 q12,10 24,0 M256,272 q12,10 24,0', L, 6)
        + line('M156,166 C128,176 120,198 142,212 C172,228 170,252 144,262 C122,272 124,296 146,300', K, 24) + line('M156,166 C128,176 120,198 142,212 C172,228 170,252 144,262 C122,272 124,296 146,300', V, 13)
        + shape('M176,142 C190,120 226,118 244,140 C254,158 240,184 216,188 C202,190 190,184 184,176 Z', Br, 8) + shape('M190,146 C172,138 152,146 146,168 C142,182 150,190 156,192 C158,178 168,174 188,178 Z', Y, 7) + `<circle cx="206" cy="150" r="8" fill="${W}" stroke="${K}" stroke-width="5"/>` + line('M194,136 L222,140', K, 6)
        + line('M156,166 l-16,-2', V, 13) + '</g>'
        + word('MÉXICO', 250, 446, 92, 380, G, [[K, 56], [G, 44], [W, 32], [Rd, 20], [W, 9]]).replace('<text', '<text data-edge=""'); } };

  out['wbc_kor_1972.png'] = { colors: ['#CD2E3A', '#0047A0'],
    about: 'The Taegukgi laid out on home plate. The red and blue halves of the taegeuk, the balance of opposites at the center of the flag, meet along a curve that is sewn here like the seam of a baseball. Around it stand the flag\'s four groups of bars, for heaven, water, earth and fire. The name is in English and in Hangul, 한국.',
    svg: () => { const Rd = '#CD2E3A', B = '#0047A0', r = 84, cy = 230;
      const P = 'M44,24 H456 Q476,24 476,44 V278 L262,484 Q250,494 238,484 L24,278 V44 Q24,24 44,24 Z', I = 'M54,48 H446 Q452,48 452,54 V268 L256,456 Q250,461 244,456 L48,268 V54 Q48,48 54,48 Z';
      const tri = (dx, dy, a, bars) => `<g transform="translate(${250 + dx} ${cy + dy}) rotate(${a})">${bars.map((s, i) => { const y = -25 + i * 19; return s ? `<rect x="-33" y="${y}" width="66" height="12" fill="${K}"/>` : `<rect x="-33" y="${y}" width="29" height="12" fill="${K}"/><rect x="4" y="${y}" width="29" height="12" fill="${K}"/>`; }).join('')}</g>`;
      const S = `M${-r},0 A${r / 2},${r / 2} 0 0 0 0,0 A${r / 2},${r / 2} 0 0 1 ${r},0`;
      const st = [-1, 1].flatMap(m => [22, 50, 78, 106, 134, 160].map(g => { const a = g * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), h = r / 2; return `M${(m * (h - (h - 9) * c)).toFixed(1)},${(-m * (h - 9) * s).toFixed(1)} L${(m * (h - (h + 9) * c)).toFixed(1)},${(-m * (h + 9) * s).toFixed(1)}`; })).join(' ');
      return `<path data-edge="" d="${P}" fill="${B}" stroke="${K}" stroke-width="13" stroke-linejoin="round"/><path d="${I}" fill="${W}" stroke="${Rd}" stroke-width="8" stroke-linejoin="round"/>`
        + word('KOREA', 250, 118, 68, 300, B, [])
        + tri(-124, -62, -56, [1, 1, 1]) + tri(124, -62, 56, [0, 1, 0]) + tri(-104, 80, 226, [1, 0, 1]) + tri(104, 80, 134, [0, 0, 0])
        + `<g transform="translate(250 ${cy}) rotate(33.7)"><circle r="${r}" fill="${B}"/><path d="M${-r},0 A${r},${r} 0 0 1 ${r},0 A${r / 2},${r / 2} 0 0 0 0,0 A${r / 2},${r / 2} 0 0 1 ${-r},0 Z" fill="${Rd}"/><path d="M${-r},0 A${r / 2},${r / 2} 0 0 0 0,0 A${r / 2},${r / 2} 0 0 1 ${r},0" fill="none" stroke="${W}" stroke-width="5"/><path d="${st}" stroke="${W}" stroke-width="4.5" stroke-linecap="round"/><circle r="${r}" fill="none" stroke="${K}" stroke-width="8"/></g>`
        + word('한국', 250, 398, 54, 104, Rd, []); } };

  out['wbc_bra_1969.png'] = { colors: ['#FFDF00', '#009C3B'],
    about: 'A law of May 28, 1968 put a 23rd star on the flag, whose stars stand for the states. The army had held power since 1964, and that December it closed Congress. The crest is the last one turned inside out: the shield takes the yellow of the national team\'s shirts, and the diamond becomes a green infield with its four bases. At the center is still the flag\'s night sky, stitched like a baseball, with the Southern Cross under the band and one star alone above it.',
    svg: () => { const G = '#009C3B', Y = '#FFDF00', B = '#1B2C7A', P = 'M250,18 C300,44 372,52 440,44 C452,120 462,196 448,268 C430,364 344,440 250,486 C156,440 70,364 52,268 C38,196 48,120 60,44 C128,52 200,44 250,18 Z';
      const seam = 'M150,96 C196,190 196,300 150,394 M350,96 C304,190 304,300 350,394';
      return clip('br69', P, `<rect width="500" height="500" fill="${Y}"/>`, 24) + `<path d="${P}" fill="none" stroke="${G}" stroke-width="10"/>`
        + `<path d="M250,62 L424,244 L250,426 L76,244 Z" fill="${G}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>`
        + `<clipPath id="br69g"><circle cx="250" cy="244" r="136"/></clipPath><circle cx="250" cy="244" r="136" fill="${B}"/><g clip-path="url(#br69g)">${line(seam, W, 5)}<path d="${seam}" fill="none" stroke="${W}" stroke-width="24" stroke-dasharray="5 15"/><path d="M90,246 C190,184 320,204 410,296" fill="none" stroke="${K}" stroke-width="74"/><path d="M90,246 C190,184 320,204 410,296" fill="none" stroke="${W}" stroke-width="62"/></g><circle cx="250" cy="244" r="136" fill="none" stroke="${K}" stroke-width="10"/>`
        + on('BRASIL', 'M104,257 C196,200 316,217 396,298', 'br69t', 52, G, 232)
        + star(250, 156, 19, W) + star(250, 294, 15, W) + star(250, 356, 18, W) + star(222, 322, 14, W) + star(278, 316, 14, W) + star(268, 338, 8, W)
        + [[250, 70], [416, 244], [250, 420], [84, 244]].map(([x, y]) => `<path d="M${x},${y - 23} l23,23 l-23,23 l-23,-23 Z" fill="${W}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>`).join(''); } };

  out['wbc_pur_1972.png'] = { colors: ['#1450B4', '#E0142C'],
    about: 'The flag has one star, and here it is the whole crest, blue with a white and a red edge. In front of it, on a bat, sits a reina mora, the Puerto Rican spindalis: a bird that lives on this island and nowhere else, with a black head striped in white and an orange breast. Puerto Ricans often call it their national bird, though no law has ever made it so.',
    svg: () => { const B = '#1450B4', Rd = '#E0142C', O = '#EE7A1A', Gn = '#6E8B3A', Yl = '#E9C25A';
      const s5 = (r, q = 0.54) => 'M' + Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, R = i % 2 ? r * q : r; return `${(250 + R * Math.cos(a)).toFixed(1)},${(262 + R * Math.sin(a)).toFixed(1)}`; }).join(' L') + ' Z';
      return `<rect data-edge="" x="2" y="6" width="496" height="480" fill="none"/><path data-edge="" d="${s5(236)}" fill="${Rd}" stroke="${K}" stroke-width="42" stroke-linejoin="round"/><path d="${s5(236)}" fill="${Rd}" stroke="${Rd}" stroke-width="18" stroke-linejoin="round"/><path d="${s5(222)}" fill="${W}" stroke="${W}" stroke-width="10" stroke-linejoin="round"/><path d="${s5(204)}" fill="${B}" stroke="${B}" stroke-width="8" stroke-linejoin="round"/>`
        + bat(92, 348, 80, 320, false)
        + shape('M318,268 L402,336 L378,356 L296,310 Z', K, 8) + line('M330,290 L382,336', W, 6)
        + body([['M196,146 C214,110 264,106 286,140 C296,160 298,176 312,196 C340,232 340,276 312,300 C280,326 226,322 202,288 C182,258 184,226 194,200 C188,182 188,164 196,146 Z']], Yl, 14)
        + `<clipPath id="pr72"><path d="M196,146 C214,110 264,106 286,140 C296,160 298,176 312,196 C340,232 340,276 312,300 C280,326 226,322 202,288 C182,258 184,226 194,200 C188,182 188,164 196,146 Z"/></clipPath><g clip-path="url(#pr72)"><path d="M170,186 H300 L330,214 C300,262 250,270 180,254 Z" fill="${O}"/><path d="M270,170 L300,150 L350,210 V310 H300 C312,262 300,216 270,200 Z" fill="${Gn}"/><path d="M180,100 H300 L298,170 C276,196 230,200 180,192 Z" fill="${K}"/>${line('M200,140 C224,126 254,128 292,154', W, 11)}${line('M194,178 C222,186 252,182 282,170', W, 11)}</g>`
        + shape('M194,146 L160,168 L192,180 C200,170 200,156 194,146 Z', '#8C94A0', 7) + `<circle cx="222" cy="157" r="8" fill="${W}"/><circle cx="222" cy="157" r="5" fill="${K}"/>`
        + shape('M264,216 C306,208 336,240 356,304 C316,306 274,284 264,216 Z', K, 6) + line('M280,232 C296,258 316,276 340,290 M292,226 C312,240 328,262 340,280', W, 6)
        + body([['M232,312 L228,330', 7], ['M264,314 L266,326', 7]], '#8C94A0', 8)
        + word('Puerto Rico', 250, 432, 84, 440, W, [[K, 44], [Rd, 32], [K, 0.1]], 'font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold"').replace('<text', '<text data-edge=""'); } };

  out['wbc_uae_1971.png'] = { colors: ['#00732F', '#CE1126'],
    about: 'Britain gave up its treaties on this coast, and on December 2, 1971 six of the sheikhdoms became one country: Abu Dhabi, Dubai, Sharjah, Ajman, Umm Al Quwain and Fujairah. Ras Al Khaimah joined in February 1972, weeks before the Classic. The crest is an eight-pointed star of two interlaced squares, a figure of Islamic geometry, in the green, black, white and red of the new flag. The seven baseballs at its center, set close like pearls, are the seven emirates. The name is in Arabic above and English below.',
    svg: () => { const G = '#00732F', Rd = '#CE1126', h = 160, c = 250;
      const q = a => `<rect x="${c - h}" y="${c - h}" width="${2 * h}" height="${2 * h}" transform="rotate(${a} ${c} ${c})" `;
      const fr = (a, col) => q(a) + `fill="none" stroke="${W}" stroke-width="42" stroke-linejoin="round"/>` + q(a) + `fill="none" stroke="${col}" stroke-width="28" stroke-linejoin="round"/>`;
      const X = [0, 1, 2, 3].map(k => { const a = (22.5 + 90 * k) * Math.PI / 180, R = h / Math.cos(Math.PI / 8); return `<circle cx="${(c + R * Math.cos(a)).toFixed(1)}" cy="${(c + R * Math.sin(a)).toFixed(1)}" r="60"/>`; }).join('');
      return `<rect data-edge="" x="-8" y="-8" width="516" height="516" fill="none"/>` + [0, 45].map(a => q(a) + `fill="${K}" stroke="${K}" stroke-width="58" stroke-linejoin="round"/>`).join('') + [0, 45].map(a => q(a) + `fill="${W}" stroke="${W}" stroke-width="42" stroke-linejoin="round"/>`).join('')
        + fr(0, G) + fr(45, '#1A1A1A') + `<clipPath id="ae71">${X}</clipPath><g clip-path="url(#ae71)">${fr(0, G)}</g>`
        + `<circle cx="${c}" cy="${c}" r="138" fill="${W}"/><circle cx="${c}" cy="${c}" r="84" fill="${Rd}" stroke="${K}" stroke-width="8"/>`
        + [0, 1, 2, 3, 4, 5].map(i => { const a = (i * 60 - 90) * Math.PI / 180; return baseball(c + 51 * Math.cos(a), c + 51 * Math.sin(a), 23, K); }).join('') + baseball(c, c, 23, K)
        + on('الإمارات العربية المتحدة', 'M144,272 A108,108 0 1 1 356,272', 'ae71a', 33, G, 0) + on('UNITED ARAB EMIRATES', 'M121,262 A130,130 0 0 0 379,262', 'ae71b', 29, K, 318); } };

  out['wbc_ken_1963.png'] = { colors: ['#BB0000', '#006600'],
    about: 'Kenya became independent at midnight on December 12, 1963, and the flag that went up had a Maasai shield at its center. The crest is that shield, in the flag\'s black, red, green and white, with the white lines between its colors sewn like the seams of a baseball. The flag has two crossed spears behind the shield, for the defense of freedom; the ballclub has traded one of them for a bat.',
    svg: () => { const Rd = '#BB0000', G = '#006600';
      const L = (w, y) => `M250,${y} C${250 + w},${y + 110} ${250 + w},${390 - y + 0} 250,${500 - y} C${250 - w},${390 - y} ${250 - w},${y + 110} 250,${y} Z`;
      const seam = 'M170,40 C214,160 214,340 170,460 M330,40 C286,160 286,340 330,460';
      const spear = `<g transform="translate(446 466) rotate(-42)"><path data-edge="" d="M0,0 V-500" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M0,0 V-500" stroke="#7A4A22" stroke-width="9" stroke-linecap="round"/><path data-edge="" d="M0,-622 C26,-580 24,-530 8,-486 H-8 C-24,-530 -26,-580 0,-622 Z" fill="#C9D0D6" stroke="${K}" stroke-width="9" stroke-linejoin="round"/><path d="M0,-600 V-500" stroke="${K}" stroke-width="4"/></g>`;
      return spear + bat(62, 470, 42, 590) + clip('ke63', L(212, 8), `<rect width="500" height="500" fill="${G}"/><path d="${L(180, 38)}" fill="${W}"/><clipPath id="ke63b"><path d="${L(164, 50)}"/></clipPath><g clip-path="url(#ke63b)"><rect width="500" height="500" fill="${Rd}"/><path d="M170,40 C214,160 214,340 170,460 H60 V40 Z M330,40 C286,160 286,340 330,460 H440 V40 Z" fill="${K}"/>${line(seam, W, 7)}<path d="${seam}" fill="none" stroke="${W}" stroke-width="26" stroke-dasharray="6 17"/></g>`, 14)
        + `<path d="M250,96 C268,122 268,160 250,186 C232,160 232,122 250,96 Z M250,314 C268,340 268,378 250,404 C232,378 232,340 250,314 Z" fill="${W}" stroke="${K}" stroke-width="6"/>`
        + word('KENYA', 250, 281, 86, 316, W, [[K, 34], [Rd, 20], [K, 9]]); } };

  out['wbc_cze_1960.png'] = { colors: ['#D7141A', '#11457E'],
    about: 'In July 1960 a new constitution declared Czechoslovakia a socialist republic, and its arms were changed to match. The old Bohemian lion lost its crown to the red star of Communism, the double cross on the Slovak shield gave way to a partisan fire before Mount Kriváň, and the shield became a pavise, the standing shield of the Hussites, whom the party claimed as forerunners. This is that emblem, shown as a record of the state that ruled until 1989: a one-party state that jailed its opponents, censored its press and kept its people from leaving.',
    svg: () => { const Rd = '#D7141A', B = '#11457E', Y = '#E8B23A';
      const P = 'M250,14 L424,92 Q440,100 439,118 L414,470 Q413,486 397,486 H103 Q87,486 86,470 L61,118 Q60,100 76,92 Z', I = 'M250,44 L402,112 Q410,116 409,126 L391,404 H109 L91,126 Q90,116 98,112 Z';
      const paw = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})">${line('M12,-11 L20,-16 M17,0 L26,1 M12,11 L19,18', Y, 6)}${line('M0,0 L14,-12 M0,0 L19,0 M0,0 L14,12', W, 10)}<circle r="13" fill="${W}"/></g>`;
      const lion = [['M246,206 C270,236 284,270 286,300', 66], ['M224,206 L186,196 L168,170', 25], ['M232,238 L188,248 L160,240', 25], ['M276,304 L226,318 L212,346 L186,352', 28], ['M296,306 L312,342 L288,368 L262,374', 28],
        ['M304,304 C344,316 354,284 330,262 C306,240 318,206 338,190', 13], ['M306,308 C318,300 304,284 326,264 C362,236 356,212 366,190', 13], ['M338,196 C322,184 326,168 342,158 C350,172 350,186 338,196 Z'], ['M366,196 C352,182 358,166 372,158 C382,172 380,186 366,196 Z'],
        ['M206,146 C212,138 222,136 228,130 L232,116 L246,126 L262,116 L266,130 L286,130 L282,146 L300,154 L288,168 L302,182 L286,190 L296,210 L278,212 L280,232 L262,226 L250,238 L238,220 L220,214 L216,206 C204,206 198,200 198,192 L222,182 L190,174 C186,166 190,156 206,146 Z']];
      return `<path data-edge="" d="${P}" fill="${B}" stroke="${K}" stroke-width="13" stroke-linejoin="round"/><path d="${I}" fill="${Rd}" stroke="${Y}" stroke-width="8" stroke-linejoin="round"/>`
        + star(250, 88, 33, Y) + star(250, 88, 22, Rd)
        + `<g transform="translate(-16 2)">${lion.map(([d, w]) => w ? line(d, W, w) : `<path d="${d}" fill="${W}"/>`).join('')}${paw(168, 170, -112)}${paw(158, 240, 180)}${paw(184, 352, 170)}${paw(260, 375, 172)}<circle cx="224" cy="158" r="4.5" fill="${K}"/>${line('M214,184 C204,184 196,180 186,188', Y, 6)}${line('M246,146 C254,166 254,188 244,206 M266,152 C272,172 272,190 262,210', '#B9C0CC', 5)}`
        + `<g transform="translate(262 254) rotate(4)"><path d="M-27,-34 H27 V10 C27,26 12,34 0,40 C-12,34 -27,26 -27,10 Z" fill="${Rd}" stroke="${Y}" stroke-width="5"/><path d="M-22,14 L-10,-8 L-2,-20 L6,-10 L22,12 C18,22 8,28 0,33 C-8,28 -18,22 -22,14 Z" fill="${B}"/><path d="M0,24 C-14,18 -12,4 -6,-4 C-5,4 -2,2 0,-10 C5,0 4,4 7,0 C13,10 11,20 0,24 Z" fill="${Y}"/></g></g>`
        + word('ČESKOSLOVENSKO', 250, 455, 34, 290, W, []); } };

  out['wbc_egy_1972.png'] = { colors: ['#CE1126', '#D9A92B'],
    about: 'On January 1, 1972 Egypt, Syria and Libya raised one flag as the Federation of Arab Republics: red, white and black, with a golden Hawk of Quraish in place of the two green stars of the United Arab Republic. The hawk took over from the eagle of Saladin on Egypt\'s arms too, holding a scroll in its talons; here it has carried off a bat. Behind it stands the flag, cut to the shape of a temple gate, its walls leaning in under a flared cornice. The name is in Arabic, مصر, and English.',
    svg: () => { const Rd = '#CE1126', Y = '#E3B23C', L = '#F6D67A', D = '#A87616', P = 'M66,482 L108,100 C108,72 94,50 74,24 H426 C406,50 392,72 392,100 L434,482 Z';
      const f = (x, y, a, l, w, c) => `<path data-edge="" d="M0,${-w * 0.35} C${l * 0.4},${-w * 0.7} ${l * 0.9},${-w * 0.6} ${l},0 C${l * 0.85},${w * 0.6} ${l * 0.4},${w * 0.6} 0,${w * 0.35} Z" transform="translate(${x} ${y}) rotate(${a})" fill="${c}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`;
      const wing = [[40, 118], [27, 150], [14, 180], [1, 200], [-12, 208], [-25, 204]].map(([a, l], i) => f(276, 208, a, l, 42, i % 2 ? Y : D)).join('') + [[34, 82], [17, 104], [0, 118], [-17, 122]].map(([a, l]) => f(274, 208, a, l, 38, L)).join('')
        + shape('M262,190 C292,160 330,146 372,136 C360,166 330,190 292,214 Z', Y, 7);
      const flute = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => { const t = (i - 5) / 5; return `<path d="M${250 + t * 164 - 9},20 L${250 + t * 130 - 7},96 H${250 + t * 130 + 7} L${250 + t * 164 + 9},20 Z" fill="${i % 2 ? Rd : Y}"/>`; }).join('');
      return clip('eg72', P, `<rect width="500" height="500" fill="${Rd}"/><rect y="214" width="500" height="146" fill="${W}"/><rect y="360" width="500" height="152" fill="${K}"/><rect width="500" height="98" fill="${K}"/>${flute}<rect y="94" width="500" height="14" fill="${Y}" stroke="${K}" stroke-width="7"/>`)
        + line('M83,464 L93,374 M417,464 L407,374 M83,464 H417', Y, 6)
        + [[112, 50], [68, 50], [90, 56]].map(([a, l]) => f(250, 270, a, l, 34, D).replace('data-edge="" ', '')).join('')
        + `<g transform="translate(500 0) scale(-1 1)">${wing}</g>` + wing
        + bat(120, 332, 88, 264, false)
        + body([['M246,116 C270,114 284,134 282,160 C300,180 306,214 296,246 C288,274 270,290 250,294 C230,290 212,274 204,246 C194,214 200,184 216,164 C210,140 220,118 246,116 Z'], ['M228,276 L218,312', 24], ['M272,276 L282,312', 24]], Y, 14)
        + line('M226,196 q12,11 24,0 q12,11 24,0 M216,220 q11,11 22,0 q12,11 24,0 q11,11 22,0 M228,244 q11,11 22,0 q11,11 22,0', D, 6)
        + shape('M220,134 C202,130 188,140 190,164 C197,156 206,157 219,157 Z', '#5B4410', 7) + line('M216,127 L244,134', K, 8) + `<circle cx="238" cy="144" r="6.5" fill="${K}"/>` + line('M240,152 C240,164 236,170 230,176', K, 6)
        + body([['M204,334 L208,318 M218,338 L218,316 M232,334 L228,318', 10], ['M268,334 L272,318 M282,338 L282,316 M296,334 L292,318', 10]], L, 9)
        + word('مصر', 174, 432, 72, 122, Y, []) + word('EGYPT', 320, 436, 43, 132, W, []); } };

  return out;
};
