// The era check: does the SBL still play like real baseball did in the same year? OOTP has followed MLB's
// league totals year by year since 1871 (1884's strikeouts, 1894's hitting boom), so it should move into the
// live-ball era and on by itself. Sonny (December 2026): leave it alone while it tracks, and only change the
// modifiers if it drifts. A change is suggested only when both of the last two seasons miss MLB by more than
// DRIFT in the same direction, as the ratio to multiply OOTP's modifier by (rounded, capped to one step).
const fs = require('fs');
const path = require('path');
const DRIFT = 0.2, STEP = [0.8, 1.25];

module.exports = function era(sbl) {
  const mlb = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'mlb.json'), 'utf8')).years;
  const k = {};
  for (const rows of Object.values(sbl.bat)) for (const r of rows) if (r[2] === 1 && !r[3]) k[r[0]] = (k[r[0]] || 0) + r[16];
  const years = Object.keys(sbl.seasons).map(Number).sort((a, b) => a - b);
  const rate = y => { const t = sbl.seasons[y].totals; return { hr: t.hr / t.g, k: (k[y] || 0) / t.g }; };
  const last2 = years.slice(-2).filter(y => mlb[y]);
  if (last2.length < 2) return { status: 'no MLB numbers for these years: extend data/mlb.json' };
  const check = (stat, i) => {
    const pairs = last2.map(y => [rate(y)[stat], mlb[y][i]]);
    const off = pairs.map(([s, m]) => s / m - 1);
    const drift = off.every(o => o > DRIFT) || off.every(o => o < -DRIFT);
    const avg = pairs.reduce((a, [s, m]) => a + m / s, 0) / pairs.length;
    const mod = Math.min(STEP[1], Math.max(STEP[0], Math.round(avg * 20) / 20));
    return { sbl: +(pairs[1][0]).toFixed(2), mlb: pairs[1][1], ...drift ? { multiplyModifierBy: mod } : {} };
  };
  const hr = check('hr', 0), so = check('k', 1);
  const change = hr.multiplyModifierBy || so.multiplyModifierBy;
  return { years: last2, status: change ? 'drifting: change the modifiers listed' : 'tracking MLB: change nothing', hr, k: so };
};

if (require.main === module) {
  const sbl = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'sbl.json'), 'utf8'));
  console.log(JSON.stringify(module.exports(sbl), null, 1));
}
