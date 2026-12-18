# Add the two 1913 clubs to the real save (status: PENDING)

Sonny, 2026-12-18: "Lets run the real save until the start of ww1 and see where we're at!", on the agreed expansion plan, which has these
two clubs join in 1913. Do it as for 1903 (`EXPANSION-1903.md`, and `autopilot/local/notes.md` for the click paths).

1. At 1913-01-15 in the real save, enter 1913's normal offseason changes first and save.
2. Back the save up to `C:\Users\sonny\SBL\ootp-backups\Strawhat Baseball League backup 1913`. Check the free space first (about 10 GB each) and the
   file count and size after. If there is not enough room, stop and tell Sonny: delete no backup without a yes.
3. Copy the two logos from `logos/png/` into the save's team logo folder.
4. Run the expansion wizard: two clubs, one per sub-league, the same expansion draft settings as 1901 and 1903, our farm names.
5. Check before going on: 120 clubs in the right divisions, rosters and farm clubs present, no old club down more than 5 players. If anything
   is wrong, quit without saving, restore the backup and tell Sonny.
6. Enter each first ballpark (name, capacity, the 7 distances and 7 walls, Auto-Calculate), checking the ballpark id.
7. Build the schedule with `node schedule.js --plan --year 1913 --start 03-26 --list`: it must print **120 clubs**. Auto-play to 1913-01-20, import it
   and check it as `autopilot/SCHEDULE.md` says. Save.
8. Write both team ids and ballpark ids in `autopilot/local/log.md`, mark this file DONE and message the session that prepared it (it adds
   the clubs' later ballparks to `data/stadium-plan.json`).

## The clubs

### Winnipeg Grain Kings (WPG)
- Americas, Great Lakes; OOTP city id 86862, nation id 36; logo `winnipeg_grain_kings.png`
- Colors: background #1B3F8B, text #E0A526, jersey #FFFFFF, secondary #1B3F8B
- Farm clubs: AAA Regina Mounties; AA Brandon Threshers; A Kenora Muskies
- Ballpark: Happyland Park, capacity 21200; distances 340/380/420/440/415/370/335; walls 8/8/8/8/8/8/8

### Edinburgh Unicorns (EDI)
- World, Atlantic Europe; OOTP city id 22779, nation id 164; logo `edinburgh_unicorns.png`
- Colors: background #5B1A3A, text #B9C0C8, jersey #FFFFFF, secondary #5B1A3A
- Farm clubs: AAA Dundee Jutes; AA Stirling Wallaces; A Kirkcaldy Potters
- Ballpark: Powderhall Park, capacity 22400; distances 320/355/395/415/405/380/350; walls 12/12/10/8/8/8/8

## Glasgow's AAA club (ask first)

Glasgow's AAA club is the Edinburgh Reekies, so Edinburgh would hold two clubs. The plan is to move it to Ayr as the Ayr Bards (Robert Burns's
town) before this wave. Do it only if Sonny's yes is written here: **NOT YET**. Without it, leave the Reekies as they are and go on.
