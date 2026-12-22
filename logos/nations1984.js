// Five national crests due before the 1984 World Baseball Classic (CLASSIC.md, data/classic-crests.json): Chinese Taipei, Spain,
// Australia, North Korea and Indonesia, each the crest of a baseball team built on its country's own emblem. `data-edge` marks
// the outline the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const ln = (d, c, w) => p(d, 'none', w, c);
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const el = (x, y, rx, ry, fill, w = 0, stroke = 'none') => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const at = (x, y, a, s, inner) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${s})">${inner}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const polar = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)];
  const word = (x, y, size, fill, fam, t, w, sc = 'none', sw = 0) => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" font-weight="bold" fill="${fill}" stroke="${sc}" stroke-width="${sw}" paint-order="stroke" stroke-linejoin="round" text-anchor="middle"${w ? ` textLength="${w}" lengthAdjust="spacingAndGlyphs"` : ''}>${t}</text>`;
  const both = s => s + `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  // A cubic curve: the point at t and its direction; `off` steps along and across it.
  const cubic = ([a, b, c, d], t) => { const u = 1 - t, f = i => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i], g = i => 3 * u * u * (b[i] - a[i]) + 6 * u * t * (c[i] - b[i]) + 3 * t * t * (d[i] - c[i]), l = Math.hypot(g(0), g(1)); return [f(0), f(1), g(0) / l, g(1) / l]; };
  const off = ([x, y, tx, ty], a, c) => `${n1(x + tx * a - ty * c)},${n1(y + ty * a + tx * c)}`;
  const seam = (c, n, col, w, len, back = 7) => ln(`M${c[0]} C${c[1]} ${c[2]} ${c[3]}`, col, w * .7) + ln(range(n, i => { const q = cubic(c, (i + .5) / n); return `M${off(q, -back, len)} L${off(q, back * .5, 0)} L${off(q, -back, -len)} `; }), col, w);

  // ---------- Chinese Taipei: the stitched blossom ----------
  out['wbc_tpe_1981.png'] = { colors: ['#0B2A8C', '#D9142B', '#FFFFFF'],
    about: 'From 1979 the Olympic movement no longer let Taiwan\'s teams play as the Republic of China or under its flag. An agreement signed in Lausanne on March 23, 1981 gave them the name Chinese Taipei and a flag of their own: a plum blossom, the national flower, edged in red, white and blue, with the white sun on blue and the Olympic rings inside. This crest is that blossom as a ball club would sew it. The five petals are white leather with red stitches along the edge, the sun of twelve rays sits among the stamens, and the branch behind is a bat. The rings belong to the Olympics, so they are left out. The Chinese name below, 中華台北, is Taiwan\'s own wording; the two sides\' Olympic committees settled in 1989 that it would stand. Taiwan was still under the martial law of 1949, which ended only in 1987.',
    svg: () => { const B = '#0B2A8C', Bd = '#061650', Bl = '#4A6BD6', R = '#D9142B', Rd = '#8E0A1C', W = '#FFFFFF', S = '#D5DDF2', Sd = '#A9B6DC', Y = '#F7C332', Yd = '#B47A12', T = '#8A5230', Td = '#4E2A16', Tl = '#C48A58', K = '#050C2C', cx = 250, cy = 190;
      const PET = 'M0,-26 C-34,-52 -86,-84 -84,-134 C-82,-172 -42,-190 0,-176 C42,-190 82,-172 84,-134 C86,-84 34,-52 0,-26 Z';
      const petals = g => range(5, i => at(cx, cy, i * 72, 1, g(i)));
      const F = 'Arial Black, DejaVu Sans, sans-serif', PLATE = 'M10,366 Q250,336 490,366 L478,450 H366 L352,500 H148 L134,450 H22 Z';
      const BAT = 'M-9,-232 C-10,-120 -25,-60 -28,40 V226 Q-26,254 0,254 Q26,254 28,226 V40 C25,-60 10,-120 9,-232 L18,-240 V-254 H-18 V-240 Z';
      const bat = s => at(cx, cy + 4, 58, 1, s);
      const sil = (c, w) => petals(() => p(PET, c, w, c)) + bat(p(BAT, c, w, c)) + p(PLATE, c, w, c);
      const st = [[-6, -48], [-50, -78], [-74, -112], [-66, -138]], st2 = [[-66, -138], [-58, -164], [-30, -170], [0, -158]];
      const half = seam(st, 5, R, 5, 8, 6) + seam(st2, 5, R, 5, 8, 6);
      return box(-14, -14, 528, 537) + sil(K, 44) + sil(W, 30) + sil(K, 16)
        // the branch
        + bat(p(BAT, T, 9, K) + `<clipPath id="tp81b"><path d="${BAT}"/></clipPath><g clip-path="url(#tp81b)">` + p('M-40,-260 H-5 C-6,-100 -14,-40 -14,260 H-40 Z', Tl) + p('M10,-260 H40 V260 H12 C16,60 10,-60 4,-160 Z', Td) + '</g>' + ln('M0,196 C-6,204 -6,220 2,226 M4,176 V200', Td, 5))
        // petals, each edged in red, white and blue
        + petals(() => p(PET, B, 20, K)) + petals(() => p(PET, B, 9, B))
        + petals(() => `<g transform="translate(0 -9) scale(.93)">${p(PET, W, 15, R)}</g>`)
        + petals(i => { const D = 'M0,-34 C-32,-60 -80,-90 -78,-136 C-76,-166 -40,-180 0,-166 C40,-180 76,-166 78,-136 C80,-90 32,-60 0,-34 Z'; return clip('tp81p' + i, D, p('M0,-20 L-90,-100 L-60,-60 Z', S) + p('M0,-20 C22,-80 74,-90 60,-176 L110,-150 L60,-30 Z', S) + p('M0,-20 C-26,-60 -30,-84 -20,-104 C-10,-88 10,-88 20,-104 C30,-84 26,-60 0,-20 Z', Sd)) + half + `<g transform="scale(-1 1)">${half}</g>`; })
        // stamens
        + range(15, i => { const a = i * 24 - 90, r = i % 3 ? 74 : 88; const [x, y] = polar(cx, cy, r, a); return ln(`M${cx},${cy} L${n1(x)},${n1(y)}`, K, 9) + dot(x, y, 10, Y, 4.5, K); }) + range(15, i => { const a = i * 24 - 90, r = i % 3 ? 74 : 88; const [x, y] = polar(cx, cy, r, a); return ln(`M${cx},${cy} L${polar(cx, cy, r - 10, a).map(n1)}`, Y, 4) + dot(x - 2.5, y - 2.5, 3, W); })
        // the sun of twelve rays
        + dot(cx, cy, 46, B, 7, K) + range(12, i => p('M' + polar(cx, cy, 38, i * 30 - 90).map(n1) + ' L' + polar(cx, cy, 22, i * 30 - 80).map(n1) + ' L' + polar(cx, cy, 22, i * 30 - 100).map(n1) + ' Z', W)) + dot(cx, cy, 19, W)
        // the name
        + p(PLATE, B, 9, K) + clip('tp81n', PLATE, p('M0,374 Q250,344 500,374 V340 H0 Z', Bl) + p('M0,441 H500 V466 H0 Z', Bd) + p('M120,452 H380 V516 H120 Z', R) + p('M120,487 H380 V516 H120 Z', Rd)) + ln('M140,452 H360', K, 7)
        + word(250, 426, 56, W, F, 'CHINESE TAIPEI', 434, K, 12)
        + word(250, 491, 38, W, 'Microsoft JhengHei, WenQuanYi Zen Hei, sans-serif', '中華台北', 172); } };

  // ---------- Spain: the pillars of Hercules ----------
  out['wbc_esp_1981.png'] = { colors: ['#C1121F', '#F6BD16'],
    about: 'Franco died in 1975, and a democratic constitution was approved in December 1978, but his eagle stayed on the arms until a law of October 5, 1981 replaced it. The new arms are the crest: the castle of Castile, the lion of León, the bars of Aragon, the chains of Navarre and the pomegranate of Granada, with the Bourbon lily in the middle and the royal crown on top. The two silver pillars are those of Hercules, the old gates of the Mediterranean at Gibraltar, with the motto Plus Ultra, further beyond. Here they are bats, standing barrel up. The arms are simplified: the middle shield has one lily instead of three, and the pillars wear the same crown, where the law gives one an imperial crown and the other a royal one.',
    svg: () => { const R = '#C1121F', Rd = '#7C0A14', Rl = '#EE4B4B', Y = '#F6BD16', Yl = '#FFE48A', Yd = '#B9780A', W = '#FFFFFF', S = '#E9E4D8', Sd = '#B4AC9A', B = '#1C4F9C', Bl = '#8DB8EA', P = '#8A2F6B', K = '#1F0608';
      const SH = 'M146,132 H354 V286 C354,346 306,376 250,396 C194,376 146,346 146,286 Z';
      const BAT = 'M75,134 Q75,112 97,112 Q119,112 119,134 V236 C119,290 107,320 106,372 H88 C87,320 75,290 75,236 Z';
      const BASE = 'M70,372 H124 V390 H132 V412 H62 V390 H70 Z';
      const CR = 'M176,116 L160,62 C158,36 190,28 206,42 C214,22 238,16 250,26 C262,16 286,22 294,42 C310,28 342,36 340,62 L324,116 Q250,132 176,116 Z';
      const SC = 'M66,96 L58,66 C64,58 78,60 82,66 C86,54 108,54 112,66 C116,60 130,58 136,66 L128,96 Z';
      const PLATE = 'M20,398 Q250,372 480,398 L496,482 Q250,456 4,482 Z';
      const R1 = 'M56,168 C76,196 118,204 140,186 L142,226 C118,244 74,234 54,208 Z', R2 = 'M66,262 C82,290 110,296 128,282 L128,318 C108,332 80,324 68,300 Z';
      const F = 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif';
      const sil = (c, w) => [SH, CR, PLATE].map(d => p(d, c, w, c)).join('') + both([BAT, BASE, SC, R1, R2].map(d => p(d, c, w, c)).join('')) + `<rect x="100" y="180" width="300" height="220" fill="${c}"/>` + p('M240,14 H260 V-6 H240 Z', c, w, c);
      // charges
      const castle = p('M172,214 V166 H182 V176 H188 V150 H196 V158 H202 V150 H210 V176 H216 V166 H226 V214 Z', Y, 5, K) + p('M191,214 V198 Q199,186 207,198 V214 Z', B, 4, K) + p('M176,184 h8 v9 h-8 Z M214,184 h8 v9 h-8 Z', B) + p('M194,164 h10 v9 h-10 Z', B) + ln('M174,178 H224', Yl, 3);
      const limb = [['M300,188 C288,184 276,184 266,178', 11], ['M302,198 C290,200 280,204 270,200', 11], ['M314,206 C300,208 296,214 294,224 L280,226', 12], ['M322,202 C330,210 326,218 322,226 L308,227', 13], ['M326,206 C346,206 344,190 336,182 C330,174 336,166 344,164', 6]];
      const lion = limb.map(([d, w]) => ln(d, K, w + 9)).join('') + p('M284,168 C296,176 306,176 316,166 C330,178 336,196 328,212 C316,218 306,212 302,204 C290,196 284,184 284,168 Z', P, 9, K) + limb.map(([d, w]) => ln(d, P, w)).join('') + p('M284,168 C296,176 306,176 316,166 C330,178 336,196 328,212 C316,218 306,212 302,204 C290,196 284,184 284,168 Z', P) + dot(345, 163, 6, P, 4, K)
        + p('M288,142 L300,138 L310,142 L318,140 L318,150 L326,156 L320,164 L322,174 L312,174 L306,184 L298,176 L288,178 L284,168 Z', '#5E1748', 5, K) + p('M288,144 C300,142 308,150 306,160 C304,170 296,172 288,170 L280,174 L280,168 L286,164 L272,164 C268,158 272,152 280,152 Z', P, 5, K) + dot(291, 154, 2.8, W) + ln('M312,184 C322,192 322,202 318,208', '#C975AB', 4) + p('M284,140 L281,126 L292,132 L299,122 L306,132 L317,126 L314,140 Q299,136 284,140 Z', Y, 4.5, K);
      const bars = range(4, i => p(`M${166 + i * 24},236 h12 V400 h-12 Z`, R));
      const chain = ln('M264,250 H342 M264,284 H342 M264,318 H330 M272,244 V340 M303,244 V340 M334,244 V340 M268,248 L338,320 M338,248 L268,320', K, 11) + ln('M264,250 H342 M264,284 H342 M264,318 H330 M272,244 V340 M303,244 V340 M334,244 V340 M268,248 L338,320 M338,248 L268,320', Y, 5.5) + p('M303,276 l9,9 l-9,9 l-9,-9 Z', '#2E8B57', 4, K);
      const gran = p('M206,400 C216,356 232,336 250,330 C268,336 284,356 294,400 Z', W, 6, K) + p('M240,350 L237,341 L245,344 L250,337 L255,344 L263,341 L260,350 C272,356 272,378 250,382 C228,378 228,356 240,350 Z', R, 4, K) + p('M250,356 C258,362 258,370 250,376 C242,370 242,362 250,356 Z', Yl);
      const pillar = t => p(BAT, S, 9, K) + clip('es81b' + t, BAT, p('M70,100 H88 V380 H70 Z', W) + p('M106,100 H126 V380 H100 C102,320 108,290 108,236 Z', Sd)) + ln('M97,152 V158 M95,246 V254', Sd, 5)
        + p('M72,132 C86,140 108,140 122,132 V146 C108,154 86,154 72,146 Z', Y, 5, K) + p(BASE, Y, 8, K) + p('M74,376 H94 V388 H74 Z', Yl) + p('M66,400 H128 V408 H66 Z', Yd)
        // its crown
        + p(SC, R, 8, K) + ln('M66,72 L72,90 M97,62 V88 M128,72 L122,90', Y, 6) + p('M66,84 Q97,94 128,84 L126,100 Q97,108 68,100 Z', Y, 5, K) + dot(97, 54, 7, Y, 5, K);
      const rib = p('M56,168 C48,176 50,196 58,206 L70,200 L72,182 Z', Rd, 6, K) + p('M140,226 C146,244 128,260 100,262 C84,262 66,256 66,262 L68,284 C90,300 140,276 142,240 Z', Rd, 6, K) + p(R1, R, 7, K) + p(R2, R, 7, K) + ln('M62,184 C82,204 116,208 136,196', Rl, 4) + ln('M74,280 C88,298 108,302 122,294', Rl, 4);
      const TX = 'Arial Black, DejaVu Sans, sans-serif';
      return box(-22, -30, 544, 546) + sil(K, 46) + sil(Y, 32) + sil(K, 16)
        + pillar('l') + rib + `<g transform="translate(500 0) scale(-1 1)">${pillar('r')}${rib}</g>`
        + `<path id="es81p" d="M54,199 C76,226 118,234 146,214" fill="none"/><path id="es81u" d="M354,214 C382,234 424,226 446,199" fill="none"/>`
        + ['p', 'u'].map(k => `<text font-family="${TX}" font-weight="bold" font-size="24" fill="${Yl}" text-anchor="middle"><textPath href="#es81${k}" startOffset="50%" textLength="${k === 'p' ? 62 : 74}" lengthAdjust="spacingAndGlyphs">${k === 'p' ? 'PLVS' : 'VLTRA'}</textPath></text>`).join('')
        // shield
        + p(SH, Y, 24, K) + p(SH, Y, 9, Y) + clip('es81s', SH, p('M140,126 H250 V228 H140 Z', R) + p('M250,126 H360 V228 H250 Z', W) + p('M140,228 H250 V400 H140 Z', Y) + bars + p('M250,228 H360 V400 H250 Z', R) + p('M140,126 H170 L140,190 Z', Rl)
          + chain + gran + ln('M250,126 V332 M140,230 H360', K, 6)) + at(0, 7, 0, 1, castle) + at(-3, 5, 0, 1, lion) + p(SH, 'none', 6, K)
        + el(250, 232, 23, 28, B, 7, R) + el(250, 232, 27, 32, 'none', 4, K) + p('M250,212 C260,222 257,230 254,235 C260,226 270,230 266,240 C264,244 258,243 256,240 L258,250 H242 L244,240 C242,243 236,244 234,240 C230,230 240,226 246,235 C243,230 240,222 250,212 Z', Y)
        // the royal crown
        + p(CR, R, 9, K) + clip('es81c', CR, p('M150,20 H206 C180,50 190,90 200,130 H150 Z', Rl) + p('M320,20 H350 V130 H296 C320,90 326,60 320,20 Z', Rd)) + [[176, 104, 146, 44, 200, 26, 250, 34], [212, 108, 200, 70, 216, 40, 250, 34], [250, 110, 250, 80, 250, 60, 250, 34], [288, 108, 300, 70, 284, 40, 250, 34], [324, 104, 354, 44, 300, 26, 250, 34]].map(([a, b, c, d, e, f, g, h]) => ln(`M${a},${b} C${c},${d} ${e},${f} ${g},${h}`, K, 17) + ln(`M${a},${b} C${c},${d} ${e},${f} ${g},${h}`, Y, 9) + ln(`M${a},${b} C${c},${d} ${e},${f} ${g},${h}`, W, 3.5)).join('')
        + dot(250, 24, 13, B, 6, K) + p('M246,12 V2 H239 V-5 H246 V-12 H254 V-5 H261 V2 H254 V12 Z', Y, 5, K)
        + p('M170,96 Q250,112 330,96 L326,124 Q250,140 174,124 Z', Y, 8, K) + p('M176,102 Q250,117 324,102 L323,108 Q250,123 177,108 Z', Yl) + [[250, 124, R], [216, 121, B], [284, 121, B], [190, 117, R], [310, 117, R]].map(([x, y, c]) => el(x, y - 1, 7, 5.5, c, 3, K)).join('')
        // the name
        + p(PLATE, R, 9, K) + clip('es81n', PLATE, p('M0,398 Q250,372 500,398 V410 Q250,384 0,410 Z', Rl) + p('M0,470 Q250,444 500,470 V500 H0 Z', Rd))
        + `<path id="es81w" d="M20,463 Q250,437 480,463" fill="none"/>` + [[K, 14], [Yl, 0]].map(([c, w]) => `<text font-family="${F}" font-weight="bold" font-size="80" fill="${c}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" text-anchor="middle"><textPath href="#es81w" startOffset="50%" textLength="404" lengthAdjust="spacingAndGlyphs">ESPAÑA</textPath></text>`).join(''); } };

  // ---------- Australia: the frill ----------
  out['wbc_aus_1984.png'] = { colors: ['#00843D', '#FFCD00'],
    about: 'On April 19, 1984 the Governor-General proclaimed green and gold the national colors of Australia, some 85 years after its cricketers first wore them in England. The new crest is all green and gold. The frilled lizard of the tropical north, known to everyone from the back of the two-cent coin, throws open its mouth and the great collar of skin around its neck to scare off whatever is in front of it. The collar is cut to the seven-pointed Commonwealth Star of the flag, with its two lowest points behind the name, and the stitches of a baseball run down either side.',
    svg: () => { const G = '#00843D', Gd = '#04502A', Gx = '#032E1A', Gl = '#3DB46A', Gp = '#A6E3A0', Y = '#FFCD00', Yl = '#FFE97A', Yd = '#E79A00', Yx = '#B26A00', W = '#FFFFFF', R = '#C8313A', Rd = '#6E0F1C', Rl = '#F0868A', K = '#021C10', cx = 250, cy = 206;
      const pt = i => polar(cx, cy, 232, -90 + i * 360 / 7), FR = 'M' + pt(0).map(n1) + range(7, i => { const m = polar(cx, cy, 158, -90 + (i + .5) * 360 / 7), [a, b] = [polar(cx, cy, 186, -90 + (i + .26) * 360 / 7), polar(cx, cy, 186, -90 + (i + .74) * 360 / 7)]; return ` Q${a.map(n1)} ${polar(cx, cy, 186, -90 + (i + .5) * 360 / 7).map(n1)} Q${b.map(n1)} ${pt(i + 1).map(n1)}`; }) + ' Z';
      const F = 'Gill Sans Ultra Bold, Arial Black, DejaVu Sans, sans-serif', name = (dy, q, w) => `<text font-family="${F}" font-size="84" fill="${q}" stroke="${q}" stroke-width="${w}" stroke-linejoin="round" text-anchor="middle" transform="translate(0 ${dy})"><textPath href="#au84w" startOffset="50%" textLength="462" lengthAdjust="spacingAndGlyphs">AUSTRALIA</textPath></text>`;
      const sil = (c, w) => p(FR, c, w, c) + name(0, c, w + 30);
      const pleat = i => { const a = -90 + i * 360 / 28, b = 360 / 28; return p(`M${cx},${cy} L${polar(cx, cy, 250, a).map(n1)} L${polar(cx, cy, 250, a + b * .5).map(n1)} Z`, i % 4 ? Yd : Yd); };
      const HEAD = 'M250,98 C274,98 288,108 300,124 L330,132 C346,146 348,166 338,182 L330,196 C322,214 304,226 288,232 Q250,244 212,232 C196,226 178,214 170,196 L162,182 C152,166 154,146 170,132 L200,124 C212,108 226,98 250,98 Z';
      const JAW = 'M176,204 C172,250 186,318 220,338 Q250,350 280,338 C314,318 328,250 324,204 Z', MOUTH = 'M192,214 C190,256 202,300 226,318 Q250,328 274,318 C298,300 310,256 308,214 Z';
      const s = [[104, 66], [168, 130], [168, 268], [108, 340]];
      return '<path id="au84w" d="M2,456 Q250,410 498,456" fill="none"/>' + box(-34, -46, 568, 562) + sil(K, 46) + sil(Y, 32) + sil(K, 18)
        + p(FR, Y, 9, K) + clip('au84f', FR, range(28, pleat) + dot(cx, cy, 150, 'none', 0) + `<circle cx="${cx}" cy="${cy}" r="136" fill="${Yx}" opacity=".35"/>` + range(7, i => p(`M${cx},${cy} L${polar(cx, cy, 228, -90 + i * 360 / 7 - 5).map(n1)} L${polar(cx, cy, 236, -90 + i * 360 / 7).map(n1)} L${polar(cx, cy, 228, -90 + i * 360 / 7 + 5).map(n1)} Z`, Yl))
          + both(ln(`M${s[0]} C${s[1]} ${s[2]} ${s[3]}`, Yl, 46) + seam(s, 12, '#D3222E', 8, 16, 9))) + p(FR, 'none', 7, K)
        // the open mouth
        + '<g transform="translate(250 206) scale(1.13) translate(-250 -212)">' + p(JAW, Gd, 10, K) + clip('au84j', JAW, p('M170,200 H200 C200,270 210,320 236,346 H170 Z', G) + range(5, i => el(196 + i * 27, 334 - Math.abs(i - 2) * -0 - (i === 0 || i === 4 ? 14 : 0), 10, 7, Gl)))
        + p(MOUTH, Rd, 7, K) + clip('au84m', MOUTH, p('M204,230 H296 V250 Q250,272 204,250 Z', K) + p('M214,330 C206,282 226,258 250,258 C274,258 294,282 286,330 Z', R) + p('M224,330 C218,290 234,270 250,270 C244,290 244,310 248,330 Z', Rl) + ln('M250,276 V326', Rd, 5)) + p('M210,300 L206,276 L222,296 Z M290,300 L294,276 L278,296 Z', W, 4, K)
        // the head
        + p(HEAD, G, 10, K) + clip('au84h', HEAD, p('M250,90 C230,120 226,170 232,240 H268 C274,170 270,120 250,90 Z', Gl) + p('M250,96 C243,130 242,170 244,212 H256 C258,170 257,130 250,96 Z', Gp) + p('M150,186 C190,212 214,216 250,216 C286,216 310,212 350,186 V250 H150 Z', Gd)
          + both(p('M160,140 L200,128 L226,166 L196,190 L160,176 Z', Gd) + range(3, i => el(184 + i * 16, 206 + i * 4, 5, 4, Gl))))
        + both(p('M212,234 L216,254 L226,236 Z M190,224 L196,244 L206,232 Z M232,238 L236,252 L243,239 Z', W, 4, K)
          + p('M166,150 L224,174 C216,194 184,194 166,150 Z', Y, 6, K) + el(198, 173, 5, 10, K) + dot(194, 168, 3, W)
          + p('M156,138 L172,122 L232,154 L230,174 L164,150 Z', Gl, 7, K) + ln('M176,132 L222,157', Gp, 5) + el(237, 208, 4.5, 6.5, K)) + '</g>'
        // the name
        + name(0, K, 44) + name(0, G, 28) + name(9, K, 13) + name(0, K, 13) + name(0, Yd, 0) + clip('au84n', 'M0,380 Q250,338 500,380 V436 Q250,394 0,436 Z', name(0, Y, 0)); } };

  // ---------- North Korea: the torch ----------
  out['wbc_prk_1984.png'] = { colors: ['#ED1C27', '#024FA2'],
    about: 'A record of who ruled when the team played, drawn the way the state would have wanted it. The torch is that of the Tower of the Juche Idea, finished in Pyongyang in April 1982 for Kim Il Sung\'s 70th birthday and faced with 25,550 blocks, one for each day of those years. The ears of rice tied with a red ribbon and the red star come from the state emblem of 1948, and the handle is a bat. The ribbon says 조선, Choson, the North\'s own name for Korea. Juche, usually rendered as self-reliance, was the official creed of a dictatorship built on worship of Kim, who was already preparing his son to follow him. It allowed no other party a real say, no free press and no way out, and held its opponents, often with their families, in prison camps.',
    svg: () => { const R = '#ED1C27', Rd = '#9A0C18', Rl = '#FF6A5E', B = '#024FA2', Bd = '#022C62', Bl = '#3C7FD0', Y = '#FFC72E', Yl = '#FFF0A8', Yd = '#C98408', O = '#FF8A1F', W = '#FFFFFF', S = '#DCE3EC', Sd = '#9FAEC2', K = '#0B1024', cx = 250, cy = 262, r = 176;
      const FL = 'M250,-6 C262,40 330,68 338,132 C350,116 350,100 346,84 C378,124 382,190 340,226 C322,242 300,250 284,254 H216 C200,250 178,242 160,226 C126,196 124,150 150,116 C152,134 160,144 172,148 C166,92 236,60 250,-6 Z';
      const F2 = 'M254,62 C258,96 312,120 312,172 C312,210 288,236 262,246 H238 C212,236 188,212 188,176 C188,132 244,110 254,62 Z';
      const CUP = 'M190,244 H310 L300,278 H200 Z', BAT = 'M212,272 H288 V312 C288,362 268,392 266,484 L278,494 V508 H222 V494 L234,484 C232,392 212,362 212,312 Z';
      const RIB = 'M52,404 Q250,444 448,404 L462,470 Q250,514 38,470 Z', TL = 'M60,410 L4,392 L22,430 L2,466 L52,478 Z';
      const star = (x, y, R0) => { const q = i => polar(x, y, i % 2 ? R0 * .4 : R0, -90 + i * 36).map(n1); return p('M' + Array.from({ length: 10 }, (_, i) => q(i)).join(' L') + ' Z', R, 7, K) + range(5, i => p(`M${x},${y} L${q(i * 2)} L${q((i * 2 + 1) % 10)} Z`, Rd) + p(`M${x},${y} L${q(i * 2)} L${q((i * 2 + 9) % 10)} Z`, Rl)); };
      // an ear of rice: grains in pairs up a curved stalk
      const c = [[196, 440], [70, 420], [22, 300], [82, 150]];
      const grain = (x, y, a, s = 1) => at(x, y, a, s, p('M0,0 C-15,-14 -14,-36 0,-50 C14,-36 15,-14 0,0 Z', Y, 5.5, K) + p('M-2,-8 C-10,-18 -8,-32 -1,-42 Z', Yl));
      const ear = g => { let s = ''; for (let i = 0; i < 11; i++) { const [x, y, tx, ty] = cubic(c, .2 + i * .078), a = Math.atan2(ty, tx) * 180 / Math.PI + 90; s += g(x, y, a - 34) + g(x, y, a + 34); } const [x, y, tx, ty] = cubic(c, 1); return s + g(x, y, Math.atan2(ty, tx) * 180 / Math.PI + 90); };
      const sil = (q, w) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${q}" stroke="${q}" stroke-width="${w}"/>` + p(FL, q, w, q) + p(RIB, q, w, q) + p(BAT, q, w, q) + both(p(TL, q, w, q) + ear((x, y, a) => at(x, y, a, 1, p('M0,0 C-15,-14 -14,-36 0,-50 C14,-36 15,-14 0,0 Z', q, w, q))));
      return box(-22, -30, 544, 562) + sil(K, 44) + sil(W, 30) + sil(K, 16)
        + dot(cx, cy, r, B) + `<clipPath id="kp84d"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath><g clip-path="url(#kp84d)">` + range(16, i => p(`M250,160 L${polar(250, 160, 420, i * 22.5 + 11 - 5.6).map(n1)} L${polar(250, 160, 420, i * 22.5 + 11 + 5.6).map(n1)} Z`, Bl)) + p('M50,372 H450 V460 H50 Z', Bd) + '</g>'
        + both(ln(`M${c[0]} C${c[1]} ${c[2]} ${c[3]}`, K, 14) + ln(`M${c[0]} C${c[1]} ${c[2]} ${c[3]}`, Yd, 6) + ear(grain))
        // the torch
        + p(FL, R, 11, K) + clip('kp84f', FL, p('M250,-6 C240,60 160,90 172,148 C160,144 152,134 150,116 C110,160 130,250 216,254 C160,200 200,120 236,90 C256,70 256,30 250,-6 Z', Rl) + p('M346,84 C350,130 340,160 322,176 C330,210 310,240 270,256 H340 L390,180 Z', Rd))
        + p(F2, O, 6, K) + clip('kp84g', F2, p('M250,110 C256,140 296,150 296,186 C296,220 272,240 250,250 C228,240 204,220 204,188 C204,158 240,142 250,110 Z', Y) + p('M190,180 C190,140 226,120 244,96 C240,130 206,150 206,190 C208,214 222,232 238,246 L200,240 Z', Yl)) + star(250, 192, 45)
        // the ribbon
        + both(p(TL, Rd, 9, K)) + p(RIB, R, 10, K) + clip('kp84r', RIB, p('M40,404 Q250,444 460,404 V416 Q250,456 40,416 Z', Rl) + p('M30,460 Q250,502 470,460 V520 H30 Z', Rd))
        + at(138, 465, 6, 1, word(0, 0, 80, W, 'Malgun Gothic, WenQuanYi Zen Hei, sans-serif', '조', 0, K, 11)) + at(362, 465, -6, 1, word(0, 0, 80, W, 'Malgun Gothic, WenQuanYi Zen Hei, sans-serif', '선', 0, K, 11))
        // the bat, in front of the ribbon
        + p(BAT, S, 10, K) + clip('kp84b', BAT, p('M200,264 H236 V312 C236,362 246,400 246,484 L236,512 H200 Z', W) + p('M272,264 H300 V520 H262 V494 L254,484 C256,392 274,362 274,312 Z', Sd)) + ln('M216,300 H284 M218,314 H282', R, 6) + ln('M236,436 L264,446 M236,452 L264,462 M236,468 L264,478', R, 5)
        + p(CUP, Y, 9, K) + p('M196,250 H250 V272 H204 Z', Yl) + p('M280,250 H304 L297,272 H280 Z', Yd); } };

  // ---------- Indonesia: the Garuda ----------
  out['wbc_idn_1980.png'] = { colors: ['#CE1126', '#FFFFFF', '#E9A820'],
    about: 'The Garuda, the bird that carries the god Vishnu, is carved on the old temples of Java, and has been Indonesia\'s emblem since February 11, 1950. The first version was bald. Sukarno thought it looked too much like the eagle of the United States, and in March 1950 had a crest of feathers added. Those plumes are the crown of this crest, which shows the bird from the side, all beak and brow, in the gold of the emblem and the red and white of the flag. Its collar is a strip of a baseball, white leather with a red seam. In 1980 the country was ruled by Suharto, a general who had taken power after the army and its allies killed at least half a million people accused of being communists in 1965 and 1966.',
    svg: () => { const R = '#CE1126', Rd = '#7E0714', Rl = '#F2505A', Y = '#E9A820', Yl = '#FFDD75', Yx = '#FFF3C4', Yd = '#A8690C', W = '#FFFFFF', S = '#E6DCD0', K = '#1E0508';
      const HEAD = 'M176,86 C222,48 302,60 334,118 C356,160 352,214 340,262 L330,372 H176 C196,336 204,306 192,282 C178,268 150,262 134,248 L130,170 C132,134 146,106 176,86 Z';
      const BEAK = 'M174,140 C132,126 84,142 58,186 C42,214 42,250 56,286 C70,262 88,248 112,246 C132,258 164,258 190,244 C206,214 202,164 174,140 Z';
      const F = 'Gill Sans Ultra Bold, Arial Black, DejaVu Sans, sans-serif', name = (dy, q, w) => word(250, 468 + dy, 84, q, F, 'INDONESIA', 476, q, w);
      // feathers: a pointed blade from its root, [x, y, angle, length, half width]
      const blade = (L, w) => `M-12,${n1(-w * .5)} C${n1(L * .25)},${n1(-w * 1.1)} ${n1(L * .65)},${n1(-w * 1.05)} ${L},0 C${n1(L * .65)},${n1(w * .75)} ${n1(L * .25)},${n1(w * .95)} -12,${n1(w * .5)} Z`;
      const fe = ([x, y, a, L, w], c, hi, lo) => at(x, y, a, 1, p(blade(L, w), c, 7, K) + p(`M-8,${n1(-w * .3)} C${n1(L * .25)},${n1(-w * .85)} ${n1(L * .62)},${n1(-w * .82)} ${n1(L * .92)},-1 L-8,0 Z`, hi) + p(`M0,${n1(w * .62)} C${n1(L * .3)},${n1(w * .72)} ${n1(L * .62)},${n1(w * .56)} ${n1(L * .9)},3 L0,${n1(w * .3)} Z`, lo));
      // the crest: plumes that sweep back and curl up at the tip, [x, y, angle, scale]
      const crest = [[208, 86, -34, .68], [244, 72, -18, .86], [282, 80, -4, .96], [312, 108, 12, .98], [332, 148, 26, .92]];
      const PLU = 'M-14,-20 C40,-44 96,-26 118,-62 C124,-74 116,-86 104,-84 C126,-104 156,-82 152,-48 C146,2 80,30 -14,24 Z';
      const plume = ([x, y, a, s]) => at(x, y, a, s, p(PLU, Y, 8, K) + p('M-10,-13 C42,-36 98,-18 124,-58 C130,-70 126,-80 120,-86 C134,-84 144,-70 142,-54 C120,-6 60,-4 -10,0 Z', Yl) + p('M-10,18 C70,24 130,4 146,-40 C126,-4 70,6 -10,8 Z', Yd));
      const neck1 = [[336, 206, 12, 136, 25], [334, 244, 24, 134, 25], [330, 282, 34, 130, 25], [326, 318, 44, 110, 24]];
      const neck2 = [[300, 196, 26, 84, 21], [296, 232, 36, 88, 21], [288, 268, 46, 88, 21], [274, 304, 58, 80, 20]];
      const neck3 = [[258, 214, 44, 62, 17], [252, 246, 54, 66, 17], [240, 278, 66, 66, 17]];
      const fsil = (c, w) => neck1.map(([x, y, a, L, q]) => at(x, y, a, 1, p(blade(L, q), c, w, c))).join('') + crest.map(([x, y, a, s]) => at(x, y, a, s, p(PLU, c, w, c))).join('');
      const sil = (c, w) => [HEAD, BEAK].map(d => p(d, c, w, c)).join('') + fsil(c, w) + name(0, c, w + 26);
      const col = [[158, 336], [214, 366], [300, 366], [380, 330]];
      return box(-24, -52, 548, 568) + sil(K, 46) + sil(W, 32) + sil(K, 18)
        + neck1.slice().reverse().map(f => fe(f, R, Rl, Rd)).join('') + [...crest].reverse().map(plume).join('')
        + p(HEAD, Y, 10, K) + clip('id80h', HEAD, p('M330,90 C360,160 350,240 330,380 H280 C310,300 324,200 300,110 Z', Yd) + p('M170,84 C210,50 280,56 312,96 C270,80 214,84 184,114 Z', Yx))
        + neck2.slice().reverse().map(f => fe(f, Y, Yl, Yd)).join('') + neck3.slice().reverse().map(f => fe(f, Yl, Yx, Y)).join('')
        // the beak
        + p(BEAK, Yl, 10, K) + clip('id80b', BEAK, p('M174,140 C132,126 84,142 58,186 C80,164 120,152 180,168 Z', Yx) + p('M40,236 C70,204 126,212 200,204 V270 H40 Z', Y) + p('M30,268 C62,234 104,236 204,236 V280 L54,290 Z', Yd)) + ln('M112,246 C106,230 126,224 184,220', K, 9) + p('M118,180 C128,170 146,172 152,184 C140,190 128,190 118,180 Z', K)
        // brow and eye
        + p('M176,170 C194,150 240,150 260,176 C242,200 200,204 176,170 Z', W, 8, K) + dot(212, 174, 15, R, 5, K) + dot(210, 174, 6.5, K) + dot(216, 168, 3.5, W)
        + p('M152,150 C180,118 230,116 262,142 C282,158 300,154 300,136 C318,156 304,186 274,180 C240,166 200,152 166,166 Z', R, 8, K) + ln('M176,144 C204,130 234,136 256,152 C270,162 282,164 292,160', Rl, 5)
        // the collar: a strip of a baseball
        + ln(`M${col[0]} C${col[1]} ${col[2]} ${col[3]}`, K, 54) + ln(`M${col[0]} C${col[1]} ${col[2]} ${col[3]}`, W, 38) + `<g transform="translate(0 7)">${ln('M160,344 C214,372 300,372 378,338', S, 14)}</g>` + seam(col, 12, R, 6, 12, 8)
        // the name
        + name(0, K, 40) + name(0, R, 26) + name(8, K, 12) + name(0, K, 12) + name(0, S, 0) + clip('id80n', 'M0,390 H500 V442 H0 Z', name(0, W, 0)); } };
  return out;
};
