# Custom schedule test (status: PENDING, season 1899)

Sonny approved this on 2026-12-18. Tried for 1898 and FAILED: OOTP imports only in preseason ("Schedules can only be
imported during pre-season", refused at Jan 15, allowed at Jan 20), and the file's interleague flag did not match the
league's (the SBL has interleague ON). schedule.js now writes inter_league="1". This is the second try, for 1899.

Goal: replace OOTP's own 1899 schedule (about 7% division games) with `schedules/sbl_1899_84g.lsdl` (84 games, about
64% in the division), checked on a copy first. Change nothing else in OOTP.

Path in OOTP: SBL > League Settings > Functions > EDIT LEAGUE SCHEDULE > Actions > Import from file (and Export to file).

1. At the 1899-01-15 clean point (1899 offseason saved), quit OOTP and copy the save folder
   `Strawhat Baseball League.lg` to `SBL Schedule Test.lg` in the same saved_games folder.
2. Load SBL Schedule Test and auto-play to January 20, 1899 (preseason).
3. EDIT LEAGUE SCHEDULE > Actions > Export to file: save OOTP's own 1899 schedule into the repo as
   `schedules/ootp_1899_export.lsdl`. Its header shows the settings OOTP expects, and its team numbers are the ground
   truth for the club order: note in the log the clubs OOTP lists as teams 1, 2, 6 and 51 if the export or the
   screen shows them.
4. Import `schedules/sbl_1899_84g.lsdl` (copy it next to the export first if the file dialog needs it). If OOTP refuses,
   write its exact message in the log, mark FAILED, and go on with step 7.
5. Check opening day, March 26 1899: at least 10 of OOTP's games must match the list below exactly (same clubs, same
   home side), and one club's schedule must show 84 games. If the clubs differ, write OOTP's actual opening-day pairs
   in the log, mark FAILED, and do not touch the real save.
6. If it matches: load the real save, back it up first (AUTOPILOT.md backup rule), auto-play to January 20, 1899,
   import the same file, check opening day again, and save. Mark DONE.
7. Delete `SBL Schedule Test.lg`, load the real save if it is not loaded, and carry on with the 1899 season.

## Opening day in the file (away at home)

- Toronto Blue Jays at Montreal Expos
- New York Yankees at Boston Red Sox
- Guadalajara Mariachis at Chicago White Sox
- Detroit Tigers at Cleveland Guardians
- Minnesota Twins at Omaha Storm Chasers
- Indianapolis Racers at Kansas City Royals
- Richmond Flying Squirrels at Raleigh Oaks
- Washington Nationals at Charlotte Knights
- Houston Astros at Baltimore Orioles
- Tampa Bay Rays at New Orleans Pelicans
- Nashville Sounds at Miami Marlins
- Monterrey Sultanes at Atlanta Braves
- Austin Bats at Oklahoma City Comets
- San Francisco Giants at Seattle Mariners
- San Juan Senadores at Vancouver Canadians
- Los Angeles Dodgers at San Diego Padres
- San Antonio Missions at Torreón Algodoneros
- Caracas Leones at Hermosillo Naranjeros
- Pittsburgh Pirates at Mexico City Diablos Rojos
- Panama City Canaleros at Havana Industriales
- St. Louis Cardinals at Managua Volcanes
- Dallas Rangers at Santo Domingo Tigres
- Buenos Aires Gauchos at São Paulo Jaguares
- Philadelphia Phillies at Barranquilla Caimanes
- Milwaukee Brewers at Maracaibo Águilas
- Barcelona Blaugrana at Lisbon Caravels
- Marseille Corsairs at Porto Dragões
- Sevilla Naranjas at Madrid Blancos
- Dublin Shamrocks at London Monarchs
- Manchester Bees at Paris Musketeers
- Berlin Bears at Amsterdam Ajax
- Zurich Gnomes at Munich Monks
- Prague Golems at Vienna Emperors
- Athens Olympians at Naples Vesuvians
- Yokohama BayStars at Rome Gladiators
- Singapore Merlions at Fukuoka Hawks
- Tokyo Swallows at Sapporo Fighters
- Shanghai Dragons at Pyongyang Supreme Leaders
- Busan Seagulls at Taipei Brothers
- Manila Typhoons at Jakarta Komodos
- Mumbai Monsoon at Bangkok Elephants
- Johannesburg Goldminers at Cape Town Penguins
- Lagos Lions at Accra Black Stars
- Seoul Heroes at Nairobi Runners
- Abu Dhabi Oryx at Doha Pearls
- Dubai Falcons at Cairo Pharaohs
- Milan Vipers at Riyadh Stallions
- Osaka Buffaloes at Brisbane Bandits
- Melbourne Aces at Sydney Blue Sox
- Auckland Tuatara at Perth Heat
