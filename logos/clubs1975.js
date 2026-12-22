// 1975: the two clubs that join (Savannah, Oslo) and Jakarta's All-Star Game.
// Each has an outline of its own; `data-edge` marks what the renderer trims to.
module.exports = ({ baseball, SERIF, SANS }) => {
  const K = '#111', W = '#fff', out = {};
  const COOP = 'font-family="Cooper Black, Rockwell Extra Bold, DejaVu Serif, serif" font-weight="bold"';
  const ROCK = 'font-family="Rockwell Extra Bold, Rockwell, DejaVu Serif, serif" font-weight="bold"';
  const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const rad = a => a * Math.PI / 180;
  const at = (x, y, r, a) => [x + r * Math.cos(rad(a)), y + r * Math.sin(rad(a))];
  const f1 = n => n.toFixed(1);
  const t = (s, x, y, size, fill, len, o = {}) => `<text x="${x}" y="${y}" ${o.font || (o.sans ? SANS : SERIF)} font-size="${size}" fill="${fill}" text-anchor="middle"${len ? ` textLength="${len}" lengthAdjust="spacingAndGlyphs"` : ''}${o.line ? ` stroke="${o.line}" stroke-width="${o.w || 6}" paint-order="stroke" stroke-linejoin="round"` : ''}>${s}</text>`;
  const on = (id, s, d, size, fill, o = {}) => `<defs><path id="${id}" d="${d}"/></defs><text ${o.font || (o.sans ? SANS : SERIF)} font-size="${size}" fill="${fill}" text-anchor="middle" letter-spacing="${o.sp ?? 2}"${o.line ? ` stroke="${o.line}" stroke-width="${o.w || 6}" paint-order="stroke" stroke-linejoin="round"` : ''}><textPath href="#${id}" startOffset="50%">${s}</textPath></text>`;
  const p = (d, fill, w = 5, s = K) => `<path d="${d}" fill="${fill}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const line = (d, s, w) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const edge = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const mir = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;

  // ---------- Savannah: a privateer with a beard of Spanish moss, leaning on a powder keg ----------
  out['savannah_privateers.png'] = { colors: ['#5A1F1B', '#8CC7C4', '#FFFFFF'],
    about: 'In July 1775 the schooner Liberty sailed from Savannah and stopped the British ship Phillippa off Tybee Island with several tons of gunpowder in her hold. A historical marker in the city calls her the first naval vessel commissioned by a Provincial Congress; the historian Charles C. Jones called her the first privateer of the Revolution. The club starts two hundred years later, with her captain leaning on a keg of the powder. His beard is Spanish moss, the kind that hangs from the live oaks in Savannah\'s squares, and there is a sprig of oak in his hat instead of a feather. The pale blue is haint blue, which people in the Lowcountry paint on porch ceilings to keep the spirits off, a custom traced to the Gullah Geechee. Old traces of it survive on the ceiling of the slave quarters at the Owens-Thomas House.',
    svg: () => { const O = '#5A1F1B', OD = '#3A110F', OL = '#8A3A32', B = '#8CC7C4', BD = '#4F918F', BL = '#C9E8E5', S = '#D99B6C', SD = '#B06E45', G = '#3F6B45', C = '#FFF9EC';
      // a hanging mass of moss: down one side to a ragged hem of long points, and back
      const tips = [[104, 262], [116, 318], [131, 286], [146, 340], [160, 306], [176, 362], [190, 326], [207, 384], [222, 340], [238, 396], [250, 350], [262, 398], [278, 342], [294, 382], [310, 326], [325, 364], [340, 304], [354, 338], [369, 284], [384, 316], [396, 262]];
      const hem = tips.map(([x, y], i) => { if (!i) return ''; const [a, b] = tips[i - 1]; return 'C' + [a + (i % 2 ? 1 : 5), b + (y - b) * 0.45, x + (i % 2 ? -6 : -2), y - (y - b) * 0.35, x, y].map(f1).join(','); }).join(' ');
      const moss = 'M112,150 C98,190 98,226 104,262 ' + hem + ' C402,226 402,190 388,150 Z';
      const strand = (x, y, h, c, w, s = 1) => line('M' + x + ',' + y + ' c' + [7 * s, h * 0.2, -7 * s, h * 0.35, 1 * s, h * 0.5].map(f1).join(',') + ' s' + [-6 * s, h * 0.3, 2 * s, h * 0.5].map(f1).join(','), c, w);
      const curl = (x, y, s, r) => '<path transform="translate(' + x + ' ' + y + ') rotate(' + r + ') scale(' + s + ')" d="M0,0 C22,-20 50,-14 50,6 C50,22 30,24 28,10 M0,0 C-22,-20 -50,-14 -50,6 C-50,22 -30,24 -28,10" fill="none" stroke="' + B + '" stroke-width="6" stroke-linecap="round"/>';
      const flap = 'M250,190 C196,166 112,152 26,102 C14,94 16,80 30,78 C72,74 96,52 142,50 C190,50 226,84 250,122 Z';
      const leaf = (x, y, a, s) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ') scale(' + s + ')"><path d="M0,0 C-20,-10 -19,-46 -7,-58 C-3,-62 3,-62 7,-58 C19,-46 20,-10 0,0 Z" fill="' + G + '" stroke="' + K + '" stroke-width="6" stroke-linejoin="round"/><path d="M0,-6 V-46" stroke="#86B07A" stroke-width="3.5" stroke-linecap="round"/></g>';
      const fist = '<path d="M30,352 C26,318 40,296 66,290 L116,300 L112,352 Z" fill="' + O + '" stroke="' + K + '" stroke-width="9" stroke-linejoin="round"/>' + p('M48,332 L118,340 L116,364 L44,358 Z', B, 7) + p('M56,356 C54,344 112,346 114,360 L112,386 C112,394 102,396 99,389 C97,397 86,398 84,390 C81,397 70,396 69,388 C65,393 56,390 56,382 Z', S, 7) + line('M70,366 V384 M84,367 V387 M99,367 V386', SD, 4);
      const keg = 'M44,350 C110,336 390,336 456,350 C470,384 470,440 456,476 C390,492 110,492 44,476 C30,440 30,384 44,350 Z';
      return edge(16, 10, 468, 482) + p('M168,112 C164,44 200,18 250,18 C300,18 336,44 332,112 Z', OD, 12) + line('M206,48 C216,38 230,33 246,32', OL, 7)
        + p(keg, O, 12)
        + '<g><path d="M41,384 H459 M38,414 H462 M41,446 H459" stroke="' + OD + '" stroke-width="3.5"/></g>'
        + mir(p('M44,350 C52,348 62,347 74,345 C64,386 64,440 74,481 C62,480 52,478 44,476 C30,440 30,384 44,350 Z', B, 6) + line('M57,358 C48,392 48,434 57,468', BL, 4) + [0, 1, 2].map(i => '<circle cx="' + [58, 53, 58][i] + '" cy="' + [376, 413, 450][i] + '" r="3.5" fill="' + OD + '"/>').join(''))
        + p(moss, B, 11)
        + mir(strand(118, 160, 122, BD, 6) + strand(134, 186, 104, BL, 5, -1) + strand(148, 220, 100, BD, 6) + strand(163, 250, 78, BL, 5, -1) + strand(178, 268, 76, BD, 6) + strand(194, 280, 66, BL, 5) + strand(209, 284, 80, BD, 6, -1) + strand(228, 290, 66, BL, 5) + strand(240, 296, 84, BD, 6))
        // face
        + p('M156,150 C148,196 154,234 176,256 C200,276 300,276 324,256 C346,234 352,196 344,150 Z', S, 8)
        + mir('<path d="M160,222 C174,212 196,214 206,228 C196,244 176,248 166,244 Z" fill="#E8805C" opacity=".6"/>')
        + mir('<ellipse cx="206" cy="203" rx="21" ry="17" fill="' + W + '" stroke="' + K + '" stroke-width="6"/>') + '<circle cx="211" cy="205" r="8" fill="' + K + '"/><circle cx="299" cy="205" r="8" fill="' + K + '"/><circle cx="214" cy="202" r="2.6" fill="' + W + '"/><circle cx="302" cy="202" r="2.6" fill="' + W + '"/>'
        + mir(p('M174,190 C186,170 216,170 236,188 C228,194 220,192 214,190 C200,186 188,188 174,190 Z', B, 6))
        + p('M250,196 C266,200 262,214 274,226 C284,242 268,252 250,252 C232,252 216,242 226,226 C238,214 234,200 250,196 Z', '#E0A678', 7) + line('M238,240 q5,-7 11,0 M262,240 q-5,-7 -11,0', SD, 4)
        // mouth and moustache
        + p('M206,268 C230,276 270,276 294,268 C292,300 270,312 250,312 C230,312 208,300 206,268 Z', '#6B1A17', 7) + '<path d="M212,272 C234,280 266,280 288,272 L286,285 C266,291 234,291 214,285 Z" fill="' + C + '"/><path d="M230,302 C238,294 262,294 270,302 C262,308 238,308 230,302 Z" fill="#D8705E"/>'
        + mir(p('M250,250 C232,242 206,250 190,264 C178,276 166,276 152,268 C156,290 176,300 198,292 C218,286 232,278 250,272 Z', BL, 7) + line('M236,258 C218,258 204,272 186,282', BD, 4))
        // hat
        + mir('<path d="' + flap + '" fill="' + O + '" stroke="' + K + '" stroke-width="12" stroke-linejoin="round"/>')
        + mir(line('M36,90 C76,86 100,64 142,62 C184,62 216,92 238,124', B, 9) + curl(118, 98, 0.66, 14) + curl(188, 126, 0.56, 30))
        + p('M250,122 L250,190', O, 7)
        + line('M300,126 C326,112 350,86 366,54', K, 13) + line('M300,126 C326,112 350,86 366,54', '#7A4B2A', 5) + leaf(364, 58, 12, 0.9) + leaf(352, 82, 78, 0.95) + leaf(344, 92, -38, 0.95) + leaf(320, 114, -62, 0.8)
        + '<g transform="translate(8 14) rotate(-14 326 110)">' + p('M313,106 C309,124 316,138 326,143 C336,138 343,124 339,106 Z', '#C98A3C', 6) + p('M307,108 C307,92 345,92 345,108 C336,114 316,114 307,108 Z', '#8A5A30', 6) + '</g>'
        + mir(fist)
        + t('PRIVATEERS', 250, 438, 60, C, 352, { font: COOP, line: K, w: 10 }) + t('SAVANNAH', 250, 471, 27, B, 196, { font: COOP, line: K, w: 7 }); } };

  // ---------- Oslo: a granite troll in a stave-church gable ----------
  out['oslo_trolls.png'] = { colors: ['#47525C', '#D9C022', '#FFFFFF'],
    about: 'In Norwegian folk tales a troll that is caught by the sun turns to stone. Oslo in June has almost no night, so this one never had a chance: he is granite, with spruce trees rooted in his head and yellow map lichen growing over him. The crest is the gable of a stave church, the medieval timber churches of Norway, with dragon heads rearing from the roof and interlaced carving down the doorposts. Under the ridge are the signs of Oslo\'s patron saint, Hallvard, from the city\'s seal: three arrows and the millstone tied to his body when he was thrown into the Drammensfjord. The stone was meant to hold him down, but he floated. Baseball came to Oslo with the club in 1975.',
    svg: () => { const G = '#47525C', GD = '#2B333A', GL = '#7F8C96', GX = '#AEB9C1', Y = '#D9C022', YD = '#A08A10', YL = '#F2E27A', WD = '#33291F', F = '#2F5D46', C = '#FFFFFF';
      const body = 'M66,176 V352 C66,420 150,462 250,490 C350,462 434,420 434,352 V176 Z';
      const dragon = 'M92,176 C70,170 44,164 34,140 C26,118 38,102 52,98 C44,92 30,94 16,104 C10,94 14,84 24,80 C20,76 14,76 8,78 C10,62 28,54 44,60 L48,46 58,60 C78,66 84,84 76,98 C66,112 72,126 96,128 L134,120 V172 Z';
      const braid = (x, y0, n, h, w) => { let s = ''; const wave = (o) => 'M' + x + ',' + y0 + range(n, i => ' c' + ((i + o) % 2 ? -w : w) + ',' + h * 0.3 + ' ' + ((i + o) % 2 ? -w : w) + ',' + h * 0.7 + ' 0,' + h); s += line(wave(0), GD, 11) + line(wave(0), Y, 6.5) ; s += line(wave(1), GD, 11) + line(wave(1), YL, 6.5); return s + range(n, i => '<circle cx="' + x + '" cy="' + (y0 + h * (i + 0.5)) + '" r="3" fill="' + C + '"/>'); };
      const spruce = (x, y, s, r) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ') scale(' + s + ')">' + p('M-4,2 V-10 H4 V2 Z', '#6B4A2C', 4) + p('M0,-70 L13,-50 7,-51 20,-31 11,-32 26,-8 H-26 L-11,-32 -20,-31 -7,-51 -13,-50 Z', F, 6) + line('M-3,-56 L-7,-48 M-3,-38 L-9,-30 M-2,-20 L-11,-14', '#6FA184', 4) + '</g>';
      const lichen = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-14,2 C-20,-8 -8,-10 -8,-14 C-2,-22 6,-14 10,-14 C20,-12 14,-2 18,2 C18,12 8,10 4,14 C-4,18 -8,10 -14,2 Z" fill="' + Y + '" stroke="' + YD + '" stroke-width="3"/><circle cx="-3" cy="-2" r="2.6" fill="' + GD + '"/><circle cx="6" cy="3" r="2.2" fill="' + GD + '"/><circle cx="4" cy="-7" r="1.8" fill="' + GD + '"/></g>';
      const arrow = a => '<g transform="rotate(' + a + ' 250 106)"><path d="M250,60 V156" stroke="' + GD + '" stroke-width="9"/><path d="M250,60 V156" stroke="' + YL + '" stroke-width="4"/><path d="M250,46 L260,66 H240 Z" fill="' + C + '" stroke="' + GD + '" stroke-width="3.5" stroke-linejoin="round"/><path d="M242,142 L250,150 258,142 V158 L250,166 242,158 Z" fill="' + C + '" stroke="' + GD + '" stroke-width="3.5" stroke-linejoin="round"/></g>';
      const roof = 'M250,12 L272,44 C310,90 372,138 446,164 L440,196 C372,180 300,150 250,110 C200,150 128,180 60,196 L54,164 C128,138 190,90 228,44 Z';
      return edge(4, 8, 492, 486)
        + mir(p(dragon, G, 9) + '<circle cx="50" cy="76" r="6" fill="' + Y + '" stroke="' + K + '" stroke-width="3"/>' + line('M58,108 C46,120 48,142 72,152 L104,156', Y, 5) + line('M15,93 C28,86 38,86 48,92', C, 4) + line('M72,132 C80,140 92,140 104,136', GX, 4))
        + '<path d="' + body + '" fill="' + G + '" stroke="' + K + '" stroke-width="13" stroke-linejoin="round"/>'
        + '<defs><clipPath id="osl"><path d="M112,150 L250,40 L388,150 V352 H112 Z"/></clipPath></defs>'
        + '<g clip-path="url(#osl)"><rect x="100" y="30" width="300" height="330" fill="' + Y + '"/>' + range(16, i => { const [x, y] = at(250, 262, 320, i * 22.5 + 4), [x2, y2] = at(250, 262, 320, i * 22.5 + 15); return '<path d="M250,262 L' + f1(x) + ',' + f1(y) + ' L' + f1(x2) + ',' + f1(y2) + ' Z" fill="' + YL + '"/>'; })
        // the troll
        + spruce(212, 194, 0.55, -4) + spruce(290, 194, 0.55, 5) + spruce(186, 204, 0.8, -12) + spruce(316, 204, 0.78, 12)
        + mir(p('M176,244 C150,226 128,222 114,232 C116,262 140,286 176,286 Z', GL, 8) + line('M130,240 C142,250 154,262 168,268', GD, 5))
        + p('M112,360 C120,326 150,312 180,308 H320 C350,312 380,326 388,360 Z', G, 9)
        + p('M168,232 C164,202 196,186 224,188 C240,182 262,182 278,188 C306,186 336,202 332,232 C342,262 336,300 312,326 C292,346 208,346 188,326 C164,300 158,262 168,232 Z', GL, 10)
        + '<path d="M178,234 C176,212 200,198 224,199" fill="none" stroke="' + GX + '" stroke-width="8" stroke-linecap="round"/>'
        + mir(p('M176,236 C190,218 222,222 242,240 L236,252 C218,244 196,244 180,250 Z', G, 7)) 
        + mir('<ellipse cx="208" cy="256" rx="17" ry="13" fill="' + YL + '" stroke="' + K + '" stroke-width="6"/><circle cx="213" cy="257" r="6" fill="' + K + '"/>')
        + p('M250,240 C264,242 266,258 276,268 C296,280 292,306 268,308 C258,312 242,312 232,308 C208,306 204,280 224,268 C234,258 236,242 250,240 Z', GX, 8) + '<path d="M230,298 q8,-9 15,-1 M270,298 q-8,-9 -15,-1" fill="none" stroke="' + GD + '" stroke-width="5" stroke-linecap="round"/>'
        + p('M190,308 C206,330 294,330 310,308 C312,336 284,346 250,346 C216,346 188,336 190,308 Z', '#23191A', 7) + p('M212,322 L222,304 232,326 Z M268,326 L278,304 288,322 Z', C, 4.5)
        + line('M186,284 l10,8 -4,12 M318,276 l-10,6 2,12 M262,204 l-6,10 8,8', GD, 4)
        + lichen(188, 214, 0.95) + lichen(314, 226, 0.75) + lichen(140, 340, 0.9) + lichen(362, 342, 0.7) + lichen(322, 296, 0.6) + '</g>'
        + '<path d="M112,176 V352 H388 V176" fill="none" stroke="' + K + '" stroke-width="7"/>'
        + mir(braid(89, 196, 6, 26, 13))
        + p('M92,352 H408 V366 H92 Z', Y, 6)
        + p(roof, G, 12) + mir(range(8, i => { const u = 0.3 + i * 0.09, v = 1 - u, q = (a, b, c2, d) => v * v * v * a + 3 * v * v * u * b + 3 * v * u * u * c2 + u * u * u * d, x = q(250, 204, 136, 62), y = q(34, 96, 144, 170); return line('M' + f1(x) + ',' + f1(y + 9) + ' l-2,13', GX, 4); }) + line('M250,34 C204,96 136,144 62,170', Y, 5))
        + arrow(-32) + arrow(32) + arrow(0)
        + '<circle cx="250" cy="106" r="21" fill="' + GX + '" stroke="' + K + '" stroke-width="7"/>' + range(8, i => { const [x, y] = at(250, 106, 9, i * 45), [x2, y2] = at(250, 106, 16, i * 45 + 24); return '<path d="M' + f1(x) + ',' + f1(y) + ' L' + f1(x2) + ',' + f1(y2) + '" stroke="' + G + '" stroke-width="3.5" stroke-linecap="round"/>'; }) + '<circle cx="250" cy="106" r="5.5" fill="' + GD + '"/>'
        + t('TROLLS', 250, 418, 54, C, 250, { font: ROCK, line: GD, w: 9 }) + t('OSLO', 250, 447, 27, Y, 92, { font: ROCK }) + t('1975', 250, 470, 19, C, 46, { sans: true }); } };

  // ---------- Jakarta: a pair of ondel-ondel with Monas between them ----------
  out['allstar_1975.png'] = { colors: ['#C8281E', '#F2B632'],
    about: 'Jakarta hosts the 1975 All-Star Game in the summer its great monument opens. Monas, the National Monument, was begun under Sukarno in 1961, and visitors were let in on July 12, 1975, to go up the marble column to the flame covered in gold leaf. On either side of it are ondel-ondel, the giant puppets of the Betawi, the people of Jakarta. They stand about two and a half meters tall, a man inside carries each one, and they always go in pairs, he with a red face and she with a white one. Villages once walked them round to keep bad spirits out; by the 1970s they had become the mascots of the city. That suits a game between two sides. Their headdresses are kembang kelapa, coconut flowers, made of palm-leaf ribs wrapped in colored paper. Perang Bintang, a war of stars, is what Indonesians call an all-star game.',
    svg: () => { const R = '#C8281E', RD = '#7E1410', Y = '#F2B632', YL = '#FFE08A', GR = '#1E7A4C', P = '#D94C8A', B = '#1C5A8C', C = '#FFF7E6', S = '#D8D2C4', D = '#4A1210';
      const cols = [R, Y, GR, P, B];
      const fan = (cx, cy) => { let a = '', b = ''; for (let i = 0; i < 17; i++) { const an = -188 + i * 196 / 16, r = i % 2 ? 128 : 112, [x, y] = at(cx, cy, r, an), [x0, y0] = at(cx, cy, 50, an); a += '<path d="M' + f1(x0) + ',' + f1(y0) + ' L' + f1(x) + ',' + f1(y) + '" stroke="' + K + '" stroke-width="22" stroke-linecap="round"/>'; const q = cols[i % 5]; b += '<path d="M' + f1(x0) + ',' + f1(y0) + ' L' + f1(x) + ',' + f1(y) + '" stroke="' + q + '" stroke-width="11" stroke-linecap="round"/>'; for (let k = 0; k < 4; k++) { const [u, v] = at(cx, cy, r - 6 - k * 13, an); b += '<g transform="translate(' + f1(u) + ' ' + f1(v) + ') rotate(' + f1(an + 90) + ')"><path d="M-7,4 L0,-3 7,4" fill="none" stroke="' + (q === Y ? R : YL) + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>'; } } return a + b; };
      const crown = cx => p('M' + (cx - 66) + ',150 C' + (cx - 70) + ',112 ' + (cx - 44) + ',86 ' + cx + ',70 C' + (cx + 44) + ',86 ' + (cx + 70) + ',112 ' + (cx + 66) + ',150 Z', Y, 8)
        + range(5, i => { const x = cx - 44 + i * 22; return p('M' + (x - 9) + ',142 L' + x + ',' + [122, 114, 108, 114, 122][i] + ' L' + (x + 9) + ',142 Z', i % 2 ? GR : R, 3.5); }) + '<circle cx="' + cx + '" cy="92" r="8" fill="' + R + '" stroke="' + K + '" stroke-width="4"/>';
      const face = (cx, f, male) => p('M' + (cx - 64) + ',142 H' + (cx + 64) + ' C' + (cx + 74) + ',206 ' + (cx + 48) + ',270 ' + cx + ',274 C' + (cx - 48) + ',270 ' + (cx - 74) + ',206 ' + (cx - 64) + ',142 Z', f, 9)
        + [-1, 1].map(s => '<g transform="translate(' + cx + ' 0) scale(' + s + ' 1)">' + (male ? p('M10,172 C22,152 48,152 60,166 C46,166 30,168 14,180 Z', K, 3) : line('M12,170 C24,156 44,156 56,168', K, 6)) + '<ellipse cx="32" cy="189" rx="18" ry="13" fill="' + W + '" stroke="' + K + '" stroke-width="5.5"/><circle cx="' + (31) + '" cy="189" r="7.5" fill="' + K + '"/>' + (male ? '' : line('M48,182 L58,175 M50,188 L61,185', K, 4) + '<circle cx="42" cy="220" r="11" fill="#F19AA6"/>') + '</g>').join('')
        + line('M' + (cx - 6) + ',188 C' + (cx - 8) + ',204 ' + (cx - 16) + ',208 ' + (cx - 12) + ',216 C' + (cx - 4) + ',222 ' + (cx + 4) + ',222 ' + (cx + 12) + ',216 C' + (cx + 16) + ',208 ' + (cx + 8) + ',204 ' + (cx + 6) + ',188', male ? RD : '#B98F7B', 5)
        + (male ? p('M' + cx + ',224 C' + (cx - 16) + ',220 ' + (cx - 36) + ',226 ' + (cx - 48) + ',214 C' + (cx - 46) + ',240 ' + (cx - 20) + ',242 ' + cx + ',234 C' + (cx + 20) + ',242 ' + (cx + 46) + ',240 ' + (cx + 48) + ',214 C' + (cx + 36) + ',226 ' + (cx + 16) + ',220 ' + cx + ',224 Z', K, 2) + p('M' + (cx - 20) + ',244 C' + (cx - 8) + ',250 ' + (cx + 8) + ',250 ' + (cx + 20) + ',244 C' + (cx + 14) + ',262 ' + (cx - 14) + ',262 ' + (cx - 20) + ',244 Z', W, 4.5)
          : p('M' + (cx - 20) + ',238 C' + (cx - 12) + ',230 ' + (cx - 5) + ',230 ' + cx + ',234 C' + (cx + 5) + ',230 ' + (cx + 12) + ',230 ' + (cx + 20) + ',238 C' + (cx + 10) + ',254 ' + (cx - 10) + ',254 ' + (cx - 20) + ',238 Z', R, 4));
      const cloth = 'M44,350 C44,302 84,268 134,268 C186,268 214,290 226,318 H274 C286,290 314,268 366,268 C416,268 456,302 456,350 L476,482 C390,494 110,494 24,482 Z';
      return edge(8, 8, 484, 484)
        + fan(134, 146) + fan(366, 146)
        + '<path d="' + cloth + '" fill="' + D + '" stroke="' + K + '" stroke-width="12" stroke-linejoin="round"/>'
        + p('M48,344 C50,304 86,274 134,274 C182,274 210,296 220,322 L214,344 Z', GR, 5) + p('M452,344 C450,304 414,274 366,274 C318,274 290,296 280,322 L286,344 Z', P, 5)
        + p('M84,284 L112,272 L196,344 H152 Z', Y, 5) + p('M416,284 L388,272 L304,344 H348 Z', Y, 5)
        + range(3, i => '<circle cx="' + (118 + i * 22) + '" cy="' + (294 + i * 18) + '" r="5" fill="' + R + '"/><circle cx="' + (382 - i * 22) + '" cy="' + (294 + i * 18) + '" r="5" fill="' + R + '"/>')
        // Monas
        + p('M239,300 L245,84 H255 L261,300 Z', C, 8) + line('M250,100 V292', S, 3.5) + p('M232,86 L238,72 H262 L268,86 Z', C, 6)
        + p('M250,16 C254,30 270,38 268,56 C267,68 258,74 250,74 C242,74 233,68 232,56 C231,46 238,42 240,34 C244,38 248,28 250,16 Z', Y, 6) + '<path d="M250,42 C254,50 259,54 257,62 C255,68 245,68 243,62 C242,54 248,52 250,42 Z" fill="' + YL + '"/>'
        + face(134, R, true) + face(366, C, false) + crown(134) + crown(366)
        + p('M200,298 H300 C296,316 276,326 268,344 H232 C224,326 204,316 200,298 Z', C, 7) + line('M212,308 H288', S, 4)
        // the cloth, edged with tumpal
        + p('M34,344 H466 L486,482 C390,494 110,494 14,482 Z', D, 11)
        + range(18, i => { const x = 48 + i * 23.8; return '<path d="M' + f1(x - 9) + ',352 H' + f1(x + 9) + ' L' + f1(x) + ',371 Z" fill="' + (i % 2 ? Y : R) + '"/>'; })
        + t('PERANG BINTANG', 250, 414, 41, YL, 408, { font: ROCK }) + t('JAKARTA 1975', 250, 449, 32, C, 284, { font: ROCK }) + t('ALL-STAR GAME', 250, 474, 19, Y, 190, { sans: true }); } };

  return out;
};
