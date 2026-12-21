// World Series totals for the #ws page (build.js): every final's box scores in data/games/<year>.json, summed per
// player, and the single-game marks. The final is the last round of each year's bracket (data/playoffs).
// Returns {
//   bat: { player: [series, G, AB, R, H, 2B, 3B, HR, RBI, BB, SO, SB] },
//   pit: { player: [series, G, outs, H, R, ER, BB, SO, HR, W, L, SV] },
//   games: [[year, game no., away, home, away runs, home runs, innings, attendance]],
//   bBest: [[year, game no., player, team, AB, H, HR, RBI, R]] (the best few per measure),
//   pBest: [[year, game no., player, team, outs, H, ER, SO, BB]],
// }
const fs = require('fs'), path = require('path');
module.exports = function wsStats(root, playoffs) {
  const bat = {}, pit = {}, games = [], bLines = [], pLines = [];
  for (const [y, p] of Object.entries(playoffs || {})) {
    const f = path.join(root, 'data', 'games', y + '.json'); if (!fs.existsSync(f)) continue;
    const last = Math.max(...p.series.map(s => s.round)), fin = p.series.find(s => s.round === last && s.t0 && s.t1); if (!fin) continue;
    const G = JSON.parse(fs.readFileSync(f, 'utf8'));
    const gs = (G.post || []).filter(g => (g.away === fin.t0 && g.home === fin.t1) || (g.away === fin.t1 && g.home === fin.t0)).sort((a, b) => a.date.localeCompare(b.date) || a.id - b.id);
    const seenB = new Set(), seenP = new Set();
    gs.forEach((g, i) => {
      const no = g.no || i + 1;
      games.push([+y, no, g.away, g.home, g.ra, g.rh, g.inn || 9, g.att || 0]);
      for (const [t, rows] of Object.entries(g.bat || {})) for (const b of rows) {
        const x = bat[b[0]] = bat[b[0]] || [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
        if (!seenB.has(b[0])) { seenB.add(b[0]); x[0]++; }
        x[1]++; x[2] += b[2]; x[3] += b[3]; x[4] += b[4]; x[5] += b[6]; x[6] += b[7]; x[7] += b[8]; x[8] += b[5]; x[9] += b[9]; x[10] += b[10]; x[11] += b[11];
        bLines.push([+y, no, b[0], +t, b[2], b[4], b[8], b[5], b[3]]);
      }
      for (const [t, rows] of Object.entries(g.pit || {})) for (const q of rows) {
        const x = pit[q[0]] = pit[q[0]] || [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
        if (!seenP.has(q[0])) { seenP.add(q[0]); x[0]++; }
        x[1]++; x[2] += q[1]; x[3] += q[2]; x[4] += q[3]; x[5] += q[4]; x[6] += q[5]; x[7] += q[6]; x[8] += q[7];
        if (q[8] === 'W') x[9]++; else if (q[8] === 'L') x[10]++; else if (q[8] === 'S') x[11]++;
        pLines.push([+y, no, q[0], +t, q[1], q[2], q[4], q[6], q[5]]);
      }
    });
  }
  // Keep only lines that could make a top-ten list, to keep the page's data small.
  const top = (arr, f) => arr.slice().sort((a, b) => f(b) - f(a)).slice(0, 15);
  const bBest = [...new Set([...top(bLines, l => l[5]), ...top(bLines, l => l[6]), ...top(bLines, l => l[7]), ...top(bLines, l => l[8])])];
  const pBest = [...new Set([...top(pLines, l => l[7]), ...top(pLines, l => l[4])])];
  return { bat, pit, games, bBest, pBest };
};
