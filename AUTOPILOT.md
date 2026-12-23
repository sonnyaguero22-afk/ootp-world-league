# Autopilot: letting Claude run the sim

Claude, in the Claude desktop app with Computer use on, drives OOTP on Sonny's PC: it sims a season, stops once each
offseason to enter the planned ballpark changes and copy in the new logos, saves, and sims the next season. The
site keeps updating on its own from each yearly dump (`upload-dump.ps1`, then the import on GitHub).

## The list for each offseason

`autopilot/offseason.json` (written by `node offseason.js`, rerun by every import) lists by season what to change in
the offseason before it:

- `names`: clubs that change their name (from `data/renames.json`, the first in 1910): in the club's OOTP page give
  it the new city, nickname and, if listed, abbreviation. Find it by its logo file, which keeps its name. Never before
  that offseason, so earlier seasons keep the old name.
- `allstar`: the club to set as All-Star Game Location (League Settings > OPTIONS), so no city hosts again too soon
  (`allstar-hosts.js`). Set it in preseason, from January 20, when the season shown is the new one: a value seen on January 15,
  1904 was not the club that hosted. Keep "Hold All-Star Game" and the automatic date on. After the game, check who hosted.
- `parks`: set the club's ballpark name and capacity (from `data/stadium-plan.json`). Lights and similar notes have
  nothing to enter and are left out. Where an entry has `dims`, enter its seven distances and seven walls, then Auto-Calculate.
  A `Fences` entry changes only those: same park, same capacity. `draft` in `dims` means its name and quirk are still to be written.
- `logos`: copy `copy` (a file in this repo) over `as` in the save's team logo folder. Skip a file that isn't
  there yet (not drawn) and note it in the log. The first list (1888) also puts in the rebrands drawn for 1885-87,
  which were site-only until now.

- `era` (rare): appears only when the league's home runs or strikeouts have drifted from real MLB's same years two
  seasons running (`era.js`). Multiply the SBL's home run or strikeout modifier in the league setup by
  `multiplyModifierBy` and note the old and new values in the log. No `era` entry means leave the modifiers alone: the
  league follows MLB's year-by-year totals by itself.

`node offseason.js 1890` prints one season's list.

## Two kinds of offseason (December 2026, to make seasons faster)

Timed on 1935: 25 minutes of simming, 6 of entering changes. The import on GitHub took 25 more until `import.js` was fixed
(under a minute since), which every Classic year had to wait for.

- **Quiet year** (no expansion clubs, no Classic): one stop and one save. Sim straight to the day the SBL's preseason begins
  (January 20, or 21 in leap years) and do everything there: renames, parks, logos, games per team, schedule, All-Star host.
  Not yet tried in one stop: the first time, read back the parks and the host before saving.
- **Expansion or Classic year**: stop on January 15 first for the wizard, as before, then on January 20 or 21 for the rest.
- While a season sims, get the next one ready: its schedule file, park list, host and logos. Nothing is worked out with the
  game standing still.
- Start the upload and the season checks in the background as soon as the sim stops, and enter changes meanwhile.
- After each season run `autopilot/local/scripts/phases.js`, which splits the sim into spring, the gap before Opening Day,
  games, offseason and dump. Change one game setting at a time, on a copy of the save first, and keep it only if the time falls.

## The schedule for each season

From 1901 every season is played on our own schedule, with the planned season length and division games:
`autopilot/SCHEDULE.md` has the steps, done each January before the season is simmed.

## Rules for the run

- Only the changes in the list and the season's schedule. No trades, signings, roster moves, settings or money decisions: the AI runs every
  club. If OOTP stops and asks for something, take the automatic or AI choice and carry on.
- Back up the save folder (`Strawhat Baseball League.lg`) before the first change and then every 10 seasons, to
  `C:\Users\sonny\SBL\ootp-backups\Strawhat Baseball League backup <year>`: outside OneDrive, which is full (Sonny,
  2026-12-18). Never put a new backup in saved_games. Check the free space first (about 8 GB each) and compare file
  count and size after copying. Sonny's standing yes (2026-12-19): delete what is redundant. Once a new backup is checked, keep the newest four and delete older ones
  (`autopilot/local/prune-backups.ps1 -Go`), and delete zips and dumps once GitHub's copy is confirmed identical. Never delete the newest checked
  backup, the live save, or Sonny's own copies. To restore one, copy it back into saved_games as
  `Strawhat Baseball League.lg`. The 1888, 1889 and 1900 backups and the December 13 copy were moved there too.
- Keep a log in `autopilot/local/log.md` (not committed): each season's changes, anything skipped, the date OOTP
  is at, and where to pick up. Keep the click paths that work in `autopilot/local/notes.md`, so later offseasons
  go straight through.
- Save cheaply: few screenshots. While a season sims, wait a few minutes between checks instead of watching.

## The prompt

Paste this into a new conversation in the Claude desktop app on the PC, with Computer use turned on in the app's
settings, working in this repo's folder:

> Run the Strawhat Baseball League autopilot. Read AUTOPILOT.md in this folder and follow it, and read
> autopilot/local/notes.md and autopilot/local/log.md if they exist, to pick up where the last run stopped.
> Start with `git pull`.
>
> The loop, for each season Y:
> 1. Sim OOTP to January 15 of Y, or in a quiet year straight to January 20 or 21 (Play, sim to a date). The yearly dump of Y-1 is written on December 31 on the way.
> 2. Make the changes listed for Y in autopilot/offseason.json: any club's new name, each park's name and capacity (Commissioner Mode,
>    the club's ballpark), and copy each logo file over the club's logo in the save's team logo folder. If Y has an
>    `era` entry, change the listed modifiers in the SBL's league setup.
> 3. Save the game, write the season's log entry, and run `.\upload-dump.ps1` (it's fine if it says nothing new).
> 4. Import and check Y's schedule as autopilot/SCHEDULE.md says, and save (in a quiet year, before step 3's single save).
> 5. Run `node spawns.js <the Y-1 dump's csv folder> --write` (players from my names list, CLAUDE.md Notable names; skipped
>    from 1906 to 1956, when 579 slipped by), then commit and push `data/fixes.json` and `data/sbl`. Write each new spawn
>    into the Spawned column of my names sheet (the lines are in autopilot/local/spawns-<Y-1>.txt) and tell me who appeared.
> 6. Draw every logo the import says is still missing (`node offseason.js` prints them: the All-Star Game's for its host,
>    rebrands due (no alternate marks after 1996), clubs with no logo and expansion clubs joining within three seasons, national crests, league and division marks, World Series logos from 1978), each by the
>    rules in CLAUDE.md and LOGO-HISTORY.md, in subagents (Agent tool) of this run, never by messaging another session: from 1962 to 1968 those messages were refused and nothing was drawn. Render them, open each PNG to check that no
>    text touches an edge, make the thumbnails, then commit and push. Logos due in Y's offseason come first, since step 2
>    skips any not drawn.
> 7. Go on to Y+1.
>
> The first time, find where OOTP edits a ballpark and where the save keeps team logos (look for the current
> file, such as washington_nationals.png, in the save folder), and write both into notes.md. Show me the first
> offseason's changes before you save. After that, keep going without asking, and stop at a clean point (game
> saved, log written) if anything looks wrong or the conversation gets long.
