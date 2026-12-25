// Builds public/ (the site) from data/: the page, data.js and the logos.
const fs = require('fs');
const path = require('path');

const ROOT = __dirname, PUB = path.join(ROOT, 'public');
const D = require('./sbl-data').load();

// Brackets saved one season at a time.
D.playoffs = {};
const poDir = path.join(ROOT, 'data', 'playoffs');
if (fs.existsSync(poDir)) fs.readdirSync(poDir).filter(f => f.endsWith('.json')).forEach(f => {
  const p = JSON.parse(fs.readFileSync(path.join(poDir, f), 'utf8'));
  D.playoffs[p.year] = p;
});

// Logos: logos/png/<OOTP logo file name>, so the same files drop straight into OOTP.
fs.rmSync(PUB, { recursive: true, force: true });
fs.mkdirSync(path.join(PUB, 'logos'), { recursive: true });
const logoDir = path.join(ROOT, 'logos', 'png');
D.logos = fs.existsSync(logoDir) ? fs.readdirSync(logoDir).filter(f => f.endsWith('.png')) : [];
D.logos.forEach(f => fs.copyFileSync(path.join(logoDir, f), path.join(PUB, 'logos', f)));
D.wsKeep = require('./logos/series.js').KEEP; // how long each World Series logo stays in use
// Small copies (logos/thumbs.py) for icons and crests, so a page of logos doesn't pull 500px PNGs; the page falls back to the full file.
D.thumbs = {};
['sm', 'md'].forEach(sz => {
  const dir = path.join(ROOT, 'logos', 'thumb', sz);
  if (!fs.existsSync(dir)) return;
  fs.mkdirSync(path.join(PUB, 'logos', sz), { recursive: true });
  D.thumbs[sz] = fs.readdirSync(dir).filter(f => D.logos.includes(f));
  D.thumbs[sz].forEach(f => fs.copyFileSync(path.join(dir, f), path.join(PUB, 'logos', sz, f)));
});

// Each logo's top and bottom edge, so star rows follow the crest's shape.
const { outline } = require('./logos/outline.js');
D.outlines = {};
(D.thumbs.md || []).forEach(f => { const o = outline(path.join(ROOT, 'logos', 'thumb', 'md', f)); if (o) D.outlines[f] = o; });

// Colors the custom logos were drawn in, which the site prefers over OOTP's for those teams.
const lc = path.join(ROOT, 'logos', 'colors.json');
D.logoColors = fs.existsSync(lc) ? JSON.parse(fs.readFileSync(lc, 'utf8')) : {};
// What each custom logo shows and why it fits its city.
const la = path.join(ROOT, 'logos', 'about.json');
D.logoAbout = fs.existsSync(la) ? JSON.parse(fs.readFileSync(la, 'utf8')) : {};
// When the league badge, sub-league globes and division marks were redrawn (data/league-marks.json).
// Division names by season (data/division-names.json, kept by import.js).
D.divEras = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'division-names.json'), 'utf8'));
D.marks = Object.fromEntries(Object.entries(JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'league-marks.json'), 'utf8'))).filter(([k]) => /^\d{4}$/.test(k)));
// Games: each season's file (results and postseason box scores) is copied for the pages to load when
// opened; head-to-head records are summed here for the rivalry pages. Key "a-b" with a < b, value [a's wins, b's wins].
const gDir = path.join(ROOT, 'data', 'games');
const exhibits = require('./exhibits')(); // what the club halls show besides plaques
// A partial season (1871: two World Series box scores saved from OOTP's news, no results) goes in D.boxYears only,
// never in the head-to-head records, streaks, tiebreakers or division share.
D.routs = []; // the league's most lopsided games, by 20 runs or more: [year, MM-DD, away, home, away runs, home runs]
D.h2h = {}; D.gameYears = []; D.boxYears = [];
fs.mkdirSync(path.join(PUB, 'games'), { recursive: true });
if (fs.existsSync(gDir)) fs.readdirSync(gDir).filter(f => f.endsWith('.json')).forEach(f => {
  const g = JSON.parse(fs.readFileSync(path.join(gDir, f), 'utf8'));
  fs.copyFileSync(path.join(gDir, f), path.join(PUB, 'games', f));
  exhibits.collect(g);
  if (g.partial) { D.boxYears.push(g.year); return; }
  const h = D.h2h[g.year] = {};
  g.reg.forEach(([, d, a, b, ra, rb]) => {
    if (ra === rb) return;
    if (Math.abs(ra - rb) >= 20) D.routs.push([g.year, d, a, b, ra, rb]);
    const [lo, hi] = a < b ? [a, b] : [b, a], k = lo + '-' + hi, w = (ra > rb ? a : b) === lo ? 0 : 1;
    (h[k] = h[k] || [0, 0])[w]++;
  });
  // Share of the season's games played within a division: the touring era shows up as a low share.
  const ts = (D.seasons[g.year] || {}).teams || {};
  const inDiv = g.reg.filter(([, , a, b]) => ts[a] && ts[b] && ts[a].sub === ts[b].sub && ts[a].div === ts[b].div).length;
  D.seasons[g.year] && (D.seasons[g.year].divShare = g.reg.length ? inDiv / g.reg.length : null);
  // Americas against World: wins by sub-league, and by pair of divisions ("Americas division-World division").
  const il = { n: 0, w: [0, 0], pairs: {} };
  g.reg.forEach(([, , a, b, ra, rb]) => { const x = ts[a], z = ts[b]; if (!x || !z || x.sub === z.sub || ra === rb) return;
    const won = (ra > rb ? x : z).sub, k = x.sub === 0 ? x.div + '-' + z.div : z.div + '-' + x.div; il.n++; il.w[won]++; (il.pairs[k] ||= [0, 0])[won]++; });
  if (D.seasons[g.year] && il.n > g.reg.length * 0.02) D.seasons[g.year].inter = { share: il.n / g.reg.length, w: il.w, ...Object.keys(il.pairs).length <= 20 ? { pairs: il.pairs } : {} };
  // One-game tiebreakers: games between two clubs that had both already played the full schedule
  // (the length most clubs finished with). [MM-DD, away, home, away runs, home runs].
  const lens = {}; Object.values(ts).forEach(t => { const k = t.w + t.l; lens[k] = (lens[k] || 0) + 1; });
  const full = +(Object.entries(lens).sort((x, z) => z[1] - x[1])[0] || [Infinity])[0], played = {}, tb = [];
  g.reg.slice().sort((x, z) => x[1].localeCompare(z[1]) || x[0] - z[0]).forEach(([, d, a, b, ra, rb]) => {
    if ((played[a] || 0) >= full && (played[b] || 0) >= full) tb.push([d, a, b, ra, rb]);
    played[a] = (played[a] || 0) + 1; played[b] = (played[b] || 0) + 1;
  });
  if (tb.length) (D.tiebreaks = D.tiebreaks || {})[g.year] = tb;
  // Each club's longest winning and losing streaks: [wins, from, to, losses, from, to] (dates MM-DD).
  const runs = {};
  g.reg.slice().sort((x, z) => x[1].localeCompare(z[1]) || x[0] - z[0]).forEach(([, d, a, b, ra, rb]) => {
    if (ra === rb) return;
    [[a, ra > rb], [b, rb > ra]].forEach(([t, won]) => {
      const r = runs[t] = runs[t] || { cur: 0, from: d, best: [0, '', '', 0, '', ''] };
      if (won ? r.cur > 0 : r.cur < 0) r.cur += won ? 1 : -1; else { r.cur = won ? 1 : -1; r.from = d; }
      if (r.cur > r.best[0]) r.best.splice(0, 3, r.cur, r.from, d);
      if (-r.cur > r.best[3]) r.best.splice(3, 3, -r.cur, r.from, d);
    });
  });
  D.streaks = D.streaks || {};
  D.streaks[g.year] = Object.fromEntries(Object.entries(runs).map(([t, r]) => [t, r.best]));
  // The All-Star Game, kept with the season's games; gathered here for the All-Star pages.
  if (g.allstar) (D.allstarGames = D.allstarGames || {})[g.year] = g.allstar;
  D.gameYears.push(g.year);
});
D.gameYears.sort((a, b) => a - b);
// OOTP files a park that an All-Star team shares under that team (407, 408): give it back to its club.
for (const pk of Object.values(D.parks || {})) if (pk.team && !D.teams[pk.team]) { const t = Object.keys(D.teams).find(i => D.teams[i].park === pk.name); if (t) pk.team = +t; }
// What makes each current ballpark its own: its setting (the quirk in its plan) and its ground rule (data/ground-rules.json).
{ const rd = f => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', f), 'utf8')), GR = rd('ground-rules.json'), SP = rd('stadium-plan.json'), first = rd('expansion-plan.json').waves.flatMap(w => w.clubs).map(c => c.firstPark).filter(Boolean);
  D.parkLore = {}; const bare = s => (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, ''); // OOTP drops accents its letters lack (Dorćol)
  for (const pk of Object.values(D.parks || {})) { const t = pk.team; if (!t) continue;
    const fp = first.find(p => p.park === pk.name), quirk = (SP[t]?.events || []).find(e => bare(e.park) === bare(pk.name) && e.type === 'New ballpark' && e.dims)?.dims.quirk || fp?.quirk, rule = Object.entries(GR[t] || {}).find(([n]) => bare(n) === bare(pk.name))?.[1] || fp?.rule;
    if (quirk || rule) D.parkLore[t] = { quirk, rule }; } }
// Real-world events beside each season (data/world.json, written once).
const wj = path.join(ROOT, 'data', 'world.json');
D.world = fs.existsSync(wj) ? JSON.parse(fs.readFileSync(wj, 'utf8')) : {};
delete D.world._how;
// World Baseball Classics (data/classic, classic-import.js): results and each player's totals go to every page; the box
// scores are fetched by the tournament's own page. players: { id: [name, nation, pos, club, batting, pitching] }.
D.incidents = fs.existsSync(path.join(ROOT, 'data', 'incidents.json')) ? JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'incidents.json'), 'utf8')) : {};
D.classics = {};
// The running stories (lore.js), the supporters' groups, and each rivalry's stolen object.
const loreFile = f => { const p = path.join(ROOT, 'data', f); if (!fs.existsSync(p)) return {}; const x = JSON.parse(fs.readFileSync(p, 'utf8')); delete x._about; return x; };
D.lore = Object.fromEntries(Object.entries(loreFile('lore.json')).filter(([, l]) => l.length)); D.supporters = loreFile('supporters.json');
// The curses (curses.js): long waits with a real cause, and the attempts to lift them.
D.curses = loreFile('curses.json').curses || [];
D.relics = Object.fromEntries(Object.entries(loreFile('rivalry-lore.json')).map(([k, v]) => [k, [v.relic, v.own]]));
D.classicBids = fs.existsSync(path.join(ROOT, 'data', 'classic-bids.json')) ? JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'classic-bids.json'), 'utf8')) : {};
const hostF = path.join(ROOT, 'data', 'classic-hosts.json'), hosts = fs.existsSync(hostF) ? JSON.parse(fs.readFileSync(hostF, 'utf8')) : {};
const clDir = path.join(ROOT, 'data', 'classic');
if (fs.existsSync(clDir)) fs.readdirSync(clDir).filter(f => /^\d+\.json$/.test(f)).forEach(f => {
  const c = JSON.parse(fs.readFileSync(path.join(clDir, f), 'utf8')), players = {};
  fs.mkdirSync(path.join(PUB, 'classic'), { recursive: true });
  fs.copyFileSync(path.join(clDir, f), path.join(PUB, 'classic', f));
  Object.entries(c.squad).forEach(([nat, ps]) => ps.forEach(([id, name, pos, club]) => { players[id] = [name, +nat, pos, club, null, null]; }));
  const add = (id, k, row) => { const p = players[id]; if (p) p[k] = p[k] ? p[k].map((v, i) => v + row[i]) : row; };
  c.games.forEach(g => {
    Object.values(g.bat).flat().forEach(b => add(b[0], 4, [1, b[2], b[3], b[4], b[6], b[7], b[8], b[5], b[9], b[10], b[11]]));
    Object.values(g.pit).flat().forEach(p => add(p[0], 5, [1, +(p[8] === 'W'), +(p[8] === 'L'), +(p[8] === 'S'), p[1], p[2], p[3], p[4], p[5], p[6], p[7]]));
  });
  D.classics[c.year] = { host: hosts[c.year] || null, groups: c.groups, awards: c.awards, players, games: c.games.map(({ ko, date, away, home, ra, rh, inn, att }) => ({ ko, date, away, home, ra, rh, inn, att })) };
});
// Map libraries (d3, topojson-client, Natural Earth countries from world-atlas), loaded only by the map page.
const vend = path.join(ROOT, 'site', 'vendor');
if (fs.existsSync(vend)) { fs.mkdirSync(path.join(PUB, 'vendor'), { recursive: true }); fs.readdirSync(vend).forEach(f => fs.copyFileSync(path.join(vend, f), path.join(PUB, 'vendor', f))); }
// Logo rebrands (data/rebrands.json) and each season's ballparks (data/parks/<year>.json).
const rb = path.join(ROOT, 'data', 'rebrands.json');
D.rebrands = fs.existsSync(rb) ? JSON.parse(fs.readFileSync(rb, 'utf8')) : {}; delete D.rebrands._how;
D.parkHist = {};
const phDir = path.join(ROOT, 'data', 'parks');
if (fs.existsSync(phDir)) fs.readdirSync(phDir).filter(f => f.endsWith('.json')).forEach(f => { const x = JSON.parse(fs.readFileSync(path.join(phDir, f), 'utf8')); D.parkHist[x.year] = x.parks; });
for (const [y, ps] of Object.entries(D.parkHist)) for (const a of Object.keys(ps)) if (!D.teams[a]) { const t = Object.keys(D.seasons[y]?.teams || {}).find(i => !ps[i] && (D.teams[i]?.park === ps[a][1] || Object.values(D.parkHist).some(o => o[i]?.[1] === ps[a][1]))); if (t) { ps[t] = ps[a]; delete ps[a]; } }
// Coaching staffs by season (data/staff, staff.js), kept for former players and SBL managers only:
// { year: [[coach, team, occupation], ...] }.
const coachIds = new Set([...Object.values(D.players).map(p => p.coach).filter(Boolean), ...Object.keys(D.managers).map(Number)]);
D.staff = {};
const stDir = path.join(ROOT, 'data', 'staff');
if (fs.existsSync(stDir)) fs.readdirSync(stDir).filter(f => f.endsWith('.json')).forEach(f => { const x = JSON.parse(fs.readFileSync(path.join(stDir, f), 'utf8')); D.staff[x.year] = x.staff.filter(r => coachIds.has(r[0])); });
D.mgrFarm = Object.fromEntries(Object.entries(D.mgrFarm || {}).filter(([c]) => coachIds.has(+c)));
// Halls of Fame: the league's (OOTP's) and each club's own (hof.js).
D.hof = require('./hof')(D);
D.exhibits = exhibits.finish(D, JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'stadium-plan.json'), 'utf8')));
// Death dates (deaths.js): drawn, site only; a player's shows once the league reaches it.
D.died = require('./deaths')(D).died;
// Families (families.js: worked out from the numbers, since OOTP has no relatives; data/family.json adds any by hand):
// links [a, relation, b] read "a is b's <relation>", and what the numbers say about each pair.
Object.assign(D, require('./families').forSite(D));
// World Series career totals and single-game marks, from every final's box scores (ws-stats.js).
D.ws = require('./ws-stats')(ROOT, D.playoffs);
D.built = new Date().toISOString();
// Minor-league and amateur lines (level 2 and up: two thirds of all stat rows) are needed only on a player's own page,
// so they go into public/farm/<id % FARM_SHARDS>.json, which that page fetches: { id: { b: [[index, row]], q: [...] } },
// index being the row's place in the player's full list. Custom players keep theirs, for their index page.
// D.farmShards tells the page how many shards there are. JSON.parse on a string loads faster than a literal this big.
const FARM_SHARDS = 256, shards = Array.from({ length: FARM_SHARDS }, () => ({}));
for (const [key, k] of [['bat', 'b'], ['pit', 'q']]) for (const [id, rows] of Object.entries(D[key])) {
  if (D.players[id]?.ootp || rows.every(r => r[2] === 1)) continue;
  const s = shards[+id % FARM_SHARDS]; (s[id] = s[id] || {})[k] = rows.map((r, i) => [i, r]).filter(([, r]) => r[2] !== 1);
  D[key][id] = rows.filter(r => r[2] === 1);
}
D.farmShards = FARM_SHARDS;
fs.rmSync(path.join(PUB, 'farm'), { recursive: true, force: true }); fs.mkdirSync(path.join(PUB, 'farm'), { recursive: true });
shards.forEach((s, i) => fs.writeFileSync(path.join(PUB, 'farm', i + '.json'), JSON.stringify(s)));
const json = JSON.stringify(D).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
fs.writeFileSync(path.join(PUB, 'data.js'), "window.D=JSON.parse('" + json + "');\n");
fs.copyFileSync(path.join(ROOT, 'site', 'index.html'), path.join(PUB, 'index.html'));
console.log(`built: ${Object.keys(D.seasons).length} seasons, ${Object.keys(D.players).length} players, ${D.logos.length} logos`);
