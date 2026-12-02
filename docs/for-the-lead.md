# For the lead

**Standing.** Run per `docs/sop.md` (builders: `docs/roles/builder-card.md`,
section 7). Written by executing sessions a lead briefed, read and cleared by
the lead (a builder the orchestrator briefs writes `docs/for-the-orchestrator.md`
or its brief's notes file instead); questions for the owner go to
`docs/questions-inbox.md`, not here. Empty between rounds is the healthy
steady state — same convention as `handoff-prompts/`.

---

## Why this file exists

The rule, as the original owner of the project this system was derived
from put it (paraphrased): reports, flags and things worth noting don't
belong in a chat with the owner. They belong with the lead, in the
codebase, so the lead can update the relevant documentation, processes
and later briefs from what the executing sessions did and flagged. And
questions for the owner that arise during the work, but don't prevent
it, should reach the owner through the lead — not through a chat the
owner deletes the moment a brief completes.

An executing session's chat may be deleted, archived or simply never
read again the moment its brief ships. Anything that exists only in that
chat — a flag, a "worth noting," a question that didn't block the work —
is gone then. This file is where it goes instead, so it survives to the
one session that reads across rounds.

## What goes here, and what doesn't

**Write here:** anything you'd otherwise have put in your final message,
*except* a genuine blocking question (below). A flag ("this looks off,
might be intentional, didn't chase it"), a "worth noting" that doesn't
yet have an obvious home in `docs/sop.md` phase 6's routing table. A
question for the owner, blocking or not, goes to
`docs/questions-inbox.md` instead (its header says how).

**Don't write here:**

- **Routine verification detail** — what you ran, what passed, what you
  didn't verify. That's the commit message's job (`docs/sop.md` phase 7).
- **Anything with an obvious permanent home already** — a new mechanism,
  a confirmed-deliberate design, a decision the owner already made, a new
  working rule. Phase 6's table routes those directly; don't detour
  through here first.
- **A genuinely blocking question** — one where you cannot finish the
  brief without an answer. That still goes to whoever launched you
  directly, in the moment, per `docs/sop.md` phase 4. This file is for
  everything that *doesn't* stop you.

## Entries

*(Append below.)*


## Format

One entry per item, appended, never edited or deleted by the session that
wrote it:

```markdown
### <brief file name>, <date>

**Flag:** <what you noticed, in plain terms, and why you didn't chase it>

**Note:** <anything else worth the lead's attention before it's triaged>
```

Use whichever of the two fit; skip the rest. Keep it short — this is raw
material for the lead to triage, not the final wording anything ships
with.

---

## The lead's obligation

**Read this file at the start of every round, before writing the next
brief — not only when reviewing the slice that produced an entry.** An
entry left here across rounds is exactly the failure this file exists to
prevent, just moved from a deleted chat to a file nobody re-reads.

For each entry:

- **A flag or note with an obvious permanent home** → move it there
  (`docs/sop.md` phase 6's table), then delete the entry.
- **A non-blocking question** → it belongs in `docs/questions-inbox.md`,
  not here: move it there (its header says how) and delete the entry.
  Check `docs/questions-for-the-owner.md` and `docs/answers-outbox.md`
  for your step every round instead of carrying questions in your own
  report — the bar `docs/sop.md` phase 4 and `docs/lead-session.md`'s Ask
  section already set. Once the owner has answered, record the answer
  where it belongs (phase 6, same as any decision).
- **An entry that is really about the process** — the brief was missing
  something, instructions conflicted, work was redone. Also append it to
  `docs/process-observations.md` before you delete it here. This file
  gets cleared, and that one keeps the evidence.
- **A finding that reaches beyond your element** → one line in
  `docs/for-the-orchestrator.md`, so it can be fixed once for every lead.
- **Anything you're unsure how to route** — the uncertainty itself is
  worth a line in your next report, not a reason to leave the entry
  sitting unread until the next round.

**You are the only one who reports upward about anything beyond a live
blocking question.** The orchestrator (and through it, the owner) reads
your reports, not an executing session's chat. So the bar
`docs/lead-session.md`'s Ask section sets — plain language, a
recommendation attached, nothing the reader has to open a file to act
on — covers everything that used to arrive through a session's own final
message: findings and flags alike, folded into the one report that is
actually read (questions for the owner go through
`docs/questions-inbox.md`).


### step-2-hit.md, 2026-11-23

**Flag:** the live page still seats the player as `hero` (`src/client/main.ts` passes `content.game.playerCharacter`, which is `hero`), and `hero` has no `attack`, `grab` or `body` verb (the brief says not to add any). So on the live address tonight a player can be hit and thrown but cannot hit or lift until Step 1's Gate 2 seats players from the party. Both files are another step's; I left them. The fight screenshot was taken by switching the local player to `grappler` inside the page.

**Flag:** the line under the game on the page says only "Arrow keys or A / D to run, Space to jump". Hit is X or J, grab is C or K (throw is hit while carrying; set down is grab again). `src/client/index.html` is Step 1's.

**Flag:** `src/sim/systems/physics.ts` (shared with Step 3) gained one import and one line: it skips a body that is carried or in a held beat (`takesNoPhysics`). The brief asked for impacts without editing physics, and they are done that way (a system before, a system after); the skip was needed because restoring a frozen body's position after physics would have emitted a false `landed` for it on some ticks.

**Flag:** `canAct` is enforced in one place, `src/sim/systems/verbs.ts` (no verb runs for a body that is flying, held, in a beat or flattened), rather than by an early return in `move.ts` and `jump.ts` as the brief suggested; `switch.ts` and `flap.ts` now ask `canAct` too (`step2-hit-held-cannot-switch`). A carrier who switches drops what they carry, whoever they become (`step2-hit-switch-drops-carried`). Side effect: a verb's "was the button down last tick" memory goes stale while a body cannot act, so a button still held when control comes back counts as a fresh press (breaking free with jump also jumps).

**Flag:** effects (your 04:42 message, read late: after my first hit push, c05f6a5; the follow-up commit routes everything through `emitEffect`). Two additive changes to Step 1's `src/sim/effects.ts`, for you to pass on: `push` takes an optional `fly: { by, met }` and then also sets `entity.c.flying`; a new kind `flatten { ticks, by }` sets `entity.c.flattened`. Why `fly`: a plain `push` reaches a player's device as a velocity only, and that device's own `move` verb would pull it back to the stick within a few ticks; "cannot steer until at rest" has to travel with the push. What effects still do not carry to a player's device: the held beat's own freeze (it is a zero push, then the real push), `c.worn`, `c.impact` (drawing), and the end of a flight if the device and the server disagree about when the body came to rest. Untested across two devices: there is no `e2e` yet.

**Note:** scenario format grew beyond the brief, all additive: an input span may name `"entity"` (written to that body's `c.input`), the `event` fact takes `"where"`, and there is a `body-state` fact. Step 4's workers can test NPC input with the first.

**Note:** placements files need `"id"` equal to `"room"`: the content loader requires every item of a directory kind to carry its file name as `id`.

**Note:** taste, for the owner's list: whether a throw makes them say "OHH"; how long the freeze on impact should be (`beatTime`, `hitBeatTime`); how far things fly (`maxLaunchSpeed` 520, the strengths); whether friends should be able to hurt each other; whether three seconds flattened is right; carrying overhead.

**Flag:** the brief asked for ground friction on every body with no `move` verb. Built narrower: friction and drag apply only to a body that is flying or flattened, and a body that cannot run is stopped when its flight ends. The broader rule broke Step 3's `step3-guard-follows` (a guard given a starting `vx` of 60 is expected to keep it through a door), and that scenario is its owner's. Seen from play the two rules are the same: nothing in the game moves a crate or a dummy except a hit, a throw or a shove.


### step-7-a-store-and-pedestal.md, 2026-11-23 (part 2, the pedestal)

**Flag:** "Not saved" needs a signal the page can read. `draw/hall.ts` shows the line when a pedestal carries `c.hall.lasting === false`. Owed at wiring: the server sets it on every pedestal when `store.lasting` is false, and slice B's `Components.hall` gains `lasting?: boolean` (one optional field). Until then the line never shows.

**Flag:** `content.hall` and the `pedestal` character kind were not on `main` when I finished, so the card's words were only seen through their fallbacks (ids as words), and the pedestal body in my screenshots was a stand-in kind added inside the page. `hall.ts` reads `content.hall.kinds[id].name` and `content.hall.stats[id].label` loosely; if slice B named them otherwise, the ids show instead. Worth one look at the real page once slice B's content lands.

**Flag:** `render()` is not given the local player, so any player's character at a pedestal opens the card on every screen showing that room (`DRAFT:` at the site).

**Flag:** the banner's "new" means "not in the first frame that had a world in it". If Step 1's network layer delivers the world over several frames, or re-delivers it after a reconnect, check that old records are not announced (several arriving in one frame are already ignored).

**Flag:** rung 5 was by eye, on hand-made records pushed into the page's world; nothing scripted covers the drawing, and the real path (detector → pedestal → page, two devices) has not been seen. Text follows `draw/npcs.ts` (`fillText`, 8 px): readable, soft on a phone; a shared pixel font would be Step 5's or 8's call.

## Step 16 slice 3 push 3 (depot routes), builder `session_017WiGzH5v7n1DfXiS1iFbh6`, 2026-11-23 19:01 UTC

- **Item 2 built your way (push 2):** a one-wide hole at column 23; `step16-caught-escape-cave` uses the flyer. Checked: no routine walks over column 23 (patrol 1 turns at 9, the guard at 34, patrol 2 and the waves' entry are east of the strongroom, the lookout stays at 6). But a fighter (14 px) chasing a hero west of the step and walking east into it falls into the cellar; not seen in any scenario, not prevented. `step16-caught-escape`'s `proves` still says nothing in the depot leads down to the cellar; I left the scenario untouched (its checks still hold).
- **The shelf inside the strongroom was not in the brief.** Without it the ledge alone gives no quiet way: the heavy guard faces whoever comes from the yard. Logged in `docs/decisions-log.md`. The infiltrator on the shelf is exactly 40 px over the guard's middle, which counts as seen; the scenario uses the grappler.
- **Not verified:** no screenshot of the new ledges at iPhone size. No URL or e2e path puts a player in the depot, and walking there by touch through five rooms did not fit the hour. The tiles are ordinary one-way tiles, drawn like every other ledge.

## Step 6 court builder `session_017WiGzG1uEzF1z76KkrLAc1`, push 1 (2026-12-02)

- **Not verified:** a real iPhone, two devices at once in the throne room. Looks were Playwright's iPhone 14 at 844×390 on a local `?room=` world.
- **Brief corrected by measurement:** `advisor-pills` has no `keeper` (a keeper is the take's target; a target always perceives, so no take could go unseen). The champion is on the low east balcony with his own NPC kind `champion` (a guard, sight 144), not by the dais (every place by, above or below the dais broke a pinned scenario, a script check or an e2e fact: the step file's Handoff notes).
- **A sim fix outside the brief's paths:** `src/sim/systems/npc-setup.ts` adds things only in a `weaponWorld` (the start room's things had turned every page's own world into a server-like one: `step11-cantina` check, 22 entities).
- **This clone's trap:** `npm run check`'s `art-images` failed until the backdrop PNGs flagged skip-worktree were checked out (`git update-index --no-skip-worktree` + `git checkout --`); not a repository problem.
- **Bark placement:** a champion's bark can run under the HUD panel at the top left at 844×390; the king's bark sits touching the bottom of his ribbon. Left as they are.
- **e2e flakes, pushed anyway on the lead's rule** (fail on my tree in some runs, not every run): `escalation-level4-trike-390x664` failed in 2 of 3 runs on my tree (one full `npm run e2e`, two escalation-only runs) and passed in 2 of 2 on clean `main` (3bfb474); `escalation-mine-clear-level4-390x664` failed in 1 of 3 on my tree, 0 of 2 on main. The court touches nothing in the street; the hero in those facts is the saved level-4 street world's. The full `npm run e2e` with the final layout: 214 ok, 1 failed (the first above). Not a proof it is not mine: two clean runs on main is a small sample.

### Push 2 draft: `src/sim/systems/audience-listen.ts` (not run, not type-checked; add the two events to `EventMap`: `'credits-started'` and `'credits-ended'`, each `{ speaker: string; room: string }`)

```ts
import type { Content } from '../../content/types.ts';
import type { System } from '../types.ts';
import { findEntity } from '../world.ts';
import { speechTicksPerLine } from './audience-speech.ts';

declare module '../types.ts' {
  interface Components {
    /** On a speaker whose speech has an ending (content/audience/ `listenFor`): how long he has been listened to. */
    listen?: {
      /** Ticks of undisturbed listening in his home room, with a player there; 0 after any disturbance. */
      ticks: number;
      /** While the credits run: ticks into them; null otherwise. */
      credits: number | null;
    };
  }
}

const homes = new WeakMap<Content, Record<string, string | null>>();
/** The room the speaker's placements file puts him in, or null. */
export function speakerHome(content: Content, speaker: string): string | null {
  let m = homes.get(content);
  if (!m) homes.set(content, (m = {}));
  if (!(speaker in m)) m[speaker] = Object.values(content.placements ?? {}).find((pl) => pl.place.some((p) => p.id === speaker))?.room ?? null;
  return m[speaker]!;
}

/** The credits line showing now, or null when the credits are not running. */
export function creditsLineNumber(content: Content, ticks: number | null | undefined): number | null {
  if (ticks === null || ticks === undefined) return null;
  return Math.floor(ticks / speechTicksPerLine(content.tuning.world.speechLineTime));
}

/**
 * The secret ending of the royal audience (design library doc 03; D-033:
 * "approximately three hours of uninterrupted listening triggers a secret,
 * seamless actual end-credits alternate ending"). Writeup:
 * docs/mechanisms/royal-audience.md, "The three-hour ending".
 *
 * Each tick, after the mood rules (npc-mood, 610) so this tick's
 * `mood-changed` events are all in: the count goes up by one while the
 * speaker is in his home room and at least one player's body is there, and
 * goes to 0 on any `mood-changed` of a person in that room or when nobody
 * listens. At `listenFor` seconds the credits start: the speaker's own
 * words turn into them at the speech's pace (src/client/draw/audience.ts),
 * and when the last has been said the count starts again from 0.
 * INTENT: a separate field from `c.audience`, which stays audience-speech's
 * alone; the speech's own count runs on beneath the credits, so he resumes
 * where it has got to. INTENT: it holds nobody: no input, door or gate reads it.
 * DRAFT (the lead's choices, docs/decisions-log.md 2026-12-02): one of two
 * players leaving does not reset it; a server restart starts it again;
 * nothing beyond the mood rule (a king thrown out of sight of everyone keeps
 * the count while he is still in his room).
 */
const system: System = {
  id: 'audience-listen',
  order: 615,
  run(ctx) {
    const { world, content } = ctx;
    const per = speechTicksPerLine(content.tuning.world.speechLineTime);
    for (const id of Object.keys(content.audience ?? {}).sort()) {
      const a = content.audience[id]!;
      if (a.listenFor === undefined || !a.credits?.length) continue;
      const e = findEntity(world, a.speaker);
      const home = speakerHome(content, a.speaker);
      if (!e || home === null) continue;
      const l = (e.c.listen ??= { ticks: 0, credits: null });
      if (l.credits !== null) {
        l.credits++;
        if (l.credits >= a.credits.length * per) {
          l.credits = null;
          l.ticks = 0;
          ctx.emit('credits-ended', { speaker: e.id, room: home });
        }
        continue;
      }
      const disturbed = ctx.events.some((ev) => ev.type === 'mood-changed' && findEntity(world, ev.entity as string)?.room === home);
      const listened = e.room === home && world.entities.some((p) => p.player !== null && p.room === home);
      l.ticks = disturbed || !listened ? 0 : l.ticks + 1;
      if (l.ticks >= Math.round(a.listenFor * 60)) {
        l.ticks = 0;
        l.credits = 0;
        ctx.emit('credits-started', { speaker: e.id, room: home });
      }
    }
  },
};
export default system;
```
