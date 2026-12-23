// Gives every club with no logo schedule in data/rebrands.json one of its own (Sonny, December 2026: the clubs that
// joined after the first schedules were seeded kept their first logo forever). Seeded by team id, so a schedule never
// changes once written; offseason.js runs it on every import, so a new club gets one as soon as OOTP gives it an id.
// Like the older clubs: steady ones keep a mark 22 to 45 years, restless ones 10 to 22; no alternates since December 2026; from
// 1940 on some rebrands go back to an older mark instead (more often for steady clubs). Nothing is scheduled before
// the season after next, so no logo is due before it can be drawn; overdue ones are spread over the next dozen seasons.
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, 'data', 'rebrands.json');
const END = 2030;

const rng = seed => () => { seed = (seed + 0x6D2B79F5) | 0; let t = seed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

module.exports = (teams, seasons, last) => {
  const r = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const years = Object.keys(seasons).map(Number).sort((a, b) => a - b);
  const added = [];
  for (const id of Object.keys(teams)) {
    if (r[id]) continue;
    const joined = years.find(y => seasons[y].teams && seasons[y].teams[id]) || last;
    const rand = rng(+id * 7919 + 17), between = (a, b) => a + Math.floor(rand() * (b - a + 1));
    const kind = rand() < 0.7 ? 'steady' : 'restless';
    const gap = () => kind === 'steady' ? between(22, 45) : between(10, 22);
    const earliest = last + 2, logos = [], alts = [], reverts = {};
    const first = joined + gap(); // an overdue first rebrand is spread over the next dozen seasons, not all at once
    for (let y = first >= earliest ? first : earliest + between(0, 12); y <= END; y += gap()) logos.push(y);
    const firstAlt = joined + between(12, 30);
    for (let y = firstAlt >= earliest ? firstAlt : earliest + between(0, 15); y <= END; y += between(20, 40)) { /* no new alternates (Sonny, December 2026); the loop stays so that each club's seeded draws below do not change */ }
    logos.forEach((y, i) => { if (i > 0 && y >= 1940 && rand() < (kind === 'steady' ? 0.2 : 0.1)) { const back = [0, ...logos.slice(0, i - 1)]; reverts[y] = back[Math.floor(rand() * back.length)]; } });
    r[id] = { kind, logos, alts, reverts };
    added.push(`${teams[id].city} ${teams[id].nick} (${kind}: ${logos.join(', ') || 'none by ' + END})`);
  }
  if (added.length) {
    const how = r._how; delete r._how; r._how = how; // keep the note last
    fs.writeFileSync(FILE, JSON.stringify(r, null, 1).replace(/^ +/gm, '').replace(/\n/g, '\r\n') + '\r\n');
    console.log(`Logo schedules given to ${added.length} clubs: ${added.join('; ')}`);
  }
};
