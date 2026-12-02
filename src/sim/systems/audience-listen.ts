import type { Content } from '../../content/types.ts';
import { TICK_RATE } from '../types.ts';
import type { System } from '../types.ts';
import { findEntity } from '../world.ts';
import { speechTicksPerLine } from './audience-speech.ts';

declare module '../types.ts' {
  interface Components {
    /** On a speaker whose speech has an ending (content/audience/ `listenFor`): how long he has been listened to. */
    listen?: {
      /** Ticks of undisturbed listening in his home room with a player there; 0 after any disturbance, or when nobody is there. */
      ticks: number;
      /** While the credits run: ticks into them; null otherwise. */
      credits: number | null;
    };
  }
  interface EventMap {
    /** Step 6 (D-033): the speaker was listened to, undisturbed, for his speech's `listenFor`; his credits begin. `room`: his home room. */
    'credits-started': { speaker: string; room: string };
    /** The last credits line has been said; he is back to his speech, and the listening count starts again from 0. */
    'credits-ended': { speaker: string; room: string };
  }
}

const homes = new WeakMap<Content, Map<string, string | null>>();
/** The room the speaker's placements file puts him in, or null (cached per content). */
export function speakerHome(content: Content, speaker: string): string | null {
  let m = homes.get(content);
  if (!m) homes.set(content, (m = new Map()));
  if (!m.has(speaker)) m.set(speaker, Object.values(content.placements ?? {}).find((pl) => pl.place.some((p) => p.id === speaker))?.room ?? null);
  return m.get(speaker)!;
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
 * goes to 0 on any `mood-changed` of a body in that room, or when nobody
 * listens. At `listenFor` seconds the credits start: his words turn into them
 * at the speech's pace (src/client/draw/audience.ts), and when the last has
 * been said the count starts again from 0.
 * INTENT: a separate field from `c.audience`, which stays audience-speech's
 * alone; the speech's own count runs on beneath the credits, so he resumes
 * where it has got to, with no repeated line.
 * INTENT: it holds nobody: no input, door or gate reads it, and once begun
 * the credits run to their end whoever leaves.
 * DRAFT (the lead's choices, docs/decisions-log.md 2026-12-02): one of two
 * players leaving does not reset it; a server restart starts it again;
 * nothing beyond the mood rule disturbs him (no stillness needed).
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
      const disturbed = ctx.events.some((ev) => ev.type === 'mood-changed' && findEntity(world, ev.entity)?.room === home);
      const listened = e.room === home && world.entities.some((p) => p.player !== null && p.room === home);
      l.ticks = disturbed || !listened ? 0 : l.ticks + 1;
      if (l.ticks >= Math.round(a.listenFor * TICK_RATE)) {
        l.ticks = 0;
        l.credits = 0;
        ctx.emit('credits-started', { speaker: e.id, room: home });
      }
    }
  },
};
export default system;
