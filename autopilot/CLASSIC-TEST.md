# World Baseball Classic test (status: DONE 2026-12-18: works with OOTP's own schedule, not with ours; details in autopilot/local/log.md)

Sonny approved this test on 2026-12-18: **on a copy of the save only**. Never add the Classic to the real save from this
file, even if everything works: that needs Sonny's own yes. Do it at the 1902-01-15 clean point (1902 offseason entered
and saved), before simming 1902. Plan and format: `CLASSIC.md`.

Question: can this save hold a preseason tournament of national teams, and does the SBL season survive it?

1. Save the real game and quit OOTP. Keep only one test copy at a time and check the free space (about 8 GB). Copy
   `Strawhat Baseball League.lg` to `SBL Classic Test.lg` in saved_games; if that folder exists, check it is a leftover
   test copy and remove it first. Load the copy and confirm under League Settings > DATABASE that it is the test save
   before changing anything.
2. Find where OOTP adds a tournament or a World Baseball Classic to a running save. Log the path and every choice offered:
   number of teams (is 32 allowed, or only 20?), groups and knockout rounds, dates, how often it repeats, and whether teams
   are filled **by nationality**. If it cannot be added, log the exact message and go to step 8 (FAILED).
3. Try 32 teams in eight groups of four, then one-game knockouts for the top two of each group, starting March 4. Use the field
   below. If a custom schedule can be imported, use `schedules/classic_1902_32.lsdl`; compare opening day with the list
   below, since OOTP may number teams differently. If OOTP refuses 32, log the largest size it takes and test that one.
4. Before playing, check that each roster holds only its own country's players, that they come from SBL clubs and their farm
   clubs, and that players still belong to their clubs.
5. Auto-play to the day after the final. Log the dates, champion, number of games, injuries, and whether a bracket shows.
6. Auto-play to April 15. Check that the SBL opened on March 26 as scheduled, clubs have their players back, and
   Classic stats are kept apart from season stats.
7. Export the CSV files (League Settings > DATABASE > Database Tools) and copy the csv folder to
   `C:\Users\sonny\SBL\classic-test-csv` for building the import. Never run `import.js` on it or upload it. Log the
   tournament's league id, team ids, and the game type and stat split used for its games.
8. Delete `SBL Classic Test.lg` (only that folder), mark this file DONE or FAILED, write the result in the log, and message
   the parent session. Also say whether the Classic can be set to return every four years, or must be added each time.
9. Load the real save, confirm it is the real one at 1902-01-15, and carry on with 1902 as usual, pass or fail.

**Pass**: 32 teams picked by nationality, the whole bracket played before March 26, players back with their clubs, a normal
season start, and results in the CSV export. Anything less: log exactly what is missing; Sonny then chooses the script.

## Test field (name, abbreviation, OOTP nation id)

| Group | | | | |
|---|---|---|---|---|
| A | Spain (ESP, 178) | Mexico (MEX, 124) | Portugal (POR, 150) | France (FRA, 70) |
| B | Puerto Rico (PUR, 151) | Cuba (CUB, 49) | Kenya (KEN, 101) | Austria (AUT, 13) |
| C | Canada (CAN, 36) | Germany (GER, 74) | Egypt (EGY, 59) | Ghana (GHA, 75) |
| D | Dominican Republic (DOM, 56) | Venezuela (VEN, 210) | Nicaragua (NCA, 136) | Aruba (ARU, 11) |
| E | Japan (JPN, 98) | Italy (ITA, 95) | India (IND, 90) | Philippines (PHI, 194) |
| F | The Netherlands (NED, 85) | Chinese Taipei (TPE, 43) | Indonesia (IDN, 91) | Czech Republic (CZE, 51) |
| G | South Korea (KOR, 177) | China (CHN, 42) | Australia (AUS, 12) | Thailand (THA, 191) |
| H | The United States (USA, 206) | England (ENG, 61) | Greece (GRE, 76) | New Zealand (NZL, 135) |

Opening day, March 4 1902 (away at home): Spain at France; Mexico at Portugal; Puerto Rico at Austria; Cuba at Kenya; Canada at Ghana; Germany at Egypt; Dominican Republic at Aruba; Venezuela at Nicaragua
