# Strawhat Baseball League encyclopedia

A wiki-style history site for Sonny's Out of the Park Baseball 27 save, the Strawhat Baseball League (SBL): 100 teams from 1871 (Americas and World sub-leagues, 20 divisions of 5), each with AAA, AA and A farm teams (OOTP leagues 200 to 203). No One Piece theme here, unlike Sonny's BFL site. No AI-written stories; every page is written from the numbers.

## How it runs

- OOTP writes a yearly CSV dump on December 31 to `saved_games/Strawhat Baseball League.lg/dump/dump_<year>_yearly/csv`. Sonny zips it and either sends it in a session or publishes it as a GitHub release asset (`.github/workflows/import.yml` downloads, imports, commits `data/` and deploys).
- `node import.js <csv folder>` writes `data/sbl.json` (rebuilt from each dump, which holds every season) and `data/playoffs/<year>.json` (OOTP keeps only the latest bracket, so each is saved once and kept). Raw CSVs are never committed.
- `data/games/<year>.json` (written by `games.js`, which `import.js` calls): every SBL regular-season result `[game id, MM-DD, away, home, away runs, home runs, innings]` and a box score for each postseason game (line score; batting `[player, pos, AB, R, H, RBI, 2B, 3B, HR, BB, SO, SB]`; pitching `[player, outs, H, R, ER, BB, SO, HR, decision]` from the postseason split 21). In `games.csv` side 0 is the visitor and side 1 the home team. Saved once per season and kept; 1873 on (backfilled from the release zips), 1871-72 only if Sonny sends those dumps. `build.js` copies them to `public/games/` for the pages to fetch, and sums head-to-head records into `D.h2h`.
- Pages: season (`#season-Y`, with postseason box scores), team (`#team-ID`), team season (`#team-ID-Y`: standings, splits, game log, roster stats, postseason games), rivalries (`#rivalries`, `#rivalry-A-B` with A < B; the named list is `RIVALRIES` in `site/index.html`), player, awards, records, logos.
- `data/fixes.json` corrects names entered wrong before Sonny fixed them in OOTP (applied to every season).
- `node build.js` builds `public/` (`site/index.html`, `data.js`, logos); `.github/workflows/deploy.yml` deploys it to GitHub Pages on every push to `main`.
- Logos: `node logos/make.js [file ...]` draws `logos/svg/*.svg` and renders `logos/png/*.png` (500px, transparent) with Playwright, named with OOTP's logo file names so they drop into the save's logo folder. Team logos OOTP already has for real clubs are kept. Every logo is built on a symbol of its own city (its arms, history, or what it is known for), and carries an `about` note that the team page and the Logos page print.
- Logo style follows the region and its culture:
  - Europe: football-club crests and roundels, as if the baseball club shared the city's football club.
  - United States: classic American baseball marks (script wordmark with a tail, arched name, one mascot or symbol), no crests.
  - Africa: a ring patterned after the city's own craft (kente for Accra, adire for Lagos, Maasai beadwork for Nairobi, Ndebele painting for South Africa), the name on a ribbon.
  - Arabia and Egypt: round Gulf-club badges, the name in Arabic over the top and English along the bottom, the emblem in an eight-pointed star on a lattice ring.
  - Southeast and South Asia: each badge takes its shape from local craft, with local script where the fonts allow (Thai uses Loma, Devanagari FreeSans): a Peranakan tile for Singapore, an Indian cricket-club shield for Mumbai, the wayang gunungan with kawung batik for Jakarta, a temple gable with chofa finials for Bangkok, the eight-rayed Philippine sun for Manila.
  - East Asia: KBO and CPBL-style marks, a mascot over a baseball with a bold English wordmark and the city's name in local script (WenQuanYi Zen Hei for Hangul and Chinese): Busan's seagull, Shanghai's dragon, Pyongyang's Chollima.
  - Latin America: bold winter-league badges with Spanish or Portuguese lettering. From Mexico on they use `latBadge(..., shape)`: the nickname on a slanted banner across the art, in a round, shield, crown, diamond, gear or frameless ('free') shape (Buenos Aires and São Paulo are earlier plain roundels).
  - Japan: NPB-style marks, a clean emblem over a script English wordmark with the city in kanji (Yokohama's star over the bay, Tokyo's swallow). Taiwan: a CPBL-style mark with a bold wordmark and the city in Chinese (Taipei 101 between crossed bats).
  - Oceania: modern badges on a local motif: the Southern Cross for Australia (Melbourne's ace of spades), a ring of Māori koru for New Zealand (Auckland's tuatara).
  - Vary the frame between teams in the same division (Sonny noticed when all of Mexico shared one); a region shares a style, not a template.
  - Vary the lettering too: `latBadge`'s last argument picks the nickname treatment (slant, plate, ribbon, arch, swoosh), and wordmarks sit level by default. Sonny found too many left-to-right slanted banners and tilted wordmarks; only Torreón, Santo Domingo and Raleigh keep a slant.
  - Keep every name and script inside its frame: check each render for text running into edges.

## Data notes

- Award ids in `players_awards`: 4 Cy Young, 5 MVP, 6 Rookie (top 3 each), 7 Great Glove, 11 Silver Slugger, 13 Reliever of the Year, 14 All-Star.
- Stat splits: 1 regular season, 21 postseason. Levels: 1 SBL, 2 AAA, 3 AA, 4 A.
- `games.csv` only holds the current season, so per-game history isn't kept.

## Logos so far and next steps (December 2026)

- All 100 drawn (December 2026), each in its regional style (see the rules above), never a real club's logo or monogram. Sonny approved the clean, centered look: one symbol, the club's colors, its name, 1871. The US clubs use varied American layouts (block wordmarks, pennants, patches, flags, home plate, bottle cap, arch, ticket stub, cameo, lake oval, postage stamp, chess piece, rope ring, guitar, ironwork, Art Deco sunburst, cigar-box label, phoenix, comet, mission patch, Alamo facade, porthole, luggage label, theater marquee, mission bell, cable car). Every logo goes into the save as well, replacing OOTP's real ones, so the game and the site match. Later: custom division and league logos, and logos for expansion teams.
- Expansion plan (for later; Sonny adds teams in OOTP's offseason with Commissioner Mode, optionally with an expansion draft; draw each new club's logo in its regional style and add it to the site). One new club per division per wave keeps the 20 divisions (100, then 120, then 140 teams):
  - 1901, the New Century wave (the year the American League was founded): Brooklyn (Northeast), Cincinnati (Great Lakes), Denver (Heartland), Newark (Mid-Atlantic), Memphis (Southeast), Fort Worth (Texas, a rival for Dallas), Portland (Pacific), Puebla (Mexico), Matanzas (Caribbean), Rio de Janeiro (South America), Valencia (Iberia), Glasgow (Atlantic Europe), Hamburg (Central Europe), Constantinople (Mediterranean), Kobe (Japan), Hong Kong (East Asia), Calcutta (Southeast Asia), Dakar (Africa), Alexandria (Arabia), Adelaide (Oceania).
  - 1920s, the Second Clubs wave (crosstown derbies, as when Chicago, New York, Boston and Philadelphia had two or three clubs): Chicago North Side, Manhattan, Hollywood, Boston, Mexico City, Havana's Almendares (the Habana-Almendares rivalry dates from 1878), Buenos Aires (Boca-River style), London, Paris, Rome, Tokyo, Osaka, Shanghai, Mumbai, Johannesburg, Sydney, and so on: one per division. These feed the derby pages.
  - Later, as in real baseball: a 1960s wave (Sun Belt and Pacific growth) and a 1990s wave (new markets, such as Lagos, Jakarta, Riyadh).
- The site puts a gold star over a team's crest per championship (all teams, site only, never in the PNGs).
- Ideas Sonny liked, not built yet: derby pages (Madrid vs Barcelona, Porto vs Lisbon, Seoul vs Busan...), an Honours section on team pages, family lines for players (a family file, family trees, a Best Bloodline ranking by combined WAR) and Players to Watch, a world-history timeline beside each season (written once, no API), storylines from the numbers (streaks, dynasties, droughts, award races, hometown heroes).
- Sonny's OOTP setup: player origins and the amateur draft pool are set to a world mix (US 25, Canada 5, Latin America 20, East Asia 17, Europe 18, South and Southeast Asia 5, Africa 4, Middle East 3, Oceania 3). Seasons were 45 games through 1872; suggested growing them the way real baseball did (about 60 in the 1870s, up to 154 and then 162).

## Notable names (private)

- Sonny keeps a private Google Sheet, "Names to have in the ootp league (1,000+)", in his Drive: about 1,160 names in sections (friends and family, presidents, politicians, dictators, historical figures, business, sports by kind, BFL stars, actors, directors, musicians, comedians and internet). Never commit these names or notes (the repo and site are public); a name reaches the site only once its player exists in OOTP.
- They spawn inside OOTP on their own: the save's `names.dat` and `world.dat` are modded so the Scottish ethnicity (name set 16) holds only these full names (as last names, with one empty first name, so they never mix), and the United States draws it at weight 65 of about 3,300 (about 8 a season). Don't re-import OOTP's name database, which would undo this. `names.dat` records: flag byte (0x27 first, 0x07 last, 0x0f nickname), int32 length, cp1252 text, int32 0, int32 id, int32 count, then (set, weight) int32 pairs; the header's int32 at 0x73 is the record count. In `world.dat` the ethnicity table holds (id, name, first-name count, last-name count), and each nation lists (ethnicity, weight) uint16 pairs after its population.
- With each dump, check the players for listed names and tell Sonny who appeared, and where.
- Record spawns in the sheet's Spawned column. The Drive connector can't edit a sheet's cells, so this means uploading a new copy and trashing the old one. Show Sonny what changed before trashing a copy.
