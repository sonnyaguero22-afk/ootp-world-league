// The 1982 alternate marks (cap insignia and sleeve patches) of Panama City, Athens, Rome (Gladiators), Glasgow and Copenhagen.
// Plain sports marks: one bold idea each, two to four flat colors, thick shapes that read at 32px.
// `data-edge` marks the outline.
module.exports = () => {
  const out = {};
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w) => p(d, 'none', w, c);
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const flip = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const star = (x, y, r) => 'M' + Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5, q = i % 2 ? r * 0.42 : r; return `${(x + q * Math.sin(a)).toFixed(1)},${(y - q * Math.cos(a)).toFixed(1)}`; }).join(' L') + ' Z';

  // ---------- Panama City: P with a star ----------
  out['panama_city_canaleros_alt_1982.png'] = { colors: ['#008253', '#FFFFFF'], about: 'A cap letter: a green P with a star cut out of it. Panama\'s flag has two stars, and from October 1, 1979, the day the American Canal Zone came to an end, a very large one has flown over the city from the top of Cerro Ancón.',
    svg: () => { const G = '#008253', K = '#06261A', W = '#FFFFFF';
      const P = 'M70,40 H290 C390,40 446,100 446,184 C446,268 390,328 290,328 H226 V380 H262 V460 H70 V380 H106 V120 H70 Z';
      return box(36, 6, 444, 488) + p(P, K, 68, K) + p(P, W, 40, W) + p(P, G, 12, K) + p(star(276, 190, 98), W, 10, K); } };

  // ---------- Athens: the owl ----------
  out['athens_olympians_alt_1982.png'] = { colors: ['#203468', '#CC202A', '#FFFFFF'], about: 'The owl of Athena, the goddess the city is named for. Ancient Athens stamped it on its silver coins, which people simply called owls.',
    svg: () => { const N = '#203468', K = '#0D1733', R = '#CC202A', W = '#FFFFFF';
      const BODY = 'M250,92 C216,92 186,76 150,40 C126,78 108,124 108,176 C92,220 88,270 100,322 C114,388 164,440 250,466 C336,440 386,388 400,322 C412,270 408,220 392,176 C392,124 374,78 350,40 C314,76 284,92 250,92 Z';
      const chev = (x, y) => ln(`M${x - 22},${y} L${x},${y + 20} L${x + 22},${y}`, N, 13);
      return box(56, 6, 388, 494) + p(BODY, K, 68, K) + p(BODY, W, 40, W) + p(BODY, N, 12, K)
        + p('M250,268 C206,262 172,284 168,324 C168,372 204,410 250,428 C296,410 332,372 332,324 C328,284 294,262 250,268 Z', W)
        + chev(222, 316) + chev(278, 316) + chev(250, 354)
        + flip(dot(190, 180, 63, W) + dot(196, 180, 35, K) + dot(208, 167, 10, W) + p('M116,114 C160,112 210,132 251,182 L251,136 C210,104 160,90 130,80 Z', K))
        + p('M250,176 L280,212 L250,268 L220,212 Z', R, 12, K); } };

  // ---------- Rome: R with a sword for its stem ----------
  out['rome_gladiators_alt_1982.png'] = { colors: ['#791730', '#A1A9AD', '#FFFFFF'], about: 'A cap letter: R for Roma, with a gladius for its upright. The gladius is the short Roman sword that gave the gladiators their name.',
    svg: () => { const M = '#791730', S = '#A1A9AD', K = '#22060E', W = '#FFFFFF';
      const R = 'M196,150 H292 C372,150 416,190 416,250 C416,300 386,332 340,344 L436,470 H322 L242,356 H196 Z', HOLE = 'M200,218 H284 C312,218 326,230 326,252 C326,274 312,288 284,288 H200 Z';
      const BLADE = 'M116,146 H200 V418 L158,486 L116,418 Z', GUARD = 'M76,108 H240 V150 H76 Z', GRIP = 'M134,52 H182 V108 H134 Z';
      const sil = (c, w) => [R, BLADE, GUARD, GRIP].map(d => p(d, c, w, c)).join('') + dot(158, 36, 30, c, w, c);
      return box(42, -28, 428, 548) + sil(K, 68) + sil(W, 40) + p(R, M, 12, K) + p(HOLE, W, 12, K)
        + p(GRIP, M, 12, K) + dot(158, 36, 30, S, 12, K) + p(BLADE, S, 12, K) + ln('M158,176 V410', K, 11) + p(GUARD, S, 12, K); } };

  // ---------- Glasgow: the salmon and the ring ----------
  out['glasgow_thistles_alt_1982.png'] = { colors: ['#4B2E83', '#2F7D4A'], about: 'The salmon with a gold ring in its mouth comes from Glasgow\'s coat of arms. In the legend of St Mungo, the city\'s patron saint, a queen was about to lose her life over a missing ring, until he had a fish caught in the Clyde and the ring was found inside it.',
    svg: () => { const P = '#4B2E83', G = '#2F7D4A', K = '#170C2E', W = '#FFFFFF', Y = '#F2B632';
      const BODY = 'M92,372 C70,250 130,112 262,84 C346,68 418,112 442,196 C446,212 436,222 422,220 L388,214 L404,244 C396,256 378,258 362,250 C290,216 190,262 138,384 Z';
      const TAIL = 'M84,350 L14,410 C48,416 76,422 98,440 C116,462 134,474 166,488 C178,446 168,400 142,360 Z';
      const DORS = 'M136,176 L118,104 C158,82 196,66 236,64 L226,110 Z', FIN = 'M286,208 L272,290 C242,286 220,268 212,244 Z', ADI = 'M88,300 L50,276 L92,240 Z';
      const sil = (c, w) => [BODY, TAIL, DORS, FIN, ADI].map(d => p(d, c, w, c)).join('') + dot(402, 290, 42, c, w + 14, c);
      return box(-24, 16, 504, 512) + sil(K, 68) + sil(W, 40) + dot(402, 290, 42, 'none', 36, K) + dot(402, 290, 42, 'none', 15, Y)
        + p(DORS, G, 12, K) + p(ADI, G, 12, K) + p(FIN, G, 12, K) + p(TAIL, G, 12, K) + p(BODY, P, 12, K)
        + p('M118,366 C140,240 250,170 340,206 C318,214 300,214 282,216 C220,224 170,280 138,376 Z', W) + ln('M330,104 C308,136 308,172 326,200', K, 12)
        + dot(272, 128, 10, K) + dot(226, 146, 10, K) + dot(262, 166, 10, K) + dot(182, 178, 10, K) + dot(148, 218, 10, K) + dot(378, 152, 17, W, 0) + dot(381, 152, 9, K) + p(BODY, 'none', 12, K); } };

  // ---------- Copenhagen: shield and axes ----------
  out['copenhagen_vikings_alt_1982.png'] = { colors: ['#B5121B', '#1B2A49'], about: 'A Viking\'s round shield with its iron boss, over two crossed axes. It is painted in the red and white of the Danish flag, the Dannebrog.',
    svg: () => { const R = '#B5121B', N = '#1B2A49', K = '#0B1222', W = '#FFFFFF', S = '#C5CCD6';
      const HEAD = 'M-14,-214 H14 C40,-218 66,-232 84,-252 C104,-212 104,-150 84,-108 C66,-130 40,-144 14,-148 H-14 Z', HAFT = 'M-13,-246 H13 V236 H-13 Z';
      const axe = g => `<g transform="translate(250 250) rotate(45)">${g}</g><g transform="translate(250 250) scale(-1 1) rotate(45)">${g}</g>`;
      const sil = (c, w) => axe(p(HEAD, c, w, c) + p(HAFT, c, w, c)) + dot(250, 250, 158, c, w, c);
      return box(-18, 14, 536, 464) + sil(K, 62) + sil(W, 36) + axe(p(HAFT, N, 12, K) + p(HEAD, S, 12, K))
        + dot(250, 250, 158, N, 12, K) + dot(250, 250, 130, R, 10, K)
        + `<clipPath id="cv82x"><circle cx="250" cy="250" r="126"/></clipPath><g clip-path="url(#cv82x)">${p('M224,100 H276 V400 H224 Z M100,224 H400 V276 H100 Z', W)}</g>`
        + dot(250, 250, 46, S, 12, K); } };

  return out;
};
