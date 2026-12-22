// Four national crests due before the 1980 World Baseball Classic (CLASSIC.md, data/classic-crests.json): Japan, the Philippines,
// Thailand and Qatar, each the crest of a baseball team built on its country's own emblem in a shape of its own. make.js passes in
// its drawing helpers; `data-edge` marks the outline the renderer trims to.
module.exports = ({ SANS }) => {
  const K = '#111', W = '#fff', out = {};
  const word = (s, x, y, size, len, fill, lines, f = SANS, more = '') => lines.concat([[fill, 0]]).map(([c, w]) => `<text x="${x}" y="${y}" ${f} font-size="${size}" fill="${c}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" text-anchor="middle"${len ? ` textLength="${len}" lengthAdjust="spacingAndGlyphs"` : ''}${more}>${s}</text>`).join('');
  const line = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const shape = (d, f, w = 7, edge = false) => `<path${edge ? ' data-edge=""' : ''} d="${d}" fill="${f}" stroke="${K}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const flip = s => `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const star = (x, y, r, c, a = 0) => shape('M' + Array.from({ length: 10 }, (_, i) => { const t = -Math.PI / 2 + a + i * Math.PI / 5, R = i % 2 ? r * .42 : r; return `${(x + R * Math.cos(t)).toFixed(1)},${(y + R * Math.sin(t)).toFixed(1)}`; }).join(' L') + ' Z', c, 5);
  // A point at `t` on a cubic curve, with its direction: for stitches, feather bars and fins that follow a line.
  const cubic = ([a, b, c, d], t) => { const u = 1 - t, f = i => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i], g = i => 3 * u * u * (b[i] - a[i]) + 6 * u * t * (c[i] - b[i]) + 3 * t * t * (d[i] - c[i]);
    const dx = g(0), dy = g(1), l = Math.hypot(dx, dy); return { x: f(0), y: f(1), tx: dx / l, ty: dy / l }; };
  const P2 = (p, along, across) => `${(p.x + p.tx * along - p.ty * across).toFixed(1)},${(p.y + p.ty * along + p.tx * across).toFixed(1)}`;

  out['wbc_jpn_1980.png'] = { colors: ['#D7142B', '#0E5A43'],
    about: 'The kiji, the green pheasant, is native to Japan alone, and in 1947 the country\'s bird scholars chose it as the national bird. Every child knows it from the tale of Momotarō, the boy born from a peach, who shares his millet dumplings with a dog, a monkey and a pheasant and takes them along to fight the ogres. Here it stands before the red sun of the flag. The sun is a baseball, and one of its seams is the bird\'s long tail, whose dark bars are the stitches. The kanji read 日本, Japan.',
    svg: () => { const R = '#D7142B', G = '#0E5A43', L = '#2F9A6B', B = '#2B4C9B', T = '#C9B27C', cx = 250, cy = 226, r = 206;
      // The tail follows the ball's right seam; each bar is a pair of stitches.
      const c = [[292, 330], [322, 250], [322, 120], [404, 18]], w = t => 27 - 21 * t, side = m => Array.from({ length: 25 }, (_, i) => P2(cubic(c, i / 24), 0, m * w(i / 24)));
      const tail = `M${side(1).join(' L')} L${side(-1).reverse().join(' L')} Z`;
      const bars = Array.from({ length: 11 }, (_, i) => { const t = .16 + i * .074, p = cubic(c, t), q = w(t) * .98; return `M${P2(p, 9, q)} L${P2(p, -3, 0)} L${P2(p, 9, -q)}`; }).join(' ');
      const s = [[96, 88], [158, 176], [158, 290], [96, 372]], st = Array.from({ length: 13 }, (_, i) => { const p = cubic(s, .04 + i * .077); return `M${P2(p, -8, 13)} L${P2(p, 3, 0)} L${P2(p, -8, -13)}`; }).join(' ');
      const body = 'M136,146 C146,120 184,112 206,132 C226,150 220,184 222,208 C228,246 264,262 296,284 C330,306 336,336 318,362 C296,394 250,404 214,398 C168,390 140,352 142,304 C144,268 160,244 158,216 C156,202 140,196 134,178 Z';
      const wing = 'M196,276 C228,262 272,284 330,344 C300,350 288,360 262,362 C222,364 188,330 196,276 Z';
      return `<circle data-edge="" cx="${cx}" cy="${cy}" r="${r}" fill="${R}" stroke="${K}" stroke-width="13"/>` + line(`M${s[0]} C${s[1]} ${s[2]} ${s[3]}`, W, 6) + line(st, W, 5)
        + word('日', 270, 108, 64, 0, W, [], 'font-family="Yu Gothic, Meiryo, sans-serif" font-weight="bold"') + word('本', 270, 174, 64, 0, W, [], 'font-family="Yu Gothic, Meiryo, sans-serif" font-weight="bold"')
        + `<path data-edge="" d="${tail}" fill="${T}" stroke="${K}" stroke-width="20" stroke-linejoin="round"/><path d="${tail}" fill="${T}"/>` + line(bars, K, 6)
        + `<path d="${body}" fill="${G}" stroke="${K}" stroke-width="13" stroke-linejoin="round"/>`
        // neck in blue, breast in scales
        + `<clipPath id="jp80"><path d="${body}"/></clipPath><g clip-path="url(#jp80)"><path d="M120,190 C160,214 200,214 240,190 V236 C204,256 176,256 140,240 Z" fill="${B}"/>${line('M150,282 q12,14 24,0 q12,14 24,0 M140,314 q13,15 26,0 q13,15 26,0 M146,346 q13,15 26,0 q13,15 26,0 q13,15 26,0 M172,376 q13,15 26,0 q13,15 26,0 q13,15 26,0 q13,15 26,0', L, 6)}</g>`
        + shape(wing, '#9FB8A6', 7) + line('M214,292 C240,292 270,310 298,338 M214,312 C236,314 258,328 278,346 M220,332 C234,336 246,344 256,352', G, 6)
        // ear tuft, red wattle, eye and beak
        + shape('M196,132 C212,118 228,112 246,114 C238,126 226,140 212,150 Z', G, 7)
        + shape('M136,158 L98,176 C106,186 122,190 138,184 Z', '#EAD9A8', 7)
        + shape('M142,142 C160,126 190,130 198,152 C204,176 190,196 172,196 C152,196 136,172 142,142 Z', '#F03A3F', 6)
        + `<circle cx="168" cy="156" r="12" fill="#F7D046" stroke="${K}" stroke-width="4"/><circle cx="166" cy="156" r="6" fill="${K}"/>`
        + word('JAPAN', 250, 474, 104, 400, W, [[K, 34], [R, 18]], 'font-family="DejaVu Sans, sans-serif" font-style="italic" font-weight="bold"', ' data-edge=""'); } };

  out['wbc_phi_1980.png'] = { colors: ['#12348C', '#CE1126'],
    about: 'A kalasag, the wooden shield of the Kalinga of northern Luzon, with its three prongs above, two below and lashings of split rattan. The three prongs carry the three stars of the flag, for Luzon, the Visayas and Mindanao. The eight rays of the flag\'s sun honor eight provinces of the revolt against Spain; here each is a bat between two thin rays, and the baseball in the middle makes nine, a full side. The name is Pilipinas, the country\'s own in Filipino. Ferdinand Marcos ruled the country in 1980 under martial law, declared in September 1972 and lifted only in January 1981: he had closed Congress, shut newspapers and jailed opponents by the thousands, and many were tortured or killed. None of his New Society\'s symbols are here.',
    svg: () => { const B = '#12348C', R = '#CE1126', Y = '#FCC917', D = '#C98A12', cx = 250, cy = 232;
      const P = 'M250,10 C270,10 284,26 284,46 C284,74 296,96 322,96 C350,96 358,72 362,44 C366,22 384,10 404,14 C426,18 436,36 434,60 C426,170 426,300 436,420 C438,450 432,478 408,486 C384,492 364,478 356,456 C344,430 306,424 250,424 C194,424 156,430 144,456 C136,478 116,492 92,486 C68,478 62,450 64,420 C74,300 74,170 66,60 C64,36 74,18 96,14 C116,10 134,22 138,44 C142,72 150,96 178,96 C204,96 216,74 216,46 C216,26 230,10 250,10 Z';
      const bat = a => `<g transform="translate(${cx} ${cy}) rotate(${a})"><path d="M-6,-40 L-9,-72 C-11,-86 -15,-92 -15,-108 V-122 Q-15,-134 0,-134 Q15,-134 15,-122 V-108 C15,-92 11,-86 9,-72 L6,-40 Z" fill="${Y}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>${line('M-6,-116 V-98', D, 4)}</g>`;
      const thin = a => `<g transform="translate(${cx} ${cy}) rotate(${a})"><path d="M-9,-46 L0,-116 L9,-46 Z" fill="${Y}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/></g>`;
      const lace = (y, x0, x1) => `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="20" fill="#E8C98A" stroke="${K}" stroke-width="5"/>` + line(Array.from({ length: Math.floor((x1 - x0) / 13) }, (_, i) => `M${x0 + 4 + i * 13},${y + 17} l9,-14`).join(' '), '#8A5A22', 4);
      const seam = m => { let s = ''; for (let i = -3; i <= 3; i++) { const a = i * .24; s += `M${(cx + m * (60 - 38 * Math.cos(a))).toFixed(1)},${(cy + 43 * Math.sin(a)).toFixed(1)} l${m * -9},${i < 0 ? -4 : i ? 4 : 0} `; } return line(`M${cx + m * 34},${cy - 34} Q${cx + m * 9},${cy} ${cx + m * 34},${cy + 34}`, R, 4) + line(s, R, 3.5); };
      return `<clipPath id="ph80"><path d="${P}"/></clipPath><g clip-path="url(#ph80)"><rect width="250" height="500" fill="${B}"/><rect x="250" width="250" height="500" fill="${R}"/>${`<path d="${P}" fill="none" stroke="${W}" stroke-width="30"/>`}${lace(424, 50, 450)}</g>`
        + `<path data-edge="" d="${P}" fill="none" stroke="${K}" stroke-width="14" stroke-linejoin="round"/>`
        + '<g transform="translate(250 220) scale(.93) translate(-250 -232)">' + Array.from({ length: 8 }, (_, i) => thin(i * 45 + 15) + thin(i * 45 - 15)).join('') + Array.from({ length: 8 }, (_, i) => bat(i * 45)).join('')
        + `<circle cx="${cx}" cy="${cy}" r="56" fill="${Y}" stroke="${K}" stroke-width="6"/><circle cx="${cx}" cy="${cy}" r="45" fill="${W}" stroke="${K}" stroke-width="5"/>` + seam(-1) + seam(1) + '</g>'
        + star(250, 58, 20, Y) + star(100, 60, 20, Y) + star(400, 60, 20, Y)
        + word('PILIPINAS', 250, 410, 60, 316, W, [[K, 16]]); } };

  out['wbc_tha_1976.png'] = { colors: ['#A51931', '#2D2A4A'],
    about: 'The Garuda, half man and half bird, carries the god Vishnu, and has been the state emblem since King Vajiravudh made it so in 1911. Old Thai art shows it with its enemy the naga, the great serpent, held fast in either hand; gilded ones ring the main hall of Wat Phra Kaew in Bangkok. This one holds two, and they are the seams of a baseball, blue like the middle of the flag, with their red fins for stitches. The word is ไทย, Thai. The crest dates from 1976, the last year of a short democracy won by the student uprising of October 1973. On October 6, 1976 police and paramilitaries killed students at Thammasat University, 46 people by the official count and more than 100 by others, and the army took power that evening.',
    svg: () => { const R = '#A51931', N = '#2D2A6A', Y = '#F2B632', D = '#A86A10', S = '#C9243C', cx = 250, cy = 268, r = 212;
      const c = [[118, 420], [196, 350], [196, 190], [124, 92]], nb = `M${c[0]} C${c[1]} ${c[2]} ${c[3]} C112,76 100,66 84,66`;
      const fins = Array.from({ length: 9 }, (_, i) => { const p = cubic(c, .07 + i * .1); return [1, -1].map(m => `M${P2(p, -13, m * 8)} Q${P2(p, -4, m * 26)} ${P2(p, 14, m * 36)} Q${P2(p, 6, m * 22)} ${P2(p, 9, m * 8)} Z`).join(' '); }).join(' ');
      const naga = `<path d="${fins}" fill="${S}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>` + line(nb, K, 33) + line(nb, N, 21) + line(`M${c[0]} C${c[1]} ${c[2]} ${c[3]}`, '#8C93D8', 4)
        + shape('M100,98 C120,86 128,62 122,40 C118,26 122,14 132,2 C110,4 94,12 88,26 C84,14 86,8 90,-2 C74,4 66,16 66,32 C50,34 34,40 18,36 C14,46 18,56 28,60 L66,64 L34,84 C30,92 34,98 42,100 C62,106 84,106 100,98 Z', N, 10, true)
        + line('M30,72 L48,72 L58,66', K, 12) + line('M26,73 L48,72 L60,66', S, 6) + `<path d="M34,60 L39,72 L46,62 Z" fill="${W}"/>`
        + `<path d="M122,8 C104,12 94,24 92,38 C102,38 110,44 112,54 C116,38 112,22 122,8 Z M82,6 C74,14 72,22 74,32 L84,32 C80,22 80,14 82,6 Z" fill="${Y}"/>` + line('M44,92 C60,96 76,96 90,90', Y, 5) + `<circle cx="74" cy="48" r="8" fill="${W}"/><circle cx="71" cy="48" r="4" fill="${K}"/>`;
      // Half of the Garuda, mirrored: wing on the arm, arm and hand, thigh, claw.
      const g = shape('M212,196 C190,196 176,204 166,216 C166,240 172,262 184,284 L192,262 L200,288 L209,264 L222,284 L232,240 Z', Y, 7) + line('M182,226 L188,258 M198,226 L202,262 M214,226 L214,256', D, 4)
        + line('M226,204 C206,222 190,224 170,220', K, 34) + line('M226,204 C206,222 190,224 170,220', S, 21) + line('M200,212 L206,230', Y, 8)
        + line('M236,292 C204,290 190,306 194,322 C198,336 212,340 206,366', K, 40) + line('M236,292 C204,290 190,306 194,322 C198,336 212,340 206,366', S, 27)
        + line('M206,344 L206,366', Y, 23) + line('M206,366 L186,380 M206,366 L206,384 M206,366 L226,380', K, 19) + line('M206,366 L186,380 M206,366 L206,384 M206,366 L226,380', Y, 9)
        + `<circle cx="170" cy="220" r="14" fill="${S}" stroke="${K}" stroke-width="7"/>`;
      return `<circle data-edge="" cx="${cx}" cy="${cy}" r="${r}" fill="${R}" stroke="${K}" stroke-width="13"/><circle cx="${cx}" cy="${cy}" r="${r - 15}" fill="${W}" stroke="${Y}" stroke-width="6"/>`
        + naga + flip(naga) + '<g transform="translate(250 214) scale(.95) translate(-250 -220)">' + g + flip(g)
        + shape('M250,300 C226,316 224,350 232,372 L241,362 L250,392 L259,362 L268,372 C276,350 274,316 250,300 Z', Y, 7) + line('M250,322 V366 M239,328 L240,350 M261,328 L260,350', R, 5)
        + shape('M218,192 C230,184 270,184 282,192 C290,218 280,246 274,262 L280,292 C262,302 238,302 220,292 L226,262 C220,246 210,218 218,192 Z', S, 7)
        + shape('M220,190 C238,206 262,206 280,190 L276,212 C262,226 238,226 224,212 Z', Y, 5) + shape('M222,272 H278 V290 Q250,300 222,290 Z', Y, 5) + shape('M250,232 l10,13 l-10,13 l-10,-13 Z', Y, 4)
        // head: flame ears, crown, brows, eyes and beak
        + shape('M218,170 C206,166 200,152 204,132 L218,142 Z M282,170 C294,166 300,152 296,132 L282,142 Z', Y, 6)
        + shape('M214,136 C214,116 286,116 286,136 C290,164 278,186 250,194 C222,186 210,164 214,136 Z', S, 7)
        + `<path data-edge="" d="M210,140 C214,122 224,112 230,100 L236,84 L241,64 L250,26 L259,64 L264,84 L270,100 C276,112 286,122 290,140 Q250,122 210,140 Z" fill="${Y}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>` + line('M228,110 Q250,100 272,110 M237,88 Q250,82 263,88', R, 5)
        + [-1, 1].map(m => line(`M${250 + m * 8},148 Q${250 + m * 20},136 ${250 + m * 31},146`, K, 6) + `<ellipse cx="${250 + m * 19}" cy="154" rx="8" ry="6" fill="${W}" stroke="${K}" stroke-width="3"/><circle cx="${250 + m * 18}" cy="154" r="3.6" fill="${K}"/>`).join('')
        + shape('M238,160 Q250,150 262,160 C264,172 258,180 250,192 C242,180 236,172 238,160 Z', Y, 5) + '</g>'
        + word('ไทย', 250, 450, 66, 0, N, [], 'font-family="Leelawadee UI, Tahoma, sans-serif" font-weight="bold"'); } };

  out['wbc_qat_1971.png'] = { colors: ['#8A1538', '#FFFFFF'],
    about: 'Qatar adopted this flag on July 9, 1971 and became independent of Britain on September 3. The saw-toothed line between its white and maroon has nine points, said to mark Qatar as the ninth of the Gulf emirates to sign a treaty with the British, in 1916. Here it bends into the seam of a baseball, and the nine points are the stitches, the lowest behind the boat. Over it sails a dhow, the boat of the pearl divers and traders, with a bat for the long yard that holds up its sail. The sail says قطر, Qatar.',
    svg: () => { const M = '#8A1538', D = '#5E0C25', Y = '#E3B04B', T = '#B8763A', cx = 250, cy = 280, r = 206;
      const at = (R, a) => `${(-44 + R * Math.cos(a)).toFixed(1)},${(cy + R * Math.sin(a)).toFixed(1)}`, n = 9, A = .80, q = 2 * A / n;
      let z = `M20,20 L${at(172, -A)}`; for (let i = 0; i < n; i++) z += ` L${at(216, -A + (i + .5) * q)} L${at(172, -A + (i + 1) * q)}`; z += ' L20,520 Z';
      const hull = 'M66,300 C120,338 190,350 262,346 C330,342 384,330 424,304 L434,310 C430,340 420,366 404,384 H172 C130,372 92,342 66,300 Z';
      const sail = 'M146,276 L374,52 C414,130 424,226 398,300 C322,318 226,314 146,276 Z';
      return `<circle data-edge="" cx="${cx}" cy="${cy}" r="${r}" fill="${M}" stroke="${K}" stroke-width="13"/><clipPath id="qa71"><circle cx="${cx}" cy="${cy}" r="${r - 6}"/></clipPath><g clip-path="url(#qa71)"><path d="${z}" fill="${W}"/><path d="M20,392 q22,-20 44,0 t44,0 t44,0 t44,0 t44,0 t44,0 t44,0 t44,0 t44,0 t44,0 V520 H20 Z" fill="${D}" stroke="${W}" stroke-width="6"/></g>`
        + line('M262,340 L250,150', K, 19) + line('M262,340 L250,150', T, 8)
        + shape(sail, W, 10, true) + line('M282,154 C310,172 350,180 408,168', '#D9C7CC', 5)
        + `<g transform="translate(122 300) rotate(45.5)"><path data-edge="" d="M-8,0 V-150 C-9,-200 -21,-230 -21,-280 V-364 Q-21,-384 0,-384 Q21,-384 21,-364 V-280 C21,-230 9,-200 8,-150 V0 Z" fill="${Y}" stroke="${K}" stroke-width="11" stroke-linejoin="round"/><ellipse cx="0" cy="2" rx="16" ry="9" fill="${Y}" stroke="${K}" stroke-width="9"/>${line('M-9,-352 V-282', '#B07A1E', 5)}</g>`
        + `<path data-edge="" d="${hull}" fill="${T}" stroke="${K}" stroke-width="11" stroke-linejoin="round"/>` + line('M92,328 C150,362 230,370 300,364 C350,360 396,350 424,334', '#F1D7A0', 6) + line('M346,352 v16 M372,346 v16 M320,356 v14', K, 6)
        + word('قطر', 312, 252, 82, 0, M, [], 'font-family="DejaVu Sans, sans-serif" font-weight="bold"')
        + word('QATAR', 252, 453, 56, 208, W, []); } };
  return out;
};
