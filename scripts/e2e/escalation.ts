// The escalating guard response's phone facts and shots (brief
// handoff-prompts/escalating-guard-response.md, push 1). Local only: the street
// at levels 4 and 5 takes a ninety-second fight to reach, too long and too
// timing-bound to play by touch on every run, so the world is taken from the
// level's own scenario (step4-tier-level4-elite-row, -level5-keeps-coming) at
// the tick its row walks in, saved as a kept game into a fresh store, and a
// phone page joins that game (`?room=game-<CODE>`: no start screen) and walks
// east from the throne room into the street by touch. What it then DRAWS is
// what is counted: the pips (five slots, four or five lit) and the watch.
//
// DRAFT: a world taken from a scenario is the server's own simulation at that
// tick (the scenario harness runs the same step()); only the hero is left out,
// as every save does. The fact's control: E2E_ESCALATION_ROWS=3 saves the
// street with the table cut to three rows (the level never passes 3).
// Push 3: `escalation-calm`, the town at 2 by the Hall gallery's alert a few
// seconds from cooling: the page in the street must draw the bar going out
// (drawn.alert.dropped) and the gallery's `calm` words for 1; its control was
// the client before push 3 (no blink, no banner: red), watched once.
//
// Usage alone (shots): node scripts/e2e/escalation.ts [out-dir]
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { phone, settle } from '../lib/e2e-touch.ts';
import type { Kit } from '../lib/e2e-touch.ts';
import { generateRegistries, root } from '../lib/registries.ts';

/* eslint-disable @typescript-eslint/no-explicit-any */
const sleep = (ms: number): Promise<void> => new Promise((r) => setTimeout(r, ms));

/** The two levels shown: the scenario, the tick a little after its row walks in, the game code it is saved under. */
const LEVELS: { level: number; scenario: string; tick: number; code: string; town?: boolean; calm?: boolean; size?: { w: number; h: number }; spawn?: { room: string; x: number; feet: number } }[] = [
  { level: 4, scenario: 'step4-tier-level4-elite-row', tick: 4440, code: 'FRKW' },
  { level: 5, scenario: 'step4-tier-level5-keeps-coming', tick: 5140, code: 'FRKX' },
  // The escalating guard response, push 2 ("the pips crossing doors"): the courtyard at 5 (a report there), the street
  // at 4; a page in the street draws the town's 5, a level reached in a room it is not in. Control E2E_ESCALATION_TOWN=off
  // takes the courtyard out of the saved world.alerts: the page then draws the street's own 4.
  { level: 5, scenario: 'step4-tier-town-courtyard', tick: 6600, code: 'FRKY', town: true },
  // The escalating guard response, push 3 ("the ending made legible"): the town at 2 by the Hall gallery's alert, a
  // few seconds from cooling a level (its quiet clock near npcAlertCoolTime), nobody of the gallery seeing anyone; a page
  // in the street sees the second bar blink out and the gallery's `calm` words for 1. Control: the pre-change client.
  { level: 2, scenario: 'step4-tier-level4-elite-row', tick: 0, code: 'FRKZ', calm: true },
  // Brief alert-starts-at-a-level, push 4 (the blind look: none of the ending at a phone size): the town at 1, a few
  // seconds from cooling to 0, once per phone size; the shot is taken while the last bar blinks out and the last
  // banner ("The watch gives up the search", calm[0]) is drawn. Fact `escalation-ending-<w>x<h>`.
  { level: 1, scenario: 'step4-tier-level4-elite-row', tick: 0, code: 'FRMA', calm: true, size: { w: 844, h: 390 } },
  { level: 1, scenario: 'step4-tier-level4-elite-row', tick: 0, code: 'FRMB', calm: true, size: { w: 390, h: 664 } },
  // Brief found-in-a-pile, item 2: level 4 with its trike whole and its driver on it, once per phone size. A walking page
  // reached the street after the row had rammed and the town had climbed to 5, so the save is taken at 4300 (level 4
  // reached at 4101, the trike's row arriving at 4433) and the page's hero starts in the street where the scenario's
  // brawler stood (world.checkSpawn, honoured by the server under IRREVERENTS_CHECK_HOOKS only: placeForCheck in
  // src/server/game.ts). DRAFT: the tick and the spot. Fact `escalation-level4-trike-<w>x<h>`, shot `level4-trike-*`.
  { level: 4, scenario: 'step4-tier-level4-elite-row', tick: 4300, code: 'FRMC', size: { w: 844, h: 390 }, spawn: { room: 'castle-street', x: 90, feet: 176 } },
  { level: 4, scenario: 'step4-tier-level4-elite-row', tick: 4300, code: 'FRMD', size: { w: 390, h: 664 }, spawn: { room: 'castle-street', x: 90, feet: 176 } },
];

/** Push 3: the words the Hall gallery's table shows as the town drops from each saved calm level (read from content when saving), by game code. */
const calmWords: Record<string, string> = {};

/** Saves each level's world into a new store directory on its own device (a tmpfs, as the server's volume rule asks). */
async function saveLevels(rows?: number): Promise<string> {
  generateRegistries();
  const { loadContent, loadScenarios } = await import('../lib/content-files.ts');
  const { simulate } = await import('../../src/scenarios/run.ts');
  const { seedAlert } = await import('../../src/sim/npc/alert.ts');
  const { openStore } = await import('../../src/server/store.ts');
  const { createSaves } = await import('../../src/server/saves.ts');
  const loaded = loadContent();
  const content = loaded.content as any;
  if (rows) content.dispatch['castle-street'].rows = content.dispatch['castle-street'].rows.slice(0, rows);
  const base = fs.existsSync('/dev/shm') ? '/dev/shm' : os.tmpdir();
  const dir = fs.mkdtempSync(path.join(base, 'irr-escalation-'));
  const saves = createSaves(openStore(dir), { content, commit: 'escalation-shots', problem: (m: string) => console.log('save problem:', m) });
  for (const l of LEVELS) {
    const s = loadScenarios(content).scenarios.find((x: any) => x.id === l.scenario)!;
    const rec = simulate(s, content);
    const world = structuredClone(rec.history[l.tick]) as any;
    if (l.town && process.env.E2E_ESCALATION_TOWN === 'off') delete world.alerts?.courtyard;
    if (l.calm) {
      calmWords[l.code] = content.dispatch['hall-gallery'].calm?.[l.level - 1] ?? '(no calm words)';
      // Six seconds (360 ticks) from cooling, time for the page to walk into the street: the quiet clock alert-cool
      // counts, in ticks, to npcAlertCoolTime seconds.
      const need = Math.round(content.tuning.world.npcAlertCoolTime * 60);
      // The one world-construction function beside the alarm (seedAlert: not a raise; it emits nothing).
      // The ending's saves (push 4 of alert-starts-at-a-level) give ten seconds: the resize to a phone size comes first.
      seedAlert(world, content, 'hall-gallery', l.level, { x: 0, y: 0 }, need - (l.size ? 600 : 360));
    }
    if (l.spawn) world.checkSpawn = l.spawn;
    saves.save(l.code, world);
  }
  return dir;
}

function freePort(): Promise<number> {
  return new Promise((resolve) => {
    const s = net.createServer();
    s.listen(0, () => {
      const port = (s.address() as net.AddressInfo).port;
      s.close(() => resolve(port));
    });
  });
}

/** What the page drew: the pips (`level`, of the area's most), and the watch in the street by kind. */
// Brief alarm-read-on-a-phone: `covered`, a banner's drawn box overlapping the bars' strip's on this frame (both in game
// px, from the drawn record: drawn.banner's x, y, w, h and drawn.alert.strip); `both`, both were drawn.
const looked = (page: any): Promise<{ room: string; level: number; guards: number; armoured: number; trike: number; both: boolean; covered: boolean; banner: string | null }> =>
  page.evaluate(() => {
    const d = (window as any).irreverents.drawn;
    const n = (k: string): number => d.entities.filter((e: any) => e.kind === k).length;
    const b = d.banner;
    const s = d.alert?.strip;
    const both = !!(b && s && b.w !== undefined);
    const covered = both && b.x < s.x + s.w && b.x + b.w > s.x && b.y < s.y + s.h && b.y + b.h > s.y;
    return { room: d.room, level: d.alert?.level ?? 0, guards: n('guard'), armoured: n('armoured-guard'), trike: n('guard-trike'), both, covered, banner: b?.text ?? null };
  });

/**
 * Brief alarm-read-on-a-phone: whether the page's own mark is drawn (`marked`) and, if so, whether anything was drawn
 * over it after it (`covered`): the finished canvas in the mark's box against the pixels just after the mark was drawn
 * (drawn record `mark.px`, kept only while `irreverents.probeMark` is set). What is visible, not only what was drawn.
 */
const markRead = (page: any): Promise<{ marked: boolean; covered: boolean }> =>
  page.evaluate(() => {
    const w = (window as any).irreverents;
    w.probeMark = true;
    const m = w.drawn.entities.find((e: any) => e.mine)?.mark;
    if (!m?.px) return { marked: false, covered: false };
    const canvas = [...document.querySelectorAll('canvas')].find((c) => c.width > 100) as HTMLCanvasElement | undefined;
    if (!canvas) return { marked: false, covered: false };
    const now = canvas.getContext('2d')!.getImageData(m.x, m.y, m.w, m.h).data;
    let diff = 0;
    for (let i = 0; i < now.length; i++) if (now[i] !== m.px[i]) diff++;
    return { marked: true, covered: diff > 0 };
  });

/** Over `ms`, how many reads drew the page's own mark and on how many something covered it. */
async function markFor(page: any, ms: number): Promise<{ marked: number; covered: number }> {
  const n = { marked: 0, covered: 0 };
  const t0 = Date.now();
  while (Date.now() - t0 < ms) {
    const r = await markRead(page);
    if (r.marked) n.marked++;
    if (r.covered) n.covered++;
    await sleep(50);
  }
  return n;
}

/**
 * Brief found-in-a-pile: over `ms`, on how many reads the page's own mark (its box and 1 px rim) overlapped another
 * body's drawn picture (drawn record `pic`), on how many it was drawn at all, and the most it was lifted. What would
 * have caught the level-4 pile at 390x664: the mark drawn, uncovered, but sitting on the armoured guard's helmet.
 */
async function markClearFor(page: any, ms: number): Promise<{ reads: number; over: number; lifted: number; on: string[] }> {
  const n = { reads: 0, over: 0, lifted: 0, on: [] as string[] };
  const t0 = Date.now();
  while (Date.now() - t0 < ms) {
    const r = await page.evaluate(() => {
      const d = (window as any).irreverents.drawn;
      const me = d.entities.find((e: any) => e.mine);
      const m = me?.mark;
      if (!m) return null;
      const on = d.entities
        .filter((e: any) => !e.mine && e.pic && e.pic.x < m.x + m.w + 1 && e.pic.x + e.pic.w > m.x - 1 && e.pic.y < m.y + m.h + 1 && e.pic.y + e.pic.h > m.y - 1)
        .map((e: any) => e.kind);
      return { on, lifted: m.lifted ?? 0 };
    });
    if (r) {
      n.reads++;
      if (r.on.length) n.over++;
      n.lifted = Math.max(n.lifted, r.lifted);
      for (const k of r.on) if (!n.on.includes(k)) n.on.push(k);
    }
    await sleep(50);
  }
  return n;
}

/**
 * Brief yours-in-front, item 1: over `ms`, on how many reads the page's own hero's picture box changed between just
 * after he was drawn and once every body was drawn (drawn record `front`, kept only while `irreverents.probeMark` is
 * set): a body drawn over him. Marks and effects are drawn after the bodies and are not counted. `most` is the most
 * pixels of his box covered on one read.
 */
async function frontFor(page: any, ms: number): Promise<{ reads: number; over: number; most: number }> {
  const n = { reads: 0, over: 0, most: 0 };
  const t0 = Date.now();
  while (Date.now() - t0 < ms) {
    const r = await page.evaluate(() => {
      const w = (window as any).irreverents;
      w.probeMark = true;
      const f = w.drawn.entities.find((e: any) => e.mine)?.front;
      if (!f) return null;
      let diff = 0;
      for (let i = 0; i < f.mine.length; i += 4) if (f.mine[i] !== f.bodies[i] || f.mine[i + 1] !== f.bodies[i + 1] || f.mine[i + 2] !== f.bodies[i + 2] || f.mine[i + 3] !== f.bodies[i + 3]) diff++;
      return diff;
    });
    if (r !== null) {
      n.reads++;
      if (r > 0) n.over++;
      n.most = Math.max(n.most, r);
    }
    await sleep(50);
  }
  return n;
}

/** Walks the page east (the stick held right) until it is in the street, or `ms` passes. */
async function intoStreet(ph: any, ms = 12000): Promise<boolean> {
  const stick = await ph.page.evaluate(() => {
    const el = document.querySelector('[data-stick]');
    if (!el) return null;
    const b = el.getBoundingClientRect();
    return { x: Math.round(b.left + b.width * 0.9), y: Math.round(b.top + b.height / 2) };
  });
  if (!stick) return false;
  await ph.cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ ...stick, id: 1 }] });
  const ok = await ph.page.waitForFunction(() => (window as any).irreverents.drawn.room === 'castle-street', null, { polling: 'raf', timeout: ms }).then(
    () => true,
    () => false,
  );
  // A few steps on into the street, so the edge of the view is past the door.
  await sleep(500);
  await ph.cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  return ok;
}

/** Walks the page's own hero east (the stick held right) until no person the page draws stands within `gap` px of him across, or `ms` passes. */
async function walkClear(ph: any, gap = 40, ms = 3000): Promise<void> {
  const clear = (): Promise<boolean> =>
    ph.page.evaluate((gap: number) => {
      const d = (window as any).irreverents.drawn;
      const me = d.entities.find((e: any) => e.mine);
      if (!me) return true;
      return d.entities.every((e: any) => e.mine || e.player !== null || e.mood === undefined || Math.abs(e.x - me.x) > gap);
    }, gap);
  if (await clear()) return;
  const stick = await ph.page.evaluate(() => {
    const el = document.querySelector('[data-stick]');
    if (!el) return null;
    const b = el.getBoundingClientRect();
    return { x: Math.round(b.left + b.width * 0.9), y: Math.round(b.top + b.height / 2) };
  });
  if (!stick) return;
  await ph.cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ ...stick, id: 1 }] });
  const t0 = Date.now();
  while (Date.now() - t0 < ms && !(await clear())) await sleep(50);
  await ph.cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await sleep(250);
}

/**
 * Brief found-in-a-pile, item 2: the page starts in the street (world.checkSpawn) at a phone size and waits up to 20 s
 * for a frame that draws level 4 with a `guard-trike` whole on the canvas and its driver (the trike's id without
 * `:ride`) drawn with its middle inside the trike's picture, 16 px clear of both edges, and no other body over it; that frame is shot (`level4-trike-<w>x<h>.png`). Fact `escalation-level4-trike-*`.
 */
async function trikeShot(kit: EscalationKit, ph: any, size: { w: number; h: number }): Promise<void> {
  await ph.page.setViewportSize({ width: size.w, height: size.h });
  const seen = await ph.page
    .waitForFunction(
      () => {
        const d = (window as any).irreverents?.drawn;
        if (!d || d.room !== 'castle-street' || d.alert?.level !== 4) return false;
        const canvas = [...document.querySelectorAll('canvas')].find((c) => c.width > 100) as HTMLCanvasElement | undefined;
        if (!canvas) return false;
        return d.entities.some((t: any) => {
          if (t.kind !== 'guard-trike' || !t.pic || !t.id.endsWith(':ride')) return false;
          const p = t.pic;
          if (p.x < 16 || p.y < 0 || p.x + p.w > canvas.width - 16 || p.y + p.h > canvas.height) return false;
          const driver = d.entities.find((e: any) => e.id === t.id.slice(0, -':ride'.length));
          const mid = driver?.pic ? driver.pic.x + driver.pic.w / 2 : -1e9;
          if (mid < p.x || mid > p.x + p.w) return false;
          // In the clear: no body but its driver drawn over the trike's picture (upright, it was first met buried in the pile).
          return d.entities.every((o: any) => o === t || o === driver || !o.pic || o.pic.x >= p.x + p.w || o.pic.x + o.pic.w <= p.x || o.pic.y >= p.y + p.h || o.pic.y + o.pic.h <= p.y);
        });
      },
      null,
      { polling: 'raf', timeout: 20000 },
    )
    .then(
      () => true,
      () => false,
    );
  if (seen && kit.shots) await ph.page.screenshot({ path: path.join(kit.out, `level4-trike-${size.w}x${size.h}.png`) });
  // Brief yours-in-front, item 1: beside the trike's pile too, no body is drawn over the page's own hero.
  const fr = await frontFor(ph.page, 1000);
  kit.fact(`escalation-mine-front-level4-trike-${size.w}x${size.h}`, fr.reads > 0 && fr.over === 0, `the page's own hero read on ${fr.reads} read(s) (expected 1 or more), a body drawn over him on ${fr.over} (expected 0; at most ${fr.most} px of his picture)`);
  const d = await ph.page.evaluate(() => {
    const r = (window as any).irreverents.drawn;
    return { room: r.room, level: r.alert?.level ?? 0, trikes: r.entities.filter((e: any) => e.kind === 'guard-trike').length };
  });
  kit.fact(`escalation-level4-trike-${size.w}x${size.h}`, seen, `started in the street, the page ${seen ? 'drew' : 'did NOT draw, in 20 s,'} level 4 with a guard-trike whole on the canvas and its driver on it (last read: ${d.room}, level ${d.level}, ${d.trikes} trike(s))`);
}

/**
 * Brief found-in-a-pile, item 2: the start position is the check's alone. placeForCheck moves a joiner to a world's
 * checkSpawn only when the server runs with check hooks; without them the same world and body are left as spawned.
 */
async function checkSpawnGated(kit: EscalationKit): Promise<void> {
  const { loadContent } = await import('../lib/content-files.ts');
  const { placeForCheck } = await import('../../src/server/game.ts');
  const content = loadContent().content as any;
  const world: any = { checkSpawn: { room: 'castle-street', x: 90, feet: 176 } };
  const body = (): any => ({ id: 'p:check', kind: 'hero', room: content.game.startRoom, x: 10, y: 20, vx: 0, vy: 0 });
  const off = body();
  const movedOff = placeForCheck(world, content, off, false);
  const on = body();
  const movedOn = placeForCheck(world, content, on, true);
  const ok = !movedOff && off.room === content.game.startRoom && off.x === 10 && movedOn && on.room === 'castle-street' && on.x === 90;
  kit.fact('escalation-check-spawn-gated', ok, `without check hooks the joiner stays where spawned (${off.room} at ${off.x}); with them it starts at the saved spot (${on.room} at ${on.x})`);
}

export interface EscalationKit {
  browser: any;
  devices: any;
  out: string;
  fact: (name: string, ok: boolean, detail: string) => void;
  errors: string[];
  shots?: boolean;
}

/**
 * The facts: `escalation-level4` (in the street, the page draws 4 pips lit, at least one armoured guard and the
 * watch's trike), `escalation-level5` (5 pips lit, at least two armoured guards). Each starts its own local server
 * on a store holding the two saved levels.
 */
export async function escalationFacts(kit: EscalationKit): Promise<void> {
  const rows = Number(process.env.E2E_ESCALATION_ROWS) || undefined;
  const dir = await saveLevels(rows);
  const port = await freePort();
  const child = spawn(process.execPath, [path.join(root, 'dist/server.cjs')], { env: { ...process.env, PORT: String(port), RAILWAY_VOLUME_MOUNT_PATH: dir, RAILWAY_VOLUME_NAME: 'escalation-local', IRREVERENTS_CHECK_HOOKS: '1' }, stdio: ['ignore', 'ignore', 'inherit'] });
  const base = `http://127.0.0.1:${port}`;
  try {
    for (let i = 0; i < 50; i++) {
      if (await fetch(`${base}/healthz`).then((r) => r.ok, () => false)) break;
      await sleep(100);
    }
    const health = await fetch(`${base}/healthz`).then((r) => r.json(), () => null);
    if (!health?.store?.lasting) kit.fact('escalation-store', false, `the local server's store does not last (${JSON.stringify(health?.store)}): the saved levels cannot load`);
    const k: Kit = { browser: kit.browser, devices: kit.devices, base, out: kit.out, fact: kit.fact, errors: kit.errors };
    await checkSpawnGated(kit);
    for (const l of LEVELS) {
      const ph = await phone(k, `${base}/?room=game-${l.code}`, `escalation-${l.level}`);
      if (l.spawn) {
        await trikeShot(kit, ph, l.size!);
        await ph.ctx.close();
        continue;
      }
      const inStreet = await intoStreet(ph);
      // The ending's phone size, set once in the street (walking in at an upright size did not reach it in time).
      if (l.size) await ph.page.setViewportSize({ width: l.size.w, height: l.size.h });
      await settle(ph);
      // Over 2 s, the most of each the page draws (people walk in and out of view).
      const best = { level: 0, guards: 0, armoured: 0, trike: 0, both: 0, covered: 0 };
      const t0 = Date.now();
      while (Date.now() - t0 < 2000) {
        const s = await looked(ph.page);
        if (s.both) best.both++;
        if (s.covered) best.covered++;
        if (s.room === 'castle-street') {
          best.level = Math.max(best.level, s.level);
          best.guards = Math.max(best.guards, s.guards);
          best.armoured = Math.max(best.armoured, s.armoured);
          best.trike = Math.max(best.trike, s.trike);
        }
        await sleep(100);
      }
      if (l.calm) {
        // Over 10 s from the street: the most pips drawn, whether the bar that went out blinked (drawn.alert.dropped),
        // the level after, and the banners drawn.
        const words = calmWords[l.code] ?? '';
        const seen = { most: 0, dropped: 0, after: 99, banner: false, both: 0, covered: 0 };
        const t1 = Date.now();
        while (Date.now() - t1 < 10000) {
          const d = await ph.page.evaluate(() => {
            const r = (window as any).irreverents.drawn;
            return { level: r.alert?.level ?? 0, dropped: r.alert?.dropped ?? null, banner: r.banner?.text ?? null, room: r.room };
          });
          const v = await looked(ph.page);
          if (v.both) seen.both++;
          if (v.covered) seen.covered++;
          if (d.room === 'castle-street') {
            seen.most = Math.max(seen.most, d.level);
            if (d.dropped === l.level) seen.dropped++;
            if (seen.most === l.level) seen.after = Math.min(seen.after, d.level);
            // The ending's shot (push 4 of alert-starts-at-a-level) waits for the bar to be mid-blink as well.
            if (d.banner === words && !seen.banner && (!l.size || d.dropped === l.level)) {
              seen.banner = true;
              const name = l.size ? 'ending' : 'calm';
              if (kit.shots) await ph.page.screenshot({ path: path.join(kit.out, `${name}-${ph.page.viewportSize().width}x${ph.page.viewportSize().height}.png`) });
            }
          }
          await sleep(50);
        }
        // Brief alarm-read-on-a-phone: what is visible, not only what was drawn. A banner with the strip up must sit
        // clear of it (its box never overlaps the strip's), and the two must have been up together at least once.
        const clear = seen.both > 0 && seen.covered === 0;
        const ok = inStreet && seen.most === l.level && seen.after === l.level - 1 && seen.dropped > 0 && seen.banner && clear;
        kit.fact(l.size ? `escalation-ending-${l.size.w}x${l.size.h}` : 'escalation-calm', ok, `in the street (${inStreet}) the page drew ${seen.most} pip(s) at most (expected ${l.level}), then ${seen.after} (expected ${l.level - 1}); the bar that went out blinked on ${seen.dropped} read(s) (expected 1 or more); the banner "${words}" ${seen.banner ? 'was' : 'was NOT'} drawn; a banner was up with the strip on ${seen.both} read(s) (expected 1 or more), over it on ${seen.covered} (expected 0)`);
        await ph.ctx.close();
        continue;
      }
      if (l.town) {
        kit.fact('escalation-town', inStreet && best.level === l.level && best.covered === 0, `in the street (${inStreet}), its own alert 4, with the courtyard at 5 by a report there, the page drew ${best.level} pip(s) lit (expected the town's ${l.level}); a banner over the strip on ${best.covered} read(s) (expected 0)`);
        await ph.ctx.close();
        continue;
      }
      // Brief alarm-read-on-a-phone: in the street at this level (a pile at the west door), the page's own mark is
      // drawn and nothing is drawn over it, at the page's size, then (with the shots) at each phone size.
      const marks = await markFor(ph.page, 2000);
      kit.fact(`escalation-mine-marked-level${l.level}`, marks.marked > 0 && marks.covered === 0, `the page's own mark drawn on ${marks.marked} read(s) (expected 1 or more), something over it on ${marks.covered} (expected 0)`);
      // Brief found-in-a-pile: at each phone size (with or without the shots), the mark also stands clear of every
      // other body's drawn picture (escalation-mine-clear-*); before, only at the shots' sizes and only "uncovered".
      {
        for (const s of [{ w: 844, h: 390 }, { w: 390, h: 664 }]) {
          await ph.page.setViewportSize({ width: s.w, height: s.h });
          await sleep(400);
          // The blind look at push 1's shots (docs/plan/step-8.md, last section): the page's own hero stood inside the
          // pile at the west door and could not be found. At 5 the shot is taken once he has walked clear of the watch
          // (at 4, walking lets the live world climb to 5 before the shot, and the trike drives off the view).
          if (l.level === 5) await walkClear(ph);
          const clear = await markClearFor(ph.page, 1000);
          kit.fact(`escalation-mine-clear-level${l.level}-${s.w}x${s.h}`, clear.reads > 0 && clear.over === 0, `the page's own mark read on ${clear.reads} read(s) (expected 1 or more), over another body's picture on ${clear.over} (expected 0${clear.on.length ? `; over ${clear.on.join(', ')}` : ''}); lifted ${clear.lifted} px at most`);
          // Brief yours-in-front, item 1: no other body is drawn over the page's own hero (he is drawn last on his page).
          const fr = await frontFor(ph.page, 1000);
          kit.fact(`escalation-mine-front-level${l.level}-${s.w}x${s.h}`, fr.reads > 0 && fr.over === 0, `the page's own hero read on ${fr.reads} read(s) (expected 1 or more), a body drawn over him on ${fr.over} (expected 0; at most ${fr.most} px of his picture)`);
          if (kit.shots) await ph.page.screenshot({ path: path.join(kit.out, `level${l.level}-${s.w}x${s.h}.png`) });
          const at = await markFor(ph.page, 1000);
          kit.fact(`escalation-mine-marked-level${l.level}-${s.w}x${s.h}`, at.marked > 0 && at.covered === 0, `the page's own mark drawn on ${at.marked} read(s) (expected 1 or more), something over it on ${at.covered} (expected 0)`);
        }
      }
      const ok = inStreet && best.level === l.level && best.armoured >= (l.level === 4 ? 1 : 2) && (l.level !== 4 || best.trike >= 1) && best.covered === 0;
      kit.fact(`escalation-level${l.level}`, ok, `in the street (${inStreet}) the page drew ${best.level} pip(s) lit (expected ${l.level}), ${best.guards} guard(s), ${best.armoured} armoured guard(s)${l.level === 4 ? ` and ${best.trike} trike(s) (expected 1 or more)` : ''}; a banner over the strip on ${best.covered} read(s) (expected 0)`);
      await ph.ctx.close();
    }
  } finally {
    // Stopped, the server saves the games it holds: let it finish before its store goes.
    const gone = new Promise((r) => child.once('exit', r));
    child.kill();
    await Promise.race([gone, sleep(5000)]);
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

// Alone: the shots, into docs/plan/step-4-shots/escalation/ unless another directory is given.
if (import.meta.url === `file://${process.argv[1]}`) {
  const { chromium, devices } = createRequire(import.meta.url)('playwright') as any;
  const out = path.resolve(process.argv[2] ?? path.join(root, 'docs/plan/step-4-shots/escalation'));
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  const errors: string[] = [];
  let bad = 0;
  await escalationFacts({
    browser,
    devices,
    out,
    errors,
    shots: true,
    fact: (name, ok, detail) => {
      if (!ok) bad++;
      console.log(ok ? 'ok  ' : 'FAIL', name, '-', detail);
    },
  });
  for (const e of errors) console.log('page error:', e);
  await browser.close();
  process.exit(bad || errors.length ? 1 : 0);
}
