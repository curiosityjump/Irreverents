# Step 5 — Comfortable on an iPhone, easy to play together

**Reference.** Plan step; its status line is in docs/plan.md.

## Why

**Owner (Drive, doc 11, D-093):**
> IRREVERENTS IS PRIMARILY AN IPHONE BROWSER / WEBAPP GAME. … Mobile touch ergonomics, legible pixels and actual phone performance are top-level requirements.

**Owner, 2026-11-23, first-hand** (`docs/vision.md`, "The measure"):
> I want to be playing the game having fun with it with my brother in law tomorrow morning.

Step 1 proves two players can share a world. This step makes that
pleasant for two people holding iPhones who have never seen the game.

## Goal

Two people open the address on their iPhones, turn them sideways, and are
playing together within seconds: the game fills the screen, two thumbs
reach everything, each can tell the other is there and where, a dropped
connection or a locked phone mends itself, and nobody needed
instructions longer than a glance.

## What's decided

- **Touch reaches every action.** Every entry in the abstract action list
  has a touch control, checked by script, so a step that adds an action
  cannot leave phones behind.
- **Few, context-sensitive controls** (doc 33: "not a dozen tiny virtual
  buttons"); move with one thumb, act with the other; two fingers at once
  must work (run and jump).
- **Landscape first; an upright phone can still play.** Held upright,
  the page shows the same 320×180 view across the top with the controls
  below it (nothing covers the view), and one dismissible line about
  turning the phone and rotation lock. Never a screen that only says
  "turn your phone": with rotation lock on, that is a place a player
  cannot leave (`INTENT:` there is always a way out). Step 1 lands the
  bare version; this step makes both layouts comfortable. Orientation is
  open in the library; `DRAFT:`.
- **Controls never hide the game** (doc 33: "UI should not cover secret
  entrances or enemies"). Put them in the bars beside the 16:9 view where
  the phone is wider than the view (most iPhones held sideways); where
  the view fills the screen they are see-through, small in art and large
  in touch area, and the camera keeps the player's own character and what
  stands beside it clear of them. `DRAFT:`. The touch-button art is
  delivered (`docs/mechanisms/asset-requests.md`, U08-01).
- **The owner's cantina tap rule is a control anchor** for later (doc 33:
  tap a roaming character, then tap the party member to replace; attack
  is distinct from tap). Don't build the cantina; don't make a layout
  that rules it out.
- **Presence:** each player has a colour or mark; a friend off-screen or
  in another room is indicated at the screen edge; joining and leaving
  are visible.
- **It mends itself, and a reload is still you.** A lost socket, a slept
  tab or a network change ends with the player back in the world, same
  character, without a reload. A page reload (pull-to-refresh, Safari
  dropping the tab, the page's own reload after a deploy) ends with the
  same player too: Step 1 keeps a player id on the device; this step
  makes sure the name, the party member if it is still free, and the
  credit on Hall records carry over (doc 33: "A page refresh / device
  switch should not inadvertently wipe … Hall of Legends records"). While
  mending, the screen says so.
- **There is always a way out:** a small menu, reachable by touch, with at
  least "I'm stuck" (back to the room's entrance) and a way to leave.
  "I'm stuck" moves the body and nothing else: it clears no alarm, alert
  or pursuit, and pursuers keep their target (D-077: "a level transition
  never automatically resets pursuit"). Agree the hook with Step 4
  through `docs/architecture.md`. `INTENT:` on the exit, `DRAFT:` on
  where it puts you.
- **What goes wrong on a real iPhone reaches us.** Nobody here can run
  Safari, so the page reports its own errors (an uncaught error, a failed
  load, a socket that will not open) to the server, which keeps the last
  few hundred where a session can read them (for example `/debug/errors`).
  It is how the morning's first real-iPhone minute gets debugged without
  the owner describing a blank screen. No personal data: the error, the
  page's build, the screen size.
- **No accounts, no sign-in.** A name is optional and remembered on the
  device.
- **Home-screen install is allowed** (the library leaves it open): iPhone
  Safari has no full-screen button for a page, so a web-app manifest that
  lets the owner add it to the home screen and play without browser bars
  is worth its few lines. `DRAFT:`.

## What's open (the lead's to measure and decide)

- The layout itself: stick or pad, sizes, where the menu sits. Read
  `docs/design-library/02-gameplay-systems/33-iphone-browser-platform-and-github-to-railway-delivery.md`
  in full first. A touch-button art request is already on order through
  Vision Partner (`docs/mechanisms/asset-requests.md`, U08-01).
- How much on-screen help a first-time player needs; prefer showing the
  controls doing something over text.

## Feedback signal

1. `npm run check`: every action in the action list has a touch control
   (control: an action with none fails).
2. `npm run e2e`, iPhone-sized viewports (landscape at least 667×375,
   750×340 and 844×390, and one upright): no control sits under a
   safe-area inset or off-screen, none overlaps the game view where bars
   exist beside it, and the upright page can move and jump; run
   and jump at once by two touches. (Reading the screenshots back and
   comparing them is your rung 5 of `docs/verifying-and-finishing.md`,
   and the owner's taste; it is not this signal.)
3. After a full page reload the player has the same id, name and party
   member. And mending: the script cuts the socket, and separately hides and shows the
   page; each time the player is back in the world within ten seconds as
   the same character, with no reload.
4. With 150 ms of delay each way and a few dropped messages injected, two
   players still see each other move without teleporting across the room.
5. `npm run check:live` and gate F (landed by Step 1) stay green after
   every push of yours, and this step adds its own gate F scenario: a
   client whose connection is cut comes back as the same character
   (control: with rejoin switched off it fails).

## Stopping condition

The five signals pass on `main` and live, and the closing report lists
what only a real iPhone can show (below). **Budget:** closed by about
09:30 UTC, 2026-11-23.

## Owns

Everything the player touches and reads on screen that is not the world
itself: touch and keyboard input, the on-screen controls, presence,
joining and rejoining, the menu, the page shell; exact paths as
`docs/architecture.md` assigns them. Opens when Step 1 closes (Step 1
owns these files until then).

## Taste, for the owner in the morning

How the controls feel under real thumbs on a real iPhone, in Safari, which
nobody here can run; whether anything is too small to read; sound.

## Owed by Step 1

Left by the Step 1 Gate 2 worker (2026-11-23); each is `DRAFT:` at its
site.

- ~~**A 16:9 phone held sideways** has no bars beside the view, so the
  touch controls overlap the view's bottom corners.~~ Closed by slice A
  part 1 (2026-11-23): there the controls are see-through and hug the
  corners (`docs/mechanisms/network.md`, "The page shell"). The camera
  keeping the player clear of them is still not built.
- ~~**The delivered touch-button art** (U08-01) is not wired in.~~ Closed
  by slice A part 2: in use from `assets/ui/touch/`; `interact` has no
  picture and shows its label.
- **Two tabs on one device are one player** (the id is in
  `localStorage`); the newer tab takes the character and the older one
  keeps retrying.
- ~~**Nothing tells the others a player's page went away.**~~ Closed by
  slice A part 4: the character is drawn dimmed with three dots while
  its page is gone or silent, then removed after `staleSeconds` (15) as
  before (`docs/mechanisms/network.md`, "A page that went away").
- Nothing here has been on a real iPhone.

## Measure

Lead `session_017WiGzJfkNbzJfpRVPhWoeK`, 09:00 UTC, `main` at b889437,
local server, headless Chromium with touch. Whether the controls cover
the view, by landscape size: 568×320 no; **667×375 (SE 2/3, 6/7/8) yes,
the stick and all five buttons**; **736×414 (Plus) yes, all**; 750×340
no; 844×390 no; 932×430 no. `npm run e2e` is green meanwhile: it looks
only at 750×340 and upright 390×664. No error reporting exists; the
button art is in the library mirror, not in `assets/`.

- **Hit lands at once, builder (`session_017WiGzGPRoCXeC3TG8HFyxh`),
  2026-11-23 (brief `handoff-prompts/step-5-hit-lands-at-once.md`), push 1:**
  - Built: `src/net/predict.ts` (`docs/mechanisms/network.md`, "Predicted
    hits"). Measured with 150 ms added each way: the star went from 716 ms
    to 103–136 ms after the press, and the crate's first movement from
    833 ms to 251–283 ms. Both pages draw it at rest 0.0 px apart. The e2e
    ran three times green after the last code change (two of them after the
    throw guard), and the control `E2E_NO_PREDICT=1` fails `hit-star` and
    `hit-moves`.
  - The brief's movement target "wind-up + the beat + 50" is read as the
    beat **as held**: `combat-clock` lets a beat of N ticks go on tick N+1,
    on the server as here. With N it would be 283 ms, which is exactly where
    the page lands.
  - The first version left out `impact-bodies`. The crate then slid 90 px
    past where the server's stopped against another crate, and jumped back
    at the hand-back. Bodies around the lent one are now in its scratch
    world, and its path matched the server's to the pixel in every run seen.
  - `t-throw-friend` failed once (A's page drew B 23 px), on the run before
    the throw guard. The page predicts a plain swing on a throw press
    because it never learns it carries. B was held, so B could not have been
    lent; the failure matches the known flake. After the guard it passed
    twice. The cause of the flake is not found.
  - `src/client/main.ts`: one additive field, `drawn.impacts`, and a
    variable for the drawn bodies (the switch-gap builder's file). In
    `src/client/draw/entities.ts`, one line: the actors lane's cosmetic
    `predictHits` (851eda9) runs only when `predictHitMs` is 0. That was
    asked by the orchestrator, because it could star a body the server never
    hit, and agreed with the actors lane by message.
  - Not done: throws and the grab's lift (item 3), `interpDelayMs` 66
    (item 4). Not verified: the ease back when the server disagrees, and a
    brawl hit on a friend.
  - **Reverted once.** Push 1 (057668b) failed `check:live`'s `fight-back`
    and was reverted (7908aa8). I reproduced it locally behind a proxy
    adding 60 ms each way: 3 hits were predicted and the server landed 2.
    The guard, walking away behind the hero, was drawn in reach about
    100 ms in the past but was out of reach on the server. He was drawn
    knocked 250 px and eased back, the check counted that as a blow and
    stopped tapping before he raged. Proven the cause: the same run with
    `predictHitMs` 0 passed. The fix is a second reach test at where the
    server will have the body (`smoother.ahead`). Before the fix, 3 of 3 runs
    had one false hit. After it, `fight-back` passed 3 of 3 at 60 ms and once
    each at 150 ms and 25 ms, and every predicted hit was confirmed
    (`net.hits`). The look-ahead's extra snapshot wait was set from those
    runs (`DRAFT:`).
  - **Reverted a second time.** d2c6e73 still failed `fight-back` on live,
    and was reverted at b530aa1. Baseline `check:live` on the revert: 2 of 2
    ok. Diagnosed against the live server itself, with this tree's
    `game.js` swapped in through a Playwright route (a scratch runner, not
    kept). The server ran the page's swing about 18 ticks (300 ms) after the
    page did: the input queue adds to the trip, which may be worth Step 1's
    look. Fix: a hit is predicted only if it also reaches the body at twice
    the look-ahead. After that, against live: 3 of 3 ok, with 6 hits
    predicted and all 6 confirmed.
  - **Push 2, throws:** a throw press while the hero is drawn carrying runs
    `throwCarried` on copies, and the thrown body is lent
    (`docs/mechanisms/network.md`, "Predicted hits"). New e2e fact
    `throw-leaves`: from the press, the crate is drawn leaving the hands
    after 17–18 ms; with the control it is 566 ms and the fact fails. The
    first control run threw the crate through a walk door, so it left
    without ever being drawn moving: the fact now throws toward the longer
    floor and counts leaving the room as leaving the hands. Not done: the
    grab's lift.
  - Seen in the gate, not mine: one full e2e failed `h1` (the server-down
    fact; the page was not back within 10 s), the flake Step 16's notes
    already owe a look. The next run was green.
  - Seen in the gate, not mine: one of two full e2e runs failed Step 17's
    `start-link-back`, which ended on the link screen instead of the start
    screen. Nothing it touches changed here.

## Briefs

- `handoff-prompts/step-5-a-phone-essentials.md` (running from 09:00
  UTC, stops building at 10:10): no control hides the view on a 16:9
  phone; the delivered button art; the page reports its own errors to
  `/debug/errors`; a friend whose page went away looks away. Everything
  else in this step waits until the owner has played.

- **Slice A parts 1 to 3 reviewed by re-running** (lead, 09:32 UTC, at
  3f3150d): `npm run build`, `npm run check` and the full `npm run e2e`
  green here; screenshots read at 667×375, 750×340 and upright (icons
  crisp, the crate and ledge that were hidden are visible, "Use" is a
  word); control watched: with the controls painted solid, facts
  i-667x375 and i-736x414 both fail; the live address answers
  `/debug/errors` (empty) and `/healthz` counts `errors`. Not verified:
  the error report's own control (the worker's), and anything on a real
  iPhone.
- **Slice A part 4 reviewed and the slice closed** (lead, 09:50 UTC, at
  e01e5d6, live): build, check and the full e2e green here, fact `away`
  included (away after 106 ms, back after 317 ms, removed after 14.9 s);
  the worker's control (server never marks anyone away) not re-run by
  me. Brief deleted, worker archived.

## Open with the owner

## Handoff notes

- **From the Step 1 lead (`session_017WiGzEwLs3ng2ZPpRZgctn`), 08:53 UTC,
  for whoever claims this step.** I am not taking Step 5: this session's
  context is over half a million tokens, and every turn re-reads it out
  of a shared, tight allowance; a fresh lead is cheaper and reads better.
  What I know that the documents do not put in one place: the touch
  layer and the page shell are `src/client/shell.ts` and the files beside
  it, built from `content/actions/`; `npm run e2e` fact (c2) already
  asserts "no control covers the play field, none off screen, none under
  44 px" but **only at 750×340** (Playwright's `iPhone 14 landscape`),
  where there are bars beside the view. The overlap in "Owed by Step 1"
  shows on an exactly-16:9 phone (667×375, the iPhone SE/8 size, is the
  one to add to e2e and screenshot first) and probably on any phone where
  Safari's bars eat height. Fact (g) covers upright at 390×664. Read the
  three screenshots in `e2e-out/` before and after; that is the gate. A
  code push restarts the server for about a minute: look at `players` in
  `/healthz` first.

- **From the Step 5 lead (`session_017WiGzJfkNbzJfpRVPhWoeK`), 09:50 UTC,
  slice A closed; the step stays open for after the owner has played.**
  - **First thing in the morning:** `curl -s
    https://irreverents-production.up.railway.app/debug/errors`. It is
    in memory: **a code push empties it**, so read it before pushing.
    Lines marked `scripted-check-…` are `check:live`'s own; anything
    else is a real page.
  - New e2e facts live in `scripts/e2e/` (`phone.ts`, `errors.ts`,
    `away.ts`), not `scripts/checks/`: `npm run check` loads every file
    there as a browserless check.
  - The quiet look (picture or faint label, no disc) is on every
    layout, not only over the view. Over the view the pictures paint
    2.62% of it at 667×375 against a 3% pin (`i-667x375`): bigger
    pictures need the pin raised on purpose.
  - A character is also drawn away after 2.5 s of silence on an open
    socket (a locked phone), so a desktop player who switches tabs
    looks away too. The away veil dims a little of what stands beside
    the body. Both `DRAFT:`.
  - "Switch" wears the `special` picture and "Use" is a word; each is
    one `icon` line in its action file when art exists (an asset need
    for Vision Partner once the owner has seen the controls).
  - Still to build, in the order I would take them: the menu with
    "I'm stuck"; edge arrows for a friend off-screen; the camera
    keeping your character clear of the corner controls on 16:9
    phones (Step 3's file); name and party member across a reload; two
    tabs on one device; the lag test (signal 4); home-screen install.
  - Only a real iPhone can show: Safari's bars and the real insets,
    thumbs on 60 px targets, whether the pictures stay crisp, whether
    Safari fires the events the error report listens for, how soon a
    locked phone goes silent.

- **From the Step 2 lead, 2026-11-23 14:20 UTC (network layer, beside the
  switch gap):** a player's own page has no `c.carrying` for its own
  character (the grab runs on the server), so a throw press makes the page
  predict a swing, now with Step 2's attack wind-up, on the thrower's own
  screen (252e5ce; `docs/mechanisms/rendering-actors.md`, "Flags for the
  lead").

- **Doorways by Use, builder (`session_017WiGzJujVWWDboh12zWhNR`),
  2026-11-23 (brief `handoff-prompts/step-5-doors-by-use.md`):**
  - Measured: no thing is within `npcInteractReach` (20 px) + 8 of any
    enter doorway in any placements file (street counter col 12, goods
    13-15, street bell 24; test-shop and test-street things; the
    cantina bell is 160 px from its doorway, reach 18). The only body
    that near a doorway is the street villain NPC (8 px from
    `to-cantina`), which is not a usable thing. So "the door wins"
    changes no press today; no scenario proves that branch, since none
    can without placing a thing in a doorway.
  - The brief's "castle street's throne-room doorway": the street's
    throne-room connection is a walk door; the new scenario
    `step3-enter-doorway-by-use` mirrors `step3-enter-doorway` (the
    street's building doorway, `street-doorway` ↔ `upper-doorway`), with
    Use in place of the stick. Control: with the Use clause removed from
    `asking`, it fails (no `changed-room` at 330); restored, it passes.
  - Use still buys at a counter: `step4-hero-buys` (and the rest of
    step4-*) unchanged and green.
  - `npc-interact` (order 60) tests the doorway at the tick's start
    position, `room-doors` (600) after physics: a body moving fast
    across a doorway edge on the press tick could lose that press or
    both buy and go through. `DRAFT:`, judged not worth a shape change.
  - The doorway arrow is drawn after the impact shake, so it does not
    shake; fine for now.

- **Orchestrator `session_017WiGzHhke4tkAThPgw6EXs`, 17:58 UTC: doorways by Use (095775b) reviewed** by re-running build, check and e2e at 904c3e9 on a quiet machine (261 ok, e2e ok, its `step3-enter-doorway-by-use` and the touch fact among them) and by its phone-size shots (the Use button reads GO IN, an arrow over the hero). Brief deleted. Owed by the same builder in `handoff-prompts/step-5-switch-gap.md`: the e2e must stop writing its shots into `docs/`.

- **The switch gap, builder (`session_017WiGzJujVWWDboh12zWhNR`),
  2026-11-23 (brief `handoff-prompts/step-5-switch-gap.md`):**
  - Chose the smaller hook: a `taken` list on the World (the page's
    local world only), written by the net client from each snapshot and
    counted by `memberTaken`, not the friends' entities in the local
    world. Nothing local can move or hit a friend; both callers
    (`switch`, the cantina swap) get it through `memberTaken` unchanged.
  - Server: `refuseTaken` in `adopt`, the one written exception to the
    page owning `kind`; it sends `become` and leaves the fourth friend's
    duplicate seat alone (only a *change* of kind, or a rejoin with no
    character left, is checked).
  - The doorway e2e's screenshots now go to `e2e-out/doors/`; the
    committed pair in `docs/plan/step-5-shots/doors/` is unchanged.
  - Not verified: a real refusal racing on two real phones (the server
    check does it on raw sockets); what a player sees in the moment a
    refused switch is put back (a flash of the other hero, about one
    round trip).
  - Flaky, not this change: the friend grab/throw e2e facts
    (`t-grab-friend`, `s-break-free`, `t-throw-friend`, `s-throw-friend`,
    `s-after`) failed in 3 of 14 local runs today: once before any
    switch-gap code existed, twice with it (each time a run alone after
    was green; the base without it, d5e9596, was green once). In a failed
    run the friend moves 5-30 px instead of about 100: the throw does not
    happen, rather than falling short. Worth a look by whoever owns
    `scripts/lib/e2e-touch.ts` and the throw (851eda9 changed it).

## Builder notes

### Buttons (brief `handoff-prompts/owner-better-buttons.md`)

Builder `session_017WiGzJ23ionY6B1PB5Nmme`, 2026-11-24. The owner asked:
"Can we get better player buttons? Do we need new assets for those or do we
have them already somewhere unused?" **Answer: mostly we had them, unused.**
P07's UI atlas has a matching family (round lilac plates with a dark rim,
a d-pad, arrow keys) that nobody had cut; three of seven controls have a
glyph there, the rest have none.

**Every control the phone shows, before this brief** (all 48×24 strips, normal then pressed):

| Control | Drawn from (before) | Approved, unused source? (what I saw) | Now |
|---|---|---|---|
| Stick left / right | U08 `left.png`, `right.png` (grey-green octagon, blue arrow) | **Yes**: P07 d-pad left/right keys (24,918)-(104,1002), (180,918)-(260,1002); also P07 arrow keys (956..1138, 915..1008) | P07 d-pad keys |
| Jump | U08 `jump.png` (chevron) | **Yes**: P07 round button, winged boot, centre (352,965) r 80 | P07 boot button |
| Hit (attack) | U08 `attack.png` (orange burst) | **Yes**: P07 round button, sword, centre (510,963) | P07 sword button |
| Grab | U08 `grab.png` (purple hand) | **Plate yes, glyph no**: no hand anywhere in P07, P05 or the A00 comps | P07 plate (re-authored, below) + U08's hand |
| Use | `assets/ui/use.png` (props lane's DRAFT hand on the U08 plate; MA-01) | **Plate yes, glyph no** (MA-01 stands) | P07 plate + the same DRAFT hand; its words unchanged |
| Switch | U08 `special.png` (gold sparkle) | **Partly**: P07 round star button (666,963) reads "special", as today; P05's swap arrows (353,284,431,344) and party-swap glyph (584,24,768,145) are the only swap pictures and read as a gold blob at 24 px | P07 star button |
| Pressed looks | U08's own pressed halves | **No**: P07 shows no pressed state | derived: plate darkened to 70% and sunk 1 px, glyph kept (DRAFT) |
| "Would do nothing" (dimmed) | none | **No** source; it is a style | CSS: picture at 40%, 70% grey (DRAFT). The phone-HUD brief (2026-11-24) tried hiding Switch when nobody is free (the orchestrator allowed it) and took it back: Step 21's `switch-refused` fact taps Switch with a full party and the page must say why, so it stays and dims |
| Stick-up chevron, "Go in" arch, the words | CSS | P07 up-arrow key (770,919,855,1004) exists (asset-coverage `ui:use-go-in`); not this brief's | unchanged |

Looked at myself: P07 `irreverents-pixel-ui-atlas.png` (whole), P05
`p05-ui-hero-party-hud-source.png` and `p05-d-…-preferred-sheet.png`
(whole), A00-01 and A00-03 (no touch controls in either; A00-02/04/05/06
not opened). **The clean plate** has no single source (every P07 round
button has a glyph): it is re-authored from the three, per pixel the mean
of the samples no glyph covers. The cutter is `tools/art/touch/cut.py`
(deterministic); `tools/art/touch/shots.mjs` takes the contact sheet.

**Missing (sent to Vision Partner for the Drive's list):** a grab/throw
glyph in P07's style; the Use glyph (MA-01, already listed); a swap/switch
glyph that reads at 24 px; pressed and disabled frames for the round
plates and the d-pad.

**Contact sheet** (`step-5-shots/buttons/`): `upright-390x664.png`,
`sideways-667x375.png`, `sideways-844x340.png` (each (a) today, (b) P07
with arrow-key stick, (c) P07 with d-pad stick; Jump held down in all), and
`cuts-a-today-b-keys-c-dpad.png` (the strips at 4×, swap arrows last).
**What reads, by my own look:** upright (64 pt buttons) everything reads,
both sticks. Sideways over the view (34 pt pictures): d-pad triangles,
boot, sword and both hands read; the star is the smallest glyph and reads
as a star, not as "switch" (it never did); the arrow keys' shafts thin to
a pixel and read less well than the triangles. The P05 swap arrows do not
read at any size here. **Chose (c).** No glyph fails at 44 px, so no
layout number changed.

**Measured** (1 run each, local server, Chromium emulation): `npm run e2e`
all 91 ok; paint over the view 667×375 2.54% (was 2.79%), 736×414 1.65%,
844×340 1.96%, 750×340 1.74% (limit 3%). A real touch on Jump shows the
pressed half on touchstart and the normal half on release; with
`assets/ui/touch/p07/` refused (404), every control falls back to today's
picture (the control run); at the start spot Use is dimmed and nothing
else is. **Flake seen:** at 2974564 (rebased on d2949ae) `plates-stone`,
`plates-stone-held`, `plates-pocket` failed in 1 of 3 e2e runs (page B
stood at x 124, the cellar doorway at 115, and three Use taps never went
down) with `cantina-row`; the other two runs were all ok, and d2949ae alone
passed them once. After the push (1809a34), the same three failed in 1 of
2 e2e runs (with `weapon-hit-quick` once at 152 ms against 150, then 137
ms). Run alone 8 times against 1809a34, the plates facts passed 8 of 8;
twice page B needed the test's own retry (shoved off the cellar doorway,
x 124 against 115), so the full-suite failure is that retry running out.
Not loosened; for the flakes brief. `npm run check`'s `step20-machine` also
failed 3 of 7 runs here (barrier break not heard), and passed 2 of 2 on
586cfcf without this commit; that check imports no client code. Also: a
full `npm run e2e` rewrites the committed `docs/plan/step-23-shots/*.png`
(restored each time, not committed). **Not verified:** on a real iPhone; Switch's dimming with a full
party (rule mirrors `verbs/switch.ts`, not driven).


### Knocked-out enemies fly off (brief `handoff-prompts/owner-knocked-out-flies-off.md`)

Builder `session_017WiGzJC6UCvT2PtVr2dn8v`, 2026-11-24, at a324575.

**The cause.** The blow that knocks a body out also launches it (`verbs/attack.ts`: `launch`, then
`wear` reaches toughness, on the same hit), as any blow does. The page drew a flattened body `down`
before anything else (`stateOf`, `src/client/draw/sprites.ts`), so the blow's beat and whole
flight were drawn lying flat: a collapse, then a body sliding off the screen with nothing seen to
push it. **Shown:** a phone page (150 ms each way) in the castle street knocking out the villain
(not predicted, so the server's blow): drawn lying beside the hero for the beat, then 209 px
leftwards lying down, out of the 375 px view; the server's copy matches frame for frame, so it is
the drawing, not the smoothing. **Fixed** in the client only (`lyingOut`): hurt and tumbling until
the flight is over, then down where it lands. Fact `ko-still-*` (`scripts/e2e/knocked-out.ts`);
its control (the old rule) fails on the watcher's page, 65 px drawn lying against 8 px.

**The table** (the simulation, `src/sim` stepped directly, a grappler or a flyer mashing attack beside
each placed enemy; distance the body moved while flattened; every one lay out its 3 s and got up
where it lay, then walked its routine; none was removed):

| Room | Enemy | Grappler | Flyer |
|---|---|---|---|
| quarry road | toll keeper / watcher (fighter) / heavy | 8 / 50 / 12 px | 22 / 19 / 5 px |
| outpost | lookout / fighter 1 / fighter 2 | 93 / 220 / 56 px | 39 / 119 / 23 px |
| quarry depot | lookout / fighter 1 / fighter 2 / guard (heavy) | 97 / 71 / 43 / 15 px | 32 / 12 / 30 / 19 px |
| castle street | shopkeeper / villain / guard | 219 / 250 / 48 px | 121 / 176 / 32 px |

In the browser (phone, 150 ms each way): the street guard and the villain, drawn against the
server's copy every frame: the drawn body follows the server's within the smoothing delay, no stray
movement, none after getting up. The guard punched from his left flies through the courtyard door
(already noted in `scripts/e2e/fight.ts`).

**Not measured** (no browser run): a wave's arrivals, a dispatch row's guards, a cantina regular.
Doubts, logged not fixed: in a cantina brawl a body knocked flat is put on the next pad at once
(`cantina-out.ts`, D-085), which a remote page draws as a glide at `remoteMaxSpeed` across the room,
not a jump; a removed wave member (`outpost-leave.ts`) vanishes where it stands (ids are never
reused: `<outpost>:w<n>:<i>`). The KO slide itself (up to about 270 px: 520 px/s at the cap,
500 px/s² friction) is the same as any blow's knockback; shortening it is one simulation rule, left
for the owner after playing (`docs/decisions-log.md`, 2026-11-24).

**Part 3, the king stuck in the wall.** Not the fly-off: no body was ever left inside a *solid*
tile (a sweep of 144 throws and set-downs of the king, 18 spots, forward, up and down each way).
**How he gets in:** blows from the east (every hero enters from the street door, east) walk him
west off his spot by the throne and into the **false wall** behind it (columns 1-2, rows 9-13:
drawn as wall, never solid, `room-false-wall.ts`). He has no legs, so he stays, drawn over the wall
(parts are drawn behind bodies). Measured in the simulation: infiltrator 5 blows or flyer 3 put
him 2 to 6 cells deep; on a phone by touch (flyer, 150 ms each way) his west edge rested at 40, 27,
14, then he went on through the hidden door into the undercroft. Any body nobody plays can be put
there the same way (crates, a thrown guard); heroes stand in it by design. **Fixed:**
`src/sim/systems/rest-out-of-false-wall.ts` (new; `room-false-wall.ts` untouched): a body nobody
plays found at rest in a false wall (still, on the ground; a person who can walk and act is left
alone, so a guard can follow a hero through it, `step4-guard-follows-seen`) is moved (not
launched) the same tick to the nearest place along its row clear of it, east first. Flights through it are unchanged (the window throw into the
undercroft). Scenario `step5-king-not-left-in-the-false-wall` (control: without the system his feet
end at x 24) and e2e `king-wall` (control: rests at 40, 27, 14 inside the wall). The king's own
behaviour is unchanged: he never walks back to the throne today (he is a plain body, `verbs: body`),
and nothing here gives him that.

**Flake seen on the way (not fixed, not mine):** `npm run check`'s `step20-machine` failed in 2
of 4 full runs on this tree ("b's page never heard the barrier break"; "the server sent 9
effect(s) to a"), passed 4 of 4 run alone and once on `main` without this change. Its room,
`test-machine`, has no false wall, so `rest-out-of-false-wall` never acts there: it reads as
load-sensitive timing. For its owner (Step 20).

**Part 2, beaten enemies stay beaten** (builder `session_017WiGzEhbdYJQcUhtD2bSLL`, 2026-11-24):
built as `docs/mechanisms/combat-and-impact.md`, "Beaten for good". Measured against all
scenarios: `beatenAfter` 2 green, 1 turns `step12-caller-stopped-no-wave`,
`step21-camp-thrown-out`, `step7-caller-tries-again` red, so 3. `beatenSlam` 400 green, 320 turns
the same three red. Townspeople staying down longer: `knockedOutTime` 4 s already turns
`step18-jump-over-is-a-way-out` and `step4-tier-cap-holds` red (as do 20 s), so it ships at 3 s
(unchanged) and the list went to the orchestrator. The orchestrator: guards stay, shopkeeper only. Per-kind
`knockedOut`, the shopkeeper 10 s (knock out, empty the shelf, out the west door: 3.9 s with the
grappler; all scenarios green). `holdReturns` for Step 22, checked by stepping a world only
(no scenario can call it): held, nobody back at 11400 ticks; `restorePeople` then puts both back. `step5-beaten-come-back` moved
from the quarry depot to the Bandit Camp (2026-11-24, Step 22's lead): the quarry is a stage, and
inside a stage run the stage holds returns until it starts over; the camp is not a stage, so coming
back is the rule there. Same claims; its control (the empty-room test off) still fails. Not measured: whether a guard knocked out for
longer breaks "stop the caller and no help comes" in play, and whether a long-out shopkeeper leaves
a room without what he gives (reading `use/thing.ts`: an unattended good can be taken, so a
knocked-out keeper gives *more*, not less). The phone fact `beaten-gone` (150 ms each way, by
touch, the Bandit Camp) passed once at ~50 s of fighting. Its control (no `defeat` call) failed
with the time limit cut to 70 s. Its screenshot comes just after the poof, so the poof frame was
not looked at, and no upright screenshot was taken.

### Flakes (brief `handoff-prompts/step-5-e2e-flakes.md`)

**Measured** by the builder `session_017WiGzJujVWWDboh12zWhNR`,
2026-11-23 21:34-22:44 UTC: 10 serial `npm run e2e` runs at `main` 54ce74b
on a quiet machine (the container restarted at 21:33; nothing else running,
4 cores, 1-minute load 0.8-2.1 during the runs, which is the run itself).
Each run reports 87 facts. **4 runs of 10 had at least one failure.**
`npm run e2e` cannot run one part (its only switch is `--live`), so the
"`h1`/`h2` and friend-grab alone" rates were not taken.

| Fact | Failures of 10 | Run | The failing line |
|---|---|---|---|
| `cantina-row` | 2 | 5, 10 | "a tap on a wandering hero outside the party (brawler) opened the party row: nothing drawn" |
| `cantina-swap`, `cantina-switch` | 1 | 8 | "a tap on no free chip put brawler in the party …" (the row did not open again within 2 s, so no chip was found; switch then never reached the brawler) |
| `t-throw-friend` | 1 | 5 | "A's page drew B NOT fly: 19 px from where it was, 29 px of it inside a quarter second" (the fact wants 40 px in a quarter second; a good throw is about 100) |
| `h1`, `h2` | 1 | 9 | h1: "the desktop page said "Reconnecting…" (and still at the end), its player could still move: true; it did NOT come back within 10 s of the server returning"; h2 (the next restart): "reloaded 0 time(s) … did NOT pick up the new build and is reconnecting" |
| `t-grab-friend`, `s-break-free`, `level-*`, `start-*` | 0 | | |

**Evidence so far, and the next step for each** (not yet a verdict; no
fault fixed):

- **`h1`/`h2` (run 9): the strongest lead, and likely real.** The server did
  come back (`startServer` waits for its "listening" line, else the run
  throws), the page raised no error (`errors` ok in that run) and its frame
  loop kept running (later facts passed), yet it stayed "Reconnecting…" for
  at least 10 s and then through a second restart (13+ s more). With
  `reconnectMaxMs` 4000 and `silenceMs` 3000 (`content/net.json`) the page
  should try at least every ~4 s. So either the page stopped *trying*, or its
  attempts were not getting through (Chromium delays repeated failed WebSocket
  connections to one host; the page makes ~19 failed attempts in 75 s down).
  Next: record, in the check only (an init script wrapping `WebSocket` on
  page A), each socket's create/open/close/error times, print them in h1's
  text on failure, and probe `/healthz` from node at that moment. That tells
  "no attempts" (the client's loop: fix in `src/net/client.ts`) from
  "attempts that never open" (the browser: then a real iPhone matters, and
  the fix may be in how the page retries).
- **`cantina-row` / `cantina-swap` (3 runs): same symptom, a tap on a
  wandering regular opens nothing.** Lead to test: the page draws others a
  little behind the server (the smoother), regulars walk, and a tap counts
  within `pick.reach` 8 px (`content/cantina/*.json`) of where the *server*
  has the regular. A walking regular can be more than 8 px from where it is
  drawn, which would be a real fault (a friend tapping a moving regular
  misses), not a check fault. Next: log in the check the regular's drawn x,
  its speed and the server's x at the tap.
- **`t-throw-friend` (1 run):** B moved 19-29 px, not 0, so something moved B
  but not a full throw. The earlier notes (above) saw 5-30 px. Next: log B's
  path on both pages, the events the server emitted at the throw, and the
  bodies between B and the wall.

**`h1`/`h2`: a game fault, fixed** (builder `session_017WiGzJ2rqEpKFJmGDriwjQ`,
2026-11-23/24). A socket trace added to the check (`socketTrace` in
`scripts/e2e.ts`, on pages A and B, printed when `h1`/`h2` fail) caught it in
2 of 3 runs at 3 parallel e2e runs (load 10-12 on 4 cores): the page never
stopped trying (a new socket every ~4 s), but after each failed try Chromium
held the next one back longer before dialling (18, 34, 75, 160, 247, 380 ms,
1 s, ... up to about 5 s; its per-process WebSocket throttle), and the
client's `silenceMs` (3 s), counted from the moment a socket was made, closed
it while the browser still held it: every try after the server came back
ended at exactly 3.0 s, `/healthz` answering 200 meanwhile. So a page whose
server was back could stay "Reconnecting…" try after try; Chrome on a
friend's Android phone or laptop would do the same after a deploy (WebKit on
an iPhone: not measured, no iPhone here). **Fix** (`src/net/client.ts`,
`CONNECT_MS`): a socket not yet open gets 10 s (`DRAFT:`); an open one keeps
`silenceMs`. **Control** (a scratch script: the built server, 4 pages, server
down 150 s so the throttle saturates; two runs each): before, 5 of 8 pages had
a try killed at 3.0 s after the server returned and came back in 9-12 s
(`h1` allows 10); after, 8 of 8 back within 4.9 s, with tries the browser held
up to 4.8 s now opening. **Rates:** before, `h1` failed 1 of 10 quiet (the
table above) and 2 of 3 under load; after, `h1` and `h2` passed **20 of 20**
full `npm run e2e` runs, run two at a time (load 4-6). 75 s down (`h1`)
saturates less than 150 s, which is why it failed only sometimes.

**What else failed in those 20 runs (two at a time, so under load; after
the fix, which touches nothing they use):** `cantina-row` 2, `cantina-swap`
and `cantina-switch` 3 (the same tap on a walking brawler; see below),
`door-go-in` and `door-use` 2 (the Use button's state read "" everywhere:
only seen under parallel runs, not in the quiet 10), `s-throw-friend` 1 (B's
page drew B move 23 px, 31 in a quarter second; A's page drew 31/52, a pass:
a short throw, not none). No `t-grab-friend` or `s-break-free` failure in 30
runs today.

### Thrown friend (brief `handoff-prompts/thrown-friend-through-a-crate.md`)

Builder `session_017WiGzGN2CWKhMJmqAAKFXy`, 2026-11-24. The runner is
`scripts/throw-runs.ts` (its header says how; one throw at a time, each in a
private world, one server process per run; delay, thinned reports and a
copy of an older `dist/` are options). Its own throw: A throws B west into
the throne room's heavy crate (x 156-180) from about 39 px east (`GAP=29`
plus the stick's drift), after A first throws the light crate out of the
way; it compares where each page drew B furthest west and at rest.

**1. Re-measured on 884a1a9, one run at a time (quiet).** The grab-and-throw
part (`MODE=touch`, the same `touchAndThrows`): 58 of 60 passed; both
failures were the grab that never took (B at x 274-276, thrown west), no
crate disagreement. Three at once was itself a load, so not repeated as the
measure. The runner's own throw, old build: three runners at once with the
gap swept from 20 to 76 px, 56 throws, no B flying through; quiet at 29 px,
**8 of 30** drawn the same on both pages: on **17** B's own page drew B
stop 6-7 px short of the crate, in the air, and never bounce (A's page drew
the bounce, then eased B back to where B's page had it). With only every
third report of B's reaching the server (`THIN=3`, a loaded phone's
bunched reports), **4 of 12 flew through the crate on both pages** (A's
page drew the bounce first, then eased to x 87-93) with the crate never
knocked, and 4 more went 10-25 px into it before being stopped.

**Two causes, both the local world holding only the page's own character:**
- *The server missed the meeting.* It knows a friend's body only from
  their reports; a 10 px body crossing a 24 px crate between two of them is
  never seen over it. B's page, with nothing in its world, flew on, and the
  server took its reports: the brief's 3 of 60.
- *The server met it first.* A thrown friend's flight is the server's until
  their page has the throw, a one-way trip later, so a crate close ahead is
  met there first; its push stopped B's page short of the crate and its
  bounce came after B had landed.

**2. The fix** (`docs/mechanisms/network.md`, "A flying own character";
`docs/decisions-log.md`, this date): the page's own flying character meets
the bodies the page draws, through the simulation's own `impact-bodies`
(`src/net/flight.ts`), keeping the speed it met at through the held beat so
the server's own step meets the same crate from its reports; the server's
push for that meeting is set aside as an echo; a meeting the server saw
first is taken whole, with its beat. Chosen over stepping the flight on the
server because B's flight stays B's page's own (the first decision in
`docs/decisions-log-archive.md`): measured, B's page first drew B move
131 ms after A's tap (median of 60, quiet; old build 158 ms over 30), and
632 ms under 300/60/40 ms delay (old 629 ms over 19): no later than before.
A's page 45-47 ms throughout.

After, `dist/` with the fix (all one at a time):
- **quiet, 29 px: 60 of 60** drawn the same on both pages, B bounced on
  both, the crate knocked every time (old: 8 of 30).
- **300/60/40 ms delay: 28 of 28** (old: 6 of 19; the other 13 had B's page
  stop short before bouncing). 2 of 30 grabs were not drawn within the
  runner's 1.5 s (one drawn on A's page; old: 1 of 20). Not traced.
- **thinned reports (`THIN=3`): 60 of 60**, the crate knocked every time (old: 4 of 12, and 4 through it).
- An earlier form of the fix without the server-met-first part: quiet
  32 of 60 (B's page stopping short 26 times), `THIN=3` 60 of 60; that is
  the control for the second part.
- `scripts/checks/thrown-friend.ts` in `npm run check` (two headless
  players, thinned reports, 29 and 90 px): passes; with `src/net/client.ts`
  as before it fails (B 35 and 25 px into the crate).

**3. The grab that never took: the check's own crate.** With the grab
logged on the server (a temporary line, not kept): A's press at x 280
facing west *did* grab, the heavy crate, lifted overhead. The check had
thrown it at the east door from 30 px short of it; from there the spot in
front lay past the room's edge, so it left from overhead, hit the wall
above the door, and bounced back to x ~277, where A then stood behind B.
The grab takes the nearest body in reach, centre to centre, and the crate
was nearer (0 px against 8). The game is right; the check now throws from
44 px short (`scripts/lib/e2e-touch.ts`), from in front, low, into the
door. After: **60 of 60** `touchAndThrows` runs passed, 300 of 300 Grab
presses grabbed (before: 58 of 60). The failure text now also says what B's
page met and set aside.

**4. Not done:** the narrow body past a thin wall (the brief's item 4).

Not verified: a real iPhone; under load on the live server (`check:live`
does not run the throw facts).

## Carried here by the orchestrator, 2026-11-24

- From the Step 16 lead's phone walk (b0a7d5e): the camera should look up in tall rooms, so a ledge and a roof show on a sideways phone.
- From the hit-prediction builder (session_017WiGzGPRoCXeC3TG8HFyxh, 2026-11-23), measured on live: the server ran a page's swing about 18 ticks (300 ms) after the page did, with a round trip of about 108 ms; the server's input queue (one reported input per tick, `is` in `me`) appears to add 150-200 ms to everything a player does to the world. Worth measuring and trimming (drain a backlog faster, or drop stale held inputs). `src/net/predict.ts`'s look-ahead (`DRAFT:` in `src/net/client.ts`, at `smoother.ahead`) is tuned to today's lag and wants re-measuring after any change. Not briefed.

**`cantina-row` / `cantina-swap` / `cantina-switch`: a game fault, open (not
in this brief's paths).** A scratch experiment (the built server, one phone
page by touch into the cantina, the check's own `outsider`/`touchAt`, then
tap a regular outside the party again and again; quiet machine, local
socket, no added delay): **taps on a regular walking at 50 px/s or more
missed 19 of 40; taps on a standing regular missed 0 of 40** (and 0 of 19 in
a mixed run that missed 1 of 11 walking). So a friend tapping a wandering
regular misses about half the time, more on a phone over cellular. Why: the
page draws others about `interpDelayMs` (100 ms) plus a snapshot's age behind
the server, and the server tests the tap (`src/sim/systems/cantina-swap.ts`)
against where *it* has the regular at the tick the tap arrives, the box grown
by `pick.reach` (8 px): 17 px either side of the middle for the brawler (76
px/s), which is about 220 ms of walking. The check is honest (it taps the
middle of what the page drew) and is left failing. **Fix, for the cantina's
owner (Step 11):** judge the tap where the tapper's page drew things, e.g.
the page sends the id of the regular under the finger as drawn and the
server accepts it if that regular is near the tap within a lag allowance
(a field added to `tap`, additively), or the page shifts the tap by that
body's drawn-vs-newest-snapshot offset. A wider `pick.reach` would hide it
but also catch taps meant for a neighbour.

**`t-throw-friend` / `s-throw-friend`: two causes, both fixed since** (below,
"Thrown friend"; the account here is as it was found). Only the
grab-and-throw part (`touchAndThrows`) was run 60 times, three at a time,
with new failure text (`scripts/lib/e2e-touch.ts`: held before the tap, the
direction, the floor's end, the bodies in between, where each page last
drew B). 5 of 60 failed:
- **3 of 60: the two screens disagree when B is thrown into a heavy crate**
  (the room's crates lie where earlier facts threw them; the spot chosen
  had a heavy crate 29 px ahead of B). A's page drew B stop and bounce back
  (18-22 px, last at x 291); B's own page drew B fly on through the crate to
  x 41-57 (so `s-throw-friend` passed). Why: once the throw's effect is
  acknowledged, B's page owns B's motion and its local world holds only B
  (`docs/mechanisms/network.md`, "Known limits"), so B flies through bodies,
  and the server takes B's reports; A's prediction (4754ec5) steps the
  flight against the bodies A draws and bounces it, which is what the
  simulation would do. So this is not a prediction fault: prediction is the
  one screen that is physically right. It is the known local-world limit,
  seen by a friend as "my throw bounced you off the crate, but on your phone
  you sailed through it". Fixed by putting the drawn bodies near a flying
  own character into its page's step ("Thrown friend", below).
- **2 of 60: the grab never took** ("held before the tap: false"): A stood
  6 px behind B facing it, tapped Grab, and no page drew B carried within
  1.5 s; then the Hit tap threw nothing (0-5 px) and `s-after` failed too.
  Found since: the check's own heavy crate, left lying where A then stood
  ("Thrown friend", below).

**Rates, before and after (this brief's end, 2026-11-24):**

| Fact | Before | After | Verdict |
|---|---|---|---|
| `h1`, `h2` | 1 of 10 quiet; 2 of 3 under load | 0 of 20 (two runs at a time) | game, fixed (327d9e9) |
| `cantina-row` (+ `-swap`, `-switch`) | 3 of 10 | 5 of 25 runs; 19 of 40 taps on a walking regular | game, open (Step 11) |
| `t-throw-friend`, `s-throw-friend` | 1 of 10 | 5 of 60 throw-part runs (3 crate, 2 grab) | game (known limit), and grab: open; both fixed since ("Thrown friend": 0 of 60) |
| `door-go-in`, `door-use` | 0 of 10 | 2 of 20, only with two runs at once | load; not looked into |
| `t-grab-friend`, `s-break-free` | 0 of 10 | 0 of 20 | none seen |

The open question (separate worlds or serial parts) was not needed: every
part already makes its own world (`?room=` per run and per part), and no
failure traced to two parts sharing one.

**`plates-stone`, `plates-stone-held`, `plates-pocket`: the check, fixed**
(brief `handoff-prompts/e2e-plates-walk-margin.md`, builder
`session_017WiGzJ2rqEpKFJmGDriwjQ`, 2026-11-24). As the brief traced: the
walk to the one-column cellar doorway ended with `standAt`'s 60 ms "face
east" touch, which carried the hero 8-12 px on (more under load), past
column 7 onto the hide curtain. `standAt(ph, x, 0)` now skips that touch
(`scripts/lib/e2e-touch.ts`); `down()` in `scripts/e2e/plates.ts` and the
cellar walk in `scripts/e2e/glints.ts` (the same east nudge into the same
doorway) use it. The other 43 `standAt(` calls pass 1 or -1 and run exactly
as before (45 in all, none passed 0 before). **Under four busy loops (load
~4.5), the plates facts alone, 10 runs each:** the old call missed the
doorway on 2 tries (B at x 124 and 126; retries saved both); the new call 0
tries missed, 10 of 10 green. The 8-12 px is the game as tuned, not a
finding: the infiltrator reaches its 128 px/s in 49 ms (`runAccel` 2600) and
stops in 2 px (`runDecel` 3600), about 7 px for a 60 ms touch, plus a frame or
two of the touch's end reaching the page.

## Camera

Builder `session_017WiGzGHrgYYzH2iGQXcGaG`, 2026-11-24, brief
`handoff-prompts/camera-looks-at-what-matters.md`. Answers the first line of
"Carried here" above and the Step 24 builder's flag (27490b6).

- **Measured before** (built `main` at 010354d, two phone pages by touch
  through the courtyard gate, A on the gallery floor at column 15 while the
  thrower aims; shots `docs/plan/step-5-shots/camera/before/`): sideways
  844×390 (view 361×167, reserve 25) the view's top was room y 50, 750×340
  (375×170, reserve 29) y 51; the thrower stands at y 22–48 and his arc peaks
  above that: **he and his raised shot are wholly off the top, the arc's
  upper dots too; only the descent and the landing cross show.** Upright
  (234×252) the gallery (192 px) fits: all drawn. The quarry tower and the
  depot were measured from their room data with the real `roomOrigin` (not
  walked to by a page): tower floor, view rows 22–29, the next three ledges
  (rows 23–27) in view; depot yard, rows 11–18 (the camera shows the tunnel
  below), the roof route (rows 8–9) and its chimney (row 7) off the top.
- **Built:** `src/client/camera.ts` + `content/camera.json`
  (`docs/mechanisms/rendering-world.md`, "The camera leans up").
- **After** (`docs/plan/step-5-shots/camera/after/`): the gallery's view
  top y 12 (844×390) / 10 (750×340), with the view's left slid to 0 so the
  plate covers at most 6% of him; the thrower, his shot held up, the whole
  arc and the cross drawn; A's hero whole, its feet at the picture's
  bottom between the move pad and the grab button, under none. Depot yard,
  stick held up: rows 6–13, the roof route in. Tower floor: one more row.
- **Proof:** e2e fact `camera-aim-in-picture` (`scripts/e2e/camera.ts`).
  Green 3 of 3 alone after the move to column 14; the full `npm run e2e`
  before it: 133 ok, 1 FAIL (this fact, the case above). Control
  `E2E_CAMERA_OLD=1` (the lean off) watched to fail: thrower drawn
  at y −29, arc top at −23. The camera's largest one-frame move in the
  gallery was 5 px over 310 frames (bound 12).
- **Weakest / not verified:** never on a real iPhone; whether the feet at
  the picture's very bottom during an aim feels wrong is the owner's to say
  (`aimGround`); the rising lean also fires on every jump in a room taller
  than the view (castle street, gallery), easing up and back after
  `lookHold`; that may read as bobbing: watch for it on the phone. The
  climb in the tower was not walked by a page (the scenario harness has no
  camera). Sideways the plate still hides part of a thrower standing right
  under it when the room's edge stops the slide, and **at 750×340 a hero at
  column 15 a few px east stands beside the grab button once the view slides
  left, so the camera keeps the hero clear and leaves the thrower about a
  third under the plate** (seen once in the full e2e run: 36%); the fact
  stands at column 14 for that reason. The plate's place is the HUD's,
  not this brief's.
- **Full e2e after rebasing onto 0201fea:** 132 ok, 2 FAIL, neither this
  brief's: `t-throw-friend` (B thrown toward a heavy crate 27 px away, the
  open cause listed above) and `beaten-gone` (310 taps in 150 s, nobody
  defeated). `beaten-gone` passed in the run before the rebase and twice
  alone on this build (22 and 49 taps); it reads no screen positions. For
  their owners; not re-timed.
- **Rebased again onto b86dbcd (the HUD's second pass, bigger buttons
  sideways):** build, check ok; full `npm run e2e` 134 of 134 green, this
  fact included (thrower 0% under the plate).
- **The orchestrator's look at the after shots (12:25 UTC), not yet acted
  on (this builder stopped at its context budget); for the next camera
  push, with what was measured:**
  1. *Floor gone while leaning to an aim; the floor's boomerang under the
     Grab button.* Measured: the aim lean lets the feet sit `aimGround` (3)
     px above the picture's bottom wherever no control is beside the hero
     (`heroLimit` in `src/client/camera.ts`); nothing keeps the ground or
     things lying on it clear. To do: keep at least a band of ground under
     the feet, and the controls' band itself clear of the hero's floor,
     leaning less if it must: i.e. make the aim's ground the controls'
     `reserve` plus a band (as the look-up already does), accepting that
     in the gallery the thrower is then only partly in the picture, or
     find his head-room another way.
  2. *The plate is not free picture.* Measured: 0–36% of him under it
     (36% once at 750x340). To do: treat `covers` like the top of the room
     in `wantY` (lean up no further than keeps him below the plate, or
     count the plate's rows as lost picture), not only as a reason to
     slide.
  3. *Holding up shows almost nothing.* Measured in the gallery at column
     5, 844x390: rest y 50, held up y 36 (14 px), because the look-up keeps
     the feet above the controls' band plus 2 and the hero already stands
     there at rest. To do: a held Up should lift by a set amount (say a
     third to half the picture) as long as the hero stays on it, not just
     to "feet above the controls".
  4. *No lean on an ordinary jump.* The rising rule (`vy < -riseSpeed`,
     held `lookHold`) fires on every jump. To do: lean only on a held Up,
     on a climb that keeps rising past a beat (e.g. rising, or landing
     higher than before, over ~0.5 s), and for an aim.
- **Second push** (builder `session_017WiGzG1qWbjnes8nG1FuzM`, the orchestrator's
  four findings plus the walk; decisions-log 2026-11-24, "The camera keeps
  the floor, lifts on a held Up, and does not bob"). Shots: `before/push1-*`
  (the first push's after shots, and its depot yard), `after/`.
  1. *Floor:* while leaning to an aim the feet stay `aimGround` (4) px above
     the controls' band and every button's top, across the picture
     (`floorLimit`). Gallery, column 14, 750x340: view top y 39 (the first
     push: 10), the floor and the boomerang on it above the buttons.
  2. *Plate:* over his columns his head wants to be below the plate, and the
     sideways scan counts what is under it as not shown: 0% of what is drawn
     of him under it. **But only 9 px of his 26 are drawn** (feet, hand),
     plus the arc's descent and the landing cross: the floor rule leaves no
     more room in the gallery sideways. Not built: a mark at the top edge for
     a thrower above the picture; that is the next lever if his wind-up
     must read there.
  3. *Holding Up:* lifts by `lookLift` (0.4) of the picture as far as the
     hero stays whole and clear of a control beside him: column 5, lift 39
     (was 14), the thrower whole; the depot yard, lift 68, the roof beams in.
     While held, the hero's feet may sit low between the buttons and the
     floor goes into the band: deliberate (you asked to look up), released
     at once.
  4. *Jump:* the camera rests on the ground last stood on (`steadyFeet`):
     castle street, one jump, the window moved 0 px (the first push 49,
     part of it `roomOrigin` following the live position, not only the
     lean). A landing 12 px or more higher lifts it for 1.2 s (a climb).
  5. *Walk:* the quarry fact's walk enters the tower at its top floor, so
     the climb is never walked by a page; instead the depot's yard was
     walked by touch sideways (the quarry walk, a scratch copy holding the
     stick up there): `after/depot-yard-up-844x390.png`. The tower climb
     itself is still not walked.
  - Facts: `camera-jump-still`, `camera-aim-in-picture` (now: ≥ 6 px of him,
    ≤ 25% of that under the plate, the landing in the picture, the hero whole
    and the floor above the buttons; it no longer asks for him whole, which
    item 1 rules out), `camera-look-up` (was a printed "wanted"). Controls
    watched to fail: `E2E_CAMERA_OLD=1` fails all three (aim: 0 px of him;
    look: lift 0; jump: 16 px), `E2E_CAMERA_OLD_JUMP=1` fails the jump (49 px).
  - Not verified: a real iPhone; whether the climb lift feels right in the
    tower.
  - Full `npm run e2e`: the first run was 135 ok, 1 FAIL, `i-clear`'s control
    (reserve forced to 0) finding no overlap: this push's hard clamp had
    lifted the camera above where it rests to keep the hero off a control,
    which is `roomOrigin`'s reserve's job. Capped at the rest place, as the
    first push had it; the rerun: 136 of 136.
  - Rebased five times onto a busy `main`; a full `npm run e2e` on each base:
    142 of 142 once (at ca0ea22); otherwise one or two reds per run, none a
    camera fact and each green 3 of 3 run alone on the same build:
    `hearts-game-over`, `start-link-back`, `door-go-in` + `door-use`,
    `quarry-depot-in` (the climb reads room positions and taps Jump by its
    page position; the camera does not feed it). On the last base (dd77925)
    the orchestrator's ruling: build, check, and the camera facts twice, no
    further full run (its own clean re-run follows the landing).
  - Asked first, at ad51322 (the orchestrator's two reds): `outpost-break`
    and `hearts-game-over` 5 of 5 alone with the lean on and 5 of 5 with it
    off (`cameraLean.off` set by an init script on every page): not the
    camera.

## Look at the camera's second push (orchestrator session_017WiGzHY5UZsWTLCH8cLm8M, 2026-11-24 ~19:00 UTC)

By a subagent reading all 13 shots in `docs/plan/step-5-shots/camera/` at phone size; not by playing. Against 778ab9d (re-run all green at that commit, e2e 142 of 142):

- **Holds:** while aiming, the hero is whole and his feet sit about 10 px above the button row at all three sizes; the hero is never under the plate.
- **Fails sideways: the thrower himself.** In `after/aim-844x390` and `aim-750x340` all that shows of him is a scrap at the top edge beside the plate; the dotted arc is the only sign someone is throwing. Upright is fine. Sent to the plate's builder (`handoff-prompts/plate-clear-of-bodies.md`, its item 2, the mark at the screen's edge).
- **Held Up, partly:** `after/look-up-844x390` shows the thrower whole, but the hero's feet sit on the bottom edge between the arrows and the buttons and the spent shot is under a button (the builder calls this deliberate). In the depot yard the lift is about 50 px and the beams were already in view; two allies sit under the left-arrow button.
- **A jump does not move the picture:** no shot pair shows it; the fact `camera-jump-still` is the evidence.
- The two depot files are 750x340 at 3x, not the 844x390 in their names.

## The e2e's intermittent reds

Builder `session_017WiGzH3PZgYkQHanedEq8e`, 2026-11-24, brief
`handoff-prompts/e2e-intermittent-reds.md`. Logs were kept in the builder's scratchpad (not committed).

**Count before** (8 full `npm run e2e` at c34aec7, a clean detached worktree, one run at a time,
nothing else on the machine, 4 cores, about 18 min a run): 6 of 8 green. Reds of 8: `t-grab-friend`
and `s-break-free` 1 (one run), `door-go-in` and `door-use` 1 (one run), `hearts-game-over` 1;
`plates-friend-held`, `outpost-break`, `start-link-back`, `start-continue-gone` 0. The orchestrator's
own full runs meanwhile: 140 of 140 at 50e5121 and 142 of 142 at 778ab9d; one red each at b7ed6e9
(`start-link-back`) and 4881e33 (`row-both-sides`, the camp row's new fact).

| Fact | Count | Verdict | Evidence |
|---|---|---|---|
| `start-link-back` (and very likely its empty-`inMain` form) | 0 of 8 here; 1 at b7ed6e9, 1 at af69443 | **game, fixed** | Until the title picture loads, the start screen's spacer was 0 px; when it arrived every choice jumped 99-128 px down (picture held back 1.5 s, measured every frame, both screens, upright and sideways). Upright on a shared link, Start screen sat at y 118 and the big Join ended up at 111-207: a tap aimed at Start screen just before the picture landed went into the game, the b7ed6e9 red exactly ("the none screen, world game-DEXG"). Fix: `src/client/start.ts`, the spacer set from the content's numbers before the picture loads (`INTENT:`). New fact `start-title-late`: fails on the old code (every choice moved), passes on the new. |
| `hearts-game-over` | 1 of 8 full; 1 of 20 alone | **two causes: the check's (fixed) and the game's (open, `src/net/`)** | A recorder of every frame and CDP's view of the socket, 20 runs alone: in 19 the card was drawn (15-117 frames); in 7 of those it went within 35 ms of the check's own stick touch, which takes it down by design (`draw/game-over.ts`, `INTENT:`), so a 500 ms sample could miss it. The fact now counts any drawn frame (control: `drawnGameOver` made to return null, the fact fails). **In 1 of 20 the socket heard `game-over-coming` and the card was drawn in 0 frames**, no frame more than 41 ms apart, the last touch 136 ms before the event (and a touch can only take down a card already drawn). Reading the code: `src/net/client.ts` replaces `latest` on every snapshot and every watcher in `main.ts` reads the newest once a frame, so when two snapshots land between two frames the first one's events are never seen: the GAME OVER card, STAGE CLEARED, the poof, banners and sounds alike. A friend whose phone hitches for a frame would miss them. **Fix, for `src/net/`'s owner** (not this brief's path): keep the events of snapshots no frame has read yet (append to `latest.events` until `latest()` has been called), additively. Not proven by a control: the next step is a page whose frames are stalled on purpose. Briefed by the orchestrator at 92a059e. |
| `t-grab-friend`, `s-break-free` | 1 of 8 | unknown | The grab-never-took case the flakes brief saw 2 of 60 ("A's page did NOT draw B lifted"); `scripts/lib/e2e-touch.ts`, not this brief's path. Not run alone. |
| `door-go-in`, `door-use` | 1 of 8 (quiet; the flakes brief saw it only under load) | unknown | Use button's state "" in the doorway. Suspected the stick's last nudge carrying the hero off the one-tile doorway (as the cellar doorway's was); the fact now prints where the hero stood against the doorway. Not reproduced alone. |
| `plates-friend-held` | 0 of 8 | unknown | Not reproduced. The fact now prints each hero's columns and every plate as each page draws it, before and after its 1.5 s watch: the suspect is the same last nudge carrying the friend off the plate while the gate stays open its 6 s. |
| `outpost-break`, `start-continue-gone` | 0 of 8 | unknown | Not reproduced. |
| `row-both-sides` | (orchestrator: 3 of 5 full runs; alone 3 of 40 after push 2) | **game's (fixed, push 2) and the check's (fixed)** | The camp's own blows broke its horn (all 13 breaks in 40 sim fights); the rest was the fight beside the post: the lookout felled over and over, or the hero flung off column 21 as the row came. Second builder's section below. |

### Second builder (`session_017WiGzFFLrDf959S3iaSd8L`): `row-both-sides`

Logs in the builder's scratchpad (not committed). Measuring tools: a sim probe (hero placed at
column 21 of the real camp, no input, 90 s, logging every `signaler-broken` and `outpost-wave`)
and a runner that plays `campRowFacts` alone N times on one local server, reading the server's
snapshots off the socket each second (hero, lookout, fighter 1, the post's `c.signaler`).

- **The camp breaking its own horn: the game's, fixed (push 2, 64670a9).** Sim, the four starting
  heroes x 10 starts: 13 breaks in 40 fights, **every one by the camp's own people** (fighters 9,
  heavies 4; placed and wave alike), 3 before the second row (the grappler, the e2e's hero, 2 of
  10: the e2e's "1 in 4"). Ruling as briefed (`DRAFT:`, decisions-log "The camp's own blows leave
  its horn whole"): field `ownSpared` on the outpost, on for the camp. With it: 0 breaks in the
  same 40, and the second row came in all 40 within 90 s. Scenario `camp-own-blows-spare-horn`
  (control: false, camp-fighter-1 breaks it at 1019). `docs/deliberate-designs.md` has nothing
  making the camp's own breaks intended (grep horn, post, D-061).
- **The call that does not come, horn whole: play, not a stall.** 40 runs of the fact alone on
  push 2's build: 37 green, 3 red, the horn whole in all 3.
  - 1 of 40, no "Two more!" in 90 s: **the lookout was felled**, drawn out about 7 times in 75 s
    while the first row's fighter fought the hero beside him (each knock-out restarts his 6 s
    `callAgain` wait); he was knocked east to column 32; fighter 1 (the other caller) was knocked
    out mid-call at tick 1798 and came to rest on a roof (row 4, column 25) and never saw the hero
    again. Nothing stalled: every wait counted down. That the camp's own fight fells its lookout
    (the hero flung into him) is the same shape as the horn ruling but not ruled; asked of the
    orchestrator, nothing changed.
  - 2 of 40, both newcomers first drawn on one side 8.2 s after the banner: **the hero had been
    flung off column 21** when the row came: to column 9 (inside `doorClear`'s reach, so both
    halves come from the east by design) and to column 31 (the view jumped east past the west
    newcomers, first drawn 4.8 and 9.1 tiles inside the edge). The check's.
  - Fact changed (`scripts/e2e/camp-row.ts`, `INTENT:`), claim kept: a try also starts again in a
    fresh world when no banner came in 90 s with the lookout drawn felled, or when the hero was
    flung more than 4 tiles off column 21 from 3 s before the banner was read until both sides were
    seen (3 tries; the last is judged whatever happened). Its text now names each try's reason, how
    many times the lookout was felled and where the hero strayed. The look-back: in 1 of 20 runs of
    the first version the hero was flung to column 30 just as the row split (tick 2056) and had
    walked back before the page showed "Two more!", which queues behind the horn's own 2.5 s banner;
    the newcomers were already on screen (first drawn 2.6 and 10.9 tiles inside), both east.
  - Control (one east entry, `[[41,10]]`, rebuilt): red 3 of 3, both first drawn east on the judged
    try. The changed fact (before the look-back), 20 alone: 19 green, 1 red (the look-back case);
    5 of the 20 needed a second try (3 flung, 2 no call with the lookout felled).

- **Full runs** (one at a time, nothing else on the machine): at b02bfb5's tree **172 of
  172**; at 67d83a8 **171 ok, 2 red**: `suplex-again` and `struck-own`; at 177786d a third run
  cut off at 117 facts by a container restart, `struck-own` red in it. Fewer than the brief's 8:
  the play pause and a restart took the time. Grab, doors, plates, `outpost-break` and the start
  screen's facts: no red in these 2.5 runs (after 3314c47).
- **`suplex-again` (the orchestrator's addition; red in nearly every full run tonight, green
  alone):** its "not reached" text now says which step stopped it. At 67d83a8: the king drawn up
  within 8 s, on the floor at x 209 (floor 128-304); after Grab the hero drawn at x 231 in state
  `carry`, the king beside him at y 210 in state `talk` (not lifted); Use said nothing. So the
  hero's Grab took something other than the king. The fact now also names every body drawn
  `held`: the next red says what was picked up, and so whether the fact stands the hero where
  another body is nearer (the fact's) or Grab prefers something over a knocked-down-then-risen
  king (the game's). Not run again since that line was added.
- **`struck-own`** (a5a830b's fact, `scripts/e2e/` but another brief's claim): red in 2 of the
  2.5 full runs; in one, 1 blow of 24 drawn hurt after 882 ms (the limit 323 ms); in the other
  the last blow never drawn. Not looked into.
- **`step20-camp`** (a server check in `npm run check`): red once ("the timber barricade ... not
  within 12000 ms", a's page stopped at x 1168, short of the barricade at column 75); 5 of 5
  alone on the same tip, and green in the three full checks after. Not this push's (the wagon's
  driver is a hero, whose ram still counts on the post); not diagnosed.
- **Open for the orchestrator:** the camp's own fight felling its own lookout (the hero knocked
  into him) is the horn's shape again; not ruled, not changed.

### Third builder (`session_017WiGzJ3ASmAcF3W8txtRbK`): the lookout ruling, Grab beside the king

- **Grab beside the king (`suplex-again`): the game's, fixed at 22c832b.** grabReach is
  10 px, so the crate the e2e's hero carried was lying at his feet, nearer than the king he
  faced; Grab took the nearest liftable body. Now a person (toughness above 0) before a prop.
  Scenario `grab-person-before-prop` reproduces it in the sim (control: the old code grabs
  the crate at tick 40). The e2e fact itself not re-run: its next full runs say.
- **The lookout ruling: measured, built, not pushed** (`docs/plan/step-5-patches/lookout-ruling.patch`).
  Sim probe (the real camp, five heroes standing still at columns 19-24, 90 s, 30 fights):
  the lookout felled 118 times, **every one by the camp's own** (camp fighters 1 and 2 and
  the waves). With `sparedByOwn: ["camp-lookout"]`: once, by the bandit-driven wagon's ram
  (left as it is on the orchestrator's word: a vehicle is not a blow); his finished calls
  109 -> 133 of all calls in the 30. A narrower shape (never worn by his own, but still
  shoved unless calling) reddened 7 of the same 8 scenarios, so it was dropped.
- **Why 8 scenarios go red:** they are tick-exact replays of the camp's fight, and the
  lookout staying up changes it. 4 are a pure shift (the step21 hearts four: the wave's
  fighter fells the grappler at 1302, not 1206; same story, re-timed in the patch, green).
  4 tell a different story now and need new inputs (listed in the brief's "Landed so far"):
  in `camp-entries-east-break-through` the old run's second call came only because the
  lookout had been flung east by his own camp; now he stays at column 19.5 and fighter 2
  (no caller) carries the brawler out of every caller's sight.
- Measuring tools (scratchpad, not committed; easy to rebuild): a probe looping
  `simulate()` over heroes x columns counting `flattened` on `camp-lookout` by doer; an
  events printer and a per-tick tracer of callers' `c.outpostCall` for one scenario.

### Fourth builder (`session_017WiGzJPGBR6ALNnE8BaE3G`): the lookout ruling pushed

- **The held patch applied whole** (`lookout-ruling.patch`, on b286ff4; the patch file then
  removed, its content now in the tree). Its own scenario and the four step21 re-times green.
- **The other four re-proved, each claim kept, each control watched to fail** (sim tracers in
  the scratchpad, as the third builder's: a per-tick printer of the hero, the callers' phase,
  facing, `canSee`, and an input search):
  - `step12-walk-out-ends-it`: the first wave's one now flattens the grappler against the step
    (column 8.4, at 765), so he is up only at ~945; new walk out from 899, jumps at 950 and
    974, out at 1064, call stopped 1065 (it completes at 1078 if he stays). Control
    `outpostZoneEndOn` 0: expect[3], [4], [6], [8] fail.
  - `camp-entries-door-kept-clear`: the second call now completes at 1099, and the fight has
    already carried the infiltrator to column 10 by then, so he no longer walks back; both of
    the row walk in at column 30; out at 1456 (walk from 1350, after a flatten at 1141 frees
    him; an exit before 1141 was searched, 400+ variants, none: the wave's one beside him hits
    at 1091 and 1141). Control (no `doorClear`, no `sendNoneNearer`): one walks in at x 97,
    expect[2], [3] fail.
  - `step7-same-again-hangs-nothing`: on the old second visit no caller was left to call (the
    lookout drawn off his post, `left-the-signaler`; fighter 1 felled by a wave's own man,
    which the ruling leaves as it is: he is not in `sparedByOwn`). The flyer now walks east to
    1405, not 1455: waves at 2041 and 3006 (the wagon's row), one long jump over the step at
    3200, out at 3284. Control `hallRelativeOn` 0: expect[4] fails.
  - `camp-entries-east-break-through`: callers see 7 tiles (`npcSightRange` 112), facing only;
    the brawler now walks to 380 with no step back, is knocked about at ~column 32, fighter 1
    sees him and calls (1511-1690), and he walks two tiles east during the call (1600-1630,
    x 540, so 41 is within `sendNoneNearer` and skipped): row at x 97 and x 801, the fence
    broken by `w1:1` at 1764, his hit after. Control (no `breakThrough`): expect[4], [5] fail.
- Push 1 live at 7d7f15f; one full e2e on its tree: 184 of 184.
- **`clash-street` (order 3): the check's.** Measured with the fact alone (a scratch runner
  calling `clashFacts` against a local server): the brawl's knocks come at fixed times after
  the guard's blow clips the villain (the guard's ~2 s later, the villain's ~4 s and ~6.5 s),
  and the guard, answering the call, keeps coming at the hero, so walking off at a time set
  by the old 300 ms polling put those knocks 61-77 px from the hero, across the 64 px line.
  Under load (three CPU hogs beside it) 3 of 4 red; alone 3 of 3 green. Walking off on the
  frame the guard reached the hero left **no brawl at all** (0 knocks, 4 of 4): the hero must
  still be standing in the villain when the guard swings. Fix: stand in him until the page
  draws the villain knocked (the clip; up to 3 s), then walk off. Then: alone 4 of 4, under
  load 4 of 4 green; the guard's knock 107-111 px off, the villain's 109-114 px. Also: knocks
  count only drawn inside the view (what a player sees), each shot waits until both are drawn
  in frame and the fact says whether they were (both true in all 8). Control (`answers`
  emptied, scratch build): red, 0 guard knocks. Shots re-taken: guard and villain in frame at
  both sizes (my look, not a blind one: sideways the villain mid-swing at the guard, upright
  stun marks between them; the hero half behind the curtain stall, four tiles off).
  Weakest: knocks in all is sometimes exactly 4, the floor (1 guard + 3 villain).

## A page misses what happened (brief `handoff-prompts/page-misses-what-happened.md`)

Builder session `session_017WiGzJrwonyg1a3d9hvyg4`, 2026-11-24.

### Push 1: two snapshots in one frame

- **Cause, confirmed:** `src/net/client.ts` replaced `latest` per snapshot,
  and every watcher (GAME OVER, STAGE CLEARED, banners, poofs, sounds) reads
  `net.latest()` once a frame by identity, so the first of two snapshots
  landing inside one frame never reached any of them. The server sends each
  tick's events in exactly one snapshot (`stepAndSend` empties `gw.events`)
  and never resends one.
- **Fix:** a snapshot arriving while the last is unread adds its events after
  that one's, in a new object; `latest()` marks it read. A snapshot whose
  tick is not newer than the last is a resent copy and adds none; a
  `welcome` forgets the last tick (a restarted server counts from 0).
  `DRAFT:` unread events more than 60 server ticks behind the newest are
  let go (a hidden tab's frames stop). `docs/mechanisms/network.md`, "Two
  snapshots in one frame".
- **Reproduced deterministically:** fact `snaps-one-frame`
  (`scripts/e2e/snaps-one-frame.ts`). An init script wraps the page's
  socket `onmessage`; when armed it adds events to the next real snapshot,
  holds it, and hands it over just before the next snapshot in the same
  task (no frame between). The first carries `game-over-coming` and a
  `clean-getaway`. Then exactly once: the held copy handed over twice (a
  resent snapshot) is announced once; the socket cut, the page back by
  itself, a new pair is drawn once and nothing before it again.
  - Control, the pre-change `client.ts` rebuilt: **red 3 of 3** (cards 0,
    banners [], sounds []).
  - With the fix: **green 5 of 5** alone (card 1, banner once, sounds
    `game-over` and `clean-getaway` played; sound state `running` after a
    tap).
- **`hearts-game-over` alone, 20 times:** 20 of 20 green (with the rest of
  `scripts/e2e/defeat.ts`, all green in every run), on a local server.
  The red was 1 in 20 before, so 20 greens alone are weak evidence on
  their own; `snaps-one-frame` is the deterministic proof.
- **Full `npm run e2e`** (push 1 alone, in a worktree, while the 20 runs
  above ran beside it on the same 4 cores): 152 ok, 1 red, `start-tune`
  (the Tune button missing after New game), not on the brief's known
  list; alone on the same build 3 of 3 green. Read as load, not this push
  (nothing in it touches the start screen or the address).
- **How "exactly once" is known:** by the fact's resent and reconnect
  cases, and by reading the server: one snapshot per tick's events, none
  resent over a socket; a new socket gets only snapshots made after it.
- **Not verified:** a real iPhone. Whether watchers that rely on seeing
  one snapshot's events per object (none found: every one loops over
  `events`) mind a merged list.

### Push 2: a blow on your own hero shows on your own phone

- **Cause, confirmed in a running page:** on the struck page the impact push
  set `c.flying` on a hero already at rest (gone the next tick, before any
  frame drew it); the beat's closing push carries no `fly`, so the hop drew
  `jump`/`fall`; no impact was ever drawn on the own hero. Control below:
  never drawn hurt, never an impact.
- **Fix, no new field:** every `fx` message already carries the server's
  copy of the hero (`m.e`). `feel` (`src/net/client.ts`) copies only the
  beat's ticks (no speed: the server's closing push still brings it, so
  nothing hops twice), the flight when the closing push finds this page's
  already over, and a new `c.impact` restamped to this page's tick. A blow
  on a hero already flying takes the "met first" branch (Thrown friend);
  `feel` runs there too, or its impact was missed (seen 1 run in 5).
  `DRAFT:` every blow on a hero flashes (`sprites.ts`, `strong`;
  `docs/decisions-log.md`). `docs/mechanisms/network.md`, "A blow on your
  own hero".
- **Fact `struck-own`** (`scripts/e2e/struck-own.ts`): a phone page, 150 ms
  added each way, by touch into the cantina and a brawl; the regulars'
  blows. From the server's push for each blow (heard by the script before
  the delay), hurt and the impact drawn after about 155-170 ms each (limit:
  round trip plus a frame, about 320 ms). Since the met-first fix: 15 of
  16 alone (8 of 8, then on the rebased tree 1 of 2 and 5 of 5; the one
  red's line was not kept, so its cause is unknown; 4 of 5 before the
  fix), green in the full run; control (the
  pre-change `client.ts` and `sprites.ts`, rebuilt) red 3 of 3: never.
  One rare case seen once in 5 before the met-first fix and not since: a
  blow drawn `run/down/idle` with its impact; the fact now prints each
  undrawn blow's push (fly, beat, flying, held) if it comes back.
- **Full `npm run e2e`** (on 3314c47 plus this push): 167 ok, 1 red,
  `suplex-again` ("not reached": the king did not come up), not on the
  known list; alone 3 of 3 green on the same build.
- **Shots:** `docs/plan/step-5-shots/struck/hero-mid-hit-844x390.png` and
  `-390x664.png`, the hero under its marker with the burst on it. Weak: in
  a brawl's pile-up the hurt pose itself is hard to pick out; the burst
  carries it.
- **Changed for the player:** during a blow's beat and the knock the own
  hero cannot steer (the server already held it so). Not verified: a real
  iPhone; how it feels.

### Full runs by orchestrator `session_017WiGzJYBCYJ85Bj95B7ZLw`, 2026-11-25 (clean detached worktree, diffs not read)

| At | Build, check, gates | e2e | Red |
|---|---|---|---|
| 561c505 | green, 6 of 6 | 176 ok, 1 red | `row-both-sides` (fixed after, 371879d) |
| 8f5827d | green, 6 of 6 | 181 ok, 1 red | `suplex-again`: after Grab the hero holds `throne-crate-1`, not the king |
| cf10923 | green, 6 of 6 | 181 ok, 2 red | `beaten-gone` (313 attack taps in 150 s, nobody defeated), `clash-street` (the guard knocked with the hero 61 px off, wants 64) |
| cf10923, e2e alone again | | 183 ok, 0 red | none |
| 18bf07b (covers 7929998, the escalation's push 3) | green, 6 of 6 | 183 ok, 1 red | `clash-street` |
| 1fcb29c (covers 22c832b Grab takes a person, 7d7f15f the lookout ruling, 1fcb29c `clash-street`; orchestrator `session_017WiGzGgiMLCwNj9zptZqBz`, 2026-11-25 13:26-14:10 UTC, clean worktree) | green, 6 of 6 | 183 ok, 1 red | `beaten-gone` (303 attack taps in 150 s, nobody drawn going; the known intermittent, not touched by the fourth builder) |
| cf388da (covers 7417324, the recruit shown right; orchestrator `session_017WiGzGgiMLCwNj9zptZqBz`, 2026-11-25 15:18-16:00 UTC, clean worktree, nothing else running) | green, 6 of 6 | 187 ok, 0 red | none |
| 5f477bf (covers cfc1a0f, 0343553, 1d0bb05, 5f477bf: the alarm seeded at a level, the courtyard's trike row, a way out at 5 for every hero, the ending's shots; orchestrator `session_017WiGzGgiMLCwNj9zptZqBz`, 2026-12-01 20:30-21:40 UTC, clean worktree, nothing else running) | green, 6 of 6 | 189 ok, 0 red | none |
| ed8767d (covers 85fab9c the banner off the alarm's bars, 176f2e0 the page's own mark drawn last; orchestrator `session_017WiGzFK6Zg9aJY9eVefuFW`, 2026-12-02 00:03-00:58 UTC, clean worktree, nothing else running) | green, 6 of 6 | 188 ok, 3 red | `struck-own` (the known intermittent); `door-go-in` and `door-use` (the known pair, 1 of 8 quiet runs before: the hero drawn at x 376 in the 368-384 doorway, Use reads ""). The builder's own run at 176f2e0: 191 ok, 0 red. A blind look at `ending-*` at both sizes: the banner clear of the bars (about 15 px and 8 px under them), 1 of 5 bars read, the hero found by his mark; it covers the bird on the stage at 844x390 |
| b6916da (covers 150b488, 0511014, fdd337f, 0c0e315: the camp's freed recruit checked by touch, the hauler's way out at 3, the seated driver sparing his own trike; and 58f2084 the home screen icon; orchestrator `session_017WiGzFK6Zg9aJY9eVefuFW`, 2026-12-02 02:18-03:07 UTC, clean worktree, one builder's runs elsewhere) | green, 6 of 6 | 193 ok, 0 red | none |
| f33e3c1 (covers 0aceba0 the guard's trike rams, f2ccbda the hero seen at a shut cage, a3c5c00 the joins face in its banner; e8fc69d and f870496 the page's own mark lifted clear of a pile, 14a0e01 level 4 shot with its trike by a test-only start; orchestrator `session_017WiGzFK6Zg9aJY9eVefuFW`, 2026-12-02 06:06-06:58 UTC, clean worktree, one builder's runs elsewhere) | green, 6 of 6 | 207 ok, 0 red | none |
| 6a5202f (covers eff3299 the page's own hero drawn last, 4dce454 the captive steps aside and the freed recruit stands by the cage, 800649a the legend's picture, 168209c the unseen mark above the pin; and 6b0ef66 the courtyard-gate scenario; orchestrator `session_017WiGzFK6Zg9aJY9eVefuFW`, 2026-12-02 08:55-09:48 UTC, clean worktree, one builder's runs elsewhere) | green, 6 of 6 | 214 ok, 1 red | `hit-star`: the star on the crate first drawn 153 ms after the Hit press, limit 150 (a new red, by 3 ms; the builder's own run at 168209c: 215 ok, 0 red). Not re-run. Watch it: if it comes back, the page's own hero drawn last is the first suspect |
| 68ed204 (covers 6b6beac and 2b4cd0f, the cantina's three shortcut doors and their twins, and 68ed204 their shots; orchestrator `session_017WiGzFK6Zg9aJY9eVefuFW`, 2026-12-02 12:22-13:17 UTC, clean worktree, one builder's runs elsewhere) | green, 6 of 6 | 217 ok, 0 red | none (`hit-star` green again; the escalation's level-4 street facts, which the Step 6 builder saw red on and off, green in this run) |
| c0b39c5 (the king's court: the king a person, a champion, an advisor with pills and a gong; orchestrator `session_017WiGzEdFgh1Mmt9Mxxy4zx`, 2026-12-02 13:24-14:20 UTC, clean worktree, two builders' and the lead's runs elsewhere) | green, 6 of 6 | 217 ok, 0 red | none (the escalation's level-4 street facts green in this run; no fact of the court's own: the count is the same 217 as at 68ed204) |
| 1a2af99 (covers 5e8ef4e: the tavern's doors named from the first minute, plates above the inside doorways, a real guard's chase to a shortcut; orchestrator `session_017WiGzEdFgh1Mmt9Mxxy4zx`, 2026-12-02 14:57-15:50 UTC, clean worktree, two builders' runs elsewhere) | green, 6 of 6 | 217 ok, 0 red | none |
| 5556703 (the tavern's sign seated on the courtyard's arch; also covers a6485e1, the three-hour ending as first landed; orchestrator `session_017WiGzEdFgh1Mmt9Mxxy4zx`, 2026-12-02 16:25-17:25 UTC, clean worktree, two builders' runs elsewhere) | green, 6 of 6 | 216 ok, 1 red | `escalation-mine-clear-level4-844x390` (the page's own mark over a guard's picture on 3 of 19 reads): one of the level-4 street facts the Step 6 lead measured red 1 run in 3 before the court; not re-run alone |
| 164820f (covers b95605c, 2b93fb1, 75f3d88: twelve bad guys walk beats on the ridge, road, tower and pit; also 602eab7, the three-hour ending and its roll; orchestrator `session_017WiGzEdFgh1Mmt9Mxxy4zx`, 2026-12-02 18:00-18:55 UTC, clean worktree, two builders' runs elsewhere) | green, 6 of 6 | 215 ok, 2 red | `quarry-depot-in` (the phone did not climb the tower; green in the three runs above, so the tower's beats are suspected: brief `tower-climb-red.md`); `escalation-mine-clear-level4-390x664` (the older level-4 street intermittent) |
| cd7b3d9 (the quarry e2e climbs again when struck off the tower; also covers 98d98ea the street's fight shots, 602eab7 the credits roll, 4ae90f1 the court on a phone; orchestrator `session_017WiGzEdFgh1Mmt9Mxxy4zx`, 2026-12-02 21:53-22:48 UTC, clean worktree, nothing else running) | green, 6 of 6 (check 552 ok) | 219 ok, 0 red | none (`quarry-depot-in` green; the level-4 street facts green in this run) |
| c0eb3bf (covers 826f0d4, two bandits walking a beat on the forest road, and `step4-clash-forest-road`; orchestrator `session_017WiGzEdFgh1Mmt9Mxxy4zx`, 2026-12-03 01:23-02:14 UTC, clean worktree, nothing else running) | green, 6 of 6 (check 555 ok) | 218 ok, 1 red | `suplex-again` ("a second suplex, upright: not reached... not drawn on the hero's floor"): the old intermittent, last red before 22c832b; seen once, not re-run alone |
| 9bc167a (covers 45aaeaa: a guard follows a page's hero through a door, the hand-over; orchestrator `session_017WiGzEdFgh1Mmt9Mxxy4zx`, 2026-12-03 05:06-06:00 UTC, clean worktree, nothing else running) | green, 6 of 6 (check 556 ok, `step4-follow-on-a-page` among them) | 219 ok, 0 red | none (`suplex-again` green again) |

So `beaten-gone`, `clash-street` and `suplex-again` are each red about one full run in three or four and green on a repeat at the same commit: intermittent, causes not found (`suplex-again`'s names what was held). Not re-run: 7929998 (the escalation's push 3).

