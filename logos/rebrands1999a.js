// 1999: Torreón, Nashville, Charlotte and Minnesota redrawn (a desert tortoise with the name on the plates of its shell, a
// hound baying the word, a helm that wears the Queen's flower, two walleyes in a ring). `data-edge` marks what the renderer
// trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const mirror = s => `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const both = s => s + mirror(s);
  const P = q => q.map(n1).join(',');
  const poly = q => 'M' + q.map(P).join(' L') + ' Z';
  // A smooth curve through points (Catmull-Rom), closed unless `open`.
  const curve = (q, open) => { const n = q.length, at = i => open ? q[Math.max(0, Math.min(n - 1, i))] : q[(i + n) % n]; let d = 'M' + P(q[0]); for (let i = 0; i < (open ? n - 1 : n); i++) { const [a, b, c, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)]; d += ` C${P([b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6])} ${P([c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6])} ${P(c)}`; } return d + (open ? '' : ' Z'); };
  const rad = a => a * Math.PI / 180;

  // ---------- Torreón: the tortoise of the Bolsón ----------
  out['torreón_algodoneros_1999.png'] = { colors: ['#FFC001', '#155918'],
    about: 'Torreón is the largest city in the Bolsón de Mapimí, a desert basin whose rivers never reach the sea. The basin has its own tortoise, the biggest in North America, which lives nowhere else and digs its burrow in the hard ground. Science gave it a name only in 1959, Gopherus flavomarginatus, for the yellow edge of its shell. The 1999 crest is that shell, seen from the front: green, edged in yellow, which happen to be the club\'s colors, with eleven plates in the arch and one letter of Algodoneros on each. The tortoise is eating the cotton. It is endangered, and a reserve at Mapimí has looked after it since the 1970s.',
    svg: () => { const G = '#155918', GL = '#2F8A34', GH = '#6DBB4E', GD = '#0B3810', K = '#08210B', Y = '#FFC001', YL = '#FFDD6B', YD = '#C98A00', W = '#FFFFFF', C = '#F4F0E2', CD = '#CFC7AD', S = '#8DAE4C', SL = '#BBD377', SD = '#587A2A', B = '#8A5A2A', BD = '#5C3815';
      const cx = 250, cy = 316, at = (a, r) => [cx + r * Math.cos(rad(a)), cy + r * Math.sin(rad(a))];
      const A0 = 171, A1 = 369, N = 11, st = (A1 - A0) / N, R1 = 224, R2 = 142;
      const DOME = 'M18,330 C6,150 110,20 250,20 C390,20 494,150 482,330 Z';
      // the yellow plates, each a little pointed at its outer edge
      const plate = i => { const a = A0 + i * st, b = a + st, m = a + st / 2; return `M${P(at(a, R2))} L${P(at(a, R1 - 3))} Q${P(at(a + 3, R1 + 7))} ${P(at(m, R1 + 9))} Q${P(at(b - 3, R1 + 7))} ${P(at(b, R1 - 3))} L${P(at(b, R2))} A${R2},${R2} 0 0 0 ${P(at(a, R2))} Z`; };
      const sector = (a, b, r1, r2) => `M${P(at(a, r1))} A${r1},${r1} 0 0 1 ${P(at(b, r1))} L${P(at(b, r2))} A${r2},${r2} 0 0 0 ${P(at(a, r2))} Z`;
      const plates = range(N, i => { const a = A0 + i * st, m = a + st / 2, [x, y] = at(m, (R1 + R2) / 2 + 2); return p(plate(i), Y, 7, K) + p(sector(a + 1.4, a + st - 1.4, R1 - 1, R1 - 11), YL) + p(sector(a + 1.4, a + st - 1.4, R2 + 13, R2 + 4), YD)
        + `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(m + 90)})"><text y="19" font-family="Showcard Gothic, DejaVu Sans, sans-serif" font-size="55" fill="${G}" text-anchor="middle"${halo(YL, 5)}>${'ALGODONEROS'[i]}</text></g>`; });
      // shell scutes with their growth rings
      const ringed = q => { const m = [q.reduce((s, v) => s + v[0], 0) / q.length, q.reduce((s, v) => s + v[1], 0) / q.length + 8], sc = k => poly(q.map(v => [m[0] + (v[0] - m[0]) * k, m[1] + (v[1] - m[1]) * k])); return p(sc(1), G, 7, K) + p(sc(.84), GL) + p(sc(.62), G) + p(sc(.44), GL) + p(sc(.24), GH); };
      const shell = ringed([[196, 10], [304, 10], [322, 92], [178, 92]]) + both(ringed([[190, 14], [172, 100], [84, 168], [40, 110], [110, 30]]) + ringed([[34, 118], [80, 174], [26, 280], [-10, 260]]));
      const HEAD = 'M250,196 C296,194 330,214 338,250 C344,280 334,304 318,322 C302,344 276,352 250,352 C224,352 198,344 182,322 C166,304 156,280 162,250 C170,214 204,194 250,196 Z';
      const LEG = 'M150,318 C100,322 52,350 36,396 C28,424 30,448 40,466 C70,484 128,484 158,466 C160,440 168,420 190,404 L200,340 Z';
      const claw = (x, y, a, s = 1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">` + p('M-12,-8 C-13,10 -8,26 0,36 C8,26 13,10 12,-8 Z', C, 6, K) + p('M2,-8 H9 C10,8 7,20 1,28 Z', CD) + '</g>';
      const scale = (x, y, s, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">` + p('M-13,-8 L0,-14 L13,-8 L11,8 L0,16 L-11,8 Z', SD, 4.5, K) + p('M-9,-6 L0,-10 L9,-6 L0,2 Z', SL) + '</g>';
      const legs = both(p(LEG, S, 9, K) + clip('tlg', LEG, p('M200,330 C150,360 130,420 150,490 H210 Z', SD) + ln('M54,392 C66,362 96,342 130,334', SL, 12)
        + [[70, 398, 1.15, -10], [102, 372, 1.1, -20], [104, 412, 1.25, -5], [62, 434, 1.05, 0], [138, 392, 1, -10], [96, 448, 1.05, 0], [134, 436, 1, 4], [136, 352, .9, -20], [44, 456, .8, 0]].map(q => scale(...q)).join('')) + p(LEG, 'none', 8, K) + [[52, 466, 10], [82, 474, 4], [113, 475, -3], [142, 468, -10]].map(q => claw(...q)).join(''));
      const GUL = 'M146,384 H354 L342,440 L286,452 L250,474 L214,452 L158,440 Z';
      const boll = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">` + p('M-46,14 C-54,-6 -34,-18 -22,-12 C-20,-34 20,-34 22,-12 C34,-18 54,-6 46,14 C44,34 20,40 0,34 C-20,40 -44,34 -46,14 Z', W, 8, K) + p('M-40,16 C-38,30 -18,34 0,28 C18,34 38,30 40,16 C28,24 14,22 0,16 C-14,22 -28,24 -40,16 Z', CD) + ln('M-20,-10 C-12,-4 -10,4 -12,12 M20,-10 C12,-4 10,4 12,12', CD, 5) + p('M-30,30 C-20,38 -8,36 0,28 C8,36 20,38 30,30 C24,50 10,58 0,60 C-10,58 -24,50 -30,30 Z', B, 7, K) + p('M0,34 C6,40 14,42 22,38 C16,48 8,54 0,55 Z', BD) + '</g>';
      const sil = (c, w) => p(DOME, c, w, c) + range(N, i => p(plate(i), c, w, c)) + both(p(LEG, c, w, c) + [[52, 482], [82, 490], [113, 491], [142, 484]].map(q => dot(...q, 15, c, w, c)).join('')) + p(GUL, c, w, c);
      return box(-26, -12, 552, 552)
        + sil(K, 38) + sil(W, 25) + sil(K, 11)
        + clip('tdm', DOME, shell + ln('M34,214 C54,110 140,38 250,36', GH, 7, ' opacity=".55"')) + p(DOME, 'none', 8, K)
        + p('M140,300 C150,220 200,186 250,186 C300,186 350,220 360,300 L350,390 H150 Z', K)
        + plates
        // neck folds and the front of the belly shell
        + p('M180,300 H320 L336,400 H164 Z', SD, 8, K) + ln('M178,362 C210,378 290,378 322,362', S, 9)
        + legs + p(GUL, Y, 8, K) + p('M160,392 H340 L338,402 H162 Z', YL) + p('M166,430 L216,441 L250,461 L284,441 L334,430 L336,424 H164 Z', YD)
        + `<text x="250" y="432" font-family="Showcard Gothic, DejaVu Sans, sans-serif" font-size="37" fill="${G}" text-anchor="middle" textLength="156" lengthAdjust="spacingAndGlyphs"${halo(YL, 5)}>TORREÓN</text>`
        // head
        + p(HEAD, S, 9, K) + clip('thd', HEAD, p('M250,190 C300,190 344,216 344,262 C344,310 310,356 250,356 C300,330 312,290 300,250 C292,222 276,204 250,190 Z', SD, 0, 'none', ' opacity=".55"') + p('M250,196 C220,196 186,206 170,236 C196,214 224,212 250,212 C276,212 300,214 326,232 C312,206 280,196 250,196 Z', SL)
          + [[250, 222, 1.15], [222, 218, .9], [278, 218, .9], [236, 244, .8], [264, 244, .8], [196, 226, .75], [304, 226, .75], [250, 264, .7]].map(q => scale(...q)).join('')
          + both(scale(176, 292, .7) + scale(186, 314, .7)))
        + p(HEAD, 'none', 8, K)
        + both(p('M166,248 C184,238 210,244 228,266 C224,284 208,292 194,288 C178,282 168,266 166,248 Z', K) + p('M180,257 C194,250 210,256 220,268 C214,280 204,284 195,281 C186,276 181,267 180,257 Z', Y) + dot(203, 267, 8, K) + dot(206, 264, 2.6, W) + p('M160,250 C180,230 214,236 236,264 C214,254 188,250 160,250 Z', SL, 5, K))
        // beak and cotton
        + p('M250,270 C270,270 292,284 300,306 C304,318 296,326 284,326 C274,326 266,328 262,336 L250,350 L238,336 C234,328 226,326 216,326 C204,326 196,318 200,306 C208,284 230,270 250,270 Z', '#CDB768', 7, K) + p('M250,274 C268,274 288,288 295,306 C298,316 292,320 282,320 C270,320 262,324 258,332 L250,342 Z', '#8F7A34') + ln('M214,302 C222,290 232,284 242,282', '#F3E7B4', 7) + both(p('M238,292 l7,-3 l-1,8 Z', K, 3, K)) + both(ln('M200,318 C190,322 182,318 176,310', K, 6))
        + boll(250, 350, .74); } };

  // ---------- Nashville: the hound ----------
  out['nashville_sounds_1999.png'] = { colors: ['#DD052B', '#19235F'],
    about: 'DeFord Bailey, who played the harmonica on the Grand Ole Opry, is counted as the first musician to record in Nashville, in 1928. One of the pieces he was known for was Fox Chase, which he learned from his grandfather, and he said that he had copied everything he heard: hens, foxes, trains, hounds. The 1999 crest gives the hound his turn. He is a bluetick, a coonhound with a white coat ticked all over in blue, head back, and what comes out of him is the name of the club.',
    svg: () => { const R = '#DD052B', RL = '#F4566A', RD = '#98001F', N = '#19235F', NL = '#3C4FA6', NH = '#7F90DB', ND = '#0E1540', K = '#0A0E2A', W = '#FFFFFF', C = '#F3F1EA', CD = '#C3C8DC', T = '#D88B46';
      const mx = 196, my = 226, at = (a, r) => [mx + r * Math.cos(rad(a)), my + r * Math.sin(rad(a))];
      const fan = (r1, r2, a, b) => `M${P(at(a, r1))} A${r1},${r1} 0 ${b - a > 180 ? 1 : 0} 1 ${P(at(b, r1))} L${P(at(b, r2))} A${r2},${r2} 0 ${b - a > 180 ? 1 : 0} 0 ${P(at(a, r2))} Z`;
      const a0 = -188, a1 = 2, BAND = fan(232, 116, a0, a1);
      const letters = (f, w, s, dy = 0) => [...'SOUNDS'].map((c, i) => { const a = -171.5 + i * 31.4, [x, y] = at(a, 174); return `<g transform="translate(${n1(x)} ${n1(y + dy)}) rotate(${n1(a + 90)}) scale(1.1 1)"><text y="40" font-family="Bernard MT Condensed, DejaVu Serif, serif" font-size="112" fill="${f}" text-anchor="middle"${w ? halo(s, w) : ''}>${c}</text></g>`; }).join('');
      // the hound: head back, facing up and left
      const BODY = 'M206,300 C196,340 176,380 158,420 C142,456 132,474 126,500 C180,524 226,546 272,560 C322,546 372,524 422,500 C420,468 408,430 388,394 C376,364 366,336 348,308 C320,292 240,280 206,300 Z';
      const JAW = 'M150,214 C140,222 140,238 150,250 C166,276 184,296 200,318 C216,336 244,330 252,312 L246,268 C222,262 196,246 178,222 C170,210 158,206 150,214 Z';
      const HEAD = 'M208,158 C222,146 240,150 246,164 C258,192 276,216 300,234 C332,250 354,276 358,310 C360,340 340,358 312,358 C284,360 256,350 246,330 C240,312 244,300 238,288 C224,282 212,268 210,250 C208,226 212,202 206,186 C202,176 202,166 208,158 Z';
      const EAR = 'M322,274 C350,270 372,290 380,324 C390,366 388,384 370,410 C358,424 342,422 332,410 C314,390 300,370 296,344 C292,312 298,282 322,274 Z';
      const tick = q => q.map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${n1(r)}" ry="${n1(r * .72)}" fill="${N}" transform="rotate(${(x * 7 + y * 3) % 90 - 45} ${x} ${y})"/>`).join('');
      const seed = i => { const v = Math.sin(i * 91.7) * 4375.5; return v - Math.floor(v); };
      const ticks = tick(Array.from({ length: 95 }, (_, i) => [Math.round(130 + seed(i) * 280), Math.round(312 + seed(i + 200) * 200), 3.2 + seed(i + 400) * 5]));
      const COL = 'M164,404 C216,440 326,440 392,398 L414,452 C338,502 204,500 139,461 Z';
      const JR = q => `<g transform="rotate(-17 236 300)">${q}</g>`;
      const sil = (c, w) => [BAND, BODY, HEAD, EAR].map(d => p(d, c, w, c)).join('') + JR(p(JAW, c, w, c)) + p(fan(118, 1, -176, 2), c, w, c);
      return box(-62, -32, 526, 612)
        + sil(K, 38) + sil(W, 25) + sil(K, 11)
        // the sound
        + p(fan(118, 1, -176, 2), W) + p(BAND, R, 9, K) + clip('nbd', BAND, p(fan(232, 214, a0, a1), RL) + p(fan(136, 110, a0, a1), RD)) + p(BAND, 'none', 8, K)
        + ln(`M${P(at(-172, 92))} A92,92 0 0 1 ${P(at(-28, 92))}`, N, 11) + ln(`M${P(at(-166, 68))} A68,68 0 0 1 ${P(at(-42, 68))}`, R, 9)
        + letters(K, 20, K, 4) + letters(C, 0)
        // the hound
        + p(BODY, C, 9, K) + clip('nby', BODY, p('M348,300 C366,400 330,490 330,580 H440 V300 Z', CD) + p('M206,300 C230,330 262,356 330,366 L300,410 C250,400 210,380 184,366 Z', CD) + ticks) + p(BODY, 'none', 8, K)
        + p(COL, R, 8, K) + p('M172,414 C220,444 324,444 390,408 L393,416 C324,454 218,454 169,422 Z', RL) + `<path id="ncl" d="M146,446 C206,488 342,486 412,434" fill="none"/><text font-family="Bernard MT Condensed, DejaVu Serif, serif" font-size="37" fill="${W}" text-anchor="middle"${halo(K, 6)}><textPath href="#ncl" startOffset="46%" textLength="214" lengthAdjust="spacingAndGlyphs">NASHVILLE</textPath></text>`
        + p('M166,254 C190,272 222,292 246,300 L246,262 L210,214 L206,240 Z', RD, 7, K)
        + JR(p(JAW, C, 8, K) + clip('njw', JAW, p('M150,250 C170,276 190,306 206,330 H250 V310 C220,300 190,280 164,244 Z', CD) + tick([[176, 262, 4], [192, 280, 5], [208, 296, 4], [214, 312, 5], [186, 246, 3.5], [226, 288, 4]]))
        + p('M170,226 C186,236 204,246 214,262 C222,272 230,276 238,276 C232,262 224,254 212,244 C200,232 186,220 176,216 C168,216 166,222 170,226 Z', RL, 5, K) + p('M154,216 l6,-20 l12,18 Z', W, 5, K))
        + p(HEAD, N, 9, K) + clip('nhd', HEAD, p('M200,150 L252,150 C260,190 276,216 300,234 L270,262 C250,256 236,262 238,290 L200,290 Z', C) + p('M206,230 C212,260 222,280 240,292 L252,262 C236,262 222,248 216,226 Z', T) + p('M246,164 C258,192 276,216 300,234 C332,250 354,276 358,310 L346,306 C336,276 316,258 288,246 C264,226 248,196 236,172 Z', NL) + tick([[226, 196, 4], [238, 212, 4], [228, 222, 3.5], [246, 232, 4], [236, 240, 3.5], [254, 246, 4], [240, 192, 3]]) + p('M246,330 C262,350 290,356 320,352 V370 H240 Z', ND)) + p(HEAD, 'none', 8, K)
        + p('M205,160 C214,142 242,144 248,164 C250,178 236,186 222,184 C208,182 200,172 205,160 Z', K) + ln('M216,160 C222,154 230,154 236,158', NH, 5)
        + p('M212,200 l-13,14 l14,10 Z', W, 4.5, K)
        + p('M262,250 C268,236 286,234 296,244 C292,254 274,258 262,250 Z', T, 5, K) + ln('M258,272 C268,284 284,284 296,268', C, 6) + p('M256,300 C274,314 280,330 278,346 C264,344 250,338 246,328 C242,316 246,306 256,300 Z', T)
        + p(EAR, N, 9, K) + clip('ner', EAR, p('M322,274 C306,300 308,360 344,450 L300,430 L280,280 Z', ND) + ln('M340,288 C362,310 372,350 368,398', NL, 14) + ln('M344,292 C360,312 366,334 366,358', NH, 5) + ln('M330,330 C332,370 342,404 352,428', ND, 6)) + p(EAR, 'none', 8, K); } };

  // ---------- Charlotte: the Queen's flower ----------
  out['charlotte_knights_1999.png'] = { colors: ['#00AFDB', '#C4CDE4'],
    about: 'Queen Charlotte, the wife of George III, gave her name to this city, and to a flower. She came from Mecklenburg-Strelitz in Germany. When the bird-of-paradise flower reached Kew Gardens from the Cape of Good Hope in 1773, Joseph Banks called it Strelitzia, and the species name, reginae, means of the queen. The 1999 knight wears it as the plume on his helm, orange sepals, blue tongues and the long pointed sheath they rise from. The club had shown a helm before, first in 1934, but never from the side.',
    svg: () => { const A = '#00AFDB', AL = '#6FDCF5', AD = '#0679A5', N = '#0B2D4F', K = '#061A30', V = '#C4CDE4', VL = '#EDF1FA', VD = '#8793B8', VX = '#5D6993', W = '#FFFFFF', O = '#F58A1F', OL = '#FFC163', OD = '#C4570A';
      const SK = 'M140,196 C146,134 196,96 256,100 C326,106 366,160 364,232 C364,276 354,316 340,350 L196,360 C160,320 136,260 140,196 Z';
      const VIS = 'M136,196 C176,184 222,186 262,206 C284,220 288,252 272,274 C240,300 190,318 140,322 C110,312 76,290 44,262 C68,240 106,214 136,196 Z';
      const BEV = 'M96,296 C110,320 130,346 158,368 L330,364 C338,330 330,290 300,262 C262,284 190,304 96,296 Z';
      const GOR = 'M132,352 C200,376 292,374 352,342 C384,372 432,392 480,404 L462,486 C420,508 330,530 250,552 C170,530 80,508 38,486 L20,404 C66,392 104,376 132,352 Z';
      const bx = 262, by = 118, leaf = (a, l, w, id, c, cl, cd, b = 0) => { const L = `M0,0 C${n1(l * .22)},${-w} ${n1(l * .62)},${n1(-w * .95 + b)} ${l},${b} C${n1(l * .66)},${n1(w * .75 + b)} ${n1(l * .24)},${n1(w * .7)} 0,0 Z`; return { L, a, g: `<g transform="translate(${bx} ${by}) rotate(${a})">` + p(L, c, 9, K) + clip(id, L, p(`M0,0 C${n1(l * .3)},${n1(w * .1)} ${n1(l * .66)},${n1(b * .7)} ${l},${b} L${l},${w * 2} H0 Z`, cd) + ln(`M${n1(l * .2)},${n1(-w * .42)} C${n1(l * .4)},${n1(-w * .72)} ${n1(l * .62)},${n1(-w * .5 + b * .5)} ${n1(l * .8)},${n1(-w * .16 + b * .8)}`, cl, 6)) + ln(`M${n1(l * .1)},0 C${n1(l * .4)},${n1(w * .06)} ${n1(l * .68)},${n1(b * .72)} ${n1(l * .93)},${b}`, K, 3.5) + p(L, 'none', 7, K) + '</g>' }; };
      const PL = [leaf(-114, 178, 31, 'cp1', O, OL, OD, -14), leaf(-38, 246, 35, 'cp5', O, OL, OD, 22), leaf(-91, 218, 34, 'cp2', O, OL, OD, -8), leaf(-64, 248, 37, 'cp3', O, OL, OD, 8), leaf(-78, 160, 21, 'cp6', A, AL, AD, 0), leaf(-51, 190, 22, 'cp7', A, AL, AD, 10)];
      const SH = 'M216,112 C250,92 300,92 344,106 C400,124 446,146 494,186 C440,178 396,176 350,172 C300,166 244,144 216,112 Z';
      const sil = (c, w) => PL.map(q => `<g transform="translate(${bx} ${by}) rotate(${q.a})">${p(q.L, c, w, c)}</g>`).join('') + [SK, VIS, BEV, GOR, SH].map(d => p(d, c, w, c)).join('');
      const riv = q => q.map(([x, y]) => dot(x, y, 6.5, VL, 4, K)).join('');
      return box(-8, -156, 536, 736)
        + sil(K, 38) + sil(W, 25) + sil(K, 11)
        + PL.map(q => q.g).join('')
        // bowl of the helm
        + p(SK, V, 9, K) + clip('csk', SK, p('M256,90 C300,150 316,240 300,370 H380 V90 Z', VD) + p('M330,110 C350,190 352,280 326,370 H390 V110 Z', VX) + ln('M170,170 C184,140 214,122 246,120', W, 13) + ln('M262,98 C300,150 312,220 306,290', K, 5)) + p(SK, 'none', 8, K)
        // the long sheath of the flower
        + p(SH, AD, 9, K) + clip('csh', SH, p('M216,104 C250,86 300,88 344,100 C400,118 446,142 494,186 C440,160 390,144 340,134 C296,126 250,124 216,112 Z', A) + ln('M250,108 C300,104 350,116 396,136', AL, 7)) + p(SH, 'none', 8, K)
        // chin piece
        + p(BEV, V, 9, K) + clip('cbv', BEV, p('M96,300 C160,316 250,300 310,262 L340,300 L250,330 C190,346 150,344 120,330 Z', VL) + p('M130,350 C200,360 280,340 340,300 V380 H140 Z', VD)) + ln('M140,344 C200,350 270,334 328,300', K, 5) + p(BEV, 'none', 8, K)
        // visor
        + p(VIS, V, 9, K) + clip('cvs', VIS, p('M44,262 C100,258 200,254 284,236 L290,330 H60 Z', VD) + p('M44,262 C110,274 200,268 276,250 L270,300 L140,330 Z', VX, 0, 'none', ' opacity=".55"') + ln('M112,226 C140,206 190,198 236,212', W, 9)) + p(VIS, 'none', 8, K)
        + p('M100,238 C140,222 196,218 244,230 L240,244 C196,234 146,238 106,252 Z', K) + ln('M118,254 C156,246 200,244 238,252', W, 4) + ln('M44,262 C110,272 196,268 274,248', K, 5)
        + [[118, 286], [142, 290], [166, 288], [190, 284], [214, 277], [142, 306], [166, 304], [190, 299]].map(q => `<ellipse cx="${q[0]}" cy="${q[1]}" rx="6.5" ry="5" fill="${K}"/>`).join('')
        + dot(292, 232, 25, A, 8, K) + dot(292, 232, 14, AD) + p('M279,238 L276,221 L285,228 L292,216 L299,228 L308,221 L305,238 Z', W)
        // collar
        + p(GOR, A, 9, K) + clip('cgr', GOR, p('M132,346 C200,370 292,368 352,336 L372,362 C300,398 196,400 112,374 Z', VL) + p('M112,374 C196,400 300,398 372,362 L378,374 C300,412 190,414 100,386 Z', VD) + ln('M106,380 C196,406 302,406 376,368', K, 7) + p('M20,476 C120,524 380,524 480,476 V570 H20 Z', N) + ln('M30,416 C60,408 86,400 104,392 M394,384 C420,398 450,408 470,414', AL, 8)) + p(GOR, 'none', 8, K) + riv([[146, 377], [336, 372]])
        + `<path id="cgp" d="M24,462 C140,502 360,502 476,462" fill="none"/>` + [[K, 18, 5, K], [W, 0, 0, W]].map(([f, w, dy, s]) => `<text transform="translate(0 ${dy - 4})" font-family="Wide Latin, DejaVu Serif, serif" font-size="76" fill="${f}" text-anchor="middle"${w ? halo(s, w) : ''}><textPath href="#cgp" startOffset="50%" textLength="416" lengthAdjust="spacingAndGlyphs">KNIGHTS</textPath></text>`).join('')
        + `<path id="cgq" d="M100,518 C190,540 310,540 400,518" fill="none"/><text font-family="Rockwell, DejaVu Serif, serif" font-weight="bold" font-size="25" fill="${AL}" text-anchor="middle"><textPath href="#cgq" startOffset="50%" textLength="190" lengthAdjust="spacingAndGlyphs">CHARLOTTE</textPath></text>`; } };

  // ---------- Minnesota: two walleyes ----------
  out['minnesota_twins_1999.png'] = { colors: ['#031F40', '#E20E32'],
    about: 'The state fish of Minnesota since 1965, twice. The walleye is named for its glassy eye, which has a reflecting layer behind it that helps the fish see in poor light, so it is busiest at dawn, at dusk and at night. The white tip on the lower half of the tail is one way to know it. One is navy and one is red, for Minneapolis and St. Paul, and the Mississippi that joins the two cities holds plenty of walleye. They circle each other, jaws open, and neither will go first.',
    svg: () => { const N = '#031F40', R = '#E20E32', K = '#020F20', W = '#FFFFFF', IL = '#F5FAFD';
      const PN = { c: '#173F70', l: '#4F82BC', h: '#A9CBEA', d: N, f: '#2C5F98' }, PR = { c: R, l: '#F75E72', h: '#FFC2C6', d: '#8E0420', f: '#F0394F' };
      // a fish laid out straight (s along it from the snout, t outward to its back), then bent round the ring
      const RR = 196, M = ([s, t]) => { const a = rad(-97) - s / RR; return [250 + (RR + t) * Math.cos(a), 250 + (RR + t) * Math.sin(a)]; };
      const m = q => q.map(M), C = (q, o) => curve(m(q), o), seg = q => { const o = []; q.forEach((a, i) => { const b = q[(i + 1) % q.length]; for (let k = 0; k < 5; k++) o.push([a[0] + (b[0] - a[0]) * k / 5, a[1] + (b[1] - a[1]) * k / 5]); }); return poly(m(o)); };
      const BODY = [[2, 12], [30, 30], [70, 46], [120, 58], [200, 65], [300, 58], [400, 39], [500, 22], [560, 20], [562, -15], [500, -20], [400, -39], [300, -53], [200, -56], [130, -51], [92, -37], [82, -9], [50, -2], [18, -2]];
      const JAW = [[12, -33], [40, -15], [82, -9], [110, -11], [130, -48], [90, -51], [46, -48], [18, -44]];
      const D1 = [[150, 48], [164, 100], [178, 92], [192, 108], [208, 97], [222, 107], [238, 94], [252, 99], [268, 84], [282, 84], [300, 62], [306, 46]], D2 = [[332, 40], [344, 80], [380, 78], [416, 62], [438, 40], [430, 26]];
      const TAIL = [[545, 16], [590, 39], [636, 71], [628, 35], [614, 5], [630, -28], [640, -64], [592, -39], [545, -14]];
      const AN = [[380, -32], [396, -66], [430, -60], [452, -40], [456, -24]], PV = [[186, -44], [216, -76], [246, -68], [236, -46]], PC = [[142, -12], [176, -34], [214, -36], [206, -12], [174, 2]];
      const fish = (q, id) => { const sp = v => ln(`M${P(M([v[0], v[1]]))} L${P(M([v[2], v[3]]))}`, q.d, 3.5), sps = o => o.map(sp).join('');
        const FD1 = seg(D1), FD2 = C(D2), FT = C(TAIL), FA = C(AN), FV = C(PV), FB = C(BODY), FJ = C(JAW);
        return p(FD1, q.f, 8, K) + sps([[162, 50, 166, 88], [188, 52, 192, 98], [216, 54, 222, 98], [244, 52, 251, 90], [270, 50, 280, 78]]) + clip(id + 'f', FD1, p(C([[274, 46], [284, 72], [298, 68], [312, 44]]), K)) + p(FD1, 'none', 7, K)
          + p(FD2, q.f, 8, K) + sps([[350, 38, 356, 70], [374, 36, 384, 68], [398, 32, 410, 56]])
          + p(FA, q.f, 7, K) + sps([[404, -34, 410, -56], [426, -32, 434, -50]]) + p(FV, q.f, 7, K) + sp([206, -46, 222, -66])
          + p(FT, q.f, 8, K) + clip(id + 't', FT, p(C([[612, -10], [650, 0], [660, -70], [600, -70], [598, -30]]), W) + sps([[560, 8, 618, 44], [560, 2, 610, 18], [560, -2, 612, -16], [560, -8, 616, -40]])) + p(FT, 'none', 7, K)
          + p(C([[60, -4], [100, 4], [120, -30], [90, -36], [40, -30], [30, -20]]), '#5E0A1C', 6, K)
          + p(FJ, q.h, 8, K) + [[30, -26], [50, -20], [69, -16]].map(([s, t]) => p(poly(m([[s - 6, t - 5], [s + 1, t + 11], [s + 7, t - 1]])), W, 4, K)).join('')
          + p(FB, q.c, 8, K) + clip(id + 'b', FB, p(C([[-10, 10], [60, 60], [200, 74], [400, 50], [570, 30], [570, 8], [400, 14], [300, 26], [200, 30], [110, 26], [50, 12], [10, 4]]), q.d)
            + p(C([[90, -34], [140, -26], [220, -26], [320, -26], [420, -18], [560, -8], [570, -40], [300, -70], [120, -70]]), q.h)
            + [156, 206, 258, 312, 366, 420, 474].map((s, i) => p(C([[s, 40], [s + 26, 40], [s + 20, 6], [s + 10, -8 + i], [s - 2, 8]]), q.d)).join('')
            + range(3, r => range(24, i => { const s = 150 + i * 17 + (r % 2) * 8, t = 14 - r * 13, f = 1 - i / 34; return ln(C([[s, (t + 6) * f], [s + 6, t * f], [s, (t - 6) * f]], true), q.l, 3.5); })))
          + ln(C([[128, 40], [142, 16], [138, -16], [122, -40]], true), K, 7) + ln(C([[112, 30], [120, 8], [114, -14]], true), q.l, 5) + p(FB, 'none', 7, K)
          + [[14, 0], [34, 2], [54, 1]].map(([s, t]) => p(poly(m([[s - 5, t], [s + 2, t - 15], [s + 8, t]])), W, 4, K)).join('')
          + p(C(PC), q.f, 7, K) + sps([[154, -10, 196, -28], [160, -6, 202, -18]])
          + dot(...M([70, 17]), 19, K) + dot(...M([70, 17]), 15, IL) + dot(...M([70, 17]), 11, '#9FD3EE') + dot(...M([71, 17]), 6, K) + dot(...M([65, 22]), 4, W) + p(C([[36, 26], [62, 41], [98, 40], [94, 32], [70, 29], [50, 20]]), q.c, 6, K) + dot(...M([20, 14]), 3, K); };
      const all = [BODY, JAW, D2, TAIL, AN, PV], fsil = (c, w) => all.map(q => p(C(q), c, w, c)).join('') + p(seg(D1), c, w, c);
      // the word, in block letters bulged like a barrel
      const L = { T: [92, [[0, 0], [92, 0], [92, 27], [62, 27], [62, 100], [30, 100], [30, 27], [0, 27]]], W: [136, [[0, 0], [32, 0], [43, 58], [54, 0], [82, 0], [93, 58], [104, 0], [136, 0], [114, 100], [80, 100], [68, 46], [56, 100], [22, 100]]], I: [34, [[0, 0], [34, 0], [34, 100], [0, 100]]], N: [92, [[0, 0], [32, 0], [61, 50], [61, 0], [92, 0], [92, 100], [61, 100], [31, 48], [31, 100], [0, 100]]], S: [86, [[14, 0], [72, 0], [86, 14], [86, 36], [56, 36], [56, 25], [30, 25], [30, 37], [74, 37], [86, 50], [86, 86], [72, 100], [14, 100], [0, 86], [0, 64], [30, 64], [30, 75], [56, 75], [56, 62], [12, 62], [0, 49], [0, 14]]] };
      const SX = 306 / 484, bow = x => 1 - ((x - 250) / 153) ** 2, top = x => 176 - 24 * bow(x), bot = x => 292 + 14 * bow(x), wp = (x, y) => { const X = 97 + x * SX; return [X, top(X) + (bot(X) - top(X)) * y / 100]; };
      let ox = 0, WORD = ''; for (const c of 'TWINS') { const [w, q] = L[c]; WORD += poly(q.flatMap(([x, y], i) => { const [a, b] = q[(i + 1) % q.length]; return Array.from({ length: 6 }, (_, k) => wp(ox + x + (a - x) * k / 6, y + (b - y) * k / 6)); })) + ' '; ox += w + 11; }
      const xs = Array.from({ length: 20 }, (_, i) => 90 + i * 17), HOLE = 'M426,250 A176,176 0 1 1 74,250 A176,176 0 1 1 426,250 Z';
      return box(-66, -66, 632, 632)
        + both(fsil(K, 38)) + p(HOLE, K) + both(fsil(W, 25)) + both(fsil(K, 11))
        + p(HOLE, '#1C639C', 8, K) + clip('mho', HOLE, p('M60,250 C160,280 340,280 440,250 V440 H60 Z', '#0F4577') + [[96, 60], [122, 90], [146, 120], [314, 140], [368, 150], [392, 110], [410, 70]].map(([y, w], i) => ln(`M${250 - w},${y} q${w / 4},-9 ${w / 2},0 t${w / 2},0 t${w / 2},0 t${w / 2},0`, i < 3 ? '#8CC4E8' : '#4F94C8', 6)).join(''))
        + mirror(fish(PR, 'mr')) + fish(PN, 'mn')
        + p(WORD, K, 26, K, ' transform="translate(0 5)"') + p(WORD, W, 13, W) + p(WORD, R) + clip('mwd', WORD, p(poly([...xs.map(x => [x, (top(x) + bot(x)) / 2 + 6]), [420, 340], [80, 340]]), '#A80622') + p(poly([...xs.map(x => [x, top(x) - 6]), ...[...xs].reverse().map(x => [x, top(x) + 9])]), '#F75E72'))
        + `<path id="mst" d="M130,336 C200,356 300,356 370,336" fill="none"/><text font-family="Franklin Gothic Heavy, DejaVu Sans, sans-serif" font-size="29" fill="${W}" text-anchor="middle"${halo(K, 9)}><textPath href="#mst" startOffset="50%" textLength="190" lengthAdjust="spacingAndGlyphs">MINNESOTA</textPath></text>`; } };
  return out;
};
