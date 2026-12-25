// Turns an OOTP CSV dump into the compact data the site is built from.
// Usage: node import.js <folder with the dump's CSV files>
// Writes data/sbl.json (rebuilt from each dump, which holds every season so far)
// data/playoffs/<year>.json (OOTP keeps only the latest bracket, so each one is saved once)
// and data/games/<year>.json (the season's results and postseason box scores, via games.js).
const fs = require('fs');
const path = require('path');

const SRC = process.argv[2];
if (!SRC) { console.error('usage: node import.js <csv folder>'); process.exit(1); }
const OUT = path.join(__dirname, 'data');
const LEAGUE = '200'; // the SBL; 201-203 are its farm leagues

// Small CSV reader: quoted fields, doubled quotes, no newlines inside fields (OOTP writes none).
function parseLine(line) {
  const out = []; let cur = '', q = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (q) {
      if (c === '"') { if (line[i + 1] === '"') { cur += '"'; i++; } else q = false; }
      else cur += c;
    } else if (c === '"') q = true;
    else if (c === ',') { out.push(cur); cur = ''; }
    else cur += c;
  }
  out.push(cur);
  return out;
}
// Read a piece at a time: a file over 512 MB is too long for one string in Node (the career fielding table, from the 1976 dump).
function read(name, keep) {
  const file = path.join(SRC, name + '.csv');
  if (!fs.existsSync(file)) { console.warn(`missing ${name}.csv`); return []; }
  const rows = [], buf = Buffer.allocUnsafe(1 << 24), dec = new (require('string_decoder').StringDecoder)('utf8');
  let head = null, rest = '';
  const take = line => {
    if (line.endsWith('\r')) line = line.slice(0, -1);
    if (!head) { head = parseLine(line.replace(/^\uFEFF/, '')); return; }
    if (!line) return;
    const v = parseLine(line), r = {};
    head.forEach((h, j) => { r[h] = v[j]; });
    if (!keep || keep(r)) rows.push(r);
  };
  const fd = fs.openSync(file, 'r');
  for (let got; (got = fs.readSync(fd, buf, 0, buf.length, null)) > 0;) {
    const lines = (rest + dec.write(buf.subarray(0, got))).split('\n');
    rest = lines.pop();
    lines.forEach(take);
  }
  fs.closeSync(fd);
  take(rest + dec.end());
  return rows;
}
const n = x => { const v = +x; return Number.isFinite(v) ? v : 0; };
const r3 = x => Math.round(x * 1000) / 1000;

// Fixes for names entered before they were corrected in OOTP; applied to every season.
const fixes = fs.existsSync(path.join(OUT, 'fixes.json')) ? JSON.parse(fs.readFileSync(path.join(OUT, 'fixes.json'), 'utf8')) : { teams: {}, divisions: {} };
const fixTeam = (id, t) => Object.assign(t, fixes.teams[id] || {});
const NAMED = new Set(fixes.named || []);

const league = read('leagues').find(r => r.league_id === LEAGUE);
const year = n(league.season_year);
const subs = {}, divs = {};
read('sub_leagues', r => r.league_id === LEAGUE).forEach(r => { subs[r.sub_league_id] = r.name; });
read('divisions', r => r.league_id === LEAGUE).forEach(r => {
  const k = r.sub_league_id + '-' + r.division_id;
  divs[k] = r.name;
});
// OOTP exports only today's division names, so each set is kept from the season it began (data/division-names.json),
// for the pages of divisions that were renamed or ended (the 1969 realignment): a new entry whenever the names change.
{
  const f = path.join(__dirname, 'data', 'division-names.json'), eras = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : {};
  const last = Object.keys(eras).filter(k => /^\d{4}$/.test(k) && +k <= year).sort().pop();
  if (!last || JSON.stringify(eras[last]) !== JSON.stringify(divs)) { eras[year] = divs; fs.writeFileSync(f, JSON.stringify(eras, null, 1) + '\n'); console.log(`division names ${last ? 'changed' : 'saved'} in ${year}`); }
}

// Teams: the 100 SBL clubs, with their farm teams by level.
const allTeams = read('teams');
// OOTP cuts a farm club's city at 20 letters; fixes.json farmNames holds the full one.
allTeams.forEach(t => { if ((fixes.farmNames || {})[t.team_id]) t.name = fixes.farmNames[t.team_id]; });
const byId = Object.fromEntries(allTeams.map(t => [t.team_id, t]));
const parks = Object.fromEntries(read('parks').map(p => [p.park_id, p]));
const affil = {};
read('team_affiliations').forEach(r => { (affil[r.team_id] = affil[r.team_id] || []).push(r.affiliated_team_id); });
const teams = {};
allTeams.filter(t => t.league_id === LEAGUE).forEach(t => {
  const p = parks[t.park_id] || {};
  teams[t.team_id] = fixTeam(t.team_id, {
    city: t.name, nick: t.nickname, abbr: t.abbr, logo: t.logo_file_name,
    sub: n(t.sub_league_id), div: n(t.division_id), nation: n(t.nation_id), cityId: n(t.city_id),
    colors: [t.background_color_id, t.text_color_id, t.jersey_main_color_id, t.jersey_secondary_color_id],
    park: p.name || '', cap: n(p.capacity),
    farm: (affil[t.team_id] || []).map(id => byId[id]).filter(Boolean)
      .map(f => ({ id: n(f.team_id), name: f.name + ' ' + f.nickname, abbr: f.abbr, level: n(f.level) }))
      .sort((a, b) => a.level - b.level),
  });
  // OOTP writes accents into the file name (san_pedro_de_macorís_...); ours are drawn without them.
  const bare = teams[t.team_id].logo.normalize('NFD').replace(/[\u0300-\u036f]/g, ''), drawnAs = f => fs.existsSync(path.join(__dirname, 'logos', 'png', f));
  if (!drawnAs(teams[t.team_id].logo) && drawnAs(bare)) teams[t.team_id].logo = bare;
  // OOTP renames a club's logo file when its name is corrected; fixes.json keeps the name ours are drawn under.
  if (teams[t.team_id].logo !== t.logo_file_name) teams[t.team_id].ootpLogo = t.logo_file_name;
  if (!fs.existsSync(path.join(__dirname, 'logos', 'png', teams[t.team_id].logo))) console.log(`${process.env.GITHUB_ACTIONS ? '::warning::' : ''}no logo drawn as ${t.logo_file_name} (${t.name} ${t.nickname}): draw it, or set its logo in data/fixes.json if OOTP renamed the file`);
});
const farmOf = {}; // farm team id -> parent
Object.entries(teams).forEach(([id, t]) => t.farm.forEach(f => { farmOf[f.id] = n(id); }));
const otherTeams = {}; // names for farm teams that show up in stat lines
// [name, abbreviation, level, city id]: the city (farm-cities.js) puts the current farm clubs on the map page.
const allCities = read('cities'), farmCity = require('./farm-cities')(teams, byId, allCities, fixes.farmPlaces);
allTeams.filter(t => t.league_id !== LEAGUE).forEach(t => { otherTeams[t.team_id] = [t.name + ' ' + t.nickname, t.abbr, n(t.level), farmCity[t.team_id] || 0]; });

// Team seasons: record, runs, playoff result, manager, best hitter and pitcher.
const coachRows = read('coaches');
const coaches = Object.fromEntries(coachRows.map(c => [c.coach_id, (c.first_name + ' ' + c.last_name).trim()]));
// Former players OOTP keeps as coaches and managers: { player: [coach id, employed now] }, so the death dates
// (deaths.js) never take a man OOTP still employs or one who managed after the date drawn.
const coachOf = {}; coachRows.forEach(c => { if (n(c.former_player_id) > 0) coachOf[c.former_player_id] = [n(c.coach_id), n(c.team_id) ? 1 : 0]; });
const managers = {};
const rec = Object.fromEntries(read('team_history_record', r => r.league_id === LEAGUE).map(r => [r.team_id + '-' + r.year, r]));
const tbat = Object.fromEntries(read('team_history_batting_stats', r => r.league_id === LEAGUE && r.split_id === '0').map(r => [r.team_id + '-' + r.year, r]));
const tpit = Object.fromEntries(read('team_history_pitching_stats', r => r.league_id === LEAGUE && r.split_id === '1').map(r => [r.team_id + '-' + r.year, r]));
const seasons = {};
read('team_history', r => r.league_id === LEAGUE).forEach(h => {
  const k = h.team_id + '-' + h.year, r = rec[k] || {}, b = tbat[k] || {}, p = tpit[k] || {};
  const y = n(h.year), s = seasons[y] = seasons[y] || { teams: {} };
  if (n(h.manager_id)) managers[h.manager_id] = coaches[h.manager_id] || '';
  const fx = fixes.teams[h.team_id] || {};
  s.teams[h.team_id] = {
    name: (fx.city || h.name) + ' ' + (fx.nick || h.nickname), abbr: fx.abbr || h.abbr,
    sub: n(h.sub_league_id), div: n(h.division_id), pos: n(h.position_in_division),
    w: n(r.w), l: n(r.l), gb: n(r.gb), rs: n(b.r), ra: n(p.r), hr: n(b.hr), avg: r3(n(b.avg)), era: n(p.era),
    po: n(h.made_playoffs), champ: n(h.won_playoffs), mgr: n(h.manager_id),
    hitter: n(h.best_hitter_id), pitcher: n(h.best_pitcher_id),
  };
});

// Managers of the farm clubs, every season OOTP keeps (team_history holds all four leagues):
// { coach: [[year, team, level, w, l, finish], ...] }, for managers' and player-managers' pages.
const farmRec = Object.fromEntries(read('team_history_record', r => r.league_id !== LEAGUE).map(r => [r.team_id + '-' + r.year, r]));
const LEVELS = { 201: 2, 202: 3, 203: 4 };
const mgrFarm = {};
read('team_history', r => LEVELS[r.league_id] && n(r.manager_id) > 0).forEach(h => {
  const r = farmRec[h.team_id + '-' + h.year] || {};
  (mgrFarm[h.manager_id] ||= []).push([n(h.year), n(h.team_id), LEVELS[h.league_id], n(r.w), n(r.l), n(h.position_in_division)]);
});
Object.values(mgrFarm).forEach(l => l.sort((a, b) => a[0] - b[0]));

// League-wide awards per season and sub-league (MVP, Cy Young, Rookie, Great Glove by position).
read('league_history', r => r.league_id === LEAGUE).forEach(h => {
  const s = seasons[h.year]; if (!s) return;
  (s.awards = s.awards || {})[h.sub_league_id] = {
    mvp: n(h.best_hitter_id), cy: n(h.best_pitcher_id), roy: n(h.best_rookie_id),
    glove: Array.from({ length: 10 }, (_, i) => n(h['best_fielder_id' + i])),
  };
});
// League totals, for context in season articles.
read('league_history_batting_stats', r => r.league_id === LEAGUE && r.split_id === '0').forEach(r => {
  const s = seasons[r.year]; if (!s) return;
  const t = s.totals = s.totals || { g: 0, r: 0, hr: 0, h: 0, ab: 0, pa: 0, bb: 0, hp: 0, sf: 0, tb: 0, sb: 0 };
  ['g', 'r', 'hr', 'h', 'ab', 'pa', 'bb', 'hp', 'sf', 'tb', 'sb'].forEach(k => { t[k] += n(r[k]); });
});

// Award ids in players_awards, checked against league_history: 4 Cy Young, 5 MVP, 6 Rookie (top 3 each),
// 7 Great Glove, 11 Silver Slugger (by position), 13 Reliever of the Year, 14 the championship ring (every player
// on the title-winning club; All-Star selections are in league_history_all_star, below).
const AWARD = { 4: 'cy', 5: 'mvp', 6: 'roy', 7: 'glove', 11: 'slugger', 13: 'reliever', 14: 'ring' };
const awards = read('players_awards', r => r.league_id === LEAGUE && AWARD[r.award_id])
  .map(r => [n(r.player_id), n(r.year), n(r.sub_league_id), AWARD[r.award_id], n(r.finish), n(r.position), n(r.team_id)]);
// All-Star rosters: { year: [[sub-league, player], ...] } in OOTP's roster order (18 a side). A season's roster
// reaches this table after the season, so the latest year's comes with the next dump.
const allstars = {};
read('league_history_all_star', r => r.league_id === LEAGUE).sort((a, b) => n(a.all_star_pos) - n(b.all_star_pos))
  .forEach(r => { (allstars[r.year] = allstars[r.year] || []).push([n(r.sub_league_id), n(r.all_star)]); });


// Players: everyone who has played in the SBL. Their farm seasons come along for the career tables.
// World Baseball Classic lines (level 12) are left out: classic-import.js keeps them apart, so they never count as a season.
// Every career line is turned into its short list of numbers as it is read, and the ones of players who never reached the SBL
// are dropped once it is known who did: keeping whole rows ran out of 13 GB with the 1993 dump (December 2026).
const sbl = new Set(), bat = {}, pit = {};
const career = r => r.level_id !== '12' && (r.split_id === '1' || r.split_id === '21');
// [year, team, level, post, g, pa, ab, r, h, 2b, 3b, hr, rbi, sb, cs, bb, k, hbp, sf, war]
read('players_career_batting_stats', r => {
  if (!career(r)) return false;
  if (r.league_id === LEAGUE) sbl.add(r.player_id);
  if (n(r.pa) > 0) (bat[r.player_id] = bat[r.player_id] || []).push([n(r.year), n(r.team_id), n(r.level_id), r.split_id === '21' ? 1 : 0,
    n(r.g), n(r.pa), n(r.ab), n(r.r), n(r.h), n(r.d), n(r.t), n(r.hr), n(r.rbi), n(r.sb), n(r.cs), n(r.bb), n(r.k), n(r.hp), n(r.sf), Math.round(n(r.war) * 10) / 10]);
  return false;
});
// [year, team, level, post, g, gs, w, l, sv, outs, h, r, er, bb, k, hr, cg, sho, war]
read('players_career_pitching_stats', r => {
  if (!career(r)) return false;
  if (r.league_id === LEAGUE) sbl.add(r.player_id);
  if (n(r.outs) + n(r.g) > 0) (pit[r.player_id] = pit[r.player_id] || []).push([n(r.year), n(r.team_id), n(r.level_id), r.split_id === '21' ? 1 : 0,
    n(r.g), n(r.gs), n(r.w), n(r.l), n(r.s), n(r.outs), n(r.ha), n(r.r), n(r.er), n(r.bb), n(r.k), n(r.hra), n(r.cg), n(r.sho), Math.round(n(r.war) * 10) / 10]);
  return false;
});
awards.forEach(a => sbl.add(String(a[0])));
Object.values(allstars).flat().forEach(([, p]) => sbl.add(String(p)));
// Sonny's custom players get pages wherever they are, even if they never reach the SBL.
NAMED.forEach(id => sbl.add(String(id)));
// So does everyone who has played in a World Baseball Classic (data/classic/<year>.json, saved once from the dump that holds it).
const classic = require('./classic-import');
const wbc = classic.saveClassic(SRC, OUT);
if (wbc && !wbc.kept) console.log(`saved the ${wbc.year} World Baseball Classic: ${wbc.games} games`);
classic.classicPlayers(OUT).forEach(id => sbl.add(id));

[bat, pit].forEach(o => { for (const id in o) if (!sbl.has(id)) delete o[id]; });
// Main position each season, from fielding games.
// By player, then season: looking one player up must not scan everyone's seasons (that took 25 minutes by 1935).
const fld = {};
read('players_career_fielding_stats', r => {
  if (r.league_id !== LEAGUE || !sbl.has(r.player_id)) return false;
  const f = fld[r.player_id] ||= {}, g = n(r.g);
  if (!f[r.year] || g > f[r.year][1]) f[r.year] = [n(r.position), g];
  return false;
});

// Current and potential ratings (OOTP's 20-80 scale) for active players, for Players to Watch.
const value = {};
read('players_value').forEach(r => { value[r.player_id] = [n(r.oa), n(r.pot)]; });
const cityIds = new Set();
const players = {};
read('players', r => sbl.has(r.player_id)).forEach(p => {
  cityIds.add(p.city_of_birth_id);
  const pos = {};
  Object.entries(fld[p.player_id] || {}).forEach(([y, f]) => { pos[y] = f[0]; });
  players[p.player_id] = {
    // Spawns from Sonny's name list carry the whole name as their last name, after a first name OOTP adds; show just the name.
    ...(NAMED.has(+p.player_id) ? { n: p.last_name.trim(), ootp: (p.first_name + ' ' + p.last_name).trim() } : { n: (p.first_name + ' ' + p.last_name).trim() }), nick: p.nick_name || undefined, born: p.date_of_birth, city: n(p.city_of_birth_id),
    nat: n(p.nation_id), bats: n(p.bats), thr: n(p.throws), pos: n(p.position), role: n(p.role),
    ht: n(p.height), wt: n(p.weight), ret: n(p.retired), team: n(p.team_id), lg: n(p.league_id), num: n(p.uniform_number),
    hof: n(p.hall_of_fame), hofY: n(p.inducted) || undefined, posBy: pos,
    ...(coachOf[p.player_id] ? { coach: coachOf[p.player_id][0], job: coachOf[p.player_id][1] || undefined } : {}),
    oa: !n(p.retired) && value[p.player_id] ? value[p.player_id][0] : undefined, pot: !n(p.retired) && value[p.player_id] ? value[p.player_id][1] : undefined,
    draft: n(p.draft_year) ? [n(p.draft_year), n(p.draft_round), n(p.draft_overall_pick), n(p.draft_team_id)] : undefined,
  };
});

// Places: birth cities and nations of SBL players, plus team cities.
Object.values(teams).forEach(t => cityIds.add(String(t.cityId)));
Object.values(farmCity).forEach(c => { if (!Array.isArray(c)) cityIds.add(String(c)); });
const states = Object.fromEntries(read('states').map(s => [s.state_id, s.abbreviation]));
const cities = {};
// [name, state, nation, latitude, longitude] (coordinates to 0.01 degree, for the map).
const r2 = x => Math.round(n(x) * 100) / 100;
allCities.filter(c => cityIds.has(c.city_id)).forEach(c => { cities[c.city_id] = [c.name, states[c.state_id] || '', n(c.nation_id), r2(c.latitude), r2(c.longitude)]; });
const nations = {};
read('nations').forEach(r => { nations[r.nation_id] = [r.name, r.abbreviation, r.demonym]; });

// Finances, by club and season (dollars, as OOTP keeps them): [year, revenue, gate, season tickets, media, merchandise,
// playoff, revenue sharing, expenses, player payroll, staff, stadium, attendance, fan interest, fan loyalty, ticket price,
// market size, cash, balance, budget].
const fin = {};
read('team_history_financials', r => r.league_id === LEAGUE && teams[r.team_id]).forEach(r => {
  (fin[r.team_id] = fin[r.team_id] || []).push([n(r.year), n(r.total_revenue), n(r.gate_revenue), n(r.season_ticket_revenue), n(r.media_revenue), n(r.merchandising_revenue),
    n(r.playoff_revenue), n(r.revenue_sharing), n(r.total_expenses), n(r.player_expenses), n(r.staff_expenses), n(r.stadium_expenses), n(r.attendance),
    n(r.fan_interest), n(r.fan_loyalty), Math.round(n(r.ticket_price) * 100) / 100, n(r.market), n(r.cash), n(r.financial_balance), n(r.budget)]);
});
Object.values(fin).forEach(rs => rs.sort((a, b) => a[0] - b[0]));
// Ballparks of the SBL clubs: name, capacity, fence distances and wall heights (left-field line to right-field line),
// park factors, monthly temperature (F) and rainy days, wind. The two All-Star teams (407, 408) share a club's park: it is the club's.
const ballparks = {};
const parkIds = new Set(allTeams.filter(t => teams[t.team_id]).map(t => t.park_id));
Object.values(parks).filter(r => parkIds.has(r.park_id)).forEach(r => {
  const arr = (k, len) => Array.from({ length: len }, (_, i) => n(r[k + i]));
  ballparks[r.park_id] = { name: r.name, cap: n(r.capacity), turf: n(r.turf), type: n(r.type), dist: arr('distances', 7), wall: arr('wall_heights', 7),
    f: { avg: r3(n(r.avg)), avgL: r3(n(r.avg_l)), avgR: r3(n(r.avg_r)), d: r3(n(r.d)), t: r3(n(r.t)), hr: r3(n(r.hr)), hrL: r3(n(r.hr_l)), hrR: r3(n(r.hr_r)) },
    temp: arr('temperature', 12), rain: arr('rain', 12), wind: n(r.wind), team: +(allTeams.find(t => t.park_id === r.park_id && teams[t.team_id] && +t.team_id !== 407 && +t.team_id !== 408)?.team_id || 0) };
});
// Salaries: { player: [[year, team, salary], ...] } for everyone with a page; and each one's current contract.
const salary = {};
read('players_salary_history', r => sbl.has(r.player_id) && n(r.salary) > 0 && n(r.year) > 0).forEach(r => { (salary[r.player_id] = salary[r.player_id] || []).push([n(r.year), n(r.team_id), n(r.salary)]); });
Object.values(salary).forEach(rs => rs.sort((a, b) => a[0] - b[0]));
const contracts = {};
read('players_contract', r => sbl.has(r.player_id) && n(r.years) > 0).forEach(r => {
  contracts[r.player_id] = [n(r.contract_team_id) || n(r.team_id), n(r.season_year), n(r.years), n(r.current_year), Array.from({ length: n(r.years) }, (_, i) => n(r['salary' + i])), n(r.no_trade)];
});

// Trades: OOTP's own summaries, with <Name:team#id> and <Name:player#id> links kept for the site.
const trades = read('trade_history').filter(t => {
  const teamsIn = (t.summary.match(/team#(\d+)/g) || []).map(s => s.slice(5));
  return teamsIn.some(id => teams[id] || farmOf[id]);
}).map(t => [t.date, t.summary]);

// The latest season's bracket: OOTP drops it when the next season starts, so keep one file per year.
const PO = read('league_playoffs').find(r => r.league_id === LEAGUE);
const fixtures = read('league_playoff_fixtures', r => r.league_id === LEAGUE);
fs.mkdirSync(path.join(OUT, 'playoffs'), { recursive: true });
if (PO && fixtures.length && fixtures.every(f => f.finished === '1') && n(PO.winner)) {
  // The latest season this team won: a repeat champion's earlier title is an older bracket.
  const champYear = Object.keys(seasons).filter(y => Object.entries(seasons[y].teams).some(([id, t]) => t.champ && id === PO.winner)).pop();
  if (champYear) {
    const rounds = Array.from({ length: n(PO.max_round) }, (_, i) => PO['round_names' + i].replace(/'/g, ''));
    const file = path.join(OUT, 'playoffs', champYear + '.json');
    fs.writeFileSync(file, JSON.stringify({
      year: n(champYear), rounds, champ: n(PO.winner),
      series: fixtures.map(f => ({ round: n(f.round), t0: n(f.team_id0), t1: n(f.team_id1), w: n(f.winner), r0: n(f.result0), r1: n(f.result1), bestOf: n(f.best_of) })),
    }));
    console.log('saved bracket', file);
  }
}

// OOTP lists its All-Star squads as teams of the league; keep only clubs that played a season.
Object.keys(teams).forEach(id => { if (!Object.values(seasons).some(s => s.teams[id])) delete teams[id]; });
const data = {
  league: { name: league.name, abbr: league.abbr, logo: league.logo_file_name, year, games: n(league.rules_schedule_games_per_team),
    awardNames: { mvp: league.mvp_award_name, cy: league.pitcher_award_name, roy: league.rookie_award_name, glove: league.defense_award_name } },
  subs, divs, teams, otherTeams, seasons, managers, players, bat, pit, awards, allstars, cities, nations, trades, fin, parks: ballparks, salary, contracts, mgrFarm,
};
fs.mkdirSync(OUT, { recursive: true });
require('./sbl-data').save(data, path.join(OUT, 'sbl.json')); // in pieces: see sbl-data.js
// Each season's ballparks, saved once a year and kept, since OOTP exports only the current park: a club's new park
// replaces the old one in parks.csv. { year, parks: { team: [park id, name, capacity, turf, distances, wall heights] } }.
const parkYear = path.join(OUT, 'parks', year + '.json');
fs.mkdirSync(path.dirname(parkYear), { recursive: true });
fs.writeFileSync(parkYear, JSON.stringify({ year, parks: Object.fromEntries(Object.entries(ballparks).filter(([, b]) => b.team).map(([k, b]) => [b.team, [+k, b.name, b.cap, b.turf, b.dist, b.wall]])) }));
// Each season's coaching staffs (staff.js), since OOTP exports only current jobs.
require('./staff')(coachRows, year, OUT);
// The season's games: every result, and a box score for each postseason game (saved once per season).
const saved = require('./games').saveGames(SRC, OUT);
if (saved) console.log(`saved games ${saved.year}: ${saved.reg} regular season, ${saved.post} postseason`);
console.log(`season ${year}: ${Object.keys(teams).length} teams, ${Object.keys(seasons).length} seasons, ${Object.keys(players).length} players, ${trades.length} trades`);
