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

## Notable names (private)

- Sonny keeps a private Google Sheet, "Names to have in the ootp league (1,000+)", in his Drive: about 1,160 names in sections (friends and family, presidents, politicians, dictators, historical figures, business, sports by kind, BFL stars, actors, directors, musicians, comedians and internet). Never commit these names or notes (the repo and site are public); a name reaches the site only once its player exists in OOTP.
- They have no teams and no set years. With each new season's dump, read the sheet, roll for every name not yet spawned (about a 1 in 150 chance each, so five to ten a season), and tell Sonny who spawned so he can create them in OOTP: young, with high potential, star ratings for legends of their own field and solid big-league ratings for the rest, so they stick on a roster. Also check the dump for listed names that already exist as players.
- Record spawns in the sheet's Spawned column. The Drive connector can't edit a sheet's cells, so this means uploading a new copy and trashing the old one. Show Sonny what changed before trashing a copy.
