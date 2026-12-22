// Due in 1974: Oklahoma City, New Orleans, Memphis and Newark redrawn, Denver's first sleeve patch, and Louisville's
// All-Star Game. Same rules as logos/sixties.js: a different archetype each, built on the city's own craft and
// history, no pinned baseball, no shared banner. `data-edge` marks the outline.
module.exports = () => {
  const K = '#111', W = '#fff', out = {};
  const SLAB = 'Rockwell, Rockwell Extra Bold, DejaVu Serif, serif', XSLAB = 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif';
  const ROUND = "'Bauhaus 93', DejaVu Sans, sans-serif", CHROME = 'Magneto, Brush Script MT, DejaVu Serif, serif', SHOW = 'Showcard Gothic, Rockwell Extra Bold, DejaVu Serif, serif';
  const FANCY = 'Harlow Solid Italic, Brush Script MT, DejaVu Serif, serif', ROMAN = 'Castellar, Rockwell, DejaVu Serif, serif', SERIF_F = 'DejaVu Serif, Georgia, serif';
  const st = o => (o.line ? ` stroke="${o.line}" stroke-width="${o.w || 8}" paint-order="stroke" stroke-linejoin="round"` : '');
  const tx = (s, x, y, size, fill, o = {}) => `<text x="${x}" y="${y}" font-family="${o.font || SLAB}" font-weight="${o.weight || 'bold'}" font-size="${size}" fill="${fill}" text-anchor="middle"${o.len ? ` textLength="${o.len}" lengthAdjust="spacingAndGlyphs"` : ''}${st(o)}>${s}</text>`;
  const on = (id, s, d, size, fill, o = {}) => `<defs><path id="${id}" d="${d}"/></defs><text font-family="${o.font || SLAB}" font-weight="${o.weight || 'bold'}" font-size="${size}" fill="${fill}" text-anchor="middle" letter-spacing="${o.sp ?? 2}"${st(o)}><textPath href="#${id}" startOffset="50%">${s}</textPath></text>`;
  const flip = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const box = (x0, y0, x1, y1) => `<path data-edge="" d="M${x0},${y0} H${x1} V${y1} H${x0} Z" fill="none" stroke="none"/>`;
  const p = (d, fill, w = 5, stroke = K) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const f = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
  const ln = (d, c, w, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
  const c = (x, y, r, fill, w = 0, stroke = K) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"${w ? ` stroke="${stroke}" stroke-width="${w}"` : ''}/>`;
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const n1 = v => v.toFixed(1);
  const pol = (cx, cy, r, a) => `${n1(cx + r * Math.cos(a))},${n1(cy + r * Math.sin(a))}`;
  const cubic = (a, b, d, e, t) => { const u = 1 - t; return [0, 1].map(i => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * d[i] + t * t * t * e[i]); };

  // ---------- Oklahoma City: a comet inlaid on a boot ----------
  out['oklahoma_city_comets_1974.png'] = { colors: ['#005DAA', '#89D1F4'], about: 'The Oklahoma National Stockyards opened in 1910, and the streets outside its gates have sold boots and saddles to cattlemen ever since. The 1974 crest is a cowboy boot from there, with the comet cut in colored leather and stitched down the side, its tail falling from the shaft to the toe. All that winter people had been out looking for a real one, Comet Kohoutek, which was billed as the comet of the century and turned out to be a faint one. The boot\'s is easier to see.',
    svg: () => { const B = '#005DAA', D = '#06264A', M = '#0B7ACB', L = '#89D1F4', C = '#FFF8E6', Y = '#F7C23C', O = '#EF7F2B', Br = '#6B3A1E';
      const E = 'M54,34 C92,30 140,44 184,82 C228,44 276,30 314,34 C312,104 304,168 308,218 C312,262 344,282 392,300 C446,318 482,342 486,382 C487,392 487,398 484,404 H236 C214,404 204,396 186,398 H72 C62,330 82,284 78,222 C74,160 58,110 54,34 Z';
      const A = [[72, 206], [92, 330], [214, 398], [420, 392]], Z = [[312, 206], [292, 292], [352, 304], [420, 330]];
      const edge = s => [0, 1, 2, 3].map(i => [A[i][0] + (Z[i][0] - A[i][0]) * s, A[i][1] + (Z[i][1] - A[i][1]) * s]);
      const S = v => v.map(n1).join(','), band = (s0, s1, col) => { const a = edge(s0), b = edge(s1); return f(`M${S(a[0])} C${S(a[1])} ${S(a[2])} ${S(a[3])} L${S(b[3])} C${S(b[2])} ${S(b[1])} ${S(b[0])} Z`, col); };
      const seam = s => { const a = edge(s); return `M${S(a[0])} C${S(a[1])} ${S(a[2])} ${S(a[3])}`; };
      const cols = [Y, O, C, L, M, C];
      const rosette = `M${range(20, i => `${i ? ' L' : ''}${pol(420, 361, i % 2 ? 31 : 45, i * Math.PI / 10)}`)} Z`;
      const collar = 'M54,34 C92,30 140,44 184,82 C228,44 276,30 314,34 L311,82 C276,80 230,92 184,130 C138,92 96,80 59,82 Z';
      const pull = x => p(`M${x - 13},58 V20 C${x - 13},6 ${x + 13},6 ${x + 13},20 V58 Z`, Y, 7, D) + ln(`M${x - 5},52 V24 M${x + 5},52 V24`, D, 2.5);
      const star4 = (x, y, r) => f(`M${x},${y - r} L${x + r * 0.24},${y - r * 0.24} L${x + r},${y} L${x + r * 0.24},${y + r * 0.24} L${x},${y + r} L${x - r * 0.24},${y + r * 0.24} L${x - r},${y} L${x - r * 0.24},${y - r * 0.24} Z`, C);
      return box(30, 6, 494, 492) + pull(76) + pull(292)
        + p('M66,394 H200 C196,420 192,436 190,452 H84 C80,430 72,414 66,394 Z', Br, 11, D) + ln('M78,412 H192 M82,428 H190', '#A66A3C', 4)
        + p('M186,398 C214,392 226,404 246,404 H487 C492,412 490,424 480,424 H262 C232,424 214,408 186,412 Z', Br, 10, D)
        + `<path d="${E}" fill="${B}" stroke="${D}" stroke-width="16" stroke-linejoin="round"/>`
        + clip('ok74a', E, f(E, B) + f('M54,34 C74,160 78,240 76,300 L72,398 H112 C98,340 116,270 108,200 C102,150 90,100 92,34 Z', M, ' opacity=".55"') + range(6, i => band(i / 6, (i + 1) / 6, cols[i])) + [0, 1, 2, 3, 4, 5, 6].map(i => ln(seam(i / 6), D, 5)).join('') + range(6, i => ln(seam((i + 0.5) / 6), i === 4 ? L : D, 1.8, ' stroke-dasharray="6 5" opacity=".75"')))
        + clip('ok74c', E, p(collar, L, 6, D) + ln('M58,72 C96,70 140,84 184,118 C228,84 274,70 312,72', D, 2.4, ' stroke-dasharray="6 5"') + flip('')) + ln('M184,86 V126', D, 5)
        + star4(96, 57, 9) + star4(142, 76, 9) + star4(226, 76, 9) + star4(272, 57, 9)
        + p(rosette, O, 6, D) + c(420, 361, 25, Y, 5, D) + c(420, 361, 14, C) + ln('M404,349 C409,344 414,342 420,342', C, 4)
        + ln('M462,350 C472,360 476,372 476,390 M452,340 C464,352 468,370 468,392', L, 3, ' stroke-dasharray="6 5"')
        + `<path d="${E}" fill="none" stroke="${D}" stroke-width="8" stroke-linejoin="round"/>`
        + tx('COMETS', 191, 183, 50, C, { font: XSLAB, weight: 'normal', len: 200, line: D, w: 13 })
        + p('M36,442 H488 V486 H36 Z', D, 11, D) + ln('M44,449 H480 M44,479 H480', L, 2.6)
        + tx('OKLAHOMA CITY', 262, 474, 27, Y, { font: SLAB, weight: 800, len: 392 });
    } };

  // ---------- New Orleans: the pelican leads the second line ----------
  out['new_orleans_pelicans_1974.png'] = { colors: ['#EF4923', '#203468'], about: 'Louisiana put the brown pelican on its flag and then lost it: poisoned by pesticides washing down to the Gulf, the birds had all but vanished from the state by about 1963. Young ones were brought from Florida from 1968 on, and in 1971 they nested in Barataria Bay again. The 1974 crest is their homecoming, danced as a second line, the parade that falls in behind a brass band, with a decorated parasol in one wing and a handkerchief in the other. He struts along the blue and white tiles that spell out street names in the city\'s sidewalks.',
    svg: () => { const N = '#203468', D = '#0E1A3A', O = '#EF4923', C = '#FFF8EA', Y = '#F7B733', L = '#7FA6D8', M = '#3A5CA3';
      const rib = 7, X = i => 34 + i * 432 / rib, top = 'M34,196 C44,92 142,34 250,34 C358,34 456,92 466,196';
      const scal = range(rib, i => ` Q${n1(X(rib - i) - 432 / rib / 2)},164 ${n1(X(rib - i - 1))},196`);
      const E = `${top}${scal} Z`;
      const pan = i => { const b = x => `${n1(250 + (x - 250) * 1.12)},100`; return f(`M250,34 Q${b(X(i))} ${n1(X(i))},204 L${n1(X(i + 1))},204 Q${b(X(i + 1))} 250,34 Z`, i % 2 ? N : O); };
      const ribs = range(rib - 1, i => ln(`M250,34 Q${n1(250 + (X(i + 1) - 250) * 1.12)},100 ${n1(X(i + 1))},196`, D, 4));
      const trim = range(rib, i => range(6, k => { const t = (k + 0.5) / 6, x0 = X(i), x1 = X(i + 1), u = 1 - t, y = u * u * 196 + 2 * u * t * 164 + t * t * 196, x = x0 + (x1 - x0) * t; return f(`M${n1(x - 5)},${n1(y)} L${n1(x)},${n1(y + 15)} L${n1(x + 5)},${n1(y)} Z`, Y, ` stroke="${D}" stroke-width="2.4" stroke-linejoin="round"`); })) + range(rib + 1, i => c(n1(X(i)), 202, 8, C, 4, D));
      const fin = p('M250,36 C236,24 214,24 208,12 C224,6 242,12 250,28 C258,12 276,6 292,12 C286,24 264,24 250,36 Z', Y, 5, D) + c(250, 26, 7, O, 4, D);
      const letters = [...'NEW ORLEANS'], TW = 40.6, x0 = 250 - TW * 11 / 2;
      const tiles = `<path d="M${n1(x0 - 7)},437 H${n1(x0 + TW * 11 + 7)} V491 H${n1(x0 - 7)} Z" fill="${D}" stroke="${D}" stroke-width="8" stroke-linejoin="round"/>` + letters.map((l, i) => `<rect x="${n1(x0 + i * TW + 1.5)}" y="441" width="${TW - 3}" height="46" fill="${C}"/><rect x="${n1(x0 + i * TW + 4.5)}" y="444" width="${TW - 9}" height="40" fill="none" stroke="${M}" stroke-width="2"/>` + (l === ' ' ? f(`M${n1(x0 + (i + 0.5) * TW)},450 C${n1(x0 + (i + 0.5) * TW + 9)},458 ${n1(x0 + (i + 0.5) * TW + 5)},464 ${n1(x0 + (i + 0.5) * TW + 2)},470 H${n1(x0 + (i + 0.5) * TW - 2)} C${n1(x0 + (i + 0.5) * TW - 5)},464 ${n1(x0 + (i + 0.5) * TW - 9)},458 ${n1(x0 + (i + 0.5) * TW)},450 Z M${n1(x0 + (i + 0.5) * TW - 3)},470 C${n1(x0 + (i + 0.5) * TW - 14)},474 ${n1(x0 + (i + 0.5) * TW - 15)},458 ${n1(x0 + (i + 0.5) * TW - 8)},460 C${n1(x0 + (i + 0.5) * TW - 6)},464 ${n1(x0 + (i + 0.5) * TW - 5)},467 ${n1(x0 + (i + 0.5) * TW - 3)},470 Z M${n1(x0 + (i + 0.5) * TW + 3)},470 C${n1(x0 + (i + 0.5) * TW + 14)},474 ${n1(x0 + (i + 0.5) * TW + 15)},458 ${n1(x0 + (i + 0.5) * TW + 8)},460 C${n1(x0 + (i + 0.5) * TW + 6)},464 ${n1(x0 + (i + 0.5) * TW + 5)},467 ${n1(x0 + (i + 0.5) * TW + 3)},470 Z M${n1(x0 + (i + 0.5) * TW - 7)},472 h14 v4 h-14 Z M${n1(x0 + (i + 0.5) * TW - 3)},476 h6 l-3,6 Z`, N) : tx(l, n1(x0 + (i + 0.5) * TW), 477, 35, N, { font: SLAB, weight: 800 }))).join('');
      // the bird
      const legs = p('M262,392 L240,412 L250,432 L214,438 L226,428 L206,430 L224,420 L230,404 L246,384 Z', Y, 5, D) + p('M304,392 L322,404 L306,426 L322,438 L286,438 L298,430 L282,428 L298,420 L306,408 L288,396 Z', Y, 5, D);
      const tail = p('M336,356 L392,388 L372,392 L384,408 L362,404 L364,418 L342,408 L320,392 Z', N, 6, D) + ln('M344,372 L370,390 M338,382 L358,400', L, 4);
      const hank = p('M418,262 C432,246 452,250 464,236 C466,256 480,262 476,282 C462,280 452,296 434,292 C424,288 416,276 418,262 Z', C, 5, D) + ln('M430,270 C442,266 452,262 462,250 M434,280 C446,278 456,274 468,270', L, 3.4);
      const wingR = p('M316,302 C346,286 376,276 402,258 L430,252 L424,268 L434,274 L418,284 L424,296 L404,300 L404,314 L384,314 L378,330 C358,346 332,346 312,336 Z', M, 7, D) + ln('M334,318 C360,314 386,300 408,276 M340,330 C356,328 372,320 384,308', L, 4);
      const BODY = 'M236,300 C262,280 318,286 342,318 C358,342 350,376 322,392 C290,408 246,404 228,378 C214,354 216,318 236,300 Z';
      const body = p(BODY, N, 8, D) + clip('no74b', BODY, f('M210,300 C236,300 252,336 246,410 H200 Z', M) + range(9, i => ln(`M${262 + (i % 3) * 24 + (Math.floor(i / 3) % 2) * 10},${334 + Math.floor(i / 3) * 20} q7,9 14,0`, L, 4)));
      const neck = p('M210,250 C204,222 222,204 244,206 C264,208 274,232 273,262 C274,284 262,296 268,316 C262,336 236,340 226,322 C220,300 232,286 226,272 C216,270 211,262 210,250 Z', C, 7, D) + f('M226,212 C240,206 256,210 262,222 C250,216 238,216 224,222 Z', Y) + f('M262,226 C270,240 270,266 264,284 C260,296 264,306 266,316 C258,322 254,312 252,300 C250,280 262,256 262,226 Z', '#A34A22');
      const beak = p('M222,246 C190,250 140,272 74,322 C96,350 142,352 176,328 C202,310 218,286 226,266 Z', O, 7, D) + ln('M108,330 C142,330 178,306 204,276', '#A82A10', 5) + p('M226,236 C186,238 128,264 66,312 C58,320 62,330 74,326 C130,286 186,262 228,258 Z', Y, 7, D) + ln('M206,248 C176,254 140,272 104,298', '#FFE3A0', 4);
      const eye = c(240, 238, 10.5, W, 4, D) + c(237, 239, 5, D);
      const pole = ln('M297,170 V336', D, 13) + ln('M297,170 V336', Y, 5) + ln('M297,330 V340', D, 11);
      const wingL = p('M262,322 C268,306 278,290 280,268 L274,250 L288,254 L292,242 L302,252 L314,246 L314,260 L326,262 L318,276 C322,304 312,336 290,350 C274,356 260,342 262,322 Z', M, 7, D) + ln('M278,326 C290,310 296,292 298,268 M290,334 C302,316 308,298 308,276', L, 4);
      const sash = clip('no74s', BODY, ln('M222,330 C258,372 300,384 352,362', D, 34) + ln('M222,330 C258,372 300,384 352,362', O, 24) + ln('M222,330 C258,372 300,384 352,362', Y, 3, ' stroke-dasharray="7 7"'));
      return box(22, 0, 478, 495) + `<path d="${E}" fill="${D}" stroke="${D}" stroke-width="16" stroke-linejoin="round"/>` + tail + hank + wingR + legs + body + sash + neck + beak + eye
        + clip('no74p', 'M280,150 H320 V400 H280 Z', pole) + wingL
        + clip('no74u', E, range(rib, pan) + ribs) + ln(E, D, 7) + trim + fin
        + on('no74t', 'PELICANS', 'M74,188 C104,112 170,88 250,88 C330,88 396,112 426,188', 66, C, { font: SHOW, weight: 'normal', line: D, w: 15, sp: 3 }) + tiles;
    } };

  // ---------- Memphis: the chick in the jukebox ----------
  out['memphis_chicks_1974.png'] = { colors: ['#14295C', '#F7C52B'], about: 'Sun Records cut Elvis Presley\'s first single in Memphis in 1954, and in the 1960s Stax made soul music out of an old movie theater across town, so for twenty years the city filled the country\'s jukeboxes. The 1974 crest is one. The chick that was hatching in 1910 is out of the shell at last, and stands on the turntable with the microphone. Across the speaker grille run the two arches of the new bridge over the Mississippi, opened in August 1973, which make a big letter M.',
    svg: () => { const N = '#14295C', D = '#0A1533', M = '#2C4FA0', Y = '#F7C52B', O = '#F08A24', R = '#B50514', C = '#FFF6DC', S = '#C9D3E0', G = '#8794AB', L = '#8FC6EE';
      const arch = (i, b = 488) => `M${46 + i},${b - i * 0.2} V${214 + i * 0.1} C${46 + i},${78 + i * 0.75} ${134 + i * 0.6},${12 + i} 250,${12 + i} C${366 - i * 0.6},${12 + i} ${454 - i},${78 + i * 0.75} ${454 - i},${214 + i * 0.1} V${b - i * 0.2} Z`;
      const mid = i => arch(i).replace(' Z', '');
      const E = arch(0);
      const tube = i => ln(mid(i), D, 27) + ln(mid(i), O, 20) + ln(mid(i), Y, 11) + ln(mid(i), C, 5, ' stroke-dasharray="0.1 19"');
      const WIN = 'M116,314 V212 C116,142 172,106 250,106 C328,106 384,142 384,212 V314 Z';
      const rays = range(18, i => { const a = -Math.PI + i * Math.PI / 18; return i % 2 ? '' : f(`M250,300 L${pol(250, 300, 330, a)} L${pol(250, 300, 330, a + Math.PI / 18)} Z`, M); });
      const rec = `<ellipse cx="250" cy="305" rx="118" ry="21" fill="${D}" stroke="${G}" stroke-width="3"/>` + [98, 80, 62].map(r => `<ellipse cx="250" cy="304" rx="${r}" ry="${n1(r * 0.17)}" fill="none" stroke="#43547C" stroke-width="2"/>`).join('') + `<ellipse cx="250" cy="303" rx="42" ry="7.5" fill="${R}"/>`;
      const shell = (x, a, s) => `<g transform="translate(${x} 298) rotate(${a}) scale(${s})">` + p('M-26,0 L-20,-14 L-12,-4 L-4,-17 L5,-5 L14,-16 L25,0 C20,14 -20,14 -26,0 Z', C, 5, D) + `</g>`;
      const BD = 'M250,196 C286,196 306,222 306,252 C306,280 284,294 250,294 C216,294 194,280 194,252 C194,222 214,196 250,196 Z';
      const chick = ln('M234,290 V303 M268,290 V303', O, 7) + ln('M222,306 L234,300 L242,307 M258,307 L268,300 L278,306', O, 6)
        + p('M200,236 C176,236 164,254 160,276 C176,280 194,276 206,262 Z', Y, 6, D) + ln('M176,268 C184,264 192,258 198,250', O, 4)
        + p(BD, Y, 7, D) + clip('me74b', BD, f('M190,262 C214,290 290,292 310,250 V300 H190 Z', '#F2AE1C'))
        + c(250, 178, 46, Y, 7, D)
        + p('M212,154 C202,128 222,112 246,118 C268,108 300,116 300,140 C298,154 284,158 270,152 C256,146 236,146 222,158 Z', O, 6, D) + ln('M224,142 C238,128 258,126 276,136', Y, 4)
        + p('M208,170 H292 L288,188 C284,200 262,200 256,184 L250,180 L244,184 C238,200 216,200 212,188 Z', D, 5, D) + ln('M220,177 L232,190 M264,177 L276,190', L, 5)
        + p('M240,196 L262,196 L286,204 L262,222 C250,222 240,210 240,196 Z', R, 5, D) + p('M236,194 C246,186 268,188 286,200 C268,204 250,204 236,202 Z', O, 5, D)
        + p('M296,236 C318,230 330,220 334,212 L346,224 C340,244 322,262 300,264 Z', Y, 6, D)
        + ln('M336,232 L318,212', D, 15) + ln('M336,232 L318,212', S, 7) + p('M296,194 C302,186 314,186 322,194 C330,202 328,212 320,218 L300,206 Z', S, 5, D) + ln('M302,196 L322,210 M310,191 L326,204', D, 2.6) + p('M330,216 C340,208 352,216 350,228 C346,236 334,236 330,228 Z', Y, 5, D);
      const notes = p('M152,204 V170 L176,164 V196', 'none', 5, C) + `<ellipse cx="146" cy="205" rx="8" ry="6" fill="${C}"/><ellipse cx="170" cy="197" rx="8" ry="6" fill="${C}"/>` + ln('M349,186 V154 C357,158 361,164 359,174', C, 5) + `<ellipse cx="343" cy="187" rx="8" ry="6" fill="${C}"/>`;
      const GR = 'M92,404 H408 V480 H92 Z';
      const bridge = x => { const y = u => 470 - 54 * (1 - u * u); return ln('M' + Array.from({ length: 21 }, (_, i) => `${n1(x + (i - 10) * 7.4)},${n1(y((i - 10) / 10))}`).join(' L'), Y, 8) + ln(Array.from({ length: 13 }, (_, i) => { const u = (i - 6) / 7; return `M${n1(x + u * 74)},${n1(y(u))} V464`; }).join(' '), Y, 2.6); };
      const grille = f(GR, R) + ln(range(27, i => `M${98 + i * 11.7},404 V462 `), '#7E0310', 4) + bridge(173) + bridge(327) + f('M84,461 H416 V470 H84 Z', Y) + f('M84,471 q12,-7 24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 V492 H84 Z', M);
      return `<path data-edge="" d="${E}" fill="${N}" stroke="${D}" stroke-width="13" stroke-linejoin="round"/>` + clip('me74e', E, tube(18)) + `<path d="${arch(33)}" fill="${N}" stroke="${D}" stroke-width="5"/>`
        + clip('me74w', WIN, f(WIN, N) + f(WIN, '#1D3B82') + rays + rec + notes) + p(WIN, 'none', 15, D) + p(WIN, 'none', 8, S) + p(WIN, 'none', 2, W) + shell(156, -14, 0.92) + shell(344, 16, 0.92) + chick
        + on('me74t', 'MEMPHIS', 'M98,232 V212 C98,122 164,87 250,87 C336,87 402,122 402,212 V232', 41, Y, { font: XSLAB, weight: 'normal', sp: 6, line: D, w: 7 })
        + clip('me74g', GR, grille) + p(GR, 'none', 6, D)
        + p('M30,330 C100,322 400,322 470,330 L462,400 C400,394 100,394 38,400 Z', S, 11, D) + p('M42,338 C110,331 390,331 458,338 L452,390 C390,384 110,384 48,390 Z', R, 4, D)
        + tx('Chicks', 250, 387, 74, C, { font: CHROME, weight: 'normal', len: 320, line: D, w: 13 }) + ln(E, D, 8);
    } };

  // ---------- Newark: a grocer's tin ----------
  out['newark_peppers_1974.png'] = { colors: ['#C9202B', '#2E7A3C'], about: 'In 1932 a Newark lunch counter began stuffing half-moons of pizza bread with hot dogs, fried potatoes, onions and peppers, and the city has eaten them that way since. The 1974 crest is a printed tin of the kind stacked in the windows of its Italian and Portuguese groceries, with medals, a sunburst and green frying peppers on the label. The pepper of 1929 has put on a cap. The border is railroad track, which most say gave the Ironbound, ringed by it on every side, its name.',
    svg: () => { const R = '#C9202B', Dr = '#8E121C', G = '#2E7A3C', Dg = '#123F22', Lg = '#74B04C', Y = '#F2B632', Dy = '#B97A14', C = '#FFF6DF', D = '#1E1210', N = '#233F94';
      const E = 'M62,92 Q250,72 438,92 L446,474 Q250,500 54,474 Z';
      const tr = 'M76,107 Q250,88 424,107 L431,461 Q250,484 69,461 Z';
      const track = ln(tr, D, 21, ' stroke-linecap="butt"').replace('stroke-linecap="round" ', '') + ln(tr, Dy, 17, ' stroke-dasharray="5 7.5"').replace('stroke-linecap="round" ', '');
      const rails = ['M71,102 Q250,83 429,102 L437,466 Q250,489 63,466 Z', 'M81,112 Q250,93 419,112 L425,456 Q250,478 75,456 Z'].map(d => ln(d, C, 3)).join('');
      const IN = 'M86,117 Q250,98 414,117 L420,451 Q250,473 80,451 Z';
      const rays = range(36, i => i % 2 ? '' : f(`M250,268 L${pol(250, 268, 300, i * Math.PI / 18)} L${pol(250, 268, 300, (i + 1) * Math.PI / 18)} Z`, '#DB3B3C'));
      const handle = ln('M166,76 C166,14 334,14 334,76', D, 28) + ln('M166,76 C166,14 334,14 334,76', Y, 15) + ln('M172,66 C180,28 320,28 328,66', '#FBE3A0', 4) + p('M146,66 H186 V88 H146 Z M314,66 H354 V88 H314 Z', Dy, 6, D);
      const lid = p('M62,92 Q250,72 438,92 L430,76 Q250,56 70,76 Z', Y, 9, D);
      const fry = (x, y, a, s, col, hi, dk) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">` + p('M-22,0 C-34,-6 -38,14 -30,36 C-22,66 -12,92 14,118 C18,122 22,118 20,112 C16,88 28,64 30,34 C34,10 28,-6 14,-2 C6,2 -10,4 -22,0 Z', col, 7, D) + ln('M-20,18 C-20,42 -10,66 2,86', hi, 7) + ln('M14,14 C16,36 10,60 10,80', dk, 4) + p('M-20,2 C-16,-12 -8,-10 -6,-14 C-8,-26 -4,-34 6,-38 L14,-30 C6,-26 4,-18 6,-12 C12,-12 16,-6 16,0 C4,8 -10,8 -20,2 Z', Dg, 5, D) + `</g>`;
      const pep = s => flip(fry(148, 206, 68, s, G, Lg, Dg) + fry(140, 262, 88, s * 0.96, Lg, '#C2DE7C', G) + fry(154, 310, 112, s * 0.9, G, Lg, Dg));
      const medal = (x, y, s) => c(x, y, 25, Y, 5, D) + `<circle cx="${x}" cy="${y}" r="19" fill="none" stroke="${Dy}" stroke-width="3" stroke-dasharray="2 4"/>` + tx(s, x, y + 9, 25, D, { font: SLAB, weight: 800 });
      const med = c(250, 262, 104, D) + c(250, 262, 98, Y) + `<circle cx="250" cy="262" r="91" fill="none" stroke="${Dy}" stroke-width="7" stroke-dasharray="3 6"/>` + c(250, 262, 85, C, 5, D) + range(24, i => i % 2 ? '' : f(`M250,262 L${pol(250, 262, 82, i * Math.PI / 12)} L${pol(250, 262, 82, (i + 1) * Math.PI / 12)} Z`, '#FBE3A0'));
      const PB = 'M250,206 C292,190 324,206 322,246 C320,290 292,318 270,340 C262,350 268,360 282,356 C288,368 262,378 246,364 C216,338 180,302 178,248 C176,206 208,190 250,206 Z';
      const face = p(PB, R, 8, D) + clip('nw74p', PB, f('M300,190 C312,250 280,310 244,360 L300,380 L340,300 V190 Z', Dr) + ln('M194,236 C192,262 200,284 212,302', '#F27A6E', 9)) + ln(PB, D, 6)
        + flip(p('M200,240 L240,256 C240,272 230,280 218,278 C204,274 198,258 200,240 Z', C, 5, D) + c(226, 265, 6.5, D) + ln('M194,232 L242,252', D, 9))
        + p('M224,296 C238,304 262,304 282,290 C282,308 268,322 252,322 C238,322 226,312 224,296 Z', D, 4, D) + f('M230,300 C242,306 262,305 277,297 L275,305 C262,311 244,311 232,307 Z', C)
        + p('M184,220 C182,176 214,160 252,160 C290,160 318,176 318,218 C280,206 222,206 184,220 Z', N, 7, D) + p('M182,222 C222,204 280,204 320,220 C338,224 350,232 352,240 C318,232 250,222 182,234 Z', N, 7, D) + ln('M252,160 V206 M222,166 C214,180 212,194 212,208 M282,166 C290,180 292,194 292,208', '#5C78C8', 3) + p('M244,162 C242,148 246,138 258,132 L270,142 C262,146 260,152 262,162 Z', G, 6, D)
        + tx('N', 252, 203, 36, Y, { font: XSLAB, weight: 'normal', line: D, w: 6 });
      return box(28, 14, 472, 496) + handle + `<path d="${E}" fill="${R}" stroke="${D}" stroke-width="15" stroke-linejoin="round"/>` + lid + f(E, G) + track + rails
        + clip('nw74i', IN, f(IN, R) + rays) + ln(IN, D, 5) + pep(0.82)
        + on('nw74n', 'NEWARK', 'M92,152 Q250,130 408,152', 38, Y, { font: XSLAB, weight: 'normal', sp: 12, line: D, w: 9 })
        + med + `<g transform="translate(250 256) scale(.84) translate(-250 -256)">${face}</g>`
        + medal(116, 186, '19') + medal(384, 186, '29')
        + on('nw74w', 'Peppers', 'M40,410 Q250,392 460,410', 104, D, { font: FANCY, weight: 'normal', sp: 2, line: D, w: 24 }) + on('nw74x', 'Peppers', 'M40,410 Q250,392 460,410', 104, C, { font: FANCY, weight: 'normal', sp: 2, line: G, w: 11 })
        + on('nw74b', 'IRONBOUND · N.J.', 'M84,441 Q250,462 416,441', 20, C, { font: SLAB, weight: 800, sp: 3, line: Dr, w: 4 });
    } };

  // ---------- Denver: a sleeve patch ----------
  out['denver_grizzlies_alt_1974.png'] = { colors: ['#23395B', '#C8963E'], about: 'A sleeve patch in the shape of a grizzly\'s track, five toes with the long claws of a digger. The print is filled with the Front Range at sunset and the number every Denver school child knows, 5,280, the feet in a mile and the city\'s height above the sea. In 1974 a track was as much of a grizzly as anyone expected to find in Colorado: the state had counted them gone since the early 1950s.',
    svg: () => { const N = '#23395B', D = '#0E1A2E', T = '#C8963E', Lt = '#EBC57E', L = '#7DC3D9', C = '#FFF8E8', O = '#E2703A', M = '#46658F';
      const PAD = 'M250,232 C296,222 372,240 416,292 C450,334 452,396 420,428 C388,458 334,440 306,448 C284,454 270,462 250,462 C230,462 216,454 194,448 C166,440 112,458 80,428 C48,396 50,334 84,292 C128,240 204,222 250,232 Z';
      const toes = [[72, 240, -34, 0.92], [148, 178, -16, 1.05], [250, 156, 0, 1.1], [352, 178, 16, 1.05], [428, 240, 34, 0.92]];
      const at = ([x, y, a, s], inner) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${inner}</g>`;
      const TOE = 'M0,-44 C26,-44 38,-20 36,6 C34,30 20,42 0,42 C-20,42 -34,30 -36,6 C-38,-20 -26,-44 0,-44 Z', CLAW = 'M-15,-34 C-20,-66 -10,-104 10,-132 C12,-104 20,-68 15,-34 C8,-26 -8,-26 -15,-34 Z';
      const all = (w, col) => `<path d="${PAD}" fill="${col}" stroke="${col}" stroke-width="${w}" stroke-linejoin="round"/>` + toes.map(t => at(t, `<path d="${TOE} ${CLAW}" fill="${col}" stroke="${col}" stroke-width="${n1(w / t[3])}" stroke-linejoin="round"/>`)).join('');
      const toe = t => at(t, p(CLAW, C, 5, D) + f('M4,-40 C10,-66 11,-94 10,-124 C14,-96 18,-66 13,-38 Z', '#CDBE9C') + ln('M-7,-46 C-8,-66 -3,-88 3,-104', '#CDBE9C', 2.5) + p(TOE, T, 6, D) + f('M-25,-6 C-24,-24 -14,-34 0,-35 C-10,-24 -16,-10 -16,8 C-22,6 -25,0 -25,-6 Z', Lt) + ln('M-22,20 l8,8 M-10,27 l8,7 M4,27 l8,-7 M16,20 l8,-9', '#8F6424', 3.5));
      const sky = f('M30,200 H470 V480 H30 Z', L) + [[176, '#A9D8DF'], [150, '#F6D9A0'], [122, '#F4B45E'], [92, O]].map(([r, col]) => c(250, 344, r, col)).join('') + range(15, i => f(`M250,344 L${pol(250, 344, 260, Math.PI + i * Math.PI / 14 - 0.035)} L${pol(250, 344, 260, Math.PI + i * Math.PI / 14 + 0.035)} Z`, C, ' opacity=".5"')) + c(250, 318, 44, Lt, 5, C);
      const mt = p('M30,390 L92,318 L118,340 L164,286 L206,336 L236,308 L262,336 L320,270 L368,328 L398,306 L470,392 V480 H30 Z', M, 5, D)
        + p('M92,318 L74,340 L88,336 L98,344 L118,340 Z M164,286 L140,314 L154,310 L164,322 L176,310 L190,317 Z M236,308 L222,322 L236,320 L246,326 L251,322 Z M320,270 L290,304 L306,298 L318,314 L332,298 L352,309 Z M398,306 L382,318 L396,320 L408,328 L416,328 Z', C, 3.5, D)
        + f('M320,270 L352,309 L368,328 L398,306 L470,392 V420 H360 L336,350 Z M164,286 L206,336 L220,380 L186,360 Z', N, ' opacity=".35"')
        + f('M30,398 ' + range(23, i => `L${40 + i * 20},${372 + (i * 7) % 5 * 3} l5,11 h-3 l7,13 `) + 'L480,480 H30 Z', '#1D4A3F') + f('M30,396 H470 V480 H30 Z', N) + ln('M30,396 H470', Lt, 4);
      return `<g data-edge="">${all(42, D)}</g>` + all(30, T) + all(16, D) + ['M250,232'].map(() => ln(PAD, Lt, 3, ' stroke-dasharray="7 6" transform="translate(-13.5 -18.5) scale(1.054)"')).join('')
        + toes.map(toe).join('') + clip('de74p', PAD, sky + mt) + ln(PAD, D, 7)
        + tx('5280', 250, 443, 52, C, { font: XSLAB, weight: 'normal', len: 224, line: D, w: 9 });
    } };

  // ---------- 1974 All-Star Game: Louisville's julep cup ----------
  out['allstar_1974.png'] = { colors: ['#2E7D4F', '#B3202C'], about: 'Louisville hosts the 1974 All-Star Game, in the year of the hundredth running of the Kentucky Derby. The frame is a julep cup, the silver beaker in which the governor of Kentucky toasts the winning owner, with the mint standing up out of the ice. The ice has been packed round and stitched like a ball. Engraved on the side is the Belle of Louisville, built as the Idlewild in 1914 and brought here in 1962. Since 1963 she has raced the Delta Queen on the Ohio in Derby week.',
    svg: () => { const S = '#D5DCE2', S2 = '#F6F8F9', S3 = '#A7B3BD', S4 = '#6E7C89', D = '#1D2830', G = '#2E7D4F', Lg = '#7DBB62', Dg = '#134229', R = '#B3202C', C = '#FFFDF6', Y = '#E3B565';
      const CUP = 'M84,176 H416 L376,470 Q250,484 124,470 Z';
      const shade = f(CUP, S) + f('M84,176 H122 L156,476 H120 Z', S3) + f('M122,176 H158 L186,478 H156 Z', S2) + f('M378,176 H420 L380,476 H346 Z', S3) + f('M404,176 H420 L380,476 H366 Z', S4) + f('M346,176 H362 L330,478 H318 Z', S2);
      const bead = (y, x0, x1, n, r) => ln(`M${x0},${y} H${x1}`, D, r * 2 + 7) + range(n, i => c(n1(x0 + (x1 - x0) * i / (n - 1)), y, r, S2, 2, S4));
      const leaf = (x, y, a, s, col) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">` + p('M0,0 C-10,-8 -20,-6 -24,-18 C-32,-22 -28,-32 -34,-40 C-28,-46 -32,-54 -30,-62 C-22,-66 -24,-76 -14,-82 C-8,-88 -4,-96 0,-104 C4,-96 8,-88 14,-82 C24,-76 22,-66 30,-62 C32,-54 28,-46 34,-40 C28,-32 32,-22 24,-18 C20,-6 10,-8 0,0 Z', col, 6, Dg) + ln('M0,-6 V-88 M0,-22 L-18,-34 M0,-22 L18,-34 M0,-42 L-20,-56 M0,-42 L20,-56 M0,-62 L-13,-74 M0,-62 L13,-74', Dg, 3) + `</g>`;
      const mint = leaf(332, 134, 78, 0.9, G) + leaf(330, 128, -36, 0.84, G) + leaf(340, 126, 42, 1, Lg) + leaf(346, 112, 12, 1.02, G) + leaf(322, 112, -14, 0.8, Lg) + leaf(376, 152, 64, 0.72, Lg);
      const straw = ln('M150,166 L118,40', D, 21) + ln('M150,166 L118,40', C, 12) + range(7, i => ln(`M${n1(118.5 + i * 4.8 - 3)},${n1(48 + i * 18)} l9,5`, R, 6));
      const ice = c(226, 160, 100, C, 9, D) + clip('lv74i', 'M126,160 a100,100 0 0 1 200,0 Z', f('M286,60 C318,100 322,140 316,176 H340 V60 Z', '#D3E3EC') + [[172, 104, 16], [212, 84, 14], [250, 112, 18], [206, 134, 15], [168, 148, 12], [258, 150, 12]].map(([x, y, r]) => p(`M${x - r},${y} L${x - r * 0.3},${y - r * 0.8} L${x + r},${y - r * 0.4} L${x + r * 0.7},${y + r * 0.7} L${x - r * 0.4},${y + r * 0.8} Z`, '#E7F1F6', 2.6, '#A9C4D2')).join(''))
        + ln('M152,92 C186,112 194,144 186,176 M290,84 C262,108 256,140 268,176', R, 4.5) + ln('M152,110 l19,-5 M166,124 l18,-9 M173,141 l20,-6 M175,158 l20,-3 M176,104 l-4,-11 M276,112 l18,3 M264,128 l19,5 M259,145 l20,3', R, 4);
      const RIB = 'M58,206 Q250,232 442,206 L434,258 Q250,284 66,258 Z';
      const LO = 'M86,406 Q250,430 414,406 L406,450 Q250,474 94,450 Z';
      // the Belle, engraved
      const boat = `<g transform="translate(250 398) scale(.88) translate(-244 -392)">` + ln('M126,392 q9,-6 18,0 t18,0 t18,0 t18,0 t18,0 t18,0 t18,0 t18,0 t18,0 t18,0 t18,0 t18,0 t18,0 t18,0', S4, 3)
        + p('M136,362 L150,384 H326 V362 Z', D, 4, D) + ln('M146,371 H322', R, 5)
        + p('M156,336 H326 V362 H156 Z', C, 4, D) + ln(range(15, i => `M${164 + i * 11},338 V360 `), D, 2.4) + ln('M150,336 H330', D, 5)
        + p('M166,310 H318 V336 H166 Z', C, 4, D) + range(12, i => f(`M${172 + i * 12},316 h7 v13 h-7 Z`, S4)) + ln('M160,310 H324', D, 5) + ln('M160,331 H324', R, 2.5)
        + p('M206,292 H282 V310 H206 Z', C, 4, D) + range(6, i => f(`M${212 + i * 12},297 h6 v9 h-6 Z`, S4)) + p('M178,288 H202 V310 H178 Z', C, 4, D) + f('M183,293 h14 v8 h-14 Z', S4) + p('M172,288 L190,278 L208,288 Z', R, 3.5, D)
        + p('M147,264 h9 v46 h-9 Z M162,264 h9 v46 h-9 Z M144,260 h15 v6 h-15 Z M159,260 h15 v6 h-15 Z', D, 2, D) + ln('M147,284 h9 M162,284 h9', R, 4);
      const wheel = (() => { const x = 344, y = 362, r = 32; return p(`M322,336 H352 V346 H322 Z`, D, 3, D) + c(x, y, r, 'none', 5, R) + c(x, y, r - 11, 'none', 4, R) + ln(range(12, i => `M${x},${y} L${pol(x, y, r + 3, i * Math.PI / 6)} `), R, 4) + c(x, y, 6, D) + ln(`M322,364 H346`, D, 5) + '</g>'; })();
      return box(50, 14, 450, 490) + straw + mint + ice
        + `<path d="${CUP}" fill="${S}" stroke="${D}" stroke-width="13" stroke-linejoin="round"/>` + clip('lv74c', CUP, shade) + ln(CUP, D, 7)
        + boat + wheel
        + bead(181, 84, 416, 29, 5.5) + bead(474, 122, 378, 23, 5.5)
        + p(RIB, G, 9, D) + ln('M66,214 Q250,239 434,214 M72,250 Q250,275 428,250', Y, 2.6)
        + on('lv74a', 'ALL-STAR GAME', 'M62,243 Q250,269 438,243', 33, C, { font: XSLAB, weight: 'normal', sp: 1, line: Dg, w: 6 })
        + p(LO, R, 8, D) + on('lv74b', 'LOUISVILLE · 1974', 'M92,439 Q250,463 408,439', 25, C, { font: SLAB, weight: 800, sp: 2 });
    } };

  return out;
};
