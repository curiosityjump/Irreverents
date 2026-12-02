# The Bandit Camp's freed recruit checked and re-shot, and the hauler's way out at level 3

**Brief.** Written 2026-12-01 by orchestrator
`session_017WiGzFK6Zg9aJY9eVefuFW` for one builder. Step 13
(`docs/plan/step-13.md`, "Briefs" and the builder notes at lines 196-198)
and Step 4 (`docs/plan/step-4.md`, the `tier-away` scenarios). Start-up
read: `docs/roles/builder-card.md`. Released 2026-12-02 00:10 UTC at ed8767d (the builder on
`alarm-read-on-a-phone.md` stopped; its lane is free). Stop at about 280k
tokens, at a clean point, and say what is left.

## The task, and what it moves

It moves no row of the measure table. It is for the owner's rule that he
never be the one to find what is missing: the hidden recruit (the hauler)
has checks that her banner, face and open cage are shown right; the Bandit
Camp's recruit (the skirmisher), freed by the same code, has none, and
the kept shots of him are stale. Three items, each its own small push, in
this order:

1. **Who knocks the hero off the camp's cage.** Find it, write it down.
2. **The camp's twin facts and its shots**, in `scripts/e2e/rescue.ts`.
3. **The hauler's way out at alarm level 3**, one scenario and its control.
4. **The trike's driver stops striking his own trike** (added at release;
   Step 4). The last builder's finding, `docs/plan/step-4.md`, "The alarm
   read on a phone: builder notes", item 4, not re-measured by me:
   `strikeTick` (`src/sim/verbs/attack.ts:134`) skips only the attacker,
   so a seated driver's swing hits his own ride (a real hit: launched,
   marked, worn); in `step4-tier-courtyard-level4-trike` there are 8
   `hit`s on `courtyard:help0:0:ride` between ticks 1086 and 1462. Its
   named fix: `if (o.c.seat?.driver === e.id) continue;` beside the
   `sparedByOwn` line. Build it with a scenario that counts those hits
   (8 before, 0 after: the before is the watched control), and check the
   street's driver too. A hero in a stolen machine swinging at it is a
   different case: leave what happens there as it is and say what it is.

## What was measured (2026-12-01, at 1829086, by a read-only subagent; re-check a line before you lean on it)

**The hidden recruit's facts, your template.** `scripts/e2e/hidden-recruit.ts`,
`hiddenRecruitFacts` (`:192`), called from `scripts/e2e.ts:478` with
`shots: keptShots('step-13-shots')`. The banner fact (`:358-365`): a rAF
watcher keeps the first `drawn.banner.text` (`:321-333`), compared with
`` `${content.characters.hauler.name} joins!` ``, `!/graybox/i`, and
`flashFace === 'hud-face-hauler'`. The open-cage fact (`:421-441`): after
the swap `d.me.x` overlaps the cage's tiles and the cage's record says
`open === true && layer === 'behind'` (the record is written at
`src/client/draw/recruits.ts:30-33`; `drawRecruits(..., layer)` at `:62`).
Nothing compares pixels. Helpers in that file, none exported: `walkInto`
`:51`, `pushUp` `:104`, `shots(ph, dir, name)` `:117-126` (writes
`<name>-844x390.png`, resizes, writes `<name>-390x664.png`), `newGame`
`:129`, `joinGame` `:149`. The banner's text is built at
`src/client/draw/recruits.ts:171`; `content/recruits/camp-captive.json:4`
names `skirmisher`; `content/characters/skirmisher.json:4` has
`"name": "Skirmisher"`.

**`scripts/e2e/rescue.ts` today (68 lines).** `rescueFacts(kit)` `:16`
opens a `?room=e2e-rescue-*` world (`:18`), walks street, courtyard, up
`to-outpost` into the camp (`:21-34`), waits for the cage and the call
(`:41-55`). Two facts: `rescue-cage` (`:58-62`) and `rescue-plate`
(`:64`). One shot, `e2e-rescue-camp.png`, to the ignored `e2e-out/`
(`:57`). Its call at `scripts/e2e.ts:446` passes no `shots:`. `keptShots`
(`scripts/e2e.ts:35-44`) writes under `docs/plan/` only with
`E2E_SHOTS=1`.

**The stale shots.** `docs/plan/step-13-shots/` holds `rescue-freed-*`,
`rescue-swapped-*` and `rescue-gauge-*` at both sizes. No `.ts`, `.py`,
`.mjs` or `.js` file outside `node_modules` writes any of the three
names. `rescue-swapped-844x390.png` still reads "Graybox Skirmisher
joins!" with him under the beam (`handoff-prompts/recruit-shown-right.md:154-156`).

**What the last builder tried and where it broke** (`docs/plan/step-13.md:198`,
its words): a fact `rescue-open-cage` that walks in by touch, waits for
`camp-fighter-2` to turn east then west, stands the hero in the cage's
middle, holds Use by touch, then taps to swap. "Measured, 4 runs:
standing there, the Use button says "free" and the hold fills to 55-63%,
then breaks: the hero is knocked off (x 519 to 556, y 141, in the air)
about 1.3 s in. In the page's own world at that moment no entity's kind
matched `fighter|lookout`, so who hits him is not known yet." Its next
steps: read the fighters from the server-side world, not the page's
prediction; or free while both fighters are dealt with, as
`scenarios/step13-free-while-caught.json` does (its control:
`step13-free-while-caught-not-dealt-with.json`). The unfinished file was
not committed. `docs/plan/step-13.md:118-120`: in the camp "he comes at
the hero and the hold breaks" is the watched control, so a broken hold
there may be the design working.

**The way out at level 3.** `scenarios/step4-tier-away-at-the-most-<hero>.json`
exists for brawler, flyer, grappler, infiltrator, skirmisher: five files.
There is none for the hauler. At level 5,
`scenarios/step4-tier-away-at-five-<hero>.json` exists for all six. The
at-the-most files start from alert 0 with `spawn: 0`; only
`at-five-hauler` uses a seeded alarm (`alerts`). Sizes: grappler and
infiltrator 187 lines each, skirmisher 204, brawler 219, flyer 307 (and
it differs: "one short of its cap"). Each states its control in `proves`,
in prose ("Control (watched to fail): ...").

## Decided

- **Item 1 is a finding first.** Name who or what knocks the hero off
  (the server-side world, a scenario that reproduces it, or the sim's
  log), in your notes. **Do not change the camp so the hold succeeds**:
  the owner's rule is that getting caught opens play, and the fighter
  breaking the hold is recorded as intended. If what hits him is not a
  fighter or lookout doing its job (a prop, his own carried thing, a
  body with no kind), that is a fault: say so, fix only the smallest
  thing, with a scenario that fails before.
- **Item 2: three facts in `rescue.ts`**, by touch at the phone size,
  the hero freeing the skirmisher with the camp's fighters dealt with
  first (by play, as the scenario does, not by removing them from the
  room): `rescue-banner` (the first banner text is
  `` `${content.characters.skirmisher.name} joins!` ``, no "graybox",
  his own face flashed), `rescue-open-cage` (after the swap, a body in
  the cage's tiles and the cage `open` and `behind`), and the existing
  two kept green. Each new fact watched to fail once, and how, in your
  notes (the hidden recruit's way: `src/`, `content/`, `assets/` stashed
  at the commit before 7417324, the new e2e kept).
- **The shots:** `rescue-freed` and `rescue-swapped` written from
  `rescue.ts` through `keptShots('step-13-shots')` at 844x390 and
  390x664, so a script owns them from now on. `rescue-gauge` too if the
  hold's gauge is on screen on the way; else leave the old files and say
  so. Look at each shot yourself before pushing and describe it in the
  notes in one line.
- **Reuse, don't copy.** Export the helpers you need from
  `hidden-recruit.ts` (additive) rather than pasting them.
- **Item 3:** `scenarios/step4-tier-away-at-the-most-hauler.json` from
  the brawler's or grappler's file, starting at alert 0 like its five
  siblings, with a control in a second file or in `proves` as they do,
  watched to fail. If the hauler truly has no way out at level 3, that
  is the finding: commit the scenario that shows it as a control, and
  the smallest content change that gives her one, `DRAFT:`, with a line
  in `docs/decisions-log.md` (run
  `git update-index --no-skip-worktree docs/decisions-log.md` first).

## Open (yours to decide; write down what you chose)

- How the fighters are dealt with before the hold in the e2e (thrown,
  knocked out, led away), as long as it is play a phone can do.
- Whether the at-the-most hauler leaves by speed, by a route or by a
  carry; her kit is what it is.

## Traps

- The page's world is a prediction; the last builder could not see the
  attacker in it. Read the server side.
- `banner.ts` may have changed under you (the alarm brief moved the
  ending's banner at 85fab9c; `drawn.banner` gained `x,y,w,h`): re-read how `drawn.banner` is recorded before
  asserting on it.
- An e2e fact that passes when the thing it guards is broken is worse
  than none: every new fact has a watched failure.
- One code push at a time; read `/debug/errors` and `/healthz`'s
  `players` before each; never push while `players` is above 0.

## Yours and not yours

**Yours:** `scripts/e2e/rescue.ts`; its call line in `scripts/e2e.ts`;
additive exports in `scripts/e2e/hidden-recruit.ts`;
`docs/plan/step-13-shots/rescue-*`; new `scenarios/step13-*.json`;
`scenarios/step4-tier-away-at-the-most-hauler.json` and its control;
for item 4 the one line in `src/sim/verbs/attack.ts` and a new
`scenarios/step4-*.json`;
the notes below. **Not yours:** `content/rooms/outpost.json`,
`content/placements/outpost.json`, `content/outposts/outpost.json`
(read them; a change there is a flag to the orchestrator first, except
the item-3 case above); `src/client/draw/**`; `content/dispatch/**`;
`content/tuning.json`.

## Done

`npm run build`, `npm run check`, `npm run gates` (6 of 6) and
`npm run e2e` green at your last commit (name any red and whether it is
one of the known comers and goers: `beaten-gone`, `outpost-break`,
`struck-own`), pushed to `main`, live (`/healthz` names your commit if
you pushed code under `scripts/`). Report by `send_message` to the
session on the Orchestrator line of `docs/questions-for-the-owner.md`:
what landed, by commit; what a look at each shot shows; what is left.

## Notes file

`docs/plan/step-13.md`, "Builder notes", a dated entry: flags, doubts,
skipped checks, each watched failure. Never only in a message.
