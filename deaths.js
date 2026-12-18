// Death dates for players, so the encyclopedia ages like a real one (Sonny: someone born in 1850 shouldn't
// still be alive in 1990). OOTP itself never kills anyone, so these are site-only and drawn, not taken from the game.
// Each player's lifespan is drawn from a Gompertz-Makeham mortality curve for men of his birth year (born in the
// 1850s, about 68 on average for a man alive at 35; later generations live longer, more slowly after 1900), with
// a draw seeded by his id, so a date never changes between builds. He lives past his last season and his last
// season managing or coaching (D.seasons, D.mgrFarm, D.staff), and nobody dies while he plays or while OOTP
// employs him as a coach. A death shows only once the league's calendar has reached it (the end of the latest season).
// Returns { died: { player id: 'Y-M-D' } }.
const A = 0.006, B = 1.2e-4, C = 0.085, K = 0.016, MAX_AGE = 108;
const eff = b => b <= 1900 ? b - 1850 : 50 + (b - 1900) * 0.3;
const surv = (x, b) => { const e = eff(b); return Math.exp(-A * Math.exp(-0.02 * e) * x - B * Math.exp(-K * e) / C * (Math.exp(C * x) - 1)); };
// A uniform draw in (0, 1) from the player's id (mulberry32).
const uniform = id => { let t = (+id * 2654435761 + 0x6d2b79f5) >>> 0; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return (((t ^ t >>> 14) >>> 0) + 0.5) / 4294967296; };

module.exports = function deaths(D) {
  const last = Math.max(...Object.keys(D.seasons).map(Number)), end = Date.UTC(last, 11, 31);
  // The last season each coach managed in the league.
  const managed = {}; Object.entries(D.seasons).forEach(([y, s]) => Object.values(s.teams).forEach(t => { if (t.mgr) managed[t.mgr] = Math.max(managed[t.mgr] || 0, +y); }));
  // The last season each coach held any job (data/staff, loaded by build.js as D.staff).
  const jobs = {}; Object.entries(D.staff || {}).forEach(([y, rows]) => rows.forEach(r => { jobs[r[0]] = Math.max(jobs[r[0]] || 0, +y); }));
  const died = {};
  for (const [id, p] of Object.entries(D.players)) {
    if (!p.ret || p.job || !p.born) continue;
    const [by, bm, bd] = p.born.split('-').map(Number), born = Date.UTC(by, bm - 1, bd);
    if (!by) continue;
    // Alive through the end of his last season anywhere (stats or salary) and his last season on a staff.
    const years = [...(D.bat[id] || []), ...(D.pit[id] || []), ...(D.salary?.[id] || [])].map(r => r[0]);
    if (p.coach && managed[p.coach]) years.push(managed[p.coach]);
    if (p.coach) { (D.mgrFarm?.[p.coach] || []).forEach(r => years.push(r[0])); if (jobs[p.coach]) years.push(jobs[p.coach]); }
    const lastY = Math.max(by + 18, ...years);
    const x0 = (Date.UTC(lastY, 11, 31) - born) / 31556952000;
    const target = surv(x0, by) * uniform(id);
    let lo = x0, hi = MAX_AGE;
    if (surv(hi, by) > target) lo = hi; else for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (surv(m, by) > target) lo = m; else hi = m; }
    const at = born + lo * 31556952000;
    if (at > end) continue;
    const d = new Date(at);
    died[id] = `${d.getUTCFullYear()}-${d.getUTCMonth() + 1}-${d.getUTCDate()}`;
  }
  return { died };
};
