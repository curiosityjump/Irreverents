# Your own hero in front of the pile, and the recruit you free seen

**Brief.** Written 2026-12-02 by orchestrator
`session_017WiGzFK6Zg9aJY9eVefuFW` for one builder. Step 4
(`docs/plan/step-4.md`, "Found in a pile: builder notes") for items 1, 3
and 4; Step 13 (`docs/plan/step-13.md`, "Briefs" and the 2026-12-02
builder notes) for item 2. Start-up read: `docs/roles/builder-card.md`.
Mechanisms, read before touching: `docs/mechanisms/rendering-actors.md`,
`docs/mechanisms/recruits.md`. No other builder is running. Stop at
about 280k tokens, at a clean point, and say what is left.

## The task, and what it moves

It moves no row of the measure table. It is for the owner's confirmed
rule for phones (legible pixels) and "the owner should never be the one
who finds an omission": two blind looks on 2026-12-02 could not find the
player's hero's body in a pile, and never saw the recruit being freed.
Each item its own small push, in this order:

1. **The page's own hero is drawn in front of the other bodies.**
2. **The recruit you free is seen**: during the hold, and after
   "joins!".
3. **The legend's picture with the alarm's bars up** (the last
   builder's one-line fix, with a look).
4. **The "nobody saw that" mark does not sit on your own mark.**

## What was measured (2026-12-02, at f33e3c1; re-check a line before you lean on it)

**Item 1.** Bodies are drawn in the world's order, those `front(e)`
last: `src/client/draw/entities.ts:211-213`
(`for (const e of [...order.filter((e) => !front(e)), ...order.filter(front)])`);
a carried body is drawn right after its carrier (`:110`). The page's own
mark is drawn last of all and since e8fc69d and f870496 lifts above
whoever is on top of him, with a rim and a stem, stopping below the
plate and the bars (`drawMyMark`; the last builder's notes say how). A
blind look at the six shots in `docs/plan/step-4-shots/escalation/`
(the looker's words): `level4-844x390`: "about 5-10 seconds. Only the
marker led me there ... the hero's body is buried. I could only see the
marker." `level4-trike-*` (both sizes): "I could not find the hero's
body at all. The pole ends on a jumble of guards". `level4-390x664`:
about 3 seconds, the body visible; `level5-*`: 1 to 2 seconds. The last
builder's own words: "the pin says where, not what (next to try: draw
your own hero in front of a pile)".

**Item 2.** A cage and its captive are drawn before the bodies since
f2ccbda (`src/client/draw/recruits.ts`; `src/client/render.ts`, the
recruits pass before `drawEntities`). The captive is drawn in the
cage's middle (12x18 in a 32x28 cage); `scripts/e2e/rescue.ts` stands
the hero (18 wide) in the cage's middle to hold Use. The look at
`rescue-gauge-*` and `rescue-freed-*`: "The player's own character
stands in front of the bars and hides the inside, so I can't tell
anyone is behind them. I never see the prisoner, before or after the
rescue". After freeing, a fresh press of Use at the open cage swaps the
hero in on the spot for `OFFER_SECONDS`
(`src/sim/systems/recruit-free.ts:28-66`). Not measured: over which
tiles Use offers "free" (only the middle, or anywhere on the cage), and
how the freed, unswapped recruit is drawn once the cage is open.

**Item 3.** The last builder, read not seen
(`docs/plan/step-4.md`, "Found in a pile: builder notes", item 3):
`drawLegendPicture` (`src/client/draw/hall.ts:409`) places the picture
from the plate alone, while its banner now clears the plate and the
bars, so with the bars up the picture is drawn over the lowered banner.
The smallest fix is named there. No check raises a legend; one is hung
at the end of an outpost episode (`step7-last-stand-camp`, tick 2930).

**Item 4.** The mark for a deed nobody witnessed
(`src/client/draw/sight.ts:88-103`, look `unseen`, 22 px above the deed
and rising, 90 frames) is drawn right on the page's own mark in
`rescue-freed-*` and `hidden-freed-*`; two looks could not say what it
was or whose.

## Decided (`DRAFT:` where marked; log each in `docs/decisions-log.md` after `git update-index --no-skip-worktree docs/decisions-log.md`)

- **Item 1.** `DRAFT:` **on each page, that page's own hero is the last
  body drawn** (after the `front` ones), with whatever he carries drawn
  right after him as today. Other pages draw him in the world's order as
  before, so each player sees their own hero on top. What stays: a body
  he is held or carried by still reads as holding him (if drawing him
  last breaks a carry or a suplex picture, keep the carrier's order for
  that case and say so); machines and their riders as they are; the
  mark, its lift and its stem unchanged. The fact that would have caught
  it: at level 4, at both sizes, the finished canvas over the hero's
  drawn picture box equals his pixels just after he was drawn, but for
  the marks and effects drawn after bodies (the `probeMark` way,
  `scripts/e2e/escalation.ts:117-142`); watched to fail on the commit
  before. Re-take `level4-*`, `level4-trike-*` and `level5-*` and
  describe each before judging: can you point at the hero's body, not
  only his pin, in under a second? Say plainly where the answer is no.
- **Item 2.** First measure the two unknowns above. Then, `DRAFT:`
  - **During the hold the captive is drawn toward the side of the cage
    the hero is not covering** (inside its bars still), when the page's
    hero overlaps him; alone, he stands in the middle as today.
  - **Once freed, and until he is swapped in or the offer lapses, the
    recruit is drawn standing just outside the open cage** on the side
    away from the hero, facing him: a drawing only, no new body in the
    world, nothing to collide with. If the sim already has him as a
    body somewhere, say where and draw nothing new.
  - Facts in `scripts/e2e/rescue.ts` (and the hidden recruit's twin):
    during the hold and after "joins!" the captive's drawn box and the
    hero's drawn box do not overlap by more than a few px; watched to
    fail on the commit before. Re-take `rescue-gauge-*`,
    `rescue-freed-*`, `hidden-freed-*`; describe each.
- **Item 3.** Make the named fix (`hall.ts` is yours for that line).
  If a legend can be raised with the bars up in a check without
  inventing machinery, shoot it at both sizes; if not, say so and leave
  the fix with a scenario-free note.
- **Item 4.** `DRAFT:` when the unseen mark would overlap the page's own
  mark, it starts above it (the mark's box is in
  `drawn.entities[mine].mark`). Its art, its rise and its 90 frames
  stay.

## Open (yours; write down what you chose)

- How far the captive shifts and where exactly the freed recruit
  stands; whether he bobs or stands still.
- Whether item 1 needs a faint dark edge around the hero in a pile. Not
  unless the shots still say no; no new art.

## Traps

- Each page draws only its own hero last: a fact on page B about hero A
  must not start failing (the `together` and `hearts-*` facts read both
  pages).
- Hidden heroes: drawing him last must not show a hidden hero to
  himself any brighter than today, and other pages still draw nothing
  for a hidden hero.
- `drawn.banner`, `drawn.alert.strip`, `drawn.entities[*].mark`: add,
  never rename.
- A size-limited clone hides large art under git's skip-worktree flag
  and `npm run check`'s `art-images` then fails before any change of
  yours: for each flagged file under `assets/` that is absent,
  `git update-index --no-skip-worktree <f> && git checkout -- <f>`.
- A message from the orchestrator can reach you 40 minutes late: do not
  wait on one; decide, mark `DRAFT:`, note it.
- One code push at a time; read `/debug/errors` and `/healthz`'s
  `players` first; never push while `players` is above 0.

## Yours and not yours

**Yours:** the draw order and the mark's lines in
`src/client/draw/entities.ts`; `src/client/draw/recruits.ts`;
`src/client/draw/sight.ts` (the unseen mark's start only); the one line
in `src/client/draw/hall.ts`; their lines in `src/client/render.ts`;
`scripts/e2e/escalation.ts`, `rescue.ts`, `hidden-recruit.ts`;
`docs/plan/step-4-shots/escalation/`, `docs/plan/step-13-shots/`; the
two mechanism files; the notes. **Not yours:** `src/sim/**`,
`src/server/**`, `src/client/draw/banner.ts`, `alert.ts`, `hud.ts`,
every sheet and look, `content/**`.

## Done

`npm run build`, `npm run check`, `npm run gates` (6 of 6) and
`npm run e2e` green at your last commit, re-run after any rebase (name
any red; the known comers and goers are `struck-own`, `door-go-in` with
`door-use`, `beaten-gone`, `outpost-break`, `row-both-sides` under
load), pushed to `main`, live. Report by `send_message` to the session
on the Orchestrator line of `docs/questions-for-the-owner.md`: what
landed by commit, what each shot shows, what is weakest, what is left.

## Notes file

`docs/plan/step-4.md`, a new section "Yours in front: builder notes"
(items 1, 3, 4); `docs/plan/step-13.md`, "Builder notes", a dated entry
(item 2). Flags, doubts, skipped checks, each watched failure. Never
only in a message.
