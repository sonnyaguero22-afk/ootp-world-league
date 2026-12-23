// 2008: Miami (a diving marlin with MIAMI lit up on its flank, in bars, over an arched name), San Antonio (the sun with a mustache from
// the library ceiling of Mission Concepción), Birmingham (a baron's coronet of hot iron, heaped with coal, with baseballs for its pearls)
// and Medellín (the bell mule at the head of a mule train). `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const el = (x, y, rx, ry, fill, w = 0, stroke = 'none') => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(rx)}" ry="${n1(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const clip = (id, d, inner, ex = '') => `<clipPath id="${id}"><path d="${d}"${ex}/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const onPath = (id, size, fill, fam, t, w, extra = '') => `<text font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}><textPath href="#${id}" startOffset="50%" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text>`;
  const def = (id, d) => `<path id="${id}" d="${d}" fill="none"/>`;
  const g = (tr, s) => `<g transform="${tr}">${s}</g>`;
  const at = (x, y, a, s, inner) => g(`translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${s})`, inner);
  const polar = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)];
  const even = ' fill-rule="evenodd"';

  // Letters as outlines on a 100-high grid, so that they can be bent: each word goes through a function (0..1 along, 0..1 down) -> [x, y]
  const GLYPH = { M: [82, '0,0 22,0 41,42 60,0 82,0 82,100 61,100 61,44 46,78 36,78 21,44 21,100 0,100'], I: [23, '0,0 23,0 23,100 0,100'], A: [74, '24,0 50,0 74,100 52,100 48,80 26,80 22,100 0,100', '37,24 44,62 30,62'],
    R: [66, '0,0 50,0 64,13 64,48 52,59 68,100 45,100 32,62 22,62 22,100 0,100', '22,18 38,18 42,22 42,41 38,45 22,45'], L: [54, '0,0 22,0 22,81 54,81 54,100 0,100'], N: [70, '0,0 22,0 49,56 49,0 70,0 70,100 48,100 21,44 21,100 0,100'],
    S: [62, '13,0 49,0 62,13 62,34 41,34 41,23 37,19 25,19 21,23 21,34 25,39 48,39 62,53 62,87 49,100 13,100 0,87 0,65 21,65 21,77 25,81 37,81 41,77 41,63 37,58 14,58 0,45 0,13'] };
  const bend = (word, gap, fn) => { const tot = [...word].reduce((n, c) => n + GLYPH[c][0] + gap, -gap); let x = 0;
    return [...word].map(c => { const [w, ...q] = GLYPH[c], d = q.map(r => { const v = r.split(' ').map(a => a.split(',').map(Number)), pts = [];
      v.forEach((a, i) => { const b = v[(i + 1) % v.length]; for (let k = 0; k < 6; k++) pts.push(fn((x + a[0] + (b[0] - a[0]) * k / 6) / tot, (a[1] + (b[1] - a[1]) * k / 6) / 100)); }); return 'M' + pts.map(z => z.map(n1).join(',')).join(' L') + ' Z'; }).join(' '); x += w + gap; return d; }).join(' '); };

  // ---------- Miami: the marlin lights up ----------
  out['miami_marlins_2008.png'] = { colors: ['#00A3E0', '#EF3340'],
    about: "A blue marlin has about fifteen pale cobalt stripes down each side, and it can change color fast. Look closely at the stripes on this one: they are lit up, and they spell Miami. The club has worn neon before, on the motel sign of 1965, but this time the fish wears it. It dives over the name with the bill first, which is the end it hunts with. In a Japanese study of what blue marlin had eaten, published in 2007, 130 of the animals found in their stomachs had been stabbed or slashed by a bill.",
    svg: () => { const B = '#00A3E0', BL = '#7FE3FF', BH = '#D9F8FF', N = '#0A4C86', NL = '#1674B8', ND = '#062F5C', K = '#04162E', R = '#EF3340', RL = '#FF7A7E', RD = '#A3121F', W = '#FFFFFF', S = '#C9DCE8', SD = '#8FB0C6';
      const CX = 226, CY = 340, RR = 224, A0 = 158, A1 = 47, KW = [[0, 11], [.12, 20], [.3, 37], [.55, 50], [.8, 56], [1, 50]];
      const hw = u => { for (let i = 1; i < KW.length; i++) if (u <= KW[i][0]) { const t = (u - KW[i - 1][0]) / (KW[i][0] - KW[i - 1][0]), s = t * t * (3 - 2 * t); return KW[i - 1][1] + (KW[i][1] - KW[i - 1][1]) * (t + s) / 2; } return 50; };
      // a point on the fish: u from tail to head, n outward (toward the back) in pixels
      const pt = (u, n) => { const a = (A0 + (A1 - A0) * u) * Math.PI / 180; return [CX + (RR + n) * Math.cos(a), CY - (RR + n) * Math.sin(a)]; }, P = (u, n) => pt(u, n).map(n1).join(',');
      const us = Array.from({ length: 25 }, (_, i) => i / 24), strip = (a, b) => 'M' + us.map(u => P(u, hw(u) * a)).join(' L') + ' L' + [...us].reverse().map(u => P(u, hw(u) * b)).join(' L') + ' Z', BODY = strip(1, -1);
      const [HX, HY] = pt(1, 0), head = s => at(HX, HY, 90 - A1, 1, s);
      const HEAD = 'M-8,-51 C30,-52 62,-38 88,-12 C140,-8 200,0 252,12 C200,16 150,18 112,18 L64,20 C92,26 118,28 140,30 C112,44 60,54 20,54 C8,54 0,52 -8,49 Z';
      const FIN = `M${P(.95, 48)} C${P(.98, 110)} ${P(.93, 150)} ${P(.80, 176)} C${P(.82, 130)} ${P(.76, 96)} ${P(.62, 80)} C${P(.5, 72)} ${P(.4, 62)} ${P(.27, 52)} L${P(.27, 28)} L${P(.6, 44)} L${P(.95, 44)} Z`;
      const FIN2 = `M${P(.17, 20)} C${P(.13, 34)} ${P(.09, 40)} ${P(.02, 42)} L${P(.06, 10)} Z`;
      const TAIL = 'M18,-13 C-8,-22 -34,-54 -46,-112 C-84,-74 -80,-32 -52,0 C-76,26 -82,56 -58,92 C-42,52 -10,20 18,13 Z', [TX, TY] = pt(0, 0), tail = s => at(TX, TY, 90 - A0, 1, s);
      const PEC = `M${P(.94, -34)} C${P(.86, -62)} ${P(.74, -84)} ${P(.58, -92)} C${P(.68, -72)} ${P(.76, -56)} ${P(.8, -36)} Z`;
      const X0 = 62, X1 = 470, arch = dy => (t, v) => { const m = 1 - Math.pow(2 * t - 1, 2), top = 290 - 104 * m, bot = 398 - 26 * m; return [X0 + (X1 - X0) * t, top + (bot - top) * v + dy]; };
      const NAME = bend('MARLINS', 9, arch(0)), LOW = bend('MARLINS', 9, arch(9));
      const CITY = bend('MIAMI', 17, (t, v) => { const u = .19 + .75 * t; return pt(u, hw(u) * (.66 - 1.3 * v)); });
      const sil = (c, w) => [BODY, FIN, FIN2, NAME, LOW].map(d => p(d, c, w, c)).join('') + head(p(HEAD, c, w, c)) + tail(p(TAIL, c, w, c));
      return box(-125, -58, 703, 488) + sil(K, 46) + sil(W, 32) + sil(K, 18) + p(`M${P(.1, 0)} L${P(.5, -20)} L${P(1, -20)} L480,300 L462,390 L240,378 L74,392 L60,316 Z`, ND, 24, K)
        + tail(p(TAIL, B, 9, K) + clip('mia8t', TAIL, p('M18,-2 C-30,-6 -52,-44 -50,-112 L-100,-60 L-90,0 Z', BL, 0, 'none', ' opacity=".55"') + p('M20,14 C-10,22 -38,50 -54,94 L-40,100 L30,30 Z', N) + ln('M-6,-14 C-28,-34 -42,-62 -50,-92 M-20,-8 C-44,-24 -58,-46 -64,-68 M-6,12 C-30,26 -48,46 -60,72 M-22,8 C-42,20 -58,34 -66,52', N, 4)) + p(TAIL, 'none', 9, K))
        + p(FIN, B, 9, K) + clip('mia8f', FIN, p(`M${P(.95, 48)} C${P(.97, 104)} ${P(.93, 150)} ${P(.80, 176)} L${P(1.05, 170)} L${P(1.05, 40)} Z`, BL) + range(11, i => { const u = .36 + i * .055; return ln(`M${P(u, 40)} C${P(u + .01, 70)} ${P(u - .02, 110)} ${P(u - .08, 170)}`, N, 4.5); }) + p(`M${P(.27, 30)} L${P(.27, 58)} L${P(.6, 62)} L${P(.96, 66)} L${P(.96, 40)} Z`, N, 0, 'none', ' opacity=".55"')) + p(FIN, 'none', 9, K)
        + p(FIN2, B, 7, K)
        + p(BODY, N, 9, K) + clip('mia8b', BODY, p(strip(1.05, .7), NL) + p(strip(-.62, -1.05), S) + p(strip(-.84, -1.05), SD) + p(strip(-.52, -.64), B)) + p(BODY, 'none', 9, K)
        // the stripes, lit
        + clip('mia8c', BODY, p(CITY, B, 19, B, even + ' opacity=".45"')) + p(CITY, B, 11, B, even) + p(CITY, BH, 0, 'none', even) + clip('mia8l', CITY, p(strip(-.1, -.8), BL), ' clip-rule="evenodd"')
        + head(p(HEAD, N, 9, K) + clip('mia8h', HEAD, p('M-20,-60 C40,-54 74,-34 96,-8 L252,10 L250,4 L100,-24 L20,-70 Z', NL) + p('M-14,30 C20,22 44,16 64,20 C92,26 118,28 146,30 L60,70 H-14 Z', S) + p('M-14,42 C40,46 90,40 146,30 L60,70 H-14 Z', SD) + p('M88,4 L250,12 L112,20 L64,20 Z', ND) + ln('M100,-6 L212,8', BL, 4)) + p(HEAD, 'none', 9, K)
          + ln('M112,18 L58,20 C48,19 40,14 34,8', K, 7) + dot(42, -13, 15.5, '#FFD54A', 7, K) + dot(45, -12, 7, K) + dot(48, -16, 3, W) + p('M18,-34 C36,-34 54,-26 66,-14 L62,-10 C48,-20 34,-24 20,-24 Z', K, 5, K)
          + ln('M4,-36 C16,-14 16,18 0,42', K, 6) + ln('M-6,-30 C4,-12 4,12 -8,34', B, 4))
        + p(PEC, B, 8, K) + clip('mia8p', PEC, p(`M${P(.94, -34)} C${P(.84, -54)} ${P(.72, -74)} ${P(.58, -92)} L${P(.8, -30)} Z`, BL, 0, 'none', ' opacity=".7"') + ln(`M${P(.86, -44)} C${P(.8, -60)} ${P(.74, -72)} ${P(.64, -86)}`, N, 3.5))
        // the name
        + p(LOW, K, 15, K) + p(NAME, K, 15, K) + p(LOW, RD, 0, 'none', even) + p(NAME, K, 5, K, even) + p(NAME, R, 0, 'none', even) + clip('mia8n', NAME, p('M40,180 H500 V330 C380,276 160,276 40,330 Z', RL, 0, 'none', ' opacity=".38"'), ' clip-rule="evenodd"'); } };

  // ---------- San Antonio: the sun of Mission Concepción ----------
  out['san_antonio_missions_2008.png'] = { colors: ['#002E5F', '#D5B079', '#FFFFFF'],
    about: "This sun looks down from the library ceiling at Mission Concepción. It used to be so dirty that people could make out only one eye, and they called it the Eye of God. In 1988 conservators cleaned it and found the second eye, a mustache and a goatee. So either it is not God, or God is from San Antonio. Nobody knows whose face it is. One guess is a mestizo, somebody with both Spanish and Indian ancestors. The painters were Indians of the missions who learned the trade from the Franciscans, and they had four colors to put on wet plaster: yellow, red, black and blue. The club's tan and navy do for two of them.",
    svg: () => { const N = '#002E5F', NL = '#1F5A9A', K = '#001530', T = '#D5B079', TL = '#EFD6A6', TH = '#FBEFD2', TD = '#A77F45', TX = '#7C5A2B', R = '#B5452A', RL = '#D9704A', W = '#FFFFFF', C = 250;
      const flame = 'M-27,-176 C-30,-204 -10,-214 -14,-236 C-16,-250 -8,-262 6,-274 C4,-256 20,-246 20,-226 C20,-208 32,-200 27,-176 Z', spike = 'M-25,-176 L0,-258 L25,-176 Z';
      const rays = f => range(20, i => g(`translate(${C} ${C}) rotate(${i * 18})`, f(i % 2 ? spike : flame, i % 2)));
      const m = s => s + g('translate(500 0) scale(-1 1)', s);
      const FACE = 'M250,122 C322,122 372,170 374,238 C376,306 326,374 250,376 C174,374 124,306 126,238 C128,170 178,122 250,122 Z';
      const sil = (c, w) => rays(d => p(d, c, w, c)) + dot(C, C, 186, c, w, c);
      const MU = 'M250,298 C236,286 214,288 200,300 C188,310 172,310 162,300 C156,292 160,282 168,284 C152,274 140,290 146,306 C154,328 190,334 216,324 C232,318 244,312 250,312 Z';
      return box(-44, -44, 588, 588) + sil(K, 44) + sil(W, 31) + sil(K, 17)
        + rays((d, s) => p(d, s ? R : T, 8, K) + (s ? p('M0,-250 L18,-190 H0 Z', RL) : p('M4,-266 C2,-252 14,-244 14,-226 C14,-210 24,-200 20,-184 L2,-184 C8,-206 -2,-216 2,-236 Z', TL) + p('M-20,-184 C-22,-204 -6,-212 -9,-232 C2,-216 -8,-204 -6,-184 Z', TD)))
        + dot(C, C, 187, N, 9, K) + dot(C, C, 177, 'none', 4, T)
        + def('sa8t', `M${polar(C, C, 143, 190).map(n1)} A143,143 0 0 1 ${polar(C, C, 143, 350).map(n1)}`) + def('sa8b', `M${polar(C, C, 168, 160).map(n1)} A168,168 0 0 0 ${polar(C, C, 168, 20).map(n1)}`)
        + dot(C, C, 133, K) + p(FACE, T)
        + clip('sa8f', FACE, p('M250,110 C330,130 352,200 344,262 C338,318 306,356 250,380 H390 V110 Z', TD, 0, 'none', ' opacity=".55"') + p('M250,122 C190,122 140,160 128,226 C150,180 190,150 262,146 C300,146 330,160 350,182 C330,140 296,122 250,122 Z', TL) + el(180, 282, 30, 20, RL) + el(320, 282, 30, 20, R) + el(174, 276, 14, 8, TL)
          // cracked plaster
          + ln('M226,122 L232,140 L222,154 L228,168 M360,196 L344,204 L340,220 L326,226 M150,330 L166,336 L172,350 M232,140 L246,146 M134,214 L150,220', TX, 3))
        + p(FACE, 'none', 8, K)
        // brows that run into the nose
        + p('M252,196 C262,180 296,166 324,176 C340,182 350,194 354,206 C330,194 296,194 278,208 C270,216 268,232 270,250 L260,250 C256,232 250,214 250,204 C250,214 244,232 240,250 L230,250 C232,232 230,216 222,208 C204,194 170,194 146,206 C150,194 160,182 176,176 C204,166 238,180 248,196 Z', N, 5, K)
        + m(p('M160,236 C174,216 206,214 222,238 C206,252 176,254 160,236 Z', TH, 6, K) + dot(194, 233, 12.5, NL, 4, K) + dot(194, 233, 5.5, K) + dot(198, 228, 3.4, W) + ln('M156,236 C172,210 208,208 226,238', K, 8) + ln('M170,256 C184,262 200,262 212,256', TX, 4))
        + p('M240,214 C240,240 232,256 228,268 C226,282 240,288 250,288 C260,288 274,282 272,268 C268,256 260,240 260,214 C256,206 244,206 240,214 Z', TL) + p('M252,210 C254,240 262,256 262,270 C262,280 256,286 250,288 C262,288 274,282 272,268 C268,256 260,240 260,214 Z', TD) + ln('M232,256 C222,268 226,284 240,284 M268,256 C278,268 274,284 260,284 M242,285 Q250,291 258,285', K, 6)
        + p('M222,322 C236,316 264,316 278,322 C270,340 230,340 222,322 Z', R, 6, K) + ln('M224,324 Q250,332 276,324', K, 4)
        + m(p(MU, N, 6, K) + ln('M240,304 C226,296 214,298 204,308 C190,320 172,318 160,310', NL, 5))
        + p('M232,346 C240,340 260,340 268,346 C268,362 260,376 250,390 C240,376 232,362 232,346 Z', N, 6, K) + ln('M250,350 V372', NL, 5)
        + onPath('sa8t', 48, W, 'Goudy Stout, Rockwell Extra Bold, DejaVu Serif, serif', 'MISSIONS', 372, halo(K, 7))
        + onPath('sa8b', 29, TL, 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif', 'SAN ANTONIO', 268, halo(K, 5)) + [172, 8].map(a => at(...polar(C, C, 155, a), 0, 1, p('M0,-11 L8,0 L0,11 L-8,0 Z', R, 3, TL))).join(''); } };

  // ---------- Birmingham: the coal baron's coronet ----------
  out['birmingham_barons_2008.png'] = { colors: ['#C75B12', '#3A3A3C', '#FFFFFF'],
    about: "A British baron has the plainest coronet of all the lords: a circle of metal with six silver balls on it, and in pictures only four of them show. It was hard for a ballclub to look at that and think of anything else. So for its first redesign Birmingham has crowned its barons. Theirs were barons of mines and furnaces, so the circle is iron, still hot, and where a lord has a cap they get a heap of coal. The white band at the bottom is ermine, the fur of lords' robes. Not everybody in those mines was there for wages. Alabama leased prisoners to the coal companies around Birmingham until June 30, 1928, and it was the last state to stop.",
    svg: () => { const O = '#C75B12', OL = '#F08A2C', OH = '#FFC55A', OD = '#8A3808', OX = '#5C2203', G = '#3A3A3C', GL = '#66686E', GH = '#A3A7B0', GD = '#232326', K = '#0E0E10', W = '#FFFFFF', S = '#D5D8DE', SD = '#9BA0AA';
      const BAND = 'M46,238 Q250,316 454,238 L444,372 Q250,446 56,372 Z', FUR = 'M46,360 Q250,436 454,360 C482,362 488,418 460,426 Q250,504 40,426 C12,418 18,362 46,360 Z';
      const HEAP = 'M70,250 L84,196 L112,186 L122,138 L160,124 L176,82 L222,74 L250,42 L292,66 L330,84 L342,124 L382,140 L390,186 L418,198 L430,250 Q250,320 70,250 Z';
      const BALL = [[50, 214], [156, 236], [344, 236], [450, 214]], BR = 41;
      const sil = (c, w) => [BAND, FUR, HEAP].map(d => p(d, c, w, c)).join('') + BALL.map(([x, y]) => dot(x, y, BR, c, w, c)).join('') + L.map(([x, y, s]) => dot(x, y, 36 * s, c, w, c)).join('');
      // a lump of coal: outline, lit top face, dark side
      const V = [['-44,6 -30,-28 4,-40 36,-24 46,10 24,36 -20,34', '-30,-28 4,-40 36,-24 10,-6', '10,-6 36,-24 46,10 24,36'], ['-40,-10 -14,-38 26,-34 46,-4 32,32 -8,40 -38,22', '-40,-10 -14,-38 26,-34 4,-8', '4,-8 26,-34 46,-4 32,32'], ['-46,-2 -24,-34 20,-38 44,-14 40,20 6,40 -34,30', '-46,-2 -24,-34 20,-38 -4,-4', '-4,-4 20,-38 44,-14 40,20 6,40']];
      const lump = (x, y, s, a, k) => { const q = v => 'M' + v.split(' ').join(' L') + ' Z', v = V[k]; return at(x, y, a, s, p(q(v[0]), G, 7, K) + p(q(v[1]), GL) + p(q(v[2]), GD) + ln('M' + v[1].split(' ').slice(0, 3).join(' L'), GH, 4) + p(q(v[0]), 'none', 7, K)); };
      const L = [[250, 84, 1.08, 4, 0], [196, 112, .95, -20, 1], [306, 116, 1, 24, 2], [146, 160, .98, -10, 2], [252, 152, 1.1, 30, 1], [356, 164, .98, 12, 0], [104, 216, .86, 0, 0], [198, 190, 1.05, -34, 2], [306, 194, 1.08, 8, 1], [398, 218, .86, 30, 2], [250, 240, 1.1, 0, 0], [148, 246, 1, 16, 1], [352, 248, 1, -20, 2]];
      const ember = (x, y, s) => at(x, y, 0, s, p('M-12,8 L-4,-10 L10,-6 L13,8 L0,14 Z', OL, 4, OD) + p('M-4,4 L0,-5 L7,-1 L5,7 Z', OH));
      const ball = ([x, y], i) => at(x, y, [-24, -10, 10, 24][i], 1, dot(0, 0, BR, W, 9, K) + clip('bh8b' + i, `M-${BR},0 a${BR},${BR} 0 1 0 ${2 * BR},0 a${BR},${BR} 0 1 0 ${-2 * BR},0 Z`, p('M-50,14 C-20,34 22,30 50,-8 V60 H-50 Z', S) + p('M-50,30 C-16,46 26,40 50,12 V60 H-50 Z', SD) + [-1, 1].map(k => ln(`M${k * 40},-34 C${k * 10},-16 ${k * 10},16 ${k * 40},34`, O, 4) + range(6, j => { const t = -25 + j * 10, xx = k * (18 + t * t * .017); return ln(`M${n1(xx - k * 6)},${t - 3} L${n1(xx + k * 5)},${t + 2}`, O, 3.6); })).join('')) + dot(0, 0, BR, 'none', 9, K));
      const FF = 'Bernard MT Condensed, Rockwell Extra Bold, DejaVu Serif, serif';
      const spot = (x, y, a) => at(x, y, a, 1, p('M0,-14 C5,-4 8,6 5,14 L0,8 L-5,14 C-8,6 -5,-4 0,-14 Z', K));
      return box(-20, 14, 540, 480) + sil(K, 46) + sil(W, 32) + sil(K, 18)
        + p(HEAP, OX, 8, K) + L.map(l => lump(...l)).join('') + [[222, 134, 1], [284, 158, .9], [174, 176, .8], [330, 150, .8], [226, 212, 1], [286, 226, .9], [122, 188, .7], [382, 194, .75]].map(q => ember(...q)).join('')
        // the iron, hottest at the foot
        + p(BAND, O, 10, K) + clip('bh8i', BAND, p('M30,330 Q250,408 470,330 V470 H30 Z', OL) + p('M30,222 Q250,304 470,222 V244 Q250,326 30,244 Z', OH) + p('M30,246 Q250,328 470,246 V262 Q250,344 30,262 Z', OD) + p('M40,220 L74,220 L84,400 L40,400 Z', OD, 0, 'none', ' opacity=".5"') + p('M460,220 L426,220 L416,400 L460,400 Z', OD, 0, 'none', ' opacity=".6"') + range(17, i => { const x = 58 + i * 24, k = (x - 250) / 204; return dot(x, 299 - 39 * k * k - 1, 6.5, OH, 3, OX); })) + p(BAND, 'none', 10, K)
        + def('bh8n', 'M66,362 Q250,428 434,362') + g('translate(0 6)', onPath('bh8n', 98, K, FF, 'BARONS', 322, halo(K, 14))) + onPath('bh8n', 98, W, FF, 'BARONS', 322, halo(K, 11))
        + p(FUR, W, 9, K) + clip('bh8f', FUR, p('M10,404 Q250,488 490,404 V520 H10 Z', S) + p('M10,418 Q250,500 490,418 V520 H10 Z', SD)) + p(FUR, 'none', 9, K)
        + spot(48, 392, 14) + spot(78, 408, 12) + spot(452, 392, -14) + spot(422, 408, -12) + def('bh8c', 'M96,428 Q250,480 404,428') + onPath('bh8c', 40, G, 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif', 'BIRMINGHAM', 284)
        + BALL.map(ball).join(''); } };

  // ---------- Medellín: the bell mule ----------
  out['medellin_paisas_2008.png'] = { colors: ['#006633', '#FFD100', '#FFFFFF'],
    about: "Before the trains and the roads, Antioquia moved by mule. The arrieros, the muleteers, drove long files of them over the mountains with tools, clothes and later coffee, and the Paisas who went off to settle new country went the same way. At the head of the file walked the mula campanera, the bell mule, and the others followed her to the sound of it. The mules people were fondest of had sayings embroidered on their headbands, and she was often one of them. She is the new mark, with the club's name for a collar and the city's on the bell. She does not look as if she would take advice. There are still mules at work in the hills southwest of the city. In 1990 the club put down its flowers and picked up an axe, and now it has put down the axe.",
    svg: () => { const G = '#006633', GL = '#1E9A58', GH = '#7FD3A0', GD = '#00401F', K = '#001F10', Y = '#FFD100', YL = '#FFEB85', YD = '#D09500', C = '#F5E8C8', CD = '#D4BE8E', CX = '#A78F5E', W = '#FFFFFF', P = '#D98A7A', PD = '#A9584C';
      const HEAD = 'M286,66 C254,62 230,76 214,98 C186,130 156,164 122,194 C94,210 68,226 60,252 C54,274 60,292 74,302 C78,322 100,336 126,330 C150,326 168,312 182,300 C202,300 222,304 240,312 L236,372 H452 C452,300 440,214 404,146 C378,100 336,70 286,66 Z';
      const E1 = 'M262,82 C228,46 206,-6 216,-74 C254,-46 288,4 302,72 C292,86 276,90 262,82 Z', E2 = 'M306,76 C300,24 322,-34 372,-76 C390,-22 378,38 346,96 C330,96 314,88 306,76 Z';
      const MANE = 'M300,58 L318,34 L330,64 L356,46 L360,80 L388,70 L386,104 L414,100 L406,134 L436,136 L422,168 L452,178 L434,204 L464,220 L442,242 L470,262 L446,280 L472,304 L440,330 L400,200 L330,90 Z';
      const COL = 'M182,330 Q340,390 496,330 L514,432 Q340,498 164,432 Z';
      const BELL = 'M280,466 C286,452 394,452 400,466 C402,496 418,520 448,536 C458,544 458,564 446,570 Q340,602 234,570 C222,564 222,544 232,536 C262,520 278,496 280,466 Z';
      const sil = (c, w) => [HEAD, E1, E2, MANE, COL, BELL].map(d => p(d, c, w, c)).join('') + el(340, 582, 30, 22, c, w, c);
      const FF = 'Showcard Gothic, Rockwell Extra Bold, DejaVu Serif, serif';
      const strap = (d, w = 17) => ln(d, K, w + 11) + ln(d, Y, w) + g('translate(-1 -3)', ln(d, YL, w * .28));
      const ring = (x, y) => dot(x, y, 14, 'none', 17, K) + dot(x, y, 14, 'none', 8, W);
      return box(34, -96, 502, 722) + sil(K, 46) + sil(W, 32) + sil(K, 18) + p('M150,312 L250,290 L250,350 L190,346 Z', K, 10, K)
        + p(E2, GD, 9, K) + p('M322,64 C318,24 334,-14 362,-44 C370,-8 360,30 340,70 Z', P) + p('M322,64 C318,24 334,-14 362,-44 C346,-10 338,30 338,70 Z', PD)
        + p(MANE, Y, 9, K) + clip('md8m', MANE, ln('M318,60 C380,96 424,180 440,330', YD, 26))
        + el(340, 580, 28, 22, YD, 8, K) + el(334, 586, 12, 6, YL)
        + p(HEAD, G, 10, K) + clip('md8h', HEAD, p('M286,66 C254,62 230,76 214,98 C186,130 156,164 122,194 L150,204 C190,170 214,132 246,106 C290,78 350,96 400,160 L420,140 L330,60 Z', GL) + p('M240,312 C262,302 296,282 306,232 C320,280 316,340 290,380 H230 Z', GD) + p('M182,300 C216,296 250,276 266,236 C280,270 262,300 240,316 Z', GD) + p('M452,380 C452,300 430,200 392,140 C404,220 400,310 384,380 Z', GD)
          // the pale muzzle
          + p('M40,200 L122,190 C136,206 150,232 156,262 C162,284 176,296 190,304 L120,350 L40,320 Z', C) + p('M58,284 C90,300 130,296 160,276 L190,304 L120,350 L50,320 Z', CD) + ln('M140,176 C160,150 184,126 204,104', GH, 8))
        + p(HEAD, 'none', 10, K)
        // nostril and mouth, set
        + p('M80,244 C86,228 106,226 110,238 C112,250 98,264 86,262 C80,258 78,252 80,244 Z', K, 4, K) + ln('M72,232 C84,214 108,212 120,226', CX, 6) + ln('M72,302 C92,294 118,296 140,284 C148,280 152,272 150,264', K, 9) + ln('M92,318 C104,322 118,320 128,314', CX, 5)
        + [[118, 262], [128, 250], [120, 276]].map(([x, y]) => dot(x, y, 3, CX)).join('')
        // the eye, not taking advice
        + p('M196,170 C208,150 236,146 254,162 C246,180 214,188 196,170 Z', W, 7, K) + dot(224, 166, 11.5, YD, 3, K) + dot(222, 166, 6, K) + dot(219, 162, 2.8, W) + p('M184,156 C204,136 238,132 266,152 L262,164 C238,150 212,154 188,170 Z', GD, 6, K) + ln('M206,188 C222,192 240,188 252,178', GD, 6)
        // near ear and forelock
        + p(E1, G, 9, K) + clip('md8e', E1, p('M216,-74 C206,-6 228,46 262,82 L240,90 L190,0 Z', GL)) + p('M264,64 C238,34 224,-4 228,-44 C254,-16 276,20 284,60 C278,68 270,70 264,64 Z', P, 5, K) + p('M264,64 C238,34 224,-4 228,-44 C240,-8 256,28 274,66 C270,68 266,66 264,64 Z', PD)
        + p('M300,66 C282,52 262,56 250,70 L228,80 L246,88 L222,106 L250,104 L238,128 C264,122 290,102 300,66 Z', Y, 8, K) + ln('M290,72 C276,78 262,90 250,112', YD, 5)
        // halter
        + strap('M138,182 C160,206 172,244 172,296') + strap('M166,232 C210,226 252,214 284,196') + strap('M306,92 C300,130 294,164 284,196 C288,230 280,276 252,308') + ring(284, 198) + ring(165, 232)
        // the collar
        + p(COL, Y, 10, K) + clip('md8c', COL, p('M170,326 Q340,396 510,326 V344 Q340,414 170,344 Z', G) + p('M150,416 Q340,486 528,416 V510 H150 Z', G) + p('M150,408 Q340,478 528,408 V417 Q340,487 150,417 Z', K) + p('M160,344 Q340,414 520,344 V352 Q340,422 160,352 Z', K) + p('M160,340 L196,340 L184,450 L150,440 Z M520,340 L482,340 L494,450 L530,440 Z', YD, 0, 'none', ' opacity=".7"')) + p(COL, 'none', 10, K)
        + def('md8n', 'M172,418 Q340,482 508,418') + g('translate(0 5)', onPath('md8n', 90, K, FF, 'PAISAS', 292, halo(K, 14))) + onPath('md8n', 90, W, FF, 'PAISAS', 292, halo(K, 11))
        // the bell
        + p(BELL, Y, 9, K) + clip('md8b', BELL, p('M282,460 C296,506 282,536 250,580 L220,580 V460 Z', YL) + p('M384,456 C384,504 402,536 432,584 H470 V456 Z', YD)) + p(BELL, 'none', 9, K) + ln('M284,488 Q340,500 396,488', YD, 5)
        + def('md8t', 'M236,562 Q340,590 444,562') + onPath('md8t', 39, GD, 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif', 'MEDELLÍN', 184); } };

  return out;
};
