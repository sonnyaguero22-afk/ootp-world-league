// Halls of Fame, worked out from the numbers (no hand-picks), shared by build.js (the site) and offseason.js
// (the ballpark lore in the offseason lists).
// League: OOTP's own Hall of Fame (players.csv hall_of_fame and inducted), each inductee's primary club the one
// he gave the most WAR. Clubs: like a real club's own hall, for its greats: 4+ SBL seasons with the club and
// 20+ WAR there, or 12+ with an MVP or Cy Young won there, or a league Hall of Famer's primary club. A player
// goes in three seasons after his last, or when the league inducts him if that comes first; a hall shows only
// classes the league has reached.
// Statues: the club's greatest member (by club WAR) and anyone with 70+ WAR for the club, at the main gate of its
// park (35 until December 2026, when the old clubs had about 23 statues each; now about five); when the club opens a new park, the plaques and statues move with it (the site's ballpark pages and the
// offseason lists tell that story).
const CLUB_WAR = 20, AWARD_WAR = 12, MIN_SEASONS = 4, WAIT = 3, STATUE_WAR = 70;

module.exports = function hof(D) {
  const last = Math.max(...Object.keys(D.seasons).map(Number));
  // Per player, per club: SBL regular seasons, games and WAR.
  const club = {};
  for (const [src, g, w] of [['bat', 4, 19], ['pit', 4, 18]]) {
    for (const [id, rows] of Object.entries(D[src] || {})) for (const r of rows) {
      if (r[2] !== 1 || r[3]) continue;
      const c = ((club[id] ||= {})[r[1]] ||= { ys: new Set(), g: 0, war: 0 });
      c.ys.add(r[0]); c.g += r[g]; c.war += r[w];
    }
  }
  const won = {}; for (const a of D.awards) if (['mvp', 'cy'].includes(a[3]) && a[4] === 1) (won[a[0]] ||= []).push(a);
  const primary = id => Object.entries(club[id] || {}).sort((a, b) => b[1].war - a[1].war)[0]?.[0];
  const span = c => { const ys = [...c.ys].sort((a, b) => a - b); return [ys[0], ys[ys.length - 1]]; };

  const league = Object.entries(D.players).filter(([, p]) => p.hof && p.hofY)
    .map(([id, p]) => ({ p: +id, y: p.hofY, team: +primary(id) || 0 }))
    .sort((a, b) => a.y - b.y || b.p - a.p);

  const teams = {};
  for (const [id, cs] of Object.entries(club)) {
    const p = D.players[id]; if (!p || !p.ret) continue;
    const lastY = Math.max(...Object.values(cs).flatMap(c => [...c.ys])), top = primary(id);
    for (const [t, c] of Object.entries(cs)) {
      if (!D.teams[t] || c.ys.size < MIN_SEASONS) continue;
      const aw = (won[id] || []).filter(a => a[6] === +t);
      const why = c.war >= CLUB_WAR ? 'war' : aw.length && c.war >= AWARD_WAR ? 'award' : p.hof && t === top ? 'hof' : '';
      if (!why) continue;
      const y = Math.min(lastY + WAIT, p.hof && p.hofY ? p.hofY : Infinity);
      if (y > last) continue;
      const [from, to] = span(c);
      (teams[t] ||= []).push({ p: +id, y, why, war: Math.round(c.war * 10) / 10, g: c.g, from, to, seasons: c.ys.size });
    }
  }
  Object.values(teams).forEach(l => {
    const best = l.reduce((m, e) => e.war > m.war ? e : m, l[0]);
    l.forEach(e => { if (e === best || e.war >= STATUE_WAR) e.statue = 1; });
    l.sort((a, b) => a.y - b.y || b.war - a.war);
  });
  return { league, teams, rule: { CLUB_WAR, AWARD_WAR, MIN_SEASONS, WAIT, STATUE_WAR } };
};
