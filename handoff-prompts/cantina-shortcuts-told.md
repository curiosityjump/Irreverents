# The tavern's shortcuts told apart: marked from the first minute, each doorway inside saying where it leads, and a guard who really chases you to one

**Brief.** Written 2026-12-02 by the orchestrator for one builder. Step 26
(`docs/plan/step-26.md`, read all of it: "Briefs" holds the review this
answers, "Builder notes" the first builder's own doubts);
`docs/vision-gaps.md` row 3. Start-up read: `docs/roles/builder-card.md`.
Mechanisms: `docs/mechanisms/cantina.md`, `rooms-and-doors.md` (read
before touching what they cover).

## The task, and what it moves

Three shortcut doors into the cantina are live (the courtyard, the forest
road, the quarry road; 6b6beac, 2b4cd0f). A blind look at their shots
said a player would not know any of them leads to the tavern, and inside
could not tell the four ways out apart. Make them tell. It moves no row
of the measure table (M1-M3 stay); it closes Step 26's stopping condition
("a blind look at the shots says a player would know the door is a way
into the tavern") and the owner's D-087: shortcuts that "make roster
resetting convenient".

## What was measured (2026-12-02, at ca36531, by a read-only subagent; nothing was run; re-check a line before you lean on it)

1. **Why the mark is missing.** All four cantina doors are `entries` of
   the level `content/levels/cantina.json` (l.6; `"name": "Cantina"` l.4,
   `"look": "arch"` l.7). `src/client/draw/levels.ts:96` is
   `const name = p.discovered ? level.name : null;` and with no name only
   an empty ring is drawn (l.152). `discovered` is
   `src/sim/levels.ts:29` (`rec.seen.length > 0`), set by
   `src/sim/systems/level-explore.ts:51-53` when a hero stands in the
   level's room. So until someone has been inside the cantina, a shortcut
   is a bare arch with an empty ring, the same as an undiscovered level.
2. **The doors.** `content/rooms/courtyard.json:96-105` (column 21, rows
   6-7; the quarry's doorway at columns 17-19, the camp's at 22-23);
   `forest-road.json:57-66` (column 40); `quarry-road.json:63-72` (column
   77); the street's, `castle-street.json:92-101` (column 20). Each is
   `"refuse": "chased"`, `"use": "enter"`.
3. **Inside** (`content/rooms/cantina.json`, 26 columns, doors l.41-77):
   `to-street` column 3, `to-courtyard` 10, `to-forest-road` 15,
   `to-quarry-road` 18, rows 8-9. None is a level entry, so each gets only
   `drawDoors`' plain arch (`src/client/draw/room.ts:213-229`). The `Door`
   type (`src/content/kinds/rooms.ts:55-68`) has no label or destination
   picture; a grep of `content/rooms` for `label` or `sign` finds nothing.
4. **Who stands on them** (`content/cantina/cantina.json`): the bell is at
   tile [13, 9], reach 18 (l.8); pads at columns 8, 16, 12, 20 (l.6); the
   edge is columns 2-23 (l.5). The regulars' `walk-to` stops (l.14-34):
   hauler 5, 10, 6 (10 is `to-courtyard`: she is the look's "maid");
   grappler 9, 14; infiltrator 18, 11, 15 (both east doorways); flyer 20,
   13; brawler 7, 12; skirmisher 21, 16, 19.
5. **The chase.** The lock is `src/sim/systems/room-doors.ts:136-142`.
   `scenarios/step26-chase-locks-shortcut.json` and
   `step26-all-found-opens-shortcut.json` both seed `world.chased` (l.23).
   Only `step11-chase-locks-door.json` has a real guard, at the street's
   door. The first builder's note: the guard drops the chase before the
   courtyard.
6. **The shots.** `scripts/e2e/cantina.ts:255-296` (`cantinaShortcutFacts`;
   facts `cantina-shortcut`, `cantina-shortcut-upright`); shots
   `courtyard-shortcut-{844x390,390x664}.png` (l.274) and
   `cantina-doorways-{size}.png` (l.281), kept in
   `docs/plan/step-26-shots/` with `E2E_SHOTS=1`.
7. **The look's other two finds, cause not known.** "The floor at the left
   edge ends in a dark void": columns 0-1 of the floor row are empty (the
   gutter outside the edge), and the backdrop draws
   `"outside": {"below": "deep"}` (`content/backdrops/cantina.json:26-29`).
   "Empty pointer posts with no label": nothing in `content/` or the draw
   code is named pointer or signpost; candidates are the banners at
   columns 10, 15, 20, row 4 (`content/decor/cantina.json:16-18`), which
   hang right above two doorways, and the hung lanterns at columns 6 and
   22 (l.27-28).

## What to build, in this order (each a push when green)

1. **Every cantina door outside is marked as the tavern's from the first
   minute, found or not.** `DRAFT:` an additive field on a level (say
   `"known": true` on `content/levels/cantina.json`; the name is yours)
   that makes its sign show its name before anyone has been inside. Every
   other level keeps today's rule. In the courtyard the sign must read as
   belonging to the tavern's arch and not to the quarry's doorway beside
   it. Retake the courtyard shots with the hero standing beside the arch,
   not on it, and add the same pair for one road.
2. **Each doorway inside says where it leads.** `DRAFT:` an additive,
   optional field on a door, as data (a short shown word, and a picture
   if one fits: "Street", "Courtyard", "Forest", "Quarry"), drawn as a
   small plate above the arch, legible at 844x390 and 390x664 against the
   dark wood. A shown name is data, never part of an id. Then make sure
   no regular's walk ends on a doorway column and no doorway is within
   the bell's reach of being mistaken for it: move walk stops, not the
   bell or the pads; move a doorway only if no stop can move.
3. **A guard really chases a hero to a shortcut.** Finding first: say in
   the notes which line makes the guard drop the chase before the
   courtyard. Then one scenario in which the sim itself puts the hero in
   `world.chased` (nothing seeded) and the courtyard's shortcut refuses
   them, with the refusal sign; a scenario can start the town's alarm at
   a level (cfc1a0f). If no honest route exists, say why and stop there;
   do not change how long guards chase.
4. **The void and the posts.** Finding first: open the shots, name what
   each is and which commit drew it. Fix it only if it is this step's
   doing or one line of data; otherwise a line in the notes.

## Traps

- **The hidden name is deliberate for levels** (D-078: entries "with
  discovered indicators"; `levels.ts:14-18`). Do not change line 96's
  rule for every level; add the exception as data.
- **The cantina's own doors never refuse** (`INTENT:`,
  `content/rooms/cantina.json`; the kind's check enforces it). Keep it.
- `src/client/draw/door-hint.ts:19` says "No words, no digits" of the
  bobbing arrow. That is the arrow's rule; leave the arrow alone.
- The first builder took two tables out and moved a barrel
  (`content/decor/cantina.json`, `tools/art/props/place.py`): if a
  doorway moves, the decor rule moves with it or the art check fails.
- A size-limited clone hides files over 150 KB: `git ls-files -v <path>`
  before writing a new file; restore absent `assets/` files before
  `npm run check`.
- **Two pushes within half a minute restart the live game, documents
  included** (`docs/mechanisms/deploy.md`, "Traps"). Space every push.
  Before a code push read `/debug/errors` and `/healthz`'s `players`; if
  a code commit landed on `main` in the previous 3 minutes, rebase once,
  re-run the full e2e, then push.

## Out of scope

The menu's "Back to the cantina" while chased (Q-020, with the owner; it
stays as it is). How many shortcuts and where. The brawl, the roster,
the bell's behaviour. Guards' chase length. Any other level's sign. The
dimmed party faces and the "joins!" banner over the lamps (known, not
yours).

## Decided vs. open

Decided: D-087, D-088, D-089 (quoted in the step file); the `DRAFT:`
choices there, and the two above (`docs/decisions-log.md`, 2026-12-02,
"The tavern's doors are named before it is found"). Open, for the owner
by playing, nothing waits: whether a shortcut should be found or earned;
whether words or pictures above the doorways. Do not ask; build so the
other answer is one line of data.

## Paths

Yours: `content/levels/cantina.json`; `content/rooms/cantina.json`; the
three `to-cantina` doors; `scenarios/step26-*.json`;
`scripts/e2e/cantina.ts`; `docs/plan/step-26-shots/`;
`docs/mechanisms/cantina.md`, `rooms-and-doors.md`. Agreed additive
edits: one optional field in `src/content/kinds/levels.ts` (or wherever
the level kind is) and one in `src/content/kinds/rooms.ts`; their reads
in `src/client/draw/levels.ts` and `src/client/draw/room.ts`; `walk-to`
stops in `content/cantina/cantina.json`; `content/decor/cantina.json`
and its rule in `tools/art/props/place.py`. Not yours: `src/sim/**`
beyond a read (say so in the notes if item 3 needs a sim change, and
stop); `content/rooms/throne-room.json` and anything of the king's court
(the Step 6 lead's builder is in them now); `docs/vision.md`.

## Verified how

`npm run build`, `npm run check`, `npm run gates` (6 of 6), the full
`npm run e2e` with `E2E_SHOTS=1` for this step's shots; live after each
code push (`npm run check:deployed`). Open your own shots at both sizes
before you call an item done: the test is whether someone who has never
seen the game would say "that door goes to the tavern" and "that one
goes back to the forest".

## Done

All four items pushed to `main` and live, or stopped with the reason in
the notes; the step file's signal lines true; the mechanism documents
say what the two new fields do (SOP phase 6: a mechanism changed; a
`DRAFT:` at each code site). **Stop at about 280k tokens** whatever is
left, with a note of what is.

## Where things go

Notes, flags, doubts and skipped checks: `docs/plan/step-26.md`,
"Builder notes" (append under a heading with this brief's name). A
question only the owner can answer: `docs/questions-inbox.md`. Report by
`send_message` to the session on the Orchestrator line of
`docs/questions-for-the-owner.md`: one line per push (the commit, what a
player now sees), and one at the end.
