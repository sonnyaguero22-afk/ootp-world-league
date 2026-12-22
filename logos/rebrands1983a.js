// The 1983 primary marks of Vancouver, Hermosillo, Mumbai and Taipei, and Kuala Lumpur's All-Star Game: one bold idea
// each, few flat colors, thick shapes, readable on a cap. `data-edge` marks the outline.
module.exports = () => {
  const out = {};
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const p = (d, fill, w = 0, stroke = 'none') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const ln = (d, c, w) => p(d, 'none', w, c);
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const word = (x, y, size, fill, fam, t, w, sc = 'none', sw = 0) => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" font-weight="bold" fill="${fill}" stroke="${sc}" stroke-width="${sw}" paint-order="stroke" stroke-linejoin="round" text-anchor="middle" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</text>`;

  // ---------- Vancouver: the orca and the V ----------
  out['vancouver_canadians_1983.png'] = { colors: ['#D50032', '#FFFFFF'], about: 'An orca comes straight up out of a big red V for Vancouver. The whale has been the club\'s animal since 1871, and this is the first of its main badges built on a letter instead of the name.',
    svg: () => { const R = '#D50032', K = '#101418', W = '#FFFFFF';
      const V = 'M10,96 H180 L250,300 L320,96 H490 L330,480 H170 Z';
      const BD = 'M250,424 C190,350 160,262 172,172 C182,92 232,34 300,20 C334,14 362,26 366,46 C368,62 352,74 328,80 C320,120 334,170 326,232 C318,304 290,372 250,424 Z';
      const DF = 'M178,150 C140,148 102,174 84,220 C120,214 154,226 188,268 Z';
      const PF = 'M322,186 C368,196 402,232 404,288 C366,282 332,268 308,242 Z';
      const orca = (c, w) => [DF, PF, BD].map(d => p(d, c, w, c)).join('');
      return box(-7, 0, 514, 497) + p(V, K, 34, K) + orca(K, 34) + p(V, W, 14, W) + orca(W, 14) + p(V, R) + orca(W, 22) + orca(K, 0)
        + clip('va83', BD, p('M380,40 C340,66 300,66 284,96 C262,140 276,196 272,250 C270,310 262,350 244,440 L400,440 L400,40 Z', W))
        + p(PF, K, 10, W) + p('M222,110 C228,82 254,66 280,68 C278,92 250,112 222,110 Z', W); } };

  // ---------- Hermosillo: the orange with seams ----------
  out['hermosillo_naranjeros_1983.png'] = { colors: ['#008253', '#F58A1F'], about: 'The orange is the ball. It keeps its leaves and gets a baseball\'s seams, with the club\'s name across it in script. Orange trees grow in Hermosillo\'s main square, the Plaza Zaragoza, and naranjero means orange grower.',
    svg: () => { const V = '#008253', O = '#F58A1F', K = '#08301F', W = '#FFFFFF';
      const L1 = 'M250,62 C262,10 326,-22 400,-8 C384,50 322,84 250,62 Z', L2 = 'M250,62 C232,24 184,4 132,20 C148,62 198,84 250,62 Z';
      const F = 'Brush Script MT, DejaVu Serif, cursive';
      const TAIL = 'M92,372 C200,348 340,346 470,356 C400,366 330,368 262,378 C200,386 150,396 108,400 C120,390 114,380 92,372 Z';
      const wm = (c, sc, w) => word(250, 322, 176, c, F, 'Naranjeros', 520, sc, w).replace('font-weight="bold"', '') + p(TAIL, c, w, sc);
      const all = (c, w) => dot(250, 246, 192, c, w, c) + p(L1, c, w, c) + p(L2, c, w, c);
      const seam = s => { let t = ''; for (let i = -4; i <= 4; i++) { const a = i * .2, x = 250 + s * (-250 + 160 * Math.cos(a)), y = 246 + 178 * Math.sin(a) * 1.05;
        t += `M${x - s * 2},${y} l${s * 24},${-14} `; t += `M${x},${y} l${-s * 22},${-14} `; } return ln(t, W, 9); };
      return box(-38, -30, 576, 488) + all(K, 34) + wm(K, K, 46) + all(W, 14) + dot(250, 246, 192, O)
        + `<clipPath id="he83"><circle cx="250" cy="246" r="192"/></clipPath><g clip-path="url(#he83)">` + ln('M98,60 C186,170 186,322 98,432 M402,60 C314,170 314,322 402,432', W, 11)
        + [[-1, 118, 88], [-1, 143, 134], [-1, 158, 182], [-1, 163, 230], [-1, 128, 384]].map(([, x, y]) => ln(`M${x - 24},${y + 4} L${x},${y} L${x + 20},${y - 20} M${524 - x},${y + 4} L${500 - x},${y} L${480 - x},${y - 20}`, W, 10)).join('') + '</g>'
        + p(L1, V, 0) + p(L2, V, 0) + ln('M250,62 L350,22', W, 8)
        + wm(K, K, 46) + wm(W, W, 24) + wm(V, V, 3); } };

  // ---------- Mumbai: the letter and the lightning ----------
  out['mumbai_monsoon_1983.png'] = { colors: ['#008253', '#E3B23C'], about: 'A cap letter in Devanagari: म, the first letter of Mumbai and of monsoon as they are written in Marathi, मुंबई and मान्सून. Its upright is a bolt of lightning, dropping from the bar along the top like a strike from a cloud.',
    svg: () => { const V = '#008253', G = '#E3B23C', K = '#06281B', W = '#FFFFFF';
      const L = 'M20,20 H480 V96 H190 V222 H340 V296 H190 V352 C190,382 170,394 144,380 C92,352 58,306 52,250 V222 H110 V96 H20 Z';
      const B = 'M322,56 H434 L410,190 H470 L300,416 L334,262 H278 Z';
      const F = 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif';
      const wm = (c, sc, w) => `<rect x="20" y="424" width="460" height="76" fill="${c}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
      const all = (c, w) => p(L, c, w, c) + p(B, c, w, c) + wm(c, c, w);
      return box(3, 3, 494, 514) + all(K, 34) + all(W, 14) + p(L, V) + p(B, W, 22, W) + p('M20,20 H480 V96 H20 Z', V) + p(B, G) + p('M20,20 H480 V96 H20 Z', V) + wm(K, K, 34) + wm(V, W, 14) + wm(V, V, 0) + word(250, 490, 78, W, F, 'MONSOON', 436); } };

  // ---------- Taipei: two blue magpies ----------
  out['taipei_brothers_1983.png'] = { colors: ['#1A347E', '#32939C'], about: 'Two Taiwan blue magpies, back to back, for the Brothers. The bird lives in the forested hills around Taipei, on Yangmingshan, and in nowhere but Taiwan. It suits the name: young magpies stay with the flock and help their parents raise the next brood. 台北 is Taipei.',
    svg: () => { const N = '#1A347E', T = '#32939C', R = '#E0342B', Y = '#FFD23F', K = '#0C1738', W = '#FFFFFF';
      const HD = 'M250,196 C262,110 306,56 374,50 C420,48 446,76 448,108 C446,150 420,168 416,204 C418,252 462,292 486,372 H250 Z';
      const BL = 'M438,66 C480,74 530,96 566,134 C524,136 480,146 434,144 Z';
      const EDGE = 'M240,236 C286,290 350,276 440,196';
      const F = 'Arial Black, DejaVu Sans, sans-serif';
      const both = i => i + `<g transform="translate(500 0) scale(-1 1)">${i}</g>`;
      const wm = (c, sc, w) => word(250, 452, 112, c, F, 'BROTHERS', 580, sc, w);
      const sil = (c, w) => both(p(HD, c, w, c) + p(BL, c, w, c)) + wm(c, c, w) ;
      return box(-83, 32, 666, 438) + sil(K, 34) + sil(W, 14)
        + both(p(HD, N)) + `<clipPath id="tp83"><path d="${HD}"/></clipPath>` + both(`<g clip-path="url(#tp83)">${p(EDGE + ' L520,380 H240 Z', T) + ln(EDGE, W, 12)}</g>`)
        + both(p(BL, R, 0) + ln('M440,110 C476,112 520,122 562,133', K, 7) + dot(382, 106, 27, Y) + dot(390, 110, 12, K) + p('M340,58 L426,92 L420,104 L344,78 Z', N))
        + wm(K, K, 34) + wm(W, W, 0) + word(250, 346, 66, W, 'Microsoft JhengHei, WenQuanYi Zen Hei, sans-serif', '台北', 138); } };

  // ---------- The 1983 All-Star Game, Kuala Lumpur: the clock tower and the Federal Star ----------
  out['allstar_1983.png'] = { colors: ['#B8582A', '#F6C426', '#15307A'], about: 'Kuala Lumpur hosts the 1983 All-Star Game under its clock tower. The Sultan Abdul Samad Building was finished in 1897 with a copper onion dome on the tower, and the clock first struck that June, for Queen Victoria\'s jubilee. Around the clock face is the fourteen-pointed Federal Star of the Malaysian flag.',
    svg: () => { const C = '#B8582A', G = '#F6C426', N = '#15307A', K = '#0B1638', W = '#FFFFFF', R = '#D3202E';
      const D = 'M250,-150 C238,-104 292,-88 326,-58 C372,-16 368,36 330,66 V104 H170 V66 C132,36 128,-16 174,-58 C208,-88 242,-104 250,-150 Z';
      let S = ''; for (let i = 0; i < 28; i++) { const a = i * Math.PI / 14 - Math.PI / 2, r = i % 2 ? 112 : 164; S += (i ? 'L' : 'M') + (250 + r * Math.cos(a)).toFixed(1) + ',' + (238 + r * Math.sin(a)).toFixed(1); } S += 'Z';
      const PL = 'M10,356 H490 V476 H430 V524 H70 V476 H10 Z';
      const F = 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif', F2 = 'Arial Black, DejaVu Sans, sans-serif';
      const all = (c, w) => [D, S, PL].map(d => p(d, c, w, c)).join('');
      let tk = ''; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; tk += `M${(250 + 62 * Math.cos(a)).toFixed(1)},${(238 + 62 * Math.sin(a)).toFixed(1)} L${(250 + 74 * Math.cos(a)).toFixed(1)},${(238 + 74 * Math.sin(a)).toFixed(1)} `; }
      const TW = 'M170,66 H330 V370 H170 Z';
      return box(-7, -167, 514, 708) + all(K, 34) + p(TW, K, 34, K) + all(W, 14) + p(TW, W, 14, W) + p(D, C) + p(TW, '#F3E3C8') + ln('M250,-96 V66 M222,-70 C190,-30 190,20 212,66 M278,-70 C310,-30 310,20 288,66', K, 8) + ln('M170,66 H330', K, 10)
        + p(S, K, 20, K) + p(S, G) + dot(250, 238, 90, W, 12, K) + ln(tk, K, 8) + ln('M250,238 L212,232 M250,238 L294,212', K, 13) + dot(250, 238, 11, R)
        + p(PL, W, 14, W) + p(PL, N) + p('M10,470 H490 V476 H430 V524 H70 V476 H10 Z', R)
        + word(250, 440, 84, W, F, 'ALL-STAR', 448) + word(250, 511, 33, W, F2, 'KUALA LUMPUR 1983', 336); } };

  return out;
};
