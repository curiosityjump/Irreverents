# The alarm read on a phone: the ending banner off the bars, the hero found in a pile, level 4 shown with its trike

**Brief.** Written 2026-12-01 by orchestrator
`session_017WiGzGgiMLCwNj9zptZqBz` for one builder. Step 4
(`docs/plan/step-4.md`, "Third blind look" and "Alert starts at a level:
builder notes"); `docs/vision-gaps.md` rows 9 and 7. Start-up read:
`docs/roles/builder-card.md`. Mechanism, read before touching:
`docs/mechanisms/npc-response.md`, "The town's tiers".

## The task, and what it moves

A blind look at the escalation's shots at 5f477bf found three things a
player on a phone cannot read. Fix them, in this order, each its own
small push. It moves no row of the measure table; it is for the owner's
confirmed rule for phones (legible pixels, `CLAUDE.md`) and his rule
that he never be the one to find what is missing.

1. **The ending's banner must not cover the alarm's bars.**
2. **The player's own hero is findable in a pile**, at both phone sizes.
3. **Level 4 is shot with the trike whole and its driver on it.**
4. **The trike's driver stops striking his own trike** (if it is what it
   looks like).
5. If budget remains: **a report made in the undercroft**, by the
   recipe in the builder notes.

## What was measured (2026-12-01, at 5f477bf; re-check a line before you lean on it)

**1. The banner.** The bars' strip is drawn by `src/client/draw/alert.ts`
(the plate, sign and pips: lines 30-90; the last bar blinks before the
strip goes: `:262`). Banners are placed by `drawBanners`
(`src/client/draw/banner.ts:57-77`): centred at the top, and given a
`clearOf` rectangle they go beside it if there is room
(`beside + w <= viewW * (1 - RIGHT_KEEP)`, `:76`) or else below it
(`:77`). The look, from the stills: at 390x664 "The watch gives up the
search" sits exactly where the strip is, hiding all of it; at 844x390
it starts where the strip ends and only 4 of the 5 slots show (the calm
shot at 750x340 shows 5, the banner touching the strip's end). The fact
`escalation-ending-390x664` passes all the same: it reads the blink from
the page's drawn record (13 reads), not from what is visible. Which
rectangle `clearOf` is given today, and whether the strip is in it, was
not measured: start there.

**2. The pile.** In `level4-390x664.png` the hero's marker (the
orange-red triangle over his head) cannot be found: he is under
starburst hit effects, with lock-on brackets above the bodies. In
`level4-844x390.png` the marker shows but he is merged with a second
helmeted body. At level 5 and in the calm shots he is found at once.
Draw order today (`src/client/render.ts:128-136`): `drawEntities`, then
the cages, signalers, away marks, powers, weapons, ranged arcs and
`drawBeaten`; the impact pass comes after. The earlier try
(`docs/plan/step-4-patches/heroes-over-crowd.patch`, never pushed)
changed the order of bodies and found the hero was already drawn last
of the bodies (29 of 29 overlaps): the trouble is what is drawn over
all bodies, not their order.

**3. Level 4.** `level4-*.png` are from push 1 (e940b12): the trike is a
red, gold and blue fragment at the left edge, no driver. Three tries to
re-take it failed (builder notes, "Level 4: NOT re-taken"): the live
world runs on for the seconds a page takes to walk in, the trike drives
into the hero at the west door and loses its driver. The notes name two
ways that do not depend on those seconds: a page that joins already in
the street (a spawn near the middle), or the courtyard world of
`step4-tier-courtyard-level4-trike` at about tick 1250, where the trike
is driven into the hero mid-room, with a page joining in the courtyard.
The shots come from `scripts/e2e/escalation.ts` (`LEVELS`,
`escalationFacts`; alone: `node scripts/e2e/escalation.ts [out-dir]`).
A save's name must be a game code (`src/net/game-code.ts`): `FRL0` and
`FRLA` are not, and a page then joins an empty game.

**4. The driver.** In `step4-tier-courtyard-level4-trike` the driver
`courtyard:help0:0` lands `hit` on his own ride
`courtyard:help0:0:ride` eight times between ticks 1086 and 1462 while
seated and swinging at the hero. Whether the street's driver does the
same was not checked.

**Where things stand.** At 5f477bf: build, check and gates 6 of 6 green,
e2e 189 ok, 0 red (the orchestrator's run, alone on its machine). The
reds that come and go, not yours: `beaten-gone`, `outpost-break`,
`struck-own` (the last only when something else runs on the machine).

## Decided

- **The bars are never under a banner, at any size.** The banner goes
  where the bars and the party plate are not; where is yours (the
  `clearOf` rule already exists: prefer making it cover the strip to a
  new rule). `DRAFT:`. The words stay as they are.
- **The ending's facts check what is visible, not only what was
  drawn:** the banner's rectangle and the strip's do not overlap, at
  844x390 and 390x664, and the same for the calm and level banners.
  Watch it fail on today's upright layout before you fix it: that is
  the control the ending facts never had.
- **The player's own marker is the last thing drawn over the bodies and
  their effects**, and readable at 390x664 (`DRAFT:`; if the marker
  alone does not do it in the level-4 pile, say what you saw and stop:
  do not invent an outline or a new mark without telling the
  orchestrator). Other players' markers stay as they are.
- **A seated driver does not strike his own ride** (`DRAFT:` the
  orchestrator's reading of D-017 and D-020: a machine is rammed and
  worn by what it hits, not by its rider's sword). Fix it only if it is
  a real hit on the ride; if it is a harmless record, write that down
  and leave it.
- Never skip, loosen or delete a fact to get green.

## Open

Nothing for the owner.

## Traps

- **A drawn record is not a visible thing.** `escalation-ending-*`
  passed with the strip wholly hidden. Any new fact here compares
  rectangles on the page.
- **The banner's place is shared** by every banner in the game ("joins!",
  level signs, dispatch). Moving it for the alarm must not put it over
  the party plate, the top-right buttons or the touch controls: shoot
  the recruit's `hidden-freed` at both sizes again and look.
- **The impact pass shakes the finished picture** (`render.ts`, the
  `DRAFT:` near line 138): a marker drawn after it would stand still
  while the world shakes. Decide deliberately and say which.
- **Shots depend on the live world's next seconds**: use one of the two
  recipes above; do not add waits.
- Strangeness is usually intent: `docs/deliberate-designs.md` first.

## Yours and not yours

Yours: `src/client/draw/banner.ts`, `src/client/draw/alert.ts`, the
marker's lines in `src/client/draw/entities.ts` and `src/client/render.ts`,
`scripts/e2e/escalation.ts`, `docs/plan/step-4-shots/escalation/`,
`scenarios/step4-*.json` (new files), and for item 4 the smallest fix in
the attack verb or `src/sim/systems/` that the proven fault needs (say
which file in your notes first). Not yours: `content/dispatch/**`,
`content/tuning.json`, the HUD plate (`src/client/draw/hud.ts`), every
sheet and look, `alert-dispatch.ts`, `alert-respond.ts`.

## How it is verified

`npm run build`, `npm run check`, `npm run gates`, the full
`npm run e2e` once per code push with nothing else running on the
machine, `node scripts/e2e/escalation.ts` for the shots, each looked at
by you at both sizes. Each new fact has a control you watched fail.

## Done

Pushes 1 to 3 on `main`, each green and live (read `/debug/errors` and
`/healthz`'s `players` before a code push; push nothing while anyone
plays; if `npm run check:deployed` returns FAILED at once, poll
`/healthz`'s `commit`). Notes, doubts and skipped checks under "The
alarm read on a phone: builder notes" at the end of
`docs/plan/step-4.md`. One documents commit per push, never two pushes
within a minute (two close documents pushes restart the live game).
Your budget is 280k tokens: stop there with a "Landed so far" block in
this file.

## Where questions and reports go

By `send_message` to the session on the Orchestrator line of
`docs/questions-for-the-owner.md`. Never stall on the owner: decide from
his words, mark `DRAFT:`, log it in `docs/decisions-log.md`, carry on.

## Landed so far

- **Push 1** (85fab9c, live): a banner keeps clear of the plate and the alarm's bars together; every escalation row checks the two boxes never overlap.
- **Push 2** (176f2e0, live): the page's own mark is drawn last, after the impact pass; facts `escalation-mine-marked-*`. At 390x664 in the level-4 pile the mark alone does not make the hero findable (he lies flat under a guard): the orchestrator's call.
- **Push 3: not landed** (two more tries failed; recipe and reading in `docs/plan/step-4.md`, builder notes). **Item 4:** cause found, the fix named, not built. **Push 5:** not attempted. Stopped at the budget.
