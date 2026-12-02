# The royal audience: a speech that belongs to a body

**Reference.** Open it before touching `content/audience/`,
`src/content/speech.ts`, `src/content/kinds/audience.ts`,
`src/sim/systems/audience-speech.ts`, `src/sim/systems/audience-listen.ts`,
`src/client/draw/audience.ts`, `scripts/checks/step6-three-hours.ts` or the
`speech` fact. Step 6 owns all of them.

## What it is, and why it is shaped this way

The owner's opening (design library doc 03): the king is already talking
when the first player arrives and never reaches a hand-off. No gate of any
kind, the speech never visibly loops, and it is never dialogue. So:

- **The speech is a count on the speaker's body**, `entity.c.audience =
  { id, ticks }`, advanced by one every tick by the system
  `audience-speech`. It is a system, not a verb, because a body that cannot
  act runs no verb, and he talks while held, flying, flattened or carried
  into another room (`INTENT:` at the site; lead's `DRAFT:` decision in
  `docs/decisions-log.md`). It never reads `world.tick`, so the count
  travels with him.
- **The system writes that one field and nothing else.** Nothing may read
  it to hold a player, a door or an input. That is the "no gate" rule.
- **The words are a pure function**, `speechLine(audience, n)` in
  `src/content/speech.ts`: no clock, nothing random. The line showing is
  `floor(ticks / (world.speechLineTime × 60))`. Before the first step the
  body has no count yet and is on the file's `startLine` (he starts
  mid-speech); `speechLineNumber()` is the one place that says so.

## The data: `content/audience/<id>.json`

| Field | What |
|---|---|
| `speaker` | the id of a placed body (`content/placements/`). One body, one speech. |
| `startLine` | the line he is on when the world starts. |
| `opening` | authored lines, said once, in order. |
| `lists` | named lists the tail steps through. |
| `tail` | digressions, said in order, round after round, for ever. Each is `{ "run": times, "lines": [...] }`: its lines are said `run` times in a row, one step further through the lists each time, then the next digression begins. |
| `listenFor` | optional, with `credits`: seconds of undisturbed listening before the credits (the king: 10800, three hours). |
| `credits` | optional, with `listenFor`: the end-credits lines, each fitting the ribbon like a speech line. `DRAFT:` placeholders, no real names. |

Slots in a tail line: `{names}` is that list's entry for this pass
(wrapping round), `{names+1}` the entry one further on (so a line can hand
on to the next pass: "A begat B", then "B begat C"), `{n}` the pass number
from 1, `{n+40}` that plus 40, `{nth}` the same as "3rd".

## What `npm run check` refuses

- a line that does not fit the ribbon: more than 56 letters, or not
  wrapping into two rows of 28 (`wrapSpeech`, the same function the
  drawing uses);
- **any line that repeats in the first three hours** at the pace in
  `content/tuning.json` (`speechLineTime`; 1,800 lines at 6 s), naming
  both lines. Scenarios are capped at five minutes, so this check on the
  text is the only proof of "never visibly loops". Three hours is the
  owner's figure for the alternate ending. Lines with a number never
  repeat; the others repeat only when their lists come round together, so
  **keep list lengths with no common factor** (23 names, 19 epithets, 17
  deeds) and the check will tell you when a change shortens the cycle;
- a `speaker` no placements file places (skipped when the content has
  no placements at all, which is how Step 3's room controls run); a slot
  naming no list.

## Adding or rewriting lines

Edit the JSON; no code. New opening lines go anywhere in `opening`. A new
digression is one more entry in `tail` and, if it wants them, new `lists`.
Shortening `speechLineTime` makes three hours hold more lines, and the
check then says whether the tail still carries it.

## On screen, and in scenarios

`src/client/draw/audience.ts` draws the current line in a small ribbon
over the speaker's head, only in the room the viewer is in, clamped inside
the view. `DRAFT:` look. The fact `speech` (`src/scenarios/facts/speech.ts`)
reads a body's line number at a tick and can require its words to differ
from an earlier tick. Scenarios `step6-*`; their controls are in the
commit that added them.

## The court (Step 6 slice B, push 1)

The owner's doc 03 test: three distractions within 30 seconds, one
nonviolent and one outrageous interruption, a reaction that yields play.
All of it is Step 4's people, by data (`docs/mechanisms/npc-response.md`):
no rule rows were added and no special code for the king.

- **The king is a person** (`content/npcs/king.json`, role `king`, side
  `good`): hitting, grabbing or throwing him is an odd deed to the good
  people who see it, and he always perceives what is done to him. Moods 2
  and 3 both `plead`: he never charges, and his speech goes on in every
  mood (his mood never touches `c.audience`). With no `move` verb he
  cannot walk to the gong; `npc-call` gives the walk up, so he stands
  pleading.
- **The champion** (`content/npcs/champion.json`: role `guard`, the
  armoured guard's body, sight 9 tiles instead of 7) stands on the low
  east balcony facing west: he sees a hero hit or lift the king, and in
  mood 3 walks off the balcony to the dais' foot. He has no jump, so he
  fights a hero who comes down, goes to the gong once the hero is out of
  his sight, and cannot get back onto his balcony. `INTENT:`
  in the placements file says why not on, beside or above the dais, nor on the floor (west of the
  king he stops the king's and the set's flights into the false wall and
  the window; anywhere he can reach the dais, he is the nearest person to
  a grab or a suplex meant for the king; on the floor he is in the lane of a friend thrown west).
- **The advisor** (`content/npcs/advisor.json`, body
  `content/characters/advisor.json`, the toll keeper's stand-in sprite)
  on the high east balcony, his `advisor-pills` beside him and the
  `throne-gong` (a bell) at its east end. He faces the pills five seconds,
  glances east one and a half: a take seen is odd (mood 2), he walks to
  the gong and rings it, the throne room's alert goes to 1 and its
  dispatch row walks in by the street door. The pills have no `keeper`:
  a keeper is the take's target, and a target always perceives, so a
  take could never go unseen. They do nothing else yet.
- **A page's own world gets no things** (`npc-setup`, `INTENT:`): the
  throne room is the start room, and its things once made every page's
  world look like the server's.

Checks: `step6-court-pills-seen` (and its control `-unseen`),
`step6-court-king-hit`; every earlier throne-room scenario and the
e2e's king-wall and suplex facts pass unchanged with the court in.

**On a phone** (`scripts/e2e/court.ts`, in `npm run e2e`): by touch only,
read from what the page drew. `court-pills-seen`: the grappler climbs to
the advisor's balcony and taps Use as the page draws the advisor turning
to his pills; the advisor is drawn at mood 2 and a body of the watch
(`throne-room:help…`) drawn in the throne room (measured: about 6 s
after the tap). `court-champion`: the grappler hops onto the dais and taps
attack until the king is drawn at mood 3 (two blows); the champion is
drawn at mood 3 on the floor, west of his balcony. Controls, run by hand:
`E2E_COURT_CONTROL=unseen` (the take as he glances away: no mood, no
watch) and `E2E_COURT_CONTROL=no-hits` (no blow: he stays up); each fails
its fact. Shots `court-pills-*` and `court-champion-*` at 844×390 and
390×664 in the run's out folder.

## The three-hour ending (Step 6 slice B, push 2)

The owner's D-033: *"Approximately three hours of uninterrupted listening
triggers a secret, seamless actual end-credits alternate ending."* The
lead's `DRAFT:` choices are in `docs/decisions-log.md`, 2026-12-02.

- **The count** is `c.listen = { ticks, credits }` on the speaker, kept by
  the system `audience-listen` (order 615, after `npc-mood` at 610, so the
  tick's `mood-changed` events are all in `ctx.events`). A field of its
  own: `c.audience` stays `audience-speech`'s alone (`INTENT:`). Each tick
  `ticks` goes up by one while the speaker is in his **home room** (the
  room of the placements file that places him, `speakerHome()`) and at
  least one player's body is in that room; it goes to 0 when nobody is
  there or on any `mood-changed` of a body in that room. Nothing else: no
  stillness needed, no bar, hint or countdown. One of two players walking
  out while the other stays does not reset it. A server restart is a new
  world, so a new count.
- **At `listenFor`** (`listenFor × 60` ticks, to the tick) the event
  `credits-started { speaker, room }`; `credits` counts ticks into the
  credits, which last one speech line's time per credits line. Meanwhile
  his ribbon rests (each line is shown once, in the roll: lead's review,
  `docs/decisions-log.md` 2026-12-02). `c.audience.ticks`
  counts on beneath, so when the last credits line has been said
  (`credits-ended`) he resumes wherever his speech has got to, with no
  repeated line, and `ticks` starts again from 0. Once begun, the credits
  run to their end whatever happens (`INTENT:` at the site: it holds
  nobody).
- **The roll** (`drawCredits` in `src/client/draw/audience.ts`, called from
  `src/client/render.ts` just before the ribbon): while the credits run,
  players whose view is his home room see the credits lines roll slowly up
  through one fixed band across the middle of the view, between the party
  plate and the touch controls (fractions of the view's height), on a dark
  translucent backing: at most four rows at once, spaced more than a line
  apart, fading in at the band's bottom and out at its top; the whole roll
  takes as long as the credits last. It takes no input. `DRAFT:` look.
  Seen at 844×390 and 390×664 by touch, with `listenFor` lowered locally
  (never pushed), and given a blind look.
- **Its check**, `scripts/checks/step6-three-hours.ts` (a script check,
  run by `npm run check`; about 70 s, most of it the one full-length run):
  one idle brawler in the throne room with the court placed, three hours
  at full length (credits at the tick, not within ten minutes, the
  credits' end, the speech's count run on beneath); then, with
  `listenFor` lowered to 20 minutes in the check's own copy of the
  content: a punch on the king half way gives no credits; the only player
  walking out and back resets the count; one of two walking out does not.
  Controls watched to fail: no reset on a mood change, no player needed,
  every player needed. Measured: an idle hero and the court change
  nobody's mood in three hours (the full run passes to the tick).
