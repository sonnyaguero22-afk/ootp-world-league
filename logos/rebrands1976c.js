// The 1976 primary marks of San Antonio, Buffalo and Veracruz. Same rules as logos/sixties.js: a different idea each,
// built on the city's own craft and architecture, no pinned baseball, no banner. `data-edge` marks the outline.
// The lettering is drawn from strokes (GLYPH), so each club can have its own cut of it.
module.exports = () => {
  const W = '#fff', out = {};
  const flip = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const p = (d, fill, w, stroke) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const f = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
  const ln = (d, c, w, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
  const edge = (d, fill, w, stroke) => `<path data-edge="" d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const n1 = v => (+v).toFixed(1);
  const pol = (cx, cy, r, a) => `${n1(cx + r * Math.cos(a))},${n1(cy + r * Math.sin(a))}`;
  const at = (x, y, a, s) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(a)})">${s}</g>`;

  // Letters as strokes: [width, path in a box that wide and 100 high].
  const GLYPH = {
    A: [66, 'M0,100 L33,0 L66,100 M13,64 H53'], B: [54, 'M0,0 V100 H28 C62,100 62,48 28,48 H0 M28,48 C56,48 56,0 28,0 H0'],
    C: [58, 'M58,20 C50,6 42,0 30,0 C8,0 0,22 0,50 C0,78 8,100 30,100 C42,100 50,94 58,80'], E: [46, 'M46,0 H0 V100 H46 M0,49 H38'],
    F: [46, 'M46,0 H0 V100 M0,50 H38'], I: [0, 'M0,0 V100'], L: [44, 'M0,0 V100 H44'], N: [58, 'M0,100 V0 L58,100 V0'],
    O: [62, 'M31,0 C8,0 0,22 0,50 C0,78 8,100 31,100 C54,100 62,78 62,50 C62,22 54,0 31,0 Z'],
    R: [56, 'M0,100 V0 H28 C62,0 62,52 28,52 H0 M28,52 L56,100'],
    S: [54, 'M52,18 C46,6 38,0 27,0 C10,0 2,10 2,25 C2,58 54,42 54,75 C54,90 44,100 27,100 C14,100 6,94 0,80'],
    T: [56, 'M0,0 H56 M28,0 V100'], U: [58, 'M0,0 V66 C0,112 58,112 58,66 V0'], V: [62, 'M0,0 L31,100 L62,0'], Z: [54, 'M0,0 H54 L0,100 H54'],
  };
  // Sets a word along a circle: r is the middle of the letters, mid the angle of the word's middle; low = read from below.
  const word = (s, cx, cy, r, mid, h, gap, layers, low = false) => {
    const k = h / 100, ws = [...s].map(c => c === ' ' ? 34 * k : GLYPH[c][0] * k), tot = ws.reduce((a, b) => a + b, 0) + gap * (s.length - 1);
    let x = -tot / 2; const pos = ws.map(w => { const m = x + w / 2; x += w + gap; return m; });
    return layers.map(([c, w]) => [...s].map((ch, i) => { if (ch === ' ') return ''; const a = mid + (low ? -1 : 1) * pos[i] / r;
      return at(cx + r * Math.cos(a), cy + r * Math.sin(a), a * 180 / Math.PI + (low ? -90 : 90), `<g transform="scale(${n1(k * 100) / 100}) translate(${-GLYPH[ch][0] / 2} -50)">` + ln(GLYPH[ch][1], c, n1(w / k)) + '</g>'); }).join('')).join('');
  };

  // ---------- San Antonio: the aqueduct is the M ----------
  out['san_antonio_missions_1976.png'] = { colors: ['#002E5F', '#D5B079'], about: 'The Franciscans who built San Antonio\'s missions brought water to them by hand-dug ditches, and where the one for Mission Espada met Piedras Creek they carried it across on stone. Finished in the 1740s, the Espada Aqueduct is the oldest Spanish aqueduct left in the United States, and it still carries water. Its two limestone arches make the M of this crest; the dip in the middle, with water running down the pier, is the artist\'s own. Behind it the sun goes down on the mission\'s bell wall, three bells in three arches under an iron cross.',
    svg: () => { const N = '#002E5F', D = '#07182C', S = '#D5B079', Sl = '#F0DDB6', Sd = '#A67E48', C = '#FFF6E2', O = '#D9652B', R = '#A83A22', Y = '#F6BC4B', B = '#3F9CC4', Bl = '#A9DCEB';
      const cx = 250, cy = 262, ro = 234;
      const M = 'M14,254 H186 L250,312 L314,254 H486 V474 H416 V382 A65,65 0 0 0 286,382 V474 H214 V382 A65,65 0 0 0 84,382 V474 H14 Z';
      const arch = x => `M${x},480 V382 A65,65 0 0 1 ${x + 130},382 V480 Z`;
      const E = `M16,254 A${ro},${ro} 0 0 1 484,254 H486 V474 Q486,488 472,488 H28 Q14,488 14,474 V254 Z`;
      const band = (r, c) => dot(cx, cy, r, c, 5, D);
      const rays = range(24, i => { const a = Math.PI + (i + 0.5) * Math.PI / 24; return i % 2 ? '' : f(`M${pol(cx, cy, 60, a - 0.05)} L${pol(cx, cy, 116, a - 0.062)} L${pol(cx, cy, 116, a + 0.062)} L${pol(cx, cy, 60, a + 0.05)} Z`, '#FAD27F'); });
      // Mission Espada's bell wall
      const WALL = 'M182,300 V222 H200 V168 H219 V146 C219,122 234,112 250,112 C266,112 281,122 281,146 V168 H300 V222 H318 V300 Z';
      const bell = (x, y, s) => { const o = `M${x - 13 * s},${y + 34 * s} V${y} a${13 * s},${13 * s} 0 0 1 ${26 * s},0 V${y + 34 * s} Z`;
        return p(o, D, 3, D) + f(`M${x - 10 * s},${y + 24 * s} C${x - 6 * s},${y + 18 * s} ${x - 7 * s},${y + 2 * s} ${x},${y + 1 * s} C${x + 7 * s},${y + 2 * s} ${x + 6 * s},${y + 18 * s} ${x + 10 * s},${y + 24 * s} Z`, Y) + dot(x, y + 27 * s, 3 * s, Y); };
      const church = ln('M250,112 V80 M238,91 H262', D, 13) + ln('M250,112 V80 M238,91 H262', C, 5) + p(WALL, C, 8, D) + clip('sa76w', WALL, f('M284,100 H330 V300 H284 Z', Sl) + ln('M200,222 H300 M219,168 H281', Sd, 5)) + bell(250, 137, 0.82) + bell(226, 186, 0.9) + bell(274, 186, 0.9)
        + p('M234,300 V252 C234,240 266,240 266,252 V300 Z', R, 5, D);
      // rubble courses and the ring of arch stones
      let stones = ''; for (let r = 0; r < 11; r++) { const y = 254 + r * 21; stones += ln(`M10,${y} H490`, Sd, 3); for (let i = 0; i < 14; i++) { const x = 6 + i * 37 + (r % 2) * 18 + (i * 13 + r * 7) % 11; stones += ln(`M${x},${y} l${(i + r) % 3 - 1},21`, Sd, 3) + ((i * 5 + r * 3) % 4 === 0 ? f(`M${x + 2},${y + 2} h30 v17 h-30 Z`, Sl) : (i * 7 + r) % 5 === 0 ? f(`M${x + 2},${y + 2} h30 v17 h-30 Z`, '#C39A60') : ''); } }
      const vous = x => { const c = x + 65; let s = p(`M${x - 25},384 A90,90 0 0 1 ${x + 155},384 H${x + 130} A65,65 0 0 0 ${x},384 Z`, Sl, 5, D); for (let i = 1; i < 11; i++) { const a = Math.PI + i * Math.PI / 11; s += ln(`M${pol(c, 384, 67, a)} L${pol(c, 384, 89, a)}`, Sd, 4); } return s; };
      const heron = ln('M150,404 L146,448 M164,404 L166,448', Y, 5) + p('M196,414 C184,384 160,366 138,376 C128,388 140,408 162,410 C176,412 186,410 196,414 Z', C, 0.1, C) + ln('M142,384 C122,372 158,356 140,340', C, 9) + p('M146,346 C150,334 138,328 130,334 L104,346 L132,346 Z', C, 0.1, C) + f('M130,336 L100,347 L131,346 Z', O) + ln('M138,333 L160,340', C, 4) + dot(136, 338, 2.6, D) + ln('M152,384 C166,386 178,394 186,404 M150,394 C160,398 168,400 176,404', S, 4);
      const reeds = [[312, 372, -10], [334, 346, -5], [356, 362, 4], [378, 340, 10], [396, 378, 14]].map(([x, y, k]) => ln(`M${x - k},452 Q${x - k * 0.4},${y + 50} ${x},${y}`, '#7FA05A', 5) + ln(`M${x},${y + 4} l${-k * 0.12},26`, C, 11) + ln(`M${x},${y + 4} l${-k * 0.12},26`, O, 8)).join('') + ln('M322,452 Q320,410 300,396 M346,452 Q346,412 340,398 M366,452 Q368,410 372,394 M386,452 Q392,420 404,412', '#7FA05A', 5);
      const under = x => clip('sa76a' + x, arch(x), f(`M${x},300 h130 v190 h-130 Z`, N) + f(`M${x},440 q16,-10 32.5,0 t32.5,0 t32.5,0 t32.5,0 V490 h-130 Z`, B) + ln(`M${x + 14},458 q12,-8 24,0 t24,0 M${x + 66},472 q12,-8 24,0 t24,0 M${x + 86},454 h22`, Bl, 5) + ln(`M${x},440 q16,-10 32.5,0 t32.5,0 t32.5,0 t32.5,0`, D, 6)
        + (x < 200 ? heron : reeds)) + ln(arch(x), D, 7);
      const fall = 'M14,254 H186 L250,312 L314,254 H486 V272 H322 L268,320 V474 H232 V320 L178,272 H14 Z';
      const water = p(fall, B, 6, D) + ln('M26,262 q10,-6 20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0', Bl, 4) + ln('M334,262 q10,-6 20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0', Bl, 4) + ln('M196,272 L240,312 V350 M304,272 L260,312 V336 M250,330 V392 M241,372 V430 M259,360 V412 M250,416 V456', Bl, 5);
      return edge(E, N, 15, D) + clip('sa76e', E, band(182, R) + band(153, O) + band(122, Y) + rays + church) + word('SAN ANTONIO', cx, cy, 206, -Math.PI / 2, 28, 15.5, [[C, 8.5]])
        + p(M, S, 12, D) + clip('sa76m', M, stones) + vous(84) + vous(286) + water + under(84) + under(286) + ln(M, D, 6) + ln(E, D, 15);
    } };

  // ---------- Buffalo: a bison built like City Hall ----------
  out['buffalo_bisons_1976.png'] = { colors: ['#1D4F91', '#F2A900'], about: 'Buffalo\'s City Hall, dedicated in 1932, climbs from Niagara Square in Art Deco setbacks to a crown of colored terra cotta chevrons, a blaze of tile that can be seen across the city. The 1976 crest builds the bison the same way. The tiles are the shock of hair between its horns, the city\'s name is cut in the stone of its brow, and its beard is the tower turned upside down, stepping in story by story to the point.',
    svg: () => { const B = '#1D4F91', Bl = '#4F86CC', Bd = '#12335F', D = '#0A1A33', Y = '#F2A900', Yl = '#FFD36B', T = '#32939C', C = '#FFF4DC', Cd = '#D9BC86', R = '#C8432B';
      // half outlines (left), mirrored
      const hp = pts => 'M' + pts.map(q => q.join(',')).join(' L') + ' L' + pts.slice().reverse().map(([x, y]) => [500 - x, y].join(',')).join(' L') + ' Z';
      const CROWN = hp([[250, 14], [222, 38], [206, 26], [186, 58], [168, 48], [156, 84], [138, 78], [134, 166]]);
      const MANE = hp([[134, 160], [96, 176], [96, 214], [78, 214], [78, 290], [98, 290], [98, 338], [122, 338], [122, 380], [146, 380], [146, 418], [172, 418], [172, 450], [200, 450], [200, 474], [226, 474], [226, 490]]);
      const HORN = 'M140,190 C84,196 28,168 22,106 C20,76 34,46 62,28 C56,62 62,92 88,108 C104,118 122,120 140,118 Z';
      const EAR = 'M104,206 C74,192 40,196 16,214 C30,240 62,254 104,248 Z';
      const FACE = hp([[134, 206], [140, 262], [164, 300], [178, 352], [184, 392], [204, 414], [250, 420]]);
      const sil = [CROWN, MANE].map(d => edge(d, D, 26, D)).join('') + flip(edge(HORN, D, 26, D) + p(EAR, D, 26, D));
      // tile crown: nested chevrons
      const chev = range(7, i => { const cols = [Y, R, C, T, Y, Bl, R]; const k = i * 23; return f(`M100,${212 + k - 46} L136,${70 + k} L153,${100 + k} L170,${40 + k} L188,${74 + k} L205,${18 + k} L222,${54 + k} L250,${4 + k} L278,${54 + k} L295,${18 + k} L312,${74 + k} L330,${40 + k} L347,${100 + k} L364,${70 + k} L400,${166 + k} V240 H100 Z`, cols[i], ` stroke="${D}" stroke-width="5" stroke-linejoin="round"`); });
      const crown = p(CROWN, Y, 6, D) + clip('bu76c', CROWN, chev) + ln(CROWN, D, 7);
      const horn = p(HORN, C, 7, D) + clip('bu76h', HORN, f('M140,196 C70,204 14,170 12,100 L30,96 C40,150 90,172 140,164 Z', Cd) + ln('M112,112 C104,140 106,170 112,196 M92,104 C80,130 80,160 86,188', D, 5)) + ln(HORN, D, 7);
      const ear = p(EAR, B, 7, D) + f('M96,216 C72,208 50,210 34,218 C48,234 70,240 96,238 Z', T);
      // pilasters of the mane
      const pil = clip('bu76m', MANE, f('M70,150 H100 V500 H70 Z M122,338 H146 V500 H122 Z', Bd) + flip([[88, 226, 282], [110, 226, 330], [134, 262, 372], [158, 318, 410], [186, 402, 442], [213, 424, 466], [238, 430, 482]].map(([x, a, b]) => ln(`M${x},${a} V${b}`, Bl, 7) + ln(`M${x + 8},${a} V${b}`, Bd, 6)).join('')));
      const BROW = 'M128,160 H372 V210 H128 Z';
      const face = p(FACE, B, 8, D) + clip('bu76f', FACE, flip(f('M134,206 L140,262 L164,300 L178,352 L184,392 L204,414 L222,420 L206,360 L196,300 L176,262 L170,206 Z', Bd)) + p('M250,206 L222,216 L232,300 L214,340 L250,352 L286,340 L268,300 L278,216 Z', Bl, 0.1, Bl) + ln('M250,214 V330 M236,222 L242,318 M264,222 L258,318', C, 5));
      const eye = p('M152,254 L214,272 L206,292 L178,294 Z', D, 6, D) + f('M168,267 L206,277 L200,287 L181,288 Z', Yl) + dot(190, 279, 5.5, D) + ln('M144,240 L218,264', D, 13) + ln('M150,238 L214,259', Y, 5);
      const MUZ = hp([[214, 336], [190, 352], [184, 384], [206, 412], [250, 420]]);
      const muzzle = p(MUZ, T, 8, D) + flip(p('M200,364 L226,358 L234,378 L214,386 Z', D, 4, D)) + p('M236,354 H264 L258,388 H242 Z', '#7CC9CC', 0.1, T) + ln('M250,388 V400 M216,402 L250,400 L284,402', D, 6);
      return sil + flip(ear) + p(MANE, B, 7, D) + pil + ln(MANE, D, 7) + crown + flip(horn) + face + flip(eye) + muzzle
        + p(BROW, C, 8, D) + ln('M136,167 H364 M136,203 H364', Cd, 4) + [...'BUFFALO'].reduce((o, c, i, a) => { const k = 0.25, w = GLYPH[c][0] * k, tot = a.reduce((q, z) => q + GLYPH[z][0] * k, 0) + 15 * 6; o.s += `<g transform="translate(${n1(250 - tot / 2 + o.x)} 172.5) scale(${k})">${ln(GLYPH[c][1], D, 26)}</g>`; o.x += w + 15; return o; }, { s: '', x: 0 }).s;
    } };

  // ---------- Veracruz: the jarocha ----------
  out['veracruz_jarochos_1976.png'] = { colors: ['#C8202F', '#12564D'], about: 'At a fandango in Veracruz the dancers are part of the band, their heels drumming on a wooden platform, the tarima. The woman of the 1976 crest is dressed for it in the traje de jarocha: a white dress of lace, a black velvet apron embroidered with roses, gold at the ears and neck and a big ribbon bow in her hair. She holds her skirt wide, and the skirt is the crest. The red bow at her feet is the one couples tie in La Bamba, the most famous of Veracruz\'s songs, out of a ribbon on the floor and using nothing but their feet.',
    svg: () => { const R = '#C8202F', Rd = '#8E1220', Rl = '#F0606A', G = '#12564D', Gl = '#3E9A7C', N = '#171775', D = '#120F2E', C = '#FFFDF6', L = '#CBD3EA', S = '#C98A5B', Sd = '#9C5F38', H = '#1C1420', Y = '#F2B632', P = '#F6A5B4';
      const cx = 250, cy = 208, rh = 224;
      const deg = Math.PI / 180;
      // hem scallops round the half circle
      const n = 15, a0 = 186, a1 = -6; let hem = ''; for (let i = 1; i <= n; i++) { hem += ` A24,24 0 0 0 ${pol(cx, cy, rh, (a0 - (a0 - a1) * i / n) * deg)}`; }
      const SK = `M222,206 C190,232 140,226 104,182 C80,164 44,166 ${pol(cx, cy, rh, a0 * deg)}${hem} C456,166 420,164 396,182 C360,226 310,232 278,206 Z`;
      const arcL = (r, a, b) => `M${pol(cx, cy, r, a * deg)} A${r},${r} 0 0 0 ${pol(cx, cy, r, 90 * deg)} A${r},${r} 0 0 0 ${pol(cx, cy, r, b * deg)}`;
      const folds = range(25, i => { const a = (182 - i * 7.6) * deg; return ln(`M${pol(cx, cy, 40, a)} L${pol(cx, cy, 158, a)}`, L, i % 2 ? 3 : 6); });
      const lace = range(31, i => { const a = (183 - i * 6.2) * deg; return dot(...pol(cx, cy, 217, a).split(','), 4.5, L); });
      const ring = range(38, i => { const a = (184 - i * 5.08) * deg; return dot(...pol(cx, cy, 157, a).split(','), 8, C, 3, L); });
      const rose = (x, y, s = 1, c = R) => at(x, y, 0, `<g transform="scale(${s})">` + p('M-10,8 C-24,8 -26,20 -22,26 C-12,26 -6,18 -10,8 Z M10,8 C24,8 26,20 22,26 C12,26 6,18 10,8 Z', Gl, 0.1, Gl) + range(5, i => dot(...pol(0, 0, 9, i * 1.2566 - 1.57).split(','), 9, c)) + dot(0, 0, 8, Rl) + ln('M-4,0 a4,4 0 1 1 4,4', Rd, 3) + '</g>');
      const APR = 'M224,210 H276 C286,250 300,290 312,322 Q250,352 188,322 C200,290 214,250 224,210 Z';
      let trim = ''; for (let i = 0; i <= 12; i++) { const t = i / 12, u = 1 - t, x = u * u * 188 + 2 * u * t * 250 + t * t * 312, y = u * u * 322 + 2 * u * t * 352 + t * t * 322; trim += dot(n1(x), n1(y), 9, D); }
      const apron = trim + p(APR, D, 5, D) + ln('M232,218 C226,256 212,292 202,318 Q250,338 298,318 C288,292 274,256 268,218', Y, 3, ' stroke-dasharray="1 7"') + rose(250, 296, 1.15) + rose(224, 304, 0.6, P) + rose(276, 304, 0.6, P) + rose(250, 254, 0.8) + ln('M250,268 V282', Gl, 4);
      const TOR = 'M250,136 C226,136 200,138 186,150 L200,178 C214,180 220,192 222,212 H278 C280,192 286,180 300,178 L314,150 C300,138 274,136 250,136 Z';
      const ARM = 'M190,152 C168,166 146,182 118,176 C108,166 98,162 88,166 C80,170 80,180 88,186 C100,200 126,206 148,200 C176,194 194,184 204,174 Z';
      const SLV = 'M196,142 C174,146 156,162 150,180 C158,184 164,190 164,198 C184,196 202,186 212,172 Z';
      const arm = p(ARM, S, 7, D) + ln('M88,176 L104,184 M92,168 L108,176', Sd, 3.5) + p(SLV, C, 6, D) + ln('M190,152 C176,160 168,172 164,186 M200,160 C190,166 180,174 174,188', L, 4) + ln('M126,182 C124,188 124,194 126,198', Y, 6);
      const torso = p(TOR, C, 7, D) + ln('M214,152 C222,170 232,182 250,186 C268,182 278,170 286,152', L, 7) + f('M224,138 C228,156 238,164 250,164 C262,164 272,156 276,138 Z', S) + ln('M224,138 C228,156 238,164 250,164 C262,164 272,156 276,138', D, 4) + p('M222,202 H278 V214 H222 Z', R, 5, D);
      const NECK = 'M236,112 H264 V142 Q250,152 236,142 Z', FC = 'M250,48 C226,48 214,64 215,86 C216,110 234,128 250,128 C266,128 284,110 285,86 C286,64 274,48 250,48 Z';
      const HAIR = 'M250,28 C214,26 196,54 202,86 C204,104 212,116 222,120 L278,120 C288,116 296,104 298,86 C304,54 286,26 250,28 Z';
      const eye = ln('M224,84 Q232,92 241,85', D, 4.5) + ln('M224,85 L219,82 M229,89 L226,93', D, 3) + ln('M222,74 Q231,67 241,72', H, 4.5) + dot(226, 100, 6, '#D97762') + dot(210, 108, 6, Y, 3, D) + p('M210,113 l-7,14 h14 Z', Y, 3, D);
      const head = p(HAIR, H, 7, D) + p(NECK, S, 5, D) + ln('M238,140 Q250,150 262,140', Y, 6) + p(FC, S, 5, D) + f('M250,46 C222,44 210,64 212,90 C222,84 240,72 250,56 C260,72 278,84 288,90 C290,64 278,44 250,46 Z', H) + flip(eye) + ln('M250,86 C248,94 245,99 250,102', Sd, 3.5) + p('M238,110 Q250,107 262,110 Q250,123 238,110 Z', R, 2.5, Rd);
      const BOW = 'M250,34 C232,6 190,4 184,20 C180,38 196,54 214,54 C230,52 244,44 250,34 Z';
      const bow = flip(p(BOW, R, 6, D) + ln('M240,33 C224,24 208,20 196,24 M238,38 C224,42 212,44 200,40', Rd, 4)) + p('M240,24 H260 V46 H240 Z', Rl, 5, D);
      const TAILB = 'M250,496 C226,476 178,470 170,486 C164,504 192,512 222,508 L206,522 L232,522 Z';
      const floor = flip(p(TAILB, R, 7, D) + ln('M236,494 C216,486 198,484 186,490', Rd, 4)) + p('M238,486 H262 V510 H238 Z', Rl, 5, D);
      const shoe = p('M208,416 V442 C202,452 190,458 180,461 C174,472 184,476 196,476 H236 V416 Z', C, 6, D) + ln('M208,446 L236,452', L, 4);
      const under = [SK, TOR, HAIR].map(d => edge(d, D, 24, D)).join('') + flip(p(ARM, D, 24, D) + edge(BOW, D, 22, D) + edge(TAILB, D, 22, D) + p('M208,416 V442 C202,452 190,458 180,461 C174,472 184,476 196,476 H250 V416 Z', D, 24, D) + p(SLV, D, 22, D));
      return under + flip(shoe) + p(SK, C, 7, D) + clip('ve76s', SK, folds + ln(arcL(184, 188, -8), G, 60) + ln(arcL(184, 188, -8), R, 46) + ring + lace) + ln(SK, D, 7)
        + word('VERACRUZ', cx, cy, 184, Math.PI / 2, 31, 31, [[Rd, 15], [C, 9]], true) + rose(...pol(cx, cy, 184, 164 * deg).split(','), 0.8, P) + rose(...pol(cx, cy, 184, 16 * deg).split(','), 0.8, P)
        + apron + torso + flip(arm) + head + bow + floor;
    } };

  return out;
};
