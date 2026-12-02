# The royal audience: a speech that belongs to a body

**Reference.** Open it before touching `content/audience/`,
`src/content/speech.ts`, `src/content/kinds/audience.ts`,
`src/sim/systems/audience-speech.ts`, `src/client/draw/audience.ts` or the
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

## Not built yet

The three-hour ending (slice B, push 2): the listening count and the
credits.
