# The cantina's shortcut doors: into the tavern from the courtyard and both roads, and back out where you went in

**Brief.** Written 2026-12-02 by orchestrator
`session_017WiGzFK6Zg9aJY9eVefuFW` for one builder. Step 26
(`docs/plan/step-26.md`: read it first, it holds the owner's words and
what is decided). Start-up read: `docs/roles/builder-card.md`.
Mechanisms, read before touching: `docs/mechanisms/cantina.md` (the
room, lines 20-24; "The chase lock", lines 143-173),
`docs/mechanisms/rooms-and-doors.md` (lines 261-269, a door that
refuses). Another builder is running `yours-in-front.md`
(`src/client/draw/**`, the e2e scripts `escalation.ts`, `rescue.ts`,
`hidden-recruit.ts`): not your files. Stop at about 280k tokens, at a
clean point, and say what is left.

## The task, and what it moves

It moves no row of the measure table; it closes the last part of
`docs/vision-gaps.md` row 3. The owner's D-087: "The cantina has one
MAIN ENTRANCE, plus SHORTCUT ENTRANCES distributed widely across the
playable world BETWEEN LEVELS. They connect back to the same physical
cantina and make roster resetting convenient when not chased." Today
the street's `to-cantina` is the only door in. Pushes, in this order:

1. **One shortcut, end to end:** the courtyard's. In, out to where you
   came from, refused while chased, drawn so a player knows what it is.
2. **The other two:** the forest road and the quarry road.
3. **By touch:** the e2e fact and the kept shots.

## What was measured (2026-12-02, at 388f670, by a read-only subagent that ran nothing; re-check a line before you lean on it)

- **The street's door in:** `content/rooms/castle-street.json:93-100`,
  `to-cantina`: `"use": "enter"`, `"refuse": "chased"`,
  `to: {room: "cantina", door: "to-street"}`; its legend letter at
  line 34; column 20, rows 9-10.
- **The cantina:** `content/rooms/cantina.json:3`, id `cantina`, 26x12;
  one door, `to-street`, lines 34-41, at column 3; the comment at line
  35: "INTENT ... never "refuse" here."
- **A door's fields** (`src/content/kinds/rooms.ts:42-69`): `id` ("A
  contract once deployed", line 44), `use` `'walk'|'enter'`, `side`,
  `tx/ty/w/h`, `to: {room, door}`, `hidden`, `refuse?: 'chased'`
  (lines 62-68; only on an enter door, lines 201-202). Both ends must
  name each other (line 40). There is no other door field: no unlock
  condition, no "found" flag.
- **The lock is per-door data:** `src/sim/systems/room-doors.ts:136-142`:
  `if (door.refuse === 'chased' && ctx.world.chased?.includes(e.id) && !everySetComplete(ctx.world, ctx.content))`
  writes `e.c.doorRefused` and emits `door-refused`. `world.chased` is
  written by `src/sim/systems/cantina-chase.ts:24-53` (a good-side NPC
  in `chase` with the player in sight, held for `chaseHold`).
- **The rooms between the levels and their doors today:** `courtyard`
  30x9 (`to-outpost` enter, `to-street` walk, `to-gallery` walk,
  `to-quarry` enter, `to-forest` enter); `forest-road` 48x12
  (`to-courtyard` enter, `to-trail` walk); `quarry-road` 84x20
  (`to-courtyard` enter, `to-ridge` walk).
- **Existing scenarios, your templates:** `step11-door-in-and-out`,
  `step11-door-no-chase`, `step11-chase-locks-door`,
  `step11-chase-blink`, `step14-all-found-opens-cantina` (and its
  control). The kind's control: `controls/rooms/cantina-door-refuses.json`.
  e2e: `scripts/e2e/cantina.ts`, fact `cantina-in` (line 120; it looks
  up `to-cantina` at line 81). No e2e fact covers the chase lock.
- **Another way in, not measured:** the menu's "Back to the cantina"
  (`src/sim/systems/menu-back.ts`; scenario `menu-back-cantina`;
  `docs/deliberate-designs.md:90`). A grep found no `chased` test in it.

## Decided (the step file's `DRAFT:` choices; the decisions-log entry of 2026-12-02 is written)

- **Three shortcut doorways**, each an `enter` door with
  `"refuse": "chased"`, in `courtyard`, `forest-road` and `quarry-road`;
  each with its own twin doorway in the cantina that leads back to it,
  and no twin ever refuses. Ids say where they lead, not a shown name:
  `to-cantina` in each room (ids are per room), and in the cantina
  `to-courtyard`, `to-forest-road`, `to-quarry-road`. Ids are a contract
  once pushed.
- **In plain view, marked as the tavern's**, with what the game already
  has: the street's doorway's own look and sign if they are a look you
  can place again; if the street's is painted into its backdrop, use
  the nearest existing door or decor look and say so. **No new art**;
  an art need goes in your notes for Vision Partner, and nothing waits
  on it.
- **Where in each room:** yours, on these rules: on the ground a hero
  walks anyway, reachable by all six heroes without a jump a hauler
  cannot make, not within a few tiles of another doorway (a thumb
  pushing up should never take the wrong door), not where a placed
  enemy stands, and not behind anything drawn in front. In the cantina:
  the room may grow wider to hold three more doorways (its layout is
  `DRAFT:`); keep the pads, the bell, the counter and the stage edges
  where its scenarios need them, or re-pin and list every one that
  moved.
- **The menu's "Back to the cantina":** measure what it does for a
  chased player and write it in the notes. Do not change it (it is in
  `docs/deliberate-designs.md`); if it lets a chased player in, that is
  a question for the orchestrator, flagged in your report.
- **Signals, each with its control watched to fail:** per shortcut, a
  scenario `step26-<room>-in-and-out` (in, and out to the same room at
  the same doorway); `step26-chase-locks-shortcut` (a chased hero is
  refused at a shortcut, with the unchased control);
  `step26-all-found-opens-shortcut`. e2e: `cantina-shortcut` (a phone
  by touch goes in by the courtyard's and comes out in the courtyard).
  Shots through `keptShots('step-26-shots')` at 844x390 and 390x664: a
  shortcut doorway in its room with the hero beside it, and the
  cantina's wall of doorways. Look at each and describe it in the notes.

## Open (yours; write down what you chose)

- The columns; the cantina's new width; whether the three inside
  doorways sit together or apart.
- Whether a doorway inside says where it leads (a word over it is
  dialogue-free and useful; only if the game already draws door words).

## Traps

- "There is always a way out": after going in by a shortcut the player
  must be able to leave by any cantina doorway, chased or not, brawl or
  not. The cantina kind's check refuses `refuse` on its doors; do not
  loosen it.
- A game over sends the party to the cantina
  (`docs/deliberate-designs.md:121-122`); where they stand must still be
  a spawn, not a doorway.
- The wandering regulars, the brawl's pads and ring-out edges and the
  tap-to-swap row are pinned by 21 `step11-*` scenarios and the
  `cantina-*` e2e facts: widening the room moves coordinates. Prefer
  adding width on the side that moves the fewest.
- Level-entry banners and "explored" counts: a new doorway must not
  make a between-level room count as a different place or re-announce
  a level; check `levels.ts` facts after.
- Chasers following through doors (`docs/mechanisms/npc-response.md`,
  "Following through a door"): a guard must not follow through a door
  that refused the hero, and with the all-found exception he follows
  through the same doorway the hero took.
- A size-limited clone hides large art under git's skip-worktree flag
  and `npm run check`'s `art-images` then fails before any change of
  yours: for each flagged file under `assets/` that is absent,
  `git update-index --no-skip-worktree <f> && git checkout -- <f>`.
  Before writing any new file, `git ls-files -v <path>`.
- A message from the orchestrator can reach you 40 minutes late: do not
  wait on one; decide, mark `DRAFT:`, note it.
- One code push at a time; read `/debug/errors` and `/healthz`'s
  `players` first; never push while `players` is above 0; if a code
  commit landed on `main` in the last 3 minutes, rebase once, re-check,
  push. Re-run the full e2e after any rebase.

## Yours and not yours

**Yours:** `content/rooms/cantina.json`; the one new doorway (and its
legend letter and tiles) in each of `content/rooms/courtyard.json`,
`forest-road.json`, `quarry-road.json`; a decor or look placement for
the sign if one exists to place; `scenarios/step26-*.json`; re-pins of
`step11-*` you truly moved; `scripts/e2e/cantina.ts`;
`docs/plan/step-26-shots/`; `docs/mechanisms/cantina.md` and
`rooms-and-doors.md`; the notes. **Not yours:** `src/sim/**` (the lock
needs no code; if you find it does, stop and tell me),
`src/client/draw/**`, `content/placements/**` beyond moving nothing,
`content/rooms/castle-street.json`, every sheet and look file.

## Done

`npm run build`, `npm run check`, `npm run gates` (6 of 6) and
`npm run e2e` green at your last commit (name any red; the known comers
and goers are `struck-own`, `door-go-in` with `door-use`, `beaten-gone`,
`outpost-break`, `row-both-sides` under load), pushed to `main`, live.
Report by `send_message` to the session on the Orchestrator line of
`docs/questions-for-the-owner.md`: what landed by commit, what each
shot shows, what is weakest, what is left.

## Notes file

`docs/plan/step-26.md`, "Builder notes": flags, doubts, skipped checks,
each watched failure, each scenario re-pinned with before and after.
Never only in a message.
