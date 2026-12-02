# Recruits: heroes found in the world and kept

**Reference.** Open before touching `content/roster.json`'s `start`,
`src/sim/roster.ts`, `World.roster`, `content/recruits/`, the `recruit-*`
systems, `src/sim/use/free.ts` or `scripts/checks/step13-roster.ts`.
Written by Step 13's builder (brief `handoff-prompts/loop-rescue.md`,
2026-11-23). Plan: `docs/plan/step-13.md`; `docs/plan/core-loops.md`,
section 4.

## Why it is shaped this way

The owner, after playing (2026-11-23): "There are no ... characters to
unlock". The library: D-007 (a permanently expanding roster discovered in
the world), D-082 (unlocks are permanent, unlike powers), D-083 (every
unlocked hero wanders the cantina), D-084 (swap by tap); doc 05 "Players
begin with a subset". Every roster name is EXAMPLE (E-006): names are data,
ids never change.

## The roster is the world's (push 1)

- **`content/roster.json`**: `characters` is everyone a player could ever
  play, in order; **`start`** (`DRAFT:`) is who a new game has unlocked:
  the canon three and the brawler, so the cantina always has someone to hit
  and to swap (D-085). The check refuses a `start` name outside
  `characters` and a party member outside `start`. Left out, `start` is
  everyone.
- **`World.roster`** (top-level, optional; declared in `src/sim/roster.ts`):
  the character ids unlocked in this game. **`INTENT:` absent means every
  roster character**, so every world from before Step 13 (an old kept game),
  every scenario that does not seed it and every `?room=` world keeps
  everyone. Read it through `unlocked` / `isUnlocked`; write it only
  through `unlock` (it only grows, D-082).
- **Who gets the start list:** `makeWorld` (`src/server/game.ts`), for a
  fresh world that is everyone's kingdom (`main`) or a new kept game.
  `DRAFT:` a `?room=` world (made for checks) gets none, so
  `scripts/checks/step11-cantina.ts` still finds two heroes outside the
  party; a kept game saved before Step 13 has none and keeps everyone.
- **Readers:** `cantina-regulars` makes a regular only for an unlocked hero
  nobody plays (so the swap row only offers them). A page takes the field
  by key with each snapshot and a kept game keeps it, as every top-level
  field (`docs/mechanisms/network.md`, `docs/mechanisms/saves.md`).
- **With three players before any rescue**, the cantina has one regular,
  the brawler: enough to start a brawl and to swap.
- **Scenarios** seed it with `"world": { "roster": [...] }`
  (`docs/mechanisms/scenarios.md`).
- **Proven by:** `step13-start-roster` (a start-list world's cantina has the
  brawler and not the skirmisher; control: the `isUnlocked` guard off, the
  skirmisher wanders) and `scripts/checks/step13-roster.ts` (a real server:
  a new kept game and `main` start with the list on the server and on the
  joining page, a `?room=` world has none; control: the `makeWorld` line
  off).

## The captive (push 2)

- **`content/recruits/<id>.json`** (kind `src/content/kinds/recruits.ts`):
  `character` (a roster character outside `start`, one place each),
  `room`, `tile` (the cage's bottom-left, on solid floor), `w` (tiles
  wide, default 2), `look` / `openLook` (optional; left out, plain drawn
  bars), `hold` (seconds of Use, push 3), `call` (the words), `callEvery`,
  `callFor` (seconds). `DRAFT:` tonight one file, `camp-captive`: the
  skirmisher at the Bandit Camp's columns 32-33, row 10, inside the second
  fighter's look east, just west of the camp's strongbox (column 34, Step
  19's prize), clear of the waves' entry at column 41.
- **The entity** `recruit:<id>` (`INTENT:` a contract once pushed; kept
  games hold it), kind `~thing`, `c.recruit = { id, character, open,
  hold }`, at the cage's bottom-left in pixels. **`INTENT:` a thing, never
  a body**: nothing hits, grabs or throws it, sight never sees it, an
  outpost's `bound` never counts it (`step13-captive-caged`; control: made
  a skirmisher body, the swing hits it).
- **Placed by `populateRoom`** (`placeRecruits`, `src/sim/recruits.ts`),
  like the cantina's entity, so only a world that is made (the server's
  `makeWorld`, a kept game's load, a scenario with `placements`) has one,
  never a page's own world. Not placed when the world's roster names the
  hero (`step13-captive-already-found`). **`DRAFT:` a world with no
  roster of its own (a `?room=` world, a game saved before Step 13) still
  gets the captive**, so the rescue is played there too; freeing them adds
  nobody new there.
- **On screen** (`src/client/draw/recruits.ts`): the captive drawn with
  their own sprite in the cage's middle, facing the viewer, the bars over
  them; every `callEvery` seconds for `callFor`, their call in a bubble
  over the cage, or at the screen's edge (`edgeBark`, the `bark-edge` chip
  with their head) when the cage is off screen. `drawn.recruits = { cages,
  calls }`. **Seen while freed** (brief `yours-in-front` item 2,
  2026-12-02, `DRAFT:`): during a hold, with the page's own hero's box
  over the captive, the captive slides (1 px a frame, `SLIDE_PX`) to the
  side of the cage the hero is not covering, flush with its edge, inside
  its bars still; alone, back to the middle. Once freed, while the swap's
  offer lasts (`c.recruit.offer`, until swapped in or lapsed), the recruit
  is drawn standing `FREED_GAP` (2 px) outside the open cage, west unless
  the freer stands west of its middle, facing the freer: a drawing only,
  no body in the world (before, nothing was drawn of him once the cage
  opened). Each cage's record gains `captive` (his picture as drawn: opaque
  columns, top to feet) and `outside`. e2e facts `rescue-captive-seen` and
  `hidden-recruit-captive-seen` (`captiveVerdict`,
  `scripts/e2e/hidden-recruit.ts`): past a quarter of the hold, his
  picture's middle at least 8 px from the hero's (`HOLD_APART`; inside a
  32 px cage a 22 px captive and a 29 px grappler still share about
  12 px, so he is only partly seen); while freed, the two share at most
  3 px across (`CAPTIVE_OVERLAP`). The cage is `cage-shut` / `cage-open` (P04's barred gate, cut
  by the core-loop art builder, `content/looks/outpost.json`); a recruit
  file without looks gets plain drawn bars (`drawBars`).
- **Which layer a cage is drawn in** (brief `recruit-shown-right`,
  2026-11-25): `render.ts` calls `drawRecruits` twice, `'behind'` just
  before `drawEntities` (it starts the frame's read-out) and `'front'` just
  after. **`INTENT:` an open cage is drawn behind the bodies** (the swap on
  the spot leaves the new hero standing in its tiles, and its posts and
  lintel over them read as a fault). **Since brief `trike-rams-camp-seen`
  item 2 (2026-12-02, `DRAFT:`), a shut cage is drawn behind the bodies
  too**, its captive first and its bars over them: the bars stay over the
  captive, never over a living body (drawn in front, they hid the hero
  holding Use at the cage). The `'front'` pass now draws only the hold's
  gauge, over the bodies. Each entry of `drawn.recruits.cages` says its
  `layer` (always `behind` now). Proven by the e2e facts
  `hidden-recruit-open-cage` (control: one pass after the bodies, as
  before; fails) and `rescue-hold-seen` (mid-hold the shut cage's record
  says `behind` and the hero's box overlaps its tiles; control: the
  commit before, "in the front layer, its bars OVER the hero").

## FREE (push 3)

- **The Use entry `free`** (`src/sim/use/free.ts`, order 150: after the
  door and after a placed thing, so within the strongbox's reach Use still
  takes it; before the bell): a played body, not out cold, whose middle
  is within the cage's width (plus `DRAFT:` 22 px across, 20 px up/down)
  of a shut cage's middle answers word `free` (button: "Free",
  `content/prompts.json`); at an open cage, the freer alone, while the
  offer lasts, `swap` ("Swap in").
- **The hold** (`recruit-free`, order 61, server world only): a fresh
  press starts `c.recruit.hold = { by, ticks }` (`recruit-hold`); each tick
  Use stays held and the arbiter still answers `free` adds one; letting go,
  stepping away or being knocked out empties it (`recruit-let-go`).
  `INTENT:` one holder at a time; a friend's press does not reset it. Full
  at the recruit file's `hold` seconds (`DRAFT:` 2.2 s, a little less than
  the fighter's 3 s look west, leaving the slowest hero, waiting just out
  of his sight east of the strongbox, a few tenths to spare): the cage opens for good, `unlock` (the
  roster grows, D-082), event **`recruited { recruit, character, by,
  player, added }`** (`added` false in a world with no roster of its own),
  and the deed `free` (`did`) where any watcher may see it
  (`content/rules/rescue.json`: odd in a bad guy's eyes, weight 2).
- **Swap on the spot:** for `DRAFT:` 5 s (`c.recruit.offer`), a fresh
  press of Use there by the freer swaps the hero in on the freer's own
  slot through the cantina's own `swap` (`systems/cantina-swap.ts`,
  exported): the `become` effect, `cantina-swap`. Ignored, the hero goes
  to the cantina, where `cantina-regulars` now makes them a regular.
- **On a phone:** the gauge is a bar over the cage (`t-no-numbers`), from
  `c.recruit.hold` on the camp's entity; `recruited` is a world event, so
  every page in the world, any room, queues a banner "<name> joins!"
  (`draw/banner.ts`; `<name>` is the character file's `name`, data: `DRAFT:`
  the role word alone, "Hauler joins!", decisions-log 2026-11-25 "Shown
  names"), with the new face flashing at the banner's left end (brief
  `trike-rams-camp-seen` item 3, `DRAFT:`; before, a dark square over the
  plate's right end hid the last friend's face and hearts): the banner's
  `picture` (`drawFlash`: the `hud-face-<kind>` look at one art pixel to one,
  16 px, in a well with a 1 px edge blinking gold and ink every 8 frames),
  up exactly as long as the banner; `drawn.recruits.flashFace`
  names the look drawn, null for the colour-square fallback, and
  `drawn.recruits.flashBox` its box (facts `rescue-face-in-banner`,
  `hidden-recruit-face-in-banner`: inside the banner's box, over no part of
  the plate's, on every frame it is drawn) and plays the fanfare (`content/sounds/recruited.json`,
  the approved pack's `secret_found_chime.wav`); `World.roster` reaches
  every page by key.
- **Caught:** the fighter who sees a hero at the cage comes at them; his
  blows knock the hero off the cage and the hold empties
  (`step13-free-watched`). Measured: seeing alone starts no call in this
  camp (only the lookout calls, at the far west), so the control is the
  blow and the broken hold, not a call (decisions-log "Step 13: FREE").
- **Proven by:** `step13-free-unseen` (freed unseen in fighter 2's look
  west, no witness, no call; swapped in on the spot), `step13-free-watched`
  (its control: begun while he faces it), `step13-hold-let-go` (control:
  the hold kept on let-go, the second press frees), `step13-new-game-roster`
  (the cantina gains the skirmisher's regular on the rescue; control: no
  hold, none), `scripts/checks/step13-roster.ts` (two connections in a kept
  game; control: `unlock` adding nothing), `step13-camp-cage-knocked-off`
  (in the cage's middle, the second fighter strikes and the hold breaks) and
  `step13-camp-cage-thrown-first` (him grabbed and thrown first: freed; each
  the other's control), and the e2e facts `rescue-cage`, `rescue-plate`,
  `rescue-banner` and `rescue-open-cage` (`scripts/e2e/rescue.ts`: the
  camp's twin of the hidden recruit's banner and open-cage facts, freed by
  touch after the same grab and throw; control `E2E_TOUCH_BREAK=interact`).
  An e2e reads the camp's people from `drawn.entities`:
  `window.irreverents.world` is the page's first world object, which later
  snapshots replace, so the camp's people are never in it (the page's own
  hero is, and moving it there moves the hero).

## Their reach (push 4)

- **The skirmisher's second jump**, by data: the verb `flap` in
  `content/characters/skirmisher.json` and `flapSpeed` 300, `flaps` 1 in
  its `content/tuning.json` section (`DRAFT:`). Measured
  (`step13-free-unseen`): from the camp floor, a jump and a flap near its
  top rise to about 97 px (feet at y 79 over the floor's 176), clearing the
  ledge (80 px) by about 17; without the flap the jump tops out about 49 px
  up (control: `flaps` 0, the hero is seen, a call starts, they never
  leave). No `step11-*` scenario changed (a regular's jump in the cantina
  may now flap; all 21 stay green).
- **Places it opens** (read from the rooms' tiles, not driven: a surface
  64-80 px over the floor below it with no step within three columns):
  the castle street's high ledges at columns 25-27 (rows 3 and 7), and the
  quarry tower's shaft at column 4 (ledges every four rows, 7 to 23). Also
  the camp's ledge from the floor, which the rescue's way out uses.

## The hidden recruit (handoff-prompts/hidden-recruit.md, 2026-11-24)

- **The hauler** (`content/characters/hauler.json`, a `hauler` tuning section, P04 cantina sheet row 1 cut by `hauler()` in `tools/art/cast/cut3.py`): a strong mover whose one difference is `liftStrength` 500, above every hero and above Brawn's 420. `DRAFT:` the rest near the grappler's. In `roster.characters`, not in `start`; a cantina pattern and 5 hearts.
- **Where:** `content/recruits/cave-captive.json`, caged at the quarry cave's [7, 12]. The cave is its own (hidden) room, so the cage and the call are drawn only inside it: nothing in the pit points at the secret (e2e `hidden-recruit-not-shown`). Reached by walking west through the pit's painted wall. Freed and swapped exactly as the camp's captive (FREE above).
- **The stage:** the quarry is a stage, and `restoreStage` leaves `recruit:*` entities alone: beaten there, a shut cage stays one shut cage, an opened one stays open (`step13-hauler-cave-put-back`, `-freed`).
- **Pays at once:** she lifts the forest's boulder (300) with no power (`step13-hauler-lifts-the-boulder`).
- **The trap:** a sixth roster hero is a sixth cantina regular in any world with no roster seeded; a cantina scenario that counts regulars seeds `"world": { "roster": [...] }` (11 were seeded with the five when she landed).
- **Not shown early:** in a new game's world (the roster's `start`) she is no cantina regular and not in the party while caged; freed, she wanders the cantina from the next tick, and swapped in she is on the plate (`step13-hauler-new-game-cantina`; e2e `hidden-recruit-not-early`, `-cantina`, `-plate`, run in a new kept game made by the start screen's New game, because a `?room=` world has everyone).
- **Where to stand to free her:** the cage's reach is the body's middle within 22 px of the cage's middle across (src/sim/use/free.ts), so a body flush against the cage's side is just outside it and the Use button says nothing; inside the cage it says FREE. By touch at 150 ms each way, a hold from the cage's middle freed her 10 of 10 (2026-11-25); from its east edge (the body's middle at 157 px), 0.
- **Proven by:** `step13-hauler-freed-in-the-cave`, `step13-hauler-lifts-the-boulder`, `step13-hauler-cave-put-back`, `step13-hauler-cave-put-back-freed`, `step13-hauler-new-game-cantina`, e2e `hidden-recruit-not-shown`, `hidden-recruit-cave`, `hidden-recruit-not-early`, `hidden-recruit-freed` (a touch hold), `hidden-recruit-cantina`, `hidden-recruit-plate` (`scripts/e2e/hidden-recruit.ts`).

## A recruit's face (brief recruit-shown-right, 2026-11-25)

- **Every roster hero needs a `hud-face-<id>` look**, or the party plate
  and the "joins!" flash fall back to a square of the character's colour
  (`src/client/draw/hud.ts`, `face()`; `drawFlash` in `draw/recruits.ts`). The e2e fact
  `hidden-recruit-face` fails on any `roster.characters` id without one,
  so a new recruit without a face is caught by the check
  (`drawn.hud.faces[].cut` says whether a plate face was its cut look).
- **How one is made:** cut from the hero's own sheet, the first idle frame,
  by `tools/art/props/drive.py` `hud_face()`: add the head's box in that
  frame to `HEAD` (`drive.py`), a key to `FACES`
  (`tools/art/props/round3.py`, which make.py iterates for the face row;
  its 12 x 12 drawing is only a fallback), and re-run
  `python3 -I tools/art/props/make.py`. That rewrites `assets/ui/hud.png`
  and `content/looks/ui.json` together; compare every existing rectangle's
  pixels before and after (a sixth face fit the face row's 96 px, so
  nothing else moved). The make also rewrites `content/decor/*.json`;
  on 2026-11-25 it re-placed four rooms' decor (the rooms changed after
  the last decor run), which the recruit's builder reverted as outside
  the brief. The hauler's box is `(15, 24, 35, 40)`, `DRAFT:`.
- **The six heroes' shown names** are the role word alone (`DRAFT:`, ids
  unchanged): proven by `hidden-recruit-banner` (the banner reads
  `<name> joins!` with no "Graybox"; control: the old names, fails).
