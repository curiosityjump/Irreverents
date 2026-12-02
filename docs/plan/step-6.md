# Step 6 — The king who never stops talking

**Reference.** Plan step; its status line is in docs/plan.md.

## 2026-12-02 09:35 UTC: slice B (the court) is released to a fresh lead

Orchestrator `session_017WiGzFK6Zg9aJY9eVefuFW`. The hold below was "behind the eight first playables". An audit of `main` at 6a5202f against the owner's eight (a subagent, from the repository only, nothing run; `docs/vision-gaps.md` once its status column is refreshed) reads: five a player can do today (heists and stealth, hidden places, escalating chases, stealing, risk), three partly (puzzles, characters to unlock, vehicle hijacking). The same audit ranks the throne room first of the gaps left (row 13): it still places only the king, the throne and three crates, and the king has no response logic, so hitting him calls nobody; row 1's "nobody bad in the throne room" waits on it too. So the hold is lifted, `DRAFT:` (`docs/decisions-log.md`, 2026-12-02): a fresh lead claims this step and writes slice B from what Steps 3 and 4 have landed since (the window, `breakable` with `"look": "window"`; the town's people, tiers and dispatch; `docs/mechanisms/npc-response.md`). What has changed on `main` since the handoff notes below were written is large: re-measure before leaning on any line of them. Workers: one at a time (`docs/current-directive.md`, "Sessions"); one other builder is running (`cantina-shortcuts.md`, Step 26).

## 2026-11-23 19:40 UTC, the owner's verdict after playing: nothing here is briefed

**Owner, 2026-11-23 ~18:30 UTC, to Vision Partner, first-hand, after playing
on a phone** (`docs/vision.md`, "The measure"):
> Remember the original intentions for the game and make sure things align with it. I want to play it as I described it.
> There are no heists or stealth yet, no puzzles, no hidden places to explore, no characters to unlock, no escalating combats or chases, no power/item stealing,  no vehicle hijacking, no risk. Virtually everything described in the vision docs that would make the game genuinely fun to play is yet to be seen at all

The re-plan from these words is `docs/plan/core-loops.md`. None of the eight
loops the owner names is this step's, so slice B (the court) is **not briefed
and waits** behind the eight first playables. One thing from that plan touches
it: playable 8's stone plate can be pressed by the king thrown down through
the throne room's stained-glass window, which is the kind of thing the court
should one day see.

## Why

**Owner (Drive, doc 01), via `docs/vision.md`** lists it among the
confirmed features: "irreverent anti-story protagonists; royal audience
running gag." **Owner (Drive, doc 03, "strongly endorsed signature
concept"):**
> If the player politely does nothing, the king continues droning on almost indefinitely. He never reaches a normal "now go begin the game" handoff. The game begins when the player chooses to act. … There is no forced quest acceptance, scripted skip prompt or "press X to continue" that resolves the opening as ordinary exposition.
>
> If the player actually allows the speech to continue for approximately THREE HOURS, it finally becomes an unexpected end-credits sequence.

This is the first thing the owner and their brother-in-law will see, and
the fastest way for the game to say what it is (golden scenarios G-01 and
G-02, doc 12).

## Goal

The game opens in the throne room with the king already mid-speech. He
never stops and nothing waits for him: from the first second both players
can run around, poke at things, hit him, or just leave. The court reacts
when they do. And if someone really does stand and listen for about three
hours, the speech turns into the credits.

## How to cut it (a suggestion, not a rule)

**The first half needs only the throne room and Step 2's bodies, and is
the fastest way for the game to say what it is. Land it first, alone:**
both players appear in the throne room with the king already talking; a
slow ribbon of his words that nobody has to read; no prompt and no locked
door; he is a body like any other, so he can be hit, lifted and thrown,
and the speech belongs to his body, so he keeps talking wherever he ends
up; the stained-glass window behind the throne breaks when something
heavy enough goes through it (doc 03: "players wonder if they can suplex
him through it"). None of that waits for Step 4.

**The second half** is the court's reaction (Step 4's moods, a call for
help, guards) once Step 4's rules are on `main`, and the three-hour
ending. If the night runs short, the first half alone is worth shipping.

## What's decided

- **No gate of any kind:** no "press to continue", no locked door, no
  rule against fighting during the speech (doc 03, "Player agency from
  minute one").
- **The reaction yields play, never a game over or a reload** (doc 03's
  acceptance test; D-019).
- **The speech is the one place with a lot of words, and it is still not
  dialogue:** nobody has to read it and it never asks for a reply. It
  shows as a slow ribbon of text or a speech bubble that can be ignored.
  It must not visibly loop (doc 03: "Avoid an obvious short looping audio
  sample"; doc 12, G-02: "No short obvious loops").
- **The speech's words are the owner's taste.** Write a long placeholder
  (solemn, increasingly digressive, in doc 03's spirit), keep it in a
  data file, mark it `DRAFT:`, and list it for the owner. Use by default
  (D-096).
- **The king and his court are ordinary people of Step 4's kind** (roles,
  three modes, a call for help), placed by data in Step 3's throne room.
  No special-case engine code for the king beyond the speech clock.
- **The three-hour ending is real, secret, and for uninterrupted
  listening** (D-033: "Approximately three hours of uninterrupted
  listening triggers a secret, seamless actual end-credits alternate
  ending"; D-032: "the king does not naturally stop talking if players
  wait"). The count runs only while the audience is undisturbed and
  someone is in the throne room listening; disturbing the court (anything
  that changes its mood) or the last listener leaving starts it again.
  No countdown, bar or hint. The king's own words run on into the
  credits with no cut. It is never a clock since the server started. The
  script proves it by running the simulation fast, headlessly.
- **Doc 03's props are examples, not a blueprint** (champion, advisor,
  caged beast, the stained-glass window). Pick the two or three cheapest
  that give "at least three compelling distractions within 30 seconds",
  placeholders all.

## What's open (the lead's to measure and decide)

- Which distractions, and how the court reacts to each: read
  `docs/design-library/01-vision-and-narrative/03-opening-the-never-ending-royal-audience.md`
  in full, then Step 4's rule tables as built.
- What a reload, a dropped connection or a server restart does to the
  count, and whether one of two players wandering off while the other
  listens interrupts it (the library leaves "save/replay state" open).
  Pick the simplest, `DRAFT:`, log it.

## Feedback signal

1. A fresh player has control within one second of the page being ready,
   and a scripted player walks out of the throne room with no prompt
   answered (control: a build with a gate fails).
2. One nonviolent and one outrageous interruption each change the court's
   mood by Step 4's rules, and play continues.
3. Headless, fast-forwarded: about three hours of undisturbed simulated
   listening ends in the credits; ten minutes does not; and three hours
   with one disturbance in the middle does not (control).
4. The speech shows no repeated line within its first thirty minutes.

## Stopping condition

The four signals pass on `main` and live (`npm run check:deployed` exits
0). **Budget:** the first half within an hour of claiming; two hours in
all. If the 10:00 UTC cut-off is nearer than that, land signal 1 and the
throwable, still-talking king, and say so. Scenarios are named
`step6-*.json`.

## Owns

The throne room's people and props (data), the speech text (data), the
speech clock and credits; exact paths as `docs/architecture.md` assigns
them. The king's body is Step 2's kind of body and his moods are Step
4's: this step hands him his speech and places him, and edits neither.
The window is one of Step 3's breakable walls, asked for from its lead.
Opens as soon as the throne room is on `main`.

## Taste, for the owner in the morning

The speech itself; whether ignoring the king is funny; which distractions
tempt them first.

## Measure

Lead `session_017WiGzH9B4usC2uz4woP8Sa`, 04:53–05:00 UTC, `main` at 1ab71d9:

- The throne room is on `main` (20×16 tiles; dais = row 14, columns 0–7);
  nothing is placed in it (`content/placements/throne-room.json` absent).
- The game still starts in `graybox-hall` (`content/game.json`); Step 3's
  worker switches it. Until then the king is on `main` but not on screen.
- Any character kind is hittable and throwable with no code; a body that
  cannot act runs no verb but systems still run, so the speech is a system.
- Scenarios stop at 18,000 ticks (5 minutes) and copy the world each
  tick: "no repeat in thirty minutes" is a check on the text, and the
  three-hour proof (signal 3) needs its own fast runner in slice B.

## What the lead decided (also in `docs/decisions-log.md`)

- The speech count lives on the king's body, runs from world start, and
  nothing stops it: held, flying, knocked out, another room. `DRAFT:`.
- The speech is an authored opening plus table-built digressions that
  never run out (line n is a pure function of n and the data); the file
  is refused if a line repeats.
- Only the grappler can lift him (weight as `dummy-heavy`); anyone can
  hit him. `DRAFT:`.
- His words show over his head, only to players in the room he is in.

## Briefs

- **Slice A, shipped 1b9a2bc, reviewed 08:45 UTC** (durable record: `docs/mechanisms/royal-audience.md`): the king,
  a throne and a few crates placed by data; the speech as data; the
  speech clock; the ribbon. Signals 1 (its scripted half) and 4.
- **Slice B, briefed 2026-12-02 09:45 UTC** (`handoff-prompts/step-6-court.md`, lead `session_017WiGzJsaWkZb4z1N4C2zmp`): push 1 the court (the king a `good` person; an armoured-guard champion; an advisor with pills to steal and a gong to ring; the town's watch walks in on a completed call, by rules already on `main`); push 2 the listening count, the credits and a headless three-hour check (measured: ~15,500 ticks/s, so ~42 s per three-hour run). Decisions in `docs/decisions-log.md`, 2026-12-02.
- **Slice B push 1 (the court) shipped c0b39c5**; its brief `step-6-court.md` deleted. **Push 2 (the three-hour ending) briefed 2026-12-02 ~14:00 UTC** as `handoff-prompts/step-6-credits.md` for a fresh builder, from the handoff note below.
- **Push 2 shipped a6485e1..602eab7**; `step-6-credits.md` removed by the lead after it (its builder left it). **The court's phone facts briefed 2026-12-02 ~18:45 UTC** as `handoff-prompts/step-6-court-phone.md` (pills seen brings the watch; the king hit twice brings the champion down; by touch, each with a control; shots at 844×390 and 390×664).
- **Orchestrator's review of push 1, 2026-12-02 14:22 UTC** (`session_017WiGzEdFgh1Mmt9Mxxy4zx`): a full re-run at c0b39c5 in a clean worktree (build, check, gates 6 of 6 green; e2e 217 ok, 0 red); the diff was not read and no shot was opened by the orchestrator (the lead's look at 844x390 stands, record 89d3124). **Owed:** the court has no phone fact (the e2e count is unchanged at 217): one by touch, the pills taken in the advisor's sight bringing the watch in, and the king hit twice bringing the champion down, with kept shots at both sizes for a blind look. Asked of the lead for after push 2.
- **Slice B as first sketched (superseded by the lines above):** the window (asked of the Step 3 lead,
  04:55 UTC, when `breakable` lands), the court as Step 4's people
  (asked of the Step 4 lead; needs their alarm slice on `main`), the
  listening count and the credits, and a fast headless runner for
  signal 3.

## Open with the owner

Nothing blocking. Taste, in the morning: the speech's words.

## Handoff notes

*(Newest last.)*

- **Lead `session_017WiGzH9B4usC2uz4woP8Sa`, 05:00 UTC.** Claimed,
  measured, slice A briefed and its worker launched. Told the Step 2
  lead (two new character files), the Step 4 lead (a new placements file
  for the throne room, no `npc` fields yet) and asked the Step 3 lead for
  the window. Next: on "slice A at <commit>", re-run build and check,
  watch scenario 3's control fail myself, look at the page with the
  start room set to the throne room; then write slice B from what Steps
  3 and 4 have landed by then.
- **Lead, 08:32 UTC.** The shared usage limit stopped everything at
  04:57:32; the slice A worker (session_017WiGzFDAdFWLNWSBgGNoEU) had
  only read files, nothing written or pushed (its events, read 08:31).
  Resumed the same worker against the same brief, new budget 09:20 UTC.
  Orchestrator's order (08:30): slice A only, then report and HOLD;
  slice B waits until told. The Step 3 lead confirmed the window (a
  `breakable` with `"look": "window"` in the west wall above the dais,
  landing in the hidden passage and the undercroft) is in its slice B.
- **Lead, 08:45 UTC. Slice A reviewed and closed (1b9a2bc).** Re-run by
  me on a fresh pull: build and check green; my own control (the clock
  skipping a held or flying body) fails `step6-king-thrown-still-talking`
  and nothing else; the page at 844×390 with the start room set to the
  throne room locally shows the king, throne and ribbon on the first
  frame and the line changing after six seconds, no page errors. Read:
  the opening and samples of the tail to line 5000. Not verified: two
  devices, a real iPhone, touch, the ribbon while he is carried (the
  worker saw it; I did not repeat it). Worker's notes kept here:
  scenarios pin ticks to `speechLineTime` 6, `startLine` 4 and to
  `throne-crate-2` standing where the thrown king lands, so moving the
  throne room's placements moves them (`node scripts/trace.ts`); the
  genealogy's pairs come round after about four and a half hours, longer
  lists push that out. Flags routed to the Step 3 lead (the view cuts off
  the throne room's floor row; a content kind that points at a placed id
  fails the room controls unless it skips the check when there are no
  placements). **Holding on slice B by the orchestrator's order.** For
  whoever writes it: the window is Step 3's (`breakable`,
  `"look": "window"`), the court is Step 4's people, scenarios stop at
  five minutes so the three-hour proof needs its own fast runner.

- **Lead, 08:50 UTC.** The king is on screen live: the start room is the
  throne room (bc18cb1) and `npm run check:deployed` passed at 08:45. For
  slice B, from the Step 3 lead: `breakable` is on `main` (cb297c0); its
  event is `part-broken: { room, part, by, player, speed, look }` (`by`
  is the entity that went through, or null; `look` is `"wall"` or
  `"window"`), in `docs/architecture.md`, "Rooms and doors: what other
  steps read". The window is not placed in the throne room yet; the part
  id comes when it is. Still holding.
- **Lead, 09:10 UTC. The window, measured with real hands.** The window
  is on `main` (5b7e319: part `window`, throne room column 2, rows 9–11;
  beyond it the hidden passage and the `undercroft`). Traced by me: a
  grappler who lifts the king and throws him west **from a standing
  start hits the throne** (launch 242 px/s; the throne stands between
  him and the wall) and breaks nothing; the same throw **from a jump**
  breaks the window at 230 px/s (it needs 200) and the king lands in the
  undercroft. Pinned as `scenarios/step6-king-through-the-window.json`
  (control watched: without the jump, no break). Left as it is: needing
  the jump reads as a suplex, and moving the throne is the owner's taste.
  `DRAFT:` to make a standing throw work too, move the throne one tile
  east of the king in `content/placements/throne-room.json`, or ask the
  Step 3 lead to lower the window's `breakSpeed`. Not checked: whether
  the king's ribbon is seen in the undercroft (it should be: it follows
  his room), and what a second player sees.

- **Lead `session_017WiGzJsaWkZb4z1N4C2zmp`, 2026-12-02 09:45 UTC.** Builder `session_017WiGzG1uEzF1z76KkrLAc1` spawned 09:39 on the brief. Claimed (1794448), measured at that commit (the brief's "What was measured"), wrote slice B as one brief of two pushes for one builder. The 10:00 UTC cut-off in "Stopping condition" was night one's; it no longer applies. Next: on each push, re-run build, check and the step6 scenarios in a worktree, watch one control fail myself, look at the page at 844×390.

- **Builder `session_017WiGzG1uEzF1z76KkrLAc1`, 2026-12-02, slice B push 1 (the court).** What I chose for the open items, measured with real inputs (`scenarios/step6-court-*.json`):
  - **Where people stand** (`content/placements/throne-room.json`, `INTENT:` notes there). The champion is not by the dais: on it, west of the king, he stopped the king's, the throne's and the town's set's flights into the false wall and the window (`step5-king-not-left-in-the-false-wall`, `step14-set-thrown-through-window` failed); east of the king a grab for the king took him (person-first grab, nearest wins: `step6-king-through-the-window` failed); at the dais foot a grab for the set took him (`step14`); on the low west balcony he dropped onto the dais to fight, knocked the king into the hidden door and was the nearest person to the e2e's suplex (`king-wall`, `suplex-*` failed in a full `npm run e2e`). On the floor (columns 8 and 12) a friend thrown west stopped on him (`scripts/checks/thrown-friend.ts`). On the low east balcony (column 14, row 11) facing west, with his own NPC kind `champion` (sight 144 px instead of 112: from there the dais is 117 px away), he sees the dais, rages, walks off the balcony to the dais' foot and fights a hero who comes down (`step6-court-king-hit`); every earlier scenario, the script checks and those e2e facts pass unchanged. The advisor stands on the high east balcony (column 16, row 8), pills at 15, gong at 18; he faces the pills 5 s, glances east 1.5 s.
  - **The pills have no keeper** (the brief said `keeper: "advisor"`): a keeper is the take's target and a target always perceives a deed, so no take could go unseen; the control proved it. `docs/decisions-log.md`, 2026-12-02.
  - **A fix the measuring needed:** `npc-setup` now puts things only in the server's and a scenario's world, never a page's own (`INTENT:` at the site). The throne room is the start room; its new things went into every page's world at the first step, which then passed `weaponWorld` and grew the weapons and every other room's things (`scripts/checks/step11-cantina.ts` failed: 22 entities in a page's world).
  - **For the owner to look at:** the barks (king "Ahem. As I—", "Most irregular!", "Quite, quite."; advisor "My pills?!", "GUARDS! GUARDS!", "Ahem. Carry on."); the advisor wears the toll keeper's stand-in sprite.
  - **Seen at 844×390** (local, ?room=): first frame shows the king with his ribbon, the champion (then on the west balcony; now on the east one, same sprite) and the advisor at the top edge; the take, the gong, "The watch is here!". The king's bark sits just under his ribbon, touching it, still readable; the champion's "FOR THE WATCH!!" bark can run under the HUD panel at the top left. Not moved (draw files untouched).
  - **Oddities left as they are:** a champion who has come down cannot climb back to his balcony (no jump; he gives the walk up and stays on the floor); `npcCallReach` is across only, so a good person on the floor under the gong rings it from six tiles below.

- **Builder `session_017WiGzG1uEzF1z76KkrLAc1`, 2026-12-02, push 2 not built (stopped at the lead's order, context past the brief's budget).** What push 2 (the three-hour ending) still needs, all of it: `listenFor` and `credits` in `content/audience/royal-audience.json` and their parsing and checks in `src/content/kinds/audience.ts` (additive, optional fields; every credits line through `wrapSpeech` like a speech line); the system `audience-listen`; the ribbon and the roll in `src/client/draw/audience.ts`; `scripts/checks/step6-three-hours.ts`; the look at 844×390 with `listenFor` lowered locally; `docs/mechanisms/royal-audience.md` ("Not built yet" rewritten) and `docs/vision-gaps.md` row 13. Drafted, not run: the system, pasted in `docs/for-the-lead.md` (this builder's section). Notes for whoever builds it:
  - **Order 615**, after `npc-mood` (610), so every `mood-changed` of the tick is already in `ctx.events`; a `mood-changed` event's `entity` is an id, so look its room up.
  - **The speaker's home room** is the room of the placements file that places him (the king: `throne-room`); cache it per content.
  - **The headless check** can't use `simulate()` (it copies the world every tick): build the world as `simulate` does (`createWorld`, `spawnPlayer`, `populateRoom(world, content, 'throne-room')`) and call `step()` in a loop. A disturbance: put a brawler beside the king facing him and hold `attack` a few ticks (a hit on the king is a mood change of the king, and of the champion if he sees it). Mind that the court now stands in the room: an idle hero at spawn 0 for three hours changed nobody's mood in the scenarios I ran (up to 1,500 ticks); not measured over hours.
  - **Speed:** re-measure with the court in; the lead's 15,500 ticks/s was without it. Content loading through `loadContent()` takes about 2 min 15 s on this container (`checkContentAgainstSim`); a fast iteration runner that assembles content without it is how I worked (`assembleContent` from `src/content/assemble.ts`, then `parseScenario`/`runScenario`).
  - **Credits wording** I had drafted (placeholders, `DRAFT:`, no real names): "And so, before the seals are set, I must thank..." / "...those without whom none of this would be." / "Made by: the one who dreamed it." / "Played first by: a brother-in-law." / "Tested by: the owner's friends." / "The king: himself, at length." / "The court: the advisor, the champion." / "The watch: as many as it took." / "No pills were harmed. Some were taken." / "And you, who listened. All of it. Truly." / "The End."
- **Lead `session_017WiGzJsaWkZb4z1N4C2zmp`, 2026-12-02 14:25 UTC. Push 1 (the court, c0b39c5) reviewed and closed.** Re-run by me in a detached worktree at c0b39c5: build ok, `npm run check` ok (543 ok). The street's level-4 e2e flakes, measured A/B with the escalation facts only, alternating: c0b39c5 0 failed in 3 runs (25 facts each); its parent 4fc7d4c 1 failed in 3 (`escalation-mine-clear-level4-844x390`, its own mark over a guard). So the flake predates the court; not the court's. A look at 844×390 (iPhone 14 landscape, local, blind description by a subagent): the king by his throne, the armoured champion on the mid east ledge, the hooded advisor on the top east ledge by a green bottle, all on the first frame; the speech line legible and changing; no page errors. Flag, not fixed (slice A's design): the speech box sits under the HUD about 100 px above the king, tied to him only by a small tail, so who is talking may be missed. Not verified: a real iPhone, two devices. Push 2 brief: `handoff-prompts/step-6-credits.md`, builder `session_017WiGzGKNTjkP2weeVxmEVM` (spawned 13:45).
- **Lead, 14:22 UTC. Owed after push 2 (orchestrator's ask, 14:21):** the court has no phone fact (e2e count unchanged at 217). One brief, after the credits land, not folded into push 2 (its builder's brief is already full): by touch on a phone page, the pills taken in the advisor's sight bring the watch in, and the king hit twice in the champion's sight brings the champion down; kept shots at 844×390 and 390×664 for a blind look. The orchestrator's own re-run at c0b39c5: build, check, gates 6 of 6, e2e 217 ok, 0 red.

- **Builder `session_017WiGzGKNTjkP2weeVxmEVM`, 2026-12-02, slice B push 2 (the three-hour ending).** Built from the lead's brief and the drafted system: `listenFor` (10800) and `credits` in `content/audience/royal-audience.json`; system `audience-listen`; the credits in the king's ribbon and a slow roll up the view in his room; `scripts/checks/step6-three-hours.ts` (signal 3). Measured: one idle hero with the court in changes nobody's mood in three hours; the credits start at tick 648,000 exactly; the check takes about 70 s here. Controls run at a 20-minute `listenFor` in the check's own copy (said in its `proves`), each watched to fail. Writeup: `docs/mechanisms/royal-audience.md`, "The three-hour ending".
  - **For the owner to look at:** the credits' wording (eleven placeholder lines, no real names, in the speech file); the roll's look and pace (it trails the ribbon by a few seconds); whether three hours is the right length (one number).
  - **Not verified:** a real iPhone, two devices, walking out mid-roll by touch, three hours in a browser (seen with `listenFor` lowered to 12 s locally). Flags in `docs/for-the-lead.md`.
- **Lead `session_017WiGzJsaWkZb4z1N4C2zmp`, 2026-12-02 16:35 UTC. Review of push 2 (a6485e1), one fix sent back.** Re-run by me in a detached worktree at a6485e1: build ok; `npm run check` ok (545 ok); `step6-three-hours` alone passes in 73 s; my control (the reset on a `mood-changed` removed from `audience-listen`) fails it ("a hit on the king half way should give no credits by 1200 s, but credits-started came at 72000"). Credits are placeholders, no real names. **Not closed:** a blind look at 844×390 with `listenFor` lowered locally (shots at 14, 26 and 44 s) found the roll illegible: lines stack on each other, run across the player, the champion and the HUD, are clipped at the screen's top and bottom, and the speech box shows the same line at the same time. Sent back to the same builder (`session_017WiGzGKNTjkP2weeVxmEVM`, ~208k): the roll replaces the ribbon while the credits run (a change of the lead's earlier choice, to be logged), one fixed band between HUD and controls on a dark backing, lines spaced, at most about 4 visible, fading at the edges. Harmless meanwhile: it shows only after three undisturbed hours. Process slip noted: push 2 went out as four pushes within two minutes (bef1ad1, the revert 43d6ec2, a6485e1, dde280f), against the 75 s spacing; nobody was playing.
- **Lead, 17:45 UTC. Review of the roll fix (a0443ce).** Build ok; `step6-three-hours` ok (70.6 s) in a worktree at a0443ce. My blind look with `listenFor` 10 s locally, at 16, 30 and 50 s: **landscape 844×390 fully legible**, one band, no overlap, no doubled line, clear of HUD and controls. **Upright 390×664, two faults, sent back to the same builder:** the advisor's sprite on the top-right ledge is drawn over the end of a line ("law." hidden), and a wrapped line's two rows fade separately (an orphan bright "champion."). Signal 3 itself (the count, the credits, the controls) is met; push 2 closes on those two fixes.
- **Lead, 18:40 UTC. Push 2 (the three-hour ending) reviewed and closed at 602eab7.** Build ok; `step6-three-hours` ok (60.6 s) in a worktree at 602eab7. My blind look (listenFor 10 s locally, 16/30/50 s, 844×390 and 390×664): no line over another line, a body, the HUD or the controls; nothing clipped or shown twice; a wrapped line's rows fade together; every unfaded line legible at both sizes. Left as `DRAFT:` look, the owner's taste: upright, the band and a lighter backing overlap with a stepped edge; the band dims the court behind it for the roll's minute. Signals 1-4 of the step now pass. **Still owed in Step 6:** the court's phone fact (14:22 note), briefed next.
- **Lead, 18:36 UTC.** Court phone facts with builder `session_017WiGzGJ8oc1UpJcxbgdQX4`. Orchestrator rule from 18:34: weekly limit at warning, so no further builder and no review fan-out beyond one look until it says; after this review, Step 6 is closed or released.

- **Builder `session_017WiGzGJ8oc1UpJcxbgdQX4`, 2026-12-02, the court on a phone (brief `step-6-court-phone.md`, now deleted).** Two facts in `npm run e2e` (`scripts/e2e/court.ts`), by touch only on an iPhone 14 page in a private world, read from `drawn`. **`court-pills-seen`:** the grappler jumps to the low east balcony, then the advisor's, steps west to the pills and taps Use as the page draws the advisor's sight turning west. The advisor is drawn at mood 2 within about 50 ms and a watch guard (`throne-room:help0:0`) is drawn in the throne room about 6 s after the tap, alert 1. **`court-champion`:** the grappler hops onto the dais and taps attack until the king is drawn at mood 3 (2 taps). The champion is drawn at mood 3 on the floor (feet 240, from 192), middle x 180 (from 232). **Controls, each watched to fail once:** `E2E_COURT_CONTROL=unseen` (the take as he glances east: no mood, no watch, alert 0) and `E2E_COURT_CONTROL=no-hits` (onto the dais, no blow: the champion stays on his balcony). **e2e totals:** 217 before; run 2: 219 ok, 0 red; run 3: 218 ok, 1 red (`suplex-again`, the old intermittent, its own world, green in run 2); a first run, stopped by the session's 30-minute limit at fact 187, also had both court facts green. `npm run build` ok, `npm run gates` 6 of 6; `npm run check` 548 ok, 1 red (`art-images`: 8 backdrop pictures this size-limited clone hid; nothing this push touches; flagged in `docs/for-the-lead.md`). **Shots for the blind look** (end states, 844×390 then the same page upright 390×664): `/tmp/claude-0/-home-user-irreverents/7705bf77-0677-507c-80f8-b37a3c210362/scratchpad/court-shots/court-pills-844x390.png`, `/tmp/claude-0/-home-user-irreverents/7705bf77-0677-507c-80f8-b37a3c210362/scratchpad/court-shots/court-pills-390x664.png`, `/tmp/claude-0/-home-user-irreverents/7705bf77-0677-507c-80f8-b37a3c210362/scratchpad/court-shots/court-champion-844x390.png`, `/tmp/claude-0/-home-user-irreverents/7705bf77-0677-507c-80f8-b37a3c210362/scratchpad/court-shots/court-champion-390x664.png`; also `e2e-out/court-*.png` per run. Not verified: a real iPhone, two devices, live (local facts only).
- **Lead, 21:35 UTC. The court's phone facts (4ae90f1) reviewed; Step 6 closed.** Re-run by the lead with a court-only driver against a local build of 4ae90f1: `court-pills-seen` ok (advisor at mood 2 100 ms after the tap, a watch guard drawn in the throne room 6.1 s after), `court-champion` ok (two blows, the king at mood 3, the champion down at feet 240, x 232 to 180, mood 3); `E2E_COURT_CONTROL=unseen` fails `court-pills-seen` only, `no-hits` fails `court-champion` only; 0 page errors. One look at the four shots: the hero, the advisor and the banner "The watch is here!" are legible at both sizes; upright shows the guard on the floor. Builder's e2e totals 217 to 219. The push touches only `scripts/` and docs, so no redeploy; the builder's `art-images` red is its size-limited clone (backdrops flagged skip-worktree there and here), not the push. **What the step leaves, for whoever takes it up (none of it blocks the close):**
  - Owner's taste, `DRAFT:`: the credits' wording (placeholders, no real names); the roll's look (upright band overlap, the dimmed court during the roll's minute); the roll and the ribbon showing a line a few seconds apart.
  - Seen in the landscape pills shot: a bark from the low balcony ("Hey! What?!") is drawn under the touch buttons; the camera on a hero up high leaves the floor (and the arriving watch) below the view. Draw/camera, not the court.
  - The king's gibberish voice keeps speaking speech-line syllables during the credits (`src/client/audio/moments.ts`).
  - Not verified anywhere: a real iPhone, two devices, the live address for the court facts (local only, like `king-wall`), three real hours in a browser.

