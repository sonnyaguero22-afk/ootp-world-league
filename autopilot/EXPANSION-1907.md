# Add the two 1907 clubs to the real save (status: DONE 2026-12-18)

Sonny, 2026-12-18: "Lets run the real save until the start of ww1 and see where we're at!", on the agreed expansion plan, which has these
two clubs join in 1907. Do it as for 1903 (`EXPANSION-1903.md`, and `autopilot/local/notes.md` for the click paths).

1. At 1907-01-15 in the real save, enter 1907's normal offseason changes first and save.
2. Back the save up to `C:\Users\sonny\SBL\ootp-backups\Strawhat Baseball League backup 1907`. Check the free space first (about 10 GB each) and the
   file count and size after. If there is not enough room, stop and tell Sonny: delete no backup without a yes.
3. Copy the two logos from `logos/png/` into the save's team logo folder.
4. Run the expansion wizard: two clubs, one per sub-league, the draft rules below (not the old settings), our farm names.
5. Check before going on: 112 clubs in the right divisions, rosters and farm clubs present, no old club down more than 5 players. If anything
   is wrong, quit without saving, restore the backup and tell Sonny.
6. Enter each first ballpark (name, capacity, the 7 distances and 7 walls, Auto-Calculate), checking the ballpark id.
7. Build the schedule with `node schedule.js --plan --year 1907 --start 03-26 --list`: it must print **112 clubs**. Auto-play to 1907-01-20, import it
   and check it as `autopilot/SCHEDULE.md` says. Save.
8. Write both team ids and ballpark ids in `autopilot/local/log.md`, mark this file DONE and message the session that prepared it (it adds
   the clubs' later ballparks to `data/stadium-plan.json`).

## Draft rules from 1907 (Sonny, 2026-12-18)

The clubs of 1901 to 1905 came out far too strong: .531 on average in year one, and eight of the ten made the 1905 playoffs. Old clubs had
protected only 10 players. Sonny asked for weaker new clubs and, offered a test on a copy first, answered: "Nah I trust you can do it
right here, we've run too many saves". So set these in the real save, on the wizard's last page, after the backup:

- Number of protected Players: **20**. If 20 is not offered, the nearest value above it, up to 25; otherwise the highest below it.
- Auto-protect Players with less than X Pro Service Years: **3**, or the nearest value offered.
- Limit of Picks from a single Team: **1**. With 1, check that the page still allows at least 35 picks per new club; if not, use 2.
- "Expanded teams draft first in the Rookie Draft": **on**.
- Leave the rest as in 1905: draft scheduled, no fictional players, coaches created and assigned. Change nothing about money.

Write every value the dropdowns offer in `autopilot/local/log.md`. Before saving, check that each new club has enough players for an active roster,
with pitchers and at least one catcher. If a club is short, let it sign free agents as usual; if it still cannot field a team, quit without
saving and tell Sonny. The aim is about 50 to 65 wins in 154 games in year one, then a slow climb.

## The clubs

### Buffalo Bisons (BUF)
- Americas, Great Lakes; OOTP city id 12314, nation id 206; logo `buffalo_bisons.png`
- Colors: background #1D4F91, text #F2A900, jersey #FFFFFF, secondary #1D4F91
- Farm clubs: AAA Erie Commodores; AA Niagara Falls Barrelers; A Jamestown Cabinetmakers
- Ballpark: Olympic Park, capacity 4100; distances 330/370/410/430/400/350/300; walls 8/8/8/8/12/14/14

### Hamburg Hanseatics (HAM)
- World, Central Europe; OOTP city id 29971, nation id 74; logo `hamburg_hanseatics.png`
- Colors: background #C1121F, text #12263F, jersey #FFFFFF, secondary #C1121F
- Farm clubs: AAA Bremen Musicians; AA Lubeck Marzipans; A Kiel Shipwrights
- Ballpark: Heiligengeistfeld, capacity 4100; distances 340/375/410/430/410/375/340; walls 8/8/8/8/8/8/8
