# SBL expansion plan

Generated from `data/expansion-plan.json` by `node expansion.js` (edit the JSON, not this page). Agreed with Sonny December 2026, cities and nicknames included; grown from 200 to 240 clubs the same month, to reach the places still missing (Russia among them) without dropping any planned club.

- **Pace:** 140 new clubs in pairs, one for the Americas and one for the World, from 1901 to 2030: 100 clubs at first, 120 by 1913, 144 by 1938, 180 at the 1969 realignment, 214 by 1998, 240 in 2030. The pairs meant for 1897 and 1899 join with 1901's, so the New Century wave is six clubs. No expansion during the Great War (1914-19), the early Depression or the Second World War (1939-47); a postwar boom as in the majors.
- **Divisions:** always 20. New clubs join today's divisions until **1969**, when the league is redrawn once, as the majors were that year: the seven US and Canada divisions become six, South America splits into the Northern Cone and the Southern Cone, the Gulf clubs join India and its neighbors as the Indian Ocean division, Cairo moves to the Mediterranean, and Iberia takes in Bordeaux, Casablanca and Algiers as Western Seas, later with Marseille and Reykjavík. Eight clubs join that year, so every division starts it with 7 to 10 clubs, and every one ends with 12.
- **Playoffs:** 10 division winners and 6 wild cards per sub-league (32 clubs) until **1995**, the year the majors first played a wild card. Then 24 a side (48), NFL-style (Sonny, December 2026): all 10 division winners plus 14 wild cards; division winners are always seeded above every wild card and host their series; the 8 best division winners get a bye through the first round, and the other 2 host wild cards. Still five rounds, so the calendar keeps its length. Test byes and the seeding rule on a copy of the save first (OOTP League Settings, playoffs); if OOTP cannot seed division winners first, say so before 1995.
- **Seasons:** growing as the majors did, to 154 games from 1904 and 162 from 1961 (table below). Each year's schedule comes from `node schedule.js --plan --year Y`, which reads this plan: about 60% of games in the division until 1969 (smaller divisions play each rival more often, up to 18 games), 70% in 1969 and 1970, and 60% again from 1971, when interleague play begins (Sonny, December 2026): each Americas division meets one World division a season, a three-game series between every pair of clubs (about 27 games a club, 36 once divisions have 12), and the pairing moves on every year, so every club meets every club of the other sub-league once in ten years.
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
| 1961 | 162 | about 62% | as in the majors from 1961; Opening Day moves up a week to March 19 (four weeks of spring training) so the longer season still ends with the World Series in early November (Sonny, December 2026) |
| 1969 | 162 | about 70% | the realignment: the division becomes the heart of the season |
| 1971 | 162 | about 60% | interleague play begins, in the first years of the jumbo jet: each Americas division meets one World division a season, a three-game series between every pair of clubs, and a new one every year, so all ten come round in ten years (Sonny, December 2026) |

## Waves

| Year | Americas | joins | World | joins | Clubs |
|---|---|---|---|---|---|
| **Before the Great War** | | | | | |
| 1901 | Brooklyn Bridegrooms (New York's second club, across the river) | Northeast | Constantinople Janissaries (Istanbul from 1930) | Mediterranean | 106 |
| 1901 | Cincinnati Red Stockings (the first professional city returns) | Great Lakes | Hong Kong Junks | East Asia | 106 |
| 1901 | Rio de Janeiro Cariocas (New Century wave; a Rio–São Paulo rivalry) | Southern Cone | Glasgow Thistles (New Century wave) | Atlantic Europe | 106 |
| 1903 | Louisville Sluggers (the city of the Louisville Slugger bat) | Heartland | Kobe Blue Wave (Kansai derby with Osaka) | Japan | 108 |
| 1905 | Puebla Pericos | Caribbean | Valencia Ratpenats (the bat on the city's arms) | Western Seas | 110 |
| 1907 | Buffalo Bisons | Great Lakes | Hamburg Hanseatics | Central Europe | 112 |
| 1909 | Rochester Lilacs (the Flower City) | Northeast | St. Petersburg Horsemen (the Bronze Horseman; Petrograd from 1915, Leningrad from 1924, St. Petersburg again from 1992) | Central Europe | 114 |
| 1910 | Memphis Chicks | Southwest | Adelaide Magpies | Oceania | 116 |
| 1912 | Montevideo Charrúas (a River Plate derby with Buenos Aires) | Southern Cone | Dakar Baobabs | Africa | 118 |
| 1913 | Winnipeg Grain Kings (the wheat capital of the prairies) | Great Lakes | Edinburgh Unicorns (derby with Glasgow) | Atlantic Europe | 120 |
| **The Twenties: second clubs** | | | | | |
| 1920 | Chicago Whales (North Side club; derby with the White Sox) | Great Lakes | Tokyo Kyojin (derby with the Swallows) | Japan | 122 |
| 1921 | Little Rock Pinnacles | Southwest | Bordeaux Vignerons | Atlantic Europe | 124 |
| 1922 | Hollywood Stars (derby with the Dodgers) | Mexico | London Ravens (derby with the Monarchs) | Atlantic Europe | 126 |
| 1924 | Havana Almendares Alacranes (the Habana–Almendares rivalry) | Northern Cone | Rome Eagles (derby with the Gladiators) | Mediterranean | 128 |
| 1925 | Charleston Palmettos | Southwest | Belgrade Wolves (Yugoslavia from 1929, Serbia from 2006) | Mediterranean | 130 |
| 1926 | Santiago Huasos | Southern Cone | Madrid Gatos (derby with the Blancos) | Western Seas | 132 |
| 1927 | Portland Beavers | Mexico | Sydney Waratahs (derby with the Blue Sox) | Oceania | 134 |
| 1928 | Chihuahua Revolucionarios (Pancho Villa's city) | Caribbean | Cologne Heinzels (the Heinzelmännchen, the city's helpful house elves) | Atlantic Europe | 136 |
| 1929 | Newark Peppers | Atlantic Coast | Peking Phoenix (Beijing) | East Asia | 138 |
| **Depression years** | | | | | |
| 1934 | Veracruz Jarochos | Caribbean | Calcutta Royal Bengals (Kolkata) | Southeast Asia | 140 |
| 1936 | Santiago de los Caballeros Cibaeños | Northern Cone | Shizuoka Fujiyamas | Japan | 142 |
| 1938 | Bogotá Libertadores | Southern Cone | Saigon Rivermen (Ho Chi Minh City from 1976) | Southeast Asia | 144 |
| **Postwar boom** | | | | | |
| 1948 | Amarillo Armadillos (the Texas Panhandle, 240 miles from any other club) | Pacific | Nagoya Shachi (the golden shachihoko of Nagoya Castle) | Japan | 146 |
| 1949 | Edmonton Klondikers (gateway to the Klondike) | Mexico | Tehran Simurghs (the mythic bird of Persian legend) | Indian Ocean | 148 |
| 1950 | Mérida Henequeneros | Caribbean | Liverpool Liverbirds (derby with Manchester) | Atlantic Europe | 150 |
| 1952 | Oakland Acorns (Bay Bridge derby with San Francisco) | Mexico | Casablanca Atlas | Africa | 152 |
| 1953 | Guatemala City Quetzales | Northern Cone | Tel Aviv Sabras | Mediterranean | 154 |
| 1954 | San José Cafetaleros (the coffee capital; Costa Rica sews the major leagues' baseballs) | Northern Cone | Kuala Lumpur Harimau | Southeast Asia | 156 |
| 1955 | Calgary Broncs (the Stampede city) | Mexico | Surabaya Sharks | Southeast Asia | 158 |
| 1956 | Denver Grizzlies | Heartland | Copenhagen Vikings | Central Europe | 160 |
| 1957 | Mazatlán Faroleros (the lighthouse on Cerro del Crestón) | Caribbean | Davao Durians | Southeast Asia | 162 |
| 1958 | Lima Incas | Southern Cone | Wellington Gales | Oceania | 164 |
| 1960 | Valencia Navegantes | Northern Cone | Delhi Rajas (an Indian derby with Mumbai and Calcutta) | Southeast Asia | 166 |
| 1961 | Phoenix Firebirds (first season of 162 games) | Pacific | Hiroshima Carp | Japan | 168 |
| 1962 | Porto Alegre Farrapos | Southern Cone | Léopoldville Leopards (Kinshasa from 1966) | Africa | 170 |
| 1963 | Boise Spuds (Idaho potatoes; the Rockies with Denver and Salt Lake City) | Pacific | Abidjan Lagunaires (the lagoon city) | Africa | 172 |
| 1969 | Rosario Canallas | Southern Cone | Addis Ababa Walias (the walia ibex, found only in the Ethiopian highlands) | Africa | 180 |
| 1969 | Port of Spain Steelpans (the home of the steel drum) | Northern Cone | Kaohsiung Whales | East Asia | 180 |
| 1969 | Medellín Paisas (derby with Bogotá) | Northern Cone | Algiers Fennecs (the desert fox, Algeria's national animal) | Western Seas | 180 |
| 1969 | Belo Horizonte Mineiros | Southern Cone | Stockholm Crowns | Central Europe | 180 |
| 1970 | Knoxville Smokies (the Great Smoky Mountains; a Tennessee rival for Nashville and Memphis) | Heartland | Dhaka Rickshaws (Dacca, East Pakistan; Bangladesh from 1971, spelled Dhaka from 1982) | Indian Ocean | 182 |
| 1972 | Culiacán Tomateros (the vegetable capital of Sinaloa, named for its tomatoes) | Mexico | Karachi Kings (the port on the Arabian Sea, Pakistan's largest city) | Indian Ocean | 184 |
| 1974 | Columbus Clippers (Ohio derby with Cincinnati and Cleveland) | Great Lakes | Hagåtña Coconut Crabs (Guam) | Oceania | 186 |
| 1975 | Savannah Privateers | Atlantic Coast | Oslo Trolls | Western Seas | 188 |
| **New markets** | | | | | |
| 1977 | Tulsa Drillers (Oklahoma derby) | Heartland | Matsuyama Mandarins (Ehime mikan country) | Japan | 190 |
| 1979 | Jacksonville Suns | Atlantic Coast | Paris Gargoyles (derby with the Musketeers) | Atlantic Europe | 192 |
| 1980 | Salt Lake City Trappers | Southwest | Suva Iguanas (the Fiji crested iguana) | Oceania | 194 |
| 1982 | Toledo Mud Hens (the most famous name in the minor leagues; rivals in Detroit and Cleveland) | Great Lakes | Daegu Thunder | East Asia | 196 |
| 1984 | Halifax Bluenoses (the Bluenose schooner) | Northeast | Chengdu Pandas | East Asia | 198 |
| 1985 | Birmingham Barons | Heartland | Bucharest Haiduks (the outlaws of Romanian ballads; Romania has its own bat-and-ball game, oină) | Mediterranean | 200 |
| 1988 | Asunción Guaraníes | Southern Cone | Colombo Cobras | Indian Ocean | 202 |
| 1990 | Willemstad Flamingos (Curaçao, a cradle of big-league talent; Netherlands Antilles until 2010) | Caribbean | Moscow Cosmonauts (the Soviets take up baseball for the Olympics; Russia from 1992) | Central Europe | 204 |
| 1991 | Ottawa Lynx | Northeast | Budapest Hussars (after the Iron Curtain falls) | Mediterranean | 206 |
| 1993 | Orlando Manatees (Florida derby) | Atlantic Coast | Honolulu Islanders | Oceania | 208 |
| 1995 | Guayaquil Astilleros | Northern Cone | Warsaw Sirens | Central Europe | 210 |
| 1996 | Albuquerque Roadrunners | Southwest | Ulaanbaatar Khans (the land of Genghis Khan) | East Asia | 212 |
| 1998 | Las Vegas High Rollers | Southwest | Chennai Catamarans (the word catamaran comes from Tamil; Madras until 1996) | Southeast Asia | 214 |
| 2001 | San Pedro de Macorís Estrellas (Dominican derby) | Caribbean | Brussels Atoms | Atlantic Europe | 216 |
| 2004 | Curitiba Pinheiros | Southern Cone | Guangzhou Rams (the five rams of the city legend) | East Asia | 218 |
| 2005 | La Paz Alturas (the highest ballpark in the league) | Northern Cone | Phnom Penh Nagas | Southeast Asia | 220 |
| 2007 | El Paso Chihuahuas | Southwest | Dar es Salaam Dhows | Africa | 222 |
| 2010 | Paramaribo Toucans (the first club from the Guianas) | Northern Cone | Baghdad Scribes (writing began in Mesopotamia) | Indian Ocean | 224 |
| 2012 | Ushuaia Fueguinos (Tierra del Fuego, often called the southernmost city in the world) | Southern Cone | Kampala Cranes (Uganda's Little League pioneers) | Africa | 226 |
| 2013 | Victoria Orcas (derby with Vancouver) | Pacific | Bangalore Blasters | Indian Ocean | 228 |
| 2016 | Tijuana Toros | Mexico | Reykjavík Puffins (the northernmost club) | Western Seas | 230 |
| 2019 | Georgetown Harpies (the harpy eagle; every independent country of South America now has a club) | Northern Cone | Port Moresby Raggianas (the Raggiana bird-of-paradise, the national bird, on the flag) | Oceania | 232 |
| 2022 | Quebec City Voltigeurs (a Quebec derby with Montreal) | Northeast | Yangon Pagodas | Southeast Asia | 234 |
| 2025 | Kingston Doctorbirds (Jamaica's national bird) | Caribbean | Tunis Carthaginians (Carthage lies beside the city; an old enemy for Rome) | Mediterranean | 236 |
| 2028 | Córdoba Serranos | Southern Cone | Praia Mornas (the islands' own music) | Africa | 238 |
| 2030 | Anchorage Midnight Suns (the summer solstice, when Alaska plays ball at midnight without lights) | Pacific | Sendai Crescents (Date Masamune's crescent) | Japan | 240 |

## Clubs ready to add

| Season | Club | Division | First ballpark | AAA | AA | A |
|---|---|---|---|---|---|---|
| 1901 | Brooklyn Bridegrooms (BKN) | Northeast | Washington Park, 4,300: by the Gowanus Canal, with smoke from the factories drifting over a short right field | Yonkers Carpetmakers | Bridgeport Showmen | Paterson Silks |
| 1901 | Constantinople Janissaries (CON) | Mediterranean | Papazin Cayiri, 3,700: the Priest's Meadow at Kadikoy on the Asian shore, an open field reached by ferry | Smyrna Figs | Bursa Cutlers | Adrianople Wrestlers |
| 1901 | Cincinnati Red Stockings (CIN) | Great Lakes | Western Avenue Grounds, 4,000: in the brickyards of the West End; the outfield climbs a terrace to the fence | Dayton Gems | Lexington Thoroughbreds | Covington Bridgemen |
| 1901 | Hong Kong Junks (HKG) | East Asia | Happy Valley Ground, 3,300: inside the racecourse, with steep green hills on three sides and the rail of the track as the fence | Kowloon Nine Dragons | Macau Lanterns | Swatow Sailmakers |
| 1901 | Rio de Janeiro Cariocas (RIO) | Southern Cone | Campo de São Cristóvão, 4,200: the old parade ground of São Cristóvão, wide and flat, with sea air that holds the ball up | Niterói Barqueiros | Petrópolis Imperiais | Juiz de Fora Tecelões |
| 1901 | Glasgow Thistles (GLA) | Atlantic Europe | Glasgow Green, 3,800: on the common by the Clyde, with washing lines and a high drying-green wall in left | Edinburgh Reekies | Paisley Threadmakers | Greenock Riveters |
| 1903 | Louisville Sluggers (LOU) | Heartland | Eclipse Park, 4,200: a short walk from the bat works, with a short right field that rewards a pulled ball | Owensboro Pitmasters | Paducah Packets | Frankfort Statesmen |
| 1903 | Kobe Blue Wave (KOB) | Japan | Kyoryuchi Kyujo, 3,900: beside the old foreign settlement, squeezed between the harbor and the Rokko hills, with the sea wind blowing in from left | Himeji Herons | Akashi Octopuses | Nishinomiya Toji |
| 1905 | Puebla Pericos (PUE) | Caribbean | Campo de los Fuertes, 3,600: on the hill of the forts of Loreto and Guadalupe, 7,000 feet up, where fly balls carry in the thin air | Tlaxcala Tejedores | Oaxaca Zapotecas | Cholula Piramides |
| 1905 | Valencia Ratpenats (VLC) | Western Seas | Camp del Turia, 3,600: on the bank of the Turia among the orange groves, flat and soft underfoot after rain | Alicante Turroneros | Castellon Ceramistas | Jativa Papeleros |
| 1907 | Buffalo Bisons (BUF) | Great Lakes | Olympic Park, 4,100: at Michigan and Ferry, with a short right field and a wind off Lake Erie that turns in the sixth inning | Erie Commodores | Niagara Falls Barrelers | Jamestown Cabinetmakers |
| 1907 | Hamburg Hanseatics (HAM) | Central Europe | Heiligengeistfeld, 4,100: the Holy Ghost Field by St. Pauli, shared with the Dom fair, whose rides stand beyond the outfield | Bremen Musicians | Lubeck Marzipans | Kiel Shipwrights |
| 1909 | Rochester Lilacs (ROC) | Northeast | Bay Street Park, 21,100: near the lilac slopes of Highland Park, with hedges along both foul lines | Syracuse Salters | Utica Loomers | Elmira Twains |
| 1909 | St. Petersburg Horsemen (SPB) | Central Europe | Krestovsky Field, 25,700: on Krestovsky Island in the Neva, where summer games finish in the white nights | Novgorod Bells | Tver Goats | Pskov Leopards |
| 1910 | Memphis Chicks (MEM) | Southwest | Red Elm Park, 20,900: named for the elm left standing by the grandstand; deep in left and very short in right | Jackson Engineers | Tupelo Honeybees | Helena Levees |
| 1910 | Adelaide Magpies (ADL) | Oceania | Jubilee Oval, 20,900: an oval by the Torrens, built for cricket, with a low picket fence at an even distance all around | Port Pirie Smokestacks | Mount Gambier Blue Lakes | Port Augusta Cameleers |
| 1912 | Montevideo Charrúas (MVD) | Southern Cone | Parque Capurro, 23,000: in the park of Capurro above the bay, with the Cerro and its fortress in view past center field | Salto Naranjos | Paysandu Heroicos | Colonia Fareros |
| 1912 | Dakar Baobabs (DKR) | Africa | Terrain du Plateau, 19,600: on the Plateau at the tip of the Cape Verde peninsula, with trade winds blowing across from left | Saint-Louis Pirogues | Thies Cheminots | Rufisque Arachides |
| 1913 | Winnipeg Grain Kings (WPG) | Great Lakes | Happyland Park, 21,200: beside the Happyland amusement park, wide open to the prairie wind | Regina Mounties | Brandon Threshers | Kenora Muskies |
| 1913 | Edinburgh Unicorns (EDI) | Atlantic Europe | Powderhall Park, 22,400: by the Water of Leith, on the old gunpowder ground, with a running track around the field | Dundee Jutes | Stirling Wallaces | Kirkcaldy Potters |
| 1920 | Chicago Whales (CWH) | Great Lakes | Weeghman Park, 21,800: at Clark and Addison on the North Side, hemmed in by city streets, with the rooftops across the way looking over the right-field fence | Gary Ironmakers | Waukegan Lightkeepers | Elgin Watchmakers |
| 1920 | Tokyo Kyojin (TYO) | Japan | Shibaura Kyujo, 20,600: on reclaimed land by Tokyo Bay, flat and open, with the sea breeze blowing in from left | Utsunomiya Thunder | Mito Plums | Maebashi Silk Reelers |
| 1921 | Little Rock Pinnacles (LIT) | Southwest | Kavanaugh Field, 20,100: under the trees west of downtown, where still, humid summer nights hold up fly balls | Fort Smith Marshals | Hot Springs Bathers | Pine Bluff Judges |
| 1921 | Bordeaux Vignerons (BDX) | Atlantic Europe | Parc Lescure, 20,900: on an old country estate at the western edge of the city, with plane trees along the left-field wall and a damp wind off the Atlantic | Bayonne Bayonets | Angoulême Papermakers | Arcachon Oystermen |
| 1922 | Hollywood Stars (HOL) | Mexico | La Brea Park, 22,600: among the oil derricks near the La Brea tar pits; warm, dry air and short power alleys make it a hitter's park | Long Beach Wildcatters | Santa Monica Piers | Ventura Missions |
| 1922 | London Ravens (LDN) | Atlantic Europe | Mile End Park, 23,400: in the East End, squeezed against a warehouse that makes a short, high wall in right | Croydon Aviators | Cambridge Punters | Hastings Normans |
| 1924 | Havana Almendares Alacranes (ALM) | Northern Cone | Parque del Vedado, 21,600: a few blocks from the Malecón in Vedado, with royal palms past the wall and a sea breeze that comes up in the late innings | Matanzas Atenienses | Santa Clara Leopardos | Camagüey Tinajones |
| 1924 | Rome Eagles (RME) | Mediterranean | Campo Flaminio, 22,700: between the Via Flaminia and the Tiber, with a deep left field and umbrella pines behind the right-field wall | Perugia Griffins | Civitavecchia Harbormasters | Frascati Cellarmen |
| 1925 | Charleston Palmettos (CHS) | Southwest | Ashley River Park, 19,900: beside the Ashley marshes under live oaks, where the heavy salt air keeps the ball in the park | Savannah Squares | Florence Railroaders | Beaufort Shrimpers |
| 1925 | Belgrade Wolves (BEG) | Mediterranean | Topčider Park, 20,700: in the woods at Topčider south of the old town; the košava, the cold southeast wind, can blow for days in April | Novi Sad Danubians | Niš Constantines | Kragujevac Gunsmiths |
| 1926 | Santiago Huasos (SCL) | Southern Cone | Campo de Ñuñoa, 21,300: out in Ñuñoa with the Andes over the outfield wall; the dry air at 1,800 feet gives every fly ball a few extra feet | Valparaíso Ascensores | Rancagua Cobreros | Talca Viñateros |
| 1926 | Madrid Gatos (MDG) | Western Seas | Campo de Vallecas, 22,400: among the workshops and tile kilns of Vallecas, with a street tight behind the high left-field wall; the summer heat on the plateau makes the ball fly | Aranjuez Fresones | Cuenca Colgadas | Ávila Murallas |
| 1927 | Portland Beavers (PDX) | Mexico | Willamette Heights Park, 20,700: below the fir-covered hills of the northwest side, with a tall fence over a short right field and a damp outfield until June | Salem Cherry Pickers | Eugene Millrunners | Astoria Canners |
| 1927 | Sydney Waratahs (SYW) | Oceania | Birchgrove Ground, 21,000: on a harbor point in Balmain, with water on two sides; the southerly that ends a hot day blows in from center field | Bathurst Gold Panners | Orange Orchardists | Goulburn Merinos |
| 1928 | Chihuahua Revolucionarios (CUU) | Caribbean | Parque Nombre de Dios, 20,400: by the old mission north of town, 4,600 feet up in the desert; the outfield is deep because the thin, dry air carries everything | Ciudad Juárez Puentes | Parral Dulceros | Casas Grandes Guacamayas |
| 1928 | Cologne Heinzels (CGN) | Atlantic Europe | Poller Wiesen, 21,900: on the Rhine meadows across from the cathedral; the river has come over the right-field grass in a wet spring, and barges sound their horns behind the wall | Düsseldorf Cartwheelers | Aachen Gingerbreads | Bonn Sonatas |
| 1929 | Newark Peppers (NWK) | Atlantic Coast | Ironbound Park, 23,200: boxed in by the railroad tracks that gave the Ironbound its name; the embankment behind right field is close, so a tall fence stands on it | Trenton Potters | Asbury Park Boardwalkers | New Brunswick Canalers |
| 1929 | Peking Phoenix (PEK) | East Asia | Tianqiao Field, 22,600: in the old entertainment district beside the Temple of Heaven, among acrobats and storytellers; spring dust storms off the Gobi can turn the sky yellow | Tientsin Kitemakers | Paoting Cadets | Kalgan Caravans |
| 1934 | Veracruz Jarochos (VRZ) | Caribbean | Parque del Malecón, 22,400: on the harbor front, where the norte, the winter wind off the Gulf, can hold up a sure home run or close the park with blown sand | Xalapa Jardineros | Orizaba Cerveceros | Papantla Voladores |
| 1934 | Calcutta Royal Bengals (CCU) | Southeast Asia | Hooghly Park, 26,500: on the river bank near the Maidan, with room for a deep outfield; the field is raised and drained for the monsoon, and steamer whistles carry over the stands | Howrah Jutemen | Darjeeling Himalayans | Asansol Colliers |
| 1936 | Santiago de los Caballeros Cibaeños (CIB) | Northern Cone | Parque del Yaque, 21,800: on the bank of the Yaque del Norte with the Cordillera behind it; the evening breeze off the mountains blows in, and the merengue bands play between innings | Puerto Plata Ambareros | La Vega Carnavaleros | Moca Cafeteros |
| 1936 | Shizuoka Fujiyamas (SZO) | Japan | Sunpu Field, 22,200: beside the moat of the old Sunpu Castle, with Fuji over the left-field wall on a clear day and tea fields on the hills behind | Hamamatsu Kites | Numazu Fishermen | Shimizu Pilots |
| 1938 | Bogotá Libertadores (BOG) | Southern Cone | Estadio de Teusaquillo, 23,000: at 2,600 meters, higher than any other park in the league, where the thin air carries every fly ball, so the fences stand deep and tall; Monserrate looks down from behind the stands and the afternoons are cold | Zipaquirá Salineros | Tunja Lanceros | Girardot Bogas |
| 1938 | Saigon Rivermen (SGN) | Southeast Asia | Thi Nghe Ground, 22,800: in a bend of the Thi Nghe canal, with sampans tied up behind the right-field wall; from May to November games start in the morning to beat the afternoon storm | My Tho Railwaymen | Bien Hoa Kilnmen | Dalat Pines |
| 1948 | Amarillo Armadillos (AMA) | Pacific | Palo Duro Field, 22,400: on open prairie with nothing between it and the next county; the spring wind off the plains blows out to left, and the tall right-field wall is there to keep the dust out | Lubbock Prairie Dogs | Plainview Windmills | Borger Roughnecks |
| 1948 | Nagoya Shachi (NAG) | Japan | Atsuta Kyujo, 26,000: beside the old woods of Atsuta Shrine, where home runs to left disappear among the camphor trees; two gold shachi ride the roof of the stand, as they do on the castle | Gifu Cormorants | Toyohashi Fireworks | Okazaki Stonemasons |
| 1949 | Edmonton Klondikers (EDM) | Mexico | Rossdale Field, 23,500: on the river flats below the high bank of the North Saskatchewan, the northernmost park in the league, where the June sky is still light in the ninth inning; people watch for free from the top of the bank behind left field | Red Deer Ranchers | Lethbridge Chinooks | Medicine Hat Gaslighters |
| 1949 | Tehran Simurghs (THR) | Indian Ocean | Amjadieh Ground, 25,500: nearly 1,200 meters up, where a fly ball carries, with the snow of the Alborz over the outfield wall and a row of plane trees along the third-base side | Isfahan Tilemakers | Qazvin Calligraphers | Kashan Rosewater |
| 1950 | Mérida Henequeneros (MID) | Caribbean | Estadio Itzimná, 26,000: cut out of flat limestone with barely any soil, so ground balls come off it fast; games start at dusk because of the heat, and fields of henequen run on past the outfield wall | Campeche Baluartes | Valladolid Cenotes | Progreso Muelleros |
| 1950 | Liverpool Liverbirds (LIV) | Atlantic Europe | Wavertree Stadium, 27,500: built by the city next to the Mystery, the park an anonymous donor gave Liverpool in 1895; trains to Lime Street slow down behind the right-field wall so passengers can see the score | St. Helens Glassmakers | Chester Centurions | Southport Sandgrounders |
| 1952 | Oakland Acorns (OAK) | Mexico | Lake Merritt Stadium, 27,000: a block from Lake Merritt, so geese from the bird refuge land in the outfield between innings; the bay air turns heavy after dark and holds up fly balls | Modesto Almonds | Vallejo Navy Yarders | Napa Orchardmen |
| 1952 | Casablanca Atlas (CSB) | Africa | Stade d'Anfa, 26,500: whitewashed like the rest of the city, with a wall of dark green tiles in center so batters can see the ball; the Atlantic wind blows in from right, where the tall wall is | Rabat Storks | Marrakech Storytellers | Fez Tanners |
| 1953 | Guatemala City Quetzales (GUA) | Northern Cone | Estadio La Aurora, 26,000: built beside the old aqueduct at 4,900 feet, with the volcanoes in view past left field; the thin air carries fly balls, so the fences stand deeper than in other new parks | Quetzaltenango Marimberos | Escuintla Cañeros | Huehuetenango Cardamomeros |
| 1953 | Tel Aviv Sabras (TLV) | Mediterranean | Yarkon Stadium, 25,500: white concrete with rounded corners, like the apartment houses around it, on the bank of the Yarkon River; the afternoon sea breeze blows in from left and knocks down fly balls | Haifa Breakwaters | Jerusalem Lamplighters | Beersheba Nomads |
| 1954 | San José Cafetaleros (SJO) | Northern Cone | Estadio La Sabana, 25,000: on the big meadow at the west end of the city, 3,800 feet up among the coffee hills; most afternoons from May on bring rain, so games start at eleven in the morning | Puntarenas Mangueros | Limón Estibadores | Alajuela Carreteros |
| 1954 | Kuala Lumpur Harimau (KUL) | Southeast Asia | Ampang Stadium, 26,000: built on leveled tin-mine ground, with an old mining pool behind left field that catches the longest home runs; the damp, heavy air holds up everything else | Ipoh Tin Miners | Malacca Spice Traders | Penang Trishaws |
| 1955 | Calgary Broncs (CGY) | Mexico | Bow River Stadium, 25,500: 3,400 feet up on the river flats, where a chinook can warm an April night by thirty degrees between innings and blow hard toward right field, so right field is the deeper side | Saskatoon Berrypickers | Kamloops Log Drivers | Banff Hot Springers |
| 1955 | Surabaya Sharks (SBY) | Southeast Asia | Stadion Wonokromo, 26,500: next door to the city zoo, whose gibbons call through the early innings; the outfield drains into a canal behind right field, so the grass there is always slow | Malang Apple Growers | Madiun Locomotives | Banyuwangi Volcanoes |
| 1956 | Denver Grizzlies (DEN) | Heartland | Cherry Creek Stadium, 27,000: a mile above the sea, with a row of seats painted purple at exactly 5,280 feet; the ball carries farther here than anywhere in the league, so the outfield is the biggest of the new parks | Colorado Springs Cog Riders | Pueblo Steelworkers | Cheyenne Bronc Busters |
| 1956 | Copenhagen Vikings (CPH) | Central Europe | Fælled Stadion, 26,000: set in the old city common, with stands for four thousand bicycles by the gates; in June the twilight lasts so long that evening games start without the lights | Aarhus Cyclists | Odense Tall Tales | Aalborg Herring Fishers |
| 1957 | Mazatlán Faroleros (MZT) | Caribbean | Estadio Olas Altas, 24,500: on the seafront under the lighthouse hill, where the evening breeze off the Pacific holds up fly balls to left; the light of El Faro sweeps over the bleachers at night games | Culiacán Chiles | Los Mochis Pescadores | Tepic Huicholes |
| 1957 | Davao Durians (DVO) | Southeast Asia | Bankerohan Field, 23,000: beside the Bankerohan market and the Davao River; durian sellers line the street outside, but by a city rule the fruit itself may not be carried in | Cagayan de Oro Rafters | General Santos Tuna Kings | Zamboanga Vintas |
| 1958 | Lima Incas (LIM) | Southern Cone | Estadio del Rímac, 26,500: by the Rímac river in a city where it almost never rains; the grey garúa mist rolls in on winter nights and swallows high flies, and the outfielders learn to listen for the ball | Arequipa Sillareros | Trujillo Chalanes | Ica Pisqueros |
| 1958 | Wellington Gales (WLG) | Oceania | Kilbirnie Park, 22,000: below the hills on the isthmus, open to the southerly off Cook Strait; the flags on the light towers are checked before every pitch, and a fly ball to right can come back to the infield | Palmerston North Shearers | Napier Art Decos | Nelson Hop Pickers |
| 1960 | Valencia Navegantes (VLN) | Northern Cone | Estadio del Cabriales, 25,500: on the bank of the Cabriales river, under the green Carabobo hills; afternoon storms blow in off the lake on schedule, so games start at seven and the grounds crew keeps the tarp half unrolled | Puerto Cabello Marinos | Barquisimeto Crepusculares | San Carlos Llaneros |
| 1960 | Delhi Rajas (DEL) | Southeast Asia | Yamuna Park, 30,000: on the old river flats below the Red Fort walls; in May the loo, the hot dust wind off Rajasthan, turns fly balls to left into adventures, and the season opens early to beat the heat | Agra Mughals | Jaipur Jewels | Chandigarh Builders |
| 1961 | Phoenix Firebirds (PHX) | Pacific | Papago Park Stadium, 28,000: among the red buttes of Papago Park; the dry desert air carries the ball, so the fences sit deep, and night games start after sundown when the stands have cooled | Tucson Saguaros | Flagstaff Stargazers | Yuma Scorchers |
| 1961 | Hiroshima Carp (HIR) | Japan | Hiroshima Shimin Kyujo, 30,500: across the river from the Peace Park, built by a city that raised the money barrel by barrel from its own citizens; the lights were the first in western Japan | Okayama Ogres | Kure Ironworks | Fukuyama Sea Bream |
| 1962 | Porto Alegre Farrapos (POA) | Southern Cone | Estádio dos Farrapos, 27,500: by the Guaíba waterfront, where the minuano wind blows cold off the pampas in winter and knocks down fly balls to right; gaúcho fans pass the chimarrão gourd along the rows | Caxias do Sul Vinhateiros | Pelotas Charqueadores | Santa Maria Lanceiros |
| 1962 | Léopoldville Leopards (LEO) | Africa | Stade du Fleuve, 30,000: on the bank of the Congo across from Brazzaville, the only park in the league with another capital city in view; rumba bands play between innings and the river mist rolls in at night | Matadi River Pilots | Kikwit Mangos | Boma Congos |
| 1963 | Boise Spuds (BOI) | Pacific | Boise Municipal Stadium, 26,000: 2,700 feet up on the Boise River greenbelt, where the thin dry air carries the ball; the foothills rise beyond center field | Idaho Falls Reactors | Pocatello Gatekeepers | Twin Falls Canyoneers |
| 1963 | Abidjan Lagunaires (ABJ) | Africa | Stade de la Lagune, 32,000: on the shore of the Ébrié Lagoon facing the Plateau towers; the sea breeze off the Gulf of Guinea blows in from right, and pirogues gather beyond the outfield on game nights | Yamoussoukro Crocodiles | Daloa Planters | Korhogo Balafons |
| 1969 | Rosario Canallas (ROS) | Southern Cone | Estadio Municipal de Rosario, 31,000: on the bank of the Paraná by the Flag Monument; the river wind blows in from right-center on summer nights | Paraná Entrerrianos | San Nicolás Siderúrgicos | Rafaela Tamberos |
| 1969 | Addis Ababa Walias (ADD) | Africa | Addis Ababa Stadium, 26,000: 7,700 feet up in the highlands, the highest park in the league: the thin air carries the ball a long way, so the fences sit deep | Nazret Rifters | Jimma Kaffas | Debre Zeyit Airmen |
| 1969 | Port of Spain Steelpans (POS) | Northern Cone | Queen's Park Stadium, 22,000: next to the Queen's Park Savannah; steel bands play from the bleachers in left and the trade wind blows out to right | San Fernando Oilers | Chaguanas Cane Cutters | Arima Caribs |
| 1969 | Kaohsiung Whales (KAO) | East Asia | Kaohsiung Municipal Stadium, 32,000: by the harbor, the busiest in Taiwan; humid sea air holds the ball up less than it should and typhoon rains wash out a week every summer | Tainan Lotus | Chiayi Cypress | Pingtung Tunas |
| 1969 | Medellín Paisas (MED) | Northern Cone | Estadio Atanasio Girardot, 30,000: 5,000 feet up in the Aburrá valley, the city of eternal spring; the ball carries and the hills climb behind every seat | Pereira Matecañas | Manizales Toreros | Bello Arrieros |
| 1969 | Algiers Fennecs (ALG) | Western Seas | Stade du 5 Juillet, 30,000: named for independence day, 5 July 1962; above the bay, with a sea breeze in the evening that knocks down fly balls to left | Oran Gazelles | Constantine Cirtans | Sétif Highlanders |
| 1969 | Belo Horizonte Mineiros (BHZ) | Southern Cone | Mineirão, 34,000: by the Pampulha lake, with the Serra do Curral behind the plate; a big, round field for Minas Gerais | Uberlândia Zebus | Juiz de Fora Tupis | Contagem Metalúrgicos |
| 1969 | Stockholm Crowns (STO) | Central Europe | Råsunda Bollplan, 28,000: in Solna beside the football ground; long June evenings mean games end in daylight near midnight | Göteborg Herrings | Uppsala Runes | Västerås Hammers |
| 1970 | Knoxville Smokies (KNX) | Heartland | Knoxville Municipal Stadium, 27,000: below the Smokies, with the ridge line showing over the center field fence on a clear day | Johnson City Switchmen | Kingsport Bookbinders | Oak Ridge Neutrons |
| 1970 | Dhaka Rickshaws (DHA) | Indian Ocean | Dacca Stadium, 33,000: a round city stadium; the outfield is slow and heavy in the monsoon months | Chittagong Shipbreakers | Khulna Jute Millers | Sylhet Tea Planters |
| 1972 | Culiacán Tomateros (CLC) | Mexico | Estadio Municipal de Culiacán, 26,000: by the river where the Humaya and the Tamazula meet; warm, still winter nights and tomato fields past the lights | Guasave Camaroneros | El Fuerte Zorros | Escuinapa Salineros |
| 1972 | Karachi Kings (KHI) | Indian Ocean | Karachi Municipal Stadium, 36,000: open to the sea breeze off the Arabian Sea, which blows in from right field every afternoon | Hyderabad Bangle Makers | Sukkur Boatmen | Thatta Tilemakers |
| 1974 | Columbus Clippers (CLB) | Great Lakes | Scioto Municipal Stadium, 32,000: an even concrete bowl on the river flats, with the downtown skyline past center field; a row of old-style lit arches stands over the main gate | Zanesville Y-Bridgers | Chillicothe Majestics | Marietta Sternwheelers |
| 1974 | Hagåtña Coconut Crabs (HAG) | Oceania | Paseo Field, 24,000: on the Paseo beside the bay, with steady trade winds and warm showers that pass in minutes; the outfield fence is covered in painted billboards | Dededo Fruit Bats | Garapan Flame Trees | Koror Canoemen |
| 1975 | Savannah Privateers (SVH) | Atlantic Coast | Bull River Stadium, 24,500: on the marsh road to the beach, behind a row of live oaks hung with moss; the sea breeze blows in from right on summer afternoons | Brunswick Stewmakers | Statesboro Blues | Waycross Swampers |
| 1975 | Oslo Trolls (OSL) | Western Seas | Ekeberg Stadion, 26,500: on the Ekeberg plateau above the fjord, cut into the granite; summer night games start in full daylight and the snow is ploughed off in March | Drammen Log Drivers | Fredrikstad Bastions | Lillehammer Skiers |
| 1977 | Tulsa Drillers (TUL) | Heartland | Tulsa Fairgrounds Stadium, 25,500: on the fairgrounds, with a steel oil derrick past the fence in left-center, lit from top to bottom on game nights; the prairie wind blows out to left all summer | Bartlesville Pipeliners | Muskogee Azaleas | Tahlequah Rivercanes |
| 1977 | Matsuyama Mandarins (MAT) | Japan | Ishite River Kyujo, 23,500: on the Ishite River below the castle hill, with an all-dirt infield and terraces of mandarin trees on the slopes behind right field; the fruit is ripe for opening day and the scent of the blossom comes in May | Takamatsu Udon Makers | Kochi Bonitos | Uwajima Ox Demons |
| 1979 | Jacksonville Suns (JAX) | Atlantic Coast | St. Johns River Stadium, 26,000: on the north bank of the wide St. Johns, with shipyard cranes past center field; the sea breeze turns in around the fourth inning and knocks down flies to right | Gainesville Sandhill Cranes | Daytona Beach Sand Racers | Tallahassee Magnolias |
| 1979 | Paris Gargoyles (PAG) | Atlantic Europe | Stade de la Villette, 28,000: beside the Ourcq canal on the ground of the old slaughterhouses, closed in 1974, with the iron cattle hall left standing past left field | Rouen Faience Painters | Orléans Vinegar Makers | Amiens Hortillons |
| 1980 | Salt Lake City Trappers (SLC) | Southwest | Jordan River Stadium, 27,000: 4,200 feet up between the Wasatch and the Great Salt Lake; the thin air carries the ball, so the fences are set deep, and the evening light turns the peaks past left field pink | Ogden Golden Spikes | Provo Open Hearths | Logan Cheesemakers |
| 1980 | Suva Iguanas (SUV) | Oceania | Laucala Bay Park, 24,000: beside the old flying-boat base on Laucala Bay, in one of the rainiest cities in the league; the trade wind blows in off the lagoon and the outfield is always soft | Lautoka Cane Trains | Nadi Frigatebirds | Labasa Drua Sailors |
| 1982 | Toledo Mud Hens (TOL) | Great Lakes | Fort Industry Park, 28,000: by the Maumee, named for the old fort at the foot of Monroe Street; a tall wall of glass block in the right field corner, for the Glass City | Findlay Flag Wavers | Bowling Green Tractor Pullers | Defiance Blockhouses |
| 1982 | Daegu Thunder (DAE) | East Asia | Duryu Yagujang, 26,000: at the foot of Duryu Hill in a basin ringed by mountains, one of the hottest cities in Korea; on July nights the ball carries and the thunder rolls in off Palgongsan | Pohang Blast Furnaces | Gumi Transistors | Andong Mask Dancers |
| 1984 | Halifax Bluenoses (HFX) | Northeast | North Common Field, 27,000: on the old Common below Citadel Hill, where the noon gun sounds over the outfield; fog off the harbour can hang in right field | Moncton Tidal Bores | Saint John Loyalists | Lunenburg Dorymen |
| 1984 | Chengdu Pandas (CTU) | East Asia | Jinjiang Stadium, 32,000: beside the Jin River, the Brocade River; bamboo chairs and tea by the pot down the left field line, as in the city's teahouses, and a low grey sky most of the season | Zigong Dinosaurs | Yibin Bamboo Cutters | Leshan Helmsmen |
| 1985 | Birmingham Barons (BHM) | Heartland | Sloss Field, 30,000: beside the old Sloss blast furnaces, cold since 1971 and now a museum; the stacks stand over the left field bleachers | Huntsville Rocketeers | Tuscaloosa Druids | Gadsden Tire Builders |
| 1985 | Bucharest Haiduks (BUC) | Mediterranean | Stadionul Obor, 34,000: by the old Obor market in the east of the city; a plain, even concrete bowl with little lighting, as power is rationed, so most games are played by day | Constanta Lighthouse Keepers | Ploiesti Refiners | Sibiu Shepherds |
| 1988 | Asunción Guaraníes (ANC) | Southern Cone | Estadio Sajonia, 31,000: in the Sajonia quarter near the bay of Asunción, with red earth for an infield and lapacho trees behind right field that turn pink in the cool months | Encarnación Harpists | Concepción Yerbateros | Villarrica Guitarists |
| 1988 | Colombo Cobras (CMB) | Indian Ocean | Galle Face Ground, 33,000: at the end of the long green on the Indian Ocean; the sea wind blows in from right field, and the screen there keeps the ball off the promenade | Kandy Temple Drummers | Galle Stilt Fishermen | Ratnapura Gem Cutters |
| 1990 | Willemstad Flamingos (WLM) | Caribbean | Stadion Otrobanda, 23,000: in Otrobanda, across the floating Queen Emma Bridge from the old town; rain is rare and the infield is baked hard, and the trade wind from the east blows across the field toward left almost every day | Oranjestad Aloe Growers | Kralendijk Salt Rakers | Barber Harvest Dancers |
| 1990 | Moscow Cosmonauts (MOS) | Central Europe | Stadion Ostankino, 38,000: beside the Exhibition of Achievements of the National Economy, an even bowl measured out in metres, 100 down the lines; the titanium rocket of the space monument climbs past left field and the Ostankino television tower stands behind right | Tula Samovar Makers | Ivanovo Calico Printers | Kaluga Rocket Dreamers |
| 1991 | Ottawa Lynx (OTT) | Northeast | LeBreton Flats Park, 32,000: on LeBreton Flats west of Parliament Hill, a neighbourhood cleared in the 1960s and left empty ever since; the open aqueduct of the 1874 stone waterworks runs past the park, and a limestone wall fills left-center | Gatineau Draveurs | Cornwall Stickmakers | Brockville Tunnellers |
| 1991 | Budapest Hussars (BUD) | Mediterranean | Népligeti Stadion, 34,000: in the Népliget, the People's Park, inside the old road circuit where the first Hungarian Grand Prix was run in 1936 and cars raced until 1972; the dome of the planetarium shows over the trees | Szeged Paprika Millers | Pécs Tile Glazers | Eger Bull's Bloods |
| 1993 | Orlando Manatees (ORM) | Atlantic Coast | Orange Blossom Park, 33,000: among the last orange groves inside the city, most of them killed by the freezes of the 1980s; on a clear night a launch from the Cape lights the sky past right field, and in summer it thunders almost every afternoon at four | Lakeland Swan Keepers | Kissimmee Cowhunters | Titusville Countdown |
| 1993 | Honolulu Islanders (HNL) | Oceania | Kewalo Basin Park, 30,000: on the Honolulu waterfront between the sampan harbor and Diamond Head; the trade wind blows in from right-center on most evenings and the showers it brings are over before the grounds crew arrives | Hilo Black Sands | Kahului Paniolos | Lihu'e Roosters |
| 1995 | Guayaquil Astilleros (GYQ) | Northern Cone | Estadio Las Peñas, 36,000: below the painted houses of Las Peñas on the Guayas, where the colonial shipyards stood; the river runs backwards with the tide past right field and rafts of water hyacinth float by both ways | Portoviejo Hat Weavers | Manta Tuna Fleet | Machala Banana Cutters |
| 1995 | Warsaw Sirens (WRW) | Central Europe | Stadion Praski, 37,000: across the Vistula in Praga, the district that came through the war; the river beach lies past left field and the rebuilt Old Town stands on the far bank | Lodz Filmmakers | Torun Gingerbread Bakers | Lublin Trumpeters |
| 1996 | Albuquerque Roadrunners (ABQ) | Southwest | Barelas Park, 32,000: in the old railroad neighborhood of Barelas, 4,950 feet up, where the ball carries; the Sandia Mountains turn watermelon pink behind left field at sunset | Las Cruces Chile Roasters | Santa Fe Turquoise Traders | Roswell Saucers |
| 1996 | Ulaanbaatar Khans (ULB) | East Asia | Tuul Park, 30,000: on the south bank of the Tuul under the forests of Bogd Khan mountain, in the coldest capital on earth; the April outfield is still brown and hard, and a white felt ger behind center field serves as the clubhouse of the bullpen | Darhan Blacksmiths | Hovd Eagle Hunters | Mörön Reindeer Herders |
| 1998 | Las Vegas High Rollers (LVS) | Southwest | Helldorado Park, 34,000: named for the Helldorado Days rodeo the city has held since the 1930s, north of the old Fremont Street casinos; the games start after sundown, and the right-field wall is a sixteen-foot bank of old neon signs behind glass | Reno Arches | Elko Cowboy Poets | Ely Ghost Trains |
| 1998 | Chennai Catamarans (CNI) | Southeast Asia | Kasimedu Ground, 42,000: beside the fishing harbour in the north of the city, where the log boats the club is named for come in at dawn; the breeze off the Bay of Bengal turns on by the third inning and blows in from center | Madurai Jasmine Pickers | Kanchipuram Silk Weavers | Thanjavur Dancing Dolls |
| 2001 | San Pedro de Macorís Estrellas (SPM) | Caribbean | Estadio Porvenir, 30,000: beside the Porvenir sugar mill, whose name means the future; the mill has ground cane since about 1880, the town around it has sent shortstop after shortstop to the league, and in the grinding season the smoke smells of molasses | La Romana Macheteros | Hato Mayor Murciélagos | El Seibo Capeadores |
| 2001 | Brussels Atoms (BXL) | Atlantic Europe | Stade d'Osseghem, 34,000: on the edge of the Osseghem park in Laeken, laid out for the world's fair of 1935; the nine steel spheres of the Atomium, built for the fair of 1958, stand over the trees past right-center and light up when the game starts | Mechelen Moon Extinguishers | Namur Snails | Aalst Onions |
| 2004 | Curitiba Pinheiros (CWB) | Southern Cone | Estádio do Barigui, 31,000: beside the lake in the Barigui park, dug in the 1970s to hold back the floods, with araucaria pines like open umbrellas behind left field; the capybaras that live on the bank graze up to the outfield fence | Londrina Pés-Vermelhos | Ponta Grossa Arenitos | Paranaguá Barreados |
| 2004 | Guangzhou Rams (GZR) | East Asia | Ersha Island Ballpark, 42,000: on Ersha, a long green island in the Pearl River, with kapok trees that drop heavy red flowers in spring and river boats passing beyond a tall screen in right | Foshan Lion Dancers | Zhaoqing Inkstone Carvers | Jiangmen Watchtowers |
| 2005 | La Paz Alturas (LPZ) | Northern Cone | Estadio Illimani, 30,500: about 3,600 meters up, the highest ballpark in the league, with the snow of Illimani beyond center field; the fences stand far back and high because the ball carries so well in the thin air | Cochabamba Colibríes | Oruro Diableros | Potosí Acuñadores |
| 2005 | Phnom Penh Nagas (PNH) | Southeast Asia | Chaktomuk Stadium, 34,000: by the meeting of the rivers that gives it its name, the four faces; stone nagas with seven heads run along the wall on both sides of the field | Battambang Norries | Siem Reap Apsaras | Kep Blue Crabs |
| 2007 | El Paso Chihuahuas (ELP) | Southwest | Chamizal Park, 33,500: on the Chamizal, the strip of river bottom that the United States and Mexico argued over for a century until the treaty of 1963 settled it; dry air at 3,700 feet carries the ball, and the lights of Ciudad Juárez show past right field | Midland Pumpjacks | Alamogordo Rocket Sleds | Marfa Night Lights |
| 2007 | Dar es Salaam Dhows (DES) | Africa | Msasani Bay Park, 35,000: on the Msasani peninsula beside the beach where wooden dhows are still built and mended; the monsoon turns round twice a year, blowing in from left for half the season and out toward it for the rest | Zanzibar Cloves | Morogoro Uluguru Drums | Bagamoyo Ngalawas |
| 2010 | Paramaribo Toucans (PMB) | Northern Cone | Waterkant Park, 30,000: on the Waterkant beside the Suriname River, below the white wooden houses of the old Dutch town; the high arch of the Wijdenbosch Bridge stands upstream past left field, and the stands have deep wooden galleries for the rain | Nieuw Nickerie Rice Growers | Moengo Bauxite Diggers | Albina Korjalen |
| 2010 | Baghdad Scribes (BGD) | Indian Ocean | Abu Nuwas Park, 36,000: on Abu Nuwas Street along the Tigris, where families eat grilled carp by the river; it was built in the years after the invasion of 2003, and the plain concrete panels of the outfield wall are blast walls taken down from the streets around it | Basra Sindbads | Mosul Muslin Weavers | Samarra Spirals |
| 2012 | Ushuaia Fueguinos (USH) | Southern Cone | Estadio Canal Beagle, 28,000: on the Beagle Channel at the foot of the Martial mountains, with the stands roofed and closed on the west against the wind; in midsummer the sky is still light at ten at night, and in April the lenga forest above left field turns red | Comodoro Rivadavia Perforadores | Punta Arenas Ovejeros | Río Gallegos Pingüinos |
| 2012 | Kampala Cranes (KPL) | Africa | Nsambya Hill Park, 33,000: on one of the hills Kampala is built on, with the old city on the others across the valley; marabou storks as tall as a child nest on the light towers and walk the outfield grass before the gates open | Jinja Rapids | Mbarara Longhorns | Entebbe Colobuses |
| 2013 | Victoria Orcas (VIC) | Pacific | Ogden Point Park, 29,000: beside the long breakwater at Ogden Point, with the Strait of Juan de Fuca and the snow of the Olympic Mountains beyond right field; the ships pass close enough for their crews to follow the score | Kelowna Peach Packers | Campbell River Tyees | Courtenay Snowbirds |
| 2013 | Bangalore Blasters (BLR) | Indian Ocean | Ulsoor Lake Park, 39,000: on the shore of Ulsoor Lake at 3,000 feet, where the air is mild all summer and the ball carries; the rain trees along the street side drop pink flowers on the left field stands in April | Hubli Handlooms | Hospet Stone Chariots | Madikeri Coffee Pickers |
| 2016 | Tijuana Toros (TIJ) | Mexico | Estadio Cerro Colorado, 38,000: on the slope under Cerro Colorado, the red hill seen from most of the city, with the lights of San Diego beyond left field; the outfield wall is painted over by a different local muralist every season | Mexicali Cachanillas | Ensenada Vaquitas | San Luis Río Colorado Datileros |
| 2016 | Reykjavík Puffins (RVK) | Western Seas | Laugardalur Ballpark, 24,000: in the valley where the city once washed its clothes in the hot springs; the field is heated from below by the same water, so steam lies over the outfield on cold nights, and in June no lights are needed at all | Akureyri Herring Girls | Selfoss Hot Springs | Húsavík Humpbacks |
| 2019 | Georgetown Harpies (GUY) | Northern Cone | Demerara Koker Ground, 25,000: behind the sea wall at the mouth of the Demerara, on ground that lies below the high tide; an old koker, the wooden sluice gate that lets the city drain, stands past the right-field corner, and the wall there is the height of the sea wall | Linden Bauxite Miners | New Amsterdam Stelling Hands | Bartica Pork-Knockers |
| 2019 | Port Moresby Raggianas (PTM) | Oceania | Fairfax Harbour Ground, 27,000: above Fairfax Harbour, with the stilt houses of Hanuabada in sight past left field; the hills around it are brown through the dry season and green within a week of the first rain, and the crowd comes in the colors of its own province | Lae Garamuts | Goroka Mudmen | Madang Flying Foxes |
| 2022 | Quebec City Voltigeurs (QUE) | Northeast | Stade de la Pointe-aux-Lièvres, 34,000: in a bend of the Saint-Charles River, in the lower town, with the cliff and the walls of the old city up behind third base; right field is cut short by the river bank, behind a 16-foot wall of grey stone like the ramparts | Saguenay Bleuets | Rimouski Phares | Shawinigan Turbines |
| 2022 | Yangon Pagodas (YGN) | Southeast Asia | Kandawgyi Ground, 33,000: on the shore of Kandawgyi, the royal lake, with the gold spire of the Shwedagon in sight over the first-base roof; the outfield is slow and heavy through the monsoon, and a teak boardwalk runs behind the low fence in right | Mandalay Puppeteers | Mawlamyine Pomelos | Taunggyi Fire Balloons |
| 2025 | Kingston Doctorbirds (KGN) | Caribbean | Cross Roads Ground, 33,000: at Cross Roads, between downtown and uptown, with the Blue Mountains filling the sky past center field; the sea breeze the city calls the Doctor comes up off the harbor every afternoon and blows out toward them, and the 12-foot fence in center and right-center is there to keep it honest | Montego Bay Snappers | Mandeville Pimentos | Port Antonio Tallymen |
| 2025 | Tunis Carthaginians (TNS) | Mediterranean | Stade du Lac, 34,000: on the shore of the Lake of Tunis, between the old city and the hills of Carthage, with flamingos on the shallow water past right field in winter; the outfield fence is one long even curve, like the round war harbor of the Carthaginians | Sfax Olive Pressers | Kairouan Makrouds | Bizerte Sardines |
| 2028 | Córdoba Serranos (CBA) | Southern Cone | Estadio La Cañada, 35,000: named for the Cañada, the stream that runs through the middle of the city between high stone walls; the 14-foot wall in right is built of the same pale stone, and the Sierras Chicas stand blue behind home plate at sunset | Río Cuarto Domadores | Villa María Lecheros | Alta Gracia Relojeros |
| 2028 | Praia Mornas (PRI) | Africa | Estádio do Platô, 30,000: below the Plateau, the old town on its flat-topped rock, with the Atlantic beyond right field; the northeast trade wind blows in from left most of the year, and in winter it carries dust from the Sahara | Mindelo Coladeiras | Assomada Batuqueiras | São Filipe Cafeeiros |

## The 1969 realignment

Clubs in each division once all 240 have joined; *italic* clubs are still to come in 1969.

### Americas

| Division | Clubs |
|---|---|
| Northeast | New York Yankees, Philadelphia Phillies, Montreal Expos, Boston Red Sox, Toronto Blue Jays, Brooklyn Robins (first the Brooklyn Bridegrooms), Buffalo Bisons, Rochester Lilacs, Newark Peppers, *Halifax Bluenoses (1984)*, *Ottawa Lynx (1991)*, *Quebec City Voltigeurs (2022)* |
| Great Lakes | Detroit Tigers, Chicago White Sox, Pittsburgh Pirates, Milwaukee Brewers, Cleveland Guardians, Indianapolis Racers, Minnesota Twins, Cincinnati Reds (first the Cincinnati Red Stockings), Winnipeg Grain Kings, Chicago Whales, *Columbus Clippers (1974)*, *Toledo Mud Hens (1982)* |
| Heartland | St. Louis Cardinals, Omaha Storm Chasers, Kansas City Royals, Nashville Sounds, New Orleans Pelicans, Oklahoma City Comets, Louisville Sluggers, Memphis Chicks, Little Rock Pinnacles, *Knoxville Smokies (1970)*, *Tulsa Drillers (1977)*, *Birmingham Barons (1985)* |
| Atlantic Coast | Washington Nationals, Raleigh Oaks, Charlotte Knights, Baltimore Orioles, Richmond Flying Squirrels, Miami Marlins, Tampa Bay Rays, Atlanta Braves, Charleston Palmettos, *Savannah Privateers (1975)*, *Jacksonville Suns (1979)*, *Orlando Manatees (1993)* |
| Southwest | Austin Bats, Dallas Rangers, Houston Astros, San Antonio Missions, Amarillo Armadillos, Denver Grizzlies, Phoenix Firebirds, Boise Spuds, *Salt Lake City Trappers (1980)*, *Albuquerque Roadrunners (1996)*, *Las Vegas High Rollers (1998)*, *El Paso Chihuahuas (2007)* |
| Pacific | Seattle Mariners, Vancouver Canadians, Los Angeles Dodgers, San Diego Padres, San Francisco Giants, Hollywood Stars, Portland Beavers, Edmonton Klondikers, Oakland Acorns, Calgary Broncs, *Victoria Orcas (2013)*, *Anchorage Midnight Suns (2030)* |
| Mexico | Torreón Algodoneros, Hermosillo Naranjeros, Guadalajara Mariachis, Mexico City Diablos Rojos, Monterrey Sultanes, Puebla Pericos, Chihuahua Revolucionarios, Veracruz Jarochos, Mérida Henequeneros, Mazatlán Faroleros, *Culiacán Tomateros (1972)*, *Tijuana Toros (2016)* |
| Caribbean | Panama City Canaleros, San Juan Senadores, Havana Industriales, Managua Volcanes, Santo Domingo Tigres, Havana Almendares Alacranes, Santiago de los Caballeros Cibaeños, Guatemala City Quetzales, San José Cafetaleros, *Willemstad Flamingos (1990)*, *San Pedro de Macorís Estrellas (2001)*, *Kingston Doctorbirds (2025)* |
| Northern Cone | Caracas Leones, Barranquilla Caimanes, Maracaibo Águilas, Bogotá Libertadores, Lima Incas, Valencia Navegantes, Port of Spain Steelpans, Medellín Paisas, *Guayaquil Astilleros (1995)*, *La Paz Alturas (2005)*, *Paramaribo Toucans (2010)*, *Georgetown Harpies (2019)* |
| Southern Cone | Buenos Aires Gauchos, São Paulo Jaguares, Rio de Janeiro Cariocas, Montevideo Charrúas, Santiago Huasos, Porto Alegre Farrapos, Rosario Canallas, Belo Horizonte Mineiros, *Asunción Guaraníes (1988)*, *Curitiba Pinheiros (2004)*, *Ushuaia Fueguinos (2012)*, *Córdoba Serranos (2028)* |

### World

| Division | Clubs |
|---|---|
| Western Seas | Barcelona Blaugrana, Lisbon Caravels, Porto Dragões, Madrid Blancos, Sevilla Naranjas, Valencia Ratpenats, Bordeaux Vignerons, Madrid Gatos, Casablanca Atlas, Algiers Fennecs, *Reykjavík Puffins (2016)*, Marseille Corsairs (from 1978) |
| Atlantic Europe | Manchester Bees, Dublin Shamrocks, London Monarchs, Paris Musketeers, Amsterdam Ajax, Glasgow Thistles, Edinburgh Unicorns, London Ravens, Cologne Heinzels, Liverpool Liverbirds, *Paris Gargoyles (1979)*, *Brussels Atoms (2001)* |
| Central Europe | Zurich Gnomes, Munich Monks, Prague Golems, Berlin Bears, Vienna Waltz, Hamburg Hanseatics, St. Petersburg Horsemen, Copenhagen Vikings, Stockholm Crowns, *Moscow Cosmonauts (1990)*, *Warsaw Sirens (1995)*, Oslo Trolls (from 1978) |
| Mediterranean | Athens Olympians, Milan Vipers, Naples Vesuvians, Cairo Pharaohs, Rome Gladiators, Istanbul Janissaries (first the Constantinople Janissaries), Rome Eagles, Belgrade Wolves, Tel Aviv Sabras, *Bucharest Haiduks (1985)*, *Budapest Hussars (1991)*, *Tunis Carthaginians (2025)* |
| Japan | Yokohama BayStars, Tokyo Swallows, Fukuoka Hawks, Sapporo Fighters, Osaka Buffaloes, Kobe Blue Wave, Tokyo Kyojin, Shizuoka Fujiyamas, Nagoya Shachi, Hiroshima Carp, *Matsuyama Mandarins (1977)*, *Sendai Crescents (2030)* |
| East Asia | Pyongyang Supreme Leaders, Busan Seagulls, Shanghai Dragons, Taipei Brothers, Seoul Heroes, Hong Kong Junks, Peking Phoenix, Kaohsiung Whales, *Daegu Thunder (1982)*, *Chengdu Pandas (1984)*, *Ulaanbaatar Khans (1996)*, *Guangzhou Rams (2004)* |
| Southeast Asia | Singapore Merlions, Jakarta Komodos, Bangkok Elephants, Manila Typhoons, Calcutta Royal Bengals, Ho Chi Minh City Rivermen (first the Saigon Rivermen), Kuala Lumpur Harimau, Surabaya Sharks, Davao Durians, *Chennai Catamarans (1998)*, *Phnom Penh Nagas (2005)*, *Yangon Pagodas (2022)* |
| Africa | Cape Town Penguins, Accra Black Stars, Lagos Lions, Nairobi Runners, Johannesburg Goldminers, Dakar Baobabs, Kinshasa Leopards (first the Léopoldville Leopards), Abidjan Lagunaires, Addis Ababa Walias, *Dar es Salaam Dhows (2007)*, *Kampala Cranes (2012)*, *Praia Mornas (2028)* |
| Indian Ocean | Doha Pearls, Abu Dhabi Oryx, Dubai Falcons, Riyadh Stallions, Mumbai Monsoon, Tehran Simurghs, Delhi Rajas, *Dhaka Rickshaws (1970)*, *Karachi Kings (1972)*, *Colombo Cobras (1988)*, *Baghdad Scribes (2010)*, *Bangalore Blasters (2013)* |
| Oceania | Melbourne Aces, Brisbane Bandits, Sydney Blue Sox, Auckland Tuatara, Perth Heat, Adelaide Magpies, Sydney Waratahs, Wellington Gales, *Hagåtña Coconut Crabs (1974)*, *Suva Iguanas (1980)*, *Honolulu Islanders (1993)*, *Port Moresby Raggianas (2019)* |

## Clubs that change division

| Season | Club | From | To | Why |
|---|---|---|---|---|
| 1978 | Oslo Trolls | Western Seas | Central Europe | to Stockholm and Copenhagen, its Nordic neighbors |
| 1978 | Marseille Corsairs | Mediterranean | Western Seas | up the coast from Barcelona, with Bordeaux and Algiers |

## Name changes

From `data/renames.json`: rare, and never the classic clubs.

| Season | New name | Why |
|---|---|---|
| 1910 | Cincinnati Reds | the old name shortened, as fans and newspapers already said it |
| 1914 | Brooklyn Robins | a new name for a new era, as the real Brooklyn club took that year |
| 1915 | Petrograd Horsemen | at war with Germany, Russia in 1914 gave its capital a Russian name in place of a German-sounding one |
| 1919 | Vienna Waltz | the Habsburg monarchy fell in November 1918 and Austria became a republic |
| 1924 | Leningrad Horsemen | the city was renamed for Lenin days after his death in January 1924 |
| 1930 | Istanbul Janissaries | the city's name became Istanbul abroad too in 1930 |
| 1938 | Ciudad Trujillo Tigres | the dictator Rafael Trujillo had the capital named after himself in January 1936; the club follows two seasons later |
| 1954 | Cincinnati Redlegs | the Red Scare: nobody wanted to be called a Red |
| 1959 | Cincinnati Reds | the scare passed and the old name came back |
| 1962 | Santo Domingo Tigres | Trujillo was killed in May 1961 and the city took its old name back that November |
| 1968 | Kinshasa Leopards | Mobutu gave the capital its Lingala name, Kinshasa, in 1966 as part of Africanizing colonial place names; the club follows two seasons later (Sonny, December 2026) |
| 1977 | Ho Chi Minh City Rivermen | the government of the reunified Vietnam renamed the city in July 1976 |
| 1992 | St. Petersburg Horsemen | in 1991 the city voted to take its old name back as the Soviet Union came apart |
