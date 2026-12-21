// Checks data/stadium-plan.json and rewrites the numbers in STADIUMS.md (kinds and the table) from it.
//   node stadiums.js
// Rule (Sonny, December 2026): from 1905 a club's seat changes come at least four years apart.
const fs = require('fs'), path = require('path');
const read = f => JSON.parse(fs.readFileSync(path.join(__dirname, 'data', f), 'utf8'));
const plan = read('stadium-plan.json'), { teams } = require('./sbl-data').load();
const waves = read('expansion-plan.json').waves.flatMap(w => w.clubs);
const clubs = Object.entries(plan).filter(([id]) => !id.startsWith('_'));
// A club too new for the last dump is named from the expansion plan, by its first ballpark.
const club = (id, p) => { const t = teams[id] || waves.find(c => c.firstPark?.park === p.events[0].park); return t ? `${t.city} ${t.nick}` : `Team ${id}`; };
const bad = [], rows = [], kinds = {};
for (const [id, p] of clubs) {
  const name = club(id, p); let prev;
  kinds[p.kind] = (kinds[p.kind] || 0) + 1;
  p.events.forEach((e, i) => {
    if (i && e.year < p.events[i - 1].year) bad.push(`${name}: ${e.year} is out of order`);
    rows.push([e.year, name, e.type, e.park, e.capacity ? e.capacity.toLocaleString('en-US') : '', e.note]);
    if (!e.capacity) return;
    if (prev && e.year >= 1905 && e.year - prev.year < 4) bad.push(`${name}: ${prev.year} and ${e.year} are less than four years apart`);
    if (prev && e.type !== 'New ballpark' && e.park !== prev.park) bad.push(`${name}: ${e.year} changes ${e.park}, but the club plays at ${prev.park}`);
    prev = e;
  });
}
rows.sort((a, b) => a[0] - b[0] || a[1].localeCompare(b[1]));
const f = path.join(__dirname, 'STADIUMS.md'), md = fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
fs.writeFileSync(f, md.slice(0, md.indexOf('\nClub kinds:') + 1) + `Club kinds: ${kinds.lifer} lifers, ${kinds.traditional} traditional, ${kinds.mover} movers.\n\n| Season | Club | Change | Park | Capacity | Notes |\n|---|---|---|---|---|---|\n` + rows.map(r => `| ${r.join(' | ')} |`).join('\n') + '\n');
console.log(`${clubs.length} clubs, ${rows.length} changes, ${bad.length} problems`);
bad.forEach(b => console.log('  ' + b));
if (bad.length) process.exitCode = 1;
