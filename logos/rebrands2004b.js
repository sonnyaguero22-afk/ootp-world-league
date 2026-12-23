// 2004: Curitiba's first logo (the Paraná pine, sprouting from its own seed) and the All-Star Game in Belo Horizonte (a gold pan).
// `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const oval = (x, y, a, b, fill, w = 0, stroke = 'none', extra = '') => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(a)}" ry="${n1(b)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const text = (x, y, size, fill, fam, t, w, extra = '') => `<text x="${n1(x)}" y="${n1(y)}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle" textLength="${w}" lengthAdjust="spacingAndGlyphs"${extra}>${t}</text>`;
  const onPath = (id, size, fill, fam, t, w, extra = '') => `<text font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}><textPath href="#${id}" startOffset="50%" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text>`;
  const mirror = s => `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const both = s => s + mirror(s);
  const P = q => q.map(n1).join(',');
  const rad = a => a * Math.PI / 180;
  const rnd = i => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const bez = (a, b, c, d, t) => [0, 1].map(i => (1 - t) ** 3 * a[i] + 3 * (1 - t) ** 2 * t * b[i] + 3 * (1 - t) * t * t * c[i] + t ** 3 * d[i]);

  // ---------- Curitiba: the Paraná pine, up out of its own seed ----------
  out['curitiba_pinheiros.png'] = { colors: ['#1E5B3A', '#C98A3C', '#F7F1E1'],
    about: "A pinheiro and where it came from. The Paraná pine, the araucária, holds its branches up like the arms of a candlestick, and nothing else on the skyline looks like it. The city's own history traces the name Curitiba to a Guarani phrase for a great many pines, and though scholars argue over the language, most of them agree about the trees. The shield is a pinhão, the seed, with its shell just split. The rim is petit-pavé, the small black and white stones of the city's sidewalks. In the 1920s and 1930s the artists of the Paranista movement, who wanted Paraná to have an art of its own, turned the pinhão into a pattern, and people in Curitiba have been walking on it ever since. The club joins the league in 2004.",
    svg: () => { const G = '#1E5B3A', GL = '#3C8A5C', GH = '#79BB8B', GD = '#0F3A24', K = '#071F13', O = '#C98A3C', OL = '#E6B469', OH = '#F8DCA4', OD = '#8E5620', OX = '#5E3410', C = '#F7F1E1', CS = '#D8CDB2', FN = 'Gill Sans Ultra Bold, Arial Black, sans-serif';
      // the seed: one side as two curves, from the top middle down to the point
      const half = d => { const a = [[250, 262 - d], [350 + d * .5, 256 - d], [478 + d, 282 - d], [470 + d, 384]], b = [[470 + d, 384], [464 + d, 488], [330 + d * .5, 590 + d * .5], [250, 640 + d * 1.35]]; return [...Array.from({ length: 41 }, (_, i) => bez(...a, i / 40)), ...Array.from({ length: 40 }, (_, i) => bez(...b, (i + 1) / 40))]; };
      const loop = d => { const h = half(d); return [...h, ...h.slice(1, -1).reverse().map(([x, y]) => [500 - x, y])]; };
      const pth = q => 'M' + q.map(P).join(' L') + ' Z', SEED = pth(loop(0)), RIM = pth(loop(46));
      // the paving: courses of small stones laid round the seed, with black pinhões set in the white
      const walk = (d, m) => { const q = loop(d); q.push(q[0]); const L = [0]; for (let i = 1; i < q.length; i++) L.push(L[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1])); const T = L[L.length - 1]; let j = 1; return Array.from({ length: m + 1 }, (_, k) => { const s = k / m * T; while (j < L.length - 1 && L[j] < s) j++; const f = (s - L[j - 1]) / (L[j] - L[j - 1] || 1); return [0, 1].map(i => q[j - 1][i] + (q[j][i] - q[j - 1][i]) * f); }); };
      const M = 96, W = [2, 15, 29, 44].map(d => walk(d, M)), jig = (r, k) => { const [x, y] = W[r][k % M]; return r % 3 ? [x + (rnd(r * 97 + k % M) - .5) * 5, y + (rnd(r * 53 + k % M + 9) - .5) * 5] : [x, y]; };
      const dark = (r, k) => { const m = k % 6; return r === 0 ? m === 2 || m === 3 : r === 1 ? m === 2 || m === 3 : m === 2 && false; };
      const stones = [0, 1, 2].map(r => range(M, k => p('M' + [jig(r, k), jig(r, k + 1), jig(r + 1, k + 1), jig(r + 1, k)].map(P).join(' L') + ' Z', dark(r, k) ? GD : rnd(r * 31 + k) > .66 ? CS : C, 2.6, K))).join('');
      // a tuft of needles at the end of a branch: a dome of points, lit from the left
      const tuft = (x, y, r, k) => { const N = 13, sp = (rr, j) => { let d = `M${P([x - rr * .62, y + rr * .32])}`; for (let i = 0; i < N; i++) { const a = 200 + i * 140 / (N - 1), b = a + 70 / (N - 1), R = rr * (1 + .16 * rnd(i + k * 13 + j)); d += ` L${P([x + R * 1.12 * Math.cos(rad(a)), y + R * Math.sin(rad(a))])} L${P([x + rr * .78 * Math.cos(rad(b)), y + rr * .72 * Math.sin(rad(b))])}`; } return d + ` L${P([x + rr * .62, y + rr * .32])} Q${P([x, y + rr * .62])} ${P([x - rr * .62, y + rr * .32])} Z`; };
        return { back: sp(r, 0), art: p(sp(r, 0), G, 9, K) + p(sp(r * .98, 0), G) + `<g transform="translate(${n1(-r * .1)} ${n1(-r * .02)})">${p(sp(r * .72, 3), GL)}</g>` + `<g transform="translate(${n1(-r * .16)} ${n1(-r * .06)})">${p(sp(r * .4, 5), GH)}</g>` + range(5, i => { const a = 215 + i * 28; return ln(`M${P([x + r * .1, y + r * .3])} L${P([x + r * .84 * Math.cos(rad(a)), y + r * .8 * Math.sin(rad(a))])}`, GD, 2.2, ' opacity=".7"'); }) }; };
      // branches on the right: where each leaves the trunk, how it bends, and its tuft
      const T = [[176, 330, 172, 400, 92, 40], [150, 392, 160, 478, 34, 46], [112, 340, 116, 402, -4, 42], [84, 300, 84, 326, -34, 40]], TOP = [250, -46, 40];
      const bow = ([y0, bx, by, x, y]) => `M250,${y0} C${(250 + bx) / 2},${y0 + 6} ${bx + (x - bx) * .7},${by + 4} ${x},${y + 8}`;
      const TR = 'M238,-20 H262 C264,90 266,170 272,220 C280,252 304,268 336,276 L296,288 L276,276 L270,316 L250,288 L230,316 L224,276 L204,288 L164,276 C196,268 220,252 228,220 C234,170 236,90 238,-20 Z';
      const tufts = T.map((t, i) => tuft(t[3], t[4], t[5], i + 1)), top = tuft(...TOP, 7);
      const sil = (c, w) => p(RIM, c, w, c) + both(T.map(t => ln(bow(t), c, w + 14)).join('') + tufts.map(t => p(t.back, c, w, c)).join('')) + p(top.back, c, w, c) + p(TR, c, w, c) + text(250, 432, 92, c, FN, 'PINHEIROS', 520, halo(c, w + 6)) + text(250, 441, 92, c, FN, 'PINHEIROS', 520, halo(c, w + 6));
      const br = T.map(t => ln(bow(t), K, 25)).join('') + T.map(t => ln(bow(t), OD, 14) + ln(bow(t), O, 6, ' transform="translate(0 -3)"')).join('');
      const word = (y, s, w, t, f, d, o) => text(250, y + d, s, K, FN, t, w, halo(K, o)) + text(250, y, s, K, FN, t, w, halo(K, o)) + text(250, y, s, f, FN, t, w);
      return `<defs><linearGradient id="cw4a" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${OL}"/><stop offset=".35" stop-color="${O}"/><stop offset="1" stop-color="${OD}"/></linearGradient><linearGradient id="cw4b" x1="0" y1="0" x2="0" y2="1"><stop offset=".3" stop-color="#FFFFFF"/><stop offset=".62" stop-color="${C}"/><stop offset=".95" stop-color="${OH}"/></linearGradient></defs>`
        + box(-46, -116, 592, 838) + sil(K, 36) + sil(C, 22) + sil(K, 12)
        + p(RIM, C) + stones + p(RIM, 'none', 9, K)
        // the seed's shell, streaked from the shoulders to the point, darker down the right side
        + p(SEED, 'url(#cw4a)', 11, K) + clip('cw4s', SEED, p('M470,250 C420,440 350,560 250,650 L520,650 V250 Z', OX, 0, 'none', ' opacity=".35"')
          + range(11, i => { const x = 60 + i * 38, w = 5 + 4 * rnd(i + 3); return p(`M${x},${300 - rnd(i) * 30} C${x + (250 - x) * .12},430 ${x + (250 - x) * .5},540 250,640 C${x + (250 - x) * .5 + w},530 ${x + (250 - x) * .12 + w * 1.7},430 ${x + w},${300 - rnd(i) * 30} Z`, i < 4 ? OH : OX, 0, 'none', ` opacity="${i < 4 ? .5 : .32}"`); })
          + p('M52,330 C60,300 110,284 160,280 C110,300 84,330 78,392 C74,420 60,430 52,400 Z', OH, 0, 'none', ' opacity=".8"')
          // the split, with the pale kernel inside
          + p('M128,240 L166,292 L196,284 L216,318 L236,300 L250,334 L264,300 L284,318 L304,284 L334,292 L372,240 Z', C, 9, K) + p('M150,250 H350 L330,278 L302,270 L250,296 L198,270 L170,278 Z', CS))
        + p(SEED, 'none', 9, K)
        + both(br) + p(TR, O, 10, K) + clip('cw4t', TR, p('M254,-20 H300 L340,290 H270 Z', OD) + p('M238,-20 H244 L240,200 L222,262 L180,276 L228,220 Z', OL) + range(12, i => ln(`M${232 - i * .3},${6 + i * 19} q18,7 ${38 + i * .5},-2`, OX, 3)))
        + p(TR, 'none', 5, K) + both([0, 2, 3, 1].map(i => tufts[i].art).join('')) + top.art
        + word(432, 92, 520, 'PINHEIROS', 'url(#cw4b)', 9, 20) + word(492, 42, 262, 'CURITIBA', OH, 4, 13) + word(548, 36, 116, '2004', C, 4, 12); } };

  // ---------- 2004 All-Star Game, Belo Horizonte: a gold pan ----------
  out['allstar_2004.png'] = { colors: ['#7A3E1D', '#E9B53A', '#2C8C94', '#F6E7C4'],
    about: "Belo Horizonte hosts the 2004 All-Star Game, the Jogo das Estrelas, and this is how you find a star in Minas Gerais, whose name means General Mines. A bateia is a wide wooden pan, shallow and pointed at the bottom. Fill it with gravel from the river, keep it turning, and the water carries the stones and the sand over the lip. What is heavy stays in the point. Historians hold that Africans brought the bateia to the mines, where enslaved men and women did the washing in the gold rush of the 1700s. The gold that paid for the churches of the old mining towns passed through their hands.",
    svg: () => { const K = '#1C0D06', B = '#8A4A22', BL = '#B56E36', BH = '#DDA062', BD = '#5C2C12', BX = '#3B1A0A', Y = '#E9B53A', YL = '#F9D978', YH = '#FFF3C4', YD = '#A96E12', T = '#2C8C94', TL = '#5FBFC2', TH = '#C9F0EC', TD = '#165A66', TX = '#0C3A45', C = '#F6E7C4', FN = 'Bernard MT Condensed, Rockwell Extra Bold, serif';
      const cx = 250, cy = 190, E = (a, b, dy = 0) => `M${cx - a},${cy + dy} A${a},${b} 0 1 1 ${cx + a},${cy + dy} A${a},${b} 0 1 1 ${cx - a},${cy + dy} Z`;
      const HULL = 'M-34,196 C-32,362 96,512 212,572 Q250,590 288,572 C404,512 532,362 534,196 Z', OUT = E(284, 178), IN = E(250, 148), WAT = E(222, 124, 8);
      const SPILL = 'M404,284 C430,276 456,254 464,228 C494,244 518,300 512,352 C510,384 520,404 514,432 C508,454 486,452 482,430 C478,404 470,392 462,372 C456,398 436,396 434,374 C432,346 424,306 404,284 Z', DR = [[478, 484, 13], [508, 500, 9], [446, 420, 9]];
      const drop = (x, y, r) => `M${x},${y - r * 1.9} C${x + r * .5},${y - r} ${x + r},${y - r * .4} ${x + r},${y + r * .1} A${r},${r} 0 1 1 ${x - r},${y + r * .1} C${x - r},${y - r * .4} ${x - r * .5},${y - r} ${x},${y - r * 1.9} Z`;
      const sil = (c, w) => p(HULL, c, w, c) + p(OUT, c, w, c) + p(SPILL, c, w, c) + DR.map(d => p(drop(...d), c, w, c)).join('');
      // the water turning: arms of a spiral, flattened with the pan
      const sp = (a0, r, w) => { const L = [], R = []; for (let i = 0; i <= 26; i++) { const t = i / 26, a = rad(a0 + t * 170), q = r * (1 - t * .62), h = w * Math.sin(Math.PI * Math.min(1, t * 1.02)) ** .8; L.push([cx + (q + h) * Math.cos(a), cy + 8 + (q + h) * .56 * Math.sin(a)]); R.push([cx + (q - h) * Math.cos(a), cy + 8 + (q - h) * .56 * Math.sin(a)]); } return 'M' + [...L, ...R.reverse()].map(P).join(' L') + ' Z'; };
      // the star, lying in the bottom of the pan
      const st = (R, k = 1) => Array.from({ length: 10 }, (_, i) => { const a = rad(-90 + i * 36), r = i % 2 ? R * .45 : R; return [cx + r * 1.12 * Math.cos(a) * k, cy + 14 + r * .8 * Math.sin(a) * k]; }), ST = st(118), mid = [cx, cy + 14];
      const star = p('M' + ST.map(P).join(' L') + ' Z', K, 26, K) + `<g transform="translate(0 9)">${p('M' + ST.map(P).join(' L') + ' Z', YD, 10, YD)}</g>`
        + ST.map((q, i) => p(`M${P(mid)} L${P(q)} L${P(ST[(i + 1) % 10])} Z`, [YH, Y, YL, YD, Y, '#C98E22', YL, Y, YH, Y][i] , 1.5, [YH, Y, YL, YD, Y, '#C98E22', YL, Y, YH, Y][i])).join('')
        // hammered like a nugget
        + range(34, i => { const j = i % 10, a = rnd(i + 2) * .8 + .1, b = rnd(i + 51) * (1 - a) * .8, q = [0, 1].map(k => mid[k] + (ST[j][k] - mid[k]) * a + (ST[(j + 1) % 10][k] - mid[k]) * b); return oval(q[0], q[1], 4 + 3 * rnd(i), 2.6 + 1.6 * rnd(i + 7), i % 2 ? YH : YD, 0, 'none', ' opacity=".55"'); });
      const grit = range(46, i => { const a = rad(i * 137.5), r = 126 + 84 * rnd(i + 5), x = cx + r * Math.cos(a), y = cy + 8 + r * .56 * Math.sin(a), s = 3 + 3.4 * rnd(i + 80); return i % 3 ? oval(x, y, s, s * .7, TX) : p(`M${n1(x - s * 1.5)},${n1(y)} l${n1(s)},${n1(-s * 1.1)} l${n1(s * 1.6)},${n1(s * .4)} l${n1(-s * .3)},${n1(s * 1.2)} l${n1(-s * 1.5)},${n1(s * .3)} Z`, YL, 3.5, K); });
      const tp = (id, s, w, t, f, dy, o) => `<g transform="translate(0 ${dy})">${onPath(id, s, f, FN, t, w, o ? halo(K, o) : '')}</g>`;
      return `<defs><linearGradient id="bh4a" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${BL}"/><stop offset=".4" stop-color="${B}"/><stop offset="1" stop-color="${BD}"/></linearGradient><linearGradient id="bh4b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${BH}"/><stop offset=".5" stop-color="${BL}"/><stop offset="1" stop-color="${B}"/></linearGradient><linearGradient id="bh4c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${BX}"/><stop offset="1" stop-color="${BL}"/></linearGradient>`
        + '<path id="bh4t" d="M-46,238 A298,254 0 0 0 546,238"/><path id="bh4u" d="M-20,434 A330,204 0 0 0 520,434"/></defs>'
        + box(-58, -12, 616, 620) + sil(K, 42) + sil('#FFFDF4', 27) + sil(K, 12)
        + p(HULL, 'url(#bh4a)', 11, K) + clip('bh4h', HULL, range(15, i => { const s = 1 - i * .062, y = 214 + i * 22; return ln(`M${250 - 290 * s},${y} Q250,${y + 205 * s} ${250 + 290 * s},${y}`, i % 3 ? BD : BH, i % 3 ? 3 : 2.5, ' opacity=".5"'); })
          + p('M-34,196 C-32,362 96,512 212,572 L236,572 C130,510 14,372 4,250 Z', BH, 0, 'none', ' opacity=".45"') + p('M534,196 C532,362 404,512 288,572 L262,578 C376,500 474,372 488,260 Z', BX, 0, 'none', ' opacity=".5"')
          + `<g transform="translate(0 16)">${p(OUT, BX, 0, 'none', ' opacity=".55"')}</g>`) + p(HULL, 'none', 11, K)
        // the rim and the inside of the bowl
        + p(OUT, 'url(#bh4b)', 11, K) + ln(E(272, 168), BH, 4, ' opacity=".8"') + ln(E(260, 157), BD, 3, ' opacity=".7"')
        + p(IN, 'url(#bh4c)', 9, K) + clip('bh4i', IN, [236, 229].map(a => ln(E(a, a * .575, 4), BD, 3)).join('')
          + p(WAT, T, 7, K)) + clip('bh4w', WAT, p(E(150, 84, 8), TD) + [0, 72, 144, 216, 288].map(a => p(sp(a, 226, 15), TL)).join('') + [30, 102, 174, 246, 318].map(a => p(sp(a, 218, 6), TH)).join('') + grit) + p(WAT, 'none', 5, K)
        + star
        // over the lip
        + p(SPILL, T, 10, K) + clip('bh4p', SPILL, p('M400,282 C440,300 454,330 450,390 L424,390 Z', TL) + ln('M456,262 C490,300 486,360 498,424', TH, 9) + ln('M434,284 C458,310 456,340 456,366', TH, 6)) + ln('M416,276 C434,268 448,254 457,240', T, 15) + ln('M428,276 L418,262 M454,260 L442,240', TH, 6) + DR.map(([x, y, r]) => p(drop(x, y, r), TL, 7, K) + oval(x - r * .3, y, r * .28, r * .4, '#FFFFFF')).join('')
        + tp('bh4t', 84, 456, 'JOGO DAS ESTRELAS', K, 6, 18) + tp('bh4t', 84, 456, 'JOGO DAS ESTRELAS', K, 0, 18) + tp('bh4t', 84, 456, 'JOGO DAS ESTRELAS', YL, 0) + tp('bh4u', 42, 288, 'BELO HORIZONTE 2004', K, 3, 11) + tp('bh4u', 42, 288, 'BELO HORIZONTE 2004', C, 0); } };
  return out;
};
