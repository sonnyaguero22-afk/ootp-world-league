// 1973 and 1974: Istanbul's All-Star Game, and the two clubs that join in 1974 (Columbus, Hagåtña).
// Each has an outline of its own; `data-edge` marks what the renderer trims to.
module.exports = ({ baseball, SERIF, SANS }) => {
  const K = '#111', W = '#fff', out = {};
  const ROCK = 'font-family="Rockwell Extra Bold, Rockwell, DejaVu Serif, serif" font-weight="bold"';
  const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const rad = a => a * Math.PI / 180;
  const at = (x, y, r, a) => [x + r * Math.cos(rad(a)), y + r * Math.sin(rad(a))];
  const f1 = n => n.toFixed(1);
  const t = (s, x, y, size, fill, len, o = {}) => `<text x="${x}" y="${y}" ${o.font || (o.sans ? SANS : SERIF)} font-size="${size}" fill="${fill}" text-anchor="middle"${len ? ` textLength="${len}" lengthAdjust="spacingAndGlyphs"` : ''}${o.line ? ` stroke="${o.line}" stroke-width="${o.w || 6}" paint-order="stroke" stroke-linejoin="round"` : ''}>${s}</text>`;
  const on = (id, s, d, size, fill, o = {}) => `<defs><path id="${id}" d="${d}"/></defs><text ${o.font || (o.sans ? SANS : SERIF)} font-size="${size}" fill="${fill}" text-anchor="middle" letter-spacing="${o.sp ?? 2}"${o.line ? ` stroke="${o.line}" stroke-width="${o.w || 6}" paint-order="stroke" stroke-linejoin="round"` : ''}><textPath href="#${id}" startOffset="50%">${s}</textPath></text>`;
  const p = (d, fill, w = 5, s = K) => `<path d="${d}" fill="${fill}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const line = (d, s, w) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const edge = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const mir = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;

  // ---------- Istanbul: an İznik dish with the new bridge painted on it ----------
  out['allstar_1973.png'] = { colors: ['#1F4FA3', '#C8352B'],
    about: 'Istanbul hosts the 1973 All-Star Game in the year of its bridge. The last section of the deck was lifted into place over the Bosphorus in March, and the road between Europe and Asia opens on October 30, the day after the Republic turns fifty. The frame is a dish from İznik, whose potters worked in cobalt, turquoise and a raised tomato red, and ringed their dishes with waves and rocks borrowed from Chinese porcelain. They liked to paint a ship under sail in the middle. This one has the bridge, with its slanting hangers, a boat passing under it, tulips on both shores, and a ball in the arms of the crescent moon. The name around the rim, Yıldızlar Karması, is Turkish for an all-star team.',
    svg: () => { const B = '#1F4FA3', N = '#132F6B', T = '#2FA7A8', R = '#C8352B', C = '#FFFDF4', G = '#2E8B57', c = 250;
      const lobes = 24, rim = Array.from({ length: lobes }, (_, i) => { const a = i * 360 / lobes - 90, [x, y] = at(c, c, 228, a), [x2, y2] = at(c, c, 228, a + 360 / lobes); return `${i ? '' : `M${f1(x)},${f1(y)} `}A32,32 0 0 1 ${f1(x2)},${f1(y2)}`; }).join(' ') + ' Z';
      const waves = range(lobes, i => { const a = (i + 0.5) * 360 / lobes; return `<g transform="rotate(${a} ${c} ${c}) translate(${c} 32)">${i % 2
        ? `<path d="M-17,13 C-20,-4 -4,-12 5,-5 C12,2 5,11 -1,8 C-6,5 -3,-1 1,1" fill="none" stroke="${B}" stroke-width="4.5" stroke-linecap="round"/><path d="M4,13 C12,12 17,6 18,-3" fill="none" stroke="${N}" stroke-width="3.5" stroke-linecap="round"/>`
        : `<path d="M-13,14 C-16,3 -8,-1 -7,-5 C-5,-12 5,-12 7,-5 C8,-1 16,3 13,14 Z" fill="${T}" stroke="${N}" stroke-width="3.5" stroke-linejoin="round"/><path d="M-5,11 C-6,4 0,3 0,-3 M4,11 C6,6 3,4 4,1" fill="none" stroke="${N}" stroke-width="2.5" stroke-linecap="round"/>`}</g>`; });
      const cable = x => { const u = (x - 250) / 74; return 150 + 82 * (1 - u * u); };
      const deck = x => 252 - 10 * (1 - ((x - 250) / 150) ** 2);
      const hang = Array.from({ length: 21 }, (_, i) => { const x = 180 + i * 7; return `${i ? 'L' : 'M'}${x},${f1(i % 2 ? cable(x) : deck(x))}`; }).join(' ');
      const tower = x => `<path d="M${x - 9},296 L${x - 6},142 H${x + 6} L${x + 9},296 Z" fill="${C}" stroke="${N}" stroke-width="5" stroke-linejoin="round"/><path d="M${x - 6},166 H${x + 6} M${x - 7},202 H${x + 7}" stroke="${N}" stroke-width="4"/>`;
      const tulip = (x, y, a, s) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0,0 C-17,-6 -17,-28 -11,-44 C-7,-36 -4,-33 0,-48 C4,-33 7,-36 11,-44 C17,-28 17,-6 0,0 Z" fill="${R}" stroke="${N}" stroke-width="4" stroke-linejoin="round"/><path d="M0,-6 C-5,-16 -4,-28 0,-36 C4,-28 5,-16 0,-6 Z" fill="${C}" opacity=".85"/></g>`;
      const carn = (x, y, a, s) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0,2 L-24,-16 -18,-20 -20,-28 -11,-27 -8,-35 0,-29 8,-35 11,-27 20,-28 18,-20 24,-16 Z" fill="${R}" stroke="${N}" stroke-width="4" stroke-linejoin="round"/><path d="M0,-4 L-11,-20 M0,-4 V-23 M0,-4 L11,-20" stroke="${C}" stroke-width="3"/><path d="M-7,4 L0,-6 7,4 0,10 Z" fill="${G}" stroke="${N}" stroke-width="3"/></g>`;
      const shore = `<path d="M112,316 C104,282 108,250 118,226" fill="none" stroke="${G}" stroke-width="6" stroke-linecap="round"/><path d="M110,284 C126,274 130,258 127,244 C113,254 107,268 110,284 Z M108,296 C94,286 90,272 93,258 C105,268 111,282 108,296 Z" fill="${G}" stroke="${N}" stroke-width="3" stroke-linejoin="round"/>${tulip(121, 230, 12, 0.85)}`;
      return `${edge(9, 9, 482, 482)}
        <path d="${rim}" fill="${C}" stroke="${K}" stroke-width="11" stroke-linejoin="round"/>
        ${waves}
        <circle cx="${c}" cy="${c}" r="203" fill="${B}" stroke="${N}" stroke-width="5"/>
        <circle cx="${c}" cy="${c}" r="196" fill="none" stroke="${C}" stroke-width="2.5"/>
        <circle cx="${c}" cy="${c}" r="155" fill="${C}" stroke="${N}" stroke-width="5"/>
        ${on('ist73a', 'YILDIZLAR KARMASI', 'M85,250 A165,165 0 0 1 415,250', 31, C, { sp: 3 })}
        ${on('ist73b', 'ALL-STAR GAME · 1973', 'M63,250 A187,187 0 0 0 437,250', 29, '#F7D9A0', { sp: 3 })}
        <defs><clipPath id="ist73c"><circle cx="${c}" cy="${c}" r="152"/></clipPath></defs>
        <g clip-path="url(#ist73c)">
          <path d="M90,292 ${range(16, () => 'q10,-13 20,0 ')} V410 H90 Z" fill="${B}" stroke="${N}" stroke-width="4"/>
          ${range(9, i => `<path transform="translate(${122 + i * 32} 305)" d="M-11,6 C-11,-6 6,-8 7,1 C7,7 -1,7 -1,2" fill="none" stroke="${T}" stroke-width="3.5" stroke-linecap="round"/>`)}
        </g>
        ${mir(shore)}
        <path d="M100,${f1(deck(100) - 6)} L176,144 C198,250 302,250 324,144 L400,${f1(deck(400) - 6)}" fill="none" stroke="${N}" stroke-width="0"/>
        <path d="M104,250 L176,146 M396,250 L324,146" stroke="${N}" stroke-width="5" stroke-linecap="round"/>
        <path d="${Array.from({ length: 31 }, (_, i) => { const x = 176 + i * 148 / 30; return `${i ? 'L' : 'M'}${f1(x)},${f1(cable(x))}`; }).join(' ')}" fill="none" stroke="${N}" stroke-width="5"/>
        <path d="${hang}" fill="none" stroke="${T}" stroke-width="2.5"/>
        ${tower(176)}${tower(324)}
        <path d="M99,254 Q250,230 401,254 L401,264 Q250,240 99,264 Z" fill="${R}" stroke="${N}" stroke-width="4" stroke-linejoin="round"/>
        <g transform="translate(250 290)"><path d="M-32,0 H34 L26,13 H-24 Z" fill="${R}" stroke="${N}" stroke-width="4" stroke-linejoin="round"/><path d="M2,-2 V-34 C18,-26 24,-14 26,-4 Z M-3,-2 V-28 C-14,-20 -20,-12 -22,-4 Z" fill="${C}" stroke="${N}" stroke-width="3.5" stroke-linejoin="round"/></g>
        <path d="M262,112 A31,31 0 1 0 262,168 A24,24 0 1 1 262,112 Z" fill="${R}" stroke="${N}" stroke-width="4" stroke-linejoin="round"/>
        ${baseball(263, 140, 16, N)}
        ${t('İSTANBUL', 250, 352, 41, C, 218, { line: N, w: 6 })}
        ${carn(250, 393, 0, 0.62)}${mir(carn(207, 384, -14, 0.52))}
        ${mir(carn(73, 262, -90, 0.55))}`; } };

  // ---------- Columbus: a clipper under full sail through a lit streetcar arch ----------
  out['columbus_clippers.png'] = { colors: ['#14523B', '#F4B92F', '#FFFFFF'],
    about: 'Columbus was laid out in 1812 to be the capital of Ohio, and it is a long way from any ocean. From 1888 the city lit High Street with rows of arches, wooden ones with gas lamps and then, from 1896, metal ones with electric bulbs that carried the streetcar wires, and people called it the Arch City. Most were gone from downtown by 1914. The club\'s first mark puts one back up, with every bulb lit, and sends a clipper through it with all her sails set. On the mainsail is a buckeye, the brown nut with a pale eye that falls from Ohio\'s state tree.',
    svg: () => { const G = '#14523B', D = '#0B3325', L = '#2E8560', Y = '#F4B92F', YL = '#FFE9A6', C = '#FFF8E4', S = '#E8D9B0', R = '#C5402B', B = '#6B3A1E';
      const bulb = (x, y, r = 6.5) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${YL}" stroke="${D}" stroke-width="2.5"/><circle cx="${f1(x - 1.5)}" cy="${f1(y - 1.5)}" r="${r * 0.35}" fill="${W}"/>`;
      const arcB = (r, n) => range(n, i => bulb(...at(250, 246, r, 180 + i * 180 / (n - 1))));
      const sail = (y, h, a, b) => `<path d="M${250 - a},${y} H${250 + a} C${250 + a + 6},${y + h * 0.5} ${250 + b + 8},${y + h * 0.7} ${250 + b},${y + h} Q250,${y + h - 20} ${250 - b},${y + h} C${250 - b - 8},${y + h * 0.7} ${250 - a - 6},${y + h * 0.5} ${250 - a},${y} Z" fill="${C}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>${mir(line(`M${250 - a * 0.62},${y + 6} C${250 - a * 0.72},${y + h * 0.5} ${250 - b * 0.7},${y + h * 0.7} ${250 - b * 0.66},${y + h - 13}`, S, 4))}<path d="M${250 - a - 12},${y - 1} H${250 + a + 12}" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M${250 - a - 11},${y - 1} H${250 + a + 11}" stroke="${B}" stroke-width="5" stroke-linecap="round"/>`;
      const arch = 'M30,470 V246 A220,220 0 0 1 470,246 V470 Z', open = 'M94,440 V246 A156,156 0 0 1 406,246 V440 Z';
      const sea = 'M12,398 C28,372 48,372 60,390 C74,372 96,370 108,390 C122,372 144,372 156,392 C172,376 192,376 204,394 C218,378 238,378 250,396 C262,378 282,378 296,394 C308,376 328,376 344,392 C356,372 378,372 392,390 C404,370 426,372 440,390 C452,372 472,372 488,398 V464 C488,478 480,486 466,486 H34 C20,486 12,478 12,464 Z';
      return `${edge(6, 20, 488, 472)}
        <path d="${arch}" fill="${G}" stroke="${K}" stroke-width="12"/>
        <defs><clipPath id="cbOpen"><path d="${open}"/></clipPath></defs>
        <g clip-path="url(#cbOpen)"><rect x="80" y="80" width="340" height="370" fill="${Y}"/>
          ${range(18, i => { const a = i * 20 + 5, [x, y] = at(250, 300, 330, a), [x2, y2] = at(250, 300, 330, a + 10); return `<path d="M250,300 L${f1(x)},${f1(y)} L${f1(x2)},${f1(y2)} Z" fill="#FBD565"/>`; })}</g>
        <path d="${open}" fill="none" stroke="${K}" stroke-width="7"/>
        <path d="M38,400 V246 A212,212 0 0 1 462,246 V400" fill="none" stroke="${Y}" stroke-width="3"/>
        ${arcB(208, 31)}${arcB(156, 25)}
        ${range(3, i => mir(bulb(42, 274 + i * 27) + bulb(94, 274 + i * 27)))}
        ${mir(`<path d="M56,262 L80,298 M80,262 L56,298 M56,304 L80,340 M80,304 L56,340" stroke="${L}" stroke-width="5" stroke-linecap="round"/>`)}
        ${on('cbTop', 'COLUMBUS', 'M80,246 A170,170 0 0 1 420,246', 38, W, { font: ROCK, sp: 11 })}
        <g transform="translate(250 384) scale(0.93) translate(-250 -384)">
        <path d="M250,104 V380" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M250,106 V380" stroke="${B}" stroke-width="5"/>
        ${p('M252,102 C266,94 276,110 296,102 L290,118 C276,124 266,110 252,118 Z', R, 4)}
        ${line('M250,128 L128,372 M250,128 L372,372', K, 3)}
        ${sail(140, 36, 30, 42)}${sail(182, 52, 48, 66)}${sail(242, 86, 74, 108)}
        <g transform="translate(250 281)">${p('M-4,-33 C22,-37 38,-18 36,4 C34,24 16,34 -2,33 C-24,32 -38,16 -36,-4 C-34,-22 -22,-31 -4,-33 Z', '#6F3315', 6)}<path d="M-22,-14 C-8,-32 20,-28 26,-8 C16,4 -12,2 -22,-14 Z" fill="#E9C793" stroke="${K}" stroke-width="3"/><path d="M-26,6 C-24,16 -16,23 -6,25" fill="none" stroke="#B4632F" stroke-width="6" stroke-linecap="round"/></g>
        ${p('M192,336 C212,344 288,344 308,336 C304,372 282,398 250,420 C218,398 196,372 192,336 Z', G, 8)}
        ${line('M196,348 C216,357 284,357 304,348', Y, 5)}<path d="M250,352 V416" stroke="${D}" stroke-width="5"/>
        ${p('M250,326 L259,338 250,362 241,338 Z', Y, 4)}</g>
        <path d="${sea}" fill="${G}" stroke="${K}" stroke-width="12" stroke-linejoin="round"/>
        ${line('M26,400 C36,386 48,386 58,402 C72,386 96,384 108,402 C122,386 144,386 156,404 C172,388 192,388 204,406 C218,390 238,390 250,408 C262,390 282,390 296,406 C308,388 328,388 344,404 C356,386 378,386 392,402 C404,384 428,386 442,402 C452,386 464,386 474,400', W, 5)}
        ${t('CLIPPERS', 250, 465, 60, W, 420, { font: ROCK, line: D, w: 9 })}`; } };

  // ---------- Hagåtña: a coconut crab on a latte stone ----------
  out['hagatna_coconut_crabs.png'] = { colors: ['#E8622A', '#34307E', '#FFFFFF'],
    about: 'The ayuyu, as the CHamoru people of Guam call the coconut crab, is the largest arthropod that lives on land, with a leg span that can pass three feet, and it climbs palms. This one has peeled a coconut and found a ball. It sits on a latte, the stone pillar, haligi, and round-bottomed cap, tasa, on which CHamoru houses stood from about the year 900 until after the Spanish came; nobody else is known to have built with them, and today the latte stands for the people of the Marianas. The capital was still Agana on American maps in 1974. The club took the CHamoru name, Hagåtña, which the island made official in 1998.',
    svg: () => { const O = '#E8622A', OD = '#A93C14', OL = '#FFA25E', I = '#34307E', ID = '#1E1B52', IL = '#6A63C4', C = '#F6EBCF', CD = '#D3C197', CS = '#B7A272', H = '#9A5B2B', HD = '#5E3315';
      const limb = (pts, w) => { const d = 'M' + pts.map(q => q.join(',')).join(' L'); return `${line(d, K, w + 11)}${line(d, I, w)}${line(d, IL, w * 0.24)}`; };
      const leg = (a, b, c2, d, w) => { const tip = `M${c2[0] - w * 0.55},${c2[1]} L${c2[0] + w * 0.55},${c2[1]} L${d[0]},${d[1]} Z`; return `${limb([a, b, c2], w)}${p(tip, O, 6)}<circle cx="${b[0]}" cy="${b[1]}" r="${w * 0.52}" fill="${O}" stroke="${K}" stroke-width="5"/>`; };
      const tasa = 'M34,236 C30,226 38,220 48,220 H452 C462,220 470,226 466,236 C462,312 392,372 326,376 H174 C108,372 38,312 34,236 Z';
      const pit = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.6}" fill="${CD}"/>`;
      const claw = `${limb([[196, 176], [134, 160], [128, 108]], 25)}
        ${p('M112,122 C88,92 98,44 146,24 C172,14 198,22 210,40 C190,38 176,44 168,56 C184,58 196,66 202,78 C194,104 164,130 112,122 Z', O, 9)}
        ${line('M118,100 C112,72 126,48 152,38', OL, 8)}${line('M168,56 C160,62 154,70 152,80', K, 6)}
        ${line('M180,42 l3,7 M192,40 l2,7 M178,60 l-1,7 M190,67 l-3,6', W, 4)}
        <circle cx="130" cy="106" r="4" fill="${OD}"/><circle cx="146" cy="110" r="4" fill="${OD}"/><circle cx="160" cy="102" r="4" fill="${OD}"/>`;
      return `${edge(22, 8, 456, 484)}
        ${p('M168,360 H332 L352,470 C354,480 348,486 338,486 H162 C152,486 146,480 148,470 Z', C, 12)}
        <path d="M168,366 H332 L334,380 H166 Z" fill="${CS}"/>
        ${pit(172, 470, 8)}${pit(326, 473, 9)}
        ${mir(leg([200, 200], [92, 128], [54, 206], [50, 256], 21) + leg([206, 208], [138, 168], [96, 216], [98, 254], 19))}
        <path d="${tasa}" fill="${C}" stroke="${K}" stroke-width="12" stroke-linejoin="round"/>
        <path d="M48,250 C58,312 118,358 180,362 H320 C382,358 442,312 452,250 C436,300 380,340 320,344 H180 C120,340 64,300 48,250 Z" fill="${CD}"/>
        ${pit(70, 246, 7)}${pit(430, 248, 8)}${pit(140, 240, 5)}${pit(372, 238, 6)}${pit(210, 238, 6)}${pit(300, 242, 4)}
        ${mir(`<path d="M34,236 C30,226 38,220 48,220 H60" fill="none"/>` + p('M43,214 C34,232 40,250 54,262 C58,246 62,230 63,212 Z', O, 6) + p('M88,214 C84,232 90,246 102,256 C106,242 108,228 107,212 Z', O, 6))}
        ${p('M176,222 C168,186 190,150 250,146 C310,150 332,186 324,222 C300,236 200,236 176,222 Z', I, 10)}
        ${line('M192,206 C190,182 208,166 236,161', IL, 7)}
        ${p('M212,226 C216,204 232,196 250,196 C268,196 284,204 288,226 C276,234 224,234 212,226 Z', O, 6)}
        ${line('M232,204 V226 M250,200 V229 M268,204 V226', OD, 4)}
        ${mir(line('M222,166 C196,150 178,150 166,136', K, 9) + line('M222,166 C196,150 178,150 166,136', OL, 3.5))}
        ${p('M234,152 L250,128 L266,152 Z', O, 6)}
        ${mir(`${line('M232,168 L226,150', K, 15)}${line('M232,168 L226,150', IL, 6)}<circle cx="224" cy="146" r="13" fill="${W}" stroke="${K}" stroke-width="6"/><circle cx="227" cy="146" r="5.5" fill="${K}"/>`)}
        ${line('M236,186 Q250,194 264,186', K, 5)}
        ${p('M250,10 C282,8 304,34 302,70 C300,102 278,124 250,124 C222,124 200,102 198,70 C196,34 218,8 250,10 Z', H, 9)}
        ${mir(line('M216,34 C206,54 206,84 218,104 M226,24 C220,30 216,38 214,46', HD, 4))}
        ${p('M250,26 L262,34 274,30 278,44 290,52 285,66 291,80 280,88 275,102 261,101 250,110 239,101 225,102 220,88 209,80 215,66 210,52 222,44 226,30 238,34 Z', '#E2B877', 5)}
        ${baseball(250, 68, 29)}
        ${mir(claw)}
        ${t('HAGÅTÑA', 250, 320, 60, I, 322, { font: ROCK })}
        ${t('COCONUT', 250, 414, 31, '#C4481A', 140, { font: ROCK })}
        ${t('CRABS', 250, 447, 40, '#C4481A', 144, { font: ROCK })}
        ${t('1974', 250, 472, 18, I, 0, { sans: true })}`; } };

  return out;
};
