// Club redesigns due in 1969: Milan, Tokyo, Seoul. See logos/sixties.js for the rules these follow: a different archetype
// each, built on the city's own craft and history, no pinned baseball, no shared banner. `data-edge` marks the outline.
module.exports = ({ star, baseball, SERIF, SANS }) => {
  const K = '#111', W = '#fff', out = {};
  const SERIF_F = 'DejaVu Serif, Georgia, serif', SANS_F = 'DejaVu Sans, Arial, sans-serif';
  const CJK = 'WenQuanYi Zen Hei, Malgun Gothic, Yu Gothic, Microsoft YaHei, sans-serif';
  const tx = (s, x, y, size, fill, o = {}) => `<text x="${x}" y="${y}" font-family="${o.font || SERIF_F}" font-weight="${o.weight || 'bold'}"${o.italic ? ' font-style="italic"' : ''} font-size="${size}" fill="${fill}" text-anchor="${o.anchor || 'middle'}"${o.ls ? ` letter-spacing="${o.ls}"` : ''}${o.len ? ` textLength="${o.len}" lengthAdjust="spacingAndGlyphs"` : ''}${o.line ? ` stroke="${o.line}" stroke-width="${o.w || 8}" paint-order="stroke" stroke-linejoin="round"` : ''}${o.tf ? ` transform="${o.tf}"` : ''}>${s}</text>`;
  const edge = (d, fill, w = 12, stroke = K) => `<path data-edge="" d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;

  // ---------- Milan: the Galleria portal ----------
  out['milan_vipers_1969.png'] = { colors: ['#000000', '#D8C18D'], about: 'The Galleria Vittorio Emanuele II, the glass-roofed arcade between the Duomo and La Scala, is where Milan goes to be seen, and its great triumphal arch on the Piazza del Duomo gives the 1969 crest its outline, the iron ribs of its glass lunette at the top around the red cross of Saint Ambrose, the city\'s own arms. Below, in the black and gold stripes of an Italian football shirt, the crowned viper of the Visconti coils in a white cartouche. Milan in 1969 was the engine of Italy\'s economic miracle, with the Pirelli Tower over the station; that December a bomb in the Piazza Fontana, a few streets from the Galleria, began the Years of Lead.',
    svg: () => { const G = '#D8C18D', Gd = '#A88E52', R = '#C8202F';
      const OUT = 'M50,170 L50,110 L130,110 L130,92 C130,42 188,20 250,20 C312,20 370,42 370,92 L370,110 L450,110 L450,330 C450,410 362,458 250,486 C138,458 50,410 50,330 Z';
      const ribs = Array.from({ length: 13 }, (_, i) => { const a = Math.PI + i * Math.PI / 12; return `<path d="M250,112 L${(250 + 150 * Math.cos(a)).toFixed(1)},${(112 + 150 * Math.sin(a)).toFixed(1)}" stroke="${K}" stroke-width="3"/>`; }).join('')
        + [40, 66].map(r => `<path d="M${250 - r},112 A${r},${r} 0 0 1 ${250 + r},112" fill="none" stroke="${K}" stroke-width="3"/>`).join('');
      const stripes = Array.from({ length: 10 }, (_, i) => `<rect x="${50 + i * 40}" y="170" width="40" height="330" fill="${i % 2 ? G : K}"/>`).join('');
      const coffers = Array.from({ length: 9 }, (_, i) => `<rect x="${62 + i * 42}" y="160" width="34" height="6" fill="${Gd}"/>`).join('');
      const inner = `<rect width="500" height="500" fill="${K}"/><path d="M120,112 C120,40 190,14 250,14 C310,14 380,40 380,112 Z" fill="${G}"/>${ribs}`
        + `<path d="M40,112 H460" stroke="${K}" stroke-width="6"/><rect x="40" y="114" width="420" height="56" fill="${W}"/>${coffers}`
        + `<path d="M40,170 H460" stroke="${K}" stroke-width="6"/>${stripes}`;
      // Saint Ambrose's cross on its little shield
      const arms = `<path d="M222,52 H278 V88 C278,104 264,112 250,118 C236,112 222,104 222,88 Z" fill="${W}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M244,56 H256 V114 H244 Z M226,74 H274 V86 H226 Z" fill="${R}"/>`;
      // the biscione in its cartouche
      const cart = 'M250,186 C318,186 348,240 348,312 C348,384 318,436 250,436 C182,436 152,384 152,312 C152,240 182,186 250,186 Z';
      const body = 'M246,416 C176,406 174,358 236,350 C300,342 306,300 250,292 C188,284 186,244 246,236 C268,233 278,226 278,214';
      const snake = `<path d="${body}" fill="none" stroke="${K}" stroke-width="34" stroke-linecap="round"/><path d="${body}" fill="none" stroke="${G}" stroke-width="22" stroke-linecap="round"/><path d="${body}" fill="none" stroke="${Gd}" stroke-width="8" stroke-dasharray="12 7" stroke-linecap="round"/>`
        + `<path d="M226,418 C210,426 200,424 190,414" fill="none" stroke="${K}" stroke-width="8" stroke-linecap="round"/>`
        + `<path d="M256,226 C252,198 304,190 322,208 C332,220 322,238 302,240 C282,242 262,240 256,226 Z" fill="${G}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><circle cx="300" cy="214" r="6" fill="${K}"/>`
        + `<path d="M326,224 L342,222 L350,214 M342,222 L352,230" fill="none" stroke="${R}" stroke-width="4" stroke-linecap="round"/>`
        + `<path d="M266,206 L262,180 L276,192 L284,174 L294,190 L308,180 L304,204 Z" fill="${G}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>` + [[262, 180], [284, 174], [308, 180]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="${R}" stroke="${K}" stroke-width="2"/>`).join('');
      return edge(OUT, K, 12) + clip('ml69', OUT, inner) + arms
        + tx('MILAN · VIPERS', 250, 155, 34, K, { ls: 3, len: 360 })
        + `<path d="${cart}" fill="${W}" stroke="${K}" stroke-width="8"/><path d="M250,198 C308,198 336,246 336,312 C336,378 308,424 250,424 C192,424 164,378 164,312 C164,246 192,198 250,198 Z" fill="none" stroke="${G}" stroke-width="4"/>` + snake
        + tx('18', 101, 322, 40, W, { line: K, w: 8 }) + tx('71', 399, 322, 40, W, { line: K, w: 8 })
        + `<path d="M50,170 V330 C50,410 138,458 250,486 C362,458 450,410 450,330 V170" fill="none" stroke="${K}" stroke-width="12" stroke-linejoin="round"/>`; } };

  // ---------- Tokyo: the swallow and the tower, in the poster style of the 1964 Olympics ----------
  out['tokyo_swallos_1969.png'] = { colors: ['#CC202A', '#203468'], about: 'Tokyo came out of the 1964 Olympics a new city, with the bullet train, the expressways and Yusaku Kamekura\'s famous poster, a red sun over five gold rings, still the model for every Japanese designer. The 1969 mark is drawn in that clean style: Tokyo Tower, which opened in 1958, in the red sun, and the swallow cutting across it, under a bold block wordmark with the city in kanji. The plain sans letters follow the way Japanese clubs were lettering their uniforms by the late 1960s.',
    svg: () => { const R = '#CC202A', N = '#203468', Wt = '#FFFFFF';
      const OUT = 'M60,22 H440 C464,22 478,36 478,60 V440 C478,464 464,478 440,478 H60 C36,478 22,464 22,440 V60 C22,36 36,22 60,22 Z';
      const TOWER = 'M196,322 C222,262 238,196 244,108 H256 C262,196 278,262 304,322 H284 C276,300 264,288 250,288 C236,288 224,300 216,322 Z';
      const lattice = Array.from({ length: 12 }, (_, i) => { const y = 120 + i * 17; return `<path d="M${(238 - i * 4.4).toFixed(1)},${y} L${(262 + i * 4.4 + 4).toFixed(1)},${y + 17} M${(262 + i * 4.4).toFixed(1)},${y} L${(238 - i * 4.4 - 4).toFixed(1)},${y + 17}" stroke="${R}" stroke-width="2.4"/>`; }).join('');
      const tower = `<path d="${TOWER}" fill="${Wt}"/>` + clip('tk69t', TOWER, lattice)
        + `<rect x="224" y="226" width="52" height="14" fill="${Wt}" stroke="${R}" stroke-width="2"/><rect x="236" y="160" width="28" height="10" fill="${Wt}" stroke="${R}" stroke-width="2"/><path d="M248,108 V64 H252 V108 Z" fill="${Wt}"/>`;
      const SW = 'M80,0 C70,-12 50,-14 34,-10 L-50,-92 C-30,-60 -16,-30 -8,-10 L-40,-6 L-140,-34 L-80,0 L-140,34 L-40,6 L-8,10 C-16,30 -30,60 -50,92 L34,10 C50,14 70,12 80,0 Z';
      const swallow = `<g transform="translate(272 214) rotate(-16) scale(1.08)"><path d="${SW}" fill="${N}" stroke="${Wt}" stroke-width="6" stroke-linejoin="round" paint-order="stroke"/><path d="M60,6 C66,10 74,6 78,2 C70,10 62,12 54,10 Z" fill="${R}"/><circle cx="62" cy="-3" r="3.5" fill="${Wt}"/><path d="M-6,-12 L-40,-66 M-6,12 L-38,64" stroke="#3E5694" stroke-width="3"/></g>`;
      const sun = `<circle cx="250" cy="190" r="140" fill="${R}"/>`;
      return edge(OUT, Wt, 12, N) + `<path d="M48,36 H452 C460,36 464,40 464,48 V452 C464,460 460,464 452,464 H48 C40,464 36,460 36,452 V48 C36,40 40,36 48,36 Z" fill="none" stroke="${R}" stroke-width="3"/>`
        + sun + clip('tk69s', 'M110,190 A140,140 0 1 0 390,190 A140,140 0 1 0 110,190 Z', tower) + swallow
        + tx('SWALLOWS', 250, 404, 76, N, { font: SANS_F, len: 400 })
        + `<path d="M50,422 H450" stroke="${R}" stroke-width="6"/>`
        + tx('TOKYO', 197, 460, 30, N, { font: SANS_F, ls: 6, len: 130 }) + tx('東京', 330, 461, 34, R, { font: CJK, len: 76 })
        + `<circle cx="276" cy="450" r="5" fill="${N}"/>`; } };

  // ---------- Seoul: Admiral Yi before Gwanghwamun ----------
  out['seoul_heroes_1969.png'] = { colors: ['#EF4923', '#5C0E67'], about: 'In April 1968 a bronze Admiral Yi Sun-sin, sword in hand, went up on its stone pedestal in the middle of Sejongno, and that December Gwanghwamun, the main gate of Gyeongbokgung palace, burned in the Korean War, was rebuilt in front of it. Park Chung-hee\'s government raised both as monuments to Korean pride, and the 1969 mark puts them together: the admiral on his pedestal before the gate\'s stone arches, under its tiled roof and painted dancheong eaves, with the city\'s name, 서울, on the signboard where the gate carries its own.',
    svg: () => { const O = '#EF4923', P = '#5C0E67', Pd = '#3C0844', T = '#3E4A4F', Td = '#2A3336', Gr = '#2E8B6E', Bz = '#3A2A1E', Bh = '#8C6A45', S = '#CFC7B8', Sd = '#9A9284', Y = '#E8C34A', Bl = '#2F5FA8';
      const OUT = 'M20,122 C60,128 110,110 150,70 L146,50 L170,60 H330 L354,50 L350,70 C390,110 440,128 480,122 L456,150 C430,160 412,166 400,168 H420 V432 H456 V484 H44 V432 H80 V168 H100 C88,166 70,160 44,150 Z';
      const ROOF = 'M20,122 C60,128 110,110 150,70 L146,50 L170,60 H330 L354,50 L350,70 C390,110 440,128 480,122 L456,150 C380,140 320,138 250,138 C180,138 120,140 44,150 Z';
      const tiles = Array.from({ length: 23 }, (_, i) => { const x = 60 + i * 17; return `<path d="M${x},${148} C${x + (x - 250) * 0.05},${120} ${x + (x - 250) * 0.12},${96} ${250 + (x - 250) * 0.42},${64}" fill="none" stroke="${Td}" stroke-width="3"/>`; }).join('');
      const roof = `<path d="${ROOF}" fill="${T}"/>` + clip('se69r', ROOF, tiles) + `<path d="M170,60 H330" stroke="${Td}" stroke-width="10"/><path d="M20,122 C60,128 110,110 150,70 M480,122 C440,128 390,110 350,70" fill="none" stroke="#6F7C80" stroke-width="5"/>`
        + `<path d="M${44},150 C120,140 180,138 250,138 C320,138 380,140 456,150" fill="none" stroke="${K}" stroke-width="6"/>`;
      const danch = `<rect x="44" y="150" width="412" height="20" fill="${Gr}"/>` + Array.from({ length: 13 }, (_, i) => { const x = 60 + i * 32; return `<circle cx="${x}" cy="160" r="7" fill="${O}" stroke="${W}" stroke-width="2"/><circle cx="${x}" cy="160" r="2.5" fill="${Bl}"/><path d="M${x + 12},154 L${x + 20},166" stroke="${Y}" stroke-width="3"/>`; }).join('');
      // the gate's stone base and three arches behind
      const gate = `<rect x="80" y="300" width="340" height="132" fill="${S}"/>` + Array.from({ length: 6 }, (_, j) => `<path d="M80,${312 + j * 20} H420" stroke="${Sd}" stroke-width="2"/>`).join('')
        + [130, 370].map(x => `<path d="M${x - 26},432 V370 C${x - 26},350 ${x + 26},350 ${x + 26},370 V432 Z" fill="${Pd}" stroke="${Sd}" stroke-width="4"/>`).join('')
        + `<path d="M210,432 V360 C210,334 290,334 290,360 V432 Z" fill="${Pd}" stroke="${Sd}" stroke-width="4"/>`;
      const sun = Array.from({ length: 18 }, (_, i) => { const a = Math.PI + (i + 0.5) * Math.PI / 18; return `<path d="M250,300 L${(250 + 260 * Math.cos(a - 0.04)).toFixed(1)},${(300 + 260 * Math.sin(a - 0.04)).toFixed(1)} L${(250 + 260 * Math.cos(a + 0.04)).toFixed(1)},${(300 + 260 * Math.sin(a + 0.04)).toFixed(1)} Z" fill="#F4744F"/>`; }).join('');
      // the admiral
      const yi = `<path d="M204,382 C200,330 206,280 218,256 C226,246 240,242 250,242 C260,242 274,246 282,256 C294,280 300,330 296,382 Z" fill="${Bz}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`
        + Array.from({ length: 5 }, (_, r) => Array.from({ length: 5 }, (_, c) => `<path d="M${222 + c * 12 + (r % 2) * 6},${272 + r * 11} a6,6 0 0 0 12,0" fill="none" stroke="${Bh}" stroke-width="2"/>`).join('')).join('')
        + `<path d="M214,330 H286" stroke="${Bh}" stroke-width="6"/><path d="M206,382 C210,356 214,340 220,332 M294,382 C290,356 286,340 280,332" fill="none" stroke="${Bh}" stroke-width="3"/>`
        + `<path d="M218,256 C206,262 196,280 196,300 C200,310 212,310 216,300" fill="${Bz}" stroke="${K}" stroke-width="4"/><path d="M282,256 C294,262 304,280 304,300 C300,310 288,310 284,300" fill="${Bz}" stroke="${K}" stroke-width="4"/>`
        + `<rect x="244" y="250" width="12" height="134" rx="3" fill="${Bh}" stroke="${K}" stroke-width="4"/><path d="M232,270 H268" stroke="${K}" stroke-width="7" stroke-linecap="round"/><path d="M232,270 H268" stroke="${Y}" stroke-width="3" stroke-linecap="round"/>`
        + `<ellipse cx="250" cy="286" rx="16" ry="12" fill="${Bz}" stroke="${K}" stroke-width="4"/>`
        + `<ellipse cx="250" cy="226" rx="14" ry="16" fill="${Bh}" stroke="${K}" stroke-width="4"/><path d="M242,234 C246,244 254,244 258,234" fill="none" stroke="${K}" stroke-width="3"/>`
        + `<path d="M226,216 C226,192 274,192 274,216 Z" fill="${Bz}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M218,216 H282" stroke="${K}" stroke-width="6" stroke-linecap="round"/><path d="M250,196 V178" stroke="${K}" stroke-width="4"/><path d="M250,180 C258,176 262,184 256,190 C252,194 246,192 246,186 Z" fill="${O}" stroke="${K}" stroke-width="2.5"/>`
        + `<path d="M226,216 C220,228 220,240 226,250 M274,216 C280,228 280,240 274,250" fill="none" stroke="${Bz}" stroke-width="8" stroke-linecap="round"/>`;
      const ped = `<path d="M196,382 H304 V432 H196 Z" fill="${S}" stroke="${K}" stroke-width="5"/><path d="M188,380 H312" stroke="${K}" stroke-width="8" stroke-linecap="round"/>` + tx('충무공 이순신', 250, 414, 17, Bz, { font: CJK, len: 92 });
      const field = `<rect width="500" height="500" fill="${O}"/>${sun}${gate}${ped}${yi}`;
      const BODY = 'M80,168 H420 V432 H80 Z';
      return edge(OUT, P, 12) + clip('se69b', BODY, field) + `<path d="${BODY}" fill="none" stroke="${K}" stroke-width="6"/>` + roof + clip('se69d', OUT, danch)
        + `<rect x="200" y="84" width="100" height="52" rx="4" fill="${K}" stroke="${Y}" stroke-width="5"/>` + tx('서울', 250, 124, 34, Y, { font: CJK, len: 70 })
        + tx('18', 118, 236, 30, W, { font: SANS_F, line: P, w: 6 }) + tx('71', 382, 236, 30, W, { font: SANS_F, line: P, w: 6 })
        + `<rect x="44" y="432" width="412" height="52" fill="${P}"/><path d="M44,438 H456" stroke="${Y}" stroke-width="3"/>`
        + tx('SEOUL HEROES', 250, 474, 34, W, { font: SANS_F, ls: 2, len: 360 })
        + `<path d="${OUT}" fill="none" stroke="${K}" stroke-width="12" stroke-linejoin="round"/>`; } };

  return out;
};
