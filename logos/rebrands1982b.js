// The 1982 alternate marks (cap insignia and sleeve patches) of Panama City, Athens, Rome (Gladiators), Glasgow and Copenhagen.
// One bold idea each that reads at 32px, drawn richly after allstar_1982 (Torreón): two or three tones per color and real texture in the main shape.
// `data-edge` marks the outline.
module.exports = () => {
  const out = {};
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const el = (x, y, rx, ry, fill, w = 0, stroke = 'none') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const n1 = v => v.toFixed(1);
  const at = (x, y, a, k, s) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${k})">${s}</g>`;
  const flip = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const pol = (x, y, a, r) => { const t = a * Math.PI / 180; return `${n1(x + r * Math.sin(t))},${n1(y - r * Math.cos(t))}`; };
  const star = (x, y, r) => 'M' + Array.from({ length: 10 }, (_, i) => pol(x, y, i * 36, i % 2 ? r * 0.44 : r)).join(' L') + ' Z';

  // ---------- Panama City: P cut like a mola ----------
  out['panama_city_canaleros_alt_1982.png'] = { colors: ['#008253', '#FFFFFF'], about: 'A cap letter made the way the Guna women of Panama make a mola: sheets of colored cotton are laid one on another, and each is cut back and sewn down to show the color beneath, so every shape is ringed by a line of the next. The star is for the flag, which has two of them. A very large one has flown over the city from the top of Cerro Ancón since the American Canal Zone came to an end in 1979.',
    svg: () => { const G = '#008253', Gd = '#00532F', Gl = '#46B983', K = '#06261A', W = '#FFFDF2', Y = '#F2B632', Yd = '#C9861A';
      const P = 'M56,36 H292 C398,36 456,98 456,188 C456,278 398,340 292,340 H234 V380 H270 V464 H56 V380 H92 V120 H56 Z';
      const slit = (x, y, l, c) => ln(`M${x},${y} v${l}`, K, 19) + ln(`M${x},${y} v${l}`, c, 9);
      // the short cuts that fill the ground of the cloth
      const cuts = range(17, i => range(13, j => slit(70 + i * 25, 26 + j * 37 + (i % 2) * 18, 13, [Y, W, Gl][(i + j * 2) % 3])));
      const rings = [[K, 92], [Gl, 80], [G, 70], [K, 44], [Y, 34], [K, 20]].map(([c, w]) => ln(P, c, w)).join('');
      const S = star(282, 192, 74);
      return box(22, 2, 468, 496) + p(P, K, 68, K) + p(P, W, 42, W) + p(P, G, 14, K)
        + clip('pc82p', P, p(P, Gd) + cuts + rings + ln(P, K, 10))
        + p(S, K, 74, K) + p(S, Gl, 60, Gl) + p(S, G, 48, G) + p(S, K, 34, K) + p(S, Y, 22, Y) + p(S, W, 10, K)
        + clip('pc82s', S, range(5, i => p(`M282,192 L${pol(282, 192, i * 72, 80)} L${pol(282, 192, i * 72 + 36, 34)} Z`, '#CFE3D3'))) + ln(S, K, 7); } };

  // ---------- Athens: the owl ----------
  out['athens_olympians_alt_1982.png'] = { colors: ['#203468', '#CC202A', '#FFFFFF'], about: 'The owl of Athena, the goddess the city is named for. Ancient Athens stamped it on its silver coins, always looking straight out with great round eyes and an olive sprig by its side, and people simply called the coins owls. Here it sits on the olive branch.',
    svg: () => { const N = '#203468', Nd = '#14234A', Nm = '#3C5799', Nl = '#8FA6D6', K = '#0A1229', R = '#CC202A', Rl = '#F0686B', W = '#FFFFFF', C = '#E3E9F5', Y = '#EFB93F', G = '#5E8F62', Gd = '#38613F', Gl = '#A3C79B', B = '#7A5638';
      const BODY = 'M250,82 C216,82 184,68 142,28 C120,70 104,120 106,176 C88,222 84,276 96,326 C110,390 168,440 250,462 C332,440 390,390 404,326 C416,276 412,222 394,176 C396,120 380,70 358,28 C316,68 284,82 250,82 Z';
      const BREAST = 'M250,236 C206,232 166,262 162,318 C160,374 202,424 250,440 C298,424 340,374 338,318 C334,262 294,232 250,236 Z';
      const scale = (x, y, w, h, c, hi) => p(`M${x - w},${y} C${x - w},${y + h * 0.7} ${x - w * 0.4},${y + h} ${x},${y + h} C${x + w * 0.4},${y + h} ${x + w},${y + h * 0.7} ${x + w},${y} Z`, c, 5, K) + ln(`M${x},${y + 4} V${y + h * 0.62}`, hi, 4);
      const breast = Array.from({ length: 7 }, (_, j) => 6 - j).map(j => range(9, i => { const x = 250 + (i - 4) * 36 + (j % 2) * 18; return scale(x, 226 + j * 31, 18, 40, j % 2 ? C : W, Nm); })).join('');
      // the wing: long feathers laid over each other, small ones at the shoulder
      const WING = 'M112,214 C84,262 80,330 112,384 C132,416 168,440 206,450 C174,404 158,350 164,292 C160,258 142,228 112,214 Z';
      const long = [[176, 456, 8], [150, 440, 16], [126, 412, 22], [108, 378, 26]].map(([x, y, a], i) => at(x, y, -a, 1, p('M-15,-150 C-22,-80 -20,-30 0,0 C20,-30 22,-80 15,-150 Z', [Nm, N, Nm, N][i], 6, K) + ln('M0,-130 V-22', Nl, 4))).join('');
      const small = range(3, j => range(4, i => scale(100 + i * 27 + (j % 2) * 13, 262 - j * 26, 14, 32, j % 2 ? Nm : N, Nl)));
      const face = p('M106,150 C112,118 150,104 190,110 C226,116 246,140 250,176 C252,216 232,254 190,256 C144,258 106,226 106,186 Z', Nl, 7, K) + range(20, i => ln(`M${pol(184, 184, i * 18, 54)} L${pol(184, 184, i * 18, 64)}`, N, 5))
        + dot(184, 184, 50, W, 7, K) + dot(190, 184, 33, Y, 6, K) + dot(192, 184, 20, K) + dot(202, 173, 8, W);
      const brow = p('M118,92 C168,96 220,122 251,168 L251,126 C216,90 166,74 134,58 Z', N, 7, K) + ln('M140,76 C176,86 212,102 238,128', Nl, 5);
      const crown = range(3, j => range(5 - j, i => dot(250 + (i - (4 - j) / 2) * 19, 100 + j * 15, 4.5, Nl)));
      const leaf = (x, y, a, k, c) => at(x, y, a, k, p('M0,0 C-20,-18 -20,-52 0,-80 C20,-52 20,-18 0,0 Z', c, 7, K) + ln('M0,-12 V-60', Gl, 4.5));
      const LV = [[120, 466, -76, 0.9], [104, 470, -30, 0.8], [132, 474, -128, 0.75], [168, 474, -110, 0.7]], TW = 'M98,470 C150,488 200,484 250,482 C300,484 350,488 402,470';
      const leaves = c => flip(LV.map(([x, y, a, k], i) => c ? at(x, y, a, k, p('M0,0 C-20,-18 -20,-52 0,-80 C20,-52 20,-18 0,0 Z', c[0], c[1] / k, c[0])) : leaf(x, y, a, k, i % 2 ? Gd : G)).join(''));
      const claw = flip(ln('M196,452 V480 M216,456 V484 M176,448 V476', K, 24) + ln('M196,456 V478 M216,460 V482 M176,452 V474', Y, 12));
      const sil = (c, w) => p(BODY, c, w, c) + ln(TW, c, w + 14) + leaves([c, w]);
      return box(-4, -8, 508, 544) + sil(K, 66) + sil(W, 40) + sil(K, 14) + ln(TW, K, 24) + ln(TW, B, 12) + leaves()
        + p(BODY, N, 12, K) + clip('at82b', BREAST, p(BREAST, W) + breast) + ln(BREAST, K, 7)
        + clip('at82o', BODY, flip(clip('at82w', WING, p(WING, Nd) + long + small) + ln(WING, K, 7)) + crown) + clip('at82e', BODY, flip(p('M142,28 L112,120 L150,92 L176,70 Z', Nm)))
        + flip(face) + flip(brow) + p('M250,170 L282,206 C280,234 266,256 250,274 C234,256 220,234 218,206 Z', R, 9, K) + p('M250,184 L232,208 C232,226 240,240 250,254 Z', Rl)
        + ln(BODY, K, 12) + claw; } };

  // ---------- Rome: R with a sword for its stem ----------
  out['rome_gladiators_alt_1982.png'] = { colors: ['#791730', '#A1A9AD', '#FFFFFF'], about: 'A cap letter: R for Roma, with a gladius for its upright. The gladius was the short sword of the Roman soldier, made for the thrust, and gladiator comes from its name. The hilt has the ridged grip that fitted the fingers and the round pommel at the end.',
    svg: () => { const M = '#791730', Md = '#5C0F23', Ml = '#B2435E', S = '#A1A9AD', Sl = '#E3E8EA', Sd = '#6D767B', K = '#1E050C', W = '#FFFFFF', Y = '#D9A441', Yl = '#F6D98A', Yd = '#9C6A1E';
      const R = 'M190,142 H298 C384,142 430,186 430,250 C430,304 398,338 350,350 L432,446 H456 V486 H336 L232,362 H190 Z', HOLE = 'M200,216 H288 C318,216 334,230 334,252 C334,276 318,290 288,290 H200 Z';
      const BLADE = 'M108,140 H208 V410 C200,440 180,472 158,500 C136,472 116,440 108,410 Z', GUARD = 'M62,106 C62,94 70,88 82,88 H234 C246,88 254,94 254,106 V128 C254,142 246,150 234,150 H82 C70,150 62,142 62,128 Z';
      const GRIP = 'M132,12 H184 V92 H132 Z', PO = [158, -20, 38];
      const sil = (c, w) => [R, BLADE, GUARD, GRIP].map(d => p(d, c, w, c)).join('') + dot(...PO, c, w, c);
      const ridge = i => p(`M130,${14 + i * 19} H186 C194,${17 + i * 19} 194,${30 + i * 19} 186,${33 + i * 19} H130 C122,${30 + i * 19} 122,${17 + i * 19} 130,${14 + i * 19} Z`, Y, 6, K) + ln(`M134,${20 + i * 19} H164`, Yl, 4);
      return box(28, -92, 462, 628) + sil(K, 66) + sil(W, 40) + sil(K, 14)
        // the letter, with a silver line inside its edge and the light from the left
        + p(R, M, 12, K) + clip('rg82r', R, p('M190,252 H340 C400,262 430,220 430,180 V500 H190 Z', Md) + ln(R + ' ' + HOLE, K, 40) + ln(R + ' ' + HOLE, S, 32) + ln(R + ' ' + HOLE, K, 22) + ln(R + ' ' + HOLE, M, 14)) + p(HOLE, W, 11, K) + ln(R, K, 12)
        // the blade: two bevels either side of the fuller
        + p(BLADE, S, 12, K) + clip('rg82b', BLADE, p('M158,130 H214 V510 H158 Z', Sd) + p('M106,130 H126 V424 L158,476 V510 H106 Z', Sl) + p('M190,130 H214 V424 L158,510 V476 L190,416 Z', S) + p('M144,150 H172 V404 L158,426 L144,404 Z', Sd, 6, K) + ln('M151,160 V396', Sl, 5)) + ln(BLADE, K, 12)
        + p(GUARD, Y, 12, K) + clip('rg82g', GUARD, p('M56,126 H260 V156 H56 Z', Yd) + ln('M82,102 H230', Yl, 7)) + ln(GUARD, K, 12) + [92, 158, 224].map(x => dot(x, 120, 9, M, 5, K) + dot(x - 2, 117, 2.6, Ml)).join('')
        + range(4, ridge) + dot(...PO, Y, 12, K) + clip('rg82p', 'M120,-20 A38,38 0 1 0 196,-20 A38,38 0 1 0 120,-20 Z', p('M196,-60 V30 H120 C160,22 184,0 178,-52 Z', Yd)) + ln('M136,-22 C137,-34 145,-42 155,-43', Yl, 7) + dot(...PO, 'none', 12, K); } };

  // ---------- Glasgow: the salmon and the ring ----------
  out['glasgow_thistles_alt_1982.png'] = { colors: ['#4B2E83', '#2F7D4A'], about: 'The salmon with a gold ring in its mouth comes from Glasgow\'s coat of arms. In the legend of St Mungo, the city\'s patron saint, a queen was about to lose her life over a missing ring, until he had a fish caught in the river and the ring was found inside it. The arms show a signet ring, and so does this.',
    svg: () => { const P = '#4B2E83', Pd = '#2E1A57', Pm = '#6F50AE', Pl = '#B7A2E0', G = '#2F7D4A', Gd = '#1B5230', Gl = '#7CC492', K = '#130926', W = '#FFFFFF', C = '#ECE6F8', Y = '#F2B632', Yl = '#FFE49A', Yd = '#B87A14';
      const BODY = 'M92,372 C70,250 130,112 262,84 C346,68 418,112 442,196 C446,212 436,222 422,220 L388,214 L404,244 C396,256 378,258 362,250 C290,216 190,262 138,384 Z';
      const TAIL = 'M84,350 L14,410 C48,416 76,422 98,440 C116,462 134,474 166,488 C178,446 168,400 142,360 Z';
      const DORS = 'M134,180 L112,98 C130,102 142,100 152,84 C166,86 178,82 188,66 C202,70 218,68 234,54 L230,112 Z', FIN = 'M290,206 L280,300 C268,290 258,288 248,292 C242,276 232,268 220,268 C218,256 212,250 202,246 Z', ADI = 'M88,304 L40,274 C54,258 72,246 94,240 Z';
      const RG = [402, 296, 44], BEZ = 'M376,328 C382,318 422,318 428,328 L434,352 C424,366 380,366 370,352 Z';
      const sil = (c, w) => [BODY, TAIL, DORS, FIN, ADI, BEZ].map(d => p(d, c, w, c)).join('') + dot(...RG, c, w + 14, c);
      const fin = (id, d, rays) => p(d, G, 11, K) + clip(id, d, ln(rays, Gd, 9) + ln(rays, Gl, 3.5, ' transform="translate(-5 -3)"')) + ln(d, K, 11);
      // scales run in rows along the bend of the back
      const cx = 330, cy = 330, rows = range(7, j => range(30, i => { const r = 250 - j * 21, a = -92 + i * 5.2 + (j % 2) * 2.6; return at(...pol(cx, cy, a, r).split(',').map(Number), a, 1, ln('M-11,-6 Q-9,9 0,11 Q9,9 11,-6', j < 3 ? Pm : Pl, 4)); }));
      const HEAD = 'M334,60 C300,120 304,176 332,236 L460,270 V60 Z';
      return box(-24, 8, 514, 520) + sil(K, 66) + sil(W, 40) + sil(K, 14)
        + fin('gl82d', DORS, 'M164,170 L140,92 M188,150 L176,76 M212,132 L212,60') + fin('gl82a', ADI, 'M90,282 L56,268') + fin('gl82f', FIN, 'M262,220 L262,300 M236,234 L236,290 M214,244 L214,270')
        + fin('gl82t', TAIL, 'M104,372 L40,408 M112,376 L76,424 M122,376 L112,452 M134,374 L144,472')
        // the signet ring, held behind the jaw
        + dot(...RG, W, 38, K) + dot(...RG, 'none', 18, Yd) + dot(400, 293, 44, 'none', 11, Y) + ln('M360,302 C362,316 368,325 376,331 M436,268 C441,275 444,283 444,290', Yl, 5)
        + p(BEZ, Y, 9, K) + p('M383,332 C391,326 413,326 421,332 L424,347 C413,354 391,354 380,347 Z', G, 5, K) + ln('M390,336 H404', Gl, 5)
        + p(BODY, P, 12, K) + clip('gl82b', BODY, p('M80,390 C60,250 124,104 262,76 L380,80 C260,84 150,170 118,390 Z', Pd) + rows
          + p('M112,392 C140,270 240,184 352,214 L430,214 L420,270 H380 C290,226 190,266 144,396 Z', C) + p('M126,392 C156,290 240,214 330,226 L370,262 C290,226 200,266 146,396 Z', Pl)
          + [[272, 116], [232, 132], [262, 152], [196, 158], [226, 172], [164, 194], [192, 208], [140, 238], [122, 284]].map(([x, y]) => dot(x, y, 8.5, K)).join('')
          + p(HEAD, P) + p('M330,60 H470 V170 C430,110 380,90 318,108 Z', Pd) + p('M318,190 C350,214 396,204 444,204 L440,280 H330 Z', C)
          + ln('M334,84 C304,128 306,186 336,226', K, 11) + ln('M352,118 C338,146 340,176 356,204', Pm, 6)) + ln(BODY, K, 12) + ln('M388,214 L420,219', K, 9)
        + dot(384, 158, 21, Y, 7, K) + dot(387, 158, 11, K) + dot(391, 153, 4, W); } };

  // ---------- Copenhagen: shield and axes ----------
  out['copenhagen_vikings_alt_1982.png'] = { colors: ['#B5121B', '#1B2A49'], about: 'A Viking\'s round shield, built the way they built them, of thin planks set side by side around an iron boss that covered the hand, over two crossed axes. It is painted in the red and white of the Danish flag, the Dannebrog.',
    svg: () => { const R = '#B5121B', Rd = '#820A12', Rl = '#DB4A4C', N = '#1B2A49', Nl = '#4E6796', K = '#090F1E', W = '#FFFFFF', C = '#FBF5E8', Cd = '#D8CDB8', S = '#AEB8C5', Sl = '#E9EEF4', Sd = '#6E7A8C', T = '#A8743F', Td = '#6E4520', Tl = '#D8A568';
      const HEAD = 'M-18,-222 H16 C44,-226 72,-242 92,-266 C116,-218 116,-150 92,-102 C72,-128 44,-144 16,-148 H-18 Z', HAFT = 'M-14,-252 H14 V244 H-14 Z';
      const pair = g => `<g transform="translate(250 250) rotate(45)">${g}</g><g transform="translate(250 250) scale(-1 1) rotate(45)">${g}</g>`;
      const sil = (c, w) => pair(p(HEAD, c, w, c) + p(HAFT, c, w, c)) + dot(250, 250, 164, c, w, c);
      const axe = p(HAFT, T, 12, K) + p('M2,-246 H8 V238 H2 Z', Td) + ln('M-6,-240 V-226 M-6,170 V236', Tl, 5) + ln('M-14,186 L14,198 M-14,206 L14,218', K, 6)
        + p(HEAD, S, 12, K) + p('M66,-236 C76,-242 84,-250 90,-257 C109,-214 109,-154 90,-111 C84,-119 76,-127 66,-133 C78,-166 78,-204 66,-236 Z', Sl) + p('M-14,-170 L20,-166 C40,-160 56,-150 68,-138 C74,-152 76,-164 76,-176 L30,-176 H-14 Z', Sd)
        + ln('M66,-236 C78,-204 78,-166 66,-133', K, 5) + ln('M26,-212 C44,-204 52,-192 52,-184 C52,-176 42,-172 36,-178 C32,-184 38,-190 42,-186', K, 5) + ln('M-8,-214 V-158', Sl, 5);
      const F = 'M122,250 A128,128 0 1 1 378,250 A128,128 0 1 1 122,250 Z';
      const PX = [122, 158, 195, 232, 268, 305, 342];
      const grain = range(14, i => { const x = 132 + i * 18.4, y = 150 + (i * 67) % 170; return ln(`M${n1(x)},${y} c4,14 -3,26 1,42`, K, 3, ' opacity=".35"'); });
      const planks = p(F, R) + PX.map((x, i) => p(`M${x},110 H${x + 37} V390 H${x} Z`, i % 2 ? R : '#9E0E17')).join('') + PX.map((x, i) => ln(`M${x + 7},120 V380`, Rl, 3.5)).join('')
        + PX.map((x, i) => p(`M${x},222 H${x + 37} V278 H${x} Z`, i % 2 ? C : W)).join('') + p('M222,110 H278 V390 H222 Z', W) + p('M232,110 H268 V390 H232 Z', C)
        + ln('M122,274 H378', Cd, 7) + ln('M274,110 V390', Cd, 7) + ln('M222,110 V222 H110 M278,110 V222 H390 M222,390 V278 H110 M278,390 V278 H390', K, 6) + PX.slice(1).map(x => ln(`M${x},110 V390`, K, 4.5)).join('') + grain
        + p('M250,122 A128,128 0 0 1 250,378 A150,150 0 0 0 340,250 A150,150 0 0 0 250,122 Z', K, 0, 'none', ' opacity=".2"');
      return box(-24, 6, 548, 488) + sil(K, 62) + sil(W, 38) + sil(K, 14) + pair(axe)
        // the rim, bound and stitched
        + dot(250, 250, 164, N, 12, K) + dot(250, 250, 150, 'none', 5, Nl) + range(24, i => ln(`M${pol(250, 250, i * 15 + 7.5, 139)} L${pol(250, 250, i * 15 + 7.5, 156)}`, K, 11) + ln(`M${pol(250, 250, i * 15 + 7.5, 141)} L${pol(250, 250, i * 15 + 7.5, 154)}`, Sl, 5))
        + clip('cv82f', F, planks) + dot(250, 250, 129, 'none', 10, K)
        // the boss and its nails
        + dot(250, 250, 60, Sd, 10, K) + range(8, i => { const [x, y] = pol(250, 250, i * 45 + 22.5, 49).split(','); return dot(x, y, 6, Sl, 4, K); }) + dot(250, 250, 37, S, 9, K)
        + clip('cv82b', 'M213,250 A37,37 0 1 1 287,250 A37,37 0 1 1 213,250 Z', p('M292,215 V292 H215 C262,286 284,262 276,212 Z', Sd)) + ln('M228,248 C229,236 236,229 246,227', W, 8) + dot(250, 250, 37, 'none', 9, K); } };

  return out;
};
