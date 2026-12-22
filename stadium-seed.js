// Gives every club with no ballpark plan in data/stadium-plan.json one of its own, through 2030 (Sonny, December 2026: the
// clubs that joined from 1921 on had only their first park, and never expanded, renovated or moved). Like the older clubs:
// about one in nine is a lifer (one park kept for good), over half are traditional (most get a modern ballpark), the rest
// movers. Seeded by team id and never rewritten once in the file; offseason.js runs it on every import, so an expansion
// club gets its plan as soon as OOTP gives it an id. Rules: seat changes at least four years apart, a park grows to at most
// 1.6 times its size as built (a rebuilding starts the count again), nothing before the season after next, and each change
// goes to the quietest season in its window, so no offseason fills up.
// A new park gets a stand-in name and `draft`: write its own name, setting and ground rule before it opens (offseason.js warns).
const fs = require('fs'), path = require('path');
const FILE = path.join(__dirname, 'data', 'stadium-plan.json'), END = 2030, GAP = 4, GROW = 1.6, MOST = 58000;
const rng = seed => () => { seed = (seed + 0x6D2B79F5) | 0; let t = seed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const round = n => Math.round(n / 100) * 100;
const SPANISH = 'ARG CHI COL CRC CUB DOM ESP GUA MEX NCA PAN PAR PER PUR URU VEN ECU BOL HON ESA'.split(' ');
const draftName = (t, nat) => SPANISH.includes(nat) ? `Nuevo Estadio ${t.city}` : ['BRA', 'POR', 'ANG', 'MOZ', 'CPV'].includes(nat) ? `Novo Estádio de ${t.city}`
  : ['FRA', 'ALG', 'MAR', 'CIV', 'SEN', 'COD', 'TUN', 'MAD', 'CMR'].includes(nat) ? `Nouveau Stade de ${t.city}` : ['GER', 'AUT', 'SUI'].includes(nat) ? `Ballpark ${t.city}` : `${t.city} Ballpark`;

// Carries a plan on from its last event. ctx: { t, nat, market, lines, first (earliest season), busy: {year: changes} }
function extend(id, entry, ctx) {
  const rand = rng(+id * 6151 + 29), between = (a, b) => a + Math.floor(rand() * (b - a + 1)), ev = entry.events, { t, busy } = ctx;
  const quiet = (a, b, cost = busy) => { a = Math.max(a, ctx.first); b = Math.max(a, b); let best = a; for (let y = a; y <= b; y++) if ((cost[y] || 0) < (cost[best] || 0)) best = y; return best; };
  const add = e => { ev.push(e); busy[e.year] = (busy[e.year] || 0) + 1; if (e.type === 'New ballpark') ctx.opened[e.year] = (ctx.opened[e.year] || 0) + 3; };
  let cur = ev.filter(e => e.capacity).at(-1), base = cur.capacity, built = ev.filter(e => e.type === 'New ballpark').at(-1).year, fresh = cur.year;
  let lines = ev.filter(e => e.dims).at(-1)?.dims || ctx.dims;
  // The season its next park opens, if it gets one: the modern wave of 1990 to 2015, or 25 to 35 seasons after a late start.
  let move = null;
  if (entry.kind === 'mover' || (entry.kind === 'traditional' && rand() < 0.6)) {
    const from = Math.max(1990, built + 25), to = Math.max(2015, from + 10), a = between(from, to - 6);
    if (a <= END - 4) move = quiet(a, a + 6, ctx.opened);
  }
  const notes = ['an expanded upper deck', 'extra seats along the foul lines', 'new bleachers in the outfield', 'a second deck over the grandstand'];
  let last = '';
  for (;;) {
    const lo = cur.year + between(6, 10), y = lo < ctx.first ? quiet(ctx.first, ctx.first + 9) : quiet(lo, lo + 5);
    if (move && y > move - 6) {
      const l = lines.lines, w = lines.walls, short = l[0] < l[6] - 8 ? 0 : l[6] < l[0] - 8 ? 6 : -1, tall = w[0] > 11 && w[0] > w[3] ? 0 : w[6] > 11 && w[6] > w[3] ? 6 : -1, deep = l[3] >= 415;
      const wall = between(7, 10), side = i => short === i ? [between(63, 64) * 5, 350, 370] : [between(66, 67) * 5, 360 + 5 * between(0, 1), between(76, 77) * 5];
      const [a, b, c] = side(0), [g, f, e] = side(6), high = tall < 0 ? 0 : Math.min(25, w[tall]);
      const walls = Array(7).fill(wall); if (tall === 0) walls[0] = walls[1] = high; if (tall === 6) walls[5] = walls[6] = high;
      const marks = [short === 0 && 'a short left field', short === 6 && 'a short right field', high && `a ${high}-foot wall in ${tall ? 'right' : 'left'}`, deep && 'a center field deeper than the fashion'].filter(Boolean);
      cur = { year: move, type: 'New ballpark', park: draftName(t, ctx.nat), capacity: round(38000 + ctx.market * 60 + rand() * 5000), note: 'modern ballpark: a new home',
        dims: { lines: [a, b, c, deep ? 415 : 400 + 5 * between(0, 1), e, f, g], walls, quirk: `shaped to recall ${cur.park}${marks.length ? ': ' + marks.join(', ') : ', with the same easy, even fence'}`, draft: true } };
      add(cur); lines = cur.dims; base = cur.capacity; built = fresh = cur.year; move = null; last = ''; continue;
    }
    if (y > END - 5) break;
    const top = Math.min(MOST, base * GROW), grow = cur.capacity * (cur.capacity < 32000 ? 1.22 + rand() * 0.1 : 1.08 + rand() * 0.14);
    const want = top >= cur.capacity * 1.08 ? Math.min(top, grow) : grow;
    const e = { year: y, park: cur.park };
    if (y - fresh >= 30 && last !== 'Renovation' && !(move && move - y < 15)) // no rebuilding a park the club is about to leave
      { Object.assign(e, { type: 'Renovation', capacity: round(Math.min(MOST, grow)), note: 'rebuilt in place, same name' }); base = e.capacity; fresh = y; }
    else if (want <= top && !(y >= 1990 && cur.capacity > 38000) && !(built >= 1990)) { const n = notes.filter(n => n !== last); Object.assign(e, { type: 'Expansion', capacity: round(want), note: n[Math.floor(rand() * n.length)] }); }
    else Object.assign(e, { type: 'Modernization', capacity: round(cur.capacity * (0.95 + rand() * 0.04)), note: y >= 1985 && rand() < 0.4 ? 'suites added, the outfield rebuilt' : rand() < 0.5 ? 'new seats, scoreboard and concourses' : 'new clubhouses and press box, a few seats removed' });
    if (y - cur.year < GAP) break;
    last = e.type === 'Expansion' ? e.note : e.type;
    add(cur = e);
  }
  return entry;
}

// The first event of a club's plan: the park it opened with, as the game had it.
function firstEvent(id, joined, firsts) {
  const pk = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'parks', `${joined}.json`), 'utf8')).parks[id];
  const p = firsts.find(f => f.park.normalize('NFD').replace(/[\u0300-\u036f]/g, '') === pk[1].normalize('NFD').replace(/[\u0300-\u036f]/g, ''));
  return { year: joined, type: 'New ballpark', park: pk[1], capacity: pk[2], note: 'the park the club joined the league with', dims: { lines: pk[4], walls: pk[5], ...p?.quirk ? { quirk: p.quirk } : {} } };
}

// seeds: optional { id: { kind, events } }, events to put after the first one before the plan is carried on.
module.exports = (D, last, seeds = {}) => {
  const src = fs.readFileSync(FILE, 'utf8'), plan = JSON.parse(src), busy = {}, opened = {}, lines = [], names = [];
  for (const p of Object.values(plan)) for (const e of p.events || []) if (e.capacity || e.dims) { busy[e.year] = (busy[e.year] || 0) + 1; if (e.type === 'New ballpark') opened[e.year] = (opened[e.year] || 0) + 3; }
  const firsts = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'expansion-plan.json'), 'utf8')).waves.flatMap(w => w.clubs).map(c => c.firstPark).filter(Boolean);
  const years = Object.keys(D.seasons).map(Number).sort((a, b) => a - b), fresh = Object.keys(D.teams).filter(i => !plan[i]);
  for (const id of fresh) for (const e of seeds[id]?.events || []) { busy[e.year] = (busy[e.year] || 0) + 1; if (e.type === 'New ballpark') opened[e.year] = (opened[e.year] || 0) + 3; }
  for (const id of fresh) {
    const joined = years.find(y => D.seasons[y].teams?.[id]); if (!joined || !fs.existsSync(path.join(__dirname, 'data', 'parks', `${joined}.json`))) continue;
    const first = firstEvent(id, joined, firsts), roll = rng(+id * 4099 + 7)(), t = D.teams[id];
    const entry = { kind: seeds[id]?.kind || (roll < 0.11 ? 'lifer' : roll < 0.67 ? 'traditional' : 'mover'), events: [first, ...seeds[id]?.events || []] };
    extend(id, entry, { t, nat: D.nations[t.nation]?.[1], market: D.fin[id]?.at(-1)[14] || 75, dims: first.dims, first: Math.max(last + 2, joined + 6), busy, opened });
    lines.push(`"${id}":${JSON.stringify(entry)}`); names.push(`${t.city} ${t.nick} (${entry.kind})`);
  }
  if (lines.length) { // added as text, so the rest of the file stays as it is
    const nl = src.includes('\r\n') ? '\r\n' : '\n';
    fs.writeFileSync(FILE, src.replace(/\s*\}\s*$/, '') + ',' + nl + lines.join(',' + nl) + nl + '}' + nl);
    console.log(`Ballpark plans given to ${lines.length} clubs: ${names.join('; ')}`);
  }
  return lines.length;
};
