// The World Baseball Classic of 2008 in Naples. `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none', extra = '') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const g = (t, ...s) => `<g transform="${t}">${s.join('')}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const onPath = (id, size, fill, fam, t, w, extra = '') => `<text font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}><textPath href="#${id}" startOffset="50%" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text>`;
  const words = (id, size, fam, t, w, fill, K, o = 16, drop = 5) => { const f = (c, e = '', dy = 0) => `<g transform="translate(0 ${dy})">${onPath(id, size, c, fam, t, w, e)}</g>`;
    return f(K, halo(K, o + 4), drop) + f(K, halo(K, o)) + f(fill); };
  const track = (id, d) => `<path id="${id}" d="${d}" fill="none"/>`;
  const sil = (f, k, c = '#FFFFFF', q = [50, 34, 14]) => f(k, q[0]) + f(c, q[1]) + f(k, q[2]);
  const star = (x, y, r) => p('M' + range(8, i => { const a = i * Math.PI / 4, q = i % 2 ? r * .36 : r; return (i ? ' L' : '') + n1(x + q * Math.sin(a)) + ',' + n1(y - q * Math.cos(a)); }) + ' Z', '#FFE08A', 0);

  // ---------- Naples: the Farnese Atlas ----------
  out['classic_2008.png'] = { colors: ['#1673C4', '#F2EEE4', '#B3261E', '#F0B429'],
    about: "Naples holds the Classic in March 2008. It lost the vote for 2004 to Yokohama by four and beat Marseille for this one, 42 to 35. The tournament is for the whole world, and the city already had a statue of a man carrying it. The Farnese Atlas, in the National Archaeological Museum, is a Roman marble of the second century, probably after an older Greek one. Zeus had condemned Atlas to hold up the sky, so the ball on his shoulders is the heavens, with some forty constellations carved on it as figures. It is often called the oldest celestial globe to survive. Cardinal Alessandro Farnese acquired the statue in 1562, and it came south in the late 1700s, when the Bourbon kings of Naples brought the family's collection to the city. The gold lines round the name are the band of the zodiac. Of the figures, the swan and the crab are here. The little stars are added, and so are the red stitches, which turn the sky into a baseball.",
    svg: () => {
      const K = '#0B1430', A = '#1673C4', AL = '#5DB8F2', AD = '#0B3F86', AX = '#07265A', W = '#FFFFFF', M = '#F2EEE4', MM = '#D5D3D2', MD = '#9AA3B8', MX = '#5F6A88', R = '#B3261E', RL = '#DB4A36', RD = '#74120F', Y = '#F0B429', YL = '#FFE08A', FN = 'Britannic Bold, Britannic" font-weight="700';
      const c = [250, 172], r = 212;
      const GL = `M${c[0] - r},${c[1]} a${r},${r} 0 1 0 ${2 * r},0 a${r},${r} 0 1 0 ${-2 * r},0 Z`;
      const PL = 'M60,522 H440 V548 H422 V608 H462 V648 H38 V608 H78 V548 H60 Z';
      const BODY = 'M150,404 C108,398 70,408 52,436 C70,470 92,486 104,530 H396 C408,486 430,470 448,436 C430,408 392,398 350,404 Z';
      // his right arm (on the left): upper arm out to the elbow, forearm up, hand laid on the globe
      const ARM = 'M112,404 C84,398 60,392 44,378 C52,350 66,326 78,302 L34,276 C10,306 -16,346 -28,384 C-34,408 -22,428 0,440 C36,458 76,470 112,476 Z';
      const HAND = 'M34,286 C24,272 24,256 36,246 C52,238 74,244 88,262 C98,276 96,292 84,308 Z';
      const FING = ['M48,262 C54,240 74,224 100,222', 'M56,266 C68,250 88,244 114,244', 'M64,276 C80,268 96,265 116,268', 'M68,288 C82,288 96,288 108,292'];
      const mir = d => g('translate(500 0) scale(-1 1)', d);
      const HEAD = 'M300,316 C262,292 212,296 190,322 C184,332 182,340 180,350 L154,386 C152,394 160,397 170,397 L166,410 C158,440 172,474 202,486 C236,492 268,472 284,446 C306,436 322,410 324,380 C326,352 318,330 300,316 Z';
      const ht = 'rotate(-9 250 390)';
      const all = (k, w) => p(GL, k, w, k) + p(ARM + HAND, k, w, k) + FING.map(d => ln(d, k, 24 + w)).join('') + mir(p(ARM + HAND, k, w, k) + FING.map(d => ln(d, k, 24 + w)).join('')) + p(BODY, k, w, k) + p(PL, k, w, k);
      const curl = (x, y, q, a = 0, f = 'url(#na08m)') => g(`translate(${x} ${y}) rotate(${a})`, dot(0, 0, q, f, 5, K) + ln(`M${n1(-q * .62)},${n1(q * .1)} A${n1(q * .62)},${n1(q * .62)} 0 1 1 ${n1(q * .1)},${n1(q * .58)} A${n1(q * .32)},${n1(q * .32)} 0 0 1 ${n1(-q * .1)},${n1(-q * .02)}`, MX, 3.6));
      const arm = (sh) => p(ARM, 'url(#na08u)') + clip('na08a' + sh, ARM, p('M-40,372 C-20,420 40,440 120,452 V490 H-40 Z', MD) + p('M34,276 L52,287 C30,316 10,350 2,392 L-40,400 V276 Z', sh ? MD : W, 0, 'none', ` opacity="${sh ? .75 : .8}"`) + ln('M54,324 C36,346 26,366 22,392 M44,378 C40,392 44,402 58,410', MX, 4.5))
        + FING.map((d, i) => ln(d, K, 27) + ln(d, i ? M : W, 18)).join('') + p(HAND, sh ? M : W) + clip('na08h' + sh, HAND, p('M20,280 C50,292 80,284 92,248 L110,320 H20 Z', MM)) + ln('M34,292 C46,304 60,310 76,308', MX, 4.5);
      // figures in low relief: the swan and the crab
      const SW = 'M-28,10 C-10,-4 30,-2 64,-10 C54,24 10,36 -14,30 C-30,26 -36,16 -28,10 Z';
      const WG = 'M-8,10 C-8,-28 18,-52 58,-58 C54,-48 50,-43 42,-38 L56,-36 C50,-27 44,-22 34,-19 L46,-15 C34,2 10,16 -8,10 Z';
      const CR = 'M-30,4 C-28,-18 28,-18 30,4 C28,24 -28,24 -30,4 Z';
      const relief = (x, y, a, s, d) => g(`translate(${x} ${y}) rotate(${a}) scale(${s})`, g('translate(3 4)', d(AX, AX)), d(AL, AX));
      const swan = (f, k) => ln('M-22,20 C-50,14 -26,-20 -44,-32', k, 17) + p('M-46,-42 L-70,-30 L-46,-26 Z', f, 4, k) + dot(-45, -33, 9, f, 4, k) + p(SW, f, 4, k) + ln('M-22,20 C-50,14 -26,-20 -44,-32', f, 10) + p(WG, f, 4, k) + (f === AL ? ln('M4,0 C8,-18 20,-32 36,-40 M14,4 C18,-8 24,-16 32,-20', AD, 3.4) : '');
      const crab = (f, k) => range(3, i => { const x = 18 + i * 5, y = 14 - i * 9; return ln(`M${x},${y} L${x + 20},${y + 10} L${x + 24},${y + 24} M${-x},${y} L${-x - 20},${y + 10} L${-x - 24},${y + 24}`, f, 6); }) + [1, -1].map(q => g(`scale(${q} 1)`, ln('M22,-6 L38,-22', f, 8) + p('M32,-22 C28,-40 40,-50 52,-48 L46,-36 L58,-38 C60,-26 46,-16 32,-22 Z', f, 3, k))).join('') + p(CR, f, 4, k) + (f === AL ? ln('M-16,2 C-8,-6 8,-6 16,2 M-10,12 H10', AD, 3.4) : '');
      const stitch = (x0, bow) => { const X = t => x0 + bow * (1 - t * t), pt = t => [X(t), c[1] + t * 196]; return ln(`M${x0},-16 Q${x0 + bow * 2},180 ${x0},376`, AX, 11) + ln(`M${x0},-16 Q${x0 + bow * 2},180 ${x0},376`, W, 5) + range(23, i => { const t = -.93 + i * .0845, [x, y] = pt(t), s = Math.sign(bow); return ln(`M${n1(x - 12)},${n1(y - 7 * s * 0 - 7)} L${n1(x)},${n1(y)} L${n1(x + 12)},${n1(y - 7)}`, '#F04A3A', 5); }); };
      return `<defs><radialGradient id="na08g" cx=".36" cy=".26" r=".82"><stop offset="0" stop-color="#3D9DE6"/><stop offset=".45" stop-color="${A}"/><stop offset=".8" stop-color="${AD}"/><stop offset="1" stop-color="${AX}"/></radialGradient>${lin('na08m', [[0, W], [.45, M], [1, '#B9BECB']])}<linearGradient id="na08u" gradientUnits="userSpaceOnUse" x1="0" y1="280" x2="0" y2="540"><stop offset="0" stop-color="${W}"/><stop offset=".5" stop-color="${M}"/><stop offset="1" stop-color="#B9BECB"/></linearGradient>${lin('na08r', [[0, RL], [.45, R], [1, RD]])}${lin('na08y', [[0, '#FFF0B8'], [.5, YL], [1, Y]])}${track('na08w', 'M30,166 Q250,128 470,166')}${track('na08c', 'M30,250 Q250,214 470,250')}${track('na08n', 'M60,595 H440')}${track('na08i', 'M40,638 H460')}</defs>` + box(-60, -45, 620, 710) + sil(all, K)
        + p(GL, 'url(#na08g)', 0) + clip('na08gc', GL,
          // equator and polar circle, then the two stitched colures
          ln('M40,74 Q250,-6 460,74 M44,304 Q250,372 456,304', AL, 3.5, ' opacity=".55"')
          + stitch(104, -44) + stitch(396, 44)
          + relief(196, 48, -8, .92, swan) + relief(318, 56, 12, .86, crab)
          + [[136, 54, 8], [250, 14, 9], [258, 82, 7], [372, 88, 8], [128, 96, 6]].map(q => star(...q)).join('')
          // the three ribs of the zodiac, over and under the name
          + ln('M20,116 Q250,76 480,116 M20,276 Q250,236 480,276', AX, 11) + ln('M20,116 Q250,76 480,116 M20,276 Q250,236 480,276', Y, 5)
          + p('M250,-20 A200,200 0 0 1 250,380 A236,236 0 0 0 250,-20 Z', AX, 0, 'none', ' opacity=".0"'))
        + ln('M72,112 A190,190 0 0 1 118,36', W, 9, ' opacity=".75"') + p(GL, 'none', 10, K)
        + words('na08w', 47, FN, 'WORLD BASEBALL', 312, W, K, 14, 4) + words('na08c', 84, FN, 'CLASSIC', 262, 'url(#na08y)', K, 16, 5)
        // body
        + [ARM + HAND, BODY].map(d => p(d, K, 9, K)).join('') + mir(p(ARM + HAND, K, 9, K)) + p(BODY, 'url(#na08u)') + arm(0) + mir(arm(1)) + clip('na08b', BODY, p('M250,470 C300,500 380,480 460,410 V540 H250 Z', MD, 0, 'none', ' opacity=".7"')
          + ln('M250,470 V530 M120,500 C160,530 226,528 250,500 C274,528 340,530 380,500 M104,436 C120,452 130,470 128,492 M396,436 C380,452 370,470 372,492', MX, 5.5) + ln('M136,440 C160,452 180,456 196,456 M364,440 C340,452 320,456 304,456', MX, 5)
          // the cloak over his left shoulder
          + p('M330,396 C372,410 420,420 452,436 L420,540 H250 C300,500 330,450 330,396 Z', 'url(#na08r)', 8, K) + ln('M356,412 C356,462 330,506 296,532 M386,422 C384,468 366,506 340,534 M416,434 C412,472 402,506 386,534', RD, 6) + ln('M344,412 C342,456 320,496 288,524 M372,420 C372,462 352,500 326,528', '#F08A70', 3.5)) + ln('M126,412 C104,424 96,446 104,470 M374,412', MX, 5) + ln('M113,446 C107,470 104,498 104,526 M396,530 C408,486 430,470 448,436', K, 9)
        // head, bent to one side under the globe
        + g(ht, p(HEAD, K, 14, K) + p(HEAD, 'url(#na08m)', 0)
          + p('M236,344 C262,360 262,400 240,424 L290,440 L320,360 L290,320 Z', MD, 0, 'none', ' opacity=".5"')
          // brow, eye, nose, cheek
          + ln('M184,350 C196,340 212,340 226,350', K, 8) + p('M190,362 C198,355 212,356 220,364 C210,370 198,370 190,362 Z', W, 4.5, K) + dot(201, 363, 4.5, K) + ln('M192,374 C202,380 214,378 222,372 M196,328 C208,324 220,326 230,332', MX, 4) + ln('M172,396 C180,396 184,388 180,380', K, 5) + ln('M230,378 C228,390 218,400 206,402', MD, 6)
          // hair and beard, in drilled curls
          + [[212, 312, 19, 0], [244, 304, 21, 40], [278, 312, 21, 80], [304, 336, 21, 120], [314, 368, 21, 150], [306, 402, 20, 170], [246, 334, 17, 20], [276, 344, 18, 60], [288, 374, 18, 90], [280, 404, 18, 120]].map(q => curl(...q)).join('')
          + p('M250,366 C262,362 268,372 264,384 C260,396 250,398 248,390 Z', M, 5, K)
          + [[262, 424, 18, 200], [274, 448, 16, 160], [240, 412, 15, 180], [240, 444, 18, 220], [248, 470, 16, 240], [214, 474, 18, 260], [214, 440, 17, 240], [184, 464, 17, 290], [182, 434, 15, 280]].map(q => curl(...q)).join('')
          + p('M166,404 C184,394 210,396 232,412 C216,426 196,424 184,418 C178,424 168,424 160,418 Z', M, 5.5, K) + ln('M176,410 C190,406 206,408 218,414', MX, 3.5))
        // plinth
        + p(PL, 'url(#na08r)', 9, K) + p('M60,522 H440 V548 H60 Z M38,608 H462 V648 H38 Z', 'url(#na08m)', 8, K) + ln('M70,531 H430 M48,617 H452', W, 4)
        + words('na08n', 44, FN, 'NAPOLI 2008', 312, 'url(#na08y)', K, 11, 3) + onPath('na08i', 20, K, FN, 'CLASSICO MONDIALE DI BASEBALL', 372); } };

  return out;
};
