// Three national crests for the 1996 World Baseball Classic (CLASSIC.md, data/classic-crests.json): South Korea, England and the
// Dominican Republic, each the crest of a baseball team built on its country's own emblem. `data-edge` marks the outline the
// renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const ln = (d, c, w) => p(d, 'none', w, c);
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const polar = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)];
  const both = g => `${g}<g transform="translate(500 0) scale(-1 1)">${g}</g>`;
  const cubic = ([a, b, c, d], t) => { const u = 1 - t, f = i => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i], g = i => 3 * u * u * (b[i] - a[i]) + 6 * u * t * (c[i] - b[i]) + 3 * t * t * (d[i] - c[i]), l = Math.hypot(g(0), g(1)) || 1; return [f(0), f(1), g(0) / l, g(1) / l]; };
  const off = ([x, y, tx, ty], a, c) => `${n1(x + tx * a - ty * c)},${n1(y + ty * a + tx * c)}`;
  const stitches = (c, n, a, w, col, sw, t0 = .05, t1 = .95) => ln(range(n, i => { const q = cubic(c, t0 + (t1 - t0) * i / (n - 1)); return `M${off(q, -a, -w)} L${off(q, a, 0)} L${off(q, -a, w)} `; }), col, sw);

  // ---------- South Korea: the white tiger that wears the flag ----------
  out['wbc_kor_1996.png'] = { colors: ['#CD2E3A', '#0047A0', '#FFFFFF'],
    about: 'A white tiger with the flag on its face. The Taegukgi has a red and blue circle, the taegeuk, in the middle, and a group of three bars in each corner, standing for heaven, water, fire and earth. The circle is behind the tiger here, with a baseball\'s stitches down its sides, and the four groups are its stripes, each in the same corner as on the flag. The tiger is widely seen as Korea\'s national animal, and one was the mascot of the 1988 Olympic Games in Seoul. The white one, Baekho, is much older: it guards the west, and was painted on the west wall of tombs in the old kingdom of Goguryeo. The lettering is the country\'s full name, 대한민국, the Republic of Korea.',
    svg: () => { const K = '#0C1226', R = '#CD2E3A', Rl = '#F0606A', Rd = '#8F1524', B = '#0047A0', Bl = '#2F7CDB', Bd = '#002C69', W = '#FFFFFF', S = '#CBD6E8', Sd = '#9FB0CC', Y = '#FFC72C', cx = 250, cy = 206, r = 206;
      const HALF = 'C222,66 196,72 180,84 C172,54 140,38 112,50 C88,62 84,96 102,128 C92,150 88,174 90,198 L58,214 L88,232 L62,264 L98,268 L82,304 L122,302 L124,336 L160,326 C182,362 216,378 250,380';
      const mir = d => { // mirror the left outline and run it backwards
        const v = [...d.matchAll(/([CL])([^CL]+)/g)].map(m => [m[1], m[2].trim().split(/\s+/).map(q => q.split(',').map(Number))]);
        const ends = [[250, 66], ...v.map(q => q[1][q[1].length - 1])]; let o = '';
        for (let i = v.length - 1; i >= 0; i--) { const e = ends[i], c = v[i][1].slice(0, -1).reverse(); o += ' ' + v[i][0] + [...c, e].map(([x, y]) => `${500 - x},${y}`).join(' '); } return o; };
      const HEAD = 'M250,66 ' + HALF + mir(HALF) + ' Z';
      const disc = `M${cx - r},${cy} a${r},${r} 0 1 0 ${2 * r},0 a${r},${r} 0 1 0 ${-2 * r},0 Z`;
      // a bar of a trigram, bent like a stripe: from angle a to b at radius q
      const bar = (q, a, b, w) => { const P = (rr, t) => polar(250, 214, rr, t).map(n1).join(','), h = w / 2; return `M${P(q - h, a)} A${q - h},${q - h} 0 0 1 ${P(q - h, b)} L${P(q + h, b + .8)} A${q + h},${q + h} 0 0 0 ${P(q + h, a - .8)} Z`; };
      const tri = (a, b, solid, q0 = 101, st = 19, w = 12) => solid.map((s, i) => { const q = q0 + i * st, m = (a + b) / 2, g = 230 / q * 2; return s ? bar(q, a, b, w) : bar(q, a, m - g, w) + ' ' + bar(q, m + g, b, w); }).join(' ');
      const EAR = 'M114,122 C100,92 106,68 124,66 C142,62 160,74 166,94 C146,98 128,108 114,122 Z';
      const EYE = 'M164,182 C180,176 212,186 232,210 C222,224 204,226 188,220 C174,212 166,198 164,182 Z', BROW = 'M148,186 C152,158 180,152 206,166 C224,176 238,194 242,220 C224,196 194,180 172,182 C162,183 154,184 148,186 Z';
      const MOUTH = 'M250,284 C228,304 196,306 178,288 C180,326 206,362 250,364 C294,362 320,326 322,288 C304,306 272,304 250,284 Z';
      const G = [ // each syllable of 대한민국 in a 100 x 100 square
        'M44,16 H12 V80 H46 M66,8 V94 M66,48 H90 M90,2 V100', 'M20,1 H44 M2,20 H60 M82,-4 V66 M82,30 H104 M20,76 V96 H94 M31,37 a11.5,11.5 0 1 0 .1,0 Z', 'M10,10 H52 V54 H10 Z M84,0 V64 M22,70 V93 H92', 'M14,8 H84 V42 M0,48 H100 M50,48 V68 M14,70 H84 V102'];
      const word = (c, w, dy = 0) => `<g transform="translate(22 ${404 + dy})">` + G.map((d, i) => `<path transform="translate(${i * 121} 0) scale(.96 .8)" d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="miter"/>`).join('') + '</g>';
      const rnd = (c, w, dy = 0) => word(c, w, dy).replace(/miter/g, 'round');
      const PLQ = 'M4,384 H496 V496 H4 Z';
      const sil = (c, w) => p(disc, c, w, c) + p(HEAD, c, w, c) + p(PLQ, c, w, c);
      const seam = [[70, 60], [4, 150], [4, 260], [76, 356]];
      return box(-24, -30, 548, 554) + sil(K, 44) + sil(W, 30) + sil(K, 14)
        + p(disc, R) + clip('kor96d', disc, p('M250,206 H0 C0,20 60,-10 250,-10 C400,-10 500,60 500,206 Z', R) + p('M62,150 C84,78 150,30 250,24 C330,24 392,54 426,98 C380,56 320,44 250,46 C170,48 100,84 62,150 Z', Rl)
          + p(`M${cx - r},${cy} C60,330 170,320 250,206 C320,110 430,90 ${cx + r},${cy} V430 H0 V${cy} Z`, B) + p('M456,206 C456,300 400,380 320,410 L300,380 C370,350 420,280 424,200 Z', Bd))
        + `<g>${stitches([[104, 92], [66, 140], [58, 190], [66, 238]], 6, 6, 9, W, 6)}${stitches([[396, 92], [434, 140], [442, 190], [434, 238]], 6, 6, 9, W, 6)}</g>`
        + p(HEAD, W, 12, K) + clip('kor96h', HEAD, both(p('M40,200 L90,196 C100,250 130,310 190,340 L250,380 H40 Z', S) + p('M60,40 H112 C104,90 110,110 108,140 L80,190 Z', S)) + p('M196,322 H304 L290,390 H210 Z', S))
        + both(p(EAR, R, 6, K) + p('M124,100 C120,84 126,76 134,76 C146,76 154,84 158,92 C144,94 134,98 124,100 Z', Rd))
        // the four trigrams, heaven, water, fire and earth, in their places on the flag
        + p(tri(207, 241, [1, 1, 1]) + ' ' + tri(299, 333, [0, 1, 0]) + ' ' + tri(148, 180, [1, 0, 1], 106, 20) + ' ' + tri(0, 32, [0, 0, 0], 106, 20), K)
        + p('M250,84 L258,112 L250,150 L242,112 Z M232,88 L234,118 L226,104 Z M268,88 L266,118 L274,104 Z', K)
        + both(p(BROW, K, 5, K) + p(EYE, Y, 7, K) + dot(202, 202, 10.5, K) + dot(198, 198, 3.5, W))
        + p(MOUTH, Rd, 9, K) + clip('kor96m', MOUTH, p('M204,360 C206,326 234,322 250,332 C266,322 294,326 296,360 Z', Rl, 5, K) + both(p('M190,286 L198,326 L216,292 Z', W, 5, K) + p('M206,366 L214,336 L228,366 Z', W, 5, K)) + p('M228,296 h44 v8 h-44 Z', W))
        + both(p('M250,250 C240,240 200,244 184,268 C176,288 196,304 218,300 C234,298 246,290 250,282 Z', W, 8, K) + p('M190,280 C200,296 226,296 244,280 C240,290 230,297 216,297 C200,298 190,290 190,280 Z', S) + dot(206, 270, 4, K) + dot(222, 262, 4, K) + dot(224, 280, 4, K))
        + p('M220,234 C236,226 264,226 280,234 C278,250 264,262 250,264 C236,262 222,250 220,234 Z', R, 8, K) + ln('M234,237 C242,234 254,234 262,236', Rl, 5) + ln('M230,222 C232,212 230,204 228,198 M270,222 C268,212 270,204 272,198', Sd, 5)
        + p(PLQ, B) + p('M4,384 H496 V396 H4 Z', Bl) + p('M4,484 H496 V496 H4 Z', Bd) + ln('M4,384 H496', K, 9)
        + word(K, 24) + word(K, 24, 6) + word(W, 14); } };

  // ---------- England: Saint George's horse ----------
  out['wbc_eng_1996.png'] = { colors: ['#CE1124', '#FFFFFF', '#1B2A5C'],
    about: 'Saint George rides for England, with a bat for his lance. Edward III made him patron of the Order of the Garter, founded in 1348, and by 1552, when the banners of all the other saints were done away with, his was the only one left. Its red cross covers the knight\'s coat and the cloth on his horse. English knights did dress their horses in their own arms: the Luttrell Psalter, made in Lincolnshire in the first half of the fourteenth century, shows its owner, Sir Geoffrey Luttrell, riding out that way. The lion of 1976 has the year off.',
    svg: () => { const K = '#0B1230', N = '#1B2A5C', Nl = '#4560A8', R = '#CE1124', Rl = '#F04A55', Rd = '#8C0A1A', W = '#FFFFFF', S = '#CFD8E8', Sd = '#9DABC6', G = '#F2B632', T = '#DBA45F', Tl = '#F6D398', Td = '#A56B2E';
      const CLOTH = 'M372,82 C346,86 322,112 300,142 C270,160 210,158 160,142 C124,132 96,140 82,164 C64,204 44,232 8,252 C26,262 36,268 40,280 C34,296 22,306 6,314 C40,322 74,318 96,304 C112,316 134,322 158,318 C176,308 190,304 206,306 C222,318 246,324 270,318 C288,306 304,302 320,304 C340,314 366,314 392,300 C404,276 408,250 404,222 C404,206 406,196 412,186 C428,196 446,206 460,216 C470,224 486,222 494,212 C502,200 500,190 494,180 C478,156 456,120 428,96 C410,82 390,78 372,82 Z';
      const TAIL = 'M92,150 C70,120 34,112 -14,132 C6,136 14,142 18,150 C2,152 -14,162 -24,180 C4,172 22,178 34,186 C24,194 16,206 14,220 C40,196 66,190 88,186 Z';
      const EARS = 'M376,96 L366,46 L392,74 L406,40 L418,100 Z';
      // a leg from the hem: knee, fetlock and hoof
      const leg = d => p(d[0], W, 9, K) + clip(d[3], d[0], p(d[1], S)) + p(d[2], G, 8, K);
      const LEGS = [
        ['M336,286 C364,300 396,298 428,292 C450,290 462,300 460,316 L450,350 L426,346 L430,322 C400,338 366,342 334,326 Z', 'M334,316 C376,328 410,322 446,306 L470,360 H334 Z', 'M422,340 L454,344 L460,372 L414,368 Z', 'eng96l1'],
        ['M284,296 L330,296 C332,326 320,344 298,352 L262,362 L254,340 L282,328 Z', 'M304,296 H332 V360 H254 V352 L294,340 Z', 'M264,336 L272,366 L242,376 L232,346 Z', 'eng96l2'],
        ['M116,296 L170,296 C162,326 142,338 120,346 L74,366 L62,344 L98,324 Z', 'M150,296 H174 V370 H60 L68,356 L120,334 Z', 'M72,340 L86,368 L56,386 L40,356 Z', 'eng96l3'],
        ['M56,296 L106,290 C96,316 78,326 56,330 L18,336 L14,314 L44,308 Z', 'M90,290 H110 V340 H16 V326 L60,318 Z', 'M22,308 L26,340 L-6,342 L-10,310 Z', 'eng96l4']];
      const BAT = 'M-126,-9 C-90,-9 -40,-10 10,-15 C60,-21 110,-27 176,-27 C208,-27 208,27 176,27 C110,27 60,21 10,15 C-40,10 -90,9 -126,9 C-128,20 -144,20 -146,9 V-9 C-144,-20 -128,-20 -126,-9 Z';
      const bat = g => `<g transform="translate(304 58) rotate(-17)">${g}</g>`;
      const TORSO = 'M206,52 C222,34 268,32 288,50 C300,76 300,110 292,150 C300,164 306,178 310,196 C286,186 240,184 196,200 C190,176 198,120 206,52 Z';
      const LEG = 'M222,140 C250,132 284,140 290,166 C296,194 292,222 288,250 L316,262 C322,270 318,276 308,276 H258 C254,250 252,222 244,200 C226,186 214,160 222,140 Z';
      const HELM = 'M210,-34 C232,-48 284,-46 302,-28 C308,-6 306,22 296,48 C276,60 236,60 214,46 C206,20 204,-10 210,-34 Z';
      const PLUME = ['M256,-42 C230,-88 170,-100 118,-74 C136,-72 146,-66 152,-58 C128,-56 108,-42 96,-16 C122,-30 148,-30 166,-22 C156,-14 150,-2 150,14 C176,-10 214,-20 256,-34 Z', 'M256,-42 C238,-72 196,-84 152,-74 C196,-70 230,-58 250,-38 Z M240,-34 C210,-50 160,-46 124,-30 C168,-36 206,-34 234,-26 Z'];
      const ARM = 'M208,58 C228,44 256,54 260,76 C262,92 256,100 248,108 L286,82 C296,74 312,82 312,96 C312,104 308,110 300,114 L246,142 C226,148 208,134 206,114 Z';
      const F = 'Gill Sans MT, DejaVu Sans, sans-serif', nm = (c, w, dy = 0) => `<text x="236" y="${466 + dy}" font-family="${F}" font-size="112" font-weight="700" fill="${c}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" text-anchor="middle" textLength="500" lengthAdjust="spacingAndGlyphs">ENGLAND</text>`;
      const sil = (c, w) => [CLOTH, TAIL, EARS, TORSO, HELM, PLUME[0], ARM, ...LEGS.flatMap(l => [l[0], l[2]])].map(d => p(d, c, w, c)).join('') + bat(p(BAT, c, w, c)) + nm(c, w + 12) + nm(c, w + 12, 8) + p('M60,330 H430 V466 H60 Z', c, w, c);
      const folds = 'M112,176 C104,220 84,262 60,296 M206,170 C212,220 210,262 204,300 M330,140 C322,200 322,256 322,300 M372,150 C366,200 372,260 366,306';
      return box(-54, -128, 584, 628) + sil(K, 44) + sil(W, 30) + sil(K, 14)
        + leg(LEGS[1]) + leg(LEGS[3]) + leg(LEGS[0]) + leg(LEGS[2])
        + p(TAIL, S, 9, K) + ln('M84,164 C56,142 30,134 8,136 M84,174 C54,164 20,164 0,174', Sd, 5)
        + p(EARS, W, 9, K) + p('M380,82 L376,62 L389,79 Z', Rl)
        + p(CLOTH, W, 10, K) + clip('eng96c', CLOTH, p('M82,164 C64,204 44,232 8,252 L0,330 H110 C96,290 110,220 112,150 Z', S) + p('M300,142 C312,200 304,260 326,320 H290 C276,260 280,200 270,150 Z', S) + p('M404,214 C408,250 400,290 380,320 H356 C376,270 372,220 384,180 Z', S) + p('M206,150 C224,200 214,260 226,320 H196 C200,260 202,210 190,150 Z', S)
          // the cross of Saint George over the horse's flank
          + p('M50,212 C100,206 190,222 260,216 C320,210 370,212 420,200 V244 C370,256 320,254 260,260 C190,266 100,250 30,258 Z', R) + p('M136,130 H184 C192,190 188,260 176,330 H122 C134,260 140,190 136,130 Z', R)
          + p('M136,130 H150 C154,190 148,260 138,330 H122 C134,260 140,190 136,130 Z M56,212 C100,206 190,222 260,216 C320,210 370,212 420,200 V212 C370,224 320,222 260,228 C190,234 100,218 44,226 Z', Rl)
          + p('M206,216 L222,218 L226,262 L206,262 Z M300,212 L318,211 L322,254 L306,256 Z M84,210 L112,210 L104,254 L72,254 Z', Rd)
          + ln(folds, Sd, 4)
          + ln('M8,252 C26,262 36,268 40,280 C34,296 22,306 6,314 C40,322 74,318 96,304 C112,316 134,322 158,318 C176,308 190,304 206,306 C222,318 246,324 270,318 C288,306 304,302 320,304 C340,314 366,314 392,300', K, 34) + ln('M8,252 C26,262 36,268 40,280 C34,296 22,306 6,314 C40,322 74,318 96,304 C112,316 134,322 158,318 C176,308 190,304 206,306 C222,318 246,324 270,318 C288,306 304,302 320,304 C340,314 366,314 392,300', G, 24))
        + p(CLOTH, 'none', 10, K)
        // the horse's head under its hood
        + p('M408,122 C416,110 436,114 444,132 C434,142 416,140 408,122 Z', N, 5, K) + dot(425, 125, 4, W) + p('M462,148 C476,156 488,170 494,180 C500,190 502,200 494,212 C486,222 470,224 460,216 C452,210 446,206 438,202 C452,190 462,170 462,148 Z', S, 7, K) + dot(484, 188, 4.5, K) + ln('M468,208 L488,206', K, 5) + ln('M462,148 C462,170 452,190 438,202', R, 6) + ln('M396,112 C392,140 398,166 412,186', Sd, 5)
        + ln('M452,186 C420,204 356,180 304,116', K, 14) + ln('M452,186 C420,204 356,180 304,116', R, 6)
        // the rider
        + p(PLUME[0], R, 9, K) + p(PLUME[1], Rl) + ln('M152,-58 C180,-60 214,-50 236,-40 M166,-22 C190,-30 214,-32 236,-32', Rd, 4)
        + p(TORSO, W, 9, K) + clip('eng96t', TORSO, p('M190,40 H226 V210 H180 Z', S) + p('M250,30 H278 L276,210 H250 Z M190,112 H310 V138 H190 Z', R) + ln('M194,160 H304', K, 16) + ln('M194,160 H304', G, 7))
        + p(LEG, Sd, 9, K) + clip('eng96g', LEG, p('M222,130 C246,140 268,150 270,180 L276,280 H240 L244,200 L210,170 Z', S) + ln('M246,206 C262,200 280,200 296,204 M252,216 C266,210 280,210 294,214', K, 5) + ln('M256,256 H290', K, 5))
        + bat(p(BAT, T, 9, K) + clip('eng96b', BAT, p('M-150,-24 H210 V-9 C90,-10 -30,-4 -150,-3 Z', Tl) + p('M-150,8 C-30,6 90,12 210,10 V34 H-150 Z', Td)) + ln('M-112,-8 L-106,8 M-96,-8 L-90,8 M-80,-8 L-74,8 M-64,-9 L-58,9', K, 4))
        + p(ARM, S, 9, K) + clip('eng96a', ARM, p('M206,110 C220,128 240,126 256,114 L312,84 V120 L244,150 H200 Z', Sd) + p('M212,62 C228,52 246,56 252,70 L214,86 Z', W)) + ln('M278,88 L294,116', K, 6) + ln('M296,82 L306,106', K, 4)
        + p(HELM, S, 9, K) + clip('eng96h', HELM, p('M205,-50 H236 C228,-10 232,30 240,64 H205 Z', Sd) + p('M262,-50 H290 V64 H262 Z', W) + p('M200,-4 H310 V10 H200 Z', K) + ln('M205,-11 H310 M205,17 H310', G, 8) + ln('M268,-48 V-12 M268,18 V62', G, 9)
          + [[282, 30], [294, 30], [282, 42], [294, 42], [252, 30], [240, 30], [252, 42], [240, 42]].map(([x, y]) => dot(x, y, 3.4, K)).join(''))
        + nm(K, 28, 8) + nm(Sd, 16, 8) + nm(K, 26) + nm(W, 18) + nm(Rd, 6) + clip('eng96n', 'M-40,380 H520 V446 H-40 Z', nm(R, 6)) + clip('eng96o', 'M-40,380 H520 V410 H-40 Z', nm(Rl, 6)); } };

  // ---------- Dominican Republic: the palmchat ----------
  out['wbc_dom_1996.png'] = { colors: ['#002D62', '#CE1126', '#FFFFFF'],
    about: 'The palmchat, or cigua palmera, was made the national bird on January 14, 1987. It lives on Hispaniola and the small islands beside it, and is the only species in its family. Its breast is heavily streaked, and here the streaks are red stitches. With its wings open the bird is the white cross of the flag, and the leaves behind it are the four quarters, blue and red above, red and blue below. They are palm leaves because it likes to nest in royal palms, in a great pile of twigs that several pairs share, each with its own way in. The name is in script, as on a ballclub\'s shirt.',
    svg: () => { const K = '#071327', B = '#002D62', Bm = '#0B4A96', Bl = '#3C82D6', R = '#CE1126', Rl = '#F4525C', Rd = '#870A1A', W = '#FFFFFF', S = '#CBD8EA', Sd = '#8FA5C6', Y = '#F6B12E', cx = 250, cy = 178;
      const P = (r, a) => polar(cx, cy, r, a).map(n1).join(',');
      const blade = (a, L, h) => `M${P(20, a - h)} L${P(L * .5, a - h)} Q${P(L * .86, a - h * .9)} ${P(L, a)} Q${P(L * .86, a + h * .9)} ${P(L * .5, a + h)} L${P(20, a + h)} Z`;
      const Q = [[180, B, Bl, Bm], [270, R, Rl, Rd], [90, R, Rl, Rd], [0, B, Bl, Bm]];
      const LEN = [226, 240, 240, 226], ANG = [15, 35, 55, 75];
      const quarter = ([s, c, l, d]) => LEN.map((L, i) => { const a = s + ANG[i]; return p(blade(a, L, 9.6), c, 8, K) + p(`M${P(60, a)} L${P(L - 12, a)} Q${P(L * .84, a - 7.5)} ${P(L * .5, a - 7.6)} L${P(60, a - 7)} Z`, l) + ln([.52, .62, .72, .82].map(k => `M${P(L * k, a)} L${P(L * k + 12, a + 6 * (1.15 - k) * 1.5)}`).join(' '), d, 4) + ln(`M${P(60, a)} L${P(L - 14, a)}`, K, 3.5); }).join('');
      // the left wing: long flight feathers along the bar of the cross, then two rows of coverts
      const WING = 'M232,126 C196,102 126,106 66,128 C34,138 4,144 -26,146 L4,160 L-16,172 L22,176 L8,192 L50,190 L42,206 L84,200 L84,216 L122,204 L128,218 L160,204 C186,212 212,214 236,208 Z';
      const BODY = 'M250,34 C286,30 314,50 316,82 C316,100 308,112 304,124 C322,160 322,220 300,262 C288,286 268,300 250,304 C232,300 212,286 200,262 C178,220 178,160 200,128 C196,112 196,96 200,80 C206,52 226,36 250,34 Z';
      const TAILF = 'M226,270 L274,270 L292,372 H208 Z', BILL = 'M306,62 C330,56 352,66 362,86 C348,90 330,98 310,98 Z';
      const F = 'Magneto, Brush Script MT, DejaVu Serif, serif', nm = (c, w, dy = 0) => `<text x="250" y="${430 + dy}" font-family="${F}" font-size="112" font-weight="bold" fill="${c}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" text-anchor="middle" textLength="540" lengthAdjust="spacingAndGlyphs">Dominicana</text>`;
      const sil = (c, w) => Q.map(([s]) => LEN.map((L, i) => p(blade(s + ANG[i], L, 9.6), c, w, c)).join('')).join('') + both(p(WING, c, w, c)) + p(BODY, c, w, c) + p(BILL, c, w, c) + nm(c, w + 14) + nm(c, w + 14, 8);
      return box(-40, -78, 580, 560) + sil(K, 44) + sil(W, 30) + sil(K, 14) + dot(cx, cy, 120, K)
        + Q.map(quarter).join('')
        + p(TAILF, W, 9, K) + ln('M238,290 L230,372 M250,290 V372 M262,290 L270,372', Sd, 5)
        + both(p(WING, W, 10, K) + clip('dom96w', WING, p('M-30,150 C40,150 150,170 240,176 V230 H-30 Z', S) + ln('M4,160 L96,144 M22,176 L122,158 M50,190 L144,170 M84,200 L166,182 M122,204 L188,190 M160,204 L206,194', K, 6) + ln('M100,132 q10,18 30,14 M136,128 q10,18 30,14 M172,130 q10,18 28,14 M124,154 q10,16 28,12 M160,154 q10,16 28,12 M192,158 q6,14 20,10', Sd, 6)))
        + p(BODY, W, 10, K) + clip('dom96b', BODY, p('M180,120 C196,180 200,260 250,310 H170 Z', S) + p('M196,90 C200,50 226,30 254,32 C290,30 318,52 318,76 C290,62 262,66 240,86 C226,102 216,116 206,140 Z', B) + p('M214,70 C224,52 246,42 268,46 C244,52 228,64 218,84 Z', Bl))
        + stitches([[208, 142], [238, 176], [238, 226], [212, 262]], 7, 6, 11, R, 6.5) + stitches([[292, 142], [262, 176], [262, 226], [288, 262]], 7, 6, 11, R, 6.5)
        + p(BILL, Y, 8, K) + ln('M312,82 C330,78 346,80 358,86', K, 4) + dot(286, 80, 11, R, 6, K) + dot(286, 80, 4.5, K) + dot(283, 77, 2.5, W)
        + nm(K, 26, 8) + nm(B, 10, 8) + nm(K, 16) + nm(W, 1); } };
  return out;
};
