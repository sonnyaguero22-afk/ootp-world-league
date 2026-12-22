// World Baseball Classic: picks the 32 strongest countries, draws eight groups of four (seeded, so a year's draw never
// changes) and writes the group stage as an OOTP schedule. Plan and rules: CLASSIC.md.
// node classic.js --year Y [--start MM-DD]
const fs = require('fs'), path = require('path');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : process.argv[i + 1]; };
const Y = +arg('year', 0), start = arg('start', '03-04');
if (!Y || !/^\d\d-\d\d$/.test(start)) { console.error('node classic.js --year Y [--start MM-DD]'); process.exit(1); }
const D = require('./sbl-data').load();
const last = Math.max(...Object.keys(D.seasons).map(Number).filter(y => y < Y));

// Strength: wins above replacement per game over the last three SBL seasons, pulled toward average for small samples.
const C = {};
for (const [id, p] of Object.entries(D.players)) {
  if (p.ret || !D.nations[p.nat]) continue;
  const c = C[p.nat] ??= { nat: +p.nat, name: D.nations[p.nat][0], abbr: D.nations[p.nat][1], n: 0, P: 0, C: 0, h: [], s: [] };
  c.n++; if (p.pos == 1) c.P++; if (p.pos == 2) c.C++;
  const sbl = r => r[0] > last - 3 && r[0] <= last && r[2] == 1 && r[3] == 0;
  let vol = 0, war = 0;
  for (const r of ((p.pos == 1 ? D.pit : D.bat)[id] || []).filter(sbl)) { vol += r[p.pos == 1 ? 9 : 5]; war += r[r.length - 1]; }
  if (vol) p.pos == 1 ? c.s.push(27 * war / (vol + 300)) : c.h.push([p.pos, 4.2 * war / (vol + 200)]);
}
// Countries with no team in some years (CLASSIC.md): Austria from its annexation in 1938 until 1945.
const OUT = { AUT: [1938, 1945], CZE: [1939, 1945] }, plays = c => !OUT[c.abbr] || Y < OUT[c.abbr][0] || Y >= OUT[c.abbr][1];
// The host qualifies automatically, as at a World Cup, from the first Classic whose host was voted on (classic-hosts.js).
const CH = require('./classic-hosts'), hostNat = Y >= CH.FIRST ? CH.classicHosts(D)[Y]?.[1] : null;
const ranked = Object.values(C).filter(c => c.n >= 20 && c.P >= 5 && plays(c)).map(c => {
  const h = c.h.sort((a, b) => b[1] - a[1]), s = c.s.sort((a, b) => b - a).slice(0, 4);
  let w = 0;
  for (let pos = 2; pos <= 9; pos++) { const i = h.findIndex(x => x[0] == pos); w += i < 0 ? -0.01 : h.splice(i, 1)[0][1]; }
  return { ...c, str: 0.3 + w + (s.length ? s.reduce((a, b) => a + b, 0) / 4 : 0) };
}).sort((a, b) => b.str - a.str);
const hostTeam = ranked.find(c => c.nat === hostNat);
if (hostNat && !hostTeam) console.log(`The host, ${D.nations[hostNat][0]}, has too few players for a team.`);
// It is drawn from the first pot, whatever its strength, and pushes out the last of the 32 if it was not among them.
const field = hostTeam ? [hostTeam, ...ranked.filter(c => c !== hostTeam).slice(0, 31)] : ranked.slice(0, 32);
if (field.length < 32) { console.error('Only ' + field.length + ' countries are deep enough.'); process.exit(1); }

// Draw: four pots of eight by strength, one from each pot to a group.
let seed = Y * 2654435761 >>> 0;
const rnd = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const groups = Array.from({ length: 8 }, () => []);
for (let pot = 0; pot < 4; pot++) {
  const o = [...groups.keys()];
  for (let i = 7; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; }
  if (!pot && hostTeam) { const j = o.indexOf(0); [o[0], o[j]] = [o[j], o[0]]; } // the host in group A
  o.forEach((g, i) => groups[g].push(field[pot * 8 + i]));
}

// Three rounds, groups A-D one day and E-H the next. Teams are numbered by group, then alphabetically, as OOTP numbers clubs.
const games = [], ROUNDS = [[[0, 3], [1, 2]], [[3, 1], [2, 0]], [[0, 1], [2, 3]]];
groups.forEach((g, k) => {
  const byName = [...g].sort((a, b) => a.name.localeCompare(b.name));
  g.forEach(t => t.num = k * 4 + byName.indexOf(t) + 1);
  ROUNDS.forEach((r, i) => r.forEach(([a, h]) => games.push({ day: 2 * i + 1 + (k > 3), a: g[a], h: g[h] })));
});
games.sort((a, b) => a.day - b.day);
const [m, d] = start.split('-').map(Number);
const type = 'ILN_BGN_G3_SL1_D1_T4_D2_T4_D3_T4_D4_T4_D5_T4_D6_T4_D7_T4_D8_T4_C_';
const out = path.join('schedules', `classic_${Y}_32.lsdl`);
fs.writeFileSync(path.join(__dirname, out), `<?xml version="1.0" encoding="ISO-8859-1"?>
<SCHEDULE type="${type}" inter_league="0" balanced_games="0" games_per_team="3" start_day_of_week="${new Date(Date.UTC(Y, m - 1, d)).getUTCDay() + 1}" start_month="${m}" start_day="${d}">
<GAMES>
${games.map(g => `<GAME day="${g.day}" time="-1" away="${g.a.num}" home="${g.h.num}" />`).join('\n')}
</GAMES>
</SCHEDULE>
`);
console.log(`Field from the ${last} season; ${out}`);
groups.forEach((g, k) => console.log(`| ${'ABCDEFGH'[k]} | ${g.map(t => `${t.name} (${t.abbr}, ${t.nat})`).join(' | ')} |`));
console.log('Opening day: ' + games.filter(g => g.day == 1).map(g => `${g.a.name} at ${g.h.name}`).join('; '));
const need = require('./crest-check').crestsToDraw(field.map(t => t.nat), Y, D.nations);
console.log(`Crests to draw before ${Y}: no crest yet: ${need.none.join(', ') || 'none'}; due to change: ${need.change.join('; ') || 'none'}`);
console.log('Thinnest: ' + [...field].sort((a, b) => a.n - b.n).slice(0, 8).map(t => `${t.name} ${t.n} active, ${t.P} P, ${t.C} C`).join('; '));
