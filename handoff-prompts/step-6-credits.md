# The three-hour ending: listen to the king, undisturbed, for three hours and his speech runs into the credits

**Brief.** Written 2026-12-02 ~14:00 UTC by Step 6's lead
`session_017WiGzJsaWkZb4z1N4C2zmp`, for one builder. Report to that lead
(by `send_message`, and in `docs/for-the-lead.md`). Read first:
`docs/plan/step-6.md` (the owner's words; "What's decided", the three-hour
bullet; the last two Handoff notes), then `docs/mechanisms/royal-audience.md`
(whole file: the speech and, since c0b39c5, the court). Start-up read:
`docs/roles/builder-card.md`. **Stop at about 280k tokens**, at a clean
point, and say what is left. **Pushes:** one commit per push where you
can, more than 75 s apart (two pushes within half a minute restart the live
game: `docs/mechanisms/deploy.md`, "Traps"); before a code push read the
live `/healthz` `players` and push only at 0.

## The task, and what it moves

No measure row moves (M3 is 6 of 6). It is the last half of slice B, the
owner's D-033: *"Approximately three hours of uninterrupted listening
triggers a secret, seamless actual end-credits alternate ending"*, and
signal 3 of the step: about three hours of undisturbed simulated listening
ends in the credits; ten minutes does not; three hours with one disturbance
in the middle does not. One push (two if the look needs its own).

## Already on `main` (c0b39c5, reviewed by the lead)

- The king is a `good` person (`content/npcs/king.json`); a champion
  (own NPC kind `champion`) on the low east balcony and an advisor on the
  high one, with `advisor-pills` and `throne-gong`
  (`content/placements/throne-room.json`). Hitting the king, or taking the
  pills in the advisor's sight, changes moods by the existing rules.
- The speech: `c.audience = { id, ticks }`, written only by
  `audience-speech` (INTENT: nothing else writes it).
- A draft of the system you will write, **not run and not type-checked**,
  is in `docs/for-the-lead.md` ("Push 2 draft"), with the previous
  builder's notes in the step file's last Handoff note: system order 615
  (after `npc-mood` 610, so the tick's `mood-changed` events are in
  `ctx.events`; their `entity` is an id), the speaker's home room cached per
  content, the headless loop, and drafted credits lines. Use it as a
  starting point; it is yours to correct.

## Decided (the lead's `DRAFT:` choices, `docs/decisions-log.md` 2026-12-02)

- **The count:** a system `audience-listen` keeps `c.listen = { ticks,
  credits }` on the speaker, a field separate from `c.audience`. Each tick
  it adds one when the speaker is in his home room (the room his placement
  puts him in) and at least one player's body is in that room; otherwise
  0. Any `mood-changed` of a person in that room sets it to 0. Nothing else:
  no stillness needed, no countdown, bar or hint. One of two players
  leaving while the other stays does not reset it. A server restart starts
  a new world, so a new count.
- **Data:** `"listenFor": 10800` (seconds) and `"credits": [...]` in
  `content/audience/royal-audience.json`, optional, additive, checked in
  `src/content/kinds/audience.ts` (every credits line through `wrapSpeech`
  like a speech line). Credits are placeholders, `DRAFT:`, **no real
  names** (the drafted lines in the handoff note are fine).
- **When the count reaches `listenFor`:** event `credits-started`; the
  ribbon shows the credits lines at the speech's pace in place of the
  speech; `c.audience.ticks` keeps counting beneath, so afterwards he
  resumes wherever his count has got to (no repeated line, no restart).
  Then `credits-ended`, and `c.listen.ticks` starts again from 0.
- **On the page:** while the credits run, players in that room also see a
  slow roll of the credits lines up the middle of the view, legible at
  844×390. It takes no input and holds nobody: a player can walk out
  mid-roll, and it is drawn only in his room. `DRAFT:` look.

## Measured (re-check before leaning on it)

- Headless `step()` speed before the court: about 15,500 ticks/s (lead,
  09:20). **Re-measure with the court in.** Three hours is 648,000 ticks.
- `loadContent()` takes about 2 min 15 s on a cloud container (content
  checks); the previous builder iterated with `assembleContent`
  (`src/content/assemble.ts`).
- An idle hero at spawn changed nobody's mood over 1,500 ticks; not
  measured over hours. If the court's routines (the advisor's turning, the
  champion) produce `mood-changed` with nobody acting, the count never
  reaches three hours: measure it first, and say so if it happens.

## Verified when

- `scripts/checks/step6-three-hours.ts` (registered like the other script
  checks): one idle hero in the throne room, the court placed: credits
  start at `listenFor` (± one tick) and not at ten minutes; **control:** a
  disturbance at 1 h 30 (a hit on the king) gives no credits by 3 h; a
  player leaving the room resets it. One run at the real length is
  required; if the whole check adds more than about 90 s to
  `npm run check`, run the controls with `listenFor` lowered in the
  check's own copy of the content and say so in its `proves`. Each control
  watched to fail.
- A look at the roll at 844×390, by touch, with `listenFor` lowered
  locally (never pushed).
- `npm run build`, `npm run check`, `npm run gates` green; live after
  (`npm run check:deployed`); `/debug/errors` read before the code push.
- The e2e: run it once; if `escalation-level4-trike-390x664` or
  `escalation-mine-clear-level4-390x664` fail, note the counts and push
  (the lead is measuring those separately); hold only for a fact that is
  yours.

## Out of scope

The court's people and placements, the speech's words, the king's body,
the dispatch table, the window, a saved record of having seen the credits,
anything in the street. Making the king walk, flee or fight.

## Done

On `main` and live; `docs/mechanisms/royal-audience.md` gains the count,
the credits and the roll ("Not built yet" rewritten);
`docs/vision-gaps.md` row 13's status says the ending exists; the step
file's Handoff notes list what the owner should look at (the credits'
wording) and anything not verified. Delete the "Push 2 draft" section
from `docs/for-the-lead.md` once it is used.

## Where your questions go

Blocking: to the lead above, by message, and into
`docs/questions-inbox.md`. Flags: `docs/for-the-lead.md`. Questions for
the owner, non-blocking: `docs/questions-inbox.md`, phrased as what they
would see. Final message: done or blocked, the commits, nothing more.
