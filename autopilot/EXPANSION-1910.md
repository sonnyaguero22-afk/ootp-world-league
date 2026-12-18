# Add the two 1910 clubs to the real save (status: PENDING)

Sonny, 2026-12-18: "Lets run the real save until the start of ww1 and see where we're at!", on the agreed expansion plan, which has these
two clubs join in 1910. Do it as for 1903 (`EXPANSION-1903.md`, and `autopilot/local/notes.md` for the click paths).

1. At 1910-01-15 in the real save, enter 1910's normal offseason changes first and save.
2. Back the save up to `C:\Users\sonny\SBL\ootp-backups\Strawhat Baseball League backup 1910`. Check the free space first (about 10 GB each) and the
   file count and size after. If there is not enough room, stop and tell Sonny: delete no backup without a yes.
3. Copy the two logos from `logos/png/` into the save's team logo folder.
4. Run the expansion wizard: two clubs, one per sub-league, the same expansion draft settings as 1901 and 1903, our farm names.
5. Check before going on: 116 clubs in the right divisions, rosters and farm clubs present, no old club down more than 5 players. If anything
   is wrong, quit without saving, restore the backup and tell Sonny.
6. Enter each first ballpark (name, capacity, the 7 distances and 7 walls, Auto-Calculate), checking the ballpark id.
7. Build the schedule with `node schedule.js --plan --year 1910 --start 03-26 --list`: it must print **116 clubs**. Auto-play to 1910-01-20, import it
   and check it as `autopilot/SCHEDULE.md` says. Save.
8. Write both team ids and ballpark ids in `autopilot/local/log.md`, mark this file DONE and message the session that prepared it (it adds
   the clubs' later ballparks to `data/stadium-plan.json`).

## The clubs

### Memphis Chicks (MEM)
- Americas, Southeast; OOTP city id 49583, nation id 206; logo `memphis_chicks.png`
- Colors: background #14295C, text #F7C52B, jersey #FFFFFF, secondary #14295C
- Farm clubs: AAA Jackson Engineers; AA Tupelo Honeybees; A Helena Levees
- Ballpark: Red Elm Park, capacity 20900; distances 380/405/420/425/380/330/301; walls 8/8/8/8/12/15/15

### Adelaide Magpies (ADL)
- World, Oceania; OOTP city id 2254, nation id 12; logo `adelaide_magpies.png`
- Colors: background #111111, text #1FA6A0, jersey #FFFFFF, secondary #111111
- Farm clubs: AAA Port Pirie Smokestacks; AA Mount Gambier Blue Lakes; A Port Augusta Cameleers
- Ballpark: Jubilee Oval, capacity 20900; distances 350/375/395/400/395/375/350; walls 5/5/5/5/5/5/5
