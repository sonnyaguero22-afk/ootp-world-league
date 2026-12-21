// Club redesigns due in 1969: Santo Domingo, Monterrey, Brisbane. Same rules as logos/sixties.js: a different archetype
// each, built on the city's own craft and history, no pinned baseball, no shared banner. `data-edge` marks the outline.
module.exports = ({ star, baseball, SERIF, SANS }) => {
  const K = '#111', W = '#fff', out = {};
  const SERIF_F = 'DejaVu Serif, Georgia, serif', SANS_F = 'DejaVu Sans, Arial, sans-serif';
  const tx = (s, x, y, size, fill, o = {}) => `<text x="${x}" y="${y}" font-family="${o.font || SERIF_F}" font-weight="${o.weight || 'bold'}"${o.italic ? ' font-style="italic"' : ''} font-size="${size}" fill="${fill}" text-anchor="${o.anchor || 'middle'}"${o.ls ? ` letter-spacing="${o.ls}"` : ''}${o.len ? ` textLength="${o.len}" lengthAdjust="spacingAndGlyphs"` : ''}${o.line ? ` stroke="${o.line}" stroke-width="${o.w || 8}" paint-order="stroke" stroke-linejoin="round"` : ''}${o.tf ? ` transform="${o.tf}"` : ''}>${s}</text>`;
  const edge = (d, fill, w = 12, stroke = K) => `<path data-edge="" d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const flip = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const star5 = (cx, cy, r, fill, o = '') => { const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.42 : r; p.push(`${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`); } return `<polygon points="${p.join(' ')}" fill="${fill}"${o}/>`; };

  // ---------- Santo Domingo: the Alcázar de Colón ----------
  out['santo_domingo_tigres_1969.png'] = { colors: ['#000000', '#FFC001'], about: 'The Alcázar de Colón, the coral-stone palace Diego Colón built over the Ozama around 1512, is the oldest viceregal residence in the Americas, and its two open arcades face the river still. On the 1969 mark the tiger leans out over the balustrade of its loggia, with the nickname slanted across the front as Dominican clubs letter theirs. Joaquín Balaguer, who had served Trujillo for thirty years, won the presidency in 1966 after the civil war and the American landing of 1965, and held it for twelve years while police and death squads killed hundreds of his opponents.',
    svg: () => { const G = '#FFC001', C = '#E8D3AE', CD = '#B89466', N = '#2B2118';
      const OUT = 'M40,446 V56 H112 V92 H388 V56 H460 V446 Z';
      const arch = (x, y, w, h) => `<path d="M${x},${y + h} V${y + w / 2} A${w / 2},${w / 2} 0 0 1 ${x + w},${y + w / 2} V${y + h} Z" fill="${N}" stroke="${CD}" stroke-width="5"/>`;
      const arches = (y, h) => Array.from({ length: 5 }, (_, i) => arch(122 + i * 52.4, y, 40, h)).join('');
      const blocks = Array.from({ length: 18 }, (_, r) => Array.from({ length: 8 }, (_, c) => `<rect x="${(r % 2 ? 14 : 0) + 40 + c * 60}" y="${56 + r * 22}" width="60" height="22" fill="none" stroke="${CD}" stroke-width="1.5" opacity=".6"/>`).join('')).join('');
      const tower = x => `<rect x="${x + 22}" y="150" width="28" height="44" rx="14" fill="${N}" stroke="${CD}" stroke-width="4"/><rect x="${x + 22}" y="250" width="28" height="44" rx="14" fill="${N}" stroke="${CD}" stroke-width="4"/><path d="M${x},96 H${x + 72} M${x},112 H${x + 72}" stroke="${CD}" stroke-width="4"/>`;
      const tiger = `<g stroke="${K}" stroke-width="6" stroke-linejoin="round">
        ${flip('<path d="M172,214 C170,186 178,166 190,160 C204,166 218,180 224,196 Z" fill="#FFC001"/><path d="M184,204 C184,190 188,180 192,176 C200,182 206,190 210,198 Z" fill="#111" stroke="none"/>')}
        <path d="M250,176 C310,176 336,206 340,238 L356,236 L342,256 L358,262 L338,276 L348,292 C320,312 290,318 250,318 C210,318 180,312 152,292 L162,276 L142,262 L158,256 L144,236 L160,238 C164,206 190,176 250,176 Z" fill="${G}"/>
      </g>
      <g fill="${K}"><path d="M250,180 L240,214 L250,222 L260,214 Z"/><path d="M222,184 L230,210 L238,206 Z"/><path d="M278,184 L270,210 L262,206 Z"/>
        ${flip('<path d="M160,240 L196,252 L162,252 Z"/><path d="M158,266 L194,268 L160,278 Z"/><path d="M170,290 L200,282 L182,298 Z"/>')}</g>
      ${flip(`<path d="M206,236 C216,224 236,226 242,240 C230,246 216,246 206,236 Z" fill="#E7F06A" stroke="${K}" stroke-width="4"/><ellipse cx="226" cy="237" rx="3.5" ry="8" fill="${K}"/>`)}
      <path d="M210,292 C214,308 286,308 290,292 L270,296 L250,300 L230,296 Z" fill="#7A0F12" stroke="${K}" stroke-width="4"/>
      <path d="M232,296 L236,310 L240,298 M268,296 L264,310 L260,298" fill="${W}" stroke="${K}" stroke-width="2"/>
      <path d="M250,262 C236,262 214,268 212,284 C212,296 236,298 250,290 C264,298 288,296 288,284 C286,268 264,262 250,262 Z" fill="${W}" stroke="${K}" stroke-width="4"/>
      ${flip('<circle cx="226" cy="278" r="2.2" fill="#111"/><circle cx="234" cy="284" r="2.2" fill="#111"/><circle cx="222" cy="286" r="2.2" fill="#111"/><path d="M212,280 L176,272 M212,286 L174,290" stroke="#111" stroke-width="2"/>')}
      <path d="M234,254 H266 C266,264 256,272 250,274 C244,272 234,264 234,254 Z" fill="#C2185B" stroke="${K}" stroke-width="4"/><path d="M250,274 V284" stroke="${K}" stroke-width="3"/>
      ${flip(`<path d="M168,320 C164,302 224,300 222,320 C222,334 170,334 168,320 Z" fill="${G}" stroke="${K}" stroke-width="5"/><path d="M182,308 V326 M196,306 V328 M210,308 V326" stroke="${K}" stroke-width="3"/>`)}`;
      const ban = `<g transform="translate(0 -10) rotate(-7 250 372)"><path d="M46,340 H454 L442,372 L454,404 H46 L58,372 Z" fill="${K}" stroke="${G}" stroke-width="5"/>${tx('Tigres', 250, 394, 66, G, { italic: true, line: K, w: 3, len: 250 })}</g>`;
      return edge(OUT, C, 12) + blocks + tower(40) + tower(388)
        + `<rect x="112" y="92" width="276" height="48" fill="${K}"/><path d="M112,140 H388" stroke="${G}" stroke-width="5"/>`
        + tx('SANTO DOMINGO', 250, 126, 27, G, { font: SANS_F, len: 250 })
        + arches(156, 96) + `<rect x="112" y="252" width="276" height="10" fill="${CD}"/>` + arches(266, 100)
        + `<path d="M112,308 H388" stroke="${CD}" stroke-width="10"/>` + Array.from({ length: 23 }, (_, i) => `<path d="M${118 + i * 12},${300} v-22" stroke="${CD}" stroke-width="5"/>`).join('')
        + tiger + ban
        + tx('18', 80, 438, 22, K, { font: SANS_F }) + tx('71', 420, 438, 22, K, { font: SANS_F })
        + `<path data-edge="" d="${OUT}" fill="none" stroke="${K}" stroke-width="12" stroke-linejoin="round"/>`;
    } };

  // ---------- Monterrey: a Saltillo sarape ----------
  out['monterrey_sultanes_1969.png'] = { colors: ['#155918', '#FFC001'], about: 'The sarapes woven in Saltillo, an hour up the road from Monterrey, run in narrow bands of graded color out from a serrated diamond at the center, and every rancher of the northeast once wore one. The 1969 mark is one of them, with the Cerro de la Silla and the sultan\'s crescent woven into the diamond. Monterrey was Mexico\'s industrial capital by then, a city of steel, glass and beer, and Mexico had just hosted the 1968 Olympics.',
    svg: () => { const Gn = '#155918', G = '#FFC001', R = '#B3261E', Cr = '#F4E8CF', O = '#E07A1F', Tq = '#2C8C8A';
      const band = ['#155918', '#2F7A2A', '#5DA03A', '#FFC001', '#E07A1F', '#B3261E', '#6E1414', '#F4E8CF', '#2C8C8A', '#17504F', '#111111', '#F4E8CF'];
      let stripes = '', x = 64;
      for (let i = 0; x < 436; i++) { const w = [10, 6, 6, 8, 6, 10, 6, 4, 8, 6, 12, 4][i % 12]; stripes += `<rect x="${x}" y="84" width="${w}" height="332" fill="${band[i % 12]}"/>`; x += w; }
      const fringe = side => Array.from({ length: 33 }, (_, i) => { const y = 90 + i * 10, x0 = side ? 440 : 60, x1 = side ? 470 : 30; return `<path d="M${x0},${y} Q${(x0 + x1) / 2},${y + 3} ${x1},${y + (i % 2 ? 2 : -2)}" stroke="${i % 3 ? Cr : G}" stroke-width="4" stroke-linecap="round" fill="none"/>`; }).join('');
      const dia = (hw, hh, st) => { const pts = []; const n = Math.round(hh / st); for (let i = 0; i <= n; i++) { const y = 250 - hh + i * st, w = hw * i / n; pts.push([250 + w, y], [250 + w, y + st / 2]); }
        for (let i = n; i >= 0; i--) { const y = 250 + hh - i * st, w = hw * i / n; pts.push([250 + w, y], [250 + w, y + st / 2]); }
        const right = pts.map(p => p.join(',')); const left = pts.slice().reverse().map(p => `${500 - p[0]},${p[1]}`); return `M${right.join(' L')} L${left.join(' L')} Z`; };
      return `<path data-edge="" d="M28,80 H472 V420 H28 Z" fill="none" stroke="none"/>` + fringe(0) + fringe(1)
        + `<rect x="60" y="80" width="380" height="340" fill="${Cr}" stroke="${K}" stroke-width="10"/>` + stripes
        + `<path d="${dia(150, 125, 12)}" fill="${K}"/><path d="${dia(134, 112, 12)}" fill="${G}"/><path d="${dia(120, 100, 12)}" fill="${R}"/><path d="${dia(106, 88, 12)}" fill="${Cr}"/><path d="${dia(92, 76, 12)}" fill="${Gn}"/>`
        + `<path d="M176,290 L204,246 L222,222 L238,232 L248,250 L262,262 L276,240 L294,206 L306,224 L324,290 Z" fill="${K}"/><path d="M204,246 L222,222 L238,232 L226,236 Z M276,240 L294,206 L306,224 L290,222 Z" fill="#2F7A2A"/><path d="M196,290 C220,280 240,284 260,276 C280,282 300,278 316,290" fill="none" stroke="${G}" stroke-width="2.5" opacity=".7"/><path d="M188,290 H312" stroke="${G}" stroke-width="5"/>`
        + `<path d="M232,166 A26,26 0 1 0 270,196 A20,20 0 1 1 232,166 Z" fill="${G}" stroke="${K}" stroke-width="3"/>` + star5(272, 176, 9, G, ` stroke="${K}" stroke-width="1.5"`)
        + flip(Array.from({ length: 4 }, (_, i) => `<path d="M${88 + i * 10},${236} l5,-8 l5,8 l-5,8 Z" fill="${i % 2 ? G : Cr}" stroke="${K}" stroke-width="1.5"/>`).join(''))
        + `<rect x="80" y="94" width="340" height="44" rx="4" fill="${K}" stroke="${G}" stroke-width="4"/>` + tx('MONTERREY · 1871', 250, 126, 26, G, { font: SANS_F, len: 300 })
        + `<rect x="80" y="352" width="340" height="56" rx="4" fill="${Gn}" stroke="${K}" stroke-width="6"/><rect x="88" y="360" width="324" height="40" rx="2" fill="none" stroke="${G}" stroke-width="2.5"/>`
        + tx('SULTANES', 250, 394, 40, G, { font: SANS_F, len: 290, line: K, w: 4 });
    } };

  // ---------- Brisbane: a Cobb & Co coach ----------
  out['brisbane_bandits_1969.png'] = { colors: ['#D8C18D', '#CC202A'], about: 'Cobb & Co\'s red coaches carried mail, passengers and gold across Queensland until 1924, when the last of them ran between Yuleba and Surat, west of Brisbane, and the bushrangers held up plenty of them on the way. The 1969 mark is the side of one, sign-written in gold, with Brisbane on its destination board, the Southern Cross in the door window and three bullet holes in the panel. That year Brisbane was the capital of a booming Queensland, with the Bjelke-Petersen government newly in power.',
    svg: () => { const R = '#CC202A', T = '#D8C18D', G = '#E8B730', Nv = '#16234A', DR = '#7E1016', Wd = '#8A5A2B';
      const wheel = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${K}" stroke-width="${r * 0.24}"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${R}" stroke-width="${r * 0.13}"/>`
        + Array.from({ length: 14 }, (_, i) => { const a = i * Math.PI / 7; return `<path d="M${cx},${cy} L${(cx + r * 0.9 * Math.cos(a)).toFixed(1)},${(cy + r * 0.9 * Math.sin(a)).toFixed(1)}" stroke="${K}" stroke-width="7"/><path d="M${cx},${cy} L${(cx + r * 0.88 * Math.cos(a)).toFixed(1)},${(cy + r * 0.88 * Math.sin(a)).toFixed(1)}" stroke="${T}" stroke-width="3"/>`; }).join('')
        + `<circle cx="${cx}" cy="${cy}" r="${r * 0.2}" fill="${R}" stroke="${K}" stroke-width="5"/><circle cx="${cx}" cy="${cy}" r="${r * 0.07}" fill="${G}"/>`;
      const BODY = 'M92,150 H408 L420,300 C404,334 96,334 80,300 Z';
      const hole = (x, y) => `<circle cx="${x}" cy="${y}" r="6" fill="${K}"/><path d="M${x - 11},${y} H${x - 7} M${x + 7},${y} H${x + 11} M${x},${y - 11} V${y - 7} M${x},${y + 7} V${y + 11}" stroke="${T}" stroke-width="2"/>`;
      const sc = `<rect x="212" y="164" width="76" height="62" rx="6" fill="${Nv}" stroke="${G}" stroke-width="4"/>` + star5(250, 176, 7, W) + star5(232, 194, 6, W) + star5(268, 190, 6, W) + star5(250, 214, 8, W) + star5(262, 202, 3.5, W);
      return `<path data-edge="" d="M62,70 H438 V448 H62 Z" fill="none" stroke="none"/>`
        + `<path d="M130,330 C180,318 320,318 370,330" stroke="${K}" stroke-width="10" fill="none"/>`
        + `<rect x="112" y="82" width="276" height="44" rx="4" fill="${T}" stroke="${K}" stroke-width="7"/>` + tx('BRISBANE', 250, 116, 32, R, { len: 230, line: K, w: 2 })
        + `<path d="M100,138 H400" stroke="${K}" stroke-width="12" stroke-linecap="round"/>` + Array.from({ length: 11 }, (_, i) => `<path d="M${110 + i * 28},126 V140" stroke="${K}" stroke-width="5"/>`).join('')
        
        + `<path d="M92,150 H408" stroke="${K}" stroke-width="2"/>` + `<path d="${BODY}" fill="${R}" stroke="${K}" stroke-width="10" stroke-linejoin="round"/>`
        + `<path d="M104,160 H396 L404,296 C390,318 110,318 96,296 Z" fill="none" stroke="${G}" stroke-width="3"/>`
        + `<rect x="116" y="164" width="78" height="62" rx="6" fill="${DR}" stroke="${G}" stroke-width="4"/><rect x="306" y="164" width="78" height="62" rx="6" fill="${DR}" stroke="${G}" stroke-width="4"/>`
        + `<path d="M124,170 C140,190 150,200 186,206 V220 H124 Z" fill="${T}" opacity=".85"/><path d="M376,170 C360,190 350,200 314,206 V220 H376 Z" fill="${T}" opacity=".85"/>`
        + sc + `<path d="M204,156 V312 M296,156 V312" stroke="${K}" stroke-width="3"/><circle cx="286" cy="262" r="5" fill="${G}" stroke="${K}" stroke-width="2"/>`
        + tx('BANDITS', 250, 284, 54, G, { len: 270, line: K, w: 7 })
        + tx('★ Q\'LAND · 1871 ★', 196, 304, 13, G, { font: SANS_F, ls: 2 })
        + hole(150, 192) + hole(356, 186) + hole(388, 286)
        + `<path d="M78,190 H62 M422,190 H438" stroke="${K}" stroke-width="5"/><rect x="58" y="168" width="18" height="30" rx="4" fill="${G}" stroke="${K}" stroke-width="4"/><rect x="424" y="168" width="18" height="30" rx="4" fill="${G}" stroke="${K}" stroke-width="4"/>`
        + wheel(160, 380, 58) + wheel(348, 370, 72);
    } };
  return out;
};
