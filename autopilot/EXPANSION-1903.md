# Add the two 1903 clubs to the real save (status: DONE 2026-12-18)

Sonny said yes on 2026-12-18 to adding the Louisville Sluggers and Kobe Blue Wave to the real save at 1903-01-15, after a backup and with the same expansion draft rules as 1901.

Do it as for 1901 (`EXPANSION-1901.md` and `autopilot/local/notes.md` have the steps and click paths that worked), with two clubs:

1. At 1903-01-15 in the real save, enter 1903's normal offseason changes first and save.
2. Back the save up to `C:\Users\sonny\SBL\ootp-backups\Strawhat Baseball League backup 1903`, checking the free space first and the file count and size after. Keep it until Sonny says otherwise.
3. Copy the two logos from `logos/png/` into the save's team logo folder.
4. Run the expansion wizard: two clubs, one per sub-league, with the same expansion draft settings as 1901, and our farm names instead of OOTP's random ones.
5. Check before going on: 108 clubs, Heartland and Japan with 6 each, rosters and farm clubs present, no old club down more than 5 players. If anything is wrong, quit without saving, restore the backup and tell Sonny.
6. Enter each first ballpark (name, capacity, the 7 distances and 7 walls, Auto-Calculate), checking the ballpark id.
7. Auto-play to 1903-01-20, import `schedules/sbl_1903_140g_108clubs.lsdl` and check it as `autopilot/SCHEDULE.md` says. 140 games is already a tested length. Save.
8. Write both team ids and ballpark ids in `autopilot/local/log.md`, and mark this file DONE.

## The clubs

### Louisville Sluggers (LOU)
- Americas, Heartland; OOTP city id 42078, nation id 206; logo `louisville_sluggers.png`
- Colors: background #4A2412, text #E3B565, jersey #FFFFFF, secondary #4A2412
- Farm clubs: AAA Owensboro Pitmasters; AA Paducah Packets; A Frankfort Statesmen
- Ballpark: Eclipse Park, capacity 4200; distances 340/370/405/425/395/355/320; walls 8/8/8/8/10/12/12

### Kobe Blue Wave (KOB)
- World, Japan; OOTP city id 35966, nation id 98; logo `kobe_blue_wave.png`
- Colors: background #0B4EA2, text #8FD3EE, jersey #FFFFFF, secondary #0B4EA2
- Farm clubs: AAA Himeji Herons; AA Akashi Octopuses; A Nishinomiya Toji
- Ballpark: Kyoryuchi Kyujo, capacity 3900; distances 320/355/390/410/400/375/345; walls 10/10/8/8/6/6/6
