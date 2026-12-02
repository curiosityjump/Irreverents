# The three-sided fight, seen: guards and bandits fighting on a phone, and a chase that carries the watch into a level

**Brief.** Written 2026-12-02 by the orchestrator for one builder. Step 4
(`docs/plan/step-4.md`; its l.786-794, 932-939 and 1027 are the clash's
history, read them); `docs/vision-gaps.md` row 9. Start-up read:
`docs/roles/builder-card.md`. Mechanisms: `docs/mechanisms/outposts.md`
l.147-182 ("Chase and clash"), `npc-response.md` l.198 ("Who fights").

## The task, and what it moves

The owner, D-069 (decision register l.293): "Guards can chase into
physically interconnected other game levels, where they may engage the
bad guys already present. Resulting three-sided battles arise through
scripted faction-hostility and shared collision/combat rules, not bespoke
story scripts." It works by script in one place and nobody has seen it on
a phone. Make it seen, and prove it once in a level. No row of the
measure table moves (M1-M3 stay); it is for his "botched stealth attempt
that becomes an even better fight or escape" and for "escalating combats
or chases", one of the eight things he said he had not seen.

## What was measured (2026-12-02, at 1ffa550, by a read-only subagent; nothing was run; re-check a line before you lean on it)

1. **The rule** is `src/sim/systems/clash-fight.ts` (order 59) on
   `content/hostility.json`: `pairs` a guard against anyone bad who is
   not the villain; `answers` good against bad. An attacker must be able
   to act and have the attack verb (l.56) and not be calling (l.57).
   Answering a blow comes first, within `npcAnswerMemory` (6 s,
   `content/tuning.json:21`), no sight needed (l.48-54). **A hero in
   sight blocks the on-sight fight** (l.61). On sight: same room,
   hostile, `canSee` (l.63-64); walk to within `npcChargeReach` 14, then
   attack every other tick (l.73-76). No alarm is needed.
2. **The gate meeting,** `scenarios/step4-clash-courtyard-gate.json`:
   two seeded crates hold the plates (l.150-169); the placed
   `street-guard`, called by a shop theft, chases the hero in by
   `to-courtyard` (measured tick 3655); the bandit `courtyard-fighter-1`
   stands at tile [27,7]; first blow at 4287, about 10.5 s after the
   guard enters; 12 blows by the bandit, 3 by the guard; the crates are
   knocked off and the gate shuts at 5015. **Without crates** a hero and
   the guard chasing him press both plates (columns 16 and 22) and open
   the gate at 4026 (`docs/plan/step-4.md:939`). There is no e2e fact
   and no shot of the courtyard meeting.
3. **The street,** fact `clash-street`, `scripts/e2e/clash.ts` (253
   lines, `clashFacts` l.98; called at `scripts/e2e.ts:431-432`, local
   only); shots `docs/plan/step-4-shots/clash-street-{w}x{h}.png`
   (l.198-207). Of them `step-4.md:932`: upright "the two together
   dazed"; sideways "the guard was knocked off the right edge at that
   moment: a weak shot, not retaken".
4. **Following.** A guard follows a hero through any door if he sees him
   leave (`src/sim/systems/alert-respond.ts:52-60`, `INTENT` D-077;
   `alert-follow.ts:32-35`), two chasers at most (`chaseCrossCap` 2,
   `chase-cap.ts:22-37`). From the courtyard: the quarry road by columns
   17-19 (the toll keeper, his watcher, a heavy, a lookout are placed
   there), the Bandit Camp by 23 (there the guard is "held in the
   doorway pocket under the three-tile step and never sees the camp's
   people", `step-4.md:786`), the forest road by 8-10 (nobody bad; the
   trail beyond has six). **No scenario has a guard follow into the
   quarry or the forest.**
5. **What a player sees and hears of an NPC hitting an NPC** is the same
   as a hero's blow: `src/sim/verbs/attack.ts:145-146`,
   `src/client/draw/impact.ts:5-8` (dust, shake, a star),
   `src/client/audio/moments.ts:125-130`. Nothing says "they are
   fighting each other": "clash" and "brawl" do not appear in
   `src/client`.

## What to build, in this order (each a push when green)

1. **The courtyard meeting on a phone.** One e2e fact, by touch, no
   seeded crates: the hero takes the shop's goods, is chased into the
   courtyard, the gate opens under hero and guard, and the guard and the
   bandit trade blows while the hero stands clear; kept shots at 844x390
   and 390x664 taken on a frame where a blow lands between the two (pick
   the frame from the hit events, not from a timer). Finding first if it
   will not happen by touch: say which condition stops it.
2. **The street's shots retaken** on a frame where a blow lands between
   guard and villain, both in the picture.
3. **A chase into a level.** Finding first: with the guard chasing, walk
   the hero through the quarry's doorway and say what the guard does on
   the road (follows? sees the toll pair? fights?). Then one scenario,
   `step4-clash-quarry-road`, where the sim alone brings the guard to
   the road's bad guys and they fight, no call made by it (D-063), and
   the hero gets away; and the same as a phone fact with shots if the
   scenario holds. If the guard cannot get there without a sim change,
   write what stops him in the notes and stop: that is the next brief.
4. **Only if 1-3 leave budget:** the Bandit Camp's doorway pocket
   (`step-4.md:786`): finding only, what it would take for a guard to
   step out of it.

## Traps

- **l.61 is deliberate as far as anyone knows** (a guard with a hero in
  sight keeps after the hero). Do not change it; the shots need the hero
  out of the fighters' sight or the fight started by an answered blow.
- **Another builder is giving bandits walking beats today**
  (`handoff-prompts/enemies-walk-a-beat.md`): `courtyard-fighter-1` and
  the quarry road's heavy may walk by the time you run. Pull before each
  item; time your facts on events (a hit, a door crossed), never on tick
  counts, so a beat does not break them. You change no placement.
- The level-4 street facts (`escalation-*-level4-*`) are red about one
  full run in three since before today: not yours; name the red in your
  commit message and carry on if it is one of them.
- A size-limited clone hides files over 150 KB: `git ls-files -v <path>`
  before writing; restore absent `assets/` files before `npm run check`.
- **Two pushes within half a minute restart the live game, documents
  included.** Before a code push read `/debug/errors` and `/healthz`'s
  `players`. Push when green unless a CODE commit landed on `main` in
  the previous 3 minutes; only then rebase once and re-run the full e2e.
  If main moved earlier in paths that are not yours: rebase, build,
  check, push, and say which commit the full e2e ran on. Never revert a
  push because the live game is still on an older commit: that is a
  queued build.

## Out of scope

A banner, mark or sound for "they are fighting each other" (a question
of look for later; note in the file if the shots cannot be read without
one). Who is hostile to whom. Chase length, the cross cap. Any
placement, room or dispatch file. Throwers against guards.

## Decided vs. open

Decided: D-069, D-063, D-077 as quoted; item 3's level is the quarry
road, `DRAFT:` (the nearest doorway with bad guys a guard can reach).
Open, the owner's by playing: whether guards should win or lose these
fights; whether the watch should give up at a level's door. Do not ask.

## Paths

Yours: `scripts/e2e/clash.ts` and its call lines in `scripts/e2e.ts`;
`scenarios/step4-clash-*.json` (new files; existing ones only to re-time
on events); `docs/plan/step-4-shots/clash-*`; `docs/mechanisms/outposts.md`
"Chase and clash". Not yours: `src/sim/**` (stop and note, as item 3
says); `content/**`; anything of the cantina, the throne room or the
credits.

## Verified how

`npm run build`, `npm run check`, `npm run gates` (6 of 6), the full
`npm run e2e` with `E2E_SHOTS=1` for your shots only (restore every
other step's shots before committing); live after each code push
(`npm run check:deployed`). Open your own shots at both sizes: would
someone who has never seen the game say "those two are fighting each
other, and I am not in it"?

## Done

Items 1-3 pushed and live, or each stopped with its reason in the notes.
**Stop at about 280k tokens** whatever is left, with a note of what is.

## Where things go

Notes, flags, doubts and skipped checks: `docs/plan/step-4.md`, a new
section "Builder notes: three-sided-seen" at the end. A question only the
owner can answer: `docs/questions-inbox.md`. Report by `send_message` to
the session on the Orchestrator line of `docs/questions-for-the-owner.md`:
one line per push (the commit, what a player now sees), and one at the
end.
