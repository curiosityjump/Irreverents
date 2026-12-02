# Decisions made without stopping to ask

**Standing.** Run per `docs/sop.md` phase 4. The one list of decisions any
session made on the owner's behalf instead of stopping to ask them.

## Why this file exists

**Owner, 2026-11-23 ~04:11 UTC, to the orchestrator, first-hand:**
> I don't want anything being bottlenecked by permissions issues or design decisions from me. I'm about to go to bed. Use your own judgment and document the decisions and reasoning whenever you are tempted to stop to ask me. If you need permission for anything, ask now.

So nothing waits for the owner. The price of that is that they must be
able to see, in one place and in plain words, what was decided for them
and why, and undo any of it with a word. This file is that place. Vision
Partner tells the owner how many entries are new and reads them any they
want; "no" to an entry is an answer like any other, and reopens it.

## When to write an entry

Whenever you were tempted to stop and ask the owner, and decided instead:
a design choice the vision and the library leave open, which of two
readings of their words to build, a placeholder that will be seen, a
permission you assumed. **Not** for mechanics that were always yours (how
a function is written), and not instead of the governing document: the
decision is still recorded where it governs (a step file, a mechanism
doc, a `DRAFT:` at the site); the entry here is the short, owner-readable
pointer to it.

Before deciding, look for their answer: `docs/vision.md`, the design
library (labels are literal; D-096 says to use proposals by default),
`docs/deliberate-designs.md`, this file. A decision already made here is
followed, not re-made.

**What a decision may not do:** remove or "fix" something that might be
deliberate (leave it, and log the doubt as an entry); destroy anything
that cannot be brought back (data, history, another project's sessions);
spend the owner's money outside this project's own running.

## Format

One entry per decision, appended, newest last. In the owner's terms: what
they would see or feel, not file names.

```markdown

*(Entries before "2026-11-24 · The forest uses stand-in pictures: the quarry's grassy ground and a still forest view behind" were moved, whole and unchanged, to `docs/decisions-log-archive.md` on 2026-12-02 to keep this file under 150 KB. They still stand.)*

### 2026-11-24 · The forest uses stand-in pictures: the quarry's grassy ground and a still forest view behind
- **Decided by:** Step 15 builder, `session_017WiGzJeF58oqWdt3WEH722`
- **Instead of asking:** "Which pictures should the forest use before forest tiles exist?"
- **Why this way:** the brief allowed no new art tonight. The ground first borrowed the quarry's grass-capped earth; since push 2b it is cut from your TRN-01 grass and dirt, and the ledges you jump up are TRN-10's red mushroom caps. Behind it is the start view of your forest-and-waterfall panorama (BKG-01), held still on the screen and never repeated sideways (its edges don't join), with the courtyard's tree crowns along the top and its bushes along the bottom.
- **To change it:** one line in `content/atlases/forest-*.json` (the tile sheet) and `content/backdrops/forest-*.json` (the back). The full 1024-wide panorama has been asked for.
- **Where:** those files. `DRAFT:`

### 2026-11-24 · Step 15: the second place is a forest, walked to from the courtyard, played as a second stage
- **Decided by:** Step 15's lead, `session_017WiGzHD8gtSGTegd3n8W4G`
- **Instead of asking:** "Which place should the second level be, and how do you get there?"
- **Why this way:** the owner has not named a place (`docs/plan-archive.md`, Step 16: "Which level the owner wants is still undecided"); every candidate in the library is a proposal (docs 15, 25, 28). The forest is doc 04's own illustration of coming back later and golden scenario G-03's setup, and it is the one place with owner-supplied art that is not already used: the BKG-01 `forest_waterfall` panorama ("Claude can use immediately") and P10's grass/dirt and mushroom-hollow terrain rows, tagged forest. Grassy ruins, the other good fit, already dresses the courtyard, the camp and the quarry, so a forest gives a second look (gap 7). You walk there through a door in the courtyard (D-003: "not a static selector hub"), and it is a stage like the quarry (the owner's "stage cleared, with a star rating"), so a game over there sends you to its entrance, as in the quarry. Its name, "Bramble Forest", is shown data only, borrowed from doc 15's Bramblewake Woods; no id uses it.
- **To change it:** the place is the `forest-*` rooms and `content/{levels,stages,defeat,completion}/bramble-forest.json` / `forest.json`; the door is three tiles of `content/rooms/courtyard.json`. A different place is new rooms, not a rewrite of the engine. Undo: revert Step 15's commits.
- **Where:** `docs/plan/step-15.md`, "Measure"; `handoff-prompts/step-15-forest.md`. `DRAFT:`
### 2026-11-24 · The camp's door is kept clear: near the doorway, a hero gets every new row from the camp's side, never between them and the way out
- **Decided by:** camp-entries builder (`handoff-prompts/camp-entries.md`), `session_017WiGzGkuNQcsBDa2oWh23s`
- **Instead of asking:** "Your rows come in from both sides of you. When you stand near the Bandit Camp's only doorway, should the half that comes from the doorway's side still walk in there, between you and the way out, or wait, or come from the other side?"
- **Why this way:** "There is always a way out" (yours, in `CLAUDE.md`), against your "come in from the sides". Measured in the sim (five heroes, columns 8-20, every row, running for the door): with the old rule 6 runs in 100 never got out, every one with a heavy or the brute walking in on the step beside the door. With this rule, 2 in 100, both starting 13 or more tiles from the door. They come from the other side rather than waiting, so the row is just as strong and nothing is held back. More than 12 tiles from the door, rows still come from both sides as before.
- **To change it:** `doorClear` in `content/outposts/outpost.json` (left out, it is the old rule); how far counts as near is the outpost's `entryAway` (12 tiles, about half a phone screen). To have that half wait instead is a small change in `doorSafe` in `src/sim/systems/outpost-wave.ts`.
- **Where:** `docs/mechanisms/outposts.md`, "From the sides"; `docs/plan/step-4.md`, "Camp entries".
### 2026-11-24 · The phone's screen furniture, second pass: hearts under their own face, an alarm meter, bigger buttons sideways, the game's lettering on the hint and Use's word
- **Decided by:** the second phone-HUD builder, brief `handoff-prompts/phone-hud-legibility.md` ("Landed so far" list), `session_017WiGzJNmuKNGA2yndGCP34`
- **Instead of asking:** "How should what is still unclear on the phone's screen look after the second look?"
- **Why this way:** the owner's "iPhone first" (D-093: legible pixels) and "Can we get better player buttons?". All stand-ins to judge by playing: (1) a friend's hearts wrap three to a line under that friend's face, with a faint divider between friends, so a 5-heart friend's row no longer runs under the next face; (2) the town's alarm level is a rising meter of three bars, amber to red, instead of round red "!" marks that read as balloons or hearts; (3) a lost heart's pop grows to half again its size, not four times, and stays on the plate (GAME OVER comes with the last heart, and the pop covered the portrait); (4) sideways the action pictures are 40 px instead of 32 on their 52 px targets, the stick's arrows stay as they were, which keeps the controls under the 3% of the view they may paint; (5) the "Plays either way up" line and Use's word (Take, Get in, Go in) are in the game's pixel lettering, Go in with a small pixel door; (6) the hint rests under STAGE CLEARED, the throne room's caption rests under it too, a captive's "Psst!" from off screen waits while a place's name is showing, the title's picture upright is a little narrower so New game clears it, the ground under the choices is the game's dotted night, and the sound button sits above the title and the menu (it sat under their shade and could not be tapped there). Nothing that does something was removed.
- **To change it:** each place carries a `DRAFT:` naming this brief's second pass: `src/client/draw/hud.ts` (`FRIEND_LINE`, `FRIEND_GAP`), `src/client/draw/hearts.ts` (the pop), `src/client/draw/alert.ts` (`PIP_LOOKS`: true puts the round pips back), `src/client/shell.ts` (`OVER_AIM`, `OVER_PAD_AIM`), `src/client/pixel-words.ts`, `src/client/render.ts` (the audience caption), `src/client/draw/recruits.ts` (the edge call), `src/client/start.ts`, `src/client/audio/index.ts` (`z-index`). Revert the commit to undo all of it.
- **Where:** `docs/plan/step-8.md`, "Phone HUD".
### 2026-11-24 · The forest's thing nobody can reach yet: a boulder only a stolen boost can lift
- **Decided by:** Step 15 builder, `session_017WiGzJeF58oqWdt3WEH722`
- **Instead of asking:** "What in the forest should stay out of reach until you come back with something new?"
- **Why this way:** the lead's default from the brief, and your library's "certain characters arrive well after a player has passed features where they'd have helped" (doc 04). A stone slab in the trail's floor opens only while something heavy sits on the plate six tiles before it. Beside the plate lies a boulder too heavy for any hero, and no hero with the heaviest crate is heavy enough. Knock the boost out of the villain in the street, carry it the whole way (a held power does not fade; that was checked), lift the boulder, set it on the plate and drop into the hollow. Three friends standing on the plate together with the crate would also do it, which is the game working. The boulder is a plain grey block until it has a picture.
- **To change it:** the plate's `needs` (260) in `content/rooms/forest-trail.json`, the boulder's `weight` (300) in `content/tuning.json`, or swap the boulder for something a future hero or power moves.
- **Where:** `docs/plan/step-15.md`, "Builder notes"; `content/placements/forest-trail.json`. `DRAFT:`

### 2026-11-24 · The road and the ridge have callers, each with a way over him; the depot's waves grow; the tower gets a heavy and a fighter
- **Decided by:** Step 22 builder (the sixth), push 5 part 2, `session_017WiGzFCTDPbq1AGbnZ5Gqx`, on the lead's rulings of 09:35 UTC
- **Instead of asking:** where do the quarry's extra bad guys and its second caller go, without breaking "every hero can sneak through with no alarm"?
- **Why this way:** the step asks for more bad guys, a second caller, and a first screen that shows a bad guy and a signal post. The road now opens on a lookout with his horn on the first ledge: you see him from the doorway, he can't see you there, and if he sees you the road fills up. The ridge has one too, whose waves come from the tower side. Nobody can sneak past a lookout who turns, on his own level, so each gets a way over him: on the road, a high walk you climb while he looks away; on the ridge, a step and a walk up under the ceiling that lead along the shelf and through the tower's top opening. The tower climb now has a heavy halfway up and a fighter lower down. The depot keeps its four and calls harder instead: a brute walks in with the second wave. The pit's brute was tried and left out: he caught the grappler's fight with the pit's heavy (`step16-mood-heavy-hit`), as the lead said to do if he broke it. The three small heroes' sneaking runs now take the quiet way and clear unseen; the grappler and the brawler sneak the main way, up the depot's ledge over its lookout. The good star time moves from 60 s to 56 s, re-measured the same way as before (between a good scripted clear and the slowest). **A doubt for the owner by playing:** the quiet way's pass over the road's heavy, for the infiltrator, is a window of a few ticks: he sees the scaffold at exactly the edge of his sight band.
- **To change it:** `content/placements/quarry-{road,ridge,tower}.json` (the new ids: `road-lookout`, `road-horn-post`, `ridge-lookout`, `ridge-horn-post`, `tower-heavy`, `tower-fighter-3`), `content/outposts/quarry-{road,ridge}.json` (delete a file to take a caller's horn away), the second row in `content/outposts/quarry-depot.json`, the one-way tiles in `content/rooms/quarry-road.json` (rows 11, 13) and `quarry-ridge.json` (rows 3, 5), and `stars.good` in `content/stages/iron-quarry.json`. Re-record the ten `step22-each-hero-*` and `step22-unseen-clear` with the commands in their `//`.
- **Where:** `docs/plan/step-22.md`, "Builder notes", push 5 part 2; `docs/mechanisms/outposts.md` (the quarry's rooms); `docs/mechanisms/stages.md`, "Checking it".



### 2026-11-24 · Sideways, the camera looks up at what is aimed at you, and up when you climb or hold the stick up
- **Decided by:** Step 5 camera builder (brief camera-looks-at-what-matters), `session_017WiGzGHrgYYzH2iGQXcGaG`
- **Instead of asking:** "When a thrower above you winds up, or you are climbing in a tall room, how should a sideways phone's picture move to show it?"
- **Why this way:** the brief decided that a warning aimed at a hero is in the picture sideways; your rules are iPhone first (D-093) and readable enemies. On a sideways iPhone in the Hall gallery the picture kept the floor, so the thrower on the balcony, his raised shot and most of his arc were off the top: you saw only where it would land. Now, while he aims (and for 2.5 s after, so it does not bob between his throws), the picture eases up until he and the top of his arc are in it; your hero's feet may then sit at the very bottom of the picture, but only where no touch button is beside them. Where the party plate would cover him (top-left), the picture also slides a little sideways as far as the room's edge allows. Climbing (rising) or holding the stick up while standing (after a quarter second, so a tap up at a door does not move it) leans the picture up so your hero stands just above the buttons and the rest is what is above: from the depot's yard the roof route and its chimney come into view. It eases over about a third of a second, never jumps, and stays on whole pixels. Upright, nothing changes (the picture is tall enough).
- **To change it:** the numbers in `content/camera.json` (how far above him, how long it holds, how fast it eases, how long the stick is held); the rule itself is `src/client/camera.ts`. Turning it off is deleting the one `lean` call in `src/client/render.ts`.
- **Where:** `docs/mechanisms/rendering-world.md`, "The camera leans up"; `docs/plan/step-5.md`, "Camera".

### 2026-11-24 · The forest's guarded spot: a lookout with a horn at the trail's far end, a thrower on the root mound, a spear by the way in
- **Decided by:** Step 15's second builder (brief `handoff-prompts/step-15-forest.md`, push 3), `session_017WiGzG4nNVPXPAo2ztGmx3`
- **Instead of asking:** "Where in the forest should getting caught happen, and what comes when it does?"
- **Why this way:** your standard for it working is "a botched stealth attempt that becomes an even better fight or escape", and "Alarms should spawn more enemies of increasing strength that come in from the sides". The guarded spot is the last stretch of the upper trail, right before the shaft down to the deep pocket, so every run meets it. A lookout looks west for 4 s, then east for 3 s, with its horn behind it: slip past while it looks away, fly over it (the flyer), or get seen. Seen, the first fighter comes from the east, between you and the way on; the next call brings two, one from each side; then a fighter and a heavy, for ever. Break the horn (punch the lookout into it) and no more come. The thrower stands on the root mound, the one high spot every hero but the small one climbs over, and lobs at you as you climb. A spear lies on the trail's floor by the way in from the road.
- **To change it:** the lookout, horn and thrower are three lines in `content/placements/forest-trail.json`; the waves, the sides they come from and how many at once are `content/outposts/forest-trail.json`; the spear is one `sources` entry in `content/weapons/spear.json`.
- **Where:** `docs/plan/step-15.md`, "Builder notes"; `scenarios/step15-caught-fight.json`, `step15-caught-both-sides.json`. `DRAFT:`

### 2026-11-24 · The forest's star times: three stars under 40 s, two under 52 s
- **Decided by:** Step 15's second builder (push 3), `session_017WiGzG4nNVPXPAo2ztGmx3`
- **Instead of asking:** "How fast should a forest run be for two or three stars?"
- **Why this way:** set the way the quarry's were, from scripted clears with every bad guy placed: the best run 29.5 s (the small hero, fighting through, one alarm), a good one 47.0 s (the strong hero, fighting, no alarm), a slow one 56.1 s (the strong hero, only walking, one alarm). Three stars is at or under 40 s (between the best and the good run), or no alarm, or not seen; two is at or under 52 s or not having started over. A person on a phone is slower than a script: tune by playing.
- **To change it:** `stars` in `content/stages/bramble-forest.json`.
- **Where:** `scenarios/step15-cleared.json`, `step15-clear-best.json`, `step15-clear-slow.json`. `DRAFT:`

### 2026-11-24 · The scaffold has a top plank over the road heavy, so slipping past him is a moment you can hit, not a single frame
- **Decided by:** Step 22 builder (the seventh), `session_017WiGzJudo6Zjh95Uh99rkH`, on the lead's ruling to raise the scaffold
- **Instead of asking:** how wide should the gap be for a small hero to slip over the road's heavy unseen?
- **Why this way:** the lead's review: "A person on a phone won't hit that", a window of a few frames. The lead ruled the scaffold's walk up a row. Raised all along, the walk would run under the flyer's secret ledge with too little headroom for any hero but the infiltrator, and the others would only get by on the secret ledge. So the walk stays, and a short plank one row higher sits east of the ledge, over the heavy. The hero waits at the toll end of the walk, goes the moment he turns to look up the road, and steps up onto the plank: about 1.4 s to do it in. Up there no hero is in his sight.
- **To change it:** row 7 of `content/rooms/quarry-road.json` (columns 56-62); then re-record `step22-unseen-clear` with `scripts/stage-quiet.ts`.
- **Where:** `docs/plan/step-22.md`, "Builder notes", the seventh builder; `docs/mechanisms/stages.md`, "Checking it".

### 2026-11-24 · The phone's screen furniture, third pass: a door that cannot be read as a letter, a full title upright, dimmed buttons that stay visible
- **Decided by:** builder, Step 8 (brief `handoff-prompts/phone-hud-legibility.md`, third pass), `session_017WiGzEcwbDzMUBQQyjcRgE`
- **Instead of asking:** "What should the doorway mark, the upright title and a dimmed button look like?"
- **Why this way:** "iPhone first" (D-093: legible pixels); the third look found "nGO IN", a bare bottom third on the upright title, and a dimmed Switch lost against a red roof. Each choice adds and keeps the earlier rule (Switch still dims, never hides; the code field still in the upper half).
- **What changed:** Go in's mark is a solid amber door; a friend's hearts stay on one line up to five; an out hero's face goes grey but stays readable (GAME OVER); the level's sign sits beside the plate on the top row where it fits; dimmed buttons go grey and darker on a dark disc instead of see-through; the alarm meter's unlit bars have a pale rim; the upright title shows the wordmark at the top, the choices on the night ground and the picture's scene filling the foot; the sound button has a rim; sideways the Use word's pill keeps 2 px above the safe area's bottom edge.
- **To change it:** each is one constant or rule: `DOOR` in `src/client/pixel-words.ts`, `FRIEND_LINE` in `draw/hud.ts`, `RIGHT_KEEP` in `draw/banner.ts`, the `.idle` rules in `src/client/index.html`, `SOCKET_RIM` in `draw/alert.ts`, the upright branch of `titlePicture` in `src/client/start.ts`. All `DRAFT:`.
- **Where:** `docs/plan/step-8.md`, "Phone HUD", "Third pass"; shots in `docs/plan/step-8-shots/hud/after3/`.

### 2026-11-24 · The forest's own ground: dark loam under the grass, dark earth behind its hollows, one forest picture behind it all
- **Decided by:** Step 15's third builder (brief `handoff-prompts/step-15-forest.md`, push 4a)
- **Instead of asking:** "What should the forest's earth look like, and what shows through its hollows and tunnels?"
- **Why this way:** the orchestrator's look at the first shots found the forest wearing the quarry's orange cobble, a hard seam in the picture behind it, and the sky showing through every tunnel. Nothing new was drawn: the same approved P10 cobbles are taken two tones darker toward a damp loam with a fleck of moss, so the two places stop looking alike; every pocket underground gets that loam darker still behind it, so a hollow reads as a hollow; and the picture behind is the forest preview's first view beside its own mirror, so there is no seam where its second view used to start (a sideways phone sees mostly the first view anyway).
- **To change it:** the colours are `LOAM`, `MOSS` and `CAVE` in `tools/art/tiles/forest.py` (re-run it; dropping `forest_earth()` brings back the orange); the hollows are the rectangles in `tools/art/tiles/forest_decor.py` (or delete `content/decor/forest-trail.json`); the picture is the first layer's `image` in `content/backdrops/forest-{road,trail}.json` (`backdrops/forest-waterfall.png` is the old one, kept).
- **Where:** `tools/art/tiles/README.md`, "Step 15 forest sheet"; shots in `docs/plan/step-15-shots/`. `DRAFT:`

### 2026-11-24 · Step 24: the thrower wears the bandits' red, and his throw flies spinning, red-hot, with a trail
- **Decided by:** Step 24 slice 1b builder (`handoff-prompts/ranged-enemy-2.md`), `session_017WiGzJR2qgU7SXbKtxZpYP`
- **Instead of asking:** "What tells a player the thrower is a bad guy, and how does his throw look different from the same thing lying on the floor?"
- **Why this way:** your "readable enemies" (`docs/vision.md:74`). Nothing in the code marks a bad guy: the camp's people are told from townsfolk by their pictures alone, and what they share is the bandits' red (the fighter's red hood, the lookout's red scarf). So the thrower's stand-in (the toll keeper's purple-hooded sheet) has its purple swapped for exactly the fighter's red: no new drawing. A boomerang lying still is drawn as it was; one in the air now spins three turns a second, is painted red-hot and leaves four fading copies behind it, so a throw coming at you cannot be taken for loot. A real thrower sheet is asked for (Vision Partner, asset desk).
- **To change it:** the colour swap is `tools/art/cast/ranged-fighter-recolor.py` (or point `content/sprites/ranged-fighter.json` at any other sheet); the flight look is the `flight` line in `content/weapons/thrown-shot.json` (spin, trail, tint; remove it to draw it as it lies), and any thrown weapon (the bomb, the spear) can say the same.
- **Where:** `docs/mechanisms/weapons.md`, "What a player sees"; `docs/plan/step-24.md`, "Builder notes"; shots in `docs/plan/step-24-shots/1b/`. `DRAFT:`

### 2026-11-24 · Step 15: the forest's quiet way is a high line of boughs over the guards, the small hero's way
- **Decided by:** Step 15's lead, `session_017WiGzHD8gtSGTegd3n8W4G`
- **Instead of asking:** "How do you get through the forest without being seen, when every guard on the trail faces the way you came?"
- **Why this way:** the owner's standard for the game includes "the satisfaction of a zero-alarm infiltration", and today no route through the forest is unseen: every guard on the upper trail faces west for good and the only way to the end runs east past them (the third builder's measure, `docs/plan/step-15.md`). Of the three ways measured, a line of one-way boughs at row 5 from the root tunnel's hatch to the shaft (with a root stump at column 39 hiding the climb) adds one route and changes no guard; passing under the canopy's slab there leaves room only for the infiltrator, so the quiet way is the small one's, as the crawl and the quarry's quiet way are. Turning guards (option b) would change how the fight half reads; giving up on stealth here (option c) leaves the forest without the owner's second loop.
- **To change it:** the bough tiles and the stump in `content/rooms/forest-trail.json`; the recorded crossings, `step15-cleared` and the star times move with it. Undo: revert the push.
- **Where:** `docs/plan/step-15.md`, "Handoff (third builder …)"; `handoff-prompts/step-15-forest.md`. `DRAFT:`

### 2026-11-24 · The camp's rows break through: alarm bandits also walk in on the camp's east side, never right beside you, and smash the fence and the stalls to get at you
- **Decided by:** camp-entries builder (`handoff-prompts/camp-entries.md`, the orchestrator's ruling of 08:45 UTC), `session_017WiGzJpgPTTMymzeBeX6qW`
- **Instead of asking:** "The Bandit Camp's east half is cut into pockets by a fence, two market stalls and a barricade the camp's bandits cannot climb. When the horn brings a row and you are over there, where should they walk in, and what happens when a stall is between you and them?"
- **Why this way:** yours, 2026-11-24: "Alarms should spawn more enemies of increasing strength that come in from the sides"; the orchestrator's ruling: a row must not appear in plain view a few tiles from a hero, and a bandit blocked by a breakable piece breaks it (impact over numbers: the piece's own break, no health bar). Three new places a row walks in at, one per pocket (columns 50, 62, 74). No row walks in within 8 tiles of any hero (about a third of a phone screen; 9 or more also moved the rows near the doorway, which other scenes are timed on). A bandit stopped by the fence or a stall winds up for half a second and smashes it; the barricade before the cache is too strong and stays cover (the wagon's job). Measured in the sim: a hero standing anywhere from column 44 to 74 is reached in 3 to 11 seconds; before, rows never got east of column 47.
- **To change it:** `entries`, `sendNoneNearer` (8) and `breakThrough` (`time` 0.5 s, `upTo` 200 px/s: which pieces break) in `content/outposts/outpost.json`; left out, each is the old behaviour. A hero in the cache behind the barricade gets rows from the west only: an entry on the cache's step would walk in right beside them.
- **Where:** `docs/mechanisms/outposts.md`, "From the sides"; `src/sim/systems/outpost-break-through.ts`, `outpost-wave.ts` (`clearOfHeroes`); `docs/plan/step-4.md`, "Camp entries".

### 2026-11-24 · Step 24: a thrower guards the stone plate under the castle
- **Decided by:** Step 24 slice 2 builder (`handoff-prompts/ranged-enemy-2.md`), `session_017WiGzJR2qgU7SXbKtxZpYP`
- **Instead of asking:** "Where in the undercroft should the thrower stand, and which way should he look?"
- **Why this way:** the step's plan, "a thrower above the stone plate makes the weight puzzle a fight", and your "Varied enemies to fight and sneak past, scattered through every level". He stands on the middle step of the stair beside the plate, looking west over it. Coming down from the street you arrive behind him; whoever stands on the plate is under his arc, not in it; his lobs come down by the grate, so dropping into the pocket is done under fire. The steps lead up to him, so anyone can climb and knock him off. Measured: one player alone (with the heavy crate thrown down onto the plate) still gets in, struck at the grate and dropping in all the same, and no earlier check changed.
- **To change it:** one line in `content/placements/undercroft.json` (his tile and `face`); remove it to take him out.
- **Where:** `docs/plan/step-24.md`, "Builder notes"; `scenarios/step24-undercroft-under-fire.json`. `DRAFT:`

### 2026-11-24 · Step 4: the armoured guard: the street's last row brings a slower, much tougher guard
- **Decided by:** town tiers builder (fifth), `session_017WiGzFsP2hhQR5q7wSEpiB`, applying the third builder's built patch
- **Instead of asking:** "When the whole watch turns out in the castle street, should anyone in it be different from the guards you have already fought?"
- **Why this way:** the library's "each response wave should add a new toy" (doc 07) and your "more enemies of increasing strength". The top row's middle guard is now in armour: he walks slower than a guard (no hero is slower than him), a punch moves him about half as far, he takes nearly twice the beating (the grappler drops him in about 6 punches, the skirmisher in 13), and his swing is slower but harder. So at the top of the alarm, running is the better answer than fighting him. He looks like a plain guard for now: his own picture is waiting on the cast's artwork.
- **To change it:** the `armoured-guard` numbers in the tuning file; which row he is in, in the castle street's dispatch file; his picture, by replacing his sprite file once his sheet is cut.
- **Where:** `docs/mechanisms/npc-response.md`, "The castle street's table"; `content/characters/armoured-guard.json`. `DRAFT:`

### 2026-11-24 · Step 22 closes: the stage's phone checks run in the full e2e, not against the live address
- **Decided by:** Step 22's lead, `session_017WiGzF7NsB3KTwXkWUXE63`
- **Instead of asking:** "Is the stage done if its phone checks pass locally on the commit that's live, but not against the live address itself?"
- **Why this way:** every stage phone check (beaten at the entrance, a walked clear, STAGE CLEARED at three phone sizes, Continue, two friends) passes in the full `npm run e2e` on the same commit the live address runs (`check:deployed` ok), and `check:live` passes. Adding a stage check to `check:live` would put a private game over into the live server's runs for one fact; not worth holding the step open.
- **To change it:** add a call to `scripts/e2e/stage.ts`'s `walkedClear` in the live check (`scripts/check-live.ts`), in a private world.
- **Where:** `docs/plan-archive.md`, "Step 22", the last lead review. `DRAFT:`

### 2026-11-24 · Step 25: the suplex is Use while carrying a body, and every hero has one
- **Decided by:** orchestrator, `session_017WiGzHY5UZsWTLCH8cLm8M` (drafted by its agent from the code)
- **Instead of asking:** "You named suplexes first when you described spectacular impact, and the game has none. How should one be done on a phone, and by whom?"
- **Why this way:** D-020 ("Spectacular IMPACT is a top priority: suplexes, launches, ...") is confirmed; the library's suplex details are proposals. While you carry a body (anyone who can be knocked out, never a crate) the Use button reads SUPLEX: up, over, slammed head-first behind you, and whatever is near the landing is knocked away. Use, because every stick-plus-Hit while carrying is already a throw and Grab already sets the body down, so nothing a player has now is taken away. All five heroes can; the grappler and brawler slam hard enough to finish a bad guy at once, the three light heroes floor him without finishing him. A carried friend can still jump free mid-heave.
- **To change it:** the `suplex` numbers in the tuning file; who has it, by the `suplex` entry in each hero's verb list (three edits to take it from the light heroes); the button, by the Use entry's order or by moving it to another input.
- **Where:** `docs/plan/step-25.md`, "`DRAFT:` choices"; `handoff-prompts/suplex.md`. `DRAFT:`
- **The builder's choices (push 1, 2026-11-24, session_017WiGzHY5UZsWTLCH8cLm8M's builder):**
  - *Numbers:* as the step file's table, except the light heroes' `suplexWear` is 100, not 40: at 40 the infiltrator's suplex did not floor the camp fighter (toughness 100) at all, and the step file's goal is that a light hero "floors a bad guy without finishing him". To undo: 40 in three tuning sets.
  - *Behind, against a wall:* the body lands just behind the carrier, feet on the carrier's floor; if a wall is there, half under the carrier, then at the carrier's own feet (the first spot clear of solid tiles). "Behind" is the way the carrier faced at the press.
  - *Moving during the heave:* the carrier can still walk and turn. A phone predicts its own hero's motion and never knows its hero carries, so freezing him in the simulation would make the hero rubber-band on the presser's phone. To change: zero the carrier's speed in the verb while `c.suplex.target` is set (and accept the snap on the phone, or teach the page).
  - *A splash can finish a bad guy:* the splash's impact is judged by the same slam rule as any other (a guard knocked away by the grappler's splash goes at 400, `beatenSlam`). No special case. To undo: a splash strength under 400 times the lightest bad guy's weight, or a `other` test in beaten-mark.
  - *One press, one answer:* a small system (`suplex-press`, order 58) asks the Use arbiter before the systems that spend a Use press (npc-interact 60 and on); asked from the verb (100), one press beside the shop's goods both took the goods and suplexed. `INTENT:`.

### 2026-11-24 · Step 15: the quiet way's boughs run under a long limb that roofs the trail, and the climb onto them is beside the mound
- **Decided by:** Step 15's fourth builder (brief `handoff-prompts/step-15-forest.md`, push 5), `session_017WiGzHUtUjXLziDxPA9ST8`
- **Instead of asking:** "The lead's line of boughs at row 5 also lets a hero jump from it onto the canopy, and lets anyone who hops the stump reach it. Keep the canopy the flyer's, or let the quiet way lead there too?"
- **Why this way:** measured, a hero's jump rises about 55 px (3.4 tiles), so from a bough at row 5 the canopy's top, two tiles up, is an easy hop, and so is the bough from the stump's top: the grappler would walk onto the flyer's secret, and "secrets that each need a different hero" would break. The smallest change that keeps both: the canopy's slab becomes the middle of one long limb (row 3, columns 32-98) one tile over the boughs, so only a body at most a tile tall stands on them (the infiltrator), nobody can jump from them, and the only way onto the canopy is the open sky over the root mound and a flight along the limb's top (the flyer). The 2-tile stump at column 39 is kept, but it only hides the floor: a hero climbing beside it is seen by the second fighter mid-jump (measured), and a 3-tile stump under the limb shuts the grappler out of the trail (the way-out check refuses it). So the infiltrator walks west from the hatch behind the stump and climbs at column 33, past the light fighters' 112 px of sight, by a perch beside the mound. The quiet clear takes 32.0 s; the re-recorded slow clear now takes 49.2 s, so the good star time moves from 52 s to 48 s (between the good run, 46.9 s, and the slow one, as before).
- **To change it:** the limb (row 3), its west end (row 4, column 32), the boughs (row 5), the perch (row 7, column 33) and the stump (rows 7-8, column 39) in `content/rooms/forest-trail.json`; re-record with `tools/scenario-bots/mk_cross.py`, `mk_insides.py 'step15-canopy'`, `mk_clears.py`, and `scripts/stage-quiet-forest.ts scripts/stage-routes/forest-quiet-infiltrator.json`; the star times in `content/stages/bramble-forest.json`. Undo: revert the push.
- **Where:** `docs/plan/step-15.md`, "Builder notes", push 5; `scenarios/step15-unseen-clear.json`. `DRAFT:`

### 2026-11-24 · The owner's new biome backgrounds go behind the places they fit: the market behind the street, ruins behind the courtyard, the moonlit dungeon under the castle, forest ruins behind the camp, the waterfall forest behind the forest, the evening quarry behind the quarry
- **Decided by:** biome-backgrounds builder (Step 8 look), `session_017WiGzGQptGtgXJLtKXBbKC`
- **Instead of asking:** "Which of the fourteen panoramas goes behind which place, and what happens where one fits nowhere yet?"
- **Why this way:** the owner: "Some new biome backgrounds getting added to the drive. You can make use of those"; new art is for immediate use (D-096). Each place got the panorama whose own subject it is: castle-street the newer market town (BKG-02), the courtyard the sunlit ruins with a castle on the hill (BKG-01), the undercroft the moonlit arcade with barred cells and chains (BKG-01), the Bandit Camp the forest ruins (BKG-02), the forest the whole waterfall forest it already showed a slice of (BKG-01), the Iron Quarry's open-sky rooms the evening quarry (BKG-01). Rooms with their own walls (throne room, gallery, cantina, the quarry's cave, pit and tower) keep them: a sky behind them would put them outdoors. Ice caverns, sky islands, the volcanic forges and the moonlit stronghold wait for a place that is theirs, not forced in. Each scrolls slowly behind the room and never repeats (the packs' own rule); above it, in a tall upright view, is its sky colour. The quarry's is softened a third of the way toward its sky, because its painted scaffolds are the same wood as the thin planks of the quiet way and must not be mistaken for them.
- **To change it:** swapping a background is one line, the first layer's `image` in `content/backdrops/<room>.json` (all 14 are cut in `assets/backdrops/bkg0N-*.png`); the old drawn layers are still in `assets/backdrops/` and the file's note names them.
- **Where:** `docs/plan/step-8.md`, "Biome backgrounds"; `tools/art/backgrounds/`.
### 2026-11-24 · A friend you throw into a crate bounces off it on their own phone too, and the crate is knocked on every screen
- **Decided by:** thrown-friend builder (`handoff-prompts/thrown-friend-through-a-crate.md`), `session_017WiGzGN2CWKhMJmqAAKFXy`
- **Instead of asking:** "When your friend's body flies, should their own phone work out what it hits (at once, from what that phone shows), or should the server work it out and their phone follow it (a round trip late)?"
- **Why this way:** your first decision on the network, "your own character moves instantly on your own phone", and the "OHHHHH" of impact. The thrower's phone already bounced the friend off the crate it shows; now the friend's own phone does the same from the bodies it shows, and tells the server the speed it met the crate at, so the server knocks the crate as well and every screen shows the crate hit. Measured with the throne room's heavy crate (`docs/plan/step-5.md`, "Thrown friend"). The other way (the server flies a thrown friend until they land) would have drawn your friend's own flight from snapshots, later and jerkier on their own phone.
- **To change it:** `meetDrawn` in `src/net/flight.ts` and its two lines in `src/net/client.ts` (`content/net.json` `predictHitMs` 0 turns it off with the rest of the page's prediction); revert the commit to undo it.
- **Where:** `docs/mechanisms/network.md`, "A flying own character"; `docs/plan/step-5.md`, "Thrown friend". `DRAFT:`


### 2026-11-24 · The backgrounds sit further back: softened, no hard line above them, and the cellar under the castle keeps its own wall
- **Decided by:** biome-backgrounds builder (Step 8 look), `session_017WiGzGQptGtgXJLtKXBbKC`, on the orchestrator's three rulings after looking at the shots (~16:50 UTC)
- **Instead of asking:** "On a phone held upright the background ends in a hard line with flat colour above it; some painted ledges, a painted mushroom and the quarry's painted scaffolds look like things to stand on; the cellar showed a moon: how far should the owner's pictures be changed to fix that?"
- **Why this way:** the owner's words stay "make use of those", and the phone's legible pixels come first. So the pictures are used whole and only pushed back: each is softened toward its own sky (the quarry by half, the forest a little under half, the street, courtyard and camp by under a third: lighter and plainer with distance, as the art contract asks), and above it its own top edge carries on upward, fading softly into its sky, so a tall view never shows a line. Real platforms are bright and outlined; painted ones are pale. The undercroft is underground and none of the unplaced backgrounds is an underground room without a sky (the ice caverns and forges all open onto mountains, a volcano or the moon), so it has its drawn cellar wall back.
- **To change it:** the softening per background is one number in `FAR` in `tools/art/backgrounds/import_panoramas.py`, then re-run it; the fade's height is `FADE`. A room draws the original unsoftened picture by dropping `-far` from its first layer's image.
- **Where:** `docs/plan/step-8.md`, "Biome backgrounds"; `content/backdrops/*.json`.

### 2026-11-24 · Step 24: the thrower's shot in the air is bigger and has a dark rim
- **Decided by:** Step 24 slice 1b builder, `session_017WiGzJR2qgU7SXbKtxZpYP`, after the orchestrator's look at the shots
- **Instead of asking:** "Is the thrown shot easy enough to see coming?"
- **Why this way:** the look found it "a small orange crescent with a faint trail, low in contrast on the gallery's tan wall"; your "readable enemies" and "legible pixels" (D-093). In the air it is now half as big again, redder, with a one-pixel dark rim and a brighter trail, so it stands out on any wall. Lying on the floor it is unchanged, because a landed shot is meant to be picked up and thrown back.
- **To change it:** `outline`, `scale`, `tintAmount` in the `flight` line of `content/weapons/thrown-shot.json`.
- **Where:** `docs/mechanisms/weapons.md`, "What a player sees"; shots in `docs/plan/step-24-shots/1b/`. `DRAFT:`

### 2026-11-24 · The camera keeps the floor, lifts on a held Up, and does not bob
- **Decided by:** Step 5 camera builder, second push (brief camera-looks-at-what-matters), `session_017WiGzG1qWbjnes8nG1FuzM`
- **Instead of asking:** "When showing a thrower above you on a sideways phone means losing the floor under your feet, which wins?"
- **Why this way:** the orchestrator's look at the first push's shots: the floor nearly vanished while the picture leaned to a thrower, and a weapon lying on it was drawn under the Grab button; holding Up barely moved the picture; and every ordinary jump in a tall room made it bob. Your rules are iPhone first (D-093) and legible pixels, so the ground you stand on and the buttons win: while a thrower aims, the picture leans up only as far as keeps your feet a few pixels above the buttons, all the way across. In the Hall gallery held sideways that shows his feet and hand at the top, his arc coming down and where it lands, not all of him (the picture is not tall enough for both). Holding Up now lifts the picture by up to 40% of its height (as far as your hero stays whole on it): from under the gallery's balcony the thrower is whole; from the depot's yard the roof route's beams show. A jump on the spot moves the picture not at all (it rests on the ground you last stood on); landing higher, as on a climb, lifts it for a moment so what is above shows.
- **To change it:** `content/camera.json`: `aimGround` (how much floor is kept above the buttons; 0 lets the floor touch them), `lookLift` (how far a held Up lifts), `climbStep`/`climbHold` (what counts as a climb), `airTop`. To give the thrower priority again over the floor, `floorLimit` in `src/client/camera.ts` back to `heroLimit` with `aimGround`. Turning off the steady rest is `steadyFeet` returning the live feet.
- **Where:** `docs/mechanisms/rendering-world.md`, "The camera leans up"; `docs/plan/step-5.md`, "Camera".

### 2026-11-24 · A second recruit: a strong hero caged in the quarry's hidden cave, and a stone in the undercroft only she lifts
- **Decided by:** orchestrator, `session_017WiGzHY5UZsWTLCH8cLm8M` (drafted by its agent from the content files; nothing was run)
- **Instead of asking:** "You said there are no hidden places to explore and no characters to unlock. Who should the next character be, where is she hidden, and what does finding her let you do?"
- **Why this way:** the one recruit today is caged in plain view. The new one is found only by walking through the quarry pit's painted wall into its cave, and freed by holding Use like the first. Her one difference from the five heroes is strength (she lifts what nobody else can without the Brawn power), which is data, not new code, and is exactly what opens the new secret: a heavy stone under the castle that only she carries up the stair to a plate, opening a hatch to a hidden pocket with a new piece. She also lifts the forest's boulder. Drawn from the cantina sheet's barkeep (the sheet Step 13 names for a sixth hero). A Brawn holder piling the throne and the king on the plate also opens it: kept, the library welcomes workarounds.
- **To change it:** who she is, by her character and sprite files; where she is, by one recruit file; the secret, by the undercroft's stone, plate and hatch entries; her strength in the tuning file.
- **Where:** `docs/plan/step-13.md`, "A hidden recruit, and a secret only they open"; `handoff-prompts/hidden-recruit.md`. `DRAFT:`

### 2026-11-24 · The party plate fades when someone is under it, and an arrow points at a thrower aiming at you from off the top
- **Decided by:** builder of brief plate-clear-of-bodies (the orchestrator's decision, built as drafted)
- **Instead of asking:** "When your hero or a bad guy is at the very top of a room, behind the party plate or off the top of the phone, what should give way?"
- **Why this way:** three looks found a body hidden there (your hero on the forest canopy held upright; the Hall's balcony thrower and the undercroft's stair thrower sideways), and the camera cannot go above a room's top. iPhone first and legible pixels (D-093): a player has to see who is hitting them and their own hero. So the plate gives way, not the room or the camera: while anyone is drawn under it, it fades to faint (the faces and hearts still readable) and comes back a moment after they leave. Never while GAME OVER or STAGE CLEARED is up. And while a thrower aims at you with part of him outside the picture, a small arrow in his arc's colours sits at the picture's edge beside him, pointing at him; only for someone aiming at you, not a radar for everyone off screen. The stair thrower in the undercroft's pocket is cut by the top edge, but he never aims into the pocket, so nothing points at him there; where he does aim (by the stone plate) he is whole in the picture.
- **To change it:** how faint and how fast: `FADED_BACK`, `FADED_INSIDE`, `FADE_IN_FRAMES`, `FADE_BACK_FRAMES`, `FADE_LINGER` in `src/client/draw/hud.ts`. The arrow: `src/client/draw/aim-edge.ts` (drop its one call in `src/client/render.ts` to remove it).
- **Where:** `docs/mechanisms/rendering-world.md`, "The party plate"; `docs/plan/step-8.md`, "The plate clear of bodies"; shots in `docs/plan/step-8-shots/plate/`. `DRAFT:`

### 2026-11-24 · Step 24: the courtyard's bandit stands past the gate with his back to it, watching the gallery's doorway
- **Decided by:** a Step 24 builder (the orchestrator's ruling, way (b), in `handoff-prompts/ranged-enemy-2.md`), `session_017WiGzJuWboLaxkDAsBMpaS`
- **Instead of asking:** where in the courtyard a bad guy goes, and which way he looks
- **Why this way:** "enemies in every room" (`docs/vision-gaps.md` row 1) without putting a fighter on the two-plate puzzle and its solo workaround. East of the gate he guards what the plates open. He faces east only: from his column a look west would reach the east plate, and he would walk onto whoever stands on it once the gate opens. So heroes who open the gate come up behind him (a sneak or a first hit, the owner's "zero-alarm infiltration"), and one who comes in from the Hall gallery meets him face on.
- **To change it:** his tile or his routine (add a `{ "face": "left" }` step for a glance back) in the courtyard's placements file; re-run the plates and ranged e2e walks, which pass him.
- **Where:** `content/placements/courtyard.json`; `scenarios/step24-courtyard-bandit-at-the-gate*.json`; `docs/plan/step-24.md`, "Builder notes"

### 2026-11-24 · Step 25: the suplex is drawn going over the head and landing head-down, timed to the server's slam
- **Decided by:** the suplex builder (push 4 of `handoff-prompts/suplex.md`, on the orchestrator's rulings)
- **Instead of asking:** "The suplex read as 'the king fell over next to me'. How should it look before the grappler has frames of his own?"
- **Why this way:** D-020's "OHHHHH" of impact. The body now rises above the hero's head and travels over and behind him on an arc, turning head-down; it lands head-down at the floor a little further behind than the game places it (so the two never overlap on the slam frame), holds that picture for the slam's beat, flops flat and stays flat through its bounce. The hero leans back into it. A burst of dust along the floor wider than the body joins the existing star, shake and slam sound. On your own phone the heave starts at once and is stretched so the body hits the floor when the server's slam arrives (about a second at 150 ms each way), learning your connection's lag from each suplex.
- **To change it:** the `DRAFT:` numbers at the top of `src/client/draw/suplex.ts` (lean, lift, gap, hold, flop) and `src/client/draw/slam-dust.ts`; the grappler's suplex frames, when they come, replace the lean.
- **Where:** `docs/mechanisms/combat-and-impact.md`, "The suplex"; `docs/plan/step-25.md`, builder notes.


### 2026-11-24 · Painted ledges moved off the play rows and the quarry's real planks drawn to stand out; the forest's colour is back
- **Decided by:** biome-backgrounds builder (Step 8 look), second builder `session_017WiGzEnVpAqVM456FxYDyg`, on the orchestrator's third-pass rulings (17:21 UTC)
- **Instead of asking:** "The backgrounds' painted ledges, a pillar and the quarry's scaffold boards still look like things to stand on, and softening the forest made it dull: dim the paintings more, or change what is real?"
- **Why this way:** the owner's words stay "make use of those", so the pictures are kept whole and in full colour, and the phone's legibility comes first. Where a background has no real platforms of its own kind nearby (the market street, the courtyard, the Bandit Camp), the painting is lowered behind the ground so its grassy ledge, ruin ledge and pillar top no longer sit at jumping height beside real ones. In the Iron Quarry, lowering it only brought the painted deck down to jumping height, so instead the real planks a player stands on are drawn as their own thing: deeper, warmer wood with a bright cream top edge and a darker underside, unlike any painted beam. The forest is no longer softened (its blues, waterfall and red mushroom are back); only on the trail, where real mushroom caps are platforms, are the painting's two mushrooms softened in place.
- **To change it:** each room's lowering is one number (`offsetY` of the first layer in `content/backdrops/<room>.json`: street 60, courtyard 40, camp 40; 0 is how it was). The quarry's planks are one cell row in its five atlases (road, ridge, depot, cave, tower) (`oneway` cells row 6; row 5 is the plain plank), drawn by `tools/art/backgrounds/planks_pop.py`. The forest's softening is `FAR` and the trail's mushrooms `LOCAL` in `tools/art/backgrounds/import_panoramas.py`; the trail draws `bkg01-forest-waterfall-far.png` again to drop that.
- **Where:** `docs/plan/step-8.md`, "Third pass"; `content/backdrops/`, `content/atlases/quarry-{road,ridge,depot,cave,tower}.json`. `DRAFT:`
### 2026-11-24 · The town guards' patrol trike stands empty near the courtyard's west end, and their roadblock is three crates you crash it through
- **Decided by:** guard-vehicle builder (Step 20, brief `guard-vehicle-courtyard`), `session_017WiGzExJuPKipKbx51rTeL`
- **Instead of asking:** "How fast and how heavy is the guards' trike, what happens when you let go of the stick, and how does it show who is riding it when its picture has nobody aboard?"
- **Why this way:** your "no vehicle hijacking", D-017 and D-020 ("roadblock crashes"). The trike is lighter and quicker than the bandits' wagon (420 top speed against 560, but it builds speed much faster, so the courtyard's short run reaches about 315 before the roadblock, enough to ram all three crates); heavy enough (180) that nobody can pick it up. It stands five tiles in from the street's door, not right at it, so walking in from the street the Use button stays quiet until you step up to it. Let go of the stick and it slows within a few tiles, where the wagon rolls on: measured, an empty trike rolling like the wagon went on through the open gate and out into the gallery. The guards' pictures of their vehicles have nobody in them, so whoever rides it is drawn as themselves sitting on it. The roadblock is crates, not a wall, because most walks across the courtyard pass where it stands.
- **To change it:** numbers in `content/machines/guard-trike.json` and the tuning set `guard-trike`; where things stand in `content/placements/courtyard.json`; where the rider sits is `riderAt` in the machine file.
- **Where:** `docs/mechanisms/machines.md`, "On the courtyard's run"; `docs/plan/step-20.md`, "Guard vehicle, courtyard". `DRAFT:`

### 2026-11-24 · The hidden recruit's own numbers, look and call; 11 cantina checks told who the "old five" are
- **Decided by:** hidden-recruit builder, push 1, `session_017WiGzHY1WcaqcrdTRbZwcZ`
- **Instead of asking:** "How strong, fast and tough is the hauler, what does she say from her cage, and what does she look like?"
- **Why this way:** the brief fixed her one difference (lifting 500, above Brawn's 420); the rest sits near the grappler's so she plays like a heavy hero, not a new kind: run 80, jump as the grappler (two-tile steps are hers), weight 64, 5 hearts like the other heavies, throw 60000 so the undercroft's stone thrown straight up comes down where she stands. Her look is the barkeep from your approved P04 cantina sheet (row 1), cut by the same tool as the skirmisher and the brawler. Her call, "Hello? Is someone there? Lift this, would you?", hints at what she is for. Adding a sixth hero puts a sixth regular in every cantina check that never said who is unlocked; 11 such checks now name the five heroes they were written for (nothing about the game changes).
- **To change it:** her numbers in the `hauler` section of `content/tuning.json`; her hearts in `content/hearts.json`; her words in `content/recruits/cave-captive.json`; her look is `hauler()` in `tools/art/cast/cut3.py` (re-run `tools/art/cast/make.py`).
- **Where:** `docs/mechanisms/recruits.md`, "The hidden recruit"; `docs/plan/step-13.md`, "Hidden recruit" builder notes. `DRAFT:`

### 2026-11-24 · The menu's way back: "Back to the entrance" inside the quarry or the forest, "Back to the cantina" anywhere else
- **Decided by:** builder of brief owner-stuck-in-the-quarry, on the orchestrator's ruling (`session_017WiGzHY5UZsWTLCH8cLm8M`), `session_017WiGzJ3bzMxXHEzb35AHfR`
- **Instead of asking:** "You got stuck in the quarry and the menu had nothing to get you out. What should it offer, and what should it cost?"
- **Why this way:** your words: "i got stuck in the quarry ... The menu in the too left corner didn't seem to be working either", and "there is always a way out". The menu had only "Back to the start screen", and Continue then put you back where you were stuck. Now, inside a stage (the Iron Quarry, the Bramble Forest), the menu offers **Back to the entrance**: your hero is at the stage's start, holding nothing, and it counts as a start-over (the stage puts its people back once no friend is still inside, and it adds one to the game overs on the result screen). Everywhere else it offers **Back to the cantina**. Pieces, powers found, recruits, the roster and the party's hearts are not touched. Not offered in the cantina itself, or while the STAGE CLEARED or GAME OVER card is up (they have their own way on). Only your own hero moves; a friend stays where they are.
- **To change it:** where it goes is `src/sim/menu-back.ts`; that it counts as a start-over is one line in `src/sim/systems/stage-run.ts` (drop it and the run just goes on); the words are `backWords` in the same file.
- **Where:** `docs/mechanisms/stages.md`, "The rule"; `docs/plan/step-3.md`, "The owner stuck in the quarry". `DRAFT:`


### 2026-11-24 · Stealing the guards' trike is seen: get into it in a guard's view and he's troubled; ram him with it and he's furious
- **Decided by:** builder, Step 20 (guard vehicle, push 2), `session_017WiGzFDp4ULq8khkx23hXS`
- **Instead of asking:** "Should taking the guards' machine, or running one of them over with it, count with the guards the way taking goods or punching one does?"
- **Why this way:** D-023 ("hijacking the enemy machine sent to stop the party") and the brief's ruling: getting into a machine is the deed you already have for helping yourself (take), and a ram is a blow by whoever rides it (hit). So the guards' existing reactions apply with no new rule: one odd thing troubles a guard, a second makes him charge. Bandits don't mind someone taking a machine (they have no rule for it), so the camp's wagon plays as before; ramming a bandit is, like punching one, what heroes are for. A machine rolling on with nobody in it does nothing anyone holds against you.
- **To change it:** delete one or both lines in the rules file's `events` list (`content/rules/expectations.json`); to make a take or ram weigh more, a new `expect` row for that deed.
- **Where:** `docs/mechanisms/machines.md`, "On the courtyard's run"; `src/sim/systems/machine-ram.ts` (`by` on `machine-crash`); check room `content/rooms/test-trike.json`.

### 2026-11-24 · Step 25: the suplexed body is head-down from the first frame of the slam, with its own smaller star at the head
- **Decided by:** the push-5 builder (`handoff-prompts/suplex.md`, "Landed so far, push 4", on the orchestrator's look at the `*-2-*` shots)
- **Instead of asking:** "Head-first does not come through: the body is a jumble under the stars. Which gives: the star, the timing or the gap?"
- **Why this way:** all three, drawn only. The body is drawn head-down at the floor on the very frame the slam shows (before, it spent three frames finishing its arc sideways under the star). The game's usual star and puffs for an impact that hard (a large star at the body's middle) are replaced, for the slam alone, by a smaller star at the head on the floor; the slam's own floor dust is drawn behind the bodies so the head shows; the bodies the splash knocks away lose their first star and puffs too (they started at the head), keeping them for whatever they hit next. The shake stays as it was. The body lands 6 px further from the hero.
- **To change it:** `GAP` and `STAR` at the top of `src/client/draw/suplex.ts`; to give back the usual star and puffs, drop the `drawnElsewhere` loop there (the hook in `src/client/draw/impact.ts` then does nothing); the dust back in front: drop the `'dust'` call of `drawSlams` in `src/client/draw/entities.ts`.
- **Where:** `docs/mechanisms/combat-and-impact.md`, "The suplex"; `docs/plan/step-25.md`, builder notes; shots `docs/plan/step-25-shots/*-3-*`. `DRAFT:`

### 2026-11-24 · The undercroft's heavy stone lies on the stair's lowest step, not on the hall floor
- **Decided by:** hidden-recruit builder, push 2, `session_017WiGzHY1WcaqcrdTRbZwcZ`
- **Instead of asking:** "Where in the undercroft does the stone only she lifts lie?"
- **Why this way:** on the hall floor it stood in the path of things thrown in through the throne room's window and broke two older puzzles (the king and the heavy crate onto the stone plate). On the stair's lowest step it is out of their way and still two floors below its plate, so punching it never gets it up; only carrying does. Her pocket has a way out by jumps like the older one, and a pile of 490 on the plate opens it too (the plate reads only weight, kept).
- **To change it:** the stone's tile in `content/placements/undercroft.json`; the plate, hatch and pocket in `content/rooms/undercroft.json`.
- **Where:** `docs/mechanisms/rooms-and-doors.md`, "The heavy pocket"; `docs/plan/step-13.md`, Hidden recruit notes. `DRAFT:`

### 2026-11-24 · A hero you play shows every blow on your own phone: held a beat, drawn hurt through the hop, and a white flash however light the blow
- **Decided by:** the builder of `handoff-prompts/page-misses-what-happened.md` (push 2; the flash rule is the brief's own `DRAFT:`)
- **Instead of asking:** "When an enemy hits the hero you are playing, what should your own screen show, and should a light blow flash too?"
- **Why this way:** D-020, impact over numbers: being hit must show. Your friends' phones already drew your hero taking the blow; yours drew a jump. Now your phone holds the hero still for the blow's beat (as every other phone does), draws the hurt frame through the knock, and flashes white, also for light blows that never flashed before (a grappler hit by a shot is under the old 250 px/s line). The flash is for every hero on every phone, not only your own, so a friend's light knock flashes too. (It narrows an earlier rule, "a strong hit flashes; a light bump does not", for heroes only.) One side effect: during that beat and the knock you cannot steer, which was already what the server assumed.
- **To change it:** the flash for light blows: the one `strong` line in `src/client/draw/sprites.ts` (drop the `e.player !== null` half). The rest: `feel` in `src/net/client.ts` (remove its calls to go back).
- **Where:** `docs/mechanisms/network.md`, "A blow on your own hero"; `docs/plan/step-5.md`, "A page misses what happened". `DRAFT:`

### 2026-11-24 · Guards and bad guys fight each other in real rooms: whoever is hit by the other side hits back first
- **Decided by:** orchestrator, `session_017WiGzHY5UZsWTLCH8cLm8M` (drafted by its agent from the code; nothing was run)
- **Instead of asking:** "You said there are no escalating combats or chases. When the guards chasing you run into the bad guys, should they fight each other?"
- **Why this way:** D-059 and D-069 confirm three-sided fights; today a guard who sees any hero ignores every bad guy, and only a hero's blow counts as being struck, so the clash exists only in a test room. The rule added: a person hit by someone of the other side answers that striker first, for a short while, then goes back to what they were doing. So a chased player can run the watch through the villain's beat in the castle street, the villain's swing lands on a guard, the two fight, and the player slips away or joins in. Guards still do not attack the politely shopping villain on sight (D-049 stays). The street first because the chase already passes him; the courtyard's bandit (behind the gate) and the camp's doorway (a step a guard cannot climb) were measured and set aside.
- **To change it:** the `answers` list in `content/hostility.json` (who answers whom, for how long); empty it to switch the rule off.
- **Where:** `docs/plan/step-4.md`, "Guards meet bandits in a real room"; `handoff-prompts/guards-meet-bandits.md`. `DRAFT:`

### 2026-11-25 · Four things a phone showed badly: the faded plate keeps its hearts, a red arrow points at a thrower above you, the forest's top is leaves, the quarry's painted deck leaves the play rows
- **Decided by:** the builder of `handoff-prompts/phone-legibility-pass.md` (the orchestrator's brief, from today's looks)
- **Instead of asking:** "When the party plate fades over someone at the top of the screen, should your hearts fade too? How loud should the warning arrow for a thrower above you be? What goes above a backdrop painting that is shorter than the screen?"
- **Why this way:** the owner's phone rules (iPhone first, legible pixels). Your hearts are what you check in a fight, and the plate fades exactly when a thrower is overhead, so the panel goes fainter (you see the body behind it as a body) and the hearts and your own face stay at full strength with a dark outline. The arrow at a thrower above you is in the alarm's red, bigger, and blinks faster as he winds up, set beside him away from his throwing hand, never on him, the plate or the menu button. Above a backdrop painting that is shorter than the screen, its own top rows are carried upward (the forest as deepening leaves, the street and the camp fading into their sky) instead of a blur that looked unfinished; the forest's painting sits lower so its painted mushrooms are behind the ground; the quarry's painted wooden decks beside the real planks are washed into mist.
- **To change it:** the plate: `FADED_BACK`, `FADED_INSIDE` and `STRONG_RIM` at the top of `src/client/draw/hud.ts`. The arrow: `ALARM`, `HALF`, `DEPTH`, `REACH` at the top of `src/client/draw/aim-edge.ts`. The backdrops: each room's first backdrop layer names its picture; the old picture is named in that file's note (one line to go back); the pictures are made by `MIRROR` and `LOCAL` in `tools/art/backgrounds/import_panoramas.py`.
- **Where:** `docs/mechanisms/rendering-world.md`, "The party plate"; `docs/plan/step-8.md`, "Phone legibility pass". `DRAFT:`

### 2026-11-25 · Step 4: five levels. The castle street's alarm climbs to five, each level brings stronger watchmen (a guard on the trike, then armoured guards), and at the top they keep coming
- **Decided by:** escalating-guard-response builder (Step 4), `session_017WiGzJpUjDMF6E6joLnxqr`; the "stronger relieve the weaker" rule is the orchestrator's ruling (`session_017WiGzHY5UZsWTLCH8cLm8M`, 2026-11-25 ~00:50 UTC)
- **Instead of asking:** "How many alarm levels, what comes at each, and what happens at the top?" and "With the street already full at level 3, how does a new level's row get in without crowding the phone?"
- **Why this way:** the owner, 2026-11-25: "I want the escalating guard response implemented now"; 2026-11-24: "Alarms should spawn more enemies of increasing strength that come in from the sides"; doc 26's 0-5 ladder (a proposal, used by default under D-096); doc 07: "each response wave should add a new toy". So: the meter has five bars in the castle town (three anywhere without a dispatch table); level 4 is a guard driving the watch's trike in at you (pull him out with Grab and it's yours) with an armoured guard; level 5 is two armoured guards, again on every finished call and every 12 s while any of the watch can see you, and the five bars flicker. Only a finished call raises the level (D-063, unchanged); the 12 s repeat never raises it, and stops the moment nobody sees you. The street still holds at most 8 people (a phone's legibility and frame time): when a stronger row is due and the street is full, plain guards of earlier rows, the farthest from you first, stand down and walk out the far door, gone once off your screen, so the street gets stronger, not just fuller (the level-4 row now walks in about 5 s after its banner instead of about a minute). Nobody fighting you within 4 tiles, the placed guard, anyone driving, out cold, held, carrying, flying or mid-swing is stood down. One trike from the watch stands at a time; it stays where it ends up when the alarm is over.
- **To change it:** all numbers in `content/dispatch/castle-street.json`: a row added or removed is a level more or fewer; `keepComing` 0 turns off the timer; `relieve` [] makes rows wait as before; `cap` is the street's limit. The 4-tile rule is `RELIEVE_NEAR` in `src/sim/systems/alert-dispatch.ts`.
- **Where:** `docs/plan/step-4.md`, "The escalating guard response"; `docs/mechanisms/npc-response.md`, "The town's tiers"

### 2026-11-25 · A guard and the villain hit by each other keep at it for six seconds after each blow; the shopkeeper does not join in
- **Decided by:** the builder of `handoff-prompts/guards-meet-bandits.md`, push 1
- **Instead of asking:** "When the guard's swing at you catches the villain, how long should the two of them go at each other before the guard remembers you?"
- **Why this way:** the brief's first guess, 3 s, gave one blow back and then nothing: each blow knocks the other about six tiles away, and walking back takes longer than 3 s. At 5 s the same; at 6 s the street's brawl runs about 13 s (two of the villain's blows, five of the guard's) while the hero walks away; at 8 s a little longer. Six is the shortest that makes it a brawl, so the guard still comes back for a hero who just stands there. Only good against bad answers: the shopkeeper clipped by the guard stands, as do two guards. The camp's fighters wind up faster than a guard (0.25 s against 0.4 s), so a guard who answers one mostly loses; the numbers were left alone.
- **To change it:** `npcAnswerMemory` in `content/tuning.json` (seconds); who answers whom: `answers` in `content/hostility.json` (empty it to switch the rule off; add `{ "role": "shopkeeper" }` against `{ "role": "guard" }` for a shop that fights the watch back).
- **Where:** `src/sim/systems/clash-fight.ts`; `docs/mechanisms/npc-response.md`, "Who fights"; `docs/plan/step-4.md`, "Guards meet bandits". `DRAFT:`

### 2026-11-24 · The camp's own blows leave its horn whole: only you can break the Bandit Camp's horn
- **Decided by:** builder of brief e2e-intermittent-reds, on the orchestrator's reading of D-061, `session_017WiGzFFLrDf959S3iaSd8L`
- **Instead of asking:** "When the bandits fight you beside their own horn post, their swings (or you, knocked into it by them) can break it, and then the camp never calls again. Is that what you want?"
- **Why this way:** D-061 lets a player break the post to stop the calls: it is your way to end the alarm, not the camp's. Measured in the camp: of 13 breaks in 40 fights beside the post, every one was the camp's own people's doing, so a fight there quietly ended the camp's alarm about one time in four. Now a bandit's swing, or a body he knocks into the post, leaves it whole; your blow, a body or thing you throw or knock into it, and a wagon you drive into it still break it.
- **To change it:** one line in the camp's data (`ownSpared` in `content/outposts/outpost.json`: false is the old rule); any other outpost can turn it on the same way.
- **Where:** `docs/mechanisms/outposts.md`, "From the sides" (`ownSpared`); `src/sim/systems/outpost-signaler.ts`; scenario `camp-own-blows-spare-horn`. `DRAFT:`

### 2026-11-24 · The guards' trike looks like the guards' and crashes like a crash: blue flag, dust, crates thrown up, you hop off clear of it
- **Decided by:** builder, Step 20 (guard vehicle, push 2b, on the orchestrator's look at the first shots), `session_017WiGzFDp4ULq8khkx23hXS`
- **Instead of asking:** "How should the trike show it's the watch's, how high should a crash throw the roadblock, and where do you land when you hop off?"
- **Why this way:** impact over numbers (D-020): the roadblock's crates now fly up over the rider instead of being nudged along the floor. The trike's red flag is painted the royal blue the town guards wear, so it reads as theirs rather than the hero's. Riding, the hand button no longer offers a door (you get off with Jump); dust trails from the rear wheel and the trike bobs at speed. Hopping off stands you a step clear of it, still, rather than sliding into it as it coasts.
- **To change it:** in the trike's file (`content/machines/guard-trike.json`): `ramLift` (how high a crash throws, 0 = as before), `livery` (the colour, or remove it for the art's red), `outGap` (the step clear). Standing still on hopping off is one line in `src/sim/systems/machine-seat.ts`.
- **Where:** `docs/mechanisms/machines.md`, "On the courtyard's run"; shots `docs/plan/step-20-shots/courtyard-*-2-*`.
### 2026-11-25 · Step 4: one town. The alarm is the castle town's, not one room's: a report in the throne room, the courtyard, the Hall gallery or the undercroft brings that level's watchmen there
- **Decided by:** escalating-guard-response builder 2 (Step 4, push 2), `session_017WiGzEyaoW1jEkkGR6iQZ7`
- **Instead of asking:** "When a chase leaves the street, where does the next level's help go, and does a room you run into start its alarm from nothing?"
- **Why this way:** the owner, 2026-11-25: "I want the escalating guard response implemented now"; the brief's decision 3 ("one town-wide level ... the row comes to the room the report names, from that room's own entries"). Before this, a guard who followed you out and blew his whistle raised the street's alarm and its help walked into the street, a room you had left. Now the castle town's five rooms (`town: "castle-town"` in each `content/dispatch/` file) share one level: a finished report anywhere in town raises the room it names to one above the town's highest (street at 3, a report in the courtyard makes the courtyard 4), and that level's row walks into that room: by its door (throne room, gallery, undercroft), or from the sides of the courtyard, never beside its opening (a trike put down there was carried straight out). A follower away from home reports the room he is in. Each room still cools on its own clock (20 s unseen a level); the meter shows the town's highest, so it drops one bar at a time. A row never walks in with a hero within 3 tiles of where it would arrive (`clearOf`); it waits. The stronger relieve the weaker across the town: a plain guard who followed you in from another room may be stood down for this room's stronger row (otherwise a small room full of the street's followers kept its own row waiting about 15 s). Who reports when you hit the king, measured: nobody of the throne room (the king has no NPC kind), only the watch once it has followed you in. The cantina has no table (its brawl raises nothing, by design).
- **To change it:** take `town` out of a room's file and it is its own alarm again (its followers then report home, as before); `clearOf` 0 lets rows arrive anywhere; rows, caps and entries are per file. The raise is one line in `src/sim/npc/alert.ts` (`raiseAlert`).
- **Where:** `docs/plan/step-4.md`, "The escalating guard response"; `docs/mechanisms/npc-response.md`, "The town's tiers"

### 2026-11-25 · Step 4: the ending made legible. As the castle town's alarm cools, each bar that goes out blinks and a banner says so, down to "The watch gives up the search"; at the top level every bell in the town swings on its own
- **Decided by:** the escalating guard response's third builder (push 3), `session_017WiGzERchSa9FuWR3KYcZL`
- **Instead of asking:** what a player should see as the response ends, and what "the bell ringing on" at the top should be.
- **Why this way:** the brief's decision 4 ("pips drop one at a time with a banner") and doc 26's ways a response ends (CONFIRMED); "the bell ringing on" is drawn only: the bell swinging raises nothing (D-063, only a completed call does). The words are first guesses, as data.
- **To change it:** the words are `calm` in each `content/dispatch/<room>.json` (index 0 is the alarm over); leave `calm` out and a drop shows no banner, as before. The bell is one line in `src/client/draw/alert.ts` (`allOut`). No sound for the bell ringing on: the sounds are the audio lane's (`src/client/audio/moments.ts`).
- **Where:** `docs/plan/step-4.md`, "The escalating guard response"; `src/client/draw/alert.ts`; `src/content/kinds/dispatch.ts` (`calm`).

### 2026-11-25 · Capacity: with the weekly limit at warning and no word from the owner, one builder at a time carries on down the held list
- **Decided by:** orchestrator `session_017WiGzJYBCYJ85Bj95B7ZLw`, 08:55 UTC
- **Instead of asking:** "full speed or throttle?" (asked by the predecessor on the 24th about 18:20 UTC; not answered; the limit reads `seven_day` `allowed_warning`, resets 2026-11-30 about 13:00 UTC).
- **Why this way:** the owner, 2026-11-23: "I don't want anything being bottlenecked by permissions issues or design decisions from me", and "Realize as much of the vision as possible. Don't stop until you have realized as much as you can." Everything he named is live, so stopping all work for five days is the bottleneck he ruled out; several builders at once is what spends the week. `DRAFT:` one builder at a time, the cheapest real player faults first, review runs kept to one per landed brief.
- **To change it:** "full speed" (several builders, the directive's Owed next 4 in parallel) or "stop" (archive the running builder after its push); either is one message.
- **Where:** `docs/current-directive.md`, "Sessions" and "Rules in force now".


### 2026-11-25 · Shown names: the six roster characters lose the stand-in word "Graybox"
- **Decided by:** orchestrator `session_017WiGzGgiMLCwNj9zptZqBz`, 12:35 UTC
- **Instead of asking:** what a freed character should be called on the "joins!" banner and in the Hall, while nobody has named them.
- **Why this way:** a blind look read "Graybox Hauler joins!" as a fault a player sees; "Graybox" is a builder's word. `DRAFT:` the role word alone ("Hauler", "Skirmisher", ...): it is not a proposed name (the library's names stay proposals, only the owner promotes one), and a shown name is data, never an id.
- **To change it:** the `name` field of each `content/characters/<id>.json`; ids are untouched.
- **Where:** `handoff-prompts/recruit-shown-right.md`; `docs/plan/step-13.md`, "Briefs".

### 2026-12-01 · An alarm's banner never covers the alarm's bars: upright it drops below them
- **Decided by:** builder, brief `handoff-prompts/alarm-read-on-a-phone.md` (Step 4), `session_017WiGzJ7arF1NzidJp3U2xk`
- **Instead of asking:** where the top banner ("The watch gives up the search", "joins!", a level's name) goes when the alarm's bars are up under the party plate.
- **Why this way:** the owner's confirmed rule for phones (legible pixels) and the brief's "the bars are never under a banner, at any size". `DRAFT:` the banner keeps clear of one box around the plate and the bars together, by the rule it already had for the plate alone: beside them on the top row where that fits, else just under the bars (both phone sizes do the latter today). The words are unchanged.
- **To change it:** one line in `src/client/render.ts` (the box passed to `drawBanners`); revert the commit to go back to clearing the plate only.
- **Where:** `docs/mechanisms/rendering-world.md`, "Banners".

### 2026-12-02 01:05 UTC, orchestrator `session_017WiGzFK6Zg9aJY9eVefuFW`: two builders at once; how the page's own mark stands clear of a pile

- **What:** (1) Capacity: a second builder runs beside the first when its paths do not overlap and it reaches the owner sooner (was "one builder at a time", 2026-11-25). (2) The brief `handoff-prompts/found-in-a-pile.md` decides that the page's own mark lifts above whoever is on top of the hero, carries a 1 px ink rim, and, when lifted, a short tail down to him.
- **Why this way:** (1) every session read `five_hour` `allowed` at 01:00 UTC with the weekly limit reset on 2026-11-30, and the owner's standing words are "Realize as much of the vision as possible". (2) The last builder's look at 390x664: the mark alone, low and dull over a guard's helmet, does not make the hero findable; the owner's confirmed rule for phones is legible pixels.
- **To change it:** (1) back to one at a time at `allowed_warning`, or on "stop" from the owner. (2) each of the three is one small block in `drawMyMark` (`src/client/draw/entities.ts`); the art is untouched.
- **Where:** `docs/current-directive.md`, "Sessions"; `handoff-prompts/found-in-a-pile.md`, "Decided".

### 2026-12-02 · The home screen icon is the owner's title screen, wordmark whole

- **What:** the owner, 2026-12-02 ~01:10 UTC, first-hand to the orchestrator: "Update the web app home screen icon". No icon existed (an iPhone used a screenshot). `assets/ui/app-icon-180.png` (58f2084, live 01:59 UTC) is the title screen as the game already shows it, cropped to the whole wordmark and the scene under it, fitted to 180x180 on the page's night colour; `src/client/index.html` links it as `apple-touch-icon` and `icon`, with the shortcut's name "Irreverents".
- **Why this way:** `DRAFT:` he did not say which picture; the title screen is his own art and the only picture carrying the name. No web manifest: iPhone first, and Safari reads the link tag.
- **To change it:** another picture or crop is `tools/art/title/icon.py` (`SRC`, the crop box), run it, commit the png. An iPhone keeps the old icon until the shortcut is removed and added again.
- **Where:** the comment in `src/client/index.html`.


### 2026-12-02 · The watch's trike really rams you: its driver waits for you to get up, then charges
- **Decided by:** builder, brief `handoff-prompts/trike-rams-camp-seen.md` item 1 (Step 4), `session_017WiGzEVPQVzMR1E5iAgAzh`
- **Instead of asking:** "When a guard drives the trike at you and you are already knocked down, should it run over you, stop on you, or wait?"
- **Why this way:** the owner's "OHHHHH of spectacular physical impact" and "Impact over numbers" (D-020); the rule that a machine never moves a body lying flattened was kept (someone chose it). Before, the trike stopped on top of a downed hero and stood still when he rose: no hit ever. `DRAFT:` the driver stops a short run-up away from a downed hero and drives at him when he is up, so the trike hits at speed and shoves him by its weight. You can still jump, run (the trike is slower than every hero) or pull the driver out.
- **To change it:** the run-up is one number (`RUNUP`, 24 px) in `src/sim/systems/machine-driven.ts`; taking out its `down` branch, or reverting the commit, gives back the old aim.
- **Where:** `docs/plan/step-4.md`, "The trike rams: builder notes"; `docs/mechanisms/machines.md`.

### 2026-12-02 · You stay in sight while you open a cage: the bars are drawn behind you
- **Decided by:** builder, brief `handoff-prompts/trike-rams-camp-seen.md` item 2 (Step 13), `session_017WiGzEVPQVzMR1E5iAgAzh`
- **Instead of asking:** "While you hold Use at a shut cage, should its bars be drawn over you?"
- **Why this way:** the owner's confirmed rule for phones (legible pixels); a look found the hero invisible during the hold. `DRAFT:` a shut cage is drawn behind everyone standing at it, as an open one already was; its bars still cover the captive inside. The captive is now mostly hidden behind you while you hold.
- **To change it:** one condition at the top of the cage loop in `src/client/draw/recruits.ts`; or revert the commit.
- **Where:** `docs/mechanisms/recruits.md`, "Which layer a cage is drawn in".

### 2026-12-02 · A freed hero's face flashes in the "joins!" banner, not over your friends' hearts
- **Decided by:** builder, brief `handoff-prompts/trike-rams-camp-seen.md` item 3 (Step 13), `session_017WiGzEVPQVzMR1E5iAgAzh`
- **Instead of asking:** "Where should the new hero's face flash when they join?"
- **Why this way:** legible pixels: the flash covered the last friend's face and hearts on the party plate. `DRAFT:` the same face and blink, at the left end of the banner, for as long as the banner is up.
- **To change it:** the face's size is one number (`FACE`) in `src/client/draw/recruits.ts`; the banner's `picture` is optional, so dropping it from the "joins!" banner removes the face; or revert the commit.
- **Where:** `docs/mechanisms/recruits.md`, "On a phone"; `docs/mechanisms/rendering-world.md`, "Banners".


### 2026-12-02 · Found in a pile: your own mark lifts clear of whoever is on top of your hero, with an ink rim and a stem down to him
- **Decided by:** builder, brief `handoff-prompts/found-in-a-pile.md` (Step 4), `session_017WiGzGFt7fZqy4mhWnyPqy`
- **Instead of asking:** how a player finds their own hero lying flat under an armoured guard in a level-4 pile on an upright phone.
- **Why this way:** the owner's confirmed rule for phones (legible pixels), as the brief decided it. Chosen by the builder (`DRAFT:`): a body counts when its drawn picture comes within 3 px of the mark's own column (not of the hero's whole picture: a lying hero is wide, and every guard beside his feet would lift it); 3 px gap above the highest such body; the lift rises at once and eases down a pixel a frame only after half a second of asking for less, so a shuffling pile does not make it jump. Alone, the mark sits exactly where it did. Only the page's own mark changes; others' marks and the art are untouched.
- **To change it:** `LIFT_MARGIN`, `LIFT_GAP`, `LIFT_HOLD` and `liftFor` in `src/client/draw/entities.ts`; the rim and the tail are two small blocks in `drawMyMark`. Revert the commit to go back.
- **Where:** `docs/mechanisms/rendering-actors.md`, "Clear of a pile".

### 2026-12-02 · The street's guard who chases you through the courtyard's opened gate fights the bandit behind it, and you walk on
- **Decided by:** builder, brief `handoff-prompts/guards-meet-bandits.md` push 3 (Step 4), `session_017WiGzF1wvxMnVABPdURnQZ`
- **Instead of asking:** whether the courtyard's bandit needs moving, or a new one, for the watch to meet him.
- **Why this way:** the brief's choice (proof only, no placement). Nothing in the game changed: the answering rule of push 1 already does it. The proof opens the gate with two crates on its plates (a hero alone does the same with crates); the chase then carries the guard past the gate into the bandit, they trade blows and the hero leaves by the gallery door.
- **To change it:** nothing to undo in play; the proof is `scenarios/step4-clash-courtyard-gate.json`.
- **Where:** `docs/plan/step-4.md`, "Guards meet bandits, push 3". `DRAFT:`
