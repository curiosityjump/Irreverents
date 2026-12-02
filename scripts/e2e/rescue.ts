// Step 13's facts inside `npm run e2e` (one call line in scripts/e2e.ts): a
// phone-sized page, by touch only, walks from the start room through the
// courtyard into the Bandit Camp; on entering, the page's own record of
// what it drew (`drawn.recruits`) lists the captive's cage, shut, and the
// captive's call (over the cage or at the screen's edge), and the party
// plate (`drawn.hud`) lists the party's faces. The timed hold is left to the
// scenarios and scripts/checks/step13-roster.ts (deterministic touches only).
// docs/mechanisms/recruits.md.
//
// Brief camp-cage-twin (the hidden recruit's facts, for the camp): then the
// page stands its own hero in the cage's middle facing west (its own body is
// the page's to simulate, docs/mechanisms/network.md; the walk there unseen
// is the ledge's timing, which touch at a phone's latency does not keep), and
// deals with the camp's second fighter by play, by touch: Grab as he arrives
// to strike, Attack to throw him west (scenarios/step13-camp-cage-thrown-first
// is the same play in the sim; left alone he knocks the hero off,
// step13-camp-cage-knocked-off). Then Use held by touch frees the skirmisher:
// the banner is his shown name and "joins!" with his own face flashed
// (rescue-banner), at the banner's left end, never over the party plate
// (rescue-face-in-banner; brief trike-rams-camp-seen item 3); a tap of Use
// swaps him in, standing in the open cage, which
// is drawn behind the bodies (rescue-open-cage). Mid-hold, the shut cage is
// drawn behind the bodies too, the hero in front of its bars (rescue-hold-seen;
// brief trike-rams-camp-seen item 2). Shots rescue-gauge,
// rescue-freed and rescue-swapped at 844x390 and 390x664 through the kept
// shots folder (E2E_SHOTS=1 writes docs/plan/step-13-shots/).
// Control: E2E_TOUCH_BREAK=interact takes the Use button off the page: the
// hold never starts, and rescue-banner and rescue-open-cage fail.
import path from 'node:path';
import { me, phone, pointOn, standAt, tap } from '../lib/e2e-touch.ts';
import type { Kit, Phone } from '../lib/e2e-touch.ts';
import { CAPTIVE_SEEN, captiveVerdict, FLASH_FAULT, shots } from './hidden-recruit.ts';
import { pushUp, walkInto } from './outpost.ts';

const sleep = (ms: number): Promise<void> => new Promise((r) => setTimeout(r, ms));

/* eslint-disable @typescript-eslint/no-explicit-any */

export async function rescueFacts(kit: Kit & { shots?: string }): Promise<void> {
  const { fact } = kit;
  const dir = kit.shots ?? '';
  const url = `${kit.base}/?room=e2e-rescue-${Math.random().toString(36).slice(2, 10)}`;
  const ph = await phone(kit, url, 'rescue');
  try {
    const toStreet = await walkInto(ph, 1, 'castle-street');
    const toCourtyard = toStreet && (await walkInto(ph, 1, 'courtyard'));
    const door = await ph.page.evaluate(() => {
      const c = (window as any).irreverents.content;
      const d = c.rooms.courtyard.doors.find((x: any) => x.id === 'to-outpost');
      const w = c.characters[(window as any).irreverents.drawn.me.kind].box.w;
      return { x: d.tx * c.rooms.courtyard.tile + (c.rooms.courtyard.tile - w) / 2 - 4, rec: c.recruits['camp-captive'] };
    });
    if (toCourtyard) await standAt(ph, door.x, 1);
    await pushUp(ph);
    let inside = false;
    try {
      await ph.page.waitForFunction(() => (window as any).irreverents.drawn.room === 'outpost', null, { polling: 'raf', timeout: 4000 });
      inside = true;
    } catch {
      // reported below
    }
    // The call comes every callEvery seconds; wait one round and a bit for it, recording every frame.
    let seen: { cage: any; call: any; faces: any } = { cage: null, call: null, faces: null };
    if (inside) {
      try {
        const h = await ph.page.waitForFunction(
          () => {
            const d = (window as any).irreverents.drawn;
            const cage = (d.recruits?.cages ?? []).find((c: any) => c.id === 'camp-captive');
            const call = (d.recruits?.calls ?? []).find((c: any) => c.id === 'camp-captive');
            return cage && call ? { cage, call, faces: d.hud?.faces ?? null } : false;
          },
          null,
          { polling: 'raf', timeout: (door.rec?.callEvery ?? 6) * 1000 + 3000 },
        );
        seen = (await h.jsonValue()) as typeof seen;
      } catch {
        seen.cage = await ph.page.evaluate(() => ((window as any).irreverents.drawn.recruits?.cages ?? [])[0] ?? null);
      }
    }
    await ph.page.screenshot({ path: path.join(kit.out, 'e2e-rescue-camp.png') });
    fact(
      'rescue-cage',
      inside && seen.cage?.open === false && seen.cage?.character === door.rec?.character && !!seen.call,
      `by touch, a phone walked into the camp (${inside}); its page drew the cage ${seen.cage ? `with the ${seen.cage.character}, ${seen.cage.open ? 'OPEN' : 'shut'}` : 'NOT AT ALL'} and the captive's call ${seen.call ? `(${seen.call.at === 'edge' ? "at the screen's edge" : 'over the cage'})` : 'NOT within one round'}`,
    );
    const faces = (seen.faces ?? []) as { kind: string }[];
    fact('rescue-plate', faces.length === 3, `the party plate lists ${faces.length} faces (${faces.map((f) => f.kind).join(', ') || 'none'}): the party, the viewer's own first`);
    // ---- Brief camp-cage-twin: free him by play and touch, then read the banner, his face and the open cage. ----
    const freed = inside ? await freeByPlay(ph, dir) : null;
    const name = (await ph.page.evaluate(() => (window as any).irreverents.content.characters.skirmisher?.name ?? null)) as string | null;
    const want = `${name} joins!`;
    fact(
      'rescue-banner',
      !!freed?.open && freed.banner === want && !freed.banners.some((t) => /graybox/i.test(t)) && freed.flashFace === 'hud-face-skirmisher',
      freed
        ? `the second fighter ${freed.thrown ? 'grabbed and thrown by touch' : `NOT thrown (${freed.why})`}; standing in the cage's middle the Use button said ${JSON.stringify(freed.state)}, a touch held on it filled the hold to ${Math.round(freed.gauge * 100)}% and the page drew the cage ${freed.open ? 'open' : 'STILL SHUT'}; the rescue's banner read ${JSON.stringify(freed.banner)} (expected ${JSON.stringify(want)}, no "Graybox"), the flash beside the plate drew ${freed.flashFace === undefined ? 'NOTHING seen' : freed.flashFace === null ? 'a COLOUR SQUARE (no cut face)' : freed.flashFace}`
        : 'never in the camp',
    );
    // Brief trike-rams-camp-seen item 2: the hero holding Use at the shut cage is drawn in front of its bars.
    const h = freed?.held;
    fact(
      'rescue-hold-seen',
      !!h && h.overlaps && h.cage?.open === false && (h.cage?.gauge ?? 0) > 0 && h.cage?.layer === 'behind',
      h
        ? `mid-hold the hero's box ${h.overlaps ? 'overlaps' : 'does NOT overlap'} the cage's tiles; the page drew the cage ${h.cage ? `${h.cage.open ? 'OPEN' : 'shut'}, gauge ${Math.round((h.cage.gauge ?? 0) * 100)}%, ${h.cage.layer === 'behind' ? 'behind the bodies (the hero in front of its bars)' : `in the ${h.cage.layer} layer, its bars OVER the hero`}` : 'NOT AT ALL'}`
        : 'never held Use at the shut cage',
    );
    const fl = freed?.flash;
    fact(
      'rescue-face-in-banner',
      !!fl && fl.frames > 0 && fl.bad === 0,
      fl ? `the freed hero's face was drawn on ${fl.frames} frames; ${fl.bad === 0 ? 'on every one inside the "joins!" banner and over no part of the party plate' : `on ${fl.bad} of them not: ${fl.why}`}` : 'never freed',
    );
    // Brief yours-in-front, item 2: the captive is seen mid-hold (stepped aside in his cage) and once freed (beside it).
    const cs = freed?.captive;
    const cv = captiveVerdict(cs, 'his picture');
    fact('rescue-captive-seen', cv.ok, cv.why);
    const c = freed?.inCage;
    fact(
      'rescue-open-cage',
      !!c && freed!.swapped && c.overlaps && c.cage?.open === true && c.cage?.layer === 'behind',
      c
        ? `a tap of Use at the open cage ${freed!.swapped ? 'swapped the skirmisher in' : 'did NOT swap him in'}: he stands at x ${c.x} (${c.overlaps ? 'inside' : 'OUTSIDE'} the cage's ${c.x0}-${c.x1}); the open cage was drawn ${c.cage ? (c.cage.layer === 'behind' ? 'behind the bodies' : `in the ${c.cage.layer ?? 'FRONT'} layer, OVER him`) : 'NOT AT ALL'}`
        : 'never freed, so never stood in the open cage',
    );
  } finally {
    await ph.ctx.close();
  }
}

interface Freed {
  thrown: boolean;
  why: string;
  state: string | null;
  gauge: number;
  open: boolean;
  banner: string | null;
  banners: string[];
  flashFace?: string | null;
  flash?: { frames: number; bad: number; why: string };
  swapped: boolean;
  /** Brief trike-rams-camp-seen item 2: mid-hold, the shut cage's drawn record and whether the hero's box overlaps its tiles. */
  held?: { cage: any; overlaps: boolean } | null;
  inCage: { cage: any; overlaps: boolean; x: number; x0: number; x1: number } | null;
  /** Brief yours-in-front, item 2: the captive's drawn picture against the hero's, mid-hold and once freed (CAPTIVE_SEEN). */
  captive?: { hold: { frames: number; most: number; apart: number }; freed: { frames: number; most: number } };
}

/** Mid-hold: the shut camp cage as the page drew it this frame, and whether the page's own hero's box overlaps its tiles. */
const heldAt = (ph: Phone): Promise<Freed['held']> =>
  ph.page.evaluate(() => {
    const irr = (window as any).irreverents;
    const d = irr.drawn;
    const rec = irr.content.recruits['camp-captive'];
    const T = irr.content.rooms[rec.room].tile;
    const box = irr.content.characters[d.me.kind].box;
    const cage = (d.recruits?.cages ?? []).find((x: any) => x.id === 'camp-captive') ?? null;
    const x0 = rec.tile[0] * T;
    return { cage, overlaps: d.me.x < x0 + rec.w * T && d.me.x + box.w > x0 };
  });

/** The page's own hero stood in the camp cage's middle, facing west (its own body is the page's to move). */
const standInCage = (ph: Phone): Promise<void> =>
  ph.page.evaluate(() => {
    const irr = (window as any).irreverents;
    const mine = irr.world.entities.find((e: any) => e.player === irr.player);
    const r = irr.content.recruits['camp-captive'];
    const T = irr.content.rooms[r.room].tile;
    const box = irr.content.characters[mine.kind].box;
    mine.x = r.tile[0] * T + (r.w * T - box.w) / 2;
    mine.y = (r.tile[1] + 1) * T - box.h;
    mine.vx = 0;
    mine.vy = 0;
    mine.facing = -1;
  });

/**
 * Where the page drew the camp's second fighter against its own hero: the gap from his front to the hero's back.
 * Read from what was drawn: `window.irreverents.world` is the page's first world object, which later snapshots
 * replace (src/client/main.ts sets it once), so the camp's people are never in it.
 */
const fighter = (ph: Phone): Promise<{ gap: number } | null> =>
  ph.page.evaluate(() => {
    const irr = (window as any).irreverents;
    const d = irr.drawn;
    const f = d.entities.find((e: any) => e.id === 'camp-fighter-2');
    if (!f || !d.me || d.room !== 'outpost') return null;
    return { gap: d.me.x - (f.x + irr.content.characters['outpost-fighter'].box.w) };
  });

/**
 * By touch: the second fighter grabbed as he arrives and thrown west, then Use held until the cage is drawn open
 * (a shot of the gauge on the way, upright and sideways: the first hold is let go at about half for the upright
 * shot), then a tap of Use to swap him in. Every frame is read by the page itself.
 */
async function freeByPlay(ph: Phone, dir: string): Promise<Freed> {
  const out: Freed = { thrown: false, why: '', state: null, gauge: 0, open: false, banner: null, banners: [], swapped: false, inCage: null };
  await ph.page.addScriptTag({ content: FLASH_FAULT });
  await ph.page.addScriptTag({ content: CAPTIVE_SEEN });
  await ph.page.evaluate(() => {
    const w = window as any;
    w.__rescue = { gauge: 0, banners: [], banner: null, flashFace: undefined, flashFrames: 0, flashBad: 0, flashWhy: '' };
    const look = (): void => {
      const d = w.irreverents.drawn;
      w.__captiveSee(d, 'camp-captive');
      const c = (d.recruits?.cages ?? []).find((x: any) => x.id === 'camp-captive');
      if (c?.gauge) w.__rescue.gauge = Math.max(w.__rescue.gauge, c.gauge);
      const b = d.banner;
      if (b && !w.__rescue.banners.includes(b.text)) w.__rescue.banners.push(b.text);
      if (b?.key === 'rescue:camp-captive' && w.__rescue.banner === null) w.__rescue.banner = b.text;
      if (d.recruits?.flash && w.__rescue.flashFace === undefined) w.__rescue.flashFace = d.recruits.flashFace ?? null;
      // Brief trike-rams-camp-seen item 3: every frame the face is drawn, its box inside the banner's, clear of the plate's.
      if (d.recruits?.flash) {
        w.__rescue.flashFrames++;
        const why = w.__flashFault(d.recruits.flashBox, b, d.hud?.box);
        if (why) {
          w.__rescue.flashBad++;
          w.__rescue.flashWhy ||= why;
        }
      }
      requestAnimationFrame(look);
    };
    requestAnimationFrame(look);
  });
  // He comes at a hero in his look (east 7 s of 10); at most two rounds of his routine.
  for (let round = 0; round < 3 && !out.thrown; round++) {
    await standInCage(ph);
    const end = Date.now() + 12000;
    let f = await fighter(ph);
    while (Date.now() < end && f && !(f.gap <= 6 && f.gap > -12)) {
      await sleep(16);
      f = await fighter(ph);
    }
    if (!f) {
      out.why = `the page has no second fighter in the camp `;
      break;
    }
    if (!(f.gap <= 6 && f.gap > -12)) {
      out.why = `he never came within reach (gap ${Math.round(f.gap)} px)`;
      continue;
    }
    await tap(ph, 'grab', 60);
    try {
      await ph.page.waitForFunction(
        () => {
          const d = (window as any).irreverents.drawn;
          const f = d.entities.find((e: any) => e.id === 'camp-fighter-2');
          return !!f && !!d.me && f.y < d.me.y - 4;
        },
        null,
        { polling: 'raf', timeout: 1500 },
      );
    } catch {
      out.why = `the grab did not lift him (gap ${Math.round(f.gap)} px)`;
      await sleep(3000);
      continue;
    }
    await sleep(150);
    await tap(ph, 'attack', 60);
    out.thrown = true;
  }
  if (!out.thrown) return out;
  await sleep(600);
  // Back to the cage's middle if the throw or the swing moved the hero.
  const r = await ph.page.evaluate(() => {
    const irr = (window as any).irreverents;
    const rec = irr.content.recruits['camp-captive'];
    const T = irr.content.rooms[rec.room].tile;
    return { mid: rec.tile[0] * T + (rec.w * T) / 2, w: irr.content.characters[irr.drawn.me.kind].box.w };
  });
  if (Math.abs((await me(ph)).x + r.w / 2 - r.mid) > 6) await standAt(ph, r.mid - r.w / 2, -1);
  if (process.env.E2E_TOUCH_BREAK === 'interact') await ph.page.addStyleTag({ content: '[data-action="interact"] { display: none !important; }' });
  out.state = await ph.page.evaluate(() => (document.querySelector('#actions [data-action="interact"]') as HTMLElement | null)?.dataset.state ?? null);
  const hold = async (ms: number | null): Promise<boolean> => {
    const use = await pointOn(ph, '[data-action="interact"]');
    if (!use) return false;
    await ph.cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ ...use, id: 2 }] });
    let open = false;
    if (ms !== null) await sleep(ms);
    else {
      try {
        await ph.page.waitForFunction(() => ((window as any).irreverents.drawn.recruits?.cages ?? []).some((x: any) => x.id === 'camp-captive' && x.open), null, { polling: 'raf', timeout: 4000 });
        open = true;
      } catch {
        // reported by the fact
      }
    }
    await ph.cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    return open;
  };
  // The gauge upright: held a second (about half of 2.2 s), shot, let go; then sideways, held through.
  const was = ph.page.viewportSize();
  if (dir) {
    await ph.page.setViewportSize({ width: 390, height: 664 });
    await sleep(400);
    const use = await pointOn(ph, '[data-action="interact"]');
    if (use) {
      await ph.cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ ...use, id: 2 }] });
      await sleep(1100);
      out.held = await heldAt(ph);
      await ph.page.screenshot({ path: path.join(dir, 'rescue-gauge-390x664.png') });
      await ph.cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    }
    await ph.page.setViewportSize(was);
    await sleep(400);
    const use2 = await pointOn(ph, '[data-action="interact"]');
    if (use2) {
      await ph.cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ ...use2, id: 2 }] });
      await sleep(1100);
      await ph.page.screenshot({ path: path.join(dir, 'rescue-gauge-844x390.png') });
      try {
        await ph.page.waitForFunction(() => ((window as any).irreverents.drawn.recruits?.cages ?? []).some((x: any) => x.id === 'camp-captive' && x.open), null, { polling: 'raf', timeout: 3000 });
        out.open = true;
      } catch {
        // reported by the fact
      }
      await ph.cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    }
  } else {
    // Brief trike-rams-camp-seen item 2: read the cage mid-hold (half of it), then hold through.
    const use = await pointOn(ph, '[data-action="interact"]');
    if (use) {
      await ph.cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ ...use, id: 2 }] });
      await sleep(900);
      out.held = await heldAt(ph);
      await ph.cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      await sleep(100);
    }
    out.open = await hold(null);
  }
  await sleep(250);
  const seen = (await ph.page.evaluate(() => (window as any).__rescue)) as { gauge: number; banners: string[]; banner: string | null; flashFace?: string | null; flashFrames: number; flashBad: number; flashWhy: string };
  out.flash = { frames: seen.flashFrames, bad: seen.flashBad, why: seen.flashWhy };
  out.gauge = seen.gauge;
  out.banners = seen.banners;
  out.banner = seen.banner;
  out.flashFace = seen.flashFace;
  if (!out.open) return out;
  await shots(ph, dir, 'rescue-freed');
  out.captive = await ph.page.evaluate(() => (window as any).__captive);
  // A tap of Use at the open cage (within its offer) swaps him in on this phone's slot.
  await tap(ph, 'interact');
  try {
    await ph.page.waitForFunction(() => (window as any).irreverents.drawn.me.kind === 'skirmisher', null, { polling: 'raf', timeout: 3000 });
    out.swapped = true;
  } catch {
    return out;
  }
  await sleep(500);
  out.inCage = (await ph.page.evaluate(() => {
    const irr = (window as any).irreverents;
    const d = irr.drawn;
    const rec = irr.content.recruits['camp-captive'];
    const T = irr.content.rooms[rec.room].tile;
    const box = irr.content.characters[d.me.kind].box;
    const cage = (d.recruits?.cages ?? []).find((x: any) => x.id === 'camp-captive') ?? null;
    const x0 = rec.tile[0] * T;
    return { cage, overlaps: d.me.x < x0 + rec.w * T && d.me.x + box.w > x0, x: Math.round(d.me.x), x0, x1: x0 + rec.w * T };
  })) as Freed['inCage'];
  await shots(ph, dir, 'rescue-swapped');
  return out;
}
