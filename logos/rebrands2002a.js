// 2002: Milwaukee (a hop cone with the art museum's wings), Boston (the tea chest, redrawn) and Louisville (a boxing glove), with
// the 1990 All-Star Game in New York (a rooftop water tank). `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const fit = w => ` textLength="${w}" lengthAdjust="spacingAndGlyphs"`;
  const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
  const onPath = (id, size, fill, fam, t, w, extra = '') => `<text font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}><textPath href="#${id}" startOffset="50%" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text>`;
  const g = (tr, s) => `<g transform="${tr}">${s}</g>`;
  const mirror = s => g('translate(500 0) scale(-1 1)', s);
  const both = s => s + mirror(s);
  const at = (cx, cy, r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
  const P = q => q.map(n1).join(',');
  const star = (cx, cy, r, q) => 'M' + Array.from({ length: 10 }, (_, i) => P(at(cx, cy, i % 2 ? r * q : r, -90 + i * 36))).join(' L') + ' Z';

  // ---------- 1990 All-Star Game: a rooftop water tank, painted overnight ----------
  out['allstar_1990.png'] = { colors: ['#A8683A', '#F23D93', '#28B4DC'],
    about: "New York hosts the 1990 All-Star Game, and somebody has been up on the roof. Wooden water tanks have stood over the city since its buildings outgrew the pressure in the mains and those of six stories or more had to have a tank and a pump. They are still made of cedar planks held together by steel hoops, with no nails or glue. The lettering is the kind that covered the subway trains in the 1970s and 1980s, much of it by writers from the Bronx, where the Yankees play. The transit authority cleaned or retired the last painted train in May 1989, the year before this game.",
    svg: () => { const B = '#A8683A', BL = '#C98A54', BH = '#E5B27C', BD = '#7A4524', BX = '#4E2912', K = '#150F1E', W = '#FFFFFF', S = '#9AA5B4', SL = '#D5DCE5', SD = '#5D6878', M = '#F23D93', ML = '#FF86BE', O = '#FF9A2E', Y = '#FFE14A', C = '#28B4DC', CL = '#8BE3F5', CD = '#10688F', R = '#B5442F', RL = '#D2674B', RD = '#7E2A1C', FN = 'Franklin Gothic Heavy, Arial Black, sans-serif';
      const TANK = 'M62,168 H438 L430,432 C340,460 160,460 70,432 Z';
      const ROOF = 'M34,186 C42,166 60,150 82,136 L236,28 C244,22 256,22 264,28 L418,136 C440,150 458,166 466,186 C340,218 160,218 34,186 Z';
      const KNOB = 'M236,36 V14 C236,2 264,2 264,14 V36 Z';
      const WALL = 'M46,498 H454 V580 H46 Z';
      
      const sil = (c, w) => [TANK, ROOF, KNOB, WALL, 'M100,430 H400 V506 H100 Z'].map(d => p(d, c, w, c)).join('');
      // letters drawn as one bent bar each, the way a spray can writes them
      const L = { A: 'M4,112 L40,4 H62 L98,112 M20,78 H84', A2: 'M4,112 L44,0 H62 L102,112 M24,92 H80', L: 'M16,0 L18,106 H82', S: 'M90,24 C76,-2 20,-6 18,28 C16,60 90,48 88,82 C86,116 26,118 8,88', T: 'M-2,8 H98 M50,8 L46,114', R: 'M16,114 L12,6 H56 C98,6 96,62 56,62 H18 M52,62 L98,114' };
      const put = [['A', 104, 210, -6, .84], ['L', 206, 200, -2, .86], ['L', 300, 201, 4, .84], ['S', 32, 322, -5, .94], ['T', 138, 313, -3, .92], ['A2', 232, 310, 1, .94], ['R', 348, 312, 6, .94]];
      const tag = (c, w, dx = 0, dy = 0) => put.map(([k, x, y, a, z]) => g(`translate(${x + dx} ${y + dy}) rotate(${a}) scale(${z})`, `<path d="${L[k]}" fill="none" stroke="${c}" stroke-width="${n1(w / z)}" stroke-linejoin="round" stroke-linecap="round"/>`)).join('');
      const word = (id, c1, c2, c3) => `<mask id="${id}" maskUnits="userSpaceOnUse" x="-60" y="80" width="640" height="380">${tag('#fff', 21)}</mask><g mask="url(#${id})"><rect x="-60" y="80" width="640" height="380" fill="${c1}"/>${p('M-20,258 C60,238 110,272 180,252 C250,232 320,268 380,246 C440,234 480,248 540,242 V306 H-20 Z', c2)}${p('M-20,284 C60,268 140,290 220,275 C300,264 380,286 540,268 V306 H-20 Z', c3)}${p('M-20,374 C60,354 130,386 210,366 C290,348 360,382 430,362 C470,354 500,364 540,358 V470 H-20 Z', c2)}${p('M-20,402 C80,386 160,410 250,393 C340,380 420,404 540,386 V470 H-20 Z', c3)}</g>`;
      return box(-20, -18, 540, 618)
        + sil(K, 40) + tag(K, 70) + tag(K, 70, 9, 10) + sil(W, 27) + tag(W, 57) + tag(W, 57, 9, 10) + sil(K, 12) + tag(K, 42) + tag(K, 42, 9, 10)
        // steel legs, and the parapet of the roof below
        + p('M100,430 H400 V506 H100 Z', K) + ln('M120,444 L250,500 L380,444 M120,500 L250,444 L380,500', S, 9) + [98, 232, 366].map(x => p(`M${x},430 h36 v70 h-36 Z`, S, 7, K) + ln(`M${x + 11},450 V494`, SL, 6)).join('')
        + p(WALL, R, 9, K) + clip('nytw', WALL, range(5, r => range(12, i => p(`M${40 + i * 40 + (r % 2) * 20},${512 + r * 15} h36 v11 h-36 Z`, [R, RL, RD, R][(i * 3 + r) % 4])))) + p('M32,490 H468 V514 H32 Z', S, 8, K) + ln('M42,498 H458', SL, 6) + p('M86,526 H414 V573 H86 Z', K, 6, K)
        + text(250, 565, 42, Y, FN, 'NEW YORK 1990', fit(306))
        // the tank
        + p(TANK, B, 10, K) + clip('nytt', TANK, range(20, i => { const x = 56 + i * 19.5, y = 64 + i * 18.7; return p(`M${n1(x)},160 h19.5 L${n1(y + 19)},470 H${n1(y)} Z`, [B, BL, B, BL, BD, B, BL][(i * 4 + 1) % 7]) + ln(`M${n1(x)},160 L${n1(y)},470`, BX, 4); }) + p('M50,150 H100 L100,470 H50 Z', BH, 0, 'none', ' opacity=".45"') + p('M388,150 H450 V470 H378 Z', BX, 0, 'none', ' opacity=".45"')
            + [222, 258, 292, 326, 360, 392, 422].map(y => ln(`M56,${y} C160,${y + 27} 340,${y + 27} 444,${y}`, K, 13) + ln(`M56,${y - 1} C160,${y + 26} 340,${y + 26} 444,${y - 1}`, S, 6)).join('') + p('M60,180 C170,214 330,214 440,180 V200 C330,236 170,236 60,200 Z', K, 0, 'none', ' opacity=".5"')) + p(TANK, 'none', 8, K)
        // the roof
        + p(KNOB, S, 7, K) + p(ROOF, SD, 10, K) + clip('nytr', ROOF, [34, 74, 130, 202, 278, 352, 416, 466].slice(0, -1).map((x, i) => { const q = [34, 74, 130, 202, 278, 352, 416, 466][i + 1]; return p(`M250,20 L${x},220 H${q} Z`, [SL, S, SL, S, SD, S, SD][i]) + ln(`M250,20 L${x},220`, K, 5); }).join('') + ln('M30,173 C160,206 340,206 470,173', K, 5)) + p(ROOF, 'none', 8, K)
        // the paint
        + tag(K, 42) + tag(K, 42, 9, 10) + range(8, i => tag(i < 2 ? C : CD, 29, 9 - i, 10 - i * 1.1)) + tag(K, 32) + word('nytm', M, O, Y)
        + tag(W, 3.5, -5, -6).replace(/stroke-linecap="round"/g, 'stroke-linecap="round" stroke-dasharray="26 17 9 400"')
        + [[250, 414, 22], [84, 428, 20], [420, 420, 26]].map(([x, y, h]) => ln(`M${x},${y} v${h}`, K, 14) + ln(`M${x},${y - 6} v${h + 6}`, Y, 7)).join('')
        + p(star(284, 362, 16, .5), K, 8, K) + p(star(284, 362, 15, .5), W); } };

  // ---------- Milwaukee: the hop opens its wings ----------
  out['milwaukee_brewers_2002.png'] = { colors: ['#0A2351', '#B6922E', '#FFFFFF'],
    about: "The hop cone has been the club's symbol since 1871, first in a bottle cap and then on a barrel, and in 2002 it opens a pair of wings. They belong to the Milwaukee Art Museum. The pavilion that the Spanish architect Santiago Calatrava built for it on the lakefront was dedicated in October 2001, and over its glass hall it carries a sunscreen of 72 steel fins, white and as much as 105 feet long, with a span of 217 feet. It opens in the morning, folds at night, and closes by itself when the wind gets up. In 1967 the club put the city's new glass domes on its beer stein, so there was a precedent.",
    svg: () => { const N = '#0A2351', NL = '#1F4488', NH = '#5B83C9', K = '#06142F', Y = '#B6922E', YL = '#DDBE62', YH = '#F6E3A2', YD = '#7C6118', W = '#FFFFFF', S1 = '#D6E0EE', S2 = '#A3B5CF', G = '#5E9A34', GL = '#8CC152', GH = '#C3E386', GD = '#38661D', GX = '#1F4212', FN = 'Britannic Bold, Arial Black, sans-serif';
      const RX = 262, RY = 262;
      const A = Array.from({ length: 12 }, (_, i) => i), ang = i => -73 + i * 8, len = i => 300 - i * 2 - i * i * .7;
      const fin = i => { const a = ang(i), l = len(i), q = (r, s) => { const [x, y] = at(RX, RY, r, a), [u, v] = at(0, 0, s, a + 90); return P([x + u, y + v]); }; return `M${q(20, -4)} L${q(l * .93, -21)} L${q(l, -8)} L${q(l * .9, 19)} L${q(20, 4)} Z`; };
      const shade = i => { const a = ang(i), l = len(i), q = (r, s) => { const [x, y] = at(RX, RY, r, a), [u, v] = at(0, 0, s, a + 90); return P([x + u, y + v]); }; return `M${q(20, 2)} L${q(l * .93, 10)} L${q(l * .9, 18)} L${q(20, 5)} Z`; };
      const CONE = 'M250,470 C216,446 174,398 162,340 C150,276 158,210 192,176 C210,158 232,150 250,150 C268,150 290,158 308,176 C342,210 350,276 338,340 C326,398 284,446 250,470 Z';
      const LEAF = 'M250,160 C262,118 300,92 352,100 C344,112 346,120 352,128 C338,130 334,138 334,148 C322,146 314,152 310,162 C290,172 266,172 250,160 Z';
      const STEM = 'M250,154 C246,132 250,112 266,96';
      const br = (x, y, w, h, c, l, d) => p(`M${n1(x)},${n1(y + h)} C${n1(x - w * .28)},${n1(y + h * .8)} ${n1(x - w * .56)},${n1(y + h * .5)} ${n1(x - w * .5)},${n1(y)} C${n1(x - w * .26)},${n1(y - h * .22)} ${n1(x + w * .26)},${n1(y - h * .22)} ${n1(x + w * .5)},${n1(y)} C${n1(x + w * .56)},${n1(y + h * .5)} ${n1(x + w * .28)},${n1(y + h * .8)} ${n1(x)},${n1(y + h)} Z`, c, 6.5, K)
        + p(`M${n1(x + w * .1)},${n1(y - h * .1)} C${n1(x + w * .3)},${n1(y - h * .12)} ${n1(x + w * .42)},${n1(y)} ${n1(x + w * .42)},${n1(y + h * .1)} C${n1(x + w * .42)},${n1(y + h * .45)} ${n1(x + w * .24)},${n1(y + h * .72)} ${n1(x + w * .04)},${n1(y + h * .86)} C${n1(x + w * .14)},${n1(y + h * .5)} ${n1(x + w * .16)},${n1(y + h * .2)} ${n1(x + w * .1)},${n1(y - h * .1)} Z`, d)
        + ln(`M${n1(x - w * .34)},${n1(y + h * .08)} C${n1(x - w * .36)},${n1(y + h * .36)} ${n1(x - w * .26)},${n1(y + h * .56)} ${n1(x - w * .14)},${n1(y + h * .7)}`, l, 5);
      const ROWS = [[418, 1, 62], [384, 2, 62], [346, 3, 60], [304, 2, 78], [262, 3, 66], [218, 2, 76], [176, 3, 58]];
      const cone = ROWS.map(([y, n, w], r) => { const o = Array.from({ length: n }, (_, i) => (i - (n - 1) / 2)); return o.sort((a, b) => Math.abs(b) - Math.abs(a)).map(k => br(250 + k * w * (n === 2 ? 1 : .98), y - Math.abs(k) * 8, w * 1.12, 58, r % 2 ? G : GL, GH, r % 2 ? GD : G)).join(''); }).join('');
      const wings = (c, w) => both(A.map(i => p(fin(i), c, w, c)).join(''));
      const sil = (c, w) => wings(c, w) + p(CONE, c, w, c) + p(LEAF, c, w, c) + onPath('mkeA', 104, c, FN, 'BREWERS', 490, halo(c, 18 + w));
      return `<path id="mkeA" d="M-20,378 C150,424 350,424 520,378" fill="none"/>` + box(-44, -56, 588, 552)
        + sil(K, 40) + sil(W, 27) + sil(K, 12)
        // the wings: twelve fins a side
        + both(A.slice().reverse().map(i => p(fin(i), i ? W : YL, 6.5, K) + p(shade(i), i ? S2 : Y) + (i ? ln(`M${P(at(RX, RY, 120, ang(i) - 1.6))} L${P(at(RX, RY, len(i) * .84, ang(i) - 2.3))}`, S1, 4) : '')).join(''))
        // the cone
        + p(CONE, GD, 9, K) + cone
        + ln(STEM, K, 21) + ln(STEM, G, 11) + p(LEAF, GL, 8, K) + p('M250,160 C276,150 306,130 352,128 C338,130 334,138 334,148 C322,146 314,152 310,162 C290,172 266,172 250,160 Z', GD) + ln('M262,152 C284,134 310,118 336,110', GH, 5) + mirror(p(LEAF, G, 8, K) + p('M250,160 C276,150 306,130 352,128 C338,130 334,138 334,148 C322,146 314,152 310,162 C290,172 266,172 250,160 Z', GD) + ln('M262,152 C284,134 310,118 336,110', GL, 5))
        // the name
        
        + onPath('mkeA', 104, K, FN, 'BREWERS', 490, halo(K, 30)) + onPath('mkeA', 104, NL, FN, 'BREWERS', 490, halo(NL, 13)) + g('translate(0 -4)', onPath('mkeA', 104, Y, FN, 'BREWERS', 490) + clip('mkeC', 'M-40,280 H540 V350 C340,384 160,384 -40,350 Z', onPath('mkeA', 104, YL, FN, 'BREWERS', 490))); } };

  // ---------- Boston: the chest, still falling ----------
  out['boston_red_sox_2002.png'] = { colors: ['#BD3039', '#0D2B56', '#FFFFFF'],
    about: "The third tea chest in 131 years. Boston put one on its first patch, for the 342 that went into the harbor on the night of December 16, 1773, and in 1923 the chest became the crest. The 2002 mark keeps it, with iron on the corners, the red band and the waves, and gives it weight: it has a side and a lid now, and the harbor jumps to meet it. The year on the planks is the year of the Tea Party. One of the real ones came back. A boy named John Robinson found it half buried in the sand the next morning and took it home.",
    svg: () => { const R = '#BD3039', RL = '#DC5A5E', RD = '#8A1B26', N = '#0D2B56', NL = '#2F5796', NH = '#7D9FD0', K = '#071631', W = '#FFFFFF', B = '#C08245', BL = '#D9A266', BH = '#F0C993', BD = '#8F5A2A', BX = '#5C3515', H = '#2F6DB5', HL = '#5C9BDC', HH = '#B5D8F5', HD = '#1B4A86', FN = 'Elephant, DejaVu Serif, serif';
      const FR = 'M56,86 H352 V410 H56 Z', SD = 'M352,86 L432,44 V380 L352,410 Z', LID = 'M44,62 L132,14 H444 V50 L364,98 H44 Z';
      const T = 'rotate(-9 250 250)';
      const WAVE = 'M-38,384 C-62,322 -48,264 -6,246 C14,239 32,246 38,260 C22,259 12,270 16,288 C20,316 46,344 84,348 C106,344 102,322 126,312 C126,330 138,346 158,348 C182,350 186,330 208,322 C208,338 222,350 244,352 C270,352 276,332 298,324 C298,338 310,350 330,348 C352,344 352,322 376,312 C376,328 388,338 404,332 C432,322 440,296 434,272 C430,254 414,246 396,250 C404,232 430,224 456,236 C500,256 530,320 526,384 C524,440 470,520 250,520 C40,520 -20,440 -38,384 Z';
      const DROPS = [[-34, 212, 1, -30], [492, 196, 1.1, 28]];
      const drop = (x, y, z, a, c, w, k, inner = '') => g(`translate(${x} ${y}) rotate(${a}) scale(${z})`, p('M0,-26 C8,-10 16,-2 16,8 C16,18 8,24 0,24 C-8,24 -16,18 -16,8 C-16,-2 -8,-10 0,-26 Z', c, w, k) + inner);
      const sil = (c, w) => g(T, [FR, SD, LID].map(d => p(d, c, w, c)).join('')) + p(WAVE, c, w, c) + DROPS.map(([x, y, z, a]) => drop(x, y, z, a, c, w, c)).join('');
      const plank = (y, h, i) => p(`M56,${y} H352 V${y + h} H56 Z`, i % 2 ? BL : B) + ln(`M56,${y + h} H352`, BX, 5) + ln(`M60,${y + 6} H348`, BH, 4, ' opacity=".7"') + ln([`M80,${y + h * .45} C130,${y + h * .3} 170,${y + h * .7} 230,${y + h * .5} M250,${y + h * .7} C290,${y + h * .55} 310,${y + h * .8} 344,${y + h * .62}`, `M66,${y + h * .7} C110,${y + h * .85} 150,${y + h * .5} 190,${y + h * .66} M220,${y + h * .35} C260,${y + h * .5} 300,${y + h * .25} 342,${y + h * .42}`][i % 2], BD, 4);
      const iron = (d, dots) => p(d, N, 7, K) + dots.map(([x, y]) => dot(x, y, 6, NH, 3, K)).join('');
      return `<path id="bosB" d="M36,436 C140,470 360,470 464,430" fill="none"/>` + box(-74, -34, 626, 576)
        + sil(K, 40) + sil(W, 27) + sil(K, 12)
        + g(T, // the side, in shade
          p(SD, BD, 9, K) + clip('boss', SD, [84, 150, 216, 282, 348].map((y, i) => p(`M352,${y} L432,${y - 40} V${y + 24} L352,${y + 66} Z`, i % 2 ? '#A56C36' : BD) + ln(`M352,${y + 66} L432,${y + 25}`, BX, 5)).join('')) + p(SD, 'none', 7, K)
          // the front
          + p(FR, B, 9, K) + clip('bosf', FR, range(5, i => plank(86 + i * 60, 60, i)) + p('M56,86 H352 V108 H56 Z', BX, 0, 'none', ' opacity=".45"')) + p(FR, 'none', 8, K)
          + text(204, 160, 54, BH, FN, '1773', fit(128) + ' opacity=".55"') + text(203, 157, 54, BX, FN, '1773', fit(128))
          // iron
          + iron('M352,86 L390,66 V128 L352,148 Z M352,86 H56 V152 H86 V118 H122 V86 M286,86 V118 H322 V152 H352 V86 Z', [[70, 102], [70, 136], [104, 102], [304, 102], [338, 102], [338, 136]])
          + iron('M398,62 L432,44 V108 L398,126 Z', [[416, 70], [416, 98]])
          // the lid
          + p(LID, BL, 9, K) + p('M44,62 L132,14 H444 L364,62 Z', BH) + ln('M74,50 L364,50 M102,34 H390', BD, 4) + p('M364,62 L444,14 V50 L364,98 Z', BD) + ln('M44,62 H364 L444,14 M364,62 V98', K, 6) + ln('M54,71 H356', BH, 5) + p(LID, 'none', 7, K)
          // the band
          + p('M344,196 L440,146 V236 L344,290 Z', RD, 8, K) + p('M40,190 H360 V290 H40 Z', R, 9, K) + p('M45,195 H355 V212 H45 Z', RL) + p('M45,270 H355 V285 H45 Z', RD) + ln('M52,203 H348 M52,278 H348', W, 4) + ln('M368,190 L434,156 M368,268 L434,232', '#E9B7B9', 4)
          + text(205, 267, 72, K, FN, 'RED SOX', fit(272) + halo(K, 11)) + text(205, 264, 72, W, FN, 'RED SOX', fit(272)))
        // the harbor
        + DROPS.map(([x, y, z, a]) => drop(x, y, z, a, HL, 7, K, ln('M-6,8 C-6,14 -3,16 1,17', W, 5))).join('')
        + p(WAVE, H, 10, K) + clip('bosw', WAVE, p('M-40,390 C60,420 120,372 200,392 C290,414 380,366 540,384 V540 H-40 Z', HD) + p('M-40,470 C120,520 380,520 540,470 V540 H-40 Z', N)
            + ln(WAVE.split(' C524,440')[0], W, 24)
            + ln('M-24,298 C-26,340 6,374 50,374 M100,352 C108,372 130,378 156,374 M190,354 C200,376 222,380 246,378 M282,354 C292,374 312,378 334,374 M366,346 C376,362 398,362 416,354 M474,290 C486,330 468,364 432,374', HL, 8)) + p(WAVE, 'none', 7, K)
        + onPath('bosB', 82, K, FN, 'BOSTON', 330, halo(K, 13)) + g('translate(0 -4)', onPath('bosB', 82, W, FN, 'BOSTON', 330)); } };

  // ---------- Louisville: the other kind of slugger ----------
  out['louisville_sluggers_2002.png'] = { colors: ['#4A2412', '#E3B565', '#1A347E'],
    about: "The other kind of slugger. In 1954 a boy of twelve in Louisville had his bicycle stolen and told a policeman he was going to whup the thief. The policeman, Joe Martin, taught boxing in the gym downstairs and told him he had better learn how first. The boy was Muhammad Ali. He was one of four heavyweight champions to come out of the city, with Marvin Hart, Jimmy Ellis and Greg Page. The 2002 mark is a glove in the club's brown, with the city's gold fleur-de-lis on the back of the fist, and its seams are sewn the way a baseball's are.",
    svg: () => { const B = '#4A2412', BM = '#6B361B', BL = '#93532C', BH = '#CC8A55', BD = '#2E140A', K = '#170903', Y = '#E3B565', YL = '#F7DDA2', YD = '#B07E32', C = '#FFF6E2', C2 = '#E8D6B4', N = '#1A347E', NL = '#3F63C4', NH = '#8FA9EE', W = '#FFFFFF', FN = 'Rockwell Condensed, Impact, sans-serif';
      const MITT = 'M160,352 C132,304 122,244 126,184 C130,86 196,18 296,16 C398,14 458,84 456,180 C454,248 438,306 410,352 L416,380 H158 Z';
      const THUMB = 'M176,372 C120,350 62,300 44,236 C34,194 50,156 84,150 C122,146 144,174 154,210 C162,238 184,252 204,274 C226,300 224,350 200,372 Z';
      const CUFF = 'M136,348 C220,374 350,374 432,348 L462,502 C360,534 210,534 106,502 Z';
      const T = 'rotate(9 260 270)';
      const sil = (c, w) => g(T, [MITT, THUMB, CUFF].map(d => p(d, c, w, c)).join(''));
      const seam = (d, tick) => ln(d, BD, 13) + ln(d, YD, 4) + tick;
      const pts = (f, n) => Array.from({ length: n }, (_, i) => f((i + .5) / n));
      const bez = (a, b, c, d) => t => { const u = 1 - t, q = k => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k], v = k => 3 * u * u * (b[k] - a[k]) + 6 * u * t * (c[k] - b[k]) + 3 * t * t * (d[k] - c[k]); return [q(0), q(1), Math.atan2(v(1), v(0)) * 180 / Math.PI]; };
      const vee = (q, n) => pts(q, n).map(([x, y, a]) => g(`translate(${n1(x)} ${n1(y)}) rotate(${n1(a)})`, ln('M-7,-15 L5,0 L-7,15', K, 10) + ln('M-7,-15 L5,0 L-7,15', YL, 5.5))).join('');
      const cv = (a, b, c, d) => `M${a} C${b} ${c} ${d}`;
      const S1 = [[186, 48], [232, 126], [232, 246], [190, 346]], S2 = [[412, 58], [362, 130], [358, 250], [394, 344]];
      const fleur = p('M0,-88 C26,-56 32,-22 15,16 H-15 C-32,-22 -26,-56 0,-88 Z', Y, 7, K) + p('M0,-76 C-18,-50 -22,-22 -10,12 H0 Z', YL) + [1, -1].map(s => g(`scale(${s} 1)`, p('M17,16 C20,-26 44,-52 70,-44 C92,-36 92,-2 68,2 C58,3 52,-4 54,-12 C42,-4 38,6 37,16 Z', Y, 7, K) + ln('M28,6 C32,-20 48,-38 66,-35', s > 0 ? YD : YL, 5) + p('M16,32 C20,54 38,64 58,56 C48,48 42,42 38,32 Z', Y, 7, K))).join('') + p('M-13,32 H13 L0,72 Z', Y, 7, K) + p('M-44,14 H44 V34 H-44 Z', Y, 7, K) + ln('M-36,20 H36', YL, 5);
      return `<path id="lsvA" d="M116,466 C220,494 350,494 452,466" fill="none"/><path id="lsvB" d="M106,503 C210,532 360,532 462,503" fill="none"/>` + box(8, -22, 494, 578)
        + sil(K, 40) + sil(C, 27) + sil(K, 12)
        + g(T, p(MITT, BM, 10, K) + clip('lsvm', MITT, p('M330,0 C420,60 420,240 340,360 H480 V0 Z', B) + p('M400,20 C452,110 440,260 390,360 H480 V20 Z', BD) + p('M150,320 C126,220 140,90 240,44 C200,110 190,240 214,352 H150 Z', BL)
              + p('M206,84 C232,50 268,36 304,36 C284,52 256,64 236,92 C222,112 206,110 206,84 Z', BH) + p('M322,38 C340,40 352,44 362,52 C350,54 338,50 322,46 Z', BH)
              + vee(bez(...S1), 0) + ln(cv(...S1), BD, 9) + ln(cv(...S2), BD, 9) + vee(bez(...S1), 11) + vee(bez(...S2), 11)) + p(MITT, 'none', 8, K)
          + g('translate(297 206) scale(1.02)', fleur)
          // thumb
          + p(THUMB, BM, 10, K) + clip('lsvt', THUMB, p('M60,280 C100,330 150,360 200,372 V390 H60 Z', B) + p('M150,206 C160,240 184,252 204,274 C226,300 222,350 196,372 C190,330 178,300 150,276 C136,260 140,226 150,206 Z', B) + p('M58,206 C54,178 70,164 90,166 C78,178 74,196 76,220 C72,232 60,226 58,206 Z', BH) + ln('M80,244 C92,282 126,318 166,338', BL, 9)) + p(THUMB, 'none', 8, K)
          // cuff
          + p(CUFF, C, 10, K) + clip('lsvc', CUFF, p('M380,340 H480 V540 H400 Z', C2) + p('M100,340 C220,384 350,384 470,340 V372 C350,400 220,400 100,372 Z', N) + ln('M120,350 C220,382 350,382 450,350', NL, 6) + p('M90,474 C220,506 350,506 480,474 V550 H90 Z', N)) + p(CUFF, 'none', 8, K) + ln('M130,378 C220,404 350,404 438,378 M112,474 C220,503 350,503 456,474', K, 6)
          + onPath('lsvA', 84, B, FN, 'SLUGGERS', 290, ' font-weight="bold"')
          + onPath('lsvB', 27, YL, 'Rockwell, DejaVu Serif, serif', 'LOUISVILLE', 216, ' font-weight="800"')); } };

  // Accents as numeric references, so a page with no declared encoding cannot garble them.
  for (const l of Object.values(out)) { const draw = l.svg; l.svg = () => draw().replace(/[^\x00-\x7f]/g, c => `&#${c.codePointAt(0)};`); }
  return out;
};
