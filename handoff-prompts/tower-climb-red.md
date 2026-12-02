# The tower climb by touch is red since the tower's guards walk: find out why, and make it pass honestly

**Brief.** Written 2026-12-02 by the orchestrator for one builder; small.
Step 24 slice 3 (`docs/plan/step-24.md`, "Slice 3: beats" and "Builder
notes: beats", read both). Start-up read: `docs/roles/builder-card.md`.

## The task

The orchestrator's full re-run at 164820f (clean worktree, 18:00-18:55
UTC) had this red:

> FAIL (quarry-depot-in) by touch alone, a phone climbed the tower by
> jumps on the spot (false) and walked east into the depot (false),
> which draws its horn post (not reached)

It was green in the three full re-runs before the tower's beats (c0b39c5,
1a2af99, 5556703; rows in `docs/plan/step-5.md`). 75f3d88 gave all four
of the tower's guards walking beats (`content/placements/quarry-tower.json`).
The beats builder's last full e2e reported 216 ok and one other red, so
either the fact is now intermittent or that run was before 75f3d88. It
moves no measure row; it keeps the phone run honest (`quarry-depot-in`
is the proof a phone can cross the tower).

## Do, in order

1. **Finding first.** The fact is in `scripts/e2e/quarry.ts`. Run it at
   164820f and at 2b93fb1 (the commit before the tower's beats), three
   times each, by whatever cuts the e2e down to the quarry facts without
   committing the cut. Write the six results, and for a red: where the
   phone's hero was, who hit or blocked him, at what moment.
2. **If the beats cause it,** the promise to keep is the player's: a
   hero climbing the tower by touch, playing plainly, reaches the depot.
   Change the tower's beats (data: columns and waits in the `routine`
   arrays) so he does, keeping all four walking if you can and
   `step24-beat-quarry-tower` and every stage scenario green. Change the
   e2e fact only where it relied on guards standing still in a way no
   player would (say exactly what, in the commit message); never loosen
   what it proves.
3. **If the beats do not cause it** (red at 2b93fb1 too, or 0 of 3 at
   both): write that, change nothing, stop.

## Traps and limits

- No `src/` change. No other room's placements. The level-4 street facts
  (`escalation-*-level4-*`) are red about one run in three since before
  today: not yours.
- A size-limited clone hides files over 150 KB: restore absent `assets/`
  files before `npm run check`.
- Two pushes within half a minute restart the live game. Before a code
  push read `/debug/errors` and `/healthz`'s `players`; push when green
  unless a CODE commit landed on `main` in the previous 3 minutes (then
  rebase once and re-run the full e2e). Never revert because live is on
  an older commit.
- The weekly usage limit is at warning: no subagent fan-outs; stop at
  150k tokens.

## Verified how, and done

`npm run build`, `npm run check`, `npm run gates`, one full `npm run e2e`
before the push, and `quarry-depot-in` green three times running. Pushed
to `main`, live (`npm run check:deployed`). Notes: `docs/plan/step-24.md`,
"Builder notes: beats", appended under "tower-climb-red". Report by
`send_message` to the session on the Orchestrator line of
`docs/questions-for-the-owner.md`: one line at the end (the commit, the
cause, what changed).
