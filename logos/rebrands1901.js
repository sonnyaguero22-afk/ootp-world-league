// Primary rebrands due in 1901 and 1902 (data/rebrands.json), drawn late: Pyongyang, Bangkok and Osaka (1901),
// Washington and Brisbane (1902). Marks of their time: before the crest era, in each region's own style, the same
// colors and city symbol as the club's earlier marks, with a new frame, art and lettering.
module.exports = ({ star, baseball, SERIF, SANS }) => {
  const K = '#111', W = '#fff';
  const t = (s, x, y, size, fill, len, o = {}) => `<text x="${x}" y="${y}" ${o.font || (o.sans ? SANS : SERIF)}${o.it ? ' font-style="italic"' : ''} font-size="${size}" fill="${fill}" text-anchor="middle"${o.sp ? ` letter-spacing="${o.sp}"` : ''}${len ? ` textLength="${len}" lengthAdjust="spacingAndGlyphs"` : ''}${o.line ? ` stroke="${o.line}" stroke-width="${o.w || 8}" paint-order="stroke" stroke-linejoin="round"` : ''}>${s}</text>`;
  const arc = (s, d, size, fill, o = {}) => `<defs><path id="${o.id}" d="${d}"/></defs><text ${o.font || (o.sans ? SANS : SERIF)} font-size="${size}" fill="${fill}" text-anchor="middle" letter-spacing="${o.sp ?? 4}"><textPath href="#${o.id}" startOffset="50%">${s}</textPath></text>`;
  const CJK = 'font-family="WenQuanYi Zen Hei, Malgun Gothic, Yu Gothic, sans-serif" font-weight="bold"';
  const TH = 'font-family="Loma, Leelawadee UI, Tahoma, sans-serif" font-weight="bold"';
  const out = {};

  // Pyongyang: the Chollima in the plum blossom of the Korean Empire.
  out['pyongyang_supreme_leaders_1901.png'] = { colors: ['#560F73', '#FFEA01'],
    about: 'In 1901 Korea was the Korean Empire, proclaimed by Emperor Gojong in 1897, and its emblem was the five-petalled plum blossom of the royal house of Yi. The 1901 mark sets the Chollima, the winged horse of the club\'s first badge, leaping through that blossom, with the city\'s name in Hangul (평양) over a heavy block wordmark.',
    svg: () => { const P = '#560F73', Y = '#FFEA01', R = '#C8102E', L = '#F1E8F6', cx = 250, cy = 196;
      const petals = [0, 1, 2, 3, 4].map(i => { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; return [cx + 92 * Math.cos(a), cy + 92 * Math.sin(a)]; });
      const petal = (fill, sw, stroke) => petals.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="88" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`).join('');
      const stamens = Array.from({ length: 15 }, (_, i) => { const a = -Math.PI / 2 + (i + 0.5) * 2 * Math.PI / 15, r1 = 112, r2 = 136; return `<path d="M${(cx + r1 * Math.cos(a)).toFixed(1)},${(cy + r1 * Math.sin(a)).toFixed(1)} L${(cx + r2 * Math.cos(a)).toFixed(1)},${(cy + r2 * Math.sin(a)).toFixed(1)}" stroke="${P}" stroke-width="4"/><circle cx="${(cx + (r2 + 6) * Math.cos(a)).toFixed(1)}" cy="${(cy + (r2 + 6) * Math.sin(a)).toFixed(1)}" r="7" fill="${Y}" stroke="${P}" stroke-width="3"/>`; }).join('');
      const horse = `<g transform="translate(250 200) scale(0.92) translate(-262 -196)">
        <path d="M262,196 C258,146 292,98 352,72 L344,98 L376,90 L362,118 L394,120 L372,146 L398,154 C364,176 318,194 286,204 Z" fill="${W}" stroke="${P}" stroke-width="7" stroke-linejoin="round"/>
        <path d="M296,120 C320,110 344,104 362,104 M290,146 C318,140 346,136 374,138 M286,172 C312,168 340,164 366,162" fill="none" stroke="${P}" stroke-width="4" stroke-linecap="round"/>
        <path d="M352,212 C376,206 396,190 406,168 C404,196 392,218 366,232 Z" fill="${R}" stroke="${P}" stroke-width="6" stroke-linejoin="round"/>
        <path d="M176,128 L170,100 L188,120 L198,104 L204,132 C220,148 234,172 252,186 C282,198 318,196 344,204 C360,210 368,222 370,234 L414,254 L422,248 L430,262 L410,270 L362,256 L392,282 L384,294 L346,268 C328,272 304,274 282,270 L244,268 C232,270 220,274 210,280 L172,302 L162,292 L196,266 L152,272 L148,258 L188,248 C186,238 184,228 180,216 C170,208 156,204 142,208 C122,214 100,212 98,198 C96,186 106,174 120,162 Z" fill="${Y}" stroke="${P}" stroke-width="7" stroke-linejoin="round"/>
        <path d="M204,134 C222,152 236,174 254,188" fill="none" stroke="${R}" stroke-width="11" stroke-linecap="round"/>
        <circle cx="162" cy="152" r="5.5" fill="${P}"/><circle cx="108" cy="192" r="3.5" fill="${P}"/><path d="M104,204 C114,208 126,208 134,203" fill="none" stroke="${P}" stroke-width="3.5" stroke-linecap="round"/></g>`;
      return `${petal(P, 26, P)}${petal(L, 0, 'none')}<circle cx="${cx}" cy="${cy}" r="108" fill="${P}"/>${stamens}${horse}
        ${t('평양', 250, 58, 30, P, 0, { font: CJK })}
        <path d="M44,330 H456 L440,358 L456,386 H44 L60,358 Z" fill="${Y}" stroke="${P}" stroke-width="9" stroke-linejoin="round"/>
        ${t('LEADERS', 250, 381, 58, P, 330, { sans: 1 })}
        ${t('PYONGYANG · 1871', 250, 432, 26, P, 300, { sans: 1, line: W, w: 8 })}`; } };

  // Bangkok: a white elephant under the royal umbrella, on a bai sema boundary stone.
  out['bangkok_elephants_1901.png'] = { colors: ['#233F94', '#E6E6E6'],
    about: 'A bai sema, the leaf-shaped boundary stone, marks out the sacred ground around every ordination hall in Siam; King Chulalongkorn\'s new marble temple, Wat Benchamabophit, was going up in the city as the 1901 mark was drawn. On the stone walks a white elephant, the royal animal of the Siamese flag, under the tiered umbrella of the king, with the city\'s Thai name, Krung Thep.',
    svg: () => { const B = '#233F94', G = '#E6E6E6', Y = '#D9A520', R = '#B3202A', D = '#16295F';
      const S = 'M250,22 C258,46 286,64 328,94 C392,140 418,214 410,288 C406,330 396,368 386,396 H114 C104,368 94,330 90,288 C82,214 108,140 172,94 C214,64 242,46 250,22 Z';
      const plinth = `<path d="M86,396 H414 L404,422 H96 Z" fill="${Y}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M96,422 H404 V474 H96 Z" fill="${R}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`
        + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => `<path d="M${114 + i * 25},396 q12,-14 25,0" fill="${G}" stroke="${K}" stroke-width="3"/>`).join('');
      const umb = `<path d="M250,70 V204" stroke="${Y}" stroke-width="7"/>${[[96, 34], [116, 46], [136, 58], [156, 70]].map(([y, w]) => `<path d="M${250 - w},${y + 12} L${250 - w + 6},${y} H${250 + w - 6} L${250 + w},${y + 12} Z" fill="${W}" stroke="${Y}" stroke-width="4" stroke-linejoin="round"/><path d="M${250 - w},${y + 12} H${250 + w}" stroke="${Y}" stroke-width="5"/>`).join('')}<path d="M246,70 L250,52 L254,70 Z" fill="${Y}"/>`;
      const ele = `<g transform="translate(212 274) scale(0.95) translate(-250 -270)">
        <path d="M194,230 C196,196 236,178 288,182 C336,186 368,206 372,246 C374,268 368,284 360,296 L362,336 H338 L334,304 L304,308 L300,338 H276 L274,306 C258,304 244,300 232,296 L228,338 H204 L204,300 C194,294 190,286 188,276 C178,288 170,304 172,322 C174,334 182,340 190,336 C182,348 160,346 154,330 C146,306 160,276 176,262 C164,252 160,238 166,224 C174,206 188,202 194,212 Z" fill="${W}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
        <path d="M206,214 C224,206 240,212 246,234 C250,256 240,276 222,278 C210,270 204,248 206,214 Z" fill="${G}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
        <circle cx="186" cy="228" r="4.5" fill="${K}"/><path d="M180,262 C170,266 160,262 156,254" fill="none" stroke="${W}" stroke-width="7" stroke-linecap="round"/><path d="M180,262 C170,266 160,262 156,254" fill="none" stroke="${K}" stroke-width="2"/>
        <path d="M250,190 C270,182 310,182 330,190 L326,214 C304,220 274,220 254,214 Z" fill="${R}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M254,214 C274,220 304,220 326,214" fill="none" stroke="${Y}" stroke-width="6"/>
        <path d="M372,246 C380,252 384,262 382,276" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/></g>`;
      return `<path d="${S}" fill="${B}" stroke="${K}" stroke-width="22" stroke-linejoin="round"/><path d="${S}" fill="none" stroke="${Y}" stroke-width="7" stroke-linejoin="round"/>
        <path d="M120,342 C160,330 340,330 380,342" fill="none" stroke="${D}" stroke-width="4"/>${umb}${ele}
        ${t('กรุงเทพ', 250, 380, 30, Y, 0, { font: TH })}${plinth}
        ${t('ELEPHANTS · 1871', 250, 458, 25, W, 278, { sans: 1 })}`; } };

  // Osaka: a buffalo charging over one of the 808 bridges of the water capital.
  out['osaka_buffaloes_1901.png'] = { colors: ['#203468', '#A1A9AD'],
    about: 'Osaka was Japan\'s "water capital", its merchant quarters laced with canals and crossed, the old saying went, by eight hundred and eight bridges; in 1901 the city was readying the great National Industrial Exhibition it held in 1903. The 1901 mark sends the buffalo charging over an arched stone bridge above the waves, in a ring with the city\'s name in kanji, over a script wordmark.',
    svg: () => { const N = '#203468', S = '#A1A9AD', C = '#E8EDF4', Br = '#4A3426', cx = 250, cy = 168;
      const waves = [0, 1, 2].map(r => Array.from({ length: 7 }, (_, i) => { const x = 130 + i * 40 - (r % 2) * 20, y = 230 + r * 18; return [30, 21, 12].map((rr, j) => `<path d="M${x - rr},${y} A${rr},${rr} 0 0 1 ${x + rr},${y}" fill="${j % 2 ? C : N}" stroke="${j % 2 ? N : C}" stroke-width="3"/>`).join(''); }).join('')).join('');
      const bridge = `<path d="M100,200 H400 V214 H100 Z" fill="${S}" stroke="${K}" stroke-width="5"/><path d="M150,214 C176,170 324,170 350,214" fill="none" stroke="${K}" stroke-width="5"/>
        <path d="M108,182 H392" stroke="#9A3B2E" stroke-width="6"/>${[118, 170, 222, 278, 330, 382].map(x => `<path d="M${x},176 V200" stroke="#9A3B2E" stroke-width="7"/><circle cx="${x}" cy="174" r="5" fill="${S}" stroke="${K}" stroke-width="2"/>`).join('')}`;
      const bull = `<g transform="translate(256 150) scale(0.72) translate(-250 -150)">
        <path d="M136,150 C132,128 146,112 168,108 C184,80 222,66 262,70 C306,72 348,84 362,110 C372,128 372,150 364,166 L370,206 H348 L342,176 L316,182 L312,208 H290 L292,182 C268,186 236,186 216,180 L208,206 H186 L190,174 C178,172 166,174 152,178 C140,176 132,166 136,150 Z" fill="${Br}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
        <path d="M168,108 C186,84 220,74 246,78 C236,96 214,110 186,118 Z" fill="#6E5140"/>
        <path d="M166,114 C142,104 128,80 136,52 C150,74 170,90 194,100 Z" fill="${S}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
        <circle cx="160" cy="130" r="5" fill="${W}"/><path d="M140,160 C146,164 152,164 156,160" fill="none" stroke="${K}" stroke-width="4"/>
        <path d="M364,118 C384,118 396,132 392,150 C386,140 378,134 366,134 Z" fill="${Br}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/></g>`;
      return `<defs><clipPath id="os1901"><circle cx="${cx}" cy="${cy}" r="106"/></clipPath></defs>
        <circle cx="${cx}" cy="${cy}" r="148" fill="${N}" stroke="${K}" stroke-width="8"/><circle cx="${cx}" cy="${cy}" r="112" fill="none" stroke="${S}" stroke-width="6"/>
        <g clip-path="url(#os1901)"><circle cx="${cx}" cy="${cy}" r="106" fill="${C}"/><circle cx="300" cy="98" r="24" fill="#C8102E"/>${waves}${bridge}${bull}</g>
        ${arc('大 阪', `M${cx - 120},${cy} A120,120 0 0 1 ${cx + 120},${cy}`, 28, W, { id: 'os1901t', font: CJK, sp: 2 })}
        ${[-1, 1].map(s => `<circle cx="${cx + s * 130}" cy="${cy}" r="7" fill="${S}"/>`).join('')}
        ${t('Buffaloes', 246, 404, 96, W, 400, { it: 1, line: N, w: 14 })}
        <path d="M86,418 C180,432 330,432 430,412" fill="none" stroke="${N}" stroke-width="10" stroke-linecap="round"/>
        ${t('OSAKA · 1871', 250, 468, 28, N, 240, { sans: 1 })}`; } };

  // Washington: the Capitol dome over a script wordmark with a tail, the year the McMillan Plan was published.
  out['washington_nationals_1902.png'] = { colors: ['#AB0003', '#11225B'],
    about: 'In January 1902 the McMillan Commission published its plan to clear the Mall into the long lawn that runs from the Capitol to the Washington Monument. The 1902 mark goes back to the Capitol dome of the club\'s first logo, rising in a burst of light over a script NATIONALS whose tail carries the city\'s name.',
    svg: () => { const R = '#AB0003', N = '#11225B', C = '#F4EFE4', Y = '#E3C26A';
      const rays = Array.from({ length: 19 }, (_, i) => { const a = Math.PI + (i + 0.5) * Math.PI / 19; return `<path d="M250,226 L${(250 + 190 * Math.cos(a - 0.05)).toFixed(1)},${(226 + 190 * Math.sin(a - 0.05)).toFixed(1)} L${(250 + 190 * Math.cos(a + 0.05)).toFixed(1)},${(226 + 190 * Math.sin(a + 0.05)).toFixed(1)} Z" fill="${Y}" opacity="0.55"/>`; }).join('');
      const cols = (x0, x1, y0, y1, n) => Array.from({ length: n }, (_, i) => `<path d="M${(x0 + (i + 0.5) * (x1 - x0) / n).toFixed(1)},${y0} V${y1}" stroke="${N}" stroke-width="3"/>`).join('');
      const dome = `<path d="M106,226 V190 H190 V226 Z M310,226 V190 H394 V226 Z" fill="${C}" stroke="${N}" stroke-width="5"/>${cols(106, 190, 196, 222, 8)}${cols(310, 394, 196, 222, 8)}<path d="M100,190 H196 M304,190 H400" stroke="${N}" stroke-width="6"/>
        <path d="M176,226 V186 H324 V226 Z" fill="${C}" stroke="${N}" stroke-width="5"/>${cols(176, 324, 192, 222, 12)}<path d="M168,186 H332" stroke="${N}" stroke-width="7"/>
        <path d="M188,186 V164 H312 V186 Z" fill="${C}" stroke="${N}" stroke-width="5"/>${cols(188, 312, 168, 184, 14)}<path d="M182,164 H318" stroke="${N}" stroke-width="6"/>
        <path d="M194,164 C194,114 222,92 250,88 C278,92 306,114 306,164 Z" fill="${C}" stroke="${N}" stroke-width="6"/>${[214, 232, 250, 268, 286].map(x => `<path d="M${x},162 C${x},${126 + Math.abs(x - 250) * 0.5} ${250 + (x - 250) * 0.45},100 250,92" fill="none" stroke="${N}" stroke-width="2.5"/>`).join('')}
        <path d="M238,90 V70 H262 V90 Z" fill="${C}" stroke="${N}" stroke-width="5"/><path d="M240,70 C242,60 258,60 260,70" fill="${C}" stroke="${N}" stroke-width="4"/><path d="M250,62 V44" stroke="${N}" stroke-width="5"/><circle cx="250" cy="42" r="5" fill="${N}"/>
        <path d="M80,226 H420" stroke="${N}" stroke-width="8" stroke-linecap="round"/>`;
      return `${rays}${star(70, 120, 22, R)}${star(430, 120, 22, R)}${dome}
        ${t('Nationals', 250, 326, 112, R, 420, { it: 1, line: N, w: 14 })}
        <path d="M398,336 C380,368 300,372 210,370 C150,369 96,374 60,392 C110,392 156,404 220,404 C320,404 392,394 422,334 C414,334 406,334 398,336 Z" fill="${R}" stroke="${N}" stroke-width="6" stroke-linejoin="round"/>
        ${t('WASHINGTON', 250, 434, 32, N, 260, { sans: 1 })}${t('1871', 250, 468, 22, R, 0, { sans: 1, sp: 3 })}`; } };

  // Brisbane: the bushranger's hat over crossed revolvers, ringed by a coiled stockwhip, under the Federation stars.
  out['brisbane_bandits_1902.png'] = { colors: ['#D8C18D', '#CC202A'],
    about: 'On January 1, 1901 the colonies federated, and Brisbane became a state capital of the new Commonwealth of Australia, whose flag, chosen that year, carried the Southern Cross and a six-pointed Commonwealth Star, a point for each state. The 1902 mark sets both over the bushranger\'s wide hat and crossed revolvers, ringed by a coiled stockwhip, the tool of every Queensland drover.',
    svg: () => { const T = '#D8C18D', R = '#CC202A', N = '#1C2B4A', Br = '#6B4A2B', Sk = '#8A6238', cx = 250, cy = 226;
      const whip = Array.from({ length: 48 }, (_, i) => { const a = i * Math.PI / 24, r1 = 168, r2 = 192; return `<path d="M${(cx + r1 * Math.cos(a)).toFixed(1)},${(cy + r1 * Math.sin(a)).toFixed(1)} L${(cx + r2 * Math.cos(a + 0.07)).toFixed(1)},${(cy + r2 * Math.sin(a + 0.07)).toFixed(1)}" stroke="${Br}" stroke-width="4"/>`; }).join('');
      const star6 = (x, y, r) => `<path d="M${Array.from({ length: 12 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 6, rr = i % 2 ? r * 0.5 : r; return `${(x + rr * Math.cos(a)).toFixed(1)},${(y + rr * Math.sin(a)).toFixed(1)}`; }).join(' L')} Z" fill="${W}"/>`;
      const gun = `<g><path d="M18,-9 H232 V2 H18 Z" fill="#AEB6BE" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M220,-9 V-15 H228 V-9" fill="#AEB6BE" stroke="${K}" stroke-width="3"/><path d="M-14,-14 L-30,-22 L-34,-12 L-16,0 C-24,20 -34,44 -32,66 L-4,68 C-4,46 2,26 10,12 Z" fill="${Sk}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><rect x="-12" y="-15" width="34" height="25" rx="5" fill="#6E7782" stroke="${K}" stroke-width="4"/><path d="M-1,-13 V8 M11,-13 V8" stroke="${K}" stroke-width="2.5"/><path d="M8,10 C8,28 26,30 28,10" fill="none" stroke="${K}" stroke-width="4"/></g>`;
      return `<circle cx="${cx}" cy="${cy}" r="194" fill="${Sk}" stroke="${K}" stroke-width="8"/>${whip}<circle cx="${cx}" cy="${cy}" r="166" fill="${N}" stroke="${K}" stroke-width="6"/>
        ${star6(144, 150, 22)}${[[302, 88, 11], [350, 112, 11], [270, 110, 9], [336, 148, 12], [360, 140, 5]].map(([x, y, r]) => star(x, y, r, W)).join('')}
        <g transform="translate(140 266) rotate(-14) scale(1.0)">${gun}</g><g transform="translate(360 266) scale(-1 1) rotate(-14) scale(1.0)">${gun}</g>
        <path d="M236,214 L264,214 L278,252 L250,240 L222,252 Z" fill="${R}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
        <g transform="translate(0 -36)"><path d="M120,222 C150,206 350,206 380,222 C392,236 370,244 340,240 H160 C130,244 108,236 120,222 Z" fill="${Br}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
        <path d="M178,218 C176,176 200,156 250,156 C300,156 324,176 322,218 Z" fill="${Br}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M180,206 H320" stroke="${T}" stroke-width="10"/></g>
        <path d="M70,318 H430 L452,350 L430,382 H70 L48,350 Z" fill="${R}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
        ${t('BANDITS', 250, 371, 58, T, 300, { line: K, w: 6 })}
        <path d="M250,420 C290,428 330,444 352,470 C320,452 282,446 250,446 C218,446 180,452 148,470 C170,444 210,428 250,420 Z" fill="${T}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
        ${t('BRISBANE · 1871', 250, 412, 24, W, 250, { sans: 1, line: K, w: 7 })}`; } };

  return out;
};
