# Add the two 1913 clubs to the real save (status: DONE 2026-12-18: Winnipeg team 559, park 521; Edinburgh team 560, park 522)

Sonny, 2026-12-18: "Lets run the real save until the start of ww1 and see where we're at!", on the agreed expansion plan, which has these
two clubs join in 1913. Do it as for 1903 (`EXPANSION-1903.md`, and `autopilot/local/notes.md` for the click paths).

1. At 1913-01-15 in the real save, enter 1913's normal offseason changes first and save.
2. Back the save up to `C:\Users\sonny\SBL\ootp-backups\Strawhat Baseball League backup 1913`. Check the free space first (about 10 GB each) and the
   file count and size after. If there is not enough room, stop and tell Sonny: delete no backup without a yes.
3. Copy the two logos from `logos/png/` into the save's team logo folder.
4. Run the expansion wizard: two clubs, one per sub-league, the draft rules below (not the old settings), our farm names.
5. Check before going on: 120 clubs in the right divisions, rosters and farm clubs present, no old club down more than 5 players. If anything
   is wrong, quit without saving, restore the backup and tell Sonny.
6. Enter each first ballpark (name, capacity, the 7 distances and 7 walls, Auto-Calculate), checking the ballpark id.
7. Build the schedule with `node schedule.js --plan --year 1913 --start 03-26 --list`: it must print **120 clubs**. Auto-play to 1913-01-20, import it
   and check it as `autopilot/SCHEDULE.md` says. Save.
8. Write both team ids and ballpark ids in `autopilot/local/log.md`, mark this file DONE and message the session that prepared it (it adds
   the clubs' later ballparks to `data/stadium-plan.json`).

## Draft rules from 1907 (Sonny, 2026-12-18)

The clubs of 1901 to 1905 came out far too strong: .531 on average in year one, and eight of the ten made the 1905 playoffs. Old clubs had
protected only 10 players. Sonny asked for weaker new clubs and, offered a test on a copy first, answered: "Nah I trust you can do it
right here, we've run too many saves". So set these in the real save, on the wizard's last page, after the backup:

- Number of protected Players: **30** (20 in 1907 still gave 72 and 74 wins; the target is 50 to 65). OOTP offers 1 to 38 and more.
- Auto-protect Players with less than X Pro Service Years: **3**, or the nearest value offered.
- Limit of Picks from a single Team: **1**. With 1, check that the page still allows at least 35 picks per new club; if not, use 2.
- "Expanded teams draft first in the Rookie Draft": **on**.
- Leave the rest as in 1905: draft scheduled, no fictional players, coaches created and assigned. Change nothing about money.

Write every value the dropdowns offer in `autopilot/local/log.md`. Before saving, check that each new club has enough players for an active roster,
with pitchers and at least one catcher. If a club is short, let it sign free agents as usual; if it still cannot field a team, quit without
saving and tell Sonny. The aim is about 50 to 65 wins in 154 games in year one, then a slow climb.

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

## Glasgow's AAA club (approved)

Glasgow's AAA club is the Edinburgh Reekies, so Edinburgh would hold two clubs. The plan is to move it to Ayr as the Ayr Bards (Robert Burns's
town) before this wave. **Sonny said yes on 2026-12-18.** City Ayr, nickname Bards; keep the same club, level and players.
