---
name: ootp-season-sim
description: Run the Strawhat Baseball League autopilot in OOTP season by season, stopping cleanly near the usage limit and scheduling its own restart after the 5-hour window resets.
---

# OOTP season sim (SBL autopilot)

Work in `C:\Users\sonny\SBL\ootp-world-league`. This runs unattended while Sonny is away or asleep: never wait on
him for anything. If something needs him, stop at a clean point and write it in the log's to-do list.

## Start

1. **One run at a time.** If `autopilot/local/run.lock` exists and its time is less than 90 minutes old, another run
   is going: stop now without doing anything. Otherwise write the current time (ISO) to it.
2. **Usage.** Check the plan limits with the get_usage tool (`mcp__ccd_session_mgmt__get_usage`; load it with
   ToolSearch first if it is deferred). If the 5-hour limit or the weekly limit is at 90% or more, go to *Stop*.
3. Keep the PC awake: `mcp__ccd_host__request_keep_awake` with until `session_idle`.
4. Read `AUTOPILOT.md`, `autopilot/RESUME-PROMPT.md`, `autopilot/local/notes.md` and the end of
   `autopilot/local/log.md` to find where the last run stopped (the game date and the next season to sim).
5. `git pull --no-edit`. If it stops on a conflict, abort the merge (`git merge --abort`), note it in the log and
   carry on without pulling.

## Each season Y

Follow `autopilot/RESUME-PROMPT.md` and `AUTOPILOT.md`. In short:

1. Before starting the season, check usage again (as in *Start*, step 2). At 90% or more on either limit, go to *Stop*.
   Then refresh `autopilot/local/run.lock` with the current time.
2. Give each "New ballpark" listed for Y its own period name, dimensions and quirk in `data/stadium-plan.json`
   (same style as the 1890-1895 entries), then run `node offseason.js Y`.
3. Sim OOTP to January 15 of Y. While it sims, wait in a background shell loop for `dump_<Y-1>_yearly/csv` to hold
   70+ files instead of taking screenshots.
4. Copy the logos for Y (shell copies, from `autopilot/offseason.json`), enter any new club name listed under `names`
   (see `AUTOPILOT.md`), and enter each park's name, capacity,
   dimensions and Auto-Calculate, as `autopilot/local/notes.md` describes.
5. Save the game (File > Save Game), write the season's log entry, and run `.\upload-dump.ps1` (it only sends a dump
   10+ minutes old; rerun it later in the next season if it skipped one).
6. Commit the park edits locally: `git add data/stadium-plan.json autopilot/offseason.json offseason.js` and
   `git commit -m "Name the Y ballparks"` ending with the line `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
   Do not pull or push: auto mode blocks it in unattended runs, and Sonny pushes.
7. If `autopilot/SCHEDULE-TEST.md` says PENDING and Y is the season it names, follow it now, before simming Y.
8. If `autopilot/EXPANSION-TEST.md` says PENDING and Y is the season it names, follow it now, before simming Y. If it passed and
   `autopilot/EXPANSION-1901.md` says PENDING, follow that next (Sonny approved it for the real save).
   If `autopilot/EXPANSION-1903.md` says PENDING and Y is 1903, follow it too (Sonny approved Louisville and Kobe for the real save).
   If `autopilot/CLASSIC-TEST.md` says PENDING and Y is the season it names, follow it too (copy of the save only).
   If `autopilot/PLAYER-POOL-2008.md` says PENDING, follow it before simming the next season (Sonny asked for it, for the real save).
   Once it is DONE, add each later country it lists in its opening year, five years before its club.
9. **Every season:** follow `autopilot/SCHEDULE.md` before simming Y: build Y's schedule from the plan (division games and
   the planned season length), import it at January 20, check it, save. Never sim a season on OOTP's own schedule.

10. **Every season, while Y sims: draw the logos.** Run `node offseason.js` and read its warnings ("Club logos due but
   not drawn", "Clubs with no logo drawn", "Expansion clubs joining soon with no logo drawn", "All-Star logos still to
   draw", crests and marks). Draw every one listed, plus every rebrand and All-Star logo due in Y+1 to Y+3 (no alternate marks after 1996)
   (`autopilot/offseason.json`, `drawn: false`), so the run never reaches a season or an expansion wizard whose logo is
   missing. Never hand it to another session (messages to a "logo session" were refused in 1962-68 and nothing got
   drawn): use a subagent (Agent tool), one per 3 to 6 logos, each in its own module file registered in `logos/make.js`,
   so the sim isn't held up. It follows the logo rules in
   CLAUDE.md (regional style, the archetype variety rules for 1958 on, `logos/styles.json`), `LOGO-HISTORY.md`, and the
   module for its decade (`logos/sixties.js` for club rebrands, `logos/allstars.js` for All-Star Games). It renders with
   `node C:\Users\sonny\SBL\logo-tools\render.js`, makes thumbnails, opens each PNG to check no text touches an edge,
   then commits and pushes the logos alone (the site only shows a rebrand once its file is pushed). If a batch is
   unfinished when the run stops, write which logos are left in the log.

**Keep screen control alive.** Full-screen control and app access lapse when unused (2026-12-22: lost after about 32 idle
minutes while a season simmed; the run then sat still for 5 hours). While a season sims, wait in loops of at most 8 minutes
and take one small full-screen screenshot after each. If control is lost anyway, ask once, and if nobody answers send Sonny
a PushNotification at once saying the run is stopped and what to click.

Rules: only the changes in the list (no trades, signings, settings, season length or expansion, apart from what steps 7 to 9 say); if OOTP
asks for something, take the automatic or AI choice; never stop auto-play mid-season unless needed (stopping saves
the game); change the playoff format only when `autopilot/offseason.json` has a `playoffs` entry for Y (2004: 24 a side,
six rounds, see `EXPANSION.md`), otherwise leave it as it is.

## Stop

Stop only at a clean point: game saved, log written, upload started.

1. Write in the log why the run stopped (usage numbers, or what went wrong) and where to pick up.
2. If it stopped for the **5-hour** limit and the weekly limit is under 90%: schedule the next run with
   `mcp__scheduled-tasks__create_scheduled_task`, one-time (`fireAt` = the 5-hour reset time from get_usage plus
   10 minutes), taskId `ootp-season-sim-restart` (add `-2`, `-3`... if taken), prompt:
   `Work in C:\Users\sonny\SBL\ootp-world-league and run the /ootp-season-sim skill (.claude/skills/ootp-season-sim/SKILL.md).`
   If it stopped for the weekly limit, schedule nothing and say so in the log.
3. Delete `autopilot/local/run.lock`.
