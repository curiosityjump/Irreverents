# The network layer: two people in one world

**Reference.** Open before touching `src/net/`, `src/server/game.ts`,
`content/net.json`, the frame loop or debug object in
`src/client/main.ts`, `scripts/e2e.ts` or `scripts/checks/together.ts`.
Written by Step 1 Gate 2 (2026-11-23).

## Why it is shaped this way

The owner's standard is "superb movement", and a round trip to the live
server measured about 110 ms. So **each player's own character is
simulated on their own device** and only reported; the server holds each
world, simulates everything that is not a player's own character, and
sends every page the whole world (`docs/plan/step-1.md`, "What's
decided"). It is for friends: the server does not distrust a page.

**The one rule later steps rely on: the layer replicates the simulation's
state generically.** Nothing in `src/net/` or `src/server/game.ts` names a
kind of entity, a verb or a component. A page reports its whole `Entity`;
the server sends the whole `World`. Adding an NPC, an object or a
component needs no network code (`scripts/checks/together.ts` proves it
with a throwaway entity kind on every `npm run check`).

## The pieces

- **`src/net/`** is a pure layer (no DOM, no Node, no clock of its own;
  `npm run check` enforces it) so the browser and the headless check run
  the same code. `protocol.ts`: the messages.
  `client.ts`: one player's end. `smooth.ts`: how remote characters are
  drawn.
- **`src/server/game.ts`**: `attachGame(httpServer, …)`: worlds, players,
  the tick, snapshots. **`makeWorld`** there is the one place a world is
  created (`createWorld` + `populateRoom`), and **`onEvents`** the one
  place the server receives each tick's events from `step()`: add to
  those two for anything a new world must start with or the server must
  do about an event (Step 7's stored records). Check hooks (Step 22,
  `DRAFT:`): with `GameOptions.checkHooks` (`IRREVERENTS_CHECK_HOOKS=1`,
  set only by `scripts/e2e.ts`'s and `scripts/e2e/escalation.ts`'s own
  servers, never on Railway) a world named
  `e2e-hearts-low-…` starts with the party on its last heart; anywhere else
  that name is an ordinary private world. And (brief found-in-a-pile) a
  saved world carrying `checkSpawn: {room, x, feet}` (written only by
  `escalation.ts`) starts a fresh joiner there (`placeForCheck`); without
  the hooks the field does nothing (fact `escalation-check-spawn-gated`).
- **`content/net.json`** (`src/content/kinds/net.ts`): every rate and
  timeout, and the graybox player colours. All `DRAFT:`.
- **Messages** (JSON text over one WebSocket at `/ws`; `DRAFT:`):
  page → server `join`, `me` (own entity, held input, own tick count, 30 a
  second; the server copies each input field by field in `cleanInput`
  (`src/server/game.ts`) and drops anything else, so a new `Input` field
  needs a line there: Step 11 added `tap`, a tap on the game view), `ping`, `bye`; server → page `welcome`, `snap` (the world, 20 a
  second, with the simulation's events since the last one), `fx` (an
  effect), `pong`; and page → server `ack`. Step 2 added `tune` (page →
  server, only from a `?tune` page) and `tuning` (server → page: the
  world's tuning numbers); `docs/mechanisms/tuning-panel.md`. Step 17
  added `gone` (server → page: this world was set aside after it threw,
  or is a kept game set aside earlier; the page stops reconnecting, its
  status becomes `gone`, and it shows the reason and the way back to the
  start screen; `docs/mechanisms/saves.md`, "A world that throws").
  Measured with two players and
  the start room's placed bodies: a page sends about 10 kB/s and receives
  a few tens of kB/s (the e2e `rate` fact prints it). A page is sent every
  player, and everything else **in the content room its own character is
  in**, whole in every snapshot even when it has not moved: the first
  thing to trim.
- **Worlds.** Opening the address shows the start screen (Step 17,
  `docs/mechanisms/saves.md`), whose "Everyone's kingdom" is the world
  `main`, shared by everyone; `?room=<name>` skips the start screen and is
  another, separate world (`?room=game-ABCD` names a kept game's world,
  so it joins that game, saved and loaded like any game, without the start
  screen; `DRAFT:` allowed on purpose). A private world is forgotten
  when its last player is gone; **`main` never is** while the server runs
  (what was done to its rooms stays done, D-077). A world named
  `game-<CODE>` is a kept game (Step 17, `docs/mechanisms/saves.md`):
  saved before it is forgotten, and built from that save in `makeWorld`.
- **The whole `World` is replicated, not only `entities`.** Every other
  top-level field (`rooms`: a gate open, a wall broken; whatever a step
  adds next) is the server's, sent in every snapshot and copied by key
  into each page's own world, so the page's local step and its drawing
  use the server's room state. No list of names anywhere. The local
  step then rewrites it every tick with only the page's own body in it,
  so `heardRooms()` keeps the newest snapshot's `rooms` untouched; the
  plates are drawn from both (Step 3, `src/client/draw/room-parts.ts`).
- **How a player's own actions reach what the server simulates:** every
  report carries the body's whole state *and one input per simulation
  tick since the last report* (`is`). The server gives `step()` one of
  those per server tick, and runs every system and the player's own verbs
  over its copy of that body, so a plate is pressed, a dummy hit, a thing
  picked up there. A tap shorter than a report is seen exactly once.
- **Who owns which part of a player's entity** (`INTENT:` at `adopt` in
  `src/server/game.ts`). The **page** owns the body's motion and
  identity: every top-level field (`x`, `y`, speeds, `facing`,
  `onGround`, `room`, `kind`). The **server** owns its copy of `c` (the
  per-verb and per-system state): taken from the page on joining, then
  advanced only by the server's own `step()`. So what a server-run system
  writes on a player (`c.interact`, a press already seen) survives every
  report, and other pages see the server's `c`. The server's step never
  moves a player's copy except by an effect. **The one exception** is
  `kind` when it names a party member another player of the world
  already plays: `refuseTaken` keeps the member the server had (a page
  rejoining after its character was removed gets the first free one) and
  sends the page `become` back (`docs/mechanisms/party-and-switching.md`,
  "Two players, one member"; `scripts/checks/switch-taken.ts`).

## Effects: the world moving a player's character

The contract for Steps 2 and 3 is `docs/architecture.md`, "Effects on a
player" (`src/sim/effects.ts`: `emitEffect`, kinds `push`, `hold`,
`release`, `move`, and Step 11's `become`: the character changes kind
where it stands, a cantina swap; the page takes the server's copy, kind
included, like any non-push effect; and Step 9's `power`: the power the
character holds, which travels this way because the page never gets the
server's `c` for its own character, `docs/mechanisms/powers.md`; and Step 23's
`weapon`, the weapon in hand, the same way for the same reason,
`docs/mechanisms/weapons.md`). How the layer delivers one:

- A character a page owns is a **puppet** on the server: its state there
  is the page's latest report, put back after every tick. The server
  still steps the whole world with that character in it and its player's
  reported input, so anything simulated there can see it and act on it.
- When the server's step emits an `effect` on a player's character, the
  server sends that page `fx` (a growing id, the effect, and the server's
  copy of the character just after it) and keeps it as *pending*, resent
  every 300 ms (`DRAFT:`) until the page answers `ack`. The page applies
  an id once and acknowledges every copy.
- **While a character is held, or has a pending effect, the server's word
  wins:** the page's reports of it are set aside and it is simulated on
  the server (with the player's input, so "press jump to break free"
  works there). A held page stops simulating its character and follows
  the server's copy from the snapshots. Once free and acknowledged, the
  page's own simulation is the truth again.
- A `push` is applied to the character where the page has it (no visible
  jump); any other effect makes the page take the server's copy.

Proven on every `npm run check` (`scripts/checks/together.ts`): a
throwaway system pushes player b with `emitEffect`; the first copy is
dropped on the way; b is still pushed exactly once, the server hears the
acknowledgement, and b's own device is in charge again afterwards.

Known limits (`DRAFT:`), for whoever builds combat and doors:

- **`push`, `hold` and `release` have been run across two pages**
  (a grab, a break-free and a throw of a friend: the `t-*` and `s-*`
  facts of `npm run e2e`, `docs/mechanisms/combat-and-impact.md`,
  "Across two phones"). `move` has been run across two connections by
  headless clients (`scripts/checks/step11-cantina.ts`: a player launched
  out of the cantina is put back on a pad, acknowledged, and runs from
  there on their own page); not yet in a browser.
- A page's local world holds **only its own character**. A verb that must
  see others' bodies *on the page* does not. Two exceptions: a hit, only for
  drawing (below, "Predicted hits"), and the page's own character meeting
  bodies while it flies (below, "A flying own character"). The server's copy of each verb does see everyone.
  The place to widen is the local world in `src/net/client.ts`. Which
  party members the others play does reach it, as a list: `world.taken`,
  the kinds of every other player in each snapshot, which `memberTaken`
  counts (so the page's `switch` and cantina swap skip a friend's member).
  It is a list, not bodies: no local system can move or hit a friend.
- **A page does not get the server's `c` for its own character** (it keeps
  simulating with its own), so something only the server's copy knows
  (what this player is carrying, say) is not on the player's own entity
  on their own page; read it from the other entity involved, which does
  arrive. `kind` is the page's: a `switch` is decided on the page.
  A blow is the exception that proves it: `feel` copies just the beat,
  the flight and the impact from the push's server copy ("A blow on your
  own hero", below).
- A change made to a player's entity **without** `emitEffect` is undone
  by the puppet rule on the next tick.
- The server's events for puppets (`landed` and such) are the server's
  view, forwarded in `snap.ev`; nothing reads them yet.

## Predicted hits (Step 5, `DRAFT:`; `src/net/predict.ts`)

The owner, playing on a phone: "Big delay between swing and actual
impact." The page simulates only its own hero, so what that hero hit used
to answer a round trip late. Measured in `npm run e2e` (fact `hit-*`, a
phone page with 150 ms added each way): **before**, the star after 716 ms
and the crate moving after 833 ms; **after**, the star after 103 to 136 ms
and the crate moving after 251 to 283 ms (grappler: wind-up 100 ms, a beat
of 8 ticks held for 9).

- **When.** After each local tick, if the page's own `c.attack` is in
  `strike` on that tick (the verb tested for hits then), the predictor
  runs **the verb's own `strikeTick`** (`src/sim/verbs/attack.ts`,
  exported for this) in a scratch world. That world holds a copy of the
  hero and copies of the bodies in its room **as this page draws them**
  (smoothed, about 100 ms old). The same test is then run twice more, with
  each body **where the server should have it** when the swing reaches it
  (`smoother.ahead`: its newest state, moved on at the pace of its last two
  states by a round trip, a report's wait and a snapshot's wait), and twice
  that far on. Only a body hit in all three is predicted; a body walking out
  of reach is left to the server's hit, as before. A false hit costs more
  than a late one. The first version tested only the drawn place: on live a
  guard walking away behind the hero was drawn knocked 250 px, then eased
  back, and Step 18's `fight-back` counted that as a blow. On live the
  server ran the swing about 300 ms after the page did, its input queue
  adding to the trip; one look-ahead alone still missed it. Each swing hits each
  body once, as in the verb. A press while a drawn body is held by the hero is a throw on the
  server, so nothing is predicted then.
- **Its numbers** are the hero's through `numbersOf` (`src/sim/powers.ts`), as
  the verb reads them (Step 23): a held weapon's reach and strength, and a
  held power's, are predicted too. Before Step 23 it read the plain tuning
  set, so a held power's hit was not predicted.
- **The loan.** A struck body is lent to the page: a copy carrying the
  verb's own stamps on the page's clock (`c.lastHit`, `c.beat`,
  `c.impact`; `c.stunned`, `c.flying`). Every local tick it is stepped by
  the simulation's own flight systems (`combat-clock`, `impact-before`,
  `physics`, `impact-walls`, `impact-bodies`, `combat-rest`, `body-stun`),
  among copies of the bodies around it so it bounces off them as on the
  server. Never a verb, and never an NPC system. `client.others()`
  returns that copy in place of the smoothed one, marked `c.predicted`
  (page-only). Drawing needs nothing new: the star, flash, hurt frame,
  dust and shake come from the stamps as before. The actors lane's
  cosmetic star (`predictHits` in `draw/impact.ts`) stands down while this
  is on (`draw/entities.ts`).
- **Handing back** (`INTENT:` the page never owns another body). The
  server's hit is seen when the drawn copy's `c.lastHit` is by this player
  and newer than at the loan. Once both the copy and the server's body
  have come to rest, the drawn body eases into the server's position over
  `predictBlendMs`, never faster than `remoteMaxSpeed`. If the server has
  not hit it within `predictHitMs` (a friend took it, it had moved), it
  eases back the same way. Something holding it, or it leaving the room,
  ends the loan at once. A loan never lasts more than 4 s. For about 3 s
  afterwards the server's copy of the same hit is not drawn as a second
  star.
- **A throw** (push 2): on a press the page's own attack verb accepts while
  a drawn body is held by its hero, the page runs the simulation's own
  `throwCarried` on copies of the two. The thrown body is lent the same
  way: the server's copy still being held by this player is no reason to
  end the loan, and its `c.effect.heldBy` is dropped from the drawn copy so
  drawing does not put it back in the hands. It is confirmed when the
  server's copy is let go and flying, thrown by this player. The page's own
  verb then winds up a swing it does not know is a throw; no hit is
  predicted for that swing. Measured (`throw-leaves`, 150 ms added each
  way): the crate is drawn leaving the hands 17–18 ms after the press,
  566 ms with prediction off. The predicted flight and the server's ended
  3 px apart, eased over. The grab's lift is not predicted yet: the page
  still waits for the server to show a body picked up.
- **A player's body** (a brawl): only the star and the beat are drawn on
  it. Its position stays the server's, because its own page owns it.
- **Counters:** `window.irreverents.net.hits` holds `predicted`,
  `confirmed` (the server's hit seen) and `easedBack` (never seen).
  `fight-back` against the live server, with this page's bundle swapped in
  through a Playwright route, ran 3 of 3 with every predicted hit confirmed.
- **Switch:** `content/net.json` `predictHitMs` 0 turns it off. The e2e
  control `E2E_NO_PREDICT=1` does that on the hitter's page, and `hit-star`
  and `hit-moves` fail (716 ms and 833 ms).
- **The check** (`scripts/e2e/hit-lands.ts`): the hitter's first frame
  with a new impact on the crate (`drawn.impacts`, which the frame loop
  fills from the bodies it drew) must come by wind-up + 50 ms, and its
  first frame with the crate 4 px away by wind-up + the beat as held +
  50 ms. The watcher (no added delay) draws the server's hit as before
  (about 700 ms). Once still, both pages draw the crate 0.0 px apart.
- **Not done:** a grab's lift is still a round trip on the hitter's
  screen (brief item 3), and `interpDelayMs` is untried at 66 (item 4). Not verified: the ease back when the server disagrees, and a
  brawl hit on a friend. Both are only reasoned.

## A flying own character (Step 5, "Thrown friend", `DRAFT:`; `src/net/flight.ts`)

A friend thrown into a crate bounced off it on the thrower's phone (the
predicted throw steps the flight among the bodies that page draws) and
sailed through it on their own (whose local world holds only them), when
the server missed the meeting: it knows the friend's body only from their
reports, 30 a second, and a body about 10 px wide crossing a crate between
two of them is never seen overlapping it. Now:

- **The page meets what it draws.** After each local tick in which its own
  character is flying (and prediction is on, `predictHitMs` > 0),
  `meetDrawn` runs the simulation's own `impact-bodies` once more, on the
  character itself and copies of the bodies as this page draws them
  (`others()`, lent bodies where the page has them). The copies never fly
  there, so only the own character can be the one that meets (a body
  flying *into* it stays the server's push, as before), and nothing is
  worn (the server's copy wears it; a flatten comes as an effect). What
  happens to the copies is thrown away.
- **The server meets it too** (`INTENT:` in `meetDrawn`). The simulation
  stops a body in a held beat (speed 0, the bounce kept in `c.beat`) and
  nothing reads its speed until the beat ends, so the page keeps the speed
  it met at through the beat. Its reports then show the character over the
  crate at that speed for the whole beat, and the server's own
  `impact-bodies` meets the same crate the same way: the crate is knocked
  on the server, so on every screen.
- **The echo is set aside** (`echoes` in `src/net/client.ts`, `INTENT:`).
  The server's push for that meeting (and its push when its beat ends)
  would bounce the character a second time, a round trip after the first.
  A push with no new flight (`fly`) whose server copy last met a body this
  page met itself in the last 2.5 s (`ECHO_MS`, `DRAFT:`) is acknowledged
  and not applied. Any other effect, or a push starting a new flight,
  clears the list.
- **The server met it first** (`metFirst` in `src/net/client.ts`,
  `DRAFT:`). A thrown friend's flight is the server's until their page
  has the throw (an effect, a one-way trip later), so a body close ahead
  is often met there first. That push stopped the character short of the
  body, in the air, and the server's bounce came after it had landed: no
  bounce on its own screen (26 of 60 throws from 29 px). Now a push
  carrying the server's held beat, for a body this page's flight has not
  met, is taken whole: where the server had the character, its beat, the
  body added to its `met`. The page bounces itself when the beat ends, and
  the server's push then is an echo. The character is drawn a step on
  (the one-way trip's worth of flight) when it is taken.
- **Counters:** `window.irreverents.net.met` (bodies met this way),
  `.metFirst` (meetings taken from the server) and `.echoes` (pushes set
  aside).
- **Measured** with `scripts/throw-runs.ts` (B thrown into the throne
  room's heavy crate, both pages' resting place compared;
  `docs/plan/step-5.md`, "Thrown friend").
- **Not done:** a body flying into a player who is not flying is still
  only the server's push; a wall the server's copy hits after a crate in
  the same flight is also taken as an echo (the page bounces off walls
  itself, so that is the same bounce).

## Two snapshots in one frame (`INTENT:` in `src/net/client.ts`, `latestRead`)

The page's watchers (the GAME OVER card, STAGE CLEARED, banners, poofs,
sounds: `src/client/main.ts`'s frame) read `net.latest()` once a frame
and tell a new snapshot by the object's identity. Two snapshots can land
inside one frame; when `latest` was simply replaced, the first one's
events were never seen (measured 2026-11-24: 1 run of 20 of
`hearts-game-over` alone, the socket heard `game-over-coming`, no frame
drew the card). Now a snapshot arriving while the last is unread adds its
events after that one's, in a new object; `latest()` marks it read. So
every snapshot's events reach every watcher once, in order. Exactly once:
the server sends each tick's events in one snapshot only (`stepAndSend`
empties `gw.events`), a reconnect brings only snapshots made after it,
and a snapshot whose tick is not newer than the last one's (a resent
copy) adds nothing; a `welcome` forgets that tick, since a restarted
server counts from 0. `DRAFT:` unread events more than 60 server ticks
older than the newest snapshot are let go, so a tab whose frames stopped
(hidden) does not come back to a burst of old news. Fact
`snaps-one-frame` (`scripts/e2e/snaps-one-frame.ts`): a page whose socket
is wrapped hands two snapshots over in one task, the first carrying GAME
OVER and a clean getaway; the card, the banner and both sounds are drawn,
a resent copy is announced once, and after a cut the page draws a new
pair once. Its control is the pre-change client: nothing drawn.

## A blow on your own hero (`INTENT:` in `src/net/client.ts`, `feel`)

A blow on a player's character is a `push` effect (`fx`), and every `fx`
message carries the server's copy of the character (`m.e`), with its `c`.
The page still never takes that `c` whole ("A page does not get the
server's `c`"); `feel` copies the three things the drawing needs, only
on a push this page applies (or takes as "met first"):

- **the held beat**, its ticks only (`c.beat` with no speed): the hero
  holds still and is drawn `hurt` at once, and its flight lasts through
  the beat as on the server (`combat-rest` skips a body in its beat). With
  no speed the beat ends here with no push of its own; the server's closing
  push brings the speed, as before, so nothing hops twice.
- **the flight**, when the closing push (which carries no `fly`) finds this
  page's flight already over: the server's copy is still flying, so the
  hop is drawn `hurt` or tumbling, not jumping and falling.
- **the blow's impact** (`c.impact`), when newer than the last one felt,
  stamped with this page's tick and moved to where this page has the hero:
  the flash, the dust and the shake are drawn on it. `DRAFT:` every blow on
  a hero flashes, however light (`src/client/draw/sprites.ts`, `strong`).

Before, on the struck player's own page the impact push set `c.flying` on
a body already at rest (gone the next tick, before any frame drew it), the
beat's closing push drew the hop in the jump and fall frames, and no
impact was ever drawn. Fact `struck-own` (`scripts/e2e/struck-own.ts`): a
phone page with 150 ms added each way, struck in a cantina brawl; from the
server's push for each blow (heard by the script before the delay), the
page drew its hero hurt and the impact within one round trip plus a frame
(measured about 155 ms each). Control: the pre-change client: never.
During the beat and the hop the hero cannot steer, as on the server.

## Smoothing

Remote entities are drawn `interpDelayMs` (100) in the past, between two
states that have arrived, **each on its own simulator's clock**: a
player's character is stamped with its page's tick count, anything else
with the server's tick. A late packet never teleports a character: it is
held at its newest state and then travels at most `remoteMaxSpeed`.
Changing content room is the one jump allowed.

## Coming back (`INTENT:` in `src/net/client.ts` and `src/client/main.ts`)

"There is always a way out; waiting may be a cost, being stuck may not."
Whatever ends the socket, the page retries by itself for ever (250 ms,
doubling to 4 s), through the minute or so of errors a deploy causes; the
player keeps moving locally and the screen says "Reconnecting…". An open socket silent for `silenceMs` counts as dead; a socket
not yet open is given `CONNECT_MS` (10 s, `DRAFT:`, in `src/net/client.ts`)
instead, because after many failed tries Chromium holds each new WebSocket
back before dialling, by a delay that grows to about 1-5 s; at 3 s the page
killed its own tries while the browser held them and could stay
"Reconnecting…" with the server back (the Step 5 `h1`/`h2` flake,
`docs/plan/step-5.md`, "Flakes"). A tab
shown again after being hidden that long, the `online` event and a
restore from the back/forward cache all drop the socket and retry at
once.

**A deploy restarts the server.** The server writes its commit into the
page it serves (`<meta name="build">`, replaced in `src/server/main.ts`);
every `welcome` carries the server's commit. When they differ the page
reloads **once**, remembering the commit it reloaded for, so it can never
loop, and only after fetching itself successfully, so it never reloads
into an error page.

## A page that went away (`away`, Step 5, `DRAFT:`)

A player's character whose page is not there is drawn **away** on
everyone else's screen: dimmed, three small dots above its head
(`src/client/draw/away.ts`, its own layer in `render.ts`). The server
decides it in one place, every tick (`tickWorld` in `src/server/game.ts`):
away while the socket is closed (until `staleSeconds` removes the
character, as before) or while nothing has come from the page for
`AWAY_SILENCE_MS` (2.5 s; a locked phone keeps its socket open for a
while). It is `away: true` on the server's own `c.net` component beside
`slot` (additive), so every snapshot carries it with no network code; it
goes when the page reports again. A tab closed on purpose still says
`bye` and is removed at once. `drawn.entities[].away` records it for the
checks. e2e fact `away` (`scripts/e2e/away.ts`): a routed socket is cut
with no goodbye and kept from coming back; the other page draws away
within 2 s (measured 162 ms), here again once let back, removed after
`staleSeconds` (that last wait is skipped in `check:live`). Control
watched to fail: the server never marking anyone away.

## The page shell (`src/client/shell.ts`, `index.html`)

- The canvas is 320×180, sized in **device** pixels to a whole multiple.
- **Sideways on a touch screen** the controls sit in the bars beside the
  view; the view gives up one step of scale when that is what makes them
  fit (5× to 4× on an iPhone 14).
- **On a 16:9 phone** (iPhone SE 2/3, 6/7/8 and Plus) there are no bars,
  so the controls sit over the view (`DRAFT:`; `shell.ts` sets
  `#touch.over`): the touch area is 60 px (the stick 136×64) and they
  hug the bottom corners. The camera keeping the player clear of them is
  not built.
- **What a control paints** is small and its touch area large,
  everywhere: its picture, or with no picture a faint label (the stick:
  two arrows); a press lights it under the thumb. The pictures are the
  delivered U08-01 art, copied to `assets/ui/touch/` as 48×24 strips
  (normal, pressed); since 2026-11-24 a same-named strip in
  `assets/ui/touch/p07/` (the P07 re-cut) is drawn first when it exists
  (`SET` in `touch.ts`; `docs/mechanisms/phone-shell-look.md`). Which action shows which is data: the optional
  `icon` on the action file; the stick's two are named in `touch.ts`. A
  picture is drawn at a whole number of device pixels per art pixel
  (`INTENT:` in `shell.ts`), as a background on a child that takes no
  touches (an `<img>` under a finger starts a drag on iPhone Safari). It
  is applied only once it has loaded, so a missing file leaves the label.
- **Upright** (`INTENT:` there is always a way out: rotation lock) the
  view is across the top, the controls below, with one dismissible line.
- The touch layer builds one button per file in `content/actions/`
  (`data-action`), and the stick (`data-stick`).

## What goes wrong on a real iPhone (`GET /debug/errors`)

Nobody here can run Safari, so the page tells the server what went wrong
and anyone can read it:

    curl -s https://irreverents-production.up.railway.app/debug/errors

answers `{ commit, startedAt, received, kept, errors: [...] }`, oldest
first. Each report: `at` (server time), `kind`, `message`, `stack`,
`build` (the commit that served the page; compare with `commit`),
`screen` (`w`, `h`, `dpr`), `upright`, `ua`. `/healthz` carries the
count as `errors`.

- **Kinds:** `error` (uncaught), `rejection` (a promise nobody caught),
  `load` (a script, image or stylesheet that did not load, the button
  pictures included), `socket` (no connection for 20 s with the page in
  view; once per outage, `DRAFT:`), and `server` (Step 17: the server's
  own line, `ErrorLog.note`: a saved game loaded without what no longer
  fits, or a world set aside after it threw; `docs/mechanisms/saves.md`).
- **The reporter is the first script in `index.html`**, inline and in old
  syntax (`INTENT:`): it must work when `game.js` fails to load or to
  parse, which on an older iOS is the likeliest way to get a blank
  screen. `src/client/report.ts` is how the bundle sends a line through it.
- **`INTENT:` no personal data** (`src/server/errors.ts`): no player id,
  name, room or address. The page cuts everything after a `?` from every
  string (the room is in the address); the server keeps only the named
  fields and never reads who sent it.
- **Limits** (`DRAFT:`): 20 reports per page load, bodies over 4 kB
  refused, 120 a minute from everyone, the newest 200 kept **in memory**:
  a deploy empties it, so read it before pushing code.
- A report can only arrive if plain requests get through; a phone with
  no network at all reports nothing.
- e2e fact `errors-reach-us` (`scripts/e2e/errors.ts`, also in
  `check:live`, so the live list holds three lines marked
  `scripted-check-…` after each run): a page throws, drops a rejection
  and asks for a missing image; all three are listed with the page's
  build and screen, no other fields, and neither the player id nor the
  room. Control watched to fail: the reporter not installed (0 of 3).

## The debug object, and the checks that read it

`window.irreverents` (read-only by convention): `content`, `world` (the
local world; set once play starts, after the start screen), `player`,
`worldName` (`''` until then), `builtFrom`, `start` (Step 17: what the
start screen shows, `src/client/start.ts`; absent in a `?room=` world),
`net` (counters:
`connects`, `rttMs`, messages and bytes, `effects`, `tunesOut`,
`tuningsIn`) and **`drawn`**,
which the frame loop fills each frame with what it just put on screen:
`entities` (`id`, `player`, `kind`, `x`,`y` as read, `px`,`py` the pixel
drawn, `color`, `mine`; Step 5 added `state`, the animation state it was
drawn in, and `out`, knocked out as the page has it: `scripts/e2e/knocked-out.ts`), `me`, `room`, `camera` (Step 5: after the lean; `lean` says how far and why, `rendering-world.md`), `scale`, `status`,
`statusText`, `touchControls`, `upright`, `hint`. Nothing in the game reads
it back. **Checks assert on `drawn`, never on server state.**

- **`npm run e2e`** (`scripts/e2e.ts`, about 125 s, 75 of them the
  server kept down for fact (h); `E2E_DOWN_MS=3000` shortens that while
  working on other facts): builds, starts the
  built server on a free port, drives a desktop page by keys and
  Playwright's `iPhone 14 landscape` by touch. Facts (a)–(h) of the Gate 2
  brief plus the message rate, and Step 2's `t-*` and `s-*` facts
  (`scripts/lib/e2e-touch.ts`: two more phone pages, touch only). The desktop page's socket is routed through
  the script (`page.routeWebSocket`), which is how 150 ms is added each
  way (and measured from the page's own round trip) and how the socket is
  cut. Screenshots in `e2e-out/`. Both pages carry `socketTrace` (an init
  script recording each socket's made/open/first message/closed times);
  `h1` and `h2` print it, with `/healthz` probed from the script, when they
  fail, so a failure says whether the page stopped trying or its tries went
  unanswered.
  `scripts/e2e/phone.ts` (called from `e2e.ts`; not in `scripts/checks/`,
  whose files `npm run check` loads without a browser) adds one fact per
  16:9 iPhone size, `i-667x375` and `i-736x414`: every action and the
  stick has a control, on screen, 44 px or more, reachable at its centre,
  clear of a notch and home bar (headless Chromium has no insets, so the
  script sets `#safe`'s padding and re-runs the layout), two fingers run
  and jump, and the controls paint over at most 3% of the view (2.62% and 0.90%
  with the pictures). The
  painted share is measured: the view's box photographed with and without
  `#touch`, the game hidden both times, compared pixel by pixel.
- **`npm run check:live`**: the same file with `--live`: first `npm run
  check:deployed`, then facts (a)–(c), (e) and the rate against the live
  address. **`INTENT:` scripted players never join the world people play
  in**: every run uses a private world (`check-<random>`), forgotten when
  the pages close.
- **`scripts/checks/together.ts`**: gate F with no browser, inside `npm
  run check` (about 4 s): a server in the same process on a free port,
  two `createNetClient`s over `ws`.
- **`scripts/checks/built-server.ts`**: starts `dist/server.cjs` as its
  own process (building first if `dist/` is missing or older than the
  sources), sees `/healthz` answer and two players join. `INTENT:` a
  build that cannot start would leave nothing serving the game.
- **`scripts/checks/thrown-friend.ts`** (Step 5): two headless players;
  A throws B into the throne room's heavy crate from 29 px and from 90 px
  while only every third report of B's reaches the server. B's own page
  must bounce off the crate (not fly on, not stop short), both pages must
  then have B in the same place, and the crate must be knocked on the
  server. Control watched, 2026-11-24: `src/net/client.ts` as before this
  (B flew 35 and 25 px into the crate before being stopped; in an earlier
  form of the check, on through it to x 85 with the crate never knocked).

Controls watched to fail, 2026-11-23 (each named the broken fact):
snapshots not sent (`together`, `built-server`; e2e a, b, e, f, h1, rate
on the first version); effects never resent (the push facts); the page
never acknowledging (the acknowledgement fact); only the newest input sent, and the report overwriting the server's `c` (the one-tap fact, each: 0 presses seen); reconnect disabled (e,
h1, h2); the built server throwing at start (`built-server`); upright
treated as sideways and the view never shrinking for the bars (c2, g);
the first touch layout, discs over the view (i-667x375: 14.76% painted, i-736x414: 9.71%);
and on the first version: own input made to wait a round trip (d:
331 ms) and the server ignoring the world name (f).

## Traps

- Chromium's network throttling does not delay WebSocket frames; use the
  routed socket in `scripts/e2e.ts`.
- Playwright is preinstalled globally and is not a dependency; the npm
  scripts set `NODE_PATH`. Never run `playwright install`.
- Nobody has run this on a real iPhone or in Safari.
