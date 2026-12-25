// The World Baseball Classic of 2012 in São Paulo. `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const mir = d => `<g transform="translate(500 0) scale(-1 1)">${d}</g>`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const onPath = (id, size, fill, fam, t, w, extra = '') => `<text font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}><textPath href="#${id}" startOffset="50%" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text>`;
  const words = (id, size, fam, t, w, fill, K, o, drop) => { const f = (c, e = '', dy = 0) => `<g transform="translate(0 ${dy})">${onPath(id, size, c, fam, t, w, e)}</g>`;
    return f(K, halo(K, o + 4), drop) + f(K, halo(K, o)) + f(fill); };
  const track = (id, d) => `<path id="${id}" d="${d}" fill="none"/>`;

  // ---------- São Paulo: the Ponte Estaiada ----------
  out['classic_2012.png'] = { colors: ['#0B7A4B', '#FFC91F', '#F26A2E', '#2B1B5A'],
    about: "São Paulo holds the Classic in March 2012, the vote won in 2006 by 41 to 38 over Toronto, which had led the first two rounds. The mark is the Octávio Frias de Oliveira Bridge over the Pinheiros River, which the city calls the Ponte Estaiada, the cable-stayed bridge. It opened in May 2008, with one concrete tower 138 meters high in the shape of an X. From it 144 cables in yellow sleeves hold up two roads that curve in opposite directions, one above the other. Two curves bending away from each other are also the seams of a baseball, so here the two roads carry red stitches, with the name between them, and the ball is as green as the flag of Brazil. The lights in the skyline behind the cables are the towers along the river.",
    svg: () => {
      const K = '#120B2E', W = '#FFFFFF', Y = '#FFC91F', YL = '#FFE98A', YD = '#E08A00', G = '#0B7A4B', GL = '#16A566', GD = '#054A30', C = '#ECE7F2', CM = '#B9B0CC', CD = '#7D7299', R = '#D8232F', FN = "Berlin Sans FB Demi, Berlin Sans FB";
      // tower: each leg runs straight from a top corner to the opposite foot; the arms lean apart above the crossing
      const LEG = 'M116,-66 L156,-66 L446,650 L378,650 Z';
      const FAN = 'M128,-60 L-56,330 V400 H250 V240 Z';
      // the ball between the two roads: the upper road sags, the lower one arches
      const PL = 'M-66,318 Q250,398 566,318 V606 Q250,540 -66,606 Z';
      const TAB = 'M96,570 H404 L388,672 H112 Z';
      const shape = (k, w) => [FAN, LEG].map(d => p(d, k, w, k) + mir(p(d, k, w, k))).join('') + p(PL, k, w, k) + p(TAB, k, w, k);
      const sky = [[-60, 40, 40], [-20, 34, 66], [14, 42, 48], [56, 34, 92], [90, 44, 62], [134, 34, 108], [168, 50, 74]];
      const tower = ([x, w, h], i) => p(`M${x},400 V${376 - h} H${x + w} V400 Z`, i % 2 ? '#2B1B5A' : '#3A2470') + range(Math.floor(h / 16), r => range(Math.floor(w / 11), c => (r * 3 + c * 5 + i) % 4 ? '' : p(`M${x + 5 + c * 11},${384 - h + r * 16} h5 v7 h-5 Z`, YL)));
      const stay = i => { const t = i / 8, a = [136 + 100 * t, -44 + 240 * t], b = [-44 + 226 * t, 332 + 24 * t]; return [a, b]; };
      const stays = range(9, i => { const [a, b] = stay(i); const d = `M${n1(a[0])},${n1(a[1])} L${n1(b[0])},${n1(b[1])}`; return ln(d, K, 15) + ln(d, Y, 8) + ln(`M${n1(a[0] - 1.5)},${n1(a[1])} L${n1(b[0] - 1.5)},${n1(b[1])}`, YL, 2); });
      const fan = id => clip(id, FAN, p('M-70,-80 H260 V410 H-70 Z', 'url(#sp12s)') + sky.map(tower).join('') + stays) + p(FAN, 'none', 9, K);
      const leg = id => p(LEG, K, 14, K) + p(LEG, 'url(#sp12c)') + clip(id, LEG, p('M116,-66 L130,-66 L402,650 L378,650 Z', CD) + ln('M148,-66 L434,650', W, 5) + range(9, i => ln(`M${100 + i * 40},${-8 + i * 84} h70`, CM, 3)));
      // a road seen as a seam: white, with red V stitches along it
      const road = (y0, y1, s) => { const d = `M-66,${y0} Q250,${y1} 566,${y0}`; return ln(d, K, 40) + ln(d, C, 28) + ln(d, W, 18) + range(27, i => { const t = (i + .5) / 27, x = -66 + 632 * t, y = (1 - t) ** 2 * y0 + 2 * t * (1 - t) * y1 + t * t * y0, a = Math.atan2(2 * (1 - 2 * t) * (y1 - y0), 632) * 180 / Math.PI, q = x < 250 ? 1 : -1; return `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(a)})">${ln(`M${-5 * q},-8 L${4 * q},0 L${-5 * q},8`, R, 4.6)}</g>`; }); };
      return `<defs>${lin('sp12s', [[0, '#2B1B5A'], [.4, '#7A2A6E'], [.68, '#F26A2E'], [.85, '#FFB03A']])}${lin('sp12c', [[0, W], [.4, C], [1, CM]])}${lin('sp12g', [[0, GL], [.5, G], [1, GD]])}${lin('sp12y', [[0, YL], [.5, Y], [1, YD]])}${track('sp12w', 'M-40,404 Q250,464 540,404')}${track('sp12l', 'M-60,546 Q250,518 560,546')}${track('sp12t', 'M60,652 H440')}${track('sp12m', 'M100,651 H400')}</defs>`
        + box(-94, -94, 688, 790) + shape(K, 52) + shape(W, 34) + shape(K, 14)
        + fan('sp12a') + mir(fan('sp12b')) + leg('sp12d') + mir(leg('sp12e'))
        + p(TAB, K, 14, K) + p(TAB, 'url(#sp12s)')
        + p(PL, 'url(#sp12g)', 0) + road(318, 398) + road(606, 540)
        + words('sp12w', 58, FN, 'WORLD BASEBALL', 500, W, K, 14, 4) + words('sp12l', 126, FN, 'CLASSIC', 480, 'url(#sp12y)', K, 16, 5)
        + words('sp12t', 42, FN, 'SÃO PAULO 2012', 258, W, K, 8, 2);
    } };

  return out;
};
