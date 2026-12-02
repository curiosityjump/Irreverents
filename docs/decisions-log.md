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
### <date> · <the decision, in a line a player would understand>
- **Decided by:** <role, step>, `<session id>`
- **Instead of asking:** <the question you would have asked>
- **Why this way:** <the owner's words or library line it rests on; or the plain reason>
- **To change it:** <what it takes: a number in a data file, a different placeholder, real work>
- **Where:** <step file / doc section / code site>
```

The owner's reaction, when one comes, is written under the entry by
Vision Partner, quoted, and the entry then moves into the governing
document as a decision of theirs.

## Entries

*(Entries of 2026-11-23, the first 168 or so, are in `docs/decisions-log-archive.md`; those of 2026-11-24, 94 of them with three late ones of 2026-11-23, are in `docs/decisions-log-archive-2026-11-24.md` (moved 2026-12-02); they all still stand. This file must stay under 150 KB: a session spawned with `blob_limit_kb: 150` gets a larger file with git's skip-worktree flag, and its edits never reach a commit. When it nears that, move the oldest day out the same way, into a new file: the older archives are themselves near or over 150 KB.)*

### 2026-11-25 · Grab takes the person, not the crate at your feet
- **Decided by:** the third builder of brief e2e-intermittent-reds, on the orchestrator's order (`session_017WiGzJYBCYJ85Bj95B7ZLw`, 2026-11-25: "a knocked or standing person before a prop")
- **Instead of asking:** "When you press Grab beside the king and a crate is lying at your feet, which should you pick up?"
- **Why this way:** you press Grab beside someone to pick *them* up (to suplex the king, to throw a guard). Grab used to take whichever body was nearest, so a crate knocked under your feet in the fight beat the king you were facing (the e2e's `suplex-again` red: the hero carrying `throne-crate-1`, the king standing beside him). Now any person in reach (anyone who can be knocked out: the king, fighters, a friend) is taken before a thing (crates, posts, wagons); nearest first within each. A knocked-out person lying down still can't be grabbed (unchanged).
- **To change it:** `PROP` in `src/sim/verbs/grab.ts` (drop the `+ PROP` term for nearest-only).
- **Where:** `src/sim/verbs/grab.ts`; `docs/mechanisms/combat-and-impact.md`; scenario `grab-person-before-prop`. `DRAFT:`

### 2026-11-25 · A lookout is not felled by his own camp's fight: only you can knock the Bandit Camp's lookout off his horn
- **Decided by:** the orchestrator's ruling (`session_017WiGzJYBCYJ85Bj95B7ZLw`, 2026-11-25 03:25 UTC), built by the third builder of brief e2e-intermittent-reds
- **Instead of asking:** "When the bandits fight you beside their lookout, their swings (or you, knocked into him by them) knock him down and stop his call. Is that what you want?"
- **Why this way:** "Getting caught opens play": the alarm should keep climbing, not be quieted by the camp's own hand. Measured in the camp: with a hero standing still beside the horn, the lookout was knocked down 118 times in 30 fights, every one by the camp's own people. Now a bandit's swing, or a body a bandit sent flying (you, flung by his blow, included), passes the lookout by: he isn't knocked down or shoved off the horn, and his call goes on. Your own blow, throw or thrown thing still fells him. Fighter 1 also calls, but he's in the fight, so his own side can still knock him about. Left as it is, on the orchestrator's word: the bandits' ram wagon still fells him (a vehicle is not a blow; once in the 30).
- **To change it:** one line in the camp's data (`sparedByOwn` in `content/outposts/outpost.json`: remove it for the old rule, add `"camp-fighter-1"` to spare him too); any other outpost can list its callers the same way.
- **Where:** `docs/mechanisms/outposts.md`, "From the sides" (`sparedByOwn`); `src/sim/outpost/state.ts`; `src/sim/verbs/attack.ts`; `src/sim/systems/impact-bodies.ts`; scenario `camp-lookout-spared-by-own`. `DRAFT:`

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

### 2026-12-02 · The cantina gets three shortcut doors, in plain view: the courtyard, the forest road, the quarry road

- **Decided by:** orchestrator `session_017WiGzFK6Zg9aJY9eVefuFW`, opening Step 26.
- **Instead of asking:** "How many shortcut entrances, where, and are they found or shown?" (Your library confirms the shortcuts, D-087, and leaves "exact shortcut locations/quantity and how they're discovered" OPEN.)
- **Why this way:** "distributed widely across the playable world BETWEEN LEVELS" and "make roster resetting convenient when not chased" (D-087): the three rooms between the levels that are not the street; in plain view because convenience is the point and a secret can be laid over a door later. Each comes back out where it went in. All of them refuse a chased player, as the street's does (D-088).
- **To change it:** a shortcut is one doorway in a room file and its twin in the cantina's; say which to add, move or hide.
- **Where:** `docs/plan/step-26.md`, "DRAFT: choices".



### 2026-12-02 · On your own screen your hero is drawn in front of everyone else
- **Decided by:** builder, brief `handoff-prompts/yours-in-front.md` item 1 (Step 4), `session_017WiGzEgRSFydLcpZNrry3P`
- **Instead of asking:** "In a pile of guards, whose body goes on top?"
- **Why this way:** legible pixels: two blind looks at a level-4 pile found the pin but not the hero's body. Each phone draws its own player's hero last of the bodies (with whatever he carries); a friend's phone draws him in the usual order, so everyone sees their own hero on top. Marks and hit stars still go over him.
- **To change it:** one line, the draw loop's order in `src/client/draw/entities.ts` (`DRAFT:` there); or revert the commit.
- **Where:** `docs/mechanisms/rendering-actors.md`, "Draw order".

### 2026-12-02 · The prisoner steps aside while you free him, and stands beside the cage once free
- **Decided by:** builder, brief `handoff-prompts/yours-in-front.md` item 2 (Step 13), `session_017WiGzEgRSFydLcpZNrry3P`
- **Instead of asking:** "Your hero stands in front of the cage and hides who's in it: how is the prisoner seen?"
- **Why this way:** a blind look never saw the prisoner, before or after the rescue. During the hold he slides to the side of the cage your hero is not covering, inside the bars; once free he stands just outside the open cage, facing whoever freed him, until he's swapped in or the offer runs out (a picture only: nothing to bump into). Chosen by the builder: flush with the cage's edge, 1 px a frame, 2 px outside the cage, west unless the freer stands west of the middle (the camp's strongbox is east), standing still.
- **To change it:** `SLIDE_PX`, `FREED_GAP` and the side rule in `src/client/draw/recruits.ts`; or revert the commit.
- **Where:** `docs/mechanisms/recruits.md`, "On screen".

### 2026-12-02 · The "nobody saw that" mark never sits on your own marker
- **Decided by:** builder, brief `handoff-prompts/yours-in-front.md` item 4 (Step 4), `session_017WiGzEgRSFydLcpZNrry3P`
- **Instead of asking:** "The closed-eye mark lands right on your own marker: move which?"
- **Why this way:** two looks could not say what it was or whose. Your marker stays put (it is how you find yourself); the eye starts 2 px above it and rises as before, same art, same second and a half.
- **To change it:** `CLEAR_OF_MINE` in `src/client/draw/sight.ts`, or drop the `myMarkBox()` argument in `render.ts`.
- **Where:** `docs/mechanisms/heists.md`, "An unseen deed".

### 2026-12-02 · The king's court is next: the throne room gets its people, with a lead of its own

- **Decided by:** orchestrator `session_017WiGzFK6Zg9aJY9eVefuFW`.
- **Instead of asking:** "The throne room's court was held behind the eight things you had not seen; is it time?"
- **Why this way:** an audit of the game as it is on 2026-12-02 reads five of your eight as playable and three partly; the throne room is the first room a player sees and still holds only the king, his throne and three crates, and hitting him calls nobody. Your sixth desired result is "The king who never stops talking, and the freedom to ignore him".
- **To change it:** say "not the court yet" and name what should come first; the lead stops at the next clean point.
- **Where:** `docs/plan/step-6.md`, first section.


### 2026-12-02 · The king's court: who is in it, and how three hours of listening is counted

- **Decided by:** Step 6's lead `session_017WiGzJsaWkZb4z1N4C2zmp`.
- **Instead of asking:** "Which of doc 03's court should the throne room get first, and what counts as listening for the three-hour ending?"
- **Why this way:** doc 03's cast is EXAMPLE; the cheapest three that give "three distractions in 30 seconds" with rules already on `main` are the king himself made a `good` person (hitting him is already odd by the existing rule rows), an armoured-guard champion, and an advisor whose pills can be taken behind his back or, in his sight, start the call (the nonviolent interruption) at a gong. The watch's table for the throne room already exists, so a rung gong brings guards in by the street door. The listening count is the simplest reading of D-033 and the step's "What's decided": it runs while the king is in his own room and any player is there, and any change of mood in that room starts it again; no stillness required, no hint shown; a server restart starts a new world and so a new count.
- **To change it:** the cast is data in `content/placements/throne-room.json` and `content/npcs/`; the length is `listenFor` and the credits' lines are `credits` in `content/audience/royal-audience.json`; what counts as a disturbance is the `audience-listen` system.
- **Where:** `docs/plan/step-6.md`, Briefs; `handoff-prompts/step-6-court.md`.

### 2026-12-02 · The tavern's doorways back to the shortcuts stand on its floor between the pads, and the courtyard's shortcut is beside the camp's doorway
- **Decided by:** builder of `cantina-shortcuts` (Step 26)
- **Instead of asking:** where in the courtyard, and where inside the cantina, the shortcut doors go.
- **Why this way:** inside, every clear stretch of the cantina's floor was a pad, the bell or the street's doorway; a back room past the east gutter was tried and dropped, because walking off the stage puts you back on a pad at any time, so nobody on the stage could reach it. So the doorways stand on the stage between the pads (columns 10, 15, 18, west to east as the shortcuts lie from the castle), and the two tables that stood there and a barrel moved off them (the stools stay, flanking the doorways). In the courtyard, the west end was tried first: a hero walking in from the street stops a pixel short of it, so a slow phone would put them in the doorway on arrival. Column 21, between the quarry's doorway and the camp's, is the one clear tile of ground left that is not kept for something (the trike, the roadblock, the undercroft's future doorway at 15, the gate).
- **To change it:** a letter moved in the room's rows (`content/rooms/courtyard.json`, `cantina.json`); the decor moved back in `content/decor/cantina.json` and `tools/art/props/place.py` if a doorway moves off its column.
- **Where:** `docs/plan/step-26.md`, "Builder notes".

### 2026-12-02 · In the throne room the champion watches from the far balcony, the advisor's pills can be taken behind his back
- **Decided by:** Step 6 builder (the court), `session_017WiGzG1uEzF1z76KkrLAc1`
- **Instead of asking:** where the king's guard and his advisor stand, and whether stealing the advisor's pills can go unnoticed
- **Why this way:** the lead's brief put the champion "by the dais" and gave the pills the advisor as keeper. Measured: anywhere on the dais the champion either stops the king flying west through the window and into the false wall, or is grabbed instead of the king; and a keeper always notices a take of his own goods, so no take could go unseen (doc 03: "if a valuable object is stolen unnoticed, the consequences may only emerge later"). So the champion watches from the low balcony on the far side of the hall, with a sharper eye than the town's guards: beat the king twice and he jumps down, comes to the foot of the dais in a rage and fights you when you come down; and the pills have no keeper. The advisor and his gong are on the high east balcony, out of sight of the floor.
- **To change it:** columns and timings in the throne room's placements file, his sight in the champion's file; give the pills `"keeper": "advisor"` back if a take should always be seen.
- **Where:** `content/placements/throne-room.json` (INTENT notes); `docs/plan/step-6.md`, Handoff notes

### 2026-12-02 · The tavern's doors are named before it is found, and each doorway inside says where it leads
- **Decided by:** orchestrator `session_017WiGzEdFgh1Mmt9Mxxy4zx` (Step 26, brief `cantina-shortcuts-told.md`)
- **Instead of asking:** whether a shortcut into the cantina should look like one before the player has ever been inside, and whether the ways out should carry words.
- **Why this way:** D-087 says the shortcuts "make roster resetting convenient"; a blind look at the live doors could not tell any of them led to the tavern, nor the four ways out apart. A level's name stays hidden until found everywhere else (D-078, deliberate); the cantina alone gets a data flag that shows it from the first minute. Inside, a short shown word above each arch, as data. `DRAFT:` both; the library leaves how shortcuts are discovered OPEN.
- **To change it:** remove the flag from `content/levels/cantina.json` (found-first again); remove or reword the doors' shown words in `content/rooms/cantina.json`.
- **Where:** `handoff-prompts/cantina-shortcuts-told.md`; `docs/plan/step-26.md`, "Briefs".
- **As built** (the builder, 2026-12-02): the flag is `"named": true`; the words are each door's `"label"`. Also: the sign stands on a post on its own arch (`draw/levels.ts`), and no regular's walk stop is a doorway's column (`content/cantina/cantina.json`). Undo: those fields, or revert the commit.

### 2026-12-02 · Standing bad guys get walking beats, as placement data; callers, throwers and the toll pair stay put
- **Decided by:** orchestrator `session_017WiGzEdFgh1Mmt9Mxxy4zx` (Step 24 slice 3, brief `enemies-walk-a-beat.md`)
- **Instead of asking:** whether the bandits who stand still should patrol, and which.
- **Why this way:** the owner wants enemies "to fight and sneak past" and a zero-alarm infiltration that satisfies; the library's confirmed outpost rule names "mixed patrols". 27 of 30 stood on one tile. Callers keep their timed run to the horn, a thrower "looks one way" by Step 24's own goal, the toll pair man a counter. `DRAFT:` every beat.
- **To change it:** a guard's `routine` array in `content/placements/<room>.json` back to `face` and `wait`.
- **Where:** `docs/plan/step-24.md`, "Slice 3: beats".


### 2026-12-02 · During the three-hour credits the king's speech bubble rests; the credits roll once, in a dark band across the middle of the screen
- **Decided by:** Step 6 lead `session_017WiGzJsaWkZb4z1N4C2zmp`, on a blind look at a6485e1; built by builder `session_017WiGzGKNTjkP2weeVxmEVM`
- **Instead of asking:** whether the credits should show in the king's speech bubble, in a roll up the screen, or both.
- **Why this way:** with both, every line showed twice at once, and a roll over the whole view ran across the heroes, the court and the party panel and was cut at the screen's edges: not legible on a phone, which the owner confirmed must hold ("legible pixels"). Changes the lead's earlier choice (2026-12-02, the ribbon shows the credits).
- **To change it:** the band's place, rows and backing are numbers at the top of `drawCredits` in `src/client/draw/audience.ts`; to have the bubble say the credits again, one line in `drawAudience` there.
- **Where:** `docs/mechanisms/royal-audience.md`, "The three-hour ending"; `docs/plan/step-6.md`, Handoff notes.

### 2026-12-02 · The watch reaches a level's bandits by a flat road, not by learning to climb
- **Decided by:** orchestrator `session_017WiGzEdFgh1Mmt9Mxxy4zx` (Step 4, brief `watch-meets-bandits-on-the-road.md`)
- **Instead of asking:** how guards who chase you out of the town should come to fight the bad guys of another level (D-069), when a guard stops at the first step he meets.
- **Why this way:** people never jump or climb so that a hero always has a way out (`docs/deliberate-designs.md`, "People can be outrun and jumped over"; "There is always a way out"). Letting guards climb would take that away everywhere at once. The forest road is flat "so a guard chasing you on foot can follow you all the way" and had nobody on it, so two bandits placed there make the meeting happen with no rule changed. `DRAFT:`.
- **To change it:** delete `content/placements/forest-road.json` and its scenarios; or, if the owner wants guards who climb, that is a new brief in `src/sim/npc`.
- **Where:** `docs/plan/step-4.md`, the brief's section.

