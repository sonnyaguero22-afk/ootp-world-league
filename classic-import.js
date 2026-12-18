// Saves a World Baseball Classic from an OOTP dump: data/classic/<year>.json with the groups, every game's box score,
// the squads and OOTP's own awards (MVP, best pitcher). The export has no host city: data/classic-hosts.json does. OOTP keeps only the current season's games, so
// each Classic is saved once and never replaced. import.js calls it on every dump; by hand: node classic-import.js <csv folder>
// In OOTP the Classic is a league of its own (id 1000, no row in leagues.csv) whose teams sit at level 12, each with a
// nation_id. game_type 5 is the group stage and 6 the knockouts. Nations are kept by OOTP nation id, not team id.
const fs = require('fs');
const path = require('path');
const { read } = require('./games');
const n = v => (v === '' || v === undefined ? 0 : +v);
const LEVEL = '12';

function saveClassic(src, outDir = path.join(__dirname, 'data')) {
  const teams = read(src, 'teams', r => r.level === LEVEL && n(r.nation_id) > 0);
  if (!teams.length) return null;
  const nat = Object.fromEntries(teams.map(t => [t.team_id, n(t.nation_id)])), league = teams[0].league_id;
  const games = read(src, 'games', r => r.league_id === league && r.played === '1' && (r.game_type === '5' || r.game_type === '6') && nat[r.home_team] && nat[r.away_team])
    .sort((a, b) => a.date.localeCompare(b.date, 'en', { numeric: true }) || n(a.game_id) - n(b.game_id));
  const ko = games.filter(g => g.game_type === '6');
  // Only a finished tournament: 2, 4, 8 or 16 clubs leave 1, 3, 7 or 15 knockout games.
  if (!ko.length || (ko.length & (ko.length + 1))) return null;
  const year = +games[0].date.split('-')[0], file = path.join(outDir, 'classic', year + '.json');
  if (fs.existsSync(file)) return { year, kept: true };
  const md = d => d.split('-').slice(1).map(x => x.padStart(2, '0')).join('-');
  const ids = new Set(games.map(g => g.game_id)), line = {}, bat = {}, pit = {}, who = {};
  const put = (o, r, row) => { const t = nat[r.team_id]; ((o[r.game_id] ||= {})[t] ||= []).push(row); (who[r.player_id] ||= t); };
  read(src, 'games_score', r => ids.has(r.game_id)).forEach(r => { (line[r.game_id] ||= [[], []])[n(r.team)][n(r.inning) - 1] = n(r.score); });
  read(src, 'players_game_batting', r => ids.has(r.game_id)).forEach(r => put(bat, r, [n(r.player_id), n(r.position), n(r.ab), n(r.r), n(r.h), n(r.rbi), n(r.d), n(r.t), n(r.hr), n(r.bb), n(r.k), n(r.sb)]));
  // Group pitching is in the regular split (1), knockout pitching in the postseason one (21).
  const koIds = new Set(ko.map(g => g.game_id));
  read(src, 'players_game_pitching_stats', r => ids.has(r.game_id) && r.split_id === (koIds.has(r.game_id) ? '21' : '1')).forEach(r => put(pit, r, [n(r.player_id), n(r.outs), n(r.ha), n(r.r), n(r.er), n(r.bb), n(r.k), n(r.hra), n(r.w) ? 'W' : n(r.l) ? 'L' : n(r.s) ? 'S' : '']));
  // Knockout rounds come in order: half the games left, plus one, are played in each.
  const round = {}; let left = ko.length, k = 0, r = 0;
  while (left) { const size = (left + 1) / 2; for (let i = 0; i < size; i++) round[ko[k++].game_id] = r; left -= size; r++; }
  const box = games.map(g => ({
    ...(g.game_type === '6' ? { ko: round[g.game_id] } : {}), date: md(g.date), away: nat[g.away_team], home: nat[g.home_team], ra: n(g.runs0), rh: n(g.runs1),
    ha: n(g.hits0), hh: n(g.hits1), ea: n(g.errors0), eh: n(g.errors1), inn: n(g.innings), att: n(g.attendance),
    wp: n(g.winning_pitcher), lp: n(g.losing_pitcher), sv: n(g.save_pitcher), line: line[g.game_id] || [[], []], bat: bat[g.game_id] || {}, pit: pit[g.game_id] || {},
  }));
  const groups = []; teams.filter(t => box.some(g => g.home === nat[t.team_id] || g.away === nat[t.team_id])).forEach(t => { (groups[n(t.division_id)] ||= []).push(nat[t.team_id]); });
  // Squads: everyone who played, with the club he belonged to (his SBL organization when he is on a farm club).
  const parent = Object.fromEntries(read(src, 'teams').map(t => [t.team_id, n(t.parent_team_id) || n(t.team_id)]));
  const fx = path.join(outDir, 'fixes.json'), named = new Set((fs.existsSync(fx) ? JSON.parse(fs.readFileSync(fx, 'utf8')).named || [] : []).map(String));
  const squad = {};
  read(src, 'players', p => who[p.player_id]).forEach(p => { (squad[who[p.player_id]] ||= []).push([n(p.player_id), named.has(p.player_id) ? p.last_name : `${p.first_name} ${p.last_name}`.trim(), n(p.position), parent[p.team_id] || 0]); });
  const AW = { 4: 'pitcher', 5: 'mvp', 6: 'rookie' }, awards = {};
  read(src, 'players_awards', a => a.league_id === league && n(a.year) === year && AW[a.award_id] && nat[a.team_id]).sort((a, b) => n(a.finish) - n(b.finish))
    .forEach(a => { (awards[AW[a.award_id]] ||= []).push([n(a.player_id), nat[a.team_id]]); });
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify({ year, groups: groups.filter(Boolean), games: box, squad, awards }));
  return { year, games: box.length, champion: ((g) => g.ra > g.rh ? g.away : g.home)(box[box.length - 1]) };
}
// Every player who has appeared in a saved Classic, so import.js gives him a page.
const classicPlayers = (outDir = path.join(__dirname, 'data')) => { const d = path.join(outDir, 'classic'); return fs.existsSync(d) ? fs.readdirSync(d).filter(f => /^\d+\.json$/.test(f)).flatMap(f => Object.values(JSON.parse(fs.readFileSync(path.join(d, f), 'utf8')).squad).flat().map(p => String(p[0]))) : []; };

if (require.main === module) {
  const r = saveClassic(process.argv[2], process.argv[3]);
  console.log(!r ? 'no finished Classic in this dump' : r.kept ? `the ${r.year} Classic is already saved` : `saved the ${r.year} Classic: ${r.games} games, champion nation ${r.champion}`);
}
module.exports = { saveClassic, classicPlayers };
