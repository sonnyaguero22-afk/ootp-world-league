// Expansion clubs from 1905 on: each joins in the crest era with a solid crest in a shape of its own city (logos/crests.js
// has the rules). make.js passes in its drawing helpers; `data-edge` marks the outline the renderer trims to.
module.exports = ({ ring, star, baseball, SERIF, SANS }) => {
  const K = '#111', W = '#fff';
  const t = (s, x, y, size, fill, len, o = {}) => `<text x="${x}" y="${y}" ${o.sans ? SANS : SERIF}${o.it ? ' font-style="italic"' : ''} font-size="${size}" fill="${fill}" text-anchor="middle"${len ? ` textLength="${len}" lengthAdjust="spacingAndGlyphs"` : ''}${o.line ? ` stroke="${o.line}" stroke-width="${o.w || 8}" paint-order="stroke"` : ''}>${s}</text>`;
  const arc = (s, d, size, fill, o = {}) => `<defs><path id="${o.id || 'arc'}" d="${d}"/></defs><text ${o.sans ? SANS : SERIF} font-size="${size}" fill="${fill}" text-anchor="middle" letter-spacing="${o.sp ?? 4}"><textPath href="#${o.id || 'arc'}" startOffset="50%">${s}</textPath></text>`;
  const crest = (P, inside, edge, line, w = 22) => `<defs><clipPath id="crest"><path d="${P}"/></clipPath></defs><g clip-path="url(#crest)">${inside}</g><path data-edge="" d="${P}" fill="none" stroke="${edge}" stroke-width="${w}" stroke-linejoin="round"/><path d="${P}" fill="none" stroke="${line}" stroke-width="${w * 0.36}" stroke-linejoin="round"/>`;
  const bg = f => `<rect width="500" height="500" fill="${f}"/>`;
  const band = (y, h, fill, line) => `<path d="M0,${y} H500 V${y + h} H0 Z" fill="${fill}"/><path d="M0,${y} H500 M0,${y + h} H500" stroke="${line}" stroke-width="5"/>`;
  const waves = (y, c, n = 2) => Array.from({ length: n }, (_, j) => `<path d="M${-20 + j * 20},${y + j * 18} ${Array.from({ length: 14 }, () => 'q20,-13 40,0').join(' ')}" fill="none" stroke="${c}" stroke-width="5"/>`).join('');
  const out = {};

  // ---------- 1905 ----------
  out['puebla_pericos.png'] = { colors: ['#0B7A3B', '#F4C20D'], about: 'Puebla has painted Talavera tiles since the 1500s and wears them on its house fronts. The crest is a tile cut in the old barbed shape, blue scrolls in its corners, with a green parrot, the perico, perched on the club\'s name.',
    svg: () => { const G = '#0B7A3B', D = '#075428', Y = '#F4C20D', B = '#1D4FA0', C = '#FBF3DF', P = 'M250,26 C296,26 314,54 314,78 H422 V186 C446,186 474,204 474,250 C474,296 446,314 422,314 V422 H314 C314,446 296,474 250,474 C204,474 186,446 186,422 H78 V314 C54,314 26,296 26,250 C26,204 54,186 78,186 V78 H186 C186,54 204,26 250,26 Z';
      const scroll = `<path d="M98,176 C98,120 130,98 176,98 M112,160 C130,160 140,148 132,136 C124,128 112,136 116,146 M160,112 C160,130 148,140 136,132" fill="none" stroke="${B}" stroke-width="8" stroke-linecap="round"/><circle cx="106" cy="106" r="9" fill="${Y}" stroke="${B}" stroke-width="4"/>`;
      return crest(P, `${bg(C)}${[[1, 1], [-1, 1]].map(([x, y]) => `<g transform="translate(${x < 0 ? 500 : 0} ${y < 0 ? 500 : 0}) scale(${x} ${y})">${scroll}</g>`).join('')}
        <path d="M290,250 C318,290 320,310 314,330 H262 V300 Z" fill="${D}" stroke="${K}" stroke-width="5"/>
        <path d="M214,96 C250,62 312,82 314,142 C316,190 338,226 326,284 L300,326 H232 C204,292 196,236 210,188 C214,172 210,158 206,146 Z" fill="${G}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
        <path d="M216,96 C232,80 254,76 270,82 C262,104 238,116 210,122 Z" fill="#D7263D" stroke="${K}" stroke-width="4"/>
        <path d="M212,112 C180,110 162,136 176,174 C186,160 200,160 214,158 Z" fill="${Y}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
        <circle cx="240" cy="134" r="12" fill="${W}" stroke="${K}" stroke-width="4"/><circle cx="238" cy="134" r="5" fill="${K}"/>
        <path d="M262,182 C316,196 334,244 314,316 C282,300 254,252 262,182 Z" fill="${D}" stroke="${K}" stroke-width="5"/><path d="M276,214 C300,228 312,258 308,292 M270,238 C284,252 294,272 296,296" fill="none" stroke="${Y}" stroke-width="7" stroke-linecap="round"/>
        ${band(314, 70, G, Y)}`, B, Y) + t('PERICOS', 250, 367, 50, W, 298) + t('PUEBLA', 250, 411, 24, B, 124) + t('1905', 250, 444, 20, B, 0, { sans: 1 }); } };

  out['valencia_ratpenats.png'] = { colors: ['#C8102E', '#F6B40E'], about: 'Valencia bears its arms on a lozenge, the red and gold bars of the old Crown of Aragon under a bat, the rat penat, said to have woken King James\'s camp in the siege of 1238. The crest keeps the lozenge and lets the bat spread its wings.',
    svg: () => { const R = '#C8102E', Y = '#F6B40E', N = '#1B1B2F', P = 'M250,14 L470,240 L250,486 L30,240 Z';
      return crest(P, `${bg(Y)}${[84, 168, 252, 336, 420].map(x => `<rect x="${x - 22}" y="290" width="42" height="220" fill="${R}"/>`).join('')}
        <path d="M250,92 L236,70 L230,104 C198,92 150,96 112,150 C136,146 152,158 156,182 C174,166 194,170 202,194 C214,182 228,190 234,212 L250,236 L266,212 C272,190 286,182 298,194 C306,170 326,166 344,182 C348,158 364,146 388,150 C350,96 302,92 270,104 L264,70 Z" fill="${N}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M230,104 C204,120 180,146 156,182 M228,116 C214,140 206,166 202,194 M270,104 C296,120 320,146 344,182 M272,116 C286,140 294,166 298,194" fill="none" stroke="#5B5B7A" stroke-width="4"/><circle cx="242" cy="112" r="4.5" fill="${Y}"/><circle cx="258" cy="112" r="4.5" fill="${Y}"/>
        ${band(236, 62, R, K)}<path d="M150,312 H350 L250,426 Z" fill="${Y}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`, N, Y)
        + t('RATPENATS', 250, 281, 42, W, 300) + t('VALENCIA', 250, 340, 24, N, 134) + t('1905', 250, 372, 22, R, 0, { sans: 1 }); } };

  // ---------- 1907 ----------
  out['buffalo_bisons.png'] = { colors: ['#1D4F91', '#F2A900'], about: 'Power from Niagara Falls lit Buffalo before almost any other city, and its 1901 exposition glowed with electric bulbs: the City of Light. The crest is a light bulb with a bison standing in its glow.',
    svg: () => { const B = '#1D4F91', Y = '#F2A900', S = '#B9C0C8', BR = '#5A3A22', P = 'M250,18 C372,18 446,106 446,206 C446,286 392,318 364,378 H136 C108,318 54,286 54,206 C54,106 128,18 250,18 Z';
      const base = `<path data-edge="" d="M146,384 H354 V402 H342 V420 H342 V440 H300 L284,470 H216 L200,440 H158 V420 H158 V402 H146 Z" fill="${S}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><path d="M158,404 H342 M158,422 H342" stroke="${K}" stroke-width="5"/>`;
      return base + crest(P, `${bg(B)}<circle cx="250" cy="196" r="176" fill="#2E6BB8"/><circle cx="250" cy="196" r="128" fill="#FFE08A"/>
        <path d="M134,206 C126,180 140,156 164,152 C176,122 214,112 244,124 C286,116 326,138 346,158 C366,172 368,206 362,236 L356,276 H334 L330,236 C304,244 276,244 256,236 L250,276 H226 L222,244 C212,262 196,272 180,262 C158,262 142,240 134,206 Z" fill="${BR}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
        <path d="M164,152 C176,122 214,112 244,124 C262,158 256,204 222,244 C212,262 196,272 180,262 C158,262 142,240 134,206 C126,180 140,156 164,152 Z" fill="#3B2415" stroke="${K}" stroke-width="5"/>
        <path d="M176,164 C160,160 152,146 158,130 C164,146 176,150 190,152 Z" fill="#F4EBDD" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><circle cx="168" cy="188" r="5" fill="${W}"/><path d="M362,186 C382,196 382,222 374,240" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round"/>
        ${band(280, 62, Y, K)}`, '#12305C', Y) + arc('BUFFALO', 'M112,146 A150,150 0 0 1 388,146', 38, W, { sp: 8 }) + t('BISONS', 250, 328, 50, '#12305C', 252) + t('1907', 250, 366, 19, W, 0, { sans: 1 }); } };

  out['hamburg_hanseatics.png'] = { colors: ['#C1121F', '#12263F'], about: 'Hamburg\'s arms are a white castle with three towers on red, the gate of a free city of the Hanseatic League. The crest is that castle in outline, and a Hanse cog, the ship that carried the League\'s trade, sails through its gate.',
    svg: () => { const R = '#C1121F', N = '#12263F', P = 'M58,472 V196 H44 V118 H80 V142 H102 V118 H144 V196 H178 V116 H162 V72 L250,16 L338,72 V116 H322 V196 H356 V118 H398 V142 H420 V118 H456 V196 H442 V472 Z';
      return crest(P, `${bg(R)}<path d="M112,480 V270 Q112,176 250,168 Q388,176 388,270 V480 Z" fill="#CFE3F2"/>${[92, 250, 408].map((x, i) => i === 1 ? `<path d="M236,120 V92 Q250,76 264,92 V120 Z" fill="${W}"/>` : `<path d="M${x - 11},186 V166 Q${x},152 ${x + 11},166 V186 Z" fill="${W}"/>`).join('')}
        <path d="M250,184 V290" stroke="${K}" stroke-width="8"/><path d="M180,204 H320 C330,232 330,250 320,276 H180 C190,250 190,232 180,204 Z" fill="${W}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>${[204, 250, 296].map(x => `<path d="M${x - 12},206 C${x - 6},232 ${x - 6},250 ${x - 12},274 H${x + 12} C${x + 18},250 ${x + 18},232 ${x + 12},206 Z" fill="${R}"/>`).join('')}
        <path d="M146,280 L168,284 H332 L354,280 L334,328 H166 Z" fill="#7A4B27" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M0,322 H500 V350 H0 Z" fill="#2F6DA8"/>${waves(326, W, 1)}
        <path d="M0,346 H500 V500 H0 Z" fill="${N}"/><path d="M0,346 H500" stroke="${W}" stroke-width="5"/>`, N, W)
        + t('HANSEATICS', 250, 396, 42, W, 340) + t('HAMBURG · 1907', 250, 436, 24, W, 250, { sans: 1 }); } };

  // ---------- 1909 ----------
  out['rochester_lilacs.png'] = { colors: ['#6B3FA0', '#2F7D4A'], about: 'Rochester is the Flower City, and the lilacs planted in Highland Park from 1892 draw crowds every May. The crest is a single four-petaled lilac blossom with a baseball at the top.',
    svg: () => { const V = '#6B3FA0', L = '#B99AE0', D = '#43246B', G = '#2F7D4A', P = 'M250,22 C338,22 366,84 344,156 C416,134 478,162 478,250 C478,338 416,366 344,344 C366,416 338,478 250,478 C162,478 134,416 156,344 C84,366 22,338 22,250 C22,162 84,134 156,156 C134,84 162,22 250,22 Z';
      const leaf = `<path d="M196,150 C150,150 120,176 112,206 C150,212 184,194 200,166 Z" fill="${G}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M190,160 C164,168 140,184 122,202" fill="none" stroke="${W}" stroke-width="3"/>`;
      return crest(P, `${bg(L)}${[[250, 120], [380, 250], [250, 380], [120, 250]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="78" fill="#CDB5EC"/>`).join('')}${leaf}<g transform="translate(500 0) scale(-1 1)">${leaf}</g>
        ${band(212, 80, V, W)}`, D, W) + baseball(250, 122, 66, K) + t('LILACS', 250, 273, 64, W, 350) + t('ROCHESTER', 250, 332, 30, D, 220) + t('1909', 250, 424, 30, D, 0, { sans: 1 }); } };

  out['st_petersburg_horsemen.png'] = { colors: ['#1E5F74', '#D4AF37'], about: 'The Bronze Horseman, Peter the Great on a rearing horse above the Neva, has watched over St. Petersburg since 1782. He rides here inside a jeweled egg, like the ones Fabergé\'s workshop made in the city for the tsars.',
    svg: () => { const T = '#1E5F74', G = '#D4AF37', D = '#0E3543', P = 'M250,14 C356,14 440,172 440,296 C440,414 356,486 250,486 C144,486 60,414 60,296 C60,172 144,14 250,14 Z';
      const gems = y => Array.from({ length: 13 }, (_, i) => `<path d="M${10 + i * 40},${y} l14,-13 l14,13 l-14,13 Z" fill="${i % 2 ? W : G}"/>`).join('');
      return crest(P, `${bg(T)}<path d="M0,0 H500 V92 H0 Z" fill="${D}"/>${gems(76)}<path d="M0,56 H500 M0,96 H500" stroke="${G}" stroke-width="4"/><circle cx="250" cy="216" r="112" fill="#2E7F98"/>
        <path d="M150,330 L196,296 C230,284 300,286 344,296 L372,330 Z" fill="#8B8F94" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M300,300 L292,272 C302,256 298,244 284,236 C264,240 246,234 234,220 L204,238 L182,226 L188,216 L204,222 L224,200 L196,198 L178,178 L188,172 L204,186 L230,184 C230,168 222,156 212,150 L194,158 L184,146 L204,122 L212,106 L224,120 C248,126 264,146 270,170 C296,174 322,194 330,222 C350,228 356,252 348,290 C340,268 336,258 326,252 C324,266 328,276 320,288 L324,300 Z" fill="${G}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M252,178 C248,150 254,132 266,126 L222,104 L216,94 L228,92 L276,112 C298,118 304,140 298,164 L292,186 L284,214 L270,214 L272,188 Z" fill="#F0D778" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><circle cx="276" cy="104" r="12" fill="#F0D778" stroke="${K}" stroke-width="4"/>
        ${band(326, 62, D, G)}`, D, G) + t('HORSEMEN', 250, 373, 44, G, 312) + t('ST. PETERSBURG', 250, 414, 24, W, 236) + t('1909', 250, 446, 20, G, 0, { sans: 1 }); } };

  // ---------- 1910 ----------
  out['memphis_chicks.png'] = { colors: ['#14295C', '#F7C52B'], about: 'W. C. Handy wrote his first Memphis blues on Beale Street around 1909, so the crest is a guitar pick. A chick hatches out of a baseball under the club\'s name.',
    svg: () => { const N = '#14295C', Y = '#F7C52B', O = '#E8762D', P = 'M250,484 C182,484 34,206 34,116 C34,38 140,20 250,20 C360,20 466,38 466,116 C466,206 318,484 250,484 Z';
      const zig = 'M176,300 L194,280 L212,300 L231,278 L250,300 L269,278 L288,300 L306,280 L324,300';
      return crest(P, `${bg(N)}<circle cx="250" cy="280" r="116" fill="#24479A"/>`, '#0A1738', Y)
        + `<path d="M204,256 C186,262 176,276 178,292 L206,290 Z M296,256 C314,262 324,276 322,292 L294,290 Z" fill="${Y}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M250,192 C248,176 238,170 232,172 C238,178 240,184 242,194 M250,192 C254,174 264,170 270,174 C262,180 260,186 258,194" fill="${Y}" stroke="${K}" stroke-width="4"/><circle cx="250" cy="246" r="56" fill="${Y}" stroke="${K}" stroke-width="6"/><circle cx="230" cy="236" r="8" fill="${K}"/><circle cx="270" cy="236" r="8" fill="${K}"/><circle cx="232" cy="233" r="2.6" fill="${W}"/><circle cx="272" cy="233" r="2.6" fill="${W}"/><path d="M236,250 L250,242 L264,250 L250,264 Z" fill="${O}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
        <path d="${zig} C330,352 296,380 250,380 C204,380 170,352 176,300 Z" fill="${W}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M196,308 C214,328 216,350 206,364 M304,308 C286,328 284,350 294,364" fill="none" stroke="#C8102E" stroke-width="4"/><path d="M200,314 l12,-6 M208,328 l13,-3 M210,344 l13,2 M300,314 l-12,-6 M292,328 l-13,-3 M290,344 l-13,2" stroke="#C8102E" stroke-width="4"/>`
        + t('MEMPHIS', 250, 76, 28, W, 190, { sans: 1 }) + t('CHICKS', 250, 152, 78, Y, 340, { line: '#0A1738', w: 12 }) + t('1910', 250, 424, 24, Y, 0, { sans: 1 }); } };

  out['adelaide_magpies.png'] = { colors: ['#111111', '#1FA6A0'], about: 'South Australia\'s state badge is a piping shrike, a magpie with its wings out, and the opals of its desert fields are cut and sold in Adelaide. The crest is a cut opal with a magpie on the club\'s name.',
    svg: () => { const T = '#1FA6A0', P = 'M250,12 C424,104 480,186 480,250 C480,314 424,396 250,488 C76,396 20,314 20,250 C20,186 76,104 250,12 Z';
      const flecks = [[120, 180, '#7FE0C8'], [160, 120, '#F3A6C0'], [370, 130, '#8FC7FF'], [400, 210, '#F7D774'], [110, 250, '#8FC7FF'], [330, 90, '#7FE0C8'], [200, 80, '#F7D774'], [420, 262, '#F3A6C0'], [70, 222, '#F7D774']].map(([x, y, c], i) => `<path d="M${x},${y} l26,-14 l20,16 l-16,24 l-26,-4 Z" fill="${c}" opacity="0.75" transform="rotate(${i * 37} ${x + 12} ${y + 8})"/>`).join('');
      return crest(P, `${bg(T)}${flecks}
        <path d="M246,262 V302 M278,262 V302" stroke="${K}" stroke-width="9" stroke-linecap="round"/><path d="M330,214 L404,282 L376,290 L306,252 Z" fill="${K}" stroke="${W}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M196,122 C212,90 262,88 278,124 C318,146 346,186 342,230 C330,272 270,286 236,264 C204,240 194,200 206,168 Z" fill="${K}" stroke="${W}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M196,124 L146,142 L202,152 Z" fill="#C9CED3" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M262,112 C290,132 300,152 292,172 C276,168 258,150 250,124 Z" fill="${W}"/><path d="M272,186 C306,190 326,212 326,238 C298,240 272,220 272,186 Z" fill="${W}"/><circle cx="220" cy="126" r="8" fill="#C9502B"/><circle cx="220" cy="126" r="3.5" fill="${K}"/>
        ${band(298, 66, K, W)}`, K, W) + t('MAGPIES', 250, 349, 54, W, 312) + t('ADELAIDE', 250, 396, 27, K, 168, { sans: 1 }) + t('1910', 250, 428, 22, K, 0, { sans: 1 }); } };

  // ---------- 1912 ----------
  out['montevideo_charruas.png'] = { colors: ['#6CB4E4', '#0B2A5B'], about: 'The crest is the Sun of May from Uruguay\'s flag. Inside it stands the Cerro, the hill across the bay that gave Montevideo its name, with the old fortress and its lighthouse on top.',
    svg: () => { const C = '#6CB4E4', N = '#0B2A5B', Y = '#F6C344', pts = Array.from({ length: 32 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 16, r = i % 2 ? 196 : 242; return `${(250 + r * Math.cos(a)).toFixed(1)},${(250 + r * Math.sin(a)).toFixed(1)}`; });
      return `<path data-edge="" d="M${pts.join(' L')} Z" fill="${Y}" stroke="${N}" stroke-width="10" stroke-linejoin="round"/>
        <defs><clipPath id="sun"><circle cx="250" cy="250" r="178"/></clipPath></defs><g clip-path="url(#sun)">${bg(C)}
        <path d="M96,300 C150,276 186,210 222,200 H278 C314,210 350,276 404,300 Z" fill="#3F8F5A" stroke="${N}" stroke-width="5"/><path d="M196,206 V180 H210 V188 H226 V180 H242 V188 H258 V180 H274 V188 H290 V180 H304 V206 Z" fill="#EADFC8" stroke="${N}" stroke-width="5" stroke-linejoin="round"/><path d="M238,180 V142 H262 V180 Z" fill="${W}" stroke="${N}" stroke-width="5"/><path d="M234,142 L250,126 L266,142 Z" fill="#C8102E" stroke="${N}" stroke-width="4" stroke-linejoin="round"/>
        ${band(278, 64, N, Y)}<path d="M0,344 H500 V500 H0 Z" fill="#2F7FC1"/>${waves(404, W, 2)}</g><circle cx="250" cy="250" r="178" fill="none" stroke="${N}" stroke-width="12"/>`
        + arc('MONTEVIDEO', 'M112,250 A138,138 0 0 1 388,250', 33, N, { sp: 5 }) + t('CHARRÚAS', 250, 327, 46, W, 300) + t('1912', 250, 378, 26, W, 0, { sans: 1 }); } };

  out['dakar_baobabs.png'] = { colors: ['#12813F', '#F2B705'], about: 'The baobab is the tree of Senegal, and village elders meet in its shade. It stands against the sunset inside a ring painted like the hulls of the fishing pirogues drawn up on Dakar\'s beaches.',
    svg: () => { const G = '#12813F', Y = '#F2B705', R = '#D7263D', B = '#1E4FA3', BR = '#5A3A22';
      const pt = (a, r) => `${(250 + r * Math.cos(a)).toFixed(1)},${(250 + r * Math.sin(a)).toFixed(1)}`, n = 24, da = 2 * Math.PI / n;
      const scallop = 'M' + pt(0, 226) + Array.from({ length: n }, (_, i) => ` A30,30 0 0 1 ${pt((i + 1) * da, 226)}`).join('') + ' Z';
      const ringArt = Array.from({ length: n }, (_, i) => { const a = i * da; return `<path d="M${pt(a, 180)} L${pt(a + da / 2, 224)} L${pt(a + da, 180)} Z" fill="${[G, R, B][i % 3]}"/><circle cx="${pt(a, 212).split(',')[0]}" cy="${pt(a, 212).split(',')[1]}" r="6" fill="${[R, B, G][i % 3]}"/>`; }).join('');
      const tree = `<path d="M214,352 C226,300 222,264 214,236 C196,222 176,218 152,220 C172,208 192,206 210,212 C200,190 186,178 168,170 C192,168 212,180 226,202 C228,178 222,160 212,144 C232,152 244,172 246,196 H256 C258,170 270,150 290,142 C280,160 274,180 276,202 C290,180 310,168 334,170 C316,178 302,192 292,212 C310,206 330,208 350,220 C326,218 304,224 288,238 C280,264 276,300 288,352 Z" fill="${BR}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>${[[150, 214, 24], [168, 164, 22], [210, 138, 24], [290, 136, 24], [334, 164, 22], [352, 214, 24], [250, 128, 20]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r + 8}" ry="${r * 0.66}" fill="${G}" stroke="${K}" stroke-width="4"/>`).join('')}`;
      return `<path data-edge="" d="${scallop}" fill="${Y}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>${ringArt}<defs><clipPath id="dk"><circle cx="250" cy="250" r="176"/></clipPath></defs><g clip-path="url(#dk)">${bg('#F58A3C')}<circle cx="250" cy="262" r="104" fill="#FFD45E"/>${tree}<path d="M0,346 H500 V500 H0 Z" fill="#C46A2C"/></g><circle cx="250" cy="250" r="176" fill="none" stroke="${K}" stroke-width="7"/>
        <path data-edge="" d="M40,342 L96,322 V398 L40,418 L62,380 Z M460,342 L404,322 V398 L460,418 L438,380 Z" fill="#0B5A2B" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M84,322 Q250,352 416,322 V396 Q250,426 84,396 Z" fill="${G}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`
        + t('BAOBABS', 250, 391, 50, W, 284) + `<rect x="184" y="64" width="132" height="34" rx="8" fill="${W}" stroke="${K}" stroke-width="5"/>` + t('DAKAR', 250, 90, 24, G, 104) + `<rect x="212" y="418" width="76" height="28" rx="7" fill="${W}" stroke="${K}" stroke-width="4"/>` + t('1912', 250, 440, 20, K, 0, { sans: 1 }); } };

  // ---------- 1913 ----------
  out['winnipeg_grain_kings.png'] = { colors: ['#1B3F8B', '#E0A526'], about: 'In the 1910s the prairie wheat crop was sold through Winnipeg\'s Grain Exchange, one of the greatest wheat markets in the world. The crest is a grain elevator, the skyscraper of the prairies, with a crowned sheaf of wheat on its wall.',
    svg: () => { const B = '#1B3F8B', Y = '#E0A526', D = '#0E2552', L = '#F6DE9A', P = 'M250,14 L340,80 V142 H362 L440,208 V476 H60 V208 L138,142 H160 V80 Z';
      const ear = (x, r) => `<g transform="translate(250 306) rotate(${r})"><path d="M0,20 V-74" stroke="${Y}" stroke-width="6"/>${[0, 1, 2, 3, 4].map(i => `<ellipse cx="-9" cy="${-52 - i * 17}" rx="7" ry="13" fill="${L}" stroke="${K}" stroke-width="3" transform="rotate(-24 -9 ${-52 - i * 17})"/><ellipse cx="9" cy="${-52 - i * 17}" rx="7" ry="13" fill="${L}" stroke="${K}" stroke-width="3" transform="rotate(24 9 ${-52 - i * 17})"/>`).join('')}<ellipse cx="0" cy="-138" rx="7" ry="14" fill="${L}" stroke="${K}" stroke-width="3"/></g>`;
      return crest(P, `${bg(B)}${Array.from({ length: 16 }, (_, i) => `<path d="M0,${30 + i * 20} H500" stroke="#2A56B0" stroke-width="3"/>`).join('')}${ear(0, -44)}${ear(0, 44)}${ear(0, -22)}${ear(0, 22)}${ear(0, 0)}
        <path d="M214,322 C232,306 268,306 286,322 L296,346 H204 Z" fill="${Y}" stroke="${K}" stroke-width="5"/><path d="M212,302 H288 V318 H212 Z" fill="#C8102E" stroke="${K}" stroke-width="4"/>
        <path d="M0,340 H500 V500 H0 Z" fill="${Y}"/><path d="M0,340 H500" stroke="${D}" stroke-width="6"/>`, D, Y)
        + `<path d="M198,136 L188,82 L220,106 L250,66 L280,106 L312,82 L302,136 Z" fill="${Y}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M198,124 H302" stroke="${K}" stroke-width="4"/>${[220, 250, 280].map(x => `<circle cx="${x}" cy="114" r="5" fill="#C8102E"/>`).join('')}`
        + t('GRAIN KINGS', 250, 394, 44, D, 334) + t('WINNIPEG · 1913', 250, 436, 25, D, 262, { sans: 1 }); } };

  out['edinburgh_unicorns.png'] = { colors: ['#5B1A3A', '#B9C0C8'], about: 'The unicorn is Scotland\'s royal beast, and one stands on top of Edinburgh\'s Mercat Cross. Its head fills a targe, the studded round shield of the Highland clans, above the castle on its rock.',
    svg: () => { const M = '#5B1A3A', S = '#B9C0C8', D = '#34101F';
      const studs = Array.from({ length: 28 }, (_, i) => { const a = i * Math.PI / 14; return `<circle cx="${(250 + 212 * Math.cos(a)).toFixed(1)}" cy="${(250 + 212 * Math.sin(a)).toFixed(1)}" r="9" fill="${S}" stroke="${K}" stroke-width="3"/>`; }).join('');
      return `<circle data-edge="" cx="250" cy="250" r="236" fill="#7A4B27" stroke="${K}" stroke-width="8"/>${studs}<defs><clipPath id="tg"><circle cx="250" cy="250" r="186"/></clipPath></defs><g clip-path="url(#tg)">${bg(M)}
        <path d="M60,330 L96,286 L112,262 V236 H126 V246 H140 V236 H154 V226 H170 V250 L188,262 L214,330 Z" fill="#7E3C5A"/>
        <path d="M336,330 C352,262 344,196 306,160 L312,122 L284,144 C252,144 228,168 212,206 L172,250 C164,272 182,290 202,282 L238,264 C252,272 256,296 242,330 Z" fill="${W}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
        <path d="M272,146 L214,44 L250,156 Z" fill="#E9C25A" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M234,82 L228,86 M244,102 L236,108 M256,122 L244,130" stroke="${K}" stroke-width="4"/>
        <path d="M306,160 C350,176 368,222 360,262 C372,286 368,312 360,330 H330 C346,292 344,262 330,244 C338,214 326,184 300,172 Z" fill="${S}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M336,196 C348,222 348,246 342,262 M350,274 C354,294 352,312 346,328" fill="none" stroke="${K}" stroke-width="3"/>
        <circle cx="248" cy="196" r="8" fill="${K}"/><circle cx="188" cy="258" r="4.5" fill="${K}"/><path d="M238,264 C250,246 254,232 252,222" fill="none" stroke="${K}" stroke-width="4"/>
        ${band(322, 60, D, S)}</g><circle cx="250" cy="250" r="186" fill="none" stroke="${K}" stroke-width="7"/>`
        + t('UNICORNS', 250, 366, 42, W, 272) + t('EDINBURGH', 250, 404, 20, S, 138, { sans: 1 }) + t('1913', 250, 427, 16, S, 0, { sans: 1 }); } };
  return out;
};
