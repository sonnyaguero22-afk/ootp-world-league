// Curses (Sonny, December 2026): rare on purpose, because in a league this size a twenty-year wait is ordinary. Two kinds:
// - title: TITLE seasons without a championship, and a star who left within WINDOW seasons of the wait's start and won a
//   title somewhere else. The player, the move and the titles are real, read from the numbers.
// - post: POST seasons without reaching the postseason. It starts with the last postseason game the club played.
// A curse is named the season its wait reaches the mark and ends only when the club wins the title (or, for post, gets back
// to the postseason). The legend and the attempts to lift it are the site's own, set around real games; lost World Series
// are real. Every curse has a story of its own in data/curse-text.json, told in order and shared with no other curse; one
// with none written has no legend and no attempts until it is, and offseason.js warns three seasons ahead. Kept in data/curses.json: each season is drawn once and never changed. Custom players
// (fixes.json named) are never the cause, and Pyongyang, the state's club, is never cursed.
//   node curses.js      draws every season not yet drawn (offseason.js runs it on each import)
const fs = require('fs'), path = require('path');
const file = (...p) => path.join(__dirname, 'data', ...p), json = f => JSON.parse(fs.readFileSync(file(f), 'utf8')), has = f => fs.existsSync(file(f));
const TITLE = 100, POST = 50, WINDOW = 30, PYONGYANG = 57;
const rng = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const seed = (...n) => n.reduce((h, x) => Math.imul(h ^ x, 2654435761) >>> 0, 2166136261);
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const day = d => { const [m, n] = d.split('-').slice(-2).map(Number); return `${MONTHS[m - 1]} ${n}`; };
const quiet = y => (y >= 1915 && y <= 1918) || (y >= 1940 && y <= 1945);
const nth = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
const list = l => l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} and ${l[l.length - 1]}`;

function drawCurses(D) {
  const X = json('curse-text.json'), store = has('curses.json') ? json('curses.json') : { through: 0, curses: [] }, S = D.seasons;
  const years = Object.keys(S).map(Number).sort((a, b) => a - b), todo = years.filter(y => y > store.through);
  const named = new Set(json('fixes.json').named.map(String)), open = t => store.curses.find(c => c.t === t && !c.broken);
  const first = {}; for (const y of years) for (const t of Object.keys(S[y].teams)) first[t] ??= y;
  const key = (t, c) => { const n = store.curses.filter(q => q.t === t && q !== c).length; return n ? `${t}-${n + 1}` : `${t}`; };
  const story = (t, player, c) => { const o = X.own[key(t, c)]; return o && (!o.player || o.player === player) ? o : null; };
  const war = {}; // player: { club: { season: WAR } }, SBL regular seasons
  for (const o of [D.bat, D.pit]) for (const id in o) for (const r of o[id]) if (r[2] === 1 && !r[3] && S[r[0]]?.teams[r[1]]) { const m = (war[id] ||= {})[r[1]] ||= {}; m[r[0]] = (m[r[0]] || 0) + r[r.length - 1]; }
  const lastYear = (t, k, y) => years.filter(x => x <= y && S[x].teams[t]?.[k]).pop() || 0;
  const games = {}, load = y => games[y] ||= has(`games/${y}.json`) ? json(`games/${y}.json`) : {};

  // The best player who left early in the wait and won a title elsewhere: at least 12 WAR here and 15 after.
  const star = (t, from, y) => {
    const c = [];
    for (const id in war) {
      const m = war[id][t]; if (!m || named.has(id)) continue;
      const left = Math.max(...Object.keys(m).map(Number)); if (left < from || left > from + WINDOW) continue;
      const here = Object.values(m).reduce((a, b) => a + b, 0); if (here < 12) continue;
      let after = 0; const to = {}, rings = [];
      for (const u in war[id]) if (+u !== t) for (const s in war[id][u]) if (+s >= left && +s <= y) { after += war[id][u][s]; to[s] = +u; if (S[s].teams[u].champ) rings.push([+s, +u]); }
      if (after >= 15 && rings.length) c.push({ id: +id, left, to: to[Object.keys(to).map(Number).sort((a, b) => a - b)[0]], rings, sum: here + after });
    }
    return c.sort((a, b) => b.sum - a.sum || a.id - b.id)[0];
  };
  const origin = (t, from, p) => {
    const trade = D.trades.find(([d, x]) => +d.slice(0, 4) >= p.left && +d.slice(0, 4) <= p.left + 1 && x.includes(`:player#${p.id}>`) && x.includes(`team#${p.to}>`) && x.includes(`team#${t}>`));
    const when = trade ? `On ${day(trade[0])}, [y${+trade[0].slice(0, 4)}], [t${t}] traded [p${p.id}] to [t${p.to}].` : `After [y${p.left}], [p${p.id}] left [t${t}] for [t${p.to}].`;
    return `${when} He won the title ${p.rings.some(r => r[1] === p.to) ? `there in ${list(p.rings.filter(r => r[1] === p.to).map(r => `[y${r[0]}]`))}` : `with [t${p.rings[0][1]}] in [y${p.rings[0][0]}]`}. ` + (from ? `[T${t}] had last won it in [y${from}].` : `[T${t}] had never won it.`);
  };
  for (const y of todo) {
    for (const t of Object.keys(S[y].teams).map(Number)) {
      const me = S[y].teams[t], c = open(t), z = rng(seed(y, t, 1313));
      if (!c) {
        if (t === PYONGYANG) continue;
        const champ = lastYear(t, 'champ', y), po = lastYear(t, 'po', y);
        if (y - (po || first[t] - 1) === POST && po) {
          const g = (load(po).post || []).filter(x => x.away === t || x.home === t).sort((a, b) => a.date < b.date ? -1 : 1).pop(); if (!g) continue;
          const opp = g.away === t ? g.home : g.away, score = `${Math.max(g.ra, g.rh)}–${Math.min(g.ra, g.rh)}`;
          store.curses.push({ t, kind: 'post', from: po, named: y, name: story(t)?.name || `The Curse of ${po}`, origin: `[T${t}] last played in the postseason on ${day(g.date)}, [y${po}], a ${score} loss to [t${opp}].`, legend: story(t)?.legend || '', log: [] });
        } else if (y - (champ || first[t] - 1) === TITLE) {
          const p = star(t, champ || first[t], y); if (!p) continue;
          const n = D.players[p.id].n, last = / bin /.test(n) ? n : n.split(' ').pop();
          store.curses.push({ t, kind: 'title', from: champ, first: first[t], named: y, player: p.id, name: story(t, p.id)?.name || `The Curse of ${last}`, origin: origin(t, champ, p), legend: story(t, p.id)?.legend || '', log: [] });
        }
        continue;
      }
      const own = story(t, c.player, c), end = own?.end || 'The curse is over.';
      if (!c.legend && own) { c.legend = own.legend; c.name = own.name; } // named before its story was written
      const g = load(y), final = (g.post || []).filter(x => x.away === t || x.home === t).sort((a, b) => a.date < b.date ? -1 : 1).pop();
      const wait = y - (c.from || c.first - 1);
      if (c.kind === 'title' ? me.champ : me.po) {
        c.broken = y;
        c.log.push({ y, k: 'broken', text: c.kind === 'title' ? `[T${t}] won the title${final ? ` on ${day(final.date)}` : ''}, in the ${nth(wait)} season of waiting. ${end}` : `[T${t}] reached the postseason, in the ${nth(wait)} season of waiting. ${end}` });
        continue;
      }
      const po = has(`playoffs/${y}.json`) ? json(`playoffs/${y}.json`) : null, ws = po && po.series[po.series.length - 1];
      if (ws && (ws.t0 === t || ws.t1 === t)) { c.log.push({ y, k: 'near', text: `[T${t}] lost the World Series to [t${ws.t0 === t ? ws.t1 : ws.t0}], ${Math.max(ws.r0, ws.r1)}–${Math.min(ws.r0, ws.r1)}.` }); continue; }
      const prev = c.log.filter(e => e.k === 'rite');
      if (quiet(y) || (prev.length && y - prev[prev.length - 1].y < 5) || z() > 0.16) continue;
      const home = (g.reg || []).filter(x => x[3] === t && x[4] !== x[5]); if (!home.length) continue;
      const line = own?.rites[prev.length]; if (!line) continue;
      const q = home[Math.floor(z() * Math.min(home.length, 40))], won = q[5] > q[4], result = `${won ? 'beat' : 'lost to'} [t${q[2]}] ${Math.max(q[4], q[5])}–${Math.min(q[4], q[5])}`;
      c.log.push({ y, k: 'rite', text: line.replace('{date}', day(q[1])).replace('{result}', result).replace(/\[([Tt])\]/g, `[$1${t}]`) });
    }
    store.through = y;
  }
  fs.writeFileSync(file('curses.json'), `{\n"through": ${store.through},\n"curses": [\n${store.curses.map(c => JSON.stringify(c)).join(',\n')}\n]\n}\n`);
  // Stories still to write: curses named with none or with no attempts left, and those due within three seasons.
  const last = years[years.length - 1], missing = [], who = t => `${S[last].teams[t].name} (${t})`;
  for (const t of Object.keys(S[last].teams).map(Number)) {
    const c = open(t);
    if (c) { const o = story(t, c.player, c); if (!o || c.log.filter(e => e.k === 'rite').length >= o.rites.length) missing.push(`${who(t)}: ${o ? 'more attempts' : 'a story'} for ${c.name}`); continue; }
    if (t === PYONGYANG) continue;
    const champ = lastYear(t, 'champ', last), po = lastYear(t, 'po', last), due = (champ || first[t] - 1) + TITLE, near = y => y > last && y <= last + 3;
    if (po && near(po + POST) && !story(t)) missing.push(`${who(t)}: no postseason since ${po}, due ${po + POST}`);
    else if (near(due)) { const p = star(t, champ || first[t], last); if (p && !story(t, p.id)) missing.push(`${who(t)}: ${D.players[p.id].n}, player ${p.id}, due ${due}`); }
  }
  return { ...store, missing };
}
module.exports = { drawCurses };
if (require.main === module) for (const c of drawCurses(require('./sbl-data').load()).curses) console.log(`${c.name} (team ${c.t}, ${c.kind}, named ${c.named}${c.broken ? `, broken ${c.broken}` : ''})\n  ${c.origin}\n  ${c.legend}\n${c.log.map(e => `  ${e.y} ${e.text}`).join('\n')}`);
