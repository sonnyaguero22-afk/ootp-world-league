// Finds the players OOTP spawned from Sonny's private names list (CLAUDE.md, Notable names) who are not yet in
// data/fixes.json `named`, so none slip by again (December 2026: 579 had, from 1906 to 1956).
//   node spawns.js <csv folder> [--names <names.dat>] [--write]
// The list lives only in the save's modded names.dat (name set 16, the Scottish ethnicity), never in the repo, so this
// runs on Sonny's PC; without names.dat it says so and does nothing. It prints each new spawn as the sheet's Spawned
// column wants it, "<first year> (<OOTP full name>, <first club (level)>, retired)", and saves the same list to
// autopilot/local/spawns-<year>.txt (not committed: it holds the names). --write adds their ids to fixes.json `named`
// and gives those already in data/sbl.json their listed name; the rest get pages at the next import.
const fs = require('fs'), path = require('path'), os = require('os'), readline = require('readline');
const args = process.argv.slice(2), opt = k => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : undefined; };
const src = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--names');
if (!src) { console.error('node spawns.js <csv folder> [--names <names.dat>] [--write]'); process.exit(1); }
const SAVE = path.join(os.homedir(), 'OneDrive', 'Documents', 'Out of the Park Developments', 'OOTP Baseball 27', 'saved_games', 'Strawhat Baseball League.lg');
const namesFile = opt('--names') || [path.join(SAVE, 'names.dat'), path.join(SAVE.replace(`OneDrive${path.sep}`, ''), 'names.dat')].find(f => fs.existsSync(f));
if (!namesFile || !fs.existsSync(namesFile)) { console.log('spawns: no names.dat here (the list stays on Sonny\'s PC): nothing checked'); process.exit(0); }

// Surnames OOTP hands out anyway, so a match proves nothing (CLAUDE.md).
const COMMON = new Set(['drake', 'ozuna', 'prince', 'usher', 'marta', 'nero', 'geronimo']);
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

// names.dat records: flag byte (0x07 a last name), int32 length, cp1252 text, int32 0, int32 id, int32 count, (set, weight) pairs.
function listNames(file) {
  const buf = fs.readFileSync(file), dec = new TextDecoder('windows-1252'), out = new Set();
  for (let o = 0; o < buf.length - 10;) {
    const flag = buf[o];
    if ([0x27, 0x07, 0x0f].includes(flag)) {
      const len = buf.readInt32LE(o + 1);
      if (len >= 1 && len <= 80 && o + 17 + len <= buf.length) {
        let q = o + 5 + len + 8; const cnt = buf.readInt32LE(q); q += 4;
        if (cnt >= 0 && cnt <= 200 && q + cnt * 8 <= buf.length) {
          const sets = Array.from({ length: cnt }, (_, i) => buf.readInt32LE(q + i * 8));
          if (flag === 0x07 && cnt && sets.every(s => s === 16)) out.add(norm(dec.decode(buf.subarray(o + 5, o + 5 + len))));
          o = q + cnt * 8; continue;
        }
      }
    }
    o++;
  }
  return out;
}

const split = l => { const o = []; let c = '', q = false; for (const ch of l) { if (ch === '"') q = !q; else if (ch === ',' && !q) { o.push(c); c = ''; } else c += ch; } o.push(c); return o; };
const read = f => { const [h, ...l] = fs.readFileSync(path.join(src, f), 'utf8').trim().split(/\r?\n/).map(split); return l.map(r => Object.fromEntries(h.map((k, i) => [k, r[i]]))); };

(async () => {
  const list = listNames(namesFile);
  const fixesFile = path.join(__dirname, 'data', 'fixes.json'), fixesText = fs.readFileSync(fixesFile, 'utf8'), named = new Set(JSON.parse(fixesText).named || []);
  const found = read('players.csv').filter(p => { const k = norm(p.last_name || ''); return list.has(k) && !COMMON.has(k) && !named.has(+p.player_id); });
  if (!found.length) { console.log(`spawns: no new spawns from the list (${named.size} named)`); return; }

  // Each one's first season in organized ball, from the career files.
  const want = new Set(found.map(p => p.player_id)), first = {};
  for (const f of ['players_career_batting_stats.csv', 'players_career_pitching_stats.csv']) {
    if (!fs.existsSync(path.join(src, f))) continue;
    let h;
    for await (const l of readline.createInterface({ input: fs.createReadStream(path.join(src, f)) })) {
      const c = l.split(','); if (!h) { h = c; continue; }
      if (!want.has(c[0]) || c[6] !== '1' || c[2] === '0') continue;
      const y = +c[1], lv = +c[5]; if (lv < 1 || lv > 4) continue;
      const cur = first[c[0]]; if (!cur || y < cur.y || (y === cur.y && lv > cur.lv)) first[c[0]] = { y, lv, t: c[2] };
    }
  }
  const teams = Object.fromEntries(read('teams.csv').map(t => [t.team_id, `${t.name} ${t.nickname}`])), LV = { 2: 'AAA', 3: 'AA', 4: 'A' };
  const year = Math.max(...Object.values(first).map(f => f.y), 0) || +(/dump_(\d{4})/.exec(args.join(' ')) || [])[1] || new Date().getFullYear();
  const lines = found.map(p => {
    const f = first[p.player_id], full = `${p.first_name} ${p.last_name}`.trim(), ret = p.retired === '1';
    const at = f ? `${f.y} (${full}, ${teams[f.t] || '?'}${f.lv > 1 ? ` (${LV[f.lv]})` : ''}${ret ? ', retired' : ''})` : `${Math.min(+p.draft_year || year, year)} (${full}, ${ret ? 'retired' : 'unsigned'})`;
    return { id: +p.player_id, last: p.last_name, at };
  }).sort((a, b) => a.at.localeCompare(b.at));
  const report = lines.map(l => `${l.id}\t${l.last}\t${l.at}`).join('\n') + '\n';
  const dir = path.join(__dirname, 'autopilot', 'local'); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, `spawns-${year}.txt`), report);
  console.log(`spawns: ${lines.length} new from the list (listed in autopilot/local/spawns-${year}.txt):\n` + lines.map(l => '  ' + l.at).join('\n'));

  if (!args.includes('--write')) { console.log('spawns: run again with --write to add them to fixes.json'); return; }
  const all = [...new Set([...named, ...lines.map(l => l.id)])].sort((a, b) => a - b);
  fs.writeFileSync(fixesFile, fixesText.replace(/"named": \[[^\]]*\]/, `"named": [\n${all.map(x => '    ' + x).join(',\n')}\n  ]`));
  const S = require('./sbl-data'), D = S.load(); let patched = 0;
  for (const l of lines) { const p = D.players[l.id]; if (p && !p.ootp) { p.ootp = p.n; p.n = l.last; patched++; } }
  if (patched) S.save(D);
  console.log(`spawns: ${lines.length} ids added to fixes.json named; ${patched} renamed in data/sbl.json, the rest get pages at the next import`);
})();
