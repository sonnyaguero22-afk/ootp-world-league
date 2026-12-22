// The 1980 redesigns of Copenhagen, Kinshasa and Boise, and the 1980 alternate marks of Montreal, Rome (Eagles) and Phoenix.
// Same rules as logos/sixties.js: a different idea each, built on the city's own craft and history, no pinned baseball, no banner.
// `data-edge` marks the outline.
module.exports = ({ SERIF, SANS }) => {
  const out = {};
  const flip = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const p = (d, fill, w, stroke) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const f = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
  const ln = (d, c, w, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const el = (x, y, rx, ry, fill, w = 0, stroke = 'none') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const n1 = v => v.toFixed(1);
  const rad = a => a * Math.PI / 180;
  const at = (x, y, a, k, s) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${k})">${s}</g>`;

  // ---------- Copenhagen: the longship coming in under the three towers ----------
  out['copenhagen_vikings_1980.png'] = { colors: ['#B5121B', '#1B2A49'], about: 'A football-style crest with the city\'s own skyline for a top edge. Copenhagen\'s arms are three towers standing over water, and they were on the town seal by 1296, when the place was called simply Havn, the harbor. Under them comes the ship that the helmet on the old crest would have arrived in, seen the way nobody on shore wanted to see one: bow on, sail full, with the dragon looking for somewhere to land. The hull is built as the Vikings built theirs, of thin planks overlapped and riveted together, and the round shields hang along the rail. 1956 is the club\'s first season.',
    svg: () => { const R = '#B5121B', Rd = '#7F0A12', N = '#1B2A49', Nl = '#34507F', K = '#0D1526', W = '#FFFFFF', S = '#D9E0EA', O = '#B9773A', Od = '#8A5223', G = '#F0B93A', Gd = '#B9811A', B = '#4C86BE';
      const E = 'M50,58 H78 V78 H92 V58 H116 V78 H130 V58 H158 V108 H188 V18 H216 V40 H236 V18 H264 V40 H284 V18 H312 V108 H342 V58 H370 V78 H384 V58 H408 V78 H422 V58 H450 V292 C450,390 342,452 250,488 C158,452 50,390 50,292 Z';
      const HULL = 'M96,316 C114,392 180,446 250,470 C320,446 386,392 404,316 C360,344 300,352 250,352 C200,352 140,344 96,316 Z';
      const SAIL = 'M118,186 H382 C396,226 396,276 380,318 C340,334 300,338 250,338 C200,338 160,334 120,318 C104,276 104,226 118,186 Z';
      const bricks = range(9, j => { const y = 24 + j * 15; return ln(`M50,${y} H450`, Rd, 3) + range(18, i => ln(`M${50 + i * 26 + (j % 2) * 13},${y} v15`, Rd, 3)); });
      const win = (x, y) => p(`M${x - 8},${y + 26} V${y} Q${x},${y - 12} ${x + 8},${y} V${y + 26} Z`, K, 4, K);
      const stripes = range(7, i => i % 2 ? '' : f(`M${118 + i * 37.7},180 C${100 + i * 42.5},230 ${100 + i * 42.5},280 ${116 + i * 38},345 H${154 + i * 38} C${142.5 + i * 42.5},280 ${142.5 + i * 42.5},230 ${155.7 + i * 37.7},180 Z`, R));
      const strakes = range(5, j => { const t = j * 21; return ln(`M${90 + j * 19},${330 + t} C${132 + j * 12},${372 + t * 0.9} 196,${386 + t * 0.85} 250,${392 + t * 0.8}`, Od, 5); });
      const shield = (x, y, c) => dot(x, y, 22, c[0], 6, K) + ln(`M${x - 17},${y} h34 M${x},${y - 17} v34`, c[1], 5) + dot(x, y, 7, G, 4, K);
      // the stem: a carved post that turns into the dragon's neck
      const NECK = 'M232,470 V300 C232,276 246,262 254,246 C262,228 256,212 238,210 C222,216 206,232 190,238 C172,244 160,236 162,224 L176,216 C168,214 160,214 154,208 C158,188 178,176 204,166 C216,160 232,158 246,162 C286,172 302,206 292,240 C284,266 268,280 268,304 V470 Z';
      const CREST = [[236, 164, -24], [264, 168, 14], [286, 190, 48], [297, 218, 82], [290, 248, 112]];
      const horns = CREST.map(([x, y, a]) => at(x, y, a, 1, p('M-11,8 C-8,-8 2,-20 16,-24 C12,-12 14,0 11,8 Z', R, 6, K))).join('');
      const twist = clip('cp80n', NECK, range(9, i => ln(`M222,${304 + i * 20} q28,14 56,-8`, Gd, 6)) + ln('M258,176 C278,188 286,214 276,238 C268,258 254,272 252,292', '#FFE08A', 6));
      const head = ln('M176,216 C190,216 204,212 214,204', K, 7) + f('M184,220 l5,11 l7,-13 Z M200,215 l5,10 l7,-14 Z', W) + dot(218, 184, 11, W, 5, K) + dot(214, 187, 5, K) + p('M200,184 C206,170 220,164 238,166 C232,172 226,178 222,184 Z', Gd, 5, K) + dot(172, 201, 3.6, K);
      const crestLine = 'M20,428' + range(11, () => ' q10,-13 21,0 t21,0');
      const wave = (y, c, w) => ln(`M20,${y}` + range(11, () => ' q10,-13 21,0 t21,0'), c, w);
      return `<path data-edge="" d="${E}" fill="${K}" stroke="${K}" stroke-width="20" stroke-linejoin="round"/>` + p(E, W, 8, W) + p(E, N, 3, K)
        + clip('cp80e', E, f('M40,10 H460 V112 H40 Z', R) + bricks + win(104, 90) + win(396, 90) + f('M40,164 H460 V400 H40 Z', Nl) + range(7, i => f(`M${250 + (i - 3) * 90 - 14},500 L250,164 L${250 + (i - 3) * 90 + 26},500 Z`, '#3F5E92')) + f('M40,384 H460 V500 H40 Z', B) + wave(394, W, 6) + wave(414, S, 5)
          + f('M40,110 H460 V164 H40 Z', N) + ln('M40,111 H460 M40,165 H460', K, 7) + ln('M40,118 H460 M40,158 H460', W, 3))
        + p('M204,54 H296 V96 H204 Z', W, 6, K) + `<text x="250" y="87" ${SANS} font-size="34" fill="${R}" text-anchor="middle" textLength="78" lengthAdjust="spacingAndGlyphs">1956</text>`
        + `<text x="250" y="150" ${SANS} font-size="34" fill="${W}" text-anchor="middle" textLength="350" lengthAdjust="spacingAndGlyphs">KØBENHAVN</text>`
        + p(SAIL, W, 8, K) + clip('cp80s', SAIL, stripes + f('M340,180 C370,230 366,290 330,345 H410 V180 Z', K, ' opacity=".16"')) + ln(SAIL, K, 8) + ln('M100,184 H400', K, 16) + ln('M100,184 H400', O, 7)
        + p(HULL, O, 8, K) + clip('cp80h', HULL, flip(strakes) + f('M250,340 C310,350 370,340 410,310 V470 H250 Z', K, ' opacity=".14"')) + ln(HULL, K, 8)
        + shield(122, 326, [R, W]) + shield(166, 340, [W, R]) + shield(209, 347, [N, W]) + shield(291, 347, [N, W]) + shield(334, 340, [W, R]) + shield(378, 326, [R, W])
        + `<g transform="translate(16 47) scale(0.94 0.9)">${horns}${p(NECK, G, 8, K)}${twist}${ln(NECK, K, 8)}${head}</g>`
        + clip('cp80w', E, p(crestLine + ' V500 H20 Z', B, 7, K) + ln(crestLine, W, 5, ' transform="translate(0 7)"') + wave(456, W, 5) + wave(474, S, 4)) + ln(E, K, 5);
    } };

  // ---------- Kinshasa: the paw and the party's torch ----------
  out['leopoldville_leopards_1980.png'] = { colors: ['#007A5E', '#F7D618'], about: 'A record of its time, not praise of it. In November 1971 the Congo, renamed Zaire, was given a new flag: green, with a yellow disc and a hand holding up a burning torch. It was the emblem of the Popular Movement of the Revolution, the party of Mobutu Sese Seko, and that was the only party the law allowed. The crest shows the torch as everyone in Kinshasa saw it then, with a leopard\'s paw in place of the hand, on a ring patterned like printed cloth. The leopard, an old sign of chiefs, had become Mobutu\'s as well, in the spotted hat he was known by. He had taken power in a coup in November 1965. The next year he had a former prime minister and three other former ministers hanged in public in Kinshasa before a huge crowd, and opponents after them were jailed, exiled or killed. He and the men around him took a fortune out of the country while most of its people grew poorer. He was driven out in May 1997, and the name Zaire and this flag went with him.',
    svg: () => { const G = '#007A5E', Y = '#F7D618', Yl = '#FFEE8C', O = '#EE9C21', Od = '#B96A12', Ol = '#FFC765', K = '#14160F', W = '#FFFFFF', R = '#D8261C', B = '#5A3314';
      const cx = 250, cy = 284, pt = (r, a) => `${n1(cx + r * Math.sin(rad(a)))},${n1(cy - r * Math.cos(rad(a)))}`;
      const SC = `M${pt(204, -6)}` + range(30, i => ` A21.5,21.5 0 0 1 ${pt(204, -6 + (i + 1) * 12)}`) + ' Z';
      const FL = 'M250,196 C206,194 178,164 184,122 C188,96 206,84 204,54 C222,62 230,76 230,92 C240,70 246,42 236,10 C274,30 288,60 284,88 C292,82 296,72 296,60 C320,84 328,112 318,142 C308,176 284,196 250,196 Z';
      const FL2 = 'M250,190 C222,186 208,164 214,138 C220,120 232,112 234,94 C248,106 250,122 250,134 C258,122 264,106 260,84 C284,106 296,132 288,156 C282,176 270,188 250,190 Z';
      const BOWL = 'M200,186 H300 L290,214 C284,226 270,230 270,238 H230 C230,230 216,226 210,214 Z', ROD = 'M233,232 H267 L260,418 C258,428 242,428 240,418 Z';
      const ARM = 'M232,250 C196,232 160,252 148,292 C136,330 112,358 70,384 L128,470 C178,446 216,408 238,366 Z';
      const rosette = (x, y, a, k) => at(x, y, a, k, `<path d="M-11,-6 C-8,-14 4,-15 10,-8 M12,0 C12,9 5,14 -3,12 M-10,9 C-14,5 -14,0 -13,-2" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/>` + dot(0, 0, 3.6, Od));
      const spots = [[176, 292, 0, 0.95], [206, 268, 60, 0.6], [162, 330, 40, 1], [194, 322, 120, 0.9], [136, 362, 10, 1], [176, 366, 200, 1.05], [208, 362, 90, 0.75], [118, 398, 60, 1], [154, 402, 150, 1], [190, 398, 30, 0.8]].map(a => rosette(...a)).join('');
      // four toes closed round the shaft, claws out
      const toe = i => { const y = 262 + i * 29, x = [286, 293, 291, 282][i]; return p(`M${x - 6},${y - 6} C${x + 14},${y - 8} ${x + 28},${y + 2} ${x + 28},${y + 18} C${x + 18},${y + 9} ${x + 6},${y + 9} ${x - 6},${y + 10} Z`, W, 6, K) + `<rect x="208" y="${y - 14}" width="${x - 208}" height="29" rx="14" fill="${O}" stroke="${K}" stroke-width="7"/>` + ln(`M226,${y - 5} H${x - 20}`, Ol, 5) + dot(244, y + 5, 3.4, K) + dot(262, y + 5, 3.4, K); };
      // the ring as printed cloth: leaves and dots, with the city along the bottom
      const cloth = range(16, i => { const a = -114 + i * (228 / 15); if (Math.abs(a) < 24) return ''; const r = 183, x = cx + r * Math.sin(rad(a)), y = cy - r * Math.cos(rad(a)); return at(x, y, a, 1, (i < 8 ? i : 15 - i) % 2 ? p('M0,-17 C11,-8 11,8 0,17 C-11,8 -11,-8 0,-17 Z', Y, 3, K) + ln('M0,-9 V9', G, 3.5) : dot(0, 0, 11, O, 3, K) + dot(0, 0, 4.5, Yl) + [[-14, -12], [14, -12], [-14, 12], [14, 12]].map(([u, v]) => dot(u, v, 3, Yl)).join('')); });
      return box(12, -8, 476, 532) + p(SC, K, 20, K) + p(FL, K, 30, K) + p(SC, Y, 6, K) + dot(cx, cy, 203, G, 6, K) + p(FL, Y, 12, Y)
        + cloth + `<defs><path id="kn80" d="M${pt(198, -125)} A198,198 0 0 0 ${pt(198, 125)}"/></defs><text ${SANS} font-size="42" fill="${W}" text-anchor="middle" letter-spacing="5"><textPath href="#kn80" startOffset="50%">KINSHASA</textPath></text>`
        + dot(cx, cy, 157, Y, 8, K) + `<circle cx="${cx}" cy="${cy}" r="146" fill="none" stroke="${G}" stroke-width="5"/>`
        + `<clipPath id="kn80c"><circle cx="${cx}" cy="${cy}" r="143"/></clipPath><g clip-path="url(#kn80c)">${p(ARM, O, 8, K)}${clip('kn80a', ARM, f('M238,366 C216,408 178,446 128,470 L112,446 C162,420 196,386 212,340 Z', Od) + spots)}${ln(ARM, K, 8)}</g>`
        + p(ROD, B, 8, K) + ln('M244,240 V412', '#8C5A2C', 5) + p(FL, R, 9, K) + ln('M196,130 C194,158 210,178 232,186', '#F2685C', 5) + f(FL2, O) + f('M250,184 C236,180 230,166 236,150 C240,142 246,138 248,128 C262,140 272,154 266,168 C263,178 258,183 250,184 Z', Yl)
        + p(BOWL, '#7A4A20', 8, K) + ln('M212,199 H288', '#C28A4A', 6) + range(4, toe);
    } };

  // ---------- Boise: a sack of spuds with its eyes open ----------
  out['boise_spuds_1980.png'] = { colors: ['#6B4226', '#F2C14E'], about: 'Idaho is not shy about potatoes. It put one across its license plate in 1928, end to end, and the plates have said Famous Potatoes since 1957. The 1980 mark opens the sack and finds the pitcher: a russet with leaves for hair and white potato blossoms in them, climbing out of a printed burlap bag. A potato has eyes all over, and on this one they work. Two are for the batter and the rest are for the man on first. Behind the name on the bag are the bare foothills that rise at the edge of Boise.',
    svg: () => { const B = '#6B4226', Bd = '#40250F', Bl = '#A8713F', T = '#C58B52', Td = '#9A6432', Tl = '#E3B179', G = '#F2C14E', K = '#1E1007', W = '#FFFFFF', U = '#EBD3A0', Us = '#CDAA6C', L = '#4E8C3A', Ld = '#2F5F26', Ll = '#8CC063';
      const BODY = 'M246,56 C322,48 376,100 376,176 C376,226 364,262 360,312 H142 C136,268 120,232 122,176 C126,106 178,62 246,56 Z';
      const SACK = 'M74,292 C62,340 52,404 60,450 C62,470 54,480 46,492 C70,500 92,496 108,488 C200,496 300,496 392,488 C408,496 430,500 454,492 C446,480 438,470 440,450 C448,404 438,340 426,292 Z';
      const RIM = 'M66,270 C120,250 380,250 434,270 C446,276 448,300 436,308 C380,328 120,328 64,308 C52,300 54,276 66,270 Z';
      const P1 = 'M68,276 C52,236 64,196 98,188 C134,184 152,214 156,250 L158,290 Z', P2 = 'M432,276 C448,236 436,196 402,188 C366,184 348,214 344,250 L342,290 Z';
      const LEAF = 'M0,0 C-20,-14 -22,-42 0,-62 C22,-42 20,-14 0,0 Z';
      const leaves = [[208, 74, -62, 1], [292, 72, 62, 1], [224, 66, -28, 1.12], [280, 64, 30, 1.12], [250, 66, 2, 1.0]];
      const HAND = 'M-34,34 C-46,8 -40,-18 -22,-22 C-16,-34 0,-34 6,-24 C16,-32 30,-24 31,-12 C42,-10 46,4 42,18 L38,36 C20,46 -18,46 -34,34 Z';
      const lv = (c, w) => leaves.map(([x, y, a, k]) => at(x, y, a, k, p(LEAF, c, w / k, c))).join('');
      const all = (c, w) => [BODY, SACK, RIM, P1, P2].map(d => p(d, c, w, c)).join('') + lv(c, w);
      const eye = (x, y, r, look = [0, 0], lid = 0) => at(x, y, 0, 1, p(`M${-r * 1.35},0 C${-r * 0.8},${-r * 1.15} ${r * 0.8},${-r * 1.15} ${r * 1.35},0 C${r * 0.8},${r * 1.05} ${-r * 0.8},${r * 1.05} ${-r * 1.35},0 Z`, W, 5, K) + dot(look[0], look[1], r * 0.52, K) + dot(look[0] - r * 0.18, look[1] - r * 0.2, r * 0.17, W) + (lid ? p(`M${-r * 1.35},0 C${-r * 0.8},${-r * 1.15} ${r * 0.8},${-r * 1.15} ${r * 1.35},0 C${r * 0.6},${-r * 0.3} ${-r * 0.6},${-r * 0.3} ${-r * 1.35},0 Z`, Td, 5, K) : ''));
      const big = s => el(s, 158, 33, 38, W, 7, K) + dot(s + (s < 250 ? 9 : -9), 166, 17, B) + dot(s + (s < 250 ? 9 : -9), 166, 11, K) + dot(s + (s < 250 ? 4 : -14), 159, 5.5, W);
      const blossom = (x, y, k) => at(x, y, 0, k, range(5, i => at(0, 0, i * 72, 1, p('M0,-2 C-12,-8 -14,-22 0,-30 C14,-22 12,-8 0,-2 Z', W, 5, K))) + dot(0, 0, 8, G, 4, K));
      const weave = range(16, j => ln(`M40,${322 + j * 11} H460`, Us, 2.4)) + range(36, i => ln(`M${44 + i * 12},300 V500`, Us, 2.4));
      const speck = [[160, 236], [338, 214], [166, 134], [330, 130], [198, 112], [300, 98], [356, 166], [142, 170], [330, 262], [176, 256]].map(([x, y]) => el(x, y, 3.4, 2.4, Td)).join('');
      const HILL = 'M40,430 C80,404 110,392 140,404 C170,384 200,372 232,392 C262,372 300,366 330,390 C360,376 400,384 460,420';
      const half = at(110, 284, -6, 1, p(HAND, W, 8, K) + ln('M-10,-20 C-12,-8 -10,0 -6,4 M12,-20 C8,-8 10,0 13,4 M31,-8 C27,0 28,6 30,8', K, 5));
      return box(18, -18, 464, 536) + all(K, 48) + all(G, 32) + all(K, 12)
        + p(P1, Bl, 8, K) + p(P2, Bl, 8, K) + ln('M78,222 C80,210 88,204 98,204', Tl, 6) + ln('M402,204 C412,204 420,210 422,222', Tl, 6) + eye(104, 230, 14, [5, 1], 1) + eye(396, 230, 14, [-5, 1], 1)
        + leaves.map(([x, y, a, k], i) => at(x, y, a, k, p(LEAF, i % 2 ? L : Ll, 7, K) + ln('M0,-6 V-48 M0,-20 l-8,-8 M0,-20 l8,-8 M0,-34 l-7,-7 M0,-34 l7,-7', Ld, 4))).join('')
        + p(BODY, T, 8, K) + clip('bo80b', BODY, f('M330,50 C360,120 350,230 316,320 H390 V50 Z', Td, ' opacity=".6"') + f('M150,190 C144,130 176,88 214,78 C178,100 162,140 162,196 Z', Tl) + speck) + ln(BODY, K, 8)
        + blossom(214, 62, 0.92) + blossom(278, 56, 1.05)
        + big(212) + big(290) + ln('M178,112 C190,102 212,100 226,108', K, 9) + ln('M276,106 C290,98 312,102 324,114', K, 9)
        + eye(250, 106, 9, [0, 2]) + eye(154, 210, 12, [-5, 0]) + eye(348, 204, 12, [5, 0], 1) + eye(342, 244, 9, [4, 0])
        + p('M184,218 C208,232 292,232 318,214 C318,250 288,272 250,272 C214,272 184,250 184,218 Z', '#5A1710', 7, K) + f('M190,223 C214,234 288,234 313,219 L309,234 C282,244 220,244 194,236 Z', W) + f('M222,262 C234,248 268,248 280,261 C262,270 240,270 222,262 Z', '#D9614E') + ln('M176,216 q6,-4 10,-3 M316,211 q6,-2 10,2', K, 6)
        + p(SACK, U, 8, K) + clip('bo80s', SACK, weave + f(HILL + ' V500 H40 Z', G, ' opacity=".85"') + ln(HILL, Bl, 5) + f('M400,300 C424,360 420,440 408,500 H470 V300 Z', Td, ' opacity=".35"')) + ln(SACK, K, 8)
        + `<text x="250" y="432" ${SERIF} font-size="92" fill="${B}" stroke="${U}" stroke-width="16" stroke-linejoin="round" paint-order="stroke" text-anchor="middle" textLength="318" lengthAdjust="spacingAndGlyphs">SPUDS</text>`
        + `<text x="250" y="468" ${SANS} font-size="26" fill="${Bd}" text-anchor="middle" textLength="236" lengthAdjust="spacing">BOISE, IDAHO</text>`
        + p(RIM, U, 8, K) + clip('bo80r', RIM, range(34, i => ln(`M${50 + i * 12.6},250 V330`, Us, 3)) + ln('M56,300 C120,320 380,320 444,300', B, 7, ' stroke-dasharray="16 12"')) + ln(RIM, K, 8) + flip(half);
    } };

  // ---------- Montreal: Habitat 67 ----------
  out['montreal_expos_alt_1980.png'] = { colors: ['#003087', '#E4002B'], about: 'The other thing Expo 67 left standing. Across the water from the fair\'s dome, on the Cité du Havre, Moshe Safdie stacked 354 concrete boxes, all cast to one size in a factory beside the site, into 158 apartments in which one family\'s roof is the next one\'s garden. He was in his twenties, and the scheme began as his thesis at McGill. The sleeve patch piles the boxes up in the club\'s blue and white, with maples turning red on the terraces and the St. Lawrence at the foot.',
    svg: () => { const N = '#003087', K = '#001A4D', B = '#2F6FCB', Bd = '#0B4BA6', Bl = '#8FC1F0', W = '#FFFFFF', S = '#DDE8F5', R = '#E4002B', Rl = '#FF6A7C', Y = '#FFD978';
      const u = 50, h = 47, X0 = 250, Y0 = 208, P = (x, y, z) => [X0 + (x - y) * u * 0.866, Y0 + (x + y) * u * 0.5 - z * h], q = a => 'M' + a.map(v => P(...v).map(n1).join(',')).join(' L') + ' Z';
      // [x, y, z, length along x, length along y]
      const BX = [[0, 0, 0, 3, 3], [0, 3, 0, 2, 1], [2, 3, 0, 2, 1], [3, 1, 0, 1, 2], [3, 0, 0, 1, 1],
        [0, 0, 1, 2, 2], [0, 2, 1, 1, 2], [1, 3, 1, 1, 1], [1, 2, 1, 2, 1], [2, 0, 1, 1, 2], [3, 0, 1, 1, 2],
        [0, 0, 2, 2, 1], [2, 0, 2, 2, 1], [0, 1, 2, 1, 1], [0, 2, 2, 1, 1], [1, 1, 2, 1, 2],
        [0, 0, 3, 1, 2], [1, 0, 3, 2, 1], [0, 0, 4, 2, 1]];
      const face = ([x, y, z, a, b]) => [q([[x, y, z + 1], [x + a, y, z + 1], [x + a, y + b, z + 1], [x, y + b, z + 1]]), q([[x, y + b, z], [x + a, y + b, z], [x + a, y + b, z + 1], [x, y + b, z + 1]]), q([[x + a, y, z], [x + a, y + b, z], [x + a, y + b, z + 1], [x + a, y, z + 1]])];
      const winY = (x, y, z, t0, t1, c) => p(q([[x + t0, y, z + 0.24], [x + t1, y, z + 0.24], [x + t1, y, z + 0.76], [x + t0, y, z + 0.76]]), c, 3.5, K), winX = (x, y, z, t0, t1, c) => p(q([[x, y + t0, z + 0.24], [x, y + t1, z + 0.24], [x, y + t1, z + 0.76], [x, y + t0, z + 0.76]]), c, 3.5, K);
      const draw = b => { const [x, y, z, a, c] = b, [t, l, r] = face(b), s = (x * 3 + y * 5 + z * 7) % 4; let o = p(t, W, 5, K) + p(l, B, 5, K) + p(r, N, 5, K);
        o += a >= 2 ? winY(x, y + c, z, 0.25, 1.05, s % 2 ? Y : S) + winY(x, y + c, z, 1.3, 1.72, S) : winY(x, y + c, z, 0.25, 0.75, s === 1 ? Y : S);
        return o + (c >= 2 ? winX(x + a, y, z, 0.28, 0.7, Bl) + winX(x + a, y, z, 0.95, 1.75, s % 2 ? Bl : Y) : winX(x + a, y, z, 0.25, 0.75, s === 2 ? Y : Bl)); };
      const tree = (x, y, z, k) => { const [a, b] = P(x, y, z); return at(a, b, 0, k, ln('M0,2 V-12', K, 7) + p('M0,-46 C10,-46 16,-38 15,-31 C24,-28 24,-13 13,-10 C6,-6 -6,-6 -13,-10 C-24,-13 -24,-28 -15,-31 C-16,-38 -10,-46 0,-46 Z', R, 5, K) + ln('M-9,-28 q3,-9 10,-9', Rl, 5)); };
      // drawn from the back: a box is behind another when it ends before the other starts
      const items = BX.map(b => ({ z: b[2], b: [b[0], b[1], b[0] + b[3], b[1] + b[4]], s: draw(b) })).concat([[3.5, 3.5, 1, 0.95], [2.5, 3.5, 1, 0.75], [2.5, 2.5, 2, 0.85], [0.5, 3.5, 2, 0.85], [1.5, 3.5, 2, 0.7], [3.5, 1.5, 2, 0.85], [3.5, 0.5, 3, 0.8], [1.5, 2.4, 3, 0.8], [0.5, 1.5, 4, 0.8]].map(([x, y, z, k]) => ({ z, b: [x - 0.1, y - 0.1, x + 0.1, y + 0.1], s: tree(x, y, z, k) })));
      const before = (a, c) => a.b[2] <= c.b[0] || a.b[3] <= c.b[1];
      let body = ''; for (let z = 0; z < 5; z++) { const l = items.filter(i => i.z === z); while (l.length) { let i = l.findIndex(c => l.every(o => o === c || !(before(o, c) && !before(c, o)))); if (i < 0) i = 0; body += l.splice(i, 1)[0].s; } }
      const WAT = 'M44,344 C60,328 84,328 100,344 C116,360 134,360 150,344 L250,300 L350,344 C366,360 384,360 400,344 C416,328 440,328 456,344 C458,394 400,440 250,470 C100,440 42,394 44,344 Z';
      const sil = (c, w) => BX.map(b => face(b).map(d => p(d, c, w, c)).join('')).join('') + p(WAT, c, w, c);
      const waves = range(4, j => ln(`M${20 - j * 12},${382 + j * 24}` + range(11, () => ' q12,-14 24,0 t24,0'), j % 2 ? W : Bl, 6));
      return box(16, -54, 468, 550) + sil(K, 44) + sil(R, 32) + sil(W, 18) + p(WAT, Bd, 8, K) + clip('mt80w', WAT, waves) + ln(WAT, K, 8) + body;
    } };

  // ---------- Rome: the big nose ----------
  out['rome_eagles_alt_1980.png'] = { colors: ['#3B2A6E', '#D4AF37'], about: 'Rome gives its water away. Iron drinking fountains have stood in its streets and squares since the 1870s, more than two thousand of them, running day and night, and Romans call one a nasone, a big nose, after the bent spout. The first ones had dragons\' heads for spouts, and a few of those are left, one of them by the Pantheon. This one has an eagle\'s, and few birds have more nose to offer. The trick with a real one is to stop the end of the spout with a finger, so that the water jumps out of a small hole on top and can be drunk standing up.',
    svg: () => { const V = '#3B2A6E', Vd = '#231745', Vl = '#6B57AE', G = '#D4AF37', Gl = '#F6DE8B', Gd = '#94751A', K = '#150D2C', W = '#FFFFFF', S = '#DAD5EA', Sd = '#A9A0C8', A = '#7CC4E8', Al = '#D6F0FC';
      const COL = 'M112,150 H254 V404 H112 Z', CAP = 'M98,150 C98,96 134,66 183,64 C232,66 268,96 268,150 Z', KNOB = 'M168,66 C152,52 160,28 183,26 C206,28 214,52 198,66 Z', LIP = 'M92,142 H274 C282,142 284,150 282,160 C280,168 276,170 270,170 H96 C90,170 86,168 84,160 C82,150 84,142 92,142 Z';
      const BASE = 'M104,396 H262 L276,428 H290 V462 H76 V428 H90 Z', GRATE = 'M282,436 H452 C462,436 466,444 464,452 C462,460 458,462 450,462 H282 Z';
      const HEAD = 'M206,300 C196,248 212,190 262,168 C316,148 372,166 392,206 C426,204 452,220 456,250 C458,270 452,288 440,300 C434,284 424,272 404,268 C388,266 372,268 360,274 C350,300 328,318 300,326 L288,310 L276,334 L258,314 L240,336 L228,314 Z';
      const BEAK = 'M392,206 C426,204 452,220 456,250 C458,270 452,288 440,300 C434,284 424,272 404,268 C388,266 372,268 358,272 C362,258 366,244 364,232 C368,218 378,210 392,206 Z', LOW = 'M358,274 C376,268 396,270 410,276 C414,284 408,292 398,294 C380,298 362,292 352,286 Z';
      const JET = 'M414,280 C424,274 436,284 441,298 C448,330 446,380 450,440 H404 C410,380 416,330 414,300 Z', SPL = 'M376,444 C380,428 392,424 400,432 C404,416 422,412 430,424 C440,414 456,420 458,434 C468,430 478,436 478,448 C476,458 380,458 376,444 Z';
      const all = (c, w) => [COL, CAP, KNOB, LIP, BASE, GRATE, HEAD, LOW, JET, SPL].map(d => p(d, c, w, c)).join('');
      const flute = range(5, i => ln(`M${130 + i * 27},186 V384`, Vd, 7) + ln(`M${137 + i * 27},186 V384`, Vl, 3));
      const feathers = [[232, 214, 100], [226, 246, 96], [234, 278, 88], [262, 196, 116], [256, 230, 104], [260, 262, 92], [264, 294, 82], [292, 224, 110], [288, 256, 96], [292, 288, 84], [318, 254, 88], [320, 290, 70]].map(([x, y, a]) => at(x, y, a, 1, p('M-12,-9 C2,-13 14,-8 22,0 C14,8 2,13 -12,9', W, 4.5, Sd))).join('');
      return box(28, -2, 480, 496) + all(K, 48) + all(G, 34) + all(W, 16)
        + p(JET, A, 7, K) + ln('M428,300 C432,340 428,390 428,430', Al, 7) + ln('M438,320 C440,350 440,380 442,410 M419,330 C418,360 415,390 414,416', W, 4)
        + p(GRATE, Vl, 8, K) + p(KNOB, G, 8, K) + ln('M173,40 q6,-7 14,-5', Gl, 5) + p(CAP, V, 8, K) + clip('ro80c', CAP, f('M98,150 C98,96 134,66 183,64 C150,80 132,110 130,150 Z', Vl) + ln('M183,64 C166,90 160,120 160,150 M183,64 C200,90 208,120 208,150', Vd, 6)) + ln(CAP, K, 8)
        + p(COL, V, 8, K) + flute + p(BASE, V, 8, K) + ln('M100,414 H266', Vl, 6) + ln('M84,440 H282', G, 6) + p(LIP, G, 8, K) + ln('M98,151 H262', Gl, 5)
        + p('M218,190 C186,200 184,318 214,330 L238,330 V190 Z', G, 8, K) + ln('M208,216 C200,240 200,280 208,306', Gl, 5)
        + p(HEAD, W, 8, K) + clip('ro80h', HEAD, f('M206,300 C250,310 320,300 360,262 V340 H200 Z', S) + feathers) + ln(HEAD, K, 8) + p(LOW, Gd, 7, K) + p(BEAK, G, 8, K) + ln('M392,220 C420,218 438,230 443,252', Gl, 7) + ln('M364,254 C384,250 404,250 420,256', Gd, 5) + ln('M388,234 q9,-6 16,0', K, 6)
        + p('M316,196 C332,190 352,196 362,212 C350,220 330,220 318,212 Z', Gl, 6, K) + dot(342, 206, 7.5, K) + p('M296,184 C324,174 352,180 374,200 C350,196 326,196 304,200 Z', V, 6, K)
        + p(SPL, Al, 7, K) + ln('M394,444 q8,-8 16,0 M424,440 q8,-8 16,0', A, 5);
    } };

  // ---------- Phoenix: the last match ----------
  out['phoenix_firebirds_alt_1980.png'] = { colors: ['#B33A1E', '#F0B323', '#008249'], about: 'Before the freeways, four national highways, US 60, 70, 80 and 89, ran into Phoenix together along Van Buren Street, and motels lined it by the dozen under neon signs, each trying to outshine the one next door. A guest took home a tan and a book of matches. The sleeve patch is one of those matchbooks, with a desert sun and saguaros printed on the cover. Somebody has struck a match, and the phoenix has done what it always does with a fire.',
    svg: () => { const R = '#B33A1E', Rd = '#7C2210', Y = '#F0B323', Yl = '#FFE08A', O = '#EE7B22', K = '#26100A', W = '#FFFFFF', C = '#FFF3D6', Cs = '#E3CB9A', G = '#008249', H = '#2A5FA8';
      const BACK = 'M96,150 C96,132 104,124 122,124 H378 C396,124 404,132 404,150 V400 H96 Z', FLAP = 'M84,376 H416 C422,376 424,380 424,386 V470 C424,482 418,488 406,488 H94 C82,488 76,482 76,470 V386 C76,380 78,376 84,376 Z';
      const WING = 'M236,214 C206,206 186,190 176,166 C170,176 154,178 142,170 C148,164 150,158 148,150 C130,156 108,148 98,132 C108,132 114,126 116,118 C92,116 72,98 68,74 C80,80 90,78 96,72 C76,58 66,36 72,12 C94,48 128,58 158,76 C190,94 216,122 230,158 Z';
      const TAIL = 'M218,206 C206,236 214,262 238,284 L250,300 L262,284 C286,262 294,236 282,206 Z';
      const HD = 'M222,214 C214,172 218,134 226,112 C230,92 240,80 252,78 C244,66 246,46 258,30 C258,42 264,48 270,50 C268,42 272,32 280,26 C278,40 286,54 284,72 C294,78 300,86 304,100 C294,98 286,100 282,104 C280,124 288,170 278,214 C268,236 232,236 222,214 Z';
      const stick = (x, i) => { const d = (i < 4 ? i : 7 - i) % 2 * 7; return p(`M${x - 11},400 V${268 + d} H${x + 11} V400 Z`, C, 6, K) + ln(`M${x + 5},${290 + d} V380`, Cs, 5) + p(`M${x - 14},${278 + d} C${x - 18},${252 + d} ${x - 8},${240 + d} ${x},${240 + d} C${x + 8},${240 + d} ${x + 18},${252 + d} ${x + 14},${278 + d} Z`, R, 6, K) + ln(`M${x - 6},${262 + d} q1,-9 6,-11`, '#F0906A', 4); };
      const sag = 'M-9,40 V16 H-18 C-28,16 -34,10 -34,0 V-10 C-34,-18 -22,-18 -22,-10 V-2 C-22,2 -20,4 -16,4 H-9 V-30 C-9,-44 9,-44 9,-30 V-2 H16 C20,-2 22,-4 22,-8 V-18 C22,-26 34,-26 34,-18 V-4 C34,8 28,12 18,12 H9 V40 Z';
      const sil = (c, w) => p(BACK, c, w, c) + p(FLAP, c, w, c) + flip(p(WING, c, w, c)) + p(HD, c, w, c);
      const rays = range(13, i => { const a = -78 + i * 13, e = b => `${n1(250 + 330 * Math.sin(rad(b)))},${n1(300 - 330 * Math.cos(rad(b)))}`; return i % 2 ? '' : f(`M250,300 L${e(a - 5)} L${e(a + 5)} Z`, '#2FA36F'); });
      const wing = p(WING, R, 8, K) + clip('px80w', WING, f('M240,214 C214,190 190,160 160,134 C130,110 96,84 74,40 L110,62 C160,84 210,120 236,170 Z', O) + f('M240,200 C220,170 190,134 150,106 C126,90 104,76 88,52 C130,84 200,96 236,170 Z', Y) + ln('M176,166 C172,148 160,132 146,122 M148,150 C140,132 128,118 112,106 M116,118 C108,102 98,90 86,80', Rd, 5)) + ln(WING, K, 8);
      return box(42, -20, 416, 540) + sil(K, 46) + sil(Y, 32) + sil(K, 12)
        + p(BACK, G, 8, K) + clip('px80b', BACK, rays) + ln(BACK, K, 8)
        + [122, 154, 186, 218, 282, 314, 346, 378].map(stick).join('') + p('M238,400 V286 H262 V400 Z', C, 7, K) + ln('M256,310 V380', Cs, 5) + f('M241,288 H259 V312 C254,318 246,306 241,314 Z', K)
        + flip(wing) + p(TAIL, O, 8, K) + f('M250,280 C232,262 228,242 236,222 H264 C272,242 268,262 250,280 Z', Yl) + p(HD, R, 8, K) + clip('px80h', HD, f('M222,214 C230,190 236,160 236,130 C250,150 262,180 262,240 H222 Z', O) + f('M232,240 C236,214 240,196 240,176 C252,196 256,214 256,240 Z', Y) + ln('M258,36 C254,50 258,62 266,72', O, 6))
        + ln(HD, K, 8) + p('M284,78 C296,82 304,92 306,106 C296,100 286,102 278,106 C274,98 276,84 284,78 Z', Y, 6, K) + dot(264, 92, 6.5, W, 4, K) + dot(265.5, 92, 2.6, K) + ln('M254,82 L272,84', K, 5)
        + p(FLAP, R, 8, K) + clip('px80f', FLAP, dot(250, 440, 40, Y, 6, K) + range(7, i => { const a = rad(180 + i * 30); return ln(`M${n1(250 + 52 * Math.cos(a))},${n1(440 + 48 * Math.sin(a))} L${n1(250 + 68 * Math.cos(a))},${n1(440 + 58 * Math.sin(a))}`, i === 3 ? 'none' : Yl, 5); }) + p('M60,440 C130,432 200,446 250,440 C300,446 370,432 440,440 V500 H60 Z', Rd, 6, K) + at(136, 420, 0, 0.8, p(sag, G, 7, K)) + at(364, 420, 0, 0.8, p(sag, G, 7, K)) + f('M70,462 H430 V492 H70 Z', '#4A2A20') + ln('M70,461 H430', K, 6) + range(30, i => dot(84 + i * 11.6, 470 + (i % 2) * 7, 2, '#8A6250'))) + ln(FLAP, K, 8)
        + ln('M230,390 H270', K, 11) + ln('M230,390 H270', '#D7DCE2', 5);
    } };

  return out;
};
