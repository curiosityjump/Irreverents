// Step 4, brief guard-follows-on-a-page (docs/plan/step-4.md, "Builder
// notes: guard-follows-on-a-page"): a guard follows a hero he SAW leave
// (D-077) when that hero is a page's. A real server on a temporary store
// (scripts/lib/save-harness.ts), one headless page; run by `npm run check`.
//
// The street's alert is 1 and its guard is chasing in the courtyard, a few
// tiles west of A's hero, facing it: he has it in sight. The page then
// pushes its stick up in the courtyard's forest doorway, and its OWN step
// takes the hero onto the forest road (a page owns its body's room:
// src/server/game.ts, `adopt`); the server only reads the new room. The
// guard must take the door after it and come out on the road.
// Measured before the hand-over (src/sim/systems/alert-respond.ts,
// handOver): the server's world had no `changed-room` for a page's own
// door, so alert-follow never ran and the guard stayed in the courtyard,
// in the sim's scenarios (step4-clash-forest-road) he follows. Control
// (watched to fail): handOver returning an empty set without emitting,
// and the guard is still in the courtyard.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { Content } from '../../src/content/types.ts';
import type { Input } from '../../src/sim/types.ts';
import { GAME_PREFIX } from '../../src/server/saves.ts';
import { alertId } from '../../src/sim/npc/alert.ts';
import { THING_KIND } from '../../src/sim/npc/state.ts';
import { addEntity, findEntity } from '../../src/sim/world.ts';
import { bootServer, joinAs, sleep, until } from '../lib/save-harness.ts';
import type { Booted } from '../lib/save-harness.ts';
import type { ScriptCheck } from '../lib/script-checks.ts';

const AREA = 'castle-street';
const YARD = 'courtyard';
const ROAD = 'forest-road';

const check: ScriptCheck = {
  id: 'step4-follow-on-a-page',
  gate: null,
  proves:
    "a guard follows a page's hero he saw leave (D-077): over a real server, the street's guard chasing in the courtyard has A's hero in sight; the page's own step takes it up the forest doorway onto the road (the page owns its room), and the guard goes up the doorway after it and comes out on the road",
  async run(content: Content): Promise<string[]> {
    const failures: string[] = [];
    const street = content.rooms[AREA];
    const yard = content.rooms[YARD];
    const door = yard?.doors.find((d) => d.to.room === ROAD);
    if (!street || !yard || !door || !content.rooms[ROAD]) return [`no ${AREA}, ${YARD}, ${ROAD} or a ${YARD} door to ${ROAD}`];
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'irreverents-step4-follow-'));
    const name = GAME_PREFIX + 'FOLLOW';
    let server: Booted | null = null;
    let stick: Input = { x: 0, y: 0, held: [] };
    try {
      server = await bootServer(content, dir);
      const a = joinAs(content, server.port, 'a', name, () => stick);
      const online = await until(failures, 'a player joins the game', () => a.c.status() === 'online' && !!server!.game.worlds.get(name), () => a.c.status());
      if (!online) return failures;
      const w = server.game.worlds.get(name)!.world;
      // The page owns its body's place: A stands in the courtyard's forest doorway, on its floor.
      const me = a.c.me();
      const hw = content.characters[me.kind]!.box;
      const doorMid = (door.tx + door.w / 2) * yard.tile;
      me.room = YARD;
      me.x = doorMid - hw.w / 2;
      me.y = (door.ty + door.h) * yard.tile - hw.h;
      me.vx = 0;
      me.vy = 0;
      await until(failures, "A's hero is in the courtyard doorway on the server", () => findEntity(w, 'p:a')?.room === YARD, () => findEntity(w, 'p:a')?.room ?? 'none');
      await until(failures, 'the street has its guard', () => !!findEntity(w, 'street-guard')?.c.npc, () => 'no street-guard person in the server world');
      const guard = findEntity(w, 'street-guard');
      if (!guard?.c.npc) return failures;
      // The street's alert at 1, and its guard in the courtyard chasing, four tiles west of the hero, facing it.
      if (!findEntity(w, alertId(AREA))) addEntity(w, { id: alertId(AREA), kind: THING_KIND, player: null, room: AREA, x: 24 * street.tile, y: 160, vx: 0, vy: 0, facing: 1, onGround: true, c: { alert: { level: 1, quiet: 0 } } });
      (w.alerts ??= {})[AREA] = 1;
      const gx = doorMid - 4 * yard.tile;
      guard.room = YARD;
      guard.x = gx - content.characters[guard.kind]!.box.w / 2;
      guard.y = (door.ty + door.h) * yard.tile - content.characters[guard.kind]!.box.h;
      guard.vx = 0;
      guard.vy = 0;
      guard.facing = 1;
      guard.c.npc.mood = 3;
      guard.c.respond = { phase: 'chase', x: doorMid, dir: 1, stall: 0 };
      const g = (): typeof guard => findEntity(w, 'street-guard') ?? guard;
      const sees = await until(failures, "the guard has A's hero in sight", () => g().c.respond?.sight === 'p:a', () => `sight ${g().c.respond?.sight}, guard at x ${g().x.toFixed(0)} facing ${g().facing}`);
      if (sees) {
        // A fresh push of the stick up, held a moment: the page's own step takes the hero through.
        stick = { x: 0, y: -1, held: [] };
        await sleep(150);
        stick = { x: 0, y: 0, held: [] };
        const through = await until(failures, "the page's hero is on the forest road", () => a.c.me().room === ROAD && findEntity(w, 'p:a')?.room === ROAD, () => `page ${a.c.me().room}, server ${findEntity(w, 'p:a')?.room}`);
        if (through) {
          await until(failures, 'the guard goes up the doorway after it and comes out on the road', () => g().room === ROAD, () => `he is in ${g().room} at x ${g().x.toFixed(0)}, respond ${JSON.stringify(g().c.respond)}`, 6000);
        }
      }
      a.leave();
      await until(failures, 'the game is forgotten once its last player is gone', () => !server!.game.worlds.has(name), () => 'still there');
    } finally {
      await server?.stop();
      fs.rmSync(dir, { recursive: true, force: true });
    }
    return failures;
  },
};
export default check;
