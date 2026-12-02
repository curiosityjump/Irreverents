# The king's court: people who react when you hit him or rob his advisor, and the credits after three hours of listening

**Brief.** Written 2026-12-02 ~09:40 UTC by Step 6's lead
`session_017WiGzJsaWkZb4z1N4C2zmp`, for one builder. Report to that lead
(by `send_message` if you have session tools, and in `docs/for-the-lead.md`).
Read first: `docs/plan/step-6.md` (the owner's words, what is decided,
the four feedback signals), then `docs/mechanisms/royal-audience.md`
(the speech: whole file) and `docs/mechanisms/npc-response.md` (people:
"The pieces" to "What a person does", lines 25-184; "Calling for help",
lines 286-330; "The town's tiers", lines 413-460; "Adding things" and
"Checking it", lines 645-710). Start-up read: `docs/roles/builder-card.md`.
Another builder is running `cantina-shortcuts.md` (Step 26: the
courtyard, forest road and quarry road rooms, `cantina`, the e2e
scripts): not your files. **Stop at about 280k tokens**, at a clean
point, and say what is left.

## The task, and what it moves

No row of the measure table moves (M3 is already 6 of 6). It closes
`docs/vision-gaps.md` row 13 ("the throne room as a playground … guards
step in") and the owner's doc 03 acceptance test: *"at least three
compelling distractions within 30 seconds of gaining control … interrupt
the speech via at least one nonviolent and one outrageous action … the
reaction should yield gameplay … a patient player should reach the
special credits through actual passive waiting."* Two pushes, in this
order; each is green and live before the next starts:

1. **The court.** The king becomes a person; a champion and an advisor
   stand in the throne room; a gong. Hitting or throwing the king, or
   taking the advisor's pills in his sight, upsets the court by the
   existing rules, and a completed call brings the watch in by the
   street door. All data, plus whatever small fix measuring shows is
   needed.
2. **The three-hour ending.** A listening count on the king, reset by
   any disturbance; at three hours his words run on into a credits roll.
   A fast headless check proves it.

## What was measured (2026-12-02 09:00-09:40 UTC at 1794448, by the lead; re-check a line before leaning on it)

- **The throne room** (`content/rooms/throne-room.json`, 20×16 tiles of
  16 px): spawns at row 14, columns 9, 11, 13, 15; the street door
  `to-street` at column 19, rows 13-14 (`E`), with a curtain part at
  column 18; the dais is row 14 columns 0-7 solid, so people on it stand
  in row 13; columns 1-2 of rows 9-13 are the false wall and window
  (`F`, `S`): **don't place anyone there** (INTENT in the room's `//`).
  One-way balconies: row 12 columns 9-11 and 14-16; row 9 columns 5-8
  and 15-18; row 6 columns 10-14.
- **Its placements today** (`content/placements/throne-room.json`):
  `king` [5,13], `throne` [4,13], `throne-crate-1` (crate) [12,14],
  `throne-crate-2` (crate-heavy) [10,14], `throne-crate-3` (crate)
  [15,11]. No `npc`, no `things`.
- **The king** (`content/characters/king.json`): verbs `["body"]` only,
  so he cannot walk; tuning set `king`; only the grappler lifts him.
  `entity.c.audience = { id, ticks }` is written by the system
  `audience-speech` and nothing else (INTENT at that site).
- **The watch is already wired for this room:**
  `content/dispatch/throne-room.json` exists (town `castle-town`, door
  `to-street`, cap 6, five rows: guard; 2 guards; guard + armoured;
  2 armoured; 2 armoured). Today nothing in the room can raise it, because
  nobody in it is a person (its `//` says so). A completed call there
  walks row 1 in by the street door. Scenario
  `step4-tier-town-throne-room` covers the watch following you in.
- **The rules already cover the court** (`content/rules/expectations.json`):
  a hero's `hit`, `grab`, `throw` of any `good` person is odd, weight 2,
  to good witnesses; a hero's `take` is odd, weight 1, to good witnesses.
  So once the king is a `good` person, hitting him is odd with **no new
  rule rows**; twice in view (2 + 2 ≥ `npcRageAt` 3) is rage. The first
  odd deed is always mood 2 (D-044).
- **Who calls:** `src/sim/systems/npc-call.ts:69-93`: a `good` person in
  mood 2 (after `npcPleadTime`) or 3 (when no offender is in sight) walks
  to the **nearest working bell of their side in their room**; with none,
  they don't call (line 92); a walk that makes no headway is given up
  (line 101). So **the king, who cannot walk, will try for the gong and
  give up**: confirm this does nothing visible and wrong (a stuck
  pleading pose is fine).
- **Who whistles:** `alert-whistle` only for a guard answering a call or
  a raging guard **while his home area's alert is already above 0**. So
  the first raise in the throne room must be a bell (the gong), rung by
  the advisor or the champion.
- **Reach:** `npcInteractReach` 20 px, `npcKeeperReach` 40 px
  (`content/tuning.json`). `MAX_NPCS_PER_ROOM` is 8 per placements file.
- **Speed of the headless simulation:** the throne room as placed today,
  one idle hero, 25 entities: **36,000 ticks in 2.3 s, about 15,500
  ticks/s** (`step()` in a loop, `node` on this container; loading content
  first took far longer than the stepping). Three hours is 648,000 ticks,
  so **about 42 s** per three-hour run before the court is added. Measure
  again with the court in.
- **Scenarios in this room that placements can move:**
  `step6-king-mid-speech`, `step6-king-through-the-window` (a grappler
  jump-throws the king west through the window; pinned to
  `throne-crate-2` standing where he lands), `step6-king-thrown-still-talking`,
  `step6-walk-out-during-speech`, `step4-tier-town-throne-room`,
  `step3-behind-the-throne`, `step9-boost-lifts-the-throne` and its
  control, `step13-stone-throne-near-miss`. Re-trace with
  `node scripts/trace.ts <id>`.

## Decided (the lead's `DRAFT:` choices; `docs/decisions-log.md` 2026-12-02 has them)

**Push 1, the court** (doc 03's cast is EXAMPLE; these are the three
cheapest that make three distractions in 30 s):

- **The king is a person:** new `content/npcs/king.json`, role `king`,
  side `good`, moods `1` routine, `2` plead, `3` plead (he never
  charges: he is talking). Barks at most three words (D-057), earnest,
  `DRAFT:`. His placement gets `"npc": "king"` and a routine of one
  wait. **His speech is untouched**: same body, same `c.audience`, same
  ribbon; he keeps talking in every mood.
- **The champion:** an `armoured-guard` (existing body and kind) placed
  in the throne room, standing guard by the dais where a hero who hits
  or lifts the king from the east is in front of him. Being role `guard`,
  he is also a responder and, once the alert is up, whistles. Players
  "want to fight him": he is the existing armoured guard, slower and
  tougher.
- **The advisor:** a new kind of person, `content/npcs/advisor.json`
  (role `advisor`, side `good`, moods routine / plead / charge, barks
  `DRAFT:`) on a new body `content/characters/advisor.json` (copy the
  shopkeeper's box and tuning; its own colour). A routine that turns
  away now and then (like the shopkeeper's glance, so stealing behind
  his back is a timing game). Beside him a thing `advisor-pills`
  (`look: "goods"`, `deed: "take"`, `keeper: "advisor"`, `once: true`):
  **taking them in his sight is the nonviolent interruption**; unseen,
  nothing happens (doc 03: "if a valuable object is stolen unnoticed,
  the consequences may only emerge later"). The pills do nothing else
  yet.
- **The gong:** a bell thing `throne-gong` (`look: "bell"`,
  `once: true`, `deed: "break"`, side `good`) that the advisor reaches
  on foot, more than `npcInteractReach` from the pills, and not between
  the spawns and the street door.
- **Ids are permanent** (`king`, `champion`, `advisor`,
  `advisor-pills`, `throne-gong`); positions, colours and routines are
  `DRAFT:`. Keep everyone clear of the four spawn tiles, the street
  door's three tiles (`clearOf`), the false wall and the window's throw
  path.

**Push 2, the three-hour ending:**

- **The count:** a new system (say `audience-listen`) keeps
  `c.listen = { ticks, ... }` on the speaker. It is a **separate field
  from `c.audience`**, which stays `audience-speech`'s alone. Each tick
  it adds one when **the speaker is in his home room** (the room his
  placement puts him in) **and at least one player's body is in that
  room**; otherwise it is 0. **Any `mood-changed` event of a person in
  that room sets it to 0** (doc: "disturbing the court, anything that
  changes its mood"). Nothing else: no standing still required, no
  countdown, bar or hint on screen. One of two players wandering off
  while the other listens does not reset it. A server restart starts a
  new world, so it starts again; that is fine (`DRAFT:`).
- **The length is data:** `"listenFor": 10800` (seconds) in
  `content/audience/royal-audience.json`, checked like the other fields.
- **The credits are data:** `"credits": [...]` lines in the same file,
  each fitting the ribbon like any line (`wrapSpeech`). The first few
  are the king turning, in his own voice and with no cut, to thanking
  those who made it ("And so, before the seals, I must thank…");
  then names and roles as **placeholders** the owner will fill
  (`DRAFT:` — do not invent real people's names; e.g. "Made by: the
  one who dreamed it", "Played first by: a brother-in-law"); then
  "The End.". The ribbon shows them at the speech's pace in place of
  the speech while the credits run; beneath, `c.audience.ticks` keeps
  counting, so when the credits end he resumes wherever his count has
  got to (no repeated line, no restart).
- **On the page:** while the credits run, players in that room also
  see a roll: the credits lines scrolling slowly up the middle of the
  view, legible on a phone at 844×390. `DRAFT:` look. It takes no input
  and holds nobody (no gate: players can walk out mid-credits, and the
  roll is only drawn in his room).
- **After:** an event when the credits start and when they end;
  `c.listen.ticks` starts again from 0 (another three hours for another
  roll). `DRAFT:`.

## Open (yours; write down what you chose, in the step file's Handoff notes)

- Exact positions, routine timings and colours: whatever reads best in a
  look at 844×390 and keeps every scenario above passing (or re-pinned,
  with the reason in the commit).
- Whether the speaker's `c.listen` also needs the speaker himself to be
  undisturbed (held, flying) beyond the mood rule: any hit on him already
  changes moods in view; if a throw **out of sight of everyone** leaves
  the count running, log it and leave it.

## Traps

- **The bark bubble and the speech ribbon are both over the king's
  head.** Check by look that a bark does not hide the ribbon unreadably
  (or the reverse); move one if it does (`src/client/draw/npcs.ts`,
  `src/client/draw/audience.ts`).
- **Placing people moves pinned scenarios.** Especially
  `step6-king-through-the-window` (the champion must not stand in the
  jump-throw's path, nor be hit by the flying king) and
  `step4-tier-town-throne-room`. Re-pin only with the reason; never
  loosen an assertion to pass.
- **A person can't set `vx`/`vy`/`facing`**; routines turn with a stick
  touch, and the king has no `move` verb, so a `face` step in his
  routine does nothing. Leave him a plain wait.
- **"Never add a second raise"** of the alert (`src/sim/npc/alert.ts`,
  INTENT, D-063). The gong goes through the existing bell path; nothing
  in this slice raises the alert any other way.
- **The listening check is long.** Measured ~42 s per three-hour run
  before the court: if a check adds more than about 90 s to
  `npm run check`, run the long controls with `listenFor` overridden in
  the check's own copy of the content and say so in its `proves`. One
  run at the real length is required.
- `docs/decisions-log.md` carries git's skip-worktree flag in fresh
  clones: `git update-index --no-skip-worktree docs/decisions-log.md`
  before committing an edit to it.

## Out of scope (you will notice these; leave them)

- The caged beast / dragon, the pills doing anything, the crown, a
  bad person in the throne room (Step 24 waits on this slice for that;
  leave room under the 8-person cap), the speech's wording (the owner's
  taste), the king's body or weight, the window's `breakSpeed`, the
  throne's position, the dispatch table's rows.
- Making the king walk, flee or fight.

## Verified when (`docs/verifying-and-finishing.md`)

- **Push 1:** scenarios `step6-court-*.json` (gate tag as slice A's):
  (a) a hero takes the pills in the advisor's sight: the advisor goes to
  mood 2, rings the gong, the throne room's alert is 1, a guard walks in
  by the street door, and the hero can still walk out (play continues);
  **control:** the same take while he faces away changes no mood;
  (b) a hero hits the king in the champion's sight twice: the champion
  reaches mood 3 and the king mood 2 or 3, and the king's speech line
  still advances. Each control watched to fail. `npm run build`,
  `npm run check`, `npm run gates` green; a look at 844×390 of the
  throne room at the first frame (three people visible, ribbon legible)
  and after the gong.
- **Push 2:** `scripts/checks/step6-three-hours.ts`: one hero in the
  throne room, idle: credits start at `listenFor` (± one tick) and not
  at 10 minutes; **control:** the same with one disturbance at 1 h 30
  (a mood change in the room): no credits by 3 h; and a player leaving
  the room resets it. Plus a look at the credits roll at 844×390 (a
  local check with `listenFor` lowered, never pushed).
- Both pushes: live (`npm run check:deployed` exits 0), and
  `/debug/errors` read before each code push.

## Done

Both pushes on `main` and live; `docs/mechanisms/royal-audience.md`
updated (the court, the count, the credits; "Not built yet" rewritten),
and its line in `docs/mechanisms/README.md`; `docs/vision-gaps.md` row 13
status refreshed; the step file's Handoff notes say what you chose for
the open items and what the owner should look at (the court's barks,
the credits' placeholders). SOP phase 6 rows as they apply.

## Where your questions go

Blocking: to the lead above, by message, and into
`docs/questions-inbox.md`. Everything else: `docs/for-the-lead.md`
(flags), `docs/questions-inbox.md` (questions for the owner, non-blocking,
phrased as what they would see). Final message: done or blocked, the
commits, nothing more.
