// Three alternate marks for 1996 (data/rebrands.json): Washington, Los Angeles and the Chicago White Sox, each a cap insignia or
// sleeve patch in the club's own colors. `data-edge` marks the outline the renderer trims to.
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
  const poly = pts => 'M' + pts.map(q => q.map(n1).join(',')).join(' L') + ' Z';
  const cubic = ([a, b, c, d], t) => { const u = 1 - t, f = i => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i], g = i => 3 * u * u * (b[i] - a[i]) + 6 * u * t * (c[i] - b[i]) + 3 * t * t * (d[i] - c[i]), l = Math.hypot(g(0), g(1)) || 1; return [f(0), f(1), g(0) / l, g(1) / l]; };
  const at = ([x, y, tx, ty], a, c) => [x + tx * a - ty * c, y + ty * a + tx * c];
  const mix = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');

  // ---------- Washington: the blue diamond ----------
  out['washington_nationals_alt_1996.png'] = { colors: ['#AB0003', '#11225B'],
    about: 'The Hope Diamond, 45.52 carats and deep blue, has been in the Smithsonian\'s natural history museum in Washington since the jeweler Harry Winston gave it to the nation in 1958. It hangs in a ring of sixteen white diamonds. Put it under ultraviolet light, switch the light off, and it goes on glowing red, which gives the club both of its colors in one stone. The sleeve patch sets it on its corner, the way an infield sits.',
    svg: () => { const N = '#11225B', K = '#0A1233', R = '#AB0003', Rl = '#F0433E', W = '#FFFFFF', c = [250, 250];
      const r0 = a => { const t = (a - 45) * Math.PI / 180, m = 4; return 130 / Math.pow(Math.pow(Math.abs(Math.cos(t)), m) + Math.pow(Math.abs(Math.sin(t)), m), 1 / m); };
      const G = Array.from({ length: 16 }, (_, i) => polar(...c, r0(i * 22.5), i * 22.5)), T = Array.from({ length: 8 }, (_, i) => polar(...c, r0(i * 45) * .56, i * 45)), M = Array.from({ length: 8 }, (_, i) => polar(...c, r0(i * 45 + 22.5) * .76, i * 45 + 22.5)), I = Array.from({ length: 8 }, (_, i) => polar(...c, r0(i * 45 + 22.5) * .27, i * 45 + 22.5));
      const lit = (a, k = 0) => { const v = Math.cos((a + 125) * Math.PI / 180) * .5 + .5; return Math.max(0, Math.min(1, v * .75 + k)); };
      const blue = v => v < .4 ? mix('#0B1640', '#1E3A94', v / .4) : v < .75 ? mix('#1E3A94', '#5B86E0', (v - .4) / .35) : mix('#5B86E0', '#CFE0FF', (v - .75) / .25);
      const fac = (pts, f, s = K) => p(poly(pts), f, 2.6, s);
      let g = '';
      for (let i = 0; i < 8; i++) { const a = i * 45, j = (i + 1) % 8, h = (i + 7) % 8;
        g += fac([M[i], G[2 * i], G[2 * i + 1]], blue(lit(a + 11, [.05, -.12][i % 2]))) + fac([M[i], G[2 * i + 1], G[(2 * i + 2) % 16]], blue(lit(a + 34, [-.14, .16][i % 2])));
        g += fac([T[i], M[h], G[2 * i], M[i]], blue(lit(a, i % 2 ? .2 : .02))) + fac([T[i], T[j], M[i]], blue(lit(a + 22, i % 2 ? -.1 : .24))); }
      // the table, with the glow at its heart
      for (let i = 0; i < 8; i++) { const j = (i + 1) % 8, a = i * 45 + 22; g += fac([T[i], T[j], I[i]], i % 2 ? '#7A0A2A' : R, '#4A0420') + fac([I[(i + 7) % 8], T[i], I[i]], lit(a) > .5 ? Rl : '#C8141A', '#6A0418') + fac([c, I[(i + 7) % 8], I[i]], i % 2 ? '#FF7A68' : '#FFB3A0', '#C8141A'); }
      const spark = (x, y, s) => p(`M${x},${y - s} Q${x + s * .12},${y - s * .12} ${x + s},${y} Q${x + s * .12},${y + s * .12} ${x},${y + s} Q${x - s * .12},${y + s * .12} ${x - s},${y} Q${x - s * .12},${y - s * .12} ${x},${y - s} Z`, W, 4, K);
      const small = i => { const a = i * 22.5, [x, y] = polar(...c, 197, a), r = 34, q = (k, s, o) => polar(x, y, s, k * 60 + o + a); return dot(x, y, r, W, 8, K) + range(6, k => p(poly([q(k, r - 3, 0), q(k + 1, r - 3, 0), q(k, 15, 30)]), ['#FFFFFF', '#B9C8E8', '#E6EDFA', '#8FA4D4', '#FFFFFF', '#B9C8E8'][(k + 16 - Math.round(i * .375)) % 6])) + p(poly([0, 1, 2, 3, 4, 5].map(k => q(k, 18, 30))), W, 3, '#8FA4D4'); };
      return box(-14, -14, 528, 528) + dot(...c, 264, K) + dot(...c, 255, R) + dot(...c, 244, W) + dot(...c, 236, K) + dot(...c, 168, N)
        + Array.from({ length: 16 }, (_, i) => small(i)).join('') + p(poly(G), N, 22, K) + p(poly(G), N, 9, W) + p(poly(G), N, 4, K) + g
        + spark(188, 176, 30) + spark(322, 316, 18); } };

  // ---------- Los Angeles: the saber-tooth from the tar ----------
  out['los_angeles_dodgers_alt_1996.png'] = { colors: ['#005A9C', '#FFFFFF'],
    about: 'Natural asphalt still bubbles up in the middle of Los Angeles, at the La Brea Tar Pits on Wilshire Boulevard. In the ice age it caught more than two thousand of the saber-toothed cats known so far, hunters that followed their prey into the asphalt and stuck. California made the cat its state fossil in 1973. The cap insignia is a skull fresh out of the pit. The tar is Dodger blue.',
    svg: () => { const B = '#005A9C', Bl = '#3E9BDD', Bx = '#BFE3FF', Bd = '#00365F', W = '#FFFFFF', S = '#D5E2EE', Sd = '#93AEC6', K = '#04182B';
      const SK = 'M78,196 C84,176 104,160 128,152 C158,122 196,92 250,78 C312,62 384,72 432,112 C452,128 462,146 456,164 C446,186 436,204 434,226 C430,246 412,254 394,250 C372,268 340,276 306,268 C290,276 268,280 246,276 L214,280 L190,268 L172,262 L122,262 C100,262 84,254 82,236 C74,224 72,210 78,196 Z';
      const FANG = 'M112,250 C108,310 118,376 162,440 C176,398 184,330 176,250 C160,238 124,238 112,250 Z';
      const JAW = 'M384,226 C404,216 428,224 432,246 C440,286 424,322 398,346 C356,388 312,428 270,452 C244,466 214,456 212,430 C212,414 220,404 232,398 C262,390 292,364 318,330 C338,304 350,282 356,258 C360,240 370,230 384,226 Z';
      const TAR = 'M196,98 C234,62 312,42 380,62 C436,80 474,120 472,158 C470,176 458,186 458,214 C458,232 436,232 436,212 C436,196 428,186 416,188 C404,190 404,206 404,224 C404,246 378,246 378,222 C378,198 372,182 354,180 C338,178 336,194 336,206 C336,224 312,224 312,204 C312,176 304,152 284,146 C268,142 264,152 262,164 C258,180 238,178 240,160 C242,140 236,128 220,124 C200,120 184,112 196,98 Z';
      const LT = 'M226,402 C216,388 208,370 210,350 C226,360 242,378 248,398 Z';
      const sil = (c, w) => [SK, FANG, JAW, TAR, LT].map(d => p(d, c, w, c)).join('');
      return box(18, 8, 502, 502).replace('x="18" y="8" width="502" height="502"', 'x="46" y="22" width="454" height="464"') + sil(K, 46) + sil(W, 32) + sil(K, 16)
        // jaw
        + p(JAW, S, 10, K) + clip('la96j', JAW, p('M440,230 C450,300 380,390 270,470 L212,460 C290,430 380,350 392,250 Z', Sd) + p('M356,240 C350,300 300,370 226,404 L240,414 C310,390 366,320 376,244 Z', W)) + p('M364,264 C380,256 400,262 404,280 C400,304 386,322 370,334 C360,314 356,284 364,264 Z', Sd, 6, K)
        + range(4, i => { const q = [[326, 324], [306, 348], [284, 368], [262, 384]][i]; return p(`M${q[0] - 17},${q[1] + 10} Q${q[0] - 20},${q[1] - 12} ${q[0] - 12},${q[1] - 24} Q${q[0] + 6},${q[1] - 18} ${q[0] + 14},${q[1] - 14} Z`, W, 6, K); }) + p(LT, W, 8, K) + p('M228,398 C222,386 216,372 216,362 C226,372 234,384 238,398 Z', S)
        // cheek teeth, incisors
        + p('M196,262 L200,292 L214,284 L226,306 L240,286 L256,296 L268,264 Z', W, 7, K) + p('M84,244 L88,276 L100,264 L108,284 L118,250 Z', W, 7, K)
        // skull
        + p(SK, W, 10, K) + clip('la96s', SK, p('M70,236 C130,250 180,236 220,240 C290,252 360,250 440,190 L450,290 H70 Z', S) + p('M130,150 C160,168 184,196 190,236 L214,280 L170,270 C172,220 160,180 120,158 Z', S) + p('M280,256 C330,262 380,250 430,214 L430,290 H280 Z', Sd))
        // nose, orbit, temple
        + p('M84,200 C92,182 108,172 126,170 C134,184 128,204 114,216 C102,224 88,218 84,200 Z', Bd, 7, K) + p('M190,186 C194,160 220,148 242,158 C264,170 268,200 250,216 C230,230 188,220 190,186 Z', Bd, 8, K) + dot(224, 188, 9, Bl) + dot(221, 185, 3.5, W)
        + p('M286,206 C300,180 344,172 392,186 C412,194 412,214 396,224 C366,240 326,244 300,234 C286,228 282,218 286,206 Z', Bd, 8, K)
        + ln('M142,206 C150,214 152,226 148,238 M160,196 C166,204 170,216 170,226 M150,160 L162,170', Sd, 6)
        // the saber
        + p(FANG, W, 10, K) + clip('la96f', FANG, p('M150,240 C164,300 166,370 156,446 L200,440 V240 Z', S) + p('M168,240 C176,310 172,370 160,440 L200,440 V240 Z', Sd)) + ln('M130,268 C130,310 136,348 146,376', S, 6) + ln('M108,252 C126,242 158,242 180,252', K, 8)
        // the tar
        + p(TAR, B, 10, K) + clip('la96t', TAR, p('M190,104 C240,64 320,50 380,72 C420,88 448,112 456,140 C420,104 370,88 320,90 C270,92 230,108 200,122 Z', Bl) + p('M480,150 C474,170 464,180 466,230 H446 C448,190 440,176 420,176 C400,178 396,190 412,250 H394 C392,200 384,170 356,168 C334,166 326,180 328,230 H322 C322,170 312,140 288,134 C270,132 256,140 254,180 H248 C254,136 240,112 208,116 L196,130 L340,250 L480,250 Z', Bd)) + ln('M236,92 C262,80 290,74 316,74 M338,75 L350,77', Bx, 8) + ln('M448,204 L448,212 M390,214 L390,226 M323,196 L323,204', Bx, 5); } };

  // ---------- Chicago White Sox: the fountain's seahorse ----------
  out['chicago_white_sox_alt_1996.png'] = { colors: ['#1D1D1B', '#FFFFFF'],
    about: 'Buckingham Fountain opened in Grant Park in 1927 and stands for Lake Michigan. Four pairs of seahorses by the French sculptor Marcel Loyau rear up in its basin, one pair for each state on the lake: Illinois, Wisconsin, Michigan and Indiana. It had a 2.8 million dollar repair in 1994, after hard winters left its basins leaking. The sleeve patch is one seahorse, in the white of the socks, with the jets going up behind it.',
    svg: () => { const K = '#1D1D1B', W = '#FFFFFF', S = '#CFD6DC', Sd = '#8E99A3', B = '#41B6E6', Bl = '#A5E1F8', Bd = '#1B7FAE', R = '#C8102E', c = [250, 250];
      // the spine: neck, belly, tail
      const C = [[[232, 118], [300, 112], [338, 150], [330, 206]], [[330, 206], [322, 262], [270, 290], [256, 336]], [[256, 336], [240, 392], [272, 440], [316, 428]], [[316, 428], [352, 416], [350, 366], [316, 368]], [[316, 368], [294, 372], [296, 398], [314, 396]]];
      const wd = u => u < .2 ? 34 + 90 * u * 1.6 : u < .4 ? 62.8 - (u - .2) * 110 : u < .6 ? 40.8 - (u - .4) * 95 : u < .8 ? 21.8 - (u - .6) * 40 : 13.8 - (u - .8) * 40;
      const sp = u => { const k = Math.min(4, Math.floor(u * 5)); return cubic(C[k], u * 5 - k); };
      const tube = (a, b) => { const L = [], Q = []; for (let i = 0; i <= 100; i++) { const u = i / 100, q = sp(u); L.push(at(q, 0, wd(u) * a)); Q.push(at(q, 0, wd(u) * b)); } return poly([...L, ...Q.reverse()]); };
      const BODY = tube(1, -1);
      const HEAD = 'M286,82 C264,58 224,56 200,78 C188,90 184,104 174,112 L112,132 C98,136 96,158 110,162 L124,166 C146,166 168,166 184,166 C200,186 230,196 262,184 C290,170 304,112 286,82 Z';
      const MANE = 'M204,76 L196,38 L220,52 L232,22 L250,50 L276,30 L280,62 L314,56 L306,88 L340,98 L318,120 L348,140 L300,150 L250,110 Z', FIN = 'M372,136 C412,126 446,144 460,176 L430,184 L454,220 L420,216 L430,250 L402,240 C394,256 378,262 356,258 Z';
      // the jets, a fan from the foot of the basin
      const J = [4, 3, 2, 1, 0].map(k => [1, -1].map(s => { const g = (-90 + s * k * 17.5), L = [330, 404, 366, 304, 226][k], q = [250, 484], w = L * .142, u = polar(0, 0, 1, g), v = [-u[1], u[0]], P = (l, m) => [q[0] + u[0] * l + v[0] * m, q[1] + u[1] * l + v[1] * m].map(n1).join(','); return p(`M${P(0, 0)} L${P(L - w, w)} A${w},${w} 0 1 0 ${P(L - w, -w)} L${P(0, 0)} Z`, k % 2 ? '#17557A' : Bd, 7, K) + ln(`M${P(L * .4, w * .3)} L${P(L - w, w * .5)} M${P(L * .4, -w * .3)} L${P(L - w, -w * .5)}`, k % 2 ? Bd : B, 5); }).join('')).join('');
      const horse = g => `<g transform="translate(-8 26) translate(250 250) scale(.93) translate(-250 -250)">${g}</g>`;
      return box(-14, -14, 528, 528) + dot(...c, 264, K) + dot(...c, 254, W) + dot(...c, 240, K) + dot(...c, 226, R) + dot(...c, 217, K) + `<clipPath id="cws96"><circle cx="250" cy="250" r="214"/></clipPath><g clip-path="url(#cws96)">` + J + p('M20,430 Q48,412 76,430 T132,430 T188,430 T244,430 T300,430 T356,430 T412,430 T468,430 V500 H20 Z', B, 7, K) + p('M20,452 Q48,434 76,452 T132,452 T188,452 T244,452 T300,452 T356,452 T412,452 T468,452 V500 H20 Z', Bd) + '</g>'
        + horse([MANE, FIN, BODY, HEAD].map(d => p(d, K, 26, K)).join('')
        + p(MANE, B, 8, K) + clip('cws96m', MANE, p('M196,38 L220,52 L232,22 L250,50 L276,30 L280,62 L314,56 L306,88 L260,80 L206,84 Z', Bl)) + p(FIN, B, 8, K) + ln('M382,160 L434,168 M382,186 L426,202 M378,212 L408,228', Bl, 6)
        + p(BODY, W, 9, K) + clip('cws96b', BODY, p(tube(-1, -.35), S) + p(tube(1, .72), S) + range(22, i => { const u = .1 + i * .037, q = sp(u), w = wd(u), a = at(q, -6, w), m = at(q, 8, 0), b = at(q, -6, -w); return ln(`M${a.map(n1)} Q${m.map(n1)} ${b.map(n1)}`, K, 4.5); }))
        + p(HEAD, W, 9, K) + clip('cws96h', HEAD, p('M96,150 C150,156 190,150 214,164 C240,172 276,160 296,100 L310,180 L200,210 L96,180 Z', S)) + ln('M206,82 C214,96 212,110 202,120 M184,166 C194,160 200,152 202,142', Sd, 6) + ln('M106,150 L122,148', K, 5)
        + dot(222, 116, 17, B, 7, K) + dot(220, 116, 7.5, K) + dot(216, 111, 3.6, W) + p('M246,136 C258,130 272,134 276,148 C266,156 250,152 246,136 Z', S, 5, K)); } };
  return out;
};
