// Who hosts the All-Star Game (Sonny, December 2026, after Panama City had it three times in ten years): clubs that have never
// hosted go first, then the ones that have waited longest, and nobody again within 30 years. The Americas host in even years
// and the World in odd ones, as OOTP has done so far. A country, a division or a city does not come back too soon either, and a
// club in a ballpark opened in the last three seasons is preferred. offseason.js lists the host for each season to come.
//   node allstar-hosts.js [years]      past hosts that repeated, and the next ones
const fs = require('fs'), path = require('path');
const J = f => JSON.parse(fs.readFileSync(path.join(__dirname, 'data', f), 'utf8'));
const WAIT = 30, NATION = 8, DIVISION = 8, SETTLE = 3; // seasons: a club, a country (the United States 4), a division; a new club's first seasons
const subOf = y => y % 2; // 0 the Americas, 1 the World
function pastHosts() {
  const d = path.join(__dirname, 'data', 'games');
  return Object.fromEntries(fs.readdirSync(d).filter(f => /^\d{4}\.json$/.test(f)).map(f => [+f.slice(0, 4), J('games/' + f).allstar]).filter(([, g]) => g && g.host).map(([y, g]) => [y, g.host]).concat(Object.entries(J('allstar-hosts.json')).filter(([y]) => +y)));
}
function planHosts(from, to, { teams, seasons }, stadiums, past = pastHosts()) {
  const host = { ...past }, out = {}, first = {}, us = Object.values(teams).map(t => t.nation).sort((a, b) => a - b);
  const pinned = J('allstar-hosts.json')._planned || {};
  const most = us.reduce((m, n) => (m[n] = (m[n] || 0) + 1, m), {}), big = +Object.keys(most).sort((a, b) => most[b] - most[a])[0];
  for (const y of Object.keys(seasons)) for (const i of Object.keys(seasons[y].teams)) first[i] = Math.min(first[i] ?? 9999, +y);
  const since = (y, test) => { let b = Infinity; for (const [k, h] of Object.entries(host)) if (+k < y && teams[h] && test(teams[h], +h)) b = Math.min(b, y - k); return b; };
  // the same order every time for a given season, so a plan does not move when it is worked out again
  const draw = (y, i) => { let h = (y * 2654435761 ^ i * 1597334677) >>> 0; h = Math.imul(h ^ h >>> 15, 2246822519) >>> 0; return ((h ^ h >>> 13) >>> 0) / 4294967296; };
  for (let y = from; y <= to; y++) {
    if (host[y]) continue;
    // a host whose logo is already drawn stays (_planned in data/allstar-hosts.json): a club new enough to join the pool later once took 1983
    if (pinned[y] && teams[pinned[y]]) { out[y] = host[y] = pinned[y]; continue; }
    const pool = Object.keys(teams).filter(i => teams[i].sub === subOf(y) && y - (first[i] ?? 9999) >= SETTLE).map(i => {
      const t = teams[i], park = (stadiums[i]?.events || []).some(e => e.type === 'New ballpark' && e.year <= y && y - e.year <= 3);
      return { i, own: since(y, (x, h) => h === +i || x.city === t.city), far: since(y, x => x.nation === t.nation) >= (t.nation === big ? 4 : NATION) && since(y, x => x.sub === t.sub && x.div === t.div) >= DIVISION, park, r: draw(y, +i) };
    }).filter(c => c.own >= WAIT);
    if (!pool.length) continue;
    const never = pool.filter(c => c.own === Infinity), a = never.length ? never : pool, b = a.some(c => c.far) ? a.filter(c => c.far) : a;
    b.sort((p, q) => (p.own === q.own ? 0 : q.own - p.own) || q.park - p.park || p.r - q.r);
    out[y] = host[y] = +b[0].i;
  }
  return out;
}
module.exports = { planHosts, pastHosts, subOf, WAIT };
if (require.main === module) {
  const D = require('./sbl-data').load(), S = J('stadium-plan.json'), past = pastHosts(), last = Math.max(...Object.keys(D.seasons)), by = {};
  for (const [y, h] of Object.entries(past)) (by[h] ||= []).push(+y);
  console.log('hosted more than once: ' + Object.entries(by).filter(([, l]) => l.length > 1).map(([h, l]) => `${D.teams[h].city} ${l.join(', ')}`).join('; '));
  const n = planHosts(last + 1, last + (+process.argv[2] || 12), D, S, past);
  for (const y in n) { const t = D.teams[n[y]]; console.log(`${y} ${t.city} ${t.nick} (${D.divs[t.sub + '-' + t.div]})`); }
}
