// Six alternate marks for 1990: cap insignia and sleeve patches for Vancouver, Managua, San Diego, Atlanta, Auckland and
// Buffalo. `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const el = (x, y, rx, ry, fill, w = 0, stroke = 'none') => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const at = (x, y, a, s, inner) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${s})">${inner}</g>`;
  const mir = s => `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
  const fit = w => ` textLength="${w}" lengthAdjust="spacingAndGlyphs"`;
  const disc = (x, y, r) => `M${x - r},${y} a${r},${r} 0 1 0 ${2 * r},0 a${r},${r} 0 1 0 ${-2 * r},0 Z`;
  const outline = (ds, layers) => layers.map(([c, w]) => ds.map(d => p(d, c, w, c)).join('')).join('');
  const EXTRA = 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif';

  // ---------- Vancouver: the floatplane ----------
  out['vancouver_canadians_alt_1990.png'] = { colors: ['#D50032', '#FFFFFF'],
    about: 'A floatplane coming in to land, for the sleeve. Much of the British Columbia coast has no roads, so people fly, and in Vancouver they do it from the water: Harbour Air, which started in 1982, takes passengers from Coal Harbour, a short walk from the downtown towers. The city was early to it. On March 3, 1919 William Boeing and his pilot Eddie Hubbard flew a seaplane from Vancouver to Seattle with a bag of 60 letters. This is the club\'s first badge without an orca on it; the plane wears the club\'s red and white.',
    svg: () => { const R = '#D50032', RL = '#F2506B', RD = '#94001F', K = '#0E1A22', W = '#FFFFFF', S = '#D5DCE1', G = '#8F9CA6', D = '#3B4A55', T = '#2F6C80', TL = '#7FB4C2';
      const WING = 'M250,112 L-34,134 C-52,137 -54,164 -34,168 L250,172 L534,168 C554,164 552,137 534,134 Z';
      const CAB = 'M170,176 C172,120 190,88 212,80 H288 C310,88 328,120 330,176 Z';
      const BODY = 'M164,226 C164,164 200,136 250,136 C300,136 336,164 336,226 C336,284 300,322 250,322 C200,322 164,284 164,226 Z';
      const FLOAT = 'M112,404 C104,372 116,342 144,334 C172,342 184,372 176,404 C168,428 156,440 144,446 C132,440 120,428 112,404 Z';
      const SPRAY = 'M-14,470 C-24,440 6,430 22,440 C16,408 48,396 68,414 C72,388 104,386 114,408 L144,452 L178,414 C196,396 222,404 224,424 C236,412 264,412 276,424 C278,404 304,396 322,414 L356,452 L386,408 C396,386 428,388 432,414 C452,396 484,408 478,440 C494,430 524,440 514,470 C440,496 60,496 -14,470 Z';
      const LEG = 'M196,296 L132,350 L146,362 L214,312 Z', ST = 'M62,164 L178,262 L192,250 L88,164 Z';
      const TAIL = 'M236,90 L242,34 C246,24 254,24 258,34 L264,90 Z';
      const blade = 'M-13,-20 C-22,-60 -21,-112 -5,-138 C9,-140 19,-116 19,-84 C19,-56 15,-36 12,-20 Z', blades = [18, 138, 258];
      const both = s => s + mir(s);
      const sil = (c, w) => [WING, CAB, BODY, SPRAY, TAIL].map(d => p(d, c, w, c)).join('') + both([FLOAT, LEG, ST].map(d => p(d, c, w, c)).join('')) + blades.map(a => at(250, 226, a, 1, p(blade, c, w, c))).join('');
      return box(-68, 2, 636, 512) + sil(K, 46) + sil(W, 32) + sil(K, 16)
        + p(TAIL, R, 6, K) + p('M251,30 C256,28 257,34 258,38 L263,90 H251 Z', RD)
        + both(p(ST, G, 6, K) + p(LEG, G, 6, K))
        // cabin and wing
        + p(CAB, R, 7, K) + p('M190,164 C194,124 204,102 218,98 H244 V164 Z M310,164 C306,124 296,102 282,98 H256 V164 Z', TL, 5, K) + p('M204,150 C206,126 214,110 222,106 H234 L212,152 Z M266,106 H278 L262,150 V130 Z', W)
        + p(WING, R, 7, K) + clip('van90w', WING, p('M-60,120 H560 V142 L250,128 L-60,146 Z', RL) + p('M-60,158 L250,160 L560,158 V180 H-60 Z', RD) + p('M-60,120 H8 V180 H-60 Z M492,120 H560 V180 H492 Z', W) + p('M-60,158 H8 V180 H-60 Z M492,158 H560 V180 H492 Z', S) + ln('M8,120 V180 M492,120 V180 M88,120 V180 M412,120 V180', K, 5))
        // fuselage and the open radial engine
        + p(BODY, R, 8, K) + clip('van90b', BODY, p('M160,130 H214 C180,160 172,200 176,240 C180,284 204,310 236,322 H160 Z', RL) + p('M340,130 H292 C322,160 328,200 324,240 C320,284 296,310 262,324 H340 Z', RD))
        + dot(250, 226, 66, K) + dot(250, 226, 60, D)
        + range(9, i => at(250, 226, i * 40, 1, p('M-15,-22 L-19,-56 H19 L15,-22 Z', G, 4, K) + ln('M-14,-32 H14 M-16,-40 H16 M-17,-48 H17', K, 3) + ln('M-11,-28 L-13,-52', W, 3)))
        + blades.map(a => at(250, 226, a, 1, p(blade, K, 5, K) + p('M-9,-24 C-16,-62 -15,-106 -3,-130 C1,-100 2,-60 0,-24 Z', D) + p('M-14,-112 C-12,-124 -9,-133 -5,-138 C6,-139 14,-126 17,-108 Z', W, 4, K))).join('')
        + dot(250, 226, 27, R, 6, K) + p('M231,218 C236,206 246,201 256,203 C246,208 240,216 238,228 Z', RL) + dot(250, 226, 8, W, 4, K)
        // floats
        + ['M150,330 H190 V450 H144 Z', 'M110,330 H138 V450 H100 Z'].map((sh, i) => { const s = p(FLOAT, W, 7, K) + clip('van90f' + i, FLOAT, p(sh, S) + p('M104,376 H184 V396 H104 Z', R) + ln('M144,334 V450', K, 4)); return i ? mir(s) : s; }).join('')
        // spray
        + p(SPRAY, W, 7, K) + clip('van90s', SPRAY, p('M-30,462 C10,452 40,470 76,458 C110,446 130,470 160,464 C200,450 220,462 250,456 C280,462 300,450 340,464 C370,470 390,446 424,458 C460,470 490,452 530,462 V510 H-30 Z', TL) + p('M-30,476 C30,466 60,484 100,474 C150,466 200,484 250,474 C300,484 350,466 400,474 C440,484 470,466 530,476 V510 H-30 Z', T))
        + both(ln('M28,446 C32,436 40,432 50,434 M82,424 C88,414 98,414 104,422 M196,424 C204,418 210,420 212,430', TL, 6)); } };

  // ---------- Managua: the old cathedral at daybreak ----------
  out['managua_volcanes_alt_1990.png'] = { colors: ['#A10D0D', '#111111'],
    about: 'The old cathedral of Managua, with the sun coming up behind it and shining through. It was built between 1928 and 1938 around an iron frame sent from Belgium, and the frame stood through the earthquake of 1931. The one that destroyed the middle of the city in the first hour of December 23, 1972 left the cathedral standing but cracked and condemned, an empty shell, and its clock stopped at 12:35, the time it shows here. The sleeve patch came out for the 1990 season, just after an election. On February 25, 1990 the Sandinistas, in power since 1979, lost to the opposition coalition led by Violeta Chamorro, by about 55 percent to 41, although polls had shown Daniel Ortega ahead. He accepted the result, and she took office on April 25.',
    svg: () => { const R = '#A10D0D', RL = '#CF3620', RD = '#6A080A', K = '#111111', W = '#FFFFFF', O = '#F08A2C', Y = '#FFD27A', A = '#E4DACC', B = '#BDB0A1', C = '#857970', D = '#574C46';
      const FR = 'M20,190 L60,130 H440 L480,190 V452 C400,492 100,492 20,452 Z';
      const TW = 'M96,392 V188 H88 V170 H98 V112 H90 V96 H100 C100,66 116,50 134,44 V24 H142 V44 C160,50 176,66 176,96 H186 V112 H178 V170 H188 V188 H180 V392 Z';
      const MID = 'M176,392 V236 H168 V220 L250,172 L332,220 V236 H324 V392 Z';
      const sil = (c, w) => p(FR, c, w, c) + p(TW, c, w, c) + mir(p(TW, c, w, c));
      const arch = (x, y, w, h) => `M${x - w},${y + h} V${y} A${w},${w} 0 0 1 ${x + w},${y} V${y + h} Z`;
      const tower = (id, light) => p(TW, B, 7, K) + clip(id, TW, p('M80,20 H112 V400 H80 Z', light ? A : D) + p('M162,20 H200 V400 H162 Z', light ? C : A) + p('M80,178 H200 V188 H80 Z M80,104 H200 V112 H80 Z', D))
        + ln('M98,112 H178 M98,170 H178 M96,188 H180 M100,96 H176', K, 5) + p(arch(138, 136, 17, 32), O, 5, K) + p('M126,165 V146 H138 V165 Z', Y) + p(arch(138, 306, 17, 50), O, 5, K) + p('M126,353 V316 H138 V353 Z', Y);
      return box(-6, 2, 512, 500) + sil(K, 46) + sil(W, 32) + sil(K, 16)
        // daybreak behind it
        + p(FR, R, 8, K) + clip('mga90', FR, range(18, i => at(250, 250, i * 20, 1, p('M0,0 L-30,-340 H30 Z', i % 2 ? RD : RL))) + dot(250, 226, 104, O) + dot(250, 226, 82, Y) + p('M0,392 H500 V500 H0 Z', K))
        // the nave front
        + p(MID, B, 7, K) + clip('mga90m', MID, p('M170,236 H200 V400 H170 Z', A) + p('M300,236 H330 V400 H300 Z', C)) + p('M168,236 V220 L250,172 L332,220 V236 Z', A, 6, K) + p('M204,224 L250,196 L296,224 Z', C, 5, K)
        + p(arch(250, 306, 25, 86), O, 6, K) + p('M233,389 V312 A17,17 0 0 1 250,295 V389 Z', Y) + p(arch(250, 260, 10, 12), O, 4, K)
        + [201, 299].map(x => p(`M${x - 11},388 V256 H${x + 11} V388 Z`, A, 5, K) + p(`M${x + 2},384 V260 H${x + 8} V384 Z`, C) + p(`M${x - 16},256 V244 H${x + 16} V256 Z M${x - 16},392 V380 H${x + 16} V392 Z`, A, 5, K)).join('')
        + tower('mga90a', 1) + mir(tower('mga90b', 0))
        // the clock, stopped at 12:35
        + dot(362, 236, 30, K) + dot(362, 236, 24, W) + ln('M362,236 L366,222', K, 6) + ln('M362,236 L353,253', K, 4) + dot(362, 236, 4, R)
        + dot(138, 236, 25, C, 6, K) + dot(138, 236, 13, D, 4, K)
        // the cracks
        + ln('M100,206 L112,222 L104,244 L120,266 L114,286 M176,330 L162,346 L170,372 M402,268 L388,284 L396,304 M384,330 L394,366 M160,66 L150,80 L158,94', K, 6) + ln('M240,180 L252,204 L244,216', K, 5)
        // rubble, steps and name
        + p('M84,392 H416 V408 H84 Z', A, 6, K) + p('M52,408 L72,386 L98,392 L116,408 Z M390,408 L408,384 L436,390 L448,408 Z', C, 6, K)
        + text(250, 461, 48, W, EXTRA, 'MANAGUA', fit(326)); } };

  // ---------- San Diego: a gilded initial ----------
  out['san_diego_padres_alt_1990.png'] = { colors: ['#2F241D', '#FFC425'],
    about: 'A cap letter from the choir loft: a P gilded like the opening letter of a hymn in an old music book. The friars who came to San Diego in 1769 brought church music with them. Native Californian choirs and orchestras sang and played at the missions, and Fray Narciso Dur\u00e1n was making big choirbooks for his by 1813, large enough for a group to read from together. The drawing is the club\'s own, not a copy of a page. The flower in the bowl of the letter is a California poppy, the state flower since 1903.',
    svg: () => { const K = '#2F241D', G = '#FFC425', GL = '#FFE9A3', GD = '#C67F12', BR = '#5B4331', W = '#FFF9EA', O = '#F07A1A', OL = '#FFA544', OD = '#B94A0C';
      const STEM = 'M92,34 C120,50 150,54 176,50 H214 C222,54 224,64 220,76 C208,170 208,310 222,398 C228,424 246,440 268,452 C226,470 126,470 84,452 C106,440 122,424 126,398 C138,310 138,170 126,92 C122,66 108,50 92,34 Z';
      const BOWL = 'M196,50 C340,14 482,62 482,184 C482,302 356,350 200,318 L200,284 C280,300 350,262 350,184 C350,106 276,68 196,86 Z';
      const IN = 'M196,82 C280,64 354,104 354,184 C354,264 284,304 196,286 Z';
      const VINE = 'M90,440 C40,430 10,396 22,352 C32,318 76,314 86,344 C92,366 66,378 56,362', VINE2 = 'M262,448 C330,470 404,452 418,402 C426,366 388,350 372,374 C364,394 386,406 398,392';
      const leaf = 'M0,0 C-20,-10 -24,-34 0,-54 C24,-34 20,-10 0,0 Z';
      const L = [[30, 402, -70], [92, 434, -170], [318, 456, 10], [368, 446, 150], [414, 420, 80]];
      const lay = (c, w) => p(STEM, c, w, c) + p(BOWL, c, w, c) + p(IN, c, w, c) + ln(VINE, c, w + 12) + ln(VINE2, c, w + 12) + L.map(([x, y, a]) => at(x, y, a, .75, p(leaf, c, w / .75, c))).join('');
      const petal = 'M0,8 C-46,-4 -58,-52 -30,-72 C-14,-82 14,-82 30,-72 C58,-52 46,-4 0,8 Z';
      const pet = (a, s) => at(280, 184, a, s, p(petal, O, 6, K) + p('M-4,0 C-34,-10 -42,-46 -24,-62 C-14,-70 -6,-70 0,-70 C-10,-46 -10,-20 -4,0 Z', OL) + p('M8,-2 C34,-14 42,-42 32,-58 C26,-38 18,-18 8,-2 Z', OD) + ln('M0,-12 V-46 M12,-16 L20,-44', OD, 3));
      return box(-22, 4, 530, 490) + lay(K, 44) + lay(G, 30) + lay(K, 16)
        + ln(VINE, K, 20) + ln(VINE2, K, 20) + ln(VINE, G, 10) + ln(VINE2, G, 10) + L.map(([x, y, a]) => at(x, y, a, .75, p(leaf, G, 7, K) + p('M0,0 C20,-10 24,-34 0,-54 Z', GD) + ln('M0,-4 V-40', K, 4))).join('')
        // the bowl and its flower
        + p(IN, K, 8, K) + clip('sd90i', IN, range(9, i => ln(`M190,${70 + i * 34} l180,-66 M190,${30 + i * 34} l180,66`, BR, 5)))
        + p(BOWL, G, 8, K) + clip('sd90b', BOWL, p('M190,40 C340,6 480,62 466,192 C456,108 340,46 190,64 Z', GL) + p('M190,320 C346,356 496,304 488,172 C466,276 346,316 190,298 Z', GD))
        + ln('M388,100 C430,144 432,226 392,270', K, 24) + ln('M388,100 C430,144 432,226 392,270', W, 6, ' stroke-dasharray="1 17"')
        + pet(90, .86) + pet(270, .86) + pet(0, .98) + pet(180, .98)
        + range(12, i => at(280, 184, i * 30, 1, ln('M0,-6 V-20', GD, 4) + dot(0, -22, 4.5, G, 2.5, K))) + dot(280, 184, 9, G, 4, K)
        // the stem
        + p(STEM, G, 8, K) + clip('sd90s', STEM, p('M80,26 C120,52 146,50 156,60 C164,170 164,310 150,404 C142,434 116,448 80,456 Z', GL) + p('M230,40 H200 C190,170 190,310 204,404 C214,436 240,448 280,456 L230,476 H160 V462 C190,462 206,452 196,420 Z', GD))
        + p('M173,92 L190,122 L173,152 L156,122 Z M173,212 L190,242 L173,272 L156,242 Z M173,332 L190,362 L173,392 L156,362 Z', K) + p('M173,106 L181,122 L173,138 L165,122 Z M173,226 L181,242 L173,258 L165,242 Z M173,346 L181,362 L173,378 L165,362 Z', O)
        + [170, 194, 290, 314].map(y => dot(173, y, 7, K)).join('') + ln('M118,452 H232', K, 6) + ln('M126,62 H204', K, 6); } };

  // ---------- Atlanta: the gas lamp with a hole in it ----------
  out['atlanta_braves_alt_1990.png'] = { colors: ['#002D59', '#D0043C'],
    about: 'A street lamp with a hole in it. Atlanta put up its first gas lamps in the middle of the 1850s. In August 1864, while Union guns were shelling the city, a shell struck one of them downtown and killed Solomon Luckie, who was standing nearby. He was one of the few free Black people in Atlanta and ran a barbershop and bathhouse at the Atlanta Hotel. The city burned that autumn, but the lamp was still there, damage and all, in Underground Atlanta, the old streets below the viaducts, when the district reopened in June 1989. The club has had fire in its badges since 1871. In this patch, for once, it is keeping a light on.',
    svg: () => { const N = '#002D59', NL = '#2F6AA3', NM = '#114478', K = '#001730', R = '#D0043C', RL = '#F04A5E', RD = '#8E0029', W = '#FFFFFF', Y = '#FFC94A', YL = '#FFF0B8', O = '#F5822A';
      const HEAD = 'M150,122 L350,122 L308,296 H192 Z', ROOF = 'M130,122 C150,104 176,84 196,58 H304 C324,84 350,104 370,122 Z', CAP = 'M206,58 V42 H222 C224,24 236,16 242,12 C240,0 260,0 258,12 C264,16 276,24 278,42 H294 V58 Z';
      const NECK = 'M182,296 H318 V314 C290,320 276,332 272,350 H228 C224,332 210,320 182,314 Z', SIGN = 'M88,350 H412 V412 H88 Z', POST = 'M226,412 H274 L280,452 H220 Z', BASE = 'M198,452 H302 V470 L318,560 H334 V584 H166 V560 H182 L198,470 Z';
      const back = (c, w) => range(16, i => at(250, 206, i * 22.5, 1, p('M-22,-150 L0,-218 L22,-150 Z', c, w, c))) + dot(250, 206, 164, c, w, c);
      const all = [HEAD, ROOF, CAP, NECK, SIGN, POST, BASE], hole = 'M232,520 L226,506 L238,500 L242,488 L256,494 L270,490 L272,504 L282,514 L272,526 L268,540 L252,534 L238,540 Z';
      const sil = (c, w) => back(c, w) + all.map(d => p(d, c, w, c)).join('');
      return box(-2, -34, 504, 642) + sil(K, 46) + sil(W, 32) + sil(K, 16)
        + back(R, 2) + range(16, i => at(250, 206, i * 22.5, 1, p('M0,-150 V-212 L20,-150 Z', RD))) + dot(250, 206, 162, R) + dot(250, 206, 146, RL) + dot(250, 206, 122, O)
        // roof
        + p(CAP, NM, 6, K) + p('M214,46 H238 V56 H214 Z M236,22 h8 v18 h-8 Z', NL) + p(ROOF, NM, 7, K) + clip('atl90r', ROOF, p('M120,130 C150,104 180,84 200,50 H226 C214,84 196,104 184,130 Z', NL) + p('M380,130 C350,104 320,84 300,50 H280 C290,84 306,104 316,130 Z', N))
        + ln('M196,60 H304', K, 6)
        // glass and flame
        + p(HEAD, Y, 8, K) + clip('atl90h', HEAD, p('M190,110 H310 L286,300 H214 Z', YL) + p('M140,110 H168 L206,300 H186 Z', W))
        + p('M250,140 C262,168 296,188 292,232 C290,262 272,280 250,280 C228,280 210,262 208,234 C206,212 222,206 226,186 C234,190 238,196 240,202 C250,184 254,164 250,140 Z', R, 6, K) + p('M252,190 C260,208 276,218 274,242 C272,260 262,270 250,270 C238,270 226,260 226,242 C226,230 234,224 238,214 C244,218 246,222 246,226 C252,216 254,204 252,190 Z', O) + p('M250,232 C258,242 262,248 260,256 C258,264 254,268 250,268 C244,268 240,264 240,256 C240,248 246,242 250,232 Z', W)
        + ln('M190,124 L216,294 M310,124 L284,294', K, 9) + ln('M150,122 L192,296 M350,122 L308,296', K, 13) + ln('M151,128 L191,292', NL, 5) + p('M126,112 H374 V132 H126 Z', NM, 6, K) + ln('M136,118 H364', NL, 4)
        // collar, street sign, post
        + p(NECK, NM, 7, K) + p('M192,302 H226 C236,320 240,334 242,346 H234 C228,326 214,316 192,310 Z', NL) + p(POST, NM, 7, K) + p('M232,416 H246 V448 H228 Z', NL)
        + p(BASE, NM, 7, K) + clip('atl90b', BASE, p('M180,456 H226 L212,590 H160 V560 Z', NL) + p('M290,456 H340 V590 H308 Z', N) + ln('M190,472 H312 M176,560 H326', K, 6))
        + p(hole, K, 7, K) + ln('M224,502 L214,490 M284,512 L296,518 M240,542 L232,552 M270,488 L276,478', K, 5) + ln('M232,522 L240,538 L252,533 L267,539 L272,525', NL, 5)
        + p(SIGN, W, 7, K) + p('M98,360 H402 V402 H98 Z', N) + text(250, 394, 37, W, EXTRA, 'ATLANTA', fit(276)); } };

  // ---------- Auckland: the hatchling ----------
  out['auckland_tuatara_alt_1990.png'] = { colors: ['#FFC001', '#171775'],
    about: 'A cap insignia with a new arrival. Tuatara are the slowest of all reptiles at having young: from mating to hatching takes more than a year, and the eggs lie buried in the ground for most of it. The pale spot on top of this one\'s head is its third eye, which every tuatara has. It shows only in the very young, and after a few months the scales grow over it. By the time Europeans settled in New Zealand there were none left on the main islands, only on small islands offshore. A real egg has a soft shell, like parchment; the hard one here is the artist\'s idea.',
    svg: () => { const K = '#0D0D4A', N = '#171775', G = '#FFC001', GL = '#FFE27A', GD = '#D18E00', C = '#FFF6DC', V = '#7D9B45', VL = '#A9C46C', VD = '#4F6B2C', W = '#FFFFFF';
      const EGG = 'M76,300 L112,274 L140,306 L176,270 L212,312 L252,276 L290,314 L330,272 L362,304 L394,276 L424,302 C430,412 354,490 250,490 C146,490 70,412 76,300 Z';
      const HEAD = 'M150,330 C130,250 136,150 196,104 C240,72 300,76 340,108 C372,130 420,142 440,168 C452,188 444,212 424,220 C396,232 352,232 330,244 C322,270 330,300 340,340 Z';
      const sp = [[150, 262, -82, 1], [141, 222, -78, 1.05], [144, 182, -66, 1.1], [158, 146, -52, 1.1], [184, 114, -36, 1], [216, 92, -18, .8]];
      const SP = 'M-20,8 L0,-44 L20,8 Z';
      const PAW = 'M300,300 C310,276 340,268 362,278 L396,286 C406,290 402,300 392,300 L408,310 C414,318 404,324 396,320 L402,334 C402,344 390,344 384,336 L380,346 C372,352 364,344 364,336 C346,344 316,338 300,326 Z';
      const PAW2 = 'M176,318 C160,296 132,288 114,300 L96,316 C90,326 98,332 108,326 L98,342 C98,352 108,354 116,344 L116,358 C120,366 130,362 132,352 L142,360 C150,362 154,354 150,346 C162,344 174,334 176,318 Z';
      const lay = (c, w) => p(EGG, c, w, c) + p(HEAD, c, w, c) + sp.map(([x, y, a, s]) => at(x, y, a, s, p(SP, c, w, c))).join('') + p(PAW, c, w, c) + p(PAW2, c, w, c);
      const sc = (x, y, r = 7) => dot(x, y, r, VL);
      return box(24, 30, 452, 484) + lay(K, 46) + lay(W, 32) + lay(K, 16)
        + p('M80,300 C120,260 380,260 420,300 L420,340 H80 Z', N)
        + sp.map(([x, y, a, s]) => at(x, y, a, s, p(SP, G, 7, K) + p('M0,-40 L18,8 H4 Z', GD))).join('')
        + p(HEAD, V, 8, K) + clip('akl90h', HEAD, p('M150,340 C126,250 134,150 196,104 C226,82 260,78 290,82 C220,100 186,150 184,220 C182,270 190,310 196,340 Z', VD) + p('M240,92 C290,76 330,100 350,120 C390,136 420,146 436,166 C400,160 360,156 330,138 C300,122 270,108 240,92 Z', VL)
          + p('M446,196 C410,216 350,212 316,226 C280,240 262,280 262,340 H350 L330,250 C370,232 420,240 450,214 Z', C) + ln('M282,262 C296,268 310,268 324,260 M272,290 C292,298 314,298 332,290', VL, 5))
        + sc(214, 150) + sc(200, 184, 9) + sc(226, 206, 7) + sc(206, 232, 8) + sc(236, 250, 6) + sc(216, 278, 8) + sc(232, 124, 6) + sc(244, 172, 5) + sc(382, 172, 5) + sc(364, 184, 4)
        // mouth, nostril, eye, third eye
        + ln('M440,190 C408,208 356,202 316,214 C300,220 292,228 288,236', K, 7) + el(420, 168, 6, 4, K)
        + dot(312, 164, 38, K) + dot(312, 164, 31, G) + p('M283,174 A31,31 0 0 0 341,174 C326,184 300,184 283,174 Z', GD) + el(314, 164, 9, 25, K) + dot(304, 151, 8, W) + ln('M270,146 C284,120 326,112 350,138', K, 9)
        + el(262, 101, 17, 9, K) + el(262, 100, 11, 5, GL)
        // the shell
        + p(EGG, G, 8, K) + clip('akl90e', EGG, p('M70,250 H170 C130,350 160,450 250,496 H60 Z', GL) + p('M436,250 C440,400 370,470 220,484 L250,510 H450 Z', GD) + el(118, 380, 11, 30, C) + dot(134, 428, 8, C)
          + [[214, 372], [262, 420], [306, 366], [350, 412], [204, 440], [300, 456], [244, 340]].map(([x, y], i) => el(x, y, i % 2 ? 6 : 9, i % 2 ? 4 : 6, i % 3 ? '#E9A800' : GD)).join(''))
        + ln('M212,312 L222,340 L208,362 L220,384 M362,304 L352,330 L366,352 M140,306 L148,326', K, 6) + ln('M82,308 L112,284 L140,316 M150,308 L176,281 L206,316', C, 5)
        // hands over the edge
        + p(PAW, V, 7, K) + p('M308,300 C318,284 340,276 360,286 L386,292 C366,298 330,292 308,308 Z', VL) + p(PAW2, V, 7, K) + p('M166,312 C152,300 134,296 120,306 C134,304 150,310 160,322 Z', VL); } };

  // ---------- Buffalo: the carousel bison ----------
  out['buffalo_bisons_alt_1990.png'] = { colors: ['#1D4F91', '#F2A900'],
    about: 'A bison off a merry-go-round, for the sleeve. North Tonawanda, a few miles down the Niagara River, made carousels: the Herschell-Spillman company was the biggest maker in the United States in the early 1900s, and it carved goats, storks, zebras and even a frog to ride on as well as horses. The factory of the Allan Herschell Company, founded there in 1915, has been a museum since the 1980s, with a hand-carved carousel of 1916 that still runs. This animal is the club\'s own, made up for the patch, with a blue saddle blanket, a red seat and gold hooves.',
    svg: () => { const B = '#1D4F91', BL = '#5C93D6', BD = '#0F2F5E', K = '#0A1B38', G = '#F2A900', GL = '#FFDD7A', GD = '#B87400', M = '#8A5630', ML = '#B57B48', MD = '#5F3719', H = '#3E2412', HL = '#6E4524', W = '#FFFFFF', C = '#FFF1D2', R = '#C9302C';
      const BODY = 'M160,170 C176,104 226,78 272,98 C312,116 344,150 392,152 C430,154 456,178 456,214 C456,250 440,276 420,292 C384,306 330,300 292,312 C250,328 196,330 168,300 C140,268 146,214 160,170 Z';
      const MANE = 'M206,104 C160,90 116,116 96,150 C70,168 52,202 54,238 C40,262 48,290 62,304 C62,324 74,338 84,346 L92,382 L108,356 L122,384 L134,350 L152,372 L160,342 L182,366 L190,336 L214,354 L218,322 L242,330 C262,280 266,170 250,120 Z';
      const HORN = 'M128,164 C98,168 78,150 84,116 C88,102 96,96 100,94 C98,118 108,132 134,132 Z';
      const FL1 = 'M176,300 C150,326 126,350 104,384 C90,396 82,410 92,420 L122,440 C134,442 140,430 134,420 L140,402 C168,386 206,362 224,322 Z';
      const FL2 = 'M206,310 C204,346 206,372 220,398 L196,430 C186,444 190,456 202,458 L230,456 C240,452 240,442 238,434 L264,400 C254,370 258,340 268,314 Z';
      const RL1 = 'M378,286 C388,316 410,336 436,346 L460,392 C462,408 470,416 482,412 L506,398 C512,388 506,380 494,380 L472,328 C452,306 454,276 456,234 Z';
      const RL2 = 'M344,290 C346,324 362,350 386,366 L396,414 C392,428 398,438 410,438 L438,434 C446,428 442,418 430,414 L420,352 C404,332 402,306 408,280 Z';
      const TAIL = 'M446,186 C478,176 496,150 492,116 L510,92 L520,120 C528,166 500,212 454,216 Z';
      const POLE = 'M268,-14 H296 V506 H268 Z', all = [BODY, MANE, HORN, FL1, FL2, RL1, RL2, TAIL, POLE, disc(282, -28, 24), disc(282, 520, 24)];
      const SAD = 'M222,92 C258,82 314,112 356,142 C364,190 356,240 344,274 C304,288 262,286 232,272 C240,210 238,150 222,92 Z';
      const pole = p(POLE, G, 7, K) + clip('buf90p', POLE, range(20, i => p(`M262,${10 + i * 28} L302,${-18 + i * 28} V${-4 + i * 28} L262,${24 + i * 28} Z`, GD)) + p('M271,-20 H277 V510 H271 Z', GL)) + ln('M268,-14 V506 M296,-14 V506', K, 7);
      const fr = (x, y) => p(`M${x - 9},${y} L${x},${y + 24} L${x + 9},${y} Z`, G, 4, K);
      return box(16, -74, 532, 640) + outline(all, [[K, 46], [W, 32], [K, 16]])
        + p(TAIL, M, 7, K) + p('M492,118 L510,94 L519,122 C520,136 516,146 510,150 L502,140 L494,146 Z', H, 5, K)
        + clip('buf90q', 'M250,-60 H320 V140 H250 Z M250,290 H320 V560 H250 Z', pole)
        + p(FL2, MD, 7, K) + p('M197,430 L238,434 C240,444 240,452 230,456 L202,458 C190,456 186,444 197,430 Z', G, 6, K) + p(RL2, MD, 7, K) + p('M396,414 L430,414 C442,418 446,428 438,434 L410,438 C398,438 392,428 396,414 Z', G, 6, K)
        + p(BODY, M, 8, K) + clip('buf90b', BODY, p('M270,90 C330,130 400,140 470,180 V206 C400,170 330,170 260,120 Z', ML) + p('M150,300 C250,330 330,280 440,270 L430,320 H160 Z', MD) + ln('M388,190 C404,206 410,226 406,248 M424,196 l10,10 M416,232 l12,4', MD, 5))
        + p(RL1, M, 7, K) + p('M400,290 C410,310 430,326 448,336 L466,376 L474,372 L456,328 C436,312 424,296 420,276 Z', ML) + p('M460,392 L494,380 C506,380 512,388 506,398 L482,412 C470,416 462,408 460,392 Z', G, 6, K)
        // saddle and blanket
        + p(SAD, B, 8, K) + clip('buf90s', SAD, p('M216,86 H258 C268,150 268,220 258,290 H226 C240,220 236,150 216,86 Z', BL) + p('M330,120 H370 V290 H318 C334,240 338,180 330,120 Z', BD)) + ln('M236,264 C270,276 306,276 336,264 C348,226 352,190 346,154', G, 8)
        + [246, 270, 296, 322].map((x, i) => fr(x, [277, 282, 283, 279][i])).join('')
        + p('M226,96 C236,66 262,72 268,92 C290,104 316,112 336,122 C350,108 370,118 362,140 C356,162 336,164 318,158 C286,150 250,136 232,126 C222,118 222,106 226,96 Z', R, 7, K) + p('M236,98 C242,82 254,84 258,98 C284,112 312,122 334,132 L332,138 C300,132 262,120 240,108 Z', '#EE6A5A')
        + p('M300,192 l8,18 l20,2 l-15,13 l5,20 l-18,-11 l-18,11 l5,-20 l-15,-13 l20,-2 Z', G, 5, K)
        // head and mane
        + p(FL1, M, 7, K) + p('M170,316 C148,338 128,360 114,384 L124,390 C142,364 166,346 186,326 Z', ML) + p('M104,384 L140,402 L134,420 C140,430 134,442 122,440 L92,420 C82,410 90,396 104,384 Z', G, 6, K)
        + p(MANE, H, 8, K) + ln('M196,120 C170,120 152,134 144,150 M226,130 C206,136 192,152 188,172 M236,176 C216,184 206,200 206,218 M238,224 C220,234 212,248 212,264 M234,274 C218,282 212,294 212,308 M184,196 C172,206 166,220 168,234 M186,252 C176,262 172,276 174,290 M196,310 C190,318 188,326 190,332', HL, 8) + ln('M108,340 L108,352 M134,328 L136,344 M160,318 L164,332', HL, 7)
        + p('M110,186 C126,196 134,216 130,238 C126,266 112,290 96,300 C82,308 66,304 62,290 C58,276 62,262 66,250 C66,222 78,192 110,186 Z', M, 6, K) + p('M106,192 C86,200 76,222 76,248 L88,244 C90,222 96,206 112,196 Z', ML) + p('M62,290 C60,276 64,266 72,262 C86,262 98,272 98,298 C84,308 66,304 62,290 Z', H, 5, K) + el(74, 280, 5, 7, K)
        + el(104, 226, 13, 14, K) + el(103, 226, 9, 10, W) + dot(100, 227, 6, K) + ln('M88,210 L120,214', K, 8)
        + p(HORN, C, 7, K) + p('M128,158 C104,160 88,146 90,118 C96,142 110,146 132,146 Z', '#D9BE8C') + p('M120,128 h16 v40 h-16 Z', G, 5, K)
        // bridle and rein
        + ln('M70,254 C86,250 108,256 122,268', K, 15) + ln('M70,254 C86,250 108,256 122,268', G, 7) + ln('M126,262 C140,232 146,200 138,172', K, 15) + ln('M126,262 C140,232 146,200 138,172', R, 7)
        + ln('M130,270 C170,290 206,230 230,140', K, 14) + ln('M130,270 C170,290 206,230 230,140', R, 6) + dot(125, 266, 11, G, 5, K)
        // the pole
        + clip('buf90r', 'M250,-60 H320 V106 L262,88 Z', pole)
        + dot(282, -28, 23, G, 7, K) + dot(275, -36, 7, GL) + dot(282, 520, 23, G, 7, K) + dot(275, 512, 7, GL); } };

  return out;
};
