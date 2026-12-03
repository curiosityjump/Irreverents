# Stages: one level as a run you can lose and start over

**Reference.** Open before touching `content/stages/`,
`src/content/kinds/stages.ts`, `src/sim/stage.ts`, the `stage-*` systems,
or the quarry's defeat file. Built by Step 22 (`docs/plan/step-22.md`).

## Why it exists

The owner, 2026-11-24 ~00:30 UTC: *"Let's get one level where there is a
whole outpost you need to navigate though without dying. Lots of enemies,
alarms, and real way to lose/die, which pushes you back to the entrance to
start over. Needs a satisfying victory screen at the end. Stage cleared, with
a star rating and some stats."* Everything else in the game is a place that
remembers (D-077); a stage is the one run with a start, a loss, an end and a
result. The engine knows stages, not the quarry: a second stage is one file.

**Two stages tonight:** `iron-quarry` and `bramble-forest` (Step 15,
`docs/plan/step-15.md`): the forest's stage, defeat and completion files
copy the quarry's shape and needed no `src/` edit. Its entrance is the
forest road by the doorway from the courtyard (`content/defeat/forest.json`
`gameOver` lands there); its end is the trail's deepest pocket. Its star times (good 48 s, best 40 s; good was 52 s before push 5) are set from scripted clears with the trail's people placed (`step15-cleared`, `-clear-best`, `-clear-slow`, recorded by `tools/scenario-bots/walkbot.ts` through `tools/scenario-bots/mk_clears.py`, not `scripts/stage-bot.ts`, which stays the quarry's). Since 2026-12-02 the road has two bandits too (`content/placements/forest-road.json`, Step 4's watch-meets-bandits-on-the-road), and the three clears and the quiet way were re-recorded through them. Its quiet way (push 5): `step15-unseen-clear`, the infiltrator hidden in the road's bush while the bandits walk west over it, then under the canopy's limb on a high line of boughs, recorded by `scripts/stage-quiet-forest.ts` (a copy of `scripts/stage-quiet.ts` set to the forest's rooms and stage) with `scripts/stage-routes/forest-quiet-infiltrator.json`.

## The pieces

| Piece | Where | What |
|---|---|---|
| A stage | `content/stages/<id>.json` | `on`, `level` (its rooms are the stage's rooms; one stage per room), `entrance` (`room`, `door`: where a beaten hero lands, the same spot as the level's defeat file), `end` (`room`, `from`, `to`: a box of tiles; Step 22 push 3), `stars` (`good`, `best`, seconds; optional `tries`, default 1; push 3). |
| Losing | `content/defeat/quarry.json` | Step 21's rules (`defeat.md`): the hearts' game over (`gameOver`), landing at the stage's entrance. Its throw is off since Step 22 (e) (`on: false`; the fields stay), so a single player is never sent back alone: a game over moves every player at once. The stage writes no second rule. |
| The run | `world.stages[id]` | `state` (`idle`, `running`, `cleared`), `started` (tick of this try), `tries` (start-overs), `pending` (players thrown out, waiting for the stage to empty), `counts` (this try's statistics: `defeated` ids, `alarms`, `seen`, `hoard`), `best` (`{stars, ticks}`, the best clear). Small; sent to pages by key. |
| The home copy | `world.stageHome[id]` | The stage's placed bodies as a fresh world places them, taken the first tick the stage is seen and never re-read from files. Kept with a kept game; **left out of every snapshot** (`src/server/game.ts`): a page never restores. |

## The rule (`stage-run`, order 612, after the throw at 590)

1. A played hero inside a stage room with no run under way starts one
   (`stage-started`).
2. A `thrown-out` from a stage room is a try: the player goes in `pending`.
   So is Step 21's `game-over` (hearts, order 588) when its `room` is a stage
   room (the quarry's `gameOver` is the stage's entrance): every player it
   moved goes in `pending`, so the stage starts over on that tick, hearts
   full (`step22-restart-on-game-over`; controls: the old code, and the
   stage `on: false`). A game over that lands outside (the cantina) starts
   nothing over. The `thrown-out` path is kept but dormant while the
   quarry's throw is off (Step 22 (e)); a stage whose place keeps its throw
   would still use it.
   So is the menu's **Back to the entrance** (`menu-back`, order 589,
   `src/sim/systems/menu-back.ts`, brief owner-stuck-in-the-quarry, `DRAFT:`):
   a fresh `Input.back` press from inside a stage moves that player alone to
   the stage's entrance, holding nothing (the game over's `dropEverything`),
   and its event puts the player in `pending`, so a solo player's stage
   starts over on that tick (`menu-back-quarry-entrance`; control: the
   press taken out, or this line of stage-run taken out). Outside a stage
   the same press goes to the cantina (`menu-back-cantina`); in the
   cantina, or while a game over is coming or a brawl is on, it is refused
   (`menu-back-refused`). Hearts are not touched. The page offers it in the
   menu (`src/client/start.ts`, `backTo`), never over STAGE CLEARED or the
   GAME OVER card.
3. When every player still inside the stage is pending (solo: at once, as
   the thrown hero lands at the entrance, which is inside), `restoreStage`
   runs, `tries` goes up, the clock and counts restart (`stage-restarted`).
4. While a run is under way (push 3), its try's statistics gather on the
   shared world only (`world.taken` unset, like the Hall detector): a
   `defeated` (beaten for good, `src/sim/beaten.ts`) credited to a player, of
   a person in its rooms, adds to `defeated` (distinct ids); each
   `outpost-call-completed` of an outpost in its rooms, and each town
   `call-completed` whose area is one of them, is an alarm; `seen` turns true
   the first tick a bad guy (npc kind `side: "bad"`, placed or a wave's) in
   its rooms can see a played hero (`canSee`, `npc/sight.ts`: the test
   heist-cargo uses for a clean getaway and the band draws); a `prize-banked`
   of a heist in its rooms is the hoard.
5. A played hero (not pending) whose box overlaps the end box clears it, once
   per run (`stage-cleared {stage, player, ticks, defeated, alarms, tries,
   unseen, hoard, stars, best}`; a prize still in a hero's hands there counts
   as the hoard, since the end is inside the stage). `stageStars`: one for
   finishing; two for `ticks` at or under `good` seconds or at most
   `stars.tries` start-overs; three for two and (unseen, or no alarm, or at
   or under `best` seconds). `best` is kept when the stars are more, or the
   same and faster. The run is then `cleared` until nobody is inside, so
   standing in the end does not start a new run; a walk back in after that
   starts a fresh one over the stage as it was left (only being beaten puts
   it back).

While a run is `running`, the stage holds all its rooms (`holdReturns`,
`src/sim/beaten.ts`; the lead's ruling, `DRAFT:`): nobody beaten for good
there comes back by himself mid-run, even in a room nobody is in; cleared
or left, the hold is let go and beaten-return's 90 s applies as anywhere.

`restoreStage` (`src/sim/stage.ts`, `INTENT:`): first `restorePeople` for
each of its rooms (the beaten-for-good come back through their own rule);
then every other placed body of the stage back from the home copy, `c` empty (npc-setup makes it a person again
next tick: whole, at its post, mood 1, nothing seized or carried); wave
bodies (`<outpost>:w*`) and alerts (`~alert:<room>`) of its rooms removed;
its things removed so npc-setup puts them back untaken (a banked prize stays
banked) and their `world.cargo` entries dropped; `world.rooms[r]` deleted for
each of its rooms. Left alone: every played body, anything a player holds or
carries, stray bodies that are not placed ids, `world.levels`, completion,
power sources, the roster.

## Rules that are deliberate

- **Only in a stage, only on being beaten** (`INTENT:` at `restoreStage`;
  `docs/deliberate-designs.md`): the owner's exception to D-077 and D-019.
  `on: false` is the control that proves it never runs elsewhere.
- **A friend inside holds it** (`DRAFT:`): the stage starts over only when no
  unbeaten player is inside; a friend who walks out does not start it over.
- **No pause** (`DRAFT:`): the clock runs while a menu is open; a friend
  joining mid-run joins its clock and counts.
- **No teleport on a page:** a restore only runs with nobody but the beaten
  inside, and a page is sent only its own room's bodies, so nobody watches a
  body jump home; when a player walks back in, the page's smoother starts
  those bodies fresh.

## Shown

- **The level's sign** (`src/client/draw/levels.ts`, `drawLevelSigns`): a
  row of three stars under the name and the pieces (`src/client/draw/stars.ts`),
  the earned ones filled, the rest empty. No time: `INTENT:` no digit in
  the game picture (`t-no-numbers`). `drawn.levels.entrances[].best`. Since
  push 5 (`DRAFT:`, "found without being told") the row is there from the
  moment the level is named, all three empty until a first clear, so the sign
  says it is a stage before anyone has a result (`entrances[].stage` true;
  `step-22-shots/push5-sign-stage-*.png`).
- **The menu row** (`src/client/start.ts`, `.st-stars`, `data-stars`): the
  same stars and the best time as m:ss (`stageClock`), in HTML.

### The victory screen (push 4, `DRAFT:`)

`src/client/draw/stage.ts`, called from `main.ts` (`watchStageEvents`) and
`render.ts` (`drawStage`, last, over the GAME OVER card).
- A `stage-cleared` puts it up on a page whose own hero is in the stage's
  level or who cleared it (every snapshot carries every event,
  `src/server/game.ts`).
- On the game canvas, in the pixel font (`light`): the level's name,
  STAGE CLEARED at 2x when it fits, then three stars (`draw/stars.ts`,
  filled when earned and empty when not; a lighting star flashes pale and
  never grows, the phone-HUD brief). The
  earned ones light one at a time (frame 30, then every 50), each with the
  sound `secret-found` (`audio.cue`).
- Then the statistics count up in turn: time to clear (m:ss), enemies
  defeated, alarms raised, game overs (the run's `tries`); "Nobody saw
  you" when unseen; "The hoard, carried out" when it was.
- `INTENT:` the one place numbers are drawn in the game picture (D-020).
- **Continue** is the DOM button `#stage-continue` (`index.html`), bottom
  right inside the safe area, 136x56 or more. It is shown with the screen.
  While the screen is up, `readInput` sends nothing and `#touch` is hidden
  (`.stage-up`). A tap, click, Enter, Space or Escape dismisses this page's
  screen only.
- `INTENT:` there is always a way out, and the world never pauses.
- `drawn.stage` holds the lines as drawn, the stars lit, the plate's box
  and the view. `irreverents.stage.show(ev)` puts one up page-side, for the
  e2e and screenshots.
- Not shown: hearts left (the event has no such field yet).

## Checking it

`scenarios/step22-restart-restores.json` (control: the stage `on` false),
`step22-friend-inside-no-restart.json` (control: the friend's hearts out
too, so the game over moves both and the stage starts over), `step22-beaten-to-entrance.json` (the defeat file),
`step22-cleared-stats.json` (controls: one knock-out only is no defeat; the
end box moved away), `step22-beaten-stay-beaten-in-a-run.json` (the hold;
control: the stage `on` false), 
`step22-stars-edges-{good,good-over,best,best-over,tries}.json` (the same clear
with the run seeded through `world.stages` so its time lands one tick either
side of each threshold; each pair is the other's control: move `started` when
the thresholds are re-measured). The fact `tile` (Step 22) reads a room's tile
as the world has it; the fact `stage` (push 3) reads `world.stages[id]`'s
state, tries and best. `step22-restart-on-game-over.json` (item (b)). `step22-unseen-clear.json` (push 5): the infiltrator clears with `unseen` true by the quiet way (the road's scaffold over the toll, the ridge's chasm, the pit, the depot's cellar and hole, the plank to the strongroom's roof and the gantry into the end; `docs/decisions-log.md`, "The quarry has a quiet way"); control: the scaffold's walk and top plank taken out by a tiles override, and no unseen clear. Its inputs come from `scripts/stage-quiet.ts`, a measuring tool like `stage-bot.ts`: it plays a list of segments (`scripts/stage-routes/quiet-infiltrator.json`: walk, hop, steer, idle, each until a condition on room, column or feet row) and before each segment tries waits of 0, 6, 12... ticks, keeping the first after which the segment ends with the stage's `seen` still false and no heart lost. A segment may set `waitStep` (the step between waits tried; the road heavy's turn needs 1), `flap` (a fresh jump press every 10 ticks in the air: the flyer up the depot's hole) and `hopAt` (one jump once the hero's middle reaches that column: onto the road's top plank). `QSWEEP=<segment index>` prints every wait from 0 to that segment's `wait` that passes, to show a window's width: the infiltrator's pass over the road heavy (segment 8) passes for 84 waits in a row. `step22-each-hero-{fights,sneaks}-{hero}.json` (3b): each of the five
roster heroes alone, from the entrance to the end with every bad guy
placed, by a script that fights (two or more knocked flat) and by one that
sneaks (no punch, no horn call completed); each clears on its first try as
that hero with no game over (control, all ten: the end box moved up out of
reach). Their inputs were recorded by `scripts/stage-bot.ts`, a measuring
tool and not a check: a simple scripted player who decides each tick from
the world (walk east, jump at a wall, a hole or a deep drop, walk off a
step or a one-way ledge, climb the tower under its floors; optionally punch
who is in front or hop over who is just ahead). Since Step 22 push 5 part
2 it also waits by the road's door until the road's lookout has just turned
east and climbs the high walk over him (both modes), and, walking, climbs
the ridge's way over its lookout, hops the tower top's two fighters, and
waits inside the depot's door for its lookout to turn east before climbing
the steps by the door onto the high ledge (`STAIRS` in the script). The
three small heroes' `sneaks` runs (infiltrator, skirmisher, flyer) are
instead recorded by `scripts/stage-quiet.ts` on the quiet way
(`scripts/stage-routes/quiet-<hero>.json`): on the main way the tower top's
fighters knock a small hero through the depot door in front of its
lookout. The command that made each is in its `//`; re-record when the
quarry changes. **The star times come from these runs** (`DRAFT:`): best
45 s and good 56 s (Step 22 push 5 part 2; good was 60 s), between the
fastest (28.9 s, the skirmisher by the quiet way), a good (53.1 s, the
flyer fighting) and a slow (58.6 s, the brawler fighting) scripted clear.
The three small heroes' sneaks are unseen (the quiet way); the other seven
are not: the main way passes the road's toll-keeper and fighters in their
view. The
e2e's `stage-*` facts (`scripts/e2e/stage.ts`): the screen at three phone
sizes inside the view, Continue in the safe area and reachable, the stick
resting while it is up (`stage-held`, the control), Continue giving it
back, and two pages each dismissing their own. Step 22 3b added two: `stage-beaten-entrance` (`DRAFT:`, in the full run since the seventh
builder: its world is `e2e-hearts-low-…`, so the check's own server starts
the party on its last heart, `docs/mechanisms/network.md`; by touch into the
quarry road, then stood by the page in the road lookout's sight, column 23,
until his called waves put the party out of hearts (35-63 s; control, a
server without the hook: one hero out in 4 minutes and no card): the GAME OVER card, then the page at the entrance, and the
stick moves the hero; shot `push4-beaten-moment-844x390.png`) and
`stage-cleared-walked` (the page stands its own hero in the depot six tiles
west of the end and walks east by the stick: STAGE CLEARED comes from the
server's `stage-cleared`, with the page's `show` never called; control,
watched to fail by hand: the stick held west, and no screen). Shots in
`docs/plan/step-22-shots/push4-*`.

## Not built yet

The home copy still restores the people who were only knocked flat, moved
or angered; `restorePeople` covers only the gone. A route that passes the
whole stage unseen (none of the ten scripted runs does). Push 5: more enemies, the
waves from the sides. `beaten.ts`'s `restorePeople` (another builder's, not
on `main` at push 2) now brings back the gone; the home copy keeps the rest.
