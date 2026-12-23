// What each club's Hall of Fame shows besides its plaques (build.js, as D.exhibits): championship game balls, pieces of
// its old ballparks, balls from its record games, things of its record holders, All-Star Games it hosted.
// Every event is read from the results; only the objects are the site's own lore. The pieces kept from an old park
// are seeded by club and park, so they never change. Never put an object here that contradicts its time.
// collect(g) is given each season's games file (data/games/<year>.json); finish(D, plan) returns { team: {...} }.
const hash = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } h ^= h >>> 15; h = Math.imul(h, 2246822507); return (h ^ h >>> 13) >>> 0; };

// Pieces of a park: [text, first year the park could have closed with one, last year it could have opened with one].
const PIECES = [
  ['home plate'], ['the pitching rubber', 1895], ['a row of wooden bleacher boards', 0, 1952], ['three wooden grandstand seats', 1900, 1952],
  ['three plastic seats, still numbered', 1970, 9999, 1953], ['the ticket window'], ['an iron turnstile', 1900], ['the flag from the center-field pole'],
  ['a set of hand-painted scoreboard numbers', 0, 1952], ['the bell rung to open the gates', 0, 1908], ['the scoreboard clock', 1915], ['a brick from the main gate', 1910, 1952],
  ['a loudspeaker horn from the grandstand roof', 1940, 1952], ['the home dugout bench', 1910], ['the top of the left-field foul pole', 1910], ['the groundskeeper\'s hand roller', 0, 1926],
  ['the sign from the players\' entrance', 1900], ['a square of the outfield turf, dried and framed'], ['the bullpen telephone', 1945], ['the key to the main gate'],
];

module.exports = () => {
  const long = {}, rout = {}, firstWin = {}, lastHome = {}, feats = {}, finals = {};
  const slim = (y, g) => ({ y, d: g[1], a: g[2], b: g[3], ra: g[4], rb: g[5], n: g[6] });
  const home = (y, g) => { const h = (lastHome[g.b] ||= {}), o = h[y]; if (!o || g.d >= o.d) h[y] = g; };

  function collect(g) {
    const y = g.year;
    if (!g.partial) g.reg.slice().sort((a, b) => a[1].localeCompare(b[1]) || a[0] - b[0]).forEach(r => {
      const x = slim(y, r); home(y, x);
      for (const t of [x.a, x.b]) if (!long[t] || x.n > long[t].n) long[t] = x;
      if (x.ra === x.rb) return;
      const w = x.ra > x.rb ? x.a : x.b, m = Math.abs(x.ra - x.rb);
      if (!rout[w] || m > Math.abs(rout[w].ra - rout[w].rb)) rout[w] = x;
      firstWin[w] ||= x;
    });
    (g.post || []).slice().sort((a, b) => a.date.localeCompare(b.date) || a.id - b.id).forEach(b => {
      const x = { y, d: b.date, a: b.away, b: b.home, ra: b.ra, rb: b.rh, n: b.inn, wp: b.wp }; home(y, x);
      finals[y + '-' + Math.min(x.a, x.b) + '-' + Math.max(x.a, x.b)] = x; // the last game between the two
      for (const [t, hits] of [[x.a, b.hh], [x.b, b.ha]]) {
        const ps = b.pit?.[t] || [];
        if (hits === 0 && b.inn >= 9) (feats[t] ||= []).push({ ...x, k: 'nohit', ps: ps.map(p => p[0]), v: 100 });
        ps.filter(p => p[6] >= 15).forEach(p => (feats[t] ||= []).push({ ...x, k: 'so', ps: [p[0]], c: p[6], v: 40 + p[6] }));
        (b.bat?.[t] || []).filter(r => r[8] >= 3).forEach(r => (feats[t] ||= []).push({ ...x, k: 'hr', ps: [r[0]], c: r[8], v: r[8] * 17 }));
      }
    });
  }

  function finish(D, plan) {
    const first = {}; for (const y of Object.keys(D.seasons).map(Number).sort((a, b) => a - b)) for (const t of Object.keys(D.seasons[y].teams || {})) first[t] ||= y;
    const out = {}; for (const t of Object.keys(D.teams)) out[t] = {};

    // Championships: the ball from the game that won each one.
    for (const [y, p] of Object.entries(D.playoffs)) {
      if (!out[p.champ]) continue;
      const last = Math.max(...p.series.map(s => s.round)), f = p.series.find(s => s.round === last && s.w === p.champ); if (!f) continue;
      const g = finals[`${y}-${Math.min(f.t0, f.t1)}-${Math.max(f.t0, f.t1)}`], opp = f.t0 === p.champ ? f.t1 : f.t0;
      (out[p.champ].titles ||= []).push({ y: +y, opp, ...g ? { g } : {} });
    }

    // Old ballparks: a move is a change of name that the ballpark plan has as a new park (a corrected name is not one).
    const eras = {};
    for (const y of Object.keys(D.parkHist).map(Number).sort((a, b) => a - b)) for (const [t, r] of Object.entries(D.parkHist[y])) {
      if (!out[t]) continue;
      const l = (eras[t] ||= []), e = l[l.length - 1], ev = plan[t]?.events || [];
      if (e && (e.name === r[1] || !ev.some(v => v.type === 'New ballpark' && v.park === r[1] && Math.abs(v.year - y) <= 1))) { e.name = r[1]; e.to = y; e.wall = Math.max(...r[5] || [0]); }
      else l.push({ name: r[1], from: y, to: y, wall: Math.max(...r[5] || [0]) });
    }
    for (const [t, l] of Object.entries(eras)) {
      const used = new Set();
      const old = l.slice(0, -1).map(e => {
        const ev = plan[t]?.events || [], lit = ev.some(v => v.type === 'Lights' && v.park === e.name && v.year <= e.to);
        const pool = PIECES.filter(([, close = 0, open = 9999, since = 0]) => e.to >= close && e.from <= open && e.from >= since).map(p => p[0]);
        if (lit) pool.push('a lamp from the light towers');
        if (e.wall >= 16) pool.push(`a panel of the ${e.wall}-foot wall`);
        const pick = pool.filter(p => !used.has(p)).map(p => [hash(`${t}|${e.name}|${p}`), p]).sort((a, b) => a[0] - b[0]).slice(0, 2).map(p => p[1]);
        pick.forEach(p => used.add(p));
        const start = e.from === 1873 ? 0 : e.from; // the saved parks begin in 1873
        return { name: e.name, from: start, to: e.to, next: l[l.indexOf(e) + 1].name, has: pick, ...lastHome[t]?.[e.to] ? { g: lastHome[t][e.to] } : {} };
      });
      if (old.length) out[t].parks = old;
    }

    // Record games, and the best postseason feats (no-hitters all, then the three greatest others).
    for (const t of Object.keys(out)) {
      const o = out[t];
      if (first[t] > 1871 && firstWin[t]) o.first = firstWin[t];
      if (long[t]?.n >= 15) o.long = long[t];
      if (rout[t]) o.rout = rout[t];
      const s = Object.entries(D.streaks || {}).map(([y, r]) => r[t] && { y: +y, n: r[t][0], d: r[t][2] }).filter(Boolean).sort((a, b) => b.n - a.n || a.y - b.y)[0];
      if (s?.n >= 12) o.streak = s;
      const f = (feats[t] || []).sort((a, b) => b.v - a.v || a.y - b.y), no = f.filter(x => x.k === 'nohit');
      const best = [...no, ...f.filter(x => x.k !== 'nohit').slice(0, 3)].map(({ v, ...x }) => x); if (best.length) o.feats = best;
    }

    // Record holders: club bests for a season and a career. Rows as in site/index.html (B and Q).
    const top = {}, put = (t, k, id, v, y) => { const c = (top[t] ||= {})[k]; if (v > 0 && (!c || v > c.v)) top[t][k] = { p: +id, v, ...y ? { y } : {} }; };
    for (const [src, season, career] of [['bat', [['hr', 11]], [['h', 8], ['sb', 13]]], ['pit', [['k', 14]], [['w', 6]]]]) for (const [id, rows] of Object.entries(D[src])) {
      const sea = {}, car = {};
      for (const r of rows) { if (r[2] !== 1 || r[3] || !out[r[1]]) continue;
        for (const [k, i] of season) { const q = `${r[1]}|${r[0]}|${k}`; sea[q] = (sea[q] || 0) + r[i]; }
        for (const [k, i] of career) { const q = `${r[1]}|${k}`; car[q] = (car[q] || 0) + r[i]; } }
      for (const [q, v] of Object.entries(sea)) { const [t, y, k] = q.split('|'); put(t, k, id, v, +y); }
      for (const [q, v] of Object.entries(car)) { const [t, k] = q.split('|'); put(t, k, id, v); }
    }
    for (const [t, r] of Object.entries(top)) out[t].best = r;

    for (const [y, g] of Object.entries(D.allstarGames || {})) if (g.played !== false && out[g.host]) (out[g.host].asg ||= []).push(+y);
    return out;
  }
  return { collect, finish };
};
