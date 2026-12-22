// Who hosts the World Baseball Classic (Sonny, December 2026: chosen the way FIFA chooses a World Cup host).
// - Rotation: a continental confederation that hosted either of the last two Classics cannot bid.
// - A country that has hosted waits 40 years before it bids again (ours; FIFA has no fixed wait).
// - A city hosts once (Sonny, December 2026). A country may come back, with another city. The one way round it is a crooked bid:
//   now and then a past host gets onto the ballot with bought votes, and if it wins, incidents.js always makes it a scandal.
// - A bid needs a club in the league and a ballpark of 40,000 seats or more, FIFA's smallest for a World Cup.
// - Each bid gets a technical score out of 100; the best four go to the vote, at most two from one confederation.
// - The congress votes six years ahead: one vote for each country with a club or a team in the last Classic, bidders left out.
//   A majority wins; until there is one, the lowest bid drops out and they vote again.
// - The host qualifies automatically and plays in group A (classic.js), from 1984.
// Each vote is drawn once, seeded by its year, and kept in data/classic-bids.json. Hosts through 1980 were picked by hand.
//   node classic-hosts.js        votes due by now, and every host so far
const fs = require('fs'), path = require('path');
const FILE = path.join(__dirname, 'data', 'classic-bids.json'), J = f => JSON.parse(fs.readFileSync(path.join(__dirname, 'data', f), 'utf8'));
const FIRST = 1984, AHEAD = 6, WAIT = 40, SEATS = 40000, CROOKED = 0.05, BOUGHT = 0.3;
const CONF = {
  'North America and the Caribbean': ['The United States', 'Canada', 'Mexico', 'Cuba', 'Dominican Republic', 'Puerto Rico', 'Panama', 'Nicaragua', 'Costa Rica', 'Guatemala', 'Trinidad & Tobago', 'Jamaica', 'Aruba', 'Curacao', 'Honduras', 'El Salvador', 'Haiti', 'The Bahamas', 'Bahamas', 'Belize', 'Guyana', 'Suriname'],
  'South America': ['Argentina', 'Brazil', 'Chile', 'Colombia', 'Peru', 'Uruguay', 'Venezuela', 'Paraguay', 'Ecuador', 'Bolivia'],
  Europe: ['Austria', 'Czech Republic', 'Denmark', 'England', 'France', 'Germany', 'Greece', 'The Netherlands', 'Israel', 'Italy', 'Norway', 'Portugal', 'Ireland', 'Russia', 'Scotland', 'Serbia', 'Spain', 'Sweden', 'Switzerland', 'Turkey', 'Romania', 'Hungary', 'Poland', 'Belgium', 'Iceland', 'Finland', 'Wales', 'Croatia', 'Ukraine'],
  Africa: ['Algeria', 'Egypt', 'Ethiopia', 'Ghana', 'Ivory Coast', 'Kenya', 'Morocco', 'Nigeria', 'Senegal', 'South Africa', 'DR Congo', 'Tanzania', 'Uganda', 'Tunisia', 'Cape Verde'],
  Asia: ['China', 'Chinese Taipei', 'Guam', 'India', 'Indonesia', 'Iran', 'Japan', 'Malaysia', 'North Korea', 'Pakistan', 'Bangladesh', 'Qatar', 'Saudi Arabia', 'Singapore', 'South Korea', 'Thailand', 'Philippines', 'The Philippines', 'United Arab Emirates', 'Vietnam', 'Hong Kong', 'Sri Lanka', 'Mongolia', 'Cambodia', 'Iraq', 'Myanmar'],
  Oceania: ['Australia', 'New Zealand', 'Fiji', 'Papua New Guinea'],
};
const confOf = name => Object.keys(CONF).find(k => CONF[k].includes(name)) || null;
// The same draw every time for a given year and pair.
const draw = (...k) => { let h = 2166136261; for (const x of k) h = Math.imul(h ^ x, 16777619) >>> 0; h = Math.imul(h ^ h >>> 15, 2246822519) >>> 0; h = Math.imul(h ^ h >>> 13, 3266489917) >>> 0; return ((h ^ h >>> 16) >>> 0) / 4294967296; };
const bidsFile = () => fs.existsSync(FILE) ? J('classic-bids.json') : {};
function vote(y, D, hosts, played) {
  const name = n => D.nations[n][0], before = Object.entries(hosts).filter(([k]) => +k < y).map(([k, h]) => [+k, h[1]]).sort((a, b) => b[0] - a[0]);
  const barred = before.slice(0, 2).map(([, n]) => confOf(name(n))), clubs = {};
  for (const t of Object.values(D.teams)) (clubs[t.nation] ||= []).push(t);
  const years = Object.keys(played).map(Number), since = test => { const h = before.find(([, n]) => test(n)); return h ? y - h[0] : 80; };
  const used = new Set(Object.entries(hosts).filter(([k]) => +k < y).map(([, h]) => h[0]));
  const all = Object.entries(clubs).map(([n, l]) => {
    const byCap = l.slice().sort((a, b) => b.cap - a.cap), old = byCap.find(t => used.has(t.city) && t.cap >= SEATS), crooked = !!old && draw(y, +n, 3) < CROOKED;
    const best = crooked ? old : byCap.find(t => !used.has(t.city)); if (!best) return null;
    const conf = confOf(name(n)), own = since(h => h === +n), zone = since(h => confOf(name(h)) === conf);
    const score = 30 * Math.min(1, Math.max(0, best.cap - 30000) / 35000) + 20 * Math.min(1, l.length / 4) + 20 * Math.min(1, own / 80) + 20 * Math.min(1, zone / 60) + 10 * years.filter(k => played[k].includes(+n)).length / (years.length || 1);
    return { nation: +n, city: best.city, park: best.park, cap: best.cap, conf, own, score: Math.round(score), ...(crooked ? { crooked } : {}) };
  }).filter(Boolean);
  all.filter(b => !b.conf).forEach(b => console.log(`${process.env.GITHUB_ACTIONS ? '::warning::' : ''}classic-hosts.js: no confederation for ${name(b.nation)}`));
  const able = all.filter(b => b.conf && !barred.includes(b.conf) && b.own >= WAIT && b.cap >= SEATS).sort((a, b) => b.score + 25 * draw(y, b.nation, 1) - a.score - 25 * draw(y, a.nation, 1)), bids = [];
  for (const b of able) if (bids.length < 4 && bids.filter(x => x.conf === b.conf).length < 2) bids.push(b);
  if (!bids.length) return null;
  const voters = [...new Set([...Object.keys(clubs).map(Number), ...(played[Math.max(...years)] || [])])].filter(n => !bids.some(b => b.nation === n));
  const likes = (v, b) => b.score / 100 + (confOf(name(v)) === b.conf ? 0.25 : 0) + (b.crooked ? BOUGHT : 0) + 0.7 * draw(y, v, b.nation, 2);
  let left = bids.slice(); const rounds = [], ballots = Object.fromEntries(voters.map(v => [v, []])); // ballots: how each country voted, round by round
  for (;;) {
    const c = Object.fromEntries(left.map(b => [b.nation, 0]));
    for (const v of voters) { const to = left.reduce((m, b) => likes(v, b) > likes(v, m) ? b : m).nation; c[to]++; ballots[v].push(to); }
    rounds.push(c); left.sort((a, b) => c[b.nation] - c[a.nation] || b.score - a.score);
    if (c[left[0].nation] * 2 > voters.length || left.length === 1) break;
    left.pop();
  }
  return { decided: y - AHEAD, city: left[0].city, nation: left[0].nation, barred, voters: voters.length, bids: bids.map(({ nation, city, park, cap, conf, score, crooked }) => ({ nation, city, park, cap, conf, score, ...(crooked ? { crooked } : {}) })), rounds, ballots, regions: Object.fromEntries(voters.map(v => [v, confOf(name(v))])) };
}
// Holds every vote due by the last season and saves it; returns { year: [city, nation] } for all hosts known.
function classicHosts(D) {
  const last = Math.max(...Object.keys(D.seasons).map(Number)), dir = path.join(__dirname, 'data', 'classic'), file = bidsFile(), n0 = Object.keys(file).length;
  const hosts = Object.fromEntries(Object.entries(J('classic-hosts.json')).filter(([y]) => +y));
  if (!hosts[1980]) hosts[1980] = ['Nairobi', 101]; // picked during the 1978 season, before the votes began
  for (const [y, v] of Object.entries(file)) if (+y) hosts[y] ||= [v.city, v.nation];
  const played = Object.fromEntries(fs.readdirSync(dir).filter(f => /^\d{4}\.json$/.test(f)).map(f => [+f.slice(0, 4), Object.keys(JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')).squad).map(Number)]));
  for (let y = FIRST; y - AHEAD <= last; y += 4) if (!hosts[y]) { const v = vote(y, D, hosts, played); if (v) { file[y] = v; hosts[y] = [v.city, v.nation]; } }
  if (Object.keys(file).length !== n0) fs.writeFileSync(FILE, '{\n' + Object.entries(file).map(([y, v]) => `${JSON.stringify(y)}: ${JSON.stringify(v)}`).join(',\n') + '\n}\n');
  return hosts;
}
module.exports = { classicHosts, confOf, FIRST, vote };
if (require.main === module) {
  const D = require('./sbl-data').load(), h = classicHosts(D), f = bidsFile(), nm = n => D.nations[n][0];
  for (const [y, [c, n]] of Object.entries(h)) console.log(`${y} ${c}, ${nm(n)} (${confOf(nm(n))})`);
  for (const [y, v] of Object.entries(f)) { console.log(`\n${y}, decided ${v.decided}, ${v.voters} votes; could not bid: ${v.barred.join(', ')}`); v.bids.forEach(b => console.log(`  ${b.city}, ${nm(b.nation)}: ${b.score} (${b.park}, ${b.cap}); votes ${v.rounds.map(r => r[b.nation] ?? '-').join(' / ')}`)); }
}
