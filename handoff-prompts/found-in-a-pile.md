# Your own hero found in a pile on an upright phone, and level 4 shot with its trike manned

**Brief.** Written 2026-12-02 by orchestrator
`session_017WiGzFK6Zg9aJY9eVefuFW` for one builder. Step 4
(`docs/plan/step-4.md`, "The alarm read on a phone: builder notes" and
the review line under it). Start-up read: `docs/roles/builder-card.md`.
Mechanism, read before touching: `docs/mechanisms/rendering-actors.md`
(the player's mark). Another builder is running `camp-cage-twin.md`
(`scripts/e2e/rescue.ts`, `src/sim/verbs/attack.ts`, step-13 and step-4
scenarios): not your files. Stop at about 280k tokens, at a clean point,
and say what is left.

**Landed so far** (builder `session_017WiGzGFt7fZqy4mhWnyPqy`, live at f870496, 2026-12-02): item 1 at e8fc69d (the lift, rim and tail) and f870496 (a lifted mark stops below the plate and bars; a red the full e2e found); item 2 at 14a0e01 (`placeForCheck`, rows FRMC/FRMD, `level4-trike-*` shots). Item 3 not shot (reading and fix in the notes); item 4 not attempted. Notes: `docs/plan/step-4.md`, "Found in a pile: builder notes".

## The task, and what it moves

It moves no row of the measure table. It is for the owner's confirmed
rule for phones (legible pixels) and "the owner should never be the one
who finds an omission". Each item its own small push, in this order:

1. **The page's own mark stands clear of a pile.**
2. **Level 4 is shot with the trike whole and its driver on it**, by a
   test-only start position.
3. **The legend's picture with the alarm's bars up**: look, and fix only
   if it is covered or covers.
4. If budget remains: **a report made in the undercroft**, by the recipe
   in the step file's "Alert starts at a level: builder notes".

## What was measured (2026-12-02, at 2fc224f, by a read-only subagent; re-check a line before you lean on it)

**The mark today.** A sprite look: `content/looks/people.json:12`,
`"player-mark": {"src": [30, 12, 8, 8]}`, an 8x8 white cell with an ink
edge, tinted per player from `content/net.json:18` `playerColors` (8
colours) by join slot (`src/client/draw/entities.ts:87`). Placement
(`entities.ts:247-255`): `top = min(h.top, top of a body carried
overhead) + 3`, `y = top - mark.h - 4 - bob`, where `h.top` is the first
opaque row of the sprite frame as drawn (`entities.ts:161-163`,
`sprites.ts:488`). So a hero lying flat (`'down'`: `sprites.ts:221-224`,
`:238`, `:252`) puts his mark low. The page's own mark differs from the
others' only in when it is drawn: `drawMyMark` (`entities.ts:282-295`),
called at `src/client/render.ts:151`, after the impact pass. Its record:
`drawn.entities[mine].mark = {x,y,w,h}`, plus `px` when
`window.irreverents.probeMark` is set (`entities.ts:289-294`).

**What the last builder saw** (`docs/plan/step-4.md`, push 2): at
390x664 in the level-4 pile "the mark is drawn, on top, and nothing
covers it; but the hero is lying flat under the armoured guard, so the
mark sits low over the guard's helmet, and its dull orange-brown reads
as part of the gold and tan pile." At 844x390 it sits clearly over him.

**Why the fact passed.** `escalation-mine-marked-*`
(`scripts/e2e/escalation.ts:117-142`, facts at `:281`, `:292`) checks
only that the finished canvas equals the mark's pixels in its box:
nothing drawn over it. It does not check that the mark stands clear of
other bodies.

**No helper says which bodies overlap a body on screen.** Nearest:
`drawnOffset(id)` and `drawnTop(id)` (`entities.ts:304-312`), and each
body's `heads` entry (`entities.ts:135`: `x, y, w, top`).

**Outlined, lifted marks that exist.** The Use hint
(`src/client/draw/use-hint.ts:3-4,13-26`): a chevron in `#fff1a0` with a
1 px `#1b1b2f` rim, drawn as wider rows in ink first, at
`min(at.y - 9, meTop - 20)`. The door hint
(`src/client/draw/door-hint.ts:30-46`; `:33` "20 px clears an 8 px
player-mark"). Level signs lift a sign that would overlap one already
placed (`src/client/draw/levels.ts:125`).

**Level 4's shot.** `LEVELS` in `escalation.ts:35-51`: level 4 is
`step4-tier-level4-elite-row` at tick 4440, code `FRKW`. `saveLevels`
(`:57-87`) simulates the scenario, clones `rec.history[tick]` and saves
it; `escalationFacts` starts `dist/server.cjs` on that store with
`env: { ...process.env, PORT, RAILWAY_VOLUME_MOUNT_PATH, RAILWAY_VOLUME_NAME }`
(`:207`); a page joins `/?room=game-<code>` (`:220`) and `intoStreet`
holds the stick right until it draws the street (`:145-162`). The last
builder's reading: the level is reached at 4101, the trike and driver
arrive at 4433 and ram at 4438, and the live world climbs to 5 within
seconds, before a walking page sees level 4 with the trike manned.

**How a joining hero is placed.** A fresh page is placed by the server:
`spawnPlayer(gw.world, content, { player, room: content.game.startRoom,
spawn: p.slot })` (`src/server/game.ts:352`); `spawnPlayer`
(`src/sim/world.ts:43-70`) takes a room and a spawn index, no x. A page
that is not fresh is adopted wholesale (`game.ts:270-310`, its `INTENT`
at `:278-285`). Saves never hold player bodies
(`src/server/saves.ts:244-247`, `INTENT`). The client reads only
`?room=` and `?tune` (`src/client/main.ts:95-97`). A test-only gate
exists: `GameOptions.checkHooks` (`game.ts:73-80`), set only when
`IRREVERENTS_CHECK_HOOKS === '1'` (`src/server/main.ts:174-175`), set
only by `scripts/e2e.ts:69`. `escalation.ts:207` does not set it itself
(whether it inherits it was not verified).

## Decided (`DRAFT:` where marked; log each in `docs/decisions-log.md` after `git update-index --no-skip-worktree docs/decisions-log.md`)

- **Item 1, the page's own mark only** (others' marks stay as they are):
  - `DRAFT:` **It lifts clear of whoever is on top of him.** Its top is
    taken from the highest drawn top among his own and every body whose
    drawn picture overlaps his across (a few px of margin), then the
    usual gap. Alone, it sits exactly where it sits today.
  - `DRAFT:` **It carries a 1 px ink rim** (`#1b1b2f`, the Use hint's
    way) so the tint reads against gold and tan. If the look already has
    an ink edge that the multiply tint dulls, draw the rim after the
    tint, not through it.
  - `DRAFT:` **When it has been lifted** (it is no longer just over his
    own head), **a short rimmed tail, 1 px wide in his colour, runs from
    the mark down to his drawn top**, so the eye is led to the body
    under the pile. No tail when not lifted.
  - It must still clear the Use and door hints (they sit at
    `meTop - 20`: lift them with it, or show they still clear, by a
    look).
  - The record gains, additively, `mark.lifted` (px) and nothing is
    renamed.
  - **The fact that would have caught this:** at level 4 at 390x664 and
    844x390, the mark's box overlaps no other body's drawn picture box
    (and stays uncovered, as today). Watched to fail on the commit
    before yours.
  - **Then look.** Re-take `level4-*` and `level5-*` at both sizes and
    describe each in the notes before judging: can you point at your
    hero in under a second? If the answer at 390x664 is still no, say so
    plainly and say what you would try next; do not paper over it.
- **Item 2, a test-only start position.** Additive and unreachable by a
  real player: only under `opts.checkHooks`, right after the
  `spawnPlayer` at `game.ts:352`, a fresh joiner is moved to a room and
  x that the saved world carries in one optional field written only by
  `escalation.ts` (suggested `checkSpawn: {room, x}`), marked `INTENT:`
  ("never reachable by a real player", as `HEARTS_LOW_PREFIX` at
  `game.ts:85` is). `escalation.ts`'s server gets
  `IRREVERENTS_CHECK_HOOKS: '1'`. The saves' rule stands: no player body
  is saved. Then level 4's row saves a tick with the level reached and
  the trike row queued or just arrived, the page starts in the street,
  and the shot is taken when it draws level 4 with a `guard-trike` whole
  in the picture and its driver on it, at both sizes. A scenario or
  check that the field does nothing without the hook.
- **Item 3:** `drawLegendPicture` keeps clear of the plate alone; with
  the bars up its banner now sits lower. Take one shot of a legend
  banner with the bars up at each size; fix only what the shot shows.

## Open (yours; write down what you chose)

- The margin, the gap and the tail's exact shape; whether the lift
  eases over a few frames or snaps (pick what does not flicker when
  bodies shuffle: a mark that jumps every frame is worse than a low
  one).
- Which tick level 4's row is saved at.

## Traps

- Hidden heroes: the faint own mark (`HIDDEN_MARK_ALPHA`) must not
  become a beacon to the player about where guards "see" him, and other
  pages still draw nothing for a hidden hero (`entities.ts:132`).
- The mark is drawn after the shake so it stands still (`DRAFT:` of
  176f2e0); keep that.
- `drawn.banner` and `drawn.alert.strip` are read by every escalation
  row: do not change their shape.
- Game codes: an `L` or digits silently make an empty game (step-4
  notes).
- One code push at a time; read `/debug/errors` and `/healthz`'s
  `players` first; never push while `players` is above 0; if a code
  commit landed on `main` in the last 3 minutes, rebase once, re-check,
  push.

## Yours and not yours

**Yours:** the mark's lines in `src/client/draw/entities.ts` and its
call in `src/client/render.ts`; if the hints must lift,
`src/client/draw/use-hint.ts` and `door-hint.ts`; the gated lines in
`src/server/game.ts`; `scripts/e2e/escalation.ts`;
`docs/plan/step-4-shots/escalation/`; new `scenarios/step4-*.json`;
`docs/mechanisms/rendering-actors.md`; the notes. **Not yours:**
`src/client/draw/banner.ts`, `alert.ts`, `hud.ts`, every sheet and look
(the mark's art stays), `content/net.json`, `src/server/saves.ts`,
`src/sim/**`, `scripts/e2e/rescue.ts`, `content/dispatch/**`.

## Done

`npm run build`, `npm run check`, `npm run gates` (6 of 6) and
`npm run e2e` green at your last commit (name any red; the known comers
and goers are `struck-own`, `door-go-in` with `door-use`, `beaten-gone`,
`outpost-break`), pushed to `main`, live. Report by `send_message` to the
session on the Orchestrator line of `docs/questions-for-the-owner.md`:
what landed by commit, what each shot shows, what is weakest, what is
left.

## Notes file

`docs/plan/step-4.md`, a new section "Found in a pile: builder notes":
flags, doubts, skipped checks, each watched failure. Never only in a
message.
