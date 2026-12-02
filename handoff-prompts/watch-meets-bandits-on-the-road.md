# The watch meets bandits on the forest road: a chase that carries guards into a level's bad guys, seen on a phone

**Brief.** Written 2026-12-02 by the orchestrator for one builder. Step 4
(`docs/plan/step-4.md`: read "Builder notes: three-sided-seen", the
reviews after it, and the section this brief adds); `docs/vision-gaps.md`
rows 9 and 1. Start-up read: `docs/roles/builder-card.md`. Mechanisms:
`docs/mechanisms/outposts.md` l.147-182 ("Chase and clash"),
`npc-response.md` l.198 and l.249-255.

## The task, and what it moves

The owner, D-069: "Guards can chase into physically interconnected other
game levels, where they may engage the bad guys already present.
Resulting three-sided battles arise through scripted faction-hostility
and shared collision/combat rules, not bespoke story scripts." Today it
cannot happen: a guard who follows a hero onto the quarry road or into
the Bandit Camp stops at the first step, because people never jump, and
that is deliberate (below). The forest road is flat and has nobody bad
on it. Put bandits there, as data, so a hero chased out of the town
brings the watch into them. No measure row moves (M1-M3 stay); it is for
"escalating combats or chases", one of the eight things the owner said
he had not seen, and it puts enemies in a room that has none.

## What was measured (2026-12-02, at 1c648d5, by read-only subagents and the orchestrator; nothing was run)

1. **People never jump, on purpose.** `docs/deliberate-designs.md:81-82`
   ("People can be outrun and jumped over... A person who runs or jumps
   needs another way out first"; `INTENT:` at `charge()` in
   `src/sim/npc/behaviours.ts:96-97`; proven by
   `step18-jump-over-is-a-way-out`). Guards' bodies list no jump
   (`content/characters/guard.json:7`, `armoured-guard.json:7`); nothing
   in `src/sim` sets `jump` for a person with `c.npc`. Even a one-tile
   block stops a walker (`step12-waves-never-pass-bound`).
2. **The forest road** (`content/rooms/forest-road.json`, 48 columns,
   floor at row 10, flat end to end): the courtyard's doorway at columns
   2-4, spawns at 6, 10 and 27, a bush to hide in at 24-25, the tavern's
   shortcut at 40, the trail's opening at the east edge (column 47, a
   walk door). `content/placements/` has no file for it. The Step 15
   builder's own words (`docs/decisions-log-archive-2026-11-24.md:395`):
   "The road is flat on purpose, so a guard chasing you on foot can
   follow you all the way."
3. **Following and fighting.** A guard follows a hero through any door
   if he sees him leave (`src/sim/systems/alert-respond.ts:52-60`,
   D-077), two at most (`chaseCrossCap`, `chase-cap.ts:22-37`). On the
   quarry road the street guard arrived 128 ticks after the hero (the
   three-sided builder's replay). `src/sim/systems/clash-fight.ts`: a
   guard and a bad-side fighter in one room fight on sight (l.63-64)
   unless a hero is in the fighter's sight (l.61); a struck person
   answers the striker first (l.48-54).
4. **Who loads the road.** 9 scenarios name `forest-road`, 6 of them with
   placements (`grep -l forest-road scenarios/*.json`, then
   `placedRooms` or `"placements": true`); `scripts/e2e/forest.ts` walks
   it by touch. Each of those will meet whoever you place.
5. **A fight's shot on a landed blow** already exists for the street:
   `blowBetween` in `scripts/e2e/clash.ts` (98d98ea).

## What to build, in this order (each a push when green)

1. **Bandits on the road.** `content/placements/forest-road.json`: two
   outpost fighters, `DRAFT:`, east of the bush and west of the tavern's
   doorway (between columns 28 and 37), one walking a short beat, placed
   so that a hero coming from the courtyard can see them before they see
   him, can hide in the bush while the walker's back is turned, and can
   fight them. No caller, no horn. Then every scenario and e2e fact in
   item 4 of the measurements made green again without loosening what it
   proves (re-time or re-record, each named in the commit message); a
   new `step24-road-bandits-sneak` (a hero passes them unseen by the
   bush) and `-fight`.
2. **The meeting.** `step4-clash-forest-road`: the sim alone, no seeded
   state: the hero takes the shop's goods, is chased through the
   courtyard into the forest's doorway, the guard follows, the hero
   hides or runs on, and the guard and the bandits trade blows (two or
   more each way), no call made by the fight (D-063), the hero away to
   the trail or the tavern... not the tavern while chased (D-088).
   Finding first if it does not happen: which condition stops it.
3. **On a phone.** The same by touch as an e2e fact, `clash-forest-road`,
   with kept shots at 844x390 and 390x664 on a landed blow between a
   guard and a bandit with the hero in the picture and out of it
   (`blowBetween`).

## Traps

- **Do not give any person a jump, a climb or more speed**, and change
  nothing under `src/sim`. If the meeting needs a sim change, write what
  and stop.
- The road is the way to the forest for everyone: after item 1 walk it
  with each of the six heroes in the running game or a sweep and write
  how many arrive at the trail fighting, sneaking, and not at all. **A
  solo hero must always be able to get through** (fight, bush or run).
- `clash-fight.ts` l.61 stays: the fight starts when the hero is out of
  the fighter's sight or by an answered blow.
- The level-4 street facts are red about one run in three since before
  today; `outpost-break` now and then. Name such a red in the commit
  message; they are not yours.
- A size-limited clone hides files over 150 KB: restore absent `assets/`
  files before `npm run check` (its `art-images` fails otherwise).
- **Two pushes within half a minute restart the live game, documents
  included.** Before a code push read `/debug/errors` and `/healthz`'s
  `players`. Push when green unless a CODE commit landed on `main` in
  the previous 3 minutes (then rebase once and re-run the full e2e).
  Nobody else is pushing code now. Never revert because live is on an
  older commit.

## Out of scope

Guards who climb; the quarry road and the camp's doorway; the courtyard
gate; a mark or banner for "they are fighting each other"; new enemy
kinds or art.

## Decided vs. open

Decided, `DRAFT:` (`docs/decisions-log.md`, 2026-12-02, "The watch
reaches a level's bandits by a flat road, not by learning to climb").
Open, the owner's (filed in `docs/questions-inbox.md`): whether guards
should ever climb. Open by playing: whether bandits on the way to the
forest are welcome. Do not ask; one file deleted undoes item 1.

## Paths

Yours: `content/placements/forest-road.json` (new);
`scenarios/step24-road-bandits-*.json`, `scenarios/step4-clash-forest-road.json`
(new); re-times in the scenarios of measurement 4 and in
`scripts/e2e/forest.ts`; `scripts/e2e/clash.ts` and its call lines in
`scripts/e2e.ts`; `docs/plan/step-4-shots/clash-forest-*`;
`docs/mechanisms/outposts.md` "Chase and clash". Not yours: `src/**`
outside `scripts/`; `content/rooms/**`; every other placements file.

## Verified how

`npm run build`, `npm run check`, `npm run gates` (6 of 6), the full
`npm run e2e` (with `E2E_SHOTS=1` for your shots only; restore every
other step's shots before committing); live after each code push
(`npm run check:deployed`). Open your own shots at both sizes.

## Done

Items 1-3 pushed and live, or each stopped with its reason in the notes.
**Stop at about 280k tokens** whatever is left, with a note of what is.

## Where things go

Notes, flags, doubts and skipped checks: `docs/plan/step-4.md`, a new
section "Builder notes: watch-meets-bandits-on-the-road" at the end. A
question only the owner can answer: `docs/questions-inbox.md`. Report by
`send_message` to the session on the Orchestrator line of
`docs/questions-for-the-owner.md`: one line per push (the commit, what a
player now sees), and one at the end.
