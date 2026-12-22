// The 1977 alternate marks (cap insignia, sleeve patches, mascot heads) of Buenos Aires, Busan, Sapporo, Edinburgh, Newark and
// Peking. Same rules as logos/sixties.js: a different idea each, built on the city's own craft and history, no pinned baseball, no
// banner. `data-edge` marks the outline.
module.exports = () => {
  const out = {};
  const flip = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const p = (d, fill, w, stroke) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const f = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
  const ln = (d, c, w, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
  const edge = (d, fill, w, stroke) => `<path data-edge="" d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const n1 = v => v.toFixed(1);
  const pol = (cx, cy, r, a) => `${n1(cx + r * Math.cos(a))},${n1(cy + r * Math.sin(a))}`;
  const rnd = seed => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const at = (x, y, a, k, s) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${k})">${s}</g>`;

  // ---------- Buenos Aires: the rastra ----------
  out['buenos_aires_gauchos_alt_1977.png'] = { colors: ['#791730', '#FFE300'], about: 'A gaucho wore his savings at his waist. The rastra is the silver buckle of his wide leather belt: a big center piece with short chains, each ending in a coin. The cap insignia is one, with the club\'s letters in the middle and a sun like the one on Argentina\'s flag on each coin. It says nothing of the times, and in 1977 nothing safe could. The armed forces had seized power on 24 March 1976, and the same day threatened up to ten years in prison for publishing anything meant to discredit them. They were kidnapping, torturing and killing thousands of people and denying it. On 30 April 1977 mothers of the disappeared went to the Plaza de Mayo to ask where their children were, and they kept coming back. The dictatorship lasted until December 1983. The commission that followed it listed 8,960 people still missing, and human rights groups put the number far higher.',
    svg: () => { const M = '#791730', Md = '#4A0A1B', Ml = '#A03350', Y = '#FFE300', Yd = '#C99A00', S = '#E4E8EC', Sm = '#B4BCC5', Sd = '#6D7783', K = '#22060D';
      const B = 'M32,92 C54,84 70,84 92,92 Q170,70 250,64 Q330,70 408,92 C430,84 446,84 468,92 C478,146 478,196 470,250 C478,304 478,354 468,408 C446,416 430,416 408,408 Q330,430 250,436 Q170,430 92,408 C70,416 54,416 32,408 C22,354 22,304 30,250 C22,196 22,146 32,92 Z';
      const tool = flip(ln('M116,118 C150,100 190,100 204,92 M116,382 C150,400 190,400 204,408', Ml, 6) + [[132, 128, -20], [168, 114, -10], [132, 372, 200], [168, 386, 190]].map(([x, y, a]) => at(x, y, a, 1, f('M0,12 C-12,4 -10,-10 0,-16 C10,-10 12,4 0,12 Z', Ml))).join(''));
      const chain = (x1, y1, x2, y2, n) => { const a = Math.atan2(y2 - y1, x2 - x1) * 57.3; return ln(`M${x1},${y1} L${x2},${y2}`, K, 22) + range(n, i => { const t = (i + 0.5) / n; return at(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, a, 1, i % 2 ? ln('M-9,0 H9', S, 7) : `<ellipse rx="12" ry="7.5" fill="none" stroke="${S}" stroke-width="5"/>`); }); };
      const coin = (x, y) => dot(x, y, 41, S, 7, K) + range(28, i => ln(`M${pol(x, y, 32.5, i * 0.2244)} L${pol(x, y, 36, i * 0.2244)}`, Sd, 2.4)) + dot(x, y, 30, M, 3, Sd)
        + range(12, i => i % 2 ? ln(`M${pol(x, y, 15, i * 0.5236)} L${pol(x, y, 25, i * 0.5236)}`, Y, 4) : f(`M${pol(x, y, 14, i * 0.5236 - 0.32)} L${pol(x, y, 27, i * 0.5236)} L${pol(x, y, 14, i * 0.5236 + 0.32)} Z`, Y)) + dot(x, y, 14, Y, 2.5, M) + dot(x - 4.5, y - 3, 1.9, M) + dot(x + 4.5, y - 3, 1.9, M) + ln(`M${x - 5},${y + 5} q5,4 10,0`, M, 2.4);
      const side = chain(166, 194, 112, 160, 3) + chain(138, 250, 100, 250, 3) + chain(166, 306, 112, 340, 3) + [[80, 146], [68, 250], [80, 354]].map(c => coin(...c)).join('');
      // chased silver rosette
      const pet = range(16, i => at(250, 250, i * 22.5, 1, p('M-25,-108 C-30,-134 -12,-142 0,-148 C12,-142 30,-134 25,-108 Z', i % 2 ? Sm : S, 6, K) + ln('M0,-114 V-134 M-10,-114 L-8,-128 M10,-114 L8,-128', Sd, 3.2)));
      const rope = range(40, i => at(250 + 106 * Math.cos(i * 0.15708), 250 + 106 * Math.sin(i * 0.15708), i * 9 + 60, 1, `<ellipse rx="10" ry="5.4" fill="${i % 2 ? Y : '#F4CE00'}" stroke="${K}" stroke-width="2.4"/>`));
      // the letters, B over A as a cattle brand interlocks them
      const LB = 'M196,196 H232 C270,196 270,246 232,246 H214 M232,246 C278,246 278,304 232,304 H196 M212,196 V304', LA = 'M230,330 L272,204 H288 L326,330 M216,330 H246 M310,330 H342 M250,290 H308';
      const ov = (d, c) => ln(d, K, 29) + ln(d, c, 17);
      const letters = `<g transform="translate(252 250) scale(.93) translate(-266 -262)">${ov(LA, S)}${ov(LB, Y)}</g>`;
      return edge(B, Md, 12, K) + f(B, M) + ln('M46,106 C62,100 78,100 92,107 Q170,84 250,78 Q330,84 408,107 C422,100 438,100 454,106 C462,156 462,200 455,250 C462,300 462,344 454,394 C438,400 422,400 408,393 Q330,416 250,422 Q170,416 92,393 C78,400 62,400 46,394 C38,344 38,300 45,250 C38,200 38,156 46,106 Z', Y, 4, ' stroke-dasharray="10 9"')
        + tool + flip(side) + `<g transform="translate(250 250) scale(.84) translate(-250 -250)">${dot(250, 250, 138, K) + pet + dot(250, 250, 113, K) + rope + dot(250, 250, 97, M, 6, K) + dot(250, 250, 90, 'none', 3, Yd) + letters}</g>`;
    } };

  // ---------- Busan: the thief of Jagalchi ----------
  out['busan_seagulls_alt_1977.png'] = { colors: ['#FF6600', '#E6E6E6'], about: 'Jagalchi, on Busan\'s harbor, is the largest fish market in South Korea. During and after the Korean War, refugees and women who had lost their husbands sold fish there to stay alive, and the women who run its stalls are known all over the country as the Jagalchi ajimae, the aunties of Jagalchi. This gull works the same market. It has a mackerel it did not pay for and a stallkeeper\'s kerchief knotted under its chin, orange for the club and printed with camellias, the flower of the city. A sleeve patch with no words, since nobody in Busan needs it explained.',
    svg: () => { const O = '#FF6600', Od = '#C24A00', Y = '#FFB52E', N = '#14263A', W = '#FFFFFF', G = '#D3D9DE', Gd = '#98A6B2', T = '#2F7F95', Td = '#174B60', R = '#D9263A';
      const HD = 'M304,150 C290,72 214,28 142,52 C66,78 34,152 48,232 C56,280 50,322 22,372 L64,366 L48,424 L98,398 L98,458 L146,414 L164,474 L204,418 L238,464 L262,408 L300,424 C300,384 318,350 328,306 Z';
      const UB = 'M296,182 C350,170 412,172 448,196 C470,212 476,240 466,266 C454,250 436,240 408,238 C370,235 330,240 296,236 Z', LB = 'M296,234 C330,246 366,254 412,274 C424,280 422,290 410,293 C372,298 328,296 300,284 Z';
      const KC = 'M142,52 C66,78 34,152 48,232 C54,268 64,292 84,316 C128,352 200,366 258,350 L276,330 C206,322 164,276 164,214 C164,152 206,104 270,86 C244,60 194,38 142,52 Z';
      const KN = 'M250,330 C236,344 240,366 258,370 C276,372 290,358 284,340 C278,326 262,322 250,330 Z', T1 = 'M250,358 C226,374 206,398 200,434 L230,420 L244,444 C250,412 262,388 272,366 Z', T2 = 'M268,364 C276,386 292,404 318,416 L320,390 L346,390 C328,372 306,354 280,346 Z';
      // the fish, along its own axis, head at the right
      const FB = 'M-150,0 C-110,-34 -20,-50 60,-42 C108,-36 142,-18 160,4 C142,24 104,38 56,42 C-20,46 -110,28 -150,0 Z', FT = 'M-138,0 C-164,-12 -186,-34 -198,-56 C-172,-46 -156,-30 -146,-12 L-146,12 C-156,30 -172,46 -198,56 C-186,34 -164,12 -138,0 Z', FF = 'M20,-44 C10,-64 -10,-72 -24,-70 C-20,-58 -22,-50 -24,-40 Z M-10,42 C-18,58 -32,64 -44,62 C-40,52 -42,44 -46,36 Z';
      const fish = p(FT, T, 7, N) + p(FF, T, 7, N) + p(FB, '#E9F0F2', 7, N) + clip('bu77f', FB, f('M-170,-60 H180 V4 C120,-6 20,-10 -170,2 Z', T) + range(12, i => ln(`M${-118 + i * 21},-52 q12,12 0,22 q-10,10 2,22`, Td, 7)) + ln('M-140,12 C-60,26 40,26 100,18', Gd, 5)) + ln(FB, N, 7) + ln('M100,-36 C86,-14 86,14 98,34', N, 6) + p('M78,2 C62,-4 48,2 40,12 C54,18 70,16 80,10 Z', T, 4, N) + dot(126, -8, 9.5, W, 4, N) + dot(127, -8, 4, N) + ln('M158,5 C148,8 140,9 132,9', N, 5);
      const F = s => `<g transform="translate(388 262) rotate(79) scale(.96)">${s}</g>`;
      const cam = (x, y, k, a = 0) => at(x, y, a, k, range(5, i => at(0, 0, i * 72, 1, p('M0,-4 C-15,-8 -17,-28 0,-30 C17,-28 15,-8 0,-4 Z', W, 2.5, Od))) + dot(0, 0, 8.5, Y, 2.5, Od) + dot(-3, -2, 1.6, Od) + dot(3, -1, 1.6, Od) + dot(0, 3.5, 1.6, Od));
      const sil = (c, w) => [HD, UB, LB, KC, T1, T2].map(d => p(d, c, w, c)).join('') + F([FB, FT, FF].map(d => p(d, c, w / 0.96, c)).join(''));
      return box(-6, 14, 498, 484) + sil(N, 44) + sil(W, 24) + p(HD, W, 8, N) + clip('bu77h', HD, f('M20,340 C90,372 190,384 262,366 L300,440 L160,490 L20,440 Z', G) + ln('M80,360 l-6,34 M124,372 l0,42 M168,384 l8,46 M214,388 l12,36 M286,376 l-4,26', Gd, 6)) + ln(HD, N, 8)
        + p(LB, Od, 8, N) + F(fish) + p(UB, Y, 8, N) + clip('bu77b', UB, f('M296,176 C350,170 400,174 440,198 L436,206 C400,190 350,188 296,194 Z', '#FFE0A0') + f('M414,160 C426,190 424,220 410,250 L432,256 C446,226 446,196 436,170 Z', N) + f('M436,170 C446,196 446,226 432,256 L490,290 V160 Z', R)) + ln(UB, N, 8) + ln('M338,206 q14,-7 24,0', N, 6)
        + dot(244, 178, 27, Y, 7, N) + dot(251, 180, 13, N) + dot(256, 174, 4.5, W) + ln('M200,136 L284,164', N, 14)
        + ln('M190,236 q14,9 28,4 M202,264 q14,9 28,2 M226,290 q12,8 24,2', Gd, 5)
        + p(T1, O, 8, N) + p(T2, O, 8, N) + p(KC, O, 8, N) + clip('bu77k', KC, cam(112, 116, 1.3, 10) + cam(190, 76, 0.95, 40) + cam(98, 214, 1.15, 50) + cam(142, 292, 1.1, 0) + [[62, 160], [146, 60], [144, 170], [92, 274], [142, 240], [196, 334], [236, 78], [76, 84]].map(([x, y]) => dot(x, y, 5, Y)).join('')) + ln('M258,98 C206,116 174,158 174,214 C174,268 208,310 262,327', Y, 5) + ln(KC, N, 8)
        + p(KN, O, 8, N) + ln('M256,340 q4,12 2,22 M270,336 q4,10 2,22', Od, 5) + ln('M238,386 q-14,14 -18,30 M288,372 q10,12 24,18', Od, 5);
    } };

  // ---------- Sapporo: the carved bear ----------
  out['spporo_fighters_alt_1977.png'] = { colors: ['#0071BC', '#EE9C21'], about: 'The carved wooden bear is the souvenir of Hokkaido. It began at Yakumo, where Marquis Yoshichika Tokugawa, who had seen farmers sell carved bears in Switzerland, urged the settlers to do the same, and in 1924 a fair was held for their work. Ainu carvers took it up too, some to earn a living after the state had taken away their hunting and fishing, and the bear became tied to their name. The Ainu honor the brown bear as Kimun Kamuy, the god of the mountains. The mascot head for the Fighters is cut the same way, every hair a stroke of the gouge.',
    svg: () => { const B = '#0071BC', N = '#0B2540', W = '#FFFFFF', L = '#F6C36B', O = '#EE9C21', M = '#C8741A', D = '#8A4A12', DD = '#3E1D07', C = '#FFF4DC', WD = '#A65D18';
      const H = 'M250,62 C218,58 188,64 164,78 C146,40 88,34 64,72 C42,108 58,150 92,164 C76,186 66,206 62,228 L46,244 L60,264 L40,288 L60,304 L48,334 L76,342 L76,372 L106,376 L116,406 L146,402 L164,432 L190,424 L210,452 H250 Z';
      const EAR = 'M136,92 C124,66 92,66 82,90 C74,112 86,132 104,138 C110,120 120,104 136,92 Z';
      const R = rnd(2024); let gr = '';
      // gouge strokes: each a short leaf-shaped cut, light on one side, running outward from the muzzle
      for (let r = 118; r < 282; r += 21) { const n = Math.round(r * 0.125); for (let i = 0; i < n; i++) { const a = Math.PI / 2 + (i + (Math.round(r / 21) % 2) * 0.5 + R() * 0.3) * Math.PI / n, x = 250 + r * Math.cos(a), y = 262 + r * Math.sin(a) * 0.98, k = n1(0.8 + R() * 0.45);
        gr += at(x, y, a * 57.3 + (R() - 0.5) * 16, k, f('M-17,0 C-8,-8 8,-8 18,0 C8,7 -8,7 -17,0 Z', [M, D, '#7A3F10', M][Math.floor(R() * 4)]) + ln('M-14,-2 C-6,-8 6,-8 15,-2', '#E0A04A', 2.8)); } }
      const half = p(H, WD, 4, WD) + clip('sa77h', H, f('M20,320 C70,392 170,420 250,430 V500 H20 Z', D) + gr) + p(EAR, D, 6, DD) + ln('M96,120 L112,92 M106,128 L124,98', M, 5)
        // brow and eye
        + p('M242,214 C222,196 188,176 150,178 C140,186 142,198 152,204 C182,206 206,220 226,244 Z', M, 6, DD) + ln('M160,190 C188,192 212,204 230,222', L, 4.5) + p('M158,214 C176,208 200,220 212,242 C194,250 168,242 158,214 Z', C, 6, DD) + dot(189, 231, 10, B, 4, N) + dot(186, 228, 3, W)
        // forehead planes
        + p('M250,86 L226,96 L214,150 L234,196 L250,204 Z', M, 5, DD) + ln('M240,108 V186 M228,122 L230,168', L, 4.5);
      const MUZ = 'M250,210 C222,212 206,236 194,268 C170,276 150,300 152,330 C156,362 186,372 214,364 C224,374 238,376 250,376 Z', MO = 'M250,342 C226,346 200,352 176,348 C176,396 208,432 250,434 Z';
      const mouth = p('M250,336 C222,340 192,344 162,338 C158,398 196,450 250,452 Z', M, 7, DD) + p(MO, N, 6, DD) + p('M250,392 C226,390 206,398 200,410 C214,424 232,430 250,430 Z', B, 4, N)
        + p('M184,346 L196,388 L212,350 Z', C, 4, DD) + p('M216,350 L222,366 L232,350 Z M235,350 L240,364 L250,350 Z', C, 3, DD) + p('M206,414 L210,382 L226,420 Z', C, 4, DD);
      const muz = p(MUZ, L, 7, DD) + f('M194,268 C170,276 150,300 152,330 C156,350 170,362 188,366 C176,340 178,300 206,280 Z', O) + ln('M212,250 L226,232 M206,268 L222,258', M, 5) + ln('M174,318 h1 M186,334 h1 M192,308 h1 M204,324 h1', DD, 8) + ln('M164,300 q8,-12 20,-16', C, 5);
      const nose = p('M250,252 C226,250 208,256 204,270 C204,292 230,308 250,310 C270,308 296,292 296,270 C292,256 274,250 250,252 Z', N, 6, DD) + ln('M218,268 C228,260 242,260 250,261', '#7FB6DE', 6) + ln('M250,310 V342', DD, 8) + flip(f('M216,280 C222,274 232,276 236,286 C230,292 220,290 216,280 Z', '#04121F'));
      const S = (c, w) => flip(p(H, c, w, c));
      return box(4, 3, 492, 490) + S(N, 46) + S(W, 32) + S(B, 18) + flip(half) + flip(mouth) + flip(muz) + nose;
    } };

  // ---------- Edinburgh: a luckenbooth of unicorns ----------
  out['edinburgh_unicorns_alt_1977.png'] = { colors: ['#5B1A3A', '#B9C0C8'], about: 'The luckenbooths were the locked booths, shops that could be shut up at night, beside St Giles\' Kirk on Edinburgh\'s High Street. Their name passed to the silver heart brooch, often two hearts under a crown, that Scots gave as a love token and at weddings. Hearts of this kind were made all over Scotland, but it is Edinburgh\'s name they carry. In the cap insignia two unicorns bow their necks to make the heart. Their horns cross as the arms of St Andrew\'s cross do, over the crown, and a thistle stands between them. The orange stones are cairngorms, the smoky quartz of the Highlands.',
    svg: () => { const M = '#5B1A3A', Md = '#2A0819', Ml = '#8C3A62', S = '#E6EAEE', Sm = '#B9C0C8', Sd = '#6F7985', O = '#F37A03', Ol = '#FFB868', W = '#FFFFFF';
      // the left unicorn: the neck is half the heart
      const NK = 'M250,482 C196,436 92,372 52,282 C22,212 34,132 90,100 C112,86 136,84 156,92 L150,150 C120,150 104,172 106,206 C110,268 172,330 250,392 Z';
      const HDD = 'M122,86 C146,74 174,80 192,100 C204,130 216,164 236,194 C246,210 244,230 232,240 C220,250 204,248 194,238 C182,238 172,232 168,220 C158,204 146,196 130,188 C108,176 98,150 102,122 Z';
      const HORN = 'M146,90 L176,120 L378,-26 Z', EAR = 'M126,92 C116,70 118,48 128,34 C142,46 152,66 152,88 Z';
      const LOCK = 'M14,-34 C-16,-38 -36,-16 -31,8 C-28,24 -36,36 -48,42 C-20,50 8,38 16,10 Z', LK = [[206, 432, -52, 0.8], [168, 402, -46, 0.95], [130, 366, -40, 1.02], [98, 322, -30, 1.08], [74, 272, -16, 1.1], [62, 218, 0, 1.1], [68, 164, 18, 1.05], [94, 118, 42, 0.95]];
      const mane = LK.map(([x, y, a, k]) => at(x, y, a, k, p(LOCK, Sm, 6 / k, Md) + ln('M4,-22 C-16,-18 -22,-4 -18,12 C-16,24 -20,32 -26,36', Sd, 4 / k))).join('');
      const beast = p(NK, S, 8, Md) + clip('ed77n', NK, ln('M250,470 C196,424 104,364 68,280 C44,212 56,150 100,122', W, 12) + ln('M250,404 C166,336 94,270 90,204 C90,178 98,160 112,150', Sm, 16) + range(11, i => { const t = i / 10, x = 104 + 128 * t * t + 10 * t, y = 224 + 168 * t; return ln(`M${n1(x)},${n1(y)} l${n1(-20 + 6 * t)},${n1(14 + 8 * t)}`, Sd, 4); })) + ln(NK, Md, 8) + mane
        + p(EAR, S, 7, Md) + f('M129,50 C124,66 126,78 132,88 L142,84 C142,70 138,58 129,50 Z', Ml) + p(HDD, S, 8, Md) + f('M194,238 C182,238 172,232 168,220 C158,204 146,196 130,188 C114,180 106,166 104,150 C122,168 150,176 172,192 C186,204 194,220 210,234 Z', Sm)
        + p('M150,128 C158,118 172,120 178,130 C172,138 158,140 150,128 Z', W, 4, Md) + dot(166, 129, 6, Md) + ln('M142,116 C154,106 170,106 182,116', Md, 6) + dot(226, 212, 4.5, Md) + ln('M194,236 C204,232 212,224 216,218', Md, 5) + ln('M118,150 C126,164 142,170 154,166', Sd, 5) + ln('M196,134 L214,172', W, 6)
        + p('M140,84 C158,74 180,84 190,104 C176,106 162,102 152,96 Z', Sm, 6, Md);
      const horn = p(HORN, S, 7, Md) + clip('ed77o', HORN, range(9, i => ln(`M${156 + i * 23},${66 - i * 14} q20,14 22,44`, Sd, 4.5)));
      const HEART = 'M250,482 C196,436 92,372 52,282 C22,212 34,132 90,100 C150,64 210,90 250,150 Z';
      const crown = `<g transform="translate(250 34) scale(.9) translate(-250 -148)">` + p('M196,176 L186,120 L212,140 L228,104 L250,134 L272,104 L288,140 L314,120 L304,176 Z', S, 7, Md) + p('M194,170 H306 V192 H194 Z', Sm, 7, Md) + [[186, 118], [228, 102], [272, 102], [314, 118]].map(([x, y]) => dot(x, y, 7.5, W, 4.5, Md)).join('') + [218, 250, 282].map(x => dot(x, 181, 6.5, O, 3, Md)).join('') + p('M250,146 L261,157 L250,168 L239,157 Z', O, 3.5, Md) + '</g>';
      const thistle = ln('M250,388 V318', Md, 18) + ln('M250,384 V318', S, 8) + flip(p('M248,372 C224,372 204,356 192,332 L212,336 L206,314 L228,326 L232,310 C244,326 250,346 248,372 Z', S, 6, Md) + ln('M242,360 C230,352 220,344 212,338', Sd, 4)) + p('M214,272 C206,252 206,234 212,220 L226,240 L234,214 L250,238 L266,214 L274,240 L288,220 C294,234 294,252 286,272 Z', O, 6, Md) + ln('M228,248 V266 M242,244 V266 M258,244 V266 M272,248 V266', Ol, 4.5) + p('M210,276 C214,262 286,262 290,276 C292,304 274,322 250,322 C226,322 208,304 210,276 Z', S, 6, Md) + clip('ed77t', 'M213,276 C214,264 286,264 287,276 C290,302 272,319 250,319 C228,319 210,302 213,276 Z', range(6, i => ln(`M${196 + i * 24},260 l44,62 M${304 - i * 24},260 l-44,62`, Sd, 4)));
      const G = x => `<g transform="translate(250 490) scale(.87) translate(-250 -482)">${x}</g>`, CR = 'M202,72 L193,10 L230,-8 H270 L307,10 L298,72 L250,110 Z', GAP = 'M150,150 L250,46 L350,150 L250,330 Z';
      const sil = (c, w) => p(CR, c, w, c) + G(sil0(c, w / 0.87)), sil0 = (c, w) => p(HEART, c, w, c) + p(GAP, c, w, c) + flip([NK, HORN, EAR, HDD].map(d => p(d, c, w, c)).join('') + LK.map(([x, y, a, k]) => at(x, y, a, k, p(LOCK, c, w / k, c))).join(''));
      const inner = 'M250,398 C170,330 104,270 100,204 C100,150 160,140 250,190 C340,140 400,150 400,204 C396,270 330,330 250,398 Z';
      const gem = (x, y, r) => dot(x, y, r + 5, Sm, 5, Md) + dot(x, y, r, O) + f(`M${x - r * 0.6},${y - r * 0.1} L${x},${y - r * 0.75} L${x + r * 0.6},${y - r * 0.1} Z`, Ol);
      return box(4, -26, 492, 540) + sil(M, 38) + sil(W, 20) + sil(Md, 9) + G(p(GAP, M, 4, M) + f(inner, M) + range(7, i => ln(`M250,300 L${pol(250, 300, 190, -0.45 - i * 0.374)}`, Ml, 3)) + `<g transform="translate(250 396) scale(.86) translate(-250 -388)">${thistle}</g>` + flip(beast) + flip(horn) + flip(gem(76, 236, 10) + gem(142, 350, 10)) + gem(250, 438, 13)) + crown;
    } };

  // ---------- Newark: three peppers ----------
  out['newark_peppers_alt_1977.png'] = { colors: ['#233F94', '#EE9C21'], about: 'Three frying peppers, red, orange and green, laid out to make an N. Newark\'s own sandwich, the Italian hot dog, goes back to 1932 and a shop at 14th Avenue and 9th Street: pizza bread packed with hot dogs, fried potatoes, onions and peppers. These are just out of the pan, blistered and shining. The cap insignia needs no other word.',
    svg: () => { const N = '#233F94', K = '#101C48', W = '#FFFFFF', G = '#3C8F3A', Gl = '#8CC75A';
      // a pepper hanging from its cap at 0,0: long and wrinkled, tapering to a bent tip
      const body = 'M0,-2 C24,-16 56,-10 62,22 C70,62 56,96 58,138 C60,186 50,232 36,276 C28,304 14,330 -14,346 C-10,322 -16,300 -26,276 C-44,232 -58,186 -58,138 C-58,96 -70,60 -62,22 C-56,-10 -24,-16 0,-2 Z';
      const stem = 'M-34,-6 C-22,-20 -14,-22 -11,-32 C-10,-50 -18,-60 -28,-70 L-6,-84 C10,-68 14,-50 12,-32 C16,-22 26,-18 34,-6 C22,2 14,-2 8,8 C2,0 -4,0 -10,8 C-16,-2 -24,2 -34,-6 Z';
      const pep = (id, c, d, l) => p(body, c, 9, K) + clip(id, body, f('M64,0 C72,60 40,120 40,170 C38,240 10,300 -14,346 L80,340 V0 Z', d) + ln('M20,10 C30,50 18,90 20,140 C20,180 12,220 0,256', d, 8) + ln('M-20,24 C-26,60 -14,96 -18,150', d, 6)
        + [[-32, 118, 9, 15], [32, 78, 8, 12], [16, 226, 8, 11]].map(([x, y, a, b]) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#3A1608" opacity=".62"/><ellipse cx="${x - 2}" cy="${y - 3}" rx="${a * 0.45}" ry="${b * 0.45}" fill="#7A3A14" opacity=".8"/>`).join('')
        + ln('M-46,30 C-50,58 -40,82 -42,96 M-42,150 C-40,176 -34,196 -28,210', l, 11)) + ln(body, K, 9) + p(stem, G, 8, K) + ln('M-14,-68 C-2,-56 2,-44 0,-22', Gl, 6);
      const A = [[112, 104, 2, 1], [404, 410, 135.5, 1.03], [396, 104, -3, 1]];
      const sil = (c, w) => A.map(q => at(...q, p(body, c, w, c) + p(stem, c, w, c))).join('');
      return box(10, -4, 500, 496) + sil(K, 58) + sil(N, 46) + sil(W, 24) + at(...A[1], pep('nw77b', '#EE9C21', '#C26A10', '#FFE1A0')) + at(...A[0], pep('nw77a', '#DB2A2A', '#9C1420', '#FFB0A0')) + at(...A[2], pep('nw77c', '#4FA03C', '#2A6B2E', '#C6EC94'));
    } };

  // ---------- Peking: the bird on the flag ----------
  out['peking_phoenix_alt_1977.png'] = { colors: ['#A3182D', '#F2B01E'], about: 'A badge in the shape of a red flag, with the gold star of the Communist state. It is kept as a record of its time, not in praise of it. Billions of badges of Mao Tse-tung were made during the Cultural Revolution, which he began in 1966. In August and September of that year, by an official count of 1980, 1,772 people were killed in Peking as Red Guards went from school to school and house to house, and 33,695 homes were ransacked. Across China the dead are put at anywhere from hundreds of thousands to two million. Mao died on 9 September 1976, his closest allies, the Gang of Four, were arrested within a month, and in August 1977 the Party declared it over. In 1981 it admitted the decade had been a disaster for the country. The phoenix of the 1973 badge now has the colors of cloisonné, enamel laid between bent copper wires, an old craft of the capital\'s workshops, and its tail has begun to fly past the edge of the flag.',
    svg: () => { const R = '#A3182D', Rl = '#C62A3C', Rd = '#6E0A1C', G = '#F2B01E', K = '#3A0610', T = '#1E9E9A', Tl = '#7FD6CC', B = '#1F4E9E', Bl = '#6FA6E0', W = '#FFF8E8';
      const FL = 'M66,44 C132,8 210,14 278,42 C346,70 410,68 474,36 C462,96 462,150 470,206 C476,250 474,290 464,330 C404,364 340,362 276,336 C210,310 140,308 80,340 C70,240 64,140 66,44 Z';
      const folds = clip('pk77f', FL, f('M150,0 C190,120 170,240 190,360 L262,360 C232,240 250,120 226,0 Z', Rl) + f('M350,0 C380,120 362,260 384,400 L440,400 C420,260 432,120 416,0 Z', Rl) + f('M60,0 H92 C86,120 96,240 104,360 H60 Z', Rd, ' opacity=".6"') + f('M270,0 C296,120 280,240 300,380 L330,380 C312,240 326,120 306,0 Z', Rd, ' opacity=".55"'));
      const star = (x, y, r) => `M${Array.from({ length: 10 }, (_, i) => pol(x, y, i % 2 ? r * 0.382 : r, -Math.PI / 2 + i * Math.PI / 5)).join(' L')} Z`;
      const wire = (d, c, w = 5) => p(d, c, w + 5, K) + p(d, c, w, G);
      // feathers: enamel cells between gold wires
      const plume = (x, y, a, k, c, c2) => at(x, y, a, k, wire('M0,0 C-20,-36 -20,-92 0,-128 C20,-92 20,-36 0,0 Z', c) + f('M0,-34 C-9,-58 -9,-86 0,-106 C9,-86 9,-58 0,-34 Z', c2) + ln('M0,-8 V-104', G, 3.5));
      const wing = (x, y, a0, da, ks) => ks.map((k, i) => plume(x, y, a0 + da * i, k, [T, B, T][i % 3], [Tl, Bl, W][i % 3])).join('');
      const tail = d => ln(d, K, 27) + ln(d, G, 18) + ln(d, T, 10) + ln(d, Tl, 3.5, ' stroke-dasharray="1 13"');
      const TL = ['M212,268 C170,300 146,346 158,392 C164,418 186,430 206,420', 'M226,280 C214,330 226,384 262,418 C286,440 316,446 336,432', 'M246,276 C268,320 314,350 356,372 C388,390 414,392 432,376'];
      const EY = 'M0,14 C-26,4 -28,-26 0,-50 C28,-26 26,4 0,14 Z', eyes = [[208, 418, 78, 1], [338, 430, 74, 1.05], [434, 374, 52, 1.05]];
      const eye = (x, y, a, k) => at(x, y, a, k, wire(EY, B) + dot(0, -14, 13, G, 3, K) + dot(0, -14, 6.5, W) + ln('M-14,-30 q14,-12 28,0', Tl, 4));
      const BD = 'M356,142 C338,166 320,180 304,206 C290,246 262,286 214,286 C202,270 204,244 218,222 C240,190 274,176 296,152 C304,134 312,112 332,102 C350,96 366,106 368,122 Z';
      const scales = clip('pk77b', BD, range(12, j => range(9, i => { const x = 200 + i * 24 + (j % 2) * 12, y = 292 - j * 16; return `<path d="M${x - 12},${y} a12,13 0 0 1 24,0" fill="${(i + j) % 3 ? W : Tl}" stroke="${G}" stroke-width="3.5"/>`; })));
      const PL = 'M44,40 L58,40 L92,488 L76,488 Z', FN = 'M50,40 C34,30 34,14 50,-2 C66,14 66,30 50,40 Z';
      const bird = () => far + TL.map(tail).join('') + eyes.map(e => eye(...e)).join('') + p(BD, W, 13, K) + scales + ln(BD, G, 6)
        + near
        + range(3, i => at(334, 100, -50 + i * 26, 1, ln('M0,0 C-4,-14 -4,-24 0,-32', K, 11) + ln('M0,0 C-4,-14 -4,-24 0,-32', G, 5) + dot(0, -36, 7.5, i === 1 ? Tl : W, 4.5, K))) + p('M360,106 C376,102 392,110 394,126 C384,121 374,124 364,128 Z', G, 5, K) + dot(344, 119, 7.5, K) + dot(346, 117, 2.6, W) + p('M352,136 C350,150 356,160 366,162 C370,150 366,140 360,134 Z', '#E0405A', 4, K);
      const far = wing(308, 204, 58, 17, [0.88, 1.0, 0.98, 0.86]), near = wing(290, 210, -108, 16, [0.92, 1.06, 1.14, 1.1, 1.12, 1.1, 0.94]);
      return box(26, -10, 460, 510) + p(FL, K, 26, K) + ln(TL.join(' '), K, 46) + eyes.map(([x, y, a, k]) => at(x, y, a, k, p(EY, K, 26, K))).join('') + p(`${PL} ${FN}`, K, 20, K) + p(FL, G, 12, G) + f(FL, R) + folds + ln(FL, K, 5) + p(star(116, 92, 36), G, 6, K) + p(PL, G, 7, K) + p(FN, G, 7, K) + bird();
    } };

  return out;
};
