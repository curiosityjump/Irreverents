# Enemies who walk a beat: the standing bad guys patrol, room by room

**Brief.** Written 2026-12-02 by the orchestrator for one builder. Step 24
(`docs/plan/step-24.md`, "Slice 3: beats"); `docs/vision-gaps.md` row 1.
Start-up read: `docs/roles/builder-card.md`. Mechanisms:
`docs/mechanisms/npc-response.md`, `outposts.md`, the placements entry in
`docs/mechanisms/README.md` (read before touching what they cover).

## The task, and what it moves

27 of the 30 bad guys placed in real rooms stand on one tile and turn on
the spot. Give most of the fighters a walking beat, as placement data, so
a player has patrols to time, sneak behind and get caught by. It moves no
row of the measure table (M1-M3 stay); it is for the owner's "Varied
enemies to fight and sneak past" (D-060, D-056) and his standard of "the
satisfaction of a zero-alarm infiltration": a sneak past someone who
moves. The library, under the owner-confirmed outpost rule
(`docs/design-library/02-gameplay-systems/07-stealth-heists-npc-reactions-and-pursuit.md:87`):
"mixed patrols"; doc 26 l.153: "NPC behavior and patrols are scripted, NO
AI".

## What was measured (2026-12-02, at a6c57a2, by a read-only subagent; nothing was run; re-check a line before you lean on it)

1. **Who is bad:** a placement's `npc` names `content/npcs/<id>.json`
   with `"side": "bad"`. 31 are placed in real rooms (30 and the street's
   villain); 4 have a `walk-to`: the villain, `depot-fighter-1`,
   `depot-fighter-2`, `depot-guard`.
2. **A routine** is `RoutineStep[]` (`src/content/kinds/placements.ts:31-40`):
   `wait`, `face`, `walk-to` (a column), `do`. It needs one `wait` over 0
   (l.109-113); a `walk-to` column is checked against the room's width
   only (l.211-213). It runs in `src/sim/npc/behaviours.ts:31-74` and
   loops; arrived within 2 px (l.10); a walk with no headway is dropped
   after 45 ticks (l.12, l.55-56). The working examples
   (`content/placements/quarry-depot.json:46-120`):
   `[{"walk-to":54},{"wait":2},{"walk-to":61},{"wait":2}]` and
   `[{"face":"left"},{"wait":6},{"walk-to":40},{"face":"right"},{"wait":2},{"walk-to":34},{"wait":1}]`.
3. **Sight follows the body:** `src/sim/npc/sight.ts:56, 71-78`; drawn by
   `src/client/draw/sight.ts:48-63` from `e.facing`. A walker's band moves
   and flips with no new code.
4. **After a fight** fighters, heavies and brutes walk back to their
   placement column and the routine carries on from whatever step it had
   reached, having ticked underneath (`src/sim/systems/outpost-fight.ts:147-170`,
   l.17).
5. **Callers** (`content/outposts/<room>.json`, `callers`): `camp-lookout`,
   `camp-fighter-1`, `depot-lookout`, `trail-lookout`, `ridge-lookout`,
   `road-lookout`. `camp-fighter-2` is deliberately not one (Step 19).
6. **The standing ones and the floor each stands on** (column; the
   walkable span on their row; what else is in it):

   | room | id | col | span | in the span |
   |---|---|---|---|---|
   | courtyard | courtyard-fighter-1 | 27 | 26-29 | door `to-gallery` 29; the gate west |
   | forest-trail | trail-fighter-1, -2, trail-heavy, trail-brute | 41, 43, 49, 62 | 40-95 | crate 55; hatch plate 57-58; hatch 66-67; boulder 74; heavy plate 77-78; stone door 84-85; horn 92 |
   | forest-trail | trail-thrower | 32 | 24-33 | nothing |
   | hall-gallery | gallery-thrower-1 | 9 | 0-11 | door 0 |
   | outpost | camp-fighter-1, -2 | 25, 28 | 8-46 | horn post 20; cage 32; strongbox 34 |
   | quarry-pit | pit-heavy, pit-fighter | 10, 16 | 0-39 | doors 0, 30-31, 39; hide 12 |
   | quarry-ridge | ridge-fighter-1, -2 | 36, 40 | 30-45 | drops both ends |
   | quarry-ridge | ridge-brute | 75 | 62-79 | doors 70-71, 79 |
   | quarry-road | road-toll-keeper, road-toll-watcher | 43, 40 | 39-47 | toll counter 42; crate 45 |
   | quarry-road | road-heavy | 58 | 48-63 | drops both ends |
   | quarry-tower | tower-fighter-1, -2 | 13, 15 | 0-19 | doors 0, 19 |
   | quarry-tower | tower-heavy | 14 | 8-15 | drops both ends |
   | quarry-tower | tower-fighter-3 | 5 | 4-11 | drops both ends |
   | undercroft | undercroft-thrower | 21 | 20-22 | drops |

   The spans were read from tile rows, not walked: prove each beat in a
   scenario.
7. **Scenarios that load these rooms' placements** (`"placements": true`
   or `placedRooms`, `src/scenarios/run.ts:320-321`): outpost 42,
   quarry-depot 37, quarry-road 19, quarry-pit 17, quarry-tower 15,
   quarry-ridge 14, hall-gallery 9, forest-trail 8, undercroft 7,
   courtyard 6; 166 distinct. The sneaks among them:
   `step22-each-hero-sneaks-{brawler,flyer,grappler,infiltrator,skirmisher}`,
   `step22-unseen-clear`, `step15-unseen-clear`,
   `step12-sneak-past-no-call`, `step16-zero-alarm-roof`, `-ledge`,
   `step16-door-unseen`. E2E files on these rooms: `scripts/e2e/outpost.ts`,
   `quarry.ts`, `forest.ts`, `ranged.ts`, `camp-row.ts`, `stage.ts`,
   `chase.ts` (not read).

## What to build

One room per push, in this order, each green and live before the next:
**quarry-ridge, quarry-road (the heavy), quarry-tower, quarry-pit,
forest-trail, courtyard, outpost (`camp-fighter-2` only).** For each
fighter, heavy or brute in the table, a routine with `walk-to` steps and
waits, inside its span, that reads as a guard walking a beat: a few
tiles, a pause looking each way, different lengths so two in a room do
not march in step. Per room, one new scenario `step24-beat-<room>` that
runs two full loops and proves each walker reaches both ends, never
leaves its row and never stands in a doorway; and, where the room has a
sneak scenario, that the sneak still passes.

**Stop when 12 or more of the 30 walk** (today 3) and every room on the
list has been tried or has a note saying why not; more is welcome under
the token budget.

## Traps

- **Nothing stops a `walk-to` at a drop** (the runner has no edge check).
  Keep every column at least one tile inside the span's ends, and off
  door columns, plates, the hatch, the hide and the cage.
- **Do not give a beat to:** the six callers (their run to the horn is
  timed in scenarios and in Step 12's rule), the three throwers (Step
  24's goal: "Getting there unseen is always possible: he looks one
  way"), the toll keeper and his watcher (they man a counter), the
  villain, the depot's three.
- **A sneak must stay possible for every hero** (D-016; the stage's
  unseen clear and stars rest on it). If a beat makes a `step22-each-hero-sneaks-*`
  or an unseen clear impossible, change the beat, not the scenario's
  expectation. Re-timing a scenario's inputs to a moving guard is fine;
  deleting or loosening what it proves is not. Say each re-time in the
  commit message.
- **A fight leaves the routine mid-step** (item 4): after walking home a
  guard resumes wherever the loop is. Check one beaten-and-recovered or
  lost-the-hero case per room so nobody walks off from the wrong start.
- 166 scenarios load these rooms: run the whole `npm run check` after
  each room, and the full e2e before each push.
- A size-limited clone hides files over 150 KB: `git ls-files -v <path>`
  before writing; restore absent `assets/` files before `npm run check`.
- **Two pushes within half a minute restart the live game, documents
  included** (`docs/mechanisms/deploy.md`, "Traps"). Before a code push
  read `/debug/errors` and `/healthz`'s `players`; if a code commit
  landed on `main` in the previous 3 minutes, rebase once, re-run the
  full e2e, then push. Two other builders are pushing today.

## Out of scope

New enemy kinds; enemies in the rooms that have none (the throne room is
the Step 6 lead's, in work now); a routine step type or any change under
`src/` (if a beat cannot be done as data, write why in the notes and
skip that guard); good-side guards and townsfolk; the red-on-and-off
level-4 street facts.

## Decided vs. open

Decided: beats are placement data; who gets none (above), `DRAFT:`
(`docs/decisions-log.md`, 2026-12-02, "Standing bad guys get walking
beats"). Open, the owner's by playing, nothing waits: whether patrols
make a room too hard to sneak; how long a beat should be. Do not ask.

## Paths

Yours: the `routine` arrays in `content/placements/courtyard.json`,
`forest-trail.json`, `outpost.json`, `quarry-pit.json`, `quarry-ridge.json`,
`quarry-road.json`, `quarry-tower.json` (agreed edits to Step 4's, 12's,
15's and 16's files: routines only, no id, kind or tile changed);
`scenarios/step24-beat-*.json`; input re-times in the scenarios and e2e
files named in item 7. Not yours: `src/**`; `content/rooms/**`;
`content/placements/throne-room.json`, `quarry-depot.json`,
`hall-gallery.json`, `undercroft.json`; anything of the cantina (another
builder is in it).

## Verified how

`npm run build`, `npm run check`, `npm run gates` (6 of 6), the full
`npm run e2e`; live after each push (`npm run check:deployed`). Watch
each beat once in the running game (`npm run dev`) at 844x390: the guard
and his sight band are seen walking, and you can get behind him.

## Done

The stopping line above met, pushed and live; `docs/mechanisms/npc-response.md`
(or the placements writeup) says how to give someone a beat and the drop
trap; the count of walkers stated in the last commit message from a
command. **Stop at about 280k tokens** whatever is left, with a note.

## Where things go

Notes, flags, doubts and skipped checks: `docs/plan/step-24.md`,
"Builder notes: beats" (append). A question only the owner can answer:
`docs/questions-inbox.md`. Report by `send_message` to the session on
the Orchestrator line of `docs/questions-for-the-owner.md`: one line per
push (the commit, the room, who walks now), and one at the end.
