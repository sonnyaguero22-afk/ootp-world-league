// The league's running stories (Sonny, December 2026: real beef, ultras, corruption, "and they go on top of each other"). The site
// invents them, as it does fights and lifespans, and nothing here touches a result. Three kinds, all in data/lore.json by season:
// - Rivalry chapters: each pair in RIVALRIES has a moment of its own and an object worth stealing (data/rivalry-lore.json). What can
//   happen next depends on what has happened: who holds the object, a ban on travelling supporters, boards not speaking, a truce,
//   a fatal day or a scandal in incidents.js. Chapters name the supporters' groups of data/supporters.json once they exist.
// - Corruption cases against one club, told over several seasons.
// - The row after a World Baseball Classic vote that ended in scandal: 1984 (Baltimore) is written out, later ones use templates.
// The wordings are in data/lore-text.json. Seeded, drawn once per season and never changed: a season already in the file is only
// replayed. No player, manager or official is ever named. Pyongyang is the state's club: its supporters never fight, joke or
// dissent, and it is never investigated.
//   node lore.js        draws every season not yet drawn (offseason.js runs it on each import)
// Text marks, read by the site: [t8] the club, [T8] starting a sentence, [s8] [S8] possessive, [g8] [G8] its supporters' group,
// [n8] the group's bare name, [y1934] a season.
const fs = require('fs'), path = require('path');
const file = (...p) => path.join(__dirname, ...p), json = f => JSON.parse(fs.readFileSync(file('data', f), 'utf8')), has = f => fs.existsSync(file('data', f));
const rng = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const seed = (...n) => n.reduce((h, x) => Math.imul(h ^ x, 2654435761) >>> 0, 2166136261);
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const day = d => { const [m, n] = d.split('-').map(Number); return `${MONTHS[m - 1]} ${n}`; };
const W10 = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'], num = n => W10[n] || n.toLocaleString('en-US');
const up = s => s.charAt(0).toUpperCase() + s.slice(1), years_ = n => n === 1 ? 'a year' : `${num(n)} years`, PYONGYANG = 57;
const quiet = y => (y >= 1915 && y <= 1918) || (y >= 1940 && y <= 1945); // the wars: no quarrels over baseball
const caps = s => s.replace(/(^|[.!?]["”]? )\[([stg])(?=\d)/g, (a, p, c) => `${p}[${c.toUpperCase()}`);
const margin = x => Math.abs(x.ra - x.rh), won = x => x.ra > x.rh ? x.away : x.home, score = x => `${Math.max(x.ra, x.rh)}–${Math.min(x.ra, x.rh)}`;
const pairKey = (a, b) => `${Math.min(a, b)}-${Math.max(a, b)}`;

// How likely each kind is when it can happen, and how much it heats (or cools) the pair. Heat fades by 13% a year.
const WEIGHT = { steal: 3, show: 2.2, home: 1.6, clash: 2.2, ultras: 5, board: 1.3, dinner: 1.2, umpire: 1.4, rout: 2, truce: 6, broken: 3, prank: 3.4 };
const HEAT = { moment: 2, steal: 1.2, show: 0.6, home: 0.6, clash: 2, ultras: 2.4, sneak: 0.4, back: -0.3, board: 0.7, dinner: -0.8, umpire: 0.8, rout: 0.8, mock: 0.9, remember: -9, truce: -9, broken: 1.5, years: 0.4, prank: 0.4 };

// The named list in site/index.html, resolved to clubs by any name they have used.
function loadRivalries(D) {
  const h = fs.readFileSync(file('site', 'index.html'), 'utf8').replace(/\r/g, ''), i = h.indexOf('const RIVALRIES = [') + 18;
  const list = new Function(`return ${h.slice(i, h.indexOf('].map(([name, a, b, why])', i) + 1)}`)(), ids = {};
  for (const s of Object.values(D.seasons)) for (const [id, t] of Object.entries(s.teams)) ids[t.name] = +id;
  for (const [id, t] of Object.entries(D.teams)) ids[`${t.city} ${t.nick}`] = +id;
  return list.map(([name, a, b]) => ({ name, a: ids[a], b: ids[b] })).filter(r => r.a && r.b);
}

function drawLore(D) {
  const X_ = json('lore-text.json'), T = X_.chapters, STATE = X_.state, CASES = X_.cases;
  const store = has('lore.json') ? json('lore.json') : {}, moments = json('rivalry-lore.json'), fans = json('supporters.json');
  const inc = has('incidents.json') ? json('incidents.json') : {}, bids = has('classic-bids.json') ? json('classic-bids.json') : {};
  const rivals = loadRivalries(D), years = Object.keys(D.seasons).map(Number).sort((a, b) => a - b), last = years[years.length - 1], state = {}, cases = [], parkCache = {};
  const parks = y => parkCache[y] ||= (has(`parks/${y}.json`) ? json(`parks/${y}.json`).parks : {});
  const parkOf = (t, y) => parks(y)[t]?.[1] || `[s${t}] ballpark`;
  const city = (t, y) => { const n = D.seasons[y].teams[t]?.name || '', nick = D.teams[t].nick; return n.endsWith(' ' + nick) ? n.slice(0, -nick.length - 1) : D.teams[t].city; };
  const group = (t, y) => fans[t] && fans[t][1] <= y;
  // One chapter's effect on the pair; also how a saved season is replayed.
  const apply = e => {
    const s = state[e.r], k = e.k; if (!s) return;
    s.heat = Math.max(0, s.heat + (HEAT[k] || 0)); (s.used[k] ||= []).push(e.i); (s.when[k] ||= []).push(e.y);
    if (k === 'moment') s.moment = e.y;
    if (k === 'steal') { s.holder = e.x; s.taken = e.y; }
    if (k === 'home') s.holder = 0;
    if (k === 'clash' || k === 'ultras') s.trouble = [e.y, e.d];
    if (k === 'ban') s.ban = e.y + e.len;
    if (k === 'back') s.ban = 0;
    if (k === 'board') s.boards ||= e.y;
    if (k === 'dinner') s.boards = 0;
    if (k === 'truce' || k === 'remember') s.truce = e.y;
    if (k === 'broken') s.truce = 0;
  };
  let added = 0;
  for (const y of years) {
    const teams = D.seasons[y].teams;
    for (const r of rivals) if (teams[r.a] && teams[r.b]) (state[r.name] ||= { since: y, heat: 0, holder: 0, used: {}, when: {} }).heat *= 0.87;
    for (const r of rivals) { const s = state[r.name]; if (s && s.ban && y >= s.ban && !(group(r.a, y) && group(r.b, y))) s.ban = 0; } // before the groups, a ban just lapses
    if (store[y]) { store[y].forEach(e => { if (e.r) apply(e); if (e.c && !e.n) cases.push({ y, t: e.t, c: e.c }); }); continue; }
    const gf = file('data', 'games', `${y}.json`); if (!fs.existsSync(gf)) continue;
    const g = JSON.parse(fs.readFileSync(gf, 'utf8')), out = [];
    const games = [...(g.reg || []).map(([, d, away, home, ra, rh, inn]) => ({ d, away, home, ra, rh, inn })), ...(g.post || []).map(x => ({ d: x.date, away: x.away, home: x.home, ra: x.ra, rh: x.rh, inn: x.inn, post: 1 }))]
      .filter(x => x.d && x.ra !== x.rh && teams[x.away] && teams[x.home]);

    // ---------- the rivalries ----------
    for (const r of rivals) {
      const s = state[r.name], M = moments[r.name]; if (!s || !M || !teams[r.a] || !teams[r.b] || quiet(y)) continue;
      const pair = pairKey(r.a, r.b), met = games.filter(x => pairKey(x.away, x.home) === pair); if (!met.length) continue;
      const z = rng(seed(y, r.a, r.b)), one = l => l[Math.floor(z() * l.length)], own = M.own === 'a' ? r.a : r.b, other = t => t === r.a ? r.b : r.a;
      const pickGame = f => { const l = f ? met.filter(f) : met, p = l.filter(x => x.post); return p.length && z() < 0.6 ? one(p) : l.length ? one(l) : null; };
      // {X} did it, {Y} had it done to them; {O} owns the object, {H} holds it; {W} {L} winner and loser; {GX} a club's supporters
      const write = (k, tpl, x, X, extra = {}) => {
        const w = x && won(x), v = { A: r.a, B: r.b, X, Y: other(X), O: own, H: s.holder || other(own), W: w, L: w && other(w) };
        const words = { date: x && day(x.d), sc: x && score(x), park: x && parkOf(x.home, y), relic: M.relic, moment: M.title.replace(/^The /, 'the '), ...extra };
        const txt = tpl.replace(/\{([^}]+)\}/g, (all, q) => {
          const cap = q.endsWith('^'), c = q.replace(/\^$/, ''), m = c.match(/^(G?)([ABXYOHWL])('s|\.)?$/), ct = c.match(/^(city|nick)([XYHLO])$/);
          if (m && m[1]) { const id = v[m[2]]; return group(id, y) ? `[${m[3] === '.' ? 'n' : cap ? 'G' : 'g'}${id}]` : `[${cap ? 'S' : 's'}${id}] supporters`; }
          if (m) return `[${m[3] ? (cap ? 'S' : 's') : cap ? 'T' : 't'}${v[m[2]]}]`;
          if (ct) return ct[1] === 'city' ? city(v[ct[2]], y) : D.teams[v[ct[2]]].nick;
          return words[c] == null ? all : cap ? up(String(words[c])) : String(words[c]);
        });
        if (/\{|undefined/.test(txt)) throw Error(`${y} ${r.name} ${k}: ${txt}`);
        return caps(txt);
      };
      const put = (k, i, text, x, X, more = {}) => { const e = { y, r: r.name, p: pair, k, i, x: X, ...(x ? { d: x.d } : {}), ...more, text }; out.push(e); apply(e); };
      const fresh = (list, used = []) => { const l = list.filter(i => !used.slice(-(list.length - 1)).includes(i)); return one(l.length ? l : list); };

      // Its own moment, some time in the first decades
      if (!s.moment && !(M.to && y > M.to)) {
        const age = y - Math.max(s.since, M.from || 0);
        const x = age >= 2 && z() < (age > 40 || M.to - y < 12 ? 0.3 : 0.045) ? pickGame(q => (!M.at || q.home === (M.at === 'a' ? r.a : r.b)) && (M.need === 'any' || (M.need === 'one' && margin(q) === 1) || (M.need === 'extra' && q.inn > 9) || (M.need === 'rout' && margin(q) >= 8))) : null;
        if (x) { put('moment', 0, write('moment', M.text, x, x.away), x, x.away, { title: M.title }); continue; }
      }
      // Seoul and Pyongyang from 1948: no travelling supporters, only the state and its loudspeakers
      if (y >= 1948 && [r.a, r.b].includes(PYONGYANG)) {
        if ((y >= 1950 && y <= 1953) || z() > 0.2) continue;
        const x = pickGame(), kind = z() < 0.35 ? 'any' : won(x) === PYONGYANG ? 'won' : 'lost', k = 'state-' + kind, i = fresh(STATE[kind].map((t, j) => j), s.used[k]);
        put(k, i, write(k, STATE[kind][i], x, won(x)), x, won(x)); continue;
      }
      // Trouble last season can bring a ban
      const crowd = (inc[y - 1] || []).find(e => e.k === 'crowd' && pairKey(e.away, e.home) === pair);
      const ref = s.trouble && y - s.trouble[0] === 1 ? `the fighting of ${day(s.trouble[1])}, [y${y - 1}]` : crowd ? `the trouble of ${day(crowd.d)}, [y${y - 1}]` : null;
      if (ref && !s.ban && y >= 1905 && z() < 0.6) {
        const len = 1 + Math.floor(z() * 4), i = Math.floor(z() * T.ban.length);
        put('ban', i, write('ban', T.ban[i], null, r.a, { ref, k: len === 1 ? 'one season' : `${num(len)} seasons` }), null, r.a, { len }); continue;
      }

      const dead = [1, 2].flatMap(q => inc[y - q] || []).find(e => e.k === 'deaths' && pairKey(e.away, e.home) === pair), groups = group(r.a, y) && group(r.b, y), n = k => (s.when[k] || []).length, lastOf = k => (s.when[k] || []).slice(-1)[0] || 0;
      const scandal = [r.a, r.b].flatMap(t => [...[1, 2].flatMap(q => (inc[y - q] || []).filter(e => e.team === t).map(e => [t, e.k, y - q])), ...cases.filter(c => c.t === t && c.y < y && y - c.y <= 3).map(c => [t, c.c, c.y])]).find(q => lastOf('mock') < q[2]);
      const mark = s.moment && [10, 25, 50, 75, 100, 125, 150].includes(y - s.moment);
      const ok = {
        steal: s.moment && !s.holder && !s.truce && y - lastOf('home') > 6, show: s.holder && y > s.taken && (s.when.show || []).filter(m => m > s.taken).length < 3, home: s.holder && y - s.taken >= 2,
        clash: !s.truce && !s.ban && s.heat > 0.8, ultras: groups && !s.truce && !s.ban && s.heat > 1 && y >= 1955 && (fans[r.a][3] === 'u' || fans[r.b][3] === 'u'),
        board: !s.boards, dinner: s.boards && y - s.boards >= 4, umpire: met.some(q => margin(q) === 1), rout: met.some(q => margin(q) >= 10),
        truce: groups && !s.truce && !s.ban && n('clash') + n('ultras') >= 2 && y - s.trouble[0] <= 6 && y - lastOf('truce') > 12, broken: s.truce && y - s.truce >= 3, prank: true };
      const must = dead && lastOf('remember') < dead.y ? 'remember' : s.ban && y >= s.ban && groups ? 'back' : mark && z() < 0.6 ? 'years' : scandal && z() < 0.7 ? 'mock' : s.ban && y < s.ban && groups && z() < 0.45 ? 'sneak' : null;
      if (!must && z() > Math.min(0.55, 0.1 + 0.13 * s.heat)) continue;
      let k = must;
      if (!k) { const kinds = Object.keys(ok).filter(q => ok[q]), wt = q => WEIGHT[q] / (1 + (s.when[q] || []).filter(m => y - m < 25).length); let q = z() * kinds.reduce((t, c) => t + wt(c), 0); k = kinds[kinds.length - 1]; for (const c of kinds) if ((q -= wt(c)) <= 0) { k = c; break; } }
      const i = fresh(T[k].map((t, j) => j).filter(j => !(T[k][j].includes('{ref}') && !s.trouble) && !(T[k][j].includes('tires') && y < 1935)), s.used[k]), tpl = T[k][i];
      const x = pickGame(k === 'umpire' ? q => margin(q) === 1 : k === 'rout' ? q => margin(q) >= 10 : null);
      const X = k === 'steal' ? other(own) : k === 'mock' ? other(scandal[0]) : k === 'sneak' || k === 'back' || tpl.includes('turnstiles') ? x.away : k === 'rout' ? won(x) : z() < 0.5 ? r.a : r.b;
      const from = k === 'home' ? s.taken : k === 'dinner' ? s.boards : k === 'broken' ? s.truce : k === 'years' ? s.moment : k === 'mock' ? scandal[2] : k === 'remember' ? dead.y : y;
      const text = write(k, tpl, x, X, { n: num(Math.max(3, Math.floor(3 + z() ** 2 * (groups ? 90 : 30)))), mins: 10 + Math.floor(z() * 50), k: years_(y - from), sy: from, ...(s.trouble ? { ref: `the fighting of ${day(s.trouble[1])}${s.trouble[0] === y ? '' : `, [y${s.trouble[0]}]`}` } : {}), ...(scandal ? { scandal: X_.scandals[scandal[1]][0], thing: X_.scandals[scandal[1]][1] } : {}) });
      put(k, i, text, /\{(date|sc)\}/.test(tpl) || k === 'clash' || k === 'ultras' ? x : null, X);
    }

    // ---------- corruption: the open cases, then perhaps a new one ----------
    const z = rng(seed(y, 7919)), one = l => l[Math.floor(z() * l.length)];
    const tell = (c, n, x) => {
      const w = CASES[c.c].steps[n][1], i = Math.floor(z() * w.length), words = { park: parkOf(c.t, y), sy: c.y, ...(x ? { opp: `[t${x.home === c.t ? x.away : x.home}]`, date: day(x.d), sc: score(x) } : {}) };
      const text = w[i].replace(/\{T('s)?(\^)?\}/g, (a, p, u) => `[${p ? (u ? 'S' : 's') : u ? 'T' : 't'}${c.t}]`).replace(/\{(\w+)\}/g, (a, q) => words[q] ?? a);
      if (/\{|undefined/.test(text)) throw Error(`${y} ${c.c}: ${text}`);
      out.push({ y, t: c.t, c: c.c, n, i, from: c.y, text: caps(text) });
    };
    for (const c of cases) { const n = CASES[c.c].steps.findIndex(([after]) => after && c.y + after === y); if (n > 0 && teams[c.t] && (n < 3 || parkOf(c.t, y) === parkOf(c.t, c.y))) tell(c, n); }
    if (y >= 1880 && !quiet(y) && z() < 0.36) {
      const kinds = Object.keys(CASES).filter(k => CASES[k].from <= y && !(CASES[k].to < y) && !cases.some(c => c.c === k && y - c.y < 14)), k = kinds.length ? one(kinds) : null;
      const clubs = k ? Object.keys(teams).map(Number).filter(t => t !== PYONGYANG && parks(y)[t] && !cases.some(c => c.t === t && y - c.y < 25) && !(inc[y] || []).some(e => e.team === t) && (!CASES[k].po || (g.post || []).some(x => x.home === t))) : [];
      if (clubs.length) { const c = { y, t: one(clubs), c: k }, lost = CASES[k].game ? games.filter(q => !q.post && (q.home === c.t || q.away === c.t) && won(q) !== c.t) : null; if (!lost || lost.length) { tell(c, 0, lost && one(lost)); cases.push(c); } }
    }

    // ---------- the row after a Classic vote that ended in scandal ----------
    for (const [cy, v] of Object.entries(bids)) {
      if (!(inc[v.decided] || []).some(e => e.k === 'vote' && e.classic === +cy)) continue;
      const count = v.rounds[v.rounds.length - 1], lost = Object.keys(count).filter(q => +q !== v.nation).sort((a, b) => count[b] - count[a])[0]; if (!lost) continue;
      const name = q => (D.nations[q]?.[0] || '').replace(/^The /, 'the '), q = rng(seed(+cy, y, 31)), step = X_.voteSteps.find(([after]) => v.decided + after === y);
      const tpl = X_.votes[cy] ? X_.votes[cy][y] : step && step[1][Math.floor(q() * step[1].length)]; if (!tpl) continue;
      const cf = +cy === y && has(`classic/${y}.json`) ? json(`classic/${y}.json`) : null, fin = cf?.games?.slice(-1)[0], wn = fin && won(fin);
      const champ = !wn ? '' : +wn === v.nation ? `${up(name(wn))} won it, at home, which settled nothing.` : +wn === +lost ? `${up(name(wn))} won it, in the city that had taken it from ${v.bids.find(b => b.nation === +lost).city}.` : `${up(name(wn))} won it, and left the other two to their argument.`;
      const V = { host: v.city, rival: v.bids.find(b => b.nation === +lost).city, rcountry: name(lost), park: v.bids.find(b => b.nation === v.nation).park, champ };
      out.push({ y, v: +cy, text: tpl.replace(/\{(\w+)('s)?(\^)?\}/g, (a, k, p, u) => { const t = V[k] + (p ? (/s$/.test(V[k]) ? "'" : "'s") : ''); return u ? up(t) : t; }).trim() });
    }
    store[y] = out; added++;
  }
  if (added) fs.writeFileSync(file('data', 'lore.json'), '{\n' + Object.entries(store).map(([y, l]) => `"${y}": [${l.length ? '\n' + l.map(e => ' ' + JSON.stringify(e)).join(',\n') + '\n' : ''}]`).join(',\n') + '\n}\n');
  // What a new club or a new rivalry still needs written by hand
  const first = {}; for (const y of years) for (const t of Object.keys(D.seasons[y].teams)) first[t] ??= y;
  const missing = [...Object.keys(first).filter(t => !fans[t] && last - first[t] >= 3).map(t => `supporters of ${D.teams[t].city} (${t})`), ...rivals.filter(r => !moments[r.name]).map(r => r.name)];
  return { store, added, missing };
}
module.exports = { drawLore };
if (require.main === module) {
  const { store, added, missing } = drawLore(require('./sbl-data').load()), all = Object.values(store).flat(), n = {};
  all.forEach(e => { const k = e.r ? e.k : e.c ? 'case' : 'vote'; n[k] = (n[k] || 0) + 1; });
  console.log(`lore.js: ${added} seasons drawn, ${all.length} entries ${JSON.stringify(n)}${missing.length ? `; still to write: ${missing.join(', ')}` : ''}`);
}
