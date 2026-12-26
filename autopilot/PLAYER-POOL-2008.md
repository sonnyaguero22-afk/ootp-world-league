# Update the draft's countries

**Status: DONE, December 25, 2026 (entered at January 15, 2008; 82 countries, each new one 0.42)** (asked for by Sonny, December 24, 2026: newer countries such as Ethiopia, Senegal, Fiji, Paraguay
and Mongolia hardly ever produce a player). Do it once, at the start of the next run, before simming 2008. The save is at
January 15, 2008. When it is done, change the status to DONE with the date, and log it.

## What is wrong

Amateur Draft Pool Origin was entered once, for 1904, with 45 countries (`autopilot/CLASSIC-1904.md`), and never
updated, although `PLAYER-POOL.md` opens each new country five years before its first club. The 2007 dump still matches
the 1904 list (Japan 7.0% set, 7.1% actual). Players born since 1980, all levels, out of 26,535: Ethiopia 2, Senegal 1, Fiji 1,
Mongolia 1, Paraguay 0, Guam 4, Algeria 0, Malaysia 0, Poland 0.

## What to do

League Settings > PLAYERS > Amateur Draft Pool Origin > Edit. How the window behaves is in `autopilot/local/notes.md`,
"Learned 2026-12-18 (player origins)".

1. Read the current list and write it in the log, so it can be put back.
2. In one visit, tick these 37 countries and type **0.50** for each. Change nothing else, and never tick Scotland.
   - Africa: Senegal, Morocco, Algeria, Ethiopia, DR Congo, Ivory Coast, Tanzania, Uganda
   - Asia and the Middle East: Vietnam, Malaysia, Bangladesh, Pakistan, Sri Lanka, Cambodia, Mongolia, Iran, Iraq, Israel
   - Europe: Serbia, Denmark, Sweden, Norway, Romania, Hungary, Poland, Belgium
   - Latin America: Uruguay, Chile, Guatemala, Peru, Trinidad & Tobago, Paraguay, Ecuador, Bolivia, Suriname
   - Oceania: Guam, Fiji
3. OK. OOTP rescales the total (about 118.5) to 100: each new country should land near 0.42, the United States near 17.4,
   Japan near 5.9. Open it again, read every value back, then save.

Costa Rica and Curaçao have clubs too but are left out: they already get about 0.5% each without being on the list.
0.42% is about twice the floor in `data/player-origins.json` (about 0.2%), on purpose: that floor would give each
country only about 5 players a year across all levels, against about 10 at 0.42%.

## Afterwards

- Add each later country the same way, five years before its club: Iceland 2011 (done December 25, 2026, 0.42); Guyana and Papua New Guinea 2014 (done December 25, 2026, 0.42 each);
  Myanmar 2017 (done December 25, 2026, 0.42); Jamaica and Tunisia 2020 (done December 25, 2026, 0.42 each); Cape Verde 2023 (done December 25, 2026, 0.42).
- It takes about four drafts to phase in, since amateurs already in school keep their nation, and longer to reach the SBL.
  Count the new countries' players in the 2008 dump and again in 2012. If one still has almost none, raise its share.
