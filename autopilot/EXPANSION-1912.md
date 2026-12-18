# Add the two 1912 clubs to the real save (status: PENDING)

Sonny, 2026-12-18: "Lets run the real save until the start of ww1 and see where we're at!", on the agreed expansion plan, which has these
two clubs join in 1912. Do it as for 1903 (`EXPANSION-1903.md`, and `autopilot/local/notes.md` for the click paths).

1. At 1912-01-15 in the real save, enter 1912's normal offseason changes first and save.
2. Back the save up to `C:\Users\sonny\SBL\ootp-backups\Strawhat Baseball League backup 1912`. Check the free space first (about 10 GB each) and the
   file count and size after. If there is not enough room, stop and tell Sonny: delete no backup without a yes.
3. Copy the two logos from `logos/png/` into the save's team logo folder.
4. Run the expansion wizard: two clubs, one per sub-league, the same expansion draft settings as 1901 and 1903, our farm names.
5. Check before going on: 118 clubs in the right divisions, rosters and farm clubs present, no old club down more than 5 players. If anything
   is wrong, quit without saving, restore the backup and tell Sonny.
6. Enter each first ballpark (name, capacity, the 7 distances and 7 walls, Auto-Calculate), checking the ballpark id.
7. Build the schedule with `node schedule.js --plan --year 1912 --start 03-26 --list`: it must print **118 clubs**. Auto-play to 1912-01-20, import it
   and check it as `autopilot/SCHEDULE.md` says. Save.
8. Write both team ids and ballpark ids in `autopilot/local/log.md`, mark this file DONE and message the session that prepared it (it adds
   the clubs' later ballparks to `data/stadium-plan.json`).

## The clubs

### Montevideo Charrúas (MVD)
- Americas, South America; OOTP city id 51516, nation id 207; logo `montevideo_charruas.png`
- Colors: background #6CB4E4, text #0B2A5B, jersey #FFFFFF, secondary #6CB4E4
- Farm clubs: AAA Salto Naranjos; AA Paysandu Heroicos; A Colonia Fareros
- Ballpark: Parque Capurro, capacity 23000; distances 335/370/400/415/405/375/345; walls 8/8/8/8/8/8/8

### Dakar Baobabs (DKR)
- World, Africa; OOTP city id 21715, nation id 165; logo `dakar_baobabs.png`
- Colors: background #12813F, text #F2B705, jersey #FFFFFF, secondary #12813F
- Farm clubs: AAA Saint-Louis Pirogues; AA Thies Cheminots; A Rufisque Arachides
- Ballpark: Terrain du Plateau, capacity 19600; distances 330/365/400/415/400/365/330; walls 7/7/7/7/7/7/7
