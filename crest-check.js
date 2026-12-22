// Which national crests are still to draw (Sonny, December 2026: every team that plays in a World Baseball Classic gets one).
// classic.js runs it when it picks a field, offseason.js on every import. A crest is logos/png/wbc_<abbr>_<year>.png, and
// data/classic-crests.json says when each country's changes.
const fs = require('fs'), path = require('path');
const at = (...p) => path.join(__dirname, ...p), J = f => JSON.parse(fs.readFileSync(f, 'utf8'));
const isClassic = y => y >= 1904 && (y - 1904) % 4 === 0;
const drawn = () => fs.readdirSync(at('logos', 'png')).filter(f => /^wbc_[a-z]+_\d{4}\.png$/.test(f));
// teams: OOTP nation ids. none: no crest they could wear in `year`; change: a newer one is due by then but not drawn.
function crestsToDraw(teams, year, nations, files = drawn(), timeline = J(at('data', 'classic-crests.json'))) {
  const none = [], change = [];
  for (const n of new Set(teams.map(String))) {
    const [name, abbr] = nations[n], a = `wbc_${abbr.toLowerCase()}_`;
    const have = files.filter(f => f.startsWith(a)).map(f => +f.slice(a.length, -4)).filter(y => y <= year).sort((x, y) => x - y).pop();
    const due = (timeline[abbr] || []).filter(x => x[0] <= year).pop();
    if (have === undefined) none.push(`${name} (${abbr})`);
    else if (due && due[0] > have) change.push(`${name} (${abbr}, ${due[0]}: ${due[2]})`);
  }
  return { none, change };
}
// Every Classic played so far, then the next one, taking the countries that have played as its likely field.
function crestReport(last, nations) {
  const dir = at('data', 'classic'), played = fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => /^\d{4}\.json$/.test(f)).map(f => J(path.join(dir, f))) : [], out = [];
  for (const c of played) { const r = crestsToDraw(c.groups.flat(), c.year, nations); if (r.none.length) out.push({ urgent: true, text: `${c.year} teams with no crest: ${r.none.join(', ')}` });
    if (r.change.length) out.push({ urgent: true, text: `${c.year} teams still in an outdated crest: ${r.change.join('; ')}` });
    if (!fs.existsSync(at('logos', 'png', `classic_${c.year}.png`))) out.push({ urgent: true, text: `the ${c.year} Classic has no logo (classic_${c.year}.png)` }); }
  let next = last + 1; while (!isClassic(next)) next++;
  if (!played.some(c => c.year === next)) { const r = crestsToDraw(played.flatMap(c => c.groups.flat()), next, nations); if (r.change.length) out.push({ urgent: next === last + 1, text: `crests that change by the ${next} Classic: ${r.change.join('; ')}` }); }
  return out;
}
module.exports = { crestsToDraw, crestReport };
