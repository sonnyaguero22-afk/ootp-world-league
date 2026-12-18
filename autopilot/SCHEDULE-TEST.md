# Custom schedule test (status: PENDING)

Sonny approved this on 2026-12-18. Do it once, at the clean point after the 1897 offseason is saved (game at
1897-01-15, parks and logos entered) and before simming 1897. Then change the status above to DONE or FAILED and
write what happened in autopilot/local/log.md.

Goal: replace OOTP's own 1897 schedule (about 7% division games) with `schedules/sbl_1897_84g.lsdl` from
`schedule.js` (84 games, about 64% in the division), after checking it on a copy of the save first. Change nothing
else in OOTP: no season length, no other settings.

1. With OOTP closed (File > Save Game first, then quit), copy the save folder
   `Strawhat Baseball League.lg` to `SBL Schedule Test.lg` in the same saved_games folder.
2. Copy `schedules/sbl_1897_84g.lsdl` into OOTP's schedule folder:
   `C:\Program Files (x86)\Steam\steamapps\common\Out of the Park Baseball 27\data\schedules\`
   (if that is refused, note it and try the save's own folder or a schedules folder under
   Documents\Out of the Park Developments\OOTP Baseball 27).
3. Start OOTP, load SBL Schedule Test, and find where OOTP loads a custom schedule (league settings / schedule
   options, Commissioner Mode). Load the 1897 file. If OOTP will not offer it (greyed out, wrong structure, or only
   possible before a new league), stop the test: write exactly what OOTP showed, mark FAILED, reload the real save
   and carry on simming as usual.
4. Check opening day, March 26 1897: at least 10 of OOTP's games must match the list below exactly (same clubs,
   same home side), and one club's schedule must show 84 games. If the clubs are different, write OOTP's actual
   opening-day pairs into the log (the script's club numbering is wrong), mark FAILED and do not touch the real save.
5. If it matches: load the real save, back it up first (AUTOPILOT.md backup rule), load the same schedule file,
   check opening day again, and save. Mark DONE.
6. Delete `SBL Schedule Test.lg` and carry on with the 1897 season.

## Opening day in the file (away at home)

- New York Yankees at Philadelphia Phillies
- Minnesota Twins at Montreal Expos
- Vancouver Canadians at Detroit Tigers
- Chicago White Sox at Pittsburgh Pirates
- Buenos Aires Gauchos at Milwaukee Brewers
- San Juan Senadores at Cleveland Guardians
- Kansas City Royals at Indianapolis Racers
- St. Louis Cardinals at Omaha Storm Chasers
- Raleigh Oaks at Washington Nationals
- Baltimore Orioles at Charlotte Knights
- San Antonio Missions at Richmond Flying Squirrels
- Oklahoma City Comets at New Orleans Pelicans
- Nashville Sounds at Miami Marlins
- Atlanta Braves at Tampa Bay Rays
- Boston Red Sox at Austin Bats
- Houston Astros at Dallas Rangers
- Seattle Mariners at Los Angeles Dodgers
- Toronto Blue Jays at San Diego Padres
- Panama City Canaleros at San Francisco Giants
- Mexico City Diablos Rojos at Torreón Algodoneros
- Santo Domingo Tigres at Guadalajara Mariachis
- Hermosillo Naranjeros at Monterrey Sultanes
- Havana Industriales at Managua Volcanes
- Barranquilla Caimanes at Caracas Leones
- São Paulo Jaguares at Maracaibo Águilas
- Madrid Blancos at Lisbon Caravels
- Porto Dragões at Sevilla Naranjas
- Dublin Shamrocks at London Monarchs
- Manchester Bees at Amsterdam Ajax
- Paris Musketeers at Munich Monks
- Shanghai Dragons at Prague Golems
- Vienna Emperors at Berlin Bears
- Rome Gladiators at Athens Olympians
- Riyadh Stallions at Naples Vesuvians
- Osaka Buffaloes at Yokohama BayStars
- Tokyo Swallows at Fukuoka Hawks
- Manila Typhoons at Sapporo Fighters
- Taipei Brothers at Busan Seagulls
- Pyongyang Supreme Leaders at Seoul Heroes
- Bangkok Elephants at Singapore Merlions
- Jakarta Komodos at Mumbai Monsoon
- Brisbane Bandits at Lagos Lions
- Cape Town Penguins at Nairobi Runners
- Accra Black Stars at Johannesburg Goldminers
- Milan Vipers at Abu Dhabi Oryx
- Barcelona Blaugrana at Cairo Pharaohs
- Doha Pearls at Dubai Falcons
- Zurich Gnomes at Melbourne Aces
- Sydney Blue Sox at Auckland Tuatara
- Marseille Corsairs at Perth Heat
