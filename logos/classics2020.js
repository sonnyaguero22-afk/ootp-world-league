// The World Baseball Classic of 2020 in Marseille. `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const c = (x, y, r, fill, w = 0, k = 'none', extra = '') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${k}" stroke-width="${w}"${extra}/>`;
  const halo = (k, w) => ` stroke="${k}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const text = (x, y, size, fill, fam, t, w, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle" textLength="${w}" lengthAdjust="spacingAndGlyphs"${extra}>${t}</text>`;

  // ---------- Marseille: the boule ----------
  out['classic_2020.png'] = { colors: ['#1C6FA8', '#C4322B', '#FFC42E', '#14202E'],
    about: "Marseille holds the Classic in March 2020 for the first time. It had lost the vote for 2008 to Naples by seven and won this one in 2014, 44 to 39 over Peking. The mark is a steel boule. Pétanque was born down the coast in La Ciotat in the years before 1910, by the usual account for a friend whose knees could no longer take the run-up of the older Provençal game, so everyone agreed to stand still. Marseille has thrown its open tournament for the game every July since 1962 in the Parc Borély, where strangers enter in teams of three. Players tell their boules apart by the grooves cut into the steel. On this one the grooves follow the seams of a baseball, stitched in red. The small yellow ball is the cochonnet, the wooden jack everyone aims for, and the leaves are from the plane trees that shade the court.",
    svg: () => {
      const K = '#14202E', W = '#FFFFFF', Y = '#FFC42E', YL = '#FFE89B', YD = '#EE9410', R = '#C4322B', RD = '#84191A', B = '#1C6FA8', G = '#4E8B3A', GL = '#86B94F', GD = '#2B5A2A', O = '#DDA15E', OL = '#F2C88C', OD = '#A96A34';
      const FC = 'Tw Cen MT Condensed Extra Bold, TwCenMT-CondensedExtraBold, Tw Cen MT Condensed';
      const X = 250, C = 205, Q = 208;
      // the court, thrown up where the boule has landed
      const DUST = 'M-60,522 C-66,494 -44,478 -26,482 C-34,452 -4,434 16,446 C14,414 48,400 68,416 C84,392 112,390 128,402 H372 C388,390 416,392 432,416 C452,400 486,414 484,446 C504,434 534,452 526,482 C544,478 566,494 560,522 Z';
      // baseball seams on the sphere: each a groove set with stitches
      const seam = s => { const a = [], b = []; for (let i = 0; i <= 30; i++) { const t = -1 + i / 15, y = C + t * 172, x = X + s * (Math.sqrt(Math.max(0, Q * Q - (t * 172) ** 2)) * .42 + 62 * t * t); a.push([x, y]); } return a; };
      const path = (a, dx) => 'M' + a.map(([x, y]) => `${n1(x + dx)},${n1(y)}`).join(' L');
      const seams = [-1, 1].map(s => { const a = seam(s);
        return [-15, 15].map(d => ln(path(a, d), '#1D2B3A', 7) + ln(path(a, d + 3.4), '#E6F0F7', 2.6)).join('') + ln(path(a, 0), '#33455A', 3)
          + a.filter((_, i) => i % 2 === 1).map(([x, y]) => ln(`M${n1(x - 13)},${n1(y - 7)} L${n1(x)},${n1(y + 3)} L${n1(x + 13)},${n1(y - 7)}`, RD, 8) + ln(`M${n1(x - 13)},${n1(y - 7)} L${n1(x)},${n1(y + 3)} L${n1(x + 13)},${n1(y - 7)}`, '#E0463C', 4.6)).join(''); }).join('');
      // a plane leaf, five lobes, stem at 0,0 and tip up
      const LEAF = 'M0,0 C-10,-6 -26,-2 -46,6 C-42,-8 -46,-16 -58,-26 C-44,-28 -40,-32 -44,-52 C-32,-44 -24,-46 -20,-56 C-14,-70 -8,-80 0,-98 C8,-80 14,-70 20,-56 C24,-46 32,-44 44,-52 C40,-32 44,-28 58,-26 C46,-16 42,-8 46,6 C26,-2 10,-6 0,0 Z';
      const VEIN = 'M0,2 V-82 M0,-10 L-46,-24 M0,-10 L46,-24 M0,-26 L-34,-44 M0,-26 L34,-44 M0,-4 L-36,2 M0,-4 L36,2';
      const LV = [[44, 44, -58, .98], [92, 12, -8, 1], [22, 100, -106, .8]];
      const at = ([x, y, r, s], inner) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${inner}</g>`;
      const leaf = v => at(v, p(LEAF, 'url(#ms20g)', 6, K) + p('M0,0 C10,-6 26,-2 46,6 C42,-8 46,-16 58,-26 C44,-28 40,-32 44,-52 C32,-44 24,-46 20,-56 C14,-70 8,-80 0,-98 Z', GD, 0, 'none', ' opacity=".38"') + ln(VEIN, '#DDF0B0', 3));
      const twig = 'M96,66 C78,52 62,48 44,44 M76,51 C52,58 34,76 22,100 M86,58 C94,44 94,26 92,12';
      // plane-tree seed balls
      const pods = [[88, 88, 13]].map(([x, y, r]) => c(x, y, r, '#B98A3E', 5, K) + range(7, i => c(x + 7 * Math.cos(i * .9), y + 7 * Math.sin(i * .9), 1.7, '#F0D08A'))).join('');
      const J = [452, 372, 41];
      const silhouette = (k, w) => p(DUST, k, w, k) + c(X, C, Q, k, w, k) + c(...J, k, w, k) + LV.map(v => at(v, p(LEAF, k, w / v[3], k))).join('')
        + text(X, 268, 178, k, FC, 'CLASSIC', 520, halo(k, w + 14));
      const rake = range(5, i => ln(`M-70,${428 + i * 21} Q250,${418 + i * 21} 570,${428 + i * 21}`, OD, 2.6, ' opacity=".6"'));
      const gravel = rake + range(70, i => { const x = -20 + (i * 97) % 540, y = 404 + (i * 53) % 116; return `<ellipse cx="${x}" cy="${y}" rx="${2 + i % 4}" ry="${1.5 + i % 3 * .7}" fill="${[OL, OD, '#C98A48'][i % 3]}"/>`; });
      return `<defs><radialGradient id="ms20s" cx=".36" cy=".26" r=".82"><stop offset="0" stop-color="#EAF2F8"/><stop offset=".25" stop-color="#B5C6D4"/><stop offset=".55" stop-color="#7F95A8"/><stop offset=".82" stop-color="#4B6075"/><stop offset="1" stop-color="#26374A"/></radialGradient>
        <linearGradient id="ms20y" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${YL}"/><stop offset=".5" stop-color="${Y}"/><stop offset="1" stop-color="${YD}"/></linearGradient>
        <linearGradient id="ms20g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${GL}"/><stop offset="1" stop-color="${G}"/></linearGradient>
        <linearGradient id="ms20o" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${OL}"/><stop offset=".45" stop-color="${O}"/><stop offset="1" stop-color="#C58747"/></linearGradient>
        <radialGradient id="ms20j" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFF3BF"/><stop offset=".45" stop-color="${Y}"/><stop offset="1" stop-color="#C9760C"/></radialGradient>
        <clipPath id="ms20b"><circle cx="${X}" cy="${C}" r="${Q}"/></clipPath><clipPath id="ms20d"><path d="${DUST}"/></clipPath>
        <path id="ms20a" d="M${X - 152},${C + 6} A152,152 0 0 1 ${X + 152},${C + 6}"/></defs>`
        + `<rect data-edge="" x="-108" y="-122" width="716" height="686" fill="none"/>` + [[K, 52], [W, 34], [K, 14]].map(([k, w]) => silhouette(k, w)).join('')
        + c(X, C, Q, 'url(#ms20s)', 8, K)
        + `<g clip-path="url(#ms20b)">` + p(`M${X - 210},${C + 62} Q${X},${C + 128} ${X + 210},${C + 62} V${C + 220} H${X - 210} Z`, '#1C2C3D', 0, 'none', ' opacity=".62"') + p(`M${X - 210},${C + 92} Q${X},${C + 164} ${X + 210},${C + 92} V${C + 220} H${X - 210} Z`, O, 0, 'none', ' opacity=".62"') + ln(`M${X + 188},${C - 60} A198,198 0 0 1 ${X + 150},${C + 128}`, '#D7E5F0', 5, ' opacity=".7"') + seams
        + ln(`M${X - 172},${C - 84} A192,192 0 0 1 ${X - 70},${C - 178}`, W, 13, ' opacity=".9"') + c(X - 180, C - 58, 6.5, W) + '</g>' + c(X, C, Q, 'none', 8, K)
        + `<text font-family="${FC}" font-size="56" fill="${W}" text-anchor="middle"${halo(K, 15)}><textPath href="#ms20a" startOffset="51%" textLength="286" lengthAdjust="spacingAndGlyphs">WORLD BASEBALL</textPath></text>`
        + ln(twig, K, 13) + ln(twig, '#8A5A2B', 6) + LV.map(leaf).join('') + pods
        + p(DUST, 'url(#ms20o)', 8, K) + `<g clip-path="url(#ms20d)">${gravel}` + p('M70,404 C150,394 350,394 430,404 C390,432 110,432 70,404 Z', '#7A4A22', 0, 'none', ' opacity=".5"') + '</g>' + p(DUST, 'none', 8, K)
        + ln('M-14,470 C-16,456 0,450 12,456 M34,434 C36,422 52,418 62,426 M514,470 C516,456 500,450 488,456 M466,434 C464,422 448,418 438,426', '#FFF0CF', 6)
        + c(...J, 'url(#ms20j)', 8, K) + ln('M426,366 Q452,354 480,366 M424,380 Q452,394 480,378', '#B9690B', 3.2) + ln('M430,354 Q436,344 446,341', W, 6)
        + text(X, 274, 178, K, FC, 'CLASSIC', 520, halo(K, 24)) + text(X, 268, 178, 'url(#ms20y)', FC, 'CLASSIC', 520, halo(K, 14)) + text(X, 268, 178, 'url(#ms20y)', FC, 'CLASSIC', 520)
        + text(X, 504, 88, K, FC, 'MARSEILLE 2020', 440, halo(K, 17)) + text(X, 496, 88, W, FC, 'MARSEILLE 2020', 440, halo(K, 14)) + text(X, 496, 88, W, FC, 'MARSEILLE 2020', 440);
    } };

  return out;
};
