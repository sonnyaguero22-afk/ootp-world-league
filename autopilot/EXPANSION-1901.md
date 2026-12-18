# Add the six 1901 clubs to the real save (status: DONE 2026-12-18)

Sonny, 2026-12-18, in the parent session: "if it passes, add the six clubs to the real save". The copy test then missed
one rule (an old club lost 5 players, not 3) and Hong Kong's April record was not seen. Told both, Sonny answered:
"Yes, add them". So the copy test counts as passed, and no rerun is needed.

**"Passes" means all of these, on the copy (`EXPANSION-TEST.md`):** 106 clubs in the right divisions; every new club
has a playable roster and AAA, AA and A clubs; no old club lost more than 5 players; the playoff format is unchanged;
the 106-club schedule matches; and games play normally to April 15. If any of them fails or is unclear, do not touch
the real save: leave it at 1901-01-15 and message the parent session.

1. Delete the test copy and load the real save. Confirm it is the real one, at 1901-01-15.
2. Back it up as `C:\Users\sonny\SBL\ootp-backups\Strawhat Baseball League backup 1901` (outside OneDrive) before any change. Keep it until Sonny says otherwise.
3. Copy the six logos from `logos/png/` into the save's team logo folder.
4. Run the expansion wizard as on the copy: six clubs, three per sub-league, the same expansion draft settings. Use the
   names, abbreviations, colors, cities, divisions and logos below, and **our farm names instead of OOTP's random ones**.
5. Check before going on: 106 clubs, six divisions of 6, rosters and farm clubs present, no old club down more than 5
   players (export before and after the draft, and log who moved). If anything is wrong, quit
   without saving, restore the backup, and message the parent session.
6. Enter each first ballpark (name, capacity, the 7 distances and 7 walls, Auto-Calculate), checking the ballpark id.
7. Auto-play to 1901-01-20, import `schedules/sbl_1901_140g_106clubs.lsdl` (140 games, Sonny approved the longer seasons on
   2026-12-18) and check it as `autopilot/SCHEDULE.md` says, trying the new length on a copy first. Save.
8. Write the six team ids and ballpark ids in `autopilot/local/log.md`, mark this file DONE, and message the parent
   session with the ids (the ballpark plan and the site need them).
9. Carry on with 1901 as a normal season. For 1902, import `schedules/sbl_1902_140g_106clubs.lsdl` into the real save in
   its preseason, as `autopilot/SCHEDULE.md` says. Stop at 1903-01-15: the next two clubs (Louisville and Kobe) are due and not prepared yet.

## The clubs

### Brooklyn Bridegrooms (BKN)
- Americas, Northeast; OOTP city id 12985, nation id 206; logo `brooklyn_bridegrooms.png`
- Colors: background #14295C, text #FFFFFF, jersey #FFFFFF, secondary #C8102E
- Farm clubs: AAA Yonkers Carpetmakers; AA Bridgeport Showmen; A Paterson Silks
- Ballpark: Washington Park, capacity 4300; distances 335/375/425/440/390/330/300; walls 10/10/10/10/12/13/13

### Constantinople Janissaries (CON)
- World, Mediterranean; OOTP city id 33200, nation id 199; logo `constantinople_janissaries.png`
- Colors: background #A6192E, text #D4AF37, jersey #FFFFFF, secondary #A6192E
- Farm clubs: AAA Smyrna Figs; AA Bursa Cutlers; A Adrianople Wrestlers
- Ballpark: Papazin Cayiri, capacity 3700; distances 345/380/420/445/420/380/345; walls 7/7/7/7/7/7/7

### Cincinnati Red Stockings (CIN)
- Americas, Great Lakes; OOTP city id 13776, nation id 206; logo `cincinnati_red_stockings.png`
- Colors: background #C6011F, text #FFFFFF, jersey #FFFFFF, secondary #C6011F
- Farm clubs: AAA Dayton Gems; AA Lexington Thoroughbreds; A Covington Bridgemen
- Ballpark: Western Avenue Grounds, capacity 4000; distances 360/385/400/410/400/385/360; walls 8/8/10/10/10/8/8

### Hong Kong Junks (HKG)
- World, East Asia; OOTP city id 35493, nation id 237; logo `hong_kong_junks.png`
- Colors: background #B3202A, text #F2B705, jersey #FFFFFF, secondary #12355B
- Farm clubs: AAA Kowloon Nine Dragons; AA Macau Lanterns; A Swatow Sailmakers
- Ballpark: Happy Valley Ground, capacity 3300; distances 325/360/395/405/395/360/325; walls 6/6/6/6/6/6/6

### Rio de Janeiro Cariocas (RIO)
- Americas, South America; OOTP city id 64337, nation id 28; logo `rio_de_janeiro_cariocas.png`
- Colors: background #00508F, text #F2B705, jersey #FFFFFF, secondary #00508F
- Farm clubs: AAA Niterói Barqueiros; AA Petrópolis Imperiais; A Juiz de Fora Tecelões
- Ballpark: Campo de São Cristóvão, capacity 4200; distances 350/385/425/450/425/385/350; walls 8/8/8/8/8/8/8

### Glasgow Thistles (GLA)
- World, Atlantic Europe; OOTP city id 28654, nation id 164; logo `glasgow_thistles.png`
- Colors: background #4B2E83, text #2F7D4A, jersey #FFFFFF, secondary #4B2E83
- Farm clubs: AAA Edinburgh Reekies; AA Paisley Threadmakers; A Greenock Riveters
- Ballpark: Glasgow Green, capacity 3800; distances 315/350/400/430/415/385/360; walls 12/10/8/8/8/8/8
