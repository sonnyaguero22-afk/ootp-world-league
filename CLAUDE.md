# Strawhat Baseball League encyclopedia

A wiki-style history site for Sonny's Out of the Park Baseball 27 save, the Strawhat Baseball League (SBL): 100 teams from 1871 (Americas and World sub-leagues, 20 divisions of 5), each with AAA, AA and A farm teams (OOTP leagues 200 to 203). No One Piece theme here, unlike Sonny's BFL site. No AI-written stories; every page is written from the numbers.

## How it runs

- OOTP writes a yearly CSV dump on December 31 to `saved_games/Strawhat Baseball League.lg/dump/dump_<year>_yearly/csv`. Sonny zips it and either sends it in a session or publishes it as a GitHub release asset (`.github/workflows/import.yml` downloads, imports, commits `data/` and deploys).
- `node import.js <csv folder>` writes `data/sbl.json` (rebuilt from each dump, which holds every season) and `data/playoffs/<year>.json` (OOTP keeps only the latest bracket, so each is saved once and kept). Raw CSVs are never committed.
- `data/fixes.json` corrects names entered wrong before Sonny fixed them in OOTP (applied to every season).
- `node build.js` builds `public/` (`site/index.html`, `data.js`, logos); `.github/workflows/deploy.yml` deploys it to GitHub Pages on every push to `main`.
- Logos: `node logos/make.js [file ...]` draws `logos/svg/*.svg` and renders `logos/png/*.png` (500px, transparent) with Playwright, named with OOTP's logo file names so they drop into the save's logo folder. Style by region: football-club crests and roundels in Europe, and so on. Team logos OOTP already has for real clubs are kept.

## Data notes

- Award ids in `players_awards`: 4 Cy Young, 5 MVP, 6 Rookie (top 3 each), 7 Great Glove, 11 Silver Slugger, 13 Reliever of the Year, 14 All-Star.
- Stat splits: 1 regular season, 21 postseason. Levels: 1 SBL, 2 AAA, 3 AA, 4 A.
- `games.csv` only holds the current season, so per-game history isn't kept.

## Logos so far and next steps (December 2026)

- Drawn (13): Iberia (Porto, Lisbon, Madrid, Barcelona, Sevilla) and Atlantic Europe (London, Manchester, Dublin, Paris, Amsterdam) as football-club crests; Raleigh, Austin, Indianapolis in the classic American style. Sonny approved the clean, centered look: one symbol, the club's colors, its name, 1871. No real club crests (Amsterdam uses the city's arms, not Ajax's badge).
- Regional styles: Europe club crests; US and Canada American baseball marks (script wordmarks with tails, arched names, one mascot); Latin America bold roundels and badges with Spanish lettering; Japan, Korea and Taiwan clean emblems; Middle East, Africa, Oceania modern badges with a local symbol.
- Next: Central Europe, Mediterranean, then the Americas, Asia, Arabia, Africa, Oceania. Skipping MLB clubs, assumed to have OOTP's real logos; the CSV only names each logo file, not whether OOTP has it, so ask Sonny (a screenshot of OOTP's team list shows which have logos).
- The site puts a gold star over a team's crest per championship (all teams, site only, never in the PNGs).
- Ideas Sonny liked, not built yet: derby pages (Madrid vs Barcelona, Porto vs Lisbon, Seoul vs Busan...), an Honours section on team pages, custom players he creates in OOTP with family lines (a family file, family trees, a Best Bloodline ranking by combined WAR) and Players to Watch, a world-history timeline beside each season (written once, no API), storylines from the numbers (streaks, dynasties, droughts, award races, hometown heroes).
- Sonny's OOTP setup advice given: widen Default Player Origin and Amateur Draft Pool Origin beyond MLB's pool (so Pyongyang gets more than Americans), turn on international amateur FAs and scouting discoveries; season length is fixed at 45 games until he raises games per team in League Settings.
