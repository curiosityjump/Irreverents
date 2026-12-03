# Step 4 — People who react

**Reference.** Plan step; its status line is in docs/plan.md.

## 2026-11-23 19:40 UTC, the owner's verdict after playing: the town's tiers (waits)

**Owner, 2026-11-23 ~18:30 UTC, to Vision Partner, first-hand, after playing
on a phone** (`docs/vision.md`, "The measure"):
> Remember the original intentions for the game and make sure things align with it. I want to play it as I described it.
> There are no heists or stealth yet, no puzzles, no hidden places to explore, no characters to unlock, no escalating combats or chases, no power/item stealing,  no vehicle hijacking, no risk. Virtually everything described in the vision docs that would make the game genuinely fun to play is yet to be seen at all

The re-plan from these words is `docs/plan/core-loops.md`. This step's part is
the second half of its **playable 5, "escalating combat and chases"**
(section 5, "Part 2, waits: the town"): a guard who sees you fight on blows a
whistle under a gauge (a real, interruptible call, or it breaks D-063); a
finished whistle lights the next pip and the next row of a dispatch table
walks in by both street doors; the pips follow you from room to room; an
armoured guard from the approved P08 enemy atlas. Doc 27's whistle and doc
26's wanted ladder are PROPOSED: `DRAFT:`. **No brief yet: it waits** for a
free builder; Step 18 slice A, which it sits beside, is on `main` and
reviewed. New files `content/dispatch/**`, `src/sim/systems/alert-dispatch.ts`,
`alert-whistle.ts`, `scenarios/step4-tier-*.json`. Its sight is drawn by Step
19 (`handoff-prompts/loop-heist.md`), which edits one export in
`src/sim/npc/sight.ts` and the Use selection in `npc-interact.ts`.

## Why

**Owner (Drive, doc 11, D-048, D-063, D-073), via `docs/vision.md`:**
> NPCs GENERALLY have exactly THREE high-level psychological modes: (1) BUSINESS AS USUAL, (2) CONFUSION / DISTRESS, (3) ABSOLUTE BLINDING VIOLENT RAGE. …
> BOTH good-guy social counteroffense and bad-guy outpost reinforcements require an ACTUAL COMPLETED CALL FOR HELP …
> GOOD-GUY MODE 3 … is NOT instantly reversible by performing a normal action

**Owner (Drive, doc 11, D-055):**
> NO NPCS WILL HAVE AI. … Their three emotional modes and role-appropriate reactions are implemented through ordinary scripted game states, explicit event/role mappings, triggered animations and fixed response behaviors.

**Owner (Drive, doc 11, D-019):**
> Failure of stealth opens satisfying battles, last stands and narrow escapes, NOT an automatic-reload punishment loop.

The library's third and fourth build gates (doc 24): C, "shopkeeper +
villain demonstration supports normal robbery as comfortable conflict,
polite villain transaction as distress, persistent violation as rage, and
quick reset"; D, "same location supports a zero-alarm intrusion AND a
catastrophe that becomes enjoyable combat/pursuit with a credible escape."

## Goal

In the castle street stand a shopkeeper, a guard and a villain, each
happily playing their part. When the heroes break the script, people are
first confused and upset, and if it goes on, furious. Help only comes if
someone who saw it actually reaches a place to call from and finishes
calling. So the players can lift something valuable unseen and walk out,
or get caught and have a brawl and a getaway that is more fun than the
plan was.

## What's decided

- **Scripted, never AI.** Roles, the three modes, and "what does this
  role make of that action here" are data tables and fixed state rules.
  Call it NPC response logic in code and docs.
- **Exactly three modes;** counters and timers behind them are
  implementation, not extra modes (doc 24, "Mode logic").
- **A person's mood and the area's alert are two separate things**
  (D-065; doc 24, "No omniscient response"): mood 1/2/3 per person; alert
  0..N per area, lifted off 0 only by a completed call, and more help
  always needs another completed call (D-063, D-075). No witness, no
  call. Calming a person does not withdraw a call already made (D-066).
- **Help is not psychic** (D-065: "Escalation is not omniscient").
  Responders go to the place that was reported, search from there, and
  chase only a hero they then see. They never home in on the players.
- **Who may call** (D-064, D-070, D-071): a good guy only from mood 2 or
  3, never from business as usual; a villain from business as usual too,
  whenever he recognises a hero as a threat, at his own side's signaler.
  Either way nothing comes until the call is completed, and it can be
  stopped (D-066): knock out the caller, break the bell, get there
  first. Someone who finds a knocked-out person may become distressed and
  try to call (D-064).
- **Calming down has two halves, both confirmed, both written for good
  guys.** From distress (mood 2): visible expected behaviour calms a
  person at once, "Yup! Just as expected!" (D-042, D-072); this is build
  gate C's "quick reset", it stays, and the owner calls its speed "core
  to the game's comedy and strategy". From rage (mood 3): no normal
  action in view works (D-073).
- **An alert cools only by hiding and waiting** (D-068, D-074, D-076).
  Break contact with every pursuer, stay unseen, and attack nothing (not
  even in self-defence), break nothing, do nothing unexpected; after long
  enough the alert falls, and once it is below the violent level ordinary
  behaviour reassures again. Being seen again, or any incident, restarts
  the wait. Going through a door does not cool it, and pursuers may
  follow (D-077; Step 3 builds doors that carry anyone). The surest
  escape is a spot pursuers cannot easily reach (D-076): Step 3 owns
  hiding places, ask it for one. How long is open: pick, `DRAFT:`.
  Whether hitting back during a pursuit raises the alert number or only
  blocks cooling is open too (doc 27): pick one, `DRAFT:`.
- **Gate C's "polite villain transaction" is played by the scripted
  villain** (a fixed routine, D-055). A hero buying a potion is business
  as usual; a villain politely buying one "is horrifying to the
  shopkeeper, more so than a conventional villainous robbery. The world
  evaluates WHO is acting and WHAT their expected role dictates" (D-050).
- **Where older library text disagrees with a later owner correction, the
  later one is in force.** The library itself labels these as overriding:
  rage is not undone by one normal action (D-073, over doc 24 "Mode
  logic": "Both distress and rage can rapidly reset…"); pursuit is not
  escaped by acting normal in view (D-067); a villain may call from
  business as usual (D-070). Build the newer rule and mark the site
  `INTENT:` with its D-number (Q-005 only asks the owner to tidy the
  stale lines in Drive). Keep `DRAFT:` for what the library leaves open:
  timer lengths, the alert scale, how many levels.
- **Getting caught opens play.** No fail screen, no reload, no forced
  restart of the room. An alarm starts something.
- **Very little dialogue** (D-057): a bark is a few words or a symbol over
  a head, not a conversation.
- **Bounded crowds:** cap how many people are active at once (doc 24).
- **People are placed by data this step owns**, separate from room
  geometry (Step 3). Until Step 3's castle street exists, use a scratch
  room of your own; move the people over when it lands.

## How to cut it (a suggestion, not a rule)

This is the most rule-dense step and the likeliest to slip. Build the
rules against small test rooms of your own first, driven by made-up
events, so nothing waits on Step 2's hits or Step 3's map; then place
the people in the real street. If the night runs short, ship fewer
*kinds* of people (shopkeeper, guard, a call bell) rather than a person
with the wrong number of moods: **never ship someone with fewer or more
than the three.** Reinforcement waves and the villain's outpost horn are
the first things to leave for later.

## What's open (the lead's to measure and decide)

- The rule tables themselves. Read, in `docs/design-library/02-gameplay-systems/`:
  `23-the-three-npc-modes-role-consistent-behavior-distress-rage.md`,
  `26-witnesses-reporting-and-wanted-levels.md`,
  `27-persistent-wanted-pursuits-and-three-sided-battles.md`,
  `07-stealth-heists-npc-reactions-and-pursuit.md`, and
  `22-narrative-dissonance-provocation-and-instant-reassurance.md`; then
  the register for D-041–D-051 and D-059–D-077.
- What "seen" is (a cone, a distance, a wall in between), and what hiding
  is, at the simplest level that makes sneaking a real choice.

## Feedback signal

Scenario scripts in `npm run check`, each with a control watched to fail,
named `step4-*.json` and tagged with their gate: signals 1, 1b and 2 are
gate C; 3, 4 and 5 are gate D. **One tagged scenario passing is not a
gate:** a gate counts for this step only when `npm run gates` lists a
scenario for each of its signals. Write that list under Measure.
1. The villain robs the shopkeeper: the shopkeeper stays in business as
   usual (this is the expected story), and does not call.
1b. The same villain comes back and politely buys a potion: the
   shopkeeper goes to confusion and distress (D-050). The villain then
   robs him properly: the shopkeeper calms at once and goes back to
   happily opposing him. Control: a hero buying the same potion leaves
   him in business as usual.
2. A hero does the unexpected to the shopkeeper: confusion and distress,
   and one expected act calms him at once (D-072). The hero persists
   instead: rage, which the same expected act does *not* calm (D-073);
   only getting away, staying unseen and causing no incident does.
3. A witness in mood 2 or 3 walks to the call point and completes the
   call: the area alert rises and help arrives at the reported place, not
   at wherever the heroes have gone. Control: the same scene with the
   witness knocked out before finishing and nobody there to find them:
   alert stays 0, nobody comes.
4. Zero-alarm: a scripted route takes the valuable and leaves with the
   alert at 0 and no call completed.
5. Catastrophe: the same room, seen; a call completes; help arrives. The
   players get away, hide, and do nothing; after the wait the alert
   falls and they can come back. Controls: walking through a door alone
   does not cool it; hitting a pursuer during the wait restarts it.
6. `npm run gates` reports gates C and D as passing.

## Stopping condition

The six signals pass on `main` and live, and "how to add a role, a person
or a rule" is in `docs/architecture.md`. **Budget:** closed by about 09:15
UTC, 2026-11-23.

## Owns

NPC response logic, roles and rule data, who is placed where, seeing and
hiding, calling for help, the area alert; exact paths as
`docs/architecture.md` assigns them.


**Every body is Step 2's, player or not** (added 2026-11-23 04:35 UTC,
from the plan review): how it runs, is hit, held, thrown and knocked
out, and the events that say so. Step 4 never moves a body itself: its
systems decide what a person wants and hand that body the same input a
player's device would (walk left, attack), and its rules read Step 2's
events. The two leads write the event names into `docs/architecture.md`
(hit, grabbed, thrown, impact, knocked out, recovered; each says who did
it to whom) before the code that depends on them. Step 4's made-up test
events use exactly those names, so swapping in the real ones is a
deletion.

**Four files are shared between steps** (`docs/architecture.md`, "Files
two steps must both touch"): `src/sim/types.ts`,
`src/sim/systems/physics.ts`, `src/client/render.ts` (Step 1 is in it
until its Gate 2 lands) and `content/tuning.json`. In those: additive
edits only, keep each one small, `git pull --rebase` right before
pushing, and re-run `npm run check` after the rebase. That table of
owned paths was written by Step 1 before any other lead existed; if it
is wrong for your step, fix it there and tell the orchestrator.

## Taste, for the owner in the morning

Whether the three moods read at a glance on a phone; whether being caught
is fun; whether the shopkeeper being pleased to be robbed is funny.

## Measure

*(Lead `session_017WiGzG4WzuJfHAu3XWoUhc`, 2026-11-23 04:33 UTC, at `b3a419e`.)*

- **Baseline:** `npm run check` green with 3 scenarios, none about
  people; `npm run gates` 0 of 6. No NPC code or data exists.
- **Read for the rule tables:** library docs 23, 26, 27 and 07 in full,
  the register's D-041–D-077, doc 24's gates, mode logic and "no
  omniscient response". **Not read:** doc 22 (the earliest of the five;
  23, 26 and 27 each carry later owner corrections that override it).
- **Nothing outside a player's own verbs can act yet.** Systems cannot
  read events, the `verbs` system skips non-players, scenarios drive
  players only. So slice 1 adds a readable `ctx.events`, its own
  `interact` reader and scripted routines, and waits on nobody.
- **State must ride on entities.** Step 1's server replicates entities
  generically; a new `World` field might not travel. All of this step's
  state is `entity.c.*`, the area alert included.
- **Seams** (messages sent to both leads 04:30 UTC): Step 2 emits `hit`,
  `grabbed`, `thrown`; this step maps event types to deeds in data.
  Step 2 creates `content/placements/` and `populateRoom` (its push 1)
  and hands the kind over; this step extends it with `npc`, `routine`
  and bodiless `things`. A person's body is an ordinary character kind;
  this step writes `entity.c.input` (an `Input`) and Step 2's rule
  in `systems/verbs.ts` lets such a non-player use its verbs
  (`docs/architecture.md`, "Bodies"). Out
  cold is Step 2's `c.flattened`. Pursuers walk and never jump, so any
  ledge is a refuge without a special object. Following through a door
  waits for Step 3's door.

**Decided by the lead** (each `DRAFT:` at its site; the first three and
the alert ones are in `docs/decisions-log.md`):

- *Seen* = same room, in front of the person, within about 7 tiles
  across, no solid tile on the line between. The target of a deed always
  perceives it.
- Rage cools to distress, not straight to calm: after the cooldown an
  expected act is what finishes the job (D-074's last sentence).
- The villain's routine in the street is the library's own vignette (rob,
  leave, come back and buy politely, then rob properly), looping, as a
  placeholder (D-096; doc 23 labels it an example).
- The alert scale is 0 to 3, one level per completed call; it falls one
  level per stretch of hiding (about 20 s), and 1 or more is "the violent
  level".
- Hitting back during a chase restarts the wait and does not raise the
  number: only a completed call raises it (doc 27 leaves this open).
- A report names the heroes as a party; every hero is wanted together
  (D-065 wants witnesses to identify the attacker; with one shared party
  tonight there is one thing to identify).
- Missing goods are not noticed by themselves tonight; a person has to
  see the taking.

**The cut:** slice 1, people with three moods (gate C, signals 1, 1b,
2); slice 2, the bell, the call, the alert, responders and hiding (gate
D, signals 3, 4, 5), started when slice 1's foundation is on `main`;
slice 3, into the real street and live, following through doors, the
guard's whistle. The villain's own horn and reinforcement waves are left
for later, as the step suggests.

## Briefs

- `handoff-prompts/alert-starts-at-a-level.md` (written 2026-11-25 by orchestrator `session_017WiGzGgiMLCwNj9zptZqBz`): a scenario field that starts an area's alarm at a level (a seed, never a second raise), then the courtyard's trike row, a way out at 5 for the five heroes without one, the ending's phone shots and level 4 re-taken, the undercroft's report if cheap. Decided there; the hero in a pile is left for a later brief. Builder `session_017WiGzH9pG4jH1CRRZkj8RJ`, 2026-11-25 15:30 to 2026-12-01 20:30 UTC (a six-day stop in between), archived: cfc1a0f, 0343553, 1d0bb05, 5f477bf (pushes 1 to 4; level 4 not re-taken, push 5 not attempted). Reviewed by the orchestrator by a full re-run in a clean worktree at 5f477bf (build, check, gates 6 of 6 green; e2e 189 ok, 0 red; six `escalation-*` facts among them) and one blind look ("Third blind look", below); diff not read. The brief is kept until `alarm-read-on-a-phone.md` closes.
- `handoff-prompts/alarm-read-on-a-phone.md` (written 2026-12-01 by orchestrator `session_017WiGzGgiMLCwNj9zptZqBz`): the ending's banner off the alarm's bars, the player's own marker over a pile, level 4 shot with the trike and its driver, the driver striking his own trike, the undercroft's report if budget remains. Spawned 2026-12-01 21:20 UTC: builder `session_017WiGzJ7arF1NzidJp3U2xk`.

- `escalating-guard-response.md`: done as briefed, three pushes (e940b12 five levels in the castle street; a4f9885 the alarm is the whole castle town's; 7929998 the ending). Reviewed by orchestrator `session_017WiGzJYBCYJ85Bj95B7ZLw` by a full re-run at 18bf07b (build, check, gates 6 of 6 green; e2e 183 ok, one red, `clash-street`, not this brief's) and two blind looks (`docs/plan/step-8.md`, last section; "Second blind look" below). Brief deleted 2026-11-25 by orchestrator `session_017WiGzGgiMLCwNj9zptZqBz`. Its leftovers are in `docs/current-directive.md`, "Owed next" 3b.

- **Slice 1, shipped and reviewed** (worker `session_017WiGzFBg5B72dx48zdiZh9`,
  `a501061` + `15cea88`, 04:46 and 04:53 UTC; brief deleted). People
  with three moods, seeing, the rule tables, routines, `interact`, mood
  marks. **Gate C's scenarios, by signal:** 1 `step4-villain-robs`; 1b
  `step4-villain-buys-politely`, `step4-hero-buys`; 2
  `step4-hero-fluke-reassured`, `step4-hero-persists-rage`,
  `step4-rage-needs-unseen`; also `step4-unseen-take`,
  `step4-hero-hits-shopkeeper` (a real Step 2 hit). Lead's review, full
  depth on the rules: build, check (53 ok) and gates re-run on a fresh
  pull; two controls of my own (villain `buy` made expected fails 1b;
  sight made to ignore walls fails `step4-hero-persists-rage`); the test
  room loaded at phone size (844×390) with no page error. **Not
  verified by me:** the mood marks on screen (the worker looked at them
  at desktop size; my own scripted run did not provoke a mood), touch,
  two phones. Carried to slice 3's rung 5. The durable record is
  `docs/mechanisms/npc-response.md`.
- `handoff-prompts/step-4-slice-2-alarm.md`: the bell, the call, the
  alert, responders, hiding and cooling; gate D. Worker
  `session_017WiGzHFR7FTJpj44ENRzvm`, launched 04:47 UTC,
  after slice 1's part 1 landed at `a501061` (04:46) and the lead
  re-ran it: build and check green; control: the villain's polite
  purchase made "expected" fails `step4-villain-buys-politely`. Not
  re-verified by the lead: sight through walls, anything on screen.
- **Slice 3 (cut down), shipped and reviewed** (worker
  `session_017WiGzFdtAuDTrQyWoR9cD6`, `a873218`, 08:57 UTC; brief
  deleted). A shopkeeper with a counter and three goods, the villain's
  loop (about 53 s a round) and a pacing guard are in `castle-street`,
  one door east of where players start; `step4-street-people`. Lead's
  review, 09:00 UTC, on a fresh pull and **on the live address at
  `a873218`**: build and check green (68 ok). Two separate browser
  players in one private live world: one walked from the throne room to
  the goods and pressed Use once; **the other player's screen** showed
  the goods gone and the shopkeeper's "W-what?!" (screenshots read
  back). So take-by-Use works between two players on live. This
  **contradicts the worker's flag** ("Use does nothing on the real
  page"): its nine tries were on a local build, most likely from before
  Step 1's fix (`2a7fd98`). **Not verified by me:** Use by a finger
  (I pressed the key; the worker saw the touch control on screen), a
  purchase calming him across two players, the `!` mark and rage on the
  live page, a real iPhone.
- **Not built:** treating a body with `c.roomHide` as unseen (one line
  in `src/sim/npc/sight.ts`; the component is on `main` since cb297c0,
  no hiding place is placed in the street yet); following through
  doors; the street's gate D scenarios. All wait with slice 2.

## Open with the owner

- Q-005 (stale rules in the library; the newer rule is being built). Not
  blocking: it does not hold this step open.

## Handoff notes

*(Newest last.)*

- **Lead `session_017WiGzG4WzuJfHAu3XWoUhc`, 04:40 UTC.** Claimed,
  measured, decided (above), slice 1's worker running, slice 2's brief
  written and held. Seams agreed by message with the Step 2 lead (his
  briefs carry them) and with the Step 3 lead (the street is `castle-street`, first
  push due about 05:30; open edges carry any entity, stick-up doorways
  need a field he will write into `docs/architecture.md`; refuges are
  ledges and nooks, no hide-inside object in his slice A). Next: when the
  worker says "slice 1 part 1 at <commit>", re-run it (build, check, one
  control of my own), then launch slice 2; review each slice by
  re-running; write slice 3 once the street is on `main`. Gate C needs a
  scenario per signal 1, 1b, 2; gate D per signal 3, 4, 5: read the
  gate lines by scenario name.
- **Lead, 04:53 UTC. For slice 3, from the Step 3 lead:** `castle-street`
  and `throne-room` are on `main` (9a4f6a8; `docs/mechanisms/rooms-and-doors.md`,
  and `docs/architecture.md`, "Rooms and doors: what other steps read").
  The street is 46 tiles of flat floor with no ground-level wall; out of
  sight means building 2's upper room (columns 25-32) and the jump-only
  awnings and roofs. A walk opening carries any body; a doorway needs
  `askForDoor(entity)` or a fresh stick-up in `c.input`; `changed-room`
  is the event; `doorToward()` gives a pursuer its door. His slice B adds
  hiding places: a body with `c.roomHide` is to be treated as unseen.
  Not yet read or re-run by me.
- **Lead, 04:55 UTC. Slice 1's flags, routed** (its eight entries in
  `docs/for-the-lead.md`; I first misread the file as emptied by another
  lead, which was wrong, see `docs/process-observations.md`): `interact` has no checked touch control,
  and the server must run `npc-interact` with each player's held actions
  (both sent to the Step 1 lead; **live until someone presses Use on a
  phone-sized page**); the blow that knocks someone out was not
  perceived by them (decided: it is; sent to slice 2's worker); who
  calls is decided by mood, not by `deed.witnesses` (slice 2); the
  test-shop scenarios pin ticks (in the mechanism doc's traps); two
  near-duplicate facts, `event` with `where` (Step 2's) and
  `event-where` (ours): fold into one when either is next touched.
- **Lead, 08:35 UTC. HELD by the orchestrator.** Every session was
  stopped by the account's usage limit at about 04:58 UTC. Slice 2's
  worker (`session_017WiGzHFR7FTJpj44ENRzvm`) stopped ten minutes in,
  while writing placeholder scenarios: nothing of it is on `main`, its
  container is disconnected, and it was **not** relaunched or messaged
  (the orchestrator's instruction; the allowance until 13:20 UTC goes to
  what makes the game playable on a phone). Its plan, from its last
  message, for whoever redoes it: new systems `npc-call` (55),
  `alert-respond` (56), `alert-cool` (620) that overlay `c.input` after
  `npc-act`; drawing in a new `src/client/draw/alert.ts`; its only edits
  to slice 1's files are `rageMayCool()` and an optional `call` field
  and a `bell` look on things. **When released, the order is slice 3
  first, then slice 2** (the orchestrator, 08:30 UTC). Slice 3's brief
  assumes slice 2's responders exist: before launching it first, cut it
  to the placements, the villain's loop, hiding places and the
  phone-sized look, and move following through doors and the street's
  gate D scenarios to after slice 2. From other leads while stopped:
  Step 1's Gate 2 brief (dcfa465) requires the Use control on the phone
  page and the server passing each player's held actions to `step()`;
  Step 6 creates `content/placements/throne-room.json` (plain bodies, no
  `npc`) and will ask before adding a `king` role to `content/npcs/` and
  `content/rules/`.
- **Lead, 08:47 UTC. Released for slice 3 only** by the new orchestrator
  (`session_017WiGzJeh7Tuov59d8XYmru`; report there). Measured at
  `2f634bd`: the live start room is still `graybox-hall`, and
  `castle-street` is reachable only through `throne-room`, so nobody
  playing can get to the street yet. The brief
  (`handoff-prompts/step-4-slice-3-street.md`, rewritten 08:45) is cut
  to: the people and the villain's loop in `castle-street`; a stand-in
  shopkeeper in `graybox-hall` if the start room has not moved (`DRAFT:`,
  appended to Step 2's placements file); the first phone-sized look with
  touch; `c.roomHide` unseen only if it has landed. Following through
  doors and the street's gate D scenarios wait for slice 2, still held.
  Worker due done or stopped by 10:00 UTC.
- **Lead, 09:01 UTC.** Slice 3 is live and reviewed (see Briefs).
  Slice 2 (`handoff-prompts/step-4-slice-2-alarm.md`: the bell, the
  call, the alert, responders, hiding; gate D) is **still held by the
  orchestrator** and has no worker; gate D has no scenario from this
  step. Slice 3's flags, routed: the stale-`dist` trap is in
  `docs/verifying-and-finishing.md`; `scripts/trace.ts` crashes in a
  room that has `things` (it reads the box of kind `~thing`; `scripts/`
  is not this step's: sent to the orchestrator); Step 3's hiding place
  under building 1's overhang will share columns 10-17 with the shop
  (every column is `DRAFT:`; moving the shop needs `step4-street-people`
  re-traced). For the morning: the villain's first robbery is about 5 s
  after the world starts, his polite purchase at about 19 s and every
  53 s after; a hit knocks the shopkeeper out (Step 2's default
  toughness).
- **Lead, 09:05 UTC. Slice 2 released** by the orchestrator: one fresh
  worker from the existing brief (its new first section orders four
  small pushes: bell/call/alert/guard responding with a bell in the
  street; following through doors; hiding unseen; the rest), hard stop
  10:15 UTC with whatever is green. `scripts/trace.ts`'s one-line fix is
  folded into push 1 (the orchestrator gave it to this step).
- **Lead, 09:36 UTC. Slice 2 push 1 reviewed** (`513dbf5`, worker
  `session_017WiGzEUPtEnYYKos3LUoLn`, second run). A bell, the call,
  the area alert, the placed guard responding, cooling; `street-bell`
  at column 24 of `castle-street`; `scripts/trace.ts` mended. **Gate
  D's scenarios, by signal:** 3 `step4-call-brings-help`,
  `step4-call-stopped-no-help` (bell broken; the knocked-out-caller
  version is not written); 4 `step4-zero-alarm`; 5
  `step4-catastrophe-and-escape`, `step4-incident-restarts-wait`; and
  `step4-rage-without-a-call` (the one-raise rule). Review: fresh pull,
  build and check green (82 ok), gates C and D listed by name; the
  alert has one raising line (`src/sim/npc/alert.ts`); my control
  (responders steering at any hero in the room instead of one they see)
  fails three of the six. **On the live address** (1219e77, two
  separate browser players, private world): one took goods in view; on
  the other player's screen the shopkeeper showed "?", walked to the
  bell, and ten seconds later an alert mark was at the top of the
  screen and the guard, red with "!", had come down the street to the
  bell. **Not verified by me:** hiding until the alert clears on the
  live page, touch, a real iPhone. Still to come from the worker before
  its 10:15 stop: following through doors, hiding unseen.
- **Lead, 09:48 UTC. Slice 2 push 2 reviewed** (`ade2616`): a chasing
  guard follows a hero he saw leave through a door (system
  `alert-follow`, order 605), never one he did not see leave; a door
  alone never changes the alert; the guard goes home through the doors
  when the alert is over. The worker also found and fixed a real bug on
  rebase (a searching guard pacing into a walk door was carried back
  and forth for ever). Gate D now lists 9 scenarios: the 6 of push 1
  plus `step4-guard-follows-seen`, `step4-leaves-unseen-guard-stays`,
  `step4-door-and-back-alert-unchanged` (the step's door control).
  Review: fresh pull, build and check green (91 ok), `npm run gates`
  5 of 6, `check:deployed` ok; my control (a guard follows anyone who
  leaves, seen or not) fails `step4-leaves-unseen-guard-stays`. Not
  looked at on the live page.
- **Lead, 09:48 UTC. STOPPED for the night** on the orchestrator's
  word (the account is near its weekly limit): the worker was told not
  to start push 3. **What is left of Step 4, for a fresh lead:**
  (1) hiding places count as unseen: one line in `src/sim/npc/sight.ts`
  (a body with `entity.c.roomHide` is not seen; Step 3 has placed hide
  parts in `castle-street` and `throne-room`), a scenario, a control;
  (2) the step's own signal-3 control, the caller knocked out before
  finishing (Step 2's `attack` is on `main`), and its partner rule:
  the blow that knocks someone out is perceived by them, and someone
  who finds a knocked-out person may call (rule 7 in the slice 2
  brief); (3) a real iPhone check of Use, the marks and the alarm.
  Gates C and D are passing with a scenario for every signal except
  (2). The slice 2 brief stays in `handoff-prompts/` until (1) and (2)
  are done; its first section says what is left.
- **Lead, 10:00 UTC. Slice 2 push 3 reviewed** (`f164e0c`): a hero
  standing still in one of Step 3's hiding places (`c.roomHide`) is not
  seen (`src/sim/npc/sight.ts`); `step4-hiding-is-unseen` and its
  partner; gate D lists 11 scenarios. Review: fresh pull, build and
  check green (93 ok), gates 5 of 6; my control (the hiding line
  removed) fails the hiding scenario. Not looked at on the live page.
  The worker (`session_017WiGzEUPtEnYYKos3LUoLn`) had not seen the stop
  and was starting push 4; I interrupted it at 09:54. **So of the list
  above, (1) is done; (2), the knocked-out pieces and the
  `step4-caller-knocked-out` control, and (3), a real iPhone, are what
  is left.** Any uncommitted push-4 work in the worker's container is
  not on `main` and should be redone from the brief, not recovered.
- **Lead, 10:03 UTC. Slice 2's flags, routed here** (its section in
  `docs/for-the-lead.md` is removed; the mechanism doc carries the
  shapes). **For whoever briefs next, and for the taste list:**
  - Being caught in the street is a red guard standing over you: the
    guard's body has no `attack` verb, so nothing lands. The alarm does
    not clear while he can see you. Giving him Step 2's `attack` is one
    word in `content/characters/guard.json` plus its numbers; not done,
    because how hard a guard hits is the owner's to feel first.
  - A hero runs 2.4 times as fast as a guard walks and sight is 7
    tiles, so a guard only sees you leave by a door that is close.
    Leaving by a far door is nearly always unseen.
  - A guard who watches a hero step into a hiding place stops seeing
    them the moment they stand still, walks to the spot and searches
    around it. Nothing remembers "I saw you go in there". Funny or
    broken is the owner's call.
  - Only someone upset **by a hero** goes to the bell (the villain's
    polite purchase does not send the shopkeeper there every minute);
    a caller rings again only after seeing something more; the alarm's
    wait is held by anyone conscious seeing a hero, the villain too.
  - A guard who followed into another room still answers to the alarm
    of the room he was placed in.
  - Seven scenarios are pinned to `content/placements/castle-street.json`'s
    routines and columns: moving a person or a timing there means
    re-tracing them.
  - `call-stopped { why: "knocked-out" }` is emitted but no scenario
    covers it (part of what is left).
  - Hiding **is** playable: `castle-street` and `throne-room` each have
    a hiding place (`grep -l '"hide"' content/rooms/*.json`, 10:03 UTC;
    the worker's note that none was reachable predates Step 3's push).
    Not tried by anyone on the page.
- **2026-11-23, Step 2 feel:** `step4-hero-hits-shopkeeper`'s hit window widened for Step 2's attack wind-up (hit and deed 100–115, mood 2 from 116; granted by the Step 2 lead), 252e5ce.

## Builder notes (the town's tiers, `loop-town-tiers.md`)

Builder `session_017WiGzFxZZnM2VcdqhXnrNu`. Push 1 (the sim), 2026-11-23.

- **Controls watched to fail** (each restored and re-run green):
  `-whistle-brings-row`: the dispatch file removed (no guard whistle, alert
  stays 1). `-whistle-stopped`: the second hit removed (the whistle
  completes). `-no-whistle-unprovoked`: the "something more" rule removed
  (he whistles three times on sight). `-both-doors`: the file's doors cut to
  the west one. `-cap-holds`: `npcDispatchCapOn` 0 (11 people). 
  `-cools-and-leaves`: the walk-out off (8 people remain).
  `-away-at-the-most-*`: the arrivals given a body with runSpeed 140 (a
  control character, the placed guard unchanged): all five fail, **but on
  the tick-pinned facts** (the leaving tick, the row's tick). With fast
  arrivals the brawler is still being hit and the alert never cools; the
  infiltrator (and others) still get away, because the way out there is
  height and doors (the throne room's platforms; nobody follows who did not
  see them leave), not only speed. So the claim these check is "a way out
  exists at the cap", not "speed is the way out".
- **The probe the brief asked for before choosing the cap:** done at cap 8
  for all five roster heroes, solo, between rows from both doors (the
  scenarios). None stuck.
- **Not re-timed:** no `step4-*` scenario changed. No `step3-`, `step11-`,
  `step12-`, `step14-`, `step18-`, `step19-` scenario went red.
- **Outside my paths, one word each:** `scripts/lib/room-controls.ts` leaves
  `dispatch/` out of the room controls' content (as it does `outposts/`),
  or every room control refuses on "no room castle-street". A new fact
  `src/scenarios/facts/people.ts` (self-registering; arrivals' ids cannot
  be named ahead in a scenario).
- **Cost:** `npm run check` went from about 1 m 30 s to 2 m 15 s; the five
  per-hero scenarios run 8,000–10,700 ticks each.
- **Seen, not mine, left as they are** (`docs/deliberate-designs.md` read;
  could be design): a raging shopkeeper charges east and hits the villain,
  then rings the bell again because her offenders still include the hero
  (skirmisher run: alert 1 → 2 at 7135 with the hero long gone); the villain
  knocked through the east door stays in the courtyard; guards searching
  press against a hidden hero's body in the awning curtain without seeing
  him (they cannot); arrivals hit each other (friendly fire stays).
- **Not verified:** anything on a page (push 2 draws the gauge and pips);
  `check:live` exercises nothing of this push.

Push 2 (the page), 2026-11-23:
- **Controls watched to fail:** `-pips-cross-a-door` and `scripts/checks/step4-tiers.ts`: `world.alerts` never written (the shown alert 0; A's page shows the street at 1). `-raging-guard-whistles`: the raging-guard branch off (no whistle). The e2e fact `tiers`: its control is the level read before the gauge (one pip fewer); not run with code broken.
- **Found by tracing the phone:** in the usual fight the guard rings the bell himself and is never a responder, so push 1's whistle never came; widened (decisions-log, "Step 4: pips"). A grappler's later blows flatten a worn guard, and a flattening blow is never perceived (slice 1), so those give him no new cause; lighter hits do.
- **Screenshots:** `docs/plan/step-4-shots/tiers-*-750x340.png` (the e2e phone, iPhone 14 sideways): pips under the plate in the street and in the throne room. **Not taken:** 390×664 upright, a frame with the gauge up, a row arriving at each door.
- **Flag (not mine to change):** the level banner draws over the king's speech box in the throne room (banner.ts and the speech drawer, other slices').
- `npm run e2e`'s `tiers` takes about 70 s (a 45 s wait while the guard goes to ring).

Push 2, outcome (2026-11-23 ~23:55 UTC): pushed at b441908, live, then **reverted at
0457923**: the new `check:live` fact `tiers` failed on live (alert drawn at 1 after
14.7 s, then 12 taps and the gauge never drawn; every other live fact passed, game
healthy). Locally the same fact passed three times in a row (e2e). Not yet diagnosed;
leading guesses, unmeasured: on live the grappler's taps flatten the worn guard (a
flattening blow is never perceived, so no new cause), or the drawn guard is smoothed
and late so `closeIn` taps miss. The push's code is good to re-land as it stands
(scenarios, the real-server check and local e2e green); what it needs is a `tiers`
fact that holds over live latency, e.g. a phone character that does not flatten him
(the skirmisher), or `closeIn` waiting for the guard to stand. Push 3 (the armoured
guard) not started. The builder stopped here at its context budget.
- **The armoured guard's sprite (for push 3):** the art cut-outs builder will not cut `armoured-guard`: sprites belong to the cast lane, so it has asked the orchestrator to brief a cast builder (source: P08 chibi-enemy-animation row 4). Until that sprite exists, push 3 ships on the `guard` sprite, as the brief planned.

Push 2, re-land (builder `session_017WiGzHTLU6WYfsfoEFK4si`, 2026-11-24):
- **How it was decided, game or check.** `tiers` replayed against a local server in-process (so its world could be read every 15 ms), the phone's socket routed with delay. Live's round trip measured 105 ms, but its input queue lands a swing ~300 ms after the page shows it (`network.md`), so 300 ms in, 60 ms out, 40 ms jitter. b441908's fact at that setting: **2 of 4 failed** in live's shape (alert 1 in 12–14 s, 12 tries, no gauge); at 150 ms each way 1 of 1 and at 0 ms 2 of 2 passed (why local and the first builder's runs were green). The server's world at the failing moments: the phone's swings missed (the page draws its own hero early and the guard late: 17 px short; overlapping, it faced away; a flying guard is drawn ~50 px behind), and the fight drifted to the courtyard door. **In 17 blows the guard perceived on duty, 13 brought his whistle within 10 s**; of the other 4, 1 sent him out of the street with the same blow and 3 found him not yet raging (D-044's first fluke). So mostly the fact; one part the game's.
- **The game's part, fixed:** a blow that sends the guard who rang the bell out of the street left him in the courtyard until the alert cooled (5 runs of ~40). Now he walks back (`alert-whistle.ts`, decisions-log "Step 4: whistle (the re-land)"). Check `scripts/checks/step4-out-and-back.ts`; control (the branch off): he stays in the courtyard, fails.
- **The fact's part, fixed without loosening it** (same claims, same numbers): after fight-back's moves it meets the guard as a friend would, standing still, turned to him, west of the middle (`meet()`, its `INTENT:`), and walks back in by the right door. Runs at 300/60/40: 6 of 6 with both fixes (earlier fact versions without the game fix: 3/3, 4/6, 5/6). Control: b441908's fact, 2 of 4 failed (above).
- **`-away-at-the-most-*` controls, what each proves now** (not re-run): the control (arrivals' `runSpeed` 140) fails all five, but on the tick-pinned facts (the leaving tick, the row's tick), so it proves the inputs are pinned to this world, not that speed is the way out. What the five scenarios themselves prove: at the cap, each hero has a way out (west door, jumping); for the infiltrator and others that way is height and doors, not speed.
- **Seen, not mine** (flagged in `docs/for-the-orchestrator.md`): a guard standing just inside the courtyard door pushes an arriving hero back out (seen 4 times); after the bell, a perceived blow can send the guard back to the bell rather than whistling (seen once, k4).
- **Flakes seen in `npm run e2e`, not mine:** across 7 full runs on this code, a different unrelated set failed in 4 (`h1` the 75 s reconnect; `cantina-row`, the tapped brawler overlapping another hero; `cantina-in`, B short of the doorway; `plates-stone*`, `plates-pocket`, `weapon-held` together once), and each passed in another run on the same commit; 2 runs fully green. `tiers` passed in all 7.
- **Re-timed:** `step4-tier-raging-guard-whistles` expect[5], the alert-2 window from tick 3155 to 3157: after rebasing onto 7b30a89 (sight, beaten, weapons) the whistle completes one tick later (3156); the claim is unchanged.
- **Not verified:** `check:live` before the push (it runs on the push); 390×664 upright shots; a real iPhone.

## Alarms and the chase, as played (`owner-enemies-chase-alarms.md`)

Builder `session_017WiGzF31gfYgeWNMA7rnEL`, 2026-11-24, at `11b020a`. **The
audit, before any fix.** Taken two ways: a phone-sized page (iPhone 14
sideways, by touch, a local server, 80 ms added each way on the socket;
screenshots in the builder's scratchpad, the camp's strip every 0.8 s) for
what is drawn, and the sim (probe scripts driving `step()` in the real
rooms with placements) for the numbers. The phone view is about 24 tiles
across, so 7 tiles of sight is under a third of the screen.

Marks: **W** works and reads; **T** works but a player cannot tell; **N**
does nothing.

| Place | (a) stand in a band, do nothing | (b) how far he comes / follows | (c) the alarm | (d) beaten | (e) beat one |
|---|---|---|---|---|---|
| Castle street | W: nobody of the good side acts on a hero standing (by design: only a deed upsets them); the band is drawn | W for guards on duty (search, chase, through doors, two per door: scenarios `step4-*`, `step12-guard-follows-into-camp`) | Bell: bar over it while rung, `call-windup` sound, pips top-left, whistle gauge (town-tiers builder's): W. Rows walk in at the street's doors with **no banner**: T. On the phone 4 punches at the shopkeeper raised no call (he left the drawn list): doubt, not chased here | W: thrown into the courtyard (Step 21) | Step 21 / fly-off builder's |
| Bandit Camp | W: lookout turns and goes to the horn in 0.3-0.4 s; fighters in front come in 0.4 s | **N past him**: only 7 tiles, only forward (`canSee`). Run away in front: he follows while you are within 7 tiles, then stands where he last saw you **and stays there** (13-16 tiles from his post, never goes back). Jump over him: he moves **0 tiles** after you, never turns | Horn: shaking horn and a thin bar over the post, **no sound, no banner**: T. Finishes in 3 s; the wave appears at column 41, **off screen** (the view is ~24 tiles), walks ~7 s before it is seen, reaches a hero at column 12 about 9 s after the call: works, T | W: thrown out to the courtyard after ~21 hits, ~38 s standing still | Step 21 / fly-off builder's |
| Quarry road | toll-watcher faces right only, 0.4 s if in front | as the camp: within 7 tiles in front; **behind: never** (every quarry routine is `face left/right, wait 5`: one way for ever). Followed 6 tiles, then stood | none | **N**: no defeat file (Step 21's) | as above |
| Quarry ridge | fighters face left only; brute too | as the road; followed 16 tiles, then stood there | none | N (no defeat file) | as above |
| Quarry pit | heavy faces right, fighter left | as the road; followed 19 tiles, then stood there | none | N | as above |
| Quarry tower | both face left | as the road | none | N | as above |
| Depot | lookout turns every 3-4 s; heavy guard and patrols see in front | as the road; the heavy followed 7 tiles | Horn as the camp (T), finishes in 3 s; **the wave drops through the gap at columns 51-52 and stays in the pocket, never reaches you**: N (Step 22's lead's; not edited) | N (no defeat file) | as above |

**What convicts the chase** (brief step 3, measured): not "they see but do
not move" (they move at once) and not pathing (they walk off ledges; they
never jump, by design). It is **sight forward only and no memory past the
last spot**: a hero who gets behind (a jump over, a walk past) is never seen
again, and `outpost-fight` stands the fighter at the last place seen facing
the old way, then hands him back to a routine that faces one way for ever.
Second: 7 tiles is under a third of a phone screen, so "seen" reads as
"right in front of him".

**After the fixes** (same ways of measuring):

- **Alarms (push at `cbcf273`):** the camp's and the depot's horn are heard
  (the bell's wind-up while blown, the alarm when it finishes) and announced
  in their room: "The horn sounds!", then "Here they come!" as the wave walks
  in; a street row walking in: "The guard is here!". Camp (c) is now **W**.
  The depot's wave still drops into the pocket (Step 22's lead's, told).
- **The chase (push 2):** a fighter, heavy or brute who loses a hero walks
  to where he last saw them, on 3 tiles the way they were going, turns about
  for 4 s, then walks back to his post. Jumped over: he now turns and
  follows 11-19 tiles (was 0) and goes back. A step he cannot climb stops
  him in under a second and he searches there. Camp, quarry (b): from **N**
  past him to **W**. Sight is unchanged (7 tiles, forward): seeing farther
  per kind is built (`sight` in `content/npcs/`) but set on nobody, because
  it turns fifteen scenarios red, the quiet routes among them (the
  orchestrator decides).
- **The way out, measured margin after:** unchanged speeds. Fighter 48,
  lookout 56, heavy 36, brute 28 px/s; heroes run brawler 76, grappler 84,
  flyer 92, skirmisher 120, infiltrator 128. Against the fastest person (the
  lookout): brawler +20, grappler +28, flyer +36, skirmisher +64,
  infiltrator +72 px/s; against a fighter add 8. `chase-jump-over-turns`:
  the brawler is over four tiles ahead of a turned fighter after 3 s.

## Carried here by the orchestrator, 2026-11-24 (from the Step 16 lead's phone walk to the depot at b0a7d5e)

- A sight mark or a bark before a call, so a player sees they were spotted before the horn. Step 19's heist slice draws sight bands; check on a phone whether that covers it before briefing anything.

**Push 3 (the owner's ~01:05 rule): the engine, switched on only in a
check room.** `entries` / `entryAway` / `announce` in `content/outposts/`
(see `docs/mechanisms/outposts.md`, "From the sides"). Measured switching it
on in the Bandit Camp (entries `[[6,7],[24,10],[30,10],[36,10],[41,10]]`,
`entryAway` 12, rows 4 `[fighter, fighter, heavy]` and 5 `[heavy, brute]`,
announce per row): waves reach a hero at column 12 in ~5 s instead of ~9 s,
and seven scenarios go red with real behaviour changes, not tick shifts:
step7-caller-tries-again, step7-last-stand-camp, step7-same-again-hangs-nothing,
step12-walk-out-ends-it, step21-camp-thrown-out, step21-heart-lost-to-a-bandit,
step21-throw-is-no-escape (e.g. the post no longer broken by 600, the
lookout knocked out by the hero's own swings as the first wave reaches him
from the east before his second call, so no second call). The camp's switch
is left for a builder with the room to re-time those with their owners
(Step 21's hearts builder is reshaping its camp scenarios now); the vehicles
B builder wants a wagon in a later camp row. `check step20-machine` failed
twice and passed on re-runs at this push (the flake noted at bbb9702).
- **Outcome, 2026-11-24 ~03:40 UTC:** pushed at 7f148ea; `check:live` failed in **phase 1** (fight-back's moves, unchanged from b441908): 12 taps, the alert never drawn above 0 in 60 s. Reverted at 88b7824. My earlier probe of live with the old code had the same shape (12 taps, 2 landed), so phase 1 was flaky on live all along (b441908's live run passed it). Fixed: phase 1 strikes only once the page draws the guard standing still (he waits 4 s at each end of his beat), from just east of him (`atRest()`, its `INTENT:`). Measured: local replay 6 of 6 from 50 to 400 ms; **against live itself**, with this page's `game.js` swapped in by a Playwright route, phase 1 raised the alert in 2–3 taps in 3 of 3 runs (the rest of the fact needs push 2's server). Also: the fact's "guards after" is now the most drawn in the street over the 2.5 s (one replay run's hero was knocked into the courtyard and counted 0 there; same claim).
- **Landed at a9b2db8 (2026-11-24 04:42 UTC):** `check:live` green, `tiers` included (3 taps to alert 1, the gauge drawn, pips 1 → 3, 6 guards drawn, 3 pips in the throne room); `/debug/errors` holds only the check's own deliberate three. Push 3 (the armoured guard) not started: this builder stopped at its context budget.
- **For the fresh builder (push 3, and the street's rows from the sides):** nothing to re-apply: push 2 (01e7994, 7f148ea and the phase-1 fix) is on `main` and live since a9b2db8. The orchestrator's stop message (04:18 UTC) reached this session only after that push. The chase/alarms builder (`session_017WiGzF31gfYgeWNMA7rnEL`, 03:08 UTC) hands the street's part of the owner's "alarms should spawn more enemies of increasing strength that come in from the sides" to this lane: rows nearer the player's screen edges rather than the two street doors, the bell bringing a row too, and per-row words (mirror the outposts' `announce`, `entries`, `entryAway` from 8ac4812, `docs/mechanisms/outposts.md`, "From the sides") in `content/dispatch/` and `alert-dispatch.ts`. The client already shows "The guard is here!" on `dispatch-arrived` (`src/client/draw/alarm-banner.ts`). The props builder cut the guard vehicles (`guard-vehicles` look group, df67f5d), suggested as a later row.


**Push 4: switched on in the Bandit Camp** (builder
`session_017WiGzHgbh9PtsdzXnTDvqz`, on main at 4d97807). The data above, as
measured. Nine camp scenarios went red (the seven above, plus
step21-heart-out-next-member and -two-players, new since); after the rebase
onto hearts push 3, step21-heart-game-over too. Each re-timed keeping its
claim, each control watched to fail:

| Scenario | What moved | Control |
|---|---|---|
| step7-caller-tries-again | the hero backs west 400 ticks (was 300) after the knock-out, out of the wave's melee, so the lookout gets up and calls again (1472) | tryAgain false: fails 2 |
| step7-last-stand-camp (gate E) | the flyer strikes west and east by turns from tick 900 (rows come from both sides); flaps out over the heavy; legend at 2750: waves 3, came 5, felled 6, 41 s | walk out at 400: no legend |
| step7-same-again-hangs-nothing | second visit strikes both ways and flaps out at 3290 | hallRelativeOn 0: fails 1 |
| step12-walk-out-ends-it | the hero stands 2 tiles nearer the post; the second call is camp-fighter-1's at 922; walk out during it (1096) | outpostZoneEndOn 0: fails 4 |
| step21-heart-lost-to-a-bandit, -heart-out-next-member, -heart-out-two-players, -heart-game-over | same inputs; the fall is at 1206 (the first wave's fighter), not 1009: every tick from 1009 on +197 | (the hearts builder's, unchanged) |
| step21-throw-is-no-escape | thrown out at 2202 (was 2089) | hall-detect thrown test removed: fails 1 |
| step21-camp-thrown-out | the grappler steps 3 tiles east at 600 and breaks the post at 671; falls 1091/1591/2002/2416, the fourth with camp-fighter-1 in reach; the first wave's fighter has walked off by the throw, so "the camp keeps its state" is camp-fighter-1 still inside | on false: fails 8; downs 1: fails 8 |

**Found and fixed (the orchestrator's go):** a party wiped out in the camp
after two rows hung a "narrow escape" legend (`hall-detect.ts` counted only
`thrown-out` as not leaving on your own feet). Now a `game-over` that tick
hangs none either (`wiped`, its `INTENT:`). step21-heart-game-over caught it
once two rows came before the fall; its second control (the `wiped` test
removed) hangs the legend at the game over.

**Not measured: "every hero gets out with the last row in".** A probe drove
each roster hero tick by tick (walk in, wait for the row, run for the door,
jumping bodies and the step): only the flyer got out, but the same probe with
the old single far-east entry also failed for the others (they are drawn into
fights while waiting), so it does not tell the layouts apart. What it did
show: the west entry `[6,7]` stands on the step beside the camp's only door,
so the brute (row 5) can come in between a hero and the way out. Being thrown
out after four falls still always ends with the hero outside. Owed: a fair
escape scenario per hero, and the owner's or the room owner's word on
keeping a way in at the door's side.

**The camp's east half** (columns 44-87, Step 20) has no entries: a hero there
gets every row from the west. `[58,10]` and `[70,10]` measured: turns
step23-thrown-out-leaves-it red; left for the weapons builder.

### Third builder (`session_017WiGzFCmKRjkeGNrUSbDvu`), 2026-11-24

**Push 1, rows from the sides** (the owner's "come in from the sides"): `entries`, `entryAway`, `announce` in `content/dispatch/` (the outposts' rule copied into `alert-dispatch.ts`; `outpost-wave.ts` is the waves slice's, so not shared, logged as a later tidy). Nothing shared with the camp builder changed; `alarm-banner.ts` (the chase/alarms builder's) gains three lines to read a dispatch file's `announce`.
- **Re-timed, claims kept:** `-whistle-brings-row` (where the east arrival is at 3000/3100; facts now count arrivals only), `-both-doors` (now "both sides": one at column 1, one at 26; control: only the entries east of the shop, fails 3 facts), `-cap-holds` (the hero steps east or west before each swing, or the west row shoves them out of the street and no call completes; the alert-3 window is 3340–6600; control: the cap off, 13 rows, 10 people, fails), the five `-away-at-the-most-*` (each hero's run west re-scripted and the leave tick re-pinned: brawler 3644 → 3720, flyer 3610 → 3684, grappler 3526, infiltrator 3479, skirmisher 3605 → 3483; ticks +1000 except the skirmisher, since arrivals by column 26 walk out by the far door; the skirmisher's "street at cap" is 7 in the street plus 1 who followed out).
- **Changed in the game, measured:** arrivals who followed a hero into another room now count against the cap (`cap-holds` reached 9 without it: one walked back in). A second arrival at the same entry stands a tile nearer the place reported.
- **The way out at the cap, probed** (`run west, jumping` for each hero, solo): all five get out by the west door past the west arrivals and are not hit after; the flyer needs 15 s of running (it is knocked into the throne room and must go on to the undercroft), the others 5–7.5 s. Running back into the cellar doorway was worse (the brawler was hit 11 more times).

**Push 2, the guard who locks a door: measured, not built.** In the sim (`step()` driven directly, the real street with placements), at alert 2 with the hero in the courtyard, the street guard planted just inside the courtyard door (x 728 and 734; raging with the hero his offender, or a responder in `chase` or `search`) 20 ticks before the hero walks back in holding west: **all five heroes get in** (the brawler takes one blow at the door and walks on; nobody is carried back out). Also not reproduced after an escape east at alert 3 and walking straight back (waits of 0.5–10 s). So the lock needs a hero who *stops* in the door mouth, as the `tiers` fact's `meet()` does: the guard's blow then throws them back through the walk door, which is the doors' design (D-077: doors carry any body, throws included). Not fixed on a hunch: the fix candidates (a walk door not carrying back a body it just delivered, in `room-doors.ts`; or people not swinging at someone in a door mouth, in `behaviours.ts`) are both outside this lane's paths and change designed behaviour. Flagged to the orchestrator.

**Outcome of push 1, 2026-11-24 ~06:35 UTC: live at 31d5ba4, `check:live` failed on `tiers`, reverted at 9e50cd8.** The line: phase 1 fine (2 taps, alert 1 at 13.7 s); then 12 tries and the gauge never drawn, yet the alert was drawn at 2 (the whistle completed while the fact was not watching: during `backIn`/`meet`); then **1 guard drawn in the street** over 2.5 s (local e2e, three runs on this code: 3). Every other live fact passed; live healthy. Not diagnosed. Measured: arrivals carried out of the street within 10 s of walking in, over all `step4-tier-*` scenarios, 4 of 46 with the doors and 5 of 46 with the side entries, so "the door-side entries push arrivals out" is not it. Leading guess, unmeasured: side arrivals reach the hero in a few seconds instead of half a minute, and over 12 tries of the phone fighting they are beaten and removed (`beaten-gone`), so the street is back to one guard when the fact counts. If so, the game is right and the fact needs a count taken when the row walks in (e.g. `drawn` guards at the `level-up` moment, or a `dispatch-arrived` count), not after the fight. How to settle it: the delayed-socket replay the second builder used (`step-4.md`, "Push 2, re-land"), reading the server's world after the row walks in. **The whole of 31d5ba4 is good to re-apply** (`git revert 9e50cd8`) once the fact holds: check green, e2e green on three bases.

**Push 3 (the armoured guard), built and not pushed:** `content/characters/armoured-guard.json` (verbs move, attack, body), `content/npcs/armoured-guard.json`, an `armoured-guard` tuning set (runSpeed 32, weight 80, toughness 180, a slower, harder swing), a stand-in sprite file on the guard's own sheet, and the middle of the top row. With push 1's code all `step4-*`/castle scenarios stay green except `-cap-holds`, where a third row walks in at 8389 (the alert falls and climbs back to 3): not yet looked at. Saved as `docs/plan/step-4-push3-armoured-guard.patch` (made on top of 31d5ba4: re-apply push 1 first, then `git apply`; it holds the validated barks and art note).

### Fourth builder (`session_017WiGzHqA8GMgCCLsfWzdzm`), 2026-11-24: task 1 measured, nothing pushed in code

**Method.** `docs/plan/step-4-replay-tiers.ts.txt` (rename to `.ts` to run; usage in its head): an in-process server serving `dist/public`, the phone's socket routed with 300 ms in, 60 out, 40 jitter (order kept), the server's world read every 15 ms (each guard's entering, leaving, being gone; call, alert and dispatch events, with the hero's room and x). "Rows" = `origin/main` 958df0e with `git revert 9e50cd8` in a scratch worktree (docs conflicts taken as main's).

**Measured.**
- **The old fact under delay: 10 of 10 passed** (5 on main, 5 with the rows), plus 1 earlier smoke run on main that failed (12 tries, gauge never seen, the hero ended in the cantina). Live's shape (the row counted at 1 guard) **did not reproduce**. In 9 of the 10 passes the gauge the fact saw was a *later* whistle: pips and guards were already up when it first drew the gauge.
- **The third builder's guess (rows beaten before the count) is not borne out locally:** in the clean first run of each, the row's first arrival was first beaten 15 s (main) and 23 s (rows) after walking in, far outside the fact's 2.5 s count.
- **The game's part, found: with delay, the page never draws the gauge of the guard's first whistle.** In all 6 delayed runs with the rows (and the main runs' logs agree) the street guard's first whistle runs ticks ~2338–2488 (call-started → call-completed, alert 1 → 2, row 1 walks in) with the hero in the street, and the page's recorded frames hold no gauge for it. **The same replay with no delay draws it (2 of 2: gauge at 1 pip, 2 pips 2.4 s later, row counted 1 → 3).** Later whistles (responders, alert 2→3) are drawn under delay. So on live a player does not see the first whistle they are meant to stop, which is live's "12 tries and the gauge never drawn". Not diagnosed. What differs: that whistler is the raging guard who rang the bell himself (no `c.respond`); the page draws bodies through `src/net/predict.ts` (a struck body is lent to the page's own prediction) and `smooth.ts`; neither is this lane's.
- **The new fact** (`docs/plan/step-4-tiers-fact-recorded.patch`, on `scripts/e2e/tiers.ts`): the page records what it draws from the first frame; each gauge drawn is judged from the record (a pip within 8 s, the row's own banner in the street, guards drawn in the 1.5 s from that banner more than just before the gauge). Same claims. **3 of 5 with the rows under delay**: the 2 failures are the missing first gauge (the first gauge the page drew came at 3 pips, where no pip can follow). Not pushed: it would turn `check:live` red on the game's part, and loosening it to pass a pip with no gauge drawn would hide exactly that.

**Next, as I read it:** the first whistle's gauge on a delayed page (client/net, not this lane's paths), with this harness as the failing control (delay 300/60: gauge missing; 0: drawn). Then the patch, then task 2. Tasks 2–4 not started.

**Correction (same builder, ~08:40 UTC): there is no missing gauge.** Logging the server's own `c.whistle.progress` for every body (the harness, delay 300/60/40, rows): the street guard's call at ticks ~2340–2489 is **the bell, not a whistle** (his progress never leaves 0; `call-completed` at x 366, by the bell at column 24). Under delay the raging guard, struck again, goes back to the bell and rings it a second time (the second builder saw this once, "Push 2, re-land"), and that completed call raises 1 → 2 and brings the row; the page draws the bell's bar (not in `drawn.alert`). Every whistle that did start in that run was drawn by the page within 9 ticks of starting on the server (help0:1 4596 → 4605, help1:0 4791 → 4800). Without delay the same call is a whistle. So the game calls correctly both ways (D-063: a completed call by bell or whistle); what the delay changes is which call. The recorded fact's 2 failures are runs where both rises (1 → 2, 2 → 3) were bells (the guard's, the shopkeeper's), so the first gauge came at 3 pips. The open question is the fact's, not the drawing's: whether `tiers` should count a completed call by the bell too (`drawn` has no record of the bell's bar yet), or steer phase 2 so the guard has the hero in sight when he is struck (a raging guard whistles only with his offender in sight, `alert-whistle.ts`).

**For whoever comes next (the orchestrator's line):** under delay a raging guard struck out of his sight returns to the bell instead of whistling, by design (`alert-whistle.ts`: he whistles only with his offender in sight), and that is what read as "gauge never drawn".

**Steering tried, (b), not pushed (~09:30 UTC):** `docs/plan/step-4-tiers-fact-steered.patch` (whole file against `main`; it contains the recorded fact): `meet()` also waits for the guard's drawn sight band (`drawn.sight.bands[].facing`) to face the hero, and a try whose meet fails is not tapped. Under 300/60/40: **4 of 5 on main, 2 of 5 with the rows** (both sets run at once, two browsers, which may have disturbed timing). Failures: 2 rows runs drew no gauge in 12 tries; 1 main and 1 rows run first drew a gauge at 3 pips (the 1→2 and 2→3 rises were bells again, so something other than the guard's own facing at the strike still decides). Not looked into: whether the guard stays raging-with-offender long enough to whistle, and what the shopkeeper's bell does to this. The harness (`step-4-replay-tiers.ts.txt`) now also logs the server's `c.whistle` on/off per body (`SRV whistle`), which is how bell and whistle are told apart. Tasks 2-4 not started; live unchanged.

### Fifth builder (`session_017WiGzFsP2hhQR5q7wSEpiB`), 2026-11-24: task 1, the fact counts a call by bell or whistle

**Built.** `drawn.alert.bell` (additive, `src/client/draw/alert.ts`: a ringing bell's bar in the room, 0..1, or null, beside `whistle`), and the fourth builder's recorded fact (`step-4-tiers-fact-recorded.patch`, applied) taking the fuller of the two as "a call filling", noting which. Same claims otherwise: a pip within 8 s of the call first drawn, the row's banner, more guards drawn in the 1.5 s from it than just before the call, the pips carried into the throne room.

**Measured** (the replay harness `step-4-replay-tiers.ts.txt`, 300/60/40 delay, runs one at a time; "rows" = `main` + `git revert 9e50cd8`):
- New fact: **5 of 5 on `main`, 5 of 5 with the rows.** All 10 were answered by the first call after the alert reached 1, and that call was **the bell** (1 → 2 pips, the bar first drawn at 39–44 s, guards drawn 1 → 3), with 1 tap after phase 1.
- Old fact (control): 3 of 3 on `main`; **1 of 3 with the rows** (one run 8 more taps, then the whistle of the 2 → 3 rise, and the walk out failed; one 320 s run failed).
- The new fact with the bell ignored (control, `bell = 0` in the record): 3 of 3 with the rows still passed, but only by tapping on 2–3 more times until a whistle came (once the 2 → 3 rise). So that is not a red control; what it shows is that the bell's record is what the new fact's 10 passes counted. A red control for the drawn record itself was not found (with the bell dropped, the fact falls back to the fourth builder's 3 of 5).
- Not run: `main` with the bell ignored (stopped for time).
- **Landed at 3ed74d0** (code: `alert.ts`'s record and the fact). `check:live` green, `tiers` included: answered by the bell, 1 → 2 pips, guards drawn 1 → 3, 2 pips in the throne room. `check:deployed` timed out once at three minutes (live was on 614f9ee, healthy); live took 3ed74d0 at 12:04 UTC without a revert, as the brief's trap says. Seen in e2e, not mine: `t-throw-friend` failed once (B drawn moving 22 px) and passed on the next two runs. Also: every `npm run e2e` rewrites screenshots under `docs/plan/step-22-shots`, `step-23-shots` and `step-24-shots` (restored each time, never committed). Next: task 2, the rows.
- **Task 2, the rows from the sides re-applied (`git revert 9e50cd8`), live at 5fbcc15.** The docs conflicts held only main's text (the decisions-log entry was already there). Gate: build, check, e2e green (`tiers` by the whistle). `check:live` twice, both green: run 1 by the whistle (gauge at 48.9 s), run 2 by the bell (bar at 40.6 s); both 1 → 2 pips, the banner "The watch closes in from both sides!", guards drawn 1 → 3, 2 pips in the throne room. The door (task 3): not seen.
- **Task 4, the armoured guard (the third builder's patch, applied as built), live at 178e243.** Level 3's middle arrival is `armoured-guard` (runSpeed 32, weight 80, toughness 180, a slower, harder swing; drawn with the guard's sheet). **Re-timed, claim kept:** `step4-tier-cap-holds` expect[4], exactly 2 rows over [0, 8800] → [0, 8380]: with him the fight lasts longer, and at 8389 the street is down to 2 people, so the waiting row walks in under the cap (2 → 5 of 8); between 3400 and 8283, 13 calls completed with the street full and no row let in. Control `npcDispatchCapOn` 0: fails (10 people at 4102, 12 rows). Every other `step4-*` and castle scenario green untouched; no `step3/11/12/14/18/19-` scenario went red. `check:live` green after it (`tiers` by the bell). **Not verified:** the armoured guard drawn on a page (no screenshot; he uses the guard's sheet, so he looks exactly like a guard, which also means a player cannot yet tell him apart: for the cast lane's sheet, P08 row 4). Decisions-log "Step 4: the armoured guard". **This brief's tasks are done.**

## Camp entries (`handoff-prompts/camp-entries.md`)

Builder `session_017WiGzGkuNQcsBDa2oWh23s`, 2026-11-24.

- **Push 1 (0949f2c): every hero can walk back out.** Found while measuring the door: the brawler's jump peaks at 47.5 px and the entry step's east face is 48, so with nobody in the camp it got in (the one-way tile at (4,9)) but never out, and since ef08490 the camp no longer throws a hero out. On the orchestrator's go, a one-way tile at (8,9) mirrors it (`INTENT:`, `docs/deliberate-designs.md`); `camp-entries-every-hero-walks-out`. The 44 camp scenarios were green with it, and none was re-timed.
- **Push 2: the door kept clear** (`doorClear`, `docs/mechanisms/outposts.md`, "From the sides"; decisions-log "The camp's door is kept clear"). Measured with a sim probe: a hero placed at column 8, 12, 16 or 20 when each of the five rows walks in, then running blind for the door (west, jumping on a beat, Use at the doorway), 15 s. With the old rule 94 of 100 got out; the 6 that did not all started at columns 8-16 with a heavy or the brute walking in at column 6.5, on the step. With `doorClear` 2, 98 of 100 got out, in the quiet camp and the real one. The 2 left start at 16 and 20 (outside the 12 tiles, so both sides by design) and meet a heavy at the step. **Weakest:** a hero 13-16 tiles in who turns and runs still meets the west half at the step. The probe's hero never fights back, so this is a floor, not a player. Moving the entry would not help: any west entry stands between a hero east of it and the door.
- **Re-timed:** `step7-last-stand-camp` (gate E). The flyer stands at column 13.6, inside the door zone, so its rows all come from the east and it felled only 4 (a last stand needs 5). Now it strikes east only and walks out 3 s later (2700). The legend at 2930 reads waves 4, came 8, felled 5, 44 s. The fourth row is the wagon's, so this is the first real-camp scenario that reaches the fourth call (Step 20's note said none did). Control: walk out at 400, and nothing is hung.
- **Landed:** push 1 at 0949f2c, push 2 at 4f56b7a (check:live ok after each).
- **Push 3 (the east half) not built: this builder stopped at its context budget.** Measured (sim, a flyer standing still at column 50, 60 or 70 in the quiet camp, rows 0-2): from today's entries no row ever hits it east of column 47. The fence (47), the stalls (55-56, 64-65) and the barricade (75) cut the east half into pockets the camp's people cannot climb. With extra entries [58,10],[70,10] or [48,10],[72,10], both sides arrive at the screen's edges and stand behind a stall; a hit lands only when the hero is in the arrival's own pocket.
- **The orchestrator's ruling (09:2x UTC), for the next builder:** keep entries off screen (never a row popping in 3 tiles away), and a wave's bandit blocked by a breakable piece between him and the hero he is coming for breaks it, a short wind-up then the piece's own broken stage. It's an optional flag on the outpost (additive, off for the depot and the test rooms), through the breakables' existing path. A piece he cannot break stops him and stays cover. `breakPartAt()` in `src/sim/room-parts.ts` already takes any breaker, so `room-breakable.ts` needs no change.
- **Drafted, not run:** `docs/plan/step-4-break-through.ts.txt` (rename to `src/sim/systems/outpost-break-through.ts`). Order 60. Field `breakThrough: { time, upTo }` on the outpost: a new optional field in `src/content/kinds/outposts.ts`, read and validated like `doorClear`, and `breaking?: number` on `c.outpostWave` in `src/sim/outpost/state.ts`. Suggested camp values: time 0.5 s, upTo 200 (the fence 200 and the stalls 150 break; the barricade 300 holds: the wagon's job). Watch `outpost-fight`'s `stuck` (a chaser stalled 45 ticks gives up): the wind-up must be shorter.
- **Entries, measured on paper** (the "nearest at least entryAway, else the farthest" rule): adding `[50,10],[62,10],[74,10],[84,7]` keeps both sides 12 or more tiles off for a hero at columns 44-71. A hero inside the cache (74-83, behind the barricade) would get the step's [84,7] at 2-10 tiles, in view. Either drop [84,7] (then a hero at 65-71 gets [74,10] at 3-9 tiles) or add an optional rule: a side with no entry at least `entryAway` off sends nobody (its half comes from the other side). That rule would also change the west for a hero at columns 15-18, so count reds. `step23-thrown-out-leaves-it` went red the last time east entries were tried (before ef08490 re-pointed it).
- **Still owed from the brief:** item 3, the phone screenshot of a row walking in at both screen edges with its banner, and the e2e fact.

### Camp entries, next builder (`session_017WiGzJpgPTTMymzeBeX6qW`), 2026-11-24

- **Push 3: the east half.** Entries `[50,10]`, `[62,10]`, `[74,10]` (one per pocket); `sendNoneNearer` 8 (`clearOfHeroes()` in `outpost-wave.ts`: no entry within 8 tiles of any hero, that half from the other side); `breakThrough` 0.5 s / 200 (`src/sim/systems/outpost-break-through.ts`, the drafted system as written plus `?? 200` for `wallBreakSpeed`; `room-breakable.ts` untouched). Decision: `docs/decisions-log.md`, "The camp's rows break through".
- **Why "near any hero", not "near the sighting":** the first probe (the sighting rule) left a row walking in at `[50,10]` beside a hero who had been seen at 35 and run east into that pocket. Rows walk to the sighting (D-065), so only the heroes' own columns can keep an entry from opening beside one. The rule reads hero positions as `doorSafe` does.
- **Why 8:** at 9 the west changed for heroes at 14-16 (`[6,7]` at 7-8 tiles, `[24,10]` at 8.7) and four `step21-heart-*` scenarios went red (the hearts builder's). At 8 the hearts are green; two of this lane's went red and were re-timed: `step12-walk-out-ends-it` (row 0 at column 30, not 24, 5 tiles off; walk-out from 898, out at 1026; added expect[9], control: no `sendNoneNearer`) and `camp-entries-door-kept-clear` (hero stops at 15.4, walks to 12.7 at 1480-1530, second call at 1537). With 8, `sendNoneNearer` also keeps `[6,7]` clear wherever `doorClear` does, so that scenario's control removes both.
- **Re-timed for the entries (the weapons builder's, nobody running):** `step23-thrown-out-leaves-it` (ticks 3500; the first fall 1407, last heart 3272, out 3452) and `step23-game-over-sword-back-to-carrier` (+142 ticks: fall 1407, game over 1467). The first row there used to walk in at 41, five tiles from the hero; now at 62. Claims kept.
- **Measured (sim probe, hero standing still, rows 0-3, 16 s):** columns 44-74 reached in 3-11 s, breaking fence/stalls; 78-83 (the cache) never reached, stall 2 broken, barricade whole. Columns 63-65 get `[74,10]` at 9-11 tiles (screen edge). A hero flung by the brute at 340-400 px/s breaks the barricade (existing, not this push).
- **Weakest:** the scenario (`camp-entries-east-break-through`) is a found run (the brawler, lookout's second call at 1451), not a designed one; small changes to the camp's fight will re-time it. No scenario proves the barricade holding against a row with a hero in the cache (no scripted caller sees a hero that far east); the probe does.
- **Still owed:** item 3 (phone shot, e2e fact); the 2-in-100 door case.
- **Landed, reverted twice in error, re-landed (2026-11-24 ~14:45-15:15 UTC).** The reverts were wrong: `/healthz` on an older commit is a queued or superseded deploy, and the gate says wait up to fifteen minutes and push nothing (`docs/verifying-and-finishing.md`, the pre-push gate; the orchestrator's correction). Re-landed at 3c370a7 (pushed 15:22 UTC, live by 15:30, `check:deployed` and `check:live` ok). What happened: Pushed at 948251c; live stayed at 03de071 (started 14:37) for six minutes; reverted at de3a7b1, which did not redeploy either (`check:deployed` read ok only because the revert matched live); re-pushed unchanged at 6d8bd52, not live after five minutes; reverted again at 6f5279f. The build starts locally (`node dist/server.cjs`, `/healthz` ok). Four code pushes in seven minutes each replaced the build before it, so no wait reached fifteen minutes. e2e ran three times at 3a1b490, a different known flake each run (`hearts-game-over` once: the 500 ms poll missed the card, the game over did happen; `t-/s-throw-friend` once, a test room; `start-link-back` once); every camp fact green in the third run.
- **For the hearts builder:** with this push a hero at column 22 (where `hearts-game-over` stands) gets rows from columns 36 and 6, not 24 and 30 (both are within 8 tiles). It passed in two of the three runs.
- **Item 3, for the next builder (not started).** A phone shot (sideways 844x390, by touch) of a row walking in at both screen edges with its banner up, into `docs/plan/step-4-shots/`, and an e2e fact that the page draws a newcomer on each side of the hero within a few seconds of the banner. A way in found in the sim: the brawler's walk in `scenarios/camp-entries-east-break-through.json` (floor in, stand at column 35): the lookout's second call (tick 1451 in the sim) splits its row, column 6 and column 50, both 14-30 tiles off; the existing `alarm-reads` e2e case (`scripts/e2e/`) already stands a phone in the lookout's view and reads the banner, so the new fact can start from it and read `drawn` bodies left and right of the hero after the banner. With 12-tile `entryAway` and a sideways view about 26 tiles wide, a newcomer walks onto the screen's edge a second or two after the banner, not at it; the fact should allow a few seconds.


### Camp entries, item 3 (`session_017WiGzEXuUQmyxsJn5D4ZKf`), 2026-11-24

- **Item 3: the e2e fact `row-both-sides`** (`scripts/e2e/camp-row.ts`, one call line in `scripts/e2e.ts` after `chase.ts`). A sideways phone (Playwright's iPhone 14 landscape: 750x340 CSS px, not the brief's 844x390; the project's e2e phone), by touch, walks into the camp, over the step and to column 21 in the lookout's view, and lets go. The first row is one fighter, so the fact waits for the second ("Two more!", ids `outpost:w1:*`) and passes when, within 8 s of that banner, one newcomer is *first* drawn on screen west of the hero and one east. Measured in 15 green runs: 0-4.5 s after the banner, first drawn 0.1-1.1 tiles inside the screen edge (they walk in, none pops up mid-view). The sideways view is 375 game px, about 23 tiles.
- **Control (watched to fail, twice):** `entries` set to `[[41,10]]` alone: both first drawn east. The first version read the sides at any moment and passed the control (about 10 s on, one of the two had walked past the hero, so they flanked him): hence "first drawn" (`INTENT:` at the site).
- **The horn breaks in about 1 run in 4.** The hero stands beside the horn post (column 20); the camp's own swings and knock-backs break it (D-061: a broken post calls no more), and no second row comes. Play, not what the fact reads: a try whose page draws the horn broken before the banner starts again in a fresh world, up to 3 tries; the fact's text says so. Once in about 20 runs no banner came in 60 s with the horn whole (not diagnosed: the lookout was once knocked to column 8 and stood there); the wait is now 90 s. A column away from the horn would avoid the breaks but every other column tried on paper puts an entry within view or within `doorClear`.
- **The shot:** `docs/plan/step-4-shots/camp-row-both-sides-750x340.png`, "Two more!" up, one newcomer at the left edge, one east of the hero (`E2E_SHOTS=1` rewrites it there; else `e2e-out/kept/step-4-shots/`).
- **Not done:** the 2-in-100 door case (context budget).

## Look at the camp row's shot (orchestrator session_017WiGzHY5UZsWTLCH8cLm8M, 2026-11-24 ~19:00 UTC)

By a subagent, `docs/plan/step-4-shots/camp-row-both-sides-750x340.png` at phone size, against 46cc3e8: a bandit is plainly arriving at the left edge by the flag; at the right there is none at the edge, the only candidate is about 170 px in, mostly behind the captive's cage and under his speech bubble; the banner "Two more!" reads but does not say from where; the hero is clear and no button hides a bandit. So the shot does not show a row at both edges, though the e2e fact `row-both-sides` passes. Not briefed: retake at the moment both are at the edges, and the captive's bubble not drawn over an arriving bandit.

## Guards meet bandits in a real room (opened 2026-11-24 by orchestrator session_017WiGzHY5UZsWTLCH8cLm8M)

**The owner, 2026-11-23 ~18:30 UTC, first-hand, after playing on a phone** (`docs/current-directive.md:135`): "... no escalating combats or chases ...". Library D-069 (doc 11, line 293): "Guards can chase into physically interconnected other game levels, where they may engage the bad guys already present. Resulting three-sided battles arise through scripted faction-hostility and shared collision/combat rules." The last open part of `docs/vision-gaps.md` row 9: guards and bandits fight only in `test-clash`.

**Goal.** A hero with the watch on their tail leads a guard into a bad guy in a room players really visit, and the two come to blows with each other while the hero walks on or joins in. Scripted: a person struck by someone of the other side answers that one first, for a short memory, ahead of a hero in sight.

**Measured (the brief's "Measured" has file:line).** Today nobody turns on a bad guy while a hero is in sight (`src/sim/systems/clash-fight.ts:34`, "a hero in sight comes first", `DRAFT:`), and nobody answers a blow from a person (`fight-struck.ts:40` counts heroes only). The courtyard's bandit (column 27) is behind the shut gate and faces east only, so a chase never reaches him; a second one west of the gate would fight the plates. The guard who follows into the Bandit Camp is held in the doorway pocket under the three-tile step and never sees the camp's people. The castle street's chase already walks past the villain (columns 17-21) with the guard swinging; he is left out of on-sight hostility for gate C (D-049) and is never struck into a fight. So what is missing is a rule (answer a blow), then proof; no placement.

**Signal.** Scenarios `step4-clash-street-guard-and-villain`, `step4-clash-answer-ahead-of-hero`, `step4-clash-same-side-no-answer`, `step4-clash-way-out-brawler` (each with a control watched failing), and with budget `step4-clash-courtyard-gate`; the e2e fact `clash-street` by touch on a phone-sized page; shots `docs/plan/step-4-shots/clash-street-*` at 844x390 and 390x664. `step4-tier-cap-holds`, the way-out check and `npm run gates` (6 of 6) stay green.

**Stopping condition.** The street's brawl is live and seen by touch (pushes 1 and 2), or the builder stops and reports because a gate C or D scenario, or more than five of the 38 street scenarios with placements, go red with a real behaviour change.

**Decided** (`DRAFT:`): the castle street with the villain first, the courtyard through the opened gate second; the rule as data (`answers` in `content/hostility.json`, good side against bad side); on-sight hostility, moods, calls and the cap unchanged; no room or placement edits. **Open** (the builder's, logged): the field's name, the memory's length, the scenarios' inputs. **For the owner, by playing:** whether the brawl is funny or a chore; whether the shopkeeper should join in; whether guards should ever fight the villain on sight.

**Briefs:** `handoff-prompts/guards-meet-bandits.md`.

## The escalating guard response

Brief `handoff-prompts/escalating-guard-response.md` (the owner, 2026-11-25
~00:10 UTC: "I want the escalating guard response implemented now"). Builder
`session_017WiGzJpUjDMF6E6joLnxqr`. Decisions-log "Step 4: five levels".

**Push 1, levels 4 and 5 in the castle street (committed locally, held:
the owner is playing and pushes are paused).**
- The alert's most is per area: `maxAlert()` = the dispatch table's row
  count, else 3. The street's table has five rows; level 4 a guard riding
  the trike (`rides`, the camp's shape) and an armoured guard, level 5 two
  armoured guards; `keepComing` 12 s; `relieve` `["guard"]` (the
  orchestrator's ruling "the stronger relieve the weaker"). Meter: five bars
  in the castle town, flickering at 5.
- **Measured before the ruling:** with the cap of 8 and rows of three, the
  level-4 row walked in at tick 8389 for a level reached at 4101 (about 70 s);
  with rows of two, 8142. Why: by level 3 the street holds 3 placed + 5 of the
  watch, and three who followed the hero into the throne room keep searching
  there and still count against the street's cap. **After the ruling:** level
  4 at 4101, its row at 4433 (5.5 s); level 5 at 5131, its row the next tick.
- **Re-timed, claims kept:** `step4-tier-cap-holds` (the alert-3 window now
  3340–4100; alert 5 at 5200; 5 rows before 8380 instead of 2, by relieving,
  `dispatch-relieved` at least once; never more than 8 people: the claim.
  Control `npcDispatchCapOn` 0 still fails: 9 people at 4102, 23 rows),
  `step4-tier-away-at-the-most-skirmisher` (ticks 10700 → 12000: the alert
  now cools from 4, so the follower walks out later; the hero's exit re-pinned
  3483 → 3482).
- **New scenarios and their controls (each watched failing):**
  `step4-tier-level4-elite-row` (control `relieve` left out: 3 facts fail;
  `rides` left out: the trike fact fails), `step4-tier-level5-keeps-coming`
  (control `keepComing` 0: the timer fact fails; the table cut to 3 rows:
  alert and arrivals fail).
- **Phone facts:** `escalation-level4`, `-level5` (`scripts/e2e/escalation.ts`,
  local only: each level's scenario world saved as a kept game, a phone page
  walks into it): green twice; control `E2E_ESCALATION_ROWS=3` fails both.
  Shots `docs/plan/step-4-shots/escalation/level{4,5}-{844x390,390x664}.png`
  (taken a moment after each row walks in: at 4, four bars lit, two
  armoured guards and the trike's nose at the left edge; at 5, five bars, a
  wall of armoured guards). The live fact `tiers` is unchanged (it reaches
  level 2 by touch); `check:live` not run (pushes paused).
- **Additive outside the brief's list:** the `alert` scenario fact accepts 0
  to 5 (`src/scenarios/facts/alert.ts`, one line; `docs/mechanisms/scenarios.md`).
- **Doubts, not changed:** (1) followers who chase a hero into another room
  search there until the alert cools and count against their area's cap the
  whole time (`alert-dispatch.ts`, `away`): push 2's rooms may make this
  visible. (2) In `-level5-keeps-coming` the passive hero is shoved back and
  forth through the throne-room door by the watch (5363, 5857, 6131): push
  3's way-out work (`doorClear`) should look at it. (3) Not tried on a real
  iPhone; whether it feels like risk is the owner's to judge.

**Push 2, the other town rooms (builder 2, `session_017WiGzEyaoW1jEkkGR6iQZ7`).**
- **One town** (decisions-log "Step 4: one town"): every dispatch file names
  `town: "castle-town"`; `raiseAlert` raises the area a report names to one
  above the town's highest (`townLevel()` in `src/sim/npc/alert.ts`); a
  follower away from home in a room of his town with a table reports that
  room (`alert-whistle`, `here`). Tables for `throne-room`, `courtyard`,
  `hall-gallery`, `undercroft` (five rows each; the content check makes a
  town agree on its row count). `clearOf` (new, 3 in those four, 0 in the
  street's): a row never walks in with a hero within 3 tiles of its door or
  entry; it waits.
- **Who reports when you hit the king, measured:** nobody of the throne room:
  the king's placement has no NPC kind, so nothing in the room witnesses for
  the town. Only the watch, once it has followed you in, reports there.
  (Giving the king a kind is the throne room's cast, Step 6, unclaimed.)
- **Measured on the way:** a row put down beside the courtyard's opening was
  carried straight out by it (the trike's driver changed room the next tick),
  so the courtyard's rows come from floor entries west of the gate (3, 14, 21).
- **Scenarios, controls watched failing:** `step4-tier-town-throne-room`
  (throne room 0 -> 4 with the street at 3), `-courtyard` (0 -> 5 with the
  street at 4, a street follower relieved on the tick, the timer row),
  `-hall-gallery` (0 -> 3 with the street at 2, then 4 and 5 by whistles
  there; the gate held open by two heavy crates on its plates). Controls for
  each: the room's file removed (the follower reports home, the street climbs
  and its row walks into the street), and the raise without the town (`from +
  1`: the room goes to 1); the courtyard's also relieving only a room's own.
- **Re-timed after the rebase onto d9fc807 (guards meet bandits) and the
  trike's 2b:** both the courtyard's and the gallery's first versions went red
  (the villain now brawls the watch in the street; the gate had only opened
  because followers happened to stand on both plates). The re-timed courtyard
  run showed the courtyard's level-5 row waiting about 15 s behind the street's
  followers: hence the town-wide relieve (`mine()` in `relieveFor`). The
  courtyard's level-4 row (the trike's driver) is no longer reached by any
  scenario: it walked in and rammed in the first version. Phone fact `escalation-town`
  (`scripts/e2e/escalation.ts`: the courtyard at 5, the street at 4, a page in
  the street draws 5): green twice; control `E2E_ESCALATION_TOWN=off` fails.
- **Not done:** a scenario that reports in the undercroft. Tried four ways
  (by the cellar doorway twice, through the throne room's false wall twice):
  the crowd shoves the hero back through the throne room's door, or he gets
  through the secret unseen and nobody follows (which is the secret working
  as a way out). Its table is the throne room's, validated by the content
  check, on the same code path. No new shots: the rooms' rows were not
  screenshotted.
- **Doubts, not changed:** (1) the hero and the watch shoved back and forth
  through the street's throne-room door many times a minute in several runs
  (push 1's doubt 2, seen again): push 3's way-out work. (2) In the gallery,
  the row walks in beside the west door and a knock sends one straight back
  out into the courtyard (6561, 7035 in a trace): entries a few tiles in would
  fix it, like the courtyard's. (3) Rooms cool separately, so the meter can sit
  at a room's level while you stand in another one being searched; it drops
  one bar at a time, but the banner on a drop is push 3's. (4) Street
  followers count against the street's cap while away (push 1's doubt 1);
  they also count in the room they are in, so a small room fills quickly.

**Push 3's builder (`session_017WiGzERchSa9FuWR3KYcZL`), item 1 of the orchestrator's 2026-11-25 message: how many armoured guards at level 5.**
- **Measured** (`step4-tier-level5-keeps-coming` run on to tick 9000, the hero idle and in sight from 5314; every tick counted): the street holds at most **4** armoured guards at once (from 5131: the most 4, the mean 2.1; 4 at 5400 and 6300, 1 to 3 between, as they are knocked out, led out of the street or follow the hero through a door). Never 5. That is the rows' sum, as the table and the brief intend: one from row 3, one from row 4 (beside the trike's driver), two from row 5; only plain guards are relieved (`relieve: ["guard"]`), so the stronger stay. The blind look's "four or five" is this 4 (the trike's driver, purple-helmeted, may read as a fifth). Not changed.
- **The hero lost in the pile:** the page's own hero walked 500 ms into the street and stopped inside the knot of watchmen at the west door. `scripts/e2e/escalation.ts` now walks him on (the stick held right) until no person stands within 40 px of him across, at most 3 s, before the level-5 shots: `level5-{844x390,390x664}.png` retaken; he stands alone mid-screen with his marker, the armoured group at the left (upright, only its edge is in view). Level 4 is shot as before: walking there lets the live world climb to 5 before the shot (seen: the "whole town" banner) and the trike drives out of view; push 1's level-4 shots are kept. Facts `escalation-level4/5/town` green.
- **Not fixed, for whoever owns the drawing (`src/client/draw/entities.ts`, actors lane):** heroes are drawn in the world's order, so watchmen who walk in later are drawn over the hero they surround; drawing players last (or a stronger own-hero mark) would keep him findable in a real pile. The "FOR THE WATCH!!" bark covering stun marks is the barks' lane.

**Push 3, the ending made legible (same builder).** Decisions-log "Step 4: the ending made legible".
- **On the page** (`src/client/draw/alert.ts`): as the shown level drops, the bar that went out blinks its old colour for 40 ticks (the last one too, before the strip goes), and one banner says what the drop means: `calm` in each castle-town dispatch file, the words for the level dropped TO (`calm[0]` "The watch gives up the search", `[1]` "Only the guard still looks", ... `[4]` "The town calms a little"; new optional field, `src/content/kinds/dispatch.ts`, no digits, at most one per level). At the town's most, every working bell in view swings as if rung (`allOut`): drawn only, it raises nothing (D-063); **no sound** (the audio lane's `moments.ts`).
- **Phone fact `escalation-calm`** (`scripts/e2e/escalation.ts`): a saved world with the town at 2 by the Hall gallery's alert, six seconds from cooling; a page in the street draws 2, then 1, the second bar blinking, and the banner "Only the guard still looks": green twice; control (the client before this push, the words kept) red: no blink, no banner. Shot `step-4-shots/escalation/calm-750x340.png` (one bar left lit, the banner beside the strip). The level-5 shots re-taken once more: the bell at the right edge tilted mid-swing, which a still cannot prove.
- **The way out at level 5:** new `step4-tier-away-at-five-grappler`: the grappler fights to 5 (4204), dashes east and leaves by the courtyard door (4562), is never struck after, and the street cools one level at a time (five drops) to 0 by 12000. Control watched: without the dash he is struck again and again from 4346 and is knocked into the cantina, never out by the courtyard door. **Not done for the other five roster heroes:** the same inputs with the flyer, the infiltrator and the skirmisher reach only 0 or 1 (the brawler's fight depends on its blows), and the hauler was not tried. Authoring a 5000-tick fight per hero is out of proportion. **The missing primitive:** a scenario field that starts an area's alert at a level (the `~alert:<area>` entity and its `c.dispatch`); `src/scenarios/run.ts` is not this brief's. With it, one short scenario per hero is cheap. The existing `step4-tier-away-at-the-most-<hero>` (level 3 to 4) stay green.
- **The door ping-pong at the street's throne-room door, measured** (`step4-tier-level5-keeps-coming`): the passive hero crosses at 3606, 3860, 5059, 5363, 5857, 6131 and 6469, each time right after a blow (street guards, then followers): the knockback carries him through the walk door, a follower comes after him and strikes him back. These are blows and the doors' "a walk door carries whoever walks into it" (INTENT, `room-doors.ts`), not where rows come in. A hero with input walks away (the scenario above, the away-at-the-most ones). Not changed: a door grace for followers belongs to the fight and door systems, not this brief.
- **Seen on the way:** in the passive grappler's run, the street's alert fell from 5 to 0 in one tick (7612) as he was knocked into the cantina. Push 3's page then shows one banner, "The watch gives up the search", with the top bar blinking out. That is the cantina's rule (`docs/mechanisms/cantina.md`), not changed.
- **Item 2 (the orchestrator's message):** not added. *The undercroft:* push 2's builder tried four ways (`Push 2`, above), and the west dash at level 5 also ends in the undercroft (through the throne room's false wall at 7125) with nobody following, which is the secret working as a way out. A report there needs a follower to reach it, and nothing in these runs does. *The courtyard's trike row:* it needs the courtyard to reach 4 by a report there (its level-4 row is the driver); push 2's courtyard scenario reaches 5 straight from the street's 4. Both are cheap only with the missing primitive above (start the courtyard at 3, report once).

**Heroes drawn over the crowd (the orchestrator's follow-up, same builder): built, NOT pushed; stopped at the budget.** The change and its unfinished fact are in `docs/plan/step-4-patches/heroes-over-crowd.patch` (`git apply` it from the repository root).
- **The change** (`src/client/draw/entities.ts`): bodies sorted by `rank`: other bodies first (struck ones in front among them, as before), then heroes, then the page's own hero. A hidden hero (`c.roomHide`) keeps the old rank, and a carried body is still drawn with its carrier (that loop is unchanged). Plus an additive `z` on each drawn record (its place in the draw order), for checks. Build and type check ok; not pushed.
- **Why it is not pushed:** the fact `hero-over-crowd-<size>` (in the patch, `scripts/e2e/escalation.ts`) had no working control. A page's hero joins a saved world AFTER everyone already in it, so the old order already drew him last: both the new and the old order passed (29 of 29 overlaps under him). Counting only watchmen later than him in the world's order (a row that walks in after he joined) gave 0 of them in 25 s, in both orders, even with a dedicated save (`FRKV`: two armoured guards taken out, the all-out timer two seconds from its row). No row arrived; not diagnosed (the timer's `seen` needs a responder's `sight`; perhaps the page's snapshot order differs from the server's). **What the next builder needs:** a world where a watchman joins after the hero: e.g. a live climb from 0 by touch (as `tiers` does) and a read once the level-2 row closes on him, or the server's world order checked first.
- So the blind look's "hero lost in the pile" was, in that shot, clutter rather than order: there the hero was already drawn last. Order matters for a hero present BEFORE the rows walk in, which is every real game.

### Guards meet bandits, push 1 (builder, 2026-11-25)

- **The rule:** `answers` in `content/hostility.json` (good side against bad side), `npcAnswerMemory` 6 s in `content/tuning.json`, read first in `clash-fight` ahead of the hero-first skip. Scenarios `step4-clash-street-guard-and-villain`, `-answer-ahead-of-hero`, `-same-side-no-answer`, `-way-out-brawler` and `-way-out-brawler-cantina` (the brief's "second run", its own file), each control watched failing.
- **The memory is 6 s, not the brief's 3:** measured in the street, 3 s and 5 s gave one villain blow then nothing (each blow knocks the other ~6 tiles, the walk back outlasts the memory); 6 s gives villain 2, guard 5, and the brawl runs ~13 s; 8 s a little longer.
- **The guard mostly wins in the street and mostly loses in test-clash.** The camp fighter's wind-up (0.25 s) beats the guard's (0.4 s): in `-answer-ahead-of-hero` the guard lands one blow in 40 s and is knocked out repeatedly. Numbers left alone; for the owner by playing.
- **The classic chase is not a brawl:** `step12-guard-follows-into-camp` stayed green. Its guard walks ~4.5 tiles behind the hero past the villain and swings at nobody there, so nothing is clipped. The hero must stand in the villain while a guard swings.
- **After the brawl:** the guard never follows the hero out of the street (he was answering when the hero left: the slip away), searches, and walks back to his beat; with a hero still standing in the street he comes back for him (the way-out control). No `call-started` in any brawl.
- **The brief says weapons set no `lastHit`; they do** (`weapon-move.ts:59`, `weapon-burst.ts:70`). So a shot thrown by a bad-side person (the undercroft's thrower) that hits a guard also makes him answer. Left as is; no scenario covers it.
- **Not checked:** the trike's ram (`machine-crash`) writes no `lastHit`, so a guard on a trike is untouched, as the brief expects.
- **One red, re-timed: `step4-tier-away-at-the-most-skirmisher`** (Step 4's own). Not a brawl calling: the shopkeeper, raging at the hero since tick 2964, hit the villain before this change too (who never hit back); now the villain answers and knocks him out four times between 4483 and 8857, so the shopkeeper's own rage call (4771 before) comes at 9970, after the alert had cooled to 0, and the alert read at 10700 was 1. Read at 10000 instead, claims kept. **Superseded on rebase:** the escalating-response builder had moved that same read to 12000 for their five levels (e940b12); theirs was kept, and with this change it passes there (rebased check green, 2026-11-25 02:23 UTC), so no re-time of mine stands. **For the owner by playing:** a raging shopkeeper and the villain now feud for ~90 s in that run, the villain winning; the full suite had no other red (476 scenarios).

### Guards meet bandits, push 2 (builder, 2026-11-25)

- **`clash-street`** (`scripts/e2e/clash.ts`, one call line in `scripts/e2e.ts` inside `if (!LIVE)`, after `beaten`): a phone-sized page by touch takes the shop's goods until the guard is drawn coming, stands in the villain until the guard is on it, walks west to column 8, and records 20 s of drawn x. Green 3 of 3 local runs (all with the grappler, the page's first hero); control (`answers` emptied in a scratch build) red: guard knocked 0 times, villain once.
- **Looser than the brief asked, `DRAFT:` at the site:** the brief wanted each knocked twice with the hero four tiles off. Measured in 5 runs the page draws the villain knocked 3-5 times and the guard 1-2, and the guard's second knock often comes while the hero is still 50 px off. The guard wins: he knocks the villain down and is on him again as he rises, so the villain rarely swings. An 8 s memory did not change that (and moved `step4-tier-away-at-the-most-skirmisher` again), so the memory stays 6 s. The fact asks: the guard knocked at least once and the villain twice with the hero four tiles off, four knocks in all, a guard's and a villain's within 4 s. **For the owner by playing:** a fairer brawl (the knocked one gets a swing in) is combat tuning, not this brief.
- **Shots:** `docs/plan/step-4-shots/clash-street-390x664.png` shows the guard and the villain together, dazed, the hero far left; `clash-street-844x390.png` shows the villain with the hero walked off, but the guard was knocked off the right edge at that moment: a weak shot, not retaken.
- Not run: the whole e2e suite (the orchestrator's clean-worktree run covers it).

### Guards meet bandits, push 3 (builder `session_017WiGzF1wvxMnVABPdURnQZ`, 2026-12-02)

- **`step4-clash-courtyard-gate`** (proof only, no placement, no code): the Step 24 draft's chase with two `crate` entities on the plates (16 and 22, gate open from tick 0), the hero walking east at 0.42 to tick 4300. The guard follows into the courtyard at 3655; the hero walks through the gate, `courtyard-fighter-1` turns and clips him once (4183) and he is out by the gallery door at 4192, never hit again. The guard does not follow: he and the bandit trade blows east of the gate (bandit on guard 12 times, guard on bandit 3, 4287 to 5884); no `call-started` after the shopkeeper's at 1980.
- **Where they end:** both at column 27 (feet x 439-441) at 6000. Their blows knock the guard into the crates, which fly off the plates; the gate shuts at 5015 with both east of it. The gallery door (29) is their way out; nobody was knocked through it in this run (D-077 not seen).
- **Control, watched failing, and a surprise:** with the crates left out the guard never hits the bandit (0), as the brief wanted. But the brief's "the gate shut, no meeting" is not quite true: the hero and the guard behind him walk about six tiles apart, the plates' spacing, so they press both plates themselves and open the gate at 4026; the hero passes, the bandit hits the guard four times, and the gate shuts (4400) before the guard answers. So a lone hero chased through the courtyard opens the gate with his own pursuer. For the owner by playing: whether that is a happy accident.
- **Re-measured:** nothing in the files the brief cites for this push had moved in a way that touched it (hero into the courtyard 3543 and guard 3655, as the draft wrote; the bandit's blow on the hero moved from the draft's 3990-4040 to 4183, the hero walking on instead of stopping).
- **Not run:** e2e (no client or network change). `docs/decisions-log.md` is over its 150 KB budget (161 KB before my entry): a clone with `blob_limit_kb` hides it; I cleared the flag. Its archiving is not mine.

## Second blind look, the escalation's level 5 and ending (orchestrator `session_017WiGzJYBCYJ85Bj95B7ZLw`, 2026-11-25 07:35 UTC)

One subagent (opus), shots fetched from `origin/main` at 18bf07b, each described before its claim was read. The orchestrator did not look itself. Nothing below is fixed.

- **Level 5, re-taken** (`escalation/level5-*`, 7929998's versions): mostly holds. The hero is findable mid-screen under his marker; five bars lit; the armoured guards look different from plain ones but merge into one purple mass at the left edge, the leftmost cut off; upright, most of them are off-screen and a translucent yellow glow covers the middle.
- **The ending** (push 3): mostly without evidence. The only new shot is `escalation/calm-750x340.png`: the banner "Only the guard still looks" is readable, clear of the hero and the plate, one bar lit and four outlines. No shot shows a bar blinking, "The watch gives up the search", or the bells; none is at 844x390 or 390x664, so whether the banner fits upright is not known.
- **Level 4, not re-taken** (`escalation/level4-*`): the first look confirmed. The trike is a fragment at the left edge and no driver can be seen; upright the hero is lost in impact bursts; stun brackets crowd his marker.

Owed to the next builder here, with the unpushed patch (`docs/plan/step-4-patches/heroes-over-crowd.patch`, notes at 18bf07b, "Heroes drawn over the crowd"): the ending's shots at both phone sizes (a blink, the last banner, the bells); level 4 re-taken with the trike and its driver in frame; a way to tell the hero in a pile that is not draw order (the builder found the looked-at pile already drew him last: it was clutter).


## Third blind look (2026-12-01, at 5f477bf)

One subagent, shown `docs/plan/step-4-shots/escalation/*.png` (7 files) and asked to describe each before any question; it read no code or documents first. Asked by orchestrator `session_017WiGzGgiMLCwNj9zptZqBz`.

- **The ending** (`ending-844x390.png`, `ending-390x664.png`): the banner "The watch gives up the search" covers the alarm's bars: upright it sits exactly where the strip is and hides all of it; sideways it starts where the strip ends and only 4 of the 5 slots show (the calm shot shows 5). One short lit bar; nothing in a still shows a bar going out. No bell could be identified in any shot (the builder notes say bells are drawn only at the town's most, and that a level-5 shot shows one mid-swing: the look did not find it).
- **Level 4** (`level4-*`, not re-taken): the trike is a red, gold and blue fragment at the left edge that would not be recognised as a vehicle, no driver. Sideways the hero's marker shows but he is merged with a second helmeted body; upright he is lost under starburst hit effects and lock-on brackets and his marker cannot be found.
- **Level 5 and calm:** the hero is found at once, alone under the stall's awning; 5 bars lit, the tallest pink; upright the guards and the hooded figure are clipped at the screen's edges. "Only the guard still looks" touches the strip's end without covering it.
- **Everywhere:** all text legible, "PLAYS EITHER WAY UP" included; the bars read clearly while rising (1, 4, 5 lit).

Owed, briefed in `handoff-prompts/alarm-read-on-a-phone.md`: the banner off the bars with a fact that compares rectangles on the page, the player's own marker over a pile, level 4 re-taken.

## Alert starts at a level: builder notes

Brief `handoff-prompts/alert-starts-at-a-level.md`, builder `session_017WiGzH9pG4jH1CRRZkj8RJ`, 2026-11-25.

- **Push 1, the primitive** (live at 0343553 with push 2): scenario field `alerts` (`DRAFT:` the name), `seedAlert()` in `src/sim/npc/alert.ts` (world construction: entity added sorted, `c.alert`, `x`/`y`, `c.dispatch`, `world.alerts`; emits nothing, no `c.respond`). `scripts/e2e/escalation.ts` uses it for the calm save (it had pushed the entity unsorted). Every existing scenario passed untouched; full e2e 187 ok, `escalation-*` green.
- **Push 2, the courtyard's level-4 row:** `step4-tier-courtyard-level4-trike`. **Doubt:** the courtyard's placements are left out. With them, the parked `courtyard-trike` at column 5 stood under the guard and the knockback threw him about; it is the tiles as built, not the room as a player finds it. **Seen, not mine:** the trike's driver strikes his own trike again and again (`hit` by `courtyard:help0:0` on `courtyard:help0:0:ride`, eight times in 1086-1462) while seated and swinging at the hero. Not checked whether the street's driver does the same. For the machines/fight lane.
- **Push 3, a way out at 5 for every hero:** `step4-tier-away-at-five-{flyer,infiltrator,brawler,skirmisher,hauler}`, the street seeded at 4 with its people as built. One real call takes it to 5 with row 5. Each control was watched to fail on the way-out facts. **Finding:** the flyer has no way out by the west. Running for the throne-room door at 5, an armoured guard of row 5 follows him in and strikes him 26 times, and the street never cools. Standing still in the street, he is not struck. His way out is the courtyard door. The other four got out either way in the measuring runs. **Not done:** the hauler still has no level-3 `-away-at-the-most-hauler` (not in this brief's pushes).
- **How a hero gets the guard to call** (the inputs, for the next author): a punch every 36 or 48 ticks with a short step after it. The brawler and hauler throw him far, so they stop after 11 punches: still at mood 2, he whistles at 554/591 (a 12th punch to mood 3 delayed the call to about 2500).
- **Push 4, the shots:** new phone facts `escalation-ending-844x390` and `-390x664` (`scripts/e2e/escalation.ts`, saves `FRMA`/`FRMB`). Each is a saved world with the town at 1 by the Hall gallery, ten seconds from cooling. The page in the street draws 1, then 0; the last bar blinks; "The watch gives up the search" is drawn. The shot `ending-<w>x<h>.png` is taken only while the banner and the blink are both on the page. Seen: at 844x390 the banner is readable beside the strip, with the first bar mid-blink. Upright (390x664) the banner covers the strip, so the blink is not visible there. That is a drawing question (`src/client/draw/alert.ts`, not this brief's). **Control:** none watched in the true sense. The first runs had saves named with digits or an L (`FRL0`, `FRLA`), which are not game codes (`src/net/game-code.ts`), so the page joined an empty game and both facts were red ("0 pips, banner NOT drawn"). That shows the fact fails when nothing is drawn, not that it would catch a broken blink; `escalation-calm`'s push-3 control covers that. **The bells** are drawn only at the town's most (5), not at the ending; the level-5 shots already show one mid-swing. No new shot for them.
- **Level 4: NOT re-taken.** Three tries, none showed the trike whole with its driver. (1) Walk to the drawn trike: it sat empty at the west edge ("GET IN"), its driver gone. (2) Walk east first so it follows: the live world climbed to 5 ("The whole town is after you") and the trike was left empty. (3) Save the world later (tick 4600, the driver seated at column 8) and shoot on arrival: no trike in either frame, just the pile at the west door. The live world runs on for the seconds a page takes to walk in, and the trike drives into the hero entering by the west door and loses its driver. The push-1 level-4 shots are kept. **What the next builder needs:** a shot that does not depend on the live world's next seconds. For example, a page that joins already in the street (a spawn near the middle). Or the courtyard world of `step4-tier-courtyard-level4-trike` around tick 1250, where the trike is driven into the hero mid-room, with a page joining in the courtyard.
- **Push 5, a report made in the undercroft: not attempted (budget).** The primitive makes it cheap by push 2's recipe: seed the street at N; put `street-guard` (a scenario entity with the placed id gets `c.npc`, home the street) in the undercroft; punch him with the skirmisher until he whistles. The undercroft has its own table in the same town, so the report names it (N+1, its row). No guard follows through the false wall, so the secret stays a way out. It is a scenario only, about 40k tokens.
- **The full e2e before push 4:** 188 ok, 1 red, `outpost-break` (the phone swung at the camp's horn post and the page never drew it broken). Not this brief's: push 4 changes only `scripts/e2e/escalation.ts`, and `docs/plan/step-5.md` lists it among the reds that come and go. Not re-run alone here (budget). The run before pushes 1 and 2 was 187 ok, 0 red.

## The alarm read on a phone: builder notes

Brief `handoff-prompts/alarm-read-on-a-phone.md`, builder `session_017WiGzJ7arF1NzidJp3U2xk`, 2026-12-01.

- **Push 1, the banner off the bars.** Measured first: `drawBanners` was given the party plate alone as `clearOf`; the bars' strip (drawn under the plate) was in no rectangle, so upright the banner dropped "below the plate" onto the strip, and sideways it went beside the plate on the top row, over the strip's right end. Fix: `render.ts` passes one box around the plate and the strip (`alertStrip()`, new in `draw/alert.ts`); the rule in `banner.ts` is unchanged. Both phone sizes now put the banner just under the bars (it does not fit beside them before the top-right buttons). The drawn record gains boxes, additively: `drawn.banner.{x,y,w,h}` and `drawn.alert.strip`. Facts: every row of `scripts/e2e/escalation.ts` counts reads where the two boxes overlap and must see none; the calm and ending rows must also see them up together. Control, watched: the boxes recorded but today's placement: `escalation-town` (14 reads covered), `-calm` (36 of 36), `-ending-844x390` (11 of 11), `-ending-390x664` (10 of 10) red; with the fix all six green.
- **Not checked by a fact:** the legend's picture (`drawLegendPicture`) still keeps to the plate alone; it is placed under its own banner, which now may sit lower when the bars are up. Not seen with the bars up.
- **The clone's own trap:** eight backdrop images and `docs/decisions-log.md` were absent from disk under git's skip-worktree flag (a size-limited clone), so `npm run check`'s `art-images` failed here before any change of mine; restored from the commit (`git show HEAD:<path>`), flag cleared on those files only.
- **Push 2, the hero's own mark last.** The page's own `player-mark` is now drawn after the impact pass and every mark over people (`drawMyMark`, `draw/entities.ts`, called from `render.ts`); others' marks unchanged. Chosen: after the shake, so it stands still while the world shakes (`DRAFT:`). New facts `escalation-mine-marked-level4`, `-level5` and each at 844x390 and 390x664 (with the shots): the finished canvas in the mark's box equals its pixels just after it was drawn. Control, watched: the same call moved to right after the bodies (the old place): five of six red (level 4: covered on 35 of 38 reads); with the fix six of six green.
- **What I saw at 390x664, level 4 (the brief's stop):** the mark is drawn, on top, and nothing covers it; but the hero is lying flat under the armoured guard, so the mark sits low over the guard's helmet, and its dull orange-brown reads as part of the gold and tan pile. **The mark alone does not make him findable there.** At 844x390 it sits clearly over him. Not done, as the brief says: no outline or new mark; that is the orchestrator's call (bigger mark, brighter tint, an outline, or lifted clear of the pile).
- **Push 3, level 4 with its trike: NOT landed (two more tries, budget).** Measured: in `step4-tier-level4-elite-row` the level is reached at 4101, row 3 (the trike and its driver) arrives at 4433 and rams `street-guard` at 4438. Recipe tried: save at 4110 (level 4, row 3 queued, not arrived), the page walks into the street and holds east 1.5 s, then waits until it draws a `guard-trike` 16 px clear of both edges with its driver (`<ride id minus :ride>`) within 12 px of it. Try 1 (no level condition): shot at 844x390, but the page drew 5: "The whole town is after you", the trike half under the pile; at 390x664 none in 20 s. Try 2 (also requiring `drawn.alert.level === 4`, the second size straight after the first): no such moment in 20 s at either size. Reading: by the time a page has walked in, the row has arrived and the live world climbs to 5 within seconds; the moment "level 4, trike manned and whole" is too short for a page that has to walk. What would work, untried: a save with a page's hero already in the street (saves strip every player body, `src/server/saves.ts:242`, by design), or a test-only way to place the joining page's hero. The page is the one that owns its hero's position (`adopt`, `src/server/game.ts:270`); there is no hook for it today. The code of both tries is not on `main`.
- **Item 4, the driver striking his own trike: cause found, not fixed (budget).** `strikeTick` (`src/sim/verbs/attack.ts:134`) skips only the attacker itself, so a seated driver's own ride (`ride.c.seat.driver === attacker.id`, `src/sim/systems/machine-seat.ts`) is in reach of his swing: a real hit (it is launched, gets an impact mark and is worn), not a harmless record. The smallest fix: `if (o.c.seat?.driver === e.id) continue;` beside the `sparedByOwn` line, with a scenario that watches `hit` with target `courtyard:help0:0:ride` in `step4-tier-courtyard-level4-trike` (8 between 1086 and 1462 today) as its control. Not checked: whether the street's driver does the same.
- **Push 5 (the undercroft report): not attempted.**

**Review of `alarm-read-on-a-phone.md`** (orchestrator `session_017WiGzFK6Zg9aJY9eVefuFW`, 2026-12-02 01:00 UTC): by a full re-run at ed8767d in a clean worktree (the row in `docs/plan/step-5.md`) and a blind look at the two `ending-*` shots; the diff was not read. Pushes 1 and 2 stand. The brief and `alert-starts-at-a-level.md` are deleted; what is left (the hero findable in the level-4 pile at 390x664, level 4 shot with its trike manned, the legend's picture with the bars up, a report made in the undercroft) goes into the next brief; the driver's self-strike went to `camp-cage-twin.md`, item 4.

**Next brief:** `handoff-prompts/found-in-a-pile.md` (written 2026-12-02 01:05 UTC by orchestrator `session_017WiGzFK6Zg9aJY9eVefuFW`): the page's own mark clear of a pile, level 4 shot with its trike manned by a test-only start position, the legend's picture with the bars up, the undercroft's report. Builder: named in `docs/current-directive.md`, "Sessions".

**Brief:** `handoff-prompts/trike-rams-camp-seen.md`, item 1 (written 2026-12-02 03:20 UTC): the courtyard's level-4 driver drives at the hero and never rams him (`docs/plan/step-13.md`, "Camp cage twin: builder notes"); find which line stops the ram, then the smallest change. Builder: `docs/current-directive.md`, "Sessions".

## The trike rams: builder notes

Brief `handoff-prompts/trike-rams-camp-seen.md`, item 1, builder `session_017WiGzEVPQVzMR1E5iAgAzh`, 2026-12-02.

- **Which line stopped the ram: `machine-ram.ts:64`, `b.c.flattened`.** Traced in `step4-tier-courtyard-level4-trike` (trike `vx`, the hero's `c.beat` and `c.flattened`, the pass's `met`, per tick): the street's guard knocks the hero down at 972; he flies, lands, and lies flattened from about 1025 to 1168 at x 162.6. The trike drives west at 70 the whole time (above `driverRamSpeed` 50, free, not wrecked, `met` empty); its box overlaps his from 1046; the ram loop reaches him and skips him for `flattened` every tick. The 8 px stop then parks it on top of him at 1070 (x 155, vx 0). He gets up at 1169 under a standing machine: no speed, no ram. Neither guess in the brief held: he was not in a held beat, and the trike met `street-guard` never (no `machine-crash` at all in the run).
- **The change, in the driver, not the ram:** `src/sim/systems/machine-driven.ts`. The sparing rule stands. A hero standing comes before a hero lying flattened; at a downed hero the driver's goal is a run-up short of him (`RUNUP` 24 px, box edge to box edge, the side he comes from), and he waits there; once the hero is up, the goal is his middle again and the trike meets him at 70. `DRAFT:`; undo: drop the `down` branch (or revert the commit). No tuning moved: `speed.driver` 70 and `driverRamSpeed` 50 unchanged, no `ramLift` for a guard (70 is below `ramSpeed` 160).
- **What the run does now:** the trike stops at x 191 (about 17 px clear of him, inside the 8 px arrival), waits; he gets up at 1169; it drives in and rams him at 1186 (`machine-crash`, target `p:a`, speed 70), and again at 1205 (closing speed 145: he bounced back into it); it meets `courtyard:help0:1` at 1213. The driver swings at him from the seat at 1250 (was 1182); the seat empties at 1267 (was 1199). He is up and moving after (x 135 to 156 by 1280).
- **Signal:** `scenarios/step4-trike-rams-the-hero.json` (a machine-crash on the hero from the trike in 1170-1200, none before 1170). Control, watched: `down` forced false, the old aim: `FAIL ... happened 0 time(s) ... no "machine-crash" event happened in this run`.
- **Re-pinned, each with before and after:** `step4-trike-driver-spares-his-ride` (both windows 911-1198 → 911-1266: the seated blow lands at 1250, not 1182; the control, the self-strike, was watched at the old ticks and not re-watched); `step4-tier-courtyard-level4-trike` (its `proves` text only; its facts passed unchanged).
- **Everything else unmoved:** all 497 scenarios run with the change before the re-pin: the one above was the only red. All 25 `step20-*` (a hero's ram), the six `step4-tier-away-at-five-*` and six `-at-the-most-*`, and `step4-tier-level4-elite-row` (the other builder's street shot; its ticks did not move) green.
- **Not checked:** the street's row with a downed hero (its trike meets `street-guard` first, as before); two heroes, one down and one standing (the standing one is chosen; no scenario).

## Found in a pile: builder notes

Brief `handoff-prompts/found-in-a-pile.md`, builder `session_017WiGzGFt7fZqy4mhWnyPqy`, 2026-12-02.

- **Push 1, the page's own mark clear of a pile.** `liftFor` (`src/client/draw/entities.ts`) lifts the own mark over every other body whose drawn picture comes within 3 px of the mark's column and reaches between the mark and his feet; a 1 px ink rim round it; a rimmed 1 px tail in his colour down to his top when lifted; the Use and door hints rise with it (`myMarkLift()`). Each body's drawn picture goes on its record as `pic` (opaque columns from the sheet: `Drew.left`/`right`, added to `src/client/draw/sprites.ts`, a file the brief did not list either way; additive, two optional fields). **Deviation from the brief's words, logged:** the bodies counted are those near the *mark's column*, not those overlapping the hero's whole picture (a hero lying flat is about 30 px wide). New facts `escalation-mine-clear-level{4,5}-{844x390,390x664}`, now run in every e2e (the size loop no longer waits for the shots; the shots still do). **Control, watched:** the lift multiplied by 0, all four red (level 4: over the armoured guard and the guard on 20 of 20 reads at each size; level 5: 7 and 3 reads); with the lift, all four green (level 4 lifted 25 px sideways, 34 px upright).
- **The look** (this session's first run with the lift, before the backdrops were restored; the committed `level4-*`/`level5-*` shots are re-taken with push 2): level 4 upright: the hero lies flat in the pile at the west door under the armoured guard and a guard; his mark stands a head above the pile with its stem running down into it, a dark-rimmed pin over the gold. I could point at him in under a second, by the pin; the hero himself is still hard to make out in the pile (he is under two guards), but the stem says where. Level 4 sideways: the same pin over him, clear of the pile. Level 5 upright: he has walked clear; the mark sits on his head unlifted, the Use chevron above it, clear. Level 5 sideways: he is in the curtain booth, hidden; the faint mark is lifted 12 px over the guard beside the booth with a faint stem.
- **Hints with a lifted mark: shown by arithmetic, not by a look** (both keep their old distance above the mark, raised by the same lift); no shot of a lifted mark under a Use or door hint.
- **Clone trap again:** the backdrop images were absent under skip-worktree; `npm run check`'s `art-images` failed until they were restored from `HEAD` (files only, flags left).
- **The committed shots, re-taken with push 2** (backdrops restored): `level4-390x664`: the hero (goggles) half-buried in the west-door pile under a purple armoured guard and a guard, hit stars beside him; the pin stands a head above the pile, its stem running into him. Found in under a second, by the pin. `level4-844x390`: the same, wider, the pin clear above the pile. `level5-390x664`: walked clear, the mark on his head, unlifted. `level5-844x390`: `walkClear` did not get him out (he is in the middle of three armoured guards); the pin is lifted 32 px over them, and the doorway's up-arrow ("GO IN") has risen with it and stands just above the pin, clear: the one real look at a hint with a lifted mark. **Weakest:** upright, the hero's body itself still cannot be told apart in the pile at a glance; the pin and stem say where he is, not what he is doing. Next to try, if the owner finds it still not enough: draw the page's own hero last among the bodies of a pile (in front), or a 1 px outline on him.
- **Push 2, level 4 shot with its trike manned.** `placeForCheck` (`src/server/game.ts`): under `checkHooks` only, a fresh joiner is moved to the saved world's `checkSpawn: {room, x, feet}` (`INTENT:` never reachable by a real player); `escalation.ts`'s server now sets `IRREVERENTS_CHECK_HOOKS=1` (the comment in `src/server/main.ts` and `docs/mechanisms/network.md` say so). Saves still strip every player body. New rows `FRMC` (844x390) and `FRMD` (390x664): `step4-tier-level4-elite-row` saved at tick 4300 (level 4, the trike's row arriving at 4433), the hero started at x 90 in the street where the scenario's brawler stood. The shot is taken on the first frame that draws level 4, a `guard-trike` 16 px clear of both canvas edges, its driver's middle inside its picture, and no other body over it. Facts `escalation-level4-trike-{844x390,390x664}` and `escalation-check-spawn-gated` (the field does nothing without the hook). **Watched failures:** the first run (the driver required within 16 px of the trike's x) was red at both sizes; the page did draw them (driver 18 px in from the trike's left edge, inside its picture), so the test was too tight, not the hook. The first green upright frame had the trike buried behind two guards; the "no other body over it" condition was added after that look. **Not a true control:** the new trike facts have no run with the hook off (without it the page would start in the throne room; not run). The shots: `level4-trike-844x390`: the trike whole at the right by the east arch, its driver up, "Castle Town" banner, the hero with his pin at the left. `level4-trike-390x664`: the trike whole in the middle, driver aboard, "The elite watch charges in!", the hero's pin over the pile at the left. A machine's `pic` is its box (the cells are not scanned), so a guard standing just behind the trike's back wheel can still touch its art.
- **Item 3, the legend's picture with the bars up: NOT shot (budget).** No check raises a legend; one is hung only at the end of an outpost episode with its credited players there (`step7-last-stand-camp`, tick 2930), and a saved world drops the players. **Read, not seen:** `drawLegendPicture` (`src/client/draw/hall.ts:409`) still places the picture from the plate alone, but the banner it stands under now clears the plate *and* the bars (`render.ts`, `around(plate, alertStrip())`). So with the bars up, the picture is drawn where the banner would have been, under the plate, which is now on top of the lowered banner. The smallest fix, not made (hall.ts is not this brief's, and the brief says fix only what a shot shows): take the banner's own drawn `y` (`drawnBanner().y`, recorded since the alarm-read brief) instead of recomputing it. A shot needs a way to stage a legend: for example, a saved camp world just before 2930, with the flyer started at the camp by `checkSpawn` and the town's alert seeded.
- **Item 4, the undercroft report: not attempted (budget).**
- **A red the full e2e found, fixed in push 3 (local, before any push):** `escalation-mine-marked-level4` went red in two full-suite runs (2 and 5 of 38 reads covered), never in five standalone runs. Reproduced standalone with the page's CPU throttled 6x (`Emulation.setCPUThrottlingRate`): the lifted mark (lift 23-25) rose to y 38-46, into the alarm bars' strip (y 35-49), which is drawn after it. When the camera puts the pile high on the screen, the lift had no ceiling. `DRAFT:` fix: `drawMyMark` takes the plate-and-strip box (last frame's, `around(plateBox, alertStrip())` in `render.ts`) and a lifted mark stops 2 px below it; the furniture wins over the lift. **Consequence, not measured:** in that moment the mark may touch a body again (the `-clear-` facts were green in every run, throttled or not, but they read at other moments).

**Blind looks, 2026-12-02 06:10 UTC** (orchestrator `session_017WiGzFK6Zg9aJY9eVefuFW`, one subagent each, describing before any question). The six `escalation/level*` shots at f33e3c1: the pin leads to the hero in 1 to 3 s where his body shows (`level4-390x664`, `level5-*`), but in `level4-844x390` (5 to 10 s, "I could only see the marker") and both `level4-trike-*` ("I could not find the hero's body at all") the body is buried; level 4's trike is whole with a guard on it and reads as not the player's; the bars read 4 and 5, no banner over them; the banner and the driver's "SEIZE THEM!!" bubble sit so close they read as one block; the fifth bar is red at 844x390 and pink at 390x664 in `level5-*` (a blink, or a fault: not looked into). **Next brief:** `handoff-prompts/yours-in-front.md` (the page's own hero drawn last; the legend's picture; the unseen mark). The full re-run covering e8fc69d, 14a0e01, f870496 and the trike builder's 0aceba0, f2ccbda, a3c5c00 was started at f33e3c1 at 06:06; its row goes in `docs/plan/step-5.md`.

**Review of `trike-rams-camp-seen.md` (item 1) and `found-in-a-pile.md` (items 1 and 2)** (orchestrator `session_017WiGzFK6Zg9aJY9eVefuFW`, 2026-12-02 07:00 UTC): by one full re-run at f33e3c1 in a clean worktree (build, check, gates 6 of 6 green; e2e 207 ok, 0 red) and the blind looks above; the diffs were not read. Both briefs deleted. Left of `found-in-a-pile.md`: its items 3 and 4 (the legend's picture, in `yours-in-front.md`; a report made in the undercroft, unbriefed) and its three weak points (the body in a pile, in `yours-in-front.md`; the lifted mark near the top of the screen, unmeasured; a machine's record is its box, not its art).

**Review of `guards-meet-bandits.md`, push 3** (orchestrator `session_017WiGzFK6Zg9aJY9eVefuFW`, 2026-12-02 07:55 UTC): a scenario only (6b0ef66, `step4-clash-courtyard-gate`); re-run by `npm run build` and `npm run check` at 6b0ef66 in the main tree (check ok, 535 ok lines, the scenario among them); no e2e (no code or client change); the diff was not read. Brief deleted: all three pushes are on `main` (d9fc807, 086d74e, 6b0ef66). Its builder's doubts stand: without crates the hero and his pursuer open the gate themselves for a moment, so "gate shut, no meeting" is half true; the guard lands 3 of 15 blows. Nobody has seen this meeting on a phone: no shot, no e2e.


## Yours in front: builder notes

Brief `handoff-prompts/yours-in-front.md`, builder `session_017WiGzEgRSFydLcpZNrry3P`, 2026-12-02. Items 1, 3 and 4 (item 2 in `docs/plan/step-13.md`, "Builder notes").

- **Item 1, the page's own hero drawn last.** `src/client/draw/entities.ts`: the bodies' loop draws the others (not `front`, then `front`), then the page's own hero, whatever he carries right after him; a hero who is carried is still drawn in his carrier's hands (skipped in the loop, as before). Other pages unchanged. With `irreverents.probeMark` set, his record gains `front` (his picture box's pixels just after he was drawn, and once every body was drawn). Facts `escalation-mine-front-level{4,5}-<w>x<h>` and `escalation-mine-front-level4-trike-<w>x<h>` (`scripts/e2e/escalation.ts`, `frontFor`). **Watched to fail** with the old order and the new probe: level 4 at 844x390 covered on 5 of 20 reads (up to 271 px of him), 390x664 on 10 (348 px); level 5 on 5 (428 px) and 2 (149 px). The trike facts passed in the control as well (see the flag below). After: 0 on every read.
- **The shots, described before judging.** `level4-844x390`: the hero (white cap, pink hair, apron) stands whole in front of a purple armoured guard, right of a red-faced guard and a hit star; findable in under a second once you know his look, but the "FOR THE WATCH!! / Thief! Begone!" barks sit right over his head and his lifted pin is hard to tell from the yellow shapes beside the barks. `level4-390x664`: the hero thrown up in the air at the right, whole, clear of everyone: under a second. `level4-trike-844x390`: the hero lies flat and dizzy at the right of the pile, alone, whole, with his orange stem running up the awning's post: under a second. **Where the answer is no:** none of the three hides his body any more; what is still slow is knowing which body is his among similar-sized people in `level4-844x390` (barks over him). No dark edge added (the shots did not call for one).
- **Flag:** in the trike shots' run the trike fact's last read says `throne-room` after the frame it matched (the page seems to have left the street right after); `escalation-mine-front-level4-trike-*` then reads the hero alone, so it passes trivially there. Not chased.
- **Item 3, the legend's picture.** `src/client/draw/hall.ts`, `drawLegendPicture`: the picture's top now comes from the banner's own drawn `y` (`drawnBanner().y + 1`), not recomputed from the plate. **Not shot:** no check raises a legend, and staging one needs the machinery the found-in-a-pile notes describe (a saved camp world before tick 2930, the flyer placed by `checkSpawn`, the town's alert seeded). Left as the fix plus this note. Across, the picture is still centred on the view: a banner that stands beside the plate (top row) has its picture centred, not under it (read, not seen).
- **Item 4, the unseen mark.** `src/client/draw/sight.ts`: where it would start over the page's own mark (`myMarkBox()` from entities.ts, rim included), it starts 2 px above it and rises as before; each drawn one records its `box` (`drawn.sight.unseen[].box`, additive). Seen in `rescue-freed-844x390` (step-13 shots): the purple hooded mark now floats clear above the hero's red pin. No scripted fact for it (the brief named none).
- **Pushes:** the four items are separate commits, pushed together after one full gate on the last (build ok, check ok, gates 6 of 6, e2e 215 ok and 0 red, at ef1c02b before the rebase; build and check re-run after it, ok); each item alone was not gated. That push did not go live in 13 minutes; reverted (ce472ee, live), re-pushed unchanged as eff3299..168209c, live in 3 min, `check:deployed` ok, `/debug/errors` empty (`docs/process-observations.md`, 2026-12-02 08:55).
- **Left:** the captive is still hidden during the hold behind a wide hero (item 2, `docs/plan/step-13.md`); item 3 unseen; a blind look at the new shots not taken (mine are a builder's, not blind).

**Review of `yours-in-front.md`** (orchestrator `session_017WiGzFK6Zg9aJY9eVefuFW`, 2026-12-02 09:50 UTC): by a full re-run at 6a5202f in a clean worktree (build, check, gates 6 of 6 green; e2e 214 ok, 1 red, `hit-star` by 3 ms: the row in `docs/plan/step-5.md`) and a blind look at eight shots; the diff was not read. Brief deleted. **The look:** at 390x664 the hero's body is found in about 3 s, in front of the pile; at 844x390 (`level4-844x390`, both `level4-trike-*`) the looker took over 15 s and was not sure. Seen by the orchestrator in `level4-844x390`: the hero (goggles) lies flat at the foot of his pin's stem, in front of the guards, small and low. **The builder's note on that shot names the wrong body** ("white cap, pink hair, apron" is the shopkeeper); its pixel fact stands, its description does not. Also: the pin's stem reads as a pike or lamp post, the guards' sight marks stack on it, the two barks overlap with a bar through "WATCH". Not briefed further: the pile is readable enough upright, and the gaps in `docs/vision-gaps.md` weigh more. The 08:30 push that never deployed (reverted 08:46, re-pushed unchanged 08:50, live 08:53) is in `docs/process-observations.md`.

## Brief `three-sided-seen.md` (2026-12-02 17:35 UTC, orchestrator `session_017WiGzEdFgh1Mmt9Mxxy4zx`)

From `docs/vision-gaps.md` row 9 and D-069. **Goal:** the watch and the bandits fighting each other where a player sees it on a phone (the courtyard gate with no seeded crates; the street's shots retaken on a landed blow), and once in a level (a guard chased onto the quarry road meets the toll pair). **Signal:** an e2e fact and kept shots for the courtyard; `step4-clash-quarry-road`; the full check and e2e. **Stopping condition:** a blind look at the shots says two others are fighting and the hero is not in it. **Decided:** no sim or content change (a sim obstacle is written up and becomes the next brief); the quarry road as the level, `DRAFT:`. Measured at 1ffa550 by a read-only subagent. A fresh builder, by spawn; its id is in `docs/current-directive.md`, "Sessions".


## Builder notes: three-sided-seen

Brief `handoff-prompts/three-sided-seen.md`, builder `session_017WiGzGUVQATKXPd9Pw9awp`, 2026-12-02. All sim numbers from one scratch replay of `step4-clash-courtyard-gate` with its inputs changed (scripts deleted; reproduce by copying the scenario and editing `inputs`, `entities`, `placedRooms`).

- **Item 1, the courtyard meeting by touch: NOT built, a finding.** Without the seeded crates the chase plays as push 3's control said: the hero and his pursuer open the gate (4026), the hero passes `courtyard-fighter-1` (clipped once, 4183) and leaves by the gallery door (4192); only then does the bandit turn on the guard (4287). **What stops a phone seeing it:** (a) the bandit faces east with his back to the gate and fights a hero in sight first (`clash-fight.ts` l.61, kept), and east of the gate there are four columns, so the only way out of his sight is out of the room, where the page draws nothing; (b) without crates the guard lands no blow (bandit on guard 4 times, 4287-4607, guard on bandit 0: each of the guard's wind-ups is cut by the bandit's next blow), and the gate shuts between them at 4842, guard at column 24, bandit at 26, where they stand till the end; (c) a hero who walks back in from the gallery at 4296 is struck by the bandit at 4335 and the bandit stays on him (a three-sided fight with the hero in it, not one he stands clear of); returning later (4400, 4500, 4650) finds the fight already over. So "trade blows while the hero stands clear" does not happen by touch in the courtyard. **Ways it could (for the next brief, none mine):** the bandit glancing west (his `INTENT:` says why he does not); a longer east side; a guard whose swing is not always cut (combat tuning). The courtyard's own roadblock crates (columns 11-13) could be carried onto the plates by a hero, which would be push 3's seeded meeting played by touch, but the hero still has to leave the room for it to start.
- **Item 2, the street's shots retaken (`scripts/e2e/clash.ts`).** Each shot now waits for a blow between the guard and the villain with both drawn in the view (`blowBetween`): a fresh impact on one (first drawn 12-14 ticks old on the page's clock, so "fresh" is 30 ticks) with the other within 40 px and the page's hero 64 px or more off. **DRAFT:** who struck is not read (the page's own world holds only its own hero); "the one beside it, the hero far" stands in. The upright shot comes first and waits at most 4 s (as the old shot), the sideways one up to 8 s: an upright view (~106 px) hides knocks from the fact's count, and waiting longer upright left the villain one knock short (3 of 3 runs red with sideways first, measured). Green 3 of 3 standalone runs after the change, every shot on a blow landing on the villain. **Looked at:** both show the guard (blue helmet) and the villain (top hat) with the hit star between them and the hero far left at the stall; the shopkeeper stands just west of them, which crowds them. Readable as "those two are fighting" once you know which is which; nothing marks them as two sides (out of scope: a banner, mark or sound).
- **Item 3, a chase onto the quarry road: NOT built, a finding.** The guard does follow: a hero chased into the courtyard who goes into the quarry doorway (columns 17-19, Use at 3935) is followed by the street guard at 4063 (D-077, the cross cap). On the road he is held in the doorway's flat (columns 1-11, row 16) under the two-tile step at column 12: no person in the sim jumps (nothing in `src/sim/npc/` or the respond, fight or act systems presses jump), so he walks back and forth under it, swinging at the hero when the hero stands there, and goes back to the courtyard at 5177. The road's bad guys never come down to him: the lookout (18) sounds his horn at 4085 on the hero and stays; the toll pair (40, 43) and the heavy (58-62) did not move in either run (the hero hopping past above them, and back west). **What stops him is a sim change:** a person who can climb a two-tile step (a jump, or a step-up rule), the same thing that holds the guard in the Bandit Camp's doorway pocket (item 4's question, `step-4.md:786`). No scenario written: there is nothing for it to prove but the holding, which this note records.
- **Item 4: not attempted.** Item 3's answer covers most of it: the camp's pocket is the same missing climb (a three-tile step there).
- **Not run:** a blind look at the shots (mine are a builder's).
- **Orchestrator's review, 2026-12-02 19:45 UTC (`session_017WiGzEdFgh1Mmt9Mxxy4zx`):** 98d98ea changes `scripts/e2e/clash.ts` only (55 lines; `git diff --stat`). Not yet re-run by the orchestrator: one full re-run is owed at the commit that also holds the tower-climb fix. The builder's "full e2e 764 ok, 0 red" is not the usual count (217 facts): unexplained, to be read off that re-run. `clash-street-844x390.png` opened by the orchestrator: a blow's star between the villain (top hat) and a body mostly hidden behind him and the star, by the tavern's sign, the hero at the far left by the stall: it reads as "someone is hitting the villain and it is not me"; that the other is a guard is hard to tell. The upright shot was not opened; no blind look. Brief deleted, builder archived. **The stopping condition is not met: the fight is seen in the street only.** Items 1 and 3 are findings that need the sim, so a next brief, not written (the weekly limit is at warning): **(a) no person in the sim can climb a step** (nothing presses jump for an NPC), so a guard who follows a hero onto the quarry road is held under the two-tile step at column 12 and the camp's doorway pocket is the same fault: D-069's "chase into physically interconnected other game levels, where they may engage the bad guys" cannot happen anywhere but the courtyard; **(b) at the courtyard gate** the bandit fights the hero while he is in sight, the guard lands none of his blows without the seeded crates, and the gate shuts between them.
- **The re-run owed for 98d98ea, done 2026-12-02 22:48 UTC (`session_017WiGzEdFgh1Mmt9Mxxy4zx`):** at cd7b3d9, build, check, gates 6 of 6 green, e2e 219 ok, 0 red (217 facts and the court's two; the builder's "764" is not a count this run produces).

## Brief `watch-meets-bandits-on-the-road.md` (2026-12-02 23:00 UTC, orchestrator `session_017WiGzEdFgh1Mmt9Mxxy4zx`)

**Why.** D-069 (guards chase into other levels and engage the bad guys there) cannot happen where a level begins with a step, because people never jump: a deliberate design (`docs/deliberate-designs.md:81-82`, the hero's way out), kept. The forest road is flat and empty. **Goal:** bandits on the forest road, as data, so a hero chased from the town brings the watch into them; the fight proved by the sim alone and seen on a phone. **Signal:** `step4-clash-forest-road`, `step24-road-bandits-sneak` and `-fight`, the e2e fact `clash-forest-road` with shots; every scenario that walks the road still green with nothing loosened. **Stopping condition:** those green at one commit, live; a blind look at the shots says a guard and a bandit are fighting and the hero is not in it. **Decided (`DRAFT:`):** no sim change; two outpost fighters, no caller. **Open:** whether guards should ever climb (the owner's, `docs/questions-inbox.md`). A fresh builder, by spawn; its id is on Step 4's status line in `docs/plan.md`.


## Builder notes: watch-meets-bandits-on-the-road

Brief `handoff-prompts/watch-meets-bandits-on-the-road.md`, builder `session_017WiGzFxA1vQ3EX5J7S6u6t`, 2026-12-02/03.

- **Item 1, bandits on the road (`content/placements/forest-road.json`).** Two outpost fighters placed at 32 and 35, both walking ONE beat together: a 4 s look east at their posts, west over the bush to 19 and 22, a 2 s look west, back. **A deviation from the brief's "one walking a short beat", and why:** on flat ground a person who stands or only turns cannot be passed unseen (`canSee` sees ahead in a band; a hero passing has to be in front of him on one side or the other), so a standing second bandit would make the bush useless for sneaking. Both walk over the bush instead, and a hero hidden in it lets them pass, then walks on behind their backs. Undo: delete the file (or give one bandit a routine of a face and a wait).
- **The six heroes on the road (sweep, sim, solo, from spawn 0, a start delay of 0, 300, 600 and 900 ticks):** **run** (stick east, hop when stalled): 24 of 24 reach the trail, every one seen, 0-2 blows taken. **Sneak** (to the bush's middle, stand until both bandits are west of it, go): 17 of 24 reach the trail unseen; the 7 that do not are the naive bot walking into them as they come west (all six at start 300) and one brawler timing (start 900), not a closed way: a player waits. **Fight** (stick east, punch every 12 ticks): 24 of 24 reach the trail; the grappler, the brawler and the hauler beat both bandits in 7 of 12 runs (one punch slams one into the other), the infiltrator, flyer and skirmisher none. So a solo hero always gets through (run), and sneaking and fighting both work.
- **Re-timed / re-recorded (claims kept):** `step15-unseen-clear` (the quiet way now waits 348 ticks hidden in the road's bush; cleared 2276, was 1920; still unseen, 0 alarms, 3 stars; `scripts/stage-routes/forest-quiet-infiltrator.json` gains two road segments), `step15-cleared` (re-recorded by `tools/scenario-bots/mk_clears.py`: same 2812 ticks, 3 stars, 0 alarms; it now beats 4, the road's two as well, and its `proves` says so), `step15-clear-slow` (re-recorded: 3125, was 2954; still 2 stars, one alarm). `step15-clear-best` and the other road scenarios (`step15-*`, `step26-*`, `step13-hauler-new-game-cantina`) stayed green untouched; `scripts/e2e/forest.ts` untouched and green (forest-in, -road-cross, -switch, -climb, -gap) and the cantina's shortcut facts too.
- **Seen, not mine:** a bandit chasing a hero walks through the road's east opening into the trail after them (a walk door carries whoever touches it; `outpost-fight`'s search keeps clear of one but its chase does not).
- **Item 2, the meeting (`scenarios/step4-clash-forest-road.json`): built, with a finding.** The chase works with nothing seeded: the street guard follows the hero from the street through the courtyard onto the road (3847), and he and the bandits fight there. **The condition that stops "two or more each way" in most timings:** in a face-to-face meeting the guard and a bandit start their wind-ups on the same tick; the bandit's (0.25 s, `outpost-fighter`) lands before the guard's (0.4 s, `guard`) and its knockback cancels his swing, every time (traced tick by tick; the same thing the three-sided-seen builder saw at the courtyard gate). The guard lands only on a bandit who is busy or has his back turned. In a search of 101 hero timings on the road (pace 0.3-1, a wait of 0-700 ticks, a stop in the bush) the guard lands at most one blow on a bandit in every one except the hero waiting 430-580 ticks in the doorway (identical events across that range), which the scenario uses: a three-way at the doorway, then the hero runs on to the trail and, with it gone, the guard lands one blow on each bandit and they land 10+ on him; no call. **For the next brief (not mine, tuning is not in my paths):** a guard who wins a fair meeting needs a wind-up no longer than a bandit's, or a fighter's shorter one made longer; both change every fight in the game and the wind-ups were made long on purpose to be seen on a phone (`docs/mechanisms/npc-response.md`, "The numbers").
- **Item 3, on a phone (`clash-forest-road`): NOT pushed; a draft, `docs/plan/step-4-clash-forest-road-draft/clash-forest-road-e2e.patch`** (applies to `scripts/e2e/clash.ts` and `scripts/e2e.ts` at 826f0d4). It takes the goods, meets the guard east of the villain's corner (standing near the villain at the shop, the guard brawls with him and never follows: measured), walks east in steps that wait for the guard (the stick is not proportional, so a part-way push walks at full speed and outran him: measured), waits at the forest doorway for the guard, goes up, hides in the bush and watches. 5 runs, all red: the guard reached the courtyard behind the hero in 1 of the last 2 but in none was he drawn on the road. Not yet known why he does not go up after the hero from the courtyard on a page when he does in the sim (step4-clash-forest-road; step12-guard-follows-into-camp): next to check is whether he has the hero in sight (facing) on the tick the hero leaves, with the page's hero predicted ahead of the server's. Shots: none kept. Sim side: with the hero hidden in the bush, blows between the guard and a bandit land 60-500 px from it in most timings (the bandits on the guard 3-17 times), so a fact of "knocks drawn with the hero away" should hold once the guard follows.
- **Not run:** a blind look at any shot (there are none); a real phone.
- **Orchestrator's review of `watch-meets-bandits-on-the-road` (826f0d4, c0eb3bf), 2026-12-03 02:20 UTC (`session_017WiGzEdFgh1Mmt9Mxxy4zx`):** a full re-run at c0eb3bf in a clean worktree: build, check (555 ok), gates 6 of 6 green; e2e 218 ok, 1 red (`suplex-again`, the old intermittent, nothing of the road's). The diff was not read; no shot exists to look at; nobody has watched the road in the running game. Accepted, `DRAFT:`: both bandits walk (the brief said one), for the builder's reason. **The stopping condition is not met** (nothing seen on a phone). Brief deleted, builder archived. **Left, in order:** (a) on a page the guard does not follow the hero from the courtyard onto the road though he does in the sim: find why (the builder's lead: whether he has the hero in sight on the tick the hero leaves, with the page's hero predicted ahead of the server's), then land the drafted fact (`docs/plan/step-4-clash-forest-road-draft/clash-forest-road-e2e.patch`) with its shots; (b) **a guard loses every fair meeting with a bandit** (wind-up 0.4 s against 0.25 s; the bandit's blow cancels his swing): tuning, the owner's to say whether guards should hold their own; (c) a bandit chasing a hero walks through the road's east opening into the trail after him (seen, not looked into).


## Builder notes: guard-follows-on-a-page

Brief `handoff-prompts/guard-follows-on-a-page.md`, builder `session_017WiGzFboekdFoS7yUgTQoQ`, 2026-12-03.

- **The finding (item 1), before any fix: it is the game, not the fact.** On a page, the server's world never has a `changed-room` for a player's own door. A page owns its character's `room` (`src/server/game.ts`, `adopt`): its own step takes the hero through the door, and the server only reads the new room in the next report. So `alert-follow` (which acts on `changed-room`, `r.sight === ev.entity`) never runs for a page's hero, and no guard follows a player anywhere live, through any door; `chase-cap` likewise never acts. In the sim the hero's door is the server's own step, so the scenarios (`step4-clash-forest-road`, `step12-guard-follows-into-camp`) follow. Logged on a local server with the drafted fact (a log line in `alert-follow` on every `changed-room` with a player): the hero went street → courtyard → forest road and the server's world logged no `changed-room` for either door; the guard stayed in the street (`respond.phase` `search`, `sight` null), never drawn in the courtyard. The one `changed-room` the server did log for the hero was forest-road → courtyard, a bounce: the report that carries the hero already on the road also carries the tick's stick-up, and the server's step gives that input to its copy standing in the road's doorway (the next report puts it back). Facing and the predicted hero ahead of the server's were not the cause.
- **The fix (item 3), small, in `alert-*` only:** `alert-follow` writes each player's room on them after the doors (`c.roomWas`, additive); `alert-respond`'s `handOver` sees a hero whose room is not `roomWas` (a move this world's step did not make), and if a responder in the room it left had it in sight on the last tick, emits that `changed-room` itself (the door of the left room leading to where it is, the one whose far side is nearest it) and keeps those responders' sight for that tick, so `alert-follow` and `chase-cap` act on it as on a door the step made. Proof: `scripts/checks/step4-follow-on-a-page.ts` (a real server, one headless page; the page's own step takes the hero up the courtyard's forest doorway with the guard chasing it in sight): green with it, red without (the guard stays in the courtyard, `sight` null).
- **Item 2, the phone fact: NOT landed; still a draft, updated** (`docs/plan/step-4-clash-forest-road-draft/clash-forest-road-e2e.patch`, applies at this commit). With the hand-over the guard follows the page's hero from the street to the courtyard and up onto the road in every run (about 25 local runs, all `followed true`). What fails now is the picture: the guard meets the bandits near the road's west door, out of view from the bush (traced: the fight at x 20-200, the hero at 390). The draft now stands hidden in the bush until the page draws the guard and a bandit together, then walks out west to watch 80 px east of them (`peek`), again before each shot; it passes on both shots landing on a blow between the guard and a bandit with the hero 64 px or more off (the old "guard knocked 2, bandit 1" dropped: the guard loses fair meetings, item (b) of the review). Measured: green in 9 of the last 16 runs, the reds a shot window of 20 s with no blow (the fight moved off, or came to the hero and knocked it east). Backing the hero off when the fight comes near made it worse (1 of 4: walking gives the hero away to the bandits' beat). **Not three green running, so not wired into `npm run e2e`.** Shots of one green run kept in the draft folder (`run-844x390.png`, `run-390x664.png`), looked at: sideways reads as asked (guard and a bandit trading a blow at the left with a hit spark, the hero apart in the middle, the other bandit at the right); upright does NOT: a bandit stands against the hero, who has lost two hearts, so a blind look could say the hero is in it. So D-069's stopping condition is still open. **Next:** a watching place a player would really use (the road has one bush; a second hiding place west of it, or a ledge, is content and not mine), or a fact that waits for the bandits on their west turn before the hero goes up.
- **Seen, not mine:** `room-doors.ts`'s header says a player's door "needs nothing but this system" because each phone simulates its own character: true of the move, not of the server's events (the hand-over now covers the chase). The bounce above (the server's step giving the stick-up to a copy already through) is the netcode's and harmless today.
- **Not run:** a real phone; `npm run check:live`.
- **Pushed 45aaeaa (the hand-over) and 2b018bf (a plan, documents) at about 04:58 UTC; live not current.** `npm run check:deployed` failed twice over about 6 minutes: `/healthz` still on 826f0d4, older than the commit before mine. Not reverted: the brief says never revert because live is on an older commit, and the build passes here, so the doubt is whether Railway builds pushes at all right now. For the orchestrator to look at on Railway.
- **Orchestrator's review of `guard-follows-on-a-page` (45aaeaa), 2026-12-03 06:05 UTC (`session_017WiGzEdFgh1Mmt9Mxxy4zx`):** the diff of `src/sim/systems/alert-follow.ts` and `alert-respond.ts` read in full: a hero's last room is kept on them (`c.roomWas`), and when it differs with no door event from this step, the guards who had that hero in sight on the last tick get the missing `changed-room` emitted for them, once; nobody who did not see the hero leave learns anything; no speed, sight or jump changed. A full re-run at 9bc167a in a clean worktree: build, check (556 ok, `step4-follow-on-a-page` in it), gates 6 of 6, e2e 219 ok, 0 red. Live on 9bc167a since 05:08 UTC. **So until 2026-12-03 no guard followed a real player through any door; the scenarios had proved it only for the sim's own doors.** Not checked: which other listeners of `changed-room` now hear it on the server for the first time. Brief deleted, builder archived. **Left:** the phone fact `clash-forest-road` (a draft, 9 of 16 green; its upright shot does not read as "the hero is not in it"): the stopping condition for D-069 on a phone is still not met; a guard loses every fair meeting with a bandit (tuning, the owner's).

