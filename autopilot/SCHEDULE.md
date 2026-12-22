# The schedule, every season (Sonny approved it on 2026-12-18: division games and longer seasons)

Every season Y from 1901 on is played on our own schedule, with the length and division share in
`data/expansion-plan.json`: 140 games from 1901, 154 from 1904, 126 in 1918 and 1919, 154 from 1920, 162 from 1961.
From 1971 the plan also has interleague play (`inter` 1, Sonny, December 2026), with 60% of games in the division: `--plan`
adds it by itself, so change no flag; the output line should say interleague about 17%, and no longer 0%.
Do this after Y's offseason is entered and saved (January 15), before simming Y. In a quiet year both happen in one stop on
January 20 (21 in leap years), with one save: see "Two kinds of offseason" in `AUTOPILOT.md`.

**1902 only, first:** if `autopilot/CLASSIC-TEST.md` says PENDING, follow it now (on a copy of the save), then come back here.

1. Build the file for the clubs that are really in the save:
   - `node schedule.js --plan --year Y --start 03-26 --list` when every club planned through Y is in OOTP; from 1961 leave
     `--start` out, so the plan's March 19 Opening Day is used (162 games still end in early October). In the 1961
     preseason also cut the rest days BETWEEN playoff rounds to one (SBL > League Settings, playoffs), keeping the travel
     days inside each series, so the World Series ends in early November. Read it back and note it in the log.
   - add `--no-new` when planned clubs were not added (it uses only the clubs in `data/sbl.json`, so if that is behind
     the save, check the club count it prints)

   The club count it prints must equal the number of SBL clubs in OOTP. If not, do not import.
2. Auto-play to January 20 of Y (imports are refused at January 15).
3. SBL > League Settings > Functions > EDIT LEAGUE SCHEDULE > Actions > Import from file. If OOTP refuses because of the
   number of games, set the SBL's games per team to Y's length in League Settings (this one setting is allowed) and
   import again.
4. Export the schedule from the same Actions menu and run `node schedule.js --check <our file> <OOTP's export>`. It must
   print CHECK PASSED.
5. Save, log the length and the division share, and sim the season.
6. With the season's dump, check that clubs played Y's length (tiebreakers can add a game or two) and that the
   postseason was played to a champion.

**The first season at a new length (1901, 1904, 1918, 1920, 1961): try it on a copy first.** Copy the save as
`SBL Schedule Test.lg`, do steps 2 to 4 there, then auto-play the copy to January 15 of Y+1. Pass: every club played
Y's length, the All-Star Game was played, the postseason started after the last regular-season day and has a champion.
Then delete the copy and do the real save, backed up first (to `C:\Users\sonny\SBL\ootp-backups`, as AUTOPILOT.md says). For 1901 the copy can be the expansion-test copy.
A copy is about 8 GB and must sit in saved_games for OOTP to load it: keep only one test copy at a time, and check the
free space on the disk and in OneDrive before making it.

**If it fails** (copy or real): do not sim Y on OOTP's own schedule. Build the last length that worked
(`--games 84`, say, with `--plan`), import and check that, and write in the log what went wrong and that Sonny should
know. If that fails too, stop at a clean point.

Farm leagues keep OOTP's own schedules. Only the SBL's is replaced.

## Files ready

- `schedules/sbl_1901_140g_106clubs.lsdl`: 1901 with the six new clubs (March 26 to September 13)
- `schedules/sbl_1901_140g_100clubs.lsdl`: 1901 without them (March 26 to September 10)
- `schedules/sbl_1902_140g_106clubs.lsdl`: 1902 with them (March 26 to September 13)
- The 84-game files for 1901 and 1902 are the fallback.
