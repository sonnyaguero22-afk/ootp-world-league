// World Baseball Classic country crests (CLASSIC.md): wbc_<abbr>_<first year used>.png, built from the country's flag
// of the time in its region's style. make.js passes in its drawing helpers and adds these to LOGOS.
module.exports = ({ ring, star, baseball, seams, gulfBadge, afroBadge, annulus, SERIF, SANS, SHIELD }) => {
  const K = '#111', W = '#fff';
  const CJK = 'font-family="WenQuanYi Zen Hei, Malgun Gothic, Microsoft YaHei, Yu Gothic, sans-serif" font-weight="bold"';
  const nStar = (cx, cy, r, n, inner, fill, extra = '') => {
    const p = []; for (let i = 0; i < 2 * n; i++) { const a = -Math.PI / 2 + i * Math.PI / n, q = i % 2 ? r * inner : r; p.push(`${(cx + q * Math.cos(a)).toFixed(1)},${(cy + q * Math.sin(a)).toFixed(1)}`); }
    return `<polygon points="${p.join(' ')}" fill="${fill}" ${extra}/>`;
  };
  const mirror = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;

  // Straight name plate across a crest.
  const plate = (y, h, fill, edge, text, tf, size, x, w, sp = 0, fit = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${fill}" stroke="${K}" stroke-width="7"/><rect x="${x + 8}" y="${y + 8}" width="${w - 16}" height="${h - 16}" rx="4" fill="none" stroke="${edge}" stroke-width="3"/><text x="${250 + sp / 2}" y="${(y + h / 2 + size * 0.365).toFixed(1)}" ${SERIF} font-size="${size}" fill="${tf}" text-anchor="middle" letter-spacing="${sp}"${fit ? ` textLength="${fit}" lengthAdjust="spacingAndGlyphs"` : ''}>${text}</text>`;
  // Union Jack in a box.
  const jack = (id, x, y, w, h) => `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#012169"/><path d="M${x},${y} l${w},${h} M${x + w},${y} l${-w},${h}" stroke="#fff" stroke-width="${h * 0.2}"/><path d="M${x},${y} l${w},${h} M${x + w},${y} l${-w},${h}" stroke="#C8102E" stroke-width="${h * 0.07}"/><path d="M${x + w / 2},${y} v${h} M${x},${y + h / 2} h${w}" stroke="#fff" stroke-width="${h * 0.32}"/><path d="M${x + w / 2},${y} v${h} M${x},${y + h / 2} h${w}" stroke="#C8102E" stroke-width="${h * 0.19}"/></g>`;
  // Arched royal crown standing on (x, y).
  const crown = (x, y, s, gold, cap) => { const arch = 'M-40,-14 C-64,-52 -26,-62 -12,-46 Q0,-30 -8,-14 M40,-14 C64,-52 26,-62 12,-46 Q0,-30 8,-14'; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40,-14 C-64,-52 -26,-62 -12,-46 Q0,-60 12,-46 C26,-62 64,-52 40,-14 Z" fill="${cap}" stroke="${K}" stroke-width="3"/><path d="${arch}" fill="none" stroke="${K}" stroke-width="10"/><path d="${arch}" fill="none" stroke="${gold}" stroke-width="6"/><rect x="-44" y="-18" width="88" height="17" rx="4" fill="${gold}" stroke="${K}" stroke-width="3"/>${[-26, 0, 26].map(d => `<circle cx="${d}" cy="-9.5" r="3.6" fill="${cap}"/>`).join('')}<path d="M0,-74 v22 M-8,-66 h16" stroke="${K}" stroke-width="9"/><path d="M0,-72 v19 M-6,-66 h12" stroke="${gold}" stroke-width="4"/></g>`; };
  // Maple leaf centered on (x, y), 200 tall at scale 1.
  const leaf = (x, y, s, fill) => { const h = [[0, -100], [19, -64], [40, -75], [30, -21], [56, -50], [62, -35], [95, -41], [84, -8], [98, 0], [52, 38], [57, 55], [5, 47], [7, 100]]; return `<polygon points="${[...h, ...h.slice(1).reverse().map(([a, b]) => [-a, b])].map(([a, b]) => `${(x + a * s).toFixed(1)},${(y + b * s).toFixed(1)}`).join(' ')}" fill="${fill}" stroke="${fill}" stroke-width="5" stroke-linejoin="round"/>`; };
  // Heraldic lion rampant facing left, in a box about 100 by 124 at scale 1.
  const lion = (x, y, s, fill, eye, { outline, crown: cr, twoTails } = {}) => {
    const limbs = [['M46,44 Q50,64 62,86', 29], ['M42,50 L24,50 L10,40', 10], ['M48,62 L28,70 L12,66', 10], ['M58,84 L40,92 L42,108 L27,113', 12], ['M66,86 L80,98 L72,114 L57,118', 12], ['M66,92 C98,96 94,64 84,52 C76,40 86,26 97,30', 6]];
    if (twoTails) limbs.push(['M84,78 C108,74 110,54 102,46', 6]);
    const claws = 'M10,40 l-7,-5 M10,40 l-9,1 M12,66 l-8,-4 M12,66 l-9,3 M27,113 l-8,-2 M27,113 l-7,4 M57,118 l-8,-2 M57,118 l-7,4';
    const mane = nStar(42, 27, 23, 11, 0.76, 'F'), snout = '<path d="M34,14 L15,21 L13,27 L23,30 L15,37 L36,42 Z" fill="F" stroke="F" stroke-width="3" stroke-linejoin="round"/>';
    const draw = (c, g) => limbs.map(([d, w]) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w + g}" stroke-linecap="round" stroke-linejoin="round"/>`).join('') + `<path d="${claws}" stroke="${c}" stroke-width="${3 + g}" stroke-linecap="round"/><g stroke="${c}" stroke-width="${g}" stroke-linejoin="round">${mane.replace(/"F"/g, `"${c}"`)}${snout.replace(/"F"/g, `"${c}"`).replace('stroke-width="3"', `stroke-width="${3 + g}"`)}<ellipse cx="98" cy="29" rx="7" ry="5" fill="${c}"/>${twoTails ? `<ellipse cx="101" cy="45" rx="6" ry="5" fill="${c}"/>` : ''}</g>`;
    return `<g transform="translate(${x} ${y}) scale(${s})">${outline ? draw(outline, 6) : ''}${draw(fill, 0)}<circle cx="29" cy="22" r="2.6" fill="${outline ? eye : '#fff'}"/>${cr ? `<path d="M30,9 L25,-7 L35,0 L42,-11 L49,0 L59,-7 L54,9 Z" fill="${cr}" stroke="${outline}" stroke-width="2.5" stroke-linejoin="round"/>` : ''}</g>`;
  };

  return {
    'wbc_usa_1904.png': { colors: ['#B22234', '#22335F'], about: 'The flag of 1904 cut to the shape of home plate: 45 stars, the number from Utah\'s statehood in 1896 until Oklahoma\'s star was added in 1908, over thirteen stripes, with a script wordmark across it.',
      svg: () => { const R = '#B22234', N = '#22335F', plate = 'M60,50 H440 V290 L250,462 L60,290 Z';
        let s = ''; for (let r = 0; r < 6; r++) { const n = r % 2 ? 7 : 8; for (let i = 0; i < n; i++) s += star(250 + (i - (n - 1) / 2) * 44, 76 + r * 23, 10, W); }
        return `<path d="${plate}" fill="${N}" stroke="${N}" stroke-width="30" stroke-linejoin="round"/><path d="${plate}" fill="${W}" stroke="${W}" stroke-width="12" stroke-linejoin="round"/>
        <clipPath id="wus"><path d="${plate}"/></clipPath><g clip-path="url(#wus)"><rect x="60" y="50" width="380" height="162" fill="${N}"/>
        ${Array.from({ length: 13 }, (_, i) => `<rect x="${(60 + i * 380 / 13).toFixed(1)}" y="212" width="${(380 / 13 + 0.3).toFixed(1)}" height="260" fill="${i % 2 ? W : R}"/>`).join('')}</g>${s}
        <path d="M34,330 Q260,352 466,318" fill="none" stroke="${W}" stroke-width="24" stroke-linecap="round"/><path d="M34,330 Q260,352 466,318" fill="none" stroke="${N}" stroke-width="12" stroke-linecap="round"/>
        ${[[W, 26], [N, 13]].map(([c, w]) => `<text x="250" y="300" font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold" font-size="76" fill="${W}" text-anchor="middle" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" paint-order="stroke" textLength="450" lengthAdjust="spacingAndGlyphs">United States</text>`).join('')}`; } },

    'wbc_cub_1904.png': { colors: ['#002A8F', '#CF142B'], about: 'The Lone Star flag, raised over the new Republic of Cuba in May 1902, turned on its side to fill a winter-league shield: three blue stripes, two white, and the white star on its red triangle, above crossed bats.',
      svg: () => { const B = '#002A8F', R = '#CF142B', Y = '#E3B23C', sh = 'M84,60 H416 V262 C416,364 340,424 250,462 C160,424 84,364 84,262 Z';
        const bat = `<path d="M96,440 L106,452 L390,176 Q410,150 392,134 Q374,122 352,144 Z" fill="#C98F4E" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
        return `<g transform="translate(0 44) translate(250 250) scale(1.28 1) translate(-250 -250)">${mirror(bat)}</g>
        <path d="${sh}" fill="${Y}" stroke="${Y}" stroke-width="26" stroke-linejoin="round"/><path d="${sh}" fill="${W}" stroke="${K}" stroke-width="5"/>
        <clipPath id="wcu"><path d="${sh}"/></clipPath><g clip-path="url(#wcu)">${[0, 2, 4].map(i => `<rect x="${84 + i * 66.4}" y="50" width="66.4" height="420" fill="${B}"/>`).join('')}
        <path d="M84,60 H416 L250,318 Z" fill="${R}"/></g>${star(250, 146, 66, W)}
        <rect x="62" y="300" width="376" height="92" rx="12" fill="${W}" stroke="${K}" stroke-width="6"/><rect x="72" y="310" width="356" height="72" rx="7" fill="none" stroke="${R}" stroke-width="5"/>
        <text x="256" y="370" ${SERIF} font-size="68" fill="${B}" text-anchor="middle" letter-spacing="14">CUBA</text>`; } },

    'wbc_mex_1904.png': { colors: ['#006847', '#CE1126'], about: 'The tricolor of the Porfirio Díaz years. The eagle faces front with its wings spread, as it did on the flag from the 1890s until 1916, when it was turned to profile; it stands on the cactus of Tenochtitlan with the snake in its beak.',
      svg: () => { const G = '#006847', R = '#CE1126', B = '#7A4A22', D = '#4B2C12', Y = '#E3B23C';
        const wing = `<path d="M240,196 C218,158 178,128 112,108 Q112,134 126,150 L106,152 Q114,176 136,184 L118,192 Q132,214 154,216 L140,228 Q158,244 180,240 L172,254 Q196,264 240,252 Z" fill="${B}" stroke="${D}" stroke-width="5" stroke-linejoin="round"/><path d="M232,206 Q196,166 142,140 M232,222 Q196,196 150,178 M232,238 Q204,224 170,212" fill="none" stroke="${Y}" stroke-width="4" stroke-linecap="round"/>`;
        const pad = (x, y, rx, ry, a) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${a} ${x} ${y})" fill="#2E8B57" stroke="#0F3D26" stroke-width="5"/>`;
        return `<circle cx="250" cy="250" r="238" fill="${Y}"/><circle cx="250" cy="250" r="226" fill="${W}" stroke="${K}" stroke-width="4"/>
        <clipPath id="wmx"><circle cx="250" cy="250" r="224"/></clipPath><g clip-path="url(#wmx)"><rect x="20" y="20" width="106" height="460" fill="${G}"/><rect x="374" y="20" width="106" height="460" fill="${R}"/></g>
        ${mirror(pad(206, 340, 18, 30, -48) + pad(176, 318, 14, 22, -14) + `<circle cx="170" cy="292" r="7" fill="${R}" stroke="${K}" stroke-width="3"/>`)}${pad(250, 344, 28, 36, 0)}
        <path d="M228,268 L214,322 L250,308 L286,322 L272,268 Z" fill="${B}" stroke="${D}" stroke-width="5" stroke-linejoin="round"/>${mirror(wing)}
        <path d="M250,176 C284,188 290,262 250,296 C210,262 216,188 250,176 Z" fill="${B}" stroke="${D}" stroke-width="5"/>${[214, 234, 254].map(y => `<path d="M232,${y} q9,10 18,0 q9,10 18,0" fill="none" stroke="${Y}" stroke-width="4" stroke-linecap="round"/>`).join('')}
        ${mirror(`<path d="M236,284 v18 m-10,6 l10,-8 l8,8" fill="none" stroke="${Y}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`)}
        <path d="M222,150 Q224,108 250,104 Q276,108 278,150 Q272,184 250,188 Q228,184 222,150 Z" fill="${B}" stroke="${D}" stroke-width="5"/><path d="M228,136 L246,144 M272,136 L254,144" stroke="${D}" stroke-width="5" stroke-linecap="round"/><circle cx="239" cy="148" r="4.5" fill="${W}"/><circle cx="261" cy="148" r="4.5" fill="${W}"/>
        ${[[K, 15], ['#5FAE3C', 9]].map(([c, w]) => `<path d="M186,186 q-16,-22 6,-30 q24,-4 30,14 q10,16 28,4 q20,-12 32,4 q14,16 32,2 q10,-10 2,-20" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`).join('')}
        <path d="M239,156 H261 L250,184 Z" fill="${Y}" stroke="${D}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M30,366 L76,350 V424 L30,440 L50,402 Z M470,366 L424,350 V424 L470,440 L450,402 Z" fill="${G}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M70,346 Q250,384 430,346 V420 Q250,458 70,420 Z" fill="${W}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
        <defs><path id="wmxt" d="M70,406 Q250,444 430,406"/></defs><text ${SERIF} font-size="58" fill="${R}" text-anchor="middle" letter-spacing="8"><textPath href="#wmxt" startOffset="50%">MÉXICO</textPath></text>
        ${baseball(250, 64, 25)}`; } },

    'wbc_por_1904.png': { colors: ['#1F4E9E', '#FFFFFF'], about: 'The blue and white of the constitutional monarchy, Portugal\'s flag from 1830 until the republic brought in green and red after 1910, on a football crest with the royal crown over the old arms: five blue shields inside a border of castles.',
      svg: () => { const B = '#1F4E9E', R = '#C8102E', Y = '#E3B23C', sh = 'M170,206 H330 V306 Q330,372 250,392 Q170,372 170,306 Z', sm = 'M200,236 H300 V304 Q300,344 250,358 Q200,344 200,304 Z';
        const castle = (x, y) => `<path d="M${x - 9},${y + 9} V${y - 9} h5 v5 h3 v-5 h3 v5 h3 v-5 h4 V${y + 9} Z" fill="${Y}" stroke="${K}" stroke-width="1.5"/>`;
        const quina = (x, y) => `<path d="M${x - 11},${y - 13} h22 v15 q0,10 -11,13 q-11,-3 -11,-13 Z" fill="${B}"/>${[[0, 0], [-5, -7], [5, -7], [-5, 6], [5, 6]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="2.2" fill="${W}"/>`).join('')}`;
        return `<path d="${SHIELD}" fill="${Y}" transform="translate(250 251) scale(1.14) translate(-250 -251)"/><path d="${SHIELD}" fill="${W}" transform="translate(250 251) scale(1.09) translate(-250 -251)" stroke="${K}" stroke-width="3"/>
        <clipPath id="wpt"><path d="${SHIELD}" transform="translate(250 251) scale(1.09) translate(-250 -251)"/></clipPath><g clip-path="url(#wpt)"><rect x="60" y="20" width="190" height="460" fill="${B}"/><rect x="60" y="20" width="380" height="78" fill="#12305F"/><rect x="60" y="94" width="380" height="7" fill="${Y}"/></g>
        <text x="253" y="80" ${SERIF} font-size="46" fill="${W}" text-anchor="middle" textLength="320" lengthAdjust="spacing">PORTUGAL</text>
        <path d="${sh}" fill="${R}" stroke="${Y}" stroke-width="7"/><path d="${sm}" fill="${W}" stroke="${K}" stroke-width="2"/>
        ${[[185, 221], [250, 221], [315, 221], [185, 282], [315, 282], [207, 340], [293, 340]].map(c => castle(...c)).join('')}${[[250, 256], [222, 290], [250, 290], [278, 290], [250, 326]].map(c => quina(...c)).join('')}
        <path d="M184,196 L172,148 Q196,120 250,118 Q304,120 328,148 L316,196 Z" fill="${R}" stroke="${K}" stroke-width="4"/><path d="M184,196 Q160,150 190,138 Q222,128 222,196 M316,196 Q340,150 310,138 Q278,128 278,196 M250,196 V120" fill="none" stroke="${K}" stroke-width="13"/><path d="M184,196 Q160,150 190,138 Q222,128 222,196 M316,196 Q340,150 310,138 Q278,128 278,196 M250,196 V120" fill="none" stroke="${Y}" stroke-width="8"/>
        <rect x="174" y="186" width="152" height="18" rx="4" fill="${Y}" stroke="${K}" stroke-width="4"/><path d="M250,106 v18 M242,113 h16" stroke="${K}" stroke-width="6"/>
        ${baseball(250, 428, 22)}`; } },

    'wbc_ger_1904.png': { colors: ['#111111', '#D00C1B'], about: 'Black, white and red, the colors of the German Empire\'s flag, as the rings of a football roundel, with the imperial eagle under its crown and a baseball where the breast shield would be. The flag lasted until black, red and gold replaced it in 1919.',
      svg: () => { const R = '#D00C1B', Y = '#E3B23C';
        const f = (x, y, l, w, a) => `<path d="M${x},${y} q${w},${l * 0.5} 0,${l} q${-w},${-l * 0.5} 0,${-l} Z" transform="rotate(${a} ${x} ${y})" fill="${K}" stroke="${W}" stroke-width="3"/>`;
        const side = `${f(160, 180, 74, 22, 62)}${f(160, 188, 84, 22, 42)}${f(168, 196, 92, 22, 24)}${f(182, 202, 92, 22, 10)}${f(198, 206, 80, 20, 0)}<path d="M236,214 C216,190 214,152 178,138 C150,130 132,150 142,172 C150,188 166,180 162,168 C172,186 182,214 236,246 Z" fill="${K}" stroke="${W}" stroke-width="3"/>
          <path d="M228,286 L196,314 m0,0 l-20,-2 m20,2 l-14,14 m14,-14 l2,20" fill="none" stroke="${R}" stroke-width="8" stroke-linecap="round"/>`;
        return `<circle cx="250" cy="250" r="240" fill="${K}"/><circle cx="250" cy="250" r="190" fill="${R}"/><circle cx="250" cy="250" r="177" fill="${W}"/>
        ${ring('DEUTSCHLAND', 201, { size: 38, spacing: 8 })}${ring('1904', 201, { size: 28, spacing: 10, bottom: true })}
        ${[[38, 280], [462, 280]].map(([x, y]) => baseball(x, y, 14)).join('')}
        ${mirror(side)}<path d="M250,290 L222,372 Q236,364 240,378 Q250,366 260,378 Q264,364 278,372 Z" fill="${K}" stroke="${W}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M232,206 C214,236 220,288 250,312 C280,288 286,236 268,206 L270,168 C270,146 248,138 232,148 L214,158 L230,166 C236,178 232,190 232,206 Z" fill="${K}"/>
        <path d="M234,150 Q214,146 204,164 Q220,162 232,166 Z" fill="${R}"/><circle cx="246" cy="156" r="4" fill="${W}"/>${baseball(250, 246, 27)}
        <path d="M220,128 C200,104 222,92 236,98 Q242,90 250,90 Q258,90 264,98 C278,92 300,104 280,128 Z" fill="${R}" stroke="${K}" stroke-width="3"/>
        <path d="M220,128 C200,104 222,92 236,98 Q244,108 242,128 M280,128 C300,104 278,92 264,98 Q256,108 258,128" fill="none" stroke="${K}" stroke-width="8"/><path d="M220,128 C200,104 222,92 236,98 Q244,108 242,128 M280,128 C300,104 278,92 264,98 Q256,108 258,128" fill="none" stroke="${Y}" stroke-width="5"/>
        <rect x="216" y="122" width="68" height="13" rx="3" fill="${Y}" stroke="${K}" stroke-width="3"/><path d="M250,74 v18 M243,81 h14" stroke="${K}" stroke-width="7"/><path d="M250,76 v15 M245,81 h10" stroke="${Y}" stroke-width="3"/>`; } },

    'wbc_egy_1904.png': { colors: ['#B5121B', '#FFFFFF'], about: 'White crescents and stars on red, the flag linked with the Khedives who ruled Egypt under the Ottoman sultan until 1914, set around a baseball inside an eight-pointed star.',
      svg: () => { const R = '#B5121B';
        const cr = (x, y) => `<path d="M${x + 22},${y - 34} A40,40 0 1 0 ${x + 22},${y + 34} A32,32 0 1 1 ${x + 22},${y - 34} Z" fill="${W}"/>${star(x + 20, y, 17, W)}`;
        return gulfBadge('#7A0C13', '#D9AE4A', 'مصر', 'EGYPT', R, `${cr(250, 172)}${cr(196, 302)}${cr(308, 302)}${baseball(250, 250, 20)}`).replace('font-size="32"', 'font-size="46"').replace('· 1871', '· 1904'); } },

    'wbc_jpn_1904.png': { colors: ['#BC002D', '#14213D'], about: 'The red sun of the Hinomaru, Japan\'s merchant flag since 1870, stitched with white seams so the sun is a baseball, under a script wordmark and the country\'s name in kanji.',
      svg: () => { const R = '#BC002D', N = '#14213D';
        return `<circle cx="250" cy="220" r="196" fill="${W}" stroke="${N}" stroke-width="8"/><circle cx="250" cy="220" r="170" fill="${R}"/>${seams(250, 220, 170, R, W)}
        <text x="250" y="128" ${CJK} font-size="64" fill="${W}" text-anchor="middle" letter-spacing="8">日本</text>
        ${[[W, 34], [N, 16]].map(([c, w]) => `<text x="250" y="296" font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold" font-size="148" fill="${W}" text-anchor="middle" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" paint-order="stroke" textLength="430" lengthAdjust="spacingAndGlyphs">Japan</text>`).join('')}
        ${[[W, 36], [N, 22], [R, 9]].map(([c, w]) => `<path d="M70,364 Q260,398 440,350" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`).join('')}`; } },

    'wbc_kor_1904.png': { colors: ['#C8102E', '#1D3F94'], about: 'The Taegukgi, the Korean Empire\'s flag since 1883: the red and blue taegeuk and four trigrams on a white ball, drawn in blue as on early flags, whose style varied. The old short name of the empire, Daehan, is in Hangul.',
      svg: () => { const R = '#C8102E', B = '#1D3F94', N = '#12244F';
        const tri = (x, y, a, bars) => `<g transform="translate(${x} ${y}) rotate(${a})">${bars.map((b, i) => b ? `<rect x="-36" y="${-25 + i * 19}" width="72" height="12" fill="${B}"/>` : `<rect x="-36" y="${-25 + i * 19}" width="32" height="12" fill="${B}"/><rect x="4" y="${-25 + i * 19}" width="32" height="12" fill="${B}"/>`).join('')}</g>`;
        return `<circle cx="250" cy="236" r="222" fill="${N}"/><circle cx="250" cy="236" r="208" fill="${W}"/><circle cx="250" cy="236" r="200" fill="none" stroke="${R}" stroke-width="9" stroke-dasharray="4 12"/>
        <g transform="rotate(28 250 200)"><circle cx="250" cy="200" r="92" fill="${B}"/><path d="M158,200 A92,92 0 0 1 342,200 A46,46 0 0 1 250,200 A46,46 0 0 0 158,200 Z" fill="${R}"/></g>
        ${tri(128, 122, -52, [1, 1, 1])}${tri(372, 122, 52, [0, 1, 0])}${tri(112, 268, 62, [1, 0, 1])}${tri(388, 268, -62, [0, 0, 0])}
        <path d="M22,318 H478 L458,366 L478,414 H22 L42,366 Z" fill="${R}" stroke="${N}" stroke-width="9" stroke-linejoin="round"/>
        <text x="254" y="390" ${SANS} font-size="72" fill="${W}" text-anchor="middle" letter-spacing="9" stroke="${N}" stroke-width="9" paint-order="stroke">KOREA</text>
        <text x="250" y="102" ${CJK} font-size="44" fill="${N}" text-anchor="middle" letter-spacing="8">대한</text>`; } },

    'wbc_chn_1904.png': { colors: ['#F2B91D', '#1B4F9C'], about: 'The Yellow Dragon Flag, China\'s first national flag, flown by the Qing from 1889 until the revolution brought the five-colored flag in 1912: a blue dragon on yellow chasing the red flaming pearl, here a baseball. The characters read Great Qing.',
      svg: () => { const Y = '#F6C32B', B = '#1B5FAE', N = '#0E2C5C', R = '#D3212C';
        const body = 'M338,164 C300,108 214,112 196,164 C180,214 250,224 298,232 C372,244 388,300 330,318 C262,336 220,290 160,296 C124,300 110,324 118,350';
        const fr = 'M110,34 H390 L466,110 V390 L390,466 H110 L34,390 V110 Z';
        const claw = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0,-8 Q16,10 4,32 M4,32 l-16,12 M4,32 l0,18 M4,32 l16,10" fill="none" stroke="${N}" stroke-width="15" stroke-linecap="round"/><path d="M0,-8 Q16,10 4,32 M4,32 l-16,12 M4,32 l0,18 M4,32 l16,10" fill="none" stroke="${B}" stroke-width="8" stroke-linecap="round"/></g>`;
        return `<path d="${fr}" fill="${R}" stroke="${N}" stroke-width="10" stroke-linejoin="round"/><path d="${fr}" fill="${Y}" stroke="${N}" stroke-width="5" transform="translate(250 250) scale(0.92) translate(-250 -250)"/>
        ${claw(212, 208, 40)}${claw(362, 262, -50)}${claw(312, 320, -10)}${claw(196, 292, 10)}
        <path d="${body}" fill="none" stroke="${N}" stroke-width="62" stroke-linecap="round" stroke-dasharray="5 9"/><path d="${body}" fill="none" stroke="${N}" stroke-width="50" stroke-linecap="round"/><path d="${body}" fill="none" stroke="${B}" stroke-width="38" stroke-linecap="round"/><path d="${body}" fill="none" stroke="#7DB4E6" stroke-width="22" stroke-dasharray="4 11"/>
        <path d="M118,344 q-34,14 -26,44 q14,-12 22,-6 q4,12 18,10 q14,-26 -2,-48 Z" fill="${R}" stroke="${N}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M322,132 L306,84 L338,112 L358,74 L368,118 Q410,124 428,160 L438,176 Q432,188 414,184 L390,186 L424,200 Q418,216 392,212 Q352,212 330,190 Q304,166 322,132 Z" fill="${B}" stroke="${N}" stroke-width="6" stroke-linejoin="round"/>
        <path d="M324,148 l-30,-8 l20,20 l-28,8 l30,10 l-14,20 l32,-8" fill="${R}" stroke="${N}" stroke-width="5" stroke-linejoin="round"/><circle cx="374" cy="146" r="11" fill="${W}" stroke="${N}" stroke-width="4"/><circle cx="377" cy="147" r="5" fill="${N}"/><path d="M388,186 l6,11 l7,-11 M408,186 l5,9 l6,-9" fill="${W}" stroke="${N}" stroke-width="2"/><path d="M426,168 q24,6 20,34" fill="none" stroke="${N}" stroke-width="5" stroke-linecap="round"/>
        <g transform="translate(-22 -8)"><path d="M120,88 q10,22 24,24 q-2,-20 14,-34 q0,26 18,40 q18,22 2,48 q-22,26 -56,12 q-30,-20 -18,-52 q8,-16 16,-38 Z" fill="${R}" stroke="${N}" stroke-width="5" stroke-linejoin="round"/>${baseball(142, 144, 26, N)}</g>
        <text x="104" y="222" ${CJK} font-size="38" fill="${R}" text-anchor="middle">大</text><text x="104" y="262" ${CJK} font-size="38" fill="${R}" text-anchor="middle">清</text>
        <path d="M20,360 H480 V440 H20 Z" fill="${N}" stroke="${Y}" stroke-width="7" stroke-linejoin="round"/><text x="256" y="424" ${SANS} font-size="66" fill="${Y}" text-anchor="middle" letter-spacing="16">CHINA</text>`; } },

    'wbc_aus_1904.png': { colors: ['#012169', '#E4002B'], about: 'The flag of the new Commonwealth, as approved in 1903: the Union Jack, the Southern Cross, and a Commonwealth Star with six points, one for each state, on a baseball. A seventh point was added in 1908.',
      svg: () => { const N = '#012169', R = '#E4002B', Y = '#E3B23C', sh = 'M60,44 Q250,84 440,44 V250 C440,370 350,430 250,470 C150,430 60,370 60,250 Z';
        return `<path d="${sh}" fill="${Y}" stroke="${Y}" stroke-width="26" stroke-linejoin="round"/><path d="${sh}" fill="${N}" stroke="${W}" stroke-width="8" stroke-linejoin="round"/>
        <clipPath id="wau"><path d="${sh}"/></clipPath><clipPath id="wauj"><rect x="60" y="40" width="190" height="160"/></clipPath>
        <g clip-path="url(#wau)"><g clip-path="url(#wauj)"><path d="M60,40 L250,200 M250,40 L60,200" stroke="${W}" stroke-width="30"/><path d="M60,40 L250,200 M250,40 L60,200" stroke="${R}" stroke-width="10"/><path d="M155,40 V200 M60,124 H250" stroke="${W}" stroke-width="46"/><path d="M155,40 V200 M60,124 H250" stroke="${R}" stroke-width="27"/></g><path d="M250,40 V200 H60" fill="none" stroke="${W}" stroke-width="6"/></g>
        ${nStar(346, 104, 24, 7, 0.45, W)}${nStar(298, 168, 24, 7, 0.45, W)}${nStar(396, 152, 24, 7, 0.45, W)}${nStar(346, 252, 24, 7, 0.45, W)}${star(372, 198, 13, W)}
        ${baseball(160, 256, 48)}${nStar(160, 256, 35, 6, 0.5, N)}
        <path d="M24,318 H476 V392 H24 Z" fill="${W}" stroke="${N}" stroke-width="10" stroke-linejoin="round"/><path d="M34,382 H466" stroke="${R}" stroke-width="7"/>
        <text x="250" y="370" ${SANS} font-size="52" fill="${N}" text-anchor="middle" textLength="412" lengthAdjust="spacingAndGlyphs">AUSTRALIA</text>
        <text x="250" y="430" ${SANS} font-size="26" fill="${W}" text-anchor="middle" letter-spacing="5">1904</text>`; } },

    // ---- the other 22 countries of the 1904 field ----
    'wbc_esp_1904.png': { colors: ['#AA151B', '#F1BF00'], about: 'The red and gold Spain has flown since 1785, on a rounded Spanish shield with the old arms of the flag, the castle of Castile and the lion of León, under the royal crown of Alfonso XIII.',
      svg: () => { const R = '#AA151B', Y = '#F1BF00', sh = 'M74,120 H426 V300 Q426,470 250,470 Q74,470 74,300 Z';
        return `<path d="${sh}" fill="${Y}" stroke="${K}" stroke-width="22" stroke-linejoin="round"/><clipPath id="wes"><path d="${sh}"/></clipPath><g clip-path="url(#wes)"><rect x="60" y="110" width="380" height="370" fill="${Y}"/><rect x="60" y="110" width="380" height="84" fill="${R}"/><rect x="60" y="366" width="380" height="120" fill="${R}"/></g>
        <text x="253" y="176" ${SERIF} font-size="58" fill="${Y}" text-anchor="middle" letter-spacing="8">ESPAÑA</text>
        <path d="M160,208 H340 V296 Q340,374 250,374 Q160,374 160,296 Z" fill="${W}" stroke="${K}" stroke-width="6"/><path d="M160,208 H250 V374 Q160,374 160,296 Z" fill="${R}" stroke="${K}" stroke-width="4"/>
        <path d="M178,326 V270 h-4 v-18 h8 v8 h6 v-8 h8 v8 h3 V238 h-3 v-14 h6 v6 h5 v-6 h6 v6 h5 v-6 h6 v14 h-3 v22 h3 v-8 h8 v8 h6 v-8 h8 v18 h-4 V326 Z" fill="${Y}" stroke="${K}" stroke-width="2.5"/><path d="M198,326 v-20 a9,9 0 0 1 18,0 v20 Z" fill="${K}"/>
        ${lion(256, 226, 0.78, '#6C2C7A', '#6C2C7A')}${baseball(250, 418, 28)}
        ${crown(250, 112, 1.5, Y, R)}`; } },

    'wbc_fra_1904.png': { colors: ['#1D3A8A', '#D22630'], about: 'The Gallic rooster, the old emblem of the French people, crowing on the tricolor of the Republic. France has flown the blue, white and red almost without a break since the Revolution.',
      svg: () => { const B = '#1D3A8A', R = '#D22630', Y = '#E9B93A', sh = 'M80,44 L166,62 L250,36 L334,62 L420,44 V330 Q420,404 340,418 Q276,428 250,466 Q224,428 160,418 Q80,404 80,330 Z';
        const tail = [['M312,268 C350,236 352,170 316,138', B], ['M314,276 C376,250 390,186 356,146', R], ['M314,286 C394,276 416,220 396,180', B], ['M308,296 C384,304 418,270 416,232', R]];
        return `<path d="${sh}" fill="${W}" stroke="${Y}" stroke-width="28" stroke-linejoin="round"/><path d="${sh}" fill="${W}" stroke="${K}" stroke-width="5"/><clipPath id="wfr"><path d="${sh}"/></clipPath><g clip-path="url(#wfr)"><rect x="70" y="30" width="78" height="440" fill="${B}"/><rect x="352" y="30" width="78" height="440" fill="${R}"/></g>
        <g transform="translate(6 8)">${tail.map(([d, c]) => `<path d="${d}" fill="none" stroke="${W}" stroke-width="27" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="17" stroke-linecap="round"/>`).join('')}
        <path d="M238,316 v34 m0,0 l-18,10 m18,-10 l2,14 m-2,-14 l18,10 M280,316 v34 m0,0 l-18,10 m18,-10 l2,14 m-2,-14 l18,10" fill="none" stroke="${Y}" stroke-width="8" stroke-linecap="round"/>
        <path d="M206,120 C236,112 250,134 250,166 C254,206 290,232 326,232 C334,290 300,328 254,328 C204,328 178,288 186,232 C190,200 196,180 192,160 Z" fill="${Y}" stroke="${B}" stroke-width="7" stroke-linejoin="round"/>
        <path d="M232,252 Q272,244 306,262 Q290,300 250,298 Q232,284 232,252 Z" fill="${R}" stroke="${B}" stroke-width="6" stroke-linejoin="round"/><path d="M200,196 l8,14 l10,-12 l8,16 l12,-10" fill="none" stroke="${B}" stroke-width="5" stroke-linecap="round"/>
        <path d="M196,126 q-8,-26 8,-28 q2,-22 18,-12 q16,-12 18,12 q18,4 6,32 Z" fill="${R}" stroke="${B}" stroke-width="5" stroke-linejoin="round"/><path d="M194,136 L162,132 L188,150 L168,164 L194,162 Z" fill="${Y}" stroke="${B}" stroke-width="5" stroke-linejoin="round"/><path d="M194,164 q-14,18 0,30 q14,-8 8,-30 Z" fill="${R}" stroke="${B}" stroke-width="4"/><circle cx="214" cy="142" r="6" fill="${K}"/></g>
        ${plate(384, 62, B, W, 'FRANCE', W, 46, 80, 340, 10)}${baseball(250, 452, 15)}`; } },

    'wbc_pur_1904.png': { colors: ['#1F6B3A', '#0B2A5B'], about: 'The coquí, the tiny singing tree frog that lives in Puerto Rico and has been loved there since the Taíno, on a baseball diamond. The island came under the United States in 1898, and its own flag, designed by exiles in 1895, did not fly officially until 1952.',
      svg: () => { const G = '#1F6B3A', L = '#8CC152', N = '#0B2A5B', Y = '#F2C14E';
        const leg = [['M222,214 Q176,206 158,166', 13], ['M220,272 Q160,262 160,316 Q164,338 138,344', 17]];
        const toes = (x, y, a) => [-40, 0, 40].map(d => { const t = (a + d) * Math.PI / 180, X = x + 20 * Math.cos(t), Z = y + 20 * Math.sin(t); return `<path d="M${x},${y} L${X.toFixed(1)},${Z.toFixed(1)}" stroke="${N}" stroke-width="10"/><circle cx="${X.toFixed(1)}" cy="${Z.toFixed(1)}" r="8" fill="${L}" stroke="${N}" stroke-width="4"/>`; }).join('');
        const side = leg.map(([d, w]) => `<path d="${d}" fill="none" stroke="${N}" stroke-width="${w + 9}" stroke-linecap="round"/>`).join('') + toes(158, 166, 250) + toes(138, 344, 170) + leg.map(([d, w]) => `<path d="${d}" fill="none" stroke="${L}" stroke-width="${w}" stroke-linecap="round"/>`).join('');
        return `<path d="M250,10 L490,250 L250,490 L10,250 Z" fill="${N}" stroke="${N}" stroke-width="12" stroke-linejoin="round"/><path d="M250,32 L468,250 L250,468 L32,250 Z" fill="${G}" stroke="${Y}" stroke-width="7" stroke-linejoin="round"/>
        ${[[250, 62], [72, 250], [428, 250]].map(([x, y]) => `<rect x="${x - 14}" y="${y - 14}" width="28" height="28" fill="${W}" stroke="${N}" stroke-width="4" transform="rotate(45 ${x} ${y})"/>`).join('')}
        ${mirror(side)}<path d="M250,130 C296,130 306,164 296,194 C314,240 300,310 250,322 C200,310 186,240 204,194 C194,164 204,130 250,130 Z" fill="${L}" stroke="${N}" stroke-width="7"/>
        ${mirror(`<circle cx="214" cy="146" r="18" fill="${Y}" stroke="${N}" stroke-width="6"/><circle cx="213" cy="145" r="8" fill="${N}"/>`)}<path d="M226,182 Q250,196 274,182" fill="none" stroke="${N}" stroke-width="5" stroke-linecap="round"/>${baseball(250, 250, 34)}
        ${plate(348, 66, Y, N, 'PUERTO RICO', N, 44, 60, 380, 0, 350)}`; } },

    'wbc_ken_1904.png': { colors: ['#A8201A', '#111111'], about: 'Mount Kenya, Kirinyaga to the Kikuyu, whose name the country took, behind an acacia on the savanna, in a ring painted with the zigzags of Maasai shields. The land was then Britain\'s East Africa Protectorate; its black, red and green flag came with independence in 1963.',
      svg: () => { const R = '#A8201A', Y = '#F0B64A';
        let z = `<path d="${annulus(172, 236)}" fill="${W}" fill-rule="evenodd"/>`;
        for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12, p = (t, r) => `${(250 + r * Math.cos(t)).toFixed(1)},${(250 + r * Math.sin(t)).toFixed(1)}`, h = Math.PI / 24; z += `<path d="M${p(a - h, 174)} L${p(a, 218)} L${p(a + h, 174)} Z" fill="${R}"/><path d="M${p(a, 234)} L${p(a + h, 190)} L${p(a + 2 * h, 234)} Z" fill="${K}"/>`; }
        const art = `<clipPath id="wke"><circle cx="250" cy="250" r="169"/></clipPath><g clip-path="url(#wke)"><rect x="70" y="70" width="360" height="360" fill="${Y}"/>${baseball(322, 158, 36)}
          <path d="M60,330 L150,240 L196,196 L214,158 L228,172 L242,136 L262,170 L274,160 L296,206 L350,250 L440,330 Z" fill="#5A4A6B" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M182,210 L196,196 L214,158 L228,172 L242,136 L262,170 L274,160 L296,206 L308,216 L286,212 L274,230 L258,206 L244,228 L226,206 L208,226 L200,206 Z" fill="${W}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
          <rect x="60" y="322" width="380" height="120" fill="#7A8B2E"/><path d="M60,322 H440" stroke="${K}" stroke-width="4"/>
          <path d="M152,372 Q160,320 148,284 M156,320 Q172,300 186,286 M154,318 Q134,300 122,288" fill="none" stroke="${K}" stroke-width="9" stroke-linecap="round"/><path d="M92,284 Q104,252 150,254 Q206,250 218,284 Q186,292 154,288 Q118,294 92,284 Z" fill="#2F4A1E" stroke="${K}" stroke-width="5"/></g>`;
        return afroBadge('none', [], Y, R, 'KENYA', 'KIRINYAGA', z + `<circle cx="250" cy="250" r="236" fill="none" stroke="${K}" stroke-width="6"/><circle cx="250" cy="250" r="172" fill="none" stroke="${K}" stroke-width="5"/>` + art, 31).replace('>1871<', '>1904<'); } },

    'wbc_gha_1904.png': { colors: ['#C8881E', '#3B1F12'], about: 'Sankofa, the Akan bird that looks back to fetch what was left behind, with a baseball for its egg, in a ring of stamped adinkra signs. The country was Britain\'s Gold Coast colony; the red, gold and green flag with the black star came with independence as Ghana in 1957.',
      svg: () => { const G = '#D9982B', B = '#3B1F12', C = '#A5431F';
        let z = `<path d="${annulus(172, 236)}" fill="${C}" fill-rule="evenodd"/>`;
        for (let i = 0; i < 18; i++) { const a = i * Math.PI / 9, x = (250 + 204 * Math.cos(a)).toFixed(1), y = (250 + 204 * Math.sin(a)).toFixed(1); z += i % 2 ? `<path d="M${x},${y - 19} l11,19 l-11,19 l-11,-19 Z" transform="rotate(${i * 20 + 90} ${x} ${y})" fill="${G}" stroke="${B}" stroke-width="3"/>` : `<circle cx="${x}" cy="${y}" r="20" fill="none" stroke="${B}" stroke-width="5"/><circle cx="${x}" cy="${y}" r="12" fill="none" stroke="${B}" stroke-width="4"/><circle cx="${x}" cy="${y}" r="5" fill="${B}"/>`; }
        const art = `<circle cx="250" cy="250" r="169" fill="#F4E3BF"/>
          <path d="M296,250 Q352,232 372,186 M300,264 Q362,258 388,220 M296,280 Q350,288 384,262" fill="none" stroke="${B}" stroke-width="17" stroke-linecap="round"/>
          <path d="M228,324 v36 m0,0 l-22,8 m22,-8 l14,10 M268,324 v36 m0,0 l-22,8 m22,-8 l14,10" fill="none" stroke="${B}" stroke-width="10" stroke-linecap="round"/>
          <path d="M168,270 C150,206 162,140 214,128 C252,122 270,146 262,168 C250,158 232,160 224,178 C214,204 238,226 276,228 C330,232 334,300 280,324 C226,344 176,320 168,270 Z" fill="${B}"/><path d="M256,142 L294,160 L258,172 Z" fill="${C}" stroke="${B}" stroke-width="4" stroke-linejoin="round"/><circle cx="234" cy="146" r="7" fill="${G}"/>
          <path d="M214,276 a34,28 0 1 1 34,28 a20,17 0 1 1 18,-22" fill="none" stroke="${G}" stroke-width="9" stroke-linecap="round"/><path d="M186,250 q-6,-40 8,-70" fill="none" stroke="${G}" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 13"/>${baseball(314, 168, 25)}`;
        return afroBadge('none', [], G, B, 'GOLD COAST', 'SANKOFA', z + `<circle cx="250" cy="250" r="236" fill="none" stroke="${K}" stroke-width="6"/><circle cx="250" cy="250" r="172" fill="none" stroke="${K}" stroke-width="5"/>` + art).replace('>1871<', '>1904<'); } },

    'wbc_aut_1904.png': { colors: ['#C8102E', '#F2C230'], about: 'An edelweiss from the high Alps, with a baseball at its heart, on Austria\'s medieval shield of red, white and red. The band above is the black and gold of the Habsburg emperors, whose rule ended in 1918.',
      svg: () => { const R = '#C8102E', Y = '#F2C230', sh = 'M70,64 Q160,90 250,40 Q340,90 430,64 V270 Q430,400 250,474 Q70,400 70,270 Z';
        const petal = (a, l, w) => `<path d="M0,0 C${-w},${-l * 0.35} ${-w * 0.8},${-l * 0.8} 0,${-l} C${w * 0.8},${-l * 0.8} ${w},${-l * 0.35} 0,0 Z" transform="translate(250 296) rotate(${a})" fill="#F7F7EE" stroke="#4E6B3A" stroke-width="5" stroke-linejoin="round"/><path d="M0,-30 V${-l * 0.82}" transform="translate(250 296) rotate(${a})" stroke="#B9C7A0" stroke-width="3"/>`;
        return `<path d="${sh}" fill="${W}" stroke="${Y}" stroke-width="26" stroke-linejoin="round"/><path d="${sh}" fill="${W}" stroke="${K}" stroke-width="6"/><clipPath id="wat"><path d="${sh}"/></clipPath><g clip-path="url(#wat)"><rect x="60" y="30" width="380" height="140" fill="${K}"/><rect x="60" y="158" width="380" height="14" fill="${Y}"/><rect x="60" y="172" width="380" height="86" fill="${R}"/><rect x="60" y="340" width="380" height="150" fill="${R}"/></g>
        <text x="250" y="140" ${SERIF} font-size="42" fill="${Y}" text-anchor="middle" textLength="310" lengthAdjust="spacingAndGlyphs">ÖSTERREICH</text>
        ${[22, 67, 112, 157, 202, 247, 292, 337].map(a => petal(a, 92, 24)).join('')}${[0, 45, 90, 135, 180, 225, 270, 315].map(a => petal(a, 116, 28)).join('')}${baseball(250, 296, 34, Y)}`; } },

    'wbc_can_1904.png': { colors: ['#C8202F', '#14284B'], about: 'A white maple leaf on the red of the Canadian Red Ensign, with the Union Jack in its corner and a script wordmark. Canada flew the ensign, never quite officially, until the maple leaf got a flag of its own in 1965.',
      svg: () => { const R = '#C8202F', N = '#14284B';
        return `<rect x="46" y="40" width="408" height="408" rx="46" fill="${N}"/><rect x="60" y="54" width="380" height="380" rx="34" fill="${W}"/><clipPath id="wca"><rect x="70" y="64" width="360" height="360" rx="26"/></clipPath>
        <g clip-path="url(#wca)"><rect x="60" y="54" width="380" height="380" fill="${R}"/>${jack('wcaj', 70, 64, 130, 92)}</g><path d="M200,64 V156 H70" fill="none" stroke="${W}" stroke-width="6"/>
        ${leaf(310, 178, 0.97, W)}
        ${[[W, 34], [N, 18]].map(([c, w]) => `<path d="M60,382 Q270,418 446,366" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`).join('')}
        ${[[W, 32], [N, 16]].map(([c, w]) => `<text x="250" y="342" font-family="DejaVu Serif, serif" font-style="italic" font-weight="bold" font-size="112" fill="${W}" text-anchor="middle" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" paint-order="stroke" textLength="440" lengthAdjust="spacingAndGlyphs">Canada</text>`).join('')}${baseball(122, 208, 28)}`; } },

    'wbc_dom_1904.png': { colors: ['#002D62', '#CE1126'], about: 'The flag of 1844, the year of independence: a white cross quartering blue and red. A baseball takes the center of the cross, between the laurel and palm of the national arms.',
      svg: () => { const B = '#002D62', R = '#CE1126', Y = '#E3B23C', G = '#2E7D32', sh = 'M60,40 Q110,70 160,44 Q250,10 340,44 Q390,70 440,40 Q424,120 438,210 Q446,360 250,466 Q54,360 62,210 Q76,120 60,40 Z';
        const spray = Array.from({ length: 7 }, (_, i) => { const a = 100 + i * 22, t = a * Math.PI / 180, x = 250 + 88 * Math.cos(t), y = 202 + 88 * Math.sin(t); return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="9" ry="21" transform="rotate(${a + 25} ${x.toFixed(1)} ${y.toFixed(1)})" fill="${G}" stroke="${K}" stroke-width="3"/>`; }).join('');
        return `<path d="${sh}" fill="${Y}" stroke="${Y}" stroke-width="28" stroke-linejoin="round"/><path d="${sh}" fill="${W}" stroke="${K}" stroke-width="6"/><clipPath id="wdo"><path d="${sh}"/></clipPath><g clip-path="url(#wdo)"><rect x="40" y="10" width="180" height="162" fill="${B}"/><rect x="280" y="10" width="180" height="162" fill="${R}"/><rect x="40" y="232" width="180" height="240" fill="${R}"/><rect x="280" y="232" width="180" height="240" fill="${B}"/></g>
        ${mirror(spray)}${baseball(250, 202, 66)}
        <path d="M30,334 Q250,296 470,334 V404 Q250,366 30,404 Z" fill="${W}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><defs><path id="wdot" d="M40,386 Q250,348 460,386"/></defs><text ${SANS} font-size="50" fill="${B}" text-anchor="middle"><textPath href="#wdot" startOffset="50%" textLength="390" lengthAdjust="spacingAndGlyphs">DOMINICANA</textPath></text>`; } },

    'wbc_ven_1904.png': { colors: ['#F4C20D', '#00247D'], about: 'Miranda\'s yellow, blue and red with the seven stars of the provinces that declared independence, six around one, as the flag had them from 1863. In 1905 the middle star moved out into the ring.',
      svg: () => { const Y = '#F4C20D', B = '#00247D', R = '#CF142B'; let sc = '';
        for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12; sc += `<circle cx="${(250 + 216 * Math.cos(a)).toFixed(1)}" cy="${(250 + 216 * Math.sin(a)).toFixed(1)}" r="29" fill="${B}"/>`; }
        return `${sc}<circle cx="250" cy="250" r="222" fill="${B}"/><circle cx="250" cy="250" r="210" fill="${W}"/><clipPath id="wve"><circle cx="250" cy="250" r="202"/></clipPath><g clip-path="url(#wve)"><rect x="40" y="40" width="420" height="80" fill="${Y}"/><rect x="40" y="120" width="420" height="216" fill="${B}"/><rect x="40" y="336" width="420" height="130" fill="${R}"/></g>
        ${baseball(250, 224, 40)}${star(250, 224, 25, B)}${[0, 1, 2, 3, 4, 5].map(i => { const a = -Math.PI / 2 + i * Math.PI / 3; return star(250 + 76 * Math.cos(a), 226 + 76 * Math.sin(a), 23, W); }).join('')}
        <path d="M18,336 H482 L460,374 L482,412 H18 L40,374 Z" fill="${Y}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><text x="250" y="392" ${SERIF} font-size="50" fill="${B}" text-anchor="middle" textLength="376" lengthAdjust="spacingAndGlyphs">VENEZUELA</text>`; } },

    'wbc_nca_1904.png': { colors: ['#1F62AE', '#FFFFFF'], about: 'The triangle of the old Central American federation, with five volcanoes for its five republics between two oceans, a liberty cap and a rainbow. President Zelaya\'s liberals had brought back its blue, white and blue, which became the law in 1908.',
      svg: () => { const B = '#1F62AE', N = '#0F2E5C', Y = '#F2C14E', tr = 'M250,36 L462,392 H38 Z';
        return `<path d="${tr}" fill="${N}" stroke="${N}" stroke-width="40" stroke-linejoin="round"/><path d="${tr}" fill="${W}" stroke="${Y}" stroke-width="18" stroke-linejoin="round"/><clipPath id="wni"><path d="${tr}"/></clipPath>
        <g clip-path="url(#wni)"><rect x="20" y="20" width="460" height="400" fill="#CFE6F7"/>${['#D7263D', '#F28C28', '#F6D743', '#3FA34D', '#2A6FDB'].map((c, i) => `<path d="M${62 + i * 9},330 A${188 - i * 9},${188 - i * 9} 0 0 1 ${438 - i * 9},330" fill="none" stroke="${c}" stroke-width="9"/>`).join('')}
        ${Array.from({ length: 13 }, (_, i) => { const a = (-180 + i * 15) * Math.PI / 180; return `<path d="M250,216 L${(250 + 62 * Math.cos(a)).toFixed(1)},${(216 + 62 * Math.sin(a)).toFixed(1)}" stroke="${Y}" stroke-width="6"/>`; }).join('')}
        <path d="M222,226 Q222,170 254,168 Q284,170 272,192 Q262,186 262,200 Q278,208 278,226 Z" fill="#D7263D" stroke="${N}" stroke-width="5" stroke-linejoin="round"/>
        <rect x="20" y="318" width="460" height="90" fill="${B}"/>${[[96, 60], [404, 60], [172, 74], [328, 74], [250, 88]].map(([x, h]) => `<path d="M${x - h * 0.72},336 L${x - 10},${336 - h} H${x + 10} L${x + h * 0.72},336 Z" fill="#3F8F4E" stroke="${N}" stroke-width="5" stroke-linejoin="round"/>`).join('')}</g>${baseball(250, 106, 22)}
        <rect x="20" y="346" width="460" height="28" fill="${B}" stroke="${N}" stroke-width="5"/><rect x="20" y="374" width="460" height="62" fill="${W}" stroke="${N}" stroke-width="5"/><rect x="20" y="436" width="460" height="28" fill="${B}" stroke="${N}" stroke-width="5"/>
        <text x="250" y="423" ${SERIF} font-size="50" fill="${N}" text-anchor="middle" textLength="400" lengthAdjust="spacingAndGlyphs">NICARAGUA</text>`; } },

    'wbc_aru_1904.png': { colors: ['#1597BB', '#F6C744'], about: 'A divi-divi tree, bent by the trade winds that blow over Aruba, above the aloe long grown on the island. Aruba was part of the Dutch colony of Curaçao; its light blue flag with the red star came in 1976.',
      svg: () => { const T = '#1597BB', N = '#0B3C5D', Y = '#F6C744', G = '#3E7C3A';
        const aloe = x => [-34, -17, 0, 17, 34].map(a => `<path d="M${x - 8},392 Q${x - 5},350 ${x},326 Q${x + 5},350 ${x + 8},392 Z" transform="rotate(${a} ${x} 392)" fill="#6FAE6A" stroke="${N}" stroke-width="3.5" stroke-linejoin="round"/>`).join('');
        return `<ellipse cx="250" cy="250" rx="240" ry="200" fill="${N}"/><ellipse cx="250" cy="250" rx="226" ry="186" fill="${Y}"/><ellipse cx="250" cy="250" rx="216" ry="176" fill="#BDE7F2"/><clipPath id="war"><ellipse cx="250" cy="250" rx="213" ry="173"/></clipPath>
        <g clip-path="url(#war)">${baseball(134, 158, 40)}<rect x="30" y="276" width="440" height="60" fill="${T}"/><path d="M40,296 q18,-9 36,0 t36,0 t36,0 t36,0 t36,0 t36,0 t36,0 t36,0 t36,0 t36,0 t36,0 t36,0" fill="none" stroke="${W}" stroke-width="5"/><path d="M30,330 Q250,306 470,330 V440 H30 Z" fill="#EBCB8B" stroke="${N}" stroke-width="4"/>
        <path d="M186,336 C200,290 182,262 206,232 C226,208 262,206 300,196 M206,236 C232,236 252,232 280,222" fill="none" stroke="#5A3A1E" stroke-width="17" stroke-linecap="round"/>
        <path d="M210,206 C236,152 330,132 424,156 C440,164 428,180 410,180 C420,196 396,208 376,202 C370,220 336,226 318,216 C300,230 262,232 248,220 C228,226 206,222 210,206 Z" fill="${G}" stroke="${N}" stroke-width="6" stroke-linejoin="round"/><path d="M244,196 Q300,168 372,172 M284,206 Q330,192 366,190" fill="none" stroke="#7DB565" stroke-width="6" stroke-linecap="round"/>${aloe(104)}${aloe(396)}</g>
        <path d="M96,356 H404 L386,396 L404,436 H96 L114,396 Z" fill="#D62828" stroke="${N}" stroke-width="7" stroke-linejoin="round"/><text x="255" y="416" ${SANS} font-size="56" fill="${W}" text-anchor="middle" letter-spacing="10">ARUBA</text>`; } },

    'wbc_ita_1904.png': { colors: ['#1C5FAA', '#008C45'], about: 'The tricolor of the Kingdom of Italy with the arms of the House of Savoy, a white cross on red edged in blue, inside an oval of Savoy blue, the azure Italy still wears. The arms came off the flag when the republic replaced the king in 1946.',
      svg: () => { const B = '#1C5FAA', G = '#008C45', R = '#CD212A', Y = '#E3B23C', sv = 'M186,158 H314 V250 Q314,318 250,346 Q186,318 186,250 Z';
        return `<ellipse cx="250" cy="250" rx="206" ry="242" fill="${Y}"/><ellipse cx="250" cy="250" rx="197" ry="233" fill="${B}"/><ellipse cx="250" cy="250" rx="140" ry="146" fill="${W}" stroke="${Y}" stroke-width="7"/><clipPath id="wit"><ellipse cx="250" cy="250" rx="136" ry="142"/></clipPath><g clip-path="url(#wit)"><rect x="100" y="80" width="72" height="330" fill="${G}"/><rect x="328" y="80" width="72" height="330" fill="${R}"/></g>
        <path d="${sv}" fill="${B}" stroke="${K}" stroke-width="4"/><g transform="translate(250 248) scale(0.8) translate(-250 -248)"><path d="${sv}" fill="${R}"/><clipPath id="wit2"><path d="${sv}"/></clipPath><path d="M250,150 V350 M180,236 H320" stroke="${W}" stroke-width="32" clip-path="url(#wit2)"/></g>${baseball(250, 238, 25)}
        <defs><path id="witt" d="M88,250 A162,172 0 0 1 412,250"/></defs><text ${SERIF} font-size="54" fill="${W}" text-anchor="middle" letter-spacing="16"><textPath href="#witt" startOffset="50%">ITALIA</textPath></text><text x="253" y="449" ${SERIF} font-size="34" fill="${W}" text-anchor="middle" letter-spacing="6">1904</text>`; } },

    'wbc_ind_1904.png': { colors: ['#1B2A5C', '#E58A1F'], about: 'A lotus on the water under a cusped Mughal arch, with a baseball at its heart and Bharat, India\'s own name, in Devanagari. India was under British rule; the saffron, white and green flag with Ashoka\'s wheel came with independence in 1947.',
      svg: () => { const N = '#1B2A5C', O = '#E58A1F', P = '#E56B9B', D = '#7C1F4A', ar = 'M70,466 V190 Q70,164 92,160 Q90,124 126,118 Q130,84 168,82 Q182,50 216,52 Q238,44 250,20 Q262,44 284,52 Q318,50 332,82 Q370,84 374,118 Q410,124 408,160 Q430,164 430,190 V466 Z';
        const pet = (a, l, w, c) => `<path d="M250,318 C${250 - w},${318 - l * 0.4} ${250 - w * 0.7},${318 - l * 0.8} 250,${318 - l} C${250 + w * 0.7},${318 - l * 0.8} ${250 + w},${318 - l * 0.4} 250,318 Z" transform="rotate(${a} 250 318)" fill="${c}" stroke="${D}" stroke-width="5" stroke-linejoin="round"/>`;
        return `<path d="${ar}" fill="${O}" stroke="${O}" stroke-width="17" stroke-linejoin="round"/><path d="${ar}" fill="${N}" stroke="${W}" stroke-width="5" stroke-linejoin="round"/>
        <text x="250" y="146" font-family="FreeSans, Nirmala UI, Mangal, sans-serif" font-weight="bold" font-size="62" fill="${O}" text-anchor="middle">भारत</text>
        <path d="M74,322 H426 V374 H74 Z" fill="#2C6E8F"/><path d="M84,342 q20,-8 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0" fill="none" stroke="#9AD0E0" stroke-width="4"/>
        ${[[-74, 124], [74, 124]].map(([a, l]) => pet(a, l, 34, '#F4B6CE')).join('')}${[[-50, 138], [50, 138]].map(([a, l]) => pet(a, l, 36, P)).join('')}${[[-25, 146], [25, 146]].map(([a, l]) => pet(a, l, 36, '#F08FB4')).join('')}${pet(0, 150, 38, '#F7C6D9')}${baseball(250, 286, 34)}
        ${plate(374, 74, O, W, 'INDIA', N, 56, 44, 412, 18)}`; } },

    'wbc_phi_1904.png': { colors: ['#0038A8', '#CE1126'], about: 'The flag of the republic declared in 1898: a white triangle with three stars for Luzon, the Visayas and Mindanao, and a sun whose eight rays stand for the first provinces to rise against Spain. The United States ruled the islands by 1904 and banned the flag from 1907 to 1919.',
      svg: () => { const B = '#0038A8', R = '#CE1126', Y = '#FCC60E', hx = 'M130,44 H370 L476,226 L370,408 H130 L24,226 Z';
        const sun = [0, 1, 2, 3, 4, 5, 6, 7].map(i => [-9, 0, 9].map(d => `<path d="M-5,-38 L0,${d ? -64 : -76} L5,-38 Z" transform="translate(178 226) rotate(${i * 45 + d})" fill="${Y}" stroke="#8A6500" stroke-width="1"/>`).join('')).join('');
        return `<path d="${hx}" fill="${Y}" stroke="${Y}" stroke-width="17" stroke-linejoin="round"/><path d="${hx}" fill="${W}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><clipPath id="wph"><path d="${hx}"/></clipPath><g clip-path="url(#wph)"><rect x="20" y="40" width="460" height="186" fill="${B}"/><rect x="20" y="226" width="460" height="190" fill="${R}"/><path d="M130,44 L400,226 L130,408 L24,226 Z" fill="${W}"/></g>
        ${sun}${baseball(178, 226, 38, Y)}${[[144, 104], [144, 348], [336, 226]].map(([x, y]) => star(x, y, 23, Y)).join('')}
        <path d="M36,388 Q250,352 464,388 V458 Q250,422 36,458 Z" fill="${B}" stroke="${W}" stroke-width="13" stroke-linejoin="round"/><path d="M36,388 Q250,352 464,388 V458 Q250,422 36,458 Z" fill="${B}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><defs><path id="wpht" d="M46,440 Q250,404 454,440"/></defs><text ${SERIF} font-size="52" fill="${W}" text-anchor="middle"><textPath href="#wpht" startOffset="50%" textLength="370" lengthAdjust="spacingAndGlyphs">FILIPINAS</textPath></text>`; } },

    'wbc_ned_1904.png': { colors: ['#F36C21', '#21468B'], about: 'The Dutch lion in the orange of the royal house, batting a baseball, on a crest of the red, white and blue, one of the oldest tricolors in the world.',
      svg: () => { const O = '#F36C21', B = '#21468B', R = '#AE1C28', N = '#12233F', sh = 'M76,40 H424 V330 L250,470 L76,330 Z';
        return `<path d="${sh}" fill="${O}" stroke="${O}" stroke-width="30" stroke-linejoin="round"/><path d="${sh}" fill="${W}" stroke="${N}" stroke-width="7" stroke-linejoin="round"/><clipPath id="wnl"><path d="${sh}"/></clipPath><g clip-path="url(#wnl)"><rect x="70" y="30" width="360" height="84" fill="${R}"/><rect x="70" y="372" width="360" height="110" fill="${B}"/></g>
        <text x="250" y="95" ${SERIF} font-size="48" fill="${W}" text-anchor="middle" textLength="310" lengthAdjust="spacingAndGlyphs">NEDERLAND</text>
        ${lion(150, 146, 1.82, O, N, { outline: N, crown: '#E3B23C' })}${baseball(126, 184, 24)}<text x="250" y="424" ${SERIF} font-size="27" fill="${W}" text-anchor="middle" letter-spacing="2">1904</text>`; } },

    'wbc_tpe_1904.png': { colors: ['#2B6CB0', '#F2B632'], about: 'The yellow tiger of the Republic of Formosa, declared on the island in May 1895 to resist its handover to Japan and gone within months, on the blue of its flag with clouds at its feet. Japan ruled Taiwan in 1904, and would until 1945.',
      svg: () => { const B = '#2B6CB0', N = '#132F55', Y = '#F2B632', L = '#A9D3F0';
        const legs = ['M196,250 L184,300 L164,316', 'M228,258 L240,304 L222,320', 'M330,250 L352,290 L336,318', 'M304,256 L302,300 L284,318'], tail = 'M348,216 C392,214 412,180 388,154 C372,138 392,118 410,126';
        const st = (d, w, c) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`, body = 'M196,222 Q262,188 336,226';
        const cloud = (x, y) => `<path d="M${x - 44},${y} q-4,-22 18,-22 q8,-20 28,-12 q20,-8 24,14 q22,0 18,20 Z" fill="${L}" stroke="${N}" stroke-width="5" stroke-linejoin="round"/>`;
        return `<rect x="26" y="50" width="448" height="376" rx="56" fill="${N}"/><rect x="38" y="62" width="424" height="352" rx="46" fill="${Y}"/><rect x="48" y="72" width="404" height="332" rx="38" fill="${B}"/>
        ${legs.map(d => st(d, 40, N)).join('')}${st(tail, 28, N)}${st(body, 88, N)}${legs.map(d => st(d, 28, Y)).join('')}${st(tail, 16, Y)}${st(body, 74, Y)}
        <path d="M232,176 l6,30 M262,170 l4,34 M292,174 l2,32 M320,184 l-4,28 M236,244 l4,-18 M270,242 l2,-20 M302,246 l0,-18 M384,160 l14,-8 M392,186 l14,2" stroke="${N}" stroke-width="9" stroke-linecap="round"/>
        <path d="M108,154 L100,112 L138,128 Q156,122 174,128 L212,112 L204,154 Q222,196 200,226 Q156,258 112,226 Q90,196 108,154 Z" fill="${Y}" stroke="${N}" stroke-width="7" stroke-linejoin="round"/><path d="M128,212 Q156,190 184,212 Q180,236 156,238 Q132,236 128,212 Z" fill="${W}"/><path d="M144,196 H168 L156,210 Z" fill="#D7263D" stroke="${N}" stroke-width="3" stroke-linejoin="round"/><path d="M156,210 V220 M138,222 Q148,230 156,220 Q164,230 174,222" fill="none" stroke="${N}" stroke-width="5" stroke-linecap="round"/>
        <circle cx="132" cy="178" r="12" fill="${W}" stroke="${N}" stroke-width="4"/><circle cx="180" cy="178" r="12" fill="${W}" stroke="${N}" stroke-width="4"/><circle cx="132" cy="178" r="6" fill="${N}"/><circle cx="180" cy="178" r="6" fill="${N}"/><path d="M144,138 H168 M142,150 H170 M156,132 V162 M104,196 l14,4 M208,196 l-14,4 M108,214 l14,0 M204,214 l-14,0" stroke="${N}" stroke-width="6" stroke-linecap="round"/>
        ${cloud(130, 344)}${cloud(240, 346)}${cloud(352, 344)}${baseball(318, 122, 27)}
        <path d="M10,340 H490 V426 H10 Z" fill="${Y}" stroke="${N}" stroke-width="9" stroke-linejoin="round"/><text x="196" y="402" ${SANS} font-size="50" fill="${N}" text-anchor="middle" textLength="322" lengthAdjust="spacingAndGlyphs">FORMOSA</text><text x="424" y="400" ${CJK} font-size="48" fill="#C8202F" text-anchor="middle">臺灣</text>`; } },

    'wbc_idn_1904.png': { colors: ['#B3202A', '#5A3517'], about: 'A bell stupa from Borobudur, the great Javanese temple of the 9th century, with a baseball behind its lattice, on the red and white associated with the old Majapahit empire and bordered with parang batik. Nusantara is an old name for the islands, then the Dutch East Indies. Red and white became the flag of Indonesia at independence in 1945.',
      svg: () => { const R = '#B3202A', B = '#5A3517', C = '#F3E3C3', oc = 'M152,18 H348 L482,152 V348 L348,482 H152 L18,348 V152 Z', bell = 'M150,330 C146,250 176,182 232,172 H268 C324,182 354,250 350,330 Z';
        let dm = ''; for (let r = 0; r < 3; r++) for (let n = r > 1 ? 4 : 5, i = 0; i < n; i++) { const x = 250 + (i - (n - 1) / 2) * 34, y = 300 - r * 40; dm += `<path d="M${x},${y - 17} l14,17 l-14,17 l-14,-17 Z"/>`; }
        return `<defs><pattern id="wid" width="30" height="36" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><rect width="30" height="36" fill="${B}"/><path d="M8,0 q14,9 0,18 q-6,9 0,18" fill="none" stroke="${C}" stroke-width="6"/><circle cx="23" cy="18" r="3.5" fill="${C}"/></pattern></defs><path d="${oc}" fill="url(#wid)" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><g transform="translate(250 250) scale(0.83) translate(-250 -250)"><path d="${oc}" fill="${W}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><clipPath id="wid2"><path d="${oc}"/></clipPath><rect x="10" y="10" width="480" height="240" fill="${R}" clip-path="url(#wid2)"/></g>
        <path d="M238,172 L244,96 H256 L262,172 Z" fill="#A79B8A" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><rect x="226" y="150" width="48" height="26" rx="4" fill="#A79B8A" stroke="${K}" stroke-width="5"/>
        <path d="${bell}" fill="#A79B8A" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><clipPath id="wid3">${dm}</clipPath><g clip-path="url(#wid3)"><rect x="140" y="180" width="220" height="150" fill="#33261A"/>${baseball(250, 262, 54)}</g><g fill="none" stroke="${K}" stroke-width="4">${dm}</g>
        <path d="M128,330 H372 V350 H128 Z" fill="#8C8070" stroke="${K}" stroke-width="5"/>
        ${plate(352, 64, R, C, 'NUSANTARA', C, 44, 46, 408, 0, 350)}`; } },

    'wbc_cze_1904.png': { colors: ['#C8102E', '#FFFFFF'], about: 'The white two-tailed lion of Bohemia, crowned in gold on red, in a Gothic quatrefoil like the tracery of Prague\'s cathedral. The Czech lands belonged to Austria, but the lion\'s white and red were their colors. A blue wedge was added for Czechoslovakia in 1920.',
      svg: () => { const R = '#C8102E', Y = '#E3B23C', q = (r, c) => [[250, 150], [350, 250], [250, 350], [150, 250]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('') + `<rect x="150" y="150" width="200" height="200" fill="${c}"/>`;
        return `${q(138, K)}${q(131, Y)}${q(120, W)}${q(112, R)}
        ${lion(146, 92, 2.12, W, K, { outline: K, crown: Y, twoTails: true })}${baseball(110, 270, 26)}
        <path d="M56,372 L100,360 V434 L56,446 L74,410 Z M444,372 L400,360 V434 L444,446 L426,410 Z" fill="${R}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M92,354 H408 V428 H92 Z" fill="${W}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><text x="254" y="411" ${SERIF} font-size="54" fill="${R}" text-anchor="middle" letter-spacing="9">ČECHY</text>`; } },

    'wbc_tha_1904.png': { colors: ['#A51931', '#E3B23C'], about: 'The white elephant on red, the flag of Siam from the reign of King Mongkut until 1916, in a lotus bud. A white elephant was the sign of a great king. Siam was never colonized; it took its striped flag in 1917 and the name Thailand in 1939.',
      svg: () => { const R = '#A51931', Y = '#E3B23C', bud = 'M250,12 C290,74 452,140 452,290 C452,410 360,470 250,484 C140,470 48,410 48,290 C48,140 210,74 250,12 Z';
        return `<path d="${bud}" fill="${Y}" stroke="${K}" stroke-width="7"/><path d="${bud}" fill="${R}" stroke="${K}" stroke-width="5" transform="translate(250 262) scale(0.92) translate(-250 -262)"/><path d="${bud}" fill="none" stroke="${Y}" stroke-width="4" transform="translate(250 262) scale(0.86) translate(-250 -262)"/>
        <text x="250" y="152" font-family="Loma, Leelawadee UI, Tahoma, sans-serif" font-weight="bold" font-size="54" fill="${Y}" text-anchor="middle">สยาม</text>
        <path d="M196,340 V270 C196,208 238,186 300,190 C372,192 398,232 396,290 V340 H356 V304 Q320,316 280,304 V340 H240 V300 L236,340 Z" fill="${W}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M394,236 Q416,262 408,300" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/><path d="M408,298 l-6,14 l14,-2 Z" fill="${K}"/>
        <path d="M232,206 C212,172 158,172 136,206 C120,232 124,268 118,296 C114,316 98,314 98,300 L80,304 C80,340 132,346 142,304 C146,284 152,278 162,280 C196,286 226,262 232,206 Z" fill="${W}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M152,270 Q142,302 112,304" fill="none" stroke="${K}" stroke-width="15" stroke-linecap="round"/><path d="M152,270 Q142,302 114,303" fill="none" stroke="#FFF3D6" stroke-width="8" stroke-linecap="round"/>
        <path d="M198,200 C236,182 262,206 252,242 C244,274 218,282 206,262 C196,244 190,222 198,200 Z" fill="#F0E4E0" stroke="${K}" stroke-width="6"/><circle cx="160" cy="222" r="6" fill="${K}"/><path d="M204,332 h26 M248,332 h26 M362,332 h26" stroke="${Y}" stroke-width="7"/>${baseball(318, 246, 33)}
        <path d="M30,346 H470 L448,386 L470,426 H30 L52,386 Z" fill="${Y}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><text x="258" y="407" ${SERIF} font-size="58" fill="${R}" text-anchor="middle" letter-spacing="18">SIAM</text>`; } },

    'wbc_eng_1904.png': { colors: ['#CE1124', '#FFFFFF'], about: 'The red cross of Saint George, England\'s flag since the Middle Ages, with the Tudor rose that joined the houses of York and Lancaster, a baseball for its heart.',
      svg: () => { const R = '#CE1124', N = '#10234A', Y = '#E3B23C', G = '#2E7D32', sh = 'M84,50 H416 V250 Q416,392 250,470 Q84,392 84,250 Z';
        const ro = (r, d, c, off) => [0, 1, 2, 3, 4].map(i => { const a = (-90 + i * 72 + off) * Math.PI / 180; return `<circle cx="${(250 + d * Math.cos(a)).toFixed(1)}" cy="${(192 + d * Math.sin(a)).toFixed(1)}" r="${r}" fill="${c}" stroke="${K}" stroke-width="5"/>`; }).join('');
        return `<path d="${sh}" fill="${N}" stroke="${N}" stroke-width="32" stroke-linejoin="round"/><path d="${sh}" fill="${W}" stroke="${Y}" stroke-width="6" stroke-linejoin="round"/><clipPath id="wen"><path d="${sh}"/></clipPath><g clip-path="url(#wen)"><path d="M250,40 V480 M70,192 H430" stroke="${R}" stroke-width="62"/></g>
        ${[0, 1, 2, 3, 4].map(i => `<path d="M234,104 L250,70 L266,104 Z" transform="rotate(${36 + i * 72} 250 192)" fill="${G}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`).join('')}${ro(42, 56, '#B00E1E', 0)}<circle cx="250" cy="192" r="50" fill="#B00E1E"/>${ro(24, 34, W, 36)}${baseball(250, 192, 27, Y)}
        <path d="M22,354 L72,336 V402 L22,420 L44,384 Z M478,354 L428,336 V402 L478,420 L456,384 Z" fill="${R}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M64,330 H436 V404 H64 Z" fill="${N}" stroke="${Y}" stroke-width="6" stroke-linejoin="round"/><text x="250" y="385" ${SERIF} font-size="50" fill="${W}" text-anchor="middle" textLength="320" lengthAdjust="spacing">ENGLAND</text>`; } },

    'wbc_gre_1904.png': { colors: ['#0D5EAF', '#FFFFFF'], about: 'The white cross on blue of Greece, with the crown its flag carried under the kings, on a hoplite\'s round shield edged with a meander. The crown came off with the republic of 1924. Ellas is the country\'s name in Greek.',
      svg: () => { const B = '#0D5EAF', N = '#082F5A', Y = '#E3B23C'; let key = '';
        for (let i = 0; i < 24; i++) key += `<path d="M-27,14 V-14 H15 V7 H-9 V-3 M-27,14 H27" transform="rotate(${i * 15} 250 250) translate(250 40)" fill="none" stroke="${W}" stroke-width="5.5"/>`;
        return `<circle cx="250" cy="250" r="240" fill="${Y}"/><circle cx="250" cy="250" r="232" fill="${N}"/>${key}<circle cx="250" cy="250" r="186" fill="${B}" stroke="${Y}" stroke-width="7"/><clipPath id="wgr"><circle cx="250" cy="250" r="182"/></clipPath><path d="M250,60 V440 M60,222 H440" stroke="${W}" stroke-width="72" clip-path="url(#wgr)"/>
        ${crown(250, 268, 1.28, Y, '#8C1C2B')}${baseball(250, 118, 25)}
        <path d="M44,318 Q250,360 456,318 V392 Q250,434 44,392 Z" fill="${W}" stroke="${N}" stroke-width="8" stroke-linejoin="round"/><defs><path id="wgrt" d="M54,376 Q250,418 446,376"/></defs><text ${SERIF} font-size="58" fill="${B}" text-anchor="middle" letter-spacing="14"><textPath href="#wgrt" startOffset="51%">ΕΛΛΑΣ</textPath></text>`; } },

    'wbc_nzl_1904.png': { colors: ['#00247D', '#CC142B'], about: 'Two silver ferns around the flag made official in 1902: the Union Jack and the four red stars of the Southern Cross on blue. Aotearoa, the Māori name, runs beneath.',
      svg: () => { const N = '#00247D', D = '#0A1533', R = '#CC142B', V = '#E9EDF0'; let f = '';
        const pt = t => [250 - 214 * Math.sin(t), 246 + 214 * Math.cos(t)];
        for (let i = 0; i < 17; i++) { const t = 0.34 + i * 0.148, [x, y] = pt(t), l = 40 - Math.abs(i - 6) * 1.7, deg = t * 180 / Math.PI; for (const s of [-1, 1]) f += `<path d="M0,0 Q${s * l * 0.3},${-l * 0.7} ${s * l},${-l * 0.62} Q${s * l * 0.85},${l * 0.02} 0,0 Z" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(deg - 90).toFixed(1)})" fill="${V}" stroke="${D}" stroke-width="3" stroke-linejoin="round"/>`; }
        const stem = Array.from({ length: 24 }, (_, i) => pt(0.2 + i * 0.112).map(v => v.toFixed(1)).join(',')).join(' L'); f += `<path d="M${stem}" fill="none" stroke="${D}" stroke-width="9" stroke-linecap="round"/><path d="M${stem}" fill="none" stroke="${V}" stroke-width="4" stroke-linecap="round"/>`;
        const rs = (x, y, r) => star(x, y, r + 7, W) + star(x, y, r, R);
        return `${mirror(f)}<circle cx="250" cy="246" r="178" fill="${W}" stroke="${D}" stroke-width="5"/><clipPath id="wnz"><circle cx="250" cy="246" r="168"/></clipPath><g clip-path="url(#wnz)"><rect x="70" y="70" width="360" height="360" fill="${N}"/>${jack('wnzj', 82, 78, 168, 130)}<path d="M250,70 V208 H70" fill="none" stroke="${W}" stroke-width="6"/></g>
        ${rs(330, 136, 20)}${rs(284, 196, 20)}${rs(380, 182, 18)}${rs(332, 260, 20)}${baseball(170, 254, 32)}
        <path d="M26,300 H474 V366 H26 Z" fill="${D}" stroke="${V}" stroke-width="7" stroke-linejoin="round"/><text x="250" y="349" ${SANS} font-size="44" fill="${W}" text-anchor="middle" textLength="410" lengthAdjust="spacingAndGlyphs">NEW ZEALAND</text><text x="251" y="389" ${SANS} font-size="17" fill="${W}" text-anchor="middle" letter-spacing="2">AOTEAROA</text>`; } },
  };
};
