# Custom schedule test (status: PENDING)

Sonny approved this on 2026-12-18 (moved from 1897, which had already started simming). Do it once, at the clean point after the 1898 offseason is saved (game at
1898-01-15, parks and logos entered) and before simming 1898. Then change the status above to DONE or FAILED and
write what happened in autopilot/local/log.md.

Goal: replace OOTP's own 1898 schedule (about 7% division games) with `schedules/sbl_1898_84g.lsdl` from
`schedule.js` (84 games, about 64% in the division), after checking it on a copy of the save first. Change nothing
else in OOTP: no season length, no other settings.

1. With OOTP closed (File > Save Game first, then quit), copy the save folder
   `Strawhat Baseball League.lg` to `SBL Schedule Test.lg` in the same saved_games folder.
2. Copy `schedules/sbl_1898_84g.lsdl` into OOTP's schedule folder:
   `C:\Program Files (x86)\Steam\steamapps\common\Out of the Park Baseball 27\data\schedules\`
   (if that is refused, note it and try the save's own folder or a schedules folder under
   Documents\Out of the Park Developments\OOTP Baseball 27).
3. Start OOTP, load SBL Schedule Test, and find where OOTP loads a custom schedule (league settings / schedule
   options, Commissioner Mode). Load the 1898 file. If OOTP will not offer it (greyed out, wrong structure, or only
   possible before a new league), stop the test: write exactly what OOTP showed, mark FAILED, reload the real save
   and carry on simming as usual.
4. Check opening day, March 26 1898: at least 10 of OOTP's games must match the list below exactly (same clubs,
   same home side), and one club's schedule must show 84 games. If the clubs are different, write OOTP's actual
   opening-day pairs into the log (the script's club numbering is wrong), mark FAILED and do not touch the real save.
5. If it matches: load the real save, back it up first (AUTOPILOT.md backup rule), load the same schedule file,
   check opening day again, and save. Mark DONE.
6. Delete `SBL Schedule Test.lg` and carry on with the 1898 season.

## Opening day in the file (away at home)

- Toronto Blue Jays at New York Yankees
- Torreón Algodoneros at Philadelphia Phillies
- Boston Red Sox at Montreal Expos
- Pittsburgh Pirates at Detroit Tigers
- San Antonio Missions at Chicago White Sox
- New Orleans Pelicans at Milwaukee Brewers
- Kansas City Royals at St. Louis Cardinals
- Tampa Bay Rays at Indianapolis Racers
- Minnesota Twins at Omaha Storm Chasers
- Richmond Flying Squirrels at Washington Nationals
- Raleigh Oaks at Charlotte Knights
- Cleveland Guardians at Baltimore Orioles
- Nashville Sounds at Miami Marlins
- San Francisco Giants at Atlanta Braves
- Austin Bats at Dallas Rangers
- San Diego Padres at Seattle Mariners
- Los Angeles Dodgers at Vancouver Canadians
- Oklahoma City Comets at Hermosillo Naranjeros
- Santo Domingo Tigres at Guadalajara Mariachis
- Mexico City Diablos Rojos at Monterrey Sultanes
- Managua Volcanes at Panama City Canaleros
- San Juan Senadores at Havana Industriales
- São Paulo Jaguares at Buenos Aires Gauchos
- Houston Astros at Caracas Leones
- Maracaibo Águilas at Barranquilla Caimanes
- Milan Vipers at Lisbon Caravels
- Madrid Blancos at Porto Dragões
- Barcelona Blaugrana at Sevilla Naranjas
- London Monarchs at Manchester Bees
- Yokohama BayStars at Dublin Shamrocks
- Amsterdam Ajax at Paris Musketeers
- Berlin Bears at Zurich Gnomes
- Munich Monks at Prague Golems
- Johannesburg Goldminers at Vienna Emperors
- Rome Gladiators at Naples Vesuvians
- Athens Olympians at Marseille Corsairs
- Fukuoka Hawks at Sapporo Fighters
- Tokyo Swallows at Osaka Buffaloes
- Busan Seagulls at Shanghai Dragons
- Taipei Brothers at Seoul Heroes
- Manila Typhoons at Singapore Merlions
- Bangkok Elephants at Mumbai Monsoon
- Pyongyang Supreme Leaders at Jakarta Komodos
- Lagos Lions at Cape Town Penguins
- Accra Black Stars at Nairobi Runners
- Riyadh Stallions at Abu Dhabi Oryx
- Dubai Falcons at Cairo Pharaohs
- Brisbane Bandits at Sydney Blue Sox
- Melbourne Aces at Auckland Tuatara
- Doha Pearls at Perth Heat
