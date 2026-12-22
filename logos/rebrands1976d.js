// The 1976 primary marks of Zurich, Dakar and Santiago de los Caballeros. Same rules as logos/sixties.js: a different
// idea each, built on the city's own craft and history, no pinned baseball, no banner. `data-edge` marks the outline.
module.exports = ({ SANS }) => {
  const W = '#fff', out = {};
  const flip = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const p = (d, fill, w, stroke) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const f = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
  const ln = (d, c, w, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const n1 = v => v.toFixed(1);
  const pol = (cx, cy, r, a) => `${n1(cx + r * Math.cos(a))},${n1(cy + r * Math.sin(a))}`;
  const at = (x, y, a, s, inner) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${inner}</g>`;

  // ---------- Zurich: the beard that divides the arms ----------
  out['zurich_gnomes_1976.png'] = { colors: ['#FFD700', '#000000'], about: 'Zurich\'s arms are as plain as arms get: a shield cut corner to corner, white above and blue below. In the 1976 crest the gnome does the cutting. His beard blows across the shield and becomes the white half, and in the blue half stand the twin towers of the Grossmünster, where Zwingli began the Swiss Reformation in 1519. He holds up his treasure, a baseball of solid gold. The name is in tight lower-case letters with no serifs, because Zurich had become a capital of modern graphic design: Neue Grafik, the magazine that carried the Swiss style round the world, was founded in the city in 1958.',
    svg: () => { const K = '#0B0B0B', Y = '#FFD700', Yd = '#C99700', B = '#0F5FA8', Bd = '#0A3F75', R = '#CF1430', Rd = '#8E0A20', S = '#F2C39B', Sd = '#D98E66', G = '#B7C4D2';
      const sh = (i) => `M${30 + i},${74 + i} H${470 - i} V318 C${470 - i},${430 - i * .6} ${372 - i * .5},${486 - i} 250,${488 - i} C${128 + i * .5},${486 - i} ${30 + i},${430 - i * .6} ${30 + i},318 Z`;
      const IN = sh(19), CAP = 'M172,196 C178,148 186,112 160,100 C130,88 96,92 62,116 C64,56 116,16 184,14 C276,12 334,92 342,184 Z';
      const BEARD = 'M176,206 C166,240 172,262 188,276 C184,290 194,304 212,308 C214,322 228,332 246,330 C254,342 268,348 290,348 H480 V74 H300 V190 Z';
      const tower = x => p(`M${x},350 V236 H${x + 42} V350 Z`, W, 6, K) + p(`M${x - 4},236 H${x + 46} V226 H${x - 4} Z`, Y, 5, K) + p(`M${x + 1},226 C${x + 1},206 ${x + 10},198 ${x + 21},192 C${x + 32},198 ${x + 41},206 ${x + 41},226 Z`, W, 6, K) + ln(`M${x + 21},188 V172`, K, 12) + ln(`M${x + 21},192 V172`, Y, 5)
        + ln(`M${x + 14},206 V218 M${x + 28},206 V218`, B, 5) + [254, 290].map(y => f(`M${x + 8},${y + 24} V${y + 7} a5.5,5.5 0 0 1 11,0 V${y + 24} Z M${x + 23},${y + 24} V${y + 7} a5.5,5.5 0 0 1 11,0 V${y + 24} Z`, Bd)).join('');
      const church = p('M92,350 V288 L116,262 L140,288 V350 Z', W, 6, K) + dot(116, 294, 8, Bd) + tower(60) + tower(130);
      const L = 28, word = (() => { const a = `fill="none" stroke="${Y}" stroke-width="${L}"`; const s = (d) => `<path d="${d}" ${a} stroke-linejoin="miter" stroke-miterlimit="6"/>`;
        // z u r i c h, drawn as one-width strokes; x-height 372 to 440
        return f('M84,372 H146 V396 L113,417 H146 V440 H82 V416 L115,395 H84 Z', Y)
          + s('M172,372 V404 C172,432 214,432 214,404 V372 M214,372 V440').replace(/stroke-width="28"/, 'stroke-width="25"') + f('M163,350 h20 v15 h-20 Z M203,350 h20 v15 h-20 Z', Y)
          + s('M250,440 V372 M250,410 C250,390 262,384 282,385').replace(/stroke-width="28"/, 'stroke-width="25"')
          + f('M291,372 h25 v68 h-25 Z M291,350 h25 v15 h-25 Z', Y)
          + s('M373,392 C362,380 338,382 338,406 C338,430 362,432 373,420').replace(/stroke-width="28"/, 'stroke-width="23"')
          + s('M403,346 V440 M403,408 C403,380 434,380 434,404 V440').replace(/stroke-width="28"/, 'stroke-width="25"'); })();
      const strands = ln('M326,232 C366,216 400,250 456,226 M318,262 C360,248 402,284 456,262 M300,292 C350,278 400,316 456,298 M262,316 C312,306 366,336 440,326 M206,262 C216,286 232,298 254,302 M232,282 C250,296 270,300 292,300', G, 7);
      const ball = p('M350,250 C356,226 366,212 382,206 L418,212 C420,236 412,256 398,270 Z', K, 8, K) + dot(402, 150, 43, Y, 9, K) + ln('M376,122 C392,138 392,164 374,180 M430,122 C414,138 412,164 428,180', Yd, 6) + ln('M384,128 l9,-5 M389,144 l10,-2 M388,160 l10,2 M382,174 l8,5 M421,128 l-9,-5 M416,144 l-10,-2 M416,160 l-10,2 M421,174 l-8,5', Yd, 4) + ln('M372,132 C378,120 388,114 398,113', '#FFF6B0', 6)
        + p('M368,206 C356,196 352,180 358,172 C366,166 372,174 376,184 C390,196 414,196 430,184 C434,172 444,168 448,176 C452,190 442,206 426,214 C408,222 384,220 368,206 Z', S, 8, K);
      const face = p('M182,186 C178,214 184,240 200,254 H314 C328,236 332,210 330,180 Z', S, 7, K) + dot(204, 226, 11, '#EFA088') + dot(310, 222, 11, '#EFA088')
        + ln('M198,205 q14,-12 28,-2 M282,200 q14,-10 28,0', W, 9) + p('M208,218 a8,9 0 1 1 16,0 a8,9 0 1 1 -16,0 Z M286,214 a8,9 0 1 1 16,0 a8,9 0 1 1 -16,0 Z', K, 1, K) + dot(219, 214, 3, W) + dot(297, 210, 3, W)
        + p('M254,246 C234,234 204,242 190,264 C178,272 166,268 160,258 C160,286 190,300 218,290 C236,286 248,276 256,264 C266,276 280,284 298,284 C326,290 350,274 350,248 C342,258 330,260 320,252 C304,234 276,232 254,246 Z', W, 8, K) + ln('M204,276 q18,-4 32,-14 M314,268 q-20,-2 -34,-12', G, 5)
        + p('M228,232 a27,24 0 1 1 54,0 a27,24 0 1 1 -54,0 Z', Sd, 7, K) + ln('M240,226 q5,-9 13,-10', '#FFDCC0', 5);
      const cap = p(CAP, R, 8, K) + clip('zu76c', CAP, f('M290,60 C330,110 336,150 342,190 L290,190 C304,140 300,100 270,56 Z', Rd) + f('M62,116 C96,92 130,88 160,100 C186,112 178,148 172,196 L196,190 C206,140 200,96 160,82 C126,72 92,80 62,116 Z', Rd) + ln('M118,56 C146,34 180,30 206,34', '#F2566B', 8)) + ln(CAP, K, 8) + p('M170,178 Q252,154 334,166 C354,170 356,196 338,202 Q252,190 180,212 C158,214 154,186 170,178 Z', Y, 8, K);
      return box(22, 8, 456, 482) + p(sh(0), K, 14, K) + p(CAP, K, 24, K) + p(sh(9), Y, 4, Y) + f(IN, B)
        + clip('zu76', IN, range(8, i => ln(`M40,${132 + i * 34} L190,${282 + i * 34}`, '#1C70BC', 5)) + church + p(BEARD, W, 8, K) + strands + f('M30,342 H470 V500 H30 Z', K) + f('M30,336 H470 V344 H30 Z', Y)) + ball + face + cap + `<g transform="translate(247 389) scale(.77 .79) translate(-257 -395)">${word}</g>`
        + `<text x="250" y="461" ${SANS} font-size="21" fill="${W}" text-anchor="middle" letter-spacing="5">1871</text>`;
    } };

  // ---------- Dakar: the singer in the hollow tree ----------
  out['dakar_baobabs_1976.png'] = { colors: ['#12813F', '#F2B705'], about: 'A baobab grows hollow with age, and in Senegal the hollow has a history: the Serer people, who live south of Dakar, used to lay their griots, the singers who carry a people\'s memory, to rest inside the trunks. The 1976 mark gives the tree its singer back alive, playing the kora, the harp made from half a calabash. The national anthem, with words by President Léopold Sédar Senghor, opens by calling on everyone to pluck their koras. The flat, bright colors inside a drawn black outline are those of suwer, the paintings made on the back of a pane of glass that are one of Senegal\'s popular arts.',
    svg: () => { const G = '#12813F', Gd = '#0A4F28', Gl = '#5DBB4B', Y = '#F2B705', O = '#F07F22', T = '#32939C', Td = '#12505A', K = '#15100C', B = '#8A4422', Bd = '#5A2812', Bl = '#C4713A', C = '#FFF8E6', R = '#D2262F';
      const cl = [[66, 196, 46, -80], [84, 122, 50, -56], [146, 68, 52, -32]], top = [250, 52, 44, 0];
      const all = [...cl, top, ...cl.map(([x, y, r, a]) => [500 - x, y, r, -a])];
      const SKY = 'M66,196 C60,110 130,50 250,46 C370,50 440,110 434,196 C420,230 380,240 340,262 H160 C120,240 80,230 66,196 Z';
      const TR = 'M168,236 C148,286 118,320 118,366 C118,402 104,420 74,440 H426 C396,420 382,402 382,366 C382,320 352,286 332,236 C300,216 200,216 168,236 Z';
      const GR = 'M34,440 C90,398 410,398 466,440 C476,476 440,488 400,488 H100 C60,488 24,476 34,440 Z';
      const br = 'M186,250 C170,214 130,212 70,196 M190,246 C176,190 134,160 92,128 M208,240 C206,180 184,130 150,80';
      const limb = (c, w) => flip(ln(br, c, w)) + ln('M250,236 V70', c, w);
      const leaf = (x, y, r, a) => dot(x, y, r, G, 8, K) + at(x, y, a, r / 50, range(7, i => at(0, 14, (i - 3) * 38, 1, p('M0,-8 C-11,-22 -9,-38 0,-48 C9,-38 11,-22 0,-8 Z', i % 2 ? Gl : '#8CCF4D', 3.5, Gd))) + dot(0, 14, 6, Y, 3, Gd));
      const fruit = (x, y, l) => ln(`M${x},${y} V${y + l}`, K, 5) + p(`M${x},${y + l} c13,6 13,34 0,42 c-13,-8 -13,-36 0,-42 Z`, T, 6, K) + ln(`M${x - 3},${y + l + 12} v12`, '#A5DADB', 4);
      const HOL = 'M182,440 V320 C182,264 214,240 250,240 C286,240 318,264 318,320 V440 Z';
      const beads = (d, c, w, g) => ln(d, c, w, ` stroke-dasharray="0.1 ${g}"`);
      const bark = flip(ln('M158,300 C144,330 140,356 142,392 M164,330 C156,352 156,376 160,400 M172,268 C168,280 164,288 160,296', Bd, 7) + beads('M136,328 C126,352 128,376 128,396', Y, 8, 15) + beads('M176,262 C166,290 172,300 170,320', Bl, 7, 14));
      const ROBE = 'M250,314 C216,316 200,334 194,366 L184,426 H316 L306,366 C300,334 284,316 250,314 Z';
      const griot = p(ROBE, C, 7, K) + ln('M250,320 L238,340 M250,320 L262,340', T, 6) + ln('M206,372 L200,412 M294,372 L300,412', T, 5) + beads('M194,418 H306', R, 8, 14)
        + p('M228,284 C226,312 238,326 250,326 C262,326 274,312 272,284 Z', '#7A4524', 7, K) + p('M228,286 L232,258 H268 L272,286 Q250,278 228,286 Z', R, 6, K) + ln('M236,295 q5,5 10,0 M254,295 q5,5 10,0', K, 3.5) + ln('M250,298 v7', '#4A2412', 4) + p('M245,313 q5,-4 10,0 q-5,6 -10,0 Z', K, 2, K)
        + ln('M284,262 L262,352', K, 15) + ln('M284,262 L262,352', O, 7) + ln('M276,276 l12,3 M273,290 l12,3 M270,304 l12,3', K, 4)
        + p('M208,380 a42,40 0 1 1 84,0 a42,40 0 1 1 -84,0 Z', O, 8, K) + beads('M221,380 a29,27 0 1 1 58,0 a29,27 0 1 1 -58,0 Z', C, 6, 11.2) + p('M250,366 L262,380 L250,394 L238,380 Z', K, 2, K)
        + p('M214,350 a10,11 0 1 1 20,0 a10,11 0 1 1 -20,0 Z M276,352 a10,11 0 1 1 20,0 a10,11 0 1 1 -20,0 Z', '#7A4524', 6, K);
      // hand-painted capitals, D A K A R, on a gentle arch
      const gl = { D: 'M-17,-21 V21 M-17,-21 H-6 C24,-21 24,21 -6,21 H-17', A: 'M-19,21 L0,-22 L19,21 M-11,8 H11', K: 'M-15,-21 V21 M17,-21 L-13,2 M-3,-4 L18,21', R: 'M-16,21 V-21 H2 C20,-21 20,3 2,3 H-14 M2,3 L17,21' };
      const word = [['D', 118, 452, -7], ['A', 183, 446, -3], ['K', 250, 444, 0], ['A', 317, 446, 3], ['R', 384, 452, 7]].map(([c, x, y, a]) => at(x, y, a, 1, ln(gl[c], K, 24) + ln(gl[c], C, 13))).join('');
      return box(8, 2, 484, 494) + all.map(([x, y, r]) => dot(x, y, r + 4, K, 12, K)).join('') + [SKY, TR, GR].map(d => p(d, K, 22, K)).join('')
        + f(SKY, O) + clip('dk76s', SKY, dot(250, 206, 142, Y) + dot(250, 206, 104, '#FFD84A') + beads('M126,206 a124,124 0 0 1 248,0', C, 9, 19.5)) + flip(fruit(128, 166, 14)) + limb(K, 30) + limb(B, 17) + flip(fruit(214, 84, 16)) + all.map(q => leaf(...q)).join('')
        + p(TR, B, 7, K) + bark + p(HOL, Td, 8, K) + clip('dk76h', HOL, range(9, i => { const a = -Math.PI / 2 + (i - 4) * 0.36; return f(`M250,330 L${pol(250, 330, 140, a - 0.09)} L${pol(250, 330, 140, a + 0.09)} Z`, T); }) + griot) + p(GR, G, 7, K) + beads('M58,440 C120,408 380,408 442,440', Y, 8, 15) + word;
    } };

  // ---------- Santiago de los Caballeros: the lechón ----------
  out['santiago_cibaenos_1976.png'] = { colors: ['#0F6B4F', '#F2A33A'], about: 'In February the streets of Santiago belong to the lechones, the masked devils of its carnival, who crack braided whips to clear the way for the parade. The name means piglets, but over the years the snout of the papier-mâché mask stretched until it looked more like the bill of a duck. Two old neighborhoods, La Joya and Los Pepines, made rivals of themselves over it, and the horns told them apart: smooth on one side, bristling with little horns on the other. The 1976 mark is a lechón face on, bristling, with the club\'s name on the collar and bells round the hem.',
    svg: () => { const G = '#0F6B4F', Gl = '#2FA374', Gd = '#07382A', O = '#F2A33A', Od = '#C46A12', N = '#171775', Nl = '#4D4DC9', Y = '#FFD700', K = '#0B0B1C', C = '#FFF8E6', R = '#D9263A', P = '#EE5C93';
      const HORN = 'M206,136 C160,146 96,132 74,92 C62,66 72,40 96,20 C44,28 14,66 22,112 C34,170 104,204 176,196 Z';
      const sp = [[34, 60, -52], [21, 98, -82], [32, 140, -112], [62, 172, -138], [102, 192, -158], [92, 66, 58], [98, 104, 38], [134, 128, 12]].map(([x, y, a]) => at(x, y, a, 1.35, `<path d="M-9,4 C-8,-10 -3,-18 0,-26 C3,-18 8,-10 9,4 Z" fill="#F" />`));
      const spike = (w, c, s) => sp.map(t => t.replace('fill="#F"', `fill="${c}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round"`)).join('');
      const HOOD = 'M250,34 C190,34 150,76 144,140 C136,206 132,270 116,330 H384 C368,270 364,206 356,140 C350,76 310,34 250,34 Z';
      const FACE = 'M250,96 C200,96 164,124 158,168 C152,206 164,238 186,262 L200,300 H300 L314,262 C336,238 348,206 342,168 C336,124 300,96 250,96 Z';
      const BILL = 'M216,232 C222,216 236,212 250,212 C264,212 278,216 284,232 C290,262 312,284 336,300 C356,316 350,342 326,346 C300,352 276,356 250,356 C224,356 200,352 174,346 C150,342 144,316 164,300 C188,284 210,262 216,232 Z';
      const JAW = 'M176,338 C186,372 220,382 250,382 C280,382 314,372 324,338 Z';
      const SHO = 'M26,322 C44,286 84,262 134,256 H366 C416,262 456,286 474,322 L440,400 H60 Z';
      const COL = 'M26,318 C90,380 170,394 250,394 C330,394 410,380 474,318 L484,392 C420,446 336,462 250,462 C164,462 80,446 16,392 Z';
      // hem: points below the collar, a bell on each
      const hx = [[62, 424, 24], [120, 446, 13], [184, 458, 6], [250, 462, 0], [316, 458, -6], [380, 446, -13], [438, 424, -24]];
      const hem = (w, own) => hx.map(([x, y, a], i) => at(x, y - 14, a, 1, p('M-33,0 H33 L0,44 Z', own ? [P, Nl, O, R, O, Nl, P][i] : K, w, K) + dot(0, 43, 10, own ? Y : K, w, K))).join('');
      const flower = (x, y, r, c) => range(6, i => dot(...pol(x, y, r * 0.8, i * Math.PI / 3 + 0.5).split(','), n1(r * 0.52), c, 4, K)) + dot(x, y, r * 0.42, Y, 3.5, K);
      const flowers = flip(flower(170, 116, 19, P) + flower(206, 68, 19, R) + flower(146, 226, 15, O)) + flower(250, 50, 21, P);
      const eye = p('M172,166 C188,146 220,154 234,188 C216,204 182,200 172,166 Z', Y, 8, K) + p('M200,166 a11,13 0 1 1 22,4 a11,13 0 1 1 -22,-4 Z', R, 4, K) + dot(211, 171, 5.5, K) + ln('M162,146 C186,124 224,136 240,172', K, 19) + ln('M165,145 C188,128 220,138 236,166', O, 9);
      const cheek = ln('M170,206 C172,226 184,242 198,250', Gl, 8) + ln('M182,208 C186,222 192,230 202,234', Y, 6, ' stroke-dasharray="0.1 12"');
      const teeth = [186, 212, 238, 264, 290].map(x => f(`M${x},340 h24 l-12,20 Z`, C)).join('');
      const txt = 'CIBAEÑOS', tp = `<path id="sc76" d="M46,384 C110,424 180,440 250,440 C320,440 390,424 454,384" fill="none"/>`;
      const word = c => `<text ${SANS} font-size="50" text-anchor="middle" letter-spacing="3" ${c}><textPath href="#sc76" startOffset="50%">${txt}</textPath></text>`;
      return box(-24, 8, 548, 506) + flip(p(HORN, K, 26, K) + spike(24, K, K)) + p(HOOD, K, 26, K) + p(SHO, K, 26, K) + p(COL, K, 26, K) + hem(24, 0) + flower(250, 44, 26, K)
        + flip(spike(6, C, K) + p(HORN, O, 8, K) + clip('sc76h', HORN, ln('M100,14 C40,50 40,150 190,176', Y, 9) + ln('M52,34 L92,60 M22,74 L78,86 M20,122 L84,102 M50,166 L100,122 M96,196 L126,134 M140,204 L160,140', Od, 7)) + ln(HORN, K, 8))
        + p(SHO, P, 8, K) + clip('sc76s', SHO, flip([0, 1, 2, 3, 4].map(i => ln(`M${112 - i * 22},${256 + i * 6} L${84 - i * 26},420`, i % 2 ? O : R, 11)).join(''))) + ln(SHO, K, 8) + p(HOOD, N, 8, K) + clip('sc76n', HOOD, range(9, r => range(9, i => f(`M${124 + i * 32 + (r % 2) * 16},${60 + r * 32} l7,8 l-7,8 l-7,-8 Z`, Nl)))) + flowers
        + p(FACE, G, 8, K) + clip('sc76f', FACE, f('M250,90 H360 V320 H250 Z', Gd, ' opacity=".45"')) + p('M250,104 L268,136 L250,190 L232,136 Z', R, 6, K) + dot(250, 138, 8, Y, 4, K) + flip(cheek + eye)
        + p(COL, G, 8, K) + hem(6, 1) + p(COL, G, 8, K) + tp + ln('M34,334 C96,388 174,402 250,402 C326,402 404,388 466,334', Y, 6, ' stroke-dasharray="0.1 13"')
        + p(JAW, Od, 8, K) + clip('sc76j', JAW, f('M170,330 H330 V366 H170 Z', K) + teeth) + p(BILL, O, 8, K) + clip('sc76b', BILL, f('M150,322 C200,340 300,340 350,322 V360 H150 Z', Od) + ln('M250,226 V300', Y, 12) + ln('M196,300 q16,-10 28,-26 M304,300 q-16,-10 -28,-26', Od, 7)) + ln(BILL, K, 8) + flip(p('M218,262 C222,250 234,250 236,262 C234,270 224,272 218,262 Z', K, 2, K)) + ln('M182,320 Q250,338 318,320', Y, 6, ' stroke-dasharray="0.1 15"')
        + word(`fill="${K}" stroke="${K}" stroke-width="10" stroke-linejoin="round"`) + word(`fill="${C}"`);
    } };

  return out;
};
