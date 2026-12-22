// 1985: the two clubs that join, Birmingham and Bucharest. Each has an outline of its own; `data-edge` marks what the
// renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const clip = (id, d, inner, extra = '') => `<clipPath id="${id}"><path d="${d}"${extra}/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
  const fit = w => ` textLength="${w}" lengthAdjust="spacingAndGlyphs"`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const mirror = s => `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;

  // ---------- Birmingham: the B that is a furnace, tapped ----------
  out['birmingham_barons.png'] = { colors: ['#C75B12', '#3A3A3C', '#FFFFFF'],
    about: 'Birmingham, Alabama was founded in 1871 where two railroads crossed, in a valley with iron ore, coal and limestone, the three things that iron is made from. The barons were the men who owned the mines and the furnaces: Birmingham\'s ballplayers were called the Coal Barons in the 1880s, and later just the Barons. The B is built like a blast furnace, of black plates riveted together, with the fire showing through its two openings. It has been tapped, and the iron runs out at the bottom to fill the name, as the furnaces of the city once filled molds of sand. The club joined in 1985, when the old Sloss furnaces, cold since 1971, had become a museum.',
    svg: () => { const O = '#C75B12', OL = '#F0872A', Y = '#FFC552', H = '#FFF3CC', OD = '#7C300A', K = '#17171A', I = '#3A3A3C', IL = '#5B5C61', IH = '#92949B', ID = '#26262A', W = '#FFFFFF', FN = 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif';
      const B = 'M78,2 H322 L386,58 V126 L356,160 L402,204 V282 L334,344 H78 V272 H108 V74 H78 Z';
      const C1 = 'M196,74 H290 L308,90 V114 L292,130 H196 Z', C2 = 'M196,202 H300 L320,220 V254 L300,272 H196 Z';
      const PLATE = 'M20,338 H480 L500,360 V446 L480,466 H398 L384,504 H116 L102,466 H20 L0,446 V360 Z';
      const POUR = 'M210,236 H290 C294,270 288,300 294,330 C300,352 330,350 352,352 H148 C170,350 200,352 206,330 C212,300 206,270 210,236 Z';
      const sil = (c, w) => p(B, c, w, c) + `<g transform="translate(16 12)">${p(B, c, w, c)}</g>` + p(PLATE, c, w, c);
      const rivet = (x, y) => dot(x + 1.5, y + 2, 6.5, K) + dot(x, y, 5.5, IH) + dot(x - 1.5, y - 1.5, 2.2, W);
      const fire = (id, d, y0, y1) => p(d, OD, 26, K) + p(d, OL, 14, O) + clip(id, d, p(`M180,${y0} H330 V${y1} H180 Z`, O) + p(`M180,${y0 + 20} C200,${y0 + 6} 214,${y0 + 30} 232,${y0 + 14} C250,${y0 + 2} 262,${y0 + 28} 282,${y0 + 14} C298,${y0 + 4} 310,${y0 + 22} 330,${y0 + 12} V${y1} H180 Z`, OL) + p(`M180,${y0 + 38} C202,${y0 + 24} 216,${y0 + 46} 236,${y0 + 32} C254,${y0 + 20} 270,${y0 + 44} 290,${y0 + 32} C304,${y0 + 24} 316,${y0 + 38} 330,${y0 + 30} V${y1} H180 Z`, Y)) + p(d, 'none', 5, K);
      const TXT = (dx, dy, c, extra = '') => text(250 + dx, 446 + dy, 92, c, FN, 'BARONS', fit(436) + extra);
      return box(-20, -18, 540, 542) + sil(K, 38) + sil(W, 25) + sil(K, 11)
        // depth of the casting, lit from the fire below
        + `<g transform="translate(16 12)">${p(B, ID, 10, K)}</g>` + p('M386,58 L402,70 V138 L386,126 Z M402,204 L418,216 V294 L402,282 Z', OD)
        + p(B, I, 9, K) + clip('bhm85b', B, p('M78,2 H322 L386,58 L372,64 L316,16 H78 Z', IH) + p('M78,16 H92 V60 H78 Z', IH) + p('M108,74 H122 V272 H108 Z', IL) + p('M156,16 H316 L372,64 V80 L300,44 H156 Z', IL)
          + p('M78,300 H330 L402,236 V300 L334,350 H78 Z', ID) + p('M356,160 L402,204 L386,214 L334,166 Z', IL)
          // plate seams
          + ln('M108,166 H356 M156,2 V166 M250,2 V50 M156,166 V344 M330,296 L372,330 M330,60 L356,34', K, 5))
        + [[92, 18], [140, 18], [174, 22], [232, 22], [268, 22], [312, 26], [138, 92], [138, 148], [174, 150], [350, 72], [354, 122], [320, 150], [138, 184], [138, 240], [174, 184], [320, 184], [366, 214], [372, 270], [322, 322], [174, 322], [92, 326], [138, 300]].map(q => rivet(...q)).join('')
        + p(B, 'none', 7, K)
        + fire('bhm85c', C1, 74, 140)
        // name plate: the sand bed
        + p(PLATE, ID, 9, K) + clip('bhm85p', PLATE, p('M0,330 H500 V352 H0 Z', IL) + p('M0,450 H500 V510 H0 Z', K) + p('M106,466 H394 V510 H106 Z', I)) + p(PLATE, 'none', 6, K)
        // the tap
        + p(POUR, O, 11, K) + clip('bhm85q', POUR, p('M220,230 H282 C284,280 278,310 284,334 C288,346 300,350 320,354 H180 C200,350 212,346 216,334 C222,310 218,280 220,230 Z', OL) + p('M230,230 H270 C272,280 266,320 270,354 H230 C234,320 230,280 230,230 Z', Y) + p('M238,230 H254 C256,280 250,320 254,354 H240 C242,310 238,270 238,230 Z', H))
        + fire('bhm85d', C2, 202, 284) + p('M214,254 H286 L284,296 H216 Z', OL) + p('M196,250 H320 V254 L300,270 H270 V298 H230 V270 H196 Z', Y) + p('M239,262 C239,256 253,256 253,262 V298 H239 Z', H)
        // the name, filling with iron
        + `<linearGradient id="bhm85g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${H}"/><stop offset=".3" stop-color="${H}"/><stop offset=".3" stop-color="${Y}"/><stop offset=".56" stop-color="${Y}"/><stop offset=".56" stop-color="${OL}"/><stop offset=".78" stop-color="${OL}"/><stop offset=".78" stop-color="${O}"/><stop offset="1" stop-color="${O}"/></linearGradient>`
        + TXT(0, 4, K, halo(K, 20)) + TXT(0, 0, OD, halo(OD, 9)) + TXT(0, 0, 'url(#bhm85g)')
        + text(250, 495, 25, W, FN, 'BIRMINGHAM', fit(224)); } };

  // ---------- Bucharest: the haiduk in his sheepskin ----------
  out['bucharest_haiduks.png'] = { colors: ['#8C2F1B', '#E8D5A8', '#FFFFFF'],
    about: 'The haiduks, haiducii in Romanian, were outlaws of the Romanian lands who robbed the rich, and ballads were sung about them; one of the best known, Iancu Jianu, was himself a boyar, from Oltenia. The crest is one of them, moustache and all, in a tall sheepskin cap, and the same fleece runs around the edge. The words are Romanian: Haiducii, București. The club joined in 1985, in the hardest years of Nicolae Ceaușescu\'s rule. To pay off the foreign debt the state rationed food, heat and electricity, and television was cut to one channel for two or three hours a day. The big clubs belonged to it as well: Dinamo was founded in 1948 as the team of the interior ministry. A haiduk could still go on a badge, since he was an outlaw from long ago, and the country\'s own studios had been making films about them since 1966. The word had a newer meaning too: the Haiducii Muscelului were an armed group that resisted the communists from 1947 until the late 1950s.',
    svg: () => { const R = '#8C2F1B', RL = '#B5472D', RD = '#5E1B0E', K = '#260B06', C = '#E8D5A8', CL = '#FBF1D6', CD = '#C6A76C', CDD = '#94713F', W = '#FFFFFF', S = '#E3B88A', SL = '#F6D6AE', SD = '#B98256', FN = 'Bernard MT Condensed, DejaVu Serif, serif', F2 = 'Bahnschrift, DejaVu Sans, sans-serif';
      const both = s => s + mirror(s);
      // the shield, and the fleece around it
      const SH = 'M62,130 C120,142 170,130 250,112 C330,130 380,142 438,130 V292 C438,392 352,452 250,496 C148,452 62,392 62,292 Z';
      const bez = (a, b, c, d, n) => Array.from({ length: n }, (_, i) => { const t = i / n, u = 1 - t; return [0, 1].map(k => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k]); });
      const half = [...bez([62, 130], [62, 180], [62, 240], [62, 292], 6), ...bez([62, 292], [62, 392], [148, 452], [250, 496], 10)];
      const RIM = [[92, 128], [122, 131], ...half, [250, 496]].flatMap(([x, y]) => (x < 249 ? [[x, y], [500 - x, y]] : [[x, y]]));
      const ROWS = [[-22, 206, 322], [-2, 188, 338], [22, 172, 346], [48, 160, 352], [74, 150, 357], [100, 143, 361], [126, 139, 362]], LOCKS = ROWS.flatMap(([y, a, b]) => { const k = Math.round((b - a) / 32); return Array.from({ length: k + 1 }, (_, i) => [a + (b - a) * i / k, y + 6 * Math.sin(Math.PI * i / k) * (y > 60 ? -1 : 0), i, k]); });
      const CAP = 'M132,150 C130,100 146,40 186,-4 C216,-34 310,-36 338,-4 C360,40 370,100 368,150 C330,130 170,130 132,150 Z';
      const curl = (x, y, r, a, c = CDD) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${a}) scale(${r / 14})">${ln('M-12,4 C-14,-10 4,-16 10,-5 C14,5 2,12 -3,5 C-6,0 0,-5 3,-1', c, 5)}</g>`;
      const HAIR = 'M150,140 C128,190 134,240 108,300 C140,318 170,316 196,300 H304 C330,316 360,318 392,300 C366,240 372,190 350,140 Z';
      const FACE = 'M168,138 C164,180 168,226 186,260 C202,290 226,312 250,312 C274,312 298,290 314,260 C332,226 336,180 332,138 Z';
      const MO = 'M250,228 C226,214 198,224 178,240 C158,256 130,258 112,232 C106,266 128,290 164,288 C200,286 232,274 250,256 Z';
      const BAND = 'M34,322 C110,340 180,348 250,348 C320,348 390,340 466,322 V398 C390,416 320,424 250,424 C180,424 110,416 34,398 Z';
      const sil = (c, w) => RIM.map(([x, y]) => dot(x, y, 19, c, w, c)).join('') + p(SH, c, w, c) + p(CAP, c, w, c) + LOCKS.map(([x, y]) => dot(x, y, 20, c, w, c)).join('') + p(BAND, c, w, c) + both(p('M66,96 h1', c, 1, c));
      const HD = '#3B130A', HL = '#7A2E1B';
      return box(4, -74, 492, 622) + sil(K, 42) + sil(W, 28) + sil(K, 13)
        + RIM.map(([x, y]) => dot(x, y, 19, C, 7, K)).join('') + RIM.map(([x, y], i) => dot(x, y, 18.5, i % 2 ? CD : C) + dot(x - 3, y - 4, 11, CL) + curl(x, y, 12, i * 47)).join('')
        + p(SH, R, 10, K) + clip('buc85s', SH, p('M250,100 H450 V500 H250 Z', RD) + range(9, i => p(`M250,250 L${n1(250 + 420 * Math.cos((i * 40 - 90) * Math.PI / 180))},${n1(250 + 420 * Math.sin((i * 40 - 90) * Math.PI / 180))} L${n1(250 + 420 * Math.cos((i * 40 - 70) * Math.PI / 180))},${n1(250 + 420 * Math.sin((i * 40 - 70) * Math.PI / 180))} Z`, RL))
          // his coat
          + p('M60,360 C100,300 160,292 250,320 C340,292 400,300 440,360 V500 H60 Z', C, 8, K) + p('M250,320 L200,300 L240,420 H260 L300,300 Z', RD, 6, K) + p('M50,380 H450 V500 H50 Z', R) + p('M250,380 H450 V500 H250 Z', RD))
        + p(HAIR, HD, 8, K) + both(ln('M150,196 C146,234 142,262 128,294 M164,226 C162,256 160,280 150,302', HL, 7))
        + p(FACE, S, 8, K) + clip('buc85f', FACE, p('M250,120 H340 V320 H250 Z', SD, 0, 'none', ' opacity=".55"') + p('M160,120 H340 V172 C300,154 200,154 160,172 Z', SD) + p('M196,204 L228,212 L214,238 L188,232 Z', SL) + p('M210,288 C230,300 270,300 290,288 L280,320 H220 Z', SD))
        // eyes under the brows
        + both(p('M186,184 C200,176 222,184 230,196 C216,204 196,202 186,184 Z', W, 5, K) + dot(212, 191, 7.5, R, 3, K) + dot(212, 191, 3, K) + p('M172,166 C194,158 222,168 242,188 L236,200 C216,186 194,180 174,184 Z', HD, 4, K) + ln('M182,206 C194,214 208,214 218,210', SD, 4.5))
        + p('M240,190 C240,206 232,222 226,232 C236,244 264,244 274,232 C268,222 260,206 260,190 Z', SL, 5, K) + p('M252,190 H260 C260,206 268,222 274,232 C268,240 260,241 252,241 Z', S)
        + p('M232,264 C242,272 258,272 268,264 L262,280 H238 Z', RD, 5, K)
        + both(p(MO, HD, 8, K) + p('M240,236 C214,226 198,236 180,250 C160,264 138,266 122,256 C142,274 172,272 196,258 C214,248 228,242 240,246 Z', HL) + ln('M236,256 C214,268 192,276 166,277', HL, 4))
        // the cap
        + p(CAP, C, 10, K) + LOCKS.map(([x, y]) => dot(x, y, 20, C, 9, K)).join('') + p(CAP, CD)
          + LOCKS.map(([x, y, i, k]) => { const sh = i / k > .72; return dot(x, y, 19.5, sh ? CD : C, 3.5, CDD) + (sh ? dot(x - 4, y - 5, 10, C) : dot(x - 3, y - 4, 13, CL)) + ln(`M${n1(x + 9)},${n1(y + 1)} C${n1(x + 8)},${n1(y + 11)} ${n1(x - 8)},${n1(y + 11)} ${n1(x - 8)},${n1(y + 1)} C${n1(x - 7)},${n1(y - 6)} ${n1(x + 2)},${n1(y - 6)} ${n1(x + 2)},${n1(y + 1)}`, CDD, 4); }).join('')
          + p('M124,140 C168,116 332,116 376,140 L374,164 C332,142 168,142 126,164 Z', RD, 8, K) + ln('M134,146 C174,125 326,125 366,146', RL, 5)
        // the names
        + p(BAND, C, 10, K) + clip('buc85b', BAND, p('M34,322 C110,340 180,348 250,348 C320,348 390,340 466,322 V336 C390,354 320,362 250,362 C180,362 110,354 34,336 Z', W) + p('M34,386 C110,404 180,412 250,412 C320,412 390,404 466,386 V410 C390,426 320,434 250,434 C180,434 110,426 34,410 Z', CD)) + p(BAND, 'none', 6, K)
        + `<path id="buc85t" d="M34,390 C110,408 180,415 250,415 C320,415 390,408 466,390" fill="none"/>` + `<text font-family="${FN}" font-size="66" text-anchor="middle" fill="${R}"><textPath href="#buc85t" startOffset="50%" textLength="380" lengthAdjust="spacingAndGlyphs">HAIDUCII</textPath></text>`
        + text(250, 453, 29, CL, F2, 'BUCUREȘTI', ' lang="ro" font-weight="bold"' + fit(176) + halo(RD, 6)) + text(250, 478, 21, CL, F2, '1985', ' font-weight="bold"' + fit(48) + halo(RD, 6)); } };

  return out;
};
