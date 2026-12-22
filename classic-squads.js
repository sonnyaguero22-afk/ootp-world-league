// Completes a World Baseball Classic's squads with the men who were named but never got into a game. classic-import.js can
// only see who played: OOTP empties the national rosters after the final. Its player history keeps every selection.
//   node classic-squads.js <year> <text_data.sqlite3> <csv folder exported right after the final> [--check]
// Use a COPY of the save's temp/text_data.sqlite3 (with its -wal file, if there is one), never the live file. Adds to
// data/classic/<year>.json: squad rows stay [player id, name, position, SBL club]; a man in no box score did not play.
const fs = require('fs'), path = require('path');
const { DatabaseSync } = require('node:sqlite');
const [year, dbFile, src] = process.argv.slice(2), check = process.argv.includes('--check');
if (!/^\d{4}$/.test(year) || !dbFile || !src) { console.error('node classic-squads.js <year> <text_data.sqlite3> <csv folder> [--check]'); process.exit(1); }
const at = f => path.join(__dirname, 'data', f), J = f => JSON.parse(fs.readFileSync(f, 'utf8'));
const file = at(`classic/${year}.json`), C = J(file), { nations } = require('./sbl-data').load(), named = new Set(J(at('fixes.json')).named || []);
const split = l => { const o = []; let c = '', q = false; for (const ch of l) { if (ch === '"') q = !q; else if (ch === ',' && !q) { o.push(c); c = ''; } else c += ch; } o.push(c); return o; };
const read = f => { const [h, ...l] = fs.readFileSync(path.join(src, f), 'utf8').trim().split(/\r?\n/).map(split); return l.map(r => Object.fromEntries(h.map((k, i) => [k, r[i]]))); };
const fail = m => { console.error(m); process.exit(1); };

// Who was named, and for which country. OOTP writes "for the <a ...>Spain</a>": the country by any name it goes by.
const db = new DatabaseSync(dbFile, { readOnly: true });
const rows = db.prepare('select player_id p, history_text t from player_history where history_text like ?').all(`%Named to the ${year} World Baseball Classic for %`);
const field = C.groups.flat(), key = s => s.toLowerCase().replace(/^the /, '').replace(/[^a-z\u00c0-\u024f]/g, '');
const byName = {}; for (const n of field) for (const s of nations[n].filter(x => typeof x === 'string')) byName[key(s)] = n;
// OOTP's history breaks accented letters (Cura?ao): then compare the plain letters, if they fit only one country.
const bare = s => key(s).replace(/[^a-z]/g, ''), byBare = s => { const m = new Set(Object.keys(byName).filter(k => bare(k) === bare(s)).map(k => byName[k])); return m.size === 1 ? [...m][0] : undefined; };
const pick = {}, unknown = new Set();
for (const r of rows) { const s = r.t.replace(/<[^>]*>/g, '').match(/Classic for (?:the )?(.+?)\.?\s*$/)[1], n = byName[key(s)] || byBare(s); if (n) pick[r.p] = n; else unknown.add(s); }
if (unknown.size) fail('countries not recognized: ' + [...unknown].join(', '));

// Everyone already saved must be named too, for the same country.
const saved = Object.entries(C.squad).flatMap(([n, l]) => l.map(p => [p[0], +n])), wrong = saved.filter(([p, n]) => pick[p] !== n);
if (!rows.length || wrong.length) fail(`${rows.length} named; ${wrong.length} saved players do not match the history: ${JSON.stringify(wrong.slice(0, 5))}`);
const parent = Object.fromEntries(read('teams.csv').map(t => [t.team_id, +t.parent_team_id || +t.team_id]));
const people = Object.fromEntries(read('players.csv').map(p => [p.player_id, p])), have = new Set(saved.map(x => x[0]));
// The same club rule as classic-import.js, tested on the men already saved.
const club = p => parent[p.team_id] || 0, off = Object.values(C.squad).flat().filter(p => people[p[0]] && club(people[p[0]]) !== p[3]);
if (off.length) fail(`${off.length} saved players have another club in this export, so it is not the one from after the final: ${JSON.stringify(off.slice(0, 4))}`);
let added = 0;
for (const [id, n] of Object.entries(pick)) {
  if (have.has(+id)) continue;
  const p = people[id]; if (!p) fail(`player ${id} is not in players.csv`);
  C.squad[n].push([+id, named.has(+id) ? p.last_name : `${p.first_name} ${p.last_name}`.trim(), +p.position, club(p)]); added++;
}
for (const l of Object.values(C.squad)) l.sort((a, b) => a[0] - b[0]);
const sizes = Object.values(C.squad).map(l => l.length);
console.log(`${year}: ${rows.length} named, ${saved.length} played, ${added} added; ${Math.min(...sizes)} to ${Math.max(...sizes)} a squad`);
if (!check && added) fs.writeFileSync(file, JSON.stringify(C));
