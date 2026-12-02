# The court on a phone: the pills and the king's champion, played by touch

**Brief.** Written 2026-12-02 ~18:45 UTC by Step 6's lead
`session_017WiGzJsaWkZb4z1N4C2zmp`, for one builder. Report to that lead
(by `send_message`, and in `docs/for-the-lead.md`). Read first:
`docs/plan/step-6.md` (the owner's words; "What's decided"; the Handoff
notes from 14:22 on), then `docs/mechanisms/royal-audience.md` (whole file).
Start-up read: `docs/roles/builder-card.md`. **Stop at about 280k tokens**,
at a clean point, and say what is left. **Pushes:** one commit per push
where you can, more than 75 s apart (`docs/mechanisms/deploy.md`, "Traps");
before a code push read the live `/healthz` `players` and push only at 0.

## The task, and what it moves

No measure row moves. Step 6's court (c0b39c5) is proved only in the
simulation (`step6-court-king-hit`, `-pills-seen`, `-pills-unseen`); no
page has played it, and the e2e count has not moved for it. This slice adds
**one or two phone facts** to `npm run e2e`, played **by touch only** on a
phone-sized page, reading what the page drew (`window.irreverents.drawn`):

1. **Pills seen:** a hero takes `advisor-pills` in the advisor's sight →
   the advisor's mood moves as the scenario says, and the watch the court
   calls comes into the throne room (drawn bodies of the watch's kind in
   the room, or whatever the scenario proves, as drawn).
2. **The champion:** the king hit twice in the champion's sight → the
   champion leaves his balcony and comes down to the floor (drawn y/x of
   the champion's body moves to the throne-room floor).

Each fact names its **control** and is **watched to fail once**: e.g. the
pills taken out of the advisor's sight (or the advisor's rule removed in a
local content copy) give no watch; the king not hit gives no champion
descent. Say in the fact's header comment how the control was run.

## Already there (re-read, don't trust this list)

- `scripts/e2e.ts` runs the facts in `scripts/e2e/*.ts`;
  `scripts/lib/e2e-touch.ts` has `phone`, `tap`, `steer`, `me`, `floor`,
  `settle`. `scripts/e2e/king-wall.ts` already plays the throne room by
  touch (hops onto the dais, punches the king): start from it.
  `scripts/e2e/escalation.ts` shows starting a page in a saved world
  (`?room=game-<CODE>`) when reaching a state by touch is too long; use
  that only if reaching the advisor's balcony by touch is not reasonable,
  and say why in the header.
- The three court scenarios in `content/scenarios/` give the exact moves
  and ticks the simulation needed; the page should follow the same path.

## Verified when

- The new facts pass in `npm run e2e`, twice in a row; each control
  watched to fail once. Note the e2e totals before and after.
- Kept shots at **844×390 and 390×664** of each fact's end state, in the
  scratchpad, listed in the step file's Handoff note for the lead's blind
  look (the lead looks; you need not).
- `npm run build`, `npm run check`, `npm run gates` green. If the push
  changes only `scripts/`, it does not redeploy; still run the gate.
- If `escalation-level4-trike-390x664` or
  `escalation-mine-clear-level4-390x664` fail, note it and go on: a known
  flake measured by the lead, not yours.

## Out of scope

Changing any court rule, placement, NPC, speech or credits; the street;
the window. If a fact cannot pass because the game is wrong on the page
(the simulation passes but the page does not), **stop and report it** with
the evidence; do not change the game to make a fact pass.

## Done

On `main`; the step file's Handoff notes say what the facts prove, the
controls, the e2e totals and the shot paths;
`docs/mechanisms/royal-audience.md` names the facts. Delete this brief in
the last push.

## Where your questions go

Blocking: to the lead above, by message, and into
`docs/questions-inbox.md`. Flags: `docs/for-the-lead.md`. Final message:
done or blocked, the commits, nothing more.
