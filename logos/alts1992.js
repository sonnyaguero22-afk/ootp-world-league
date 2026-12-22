// Four alternate marks for 1992: cap insignia and sleeve patches for Amsterdam, Sevilla, Porto Alegre and Savannah.
// `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const at = (x, y, a, s, inner) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${s})">${inner}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const disc = (x, y, r) => `M${x - r},${y} a${r},${r} 0 1 0 ${2 * r},0 a${r},${r} 0 1 0 ${-2 * r},0 Z`;

  // ---------- Amsterdam: the cog with the dog ----------
  out['amsterdam_ajax_alt_1992.png'] = { colors: ['#DA1A35', '#111111'],
    about: 'The ship on Amsterdam\'s old city seals. The first one, known from the 1370s, had a cog, the round-bellied trading ship of the medieval north, and the early seals put a merchant, a soldier and a dog aboard: trade, defense and loyalty, as they are usually read. More than one legend explains the dog, and they do not agree. On the sleeve patch the two men have gone below and he has the bow to himself. The crosses are painted along the hull.',
    svg: () => { const R = '#DA1A35', RL = '#F4606F', RD = '#97091F', K = '#111111', D = '#2E2C2D', DL = '#5B5859', W = '#FFFFFF', C = '#D9DADB', CD = '#A6A8AB', G = '#77797C';
      const HULL = 'M34,296 C48,392 108,452 196,460 H318 C410,452 466,378 490,262 C452,292 408,306 350,310 H130 C96,310 62,306 34,296 Z';
      const CAS = 'M22,216 H44 V232 H62 V216 H84 V232 H102 V216 H128 V312 H36 Z';
      const SAIL = 'M76,72 C150,86 254,86 330,72 C352,130 354,196 326,262 C250,246 156,246 82,262 C58,196 58,130 76,72 Z', YARD = 'M66,54 H340 C352,54 352,78 340,78 H66 C54,78 54,54 66,54 Z';
      const FLAG = 'M206,-26 C240,-44 262,-10 306,-28 C296,-14 296,-2 306,12 C266,28 240,-4 206,10 Z', MAST = 'M192,-40 H214 V300 H192 Z';
      const DOG = 'M300,316 C296,262 298,206 316,172 C330,144 362,130 392,138 C410,143 420,154 432,164 L476,172 C494,176 498,190 490,202 C482,216 456,220 434,222 C424,226 420,236 424,252 C430,272 440,290 452,304 L440,322 Z';
      const EAR = 'M346,146 C318,150 296,180 294,216 C294,240 312,250 326,234 C342,216 364,196 372,166 C372,150 360,144 346,146 Z';
      const PAW = 'M404,268 C424,262 452,266 468,276 C484,286 480,304 464,306 C440,308 416,304 404,298 Z';
      const SEA = 'M12,428 C40,404 66,404 84,424 C104,446 126,446 146,424 C166,404 188,404 208,424 C228,446 250,446 270,424 C290,404 312,404 332,424 C352,446 374,446 394,424 C414,404 442,402 470,424 C462,466 430,496 388,508 H112 C62,498 26,470 12,428 Z';
      const all = [HULL, CAS, SAIL, YARD, FLAG, MAST, DOG, EAR, PAW, SEA];
      const lay = (c, w) => all.map(d => p(d, c, w, c)).join('');
      const X = (x, y, s, a) => at(x, y, a, s, p('M-30,-18 L-18,-30 L0,-12 L18,-30 L30,-18 L12,0 L30,18 L18,30 L0,12 L-18,30 L-30,18 L-12,0 Z', W, 0));
      const sx = (i, y) => { const t = i / 7, b = 1 - Math.abs(y - 165) / 100; return 78 + t * 250 + (t - .5) * 34 * Math.max(0, b); };
      return box(-4, -56, 508, 580) + lay(K, 46) + lay(W, 32) + lay(K, 16)
        + p('M70,240 H340 V320 H70 Z', K) + p(MAST, G, 7, K) + p('M196,-34 H203 V60 H196 Z', C) + p(FLAG, R, 7, K) + p('M208,-20 C240,-34 262,-4 296,-18 L292,-8 C262,6 240,-22 208,-8 Z', RL) + dot(203, -42, 9, W, 6, K)
        // sail
        + p(SAIL, W, 8, K) + clip('ams92s', SAIL, range(7, i => i % 2 ? '' : p(`M${n1(sx(i, 72))},60 Q${n1(sx(i, 165) + (i - 3) * 6)},165 ${n1(sx(i, 262))},272 H${n1(sx(i + 1, 262))} Q${n1(sx(i + 1, 165) + (i - 2) * 6)},165 ${n1(sx(i + 1, 72))},60 Z`, R, 4, K))
          + p('M60,60 H92 C74,130 76,200 100,270 H40 Z', RL) + p('M296,60 H360 V280 H290 C316,200 316,130 296,60 Z', RD) + p('M60,232 C150,218 260,218 350,232 V280 H60 Z', K, 0, 'none', ' opacity=".2"') + ln('M70,116 C150,130 256,130 340,116', K, 4) + range(12, i => ln(`M${88 + i * 21},${124 + 3 * Math.sin(i * Math.PI / 11)} v18`, K, 5)))
        + p(YARD, G, 7, K) + ln('M72,62 H334', C, 5) + range(8, i => ln(`M${86 + i * 34},54 V79`, K, 5))
        + ln('M80,262 L62,300 M204,40 L70,56 M204,40 L338,56', K, 5)
        // sterncastle
        + p(CAS, R, 8, K) + p('M42,244 H122 V256 H44 Z', RL) + p('M46,276 H122 V288 H48 Z', RD) + ln('M34,264 H126', K, 5) + ln('M62,266 V304 M84,266 V304 M106,266 V304', K, 5)
        // the dog
        + p(DOG, W, 8, K) + clip('ams92d', DOG, p('M290,330 V250 C330,270 380,262 420,236 L460,330 Z', C) + p('M404,206 C440,212 470,206 498,192 V230 H400 Z', C) + p('M340,130 H440 L424,186 C402,190 382,178 374,156 Z', D) + p('M352,136 C376,132 398,138 412,152 L404,160 C390,150 374,146 356,148 Z', DL) + ln('M312,262 l-2,16 M326,276 l-2,16 M344,284 l0,14 M402,250 l6,14 M414,270 l8,12', CD, 5))
        + p('M470,170 C490,172 500,184 492,194 C482,198 470,190 468,180 Z', K, 4, K) + dot(480, 178, 3.4, W) + ln('M486,204 C468,208 450,206 436,196', K, 6) + dot(406, 166, 11, W, 0) + dot(408, 166, 7.5, K) + dot(406, 163, 2.6, W) + ln('M392,150 L420,154', K, 6)
        + p('M300,232 C330,250 380,248 422,222 L428,244 C386,272 330,274 298,254 Z', R, 7, K) + ln('M306,242 C340,256 382,252 418,234', RL, 5) + dot(392, 262, 13, W, 6, K) + dot(389, 259, 4, C)
        + p(EAR, K, 7, K) + p('M340,156 C318,164 304,186 302,212 C312,190 328,170 350,162 Z', DL)
        // hull, clinker built
        + p(HULL, K, 8, K) + clip('ams92h', HULL, p('M20,290 H500 V330 H20 Z', R) + p('M20,292 C120,318 380,318 500,262 V278 C380,330 120,330 20,306 Z', RL) + ln('M30,326 C130,340 380,340 486,300', K, 7)
          + p('M40,390 C130,410 380,410 470,370 V470 H40 Z', D) + ln('M52,392 C140,408 374,408 458,376', DL, 6) + range(11, i => dot(74 + i * 37, 317 - (i > 7 ? (i - 7) * 5 : 0), 4, K)) + p('M34,300 C44,360 70,410 120,440 L104,446 C54,410 32,360 26,300 Z', DL))
        + X(140, 366, 1, -2) + X(246, 370, 1, 0) + X(352, 362, 1, 3)
        + p(PAW, W, 7, K) + p('M410,292 C430,298 452,300 470,298 L464,303 C440,304 420,302 408,296 Z', C) + ln('M448,274 V286 M462,278 V290', K, 5)
        // sea
        + p(SEA, D, 8, K) + clip('ams92w', SEA, p('M0,468 C28,446 54,446 74,466 C94,486 118,486 138,466 C158,446 180,446 200,466 C220,486 242,486 262,466 C282,446 304,446 324,466 C344,486 366,486 386,466 C406,446 440,446 480,466 V520 H0 Z', G) + ln('M0,468 C28,446 54,446 74,466 C94,486 118,486 138,466 C158,446 180,446 200,466 C220,486 242,486 262,466 C282,446 304,446 324,466 C344,486 366,486 386,466 C406,446 440,446 480,466', K, 6))
        + ln('M26,430 C46,414 64,414 78,430 C100,456 130,456 152,430 C170,412 186,412 202,430 C224,456 254,456 276,430 C294,412 310,412 326,430 C348,456 378,456 400,430 C416,414 438,412 458,428', W, 8); } };

  // ---------- Sevilla: the bridge and the orange sun ----------
  out['sevilla_naranjas_alt_1992.png'] = { colors: ['#F28C00', '#1E6B3A'],
    about: 'Seville put up new bridges for the Expo of 1992, and the one everybody photographed was the Puente del Alamillo, by the Valencian engineer and architect Santiago Calatrava. One white pylon, 142 meters tall, leans back at 58 degrees and holds a span of 200 meters with thirteen pairs of cables. There are no cables behind it: the weight of the pylon does the pulling. The sleeve patch hangs the bridge in front of a low sun, and the sun, being in Seville, has the skin of an orange.',
    svg: () => { const O = '#F28C00', OL = '#FFB84A', OD = '#C76200', G = '#1E6B3A', GL = '#4FA36B', GD = '#0F4323', K = '#10261A', W = '#FFFFFF', C = '#DCE6DF', CD = '#A3B8AB';
      const CX = 272, CY = 262, RR = 204, DECK = 'M10,322 H518 L506,404 H10 Z';
      // the pylon leans at 58 degrees
      const u = [-Math.cos(58 * Math.PI / 180), -Math.sin(58 * Math.PI / 180)], v = [-u[1], u[0]], q = (l, o) => n1(140 + u[0] * l + v[0] * o) + ',' + n1(330 + u[1] * l + v[1] * o), L = 402;
      const PYL = `M${q(-20, -44)} L${q(120, -34)} L${q(L - 34, -22)} L${q(L, -4)} L${q(L + 6, 16)} L${q(L - 40, 20)} L${q(120, 26)} L${q(-20, 34)} Z`;
      const cab = i => { const l = 62 + i * 26.4; return [140 + u[0] * l + v[0] * 20, 330 + u[1] * l + v[1] * 20, 196 + i * 24.6, 326]; };
      const c12 = cab(12), FAN = `M${n1(c12[0])},${n1(c12[1])} L${c12[2]},326 H140 Z`;
      const all = [disc(CX, CY, RR), DECK, PYL, FAN];
      const lay = (c, w) => all.map(d => p(d, c, w, c)).join('');
      const pore = range(90, i => { const a = i * 2.39996, r = 20 * Math.sqrt(i); const x = CX + r * Math.cos(a), y = CY + r * Math.sin(a); return y > 300 ? '' : `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="4.4" ry="3.4" fill="${x + y > 560 ? '#A84E00' : OD}"/>`; });
      return box(-90, -28, 626, 512) + lay(K, 46) + lay(W, 32) + lay(K, 16)
        + p(FAN, OL, 0) + dot(CX, CY, RR, O, 8, K)
        + clip('sev92o', disc(CX, CY, RR), p(`M${CX - 220},40 H${CX + 220} V480 C${CX + 210},300 ${CX + 120},110 ${CX - 60},70 Z`, OD, 0, 'none', ' opacity=".55"') + p('M88,250 C92,150 160,84 250,76 C180,110 134,170 126,262 Z', OL) + pore
          + p('M40,380 H480 V480 H40 Z', G) + p('M40,440 H480 V480 H40 Z', GD) + [[418, 180, 350], [434, 200, 300], [434, 330, 366], [450, 226, 316]].map(([y, a, b]) => ln(`M${a},${y} H${b}`, y < 440 ? OL : O, 8)).join('') + [[418, 376, 404], [434, 160, 178]].map(([y, a, b]) => ln(`M${a},${y} H${b}`, GL, 6)).join(''))
        // cables
        + p(FAN, OD) + clip('sev92f', FAN, p(disc(CX, CY, RR), OD) )
        + ln(`M${n1(c12[0])},${n1(c12[1])} L${c12[2]},326`, K, 14) + range(13, i => { const [a, b, c, d] = cab(i); return ln(`M${n1(a)},${n1(b)} L${c},${d}`, W, 3.8); })
        // pylon
        + p(PYL, W, 8, K) + clip('sev92p', PYL, p(`M${q(-30, -50)} L${q(120, -40)} L${q(L, -26)} L${q(L + 4, 0)} L${q(L - 34, -4)} L${q(120, -6)} L${q(-30, -8)} Z`, CD) + p(`M${q(-30, -10)} L${q(120, -8)} L${q(L - 34, -5)} L${q(L - 34, 4)} L${q(120, 6)} L${q(-30, 8)} Z`, C) + ln(`M${q(-20, -9)} L${q(120, -7)} L${q(L - 34, -5)} L${q(L, -4)}`, K, 4) + range(6, i => ln(`M${q(70 + i * 52, -44)} L${q(70 + i * 52, 30)}`, G, 2.6)))
        // deck
        + p(DECK, G, 8, K) + p('M14,326 H514 L512,337 H14 Z', W) + ln('M14,340 H512', K, 5) + p('M14,394 H504 L503,400 H14 Z', GD)
        + `<text x="268" y="387" font-family="Rockwell Extra Bold, Rockwell, DejaVu Serif, serif" font-weight="900" font-size="48" letter-spacing="16" fill="${W}" stroke="${GD}" stroke-width="6" paint-order="stroke" text-anchor="middle">SEVILLA</text>`; } };

  // ---------- Porto Alegre: the roper ----------
  out['porto_alegre_farrapos_alt_1992.png'] = { colors: ['#1D5C3A', '#C8102E'],
    about: 'A gaúcho inside the loop of his own lasso. Porto Alegre\'s best-known gaúcho is the Laçador, the roper, a bronze by Antônio Caringi unveiled in 1958 on the road by the airport; the folklorist Paixão Côrtes posed for it. In 1992 a city law made the statue the official symbol of Porto Alegre. This is not a drawing of the statue, who wears only a band around his head: the club\'s man has the wide hat of its first badge, the red neckerchief, and a poncho in rags, because farrapos means rags. The loop is braided rawhide.',
    svg: () => { const G = '#1D5C3A', GL = '#3F8F62', GD = '#0E3522', R = '#C8102E', RL = '#EE5063', RD = '#860A1E', Y = '#F3C12F', YL = '#FFE07A', YD = '#CF9210', K = '#111A15', D = '#3A2A22', DL = '#6B4E3D', DD = '#241812', W = '#FFFFFF', S = '#C98A5E', SL = '#E6B083', SD = '#99603C', T = '#D9B27A', TL = '#F4DBAE', TD = '#94683A';
      const CX = 250, CY = 236, RR = 214;
      const PON = 'M250,356 C330,350 408,384 444,452 L452,520 L426,500 L414,536 L386,508 L368,546 L340,514 L318,552 L290,516 L262,556 L236,518 L208,550 L184,512 L156,544 L136,506 L106,534 L92,498 L50,518 L58,452 C94,384 170,350 250,356 Z';
      const HAT = 'M32,168 C84,206 150,196 172,186 C166,130 170,84 190,68 C210,54 234,72 250,72 C266,72 290,54 310,68 C330,84 334,130 328,186 C350,196 416,206 468,168 C462,222 356,242 250,242 C144,242 38,222 32,168 Z';
      const FACE = 'M176,206 C172,262 176,306 198,336 C214,358 234,368 250,368 C266,368 286,358 302,336 C324,306 328,262 324,206 Z';
      const FIST = 'M352,404 C350,382 370,372 388,376 C404,368 424,374 430,388 C444,392 448,408 442,420 C448,436 438,450 424,452 C404,462 372,458 362,444 C350,436 346,418 352,404 Z';
      const COIL = [[398, 492, 30, 44, 8], [388, 498, 32, 50, -4]];
      const lay = (c, w) => dot(CX, CY, RR + 15, c, w, c) + [PON, HAT].map(d => p(d, c, w, c)).join('') + COIL.map(([x, y, a, b, r]) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${c}" stroke-width="${w + 14}"/>`).join('') + p(FIST, c, w, c);
      const N = 58, braid = range(N, i => { const a = (i + .5) * 360 / N; return at(CX, CY, a, 1, p(`M${RR - 15},-11 C${RR - 4},-13 ${RR + 8},-4 ${RR + 15},11 C${RR + 4},13 ${RR - 8},6 ${RR - 15},-11 Z`, i % 2 ? T : TL, 3.6, D)); });
      const eye = (x, m) => p(`M${x - 17},250 C${x - 8},240 ${x + 8},240 ${x + 17},250 C${x + 8},258 ${x - 8},258 ${x - 17},250 Z`, W, 4, K) + dot(x + m, 249, 6.6, K) + dot(x + m - 2, 246.5, 2.2, W);
      return box(20, -8, 460, 574) + lay(K, 46) + lay(W, 32) + lay(K, 16)
        // the ground inside the loop: a low sun over the pampas
        + dot(CX, CY, RR, Y) + clip('poa92g', disc(CX, CY, RR), range(18, i => at(CX, 250, i * 20, 1, p('M0,0 L300,-26 V26 Z', YL))) + p('M20,300 C120,284 380,284 480,300 V470 H20 Z', G) + p('M20,330 C120,312 380,312 480,330 V470 H20 Z', GD) + ln('M20,300 C120,284 380,284 480,300', K, 5))
        + dot(CX, CY, RR, 'none', 44, K) + dot(CX, CY, RR, 'none', 30, TD) + braid + dot(CX, CY, RR + 17, 'none', 5, K) + dot(CX, CY, RR - 17, 'none', 5, K)
        // poncho
        + p(PON, G, 8, K) + clip('poa92p', PON, p('M40,360 H170 C120,410 104,470 108,560 H40 Z', GL) + p('M470,360 H340 C390,410 400,470 396,560 H470 Z', GD) + ln('M44,484 C110,440 390,440 456,484', K, 34) + ln('M44,484 C110,440 390,440 456,484', R, 24) + ln('M44,480 C110,436 390,436 456,480', RL, 5) + ln('M52,458 C116,414 384,414 448,458', Y, 6) + ln('M44,510 C110,466 390,466 456,510', Y, 6)
          + ln('M92,498 L98,470 M136,506 L140,484 M184,512 L184,488 M236,518 L236,496 M290,516 L288,492 M340,514 L336,490', K, 4) + ln('M150,384 C132,404 124,420 120,440 M196,392 C188,410 184,424 184,436 M306,392 C314,410 318,424 318,436', GD, 6))
        // neckerchief
        + p('M178,340 C200,392 300,392 322,340 L336,368 C300,418 200,418 164,368 Z', R, 7, K) + p('M250,398 L212,470 L238,462 L252,476 L268,460 L290,468 Z', R, 7, K) + p('M246,410 L224,460 L238,452 Z', RL) + p('M256,412 L276,458 L266,452 Z', RD) + ln('M182,368 C214,394 256,396 288,386', RL, 6) + p('M228,386 H272 L266,414 H234 Z', RD, 7, K) + ln('M236,394 H262', RL, 5)
        // face
        + p('M178,250 C160,244 156,262 162,280 C166,294 176,298 184,294 Z', S, 7, K) + p('M322,250 C340,244 344,262 338,280 C334,294 324,298 316,294 Z', SD, 7, K)
        + p(FACE, S, 8, K) + clip('poa92f', FACE, p('M330,200 H292 C304,270 300,330 262,372 H330 Z', SD) + p('M172,226 H200 C190,270 196,310 214,340 L190,330 C172,300 170,260 172,226 Z', SL) + p('M170,200 H330 V228 C290,240 210,240 170,228 Z', DD) + p('M172,226 H196 L190,300 L176,290 Z M328,226 H304 L310,300 L324,290 Z', DD) + ln('M204,276 C210,282 218,282 224,278 M276,278 C282,282 290,282 296,276', SD, 4))
        + eye(217, 3) + eye(283, 3) + ln('M196,240 C206,230 224,232 236,240 M264,240 C276,232 294,230 304,240', K, 10)
        + p('M242,244 C240,266 232,280 228,290 C234,302 266,302 272,290 C268,280 260,266 258,244 Z', S, 0) + ln('M242,250 C240,268 230,280 228,290 C232,298 240,298 244,294 M272,290 C268,298 260,298 256,294', K, 5) + p('M246,250 L246,284 L254,284 L254,250 Z', SL)
        + ln('M236,334 H264', K, 6) + p('M250,302 C236,294 214,298 200,312 C190,322 176,322 168,314 C172,338 200,346 222,336 C236,330 244,326 250,320 C256,326 264,330 278,336 C300,346 328,338 332,314 C324,322 310,322 300,312 C286,298 264,294 250,302 Z', K, 5, K) + ln('M240,306 C222,304 210,316 198,326 M260,306 C278,304 290,316 302,326', DL, 5) + p('M238,342 H262 L256,362 L250,372 L244,362 Z', K, 4, K)
        // hat and chin strap
        + p(HAT, D, 8, K) + clip('poa92t', HAT, p('M176,190 C172,130 176,86 196,72 C212,66 222,72 232,76 C206,96 200,140 206,196 Z', DL) + p('M330,60 H300 C316,100 316,150 306,200 H340 Z', DD) + p('M166,158 C210,176 290,176 334,158 V190 C290,208 210,208 166,190 Z', R, 6, K) + ln('M172,170 C212,186 262,188 300,180', RL, 6) + p('M40,190 C100,240 400,240 460,190 V250 H40 Z', DD) + ln('M64,186 C110,210 160,206 186,200', DL, 6) + ln('M250,80 C244,96 244,110 250,122', DD, 7))
        // the lasso in his hand
        + COIL.map(([x, y, a, b, r]) => { const e = (c, w, x2 = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" transform="rotate(${r} ${x} ${y})" fill="none" stroke="${c}" stroke-width="${w}"${x2}/>`; return e(K, 21) + e(T, 11) + e(TD, 11, ' stroke-dasharray="3 9"'); }).join('')
        + p(FIST, S, 8, K) + p('M362,392 C372,380 388,382 398,384 L394,394 C382,392 370,396 362,406 Z', SL) + ln('M362,410 C378,400 392,402 404,408 M364,428 C380,420 394,420 406,426 M396,390 C414,384 424,390 428,396 M404,408 C414,402 430,404 438,414 M406,426 C416,424 430,426 436,432', K, 5) + p('M424,452 C404,462 372,458 362,444 C384,450 410,448 438,434 Z', SD); } };

  // ---------- Savannah: the iron dolphin ----------
  out['savannah_privateers_alt_1992.png'] = { colors: ['#5A1F1B', '#8CC7C4', '#FFFFFF'],
    about: 'When it rains in Savannah, fish spit on the sidewalks. Many of the old houses have cast-iron downspouts whose last length is a scaly, big-mouthed creature with the water running out between its jaws, a fashion from the 19th century. People there call them dolphins, although they look like no dolphin that ever swam, only like the ones on old maps. The club has put one on its cap, painted in its own dark red, with the rain in haint blue.',
    svg: () => { const B = '#5A1F1B', BL = '#94433A', BH = '#C9796B', BD = '#34100E', K = '#1C0807', H = '#8CC7C4', HL = '#C9EAE7', HD = '#4F928F', HK = '#2C6361', W = '#FFFFFF';
      const PIPE = 'M112,-22 H222 V96 H112 Z', C1 = 'M98,74 H236 C246,74 246,104 236,104 H98 C88,104 88,74 98,74 Z', C0 = 'M100,-34 H234 C242,-34 242,-10 234,-10 H100 C92,-10 92,-34 100,-34 Z';
      const BODY = 'M114,100 H220 C222,150 244,186 290,206 L330,420 C260,452 170,430 126,360 C84,290 100,190 114,100 Z';
      const HEAD = 'M226,300 C216,250 236,206 282,190 C300,166 334,164 346,190 C376,196 400,214 424,214 C440,212 448,196 466,200 C488,206 488,240 466,250 C440,262 410,262 384,270 C356,280 336,300 334,326 C342,352 370,366 402,368 C420,368 428,354 444,360 C464,370 458,400 436,408 C396,428 330,444 282,428 C244,412 230,360 226,300 Z';
      const WAT = 'M300,322 C350,268 420,262 462,290 C508,322 520,390 522,470 C536,476 548,490 552,506 C520,520 380,522 340,508 C344,488 364,474 384,474 C392,456 404,446 416,446 C420,400 410,368 384,362 C350,356 320,346 300,322 Z';
      const spine = (x, y, a, l, w) => at(x, y, a, 1, p(`M0,${-w} C${l * .5},${-w * .9} ${l * .8},${-w * .7} ${l},${-w * 1.3} C${l * .9},${-w * .1} ${l * .6},${w * .8} 0,${w} Z`, 'CC', 0)).replace('CC', '#CC');
      const fin = [[112, 178, 200, 62, 20], [104, 222, 190, 76, 22], [104, 268, 180, 84, 23], [114, 314, 166, 84, 23], [138, 358, 150, 78, 22], [174, 394, 134, 66, 20]];
      const fins = (c, w) => fin.map(f => spine(...f).replace('fill="#CC"', `fill="${c}"`).replace('stroke="none" stroke-width="0"', `stroke="${c}" stroke-width="${w}"`)).join('');
      const FR = 'M252,398 C222,404 196,428 176,470 C200,462 210,464 216,474 C226,460 238,458 246,468 C254,452 268,450 280,460 C288,436 280,410 252,398 Z';
      const all = [PIPE, C0, C1, BODY, HEAD, WAT, FR];
      const lay = (c, w) => fins(c, w) + all.map(d => p(d, c, w, c)).join('');
      const scales = range(13, r => range(12, i => { const x = 78 + i * 30 + (r % 2) * 15, y = 96 + r * 27; const lit = x < 150 + r * 5; return p(`M${x - 15},${y} C${x - 15},${y + 20} ${x - 8},${y + 30} ${x},${y + 34} C${x + 8},${y + 30} ${x + 15},${y + 20} ${x + 15},${y} Z`, lit ? BL : B, 4.5, K) + ln(`M${x - 7},${y + 14} C${x - 6},${y + 20} ${x - 3},${y + 24} ${x},${y + 26}`, lit ? BH : BL, 4); }));
      const tooth = (x, y, a, s) => at(x, y, a, s, p('M-11,0 C-9,14 -4,24 0,30 C4,24 9,14 11,0 Z', W, 5, K));
      return box(14, -44, 546, 568) + lay(K, 46) + lay(W, 32) + lay(K, 16)
        // the pipe
        + p(PIPE, B, 8, K) + p('M124,-6 H146 V72 H124 Z', BL) + p('M130,-6 H137 V72 H130 Z', BH) + p('M196,-6 H217 V72 H196 Z', BD)
        // back fins
        + fin.map(f => { const [x, y, a, l, w] = f; return at(x, y, a, 1, p(`M0,${-w} C${l * .5},${-w * .9} ${l * .8},${-w * .7} ${l},${-w * 1.3} C${l * .9},${-w * .1} ${l * .6},${w * .8} 0,${w} Z`, HD, 7, K) + p(`M0,${w * .1} C${l * .4},${w * .2} ${l * .7},${-w * .2} ${l * .86},${-w * .9} C${l * .82},${-w * .1} ${l * .56},${w * .56} 0,${w * .7} Z`, H)); }).reverse().join('')
        + p(BODY, B, 8, K) + clip('sav92b', BODY, scales + p('M230,90 C230,160 256,200 300,214 L330,430 H280 C220,380 190,220 200,90 Z', K, 0, 'none', ' opacity=".28"')) + p(BODY, 'none', 8, K)
        + [[C0, -28], [C1, 82]].map(([d, y]) => p(d, B, 8, K) + ln(`M104,${y + 3} H200`, BH, 6) + ln(`M106,${y + (y < 0 ? 13 : 17)} H228`, BD, 5)).join('')
        // the mouth, with the water coming out
        + p('M290,250 L440,236 L452,300 L436,392 L300,410 Z', K, 0)
        + p(WAT, H, 8, K) + clip('sav92w', WAT, p('M300,322 C350,268 420,262 462,290 C508,322 520,390 522,470 L502,470 C498,392 486,336 446,308 C404,284 350,290 310,334 Z', HL) + p('M330,350 C380,340 424,356 438,400 C444,430 442,450 440,480 H410 C420,410 410,376 380,362 Z', HD)
          + ln('M352,318 C396,302 436,316 456,352 C472,384 476,420 476,462', W, 9) + ln('M380,336 C414,334 438,352 448,384 C456,410 458,432 458,452', HK, 6) + ln('M494,372 C500,400 502,424 502,452', HD, 6)
          + p('M330,520 C340,492 372,484 392,494 C400,474 424,470 436,484 C452,466 480,468 488,486 C508,476 536,486 552,512 V530 H330 Z', HL) + ln('M392,494 C396,500 398,506 398,512 M436,484 C442,492 444,500 444,508 M488,486 C484,494 484,502 486,510', HD, 6))
        // head
        + p(HEAD, B, 8, K) + clip('sav92h', HEAD, p('M226,300 C216,250 236,206 282,190 C300,170 330,168 342,192 C376,200 400,218 426,218 C444,216 452,202 470,204 L474,222 C440,232 400,236 370,226 C320,214 270,236 256,300 Z', BL) + p('M240,350 C270,410 340,424 436,392 L450,400 C420,440 330,460 270,436 C244,420 230,390 226,340 Z', BD) + p('M334,326 C342,352 370,366 402,368 C420,368 428,354 444,360 L446,372 C420,384 380,386 350,374 C330,364 322,344 326,320 Z', BL))
        + ln('M296,184 C312,176 330,180 336,192 M262,214 C246,232 240,254 240,280', BH, 7) + ln('M388,222 C412,232 440,226 462,212', BH, 6)
        + [[372, 272, -8, .95], [402, 263, -6, 1], [434, 258, -4, .95]].map(t => tooth(...t)).join('') + [[360, 362, 196, .8], [388, 370, 190, .85], [416, 368, 184, .8]].map(t => tooth(...t)).join('')
        + ln('M334,326 C336,300 356,280 384,270 C410,262 440,262 466,250 M334,326 C342,352 370,366 402,368 C420,368 428,354 444,360', K, 8)
        + dot(456, 222, 6, K) + ln('M348,410 C376,410 400,404 420,396', BL, 6)
        // gill frill
        + [[246, 236, 214, 60], [236, 276, 196, 66], [240, 318, 176, 66], [256, 358, 156, 60]].map(([x, y, a, l]) => at(x, y, a, 1, p(`M-14,-24 C${l * .4},-26 ${l * .8},-16 ${l},-2 C${l * .8},14 ${l * .4},26 -14,24 Z`, H, 7, K) + ln(`M0,0 H${l * .6}`, HK, 5) + p(`M0,-16 C${l * .4},-18 ${l * .66},-10 ${l * .8},-4 C${l * .5},-8 ${l * .3},-9 0,-8 Z`, HL))).join('')
        + ln('M256,214 C240,260 244,330 274,384', K, 16) + ln('M256,214 C240,260 244,330 274,384', BL, 6)
        // brow and eye
        + dot(316, 238, 27, K) + dot(316, 238, 20, HL) + dot(321, 240, 10, K) + dot(317, 235, 3.8, W) + p('M276,232 C284,204 312,192 350,212 L366,232 C340,220 312,214 290,238 Z', B, 7, K) + ln('M292,220 C308,206 326,208 342,216', BH, 5)
        + p(FR, H, 8, K) + ln('M250,414 C232,426 214,444 200,462 M260,416 C252,430 246,444 244,456 M268,418 C272,430 274,440 272,448', HK, 5) + ln('M240,414 C224,424 210,438 198,452', HL, 5); } };

  return out;
};
