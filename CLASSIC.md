# World Baseball Classic

A 32-country tournament every four years from 1904, in March before the season (Sonny, 2026-12-18). It is played through both
World Wars: Sonny kept 1916, which OOTP had played by itself (Panama beat China 7-4 in the final), and then 1940 and 1944 too
(December 2026: "baseball is above war"). Leave OOTP's repeat every four years switched on.

- **In OOTP if it works** (Sonny's first choice): `autopilot/CLASSIC-TEST.md` tries it on a copy of the save. If OOTP
  cannot do it, or it limits the format or hurts the season, a script on our side plays it from the players' real
  numbers: one result per Classic, saved once and never replayed, with no boost or penalty for any country.
- **Format**, like the World Cup: eight groups of four, everyone plays three games, the top two go through, then
  one-game knockouts from the round of 16 to the final, with a third-place game. 64 games.
- **Field and draw**: `node classic.js --year Y` picks the 32 strongest countries from the last three seasons, draws the
  groups from four pots (seeded: a year always gives the same draw) and writes `schedules/classic_Y_32.lsdl`. Run it
  again with the newest dump before each Classic.
- **Host** (Sonny, December 2026, on FIFA's model): `node classic-hosts.js` holds the votes, six years ahead, from 1984 (Baltimore). The rules are at the top of that
  file. The host qualifies automatically and plays in group A. 1980 (Nairobi) and earlier were picked by hand.
- **Favorites**: in a 16-team trial with 1896-98 numbers the United States won 20% of one-game knockouts and 26% of best-of-threes.

## Crests

National crests are the crests of baseball teams, by the same rule as the clubs taken to a whole country (Sonny, December 2026, after one round of souvenirs and one of plain flag shields): distinct to its country the way football crests are at a World Cup, in the country's own style, lettering and shape, built on its own emblem, with the game worked into the idea (Canada's leaf between a ball's red seams where the flag has its bars, bats for the spears of the Dominican arms, bases on Brazil's diamond). Not a souvenir object with a name banner across the middle and a ball pinned on, and not just the flag in a shield. The seven in `logos/classics1964.js` are the model; draw every new crest this way.

Every country gets a baseball crest in its region's style (the rules in CLAUDE.md), built from its real flag of the
time and redrawn when the flag changes. Countries not yet independent play too, with a local symbol until they have a
flag of their own. Check each flag and its dates before drawing it.

- **Timeline**: `data/classic-crests.json` lists each country's crests by year, with the name it plays under (Gold Coast, then Ghana in 1957;
  Siam, then Thailand in 1939). Drawn in `logos/nations.js` as `logos/png/wbc_<abbr>_<year>.png`; 37 are drawn for 1904 (December 2026), the whole 1904 field among them.
  Draw the next ones before the Classic that needs them: the United States, Venezuela, Nicaragua, Australia, Panama and the Philippines change by 1908.
- **History first** (Sonny, December 2026): the 20 to 36 year redesigns only fill the gaps between real changes. A real change of flag, regime or name sets the date and the look, checked against a source. Open:
  - Korea (Sonny, December 2026: "same with like korea"): North Korea's crests from 1948 and the Pyongyang Supreme Leaders' logos of 1948, 1974 and 2007
    show the Kim state as it was, under the Germany rule's plain notes. The 1948 club logo was added for the founding of North Korea that September. Look up
    real North Korean club badges before drawing. Seoul and Busan: check the years of Japanese rule (1910 to 1945) and the Korean War.
  - Japan 1936 is a torii, with nothing of the empire. Check what its teams wore before the war, for the Classics of 1936, 1940 and 1944.
  - Past crests and logos may be redrawn to fix this (Sonny, December 2026).
  - Russia has no timeline: it needs the Soviet flag and its changes if it ever qualifies.
- **Italy in the Fascist years**: the 1932 crest was redrawn in December 2026 as the shirt badge of the time, the Savoy arms beside the fasces, under the
  Germany rule below. It also serves 1936 and 1940. Mussolini fell in July 1943, so check what the 1944 team should wear; the republic's crest comes in 1946.
- **Germany in the Nazi years** (Sonny: it is history, so do not leave it off). The Classics of 1936, 1940 and 1944 fall under the regime,
  and the crest shows its real emblem, swastika included. Keep it a record, not a decoration: used only for those
  years, never as the country's main crest or on general pages and lists (Germany's own crest history shows it beside its note: Sonny, December 2026), and its page and `about` note say plainly
  what the regime was and did, including the exclusion of Jewish players and clubs.
- **German and Austrian clubs, 1933-45** (Sonny, December 2026: it is not realistic for the national team to carry the regime's symbols and
  no club to). Under the same rule as the national crest, each in its own way, only for those seasons, no baseball and no ornament:
  Munich's crest has a swastika from 1938 to 1945, as Bayern's is reported to have had (some doubt it); Berlin loses its bear for the
  regime's flag, 1939 to 1945; Hamburg keeps its castle beside the flag, 1939 to 1945, as a Harburg club showed both; Cologne keeps its
  crest and has a 1939 sleeve patch. Vienna has its 1938 Ostmark patch. Berlin's 1934 crest stays plain, with the expulsion of Jewish
  members in its note. No source found says every club was ordered to change its crest, so do not write that. Drawn in `logos/war.js`.
- Austria has no team from the 1938 annexation to 1945, nor Czechoslovakia from its breakup and occupation in 1939 to 1945 (Sonny,
  December 2026; `OUT` in `classic.js`), so both miss 1940 and 1944.
  Occupied countries still play in 1944, and no country is barred for its politics, South Africa included (Sonny, December 2026).

## On the site

Each Classic has its own page (`#classic-Y`) and logo, and each country its own team page (`#nt-ID`). After the final:

1. Export the CSV files and keep a copy (`C:\Users\sonny\SBL\classic-csv\<year>`). Keep only the newest: once a Classic is recorded and pushed (63 games in `data/classic/<year>.json` on GitHub), delete the export of the one before (Sonny, December 25, 2026).
2. `node classic-import.js <that folder>` writes `data/classic/<year>.json`. Saved once: to redo it, delete the file first. The
   December 31 dump does the same on GitHub if it still holds the games and the file is not there yet.
3. Write the host city set in OOTP into `data/classic-hosts.json`, as `"1904": ["City", OOTP nation id]`.
4. Commit both files. The next push puts the pages up.
5. Draw the next tournament's logo (`logos/classics.js`) once its host is known. 1904 is drawn.
