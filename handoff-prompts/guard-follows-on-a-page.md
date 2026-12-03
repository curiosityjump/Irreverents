# On a real page the guard does not follow you out of the courtyard: find why, then show the watch fighting the road's bandits on a phone

**Brief.** Written 2026-12-03 by the orchestrator for one builder. Step 4
(`docs/plan/step-4.md`: read "Builder notes: watch-meets-bandits-on-the-road"
in full and the orchestrator's review after it: that is the derivation,
measured, and this brief does not repeat it); `docs/vision-gaps.md` row
9. Start-up read: `docs/roles/builder-card.md`. Mechanisms:
`docs/mechanisms/outposts.md` ("Chase and clash"), `npc-response.md`.

## The task, and what it moves

In the sim a guard chasing a hero from the shop follows him through the
courtyard onto the forest road and fights the bandits there
(`scenarios/step4-clash-forest-road.json`, green at c0eb3bf;
`step12-guard-follows-into-camp` likewise). Through a real page, by
touch, he did not: 5 local runs of the drafted fact, all red, the guard
in the courtyard behind the hero in 1 of the last 2 and never drawn on
the road. So either a player cannot bring the watch along at all (a
fault in the game), or the drafted fact plays it in a way no chase
survives. Find out which; then land the phone fact with its shots. No
measure row moves; it closes Step 4's stopping condition for D-069 ("a
blind look at the shots says a guard and a bandit are fighting and the
hero is not in it").

## What is already measured (the previous builder's, 2026-12-03; re-check before leaning on a line)

- The draft: `docs/plan/step-4-clash-forest-road-draft/clash-forest-road-e2e.patch`
  (applies to `scripts/e2e/clash.ts` and `scripts/e2e.ts` at 826f0d4).
- Standing near the villain at the shop, the guard brawls with the
  villain and never follows; the touch stick is not proportional, so a
  part-way push walks at full speed and outruns him.
- A guard follows through a door only if he sees the hero leave
  (`src/sim/systems/alert-respond.ts:52-60`, `alert-follow.ts:32-35`).
  The lead not yet checked: whether he has the hero in sight (facing) on
  the tick the hero leaves, with the page's hero predicted ahead of the
  server's.
- In a fair meeting the guard loses (wind-up 0.4 s to a bandit's 0.25 s):
  the shots only need a landed blow either way.

## Do, in order

1. **Finding first, written in the notes before any fix:** on a local
   server with a real page, log the server's world at the moment the
   hero uses the forest doorway with the guard chasing: where the guard
   is, which way he faces, whether `canSee` holds, what `alert-follow`
   decides, and the same moment in the sim scenario. Say in one sentence
   why he stays.
2. **If it is how the fact plays** (too fast, the wrong moment): change
   the fact so it plays as a player would (wait for the guard at the
   doorway, in his sight), land it as `clash-forest-road` with kept
   shots at 844x390 and 390x664 on a landed blow between the guard and a
   bandit (`blowBetween`), the hero in the picture and out of the fight.
3. **If it is the game** (a player at a phone's latency cannot be
   followed where the sim's hero can): that is a fault in Step 4's own
   code. Fix it in `src/sim/systems/alert-*` or the netcode's hand-over
   only if the fix is small and you can prove it with a scenario or a
   check that fails before and passes after; otherwise write exactly
   what is wrong and stop. Then item 2.

## Traps

- People never jump, guards do not get faster, `clash-fight.ts` l.61
  stays, no tuning: all out of scope.
- A fix that makes guards follow more readily can break the ways out
  (`step4-tier-away-*`, `step18-jump-over-is-a-way-out`, the cantina's
  chase lock scenarios): run the whole check.
- Known intermittents, not yours: the level-4 street facts,
  `outpost-break`, `suplex-again`. Name such a red in the commit message.
- A size-limited clone hides files over 150 KB: restore absent `assets/`
  files before `npm run check`.
- Two pushes within half a minute restart the live game. Before a code
  push read `/debug/errors` and `/healthz`'s `players`. Push when green;
  nobody else is pushing code. Never revert because live is on an older
  commit.

## Paths

Yours: `scripts/e2e/clash.ts` and its call lines in `scripts/e2e.ts`;
`docs/plan/step-4-shots/clash-forest-*`; the draft folder (delete it
when the fact lands); for item 3 only, `src/sim/systems/alert-*.ts` and
a new `scenarios/step4-*.json`. Not yours: `content/**`; everything else
under `src/`.

## Verified how, and done

`npm run build`, `npm run check`, `npm run gates` (6 of 6), the full
`npm run e2e` (`E2E_SHOTS=1` for your shots only; restore the others),
the new fact green three runs running; live (`npm run check:deployed`).
Open your shots at both sizes. **Stop at about 250k tokens** with a note
of what is left. Notes: `docs/plan/step-4.md`, a new section "Builder
notes: guard-follows-on-a-page". A question only the owner can answer:
`docs/questions-inbox.md`. Report by `send_message` to the session on
the Orchestrator line of `docs/questions-for-the-owner.md`: the finding
in one line when you have it, and one line at the end.
