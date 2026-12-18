// World Baseball Classic country crests (CLASSIC.md): wbc_<abbr>_<first year used>.png, built from the country's flag
// of the time in its region's style. make.js passes in its drawing helpers and adds these to LOGOS.
module.exports = ({ ring, star, baseball, seams, gulfBadge, SERIF, SANS, SHIELD }) => {
  const K = '#111', W = '#fff';
  const CJK = 'font-family="WenQuanYi Zen Hei, Malgun Gothic, Microsoft YaHei, Yu Gothic, sans-serif" font-weight="bold"';
  const nStar = (cx, cy, r, n, inner, fill, extra = '') => {
    const p = []; for (let i = 0; i < 2 * n; i++) { const a = -Math.PI / 2 + i * Math.PI / n, q = i % 2 ? r * inner : r; p.push(`${(cx + q * Math.cos(a)).toFixed(1)},${(cy + q * Math.sin(a)).toFixed(1)}`); }
    return `<polygon points="${p.join(' ')}" fill="${fill}" ${extra}/>`;
  };
  const mirror = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;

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
  };
};
