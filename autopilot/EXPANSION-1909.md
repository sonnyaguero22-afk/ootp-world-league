# Add the two 1909 clubs to the real save (status: PENDING)

Sonny, 2026-12-18: "Lets run the real save until the start of ww1 and see where we're at!", on the agreed expansion plan, which has these
two clubs join in 1909. Do it as for 1903 (`EXPANSION-1903.md`, and `autopilot/local/notes.md` for the click paths).

1. At 1909-01-15 in the real save, enter 1909's normal offseason changes first and save.
2. Back the save up to `C:\Users\sonny\SBL\ootp-backups\Strawhat Baseball League backup 1909`. Check the free space first (about 10 GB each) and the
   file count and size after. If there is not enough room, stop and tell Sonny: delete no backup without a yes.
3. Copy the two logos from `logos/png/` into the save's team logo folder.
4. Run the expansion wizard: two clubs, one per sub-league, the same expansion draft settings as 1901 and 1903, our farm names.
5. Check before going on: 114 clubs in the right divisions, rosters and farm clubs present, no old club down more than 5 players. If anything
   is wrong, quit without saving, restore the backup and tell Sonny.
6. Enter each first ballpark (name, capacity, the 7 distances and 7 walls, Auto-Calculate), checking the ballpark id.
7. Build the schedule with `node schedule.js --plan --year 1909 --start 03-26 --list`: it must print **114 clubs**. Auto-play to 1909-01-20, import it
   and check it as `autopilot/SCHEDULE.md` says. Save.
8. Write both team ids and ballpark ids in `autopilot/local/log.md`, mark this file DONE and message the session that prepared it (it adds
   the clubs' later ballparks to `data/stadium-plan.json`).

## The clubs

### Rochester Lilacs (ROC)
- Americas, Northeast; OOTP city id 66478, nation id 206; logo `rochester_lilacs.png`
- Colors: background #6B3FA0, text #2F7D4A, jersey #FFFFFF, secondary #6B3FA0
- Farm clubs: AAA Syracuse Salters; AA Utica Loomers; A Elmira Twains
- Ballpark: Bay Street Park, capacity 21100; distances 325/365/405/420/395/360/330; walls 8/8/8/8/8/8/8

### St. Petersburg Horsemen (SPB)
- World, Central Europe; OOTP city id 69138, nation id 156; logo `st_petersburg_horsemen.png`
- Colors: background #1E5F74, text #D4AF37, jersey #FFFFFF, secondary #1E5F74
- Farm clubs: AAA Novgorod Bells; AA Tver Goats; A Pskov Leopards
- Ballpark: Krestovsky Field, capacity 25700; distances 340/380/415/435/415/380/340; walls 10/10/10/10/10/10/10
