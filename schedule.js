// Builds an OOTP custom schedule file (.lsdl) for the SBL from its league structure.
//
//   node schedule.js --plan --year 1898 [--start 04-05]     the season as data/expansion-plan.json has it
//   node schedule.js --year 1896 --games 98 --div 12 [--inter 0] [--start 04-15] [--seed N] [--rest N] [--league-inter 1]
//                    [--structure file.json] [--data data/sbl.json] [--out file.lsdl]
//   --list also prints opening day by club name, to check an import in OOTP against
//   --no-new (with --plan) leaves out planned clubs that are not in data/sbl.json yet, if they were not added in OOTP
//   node schedule.js --check ours.lsdl export.lsdl    compares a file with OOTP's own export of it after the import
//   node schedule.js --what-if          division-size and season-length table, writes nothing
//   --calendar rounds|days  rounds (through 1956): every club plays one series per league-wide round, so a club
//           with more, shorter series falls behind all season; days (from 1957, the default): day by day, each club
//           starts its next series as soon as it is free, inside the same blocks between off days
//
// --games   games per club
// --div     games against each division rival, or a share of the season such as 60% (smaller divisions
//           then meet each rival more often, up to --max-rival 18); some rivals meet once more so the
//           numbers come out even
// --league-inter  the league's interleague setting in OOTP (default 1, the SBL's); the file must match it
// --inter   series (3 games) against each club of one paired division in the other sub-league;
//           the pairing rotates every year (Northeast meets Japan one year, East Asia the next)
// The rest of each club's games are 3-game series against clubs of its own sub-league outside its
// division, spread so no pair meets twice until every pair has met once (one series may cross to the other
// sub-league when the numbers leave a sub-league one short).
//
// --structure takes a future layout ([{name, divs:[{name, teams:[ids]}]}]) for planned expansion;
// otherwise the clubs and divisions of the latest season in data/sbl.json are used.
//
// OOTP numbers the clubs in a schedule file 1..N by sub-league and division, alphabetically by name inside each
// division (checked against an import in the 1899 preseason).

const fs = require('fs');
const path = require('path');

const args = {};
for (let i = 2; i < process.argv.length; i++) {
  const a = process.argv[i];
  if (!a.startsWith('--')) continue;
  const next = process.argv[i + 1];
  if (next === undefined || next.startsWith('--')) args[a.slice(2)] = true;
  else { args[a.slice(2)] = next; i++; }
}

if (args['what-if']) { whatIf(); process.exit(0); }
if (args.check) { checkExport(args.check, process.argv[process.argv.indexOf('--check') + 2]); process.exit(0); }

// ---------- structure ----------
let structure;
const nameOf = {};   // club id -> full name, for OOTP's order inside a division
const logoOf = {};   // club id -> logo file, which stays the same when a club changes its name
if (args.structure) {
  structure = JSON.parse(fs.readFileSync(args.structure, 'utf8'));
} else {
  const D = require('./sbl-data').load(args.data || undefined);
  const year = Object.keys(D.seasons).pop();
  const T = D.seasons[year].teams;
  const fixed = JSON.parse(fs.readFileSync(path.join(__dirname, 'data/fixes.json'), 'utf8')).teams; // OOTP renames a renamed club's logo file
  for (const [id, t] of Object.entries(T)) { nameOf[id] = t.name; logoOf[id] = fixed[id]?.logo || D.teams[id]?.logo; }
  structure = Object.keys(D.subs).map(s => ({
    name: D.subs[s],
    divs: Object.keys(D.divs).filter(k => k.startsWith(s + '-')).sort((a, b) => a.split('-')[1] - b.split('-')[1])
      .map(k => ({
        name: D.divs[k],
        teams: Object.keys(T).filter(id => `${T[id].sub}-${T[id].div}` === k).map(Number).sort((a, b) => a - b),
      })),
  }));
}

const year = Number(args.year || new Date().getFullYear());

// --plan: the season as data/expansion-plan.json has it (clubs joined by that year, divisions after the
// realignment, its season length). Clubs not yet in OOTP get stand-in ids from 9001 until the plan gives an "id".
let planGames, planDiv, planInter, planStart;
if (args.plan) {
  const P = JSON.parse(fs.readFileSync(args.plan === true ? path.join(__dirname, 'data/expansion-plan.json') : args.plan, 'utf8'));
  const after = year >= P.realignment.year;
  if (after) {
    const R = P.realignment.divisions;
    structure.forEach((s, si) => s.divs.forEach((d, di) => { d.name = R[`${si}-${di}`].name; d.teams = [...R[`${si}-${di}`].clubs]; }));
  }
  let stand = 9000;
  for (const w of P.waves) for (const c of w.clubs) {
    stand++;
    if (w.year > year) continue;
    // a club already in the league's data is not added twice, whatever it is called now (data/renames.json)
    const full = `${c.city} ${c.nick}`;
    const known = Object.keys(nameOf).find(id => nameOf[id] === full || (c.logo && logoOf[id] === c.logo));
    if (known && structure.some(s => s.divs.some(d => d.teams.includes(Number(known))))) continue;
    if (!known && args['no-new']) continue;
    const cid = c.id || (known ? Number(known) : stand);
    structure[c.sub].divs[after ? c.divFrom1969 : c.div].teams.push(cid);
    if (!known) nameOf[cid] = full;
  }
  // Clubs that change division on their own after the realignment (P.moves), from that season on.
  for (const m of P.moves || []) if (m.year <= year) {
    for (const d of structure[m.sub].divs) d.teams = d.teams.filter(id => id !== m.id);
    structure[m.sub].divs[m.to].teams.push(m.id);
  }
  for (const s of P.seasons) if (s.year <= year) { planGames = s.games; if (s.div !== undefined) planDiv = s.div; if (s.inter !== undefined) planInter = s.inter; if (s.start !== undefined) planStart = s.start; }
}
// A club that takes a new name for this season already has it in OOTP, while the data still has last season's.
const renames = JSON.parse(fs.readFileSync(path.join(__dirname, 'data/renames.json'), 'utf8'));
for (const [id, logo] of Object.entries(logoOf)) {
  const r = (renames[logo] || []).filter(x => x.year <= year).sort((a, b) => a.year - b.year).pop();
  if (r) nameOf[id] = `${r.city} ${r.nick}`;
}
// OOTP numbers the clubs in a schedule file by sub-league, division, then alphabetically by name inside the division
// (read off an import in the 1899 preseason: 1 Boston, 2 Montreal, 3 New York, 4 Philadelphia, 5 Toronto, 6 Chicago...).
// A --structure file without names keeps its own order.
for (const sl of structure) for (const d of sl.divs)
  if (d.teams.every(id => nameOf[id])) d.teams.sort((a, b) => nameOf[a].localeCompare(nameOf[b], 'en'));

const G = Number(args.games || planGames || 84);
// --rest N: an off day after every N series (default 2, or 3 from 140 games)
// --div 12: 12 games against each rival; --div 65%: about 65% of the season in the division, so smaller
// divisions play each rival more often, up to --max-rival (18, as in the majors' 1969 schedule)
const divArg = String(args.div ?? planDiv ?? 12);
const divShare = divArg.endsWith('%') ? parseFloat(divArg) / 100 : 0;
const perRival = divShare ? 0 : Number(divArg);
const maxRival = Number(args['max-rival'] || 18);
const rest = Number(args.rest || (G >= 140 ? 3 : 2));   // series between off days
const interSeries = Number(args.inter ?? planInter ?? 0);
// The file's interleague flag must match the league's own setting in OOTP (leagues.csv rules_schedule_inter_league),
// or OOTP refuses the import. The SBL has it on (1) even while it plays no interleague games.
const leagueInter = Number(args['league-inter'] ?? 1);
const seed = Number(args.seed || year);
const [startM, startD] = String(args.start || planStart || '04-15').split('-').map(Number);

// ---------- seeded random ----------
let rs = seed >>> 0 || 1;
const rand = () => { rs ^= rs << 13; rs >>>= 0; rs ^= rs >> 17; rs ^= rs << 5; rs >>>= 0; return rs / 4294967296; };
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// ---------- clubs ----------
const clubs = [];        // index -> {id, sub, div, slot}
structure.forEach((s, si) => s.divs.forEach((d, di) => d.teams.forEach(id => clubs.push({ id, sub: si, div: di }))));
clubs.forEach((c, i) => { c.slot = i + 1; });
const N = clubs.length;
const divOf = i => `${clubs[i].sub}-${clubs[i].div}`;

// ---------- series ----------
const series = [];       // {a, b, len, home: index|null, kind}
const games = new Array(N).fill(0);
const key = (a, b) => (a < b ? `${a}-${b}` : `${b}-${a}`);
const addSeries = (a, b, len, home, kind) => { series.push({ a, b, len, home, kind }); games[a] += len; games[b] += len; };

// split a pair's games into series of 3 (2-game series for what is left over), home alternating
function addPair(a, b, total, kind) {
  const n3 = Math.floor(total / 3), rem = total % 3;
  const lens = total === 1 ? [1] : rem === 1 ? [...Array(n3 - 1).fill(3), 2, 2] : [...Array(n3).fill(3), ...(rem ? [2] : [])];
  // equal pairs go home and away; a series left over is oriented later with all the others
  lens.sort((x, y) => y - x);
  const byLen = {};
  lens.forEach(l => (byLen[l] = byLen[l] || []).push(l));
  for (const l of Object.keys(byLen)) {
    const arr = byLen[l];
    for (let k = 0; k + 1 < arr.length; k += 2) { addSeries(a, b, +l, a, kind); addSeries(a, b, +l, b, kind); }
    if (arr.length % 2) addSeries(a, b, +l, null, kind);
  }
}

// division
const byDiv = {};
clubs.forEach((c, i) => (byDiv[divOf(i)] = byDiv[divOf(i)] || []).push(i));
// Each club's division games must leave a multiple of 3 for the 3-game series outside it, so some rivals
// meet once more than the rest: a regular pattern (every club gets the same number of these), rotating by year.
const rivalGames = new Set();
for (const m0 of Object.values(byDiv)) {
  const d = m0.length;
  if (d < 2) continue;
  const p = divShare ? Math.min(maxRival, Math.round(divShare * G / (d - 1))) : perRival;
  const r = (((G - p * (d - 1)) % 3) + 3) % 3;
  let k = r;
  while (k <= d - 1 && (d * k) % 2) k += 3;
  if (k > d - 1) fail(`a division of ${d} clubs cannot fit ${G} games with ${p} against each rival; try another --games`);
  const m = shuffle([...m0]);
  const extra = new Set();
  for (let o = 1; o <= Math.floor(k / 2); o++) for (let i = 0; i < d; i++) extra.add(key(m[i], m[(i + o) % d]));
  if (k % 2) for (let i = 0; i < d / 2; i++) extra.add(key(m[i], m[i + d / 2]));
  for (let x = 0; x < d; x++) for (let y = x + 1; y < d; y++) {
    const g = p + (extra.has(key(m0[x], m0[y])) ? 1 : 0);
    rivalGames.add(g);
    addPair(m0[x], m0[y], g, 'div');
  }
}

// interleague: division k of the first sub-league meets division (k + year) of the second
const met = new Set();
if (interSeries > 0) {
  if (structure.length !== 2) throw new Error('--inter needs two sub-leagues');
  const n0 = structure[0].divs.length, n1 = structure[1].divs.length;
  for (let k = 0; k < n0; k++) {
    const partner = (k + year) % n1;
    for (const a of byDiv[`0-${k}`]) for (const b of byDiv[`1-${partner}`])
      for (let r = 0; r < interSeries; r++) { addSeries(a, b, 3, null, 'inter'); met.add(key(a, b)); }
  }
}

// rest of the sub-league: 3-game series, each club's count = what it still needs
const need = clubs.map((c, i) => G - games[i]);
for (let i = 0; i < N; i++) {
  if (need[i] < 0) fail(`${clubs[i].id} already has ${games[i]} games from division and interleague play, more than ${G}`);
  if (need[i] % 3) fail(`${clubs[i].id} needs ${need[i]} more games, not a multiple of 3: try --games ${G - (need[i] % 3)} or ${G + 3 - (need[i] % 3)}`);
}
const want = need.map(n => n / 3);
const pairCount = new Map();
// Havel-Hakimi style: the club needing most series takes opponents that have met it least, then need most,
// so every pair meets once before any pair meets twice. When a sub-league's count of series comes out odd,
// one series goes to the other sub-league. Retried with a new shuffle if it gets stuck.
let filled = null;
for (let attempt = 0; attempt < 200 && !filled; attempt++) {
  const w = [...want], pc = new Map(pairCount), add = [];
  let ok = true;
  for (;;) {
    const order = shuffle([...Array(N).keys()]).filter(i => w[i] > 0).sort((x, y) => w[y] - w[x]);
    if (!order.length) break;
    const t = order[0];
    let opts = order.slice(1).filter(o => clubs[o].sub === clubs[t].sub && divOf(o) !== divOf(t));
    if (!opts.length) opts = order.slice(1).filter(o => clubs[o].sub !== clubs[t].sub);
    if (!opts.length) { ok = false; break; }
    opts.sort((x, y) => (pc.get(key(t, x)) || 0) - (pc.get(key(t, y)) || 0) || w[y] - w[x]);
    const o = opts[0];
    pc.set(key(t, o), (pc.get(key(t, o)) || 0) + 1);
    add.push([t, o]); w[t]--; w[o]--;
  }
  if (ok) filled = add;
}
if (!filled) fail(`could not fill every club's schedule; change --games or --div`);
for (const [t, o] of filled) addSeries(t, o, 3, null, clubs[t].sub === clubs[o].sub ? 'sub' : 'inter');

// ---------- home and away ----------
// Free series are oriented along an Euler circuit, one series length at a time, so each club's free home and
// road series of each length differ by at most one.
for (const len of [...new Set(series.map(s => s.len))]) {
  const free = series.filter(s => s.home === null && s.len === len);
  const adj = Array.from({ length: N + 1 }, () => []);  // N = dummy vertex for odd-degree clubs
  free.forEach((s, e) => { adj[s.a].push([s.b, e]); adj[s.b].push([s.a, e]); });
  const dummy = [];
  for (let i = 0; i < N; i++) if (adj[i].length % 2) { const e = free.length + dummy.length; dummy.push(i); adj[i].push([N, e]); adj[N].push([i, e]); }
  const used = new Array(free.length + dummy.length).fill(false);
  const ptr = new Array(N + 1).fill(0);
  for (let v0 = 0; v0 <= N; v0++) {
    const stack = [[v0, -1]];
    while (stack.length) {
      const [v] = stack[stack.length - 1];
      while (ptr[v] < adj[v].length && used[adj[v][ptr[v]][1]]) ptr[v]++;
      if (ptr[v] === adj[v].length) { stack.pop(); continue; }
      const [w, e] = adj[v][ptr[v]];
      used[e] = true;
      if (e < free.length) free[e].home = w;   // walking v -> w: v travels, w is home
      stack.push([w, e]);
    }
  }
}

// ---------- calendar ----------
// Rounds of one series per club; two rounds a week and an off day, an All-Star break in the middle.
const left = series.map((s, i) => i);
const byClub = Array.from({ length: N }, () => new Set());
series.forEach((s, i) => { byClub[s.a].add(i); byClub[s.b].add(i); });
const streak = new Array(N).fill(0);      // + home series in a row, - road
const lastOpp = new Array(N).fill(-1);
const rounds = [];
const byDays = (args.calendar || (year >= 1957 ? 'days' : 'rounds')) === 'days';
let remaining = byDays ? 0 : series.length;
while (remaining > 0) {
  let best = null, bestScore = -1;
  for (let attempt = 0; attempt < 40; attempt++) {
    const taken = new Set(), pick = [];
    const order = shuffle([...Array(N).keys()]).sort((x, y) => byClub[y].size - byClub[x].size);
    for (const t of order) {
      if (taken.has(t) || !byClub[t].size) continue;
      let choice = null, cs = -Infinity;
      for (const si of byClub[t]) {
        const s = series[si], o = s.a === t ? s.b : s.a;
        if (taken.has(o)) continue;
        let sc = byClub[o].size * 10 + rand();
        if (lastOpp[t] === o) sc -= 15;
        for (const c of [s.a, s.b]) {
          const h = s.home === c;
          if ((h && streak[c] >= 3) || (!h && streak[c] <= -3)) sc -= 8;
        }
        if (sc > cs) { cs = sc; choice = si; }
      }
      if (choice !== null) { const s = series[choice]; taken.add(s.a); taken.add(s.b); pick.push(choice); }
    }
    const score = pick.reduce((n, si) => n + byClub[series[si].a].size + byClub[series[si].b].size, 0);
    if (score > bestScore) { bestScore = score; best = pick; }
  }
  for (const si of best) {
    const s = series[si];
    byClub[s.a].delete(si); byClub[s.b].delete(si);
    for (const c of [s.a, s.b]) {
      const h = s.home === c;
      streak[c] = h ? Math.max(0, streak[c]) + 1 : Math.min(0, streak[c]) - 1;
    }
    lastOpp[s.a] = s.b; lastOpp[s.b] = s.a;
  }
  remaining -= best.length;
  rounds.push(best);
}

const out = [];
let day = 1, inWeek = 0, allstarDay = 0, played = 0;
const half = series.reduce((n, s) => n + s.len, 0) / 2;
const start = new Date(Date.UTC(year, startM - 1, startD));
const push = (s, d) => {
  const away = s.home === s.a ? s.b : s.a;
  for (let g = 0; g < s.len; g++) {
    const dow = new Date(start.getTime() + (d + g - 1) * 864e5).getUTCDay();
    out.push([d + g, dow === 0 ? '1400' : '1530', clubs[away].slot, clubs[s.home].slot]);
  }
};
let dayRounds = 0;
if (byDays) {
  // Blocks of `rest` 3-game series' worth of days (9 at 154 games), then a league-wide off day. Inside a block
  // each club starts its next series the day it is free, so two 2-game series take 4 days, not two 3-day rounds;
  // a series never runs over the off day. Clubs with the most games still to play pick first.
  const blockLen = 3 * rest;
  const freeFrom = new Array(N).fill(1), gamesLeft = clubs.map((c, i) => [...byClub[i]].reduce((n, si) => n + series[si].len, 0));
  let left = series.length, blockStart = 1;
  while (left > 0) {
    if (blockStart > 400) fail('the day-by-day calendar did not finish');
    const blockEnd = blockStart + blockLen - 1;
    for (let d = blockStart; d <= blockEnd; d++) {
      const room = blockEnd - d + 1;
      const order = shuffle([...Array(N).keys()]).filter(i => freeFrom[i] <= d && byClub[i].size).sort((x, y) => gamesLeft[y] - gamesLeft[x]);
      const taken = new Set();
      for (const t of order) {
        if (taken.has(t)) continue;
        let choice = null, cs = -Infinity;
        for (const si of byClub[t]) {
          const s = series[si], o = s.a === t ? s.b : s.a;
          if (taken.has(o) || freeFrom[o] > d || s.len > room) continue;
          let sc = gamesLeft[o] / 3 + rand();
          if (room - s.len === 1) sc -= 6;            // would leave a single idle day before the off day
          if (lastOpp[t] === o) sc -= 15;
          for (const c of [s.a, s.b]) {
            const h = s.home === c;
            if ((h && streak[c] >= 3) || (!h && streak[c] <= -3)) sc -= 8;
          }
          if (sc > cs) { cs = sc; choice = si; }
        }
        if (choice === null) continue;
        const s = series[choice];
        taken.add(s.a); taken.add(s.b);
        byClub[s.a].delete(choice); byClub[s.b].delete(choice);
        for (const c of [s.a, s.b]) {
          const h = s.home === c;
          streak[c] = h ? Math.max(0, streak[c]) + 1 : Math.min(0, streak[c]) - 1;
          freeFrom[c] = d + s.len; gamesLeft[c] -= s.len;
        }
        lastOpp[s.a] = s.b; lastOpp[s.b] = s.a;
        push(s, d); played += s.len; left--;
      }
    }
    dayRounds++;
    blockStart = blockEnd + 2;                       // the off day
    if (!allstarDay && played >= half) { allstarDay = blockStart + 1; blockStart += 3; }
    for (let i = 0; i < N; i++) freeFrom[i] = Math.max(freeFrom[i], blockStart);
  }
}
for (const r of rounds) {
  const len = Math.max(...r.map(si => series[si].len));
  for (const si of r) {
    const s = series[si], away = s.home === s.a ? s.b : s.a;
    for (let g = 0; g < s.len; g++) {
      const dow = new Date(start.getTime() + (day + g - 1) * 864e5).getUTCDay();
      out.push([day + g, dow === 0 ? '1400' : '1530', clubs[away].slot, clubs[s.home].slot]);
    }
    played += s.len;
  }
  day += len;
  if (++inWeek === rest) { day++; inWeek = 0; }
  if (!allstarDay && played >= half) { allstarDay = day + 1; day += 3; inWeek = 0; }
}

// ---------- checks ----------
const tot = new Array(N).fill(0), home = new Array(N).fill(0), perDay = new Map();
let nDiv = 0, nSub = 0, nInter = 0;
for (const [d, , a, h] of out) {
  const ai = a - 1, hi = h - 1;
  tot[ai]++; tot[hi]++; home[hi]++;
  for (const c of [ai, hi]) { const k = `${d}-${c}`; if (perDay.has(k)) fail(`club ${clubs[c].id} plays twice on day ${d}`); perDay.set(k, 1); }
  if (clubs[ai].sub !== clubs[hi].sub) nInter++; else if (divOf(ai) === divOf(hi)) nDiv++; else nSub++;
}
tot.forEach((n, i) => { if (n !== G) fail(`club ${clubs[i].id} has ${n} games, not ${G}`); });
const homeMin = Math.min(...home), homeMax = Math.max(...home);
const minRounds = Math.max(...clubs.map((c, i) => series.filter(s => s.a === i || s.b === i).length));
const end = new Date(start.getTime() + (out.reduce((m, g) => Math.max(m, g[0]), 0) - 1) * 864e5);
const fmt = d => d.toISOString().slice(5, 10);
const nG = out.length, pct = n => `${(100 * n / nG).toFixed(0)}%`;
console.log(`${year}: ${N} clubs, ${G} games each, ${nG} games`);
console.log(`  division ${pct(nDiv)} (${[Math.min(...rivalGames), Math.max(...rivalGames)].filter((v, i, a) => a.indexOf(v) === i).join('-')} vs each rival), rest of sub-league ${pct(nSub)}, interleague ${pct(nInter)}`);
console.log(`  ${fmt(start)} to ${fmt(end)}, All-Star game ${fmt(new Date(start.getTime() + (allstarDay - 1) * 864e5))}; ${byDays ? `${dayRounds} blocks of ${3 * rest} days, day by day` : `${rounds.length} series rounds (${minRounds} the least possible)`}`);
console.log(`  home games per club ${homeMin} to ${homeMax}`);

// ---------- file ----------
const type = 'IL' + (leagueInter ? 'Y' : 'N') + '_BGN_G' + G + '_' +
  structure.map((s, si) => `SL${si + 1}_` + s.divs.map((d, di) => `D${di + 1}_T${d.teams.length}`).join('_')).join('_') + '_C_';
const xml = [
  '<?xml version="1.0" encoding="ISO-8859-1"?>',
  `<SCHEDULE type="${type}" inter_league="${leagueInter}" balanced_games="0" games_per_team="${G}" ` +
    `start_day_of_week="${start.getUTCDay() + 1}" start_month="${startM}" start_day="${startD}" allstar_game_day="${allstarDay}">`,
  '<GAMES>',
  ...out.sort((x, y) => x[0] - y[0] || x[3] - y[3]).map(([d, t, a, h]) => `<Game day="${d}" time="${t}" away="${a}" home="${h}" />`),
  '</GAMES>',
  '</SCHEDULE>',
  '',
].join('\r\n');
const file = args.out || path.join(__dirname, 'schedules', `sbl_${year}_${G}g.lsdl`);
fs.mkdirSync(path.dirname(file), { recursive: true });
fs.writeFileSync(file, xml, 'latin1');
console.log(`  wrote ${path.relative(process.cwd(), file)}`);

if (args.list) for (const [d, , a, h] of out) if (d === 1) console.log(`- ${nameOf[clubs[a - 1].id]} at ${nameOf[clubs[h - 1].id]}`);

function fail(msg) { console.error(`schedule.js: ${msg}`); process.exit(1); }

function whatIf() {
  console.log('Games against each division rival, for a share of the season in the division\n');
  const lengths = [84, 98, 112, 126, 140, 154];
  console.log('clubs/div  ' + lengths.map(g => `${g}g: 50% 70%`.padEnd(15)).join(''));
  for (let d = 5; d <= 10; d++) {
    console.log(String(d).padEnd(11) + lengths.map(g =>
      `     ${String(Math.round(0.5 * g / (d - 1))).padStart(3)} ${String(Math.round(0.7 * g / (d - 1))).padStart(3)}`.padEnd(15)).join(''));
  }
}

// OOTP's export numbers the clubs in another order inside each division, so clubs are paired by their pattern of
// days at home and away, then every game is compared.
function checkExport(ours, theirs) {
  const read = f => [...fs.readFileSync(f, 'latin1').matchAll(/<game\s+day="(\d+)"\s+time="\d+"\s+away="(\d+)"\s+home="(\d+)"/gi)]
    .map(m => m.slice(1).map(Number));
  const A = read(ours), clubIds = new Set(A.flatMap(g => [g[1], g[2]]));
  // the export also lists the All-Star Game, between two teams numbered outside the league's clubs
  const B = read(theirs).filter(g => clubIds.has(g[1]) || clubIds.has(g[2]));
  if (!A.length || !B.length) fail('no games found in one of the files');
  const patterns = games => {
    const p = {};
    for (const [d, a, h] of games) { (p[a] = p[a] || []).push(d * 2); (p[h] = p[h] || []).push(d * 2 + 1); }
    const by = {};
    for (const c of Object.keys(p)) { const k = p[c].sort((x, y) => x - y).join(); (by[k] = by[k] || []).push(c); }
    return by;
  };
  const pa = patterns(A), pb = patterns(B), to = {};
  for (const k of Object.keys(pa)) if (pa[k].length === 1 && pb[k] && pb[k].length === 1) to[pa[k][0]] = pb[k][0];
  const theirGames = new Set(B.map(g => g.join()));
  const same = A.filter(([d, a, h]) => theirGames.has([d, to[a], to[h]].join())).length;
  const clubs = Object.values(pa).flat().length;
  console.log(`${Object.keys(to).length} of ${clubs} clubs paired, ${same} of ${A.length} games match (${B.length} in the export)`);
  if (same !== A.length || A.length !== B.length) fail('CHECK FAILED: the export is not the same schedule');
  console.log('CHECK PASSED');
}
