// The World Baseball Classic of 2024 in Chennai. `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const c = (x, y, r, fill, w = 0, k = 'none', extra = '') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${k}" stroke-width="${w}"${extra}/>`;
  const el = (x, y, rx, ry, fill, w = 0, k = 'none', extra = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${k}" stroke-width="${w}"${extra}/>`;
  const halo = (k, w) => ` stroke="${k}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const text = (x, y, size, fill, fam, t, w, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle" textLength="${w}" lengthAdjust="spacingAndGlyphs"${extra}>${t}</text>`;

  // ---------- Chennai: filter coffee ----------
  out['classic_2024.png'] = { colors: ['#A3154F', '#E2A93B', '#FFF8EA', '#2A0B14'],
    about: "Chennai holds the Classic in 2024, the first one in India. It won the vote in 2018 in a single round, with 44 of the 84 votes against Addis Ababa, Pyongyang and Abidjan. The mark is what the city drinks: filter coffee, strong coffee dripped through a metal filter and mixed with hot milk and sugar. It comes in a small metal tumbler standing in a wide bowl, the davara, and is poured from one to the other and back to cool it and raise the froth. The set is brass here, as it used to be before steel took over. This cup was poured with great care, because a baseball has risen out of the froth. The band on the tumbler has the row of pointed teeth, the temple border, woven into the edges of Tamil Nadu's silk saris, and the city's name is at the foot in Tamil, சென்னை.",
    svg: () => {
      const K = '#2A0B14', W = '#FFFFFF', M = '#A3154F', ML = '#D13A78', MD = '#6B0A32', Y = '#E2A93B', YL = '#FFDF8E', YH = '#FFF6D2', YD = '#9A6114', C = '#FFF8EA', CD = '#E9CFA6', B = '#7A4320', R = '#D22B2B';
      const FC = 'Berlin Sans FB Demi, Berlin Sans FB', FW = ' font-weight="700"';
      const X = 250, BY = 126, BR = 158, RY = 214;
      const TUM = 'M74,214 L112,470 H388 L426,214 Z', BOWL = 'M-26,416 C-20,500 50,560 130,574 H370 C450,560 520,500 526,416 Z', FOOT = 'M128,566 H372 L386,622 H114 Z';
      const LIP = [X, RY, 190, 30], BL = [X, 416, 290, 32];
      // froth spilling at the rim
      const FR = [[104, 200, 28], [140, 192, 34], [186, 204, 32], [232, 210, 30], [278, 208, 32], [322, 202, 33], [364, 192, 33], [398, 202, 26]];
      const all = (k, w) => c(X, BY, BR, k, w, k) + FR.map(([x, y, r]) => c(x, y, r, k, w, k)).join('') + p(TUM, k, w, k) + el(...LIP, k, w, k) + p(BOWL, k, w, k) + el(...BL, k, w, k) + p(FOOT, k, w, k);
      // seams, left and right, with stitches square to them
      const seam = s => { const cx = X + s * 214, r = 142, pt = (a, q) => [cx - s * q * Math.cos(a), BY + q * Math.sin(a)];
        return ln(`M${pt(-1.1, r).map(n1)} A${r},${r} 0 0 ${s > 0 ? 0 : 1} ${pt(1.1, r).map(n1)}`, R, 5)
          + range(9, i => { const a = -.62 + i * .17, q = pt(a, r); return [-1, 1].map(z => { const e = pt(a - .09, r + z * 17); return ln(`M${q.map(n1)} L${e.map(n1)}`, R, 7); }).join(''); }); };
      const bub = [[150, 172, 7], [168, 182, 4.5], [214, 186, 6], [262, 190, 8], [300, 184, 5], [340, 178, 7], [376, 180, 5], [120, 186, 5], [240, 200, 4]].map(([x, y, r]) => c(x, y, r, '#F6DDB4', 2.6, '#9A6232')).join('');
      const metal = (id, a = 0) => `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0">${[[0, YD], [.09, Y], [.2, YH], [.3, YL], [.55, Y], [.8, '#B97A20'], [.92, YL], [1, YD]].map(([o, f]) => `<stop offset="${o}" stop-color="${f}"/>`).join('')}</linearGradient>`;
      // coffee that has run over the rim
      const DRIP = ['M112,204 C112,220 110,244 111,262 C112,280 137,280 138,264 C139,248 138,226 142,210 Z', 'M352,208 C358,226 360,256 361,284 C362,304 388,302 388,284 C388,254 388,226 392,202 Z'];
      const BAND = 'M80,254 Q250,292 420,254 L397,408 Q250,440 103,408 Z';
      const teeth = range(17, i => { const x = 78 + i * 21, t = (x + 10 - 250) / 170, y = 273 - 19 * t * t; return p(`M${x},${n1(y - 8)} L${n1(x + 10.5)},${n1(y + 22)} L${x + 21},${n1(y - 8)} Z`, YL); });
      return `<defs>${metal('ch24a')}${metal('ch24b')}<linearGradient id="ch24m" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${MD}"/><stop offset=".25" stop-color="${ML}"/><stop offset=".55" stop-color="${M}"/><stop offset="1" stop-color="${MD}"/></linearGradient>
        <radialGradient id="ch24f" cx=".38" cy=".25" r=".85"><stop offset="0" stop-color="${W}"/><stop offset=".55" stop-color="${C}"/><stop offset="1" stop-color="${CD}"/></radialGradient>
        <radialGradient id="ch24g" cx=".4" cy=".25" r=".8"><stop offset="0" stop-color="#F8E3C0"/><stop offset=".5" stop-color="#DDAA6C"/><stop offset="1" stop-color="#A9693A"/></radialGradient>
        <linearGradient id="ch24y" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${YH}"/><stop offset=".5" stop-color="${YL}"/><stop offset="1" stop-color="${Y}"/></linearGradient>
        <linearGradient id="ch24h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DDAA6C"/><stop offset="1" stop-color="#7A4320"/></linearGradient><clipPath id="ch24c"><circle cx="${X}" cy="${BY}" r="${BR}"/></clipPath><clipPath id="ch24t"><path d="${TUM}"/></clipPath><clipPath id="ch24d"><path d="${BAND}"/></clipPath><clipPath id="ch24e"><path d="${BOWL}"/></clipPath>
        <path id="ch24p" d="M88,330 Q250,362 412,330"/><path id="ch24q" d="M92,398 Q250,430 408,398"/></defs>`
        + `<rect data-edge="" x="-64" y="-56" width="628" height="704" fill="none"/>` + [[K, 50], [W, 34], [K, 14]].map(([k, w]) => all(k, w)).join('')
        // the davara behind the tumbler
        + el(...BL, YD, 9, K) + el(X, 418, 272, 24, '#6E420C')
        // the froth
        + c(X, BY, BR, 'url(#ch24f)', 9, K) + `<g clip-path="url(#ch24c)">${seam(-1)}${seam(1)}</g>` + ln('M107,128 C108,100 118,76 134,58', W, 10)
        // the tumbler
        + p(TUM, 'url(#ch24a)', 9, K) + el(...LIP, 'url(#ch24b)', 9, K) + el(X, 211, 172, 21, B, 5, K)
        + FR.map(([x, y, r]) => c(x, y, r, K, 9, K)).join('') + FR.map(([x, y, r]) => c(x, y, r, 'url(#ch24g)')).join('') + bub
        + ln('M60,214 A190,30 0 0 0 440,214', K, 34) + ln('M60,214 A190,30 0 0 0 440,214', 'url(#ch24a)', 18) + ln('M66,210 A190,28 0 0 0 434,210', YH, 4)
        + p(BAND, 'url(#ch24m)', 7, K) + `<g clip-path="url(#ch24d)">${teeth}</g>` + ln('M80,254 Q250,292 420,254', K, 7)
        + DRIP.map(d => p(d, 'url(#ch24h)', 8, K)).join('') + p('M110,196 L111,216 H140 L144,196 Z M352,198 L359,218 H387 L392,196 Z', '#DDAA6C') + ln('M122,222 V262 M372,222 V282', '#F8E3C0', 5)
        + `<text font-family="${FC}" font-size="38" fill="${W}" text-anchor="middle"${FW}${halo(K, 9)}><textPath href="#ch24p" startOffset="50%" textLength="262" lengthAdjust="spacingAndGlyphs">WORLD BASEBALL</textPath></text>`
        + `<text font-family="${FC}" font-size="82" fill="url(#ch24y)" text-anchor="middle"${FW}${halo(K, 13)}><textPath href="#ch24q" startOffset="50%" textLength="272" lengthAdjust="spacingAndGlyphs">CLASSIC</textPath></text>`
        // the front of the davara
        + p('M-40,416 A290,32 0 0 0 540,416 C526,500 450,560 370,574 H130 C50,560 -26,500 -40,416 Z', 'url(#ch24a)', 9, K) + ln('M-26,434 C60,462 440,462 526,434', K, 5) + ln('M-24,428 C62,455 438,455 524,428', YH, 5)
        + p(FOOT, 'url(#ch24m)', 9, K) + ln('M136,576 H364', YL, 4)
        + text(X, 541, 74, K, FC, 'CHENNAI 2024', 424, FW + halo(K, 20)) + text(X, 536, 74, W, FC, 'CHENNAI 2024', 424, FW + halo(K, 15))
        + `<text x="${X}" y="612" font-family="Nirmala UI" font-weight="700" font-size="34" fill="${YL}" text-anchor="middle">சென்னை</text>`;
    } };

  return out;
};
