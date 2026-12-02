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

- `handoff-prompts/cantina-shortcuts.md` (written 2026-12-02). Builder
  `session_017WiGzH9GXjUcQsHsKrET8B`, spawned 2026-12-02 08:06 UTC at c765391 (budget 280k).

## Builder notes
