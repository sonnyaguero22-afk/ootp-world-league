// Where new players should come from, season by season, so the draft and player pool follow the expansion plan.
// Writes data/player-origins.json and PLAYER-POOL.md from data/expansion-plan.json and data/sbl.json.
//   node origins.js
// Rule: each region outside the United States gets the average of today's world mix and its share of the clubs,
// and never less than today's mix; the United States gets the rest. Inside a region, half goes to the countries
// with clubs by number of clubs (the floor for each), half is left to OOTP's own spread across the region.
const fs = require('fs');
const path = require('path');
const read = f => JSON.parse(fs.readFileSync(path.join(__dirname, 'data', f), 'utf8'));
const P = read('expansion-plan.json'), D = require('./sbl-data').load();
const BASE = { 'United States': 25, Canada: 5, 'Latin America': 20, 'East Asia': 17, Europe: 18, 'South and Southeast Asia': 5, Africa: 4, 'Middle East': 3, Oceania: 3 };
const LEAD = 5; // years before its first club that a country opens
const SAME = { 'The United States': 'United States', 'Guam (United States)': 'Guam', England: 'United Kingdom', Scotland: 'United Kingdom', 'The Netherlands': 'Netherlands', 'Chinese Taipei': 'Taiwan', 'Ottoman Empire': 'Turkey', 'Russian Empire': 'Russia', 'Soviet Union': 'Russia', 'Kingdom of Serbs, Croats and Slovenes': 'Serbia', Congo: 'DR Congo', 'Netherlands Antilles': 'Curaçao' };
const CITY = { Dhaka: 'Bangladesh' };
const REGION = {
  'United States': ['United States'], Canada: ['Canada'],
  'Latin America': ['Mexico', 'Cuba', 'Dominican Republic', 'Puerto Rico', 'Panama', 'Nicaragua', 'Guatemala', 'Costa Rica', 'Curaçao', 'Jamaica', 'Trinidad & Tobago', 'Venezuela', 'Colombia', 'Ecuador', 'Peru', 'Bolivia', 'Suriname', 'Guyana', 'Brazil', 'Argentina', 'Chile', 'Uruguay', 'Paraguay'],
  'East Asia': ['Japan', 'South Korea', 'North Korea', 'China', 'Taiwan', 'Hong Kong', 'Mongolia'],
  Europe: ['United Kingdom', 'Ireland', 'France', 'Spain', 'Portugal', 'Italy', 'Germany', 'Netherlands', 'Belgium', 'Switzerland', 'Austria', 'Czech Republic', 'Hungary', 'Poland', 'Denmark', 'Sweden', 'Norway', 'Iceland', 'Serbia', 'Romania', 'Greece', 'Turkey', 'Russia'],
  'South and Southeast Asia': ['India', 'Pakistan', 'Bangladesh', 'Sri Lanka', 'Singapore', 'Malaysia', 'Thailand', 'Cambodia', 'Myanmar', 'Vietnam', 'Indonesia', 'Philippines'],
  Africa: ['Egypt', 'Morocco', 'Algeria', 'Tunisia', 'Cape Verde', 'Senegal', 'Ivory Coast', 'Ghana', 'Nigeria', 'DR Congo', 'Uganda', 'Ethiopia', 'Kenya', 'Tanzania', 'South Africa'],
  'Middle East': ['Qatar', 'Saudi Arabia', 'United Arab Emirates', 'Iran', 'Iraq', 'Israel'],
  Oceania: ['Australia', 'New Zealand', 'Guam', 'Fiji', 'Papua New Guinea'],
};
const regionOf = Object.fromEntries(Object.entries(REGION).flatMap(([r, l]) => l.map(c => [c, r])));
const land = (country, city) => { const c = CITY[city] || SAME[country] || country; if (!regionOf[c]) throw new Error(`no region for ${c}`); return c; };
// The original 100 clubs, then the plan's (clubs already in the save are counted once, from the plan).
const planned = new Set(P.waves.flatMap(w => w.clubs.map(c => `${c.city} ${c.nick}`)));
const plannedLogos = new Set(P.waves.flatMap(w => w.clubs.map(c => c.logo).filter(Boolean))); // a club keeps its logo name when it is renamed
const clubs = [
  ...Object.values(D.teams).filter(t => !planned.has(`${t.city} ${t.nick}`) && !plannedLogos.has(t.logo)).map(t => { const n = D.nations[t.nation]; return { year: 1871, c: land(n.name || n.n || n[0] || n, t.city) }; }),
  ...P.waves.flatMap(w => w.clubs.map(c => ({ year: w.year, c: land(c.country, c.city) }))),
];
const round = x => Math.round(x * 10) / 10;
const mix = y => {
  const on = clubs.filter(c => c.year <= 1871 || c.year <= y + LEAD), per = {}, reg = {};
  on.forEach(({ c }) => { per[c] = (per[c] || 0) + 1; reg[regionOf[c]] = (reg[regionOf[c]] || 0) + 1; });
  const regions = {}; let rest = 100;
  for (const r of Object.keys(BASE)) if (r !== 'United States') rest -= regions[r] = round(Math.max(BASE[r], (BASE[r] + 100 * (reg[r] || 0) / on.length) / 2));
  regions['United States'] = round(rest);
  const countries = Object.fromEntries(Object.entries(per).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([c, n]) => [c, Math.round(50 * regions[regionOf[c]] * n / reg[regionOf[c]]) / 100]));
  return { regions, countries };
};
const years = [1905, 1910, 1920, 1930, 1945, 1955, 1965, 1975, 1985, 1995, 2005, 2015, 2025];
const out = Object.fromEntries(years.map(y => [y, mix(y)]));
const first = {}; clubs.forEach(({ year, c }) => { first[c] = Math.min(first[c] ?? 9999, year); });
const opens = Object.entries(first).filter(([, y]) => y > 1871).sort((a, b) => a[1] - b[1] || a[0].localeCompare(b[0])).map(([c, y]) => ({ country: c, opens: Math.max(1902, y - LEAD), club: y }));
fs.writeFileSync(path.join(__dirname, 'data', 'player-origins.json'), JSON.stringify({ _how: 'Written by origins.js; do not edit by hand. regions: percent of new players, totals 100. countries: the floor for each country with a club, in percent of all new players.', opens, mixes: out }, null, 1) + '\n');
const R = Object.keys(BASE);
fs.writeFileSync(path.join(__dirname, 'PLAYER-POOL.md'), `# Player pool plan

Written by \`node origins.js\` from the expansion plan (edit the rule there, not this page). As the league reaches new places, the draft and the created players follow. **In OOTP since January 1904** (League Settings > PLAYERS > Amateur Draft Pool Origin), after a test on a copy: 1,421 new players came out 20.6% from the United States against 20.7% set.

- Each region outside the United States gets the average of today's mix and its share of the clubs, never less than today's mix. The United States gets the rest.
- Half of a region's players go to its countries with clubs, by number of clubs (\`data/player-origins.json\` has each country's floor); OOTP spreads the other half.
- A country opens ${LEAD} years before its first club, so the club has local players to draft.

## Percent of new players by region

| From | ${R.join(' | ')} |
|---|${R.map(() => '---|').join('')}
| Today | ${R.map(r => BASE[r]).join(' | ')} |
${years.map(y => `| ${y} | ${R.map(r => out[y].regions[r]).join(' | ')} |`).join('\n')}

## When each new country opens

| Opens | Country | First club |
|---|---|---|
${opens.map(o => `| ${o.opens} | ${o.country} | ${o.club} |`).join('\n')}
`);
const sum = Object.values(out[2025].regions).reduce((a, b) => a + b, 0);
console.log(`${clubs.length} clubs, ${Object.keys(first).length} countries; 2025 mix adds to ${sum.toFixed(1)}`);
