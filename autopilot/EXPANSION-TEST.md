# Expansion test (status: PENDING, season 1901)

Sonny approved this test on 2026-12-18: **on a copy of the save only**. Do not add clubs to the real save, even if
everything works: that needs Sonny's own yes. Do it at the 1901-01-15 clean point (1901 offseason entered and saved),
before simming 1901.

Question: can OOTP add six clubs to this running save, and does the league still work with 106?

The clubs (full details, colors and ballpark dimensions in `data/expansion-plan.json`, table in `EXPANSION.md`):

| Club | Abbr | Sub-league, division | OOTP nation and city |
|---|---|---|---|
| Brooklyn Bridegrooms | BKN | Americas, Northeast | United States, Brooklyn (city id 12985) |
| Cincinnati Red Stockings | CIN | Americas, Great Lakes | United States, Cincinnati (13776) |
| Rio de Janeiro Cariocas | RIO | Americas, South America | Brazil, Rio de Janeiro (64337) |
| Constantinople Janissaries | CON | World, Mediterranean | Turkey, Istanbul (33200); type the team name Constantinople |
| Hong Kong Junks | HKG | World, East Asia | Hong Kong, Kowloon (35493); type the team name Hong Kong |
| Glasgow Thistles | GLA | World, Atlantic Europe | Scotland, Glasgow (28654) |

1. Save the real game, quit OOTP, and copy `Strawhat Baseball League.lg` to `SBL Expansion Test.lg` in saved_games.
   If a folder with that name exists, check that it is a leftover test copy and remove it first, so the copy does not
   nest inside it. Load the copy and confirm the title shows the test save before changing anything.
2. Find how OOTP adds clubs (try League Settings > Functions: edit league structure, or an expansion function). Write
   the path and every choice it offers in the log, above all whether it offers an **expansion draft**.
3. Add Brooklyn first, alone. If OOTP refuses (a limit on clubs per division, uneven divisions, wrong time of year),
   write its exact message. If it only allows this at another date, auto-play the copy to that date and try again.
4. If Brooklyn works, add the other five. Take the expansion draft if OOTP offers one, with the AI picking for every
   club; otherwise note how the new clubs get players.
5. Check and log:
   - 106 clubs; Northeast, Great Lakes, South America, Atlantic Europe, Mediterranean and East Asia have 6, the rest 5
   - the new clubs' team ids and ballpark ids
   - each new club's roster size, and whether it has AAA, AA and A clubs (made by OOTP, or to be added by hand)
   - the playoff format is still 10 division winners and 6 wild cards per sub-league
   - two old clubs' rosters, to see how many players expansion took
6. Auto-play the copy to 1901-01-20 (preseason) and import `schedules/sbl_1901_84g_106clubs.lsdl`. Check that at least
   10 opening-day games match the list below exactly, including all six with a new club.
7. Auto-play the copy to 1901-04-15 to see that games are played normally, then quit without saving it again.
8. Delete `SBL Expansion Test.lg` (only that folder), mark this file DONE or FAILED, and write the result in the log.
9. Load the real save (still at 1901-01-15).
   - If the test **worked**: stop there, message the parent session, and do not sim 1901. Once 1901 starts the clubs
     have to wait a year, so Sonny decides first.
   - If it **failed**: carry on with 1901 as usual with 100 clubs.

Schedules for 1901: `sbl_1901_84g_106clubs.lsdl` with the new clubs, `sbl_1901_84g_100clubs.lsdl` without them. Use
the 100-club file in the real save only if SCHEDULE-TEST.md is marked DONE for 1900, with the same import and check.

## Opening day, March 26 1901, with 106 clubs (away at home)

- Montreal Expos at Boston Red Sox
- Toronto Blue Jays at Brooklyn Bridegrooms
- New York Yankees at Philadelphia Phillies
- Detroit Tigers at Chicago White Sox
- Cincinnati Red Stockings at Cleveland Guardians
- Panama City Canaleros at Indianapolis Racers
- Washington Nationals at Omaha Storm Chasers
- Minnesota Twins at St. Louis Cardinals
- Richmond Flying Squirrels at Baltimore Orioles
- Charlotte Knights at Raleigh Oaks
- Tampa Bay Rays at Nashville Sounds
- Miami Marlins at New Orleans Pelicans
- Hermosillo Naranjeros at Austin Bats
- Oklahoma City Comets at Dallas Rangers
- Pittsburgh Pirates at San Antonio Missions
- Los Angeles Dodgers at San Diego Padres
- San Francisco Giants at Vancouver Canadians
- Guadalajara Mariachis at Mexico City Diablos Rojos
- Kansas City Royals at Monterrey Sultanes
- Seattle Mariners at Torreón Algodoneros
- Atlanta Braves at Havana Industriales
- San Juan Senadores at Santo Domingo Tigres
- Maracaibo Águilas at Barranquilla Caimanes
- Managua Volcanes at Buenos Aires Gauchos
- Milwaukee Brewers at Caracas Leones
- São Paulo Jaguares at Rio de Janeiro Cariocas
- Johannesburg Goldminers at Barcelona Blaugrana
- Osaka Buffaloes at Lisbon Caravels
- Sydney Blue Sox at Porto Dragões
- Madrid Blancos at Sevilla Naranjas
- London Monarchs at Amsterdam Ajax
- Dublin Shamrocks at Glasgow Thistles
- Manchester Bees at Paris Musketeers
- Prague Golems at Berlin Bears
- Zurich Gnomes at Munich Monks
- Auckland Tuatara at Vienna Emperors
- Rome Gladiators at Athens Olympians
- Constantinople Janissaries at Milan Vipers
- Marseille Corsairs at Naples Vesuvians
- Fukuoka Hawks at Sapporo Fighters
- Tokyo Swallows at Yokohama BayStars
- Hong Kong Junks at Pyongyang Supreme Leaders
- Seoul Heroes at Shanghai Dragons
- Busan Seagulls at Taipei Brothers
- Jakarta Komodos at Bangkok Elephants
- Singapore Merlions at Manila Typhoons
- Accra Black Stars at Lagos Lions
- Cape Town Penguins at Nairobi Runners
- Dubai Falcons at Abu Dhabi Oryx
- Cairo Pharaohs at Riyadh Stallions
- Doha Pearls at Brisbane Bandits
- Perth Heat at Melbourne Aces

## Opening day, March 26 1901, with 100 clubs (away at home)

- Boston Red Sox at Philadelphia Phillies
- Montreal Expos at Toronto Blue Jays
- Kansas City Royals at Cleveland Guardians
- Detroit Tigers at Milwaukee Brewers
- Chicago White Sox at Pittsburgh Pirates
- New York Yankees at Indianapolis Racers
- Miami Marlins at Minnesota Twins
- Guadalajara Mariachis at Omaha Storm Chasers
- Los Angeles Dodgers at St. Louis Cardinals
- Washington Nationals at Baltimore Orioles
- Hermosillo Naranjeros at Raleigh Oaks
- Charlotte Knights at Richmond Flying Squirrels
- Nashville Sounds at New Orleans Pelicans
- Buenos Aires Gauchos at Austin Bats
- Houston Astros at Dallas Rangers
- San Antonio Missions at Oklahoma City Comets
- Caracas Leones at San Diego Padres
- Tampa Bay Rays at Seattle Mariners
- San Francisco Giants at Vancouver Canadians
- Monterrey Sultanes at Mexico City Diablos Rojos
- Havana Industriales at Torreón Algodoneros
- San Juan Senadores at Managua Volcanes
- Santo Domingo Tigres at Panama City Canaleros
- São Paulo Jaguares at Barranquilla Caimanes
- Atlanta Braves at Maracaibo Águilas
- Cairo Pharaohs at Madrid Blancos
- Lisbon Caravels at Porto Dragões
- Barcelona Blaugrana at Sevilla Naranjas
- Amsterdam Ajax at Dublin Shamrocks
- Paris Musketeers at London Monarchs
- Johannesburg Goldminers at Manchester Bees
- Vienna Emperors at Berlin Bears
- Jakarta Komodos at Munich Monks
- Busan Seagulls at Athens Olympians
- Prague Golems at Milan Vipers
- Marseille Corsairs at Naples Vesuvians
- Accra Black Stars at Rome Gladiators
- Sapporo Fighters at Fukuoka Hawks
- Manila Typhoons at Tokyo Swallows
- Osaka Buffaloes at Yokohama BayStars
- Shanghai Dragons at Pyongyang Supreme Leaders
- Seoul Heroes at Taipei Brothers
- Bangkok Elephants at Mumbai Monsoon
- Zurich Gnomes at Singapore Merlions
- Cape Town Penguins at Lagos Lions
- Sydney Blue Sox at Nairobi Runners
- Abu Dhabi Oryx at Doha Pearls
- Dubai Falcons at Riyadh Stallions
- Melbourne Aces at Brisbane Bandits
- Auckland Tuatara at Perth Heat
