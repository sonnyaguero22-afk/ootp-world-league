// Gives every club with no entry in data/stadium-plan.json one of its own: the park it joined the league with, which it keeps.
// Until December 2026 this drew each club a whole plan through 2030; Sonny then set an end to stadium building: the last new
// park and the last change come in 2015, and a club that joins later stays in its first park. offseason.js runs it on every
// import, so an expansion club gets its entry as soon as OOTP gives it an id. Never rewritten once in the file.
const fs = require('fs'), path = require('path');
const FILE = path.join(__dirname, 'data', 'stadium-plan.json');

// The first event of a club's plan: the park it opened with, as the game had it.
function firstEvent(id, joined, firsts) {
  const pk = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'parks', `${joined}.json`), 'utf8')).parks[id];
  const p = firsts.find(f => f.park.normalize('NFD').replace(/[\u0300-\u036f]/g, '') === pk[1].normalize('NFD').replace(/[\u0300-\u036f]/g, ''));
  return { year: joined, type: 'New ballpark', park: pk[1], capacity: pk[2], note: 'the park the club joined the league with', dims: { lines: pk[4], walls: pk[5], ...p?.quirk ? { quirk: p.quirk } : {} } };
}

module.exports = (D) => {
  const src = fs.readFileSync(FILE, 'utf8'), plan = JSON.parse(src), lines = [], names = [];
  const firsts = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'expansion-plan.json'), 'utf8')).waves.flatMap(w => w.clubs).map(c => c.firstPark).filter(Boolean);
  const years = Object.keys(D.seasons).map(Number).sort((a, b) => a - b), fresh = Object.keys(D.teams).filter(i => !plan[i]);
  for (const id of fresh) {
    const joined = years.find(y => D.seasons[y].teams?.[id]); if (!joined || !fs.existsSync(path.join(__dirname, 'data', 'parks', `${joined}.json`))) continue;
    const t = D.teams[id], entry = { kind: 'lifer', events: [firstEvent(id, joined, firsts)] };
    lines.push(`"${id}":${JSON.stringify(entry)}`); names.push(`${t.city} ${t.nick}`);
  }
  if (lines.length) { // added as text, so the rest of the file stays as it is
    const nl = src.includes('\r\n') ? '\r\n' : '\n';
    fs.writeFileSync(FILE, src.replace(/\s*\}\s*$/, '') + ',' + nl + lines.join(',' + nl) + nl + '}' + nl);
    console.log(`Ballpark plans given to ${lines.length} clubs: ${names.join('; ')}`);
  }
  return lines.length;
};
