// League marks for the 1969 realignment (CLAUDE.md, "Division and league mark redesigns"): the league badge and the two
// sub-league globes redrawn together as one set, the six new divisions, and the four whose mix of clubs changed.
// Each division keeps its own region's style and a frame of its own; the site picks the mark by season.
module.exports = ({ star, baseball, SERIF, SANS }) => {
  const K = '#111', W = '#fff', out = {};
  const t = (s, x, y, size, fill, o = {}) => `<text x="${x}" y="${y}" ${o.serif ? SERIF : SANS} font-size="${size}" fill="${fill}" text-anchor="middle"${o.ls ? ` letter-spacing="${o.ls}"` : ''}${o.len ? ` textLength="${o.len}" lengthAdjust="spacingAndGlyphs"` : ''}${o.line ? ` stroke="${o.line}" stroke-width="${o.w || 6}" paint-order="stroke" stroke-linejoin="round"` : ''}${o.font ? ` font-family="${o.font}"` : ''}>${s}</text>`;
  const P = (cx, cy, r, a) => [(cx + r * Math.cos(a)).toFixed(1), (cy + r * Math.sin(a)).toFixed(1)];
  const rad = d => d * Math.PI / 180;

  // ---------- The league set: one rounded square, a hatband across it, flat late-sixties lettering ----------
  // The panel is cream; the hatband (the boater's own band) runs through every mark of the set.
  const PANEL = 'M62,124 A62,62 0 0 1 124,62 H376 A62,62 0 0 1 438,124 V326 H62 Z';
  const leagueFrame = (frame, main, band, stripe, art, name, nameSize, nameLen, sub, id) => `
    <rect data-edge="" x="14" y="14" width="472" height="472" rx="106" fill="${frame}" stroke="${K}" stroke-width="7"/>
    <rect x="34" y="34" width="432" height="432" rx="88" fill="${main}"/>
    <clipPath id="lp${id}"><path d="${PANEL}"/></clipPath>
    <path d="${PANEL}" fill="#F7F1E1"/><g clip-path="url(#lp${id})">${art}</g><path d="${PANEL}" fill="none" stroke="${K}" stroke-width="5"/>
    <clipPath id="lb${id}"><rect x="34" y="34" width="432" height="432" rx="88"/></clipPath>
    <g clip-path="url(#lb${id})"><rect x="30" y="326" width="440" height="36" fill="${band}"/><rect x="30" y="338" width="440" height="10" fill="${stripe}"/></g>
    <path d="M34,326 H466 M34,362 H466" stroke="${K}" stroke-width="4"/>
    ${t(name, 250, 418, nameSize, W, { len: nameLen, ls: 2 })}
    ${sub.length > 16 ? t(sub, 250, 447, 17, frame === '#C8102E' ? '#F7F1E1' : frame, { len: 290 }) : t(sub, 250, 448, 19, frame, { ls: 5 })}`;

  out['strawhat_baseball_league_1969.png'] = { colors: ['#14213D', '#C8102E'],
    about: 'The straw boater on a baseball, the league\'s mark since 1871, redrawn flat and bold in a rounded square for the realignment of 1969, when the league settled into twenty twelve-club divisions. The boater\'s red band runs across the badge, and the two sub-league globes were redrawn with it as one set.',
    svg: () => { const N = '#14213D', R = '#C8102E', S = '#E8C872', SD = '#B8913A';
      let weave = ''; for (let i = 0; i < 6; i++) weave += `<path d="M${180 + i * 25},150 l10,-7 l10,7" fill="none" stroke="${SD}" stroke-width="3"/>`;
      const art = `<circle cx="250" cy="250" r="150" fill="#EAD9AE"/>${star(110, 110, 13, R)}${star(390, 110, 13, R)}`
        + baseball(250, 262, 78, K)
        + `<ellipse cx="250" cy="200" rx="158" ry="26" fill="${S}" stroke="${K}" stroke-width="5"/>
        <path d="M170,198 V134 C170,120 330,120 330,134 V198 Z" fill="${S}" stroke="${K}" stroke-width="5"/>
        <ellipse cx="250" cy="132" rx="80" ry="12" fill="#F2D88E" stroke="${K}" stroke-width="4"/>${weave}
        <rect x="170" y="164" width="160" height="26" fill="${R}" stroke="${K}" stroke-width="4"/><rect x="170" y="172" width="160" height="7" fill="${N}"/>`;
      return leagueFrame(S, N, R, N, art, 'STRAWHAT', 62, 330, 'BASEBALL LEAGUE', 'L') + t('EST. 1871', 250, 351, 17, W, { ls: 4 }); } };

  // The globes: the old maps, turned flat, with a baseball in orbit around them, the space age of 1969.
  const globe = (land, sea, grid, orbit) => {
    let g = '';
    for (const r of [44, 88]) g += `<ellipse cx="250" cy="200" rx="${r}" ry="118" fill="none" stroke="${grid}" stroke-width="2.5"/>`;
    for (const y of [140, 200, 260]) { const h = Math.sqrt(118 * 118 - (y - 200) ** 2); g += `<path d="M${(250 - h).toFixed(1)},${y} H${(250 + h).toFixed(1)}" stroke="${grid}" stroke-width="2.5"/>`; }
    return `<clipPath id="gl"><circle cx="250" cy="200" r="118"/></clipPath>
      <path d="M86,236 A176,52 0 0 1 414,164" fill="none" stroke="${orbit}" stroke-width="9" stroke-linecap="round" transform="rotate(-14 250 200)"/>
      <circle cx="250" cy="200" r="118" fill="${sea}"/><g clip-path="url(#gl)">${g}<g transform="translate(0 -36)">${land}</g></g>
      <circle cx="250" cy="200" r="118" fill="none" stroke="${K}" stroke-width="6"/>
      <path d="M414,164 A176,52 0 0 1 86,236" fill="none" stroke="${orbit}" stroke-width="9" stroke-linecap="round" transform="rotate(-14 250 200)"/>
      ${baseball(408, 132, 24, K)}`;
  };
  const AMERICAS = 'M196,150 C176,160 166,186 176,206 C186,222 204,220 214,232 C226,246 222,262 232,278 C244,296 252,322 262,350 C270,330 278,306 290,290 C300,276 312,266 304,250 C296,236 278,238 270,226 C262,212 270,196 262,182 C252,166 230,146 196,150 Z M210,118 C226,108 260,112 274,126 C258,132 236,130 222,138 C214,132 208,126 210,118 Z';
  const WORLD = 'M196,140 C214,128 240,132 252,144 C268,132 300,132 322,146 C340,158 350,178 336,192 C322,204 300,196 290,208 C282,220 296,236 284,246 C274,254 260,246 252,236 C244,226 232,232 226,222 C220,212 206,214 198,204 C188,190 182,160 196,140 Z M214,226 C230,224 250,236 258,256 C266,276 262,304 248,326 C238,342 230,350 224,336 C216,318 220,296 212,280 C204,264 196,250 200,238 C204,230 208,226 214,226 Z M314,300 C330,294 350,302 350,316 C342,328 322,328 314,316 Z';

  out['sub_americas_1969.png'] = { colors: ['#14213D', '#C8102E'],
    about: 'The Americas globe, redrawn with the league badge in 1969 as one set: the western hemisphere in flat color with a baseball in orbit, for the year men reached the moon, and the boater\'s red band across the bottom.',
    svg: () => { const N = '#14213D', R = '#C8102E';
      return leagueFrame(R, N, R, N, globe(`<path d="${AMERICAS}" fill="#4C8F4A" stroke="${K}" stroke-width="3"/>`, '#BFD9EF', '#8DB5D8', N), 'AMERICAS', 58, 340, 'STRAWHAT BASEBALL LEAGUE', 'A'); } };

  out['sub_world_1969.png'] = { colors: ['#0F4D3A', '#D4AF37'],
    about: 'The World globe, redrawn with the league badge in 1969 as one set: Europe, Africa and Asia in flat color with a baseball in orbit, for the year men reached the moon, and the boater\'s band in gold across the bottom.',
    svg: () => { const G = '#0F4D3A', Y = '#D4AF37';
      return leagueFrame(Y, G, Y, G, globe(`<path d="${WORLD}" fill="#C9A24A" stroke="${K}" stroke-width="3"/>`, '#CFE6DA', '#9CC7B2', G), 'WORLD', 66, 0, 'STRAWHAT BASEBALL LEAGUE', 'W'); } };

  // ---------- The six new divisions ----------
  out['div_atlantic_coast.png'] = { colors: ['#1F3A6B', '#C8102E'],
    about: 'The shield of the Interstate highways, whose I-95 was being built down the Atlantic coast from Washington to Miami in the 1960s, with a brown pelican gliding over the sea at sunrise. The Mid-Atlantic and Southeast divisions became the Atlantic Coast in the 1969 realignment.',
    svg: () => { const B = '#1F3A6B', R = '#C8102E', O = '#F2A33B';
      const S = 'M58,70 C120,40 190,40 250,70 C310,40 380,40 442,70 C454,150 456,230 432,306 C404,392 334,440 250,472 C166,440 96,392 68,306 C44,230 46,150 58,70 Z';
      const pelican = `<path d="M246,240 C236,194 214,160 172,136 C184,176 194,212 212,248 Z" fill="${B}"/><path d="M180,252 L146,262 L180,266 Z" fill="${B}"/><ellipse cx="238" cy="254" rx="66" ry="22" fill="${B}" transform="rotate(-6 238 254)"/>
        <path d="M284,246 C300,232 298,216 312,208 C326,200 340,208 342,220 L336,232 C324,234 316,240 306,254 Z" fill="${B}"/><path d="M334,210 L414,236 L408,242 L338,228 Z M338,228 Q372,252 408,242 L340,234 Z" fill="${B}"/><circle cx="328" cy="214" r="3.5" fill="${O}"/>
        <path d="M256,256 C210,224 160,206 92,206 C130,228 168,252 210,270 Z" fill="${B}"/>`;
      let waves = ''; for (let y = 300; y < 400; y += 22) waves += `<path d="M60,${y} ${Array.from({ length: 10 }, (_, i) => `q20,-10 40,0`).join(' ')}" fill="none" stroke="#9FC5E8" stroke-width="4"/>`;
      return `<path data-edge="" d="${S}" fill="${W}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
        <clipPath id="ac"><path d="${S}" transform="translate(250 262) scale(0.93) translate(-250 -262)"/></clipPath>
        <g clip-path="url(#ac)"><rect x="0" y="0" width="500" height="150" fill="${R}"/><rect x="0" y="150" width="500" height="340" fill="${B}"/>
          <rect x="0" y="158" width="500" height="132" fill="#FBE3B0"/><circle cx="250" cy="290" r="86" fill="${O}"/>${pelican}
          <rect x="0" y="290" width="500" height="200" fill="${B}"/>${waves}</g>
        <path d="${S}" fill="none" stroke="${W}" stroke-width="5" transform="translate(250 262) scale(0.93) translate(-250 -262)"/>
        ${t('ATLANTIC COAST', 250, 130, 34, W, { len: 300 })}
        ${t('DIVISION', 250, 410, 26, W, { ls: 6 })}${t('SBL', 250, 440, 18, '#9FC5E8', { ls: 6 })}`; } };

  out['div_southwest.png'] = { colors: ['#B5261E', '#F2C14E'],
    about: 'The Zia sun of the Pueblo people, four rays to each side, around a desert of red mesas and a saguaro under the lone star of Texas. The Texas division grew into the Southwest in the 1969 realignment, as clubs from Denver to Phoenix and Las Vegas joined.',
    svg: () => { const R = '#B5261E', Y = '#F2C14E', TQ = '#2BA3A0', SA = '#F6E3B8', GN = '#3E7D3A';
      let rays = '';
      for (let q = 0; q < 4; q++) for (const [off, len] of [[-45, 118], [-15, 140], [15, 140], [45, 118]])
        rays += `<rect data-edge="" x="${250 + off - 9}" y="${150 - len}" width="18" height="${len}" rx="4" fill="${R}" stroke="${K}" stroke-width="4" transform="rotate(${q * 90} 250 250)"/>`;
      const scene = `<rect x="100" y="100" width="300" height="300" fill="#F7D8A0"/><rect x="100" y="100" width="300" height="70" fill="#F9E9C6"/>
        <path d="M100,256 H132 V222 H200 V256 H226 L240,240 H300 V214 H352 V256 H400 V300 H100 Z" fill="#C0532E" stroke="${K}" stroke-width="3"/>
        <rect x="100" y="256" width="300" height="140" fill="#E2B072"/>
        <path d="M168,282 V196 C168,184 186,184 186,196 V282 M168,236 H152 V210 C152,200 140,200 140,210 V244 H168 M186,224 H200 V200 C200,190 212,190 212,200 V234 H186" fill="${GN}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>
        ${star(300, 164, 30, Y).replace('/>', ` stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`)}`;
      return `${rays}<circle data-edge="" cx="250" cy="250" r="160" fill="${TQ}" stroke="${K}" stroke-width="6"/>
        <clipPath id="sw"><circle cx="250" cy="250" r="146"/></clipPath><g clip-path="url(#sw)">${scene}
          <rect x="90" y="290" width="320" height="54" fill="${R}"/><rect x="90" y="290" width="320" height="54" fill="none" stroke="${K}" stroke-width="4"/></g>
        <circle cx="250" cy="250" r="146" fill="none" stroke="${K}" stroke-width="4"/>
        ${t('SOUTHWEST', 250, 330, 36, W, { serif: 1, len: 232 })}${t('DIVISION', 250, 372, 16, K, { ls: 6 })}`; } };

  out['div_northern_cone.png'] = { colors: ['#0F5E46', '#E0B43C'],
    about: 'A gold pectoral in the style of the Quimbaya and Muisca goldsmiths, set on emerald green, with the Muisca raft of El Dorado that carried the gilded chief onto Lake Guatavita. The Northern Cone was formed in the 1969 realignment from the clubs of Venezuela, Colombia, Peru and their neighbours, lettered in Spanish.',
    svg: () => { const G = '#E0B43C', GD = '#9C7420', E = '#0F5E46', ED = '#0A4433';
      const body = 'M112,92 H388 C418,92 432,118 426,148 L402,420 C398,446 378,462 352,462 H148 C122,462 102,446 98,420 L74,148 C68,118 82,92 112,92 Z';
      const spiral = (cx, cy, s) => `<circle data-edge="" cx="${cx}" cy="${cy}" r="46" fill="${G}" stroke="${K}" stroke-width="6"/><path d="M${cx},${cy} m0,-6 a6,6 0 1 ${s} 0,12 a12,12 0 1 ${s} 0,-24 a18,18 0 1 ${s} 0,36 a26,26 0 1 ${s} 0,-52" fill="none" stroke="${GD}" stroke-width="5"/>`;
      let dots = ''; for (let i = 0; i < 26; i++) dots += `<circle cx="${112 + i * 11}" cy="108" r="3.5" fill="${GD}"/>`;
      const raft = `<path d="M150,284 H350 L336,304 H164 Z" fill="${G}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
        ${[170, 196, 304, 330].map(x => `<path d="M${x},284 V250 M${x - 8},250 H${x + 8} M${x - 6},262 L${x},244 L${x + 6},262" stroke="${G}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="${x}" cy="238" r="7" fill="${G}"/>`).join('')}
        <path d="M226,284 L234,206 H266 L274,284 Z" fill="${G}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
        <rect x="236" y="176" width="28" height="30" fill="${G}" stroke="${K}" stroke-width="4"/>
        <path d="M222,178 L232,140 L242,170 L250,132 L258,170 L268,140 L278,178 Z" fill="${G}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M242,190 h6 M252,190 h6 M244,198 H256" stroke="${K}" stroke-width="3"/>
        <path d="M140,312 q20,-8 40,0 t40,0 t40,0 t40,0 t40,0 t40,0" fill="none" stroke="#7FC3A8" stroke-width="4"/>`;
      return spiral(98, 96, 1) + spiral(402, 96, 0) + `<path data-edge="" d="${body}" fill="${G}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
        <path d="M120,118 H380 C396,118 404,132 401,150 L382,330 H118 L99,150 C96,132 104,118 120,118 Z" fill="${E}" stroke="${GD}" stroke-width="4"/>${dots}${raft}
        <rect x="104" y="342" width="292" height="62" fill="${ED}" stroke="${K}" stroke-width="4"/>
        ${t('CONO NORTE', 250, 386, 38, G, { serif: 1, len: 260 })}${t('DIVISIÓN · SBL', 250, 438, 18, ED, { ls: 5 })}`; } };

  out['div_southern_cone.png'] = { colors: ['#74ACDF', '#F2B233'],
    about: 'The Sol de Mayo, the sun with straight and wavy rays on the flags of Argentina and Uruguay, around a gaucho\'s mate gourd and its silver bombilla on the open pampas. The Southern Cone was formed in the 1969 realignment from the clubs of Argentina, Uruguay, Chile, Paraguay and southern Brazil, lettered in Spanish.',
    svg: () => { const C = '#74ACDF', Y = '#F2B233', BR = '#8A5A2E', N = '#14306B';
      let rays = '';
      for (let i = 0; i < 32; i++) {
        const a = rad(i * 11.25 - 90);
        if (i % 2 === 0) { const [x1, y1] = P(250, 250, 236, a), [x2, y2] = P(250, 250, 160, a - 0.075), [x3, y3] = P(250, 250, 160, a + 0.075); rays += `<path d="M${x1},${y1} L${x2},${y2} L${x3},${y3} Z" fill="${Y}" stroke="${BR}" stroke-width="3" stroke-linejoin="round"/>`; }
        else rays += `<path d="M-9,-160 C-16,-178 2,-188 -6,-204 C-12,-216 6,-218 0,-226 C14,-214 0,-204 8,-190 C16,-176 4,-168 9,-160 Z" fill="${Y}" stroke="${BR}" stroke-width="3" transform="translate(250 250) rotate(${i * 11.25})"/>`;
      }
      const mate = `<path d="M318,112 L262,214" stroke="#C9CDD2" stroke-width="9" stroke-linecap="round"/><path d="M318,112 L262,214" stroke="${K}" stroke-width="2" fill="none" opacity="0.4"/>
        <path d="M222,196 C214,214 196,226 196,256 C196,292 220,312 250,312 C280,312 304,292 304,256 C304,226 286,214 278,196 Z" fill="${BR}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M216,186 H284 V202 H216 Z" fill="#C9CDD2" stroke="${K}" stroke-width="4"/><path d="M204,250 H296" stroke="#C9CDD2" stroke-width="8"/>
        ${[214, 236, 258, 280].map(x => `<circle cx="${x + 3}" cy="250" r="3" fill="${K}"/>`).join('')}
        <path d="M230,312 L226,326 H274 L270,312" fill="#C9CDD2" stroke="${K}" stroke-width="4"/>`;
      return `<circle data-edge="" cx="250" cy="250" r="240" fill="none"/>${rays}<circle cx="250" cy="250" r="164" fill="${Y}" stroke="${BR}" stroke-width="5"/>
        <circle cx="250" cy="250" r="150" fill="${C}" stroke="${K}" stroke-width="4"/>
        <clipPath id="sc"><circle cx="250" cy="250" r="148"/></clipPath>
        <g clip-path="url(#sc)"><path d="M90,276 C160,266 340,268 410,276 V420 H90 Z" fill="#7BAA4A"/><path d="M90,276 C160,266 340,268 410,276" fill="none" stroke="#4E7A2E" stroke-width="4"/><g transform="translate(0 -26)">${mate}</g>
          <rect x="90" y="296" width="320" height="50" fill="${N}"/><path d="M90,298 H410 M90,344 H410" stroke="${W}" stroke-width="4"/></g>
        ${t('CONO SUR', 250, 334, 32, W, { serif: 1, len: 196 })}${t('DIVISIÓN', 250, 374, 15, N, { ls: 6 })}`; } };

  out['div_western_seas.png'] = { colors: ['#1F4E8C', '#B8862E'],
    about: 'A mariner\'s astrolabe, the brass ring by which Portuguese and Spanish pilots read their latitude on the open Atlantic, around a sea serpent off the old charts, painted in azulejo blue. The Iberia division became the Western Seas in the 1969 realignment, taking in Casablanca and the open Atlantic.',
    svg: () => { const B = '#1F4E8C', BL = '#6E9CD2', BR = '#B8862E', BD = '#7A5718', C = '#F7F4EC';
      let ticks = ''; for (let i = 0; i < 72; i++) { const a = rad(i * 5), [x1, y1] = P(250, 262, 210, a), [x2, y2] = P(250, 262, i % 6 ? 200 : 190, a); ticks += `<path d="M${x1},${y1} L${x2},${y2}" stroke="${BD}" stroke-width="${i % 6 ? 2 : 4}"/>`; }
      const serpent = `<path d="M108,290 C120,214 178,214 194,290 M220,290 C236,222 290,222 304,290" fill="none" stroke="${B}" stroke-width="26" stroke-linecap="round"/>
        <path d="M108,290 C120,214 178,214 194,290 M220,290 C236,222 290,222 304,290" fill="none" stroke="${BL}" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 12"/>
        ${[[132, 236], [151, 226], [170, 234], [246, 242], [262, 232], [280, 240]].map(([x, y]) => `<path d="M${x - 8},${y} L${x},${y - 20} L${x + 8},${y} Z" fill="${B}"/>`).join('')}
        <path d="M330,290 C328,250 340,210 370,190" fill="none" stroke="${B}" stroke-width="26" stroke-linecap="round"/>
        <path d="M352,198 C364,170 398,164 414,176 C426,186 420,200 404,202 L420,214 C404,222 384,218 372,212 Z" fill="${B}" stroke="${B}" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="392" cy="184" r="5" fill="${C}"/><path d="M372,170 L362,146 L384,166 Z M386,166 L384,140 L398,164 Z" fill="${B}"/>`;
      let curls = ''; for (let row = 0; row < 3; row++) for (let x = 80 + (row % 2) * 30; x < 430; x += 60) curls += `<path d="M${x},${300 + row * 26} c10,-16 34,-16 40,0 c-8,-6 -18,-4 -18,6" fill="none" stroke="${C}" stroke-width="4" stroke-linecap="round"/>`;
      return `<circle data-edge="" cx="250" cy="30" r="22" fill="none" stroke="${BR}" stroke-width="12"/><circle cx="250" cy="30" r="22" fill="none" stroke="${K}" stroke-width="2"/>
        <rect x="236" y="44" width="28" height="22" rx="4" fill="${BR}" stroke="${K}" stroke-width="4"/>
        <circle data-edge="" cx="250" cy="262" r="224" fill="${BR}" stroke="${K}" stroke-width="7"/><circle cx="250" cy="262" r="184" fill="${C}" stroke="${K}" stroke-width="5"/>${ticks}
        <clipPath id="ws"><circle cx="250" cy="262" r="182"/></clipPath>
        <g clip-path="url(#ws)">${star(170, 150, 18, B)}${star(330, 120, 10, BL)}<path d="M250,80 V446 M68,262 H432" stroke="${BL}" stroke-width="3" opacity="0.6"/>${serpent}<rect x="60" y="290" width="380" height="180" fill="${B}"/>${curls}</g>
        <path d="M72,378 L104,364 V420 L72,432 L90,404 Z M428,378 L396,364 V420 L428,432 L410,404 Z" fill="${BD}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M98,362 Q250,384 402,362 V416 Q250,438 98,416 Z" fill="${C}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
        ${t('WESTERN SEAS', 250, 409, 30, B, { serif: 1, len: 272 })}${t('DIVISION', 250, 468, 17, C, { ls: 6 })}`; } };

  out['div_indian_ocean.png'] = { colors: ['#0B3C5D', '#E3A33B'],
    about: 'A boteh, the curled paisley of Persian and Indian textiles, framing a dhow running before the monsoon under a pearl of a moon, with the name in Arabic and English. Arabia became the Indian Ocean in the 1969 realignment, as Tehran, Delhi, Mumbai and the clubs of South Asia joined the Gulf.',
    svg: () => { const N = '#0B3C5D', O = '#E3A33B', C = '#F6EAD0', TL = '#2F8F9D', R = '#B5261E';
      const boteh = 'M240,478 C112,478 32,384 40,270 C50,152 156,98 268,94 C338,90 388,62 404,18 C434,60 446,110 436,166 C448,270 426,396 336,452 C304,470 272,478 240,478 Z';
      let dots = ''; for (let i = 0; i < 46; i++) { const a = rad(i * 7.8); dots += `<circle cx="${(244 + 168 * Math.cos(a)).toFixed(1)}" cy="${(290 + 160 * Math.sin(a)).toFixed(1)}" r="4" fill="${O}"/>`; }
      const dhow = `<path d="M176,282 H322 C314,300 294,310 250,310 C206,310 186,300 176,282 Z" fill="#8A5A2E" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M322,282 L344,266" stroke="#8A5A2E" stroke-width="6" stroke-linecap="round"/>
        <path d="M246,282 V176" stroke="${K}" stroke-width="5"/><path d="M196,172 L330,270" stroke="${K}" stroke-width="4"/>
        <path d="M204,180 C258,186 304,224 324,264 L248,270 Z" fill="${C}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M246,176 L262,170 L246,166" fill="${R}"/>`;
      return `<path data-edge="" d="${boteh}" fill="${N}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
        <path d="${boteh}" fill="none" stroke="${O}" stroke-width="5" transform="translate(240 290) scale(0.94) translate(-240 -290)"/>
        <circle cx="398" cy="74" r="10" fill="${O}"/><circle cx="414" cy="114" r="7" fill="${O}"/>
        ${dots}<circle cx="244" cy="290" r="150" fill="${C}" stroke="${O}" stroke-width="6"/>
        <clipPath id="io"><circle cx="244" cy="290" r="147"/></clipPath>
        <g clip-path="url(#io)"><rect x="90" y="140" width="320" height="160" fill="#F8E6BE"/><circle cx="306" cy="200" r="26" fill="#FFFDF6" stroke="${O}" stroke-width="4"/>
          <path d="M110,200 C150,186 170,196 196,188" fill="none" stroke="${TL}" stroke-width="4" stroke-linecap="round"/>${dhow}
          <rect x="90" y="300" width="320" height="160" fill="${TL}"/><path d="M100,320 q18,-10 36,0 t36,0 t36,0 t36,0 t36,0 t36,0 t36,0 t36,0" fill="none" stroke="${C}" stroke-width="4"/>
          </g>
        <path d="M58,338 L94,326 V410 L58,422 L78,380 Z M430,338 L394,326 V410 L430,422 L410,380 Z" fill="${O}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>
        <rect x="88" y="320" width="312" height="94" rx="6" fill="${C}" stroke="${K}" stroke-width="5"/><rect x="96" y="328" width="296" height="78" rx="3" fill="none" stroke="${O}" stroke-width="3"/>
        ${t('المحيط الهندي', 244, 362, 28, N, { font: 'DejaVu Sans, sans-serif' })}
        ${t('INDIAN OCEAN', 244, 396, 28, N, { serif: 1, len: 236 })}`; } };

  // ---------- The four redrawn divisions: same symbol, a new frame and lettering ----------
  out['div_great_lakes_1969.png'] = { colors: ['#C8102E', '#14213D'],
    about: 'The Great Lakes life ring, now in an eight-sided porthole of riveted steel, around a lake freighter, the long ore boats that carried iron to the mills of Detroit, Cleveland and Chicago. Redrawn in the 1969 realignment, when the division grew to twelve clubs.',
    svg: () => { const R = '#C8102E', N = '#14213D', S = '#9AA6B0', L = '#2F6DB5';
      const oct = r => Array.from({ length: 8 }, (_, i) => P(250, 250, r, rad(22.5 + i * 45)).join(',')).join(' ');
      const bolts = Array.from({ length: 8 }, (_, i) => { const [x, y] = P(250, 250, 214, rad(i * 45)); return `<circle cx="${x}" cy="${y}" r="8" fill="${S}" stroke="${K}" stroke-width="3"/>`; }).join('');
      const seg = [0, 1, 2, 3].map(k => { const a0 = rad(k * 90 - 18 + 45), a1 = rad(k * 90 + 18 + 45), [x1, y1] = P(250, 256, 132, a0), [x2, y2] = P(250, 256, 132, a1), [x3, y3] = P(250, 256, 90, a1), [x4, y4] = P(250, 256, 90, a0);
        return `<path d="M${x1},${y1} A132,132 0 0 1 ${x2},${y2} L${x3},${y3} A90,90 0 0 0 ${x4},${y4} Z" fill="${R}"/>`; }).join('');
      const laker = `<path d="M178,268 H330 L322,286 H184 Z" fill="${R}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><rect x="178" y="258" width="152" height="12" fill="${N}" stroke="${K}" stroke-width="3"/>
        <rect x="186" y="238" width="22" height="20" fill="${W}" stroke="${K}" stroke-width="3"/><rect x="292" y="242" width="28" height="16" fill="${W}" stroke="${K}" stroke-width="3"/><rect x="300" y="226" width="10" height="16" fill="${N}" stroke="${K}" stroke-width="2"/>
        ${[220, 240, 260, 280].map(x => `<rect x="${x}" y="252" width="14" height="6" fill="${S}"/>`).join('')}`;
      return `<polygon data-edge="" points="${oct(244)}" fill="${N}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><polygon points="${oct(226)}" fill="none" stroke="${S}" stroke-width="5"/>${bolts}
        ${t('GREAT LAKES', 250, 112, 38, W, { len: 270 })}
        <circle cx="250" cy="256" r="132" fill="${W}" stroke="${K}" stroke-width="5"/>${seg}<circle cx="250" cy="256" r="90" fill="${L}" stroke="${K}" stroke-width="5"/>
        <clipPath id="gl69"><circle cx="250" cy="256" r="88"/></clipPath><g clip-path="url(#gl69)"><rect x="150" y="150" width="200" height="130" fill="#DCEBF7"/>${laker}<path d="M160,296 q15,-8 30,0 t30,0 t30,0 t30,0 t30,0 t30,0" fill="none" stroke="#DCEBF7" stroke-width="4"/></g>
                ${t('DIVISION', 250, 420, 22, W, { ls: 8 })}`; } };

  out['div_heartland_1969.png'] = { colors: ['#8B1E1E', '#E3C878'], about: 'The Heartland\'s barn quilt, now hung where they really hang, on the gable of a red barn: a star block in gold and green around a sheaf of wheat. Redrawn in the 1969 realignment, when the division grew to twelve clubs.',
    svg: () => { const R = '#8B1E1E', Y = '#E3C878', G = '#2E5E3A', C = '#F6EEDC', RD = '#5E1212';
      const barn = 'M250,18 L478,176 V476 H22 V176 Z';
      let boards = ''; for (let x = 46; x < 470; x += 26) boards += `<path d="M${x},150 V476" stroke="${RD}" stroke-width="2.5"/>`;
      const tri = (pts, f) => `<polygon points="${pts}" fill="${f}" stroke="${K}" stroke-width="3"/>`;
      const q = 104, cx = 250, cy = 222; // quilt block of 208, a star of eight points
      const block = `<rect x="${cx - q}" y="${cy - q}" width="${2 * q}" height="${2 * q}" fill="${C}" stroke="${K}" stroke-width="6"/>`
        + [0, 90, 180, 270].map(a => `<g transform="rotate(${a} ${cx} ${cy})">${tri(`${cx - 35},${cy - 35} ${cx},${cy - q} ${cx},${cy - 35}`, Y)}${tri(`${cx + 35},${cy - 35} ${cx},${cy - q} ${cx},${cy - 35}`, G)}${tri(`${cx - q},${cy - q} ${cx - 35},${cy - q} ${cx - q},${cy - 35}`, R)}</g>`).join('')
        + `<rect x="${cx - 35}" y="${cy - 35}" width="70" height="70" fill="${Y}" stroke="${K}" stroke-width="3"/>`;
      const wheat = [-16, 0, 16].map(dx => `<path d="M${cx + dx * 0.3},${cy + 32} Q${cx + dx},${cy} ${cx + dx * 1.4},${cy - 30}" fill="none" stroke="${RD}" stroke-width="3.5"/>${[0, 1, 2].map(k => `<ellipse cx="${cx + dx * (1.05 + k * 0.12)}" cy="${cy - 2 - k * 10}" rx="4.5" ry="8" fill="${R}"/>`).join('')}`).join('');
      return `<path data-edge="" d="${barn}" fill="${R}" stroke="${K}" stroke-width="8" stroke-linejoin="round"/>
        <clipPath id="hb"><path d="${barn}"/></clipPath><g clip-path="url(#hb)">${boards}</g>
        <path d="M250,40 L456,184 M250,40 L44,184" stroke="${C}" stroke-width="9" stroke-linecap="round"/>${block}${wheat}
        <rect x="70" y="352" width="360" height="62" fill="${C}" stroke="${K}" stroke-width="5"/>
        ${t('HEARTLAND', 250, 398, 40, R, { len: 300 })}
        ${t('DIVISION', 250, 450, 20, C, { ls: 8 })}`; } };

  out['div_mediterranean_1969.png'] = { colors: ['#C9734A', '#111111'],
    about: 'The Mediterranean\'s meander, now on a black-figure amphora, the jar that carried oil and wine across the sea, painted with a column, a lateen-sailed ship and the pyramids for Cairo, which joined the division in the 1969 realignment.',
    svg: () => { const T = '#C9734A', TL = '#E4A77C', C = '#F2E3CC';
      const amph = 'M206,40 H294 V76 C294,96 306,106 332,114 C402,134 442,192 442,262 C442,342 382,420 304,458 L292,482 H208 L196,458 C118,420 58,342 58,262 C58,192 98,134 168,114 C194,106 206,96 206,76 Z';
      const meander = (y, x0, x1) => { let d = ''; for (let x = x0; x < x1; x += 24) d += `M${x},${y + 16} V${y} H${x + 18} V${y + 12} H${x + 7} V${y + 6} H${x + 12} `; return `<path d="${d}" fill="none" stroke="${K}" stroke-width="3.5"/><path d="M${x0},${y - 6} H${x1} M${x0},${y + 22} H${x1}" stroke="${K}" stroke-width="4"/>`; };
      const scene = `<rect x="100" y="198" width="20" height="90" fill="${K}"/><path d="M106,202 V284 M114,202 V284" stroke="${T}" stroke-width="2"/><path d="M92,198 C92,188 98,184 104,188 H116 C122,184 128,188 128,198 Z" fill="${K}"/><rect x="90" y="180" width="40" height="8" fill="${K}"/><rect x="92" y="288" width="36" height="10" fill="${K}"/>
        <path d="M150,300 L200,246 L250,300 Z M214,300 L246,266 L278,300 Z" fill="${K}"/>
        <path d="M286,286 H394 C388,300 372,306 340,306 C308,306 292,300 286,286 Z" fill="${K}"/><path d="M336,286 V200" stroke="${K}" stroke-width="5"/>
        <path d="M300,190 L392,276" stroke="${K}" stroke-width="4"/><path d="M306,198 C344,204 380,236 388,270 L340,276 Z" fill="${K}"/>
        <path d="M84,310 q12,-8 24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0" fill="none" stroke="${K}" stroke-width="3"/>`;
      return `<path d="M294,62 C346,58 382,78 380,128 M206,62 C154,58 118,78 120,128" fill="none" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M294,62 C346,58 382,78 380,128 M206,62 C154,58 118,78 120,128" fill="none" stroke="${T}" stroke-width="10" stroke-linecap="round"/>
        <path data-edge="" d="${amph}" fill="${T}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
        <clipPath id="am"><path d="${amph}"/></clipPath>
        <g clip-path="url(#am)"><rect x="0" y="34" width="500" height="18" fill="${K}"/>${meander(150, 70, 440)}${scene}
          <rect x="40" y="326" width="420" height="52" fill="${C}"/><path d="M40,326 H460 M40,378 H460" stroke="${K}" stroke-width="4"/>
          <rect x="0" y="456" width="500" height="40" fill="${K}"/>
          ${Array.from({ length: 13 }, (_, i) => `<path d="M${96 + i * 26},392 L${109 + i * 26},${418 + (i % 2) * 6} L${122 + i * 26},392" fill="${K}"/>`).join('')}</g>
        <path d="${amph}" fill="none" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
        ${t('MEDITERRANEAN', 250, 364, 30, K, { serif: 1, len: 300 })}
        ${t('DIVISION', 250, 446, 17, K, { ls: 6 })}`; } };

  out['div_southeast_asia_1969.png'] = { colors: ['#4A2A6B', '#D4AF37'],
    about: 'The Southeast Asian temple spire, now rising inside a ring of lotus petals like the base of a Thai or Khmer stupa, with a golden halo behind it. Redrawn in the 1969 realignment, when Calcutta joined and brought the division to the Bay of Bengal.',
    svg: () => { const P_ = '#4A2A6B', G = '#D4AF37', GD = '#9C7A1E', PL = '#7A55A0', C = '#F6EEDC';
      let petals = ''; for (let i = 0; i < 20; i++) petals += `<path d="M-22,-196 C-26,-220 -10,-236 0,-244 C10,-236 26,-220 22,-196 Z" fill="${G}" stroke="${K}" stroke-width="4" stroke-linejoin="round" transform="translate(250 250) rotate(${i * 18 + 9})"/><path d="M0,-200 V-232" stroke="${GD}" stroke-width="3" transform="translate(250 250) rotate(${i * 18 + 9})"/>`;
      const spire = 'M250,70 C256,98 266,116 278,128 C272,130 270,136 278,142 C296,156 306,176 310,196 C304,198 302,204 310,210 C330,228 340,256 342,282 H158 C160,256 170,228 190,210 C198,204 196,198 190,196 C194,176 204,156 222,142 C230,136 228,130 222,128 C234,116 244,98 250,70 Z';
      return `<circle data-edge="" cx="250" cy="250" r="244" fill="none"/>${petals}<circle cx="250" cy="250" r="200" fill="${P_}" stroke="${K}" stroke-width="6"/><circle cx="250" cy="250" r="186" fill="none" stroke="${G}" stroke-width="3"/>
        <circle cx="250" cy="170" r="70" fill="${PL}"/><circle cx="250" cy="170" r="70" fill="none" stroke="${G}" stroke-width="3" stroke-dasharray="4 7"/>
        <path d="${spire}" fill="${G}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M232,140 H268 M206,198 H294 M182,252 H318" stroke="${GD}" stroke-width="4"/>
        <path d="M250,84 C254,106 260,118 268,126 M250,84 C246,106 240,118 232,126" fill="none" stroke="${GD}" stroke-width="3"/>
        <rect x="68" y="282" width="364" height="56" fill="${C}" stroke="${K}" stroke-width="5"/>
        ${t('SOUTHEAST ASIA', 250, 322, 30, P_, { serif: 1, len: 320 })}
        ${t('DIVISION', 250, 376, 18, G, { ls: 8 })}`; } };

  return out;
};
