import type { Content } from '../../content/types.ts';
import { TILE } from '../../content/kinds/rooms.ts';
import type { Room } from '../../content/kinds/rooms.ts';
import { tileAt } from '../../sim/room-state.ts';
import type { Entity, World } from '../../sim/types.ts';
import { drawFrame, frameOf, look, tinted, useContent } from './fx.ts';
import { drawLookIn } from './room-parts.ts';
import { predictedLook, predictHits } from './impact.ts';
import { carriedBy, drawSprite, drawsOwnRage, forget, lyingOut, rageFlash, remember, swingWasThrow } from './sprites.ts';
import type { Drew } from './sprites.ts';
import { drawSlams, poseFor, turnForHeave } from './suplex.ts';
import { beginMachines, drawMachineBody, drawnRiders, seatedInDrawnMachine } from './machines.ts';

/** One thing the renderer put on screen this frame, in room pixels. Part of the debug object (docs/mechanisms/network.md). */
export interface Drawn {
  id: string;
  player: string | null;
  kind: string;
  /** Where the renderer read it to be (remote characters: after smoothing). */
  x: number;
  y: number;
  /** The whole pixel it was drawn at. */
  px: number;
  py: number;
  /** For a player's character: that player's own colour (the dot above it). Otherwise the kind's colour. */
  color: string;
  mine: boolean;
  /** Step 5 (set by draw/away.ts): drawn as away, its player's page being gone for the moment. */
  away?: boolean;
  /** Round 3 (look): a person's mood as drawn (1, 2, 3); absent for anyone else. */
  mood?: number;
  /** Round 3 (look): hidden in a hiding place (`c.roomHide`) as this page has it. */
  hidden?: boolean;
  /** Round 3 (look): for a player's character, whether this page drew a mark over it (and how faint: 1 full). 0 = none. */
  marked?: number;
  /** Step 5 (scripts/e2e/knocked-out.ts): the animation state it was drawn in (`stateOf`, draw/sprites.ts); a box body: `down` while drawn lying, else absent. */
  state?: string;
  /** Step 5: knocked out (`c.flattened`) as this page has it, however it is drawn (taking the blow, flying, or lying). */
  out?: boolean;
  /** Step 20, the courtyard's trike: on a ridden machine whose cells show nobody aboard, the hero drawn on its saddle (draw/machines.ts). */
  rider?: string;
  /**
   * Brief alarm-read-on-a-phone: the page's own mark as drawn (canvas px, which are game px), set by drawMyMark. With
   * `window.irreverents.probeMark` set by a check, `px` holds the box's pixels as they were just after the mark was
   * drawn, so the check can compare them with the finished frame (anything drawn over the mark after it shows).
   */
  mark?: { x: number; y: number; w: number; h: number; px?: number[]; lifted?: number };
  /**
   * Brief found-in-a-pile: the body's picture as this page drew it (canvas px: its opaque columns and top, down to its
   * feet; a box body, its box). What the page's own mark is lifted clear of, and what a check measures against.
   */
  pic?: { x: number; y: number; w: number; h: number };
  /**
   * Brief yours-in-front (only with `window.irreverents.probeMark` set by a check, on the page's own record): his
   * picture box (canvas px, clipped to the canvas), its pixels just after he was drawn (`mine`) and once every body was
   * drawn (`bodies`). Equal: no body was drawn over him. Marks and effects come after and are not in it.
   */
  front?: { x: number; y: number; w: number; h: number; mine: number[]; bodies: number[] };
}

/** Whose view this is, and where to record what was drawn. */
export interface PlayerView {
  me: string;
  frame: number;
  drawn: Drawn[];
}

/** DRAFT: every entity is its character kind's box in a flat colour, with an eye so facing reads. Sprite sheets replace this as data. */
export function drawEntities(g: CanvasRenderingContext2D, world: World, content: Content, roomId: string, ox: number, oy: number, view?: PlayerView): void {
  useContent(content);
  forget(world);
  beginMachines(); // Step 20 push 3 (draw/machines.ts)
  const room = content.rooms[roomId];
  // Shadows first, under every body (the contract's draw order), only once the looks exist.
  if (room) {
    for (const e of world.entities) {
      if (e.room !== roomId) continue;
      const kind = content.characters[e.kind];
      if (!kind || seatedInDrawnMachine(world, content, e)) continue;
      remember(world, e);
      drawShadow(g, world, room, kind.box, e, ox, oy);
    }
  }
  const heads: { e: Entity; x: number; y: number; w: number; color: string; alpha: number; top: number }[] = [];
  myMark = null;
  myRec = null;
  offsets.clear();
  tops.clear();
  pics.clear();
  // Round 3 (gap 4): the page's own swing, predicted onto what it strikes (draw/impact.ts).
  const mine = view ? world.entities.find((e) => e.id === view.me) : undefined;
  if (mine && mine.room === roomId) {
    remember(world, mine);
    // Step 5 (docs/mechanisms/network.md, "Predicted hits"): with the net layer's prediction on, the
    // struck body itself carries the hit's stamps, so this cosmetic star stands down (it aimed at bodies
    // 100 ms old and could star one the server never hit). DRAFT: kept as the look when predictHitMs is 0.
    if (content.net.predictHitMs <= 0) predictHits(world, content, mine, swingWasThrow(mine));
  }
  const dotOf = (e: Entity): string | null => (e.c.net ? content.net.playerColors[e.c.net.slot % content.net.playerColors.length]! : null);
  // What was drawn, recorded first and in the world's order, from the simulation's positions,
  // exactly as before (scripted checks read it), however the bodies are then drawn.
  if (view) {
    for (const e of world.entities) {
      if (e.room !== roomId) continue;
      const kind = content.characters[e.kind];
      if (!kind) continue;
      const rec: Drawn = { id: e.id, player: e.player, kind: e.kind, x: e.x, y: e.y, px: Math.round(e.x), py: Math.round(e.y), color: dotOf(e) ?? kind.color, mine: e.id === view.me };
      if (rec.mine) myRec = rec;
      if (e.c.npc) rec.mood = e.c.npc.mood;
      if (e.c.roomHide) rec.hidden = true;
      if (e.c.flattened) rec.out = true;
      if (e.c.net) rec.marked = 0;
      view.drawn.push(rec);
    }
  }
  // Round 2: a carried body is drawn right after its carrier (in its hands), not in list order.
  const byId = new Map(world.entities.map((e) => [e.id, e]));
  const heldBy = new Map<string, string>();
  for (const e of world.entities) {
    if (e.room !== roomId) continue;
    const held = carriedBy(world, e);
    // Round 3 (gap 5): a load already flying is no longer in the hands, whatever the carrier's
    // (older, smoothed) copy still says: so a thrown friend's own page draws her where her
    // camera is as soon as she flies.
    if (held && !byId.get(held)?.c.flying) heldBy.set(held, e.id);
  }
  const body = (e: Entity, at?: { x: number; y: number }): Drew | null => {
    const kind = content.characters[e.kind]!;
    // Round 3: a body this page predicts hit is nudged along the push (draw/impact.ts).
    const hit = predictedLook(world, e.id);
    const x = (at ? Math.round(at.x) : ox + Math.round(e.x)) + (hit?.dx ?? 0);
    const y = at ? Math.round(at.y) : oy + Math.round(e.y);
    // Round 3 (gap 14): where it is drawn, against where the simulation has it, for overlays.
    const dx = x - (ox + Math.round(e.x));
    const dy = y - (oy + Math.round(e.y));
    if (dx !== 0 || dy !== 0) offsets.set(e.id, { x: dx, y: dy });
    // Step 1 Gate 2 (one small edit; Step 2 owns this file): each PLAYER has
    // a dot above the head in their own colour, by join order, so two people
    // playing the same member can be told apart.
    const dot = dotOf(e);
    // Round 3 (gap 9). INTENT (with HIDDEN_TINT): nothing points at a hidden body, so on every
    // other page a hidden player has no mark at all; on their own page it stays, faint, so they
    // know which one is them. DRAFT: HIDDEN_MARK_ALPHA.
    const hiddenMark = e.c.roomHide ? (e.id === view?.me ? HIDDEN_MARK_ALPHA : 0) : 1;
    if (dot && hiddenMark > 0) {
      // With a `player-mark` look the mark is drawn over the head after every body (below).
      if (look('player-mark')) heads.push({ e, x, y, w: kind.box.w, color: dot, alpha: hiddenMark, top: y });
      else {
        g.globalAlpha = hiddenMark;
        g.fillStyle = dot;
        g.fillRect(x + Math.floor(kind.box.w / 2) - 2, y - 7, 4, 4);
        g.globalAlpha = 1;
      }
    }
    // Art as data: a kind with a file in content/sprites/ is drawn from its sheet.
    const away = !!e.c.net?.away && e.id !== view?.me;
    const enraged = e.c.npc?.mood === 3;
    // Round 2: a sheet with its own rage frames carries the anger in its drawn face (a short
    // red flash as it begins); only a sheet without them is washed red, as before.
    const ownRage = enraged && drawsOwnRage(content, e);
    const fold = hideFold(content, e);
    const tint = enraged && !ownRage ? RAGE_TINT : ownRage && rageFlash(world, e) ? RAGE_FLASH : e.c.roomHide && !fold ? HIDDEN_TINT : null;
    const rec = view?.drawn.find((d) => d.id === e.id);
    if (rec && dot) rec.marked = hiddenMark;
    const pose = hit?.waiting && !e.c.flying ? { state: 'hurt' as const, since: hit.since } : undefined;
    if (fast(e)) drawTrail(g, world, e, x, y, kind.box);
    // Step 20 push 3: a machine is drawn from its looks (draw/machines.ts); else the sheet, as before.
    const drew = drawMachineBody(g, world, content, e, x, y, away ? AWAY_ALPHA : 1) ?? drawSprite(g, world, content, e, x, y, { alpha: away ? AWAY_ALPHA : 1, tint, pose, flash: hit?.flash });
    if (rec) rec.state = drew?.state ?? (lyingOut(e) ? 'down' : undefined);
    const rider = rec && drawnRiders().find((r) => r.id === e.id)?.hero;
    if (rec && rider) rec.rider = rider;
    if (drew) {
      tops.set(e.id, drew.head);
      const x0 = drew.left ?? x;
      const x1 = drew.right ?? x + kind.box.w;
      pics.set(e.id, { x: x0, y: drew.head, w: Math.max(1, x1 - x0), h: Math.max(1, y + kind.box.h - drew.head) });
      if (rec) rec.pic = pics.get(e.id);
      const head = heads.find((h) => h.e === e);
      if (head) head.top = drew.head;
      if (drew.state === 'down' && !e.c.flattened) drawDizzy(g, world, e, x, drew.head, kind.box);
      drawSwing(g, world, content, e, x, y, kind.box, false);
      if (fold) drawLookIn(g, content, [fold.id], ox + fold.x, oy + fold.y, fold.w, fold.h, world.tick);
      return drew;
    }
    const { w, h } = kind.box;
    pics.set(e.id, lyingOut(e) ? { x: x + Math.round((w - h) / 2), y: y + h - w, w: h, h: w } : { x, y, w, h });
    if (rec) rec.pic = pics.get(e.id);
    if (lyingOut(e)) {
      // DRAFT: knocked out reads as lying down: the same box on its side at
      // the body's feet, dimmed, eye shut. No bar, no number, no countdown.
      const lx = x + Math.round((w - h) / 2);
      const ly = y + h - w;
      g.globalAlpha = 0.6;
      g.fillStyle = kind.color;
      g.fillRect(lx, ly, h, w);
      g.globalAlpha = 1;
      g.fillStyle = DARK;
      g.fillRect(e.facing > 0 ? lx + h - 6 : lx + 2, ly + Math.min(3, w - 2), 4, 1);
      return null;
    }
    g.fillStyle = kind.color;
    g.fillRect(x, y, w, h);
    // DRAFT: an eye on anything that can be knocked out (a creature); a
    // thing that cannot (a crate: toughness 0) gets a plank line instead.
    g.fillStyle = DARK;
    if (content.tuning.characters[kind.tuning]?.toughness === 0) g.fillRect(x + 2, y + Math.floor(h / 2), w - 4, 1);
    else g.fillRect(e.facing > 0 ? x + w - 4 : x + 2, y + Math.min(5, h - 4), 2, 3);
    MARKS[kind.id]?.(g, x, y, w, h, e);
    drawSwing(g, world, content, e, x, y, kind.box, true);
    if (fold) drawLookIn(g, content, [fold.id], ox + fold.x, oy + fold.y, fold.w, fold.h, world.tick);
    return null;
  };
  // Round 3 (gap 4): a body in its beat, hurt, launched or predicted hit is drawn after the
  // rest (in front of whoever hit it), for the beat's length.
  const front = (e: Entity): boolean => !!e.c.beat || (!!e.c.flying && !!e.c.impact && world.tick - e.c.impact.tick < 30) || predictedLook(world, e.id) !== null;
  // Step 20 push 3: a person at the reins of a machine drawn from its looks is the cells' baked rider (DRAFT, draw/machines.ts).
  const order = world.entities.filter((e) => e.room === roomId && content.characters[e.kind] && !seatedInDrawnMachine(world, content, e));
  drawSlams(g, world, content, roomId, ox, oy, 'dust');
  // DRAFT (brief yours-in-front, item 1: two blind looks could not find the player's hero's body in a level-4 pile,
  // only his mark): on each page that page's own hero is the last body drawn, after the `front` ones, with whatever he
  // carries right after him as before. Other pages draw him in the world's order. A hero who is himself carried is
  // still drawn in his carrier's hands, right after the carrier (the loop skips him), so a carry still reads as one.
  const isMine = (e: Entity): boolean => e.id === view?.me;
  const others = order.filter((e) => !isMine(e));
  const probe = !!view && !!(globalThis as { irreverents?: { probeMark?: boolean } }).irreverents?.probeMark;
  let minePx: { box: { x: number; y: number; w: number; h: number }; px: number[] } | null = null;
  for (const e of [...others.filter((e) => !front(e)), ...others.filter(front), ...order.filter(isMine)]) {
    const carrier = heldBy.get(e.id);
    if (carrier && byId.get(carrier)?.room === roomId) continue;
    const easing = released(world, e, ox, oy);
    // Step 25 push 4: a slammed body head-down at the floor, a carrier leaning into the throw (draw/suplex.ts).
    g.save();
    poseFor(g, world, content, e, ox, oy, easing ?? undefined);
    const drew = body(e, easing ?? undefined);
    g.restore();
    // Brief yours-in-front: with a check's probe set, the page's own hero's picture box just after he was drawn.
    if (probe && isMine(e)) minePx = readBox(g, pics.get(e.id));
    const held = [...heldBy].find(([, by]) => by === e.id)?.[0];
    const h = held ? byId.get(held) : undefined;
    if (!h || h.room !== roomId || !content.characters[h.kind]) continue;
    // In the carrier's hands: its bottom-centre on the carrier's carryAt (carryAtBy); during the
    // grab, eased from where it lies up to the hands with the heave; else where it is, as before.
    const hb = content.characters[h.kind]!.box;
    let at = drew?.hold ? { x: drew.hold.x - hb.w / 2, y: drew.hold.y - hb.h } : undefined;
    if (at && drew?.heave !== undefined && drew.heave < 1) {
      const k = drew.heave;
      at = { x: ox + h.x + (at.x - ox - h.x) * k, y: oy + h.y + (at.y - oy - h.y) * k };
    }
    if (at) holds.set(h.id, { x: at.x - ox, y: at.y - oy, tick: world.tick });
    // Step 25: mid-heave, the carried body goes up over the carrier's head and behind him (draw/suplex.ts).
    g.save();
    turnForHeave(g, world, content, e, h, ox, oy, at);
    body(h, at);
    g.restore();
  }
  drawSlams(g, world, content, roomId, ox, oy);
  // Brief yours-in-front: and the same box once every body is drawn (`front.bodies`), so a check can say whether any
  // body was drawn over him. INTENT: read back only for a check that asks (a read each frame stalls a phone's GPU).
  if (minePx && myRec) {
    const after = readBox(g, minePx.box);
    if (after) myRec.front = { ...minePx.box, mine: minePx.px, bodies: after.px };
  }
  // Effects over bodies: landing dust.
  const land = look('fx-land');
  if (land) {
    for (const e of world.entities) {
      if (e.room !== roomId) continue;
      const kind = content.characters[e.kind];
      const m = kind ? remember(world, e) : null;
      if (!kind || !m) continue;
      const f = frameOf(land, world.tick - m.landed, false);
      if (f < 0) continue;
      drawFrame(g, land, f, ox + Math.round(e.x + kind.box.w / 2 - land.w / 2), oy + Math.round(e.y + kind.box.h - land.h + 1));
    }
  }
  // Marks over heads: each player's own mark in their colour, bobbing gently.
  const mark = look('player-mark');
  if (mark) {
    for (const h of heads) {
      // The bob comes from the tick and the body's id, so two marks do not bob in step.
      const bob = Math.floor((world.tick + hash(h.e.id)) / 24) % 2;
      // Over whatever is carried overhead too, so the mark is never hidden.
      // Round 3 (gap 14): from the tops as drawn (the picture's, not the box's: clear of hats
      // and plumes), the carried body's where it is drawn in the hands.
      const held = carriedBy(world, h.e);
      const over = held ? world.entities.find((o) => o.id === held) : undefined;
      const overTop = over && over.room === roomId ? (tops.get(over.id) ?? oy + Math.round(over.y) + (offsets.get(over.id)?.y ?? 0)) : Infinity;
      const top = Math.min(h.top, overTop) + 3;
      const at = { x: h.x + Math.round(h.w / 2 - mark.w / 2), y: top - mark.h - 4 - bob };
      // DRAFT (brief alarm-read-on-a-phone: in a level-4 pile the page's own hero could not be found under the hit stars
      // and the marks over the watch): the page's own mark is kept for drawMyMark, which render.ts calls after the bodies'
      // effects and the impact pass. Other players' marks stay here, as they were.
      if (h.e.id === view?.me) {
        // DRAFT (brief found-in-a-pile): lifted clear of every body drawn across the mark's column, then held there
        // a moment before it eases back down (liftFor), so it does not jump as the pile shuffles. Alone, lift 0: as before.
        const lift = liftFor(roomId, at.x, at.y + bob, mark, h.e.id, held, oy + Math.round(h.e.y) + (offsets.get(h.e.id)?.y ?? 0) + content.characters[h.e.kind]!.box.h);
        myMark = { x: at.x, y: at.y - lift, alpha: h.alpha, color: h.color, tick: world.tick, lift, tailTo: lift > 0 ? top - 3 : null };
        continue;
      }
      if (h.alpha < 1) g.globalAlpha = h.alpha;
      drawFrame(g, mark, frameOf(mark, world.tick, true), at.x, at.y, { source: tinted(mark, h.color) });
      g.globalAlpha = 1;
    }
  }
}

/** A box's pixels on the canvas (whole px, clipped to it), or null when none of it is on the canvas. */
function readBox(g: CanvasRenderingContext2D, b: { x: number; y: number; w: number; h: number } | undefined): { box: { x: number; y: number; w: number; h: number }; px: number[] } | null {
  if (!b) return null;
  const x0 = Math.max(0, Math.round(b.x));
  const y0 = Math.max(0, Math.round(b.y));
  const x1 = Math.min(g.canvas.width, Math.round(b.x + b.w));
  const y1 = Math.min(g.canvas.height, Math.round(b.y + b.h));
  if (x1 <= x0 || y1 <= y0) return null;
  const box = { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
  return { box, px: Array.from(g.getImageData(box.x, box.y, box.w, box.h).data) };
}

/** The page's own mark, placed by drawEntities this frame and drawn by drawMyMark; null when none. */
let myMark: { x: number; y: number; alpha: number; color: string; tick: number; lift: number; tailTo: number | null } | null = null;

/**
 * Brief found-in-a-pile: each body's picture as drawn this frame (canvas px), what the page's own mark is lifted clear of.
 */
const pics = new Map<string, { x: number; y: number; w: number; h: number }>();
/** DRAFT (brief found-in-a-pile): px either side of the mark's column a body's picture may come before it counts. */
const LIFT_MARGIN = 3;
/** DRAFT: px kept between the top of a body the mark is lifted over and the mark's rim (the rim is 1 px more). */
const LIFT_GAP = 3;
/** DRAFT: frames the lifted mark holds before it eases down, and then 1 px a frame: a pile that shuffles does not make it jump. */
const LIFT_HOLD = 30;
/** The lift held now (px), the room it was for, and how many frames a lower one has been asked for. */
const liftHeld = { lift: 0, room: '', low: 0 };

/**
 * How far (px) the page's own mark is raised this frame above where it sits over his head (x, y: its box there, without
 * the bob): the least that clears every other body whose picture comes within LIFT_MARGIN of the mark's column and
 * reaches between the mark and his feet (`bottom`), repeated as each lift may meet the next body up. Rises at once;
 * comes down only after LIFT_HOLD frames of asking for less, a pixel a frame.
 */
function liftFor(room: string, x: number, y: number, mark: { w: number; h: number }, me: string, carried: string | null | undefined, bottom: number): number {
  let top = y;
  for (let pass = 0; pass < 6; pass++) {
    let moved = false;
    for (const [id, p] of pics) {
      if (id === me || id === carried) continue;
      if (p.x + p.w + LIFT_MARGIN <= x - 1 || p.x - LIFT_MARGIN >= x + mark.w + 1) continue;
      if (p.y + p.h <= top - 1 || p.y >= bottom) continue;
      const want = p.y - LIFT_GAP - 1 - mark.h;
      if (want < top) {
        top = want;
        moved = true;
      }
    }
    if (!moved) break;
  }
  const target = y - top;
  if (liftHeld.room !== room) Object.assign(liftHeld, { lift: 0, room, low: 0 });
  if (target >= liftHeld.lift) Object.assign(liftHeld, { lift: target, low: 0 });
  else if (++liftHeld.low > LIFT_HOLD) liftHeld.lift = Math.max(target, liftHeld.lift - 1);
  return liftHeld.lift;
}

/**
 * Brief yours-in-front, item 4: the page's own mark's box as placed this frame (game px), lift included, before
 * drawMyMark keeps it below the plate (which only lowers it); null when none. So the unseen mark can start clear of it.
 */
export function myMarkBox(): { x: number; y: number; w: number; h: number } | null {
  const mark = look('player-mark');
  return mark && myMark ? { x: myMark.x, y: myMark.y, w: mark.w, h: mark.h } : null;
}

/** Brief found-in-a-pile: how far the page's own mark is lifted this frame (px), so the Use and door hints rise with it. */
export function myMarkLift(): number {
  return myMark?.lift ?? 0;
}
/** Where the page's own mark was last drawn (screen px, game scale) and its size, or null: the page's drawn record. */
/** The page's own record this frame (drawMyMark adds `mark` to it). */
let myRec: Drawn | null = null;

/**
 * The page's own `player-mark`, drawn last over the bodies and everything drawn on them (hit stars, the marks over the
 * watch): render.ts calls it after the impact pass. DRAFT (brief alarm-read-on-a-phone, the trap "the impact pass
 * shakes the finished picture"): drawn after the shake, it holds still for the few frames the world shakes, which is
 * where a player looks for himself in a pile; before the shake, it would sit under the stars again.
 */
export function drawMyMark(g: CanvasRenderingContext2D, under?: { x: number; y: number; w: number; h: number }): void {
  const mark = look('player-mark');
  if (!mark || !myMark) return;
  // DRAFT (brief found-in-a-pile): a lifted mark is never lifted into the plate and the bars' strip (`under`, drawn after
  // it as screen furniture, which would cover it): it stops 2 px below them, the highest place it can still be seen.
  if (under && myMark.lift > 0 && myMark.x - 1 < under.x + under.w && myMark.x + mark.w + 1 > under.x && myMark.y - 1 < under.y + under.h + 2) {
    const down = Math.min(myMark.lift, under.y + under.h + 2 - (myMark.y - 1));
    myMark.y += down;
    myMark.lift -= down;
    if (myMark.lift <= 0) myMark.tailTo = null;
  }
  if (myMark.alpha < 1) g.globalAlpha = myMark.alpha;
  const f = frameOf(mark, myMark.tick, true);
  // DRAFT (brief found-in-a-pile): lifted off his head, a 1 px tail in his colour, rimmed in ink, runs down to his top,
  // so the eye is led from the mark to the body under the pile.
  if (myMark.tailTo !== null) {
    const tx = myMark.x + Math.floor(mark.w / 2);
    const y0 = myMark.y + mark.h;
    const len = myMark.tailTo - y0;
    if (len > 0) {
      g.fillStyle = MARK_RIM;
      g.fillRect(tx - 1, y0, 3, len + 1);
      g.fillStyle = myMark.color;
      g.fillRect(tx, y0, 1, len);
    }
  }
  // DRAFT (brief found-in-a-pile): a 1 px ink rim (the Use hint's way), drawn round the tinted mark rather than through
  // it, so his colour reads against a gold and tan pile.
  const rim = tinted(mark, MARK_RIM);
  for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]] as const) drawFrame(g, mark, f, myMark.x + dx, myMark.y + dy, { source: rim });
  drawFrame(g, mark, f, myMark.x, myMark.y, { source: tinted(mark, myMark.color) });
  g.globalAlpha = 1;
  if (!myRec) return;
  const box: NonNullable<Drawn['mark']> = { x: myMark.x, y: myMark.y, w: mark.w, h: mark.h, lifted: myMark.lift };
  // INTENT: read back only for a check that asks: a read of the canvas each frame stalls a phone's GPU.
  if ((globalThis as { irreverents?: { probeMark?: boolean } }).irreverents?.probeMark && box.x >= 0 && box.y >= 0 && box.x + box.w <= g.canvas.width && box.y + box.h <= g.canvas.height) {
    box.px = Array.from(g.getImageData(box.x, box.y, box.w, box.h).data);
  }
  myRec.mark = box;
}

/**
 * Round 3 (gap 14): how far each body was drawn from where the simulation has it this frame
 * (a carried body in its carrier's hands; a predicted hit's nudge), and the top of each
 * sprite's picture as drawn (screen px). Overlays (marks, barks, the ribbon, away dots, the
 * alert) add the offset and place from the top, so they sit on the body as drawn.
 */
const offsets = new Map<string, { x: number; y: number }>();
const tops = new Map<string, number>();
/** Where a body was drawn this frame against its simulation position (screen px; 0, 0 when not moved). */
export function drawnOffset(id: string): { x: number; y: number } {
  return offsets.get(id) ?? ZERO;
}
const ZERO = { x: 0, y: 0 };
/** The screen y of a sprite body's picture top as drawn this frame, or null (a rectangle body, or not drawn). */
export function drawnTop(id: string): number | null {
  return tops.get(id) ?? null;
}

/**
 * Round 3 (gap 5): where each carried body was last drawn in its carrier's hands (room px, and
 * the tick). When the carrier lets go, the body is eased from there to where it flies over
 * RELEASE_TICKS instead of snapping. Also why a thrown body is no longer drawn on its
 * carrier's head once it flies: see `released`.
 */
const holds = new Map<string, { x: number; y: number; tick: number }>();
/** DRAFT (round 3): the ticks over which a released load eases from the hands to its flight. */
const RELEASE_TICKS = 3;
function released(world: World, e: Entity, ox: number, oy: number): { x: number; y: number } | null {
  const h = holds.get(e.id);
  if (!h) return null;
  const since = world.tick - h.tick;
  if (since <= 0) return { x: ox + h.x, y: oy + h.y };
  if (since > RELEASE_TICKS) {
    holds.delete(e.id);
    return null;
  }
  const k = since / (RELEASE_TICKS + 1);
  return { x: ox + h.x + (e.x - h.x) * k, y: oy + h.y + (e.y - h.y) * k };
}

/** Whether a body is tumbling or flying fast this frame (the speed lines go behind it). */
function fast(e: Entity): boolean {
  return !!e.c.flying && Math.hypot(e.vx, e.vy) > 220;
}
/** Round 3: `fx-speed` trailing behind a body flying fast, along where it came from. Only with the look. */
function drawTrail(g: CanvasRenderingContext2D, world: World, e: Entity, x: number, y: number, box: { w: number; h: number }): void {
  const l = look('fx-speed');
  if (!l) return;
  const back = e.vx > 0 ? -1 : 1;
  const cx = back < 0 ? x - l.w + 2 : x + box.w - 2;
  drawFrame(g, l, frameOf(l, world.tick, true), cx, Math.round(y + box.h / 2 - l.h / 2), { flip: back > 0 });
}
/** Round 3: `fx-dizzy` over a body lying down after a flight. Only with the look. */
function drawDizzy(g: CanvasRenderingContext2D, world: World, e: Entity, x: number, top: number, box: { w: number; h: number }): void {
  const l = look('fx-dizzy');
  if (!l) return;
  drawFrame(g, l, frameOf(l, world.tick, true), Math.round(x + box.w / 2 - l.w / 2), Math.round(Math.max(top, 0) - l.h / 2 + 4));
}

/** DRAFT (round 3): how faint a hidden player's own mark is on their own page; on every other page it is not drawn. */
const HIDDEN_MARK_ALPHA = 0.35;
/** DRAFT: a friend whose page went away is drawn this faint (draw/away.ts adds the dots). */
const AWAY_ALPHA = 0.45;
/** DRAFT: an enraged person's own pixels, pushed this far toward red (only for a sheet with no mood-3 frames, round 2). */
const RAGE_TINT = { color: '#c8324a', amount: 0.45 };
/** DRAFT (round 2): the brief red flash as a person with drawn rage becomes enraged. */
const RAGE_FLASH = { color: '#f0596a', amount: 0.55 };
/** DRAFT (round 2): a hidden body with no `hide-front` fold to draw over it is one ramp step darker (the night ink). INTENT: no outline, icon or sparkle: nothing points. */
const HIDDEN_TINT = { color: '#221f44', amount: 0.35 };

/**
 * Round 2: the front fold of the hiding place a body is in, `hide-front-<w>x<h>`
 * for the part's size in tiles, drawn over the body; null when the body is
 * not hidden in a part or the look is missing (then the body is drawn darker).
 */
function hideFold(content: Content, e: Entity): { id: string; x: number; y: number; w: number; h: number } | null {
  const inPart = e.c.roomHide?.in;
  const room = inPart ? content.rooms[e.room] : undefined;
  const part = room?.parts.find((p) => p.id === inPart);
  if (!room || !part || part.tiles.length === 0) return null;
  const xs = part.tiles.map((t) => t.tx);
  const ys = part.tiles.map((t) => t.ty);
  const tx = Math.min(...xs);
  const ty = Math.min(...ys);
  const w = Math.max(...xs) - tx + 1;
  const h = Math.max(...ys) - ty + 1;
  const id = `hide-front-${w}x${h}`;
  if (!look(id)) return null;
  const T = room.tile;
  return { id, x: tx * T, y: ty * T, w: w * T, h: h * T };
}

/** A small fixed number from an id (no randomness). */
function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

/**
 * A soft shadow on the ground under a body: sized by the body's width,
 * shrinking and fading as the body rises above the floor, gone when it is
 * far up or there is no floor near. Only with the `shadow-*` looks.
 */
function drawShadow(g: CanvasRenderingContext2D, world: World, room: Room, box: { w: number; h: number }, e: Entity, ox: number, oy: number): void {
  const l = look(box.w <= 12 ? 'shadow-s' : box.w <= 20 ? 'shadow-m' : 'shadow-l');
  if (!l) return;
  const feet = e.y + box.h;
  const cx = e.x + box.w / 2;
  const tx = Math.floor(cx / room.tile);
  let floor = -1;
  for (let ty = Math.floor((feet - 1) / room.tile); ty < room.h && ty * room.tile < feet + SHADOW_REACH; ty++) {
    const top = ty * room.tile;
    if (top < feet - 1) continue;
    const code = tileAt(world, room, tx, ty);
    if (code === TILE.solid || code === TILE.oneway) {
      floor = top;
      break;
    }
  }
  if (floor < 0) {
    if (!e.onGround) return;
    floor = feet;
  }
  const rise = Math.max(0, floor - feet);
  const k = 1 - rise / SHADOW_REACH;
  if (k <= 0.2) return;
  const w = Math.max(4, Math.round(l.w * (0.5 + 0.5 * k)));
  const h = Math.max(2, Math.round(l.h * (0.5 + 0.5 * k)));
  drawFrame(g, l, 0, ox + Math.round(cx - w / 2), oy + Math.round(floor - h / 2 - 1), { w, h });
}
/** DRAFT: how far above the floor (pixels) a body still casts a shadow. */
const SHADOW_REACH = 72;

/**
 * DRAFT: the swing of an attack, in front of the body for a moment. Round 2:
 * the character's own `fx-swing-<character id>` when there is one (the
 * grappler's punch burst), else `fx-slash`, centred on where the strike
 * lands (half the attack's reach past the body's front edge, at chest
 * height), mirrored by facing; it starts with the strike, not the wind-up.
 * `fx-slash` is sized by reach as before; a character's own swing is drawn
 * at its own size. With no look, a rectangle body keeps its white bar.
 */
function drawSwing(g: CanvasRenderingContext2D, world: World, content: Content, e: Entity, x: number, y: number, box: { w: number; h: number }, plain: boolean): void {
  const since = world.tick - (e.c.attack?.swung ?? -1000);
  if (since < 0 || e.c.attack?.phase === 'windup') return;
  const own = look(`fx-swing-${e.kind}`);
  const slash = own ?? look('fx-slash');
  if (slash && swingWasThrow(e)) return;
  const kind = content.characters[e.kind];
  const reachOf = (content.tuning.characters[kind?.tuning ?? '']?.attackReach ?? 10);
  if (slash) {
    const f = frameOf(slash, since, false);
    if (f < 0) return;
    // fx-slash: sized by reach, in quarter steps so the pixels stay even.
    const scale = own ? 1 : Math.max(0.5, Math.min(2, Math.round(((reachOf + box.w / 2) / slash.w) * 4) / 4));
    const w = Math.round(slash.w * scale);
    const h = Math.round(slash.h * scale);
    const cx = e.facing > 0 ? x + box.w + reachOf / 2 : x - reachOf / 2;
    const cy = y + box.h * 0.45;
    drawFrame(g, slash, f, Math.round(cx - w / 2), Math.round(cy - h / 2), { flip: e.facing < 0, w, h });
    return;
  }
  if (!plain || since >= SWING_TICKS) return;
  const reach = reachOf * (1 - since / (SWING_TICKS * 2));
  g.fillStyle = '#fdf6e3';
  g.fillRect(e.facing > 0 ? x + box.w : x - Math.round(reach), y + Math.floor(box.h / 3), Math.round(reach), Math.max(2, Math.floor(box.h / 4)));
}

const DARK = '#1b1b2f';
/** Brief found-in-a-pile: the ink of the page's own mark's rim and tail (the Use hint's edge). */
const MARK_RIM = '#1b1b2f';
const SWING_TICKS = 7;

/**
 * DRAFT: one small mark per party member so the three tell apart at a glance
 * on a phone even without colour (size and colour are data, in
 * content/characters/). Keyed by character id; a kind with no entry is just
 * its box. Sprite sheets replace all of this.
 */
const MARKS: Record<string, (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, e: Entity) => void> = {
  // The grappler: broad shoulders that overhang the box, and a belt.
  grappler(g, x, y, w, h) {
    g.fillStyle = '#a63d1f';
    g.fillRect(x - 2, y + 10, w + 4, 5);
    g.fillStyle = DARK;
    g.fillRect(x, y + h - 9, w, 2);
  },
  // The infiltrator: a dark headband with a tail trailing behind.
  infiltrator(g, x, y, w, _h, e) {
    g.fillStyle = DARK;
    g.fillRect(x, y + 1, w, 2);
    g.fillRect(e.facing > 0 ? x - 3 : x + w, y + 2, 3, 2);
  },
  // The flyer: a wing on each side, raised while rising and lowered while falling.
  flyer(g, x, y, w, _h, e) {
    g.fillStyle = '#e8f7fd';
    const wy = e.onGround ? y + 8 : e.vy < 0 ? y + 3 : y + 10;
    g.fillRect(x - 4, wy, 4, 5);
    g.fillRect(x + w, wy, 4, 5);
  },
};
