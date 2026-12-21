// The 1965 primary rebrands: Washington, Seattle, Miami, Dublin, Shanghai, Naples (data/rebrands.json has the dates;
// logos/styles.json tags each mark's archetype). Each takes a different archetype and leans on its own city in 1965.
// No pinned baseball, no shared banner. `data-edge` marks the outline the renderer trims to.
module.exports = ({ star }) => {
  const K = '#111', W = '#fff', out = {};
  const SERIF_F = 'DejaVu Serif, Georgia, serif', SANS_F = 'DejaVu Sans, Arial, sans-serif';
  const SCRIPT = 'Brush Script MT, Segoe Script, DejaVu Serif, serif';
  const CJK = 'WenQuanYi Zen Hei, Microsoft YaHei, SimHei, sans-serif';
  const tx = (s, x, y, size, fill, o = {}) => `<text x="${x}" y="${y}" font-family="${o.font || SERIF_F}" font-weight="${o.weight || 'bold'}"${o.italic ? ' font-style="italic"' : ''} font-size="${size}" fill="${fill}" text-anchor="${o.anchor || 'middle'}"${o.ls ? ` letter-spacing="${o.ls}"` : ''}${o.len ? ` textLength="${o.len}" lengthAdjust="spacingAndGlyphs"` : ''}${o.line ? ` stroke="${o.line}" stroke-width="${o.w || 8}" paint-order="stroke" stroke-linejoin="round"` : ''}>${s}</text>`;
  const edge = (d, fill, w = 12, stroke = K) => `<path data-edge="" d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const flip = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  let arcN = 0;
  const arc = (s, r, size, fill, o = {}) => { const id = 'r65a' + arcN++, cx = o.cx || 250, cy = o.cy || 250;
    const d = o.bottom ? `M${cx - r},${cy} A${r},${r} 0 0 0 ${cx + r},${cy}` : `M${cx - r},${cy} A${r},${r} 0 0 1 ${cx + r},${cy}`;
    return `<defs><path id="${id}" d="${d}"/></defs><text font-family="${o.font || SERIF_F}" font-weight="bold" font-size="${size}" fill="${fill}" letter-spacing="${o.ls || 4}" text-anchor="middle"><textPath href="#${id}" startOffset="50%">${s}</textPath></text>`; };
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const pts = (cx, cy, n, ro, ri, rot = -90) => Array.from({ length: n * 2 }, (_, i) => { const a = (rot + i * 180 / n) * Math.PI / 180, r = i % 2 ? ri : ro; return (cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1); }).join(' ');

  // ---------- Washington: the Jefferson Memorial and Lady Bird Johnson's cherry trees ----------
  out['washington_nationals_1965.png'] = { colors: ['#AB0003', '#11225B'], about: 'In 1965 Japan sent Washington 3,800 more Yoshino cherry trees, accepted by Lady Bird Johnson as part of her campaign to beautify the capital. The club\'s new crest is the Jefferson Memorial on the Tidal Basin, where the first trees of 1912 bloom every spring: blossoms reach across its colonnade, the three stars of the District flag sit in the pediment, and Nationals runs across the columns in red script with a tail.',
    svg: () => { const R = '#AB0003', N = '#11225B', M = '#F1ECE0', Md = '#C9BFA8', P = '#F6B3C8', Pd = '#E07A9A', Br = '#5A3A2A';
      const OUT = 'M30,474 H470 V448 H452 V426 H434 V266 H446 L366,222 V200 H356 C356,108 310,50 250,50 C190,50 144,108 144,200 H134 V222 L54,266 H66 V426 H48 V448 H30 Z';
      const ribs = [-80, -48, -16, 16, 48, 80].map(dx => `<path d="M${250 + dx * 1.3},200 C${250 + dx * 1.15},140 ${250 + dx * 0.6},76 250,54" fill="none" stroke="${Md}" stroke-width="4"/>`).join('');
      const dome = `<path d="M144,200 C144,108 190,50 250,50 C310,50 356,108 356,200 Z" fill="${M}"/>${ribs}<path d="M150,170 C200,160 300,160 350,170" fill="none" stroke="${Md}" stroke-width="4"/><path d="M134,200 H366 V222 H134 Z" fill="${M}" stroke="${N}" stroke-width="5"/>`;
      const ped = `<path d="M54,266 L250,158 L446,266 Z" fill="${M}" stroke="${N}" stroke-width="6" stroke-linejoin="round"/><path d="M92,256 L250,170 L408,256 Z" fill="${N}"/>` + [200, 250, 300].map(x => `<polygon points="${pts(x, 230, 5, 17, 7)}" fill="${R}" stroke="${W}" stroke-width="3" stroke-linejoin="round"/>`).join('');
      const cols = Array.from({ length: 8 }, (_, i) => { const x = 84 + i * 44.6; return `<rect x="${x}" y="300" width="22" height="126" fill="${M}"/><path d="M${x + 7},304 V422 M${x + 15},304 V422" stroke="${Md}" stroke-width="2.5"/><rect x="${x - 4}" y="296" width="30" height="8" fill="${M}" stroke="${N}" stroke-width="2"/>`; }).join('');
      const bloom = (x, y, r) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="${-r * 0.62}" rx="${r * 0.48}" ry="${r * 0.6}" fill="${P}" stroke="${Pd}" stroke-width="2" transform="rotate(${a})"/>`).join('')}<circle r="${r * 0.28}" fill="${Pd}"/></g>`;
      const branch = `<path d="M66,424 C84,390 96,360 122,336 C140,320 150,312 168,308 M106,356 C96,340 92,326 98,310 M132,330 C150,338 166,348 176,364" fill="none" stroke="${Br}" stroke-width="7" stroke-linecap="round"/>`
        + [[168, 308, 15], [98, 310, 14], [176, 364, 13], [122, 336, 12], [84, 392, 13], [148, 318, 10], [104, 340, 10], [154, 344, 11]].map(([x, y, r]) => bloom(x, y, r)).join('');
      const steps = `<path d="M48,426 H452 V448 H48 Z" fill="${M}" stroke="${N}" stroke-width="5"/><path d="M30,448 H470 V474 H30 Z" fill="${M}" stroke="${N}" stroke-width="5"/><path d="M56,437 H444" stroke="${Md}" stroke-width="3"/>`;
      return edge(OUT, M, 14) + clip('wa65', OUT, `<rect x="66" y="296" width="368" height="130" fill="${N}"/>${cols}${dome}${ped}<path d="M66,266 H434 V298 H66 Z" fill="${N}" stroke="${M}" stroke-width="3"/>${flip(branch)}${steps}`)
        + `<path data-edge="" d="${OUT}" fill="none" stroke="${K}" stroke-width="14" stroke-linejoin="round"/>`
        + tx('WASHINGTON', 250, 291, 22, W, { ls: 8, len: 270 })
        + `<path d="M96,408 C190,426 330,424 414,398 L410,414 C330,440 190,442 100,420 Z" fill="${R}" stroke="${W}" stroke-width="4" stroke-linejoin="round"/>`
        + tx('Nationals', 254, 392, 116, R, { font: SCRIPT, weight: 'normal', line: K, w: 22, len: 322 }) + tx('Nationals', 254, 392, 116, R, { font: SCRIPT, weight: 'normal', line: W, w: 8, len: 322 })
        + tx('EST. 1871', 250, 468, 18, N, { ls: 4, font: SANS_F }); } };

  // ---------- Seattle: Namu the killer whale, in the manner of Northwest Coast carving ----------
  out['seattle_mariners_1965.png'] = { colors: ['#0C2C56', '#005C5C'], about: 'In July 1965 a killer whale named Namu was towed four hundred miles down the coast to the Seattle waterfront, and the whole city came to see him, the first orca to share his water with a man. The club drew its new mark as an orca breaching from Puget Sound, drawn with the ovoid eye and flowing formlines of Northwest Coast carving, the art of the peoples who were on the Sound long before the city that bears Chief Seattle\'s name. Only the wordmark sits underneath, on the swell.',
    svg: () => { const N = '#0C2C56', T = '#005C5C', Tl = '#2FA6A0', C = '#EAF4F2', S = '#BFD3D6';
      const ovoid = (x, y, w, h, fill, stroke) => `<path d="M${x - w / 2},${y + h * 0.32} C${x - w / 2},${y - h / 2} ${x + w / 2},${y - h / 2} ${x + w / 2},${y + h * 0.32} C${x + w * 0.28},${y + h * 0.14} ${x - w * 0.28},${y + h * 0.14} ${x - w / 2},${y + h * 0.32} Z" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="4"` : ''}/>`;
      const uform = (x, y, w, h, fill) => `<path d="M${x - w / 2},${y - h / 2} C${x - w / 2},${y + h * 0.7} ${x + w / 2},${y + h * 0.7} ${x + w / 2},${y - h / 2} L${x + w * 0.3},${y - h / 2} C${x + w * 0.3},${y + h * 0.25} ${x - w * 0.3},${y + h * 0.25} ${x - w * 0.3},${y - h / 2} Z" fill="${fill}"/>`;
      const BODY = 'M444,224 C434,168 372,118 290,112 C220,106 160,140 118,196 L56,150 C54,184 66,208 88,222 C64,238 48,262 50,296 L122,238 C172,264 242,274 312,268 C372,264 424,252 444,224 Z';
      const FIN = 'M226,116 C230,70 244,38 262,16 C276,54 294,88 316,118 Z', PEC = 'M296,262 C292,302 276,330 250,346 C284,340 322,304 338,260 Z';
      const BASE = 'M40,366 C90,338 150,334 200,350 C230,360 270,360 300,350 C350,334 410,338 460,366 L446,436 C370,478 130,478 54,436 Z';
      const orca = edge(FIN, N, 11) + edge(PEC, N, 11) + edge(BODY, N, 12)
        + `<path d="M440,232 C410,254 350,264 300,264 C330,250 370,236 400,226 C416,222 432,224 440,232 Z" fill="${C}"/>`
        + `<path d="M330,128 C350,136 372,148 386,160 C370,166 346,160 330,150 Z" fill="${C}"/>`
        + `<path d="M232,118 C250,128 290,130 314,122 C300,142 252,146 232,118 Z" fill="${S}"/>`
        + ovoid(404, 186, 44, 32, Tl) + ovoid(404, 186, 26, 18, N) + `<circle cx="404" cy="184" r="5" fill="${C}"/>`
        
        + `<path d="M140,200 C190,150 250,132 300,132 C340,132 372,144 394,160" fill="none" stroke="${Tl}" stroke-width="7" stroke-linecap="round"/>` + `<path d="M300,246 C316,226 342,222 362,232 C344,234 330,242 322,256 Z" fill="${Tl}"/>` + `<path d="M128,206 C140,222 156,228 170,222 C162,216 156,208 156,198 Z M188,236 C210,250 238,254 262,250" fill="${Tl}" stroke="${Tl}" stroke-width="5" stroke-linecap="round"/>`
        + `<path d="M70,172 C86,196 100,210 112,220 M64,278 C84,254 100,242 114,232" stroke="${Tl}" stroke-width="6" fill="none" stroke-linecap="round"/>`
        + `<path d="M262,34 C264,64 272,90 290,112 M300,276 C298,296 290,314 276,328" stroke="${Tl}" stroke-width="6" fill="none" stroke-linecap="round"/>`
        + `<path d="M418,232 C426,236 434,236 440,230" stroke="${N}" stroke-width="4" fill="none"/>`;
      const spray = [[96, 330, 9], [120, 312, 7], [74, 312, 6], [398, 330, 9], [424, 310, 7], [376, 312, 6], [110, 290, 5], [430, 290, 5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C}" stroke="${K}" stroke-width="3"/>`).join('');
      const crest = (x, dir) => `<path d="M${x},${360} C${x + dir * 20},${340} ${x + dir * 50},${338} ${x + dir * 58},${356} C${x + dir * 44},${350} ${x + dir * 30},${354} ${x + dir * 26},${366}" fill="none" stroke="${C}" stroke-width="6" stroke-linecap="round"/>`;
      return `<g transform="rotate(-10 250 220) translate(0 4)">${orca}</g>` + spray + edge(BASE, T, 12)
        + clip('se65', BASE, `<path d="M40,388 C120,372 200,376 250,384 C300,376 380,372 460,388" fill="none" stroke="${Tl}" stroke-width="5"/>${crest(70, 1)}${crest(430, -1)}${crest(200, 1)}${crest(300, -1)}`)
        + tx('MARINERS', 250, 426, 50, C, { font: SANS_F, ls: 4, len: 300, line: N, w: 6 })
        + tx('SEATTLE · 1871', 250, 456, 19, '#9FE0DA', { font: SANS_F, ls: 5, len: 190 }); } };

  // ---------- Miami: a Biscayne Boulevard motel sign ----------
  out['miami_marlins_1965.png'] = { colors: ['#00A3E0', '#EF3340'], about: 'Miami Modern, the city\'s own space-age architecture, lined Biscayne Boulevard and Miami Beach with motels whose signs were half the building: boomerang boards, tall fins, starbursts and neon. The 1965 mark is one of those signs, the marlin leaping off the top of a neon script. In December 1965 the Freedom Flights began to carry Cubans to Miami twice a day, and the hanging plate greets them in Spanish.',
    svg: () => { const A = '#00A3E0', R = '#EF3340', N = '#0B2A4A', Y = '#FFD23F', P = '#F7A8B8', C = '#FFF6E6', Ad = '#007FB0';
      const PANEL = 'M50,222 C58,190 88,178 128,180 L418,162 C452,160 472,182 464,216 L442,330 C436,356 416,366 388,366 L88,362 C58,362 38,342 44,312 Z';
      const marlin = `<g transform="translate(232 196) rotate(32) scale(-0.82 0.82)">`
        + `<path d="M8,0 L-42,-48 L-22,0 L-42,48 Z" fill="${A}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`
        + `<path d="M70,-30 C84,-86 132,-100 176,-28 Z" fill="${N}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M96,-40 L104,-78 M122,-36 L128,-84 M148,-34 L150,-70" stroke="${A}" stroke-width="4"/>`
        + `<path d="M0,0 C30,-28 90,-40 150,-34 C182,-30 202,-20 214,-8 L312,-2 L214,5 C196,22 160,32 118,32 C70,32 30,22 0,0 Z" fill="${A}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`
        + `<path d="M20,6 C60,24 130,30 196,14 C170,26 130,32 100,30 C60,28 34,18 20,6 Z" fill="${C}"/>`
        + [60, 86, 112, 138].map(x => `<path d="M${x},-26 V10" stroke="#8FDcF5" stroke-width="5" stroke-linecap="round"/>`).join('')
        + `<path d="M138,16 L112,50 L156,22 Z" fill="${N}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><circle cx="194" cy="-10" r="6" fill="${K}"/><circle cx="196" cy="-12" r="2" fill="${W}"/></g>`;
      const sparkle = (x, y, r, f) => `<path d="M${x},${y - r} Q${x + r * 0.18},${y - r * 0.18} ${x + r},${y} Q${x + r * 0.18},${y + r * 0.18} ${x},${y + r} Q${x - r * 0.18},${y + r * 0.18} ${x - r},${y} Q${x - r * 0.18},${y - r * 0.18} ${x},${y - r} Z" fill="${f}"/>`;
      const fin = edge('M292,192 L324,64 H370 L394,190 Z', R, 11) + Array.from({ length: 8 }, (_, i) => `<circle cx="${347 + i * 0.6}" cy="${82 + i * 14}" r="5" fill="${Y}" stroke="${K}" stroke-width="2"/>`).join('') + `<path d="M318,88 L328,80 M376,88 L366,80" stroke="${C}" stroke-width="3"/>`;
      const burst = `<polygon data-edge="" points="${pts(347, 46, 10, 42, 16)}" fill="${Y}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><circle cx="347" cy="46" r="11" fill="${R}" stroke="${K}" stroke-width="4"/>`;
      const chains = [150, 350].map(x => `<path d="M${x},364 V384" stroke="${K}" stroke-width="5" stroke-dasharray="5 3"/>`).join('') + [196, 304].map(x => `<path d="M${x},420 V440" stroke="${K}" stroke-width="5" stroke-dasharray="5 3"/>`).join('');
      return chains + edge('M108,382 H392 C400,382 404,386 404,394 V412 C404,420 400,424 392,424 H108 C100,424 96,420 96,412 V394 C96,386 100,382 108,382 Z', P, 9)
        + tx('MIAMI · 1871', 250, 413, 27, N, { font: SANS_F, ls: 6, len: 230 })
        + edge('M170,438 H330 L342,458 L330,478 H170 L158,458 Z', R, 8) + tx('BIENVENIDOS', 250, 466, 19, C, { font: SANS_F, ls: 2, len: 150 })
        + fin + burst + marlin + edge(PANEL, A, 12)
        + clip('mi65', PANEL, `<path d="M40,330 H470 V380 H40 Z" fill="${Ad}"/>${[[96, 218, 12], [420, 206, 10], [404, 330, 9], [72, 336, 9]].map(([x, y, r]) => sparkle(x, y, r, C)).join('')}`)
        + `<path d="M64,226 C70,202 92,194 128,196 L416,178 C440,176 452,192 446,216 L428,324 C424,342 410,348 390,348 L90,346 C68,346 56,334 60,314 Z" fill="none" stroke="${C}" stroke-width="4" stroke-dasharray="2 9" stroke-linecap="round"/>`
        + tx('Marlins', 256, 318, 132, W, { font: SCRIPT, weight: 'normal', line: R, w: 16, len: 330 })
        + `<path d="M150,334 C230,340 330,336 404,318" fill="none" stroke="${R}" stroke-width="12" stroke-linecap="round"/><path d="M150,334 C230,340 330,336 404,318" fill="none" stroke="${W}" stroke-width="4" stroke-linecap="round"/>`; } };

  // ---------- Dublin: a football crest with the city's three burning castles ----------
  out['dublin_shamrocks_1965.png'] = { colors: ['#008249', '#E6E6E6'], about: 'By the 1960s the clubs of the League of Ireland wore badges drawn from the city arms over the hoops of their jerseys, and in 1965 the Shamrocks did the same. The chief carries the three castles of Dublin\'s arms, their towers on fire, a sign of the citizens\' zeal for the city, over green and white hoops, with the shamrock on its own roundel and the founding year split on either side.',
    svg: () => { const G = '#008249', Gd = '#005A33', Gy = '#E6E6E6', B = '#1E4E9A', O = '#F08A24', Rd = '#D2232A', Y = '#D9A93A';
      const SH = 'M70,100 C140,100 200,86 250,58 C300,86 360,100 430,100 V280 C430,376 350,440 250,476 C150,440 70,376 70,280 Z';
      const flame = (x, y) => `<path d="M${x},${y} C${x - 10},${y - 8} ${x - 8},${y - 18} ${x - 2},${y - 26} C${x - 1},${y - 18} ${x + 4},${y - 16} ${x + 4},${y - 22} C${x + 12},${y - 14} ${x + 10},${y - 4} ${x},${y} Z" fill="${Rd}" stroke="${K}" stroke-width="2.5"/><path d="M${x},${y - 2} C${x - 4},${y - 6} ${x - 3},${y - 11} ${x},${y - 15} C${x + 3},${y - 10} ${x + 5},${y - 6} ${x},${y - 2} Z" fill="${O}"/>`;
      const merl = (x0, x1, y) => { const n = Math.round((x1 - x0) / 8); return Array.from({ length: n }, (_, i) => i % 2 ? '' : `<rect x="${x0 + i * 8}" y="${y - 6}" width="8" height="7" fill="${Gy}" stroke="${K}" stroke-width="2"/>`).join(''); };
      const castle = (x, y) => `<path d="M${x - 32},${y} V${y - 32} H${x + 32} V${y} Z" fill="${Gy}" stroke="${K}" stroke-width="3"/>${merl(x - 32, x + 32, y - 32)}`
        + `<path d="M${x - 30},${y - 32} V${y - 52} H${x - 16} V${y - 32} Z M${x + 16},${y - 32} V${y - 52} H${x + 30} V${y - 32} Z M${x - 9},${y - 32} V${y - 62} H${x + 9} V${y - 32} Z" fill="${Gy}" stroke="${K}" stroke-width="3"/>`
        + flame(x - 23, y - 54) + flame(x + 23, y - 54) + flame(x, y - 64)
        + `<path d="M${x - 9},${y} V${y - 12} A9,9 0 0 1 ${x + 9},${y - 12} V${y} Z" fill="${K}"/><path d="M${x - 23},${y - 44} V${y - 38} M${x + 23},${y - 44} V${y - 38} M${x},${y - 52} V${y - 44}" stroke="${K}" stroke-width="3"/>`
        + `<path d="M${x - 32},${y - 16} H${x - 14} M${x + 14},${y - 16} H${x + 32}" stroke="#B9B9B9" stroke-width="2"/>`;
      const hoops = Array.from({ length: 9 }, (_, i) => `<rect x="0" y="${238 + i * 30}" width="500" height="30" fill="${i % 2 ? Gy : G}"/>`).join('');
      const leaf = rot => `<path d="M0,0 C-30,-12 -38,-48 -16,-56 C-6,-59 0,-52 0,-44 C0,-52 6,-59 16,-56 C38,-48 30,-12 0,0 Z" fill="${W}" stroke="${Gd}" stroke-width="3" transform="rotate(${rot})"/>`;
      const sham = `<g transform="translate(250 330) scale(0.78)"><path d="M0,0 C6,28 18,48 34,62" fill="none" stroke="${W}" stroke-width="12" stroke-linecap="round"/>${leaf(0)}${leaf(-108)}${leaf(108)}<path d="M0,-6 V-40 M-6,0 L-38,-10 M6,0 L38,-10" stroke="${Gd}" stroke-width="2.5"/></g>`;
      return `<path data-edge="" d="${SH}" fill="none" stroke="${K}" stroke-width="28" stroke-linejoin="round"/>`
        + clip('du65', SH, `${hoops}<rect x="0" y="0" width="500" height="196" fill="${B}"/><path d="M0,196 H500 V238 H0 Z" fill="${Gd}"/><path d="M0,196 H500 M0,238 H500" stroke="${Y}" stroke-width="6"/>${castle(150, 182)}${castle(250, 176)}${castle(350, 182)}`)
        + `<path d="${SH}" fill="none" stroke="${Y}" stroke-width="8" stroke-linejoin="round"/>`
        + tx('DUBLIN SHAMROCKS', 250, 227, 25, W, { ls: 3, len: 314 })
        + `<circle cx="250" cy="330" r="70" fill="${W}" stroke="${K}" stroke-width="6"/><circle cx="250" cy="330" r="58" fill="${G}" stroke="${Y}" stroke-width="5"/>${sham}`
        + tx('18', 136, 344, 44, Gd, { line: W, w: 9 }) + tx('71', 364, 344, 44, Gd, { line: W, w: 9 }); } };

  // ---------- Shanghai: an enamel badge of 1965, the red flag over the Huangpu ----------
  out['shanghai_dragons_1965.png'] = { colors: ['#BE1E2D', '#008CC1'], about: 'In the People\'s Republic a sports team\'s badge was an enamel pin: a red flag with a gold star, the name in the simplified characters of the 1964 list, so the club\'s dragon is now written 龙, and the city spelled in the pinyin adopted in 1958. Below it the dragon has become a dragon boat racing on the Huangpu, under the gilded spire and red star of the Sino-Soviet Friendship Building of 1955. Within a year the Cultural Revolution would turn on old symbols such as dragons.',
    svg: () => { const R = '#D21F26', Rd = '#9E1219', Y = '#F7C631', B = '#008CC1', Bd = '#005E86', L = '#7FC7E3', C = '#FFF6E0';
      const FLAG = 'M78,44 C170,20 250,80 340,56 C390,44 430,46 468,58 V292 C430,280 390,278 340,290 C250,314 170,254 78,280 Z';
      const PL = 'M110,262 H436 C448,262 456,270 456,282 V424 C456,452 436,474 408,474 H138 C110,474 90,452 90,424 V282 C90,270 98,262 110,262 Z';
      const hall = `<path d="M330,404 V380 H346 V366 H366 V352 H394 V366 H414 V380 H430 V404 Z" fill="${L}"/><path d="M372,352 V332 H388 V352 Z" fill="${L}"/><path d="M376,332 L380,306 L384,332 Z" fill="${Y}" stroke="${K}" stroke-width="2"/><polygon points="${pts(380, 302, 5, 9, 4)}" fill="${R}" stroke="${K}" stroke-width="1.5"/>`
        + `<path d="M120,404 V368 H140 V352 H156 V368 H176 V404 Z M190,404 V378 H222 V404 Z M236,404 V372 H262 V404 Z" fill="${L}"/><path d="M144,352 V330 H152 V352 Z" fill="${L}"/><circle cx="148" cy="360" r="5" fill="${Bd}"/>`;
      const waves = Array.from({ length: 4 }, (_, j) => Array.from({ length: 8 }, (_, i) => `<path d="M${84 + i * 48 + (j % 2) * 24},${436 + j * 12} q12,-8 24,0" fill="none" stroke="${L}" stroke-width="3"/>`).join('')).join('');
      const rowers = Array.from({ length: 7 }, (_, i) => { const x = 158 + i * 32; return `<path d="M${x + 6},${398} L${x - 14},${438}" stroke="${Y}" stroke-width="4" stroke-linecap="round"/><path d="M${x - 6},${414} V${400} C${x - 6},${392} ${x + 6},${392} ${x + 6},${400} V${414} Z" fill="${C}" stroke="${K}" stroke-width="2"/><circle cx="${x}" cy="${388}" r="6" fill="${K}"/>`; }).join('');
      const boat = rowers + `<path d="M120,412 C180,432 340,432 400,412 L408,424 C340,446 180,446 112,424 Z" fill="${R}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M124,422 C190,438 330,438 398,422" fill="none" stroke="${Y}" stroke-width="4"/>`
        + `<path d="M424,332 L404,306 L432,322 Z M436,326 L428,298 L446,320 Z" fill="${R}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M386,418 C398,392 402,368 408,350 C414,330 432,318 452,322 L474,330 L456,338 L470,350 L452,354 C442,356 434,368 430,416 Z" fill="${Y}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M404,380 C412,376 418,378 424,384 M400,396 C408,392 416,394 422,400" fill="none" stroke="${R}" stroke-width="3"/><circle cx="442" cy="334" r="5" fill="${W}" stroke="${K}" stroke-width="2.5"/><circle cx="443" cy="334" r="2.5" fill="${K}"/><path d="M454,352 C452,366 460,374 472,372" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`
        + `<path d="M118,418 C102,404 98,384 108,366 C110,386 120,398 132,408 Z" fill="${Y}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`
        + `<ellipse cx="380" cy="404" rx="12" ry="9" fill="${R}" stroke="${K}" stroke-width="3"/><path d="M366,392 L374,398" stroke="${K}" stroke-width="3"/>`;
      return edge(PL, B, 12) + clip('sh65', PL, `<rect width="500" height="500" fill="${Bd}"/>${hall}<path d="M90,404 H460 V480 H90 Z" fill="${B}"/>${waves}`) + `<path d="M106,276 H440 V424 C440,444 426,458 406,458 H140 C120,458 106,444 106,424 Z" fill="none" stroke="${Y}" stroke-width="4"/>`
        + boat
        + edge('M58,40 H78 V486 H58 Z', Y, 9) + edge('M68,6 L86,40 H50 Z', Y, 8)
        + edge(FLAG, R, 12) + clip('sh65f', FLAG, `<path d="M180,30 C200,120 190,220 200,320 L240,320 C226,220 238,120 222,30 Z" fill="${Rd}" opacity="0.5"/><path d="M360,30 C372,120 366,220 374,320 L404,320 C394,220 402,120 392,30 Z" fill="${Rd}" opacity="0.4"/>`)
        + `<polygon points="${pts(124, 112, 5, 36, 14)}" fill="${Y}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`
        + `<text x="304" y="176" font-family="${CJK}" font-weight="bold" font-size="88" fill="${Y}" text-anchor="middle" textLength="264" lengthAdjust="spacingAndGlyphs" stroke="${K}" stroke-width="6" paint-order="stroke" stroke-linejoin="round">上海龙</text>`
        + tx('SHANGHAI', 300, 228, 32, C, { font: SANS_F, ls: 8, len: 236 })
        + `<path d="M190,244 H410" stroke="${Y}" stroke-width="4"/>`; } };

  // ---------- Naples: Pulcinella and the mountain, on an Italian football roundel ----------
  out['naples_vesuvians_1965.png'] = { colors: ['#1E1E9E', '#F37A03'], about: 'Pulcinella, in his black half-mask and tall white hat, has been the voice of Naples on the stage of the commedia dell\'arte since the 1600s: hungry, cunning, and never beaten for long. In 1965 the club made him its own, grinning in front of Vesuvius on an Italian football roundel with the club\'s Italian name, Vesuviani, around the top, the year after the city\'s football club had taken a new name of its own.',
    svg: () => { const B = '#1E1E9E', O = '#F37A03', Sk = '#8FD0EE', Sea = '#2F6FBF', Vg = '#4A3F55', F = '#F2D2B0', C = '#FFF8EC', Gr = '#BDB6C8', Rm = '#A3192B';
      const IN = 'M90,250 A160,160 0 1 0 410,250 A160,160 0 1 0 90,250 Z';
      const vesuvio = `<path d="M240,346 L300,236 C306,226 314,224 320,230 L330,214 C336,206 350,206 356,214 L448,346 Z" fill="${Vg}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M334,216 C338,212 348,212 352,216 L346,236 L340,224 Z" fill="${O}"/><path d="M340,220 L334,262 L344,284 M350,222 L364,256" fill="none" stroke="${O}" stroke-width="5" stroke-linecap="round"/>`
        + [[350, 190, 16], [366, 166, 20], [390, 146, 24], [418, 132, 26]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C}" stroke="${Gr}" stroke-width="4"/>`).join('');
      const sea = `<path d="M90,340 H410 V420 H90 Z" fill="${Sea}"/>` + [356, 376, 396].map((y, i) => `<path d="M${270 + i * 10},${y} q14,-8 28,0 t28,0 t28,0 t28,0" fill="none" stroke="${C}" stroke-width="3"/>`).join('');
      const ruff = Array.from({ length: 9 }, (_, i) => `<circle cx="${140 + i * 16}" cy="364" r="13" fill="${C}" stroke="${K}" stroke-width="3"/>`).join('');
      const blouse = `<path d="M120,376 C150,362 260,362 290,376 L302,420 H108 Z" fill="${C}" stroke="${K}" stroke-width="4"/><circle cx="205" cy="396" r="5" fill="${K}"/>`;
      const face = `<ellipse cx="205" cy="292" rx="58" ry="64" fill="${F}" stroke="${K}" stroke-width="5"/><circle cx="168" cy="318" r="11" fill="#F0A090" opacity="0.7"/><circle cx="242" cy="318" r="11" fill="#F0A090" opacity="0.7"/>`
        + `<path d="M148,286 C144,248 172,232 205,232 C238,232 266,248 262,286 C250,296 234,292 222,286 L188,286 C176,292 160,296 148,286 Z" fill="${K}"/>`
        + `<path d="M168,248 C178,242 190,242 198,248 M212,248 C220,242 232,242 242,248" fill="none" stroke="#555" stroke-width="3"/>`
        + `<ellipse cx="182" cy="266" rx="10" ry="7" fill="${C}"/><ellipse cx="228" cy="266" rx="10" ry="7" fill="${C}"/><circle cx="184" cy="266" r="4" fill="${K}"/><circle cx="230" cy="266" r="4" fill="${K}"/>`
        + `<path d="M197,272 C190,300 194,322 214,330 C224,322 220,300 214,272 Z" fill="${K}"/>`
        + `<path d="M172,328 C186,350 226,352 240,328 C224,338 188,338 172,328 Z" fill="${Rm}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M182,334 H230" stroke="${C}" stroke-width="3"/>`;
      const hat = `<path d="M142,240 C154,190 182,140 214,104 C222,94 234,98 230,110 C226,150 244,194 268,240 C226,252 184,252 142,240 Z" fill="${C}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M176,232 C190,190 206,150 222,116" fill="none" stroke="${Gr}" stroke-width="4"/><path d="M146,232 C186,244 226,244 264,232" fill="none" stroke="${Gr}" stroke-width="4"/>`;
      return `<circle data-edge="" cx="250" cy="250" r="236" fill="${B}" stroke="${K}" stroke-width="12"/><circle cx="250" cy="250" r="222" fill="none" stroke="${O}" stroke-width="5"/>`
        + clip('na65', IN, `<rect width="500" height="500" fill="${Sk}"/>${vesuvio}${sea}${blouse}${ruff}${face}${hat}`)
        + `<circle cx="250" cy="250" r="164" fill="none" stroke="${O}" stroke-width="10"/><circle cx="250" cy="250" r="171" fill="none" stroke="${K}" stroke-width="4"/>`
        + arc('VESUVIANI', 186, 44, C, { ls: 10 }) + arc('NAPOLI · 1871', 210, 32, O, { bottom: true, ls: 6 })
        + [[38, 250], [462, 250]].map(([x, y]) => `<circle cx="${x < 250 ? 52 : 448}" cy="${y}" r="9" fill="${O}" stroke="${K}" stroke-width="3"/>`).join(''); } };

  return out;
};
