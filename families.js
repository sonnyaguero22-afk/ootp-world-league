// Families. OOTP has no relatives (its export, save text and interface never mention any), so the site works them out
// from the numbers, the way deaths.js draws death dates: no stories by hand, no API.
//   node families.js            adds the players who debuted since the last run (offseason.js does it on every import)
//   node families.js --rebuild  starts over (changes families people have already seen: only when the rules change)
// Each player gets one chance, in the season he first appears, to be related to someone already here. It takes the same
// last name (for Arabic names with bin, the father's first name) and a reason in the birthplaces: the same hometown, or, for a son, the town where
// his father was playing or managing the year he was born. The commoner the name in that country, the longer the odds,
// so not every Kim is related. A little is drawn with no shared name: teammates who become brothers-in-law, and
// grandsons through a daughter. The draws are seeded by player id, and links, once made, are kept in
// data/families.json and never change. data/family.json holds links added by hand. Custom (named) players are left out.
const fs = require('fs'), path = require('path');
const FILE = path.join(__dirname, 'data', 'families.json');
const HOW = "Worked out by families.js, never by hand: [player id, relation, player id] reads 'the first is the second's <relation>'. through: the last season whose new players have been looked at.";
const read = f => fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null;
const uni = (...k) => { let h = 2166136261; for (const c of k.join('|')) h = Math.imul(h ^ c.charCodeAt(0), 16777619); h ^= h >>> 16; h = Math.imul(h, 2246822507); h ^= h >>> 13; h = Math.imul(h, 3266489909); return (((h ^ h >>> 16) >>> 0) + 0.5) / 4294967296; };
const day = s => { const [y, m, d] = String(s).split('-').map(Number); return Date.UTC(y, m - 1, d) / 864e5; };
const YR = 365.25;
const PARTICLE = /^(de|del|della|di|da|do|dos|das|du|la|le|van|von|der|den|ter|ten|el|al|bin|ibn|mac|st\.?|san|dela|of)$/i;
const fold = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function names(n) {
  const w = n.replace(/,? (Jr|Sr|II|III|IV)\.?$/, '').split(' '); let i = w.length - 1;
  const bin = w.findIndex((x, j) => j && /^(bin|ibn)$/i.test(x));
  if (bin > 0) i = bin; else { while (i > 1 && PARTICLE.test(w[i - 1])) i--; if (i > 1 && /^al$/i.test(w[i]) && /^din$/i.test(w[i + 1])) i--; }
  return { first: fold(w[0]), last: fold(w.slice(i).join(' ')) };
}

// Everything the rules and the lore need to know about each player.
function facts(D) {
  const xy = c => { const x = D.cities[c]; return x && x[3] != null ? [x[3], x[4]] : null; };
  const near = (a, b, km) => { if (!a || !b) return false; if (+a === +b) return true; const p = xy(a), q = xy(b); if (!p || !q) return false; const r = Math.PI / 180, h = Math.sin((q[0] - p[0]) * r / 2) ** 2 + Math.cos(p[0] * r) * Math.cos(q[0] * r) * Math.sin((q[1] - p[1]) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(h)) <= km; };
  const clubCity = t => D.teams[t]?.cityId || D.otherTeams[t]?.[3];
  const bossOf = {}; // coach id: { year: [teams managed] }
  Object.entries(D.seasons).forEach(([y, s]) => Object.entries(s.teams).forEach(([t, r]) => { if (r.mgr) ((bossOf[r.mgr] = bossOf[r.mgr] || {})[y] = bossOf[r.mgr][y] || []).push(+t); }));
  Object.entries(D.mgrFarm || {}).forEach(([c, rows]) => rows.forEach(r => ((bossOf[c] = bossOf[c] || {})[r[0]] = bossOf[c][r[0]] || []).push(r[1])));
  const died = D.died || require('./deaths')(D).died, R = {};
  for (const [id, p] of Object.entries(D.players)) {
    if (!p.born || !+p.born.split('-')[0]) continue;
    const clubs = {}; let debut = Infinity; const sbl = {};
    [D.bat[id], D.pit[id]].forEach(rows => (rows || []).forEach(r => { (clubs[r[0]] = clubs[r[0]] || new Set()).add(r[1]); if (r[0] < debut) debut = r[0]; if (r[2] === 1) (sbl[r[0]] = sbl[r[0]] || new Set()).add(r[1]); }));
    if (debut === Infinity) continue;
    R[id] = { id: +id, p, ...names(p.n), b: day(p.born), by: +p.born.split('-')[0], city: p.city, nat: p.nat, clubs, sbl, debut, boss: bossOf[p.coach] || {}, dead: died[id] ? day(died[id]) : Infinity };
  }
  return { R, near, clubCity };
}
// Where the father was when his son was born: [club, 'play' or 'manage'] or null.
function awayAt(F, dad, kid) {
  const m = +kid.p.born.split('-')[1];
  // Before April he was still with last season's club, if any.
  for (const y of m < 4 ? [kid.by - 1, kid.by] : [kid.by]) {
    for (const t of dad.clubs[y] || []) if (F.near(kid.city, F.clubCity(t), 60)) return [+t, 'play', y];
    for (const t of dad.boss[y] || []) if (F.near(kid.city, F.clubCity(t), 60)) return [+t, 'manage', y];
  }
  return null;
}

const push = (o, k, v) => (o[k] = o[k] || []).push(v);
function grow(D, old, through) {
  const F = facts(D), { R, near } = F, links = old.slice();
  const last = Math.max(...Object.keys(D.seasons).map(Number));
  const father = {}, sons = {}, sib = {}, taken = new Set(), wed = new Set();
  const note = ([a, r, b]) => { if (r === 'father') { father[b] = a; push(sons, a, b); } if (r === 'brother') { push(sib, a, b); push(sib, b, a); } if (r === 'brother-in-law') { wed.add(a); wed.add(b); } else { taken.add(a); taken.add(b); } };
  links.forEach(note);
  const add = (a, r, b) => { const l = [+a, r, +b]; links.push(l); note(l); };
  const group = id => { const s = new Set([+id]), q = [+id]; while (q.length) { const x = q.pop(); [...(sib[x] || []), ...(father[x] ? sons[father[x]] : [])].forEach(y => { if (!s.has(y)) { s.add(y); q.push(y); } }); } return [...s]; };
  const spaced = (k, ids) => ids.every(i => { const g = Math.abs(R[i]?.b - k.b); return !(g < 300 && g > 0) && g < 20 * YR && !(R[i]?.first === k.first); });
  const canFather = (d, k) => { const a = (k.b - d.b) / YR; return a >= 18 && a <= 50 && d.dead >= k.b - 270 && d.first !== undefined; };
  const byYear = {}; Object.values(R).filter(r => !r.p.ootp).forEach(r => push(byYear, r.debut, r));
  const byLast = {}, byFirst = {}, count = {}, byCity = {};
  const pick = (k, cands, tag) => { let best = null; cands.forEach(([c, w, x]) => { const u = uni(tag, k.id, c.id) / w; if (u < 1 && (!best || u < best.u)) best = { u, c, x }; }); return best; };
  const patron = k => /^(bin|ibn) /.test(k.last) ? k.last.split(' ').slice(1).join(' ') : null;
  for (let y = Math.min(...Object.keys(byYear).map(Number)); y <= last; y++) {
    const fresh = (byYear[y] || []).sort((a, b) => a.id - b.id);
    fresh.forEach(k => { push(byLast, k.last, k); push(byFirst, k.first, k); push(byCity, k.city, k); count[k.nat + k.last] = (count[k.nat + k.last] || 0) + 1; });
    if (y <= through) continue;
    for (const k of fresh) {
      if (taken.has(k.id)) continue;
      const same = byLast[k.last].filter(c => c.id !== k.id), pat = patron(k);
      const rare = c => Math.min(1, 5 / Math.max(count[k.nat + k.last] || 1, count[c.nat + c.last] || 1));
      // Father: from the same town, or playing (or managing) where the boy was born.
      const dads = (pat ? byFirst[pat] || [] : same).filter(c => canFather(c, k) && !(sons[c.id]?.length >= 4) && spaced(k, sons[c.id] || [])).map(c => {
        const away = awayAt(F, c, k), home = near(c.city, k.city, 40);
        return [c, (away ? 0.8 : home ? 0.17 : 0) * (pat ? 0.35 : rare(c))];
      }).filter(x => x[1]);
      const dad = pick(k, dads, 'father'); if (dad) { add(dad.c.id, 'father', k.id); continue; }
      // Brother: the same town, up to twelve years apart; if the brother's father is known he is this one's too.
      const bros = same.filter(c => Math.abs(c.b - k.b) <= 12 * YR && near(c.city, k.city, 25)).filter(c => { const g = group(c.id); return g.length < 5 && spaced(k, g) && (!father[c.id] || canFather(R[father[c.id]], k)); }).map(c => [c, (c.b === k.b ? 1 : 0.45) * rare(c)]);
      const bro = pick(k, bros, 'brother'); if (bro) { if (father[bro.c.id]) add(father[bro.c.id], 'father', k.id); else add(bro.c.id, 'brother', k.id); continue; }
      // The generation between never played, or an uncle or cousin did.
      const kin = pat ? null : pick(k, same.map(c => { const g = (k.b - c.b) / YR, h = near(c.city, k.city, 40); const w = !h ? 0 : g >= 44 && g <= 80 ? 0.12 : g >= 16 && g <= 42 ? 0.05 : 0; return [c, w * rare(c), g >= 44 ? 'grandfather' : 'uncle']; }).filter(x => x[1]), 'kin');
      if (kin) { add(kin.c.id, kin.x, k.id); continue; }
      const cz = pat ? null : pick(k, same.filter(c => Math.abs(c.b - k.b) <= 15 * YR && near(c.city, k.city, 120)).map(c => [c, 0.04 * rare(c)]), 'cousin');
      if (cz) { add(cz.c.id, 'cousin', k.id); continue; }
      // His mother's father: an SBL player from the same town, another name.
      if (uni('mother', k.id) < 0.004) { const gf = (byCity[k.city] || []).filter(c => { const g = (k.b - c.b) / YR; return c.last !== k.last && c.nat === k.nat && g >= 42 && g <= 72 && Object.keys(c.sbl).length >= 3; }); if (gf.length) { add(gf[Math.floor(uni('gf', k.id) * gf.length)].id, 'grandfather', k.id); } }
    }
  }
  // Brothers-in-law, by season.
  const club = {}; Object.values(R).filter(r => !r.p.ootp).forEach(r => Object.entries(r.sbl).forEach(([y, ts]) => ts.forEach(t => push(club[y] = club[y] || {}, t, r))));
  for (let y = Math.max(through + 1, 1874); y <= last; y++) for (const [t, rs] of Object.entries(club[y] || {})) {
    if (uni('wedding', t, y) >= 0.02) continue;
    const vets = rs.filter(r => !wed.has(r.id) && y - r.by <= 34 && [1, 2, 3].every(n => r.sbl[y - n]?.has(+t))).sort((a, b) => a.id - b.id), prs = [];
    vets.forEach((a, i) => vets.slice(i + 1).forEach(b => { if (a.last !== b.last && !(taken.has(a.id) && taken.has(b.id))) prs.push([a, b]); }));
    if (prs.length) { const [a, b] = prs[Math.floor(uni('pair', t, y) * prs.length)]; const l = [a.id, 'brother-in-law', b.id, y, +t]; links.push(l); note(l); }
  }
  return { links, through: last };
}

// The links that follow from the drawn ones: a father's other sons, his father, his brothers and their sons.
function kinship(links) {
  const out = links.map(l => l.slice(0, 3)), have = new Set(out.map(([a, , b]) => a < b ? a + '-' + b : b + '-' + a)), father = {}, sons = {}, sib = {};
  const add = (a, r, b) => { const k = a < b ? a + '-' + b : b + '-' + a; if (a === b || have.has(k)) return; have.add(k); out.push([a, r, b]); };
  links.forEach(([a, r, b]) => { if (r === 'son') [a, r, b] = [b, 'father', a]; if (r === 'father') { father[b] = a; push(sons, a, b); } if (r === 'brother') { push(sib, a, b); push(sib, b, a); } });
  const bros = id => { const s = new Set([id]), q = [id]; while (q.length) { const x = q.pop(); [...(sib[x] || []), ...(father[x] ? sons[father[x]] : [])].forEach(y => { if (!s.has(y)) { s.add(y); q.push(y); } }); } s.delete(id); return [...s]; };
  const all = [...new Set(links.flatMap(l => [l[0], l[2]]))];
  all.forEach(x => bros(x).forEach(y => add(x, 'brother', y)));
  all.forEach(x => { const f = father[x]; if (!f) return; const g = father[f]; if (g) { add(g, 'grandfather', x); if (father[g]) add(father[g], 'great-grandfather', x); }
    bros(f).forEach(u => { add(u, 'uncle', x); (sons[u] || []).forEach(c => add(c, 'cousin', x)); }); });
  return out;
}

// What the numbers say about each pair, for the pages: { 'a-b': [[kind, ...]] } in the link's own order.
function lore(D, links) {
  const F = facts(D), { R } = F, out = {};
  const ring = {}; (D.awards || []).forEach(a => { if (a[3] === 'ring') (ring[a[0]] = ring[a[0]] || {})[a[1]] = 1; });
  const finals = {}; Object.entries(D.seasons).forEach(([y, s]) => Object.entries(s.teams).forEach(([t, r]) => { if (r.champ) finals[y] = +t; }));
  const run = (a, b) => { const by = {}; Object.keys(a.sbl).forEach(y => a.sbl[y].forEach(t => { if (b.sbl[y]?.has(t)) push(by, t, +y); })); return Object.entries(by).sort((p, q) => q[1].length - p[1].length); };
  for (const [a, r, b, y0, t0] of links) {
    const A = R[a], B = R[b]; if (!A || !B) continue; const L = [];
    if (r === 'brother-in-law' && y0) L.push(['wed', y0, t0]);
    if (r === 'father') {
      const away = awayAt(F, A, B); if (away) L.push(['born', away[0], away[1], away[2], F.near(A.city, B.city, 40) ? 1 : 0]);
      if (finals[B.by] && A.sbl[B.by]?.has(finals[B.by])) L.push(['title', finals[B.by], B.by]);
      if (A.dead < B.b) L.push(['posthumous']); else if (A.dead - B.b < 18 * YR) L.push(['orphan', Math.floor((A.dead - B.b) / YR)]);
      Object.entries(A.boss).forEach(([y, ts]) => ts.forEach(t => { if (B.clubs[y]?.has(t) && !L.some(l => l[0] === 'boss')) L.push(['boss', t, +y]); }));
    }
    if (r === 'father' || r === 'grandfather') { const ta = new Set(Object.values(A.sbl).flatMap(s => [...s])), tb = [...new Set(Object.values(B.sbl).flatMap(s => [...s]))].filter(t => ta.has(t)); if (tb.length) L.push(['same', tb]); }
    if (r === 'brother' && A.b === B.b) L.push(['twins']);
    const tm = run(A, B); if (tm.length && r !== 'brother-in-law') L.push(['mates', +tm[0][0], tm[0][1]]);
    if (r === 'father' || r === 'brother') { if (ring[a] && ring[b]) L.push(['rings']); }
    if (L.length) out[a + '-' + b] = L;
  }
  return out;
}

function update(D, rebuild) {
  const was = (!rebuild && read(FILE)) || { links: [], through: 0 }, now = grow(D, was.links, was.through);
  fs.writeFileSync(FILE, `{\n  "_how": ${JSON.stringify(HOW)},\n  "through": ${now.through},\n  "links": [\n${now.links.map(l => '    ' + JSON.stringify(l)).join(',\n')}\n  ]\n}\n`);
  return now.links.slice(was.links.length);
}
// For build.js: every link and its lore.
function forSite(D) {
  const auto = read(FILE)?.links || [], hand = read(path.join(__dirname, 'data', 'family.json'))?.links || [], all = kinship([...hand, ...auto]).filter(([a, , b]) => D.players[a] && D.players[b]);
  const extra = {}; auto.forEach(l => { if (l[3]) extra[l[0] + '-' + l[2]] = l; });
  return { family: all, famLore: lore(D, all.map(l => extra[l[0] + '-' + l[2]] || l)) };
}
module.exports = { update, forSite };

if (require.main === module) {
  const D = require('./sbl-data').load(), dir = path.join(__dirname, 'data', 'staff');
  D.staff = {}; if (fs.existsSync(dir)) fs.readdirSync(dir).filter(f => f.endsWith('.json')).forEach(f => { const x = read(path.join(dir, f)); D.staff[x.year] = x.staff; });
  const add = update(D, process.argv.includes('--rebuild')), n = {}; add.forEach(l => { n[l[1]] = (n[l[1]] || 0) + 1; });
  console.log(`families: ${add.length} new links`, n);
}
