// Coaching staffs by season. OOTP's coaches.csv holds only each coach's current job, so every dump's staffs are
// saved once to data/staff/<year>.json (backfilled 1873-1893 from the release zips), as [coach id, team id,
// occupation] for everyone employed. Occupations, read from the coaches' skills: 1 general manager, 2 manager,
// 3 bench coach, 4 pitching coach, 5 hitting coach, 6 scouting director, 12 trainer, 13 front office,
// 14 and 15 base coaches. A dump is written on December 31, so a year's file is the staff at the end of that season.
const fs = require('fs');
const path = require('path');

module.exports = function saveStaff(rows, year, dataDir) {
  const dir = path.join(dataDir, 'staff');
  fs.mkdirSync(dir, { recursive: true });
  const staff = rows.filter(c => +c.team_id > 0 && +c.occupation > 0).map(c => [+c.coach_id, +c.team_id, +c.occupation])
    .sort((a, b) => a[1] - b[1] || a[2] - b[2] || a[0] - b[0]);
  fs.writeFileSync(path.join(dir, `${year}.json`), JSON.stringify({ year: +year, staff }) + '\n');
  return staff.length;
};
