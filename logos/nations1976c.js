// Austria's crest for the 1976 World Baseball Classic (CLASSIC.md, data/classic-crests.json): the state eagle rebuilt out of the
// game. make.js passes in its drawing helpers; `data-edge` marks the outline the renderer trims to.
module.exports = () => {
  const K = '#111', W = '#fff', out = {};
  const line = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const shape = (d, f, w = 8) => `<path d="${d}" fill="${f}" stroke="${K}" stroke-width="${w}" stroke-linejoin="round"/>`;

  out['wbc_aut_1976.png'] = { colors: ['#D5202C', '#111111'],
    about: 'The eagle of the republic, with the game built into it. The flight feathers are ten bats, and the red-white-red shield on its breast has become a baseball, white between the seams and red outside them. The crown is a city wall, for the townspeople; in the state arms the eagle also holds a sickle for the farmers and a hammer for the workers, which this one has put down. The broken chains on its legs were added in 1945, when Austria was free of Nazi rule. The name fills the tail in block letters after the posters Alfred Roller drew for the Vienna Secession in 1902 and 1903, where the lettering takes the shape of the space it is given.',
    svg: () => { const R = '#D5202C', D = '#9E1420', Y = '#F2B92B', A = '#E0A865', G = '#C9CED6', S = '#4A4D55';
      const rad = Math.PI / 180, cx = 250, ty = 206, n = 10, a0 = 136, da = (a0 - 44) / n;
      const pol = (r, a) => `${(cx + r * Math.cos(a * rad)).toFixed(1)},${(ty + r * Math.sin(a * rad)).toFixed(1)}`;
      // The tail: ten feathers in a fan, one for each letter, with rounded tips.
      let tail = `M${pol(90, a0 + 6)} L${pol(262, a0 + 6)}`;
      for (let i = 0; i < n; i++) { const b = i ? a0 - i * da : a0 + 6, e = i < n - 1 ? a0 - (i + 1) * da : 38; tail += ` Q${pol(272, b)} ${pol(279, b - (b - e) * .3)} Q${pol(285, (b + e) / 2)} ${pol(279, e + (b - e) * .3)} Q${pol(272, e)} ${pol(262, e)}`; }
      tail += ` L${pol(90, 38)} Z`;
      // Letters as polygons in a unit cell, bent into the fan: x runs along the arc, y from the body outward.
      const box = (x, y, X, Y2) => [[x, y], [X, y], [X, Y2], [x, Y2]], t = .3, h = .17;
      const L = {
        O: [box(0, .24, t, 1), box(1 - t, .24, 1, 1), box(0, .24, 1, .24 + h * .85), box(0, 1 - h, 1, 1), box(.04, 0, .36, .14), box(.64, 0, .96, .14)],
        S: [box(0, 0, 1, h), box(0, 0, t, .46), box(0, .46 - h * .5, 1, .46 + h * .5), box(1 - t, .46, 1, 1), box(0, 1 - h, 1, 1)],
        T: [box(-.04, 0, 1.04, h), box(.5 - t / 2, 0, .5 + t / 2, 1)],
        E: [box(0, 0, t, 1), box(0, 0, 1, h), box(0, .38, .86, .38 + h), box(0, 1 - h, 1, 1)],
        R: [box(0, 0, t, 1), box(0, 0, 1, h), box(1 - t, 0, 1, .5), box(0, .5 - h * .5, 1, .5 + h * .5), [[.34, .55], [.68, .55], [1.04, 1], [.7, 1]]],
        I: [box(.5 - t / 2, 0, .5 + t / 2, 1)],
        C: [box(0, 0, t, 1), box(0, 0, 1, h), box(1 - t, 0, 1, .3), box(0, 1 - h, 1, 1), box(1 - t, .7, 1, 1)],
        H: [box(0, 0, t, 1), box(1 - t, 0, 1, 1), box(0, .34, 1, .34 + h)] };
      const letters = [...'OSTERREICH'].map((c, i) => L[c].map(p => { const q = []; p.forEach((v, j) => { const u = p[(j + 1) % p.length]; for (let k = 0; k < 5; k++) q.push([v[0] + (u[0] - v[0]) * k / 5, v[1] + (u[1] - v[1]) * k / 5]); });
        return 'M' + q.map(([x, y]) => pol(166 + y * 97, a0 - (i + .15 + x * .7) * da)).join(' L') + ' Z'; }).join(' ')).join(' ');
      const bats = [[7, 180], [28, 212], [50, 222], [72, 208], [94, 186]];
      const bat = (a, l) => `<g transform="translate(316 196) rotate(${a})"><path data-edge="" d="M-8,0 V-76 C-9,-104 -20,-112 -20,-142 V${-l + 18} Q-20,${-l} 0,${-l} Q20,${-l} 20,${-l + 18} V-142 C20,-112 9,-104 8,-76 V0 Z" fill="${A}" stroke="${K}" stroke-width="12" stroke-linejoin="round"/>${line(`M-8,${-l + 24} V-140 M7,${-l + 36} V-146`, '#B87B3C', 4)}</g>`;
      const half = `<g>${bats.map(b => bat(...b)).join('')}`
        + shape('M262,150 C284,128 306,118 324,120 C327,128 333,131 342,130 C348,138 354,143 363,144 C364,155 369,161 377,166 C374,176 376,183 381,190 C376,198 376,206 377,216 C356,222 340,236 330,262 L250,262 Z', K, 6)
        + line('M288,154 C304,141 316,138 330,142 M304,171 C320,159 334,158 350,164 M320,190 C334,183 346,183 360,189', S, 6)
        // leg, claws and the broken shackle
        + line('M318,268 L372,270', K, 42) + line('M372,270 L424,246 M374,272 L436,274 M370,274 L414,304', K, 27)
        + line('M330,268 L372,270', Y, 22) + line('M372,270 L414,250 M374,272 L424,273 M370,274 L406,299', Y, 13)
        + `<rect x="350" y="248" width="17" height="44" rx="5" fill="${G}" stroke="${K}" stroke-width="6"/>`
        + `<ellipse cx="370" cy="298" rx="7" ry="11" fill="none" stroke="${K}" stroke-width="17" transform="rotate(-40 370 298)"/><ellipse cx="370" cy="298" rx="7" ry="11" fill="none" stroke="${G}" stroke-width="6" transform="rotate(-40 370 298)"/></g>`;
      const by = 226, r = 80;
      // The ball: seams bow toward the middle from above and below.
      const seam = m => { let s = ''; for (let i = -4; i <= 4; i++) { const a = i * .165, X = 88 * Math.sin(a), y0 = by + m * (r * 1.34 - 84 * Math.cos(a)); s += `M${(cx + X - 5 * Math.sin(a) - 4).toFixed(1)},${(y0 - m * 9).toFixed(1)} L${(cx + X).toFixed(1)},${y0.toFixed(1)} L${(cx + X - 5 * Math.sin(a) + 4).toFixed(1)},${(y0 - m * 9).toFixed(1)} `; } return line(s, R, 3.6); };
      const ball = `<clipPath id="at76"><circle cx="${cx}" cy="${by}" r="${r}"/></clipPath><circle cx="${cx}" cy="${by}" r="${r + 9}" fill="${Y}" stroke="${K}" stroke-width="7"/><g clip-path="url(#at76)"><rect x="150" y="130" width="200" height="200" fill="${W}"/>${[-1, 1].map(m => `<circle cx="${cx}" cy="${by + m * r * 1.34}" r="84" fill="${R}" stroke="${K}" stroke-width="4"/>`).join('')}${seam(-1)}${seam(1)}</g><circle cx="${cx}" cy="${by}" r="${r}" fill="none" stroke="${K}" stroke-width="5"/>`;
      const head = shape('M206,170 C212,146 214,136 210,124 C200,112 200,86 218,74 C238,60 272,62 286,84 C298,104 292,120 302,136 L312,170 Z', K, 10)
        + line('M262,100 C270,116 268,130 278,146 M244,128 C248,136 246,142 250,148', S, 6)
        + shape('M214,112 L188,112 C184,118 186,124 192,128 L216,124 Z', R, 5)
        + shape('M224,78 C200,72 172,82 162,112 C160,120 162,126 168,130 C172,116 182,110 196,111 L226,110 Z', Y, 7) + shape('M226,116 L202,120 C200,128 206,134 214,134 C222,132 228,126 230,118 Z', Y, 6)
        + `<path d="M228,88 L252,82 C254,94 244,102 232,99 Z" fill="${W}"/><circle cx="240" cy="92" r="4.5" fill="${K}"/>`;
      const crown = `<path data-edge="" d="M206,72 L198,16 H220 V32 H239 V16 H263 V32 H282 V16 H304 L296,72 Q250,60 206,72 Z" fill="${Y}" stroke="${K}" stroke-width="11" stroke-linejoin="round"/>` + line('M210,46 H292 M232,48 V60 M270,48 V60', '#A8730F', 4.5);
      return `<path data-edge="" d="${tail}" fill="${R}" stroke="${K}" stroke-width="13" stroke-linejoin="round"/><path d="${letters}" fill="${W}" stroke="${W}" stroke-width="1.5" stroke-linejoin="round"/>`
        + half + `<g transform="translate(500 0) scale(-1 1)">${half}</g>`
        + head + crown + ball; } };
  return out;
};
