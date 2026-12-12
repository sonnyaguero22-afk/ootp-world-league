// Builds public/ (the site) from data/: the page, data.js and the logos.
const fs = require('fs');
const path = require('path');

const ROOT = __dirname, PUB = path.join(ROOT, 'public');
const D = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'sbl.json'), 'utf8'));

// Brackets saved one season at a time.
D.playoffs = {};
const poDir = path.join(ROOT, 'data', 'playoffs');
if (fs.existsSync(poDir)) fs.readdirSync(poDir).filter(f => f.endsWith('.json')).forEach(f => {
  const p = JSON.parse(fs.readFileSync(path.join(poDir, f), 'utf8'));
  D.playoffs[p.year] = p;
});

// Logos: logos/png/<OOTP logo file name>, so the same files drop straight into OOTP.
fs.rmSync(PUB, { recursive: true, force: true });
fs.mkdirSync(path.join(PUB, 'logos'), { recursive: true });
const logoDir = path.join(ROOT, 'logos', 'png');
D.logos = fs.existsSync(logoDir) ? fs.readdirSync(logoDir).filter(f => f.endsWith('.png')) : [];
D.logos.forEach(f => fs.copyFileSync(path.join(logoDir, f), path.join(PUB, 'logos', f)));

// Colors the custom logos were drawn in, which the site prefers over OOTP's for those teams.
const lc = path.join(ROOT, 'logos', 'colors.json');
D.logoColors = fs.existsSync(lc) ? JSON.parse(fs.readFileSync(lc, 'utf8')) : {};
// What each custom logo shows and why it fits its city.
const la = path.join(ROOT, 'logos', 'about.json');
D.logoAbout = fs.existsSync(la) ? JSON.parse(fs.readFileSync(la, 'utf8')) : {};
D.built = new Date().toISOString();
fs.writeFileSync(path.join(PUB, 'data.js'), 'window.D=' + JSON.stringify(D) + ';\n');
fs.copyFileSync(path.join(ROOT, 'site', 'index.html'), path.join(PUB, 'index.html'));
console.log(`built: ${Object.keys(D.seasons).length} seasons, ${Object.keys(D.players).length} players, ${D.logos.length} logos`);
