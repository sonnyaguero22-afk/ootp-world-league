// 2000: Seattle, Baltimore, Richmond and Tulsa redrawn (a sunflower sea star, the Baltimore checkerspot butterfly, a flying
// squirrel over a dogwood bloom, a pumpjack with a horse's head). `data-edge` marks what the renderer trims to.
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
  const mirror = s => `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const both = s => s + mirror(s);
  const P = q => q.map(n1).join(',');
  const poly = q => 'M' + q.map(P).join(' L') + ' Z';
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  // A smooth curve through points (Catmull-Rom), closed unless `open`.
  const curve = (q, open) => { const n = q.length, at = i => open ? q[Math.max(0, Math.min(n - 1, i))] : q[(i + n) % n]; let d = 'M' + P(q[0]); for (let i = 0; i < (open ? n - 1 : n); i++) { const [a, b, c, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)]; d += ` C${P([b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6])} ${P([c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6])} ${P(c)}`; } return d + (open ? '' : ' Z'); };
  const rad = a => a * Math.PI / 180;

  // ---------- Seattle: the sunflower sea star ----------
  out['seattle_mariners_2000.png'] = { colors: ['#0C2C56', '#005C5C'],
    about: 'Sailors steered by the stars overhead. This one is under them. The sunflower sea star lives along the Pacific coast and in Puget Sound, and it is one of the largest and fastest sea stars there are: a grown one has 16 to 24 arms, can spread to nearly three feet from tip to tip, and hunts across the bottom at up to 40 inches a minute. Most stars have five arms, and this one starts life that way and grows the rest. The 2000 crest has twenty, in the navy and teal of the sound, all of them on the move. The club had already worn what floats on the water, from a ferry to a cedar canoe, and an orca, an octopus and a salmon from under it.',
    svg: () => { const N = '#0C2C56', NL = '#1D4C86', ND = '#07193A', T = '#005C5C', TL = '#17908C', TH = '#63CBBF', TP = '#C6F0E4', K = '#050F24', W = '#FFFFFF';
      const c = [250, 238], A = 20;
      // an arm: a tapering tube along a bent spine
      const arm = i => { const a = rad(-90 + i * 360 / A), back = i % 2, len = back ? 214 : 240, bend = .2 + .06 * Math.sin(i * 2.3), w0 = back ? 24 : 27; const L = [], R = [], S = []; for (let k = 0; k <= 8; k++) { const t = k / 8, r = 70 + (len - 70) * t, an = a + bend * t * t, w = w0 * (1 - .68 * t * t), x = c[0] + r * Math.cos(an), y = c[1] + r * Math.sin(an), tn = an + bend * t; S.push([x, y, w, tn]); L.push([x + w * Math.sin(tn), y - w * Math.cos(tn)]); R.unshift([x - w * Math.sin(tn), y + w * Math.cos(tn)]); } const e = S[8]; return { S, d: curve([...L, [e[0] + 9 * Math.cos(e[3]), e[1] + 9 * Math.sin(e[3])], ...R]), lit: curve(L.map((q, k) => lerp(q, S[k], .42)), true), dk: curve(R.map((q, k) => lerp(q, S[8 - k], .3)), true), back }; };
      const arms = Array.from({ length: A }, (_, i) => arm(i));
      const draw = m => p(m.d, m.back ? N : TL, 8, K) + ln(m.dk, m.back ? ND : T, 11) + ln(m.lit, m.back ? NL : TH, m.back ? 7 : 6) + m.S.slice(1).map((q, k) => dot(q[0], q[1], 6.6 - k * .45, m.back ? TH : TP, 2.5, m.back ? ND : T)).join('');
      const letters = (fill, st, w, dy = 0) => `<defs><path id="sw" d="M-20,392 Q250,340 520,392"/></defs><text transform="translate(0 ${dy})" font-family="Impact, sans-serif" font-size="124" fill="${fill}" text-anchor="middle"${st ? halo(st, w) : ''}><textPath href="#sw" startOffset="50%" textLength="488" lengthAdjust="spacingAndGlyphs">MARINERS</textPath></text>`;
      const sil = (cc, w) => arms.map(m => p(m.d, cc, w, cc)).join('') + letters(cc, cc, w + 8, 5);
      return box(-26, -30, 552, 536) + sil(K, 38) + sil(W, 25) + sil(K, 11)
        + arms.filter(m => m.back).map(draw).join('') + arms.filter(m => !m.back).map(draw).join('')
        + dot(250, 238, 96, TL, 8, K) + p('M158,248 A92,92 0 0 0 342,248 C328,300 290,316 250,316 C210,316 172,300 158,248 Z', T) + ln('M174,196 A86,86 0 0 1 300,168', TH, 8)
        + range(10, i => range(4, k => { const a = rad(-90 + i * 36 + 4), r0 = 26 + k * 19; return dot(250 + r0 * Math.cos(a), 238 + r0 * Math.sin(a), 4.4 + k * .9, TP, 2.5, T); })) + range(10, i => range(2, k => { const a = rad(-72 + i * 36 + 4), r0 = 60 + k * 21; return dot(250 + r0 * Math.cos(a), 238 + r0 * Math.sin(a), 4.6 + k, TH, 2.5, T); })) + dot(250, 238, 10, TP, 3, T)
        + letters(K, K, 20, 8) + letters(W, K, 13)
        + `<text x="250" y="428" font-family="Impact, sans-serif" font-size="46" fill="${TP}" text-anchor="middle" letter-spacing="7"${halo(K, 14)}>SEATTLE</text>`; } };

  // ---------- Baltimore: the checkerspot ----------
  out['baltimore_orioles_2000.png'] = { colors: ['#DF4601', '#000000'],
    about: 'The oriole is not the only thing in Maryland named for the Calverts, the Lords Baltimore. The Baltimore checkerspot is a butterfly, and it got its name the same way the bird did, for wearing the orange and black of the family\'s shield. It has been the state insect since 1973, and its caterpillars feed on white turtlehead, a flower of wet meadows. It was still common then; it has since become scarce. The 2000 crest gives the bird a season off. The wings carry the butterfly\'s real pattern, orange along the edges and rows of white spots inside, with the club\'s name in the black of the lower pair.',
    svg: () => { const O = '#DF4601', OL = '#FF7A2E', OH = '#FFB072', OD = '#9C2E00', K = '#0B0908', G = '#2B2522', GL = '#4A403A', C = '#FFF6E6', CD = '#DCCDB2', W = '#FFFFFF';
      const F0 = [262, 206], H0 = [262, 206];
      const FM = [[330, 62], [392, 26], [452, 14], [486, 30], [492, 72], [482, 118], [470, 162], [452, 204], [424, 236]];
      const HM = [[446, 222], [474, 256], [478, 300], [462, 346], [430, 388], [384, 418], [338, 440], [298, 446], [268, 438], [250, 420]];
      const wing = (r, M) => { const S = curve(M, true); return `M${P(r)} L` + S.slice(1) + ' Z'; };
      const pt = (M, u) => { const n = M.length - 1, k = Math.min(n - 1, Math.floor(u * n)), f = u * n - k, [a, b, c, e] = [M[Math.max(0, k - 1)], M[k], M[k + 1], M[Math.min(n, k + 2)]]; return [0, 1].map(j => .5 * ((2 * b[j]) + (-a[j] + c[j]) * f + (2 * a[j] - 5 * b[j] + 4 * c[j] - e[j]) * f * f + (-a[j] + 3 * b[j] - 3 * c[j] + e[j]) * f * f * f)); };
      const row = (r, M, n, u0, u1, t0, t1, g) => range(n, i => { const a = u0 + (u1 - u0) * i / n, b = u0 + (u1 - u0) * (i + 1) / n, e = (b - a) * .1; const q = (u, t) => lerp(r, pt(M, u), t); return g(q(a + e, t0), q(b - e, t0), q(b - e, t1), q(a + e, t1), q((a + b) / 2, (t0 + t1) / 2), q((a + b) / 2, t1 + .03), q((a + b) / 2, t0 - .02)); });
      const cell = (f, hi) => (a, b, c, d, m, o, i) => p(`M${P(a)} Q${P(i)} ${P(b)} L${P(c)} Q${P(o)} ${P(d)} Z`, f, 4, f) + ln(`M${P(lerp(d, a, .22))} Q${P(lerp(o, i, .22))} ${P(lerp(c, b, .22))}`, hi, 4);
      const spot = s => (a, b, c, d, m) => `<ellipse cx="${n1(m[0])}" cy="${n1(m[1])}" rx="${s}" ry="${s * .8}" fill="${C}" transform="rotate(${n1(Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI)} ${P(m)})"/>`;
      const fw = wing(F0, FM), hw = wing(H0, HM);
      const veins = (r, M, n, t) => range(n - 1, i => ln(`M${P(lerp(r, pt(M, (i + 1) / n), .12))} L${P(lerp(r, pt(M, (i + 1) / n), t))}`, GL, 3));
      const right = p(hw, G, 9, K) + clip('bhw', hw, row(H0, HM, 11, 0, 1, .86, .95, cell(O, OH)))
        + p(fw, G, 9, K) + clip('bfw', fw, p(`M${P(F0)} L330,62 L486,14 L500,60 Z`, GL, 0, 'none', ' opacity=".45"') + veins(F0, FM, 9, .8) + row(F0, FM, 9, .02, 1, .84, .945, cell(O, OH)) + row(F0, FM, 9, .02, 1, .69, .77, spot(8.5)) + row(F0, FM, 9, .02, 1, .54, .62, spot(7)) + row(F0, FM, 5, .06, .96, .3, .42, cell(O, OL)));
      const sil = (c, w) => both(p(fw, c, w, c) + p(hw, c, w, c)) + ln('M250,120 V250', c, w + 36) + both(ln('M258,118 C268,80 284,52 304,34', c, w + 6) + dot(306, 32, 7, c, w, c));
      const body = p('M250,108 C270,108 276,124 272,142 C284,160 282,190 274,206 C278,230 270,274 250,300 C230,274 222,230 226,206 C218,190 216,160 228,142 C224,124 230,108 250,108 Z', G, 8, K);
      return box(-18, -14, 536, 488) + sil(K, 38) + sil(W, 25) + sil(K, 11)
        + both(ln('M258,118 C268,80 284,52 304,34', K, 7) + dot(306, 32, 8, O, 4, K)) + both(right)
        + `<defs><path id="bword" d="M42,322 Q250,462 458,322"/></defs>`
        + both(row(H0, HM, 7, .09, .47, .7, .78, spot(7.5)) + row(H0, HM, 5, .1, .47, .5, .58, spot(6.5)) + row(H0, HM, 3, .06, .5, .24, .4, cell(O, OL)))
        + `<text font-family="Rockwell, DejaVu Serif, serif" font-weight="900" font-size="80" fill="${O}" text-anchor="middle"${halo(C, 9)}><textPath href="#bword" startOffset="50%" textLength="372" lengthAdjust="spacingAndGlyphs">ORIOLES</textPath></text>`
        + body + range(5, i => ln(`M${231 + i * 2.6},${216 + i * 15} Q250,${224 + i * 15} ${269 - i * 2.6},${216 + i * 15}`, O, 5)) + ln('M236,152 C230,168 230,186 236,198', GL, 6) + both(dot(262, 124, 7, O, 3, K)); } };

  // ---------- Richmond: the squirrel over the dogwood ----------
  out['richmond_flying_squirrels_2000.png'] = { colors: ['#D31245', '#BABCBE'],
    about: 'The flying squirrel comes down head first in front of a dogwood in bloom, a paw for each petal. The flowering dogwood has been Virginia\'s state flower since 1918 and its state tree since 1956. The four white petals are not petals at all but bracts, a kind of leaf, around a button of tiny flowers. The squirrel does not really fly either. It spreads the loose skin between its wrists and ankles and glides, steering with a flat tail, and drops the tail to brake before it lands. It covers thirty feet or so as a rule, and as much as 270 from a tall tree on a slope. The bloom is in the club\'s silver, touched with its crimson at the tips.',
    svg: () => { const R = '#D31245', RL = '#F0486F', RD = '#8E0A2D', S = '#BABCBE', SL = '#E4E6E8', SD = '#8A8E94', W = '#FFFFFF', K = '#1C0A12', B = '#94674A', BL = '#C39A78', BD = '#5E3B2A', C = '#FBEBD6', CD = '#DDBE9E';
      // a bract pointing up from (250,250)
      const BR = 'M250,262 C190,226 140,150 156,82 C164,36 204,10 236,20 C243,24 247,36 250,52 C253,36 257,24 264,20 C296,10 336,36 344,82 C360,150 310,226 250,262 Z';
      const bract = a => '<g transform="rotate(' + a + ' 250 250)">' + p(BR, W, 9, K) + clip('rb' + a, BR, p('M250,262 C310,226 360,150 344,82 C342,68 336,56 328,46 C338,120 304,196 250,262 Z', S) + both(ln('M246,220 C212,180 186,130 186,76', S, 6) + ln('M247,220 C230,170 216,120 216,66', S, 6)) + ln('M250,240 V80', SD, 6) + p('M192,4 H308 C306,62 280,86 250,88 C220,86 194,62 192,4 Z', RL) + p('M214,4 H286 C286,50 270,68 250,70 C230,68 214,50 214,4 Z', R)) + p(BR, 'none', 8, K) + '</g>';
      const ANG = [48, 132, 228, 312];
      const TAIL = 'M250,170 C206,150 180,104 184,52 C186,16 204,2 208,-14 C220,-14 230,-24 250,-34 C270,-24 280,-14 292,-14 C296,2 314,16 316,52 C320,104 294,150 250,170 Z';
      // the glider coming straight down at us: ankles above, wrists below, the skin stretched between them
      const MEM = 'M250,112 C288,118 330,112 366,92 C378,86 390,96 386,108 C374,164 388,224 424,276 C432,290 426,304 410,306 C360,312 320,316 250,330 C180,316 140,312 90,306 C74,304 68,290 76,276 C112,224 126,164 114,108 C110,96 122,86 134,92 C170,112 212,118 250,112 Z';
      const HEAD = 'M250,206 C300,204 340,228 350,268 C358,304 344,336 318,356 C300,372 278,382 250,382 C222,382 200,372 182,356 C156,336 142,304 150,268 C160,228 200,204 250,206 Z';
      const EAR = 'M296,226 C298,196 322,180 346,190 C368,202 366,236 342,256 Z';
      const word = (f, st, w, dy = 0) => '<defs><path id="rw" d="M0,448 Q250,508 500,448"/></defs><text transform="translate(0 ' + dy + ')" font-family="Cooper Black, Elephant, DejaVu Serif, serif" font-size="88" fill="' + f + '" text-anchor="middle"' + halo(st, w) + '><textPath href="#rw" startOffset="50%" textLength="480" lengthAdjust="spacingAndGlyphs">SQUIRRELS</textPath></text>';
      const hand = '<g transform="translate(428 304) rotate(112)">' + [-42, -14, 14, 42].map(q => '<g transform="rotate(' + q + ')">' + p('M-8,0 V-30 C-8,-42 8,-42 8,-30 V0 Z', C, 6, K) + '</g>').join('') + p('M-20,14 C-24,-16 24,-16 20,14 Z', C) + '</g>';
      const foot = '<g transform="translate(378 92) rotate(48)">' + [-34, 0, 34].map(q => '<g transform="rotate(' + q + ')">' + p('M-7,0 V-24 C-7,-34 7,-34 7,-24 V0 Z', C, 6, K) + '</g>').join('') + p('M-15,10 C-18,-10 18,-10 15,10 Z', C) + '</g>';
      const sil = (c, w) => ANG.map(a => '<g transform="rotate(' + a + ' 250 250)">' + p(BR, c, w, c) + '</g>').join('') + dot(250, 250, 170, c, w, c) + p(TAIL, c, w, c) + both(dot(436, 306, 26, c, w, c)) + word(c, c, w + 6, 8);
      return box(-28, -56, 556, 592) + sil(K, 38) + sil(W, 25) + sil(K, 11)
        + dot(250, 250, 170, R, 8, K) + ANG.map(bract).join('')
        + p(TAIL, B, 9, K) + clip('rt', TAIL, p('M250,-50 C330,0 330,130 250,180 Z', BD) + range(10, i => ln('M250,' + (142 - i * 17) + ' L200,' + (112 - i * 17) + ' M250,' + (142 - i * 17) + ' L300,' + (112 - i * 17), BL, 6)) + ln('M250,160 V-26', K, 5)) + p(TAIL, 'none', 8, K)
        + both(foot + hand)
        + p(MEM, BL, 9, K) + clip('rm', MEM, p('M250,100 C300,116 326,170 330,240 L330,340 H170 L170,240 C174,170 200,116 250,100 Z', B) + p('M250,100 C292,130 300,220 300,340 H370 C340,250 336,160 330,104 Z', BD, 0, 'none', ' opacity=".35"')
          + both(ln('M296,166 C322,156 348,138 376,102', BD, 46) + ln('M296,166 C322,156 348,138 376,102', B, 36) + ln('M270,262 C330,262 370,272 416,292', BD, 50) + ln('M270,262 C330,262 370,272 416,292', B, 40) + ln('M356,268 C376,272 394,278 408,284 M330,142 C344,132 356,122 364,112', BL, 6) + ln('M384,106 C370,164 384,226 420,280', C, 17) + ln('M371,112 C360,166 370,222 398,262', K, 6) + ln('M346,166 C348,196 354,222 366,246', B, 6)))
        + p(MEM, 'none', 8, K)
        + both(p(EAR, B, 9, K) + p('M312,226 C314,208 326,200 338,206 C348,214 346,230 334,240 Z', RL))
        + p(HEAD, B, 9, K) + clip('rh', HEAD, p('M250,200 L272,206 C264,240 262,262 262,290 H238 C238,262 236,240 228,206 Z', BD) + both(p('M250,300 C270,300 280,322 306,330 C330,336 344,322 352,300 L350,390 H250 Z', C) + p('M250,366 C290,362 320,346 346,316 L340,390 H250 Z', CD) + p('M258,268 C262,236 296,222 324,238 C346,252 346,292 326,310 C300,328 262,314 258,268 Z', C)))
        + p(HEAD, 'none', 8, K)
        + both(p('M266,270 C268,244 296,232 318,246 C336,260 336,288 320,302 C298,316 266,304 266,270 Z', K) + dot(309, 260, 10, W) + dot(286, 290, 5, '#8A6A5C') + ln('M264,242 C280,228 306,222 332,232', K, 10) + ln('M306,346 L360,340 M304,354 L356,360', K, 4) + ln('M250,340 C262,352 278,350 288,342', K, 6))
        + p('M232,316 C238,308 262,308 268,316 C268,328 258,336 250,338 C242,336 232,328 232,316 Z', RL, 6, K) + p('M240,318 C244,314 252,314 254,317', 'none', 4, '#FFC2D0')
        + p('M239,349 H261 V366 C256,370 244,370 239,366 Z', W, 5, K) + ln('M250,350 V367', K, 3.5)
        + word(K, K, 22, 8) + word(R, W, 13); } };

  // ---------- Tulsa: the horse-head pump ----------
  out['tulsa_drillers_2000.png'] = { colors: ['#0F4C4A', '#C8733A'],
    about: 'The pump that nods over an oil well is a pumpjack, and the piece at the front end of its beam, where the rods hang, is called the horse head. In 2000 the club took the oilmen at their word. The name is painted along the walking beam, the counterweight is on its crank behind, and the horse is riveted steel in copper and teal. Tulsa\'s oil began on June 25, 1901, with a gusher at Red Fork, across the Arkansas River, and in 1905 came the much bigger Glenn Pool to the south. The city called itself the Oil Capital of the World for most of the century that followed. It is the club\'s first change of badge since it joined in 1977, and the driller has handed the job to his machine.',
    svg: () => { const T = '#0F4C4A', TL = '#23807A', TH = '#6FC2B4', TD = '#08302F', K = '#041A1A', C = '#C8733A', CL = '#E89A5C', CH = '#FFCF9A', CD = '#8A4519', W = '#FFFFFF', I = '#FFF3E0';
      const HEAD = 'M286,120 C286,78 312,40 352,24 L356,-8 C372,0 384,14 390,30 C424,40 446,66 462,100 L502,176 C514,200 510,232 488,242 C472,250 452,248 442,236 C426,236 412,228 402,214 C392,226 380,234 366,238 C362,252 352,262 338,264 L286,250 Z';
      const EAR2 = 'M382,30 L398,-2 C410,10 416,28 414,48 Z';
      const MANE = 'M362,10 C318,-6 262,20 240,64 C250,62 258,64 262,70 C246,86 236,110 234,142 L300,150 C296,100 320,58 362,40 Z';
      const BEAM = 'M-6,132 H330 V232 H-6 C-16,232 -20,226 -20,218 V146 C-20,138 -16,132 -6,132 Z';
      const POST = 'M178,226 H262 L330,440 H278 L236,300 H204 L162,440 H110 Z';
      const BASE = 'M10,436 H500 L514,500 H-4 Z';
      const BACK = 'M-14,220 H470 L484,440 H-10 Z';
      const rivet = (x, y, f = CH) => dot(x, y, 5, f, 2.5, K);
      const sil = (c, w) => [HEAD, EAR2, MANE, BEAM, BASE, BACK, 'M-22,300 A74,74 0 0 1 126,340 L110,430 H-10 Z'].map(d => p(d, c, w, c)).join('');
      return box(-46, -34, 584, 560) + sil(K, 38) + sil(W, 25) + sil(K, 11)
        + p(BACK, T, 8, K) + clip('tb', BACK, range(11, i => { const a = rad(200 + i * 14), b = rad(207 + i * 14); return p(`M220,450 L${P([220 + 500 * Math.cos(a), 450 + 500 * Math.sin(a)])} L${P([220 + 500 * Math.cos(b), 450 + 500 * Math.sin(b)])} Z`, TL, 0, 'none', ' opacity=".55"'); }))
        // cable and wellhead
        + ln('M474,236 V410', K, 17) + ln('M474,236 V410', CH, 7) + p('M446,396 H502 V414 H492 V438 H456 V414 H446 Z', C, 7, K) + ln('M454,403 H494', CH, 5)
        // post
        + p(POST, C, 9, K) + p('M178,226 H262 L268,246 H172 Z', CD) + ln('M192,262 L136,434', CH, 6) + ln('M252,262 L306,434', CL, 6) + p('M150,362 H290 L298,388 H142 Z', C, 8, K) + ln('M156,371 H284', CH, 5)
        // crank, counterweight and pitman arm
        + dot(52, 352, 78, TL, 9, K) + p('M-26,352 A78,78 0 0 0 130,352 Z', C, 8, K) + ln('M-12,364 A64,64 0 0 0 22,408', CH, 7) + ln('M-16,340 A70,70 0 0 1 52,284', TH, 7) + dot(52, 352, 26, CD, 7, K) + dot(52, 352, 9, CH, 4, K)
        + p('M10,206 H38 L62,312 L34,318 Z', CL, 8, K) + dot(48, 314, 11, CH, 6, K)
        // mane, ears, head
        + p(MANE, TL, 9, K) + ln('M342,18 C304,22 274,44 262,66 M330,40 C296,58 268,92 260,138', TH, 6)
        + p(EAR2, CD, 8, K) + p(HEAD, C, 9, K)
        + clip('th', HEAD, p('M286,120 L340,100 L372,200 L402,214 C392,226 380,234 366,238 C360,256 350,264 338,264 L280,260 Z', CD, 0, 'none', ' opacity=".55"') + p('M390,30 C424,40 446,66 462,100 L502,176 L478,176 L436,110 C424,84 408,60 380,50 Z', CH) + p('M442,236 C430,220 436,196 458,186 C480,176 500,180 506,190 L520,250 H442 Z', CL)
          + ln('M402,214 C424,200 430,172 420,146', K, 6) + ln('M352,60 C372,100 372,160 366,238', K, 5) + ln('M438,150 L486,146', K, 5))
        + p(HEAD, 'none', 8, K) + p('M362,12 C370,18 376,26 378,36 L364,40 Z', CD)
        + p('M388,92 C400,80 420,82 432,98 L426,112 C410,118 394,110 388,92 Z', K) + p('M396,94 C403,89 412,90 417,94 C416,104 404,106 396,94 Z', TH) + dot(408, 96, 4.5, K) + dot(410, 93.5, 2, W) + ln('M380,86 C396,70 420,72 436,90', K, 8)
        + p('M480,192 C488,188 496,194 494,204 C486,206 480,202 480,192 Z', K) + ln('M448,228 C462,226 474,220 482,212', K, 6)
        + [[352, 82], [360, 112], [361, 142], [359, 172], [354, 202], [432, 160], [450, 159], [468, 157], [416, 186], [404, 200]].map(q => rivet(...q)).join('')
        // walking beam
        + p(BEAM, T, 9, K) + p('M-12,138 H326 V150 H-12 Z', TL) + p('M-12,214 H326 V226 H-12 Z', TD) + [-6, 316].map(x => rivet(x, 160) + rivet(x, 204)).join('')
        + dot(220, 236, 19, CL, 8, K) + dot(220, 236, 6, K)
        + `<text x="155" y="206" font-family="Rockwell, DejaVu Serif, serif" font-weight="900" font-size="66" fill="${I}" text-anchor="middle" textLength="292" lengthAdjust="spacingAndGlyphs"${halo(K, 9)}>DRILLERS</text>`
        // skid
        + p(BASE, C, 9, K) + p('M12,441 H498 L500,451 H10 Z', CH) + p('M2,484 H508 L511,496 H-1 Z', CD)
        + `<text x="255" y="485" font-family="Rockwell, DejaVu Serif, serif" font-weight="900" font-size="40" fill="${I}" text-anchor="middle" letter-spacing="14"${halo(K, 9)}>TULSA</text>`; } };
  return out;
};
