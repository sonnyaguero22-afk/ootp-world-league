# Add the two 1905 clubs to the real save (status: DONE 2026-12-18)

Sonny, 2026-12-18: "Lets run the real save until the start of ww1 and see where we're at!", on the agreed expansion plan, which has these
two clubs join in 1905. Do it as for 1903 (`EXPANSION-1903.md`, and `autopilot/local/notes.md` for the click paths).

1. At 1905-01-15 in the real save, enter 1905's normal offseason changes first and save.
2. Back the save up to `C:\Users\sonny\SBL\ootp-backups\Strawhat Baseball League backup 1905`. Check the free space first (about 10 GB each) and the
   file count and size after. If there is not enough room, stop and tell Sonny: delete no backup without a yes.
3. Copy the two logos from `logos/png/` into the save's team logo folder.
4. Run the expansion wizard: two clubs, one per sub-league, the same expansion draft settings as 1901 and 1903, our farm names.
5. Check before going on: 110 clubs in the right divisions, rosters and farm clubs present, no old club down more than 5 players. If anything
   is wrong, quit without saving, restore the backup and tell Sonny.
6. Enter each first ballpark (name, capacity, the 7 distances and 7 walls, Auto-Calculate), checking the ballpark id.
7. Build the schedule with `node schedule.js --plan --year 1905 --start 03-26 --list`: it must print **110 clubs**. Auto-play to 1905-01-20, import it
   and check it as `autopilot/SCHEDULE.md` says. Save.
8. Write both team ids and ballpark ids in `autopilot/local/log.md`, mark this file DONE and message the session that prepared it (it adds
   the clubs' later ballparks to `data/stadium-plan.json`).

## The clubs

### Puebla Pericos (PUE)
- Americas, Mexico; OOTP city id 61279, nation id 124; logo `puebla_pericos.png`
- Colors: background #0B7A3B, text #F4C20D, jersey #FFFFFF, secondary #0B7A3B
- Farm clubs: AAA Tlaxcala Tejedores; AA Oaxaca Zapotecas; A Cholula Piramides
- Ballpark: Campo de los Fuertes, capacity 3600; distances 345/385/425/445/425/385/345; walls 9/9/9/9/9/9/9

### Valencia Ratpenats (VLC)
- World, Iberia; OOTP city id 83926, nation id 178; logo `valencia_ratpenats.png`
- Colors: background #C8102E, text #F6B40E, jersey #FFFFFF, secondary #C8102E
- Farm clubs: AAA Alicante Turroneros; AA Castellon Ceramistas; A Jativa Papeleros
- Ballpark: Camp del Turia, capacity 3600; distances 330/365/400/420/405/375/340; walls 7/7/7/7/7/7/7
