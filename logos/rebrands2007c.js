// 2007: the first logos of the two clubs that join, El Paso and Dar es Salaam, and that year's All-Star Game in Lagos.
// `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none', extra = '') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
  const rect = (x, y, w, h, fill, extra = '') => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" fill="${fill}"${extra}/>`;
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
  const el = (x, y, rx, ry, fill, w = 0, stroke = 'none') => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(rx)}" ry="${n1(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const star = (x, y, r, k = .44, a0 = -90) => 'M' + range(10, i => { const a = rad(a0 + i * 36), q = i % 2 ? r * k : r; return (i ? ' L' : '') + P([x + q * Math.cos(a), y + q * Math.sin(a)]); }) + ' Z';
  // ---------- El Paso: the ears are the two mountains ----------
  out['el_paso_chihuahuas.png'] = { colors: ['#C2512F', '#2B4A57', '#FFFFFF'],
    about: "The ears are the mountains. El Paso is named for a pass, the gap where the Rio Grande comes down between the Franklin Mountains and the ranges on the Mexican side, and on this Chihuahua the city's name stands in the gap. The mountain on the right carries the star. El Paso Electric first lit one on the slope of the Franklins for Christmas in 1940; the one there now is about 459 feet tall, has 459 bulbs, and has shone every night since 1993. The breed is named for the Mexican state across the river. The collar is tooled leather, and the dog has not noticed that it is small. The club joined in 2007.",
    svg: () => { const T = '#2B4A57', TL = '#4C7788', TH = '#86AFBC', TD = '#1A303A', R = '#C2512F', RL = '#E17F52', RH = '#F6B488', RD = '#86301A', RX = '#5A1E10', K = '#0E1A20', W = '#FFFFFF', C = '#FFF1E2', FN = 'Wide Latin, Rockwell Extra Bold';
      const EAR = 'M290,232 C300,140 372,24 500,-46 C536,60 520,236 424,352 C396,296 350,252 290,232 Z';
      const IN = 'M334,222 C346,152 398,70 476,14 C494,104 474,212 418,300 C396,266 368,238 334,222 Z';
      const SKY = 'M14,-8 Q250,-108 486,-8 L360,260 H140 Z';
      const HEAD = 'M250,196 C340,196 412,246 424,326 C432,388 392,432 342,456 C322,506 286,528 250,528 C214,528 178,506 158,456 C108,432 68,388 76,326 C88,246 160,196 250,196 Z';
      const COL = 'M14,466 Q250,606 486,466 L506,572 Q250,716 -6,572 Z';
      const sil = (c, w) => mir(p(EAR, c, w, c)) + [SKY, HEAD, COL].map(d => p(d, c, w, c)).join('');
      // inside each ear: three ridges, the light on their left sides
      const mtn = (t, st) => g(t, clip('elm' + (st ? 'a' : 'b'), IN, p(IN, RH) + p('M300,300 L372,150 L388,166 L440,64 L474,112 L500,100 V330 H300 Z', R, 6, K) + p('M440,64 L406,146 L418,158 L392,232 L430,184 L424,156 L446,120 Z M372,150 L344,214 L356,220 L340,262 L372,214 L368,190 Z', RL)
        + p('M440,64 L474,112 L500,100 V330 H440 L462,240 L446,206 L462,150 Z', RD) + p('M310,240 L352,216 L390,262 L424,232 L500,280 V340 H310 Z', RX, 6, K)), p(IN, 'none', 8, K), st ? p(star(436, 150, 42), K, 14, K) + p(star(436, 150, 40), W) : '');
      const nm = (f, e = '', dy = 0) => g(`translate(0 ${dy})`, onPath('elc', 74, f, FN, 'CHIHUAHUAS', 432, e));
      const eye = p('M296,336 C304,300 344,284 380,304 C386,344 350,368 312,356 C302,352 297,346 296,336 Z', K, 7, K) + clip('ely', 'M300,337 C308,306 344,290 376,308 C380,342 348,362 314,352 C305,349 301,344 300,337 Z', dot(338, 326, 40, RL) + dot(338, 334, 30, RH) + dot(336, 325, 21, K) + p('M290,300 H390 V312 Q340,300 296,330 Z', K, 0, 'none', ' opacity=".55"')) + dot(328, 316, 8, W) + dot(346, 338, 4, W);
      return `<defs>${lin('els', [[0, RD], [.45, R], [.8, RL], [1, RH]])}<path id="elp" d="M90,44 Q250,-8 410,44"/><path id="elc" d="M22,540 Q250,676 478,540"/></defs>` + box(-38, -86, 576, 760)
        + sil(K, 46) + sil(W, 32) + sil(K, 14)
        + clip('elk', SKY, rect(0, -80, 500, 360, 'url(#els)') + range(9, i => { const a = rad(-164 + i * 18.5), b = a + .16; return p(`M250,226 L${P([250 + 400 * Math.cos(a), 226 + 400 * Math.sin(a)])} L${P([250 + 400 * Math.cos(b), 226 + 400 * Math.sin(b)])} Z`, RH, 0, 'none', ' opacity=".34"'); })) + p(SKY, 'none', 9, K)
        + dot(250, 210, 66, RH, 8, K)
        + g('translate(0 5)', onPath('elp', 74, K, FN, 'EL PASO', 268, halo(K, 14))) + onPath('elp', 74, W, FN, 'EL PASO', 268)
        + mir(p(EAR, T, 9, K) + clip('ele', EAR, p('M290,232 C300,140 372,24 500,-46 L494,-8 C400,50 328,140 322,240 Z', TL) + p('M500,-46 C536,60 520,236 424,352 L410,320 C486,220 502,100 488,-20 Z', TD) + ln('M306,206 C320,140 374,56 470,-8', TH, 6)) + p(EAR, 'none', 9, K))
        + mtn('translate(0 0)', true) + mtn('matrix(-1 0 0 1 500 0)', false)
        + p(HEAD, T, 9, K) + clip('elh', HEAD, p('M60,330 C90,440 150,470 180,540 H320 C350,470 410,440 440,330 V560 H60 Z', TD)
          + p('M120,250 C160,206 220,196 250,196 C280,196 340,206 380,250 C330,222 290,218 250,218 C210,218 170,222 120,250 Z', TL)
          + mir(p('M424,350 C404,352 384,366 366,380 C344,396 326,402 316,424 L330,480 L440,440 Z', R) + p('M424,362 C400,364 378,384 354,400 C342,408 336,418 334,430 C372,420 410,396 424,362 Z', RL)
            + p('M284,268 C296,244 330,240 350,256 C344,276 312,284 292,286 C286,282 283,276 284,268 Z', R, 6, K) + ln('M296,264 C308,254 324,252 336,256', RH, 5))
          + p('M250,196 C268,226 272,270 282,320 C292,372 350,400 336,452 C322,500 290,528 250,528 C210,528 178,500 164,452 C150,400 208,372 218,320 C228,270 232,226 250,196 Z', C, 7, K)
          + p('M250,214 C262,250 264,300 270,340 C250,330 234,346 226,352 C236,300 238,250 250,214 Z', W) + p('M168,450 C186,484 220,492 250,470 C280,492 314,484 332,450 C330,500 300,530 250,530 C200,530 170,500 168,450 Z', '#E9CBB2')) + p(HEAD, 'none', 9, K)
        + mir(eye + p('M286,322 C304,290 340,274 388,284 L394,300 C352,292 316,304 298,334 Z', TD, 6, K))
        // muzzle
        + ln('M250,424 V446 M250,446 C232,470 200,472 180,452 M250,446 C268,470 300,472 320,452', K, 9)
        + p('M204,463 L212,436 L224,466 Z M296,463 L288,436 L276,466 Z', W, 5, K)
        + p('M250,430 C218,424 204,402 210,386 C216,370 284,370 290,386 C296,402 282,424 250,430 Z', K) + p('M222,388 C232,378 268,378 278,388 C266,394 234,394 222,388 Z', TH) + el(230, 406, 7, 5, TD) + el(270, 406, 7, 5, TD)
        // the collar
        + p(COL, R, 10, K) + clip('elo', COL, p('M-6,532 Q250,676 506,532 L506,730 H-6 Z', RD, 0, 'none', ' opacity=".6"') + ln('M16,483 Q250,621 484,483', RH, 6) + ln('M12,499 Q250,637 488,499', RX, 4, ' stroke-dasharray="13 9"') + ln('M-2,556 Q250,700 502,556', RH, 4, ' stroke-dasharray="13 9"')) + p(COL, 'none', 10, K)
        + nm(K, halo(K, 14), 5) + nm(C); } };
  // ---------- Dar es Salaam: the dhow that looks back at you ----------
  out['dar_es_salaam_dhows.png'] = { colors: ['#0E7C86', '#E8B04A', '#FFFFFF'],
    about: "A dhow coming straight at you, and looking at you. The mtepe, the old sailing ship of this coast, had its planks sewn together with coconut-fiber cord instead of nailed, and it carried a pair of eyes on the bow and another pair on the stern. These two are cut as rosettes, a flower that turns up again and again on the carved doors of Swahili houses. The slanting lateen sail has the printed border of a kanga, the cotton cloth worn all along the coast, and a kanga always has something to say. The line under the name is a Swahili proverb: pole pole ndio mwendo, slowly, slowly is the way to go. The city's own name is Arabic, and is usually translated as abode of peace, or haven of peace. The club joined in 2007.",
    svg: () => { const T = '#0E7C86', TL = '#2FA6AE', TH = '#9BDAD9', TD = '#085058', TX = '#05363D', Y = '#E8B04A', YL = '#F7D181', YH = '#FFF0C4', YD = '#A8701F', K = '#06222A', W = '#FFFFFF', FN = 'Berlin Sans FB Demi, Cooper Black';
      const SAIL = 'M-34,176 L470,-232 C560,-110 566,60 508,196 C400,120 160,120 -34,176 Z';
      const HULL = 'M-14,146 Q126,164 236,236 H264 Q374,164 514,146 C520,300 470,500 250,664 C30,500 -20,300 -14,146 Z';
      const RAIL = 'M-14,146 Q126,164 250,244 V312 Q126,226 -9,214 Z';
      const STEM = 'M222,176 C214,150 232,128 250,112 C268,128 286,150 278,176 L272,664 L250,694 L228,664 Z';
      const YARD = 'M-62,212 L486,-232 L500,-216 L-48,232 Z';
      const BRD = 'M-30,428 Q250,468 530,428 L512,594 Q250,634 -12,594 Z';
      const sil = (c, w) => [SAIL, HULL, STEM, YARD, BRD].map(d => p(d, c, w, c)).join('');
      const eye = (x, y) => g(`translate(${x} ${y})`, dot(0, 0, 57, W, 9, K) + dot(0, 0, 46, TX) + range(12, i => `<path d="M0,-18 C12,-26 10,-38 0,-45 C-10,-38 -12,-26 0,-18 Z" transform="rotate(${i * 30})" fill="${i % 2 ? YL : Y}"/>`) + dot(0, 0, 22, W, 6, K) + dot(0, 1, 13, K) + dot(-5, -5, 4.5, W));
      const nm = (f, e = '', dy = 0) => g(`translate(0 ${dy})`, onPath('dsn', 126, f, FN, 'DHOWS', 452, e));
      const side = clip('dsh', HULL, range(8, i => { const y = 236 + i * 46; return p(`M-40,${y - 20} Q126,${y} 250,${y + 88} V${y + 134} Q126,${y + 46} -40,${y + 26} Z`, i % 2 ? T : '#0C6E78', 5, TX) + ln(`M-30,${y - 12} Q126,${y + 9} 240,${y + 90}`, TL, 5); }));
      return `<defs>${lin('dsy', [[0, YH], [.4, YL], [1, Y]], 'x1="0" y1="0" x2="1" y2="1"')}<path id="dsn" d="M10,546 Q250,584 490,546"/><path id="dsp" d="M10,580 Q250,619 490,580"/><path id="dsa" d="M4,200 Q118,214 214,271"/><path id="dsb" d="M286,271 Q382,214 496,200"/></defs>` + box(-86, -258, 662, 978)
        + sil(K, 48) + sil(W, 34) + sil(K, 16)
        // the sail: cloth, seams, and a kanga's border
        + p(SAIL, 'url(#dsy)', 9, K) + clip('dss', SAIL, range(6, i => ln(`M${40 + i * 84},${120 - i * 68} C${100 + i * 84},${130 - i * 40} ${90 + i * 84},180 ${60 + i * 84},260`, YD, 4, ' opacity=".55"')) + p('M508,196 C400,120 160,120 -34,176 V260 H520 Z M470,-232 C560,-110 566,60 508,196 L470,190 C510,60 500,-90 430,-200 Z', YD, 0, 'none', ' opacity=".28"')
          + ln(SAIL, K, 92) + ln(SAIL, W, 80) + ln(SAIL, T, 66) + ln(SAIL, YL, 13, ' stroke-dasharray="1 28" transform="translate(0 0)"'))
        + clip('dst', SAIL, g('translate(250 0) scale(.86) translate(-258 12)', ln(SAIL, W, 13, ' stroke-dasharray=".1 25"')))
        + p(SAIL, 'none', 9, K) + p(YARD, YD, 9, K) + ln('M-46,208 L484,-222', YL, 6) + range(8, i => { const x = 6 + i * 62, y = 169 - i * 50.2; return ln(`M${x - 9},${y - 13} L${x + 13},${y + 15}`, K, 13) + ln(`M${x - 9},${y - 13} L${x + 13},${y + 15}`, W, 6); })
        // the bow
        + p(HULL, T, 9, K) + mir(side) + clip('dsi', HULL, p('M250,200 H530 V700 H250 Z', K, 0, 'none', ' opacity=".16"')) + p(HULL, 'none', 9, K)
        + mir(p(RAIL, Y, 9, K) + clip('dsr', RAIL, ln('M-14,152 Q126,170 250,250', YH, 7) + ln('M-9,209 Q126,221 250,307', YD, 9)))
        + [['dsa', 'DAR ES', 196], ['dsb', 'SALAAM', 200]].map(([id, t, w]) => onPath(id, 47, TX, FN, t, w)).join('')
        + mir(eye(128, 336))
        + p(STEM, Y, 9, K) + clip('dsx', STEM, p('M250,100 H290 V700 H250 Z', YD, 0, 'none', ' opacity=".55"') + range(16, i => p(`M250,${196 + i * 30} l14,14 l-14,14 l-14,-14 Z`, TX) + p(`M250,${203 + i * 30} l7,7 l-7,7 l-7,-7 Z`, YH)) + ln('M236,170 L238,660', YH, 4)) + p(STEM, 'none', 9, K) + dot(250, 156, 13, T, 6, K)
        // the name board
        + p(BRD, TX, 10, K) + clip('dsd', BRD, ln('M-26,440 Q250,480 526,440', Y, 9)) + p(BRD, 'none', 10, K)
        + nm(K, halo(K, 12), 5) + nm(W) + onPath('dsp', 29, YL, FN, 'POLE POLE NDIO MWENDO', 430); } };
  // ---------- 2007 All-Star Game, Lagos: a shekere ----------
  out['allstar_2007.png'] = { colors: ['#0B7A45', '#E0922F', '#D9382E', '#FFFFFF'],
    about: "Lagos hosts the 2007 All-Star Game with a shekere, the big rattle of Yoruba music. It is a dried gourd, hollowed out, with a loose net of beads knotted around it, and the player shakes it, tosses it and slaps it so that the beads crack against the shell. In the 1970s it was part of the engine room of Fela Kuti's band, more than twenty strong, which played its long, patient Afrobeat at his own club in Lagos, the Afrika Shrine. This one has a star in the net, and the year strung in beads underneath.",
    svg: () => { const G = '#0B7A45', GL = '#2FA768', GH = '#9ADDB4', GD = '#064A2A', O = '#E0922F', OL = '#F4B85C', OH = '#FFE0A0', OD = '#A35A14', OX = '#6B350A', R = '#D9382E', K = '#1B0F08', W = '#FFFFFF', C = '#FFF6E2', FN = 'Cooper Black, Goudy Stout';
      const GD0 = 'M214,50 C216,8 226,-28 250,-62 C268,-90 306,-96 322,-72 C336,-50 312,-34 302,-12 C292,10 288,28 288,50 C292,98 330,122 374,152 C436,196 468,260 468,334 C468,462 372,556 250,556 C128,556 32,462 32,334 C32,260 64,196 126,152 C170,122 210,100 214,50 Z';
      const BAND = 'M4,222 Q250,290 496,222 L502,384 Q250,458 -2,384 Z';
      const sil = (c, w) => [GD0, BAND].map(d => p(d, c, w, c)).join('');
      const bead = (x, y, r, f) => dot(x, y, r, f, 2.6, K) + dot(x - r * .3, y - r * .35, r * .3, W, 0, 'none', ' opacity=".85"');
      // the net, knotted on a globe: strings run down both ways from the neck
      const at = (t, f) => { const y = 334 - 226 * Math.cos(t), r = Math.max(48, 222 * Math.sin(t)); return [250 + r * Math.sin(f), y]; };
      let cord = '', beads = '';
      const NC = 18, rows = 13;
      for (let j = 0; j < rows; j++) for (let i = -NC; i <= NC; i++) for (const s of [-1, 1]) { const f0 = (i + (j % 2) * .5) * Math.PI * 2 / NC, f1 = f0 + s * Math.PI / NC, t0 = .42 + j * .195, t1 = t0 + .195; if (Math.abs(f0) > 1.56 || Math.abs(f1) > 1.56) continue; const a = at(t0, f0), b = at(t1, f1); cord += `M${P(a)} L${P(b)} `; for (const q of [0, .5]) { const [x, y] = [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q]; if (s > 0 || q) beads += bead(x, y, 4.2 + 3.2 * Math.cos(f0), j % 4 < 2 ? (q ? W : R) : (q ? W : GL)); } }
      const D = { 2: '01110100010000100010001000100011111', 0: '01110100011000110001100011000101110', 7: '11111000010001000100010000100001000' };
      const yr = (fn) => [...'2007'].map((c, k) => [...D[c]].map((v, i) => v === '1' ? fn(113 + k * 75 + (i % 5) * 12.4, 440 + Math.floor(i / 5) * 12.4 + 8 * Math.cos((k * 75 + (i % 5) * 12.4 - 137) / 100)) : '').join('')).join('');
      const nm = (f, e = '', dy = 0) => g(`translate(0 ${dy})`, onPath('lgn', 112, f, FN, 'LAGOS', 410, e));
      return `<defs>${lin('lgg', [[0, OL], [.3, O], [.75, O], [1, OD]], 'x1="0" y1="0" x2="1" y2="0"')}<radialGradient id="lgr" gradientUnits="userSpaceOnUse" cx="180" cy="230" r="350"><stop offset="0" stop-color="${OH}"/><stop offset=".3" stop-color="${OL}"/><stop offset=".62" stop-color="${O}"/><stop offset="1" stop-color="${OX}"/></radialGradient><path id="lgn" d="M20,361 Q250,430 480,361"/><path id="lga" d="M20,269 Q250,336 480,269"/></defs>` + box(-26, -114, 552, 696)
        + sil(K, 46) + sil(W, 32) + sil(K, 14)
        + p(GD0, 'url(#lgr)', 9, K) + clip('lgc', GD0, p('M190,-130 H350 V60 C300,96 200,96 190,60 Z', 'url(#lgg)') + ln('M230,50 C232,12 242,-22 266,-56 C276,-70 290,-76 302,-72', OH, 9) + p('M288,60 C286,20 296,-6 306,-24 C318,-42 332,-54 320,-80 L350,-60 L330,60 Z', OD, 0, 'none', ' opacity=".7"')
          + ln(cord, K, 5) + ln(cord, C, 2) + beads
          + p('M20,400 Q250,474 480,400 V600 H40 Z', OX, 0, 'none', ' opacity=".94"') + yr((x, y) => bead(x, y, 6.6, W)) ) + p(GD0, 'none', 9, K)
        // the cord around the neck
        + [0, 1, 2, 3].map(i => ln(`M${216 - i * i * 1.2},${20 + i * 15} Q250,${36 + i * 15} ${286 + i * i * 1.2},${20 + i * 15}`, K, 19) + ln(`M${216 - i * i * 1.2},${20 + i * 15} Q250,${36 + i * 15} ${286 + i * i * 1.2},${20 + i * 15}`, i % 2 ? W : R, 11)).join('')
        + p(star(250, 160, 78, .5), K, 20, K) + p(star(250, 160, 74, .5), OL) + clip('lgs', star(250, 160, 74, .5), range(17, j => range(17, i => dot(250 + (i - 8) * 12 + (j % 2) * 6, 78 + j * 10.4, 6.6, W, 1.6, O) + dot(248 + (i - 8) * 12 + (j % 2) * 6, 76 + j * 10.4, 2, '#fff'))) + '') + p(star(250, 160, 74, .5), 'none', 6, K)
        + p(BAND, G, 10, K) + clip('lgb', BAND, p('M0,352 Q250,426 500,352 V500 H0 Z', GD, 0, 'none', ' opacity=".55"') + ln('M4,233 Q250,301 496,233', OL, 6) + ln('M0,375 Q250,449 500,375', OL, 6)) + p(BAND, 'none', 10, K)
        + nm(K, halo(K, 14), 5) + nm(C) + onPath('lga', 37, OH, FN, 'ALL-STAR GAME', 390, halo(K, 5)); } };
  return out;
};
