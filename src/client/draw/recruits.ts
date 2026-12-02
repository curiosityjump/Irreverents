import type { Content } from '../../content/types.ts';
import { recruitsOf } from '../../sim/recruits.ts';
import type { Entity, SimEvent, World } from '../../sim/types.ts';
import type { PlayerView } from './entities.ts';
import { BANNER_FRAMES, drawnBanner, queueBanner } from './banner.ts';
import { drawLook, look } from './looks.ts';
import { bubble, edgeBark, label } from './npcs.ts';
import { drawSprite } from './sprites.ts';

// Step 13 (docs/mechanisms/recruits.md): a captive hero in a cage, drawn with
// their own sprite behind the cage's bars (the recruit file's looks: P04's
// barred gate, cut for it); their call over the cage, or at
// the screen's edge when the cage is off screen (the `bark-edge` chip), so
// they are found by ear before by eye (doc 04: visible curiosities).
// DRAFT: every size, place and time below.

const PAPER = '#f8f9fa';
const INK = '#1b1b2f';
const BAR = '#8a8aa0';
const BAR_DARK = '#2a2438';
const GAUGE_EDGE = '#1b1b2f';
const GAUGE_WELL = '#4a4560';
const GAUGE_FILL = '#ffd23f';
const FLASH_EDGE = '#ffd23f';
const FACE_WELL = '#0f0f1c';

export interface DrawnRecruits {
  /**
   * The cages this frame drew in this room: the recruit file, its hero, whether it stands open, and the layer it
   * was drawn in: `behind` the bodies, open or shut, since brief trike-rams-camp-seen item 2 (before, `front` while
   * shut). The field stays so a check can say which.
   */
  cages: {
    id: string;
    character: string;
    open: boolean;
    gauge: number | null;
    layer: 'behind' | 'front';
    /**
     * Added (brief yours-in-front, item 2): the captive's picture as drawn this frame (game px: its opaque columns,
     * from its top to its feet), in the cage while shut or standing outside it once freed (`outside`); absent when he
     * is not drawn (open, and swapped in or the offer gone).
     */
    captive?: { x: number; y: number; w: number; h: number };
    outside?: boolean;
  }[];
  /** The captives' calls this frame drew: over the cage, or at the screen's edge. */
  calls: { id: string; at: 'cage' | 'edge' }[];
  /** Step 13 push 3: the face flashing after a rescue, if any (since brief trike-rams-camp-seen item 3, at the left end of its "joins!" banner). */
  flash: string | null;
  /** The look the flash drew for that face (`hud-face-<kind>`), or null when it fell back to a colour square. */
  flashFace?: string | null;
  /** Added (brief trike-rams-camp-seen item 3): the flashed face's drawn box, its blinking edge included, in game px. */
  flashBox?: { x: number; y: number; w: number; h: number };
}

let last: DrawnRecruits = { cages: [], calls: [], flash: null };
/** What the last frame drew, for `window.irreverents.drawn.recruits` (scripted checks read only this). */
export function drawnRecruits(): DrawnRecruits {
  return last;
}

/** A captive's body as the cage's drawing uses it: their character, standing in the cage's middle. Never in the world. */
function captiveBody(content: Content, e: Entity, character: string, cageW: number): Entity | null {
  const box = content.characters[character]?.box;
  if (!box) return null;
  return { id: `${e.id}:hero`, kind: character, player: null, room: e.room, x: e.x + (cageW - box.w) / 2, y: e.y - box.h, vx: 0, vy: 0, facing: -1, onGround: true, c: {} };
}

/**
 * The cages and the heroes in them. Called twice a frame by render.ts: `behind` before the bodies (it starts the
 * frame's read-out) draws every cage, open or shut, a shut one with its captive and then its bars; `front` after
 * them draws only the hold's gauge over a shut cage someone is opening.
 * INTENT (brief recruit-shown-right, 2026-11-25): an open cage never draws over a living body. The swap on the spot
 * leaves the new hero standing in the cage's tiles, and a blind look read the posts and lintel over them as a fault;
 * a shut cage keeps its bars over its captive.
 * INTENT (brief trike-rams-camp-seen, item 2, 2026-12-02; DRAFT): a shut cage never draws over a living body
 * either. Drawn in front, its bars hid the hero holding Use at it (the look at `rescue-gauge-*`: only his mark and
 * the chevron said where he was). The bars stay over the captive, never over a living body.
 */
export function drawRecruits(g: CanvasRenderingContext2D, world: World, content: Content, roomId: string, ox: number, oy: number, view: PlayerView | undefined, layer: 'behind' | 'front'): void {
  if (layer === 'behind') last = { cages: [], calls: [], flash: null };
  const out = last;
  if (!view) return;
  for (const { r, e, state } of recruitsOf(world, content)) {
    if (e.room !== roomId) continue;
    const T = content.rooms[roomId]!.tile;
    const cageW = r.w * T;
    const x = ox + Math.round(e.x);
    const y = oy + Math.round(e.y);
    const gauge = state.hold ? Math.min(1, state.hold.ticks / Math.max(1, Math.round(r.hold * 60))) : null;
    const id = state.open ? r.openLook : r.look;
    const l = id ? look(content, id) : null;
    if (layer === 'front') {
      // The hold: a bar over the cage filling while Use is held (t-no-numbers: a bar, never a count), over the bodies.
      if (gauge !== null) drawGauge(g, x - 2, y - (l?.h ?? T + 8) - 8, cageW + 4, gauge);
      continue;
    }
    const rec: DrawnRecruits['cages'][number] = { id: r.id, character: r.character, open: state.open, gauge, layer };
    out.cages.push(rec);
    const me = world.entities.find((b) => b.id === view.me);
    // DRAFT (brief yours-in-front, item 2): once freed, until he is swapped in or the offer lapses, the recruit stands
    // just outside the open cage on the side away from whoever freed him, facing him. A drawing only: no body in the
    // world, nothing to collide with.
    const offered = state.open && state.offer && world.tick < state.offer.until;
    const hero = !state.open || offered ? captiveBody(content, e, r.character, cageW) : null;
    if (hero) {
      const box = content.characters[r.character]!.box;
      const by = offered ? (world.entities.find((b) => b.id === state.offer!.to) ?? me) : me;
      const byMid = by ? by.x + (content.characters[by.kind]?.box.w ?? 0) / 2 : e.x + cageW / 2;
      if (offered) {
        // West of the cage unless his freer stands west of its middle (the camp's strongbox is east of its cage).
        const west = byMid >= e.x + cageW / 2;
        hero.x = west ? e.x - box.w - FREED_GAP : e.x + cageW + FREED_GAP;
        slide.delete(r.id);
      } else {
        // DRAFT (brief yours-in-front, item 2): during the hold, with the page's own hero over him, he steps to the
        // side of the cage the hero is not covering, inside its bars still, a pixel a frame; alone, the middle.
        let want = 0;
        const mine = me && me.room === roomId ? me : null;
        const mw = mine ? (content.characters[mine.kind]?.box.w ?? 0) : 0;
        if (state.hold && mine && mine.x < hero.x + box.w && mine.x + mw > hero.x) {
          const room = (cageW - box.w) / 2;
          want = mine.x + mw / 2 >= e.x + cageW / 2 ? -room : room;
        }
        const now = slide.get(r.id) ?? 0;
        const next = now + Math.sign(want - now) * Math.min(SLIDE_PX, Math.abs(want - now));
        if (next === 0) slide.delete(r.id);
        else slide.set(r.id, next);
        hero.x += next;
      }
      // Facing whoever is looking (once freed, whoever freed him), so the captive reads as calling to them.
      if (by) hero.facing = byMid < hero.x + box.w / 2 ? -1 : 1;
      const hx = ox + Math.round(hero.x);
      const hy = oy + Math.round(hero.y);
      const drew = drawSprite(g, world, content, hero, hx, hy, { alpha: 1, tint: null });
      if (!drew) {
        g.fillStyle = content.characters[r.character]!.color;
        g.fillRect(hx, hy, box.w, box.h);
      }
      const x0 = drew?.left ?? hx;
      const x1 = drew?.right ?? hx + box.w;
      const top = drew?.head ?? hy;
      rec.captive = { x: x0, y: top, w: Math.max(1, x1 - x0), h: Math.max(1, hy + box.h - top) };
      if (offered) rec.outside = true;
    }
    if (l && id) {
      // The cage's art, standing on the floor, spread over the cage's tiles.
      for (let i = 0; i * l.w < cageW; i++) drawLook(g, content, id, x + i * l.w, y - l.h);
    } else drawBars(g, x, y, cageW, T + 8, state.open);
  }
}

/** DRAFT (brief yours-in-front, item 2): px between the open cage's edge and the freed recruit standing beside it. */
const FREED_GAP = 2;
/** DRAFT: px a frame the captive steps aside in his cage during a hold (and back). */
const SLIDE_PX = 1;
/** How far each captive is drawn from his cage's middle this frame (px; by recruit id), so he slides rather than jumps. */
const slide = new Map<string, number>();

function drawGauge(g: CanvasRenderingContext2D, gx: number, gy: number, gw: number, gauge: number): void {
  g.fillStyle = GAUGE_EDGE;
  g.fillRect(gx - 1, gy - 1, gw + 2, 6);
  g.fillStyle = GAUGE_WELL;
  g.fillRect(gx, gy, gw, 4);
  g.fillStyle = GAUGE_FILL;
  g.fillRect(gx, gy, Math.round(gw * gauge), 4);
}

/**
 * DRAFT: a plain cage for a recruit file with no looks: a dark frame and bars the captive shows between;
 * open, the front bars are gone and the frame stands.
 */
function drawBars(g: CanvasRenderingContext2D, x: number, floor: number, w: number, h: number, open: boolean): void {
  const top = floor - h;
  g.fillStyle = BAR_DARK;
  g.fillRect(x, top, w, 3);
  g.fillRect(x, top, 2, h);
  g.fillRect(x + w - 2, top, 2, h);
  g.fillRect(x - 1, floor - 2, w + 2, 2);
  g.fillStyle = BAR;
  g.fillRect(x + 1, top + 1, w - 2, 1);
  if (open) return;
  for (let bx = 5; bx < w - 3; bx += 5) {
    g.fillStyle = BAR_DARK;
    g.fillRect(x + bx, top + 3, 2, h - 5);
    g.fillStyle = BAR;
    g.fillRect(x + bx, top + 3, 1, h - 5);
  }
}

/** The captives' calls, over everything in the room (as people's barks are), every `callEvery` seconds while shut. */
export function drawRecruitCalls(g: CanvasRenderingContext2D, world: World, content: Content, roomId: string, ox: number, oy: number): void {
  for (const { r, e, state } of recruitsOf(world, content)) {
    // Quiet while someone holds Use at the cage (the gauge shows there instead).
    if (e.room !== roomId || state.open || state.hold) continue;
    const every = Math.max(1, Math.round(r.callEvery * 60));
    const showing = world.tick % every < Math.round(r.callFor * 60);
    if (!showing) continue;
    const T = content.rooms[roomId]!.tile;
    const hero = captiveBody(content, e, r.character, r.w * T);
    if (!hero) continue;
    const cx = ox + e.x + (r.w * T) / 2;
    const top = oy + Math.round(hero.y) - 2;
    if (cx < 0 || cx > g.canvas.width) {
      // DRAFT (brief phone-hud-legibility, second pass: "Bandit Camp" and the "Psst!" box covered much of the play
      // area together): a call from off screen waits while a banner is up; the next call comes callEvery later.
      if (drawnBanner()) continue;
      edgeBark(g, content, hero, r.call, cx < 0 ? -1 : 1, Math.max(2, top));
      last.calls.push({ id: r.id, at: 'edge' });
    } else {
      if (!bubble(g, r.call, cx, top)) label(g, r.call, cx, top, PAPER, INK);
      last.calls.push({ id: r.id, at: 'cage' });
    }
  }
}

/** Rescues this page has announced (event tick and recruit), so a snapshot's events count once. */
const announced = new Set<string>();

/**
 * Step 13 push 3: a world event `recruited` (it reaches every page, in any
 * room) queues a banner saying who joined, with their face flashing at its
 * left end. Called by main.ts with each frame's latest snapshot events.
 */
export function noteRecruits(content: Content, events: SimEvent[], _frame: number): void {
  for (const ev of events) {
    if (ev.type !== 'recruited') continue;
    const key = `${ev.tick}:${ev.recruit}`;
    if (announced.has(key)) continue;
    announced.add(key);
    const name = content.characters[ev.character]?.name ?? ev.character;
    const kind = ev.character;
    queueBanner({
      key: `rescue:${ev.recruit}`,
      text: `${name} joins!`,
      frames: BANNER_FRAMES,
      picture: { w: FACE + 2, h: FACE + 2, draw: (g, x, y, frame) => drawFlash(g, content, kind, x, y, frame) },
    });
  }
}

/** DRAFT: the face's size in the banner, game px: the cut faces are 16 px, drawn at one art pixel to one. */
const FACE = 16;

/**
 * DRAFT (brief trike-rams-camp-seen item 3): the new hero's face, blinking, at the left end of the "joins!" banner
 * (draw/banner.ts places it), for as long as the banner is up (BANNER_FRAMES). Before, a dark square over the party
 * plate's right end: it hid the last friend's face and hearts (the look at `rescue-freed-*` read "2 hearts of 3").
 * The face blinks every 8 frames: its edge gold, then ink.
 */
function drawFlash(g: CanvasRenderingContext2D, content: Content, kind: string, x: number, y: number, frame: number): void {
  last.flash = kind;
  last.flashBox = { x, y, w: FACE + 2, h: FACE + 2 };
  const on = Math.floor(frame / 8) % 2 === 0;
  g.fillStyle = on ? FLASH_EDGE : INK;
  g.fillRect(x, y, FACE + 2, FACE + 2);
  const l = look(content, `hud-face-${kind}`);
  if (l) {
    // A whole multiple of the face's own pixels, centred in its well, so it stays crisp.
    const k = Math.max(1, Math.floor(FACE / Math.max(l.w, l.h)));
    g.fillStyle = FACE_WELL;
    g.fillRect(x + 1, y + 1, FACE, FACE);
    drawLook(g, content, l.id, x + 1 + Math.floor((FACE - l.w * k) / 2), y + 1 + Math.floor((FACE - l.h * k) / 2), { w: l.w * k, h: l.h * k });
    last.flashFace = l.id;
  } else {
    g.fillStyle = content.characters[kind]?.color ?? PAPER;
    g.fillRect(x + 1, y + 1, FACE, FACE);
    last.flashFace = null;
  }
}
