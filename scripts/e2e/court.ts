// Step 6, the court on a phone (brief step-6-court-phone): the court's two reactions, played by touch
// only on a phone-sized page in a private world, each read from what the page drew
// (`window.irreverents.drawn`), never from server state. Called from scripts/e2e.ts. The simulation's
// proofs are scenarios/step6-court-pills-seen, -pills-unseen and -king-hit; the page follows their path.
//
// court-pills-seen: the page's hero (the party's first member, the grappler) jumps from the floor to
// the low east balcony and on up to the advisor's, turns west to his pills and, the moment the page
// draws the advisor turning to face them (his sight band facing west), taps Use. The page must draw the
// advisor upset (mood 2) within three seconds, and then a body of the town's watch (the throne room's
// dispatch row, ids `throne-room:help…`) drawn in the throne room within 25 s (the simulation: the gong
// rung about 6 s after the take, the row in about 6 s after that).
// Control, run once by hand: E2E_COURT_CONTROL=unseen takes the pills the moment the page draws him
// glancing east instead (his 1.5 s away from them): nobody's mood moves, no watch comes, the fact fails.
//
// court-champion: a second page, its own private world: the grappler hops west onto the dais east of
// the king and taps attack, stepping after him, until the page draws the king at mood 3 (two hits; each
// in the sight of the champion on the low east balcony). The page must then draw the champion at mood 3,
// off his balcony (feet at the floor, y 240, not the balcony's 192) and west of where he stood.
// Control, run once by hand: E2E_COURT_CONTROL=no-hits climbs onto the dais the same way and taps
// nothing: the champion is drawn on his balcony to the end and the fact fails.
//
// Each fact keeps a shot of its end state at 844x390 (iPhone 14 sideways) and, the same page turned to
// 390x664, upright: court-pills-*.png and court-champion-*.png in the run's out folder.
//
// DRAFT: every time limit and margin here is a first pass from a few measured runs.
import path from 'node:path';
import { me, phone, pointOn, settle, steer, tap } from '../lib/e2e-touch.ts';
import type { Kit, Phone } from '../lib/e2e-touch.ts';

/* eslint-disable @typescript-eslint/no-explicit-any */
const sleep = (ms: number): Promise<void> => new Promise((r) => setTimeout(r, ms));
const CONTROL = process.env.E2E_COURT_CONTROL ?? '';
/** Feet heights in the throne room (content/rooms/throne-room.json, 16 px tiles): the floor, the low balconies (row 12), the advisor's (row 9). */
const FLOOR = 240;
const LOW = 192;
const HIGH = 144;

/** A drawn body by id, with its feet and middle, or null when this page draws none. */
const body = (ph: Phone, id: string): Promise<{ x: number; mid: number; feet: number; mood: number | null } | null> =>
  ph.page.evaluate((i: string) => {
    const irr = (window as any).irreverents;
    const e = irr.drawn.entities.find((d: any) => d.id === i);
    if (!e) return null;
    const b = irr.content.characters[e.kind].box;
    return { x: e.x, mid: e.x + b.w / 2, feet: e.y + b.h, mood: e.mood ?? null };
  }, id);
const feetOf = (ph: Phone): Promise<{ x: number; feet: number }> =>
  ph.page.evaluate(() => {
    const irr = (window as any).irreverents;
    const m = irr.drawn.me;
    return { x: m.x, feet: m.y + irr.content.characters[m.kind].box.h };
  });

/** Thumb on the stick (dir -1/1) and, from the start, a finger on Jump, until the page draws its hero's left edge past `x`. */
async function leap(ph: Phone, dir: number, x: number, ms = 2500): Promise<void> {
  const stick = await pointOn(ph, '[data-stick]', dir > 0 ? 0.75 : 0.25);
  const jump = await pointOn(ph, '[data-action="jump"]');
  if (!stick || !jump) return;
  await ph.cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ ...stick, id: 1 }, { ...jump, id: 2 }] });
  try {
    await ph.page.waitForFunction(([d, gx]: number[]) => {
      const m = (window as any).irreverents.drawn.me;
      return d! > 0 ? m.x >= gx! : m.x <= gx!;
    }, [dir, x], { polling: 'raf', timeout: ms });
  } catch {
    // the fact reports where it stood
  }
  await ph.cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await settle(ph);
}

/** Waits until the page draws the advisor's sight band turning to `facing` (seen facing the other way first). False if not within 10 s. */
async function whenTurns(ph: Phone, facing: number): Promise<boolean> {
  try {
    await ph.page.waitForFunction((f: number) => {
      const w = window as any;
      const band = w.irreverents.drawn.sight?.bands.find((b: any) => b.id === 'advisor');
      if (!band) return false;
      if (band.facing !== f) w.__courtOther = true;
      return band.facing === f && w.__courtOther === true;
    }, facing, { polling: 'raf', timeout: 10000 });
    return true;
  } catch {
    return false;
  } finally {
    await ph.page.evaluate(() => { (window as any).__courtOther = false; });
  }
}

/** The end state, kept at both phone sizes: sideways as played, then the same page turned upright. */
async function shots(ph: Phone, kit: Kit, name: string): Promise<void> {
  await ph.page.screenshot({ path: path.join(kit.out, `${name}-844x390.png`) });
  await ph.page.setViewportSize({ width: 390, height: 664 });
  await sleep(1200);
  await ph.page.screenshot({ path: path.join(kit.out, `${name}-390x664.png`) });
}

async function pills(kit: Kit): Promise<void> {
  const ph = await phone(kit, `${kit.base}/?room=e2e-court-${Math.random().toString(36).slice(2, 10)}`, 'court-pills');
  try {
    const kind = (await me(ph)).kind as string;
    const steps: string[] = [];
    // Up to the low east balcony (row 12, columns 14-16), then the advisor's (row 9, columns 15-18). A missed jump falls back and tries again.
    for (let i = 0; i < 3 && (await feetOf(ph)).feet > LOW; i++) {
      if ((await feetOf(ph)).feet >= FLOOR) await steer(ph, (await me(ph)).x < 188 ? 1 : -1, 188);
      await leap(ph, 1, 226);
      steps.push(`feet ${(await feetOf(ph)).feet.toFixed(0)}`);
    }
    for (let i = 0; i < 3 && (await feetOf(ph)).feet === LOW; i++) {
      await leap(ph, 1, 254);
      steps.push(`feet ${(await feetOf(ph)).feet.toFixed(0)}`);
    }
    // West to the pills (column 15), facing them; the advisor stands east of them.
    if ((await feetOf(ph)).feet === HIGH) await steer(ph, -1, 244);
    await settle(ph);
    const at = await feetOf(ph);
    const up = at.feet === HIGH;
    // The take: as he turns to face the pills (seen), or, for the control, as he turns away.
    const turned = up && (await whenTurns(ph, CONTROL === 'unseen' ? 1 : -1));
    const used = turned && (await tap(ph, 'interact'));
    const t0 = Date.now();
    let upset = false;
    try {
      await ph.page.waitForFunction(() => (window as any).irreverents.drawn.entities.some((d: any) => d.id === 'advisor' && d.mood === 2), null, { polling: 'raf', timeout: 3000 });
      upset = true;
    } catch {
      upset = false;
    }
    const upsetMs = Date.now() - t0;
    let watch: string[] = [];
    try {
      await ph.page.waitForFunction(() => (window as any).irreverents.drawn.entities.some((d: any) => String(d.id).startsWith('throne-room:help')), null, { polling: 'raf', timeout: 25000 });
    } catch {
      // none came
    }
    const watchMs = Date.now() - t0;
    watch = (await ph.page.evaluate(() => {
      const d = (window as any).irreverents.drawn;
      return d.room === 'throne-room' ? d.entities.filter((e: any) => String(e.id).startsWith('throne-room:help')).map((e: any) => `${e.kind} at x ${Math.round(e.x)}`) : [];
    })) as string[];
    const alert = (await ph.page.evaluate(() => (window as any).irreverents.drawn.alert?.level ?? 0)) as number;
    await sleep(800);
    await shots(ph, kit, 'court-pills');
    kit.fact(
      'court-pills-seen',
      up && used && upset && watch.length > 0,
      `a phone page${CONTROL === 'unseen' ? ' (CONTROL: the take as the advisor glances away)' : ''}, by touch, as the ${kind}: climbed (${steps.join(', ') || 'no jump'}) to the advisor's balcony ${up ? `(feet ${at.feet.toFixed(0)}, left edge x ${at.x.toFixed(0)})` : `NOT reached (feet ${at.feet.toFixed(0)}, x ${at.x.toFixed(0)})`}; ` +
        `${turned ? `tapped Use as the page drew him turning ${CONTROL === 'unseen' ? 'away' : 'to the pills'}${used ? '' : ', but Use could not be touched'}` : 'never saw him turn'}; ` +
        `the advisor drawn upset (mood 2): ${upset ? `yes, ${upsetMs} ms after the tap` : 'no, within 3 s'}; ` +
        `the watch drawn in the throne room: ${watch.length ? `${watch.join(', ')}, ${(watchMs / 1000).toFixed(1)} s after the tap` : 'none within 25 s'}; alert drawn at ${alert}`,
    );
  } finally {
    await ph.ctx.close();
  }
}

/** Holds the stick west with Jump (the step up onto the dais) until the page draws its hero's left edge at or west of `x`. */
async function westTo(ph: Phone, x: number, hop: boolean, ms = 4000): Promise<void> {
  const stick = await pointOn(ph, '[data-stick]', 0.25);
  const jump = await pointOn(ph, '[data-action="jump"]');
  if (!stick) return;
  const points = hop && jump ? [{ ...stick, id: 1 }, { ...jump, id: 2 }] : [{ ...stick, id: 1 }];
  await ph.cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: points });
  try {
    await ph.page.waitForFunction((gx: number) => (window as any).irreverents.drawn.me.x <= gx, x, { polling: 'raf', timeout: ms });
  } catch {
    // the fact reports where it stood
  }
  await ph.cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
}

async function champion(kit: Kit): Promise<void> {
  const ph = await phone(kit, `${kit.base}/?room=e2e-court-${Math.random().toString(36).slice(2, 10)}`, 'court-champion');
  try {
    const kind = (await me(ph)).kind as string;
    try {
      await ph.page.waitForFunction(() => ['king', 'champion'].every((i) => (window as any).irreverents.drawn.entities.some((d: any) => d.id === i)), null, { polling: 'raf', timeout: 5000 });
    } catch {
      // the fact reports what was drawn
    }
    const c0 = await body(ph, 'champion');
    const k0 = await body(ph, 'king');
    const kw = k0 ? (await ph.page.evaluate(() => (window as any).irreverents.content.characters.king.box.w)) as number : 0;
    // Onto the dais east of the king, the hero's left edge 4 px inside his right edge: so the swing reaches him.
    if (k0) await westTo(ph, k0.x + kw - 4, true);
    await settle(ph);
    const onDais = (await feetOf(ph)).feet;
    let taps = 0;
    const moods: (number | null)[] = [];
    while (CONTROL !== 'no-hits' && k0 && taps < 6) {
      const k = await body(ph, 'king');
      if (!k || k.mood === 3) break;
      if ((await me(ph)).x > k.x + kw - 4) await westTo(ph, k.x + kw - 4, false, 1500);
      await tap(ph, 'attack');
      taps++;
      await sleep(1200);
      moods.push((await body(ph, 'king'))?.mood ?? null);
    }
    // The champion: mood 3, then off his balcony and down to the dais' foot (the simulation: about 2.5 s after the second hit).
    let down = false;
    try {
      await ph.page.waitForFunction(() => {
        const irr = (window as any).irreverents;
        const e = irr.drawn.entities.find((d: any) => d.id === 'champion');
        return !!e && e.mood === 3 && e.y + irr.content.characters[e.kind].box.h >= 239;
      }, null, { polling: 'raf', timeout: 8000 });
      down = true;
    } catch {
      down = false;
    }
    await sleep(600);
    const c1 = await body(ph, 'champion');
    const k1 = await body(ph, 'king');
    await shots(ph, kit, 'court-champion');
    const ok = !!c0 && !!c1 && c0.feet === LOW && down && c1.mood === 3 && c1.feet === FLOOR && c1.mid < c0.mid - 16;
    kit.fact(
      'court-champion',
      ok,
      `a phone page${CONTROL === 'no-hits' ? ' (CONTROL: onto the dais, no blow)' : ''}, by touch, as the ${kind}: hopped onto the dais (feet ${onDais.toFixed(0)}) and tapped attack ${taps} time(s), the king drawn at mood ${moods.map((m) => m ?? '?').join(', ') || (k1?.mood ?? '?')} after each; ` +
        `the champion drawn at first on his balcony (feet ${c0?.feet.toFixed(0) ?? '?'}, middle x ${c0?.mid.toFixed(0) ?? '?'}, mood ${c0?.mood ?? '?'}), ` +
        `at the end ${c1 ? `feet ${c1.feet.toFixed(0)} (the floor is ${FLOOR}), middle x ${c1.mid.toFixed(0)}, mood ${c1.mood ?? '?'}` : 'not drawn'}: ${down ? 'came down to the floor' : 'did NOT come down within 8 s'}`,
    );
  } finally {
    await ph.ctx.close();
  }
}

export async function courtFacts(kit: Kit): Promise<void> {
  await pills(kit);
  await champion(kit);
}
