// The 1984 primary marks of Santo Domingo, Guadalajara, Cleveland, Bangkok and Wellington: one bold idea each, drawn
// with tones, highlights and texture in its main shape, readable small. `data-edge` marks the outline.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const ln = (d, c, w) => p(d, 'none', w, c);
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const el = (x, y, rx, ry, fill, w = 0, stroke = 'none') => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const at = (x, y, a, s, inner) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${s})">${inner}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const polar = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)];
  const word = (x, y, size, fill, fam, t, w, sc = 'none', sw = 0, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" stroke="${sc}" stroke-width="${sw}" paint-order="stroke" stroke-linejoin="round" text-anchor="middle" textLength="${w}" lengthAdjust="spacingAndGlyphs"${extra}>${t}</text>`;
  const both = s => s + `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;

  // ---------- Santo Domingo: the tíguere ----------
  out['santo_domingo_tigres_1984.png'] = { colors: ['#000000', '#FFC001'],
    about: 'In the Dominican Republic a tíguere, the word for tiger as the street says it, is also a kind of man: quick, sharply dressed and hard to fool. The type is said to have first appeared in Santo Domingo around the 1920s. After the palace of the 1969 logo, the 1984 mark is the tiger alone, face to face and with his teeth out, over the name in brush lettering.',
    svg: () => { const K = '#000000', G = '#FFC001', Gl = '#FFDF6B', Gd = '#E8930A', Gx = '#B8620A', W = '#FFFDF3', Ws = '#E5D6B4', R = '#A3151F', Rd = '#5C0A12', T = '#E8636B', Tl = '#F59A98';
      const HALF = 'M252,20 C226,18 206,24 190,34 C174,4 130,-8 96,10 C88,48 94,84 116,108 C100,130 94,154 96,178 L52,186 L84,212 L46,238 L86,250 L58,290 L108,288 L94,328 L142,318 C168,350 206,368 252,370 Z';
      const F = 'Forte, Brush Script MT, cursive';
      const nm = (c, sc, w, dy = 0) => at(250, 436 + dy, -4, 1, word(0, 0, 178, c, F, 'Tigres', 430, sc, w));
      const TAIL = 'M74,474 C200,494 340,484 488,438 C478,476 462,506 440,526 C330,546 210,548 106,536 C92,518 80,496 74,474 Z';
      const sil = (c, w) => both(p(HALF, c, w, c)) + nm(c, c, w) + p(TAIL, c, w, c);
      const stripes = ['M96,150 C124,150 146,160 160,178 C140,176 116,176 92,186 Z', 'M44,234 C84,222 122,222 150,238 C124,242 104,250 82,264 Z', 'M92,330 C98,298 122,274 154,270 C140,288 134,304 134,324 Z', 'M130,92 C152,96 172,108 184,128 C162,122 142,122 124,128 Z', 'M190,30 C206,44 222,66 228,92 C208,80 194,66 182,46 Z'];
      const half = p(HALF, G)
        // tones of the fur
        + p('M96,178 L52,186 L84,212 L46,238 L86,250 L58,290 L108,288 L94,328 L142,318 C168,350 206,368 252,370 L252,340 C196,330 150,300 132,250 C120,216 118,170 116,108 C100,130 94,154 96,178 Z', Gd)
        + p('M84,212 L46,238 L86,250 L104,238 Z M86,250 L58,290 L108,288 L118,266 Z M108,288 L94,328 L142,318 L140,296 Z', Gx)
        + p('M252,24 C226,22 206,28 196,40 C206,60 224,96 236,140 H252 Z', Gl) + p('M130,104 C150,70 176,52 200,44 C212,70 218,96 222,116 C190,104 158,104 130,118 Z', Gl)
        + p('M252,120 H232 C234,154 228,184 214,206 H252 Z', Gl) + p('M232,120 C234,154 228,184 214,206 L224,208 C240,184 244,150 242,120 Z', Gd)
        // ear
        + p('M112,28 C132,20 154,28 166,46 C146,56 132,72 124,92 C110,74 106,50 112,28 Z', K) + p('M122,42 C136,36 148,40 156,48 C142,56 132,66 126,78 C120,66 118,54 122,42 Z', T) + p('M122,42 C126,52 130,60 134,64 L126,78 C120,66 118,54 122,42 Z', Tl)
        // white of cheek and brow
        + p('M128,150 C140,116 186,112 214,156 L222,186 C190,164 158,152 128,160 Z', W)
        + p('M112,208 C134,204 158,212 174,232 L190,300 L252,350 V370 C206,368 168,350 142,318 L150,300 L122,300 L132,276 L106,270 L124,248 Z', W) + p('M142,318 C168,350 206,368 252,370 V346 C210,346 180,326 166,290 Z', Ws)
        + stripes.map(d => p(d, K)).join('');
      const eye = p('M130,150 C160,140 202,158 230,200 C204,216 156,212 130,150 Z', K) + p('M150,166 C172,162 198,176 214,198 C190,204 164,196 150,166 Z', '#FFF3B8') + dot(188, 185, 13.5, Gd, 3, K) + dot(188, 184, 7, K) + dot(183, 179, 3.6, W) + p('M120,138 C160,126 210,146 236,192 L228,198 C196,164 160,152 128,156 Z', K);
      const muz = p('M252,238 C240,264 214,284 184,280 C160,276 150,252 162,232 C176,210 210,208 230,220 L252,226 Z', W, 8, K) + p('M168,262 C190,274 224,262 244,238 L252,236 V240 C240,264 214,284 184,280 C174,278 168,270 168,262 Z', Ws) + dot(190, 238, 3.4, K) + dot(204, 250, 3.4, K) + dot(184, 254, 3.4, K);
      return box(-14, -30, 526, 600) + sil(K, 44) + sil(W, 28) + sil(K, 14)
        + both(half) + p('M250,28 L262,56 L250,96 L238,56 Z M250,104 L260,126 L250,152 L240,126 Z', K) + both(eye)
        // the open mouth
        + p('M180,272 C212,284 240,268 250,246 C260,268 288,284 320,272 C322,318 294,352 250,352 C206,352 178,318 180,272 Z', Rd, 9, K) + p('M206,330 C216,302 284,302 294,330 C282,346 268,350 250,350 C232,350 218,346 206,330 Z', T) + p('M216,326 C226,312 240,310 250,316 L250,328 C238,322 226,322 216,326 Z', Tl) + ln('M250,316 V340', R, 5)
        + both(p('M194,276 C204,280 216,278 226,272 L208,316 Z', W, 5, K) + p('M206,277 C214,278 220,276 226,272 L209,312 Z', Ws) + p('M212,346 L222,312 L238,350 Z', W, 5, K) + p('M228,272 L240,260 L238,276 Z M240,262 L249,250 L248,268 Z', W))
        + both(muz) + both(p('M252,196 H224 C212,198 210,208 218,216 L240,236 L252,242 Z', '#D24A56')) + p('M224,196 H276 C288,198 290,208 282,216 L260,236 L250,242 L240,236 L218,216 C210,208 212,198 224,196 Z', 'none', 8, K) + both(p('M222,212 C228,206 238,208 240,216 L236,224 Z', K)) + ln('M228,203 H262', Tl, 5)
        // the name
        + p(TAIL, G, 9, K) + clip('sd84t', TAIL, p('M60,512 C220,530 350,516 490,470 L470,560 H80 Z', Gd)) + '<defs><path id="sd84n" d="M96,527 C210,540 340,534 452,506"/></defs>' + `<text font-family="Gill Sans Ultra Bold, Arial Black, DejaVu Sans, sans-serif" font-size="27" fill="${K}" text-anchor="middle"><textPath href="#sd84n" startOffset="50%" textLength="322" lengthAdjust="spacingAndGlyphs">SANTO DOMINGO</textPath></text>`
        + nm(K, K, 40) + nm(W, W, 24) + nm(K, K, 12) + nm(G, 'none', 0) + clip('sd84w', 'M0,280 H500 V372 L0,400 Z', nm(Gl, 'none', 0)); } };

  // ---------- Guadalajara: the trumpet G ----------
  out['guadalajara_mariachis_1984.png'] = { colors: ['#1E1E9E', '#FFC001'],
    about: 'Mariachi comes from the country around Guadalajara, and its bands were mostly strings until radio came. In the 1930s the trumpet joined the violins and guitars, partly, it is said, because it carried better over the air. The 1984 mark bends one into a big brass G, with the bell at the top and the valves in the middle.',
    svg: () => { const B = '#1E1E9E', Bd = '#0D0D54', Bl = '#4B4FD6', G = '#FFC001', Gl = '#FFE582', Gd = '#E08E00', Gx = '#9C5600', K = '#070730', W = '#FFFBEF', S = '#C9CEEA';
      const TUBE = 'M300,56 H214 C116,56 58,122 58,206 C58,296 124,356 214,356 C310,356 366,306 366,250 C366,228 358,222 340,222 H214';
      const BELL = 'M272,28 C326,28 376,14 440,-34 C462,0 466,108 440,146 C376,98 326,84 272,84 Z';
      const PLATE = 'M20,352 Q250,318 480,352 L496,376 L486,470 Q250,508 14,470 L4,376 Z';
      const F = 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif';
      const sil = (c, w) => ln(TUBE, c, 56 + w) + p(BELL, c, w, c) + el(446, 56, 27, 98, c, w, c) + p(PLATE, c, w, c) + dot(214, 206, 140, c);
      const band = (x, y, a) => at(x, y, a, 1, `<rect x="-9" y="-35" width="18" height="70" rx="6" fill="${G}" stroke="${K}" stroke-width="6"/>` + ln('M-2,-24 V2', W, 5) + ln('M3,14 V26', Gd, 5));
      const valve = x => `<rect x="${x - 15}" y="158" width="30" height="104" rx="7" fill="${G}" stroke="${K}" stroke-width="7"/><rect x="${x + 3}" y="162" width="9" height="96" fill="${Gd}"/>` + ln(`M${x - 7},170 V250`, W, 5) + ln(`M${x - 13},180 H${x + 13} M${x - 13},240 H${x + 13}`, K, 4) + `<rect x="${x - 6}" y="140" width="12" height="18" fill="${S}" stroke="${K}" stroke-width="5"/>` + `<rect x="${x - 14}" y="128" width="28" height="14" rx="6" fill="${W}" stroke="${K}" stroke-width="6"/>`;
      // engraved scrolls down the bow of the G
      const eng = [[248, 0], [226, 1], [204, 0], [182, 1], [160, 0], [138, 1]].map(([a, f]) => { const [x, y] = polar(212, 206, 154, a); return at(x, y, a + 90, 1, `<g transform="scale(1 ${f ? -1 : 1})">` + ln('M-24,8 C-12,12 6,8 8,-4 C8,-13 -5,-13 -5,-4 M8,2 C14,8 20,10 26,6', Gx, 5) + '</g>'); }).join('');
      return box(-14, -64, 512, 576) + sil(K, 46) + sil(W, 30) + sil(K, 16)
        + dot(214, 206, 132, B) + clip('gd84c', 'M82,206 a132,132 0 1 0 264,0 a132,132 0 1 0 -264,0 Z', p('M60,60 H300 L120,360 H60 Z', Bl) + p('M60,60 H190 L60,280 Z', '#6E72EA'))
        // brass
        + ln(TUBE, K, 70) + ln(TUBE, Gd, 56) + `<g transform="translate(-4 -5)">${ln(TUBE, G, 42)}</g><g transform="translate(-8 -10)">${ln(TUBE, Gl, 15)}</g><g transform="translate(-10 -13)">${ln('M232,56 H214 C140,56 84,96 66,158', W, 6)}</g><g transform="translate(6 11)">${ln('M100,300 C130,340 170,356 214,356 C290,356 346,322 362,274', Gx, 6)}</g>` + eng
        + band(214, 222, 0) + p('M166,204 C178,196 190,204 200,212 V232 C190,240 178,248 166,240 Z', S, 7, K) + ln('M173,213 V226', W, 5)
        + [252, 294, 336].map(valve).join('')
        // bell
        + p(BELL, Gd, 9, K) + clip('gd84b', BELL, p('M200,20 C318,22 372,10 460,-50 V96 C372,66 318,66 200,66 Z', G) + p('M200,34 C330,36 384,24 444,-14 V20 C384,42 330,50 200,50 Z', Gl) + ln('M230,42 C330,43 380,34 426,8', W, 6) + ln('M240,80 C330,80 392,98 436,134', Gx, 9) + ln('M350,62 C368,62 384,70 392,84 C396,96 380,100 378,88 M368,64 C380,56 396,58 408,70', Gx, 5))
        + el(446, 56, 27, 98, G, 9, K) + el(448, 56, 17, 82, Bd, 6, Gl) + p('M448,-22 C436,-10 432,20 432,56 C432,92 436,122 448,134 C444,110 442,84 442,56 C442,28 444,2 448,-22 Z', Gx)
        + band(272, 56, 0)
        // the name
        + p(PLATE, B, 9, K) + clip('gd84p', PLATE, p('M0,330 H500 V368 Q250,336 0,368 Z', Bl) + p('M0,462 Q250,500 500,462 V520 H0 Z', Bd)) + ln('M20,364 Q250,331 480,364', G, 5) + ln('M22,460 Q250,496 478,460', G, 5)
        + word(250, 432, 78, K, F, 'MARIACHIS', 440, K, 16) + word(250, 435, 78, Gd, F, 'MARIACHIS', 440) + word(250, 430, 78, G, F, 'MARIACHIS', 440) + clip('gd84w', 'M0,340 H500 V402 H0 Z', word(250, 430, 78, Gl, F, 'MARIACHIS', 440))
        + word(250, 466, 26, W, F, 'GUADALAJARA', 236); } };

  // ---------- Cleveland: the Guardian ----------
  out['cleveland_guardians_1984.png'] = { colors: ['#E31937', '#002B5C'],
    about: 'The Guardians of Traffic are eight giants carved in Berea sandstone at the ends of the Lorain-Carnegie Bridge. It closed for long repairs and reopened in 1983 as the Hope Memorial Bridge. The 1956 crest met one of them head-on. The 1984 mark takes the profile instead, cut in hard planes the way a chisel leaves them, with the wing swept back from his cap.',
    svg: () => { const N = '#002B5C', Nd = '#00173A', Nl = '#2F5F9E', Nx = '#6E97CC', R = '#E31937', Rd = '#9E0E26', Rl = '#FF6172', S = '#D8CDB8', Sl = '#F3ECDC', Sd = '#A3957A', Sx = '#6F634C', K = '#000F28', W = '#FFFFFF';
      const FACE = 'M140,160 L124,190 L140,206 L98,266 L108,280 L136,284 L126,300 L142,310 L128,324 L142,336 L126,354 L136,392 L182,408 L262,382 L318,330 L324,190 Z';
      const NECK = 'M196,380 L210,460 H366 L340,250 L300,300 Z';
      const CAP = 'M116,170 C108,88 170,34 252,36 C334,38 376,96 372,172 L364,286 L330,318 L306,300 L296,214 L262,196 L130,190 Z';
      const PLATE = 'M44,390 H456 V404 H478 V424 H498 V482 H478 V500 H22 V482 H2 V424 H22 V404 H44 Z';
      const ARCH = 'M36,404 V226 C36,92 128,6 250,6 C372,6 464,92 464,226 V404 Z', ARCH2 = 'M62,404 V226 C62,108 142,32 250,32 C358,32 438,108 438,226 V404 Z';
      // the wing: long feathers of stone laid side by side, each one shorter than the one above: [x, y, length, half width]
      const fe = [[206, 146, 286, 17], [214, 174, 268, 17], [222, 201, 240, 17], [230, 228, 204, 17], [240, 253, 162, 15]];
      const blade = (L, w) => `M0,${-w} C${L * .4},${-w - 8} ${L * .7},${-w - 10} ${L - w},${-w - 4} C${L + 6},${-w} ${L + 6},${w - 2} ${L - w - 4},${w} C${L * .6},${w} ${L * .4},${w} 0,${w} Z`;
      const wing = (c, w) => fe.map(([x, y, L, q]) => at(x, y, -27, 1, p(blade(L, q), c, w, c))).join('');
      const F = 'Gill Sans Ultra Bold, Arial Black, DejaVu Sans, sans-serif';
      const sil = (c, w) => [FACE, NECK, CAP, PLATE, ARCH].map(d => p(d, c, w, c)).join('') + wing(c, w);
      return box(-21, -20, 542, 543) + sil(K, 44) + sil(W, 28) + sil(K, 14)
        // the arch
        + p(ARCH, R, 9, K) + clip('cv84r', ARCH, p('M36,404 V226 C36,92 128,6 250,6 L214,34 C128,50 62,118 62,226 V404 Z', Rl) + p('M464,404 V226 C464,160 440,104 400,64 L380,82 C416,120 438,170 438,226 V404 Z', Rd)) + p(ARCH2, N, 7, K) + clip('cv84a', ARCH2, range(9, i => { const a = -180 + i * 22.5; return p('M250,300 L' + polar(250, 300, 420, a - 5.6).map(n1) + ' L' + polar(250, 300, 420, a + 5.6).map(n1) + ' Z', Nl); }))
        + [NECK, FACE, CAP].map(d => p(d, K, 18, K)).join('') + wing(K, 18)
        // neck and face, cut in planes
        + p(NECK, Sd, 8, K) + p('M262,382 L318,330 L340,250 L366,460 H300 Z', Sx) + p('M210,430 L262,384 L276,460 H210 Z', S)
        + p(FACE, S, 9, K) + clip('cv84f', FACE, p('M140,150 L124,190 L140,206 L98,266 L118,268 L156,214 L190,202 L300,196 V150 Z', Sl) + p('M98,266 L108,280 L136,284 L150,268 L160,226 L118,264 Z', S) + p('M108,280 L136,284 L152,274 L148,262 L112,272 Z', Sd)
          + p('M160,226 L214,232 L236,262 L206,310 L160,288 L148,262 Z', Sl) + p('M236,262 L330,214 L330,330 L262,390 L232,338 L206,310 Z', S) + p('M206,310 L232,338 L262,390 L182,412 L190,350 L172,322 Z', Sd) + p('M232,338 L330,300 V340 L262,390 Z', Sx) + p('M126,354 L142,336 L172,344 L190,366 L182,412 L130,396 Z', Sl) + p('M150,376 L190,366 L182,412 L136,394 Z', S)
          + p('M136,284 L126,300 L142,310 L176,304 L160,288 Z', S) + p('M142,310 L128,324 L142,336 L166,330 L176,308 Z', Sl))
        + ln('M136,310 L176,306 L186,316', K, 7) + ln('M160,288 L186,300 L194,322', Sx, 5) + ln('M112,276 L134,276 L142,266', K, 6)
        // the eye under its ledge
        + p('M140,206 L160,196 L232,204 L220,236 L166,236 L152,222 Z', Sx) + p('M150,212 L214,214 L198,234 L164,234 Z', W, 5, K) + p('M162,212 H178 V231 H168 Z', K) + p('M126,190 L236,194 L240,212 L206,214 L150,208 Z', Sl, 6, K)
        + ln(FACE, K, 6)
        // the cap
        + p(CAP, S, 9, K) + clip('cv84c', CAP, p('M100,170 C108,88 170,30 252,30 L250,62 C190,66 152,104 150,180 H116 Z', W) + p('M150,180 C152,104 190,66 250,62 L254,30 C230,30 300,40 320,54 C250,70 226,120 222,196 H150 Z', Sl) + p('M330,60 C356,90 380,130 372,172 L364,286 L330,318 L306,300 L296,214 L330,206 Z', Sd))
        + p('M112,160 L286,170 L300,200 L296,214 L120,192 Z', Sl, 8, K) + p('M118,178 L286,190 L294,210 L120,190 Z', Sd) + ln(CAP, K, 6)
        // the wing
        + [...fe].reverse().map(([x, y, L, q]) => at(x, y, -27, 1, p(blade(L, q), S, 8, K) + clip('cv84v' + y, blade(L, q), p(`M0,${-q - 12} H${L + 10} V${-q * .35} C${L * .7},${-q * .7} ${L * .4},${-q * .3} 0,${-q * .2} Z`, Sl) + p(`M0,${q * .5} C${L * .4},${q * .5} ${L * .7},${q * .4} ${L + 10},${-q * .1} V${q + 6} H0 Z`, Sd)) + ln(`M${L * .5},${-q * .62} L${L * .86},${-q * .72}`, W, 5))).join('')
        + [[212, 146, 122, 15], [217, 173, 118, 15], [226, 199, 106, 15], [239, 224, 84, 14]].reverse().map(([x, y, L, q]) => at(x, y, -27, 1, p(`M0,${-q} H${L - q} C${L + 5},${-q} ${L + 5},${q} ${L - q},${q} H0 C${-q * 1.3},${q} ${-q * 1.3},${-q} 0,${-q} Z`, W, 8, K) + p(`M-8,${q * .3} H${L - 4} C${L - 6},${q * .7} ${L - 10},${q - 3} ${L - q},${q - 3} H0 Z`, S))).join('')
        // the stepped base
        + p(PLATE, N, 9, K) + clip('cv84p', PLATE, p('M0,390 H500 V402 H0 Z', Nx) + p('M0,404 H44 V414 H0 Z M456,404 H500 V414 H456 Z M0,424 H22 V434 H0 Z M478,424 H500 V434 H478 Z', Nl) + p('M0,484 H500 V510 H0 Z', Nd))
        + word(250, 473, 74, Rd, F, 'GUARDIANS', 456, K, 12) + word(250, 469, 74, W, F, 'GUARDIANS', 456) + clip('cv84w', 'M0,444 H500 V480 H0 Z', word(250, 469, 74, S, F, 'GUARDIANS', 456)); } };

  // ---------- Bangkok: the trunk up ----------
  out['bangkok_elephants_1984.png'] = { colors: ['#233F94', '#E6E6E6'],
    about: 'The elephant of the older badges looks straight ahead. In 1984 it turns its head, lifts its trunk and breaks out of the ring. Its ear carries the kanok, the curling flame that runs through Thai painting and temple carving, and the city\'s Thai name, Krung Thep (กรุงเทพ), is at its throat. Bangkok had celebrated its 200th year as the capital in 1982.',
    svg: () => { const B = '#233F94', Bd = '#13255F', Bl = '#4C6CCB', E = '#E6E6E6', El = '#FFFFFF', Ed = '#B4BCCB', Ex = '#7C879F', G = '#E9B93A', Gl = '#FFE08A', Gd = '#A9771A', K = '#0A1330', P = '#EFB4BC', cx = 240, cy = 262;
      const HEAD = 'M150,176 C146,112 194,74 248,82 C294,88 322,122 330,164 C336,196 352,212 374,206 C400,198 406,168 394,134 C382,96 392,48 428,30 C454,18 482,32 478,54 C474,70 454,68 444,74 C430,84 436,108 446,136 C466,196 446,262 390,274 C358,280 336,272 320,262 C314,282 322,304 340,318 C322,342 276,340 256,318 C258,360 270,392 292,420 H120 C150,340 154,250 150,176 Z';
      const EAR = 'M214,146 C164,92 86,92 50,144 C22,190 34,244 72,280 C80,310 84,346 112,372 C146,372 176,336 196,306 C222,268 234,200 214,146 Z';
      const EARIN = 'M196,176 C158,130 98,130 72,164 C54,196 66,236 96,262 C104,286 108,312 122,334 C146,322 168,294 180,270 C196,240 204,206 196,176 Z';
      const TUSK = 'M298,250 C330,292 390,304 446,268 C426,320 340,344 290,292 Z';
      const F = 'Gill Sans Ultra Bold, Arial Black, DejaVu Sans, sans-serif', TH = 'Loma, Leelawadee UI, Tahoma, sans-serif';
      const top = (c, w) => [HEAD, EAR, TUSK].map(d => p(d, c, w, c)).join('');
      const Q = (r, a) => polar(cx, cy, r, a).map(n1).join(',');
      // the kanok: a flame of three tongues, each curling over
      const KAN = ['M120,322 C84,290 72,246 96,214 C104,204 100,192 92,184 C116,190 126,208 120,226 C112,250 118,268 134,280 Z', 'M120,322 C152,300 184,262 182,214 C178,226 168,234 156,234 C146,250 134,266 130,284 Z', 'M120,324 C100,278 132,248 138,214 C142,190 134,170 118,154 C152,160 172,186 166,218 C160,254 134,274 120,324 Z'];
      const DISC = `M${cx - 160},${cy} a160,160 0 1 0 320,0 a160,160 0 1 0 -320,0 Z`;
      return box(-14, 1, 516, 517) + dot(cx, cy, 228, K, 28, K) + top(K, 44) + dot(cx, cy, 228, El, 14, El) + top(El, 30) + dot(cx, cy, 226, B, 9, K)
        // the ring
        + `<circle cx="${cx}" cy="${cy}" r="216" fill="none" stroke="${G}" stroke-width="6"/>` + ln(`M${Q(200, 188)} A200,200 0 0 1 ${Q(200, 300)}`, Bl, 8)
        + dot(cx, cy, 160, Bd, 8, K) + `<circle cx="${cx}" cy="${cy}" r="156" fill="none" stroke="${G}" stroke-width="6"/>`
        + clip('bk84d', DISC, range(9, i => { const a = -168 + i * 22; return p(`M${cx},${cy} L${Q(150, a)} A150,150 0 0 1 ${Q(150, a + 11)} Z`, B); }))
        + `<defs><path id="bk84t" d="M${Q(200, 158)} A200,200 0 0 0 ${Q(200, 22)}"/></defs>`
        + `<text font-family="${F}" font-size="31" fill="${El}" text-anchor="middle"><textPath href="#bk84t" startOffset="50%" textLength="466" lengthAdjust="spacingAndGlyphs">BANGKOK ELEPHANTS</textPath></text>`
        // the head
        + clip('bk84o', `M-100,-100 H600 V300 H${n1(cx + 146)} A151,151 0 0 1 ${n1(cx - 146)},300 H-100 Z`, [HEAD, TUSK].map(d => p(d, K, 18, K)).join('') + p(HEAD, E) + clip('bk84h', HEAD, p('M130,176 C150,300 150,400 100,440 H300 L262,380 L254,310 C230,300 226,260 236,226 L190,130 Z', Ed) + p('M160,150 C166,110 200,90 246,94 C290,102 310,134 318,170 C322,196 336,220 364,220 C340,240 306,232 290,200 C270,160 220,130 160,150 Z', El)
          + p('M330,250 C400,262 440,214 428,150 C420,110 408,84 434,58 L484,50 L470,80 L456,130 L470,240 L390,290 L320,274 Z', Ed) + p('M382,40 C372,80 380,110 390,140 C400,176 392,200 372,210 C412,204 420,170 410,134 C400,96 402,60 430,40 Z', El)
          + p('M256,318 C290,326 314,322 336,310 L344,330 L300,350 L250,340 Z', Ex) + p('M320,262 C308,262 296,256 290,248 C286,280 300,306 324,316 L344,318 C322,300 316,282 320,262 Z', P)
          + ln('M404,240 C418,232 428,216 430,202 M384,250 L396,268 M422,222 L442,232 M414,182 C426,178 436,170 440,162 M404,146 C416,146 428,140 434,132 M398,112 C410,114 422,110 430,102 M402,80 C412,84 422,82 428,76', Ex, 5) + ln('M236,104 C262,108 282,122 294,144', E, 6)) + ln(HEAD, K, 9) + el(464, 50, 8, 5, K)
        // eye
        + p('M268,190 C276,178 298,178 306,194 C296,204 278,204 268,190 Z', K, 5, K) + dot(290, 188, 4, El) + ln('M258,178 C274,164 296,164 312,178', Ex, 7) + ln('M262,204 C276,216 296,216 308,206', Ex, 5)
        )
        // tusk
        + p(TUSK, '#FFF6DC', 9, K) + clip('bk84k', TUSK, p('M290,270 C330,320 400,316 450,262 L440,340 H280 Z', '#D9C48E')) + p('M272,236 L318,246 L322,262 L326,282 C318,296 306,298 296,292 L274,288 Z', E) + ln('M318,264 L326,282 C318,296 306,298 296,292', K, 7)
        // ear
        + p(EAR, K, 18, K) + p(EAR, E, 9, K) + clip('bk84e', EAR, p('M214,146 C164,92 86,92 50,144 C40,160 36,178 36,196 C70,130 150,110 208,170 Z', El) + p('M72,280 C80,310 84,346 112,372 C146,372 176,336 196,306 C222,268 234,200 214,146 C216,220 180,290 130,320 C104,316 88,300 72,280 Z', Ed)) + p(EARIN, B, 6, K)
        + clip('bk84i', EARIN, p('M196,176 C158,130 98,130 72,164 L64,190 C100,150 160,150 194,200 Z', Bl)) + KAN.map(d => p(d, G, 6, Bd)).join('') + ln('M128,166 C148,178 156,196 152,218 C148,240 132,254 124,280 M96,250 C98,232 108,226 108,212 M172,240 C164,258 152,274 140,286', Gl, 5) + ln(EAR, K, 7)
        + clip('bk84z', DISC, p('M60,362 Q240,330 420,362 V440 H60 Z', B, 8, K) + ln('M70,371 Q240,340 410,371', G, 5)) + `<text x="${cx}" y="396" lang="th" font-family="${TH}" font-weight="bold" font-size="44" fill="${Gl}" text-anchor="middle">กรุงเทพ</text>` + `<path d="M${Q(156, 38)} A156,156 0 0 1 ${Q(156, 142)}" fill="none" stroke="${G}" stroke-width="6"/>` + ln(`M${Q(162, 36)} A162,162 0 0 1 ${Q(162, 144)}`, K, 5); } };

  // ---------- Wellington: the albatross and the wind ----------
  out['wellington_gales_1984.png'] = { colors: ['#1E3A5F', '#9FB4C7'],
    about: 'The first badge had a tree bent flat by the wind. The 1984 mark has something that likes it: a wandering albatross, toroa in Māori, riding the gale on wings it hardly needs to beat. Wanderers come north as far as Cook Strait, at the city\'s door, and albatrosses can be seen from the ferry that crosses it. The letters of Gales lean and tear at the back, as anything left outside in Wellington does.',
    svg: () => { const N = '#1E3A5F', Nd = '#0E1E33', Nl = '#3E628F', S = '#9FB4C7', Sl = '#D3DFE9', Sd = '#6C869E', W = '#FFFFFF', P = '#F0B7A0', Pl = '#FFDCCB', Pd = '#C67D66', K = '#0A1626';
      const GL = { G: ['13,0 42,0 55,13 55,33 38,33 38,22 33,17 22,17 17,22 17,78 22,83 33,83 38,78 38,62 28,62 28,46 55,46 55,87 42,100 13,100 0,87 0,13', '', 55], A: ['14,0 44,0 58,100 41,100 38,80 20,80 17,100 0,100', '24,18 34,18 36.5,64 21.5,64', 58], L: ['0,0 17,0 17,82 44,82 44,100 0,100', '', 44], E: ['0,0 48,0 48,17 17,17 17,41 42,41 42,58 17,58 17,83 48,83 48,100 0,100', '', 48], S: ['13,0 42,0 55,13 55,31 38,31 38,22 33,17 22,17 17,22 17,36 22,41 42,41 55,54 55,87 42,100 13,100 0,87 0,69 17,69 17,78 22,83 33,83 38,78 38,63 33,58 13,58 0,45 0,13', '', 55] };
      const x0 = 28, x1 = 452, y0 = 276, h = 140, lean = 44, gap = 8, tot = [...'GALES'].reduce((n, c) => n + GL[c][2] + gap, -gap), k = (x1 - x0) / tot; let x = 0;
      const WORD = [...'GALES'].map(c => { const [a, b, w] = GL[c], d = [a, b].filter(Boolean).map(q => 'M' + q.split(' ').map(s => { const [u, v] = s.split(',').map(Number); return n1(x0 + (x + u) * k + lean * (1 - v / 100)) + ',' + n1(y0 + v * h / 100); }).join(' L') + ' Z').join(' '); x += w + gap; return d; }).join(' ');
      // the wind tears streamers off the first letter
      const GUST = 'M70,298 L-6,303 L64,315 Z M58,334 L-40,340 L52,352 Z M44,372 L-16,378 L40,389 Z';
      const PLATE = 'M108,412 H424 L406,464 H90 Z';
      const BD = 'M88,214 C150,196 212,182 270,170 C318,160 350,138 388,136 C416,136 436,150 440,174 C440,196 420,208 392,216 C330,254 226,262 158,240 L84,258 L106,234 Z';
      const BILL = 'M426,150 C450,152 470,158 486,168 C502,178 504,194 494,208 C488,200 480,196 468,196 C450,198 438,196 428,192 Z';
      // a wing: feathers hang from its leading edge and turn from the body out to the tip
      const lerp = (a, t) => { const u = t * (a.length - 1), i = Math.min(a.length - 2, Math.floor(u)); return a[i].map((v, j) => v + (a[i + 1][j] - v) * (u - i)); };
      const NEAR = [[286, 206], [272, 150], [240, 108], [190, 84], [134, 62], [84, 34], [44, 4]], FAR = [[352, 156], [366, 112], [392, 74], [424, 40], [458, 4]];
      const FN = Array.from({ length: 16 }, (_, i) => (i => { const t = i / 15, [x, y] = lerp(NEAR, t); return [x, y, 126 + 82 * t ** .8, 92 + 14 * Math.sin(t * 3) - 22 * t, 15]; })(i)), FF = Array.from({ length: 11 }, (_, i) => (i => { const t = i / 10, [x, y] = lerp(FAR, t); return [x, y, 206 + 96 * t, 82 - 18 * t, 13]; })(i));
      const LEAD = q => 'M' + q.map(v => v.map(n1).join(',')).join(' L');
      const fd = (l, w) => `M-6,${-w} C${n1(l * .5)},${n1(-w * 1.1)} ${n1(l * .85)},${n1(-w * .8)} ${n1(l)},0 C${n1(l * .85)},${n1(w * .7)} ${n1(l * .5)},${w} -6,${w} Z`;
      const feathers = (F, g) => F.map(([x, y, a, l, w], i) => at(x, y, a, 1, g(l, w, i / (F.length - 1), i))).join('');
      const wg = (F, q, w) => feathers(F, (l, u, t, i) => p(fd(l, u), t > .62 ? (i % 2 ? Nd : N) : i % 2 ? N : '#294A76', 5, K) + ln(`M${n1(l * .5)},-4 L${n1(l * .84)},-2`, t > .62 ? Nl : S, 4)) + feathers(F, (l, u, t, i) => t > .86 ? '' : p(fd(l * (.62 - .2 * t), u), i % 2 ? Sl : W, 5, K) + ln(`M${n1(l * .3)},4 L${n1(l * .5)},3`, S, 4)) + ln(LEAD(q), K, w + 12) + ln(LEAD(q), W, w) + `<g transform="translate(-3 5)">${ln(LEAD(q), Sl, w * .4)}</g>`;
      const wsil = (c, w) => [[FN, NEAR, 26], [FF, FAR, 20]].map(([F, q, v]) => feathers(F, (l, u) => p(fd(l, u), c, w, c)) + ln(LEAD(q), c, v + w)).join('');
      const sil = (c, w) => wsil(c, w) + [BD, BILL, WORD, GUST, PLATE].map(d => p(d, c, w, c)).join('');
      return box(-56, -74, 588, 560) + sil(K, 40) + sil(W, 25) + sil(K, 12)
        + wg(FF, FAR, 20)
        // body and head
        + p(BD, W, 9, K) + clip('wg84h', BD, p('M80,250 C170,236 260,240 330,216 C370,200 400,196 444,184 V270 H80 Z', Sl) + p('M80,262 C190,250 280,256 340,232 C370,220 400,212 440,204 V280 H80 Z', S) + p('M80,200 L170,190 L160,214 L84,262 Z', N) + ln('M96,226 L150,212 M104,240 L156,226', Nl, 5) + p('M404,150 L444,148 V170 L412,172 Z', Sl)) + ln(BD, K, 7)
        + p(BILL, P, 9, K) + clip('wg84b', BILL, p('M420,144 C450,148 480,156 500,176 L494,184 C470,170 446,166 424,168 Z', Pl) + p('M424,184 C450,188 474,182 492,190 L510,212 H424 Z', Pd)) + ln('M430,180 C452,184 470,180 484,184', K, 5) + ln('M446,161 L460,165', K, 6) + ln(BILL, K, 6)
        + el(410, 166, 8, 8.5, K) + dot(413, 163, 2.8, W) + ln('M394,156 C406,148 420,150 430,158', K, 7)
        + wg(FN, NEAR, 26) + ln('M283,184 L290,206', W, 30) + ln('M282,214 q14,8 30,2', Sl, 8)
        // the name
        + p(PLATE, S, 9, K) + clip('wg84p', PLATE, p('M60,440 H440 V470 H60 Z', Sd)) + p(WORD + GUST, N, 20, N) + `<path d="${WORD}" fill="${Sl}" fill-rule="evenodd"/>` + p(GUST, Sl)
        + `<clipPath id="wg84w"><path d="${WORD}" clip-rule="evenodd"/></clipPath><g clip-path="url(#wg84w)">` + p('M0,270 H520 V330 C400,344 300,324 180,338 C110,344 50,334 0,340 Z', W) + p('M0,376 C120,362 300,384 520,366 V430 H0 Z', S) + '</g>'
        + word(256, 453, 32, Nd, 'Gill Sans Ultra Bold, Arial Black, DejaVu Sans, sans-serif', 'WELLINGTON', 262); } };

  return out;
};
