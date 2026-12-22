// The league's dark side (Sonny, December 2026: real clubs have beef, fights, corruption and, at times, tragedy): brawls, crowd
// trouble and scandals. OOTP has none of it, so the site draws it, as it does lifespans and families: seeded by the season, hung on
// real games between clubs with real heat between them (postseason series and close division races of the last 20 years), saved
// once in data/incidents.json and never changed. Nothing here touches a result, a record or a balance. No player or manager is
// ever named, since many carry the names of real people. Deaths are rare and told plainly.
//   node incidents.js        draws every season not yet drawn (offseason.js runs it on each import)
// One entry: { y, k: brawl | crowd | deaths | signs | umpire | books | vote, d, away, home, ra, rh, post, n: people, v: variant, team, end }
const fs = require('fs'), path = require('path');
const FILE = path.join(__dirname, 'data', 'incidents.json'), read = f => JSON.parse(fs.readFileSync(path.join(__dirname, 'data', f), 'utf8'));
const rng = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const key = (a, b) => a < b ? `${a}-${b}` : `${b}-${a}`;
function drawIncidents(D) {
  const file = fs.existsSync(FILE) ? read('incidents.json') : {}, dir = path.join(__dirname, 'data', 'games'), years = Object.keys(D.seasons).map(Number).sort((a, b) => a - b);
  const bids = fs.existsSync(path.join(__dirname, 'data', 'classic-bids.json')) ? read('classic-bids.json') : {}, marks = {};
  const mark = (a, b, y, p) => (marks[key(a, b)] ||= []).push([y, p]);
  let added = 0;
  for (const y of years) {
    const gf = path.join(dir, `${y}.json`), teams = D.seasons[y].teams;
    if (!file[y] && fs.existsSync(gf)) {
      const r = rng(Math.imul(y, 2654435761) >>> 0), g = JSON.parse(fs.readFileSync(gf, 'utf8')), out = [];
      const heat = {}; for (const [k, l] of Object.entries(marks)) { const h = l.reduce((s, [z, p]) => s + (y - z <= 20 ? p * 0.5 ** ((y - z) / 8) : 0), 0); if (h > 0.3) heat[k] = h; }
      const all = [...(g.reg || []).map(([, d, away, home, ra, rh, inn]) => ({ d, away, home, ra, rh, inn })), ...(g.post || []).map(x => ({ d: x.date, away: x.away, home: x.home, ra: x.ra, rh: x.rh, inn: x.inn, post: 1 }))].filter(x => teams[x.away] && teams[x.home]);
      const cand = all.map(x => { const a = teams[x.away], h = teams[x.home], q = heat[key(x.away, x.home)] || 0; return { x, w: (q + (a.sub === h.sub && a.div === h.div ? 0.15 : 0)) * (x.post ? 8 : 1) * (Math.abs(x.ra - x.rh) <= 1 ? 1.4 : Math.abs(x.ra - x.rh) >= 12 ? 1.6 : 1) * (x.inn > 9 ? 1.3 : 1) }; }).filter(c => c.w > 0);
      const pick = f => { const l = f ? cand.filter(f) : cand, t = l.reduce((s, c) => s + c.w, 0); let z = r() * t; for (const c of l) if ((z -= c.w) <= 0) return c.x; return l.length ? l[l.length - 1].x : null; };
      const game = (k, x, n) => { if (!x || out.some(o => o.d === x.d && o.home === x.home)) return; const { d, away, home, ra, rh, post } = x; out.push({ y, k, d, away, home, ra, rh, ...(post ? { post } : {}), n, v: Math.floor(r() * 1000) }); };
      const brawls = r() < 0.3 ? 0 : r() < 0.6 ? 1 : 2; for (let i = 0; i < brawls; i++) game('brawl', pick(), 2 + Math.floor(r() * 9));
      if (r() < 0.2) game('crowd', pick(), 6 + Math.floor(r() ** 2 * 110));
      if (r() < 0.045) game('deaths', pick(c => c.x.post || heat[key(c.x.away, c.x.home)] > 1.5), r() < 0.82 ? 1 + Math.floor(r() * 4) : 8 + Math.floor(r() * 30));
      if (r() < 0.16) { // a club in the dock: the better its season, the likelier the suspicion
        const l = Object.entries(teams).filter(([, t]) => t.w / (t.w + t.l) > 0.54), kinds = y >= 1900 ? ['signs', 'umpire', 'books'] : ['umpire', 'books'];
        if (l.length) out.push({ y, k: kinds[Math.floor(r() * kinds.length)], team: +l[Math.floor(r() * l.length)][0], end: ['cleared', 'fined', 'banned'][Math.floor(r() * 3)], v: Math.floor(r() * 1000) });
      }
      for (const [cy, v] of Object.entries(bids)) if (v.decided === y) {
        const crooked = v.bids.some(b => b.crooked && b.nation === v.nation); // a city hosting twice: always a scandal
        if (r() < 0.6 || crooked) out.push({ y, k: 'vote', classic: +cy, end: crooked ? 'banned' : ['cleared', 'fined', 'banned'][Math.floor(r() * 3)], v: Math.floor(r() * 1000), ...(crooked ? { crooked: 1 } : {}) });
      }
      file[y] = out.sort((a, b) => (a.d || '99').localeCompare(b.d || '99')); added++;
    }
    const pf = path.join(__dirname, 'data', 'playoffs', `${y}.json`);
    if (fs.existsSync(pf)) { const p = JSON.parse(fs.readFileSync(pf, 'utf8')), fin = Math.max(...p.series.map(s => s.round)); p.series.forEach(s => s.t0 && s.t1 && mark(s.t0, s.t1, y, s.round === fin ? 5 : 3)); }
    const by = {}; for (const [i, t] of Object.entries(teams)) if (t.pos <= 2) (by[`${t.sub}-${t.div}`] ||= []).push([+i, t]);
    for (const l of Object.values(by)) if (l.length === 2 && Math.max(l[0][1].gb, l[1][1].gb) <= 3) mark(l[0][0], l[1][0], y, 2);
  }
  if (added) fs.writeFileSync(FILE, '{\n' + Object.entries(file).map(([y, l]) => `"${y}": ${JSON.stringify(l)}`).join(',\n') + '\n}\n');
  return { file, added };
}
module.exports = { drawIncidents };
if (require.main === module) { const { file, added } = drawIncidents(require('./sbl-data').load()), n = {}; Object.values(file).flat().forEach(e => { n[e.k] = (n[e.k] || 0) + 1; }); console.log(`incidents.js: ${added} seasons drawn; ${JSON.stringify(n)}; deaths ${Object.values(file).flat().filter(e => e.k === 'deaths').map(e => `${e.y}: ${e.n}`).join(', ')}`); }
