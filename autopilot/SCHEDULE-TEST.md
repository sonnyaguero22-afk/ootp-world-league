# Custom schedule test (status: PENDING, season 1900)

Sonny approved this on 2026-12-18. Third try.
- 1898 FAILED: OOTP imports only in preseason (from January 20), and the file's interleague flag must match the
  league's (ON for the SBL).
- 1899 FAILED at the check: the import worked ("Schedule successfully imported"), but the clubs were numbered by team
  id. OOTP numbers them alphabetically by name inside each division (1 Boston, 2 Montreal, 3 New York, 4 Philadelphia,
  5 Toronto, 6 Chicago, 7 Cleveland, 8 Detroit, 9 Milwaukee, 10 Pittsburgh, 11 Indianapolis...). schedule.js now does
  the same. OOTP's own 1899 export is kept as schedules/ootp_1899_export.lsdl.

Goal: replace OOTP's own 1900 schedule (about 7% division games) with `schedules/sbl_1900_84g.lsdl` (84 games, about
64% in the division), checked on a copy first. Change nothing else in OOTP.

Path in OOTP: SBL > League Settings > Functions > EDIT LEAGUE SCHEDULE > Actions > Import from file.

1. At the 1900-01-15 clean point (1900 offseason saved), quit OOTP and copy the save folder
   `Strawhat Baseball League.lg` to `SBL Schedule Test.lg` in the same saved_games folder.
2. Load SBL Schedule Test, auto-play to January 20, 1900 (preseason), and import `schedules/sbl_1900_84g.lsdl`.
   If OOTP refuses, write its exact message in the log, mark FAILED, and go on with step 5.
3. Check opening day, March 26 1900: at least 10 of OOTP's games must match the list below exactly (same clubs, same
   home side), and one club's schedule must show 84 games. If not, write what OOTP shows in the log, mark FAILED, and
   do not touch the real save.
4. If it matches: load the real save, back it up first (AUTOPILOT.md backup rule), auto-play to January 20, 1900,
   import the same file, check opening day again, and save. Mark DONE.
5. Delete `SBL Schedule Test.lg`, load the real save if it is not loaded, and carry on with the 1900 season.

## Opening day in the file (away at home)

- Philadelphia Phillies at Boston Red Sox
- Dallas Rangers at Montreal Expos
- Cleveland Guardians at Milwaukee Brewers
- Detroit Tigers at Pittsburgh Pirates
- Mexico City Diablos Rojos at Kansas City Royals
- São Paulo Jaguares at Minnesota Twins
- St. Louis Cardinals at Omaha Storm Chasers
- Washington Nationals at Charlotte Knights
- Baltimore Orioles at Richmond Flying Squirrels
- Nashville Sounds at Atlanta Braves
- Toronto Blue Jays at Miami Marlins
- New Orleans Pelicans at Tampa Bay Rays
- Oklahoma City Comets at Austin Bats
- Chicago White Sox at Houston Astros
- Raleigh Oaks at Los Angeles Dodgers
- San Francisco Giants at Seattle Mariners
- San Diego Padres at Vancouver Canadians
- San Antonio Missions at Guadalajara Mariachis
- Monterrey Sultanes at Hermosillo Naranjeros
- Indianapolis Racers at Havana Industriales
- Buenos Aires Gauchos at Managua Volcanes
- Santo Domingo Tigres at Panama City Canaleros
- New York Yankees at San Juan Senadores
- Torreón Algodoneros at Barranquilla Caimanes
- Maracaibo Águilas at Caracas Leones
- Shanghai Dragons at Barcelona Blaugrana
- Sevilla Naranjas at Madrid Blancos
- Lisbon Caravels at Porto Dragões
- Pyongyang Supreme Leaders at Dublin Shamrocks
- Paris Musketeers at Manchester Bees
- Berlin Bears at Munich Monks
- Prague Golems at Vienna Emperors
- Taipei Brothers at Zurich Gnomes
- Naples Vesuvians at Athens Olympians
- Jakarta Komodos at Marseille Corsairs
- Rome Gladiators at Milan Vipers
- Fukuoka Hawks at Sapporo Fighters
- Yokohama BayStars at Tokyo Swallows
- Busan Seagulls at Seoul Heroes
- Osaka Buffaloes at Bangkok Elephants
- Mumbai Monsoon at Manila Typhoons
- Amsterdam Ajax at Singapore Merlions
- Perth Heat at Cape Town Penguins
- Accra Black Stars at Johannesburg Goldminers
- London Monarchs at Nairobi Runners
- Lagos Lions at Abu Dhabi Oryx
- Cairo Pharaohs at Dubai Falcons
- Doha Pearls at Riyadh Stallions
- Auckland Tuatara at Brisbane Bandits
- Sydney Blue Sox at Melbourne Aces
