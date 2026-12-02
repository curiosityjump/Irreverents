# Step 26 — The cantina's shortcut entrances

**Reference.** Plan step; its status line is in docs/plan.md.

Opened 2026-12-02 08:15 UTC by orchestrator
`session_017WiGzFK6Zg9aJY9eVefuFW`, from `docs/vision-gaps.md` row 3
("Still missing: shortcut entrances (D-087): the street's `to-cantina` is
still the only door into it"). Measured at 388f670 by a read-only
subagent that ran nothing; every line cited is where it read it.

## Why

**The owner, first-hand** (the decision register,
`docs/design-library/04-decisions-and-prototyping/11-decision-register-boundaries-and-open-questions.md`,
under "OWNER-CONFIRMED CANTINA SHORTCUTS AND MYSTERY-COMPLETION UNLOCK
(22 NOV 2026)", line 349):

- D-087 (l.351): "The cantina has one MAIN ENTRANCE, plus SHORTCUT ENTRANCES distributed widely across the playable world BETWEEN LEVELS. They connect back to the same physical cantina and make roster resetting convenient when not chased."
- D-088 (l.353): "If the player is CURRENTLY BEING CHASED BY GOOD GUYS, ALL CANTINA ENTRANCES are LOCKED. The cantina cannot ordinarily be used as an escape, sanctuary or unwanted instant wanted-level reset. Being merely under suspicion without active pursuit is not explicitly decided."
- D-089 (l.355): "One of the special UNLOCKS from having FOUND ALL THE MYSTERY COMPONENTS permits the player to enter cantina even while chased by good guys."

**The library's own label on the rest**
(`docs/design-library/02-gameplay-systems/31-cantina-party-roster-hub-and-endless-brawl.md:107`):
"These are navigational shortcuts to the actual physical cantina, not
automatically separate cantina instances. **Exact shortcut
locations/quantity and how they're discovered are OPEN.**" Its tests
(l.123, l.125): "Player not in good-guy pursuit can enter via main door
and several between-level shortcut doors."; "EVERY entrance denies
access, even if the player finds a convenient remote shortcut."

## Goal

A player in the courtyard or on either road can step into the cantina
from there and step back out to the same place, without walking to the
castle street; while a good-side chaser is after them every one of those
doors refuses them, as the street's does.

## The signal (re-runnable)

- `npm run check`: one scenario per shortcut door (in, and back out to
  where you came from), one that a chased hero is refused at a shortcut
  (with its unchased control), one that the all-found exception opens a
  shortcut too.
- `npm run e2e`: a phone, by touch, goes in by one shortcut and comes
  out where it went in; kept shots at 844x390 and 390x664 of a shortcut
  door in its room.
- Whether three is "distributed widely", and whether the doors are
  where he would look, is the owner's, by playing.

## Stopping condition

The signals above green at one commit on `main`, live; a blind look at
the shots says a player would know the door is a way into the tavern.

## What's decided

- The chase lock is per-door data already: any enter door carrying
  `"refuse": "chased"` is refused the same way
  (`src/sim/systems/room-doors.ts:136-142`; `src/content/kinds/rooms.ts:62-68`),
  and the all-found exception is in the same test (`everySetComplete`,
  `src/sim/completion.ts:14-22`). No new rule is needed.
- The cantina's own doors never refuse (`content/rooms/cantina.json:35`,
  `INTENT:` there is always a way out; the kind's check enforces it,
  `docs/mechanisms/cantina.md:171-173`).

## `DRAFT:` choices, made so the other answer is small (decisions-log, 2026-12-02)

- **Three shortcuts, in the between-level rooms:** the courtyard, the
  forest road, the quarry road. Not inside a level's stage rooms
  (`quarry-*` past the road, `forest-trail`, `outpost`). One more or
  fewer is one door in a room file.
- **Found by seeing them:** in plain view and marked as the tavern's,
  from the first minute. The library leaves discovery OPEN; a secret or
  an unlock can be laid over a door later without moving it.
- **Each comes out where it went in:** the cantina gets one doorway per
  shortcut, each back to its own place.

## Open (for the owner, by playing; nothing waits on them)

- How many, and where; whether they should be found or earned.
- Whether "Back to the cantina" in the menu should also refuse a chased
  player (the builder measures what it does today; D-088 says "ALL
  CANTINA ENTRANCES").

## Owns

`content/rooms/cantina.json`; the new doorways in
`content/rooms/courtyard.json`, `forest-road.json`, `quarry-road.json`
(agreed additive edits to Step 3's files); `scenarios/step26-*.json`;
`scripts/e2e/cantina.ts`; `docs/plan/step-26-shots/`;
`docs/mechanisms/cantina.md`, `rooms-and-doors.md`.

## Briefs

- `cantina-shortcuts.md`: 6b6beac, 2b4cd0f, 68ed204 (builder `session_017WiGzH9GXjUcQsHsKrET8B`, 08:06-12:22 UTC on 2026-12-02, archived). Reviewed by orchestrator `session_017WiGzFK6Zg9aJY9eVefuFW`, 2026-12-02 13:20 UTC, by a full re-run at 68ed204 in a clean worktree (build, check, gates 6 of 6 green; e2e 217 ok, 0 red) and a blind look at the four shots; the diff was not read; brief deleted. **The scripted signals are green; the stopping condition is not met: the look says a player would NOT know the door.** Its words: in `courtyard-shortcut-844x390` "There is no text anywhere", five ways out, "I could not guess the cantina at all"; in `-390x664` the "Cantina" sign's post "sits between the mine doorway and the hidden arch, so it is unclear which one it labels"; the hero "stands directly in front of the second stone arch and hides it"; nothing says how to use a doorway. Inside (`cantina-doorways-*`): "identical dark arches with no labels", nearly lost against the dark wood, one "directly behind the maid", one beside the bell; the floor at the left edge "ends in a dark void"; "empty pointer posts with no label, which look like a sign that failed to render". The builder's own doubts: the chase scenarios seed `world.chased` (the guard drops the chase before the courtyard); before the cantina is found a shortcut's arch looks like the forest's; it took two tables out and moved a barrel (`content/decor/cantina.json`, `tools/art/props/place.py`).
- **Next brief, not written (the step stays open):** each shortcut marked as the tavern's from the first minute, found or not (the step's `DRAFT:` "in plain view and marked as the tavern's" is not what was built: the sign shows only once the cantina is found); the shot taken with the hero beside the arch, not on it; each inside doorway saying where it leads; the doorways clear of the maid's walk and the bell; a guard really chasing a hero to a shortcut; the void at the cantina's left edge and the empty pointer posts looked into (they may be older than this step).
- **With the owner:** whether the menu's "Back to the cantina" should work while chased (`docs/questions-inbox.md`, filed 2026-12-02 12:25 UTC; it does today).

## Builder notes

Builder of `cantina-shortcuts`, 2026-12-02.

- **Push 1 (the courtyard's, end to end).** Courtyard `to-cantina` at
  column 21, rows 6-7, `"refuse": "chased"`; the cantina's `to-courtyard`
  at column 10, rows 8-9, never refuses; an entry in
  `content/levels/cantina.json`, so it wears the street's own arch and,
  once the cantina is found, its "Cantina" sign and pie (the street's
  door is marked the same way: no new art).
- **Two places tried and dropped.** (1) The courtyard's west end (column
  2): a hero walking in from the street stops with their middle at x 31
  (8 of 8 runs, the grappler), one pixel short of column 2; a later
  release under load would leave them in the doorway and turn
  `door-go-in` red (`scripts/e2e/doors.ts` reads the Use button there,
  expecting none). (2) A back room in the cantina past the east gutter
  (the room 14 columns wider): a probe scenario showed a body walking off
  the stage's east end is put back on a pad outside a brawl too
  (`cantina-ringout` reads the edge always), so no one on the stage could
  reach those doorways. Hence the stage, between the pads.
- **Decor moved** (not in the brief's list; needed so the doorway is not
  drawn behind the furniture, the "not behind anything drawn in front"
  rule): `content/decor/cantina.json` lost the tables at 9 and 17 and the
  barrel moved from 15 to 2; `tools/art/props/place.py`'s `cantina()`
  says the same, so a re-run of the art tool keeps it. Nothing else of
  the cantina moved: no `step11-*` scenario was re-pinned.
- **The chase lock's scenario seeds `world.chased`** (no `~cantina`, so
  nothing rewrites it) instead of a guard chasing the hero into the
  courtyard: traced, the street's run of `step11-chase-locks-door`
  carried on east reaches the courtyard at tick 2949 with the guard back
  at walking pace in the street (he had lost the hero), so a real chase
  there would rest on timing. The door reads only the list; a guard
  writing it is `step11-chase-locks-door`'s. Not verified: a guard
  chasing a hero to the courtyard's shortcut (and following through it
  with all found). The follow is the same code as the street's door.
- **Watched failures** (2026-12-02): `step26-courtyard-in-and-out` on the
  rooms before Step 26 (no changed-room); `step26-chase-locks-shortcut`
  with the doorway's `refuse` taken out (a goes in); 
  `step26-all-found-opens-shortcut` with town-6 left out of the seed (a
  refused, stays in the courtyard).
- **The menu's "Back to the cantina" lets a chased hero in.** Measured
  with a probe (`menu-back-cantina` with `world.chased: ["p:a"]`): the
  hero is moved to the cantina, no refusal; `src/sim/systems/menu-back.ts`
  has no chase test. Unchanged (it is in `docs/deliberate-designs.md`);
  flagged to the orchestrator: D-088 says "ALL CANTINA ENTRANCES".
- **Push 3: the shots kept** (`docs/plan/step-26-shots/`, from the full
  `npm run e2e` at 2b4cd0f, exit 0, 217 ok, none red; the e2e facts
  themselves landed with push 1). `courtyard-shortcut-844x390`: the hero a
  step west of the shortcut, its arch between the quarry's mine mouth and
  the camp's gate art, empty rings over every entrance (this page's world
  had not found the cantina yet). `courtyard-shortcut-390x664`: the same
  doorway upright, the "Cantina" sign with a full pie over it (found by
  then), the two heroes standing at it. `cantina-doorways-844x390`: the
  stage with all four doorways in a row (3, 10, 15, 18) between the bar,
  the stools and the kegs. `cantina-doorways-390x664`: three of them fit
  upright (3, 10, 15), the hero by the bar.
- **The shots, as first looked at** (local runs before push 1).
  Courtyard, sideways: the cantina's arch stands between the quarry's
  mine mouth and the camp's gate art, a tile clear of each, the hero just
  west of it; crowded but its own arch. Before the cantina is found its
  sign is the empty ring, as every undiscovered entrance's; after, it
  reads "Cantina". Inside, sideways: the new doorway between two stools,
  east of the bar; the barrel now stands by the street's doorway.
- **Push 2 (the roads).** The forest road's `to-cantina` at column 40
  (rows 8-9), seven tiles short of the trail's opening; the quarry road's
  at column 77 (rows 8-9), on the top flat by the ridge, past the heavy
  and the scaffold: each at its road's level end, so the three are spread
  from the castle to both levels rather than bunched by the courtyard (the
  roads' west ends are one door from the courtyard's own). Their twins:
  `to-forest-road` (cantina column 15), `to-quarry-road` (18). Controls
  watched: both in-and-out scenarios on the rooms before this push (no
  changed-room). e2e `forest-*`, `quarry-*` (which cross both roads by
  touch) and `cantina-shortcut*` re-run green with them.
- **Weakest:** whether a player who has not yet been in the cantina reads
  the courtyard's arch as the tavern's (it is the same arch as the
  forest's until found). An art need for Vision Partner: a tavern sign
  look for its doorways (a hanging tankard), which nothing has today.

