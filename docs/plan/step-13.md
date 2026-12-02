# Step 13 — Heroes you find and keep

**Reference.** Plan step; its status line is in docs/plan.md.

## Why

**Owner, 2026-11-23 ~18:30 UTC, to Vision Partner, first-hand, after playing
on a phone** (`docs/vision.md`, "The measure"):
> Remember the original intentions for the game and make sure things align with it. I want to play it as I described it.
> There are no heists or stealth yet, no puzzles, no hidden places to explore, no characters to unlock, no escalating combats or chases, no power/item stealing,  no vehicle hijacking, no risk. Virtually everything described in the vision docs that would make the game genuinely fun to play is yet to be seen at all

**Owner (Drive, doc 11, D-007, D-082, D-083):**
> D-007 Unlockable and permanently expanding roster of characters discovered in the world.
>
> D-083 The connected BETWEEN-LEVEL WORLD contains a CANTINA in which ALL UNLOCKED playable characters hang out and WANDER physically. It is where the limited active team can be reset/reconfigured.

D-082 makes unlocked heroes permanent, unlike powers. The number was reserved
for this at 04:58 UTC; its drafter was stopped by the usage limit. This file
is its first draft, from `docs/plan/core-loops.md`, section 4.

## Goal

A hero is held in a cage in the Bandit Camp, two rooms from the start, in
plain view from the camp's ledge and calling out. A player frees them, quietly
inside a watcher's look away or in the middle of the fight, and from then on
that hero is theirs: on the party plate, swappable on the spot, wandering the
cantina, kept in a kept game. Their reach (a second jump in the air) opens
places the player has already walked past.

## The signal (re-runnable)

- Scenarios `step13-*` in the real camp: freed unseen and out by the ledge
  (controls: the hold begun while watched starts a call; without the second
  jump the ledge is not reached); freed while caught; a hold let go does
  nothing; a world seeded with the start list has no such wanderer in the
  cantina and has one after the rescue.
- `scripts/checks/step13-roster.ts`, a real server and two connections in a
  kept game: a friend in another room gets the event and the roster; it
  survives everyone leaving and a rebuilt server (control: saving off).
- `npm run e2e`, a phone-sized page by touch: on entering the camp the page
  draws the cage and the captive's call, and the party plate's faces.

## Stopping condition

The signal passes on `main` and live. Then the step stays open for the next
hero to find; what the owner says after playing reorders it.

## What's decided

- The owner's D-numbers above, and D-011 (local characters may be swapped in
  mid-region), D-084 (swap by tap in the cantina).
- Doc 05: "Players begin with a subset"; doc 36: the canon three are the
  start. Every roster name in the library is EXAMPLE (E-006): a name is data.
- NPCs and captives are scripted, never AI. A captive is a thing until freed.
- iPhone first: freeing is the Use button, held; nothing needs a keyboard.
- There is always a way out: the hold can be let go; a failed rescue leaves
  the captive there to try again; never a reload.

## `DRAFT:` choices, made so the other answer is small (decisions-log, "Step 13")

- **Who:** the skirmisher is the camp's captive; a new game starts with the
  canon three and the brawler (so the cantina's brawl never empties). One line
  of `content/roster.json` either way.
- **`world.roster` absent means every roster character**, so old kept games,
  existing scenarios and `?room=` check worlds are unchanged.
- **Hold to free**, a little less than the nearest watcher's look away.
- **Reach by a second jump** (the `flap` verb, one flap), not a bigger jump.
- **Party size stays three** (O-003 is open).

## Open (for the owner, by playing; nothing waits on them)

- Who should be found next, and where? (A second find needs a sixth hero from
  the approved P04 cantina sheet.)
- Should a new game start with fewer heroes than today?

## Owns

New files: `content/recruits/**`, `src/content/kinds/recruits.ts`,
`src/sim/roster.ts`, `src/sim/systems/recruit-*.ts`, `src/sim/use/free.ts`,
`src/client/draw/recruits.ts`, a `content/rules/` file for the `free` deed,
`scenarios/step13-*.json`, `scripts/checks/step13-*.ts`,
`scripts/e2e/recruit.ts`. Agreed small edits (Step 11 is closed):
`content/roster.json` (`start`), the two roster reads in
`src/sim/systems/cantina-regulars.ts`, the skirmisher's verbs and numbers, an
additive scenario field that seeds world fields (`src/scenarios/run.ts`), one
line where the server makes a world (`src/server/game.ts`), one row in
`content/prompts.json`, one line in `src/client/render.ts`. It edits none of
the camp's three files.

## Briefs

- `handoff-prompts/yours-in-front.md` (written 2026-12-02 06:15 UTC by orchestrator `session_017WiGzFK6Zg9aJY9eVefuFW`), item 2: the recruit you free seen during the hold and after "joins!". From the blind look at the re-taken `rescue-gauge-*`, `rescue-freed-*` and `hidden-freed-*` (a3c5c00): the hero whole in front of the bars and the banner's face clear of the plate (hearts 5, 3, 3) are confirmed; the prisoner is never seen, before or after; the unseen mark sits on the hero's own; in `hidden-freed-*` the face that lights on the plate is not the banner's (not looked into).

- `handoff-prompts/trike-rams-camp-seen.md` (written 2026-12-02 03:20 UTC by orchestrator `session_017WiGzFK6Zg9aJY9eVefuFW`), items 2 and 3: the hero seen while he holds Use at a shut cage; the "joins!" face on the banner, off the party's hearts. Its item 1 is Step 4's (the guard's trike rams the hero). Builder: `docs/current-directive.md`, "Sessions".

- `yours-in-front.md`, item 2: 4dce454 (builder `session_017WiGzEgRSFydLcpZNrry3P`, archived). Reviewed by orchestrator `session_017WiGzFK6Zg9aJY9eVefuFW`, 2026-12-02 09:50 UTC, by the full re-run at 6a5202f and a blind look at the re-taken `rescue-gauge-*` and `rescue-freed-*`: after "Skirmisher joins!" he stands a separate figure left of the cage, about 90% seen, the banner with his face clear of the plate, the unseen mark clear above the pin; **mid-hold he is still only a feather and a sleeve at the cage's edge** (a 22 px body and a 29 px one in a 32 px cage: the builder's fact asks "stepped aside", not "seen"); the gauge's bar lies under the hero's own pin; the cage reads the same open as shut behind him. Brief deleted.

- `trike-rams-camp-seen.md`, items 2 and 3: f2ccbda, a3c5c00 (builder `session_017WiGzEVPQVzMR1E5iAgAzh`, 03:13-05:46 UTC on 2026-12-02, archived). Reviewed by orchestrator `session_017WiGzFK6Zg9aJY9eVefuFW`, 2026-12-02 07:00 UTC, by the full re-run at f33e3c1 (207 ok, 0 red) and the look recorded in the entry above; brief deleted. Its builder's own doubt stands: the control of the joins-face fact failed only for want of a face box, so a face drawn over the plate was never watched to fail.

- `camp-cage-twin.md`: 150b488, 0511014, fdd337f, 0c0e315, b6916da (builder `session_017WiGzK2Q5z1nnr4fJJyDaJ`, 00:03-02:18 UTC on 2026-12-02, archived). Reviewed by orchestrator `session_017WiGzFK6Zg9aJY9eVefuFW`, 2026-12-02 03:07 UTC, by a full re-run at b6916da in a clean worktree (build, check, gates 6 of 6 green; e2e 193 ok, 0 red) and a blind look at the six `rescue-*` shots; the diff was not read; brief deleted. **The look found, not fixed:** (1) during the hold (`rescue-gauge-*`) the page's own hero cannot be seen at either size: the shut cage is drawn over him and nothing marks him; (2) at "Skirmisher joins!" (`rescue-freed-*`) the flashed face sits on a black square over the third party slot, hiding a face and hearts, and the next face reads 2 hearts of 3; (3) not identified by the looker: a purple hooded figure over the hero's head in `rescue-freed-*`, a purple and white puff at the left of `rescue-gauge-390x664`; (4) after the swap the Use button is grey with no label, and nothing says where the old hero went. Confirmed: the banner's words, clear of the HUD at both sizes; the cage shut then open, bodies in front of its posts. From its notes: the courtyard's seated driver drives at the hero and never rams him (a gap, Step 4).

- `handoff-prompts/recruit-shown-right.md` (written 2026-11-25 by orchestrator `session_017WiGzGgiMLCwNj9zptZqBz`): her HUD face, shown names without the stand-in word, an open cage never drawn over a living body, a fact for each. Builder `session_017WiGzGffLu42yKrbPuQphJ`, 13:27-15:25 UTC, archived: 7417324, cf388da, bdbced4. Reviewed by the orchestrator by a full re-run in a clean worktree at cf388da (build, check, gates 6 of 6 green; e2e 187 ok, 0 red; `hidden-recruit-banner`, `-face`, `-open-cage` among them); diff not read. One blind look by a subagent at 7417324 (the `hidden-*` shots clean; `rescue-swapped-844x390.png` is the old shot). The brief is kept for its "Follow-up" (the camp's twin fact and shots), unfinished, for whoever next works in the camp.

- `hidden-recruit.md`: ce3f8bf, 09708bd, d11f0a3, ca27ab3; eight `hidden-*` facts green. Reviewed by orchestrator `session_017WiGzJYBCYJ85Bj95B7ZLw`, 2026-11-25 04:35 UTC, by a full re-run in a clean worktree at 8f5827d (build, check, gates 6 of 6 green; e2e 181 ok, one red, `suplex-again`, not this brief's) and one blind look (`docs/plan/step-8.md`, last section); diff not read. Brief deleted. Left by the look: the shown stand-in name "Graybox Hauler", a salmon square for her face with no hearts, drawn caged after joining, not findable in the tavern shot; the forest boulder punched onto its plate by the grappler alone (left as it is).

- `handoff-prompts/loop-rescue.md` (written 2026-11-23 19:40 UTC by the
  core-loops re-plan). **Spawn its builder when the Use arbiter
  (`handoff-prompts/loop-heist.md`, push 1) is on `main`.** Never run it
  beside the vehicles slice (Step 20): the same camp, each other's
  tick-pinned scenarios.

## Builder notes

Rescue builder (`session_017WiGzHfRkFts4Z3rb8RMqC`, brief `loop-rescue.md`),
2026-11-23. Landed: push 1 a1741fa (`World.roster`, the start list), push 2
0a2e8fa (the caged skirmisher), push 3 (FREE, the banner, the swap on the
spot), push 4 (the second jump). Writeup: `docs/mechanisms/recruits.md`.

- **Built since (2026-11-25, hidden-recruit brief push 3): `step13-free-while-caught`**, with a friend drawing the call and the second fighter grabbed and thrown at the cage; see "Hidden recruit: builder notes". What follows was measured then. **Not built then.** Measured: with a call
  completed (a second player seen by the lookout), the wave's fighter
  stands at the entry (column 41) facing west, seeing x 554-666 on the
  floor; every way down from the ledge (its east end) lands in his sight,
  and his blows break any hold (as `step13-free-watched` shows for fighter
  2). Freeing while caught needs the hero to deal with him first (a grab
  and throw, or a second player drawing him off): a scenario worth
  authoring, not attempted for budget. Nothing in the code prevents it:
  the cage takes any holder, alarm or not.
- **Brief vs measured:** the watched control is "he comes at the hero and
  the hold breaks", not "a call starts": in this camp only the lookout
  (far west) calls, and fighter 2's seeing starts a fight, not a call.
- **The cage moved** from columns 33-34 to 32-33 after Step 19 put the
  camp strongbox on column 34; FREE is ordered after placed things (150)
  so the strongbox keeps Use within its reach. The hold is 2.2 s, not 2.5:
  the slowest hero (the grappler) must wait just out of fighter 2's sight
  east of the strongbox and walk about 40 px to the cage after he turns,
  leaving about a quarter second to spare.
- **`?room=` worlds and old saves** have no roster of their own
  (everyone), and still get the cage; freeing there emits `recruited` with
  `added: false`.
- **The e2e reconnect fact h1** ("the server down 75 s", scripts/e2e.ts)
  failed in 5 of 7 full runs this session, including once on origin/main
  at c881c17 without any of this work: flagged in
  `docs/for-the-orchestrator.md`.
- **Two places the reach opens** (by the rooms' tiles, not driven): the
  castle street's high ledges at columns 25-27 (rows 3 and 7) and the
  quarry tower's shaft at column 4.
- **A second recruit** needs a sixth hero from the approved P04 cantina
  sheet (out of scope).
- **2026-12-02, brief `trike-rams-camp-seen` items 2 and 3** (builder
  `session_017WiGzEVPQVzMR1E5iAgAzh`). **Item 2:** every cage is drawn in
  the behind pass, a shut one with its captive and then its bars; the front
  pass draws only the hold's gauge (`DRAFT:`, `INTENT:` extended in
  `src/client/draw/recruits.ts`). Fact `rescue-hold-seen` (mid-hold: cage
  shut, gauge about 42%, layer `behind`, the hero's box over its tiles);
  control watched on the commit before: "in the front layer, its bars OVER
  the hero". Shots `rescue-gauge-*`: at both sizes the hero (the grappler,
  goggles) stands whole in front of the bars, the gauge over the cage, his
  mark over him. The captive is almost all behind him (a red edge of the
  skirmisher's cape shows at his back): not one lump, since only the hero
  reads, but the captive is not seen during the hold. Nothing nudged, as
  the brief says. **Item 3:** the "joins!" face rides at the banner's
  left end (`picture` on the banner record, the data-first way: `{ w, h,
  draw }`, drawn by `banner.ts`; face 16 px at one art pixel to one, in an
  18 px blinking edge; the banner 22 px tall with a face, 16 without), up
  as long as the banner (120 frames); the dark square over the plate is
  gone (`drawRecruitFlash` removed). `drawn.recruits.flashBox` added. Facts
  `rescue-face-in-banner`, `hidden-recruit-face-in-banner` (every frame
  drawn: inside the banner, clear of the plate); control watched on the
  commit before: both red, but only for "no box recorded for the face", so
  the control proves the fact needs the box, not that it catches a face
  over the plate. Shots `rescue-freed-*` and `hidden-freed-*`: the banner
  "Skirmisher joins!" / "Hauler joins!" with the face at its left, under
  the plate upright and beside it sideways; the plate's three faces and
  every heart (5, 3, 3) are clear. The purple hooded mark over the hero in
  `rescue-freed-*` is still there (read as the "unseen" mark; not mine).


- **2026-12-02, brief `yours-in-front` item 2** (builder `session_017WiGzEgRSFydLcpZNrry3P`). **The two unknowns, measured:** Use offers `free` wherever the body's middle is within 22 px of the cage's middle across (`src/sim/use/free.ts`: `ACROSS + cageW/2 - T`), so anywhere on the 32 px cage and 6 px past each side; once the cage opened, nothing of the freed recruit was drawn at all (`drawRecruits` drew a captive only while shut; he is no body in the world). **Built** (`src/client/draw/recruits.ts`, `DRAFT:`): mid-hold, with the page's own hero's box over him, the captive slides 1 px a frame to the cage side the hero is not covering, flush with its edge; once freed and while the swap's offer lasts, he is drawn 2 px outside the open cage, west unless the freer stands west of its middle, facing the freer, standing still. `drawn.recruits.cages[]` gains `captive` (his picture as drawn) and `outside`. **Facts** `rescue-captive-seen`, `hidden-recruit-captive-seen` (`captiveVerdict` in `scripts/e2e/hidden-recruit.ts`). **Not as briefed:** the brief's fact (the two pictures share no more than a few px mid-hold) cannot hold inside the bars: the skirmisher's picture is 22 px wide, the grappler's 29, the cage 32; measured at best 12 px shared (13 for the hauler). The hold part therefore asks that he has stepped aside (middles at least 8 px apart; measured 14 and 13) and reports the overlap; the freed part asks at most 3 px shared (measured 0). **Watched to fail:** on the commit before (no record: 0 frames); and with the new drawing but `SLIDE_PX` 0: middles 4 px apart, 22 px shared, red. **Shots, described:** `rescue-gauge-844x390`: the grappler stands in the cage's middle under the gauge; of the skirmisher only his white feather shows at the cage's west post: **still not seen during the hold** (the owner's or the orchestrator's call: let him lean out through the bars, or accept it). `rescue-freed-*`: "Skirmisher joins!" with his face; the skirmisher stands just west of the open cage, whole, facing the grappler; the purple unseen mark floats above the hero's pin (item 4). `hidden-freed-*`: the hauler stands east of the open cave cage, whole, facing the hero. `rescue-swapped-*`: unchanged in substance (the skirmisher in the open cage; no second copy drawn).

## A hidden recruit, and a secret only they open (opened 2026-11-24 by orchestrator session_017WiGzHY5UZsWTLCH8cLm8M)

**The owner's words.** 2026-11-23 ~18:30 UTC, first-hand, after playing on a
phone (`docs/current-directive.md:133`, `docs/vision.md:137`): "... no hidden
places to explore, no characters to unlock ...". Library: D-007, D-005,
D-010; `docs/vision-gaps.md` row 12's close: "one recruit hidden in a secret,
and a secret only they open".

**Goal.** A sixth hero, a strong mover who lifts and throws what nobody else
can (`liftStrength` 500, above Brawn's 420), is caged in the Iron Quarry's
hidden cave and found only by walking through the pit's painted wall. Coming
back with her pays twice: the forest's boulder is hers to lift, and a stone
nobody else can lift lies in the castle's undercroft; carried up the hall's
stair onto a plate, it opens a hidden pocket with a new piece (`town-8`).

**The signal.** Scenarios `step13-hauler-freed-in-the-cave`,
`step13-hauler-lifts-the-boulder`, `step13-hauler-cave-put-back`,
`step13-stone-only-she`, `step13-stone-brawn-cannot`,
`step13-stone-throne-near-miss`, `step13-free-while-caught`, each with a
control watched failing; e2e facts `hidden-recruit-not-shown`,
`hidden-recruit-cave`, `hidden-recruit-stone` (`scripts/e2e/hidden-recruit.ts`,
a phone-sized page by touch).

**Stopping condition.** The signal passes on `main` and live
(`check:deployed`, `check:live`). Then gap 12's stated close is met; the step
stays open for the owner's verdict after playing.

**Decided** (the orchestrator, `DRAFT:`): who (id `hauler`, the P04 cantina
sheet's barkeep, row 1; shown name is data); where she is hidden (the cave,
cage at [7,12]: a recruit file only, no quarry file touched); the secret
(`stone-heavy` 480 at the undercroft's [25,12], `heavy-plate` needs 480 on the
stair's top step, `heavy-hatch` in the hall floor at columns 30-31,
`heavy-pocket` rows 14-15, columns 23-31, with a way out any body takes);
"only she" means no other hero alone with Brawn and any one thing; a pile (a
Brawn holder carrying the throne and the king up the stair, 510) also opens
it, by the plate's own rule and doc 05's creative substitutes, logged and
kept. **Open** (for the owner, by playing; nothing waits on them): is a
strong hero the right second find; is the cave the right place; is the pile
an acceptable other way in, or should the stone be hers alone. Measured but
not run: the forest's boulder looks punchable onto its plate (about 5 px a
grappler punch); the builder measures and notes it, and changes nothing there.

**Briefs.** `handoff-prompts/hidden-recruit.md` (written 2026-11-24 by the
orchestrator; three pushes: the hauler in the cave, the stone only she lifts,
`step13-free-while-caught`).

### Hidden recruit: builder notes (newest last)

- **Push 1 (session_017WiGzHY1WcaqcrdTRbZwcZ, 2026-11-24).** The hauler in the cave. Content only, no `src/` change. Scenarios: `step13-hauler-freed-in-the-cave` (control: hold let go at 2.0 s, nobody recruited), `step13-hauler-lifts-the-boulder` (step15-later-boost's presses re-timed for her run of 80, grab moved to when she stands still within reach; control: `liftStrength` 150, no grab), `step13-hauler-cave-put-back` and `step13-hauler-cave-put-back-freed` (the stage measurement split in two halves: beaten in the pit on the last heart, the stage starts over at tick 1091; shut stays one and shut, freed stays open and unlocked. Controls: `restoreStage` made to remove recruit entities in the stage rooms, both fail; made to shut them, the freed half fails). `restoreStage` never touches `recruit:*` entities: not in its home list, not a placed thing, not a wave. e2e `scripts/e2e/hidden-recruit.ts`: `hidden-recruit-not-shown` (471 frames drawn in the pit, none with the cave's cage or call) and `hidden-recruit-cave`, both green on a local server; control `E2E_TOUCH_BREAK=jump`: both fail (never off the road).
- **Over the brief's red limit, reported:** adding `hauler` to the roster turned 11 cantina-set scenarios red (brief: more than five, stop and report). All 11 were the predicted cause (a sixth regular where no roster is seeded); seeding each with the five fixed all of them. Reported to the orchestrator before pushing; pushed with the seeds, named in the commit.
- **Not done in push 1:** the HUD face `hud-face-hauler` (optional; adding it relays out the shared HUD sheet, so the party plate shows her colour square). Shots of the banner, her in the cantina and her holding the boulder were not taken: a Use hold by touch at the cage (one 2.8 s press of the Use button) did not free her on the page, and I did not chase why, since the hold by touch is optional and the scenarios prove the hold. **Doubt worth a look:** whether a held Use button on a phone fills a cage's hold at all (the camp's rescue e2e also leaves it out); nobody has tried either cage on a real iPhone. Shots: `docs/plan/step-13-shots/hidden-pit-*`, `hidden-cage-*`.
- **Push 2 (same session).** The stone, the heavy plate, the hatch and the pocket, as the brief's layout except **the stone moved from the hall floor [25,12] to the stair's lowest step [22,10]**: on the floor (and at [28,12]) it blocked bodies thrown in through the window, turning `step3-weight-king` and `step3-weight-heavy-crate-thrown` red; on the step it is still two floors below the plate and floor sliders pass under it; all 27 undercroft scenarios and every `step14-*` stayed green. `step13-stone-only-she` runs without placements (the stone as an entity at the same tile) so the stair's thrower is not in it; under his fire in play is untested. The plate's way out is proved by `step13-heavy-pocket-way-out-*` (grappler, infiltrator, flyer, hauler; control: the one-ways made solid by `tiles`): the way-out check is blind to this pocket, as to the stone plate's, so the brief's "watch the check fail" could not be done (made solid, it says nothing). The near-miss scenario sets the brawler and the throne resting on the plate (470) rather than carried (the plate counts both the same). e2e `hidden-recruit-stone` green (control `E2E_TOUCH_BREAK=interact` fails); it can only show the stone was not lifted, not that Grab was refused (a sound). **Not measured:** the forest boulder punched onto its plate, and the stone nudged east through the throne-room wall (it now starts on a step, so that story changed). Shots `hidden-stone-*`.
- **Before push 3 and push 3 (session_017WiGzG1qWeHNiu66ZaDHnP, 2026-11-25).** **A phone can free her:** by touch on a phone-sized page with every socket message held 150 ms each way, 10 holds of Use (2.8 s) at her cage, each in a new world, freed her 10 of 10. The first builder's miss was where it stood, not the touch: at x `160 - w/2` the body's middle is 157 px, past the cage's reach (it ends at 150, `src/sim/use/free.ts`: within 22 px of the cage's middle, 128), and the Use button never said FREE (it said nothing, gauge 0). From the cage's middle the button says FREE and the gauge fills (99%) first time. Not a game fault, logged as a doubt: a body flush against the cage's side is just outside its reach. **The camp's control** by the same touch: walking the camp's open floor to the cage, the fighters knock the grappler off it and the hold never fills (gauges 17% and 28% in six tries): caught, as designed; the touch hold itself filled. Not 10 holds there: unseen needs the ledge route's timing, which touch at 150 ms does not keep. e2e (in a new kept game, by touch): `hidden-recruit-not-early`, `-freed`, `-cantina`, `-plate`, control `E2E_TOUCH_BREAK=interact` (all three after not-early fail). Shots `hidden-freed-*` (the banner), `hidden-cantina-*`, `hidden-plate-*`. **Her face on the plate is a plain colour square** (no `hud-face-hauler` cut; push 1 left it): plainly seen in the shots. **Not taken: her lifting the forest's boulder**, by touch (the trail's route to column 74 is long and was not walked; `step13-hauler-lifts-the-boulder` proves the lift). **A new game does not show her early:** `step13-hauler-new-game-cantina` (the roster's `start`, every room's placements as the server's new world has them; control: the hold let go at 2.0 s, she never appears). **Push 3:** `step13-free-while-caught` and its control `step13-free-while-caught-not-dealt-with`, the camp as it is. Re-measured: a friend seen at the door's side (column 11) gets the lookout's call going at tick 115, done at 294; the first wave's one fighter walks in at the entry at column 36 and makes for the friend, passing under the ledge, and never comes near the cage. The fighter who comes at the cage is the camp's second, turning east as the hero arrives; a grab as he arrives and a throw west, into the first fighter, puts both out; the hold then runs unbroken while the wave's fighter is in the camp. No game change. **The forest boulder punched onto its plate, measured once (a scratch scenario, not kept):** the grappler alone, no power, from the trail's spawn 1, punching east every half second and stepping after it, moves `slab-boulder` from column 73.8 to 77.0 in about ten punches; `plate-down` at tick 552 (once more at 582) and it rests on the plate. So the forest's slab does not need Brawn or the hauler, as the brief's arithmetic said. Left as it is (the brief: do not change the forest); a question for the owner's playing, not a fault.

### Recruit shown right: builder notes (newest last)

- **One push (session_017WiGzGffLu42yKrbPuQphJ, 2026-11-25), brief `handoff-prompts/recruit-shown-right.md`.** **Her face:** `HEAD['hauler'] = (15, 24, 35, 40)` in `tools/art/props/drive.py` (four boxes tried at 16 x 16; this one keeps both eyes), a `hauler` key in `round3.FACES`, the tool re-run. `assets/ui/hud.png` stays 96 x 64; every one of the 20 existing `ui.json` rectangles is pixel-identical before and after (compared by script), and the only changed pixels are her new 16 x 16 at [80, 24]. **The make also rewrote four `content/decor/*.json` files** (undercroft, quarry-depot, quarry-pit, quarry-road: decor re-placed after the rooms changed since its last run): reverted, outside this brief; whoever owns decor next should re-run it on purpose. **The flash** now draws the face at a whole multiple of 16 centred on a dark square (it was stretched to the plate's height less 4). **Names:** the six `name` fields lose "Graybox"; a grep of `scripts/`, `scenarios/`, `src/` for `Graybox` found only comments, `drawGraybox` in `room.ts` and the room `graybox-hall` (none a shown hero name, none compared): nothing else changed. Old Hall records keep their written names. **The cage:** `drawRecruits` takes a layer, `'behind'` before the bodies (open cages), `'front'` after (shut cages and captives). **Facts** (`scripts/e2e/hidden-recruit.ts`): `hidden-recruit-banner` (banner words and the flash's cut face), `hidden-recruit-face` (every roster id has a `hud-face-<id>` look; her plate face is cut: one read-out field `cut` in `hud.ts`), `hidden-recruit-open-cage` (swapped in she stands in the cage's tiles and the open cage is in the `behind` layer). **Controls watched failing:** `src/`, `content/`, `assets/` stashed, the new e2e file kept: all three fail ("Graybox Hauler joins!" and a colour square; "hauler" without a face; "drawn in the FRONT layer, OVER her"), the other seven stay green. **Not done:** no fact for the camp's open cage (the camp's swap needs the timed unseen hold, which touch does not keep: push 3's notes); the code path is the same. **The camp's `rescue-swapped-*` were NOT re-shot:** editing the page's own world (as `tools/scenario-bots/shots.mjs` stands a hero) does not keep a cage open, because each snapshot replaces it (the page read it shut), so the old shots stay and still show the posts over the skirmisher. Re-shot at both sizes: `hidden-freed-*` ("Hauler joins!", her face in the flash), `hidden-plate-*` (her face on the plate, her in front of the open cage's posts), and, from the same run, `hidden-pit-*`, `-cage-*`, `-cantina-*`.
- **Gate record (same session, pushed as 7417324, live 15:16 UTC).** Build, check, gates 6 of 6 green. Full e2e at that commit: the first run, shared with `npm run gates` on the same machine, had one real red, `struck-own` (cantina latency: two of 30 blows drawn hurt at 791 and 898 ms); the second red was the run being killed by the session's 30-minute background limit during h's 75 s wait. The second full run, alone: `e2e: ok`, 187 ok, 0 red. **`npm run check:deployed` did not wait** (it returned FAILED in about a second, twice, about 3 minutes after the push); polling `/healthz` saw the commit live at 15:16 and the check then said ok. Worth a look by whoever owns it.
- **Follow-up asked by the orchestrator (the camp's fact and shots), stopped unfinished at the token budget; nothing pushed for it.** The tried fact `rescue-open-cage` in `scripts/e2e/rescue.ts`: walk in by touch (as `rescue-cage`); wait for `camp-fighter-2` to turn east then west in the page's world; stand the page's own hero in the cage's middle (as `scripts/checks/step13-roster.ts` and `tools/scenario-bots/shots.mjs` do); hold Use by touch; tap to swap; read the banner, the hero's x and the cage's `layer`. **Measured, 4 runs:** standing there, the Use button says "free" and the hold fills to 55-63%, then breaks: the hero is knocked off (x 519 to 556, y 141, in the air) about 1.3 s in. In the page's own world at that moment no entity's kind matched `fighter|lookout`, so who hits him is not known yet. Likely next steps: read the second fighter's facing and the first's position from the server-side world rather than the page's prediction, or free while both fighters are dealt with, as `step13-free-while-caught` does. The unfinished file was not committed. **(3), the white and gold shape behind her head in `hidden-plate-*`:** it sits at the cage's top, between the two posts, drawn before her body, so it is the open cage's lintel (`cage-open`), drawn behind as intended. Read from the shot and the draw order, not measured pixel by pixel.

### Camp cage twin: builder notes (newest last)

- **Item 1, who knocks the hero off the camp's cage (session_017WiGzK2Q5z1nnr4fJJyDaJ, 2026-12-02).** **The camp's second fighter, `camp-fighter-2`, doing his job.** Reproduced in the sim, not the page: `scenarios/step13-camp-cage-knocked-off.json` stands the grappler in the cage's middle (tile [32, 10], as the last builder's page stood its own hero) holding Use from tick 30; `camp-fighter-2` (column 28, facing east 7 s of 10) sees him from tick 0, walks east from x 449 to 501 by tick 70 and strikes at tick 81 (`hit` by `camp-fighter-2` on `p:a`); the hero goes from x 511 to 525 (y 141, in the air) at tick 90 and 558 at 100, and the hold lets go at 91: the page's "x 519 to 556, y 141, in the air, about 1.3 s in" to the pixel, the extra half second the page's start of the hold and its latency. He goes on striking (191, 301) until the wave's fighter arrives. No prop, carried thing or kindless body: not a fault, nothing changed. Why the page's search found no `fighter|lookout`: not re-measured (its own world holds `camp-fighter-2` with kind `outpost-fighter`; my guess is the search ran after the blow on what was drawn near the hero, or on a field other than `kind`). Control: `step13-camp-cage-thrown-first`, the same with the hero turned west, grabbing him as he arrives (66) and throwing him west (78) into the first fighter, who is knocked out calling the horn (`outpost-call-stopped`, 96): no blow on the hero, the skirmisher freed at 223. **Watched failing:** each run with the other's inputs fails every event it names (thrown-first without the grab and throw: 2 hits on the hero, a let-go, no recruit, the cage shut; knocked-off with them: no hit, no let-go, recruited, the cage open). This play is what the e2e does by touch (item 2).
- **Item 2, the camp's twin facts and shots (same session).** `scripts/e2e/rescue.ts` gains `rescue-banner` and `rescue-open-cage`, after the walk-in of `rescue-cage` and `rescue-plate` (both kept green), in the same `?room=` world: the page stands its own hero in the cage's middle facing west (its own body is the page's to simulate; the unseen ledge walk needs a timing touch at a phone's latency does not keep), then **deals with the second fighter by touch**: Grab when the page draws him within reach (his front 6 px or less from the hero's back), Attack to throw him west (`step13-camp-cage-thrown-first` is the same play in the sim), then Use held by touch until the cage is drawn open, a tap of Use to swap the skirmisher in. **Why the last builder saw no fighter:** `window.irreverents.world` is set once (`src/client/main.ts`, `debug.world = net.world`) and later snapshots replace `net.world`, so that object holds the page's own hero and the first snapshot's things but never the camp's people; the facts read `drawn.entities` (written into `docs/mechanisms/recruits.md`, "Proven by"). The banner is found by its key `rescue:camp-captive`, so an alarm banner ahead of it cannot pass for it. `shots` exported from `hidden-recruit.ts` (additive); the call line passes `shots: keptShots('step-13-shots')`. **Watched failing:** (1) `src/`, `content/`, `assets/` checked out at 7417324^ in a worktree with the new e2e kept: `rescue-banner` fails ("Graybox Skirmisher joins!", the flash a colour square), `rescue-open-cage` fails ("drawn in the FRONT layer, OVER him"); `rescue-cage`, `rescue-plate` stay green. (2) `E2E_TOUCH_BREAK=interact`: hold 0%, both new facts fail. Green on the current code in 3 of 3 runs of the file alone (two of them beside a running `npm run check`), the grab and throw landing each time, and in the full e2e (below). **The shots** (`docs/plan/step-13-shots/`, written by this script; `E2E_SHOTS=1` rewrites them): `rescue-gauge-844x390` the shut cage with the skirmisher behind the bars and the gauge about half full over it, the Use button saying FREE, the thrown fighter's sword lying west by the fire, the grappler hidden behind the shut cage's bars (a shut cage draws in front of every body, the hero standing in it included); `rescue-gauge-390x664` the same upright at about a quarter (the first hold, let go after the shot; the sideways hold starts again from nothing), with the "plays either way up" hint; `rescue-freed-*` "Skirmisher joins!" beside the plate, his own face flashed on it, the grappler in front of the open cage, the Use button saying SWAP IN; `rescue-swapped-*` the skirmisher standing in the open cage with its posts behind him, his face first on the plate. Not done: the e2e does not prove the hold fails while he is not dealt with by touch (the scenarios prove it).
- **Item 3, the hauler's way out at level 3 (same session).** She has one: `scenarios/step4-tier-away-at-the-most-hauler.json`, the grappler's file with her as the hero and **his presses unchanged**: alert 3 at 3342, out of the street by the west door at 3604 (78 ticks after him; her run is 80), no blow on her after it, the alert at 0 by 7090, every arrival gone by 8900. Only the pins moved (3340 to 3341, 3526 to 3604). Control in `proves` as its siblings: the guards' runSpeed 40 to 100 in `content/tuning.json` (restored, no diff): it fails (the alert never reaches 3, she leaves at a different tick). No content change.
- **Item 4, the trike's driver stops striking his own trike (same session; Step 4).** `strikeTick` (`src/sim/verbs/attack.ts`) now skips a body whose `c.seat.driver` is the attacker, beside the `sparedByOwn` line. Measured in `step4-tier-courtyard-level4-trike` before: 6 hits by `courtyard:help0:0` on `courtyard:help0:0:ride` (not the brief's 8), only 3 of them seated (1086, 1134, 1182); the seat is empty from 1199 and the other 3 (1306, 1414, 1462) are him on foot. New `scenarios/step4-trike-driver-spares-his-ride.json` counts his hits on the ride while seated (911-1198) and needs at least one on the hero: 3 before (the watched control, the fix stashed), 0 after. **The street's driver:** in `step4-tier-level4-elite-row` and `step4-tier-level5-keeps-coming` he never struck his ride, before or after (only the hero's blow at 4609); all 25 `step20-*`, `step7-last-stand-camp` and those two green with the fix. **A hero in a stolen machine:** left as it is; read, not run: while a hero rides, their body is the machine (`MachineState.rider`, `src/sim/machines.ts`), so there is no second body for their swing to strike and `o === e` already skips it. **Finding for the orchestrator (asked by them):** with the fix, the seated courtyard driver **does drive at the hero but never into him**: from 930 he drives west from x 309 to 155, stopping against the hero (x 162) by 1070, and swings from the seat (a hit on the hero at 1182, which flings the hero into the trike at 1189; the trike knocked away, the seat empty at 1199). No `machine-crash` on the hero anywhere in the run: the old one at 1257 was the empty trike his own blows had launched. So the courtyard's level-4 row has no ram on the hero: a gap to brief, not closed here. `step4-tier-courtyard-level4-trike` re-pinned by the orchestrator's leave: its `machine-crash` expect and the "driven into the hero (1257)" claim removed, every other expect unchanged and green. Also seen, not changed: on foot, the driver's swings strike the armoured guard of his own row (1414, 1462 in the old run).

- **Gate record (same session).** Pushed: item 1 150b488, item 2 0511014 (live 00:54 UTC), item 3 fdd337f, item 4 0c0e315 (live). Build, check and gates 6 of 6 green at item 4 (and build and check again after rebasing onto 58f2084's icon). Full e2e at item 4 before that rebase: 192 ok, 1 red, `row-both-sides` (the camp's row first drawn 8.1 s after its banner, limit 8 s; not a named comer and goer): run alone three times at the same commit it was green each time (2.8 to 3.9 s), so read as load. An earlier full run broke when the container restarted, with `struck-own` red by then (a named one). **Not re-run:** the full e2e after the rebase onto 58f2084 (an icon link in `index.html` and its image). **Worth a look by whoever owns them:** the container restarted twice during this session's long runs (once mid-check, once mid-e2e); `npm run check:deployed` again answered FAILED at once after a push instead of waiting (polling `/healthz` saw the commit live about 3 to 5 minutes later and the check then said ok); a clone with the 150 KB blob limit lacks 27 `assets/` images behind git's skip-worktree flag, and `npm run check`'s `art-images` then fails on 8 backdrops (`git update-index --no-skip-worktree` and `git checkout --` on them fetched them).
