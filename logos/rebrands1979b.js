// The 1979 alternate marks (cap insignia, sleeve patches, mascots) of Washington, Oklahoma City, Santo Domingo, Tampa Bay,
// Rio de Janeiro and Santiago de los Caballeros. Same rules as logos/sixties.js: a different idea each, built on the city's own
// craft and history, no pinned baseball, no banner. `data-edge` marks the outline.
module.exports = ({ SERIF }) => {
  const out = {};
  const flip0 = s => `${s}<g transform="scale(-1 1)">${s}</g>`;
  const flip = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const p = (d, fill, w, stroke) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const f = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
  const ln = (d, c, w, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const el = (x, y, rx, ry, fill, w = 0, stroke = 'none') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const n1 = v => v.toFixed(1);
  const at = (x, y, a, k, s) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${k})">${s}</g>`;
  const star = (x, y, r, k = 0.4, n = 5) => `M${Array.from({ length: n * 2 }, (_, i) => `${n1(x + (i % 2 ? r * k : r) * Math.sin(i * Math.PI / n))},${n1(y - (i % 2 ? r * k : r) * Math.cos(i * Math.PI / n))}`).join(' L')} Z`;

  // ---------- Washington: the panda at the National Zoo ----------
  out['washington_nationals_alt_1979.png'] = { colors: ['#AB0003', '#11225B'], about: 'Two giant pandas, Ling-Ling and Hsing-Hsing, came to the National Zoo on 16 April 1972, a gift from China after President Nixon\'s visit that February. The United States sent back a pair of musk oxen. Millions of people have been to see the pandas, who mostly eat. This one is in navy where a panda is black, with red pads on its feet, and it is working through a stalk of bamboo. On 1 January 1979 the two countries opened full diplomatic relations, seven years after the bears did.',
    svg: () => { const R = '#AB0003', N = '#11225B', Nl = '#34498F', K = '#0A1436', W = '#FFFFFF', S = '#D5DCEA', G = '#4F9A3A', Gd = '#2C6327', Gl = '#9BCB6B', P = '#E46A72';
      const BODY = 'M250,218 C330,218 392,290 392,376 C392,444 332,474 250,474 C168,474 108,444 108,376 C108,290 170,218 250,218 Z';
      const HEAD = 'M250,52 C330,52 392,104 398,172 C404,240 344,284 250,284 C156,284 96,240 102,172 C108,104 170,52 250,52 Z';
      const EAR = 'M122,112 C88,96 82,50 112,32 C140,16 176,34 184,66 Z', FOOT = [118, 414, 66, 72];
      const LEG = 'M196,398 C176,350 120,334 84,354 C44,376 40,452 78,478 C120,504 190,470 196,398 Z';
      const ARM = 'M150,246 C106,268 88,318 104,356 C116,384 160,384 186,362 C214,340 212,306 190,292 C180,284 176,270 178,254 Z';
      const ARM2 = 'M136,262 C106,280 90,322 104,356 C116,384 160,384 186,362 C214,340 212,306 192,292 C176,278 158,258 136,262 Z';
      const STALK = 'M126,392 L146,402 L300,236 L282,220 Z';
      const LEAF = 'M0,0 C22,-26 64,-32 104,-20 C70,6 28,14 0,0 Z';
      const leaves = [[150, 392, 160, 0.9], [140, 398, 118, 0.8], [172, 372, 200, 0.95]];
      const all = (c, w) => [BODY, HEAD].map(d => p(d, c, w, c)).join('') + flip([EAR, LEG].map(d => p(d, c, w, c)).join('') + p(ARM, c, w, c)) + leaves.map(([x, y, a, k]) => at(x, y, a, k, p(LEAF, c, w / k, c))).join('');
      const foot = i => p(LEG, N, 8, K) + f('M66,372 C82,356 104,354 122,360 C96,364 78,378 70,400 C62,396 60,380 66,372 Z', Nl) + p('M110,416 C132,404 156,420 150,442 C144,464 104,470 90,456 C78,442 90,424 110,416 Z', R, 5, K) + [[76, 412, 11, 14, -30], [96, 388, 11, 15, -8], [124, 380, 11, 15, 12], [150, 392, 10, 14, 34]].map(([x, y, a, b, r]) => at(x, y, r, 1, el(0, 0, a, b, R, 5, K))).join('');
      const eye = p('M182,140 C206,134 222,158 214,186 C206,212 178,226 158,212 C138,196 152,150 182,140 Z', N, 0, N) + dot(190, 176, 17, W) + dot(194, 178, 12.5, K) + dot(190, 173, 4.6, W);
      const stalk = p(STALK, G, 7, K) + ln('M142,390 L286,232', Gl, 5) + ln('M186,336 l22,20 M236,282 l22,20', K, 6) + ln('M183,341 l20,19 M233,287 l20,19', Gl, 3);
      return box(6, -14, 488, 540) + all(N, 62) + all(R, 48) + all(W, 24)
        + p(BODY, W, 8, K) + clip('wa79b', BODY, f('M80,200 H420 V300 C360,330 330,300 250,300 C170,300 140,330 80,300 Z', N) + f('M330,300 C380,360 370,440 300,480 H420 V300 Z', S)) + ln(BODY, K, 8)
        + flip(p(EAR, N, 8, K) + ln('M116,88 C102,72 106,52 120,46', Nl, 8))
        + flip(foot(0))
        + `<g transform="translate(500 0) scale(-1 1)">${p(ARM, N, 8, K) + ln('M120,300 C112,318 110,334 116,350', Nl, 8) + ln('M160,374 q-4,-14 4,-24 M184,360 q-8,-10 -4,-22', Nl, 5)}</g>`
        + p(HEAD, W, 8, K) + clip('wa79h', HEAD, f('M340,60 C392,120 384,230 300,290 H420 V60 Z', S)) + ln(HEAD, K, 8)
        + flip(eye) + p('M222,200 C232,190 268,190 278,200 C282,212 262,226 250,226 C238,226 218,212 222,200 Z', K, 3, K) + ln('M234,201 q14,-5 26,0', '#6C7CAE', 5)
        + p('M250,226 C242,246 222,250 204,240 C214,268 286,268 296,240 C278,250 258,246 250,226 Z', P, 6.5, K)
        + leaves.map(([x, y, a, k]) => at(x, y, a, k, p(LEAF, G, 7, K) + ln('M10,-4 C34,-14 60,-18 84,-17', Gl, 4))).join('') + stalk
        + p(ARM2, N, 8, K) + ln('M120,300 C112,318 110,334 116,350', Nl, 8) + ln('M168,372 q-6,-14 2,-26 M190,354 q-10,-8 -8,-22', Nl, 5);
    } };

  // ---------- Oklahoma City: the scissortail is the comet ----------
  out['oklahoma_city_comets_alt_1979.png'] = { colors: ['#005DAA', '#89D1F4'], about: 'Oklahoma has had a comet of its own all along. The scissor-tailed flycatcher, the state bird since 1951, comes back to the prairie every spring trailing a forked tail longer than its body, and opens and shuts it like a pair of scissors to turn in the air after insects. On the sleeve patch it comes down like a comet, seen from below with its colored wing linings showing. The glow is around its head and the tail is its own.',
    svg: () => { const B = '#005DAA', Bd = '#003A70', L = '#89D1F4', Ll = '#CFEDFB', W = '#FFFFFF', K = '#04203F', O = '#F08A3C', Od = '#C75A1E', S = '#D7E4EE';
      // drawn head up, then turned to dive to the lower left
      const TAIL = 'M-4,60 C-10,140 -34,250 -92,372 C-104,398 -88,414 -66,398 C-28,340 2,220 16,90 Z';
      const WING = 'M14,-46 C50,-84 92,-94 132,-84 C176,-72 204,-40 222,6 C226,18 214,24 204,16 C206,30 196,36 184,26 C184,40 172,44 162,34 C160,48 148,50 140,40 C136,52 124,52 118,42 C112,52 100,50 96,40 C84,48 66,46 50,38 C36,32 24,28 16,26 Z';
      const LIN = 'M18,-40 C50,-70 88,-80 126,-70 C150,-62 168,-48 178,-30 C140,-38 104,-30 72,-12 C52,0 34,8 18,10 Z';
      const BODY = 'M0,-150 C24,-150 40,-132 40,-108 C40,-94 34,-84 36,-70 C44,-20 32,50 12,92 H-12 C-32,50 -44,-20 -36,-70 C-34,-84 -40,-94 -40,-108 C-40,-132 -24,-150 0,-150 Z';
      const BILL = 'M-11,-144 C-8,-164 -4,-176 0,-184 C4,-176 8,-164 11,-144 Z';
      const GAS = 'M-20,40 C-34,160 -50,250 -76,330 C-54,352 -28,362 0,362 C28,362 54,352 76,330 C50,250 34,160 20,40 Z';
      const COMA = star(0, -106, 112, 0.76, 12);
      const T = s => at(168, 336, -137, 1.02, s);
      const sil = (c, w) => T([BODY, GAS, COMA].map(d => p(d, c, w, c)).join('') + flip0(p(TAIL, c, w, c) + p(WING, c, w, c)));
      const feathers = range(8, i => ln(`M${40 + i * 13},${-4 - i * 3.5} L${54 + i * 21.5},${46 - Math.abs(i - 1) * 4.6}`, K, 4));
      const wing = p(WING, B, 8, K) + clip('ok79w', WING, f('M16,30 C70,20 130,-10 214,10 V60 H16 Z', Bd) + feathers) + p(LIN, O, 5, K) + ln('M34,-34 C64,-56 92,-64 122,-58 M36,-12 C64,-34 94,-46 128,-46', Od, 5) + ln(WING, K, 8);
      const tail = p(TAIL, W, 8, K) + clip('ok79t', TAIL, ln('M12,96 C0,210 -24,310 -66,394', S, 12) + f('M-60,190 L-24,300 L10,330 V430 H-130 V190 Z', Bd) + ln('M-52,318 C-62,342 -72,362 -84,384', B, 7)) + ln('M2,110 C-6,200 -26,262 -42,304', K, 3.5) + ln(TAIL, K, 8);
      return box(-43, -41, 578, 578) + sil(K, 46) + sil(W, 30) + sil(Bd, 10)
        + T(p(GAS, B, 7, K) + clip('ok79g', GAS, f('M-20,40 L-18,400 H18 L20,40 Z', L) + ln('M0,100 V350 M-16,130 L-44,372 M16,130 L44,372', Ll, 5) + [[0, 190, 13], [-2, 262, 10], [0, 322, 8]].map(([x, y, r]) => f(star(x, y, r, 0.35, 4), W)).join('')) + ln(GAS, K, 7)
          + p(COMA, L, 7, K) + f(star(0, -106, 86, 0.78, 12), Ll) + flip0(tail) + flip0(wing)
          + p(BILL, K, 5, K) + p(BODY, W, 8, K) + clip('ok79b', BODY, flip0(f('M46,-76 C16,-30 12,30 10,96 H60 V-76 Z', O) + ln('M26,-34 C20,-6 20,20 16,50', Od, 4) + f('M46,-150 C26,-130 28,-100 40,-84 H60 V-150 Z', S)) + ln('M-6,-60 q6,6 12,0 M-6,-30 q6,6 12,0 M-6,0 q6,6 12,0 M-6,30 q6,6 12,0', S, 4.5)) + ln(BODY, K, 8)
          + flip0(p('M10,-146 C22,-142 33,-130 36,-112 C28,-114 18,-126 10,-146 Z', K, 3, K) + dot(29, -122, 2.8, W)) + ln('M-10,-92 q5,5 10,0 q5,5 10,0', S, 4));
    } };

  // ---------- Santo Domingo: the slam ----------
  out['santo_domingo_tigres_alt_1979.png'] = { colors: ['#000000', '#FFC001'], about: 'Dominoes in the Dominican Republic is played outdoors, in pairs, and loudly: a good tile is not put down, it is slammed. The tiger\'s paw has just slammed the six and the one. They stand for 16 May and 16 August 1978. On the first date Dominicans voted against Joaquín Balaguer, in power since 1966, and soldiers and police stopped the count when they saw it. Protest at home and pressure from abroad started it again, and on the second Antonio Guzmán was sworn in. It was the first time a government in the country had handed power peacefully to an elected opponent.',
    svg: () => { const K = '#0B0B0B', Y = '#FFC001', Yd = '#D98A00', Yl = '#FFE27A', W = '#FFFFFF', I = '#FFF8E6', Is = '#DCCBA0', R = '#C8202E', P = '#5A2B1E';
      const ARM = 'M196,-6 H372 C366,60 356,110 344,160 C352,176 356,196 352,220 L346,250 H150 C144,214 152,184 172,164 C186,116 194,60 196,-6 Z';
      const BST = (() => { const pts = [[-250, -60], [-168, -52], [-200, -128], [-122, -90], [-110, -168], [-50, -110], [0, -170], [40, -110], [108, -168], [122, -92], [200, -130], [170, -54], [252, -62], [206, 0], [250, 60], [180, 70], [-180, 70], [-250, 60], [-206, 0]]; return 'M' + pts.map(([x, y]) => `${250 + x * 0.98},${300 + y}`).join(' L') + ' Z'; })();
      const TILE = 'M58,-96 H-58', T0 = 'M-190,-92 H190 C202,-92 208,-86 208,-74 V74 C208,86 202,92 190,92 H-190 C-202,92 -208,86 -208,74 V-74 C-208,-86 -202,-92 -190,-92 Z';
      const tl = s => at(250, 388, -4, 1, s);
      const toe = (x, y, r) => p(`M${x - r},${y - 54} C${x - r - 8},${y - 10} ${x - r + 2},${y + 24} ${x},${y + 26} C${x + r - 2},${y + 24} ${x + r + 8},${y - 10} ${x + r},${y - 54} Z`, Y, 0, 'none') + ln(`M${x - r - 1.5},${y - 28} C${x - r - 3},${y - 4} ${x - r + 4},${y + 24} ${x},${y + 26} C${x + r - 4},${y + 24} ${x + r + 3},${y - 4} ${x + r + 1.5},${y - 28}`, K, 8);
      const claw = (x, y) => p(`M${x - 13},${y + 10} C${x - 12},${y + 30} ${x - 4},${y + 44} ${x + 2},${y + 52} C${x + 10},${y + 40} ${x + 14},${y + 26} ${x + 13},${y + 10} C${x + 4},${y + 4} ${x - 4},${y + 4} ${x - 13},${y + 10} Z`, W, 6, K);
      const toes = [[176, 262, 28], [226, 276, 30], [282, 274, 30], [330, 254, 27]];
      const sil = (c, w) => p(ARM, c, w, c) + p(BST, c, w, c) + tl(`<g transform="translate(0 12)">${p(T0, c, w, c)}</g>` + p(T0, c, w, c));
      const pip = (x, y) => dot(x, y, 19, K) + `<path d="M${x - 10},${y + 9} a14,14 0 0 0 20,0" fill="none" stroke="#5A5A5A" stroke-width="4"/>`;
      const stripes = 'M190,20 C230,22 252,36 262,60 C238,50 212,52 184,64 Z M186,92 C220,92 244,104 256,126 C230,118 206,122 176,140 Z M380,2 C346,8 322,24 312,50 C334,40 354,40 374,48 Z M372,76 C342,80 318,94 306,118 C328,110 344,112 358,122 Z M160,176 C186,172 206,180 218,198 C196,194 172,200 148,214 Z M356,158 C332,158 306,168 294,188 C316,184 336,188 354,204 Z M270,-6 C276,14 284,26 290,34 C298,20 302,8 302,-6 Z M262,70 C268,84 276,92 284,98 C290,88 294,78 294,66 Z';
      return box(-13, -28, 526, 546) + sil(K, 46) + sil(Y, 26) + sil(K, 12)
        + p(BST, R, 0, 'none') + clip('sd79b', BST, range(26, i => f(`M250,300 L${n1(250 + 420 * Math.cos(i * Math.PI / 13))},${n1(300 + 420 * Math.sin(i * Math.PI / 13))} L${n1(250 + 420 * Math.cos((i + 0.5) * Math.PI / 13))},${n1(300 + 420 * Math.sin((i + 0.5) * Math.PI / 13))} Z`, '#8E0F1C')))
        + tl(`<g transform="translate(0 14)">${p(T0, P, 8, K)}</g>` + p(T0, I, 8, K) + ln('M-192,78 H192', Is, 8) + ln('M-194,-78 H194', W, 6) + ln('M0,-72 V72', K, 7) + dot(0, 34, 12, Y, 5, K) + pip(-104, 12) + [54, 108, 162].map(x => pip(x, -30) + pip(x, 40)).join(''))
        + p(ARM, Y, 9, K) + clip('sd79a', ARM, f('M330,-10 C336,80 316,150 330,260 H390 V-10 Z', Yd) + ln('M212,0 C210,60 200,120 184,166', Yl, 10) + f(stripes, K)) + ln(ARM, K, 9)
        + toes.map(([x, y]) => claw(x, y + 8)).join('') + toes.map(([x, y, r]) => toe(x, y, r)).join('') + f('M152,190 H350 V216 H152 Z', Y) + f('M152,180 C186,172 206,180 218,198 C196,194 172,200 150,214 Z M352,170 C332,168 306,172 294,188 C316,184 336,188 350,204 Z', K)
        + toes.map(([x, y]) => ln(`M${x - 13},${y + 2} q4,12 12,15`, Yl, 5)).join('');
    } };

  // ---------- Tampa Bay: the Sunshine Offer ----------
  out['tampa_bay_rays_alt_1979.png'] = { colors: ['#092C5C', '#8FBCE6'], about: 'St. Petersburg calls itself the Sunshine City and had a newspaper that bet on it. From 1910 the Evening Independent gave its paper away free on any day the sun did not shine. When it closed in 1986 it had paid up 296 times in 76 years, about four days a year. The sleeve patch is the sun in a hat folded from the paper, on a day when readers had to pay. It keeps the older sort of ray going, beside the one with wings.',
    svg: () => { const N = '#092C5C', K = '#051A38', L = '#8FBCE6', Ld = '#5B8FC2', W = '#FFFFFF', S = '#D4E2F0', Y = '#FFC93C', Yl = '#FFE792', O = '#F2872E', Od = '#D9611C';
      const cx = 250, cy = 306, ray = (r0, r1, w) => `M${-w},${-r0} C${-w * 1.3},${-(r0 + r1) / 2 - 6} ${w * 0.3},${-(r0 + r1) / 2 - 10} ${-w * 0.35},${-r1} C${w * 1.5},${-(r0 + r1) / 2 - 18} ${w * 1.2},${-(r0 + r1) / 2 + 10} ${w},${-r0} Z`;
      const RA = ray(118, 206, 25), RB = 'M-20,-118 L0,-178 L20,-118 Z', n = 14;
      const rays = g => range(n, i => i < 2 || i > n - 3 ? '' : at(cx, cy, i * 360 / n + 180 / n, 1, g(i)));
      const HAT = 'M250,20 C284,64 318,112 356,162 L356,200 C300,190 200,190 144,200 L144,162 C182,112 216,64 250,20 Z', BRIM = 'M104,164 C196,132 304,132 396,164 L402,232 C304,200 196,200 98,232 Z';
      const sil = (c, w) => rays(() => p(RA, c, w, c) + p(RB, c, w, c)) + dot(cx, cy, 124, c, w, c) + p(HAT, c, w, c) + p(BRIM, c, w, c);
      const text = range(5, j => ln(`M${226 - j * 24},${84 + j * 18} H243`, Ld, 4.5) + ln(`M259,${84 + j * 18} H${274 + j * 24}`, j === 2 || j === 1 ? 'none' : Ld, 4.5));
      const eye = p('M196,262 C206,248 228,248 234,266 C236,290 228,304 214,304 C200,304 192,284 196,262 Z', W, 6, K) + el(218, 281, 9, 14, K) + dot(215, 275, 3.6, W);
      return box(12, -8, 476, 552) + sil(N, 52) + sil(W, 34) + sil(L, 20) + sil(K, 9)
        + rays(() => p(RB, L, 6, K) + p(RA, O, 7, K) + ln('M-9,-126 C-12,-150 -4,-164 0,-182', Y, 7)) + dot(cx, cy, 124, Y, 9, K)
        + `<clipPath id="tb79f"><circle cx="${cx}" cy="${cy}" r="120"/></clipPath><g clip-path="url(#tb79f)">${f('M340,200 C366,300 320,400 220,430 H400 V200 Z', '#F9AE2B') + ln('M146,300 C148,344 170,376 196,394', Yl, 11)}</g>` + dot(cx, cy, 124, 'none', 9, K)
        + dot(178, 332, 21, O) + dot(322, 332, 21, O)
        + eye + ln('M266,286 C276,268 298,268 308,284', K, 9) + ln('M268,258 C280,246 298,248 306,258', K, 7)
        + p('M190,340 C214,356 286,356 310,340 C308,382 282,402 250,402 C218,402 192,382 190,340 Z', '#7A1F1A', 7, K) + clip('tb79m', 'M190,340 C214,356 286,356 310,340 C308,382 282,402 250,402 C218,402 192,382 190,340 Z', f('M190,336 C214,352 286,352 310,336 V352 C286,372 214,372 190,352 Z', W) + el(250, 402, 34, 20, '#E4574C')) + ln('M190,340 C214,356 286,356 310,340 C308,382 282,402 250,402 C218,402 192,382 190,340 Z M182,336 q6,2 10,8 M318,336 q-6,2 -10,8', K, 7)
        + ln('M240,318 q10,9 20,0', Od, 7)
        + p(HAT, W, 8, K) + clip('tb79h', HAT, f('M250,16 L400,170 H250 Z', S) + text + `<rect x="260" y="96" width="34" height="30" fill="${Ld}"/>` + ln('M250,20 V150', K, 5)) + ln(HAT, K, 8)
        + p(BRIM, W, 8, K) + `<path id="tb79p" d="M112,212 C200,180 300,180 388,212" fill="none"/><text ${SERIF} font-weight="700" font-size="37" fill="${N}" text-anchor="middle" textLength="246" lengthAdjust="spacingAndGlyphs"><textPath href="#tb79p" startOffset="50%">SUNSHINE</textPath></text>` + ln('M112,176 C200,147 300,147 388,176', Ld, 4) + ln('M112,219 C200,189 300,189 388,219', Ld, 4);
    } };

  // ---------- Rio: the kite from the hill ----------
  out['rio_de_janeiro_cariocas_alt_1979.png'] = { colors: ['#00508F', '#F2B705', '#155918'], about: 'A pipa is a kite of tissue paper on bamboo sticks, and in Rio a good many go up from the favelas, high on the hills with the wind coming off the sea. The cap insignia is one in the club\'s colors with an R pasted on, and the tail flies from the foot of the letter. Between 1962 and 1974 the authorities, most of that time under the military dictatorship that ruled Brazil from 1964 to 1985, tore down about 80 of Rio\'s favelas and moved some 140,000 people, many of them far from their work and the sea. In August 1979 an amnesty let political exiles come home.',
    svg: () => { const B = '#00508F', Bd = '#063457', Bl = '#4FA0D8', Y = '#F2B705', Yl = '#FFDC63', G = '#155918', Gl = '#4E9A3F', W = '#FFFFFF', S = '#DCE8F2', K = '#04213A', T = '#C98F3E';
      const A = -30, C = [226, 206], KT = 'M0,-226 L158,-128 L158,38 L0,236 L-158,38 L-158,-128 Z';
      const kt = s => at(C[0], C[1], A, 1, s);
      const TAILD = 'M340,404 C396,402 470,390 480,440 C486,492 400,500 330,476 C262,462 214,438 158,452 C116,462 92,482 56,470';
      const bow = (x, y, a, c, c2, k = 1) => at(x, y, a, k, p('M0,0 L-30,-19 L-34,15 Z', c, 6, K) + p('M0,0 L30,-15 L34,19 Z', c2, 6, K) + dot(0, 0, 6, W, 4, K));
      const bows = [[404, 402, -4, Y, Yl], [476, 428, 66, G, Gl], [420, 487, -8, Bl, B], [338, 478, 10, Y, Yl], [268, 460, 16, G, Gl], [198, 447, 2, Bl, B], [128, 460, -20, Y, Yl], [62, 472, 6, G, Gl]];
      const bs = (c, w) => bows.map(([x, y, a]) => at(x, y, a, 1, p('M0,0 L-30,-19 L-34,15 Z M0,0 L30,-15 L34,19 Z', c, w, c))).join('');
      const sil = (c, w) => kt(p(KT, c, w, c)) + ln(TAILD, c, w + 6) + bs(c, w);
      const R1 = 'M134,346 V92 H236 C286,92 318,122 318,166 C318,204 296,230 262,238 L340,402 L290,386 L212,242 H184 V346 Z';
      const RIN = 'M184,136 V198 H232 C254,198 266,186 266,167 C266,148 254,136 232,136 Z';
      const papers = f('M0,-226 L158,-128 V38 L0,236 L-158,38 V-128 Z', B) + f('M-158,-128 L0,-226 L158,-128 Z', Y) + f('M-158,38 H158 L0,236 Z', G) + f('M-158,-128 H-96 L-96,38 H-158 Z M96,-128 H158 V38 H96 Z', Bl) + f('M-158,38 L-80,38 L0,140 V236 Z', Gl) + f('M0,-226 L-158,-128 H-60 Z', Yl);
      return box(-2, -30, 540, 556) + sil(B, 52) + p('M300,396 L420,402 L466,424 L470,450 L424,482 L330,474 L250,444 Z', B, 20, B) + sil(W, 32) + f('M300,396 L420,402 L466,424 L470,450 L424,482 L330,474 L250,444 Z', W)
        + kt(p(KT, B, 9, K) + clip('rj79k', KT, papers + ln('M-158,-128 H158 M-158,38 H158 M0,-226 V236', T, 7) + ln('M-158,-128 H158 M-158,38 H158 M0,-226 V236', '#7A4F18', 1.6)) + ln(KT, K, 9) + ln('M0,-206 L141,-119 V31 L0,207 L-141,31 V-119 Z', W, 3, ' stroke-dasharray="1 11"'))
        + ln(TAILD, K, 9) + ln(TAILD, W, 3.5)
        + p(R1 + ' ' + RIN, K, 26, K).replace('<path', '<path fill-rule="evenodd"') + p(R1 + ' ' + RIN, W, 8, W).replace('<path', '<path fill-rule="evenodd"') + ln('M159,332 V114 H236 C272,114 293,134 293,167 C293,198 272,220 238,220 H176', B, 9) + ln('M236,240 L312,382', B, 9) + ln('M159,332 V114 H236 C272,114 293,134 293,167', Bl, 3) + ln('M238,244 L310,378', Bl, 3)
        + bows.map(b => bow(...b)).join('');
    } };

  // ---------- Santiago: las Mariposas ----------
  out['santiago_cibaenos_alt_1979.png'] = { colors: ['#0F6B4F', '#F2A33A', '#171775'], about: 'Three butterflies, for three sisters from the Cibao. Patria, Minerva and María Teresa Mirabal grew up at Ojo de Agua, near Salcedo, and worked in secret against the dictator Rafael Trujillo. Minerva\'s name in the underground was Mariposa, butterfly. On 25 November 1960, as they came back from visiting their jailed husbands in Puerto Plata, his men stopped their jeep and murdered them with their driver, Rufino de la Cruz. The regime called it a road accident and few believed it. Trujillo was shot dead six months later. The butterflies rest on a branch of coffee, which grows in the hills around the valley.',
    svg: () => { const G = '#0F6B4F', Gl = '#3FAE7F', Gd = '#084234', O = '#F2A33A', Ol = '#FFD08A', Od = '#D9731C', N = '#171775', Nl = '#4B53C9', Y = '#FFD700', W = '#FFFFFF', K = '#0B0B33', R = '#D8323C', C = '#FFF6DF';
      const FW = 'M8,-14 C22,-70 74,-124 132,-122 C156,-120 154,-96 146,-76 C136,-46 108,-12 66,4 C44,12 20,10 8,2 Z', HW = 'M8,4 C36,8 72,4 94,18 C116,34 110,66 90,80 C84,98 66,104 58,92 C36,88 14,54 8,20 Z';
      const fly = (id, m, l, d, spot) => flip0(ln('M4,-34 C10,-62 22,-80 40,-90', K, 6) + dot(41, -91, 6, K)
          + p(HW, l, 8, K) + clip(id + 'h', HW, f('M8,4 L60,20 L80,50 L56,64 Z', m) + ln('M10,8 L108,34 M10,10 L100,72 M10,12 L62,96', K, 5) + [[92, 36], [84, 62], [60, 80]].map(([x, y]) => dot(x, y, 7, spot)).join('')) + ln(HW, K, 8)
          + p(FW, m, 8, K) + clip(id + 'f', FW, f('M100,-140 C96,-90 120,-60 100,-10 L170,-40 V-140 Z', d) + f('M12,-10 C30,-50 60,-80 88,-90 C84,-60 70,-26 40,-4 Z', l) + ln('M10,-8 L126,-112 M10,-6 L146,-74 M10,-4 L112,-20 M40,-34 L96,-50', K, 5) + [[134, -100], [128, -72], [108, -40]].map(([x, y]) => dot(x, y, 7.5, spot)).join('')) + ln(FW, K, 8))
        + p('M0,-34 C10,-34 13,-24 9,-14 C14,10 10,44 0,62 C-10,44 -14,10 -9,-14 C-13,-24 -10,-34 0,-34 Z', K, 5, K) + ln('M-4,6 h8 M-4,18 h8 M-3,30 h6', spot, 4);
      const fs = (c, w) => flip0(p(FW, c, w, c) + p(HW, c, w, c) + ln('M4,-34 C10,-62 22,-80 40,-90', c, w * 0.8 + 6)) ;
      const P = [[250, 156, 0, 1.16], [122, 336, -30, 0.96], [378, 336, 30, 0.96]];
      const LF = 'M0,0 C26,-34 74,-40 112,-12 C80,22 30,28 0,0 Z';
      const lv = [[250, 420, 32, 1], [250, 420, 148, 1], [250, 400, 68, 0.86], [250, 400, 112, 0.86], [250, 300, -8, 1], [250, 300, 188, 1]];
      const lf = (c, w) => lv.map(([x, y, a, k]) => at(x, y, a, k, p(LF, c, w / k, c))).join('');
      const HUB = 'M150,190 H350 L380,330 L300,430 H200 L120,330 Z';
      const sil = (c, w) => p(HUB, c, w, c) + P.map(([x, y, a, k]) => at(x, y, a, k, fs(c, w / k))).join('') + lf(c, w);
      const leaf = lv.map(([x, y, a, k]) => at(x, y, a, k, p(LF, Gl, 7, K) + ln('M6,-2 C40,-10 70,-12 98,-11 M34,-8 l12,-14 M34,-8 l14,14 M60,-11 l12,-10 M60,-11 l14,12', Gd, 4.5))).join('');
      const berry = (x, y) => dot(x, y, 15, R, 6, K) + dot(x - 4, y - 5, 4, '#FF9A8E');
      return box(-76, -22, 652, 548) + sil(N, 50) + sil(Y, 34) + sil(C, 22) + p(HUB, G, 0, 'none') + ln('M250,250 V440', K, 14) + ln('M250,250 V440', Od, 6) + leaf
        + [[238, 396], [264, 400], [250, 376], [250, 420]].map(([x, y]) => berry(x, y)).join('') + berry(236, 262) + berry(264, 262)
        + at(...P[1], fly('sc79b', N, Nl, Od, Y)) + at(...P[2], fly('sc79c', G, Gl, N, Y)) + at(...P[0], fly('sc79a', O, Ol, N, W));
    } };

  return out;
};
