// 2013: new marks for Washington, Santo Domingo, Tampa Bay, Chicago's Whales, Santiago de Chile and Columbus.
// `data-edge` marks what the renderer trims to.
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
  const fit = w => ` textLength="${w}" lengthAdjust="spacingAndGlyphs"`;
  const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${n1(x)}" y="${n1(y)}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
  const onPath = (id, size, fill, fam, t, w, extra = '') => `<text font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}><textPath href="#${id}" startOffset="50%"${fit(w)}>${t}</textPath></text>`;
  const rad = a => a * Math.PI / 180;
  const P = q => q.map(n1).join(',');
  const mir = s => s + `<g transform="matrix(-1 0 0 1 500 0)">${s}</g>`;
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  // points along a smooth curve through the given ones
  const curve = (pts, k = 14) => { const o = [], q = i => pts[Math.max(0, Math.min(pts.length - 1, i))]; for (let i = 0; i < pts.length - 1; i++) { const [a, b, c, d] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; for (let j = 0; j < k; j++) { const t = j / k; o.push([0, 1].map(m => .5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t * t + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t * t * t))); } } return o.concat([pts[pts.length - 1]]); };
  // a trunk, arm, branch or horn: a tube of changing width along a curve; at(t, off) is a point on or beside its middle
  const tube = (pts, w) => { const c = curve(pts), N = c.length - 1, W = t => { const x = t * (w.length - 1), i = Math.min(w.length - 2, Math.floor(x)); return w[i] + (w[i + 1] - w[i]) * (x - i); };
    const nor = i => { const a = c[Math.max(0, i - 1)], b = c[Math.min(N, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; };
    const at = (t, off = 0) => { const i = Math.round(t * N), n = nor(i), r = W(i / N) / 2; return [c[i][0] + n[0] * off * r, c[i][1] + n[1] * off * r]; };
    const T = c.map((_, i) => i / N), r = w[w.length - 1] / 2;
    const d = 'M' + T.map(t => P(at(t, 1))).join(' L') + ` A${n1(r)},${n1(r)} 0 0 0 ${P(at(1, -1))} L` + T.slice().reverse().map(t => P(at(t, -1))).join(' L') + ' Z';
    const side = (off, a = 0, b = 1) => 'M' + T.filter(t => t >= a && t <= b).map(t => P(at(t, off))).join(' L');
    const rib = (t, a, b, bow = .02) => `M${P(at(t, a))} Q${P(at(Math.min(1, t + bow), (a + b) / 2))} ${P(at(t, b))}`;
    return { d, at, side, rib }; };
  const mirror = s => `<g transform="matrix(-1 0 0 1 500 0)">${s}</g>`;
  const ring = (n, f) => range(n, i => f(i, i * 360 / n));
  const at = (x, y, r, a) => [x + r * Math.cos(rad(a)), y + r * Math.sin(rad(a))];
  const star5 = (x, y, q, k = .45, tilt = 0) => 'M' + range(10, i => (i ? ' L' : '') + P(at(x, y, i % 2 ? q * k : q, -90 + tilt + i * 36))) + ' Z';

  const tri = (sil, K, W = '#FFFFFF') => sil(K, 52) + sil(W, 34) + sil(K, 14);

  // ---------- Washington: a sousaphone, bell on ----------
  out['washington_nationals_2013.png'] = { colors: ['#AB0003', '#11225B'],
    about: "John Philip Sousa was a Washington boy, born on November 6, 1854 near the Marine Barracks, where his father played trombone in the band. He joined it himself as an apprentice at 13 and led it from 1880 to 1892. In 1925, when the head of baseball asked him for a march, he wrote The National Game, with solos in it for four baseball bats. The horn named after him was built to his wishes in the 1890s. On the 2013 mark you are standing right in front of one, with the club's name across the bell and the three stars of the District's flag under it.",
    svg: () => { const R = '#AB0003', RL = '#E0353A', RD = '#6E0004', N = '#11225B', NL = '#2F4FA6', NH = '#6F8FDC', ND = '#0A1640', K = '#070E2B', S = '#C9D2E6', SL = '#EEF2FA', SD = '#8592B8', W = '#FFFFFF', FN = 'Brush Script MT, cursive', FC = 'Rockwell, serif';
      const X = 250, Y = 170, C = [250, 500];
      const cir = (x, y, r, c, w) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
      // a bright tube: outline, shade, body and light
      const pipe = (f, w) => f(K, w + 16) + f(SD, w) + f(S, w * .72) + f(W, w * .26);
      const coil = (c, w) => cir(C[0], C[1], 168, c, w), inner = (c, w) => cir(C[0] - 4, C[1] + 6, 104, c, w);
      const PIPE = 'M92,520 C20,520 -14,474 -26,414', mp = (c, w) => ln(PIPE, c, w);
      const CUP = 'M-54,414 L2,406 L-10,372 C-14,358 -46,362 -50,376 Z';
      const nm = (f, e = '', dy = 0) => g(`translate(0 ${dy}) rotate(-5 250 200)`, text(250, 252, 262, f, FN, 'Nationals', fit(690) + e));
      const VX = [186, 250, 314];
      const valves = (c, w) => VX.map(x => `<rect x="${x - 24}" y="560" width="48" height="140" rx="8" fill="${c}" stroke="${c}" stroke-width="${w}"/>`).join('');
      const sil = (c, w) => dot(X, Y, 244, c, w, c) + dot(C[0], C[1], 200, c, w, c) + mp(c, 34 + w) + p(CUP, c, w, c) + nm(c, halo(c, w + 14)) + valves(c, w) + ln('M300,660 C400,636 486,540 424,330', c, 80 + w);
      const vs = VX.map(x => `<rect x="${x - 9}" y="524" width="18" height="40" fill="${S}" stroke="${K}" stroke-width="6"/><rect x="${x - 21}" y="508" width="42" height="18" rx="9" fill="${W}" stroke="${K}" stroke-width="7"/><rect x="${x - 25}" y="556" width="50" height="146" rx="8" fill="url(#wnv)" stroke="${K}" stroke-width="8"/><rect x="${x - 25}" y="576" width="50" height="16" fill="${R}" stroke="${K}" stroke-width="6"/><rect x="${x - 25}" y="668" width="50" height="16" fill="${R}" stroke="${K}" stroke-width="6"/>`).join('');
      const wedge = (a, b, r0, r1) => `M${P(at(X, Y, r0, a))} L${P(at(X, Y, r1, a))} A${r1},${r1} 0 0 1 ${P(at(X, Y, r1, b))} L${P(at(X, Y, r0, b))} Z`;
      const NECK = 'M300,660 C400,636 486,540 424,330', neck = (c, w) => ln(NECK, c, w);
      const band = a => { const d = `M${P(at(C[0], C[1], 140, a))} L${P(at(C[0], C[1], 196, a))}`; return `<path d="${d}" stroke="${K}" stroke-width="34"/><path d="${d}" stroke="${S}" stroke-width="20"/><path d="${d}" stroke="${W}" stroke-width="6"/>`; };
      return `<defs>${lin('wnv', [[0, SD], [.25, W], [.5, S], [1, SD]], 'x1="0" y1="0" x2="1" y2="0"')}${lin('wnr', [[0, W], [.4, S], [.6, SD], [1, SL]], 'x1="0" y1="0" x2="1" y2="1"')}${lin('wnt', [[0, RL], [.5, R], [1, RD]])}<radialGradient id="wnb" gradientUnits="userSpaceOnUse" cx="250" cy="170" r="214"><stop offset="0" stop-color="${K}"/><stop offset=".3" stop-color="${ND}"/><stop offset=".62" stop-color="${N}"/><stop offset="1" stop-color="${NL}"/></radialGradient><path id="wnc" d="M${P(at(X, Y, 158, 180))} A158,158 0 0 1 ${P(at(X, Y, 158, 0))}"/></defs>` + box(-122, -96, 744, 824) + tri(sil, K)
        + pipe(inner, 26) + pipe(mp, 24) + p(CUP, 'url(#wnv)', 8, K) + pipe(coil, 52) + [164, 118, 62].map(band).join('') + pipe(neck, 64) + vs
        + dot(X, Y, 244, 'url(#wnr)', 9, K) + dot(X, Y, 214, 'url(#wnb)', 8, K) + p(wedge(-68, -52, 60, 210), NH, 0, 'none', ' opacity=".35"') + p(wedge(-48, -42, 60, 210), NH, 0, 'none', ' opacity=".35"') + p(wedge(112, 128, 60, 210), NH, 0, 'none', ' opacity=".3"') + cir(X, Y, 62, NL, 6)
        + onPath('wnc', 54, W, FC, 'WASHINGTON', 372, ' font-weight="800"')
        + [-54, 0, 54].map(d => p(star5(X + d, 326 + (d ? -8 : 0), 25), W)).join('')
        + nm(K, halo(K, 32), 6) + nm(W, halo(W, 22)) + nm(K, halo(K, 9)) + nm('url(#wnt)', ` stroke="${R}" stroke-width="3"`); } };

  // ---------- Santo Domingo: a tiger whose stripes spell the name ----------
  out['santo_domingo_tigres_2013.png'] = { colors: ['#000000', '#FFC001'],
    about: "Look for a wild tiger on this island and you will not find one. Of its own land mammals that cannot fly only two kinds are left, the hutia and the solenodon, and the solenodon looks like a big shrew. The tigers of Santo Domingo are the other sort. A tíguere is somebody who knows how to get by on the street. In the club's 1984 mark he was only a head. In 2013 the whole animal is out walking, and the stripes on his side spell the name.",
    svg: () => { const Y = '#FFC001', YL = '#FFDC66', YH = '#FFF1BE', YD = '#D98C00', YX = '#A86200', K = '#000000', B = '#1A1410', C = '#FFF8E6', CS = '#EBD9AE', M = '#8E1420', T = '#F0707A', W = '#FFFFFF', FN = 'Britannic Bold, Arial Black, sans-serif', FC = 'Rockwell, serif';
      const BODY = 'M560,122 C620,112 668,140 690,190 L700,330 C670,380 620,396 560,390 C460,400 330,398 250,380 C180,376 118,330 116,256 C114,176 170,126 250,124 C340,120 390,146 450,144 C490,142 520,126 560,122 Z';
      const FA = 'M528,300 C518,380 548,420 544,470 C540,500 546,516 540,536 C536,560 550,574 590,574 H634 C662,572 662,540 636,530 C616,524 616,500 622,470 C634,420 668,380 664,300 Z';
      const FF = 'M620,330 C650,376 696,404 718,446 C730,474 744,492 766,502 C796,514 796,548 768,552 H716 C688,548 680,520 664,492 C640,452 590,420 580,360 Z';
      const HN = 'M132,240 C100,330 122,392 168,420 C190,440 176,468 154,490 C138,508 138,532 148,558 C154,574 170,576 200,574 H246 C270,570 268,540 240,532 C220,526 218,510 232,490 C258,460 288,430 304,390 C320,340 306,260 262,220 Z';
      const HF = 'M250,350 C280,390 322,416 332,448 C338,480 324,500 330,532 C332,558 346,574 384,574 H420 C444,570 440,540 412,534 C394,528 398,500 406,470 C414,430 400,390 390,350 Z';
      const TL = tube([[150, 200], [82, 176], [34, 108], [48, 24], [122, -20], [200, 4], [226, 50]], [58, 56, 50, 46, 44, 44, 40]);
      const HEAD = 'M600,136 C604,92 628,62 660,64 C686,68 700,90 702,112 C734,112 764,128 788,150 C812,152 840,158 850,176 C856,192 846,204 840,214 C832,230 816,236 798,234 C772,236 752,250 740,270 C756,288 780,290 802,286 C820,290 820,310 808,326 C790,354 752,362 718,354 C690,378 650,382 618,362 L626,338 L584,338 L600,308 L562,290 L590,262 L558,236 L588,212 L572,182 L600,170 Z';
      const MAW = 'M842,206 C832,234 800,228 780,240 C760,248 748,258 740,270 C756,288 780,292 806,286 Z';
      const PL = 'M96,592 H800 L780,672 H116 Z';
      const all = [FF, HF, TL.d, BODY, HN, FA, HEAD, MAW, PL];
      const sil = (c, w) => all.map(d => p(d, c, w, c)).join('');
      // a tapering stripe
      const st = (x, y, x2, y2, w, b = 0) => { const dx = x2 - x, dy = y2 - y, l = Math.hypot(dx, dy), nx = -dy / l, ny = dx / l, mx = (x + x2) / 2 + nx * b, my = (y + y2) / 2 + ny * b; return p(`M${n1(x + nx * w / 2)},${n1(y + ny * w / 2)} Q${n1(mx + nx * w * .45)},${n1(my + ny * w * .45)} ${n1(x2)},${n1(y2)} Q${n1(mx - nx * w * .45)},${n1(my - ny * w * .45)} ${n1(x - nx * w / 2)},${n1(y - ny * w / 2)} Z`, B); };
      const sts = a => a.map(v => st(...v)).join('');
      const toes = (x, y) => ln(`M${x},${y} l-6,18 M${x + 24},${y + 2} l-4,17`, K, 6);
      const nm = (f, e = '') => text(344, 338, 222, f, FN, 'TIGRES', fit(392) + e);
      return `<defs>${lin('sdb', [[0, YL], [.4, Y], [1, YD]])}${lin('sdp', [[0, Y], [.8, Y], [1, Y]]).replace(/(offset="1")/, '$1 stop-opacity="0"')}${lin('sdf', [[0, YD], [1, YX]])}${lin('sdh', [[0, YL], [.5, Y], [1, YD]])}</defs>` + box(-28, -78, 914, 782) + tri(sil, K)
        + p(FF, 'url(#sdf)', 10, K) + clip('sd1', FF, sts([[600, 420, 690, 410, 20, 6], [630, 470, 720, 450, 18, 6]])) + toes(752, 528)
        + p(HF, 'url(#sdf)', 10, K) + clip('sd2', HF, sts([[420, 440, 350, 450, 20], [420, 486, 350, 490, 18]])) + toes(392, 548)
        + p(TL.d, 'url(#sdb)', 10, K) + clip('sd3', TL.d, [.2, .34, .48, .62, .76].map(t => ln(TL.rib(t, -1.2, .5, .03), B, 17)).join('') + ln(TL.side(0, .88, 1), B, 80)) + p(TL.d, 'none', 10, K)
        + p(BODY, 'url(#sdb)', 10, K) + clip('sd4', BODY, p('M116,384 C260,360 520,372 700,300 V420 H116 Z', C) + p('M180,386 C300,372 460,380 600,362 V420 H180 Z', CS) + ln('M150,170 C190,140 240,138 300,140 M500,146 C540,132 590,130 630,144', YH, 9)
          + sts([[214, 116, 206, 166, 26, 4], [268, 112, 270, 158, 26, 4], [326, 116, 330, 160, 26, 4], [386, 126, 388, 164, 26, 4], [448, 132, 446, 166, 26, 4], [506, 126, 500, 164, 26, 4], [560, 110, 556, 160, 26, 4], [320, 404, 326, 362, 24, 4], [376, 404, 380, 364, 24, 4], [432, 404, 434, 364, 24, 4], [488, 404, 488, 362, 24, 4]]))
        + p(HN, 'url(#sdb)', 10, K) + p('M128,222 C180,176 262,190 296,250 L304,344 H128 L123,300 Z', 'url(#sdp)') + clip('sd5', HN, sts([[104, 366, 200, 378, 24, -6], [140, 404, 230, 410, 24, -6], [130, 470, 206, 462, 20, 5], [128, 512, 200, 500, 17, 5]])) + toes(224, 548)
        + p(FA, 'url(#sdb)', 10, K) + p('M516,250 H640 L654,336 H524 Z', 'url(#sdp)') + clip('sd6', FA, sts([[680, 372, 588, 380, 26, 6], [650, 422, 566, 428, 24, 6], [520, 456, 590, 466, 20, -5], [650, 490, 572, 498, 18, 4]])) + toes(616, 548)
        + nm(YL, halo(YL, 16)) + nm(K)
        // the head
        + p(HEAD, 'url(#sdh)', 10, K) + p(MAW, M, 7, K) + p('M752,268 C770,254 792,262 804,284 C784,290 764,286 752,268 Z', T)
        + clip('sd8', HEAD, p('M742,196 C770,180 830,190 850,204 L840,240 C800,232 760,246 738,274 C760,296 790,294 824,284 L800,380 H640 C700,350 716,280 742,196 Z', C) + p('M700,370 C740,340 780,340 820,300 V380 H700 Z', CS)
          + sts([[570, 204, 664, 214, 26, 8], [556, 262, 654, 258, 26, -6], [580, 318, 668, 296, 24, -8], [622, 366, 690, 316, 22, -8], [700, 104, 690, 156, 20, 4], [738, 112, 716, 160, 18, 4]]) + ln('M612,150 C640,136 660,150 668,172', YH, 8))
        + p('M622,130 C624,104 640,88 658,90 C672,96 678,112 676,128 C660,122 640,122 622,130 Z', C, 7, K)
        + p('M808,150 C832,152 852,164 850,182 C842,194 826,192 816,178 Z', K) + p('M732,176 C746,156 772,154 790,168 C780,184 752,190 732,176 Z', W, 7, K) + dot(766, 170, 9, K) + ln('M716,158 C740,140 770,142 798,156', K, 11)
        + [[772, 212], [788, 206], [784, 220]].map(([x, y]) => dot(x, y, 4, K)).join('')
        + p('M798,230 L822,226 L806,268 Z M766,240 L782,234 L774,260 Z', W, 5, K) + p('M784,290 L804,288 L800,254 Z', W, 5, K) + p('M740,270 C756,288 780,290 802,286', 'none', 8, K)
        + p(PL, B, 9, K) + ln('M118,604 H778', Y, 6) + text(448, 660, 62, Y, FC, 'SANTO DOMINGO', fit(600) + ' font-weight="800"'); } };

  // ---------- Tampa Bay: the Skyway's yellow cables ----------
  out['tampa_bay_rays_2013.png'] = { colors: ['#092C5C', '#8FBCE6'],
    about: "The cables of the Sunshine Skyway are painted yellow, for the Sunshine State, and they all run down the middle of the road, so from the water they spread from each tower like the rays of a sun. The bridge opened to traffic in the spring of 1987 at the mouth of Tampa Bay. It took the place of the two spans on the club's 1973 mark. On May 9, 1980 the freighter Summit Venture hit a pier of the southbound one, and the roadway fell. Thirty-five people died. The 2013 mark is one tower of the new bridge with its cables, standing over the name.",
    svg: () => { const N = '#092C5C', NL = '#1F58A8', ND = '#051A38', K = '#04122A', B = '#8FBCE6', BL = '#C6DFF6', BH = '#EDF6FD', BD = '#4F88C2', Y = '#FFC72E', YL = '#FFE68C', YD = '#E08E12', W = '#FFFFFF', FN = 'Franklin Gothic Heavy, Arial Black, sans-serif';
      const deck = x => 336 + (x - 250) ** 2 / 2600;
      const FAN = `M250,-86 L-116,${n1(deck(-116))} Q250,296 616,${n1(deck(616))} Z`;
      const BASE = 'M-116,372 Q250,300 616,372 L690,560 C700,590 686,606 660,606 H-160 C-186,606 -200,590 -190,560 Z';
      const TOW = 'M228,-150 H272 L280,340 H220 Z', CAP = 'M234,-150 L240,-184 H260 L266,-150 Z';
      const sil = (c, w) => [FAN, BASE, TOW, CAP].map(d => p(d, c, w, c)).join('');
      const n = 6, foot = i => 312 + i * 59, top = i => 96 - i * 35;
      const cable = i => { const x = foot(i), y = deck(x) + 4, t = top(i), w = 17; return p(`M250,${n1(t - 8)} L${n1(x + w)},${n1(y)} L${n1(x - w)},${n1(y)} L250,${n1(t + 8)} Z`, 'url(#tby)', 6, K); };
      const nm = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">` + onPath('tbn', 226, f, FN, 'RAYS', 640, e) + '</g>';
      const wave = 'M-200,566 ' + range(12, () => 'q19,-22 38,0 t38,0 ');
      return `<defs>${lin('tby', [[0, YL], [.5, Y], [1, YD]])}${lin('tbs', [[0, NL], [1, B]])}${lin('tbl', [[0, W], [.45, BH], [.5, BL], [1, B]])}${lin('tbt', [[0, BD], [.3, W], [.6, BL], [1, BD]], 'x1="0" y1="0" x2="1" y2="0"')}${lin('tbb', [[0, NL], [.4, N], [1, ND]])}<path id="tbn" d="M-110,546 Q250,502 610,546"/><path id="tbc" d="M-60,594 H560"/></defs>` + box(-222, -212, 944, 846) + tri(sil, K)
        + p(FAN, 'url(#tbs)', 9, K) + clip('tb2', FAN, mir(range(n, i => cable(n - 1 - i)))) + p(FAN, 'none', 9, K)
        + p(TOW, 'url(#tbt)', 9, K) + p(CAP, Y, 8, K) + ln('M250,-120 V330', BD, 5) + range(5, i => ln(`M226,${-90 + i * 40} H274`, BD, 5))
        + p(BASE, 'url(#tbb)', 10, K) + clip('tb3', BASE, p('M-160,352 Q250,280 660,352 V398 Q250,326 -160,398 Z', BH, 8, K) + ln('M-150,386 Q250,314 650,386', BD, 7) + p(wave + 'V680 H-200 Z', BD) + ln(wave, BL, 9)) + p(BASE, 'none', 10, K)
        + nm(K, halo(K, 26), 7) + nm(K, halo(K, 22)) + nm('url(#tbl)')
        + onPath('tbc', 50, W, FN, 'TAMPA BAY', 380, halo(K, 14)); } };

  // ---------- Chicago: a beluga in the octagon of its aquarium ----------
  out['chicago_whales_2013.png'] = { colors: ['#12457A', '#C8102E', '#FFFFFF'],
    about: "Chicago does have whales. Two belugas were flown in for the new Oceanarium that the Shedd Aquarium opened in 1991 on the lakefront. The aquarium itself opened in 1930 in an eight-sided building of white marble, and the badge takes its eight sides. Belugas whistle, chirp and click so much that whalers called them the canaries of the sea. The bones of their necks are not joined together, as they are in most whales, so a beluga can turn its head to look at you. This one is singing. The red stars are from the city's flag.",
    svg: () => { const B = '#12457A', BL = '#2F7CC4', BH = '#8CC4EE', K = '#061A34', R = '#C8102E', RL = '#EE4458', RD = '#8A0A20', W = '#FFFFFF', S = '#D3E4F3', SD = '#93B4D3', SX = '#5D86AE', FN = 'Rockwell, serif" font-weight="800';
      const oct = r => 'M' + range(8, i => (i ? ' L' : '') + P(at(250, 250, r, 22.5 + i * 45))) + ' Z';
      const star6 = (x, y, q) => 'M' + range(12, i => (i ? ' L' : '') + P(at(x, y, i % 2 ? q * .5 : q, -90 + i * 30))) + ' Z';
      const BODY = 'M528,176 C510,164 498,146 494,120 C486,48 430,4 362,10 C300,16 262,54 250,104 C234,164 176,190 104,206 C56,216 18,230 -10,254 C-36,240 -58,206 -100,188 C-112,232 -92,262 -58,280 C-88,300 -104,334 -96,376 C-52,364 -20,330 6,304 C40,350 100,392 184,404 C290,418 380,388 420,316 C434,290 446,272 476,268 C512,264 534,246 532,222 C512,226 490,220 470,206 C494,204 516,196 528,176 Z';
      const MOUTH = 'M528,176 C516,196 492,204 452,200 C470,222 508,232 532,222 C538,206 536,190 528,176 Z';
      const FLIP = 'M286,322 C270,356 262,404 286,440 C330,436 372,396 380,346 C364,318 316,304 286,322 Z';
      const PAN = 'M-88,408 H588 L604,436 V520 L588,548 H-88 L-104,520 V436 Z';
      const sil = (c, w) => [oct(318), PAN].map(d => p(d, c, w, c)).join('') + g('translate(26 42) scale(.9)', p(BODY, c, w * 1.1, c) + p(MOUTH, c, w * 1.1, c));
      const nm = (f, e = '', dy = 0) => text(250, 520 + dy, 128, f, FN, 'WHALES', fit(620) + e);
      return `<defs>${lin('cwb', [[0, W], [.45, W], [.75, S], [1, SD]])}${lin('cwr', [[0, RL], [.4, R], [1, RD]])}<radialGradient id="cww" gradientUnits="userSpaceOnUse" cx="250" cy="180" r="250"><stop offset="0" stop-color="${BH}"/><stop offset=".55" stop-color="${BL}"/><stop offset="1" stop-color="${B}"/></radialGradient></defs>` + box(-140, -86, 780, 672) + tri(sil, K)
        + p(oct(318), B, 10, K) + p(oct(304), 'none', 7, W) + p(oct(238), 'url(#cww)', 10, K) + clip('cw1', oct(234), [70, 120, 170, 220, 270, 320, 370].map(r => `<circle cx="470" cy="190" r="${r}" fill="none" stroke="${W}" stroke-width="7" opacity=".4"/>`).join(''))
        + text(250, 19, 54, W, FN, 'CHICAGO', fit(212))
        + p(star6(484, 38, 26), R, 6, W) + p(star6(16, 38, 26), R, 6, W)
        + `<g transform="translate(26 42) scale(.9)">` + p(BODY, 'url(#cwb)', 10, K) + clip('cw2', BODY, p('M-10,300 C60,340 160,360 250,346 C340,330 384,292 404,250 C420,220 440,206 470,206 L540,226 L460,420 H-10 Z', S) + p('M10,320 C80,380 200,400 290,376 C370,352 404,320 424,280 L460,300 L420,430 H0 Z', SD) + ln('M250,120 C244,150 230,176 204,194', SD, 8) + ln('M282,128 C280,160 266,192 240,214', SD, 8) + ln('M-84,206 C-74,232 -56,252 -30,262 M-84,356 C-60,340 -40,318 -22,294', SD, 8) + ln('M428,132 C440,152 462,166 488,168', SD, 8))
        + p(MOUTH, RD, 8, K) + p('M474,206 C492,204 516,208 530,218 C512,226 490,220 474,206 Z', RL) + ln('M452,200 C442,196 436,188 436,180', K, 8)
        + p(FLIP, 'url(#cwb)', 9, K) + ln('M300,340 C290,370 288,396 296,418', SD, 7)
        + dot(404, 158, 14, K) + dot(409, 153, 5, W) + ln('M384,136 C396,128 412,128 424,136', SX, 7) + `<ellipse cx="398" cy="206" rx="20" ry="11" fill="${RL}" opacity=".35"/></g>`
        + p(PAN, 'url(#cwr)', 10, K) + ln('M-78,424 H578', '#FFB3BC', 6) + nm(K, halo(K, 24), 6) + nm(K, halo(K, 20)) + nm(W); } };

  // ---------- Santiago: the huaso and his horse ----------
  out['santiago_huasos_2013.png'] = { colors: ['#A51E2D', '#1F3A5F', '#FFFFFF'],
    about: "After the spur, the dance and the hat, the 2013 crest puts the huaso where he belongs, on his horse. Chilean rodeo was declared a national sport on January 10, 1962. Riders work in pairs, a collera, and drive a steer around the medialuna to stop it against a padded stretch of the wall. The rules ask for Chilean horses and for the huaso's traditional dress, so he rides in his chupalla and striped chamanto. Animal welfare groups object to the sport because of what it does to the steers. The shield is a football club's, as Santiago would have it.",
    svg: () => { const R = '#A51E2D', RL = '#D44052', RD = '#6E0F1B', N = '#1F3A5F', NL = '#3E6BA6', ND = '#12243E', K = '#0A1426', W = '#FFFFFF', S = '#D9E1EC', SD = '#98A9C2', SX = '#5F7696', Y = '#E9BE5E', YL = '#FBE2A0', YD = '#B98426', F = '#C98A5C', FD = '#96592F', BR = '#4A2A18', FN = 'Rockwell, serif" font-weight="800', FC = 'Rockwell, serif';
      const SH = 'M-20,-40 C70,-20 170,-30 250,-64 C330,-30 430,-20 520,-40 C530,120 532,280 516,430 C500,580 390,670 250,726 C110,670 0,580 -16,430 C-32,280 -30,120 -20,-40 Z';
      const T = 'translate(8 -14) scale(1.01)';
      const HB = 'M392,40 C398,28 404,18 410,0 C424,14 430,30 426,48 C442,66 458,86 476,106 C490,120 488,140 472,146 C456,152 444,146 434,138 C418,136 404,130 396,122 C388,140 390,166 402,200 C414,236 404,270 374,292 C342,320 300,330 262,350 C230,380 180,392 140,372 C100,350 92,300 118,262 C146,226 190,214 230,202 C262,192 284,168 296,130 C310,80 350,44 392,40 Z';
      const FL = 'M346,250 C388,266 430,268 466,258 C482,256 490,270 482,284 C468,300 454,318 448,336 L460,356 L424,364 C416,342 424,320 436,306 C404,318 366,318 330,304 Z';
      const FL2 = 'M384,214 C424,210 460,206 494,190 C510,186 520,200 512,214 C502,234 498,252 498,270 L512,288 L478,298 C468,278 470,256 478,238 C446,254 412,262 376,262 Z';
      const HL = 'M124,300 C104,360 148,400 188,412 C174,440 152,462 146,488 L128,512 L126,532 H172 C172,512 184,494 200,476 C226,450 246,424 248,396 C262,366 252,330 230,312 Z';
      const HL2 = 'M200,360 C230,396 262,408 290,420 C280,446 274,468 278,492 L266,514 L268,532 H312 C314,514 308,496 312,476 C322,450 338,430 332,406 C316,376 280,352 250,342 Z';
      const TA = 'M124,268 C74,240 22,262 2,312 C-12,350 -40,372 -72,376 C-40,404 20,408 56,376 C82,350 92,326 124,318 Z';
      const MANE = 'M392,40 C346,36 302,70 284,124 C274,160 256,178 236,192 C268,192 286,184 300,168 C300,180 296,190 290,200 C318,184 326,156 330,134 C338,142 340,150 340,160 C356,138 352,112 356,96 C364,102 368,108 370,116 C382,98 378,78 384,62 C392,66 396,70 400,76 C406,64 402,50 392,40 Z';
      const CH = 'M226,36 C262,30 288,52 296,88 C304,130 304,166 296,204 C262,226 222,232 186,220 C140,200 70,196 14,232 C10,196 20,164 40,140 C90,140 130,110 160,78 C180,56 200,40 226,36 Z';
      const LEG = 'M200,206 C246,196 290,206 304,236 C312,266 298,300 298,326 L330,344 L326,362 H266 C256,326 266,292 256,270 L204,256 Z';
      const ARM = 'M262,70 C286,72 300,94 312,118 C324,128 340,128 352,130 C364,134 362,152 350,154 C326,160 300,156 286,144 C268,126 256,104 262,70 Z';
      const FACE = 'M232,-22 H290 L298,8 L292,14 C294,30 284,44 262,44 C240,44 228,24 232,-22 Z';
      const BRIM = 'M154,-34 C190,-50 330,-52 372,-34 C384,-26 376,-14 360,-16 C310,-8 220,-8 168,-14 C150,-14 144,-26 154,-34 Z', CR = 'M212,-40 L220,-88 C240,-98 288,-98 306,-88 L314,-40 Z';
      const HO = [TA, FL2, HL2, HB, HL, FL, CH, LEG, ARM, FACE, BRIM, CR];
      const sil = (c, w) => p(SH, c, w, c) + g(T, HO.map(d => p(d, c, w, c)).join(''));
      const nm = (f, e = '', dy = 0) => text(250, 606 + dy, 98, f, FN, 'HUASOS', fit(366) + e);
      const hoof = d => p(d, SX, 7, K);
      const h = (id, d, inner) => p(d, 'url(#shw)', 9, K) + clip(id, d, inner);
      const rein = c => (w, d) => ln(d, c, w), BRI = 'M398,46 C404,70 410,96 400,122 M400,84 C420,92 440,96 452,82 M448,142 C446,126 454,112 466,98', REI = 'M446,134 C410,170 380,160 350,142';
      return `<defs>${lin('shw', [[0, W], [.5, W], [1, S]])}${lin('shn', [[0, NL], [.5, N], [1, ND]])}${lin('shr', [[0, RL], [.5, R], [1, RD]])}${lin('shy', [[0, YL], [.5, Y], [1, YD]])}<path id="sht" d="M96,632 Q250,712 404,632"/></defs>` + box(-96, -114, 692, 872) + tri(sil, K)
        + p(SH, 'url(#shn)', 10, K) + clip('sh1', SH, mir(`<rect x="-40" y="-80" width="74" height="840" fill="${R}"/><rect x="34" y="-80" width="16" height="840" fill="${W}"/>`) + p('M-60,512 H560 V760 H-60 Z', 'url(#shr)', 9, K) + p('M-60,512 H560 V530 H-60 Z', W, 8, K)) + p(SH, 'none', 10, K)
        + g(T,
          p(TA, 'url(#shn)', 9, K) + clip('sh2', TA, ln('M110,284 C70,270 34,290 20,330 C6,366 -20,384 -50,384 M110,304 C76,306 60,330 48,352 C30,376 4,388 -16,390', NL, 7)),
          h('sh3', FL2, p('M380,250 C430,250 470,230 500,206 L520,220 L490,300 L370,290 Z', SD) + hoof('M470,272 L520,268 V310 H460 Z')),
          h('sh4', HL2, p('M200,350 C260,400 300,400 300,430 L284,540 H250 L250,420 Z', SD) + hoof('M250,506 H330 V540 H250 Z')),
          h('sh5', HB, p('M396,122 C388,150 398,200 384,240 C360,290 300,300 250,330 C200,370 160,360 110,330 L130,400 L280,380 L430,290 L410,130 Z', S) + p('M404,200 C400,250 350,290 280,322 C240,340 220,372 160,376 L280,400 L430,280 Z', SD)),
          h('sh6', HL, p('M116,330 C130,380 190,400 206,420 C180,450 160,470 150,520 L110,530 L90,340 Z', SD) + hoof('M110,502 H190 V540 H110 Z')) + p('M150,268 C190,250 230,270 240,318 L170,360 L136,320 Z', W),
          h('sh7', FL, p('M330,296 C390,306 440,300 476,272 L490,290 L440,370 H410 L420,312 L330,330 Z', SD) + hoof('M414,336 L470,330 V372 H414 Z')) + p('M340,244 C360,250 376,262 380,280 L336,298 Z', W),
          p(MANE, 'url(#shn)', 8, K) + ln('M372,56 C336,62 310,96 302,130 C296,152 284,170 272,180', NL, 6),
          rein(K)(13, BRI) + rein(R)(6, BRI),
          p('M424,70 C432,66 440,72 442,80 C434,84 426,80 424,70 Z', K) + p('M466,118 C474,116 478,122 476,128 C470,130 466,126 466,118 Z', K) + ln('M450,140 C456,140 462,138 466,134', K, 5),
          rein(K)(11, REI) + rein(RL)(5, REI),
          // the rider
          p(LEG, 'url(#shn)', 9, K) + clip('sh8', LEG, p('M250,268 H330 V346 H250 Z', BR) + p('M250,336 H340 V370 H250 Z', K)) + ln('M258,346 l-26,6', K, 12) + p('M' + range(16, i => (i ? ' L' : '') + P(at(226, 352, i % 2 ? 12 : 23, i * 22.5))) + ' Z', YL, 6, K) + dot(226, 352, 5, K),
          p(CH, 'url(#shr)', 9, K) + clip('sh9', CH, [[0, W, 11], [16, N, 13], [32, Y, 7], [74, W, 7], [88, N, 13], [102, W, 7]].map(([o, c, w]) => ln(`M${n1(228 + o * .72)},${n1(20 + o * .1)} C${n1(236 + o * .7)},${n1(110 + o * .2)} ${n1(150 + o * 1.3)},${n1(150 + o * .55)} ${n1(-10 + o)},${n1(168 + o * .75)}`, c, w)).join('') + ln('M18,222 C70,194 140,196 190,214 C230,226 264,220 294,200', Y, 10) + ln('M292,60 C300,120 298,170 290,210', RD, 10)) + p(CH, 'none', 9, K),
          p(ARM, W, 8, K) + p('M330,124 C344,120 366,128 364,144 C358,160 336,158 326,152 Z', F, 7, K) + ln('M284,98 C290,118 304,130 318,136', S, 7),
          p(FACE, F, 8, K) + p('M232,-10 H250 L248,18 C244,20 238,20 234,14 Z', BR) + p('M262,14 C274,4 292,8 300,20 C288,24 272,26 262,14 Z', BR) + dot(280, 3, 4.5, K) + ln('M268,32 h12', FD, 5),
          p(CR, 'url(#shy)', 9, K) + p('M212,-42 L215,-62 H311 L314,-42 Z', R, 6, K) + p(BRIM, 'url(#shy)', 9, K) + ln('M170,-30 C220,-40 310,-40 356,-30', YL, 6) + ln('M228,-80 H298 M224,-70 H302', YD, 4))
        + nm(K, halo(K, 24), 5) + nm(K, halo(K, 20)) + nm(W)
        + onPath('sht', 40, YL, FC, 'SANTIAGO', 230, ' font-weight="800"'); } };

  // ---------- Columbus: a clipper with a buck for a figurehead ----------
  out['columbus_clippers_2013.png'] = { colors: ['#14523B', '#F4B92F', '#FFFFFF'],
    about: "For the 2013 mark Columbus has given its clipper a figurehead from home, under the bow and all in gold: a white-tailed buck, the state animal of Ohio since 1988. He is a buckeye too. The Ohio buckeye, the state tree, is said to be named for its nut, dark brown with a light spot, which looks like the eye of a deer. The first mark had that nut on its sail. Now the deer has come out in front, and the name is on the bow behind him.",
    svg: () => { const G = '#14523B', GL = '#2E8A64', GH = '#7CC8A2', GD = '#0B3324', K = '#051C13', Y = '#F4B92F', YL = '#FFDC7A', YH = '#FFF3C8', YD = '#C07F12', YX = '#7E4F08', W = '#FFFFFF', C = '#FFF9EA', S = '#DDE6DC', SD = '#A9C0B0', FN = 'Rockwell, serif" font-weight="800', FC = 'Rockwell, serif';
      const HULL = 'M-176,196 C40,222 240,196 404,96 C424,86 442,98 438,120 C426,236 372,344 270,440 H-150 C-186,360 -192,270 -176,196 Z';
      const NECK = 'M352,122 C414,112 448,72 466,22 C474,0 490,-14 510,-18 C526,-20 542,-14 556,-2 C584,18 616,32 646,42 C662,48 664,68 648,78 C622,90 586,88 558,84 C546,104 550,136 560,168 C572,212 544,250 502,272 C460,292 420,310 384,350 C400,270 392,180 352,122 Z';
      const EAR = 'M504,-4 C482,-24 446,-26 418,-8 C436,18 474,26 502,16 Z';
      const LEG1 = 'M506,214 C552,196 604,202 634,228 C644,240 636,254 620,252 C600,266 580,290 564,316 L536,304 C546,282 558,264 572,250 C548,252 520,262 486,280 Z';
      const LEG2 = 'M470,262 C516,250 560,262 584,292 C592,306 582,318 568,314 C548,326 526,346 508,370 L482,356 C494,336 508,322 522,310 C498,310 470,318 440,334 Z';
      const A1 = tube([[506, -14], [474, -66], [470, -136], [516, -196], [592, -214]], [30, 28, 25, 20, 8]), A2 = tube([[524, -16], [540, -60], [566, -100], [616, -124], [668, -122]], [26, 24, 21, 17, 8]);
      const tine = (a, b, c, w) => tube([a, b, c], [w, w * .8, 5]).d;
      const TN = [tine([476, -60], [440, -84], [424, -134], 20), tine([472, -130], [444, -166], [440, -218], 20), tine([506, -186], [496, -224], [510, -266], 18)], TN2 = [tine([562, -98], [562, -132], [584, -166], 17), tine([612, -124], [622, -150], [646, -170], 14)];
      // square sails, full of wind from the left
      const sail = (y0, y1, a, b) => `M${40 - a},${y0} C60,${y0 + 10} ${40 + a * .6},${y0 + 8} ${40 + a},${y0 - 10} C${40 + a + 40},${y0 + (y1 - y0) * .35} ${40 + b + 44},${y0 + (y1 - y0) * .65} ${40 + b + 6},${y1 - 10} C${40 + b * .5},${y1 - 28} ${40 - b * .4},${y1 - 26} ${40 - b},${y1} C${40 - b + 34},${y0 + (y1 - y0) * .65} ${40 - a + 32},${y0 + (y1 - y0) * .35} ${40 - a},${y0} Z`;
      const SA = [sail(-300, -196, 92, 132), sail(-176, -44, 146, 190), sail(-22, 142, 200, 246)];
      const MAST = 'M30,-340 H50 V220 H30 Z', PEN = 'M48,-352 C88,-372 112,-340 158,-356 L142,-332 L160,-312 C118,-298 90,-326 48,-312 Z';
      const SEA0 = 'M-226,420 C-196,384 -150,388 -126,414 C-104,434 -78,430 -60,412 C-36,386 4,386 28,412 C46,430 74,430 92,412 C116,386 156,386 180,412 C200,430 226,428 246,404 C280,364 340,348 392,368 C372,372 362,386 364,402 C388,392 420,398 440,420';
      const SEA = SEA0 + ' C462,470 440,548 380,556 C200,580 0,580 -170,556 C-232,546 -252,470 -226,420 Z';
      const sil = (c, w) => [...SA, MAST, PEN, HULL, NECK, EAR, LEG1, LEG2, A1.d, A2.d, ...TN, ...TN2, SEA].map(d => p(d, c, w, c)).join('');
      const nm = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">` + onPath('ccn', 132, f, FN, 'CLIPPERS', 530, e) + '</g>';
      const cloth = (id, d, y0, y1, b) => p(d, 'url(#ccs)', 9, K) + clip(id, d, p(`M${40 - b - 40},${y1 + 10} C${40 - b * .3},${y1 - 60} ${40 + b * .4},${y1 - 50} ${40 + b + 60},${y1 - 30} V${y1 + 20} H${40 - b - 40} Z`, SD) + [-.5, 0, .5].map(k => ln(`M${40 + k * b * .8},${y0} Q${40 + k * b + 40},${(y0 + y1) / 2} ${40 + k * b},${y1}`, S, 5)).join(''));
      const antler = (a, t, id) => t.map(d => p(d, 'url(#ccy)', 8, K)).join('') + p(a.d, 'url(#ccy)', 8, K) + clip(id, a.d, t.map(d => p(d, Y)).join('') + ln(a.side(-.3, .02, .8), YH, 5));
      return `<defs>${lin('ccs', [[0, W], [.6, C], [1, S]])}${lin('ccg', [[0, GL], [.4, G], [1, GD]])}${lin('ccy', [[0, YL], [.5, Y], [1, YD]])}${lin('ccw', [[0, GH], [.4, GL], [1, G]])}<path id="ccn" d="M-164,356 C20,382 210,358 372,252"/><path id="ccc" d="M-160,524 Q105,556 370,524"/></defs>` + box(-280, -382, 976, 990) + tri(sil, K)
        + p(MAST, YX, 8, K) + p(PEN, Y, 8, K) + cloth('cc1', SA[0], -300, -196, 132) + cloth('cc2', SA[1], -176, -44, 190) + cloth('cc3', SA[2], -22, 142, 246)
        + antler(A2, TN2, 'cc4')
        + p(LEG1, YD, 9, K) + ln('M540,222 C574,212 606,218 624,236', Y, 8)
        + p(HULL, 'url(#ccg)', 10, K) + clip('cc5', HULL, range(5, i => ln(`M-200,${254 + i * 42} C40,${286 + i * 42} 260,${250 + i * 40} 440,${130 + i * 44}`, i % 2 ? GD : GL, 5)) + p('M-200,184 C40,214 240,186 404,84 L446,80 V126 L416,120 C250,222 40,250 -200,222 Z', Y, 7, K) + ln('M-190,200 C40,226 240,198 420,96', YH, 6)) + p(HULL, 'none', 10, K)
        + p(LEG2, 'url(#ccy)', 9, K) + ln('M500,276 C530,274 556,284 570,300', YH, 7)
        + p(NECK, 'url(#ccy)', 10, K) + clip('cc6', NECK, p('M560,84 C540,110 548,150 552,190 C550,240 480,260 400,330 L384,360 H600 V80 Z', YD) + ln('M388,132 C440,116 472,80 486,30', YH, 10) + range(4, i => ln(`M${480 + i * 6},${110 + i * 38} q-20,16 -46,18`, YX, 6)) + range(3, i => ln(`M${430 + i * 6},${150 + i * 40} q-10,12 -28,16`, YX, 6)))
        + antler(A1, TN, 'cc7')
        + p(EAR, 'url(#ccy)', 9, K) + p('M492,2 C474,-10 450,-12 434,-6 C450,8 474,12 492,8 Z', YX)
        + p('M536,16 C546,6 562,8 570,20 C560,28 544,28 536,16 Z', K) + dot(552, 14, 4, W) + ln('M528,8 C540,-4 558,-4 572,8', YX, 6) + p('M638,40 C656,42 664,54 658,66 C646,66 638,54 638,40 Z', K) + ln('M648,74 C626,72 606,66 592,58', YX, 6)
        + nm(K, halo(K, 24), 6) + nm(K, halo(K, 20)) + nm(W)
        + p(SEA, 'url(#ccw)', 10, K) + clip('cc8', SEA, ln(SEA0, W, 26) + ln('M-200,470 q24,-20 48,0 t48,0 M320,470 q24,-20 48,0 t48,0', GH, 8)) + p(SEA, 'none', 10, K)
        + onPath('ccc', 72, K, FC, 'COLUMBUS', 430, ' font-weight="800"' + halo(K, 20)) + onPath('ccc', 72, YL, FC, 'COLUMBUS', 430, ' font-weight="800"'); } };
  return out;
};
