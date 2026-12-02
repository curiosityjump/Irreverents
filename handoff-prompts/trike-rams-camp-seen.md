# The guards' trike really rams you, and the camp's rescue is seen: your hero during the hold, the "joins!" face off the party's hearts

**Brief.** Written 2026-12-02 by orchestrator
`session_017WiGzFK6Zg9aJY9eVefuFW` for one builder. Step 4
(`docs/plan/step-4.md`) for item 1; Step 13 (`docs/plan/step-13.md`,
"Briefs", the look's findings, and "Camp cage twin: builder notes") for
items 2 and 3. Start-up read: `docs/roles/builder-card.md`. Mechanisms,
read before touching: `docs/mechanisms/machines.md` (lines 86-130, the
ram), `docs/mechanisms/recruits.md`. Another builder is running
`found-in-a-pile.md` (the player's mark in `src/client/draw/entities.ts`,
`src/server/game.ts`, `scripts/e2e/escalation.ts`, the level-4 street
shot): not your files. Stop at about 280k tokens, at a clean point, and
say what is left.

## The task, and what it moves

It moves no row of the measure table. Item 1 is for the owner's standard,
"the 'OHHHHH' of spectacular physical impact" and "Impact over numbers"
(D-020), and `docs/vision-gaps.md` rows 6 and 9: at alarm level 4 a guard
arrives on a trike, and today it never hits the hero. Items 2 and 3 are
for his rule for phones (legible pixels). Each item its own small push,
in this order:

1. **The guard's trike, driven at the hero, rams him.**
2. **Your own hero is seen while he holds Use at a shut cage.**
3. **The "joins!" face covers no face and no heart on the party plate.**

## What was measured (2026-12-02, at b8390a3, by a read-only subagent that ran nothing; re-check a line before you lean on it)

**Item 1.** A machine with a seated driver and no player is driven by
`src/sim/systems/machine-driven.ts` (order 605): it aims at the nearest
hero the driver can see (lines 62-71), steers ±1 toward him (line 79),
and lets go of the stick within `ARRIVED = 8` px, middle to middle
(lines 9, 74-77). Top speed for a person is `speed.driver`
(`src/sim/verbs/drive.ts:34`). The ram is `src/sim/systems/machine-ram.ts`
(order 525): the machine free, `|vx| >= ramSpeedOf` (line 43;
`src/sim/machines.ts:94-96`: `driverRamSpeed` for a person's machine),
boxes overlapping (line 68); spared (lines 62-66): itself, other rooms,
bodies already met this pass, held bodies, its carrier, flattened
bodies, bodies in a held beat (`b.c.beat`), its own seated driver. On
contact `ram()` (`machines.ts:140-171`, a shove by weight), `ramLift`
only at full `ramSpeed` or more (lines 76-82), then the event
`machine-crash {target}` (line 83). `content/machines/guard-trike.json`:
`speed.driver` 70, `driverRamSpeed` 50, `ramSpeed` 160, `ramLift` 220,
`crashes` 12, `throwRider` 11000. Weights: trike 180
(`content/tuning.json:422-426`), box 32x24; the skirmisher 12x18.

**What happens in the courtyard today** (`docs/plan/step-13.md:207`, the
last builder's trace of `scenarios/step4-tier-courtyard-level4-trike.json`):
"from 930 he drives west from x 309 to 155, stopping against the hero
(x 162) by 1070, and swings from the seat (a hit on the hero at 1182,
which flings the hero into the trike at 1189; the trike knocked away,
the seat empty at 1199). No `machine-crash` on the hero anywhere in the
run". **Why is not known.** By the numbers the boxes overlap about 22 px
before the 8 px stop and 309 to 155 in about 140 ticks is about 66 px/s,
above 50, so neither the stop nor the threshold explains it on paper.
Guesses, unmeasured: the hero in a held beat from the blows around him
(spared, line 65); the trike meeting `street-guard` first and dropping
below the limit (line 85). In the street
(`scenarios/step4-tier-level4-elite-row.json`) the row's trike "arrives
at 4433 and rams `street-guard` at 4438" (`docs/plan/step-4.md:979`): a
guard, not the hero.

**A hero's ram is the same code** with `ramSpeed` 160 and `speed.rider`
(`machines.ts:95`, `drive.ts:34`).

**Item 2.** `src/client/draw/recruits.ts:64`:
`if ((layer === 'behind') !== state.open) continue;` so a shut cage is
drawn in the front pass only because it is shut; nothing looks for
bodies standing in it. In that pass the captive (lines 72-82), then the
cage look (lines 83-87, 32x28), then the gauge (lines 88-99). Order in
`src/client/render.ts`: 127 recruits behind, 128 bodies, 130 recruits
front, 145 the Use hint, 148 recruit calls, 151 the page's own mark.
The `INTENT` at `recruits.ts:57-59` says an open cage never draws over a
living body and a shut cage keeps its bars over its captive;
`docs/mechanisms/recruits.md:86-95` says the same. Nothing accepts
hiding the hero; `docs/deliberate-designs.md` has no line with "cage".
The look (`rescue-gauge-*`, both sizes): the hero cannot be seen; his
mark and the chevron point at a cage.

**Item 3.** `drawRecruitFlash` (`recruits.ts:184-211`), called at
`render.ts:171` after the HUD (161) and the banners (168): a solid
`#0f0f1c` square the plate's height less 4 (27 px on a 31 px plate) with
a 1 px gold and ink edge, at the plate's right end inside it (lines
191-193, 202-203), for `FLASH_FRAMES = 120` (line 177). Its comment
(lines 179-183) says "over its right end ... inside the plate, which the
banners keep clear of": covering the plate's end was the written design,
a `DRAFT:`. The plate (`src/client/draw/hud.ts:263-350`): a 3-heart
friend's column is 17 px, so the square hides the last friend's face and
hearts and about 10 px of the one before (the look read "2 hearts of
3"). The banner's text is built at `recruits.ts:171`; banners are placed
by `src/client/draw/banner.ts`, clear of the plate and the alarm's bars
together since 85fab9c (`drawn.banner.{x,y,w,h}`).

**Read by the subagent as guesses, for your notes only:** the purple
hooded figure over the hero in `rescue-freed-*` is the "unseen" mark
(`src/client/draw/sight.ts:88-103`; freeing is a deed nobody witnessed);
the purple and white puff in `rescue-gauge-390x664` is a beaten
fighter's poof (`src/client/draw/beaten.ts`).

## Decided (`DRAFT:` where marked; log each in `docs/decisions-log.md` after `git update-index --no-skip-worktree docs/decisions-log.md`)

- **Item 1 is a finding first.** Trace the trike's `vx`, the hero's
  `c.beat` and the pass's met list over ticks 1000-1070 of the courtyard
  scenario and write down, in your notes, which line stops the ram.
  Then the smallest change that makes **a guard's trike arriving at
  speed hit the hero it is driven at**: he is shoved by its weight and a
  `machine-crash` names him. `DRAFT:` and how to undo it in one line.
  - Do not remove a sparing rule to get there (each of lines 62-66 was
    put there for a reason this brief has not measured); if the stopper
    is one of them, narrow it for this case or flag it to me before
    changing it.
  - No `ramLift` for a guard's ram unless it already follows from the
    numbers: tuning (`speed.driver`, `driverRamSpeed`) is yours to move,
    `DRAFT:`, if the trace says the trike is simply too slow to matter;
    say the before and after.
  - **A way out stays.** Getting rammed opens play: the hero must be
    able to act after it (the six `step4-tier-away-at-five-*` and
    `at-the-most-*` scenarios stay green, or say exactly which moved and
    why).
  - Signal: a new `scenarios/step4-*.json` in which the courtyard's
    level-4 driver rams the hero (`machine-crash` with the hero as
    target), with its control (today's behaviour, watched to fail), and
    `step4-tier-courtyard-level4-trike` re-pinned to what the run now
    does. The street's row and all `step20-*` stay green.
- **Item 2.** `DRAFT:` **a shut cage and its captive are drawn in the
  behind pass too**, so every living body standing at a cage is in front
  of its bars, and the captive is still behind them. The `INTENT` at
  `recruits.ts:57-59` is kept and extended in the same words (bars over
  the captive, never over a living body). If a shot shows the hero and
  the captive as one unreadable lump, nudge nothing: say so and stop
  there. A fact in `scripts/e2e/rescue.ts`: during the hold the shut
  cage's record says `layer === 'behind'` and the hero's box overlaps
  its tiles; watched to fail on the commit before. Re-take
  `rescue-gauge-*` at both sizes and describe them.
- **Item 3.** `DRAFT:` **the flashed face rides at the left end of the
  "joins!" banner** (the banner made wider by the face and a gap), not
  on the plate; same face, same blink, same 120 frames; no dark square
  over the plate. The banner already keeps clear of the plate and the
  bars. `drawn` keeps saying which face flashed (`flashFace`), and gains
  its box, additively. Facts in `rescue.ts` and
  `scripts/e2e/hidden-recruit.ts`: the face's box lies inside the
  banner's box and overlaps the plate's box nowhere; watched to fail on
  the commit before. Re-take `rescue-freed-*` and the `hidden-*` shot
  that shows the banner, and describe them.

## Open (yours; write down what you chose)

- How the face is passed to the banner (the banner's record carrying an
  optional picture is the data-first way; a second draw call placed from
  `drawn.banner` is the small way).
- The face's size in the banner, as long as it is a whole multiple of
  the art's pixels.

## Traps

- `machine-ram.ts` runs for the camp's ram wagon and every stolen
  machine too: all 25 `step20-*` scenarios are your control that a
  hero's ram did not change.
- Scenarios are tick-pinned: a change in order 525 or 605 moves other
  runs. Re-pin only what your change truly moved and list each in the
  notes with before and after.
- `scripts/scenario-trace.ts` regenerates the `index.gen` files: do not
  commit a change to them that you did not mean.
- `drawn.banner` and `drawn.alert.strip` are read by every escalation
  row: add, never rename.
- A size-limited clone hides large art under git's skip-worktree flag,
  and `npm run check`'s `art-images` then fails before any change of
  yours: for each flagged file under `assets/` that is absent,
  `git update-index --no-skip-worktree <f> && git checkout -- <f>`.
- One code push at a time; read `/debug/errors` and `/healthz`'s
  `players` first; never push while `players` is above 0; if a code
  commit landed on `main` in the last 3 minutes, rebase once, re-check,
  push.

## Yours and not yours

**Yours:** `src/sim/systems/machine-ram.ts`, `machine-driven.ts`,
`src/sim/machines.ts` (the smallest change), `content/machines/guard-trike.json`;
new `scenarios/step4-*.json` and the re-pin of
`step4-tier-courtyard-level4-trike.json`; `src/client/draw/recruits.ts`,
its lines in `src/client/render.ts`, `src/client/draw/banner.ts` (the
face only); `scripts/e2e/rescue.ts`, `scripts/e2e/hidden-recruit.ts`;
`docs/plan/step-13-shots/`; `docs/mechanisms/machines.md` and
`recruits.md`; the notes. **Not yours:** `src/client/draw/entities.ts`,
`hud.ts`, `alert.ts`, `sight.ts`; `src/server/**`;
`scripts/e2e/escalation.ts`; `content/dispatch/**`;
`scenarios/step4-tier-level4-elite-row.json` (the other builder shoots
from it; if your change moves its ticks, tell me before pushing).

## Done

`npm run build`, `npm run check`, `npm run gates` (6 of 6) and
`npm run e2e` green at your last commit (name any red; the known comers
and goers are `struck-own`, `door-go-in` with `door-use`, `beaten-gone`,
`outpost-break`, `row-both-sides` under load), pushed to `main`, live.
Report by `send_message` to the session on the Orchestrator line of
`docs/questions-for-the-owner.md`: what landed by commit, what each shot
shows, what is weakest, what is left.

## Notes file

`docs/plan/step-4.md`, a new section "The trike rams: builder notes"
for item 1; `docs/plan/step-13.md`, "Builder notes", a dated entry for
items 2 and 3. Flags, doubts, skipped checks, each watched failure.
Never only in a message.
