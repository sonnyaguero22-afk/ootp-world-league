// Writes autopilot/offseason.json: for each season, the changes to make in OOTP in the offseason before it,
// so a run of the sim (by hand or by Claude driving OOTP, see AUTOPILOT.md) can apply them without working
// anything out. From data/stadium-plan.json (ballpark name and capacity) and data/rebrands.json (new primary
// logos and reverts, copied into the save's logo folder under the club's OOTP logo file name).
// Lights and other changes with no name or capacity change have nothing to enter in OOTP and are left out.
// Usage: node offseason.js            (rewrite the file)
//        node offseason.js <season>   (also print that season's list)
const fs = require('fs');
const path = require('path');
const read = f => JSON.parse(fs.readFileSync(path.join(__dirname, 'data', f), 'utf8'));
const sbl = require('./sbl-data').load(), { teams, seasons } = sbl;
const last = Math.max(...Object.keys(seasons).map(Number));
{ // the season's new players may have relatives already in the league (data/families.json); a failure never stops the import
  const r = require('child_process').spawnSync(process.execPath, ['--max-old-space-size=6000', path.join(__dirname, 'families.js')], { encoding: 'utf8' });
  console.log(r.status === 0 ? r.stdout.trim() : `${process.env.GITHUB_ACTIONS ? '::warning::' : ''}families.js failed: ${(r.stderr || '').slice(-400)}`);
}
require('./rebrand-seed')(teams, seasons, last); // new clubs get a logo schedule of their own
if (require('./stadium-seed')(sbl)) { require('./stadiums'); process.exitCode = 0; } // and an entry for their first ballpark, with STADIUMS.md to match
const plan = read('stadium-plan.json');
const rebrands = read('rebrands.json');
const renames = read('renames.json');
const halls = require('./hof')(sbl).teams;
const club = id => `${teams[id].city} ${teams[id].nick}`;
const png = f => fs.existsSync(path.join(__dirname, 'logos', 'png', f));

const out = {};
const season = y => (out[y] ||= { names: [], parks: [], logos: [] });

for (const [id, p] of Object.entries(plan)) {
  if (id.startsWith('_') || !teams[id]) continue;
  let name = teams[id].park, cap = teams[id].cap;
  for (const e of [...p.events].sort((a, b) => a.year - b.year)) {
    const change = {};
    if (e.park && e.park !== name) change.name = name = e.park;
    if (e.capacity && e.capacity !== cap) change.capacity = cap = e.capacity;
    // Fences moved in or a park rebuilt: the same park with new distances.
    if (!Object.keys(change).length && !(e.dims && e.type !== 'New ballpark')) continue;
    // A new park takes the club's Hall of Fame along: its plaques and statues (site lore, nothing to enter in OOTP).
    const legends = e.type === 'New ballpark' ? (halls[id] || []).filter(h => h.y < e.year).map(h => ({ player: sbl.players[h.p].n, inducted: h.y, ...h.statue ? { statue: true } : {} })) : [];
    season(e.year).parks.push({ team: +id, club: club(id), type: e.type, park: name, capacity: cap, ...change.name ? { rename: true } : {}, ...e.dims ? { dims: e.dims } : {}, ...legends.length ? { legends } : {} });
  }
}

for (const [id, r] of Object.entries(rebrands)) {
  if (id.startsWith('_') || !teams[id]) continue;
  const base = teams[id].logo.replace(/\.png$/, '');
  for (const y of r.logos || []) {
    const back = r.reverts?.[y];
    const file = back === undefined ? `${base}_${y}.png` : back === 0 ? `${base}.png` : `${base}_${back}.png`;
    season(y).logos.push({ team: +id, club: club(id), copy: `logos/png/${file}`, as: teams[id].ootpLogo || teams[id].logo, drawn: png(file), ...back !== undefined ? { revert: back || 'original' } : {} });
  }
}

// Rebrands already drawn for seasons played so far are site-only until now: put the latest one in the save
// before the next season.
for (const [id, r] of Object.entries(rebrands)) {
  if (id.startsWith('_') || !teams[id]) continue;
  const done = (r.logos || []).filter(y => y <= last);
  if (!done.length || (r.logos || []).includes(last + 1)) continue; // a rebrand due next season replaces it anyway
  const y = done[done.length - 1], back = r.reverts?.[y], base = teams[id].logo.replace(/\.png$/, '');
  const file = back === undefined ? `${base}_${y}.png` : back === 0 ? `${base}.png` : `${base}_${back}.png`;
  if (png(file)) season(last + 1).logos.push({ team: +id, club: club(id), copy: `logos/png/${file}`, as: teams[id].ootpLogo || teams[id].logo, drawn: true, catchup: y });
}

// The era check (era.js): only when the league has drifted from MLB's same years does the next offseason
// get an `era` entry with the modifiers to change; while it tracks, nothing is listed.
const eraCheck = require('./era')(sbl);
if (eraCheck.hr?.multiplyModifierBy || eraCheck.k?.multiplyModifierBy) season(last + 1).era = eraCheck;
console.log(`${process.env.GITHUB_ACTIONS ? (eraCheck.status.startsWith("drifting") ? "::warning::" : "::notice::") : ""}era check ${eraCheck.years?.join('-') || ''}: ${eraCheck.status} (HR/G ${eraCheck.hr?.sbl} vs MLB ${eraCheck.hr?.mlb}, K/G ${eraCheck.k?.sbl} vs MLB ${eraCheck.k?.mlb})`);

// Clubs that change their name (data/renames.json), with the logo that comes with it. Expansion clubs are listed
// before they join, with no team id yet.
for (const [logo, list] of Object.entries(renames)) {
  if (logo.startsWith('_')) continue;
  const id = Object.keys(teams).find(i => teams[i].logo === logo);
  for (const r of list) {
    const s = season(r.year), name = `${r.city} ${r.nick}`;
    s.names.push({ ...id ? { team: +id } : {}, city: r.city, nick: r.nick, ...r.abbr ? { abbr: r.abbr } : {}, logoFile: teams[id]?.ootpLogo || logo, why: r.why });
    if (r.logo) s.logos.push({ ...id ? { team: +id } : {}, club: name, copy: `logos/png/${r.logo}`, as: teams[id]?.ootpLogo || logo, drawn: png(r.logo) });
  }
}

// The league badge is redrawn rarely (data/league-marks.json): copy the new one over OOTP's league logo the offseason before.
// Division and sub-league marks are site only.
const marks = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'league-marks.json'), 'utf8')), lgLogo = sbl.league?.logo || 'strawhat_baseball_league.png';
for (const [y, e] of Object.entries(marks)) {
  if (!/^\d{4}$/.test(y) || +y <= last) continue;
  if ((e.redraw || []).includes(lgLogo)) { const file = lgLogo.replace('.png', `_${y}.png`); season(y).logos.push({ club: 'the league', copy: `logos/png/${file}`, as: lgLogo, drawn: png(file) }); }
  const missing = [...(e.redraw || []).map(m => m.replace('.png', `_${y}.png`)), ...(e.new || [])].filter(m => !png(m));
  if (missing.length && +y - last <= 12) console.log(`${process.env.GITHUB_ACTIONS ? '::warning::' : ''}league marks for ${y} still to draw: ${missing.join(', ')}`);
}

// The championship series gets its own logo from 1978 (CLAUDE.md, World Series logos): draw them a few years ahead.
// A plain design serves several seasons (KEEP in logos/series.js), so only the years no design covers are listed.
const { wsFile } = require('./logos/series.js');
const wsDue = Array.from({ length: 4 }, (_, i) => last + 1 + i).filter(y => y >= 1978 && !wsFile(y, png));
if (wsDue.length) console.log(`${process.env.GITHUB_ACTIONS ? '::warning::' : ''}World Series logos still to draw (logos/series.js): ${wsDue.join(', ')}`);

// Who hosts the All-Star Game, for the next ten seasons (allstar-hosts.js).
for (const [y, id] of Object.entries(require('./allstar-hosts').planHosts(last + 1, last + 10, sbl, plan))) season(y).allstar = { team: id, club: club(id) };
// Brawls, crowd trouble and scandals of the seasons not yet drawn (incidents.js), after the votes below.
// Who hosts the World Baseball Classic: the votes due by now are held here (classic-hosts.js), six years ahead.
for (const [y, [city, nation]] of Object.entries(require('./classic-hosts').classicHosts(sbl))) if (+y > last) season(y).classic = { city, nation, country: sbl.nations[nation][0] };
require('./incidents').drawIncidents(sbl);
// The running stories: rivalries, supporters, corruption cases, the row after a Classic vote (lore.js), after the incidents.
{ const { missing } = require('./lore').drawLore(sbl); if (missing.length) console.log(`${process.env.GITHUB_ACTIONS ? '::warning::' : ''}Lore still to write (data/supporters.json, data/rivalry-lore.json): ${missing.join(', ')}`); }

// The curses: which long waits earned one this season, and which ended (curses.js).
{ const { missing } = require('./curses').drawCurses(sbl); if (missing.length) console.log(`${process.env.GITHUB_ACTIONS ? '::warning::' : ''}Curses still to write (data/curse-text.json, a story of its own for each): ${missing.join(', ')}`); }

// The one planned change of playoff format (EXPANSION.md): listed until its season has been played.
if (last < 2004) season(2004).playoffs = { perSubLeague: 24, divisionWinners: 10, wildCards: 14, byes: 8, rounds: [['First Round', 3], ['Opening Series', 3], ['Wild Card Series', 5], ['Division Series', 5], ['League Championship Series', 7], ['World Series', 7]] };

const sorted = Object.fromEntries(Object.keys(out).sort().map(y => [y, out[y]]));
fs.mkdirSync(path.join(__dirname, 'autopilot'), { recursive: true });
fs.writeFileSync(path.join(__dirname, 'autopilot', 'offseason.json'),
  '{\n"_how": "Changes to make in OOTP in the offseason BEFORE each season (written by offseason.js; do not edit by hand). allstar: set this club as the All-Star Game location. classic: the World Baseball Classic of that spring is played in this city (host and all eight group sites). names: give the club whose logo file is logoFile this city, nickname and (if listed) abbreviation. parks: set the club\'s ballpark name and capacity. logos: copy the file over the club\'s logo in the save (drawn: false means it is not drawn yet; skip it and note it). legends: the club Hall of Famers whose plaques and statues move to a new park (site lore from hof.js; nothing to enter in OOTP). era (only when the league has drifted from real MLB two seasons running): multiply the SBL home run or strikeout modifier in the league setup by multiplyModifierBy; with no era entry, leave the modifiers alone. playoffs: set this format in the SBL League Settings (clubs per sub-league, wild cards, byes for the best division winners, division winners seeded above every wild card, the name and best-of of each round) in the preseason, after the backup, and read it back before saving; with no playoffs entry, leave the format alone.",\n'
  + Object.entries(sorted).map(([y, s]) => `${JSON.stringify(y)}: ${JSON.stringify(s)}`).join(',\n') + '\n}\n');

// New ballparks opening within three seasons that still carry a stand-in name, setting or no ground rule of their own.
const rules = read('ground-rules.json');
const drafts = Object.entries(plan).filter(([id]) => teams[id]).flatMap(([id, p]) => p.events.filter(e => e.type === 'New ballpark' && e.year > last && e.year <= last + 3 && (e.dims?.draft || !rules[id]?.[e.park])).map(e => `${e.year} ${club(id)} (${e.park})`)).sort();
if (drafts.length) console.log(`${process.env.GITHUB_ACTIONS ? '::warning::' : ''}New ballparks still needing a name, setting or ground rule of their own: ${drafts.join(', ')}`);

// Every All-Star Game gets its own logo once its host is known: list the ones still to draw (Sonny, December 2026, after
// 1900 to 1903 slipped by).
const gamesDir = path.join(__dirname, 'data', 'games');
const undrawn = fs.readdirSync(gamesDir).filter(f => /^\d{4}\.json$/.test(f)).map(f => +f.slice(0, 4)).sort((a, b) => a - b)
  .filter(yr => !png(`allstar_${yr}.png`)).map(yr => [yr, JSON.parse(fs.readFileSync(path.join(gamesDir, `${yr}.json`), 'utf8')).allstar]).filter(([, g]) => g);
// Rebrands due by next season with no logo drawn: the site keeps showing the old mark until they are.
const overdue = Object.entries(out).filter(([y]) => +y <= last + 1).flatMap(([y, s]) => (s.logos || []).filter(l => !l.drawn).map(l => `${y} ${l.club}`));
// Clubs with no logo at all (the site shows a plain circle, the game OOTP's stock one), and expansion clubs
// joining within three seasons whose first logo isn't drawn (file: city_nick, lowercase, no accents).
const bare = Object.values(teams).filter(t => t.logo && !png(t.logo)).map(t => `${t.city} ${t.nick}`);
const slug = c => `${c.city}_${c.nick}`.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '_') + '.png';
const comingClubs = require('./data/expansion-plan.json').waves.filter(w => w.year > last && w.year <= last + 3)
  .flatMap(w => w.clubs.map(c => [w.year, c])).filter(([, c]) => !png(slug(c)) && !Object.values(teams).some(t => t.city === c.city && t.nick === c.nick))
  .map(([y, c]) => `${y} ${c.city} ${c.nick} (${slug(c)})`);
if (bare.length) console.log(`${process.env.GITHUB_ACTIONS ? '::warning::' : ''}Clubs with no logo drawn (the site shows a plain circle): ${bare.join(', ')}`);
if (comingClubs.length) console.log(`${process.env.GITHUB_ACTIONS ? '::warning::' : ''}Expansion clubs joining soon with no logo drawn: ${comingClubs.join(', ')}`);
if (overdue.length) console.log(`${process.env.GITHUB_ACTIONS ? '::warning::' : ''}Club logos due but not drawn (the site shows the old mark): ${overdue.join(', ')}`);
if (undrawn.length) console.log(`${process.env.GITHUB_ACTIONS ? '::warning::' : ''}All-Star logos still to draw: ${undrawn.map(([yr, g]) => `${yr} ${teams[g.host]?.city || '?'}`).join(', ')}`);

// Every team that plays in a World Baseball Classic gets a crest, and the ones whose flags change get a new one.
for (const c of require('./crest-check').crestReport(last, sbl.nations)) console.log(`${process.env.GITHUB_ACTIONS && c.urgent ? '::warning::' : ''}National crests: ${c.text}`);

const y = process.argv[2];
if (y) {
  const s = sorted[y] || { names: [], parks: [], logos: [] };
  console.log(`Before the ${y} season:`);
  if (s.classic) console.log(`  World Baseball Classic in ${s.classic.city}, ${s.classic.country}`);
  if (s.allstar) console.log(`  all-star game at ${s.allstar.club}`);
  s.names.forEach(r => console.log(`  name  the club with logo ${r.logoFile} becomes the ${r.city} ${r.nick}${r.abbr ? ` (${r.abbr})` : ''}: ${r.why}`));
  s.parks.forEach(p => console.log(`  park  ${p.club}: ${p.park}, capacity ${p.capacity} (${p.type})${p.legends ? `; moving the club Hall of Fame: ${p.legends.map(l => l.player + (l.statue ? ' (statue)' : '')).join(', ')}` : ''}${p.dims ? `\n        lines ${p.dims.lines.join('/')}  walls ${p.dims.walls.join('/')}  ${p.dims.quirk}` : ''}`));
  s.logos.forEach(l => console.log(`  logo  ${l.club}: copy ${l.copy} as ${l.as}${l.drawn ? '' : '  (NOT DRAWN YET)'}`));
  if (s.era) for (const [k, n] of [['hr', 'home run'], ['k', 'strikeout']]) if (s.era[k].multiplyModifierBy) console.log(`  era   multiply the SBL ${n} modifier by ${s.era[k].multiplyModifierBy} (${s.era[k].sbl} a game vs MLB's ${s.era[k].mlb})`);
  if (s.playoffs) console.log(`  playoffs ${s.playoffs.perSubLeague} a side (${s.playoffs.divisionWinners} division winners, ${s.playoffs.wildCards} wild cards), byes for the ${s.playoffs.byes} best division winners, rounds: ${s.playoffs.rounds.map(([n, b]) => `${n} best of ${b}`).join(', ')}`);
  if (!s.allstar && !s.names.length && !s.parks.length && !s.logos.length && !s.era && !s.playoffs) console.log('  nothing to change');
}
