// Step 6 slice B, signal 3 (docs/mechanisms/royal-audience.md, "The
// three-hour ending"; D-033): about three hours of undisturbed simulated
// listening ends in the credits; ten minutes does not; three hours with one
// disturbance in the middle does not. Headless: the world is built as
// simulate() builds it (src/scenarios/run.ts) and step() runs in a plain loop,
// because a scenario copies the world every tick and stops at five minutes.
// Run by `npm run check`.
import type { Content } from '../../src/content/types.ts';
import { speechTicksPerLine } from '../../src/sim/systems/audience-speech.ts';
import { step } from '../../src/sim/step.ts';
import { TICK_RATE } from '../../src/sim/types.ts';
import type { Input, World } from '../../src/sim/types.ts';
import { createWorld, populateRoom, spawnPlayer } from '../../src/sim/world.ts';
import type { ScriptCheck } from '../lib/script-checks.ts';

const SPEECH = 'royal-audience';
const ROOM = 'throne-room';
/** DRAFT: the controls' own, shorter listenFor (seconds), so the whole check stays near the brief's 90 s. */
const SHORT = 20 * 60;

type Plan = (t: number, world: World) => Record<string, Input>;
interface Run {
  /** Ticks at which credits-started / credits-ended came. */
  started: number[];
  ended: number[];
  /** Ticks (and whose) of every mood-changed in the room. */
  moods: string[];
  world: World;
}

const idle = (): Input => ({ x: 0, y: 0, held: [] });

/** One world: hero(es) at the throne room's spawns, the room's people placed, `ticks` steps. */
function run(content: Content, players: string[], ticks: number, plan: Plan): Run {
  const world = createWorld();
  players.forEach((p, i) => spawnPlayer(world, content, { player: p, character: 'brawler', room: ROOM, spawn: i }));
  populateRoom(world, content, ROOM);
  const out: Run = { started: [], ended: [], moods: [], world };
  for (let t = 0; t < ticks; t++) {
    for (const ev of step(world, plan(t, world), content)) {
      if (ev.type === 'credits-started') out.started.push(t + 1);
      else if (ev.type === 'credits-ended') out.ended.push(t + 1);
      else if (ev.type === 'mood-changed' && out.moods.length < 5) out.moods.push(`${ev.entity} ${ev.from}->${ev.to} at ${t + 1} (${ev.cause})`);
    }
  }
  return out;
}

/** The content with the speech's listenFor set to `seconds` (the check's own copy; content/ is untouched). */
function withListen(content: Content, seconds: number): Content {
  const a = content.audience[SPEECH]!;
  return { ...content, audience: { ...content.audience, [SPEECH]: { ...a, listenFor: seconds } } };
}

/** The step6-court-king-hit punch, from tick `at`: hop west onto the dais, punch the king. */
function punchAt(at: number): Plan {
  return (t) => {
    const i = idle();
    const d = t - at;
    if (d >= 10 && d < 40) i.x = -1;
    if (d >= 10 && d < 25) i.held.push('jump');
    if (d >= 100 && d < 104) i.held.push('attack');
    return { a: i };
  };
}

/** Player `who` walks east out of the throne room at `at`, waits there `stay` ticks, and walks back west. */
function leaveAt(at: number, stay: number, who: string, also: string[]): Plan {
  let out: number | null = null;
  let back = false;
  return (t, world) => {
    const res: Record<string, Input> = {};
    for (const p of also) res[p] = idle();
    const i = idle();
    res[who] = i;
    const me = world.entities.find((e) => e.player === who);
    if (t >= at && !back && me) {
      if (me.room === ROOM && out === null) i.x = 1;
      else if (me.room !== ROOM && out === null) out = t;
      if (out !== null && t >= out + stay) {
        if (me.room !== ROOM) i.x = -1;
        else back = true;
      }
    }
    return res;
  };
}

const check: ScriptCheck = {
  id: 'step6-three-hours',
  gate: null,
  proves:
    "Step 6 signal 3 (D-033): one idle hero in the throne room with the court placed: the credits start at the speech's listenFor (three hours, run at full length) to the tick and not at ten minutes, the king's words then run through every credits line and back to his speech where its own count has got to; controls, each with listenFor lowered to 20 minutes in this check's own copy of the content (to keep the check near 90 s): a hit on the king half way gives no credits by the end, one player of one walking out and back resets the count, and one of two walking out while the other stays does not",
  async run(content: Content): Promise<string[]> {
    const a = content.audience?.[SPEECH];
    if (!a || a.listenFor === undefined || !a.credits?.length || !content.rooms[ROOM] || !content.characters.brawler) return [];
    const failures: string[] = [];
    const per = speechTicksPerLine(content.tuning.world.speechLineTime);
    const at = (s: number): number => Math.round(s * TICK_RATE);
    const full = at(a.listenFor);
    const creditsTicks = a.credits.length * per;

    // 1. The real length: credits at listenFor, not before (so not at ten minutes); they end; the speech resumes.
    const r = run(content, ['a'], full + creditsTicks + 2 * per, () => ({ a: idle() }));
    if (r.started[0] !== full) failures.push(`undisturbed: the credits should start at tick ${full} (${a.listenFor} s), but credits-started came at ${r.started.join(', ') || 'no tick'}; mood changes in the room: ${r.moods.join('; ') || 'none'}`);
    if (r.started.some((t) => t <= at(600))) failures.push(`undisturbed: the credits started within ten minutes (tick ${r.started[0]})`);
    if (r.ended[0] !== full + creditsTicks) failures.push(`undisturbed: the credits should end ${a.credits.length} lines later, at tick ${full + creditsTicks}, but credits-ended came at ${r.ended.join(', ') || 'no tick'}`);
    const king = r.world.entities.find((e) => e.id === a.speaker);
    const spoke = king?.c.audience?.ticks ?? 0;
    const expected = a.startLine * per + full + creditsTicks + 2 * per;
    if (spoke !== expected) failures.push(`undisturbed: the speech's own count should run on beneath the credits (${expected} ticks), but is ${spoke}`);
    if (king?.c.listen?.credits !== null || (king?.c.listen?.ticks ?? 0) !== 2 * per) failures.push(`undisturbed: after the credits the listening count should start again from 0 (${2 * per} now), but it is ${JSON.stringify(king?.c.listen)}`);

    // Controls, at a shorter listenFor in this check's copy of the content.
    const short = withListen(content, SHORT);
    const end = at(SHORT) + per;
    // 2. The control's own baseline: the shorter count does reach its credits.
    const base = run(short, ['a'], end, () => ({ a: idle() }));
    if (base.started[0] !== at(SHORT)) failures.push(`short baseline: the credits should start at tick ${at(SHORT)}, but came at ${base.started.join(', ') || 'no tick'}`);
    // 3. One disturbance half way: a hit on the king.
    const hit = run(short, ['a'], end, punchAt(at(SHORT / 2)));
    if (hit.started.length) failures.push(`a hit on the king half way should give no credits by ${SHORT} s, but credits-started came at ${hit.started.join(', ')}`);
    if (!hit.moods.length) failures.push('the punch half way changed nobody\'s mood: the control did not disturb anything');
    // 4. The only player walks out of the room and back.
    const left = run(short, ['a'], end, leaveAt(at(SHORT / 2), at(5), 'a', []));
    if (left.started.length) failures.push(`the only player walking out half way should reset the count, but credits-started came at ${left.started.join(', ')}`);
    if (!left.world.entities.some((e) => e.player === 'a' && e.room === ROOM)) failures.push('the player who walked out never came back into the throne room');
    // 5. One of two walks out and back while the other stays: no reset.
    const two = run(short, ['a', 'b'], end, leaveAt(at(SHORT / 2), at(5), 'b', ['a']));
    if (two.started[0] !== at(SHORT)) failures.push(`one of two players walking out while the other stays should not reset the count: credits should start at tick ${at(SHORT)}, but came at ${two.started.join(', ') || 'no tick'}`);
    return failures;
  },
};
export default check;
