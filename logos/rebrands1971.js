// The 1971 logos: the redesigns due that year (Bangkok, Little Rock, Saigon) and the All-Star Game at Nairobi. Same rules
// as logos/sixties.js: a different archetype each, built on the city's own craft and history, no pinned baseball, no
// shared banner. `data-edge` marks the outline.
module.exports = () => {
  const K = '#111', W = '#fff', out = {};
  const SERIF_F = 'DejaVu Serif, Georgia, serif', SANS_F = 'DejaVu Sans, Arial, sans-serif', THAI = 'Loma, Leelawadee UI, Tahoma, sans-serif';
  const FAT = 'Cooper Black, DejaVu Serif, Georgia, serif';
  const tx = (s, x, y, size, fill, o = {}) => `<text x="${x}" y="${y}" font-family="${o.font || SERIF_F}" font-weight="${o.weight || 'bold'}" font-size="${size}" fill="${fill}" text-anchor="middle"${o.ls ? ` letter-spacing="${o.ls}"` : ''}${o.len ? ` textLength="${o.len}" lengthAdjust="spacingAndGlyphs"` : ''}${o.line ? ` stroke="${o.line}" stroke-width="${o.w || 8}" paint-order="stroke" stroke-linejoin="round"` : ''}>${s}</text>`;
  const flip = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const box = (x0, y0, x1, y1) => `<path data-edge="" d="M${x0},${y0} H${x1} V${y1} H${x0} Z" fill="none" stroke="none"/>`;
  const p = (d, fill, w = 5, stroke = K) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const ln = (d, c, w, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
  const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const n1 = v => v.toFixed(1);
  const pol = (cx, cy, r, a) => `${n1(cx + r * Math.cos(a))},${n1(cy + r * Math.sin(a))}`;

  // ---------- Bangkok: Erawan, the three-headed elephant ----------
  out['bangkok_elephants_1971.png'] = { colors: ['#233F94', '#E6E6E6'], about: 'Erawan is the white elephant that carries the god Indra, shown in Thai art with three heads. Bangkok took Indra as its patron when it was founded as the royal capital, and the pair look out from the great tower of Wat Arun, across the river. The 1971 mark lets the club\'s elephant grow into Erawan, each head in the tall gilded crown of a temple dancer, over a board set with porcelain flowers like the ones that cover the same tower. The trunk hangs between Bang and Kok, and the city\'s Thai name, Krung Thep (กรุงเทพ), is on the lotus petal below. That November the prime minister, Thanom Kittikachorn, overthrew his own elected government, and in December the military ordered Bangkok and Thonburi, on the two banks of the Chao Phraya, joined into one city.',
    svg: () => { const B = '#233F94', Dk = '#13235A', S = '#E6E6E6', Sh = '#B4BCCB', G = '#E9B93A', Gd = '#A8760F', R = '#C8283C', Pk = '#EFB4BC', T = '#2E9C8E';
      const crown = (x, y, s, rot) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">`
        + p('M0,-134 C3,-112 6,-98 9,-84 H-9 C-6,-98 -3,-112 0,-134 Z', G, 5) + [[-84, 17, 13], [-66, 26, 18], [-46, 36, 25]].map(([yy, a, b]) => p(`M${-b},${yy} H${b} L${a},${yy + 20} H${-a} Z`, G, 5) + ln(`M${-b + 4},${yy + 7} H${b - 4}`, R, 3.5)).join('')
        + p('M-44,-26 H44 L52,8 C30,16 -30,16 -52,8 Z', G, 5) + range(5, i => `<circle cx="${-32 + i * 16}" cy="-8" r="6" fill="${[R, T][i % 2]}" stroke="${K}" stroke-width="2.5"/>`)
        + p('M-52,6 C-66,-4 -68,-24 -60,-42 C-58,-26 -50,-18 -44,-16 Z M52,6 C66,-4 68,-24 60,-42 C58,-26 50,-18 44,-16 Z', G, 4.5) + `</g>`;
      const side = p('M206,130 C160,112 116,124 102,160 C90,190 90,214 80,240 C70,268 52,282 42,272 C36,264 42,254 52,254 L46,236 C22,234 8,258 16,282 C28,314 78,310 102,276 C112,262 122,262 132,268 C152,292 180,300 214,290 Z', S, 9)
        + ln('M93,216 L108,224 M86,238 L102,248 M75,257 L89,269 M58,270 L66,285', Sh, 5)
        + p('M126,248 C104,270 74,256 60,214 C82,240 104,238 116,224 Z', '#FFF6DC', 5) + ln('M114,190 C122,180 136,180 144,190', K, 5) + `<circle cx="129" cy="193" r="6.5" fill="${K}"/>`
        + p('M106,152 C126,132 160,126 190,134 L186,152 C160,146 132,152 114,168 Z', G, 4.5) + [[124, 153], [146, 144], [168, 142]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="${R}"/>`).join('');
      const ear = p('M200,160 C176,130 140,146 134,190 C128,236 146,286 178,296 C194,298 206,280 212,258 Z', S, 9) + p('M194,176 C176,158 156,168 151,198 C147,232 160,266 178,274 C188,268 196,250 200,236 Z', Pk, 0, 'none');
      const HEAD = 'M250,122 C300,122 326,150 323,192 C321,222 306,238 298,262 C290,290 287,320 286,356 C285,386 296,400 312,398 C322,396 322,384 314,380 L326,364 C346,374 346,408 320,418 C278,430 226,410 220,360 C217,320 212,290 202,262 C194,238 179,222 177,192 C174,150 200,122 250,122 Z';
      const head = p(HEAD, S, 9) + range(7, i => ln(`M${n1(216 + i * 1.2)},${286 + i * 17} C236,${296 + i * 17} 262,${296 + i * 17} ${n1(284 - i * 0.6)},${286 + i * 17}`, Sh, 4.5))
        + clip('bk71n', HEAD, p('M176,120 H324 V172 C296,170 268,196 250,234 C232,196 204,170 176,172 Z', G, 5) + `<path d="M190,160 C214,164 238,190 250,214 C262,190 286,164 310,160 V110 H190 Z" fill="${B}"/>` + range(7, i => ln(`M${178 + i * 18},120 l60,90 M${322 - i * 18},120 l-60,90`, G, 1.8)))
        + p('M250,150 L264,172 L250,198 L236,172 Z', R, 4.5) + flip(ln('M192,214 C200,202 216,203 224,214', K, 5) + `<circle cx="209" cy="217" r="7" fill="${K}"/><circle cx="211" cy="214" r="2.2" fill="${W}"/>`);
      const tusk = flip(p('M206,256 C200,292 172,312 142,298 C164,290 178,274 182,246 Z', '#FFF6DC', 6));
      const BOARD = 'M44,318 H456 C462,302 478,296 490,300 C480,312 482,322 486,332 C474,348 474,384 486,400 C482,410 480,420 490,432 C478,436 462,430 456,414 H44 C38,430 22,436 10,432 C20,420 18,410 14,400 C26,384 26,348 14,332 C18,322 20,312 10,300 C22,296 38,302 44,318 Z';
      const fl = (x, y, c) => range(5, i => `<circle cx="${n1(x + 5 * Math.cos(i * 1.257 - 1.57))}" cy="${n1(y + 5 * Math.sin(i * 1.257 - 1.57))}" r="3.6" fill="${c}"/>`) + `<circle cx="${x}" cy="${y}" r="2.6" fill="${G}"/>`;
      const board = p(BOARD, B, 10) + ln('M46,328 H454 M46,404 H454', G, 3) + [[52, 334], [52, 398]].map(([a, y]) => range(17, i => { const x = a + i * 24.75; return x > 205 && x < 300 ? '' : fl(x, y + (y < 360 ? 4 : -4), [W, '#F2A0AE', '#8FD6C6'][i % 3]); })).join('');
      const petal = p('M250,494 C196,488 150,462 122,414 H378 C350,462 304,488 250,494 Z', R, 9) + ln('M250,483 C204,478 166,458 140,424 M250,483 C296,478 334,458 360,424', G, 3.5);
      return box(8, 10, 492, 494) + flip(crown(152, 134, 0.86, -17) + side) + petal + flip(ear) + board + tusk + crown(250, 122, 0.8, 0) + head
        + tx('BANG', 129, 382, 43, W, { len: 140, line: Dk, w: 8 }) + tx('KOK', 395, 382, 43, W, { len: 96, line: Dk, w: 8 }) + tx('กรุงเทพ', 250, 458, 35, G, { font: THAI, line: '#5E0E1A', w: 6 });
    } };

  // ---------- Little Rock: a supergraphic of Pinnacle Mountain ----------
  out['little_rock_pinnacles_1971.png'] = { colors: ['#14532D', '#A9D6E5'], about: 'Bold stripes running over walls, vans and storefronts were the look of 1971, and here they run over Pinnacle Mountain, the steep cone west of Little Rock. The mountain is still cut in facets and a brilliant stands in the sky behind it, for the diamonds of the first crest. Down in front a towboat pushes its barges round the bend: the first commercial barges had reached the Port of Little Rock in January 1969, and in June 1971 President Nixon dedicated the finished Arkansas River waterway, 440 miles of locks and dams from the Mississippi to the edge of Tulsa.',
    svg: () => { const G = '#14532D', D = '#0B331B', M = '#2F8A4C', L = '#A9D6E5', Y = '#F4C542', O = '#E4702E', Cr = '#FFF7E2', Bl = '#3E8FB0';
      const bell = (A, s, b, h) => 'M' + Array.from({ length: 61 }, (_, i) => { const x = 250 - h + i * h / 30; return `${n1(x)},${n1(b - A * Math.exp(-Math.pow(Math.abs(x - 250) / s, 2.3)))}`; }).join(' L');
      const shape = (A, s, b, h, e = 476) => `${bell(A, s, b, h)} V${e} H${250 - h} Z`;
      const PANEL = `${bell(318, 150, 340, 232)} C486,372 486,430 474,452 C466,474 452,484 430,484 H70 C48,484 34,474 26,452 C14,430 14,372 18,340 Z`;
      const bands = [[292, 139, G], [270, 128, Y], [248, 117, O], [226, 106, Cr]].map(([A, s, c]) => `<path d="${shape(A, s, 346, 232)}" fill="${c}"/>`).join('');
      const IN = shape(206, 96, 350, 150, 350);
      const peak = `<path d="M118,350 L190,268 L222,226 L246,202 L276,228 L312,274 L382,350 Z" fill="${G}"/><path d="M246,202 L222,226 L212,290 L240,262 Z M190,268 L212,290 L176,330 L150,316 Z" fill="${M}"/><path d="M246,202 L240,262 L272,300 L276,228 Z" fill="#1F6D3A"/><path d="M212,290 L240,262 L272,300 L226,336 L176,330 Z" fill="#54AE6B"/><path d="M276,228 L272,300 L312,274 Z" fill="${D}"/><path d="M272,300 L312,274 L350,318 L300,340 Z" fill="#1A5F33"/>`;
      const gem = `<g transform="translate(250 184) scale(.72)"><path d="M-26,-14 L-14,-26 H14 L26,-14 L0,18 Z" fill="${W}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>${ln('M-26,-14 H26 M-14,-26 L-9,-14 L0,18 L9,-14 L14,-26 M-9,-14 L0,-26 L9,-14', Bl, 2.2)}</g>`;
      const river = `<path d="M100,314 C160,300 230,306 262,318 C306,334 350,322 400,316 V360 H100 Z" fill="${Bl}"/>` + ln('M150,322 C180,316 210,318 232,324 M286,342 C310,344 330,338 350,336', L, 3);
      const barge = x => `<path d="M${x},322 H${x + 36} L${x + 33},336 H${x + 3} Z" fill="${O}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M${x + 5},322 q13,-10 26,0" fill="${Y}" stroke="${K}" stroke-width="3"/>`;
      const boat = barge(172) + barge(210) + p('M250,316 H306 L302,337 H250 Z', Cr, 4) + p('M260,300 H298 V316 H260 Z', W, 3.5) + p('M266,286 H286 V300 H266 Z', W, 3.5) + p('M290,284 H296 V300 H290 Z', O, 3) + `<path d="M270,290 H282 V295 H270 Z M264,305 H270 V311 H264 Z M276,305 H282 V311 H276 Z M288,305 H294 V311 H288 Z" fill="${Bl}"/>`;
      return `<path data-edge="" d="${PANEL}" fill="${L}" stroke="${K}" stroke-width="13" stroke-linejoin="round"/>`
        + clip('lr71p', PANEL, bands) + clip('lr71i', IN, `<rect width="500" height="500" fill="#D9EFF6"/>${range(9, i => `<path d="M250,176 L${pol(250, 176, 200, i * 0.698)} L${pol(250, 176, 200, i * 0.698 + 0.33)} Z" fill="${W}" opacity=".75"/>`)}` + peak + gem + river + boat) + `<path d="${bell(206, 96, 350, 150)}" fill="none" stroke="${K}" stroke-width="7"/>`
        + clip('lr71q', PANEL, `<rect x="0" y="346" width="500" height="150" fill="${G}"/><rect x="0" y="346" width="500" height="6" fill="${K}"/><path d="M0,467 H500" stroke="${Y}" stroke-width="6"/><path d="M0,475 H500" stroke="${O}" stroke-width="10"/>`)
        + `<path d="${PANEL}" fill="none" stroke="${K}" stroke-width="13" stroke-linejoin="round"/>`
        + tx('Little Rock', 250, 414, 74, Cr, { font: FAT, weight: 'normal', len: 400, line: K, w: 12 }) + tx('PINNACLES', 250, 456, 34, L, { font: SANS_F, len: 330 });
    } };

  // ---------- Saigon: a sampan on a lacquer dish ----------
  out['saigon_rivermen_1971.png'] = { colors: ['#9C2230', '#58B5A0'], about: 'Lacquer from the workshops of Thủ Dầu Một, just up the river, was sold in shops all over Saigon: resin brushed on in layers and rubbed down, with crushed eggshell and mother-of-pearl set into the surface. The 1971 mark is a dish of it, with a boatman standing to his crossed oars under an eggshell moon, water palms on the bank, and the painted eye of the first crest still watching from the bow. Saigon was the capital of South Vietnam, at war and crowded with refugees. That October President Nguyễn Văn Thiệu was re-elected with nobody running against him, after both his rivals withdrew.',
    svg: () => { const R = '#9C2230', Dr = '#64121D', T = '#58B5A0', Td = '#1E6B62', G = '#E2B04A', Bk = '#17100F', E = '#F3EAD3', C = 250;
      const lobe = (r, a) => 'M' + Array.from({ length: 193 }, (_, i) => { const th = i * Math.PI / 96; return pol(C, C, r + a * Math.pow(Math.abs(Math.cos(4 * th)), 0.8), th); }).join(' L') + ' Z';
      const rnd = i => { const v = Math.sin(i * 127.1 + 31.7) * 43758.5453; return v - Math.floor(v); };
      const PEARL = ['#BFE6DC', '#F1C9DA', '#CFE0F6', '#E9F3D2', '#F7F1E4'];
      // Mother-of-pearl flowers and leaves on the rim, leaving the foot for the name
      const rim = range(16, i => { const th = i * Math.PI / 8 + Math.PI / 16, up = Math.sin(th); if (up > 0.5) return ''; const [x, y] = pol(C, C, 198, th).split(',');
        return `<g transform="translate(${x} ${y}) rotate(${n1(th * 180 / Math.PI + 90)})"><path d="M-34,6 C-24,-10 -14,-8 -10,0 C-18,8 -26,8 -34,6 Z M34,6 C24,-10 14,-8 10,0 C18,8 26,8 34,6 Z" fill="${PEARL[(i + 1) % 5]}"/>${range(5, k => `<ellipse cx="0" cy="-8" rx="5.6" ry="8" fill="${PEARL[(i + k) % 5]}" stroke="${Dr}" stroke-width="1.2" transform="rotate(${k * 72})"/>`)}<circle r="4" fill="${G}"/></g>`; });
      const shell = range(150, i => { const r = 66 * Math.sqrt(rnd(i)), a = rnd(i + 500) * 6.283, x = 250 + r * Math.cos(a), y = 160 + r * Math.sin(a), s = 5 + 4 * rnd(i + 900); return `<path d="M${range(5, k => `${k ? ' L' : ''}${pol(x, y, s * (0.75 + 0.4 * rnd(i * 5 + k)), k * 1.257 + a)}`)} Z" fill="${['#FFFDF4', E, '#E8DABA'][i % 3]}" stroke="#8B7A5A" stroke-width="1"/>`; });
      const frond = (x, y, a, l, c) => `<g transform="translate(${x} ${y}) rotate(${a})">${ln(`M0,0 C${n1(l * 0.3)},${n1(-l * 0.12)} ${n1(l * 0.7)},${n1(-l * 0.1)} ${l},${n1(l * 0.1)}`, c, 3.5)}${range(9, i => { const u = 0.15 + i * 0.095, px = u * l, py = -l * 0.32 * u * (1.05 - u); return ln(`M${n1(px)},${n1(py)} l9,-17 M${n1(px)},${n1(py)} l12,13`, c, 4); })}</g>`;
      const palms = [[-105, 92], [-78, 104], [-128, 82], [-52, 92], [-28, 74]].map(([a, l], i) => frond(100, 292, a, l, [T, Td, T, '#3B8F80', T][i])).join('') + [[-75, 72], [-103, 84], [-128, 78], [-152, 62]].map(([a, l], i) => frond(402, 292, a, l, [Td, T, '#3B8F80', T][i])).join('');
      const HULL = 'M72,250 C100,290 150,300 240,300 C320,300 376,292 430,238 C422,300 384,334 330,334 H176 C120,334 84,300 72,250 Z';
      const boat = p(HULL, R, 6, G) + clip('sg71h', HULL, ln('M80,280 C140,316 340,322 420,272', G, 4) + ln('M96,304 C150,326 330,330 400,300', '#C9505C', 3))
        + `<g transform="rotate(-16 374 298)"><path d="M346,298 C358,280 386,280 402,298 C386,312 358,312 346,298 Z" fill="${W}" stroke="${K}" stroke-width="4"/><circle cx="375" cy="297" r="9.5" fill="${K}"/><circle cx="378" cy="293" r="3" fill="${W}"/></g>`
        + p('M108,284 C112,238 196,234 204,298 C170,300 130,296 108,284 Z', '#B9823C', 5, Bk) + ln('M126,287 C130,256 142,248 152,247 M152,294 C154,266 158,252 162,247 M180,297 C182,274 180,258 174,250', '#6E4617', 3.5);
      const oars = ln('M250,220 L146,342 M262,220 L354,342', G, 6) + p('M139,336 L153,346 L140,370 L126,360 Z M361,336 L347,346 L360,370 L374,360 Z', G, 4, Bk);
      const man = p('M250,254 L240,300 H258 L266,264 L282,300 H298 L280,250 Z', Bk, 4, T) + p('M244,196 C258,186 278,188 286,200 L284,258 H246 Z', T, 4.5, Bk) + ln('M252,206 L234,226 L250,232 M280,206 L298,224 L284,234', '#D9A06B', 8)
        + `<circle cx="266" cy="178" r="13" fill="#D9A06B" stroke="${Bk}" stroke-width="4"/>` + p('M266,140 C282,154 300,166 312,178 C284,186 248,186 220,178 C232,166 250,154 266,140 Z', G, 4.5, Bk) + ln('M266,144 L252,180 M266,144 L280,180', '#8E6420', 2.5);
      const INNER = `M${C - 162},${C} a162,162 0 1 0 324,0 a162,162 0 1 0 -324,0 Z`;
      const waves = range(6, r => ln(`M${60 - r * 9},${330 + r * 16}` + range(12, () => ' q9,-9 18,0 t18,0'), r % 2 ? Td : '#2A7F74', 3));
      const inner = `<rect width="500" height="500" fill="${Bk}"/><circle cx="250" cy="160" r="70" fill="#C9B88E"/>${shell}<circle cx="250" cy="160" r="72" fill="none" stroke="${G}" stroke-width="3"/>` + range(60, i => `<circle cx="${n1(90 + 320 * rnd(i + 40))}" cy="${n1(90 + 190 * rnd(i + 140))}" r="1.5" fill="${G}" opacity=".8"/>`)
        + `<rect x="60" y="278" width="380" height="154" fill="#0F3D3A"/>` + `<g transform="translate(0 -14)">${palms}</g>` + waves + `<g transform="translate(0 -14)">${oars}${boat}${man}</g>`;
      return `<path data-edge="" d="${lobe(212, 26)}" fill="${R}" stroke="${K}" stroke-width="13" stroke-linejoin="round"/>` + ln(lobe(203, 24), G, 4) + rim
        + clip('sg71c', INNER, inner) + `<path d="${INNER}" fill="none" stroke="${G}" stroke-width="8"/><path d="${INNER}" fill="none" stroke="${K}" stroke-width="2.5"/>`
        + tx('SÀI GÒN', 250, 370, 43, G, { len: 178, line: Bk, w: 9 })
        + `<defs><path id="sg71r" d="M56,250 A194,194 0 0 0 444,250"/></defs><text font-family="${SERIF_F}" font-weight="bold" font-size="26" fill="${E}" text-anchor="middle" stroke="${Dr}" stroke-width="5" paint-order="stroke" stroke-linejoin="round" textLength="158" lengthAdjust="spacingAndGlyphs"><textPath href="#sg71r" startOffset="50%">RIVERMEN</textPath></text>`;
    } };

  // ---------- The 1971 All-Star Game, Nairobi: a giraffe over a kanga ----------
  out['allstar_1971.png'] = { colors: ['#D9342B', '#F6B62C'], about: 'Nairobi hosts the 1971 All-Star Game. The frame is a kanga, or leso, the printed cotton cloth worn all over Kenya. Each has a border, the pindo, a middle, the mji, and one line of Swahili, the jina, which gives the cloth its name and is usually a proverb. This one reads Mchezo wa Nyota, the game of the stars. The giraffe looking over it is a Masai giraffe, whose patches are ragged like stars; they live in Nairobi National Park, opened in 1946 at the edge of the city.',
    svg: () => { const R = '#D9342B', Y = '#F6B62C', Cr = '#FFF3D6', Br = '#7A3E16', Tn = '#F0C37A', Pk = '#E9A08C';
      const rag = (x, y, r, rot = 0, n = 5) => `<path d="M${range(n * 2, i => `${i ? ' L' : ''}${pol(x, y, i % 2 ? r * 0.56 : r, i * Math.PI / n + rot)}`)} Z" fill="${Br}" stroke="${Br}" stroke-width="3" stroke-linejoin="round"/>`;
      const NECK = 'M196,130 C196,180 184,214 172,262 H328 C316,214 304,180 304,130 Z';
      const neck = p(NECK, Tn, 11) + clip('nb71n', NECK, [[250, 226, 19, 0.2], [212, 206, 16, 0.6], [288, 206, 16, 0.1], [198, 242, 16, 0], [302, 242, 16, 0.4], [226, 254, 13, 0.8], [274, 254, 13, 0.3]].map(a => rag(...a)).join(''));
      const ear = p('M196,82 C168,52 130,48 104,62 C118,92 156,112 198,108 Z', Tn, 10) + `<path d="M180,86 C160,68 138,64 122,68 C136,86 158,98 184,98 Z" fill="${Pk}"/>`;
      const horn = p('M214,62 C212,46 210,36 208,28 H232 C232,40 234,50 236,60 Z', Tn, 9) + p('M203,30 C200,8 240,8 237,30 C228,36 212,36 203,30 Z', Br, 8);
      const FACE = 'M250,50 C286,50 312,66 310,94 C308,118 296,134 290,156 C288,170 294,180 292,192 C288,212 270,220 250,220 C230,220 212,212 208,192 C206,180 212,170 210,156 C204,134 192,118 190,94 C188,66 214,50 250,50 Z';
      const face = p(FACE, Tn, 11) + clip('nb71f', FACE, `<path d="M200,184 C214,164 286,164 300,184 V230 H200 Z" fill="${Cr}"/>` + rag(250, 84, 18, -1.57) + rag(222, 66, 9) + rag(278, 66, 9) + rag(236, 118, 9, 0.3) + rag(264, 118, 9, 0.8) + rag(250, 146, 9, 0.5))
        + flip(`<ellipse cx="209" cy="104" rx="11" ry="12" fill="${K}"/><circle cx="212" cy="99" r="3.6" fill="${W}"/>` + ln('M196,98 L184,92 M197,106 L184,106 M203,93 L194,83', K, 4.5) + `<ellipse cx="234" cy="183" rx="5" ry="7" fill="${K}" transform="rotate(24 234 183)"/>`) + ln('M226,203 C240,211 260,211 274,203', K, 4.5);
      // The cloth hangs with a slight wave
      const CLOTH = 'M34,238 C100,226 160,248 250,240 C340,232 400,252 466,238 C458,300 474,380 466,474 C400,488 340,466 250,476 C160,486 100,464 34,476 C42,390 26,310 34,238 Z';
      const cashew = (x, y, rot, c) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M-9,9 C-17,-3 -9,-15 3,-15 C11,-15 15,-9 12,-4 C8,-8 2,-5 5,2 C8,12 -4,16 -9,9 Z" fill="${c}" stroke="${K}" stroke-width="2.5"/><circle cx="-2" cy="2" r="3" fill="${R}"/></g>`;
      const wv = x => 2.5 * Math.sin((x - 34) / 432 * Math.PI * 4);
      const border = range(14, i => { const x = 60 + i * 29.2; return cashew(x, 260 - wv(x), i % 2 ? 0 : 180, i % 2 ? Y : Cr) + cashew(x, 455 - wv(x), i % 2 ? 180 : 0, i % 2 ? Cr : Y); }) + range(5, i => cashew(59, 292 + i * 32, i % 2 ? 90 : -90, i % 2 ? Cr : Y) + cashew(441, 292 + i * 32, i % 2 ? -90 : 90, i % 2 ? Cr : Y));
      const cloth = p(CLOTH, R, 12) + border + p('M82,282 C160,274 200,288 250,282 C300,276 350,288 418,282 V434 C350,440 300,428 250,434 C200,440 150,428 82,434 Z', Y, 6)
        + tx('NAIROBI', 250, 340, 54, K, { len: 290 }) + tx('ALL-STAR GAME 1971', 250, 371, 24, R, { font: SANS_F, len: 290 })
        + p('M90,384 H410 V424 H90 Z', Cr, 4.5) + tx('MCHEZO WA NYOTA', 250, 414, 28, K, { font: SANS_F, len: 296 });
      return box(26, 8, 474, 484) + neck + flip(ear + horn) + face + cloth;
    } };
  return out;
};
