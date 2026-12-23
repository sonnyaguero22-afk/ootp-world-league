// Writes EXPANSION.md from data/expansion-plan.json (club names for the realignment from data/sbl.json).
//   node expansion.js [--data data/sbl.json]
const fs = require('fs');
const path = require('path');
const di = process.argv.indexOf('--data');
const D = require('./sbl-data').load(di > 0 ? process.argv[di + 1] : undefined);
const P = JSON.parse(fs.readFileSync(path.join(__dirname, 'data/expansion-plan.json'), 'utf8'));
const renames = JSON.parse(fs.readFileSync(path.join(__dirname, 'data/renames.json'), 'utf8'));
const { waves, seasons } = P;
// A club's last planned name, with the names before it.
const finalName = (name, logo) => {
  const l = renames[logo];
  const last = l && `${l[l.length - 1].city} ${l[l.length - 1].nick}`;
  return l && last !== name ? `${last} (first the ${name})` : name; // a club can end up back at its first name
};
const NEW = Object.fromEntries(Object.entries(P.realignment.divisions).map(([k, d]) => [k, d.name]));
const realign = Object.fromEntries(Object.values(P.realignment.divisions).map(d => [d.name, d.clubs]));
const cur = {};
for (const y of Object.keys(D.seasons)) Object.assign(cur, D.seasons[y].teams);

const nm = id => finalName(cur[id].name, D.teams[id].logo);
const count = y => 100 + waves.filter(w => w.year <= y).reduce((n, w) => n + w.clubs.length, 0);
const total = count(Infinity), perDiv = total / 20;
let md = `# SBL expansion plan

Generated from \`data/expansion-plan.json\` by \`node expansion.js\` (edit the JSON, not this page). Agreed with Sonny December 2026, cities and nicknames included; grown from 200 to ${total} clubs the same month, to reach the places still missing (Russia among them) without dropping any planned club.

- **Pace:** ${total - 100} new clubs in pairs, one for the Americas and one for the World, from 1901 to 2030: 100 clubs at first, ${count(1913)} by 1913, ${count(1938)} by 1938, ${count(1969)} at the 1969 realignment, ${count(1998)} by 1998, ${total} in 2030. The pairs meant for 1897 and 1899 join with 1901's, so the New Century wave is six clubs. No expansion during the Great War (1914-19), the early Depression or the Second World War (1939-47); a postwar boom as in the majors.
- **Divisions:** always 20. New clubs join today's divisions until **1969**, when the league is redrawn once, as the majors were that year: the seven US and Canada divisions become six, South America splits into the Northern Cone and the Southern Cone, the Gulf clubs join India and its neighbors as the Indian Ocean division, Cairo moves to the Mediterranean, and Iberia takes in Bordeaux, Casablanca and Algiers as Western Seas, later with Marseille and Reykjavík. Eight clubs join that year, so every division starts it with 7 to 10 clubs, and every one ends with ${perDiv}.
- **Playoffs:** 10 division winners and 6 wild cards per sub-league (32 clubs) through **2003**. The change was planned for after 1995, the year the majors first played a wild card, but the run missed it. From **2004**, 24 a side (48), NFL-style (Sonny, December 2026): all 10 division winners plus 14 wild cards; division winners are always seeded above every wild card and host their series; the 8 best division winners get a bye through the first round, and the other 2 host wild cards. Six rounds instead of five (five in each sub-league, then the World Series): a best-of-three First Round comes before today's rounds, which keep their names and lengths, so the postseason runs a few days longer. Entered straight in the real save in the 2004 preseason, after the usual backup, with no trial on a copy (Sonny, December 2026).
- **Seasons:** growing as the majors did, to 154 games from 1904 and 162 from 1961 (table below). Each year's schedule comes from \`node schedule.js --plan --year Y\`, which reads this plan: about 60% of games in the division until 1969 (smaller divisions play each rival more often, up to 18 games), 70% in 1969 and 1970, and 60% again from 1971, when interleague play begins (Sonny, December 2026): each Americas division meets one World division a season, a three-game series between every pair of clubs (about 27 games a club, 36 once divisions have 12), and the pairing moves on every year, so every club meets every club of the other sub-league once in ten years.
- **Each new club needs, in the offseason before its first season:** the club added in OOTP (Commissioner Mode), its AAA, AA and A farm clubs in its own region, a ballpark of its era (named in the local language, added to \`data/stadium-plan.json\`), a logo in its regional style, and a new schedule file. Farm clubs, park names and logos are planned a wave or two ahead, not all now.
- **Still to check in OOTP before 1901 (\`autopilot/EXPANSION-TEST.md\`):** adding a club to a running save, the most clubs OOTP allows in one division, and whether to hold an expansion draft.

## Season lengths

| From | Games | In the division | |
|---|---|---|---|
${seasons.map(s => `| ${s.year} | ${s.games} | about ${s.div} | ${s.note || ''} |`).join('\n')}

## Waves

| Year | Americas | joins | World | joins | Clubs |
|---|---|---|---|---|---|
`;
const dname = (c, pre) => pre ? D.divs[`${c.sub}-${c.div}`] : NEW[`${c.sub}-${c.divFrom1969}`];
let lastEra = '';
for (const w of waves) {
  if (w.era !== lastEra) { md += `| **${w.era}** | | | | | |\n`; lastEra = w.era; }
  const [a, b] = w.clubs;
  const cell = c => `${c.city} ${c.nick}${c.note ? ` (${c.note})` : ''}`;
  md += `| ${w.year} | ${cell(a)} | ${dname(a, w.year < 1969)} | ${cell(b)} | ${dname(b, w.year < 1969)} | ${count(w.year)} |\n`;
}
const ready = waves.flatMap(w => w.clubs.filter(c => c.firstPark).map(c => ({ ...c, year: w.year })));
if (ready.length) {
  md += `\n## Clubs ready to add\n\n| Season | Club | Division | First ballpark | AAA | AA | A |\n|---|---|---|---|---|---|---|\n`;
  for (const c of ready) md += `| ${c.year} | ${c.city} ${c.nick} (${c.abbr}) | ${dname(c, c.year < 1969)} | ${c.firstPark.park}, ${c.firstPark.capacity.toLocaleString('en-US')}: ${c.firstPark.quirk} | ${c.farm.map(f => `${f.city} ${f.nick}`).join(' | ')} |\n`;
}
md += `\n## The 1969 realignment\n\nClubs in each division once all ${total} have joined; *italic* clubs are still to come in 1969.\n\n`;
for (const s of [0, 1]) {
  md += `### ${D.subs[s]}\n\n| Division | Clubs |\n|---|---|\n`;
  for (const [k, name] of Object.entries(NEW)) {
    if (k[0] !== String(s)) continue;
    const old = realign[name].map(nm);
    const neu = waves.flatMap(w => w.clubs.filter(c => `${c.sub}-${c.divFrom1969}` === k).map(c => w.year <= 1969 ? finalName(`${c.city} ${c.nick}`, c.logo) : `*${c.city} ${c.nick} (${w.year})*`));
    const moved = (P.moves || []).filter(m => m.sub === s), label = m => finalName(m.club, D.teams[m.id].logo);
    const gone = moved.filter(m => m.from === +k.split('-')[1]).map(label), come = moved.filter(m => m.to === +k.split('-')[1]).map(m => `${label(m)} (from ${m.year})`);
    const stay = [...old, ...neu].filter(n => !gone.some(g => n.replace(/^\*/, '').startsWith(g)));
    if (stay.length + come.length !== perDiv) console.log(`${name}: ${stay.length + come.length} clubs, not ${perDiv}`);
    md += `| ${name} | ${[...stay, ...come].join(', ')} |\n`;
  }
  md += '\n';
}
if (P.moves?.length) {
  md += `## Clubs that change division\n\n| Season | Club | From | To | Why |\n|---|---|---|---|---|\n`;
  for (const m of P.moves) md += `| ${m.year} | ${m.club} | ${NEW[`${m.sub}-${m.from}`]} | ${NEW[`${m.sub}-${m.to}`]} | ${m.why} |\n`;
  md += '\n';
}
md += `## Name changes\n\nFrom \`data/renames.json\`: rare, and never the classic clubs.\n\n| Season | New name | Why |\n|---|---|---|\n`;
for (const r of Object.entries(renames).filter(([k]) => k[0] !== '_').flatMap(([, l]) => l).sort((a, b) => a.year - b.year)) md += `| ${r.year} | ${r.city} ${r.nick} | ${r.why} |\n`;
fs.writeFileSync(path.join(__dirname, 'EXPANSION.md'), md);
console.log('wrote EXPANSION.md');

