Run the Strawhat Baseball League autopilot. Work in C:\Users\sonny\SBL\ootp-world-league. Read AUTOPILOT.md,
autopilot/local/notes.md and autopilot/local/log.md first, then git pull (the repo commits as Claude <noreply@anthropic.com>;
ask Sonny before committing or pushing).

The game is saved at 1895-01-15 with the 1895 offseason done. Check that release dump-1894 exists (else run
.\upload-dump.ps1). Then loop for each season Y, cheaply:
- Before entering Y's parks, give each "New ballpark" in Y its own period name, dims and quirk in
  data/stadium-plan.json (same style as 1890-1895), then `node offseason.js Y`.
- Sim: Play > Auto-play > Specified Date (15 / January / Y; year list opens at the current year, next year at y55).
  A background shell loop waits for dump_<Y-1>_yearly/csv (70+ files) instead of screenshots. The window often
  shows black or stale after a sim: click the title bar and move the mouse to repaint.
- Logos: shell copies only (offseason.json), delete the _16.._110/_small copies.
- Parks: Red Sox > Team Settings > EDIT BALLPARK, park picker (256,233); confirm the ID by zoom before typing;
  name, capacity, 7 dims, Auto-Calculate (sometimes twice), then zoom to confirm the Done dialog closed.
- Save (File > Save Game), log, upload-dump.ps1 (it only sends a dump 10+ min old).
- Schedule: before simming Y, follow autopilot/SCHEDULE.md (planned length and division games, every season).
- Playoff format: 10 division winners + 6 wild cards per sub-league, five rounds, through 2003; from 2004 24 a side with byes, six rounds (the `playoffs` entry in offseason.json, EXPANSION.md). Don't change it otherwise. Never stop
  auto-play mid-season unless needed: stopping saves the game.
Stop at a clean point (saved, log written) if anything looks wrong. Keep the to-do list for Sonny at the end of the log.
