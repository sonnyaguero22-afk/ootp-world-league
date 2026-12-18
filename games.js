// Saves one season's games from an OOTP dump, which only ever holds the current season's games:
// data/games/<year>.json with every SBL regular-season result (for head-to-head records and rivalries)
// and a full box score for every postseason game (line score, batting and pitching lines).
// Each season is saved once and kept, like the playoff brackets.
// Usage: node games.js <csv folder>   (import.js also calls it)
const fs = require('fs');
const path = require('path');

const LEAGUE = '200';
function parseLine(line) {
  const out = []; let cur = '', q = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (q) { if (c === '"') { if (line[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; }
    else if (c === '"') q = true;
    else if (c === ',') { out.push(cur); cur = ''; }
    else cur += c;
  }
  out.push(cur);
  return out;
}
// Streams a CSV line by line (the per-game stat files run to tens of megabytes), keeping rows that pass `keep`.
function read(src, name, keep = () => true) {
  const file = path.join(src, name + '.csv');
  if (!fs.existsSync(file)) return [];
  const lines = fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '').split(/\r?\n/);
  const head = parseLine(lines[0]);
  const rows = [];
  for (let i = 1; i < lines.length; i++) {
    if (!lines[i]) continue;
    const v = parseLine(lines[i]), r = {};
    head.forEach((h, j) => { r[h] = v[j]; });
    if (keep(r)) rows.push(r);
  }
  return rows;
}
const n = v => (v === '' || v === undefined ? 0 : +v);

function saveGames(src, outDir = path.join(__dirname, 'data')) {
  const games = read(src, 'games', r => r.league_id === LEAGUE && r.played === '1' && (r.game_type === '0' || r.game_type === '3'));
  if (!games.length) return null;
  const year = games[0].date.split('-')[0];
  const dir = path.join(outDir, 'games');
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, year + '.json');
  const md = d => d.split('-').slice(1).map(x => x.padStart(2, '0')).join('-');
  // In games.csv side 0 is the visitor and side 1 the home team.
  const reg = games.filter(g => g.game_type === '0').sort((a, b) => a.date.localeCompare(b.date, 'en', { numeric: true }) || n(a.game_id) - n(b.game_id))
    .map(g => [n(g.game_id), md(g.date), n(g.away_team), n(g.home_team), n(g.runs0), n(g.runs1), n(g.innings)]);
  const post = games.filter(g => g.game_type === '3');
  const ids = new Set(post.map(g => g.game_id));
  const line = {};
  read(src, 'games_score', r => ids.has(r.game_id)).forEach(r => { ((line[r.game_id] = line[r.game_id] || [[], []])[n(r.team)])[n(r.inning) - 1] = n(r.score); });
  const bat = {}, pit = {};
  read(src, 'players_game_batting', r => ids.has(r.game_id)).forEach(r => {
    ((bat[r.game_id] = bat[r.game_id] || {})[r.team_id] = bat[r.game_id][r.team_id] || [])
      .push([n(r.player_id), n(r.position), n(r.ab), n(r.r), n(r.h), n(r.rbi), n(r.d), n(r.t), n(r.hr), n(r.bb), n(r.k), n(r.sb)]);
  });
  // Pitching lines come once per split; the postseason split (21) is the game's own line.
  read(src, 'players_game_pitching_stats', r => ids.has(r.game_id) && r.split_id === '21').forEach(r => {
    ((pit[r.game_id] = pit[r.game_id] || {})[r.team_id] = pit[r.game_id][r.team_id] || [])
      .push([n(r.player_id), n(r.outs), n(r.ha), n(r.r), n(r.er), n(r.bb), n(r.k), n(r.hra), n(r.w) ? 'W' : n(r.l) ? 'L' : n(r.s) ? 'S' : '']);
  });
  const box = post.sort((a, b) => a.date.localeCompare(b.date, 'en', { numeric: true }) || n(a.game_id) - n(b.game_id)).map(g => ({
    id: n(g.game_id), date: md(g.date), away: n(g.away_team), home: n(g.home_team), ra: n(g.runs0), rh: n(g.runs1),
    ha: n(g.hits0), hh: n(g.hits1), ea: n(g.errors0), eh: n(g.errors1), inn: n(g.innings), att: n(g.attendance),
    wp: n(g.winning_pitcher), lp: n(g.losing_pitcher), sv: n(g.save_pitcher),
    line: line[g.game_id] || [[], []], bat: bat[g.game_id] || {}, pit: pit[g.game_id] || {},
  }));
  fs.writeFileSync(file, JSON.stringify({ year: +year, reg, post: box, allstar: allStar(src) }));
  return { year, reg: reg.length, post: box.length };
}
// The All-Star Game (game_type 4): Americas All-Stars (team 407) against World All-Stars (408), at the park of the
// home side, which OOTP moves to a different club each year. OOTP keeps its line score and pitching lines, not batting.
function allStar(src) {
  const g = read(src, 'games', r => r.league_id === LEAGUE && r.game_type === '4')[0];
  if (!g) return null;
  const md = d => d.split('-').slice(1).map(x => x.padStart(2, '0')).join('-');
  const teams = read(src, 'teams');
  // The export does not say where it was played: data/allstar-hosts.json does.
  const hostId = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'allstar-hosts.json'), 'utf8'))[g.date.split('-')[0]];
  const host = teams.find(t => +t.team_id === hostId);
  if (!host) console.log(`${process.env.GITHUB_ACTIONS ? '::warning::' : ''}All-Star host of ${g.date.split('-')[0]} missing from data/allstar-hosts.json`);
  const line = [[], []];
  read(src, 'games_score', r => r.game_id === g.game_id).forEach(r => { line[n(r.team)][n(r.inning) - 1] = n(r.score); });
  const pit = {};
  read(src, 'players_game_pitching_stats', r => r.game_id === g.game_id).forEach(r => {
    (pit[r.team_id] = pit[r.team_id] || []).push([n(r.player_id), n(r.outs), n(r.ha), n(r.r), n(r.er), n(r.bb), n(r.k), n(r.hra), n(r.w) ? 'W' : n(r.l) ? 'L' : n(r.s) ? 'S' : '']);
  });
  return {
    id: n(g.game_id), date: md(g.date), played: g.played === '1', away: n(g.away_team), home: n(g.home_team), host: host ? n(host.team_id) : 0,
    ra: n(g.runs0), rh: n(g.runs1), ha: n(g.hits0), hh: n(g.hits1), ea: n(g.errors0), eh: n(g.errors1), inn: n(g.innings), att: n(g.attendance),
    wp: n(g.winning_pitcher), lp: n(g.losing_pitcher), sv: n(g.save_pitcher), line, pit,
  };
}
if (require.main === module) {
  const r = saveGames(process.argv[2]);
  console.log(r ? `saved games ${r.year}: ${r.reg} regular season, ${r.post} postseason` : 'no SBL games in this dump');
}
module.exports = { saveGames, allStar, read };
