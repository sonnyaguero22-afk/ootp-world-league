# SBL expansion plan

Generated from `data/expansion-plan.json` by `node expansion.js` (edit the JSON, not this page). Agreed with Sonny December 2026, cities and nicknames included.

- **Pace:** 100 new clubs in pairs, one for the Americas and one for the World, from 1901 to 2030: 100 clubs at first, 116 by 1913, 132 by 1938, 156 at the 1969 realignment, 178 by 1998, 200 in 2030. The pairs meant for 1897 and 1899 join with 1901's, so the New Century wave is six clubs. No expansion during the Great War (1914-19), the early Depression or the Second World War (1939-47); a postwar boom as in the majors.
- **Divisions:** always 20. New clubs join today's divisions until **1969**, when the league is redrawn once, as the majors were that year: the seven US and Canada divisions become six of ten, South America splits into the Andes and the Southern Cone, the Gulf clubs and India form the Arabian Sea division, and Cairo joins Africa. Every division ends with 10 clubs.
- **Playoffs:** 10 division winners and 6 wild cards per sub-league stay as they are.
- **Seasons:** growing as the majors did, to 154 games from 1904 and 162 from 1961 (table below). Each year's schedule comes from `node schedule.js --plan --year Y`, which reads this plan: about 60% of games in the division until 1969 (smaller divisions play each rival more often, up to 18 games), 70% after it. Americas against World games are not in the plan yet: the playoffs and the All-Star Game are the global stage until Sonny decides otherwise.
- **Each new club needs, in the offseason before its first season:** the club added in OOTP (Commissioner Mode), its AAA, AA and A farm clubs in its own region, a ballpark of its era (named in the local language, added to `data/stadium-plan.json`), a logo in its regional style, and a new schedule file. Farm clubs, park names and logos are planned a wave or two ahead, not all now.
- **Still to check in OOTP before 1901 (`autopilot/EXPANSION-TEST.md`):** adding a club to a running save, the most clubs OOTP allows in one division, and whether to hold an expansion draft.

## Season lengths

| From | Games | In the division | |
|---|---|---|---|
| 1895 | 84 | about 60% | first divisional season: the touring era ends |
| 1896 | 98 | about 60% |  |
| 1898 | 112 | about 60% |  |
| 1900 | 126 | about 60% |  |
| 1901 | 140 | about 60% | New Century |
| 1904 | 154 | about 60% | as in the majors from 1904 |
| 1918 | 126 | about 60% | shortened by the Great War and the flu |
| 1920 | 154 | about 62% |  |
| 1961 | 162 | about 62% | as in the majors from 1961 |
| 1969 | 162 | about 70% | the realignment: the division becomes the heart of the season |

## Waves

| Year | Americas | joins | World | joins | Clubs |
|---|---|---|---|---|---|
| **Before the Great War** | | | | | |
| 1901 | Brooklyn Bridegrooms (New York's second club, across the river) | Northeast | Constantinople Janissaries (Istanbul from 1930) | Mediterranean | 106 |
| 1901 | Cincinnati Red Stockings (the first professional city returns) | Great Lakes | Hong Kong Junks | East Asia | 106 |
| 1901 | Rio de Janeiro Cariocas (New Century wave; a Rio–São Paulo rivalry) | South America | Glasgow Thistles (New Century wave) | Atlantic Europe | 106 |
| 1903 | Louisville Sluggers (the city of the Louisville Slugger bat) | Heartland | Kobe Blue Wave (Kansai derby with Osaka) | Japan | 108 |
| 1905 | Puebla Pericos | Mexico | Valencia Ratpenats (the bat on the city's arms) | Iberia | 110 |
| 1907 | Buffalo Bisons | Great Lakes | Hamburg Hanseatics | Central Europe | 112 |
| 1910 | Memphis Chicks | Southeast | Adelaide Magpies | Oceania | 114 |
| 1912 | Montevideo Charrúas (a River Plate derby with Buenos Aires) | South America | Dakar Baobabs | Africa | 116 |
| **The Twenties: second clubs** | | | | | |
| 1920 | Chicago Whales (North Side club; derby with the White Sox) | Great Lakes | Tokyo Kyojin (derby with the Swallows) | Japan | 118 |
| 1922 | Hollywood Stars (derby with the Dodgers) | Pacific | London Ravens (derby with the Monarchs) | Atlantic Europe | 120 |
| 1924 | Havana Almendares Alacranes (the Habana–Almendares rivalry) | Caribbean | Rome Eagles (derby with the Gladiators) | Mediterranean | 122 |
| 1926 | Santiago Huasos | South America | Madrid Gatos (derby with the Blancos) | Iberia | 124 |
| 1927 | Portland Beavers | Pacific | Sydney Waratahs (derby with the Blue Sox) | Oceania | 126 |
| 1929 | Newark Peppers | Mid-Atlantic | Peking Phoenix (Beijing) | East Asia | 128 |
| **Depression years** | | | | | |
| 1934 | Veracruz Jarochos | Mexico | Calcutta Royal Bengals (Kolkata) | Southeast Asia | 130 |
| 1938 | Bogotá Libertadores | South America | Saigon Rivermen (Ho Chi Minh City from 1976) | Southeast Asia | 132 |
| **Postwar boom** | | | | | |
| 1948 | Fort Worth Cats (a rival for Dallas) | Texas | Nagoya Shachi (the golden shachihoko of Nagoya Castle) | Japan | 134 |
| 1950 | Mérida Henequeneros | Mexico | Liverpool Liverbirds (derby with Manchester) | Atlantic Europe | 136 |
| 1952 | Oakland Acorns (Bay Bridge derby with San Francisco) | Pacific | Casablanca Atlas | Africa | 138 |
| 1954 | Ponce Caciques (derby with San Juan) | Caribbean | Kuala Lumpur Harimau | Southeast Asia | 140 |
| 1956 | Denver Grizzlies | Heartland | Copenhagen Vikings | Central Europe | 142 |
| 1958 | Lima Incas | South America | Wellington Gales | Oceania | 144 |
| 1960 | Birmingham Barons | Southeast | Delhi Rajas (an Indian derby with Mumbai and Calcutta) | Southeast Asia | 146 |
| 1961 | Phoenix Firebirds (first season of 162 games) | Texas | Hiroshima Carp | Japan | 148 |
| 1962 | Jacksonville Suns | Southeast | Léopoldville Leopards (Kinshasa from 1966) | Africa | 150 |
| 1964 | Culiacán Tomateros | Mexico | Turin Bulls (derby with Milan) | Mediterranean | 152 |
| 1966 | Columbus Clippers (Ohio derby with Cincinnati and Cleveland) | Great Lakes | Kaohsiung Whales | East Asia | 154 |
| 1969 | Salt Lake City Trappers (joins in the realignment year) | Southwest | Stockholm Crowns (joins in the realignment year) | Central Europe | 156 |
| 1972 | Rosario Canallas | Southern Cone | Karachi Kings | Arabian Sea | 158 |
| 1975 | Medellín Paisas (derby with Bogotá) | Andes | Bilbao Ironmen | Iberia | 160 |
| **New markets** | | | | | |
| 1977 | Tulsa Drillers (Oklahoma derby) | Heartland | Surabaya Sharks | Southeast Asia | 162 |
| 1979 | Porto Alegre Farrapos | Southern Cone | Paris Gargoyles (derby with the Musketeers) | Atlantic Europe | 164 |
| 1982 | Santiago de los Caballeros Cibaeños | Caribbean | Daegu Thunder | East Asia | 166 |
| 1985 | Valencia Navegantes | Andes | Lyon Canuts (derby with Marseille) | Mediterranean | 168 |
| 1988 | Asunción Guaraníes | Southern Cone | Colombo Cobras | Arabian Sea | 170 |
| 1991 | Ottawa Lynx | Northeast | Budapest Hussars (after the Iron Curtain falls) | Central Europe | 172 |
| 1993 | Orlando Manatees (Florida derby) | Atlantic Coast | Honolulu Islanders | Oceania | 174 |
| 1995 | Guayaquil Astilleros | Andes | Warsaw Sirens | Central Europe | 176 |
| 1998 | Las Vegas High Rollers | Southwest | Cebu Navigators | Southeast Asia | 178 |
| 2001 | San Pedro de Macorís Estrellas (Dominican derby) | Caribbean | Brussels Atoms | Atlantic Europe | 180 |
| 2004 | Curitiba Pinheiros | Southern Cone | Guangzhou Rams (the five rams of the city legend) | East Asia | 182 |
| 2007 | El Paso Chihuahuas | Southwest | Dar es Salaam Dhows | Africa | 184 |
| 2010 | Cartagena Murallas | Andes | Hanoi Turtles (derby with Saigon) | Southeast Asia | 186 |
| 2013 | San Jose Prunes | Pacific | Bangalore Blasters | Arabian Sea | 188 |
| 2016 | Tijuana Toros | Mexico | Málaga Boquerones | Iberia | 190 |
| 2019 | Quito Cóndores | Andes | Christchurch Keas | Oceania | 192 |
| 2022 | Hartford Yard Goats | Northeast | Yangon Pagodas | Southeast Asia | 194 |
| 2025 | Santiago de Cuba Avispas | Caribbean | Genoa Griffins | Mediterranean | 196 |
| 2028 | Córdoba Serranos | Southern Cone | Zaragoza Maños | Iberia | 198 |
| 2030 | Sacramento Solons (the 200th club) | Pacific | Sendai Crescents (Date Masamune's crescent) | Japan | 200 |

## Clubs ready to add

| Season | Club | Division | First ballpark | AAA | AA | A |
|---|---|---|---|---|---|---|
| 1901 | Brooklyn Bridegrooms (BKN) | Northeast | Washington Park, 4,300: by the Gowanus Canal, with smoke from the factories drifting over a short right field | Yonkers Carpetmakers | Bridgeport Showmen | Paterson Silks |
| 1901 | Constantinople Janissaries (CON) | Mediterranean | Papazin Cayiri, 3,700: the Priest's Meadow at Kadikoy on the Asian shore, an open field reached by ferry | Smyrna Figs | Bursa Cutlers | Adrianople Wrestlers |
| 1901 | Cincinnati Red Stockings (CIN) | Great Lakes | Western Avenue Grounds, 4,000: in the brickyards of the West End; the outfield climbs a terrace to the fence | Dayton Gems | Lexington Thoroughbreds | Covington Bridgemen |
| 1901 | Hong Kong Junks (HKG) | East Asia | Happy Valley Ground, 3,300: inside the racecourse, with steep green hills on three sides and the rail of the track as the fence | Kowloon Nine Dragons | Macau Lanterns | Swatow Sailmakers |
| 1901 | Rio de Janeiro Cariocas (RIO) | South America | Campo de São Cristóvão, 4,200: the old parade ground of São Cristóvão, wide and flat, with sea air that holds the ball up | Niterói Barqueiros | Petrópolis Imperiais | Juiz de Fora Tecelões |
| 1901 | Glasgow Thistles (GLA) | Atlantic Europe | Glasgow Green, 3,800: on the common by the Clyde, with washing lines and a high drying-green wall in left | Edinburgh Reekies | Paisley Threadmakers | Greenock Riveters |

## The 1969 realignment

Clubs in each division once all 200 have joined; *italic* clubs are still to come in 1969.

### Americas

| Division | Clubs |
|---|---|
| Northeast | New York Yankees, Philadelphia Phillies, Montreal Expos, Boston Red Sox, Toronto Blue Jays, Brooklyn Robins (first the Brooklyn Bridegrooms), Buffalo Bisons, Newark Peppers, *Ottawa Lynx (1991)*, *Hartford Yard Goats (2022)* |
| Great Lakes | Detroit Tigers, Chicago White Sox, Pittsburgh Pirates, Milwaukee Brewers, Cleveland Guardians, Indianapolis Racers, Minnesota Twins, Cincinnati Reds (first the Cincinnati Red Stockings), Chicago Whales, Columbus Clippers |
| Heartland | St. Louis Cardinals, Omaha Storm Chasers, Kansas City Royals, Nashville Sounds, New Orleans Pelicans, Oklahoma City Comets, Louisville Sluggers, Memphis Chicks, Birmingham Barons, *Tulsa Drillers (1977)* |
| Atlantic Coast | Washington Nationals, Raleigh Oaks, Charlotte Knights, Baltimore Orioles, Richmond Flying Squirrels, Miami Marlins, Tampa Bay Rays, Atlanta Braves, Jacksonville Suns, *Orlando Manatees (1993)* |
| Southwest | Austin Bats, Dallas Rangers, Houston Astros, San Antonio Missions, Fort Worth Cats, Denver Grizzlies, Phoenix Firebirds, Salt Lake City Trappers, *Las Vegas High Rollers (1998)*, *El Paso Chihuahuas (2007)* |
| Pacific | Seattle Mariners, Vancouver Canadians, Los Angeles Dodgers, San Diego Padres, San Francisco Giants, Hollywood Stars, Portland Beavers, Oakland Acorns, *San Jose Prunes (2013)*, *Sacramento Solons (2030)* |
| Mexico | Torreón Algodoneros, Hermosillo Naranjeros, Guadalajara Mariachis, Mexico City Diablos Rojos, Monterrey Sultanes, Puebla Pericos, Veracruz Jarochos, Mérida Henequeneros, Culiacán Tomateros, *Tijuana Toros (2016)* |
| Caribbean | Panama City Canaleros, San Juan Senadores, Havana Industriales, Managua Volcanes, Santo Domingo Tigres, Havana Almendares Alacranes, Ponce Caciques, *Santiago de los Caballeros Cibaeños (1982)*, *San Pedro de Macorís Estrellas (2001)*, *Santiago de Cuba Avispas (2025)* |
| Andes | Caracas Leones, Barranquilla Caimanes, Maracaibo Águilas, Bogotá Libertadores, Lima Incas, *Medellín Paisas (1975)*, *Valencia Navegantes (1985)*, *Guayaquil Astilleros (1995)*, *Cartagena Murallas (2010)*, *Quito Cóndores (2019)* |
| Southern Cone | Buenos Aires Gauchos, São Paulo Jaguares, Rio de Janeiro Cariocas, Montevideo Charrúas, Santiago Huasos, *Rosario Canallas (1972)*, *Porto Alegre Farrapos (1979)*, *Asunción Guaraníes (1988)*, *Curitiba Pinheiros (2004)*, *Córdoba Serranos (2028)* |

### World

| Division | Clubs |
|---|---|
| Iberia | Barcelona Blaugrana, Lisbon Caravels, Porto Dragões, Madrid Blancos, Sevilla Naranjas, Valencia Ratpenats, Madrid Gatos, *Bilbao Ironmen (1975)*, *Málaga Boquerones (2016)*, *Zaragoza Maños (2028)* |
| Atlantic Europe | Manchester Bees, Dublin Shamrocks, London Monarchs, Paris Musketeers, Amsterdam Ajax, Glasgow Thistles, London Ravens, Liverpool Liverbirds, *Paris Gargoyles (1979)*, *Brussels Atoms (2001)* |
| Central Europe | Zurich Gnomes, Munich Monks, Prague Golems, Berlin Bears, Vienna Waltz (first the Vienna Emperors), Hamburg Hanseatics, Copenhagen Vikings, Stockholm Crowns, *Budapest Hussars (1991)*, *Warsaw Sirens (1995)* |
| Mediterranean | Athens Olympians, Milan Vipers, Naples Vesuvians, Rome Gladiators, Marseille Corsairs, Istanbul Janissaries (first the Constantinople Janissaries), Rome Eagles, Turin Bulls, *Lyon Canuts (1985)*, *Genoa Griffins (2025)* |
| Japan | Yokohama BayStars, Tokyo Swallows, Fukuoka Hawks, Sapporo Fighters, Osaka Buffaloes, Kobe Blue Wave, Tokyo Kyojin, Nagoya Shachi, Hiroshima Carp, *Sendai Crescents (2030)* |
| East Asia | Pyongyang Supreme Leaders, Busan Seagulls, Shanghai Dragons, Taipei Brothers, Seoul Heroes, Hong Kong Junks, Peking Phoenix, Kaohsiung Whales, *Daegu Thunder (1982)*, *Guangzhou Rams (2004)* |
| Southeast Asia | Singapore Merlions, Jakarta Komodos, Bangkok Elephants, Manila Typhoons, Saigon Rivermen, Kuala Lumpur Harimau, *Surabaya Sharks (1977)*, *Cebu Navigators (1998)*, *Hanoi Turtles (2010)*, *Yangon Pagodas (2022)* |
| Africa | Cape Town Penguins, Accra Black Stars, Lagos Lions, Nairobi Runners, Johannesburg Goldminers, Cairo Pharaohs, Dakar Baobabs, Casablanca Atlas, Léopoldville Leopards, *Dar es Salaam Dhows (2007)* |
| Arabian Sea | Doha Pearls, Abu Dhabi Oryx, Dubai Falcons, Riyadh Stallions, Mumbai Monsoon, Calcutta Royal Bengals, Delhi Rajas, *Karachi Kings (1972)*, *Colombo Cobras (1988)*, *Bangalore Blasters (2013)* |
| Oceania | Melbourne Aces, Brisbane Bandits, Sydney Blue Sox, Auckland Tuatara, Perth Heat, Adelaide Magpies, Sydney Waratahs, Wellington Gales, *Honolulu Islanders (1993)*, *Christchurch Keas (2019)* |

## Name changes

From `data/renames.json`: rare, and never the classic clubs.

| Season | New name | Why |
|---|---|---|
| 1910 | Cincinnati Reds | the old name shortened, as fans and newspapers already said it |
| 1914 | Brooklyn Robins | a new name for a new era, as the real Brooklyn club took that year |
| 1919 | Vienna Waltz | the Habsburg monarchy fell in November 1918 and Austria became a republic |
| 1930 | Istanbul Janissaries | the city's name became Istanbul abroad too in 1930 |
| 1954 | Cincinnati Redlegs | the Red Scare: nobody wanted to be called a Red |
| 1959 | Cincinnati Reds | the scare passed and the old name came back |
