// data/sbl.json in pieces. GitHub refuses files over 100 MB, and the whole league outgrew that around 1962, so
// import.js writes the big keys (players' stat lines, the players, salaries: any object over 5 MB) as
// data/sbl/<key>-<n>.json, split by id, and data/sbl.json keeps the rest with _parts: { key: piece count }.
// Read it with load(), never with JSON.parse or require: load() puts the pieces back.
//   const D = require('./sbl-data').load();          // data/sbl.json
//   const D = require('./sbl-data').load(file);      // a copy (schedule.js --data); pieces from beside it, else data/sbl
const fs = require('fs'), path = require('path');
const MAIN = path.join(__dirname, 'data', 'sbl.json');
const SPLIT_OVER = 5e6, PIECE = 4e6;

function load(file = MAIN) {
  const D = JSON.parse(fs.readFileSync(file, 'utf8'));
  const own = path.join(path.dirname(file), 'sbl'), dir = fs.existsSync(own) ? own : path.join(__dirname, 'data', 'sbl');
  for (const [k, n] of Object.entries(D._parts || {})) {
    D[k] = {};
    for (let i = 0; i < n; i++) Object.assign(D[k], JSON.parse(fs.readFileSync(path.join(dir, `${k}-${i}.json`), 'utf8')));
  }
  const order = D._order || Object.keys(D); delete D._parts; delete D._order;
  return Object.fromEntries(order.filter(k => k in D).map(k => [k, D[k]]));
}

function save(D, file = MAIN) {
  const dir = path.join(path.dirname(file), 'sbl'), core = {}, parts = {}, files = new Set();
  fs.mkdirSync(dir, { recursive: true });
  for (const [k, v] of Object.entries(D)) {
    const size = v && typeof v === 'object' && !Array.isArray(v) ? JSON.stringify(v).length : 0;
    if (size <= SPLIT_OVER) { core[k] = v; continue; }
    // Pieces by id, about 4 MB each now; ids are spread over them, so each grows slowly with the league.
    const n = Math.ceil(size / PIECE), pieces = Array.from({ length: n }, () => ({}));
    for (const [id, x] of Object.entries(v)) pieces[(+id || [...id].reduce((s, c) => s + c.charCodeAt(0), 0)) % n][id] = x;
    pieces.forEach((p, i) => { const f = `${k}-${i}.json`; fs.writeFileSync(path.join(dir, f), JSON.stringify(p)); files.add(f); });
    parts[k] = n;
  }
  core._parts = parts; core._order = Object.keys(D);
  fs.writeFileSync(file, JSON.stringify(core));
  for (const f of fs.readdirSync(dir)) if (f.endsWith('.json') && !files.has(f)) fs.unlinkSync(path.join(dir, f));
}

module.exports = { load, save };
