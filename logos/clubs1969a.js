// The four Americas clubs of the 1969 expansion: Rosario, Medellín, Belo Horizonte and Port of Spain. Each is drawn in its own
// shape (a flag, a roundel, a church of vaults, a steel drum), never the stacked banner recipe. `data-edge` marks the outline.
module.exports = ({ SERIF, SANS }) => {
  const K = '#111', W = '#fff';
  const t = (s, x, y, size, fill, len, o = {}) => `<text x="${x}" y="${y}" ${o.sans ? SANS : SERIF}${o.it ? ' font-style="italic"' : ''} font-size="${size}" fill="${fill}" text-anchor="middle"${o.sp ? ` letter-spacing="${o.sp}"` : ''}${len ? ` textLength="${len}" lengthAdjust="spacingAndGlyphs"` : ''}${o.line ? ` stroke="${o.line}" stroke-width="${o.w || 8}" paint-order="stroke" stroke-linejoin="round"` : ''}>${s}</text>`;
  const arc = (s, d, id, size, fill, sp = 6) => `<defs><path id="${id}" d="${d}"/></defs><text ${SANS} font-size="${size}" fill="${fill}" text-anchor="middle" letter-spacing="${sp}"><textPath href="#${id}" startOffset="50%">${s}</textPath></text>`;
  const out = {};

  // Rosario: the Flag Monument on the Paraná, Belgrano's flag, Rosario Central's blue and gold.
  out['rosario_canallas.png'] = { colors: ['#00337F', '#FFD100'],
    about: 'Rosario calls itself the cradle of the flag: Manuel Belgrano first raised the blue and white on the bank of the Paraná here in 1812, and the Monumento a la Bandera, finished in 1957, stands on the spot. The mark is a flag in the wind with the monument\'s tower and its ship-shaped terrace over the river, the Sun of May behind it, and Belgrano\'s stripes at the hoist. Canallas, the scoundrels, is what Rosario has called the blue-and-gold side of its football rivalry since the 1920s; the club opened in 1969 under Onganía\'s military government, so the mark keeps to the flag and the river.',
    svg: () => {
      const N = '#00337F', Y = '#FFD100', C = '#75AADB', D = '#0A2350';
      const P = 'M52,104 C132,62 196,142 268,104 C340,66 398,124 448,94 V388 C398,418 340,364 268,404 C196,444 132,362 52,400 Z';
      const rays = Array.from({ length: 16 }, (_, i) => { const a = i * Math.PI / 8; const r2 = i % 2 ? 62 : 74;
        return `<path d="M${(300 + 34 * Math.cos(a - 0.12)).toFixed(1)},${(168 + 34 * Math.sin(a - 0.12)).toFixed(1)} L${(300 + r2 * Math.cos(a)).toFixed(1)},${(168 + r2 * Math.sin(a)).toFixed(1)} L${(300 + 34 * Math.cos(a + 0.12)).toFixed(1)},${(168 + 34 * Math.sin(a + 0.12)).toFixed(1)} Z" fill="${Y}" stroke="${D}" stroke-width="2"/>`; }).join('');
      const inside = `<rect width="500" height="500" fill="${N}"/>
        <path d="M0,0 H116 V500 H0 Z" fill="${C}"/><path d="M0,190 H116 V300 H0 Z" fill="${W}"/>
        <circle cx="84" cy="245" r="17" fill="${Y}" stroke="#8A5A00" stroke-width="3"/><path d="M116,0 V500" stroke="${Y}" stroke-width="6"/>
        ${rays}<circle cx="300" cy="168" r="34" fill="${Y}" stroke="${D}" stroke-width="3"/>
        <path d="M286,160 q5,-6 10,0 M304,160 q5,-6 10,0 M290,184 q10,8 20,0" fill="none" stroke="${D}" stroke-width="3" stroke-linecap="round"/>
        <path d="M262,118 H290 L300,300 H252 Z" fill="${W}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M268,134 H284 M266,160 V292 M276,160 V292 M286,160 V292" stroke="${C}" stroke-width="3"/>
        <path d="M258,118 L276,96 L294,118 Z" fill="${Y}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M150,300 H382 L420,284 L404,322 H164 Z" fill="${W}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M176,306 H392 M196,300 V322 M226,300 V322 M326,300 V322 M356,300 V322" stroke="${C}" stroke-width="3"/>
        <path d="M120,332 q22,-10 44,0 t44,0 t44,0 t44,0 t44,0 t44,0 t44,0" fill="none" stroke="${C}" stroke-width="5"/>`;
      return `<defs><clipPath id="ros"><path d="${P}"/></clipPath></defs><g clip-path="url(#ros)">${inside}</g>
        <path data-edge="" d="${P}" fill="none" stroke="${D}" stroke-width="20" stroke-linejoin="round"/><path d="${P}" fill="none" stroke="${Y}" stroke-width="7" stroke-linejoin="round"/>
        ${t('Canallas', 282, 378, 58, Y, 270, { it: 1, line: D, w: 10 })}
        ${t('ROSARIO', 180, 168, 22, Y, 128, { sans: 1, sp: 2 })}${t('1969', 180, 196, 18, C, 0, { sans: 1, sp: 3 })}`;
    } };

  // Medellín: the silleteros' flower chairs of the Feria de las Flores, in a roundel of Antioquia green.
  out['medellin_paisas.png'] = { colors: ['#006633', '#FFD100'],
    about: 'Every August since 1957 Medellín\'s Feria de las Flores has ended with the silleteros, flower growers from Santa Elena who carry great boards of blossoms down the mountain on their backs, as their grandparents carried goods and people on wooden chairs. The roundel is a silleta in full bloom under the hills of the Aburrá valley, the city of eternal spring, on a ring of Antioquia green. Paisas is what the people of Antioquia call themselves.',
    svg: () => {
      const G = '#006633', Y = '#FFD100', D = '#004422', Wd = '#8B5A2B';
      const flower = (x, y, r, c, k) => `<g transform="translate(${x} ${y})">${Array.from({ length: k }, (_, i) => { const a = i * 2 * Math.PI / k; return `<ellipse cx="${(r * 0.55 * Math.cos(a)).toFixed(1)}" cy="${(r * 0.55 * Math.sin(a)).toFixed(1)}" rx="${(r * 0.5).toFixed(1)}" ry="${(r * 0.32).toFixed(1)}" transform="rotate(${(a * 180 / Math.PI).toFixed(0)} ${(r * 0.55 * Math.cos(a)).toFixed(1)} ${(r * 0.55 * Math.sin(a)).toFixed(1)})" fill="${c}" stroke="${K}" stroke-width="1.6"/>`; }).join('')}<circle r="${(r * 0.28).toFixed(1)}" fill="${c === Y ? '#C0392B' : Y}" stroke="${K}" stroke-width="1.6"/></g>`;
      const cols = ['#E63946', Y, W, '#F4842B', '#8E44AD', '#E63946', W, Y, '#D81B60'];
      let fl = '', n = 0;
      [[118, 9, 20], [92, 7, 19], [66, 5, 18], [40, 3, 17]].forEach(([r, k, s]) => { for (let i = 0; i < k; i++) { const a = Math.PI + (i + 0.5) * Math.PI / k; fl += flower(250 + r * Math.cos(a), 282 + r * Math.sin(a), s, cols[n++ % cols.length], n % 2 ? 6 : 5); } });
      fl += flower(250, 270, 18, Y, 8);
      const leaves = Array.from({ length: 13 }, (_, i) => { const a = Math.PI + i * Math.PI / 12; return `<ellipse cx="${(250 + 140 * Math.cos(a)).toFixed(1)}" cy="${(282 + 140 * Math.sin(a)).toFixed(1)}" rx="16" ry="8" transform="rotate(${(a * 180 / Math.PI + 90).toFixed(0)} ${(250 + 140 * Math.cos(a)).toFixed(1)} ${(282 + 140 * Math.sin(a)).toFixed(1)})" fill="#2E8B3E" stroke="${K}" stroke-width="2"/>`; }).join('');
      const inner = `<defs><clipPath id="med"><circle cx="250" cy="250" r="160"/></clipPath></defs><g clip-path="url(#med)">
        <rect width="500" height="500" fill="#FFF6D8"/>
        <path d="M60,300 L140,250 L200,286 L262,236 L330,284 L380,252 L450,300 V420 H60 Z" fill="#7DBB6A" stroke="${D}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M60,330 L150,290 L230,322 L320,286 L450,330 V420 H60 Z" fill="#3E8E41" stroke="${D}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M100,300 H400 V310 H100 Z" fill="${Wd}" stroke="${K}" stroke-width="3"/>
        <path d="M110,282 A140,140 0 0 1 390,282 V312 H110 Z" fill="${Wd}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M124,282 A126,126 0 0 1 376,282 Z" fill="#5D3A1A"/>
        ${leaves}${fl}
        <path d="M120,304 H380 V320 H120 Z" fill="${Wd}" stroke="${K}" stroke-width="4"/><path d="M150,304 V320 M200,304 V320 M250,304 V320 M300,304 V320 M350,304 V320" stroke="${K}" stroke-width="2"/>
        <path d="M160,320 L150,372 M340,320 L350,372" stroke="${Wd}" stroke-width="10" stroke-linecap="round"/><path d="M160,320 L150,372 M340,320 L350,372" stroke="${K}" stroke-width="2" fill="none"/>
        <path d="M60,372 H440 V420 H60 Z" fill="${G}"/><path d="M60,372 H440" stroke="${Y}" stroke-width="4"/>
        </g>`;
      return `<circle data-edge="" cx="250" cy="250" r="228" fill="${G}" stroke="${K}" stroke-width="8"/>
        <circle cx="250" cy="250" r="214" fill="none" stroke="${Y}" stroke-width="4"/>
        <circle cx="250" cy="250" r="166" fill="${W}" stroke="${Y}" stroke-width="5"/>
        ${inner}<circle cx="250" cy="250" r="160" fill="none" stroke="${K}" stroke-width="4"/>
        ${arc('PAISAS', 'M70,250 A180,180 0 0 1 430,250', 'medTop', 50, W, 14)}
        ${arc('MEDELLÍN', 'M46,250 A204,204 0 0 0 454,250', 'medBot', 32, Y, 8)}
        ${[[54, 250], [446, 250]].map(([x, y]) => `<g transform="translate(${x} ${y})"><circle r="11" fill="${Y}" stroke="${K}" stroke-width="2.5"/><circle r="4" fill="#E63946"/></g>`).join('')}
        ${t('1969', 250, 398, 22, W, 0, { sans: 1, sp: 3 })}`;
    } };

  // Belo Horizonte: Niemeyer's church at Pampulha, its parabolic vaults the outline, Portinari's tiles inside.
  out['belo_horizonte_mineiros.png'] = { colors: ['#C8102E', '#000000'],
    about: 'Belo Horizonte, built in the 1890s as Minas Gerais\'s planned capital, is known the world over for Pampulha, where Oscar Niemeyer put the Church of São Francisco de Assis under a row of concrete parabolic vaults in 1943, with Cândido Portinari\'s blue-and-white tiles on its back wall. The mark takes the church\'s outline as its own: the great vault holds a tile panel and the red triangle of the Inconfidência Mineira flag with the club\'s BH, over the Pampulha lake. Mineiros is simply what the people of Minas are called.',
    svg: () => {
      const R = '#C8102E', B = '#1F4E9C', T = '#EEF3FA';
      const P = 'M48,382 V352 C48,150 112,62 190,62 C268,62 300,150 304,256 C298,226 316,204 338,204 C360,204 368,226 370,256 C372,226 382,204 404,204 C426,204 436,226 438,256 C442,236 446,232 452,232 V382 Q452,436 396,436 H104 Q48,436 48,382 Z';
      const tiles = []; for (let y = 120; y < 340; y += 34) for (let x = 64; x < 320; x += 34) tiles.push(`<rect x="${x}" y="${y}" width="34" height="34" fill="${T}" stroke="${B}" stroke-width="1.5"/><path d="M${x + 17},${y + 5} Q${x + 29},${y + 17} ${x + 17},${y + 29} Q${x + 5},${y + 17} ${x + 17},${y + 5} Z" fill="none" stroke="${B}" stroke-width="2"/><circle cx="${x + 17}" cy="${y + 17}" r="3" fill="${B}"/>`);
      const inside = `<rect width="500" height="500" fill="${W}"/>
        <path d="M56,352 C56,160 116,74 190,74 C264,74 294,160 296,352 Z" fill="${T}"/>${tiles.join('')}
        <path d="M296,352 C298,226 316,204 338,204 C360,204 368,226 370,352 Z M370,352 C372,226 382,204 404,204 C426,204 436,226 438,352 Z" fill="${R}" stroke="${K}" stroke-width="4"/>
        <path d="M312,352 C314,250 326,228 338,228 C350,228 356,250 356,352 M386,352 C388,250 394,228 404,228 C414,228 420,250 422,352" fill="none" stroke="${W}" stroke-width="3"/>
        <path d="M190,138 L284,302 H96 Z" fill="${R}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
        ${t('BH', 190, 280, 74, W, 120, { sans: 1, line: K, w: 6 })}
        <path d="M40,352 H460 V460 H40 Z" fill="${K}"/><path d="M40,352 H460" stroke="${R}" stroke-width="6"/>
        <path d="M70,426 h60 M160,426 h90 M280,426 h40 M350,426 h80" stroke="#555" stroke-width="3" stroke-linecap="round"/>`;
      return `<defs><clipPath id="bhz"><path d="${P}"/></clipPath></defs><g clip-path="url(#bhz)">${inside}</g>
        <path d="M56,352 C56,160 116,74 190,74 C264,74 294,160 296,352" fill="none" stroke="${K}" stroke-width="5"/>
        <path data-edge="" d="${P}" fill="none" stroke="${K}" stroke-width="12" stroke-linejoin="round"/><path d="M48,352 H452" stroke="${K}" stroke-width="3"/>
        ${t('MINEIROS', 250, 398, 46, W, 330, { sans: 1, sp: 4 })}
        ${t('BELO HORIZONTE · 1969', 250, 422, 15, R, 230, { sans: 1, sp: 2 })}`;
    } };

  // Port of Spain: a steel pan, the instrument born in the city's yards in the 1930s and 40s, in the colors of the 1962 flag.
  out['port_of_spain_steelpans.png'] = { colors: ['#CE1126', '#000000'],
    about: 'The steel pan was born in Port of Spain, beaten out of oil drums in the yards of Laventille and Belmont in the 1930s and 40s, and by 1969 the city\'s steel bands rule the Carnival road march every February. The mark is a tenor pan seen from above, its sunk notes chalked with their names and two sticks laid across, on a drum skirt in the red, black and white of the flag Trinidad and Tobago raised at independence in 1962.',
    svg: () => {
      const R = '#CE1126', S1 = '#E9ECEF', S2 = '#AEB4BB';
      const P = 'M44,196 A206,126 0 0 1 456,196 V372 A206,84 0 0 1 44,372 Z';
      const note = (cx, cy, rx, ry, a, lab) => `<g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)})"><ellipse rx="${rx}" ry="${ry}" transform="rotate(${a.toFixed(0)})" fill="${S1}" stroke="#6B737C" stroke-width="2.5"/><ellipse rx="${rx * 0.55}" ry="${ry * 0.55}" transform="rotate(${a.toFixed(0)})" fill="none" stroke="#C5CBD1" stroke-width="2"/>${lab ? `<text y="5" ${SANS} font-size="14" fill="${K}" text-anchor="middle">${lab}</text>` : ''}</g>`;
      const outerL = ['C', 'G', 'D', 'A', 'E', 'B', 'F♯', 'C♯', 'G♯', 'E♭', 'B♭', 'F'];
      const innerL = ['C', 'G', 'D', 'A', 'E', 'B'];
      let notes = '';
      outerL.forEach((l, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 12; notes += note(250 + 150 * Math.cos(a), 190 + 88 * Math.sin(a), 30, 18, a * 180 / Math.PI + 90, l); });
      innerL.forEach((l, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 6; notes += note(250 + 82 * Math.cos(a), 190 + 46 * Math.sin(a), 22, 13, a * 180 / Math.PI + 90, l); });
      notes += note(232, 190, 14, 10, 0, '') + note(268, 190, 14, 10, 0, '');
      const stick = (x1, y1, x2, y2) => `<path d="M${x1},${y1} L${x2},${y2}" stroke="#6B3E1E" stroke-width="9" stroke-linecap="round"/><path d="M${x1},${y1} L${x2},${y2}" stroke="#A0662E" stroke-width="4" stroke-linecap="round"/><circle cx="${x2}" cy="${y2}" r="13" fill="${R}" stroke="${K}" stroke-width="3"/>`;
      const inside = `<rect width="500" height="500" fill="${R}"/>
        <path d="M44,196 L140,196 L360,470 L264,470 Z" fill="${W}"/><path d="M66,196 L118,196 L338,470 L286,470 Z" fill="${K}"/>
        <path d="M44,252 A206,126 0 0 0 456,252 M44,330 A206,100 0 0 0 456,330" fill="none" stroke="${S2}" stroke-width="7"/>
        <path d="M44,252 A206,126 0 0 0 456,252 M44,330 A206,100 0 0 0 456,330" fill="none" stroke="${W}" stroke-width="2"/>`;
      return `<defs><clipPath id="pos"><path d="${P}"/></clipPath></defs><g clip-path="url(#pos)">${inside}</g>
        <ellipse cx="250" cy="196" rx="206" ry="126" fill="${S2}" stroke="${K}" stroke-width="6"/>
        <ellipse cx="250" cy="190" rx="190" ry="112" fill="#D3D8DD" stroke="#6B737C" stroke-width="3"/>
        ${notes}
        ${stick(132, 232, 206, 150)}${stick(372, 236, 300, 152)}
        <path data-edge="" d="${P}" fill="none" stroke="${K}" stroke-width="10" stroke-linejoin="round"/>
        ${t('STEELPANS', 250, 382, 54, W, 340, { sans: 1, line: K, w: 9 })}
        ${t('PORT OF SPAIN · 1969', 250, 420, 20, W, 250, { sans: 1, line: K, w: 5, sp: 2 })}`;
    } };

  return out;
};
