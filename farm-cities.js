// Places each SBL farm club for the map page (import.js). OOTP leaves many farm clubs with no city, or a wrong one
// (Houston's Victoria Rosebuds in Kabul), so the club's town is looked up by name in OOTP's city list and the match
// nearest its parent club wins; OOTP's own city is kept when nothing matches and it is near the parent.
// data/fixes.json farmPlaces places, by full name, the few towns the list lacks.
// Returns { farm team id: city id, or [latitude, longitude] from farmPlaces }.
const norm = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const km = (a, b) => {
  const r = Math.PI / 180, dl = (b[0] - a[0]) * r, dn = (b[1] - a[1]) * r;
  const h = Math.sin(dl / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dn / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
};
module.exports = function farmCities(teams, byId, cityRows, places = {}) {
  const ll = {}, byName = {};
  cityRows.forEach(c => {
    if (c.latitude === '' || c.longitude === '') return;
    ll[c.city_id] = [+c.latitude, +c.longitude];
    (byName[norm(c.name)] = byName[norm(c.name)] || []).push(c.city_id);
  });
  const out = {};
  for (const t of Object.values(teams)) {
    const home = ll[t.cityId]; if (!home) continue;
    for (const f of t.farm) {
      const row = byId[f.id]; if (!row) continue;
      if (places[row.name + ' ' + row.nickname]) { out[f.id] = places[row.name + ' ' + row.nickname]; continue; }
      const near = (byName[norm(row.name)] || []).map(id => [id, km(home, ll[id])]).sort((a, b) => a[1] - b[1])[0];
      const own = ll[row.city_id] ? km(home, ll[row.city_id]) : Infinity;
      if (near && near[1] < 1500) out[f.id] = +near[0];
      else if (own < 2500) out[f.id] = +row.city_id;
      else if (near && near[1] < 4000) out[f.id] = +near[0];
    }
  }
  return out;
};
