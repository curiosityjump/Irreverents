# Longer levels, mini-bosses, more powers to steal: a plan (DRAFT)

**Reference.** Plan, not built. Written 2026-12-03 by a builder session at
the owner's request; the orchestrator turns it into plan steps and briefs
when it chooses. Everything here is `DRAFT:`.

## The owner's words (2026-12-03, first-hand, to a builder session)

> When you get around to it, I'd like to see a lot more kirby style level
> development, mini-boss battles, power stealing etc. and remember that you
> don't have to generate the asset side of it. Just document what you need
> on that front and use placeholders. Get plans in place for this but don't
> blow tons of usage on it. I'm prioritizing other project this week.

Our reading: the *genre* the owner means (side-scrolling levels that
each have a hook, a mid-level fight with a big enemy, and powers taken
from enemies) is the target. A specific existing game's characters, art,
names or levels are not: everything here is our own (`CLAUDE.md`, "keep it
original"). **Low priority this week:** nothing below should take a session
away from the work already queued.

## What is already there to build on

- **Power stealing:** Step 9 (`docs/plan/step-9.md`, `content/powers/`:
  `boost`, `flight`): a power is knocked out of an enemy, picked up, and
  lost when you are hit. Step 23 does the same for weapons.
- **Levels:** Step 16 (a first many-screen level), Step 15 (the forest, a
  place to come back to), Step 22 (one stage to clear with a victory
  screen), `content/levels/`, `content/stages/`.
- **Big fights:** Step 6's champion, the armoured guard, the brute and
  heavy fighter (`content/npcs/`), Step 25's suplex, impact and knockback
  (D-020: impact over numbers).

## Three steps, smallest first

**A. More powers to steal (one file each).** Four new powers as data in
`content/powers/`, each carried by one enemy kind and each opening
something in a level: *ground-pound* (breaks cracked floors), *gust*
(pushes bodies and crates far: an impact power), *cling* (hold onto walls),
*shrink* (fit through small gaps; hit and you pop back). Measure: each
power has a scenario where a hero takes it from its enemy and uses it to
pass something it alone opens; adding a fifth power needs no code beyond
its own effect, if any.

**B. A mini-boss.** One big enemy in a closed room midway through a level,
with a readable pattern (wind-up, attack, an opening), a few phases by
heart count, and a stolen-power payoff: beaten, it drops its power (a
rare one, doc 30 of the design library). Getting caught still opens play:
losing throws you out of the room, not back to the start (D-019). Solo is
never locked out (it can be beaten alone; two players make it easier).
Built as data where it can be: a `boss` kind with a pattern table, not
code per boss. Measure: a scenario beats it solo with each hero kind; a
phone e2e fact draws its wind-up, its hit and its defeat.

**C. A level with a hook, built from rooms.** One new level of 8-12
screens with one idea that runs through it (for example, a wind valley
that rewards *gust*), a hidden room or two that need a stolen power,
the mini-boss from B at its middle, and an exit back to the kingdom.
Use `docs/design-library` docs 25 and 28 (proposed level designs) for its
idea; they are proposals, not decisions. Measure: cleared start to end by
a scripted run; every secret reachable; the level's checks green.

## Art and sound needed (placeholders until made)

Built with placeholder art (coloured boxes or recoloured existing
sprites, marked `DRAFT:`), so none of this waits on art:

| For | Needed | Placeholder now |
| --- | --- | --- |
| A, each power | An icon for the HUD; a held-power look on each hero (tint or small prop); a pickup orb look | the existing orb, recoloured; a tint |
| A, each carrier enemy | A sprite set (idle, walk, wind-up, attack, hurt, out) | an existing enemy recoloured |
| A, what it opens | Cracked floor, wall grip, small gap tiles | existing tiles with a marker colour |
| B, mini-boss | Large sprite set (idle, walk, each attack's wind-up and hit, hurt, phase change, defeat); a boss health bar | a scaled-up existing enemy; a plain bar |
| B, arena | A closed-room backdrop and a gate that shuts and opens | an existing backdrop; the courtyard gate |
| C, level | One backdrop set for its theme; any themed hazard tiles | an existing backdrop |
| Sound | A wind-up cue per boss attack, a power-taken sting, a boss-beaten sting | existing hit and pickup sounds |

## Open, for the owner when they have time (nothing waits on these)

- Which existing hero or enemy each new power belongs to, and their names
  (names are data, so changing them later is cheap).
- Whether the mini-boss should be a story character the world takes
  seriously (fits "the world takes its story very seriously").
