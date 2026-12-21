// All-Star Game logos 1958 to 1962 (Mérida, Tokyo, Memphis, London, Montevideo); the rules are in CLAUDE.md. Each has a
// frame and a city symbol no earlier game used. make.js passes in its drawing helpers.
module.exports = ({ star, baseball, SERIF, SANS }) => {
  const K = '#111', W = '#fff';
  const t = (s, x, y, size, fill, len, o = {}) => `<text x="${x}" y="${y}" ${o.font || (o.sans ? SANS : SERIF)}${o.it ? ' font-style="italic"' : ''} font-size="${size}" fill="${fill}" text-anchor="middle"${len ? ` textLength="${len}" lengthAdjust="spacingAndGlyphs"` : ''}${o.line ? ` stroke="${o.line}" stroke-width="${o.w || 8}" paint-order="stroke"` : ''}>${s}</text>`;
  const clip = (id, P, inside) => `<defs><clipPath id="${id}"><path d="${P}"/></clipPath></defs><g clip-path="url(#${id})">${inside}</g>`;
  const solid = (d, fill, w = 12) => `<path data-edge="" d="${d}" fill="${fill}" stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const q = (p0, c, p1, s) => [(1 - s) ** 2 * p0[0] + 2 * (1 - s) * s * c[0] + s * s * p1[0], (1 - s) ** 2 * p0[1] + 2 * (1 - s) * s * c[1] + s * s * p1[1]];
  const JA = `font-family="WenQuanYi Zen Hei, Yu Gothic, Meiryo, sans-serif" font-weight="bold"`;
  const out = {};

  out['allstar_1958.png'] = { colors: ['#C2452D', '#2A9D8F'], about: 'Mérida hosts the 1958 All-Star Game. Yucatán sleeps in hammocks: they are woven by hand in the villages around the city, once from henequen and now mostly from fine cotton thread in every color, and the old houses of Mérida have iron hooks set in their walls to hang them from. The crest is one slung between two carved posts, with a baseball resting in it. The game is in Spanish, Juego de Estrellas.',
    svg: () => { const R = '#C2452D', T = '#2A9D8F', Y = '#F2B632', C = '#FFF6E3', D = '#6B3F1F', P = '#E36B8F', G = '#4E9A4A';
      const L = [96, 214], Rr = [404, 214], top = [250, 318], bot = [250, 446];
      const body = `M${L} Q${top} ${Rr} Q${bot} ${L} Z`;
      const bands = [R, Y, T, P, G, Y, R, T, P, Y, G, R, T].map((c, i) => `<rect x="${86 + i * 26}" y="190" width="26" height="250" fill="${c}"/>`).join('');
      const weave = Array.from({ length: 9 }, (_, i) => `<path d="M${L} Q250,${330 + i * 13} ${Rr}" fill="none" stroke="${K}" stroke-opacity="0.22" stroke-width="2"/>`).join('');
      const cords = side => Array.from({ length: 9 }, (_, i) => { const s = i / 8 * 0.16, a = q(L, top, Rr, s), b = q(L, bot, Rr, s); return `<path d="M64,150 L${(a[0] + (b[0] - a[0]) * (i / 8)).toFixed(1)},${(a[1] + (b[1] - a[1]) * (i / 8)).toFixed(1)}" stroke="${C}" stroke-width="3"/>`; }).join('');
      const cordSet = `<path d="M64,150 L${L}" stroke="${K}" stroke-width="10"/>${cords()}`;
      const fringe = Array.from({ length: 15 }, (_, i) => { const p = q(L, bot, Rr, 0.15 + i * 0.05); return `<path d="M${p[0].toFixed(1)},${(p[1] - 4).toFixed(1)} v26" stroke="${[R, T, Y][i % 3]}" stroke-width="6" stroke-linecap="round"/>`; }).join('');
      const post = `<path data-edge="" d="M30,40 H98 V60 H90 V478 H38 V60 H30 Z" fill="${D}" stroke="${K}" stroke-width="10" stroke-linejoin="round"/><path d="M50,90 H78 M50,250 H78 M50,410 H78" stroke="#A8743F" stroke-width="6"/><path d="M64,70 L76,84 L64,98 L52,84 Z M64,420 L76,434 L64,448 L52,434 Z" fill="${Y}" stroke="${K}" stroke-width="3"/><circle cx="64" cy="150" r="14" fill="none" stroke="${K}" stroke-width="7"/>`;
      return post + `<g transform="translate(500 0) scale(-1 1)">${post}${cordSet}</g>${cordSet}`
        + fringe + clip('ham58', body, bands + weave) + `<path data-edge="" d="${body}" fill="none" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>`
        + `<path d="M${L} Q${top} ${Rr}" fill="none" stroke="${C}" stroke-width="4"/>` + baseball(250, 222, 46)
        + t('MÉRIDA', 250, 116, 64, C, 270, { line: K, w: 10 })
        + solid('M112,392 H388 V476 H112 Z', C, 9) + `<path d="M124,404 H376 M124,464 H376" stroke="${R}" stroke-width="3" stroke-dasharray="8 6"/>`
        + t('JUEGO DE ESTRELLAS', 250, 431, 22, R, 236, { sans: 1 }) + t('1958', 250, 458, 24, T, 0, { sans: 1 }); } };

  out['allstar_1959.png'] = { colors: ['#E8562A', '#BC002D'], about: 'Tokyo hosts the 1959 All-Star Game. Tokyo Tower, painted orange and white for aircraft and at 333 meters taller than the Eiffel Tower it was modeled on, opened at Shiba Park that December past. The crest is an ema, the wooden plaque on which visitors to a Shinto shrine write a wish and hang it up by a red cord. That April the Crown Prince married Michiko Shōda, the first commoner to marry into the imperial family. The city is in kanji, 東京.',
    svg: () => { const O = '#E8562A', R = '#BC002D', Wd = '#E9C590', Dk = '#9C6B34', C = '#FFF8EC', S = '#BFE3F0';
      const P = 'M250,20 L482,140 V478 H18 V140 Z';
      const tower = 'M176,340 C206,292 224,232 236,150 L242,112 H258 L264,150 C276,232 294,292 324,340 H298 C284,312 266,300 250,300 C234,300 216,312 202,340 Z';
      const stripes = [0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="150" y="${112 + i * 34}" width="200" height="17" fill="${C}"/>`).join('');
      const lattice = Array.from({ length: 12 }, (_, i) => `<path d="M${170 + i * 14},120 l40,230 M${330 - i * 14},120 l-40,230" stroke="${K}" stroke-opacity="0.25" stroke-width="2"/>`).join('');
      return solid(P, Wd, 13) + `<path d="M250,44 L460,152 V458 H40 V152 Z" fill="none" stroke="${Dk}" stroke-width="5" stroke-linejoin="round"/>`
        + `<path d="M28,136 L250,22 L472,136" fill="none" stroke="${Dk}" stroke-width="18" stroke-linejoin="round"/><path d="M28,136 L250,22 L472,136" fill="none" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`
        + `<rect x="60" y="150" width="380" height="200" rx="10" fill="${S}" stroke="${K}" stroke-width="5"/><circle cx="250" cy="236" r="84" fill="${R}"/>`
        + `<path d="M62,320 H120 V292 H140 V306 H170 V286 H186 V320 M314,320 V280 H336 V300 H360 V288 H384 V306 H438 V348 H62 Z" fill="#5C6B7A" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`
        + clip('twr59', tower, `<rect x="150" y="100" width="200" height="250" fill="${O}"/>${stripes}${lattice}`) + `<path d="${tower}" fill="none" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`
        + `<rect x="214" y="196" width="72" height="20" fill="${C}" stroke="${K}" stroke-width="4"/><rect x="232" y="146" width="36" height="13" fill="${C}" stroke="${K}" stroke-width="4"/><path d="M246,112 L248,94 H252 L254,112 Z" fill="${O}" stroke="${K}" stroke-width="3"/>`
        + `<circle cx="250" cy="70" r="8" fill="${Dk}" stroke="${K}" stroke-width="3"/><path d="M250,62 C228,36 206,46 216,60 C224,72 244,68 250,62 C256,68 276,72 284,60 C294,46 272,36 250,62 Z" fill="${R}" stroke="${K}" stroke-width="3"/><path d="M244,66 C226,80 200,90 176,96 M256,66 C274,80 300,90 324,96" fill="none" stroke="${R}" stroke-width="5" stroke-linecap="round"/>`
        + t('All-Star Game', 250, 404, 56, R, 360, { it: 1, line: C, w: 8 }) + `<path d="M84,418 C200,428 300,428 416,414" fill="none" stroke="${R}" stroke-width="6" stroke-linecap="round"/>`
        + t('東京', 168, 462, 38, K, 0, { font: JA }) + t('1959', 334, 462, 34, K, 0, { sans: 1 }) + `<circle cx="250" cy="449" r="6" fill="${R}"/>`; } };

  out['allstar_1960.png'] = { colors: ['#14295C', '#F7C52B'], about: 'Memphis hosts the 1960 All-Star Game. The crest is a 45, the seven-inch single, with a baseball in its big center hole and a label shining like the sun over the Mississippi. In a little studio on Union Avenue, Sam Phillips\'s Sun Records cut the first records of Elvis Presley, Johnny Cash, Jerry Lee Lewis and Carl Perkins in the 1950s, and Elvis, home from the Army that March, went straight back to the top of the charts.',
    svg: () => { const N = '#14295C', Y = '#F7C52B', O = '#F08A24', R = '#B50514', C = '#FFF8EA', S = '#C9CED6', B = '#3E7CB1';
      const cx = 238, cy = 262;
      const grooves = Array.from({ length: 9 }, (_, i) => `<circle cx="${cx}" cy="${cy}" r="${222 - i * 8}" fill="none" stroke="#3A3A3E" stroke-width="2"/>`).join('');
      const rays = Array.from({ length: 16 }, (_, i) => { const a = Math.PI + i * Math.PI / 15, x = cx + 170 * Math.cos(a), y = cy - 20 + 170 * Math.sin(a); return `<path d="M${cx},${cy - 20} L${(x - 10 * Math.sin(a)).toFixed(1)},${(y + 10 * Math.cos(a)).toFixed(1)} L${(x + 10 * Math.sin(a)).toFixed(1)},${(y - 10 * Math.cos(a)).toFixed(1)} Z" fill="${O}"/>`; }).join('');
      const label = `M${cx},${cy} m-142,0 a142,142 0 1,0 284,0 a142,142 0 1,0 -284,0`;
      return `<circle data-edge="" cx="${cx}" cy="${cy}" r="230" fill="#1C1C1F" stroke="${K}" stroke-width="10"/>${grooves}<path d="M${cx - 200},${cy - 60} A210,210 0 0 1 ${cx - 70},${cy - 196}" fill="none" stroke="#6A6A72" stroke-width="10" stroke-linecap="round" opacity="0.7"/>`
        + clip('lab60', label, `<rect x="0" y="0" width="500" height="500" fill="${Y}"/>${rays}<path d="M${cx - 150},${cy + 34} H${cx + 150} V${cy + 150} H${cx - 150} Z" fill="${B}"/><path d="M${cx - 150},${cy + 50} q14,-8 28,0 t28,0 t28,0 t28,0 t28,0 t28,0 t28,0 t28,0 t28,0 t28,0 t28,0" fill="none" stroke="${C}" stroke-width="4"/><path d="M${cx - 150},${cy + 92} H${cx + 150} V${cy + 150} H${cx - 150} Z" fill="${N}"/>`)
        + `<circle cx="${cx}" cy="${cy}" r="142" fill="none" stroke="${K}" stroke-width="6"/><circle cx="${cx}" cy="${cy}" r="132" fill="none" stroke="${N}" stroke-width="3"/>`
        + t('MEMPHIS', cx, cy - 66, 50, N, 236, { line: Y, w: 6 }) + `<circle cx="${cx}" cy="${cy}" r="46" fill="#1C1C1F" stroke="${K}" stroke-width="5"/>` + baseball(cx, cy, 40)
        + t('ALL-STAR GAME', cx, cy + 124, 24, Y, 188, { sans: 1 }) + t('1960', cx - 92, cy + 8, 28, N, 0, { sans: 1 }) + t('45', cx + 92, cy + 8, 28, R, 0, { sans: 1 })
        + `<g data-edge=""><circle cx="452" cy="58" r="30" fill="${S}" stroke="${K}" stroke-width="8"/><path d="M452,58 L428,250 L372,318" fill="none" stroke="${K}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><path d="M452,58 L428,250 L372,318" fill="none" stroke="${S}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M360,300 L392,326 L376,346 L344,320 Z" fill="${S}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/></g><circle cx="452" cy="58" r="9" fill="${K}"/>`; } };

  out['allstar_1961.png'] = { colors: ['#D6001C', '#111111'], about: 'London hosts the 1961 All-Star Game. The crest is the front of a Routemaster, the red double-decker built for London Transport, which went into service in 1956 and from 1959 replaced the city\'s trolleybuses route by route; this one shows the game on its destination blind, with the city\'s name on its plate.',
    svg: () => { const R = '#D6001C', D = '#8E0012', C = '#F3E6C4', G = '#9FC6DA', S = '#C9CED6', Y = '#F6D36B', Gd = '#C9A23A';
      const P = 'M56,430 V112 C56,52 120,30 250,30 C380,30 444,52 444,112 V430 Z';
      const win = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${G}" stroke="${C}" stroke-width="8"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="none" stroke="${K}" stroke-width="3"/><path d="M${x + 20},${y + h - 16} L${x + 60},${y + 16}" stroke="${W}" stroke-width="8" opacity="0.5"/>`;
      return solid(P, R, 13) + `<path d="M70,160 H430" stroke="${D}" stroke-width="5"/>` + win(86, 66, 152, 88) + win(262, 66, 152, 88)
        + `<rect x="100" y="172" width="300" height="76" rx="6" fill="${K}" stroke="${S}" stroke-width="6"/>` + t('ALL-STAR GAME', 250, 204, 30, W, 260, { sans: 1 }) + t('1961', 250, 238, 28, Y, 0, { sans: 1 })
        + `<path d="M64,262 H436" stroke="${C}" stroke-width="10"/><path d="M64,262 H436" stroke="${K}" stroke-width="3"/>`
        + win(262, 278, 150, 58) + `<rect x="92" y="282" width="150" height="40" rx="6" fill="${D}" stroke="${K}" stroke-width="3"/>` + t('LONDON', 167, 311, 26, Gd, 128, { sans: 1 })
        + `<rect x="180" y="330" width="140" height="82" rx="10" fill="${S}" stroke="${K}" stroke-width="5"/>${Array.from({ length: 11 }, (_, i) => `<path d="M${192 + i * 11.6},340 V402" stroke="#7D838C" stroke-width="5"/>`).join('')}`
        + [112, 388].map(x => `<circle cx="${x}" cy="378" r="28" fill="${S}" stroke="${K}" stroke-width="5"/><circle cx="${x}" cy="378" r="19" fill="${Y}" stroke="${K}" stroke-width="3"/>`).join('')
        + `<path data-edge="" d="M70,430 h76 v46 h-76 Z M354,430 h76 v46 h-76 Z" fill="#2A2A2E" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>`
        + solid('M28,418 H472 V452 H28 Z', '#2A2A2E', 10) + `<rect x="168" y="420" width="164" height="30" fill="${K}" stroke="${S}" stroke-width="3"/>` + t('ASG 1961', 250, 443, 22, S, 140, { sans: 1 }); } };

  out['allstar_1962.png'] = { colors: ['#6CB4E4', '#6B3A1E'], about: 'Montevideo hosts the 1962 All-Star Game. The crest is a mate, the gourd of yerba that Uruguayans pass around and carry everywhere, with its silver rim and the silver straw, the bombilla. Tooled on its leather is the Palacio Salvo on Plaza Independencia, the tallest building in South America when it opened in 1928, over the water of the Río de la Plata. Peñarol had just won the first two Copa Libertadores, in 1960 and 1961. The game is in Spanish, Juego de Estrellas.',
    svg: () => { const L = '#6B3A1E', Lt = '#8C5530', S = '#C9CED6', Sd = '#8D939C', C = '#F5E6C8', B = '#6CB4E4', N = '#0B2A5B', Y = '#F2C14E';
      const G = 'M150,150 C58,196 34,318 84,400 C130,476 370,476 416,400 C466,318 442,196 350,150 Z';
      const salvo = `<path d="M190,372 V300 H214 V284 H232 V236 H240 V214 H246 V196 H254 V214 H260 V236 H268 V284 H286 V300 H310 V372 Z" fill="${C}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M244,196 Q250,180 256,196 Z" fill="${C}" stroke="${K}" stroke-width="3"/><path d="M250,180 V164" stroke="${K}" stroke-width="3"/><circle cx="250" cy="166" r="4" fill="${Y}"/>${[300, 316, 332, 348].map(y => [200, 220, 270, 290].map(x => `<rect x="${x - 3}" y="${y}" width="7" height="9" fill="${N}"/>`).join('')).join('')}${[244, 262].map(y => `<rect x="242" y="${y}" width="16" height="10" fill="${N}"/>`).join('')}`;
      return `<g data-edge=""><path d="M300,134 L430,26" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M300,134 L430,26" stroke="${S}" stroke-width="11" stroke-linecap="round"/><path d="M418,24 L446,14 L440,42 Z" fill="${S}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/></g>`
        + solid('M196,452 H304 L320,484 H180 Z', S, 9)
        + solid(G, L, 13) + clip('mate62', G, `<path d="${G}" fill="none" stroke="${Lt}" stroke-width="22"/>`)
        + `<ellipse cx="250" cy="288" rx="150" ry="104" fill="${B}" stroke="${C}" stroke-width="6" stroke-dasharray="10 7"/><ellipse cx="250" cy="288" rx="141" ry="95" fill="none" stroke="${K}" stroke-width="3"/>`
        + clip('ov62', 'M250,288 m-139,0 a139,93 0 1,0 278,0 a139,93 0 1,0 -278,0', `<path d="M100,358 C150,346 200,354 250,350 C320,346 360,342 400,356 V400 H100 Z" fill="#3A7FB0"/>${salvo}<path d="M100,370 H400 V400 H100 Z" fill="#2F6E9E"/><path d="M110,382 q12,-7 24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0" fill="none" stroke="${W}" stroke-width="3.5"/>${baseball(352, 230, 26)}`)
        + solid('M122,98 H378 L360,162 H140 Z', S, 10) + `<path d="M132,110 H368 M144,152 H356" stroke="${Sd}" stroke-width="3"/>${Array.from({ length: 22 }, (_, i) => `<path d="M${146 + i * 10},156 l4,-4" stroke="${Sd}" stroke-width="2"/>`).join('')}`
        + t('MONTEVIDEO', 250, 142, 30, N, 210)
        + solid('M30,394 H470 L452,418 L470,442 H30 L48,418 Z', B, 9) + t('JUEGO DE ESTRELLAS · 1962', 250, 427, 22, N, 360, { sans: 1 }); } };

  return out;
};
