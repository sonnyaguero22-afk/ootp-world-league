// 1988: the two clubs that join, Asunción and Colombo, and the season's All-Star Game in Medellín. Each has an outline of
// its own; `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
  const fit = w => ` textLength="${w}" lengthAdjust="spacingAndGlyphs"`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const mirror = s => `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const at = (cx, cy, r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
  const P = q => q.map(n1).join(',');

  // ---------- Asunción: the hummingbird on wings of ñandutí ----------
  out['asuncion_guaranies.png'] = { colors: ['#A63A1E', '#F2E6CF', '#FFFFFF'],
    about: 'A hummingbird on wings of ñandutí, the lace of Paraguay, worked in circles on threads that spread like the spokes of a wheel. Its name is Guaraní and has to do with a spider\'s web. The thread technique probably came with the Spanish, by way of Tenerife, and Itauguá, a town about 30 kilometers from Asunción, is known for it. The bird is maino\'i in the language of the Mbyá, one of the Guaraní peoples: in their account of the creation it flutters about the first father, Ñamandu, and feeds him while he makes himself out of the dark. The Mbyá kept those texts to themselves until León Cadogan, whom they trusted, wrote them down; they were published in 1959. The red is the country\'s earth. Most Paraguayans, whatever their ancestry, speak Guaraní beside Spanish. The club joined in 1988, under the dictatorship of Alfredo Stroessner, who had ruled since 1954, almost all of it under a state of siege, and who had himself elected for an eighth term that February. In the 1970s his government was accused at the United Nations of genocide against the Aché, an indigenous people of the eastern forests. He was overthrown in February 1989.',
    svg: () => { const R = '#A63A1E', RL = '#CC5A36', RH = '#E98A62', RD = '#74230F', K = '#2E0D06', C = '#F2E6CF', CL = '#FFFAEE', CD = '#D3BB93', W = '#FFFFFF', FN = 'Cooper Black, Goudy Stout, Rockwell Extra Bold, DejaVu Serif, serif';
      // a wing: a sector of lace with a scalloped edge
      const edge = (cx, cy, a0, a1, r, n) => { const s = (a1 - a0) / n; let d = `M${P([cx, cy])} L${P(at(cx, cy, r, a0))}`; for (let i = 0; i < n; i++) d += ` A${n1(r * s * Math.PI / 360 * 1.08)} ${n1(r * s * Math.PI / 360 * 1.25)} ${n1(a0 + s * (i + .5) + 90)} 0 1 ${P(at(cx, cy, r, a0 + s * (i + 1)))}`; return d + ' Z'; };
      const wing = (cx, cy, a0, a1, r, n, shade) => { const s = (a1 - a0) / n, c = shade ? CD : C, h = shade ? C : CL; let g = p(edge(cx, cy, a0, a1, r, n), c, 10, K);
        const ringd = (r0, r1) => `M${P(at(cx, cy, r0, a0 + 1))} L${P(at(cx, cy, r1, a0 + 1))} A${r1} ${r1} 0 0 1 ${P(at(cx, cy, r1, a1 - 1))} L${P(at(cx, cy, r0, a1 - 1))} A${r0} ${r0} 0 0 0 ${P(at(cx, cy, r0, a0 + 1))} Z`;
        g += p(ringd(r * .60, r * .9), shade ? RD : R) + p(ringd(r * .32, r * .53), shade ? RD : R);
        for (let i = 0; i < n; i++) { const m = a0 + s * (i + .5), q = (rr, da) => P(at(cx, cy, r * rr, m + s * da));
          g += p(`M${q(.585, 0)} C${q(.70, -.52)} ${q(.82, -.46)} ${q(.915, 0)} C${q(.82, .46)} ${q(.70, .52)} ${q(.585, 0)} Z`, h) + ln(`M${q(.66, 0)} L${q(.84, 0)}`, shade ? RD : R, 5)
            + p(`M${q(.54, -.5)} L${q(.31, 0)} L${q(.54, .5)} Z`, c) + ln(`M${q(.52, -.5)} L${q(.33, 0)} L${q(.52, .5)}`, h, 3)
            + dot(...at(cx, cy, r * 1.0, m), r * .036, shade ? RD : R) + ln(`M${q(.9, -.5)} L${q(1, -.5)}`, shade ? RD : R, 3); }
        return g + p(edge(cx, cy, a0, a1, r, n), 'none', 6, K); };
      const W1 = [262, 262, 172, 266, 236, 8], W2 = [318, 262, -13, 50, 172, 5];
      const BODY = 'M352,164 C330,146 296,150 280,176 C268,198 256,214 238,236 C206,272 190,312 180,366 C196,384 224,380 246,368 C298,346 344,304 356,252 C360,232 372,222 378,206 C382,188 370,172 352,164 Z';
      const BEAK = 'M372,176 C410,164 450,146 496,116 C466,156 424,188 378,204 Z';
      const TAIL = ['M196,350 C160,366 116,376 66,372 C100,398 158,404 206,380 Z', 'M200,362 C176,388 140,410 96,420 C136,436 186,420 220,382 Z', 'M212,368 C202,398 184,420 154,444 C196,440 228,412 240,374 Z'];
      const NAME = (c, extra = '', dx = 0, dy = 0) => `<g transform="translate(${dx} ${dy})"><text font-family="${FN}" font-size="92" fill="${c}" text-anchor="middle"${extra}><textPath href="#asu88n" startOffset="50%" textLength="452" lengthAdjust="spacingAndGlyphs">GUARANÍES</textPath></text></g>`;
      const CITY = (c, extra = '') => `<text font-family="Bahnschrift, DejaVu Sans, sans-serif" font-weight="bold" font-size="31" fill="${c}" text-anchor="middle"${extra}><textPath href="#asu88c" startOffset="50%" textLength="244" lengthAdjust="spacingAndGlyphs">ASUNCIÓN 1988</textPath></text>`;
      const TAB = 'M104,486 C200,502 300,502 396,486 L382,534 C296,548 204,548 118,534 Z';
      const sil = (c, w) => [edge(...W1), edge(...W2), BODY, BEAK, ...TAIL, TAB].map(d => p(d, c, w, c)).join('') + NAME(c, halo(c, w + 6), 0, 3);
      // body feathers, laid from the tail up to the throat
      const F = []; for (let v = 0; v < 9; v++) for (let u = -3; u <= 3; u++) { const t = v / 8, x = 208 + 112 * t + u * 23 * .72 + (v % 2) * 8, y = 360 - 150 * t + u * 23 * .69 + (v % 2) * 8; F.push([x, y, u, v]); }
      return `<path id="asu88n" d="M14,474 C160,498 340,498 486,474" fill="none"/><path id="asu88c" d="M104,520 C200,534 300,534 396,520" fill="none"/>` + box(-14, 8, 528, 552)
        + sil(K, 40) + sil(W, 27) + sil(K, 12)
        + wing(...W2, 1)
        + TAIL.map((d, i) => p(d, [RD, R, RL][i], 8, K)).join('') + ln('M92,380 C130,386 170,384 198,372 M124,418 C158,410 186,394 206,378 M178,428 C200,410 216,396 226,382', C, 4)
        + p(BEAK, K, 9, K) + ln('M384,186 C424,172 456,152 480,134', CD, 5)
        + p(BODY, R, 9, K) + clip('asu88b', BODY, F.map(([x, y, u, v]) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(136)">${p('M-15,-12 C-17,6 -9,17 0,21 C9,17 17,6 15,-12 Z', u > 1 ? RD : u > -1 ? R : RL, 3.5, u > 1 ? K : RD)}${u < 0 ? ln('M0,-4 V10', RH, 3) : ''}</g>`).join('')
          // the crown, and the pale throat
          + p('M300,140 L390,150 L384,196 C356,190 328,200 306,222 C290,214 276,206 262,206 Z', R) + p('M282,176 C296,152 330,146 352,164 L366,172 C340,166 308,174 288,206 Z', RL) + ln('M300,170 C314,158 332,156 346,164', RH, 5)
          + p('M384,194 C356,196 334,206 318,226 C312,256 326,276 350,286 L390,240 Z', C, 5, K) + range(3, j => range(3 - j % 2, i => { const x = 342 + i * 17 - j * 3 + (j % 2) * 8, y = 214 + j * 19 + i * 1; return p(`M${x - 8},${y} C${x - 7},${y + 12} ${x + 7},${y + 12} ${x + 8},${y}`, CL, 3.5, CD); })))
        + p(BODY, 'none', 6, K)
        + dot(340, 185, 12, K, 4, C) + dot(344, 182, 3.8, W) + p('M318,174 C330,164 346,164 362,176 L358,181 C346,174 332,173 320,180 Z', RD, 4, K)
        + wing(...W1, 0)
        // the shoulder over the root of the wing
        + p('M296,244 C284,226 258,228 244,244 C230,262 232,288 250,298 C274,300 298,274 296,244 Z', RL, 7, K) + ln('M254,252 C262,242 276,240 284,248 M250,274 C258,262 274,258 284,264', RH, 5)
        // the name
        + p(TAB, RD, 8, K) + NAME(K, halo(K, 20), 0, 4) + NAME(RD, halo(RD, 5), 0, 5) + NAME(C) + `<clipPath id="asu88u"><path d="M0,400 H500 V452 C340,472 160,472 0,452 Z"/></clipPath><g clip-path="url(#asu88u)">${NAME(W)}</g>`
        + CITY(C); } };

  // ---------- Colombo: the naga with five hoods ----------
  out['colombo_cobras.png'] = { colors: ['#5E7A1F', '#F2B632', '#FFFFFF'],
    about: 'A naga, the cobra with many hoods that Sri Lanka has carved in stone since ancient times: with five hoods it was set beside ponds and reservoirs, where it watched over the water, and with seven on the guardstones at the doors of shrines. This one is painted, with the round eyes and bright colors of the island\'s carved wooden masks, one of which is the cobra demon, Naga Raksha. The city\'s name is written three times, in Sinhala, Tamil and English. In November 1987 the thirteenth amendment to the constitution made Tamil an official language as well as Sinhala, with English as the link between them. The club joined in 1988, in the middle of a civil war. In April 1987 a car bomb blamed on Tamil separatists had killed more than a hundred people at the central bus station in the Pettah district of Colombo, and the air force bombed the north in return. In 1988 there was a second war in the south, between the government and the armed left-wing JVP, with curfews, assassinations and death squads; tens of thousands of people were killed or disappeared in it before it ended. The civil war lasted until 2009.',
    svg: () => { const G = '#5E7A1F', GL = '#86A636', GH = '#B4CE62', GD = '#3C5110', K = '#16200A', Y = '#F2B632', YL = '#FFD873', YD = '#B97C14', W = '#FFFFFF', M = '#7E1D14', T = '#D8402B', SI = 'Nirmala UI, sans-serif', FN = 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif';
      // one cobra, its head at the origin and its neck hanging down
      const HOOD = 'M0,-52 C44,-54 66,-26 92,14 C122,62 112,122 74,176 C54,206 44,234 42,290 H-42 C-44,234 -54,206 -74,176 C-112,122 -122,62 -92,14 C-66,-26 -44,-54 0,-52 Z';
      const HEAD = 'M0,-66 C34,-68 56,-46 58,-16 C58,8 46,24 36,44 C28,62 16,70 0,70 C-16,70 -28,62 -36,44 C-46,24 -58,8 -58,-16 C-56,-46 -34,-68 0,-66 Z';
      const two = s => s + `<g transform="scale(-1 1)">${s}</g>`;
      const cobra = (id, back) => { const g = back ? GD : G, l = back ? G : GL;
        return p(HOOD, Y, 11, K) + clip('cob' + id, HOOD, p('M36,-60 H140 V300 H30 Z', YD, 0, 'none', ' opacity=".45"')
            // green sides in rows of scales
            + two(p('M34,-60 L130,-60 V300 H44 C44,230 62,206 72,176 C104,120 96,60 66,20 C56,6 44,-6 34,-14 Z', g))
            + p('M-36,30 H36 C46,110 40,190 32,300 H-32 C-40,190 -46,110 -36,30 Z', YL, 5, K) + range(9, i => ln(`M-46,${76 + i * 25} C-20,${86 + i * 25} 20,${86 + i * 25} 46,${76 + i * 25}`, YD, 5))
            + two(range(6, i => ln(`M${[56, 78, 92, 97, 92, 76][i]},${[-6, 22, 54, 88, 122, 158][i]} l${[14, 16, 18, 18, 18, 18][i]},${[-10, -8, -4, 2, 8, 12][i]}`, l, 6))))
          + two(dot(63, 92, 17, K) + dot(63, 92, 10.5, back ? YD : T) + dot(63, 92, 4.5, YL)) + p(HOOD, 'none', 6, K)
          // the head
          + p(HEAD, g, 9, K) + clip('coh' + id, HEAD, p('M-60,-70 H0 V-20 L-14,24 L-60,40 Z', l) + p('M-60,-70 H60 V-52 C20,-62 -20,-62 -60,-44 Z', back ? GL : GH) + p('M34,-60 H70 V60 H34 L46,0 Z', back ? K : GD, 0, 'none', ' opacity=".5"'))
          + p('M0,-54 C12,-40 12,-26 0,-10 C-12,-26 -12,-40 0,-54 Z', Y, 5, K) + dot(0, -31, 4, T)
          // open mouth
          + p('M-30,20 C-16,10 16,10 30,20 C30,44 18,60 0,60 C-18,60 -30,44 -30,20 Z', M, 6, K) + p('M-12,58 C-10,42 10,42 12,58 Z', T) + two(p('M11,16 L25,19 C25,32 21,40 15,46 C11,38 10,28 11,16 Z', W, 3.5, K)) + p('M-34,18 C-18,6 18,6 34,18 L30,24 C16,14 -16,14 -30,24 Z', g, 4, K) + two(p('M6,2 l8,-3 l1,6 Z', K))
          // mask eyes
          + two(dot(30, -17, 17.5, YL, 5, K) + dot(29, -15, 9.5, T, 0) + dot(29, -15, 5, K) + dot(33, -20, 3, W) + p('M4,-24 C16,-42 40,-46 58,-30 L52,-23 C38,-34 22,-32 10,-16 Z', back ? K : GD, 4, K)); };
      const HP = [[-74, .60], [74, .60], [-39, .72], [39, .72]], PX = 250, PY = 366;
      const put = (a, s, inner) => `<g transform="translate(${PX} ${PY}) rotate(${a}) translate(0 ${a ? -218 : -232}) scale(${a ? s : 1.02})">${inner}</g>`;
      const PL = 'M32,356 C110,376 180,382 250,382 C320,382 390,376 468,356 L486,430 C450,470 340,494 250,494 C160,494 50,470 14,430 Z';
      const all = (c, w) => HP.map(([a, s]) => put(a, s, p(HOOD, c, w / s, c) + p(HEAD, c, w / s, c))).join('') + put(0, 1, p(HOOD, c, w, c) + p(HEAD, c, w, c)) + p(PL, c, w, c);
      return box(-18, 34, 536, 486)
        + all(K, 40) + all(W, 27) + all(K, 12)
        + HP.map(([a, s], i) => put(a, s, cobra(i, 1))).join('') + put(0, 1, cobra(9, 0))
        // the plate
        + p(PL, G, 10, K) + clip('cobp', PL, p('M0,340 H500 V372 C340,404 160,404 0,372 Z', Y) + ln('M0,372 C160,404 340,404 500,372', K, 6) + p('M0,448 C160,484 340,484 500,448 V510 H0 Z', GD)
            + range(27, i => { const x = 16 + i * 18, y = 362 + 22 * Math.sin(Math.PI * (x / 500)); return p(`M${x - 8},${n1(y - 10)} L${x},${n1(y + 8)} L${x + 8},${n1(y - 10)} Z`, T); })) + p(PL, 'none', 6, K)
        + text(134, 437, 45, W, SI, 'කොළඹ', ' lang="si" font-weight="bold"' + halo(K, 7)) + text(348, 437, 37, W, SI, 'கொழும்பு', ' lang="ta" font-weight="bold"' + halo(K, 7))
        + text(250, 478, 28, YL, FN, 'COLOMBO', fit(168) + halo(K, 7)); } };

  // ---------- 1988 All-Star Game: the carriel ----------
  out['allstar_1988.png'] = { colors: ['#8A4A22', '#F0E2C4', '#1F7A3F'],
    about: 'Medellín hosts the 1988 All-Star Game, and the logo is a carriel, the leather shoulder bag of Antioquia. The muleteers who carried the region\'s trade over the mountains kept their money, papers, tools and charms in it. The front is hide with the hair left on, once otter or wildcat and now calf; the edges and the strap are black patent leather, stitched in green, yellow and red. A good one has pockets hidden in the lining, called secretas, and the best known come from the towns of Jericó, Envigado and Amalfi. The clasp is the star of the game. Juego de Estrellas is All-Star Game in Spanish. The year was one of the worst in the city\'s history. On January 13 a car bomb at the building where Pablo Escobar\'s family lived opened the war between the cartels of Medellín and Cali, and by one study the city\'s murder rate had about doubled since 1985. It went on rising until 1991.',
    svg: () => { const B = '#8A4A22', BL = '#B06A35', BD = '#5C2D12', L = '#D9A35A', LL = '#F0C583', LD = '#A8722F', C = '#F0E2C4', CL = '#FFF9EA', CD = '#CDB58A', K = '#1B0F09', PT = '#2A211E', PH = '#6E625D', GR = '#2E9A52', YE = '#FFCB2E', RE = '#E0382C', BR = '#F2BC3C', BRL = '#FFE48F', BRD = '#B37A14', W = '#FFFFFF', FN = 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif';
      const BAG = 'M48,170 H452 C466,170 474,180 474,196 V440 C474,486 444,512 400,512 H100 C56,512 26,486 26,440 V196 C26,180 34,170 48,170 Z';
      const FLAP = 'M34,158 H466 C480,158 488,166 488,180 V262 C488,322 446,352 384,352 H116 C54,352 12,322 12,262 V180 C12,166 20,158 34,158 Z';
      const FUR = 'M42,182 H458 V260 C458,304 428,326 380,326 H120 C72,326 42,304 42,260 V182 Z';
      const STRAP = 'M82,166 C84,70 158,26 206,-46 C226,-78 274,-78 294,-46 C342,26 416,70 418,166', TAB = x => `M${x - 27},120 H${x + 27} V186 L${x},206 L${x - 27},186 Z`;
      const st3 = d => ln(d, GR, 5.5, ' stroke-dasharray="10 26"') + ln(d, YE, 5.5, ' stroke-dasharray="10 26" stroke-dashoffset="-12"') + ln(d, RE, 5.5, ' stroke-dasharray="10 26" stroke-dashoffset="-24"');
      const sil = (c, w) => [BAG, FLAP].map(d => p(d, c, w, c)).join('') + ln(STRAP, c, 42 + w) + [82, 418].map(x => p(TAB(x), c, w, c)).join('');
      const rnd = (i, j) => { const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return v - Math.floor(v); };
      // calf hide: white patches on brown, the hair combed down and out from the middle
      const patch = (x, y) => [[98, 206, 66, 44], [206, 300, 70, 40], [322, 196, 62, 40], [430, 278, 54, 50], [56, 304, 36, 30]].some(([a, b, r, s]) => ((x - a) / r) ** 2 + ((y - b) / s) ** 2 < 1 + .3 * Math.sin(x / 13) * Math.cos(y / 9));
      const hair = (x, y, i, j) => { const w = patch(x, y), k = rnd(i, j), c = w ? (k < .22 ? CD : k < .6 ? C : CL) : (k < .3 ? BD : k < .75 ? B : BL), dx = (x - 250) / 22 + (rnd(j + 9, i) - .5) * 9, h = 24 + 14 * rnd(i + 3, j + 5); return p(`M${n1(x - 5.5)},${n1(y)} C${n1(x - 5 + dx * .3)},${n1(y + h * .5)} ${n1(x - 3 + dx)},${n1(y + h * .8)} ${n1(x + dx * 1.3)},${n1(y + h)} C${n1(x + 3 + dx)},${n1(y + h * .7)} ${n1(x + 6 + dx * .3)},${n1(y + h * .4)} ${n1(x + 5.5)},${n1(y)} Z`, c, 1, w ? CD : BD); };
      const FURS = p(FUR, B) + range(16, z => range(46, i => { const j = 15 - z, q = (i * 17) % 46; return hair(34 + q * 9.6 + rnd(j, q) * 7, 160 + j * 11 + rnd(q, j) * 11, q, j); }));
      const SY = 340, star = (r, q) => 'M' + Array.from({ length: 10 }, (_, i) => P(at(250, SY, i % 2 ? r * q : r, -90 + i * 36))).join(' L') + ' Z';
      const facets = range(10, i => p(`M250,${SY} L${P(at(250, SY, i % 2 ? 21 : 46, -90 + i * 36))} L${P(at(250, SY, i % 2 ? 46 : 21, -54 + i * 36))} Z`, i % 2 ? BRL : [BR, BR, BRD, BRD, BR][i / 2 | 0]));
      return box(-9, -112, 518, 645)
        + sil(K, 40) + sil(W, 27) + sil(K, 12)
        // strap
        + ln(STRAP, K, 48) + ln(STRAP, PT, 38) + ln('M70,120 C82,54 150,10 194,-52 C208,-74 228,-82 250,-82', PH, 4.5) + st3(STRAP)
        + `<g transform="translate(350 28) rotate(43)">${p('M-28,-30 H28 V30 H-28 Z M-15,-18 V18 H15 V-18 Z', BR, 6, K, ' fill-rule="evenodd"') + ln('M-22,-24 H20', BRL, 4) + ln('M-20,0 H14', K, 13) + ln('M-20,0 H14', BRL, 6)}</g>`
        // body
        + p(BAG, L, 10, K) + clip('as88b', BAG, p('M20,330 H480 V378 C400,366 100,366 20,378 Z', LD) + p('M20,170 H56 V520 H20 Z M444,170 H480 V520 H444 Z', PT) + p('M20,496 H480 V520 H20 Z', PT)) + p('M56,340 V446 C56,478 74,496 104,496 H396 C426,496 444,478 444,446 V340', 'none', 5, K) + st3('M41,344 V442 C41,480 64,503 102,504 H398 C436,503 459,480 459,442 V344') + p(BAG, 'none', 6, K)
        // flap
        + p(FLAP, PT, 10, K) + ln('M22,196 C21,174 26,168 40,168 H330', PH, 5) + clip('as88f', FUR, FURS + p('M42,182 H458 V192 H42 Z', K, 0, 'none', ' opacity=".35"')) + p(FUR, 'none', 6, K) + st3('M27,190 V262 C27,314 64,339 118,339 H382 C436,339 473,314 473,262 V190') + p(FLAP, 'none', 5, K)
        // the strap's ends, riveted to the flap
        + [82, 418].map(x => p(TAB(x), PT, 8, K) + ln(`M${x - 17},130 V176`, PH, 4.5) + dot(x, 142, 8, BR, 4, K) + dot(x, 172, 8, BR, 4, K) + dot(x - 2, 140, 2.6, BRL) + dot(x - 2, 170, 2.6, BRL)).join('')
        // clasp
        + p(star(64, .52), PT, 10, K) + p(star(46, .46), BR, 7, K) + facets + p(star(46, .46), 'none', 3.5, K)
        // the name, tooled in the leather
        + text(144, 403, 31, BD, FN, 'JUEGO', fit(118)) + text(356, 403, 31, BD, FN, 'DE', fit(54))
        + text(250, 457, 64, K, FN, 'ESTRELLAS', fit(352) + halo(K, 11)) + text(250, 454, 64, CL, FN, 'ESTRELLAS', fit(352))
        + text(250, 489, 27, BD, FN, 'MEDELLÍN 1988', fit(268)); } };

  // Accents and local script as numeric references, so a page with no declared encoding cannot garble them.
  for (const l of Object.values(out)) { const draw = l.svg; l.svg = () => draw().replace(/[^\x00-\x7f]/g, c => `&#${c.codePointAt(0)};`); }
  return out;
};
