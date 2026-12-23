// Three national crests for the 1996 World Baseball Classic (CLASSIC.md, data/classic-crests.json): South Africa after apartheid,
// Brazil under its flag of 27 stars, and Saudi Arabia, each the crest of a baseball team built on its country's own emblem.
// `data-edge` marks the outline the renderer trims to.
module.exports = ({ star }) => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const ln = (d, c, w) => p(d, 'none', w, c);
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const polar = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)];
  const cubic = ([a, b, c, d], t) => { const u = 1 - t, f = i => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i], g = i => 3 * u * u * (b[i] - a[i]) + 6 * u * t * (c[i] - b[i]) + 3 * t * t * (d[i] - c[i]), l = Math.hypot(g(0), g(1)) || 1; return [f(0), f(1), g(0) / l, g(1) / l]; };
  const off = ([x, y, tx, ty], a, c) => `${n1(x + tx * a - ty * c)},${n1(y + ty * a + tx * c)}`;
  // A band along a cubic whose half width at t is w(t); `a` and `b` pick a part of it (-1 to 1) for its light and dark sides.
  const band = (c, w, a = -1, b = 1, m = 40) => { const L = [], R = []; for (let i = 0; i <= m; i++) { const t = i / m, q = cubic(c, t); L.push(off(q, 0, w(t) * a)); R.push(off(q, 0, w(t) * b)); } return 'M' + L.join(' L') + ' L' + R.reverse().join(' L') + ' Z'; };
  const mir = g => `<g transform="translate(500 0) scale(-1 1)">${g}</g>`;
  const both = g => g + mir(g);
  const text = (x, y, size, fam, t, w, c, sw, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" font-weight="bold" fill="${c}" stroke="${c}" stroke-width="${sw}" stroke-linejoin="round" text-anchor="middle" textLength="${w}" lengthAdjust="spacingAndGlyphs"${extra}>${t}</text>`;
  // Baseball stitches along a cubic: n little v's, `a` long and `c` wide.
  const stitches = (c, n, a, w, col, sw, t0 = .05, t1 = .95) => ln(range(n, i => { const q = cubic(c, t0 + (t1 - t0) * i / (n - 1)); return `M${off(q, -a, -w)} L${off(q, a, 0)} L${off(q, -a, w)} `; }), col, sw);

  // ---------- South Africa: the protea in the fork of the new flag ----------
  out['wbc_rsa_1994.png'] = { colors: ['#E03C31', '#007749', '#001489', '#FFB81C'],
    about: 'Apartheid ended at the ballot box. From April 26, 1994 South Africans of every color voted together for the first time, and Nelson Mandela became president. The flag of six colors flew from April 27, in place of the orange, white and blue one of 1928. The crests before this one belonged to the old order. That of 1929 was a protea too, in the old flag\'s colors, and that of 1960 the springbok, the badge of national teams that only white players could make. The crest was first worn at the Classic of March 1996. The green Y of the flag, where two roads meet and go on as one, has become the stem and leaves of a new king protea, the national flower, with the flag\'s red and blue on either side, its black and gold in the fork, and stitches up the heart of the bloom. After 1994 the protea took over from the springbok as the badge of national teams, all but rugby\'s.',
    svg: () => { const K = '#0B0B0D', W = '#FFFFFF', S = '#D5DAE6', R = '#E03C31', Rl = '#FF7A66', Rd = '#9C1A1C', G = '#007749', Gl = '#2FAE72', Gd = '#004C30', B = '#001489', Bl = '#2F49C8', Bd = '#000A52', Y = '#FFB81C', Yl = '#FFDF7E', Yd = '#D98400';
      const cx = 250, cy = 322;
      // one pointed bract: angle, length, half width; and its lit half
      const br = (a, l, h, r0 = 40) => { const P = (r, s) => { const [x, y] = polar(cx, cy, r, a), n = (a + 90) * Math.PI / 180; return n1(x + Math.cos(n) * s) + ',' + n1(y + Math.sin(n) * s); };
        return { d: `M${P(r0, -h * .5)} C${P(l * .5, -h * 1.2)} ${P(l * .78, -h * 1.05)} ${P(l, 0)} C${P(l * .78, h * 1.05)} ${P(l * .5, h * 1.2)} ${P(r0, h * .5)} Z`, lit: `M${P(r0, 0)} L${P(l, 0)} C${P(l * .78, (a < -90 ? -1 : 1) * -h * 1.05)} ${P(l * .5, (a < -90 ? -1 : 1) * -h * 1.2)} ${P(r0, (a < -90 ? -1 : 1) * -h * .5)} Z`, rib: `M${P(l * .5, 0)} L${P(l * .9, 0)}` }; };
      const row = (n, a, l, h, dl = 0) => Array.from({ length: n }, (_, i) => { const u = n === 1 ? 0 : i / (n - 1) * 2 - 1; return [u, br(-90 + u * a, l - dl * u * u, h)]; }).sort((p, q) => Math.abs(q[0]) - Math.abs(p[0])).map(q => q[1]);
      const A = row(12, 80, 318, 33, 46), C = row(11, 70, 262, 31, 34), D = row(8, 58, 208, 27, 26);
      const draw = (r, m, l, rb) => r.map(q => p(q.d, m, 9, K) + p(q.lit, l) + ln(q.rib, rb, 4)).join('');
      // the arms of the Y are two leaves, its foot the stem
      const ARM = [[250, 400], [180, 372], [70, 352], [-40, 236]], aw = t => t < .5 ? 27 + 14 * Math.sin(t * Math.PI) : 41 * Math.pow(Math.max(0, 1 - Math.pow((t - .5) * 2, 2.2)), .75);
      const arm = band(ARM, aw), STEM = 'M221,384 H279 V520 L250,534 L221,520 Z';
      const PAN = 'M-22,300 C40,350 130,372 236,392 V532 C150,528 60,512 6,484 C-14,440 -26,370 -22,300 Z';
      const F = 'Impact, DejaVu Sans, Arial, sans-serif';
      const nm = (x, t, w, c, sw, dy = 0) => text(x, 490 + dy, 104, F, t, w, c, sw, ' transform="rotate(' + (x < 250 ? 3 : -3) + ' ' + x + ' 450)"').replace('font-weight="bold"', 'font-weight="400"');
      const DOME = 'M184,330 C164,240 196,140 250,92 C304,140 336,240 316,330 Q250,356 184,330 Z';
      const sil = (c, w) => A.map(q => p(q.d, c, w, c)).join('') + both(p(arm, c, w, c) + p(PAN, c, w, c)) + p(STEM, c, w, c);
      const s1 = [[212, 306], [208, 236], [222, 172], [250, 122]], s2 = [[288, 306], [292, 236], [278, 172], [250, 122]];
      return box(-62, -30, 624, 592) + sil(K, 46) + sil(W, 32) + sil(K, 16)
        + p('M-22,262 L250,400 L522,262 L470,200 L250,80 L30,200 Z', K)
        + draw(A, Rd, R, K) + draw(C, R, Rl, Rd) + draw(D, Yd, Y, Yl)
        + p(DOME, W, 9, K) + clip('rsa94d', DOME, p('M250,90 C290,150 300,240 288,320 H340 V90 Z', S) + range(7, i => { const y = 146 + i * 30; return ln(`M150,${y + 30} L250,${y - 14} L350,${y + 30}`, '#B9C1D4', 4); }) )
        + p(DOME, 'none', 9, K) + stitches(s1, 8, 6, 12, K, 11, .04, .8) + stitches(s2, 8, 6, 12, K, 11, .04, .8) + stitches(s1, 8, 6, 12, R, 6.5, .04, .8) + stitches(s2, 8, 6, 12, R, 6.5, .04, .8)
        + p(PAN, R, 9, K) + clip('rsa94p', PAN, p('M-30,280 V330 C60,372 150,392 240,408 V380 Z', Rl) + p('M-10,440 C60,486 150,506 240,512 V540 H-20 Z', Rd))
        + mir(p(PAN, B, 9, K) + clip('rsa94q', PAN, p('M-30,280 V330 C60,372 150,392 240,408 V380 Z', Bl) + p('M-10,440 C60,486 150,506 240,512 V540 H-20 Z', Bd)))
        + both(p(arm, W, 30, K) + p(arm, W, 14, W) + ln('M' + ARM[0] + ' C' + ARM.slice(1).join(' '), W, 2)
          + clip('rsa94a', 'M-90,190 L-40,236 L70,352 L180,372 L250,400 V300 L60,120 Z', p(arm, Y, 14, Y)))
        + p(STEM, W, 24, K) + p(STEM, W, 10, W)
        + both(p(arm, G) + p(band(ARM, aw, .08, .95), Gl) + p(band(ARM, aw, -1, -.55), Gd)) + p(STEM, G) + p('M221,392 H236 V526 L221,520 Z', Gl) + p('M266,392 H279 V520 L264,527 Z', Gd) + p('M210,378 L250,398 L290,378 L276,440 H224 Z', G)
        + both(ln('M244,404 C180,376 76,352 -20,254', K, 5) + ln('M178,376 L168,354 M130,358 L122,332 M82,334 L78,308 M150,366 L130,384 M100,344 L78,356 M54,316 L34,320', K, 4))
        + ln('M250,404 V506', K, 5)
        + nm(116, 'SOUTH', 196, K, 14, 3) + nm(116, 'SOUTH', 196, W, 1) + nm(384, 'AFRICA', 200, K, 14, 3) + nm(384, 'AFRICA', 200, W, 1) + clip('rsa94w', 'M-20,462 C60,472 150,478 250,482 C350,478 440,472 520,462 V540 H-20 Z', nm(116, 'SOUTH', 196, '#C9D0E0', 1) + nm(384, 'AFRICA', 200, '#C9D0E0', 1)); } };

  // ---------- Brazil: the jaguar over the starry globe ----------
  out['wbc_bra_1993.png'] = { colors: ['#FFDF00', '#009C3B', '#002776'],
    about: 'A law of May 11, 1992, two months after that year\'s Classic, let the flag change with the map, and it went from 23 stars to 27: one for each of the 26 states and one for the Federal District. The four new ones are Amapá, Roraima, Rondônia and Tocantins. The crest shows only the five of the Southern Cross. The last two crests put the whole flag on a shield. Here the onça-pintada, the jaguar, climbs over the yellow diamond and gets its claws into the blue globe, which is stitched like a baseball, with the country\'s name on the white band where the flag says Ordem e Progresso. The crest was first worn in March 1996. By then the jaguar was also on the 50-real note, from the new money of 1994.',
    svg: () => { const K = '#071426', W = '#FFFFFF', S = '#D3DEEE', Y = '#FFC61A', Yl = '#FFE873', Yd = '#E58E0C', C = '#FFF6D8', Cd = '#EBD6A0', G = '#009C3B', Gl = '#3CCB62', Gd = '#00602B', B = '#002776', Bl = '#2C5FC4', Bd = '#00154A', O = '#8A4A08';
      const RH = 'M250,-44 L540,232 Q556,248 540,264 L262,510 Q250,520 238,510 L-40,264 Q-56,248 -40,232 Z';
      const HEAD = 'M250,14 C222,14 204,18 186,28 C168,2 134,-8 112,8 C92,26 98,60 116,80 C104,104 100,128 104,150 L84,172 L102,184 L88,208 L112,216 L106,238 L136,240 C152,262 172,282 196,294 C214,304 232,308 250,308 C268,308 286,304 304,294 C328,282 348,262 364,240 L394,238 L388,216 L412,208 L398,184 L416,172 L396,150 C400,128 396,104 384,80 C402,60 408,26 388,8 C366,-8 332,2 314,28 C296,18 278,14 250,14 Z';
      const gl = [250, 374, 164], GL = `M${gl[0] - gl[2]},${gl[1]} a${gl[2]},${gl[2]} 0 1 0 ${2 * gl[2]},0 a${gl[2]},${gl[2]} 0 1 0 ${-2 * gl[2]},0 Z`;
      const BAND = 'M70,404 C150,322 340,312 436,412 L436,488 C340,392 150,398 70,478 Z';
      const PAW = 'M40,250 C52,214 96,198 134,214 C166,226 184,252 184,284 C186,312 172,330 152,332 C140,342 118,340 110,328 C92,336 72,326 70,308 C52,302 36,278 40,250 Z';
      const F = 'Arial Black, DejaVu Sans, Arial, sans-serif';
      const word = (c, w, dy = 0) => `<path id="bra93t${w}${dy}" d="M92,${442 + dy} C170,${376 + dy} 325,${370 + dy} 412,${444 + dy}" fill="none"/><text font-family="${F}" font-size="70" font-weight="900" fill="${c}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"><textPath href="#bra93t${w}${dy}" startOffset="50%" text-anchor="middle" textLength="292" lengthAdjust="spacingAndGlyphs">BRASIL</textPath></text>`;
      // a rosette: a broken ring of black around a darker gold
      const ros = (x, y, r, a = 0, sy = .8) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(1 ${sy})">` + dot(0, 0, r * .8, Yd) + `<circle r="${r}" fill="none" stroke="${K}" stroke-width="${n1(r * .62)}" stroke-dasharray="${n1(r * 1.5)} ${n1(r * .6)}"/></g>`;
      const spot = (x, y, r, a = 0) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${n1(r * .62)}" transform="rotate(${a} ${x} ${y})" fill="${K}"/>`;
      const sil = (c, w) => p(RH, c, w, c) + p(HEAD, c, w, c) + dot(...gl, c, w, c) + both('<g transform="translate(2 66) scale(.8)">' + p(PAW, c, w / .8, c) + '</g>');
      const paw = i => p(PAW, Y, 13, K) + clip('bra93p' + i, PAW, i === 'a' ? p('M30,240 C60,210 110,200 150,226 L120,250 C90,236 60,246 50,280 Z', Yl) : p('M30,240 V330 H120 C80,310 60,290 56,240 Z', Yd)) + ros(84, 244, 12, -30) + ros(118, 236, 12, 10) + ros(150, 254, 12, 40) + spot(66, 272, 8, -60) + spot(100, 270, 8, 0) + spot(130, 274, 8, 20) + ln('M108,326 C104,312 104,302 108,292 M150,330 C146,316 144,306 146,294', K, 8) + p('M78,312 L84,338 L98,324 Z M120,328 L130,354 L142,332 Z M160,324 L174,344 L178,318 Z', W, 6, K);
      const st = (x, y, r) => star(x, y, r, W, 4, Bd);
      const s1 = [[118, 440], [150, 470], [166, 500], [166, 548]], s2 = [[108, 330], [140, 344], [166, 336], [190, 312]];
      return box(-78, -74, 656, 638) + sil(K, 46) + sil(W, 32) + sil(K, 16)
        + p(RH, G, 10, K) + clip('bra93r', RH, p('M250,-44 L-60,248 H250 Z', Gl) + p('M560,248 L250,540 V248 Z', Gd) + ln(RH, K, 50) + ln(RH, '#FFDF00', 36) + ln('M250,-40 L-46,244', '#FFF27A', 14) + ln('M546,254 L252,528', Yd, 14))
        + dot(...gl, B, 12, K) + clip('bra93g', GL, p('M80,200 H260 C180,260 140,340 150,460 L60,460 Z', Bl) + p('M420,300 C420,420 340,500 220,524 H440 V300 Z', Bd)
          + both([s1, s2].map(c => ln('M' + c[0] + ' C' + c.slice(1).join(' '), W, 4)).join('') + stitches(s1, 7, 5, 11, W, 5.5, .22, .86)) + p(BAND, W, 9, K) + p('M330,300 C370,320 410,350 440,400 V480 C410,436 380,410 340,388 Z', S))
        + word(K, 8, 2) + word(G, 0) 
        + st(250, 513, 19) + st(250, 434, 16) + st(212, 466, 17) + st(290, 462, 17) + st(277, 492, 10)
        + dot(...gl, 'none', 12, K)
        + p(HEAD, Y, 11, K) + clip('bra93h', HEAD, p('M250,0 C190,10 140,60 120,110 C104,150 110,190 130,220 L90,240 V0 Z', Yl) + p('M372,84 C384,130 376,200 330,250 L330,290 H424 V84 Z', Yd)
          + both(p('M126,206 C142,184 170,180 196,196 C186,226 200,262 220,284 H150 L100,230 Z', C)) + p('M364,196 C356,240 320,270 270,290 L270,310 H330 L380,250 Z', Cd) + p('M170,268 C196,300 304,300 330,268 L330,312 H170 Z', Cd))
        // ears
        + both(p('M176,34 C160,14 134,6 120,18 C106,34 112,60 126,76 C138,58 154,44 176,34 Z', K) + p('M160,34 C148,24 134,22 128,30 C122,42 126,54 132,62 C140,50 148,42 160,34 Z', '#E9A36A'))
        // coat
        + ros(250, 42, 11, 0, 1) + both(ros(216, 48, 10, -20, 1) + ros(184, 58, 11, 20) + spot(236, 72, 7, 60) + spot(212, 80, 7, 40) + spot(190, 86, 7, 20) + spot(236, 96, 6, 70) + ros(148, 88, 12, -50) + ros(130, 120, 11, -70) + ros(124, 154, 10, -80) + spot(152, 114, 7, -50) + spot(148, 192, 7, 20) + spot(134, 186, 6, -60) + spot(154, 214, 7, 30) + spot(172, 232, 7, 35))
        // brow, eyes
        + both(p('M146,146 L228,154 L234,182 C208,196 168,190 154,168 Z', C, 6, K) + p('M154,140 L228,166 C214,188 172,184 154,140 Z', '#A5F06A', 6, K) + dot(196, 165, 8.5, K) + dot(192, 162, 3, W) + p('M144,122 C172,122 204,132 234,162 L228,168 C200,150 172,141 148,140 Z', K, 5, K) + ln('M222,166 L230,184', K, 8))
        // nose and muzzle
        + p('M236,118 C230,140 226,166 214,190 H250 V112 Z', Yl) + p('M264,118 C270,140 274,166 286,190 H262 C264,166 262,140 256,114 Z', Yd) + both(ln('M218,214 V214', K, 1))
        + both(p('M172,226 C188,216 214,226 250,226 V262 C230,250 212,250 196,262 C182,258 170,244 172,226 Z', '#7A0F1C')) + p('M182,238 C196,276 220,290 250,290 C280,290 304,276 318,238 C296,228 204,228 182,238 Z', '#6B0A18', 8, K) + p('M210,276 C222,254 278,254 290,276 C280,288 220,288 210,276 Z', '#F2705F', 5, K) + both(p('M212,282 L222,250 L236,286 Z', W, 5, K)) + both(p('M250,204 C238,192 210,188 190,200 C172,212 168,234 180,246 C200,254 228,250 250,238 Z', C, 8, K)) + both(p('M190,246 L204,280 L216,247 Z', W, 5, K)) + mir(p('M246,234 C228,246 204,248 186,240 C200,236 228,234 246,222 Z', Cd)) 
        + p('M212,186 C224,176 276,176 288,186 C286,204 266,216 250,220 C234,216 214,204 212,186 Z', '#D8604E', 7, K) + p('M222,187 C234,182 262,182 270,186 C262,192 236,194 222,187 Z', '#F6A08A') + ln('M250,220 V238', K, 7) + both(p('M222,202 C228,196 236,198 238,204 C232,208 226,208 222,202 Z', K) + dot(204, 218, 3.6, K) + dot(192, 228, 3.6, K) + dot(210, 234, 3.6, K))
        
        // paws on the ball
        + '<g transform="translate(2 66) scale(.8)">' + paw('a') + '</g>' + mir('<g transform="translate(2 66) scale(.8)">' + paw('b') + '</g>'); } };

  // ---------- Saudi Arabia: the oryx whose horns are the two swords ----------
  out['wbc_ksa_1996.png'] = { colors: ['#006C35', '#FFFFFF'],
    about: 'The kingdom\'s emblem since 1950 is a palm between two swords. Here the swords are the horns of an Arabian oryx, with white baseball stitches in place of the rings that run up a real horn. The oryx had been hunted out of the wild by the early 1970s. Saudi Arabia began breeding it in 1986, let the first ones go in the fenced reserve of Mahazat as-Sayd in 1990, and in 1995 opened a second home for them with no fence, Uruq Bani Ma\'arid, at the edge of the Empty Quarter. The name is in Arabic (السعودية) and English. As on the crest before it, the declaration of faith on the flag is left off, out of respect.',
    svg: () => { const K = '#0A1712', W = '#FFFFFF', S = '#DCE3DE', Sd = '#A9B8AF', G = '#006C35', Gl = '#1F9A57', Gd = '#00431F', Y = '#E3B04B', Yl = '#FFE09A', Yd = '#A8741C', H = '#26302C', Hl = '#6E7F77', E = '#5A3A22';
      const HORN = [[226, 214], [186, 150], [84, 90], [50, -46]], hw = t => 27 * Math.pow(1 - t, .6) + .5;
      const FAN = 'M250,240 L226,214 C186,150 84,90 50,-46 C170,-104 330,-104 450,-46 C416,90 314,150 274,214 Z';
      const HEADP = 'M250,176 C222,176 200,190 192,214 C182,240 180,262 188,286 C196,318 204,350 206,378 C206,404 226,418 250,418 C274,418 294,404 294,378 C296,350 304,318 312,286 C320,262 318,240 308,214 C300,190 278,176 250,176 Z';
      const EAR = 'M196,226 C168,196 120,184 76,196 C92,232 138,254 190,250 Z', NECK = 'M186,270 C176,320 160,360 130,420 H370 C340,360 324,320 314,270 Z';
      const PL = 'M10,388 Q18,380 30,382 C110,396 180,402 250,402 C320,402 390,396 470,382 Q482,380 490,388 L512,450 L478,548 C400,570 320,578 250,578 C180,578 100,570 22,548 L-12,450 Z';
      const F = 'Times New Roman, DejaVu Sans, Arial', ar = (c, w, dy = 0) => `<text x="250" y="${492 + dy}" direction="rtl" lang="ar" font-family="${F}" font-size="128" font-weight="bold" fill="${c}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" text-anchor="middle">السعودية</text>`;
      const fr = [[-90, 118, 0], [-128, 126, -14], [-52, 126, 14], [-162, 128, -26], [-18, 128, 26], [-198, 100, -26], [18, 100, 26]].map(([a, l, b]) => { const [x, y] = polar(250, 62, l, a - b * .2), [u, v] = polar(250, 62, l * .6, a + (b ? -b * -.9 : 0)); const c0 = [250, 62]; const m = b < 0 ? 1 : -1; return [c0, polar(250, 62, l * .35, a + m * (b ? 14 : 0)), polar(250, 62, l * .75, a + m * (b ? 12 : 0)), [x, y + Math.abs(b) * .9]]; });
      const fw = t => 20 * Math.sin(Math.PI * Math.min(1, .16 + t * .84)) ** .8 + .4;
      const TR = 'M241,66 H259 C260,110 264,150 272,196 H228 C236,150 240,110 241,66 Z';
      const sil = (c, w) => p(FAN, c, w, c) + both(p(band(HORN, hw), c, w + 6, c) + p(EAR, c, w, c)) + p(NECK, c, w, c) + p(PL, c, w, c);
      return box(-46, -124, 592, 736) + sil(K, 46) + sil(W, 32) + sil(K, 16)
        + p(FAN, G, 10, K) + clip('ksa96f', FAN, range(9, i => { const a = -128 + i * 9.5, [x, y] = polar(250, 230, 380, a), [u, v] = polar(250, 230, 380, a + 4.75); return p(`M250,230 L${n1(x)},${n1(y)} L${n1(u)},${n1(v)} Z`, Gl); }) + ln('M50,-46 C170,-104 330,-104 450,-46', Y, 26) + ln('M50,-30 C170,-88 330,-88 450,-30', K, 6))
        // the palm of the kingdom's emblem
        + p(TR, Y, 8, K) + clip('ksa96t', TR, p('M252,60 H290 V200 H252 Z', Yd) + ln(range(7, i => `M226,${80 + i * 18} L250,${92 + i * 18} L274,${80 + i * 18} `), K, 4))
        + [5, 6, 3, 4, 1, 2, 0].map(i => { const c = fr[i]; return p(band(c, fw), Y, 10, K) + p(band(c, fw, -1, 0), Yl) + p(band(c, fw, .35, 1), Y) + ln('M' + c[0].map(n1) + ' C' + c.slice(1).map(q => q.map(n1)).join(' '), K, 4) + ln(range(5, j => { const q = cubic(c, .3 + j * .14); return `M${off(q, 5, -10)} L${off(q, -3, 0)} L${off(q, 5, 10)} `; }), K, 3); }).join('')
        + [[232, 78], [268, 78], [250, 84], [240, 92], [260, 92]].map(([x, y]) => dot(x, y, 9, Yd, 4, K) + dot(x - 2, y - 3, 3, Yl)).join('')
        // neck and ears
        + p(NECK, W, 10, K) + clip('ksa96n', NECK, p('M250,270 H380 V430 H300 Z', S) + p('M186,290 C200,340 216,380 210,430 H290 C284,380 300,340 314,290 L300,430 H200 Z', Sd))
        + both(p(EAR, W, 10, K) + p('M184,232 C160,212 128,202 98,206 C116,228 150,240 184,240 Z', E) + p('M184,232 C160,212 128,202 98,206 C124,212 154,222 184,240 Z', '#8E6440'))
        + p(PL, G, 11, K) + clip('ksa96p', PL, p('M-20,376 H520 V404 C330,426 170,426 -20,404 Z', Gl) + p('M-20,512 C170,536 330,536 520,512 V590 H-20 Z', Gd) + ln('M-20,512 C170,536 330,536 520,512', Y, 5))
        // the horns
        + both(p(band(HORN, hw), H, 22, K) + p(band(HORN, hw), H, 9, W) + p(band(HORN, hw), H) + p(band(HORN, hw, -.75, -.25), Hl)
          + ln(range(9, i => { const t = .1 + i * .07, q = cubic(HORN, t), h = hw(t) * .82; return `M${off(q, -4, -h)} L${off(q, 5, 0)} L${off(q, -4, h)} `; }), W, 5))
        // the face
        + p(HEADP, W, 11, K) + clip('ksa96h', HEADP, p('M282,170 C296,230 292,320 272,420 H330 V170 Z', S)
          + both(p('M178,262 C196,258 212,262 218,272 C212,300 210,330 218,356 L200,372 C196,336 188,300 178,284 Z', H))
          + p('M250,206 C266,212 280,232 280,250 C276,286 280,320 288,352 C276,366 262,370 250,370 C238,370 224,366 212,352 C220,320 224,286 220,250 C220,232 234,212 250,206 Z', H) + p('M242,216 C232,226 228,240 228,252 C232,286 230,316 224,344 C232,350 238,352 242,352 C240,300 238,260 242,216 Z', Hl)
          + p('M200,380 C214,366 286,366 300,380 V430 H200 Z', S))
        + both(p('M190,262 C196,250 212,248 222,262 C216,276 200,278 190,262 Z', K, 4, K) + dot(204, 260, 3.6, W) + ln('M186,254 C196,242 212,242 224,254', K, 6))
        + p('M226,372 C238,364 262,364 274,372 C276,386 262,398 250,400 C238,398 224,386 226,372 Z', K) + p('M234,374 C242,370 256,370 262,373 C254,379 242,379 234,374 Z', Hl)
        + ar(K, 14, 3) + ar(W, 1) + text(250, 566, 32, 'Trebuchet MS, DejaVu Sans, Arial', 'SAUDI ARABIA', 270, Yl, .5); } };
  return out;
};
