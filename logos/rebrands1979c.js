// The 1979 alternate marks (cap insignia, sleeve patches, mascots) of Yokohama, Sydney, Johannesburg, Ho Chi Minh City, Liverpool
// and Oakland. Same rules as logos/sixties.js: a different idea each, built on the city's own craft and history, no pinned baseball,
// no banner. `data-edge` marks the outline.
module.exports = () => {
  const out = {};
  const flip = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const p = (d, fill, w, stroke) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const ln = (d, c, w, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const n1 = v => (+v).toFixed(1);
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const el = (x, y, rx, ry, fill, w = 0, stroke = 'none') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const at = (x, y, a, k, s) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${k})">${s}</g>`;
  const rad = a => a * Math.PI / 180;
  // The same shapes stroked wide in several colors, widest first: a solid outline that follows the drawing.
  const halo = (d, rings) => rings.map(([c, w]) => p(d, c, w, c)).join('');
  const starD = (x, y, r) => 'M' + Array.from({ length: 10 }, (_, i) => { const a = rad(-90 + i * 36), q = i % 2 ? r * 0.45 : r; return `${n1(x + q * Math.cos(a))},${n1(y + q * Math.sin(a))}`; }).join(' L') + ' Z';
  // Tufts of fur along an elliptical arc, pointing outward.
  const fur = (cx, cy, rx, ry, a0, a1, n, len, w, fill, K, sw = 3) => range(n, i => { const a = a0 + (a1 - a0) * i / (n - 1), x = cx + rx * Math.cos(rad(a)), y = cy + ry * Math.sin(rad(a));
    const t = Math.atan2(Math.sin(rad(a)) / ry, Math.cos(rad(a)) / rx) * 180 / Math.PI;
    return at(x, y, t, 1, p(`M-12,${-w} C${n1(len * 0.4)},${n1(-w * 1.1)} ${n1(len * 0.8)},${n1(-w * 0.5)} ${len},${n1(w * 0.35)} C${n1(len * 0.7)},${n1(w * 0.9)} ${n1(len * 0.3)},${w} -12,${w} Z`, fill, sw, K)); });

  // ---------- Yokohama: the lion of Chinatown ----------
  out['yokohama_baystars_alt_1979.png'] = { colors: ['#560F73', '#FFC001'], about: 'When Yokohama opened to foreign trade in 1859, Chinese clerks and merchants came with the Western firms, and the streets where they settled are the biggest Chinatown in Japan. The gate put up over the main street in 1955 gave it the name it goes by now, Chūkagai. The cap insignia is the head of one of its dancing lions, with a horn, fur for eyebrows and a jaw that claps. A dancing lion of the southern Chinese kind wears a mirror on its forehead, to frighten evil off with its own reflection. This one wears the BayStars\' star.',
    svg: () => { const V = '#560F73', Vl = '#8E3BB3', Vd = '#3D0A54', G = '#FFC001', Gd = '#D18E00', W = '#FFFFFF', R = '#D3202B', Rd = '#6E0A18', K = '#1C0428';
      const head = 'M250,74 C346,74 420,122 426,206 C430,262 412,306 384,334 L116,334 C88,306 70,262 74,206 C80,122 154,74 250,74 Z';
      const ear = `${p('M118,142 C92,118 50,92 26,102 C22,142 48,186 92,196 Z', V, 6, K)}${p('M104,150 C84,132 58,118 44,120 C46,144 64,166 90,176 Z', G, 4, K)}`;
      const eye = `${el(170, 216, 58, 54, G, 6, K)}${el(172, 218, 43, 41, W, 5, K)}${dot(180, 222, 24, K)}${dot(188, 212, 9, W)}`;
      const brow = fur(170, 214, 62, 60, 186, 312, 8, 32, 12, W, K, 4);
      const cheek = ln('M128,152 C144,132 164,124 184,122', G, 8) + ln('M140,124 C154,112 172,106 190,104', Vl, 7);
      const sil = 'M250,28 C276,28 282,60 292,78 C346,84 390,104 414,130 C440,100 470,92 476,100 C486,150 462,196 436,212 C456,240 452,300 420,336 C424,390 370,420 340,440 C320,464 280,474 250,474 C220,474 180,464 160,440 C130,420 76,390 80,336 C48,300 44,240 64,212 C38,196 14,150 24,100 C30,92 60,100 86,130 C110,104 154,84 208,78 C218,60 224,28 250,28 Z';
      return `${box(6, 12, 488, 478)}${halo(sil, [[K, 30], [G, 17]])}
        ${flip(ear)}${flip(fur(250, 210, 176, 136, 100, 206, 13, 32, 17, W, K, 4))}
        ${fur(250, 366, 118, 60, 8, 172, 13, 40, 17, W, K, 4)}
        ${p('M112,330 C112,404 176,436 250,436 C324,436 388,404 388,330 Z', V, 6, K)}${ln('M128,356 C146,402 194,423 250,423 C306,423 354,402 372,356', G, 9)}
        ${p('M132,326 C136,384 188,408 250,408 C312,408 364,384 368,326 Z', Rd, 5, K)}
        ${p('M178,392 C186,356 218,346 250,354 C282,346 314,356 322,392 C300,404 276,408 250,408 C224,408 200,404 178,392 Z', R, 4, K)}${ln('M250,362 V396', Rd, 5)}
        ${p(head, V, 7, K)}${clip('ylh', head, `<path d="M250,74 C346,74 420,122 426,206 C430,262 412,306 384,334 H352 C388,290 396,238 386,192 C372,128 316,96 250,92 Z" fill="${Vd}"/>`)}
        ${flip(cheek)}
        ${p('M250,30 C268,34 276,70 290,96 C270,108 230,108 210,96 C224,70 232,34 250,30 Z', G, 6, K)}${ln('M234,64 Q250,72 266,64 M225,84 Q250,94 275,84', Gd, 5)}
        
        ${flip(eye)}${flip(brow)}${dot(250, 146, 46, W, 5, K)}${dot(250, 146, 37, Vd, 4, K)}${p(starD(250, 149, 33), G, 3, K)}
        ${flip(fur(172, 300, 92, 26, 40, 150, 10, 26, 11, W, K, 4))}
        ${p('M84,306 C120,270 190,286 214,282 C222,300 278,300 286,282 C310,286 380,270 416,306 C420,326 398,336 380,330 C330,316 290,336 250,336 C210,336 170,316 120,330 C102,336 80,326 84,306 Z', G, 6, K)}
        ${range(9, i => dot(130 + i * 30, 309 + 9 * Math.sin(i * Math.PI / 8), 5.5, V))}
        ${p('M250,232 C282,232 304,254 304,276 C304,296 282,300 250,300 C218,300 196,296 196,276 C196,254 218,232 250,232 Z', R, 6, K)}${flip(el(228, 280, 11, 8, K))}${ln('M224,252 Q250,240 276,252', '#FF7A72', 7)}
        ${p('M160,330 L174,356 L188,328 Z M312,328 L326,356 L340,330 Z', W, 4, K)}`; } };

  // ---------- Sydney: the bowerbird and the sock ----------
  out['sydney_blue_sox_alt_1979.png'] = { colors: ['#233F94', '#D8C18D'], about: 'The satin bowerbird of the forests around Sydney is mad about blue. The cock, glossy blue-black with a violet eye, sets two walls of twigs on end to dance in for the hens, and lays out every blue thing he can find: feathers and flowers, and nowadays bottle caps, drinking straws and clothes pegs off the line. This one has been back to the washing line on the 1976 crest and come away with a blue sock.',
    svg: () => { const B = '#233F94', Bl = '#4F74DD', S = '#D8C18D', Sl = '#F3E7C6', Sd = '#9C7F45', W = '#FFFFFF', D = '#10183F', Dl = '#33489C', K = '#080D26';
      const twig = (x0, x1, y1, c, w) => { const d = `M${x0},404 C${x0 - 10},300 ${n1(x0 + (x1 - x0) * 0.25)},${n1(y1 + 110)} ${x1},${y1}`; return ln(d, K, w + 6) + ln(d, c, w); };
      const wall = [[52, 116, 118], [66, 146, 82], [82, 172, 58], [98, 196, 46], [60, 98, 158], [114, 206, 72], [76, 130, 120], [128, 190, 104], [92, 156, 104], [142, 176, 136], [108, 168, 128]].map(([a, b, c], i) => twig(a, b, c, [S, Sl, Sd][i % 3], 10)).join('');
      const back = 'M36,404 C24,290 60,150 110,96 C150,54 200,34 250,34 C300,34 350,54 390,96 C440,150 476,290 464,404 C470,446 440,462 400,462 H100 C60,462 30,446 36,404 Z';
      const body = 'M196,150 C204,112 246,96 280,112 C300,122 308,140 306,160 C304,186 314,206 318,240 C324,296 296,344 252,356 C236,360 222,372 206,396 L166,420 L152,408 C150,376 152,344 160,312 C160,262 190,226 196,190 C194,176 194,162 196,150 Z';
      const sock = 'M322,150 L384,142 L394,250 C396,268 412,282 424,298 C438,320 424,344 398,344 C374,342 356,318 338,300 C326,288 328,270 330,250 Z';
      const legs = 'M226,350 L222,402 M222,402 L200,410 M222,402 L240,412 M264,346 L270,402 M270,402 L250,410 M270,402 L294,410';
      const cap = (x, y) => dot(x, y, 13, Bl, 5, K) + dot(x, y, 5, B);
      return `${box(16, 14, 468, 468)}${halo(back, [[K, 36], [W, 23], [B, 9]])}
        ${p('M100,404 C90,300 130,160 250,60 C370,160 410,300 400,404 Z', '#A9C0F2', 0, 'none')}
        ${flip(wall)}
        ${clip('sbw', back, `<path d="M20,392 Q250,372 480,392 V470 H20 Z" fill="${S}" stroke="${K}" stroke-width="6"/>${range(26, i => ln(`M${34 + i * 17},${404 + (i * 23) % 40} l${18 + (i * 7) % 16},${(i % 3) * 6 - 6}`, i % 2 ? Sd : Sl, 6))}`)}
        ${ln(legs, K, 15)}${ln(legs, '#D9CF7A', 6)}
        ${p(body, D, 7, K)}${ln('M212,142 C220,122 246,114 268,120', Bl, 8)}
        ${p('M180,262 C200,222 256,226 272,262 C280,304 240,340 196,350 C182,356 172,366 166,378 C162,336 166,296 180,262 Z', Dl, 5, K)}${ln('M196,274 C216,258 240,264 250,278 M190,302 C212,288 234,292 244,302 M184,328 C200,318 214,318 224,324', Bl, 7)}${ln('M296,216 C304,250 300,290 280,316', Dl, 9)}
        ${dot(272, 140, 16, '#8B6CF0', 5, K)}${dot(274, 140, 7, K)}${dot(278, 135, 3.4, W)}
        ${p('M298,150 C322,150 344,150 356,152 C340,164 320,166 302,164 Z', '#B9C8E4', 5, K)}
        ${p(sock, '#2F55C4', 7, K)}${clip('sbs', sock, `<path d="M318,168 L392,158 L393,174 L320,184 Z M320,196 L394,186 L395,202 L322,212 Z" fill="${Sl}"/><path d="M396,282 C420,280 440,310 424,350 L396,350 C380,320 384,296 396,282 Z" fill="${S}"/><path d="M322,254 C330,284 344,300 362,318" fill="none" stroke="${B}" stroke-width="12"/>`)}${p(sock, 'none', 7, K)}
        ${p('M298,128 C324,122 348,132 362,154 C342,150 318,152 300,152 Z', '#F4F8FF', 5, K)}
        ${at(92, 428, -18, 1, p('M-22,-7 H22 V-1 H-22 Z M-22,2 H22 V8 H-22 Z', Bl, 4, K))}${cap(140, 440)}${at(338, 432, 12, 1, p('M-26,0 C-12,-14 14,-12 28,0 C14,8 -12,10 -26,0 Z', Bl, 4, K) + ln('M-26,0 H22', K, 3))}${cap(396, 426)}`; } };

  // ---------- Johannesburg: the J is a saxophone ----------
  out['johannesburg_goldminers_alt_1979.png'] = { colors: ['#FFD700', '#9B0101'], about: 'The J is a saxophone. Johannesburg\'s jazz grew up in Sophiatown, a crowded suburb where Black people had been able to own their homes, and Kippie Moeketsi played his alto there with Hugh Masekela and Dollar Brand at the sessions in the Odin cinema. On February 9, 1955 some 2,000 armed police began moving the people out to Meadowlands, in Soweto. About 65,000 lost their homes to apartheid. The houses were knocked down and a suburb for whites was built on the ground, named Triomf, Afrikaans for triumph. In 1979 Triomf was still on the map and apartheid was still the law. The bell is painted in the manner of Ndebele houses, as on the club\'s older crests.',
    svg: () => { const G = '#FFD700', Gl = '#FFF0A0', Gd = '#C98F00', R = '#9B0101', W = '#FFFFFF', K = '#1A0A05', B = '#1F4E9E', N = '#1C7A44';
      const horn = 'M316,86 L296,316 C296,346 278,364 255,364 C232,364 214,346 214,316 C214,274 232,226 264,192 L76,192 C108,226 126,274 126,316 C126,396 184,448 246,448 C312,448 366,396 366,322 L348,86 Z';
      const crook = 'M332,92 C332,44 292,34 238,56', keys = [[388, 150], [394, 206], [398, 262]];
      const all = `${horn} M68,192 H272`, thin = `${crook} L176,94 M332,92 V120 ${keys.map(([x, y]) => `M352,${y} H${x}`).join(' ')}`;
      const key = (x, y, r) => dot(x, y, r, Gd, 5, K) + dot(x, y, r * 0.55, Gl);
      const step = x => p(`M${x},292 h9 v-10 h9 v-10 h10 v10 h9 v10 h9 v14 h-46 Z`, R, 4, K);
      return `${box(20, 6, 424, 494)}${[[K, 74], [G, 60], [R, 46]].map(([c, w]) => p(all, c, w, c) + ln(thin, c, w + 14)).join('')}
        ${ln(crook, K, 38)}${ln(crook, G, 27)}${ln('M326,84 C322,56 290,44 244,60', Gl, 6)}
        ${p('M246,40 L254,70 L176,104 C164,106 158,98 166,90 Z', K, 5, K)}${ln('M236,56 L184,82', '#8A7466', 6)}${ln('M226,46 L238,78', G, 10)}
        ${keys.map(([x, y]) => ln(`M352,${y} H${x}`, K, 18) + ln(`M352,${y} H${x}`, G, 8) + dot(x, y, 12, G, 5, K)).join('')}
        ${p(horn, G, 7, K)}
        ${clip('jsx', horn, `<path d="M340,86 L356,322 C354,390 306,436 246,438 C296,430 330,386 330,322 L326,86 Z" fill="${Gd}"/>
          <rect x="70" y="200" width="200" height="34" fill="${W}"/>${range(6, i => p(`M${70 + i * 33.3},234 l16.6,-32 l16.7,32 Z`, [B, R, N][i % 3], 4, K))}<rect x="80" y="234" width="190" height="10" fill="${K}"/><rect x="90" y="244" width="170" height="64" fill="${W}"/>${step(124)}${step(170)}${p('M147,248 l12,12 l-12,12 l-12,-12 Z M193,248 l12,12 l-12,12 l-12,-12 Z', B, 4, K)}<rect x="100" y="306" width="140" height="10" fill="${K}"/><rect x="100" y="316" width="130" height="17" fill="${N}"/><rect x="100" y="333" width="130" height="7" fill="${K}"/>
          ${ln('M138,356 C148,394 184,424 226,434', Gl, 9)}`)}
        ${p(horn, 'none', 7, K)}${p('M62,180 H278 C284,180 284,204 278,204 H62 C56,204 56,180 62,180 Z', G, 7, K)}${ln('M72,188 H268', Gl, 5)}
        ${key(332, 128, 12)}${key(331, 166, 13)}${key(331, 206, 15)}${key(331, 248, 17)}${key(330, 294, 19)}${key(320, 350, 22)}${key(270, 404, 24)}
        ${p('M308,78 L358,78 L360,102 L306,102 Z', G, 6, K)}`; } };

  // ---------- Ho Chi Minh City: a bowl of sorghum ----------
  out['saigon_rivermen_alt_1979.png'] = { colors: ['#9C2230', '#58B5A0'], about: 'A rice bowl for a boat, with chopsticks for oars. The painted rooster came from Chinese potters, and bowls like it are on tables all over Southeast Asia. What is in this one belongs to 1979: a little rice, and the rest bo bo, sorghum sent as aid and boiled with the hard husk still on. The city had never gone short of rice before, but the state had taken over the trade, the Mekong delta flooded, and people lived on a ration of a few kilos a month. Vietnam had driven the Khmer Rouge out of Phnom Penh that January and was invaded by China in February. By June people were fleeing the country in small boats faster than ever, many of them Chinese Vietnamese: 54,000 reached other shores in that month alone, and nobody knows how many drowned.',
    svg: () => { const R = '#9C2230', Rl = '#D0414E', T = '#58B5A0', Td = '#2B7F70', W = '#FFFDF3', S = '#DDD6C2', G = '#F2B632', K = '#241014', O = '#A85B2A', Ol = '#C98246', Od = '#7C3C1A', L = '#C99A5B';
      const bowl = 'M72,206 C78,296 138,362 192,376 L196,404 H304 L308,376 C362,362 422,296 428,206 Z';
      const oar = `${ln('M196,176 L56,342', K, 23)}${ln('M196,176 L56,342', L, 13)}${ln('M186,186 L74,318', '#E8C48A', 4)}${p('M72,306 C90,318 88,338 72,358 C56,380 34,394 24,386 C14,376 24,350 42,330 C54,316 62,306 72,306 Z', R, 6, K)}${ln('M64,328 C52,344 42,358 36,370', Rl, 6)}`;
      const inHump = (x, y) => Math.abs(x - 250) < 152 && y > 208 - 78 * Math.sqrt(1 - ((x - 250) / 158) ** 2);
      let g = '';
      for (let j = 0; j < 8; j++) for (let i = 0; i < 20; i++) { const x = 92 + i * 17 + (j % 2) * 8.5, y = 138 + j * 12, r = (i * 7 + j * 11) % 9; if (!inHump(x, y - 9)) continue;
        g += r === 0 || r === 5 ? at(x, y, (i * 47) % 180, 1, el(0, 0, 11, 5, '#FFFFFF', 2.5, K)) : dot(x, y, 9, [O, Ol, Od][(i + j * 2) % 3], 2.5, K) + dot(x - 2.5, y - 3, 2.4, '#F0B679'); }
      const rooster = `${p('M214,300 C190,304 172,284 166,262 C156,232 168,214 186,216 C178,226 182,238 192,244 C186,226 196,214 210,218 C204,232 212,250 224,258 Z', Td, 4.5, K)}${ln('M178,238 C182,262 196,278 212,284', T, 6)}
        ${p('M210,262 C232,262 246,250 250,226 C254,212 268,206 280,212 C290,218 292,232 288,246 C294,282 278,316 246,318 C222,318 208,300 206,280 Z', Rl, 4.5, K)}
        ${p('M250,232 C254,212 268,206 280,212 C290,218 292,232 288,250 C290,262 288,268 284,272 L274,262 L266,274 L258,262 L248,268 C246,254 248,242 250,232 Z', G, 4, K)}
        ${p('M260,212 C254,202 262,196 267,202 C268,192 278,192 279,201 C286,196 293,204 286,214 C278,208 268,208 260,212 Z', R, 4, K)}${p('M289,226 L306,234 L289,239 Z', G, 4, K)}${p('M286,240 C294,244 294,256 287,258 C281,254 281,246 286,240 Z', R, 3.5, K)}${dot(278, 226, 4.5, K)}
        ${p('M218,278 C230,270 250,274 258,286 C250,300 230,304 218,296 Z', Td, 4, K)}${ln('M240,318 V338 M258,315 V336 M240,338 l-9,5 M240,338 l10,4 M258,336 l-7,6 M258,336 l11,4', K, 5)}`;
      const leafD = 'M-8,34 C-30,4 -26,-44 2,-70 C24,-40 22,6 -8,34 Z', vein = ln('M-6,28 C-8,-4 -4,-36 2,-56 M-8,6 l-12,-8 M-6,-14 l-12,-10 M-7,10 l14,-10 M-5,-10 l15,-10', Td, 4);
      const leaf = at(332, 304, -14, 0.92, p(leafD, T, 5, K) + vein) + at(356, 288, 34, 0.78, p(leafD, T, 5, K) + vein);
      const flower = at(136, 280, 0, 1, range(6, i => at(0, 0, i * 60, 1, el(0, -11, 8, 11, Rl, 3.5, K))) + dot(0, 0, 7, G, 3, K));
      const sil = 'M72,200 C100,140 170,122 250,122 C330,122 400,140 428,200 C424,290 366,360 308,378 L340,424 H160 L192,378 C134,360 76,290 72,200 Z M28,378 L72,320 L100,280 M472,378 L428,320 L400,280 M60,420 H440 M72,320 L250,300 L428,320 L460,424 H40 Z';
      return `${box(-10, 84, 520, 374)}${halo(sil, [[K, 66], [G, 54], [Td, 40]])}
        ${ln('M52,410 q22,-18 44,0 t44,0 t44,0 t44,0 t44,0 t44,0 t44,0 t44,0 t44,0', '#E4F4EF', 7)}${ln('M78,428 q22,-14 44,0 t44,0 t44,0 t44,0 t44,0 t44,0 t44,0 t36,0', T, 6)}
        ${p('M92,206 C100,146 180,122 250,122 C320,122 400,146 408,206 Z', Od, 6, K)}${g}
        ${flip(oar)}
        ${p(bowl, W, 7, K)}${clip('hcb', bowl, `<path d="M428,206 C422,296 362,362 308,376 H262 C330,350 384,290 396,206 Z" fill="${S}"/>${ln('M190,386 H310', R, 8)}`)}${rooster}${leaf}${flower}${ln('M112,304 q8,12 24,12 M136,322 v-18', Td, 4)}
        ${p('M66,194 H434 C442,194 442,212 434,212 H66 C58,212 58,194 66,194 Z', W, 6, K)}${ln('M80,203 H420', R, 5)}`; } };

  // ---------- Liverpool: a bird out of the box ----------
  out['liverpool_liverbirds_alt_1979.png'] = { colors: ['#B3122A', '#5BA897'], about: 'Frank Hornby of Liverpool patented a toy of metal strips, nuts and bolts in 1901, and as Meccano it taught children all over the world to build. The factory on Binns Road, open since 1914, also made Hornby trains and Dinky cars. On November 30, 1979 the workers were told that it was closing, with less than an hour\'s notice, and many of them, most of them women, occupied the building until the bailiffs came in March 1980. The sleeve patch is a liver bird bolted together from strips and plates in the club\'s red and green, with its neck for the jib of a dock crane.',
    svg: () => { const R = '#C4152F', Rl = '#EE5566', T = '#4E9F8C', Tl = '#8FD0C0', Y = '#F0B93A', Yl = '#FFE59A', K = '#14201E', W = '#FFFFFF', C = '#F7EFDC', M = '#B9C4C6';
      const strip = (x1, y1, x2, y2, c, l, w = 32) => { const L = Math.hypot(x2 - x1, y2 - y1), n = Math.max(2, Math.round(L / 26)), a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
        return at(x1, y1, a, 1, `<rect x="${-w / 2}" y="${-w / 2}" width="${n1(L + w)}" height="${w}" rx="${w / 2}" fill="${c}" stroke="${K}" stroke-width="5"/><path d="M0,${-w / 2 + 6} H${n1(L)}" stroke="${l}" stroke-width="3.5" stroke-linecap="round"/>${range(n + 1, i => dot(L * i / n, 1, 5.6, K))}`); };
      const bolt = (x, y, r = 12) => dot(x, y, r, Y, 4, K) + ln(`M${x - r * 0.5},${y + r * 0.4} L${x + r * 0.5},${y - r * 0.4}`, K, 4);
      const wheel = (x, y) => `${dot(x, y, 38, '#26302F', 5, K)}${dot(x, y, 25, Y, 5, K)}${range(6, i => dot(x + 15 * Math.cos(rad(i * 60)), y + 15 * Math.sin(rad(i * 60)), 4, K))}${dot(x, y, 6, Yl, 3, K)}`;
      const wing = [[-86, 168], [-68, 178], [-50, 180], [-32, 172], [-14, 156]].map(([a, L]) => [262 + L * Math.cos(rad(a)), 236 + L * Math.sin(rad(a))]);
      const sil = `M262,236 ${wing.map(([x, y]) => `L${n1(x)},${n1(y)}`).join(' ')} Z M166,100 L262,236 L318,330 L210,330 Z M318,330 L424,278 L430,318 Z M190,396 H334 L318,330 H210 Z M112,396 H396 M158,434 H350 M64,128 L160,100 M64,130 V238 M262,236 L413,198 L424,278 L318,330 Z`;
      const cord = 'M64,220 V232 C82,234 82,258 64,258 C52,258 48,250 50,242';
      return `${box(16, 18, 468, 478)}${halo(sil, [[K, 94], [T, 82], [K, 70], [C, 62]])}
        ${wing.map(([x, y]) => strip(262, 236, x, y, T, Tl, 34)).join('')}
        ${strip(318, 330, 424, 278, T, Tl)}${strip(318, 330, 430, 318, R, Rl)}
        ${strip(210, 330, 190, 390, Y, Yl, 26)}${strip(318, 330, 334, 390, Y, Yl, 26)}
        ${strip(210, 330, 318, 330, R, Rl)}${strip(262, 236, 318, 330, R, Rl)}${strip(210, 330, 262, 236, R, Rl)}${strip(170, 128, 210, 330, R, Rl)}${strip(170, 128, 262, 236, R, Rl)}
        ${ln('M64,128 V206', K, 5)}${p('M56,204 H72 L74,220 H54 Z', R, 4, K)}${ln(cord, K, 14)}${ln(cord, M, 6)}
        ${p('M150,72 L62,114 C50,120 52,136 64,136 L150,124 Z', Y, 5, K)}${ln('M144,102 L78,122', K, 4)}
        ${dot(166, 102, 42, T, 6, K)}${dot(166, 102, 30, Tl, 4, K)}${dot(160, 98, 17, W, 4, K)}${dot(156, 98, 9, K)}
        ${strip(112, 396, 396, 396, R, Rl, 36)}
        ${wheel(158, 434)}${wheel(350, 434)}
        ${[[262, 236, 15], [210, 330], [318, 330], [190, 392], [334, 392]].map(b => bolt(...b)).join('')}`; } };

  // ---------- Oakland: the O is a basket ----------
  out['oakland_acorns_alt_1979.png'] = { colors: ['#5E3B1F', '#9DBF3B'], about: 'The acorns belonged to somebody before there was an Oakland. The Ohlone lived along this shore, and acorns were their staple food. Their weavers coiled baskets of willow and sedge, and dressed the finest with shell beads and the red feathers of the acorn woodpecker, the bird on the club\'s 1978 crest. The Spanish missions took the people from their villages, and disease killed most of them. Their descendants still live around the Bay. The cap insignia is a coiled basket seen from above, full of acorns, and it makes the club\'s O. The stepped pattern is the club\'s own, not a copy of an Ohlone design.',
    svg: () => { const B = '#5E3B1F', D = '#33200F', S = '#DDB877', Sl = '#EFD6A2', Sd = '#B88A4C', G = '#9DBF3B', Gd = '#6C8A22', Gl = '#CBE27A', R = '#C22A1C', W = '#FFFFFF', K = '#1E1208';
      const cx = 250, cy = 250, r0 = 108, dr = 11.5, rows = 9, N = 96; let s = '';
      // each coil is a ring of slanted stitches; six stepped mountains climb the wall
      for (let j = 0; j < rows; j++) { const r = r0 + j * dr; for (let i = 0; i < N; i++) { const m = i % 16, k = Math.abs(m - 7.5), lim = j < 3 ? 9 : [6, 4, 2, 0, 0, 0][j - 3], a = i * 360 / N;
        const dark = k < lim, gr = !dark && ((k > 6.5 && j === 5) || (k > 5.5 && j === 6));
        const c = dark ? [B, D] : gr ? [G, Gd] : [(i + j) % 2 ? S : Sl, Sd];
        s += at(cx + (r + dr / 2) * Math.cos(rad(a)), cy + (r + dr / 2) * Math.sin(rad(a)), a + 90, 1, `<rect x="${n1(-Math.PI * r / N - 0.6)}" y="-6" width="${n1(2 * Math.PI * r / N + 1.4)}" height="12" rx="3.5" fill="${c[0]}" stroke="${c[1]}" stroke-width="1.8" transform="skewX(-14)"/>`); } }
      const coils = range(rows, j => `<circle cx="${cx}" cy="${cy}" r="${r0 + j * dr}" fill="none" stroke="${D}" stroke-width="2" opacity="0.55"/>`);
      const acorn = (x, y, a, k, nut) => at(x, y, a, k, `${p('M-24,-4 C-26,26 -10,44 0,54 C10,44 26,26 24,-4 Z', nut[0], 5, K)}${ln('M-13,6 C-13,22 -7,32 -3,38', nut[1], 6)}${p('M-31,-2 C-32,-26 -14,-34 0,-34 C14,-34 32,-26 31,-2 C16,6 -16,6 -31,-2 Z', B, 5, K)}${ln('M-22,-9 q5,5 10,0 q6,5 12,0 q6,5 12,0 q5,5 10,0 M-17,-19 q5,5 11,0 q6,5 12,0 q6,5 11,0 M-8,-28 q8,5 16,0', S, 3)}${ln('M0,-34 C0,-42 4,-46 8,-48', K, 8)}`);
      const g1 = [G, Gl], g2 = ['#C98A3E', '#F0C583'];
      return `${box(16, 16, 468, 468)}${dot(cx, cy, 234, K)}${dot(cx, cy, 226, G)}${dot(cx, cy, 217, K)}${s}${coils}
        ${range(36, i => dot(cx + 210 * Math.cos(rad(i * 10)), cy + 210 * Math.sin(rad(i * 10)), 7.5, W, 2.5, K))}
        ${range(12, i => { const a = i * 30 + 15; return at(cx + 192 * Math.cos(rad(a)), cy + 192 * Math.sin(rad(a)), a + 90, 1.15, p('M-9,12 C-12,0 -8,-12 0,-16 C8,-12 12,0 9,12 L4,6 L0,13 L-4,6 Z', R, 3, K)); })}
        ${dot(cx, cy, 108, Sl, 8, K)}${range(8, i => `<circle cx="250" cy="250" r="${100 - i * 12}" fill="none" stroke="${Sd}" stroke-width="3" stroke-dasharray="9 3"/>`)}${acorn(208, 218, 28, 1.32, g1)}${acorn(293, 222, -30, 1.32, g2)}${acorn(248, 272, -4, 1.32, g1)}`; } };

  return out;
};
