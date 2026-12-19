# 1904: World Baseball Classic, new player mix and 154 games (status: copy test PASSED; set up in the real save 2026-12-18, 1904 not simmed yet)

Sonny, 2026-12-18. Asked: "Want me to test the full Classic on a copy and, if it passes, add it to your real save for March
1904, along with the new player-pool mix?" Answer: "yes lets test it, i want to make sure it runs we wanna start it".
The 154-game trial was already due (`SCHEDULE.md`). One copy tests all three together.

## Part 1: on a copy

1. Copy the real save (1904-01-15, saved 13:43:01) to `SBL Classic Test.lg` in saved_games and compare file count and size.
   That folder is an empty leftover; if it holds any files, stop and look first. Check the free space (about 10 GB needed).
   Load the copy and confirm its name under League Settings > DATABASE.
2. Player mix: League Settings > PLAYERS > **Amateur Draft Pool Origin** > Edit. Enter the list below in one visit and read it
   back. Leave Default Player Origin alone. Keep 3.00 random. Do not tick Scotland. How it behaves: `local/notes.md`.
3. Classic: League Settings > DATABASE > Global Actions > "Add a new tournament to this game".
   - 32 teams in 8 groups of four, Team Selection **fixed**, Roster Source "Team Nation", the field below.
   - Start Monday March 7 1904 if OOTP allows it, 3 group games a team, frequency "Every 4 Years".
   - Custom playoffs: 1st and 2nd of each group, no wild cards, best of one, 16 teams.
   - **OOTP's own schedule.** Never import `schedules/classic_1904_32.lsdl`: importing is what broke the records in 1902.
4. Games per team 154, then at January 20 import `schedules/sbl_1904_154g_108clubs.lsdl` and check it as `SCHEDULE.md` says.
5. Auto-play to the day after the final, export, and check the Classic (below). If it fails, stop here and report.
6. Auto-play to 1905-01-15 and check the season as for any first season at a new length.

**The Classic passes if:** each country has exactly 3 group games; OOTP's group records match the results for all 32 (not 0-0);
the 16 in the knockouts are the top two of each group by those records; no player is on a wrong country; it ends with a
champion before March 26; the players are back with their clubs; and the SBL opens on March 26.
**The season passes** as `SCHEDULE.md` says: 154 games each, the All-Star Game, the postseason after the season, a champion.

Log what "Every 4 Years" shows after the first Classic, and where a tournament is switched off. The Classic is played every
four years without a break, the war years included (Sonny, December 2026).

## Part 2: the real save, only if both pass

1. Back it up to `C:\Users\sonny\SBL\ootp-backups\Strawhat Baseball League backup 1904` and verify it.
2. Load the real save, confirm its name, and do Part 1 steps 2, 3 and 4 in it with the same choices. Save.
3. Sim 1904 as a normal season. After the final, export the CSV files and keep a copy in `C:\Users\sonny\SBL\classic-csv\1904`
   before the season goes on, so the Classic's results are not lost. Do not run `import.js` on it.

If only the season passes, do steps 1, 2 (player mix) and 4 without the Classic. If only the Classic passes, follow `SCHEDULE.md`
for a failed length. If anything is unclear, leave the real save at 1904-01-15 and report. Deleting a test copy that holds
files needs Sonny's yes.

## The 1904 field (name, abbreviation, OOTP nation id), from `node classic.js --year 1904`

| Group | | | | |
|---|---|---|---|---|
| A | Spain (ESP, 178) | Italy (ITA, 95) | Ireland (IRL, 153) | Colombia (COL, 44) |
| B | Chinese Taipei (TPE, 43) | Germany (GER, 74) | Portugal (POR, 150) | Greece (GRE, 76) |
| C | Cuba (CUB, 49) | Mexico (MEX, 124) | India (IND, 90) | Panama (PAN, 145) |
| D | Dominican Republic (DOM, 56) | China (CHN, 42) | England (ENG, 61) | Austria (AUT, 13) |
| E | Canada (CAN, 36) | Puerto Rico (PUR, 151) | Egypt (EGY, 59) | Czech Republic (CZE, 51) |
| F | Japan (JPN, 98) | Australia (AUS, 12) | France (FRA, 70) | Thailand (THA, 191) |
| G | South Korea (KOR, 177) | Venezuela (VEN, 210) | Indonesia (IDN, 91) | South Africa (RSA, 176) |
| H | The United States (USA, 206) | The Netherlands (NED, 85) | New Zealand (NZL, 135) | North Korea (PRK, 139) |

Thin teams to look at: Czech Republic (26 active players), Austria and Thailand (28), Colombia (29, no catcher), Greece (no catcher).

## Amateur draft pool mix (percent)

The United States 20.64, Japan 7.03, Mexico 5.36, Canada 4.85, South Korea 3.31, Australia 2.92, Spain 2.60, Venezuela 2.59,
Dominican Republic 2.51, Germany 2.22, Italy 2.22, England 2.21, China 2.14, Chinese Taipei 2.14, Cuba 2.02,
The Netherlands 1.72, France 1.57, Portugal 1.57, Puerto Rico 1.54, Brazil 1.38, United Arab Emirates 1.36, South Africa 1.24,
India 1.21, North Korea 1.17, New Zealand 1.06, Colombia 1.05, Nicaragua 1.05, Panama 1.05, Indonesia 0.97, Philippines 0.97,
Saudi Arabia 0.97, Thailand 0.97, Austria 0.91, Czech Republic 0.91, Greece 0.91, Ireland 0.91, Egypt 0.87, Ghana 0.87,
Kenya 0.87, Argentina 0.81, Qatar 0.78, Singapore 0.73, Hong Kong 0.69 (new), Switzerland 0.65, Nigeria 0.62,
Turkey 0.38 (new), Russia 0.38 (new).
