// Curaçao's first national crest, for the 1980 World Baseball Classic (CLASSIC.md, data/classic-crests.json). make.js passes in
// its drawing helpers; `data-edge` marks the outline the renderer trims to.
module.exports = () => {
  const K = '#111', W = '#fff', out = {};
  const line = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const shape = (d, f, w = 7, edge = false) => `<path${edge ? ' data-edge=""' : ''} d="${d}" fill="${f}" stroke="${K}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const both = s => s + `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;

  out['wbc_cur_1980.png'] = { colors: ['#1557A6', '#F4B62A'],
    about: 'A curved gable of old Willemstad, yellow with white plaster like the Penha building of 1708 on the harbor. Its two sides bend in like the seams of a baseball, and red stitches run down the plaster. The black band with three crosses is Amsterdam\'s, which sits on a small shield in the middle of Curaçao\'s own coat of arms of the 1960s; here each cross is a pair of bats. The oranges are the laraha, the bitter orange of the island, whose tree stands on the same arms. The name rides on the boats of the Queen Emma Bridge, which has floated across the harbor since 1888 and swings open for ships. In 1980 Curaçao was an island territory of the Netherlands Antilles, whose flag had six stars, one for each main island. It had no flag of its own: the blue one with a yellow stripe and two stars was adopted only on July 2, 1984, so it is not here. In Papiamentu, the island\'s own language, the name is Kòrsou.',
    svg: () => { const B = '#1557A6', Y = '#F4B62A', D = '#D08A12', R = '#D4202F', G = '#1F7A45', L = '#5DB56B', O = '#F07A1C';
      const half = [[250, 12], 'C206,12 168,34 154,66 L120,66 C108,66 104,74 104,82 C104,92 110,100 120,100 L136,104 C182,164 168,238 60,276 C42,282 34,296 38,310 L58,316 V380'];
      const mir = 'V380 H442 V316 L462,310 C466,296 458,282 440,276 C332,238 318,164 364,104 L380,100 C390,100 396,92 396,82 C396,74 392,66 380,66 L346,66 C332,34 294,12 250,12 Z';
      const P = `M${half[0]} ${half[1]} ${mir}`;
      // the plaster scroll, a seam down each side
      const c = [[147, 104], [193, 170], [176, 250], [66, 292]], at = t => { const u = 1 - t, f = i => u ** 3 * c[0][i] + 3 * u * u * t * c[1][i] + 3 * u * t * t * c[2][i] + t ** 3 * c[3][i], g = i => 3 * u * u * (c[1][i] - c[0][i]) + 6 * u * t * (c[2][i] - c[1][i]) + 3 * t * t * (c[3][i] - c[2][i]), l = Math.hypot(g(0), g(1)); return [f(0), f(1), g(0) / l, g(1) / l]; };
      const off = (t, a, n) => { const [x, y, p, q] = at(t); return `${(x + p * a - q * n).toFixed(1)},${(y + q * a + p * n).toFixed(1)}`; };
      const run = n => Array.from({ length: 25 }, (_, i) => off(i / 24, 0, n)).join(' L');
      const st = Array.from({ length: 12 }, (_, i) => { const t = .07 + i * .077; return `M${off(t, -5, -20)} L${off(t, 5, -11)} L${off(t, -5, -2)}`; }).join(' ');
      const trim = line(`M${run(-12)}`, K, 40) + line(`M${run(-12)}`, W, 28) + line(`M${run(8)}`, W, 34) + line(`M${run(-11)}`, R, 3.5) + line(st, R, 5);
      const bat = a => `<g transform="rotate(${a})"><path d="M-4.5,34 L-5.5,8 C-5,0 -8.5,-6 -8.5,-16 V-30 Q-8.5,-39 0,-39 Q8.5,-39 8.5,-30 V-16 C8.5,-6 5,0 5.5,8 L4.5,34 Q7,35 7,39 H-7 Q-7,35 -3.5,34 Z" fill="${W}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/></g>`;
      const cross = y => `<g transform="translate(250 ${y}) scale(1.03)">${bat(-45)}${bat(45)}</g>`;
      const leaf = (x, y, a, s = 1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${shape('M0,0 C10,-16 34,-18 50,0 C34,16 10,14 0,0 Z', G, 6)}${line('M9,0 H38', L, 4)}</g>`;
      const fruit = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${O}" stroke="${K}" stroke-width="6"/>` + line(`M${x - r * .5},${y - r * .1} A${r * .55},${r * .55} 0 0 1 ${x - r * .05},${y - r * .52}`, '#FFC98A', 4);
      const boat = x => shape(`M${x - 40},438 H${x + 40} C${x + 38},468 ${x + 22},486 ${x},488 C${x - 22},486 ${x - 38},468 ${x - 40},438 Z`, W, 12, true) + `<path d="M${x - 35},452 H${x + 35} C${x + 30},470 ${x + 18},481 ${x},482 C${x - 18},481 ${x - 30},470 ${x - 35},452 Z" fill="${R}"/>`;
      return shape(P, W, 14, true) + `<clipPath id="cu80"><path d="${P}"/></clipPath><g clip-path="url(#cu80)">`
        + `<path d="M150,90 C196,170 186,250 78,300 V390 H422 V300 C314,250 304,170 350,90 Z" fill="${Y}"/>`
        + both(trim) + '</g>' + `<path d="${P}" fill="none" stroke="${K}" stroke-width="14" stroke-linejoin="round"/>`
        // pediment, cornice
        + shape('M250,30 C216,30 190,44 176,66 H324 C310,44 284,30 250,30 Z', B, 6) + shape('M118,74 H382 V94 H118 Z', W, 6)
        + leaf(236, 54, 184, .82) + leaf(264, 54, -4, .82) + fruit(250, 50, 15)
        // Amsterdam's pale
        + shape('M211,97 H289 V376 H211 Z', K, 7) + line('M215,98 V376 M285,98 V376', W, 4) + cross(142) + cross(228) + cross(314)
        // laraha branches
        + both(line('M196,362 C176,340 150,318 112,316', K, 13) + line('M196,362 C176,340 150,318 112,316', '#8A5A22', 5)
          + leaf(168, 330, -78, .95) + leaf(136, 318, -128, .6) + leaf(120, 318, 158, .7) + leaf(172, 340, 172, .8) + fruit(180, 312, 17) + fruit(138, 334, 18))
        // the pontoon bridge
        + [66, 158, 250, 342, 434].map(boat).join('')
        + shape('M14,364 Q250,346 486,364 V444 Q250,432 14,444 Z', B, 13, true) + line('M27,376 Q250,359 473,376', W, 4)
        + [[K, 15], [W, 0]].map(([f, w]) => `<text x="250" y="419" font-family="DejaVu Sans, sans-serif" font-weight="bold" font-size="54" fill="${f}" stroke="${f}" stroke-width="${w}" stroke-linejoin="round" text-anchor="middle" textLength="400" lengthAdjust="spacingAndGlyphs">CURAÇAO</text>`).join(''); } };
  return out;
};
