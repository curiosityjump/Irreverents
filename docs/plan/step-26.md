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
- `cantina-shortcuts-told.md` (written 2026-12-02 13:30 UTC by orchestrator `session_017WiGzEdFgh1Mmt9Mxxy4zx`, measured at ca36531 by a read-only subagent): the tavern's doors named from the first minute, each inside doorway saying where it leads and clear of the regulars' walks, a guard really chasing to a shortcut, the void and the posts looked into. Held by a fresh builder, by spawn; its id is in `docs/current-directive.md`, "Sessions".
- **Blind look at 1a2af99's six shots, 2026-12-02 15:00 UTC** (one subagent, images only, described before asked; orchestrator `session_017WiGzEdFgh1Mmt9Mxxy4zx`; its full re-run at 1a2af99 in a clean worktree finished 15:50 UTC: build, check, gates 6 of 6 green, e2e 217 ok, 0 red; the diff was not read). **Forest road: yes**, both sizes ("one exit, the Cantina arch, about 95% sure"; nothing covers it). **Inside: mostly yes**: four doorways read "Street", "Courtyard", "Forest", "Quarry" at 844x390; the Forest and Quarry plates nearly touch, a regular stands against the Forest door's right half and the maid crowds the Courtyard door; at 390x664 only two plates are whole in the shot ("For…" cut by the edge, Quarry off screen). **Courtyard: not yet**: at 844x390 "about 70%", the wide sign "floats between the mine mouth and the ornate door, so it could easily be read as belonging to either neighbour", and the hero partly covers the door beside it; at 390x664 "the post lands right on the player, who covers the cantina arch... the worst of the six". It also named, as things that look broken: empty purple rings floating in the courtyard (undiscovered levels' rings, older than this step), the sign's icon a purple ring in one courtyard shot and a gold coin in the other, a row of eight triangles under the HUD, the dark slab at the cantina's lower left (the ring-out gutter), the star button over a banner. **The step stays open on the courtyard alone.**
- **Follow-on to the same builder (`cantina-shortcuts-told`, item 5), 2026-12-02 15:00 UTC:** the courtyard only. (a) The tavern's sign there must read as its own arch's and nobody else's: narrow it, seat it on the arch, or give the cantina's entries a look of their own in place of the forest's `arch` (a `DRAFT:` look is welcome; `content/levels/cantina.json` `look` is data); your choice, judged by the shot. (b) Both courtyard shots with the hero standing clear of every doorway (two tiles from the arch, not in the camp's gate): if `standAt` cannot reach, place by the test-only start position 14a0e01 used. (c) The upright cantina shot framed so the plates in view are whole. Not yours: the empty rings, the triangles, the gutter. Stop at 280k tokens as before; if under 20k remain, write that in the notes and stop without starting.
- **Review of item 5 (5556703), 2026-12-02 17:28 UTC, orchestrator `session_017WiGzEdFgh1Mmt9Mxxy4zx`:** a full re-run at 5556703 in a clean worktree (build, check, gates 6 of 6 green; e2e 216 ok, 1 red: `escalation-mine-clear-level4-844x390`, a level-4 street fact red on and off since before this step, nothing of the cantina's); the diff not read. A blind look at the four retaken shots described the sideways courtyard shot with a post and a half-covered door, which the orchestrator, opening `courtyard-shortcut-844x390.png` itself, did not find: the "Cantina" plate sits on its own arch's crown, no post, the hero by the crates clear of every doorway; the plate overhangs to the right toward the gold door. Upright (the look's words, not opened): no post, the sign runs to the right edge of the screen, one hero overlaps the far-left arch. Inside: four plates whole and readable; a regular across part of the Quarry door in both shots. **The stopping condition is taken as met** (`DRAFT:` the orchestrator's judgement from one shot opened and one look). Brief `cantina-shortcuts-told.md` deleted; the builder `session_017WiGzGi1zCXL8VvrhryCLq` stopped at 299k. **The step is not closed: Q-020 is the owner's and unanswered.** Left, unbriefed: a regular standing across the Quarry door; the plate's overhang; the upright sign cut by the screen edge.
- **With the owner:** whether the menu's "Back to the cantina" should work while chased (Q-020 in `docs/questions-for-the-owner.md`; it does today).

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


### Builder of `cantina-shortcuts-told`, 2026-12-02

- **Item 1 (marked from the first minute).** `"named": true` on
  `content/levels/cantina.json` (kind `src/content/kinds/levels.ts`,
  optional): its entrances' sign shows "Cantina" before anyone has been
  inside; every other level keeps D-078's rule (`draw/levels.ts`, the
  `found` gate on pie, pieces and stars). The sign stands on a post
  planted on its own arch's top, so in the courtyard it reads as the
  tavern's, not the mine's beside it (the camp's empty ring is lifted
  above it). The courtyard shot now has the hero east of the camp's gate
  (`x + 90`), and the e2e walk also steps out of the cantina by
  `to-forest-road` for the road pair (`forest-road-shortcut-*`), then back
  in by the road's own shortcut.
- **Item 2 (each doorway says where it leads).** Optional door `label`
  (`src/content/kinds/rooms.ts`; refused on a walk door, a hidden door,
  with a digit, or over 10 letters; controls
  `controls/rooms/door-label-on-walk-door.json`,
  `door-label-has-a-digit.json`): Street, Courtyard, Forest, Quarry on a
  plate on each arch. Drawn by `drawDoorLabels` after the back decor
  (the first try drew it with the arch and the bar's shelf covered
  "Street"): **one line in `src/client/render.ts`**, outside the brief's
  list of paths, needed for that. Walk stops moved off the doorway
  columns: the hauler 10 → 12, the infiltrator 18 → 20 and 15 → 16. A
  first try put the hauler at 8, which put her in
  `step11-brawl-not-started`'s swing at empty air (a hit, a brawl): moved
  to 12 rather than re-pin that scenario. The bell (13, reach 18 px) is
  32 px from the nearest doorway's middle (15): not mistaken for it.
- **Item 3 (a real chase).** The finding: the guard does not drop the
  chase on a slow walk. `step12-guard-follows-into-camp`'s run (hero at
  0.42 of a walk) has the street guard in `phase: chase` with the hero in
  sight all the way across the courtyard (probe at ticks 3660-4020). What
  drops a chase is losing sight, `src/sim/systems/alert-respond.ts:137`
  (`canSee`; no sight → `search` at l.158/163), which a full-speed walk
  does. And what kept the chased list empty in a scenario was not the
  guard: `cantina-chase` writes `world.chased` only in a world with a
  `~cantina` (`src/sim/systems/cantina-chase.ts`, the guard on the first
  cantina), which a scenario starting in the street has only with
  `"placedRooms": ["cantina"]`. `step26-guard-chases-to-shortcut`: that run,
  the hero stopping at the courtyard's shortcut and pushing up at 4030:
  chased by the sim, refused (`door-refused`, why chased), stays out.
  Control watched failing: `chaseCrossCap` 0 (guard stays in the street,
  the hero goes in). No sim change.
- **Item 4 (the void and the posts), findings only.** The void: columns
  0-1 of the cantina's floor row are the gutter Step 11 laid out on
  purpose (`content/rooms/cantina.json`, its "//": a body past the edge is
  rung out), drawn as the backdrop's `"outside": {"below": "deep"}`
  (`content/backdrops/cantina.json`); both older than this clone's
  history (b8390a3 is its root), not this step's, more than a line of
  data to change: left as it is. The posts: the page's own player mark
  lifted out of a pile on a tail (`tailTo`, `src/client/draw/entities.ts`,
  e8fc69d "Found in a pile, item 1"): in the old shots a regular or the
  other page's hero overlapped the hero. Not this step's: left. If the
  owner finds it reads as an empty signpost, a dot or a shorter tail is
  that brief's.
- **Pushed as one code push** (items 1-3 together) rather than three, to
  restart the live game once.
- **Shots kept** (full `E2E_SHOTS=1 npm run e2e` at this push, exit 0, 217
  ok; other steps' rewritten shots restored, not committed). Weakest:
  sideways the courtyard's arch, sign and post stand clear, but the hero
  stands in the camp's gate next door (the arrow over him is the camp's);
  upright `standAt` did not get the hero to `x + 90` and he half covers
  the tavern's arch again. The sign and its post still read as that
  arch's. Not verified: a blind look at the new shots (the reviewer's).

### Item 5 (the courtyard only), same builder, 2026-12-02

- **(a) The sign.** First tried moving the courtyard's doorway to the open
  run at column 12: dropped, the courtyard's placements stand roadblocks
  on 11-13 (`content/placements/courtyard.json`) and column 15 is held for
  the undercroft (the room's own "//"), which is why the first builder put
  it at 21. Instead a `named` level's sign is **seated** on its own arch's
  crown (`src/client/draw/levels.ts`, `SEAT`), the name alone on a plate
  about the arch's width (no pie, so no purple ring in one shot and a coin
  in the other), never lifted and lifting nothing; the post is gone. The
  camp's empty ring keeps its normal place.
- **(b) The hero clear.** East of the arch the closed gate (column 25)
  stops a hero in the camp's gate, so the hero stands west of the mine
  mouth: `x - 112` sideways, `x - 100` upright (at `x - 80` upright the
  hero stood in the mine's doorway: GO IN). The first page's hero, who
  came out in the tavern's doorway, is walked off west before the upright
  run. The test-only start position (14a0e01) was not needed.
- **(c) Upright inside.** The hero stands between the Courtyard and
  Forest doorways (by the bell): Courtyard, Forest and Quarry plates whole
  in view, Street off its west edge.
- Not mine, untouched: the empty rings, the triangles, the gutter. The
  found forest sign upright (wide, cut by the edge) is the levels' sign as
  it was.
- **Verified:** build, check (exit 0), full `E2E_SHOTS=1 npm run e2e`:
  216 ok, 1 red, `outpost-break` (the camp's horn post drawn working and
  sounding, never broken), the intermittent in `docs/plan/step-5.md`'s
  table ("Not reproduced"); this push draws only signs and the cantina's
  e2e. Re-run alone three times: 3 of 3 ok. Shots kept from that full run.
