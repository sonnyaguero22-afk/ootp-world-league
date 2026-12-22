# Stadium plan

How each club's home changes over the years, as in real baseball: most clubs expand and modernize the park they have, a few keep one great park forever (lifers, like Fenway or Wrigley), others move into a new park in most eras. Lights for night games arrive in the 1930s and 1940s. From 1937 many clubs move their deep fences in, as real ones did; a few never do. Fixed per club (seeded), like the logo rebrands. An expansion club gets its own plan on the first import after it joins (`stadium-seed.js`).

Enter each change in OOTP (the autopilot does it from `autopilot/offseason.json`, see AUTOPILOT.md; or by hand: Commissioner Mode, the team's ballpark: name, capacity, dimensions for a new park) in the offseason before the season listed. The site picks it up from the next dump and keeps the earlier park in its history.

Club legends go with the club: each park holds the club's Hall of Fame gallery and statues (`hof.js`), which move to a new park when it opens; `autopilot/offseason.json` lists them as `legends` on each new park. When naming a future park or part of one, a club legend already in its hall is a good name.

Club kinds: 22 lifers, 110 traditional, 56 movers.

| Season | Club | Change | Park | Capacity | Notes |
|---|---|---|---|---|---|
| 1889 | Bangkok Elephants | New ballpark | Bangkok Base Ball Grounds | 3,300 | first grandstand park: a new home |
| 1889 | Charlotte Knights | New ballpark | Charlotte Base Ball Grounds | 3,400 | first grandstand park: a new home |
| 1889 | Guadalajara Mariachis | New ballpark | Parque Mariachis | 3,900 | first grandstand park: a new home |
| 1889 | Houston Astros | New ballpark | Houston Base Ball Grounds | 3,500 | first grandstand park: a new home |
| 1889 | Munich Monks | New ballpark | Monks-Platz | 3,700 | first grandstand park: a new home |
| 1889 | Panama City Canaleros | New ballpark | Parque Canaleros | 3,800 | first grandstand park: a new home |
| 1889 | Philadelphia Phillies | New ballpark | Philadelphia Base Ball Grounds | 3,800 | first grandstand park: a new home |
| 1889 | São Paulo Jaguares | New ballpark | Parque Jaguares | 3,400 | first grandstand park: a new home |
| 1889 | Yokohama BayStars | New ballpark | Yokohama Kyūjō | 3,700 | first grandstand park: a new home |
| 1890 | Barcelona Blaugrana | New ballpark | Camp de Gràcia | 3,300 | first grandstand park: squeezed into one block of the new Eixample grid, with stone walls of the surrounding houses all the way round |
| 1890 | Fukuoka Hawks | New ballpark | Hakata Kyujo | 4,300 | first grandstand park: on reclaimed land by Hakata Bay: the old sea wall makes a short, tall left field |
| 1890 | Melbourne Aces | New ballpark | Yarra Park | 3,400 | first grandstand park: laid out on a cricket oval by the Yarra: a huge outfield, low picket fence and wide foul ground |
| 1890 | San Antonio Missions | New ballpark | San Pedro Springs Park | 3,400 | first grandstand park: built on the old picnic ground at San Pedro Springs; the spring creek behind right field means a short porch and a tall board fence |
| 1891 | Atlanta Braves | New ballpark | Piedmont Grounds | 3,800 | first grandstand park: laid out on the old exposition ground in Piedmont Park; a ravine in center field leaves a deep, uneven outfield |
| 1891 | Barranquilla Caimanes | New ballpark | Campo del Magdalena | 3,300 | first grandstand park: beside the Magdalena river wharves; the levee behind right field makes it short and high |
| 1891 | Boston Red Sox | New ballpark | Back Bay Grounds | 3,600 | first grandstand park: on filled marsh in the Back Bay; the rail yard behind left field keeps it short and walled high |
| 1891 | Detroit Tigers | Expansion | Comerica Park | 1,300 | new bleachers in the outfield |
| 1891 | Dublin Shamrocks | New ballpark | Jones's Road | 3,500 | first grandstand park: a city sports ground on Jones's Road by the Royal Canal; the canal bank behind left field rises steep and high |
| 1891 | Jakarta Komodos | New ballpark | Koningsplein Grounds | 3,900 | first grandstand park: on a corner of the vast Koningsplein field in Batavia: a low bamboo rail all round and room to run in left |
| 1891 | Lagos Lions | New ballpark | Race Course Grounds | 3,200 | first grandstand park: inside the Lagos race course; the track rail sets a long, even, low outfield |
| 1891 | Taipei Brothers | New ballpark | Dadaocheng Grounds | 3,900 | first grandstand park: by the tea warehouses of Dadaocheng on the Tamsui; a brick warehouse wall forms a close, tall right field |
| 1892 | Brisbane Bandits | New ballpark | Breakfast Creek Grounds | 3,500 | first grandstand park: on the river flats at Breakfast Creek: a long, low outfield that floods in the wet season |
| 1892 | London Monarchs | New ballpark | Lillie Bridge | 3,400 | first grandstand park: on the old Lillie Bridge athletics ground by the West London Railway; the cinder track left a deep, lopsided oval outfield |
| 1892 | Madrid Blancos | Expansion | Blancos Field | 1,500 | an expanded upper deck |
| 1892 | Raleigh Oaks | New ballpark | Pullen Park Grounds | 3,700 | first grandstand park: beside Pullen Park and the railroad cut; the tracks behind right field keep it short, with a tall board fence |
| 1892 | Vienna Waltz | New ballpark | Prater-Platz | 3,300 | first grandstand park: on the Prater meadows beside the chestnut avenue; a wall of old trees stands in for a short, tall left-field fence |
| 1893 | Hermosillo Naranjeros | New ballpark | Campo La Campana | 3,700 | first grandstand park: at the foot of the Cerro de la Campana; the hillside climbs behind center field, deep and walled with stone |
| 1893 | Milwaukee Brewers | New ballpark | Lloyd Street Grounds | 3,600 | first grandstand park: a tight lot on Lloyd Street hemmed in by brick breweries: short, tall fences down both lines |
| 1893 | Monterrey Sultanes | New ballpark | Parque Cerveceria | 4,000 | first grandstand park: beside the new Cuauhtemoc brewery under the Cerro de la Silla; dry air and a fair, even fence make it a hitters' park |
| 1893 | Omaha Storm Chasers | New ballpark | Vinton Street Grounds | 3,500 | first grandstand park: a wooden park on Vinton Street in south Omaha; the stockyard rail spur behind right field keeps it short behind a tall fence |
| 1893 | San Diego Padres | New ballpark | Old Town Grounds | 3,800 | first grandstand park: on the flats below Old Town; the sea breeze off the bay knocks down drives to left |
| 1893 | Shanghai Dragons | New ballpark | Hongkew Grounds | 3,100 | first grandstand park: on the Hongkew recreation ground north of Soochow Creek; the creek embankment makes a close, high left field |
| 1894 | Los Angeles Dodgers | New ballpark | Chutes Park | 3,200 | first grandstand park: inside the Chutes amusement grounds on Washington Street; the water-slide tower looms over a short, high left field |
| 1894 | Montreal Expos | New ballpark | Parc Sohmer | 3,300 | first grandstand park: in the Sohmer pleasure garden on the St. Lawrence; the river wall makes right field short, and the wind off the water knocks balls down |
| 1895 | Auckland Tuatara | New ballpark | Auckland Domain | 3,900 | first grandstand park: on the Domain cricket ground inside an old volcanic crater: banked earth all round a wide, round outfield |
| 1895 | Cape Town Penguins | New ballpark | Green Point Common | 3,700 | first grandstand park: on Green Point Common below Signal Hill; the south-easter blows fly balls out to left |
| 1895 | Chicago White Sox | New ballpark | South Side Grounds | 4,200 | first grandstand park: at 39th and Princeton on the South Side: low wooden fences round a vast outfield, a pitchers' park |
| 1895 | Lisbon Caravels | New ballpark | Campo Grande | 3,100 | first grandstand park: in the Campo Grande gardens on the city's northern edge; rows of trees make a deep, oddly angled left-center |
| 1895 | Minnesota Twins | New ballpark | Nicollet Grounds | 4,100 | first grandstand park: a cramped lot by Nicollet Avenue; a livery stable behind right field leaves one of the shortest porches anywhere |
| 1895 | Washington Nationals | New ballpark | Boundary Field | 4,200 | first grandstand park: on Florida Avenue at the city's old boundary; center field runs deep up the slope |
| 1896 | Amsterdam Ajax | New ballpark | Het Houten Stadion | 4,100 | first grandstand park: a wooden grandstand on reclaimed polder by the Middenweg; soft wet turf and a canal behind a short right field |
| 1896 | Barcelona Blaugrana | Expansion | Camp de Gràcia | 3,900 | new bleachers in the outfield |
| 1896 | Maracaibo Águilas | New ballpark | Campo Bella Vista | 3,700 | first grandstand park: in the Bella Vista district above the lake shore; the hot wind off Lake Maracaibo carries fly balls to left |
| 1896 | New Orleans Pelicans | New ballpark | Fair Grounds Base Ball Park | 3,400 | first grandstand park: inside the Fair Grounds racetrack on Gentilly Road; the track's rail cuts the corners short |
| 1896 | Pittsburgh Pirates | New ballpark | Exposition Park | 3,600 | first grandstand park: on the Allegheny riverbank below the Point; the outfield floods most springs and the fences sit far back |
| 1896 | Riyadh Stallions | New ballpark | Al-Batha Ground | 3,300 | first grandstand park: on the dry bed of Wadi al-Batha outside the town walls; a hard sand infield and the ball carries in the dry heat |
| 1896 | Tokyo Swallows | New ballpark | Shinbashi Kyujo | 3,800 | first grandstand park: by the Shinbashi railway yards where Japan's first club played; a tall wall against the rail embankment in short left |
| 1897 | Accra Black Stars | New ballpark | Victoriaborg Park | 3,800 | first grandstand park: on the Victoriaborg flats by the Christiansborg road; the breeze off the Gulf of Guinea blows in toward the plate |
| 1897 | Doha Pearls | New ballpark | Al-Bidda Ground | 3,500 | first grandstand park: by the old Al-Bidda fort on the bay shore; a hard coral-sand field and long fences |
| 1897 | Melbourne Aces | Expansion | Yarra Park | 4,200 | a second deck over the grandstand |
| 1897 | Mexico City Diablos Rojos | New ballpark | Parque Tívoli del Eliseo | 4,100 | first grandstand park: in the old Tívoli pleasure gardens off the Paseo de la Reforma; the thin air at 7,350 feet lifts fly balls |
| 1897 | Mumbai Monsoon | New ballpark | Esplanade Grounds | 3,700 | first grandstand park: on the Esplanade maidan beside the Fort's cricket pitches; monsoon-soaked turf and a deep, square outfield |
| 1897 | Nairobi Runners | New ballpark | Nairobi River Ground | 3,500 | first grandstand park: on the high plain by the Nairobi River, before the railway came; at 5,500 feet the ball carries |
| 1897 | Nashville Sounds | New ballpark | Sulphur Dell | 3,800 | first grandstand park: in the sulphur-spring hollow north of the Capitol; right field is short and runs up a steep embankment |
| 1897 | Paris Musketeers | New ballpark | Parc des Princes | 3,900 | first grandstand park: inside the new cycle track by the Bois de Boulogne; the banked track wraps the outfield and cuts the corners short |
| 1897 | Perth Heat | New ballpark | Esplanade Reserve | 3,400 | first grandstand park: on reclaimed land along the Swan River; the afternoon sea breeze, the Fremantle Doctor, blows in from right |
| 1897 | São Paulo Jaguares | Expansion | Parque Jaguares | 4,400 | new bleachers in the outfield |
| 1897 | Sevilla Naranjas | New ballpark | Prado de San Sebastián | 3,400 | first grandstand park: on the Prado de San Sebastián fairground beside the tobacco factory; a short left field against the factory wall |
| 1897 | Toronto Blue Jays | New ballpark | Hanlan's Point Grounds | 3,600 | first grandstand park: on Toronto Island, reached by ferry; the wind off the lake blows in from right field |
| 1898 | Abu Dhabi Oryx | New ballpark | Qasr al-Hosn Ground | 3,700 | first grandstand park: on the salt flats below the Qasr al-Hosn watchtower; a hard, flat field open to the sea wind |
| 1898 | Cairo Pharaohs | New ballpark | Gezira Ground | 3,700 | first grandstand park: on Gezira island in the Nile beside the sporting club's polo lawns; lush watered turf and a short left field by the river |
| 1898 | Cleveland Guardians | New ballpark | League Park | 3,300 | first grandstand park: at Lexington Avenue and East 66th, where the streetcar lines meet; a short right field behind a tall wooden wall |
| 1898 | Seoul Heroes | New ballpark | Hullyeonwon Ground | 3,300 | first grandstand park: on the old Hullyeonwon drill ground by the Dongdaemun gate; the city wall looms behind a short left field |
| 1898 | Taipei Brothers | Expansion | Dadaocheng Grounds | 4,900 | extra seats along the foul lines |
| 1899 | Dubai Falcons | New ballpark | Al-Shindagha Ground | 3,900 | first grandstand park: on the Shindagha spit at the mouth of the Creek; dhows ride at anchor beyond left field |
| 1899 | Havana Industriales | New ballpark | Almendares Park | 3,900 | first grandstand park: by the Almendares river next to the Quinta de los Molinos gardens; a deep, palm-lined outfield |
| 1899 | Johannesburg Goldminers | New ballpark | Wanderers Ground | 3,300 | first grandstand park: on the Wanderers' grounds by Park Station; at 5,750 feet the ball flies |
| 1899 | Los Angeles Dodgers | Expansion | Chutes Park | 3,900 | a second deck over the grandstand |
| 1899 | Milwaukee Brewers | Expansion | Lloyd Street Grounds | 4,400 | a second deck over the grandstand |
| 1899 | Omaha Storm Chasers | Expansion | Vinton Street Grounds | 4,600 | new bleachers in the outfield |
| 1899 | Raleigh Oaks | Expansion | Pullen Park Grounds | 4,100 | extra seats along the foul lines |
| 1899 | San Francisco Giants | New ballpark | Recreation Park | 3,800 | first grandstand park: at Eighth and Harrison; the cold wind off the bay knocks down fly balls, and right field is short |
| 1900 | Bangkok Elephants | Expansion | Bangkok Base Ball Grounds | 4,400 | new bleachers in the outfield |
| 1900 | Charlotte Knights | Expansion | Charlotte Base Ball Grounds | 3,800 | a second deck over the grandstand |
| 1900 | Chicago White Sox | Expansion | South Side Grounds | 5,300 | a second deck over the grandstand |
| 1900 | Prague Golems | New ballpark | Letná Ground | 3,400 | first grandstand park: on the Letná plain above the Vltava; the wind sweeps across the open plateau |
| 1900 | Richmond Flying Squirrels | New ballpark | Broad Street Park | 3,500 | first grandstand park: on West Broad Street by the streetcar barns; a short left field against the car barn wall |
| 1900 | San Diego Padres | Expansion | Old Town Grounds | 4,800 | a second deck over the grandstand |
| 1900 | São Paulo Jaguares | Expansion | Parque Jaguares | 5,200 | extra seats along the foul lines |
| 1900 | Tampa Bay Rays | New ballpark | Plant Field | 3,800 | first grandstand park: on the Tampa Bay Hotel grounds by the Hillsborough River, inside a racetrack; a vast center field |
| 1900 | Torreón Algodoneros | New ballpark | Campo del Ferrocarril | 4,000 | first grandstand park: beside the rail junction the town grew up around; a hard, sun-baked desert field |
| 1900 | Washington Nationals | Expansion | Boundary Field | 5,700 | new bleachers in the outfield |
| 1901 | Atlanta Braves | Expansion | Piedmont Grounds | 4,400 | extra seats along the foul lines |
| 1901 | Barranquilla Caimanes | Expansion | Campo del Magdalena | 3,700 | new bleachers in the outfield |
| 1901 | Brooklyn Robins | New ballpark | Washington Park | 4,300 | first grandstand park: by the Gowanus Canal, with smoke from the factories drifting over a short right field |
| 1901 | Buenos Aires Gauchos | New ballpark | Campo de Palermo | 3,300 | first grandstand park: in the Palermo woods beside the racecourse; wide, flat pampas turf and a deep left-center field |
| 1901 | Cincinnati Reds | New ballpark | Western Avenue Grounds | 4,000 | first grandstand park: in the brickyards of the West End; the outfield climbs a terrace to the fence |
| 1901 | Glasgow Thistles | New ballpark | Glasgow Green | 3,800 | first grandstand park: on the common by the Clyde, with washing lines and a high drying-green wall in left |
| 1901 | Hong Kong Junks | New ballpark | Happy Valley Ground | 3,300 | first grandstand park: inside the racecourse, with steep green hills on three sides and the rail of the track as the fence |
| 1901 | Istanbul Janissaries | New ballpark | Papazin Cayiri | 3,700 | first grandstand park: the Priest's Meadow at Kadikoy on the Asian shore, an open field reached by ferry |
| 1901 | Miami Marlins | New ballpark | Royal Palm Field | 4,100 | first grandstand park: on the Royal Palm Hotel grounds at the mouth of the Miami River; coconut palms ring the outfield and the bay breeze blows out to left |
| 1901 | New York Yankees | New ballpark | Manhattan Field | 3,500 | first grandstand park: under Coogan's Bluff at 155th Street, where fans watch free from the heights; a long center field and a short right |
| 1901 | Rio de Janeiro Cariocas | New ballpark | Campo de São Cristóvão | 4,200 | first grandstand park: the old parade ground of São Cristóvão, wide and flat, with sea air that holds the ball up |
| 1901 | Singapore Merlions | New ballpark | Padang Ground | 3,400 | first grandstand park: on the Padang between the cricket club and the sea; a low rope-and-board fence round a cricket-square outfield |
| 1901 | Taipei Brothers | Expansion | Dadaocheng Grounds | 6,300 | extra seats along the foul lines |
| 1901 | Vancouver Canadians | New ballpark | Powell Street Grounds | 3,600 | first grandstand park: on Powell Street by the sawmills and the harbor; a small city block with rain-heavy turf |
| 1902 | Austin Bats | New ballpark | Riverside Park | 3,200 | first grandstand park: on the flats by the Colorado River; live oaks along the left-field fence and bats over the outfield at dusk |
| 1902 | Baltimore Orioles | New ballpark | Union Park | 3,100 | first grandstand park: at Huntingdon Avenue and Barclay Street; a short left line behind a tall board fence, and grass left long for the bunt |
| 1902 | Barranquilla Caimanes | Expansion | Campo del Magdalena | 4,400 | new bleachers in the outfield |
| 1902 | Busan Seagulls | New ballpark | Choryang Ground | 4,400 | first grandstand park: on the Choryang hillside above the harbor; a tight field where the sea wind pushes flies back toward the plate |
| 1902 | Cape Town Penguins | Expansion | Green Point Common | 4,600 | new bleachers in the outfield |
| 1902 | Indianapolis Racers | New ballpark | Washington Street Grounds | 3,400 | first grandstand park: on West Washington Street by the White River; a vast center field where home runs are run out, not hit out |
| 1902 | Mexico City Diablos Rojos | Expansion | Parque Tívoli del Eliseo | 4,900 | an expanded upper deck |
| 1902 | Minnesota Twins | Expansion | Nicollet Grounds | 4,600 | an expanded upper deck |
| 1903 | Amsterdam Ajax | Expansion | Het Houten Stadion | 4,900 | a second deck over the grandstand |
| 1903 | Cairo Pharaohs | Expansion | Gezira Ground | 4,900 | a second deck over the grandstand |
| 1903 | Caracas Leones | New ballpark | Campo de El Paraíso | 4,200 | first grandstand park: in the fields of El Paraíso under the Ávila mountain; thin valley air, and a deep left-center gap |
| 1903 | Doha Pearls | Expansion | Al-Bidda Ground | 4,600 | extra seats along the foul lines |
| 1903 | Hermosillo Naranjeros | Expansion | Campo La Campana | 4,500 | extra seats along the foul lines |
| 1903 | Kansas City Royals | New ballpark | Exposition Driving Park | 4,000 | first grandstand park: inside an old trotting track on the east side; the infield of the track makes an outfield nobody can reach |
| 1903 | Kobe Blue Wave | New ballpark | Kyoryuchi Kyujo | 3,900 | first grandstand park: beside the old foreign settlement, squeezed between the harbor and the Rokko hills, with the sea wind blowing in from left |
| 1903 | Louisville Sluggers | New ballpark | Eclipse Park | 4,200 | first grandstand park: a short walk from the bat works, with a short right field that rewards a pulled ball |
| 1903 | Managua Volcanes | New ballpark | Campo del Malecón | 4,100 | first grandstand park: on the shore of Lake Managua with the volcanoes across the water; black volcanic sand on the base paths |
| 1903 | Manchester Bees | New ballpark | Belle Vue Ground | 3,600 | first grandstand park: at the Belle Vue pleasure gardens; an even, tidy oval, with fireworks over the lake after Saturday games |
| 1903 | Nairobi Runners | Expansion | Nairobi River Ground | 3,900 | an expanded upper deck |
| 1903 | Naples Vesuvians | New ballpark | Campo di Bagnoli | 3,700 | first grandstand park: by the sea at Bagnoli, west of the city; a sandy field tucked between the railway and the beach |
| 1903 | Panama City Canaleros | Expansion | Parque Canaleros | 4,300 | extra seats along the foul lines |
| 1903 | Riyadh Stallions | Expansion | Al-Batha Ground | 3,900 | an expanded upper deck |
| 1903 | San Juan Senadores | New ballpark | Parque de Puerta de Tierra | 3,900 | first grandstand park: on the narrow neck outside the old city walls; the Atlantic trade wind blows in from left field |
| 1903 | Santo Domingo Tigres | New ballpark | Campo del Ozama | 3,600 | first grandstand park: above the Ozama River by the old colonial walls; a short left field with a high coral-stone wall |
| 1903 | Seoul Heroes | Expansion | Hullyeonwon Ground | 3,800 | new bleachers in the outfield |
| 1903 | St. Louis Cardinals | New ballpark | Vandeventer Lot | 3,800 | first grandstand park: on the Vandeventer Avenue streetcar line; a huge center field and a beer garden in play down the right-field side |
| 1903 | Sydney Blue Sox | New ballpark | Moore Park | 4,100 | first grandstand park: on the common beside the tram sheds; a picket fence round a wide cricket oval |
| 1904 | Berlin Bears | New ballpark | Tempelhofer Feld | 3,100 | first grandstand park: on the parade ground south of the city; flat and windswept, with the widest outfield in Central Europe |
| 1904 | Dallas Rangers | New ballpark | Gaston Park | 3,000 | first grandstand park: at the State Fair grounds east of town; baked prairie clay, and a hot south wind that carries balls to left-center |
| 1904 | Havana Industriales | Expansion | Almendares Park | 4,400 | an expanded upper deck |
| 1904 | Lagos Lions | Expansion | Race Course Grounds | 3,800 | an expanded upper deck |
| 1904 | Manila Typhoons | New ballpark | Luneta Ground | 3,300 | first grandstand park: on the Luneta by Manila Bay, beside the bandstand; the sunset sits right in the batter's eyes |
| 1904 | Milwaukee Brewers | Expansion | Lloyd Street Grounds | 5,400 | new bleachers in the outfield |
| 1904 | Munich Monks | Expansion | Monks-Platz | 4,600 | a second deck over the grandstand |
| 1904 | Rome Gladiators | New ballpark | Campo dei Prati | 3,400 | first grandstand park: in the Prati meadows by the Tiber, with the dome of St. Peter's beyond left field |
| 1904 | San Diego Padres | Expansion | Old Town Grounds | 5,600 | an expanded upper deck |
| 1904 | Sapporo Fighters | New ballpark | Nakajima Kyujo | 3,300 | first grandstand park: in Nakajima Park beside the pond; snow on the outfield banks until April |
| 1905 | Abu Dhabi Oryx | Expansion | Qasr al-Hosn Ground | 4,800 | a second deck over the grandstand |
| 1905 | Accra Black Stars | Expansion | Victoriaborg Park | 4,900 | a second deck over the grandstand |
| 1905 | Detroit Tigers | New ballpark | Haymarket Grounds | 4,200 | first grandstand park: on the old haymarket at Michigan and Trumbull; cobblestones under thin topsoil send ground balls on wild hops |
| 1905 | Fukuoka Hawks | Expansion | Hakata Kyujo | 4,900 | new bleachers in the outfield |
| 1905 | Madrid Blancos | New ballpark | Campo del Hipódromo | 4,100 | first grandstand park: beside the racecourse at the top of the Castellana; high, dry air off the sierra carries the ball to left |
| 1905 | Marseille Corsairs | New ballpark | Terrain du Prado | 3,700 | first grandstand park: at the end of the Prado avenue by the sea; the mistral blows straight out to center on dry days |
| 1905 | Milan Vipers | New ballpark | Campo del Trotter | 3,500 | first grandstand park: on the trotting track by the old central station; the curve of the track pulls right field in and leaves left long |
| 1905 | Porto Dragões | New ballpark | Campo da Arrábida | 3,800 | first grandstand park: on a terrace above the mouth of the Douro; the Atlantic wind blows in from left and knocks fly balls down |
| 1905 | Puebla Pericos | New ballpark | Campo de los Fuertes | 3,600 | first grandstand park: on the hill of the forts of Loreto and Guadalupe, 7,000 feet up, where fly balls carry in the thin air |
| 1905 | Pyongyang Supreme Leaders | New ballpark | Taedong Gate Grounds | 4,200 | first grandstand park: inside the old city wall by the Taedong Gate; the stone wall itself stands behind right field |
| 1905 | Valencia Ratpenats | New ballpark | Camp del Turia | 3,600 | first grandstand park: on the bank of the Turia among the orange groves, flat and soft underfoot after rain |
| 1906 | Athens Olympians | New ballpark | Faliro Ground | 3,900 | first grandstand park: by the sea at Faliro, at the end of the steam railway; the afternoon breeze off the gulf blows in from center |
| 1906 | Brisbane Bandits | Expansion | Breakfast Creek Grounds | 4,200 | extra seats along the foul lines |
| 1906 | Cincinnati Reds | Expansion | Western Avenue Grounds | 5,200 | new bleachers in the outfield |
| 1906 | Dublin Shamrocks | Expansion | Jones's Road | 4,700 | an expanded upper deck |
| 1906 | Maracaibo Águilas | Expansion | Campo Bella Vista | 4,300 | extra seats along the foul lines |
| 1906 | Mumbai Monsoon | Expansion | Esplanade Grounds | 4,100 | new bleachers in the outfield |
| 1906 | New Orleans Pelicans | Expansion | Fair Grounds Base Ball Park | 4,300 | new bleachers in the outfield |
| 1906 | Oklahoma City Comets | New ballpark | Colcord Park | 3,900 | first grandstand park: open prairie by the North Canadian River; the south wind blows out to left all summer |
| 1906 | Osaka Buffaloes | New ballpark | Tennoji Kyujo | 3,500 | first grandstand park: on the grounds of the 1903 National Industrial Exposition at Tennoji; an even outfield on the old exhibition lawns |
| 1906 | Pittsburgh Pirates | Expansion | Exposition Park | 4,700 | an expanded upper deck |
| 1906 | Seattle Mariners | New ballpark | Madison Park Grounds | 3,900 | first grandstand park: at the end of the cable car line on Lake Washington; right field stops short at the lake shore behind a tall screen |
| 1906 | Zurich Gnomes | New ballpark | Hardau-Platz | 3,800 | first grandstand park: beside the Hardau cycling track; the banked track leaves the corners short and the center deep |
| 1907 | Brooklyn Robins | Expansion | Washington Park | 5,900 | new bleachers in the outfield |
| 1907 | Buffalo Bisons | New ballpark | Olympic Park | 4,100 | first grandstand park: at Michigan and Ferry, with a short right field and a wind off Lake Erie that turns in the sixth inning |
| 1907 | Doha Pearls | Expansion | Al-Bidda Ground | 5,600 | extra seats along the foul lines |
| 1907 | Glasgow Thistles | Expansion | Glasgow Green | 5,000 | extra seats along the foul lines |
| 1907 | Hamburg Hanseatics | New ballpark | Heiligengeistfeld | 4,100 | first grandstand park: the Holy Ghost Field by St. Pauli, shared with the Dom fair, whose rides stand beyond the outfield |
| 1907 | Houston Astros | Expansion | Houston Base Ball Grounds | 4,100 | new bleachers in the outfield |
| 1907 | Mexico City Diablos Rojos | Expansion | Parque Tívoli del Eliseo | 6,500 | a second deck over the grandstand |
| 1907 | Monterrey Sultanes | Expansion | Parque Cerveceria | 4,500 | a second deck over the grandstand |
| 1907 | Prague Golems | Expansion | Letná Ground | 4,000 | an expanded upper deck |
| 1907 | San Antonio Missions | Expansion | San Pedro Springs Park | 5,200 | a second deck over the grandstand |
| 1907 | San Francisco Giants | Expansion | Recreation Park | 4,300 | a second deck over the grandstand |
| 1907 | Yokohama BayStars | Expansion | Yokohama Kyūjō | 4,100 | extra seats along the foul lines |
| 1908 | Bangkok Elephants | Expansion | Bangkok Base Ball Grounds | 5,300 | a second deck over the grandstand |
| 1908 | Johannesburg Goldminers | Expansion | Wanderers Ground | 4,100 | a second deck over the grandstand |
| 1908 | Rio de Janeiro Cariocas | Expansion | Campo de São Cristóvão | 5,700 | a second deck over the grandstand |
| 1908 | Tokyo Swallows | Expansion | Shinbashi Kyujo | 5,000 | an expanded upper deck |
| 1909 | Hong Kong Junks | Expansion | Happy Valley Ground | 4,400 | new bleachers in the outfield |
| 1909 | Indianapolis Racers | Expansion | Washington Street Grounds | 4,200 | new bleachers in the outfield |
| 1909 | Kansas City Royals | Expansion | Exposition Driving Park | 4,400 | new bleachers in the outfield |
| 1909 | Leningrad Horsemen | New ballpark | Krestovsky Field | 25,700 | steel and concrete: on Krestovsky Island in the Neva, where summer games finish in the white nights |
| 1909 | Louisville Sluggers | Expansion | Eclipse Park | 5,500 | new bleachers in the outfield |
| 1909 | Manila Typhoons | New ballpark | Wallace Field | 23,900 | steel and concrete: between the old walls of Intramuros and the bay; the sea breeze holds up fly balls to left |
| 1909 | Miami Marlins | Expansion | Royal Palm Field | 4,900 | new bleachers in the outfield |
| 1909 | Paris Musketeers | New ballpark | Stade de Vincennes | 24,800 | steel and concrete: at the edge of the Bois de Vincennes; a symmetrical field inside a running track |
| 1909 | Raleigh Oaks | New ballpark | Oakwood Park | 23,100 | steel and concrete: among the oaks east of the Capitol; one old oak was left standing just outside the left-center wall |
| 1909 | Richmond Flying Squirrels | New ballpark | Boulevard Field | 23,400 | steel and concrete: out on the Boulevard by the railway cut; a taller right field wall keeps balls off the tracks |
| 1909 | Rochester Lilacs | New ballpark | Bay Street Park | 21,100 | steel and concrete: near the lilac slopes of Highland Park, with hedges along both foul lines |
| 1909 | Santo Domingo Tigres | Expansion | Campo del Ozama | 4,400 | an expanded upper deck |
| 1909 | Sevilla Naranjas | New ballpark | Campo de Tablada | 22,800 | steel and concrete: on the Tablada meadows below the city; dry heat and a hard infield make it a park for line drives |
| 1909 | St. Louis Cardinals | New ballpark | Grand Avenue Park | 25,400 | steel and concrete: on Grand Avenue at Dodier Street; the streetcar yard behind right field keeps that corner short |
| 1909 | Tampa Bay Rays | Expansion | Plant Field | 4,900 | an expanded upper deck |
| 1909 | Toronto Blue Jays | Expansion | Hanlan's Point Grounds | 4,400 | a second deck over the grandstand |
| 1909 | Vienna Waltz | Expansion | Prater-Platz | 3,700 | new bleachers in the outfield |
| 1910 | Adelaide Magpies | New ballpark | Jubilee Oval | 20,900 | steel and concrete: an oval by the Torrens, built for cricket, with a low picket fence at an even distance all around |
| 1910 | Cleveland Guardians | New ballpark | Lexington Avenue Park | 20,500 | steel and concrete: squeezed into the block at Lexington Avenue and East 66th; a forty-foot wall and screen guards the short right field |
| 1910 | Dubai Falcons | Expansion | Al-Shindagha Ground | 5,100 | new bleachers in the outfield |
| 1910 | Dublin Shamrocks | Expansion | Jones's Road | 5,600 | extra seats along the foul lines |
| 1910 | Fukuoka Hawks | Expansion | Hakata Kyujo | 6,100 | an expanded upper deck |
| 1910 | Guadalajara Mariachis | Expansion | Parque Mariachis | 4,900 | a second deck over the grandstand |
| 1910 | Hermosillo Naranjeros | New ballpark | Estadio de la Alameda | 23,900 | steel and concrete: beside the Alameda; desert air carries the ball, so the fences were set deep |
| 1910 | Istanbul Janissaries | Expansion | Papazin Cayiri | 4,900 | extra seats along the foul lines |
| 1910 | Kobe Blue Wave | Expansion | Kyoryuchi Kyujo | 5,300 | a second deck over the grandstand |
| 1910 | Lisbon Caravels | Expansion | Campo Grande | 3,800 | new bleachers in the outfield |
| 1910 | London Monarchs | Expansion | Lillie Bridge | 4,000 | a second deck over the grandstand |
| 1910 | Los Angeles Dodgers | Expansion | Chutes Park | 4,800 | a second deck over the grandstand |
| 1910 | Madrid Blancos | Expansion | Campo del Hipódromo | 5,400 | a second deck over the grandstand |
| 1910 | Managua Volcanes | Expansion | Campo del Malecón | 4,700 | new bleachers in the outfield |
| 1910 | Maracaibo Águilas | New ballpark | Estadio del Milagro | 23,200 | steel and concrete: on the lakefront at El Milagro; the afternoon wind off Lake Maracaibo blows in from right |
| 1910 | Melbourne Aces | Expansion | Yarra Park | 4,900 | an expanded upper deck |
| 1910 | Memphis Chicks | New ballpark | Red Elm Park | 20,900 | steel and concrete: named for the elm left standing by the grandstand; deep in left and very short in right |
| 1910 | Milan Vipers | New ballpark | Stadio del Sempione | 19,500 | steel and concrete: by the Arena in the Parco Sempione; a wide foul ground left from the old exhibition site |
| 1910 | Munich Monks | Expansion | Monks-Platz | 5,900 | extra seats along the foul lines |
| 1910 | Naples Vesuvians | Expansion | Campo di Bagnoli | 4,400 | a second deck over the grandstand |
| 1910 | Perth Heat | Expansion | Esplanade Reserve | 4,000 | extra seats along the foul lines |
| 1910 | Pyongyang Supreme Leaders | Expansion | Taedong Gate Grounds | 5,700 | new bleachers in the outfield |
| 1910 | Shanghai Dragons | Expansion | Hongkew Grounds | 3,700 | extra seats along the foul lines |
| 1910 | Sydney Blue Sox | New ballpark | Rushcutters Bay Ground | 27,900 | steel and concrete: on reclaimed land at Rushcutters Bay; a low fence and a deep center open to the harbour wind |
| 1910 | Vancouver Canadians | New ballpark | Athletic Park | 22,800 | steel and concrete: at the south end of the Granville bridge; sawmills behind right field leave a short porch under a tall wall |
| 1911 | Baltimore Orioles | Expansion | Union Park | 3,600 | an expanded upper deck |
| 1911 | Berlin Bears | New ballpark | Stadion Grunewald | 22,600 | steel and concrete: sunk into the infield of the Grunewald racecourse; a perfect, sheltered oval with no wind at field level |
| 1911 | Buenos Aires Gauchos | Expansion | Campo de Palermo | 3,700 | a second deck over the grandstand |
| 1911 | Doha Pearls | New ballpark | Al-Rumaila Ground | 21,600 | steel and concrete: on the flats at Al-Rumaila above the bay; sand drifts against a low fence, and the shamal blows toward right |
| 1911 | Glasgow Thistles | New ballpark | Clydeside Park | 23,700 | steel and concrete: between the river and the shipyards; cranes look in over a taller left field wall |
| 1911 | Houston Astros | Expansion | Houston Base Ball Grounds | 5,400 | a second deck over the grandstand |
| 1911 | Mexico City Diablos Rojos | New ballpark | Estadio de la Condesa | 23,600 | steel and concrete: on the old Condesa racecourse; deep fences all round to answer the thin air |
| 1911 | Nairobi Runners | Expansion | Nairobi River Ground | 5,100 | an expanded upper deck |
| 1911 | New Orleans Pelicans | Expansion | Fair Grounds Base Ball Park | 5,200 | an expanded upper deck |
| 1911 | Oklahoma City Comets | New ballpark | Belle Isle Field | 22,800 | steel and concrete: at the Belle Isle end of the streetcar line; a wide prairie outfield where the south wind rolls balls to the fence |
| 1911 | Porto Dragões | Expansion | Campo da Arrábida | 4,300 | an expanded upper deck |
| 1911 | Rome Gladiators | New ballpark | Stadio della Rondinella | 24,900 | steel and concrete: at the foot of the Parioli hills by the Via Flaminia; a steep bank behind center holds extra standing fans |
| 1911 | San Diego Padres | New ballpark | Balboa Field | 22,700 | steel and concrete: on the edge of the new Balboa Park; a canyon drops away behind the center field fence |
| 1911 | San Juan Senadores | New ballpark | Parque del Condado | 21,600 | steel and concrete: near the Condado lagoon; the trade wind off the Atlantic blows straight in from left |
| 1911 | Valencia Ratpenats | Expansion | Camp del Turia | 4,900 | a second deck over the grandstand |
| 1912 | Austin Bats | Expansion | Riverside Park | 3,900 | extra seats along the foul lines |
| 1912 | Bangkok Elephants | New ballpark | Sa Pathum Field | 23,700 | steel and concrete: on the racecourse meadows at Sa Pathum, ringed by canals; a wet, slow outfield in the rains |
| 1912 | Buffalo Bisons | Expansion | Olympic Park | 5,600 | new bleachers in the outfield |
| 1912 | Busan Seagulls | Expansion | Choryang Ground | 5,400 | a second deck over the grandstand |
| 1912 | Charlotte Knights | Expansion | Charlotte Base Ball Grounds | 5,100 | new bleachers in the outfield |
| 1912 | Cincinnati Reds | New ballpark | Queen City Field | 22,600 | steel and concrete: on the old West End brickyard; the ground still rises to the fence in left, so fielders run uphill |
| 1912 | Dakar Baobabs | New ballpark | Terrain du Plateau | 19,600 | steel and concrete: on the Plateau at the tip of the Cape Verde peninsula, with trade winds blowing across from left |
| 1912 | Dallas Rangers | New ballpark | Trinity Field | 22,200 | steel and concrete: across the viaduct in the Trinity bottoms; the levee runs behind left field |
| 1912 | Jakarta Komodos | Expansion | Koningsplein Grounds | 5,200 | a second deck over the grandstand |
| 1912 | Manchester Bees | Expansion | Belle Vue Ground | 4,300 | a second deck over the grandstand |
| 1912 | Milwaukee Brewers | New ballpark | Menomonee Field | 24,200 | steel and concrete: in the Menomonee Valley below the breweries; both corners are short, and the gaps run deep |
| 1912 | Montevideo Charrúas | New ballpark | Parque Capurro | 23,000 | steel and concrete: in the park of Capurro above the bay, with the Cerro and its fortress in view past center field |
| 1912 | New York Yankees | New ballpark | Harlem River Field | 24,800 | steel and concrete: on landfill by the Harlem River; a vast left-center and a short right field that suits left-handed hitters |
| 1912 | Osaka Buffaloes | New ballpark | Sakuranomiya Kyujo | 20,400 | steel and concrete: on the river bank at Sakuranomiya; cherry trees stand along the outfield fence and bloom in the first weeks of the season |
| 1912 | Puebla Pericos | Expansion | Campo de los Fuertes | 5,000 | new bleachers in the outfield |
| 1912 | San Antonio Missions | New ballpark | Mission Road Park | 20,500 | steel and concrete: on the road to the missions south of town; a limestone wall in right, and shade on only one side |
| 1912 | São Paulo Jaguares | New ballpark | Estádio da Ponte Grande | 23,000 | steel and concrete: beside the Tietê at the Ponte Grande, next to the rowing clubs; heavy river air keeps fly balls in the park |
| 1912 | Seattle Mariners | New ballpark | Rainier Valley Park | 25,500 | steel and concrete: on the Rainier Valley car line; a wooded hillside crowds right field, and the mountain shows beyond center on clear days |
| 1913 | Auckland Tuatara | Expansion | Auckland Domain | 4,600 | an expanded upper deck |
| 1913 | Brooklyn Robins | New ballpark | Flatbush Field | 25,200 | steel and concrete: among the new row houses of Flatbush; deep in left, with an angled eighteen-foot wall close in right |
| 1913 | Detroit Tigers | Expansion | Haymarket Grounds | 5,800 | new bleachers in the outfield |
| 1913 | Edinburgh Unicorns | New ballpark | Powderhall Park | 22,400 | steel and concrete: by the Water of Leith, on the old gunpowder ground, with a running track around the field |
| 1913 | Indianapolis Racers | Expansion | Washington Street Grounds | 5,300 | extra seats along the foul lines |
| 1913 | Johannesburg Goldminers | Expansion | Wanderers Ground | 5,300 | new bleachers in the outfield |
| 1913 | Kansas City Royals | Expansion | Exposition Driving Park | 5,200 | new bleachers in the outfield |
| 1913 | Minnesota Twins | New ballpark | Lake Street Park | 24,200 | steel and concrete: on the Lake Street car line; a 25-foot wall stands over a very short right field |
| 1913 | Seoul Heroes | New ballpark | Yongsan Stadium | 21,200 | steel and concrete: on the plain at Yongsan below Namsan; cold spring wind off the Han River blows in from center |
| 1913 | Tampa Bay Rays | Expansion | Plant Field | 5,600 | extra seats along the foul lines |
| 1913 | Torreón Algodoneros | New ballpark | Estadio del Nazas | 23,000 | steel and concrete: by the dry bed of the Nazas; desert heat and a rock-hard infield make it a park for triples |
| 1913 | Winnipeg Grain Kings | New ballpark | Happyland Park | 21,200 | steel and concrete: beside the Happyland amusement park, wide open to the prairie wind |
| 1914 | Atlanta Braves | New ballpark | Ponce Springs Park | 23,800 | steel and concrete: in the hollow by the Ponce de Leon springs; the railroad embankment behind right is close and steep |
| 1914 | Barcelona Blaugrana | Expansion | Camp de Gràcia | 4,900 | new bleachers in the outfield |
| 1914 | Cairo Pharaohs | Expansion | Gezira Ground | 5,800 | a second deck over the grandstand |
| 1914 | Hamburg Hanseatics | New ballpark | Alsterstadion | 23,900 | steel and concrete: near the Outer Alster; damp wind off the lake blows in from left field |
| 1914 | Havana Industriales | New ballpark | Parque del Cerro | 21,200 | steel and concrete: in the Cerro district; heavy afternoon air and a deep center keep scores down |
| 1914 | Managua Volcanes | Expansion | Campo del Malecón | 6,300 | new bleachers in the outfield |
| 1914 | San Francisco Giants | New ballpark | Potrero Field | 23,600 | steel and concrete: at the foot of Potrero Hill; the summer wind off Twin Peaks pushes everything toward right |
| 1914 | Shanghai Dragons | New ballpark | Kiangwan Field | 22,700 | steel and concrete: out at Kiangwan beside the racecourse; a wide, flat field with room for carriages along the foul lines |
| 1914 | Singapore Merlions | New ballpark | Balestier Ground | 22,400 | steel and concrete: on the Balestier plain, a former sugar estate; sudden rain leaves the outfield slow most evenings |
| 1914 | Washington Nationals | New ballpark | Seventh Street Park | 25,800 | steel and concrete: out Seventh Street at the end of the streetcar line; the center field fence bends in around a row of houses, and right field has a high wall |
| 1914 | Zurich Gnomes | New ballpark | Stadion Sihlfeld | 25,500 | steel and concrete: on the Sihlfeld west of the old town; thin hill air helps the ball, and the Uetliberg stands over left field |
| 1915 | Brisbane Bandits | New ballpark | Kangaroo Point Field | 21,800 | steel and concrete: on the Kangaroo Point peninsula with the river on three sides; the cliffs squeeze right field short |
| 1915 | Buenos Aires Gauchos | Expansion | Campo de Palermo | 4,600 | new bleachers in the outfield |
| 1915 | Caracas Leones | New ballpark | Parque Sabana Grande | 27,800 | steel and concrete: on the old coffee estates of Sabana Grande, east of the city; thin valley air carries the ball, and the Ávila stands over left field |
| 1915 | Dublin Shamrocks | New ballpark | Ballsbridge Field | 20,200 | steel and concrete: by the Dodder at Ballsbridge, beside the show grounds; soft wet turf and a cold wind from the bay |
| 1915 | Houston Astros | New ballpark | Buffalo Bayou Park | 24,300 | steel and concrete: in a bend of Buffalo Bayou; heavy Gulf air knocks down long flies, and the water runs close behind right field |
| 1915 | Monterrey Sultanes | New ballpark | Parque del Obispado | 26,800 | steel and concrete: below the Bishop's Palace on Obispado hill; the slope behind left field is held back by a high stone wall |
| 1915 | Mumbai Monsoon | New ballpark | Dadar Ground | 25,400 | steel and concrete: among the new garden streets of Dadar; palms ring the outfield, and the sea breeze blows in every afternoon |
| 1915 | Rio de Janeiro Cariocas | New ballpark | Estádio da Tijuca | 23,400 | steel and concrete: under the Tijuca forest; humid mountain air, quick afternoon storms, and a hillside of standing room past right |
| 1916 | Boston Red Sox | Expansion | Back Bay Grounds | 4,000 | a second deck over the grandstand |
| 1916 | Jakarta Komodos | Expansion | Koningsplein Grounds | 6,300 | an expanded upper deck |
| 1916 | Louisville Sluggers | New ballpark | Beargrass Field | 21,400 | steel and concrete: beside Beargrass Creek; the creek bends in behind right field, so that fence is short and high |
| 1916 | Madrid Blancos | New ballpark | Estadio de la Castellana | 25,300 | steel and concrete: at the far end of the Castellana, open to the sierra; thin dry air, a high brick wall in left and a short line in right |
| 1916 | Manchester Bees | Expansion | Belle Vue Ground | 5,500 | an expanded upper deck |
| 1916 | Marseille Corsairs | Expansion | Terrain du Prado | 4,500 | an expanded upper deck |
| 1916 | Mexico City Diablos Rojos | Expansion | Estadio de la Condesa | 29,000 | an expanded upper deck |
| 1916 | Montreal Expos | Expansion | Parc Sohmer | 4,100 | new bleachers in the outfield |
| 1916 | Philadelphia Phillies | Expansion | Philadelphia Base Ball Grounds | 4,600 | new bleachers in the outfield |
| 1916 | Prague Golems | New ballpark | Stadion Vinohrady | 24,700 | steel and concrete: on the slope of the old royal vineyards at Vinohrady; a terrace wall runs close behind left field, and right opens out downhill |
| 1916 | Riyadh Stallions | New ballpark | Manfuhah Ground | 25,400 | steel and concrete: among the palm groves of Manfuhah south of the walls; hot dry air carries the ball, so the fences stand deep |
| 1916 | Sapporo Fighters | New ballpark | Maruyama Kyujo | 25,000 | steel and concrete: in the trees at the foot of Maruyama hill; cold, heavy spring air, with snow stacked past the fence into May |
| 1917 | Charlotte Knights | New ballpark | Dilworth Park | 22,500 | steel and concrete: out the trolley line in Dilworth; a red clay infield, pines beyond left, and the streetcar loop close behind right |
| 1917 | Melbourne Aces | New ballpark | Jolimont Park | 22,700 | steel and concrete: across the railway from the old Yarra Park oval at Jolimont; still a wide outfield, with a cold southerly and a sudden change of wind |
| 1917 | Milwaukee Brewers | Expansion | Menomonee Field | 31,800 | new bleachers in the outfield |
| 1917 | Nashville Sounds | Expansion | Sulphur Dell | 4,300 | an expanded upper deck |
| 1917 | Perth Heat | Expansion | Esplanade Reserve | 4,700 | a second deck over the grandstand |
| 1917 | Pyongyang Supreme Leaders | Expansion | Taedong Gate Grounds | 6,700 | new bleachers in the outfield |
| 1918 | Barcelona Blaugrana | New ballpark | Camp del Guinardó | 21,100 | steel and concrete: cut into the hillside at Guinardó; the bank behind left field is walled in stone, and the sea shows over right |
| 1918 | Cairo Pharaohs | New ballpark | Shubra Ground | 24,100 | steel and concrete: in the old palace gardens at Shubra; dry heat, a fast infield and acacias beyond an even fence |
| 1918 | Cape Town Penguins | New ballpark | Rondebosch Field | 23,100 | steel and concrete: under Devil's Peak at Rondebosch; the summer south-easter blows hard across the field from right to left |
| 1918 | Guadalajara Mariachis | New ballpark | Parque Agua Azul | 25,100 | steel and concrete: by the springs and willows of Agua Azul; high, dry air makes the ball jump, and the fences stand deep to answer it |
| 1918 | New Orleans Pelicans | New ballpark | Tulane Avenue Park | 24,400 | steel and concrete: on the back of town side of Tulane Avenue along the New Basin Canal; a tall billboard wall in right, and thick, wet air |
| 1919 | Athens Olympians | New ballpark | Goudi Field | 25,400 | steel and concrete: at Goudi under Mount Hymettus; bright, dry afternoons and a hard, quick outfield |
| 1919 | Austin Bats | New ballpark | Shoal Creek Park | 19,100 | steel and concrete: on the bank of Shoal Creek; a limestone bluff stands behind left field, and the bats come out over center at dusk |
| 1919 | Johannesburg Goldminers | New ballpark | Braamfontein Field | 21,500 | steel and concrete: on the Braamfontein ridge at 5,800 feet; the fences are the deepest of their day because the ball flies |
| 1919 | Milan Vipers | Expansion | Stadio del Sempione | 21,500 | a second deck over the grandstand |
| 1919 | New York Yankees | Expansion | Harlem River Field | 30,100 | new bleachers in the outfield |
| 1919 | Puebla Pericos | New ballpark | Parque del Paseo Bravo | 21,800 | steel and concrete: beside the Paseo Bravo, with Popocatépetl beyond left field; thin air and a short, walled right field |
| 1919 | Toronto Blue Jays | Expansion | Hanlan's Point Grounds | 5,200 | an expanded upper deck |
| 1920 | Accra Black Stars | Expansion | Victoriaborg Park | 6,100 | an expanded upper deck |
| 1920 | Buffalo Bisons | New ballpark | Elmwood Field | 22,800 | steel and concrete: fitted into the streets off Elmwood Avenue; right field is short under a high screen, and the lake wind is cold into June |
| 1920 | Chicago Whales | New ballpark | Weeghman Park | 21,800 | steel and concrete: at Clark and Addison on the North Side, hemmed in by city streets, with the rooftops across the way looking over the right-field fence |
| 1920 | Fukuoka Hawks | New ballpark | Nishijin Kyujo | 23,900 | steel and concrete: among the pines at Nishijin near the old Mongol wall; a steady wind off Hakata Bay holds up flies to left |
| 1920 | Marseille Corsairs | Expansion | Terrain du Prado | 5,800 | a second deck over the grandstand |
| 1920 | Oklahoma City Comets | Expansion | Belle Isle Field | 29,100 | new bleachers in the outfield |
| 1920 | Tokyo Kyojin | New ballpark | Shibaura Kyujo | 20,600 | steel and concrete: on reclaimed land by Tokyo Bay, flat and open, with the sea breeze blowing in from left |
| 1921 | Baltimore Orioles | New ballpark | Druid Hill Field | 20,300 | steel and concrete: against the wooded slope of Druid Hill; a stone retaining wall holds back the hill behind a short left field |
| 1921 | Bordeaux Vignerons | New ballpark | Parc Lescure | 20,900 | the park the club joined the league with |
| 1921 | Dubai Falcons | New ballpark | Deira Ground | 27,700 | steel and concrete: across the Creek at Deira; hard, sandy ground, a low rail fence and triples to every corner |
| 1921 | Kobe Blue Wave | New ballpark | Rokko Field | 22,200 | steel and concrete: on the lower slopes of Mount Rokko; the mountain wind blows down over a high left-field wall toward the harbor |
| 1921 | Little Rock Pinnacles | New ballpark | Kavanaugh Field | 20,100 | the park the club joined the league with |
| 1921 | Manchester Bees | New ballpark | Moss Side Field | 23,400 | steel and concrete: among the mill terraces of Moss Side; brick walls all the way round, soft turf and low cloud |
| 1921 | Milwaukee Brewers | Expansion | Menomonee Field | 38,800 | new bleachers in the outfield |
| 1921 | Montreal Expos | Expansion | Parc Sohmer | 5,200 | extra seats along the foul lines |
| 1921 | Munich Monks | New ballpark | Stadion Sendling | 21,800 | steel and concrete: on the Sendling fields south of the old town; the Föhn wind off the Alps can carry a fly ball out to left |
| 1921 | Omaha Storm Chasers | New ballpark | Riverview Field | 22,900 | steel and concrete: on the bluffs over the Missouri; prairie wind pours out toward right in summer, and storms come up fast behind left |
| 1921 | Seattle Mariners | Expansion | Rainier Valley Park | 33,300 | new bleachers in the outfield |
| 1921 | Vienna Waltz | New ballpark | Stadion Simmering | 19,200 | steel and concrete: on the Simmering heath beside the gasworks; the round gas tanks look over a high right-field wall |
| 1922 | Hollywood Stars | New ballpark | La Brea Park | 22,600 | the park the club joined the league with |
| 1922 | Lagos Lions | New ballpark | Yaba Ground | 23,100 | steel and concrete: on the mainland at Yaba beside the railway line; thick coastal air and a slow infield in the rains |
| 1922 | Lisbon Caravels | New ballpark | Estádio da Ajuda | 20,200 | steel and concrete: on the Ajuda hill above the Tagus; the palace wall closes off left, and the river wind cools every evening |
| 1922 | London Ravens | New ballpark | Mile End Park | 23,400 | the park the club joined the league with |
| 1922 | Nairobi Runners | New ballpark | Ngong Road Ground | 22,700 | steel and concrete: out on the Ngong Road at 5,900 feet; deep fences, since the ball flies in the thin highland air |
| 1922 | Naples Vesuvians | Expansion | Campo di Bagnoli | 5,000 | extra seats along the foul lines |
| 1922 | Riyadh Stallions | Expansion | Manfuhah Ground | 31,200 | an expanded upper deck |
| 1922 | San Francisco Giants | Expansion | Potrero Field | 27,900 | extra seats along the foul lines |
| 1922 | Santo Domingo Tigres | New ballpark | Parque Gazcue | 19,300 | steel and concrete: under the royal palms of Gazcue, two streets from the sea; a steady trade wind blows in from right |
| 1922 | Seoul Heroes | Expansion | Yongsan Stadium | 27,700 | a second deck over the grandstand |
| 1923 | Indianapolis Racers | New ballpark | Fall Creek Park | 20,400 | steel and concrete: in the bend of Fall Creek; the levee squeezes right field short behind a tall wooden fence |
| 1923 | Istanbul Janissaries | New ballpark | Haliç Park | 21,300 | steel and concrete: on the shore of the Golden Horn; an old sea wall behind left, and the poyraz wind blowing in from center |
| 1923 | Los Angeles Dodgers | New ballpark | Arroyo Seco Field | 19,200 | steel and concrete: in the dry wash of the Arroyo Seco; warm, still afternoons, with the mountains in view past center |
| 1923 | Memphis Chicks | Expansion | Red Elm Park | 27,300 | a second deck over the grandstand |
| 1923 | Pyongyang Supreme Leaders | New ballpark | Moran Hill Ground | 26,300 | steel and concrete: at the foot of Moran Hill by the Taedong; willow trees along the river and a cold, dry spring |
| 1923 | St. Louis Cardinals | Expansion | Grand Avenue Park | 28,700 | an expanded upper deck |
| 1923 | Taipei Brothers | New ballpark | Yuanshan Field | 24,800 | steel and concrete: below Yuanshan hill by the Keelung River; summer typhoon rain, heavy air and an even fence |
| 1923 | Tokyo Swallows | New ballpark | Ueno Kyujo | 23,200 | steel and concrete: on the Ueno hill by Shinobazu pond; a tight, tall-walled park with cherry trees over the left-field seats |
| 1923 | Toronto Blue Jays | New ballpark | Don Valley Park | 24,900 | steel and concrete: on the flats of the Don Valley; a steep bank behind right field, and lake fog on spring nights |
| 1923 | Valencia Ratpenats | New ballpark | Camp del Grau | 22,600 | steel and concrete: down by the port at El Grau; sea breeze every afternoon, and orange crates stacked behind right field |
| 1924 | Amsterdam Ajax | New ballpark | Amstelstadion | 24,100 | steel and concrete: on the bank of the Amstel; soft polder turf slows every grounder, and rowing crews pass behind right field |
| 1924 | Auckland Tuatara | New ballpark | Western Springs Park | 23,600 | steel and concrete: beside the Western Springs lake; a grass bank serves as the left-field seats, and the west wind rarely rests |
| 1924 | Busan Seagulls | New ballpark | Gudeok Ground | 29,600 | steel and concrete: at the foot of Mount Gudeok; the slope crowds right field behind a tall wall, and the harbor wind swirls in center |
| 1924 | Havana Almendares Alacranes | New ballpark | Parque del Vedado | 21,600 | the park the club joined the league with |
| 1924 | Hong Kong Junks | New ballpark | Causeway Bay Ground | 20,900 | steel and concrete: squeezed between the hills and the typhoon shelter; the smallest field in the league, with tall walls all the way round |
| 1924 | Kansas City Royals | New ballpark | Blue Valley Park | 25,000 | steel and concrete: in the Blue Valley east of downtown; hot south wind in July carries the ball to left, and a railroad bank stands behind right field |
| 1924 | Marseille Corsairs | New ballpark | Stade du Rouet | 23,200 | steel and concrete: in the Rouet quarter near the rail yards; the mistral blows out to right, and a high wall guards a short left field |
| 1924 | Miami Marlins | New ballpark | Allapattah Park | 23,500 | steel and concrete: out in Allapattah among the citrus groves; thick summer air, and a thunderstorm most afternoons |
| 1924 | Perth Heat | New ballpark | Burswood Park | 25,000 | steel and concrete: on the Burswood flats across the Swan; wide and dry, with the afternoon sea breeze straight in from center |
| 1924 | Raleigh Oaks | Expansion | Oakwood Park | 29,300 | new bleachers in the outfield |
| 1924 | Rochester Lilacs | Expansion | Bay Street Park | 26,800 | new bleachers in the outfield |
| 1924 | Rome Eagles | New ballpark | Campo Flaminio | 22,700 | the park the club joined the league with |
| 1924 | Tokyo Kyojin | Renovation | Shibaura Kyujo | 21,500 | rebuilt in place after the Great Kanto Earthquake of September 1923 |
| 1924 | Yokohama BayStars | New ballpark | Honmoku Kyujo | 22,500 | steel and concrete: by the Honmoku shore, built after the earthquake of 1923 leveled the old grounds; the bay wind blows in over a high right-field wall |
| 1925 | Adelaide Magpies | Expansion | Jubilee Oval | 25,800 | new bleachers in the outfield |
| 1925 | Barranquilla Caimanes | New ballpark | Parque El Prado | 23,200 | steel and concrete: in the garden district of El Prado; the strong December breeze off the Caribbean is gone by the warm, still summer |
| 1925 | Belgrade Wolves | New ballpark | Topcider Park | 20,700 | the park the club joined the league with |
| 1925 | Boston Red Sox | New ballpark | Kenmore Park | 22,700 | steel and concrete: wedged into the streets by Kenmore Square; a short left field under a tall plank wall, and a low fence in the right-field corner |
| 1925 | Charleston Palmettos | New ballpark | Ashley River Park | 19,900 | the park the club joined the league with |
| 1925 | Detroit Tigers | New ballpark | Corktown Park | 24,900 | steel and concrete: at the old crossing in Corktown; a very deep center field, and upper decks close enough to hear the players |
| 1925 | Doha Pearls | Expansion | Al-Rumaila Ground | 27,800 | a second deck over the grandstand |
| 1925 | Glasgow Thistles | Expansion | Clydeside Park | 29,400 | new bleachers in the outfield |
| 1925 | Jakarta Komodos | New ballpark | Menteng Grounds | 23,200 | steel and concrete: in the planned quarter of Menteng; tamarind trees shade the stands, and an afternoon storm is likely from November to March |
| 1925 | Melbourne Aces | Expansion | Jolimont Park | 28,200 | a second deck over the grandstand |
| 1925 | Montreal Expos | New ballpark | Parc Maisonneuve | 19,900 | steel and concrete: in Maisonneuve in the east end; snow along the fences at the first home games, and a cold wind off the river |
| 1925 | Nashville Sounds | New ballpark | Cumberland Park | 22,400 | steel and concrete: on the low bank of the Cumberland; a steep rise in right field props up a short, high wall |
| 1925 | Panama City Canaleros | New ballpark | Parque de Bellavista | 22,400 | steel and concrete: in the new suburb of Bellavista by the bay; the dry-season trade wind blows out to left, and the rains slow everything from May |
| 1925 | Pittsburgh Pirates | New ballpark | Allegheny Field | 21,700 | steel and concrete: across the Allegheny from downtown; left field runs a long way back toward the hills, and mill smoke dims the late innings |
| 1925 | Vancouver Canadians | Expansion | Athletic Park | 26,200 | new bleachers in the outfield |
| 1926 | Abu Dhabi Oryx | New ballpark | Al-Bateen Ground | 23,000 | steel and concrete: near the dhow yards of Al-Bateen; packed sand, low boards and night dew that deadens the ball late in a game |
| 1926 | Accra Black Stars | New ballpark | Korle Ground | 23,000 | steel and concrete: beside the Korle lagoon; the ocean breeze blows toward left, and the dusty harmattan arrives each December |
| 1926 | Buenos Aires Gauchos | New ballpark | Campo de Belgrano | 24,000 | steel and concrete: in the Belgrano district near the river; the pampero, a cold southwest wind, can turn a warm afternoon around in an hour |
| 1926 | Caracas Leones | Expansion | Parque Sabana Grande | 36,200 | an expanded upper deck |
| 1926 | Chicago White Sox | New ballpark | Bridgeport Park | 24,100 | steel and concrete: in Bridgeport by the stockyards; the same distance down both lines, with the prairie wind blowing in off the lake side |
| 1926 | Leningrad Horsemen | Expansion | Krestovsky Field | 33,400 | a second deck over the grandstand |
| 1926 | London Monarchs | New ballpark | White City Ground | 22,500 | steel and concrete: on the old exhibition grounds at White City; an oval bowl with short lines, wide alleys and grass that never quite dries |
| 1926 | Madrid Gatos | New ballpark | Campo de Vallecas | 22,400 | the park the club joined the league with |
| 1926 | Managua Volcanes | New ballpark | Parque Tiscapa | 26,500 | steel and concrete: below the Tiscapa crater lake; volcanic soil drains fast after the rains, and the ball jumps off the hard infield |
| 1926 | Montevideo Charrúas | Expansion | Parque Capurro | 30,200 | a second deck over the grandstand |
| 1926 | Naples Vesuvians | New ballpark | Stadio del Vomero | 24,400 | steel and concrete: on the Vomero hill with Vesuvius beyond right field; a tufa cliff stands behind a short left field |
| 1926 | Paris Musketeers | Expansion | Stade de Vincennes | 29,600 | new bleachers in the outfield |
| 1926 | Philadelphia Phillies | New ballpark | Strawberry Mansion Park | 21,500 | steel and concrete: on the heights above the Schuylkill; a very deep center field, and a tall right-field wall that keeps the rowhouse roofs from watching for free |
| 1926 | Porto Dragões | New ballpark | Estádio de Campanhã | 24,800 | steel and concrete: above the Campanhã railway yards; the embankment cuts right field short behind a high stone wall |
| 1926 | Rome Gladiators | Expansion | Stadio della Rondinella | 28,500 | a second deck over the grandstand |
| 1926 | Santiago Huasos | New ballpark | Campo de Ñuñoa | 21,300 | the park the club joined the league with |
| 1926 | Tampa Bay Rays | New ballpark | Hillsborough Park | 23,200 | steel and concrete: on the Hillsborough River; spanish moss over the grandstand, and summer lightning most evenings |
| 1927 | Atlanta Braves | Expansion | Ponce Springs Park | 26,900 | a second deck over the grandstand |
| 1927 | Barcelona Blaugrana | Expansion | Camp del Guinardó | 24,100 | an expanded upper deck |
| 1927 | Chicago Whales | Expansion | Weeghman Park | 27,600 | a second deck over the grandstand |
| 1927 | Cincinnati Reds | Expansion | Queen City Field | 27,300 | extra seats along the foul lines |
| 1927 | Edinburgh Unicorns | Expansion | Powderhall Park | 28,300 | a second deck over the grandstand |
| 1927 | Houston Astros | Expansion | Buffalo Bayou Park | 30,300 | new bleachers in the outfield |
| 1927 | Portland Beavers | New ballpark | Willamette Heights Park | 20,700 | the park the club joined the league with |
| 1927 | San Antonio Missions | Expansion | Mission Road Park | 27,100 | new bleachers in the outfield |
| 1927 | Sydney Waratahs | New ballpark | Birchgrove Ground | 21,000 | the park the club joined the league with |
| 1928 | Charlotte Knights | Expansion | Dilworth Park | 28,800 | extra seats along the foul lines |
| 1928 | Chihuahua Revolucionarios | New ballpark | Parque Nombre de Dios | 20,400 | the park the club joined the league with |
| 1928 | Cologne Heinzels | New ballpark | Poller Wiesen | 21,900 | the park the club joined the league with |
| 1928 | Manila Typhoons | Expansion | Wallace Field | 29,100 | an expanded upper deck |
| 1928 | Richmond Flying Squirrels | Expansion | Boulevard Field | 27,100 | extra seats along the foul lines |
| 1928 | Sydney Blue Sox | Expansion | Rushcutters Bay Ground | 34,100 | new bleachers in the outfield |
| 1928 | Winnipeg Grain Kings | Expansion | Happyland Park | 26,900 | new bleachers in the outfield |
| 1929 | Dublin Shamrocks | Expansion | Ballsbridge Field | 26,800 | new bleachers in the outfield |
| 1929 | Hamburg Hanseatics | Expansion | Alsterstadion | 29,800 | new bleachers in the outfield |
| 1929 | Newark Peppers | New ballpark | Ironbound Park | 23,200 | the park the club joined the league with |
| 1929 | Peking Phoenix | New ballpark | Tianqiao Field | 22,600 | the park the club joined the league with |
| 1930 | Dakar Baobabs | Expansion | Terrain du Plateau | 25,400 | new bleachers in the outfield |
| 1930 | Jakarta Komodos | Expansion | Menteng Grounds | 27,000 | extra seats along the foul lines |
| 1930 | Johannesburg Goldminers | Expansion | Braamfontein Field | 26,600 | extra seats along the foul lines |
| 1930 | Kansas City Royals | Expansion | Blue Valley Park | 33,700 | an expanded upper deck |
| 1930 | Lisbon Caravels | Expansion | Estádio da Ajuda | 25,600 | a second deck over the grandstand |
| 1930 | Nairobi Runners | Expansion | Ngong Road Ground | 28,200 | a second deck over the grandstand |
| 1930 | Prague Golems | Expansion | Stadion Vinohrady | 27,200 | new bleachers in the outfield |
| 1930 | Rio de Janeiro Cariocas | Expansion | Estádio da Tijuca | 29,200 | new bleachers in the outfield |
| 1930 | Yokohama BayStars | Expansion | Honmoku Kyujo | 28,000 | a second deck over the grandstand |
| 1931 | Brooklyn Robins | Expansion | Flatbush Field | 31,400 | a second deck over the grandstand |
| 1931 | Philadelphia Phillies | Expansion | Strawberry Mansion Park | 28,000 | an expanded upper deck |
| 1931 | San Antonio Missions | Expansion | Mission Road Park | 32,800 | a second deck over the grandstand |
| 1931 | Tokyo Kyojin | Expansion | Shibaura Kyujo | 28,200 | a second deck over the grandstand |
| 1932 | Abu Dhabi Oryx | Expansion | Al-Bateen Ground | 26,700 | extra seats along the foul lines |
| 1932 | Auckland Tuatara | Lights | Western Springs Park |  | lights installed for night games |
| 1932 | Brisbane Bandits | Expansion | Kangaroo Point Field | 26,900 | new bleachers in the outfield |
| 1932 | Charlotte Knights | Expansion | Dilworth Park | 35,900 | a second deck over the grandstand |
| 1932 | Fukuoka Hawks | Lights | Nishijin Kyujo |  | lights installed for night games |
| 1932 | Hermosillo Naranjeros | Expansion | Estadio de la Alameda | 30,700 | new bleachers in the outfield |
| 1932 | Indianapolis Racers | Expansion | Fall Creek Park | 24,700 | an expanded upper deck |
| 1932 | Manchester Bees | Expansion | Moss Side Field | 30,900 | extra seats along the foul lines |
| 1932 | Manchester Bees | Lights | Moss Side Field |  | lights installed for night games |
| 1932 | Milan Vipers | Expansion | Stadio del Sempione | 26,400 | extra seats along the foul lines |
| 1932 | Minnesota Twins | Expansion | Lake Street Park | 29,700 | extra seats along the foul lines |
| 1932 | Nairobi Runners | Lights | Ngong Road Ground |  | lights installed for night games |
| 1932 | Porto Dragões | Expansion | Estádio de Campanhã | 32,900 | new bleachers in the outfield |
| 1932 | San Antonio Missions | Lights | Mission Road Park |  | lights installed for night games |
| 1932 | Shanghai Dragons | Expansion | Kiangwan Field | 28,800 | a second deck over the grandstand |
| 1932 | Sydney Blue Sox | Expansion | Rushcutters Bay Ground | 40,200 | an expanded upper deck |
| 1933 | Amsterdam Ajax | Lights | Amstelstadion |  | lights installed for night games |
| 1933 | Cape Town Penguins | Lights | Rondebosch Field |  | lights installed for night games |
| 1933 | Dublin Shamrocks | Expansion | Ballsbridge Field | 32,300 | an expanded upper deck |
| 1933 | Guadalajara Mariachis | Expansion | Parque Agua Azul | 31,700 | an expanded upper deck |
| 1933 | Houston Astros | Expansion | Buffalo Bayou Park | 34,300 | a second deck over the grandstand |
| 1933 | Marseille Corsairs | Lights | Stade du Rouet |  | lights installed for night games |
| 1933 | Miami Marlins | Expansion | Allapattah Park | 28,300 | new bleachers in the outfield |
| 1933 | Milan Vipers | Lights | Stadio del Sempione |  | lights installed for night games |
| 1933 | Mumbai Monsoon | Expansion | Dadar Ground | 28,000 | an expanded upper deck |
| 1933 | Mumbai Monsoon | Lights | Dadar Ground |  | lights installed for night games |
| 1933 | Naples Vesuvians | Expansion | Stadio del Vomero | 31,500 | an expanded upper deck |
| 1933 | Pyongyang Supreme Leaders | Expansion | Moran Hill Ground | 34,300 | an expanded upper deck |
| 1933 | Riyadh Stallions | Lights | Manfuhah Ground |  | lights installed for night games |
| 1933 | Sapporo Fighters | Lights | Maruyama Kyujo |  | lights installed for night games |
| 1933 | Singapore Merlions | Expansion | Balestier Ground | 27,400 | new bleachers in the outfield |
| 1934 | Baltimore Orioles | Expansion | Druid Hill Field | 26,800 | new bleachers in the outfield |
| 1934 | Buenos Aires Gauchos | Lights | Campo de Belgrano |  | lights installed for night games |
| 1934 | Calcutta Royal Bengals | New ballpark | Hooghly Park | 26,500 | the park the club joined the league with |
| 1934 | Caracas Leones | Lights | Parque Sabana Grande |  | lights installed for night games |
| 1934 | Louisville Sluggers | Expansion | Beargrass Field | 26,100 | extra seats along the foul lines |
| 1934 | Monterrey Sultanes | Expansion | Parque del Obispado | 34,800 | extra seats along the foul lines |
| 1934 | Munich Monks | Expansion | Stadion Sendling | 29,200 | new bleachers in the outfield |
| 1934 | Osaka Buffaloes | Expansion | Sakuranomiya Kyujo | 27,500 | extra seats along the foul lines |
| 1934 | Panama City Canaleros | Expansion | Parque de Bellavista | 27,000 | extra seats along the foul lines |
| 1934 | Panama City Canaleros | Lights | Parque de Bellavista |  | lights installed for night games |
| 1934 | Prague Golems | Lights | Stadion Vinohrady |  | lights installed for night games |
| 1934 | Puebla Pericos | Expansion | Parque del Paseo Bravo | 26,400 | a second deck over the grandstand |
| 1934 | Santo Domingo Tigres | Expansion | Parque Gazcue | 26,000 | an expanded upper deck |
| 1934 | Santo Domingo Tigres | Lights | Parque Gazcue |  | lights installed for night games |
| 1934 | Veracruz Jarochos | New ballpark | Parque del Malecón | 22,400 | the park the club joined the league with |
| 1934 | Washington Nationals | Expansion | Seventh Street Park | 30,300 | a second deck over the grandstand |
| 1935 | Brisbane Bandits | Lights | Kangaroo Point Field |  | lights installed for night games |
| 1935 | Buffalo Bisons | Expansion | Elmwood Field | 28,000 | a second deck over the grandstand |
| 1935 | Busan Seagulls | Expansion | Gudeok Ground | 36,500 | a second deck over the grandstand |
| 1935 | Cincinnati Reds | Lights | Queen City Field |  | lights installed for night games |
| 1935 | Detroit Tigers | Lights | Corktown Park |  | lights installed for night games |
| 1935 | Hermosillo Naranjeros | Lights | Estadio de la Alameda |  | lights installed for night games |
| 1935 | Lagos Lions | Lights | Yaba Ground |  | lights installed for night games |
| 1935 | Naples Vesuvians | Lights | Stadio del Vomero |  | lights installed for night games |
| 1935 | Pyongyang Supreme Leaders | Lights | Moran Hill Ground |  | lights installed for night games |
| 1935 | Seoul Heroes | Expansion | Yongsan Stadium | 33,900 | an expanded upper deck |
| 1935 | Tokyo Swallows | Expansion | Ueno Kyujo | 26,800 | extra seats along the foul lines |
| 1936 | Austin Bats | Expansion | Shoal Creek Park | 23,200 | extra seats along the foul lines |
| 1936 | Austin Bats | Lights | Shoal Creek Park |  | lights installed for night games |
| 1936 | Berlin Bears | Lights | Stadion Grunewald |  | lights installed for night games |
| 1936 | Busan Seagulls | Lights | Gudeok Ground |  | lights installed for night games |
| 1936 | Kobe Blue Wave | Expansion | Rokko Field | 27,000 | new bleachers in the outfield |
| 1936 | Melbourne Aces | Lights | Jolimont Park |  | lights installed for night games |
| 1936 | Memphis Chicks | Lights | Red Elm Park |  | lights installed for night games |
| 1936 | Pittsburgh Pirates | Expansion | Allegheny Field | 28,900 | new bleachers in the outfield |
| 1936 | Rochester Lilacs | Lights | Bay Street Park |  | lights installed for night games |
| 1936 | Santiago de los Caballeros Cibaeños | New ballpark | Parque del Yaque | 21,800 | the park the club joined the league with |
| 1936 | Seoul Heroes | Lights | Yongsan Stadium |  | lights installed for night games |
| 1936 | Shizuoka Fujiyamas | New ballpark | Sunpu Field | 22,200 | the park the club joined the league with |
| 1936 | Tokyo Kyojin | Lights | Shibaura Kyujo |  | lights installed for night games |
| 1937 | Bangkok Elephants | Lights | Sa Pathum Field |  | lights installed for night games |
| 1937 | Buffalo Bisons | Fences | Elmwood Field |  | a wire fence cuts off the deepest part of the outfield: center comes in from 440 feet to 420; the tall wall stays where it is |
| 1937 | Chicago Whales | Expansion | Weeghman Park | 31,400 | new bleachers and a hand-turned scoreboard in the outfield |
| 1937 | Cleveland Guardians | Expansion | Lexington Avenue Park | 24,900 | extra seats along the foul lines |
| 1937 | Cleveland Guardians | Lights | Lexington Avenue Park |  | lights installed for night games |
| 1937 | Dublin Shamrocks | Expansion | Ballsbridge Field | 32,300 | extra seats along the foul lines |
| 1937 | Houston Astros | Expansion | Buffalo Bayou Park | 38,900 | new bleachers in the outfield |
| 1937 | Indianapolis Racers | Lights | Fall Creek Park |  | lights installed for night games |
| 1937 | Istanbul Janissaries | Expansion | Haliç Park | 25,800 | new bleachers in the outfield |
| 1937 | Kansas City Royals | Lights | Blue Valley Park |  | lights installed for night games |
| 1937 | Milwaukee Brewers | Lights | Menomonee Field |  | lights installed for night games |
| 1937 | Nashville Sounds | Lights | Cumberland Park |  | lights installed for night games |
| 1937 | Omaha Storm Chasers | Expansion | Riverview Field | 29,700 | new bleachers in the outfield |
| 1937 | Pyongyang Supreme Leaders | Fences | Moran Hill Ground |  | a wire fence cuts off the deepest part of the outfield: center comes in from 435 feet to 405; the tall wall stays where it is |
| 1937 | Winnipeg Grain Kings | Lights | Happyland Park |  | lights installed for night games |
| 1937 | Yokohama BayStars | Lights | Honmoku Kyujo |  | lights installed for night games |
| 1937 | Zurich Gnomes | Expansion | Stadion Sihlfeld | 30,800 | new bleachers in the outfield |
| 1938 | Bogotá Libertadores | New ballpark | Estadio de Teusaquillo | 23,000 | the park the club joined the league with |
| 1938 | Brooklyn Robins | Lights | Flatbush Field |  | lights installed for night games |
| 1938 | Chicago White Sox | Lights | Bridgeport Park |  | lights installed for night games |
| 1938 | Mexico City Diablos Rojos | Expansion | Estadio de la Condesa | 37,800 | new bleachers in the outfield |
| 1938 | Montevideo Charrúas | Lights | Parque Capurro |  | lights installed for night games |
| 1938 | Nairobi Runners | Expansion | Ngong Road Ground | 35,900 | new bleachers in the outfield |
| 1938 | Paris Musketeers | Lights | Stade de Vincennes |  | lights installed for night games |
| 1938 | Saigon Rivermen | New ballpark | Thi Nghe Ground | 22,800 | the park the club joined the league with |
| 1938 | San Francisco Giants | Expansion | Potrero Field | 31,800 | a second deck over the grandstand |
| 1938 | Shanghai Dragons | Lights | Kiangwan Field |  | lights installed for night games |
| 1938 | Toronto Blue Jays | Expansion | Don Valley Park | 30,800 | extra seats along the foul lines |
| 1939 | Adelaide Magpies | Lights | Jubilee Oval |  | lights installed for night games |
| 1939 | Baltimore Orioles | Expansion | Druid Hill Field | 32,400 | an expanded upper deck |
| 1939 | Busan Seagulls | Fences | Gudeok Ground |  | a wire fence cuts off the deepest part of the outfield: center comes in from 430 feet to 410; the tall wall stays where it is |
| 1939 | Doha Pearls | Lights | Al-Rumaila Ground |  | lights installed for night games |
| 1939 | Havana Industriales | Lights | Parque del Cerro |  | lights installed for night games |
| 1939 | Hong Kong Junks | Lights | Causeway Bay Ground |  | lights installed for night games |
| 1939 | Houston Astros | Lights | Buffalo Bayou Park |  | lights installed for night games |
| 1939 | Leningrad Horsemen | Fences | Krestovsky Field |  | a wire fence cuts off the deepest part of the outfield: center comes in from 435 feet to 400 |
| 1939 | London Monarchs | Lights | White City Ground |  | lights installed for night games |
| 1939 | New York Yankees | Lights | Harlem River Field |  | lights installed for night games |
| 1939 | San Juan Senadores | Fences | Parque del Condado |  | new bleachers are built in front of the old wall: center comes in from 420 feet to 405 |
| 1939 | Tokyo Swallows | Lights | Ueno Kyujo |  | lights installed for night games |
| 1939 | Valencia Ratpenats | Expansion | Camp del Grau | 28,100 | new bleachers in the outfield |
| 1939 | Vienna Waltz | Lights | Stadion Simmering |  | lights installed for night games |
| 1939 | Washington Nationals | Lights | Seventh Street Park |  | lights installed for night games |
| 1940 | Accra Black Stars | Fences | Korle Ground |  | a low board fence goes up in front of the old one: center comes in from 425 feet to 405 |
| 1940 | Brisbane Bandits | Fences | Kangaroo Point Field |  | a wire fence cuts off the deepest part of the outfield: center comes in from 425 feet to 400; the tall wall stays where it is |
| 1940 | Cape Town Penguins | Expansion | Rondebosch Field | 28,300 | new bleachers in the outfield |
| 1940 | Lagos Lions | Expansion | Yaba Ground | 30,000 | a second deck over the grandstand |
| 1940 | Louisville Sluggers | Lights | Beargrass Field |  | lights installed for night games |
| 1940 | Madrid Blancos | Expansion | Estadio de la Castellana | 28,300 | new bleachers in the outfield |
| 1940 | Managua Volcanes | Expansion | Parque Tiscapa | 32,700 | new bleachers in the outfield |
| 1940 | Maracaibo Águilas | Expansion | Estadio del Milagro | 27,200 | an expanded upper deck |
| 1940 | Montreal Expos | Expansion | Parc Maisonneuve | 22,300 | an expanded upper deck |
| 1940 | Montreal Expos | Lights | Parc Maisonneuve |  | lights installed for night games |
| 1940 | Oklahoma City Comets | Lights | Belle Isle Field |  | lights installed for night games |
| 1940 | Richmond Flying Squirrels | Expansion | Boulevard Field | 30,600 | new bleachers in the outfield |
| 1940 | São Paulo Jaguares | Lights | Estádio da Ponte Grande |  | lights installed for night games |
| 1940 | Seattle Mariners | Lights | Rainier Valley Park |  | lights installed for night games |
| 1940 | Sevilla Naranjas | Lights | Campo de Tablada |  | lights installed for night games |
| 1941 | Amsterdam Ajax | Expansion | Amstelstadion | 28,600 | new bleachers in the outfield |
| 1941 | Athens Olympians | Fences | Goudi Field |  | new bleachers are built in front of the old wall: center comes in from 440 feet to 405 |
| 1941 | Atlanta Braves | Lights | Ponce Springs Park |  | lights installed for night games |
| 1941 | Buenos Aires Gauchos | Expansion | Campo de Belgrano | 29,500 | an expanded upper deck |
| 1941 | Buffalo Bisons | Lights | Elmwood Field |  | lights installed for night games |
| 1941 | Detroit Tigers | Expansion | Corktown Park | 30,800 | extra seats along the foul lines |
| 1941 | Managua Volcanes | Lights | Parque Tiscapa |  | lights installed for night games |
| 1941 | Maracaibo Águilas | Lights | Estadio del Milagro |  | lights installed for night games |
| 1941 | Monterrey Sultanes | Lights | Parque del Obispado |  | lights installed for night games |
| 1941 | New Orleans Pelicans | Expansion | Tulane Avenue Park | 28,500 | a second deck over the grandstand |
| 1941 | Porto Dragões | Lights | Estádio de Campanhã |  | lights installed for night games |
| 1941 | Rio de Janeiro Cariocas | Lights | Estádio da Tijuca |  | lights installed for night games |
| 1941 | San Francisco Giants | Lights | Potrero Field |  | lights installed for night games |
| 1941 | Seattle Mariners | Fences | Rainier Valley Park |  | a row of box seats goes in where the outfield was deepest: center comes in from 425 feet to 415; the tall wall stays where it is |
| 1941 | Shanghai Dragons | Expansion | Kiangwan Field | 33,500 | extra seats along the foul lines |
| 1941 | St. Louis Cardinals | Expansion | Grand Avenue Park | 37,400 | new bleachers in the outfield |
| 1941 | Tampa Bay Rays | Lights | Hillsborough Park |  | lights installed for night games |
| 1941 | Zurich Gnomes | Expansion | Stadion Sihlfeld | 36,300 | new bleachers in the outfield |
| 1942 | Baltimore Orioles | Lights | Druid Hill Field |  | lights installed for night games |
| 1942 | Buenos Aires Gauchos | Fences | Campo de Belgrano |  | a row of box seats goes in where the outfield was deepest: center comes in from 440 feet to 415 |
| 1942 | Cairo Pharaohs | Fences | Shubra Ground |  | new bleachers are built in front of the old wall: center comes in from 435 feet to 405 |
| 1942 | Marseille Corsairs | Fences | Stade du Rouet |  | new bleachers are built in front of the old wall: center comes in from 430 feet to 415; the tall wall stays where it is |
| 1942 | Miami Marlins | Lights | Allapattah Park |  | lights installed for night games |
| 1942 | Richmond Flying Squirrels | Fences | Boulevard Field |  | new bleachers are built in front of the old wall: center comes in from 440 feet to 405; the tall wall stays where it is |
| 1942 | Singapore Merlions | Lights | Balestier Ground |  | lights installed for night games |
| 1942 | St. Louis Cardinals | Lights | Grand Avenue Park |  | lights installed for night games |
| 1942 | Taipei Brothers | Expansion | Yuanshan Field | 30,900 | new bleachers in the outfield |
| 1942 | Torreón Algodoneros | Lights | Estadio del Nazas |  | lights installed for night games |
| 1943 | Barcelona Blaugrana | Lights | Camp del Guinardó |  | lights installed for night games |
| 1943 | Chicago White Sox | Expansion | Bridgeport Park | 27,900 | extra seats along the foul lines |
| 1943 | Dallas Rangers | Expansion | Trinity Field | 25,500 | new bleachers in the outfield |
| 1943 | Dubai Falcons | Expansion | Deira Ground | 34,500 | a second deck over the grandstand |
| 1943 | Los Angeles Dodgers | Lights | Arroyo Seco Field |  | lights installed for night games |
| 1943 | Mexico City Diablos Rojos | Lights | Estadio de la Condesa |  | lights installed for night games |
| 1943 | Osaka Buffaloes | Lights | Sakuranomiya Kyujo |  | lights installed for night games |
| 1943 | Paris Musketeers | Expansion | Stade de Vincennes | 36,300 | an expanded upper deck |
| 1943 | Rio de Janeiro Cariocas | Fences | Estádio da Tijuca |  | new bleachers are built in front of the old wall: center comes in from 440 feet to 405; the tall wall stays where it is |
| 1943 | San Antonio Missions | Fences | Mission Road Park |  | a low board fence goes up in front of the old one: center comes in from 440 feet to 410; the tall wall stays where it is |
| 1943 | San Diego Padres | Fences | Balboa Field |  | new bleachers are built in front of the old wall: center comes in from 420 feet to 405 |
| 1943 | São Paulo Jaguares | Expansion | Estádio da Ponte Grande | 27,600 | new bleachers in the outfield |
| 1943 | Tokyo Kyojin | Fences | Shibaura Kyujo |  | a row of box seats goes in where the outfield was deepest: center comes in from 425 feet to 400 |
| 1943 | Vancouver Canadians | Expansion | Athletic Park | 33,100 | extra seats along the foul lines |
| 1943 | Washington Nationals | Fences | Seventh Street Park |  | an inner fence goes up, with the bullpens behind it: center comes in from 435 feet to 405; the tall wall stays where it is |
| 1943 | Zurich Gnomes | Lights | Stadion Sihlfeld |  | lights installed for night games |
| 1944 | Bangkok Elephants | Expansion | Sa Pathum Field | 28,800 | a second deck over the grandstand |
| 1944 | Berlin Bears | Expansion | Stadion Grunewald | 27,100 | extra seats along the foul lines |
| 1944 | Boston Red Sox | Expansion | Kenmore Park | 29,800 | extra seats along the foul lines |
| 1944 | Boston Red Sox | Lights | Kenmore Park |  | lights installed for night games |
| 1944 | Doha Pearls | Fences | Al-Rumaila Ground |  | a low board fence goes up in front of the old one: center comes in from 440 feet to 400 |
| 1944 | Dubai Falcons | Lights | Deira Ground |  | lights installed for night games |
| 1944 | Istanbul Janissaries | Fences | Haliç Park |  | a row of box seats goes in where the outfield was deepest: center comes in from 440 feet to 410; the tall wall stays where it is |
| 1944 | Lisbon Caravels | Lights | Estádio da Ajuda |  | lights installed for night games |
| 1944 | Manila Typhoons | Lights | Wallace Field |  | lights installed for night games |
| 1944 | Monterrey Sultanes | Fences | Parque del Obispado |  | an inner fence goes up, with the bullpens behind it: center comes in from 430 feet to 415; the tall wall stays where it is |
| 1944 | Naples Vesuvians | Fences | Stadio del Vomero |  | an inner fence goes up, with the bullpens behind it: center comes in from 420 feet to 405; the tall wall stays where it is |
| 1944 | Nashville Sounds | Expansion | Cumberland Park | 29,800 | a second deck over the grandstand |
| 1944 | Omaha Storm Chasers | Lights | Riverview Field |  | lights installed for night games |
| 1944 | Pittsburgh Pirates | Lights | Allegheny Field |  | lights installed for night games |
| 1944 | Puebla Pericos | Lights | Parque del Paseo Bravo |  | lights installed for night games |
| 1944 | Raleigh Oaks | Fences | Oakwood Park |  | a row of box seats goes in where the outfield was deepest: center comes in from 440 feet to 400 |
| 1944 | Rome Gladiators | Lights | Stadio della Rondinella |  | lights installed for night games |
| 1944 | Santo Domingo Tigres | Expansion | Parque Gazcue | 30,800 | a second deck over the grandstand |
| 1944 | Sydney Blue Sox | Lights | Rushcutters Bay Ground |  | lights installed for night games |
| 1944 | Taipei Brothers | Lights | Yuanshan Field |  | lights installed for night games |
| 1944 | Toronto Blue Jays | Fences | Don Valley Park |  | new bleachers are built in front of the old wall: center comes in from 445 feet to 415; the tall wall stays where it is |
| 1945 | Austin Bats | Fences | Shoal Creek Park |  | an inner fence goes up, with the bullpens behind it: center comes in from 445 feet to 405; the tall wall stays where it is |
| 1945 | Caracas Leones | Fences | Parque Sabana Grande |  | an inner fence goes up, with the bullpens behind it: center comes in from 435 feet to 405 |
| 1945 | Cleveland Guardians | Expansion | Lexington Avenue Park | 31,900 | a second deck over the grandstand |
| 1945 | Dallas Rangers | Lights | Trinity Field |  | lights installed for night games |
| 1945 | Hermosillo Naranjeros | Fences | Estadio de la Alameda |  | a low board fence goes up in front of the old one: center comes in from 445 feet to 415 |
| 1945 | Istanbul Janissaries | Lights | Haliç Park |  | lights installed for night games |
| 1945 | London Monarchs | Expansion | White City Ground | 26,000 | a second deck over the grandstand |
| 1945 | Omaha Storm Chasers | Fences | Riverview Field |  | an inner fence goes up, with the bullpens behind it: center comes in from 440 feet to 415; the tall wall stays where it is |
| 1945 | San Juan Senadores | Expansion | Parque del Condado | 28,500 | extra seats along the foul lines |
| 1945 | San Juan Senadores | Lights | Parque del Condado |  | lights installed for night games |
| 1945 | St. Louis Cardinals | Expansion | Grand Avenue Park | 40,700 | extra seats along the foul lines |
| 1946 | Accra Black Stars | Lights | Korle Ground |  | lights installed for night games |
| 1946 | Chicago White Sox | Fences | Bridgeport Park |  | a low board fence goes up in front of the old one: center comes in from 430 feet to 410 |
| 1946 | Edinburgh Unicorns | Lights | Powderhall Park |  | lights installed for night games |
| 1946 | Glasgow Thistles | Lights | Clydeside Park |  | lights installed for night games |
| 1946 | Glasgow Thistles | Fences | Clydeside Park |  | new bleachers are built in front of the old wall: center comes in from 430 feet to 405; the tall wall stays where it is |
| 1946 | Guadalajara Mariachis | Lights | Parque Agua Azul |  | lights installed for night games |
| 1946 | Jakarta Komodos | Lights | Menteng Grounds |  | lights installed for night games |
| 1946 | Johannesburg Goldminers | Lights | Braamfontein Field |  | lights installed for night games |
| 1946 | Lisbon Caravels | Expansion | Estádio da Ajuda | 28,500 | extra seats along the foul lines |
| 1946 | London Monarchs | Fences | White City Ground |  | new bleachers are built in front of the old wall: center comes in from 440 feet to 400 |
| 1946 | Managua Volcanes | Expansion | Parque Tiscapa | 37,600 | new bleachers in the outfield |
| 1946 | Mexico City Diablos Rojos | Expansion | Estadio de la Condesa | 37,800 | an expanded upper deck |
| 1946 | Miami Marlins | Fences | Allapattah Park |  | new bleachers are built in front of the old wall: center comes in from 420 feet to 405 |
| 1946 | Minnesota Twins | Lights | Lake Street Park |  | lights installed for night games |
| 1946 | Munich Monks | Lights | Stadion Sendling |  | lights installed for night games |
| 1946 | New Orleans Pelicans | Lights | Tulane Avenue Park |  | lights installed for night games |
| 1946 | Raleigh Oaks | Expansion | Oakwood Park | 32,400 | new bleachers in the outfield |
| 1946 | Richmond Flying Squirrels | Lights | Boulevard Field |  | lights installed for night games |
| 1946 | Taipei Brothers | Expansion | Yuanshan Field | 37,000 | extra seats along the foul lines |
| 1946 | Valencia Ratpenats | Lights | Camp del Grau |  | lights installed for night games |
| 1947 | Athens Olympians | Lights | Goudi Field |  | lights installed for night games |
| 1947 | Barranquilla Caimanes | Lights | Parque El Prado |  | lights installed for night games |
| 1947 | Busan Seagulls | Expansion | Gudeok Ground | 47,300 | new bleachers in the outfield |
| 1947 | Charlotte Knights | Lights | Dilworth Park |  | lights installed for night games |
| 1947 | Chicago White Sox | Expansion | Bridgeport Park | 31,600 | a second deck over the grandstand |
| 1947 | Dakar Baobabs | Lights | Terrain du Plateau |  | lights installed for night games |
| 1947 | Dublin Shamrocks | Lights | Ballsbridge Field |  | lights installed for night games |
| 1947 | Hamburg Hanseatics | Lights | Alsterstadion |  | lights installed for night games |
| 1947 | Kansas City Royals | Expansion | Blue Valley Park | 40,100 | new bleachers in the outfield |
| 1947 | Kobe Blue Wave | Lights | Rokko Field |  | lights installed for night games |
| 1947 | Kobe Blue Wave | Fences | Rokko Field |  | an inner fence goes up, with the bullpens behind it: center comes in from 420 feet to 410; the tall wall stays where it is |
| 1947 | Leningrad Horsemen | Lights | Krestovsky Field |  | lights installed for night games |
| 1947 | Madrid Blancos | Expansion | Estadio de la Castellana | 33,600 | extra seats along the foul lines |
| 1947 | Manila Typhoons | Expansion | Wallace Field | 35,000 | new bleachers in the outfield |
| 1947 | Oklahoma City Comets | Fences | Belle Isle Field |  | new bleachers are built in front of the old wall: center comes in from 450 feet to 405 |
| 1947 | Osaka Buffaloes | Expansion | Sakuranomiya Kyujo | 32,600 | a second deck over the grandstand |
| 1947 | Perth Heat | Expansion | Burswood Park | 32,300 | extra seats along the foul lines |
| 1947 | Perth Heat | Lights | Burswood Park |  | lights installed for night games |
| 1947 | Philadelphia Phillies | Lights | Strawberry Mansion Park |  | lights installed for night games |
| 1947 | Raleigh Oaks | Lights | Oakwood Park |  | lights installed for night games |
| 1947 | São Paulo Jaguares | Fences | Estádio da Ponte Grande |  | a wire fence cuts off the deepest part of the outfield: center comes in from 425 feet to 410 |
| 1947 | Shanghai Dragons | Fences | Kiangwan Field |  | a wire fence cuts off the deepest part of the outfield: center comes in from 430 feet to 410 |
| 1947 | Toronto Blue Jays | Lights | Don Valley Park |  | lights installed for night games |
| 1947 | Torreón Algodoneros | Expansion | Estadio del Nazas | 26,900 | extra seats along the foul lines |
| 1947 | Yokohama BayStars | Expansion | Honmoku Kyujo | 35,100 | a second deck over the grandstand |
| 1948 | Abu Dhabi Oryx | Lights | Al-Bateen Ground |  | lights installed for night games |
| 1948 | Amarillo Armadillos | New ballpark | Palo Duro Field | 22,400 | the park the club joined the league with |
| 1948 | Auckland Tuatara | Expansion | Western Springs Park | 26,100 | extra seats along the foul lines |
| 1948 | Brisbane Bandits | Fences | Kangaroo Point Field |  | the new fence comes down after 8 seasons, and center is 425 feet again |
| 1948 | Cairo Pharaohs | Lights | Shubra Ground |  | lights installed for night games |
| 1948 | Chicago Whales | Lights | Weeghman Park |  | lights installed for night games, among the last in the league |
| 1948 | Cincinnati Reds | Expansion | Queen City Field | 31,200 | a second deck over the grandstand |
| 1948 | Dallas Rangers | Fences | Trinity Field |  | a wire fence cuts off the deepest part of the outfield: center comes in from 435 feet to 410 |
| 1948 | Dublin Shamrocks | Fences | Ballsbridge Field |  | a wire fence cuts off the deepest part of the outfield: center comes in from 420 feet to 410 |
| 1948 | Kansas City Royals | Fences | Blue Valley Park |  | a wire fence cuts off the deepest part of the outfield: center comes in from 440 feet to 400; the tall wall stays where it is |
| 1948 | Los Angeles Dodgers | Expansion | Arroyo Seco Field | 23,800 | a second deck over the grandstand |
| 1948 | Madrid Blancos | Lights | Estadio de la Castellana |  | lights installed for night games |
| 1948 | Nagoya Shachi | New ballpark | Atsuta Kyujo | 26,000 | the park the club joined the league with |
| 1948 | Panama City Canaleros | Fences | Parque de Bellavista |  | new bleachers are built in front of the old wall: center comes in from 425 feet to 415 |
| 1948 | Prague Golems | Expansion | Stadion Vinohrady | 35,200 | a second deck over the grandstand |
| 1948 | San Diego Padres | Lights | Balboa Field |  | lights installed for night games |
| 1948 | Sevilla Naranjas | Expansion | Campo de Tablada | 28,200 | extra seats along the foul lines |
| 1948 | Vancouver Canadians | Lights | Athletic Park |  | lights installed for night games |
| 1949 | Barranquilla Caimanes | Expansion | Parque El Prado | 26,400 | an expanded upper deck |
| 1949 | Buenos Aires Gauchos | Expansion | Campo de Belgrano | 35,800 | a second deck over the grandstand |
| 1949 | Cleveland Guardians | Fences | Lexington Avenue Park |  | a wire fence cuts off the deepest part of the outfield: center comes in from 450 feet to 400; the tall wall stays where it is |
| 1949 | Edmonton Klondikers | New ballpark | Rossdale Field | 23,500 | the park the club joined the league with |
| 1949 | Glasgow Thistles | Expansion | Clydeside Park | 34,100 | a second deck over the grandstand |
| 1949 | Lagos Lions | Expansion | Yaba Ground | 35,200 | extra seats along the foul lines |
| 1949 | Madrid Blancos | Fences | Estadio de la Castellana |  | an inner fence goes up, with the bullpens behind it: center comes in from 430 feet to 405; the tall wall stays where it is |
| 1949 | Maracaibo Águilas | Expansion | Estadio del Milagro | 31,900 | new bleachers in the outfield |
| 1949 | Munich Monks | Expansion | Stadion Sendling | 34,800 | a second deck over the grandstand |
| 1949 | Naples Vesuvians | Expansion | Stadio del Vomero | 35,900 | a second deck over the grandstand |
| 1949 | Prague Golems | Fences | Stadion Vinohrady |  | new bleachers are built in front of the old wall: center comes in from 425 feet to 415; the tall wall stays where it is |
| 1949 | San Antonio Missions | Fences | Mission Road Park |  | the new fence comes down after 6 seasons, and center is 440 feet again |
| 1949 | Tehran Simurghs | New ballpark | Amjadieh Ground | 25,500 | the park the club joined the league with |
| 1950 | Auckland Tuatara | Fences | Western Springs Park |  | an inner fence goes up, with the bullpens behind it: center comes in from 430 feet to 400 |
| 1950 | Bangkok Elephants | Expansion | Sa Pathum Field | 37,500 | a second deck over the grandstand |
| 1950 | Indianapolis Racers | Fences | Fall Creek Park |  | new bleachers are built in front of the old wall: center comes in from 435 feet to 415; the tall wall stays where it is |
| 1950 | Liverpool Liverbirds | New ballpark | Wavertree Stadium | 27,500 | the park the club joined the league with |
| 1950 | Manila Typhoons | Fences | Wallace Field |  | a wire fence cuts off the deepest part of the outfield: center comes in from 430 feet to 415 |
| 1950 | Melbourne Aces | Expansion | Jolimont Park | 36,300 | a second deck over the grandstand |
| 1950 | Mérida Henequeneros | New ballpark | Estadio Itzimná | 26,000 | the park the club joined the league with |
| 1950 | Nashville Sounds | Expansion | Cumberland Park | 35,800 | an expanded upper deck |
| 1950 | San Antonio Missions | Expansion | Mission Road Park | 32,800 | a second deck over the grandstand |
| 1950 | Tampa Bay Rays | Expansion | Hillsborough Park | 27,800 | a second deck over the grandstand |
| 1951 | Chicago White Sox | Expansion | Bridgeport Park | 37,500 | new bleachers in the outfield |
| 1951 | Manila Typhoons | Expansion | Wallace Field | 38,200 | new bleachers in the outfield |
| 1951 | Munich Monks | Fences | Stadion Sendling |  | a low board fence goes up in front of the old one: center comes in from 430 feet to 405 |
| 1951 | Nashville Sounds | Fences | Cumberland Park |  | new bleachers are built in front of the old wall: center comes in from 425 feet to 415; the tall wall stays where it is |
| 1951 | New Orleans Pelicans | Fences | Tulane Avenue Park |  | new bleachers are built in front of the old wall: center comes in from 440 feet to 405; the tall wall stays where it is |
| 1951 | Oklahoma City Comets | Expansion | Belle Isle Field | 36,500 | extra seats along the foul lines |
| 1951 | Richmond Flying Squirrels | Expansion | Boulevard Field | 34,300 | a second deck over the grandstand |
| 1951 | Riyadh Stallions | Expansion | Manfuhah Ground | 34,700 | new bleachers in the outfield |
| 1951 | Rochester Lilacs | Expansion | Bay Street Park | 31,200 | extra seats along the foul lines |
| 1951 | Sapporo Fighters | Expansion | Maruyama Kyujo | 27,900 | a second deck over the grandstand |
| 1951 | Shanghai Dragons | Expansion | Kiangwan Field | 36,300 | extra seats along the foul lines |
| 1951 | Vienna Waltz | Expansion | Stadion Simmering | 25,100 | new bleachers in the outfield |
| 1952 | Cairo Pharaohs | Expansion | Shubra Ground | 30,100 | a second deck over the grandstand |
| 1952 | Casablanca Atlas | New ballpark | Stade d'Anfa | 26,500 | the park the club joined the league with |
| 1952 | Dubai Falcons | Expansion | Deira Ground | 43,000 | an expanded upper deck |
| 1952 | Fukuoka Hawks | Expansion | Nishijin Kyujo | 29,300 | new bleachers in the outfield |
| 1952 | Havana Industriales | Fences | Parque del Cerro |  | a row of box seats goes in where the outfield was deepest: center comes in from 445 feet to 415 |
| 1952 | Hong Kong Junks | Expansion | Causeway Bay Ground | 26,300 | a second deck over the grandstand |
| 1952 | Lisbon Caravels | Fences | Estádio da Ajuda |  | a row of box seats goes in where the outfield was deepest: center comes in from 430 feet to 415; the tall wall stays where it is |
| 1952 | Oakland Acorns | New ballpark | Lake Merritt Stadium | 27,000 | the park the club joined the league with |
| 1952 | Omaha Storm Chasers | Expansion | Riverview Field | 36,100 | extra seats along the foul lines |
| 1952 | Sevilla Naranjas | Fences | Campo de Tablada |  | a low board fence goes up in front of the old one: center comes in from 440 feet to 410 |
| 1952 | Vienna Waltz | Fences | Stadion Simmering |  | a row of box seats goes in where the outfield was deepest: center comes in from 435 feet to 400; the tall wall stays where it is |
| 1952 | Winnipeg Grain Kings | Fences | Happyland Park |  | a row of box seats goes in where the outfield was deepest: center comes in from 440 feet to 410 |
| 1953 | Atlanta Braves | New ballpark | Atlanta Memorial Stadium | 45,200 | municipal stadium: a new home |
| 1953 | Dubai Falcons | Fences | Deira Ground |  | an inner fence goes up, with the bullpens behind it: center comes in from 425 feet to 410 |
| 1953 | Guatemala City Quetzales | New ballpark | Estadio La Aurora | 26,000 | the park the club joined the league with |
| 1953 | Louisville Sluggers | Expansion | Beargrass Field | 30,500 | a second deck over the grandstand |
| 1953 | Maracaibo Águilas | New ballpark | Estadio Nacional de Béisbol | 39,100 | municipal stadium: a new home |
| 1953 | Milwaukee Brewers | Expansion | Menomonee Field | 38,800 | extra seats along the foul lines |
| 1953 | Panama City Canaleros | Fences | Parque de Bellavista |  | the new fence comes down after 5 seasons, and center is 425 feet again |
| 1953 | Raleigh Oaks | New ballpark | Raleigh Stadium | 42,400 | municipal stadium: a new home |
| 1953 | Tel Aviv Sabras | New ballpark | Yarkon Stadium | 25,500 | the park the club joined the league with |
| 1954 | Barcelona Blaugrana | New ballpark | Estadio Municipal de Barcelona | 43,600 | municipal stadium: a new home |
| 1954 | Berlin Bears | New ballpark | Städtisches Stadion Berlin | 39,700 | municipal stadium: a new home |
| 1954 | Charlotte Knights | Fences | Dilworth Park |  | a row of box seats goes in where the outfield was deepest: center comes in from 430 feet to 410; the tall wall stays where it is |
| 1954 | Kuala Lumpur Harimau | New ballpark | Ampang Stadium | 26,000 | the park the club joined the league with |
| 1954 | Minnesota Twins | Expansion | Lake Street Park | 32,800 | a second deck over the grandstand |
| 1954 | Monterrey Sultanes | Renovation | Parque del Obispado | 40,600 | rebuilt in place, same name |
| 1954 | Naples Vesuvians | New ballpark | Stadio Comunale di Napoli | 43,100 | municipal stadium: a new home |
| 1954 | San José Cafetaleros | New ballpark | Estadio La Sabana | 25,000 | the park the club joined the league with |
| 1954 | Santo Domingo Tigres | New ballpark | Estadio Municipal de Santo Domingo | 39,700 | municipal stadium: a new home |
| 1955 | Calgary Broncs | New ballpark | Bow River Stadium | 25,500 | the park the club joined the league with |
| 1955 | Doha Pearls | Expansion | Al-Rumaila Ground | 34,600 | extra seats along the foul lines |
| 1955 | Guadalajara Mariachis | Renovation | Parque Agua Azul | 38,700 | rebuilt in place, same name |
| 1955 | Hamburg Hanseatics | New ballpark | Elbstadion | 45,200 | municipal stadium: a new home |
| 1955 | Houston Astros | Fences | Buffalo Bayou Park |  | a row of box seats goes in where the outfield was deepest: center comes in from 455 feet to 420; the tall wall stays where it is |
| 1955 | Mexico City Diablos Rojos | Modernization | Estadio de la Condesa | 37,800 | suites added, the outfield rebuilt |
| 1955 | Rio de Janeiro Cariocas | New ballpark | Estádio Municipal do Rio | 52,400 | municipal stadium: a new home |
| 1955 | San Diego Padres | Expansion | Balboa Field | 30,100 | a second deck over the grandstand |
| 1955 | San Francisco Giants | Fences | Potrero Field |  | a low board fence goes up in front of the old one: center comes in from 425 feet to 405; the tall wall stays where it is |
| 1955 | Surabaya Sharks | New ballpark | Stadion Wonokromo | 26,500 | the park the club joined the league with |
| 1955 | Taipei Brothers | Expansion | Yuanshan Field | 39,800 | extra seats along the foul lines |
| 1955 | Toronto Blue Jays | New ballpark | Toronto Memorial Stadium | 49,900 | municipal stadium: a new home |
| 1956 | Abu Dhabi Oryx | Modernization | Al-Bateen Ground | 26,400 | new seats, scoreboard and concourses |
| 1956 | Adelaide Magpies | Expansion | Jubilee Oval | 31,400 | extra seats along the foul lines |
| 1956 | Barranquilla Caimanes | Expansion | Parque El Prado | 29,300 | extra seats along the foul lines |
| 1956 | Buenos Aires Gauchos | Modernization | Campo de Belgrano | 37,500 | new seats, scoreboard and concourses |
| 1956 | Buffalo Bisons | Expansion | Elmwood Field | 32,500 | extra seats along the foul lines |
| 1956 | Busan Seagulls | New ballpark | Busan Civic Stadium | 51,100 | municipal stadium: a new home |
| 1956 | Copenhagen Vikings | New ballpark | Fælled Stadion | 26,000 | the park the club joined the league with |
| 1956 | Denver Grizzlies | New ballpark | Cherry Creek Stadium | 27,000 | the park the club joined the league with |
| 1956 | Dublin Shamrocks | New ballpark | Dublin Stadium | 41,800 | municipal stadium: a new home |
| 1956 | Fukuoka Hawks | Expansion | Nishijin Kyujo | 32,300 | a second deck over the grandstand |
| 1956 | Madrid Blancos | Modernization | Estadio de la Castellana | 32,300 | new seats, scoreboard and concourses |
| 1956 | Managua Volcanes | New ballpark | Estadio Municipal de Managua | 49,000 | municipal stadium: a new home |
| 1956 | Montreal Expos | Expansion | Parc Maisonneuve | 28,300 | new bleachers in the outfield |
| 1956 | New York Yankees | Expansion | Harlem River Field | 35,100 | an expanded upper deck |
| 1956 | Paris Musketeers | New ballpark | Stade municipal de Paris | 41,700 | municipal stadium: a new home |
| 1956 | Porto Dragões | Expansion | Estádio de Campanhã | 39,700 | extra seats along the foul lines |
| 1956 | Prague Golems | Renovation | Stadion Vinohrady | 43,900 | rebuilt in place, same name |
| 1956 | San Juan Senadores | Renovation | Parque del Condado | 36,900 | rebuilt in place, same name |
| 1956 | Zurich Gnomes | Expansion | Stadion Sihlfeld | 40,800 | an expanded upper deck |
| 1957 | Baltimore Orioles | Renovation | Druid Hill Field | 37,700 | rebuilt in place, same name |
| 1957 | Davao Durians | New ballpark | Bankerohan Field | 23,000 | the park the club joined the league with |
| 1957 | Havana Industriales | Expansion | Parque del Cerro | 25,300 | a second deck over the grandstand |
| 1957 | Istanbul Janissaries | Expansion | Haliç Park | 30,600 | a second deck over the grandstand |
| 1957 | Leningrad Horsemen | New ballpark | Nevsky Stadion | 51,600 | municipal stadium: a new home |
| 1957 | Los Angeles Dodgers | New ballpark | Los Angeles Stadium | 43,600 | municipal stadium: a new home |
| 1957 | Manchester Bees | New ballpark | Manchester Stadium | 45,000 | municipal stadium: a new home |
| 1957 | Mazatlán Faroleros | New ballpark | Estadio Olas Altas | 24,500 | the park the club joined the league with |
| 1957 | Milan Vipers | Fences | Stadio del Sempione |  | an inner fence goes up, with the bullpens behind it: center comes in from 425 feet to 410 |
| 1957 | Rome Gladiators | Renovation | Stadio della Rondinella | 32,800 | rebuilt in place, same name |
| 1957 | São Paulo Jaguares | New ballpark | Estádio Municipal de São Paulo | 43,400 | municipal stadium: a new home |
| 1957 | Sapporo Fighters | Expansion | Maruyama Kyujo | 35,300 | a second deck over the grandstand |
| 1957 | Tokyo Swallows | Modernization | Ueno Kyujo | 26,900 | new clubhouses and press box, a few seats removed |
| 1958 | Caracas Leones | New ballpark | Estadio Nacional de Béisbol | 49,400 | municipal stadium: a new home |
| 1958 | Jakarta Komodos | Expansion | Menteng Grounds | 34,000 | extra seats along the foul lines |
| 1958 | Lima Incas | New ballpark | Estadio del Rímac | 26,500 | the park the club joined the league with |
| 1958 | London Monarchs | New ballpark | London Stadium | 43,700 | municipal stadium: a new home |
| 1958 | Marseille Corsairs | Expansion | Stade du Rouet | 27,100 | a second deck over the grandstand |
| 1958 | Omaha Storm Chasers | New ballpark | Omaha Stadium | 40,700 | municipal stadium: a new home |
| 1958 | Tokyo Kyojin | New ballpark | Korakuen Kyujo | 45,800 | municipal stadium: a new home |
| 1958 | Wellington Gales | New ballpark | Kilbirnie Park | 22,000 | the park the club joined the league with |
| 1958 | Winnipeg Grain Kings | New ballpark | Red River Stadium | 40,300 | municipal stadium: a new home |
| 1959 | Dubai Falcons | Fences | Deira Ground |  | the new fence comes down after 6 seasons, and center is 425 feet again |
| 1959 | Hermosillo Naranjeros | Expansion | Estadio de la Alameda | 37,200 | a second deck over the grandstand |
| 1959 | Kobe Blue Wave | New ballpark | Kobe Shimin Kyujo | 40,700 | municipal stadium: a new home |
| 1959 | Melbourne Aces | Renovation | Jolimont Park | 43,800 | rebuilt in place, same name |
| 1959 | Oklahoma City Comets | New ballpark | Oklahoma City Memorial Stadium | 44,100 | municipal stadium: a new home |
| 1959 | St. Louis Cardinals | Fences | Grand Avenue Park |  | an inner fence goes up, with the bullpens behind it: center comes in from 445 feet to 400 |
| 1960 | Austin Bats | Renovation | Shoal Creek Park | 24,800 | rebuilt in place, same name |
| 1960 | Barranquilla Caimanes | Expansion | Parque El Prado | 33,000 | an expanded upper deck |
| 1960 | Boston Red Sox | Renovation | Kenmore Park | 31,700 | rebuilt in place, same name |
| 1960 | Brisbane Bandits | New ballpark | Brisbane Stadium | 45,700 | municipal stadium: a new home |
| 1960 | Brooklyn Robins | New ballpark | Brooklyn Municipal Stadium | 45,600 | municipal stadium: a new home |
| 1960 | Delhi Rajas | New ballpark | Yamuna Park | 30,000 | the park the club joined the league with |
| 1960 | Fukuoka Hawks | Expansion | Nishijin Kyujo | 38,200 | a second deck over the grandstand |
| 1960 | Johannesburg Goldminers | New ballpark | Johannesburg Memorial Stadium | 43,100 | municipal stadium: a new home |
| 1960 | Louisville Sluggers | Fences | Beargrass Field |  | an inner fence goes up, with the bullpens behind it: center comes in from 435 feet to 415; the tall wall stays where it is |
| 1960 | Memphis Chicks | New ballpark | Mid-South Stadium | 43,800 | municipal stadium: a new home |
| 1960 | Montreal Expos | Expansion | Parc Maisonneuve | 31,800 | extra seats along the foul lines |
| 1960 | Nashville Sounds | New ballpark | Nashville Stadium | 40,400 | municipal stadium: a new home |
| 1960 | Philadelphia Phillies | Renovation | Strawberry Mansion Park | 35,800 | rebuilt in place, same name |
| 1960 | San Diego Padres | Modernization | Balboa Field | 30,000 | suites added, the outfield rebuilt |
| 1960 | Valencia Navegantes | New ballpark | Estadio del Cabriales | 25,500 | the park the club joined the league with |
| 1961 | Baltimore Orioles | Expansion | Druid Hill Field | 45,800 | extra seats along the foul lines |
| 1961 | Edinburgh Unicorns | Renovation | Powderhall Park | 32,600 | rebuilt in place, same name; center comes in from 415 feet to 410 |
| 1961 | Guadalajara Mariachis | Expansion | Parque Agua Azul | 49,600 | a second deck over the grandstand |
| 1961 | Hiroshima Carp | New ballpark | Hiroshima Shimin Kyujo | 30,500 | the park the club joined the league with |
| 1961 | Manchester Bees | Expansion | Manchester Stadium | 53,500 | a second deck over the grandstand |
| 1961 | Milan Vipers | Renovation | Stadio del Sempione | 30,400 | rebuilt in place, same name |
| 1961 | Phoenix Firebirds | New ballpark | Papago Park Stadium | 28,000 | the park the club joined the league with |
| 1961 | Sapporo Fighters | Fences | Maruyama Kyujo |  | a low board fence goes up in front of the old one: center comes in from 420 feet to 410 |
| 1961 | Washington Nationals | Expansion | Seventh Street Park | 36,100 | new bleachers in the outfield |
| 1961 | Zurich Gnomes | Renovation | Stadion Sihlfeld | 52,100 | rebuilt in place, same name; center comes in from 425 feet to 400 |
| 1962 | Dublin Shamrocks | Expansion | Dublin Stadium | 46,200 | an expanded upper deck |
| 1962 | Kansas City Royals | Renovation | Blue Valley Park | 44,800 | rebuilt in place, same name |
| 1962 | Kinshasa Leopards | New ballpark | Stade du Fleuve | 30,000 | the park the club joined the league with |
| 1962 | Lisbon Caravels | Modernization | Estádio da Ajuda | 28,100 | new clubhouses and press box, a few seats removed |
| 1962 | Maracaibo Águilas | Expansion | Estadio Nacional de Béisbol | 47,900 | a second deck over the grandstand |
| 1962 | Montevideo Charrúas | New ballpark | Estadio del Cerro | 44,100 | municipal stadium: a new home |
| 1962 | Munich Monks | Renovation | Stadion Sendling | 39,400 | rebuilt in place, same name |
| 1962 | Naples Vesuvians | Expansion | Stadio Comunale di Napoli | 50,500 | extra seats along the foul lines |
| 1962 | Osaka Buffaloes | Modernization | Sakuranomiya Kyujo | 32,600 | new seats, scoreboard and concourses |
| 1962 | Porto Alegre Farrapos | New ballpark | Estádio dos Farrapos | 27,500 | the park the club joined the league with |
| 1962 | Puebla Pericos | New ballpark | Estadio Municipal de Puebla | 44,200 | municipal stadium: a new home |
| 1962 | Seoul Heroes | New ballpark | Seoul Civic Stadium | 45,600 | municipal stadium: a new home |
| 1962 | Sevilla Naranjas | Renovation | Campo de Tablada | 29,700 | rebuilt in place, same name |
| 1962 | Vancouver Canadians | Expansion | Athletic Park | 36,500 | an expanded upper deck |
| 1963 | Abidjan Lagunaires | New ballpark | Stade de la Lagune | 32,000 | the park the club joined the league with |
| 1963 | Boise Spuds | New ballpark | Boise Municipal Stadium | 26,000 | the park the club joined the league with |
| 1963 | Dakar Baobabs | New ballpark | Stade de la Teranga | 41,700 | municipal stadium: a new home |
| 1963 | Jakarta Komodos | Expansion | Menteng Grounds | 37,100 | new bleachers in the outfield |
| 1963 | Madrid Blancos | Expansion | Estadio de la Castellana | 40,300 | new bleachers in the outfield |
| 1963 | Monterrey Sultanes | Expansion | Parque del Obispado | 51,100 | an expanded upper deck |
| 1963 | Mumbai Monsoon | Expansion | Dadar Ground | 31,800 | new bleachers in the outfield |
| 1963 | San Francisco Giants | New ballpark | San Francisco Stadium | 41,100 | municipal stadium: a new home |
| 1963 | Yokohama BayStars | New ballpark | Yokohama Koen Yakyujo | 40,200 | municipal stadium: a new home |
| 1964 | Accra Black Stars | Expansion | Korle Ground | 28,100 | extra seats along the foul lines |
| 1964 | Hermosillo Naranjeros | Modernization | Estadio de la Alameda | 38,200 | suites added, the outfield rebuilt |
| 1964 | Perth Heat | Expansion | Burswood Park | 40,000 | new bleachers in the outfield |
| 1964 | Pyongyang Supreme Leaders | Renovation | Moran Hill Ground | 36,100 | rebuilt in place, same name |
| 1964 | San Antonio Missions | Renovation | Mission Road Park | 42,000 | rebuilt in place, same name; center comes in from 440 feet to 410 |
| 1964 | Toronto Blue Jays | Expansion | Toronto Memorial Stadium | 56,300 | new bleachers in the outfield |
| 1965 | Baltimore Orioles | Expansion | Druid Hill Field | 59,600 | extra seats along the foul lines |
| 1965 | Bangkok Elephants | Modernization | Sa Pathum Field | 36,800 | suites added, the outfield rebuilt |
| 1965 | Cape Town Penguins | New ballpark | Cape Town Memorial Stadium | 44,200 | municipal stadium: a new home |
| 1965 | Charlotte Knights | Renovation | Dilworth Park | 46,500 | rebuilt in place, same name |
| 1965 | Chicago Whales | Modernization | Weeghman Park | 30,900 | new clubhouses and press box, a few seats removed |
| 1965 | Cleveland Guardians | New ballpark | Cleveland Stadium | 42,200 | municipal stadium: a new home |
| 1965 | Hong Kong Junks | Expansion | Causeway Bay Ground | 30,800 | extra seats along the foul lines |
| 1965 | Houston Astros | Renovation | Buffalo Bayou Park | 47,900 | rebuilt in place, same name; center comes in from 420 feet to 420 |
| 1965 | Manchester Bees | Expansion | Manchester Stadium | 65,500 | an expanded upper deck |
| 1965 | Melbourne Aces | Expansion | Jolimont Park | 56,500 | an expanded upper deck |
| 1965 | Minnesota Twins | Expansion | Lake Street Park | 36,300 | extra seats along the foul lines |
| 1965 | New Orleans Pelicans | New ballpark | New Orleans Stadium | 42,900 | municipal stadium: a new home |
| 1965 | Porto Dragões | New ballpark | Estádio Nacional de Beisebol | 43,100 | municipal stadium: a new home |
| 1965 | Richmond Flying Squirrels | Renovation | Boulevard Field | 42,200 | rebuilt in place, same name |
| 1965 | Vienna Waltz | New ballpark | Volksparkstadion Wien | 36,700 | municipal stadium: a new home |
| 1966 | Montreal Expos | New ballpark | Stade olympique de Montreal | 41,100 | municipal stadium: a new home |
| 1966 | Omaha Storm Chasers | Expansion | Omaha Stadium | 53,700 | a second deck over the grandstand |
| 1966 | Raleigh Oaks | Expansion | Raleigh Stadium | 53,500 | an expanded upper deck |
| 1966 | Rochester Lilacs | New ballpark | Genesee Stadium | 42,300 | municipal stadium: a new home |
| 1966 | Sapporo Fighters | Modernization | Maruyama Kyujo | 32,900 | new seats, scoreboard and concourses |
| 1966 | Sydney Blue Sox | Modernization | Rushcutters Bay Ground | 41,800 | new seats, scoreboard and concourses |
| 1966 | Torreón Algodoneros | Expansion | Estadio del Nazas | 32,000 | a second deck over the grandstand |
| 1967 | Athens Olympians | Expansion | Goudi Field | 29,000 | new bleachers in the outfield |
| 1967 | Auckland Tuatara | New ballpark | Auckland Stadium | 45,800 | municipal stadium: a new home |
| 1967 | Madrid Blancos | Expansion | Estadio de la Castellana | 40,400 | new bleachers in the outfield |
| 1967 | Monterrey Sultanes | Expansion | Parque del Obispado | 64,000 | extra seats along the foul lines |
| 1967 | São Paulo Jaguares | Expansion | Estádio Municipal de São Paulo | 50,900 | new bleachers in the outfield |
| 1968 | Accra Black Stars | New ballpark | Accra Memorial Stadium | 39,300 | municipal stadium: a new home |
| 1968 | Detroit Tigers | Renovation | Corktown Park | 34,500 | rebuilt in place, same name |
| 1968 | Doha Pearls | Modernization | Al-Rumaila Ground | 32,800 | new clubhouses and press box, a few seats removed |
| 1968 | Dublin Shamrocks | Expansion | Dublin Stadium | 61,200 | a second deck over the grandstand |
| 1968 | Indianapolis Racers | Expansion | Fall Creek Park | 28,300 | an expanded upper deck |
| 1968 | Lagos Lions | Expansion | Yaba Ground | 37,000 | new bleachers in the outfield |
| 1968 | Manila Typhoons | New ballpark | Manila Memorial Stadium | 39,900 | municipal stadium: a new home |
| 1968 | Marseille Corsairs | Renovation | Stade du Rouet | 33,000 | rebuilt in place, same name; center comes in from 415 feet to 410 |
| 1968 | Miami Marlins | New ballpark | Miami Memorial Stadium | 45,300 | municipal stadium: a new home |
| 1968 | Panama City Canaleros | New ballpark | Estadio Municipal de Panamá | 44,500 | municipal stadium: a new home |
| 1968 | Rio de Janeiro Cariocas | Expansion | Estádio Municipal do Rio | 60,100 | an expanded upper deck |
| 1968 | Riyadh Stallions | New ballpark | Riyadh Stadium | 39,900 | municipal stadium: a new home |
| 1968 | Washington Nationals | Expansion | Seventh Street Park | 41,200 | new bleachers in the outfield |
| 1969 | Addis Ababa Walias | New ballpark | Addis Ababa Stadium | 26,000 | the park the club joined the league with |
| 1969 | Algiers Fennecs | New ballpark | Stade du 5 Juillet | 30,000 | the park the club joined the league with |
| 1969 | Barranquilla Caimanes | Renovation | Parque El Prado | 37,100 | rebuilt in place, same name; center comes in from 420 feet to 400 |
| 1969 | Belo Horizonte Mineiros | New ballpark | Mineirão | 34,000 | the park the club joined the league with |
| 1969 | Kaohsiung Whales | New ballpark | Kaohsiung Municipal Stadium | 32,000 | the park the club joined the league with |
| 1969 | Medellín Paisas | New ballpark | Estadio Atanasio Girardot | 30,000 | the park the club joined the league with |
| 1969 | Melbourne Aces | Expansion | Jolimont Park | 66,800 | an expanded upper deck |
| 1969 | Perth Heat | Renovation | Burswood Park | 51,000 | rebuilt in place, same name; center comes in from 440 feet to 400 |
| 1969 | Pittsburgh Pirates | Modernization | Allegheny Field | 27,200 | new clubhouses and press box, a few seats removed |
| 1969 | Port of Spain Steelpans | New ballpark | Queen's Park Stadium | 22,000 | the park the club joined the league with |
| 1969 | Rosario Canallas | New ballpark | Estadio Municipal de Rosario | 31,000 | the park the club joined the league with |
| 1969 | San Juan Senadores | Expansion | Parque del Condado | 48,000 | an expanded upper deck |
| 1969 | Stockholm Crowns | New ballpark | Råsunda Bollplan | 28,000 | the park the club joined the league with |
| 1969 | Tampa Bay Rays | New ballpark | Tampa Bay Stadium | 48,800 | municipal stadium: a round concrete bowl on the old army airfield; the outfield drains straight into a retention pond behind center |
| 1970 | Cincinnati Reds | New ballpark | Ohio River Stadium | 48,700 | municipal stadium: on the river landing, built up on a garage above the flood line; the towboats blow for every Reds home run |
| 1970 | Dallas Rangers | New ballpark | Dallas Memorial Stadium | 37,200 | municipal stadium: sunk forty feet below the prairie, so the wind passes over the top and the upper deck is at street level |
| 1970 | Dhaka Rickshaws | New ballpark | Dacca Stadium | 33,000 | the park the club joined the league with |
| 1970 | Guadalajara Mariachis | Expansion | Parque Agua Azul | 58,300 | an expanded upper deck |
| 1970 | Knoxville Smokies | New ballpark | Knoxville Municipal Stadium | 27,000 | the park the club joined the league with |
| 1970 | Milwaukee Brewers | Renovation | Menomonee Field | 47,400 | rebuilt in place, same name; center comes in from 420 feet to 405 |
| 1970 | Minnesota Twins | New ballpark | Minnesota Memorial Stadium | 41,900 | municipal stadium: out among the beet fields south of the Twin Cities, all steel and colored panels, with snow piled behind left until May |
| 1970 | Pyongyang Supreme Leaders | Expansion | Moran Hill Ground | 45,000 | extra seats along the foul lines |
| 1970 | Seattle Mariners | Modernization | Rainier Valley Park | 34,400 | new clubhouses and press box, a few seats removed |
| 1970 | Shanghai Dragons | New ballpark | Shanghai Intercontinental Stadium | 41,800 | municipal stadium: a wide ring of white concrete with a moat between the seats and the field to keep the crowds off it |
| 1970 | St. Louis Cardinals | New ballpark | St. Louis Memorial Stadium | 40,600 | municipal stadium: a ring of thin concrete arches near the riverfront; in August the heat sits in the bowl and the ball carries |
| 1970 | Toronto Blue Jays | Expansion | Toronto Memorial Stadium | 63,100 | extra seats along the foul lines |
| 1970 | Valencia Ratpenats | New ballpark | Estadi Municipal de València | 41,300 | municipal stadium: round and tiled in blue and white, on the road to the orange groves; the smoke of the March fireworks hangs in the bowl |
| 1971 | Austin Bats | Expansion | Shoal Creek Park | 32,700 | a second deck over the grandstand |
| 1971 | Bogotá Libertadores | New ballpark | Estadio Distrital de Bogotá | 44,400 | municipal stadium: 8,600 feet up on the savanna, where the thin air carries everything; high fences all round to keep the scores down |
| 1971 | Bordeaux Vignerons | Renovation | Parc Lescure | 29,300 | rebuilt in place, same name; center comes in from 420 feet to 405 |
| 1971 | Dubai Falcons | Renovation | Deira Ground | 48,200 | rebuilt in place, same name; center comes in from 425 feet to 410 |
| 1971 | Hamburg Hanseatics | Expansion | Elbstadion | 52,900 | an expanded upper deck |
| 1971 | Havana Industriales | Modernization | Parque del Cerro | 24,400 | suites added, the outfield rebuilt |
| 1971 | Hiroshima Carp | Expansion | Hiroshima Shimin Kyujo | 38,000 | extra seats along the foul lines |
| 1971 | London Monarchs | Expansion | London Stadium | 58,500 | new bleachers in the outfield |
| 1971 | Louisville Sluggers | New ballpark | Louisville Municipal Stadium | 43,900 | municipal stadium: at the state fairgrounds, a concrete horseshoe closed with bleachers; in August the midway lights turn behind center field |
| 1971 | Mumbai Monsoon | Modernization | Dadar Ground | 30,800 | new seats, scoreboard and concourses |
| 1971 | Portland Beavers | Renovation | Willamette Heights Park | 29,000 | rebuilt in place, same name; center comes in from 420 feet to 405 |
| 1971 | Santo Domingo Tigres | Expansion | Estadio Municipal de Santo Domingo | 44,600 | extra seats along the foul lines |
| 1971 | Torreón Algodoneros | New ballpark | Estadio Municipal de Torreón | 46,300 | municipal stadium: an open bowl on the edge of the desert, with cotton fields past the parking lot; dust storms in spring turn the lights brown |
| 1972 | Amsterdam Ajax | Modernization | Amstelstadion | 27,600 | suites added, the outfield rebuilt |
| 1972 | Athens Olympians | New ballpark | Athens Stadium | 44,200 | municipal stadium: a white concrete bowl on the northern edge of the city, open at the south end toward the hills; the dry summer north wind, the meltemi, blows out to center |
| 1972 | Boise Spuds | Expansion | Boise Municipal Stadium | 33,300 | new bleachers in the outfield |
| 1972 | Chihuahua Revolucionarios | Renovation | Parque Nombre de Dios | 28,600 | rebuilt in place, same name; center comes in from 440 feet to 415 |
| 1972 | Culiacán Tomateros | New ballpark | Estadio Municipal de Culiacán | 26,000 | the park the club joined the league with |
| 1972 | Davao Durians | Expansion | Bankerohan Field | 28,200 | a second deck over the grandstand |
| 1972 | Hollywood Stars | New ballpark | Cahuenga Stadium | 45,200 | municipal stadium: cut into the hillside at the mouth of the Cahuenga Pass; the sun drops behind the hills by the fourth inning |
| 1972 | Houston Astros | Expansion | Buffalo Bayou Park | 57,400 | a second deck over the grandstand |
| 1972 | Indianapolis Racers | New ballpark | Indianapolis Memorial Stadium | 41,900 | municipal stadium: east of downtown, a concrete ring sunk below the street so fans walk in at the top; every May the engines at the Speedway carry across town |
| 1972 | Karachi Kings | New ballpark | Karachi Municipal Stadium | 36,000 | the park the club joined the league with |
| 1972 | Kobe Blue Wave | Expansion | Kobe Shimin Kyujo | 46,500 | an expanded upper deck |
| 1972 | Liverpool Liverbirds | Expansion | Wavertree Stadium | 33,900 | a second deck over the grandstand |
| 1972 | San José Cafetaleros | Expansion | Estadio La Sabana | 31,500 | new bleachers in the outfield |
| 1972 | Santiago Huasos | New ballpark | Estadio Cordillera | 48,200 | municipal stadium: an open bowl on the east side, with the snow of the Andes over the center-field fence; thin, dry air helps the long ball |
| 1972 | Shizuoka Fujiyamas | Renovation | Sunpu Field | 31,300 | rebuilt in place, same name |
| 1973 | Abidjan Lagunaires | Expansion | Stade de la Lagune | 35,300 | a second deck over the grandstand |
| 1973 | Boston Red Sox | Expansion | Kenmore Park | 41,500 | an expanded upper deck |
| 1973 | Buffalo Bisons | New ballpark | Niagara Frontier Stadium | 44,700 | municipal stadium: on filled land at the outer harbor, open to Lake Erie; the ice held back at the head of the Niagara River keeps April nights near freezing, and a statue of Jody Griffin stands at the main gate |
| 1973 | Charlotte Knights | Expansion | Dilworth Park | 55,000 | extra seats along the foul lines |
| 1973 | Fukuoka Hawks | New ballpark | Najima Kyujo | 41,400 | municipal stadium: at Najima, by the mouth of the Tatara River, a plain concrete ring near the old flying-boat station; planes coming in to Itazuke pass low over the lights |
| 1973 | Istanbul Janissaries | New ballpark | Balmumcu Stadyumu | 43,700 | municipal stadium: on the heights at Balmumcu above Ortaköy, opened the same year as the first bridge over the Bosphorus, whose towers show beyond the high fence in center |
| 1973 | Kuala Lumpur Harimau | Expansion | Ampang Stadium | 31,800 | extra seats along the foul lines |
| 1973 | Lima Incas | Expansion | Estadio del Rímac | 33,200 | extra seats along the foul lines |
| 1973 | Nairobi Runners | New ballpark | Athi Plains Stadium | 39,200 | municipal stadium: out the Mombasa road on the edge of the Athi Plains, across from the game park; at 5,400 feet the ball carries, so the fences are the deepest of the new round parks of its year |
| 1973 | New York Yankees | New ballpark | Mott Haven Stadium | 45,300 | municipal stadium: in the South Bronx near the foot of the Triborough Bridge, a round concrete bowl that keeps a short right field for left-handed hitters; the old park's flagpole stands behind the center-field fence, and a statue of Kane Buckley in the plaza outside |
| 1973 | Oakland Acorns | Expansion | Lake Merritt Stadium | 33,200 | extra seats along the foul lines |
| 1973 | Singapore Merlions | New ballpark | Tanjong Rhu Stadium | 36,300 | municipal stadium: on the sandspit at Tanjong Rhu, beside the boatyards of the Kallang Basin; an open monsoon drain runs along the front of the stands to carry off the afternoon rain |
| 1973 | Washington Nationals | New ballpark | Federal City Stadium | 50,300 | municipal stadium: on Buzzard Point, where the Anacostia meets the Potomac, with the Capitol dome above the left-field rim; the right-field wall is raised a little in memory of the old park's, and a statue of Phil Thorson stands at the home-plate gate |
| 1974 | Belgrade Wolves | New ballpark | Stadion Novi Beograd | 41,600 | municipal stadium: raw ribbed concrete among the new blocks across the Sava; the košava wind blows across the field from the east in spring |
| 1974 | Brisbane Bandits | Expansion | Brisbane Stadium | 57,900 | new bleachers in the outfield |
| 1974 | Cairo Pharaohs | Modernization | Shubra Ground | 28,900 | new seats, scoreboard and concourses |
| 1974 | Chicago White Sox | Renovation | Bridgeport Park | 43,600 | rebuilt in place, same name |
| 1974 | Cologne Heinzels | New ballpark | Rheinstadion Köln | 42,900 | municipal stadium: eight steel light towers over a square stand beside the Rhine meadows; river fog drifts over the outfield in April and October |
| 1974 | Columbus Clippers | New ballpark | Scioto Municipal Stadium | 32,000 | the park the club joined the league with |
| 1974 | Glasgow Thistles | Renovation | Clydeside Park | 36,200 | rebuilt in place, same name |
| 1974 | Hagåtña Coconut Crabs | New ballpark | Paseo Field | 24,000 | the park the club joined the league with |
| 1974 | Havana Almendares Alacranes | New ballpark | Estadio Ribera del Almendares | 46,500 | municipal stadium: on the wooded west bank of the Almendares, under thin folded-concrete roofs; the river damp makes a slow infield at night |
| 1974 | Lagos Lions | Renovation | Yaba Ground | 47,900 | rebuilt in place, same name; center comes in from 430 feet to 400 |
| 1974 | Leningrad Horsemen | Expansion | Nevsky Stadion | 58,900 | an expanded upper deck |
| 1974 | London Ravens | Renovation | Mile End Park | 32,800 | rebuilt in place, same name; center comes in from 415 feet to 405 |
| 1974 | Philadelphia Phillies | Expansion | Strawberry Mansion Park | 46,300 | new bleachers in the outfield |
| 1974 | Wellington Gales | Expansion | Kilbirnie Park | 28,700 | new bleachers in the outfield |
| 1975 | Atlanta Braves | Expansion | Atlanta Memorial Stadium | 50,800 | extra seats along the foul lines |
| 1975 | Calgary Broncs | Expansion | Bow River Stadium | 33,600 | extra seats along the foul lines |
| 1975 | Casablanca Atlas | Expansion | Stade d'Anfa | 34,400 | a second deck over the grandstand |
| 1975 | Edmonton Klondikers | Expansion | Rossdale Field | 30,800 | extra seats along the foul lines |
| 1975 | Jakarta Komodos | New ballpark | Stadion Cempaka Putih | 46,600 | municipal stadium: a new home |
| 1975 | Little Rock Pinnacles | New ballpark | Arkansas River Stadium | 38,400 | municipal stadium: a concrete bowl on the south bank of the Arkansas, with barges passing under the bridges beyond right |
| 1975 | Newark Peppers | New ballpark | Newark Meadows Stadium | 44,600 | municipal stadium: out on the tidal meadows between the turnpike and the airport; the reeds grow up to the fence and jets pass low over left |
| 1975 | Oslo Trolls | New ballpark | Ekeberg Stadion | 26,500 | the park the club joined the league with |
| 1975 | Santo Domingo Tigres | Expansion | Estadio Municipal de Santo Domingo | 55,000 | a second deck over the grandstand |
| 1975 | Savannah Privateers | New ballpark | Bull River Stadium | 24,500 | the park the club joined the league with |
| 1975 | Taipei Brothers | Renovation | Yuanshan Field | 51,300 | rebuilt in place, same name; center comes in from 420 feet to 405 |
| 1975 | Valencia Navegantes | Expansion | Estadio del Cabriales | 32,700 | new bleachers in the outfield |
| 1975 | Vancouver Canadians | Modernization | Athletic Park | 34,400 | new seats, scoreboard and concourses |
| 1975 | Veracruz Jarochos | Renovation | Parque del Malecón | 31,800 | rebuilt in place, same name; center comes in from 410 feet to 400 |
| 1976 | Algiers Fennecs | Expansion | Stade du 5 Juillet | 38,400 | an expanded upper deck |
| 1976 | Brooklyn Robins | Expansion | Brooklyn Municipal Stadium | 51,800 | an expanded upper deck |
| 1976 | Calcutta Royal Bengals | New ballpark | Salt Lake Stadium | 53,600 | municipal stadium: on the reclaimed salt marsh east of the city, a deep three-tier ring; the outfield floods in the July monsoon and the ball dies in the wet grass |
| 1976 | Charleston Palmettos | New ballpark | Charleston Harbor Stadium | 43,800 | municipal stadium: on filled ground by the harbor mouth, raised on pilings above the storm tides; the sea breeze blows in from right until dark |
| 1976 | Johannesburg Goldminers | Expansion | Johannesburg Memorial Stadium | 54,600 | new bleachers in the outfield |
| 1976 | Los Angeles Dodgers | Expansion | Los Angeles Stadium | 54,800 | new bleachers in the outfield |
| 1976 | Madrid Gatos | Renovation | Campo de Vallecas | 31,400 | rebuilt in place, same name; center comes in from 425 feet to 405 |
| 1976 | Marseille Corsairs | Expansion | Stade du Rouet | 38,100 | new bleachers in the outfield |
| 1976 | Munich Monks | Expansion | Stadion Sendling | 45,800 | a second deck over the grandstand |
| 1976 | Oklahoma City Comets | Expansion | Oklahoma City Memorial Stadium | 53,200 | a second deck over the grandstand |
| 1976 | Riyadh Stallions | Expansion | Riyadh Stadium | 46,400 | extra seats along the foul lines |
| 1976 | Sevilla Naranjas | Expansion | Campo de Tablada | 35,300 | new bleachers in the outfield |
| 1976 | Stockholm Crowns | Expansion | Råsunda Bollplan | 36,900 | a second deck over the grandstand |
| 1976 | Tokyo Kyojin | Expansion | Korakuen Kyujo | 51,600 | an expanded upper deck |
| 1977 | Bangkok Elephants | Expansion | Sa Pathum Field | 38,000 | new bleachers in the outfield |
| 1977 | Dallas Rangers | Expansion | Dallas Memorial Stadium | 47,900 | extra seats along the foul lines |
| 1977 | Delhi Rajas | Expansion | Yamuna Park | 36,700 | an expanded upper deck |
| 1977 | Guatemala City Quetzales | Expansion | Estadio La Aurora | 32,800 | an expanded upper deck |
| 1977 | Kaohsiung Whales | Expansion | Kaohsiung Municipal Stadium | 37,200 | an expanded upper deck |
| 1977 | Knoxville Smokies | Expansion | Knoxville Municipal Stadium | 35,600 | new bleachers in the outfield |
| 1977 | Peking Phoenix | New ballpark | Capital Stadium | 49,500 | municipal stadium: a wide ring by the western avenue, with card displays in the stands; dust off the Gobi yellows the sky in April |
| 1977 | Rome Eagles | New ballpark | Stadio dell'EUR | 47,300 | municipal stadium: among the white marble arcades of the EUR quarter, with a colonnade standing over the center-field fence |
| 1977 | San Antonio Missions | Expansion | Mission Road Park | 47,900 | an expanded upper deck |
| 1977 | Sapporo Fighters | Expansion | Maruyama Kyujo | 39,200 | an expanded upper deck |
| 1977 | Surabaya Sharks | Expansion | Stadion Wonokromo | 34,000 | new bleachers in the outfield |
| 1977 | Tehran Simurghs | Expansion | Amjadieh Ground | 32,700 | an expanded upper deck |
| 1977 | Winnipeg Grain Kings | Modernization | Red River Stadium | 39,200 | new clubhouses and press box, a few seats removed |
| 1977 | Yokohama BayStars | Expansion | Yokohama Koen Yakyujo | 49,500 | extra seats along the foul lines |
| 1978 | Adelaide Magpies | Renovation | Jubilee Oval | 33,400 | rebuilt in place, same name |
| 1978 | Denver Grizzlies | Expansion | Cherry Creek Stadium | 33,600 | extra seats along the foul lines |
| 1978 | Doha Pearls | Expansion | Al-Rumaila Ground | 34,600 | extra seats along the foul lines |
| 1978 | Fukuoka Hawks | Expansion | Najima Kyujo | 51,500 | a second deck over the grandstand |
| 1978 | Medellín Paisas | Expansion | Estadio Atanasio Girardot | 36,900 | a second deck over the grandstand |
| 1978 | Nairobi Runners | Expansion | Athi Plains Stadium | 50,800 | new bleachers in the outfield |
| 1978 | Philadelphia Phillies | Expansion | Strawberry Mansion Park | 51,500 | new bleachers in the outfield |
| 1978 | Phoenix Firebirds | Expansion | Papago Park Stadium | 35,100 | a second deck over the grandstand |
| 1978 | Puebla Pericos | Expansion | Estadio Municipal de Puebla | 50,900 | an expanded upper deck |
| 1978 | Richmond Flying Squirrels | Expansion | Boulevard Field | 48,100 | an expanded upper deck |
| 1978 | Santiago de los Caballeros Cibaeños | Renovation | Parque del Yaque | 31,000 | rebuilt in place, same name; center comes in from 410 feet to 400 |
| 1978 | Singapore Merlions | Expansion | Tanjong Rhu Stadium | 46,000 | a second deck over the grandstand |
| 1978 | Sydney Waratahs | New ballpark | Homebush Stadium | 42,700 | municipal stadium: on the old brickworks land at Homebush; open to the south, where the cold change comes in and turns the wind around in minutes |
| 1979 | Addis Ababa Walias | Expansion | Addis Ababa Stadium | 34,200 | new bleachers in the outfield |
| 1979 | Amarillo Armadillos | Renovation | Palo Duro Field | 28,100 | rebuilt in place, same name |
| 1979 | Bogotá Libertadores | Expansion | Estadio Distrital de Bogotá | 53,600 | a second deck over the grandstand |
| 1979 | Copenhagen Vikings | Expansion | Fælled Stadion | 31,800 | an expanded upper deck |
| 1979 | Culiacán Tomateros | Expansion | Estadio Municipal de Culiacán | 32,100 | an expanded upper deck |
| 1979 | Havana Industriales | Expansion | Parque del Cerro | 28,500 | new bleachers in the outfield |
| 1979 | Memphis Chicks | Modernization | Mid-South Stadium | 42,600 | new clubhouses and press box, a few seats removed |
| 1979 | Mérida Henequeneros | Expansion | Estadio Itzimná | 32,900 | new bleachers in the outfield |
| 1979 | Nagoya Shachi | Renovation | Atsuta Kyujo | 32,500 | rebuilt in place, same name |
| 1979 | Porto Alegre Farrapos | Expansion | Estádio dos Farrapos | 33,700 | a second deck over the grandstand |
| 1979 | Saigon Rivermen | Renovation | Thi Nghe Ground | 31,900 | rebuilt in place, same name; center comes in from 405 feet to 400 |
| 1979 | Tel Aviv Sabras | Expansion | Yarkon Stadium | 31,400 | an expanded upper deck |
| 1979 | Vienna Waltz | Expansion | Volksparkstadion Wien | 47,400 | new bleachers in the outfield |
| 1979 | Zurich Gnomes | Expansion | Stadion Sihlfeld | 64,200 | new bleachers in the outfield |
| 1980 | Cairo Pharaohs | Expansion | Shubra Ground | 35,200 | extra seats along the foul lines |
| 1980 | Karachi Kings | Expansion | Karachi Municipal Stadium | 39,800 | new bleachers in the outfield |
| 1980 | Kinshasa Leopards | Expansion | Stade du Fleuve | 38,200 | new bleachers in the outfield |
| 1980 | Managua Volcanes | Expansion | Estadio Municipal de Managua | 64,800 | new bleachers in the outfield |
| 1980 | Marseille Corsairs | Expansion | Stade du Rouet | 44,700 | new bleachers in the outfield |
| 1980 | Mazatlán Faroleros | Expansion | Estadio Olas Altas | 30,600 | extra seats along the foul lines |
| 1980 | Mexico City Diablos Rojos | Expansion | Estadio de la Condesa | 37,800 | extra seats along the foul lines |
| 1980 | Minnesota Twins | Expansion | Minnesota Memorial Stadium | 51,700 | an expanded upper deck |
| 1980 | Munich Monks | Expansion | Stadion Sendling | 51,500 | new bleachers in the outfield |
| 1980 | Oakland Acorns | Expansion | Lake Merritt Stadium | 37,400 | an expanded upper deck |
| 1980 | Oklahoma City Comets | Expansion | Oklahoma City Memorial Stadium | 70,600 | extra seats along the foul lines |
| 1980 | Port of Spain Steelpans | Expansion | Queen's Park Stadium | 28,000 | an expanded upper deck |
| 1980 | Porto Dragões | Expansion | Estádio Nacional de Beisebol | 56,600 | new bleachers in the outfield |
| 1980 | St. Louis Cardinals | Expansion | St. Louis Memorial Stadium | 48,100 | new bleachers in the outfield |
| 1981 | Amsterdam Ajax | Expansion | Amstelstadion | 31,500 | new bleachers in the outfield |
| 1981 | Belo Horizonte Mineiros | Expansion | Mineirão | 40,300 | extra seats along the foul lines |
| 1981 | Boise Spuds | Expansion | Boise Municipal Stadium | 36,600 | an expanded upper deck |
| 1981 | Cape Town Penguins | Expansion | Cape Town Memorial Stadium | 54,600 | an expanded upper deck |
| 1981 | Davao Durians | Expansion | Bankerohan Field | 35,100 | new bleachers in the outfield |
| 1981 | Dubai Falcons | Expansion | Deira Ground | 57,900 | an expanded upper deck |
| 1981 | Indianapolis Racers | Expansion | Indianapolis Memorial Stadium | 54,100 | an expanded upper deck |
| 1981 | Jakarta Komodos | Expansion | Stadion Cempaka Putih | 62,100 | extra seats along the foul lines |
| 1981 | Portland Beavers | Expansion | Willamette Heights Park | 37,900 | a second deck over the grandstand |
| 1981 | Rio de Janeiro Cariocas | Expansion | Estádio Municipal do Rio | 66,500 | extra seats along the foul lines |
| 1981 | San Antonio Missions | Expansion | Mission Road Park | 60,400 | an expanded upper deck |
| 1981 | San José Cafetaleros | Expansion | Estadio La Sabana | 38,800 | a second deck over the grandstand |
| 1981 | Savannah Privateers | Expansion | Bull River Stadium | 31,600 | a second deck over the grandstand |
| 1981 | Toronto Blue Jays | Expansion | Toronto Memorial Stadium | 79,900 | extra seats along the foul lines |
| 1982 | Bordeaux Vignerons | Expansion | Parc Lescure | 36,900 | a second deck over the grandstand |
| 1982 | Charleston Palmettos | Expansion | Charleston Harbor Stadium | 49,400 | new bleachers in the outfield |
| 1982 | Chihuahua Revolucionarios | Expansion | Parque Nombre de Dios | 37,100 | an expanded upper deck |
| 1982 | Dhaka Rickshaws | Expansion | Dacca Stadium | 36,000 | new bleachers in the outfield |
| 1982 | Hagåtña Coconut Crabs | Expansion | Paseo Field | 31,100 | a second deck over the grandstand |
| 1982 | Havana Almendares Alacranes | Expansion | Estadio Ribera del Almendares | 55,500 | new bleachers in the outfield |
| 1982 | Hiroshima Carp | Expansion | Hiroshima Shimin Kyujo | 43,400 | a second deck over the grandstand |
| 1982 | Hollywood Stars | Expansion | Cahuenga Stadium | 54,200 | a second deck over the grandstand |
| 1982 | London Ravens | Expansion | Mile End Park | 39,400 | an expanded upper deck |
| 1982 | Milan Vipers | Expansion | Stadio del Sempione | 39,500 | a second deck over the grandstand |
| 1982 | Rosario Canallas | Expansion | Estadio Municipal de Rosario | 40,900 | an expanded upper deck |
| 1982 | Shizuoka Fujiyamas | Expansion | Sunpu Field | 38,200 | extra seats along the foul lines |
| 1982 | Tokyo Swallows | Expansion | Ueno Kyujo | 31,200 | an expanded upper deck |
| 1982 | Vancouver Canadians | Expansion | Athletic Park | 36,500 | new bleachers in the outfield |
| 1983 | Abidjan Lagunaires | Expansion | Stade de la Lagune | 40,600 | extra seats along the foul lines |
| 1983 | Athens Olympians | Expansion | Athens Stadium | 57,700 | a second deck over the grandstand |
| 1983 | Barranquilla Caimanes | Expansion | Parque El Prado | 47,300 | a second deck over the grandstand |
| 1983 | Busan Seagulls | Expansion | Busan Civic Stadium | 60,300 | new bleachers in the outfield |
| 1983 | Hong Kong Junks | Expansion | Causeway Bay Ground | 33,400 | an expanded upper deck |
| 1983 | Knoxville Smokies | Expansion | Knoxville Municipal Stadium | 42,000 | extra seats along the foul lines |
| 1983 | Kuala Lumpur Harimau | Expansion | Ampang Stadium | 41,100 | new bleachers in the outfield |
| 1983 | Lima Incas | Expansion | Estadio del Rímac | 37,700 | an expanded upper deck |
| 1983 | London Monarchs | Expansion | London Stadium | 69,900 | extra seats along the foul lines |
| 1983 | Montevideo Charrúas | Expansion | Estadio del Cerro | 49,800 | an expanded upper deck |
| 1983 | San Diego Padres | Expansion | Balboa Field | 35,600 | a second deck over the grandstand |
| 1983 | São Paulo Jaguares | Expansion | Estádio Municipal de São Paulo | 59,200 | a second deck over the grandstand |
| 1983 | Singapore Merlions | Expansion | Tanjong Rhu Stadium | 53,100 | extra seats along the foul lines |
| 1983 | Vienna Waltz | Expansion | Volksparkstadion Wien | 54,200 | extra seats along the foul lines |
| 1984 | Algiers Fennecs | Expansion | Stade du 5 Juillet | 43,400 | new bleachers in the outfield |
| 1984 | Belgrade Wolves | Expansion | Stadion Novi Beograd | 49,700 | an expanded upper deck |
| 1984 | Calgary Broncs | Expansion | Bow River Stadium | 39,500 | a second deck over the grandstand |
| 1984 | Cincinnati Reds | Expansion | Ohio River Stadium | 53,100 | an expanded upper deck |
| 1984 | Columbus Clippers | Expansion | Scioto Municipal Stadium | 38,000 | new bleachers in the outfield |
| 1984 | Havana Industriales | Expansion | Parque del Cerro | 33,600 | extra seats along the foul lines |
| 1984 | Minnesota Twins | Expansion | Minnesota Memorial Stadium | 58,200 | a second deck over the grandstand |
| 1984 | New York Yankees | Expansion | Mott Haven Stadium | 60,000 | new bleachers in the outfield |
| 1984 | Newark Peppers | Expansion | Newark Meadows Stadium | 51,200 | extra seats along the foul lines |
| 1984 | Paris Musketeers | Expansion | Stade municipal de Paris | 52,100 | new bleachers in the outfield |
| 1984 | Rome Gladiators | Expansion | Stadio della Rondinella | 37,600 | new bleachers in the outfield |
| 1984 | San Francisco Giants | Expansion | San Francisco Stadium | 49,800 | a second deck over the grandstand |
| 1984 | Tehran Simurghs | Renovation | Amjadieh Ground | 37,400 | rebuilt in place, same name |
| 1984 | Wellington Gales | Expansion | Kilbirnie Park | 35,200 | extra seats along the foul lines |
| 1985 | Dakar Baobabs | Expansion | Stade de la Teranga | 47,300 | extra seats along the foul lines |
| 1985 | Dubai Falcons | Expansion | Deira Ground | 71,100 | an expanded upper deck |
| 1985 | Indianapolis Racers | Expansion | Indianapolis Memorial Stadium | 67,000 | extra seats along the foul lines |
| 1985 | Lisbon Caravels | Expansion | Estádio da Ajuda | 32,300 | extra seats along the foul lines |
| 1985 | Little Rock Pinnacles | Expansion | Arkansas River Stadium | 42,400 | new bleachers in the outfield |
| 1985 | Montreal Expos | Expansion | Stade olympique de Montreal | 53,300 | new bleachers in the outfield |
| 1985 | Nagoya Shachi | Expansion | Atsuta Kyujo | 37,800 | a second deck over the grandstand |
| 1985 | Oslo Trolls | Expansion | Ekeberg Stadion | 34,000 | extra seats along the foul lines |
| 1985 | Santiago Huasos | Expansion | Estadio Cordillera | 55,900 | a second deck over the grandstand |
| 1985 | Sevilla Naranjas | Expansion | Campo de Tablada | 39,700 | new bleachers in the outfield |
| 1985 | Stockholm Crowns | Expansion | Råsunda Bollplan | 43,600 | an expanded upper deck |
| 1985 | Tel Aviv Sabras | Renovation | Yarkon Stadium | 38,700 | rebuilt in place, same name |
| 1985 | Valencia Navegantes | Expansion | Estadio del Cabriales | 38,600 | a second deck over the grandstand |
| 1985 | Veracruz Jarochos | Expansion | Parque del Malecón | 41,400 | extra seats along the foul lines |
| 1986 | Addis Ababa Walias | Expansion | Addis Ababa Stadium | 37,400 | a second deck over the grandstand |
| 1986 | Berlin Bears | Expansion | Städtisches Stadion Berlin | 48,900 | new bleachers in the outfield |
| 1986 | Buenos Aires Gauchos | Expansion | Campo de Belgrano | 38,300 | an expanded upper deck |
| 1986 | Calcutta Royal Bengals | Expansion | Salt Lake Stadium | 58,000 | new bleachers in the outfield |
| 1986 | Delhi Rajas | Expansion | Yamuna Park | 41,100 | a second deck over the grandstand |
| 1986 | Edmonton Klondikers | Renovation | Rossdale Field | 39,300 | rebuilt in place, same name |
| 1986 | Madrid Blancos | Expansion | Estadio de la Castellana | 40,400 | a second deck over the grandstand |
| 1986 | Mazatlán Faroleros | Expansion | Estadio Olas Altas | 38,300 | an expanded upper deck |
| 1986 | Monterrey Sultanes | Expansion | Parque del Obispado | 64,000 | an expanded upper deck |
| 1986 | Perth Heat | Expansion | Burswood Park | 61,300 | an expanded upper deck |
| 1986 | Riyadh Stallions | Expansion | Riyadh Stadium | 52,800 | an expanded upper deck |
| 1986 | Seoul Heroes | Expansion | Seoul Civic Stadium | 59,800 | an expanded upper deck |
| 1986 | Washington Nationals | Expansion | Federal City Stadium | 57,400 | an expanded upper deck |
| 1987 | Athens Olympians | Expansion | Athens Stadium | 70,800 | a second deck over the grandstand |
| 1987 | Boise Spuds | Expansion | Boise Municipal Stadium | 40,400 | new bleachers in the outfield |
| 1987 | Boston Red Sox | Expansion | Kenmore Park | 47,600 | an expanded upper deck |
| 1987 | Detroit Tigers | Expansion | Corktown Park | 46,100 | an expanded upper deck |
| 1987 | Kaohsiung Whales | Expansion | Kaohsiung Municipal Stadium | 42,400 | new bleachers in the outfield |
| 1987 | Liverpool Liverbirds | Expansion | Wavertree Stadium | 39,100 | new bleachers in the outfield |
| 1987 | Madrid Gatos | Expansion | Campo de Vallecas | 38,700 | a second deck over the grandstand |
| 1987 | Mexico City Diablos Rojos | Expansion | Estadio de la Condesa | 37,800 | an expanded upper deck |
| 1987 | New Orleans Pelicans | Expansion | New Orleans Stadium | 48,600 | an expanded upper deck |
| 1987 | San Diego Padres | Expansion | Balboa Field | 36,300 | an expanded upper deck |
| 1987 | San José Cafetaleros | Renovation | Estadio La Sabana | 47,100 | rebuilt in place, same name |
| 1987 | Santiago de los Caballeros Cibaeños | Expansion | Parque del Yaque | 38,000 | a second deck over the grandstand |
| 1987 | St. Louis Cardinals | Expansion | St. Louis Memorial Stadium | 61,800 | a second deck over the grandstand |
| 1988 | Bogotá Libertadores | Expansion | Estadio Distrital de Bogotá | 58,000 | new bleachers in the outfield |
| 1988 | Edinburgh Unicorns | Modernization | Powderhall Park | 31,800 | new seats, scoreboard and concourses |
| 1988 | Istanbul Janissaries | Expansion | Balmumcu Stadyumu | 49,900 | an expanded upper deck |
| 1988 | Mérida Henequeneros | Renovation | Estadio Itzimná | 37,400 | rebuilt in place, same name |
| 1988 | Milan Vipers | Expansion | Stadio del Sempione | 44,300 | extra seats along the foul lines |
| 1988 | Phoenix Firebirds | Expansion | Papago Park Stadium | 38,500 | extra seats along the foul lines |
| 1988 | Pittsburgh Pirates | Expansion | Allegheny Field | 30,100 | an expanded upper deck |
| 1988 | Porto Alegre Farrapos | Expansion | Estádio dos Farrapos | 36,400 | extra seats along the foul lines |
| 1988 | Prague Golems | Expansion | Stadion Vinohrady | 59,200 | new bleachers in the outfield |
| 1988 | Rome Eagles | Expansion | Stadio dell'EUR | 57,000 | an expanded upper deck |
| 1988 | Surabaya Sharks | Renovation | Stadion Wonokromo | 39,700 | rebuilt in place, same name |
| 1988 | Sydney Waratahs | Expansion | Homebush Stadium | 46,700 | an expanded upper deck |
| 1988 | Zurich Gnomes | Expansion | Stadion Sihlfeld | 75,100 | an expanded upper deck |
| 1989 | Baltimore Orioles | Expansion | Druid Hill Field | 59,600 | a second deck over the grandstand |
| 1989 | Casablanca Atlas | Renovation | Stade d'Anfa | 39,300 | rebuilt in place, same name |
| 1989 | Chicago Whales | Renovation | Weeghman Park | 33,800 | rebuilt in place, same name; center comes in from 440 feet to 410 |
| 1989 | Cleveland Guardians | Expansion | Cleveland Stadium | 53,900 | an expanded upper deck |
| 1989 | Cologne Heinzels | Expansion | Rheinstadion Köln | 46,600 | new bleachers in the outfield |
| 1989 | Culiacán Tomateros | Expansion | Estadio Municipal de Culiacán | 39,200 | extra seats along the foul lines |
| 1989 | Davao Durians | Modernization | Bankerohan Field | 34,700 | new clubhouses and press box, a few seats removed |
| 1989 | Denver Grizzlies | Expansion | Cherry Creek Stadium | 40,400 | new bleachers in the outfield |
| 1989 | Medellín Paisas | Expansion | Estadio Atanasio Girardot | 41,000 | extra seats along the foul lines |
| 1989 | Montreal Expos | Expansion | Stade olympique de Montreal | 64,900 | an expanded upper deck |
| 1989 | Portland Beavers | Expansion | Willamette Heights Park | 41,100 | an expanded upper deck |
| 1989 | Saigon Rivermen | Expansion | Thi Nghe Ground | 39,400 | new bleachers in the outfield |
| 1989 | Savannah Privateers | Expansion | Bull River Stadium | 39,200 | new bleachers in the outfield |
| 1989 | Shanghai Dragons | Expansion | Shanghai Intercontinental Stadium | 47,600 | an expanded upper deck |
| 1989 | Tokyo Swallows | Expansion | Ueno Kyujo | 35,600 | a second deck over the grandstand |
| 1990 | Bangkok Elephants | Modernization | Sa Pathum Field | 37,000 | new clubhouses and press box, a few seats removed |
| 1990 | Brooklyn Robins | Expansion | Brooklyn Municipal Stadium | 56,300 | extra seats along the foul lines |
| 1990 | Buenos Aires Gauchos | New ballpark | Nuevo Estadio Buenos Aires | 40,200 | modern ballpark: a new home |
| 1990 | Copenhagen Vikings | Renovation | Fælled Stadion | 41,700 | rebuilt in place, same name |
| 1990 | Dhaka Rickshaws | Expansion | Dacca Stadium | 40,200 | an expanded upper deck |
| 1990 | Guatemala City Quetzales | Renovation | Estadio La Aurora | 37,400 | rebuilt in place, same name |
| 1990 | Hagåtña Coconut Crabs | Expansion | Paseo Field | 38,400 | new bleachers in the outfield |
| 1990 | Hiroshima Carp | Modernization | Hiroshima Shimin Kyujo | 41,900 | new seats, scoreboard and concourses |
| 1990 | London Monarchs | New ballpark | Monarchs Ballpark | 41,800 | modern ballpark: a new home |
| 1990 | Port of Spain Steelpans | Expansion | Queen's Park Stadium | 34,700 | extra seats along the foul lines |
| 1990 | Porto Dragões | New ballpark | Novo Estádio de Porto | 44,300 | modern ballpark: a new home |
| 1990 | Seattle Mariners | Expansion | Rainier Valley Park | 40,800 | new bleachers in the outfield |
| 1990 | Shizuoka Fujiyamas | Modernization | Sunpu Field | 37,300 | new seats, scoreboard and concourses |
| 1990 | Singapore Merlions | New ballpark | Singapore Yards | 37,500 | modern ballpark: a new home |
| 1990 | Washington Nationals | Expansion | Federal City Stadium | 68,300 | extra seats along the foul lines |
| 1991 | Abidjan Lagunaires | Modernization | Stade de la Lagune | 39,200 | new seats, scoreboard and concourses |
| 1991 | Amarillo Armadillos | Expansion | Palo Duro Field | 34,400 | a second deck over the grandstand |
| 1991 | Bordeaux Vignerons | Expansion | Parc Lescure | 41,200 | an expanded upper deck |
| 1991 | Glasgow Thistles | Modernization | Clydeside Park | 34,800 | new seats, scoreboard and concourses |
| 1991 | Kuala Lumpur Harimau | Renovation | Ampang Stadium | 45,400 | rebuilt in place, same name |
| 1991 | Los Angeles Dodgers | New ballpark | Los Angeles Yards | 42,900 | modern ballpark: a new home |
| 1991 | Miami Marlins | Expansion | Miami Memorial Stadium | 60,100 | a second deck over the grandstand |
| 1991 | New Orleans Pelicans | Expansion | New Orleans Stadium | 60,700 | an expanded upper deck |
| 1991 | Newark Peppers | Modernization | Newark Meadows Stadium | 49,600 | new seats, scoreboard and concourses |
| 1991 | Oakland Acorns | New ballpark | Jack London Park | 43,100 | modern ballpark: a new home |
| 1991 | Peking Phoenix | Modernization | Capital Stadium | 48,000 | new seats, scoreboard and concourses |
| 1991 | Pyongyang Supreme Leaders | Expansion | Moran Hill Ground | 58,200 | an expanded upper deck |
| 1991 | Valencia Navegantes | Renovation | Estadio del Cabriales | 42,200 | rebuilt in place, same name |
| 1991 | Wellington Gales | Renovation | Kilbirnie Park | 40,700 | rebuilt in place, same name |
| 1992 | Auckland Tuatara | Expansion | Auckland Stadium | 61,400 | extra seats along the foul lines |
| 1992 | Barcelona Blaugrana | Expansion | Estadio Municipal de Barcelona | 55,700 | a second deck over the grandstand |
| 1992 | Boston Red Sox | Modernization | Kenmore Park | 44,700 | suites added, the outfield rebuilt |
| 1992 | Dublin Shamrocks | New ballpark | Dublin Yards | 40,500 | modern ballpark: a new home |
| 1992 | Fukuoka Hawks | Expansion | Najima Kyujo | 58,200 | new bleachers in the outfield |
| 1992 | Havana Industriales | Renovation | Parque del Cerro | 38,200 | rebuilt in place, same name; center comes in from 415 feet to 400 |
| 1992 | Kansas City Royals | Expansion | Blue Valley Park | 57,800 | new bleachers in the outfield |
| 1992 | Lisbon Caravels | Modernization | Estádio da Ajuda | 31,300 | new clubhouses and press box, a few seats removed |
| 1992 | Manila Typhoons | Expansion | Manila Memorial Stadium | 45,900 | an expanded upper deck |
| 1992 | Melbourne Aces | Expansion | Jolimont Park | 66,800 | new bleachers in the outfield |
| 1992 | Milan Vipers | Expansion | Stadio del Sempione | 48,600 | an expanded upper deck |
| 1992 | Pittsburgh Pirates | Expansion | Allegheny Field | 34,700 | an expanded upper deck |
| 1992 | Richmond Flying Squirrels | New ballpark | Flying Squirrels Ballpark | 39,000 | modern ballpark: a new home |
| 1992 | Rome Gladiators | Expansion | Stadio della Rondinella | 46,300 | new bleachers in the outfield |
| 1992 | Sevilla Naranjas | Modernization | Campo de Tablada | 37,000 | new clubhouses and press box, a few seats removed |
| 1992 | Valencia Ratpenats | Renovation | Estadi Municipal de València | 39,900 | rebuilt in place, same name |
| 1993 | Belo Horizonte Mineiros | Modernization | Mineirão | 39,200 | new clubhouses and press box, a few seats removed |
| 1993 | Busan Seagulls | Expansion | Busan Civic Stadium | 67,900 | extra seats along the foul lines |
| 1993 | Chicago White Sox | Expansion | Bridgeport Park | 56,300 | extra seats along the foul lines |
| 1993 | Detroit Tigers | Expansion | Corktown Park | 53,200 | an expanded upper deck |
| 1993 | Hermosillo Naranjeros | Expansion | Estadio de la Alameda | 38,200 | a second deck over the grandstand |
| 1993 | Maracaibo Águilas | New ballpark | Nuevo Estadio Maracaibo | 39,100 | modern ballpark: a new home |
| 1993 | Milwaukee Brewers | Expansion | Menomonee Field | 53,800 | a second deck over the grandstand |
| 1993 | Minnesota Twins | New ballpark | Twins Ballpark | 42,200 | modern ballpark: a new home |
| 1993 | Montreal Expos | New ballpark | Stade des Expos | 43,600 | modern ballpark: a new home |
| 1993 | Panama City Canaleros | Expansion | Estadio Municipal de Panamá | 50,300 | extra seats along the foul lines |
| 1993 | Santo Domingo Tigres | New ballpark | Estadio de los Tigres | 41,200 | modern ballpark: a new home |
| 1993 | São Paulo Jaguares | New ballpark | Novo Estádio de São Paulo | 46,300 | modern ballpark: a new home |
| 1993 | Taipei Brothers | Expansion | Yuanshan Field | 57,300 | extra seats along the foul lines |
| 1993 | Vienna Waltz | New ballpark | Emperors-Arena | 38,200 | modern ballpark: a new home |
| 1994 | Amsterdam Ajax | Renovation | Amstelstadion | 39,100 | rebuilt in place, same name; center comes in from 415 feet to 405 |
| 1994 | Belgrade Wolves | Modernization | Stadion Novi Beograd | 47,900 | new clubhouses and press box, a few seats removed |
| 1994 | Calgary Broncs | New ballpark | Stampede Park | 40,200 | modern ballpark: a new home |
| 1994 | Havana Almendares Alacranes | Modernization | Estadio Ribera del Almendares | 54,700 | new seats, scoreboard and concourses |
| 1994 | Hollywood Stars | Modernization | Cahuenga Stadium | 51,700 | new seats, scoreboard and concourses |
| 1994 | Kinshasa Leopards | New ballpark | Stade des Léopards du Congo | 41,900 | modern ballpark: a new home |
| 1994 | Little Rock Pinnacles | Modernization | Arkansas River Stadium | 41,100 | new clubhouses and press box, a few seats removed |
| 1994 | London Ravens | Modernization | Mile End Park | 37,700 | suites added, the outfield rebuilt |
| 1994 | Madrid Gatos | New ballpark | Estadio Puente de Vallecas | 40,400 | modern ballpark: a new home |
| 1994 | Nagoya Shachi | Expansion | Atsuta Kyujo | 41,400 | new bleachers in the outfield |
| 1994 | Perth Heat | Expansion | Burswood Park | 73,600 | extra seats along the foul lines |
| 1994 | Stockholm Crowns | Modernization | Råsunda Bollplan | 42,700 | suites added, the outfield rebuilt |
| 1994 | Tel Aviv Sabras | Modernization | Yarkon Stadium | 38,100 | new clubhouses and press box, a few seats removed |
| 1994 | Veracruz Jarochos | Modernization | Parque del Malecón | 40,600 | new clubhouses and press box, a few seats removed |
| 1995 | Barranquilla Caimanes | Renovation | Parque El Prado | 60,400 | rebuilt in place, same name |
| 1995 | Caracas Leones | Expansion | Estadio Nacional de Béisbol | 54,400 | an expanded upper deck |
| 1995 | Cleveland Guardians | New ballpark | Cleveland Yards | 40,100 | modern ballpark: a new home |
| 1995 | Karachi Kings | Modernization | Karachi Municipal Stadium | 38,000 | new clubhouses and press box, a few seats removed |
| 1995 | Kobe Blue Wave | Renovation | Kobe Shimin Kyujo | 44,800 | rebuilt in place, same name |
| 1995 | Lima Incas | Expansion | Estadio del Rímac | 42,400 | new bleachers in the outfield |
| 1995 | Marseille Corsairs | New ballpark | Stade des Corsairs | 47,900 | modern ballpark: a new home |
| 1995 | Nashville Sounds | Expansion | Nashville Stadium | 49,500 | a second deck over the grandstand |
| 1995 | New Orleans Pelicans | New ballpark | New Orleans Yards | 43,100 | modern ballpark: a new home |
| 1995 | New York Yankees | New ballpark | Yankees Ballpark | 45,200 | modern ballpark: a new home |
| 1995 | Porto Alegre Farrapos | Renovation | Estádio dos Farrapos | 40,800 | rebuilt in place, same name |
| 1995 | Pyongyang Supreme Leaders | Renovation | Moran Hill Ground | 67,900 | rebuilt in place, same name |
| 1995 | Surabaya Sharks | Modernization | Stadion Wonokromo | 38,000 | new seats, scoreboard and concourses |
| 1995 | Tehran Simurghs | Expansion | Amjadieh Ground | 41,700 | a second deck over the grandstand |
| 1996 | Abu Dhabi Oryx | Expansion | Al-Bateen Ground | 34,500 | a second deck over the grandstand |
| 1996 | Boise Spuds | Modernization | Boise Municipal Stadium | 38,600 | new seats, scoreboard and concourses |
| 1996 | Calcutta Royal Bengals | Modernization | Salt Lake Stadium | 55,200 | new seats, scoreboard and concourses |
| 1996 | Davao Durians | New ballpark | Mount Apo Park | 40,100 | modern ballpark: a new home |
| 1996 | Doha Pearls | Renovation | Al-Rumaila Ground | 43,700 | rebuilt in place, same name |
| 1996 | Jakarta Komodos | Modernization | Stadion Cempaka Putih | 64,000 | new seats, scoreboard and concourses |
| 1996 | Mazatlán Faroleros | Renovation | Estadio Olas Altas | 41,800 | rebuilt in place, same name |
| 1996 | Osaka Buffaloes | Expansion | Sakuranomiya Kyujo | 32,600 | a second deck over the grandstand |
| 1996 | Pittsburgh Pirates | New ballpark | Pirates Ballpark | 42,300 | modern ballpark: a new home |
| 1996 | Rosario Canallas | New ballpark | Parque del Paraná | 38,300 | modern ballpark: a new home |
| 1996 | Saigon Rivermen | New ballpark | Bach Dang Park | 42,600 | modern ballpark: a new home |
| 1996 | Santiago Huasos | Modernization | Estadio Cordillera | 53,500 | new clubhouses and press box, a few seats removed |
| 1996 | Sydney Blue Sox | Expansion | Rushcutters Bay Ground | 44,600 | a second deck over the grandstand |
| 1996 | Sydney Waratahs | Modernization | Homebush Stadium | 45,300 | new clubhouses and press box, a few seats removed |
| 1997 | Charleston Palmettos | Modernization | Charleston Harbor Stadium | 48,300 | suites added, the outfield rebuilt |
| 1997 | Chihuahua Revolucionarios | Expansion | Parque Nombre de Dios | 42,000 | extra seats along the foul lines |
| 1997 | Columbus Clippers | Expansion | Scioto Municipal Stadium | 41,200 | extra seats along the foul lines |
| 1997 | Delhi Rajas | Modernization | Yamuna Park | 40,400 | suites added, the outfield rebuilt |
| 1997 | Denver Grizzlies | New ballpark | Union Station Park | 42,400 | modern ballpark: a new home |
| 1997 | Hong Kong Junks | Modernization | Causeway Bay Ground | 32,100 | new seats, scoreboard and concourses |
| 1997 | Knoxville Smokies | New ballpark | Knoxville Ballpark | 39,700 | modern ballpark: a new home |
| 1997 | Mérida Henequeneros | Expansion | Estadio Itzimná | 41,900 | extra seats along the foul lines |
| 1997 | Miami Marlins | New ballpark | Marlins Ballpark | 48,000 | modern ballpark: a new home |
| 1997 | Portland Beavers | Modernization | Willamette Heights Park | 39,500 | new clubhouses and press box, a few seats removed |
| 1997 | Riyadh Stallions | New ballpark | Stallions Ballpark | 46,300 | modern ballpark: a new home |
| 1997 | Rome Eagles | Modernization | Stadio dell'EUR | 55,400 | new clubhouses and press box, a few seats removed |
| 1997 | Santiago de los Caballeros Cibaeños | Expansion | Parque del Yaque | 42,600 | an expanded upper deck |
| 1997 | Tokyo Kyojin | New ballpark | Odaiba Kyujo | 44,900 | modern ballpark: a new home, back on the bay |
| 1998 | Athens Olympians | Modernization | Athens Stadium | 66,900 | new seats, scoreboard and concourses |
| 1998 | Austin Bats | Renovation | Shoal Creek Park | 39,500 | rebuilt in place, same name |
| 1998 | Buffalo Bisons | New ballpark | Elevator Alley Park | 39,500 | modern ballpark: a new home |
| 1998 | Cairo Pharaohs | New ballpark | Cairo Yards | 45,100 | modern ballpark: a new home |
| 1998 | Dhaka Rickshaws | Modernization | Dacca Stadium | 39,000 | suites added, the outfield rebuilt |
| 1998 | Fukuoka Hawks | New ballpark | Fukuoka Ballpark | 44,800 | modern ballpark: a new home |
| 1998 | Manchester Bees | New ballpark | Manchester Yards | 38,700 | modern ballpark: a new home |
| 1998 | Manila Typhoons | New ballpark | Manila Yards | 45,700 | modern ballpark: a new home |
| 1998 | Monterrey Sultanes | New ballpark | Estadio de los Sultanes | 47,200 | modern ballpark: a new home |
| 1998 | Rome Gladiators | Renovation | Stadio della Rondinella | 59,000 | rebuilt in place, same name; center comes in from 425 feet to 405 |
| 1998 | Tampa Bay Rays | Expansion | Tampa Bay Stadium | 62,400 | a second deck over the grandstand |
| 1998 | Torreón Algodoneros | Expansion | Estadio Municipal de Torreón | 54,100 | a second deck over the grandstand |
| 1998 | Yokohama BayStars | Renovation | Yokohama Koen Yakyujo | 52,400 | rebuilt in place, same name |
| 1999 | Algiers Fennecs | New ballpark | Stade de la Casbah | 42,400 | modern ballpark: a new home |
| 1999 | Amarillo Armadillos | New ballpark | Route 66 Park | 41,500 | modern ballpark: a new home |
| 1999 | Bogotá Libertadores | New ballpark | Parque Monserrate | 40,500 | modern ballpark: a new home |
| 1999 | Caracas Leones | Renovation | Estadio Nacional de Béisbol | 66,500 | rebuilt in place, same name |
| 1999 | Cologne Heinzels | Modernization | Rheinstadion Köln | 46,100 | new clubhouses and press box, a few seats removed |
| 1999 | Liverpool Liverbirds | New ballpark | Mersey Docks Park | 42,600 | modern ballpark: a new home |
| 1999 | Munich Monks | Expansion | Stadion Sendling | 62,100 | a second deck over the grandstand |
| 1999 | Nairobi Runners | Expansion | Athi Plains Stadium | 57,200 | extra seats along the foul lines |
| 1999 | Nashville Sounds | Expansion | Nashville Stadium | 56,900 | extra seats along the foul lines |
| 1999 | Rio de Janeiro Cariocas | New ballpark | Arena Guanabara | 47,800 | modern ballpark: a new home |
| 1999 | San Francisco Giants | New ballpark | San Francisco Yards | 44,600 | modern ballpark: a new home |
| 1999 | Shizuoka Fujiyamas | Expansion | Sunpu Field | 43,400 | new bleachers in the outfield |
| 1999 | Vancouver Canadians | Modernization | Athletic Park | 36,500 | new seats, scoreboard and concourses |
| 2000 | Accra Black Stars | Expansion | Accra Memorial Stadium | 45,200 | a second deck over the grandstand |
| 2000 | Culiacán Tomateros | Modernization | Estadio Municipal de Culiacán | 38,300 | suites added, the outfield rebuilt |
| 2000 | Dubai Falcons | New ballpark | Falcons Ballpark | 45,400 | modern ballpark: a new home |
| 2000 | Louisville Sluggers | New ballpark | Falls of the Ohio Park | 39,800 | modern ballpark: a new home |
| 2000 | Memphis Chicks | New ballpark | Union Avenue Park | 39,200 | modern ballpark: a new home |
| 2000 | Osaka Buffaloes | Renovation | Sakuranomiya Kyujo | 35,600 | rebuilt in place, same name |
| 2000 | Paris Musketeers | Modernization | Stade municipal de Paris | 52,500 | new seats, scoreboard and concourses |
| 2000 | Prague Golems | Expansion | Stadion Vinohrady | 64,800 | an expanded upper deck |
| 2000 | Seattle Mariners | New ballpark | Seattle Yards | 43,000 | modern ballpark: a new home |
| 2000 | Sydney Blue Sox | Expansion | Rushcutters Bay Ground | 44,600 | new bleachers in the outfield |
| 2000 | Taipei Brothers | New ballpark | Taipei Yards | 40,200 | modern ballpark: a new home |
| 2000 | Tokyo Swallows | Modernization | Ueno Kyujo | 33,900 | new seats, scoreboard and concourses |
| 2000 | Winnipeg Grain Kings | New ballpark | The Forks Park | 36,800 | modern ballpark: a new home |
| 2001 | Addis Ababa Walias | New ballpark | Entoto Park | 42,400 | modern ballpark: a new home |
| 2001 | Auckland Tuatara | Expansion | Auckland Stadium | 73,300 | new bleachers in the outfield |
| 2001 | Busan Seagulls | New ballpark | Busan Dome | 47,300 | modern ballpark: a new home |
| 2001 | Charlotte Knights | Renovation | Dilworth Park | 71,400 | rebuilt in place, same name |
| 2001 | Dallas Rangers | New ballpark | Dallas Yards | 43,100 | modern ballpark: a new home |
| 2001 | Edmonton Klondikers | Modernization | Rossdale Field | 37,700 | new seats, scoreboard and concourses |
| 2001 | Hagåtña Coconut Crabs | Modernization | Paseo Field | 37,400 | suites added, the outfield rebuilt |
| 2001 | Lagos Lions | Expansion | Yaba Ground | 53,400 | an expanded upper deck |
| 2001 | Lima Incas | New ballpark | Parque Costa Verde | 40,800 | modern ballpark: a new home |
| 2001 | Newark Peppers | Modernization | Newark Meadows Stadium | 49,100 | new clubhouses and press box, a few seats removed |
| 2001 | Puebla Pericos | New ballpark | Parque de los Volcanes | 39,600 | modern ballpark: a new home |
| 2001 | Rochester Lilacs | New ballpark | High Falls Park | 38,400 | modern ballpark: a new home |
| 2001 | San José Cafetaleros | Modernization | Estadio La Sabana | 46,200 | suites added, the outfield rebuilt |
| 2002 | Atlanta Braves | Expansion | Atlanta Memorial Stadium | 57,800 | a second deck over the grandstand |
| 2002 | Belo Horizonte Mineiros | New ballpark | Parque da Pampulha | 40,600 | modern ballpark: a new home |
| 2002 | Berlin Bears | New ballpark | Bears-Arena | 38,800 | modern ballpark: a new home |
| 2002 | Copenhagen Vikings | Modernization | Fælled Stadion | 40,500 | suites added, the outfield rebuilt |
| 2002 | Detroit Tigers | Renovation | Corktown Park | 60,800 | rebuilt in place, same name |
| 2002 | Hiroshima Carp | Modernization | Hiroshima Shimin Kyujo | 40,800 | new seats, scoreboard and concourses |
| 2002 | Medellín Paisas | Renovation | Estadio Atanasio Girardot | 45,700 | rebuilt in place, same name |
| 2002 | Milan Vipers | New ballpark | Ballpark Milano | 40,400 | modern ballpark: a new home |
| 2002 | Oakland Acorns | Modernization | Jack London Park | 42,500 | new seats, scoreboard and concourses |
| 2002 | Peking Phoenix | New ballpark | Drum Tower Park | 42,400 | modern ballpark: a new home |
| 2002 | Philadelphia Phillies | Renovation | Strawberry Mansion Park | 56,000 | rebuilt in place, same name |
| 2002 | Shanghai Dragons | New ballpark | Shanghai Ballpark | 37,500 | modern ballpark: a new home |
| 2002 | St. Louis Cardinals | New ballpark | Cardinals Ballpark | 45,900 | modern ballpark: a new home |
| 2003 | Belgrade Wolves | Modernization | Stadion Novi Beograd | 47,000 | suites added, the outfield rebuilt |
| 2003 | Calcutta Royal Bengals | New ballpark | Howrah Bridge Park | 39,400 | modern ballpark: a new home |
| 2003 | Casablanca Atlas | Modernization | Stade d'Anfa | 38,200 | new seats, scoreboard and concourses |
| 2003 | Cincinnati Reds | New ballpark | Cincinnati Landing | 42,300 | modern ballpark: a new home |
| 2003 | Hamburg Hanseatics | New ballpark | Hanse-Hafenpark | 43,600 | modern ballpark: a new home |
| 2003 | Hollywood Stars | Modernization | Cahuenga Stadium | 51,000 | suites added, the outfield rebuilt |
| 2003 | Johannesburg Goldminers | New ballpark | Goldminers Ballpark | 42,400 | modern ballpark: a new home |
| 2003 | Milwaukee Brewers | New ballpark | Milwaukee Yards | 46,300 | modern ballpark: a new home |
| 2003 | Oslo Trolls | New ballpark | Oslo Ballpark | 40,900 | modern ballpark: a new home |
| 2003 | Port of Spain Steelpans | Renovation | Queen's Park Stadium | 38,100 | rebuilt in place, same name |
| 2003 | San Antonio Missions | Modernization | Mission Road Park | 58,400 | new seats, scoreboard and concourses |
| 2003 | Savannah Privateers | Modernization | Bull River Stadium | 38,100 | suites added, the outfield rebuilt |
| 2003 | Stockholm Crowns | New ballpark | Slussen Park | 42,600 | modern ballpark: a new home |
| 2003 | Wellington Gales | Modernization | Kilbirnie Park | 39,600 | suites added, the outfield rebuilt |
| 2004 | Bordeaux Vignerons | Renovation | Parc Lescure | 46,200 | rebuilt in place, same name |
| 2004 | Chicago White Sox | Expansion | Bridgeport Park | 69,000 | a second deck over the grandstand |
| 2004 | Delhi Rajas | New ballpark | Red Fort Park | 39,900 | modern ballpark: a new home |
| 2004 | Indianapolis Racers | New ballpark | Indianapolis Yards | 39,700 | modern ballpark: a new home |
| 2004 | Kaohsiung Whales | New ballpark | Love River Park | 42,100 | modern ballpark: a new home |
| 2004 | Kuala Lumpur Harimau | Modernization | Ampang Stadium | 44,700 | new clubhouses and press box, a few seats removed |
| 2004 | Nagoya Shachi | Modernization | Atsuta Kyujo | 40,700 | suites added, the outfield rebuilt |
| 2004 | Nairobi Runners | New ballpark | Nairobi Yards | 40,200 | modern ballpark: a new home |
| 2004 | Omaha Storm Chasers | New ballpark | Storm Chasers Ballpark | 39,400 | modern ballpark: a new home |
| 2004 | Portland Beavers | Renovation | Willamette Heights Park | 43,900 | rebuilt in place, same name |
| 2004 | Rome Eagles | New ballpark | Stadio Tor di Quinto | 41,300 | modern ballpark: a new home |
| 2004 | Valencia Navegantes | Modernization | Estadio del Cabriales | 40,900 | new seats, scoreboard and concourses |
| 2005 | Calgary Broncs | Modernization | Stampede Park | 39,600 | suites added, the outfield rebuilt |
| 2005 | Cape Town Penguins | New ballpark | Cape Town Yards | 46,700 | modern ballpark: a new home |
| 2005 | Charleston Palmettos | New ballpark | Palmetto Park | 42,900 | modern ballpark: a new home |
| 2005 | Havana Almendares Alacranes | New ballpark | Parque del Malecón Habanero | 40,100 | modern ballpark: a new home |
| 2005 | Karachi Kings | New ballpark | Karachi Ballpark | 40,600 | modern ballpark: a new home |
| 2005 | Little Rock Pinnacles | New ballpark | River Market Park | 41,700 | modern ballpark: a new home |
| 2005 | Mumbai Monsoon | Expansion | Dadar Ground | 36,900 | extra seats along the foul lines |
| 2005 | Panama City Canaleros | Expansion | Estadio Municipal de Panamá | 57,600 | new bleachers in the outfield |
| 2005 | Perth Heat | Modernization | Burswood Park | 73,600 | new seats, scoreboard and concourses |
| 2005 | Phoenix Firebirds | New ballpark | Camelback Park | 39,600 | modern ballpark: a new home |
| 2005 | Tehran Simurghs | Modernization | Amjadieh Ground | 40,500 | new seats, scoreboard and concourses |
| 2006 | Abidjan Lagunaires | New ballpark | Stade du Plateau | 40,900 | modern ballpark: a new home |
| 2006 | Baltimore Orioles | New ballpark | Baltimore Yards | 44,500 | modern ballpark: a new home |
| 2006 | Boise Spuds | New ballpark | Grove Street Park | 40,000 | modern ballpark: a new home |
| 2006 | Davao Durians | Modernization | Mount Apo Park | 39,200 | new seats, scoreboard and concourses |
| 2006 | Madrid Gatos | Modernization | Estadio Puente de Vallecas | 39,100 | new clubhouses and press box, a few seats removed |
| 2006 | Melbourne Aces | Modernization | Jolimont Park | 66,800 | new clubhouses and press box, a few seats removed |
| 2006 | Mérida Henequeneros | Modernization | Estadio Itzimná | 41,000 | suites added, the outfield rebuilt |
| 2006 | Mexico City Diablos Rojos | New ballpark | Estadio de los Diablos Rojos | 48,300 | modern ballpark: a new home |
| 2006 | Montevideo Charrúas | New ballpark | Parque de la Rambla | 39,600 | modern ballpark: a new home |
| 2006 | Porto Alegre Farrapos | Modernization | Estádio dos Farrapos | 39,100 | new seats, scoreboard and concourses |
| 2006 | Sydney Blue Sox | New ballpark | Sydney Yards | 47,800 | modern ballpark: a new home |
| 2006 | Sydney Waratahs | Modernization | Homebush Stadium | 43,500 | new seats, scoreboard and concourses |
| 2007 | Amarillo Armadillos | Modernization | Route 66 Park | 40,800 | suites added, the outfield rebuilt |
| 2007 | Auckland Tuatara | New ballpark | Auckland Yards | 40,100 | modern ballpark: a new home |
| 2007 | Chihuahua Revolucionarios | Renovation | Parque Nombre de Dios | 47,100 | rebuilt in place, same name |
| 2007 | Culiacán Tomateros | New ballpark | Nuevo Estadio Culiacán | 40,800 | modern ballpark: a new home |
| 2007 | Glasgow Thistles | New ballpark | Broomielaw Park | 41,300 | modern ballpark: a new home |
| 2007 | Guatemala City Quetzales | New ballpark | Parque del Quetzal | 39,900 | modern ballpark: a new home |
| 2007 | Kinshasa Leopards | Modernization | Stade des Léopards du Congo | 40,400 | new clubhouses and press box, a few seats removed |
| 2007 | London Ravens | Renovation | Mile End Park | 44,800 | rebuilt in place, same name |
| 2007 | Munich Monks | Modernization | Stadion Sendling | 61,400 | suites added, the outfield rebuilt |
| 2007 | Santiago Huasos | New ballpark | Parque Mapocho | 41,200 | modern ballpark: a new home |
| 2007 | Sapporo Fighters | New ballpark | Fighters Dome | 39,400 | modern ballpark: a new home |
| 2008 | Accra Black Stars | New ballpark | Black Stars Ballpark | 42,400 | modern ballpark: a new home |
| 2008 | Algiers Fennecs | Modernization | Stade de la Casbah | 40,700 | suites added, the outfield rebuilt |
| 2008 | Houston Astros | New ballpark | Houston Yards | 43,700 | modern ballpark: a new home |
| 2008 | Leningrad Horsemen | New ballpark | Park Belye Nochi | 45,800 | modern ballpark: a new home |
| 2008 | Managua Volcanes | New ballpark | Nuevo Estadio Managua | 48,500 | modern ballpark: a new home |
| 2008 | Oklahoma City Comets | New ballpark | Comets Ballpark | 39,400 | modern ballpark: a new home |
| 2008 | Rosario Canallas | Modernization | Parque del Paraná | 37,800 | suites added, the outfield rebuilt |
| 2008 | Santiago de los Caballeros Cibaeños | Renovation | Parque del Yaque | 46,200 | rebuilt in place, same name |
| 2008 | Tampa Bay Rays | New ballpark | Tampa Bay Yards | 42,000 | modern ballpark: a new home |
| 2008 | Tel Aviv Sabras | Modernization | Yarkon Stadium | 36,200 | new seats, scoreboard and concourses |
| 2009 | Brooklyn Robins | New ballpark | Gowanus Yards | 41,900 | modern ballpark: a new home |
| 2009 | Columbus Clippers | New ballpark | Columbus Ballpark | 40,700 | modern ballpark: a new home |
| 2009 | Dhaka Rickshaws | Renovation | Dacca Stadium | 46,300 | rebuilt in place, same name |
| 2009 | Hollywood Stars | New ballpark | Sunset Boulevard Park | 40,200 | modern ballpark: a new home |
| 2009 | Madrid Blancos | Modernization | Estadio de la Castellana | 39,000 | new seats, scoreboard and concourses |
| 2009 | Mumbai Monsoon | Renovation | Dadar Ground | 46,400 | rebuilt in place, same name; center comes in from 415 feet to 400 |
| 2009 | Newark Peppers | New ballpark | Passaic Riverfront Park | 40,800 | modern ballpark: a new home |
| 2009 | Port of Spain Steelpans | Modernization | Queen's Park Stadium | 36,600 | new seats, scoreboard and concourses |
| 2009 | Prague Golems | New ballpark | Ballpark Praha | 42,800 | modern ballpark: a new home |
| 2009 | San José Cafetaleros | New ballpark | Parque del Café | 38,700 | modern ballpark: a new home |
| 2009 | San Juan Senadores | Renovation | Parque del Condado | 56,000 | rebuilt in place, same name |
| 2010 | Barcelona Blaugrana | New ballpark | Nuevo Estadio Barcelona | 41,800 | modern ballpark: a new home |
| 2010 | Chicago White Sox | Modernization | Bridgeport Park | 69,000 | new seats, scoreboard and concourses |
| 2010 | Edinburgh Unicorns | Renovation | Powderhall Park | 35,400 | rebuilt in place, same name |
| 2010 | Hagåtña Coconut Crabs | New ballpark | Hagåtña Ballpark | 38,300 | modern ballpark: a new home |
| 2010 | Knoxville Smokies | Modernization | Knoxville Ballpark | 38,800 | suites added, the outfield rebuilt |
| 2010 | Medellín Paisas | Modernization | Estadio Atanasio Girardot | 44,100 | new clubhouses and press box, a few seats removed |
| 2010 | Panama City Canaleros | New ballpark | Estadio de los Canaleros | 42,700 | modern ballpark: a new home |
| 2010 | Surabaya Sharks | New ballpark | Kalimas Park | 39,600 | modern ballpark: a new home |
| 2010 | Toronto Blue Jays | New ballpark | Blue Jays Ballpark | 42,700 | modern ballpark: a new home |
| 2010 | Valencia Ratpenats | Modernization | Estadi Municipal de València | 38,700 | new seats, scoreboard and concourses |
| 2010 | Zurich Gnomes | New ballpark | Ballpark Zürich | 42,000 | modern ballpark: a new home |
| 2011 | Cologne Heinzels | Renovation | Rheinstadion Köln | 55,500 | rebuilt in place, same name |
| 2011 | Denver Grizzlies | Modernization | Union Station Park | 40,900 | suites added, the outfield rebuilt |
| 2011 | Hermosillo Naranjeros | New ballpark | Nuevo Estadio Hermosillo | 42,500 | modern ballpark: a new home |
| 2011 | Istanbul Janissaries | New ballpark | Bosfor Park | 42,100 | modern ballpark: a new home |
| 2011 | Mazatlán Faroleros | New ballpark | Parque del Faro | 39,400 | modern ballpark: a new home |
| 2011 | Saigon Rivermen | Modernization | Bach Dang Park | 42,100 | suites added, the outfield rebuilt |
| 2011 | Shizuoka Fujiyamas | Renovation | Sunpu Field | 49,000 | rebuilt in place, same name |
| 2011 | Torreón Algodoneros | New ballpark | Estadio de los Algodoneros | 45,600 | modern ballpark: a new home |
| 2011 | Washington Nationals | New ballpark | Washington Yards | 43,000 | modern ballpark: a new home |
| 2012 | Abu Dhabi Oryx | Modernization | Al-Bateen Ground | 32,300 | suites added, the outfield rebuilt |
| 2012 | Adelaide Magpies | Renovation | Jubilee Oval | 33,400 | rebuilt in place, same name |
| 2012 | Belgrade Wolves | New ballpark | Park Ušće | 41,400 | modern ballpark: a new home |
| 2012 | Copenhagen Vikings | Modernization | Fælled Stadion | 40,100 | new seats, scoreboard and concourses |
| 2012 | Kobe Blue Wave | New ballpark | Port Island Park | 41,000 | modern ballpark: a new home |
| 2012 | Lagos Lions | Modernization | Yaba Ground | 55,700 | new seats, scoreboard and concourses |
| 2012 | Nashville Sounds | New ballpark | Sounds Ballpark | 38,700 | modern ballpark: a new home |
| 2012 | Veracruz Jarochos | New ballpark | Parque San Juan de Ulúa | 41,200 | modern ballpark: a new home |
| 2012 | Wellington Gales | New ballpark | Lambton Quay Park | 39,700 | modern ballpark: a new home |
| 2013 | Atlanta Braves | New ballpark | Atlanta Yards | 43,200 | modern ballpark: a new home |
| 2013 | Bogotá Libertadores | Modernization | Parque Monserrate | 39,400 | suites added, the outfield rebuilt |
| 2013 | Calcutta Royal Bengals | Modernization | Howrah Bridge Park | 38,900 | suites added, the outfield rebuilt |
| 2013 | Dakar Baobabs | New ballpark | Parc des Baobabs | 37,900 | modern ballpark: a new home |
| 2013 | Hiroshima Carp | New ballpark | Otagawa Kyujo | 41,100 | modern ballpark: a new home |
| 2013 | Lima Incas | Modernization | Parque Costa Verde | 39,400 | new seats, scoreboard and concourses |
| 2013 | Naples Vesuvians | New ballpark | Stadio dei Vesuvians | 39,000 | modern ballpark: a new home |
| 2013 | Oakland Acorns | Modernization | Jack London Park | 40,800 | suites added, the outfield rebuilt |
| 2013 | Raleigh Oaks | New ballpark | Raleigh Yards | 38,700 | modern ballpark: a new home |
| 2014 | Addis Ababa Walias | Modernization | Entoto Park | 41,300 | new clubhouses and press box, a few seats removed |
| 2014 | Brisbane Bandits | New ballpark | Bandits Ballpark | 40,800 | modern ballpark: a new home |
| 2014 | Guadalajara Mariachis | New ballpark | Estadio de los Mariachis | 48,400 | modern ballpark: a new home |
| 2014 | Kansas City Royals | Renovation | Blue Valley Park | 65,100 | rebuilt in place, same name |
| 2014 | Karachi Kings | Modernization | Karachi Ballpark | 39,700 | new clubhouses and press box, a few seats removed |
| 2014 | Liverpool Liverbirds | Modernization | Mersey Docks Park | 41,500 | new clubhouses and press box, a few seats removed |
| 2014 | Rome Eagles | Modernization | Stadio Tor di Quinto | 39,800 | suites added, the outfield rebuilt |
| 2014 | Sydney Waratahs | New ballpark | Parramatta River Park | 39,000 | modern ballpark: a new home |
| 2014 | Tel Aviv Sabras | New ballpark | Jaffa Port Park | 38,300 | modern ballpark: a new home |
| 2015 | Belo Horizonte Mineiros | Modernization | Parque da Pampulha | 39,500 | new seats, scoreboard and concourses |
| 2015 | Chicago Whales | Modernization | Weeghman Park | 34,600 | new seats, scoreboard and concourses |
| 2015 | Edmonton Klondikers | Expansion | Rossdale Field | 43,400 | a second deck over the grandstand |
| 2015 | Mérida Henequeneros | New ballpark | Parque del Henequén | 39,300 | modern ballpark: a new home |
| 2015 | Portland Beavers | Modernization | Willamette Heights Park | 42,600 | suites added, the outfield rebuilt |
| 2015 | San Diego Padres | New ballpark | San Diego Yards | 46,300 | modern ballpark: a new home |
| 2015 | Savannah Privateers | Renovation | Bull River Stadium | 45,700 | rebuilt in place, same name |
| 2015 | Seoul Heroes | New ballpark | Heroes Park | 42,000 | modern ballpark: a new home |
| 2015 | Valencia Navegantes | Modernization | Estadio del Cabriales | 39,500 | new seats, scoreboard and concourses |
| 2016 | Casablanca Atlas | Modernization | Stade d'Anfa | 37,100 | new seats, scoreboard and concourses |
| 2016 | Chihuahua Revolucionarios | Modernization | Parque Nombre de Dios | 45,000 | suites added, the outfield rebuilt |
| 2016 | Culiacán Tomateros | Modernization | Nuevo Estadio Culiacán | 40,000 | suites added, the outfield rebuilt |
| 2016 | Davao Durians | Modernization | Mount Apo Park | 37,800 | suites added, the outfield rebuilt |
| 2016 | Little Rock Pinnacles | Modernization | River Market Park | 40,000 | suites added, the outfield rebuilt |
| 2016 | London Ravens | Modernization | Mile End Park | 43,100 | new seats, scoreboard and concourses |
| 2016 | Peking Phoenix | Modernization | Drum Tower Park | 41,300 | new clubhouses and press box, a few seats removed |
| 2016 | Phoenix Firebirds | Modernization | Camelback Park | 38,800 | new clubhouses and press box, a few seats removed |
| 2017 | Delhi Rajas | Modernization | Red Fort Park | 38,400 | new seats, scoreboard and concourses |
| 2017 | Havana Almendares Alacranes | Modernization | Parque del Malecón Habanero | 38,300 | new clubhouses and press box, a few seats removed |
| 2017 | Kuala Lumpur Harimau | Modernization | Ampang Stadium | 43,900 | suites added, the outfield rebuilt |
| 2017 | Nagoya Shachi | Renovation | Atsuta Kyujo | 49,000 | rebuilt in place, same name |
| 2017 | Oslo Trolls | Modernization | Oslo Ballpark | 39,300 | new clubhouses and press box, a few seats removed |
| 2017 | Porto Alegre Farrapos | Modernization | Estádio dos Farrapos | 37,300 | suites added, the outfield rebuilt |
| 2017 | Santiago de los Caballeros Cibaeños | Modernization | Parque del Yaque | 45,200 | new clubhouses and press box, a few seats removed |
| 2017 | Tokyo Kyojin | Modernization | Odaiba Kyujo | 44,100 | new seats, scoreboard and concourses |
| 2018 | Amarillo Armadillos | Modernization | Route 66 Park | 40,000 | new seats, scoreboard and concourses |
| 2018 | Bordeaux Vignerons | Modernization | Parc Lescure | 44,300 | suites added, the outfield rebuilt |
| 2018 | Calgary Broncs | Modernization | Stampede Park | 39,100 | new seats, scoreboard and concourses |
| 2018 | Charleston Palmettos | Modernization | Palmetto Park | 41,400 | new clubhouses and press box, a few seats removed |
| 2018 | Kaohsiung Whales | Modernization | Love River Park | 40,300 | new clubhouses and press box, a few seats removed |
| 2018 | Stockholm Crowns | Modernization | Slussen Park | 41,200 | new seats, scoreboard and concourses |
| 2018 | Tehran Simurghs | Renovation | Amjadieh Ground | 48,700 | rebuilt in place, same name |
| 2019 | Algiers Fennecs | Modernization | Stade de la Casbah | 39,200 | new clubhouses and press box, a few seats removed |
| 2019 | Guatemala City Quetzales | Modernization | Parque del Quetzal | 38,500 | new clubhouses and press box, a few seats removed |
| 2019 | Hollywood Stars | Modernization | Sunset Boulevard Park | 39,700 | suites added, the outfield rebuilt |
| 2019 | Kinshasa Leopards | Modernization | Stade des Léopards du Congo | 38,900 | new seats, scoreboard and concourses |
| 2019 | Santiago Huasos | Modernization | Parque Mapocho | 39,300 | suites added, the outfield rebuilt |
| 2019 | Wellington Gales | Modernization | Lambton Quay Park | 38,900 | suites added, the outfield rebuilt |
| 2020 | Boise Spuds | Modernization | Grove Street Park | 38,200 | new seats, scoreboard and concourses |
| 2020 | Columbus Clippers | Modernization | Columbus Ballpark | 39,000 | new seats, scoreboard and concourses |
| 2020 | Madrid Gatos | Modernization | Estadio Puente de Vallecas | 38,300 | new clubhouses and press box, a few seats removed |
| 2020 | Rome Eagles | Modernization | Stadio Tor di Quinto | 38,500 | suites added, the outfield rebuilt |
| 2020 | Rosario Canallas | Modernization | Parque del Paraná | 37,200 | new clubhouses and press box, a few seats removed |
| 2020 | San José Cafetaleros | Modernization | Parque del Café | 36,800 | new seats, scoreboard and concourses |
| 2021 | Abidjan Lagunaires | Modernization | Stade du Plateau | 40,500 | new clubhouses and press box, a few seats removed |
| 2021 | Belgrade Wolves | Modernization | Park Ušće | 39,400 | suites added, the outfield rebuilt |
| 2021 | Medellín Paisas | Modernization | Estadio Atanasio Girardot | 42,700 | new seats, scoreboard and concourses |
| 2021 | Newark Peppers | Modernization | Passaic Riverfront Park | 39,800 | suites added, the outfield rebuilt |
| 2021 | Surabaya Sharks | Modernization | Kalimas Park | 39,100 | suites added, the outfield rebuilt |
| 2022 | Cologne Heinzels | Modernization | Rheinstadion Köln | 53,800 | new seats, scoreboard and concourses |
| 2022 | Denver Grizzlies | Modernization | Union Station Park | 39,800 | new clubhouses and press box, a few seats removed |
| 2022 | Hagåtña Coconut Crabs | Modernization | Hagåtña Ballpark | 36,900 | suites added, the outfield rebuilt |
| 2022 | Port of Spain Steelpans | Expansion | Queen's Park Stadium | 40,600 | extra seats along the foul lines |
| 2022 | Shizuoka Fujiyamas | Modernization | Sunpu Field | 47,000 | new clubhouses and press box, a few seats removed |
| 2023 | Bogotá Libertadores | Modernization | Parque Monserrate | 38,700 | new seats, scoreboard and concourses |
| 2023 | Copenhagen Vikings | Renovation | Fælled Stadion | 44,800 | rebuilt in place, same name |
| 2023 | Dhaka Rickshaws | Modernization | Dacca Stadium | 44,900 | suites added, the outfield rebuilt |
| 2023 | Sydney Waratahs | Modernization | Parramatta River Park | 38,300 | new seats, scoreboard and concourses |
| 2024 | Knoxville Smokies | Modernization | Knoxville Ballpark | 37,200 | suites added, the outfield rebuilt |
| 2024 | Lima Incas | Modernization | Parque Costa Verde | 38,400 | new clubhouses and press box, a few seats removed |
| 2024 | Portland Beavers | Modernization | Willamette Heights Park | 41,300 | new clubhouses and press box, a few seats removed |
| 2024 | Saigon Rivermen | Modernization | Bach Dang Park | 41,500 | new clubhouses and press box, a few seats removed |
| 2025 | Hiroshima Carp | Modernization | Otagawa Kyujo | 39,600 | new seats, scoreboard and concourses |
| 2025 | Liverpool Liverbirds | Modernization | Mersey Docks Park | 40,600 | new seats, scoreboard and concourses |
| 2025 | London Ravens | Modernization | Mile End Park | 42,100 | new seats, scoreboard and concourses |
